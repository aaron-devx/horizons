"""Horizons music: a small offline synthesizer. Everything is calculated, no recordings, no samples.
Every instrument is a function (note number, seconds, velocity 0..1, rng) -> mono array or (2, n) array at 32 kHz."""
import os
os.environ.setdefault('OMP_NUM_THREADS', '1'); os.environ.setdefault('OPENBLAS_NUM_THREADS', '1')
import numpy as np, zlib
from scipy.signal import lfilter, butter, sosfilt, resample_poly
from scipy.fft import rfft, irfft, next_fast_len
SR = 32000
TAU = 2 * np.pi
PC = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
def num(s):                                   # 'F#4', 'Bb3' -> 66, 58
    p = PC[s[0]]; i = 1
    while s[i] in '#b': p += 1 if s[i] == '#' else -1; i += 1
    return p + 12 * (int(s[i:]) + 1)
def name(m): return ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'][int(m) % 12] + str(int(m) // 12 - 1)
def hz(m): return 440.0 * 2 ** ((m - 69) / 12)
def n_(sec): return int(round(sec * SR))
def tt(n): return np.arange(n) / SR
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, min(hi, SR * .49)], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, min(f, SR * .49), 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def peak(x, f, db, q):                        # one resonance of a wooden body
    A = 10 ** (db / 40); w = TAU * f / SR; al = np.sin(w) / 2 / q; c = -2 * np.cos(w)
    return lfilter(np.array([1 + al * A, c, 1 - al * A]) / (1 + al / A), np.array([1 + al / A, c, 1 - al / A]) / (1 + al / A), x)
def shelf(x, f, db):                          # high shelf
    A = 10 ** (db / 40); w = TAU * f / SR; al = np.sin(w) / 2 * np.sqrt(2); c = np.cos(w); r = 2 * np.sqrt(A) * al
    b = [A * (A + 1 + (A - 1) * c + r), -2 * A * (A - 1 + (A + 1) * c), A * (A + 1 + (A - 1) * c - r)]; a = [A + 1 - (A - 1) * c + r, 2 * (A - 1 - (A + 1) * c), A + 1 - (A - 1) * c - r]
    return lfilter(np.array(b) / a[0], np.array(a) / a[0], x)
def env(n, a, r, hold=None):                  # soft attack and release, both in seconds; r lies after the end of the note
    t = tt(n); e = np.ones(n); i = min(n, max(2, n_(a))); e[:i] = .5 - .5 * np.cos(np.pi * np.arange(i) / i)
    j = min(n, max(2, n_(r))); e[-j:] *= .5 + .5 * np.cos(np.pi * np.arange(j) / j); return e
def breath(n, d, k=.14):                       # a long note grows a little and falls again, as a player does it
    return 1.0 if d < .7 else 1 - k + k * 1.5 * np.sin(np.pi * np.minimum(1, tt(n) / d)) ** 1.3
def slow(n, rng, rate=3.0):                   # slow random movement about 0, size about 1
    k = max(4, int(n / SR * rate) + 4); return np.interp(np.arange(n), np.linspace(0, n, k), rng.standard_normal(k))
# ------------------------------------------------ strings that are plucked (Karplus-Strong)
def ks(f, sec, rng, bright, t60, pos=.18, damp=.12, tilt=1.0, soft=.0016):
    P = SR / f; n = n_(sec); H = int(min(P / 2 - 1, 15000 / f)); h = np.arange(1, H + 1)
    amp = np.abs(np.sin(np.pi * h * pos)) / h ** tilt * np.exp(-h * f / bright) * (1 + .22 * rng.standard_normal(H))
    ph = rng.uniform(-.7, .7, H); t = np.arange(int(P) + 1) / P; ex = (amp[:, None] * np.sin(TAU * h[:, None] * t[None] + ph[:, None])).sum(0)
    g = 10 ** (-3 / (f * t60)); lpf = np.array([damp, 1 - 2 * damp, damp])   # delay 1
    D = P - 1; M = int(np.floor(D)) - 1; d = D - M                                # d in 1..2: 4 point Lagrange
    L = np.array([-(d - 1) * (d - 2) * (d - 3) / 6, d * (d - 2) * (d - 3) / 2, -d * (d - 1) * (d - 3) / 2, d * (d - 1) * (d - 2) / 6])
    fir = np.convolve(L, lpf) * g; a = np.zeros(M + len(fir)); a[0] = 1; a[M:M + len(fir)] -= fir
    x = np.zeros(n); x[:min(n, len(ex))] = ex[:n]; y = lfilter([1.0], a, x); k = n_(soft); y[:k] *= .5 - .5 * np.cos(np.pi * np.arange(k) / k); return y / (np.max(np.abs(y[:n_(.05)])) + 1e-9)
