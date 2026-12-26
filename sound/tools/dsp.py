"""Building blocks for the Horizons battle sounds. All calculated, no recordings."""
import numpy as np
from scipy.signal import butter, sosfilt, sosfiltfilt, stft, istft, fftconvolve, lfilter
SR = 44100
rng = np.random.default_rng(1)
def reseed(s): 
    global rng; rng = np.random.default_rng(s)
def R(a, b): return float(rng.uniform(a, b))
def N(sec): return int(round(sec * SR))
def T(sec): return np.arange(N(sec)) / SR
def noise(sec): return rng.standard_normal(N(sec)) * 0.33
NAMES = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
def hz(n):
    if not isinstance(n, str): return float(n)
    s = '#' in n; return 440 * 2 ** ((NAMES[n[0]] + s + int(n[-1]) * 12 - 57) / 12)
def bp(x, lo, hi, order=2): return sosfilt(butter(order, [lo, min(hi, 20000)], 'band', fs=SR, output='sos'), x)
def lp(x, f, order=2): return sosfilt(butter(order, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, order=2): return sosfilt(butter(order, f, 'high', fs=SR, output='sos'), x)
def drive(x, k): return np.tanh(x * k) / np.tanh(k)
def curve(pts, sec, log=False):
    """breakpoints (time, value) -> one value for each sample"""
    t = T(sec); a = np.array([p[0] for p in pts], float); v = np.array([p[1] for p in pts], float)
    return np.exp(np.interp(t, a, np.log(v))) if log else np.interp(t, a, v)
class Buf:
    def __init__(s, sec): s.x = np.zeros(N(sec))
    def add(s, t0, y, g=1.0):
        i = N(t0); n = min(len(y), len(s.x) - i)
        if n > 0: s.x[i:i + n] += y[:n] * g
        return s
def shape(x, a=0.0005, r=0.004):
    n = len(x); i = min(n // 2, max(2, N(a))); j = min(n // 2, max(2, N(r))); x = x.copy()
    x[:i] *= np.linspace(0, 1, i); x[-j:] *= np.linspace(1, 0, j) ** 2; return x
def dec(sec, tau): return np.exp(-T(sec) / tau)
def swell(sec, peak, p0=2.0, p1=1.5):
    x = np.linspace(0, 1, N(sec)); e = np.where(x < peak, (x / max(peak, 1e-6)) ** p0, ((1 - x) / (1 - peak)) ** p1); return e
# ---- layer 1: the click
def click(ms=4, lo=1800, hi=9000, amp=1.0):
    d = ms * 4 / 1000 + .004; x = bp(noise(d), lo, hi) * dec(d, ms / 1000) * 3
    x[:3] *= [.2, .6, 1]; return amp * x
# ---- layer 2: the body, a thump that falls in pitch
def thump(f0, f1, tau, amp=1.0, drop=0.02, k=1.6, atk=.0008):
    d = tau * 6.5; t = T(d); f = f1 + (f0 - f1) * np.exp(-t / drop); ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) * np.exp(-t / tau); x *= np.minimum(1, t / atk)
    return amp * (drive(x, k))
# ---- layer 3: material, a set of ringing parts [ratio, loudness, tau]
def modal(f, parts, amp=1.0, det=0.012, atk=0.0006):
    d = max(p[2] for p in parts) * 6.5; t = T(d); y = np.zeros(len(t))
    for r, a, tau in parts:
        q = f * r * (1 + R(-det, det))
        if q < 16000: y += a * np.sin(2 * np.pi * q * t) * np.exp(-t / (tau * R(.88, 1.12)))
    return amp * y * np.minimum(1, t / atk)
WOOD = [(1, 1, .038), (2.57, .6, .024), (4.3, .35, .014), (6.7, .22, .008), (9.4, .12, .005)]
STAFF = [(1, 1, .05), (2.76, .7, .03), (5.4, .4, .016), (8.9, .2, .009)]
HOLLOW = [(1, 1, .055), (1.82, .5, .03), (3.1, .35, .018), (5.2, .18, .009)]
IRON = [(1, .8, .16), (1.47, .7, .15), (2.09, .75, .12), (2.56, .5, .11), (3.39, .55, .085), (4.08, .4, .07), (5.33, .34, .05), (6.9, .25, .036), (8.7, .18, .026), (11.3, .12, .018)]
PLATE = [(1, 1, .3), (1.34, .8, .27), (1.73, .8, .24), (2.31, .7, .2), (2.98, .55, .16), (3.77, .5, .13), (4.63, .4, .1), (5.81, .33, .075), (7.4, .25, .05), (9.6, .16, .03)]
BLADE = [(1, .7, .085), (1.31, .5, .075), (2.03, .8, .06), (2.74, .6, .05), (3.6, .5, .04), (4.4, .3, .03)]
STONE = [(1, 1, .02), (1.7, .8, .016), (2.9, .7, .011), (4.7, .5, .007), (7.3, .3, .004)]
SHELL = [(1, 1, .018), (1.63, .8, .016), (2.41, .6, .011), (3.9, .5, .007), (5.7, .3, .005)]
GLASS = [(1, 1, .16), (2.32, .6, .11), (4.25, .4, .06), (6.63, .2, .035)]
BELL = [(.5, .25, .5), (1, 1, .42), (1.19, .28, .3), (1.5, .2, .24), (2, .6, .26), (2.51, .16, .14), (3.01, .25, .13), (4.17, .13, .07), (5.4, .07, .045)]
MALLET = [(1, 1, .19), (3.93, .22, .05), (9.2, .08, .015)]
PLUCK = [(1, 1, .28), (2, .6, .2), (3, .42, .14), (4, .26, .1), (5, .16, .07), (6, .1, .05), (7, .07, .035), (9, .04, .02)]
def note(n, parts=MALLET, amp=1.0, stretch=1.0): return modal(hz(n), [(r, a, t * stretch) for r, a, t in parts], amp, det=.0008, atk=.0015)
# ---- moving filter: gain(f, t) painted on the time and frequency plane
def paint(x, g, win=512):
    pad = win; X = np.concatenate([np.zeros(pad), x, np.zeros(pad)])
    f, t, Z = stft(X, SR, nperseg=win, noverlap=win * 3 // 4)
    Z *= g(np.maximum(f, 20)[:, None], (t - pad / SR)[None, :]); y = istft(Z, SR, nperseg=win, noverlap=win * 3 // 4)[1]
    return y[pad:pad + len(x)]
def hump(f, c, w): return np.exp(-.5 * (np.log2(f / c) / w) ** 2)
# ---- moving air: a swing, a gust
def whoosh(sec, f0, fm, f1, w=.55, peak=.45, amp=1.0, p0=1.8, p1=1.6, low=.5, flutter=0, fl_d=.4):
    def g(f, t):
        x = np.clip(t / sec, 0, 1); c = np.exp(np.interp(x, [0, peak, 1], np.log([f0, fm, f1])))
        return hump(f, c, w) + low * hump(f, c * .42, w * .9) + .35 * hump(f, c * 2.3, w * .5)
    y = paint(noise(sec), g) * swell(sec, peak, p0, p1)
    if flutter: y *= 1 - fl_d * (.5 + .5 * np.sin(2 * np.pi * flutter * T(sec) + R(0, 6)))
    return amp * 2.2 * y
# ---- many small grains: straw, sand, sparks, ice, rattling parts
def grains(sec, rate, env, lo, hi, tau=.003, amp=1.0, q=None):
    b = Buf(sec); n = N(sec); t = 0.0
    while t < sec:
        e = env(t / sec); t += rng.exponential(1 / rate) 
        if t >= sec: break
        a = e * R(.25, 1) ** 1.6
        f = np.exp(R(np.log(lo), np.log(hi))); u = tau * R(.5, 1.6); d = u * 6; tt = T(d)
        g = np.sin(2 * np.pi * f * tt) * np.exp(-tt / u) if q else bp(noise(d + .002), f * .6, f * 1.6)[:len(tt)] * np.exp(-tt / u) * 3
        b.add(t, g, a)
    return amp * b.x
# ---- rope and timber under load: it sticks and slips
def creak(sec, r0, r1, parts, amp=1.0, peak=.5, jit=.25):
    n = N(sec); x = np.zeros(n); t = 0.0
    while t < n:
        u = t / n; e = (u / peak if u < peak else (1 - u) / (1 - peak)); x[int(t)] = e * R(.5, 1)
        t += SR / (r0 * (r1 / r0) ** u) * R(1 - jit, 1 + jit)
    d = max(p[2] for p in parts) * 6; tt = T(d); ir = sum(p[1] * np.sin(2 * np.pi * p[0] * tt) * np.exp(-tt / p[2]) for p in parts)
    return amp * fftconvolve(x, ir)[:n]
ROPE = [(310, 1, .012), (590, .8, .009), (1130, .5, .006), (2300, .3, .003)]
TIMBER = [(170, 1, .03), (296, .9, .022), (520, .7, .015), (1010, .4, .008), (1900, .2, .004)]
RUST = [(420, .6, .04), (910, 1, .03), (1370, .8, .025), (2240, .6, .015), (3100, .3, .01)]
def chain(sec, rate, env, amp=1.0, f=900):
    b = Buf(sec); t = 0.0
    while t < sec - .03:
        b.add(t, modal(f * R(.8, 1.9), [(1, 1, .03), (1.58, .8, .024), (2.7, .6, .015), (4.4, .4, .008)], .5), env(t / sec) * R(.4, 1)); b.add(t, click(1.2, 2500, 10000, .3), env(t / sec)); t += R(.6, 1.4) / rate
    return amp * b.x
# ---- tones
def tone(sec, f, harm=(1, .4, .2, .1), vib=0, vd=0, a=.02, r=.1, amp=1.0, det=0.0):
    """f = number, note or curve"""
    f = f if isinstance(f, np.ndarray) else np.full(N(sec), hz(f)); f = f[:N(sec)] * (1 + vd * np.sin(2 * np.pi * vib * T(sec)))
    y = np.zeros(N(sec))
    for d in ((0,) if not det else (-det, det)):
        ph = 2 * np.pi * np.cumsum(f * (1 + d)) / SR
        for i, h in enumerate(harm): y += h * np.sin((i + 1) * ph) * (f * (i + 1) < 15000)
    e = np.minimum(1, T(sec) / a) * np.minimum(1, T(sec)[::-1] / r); return amp * y * e * e * (3 - 2 * e) / (2 if det else 1)
def bubble(f, up, sec, amp=1.0):
    t = T(sec); q = f * (1 + up * (t / sec) ** 1.6); return amp * np.sin(2 * np.pi * np.cumsum(q) / SR) * np.exp(-t / (sec * .35)) * np.minimum(1, t / .002)
# ---- voices: a rough throat through moving formants
def throat(sec, pitch, forms, rough=.03, breath=.15, growl=0, gd=.5, slope=1.05, amp=1.0, env=None, w=.16):
    f = curve(pitch, sec, True); n = len(f)
    j = lp(rng.standard_normal(n), 28, 1); j /= (np.std(j) + 1e-9); f = f * (1 + rough * j); ph = 2 * np.pi * np.cumsum(f) / SR; x = np.zeros(n)
    kmax = int(min(60, 9500 / f.min()))
    for k in range(1, kmax + 1): x += np.sin(k * ph + .3 * k * k) / k ** slope * (k * f < 11000)
    if growl: x *= 1 - gd * (.5 + .5 * np.sin(2 * np.pi * growl * T(sec) + 1.2 * np.sin(2 * np.pi * growl * .37 * T(sec))))
    x = x * .5 + breath * noise(sec) * 3
    ts = [p[0] for p in forms]
    def g(fr, t):
        o = .03
        for i in range(len(forms[0][1])):
            c = np.exp(np.interp(t, ts, [np.log(p[1][i]) for p in forms])); o = o + hump(fr, c, w * (1.6 if i == 0 else 1)) * (.62 ** i)
        return o
    y = paint(x, g, 1024); e = curve(env, sec) if env else swell(sec, .25, .7, .9); return amp * y * e
# ---- attack shaper: where a fast level meter runs ahead of a slow one, the sound gets louder. It gives the punch back
def punch(x, db=7.0):
    e = np.abs(x) + 1e-9
    def foll(ms): a = np.exp(-1 / (SR * ms / 1000)); return lfilter([1 - a], [1, -a], e)
    q = np.clip(foll(1.5) / (foll(28) + 1e-5), 1, 12); g = np.minimum(q ** .55, 10 ** (db / 20)); return x * lfilter([.12], [1, -.88], g)
def crunch(sec, tau, lo=280, hi=2400, k=5, amp=1.0): return amp * bp(np.tanh(bp(noise(sec), lo, hi) * dec(sec, tau) * k * 3) , lo * .8, hi * 1.6) * dec(sec, tau * 1.6)
# ---- the room
_ir = {}
def ir(sec, bright, seed=5):
    k = (sec, bright, seed)
    if k not in _ir:
        r = np.random.default_rng(seed); n = N(sec); t = np.arange(n) / SR; x = r.standard_normal(n) * np.exp(-t / (sec / 5.5)); x = lp(x, bright, 1); x[:N(.007)] = 0
        y = np.zeros(n)
        for d, a in ((.0091, .8), (.0147, .65), (.0213, .55), (.0318, .42), (.0437, .3)): y[N(d)] += a * 6
        y = lp(y, bright, 1) + x; _ir[k] = hp(y, 160) / np.sqrt(np.sum(y ** 2))
    return _ir[k]
def room(x, wet=.18, sec=.35, bright=4500, pre=0): 
    w = fftconvolve(x, ir(sec, bright))[:len(x)]; return x + wet * w * 1.6
def echoes(x, d, fb, n=4, cut=3500):
    y = x.copy(); e = x
    for i in range(1, n + 1):
        e = lp(e, cut, 1); k = N(d * i)
        if k < len(x): y[k:] += e[:len(x) - k] * fb ** i
    return y
# ---- measuring: K curve of BS.1770 plus the view of a small phone speaker
def _shelf(f=1500, g=4):
    A = 10 ** (g / 40); w = 2 * np.pi * f / SR; c = np.cos(w); r = np.sin(w) * np.sqrt(2) * np.sqrt(A)
    b = [A * (A + 1 + (A - 1) * c + r), -2 * A * (A - 1 + (A + 1) * c), A * (A + 1 + (A - 1) * c - r)]; a = [A + 1 - (A - 1) * c + r, 2 * (A - 1 - (A + 1) * c), A + 1 - (A - 1) * c - r]; return np.array(b) / a[0], np.array(a) / a[0]
_sb, _sa = _shelf()
def kw(x): return hp(lfilter(_sb, _sa, x), 38)
def phone(x): return hp(x, 300, 4)
def short(x, win=.1):
    w = N(win); p = np.concatenate([[0], np.cumsum(np.concatenate([x, np.zeros(w)]) ** 2)]); return 10 * np.log10(np.max(p[w:] - p[:-w]) / w + 1e-12)
def loud(x): return .5 * short(kw(x)) + .5 * (short(phone(kw(x))) + 2)