def nail(rng, lo, hi, ms, amp): d = ms / 1000; return amp * bp(rng.standard_normal(n_(d * 5)), lo, hi) * np.exp(-tt(n_(d * 5)) / d)
def add(y, x, at=0): m = min(len(y) - at, len(x)); y[at:at + m] += x[:m]; return y
def tail(y, dur, r):                          # the finger or the damper stops the string
    i = n_(dur); 
    if i < len(y): y[i:] *= np.exp(-np.arange(len(y) - i) / SR / r)
    return y
def lute(m, d, v, rng):
    f = hz(m); y = ks(f, d + .5, rng, 1900 + 3300 * v, 2.8 * (196 / f) ** .4, .14, .06, soft=.0026); add(y, nail(rng, 1200, 5200, 2.2, .07 * v)); return tail(y, d, .09) * v
def harp(m, d, v, rng):
    f = hz(m); y = ks(f, max(d, 1.4) + .9, rng, 1500 + 3200 * v, 4.2 * (260 / f) ** .5, .33, .045, 1.1); add(y, nail(rng, 500, 2200, 3, .05 * v)); return tail(y, max(d, 1.4), .25) * v
def cittern(m, d, v, rng):                    # two wire strings for each note
    f = hz(m); a = ks(f * 2 ** (2.2 / 1200), d + .4, rng, 2200 + 3800 * v, 2.6 * (220 / f) ** .3, .11, .045); b = ks(f * 2 ** (-2.6 / 1200), d + .4, rng, 2200 + 3800 * v, 2.4 * (220 / f) ** .3, .13, .05)
    y = a; add(y, b * .85, n_(.004)); add(y, nail(rng, 2500, 8000, 1.6, .09 * v)); return tail(y, d, .07) * v * .6
def bass(m, d, v, rng):                       # upright bass, plucked
    f = hz(m); n = n_(d + .25); y = ks(f, d + .25, rng, 420 + 700 * v, 2.0, .3, .16, .9); t = tt(n); y = .75 * y + .55 * np.sin(TAU * f * t * (1 + .004 * np.exp(-t / .03))) * np.exp(-t / .55); add(y, nail(rng, 200, 900, 5, .10 * v)); return tail(y, d, .05) * v
def zing(m, d, v, rng):                       # short bowed bass for fights: string + bow
    return bass(m, d, v, rng)
# ------------------------------------------------ wave tables: bowed strings, choir, reeds, whistle
TS = 4096
def table(f, spec):
    H = int(min(SR * .46 / f, 90)); h = np.arange(1, H + 1); a = spec(h, h * f); X = np.zeros(TS // 2 + 1, complex); X[1:H + 1] = a * np.exp(1j * np.pi * h * h / max(H, 1)) ; w = irfft(X) * TS / 2; return np.append(w, w[0])
def osc(fr, w): p = (np.cumsum(fr) / SR % 1) * TS; i = p.astype(int); return w[i] + (w[i + 1] - w[i]) * (p - i)
def hump(f, c, w): return np.exp(-.5 * (np.log2(np.maximum(f, 1) / c) / w) ** 2)
def pans(k, wide): return np.linspace(-wide, wide, k)
def place(voices, wide):                      # voices spread in the picture, equal power
    k = len(voices); out = np.zeros((2, len(voices[0]))); 
    for v, p in zip(voices, pans(k, wide)): out[0] += v * np.cos((p + 1) * np.pi / 4); out[1] += v * np.sin((p + 1) * np.pi / 4)
    return out / np.sqrt(k)
def fiddles(m, d, v, rng, k=5, atk=.14, rel=.28, vib=11, solo=False, dark=0.0):
    f = hz(m); n = n_(d + rel); t = tt(n); cut = 2600 + 3200 * v - 1500 * dark
    sp = lambda h, q: 1 / h ** 1.05 * (.55 + 1.0 * hump(q, 290, .35) + .8 * hump(q, 520, .4) + .7 * hump(q, 1150, .4) + .75 * hump(q, 2600, .45)) / (1 + (q / cut) ** 3)
    w = table(f, sp); w2 = table(f, lambda h, q: sp(h, q) / (1 + (q / 900) ** 2)); a = min(atk, d * .45); e = env(n, a, rel) * breath(n, d, .12); br = np.clip(e * (.55 + .45 * np.minimum(1, t / (a * 2))), 0, 1); V = []
    order = rng.permutation(k)
    for i in range(k):
        c = 0 if k == 1 else (i - (k - 1) / 2) / (k - 1) * 13 + rng.uniform(-1.5, 1.5); on = np.clip((t - .18 - .15 * rng.random()) / .4, 0, 1)
        ct = c + vib * on * np.sin(TAU * rng.uniform(4.7, 5.9) * t + rng.uniform(0, 6)) + 2.2 * slow(n, rng) - 14 * np.exp(-t / .03) * (.3 + .4 * rng.random())
        fr = f * 2 ** (ct / 1200); o = osc(fr, w) * br + osc(fr, w2) * (1 - br); lag = int(rng.uniform(0, .018) * SR) if k > 1 else 0
        o = np.roll(o * e, lag); o[:lag] = 0; V.append(o * (1 + .10 * slow(n, rng, 2)))
    noise = bp(rng.standard_normal(n), 1800, 6500) * e * .018 * (.4 + np.exp(-t / .05)); V = [V[j] + noise for j in order]
    return V[0] * v if solo else place(V, .55) * v
def strings(m, d, v, rng): return fiddles(m, d, v, rng)
def cello(m, d, v, rng): return fiddles(m, d, v, rng, k=2, atk=.11, rel=.22, vib=15, dark=.6)
def spicc(m, d, v, rng): return fiddles(m, min(d, .16), v, rng, k=4, atk=.014, rel=.11, vib=0)
VOW = dict(oo=(330, 780, 2400), oh=(470, 860, 2600), ah=(700, 1120, 2700))
def choir(m, d, v, rng, vowel='oh', k=6):
    f = hz(m); rel = .5; n = n_(d + rel); t = tt(n); s = 1.0 if m < 60 else 1.13; F = [q * s for q in VOW[vowel]]
    sp = lambda h, q: 1 / h ** .75 * (1.0 * hump(q, F[0], .33) + .55 * hump(q, F[1], .25) + .13 * hump(q, F[2], .2) + .06 * hump(q, 3300, .2) + .05 + .45 * (h == 1) + .2 * (h == 2)) / (1 + (q / 3800) ** 4)
    w = table(f, sp); e = env(n, min(.38, d * .4), rel); V = []
    for i in range(k):
        on = np.clip((t - .35) / .7, 0, 1); ct = (i - (k - 1) / 2) * 4.4 + rng.uniform(-3, 3) + 19 * on * np.sin(TAU * rng.uniform(4.5, 5.8) * t + rng.uniform(0, 6)) * (.7 + .3 * slow(n, rng, 1)) + 4 * slow(n, rng, 2) - 30 * np.exp(-t / .07) * rng.random()
        lag = int(rng.uniform(0, .05) * SR); o = np.roll(osc(f * 2 ** (ct / 1200), w) * e, lag); o[:lag] = 0; V.append(o * (1 + .14 * slow(n, rng, 2)))
    br = rng.standard_normal(n) * e; br = (bp(br, F[0] * .8, F[1] * 1.2) + .7 * bp(br, 2200, 4200)) * .035 * np.std(V[0]) / .3; V = [x + br for x in V]; return place(V, .8) * v
def choir_oo(m, d, v, rng): return choir(m, d, v, rng, 'oo')
def choir_ah(m, d, v, rng): return choir(m, d, v, rng, 'ah')
def whistle(m, d, v, rng, low=True):          # low whistle: mostly the first partial, air, late vibrato
    f = hz(m); rel = .07; n = n_(d + rel); t = tt(n); on = np.clip((t - .32) / .35, 0, 1); vr = np.sin(TAU * (5.1 + .25 * slow(n, rng, 1.5)) * t + rng.uniform(0, 6)) * on
    fr = f * 2 ** ((16 * vr - 55 * np.exp(-t / .018) + 2.5 * slow(n, rng)) / 1200); H = lambda h, q: np.array([1, .30, .16, .05, .035, .015] + [0] * 90)[:len(h)] * (1 / (1 + (q / 5200) ** 4))
    e = env(n, .035, rel) * (1 - .10 * np.minimum(1, t / max(d, .1))) * breath(n, d); y = osc(fr, table(f, H)) * e * (1 + .10 * vr)
    a = rng.standard_normal(n); air = (bp(a, f * .9, f * 1.12, 1) * .8 + bp(a, f * 1.8, min(f * 3.4, 9000), 1) * .25) * e; ch = bp(a, f * 1.6, min(f * 4, 12000), 1) * np.exp(-t / .022) * .22; return (y + .26 * air + ch * .5 * v) * v
def reed(m, d, v, rng):                       # a dark shawm / cor anglais
    f = hz(m); rel = .10; n = n_(d + rel); t = tt(n); on = np.clip((t - .28) / .4, 0, 1); vr = np.sin(TAU * 5.2 * t + rng.uniform(0, 6)) * on
    fr = f * 2 ** ((11 * vr - 25 * np.exp(-t / .025) + 2 * slow(n, rng)) / 1200); sp = lambda h, q: 1 / h ** .5 * (.25 + .45 * (h == 1) + hump(q, 640, .5) + .9 * hump(q, 1150, .3) + .28 * hump(q, 2500, .25)) / (1 + (q / 3400) ** 3)
    e = env(n, .045, rel) * (1 + .10 * vr) * breath(n, d); return (osc(fr, table(f, sp)) * e + bp(rng.standard_normal(n), 900, 4000) * e * .02) * v
def horn(m, d, v, rng, k=3):                   # warm horns: they get brighter when they get louder
    f = hz(m); rel = .16; n = n_(d + rel); t = tt(n); hi = 850 + 1800 * v; w = table(f, lambda h, q: 1 / h ** .55 * np.exp(-q / hi)); w2 = table(f, lambda h, q: 1 / h ** .9 * np.exp(-q / 420)); e = env(n, min(.075, d * .3), rel) * (1 - .15 * np.minimum(1, t / max(d, .2))) * breath(n, d); br = np.clip(e * e * (.75 + .35 * np.exp(-t / .12)), 0, 1); V = []
    for i in range(k):
        ct = (i - (k - 1) / 2) * 3.5 + rng.uniform(-1, 1) - 35 * np.exp(-t / .022) * (.4 + .6 * rng.random()) + 2 * slow(n, rng) + 5 * np.clip((t - .5) / .5, 0, 1) * np.sin(TAU * 4.8 * t + rng.uniform(0, 6)); fr = f * 2 ** (ct / 1200); lag = int(rng.uniform(0, .012) * SR); o = np.roll((osc(fr, w) * br + osc(fr, w2) * (1 - br)) * e, lag); o[:lag] = 0; V.append(o)
    return place(V, .4) * v
def squeeze(m, d, v, rng):                    # concertina: two steel reeds a little apart
    f = hz(m); rel = .07; n = n_(d + rel); t = tt(n); sp = lambda h, q: 1 / h ** .72 * (.7 + .5 * hump(q, 1300, .6) + .3 * hump(q, 2800, .3)) / (1 + (q / 4300) ** 3) * np.where(h % 2 == 0, .8, 1)
    w = table(f, sp); e = env(n, .028, rel) * (1 + .05 * slow(n, rng, 4)) * (1 - .12 * np.minimum(1, t / max(d, .1))); a = osc(f * 2 ** ((2.6 + 1.0 * slow(n, rng, 2)) / 1200), w); b = osc(f * 2 ** ((-2.6 + 1.0 * slow(n, rng, 2)) / 1200), w)
    click = add(np.zeros(n), nail(rng, 900, 3500, 2.5, .05)); return np.stack([a * .62 + b * .38, a * .38 + b * .62]) * e * v + click * v
# ------------------------------------------------ struck things
def modes(f, parts, sec, rng, det=.0008, atk=.0012):
    n = n_(sec); t = tt(n); y = np.zeros(n)
    for r, a, tau in parts:
        q = f * r * (1 + rng.uniform(-det, det))
        if q < SR * .46: k = min(n, n_(tau * 7)); y[:k] += a * np.sin(TAU * q * t[:k] + rng.uniform(-.4, .4)) * np.exp(-t[:k] / tau)
    return y * np.minimum(1, t / atk)
def piano(m, d, v, rng):                      # soft felt piano
    f = hz(m); B = 2.2e-4 * 2 ** ((m - 60) / 12 * .9); H = int(min(18, 6500 / f)); T1 = 1.5 * (262 / f) ** .55; n = n_(max(d, .3) + .9); t = tt(n).astype(np.float32); y = np.zeros(n); br = 2.0 + 4.0 * v
    for h in range(1, H + 1):
        a = np.exp(-(h - 1) / br) * abs(np.sin(np.pi * h * .122) / np.sin(np.pi * .122)) ** .5 / h ** .35; q = h * f * np.sqrt(1 + B * h * h); tau = T1 / (1 + .33 * (h - 1))
        if a < .006: continue
        k = min(n, n_(tau * 14)); u = t[:k]; e = np.exp(-u / np.float32(tau * 3.2)); ed = .72 * e * e * e + .28 * e; y[:k] += a * ed * (np.sin(np.float32(TAU * q) * u) + .8 * np.sin(np.float32(TAU * q * 1.00042) * u + np.float32(.7)))
    y *= np.minimum(1, t / .003) / 2.2; add(y, lp(nail(rng, 80, 900, 9, .30 * v), 1200)); return tail(y, max(d, .3), .16) * v
def glock(m, d, v, rng): return modes(hz(m), [(1, 1, .75), (2.76, .30 * v, .28), (5.40, .16 * v, .10), (8.9, .05 * v, .04)], 2.6, rng) * v
def bell(m, d, v, rng):                       # a ship's bell
    return modes(hz(m), [(.5, .30, 2.6), (1, 1, 1.9), (1.003, .5, 1.7), (1.19, .32, 1.3), (1.5, .20, 1.0), (2, .62, 1.0), (2.51, .18, .5), (3.01, .24, .42), (4.17, .13, .2), (5.4, .08, .11)], 6, rng, .0004) * v
def drop(m, d, v, rng):                       # water drop: a short tone that jumps up
    n = n_(.3); t = tt(n); f = hz(m) * (.82 + .18 * np.minimum(1, t / .03)); return np.sin(TAU * np.cumsum(f) / SR) * np.exp(-t / .035) * np.minimum(1, t / .002) * v
def skin(f0, f1, tau, sec, rng, drop=.03, over=(1.59, 2.14, 2.65), oa=.3, nz=.25, nlp=1800):
    n = n_(sec); t = tt(n); f = f1 + (f0 - f1) * np.exp(-t / drop); p = TAU * np.cumsum(f) / SR; y = np.sin(p) * np.exp(-t / tau)
    for i, r in enumerate(over): y += oa / (1 + i) * np.sin(p * r + i) * np.exp(-t / (tau * .45 / (1 + .5 * i)))
    y += nz * lp(rng.standard_normal(n), nlp) * np.exp(-t / .018); return y * np.minimum(1, t / .0012)
def frame(m, d, v, rng):                      # m 0 = deep stroke, 1 = edge stroke, 2 = soft finger
    if m == 0: return skin(118, 82, .20, .9, rng, .03, oa=.32, nz=.35) * v
    if m == 1: return (skin(330, 290, .045, .3, rng, .02, oa=.5, nz=.6, nlp=5200) + .35 * add(np.zeros(n_(.3)), nail(rng, 1500, 6000, 14, 1))) * v * .8
    return skin(210, 170, .05, .3, rng, oa=.3, nz=.5, nlp=2500) * v * .7
def tom(m, d, v, rng): f = hz(m); return np.tanh(1.4 * skin(f * 1.5, f, .24, 1.1, rng, .035, oa=.35, nz=.45, nlp=2600)) * v
def taiko(m, d, v, rng): f = hz(m); return np.tanh(1.8 * (skin(f * 1.9, f, .42, 2.0, rng, .04, oa=.4, nz=.8, nlp=1500) + .25 * add(np.zeros(n_(2.0)), nail(rng, 700, 3000, 8, 1)))) * v
def shaker(m, d, v, rng): n = n_(.12); t = tt(n); return bp(rng.standard_normal(n), 3800, 11000) * np.minimum(1, t / .018) * np.exp(-np.maximum(0, t - .018) / .022) * v * .7
def spoons(m, d, v, rng): return modes(900 + 160 * m, [(1, 1, .012), (2.3, .5, .008), (4.1, .3, .005)], .1, rng, .02) * v
IRON = [(1, .8, .5), (1.47, .7, .42), (2.09, .75, .33), (2.56, .5, .28), (3.39, .55, .2), (4.08, .4, .15), (5.33, .34, .1), (6.9, .25, .07), (8.7, .18, .04)]
def anvil(m, d, v, rng): y = modes(hz(m), IRON, 2.4, rng, .004, .0006) * .5; add(y, nail(rng, 2500, 11000, 3, .5)); add(y, skin(190, 90, .06, .4, rng) * .7); return np.tanh(y * 1.5) * v
def tick(m, d, v, rng): return modes(hz(m), [(1, 1, .05), (1.47, .6, .04), (2.56, .5, .025), (4.08, .4, .015)], .4, rng, .01, .0006) * v
def chain(m, d, v, rng):                      # links that run: many small iron knocks
    n = n_(d + .5); y = np.zeros(n); t = 0.0
    while t < d:
        u = t / d; i = n_(t); f = rng.uniform(900, 2300); add(y, modes(f, [(1, 1, .04), (1.61, .7, .03), (2.43, .5, .018), (3.7, .4, .01)], .25, rng, .02, .0005) * np.sin(np.pi * min(1, u + .08)) * rng.uniform(.35, 1), i); t += rng.uniform(.022, .07)
    return y * v * .5
def swell(m, d, v, rng):                      # a cymbal-like wave of air that rises to the next bar
    n = n_(d + .25); t = tt(n); e = np.where(t < d, (t / d) ** 2.6, np.exp(-(t - d) / .09)); x = rng.standard_normal((2, n)); return np.stack([bp(q, 1800, 9000, 1) for q in x]) * e * v * .4
def water(m, d, v, rng):                      # small waves at the quay wall
    n = n_(d + 1.5); t = tt(n); e = np.clip(t / (d * .55), 0, 1) ** 1.6 * np.clip((d + 1.5 - t) / (d * .45 + 1.5), 0, 1) ** 2; x = rng.standard_normal((2, n)); return np.stack([bp(q, 260, 1500, 1) + .25 * bp(q, 2000, 6000, 1) * e for q in x]) * e * v * .5
def shimmer(m, d, v, rng):                    # high glass air for the summon
    f = hz(m); n = n_(d + .6); t = tt(n); y = np.zeros((2, n))
    for i in range(6): p = rng.uniform(-.8, .8); o = np.sin(TAU * f * 2 ** (rng.uniform(-9, 9) / 1200) * t + rng.uniform(0, 6)) * (.6 + .4 * np.sin(TAU * rng.uniform(3, 7) * t + rng.uniform(0, 6))); y[0] += o * np.cos((p + 1) * np.pi / 4); y[1] += o * np.sin((p + 1) * np.pi / 4)
    return y / 3 * env(n, d * .4, .6) * v
INST = {k: v for k, v in list(globals().items()) if callable(v) and k in 'lute harp cittern bass strings cello spicc choir choir_oo choir_ah whistle reed horn squeeze piano glock bell drop frame tom taiko shaker spoons anvil tick chain swell water shimmer'.split()}
WOODY = [(105, 5, 2.5), (205, 4, 3), (410, 2.5, 3), (780, 1.5, 3), (2600, -2, 1)]
BODY = dict(lute=WOODY, harp=[(150, 3, 2), (330, 3, 2.5), (700, 1.5, 2)], cittern=[(190, 4, 3), (430, 3.5, 3), (950, 2, 2)], bass=[(75, 2, 1.5), (160, 3, 2), (700, 2, 1.5)], piano=[(130, 2, 1.5), (420, 1.5, 1.5)])
CUT = dict(bass=36, taiko=34, frame=55, tom=50, strings=110, cello=75, choir=80, choir_oo=80, choir_ah=80, whistle=220, reed=150, horn=90, squeeze=150, piano=60, lute=70, harp=70, cittern=95, glock=350, bell=150, anvil=130, tick=300, chain=400, water=200, shimmer=500, spicc=90)
# ------------------------------------------------ loudness (ITU BS.1770 filters for this sample rate)
def kw(x):
    x = np.atleast_2d(x); y = np.stack([shelf(q, 1500, 4.0) for q in x]); return np.stack([hp(q, 38, 2) for q in y])
def lufs(x, gate=True, each=False):
    y = kw(x); w = n_(.4); s = n_(.1); c = np.cumsum(np.pad(np.sum(y * y, 0), (1, 0))); i = np.arange(0, y.shape[1] - w + 1, s); p = (c[i + w] - c[i]) / w; L = -.691 + 10 * np.log10(p + 1e-12)
    if each: return L
    q = p[L > -70]
    if not len(q): return -99.0
    if gate: q2 = q[-.691 + 10 * np.log10(q) > -.691 + 10 * np.log10(q.mean()) - 10]; q = q2 if len(q2) else q
    return float(-.691 + 10 * np.log10(q.mean()))
# ------------------------------------------------ the room
def room(t60, seed=7, pre=.018, dark=4200):
    rng = np.random.default_rng(seed); n = n_(t60 * 1.15); t = tt(n); out = []
    for ch in range(2):
        x = rng.standard_normal(n); y = np.zeros(n)
        for lo, hi, k, a in ((90, 350, 1.05, .8), (350, 1400, 1.0, 1.0), (1400, dark, .68, .75), (dark, 12000, .36, .4)): y += a * bp(x, lo, hi, 1) * np.exp(-6.9 * t / (t60 * k))
        y *= np.minimum(1, t / .03) ** .7; e = np.zeros(n + n_(pre)); e[n_(pre):] = y
        for j in range(9): e[n_(.006 + .055 * rng.random())] += rng.uniform(2.0, 4.5) * rng.choice([-1, 1]) * (1 - j * .07)
        out.append(e / np.sqrt(np.sum(e * e)))
    return np.stack(out)
def ring_conv(x, ir):                         # the echo of the end lies on the start: no seam
    n = x.shape[-1]; m = ir.shape[-1]; k = next_fast_len(n + m, True); y = irfft(rfft(x, k, workers=1) * rfft(ir, k, workers=1), k, workers=1)[..., :n + m]; o = y[..., :n].copy(); r = y[..., n:]; o[..., :r.shape[-1]] += r; return o
# ------------------------------------------------ tracks and mix
class Mix:
    def __init__(s, sec, loop=True, tail=0.0):
        s.n = n_(sec); s.loop = loop; s.N = s.n + (0 if loop else n_(tail)); s.dry = np.zeros((2, s.N)); s.wet = np.zeros((2, s.N)); s.cache = {}; s.log = []; s.score = []
    def track(s, inst, notes, level, pan=0.0, send=.25, hum=6, delay=None, label=None, eq=None, fade=None):
        """notes: list of (start s, length s, note, velocity 0..1). level = loudness of this track alone in LUFS before the master"""
        if not notes: return
        fn = INST[inst]; rng = np.random.default_rng(zlib.crc32((inst + str(label) + str(level)).encode())); b = np.zeros((2, s.N)); cnt = {}
        for t, d, m, v in notes:
            cnt[m] = c = cnt.get(m, -1) + 1; vb = round(min(1, max(.05, v * (1 + .06 * rng.standard_normal()))) * 12) / 12 or 1 / 12; key = (inst, m, round(d, 2), vb, c % 3)
            if key not in s.cache: s.cache[key] = fn(m, round(d, 2), vb, np.random.default_rng(zlib.crc32(repr(key).encode())))
            y = s.cache[key]; y = np.stack([y, y]) * .7071 if y.ndim == 1 else y; i = n_(max(0, t) + abs(rng.normal(0, hum / 1000)) * (1 if t <= 0 else rng.choice([-1, 1]))); i = max(0, i)
            if s.loop:
                i %= s.N; L = y.shape[1]; k = 0
                while k < L: m_ = min(L - k, s.N - i); b[:, i:i + m_] += y[:, k:k + m_]; k += m_; i = 0
            else: m_ = min(y.shape[1], s.N - i); b[:, i:i + m_] += y[:, :m_] if m_ > 0 else 0
        for f, db, q in BODY.get(inst, []) + (eq or []): b = np.stack([s.wrapf(lambda z: peak(z, f, db, q), x) for x in b])
        if inst in CUT: b = np.stack([s.wrapf(lambda z: hp(z, CUT[inst], 2), x) for x in b])
        if fade is not None: b *= fade(np.arange(s.N) / SR)
        if delay: dt, fb, k = delay; o = b.copy(); [o.__iadd__(np.roll(b[::(-1 if j % 2 else 1)], n_(dt * j), 1) * k * fb ** (j - 1)) for j in range(1, 6)]; b = o
        l0 = lufs(b); g = 10 ** ((level - l0) / 20); b *= g; b[0] *= np.sqrt(2) * np.cos((pan + 1) * np.pi / 4); b[1] *= np.sqrt(2) * np.sin((pan + 1) * np.pi / 4)
        s.dry += b; s.wet += b * send; s.log.append((label or inst, inst, len(notes), level, round(20 * np.log10(np.abs(b).max() + 1e-9), 1))); s.score.append((label or inst, inst, notes))
    def wrapf(s, f, x):                       # filters that already know the end of the loop
        if not s.loop: return f(x)
        k = min(s.N, SR); return f(np.concatenate([x[-k:], x]))[k:]
    def master(s, target, t60=1.6, wet=1.0, seed=7, dark=4200, press=2.0, bright=0.0, low=0.0):
        ir = room(t60, seed, dark=dark); w = np.stack([s.wrapf(lambda z: hp(z, 140, 2), x) for x in s.wet]); w = np.stack([ring_conv(w[i] * .85 + w[1 - i] * .15, ir[i]) if s.loop else ring_conv(np.pad(w[i], (0, 1)), ir[i])[:s.N] for i in range(2)]); x = s.dry + w * wet
        x = np.stack([s.wrapf(lambda z: hp(z, 32, 2), q) for q in x])
        mid = (x[0] + x[1]) / 2; side = (x[0] - x[1]) / 2; side = s.wrapf(lambda z: hp(z, 130, 2), side); x = np.stack([mid + side, mid - side])    # the deep part is in the middle
        if bright: x = np.stack([s.wrapf(lambda z: shelf(z, 3200, bright), q) for q in x])
        if low: x = np.stack([s.wrapf(lambda z: peak(z, 85, low, .8), q) for q in x])
        x *= 10 ** ((target - lufs(x)) / 20); x = s.comp(x, target + 3, press, .02, .22)
        for _ in range(3): x *= 10 ** ((target - lufs(x)) / 20); x = s.limit(x, .80)
        return x
    def comp(s, x, thr, ratio, atk, rel):
        B = 64; k = x.shape[1] // B + 1; p = np.pad(kw(x) ** 2, ((0, 0), (0, k * B - x.shape[1]))).sum(0).reshape(k, B).mean(1); L = -.691 + 10 * np.log10(p + 1e-10); g = np.zeros(k); e = -40.0; a = np.exp(-B / SR / atk); r = np.exp(-B / SR / rel)
        for lap in range(2 if s.loop else 1):
            for i in range(k): l = L[i]; c = a if l > e else r; e = l + (e - l) * c; o = e - thr; g[i] = 0 if o < -4 else -(1 - 1 / ratio) * (o + 4) ** 2 / 16 * (1 if o < 4 else 0) if o < 4 else -(1 - 1 / ratio) * o
        G = np.interp(np.arange(x.shape[1]), np.arange(k) * B + B / 2, g, period=k * B if s.loop else None); s.red = float(-g.min()); return x * 10 ** (G / 20)
    def limit(s, x, top):                     # looks 3 ms ahead, true peak by 4 times oversampling
        B = 32; n = x.shape[1]; k = n // B + 1; pk = np.zeros(k)
        for q in x: u = np.abs(resample_poly(q, 4, 1)); u = np.pad(u, (0, k * B * 4 - len(u))).reshape(k, -1).max(1); pk = np.maximum(pk, u)
        need = np.minimum(1, top / np.maximum(pk, 1e-9)); W = 3; m = need.copy()
        for j in range(-W, W + 1): m = np.minimum(m, np.roll(need, j))
        g = m.copy(); r = np.exp(-B / SR / .09); e = 1.0
        for lap in range(2):
            for i in range(k): e = m[i] if m[i] < e else 1 + (e - 1) * r if 1 + (e - 1) * r < m[i] else m[i]; g[i] = e
        h = np.array([1, 2, 3, 2, 1]) / 9; g = np.convolve(np.pad(g, 2, 'wrap'), h, 'valid'); G = np.interp(np.arange(n), np.arange(k) * B + B / 2, g, period=k * B); return x * G
