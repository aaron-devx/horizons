"""Sounds of chapter 2 "Lift Oil" and of the grand ultimates. Same format as sounds.py: S2[name] = (file, variants, loudness dB, function(variant)). Files: ch2, ults.
Ultimates: eight kinds (fall sweep rise beam bell storm ink iron), three sounds each:
   ult_go_<kind>   the way to the hit, 0.42 s, loudest at its end (start it 0.42 s before the hit)
   ult_tap_<kind>  a hit before the last one, 0.55 s, two variants
   ult_hit_<kind>  the last, deep hit with its long rest, about 2 s"""
from dsp import *
import dsp, sounds
from sounds import room, P, dirt, gloop, zap, thunder, ice, crackle, flame, riser, throat, iron, on, sc, A, O, U_, E_, I_, G1
S2 = {}
def snd(grp, db, n=1, name=None):
    def d(f): S2[name or f.__name__] = (grp, n, db, f); return f
    return d
def noise_(n): return dsp.rng.standard_normal(n) * .33
def duckin(x, lo=.3, ms=70):                  # what comes behind a hit waits a moment: the hit stays clean
    t = np.arange(len(x)) / SR; return x * (lo + (1 - lo) * np.clip(t / (ms / 1000), 0, 1) ** 1.3)
def fit(x, n): return x[:n] if len(x) >= n else np.concatenate([x, np.zeros(n - len(x))])
def slide(sec, a, b, harm=(1, .5, .3, .2), amp=.2, p=.8, det=.003, vib=0, vd=0): return tone(sec, curve([(0, a), (sec, b)], sec, True), harm, vib, vd, sec * p, sec * (1 - p) * .9, amp, det)
def air(sec, pts, w=.55, amp=1.0, low=.5):    # moving air with a free line of (time, Hz, strength)
    ts = [p[0] for p in pts]; F = np.log([p[1] for p in pts]); G = [p[2] for p in pts]
    y = paint(noise(sec), lambda f, t: hump(f, np.exp(np.interp(t, ts, F)), w) + low * hump(f, .42 * np.exp(np.interp(t, ts, F)), w * .9))
    return amp * 2.2 * y * np.interp(T(sec), ts, G)
def flap(sec, r0, r1, f=900, amp=1.0, env=None):    # loose cloth in the wind: many soft slaps
    b = Buf(sec); t = 0.0
    while t < sec - .05:
        u = t / sec; e = env(u) if env else 1; b.add(t, click(5, f * .45, f * 2.6, .8), e * R(.5, 1)); b.add(t, whoosh(.07, f * R(.8, 1.3), f * 1.2, f * .5, .6, .1, .8, .5), e * R(.5, 1)); t += R(.75, 1.25) / (r0 + (r1 - r0) * u)
    return amp * b.x

# =============================================================== THE GRAND ULTIMATES
def chord(sec, notes, tau, amp, bright=1.0):  # a short choir of horns under the hit: the hit becomes a grand one, and small speakers have something to play
    t = T(sec); y = np.zeros(len(t))
    for i, n in enumerate(notes):
        f = hz(n)
        for c in (-.0022, .0024):
            for h in range(1, 9): y += np.sin(2 * np.pi * f * h * (1 + c) * t + h * h * .4) / h ** (1.15 / bright) * np.exp(-t / (tau / (1 + .22 * h))) * (f * h < 7000) / len(notes)
    return amp * y * np.minimum(1, t / .012)
def hall(x, wet, sec, bright):                # a big room that opens only after the hit, and without the deep part: big and still clean
    from scipy.signal import fftconvolve
    w = hp(fftconvolve(hp(x, 220), dsp.ir(sec, bright))[:len(x)], 200); return x + wet * 1.7 * duckin(w, .12, 130)
def clear(x): return x - .45 * bp(x, 230, 430, 1)     # less of the range where many sounds together get muddy
def slam(sec, sub=48, size=1.0, bright=1.0, body=1.0, deb=1.0, ch=('D3', 'A3', 'D4'), chord_a=.3):
    """the deep hit: a crack, a knock that every phone can play (620 to 150 Hz), a deep fall below it, then the air that goes away"""
    b = Buf(sec); r = Buf(sec)
    b.add(0, click(4, 1600, 12000, 1.7 * bright)); b.add(0, click(9, 500, 3200, 1.0))
    b.add(0, thump(300, sub, .24 * size, 1.55, .042, 2.8)); b.add(.0005, thump(640, 152, .105 * size, 1.25, .024, 2.4)); b.add(0, thump(1250, 340, .04, .6, .011, 1.6)); b.add(.001, crunch(.7, .085 * size, 260, 2600, 6, 1.05 * body))
    r.add(0, whoosh(min(sec, 1.15), 5200 * bright, 1500, 210, .85, .012, 1.25, .5, 2.6, .9)); r.add(.06, grains(min(sec - .1, 1.25), 55, lambda u: (1 - u) ** 1.9, 520, 4200, .007, .55 * deb)); r.add(.004, chord(min(sec - .05, 1.7), ch, .62, chord_a))
    return drive(b.x, 1.5) + duckin(r.x)
def ult_hit(kind, sec, wet, colour, base, own, mix=1.0, rsec=1.1):
    """base: words for slam(). own(b, sec): the voice of the kind. Both are equally strong, times mix"""
    def g(v):
        c = Buf(sec); own(c, sec); y = slam(sec, **base); c = drive(c.x, 1.1); c = c * 10 ** ((short(kw(y)) - short(kw(c))) / 20) * mix
        return hall(clear(y + c), wet, rsec * 1.7, colour)
    S2['ult_hit_' + kind] = ('ults', 1, -10, g)
def tap(kind, wet, colour, own, f=1.0):
    def g(v):
        p = P(v, .07) * f; b = Buf(.55); b.add(0, click(3.5, 1800, 11000, 1.2)); b.add(0, thump(330 * p, 66, .1, 1.35, .024, 2.6)); b.add(0, thump(680 * p, 175, .05, .95, .015, 2)); b.add(.001, crunch(.35, .04, 300, 2600, 6, .8)); y = drive(b.x, 1.5)
        c = Buf(.55); own(c, p); c = drive(c.x, 1.1); c = c * 10 ** ((short(kw(y)) - 1 - short(kw(c))) / 20); return room(y + c, wet, .5, colour)
    S2['ult_tap_' + kind] = ('ults', 2, -14.8, g)
def go(kind, f): S2['ult_go_' + kind] = ('ults', 1, -17, lambda v: f())
GO = .42
def up(sec=GO, k=2.2): return np.linspace(0, 1, N(sec)) ** k
# ---- fall: something as big as a house comes from the sky
def _(): b = Buf(GO); b.add(0, slide(GO, 1500, 260, (1, .3, .12), .32, .9)); b.add(0, air(GO, [(0, 4200, .1), (.3, 1900, .8), (GO, 520, 1.3)], .5, .9)); return b.x * (.25 + .75 * up(k=1.2))
go('fall', _)
def _(b, s):
    b.add(0, modal(118, [(r, a, t * 2.2) for r, a, t in WOOD], 1.5)); b.add(.001, modal(236, PLATE, .55)); b.add(.002, modal(74, HOLLOW, 1.0))
    b.add(.0, grains(.5, 240, lambda u: (1 - u) ** 2, 500, 3500, .009, 1.1))                                   # the ground breaks
    for t, a in ((.30, .95), (.49, .5)): b.add(t, thump(260, 66, .09, 1.5 * a, .02, 2.4)); b.add(t, thump(600, 170, .05, .9 * a, .015, 2)); b.add(t, modal(160, WOOD, 1.5 * a)); b.add(t, crunch(.3, .035, 300, 2000, 5, a)); b.add(t, click(5, 900, 7000, 1.6 * a))
    b.add(.5, grains(1.1, 38, lambda u: (1 - u) ** 1.4, 600, 3600, .009, .8))
ult_hit('fall', 2.4, .34, 4200, dict(sub=44, size=1.15, bright=.95, chord_a=.26), _)
def _(b, p): b.add(0, modal(380 * p, WOOD, 1.6)); b.add(0, modal(190 * p, WOOD, 1.0)); b.add(.003, grains(.35, 170, lambda u: (1 - u) ** 2, 600, 3800, .007, 1))
tap('fall', .2, 4000, _)
# ---- sweep: one long cut from left to right
def _(): b = Buf(GO); b.add(0, air(GO, [(0, 500, .05), (.25, 1500, .5), (GO, 4300, 1.4)], .4, 1)); b.add(0, slide(GO, 880, 2350, (1, .2), .10, .95)); return b.x
go('sweep', _)
def _(b, s):
    b.add(0, whoosh(.55, 1600, 5200, 700, .42, .12, 2.3, .4, 1.7, .9)); b.add(.0, paint(noise(.22), lambda f, t: hump(f, 6500 * np.exp(-t * 9), .5)) * dec(.22, .06) * 7)      # the air is torn
    b.add(.002, modal(1175, [(r, a, t * 4.2) for r, a, t in BLADE], .55)); b.add(.004, modal(1760, [(r, a, t * 3) for r, a, t in BLADE], .3))
    b.add(.12, whoosh(.8, 700, 2600, 300, .5, .2, 1.1, .7, 1.8, .8, 14, .3)); b.add(.3, whoosh(.9, 2400, 1500, 500, .5, .1, .6, .7, 1.8))
ult_hit('sweep', 2.2, .34, 6500, dict(sub=52, size=.9, bright=1.25, body=.8, deb=.4, ch=('D3', 'A3', 'E4')), _)
def _(b, p): b.add(0, whoosh(.2, 2200 * p, 6000 * p, 1400, .4, .12, 2, .4, 1.6, .5)); b.add(.001, modal(1480 * p, BLADE, .5))
tap('sweep', .16, 6500, _, 1.08)
# ---- rise: the ground opens, something comes up
def _(): b = Buf(GO); x = bp(noise(GO), 60, 260, 2) * 5 * up(k=1.4) * (1 + .5 * np.sin(2 * np.pi * 19 * T(GO))); b.add(0, drive(x, 2)); b.add(0, grains(GO, 120, lambda u: u ** 1.6, 700, 3500, .006, .8)); b.add(0, slide(GO, 73, 165, (1, .8, .6, .45, .3, .2), .35, .95)); return b.x
go('rise', _)
def _(b, s):
    b.add(0, air(.95, [(0, 300, 1.4), (.16, 900, 1.5), (.45, 3300, .75), (.95, 5200, 0)], .5, 1.3, .8)); b.add(.0, grains(.5, 300, lambda u: (1 - u) ** 1.3, 380, 2600, .012, 1.5)); b.add(.0, modal(150, [(r, a, t * 3) for r, a, t in STONE], 1.4))
    b.add(.0, slide(.6, 98, 392, (1, .6, .4, .3, .2), .4, .25)); b.add(.13, thump(210, 58, .12, 1.0, .03, 2.6)); b.add(.13, crunch(.4, .05, 280, 2000, 6, 1.0))
    for t in (.62, .74, .81, .95, 1.02, 1.2): b.add(t + R(0, .03), modal(R(260, 520), [(r, a, t_ * .6) for r, a, t_ in STONE], R(.1, .2))); b.add(t, thump(190, 90, .03, .16, .01))     # stones fall down again
ult_hit('rise', 2.4, .32, 3800, dict(sub=42, size=1.2, bright=.85, body=1.2, deb=1.4, ch=('D3', 'F3', 'A3', 'D4'), chord_a=.24), _)
def _(b, p): b.add(0, air(.4, [(0, 350, 1.4), (.1, 1300, 1), (.4, 3500, 0)], .5, 1.2)); b.add(0, modal(210 * p, STONE, 1.2)); b.add(0, grains(.3, 200, lambda u: (1 - u) ** 1.6, 450, 2800, .009, 1.1))
tap('rise', .18, 3800, _, .95)
# ---- beam: light that has weight
def _(): b = Buf(GO); b.add(0, slide(GO, 294, 1175, (1, .5, .35, .2, .12), .3, .96, .004)); b.add(0, slide(GO, 440, 1760, (1, .3), .12, .96)); b.add(0, grains(GO, 110, lambda u: u ** 1.5, 3500, 9500, .004, .5, q=1)); return b.x
go('beam', _)
def _(b, s):
    d = 1.0; e = np.interp(T(1.25), [0, .02, .75, 1.0, 1.25], [0, 1, .85, .25, 0]); w = 1 + .16 * np.sin(2 * np.pi * 31 * T(1.25))
    y = sum(tone(1.25, n, (1, .8, .62, .5, .4, .32, .25, .2, .14), 5, .002, .008, .1, a, .0035) for n, a in (('D3', .34), ('A3', .28), ('D4', .26), ('F#4', .16), ('A4', .13))); b.add(0, drive(y * w, 1.8) * e)
    b.add(0, bp(noise(1.25), 2600, 9500) * e * w * .55); b.add(.01, tone(1.3, 'D6', (1, .25), 7, .004, .01, .9, .10, .003)); b.add(.03, grains(1.5, 70, lambda u: (1 - u), 3200, 9500, .006, .35, q=1)); b.add(.98, whoosh(.7, 5200, 2000, 600, .6, .03, .6, .5, 2))
ult_hit('beam', 2.4, .34, 7500, dict(sub=50, size=1.0, bright=1.15, body=.7, deb=.25, ch=('D3', 'A3', 'D4', 'F#4'), chord_a=.3), _, .95, 1.3)
def _(b, p): y = sum(tone(.4, n, (1, .8, .6, .45, .3, .2), a=.004, r=.3, amp=a, det=.004) for n, a in (('D4', .3), ('A4', .22), ('D5', .16))); b.add(0, drive(y, 1.8)); b.add(0, bp(noise(.3), 3000, 9500) * dec(.3, .07) * .8)
tap('beam', .2, 7500, _, 1.05)
# ---- bell: a bell as big as a tower, struck once
BIG = [(.5, .55, 1.0), (1, 1, .95), (1.003, .6, .9), (1.19, .5, .7), (1.5, .34, .5), (2, .8, .62), (2.006, .4, .6), (2.52, .26, .34), (3.01, .4, .3), (4.17, .24, .17), (5.4, .15, .1), (6.8, .1, .06)]
def _(): b = Buf(GO); x = modal(hz('D4'), [(r, a, t * .3) for r, a, t in BIG], .5, .001); b.add(0, fit(x, N(GO))[::-1] * up(k=.6)); b.add(0, air(GO, [(0, 400, 0), (GO, 1500, .9)], .4, .7)); return b.x    # a bell that runs backwards
go('bell', _)
def _(b, s): b.add(0, modal(hz('D3'), BIG, 1.0, .0007)); b.add(0, modal(hz('A3'), [(r, a, t * .7) for r, a, t in BIG], .4, .0007)); b.add(0, modal(hz('D4'), [(r, a, t * .6) for r, a, t in BIG], .3, .0007)); b.add(0, click(6, 900, 7000, 1.4)); b.add(0, modal(330, [(r, a, t * .4) for r, a, t in PLATE], .5))
ult_hit('bell', 2.6, .38, 5500, dict(sub=49, size=1.0, bright=1.0, body=.6, deb=.12, ch=('D3', 'A3'), chord_a=.14), _, 1.12, 1.5)
def _(b, p): n = 'D4' if p < 1 else 'A4'; b.add(0, modal(hz(n), [(r, a, t * .32) for r, a, t in BIG], .9, .0007))
tap('bell', .26, 5500, _)
# ---- storm: two strokes of lightning, the sky answers
def _(): b = Buf(GO); b.add(0, zap(GO, 160, 1.2, 60) * up(k=1.5)); b.add(0, grains(GO, 90, lambda u: u ** 1.4, 2500, 9500, .002, .9)); b.add(0, bp(noise(GO), 70, 300) * 3 * up(k=1.6)); return b.x
go('storm', _)
def _(b, s):
    for t, a in ((0, 1.2), (.085, 1.0), (.2, .55)): b.add(t, click(3, 2200, 13000, 3 * a)); b.add(t, paint(noise(.3), lambda f, q: hump(f, 5200 * np.exp(-q * 7) + 500, .8)) * dec(.3, .05) * 6 * a); b.add(t, zap(.2, 240 + 160 * a, 1.4 * a, 140))
    b.add(.0, thunder(s * .95, 1.35)); b.add(.085, crunch(.6, .1, 200, 2200, 7, 1.6)); b.add(.085, thump(230, 46, .2, 1.3, .035, 3)); b.add(.42, thump(120, 48, .2, .7, .05, 2.5))
ult_hit('storm', 2.6, .34, 5200, dict(sub=45, size=1.1, bright=1.3, body=1.1, deb=.3, chord_a=.2), _, 1.0, 1.4)
def _(b, p): b.add(0, zap(.22, 300 * p, 1.6, 130)); b.add(0, paint(noise(.25), lambda f, q: hump(f, 5000 * np.exp(-q * 8) + 500, .8)) * dec(.25, .04) * 6)
tap('storm', .2, 5200, _)
# ---- ink: a wave that swallows the light
def _(): b = Buf(GO); b.add(0, gloop(GO, 18, 1.0, 90, 220) * up(k=1.0)); b.add(0, air(GO, [(0, 1500, .1), (GO, 260, 1.4)], .7, 1.1)); b.add(0, slide(GO, 233, 92, (1, .6, .5, .3), .3, .95)); return b.x
go('ink', _)
def _(b, s):
    b.add(0, whoosh(.9, 1700, 700, 150, .9, .04, 2.0, .4, 1.8, 1.2)); b.add(0, crunch(.4, .07, 180, 1100, 5, 1.4)); b.add(.01, gloop(1.0, 26, 1.7, 150, 640)); b.add(0, bubble(95, 1.7, .35, 1.3)); b.add(.09, bubble(150, 1.5, .2, .9))
    b.add(.02, tone(1.5, curve([(0, 147), (.4, 110), (1.5, 73)], 1.5, True), (1, .6, .8, .35, .5, .2), 4, .06, .02, 1.2, .34)); b.add(.03, tone(1.4, curve([(0, 208), (1.4, 104)], 1.4, True), (1, .4, .5), 5, .05, .05, 1.2, .16))
    for i in range(11): t = .45 + i * .1 + R(0, .06); b.add(t, bubble(R(380, 1100), R(.5, 1.3), .07, R(.2, .5))); b.add(t, click(3, 900, 4500, R(.1, .25)))   # drops
ult_hit('ink', 2.5, .28, 2600, dict(sub=43, size=1.25, bright=.7, body=.9, deb=.2, ch=('D3', 'G#3', 'D4'), chord_a=.2), _, 1.05, 1.2)
def _(b, p): b.add(0, bubble(150 * p, 1.6, .2, 1.4)); b.add(0, whoosh(.3, 1800, 800, 250, .8, .05, 1.4, .4)); b.add(.03, gloop(.4, 22, 1, 200, 700))
tap('ink', .16, 2800, _, .92)
# ---- iron: a wall of iron falls into place
def _(): b = Buf(GO); b.add(0, chain(GO, 46, lambda u: .25 + .75 * u ** 1.4, 1.0, 800)); b.add(0, air(GO, [(0, 300, .1), (GO, 1100, 1.1)], .5, .8)); return b.x
go('iron', _)
def _(b, s):
    b.add(0, modal(98, [(r, a, t * 1.9) for r, a, t in PLATE], 1.1)); b.add(0, modal(147, [(r, a, t * 1.8) for r, a, t in PLATE], .8)); b.add(.001, modal(440, [(r, a, t * 2.2) for r, a, t in IRON], .6)); b.add(.002, modal(1175, [(r, a, t * 2.4) for r, a, t in BLADE], .22))
    b.add(.16, chain(.8, 24, lambda u: (1 - u) ** 1.4, .5, 1000)); b.add(.36, thump(190, 58, .1, 1.0, .02, 2.6)); b.add(.36, modal(196, PLATE, .55)); b.add(.36, click(4, 1500, 10000, .9))    # the bolt closes
ult_hit('iron', 2.5, .32, 5800, dict(sub=48, size=1.05, bright=1.1, body=.9, deb=.3, chord_a=.16), _, 1.08, 1.3)
def _(b, p): b.add(0, modal(220 * p, PLATE, .8)); b.add(0, modal(620 * p, IRON, .4)); b.add(.02, chain(.25, 40, lambda u: 1 - u, .4, 1200))
tap('iron', .2, 5800, _)
@snd('ults', -21)
def ult_glow(v):                              # the rest that glows on the ground for a second
    b = Buf(1.1); [b.add(.02 * i, tone(1.05, n, (1, .3, .12), 5, .004, .05, .9, .3, .003)) for i, n in enumerate(('D4', 'A4', 'D5'))]; b.add(0, grains(1.0, 40, lambda u: 1 - u, 2500, 8000, .005, .4, q=1)); return room(b.x, .4, .8, 6000)

# =============================================================== THE LEANING WOOD: WIND, GRASS, ROPES
def grass(sec, env, amp=1.0, lo=2200, hi=9500): return amp * (grains(sec, 520, env, lo, hi, .0022, .8) + bp(noise(sec), 2600, 8200) * np.array([env(u) for u in np.linspace(0, 1, 60)]).repeat(N(sec) // 60 + 1)[:N(sec)] * .16)
@snd('ch2', -24, 2)
def gust_bows(v):                             # 1.4 s: the grass bows, the ropes take the load. A warning that gets stronger
    d = 1.4; b = Buf(d); b.add(0, click(4, 900, 4000, .15)); b.add(0, grass(d, lambda u: (.15 + u) ** .8 * min(1, (1 - u) * 6), 1.1)); b.add(0, air(d, [(0, 420, .3), (.9, 760 + 80 * v, .8), (1.3, 950, 1), (d, 900, 0)], .4, .7)); b.add(.25, creak(.95, 14 + 3 * v, 40, ROPE, 1.0, .85)); b.add(.4, creak(.8, 9, 24, TIMBER, .9, .7)); return b.x
@snd('ch2', -17, 2)
def gust_blows(v):                            # 2 s: the great wind. Two voices of air, leaves, one blow at the start that everybody feels
    d = 2.0; b = Buf(d); b.add(0, click(8, 400, 3500, .5)); b.add(0, thump(190, 72, .1, .8, .04, 2.2)); b.add(0, air(d, [(0, 500, .5), (.22, 1500, 1.3), (.7, 950 + 150 * v, .95), (1.2, 1250, .75), (d, 420, 0)], .55, 1.2, .9)); b.add(0, air(d, [(0, 2500, .3), (.2, 4600, .55), (1.0, 3200, .35), (d, 1800, 0)], .4, .8, .2))
    b.add(.05, air(d - .05, [(0, 620, 0), (.3, 780, .9), (.8, 690, .7), (1.2, 760, .5), (d - .05, 560, 0)], .07, 1.5, 0)); b.add(0, grass(d, lambda u: max(0, 1 - u) ** 1.2, .8)); b.add(.2, creak(1.1, 30, 13, TIMBER, .7, .2)); return room(b.x, .14, .5, 4000)
@snd('ch2', -18.5)
def gust_held(v):                             # the bow stands: the wind parts at it, the sail cloth is tight, a clear fifth says "well done"
    d = 1.15; b = Buf(d); b.add(0, thump(210, 78, .07, .9, .02, 2)); b.add(0, click(5, 800, 5000, .6)); b.add(0, modal(150, WOOD, .7)); b.add(0, air(d, [(0, 1800, .9), (.3, 3400, .7), (d, 2200, 0)], .35, .8, .15)); b.add(.03, note('D4', PLUCK, .4)); b.add(.03, note('A4', PLUCK, .36)); b.add(.1, note('D5', MALLET, .3)); return room(b.x, .25, .5)
@snd('ch2', -23, 2)
def wood_creak(v): d = 1.0; b = Buf(d); b.add(0, creak(d, 11 + 4 * v, 26, TIMBER, 1.2, .55)); b.add(.1, creak(.8, 22, 46 + 8 * v, ROPE, .8, .6)); b.add(.62 + .08 * v, modal(230, WOOD, .3)); return room(b.x, .22, .45, 3200)
@snd('ch2', -26, 2)
def slide_grass(v): d = .5; b = Buf(d); b.add(0, click(6, 500, 3000, .4)); b.add(0, grass(d, lambda u: np.sin(np.pi * u ** .6), 1)); b.add(0, whoosh(d, 500, 1100 + 200 * v, 400, .5, .35, .7)); return b.x
# ---- hush: the wood that stops breathing
@snd('ch2', -22)
def hush_fades(v):                            # 1.1 s: the wind goes away, one last leaf
    d = 1.15; b = Buf(d); b.add(0, air(d, [(0, 1200, 1), (.4, 850, .7), (.8, 480, .25), (d, 300, 0)], .5, 1.1, .7)); b.add(0, grass(d, lambda u: max(0, 1 - 1.4 * u) ** 1.5, .7)); b.add(.72, click(4, 1500, 5000, .12)); b.add(.0, slide(1.0, 440, 294, (1, .1), .06, .3)); return b.x
@snd('ch2', -29)
def hush_quiet(v):                            # one small high tone and far away a sleeping breath: stand still
    d = 1.7; b = Buf(d); b.add(0, tone(1.6, 'A5', (1, .08), 3, .002, .12, 1.1, .3, .0012)); b.add(.0, tone(1.6, 'E5', (1, .06), 3, .002, .2, 1.1, .14)); b.add(.35, air(1.1, [(0, 420, 0), (.45, 520, .55), (1.1, 380, 0)], .3, .5, .2)); return room(b.x, .4, .8)
@snd('ch2', -21)
def hush_loud(v):                             # the wind comes back: walk
    d = 1.3; b = Buf(d); b.add(0, click(6, 600, 3000, .2)); b.add(0, air(d, [(0, 420, .35), (.35, 1250, 1.2), (.8, 1050, .8), (d, 900, 0)], .5, 1.1, .8)); b.add(0, grass(d, lambda u: np.sin(np.pi * u ** .5), .9)); b.add(.3, creak(.7, 12, 24, TIMBER, .5)); return b.x
@snd('ch2', -15.5)
def hush_awake(v):                            # a hundred gulls wake up at once
    d = 1.9; b = Buf(d); b.add(0, throat(.2, [(0, 900), (.05, 1500), (.2, 1000)], [(0, G1), (.2, sc(G1, .85))], .04, .15, slope=.8)); b.add(0, click(5, 900, 7000, .8))
    for i in range(9): t = .16 + i * .15 + R(-.04, .04); f = R(.75, 1.15); b.add(t, throat(.3, [(0, 720 * f), (.08, 1160 * f), (.3, 700 * f)], [(0, G1), (.3, sc(G1, .8))], .04, .15, slope=.8), .62 * (1 - i / 14))
    b.add(.05, flap(1.75, 17, 10, 1100, .9, lambda u: np.sin(np.pi * u ** .6))); b.add(.08, flap(1.7, 13, 9, 750, .8, lambda u: np.sin(np.pi * u ** .6))); b.add(0, whoosh(1.5, 300, 900, 500, .7, .3, .9)); return room(b.x, .28, .7, 5000)
@snd('ch2', -26, 3)
def key(v): b = Buf(.6); f = (1840, 2060, 1700)[v]; b.add(0, click(1.2, 3500, 12000, .3)); b.add(0, modal(f, [(1, 1, .09), (1.52, .5, .06), (2.74, .5, .05), (4.1, .2, .02)], .6)); b.add(.07 + .02 * v, modal(f * 1.33, [(1, 1, .06), (2.74, .4, .03)], .35)); return room(b.x, .5, .9, 6500)     # one key of Lucasta, a step
# =============================================================== KITES, REEL
@snd('ch2', -21, 2)
def kite_string(v): p = P(v, .08); b = Buf(.5); b.add(0, click(2.5, 1500, 8000, .9)); b.add(0, modal(247 * p, PLUCK, .7, .01)); b.add(.004, slide(.2, 740 * p, 300, (1, .4, .2), .22, .05)); b.add(.03, whoosh(.35, 1800, 3600, 900, .4, .2, .8)); b.add(.05, creak(.25, 90, 40, ROPE, .5, .2)); return b.x
@snd('ch2', -19, 2)
def kite_falls(v): d = .85; b = Buf(d); b.add(0, click(4, 700, 4500, .6)); b.add(0, flap(.48, 24, 34, 1000, 1.0, lambda u: .5 + .5 * u)); b.add(0, slide(.48, 820 + 90 * v, 280, (1, .3, .3), .2, .3, vib=17, vd=.05)); b.add(.5, thump(230, 90, .05, 1.1, .015, 2)); b.add(.5, click(7, 500, 4000, .9)); b.add(.5, modal(420, WOOD, .5)); b.add(.51, grass(.3, lambda u: (1 - u) ** 2, .8)); return room(b.x, .15, .3)
@snd('ch2', -20)
def kite_good(v): b = Buf(.9); b.add(0, flap(.4, 20, 12, 1000, .8, lambda u: 1 - u)); b.add(0, click(3, 900, 5000, .5)); [b.add(.05 + .07 * i, note(n, PLUCK, .4)) for i, n in enumerate(('D5', 'F#5', 'A5'))]; return room(b.x, .25, .5)
@snd('ch2', -18.5)
def kite_hung(v): b = Buf(1.1); b.add(0, click(3, 1200, 8000, .9)); b.add(0, modal(520, IRON, .4)); b.add(0, thump(230, 100, .04, .8)); b.add(.05, modal(300, WOOD, .5)); b.add(.12, note('A4', BELL, .3)); b.add(.2, note('D5', BELL, .34)); b.add(.1, flap(.5, 16, 8, 900, .4, lambda u: 1 - u)); return room(b.x, .28, .6)
@snd('ch2', -16)
def kites_turn(v):                            # the old post turns, all wild kites come down
    d = 2.0; b = Buf(d); b.add(0, click(5, 900, 5000, .6)); b.add(0, creak(1.0, 10, 60, TIMBER, 1.3, .7)); b.add(.1, creak(.9, 22, 90, RUST, .5, .8)); b.add(.3, whoosh(.9, 400, 1900, 900, .5, .7, 1.0, 1.2, 1.2, .6, 12, .4)); b.add(.35, flap(1.0, 14, 40, 900, .8, lambda u: u))
    for i in range(5): t = 1.08 + .11 * i + R(0, .03); b.add(t, thump(230 - 12 * i, 90, .045, 1, .014, 2)); b.add(t, click(6, 600, 4500, .8)); b.add(t, modal(R(330, 480), WOOD, .4))
    return room(b.x, .24, .5)
@snd('ch2', -23, 2)
def reel_runs(v): b = Buf(.4); p = P(v, .1); b.add(0, click(3, 900, 5000, .6)); b.add(0, modal(460 * p, HOLLOW, .8)); b.add(.11, modal(520 * p, HOLLOW, .5)); b.add(.11, click(3, 1000, 5000, .4)); b.add(.05, creak(.3, 60, 90, ROPE, .5)); b.add(.0, grass(.25, lambda u: 1 - u, .5)); return b.x        # it hops through the grass
@snd('ch2', -18)
def reel_taken(v): b = Buf(.7); b.add(0, click(5, 800, 5000, .9)); b.add(0, thump(220, 100, .045, 1)); b.add(0, modal(420, HOLLOW, .9)); b.add(.06, creak(.5, 40, 110, ROPE, 1.1, .8)); b.add(.42, modal(196, PLUCK, .5)); return room(b.x, .16, .3)
@snd('ch2', -23, 3)
def reel_pull(v): b = Buf(.42); p = P(v, .06); [b.add(.055 * i, modal(610 * p * (1 + .03 * i), WOOD, .5)) or b.add(.055 * i, click(2, 1800, 8000, .5)) for i in range(5)]; b.add(0, creak(.4, 50, 95, ROPE, .9, .7)); return b.x                                   # the ratchet, one step
@snd('ch2', -18)
def reel_slips(v): d = .75; b = Buf(d); b.add(0, click(2.5, 1800, 10000, 1.1)); b.add(0, modal(165, PLUCK, .6, .02)); b.add(.0, whoosh(.45, 1400, 4800, 1500, .4, .2, 1.1, .6)); [b.add(.03 + .42 * (i / 15) ** 1.4, modal(900 - 25 * i, WOOD, .4)) for i in range(15)]; b.add(.05, slide(.4, 294, 660, (1, .4, .3), .15, .4)); return room(b.x, .16, .3)
@snd('ch2', -14)
def reel_down(v):                             # the big box kite falls on the grass
    d = 1.4; b = Buf(d); b.add(0, thump(260, 58, .13, 1.4, .03, 2.8)); b.add(0, thump(560, 170, .06, .9, .02, 2)); b.add(0, click(6, 900, 9000, 1.3)); b.add(0, modal(170, [(r, a, t * 1.6) for r, a, t in HOLLOW], 1.3)); b.add(.001, crunch(.4, .05, 280, 2400, 6, .9)); b.add(.012, modal(260, WOOD, .8)); b.add(.03, flap(.7, 26, 8, 700, .8, lambda u: (1 - u) ** 1.4)); b.add(.17, modal(330, WOOD, .6)); b.add(.17, thump(210, 90, .04, .6)); b.add(.02, grass(.7, lambda u: (1 - u) ** 2, .8)); return room(drive(b.x, 1.5), .24, .5, 4000)
# =============================================================== NESTS
@snd('ch2', -21)
def nest_in(v): d = .75; b = Buf(d); b.add(0, throat(.16, [(0, 900), (.16, 620)], [(0, G1), (.16, sc(G1, .8))], .05, .3, slope=.9), .5); b.add(.1, thump(220, 100, .05, .9)); b.add(.1, grains(.5, 380, lambda u: (1 - u) ** 1.7, 1500, 8000, .003, 1.2)); b.add(.1, click(7, 600, 3500, .8)); b.add(.28, creak(.4, 30, 14, TIMBER, .5)); return room(b.x, .14, .3)
@snd('ch2', -18.5)
def nest_out(v): d = .95; b = Buf(d); b.add(0, click(4, 900, 6000, .9)); b.add(0, modal(190, WOOD, 1.2)); b.add(0, thump(240, 85, .06, 1.1)); b.add(0, grains(.7, 320, lambda u: (1 - u) ** 1.3, 1500, 8500, .003, 1.0)); b.add(.08, throat(.32, [(0, 1150), (.1, 1400), (.32, 620)], [(0, G1), (.32, sc(G1, .7))], .06, .25, 30, .5, slope=.85), .8); b.add(.15, flap(.7, 22, 12, 1100, .8, lambda u: 1 - u)); return room(b.x, .18, .4)
@snd('ch2', -20)
def nest_again(v): d = .8; b = Buf(d); b.add(0, flap(.6, 11, 19, 950, 1, lambda u: .5 + .5 * u)); b.add(0, click(4, 800, 4500, .5)); b.add(.1, whoosh(.6, 400, 1400, 1000, .5, .6, .8)); b.add(.3, throat(.36, [(0, 700), (.1, 1150), (.36, 860)], [(0, G1), (.36, sc(G1, .85))], .04, .15, slope=.8), .8); return room(b.x, .18, .4)
@snd('ch2', -24)
def moss_heal(v): b = Buf(.8); [b.add(.08 * i, bubble(f, .35, .16, .6)) for i, f in enumerate((330, 440, 587))]; b.add(0, grass(.6, lambda u: np.sin(np.pi * u), .3)); [b.add(.08 * i, note(n, MALLET, .25)) for i, n in enumerate(('E5', 'A5', 'B5'))]; return room(b.x, .3, .6)
# =============================================================== OIL HOUSE: OIL, PRESS, BUCKET
@snd('ch2', -20, 2)
def oil_slide(v): d = .7; b = Buf(d); b.add(0, click(5, 500, 3500, .5)); b.add(0, slide(.5, 260 + 40 * v, 620, (1, .5, .25), .25, .3)); b.add(0, gloop(.6, 16, .9, 240, 800)); b.add(0, whoosh(.6, 600, 2000, 700, .4, .35, .8)); return b.x
@snd('ch2', -21)
def oil_spread(v): d = .9; b = Buf(d); b.add(0, bubble(190, 1.3, .2, 1)); b.add(0, click(6, 400, 2500, .5)); b.add(.05, gloop(.85, 13, 1.1, 160, 520)); b.add(0, whoosh(.8, 900, 600, 250, .7, .1, .8)); return b.x
@snd('ch2', -19)
def press_up(v):                              # the screw turns, the stone goes up
    d = 1.15; b = Buf(d); b.add(0, click(5, 900, 6000, .5)); b.add(0, creak(1.1, 12, 46, TIMBER, 1.2, .85)); b.add(0, creak(1.1, 26, 100, RUST, .8, .9)); [b.add(.12 + .16 * i, modal(300 * 1.06 ** i, IRON, .28)) or b.add(.12 + .16 * i, click(3, 1200, 7000, .5)) for i in range(6)]; return room(b.x, .22, .45, 4000)
@snd('ch2', -13)
def press_down(v):                            # stone on wood, a wet squeeze, the building shakes
    d = 1.6; b = Buf(d); b.add(0, click(7, 900, 9000, 1.4)); b.add(0, thump(270, 50, .17, 1.6, .034, 3)); b.add(0, thump(580, 150, .08, 1.1, .02, 2.2)); b.add(0, modal(210, [(r, a, t * 3) for r, a, t in STONE], 1.3)); b.add(0, modal(140, WOOD, 1.2)); b.add(.001, crunch(.5, .07, 220, 2000, 6, 1.1)); b.add(.03, gloop(.7, 24, 1.3, 130, 600)); b.add(.03, whoosh(.5, 2200, 900, 250, .8, .06, 1.0, .5)); b.add(.3, creak(.8, 34, 10, TIMBER, .9, .15)); [b.add(R(.2, .8), modal(R(1500, 2600), GLASS, .10)) for i in range(5)]; return room(drive(b.x, 1.6), .28, .6, 3600)
@snd('ch2', -20)
def bucket_falls(v): d = .8; b = Buf(d); [(b.add(t, modal(f, HOLLOW, a)), b.add(t, click(4, 900, 6000, a)), b.add(t, thump(230, 110, .035, .8 * a)), b.add(t, modal(f * 2.7, IRON, .2 * a))) for t, f, a in ((0, 300, 1), (.2, 330, .6), (.33, 345, .35), (.42, 350, .2))]; b.add(.03, gloop(.5, 12, .6, 250, 700)); return room(b.x, .2, .35)
@snd('ch2', -13)
def bucket_pressed(v):                        # her own bucket: crack, splash, and the lid of the tub rattles
    d = 1.7; b = Buf(d); b.add(0, press_down(0)[:N(1.6)] * .7); b.add(.0, modal(420, [(r, a, t * .7) for r, a, t in HOLLOW], 1.3)); b.add(.015, crunch(.35, .05, 500, 3800, 7, 1.2)); b.add(.03, grains(.6, 180, lambda u: (1 - u) ** 1.6, 900, 5500, .005, 1.3)); b.add(.06, whoosh(.8, 3800, 1800, 500, .7, .06, 1.4, .5, 1.6)); b.add(.1, gloop(1.1, 24, 1.3, 180, 800)); [b.add(.3 + .13 * i, modal(680 + 30 * (i % 2), PLATE, .3 / (1 + .4 * i))) for i in range(6)]; return room(drive(b.x, 1.4), .25, .5, 4800)
@snd('ch2', -20)
def bucket_back(v): d = .8; b = Buf(d); b.add(0, click(3, 1200, 7000, .5)); b.add(0, chain(.6, 26, lambda u: .5 + .5 * u, .7, 1000)); b.add(.62, modal(310, HOLLOW, .9)); b.add(.62, click(4, 1000, 7000, .8)); b.add(.62, modal(820, IRON, .25)); return room(b.x, .16, .3)
# =============================================================== NIM AND HIS BARREL
def lift(sec, f0, f1, a=.2): return slide(sec, f0, f1, (1, .35, .5, .12, .2), a, .5, .005, 6, .008)       # lift oil hums, softly, and wants to go up
@snd('ch2', -21)
def pilot_rope(v): d = .7; b = Buf(d); b.add(0, click(3, 1200, 7000, .7)); b.add(0, modal(147, PLUCK, .7, .02)); b.add(.02, creak(.6, 26, 70, ROPE, 1.2, .5)); b.add(.1, modal(240, HOLLOW, .6)); b.add(.0, lift(.6, 220, 175, .15)); return room(b.x, .16, .3)
@snd('ch2', -19)
def pilot_sinks(v): d = 1.0; b = Buf(d); b.add(0, click(4, 800, 5000, .4)); b.add(0, lift(.9, 294, 147, .4)); b.add(0, creak(.8, 30, 14, TIMBER, .8)); b.add(.1, gloop(.7, 9, .8, 180, 420)); return room(b.x, .2, .4)
@snd('ch2', -20)
def pilot_boots(v): d = .5; b = Buf(d); [(b.add(t, thump(200, 95, .035, a)), b.add(t, click(5, 700, 4500, .7 * a)), b.add(t, modal(340, WOOD, .5 * a))) for t, a in ((0, 1), (.13, .75))]; b.add(.02, grains(.35, 160, lambda u: (1 - u) ** 2, 1000, 4500, .004, .6)); return room(b.x, .14, .3)
@snd('ch2', -20)
def pilot_rises(v): d = 1.1; b = Buf(d); b.add(0, click(4, 700, 4000, .3)); b.add(0, lift(1.0, 165, 370, .42)); b.add(.0, bubble(210, 1, .15, .6)); b.add(.12, bubble(290, 1, .13, .5)); b.add(.05, whoosh(.9, 400, 1500, 900, .5, .5, .7)); b.add(.4, note('A4', MALLET, .2)); return room(b.x, .25, .5)
@snd('ch2', -18)
def pilot_lands(v): d = 1.1; b = Buf(d); b.add(0, thump(220, 74, .08, 1.2, .02, 2.2)); b.add(0, modal(150, [(r, a, t * 1.8) for r, a, t in HOLLOW], 1.2)); b.add(0, click(6, 700, 5000, .9)); b.add(.16, modal(176, HOLLOW, .6)); b.add(.16, click(4, 800, 4000, .4)); b.add(.05, gloop(.6, 9, .7, 170, 460)); b.add(.1, creak(.6, 30, 12, ROPE, .6, .2)); return room(b.x, .22, .4)
# =============================================================== EGGSHELLS, MASTS, THE LAMP OF THE NEST
def rolls(sec, r0, f, parts, amp, env):       # something big that is not quite round
    b = Buf(sec); t = 0.0; k = 0
    while t < sec - .06: u = t / sec; e = env(u); b.add(t, thump(170 * R(.9, 1.1), 78, .04, .9, .014, 2), e); b.add(t, modal(f * (1.0, 1.12, .93, 1.2)[k % 4], parts, .7), e); b.add(t, click(4, 700, 5000, .5), e); k += 1; t += R(.92, 1.08) / r0
    b.add(0, bp(noise(sec), 90, 700) * np.array([env(u) for u in np.linspace(0, 1, 50)]).repeat(N(sec) // 50 + 1)[:N(sec)] * 1.1); return amp * b.x
BIGSHELL = [(1, 1, .05), (1.63, .8, .04), (2.41, .6, .028), (3.9, .5, .016), (5.7, .3, .01)]
@snd('ch2', -18.5)
def shell_roll(v): d = 1.6; b = Buf(d); b.add(0, rolls(d, 7.5, 520, BIGSHELL, 1, lambda u: (.45 + .55 * np.sin(np.pi * min(1, u * 1.3))) * min(1, (1 - u) * 4))); b.add(0, grains(d, 60, lambda u: 1 - u, 1500, 6000, .004, .5)); return room(b.x, .2, .35)
@snd('ch2', -16)
def shell_crush(v): d = .95; b = Buf(d); b.add(0, click(4, 1200, 10000, 1.3)); b.add(0, thump(250, 72, .08, 1.3, .02, 2.4)); b.add(0, modal(640, BIGSHELL, 1.1)); b.add(.004, crunch(.3, .04, 700, 5200, 7, 1.0)); b.add(.02, grains(.8, 170, lambda u: (1 - u) ** 1.7, 1300, 7000, .006, 1.3, q=1)); return room(drive(b.x, 1.4), .2, .4, 6000)
@snd('ch2', -18.5)
def mast_roll(v): d = 1.6; b = Buf(d); b.add(0, click(6, 700, 5000, .8)); b.add(0, rolls(d, 6, 190, WOOD, 1.2, lambda u: min(1, .6 + u) * min(1, (1 - u) * 4))); b.add(.0, creak(1.3, 20, 30, TIMBER, .7)); [b.add(.3 * i + .1, modal(540, IRON, .16)) for i in range(5)]; return room(b.x, .22, .45, 3600)
@snd('ch2', -21)
def lamp_floats(v): d = 1.6; b = Buf(d); [b.add(.06 * i, tone(1.4, curve([(0, hz(n)), (1.4, hz(n) * 1.12)], 1.4, True), (1, .3, .15), 4, .005, .15, .9, .3, .004)) for i, n in enumerate(('D4', 'A4', 'D5'))]; b.add(0, whoosh(1.4, 500, 1800, 2600, .4, .6, .5)); return room(b.x, .4, .8, 6000)
@snd('ch2', -20)
def lamp_egg(v): d = 1.0; b = Buf(d); b.add(0, slide(.6, 880, 294, (1, .3, .15), .35, .5)); b.add(0, click(3, 1200, 6000, .3)); b.add(.58, thump(230, 80, .08, 1.0)); b.add(.58, modal(740, GLASS, .5)); b.add(.58, note('D5', BELL, .3)); return room(b.x, .34, .7, 6000)
@snd('ch2', -22)
def bread(v): b = Buf(.6); [b.add(t, modal(f, SHELL, .6)) or b.add(t, click(4, 700, 3500, .7)) for t, f in ((0, 620), (.09, 540), (.17, 680))]; b.add(0, grains(.5, 130, lambda u: 1 - u, 1200, 5000, .004, .8)); b.add(.26, throat(.2, [(0, 300), (.2, 240)], [(0, O), (.2, U_)], .05, .3, 20, .6), .3); return b.x
# =============================================================== ATTACKS OF CHAPTER 2 (the hit moment of the enemy)
@snd('ch2', -18, 2)
def foe_zap(v): d = .5; b = Buf(d); b.add(0, click(2, 2500, 12000, 1.4)); b.add(0, zap(.3, 380 + 90 * v, 1.2, 150)); b.add(0, thump(260, 110, .04, .9)); b.add(.03, grains(.35, 160, lambda u: (1 - u) ** 2, 3000, 9500, .002, .7)); return room(b.x, .16, .3, 6500)
@snd('ch2', -15.5)
def foe_root(v): d = 1.0; b = Buf(d); b.add(0, click(6, 700, 6000, 1.1)); b.add(0, thump(240, 58, .11, 1.4, .026, 2.8)); b.add(0, modal(170, WOOD, 1.3)); b.add(.001, crunch(.35, .05, 260, 2000, 6, .9)); b.add(.05, creak(.5, 70, 18, TIMBER, 1.2, .15)); b.add(.04, grains(.6, 120, lambda u: (1 - u) ** 1.8, 500, 3500, .008, 1)); return room(drive(b.x, 1.5), .22, .45, 3600)
@snd('ch2', -17.5)
def foe_ribbon(v): d = .85; b = Buf(d); b.add(0, click(3, 1500, 10000, 1.4)); b.add(0, thump(280, 110, .045, 1.0, .013)); b.add(0, whoosh(.22, 3200, 1700, 700, .5, .06, 1.2, .4)); b.add(.06, flap(.6, 34, 18, 1100, .8, lambda u: 1 - .6 * u)); b.add(.16, whoosh(.5, 500, 1500, 2600, .45, .7, .9, 1.0)); b.add(.16, creak(.45, 40, 95, ROPE, .7, .8)); return room(b.x, .2, .35)      # the snap, then it pulls back
@snd('ch2', -13)
def foe_box(v): return reel_down(1)
@snd('ch2', -17, 2)
def foe_slap(v): d = .45; b = Buf(d); b.add(0, click(4, 1200, 9000, 1.4)); b.add(0, thump(300, 130, .035, 1.0, .012)); b.add(0, whoosh(.2, 2600, 1400, 500, .6, .05, 1.2, .4)); b.add(.05, flap(.35, 30, 14, 1100, .7, lambda u: 1 - u)); return room(b.x, .16, .28)
@snd('ch2', -15.5)
def foe_bucket(v): d = .9; b = Buf(d); b.add(0, click(5, 900, 6500, 1.0)); b.add(0, whoosh(.45, 260, 900, 300, .6, .2, 1.3, .5)); b.add(0, modal(270, [(r, a, t * 1.4) for r, a, t in HOLLOW], 1.3)); b.add(0, thump(230, 72, .07, 1.2, .02, 2.3)); b.add(0, modal(760, IRON, .25)); b.add(.06, gloop(.5, 14, .8, 220, 700)); b.add(.0, creak(.4, 40, 20, TIMBER, .5, .3)); return room(drive(b.x, 1.3), .2, .4)
@snd('ch2', -18)
def foe_drip(v): d = 1.1; b = Buf(d); b.add(0, click(4, 1200, 7000, .7)); b.add(0, bubble(420, 1.4, .1, .9)); x = paint(noise(d), lambda f, t: hump(f, 5600 - 2000 * t, .7) + .4 * hump(f, 1300, .5)) * 2; b.add(.03, fit(x * swell(d, .08, .5, 1.3), N(d - .03))); b.add(.02, crackle(.9, 60, .9)); b.add(.05, gloop(.7, 18, .8, 260, 900)); return room(b.x, .14, .3)
@snd('ch2', -15)
def foe_lid(v): d = .95; b = Buf(d); b.add(0, click(6, 1000, 8000, 1.3)); b.add(0, thump(240, 66, .1, 1.3, .024, 2.6)); b.add(0, modal(185, WOOD, 1.4)); b.add(.004, modal(310, HOLLOW, .9)); [b.add(.09 + .05 * i, modal(400 + 40 * (i % 3), WOOD, .5 / (1 + .3 * i))) for i in range(6)]; b.add(.05, throat(.35, [(0, 120), (.35, 76)], [(0, O), (.35, U_)], .05, .3, 24, .7), .6); return room(drive(b.x, 1.4), .22, .45, 3800)
@snd('ch2', -13.5, 2)
def foe_wing(v):                              # Wing Wall: a wall of feathers. One beat with a body of air
    d = 1.15; b = Buf(d); b.add(0, click(9, 350, 2800, 1.0)); b.add(0, thump(220, 58 + 5 * v, .13, 1.4, .035, 2.6)); b.add(0, thump(460, 160, .07, .7, .02, 1.8)); b.add(0, whoosh(.6, 1500, 750, 180, .8, .06, 2.0, .4, 1.6, 1.1)); b.add(.02, flap(.6, 40, 16, 800, .9, lambda u: (1 - u) ** 1.2)); b.add(.12, whoosh(.9, 3000, 2200, 900, .5, .15, .5)); return room(drive(b.x, 1.3), .28, .6, 3600)
@snd('ch2', -13)
def foe_beak(v):                              # Boat Beak: a rowing boat hits the deck
    d = 1.3; b = Buf(d); b.add(0, click(5, 1300, 10000, 1.6)); b.add(0, thump(280, 54, .14, 1.5, .03, 2.9)); b.add(0, thump(620, 180, .07, 1.1, .018, 2.2)); b.add(0, modal(132, [(r, a, t * 2) for r, a, t in WOOD], 1.4)); b.add(.004, modal(224, HOLLOW, 1.1)); b.add(.001, crunch(.45, .06, 300, 2800, 6, 1.0)); b.add(.07, creak(.8, 60, 12, TIMBER, 1.2, .12)); b.add(.03, grains(.7, 90, lambda u: (1 - u) ** 2, 800, 5000, .006, .8)); return room(drive(b.x, 1.6), .26, .6, 4000)
@snd('ch2', -20, 2)
def foe_down(v): d = .7; b = Buf(d); b.add(0, click(9, 350, 2400, .8)); b.add(0, thump(180, 76, .08, 1.1, .03, 2)); b.add(0, whoosh(.55, 1300 + 200 * v, 900, 350, .6, .08, 1.3, .5)); b.add(.05, grains(.5, 200, lambda u: (1 - u) ** 1.5, 1800, 6000, .003, .5)); return room(b.x, .2, .4, 3500)
# =============================================================== MOTHER UPDRAFT
GB = [560, 1050, 2100]                        # the throat of a gull, twice as big
def bigcall(sec, p, F, rough=.03, gr=0, a=1.0):   # rough is made small below: a clear cry, not a noise
    rough *= .35
    return _big(sec, p, F, rough, gr, a)
def _big(sec, p, F, rough, gr, a): # one bird, two sizes: a deep horn and the cry above it
    y = throat(sec, p, F, rough, .07, gr, .4, slope=.62) + .55 * throat(sec, [(t, f * 2.01) for t, f in p], [(t, sc(f, 1.5)) for t, f in F], rough, .10, gr * .8, .4, slope=.8) + .45 * throat(sec, [(t, f * .5) for t, f in p], [(t, sc(f, .7)) for t, f in F], .008, .04, slope=.5)
    return drive(y * 1.4, 1.35) * a
@snd('ch2', -12.5)
def updraft_call(v):                          # the call of the nest: 1.9 s, starts low, breaks up, falls. Heard all over the isle
    d = 2.3; b = Buf(d); b.add(0, click(8, 400, 3500, .5)); b.add(0, thump(160, 56, .16, .8, .04, 2.2)); b.add(0, bigcall(.6, [(0, 135), (.12, 262), (.4, 248), (.6, 196)], [(0, sc(GB, .8)), (.15, GB), (.62, sc(GB, .9))])); b.add(.66, bigcall(1.5, [(0, 200), (.14, 415), (.5, 380), (1.0, 230), (1.5, 122)], [(0, sc(GB, .85)), (.2, sc(GB, 1.15)), (1.5, sc(GB, .65))], .03, 13)); b.add(.1, whoosh(2.0, 300, 900, 400, .6, .5, .6)); return room(b.x, .42, 1.4, 4200)
def wingbeat(v, a=1.0): b = Buf(.85); b.add(0, click(10, 300, 2200, .6)); b.add(0, thump(150, 62, .1, 1.0, .04, 2.2)); b.add(0, whoosh(.75, 260, 720 + 70 * v, 200, .7, .28, 1.9, .7, 1.4, 1)); b.add(.03, flap(.45, 26, 12, 700, .6, lambda u: 1 - u)); return b.x * a
@snd('ch2', -18.5, 3)
def updraft_wing(v): return room(wingbeat(v), .24, .5, 3200)
@snd('ch2', -13)
def updraft_rises(v):                         # she stands up: masts crack, four beats of the wings, then her voice
    d = 2.6; b = Buf(d); b.add(0, click(7, 800, 7000, .9)); b.add(0, modal(120, WOOD, 1.2)); b.add(0, thump(220, 54, .15, 1.2, .03, 2.7)); b.add(0, creak(1.2, 50, 12, TIMBER, 1.4, .1)); [b.add(.25 + .38 * i, wingbeat(i), .55 + .13 * i) for i in range(4)]; b.add(1.35, bigcall(1.15, [(0, 180), (.18, 400), (.5, 360), (1.15, 135)], [(0, GB), (.2, sc(GB, 1.15)), (1.15, sc(GB, .75))], .03, 17), .85); b.add(.05, grains(1.6, 110, lambda u: (1 - u), 900, 5000, .005, .6)); return room(b.x, .34, 1.1, 4000)
@snd('ch2', -13)
def updraft_gust(v):                          # the great gust: both wings, then a wall of wind
    d = 2.6; b = Buf(d); b.add(0, wingbeat(0), 1.0); b.add(.0, thump(230, 48, .18, 1.3, .04, 2.8)); b.add(0, air(d, [(0, 380, .8), (.28, 1150, 1.7), (.9, 800, 1.25), (1.6, 1000, .9), (d, 330, 0)], .6, 1.4, 1.0)); b.add(.1, air(d - .1, [(0, 420, 0), (.4, 610, 1.1), (1.1, 520, .9), (1.7, 590, .6), (d - .1, 430, 0)], .07, 1.6, 0)); b.add(0, air(d, [(0, 3000, .4), (.3, 4800, .7), (1.4, 3300, .4), (d, 2000, 0)], .4, .8, .2)); b.add(.1, grains(2.2, 200, lambda u: (1 - u) ** 1.2, 1400, 7000, .003, .8)); b.add(.2, creak(1.6, 26, 11, TIMBER, 1.0, .3)); return room(b.x, .26, .9, 3800)
@snd('ch2', -20)
def updraft_tired(v): d = 2.0; b = Buf(d); b.add(0, thump(150, 60, .1, .9, .04, 2)); b.add(0, click(8, 300, 2200, .5)); b.add(0, whoosh(.4, 900, 600, 250, .7, .1, 1.0, .5)); b.add(.3, throat(1.5, [(0, 130), (.3, 142), (1.5, 88)], [(0, sc(GB, .8)), (1.5, sc(GB, .55))], .03, .9, 7, .4, slope=.9), .8); b.add(.3, air(1.6, [(0, 900, 0), (.4, 1100, .8), (1.6, 420, 0)], .4, .8)); return room(b.x, .28, .7, 3000)
@snd('ch2', -17)
def updraft_stuck(v): d = 1.4; b = Buf(d); b.add(0, click(5, 1000, 8000, 1.1)); b.add(0, modal(150, WOOD, 1.3)); b.add(0, thump(240, 72, .09, 1.2)); [b.add(.28 + .26 * i, creak(.22, 60, 100, TIMBER, 1.1, .5)) or b.add(.28 + .26 * i, modal(210, WOOD, .5)) for i in range(4)]; b.add(.35, throat(.8, [(0, 175), (.2, 240), (.8, 160)], [(0, sc(GB, .55)), (.8, sc(GB, .5))], .05, .3, 21, .6, slope=.9), .6); return room(b.x, .24, .5, 3600)
# =============================================================== VOICES
def voice(nm, call, hurt, end, db=-20, big=0):
    S2['v_' + nm] = ('ch2', 2, db, call); S2['v_%s_hurt' % nm] = ('ch2', 2, db, hurt); S2['v_%s_end' % nm] = ('ch2', 1, db, end)
def hummer(sec, p, a=1.0): return throat(sec, p, [(0, [700, 1500, 2600]), (sec, [600, 1350, 2500])], .05, .15, 44, .7, slope=.7, amp=a)       # a paper tongue that buzzes in the wind
voice('cutstring', lambda v: on(room(hummer(.42, [(0, 230 + 30 * v), (.2, 400), (.42, 300 + 60 * v)]) + flap(.42, 26, 34, 1300, .4), .14, .25)),
    lambda v: on(room(hummer(.22, [(0, 560 + 60 * v), (.22, 300)]) + flap(.22, 40, 30, 1300, .6), .12, .2)),
    lambda v: on(room(hummer(.8, [(0, 480), (.15, 540), (.8, 130)]) + flap(.8, 34, 9, 1100, .8, lambda u: 1 - .6 * u), .16, .3)), -21)
voice('broodstump', lambda v: on(room(throat(.6, [(0, 98), (.25, 130 + 12 * v), (.6, 92)], [(0, U_), (.25, O), (.6, U_)], .03, .3, slope=.8) + creak(.6, 26, 50, TIMBER, .9, .5) + grains(.6, 90, lambda u: 1 - u, 1500, 6000, .003, .3), .2, .35, 3000)),
    lambda v: on(room(throat(.3, [(0, 200 + 20 * v), (.3, 120)], [(0, O), (.3, U_)], .05, .3, slope=.85) + creak(.3, 100, 45, TIMBER, 1.1, .2), .18, .3, 3500)),
    lambda v: on(room(throat(1.05, [(0, 170), (.3, 160), (1.05, 62)], [(0, O), (1.05, U_)], .04, .3, 9, .5, slope=.8) + creak(1.05, 60, 9, TIMBER, 1.5, .2), .24, .45, 3000)))
def pipe(notes, a=.5, breath=.5, bend=1.06, br=1):   # Comealong: a lonely wooden pipe with two boxes of air, it slides up into every note
    sec = sum(n[1] for n in notes); b = Buf(sec + .1); t = 0
    for n, d in notes: f = hz(n); c = curve([(0, f / bend), (min(.09, d * .4), f), (d * .8, f), (d, f / 1.03)], d, True); b.add(t, tone(d, c, (1, .25, .42, .1, .16, .05), 5.5, .012, .035, .07, a, .004)); b.add(t, paint(noise(d), lambda q, s: hump(q, f * 2, .12) + .5 * hump(q, f * 3.1, .2)) * swell(d, .2) * a * 4 * breath); t += d * .96
    return b.x
def cloth(x, amp=.5, r=(16, 22)): s = len(x) / SR; return x + fit(flap(s, r[0], r[1], 900, amp, lambda u: np.sin(np.pi * u) * .8 + .2), len(x))
voice('comealong', lambda v: on(room(cloth(pipe([('A4', .2), ('D5', .2), ('C5', .38)] if v == 0 else [('G4', .18), ('A4', .18), ('E5', .42)])), .3, .55)),
    lambda v: on(room(cloth(pipe([('E5', .12), (('C5', 'B4')[v], .2)], .5, .8, 1.15), .9, (30, 22)), .22, .35)),
    lambda v: on(room(cloth(pipe([('E5', .28), ('C5', .28), ('A4', .34), ('E4', .7)], .5, .9, 1.04), .5, (14, 6)), .36, .8)), -18.5)
def aunt(sec, p, F, gr=24, sq=.5): return drive(throat(sec, p, F, .022, .12, gr, .5, slope=.7) + .4 * throat(sec, [(t, f * 2.02) for t, f in p], [(t, sc(f, 1.25)) for t, f in F], .022, .08, gr, .5, slope=.9) + creak(sec, 28, 60, RUST, sq * .35, .5) + creak(sec, 18, 34, TIMBER, .28, .5), 1.2)
NAS = [420, 1150, 2350]                       # with a closed mouth: a woman who has seen your boots
voice('aunt_verjuice', lambda v: on(room(np.concatenate([aunt(.24, [(0, 118), (.1, 152 + 10 * v), (.24, 122)], [(0, NAS), (.24, U_)]), np.zeros(N(.05)), aunt(.2, [(0, 128), (.2, 112)], [(0, NAS), (.2, NAS)]), np.zeros(N(.04)), aunt(.46, [(0, 135), (.14, 190 - 14 * v), (.46, 96)], [(0, NAS), (.16, A), (.46, O)], 20)]), .24, .45, 3400)),
    lambda v: on(room(aunt(.38, [(0, 250 + 26 * v), (.1, 285), (.38, 150)], [(0, O), (.1, A), (.38, O)], 30, .8), .2, .35, 3800)),
    lambda v: on(room(aunt(1.5, [(0, 210), (.25, 225), (.9, 120), (1.5, 66)], [(0, A), (.6, O), (1.5, U_)], 11, 1.0) + fit(gloop(1.4, 12, .9, 150, 500), N(1.5)), .3, .7, 3200)), -17.5)
voice('mother_updraft', lambda v: on(room(bigcall(1.0, [(0, 140), (.18, 215 + 22 * v), (.6, 195), (1.0, 128)], [(0, sc(GB, .75)), (.2, GB), (1.0, sc(GB, .75))], .03, 0 if v else 12), .36, .9, 3800)),
    lambda v: on(room(bigcall(.5, [(0, 300 + 30 * v), (.12, 340), (.5, 175)], [(0, sc(GB, 1.1)), (.5, sc(GB, .8))], .06, 27), .3, .6, 4200)),
    lambda v: on(room(np.concatenate([bigcall(.9, [(0, 260), (.2, 300), (.9, 170)], [(0, GB), (.9, sc(GB, .8))], .04, 10), throat(1.5, [(0, 150), (.35, 175), (1.5, 98)], [(0, sc(GB, .8)), (1.5, sc(GB, .55))], .02, .4, slope=.75) * .75]), .42, 1.3, 3400)), -14.5)
voice('nim', lambda v: on(room(throat(.55, [(0, 150), (.2, 235 + 25 * v), (.55, 150)], [(0, U_), (.2, O), (.55, A)], .02, .2, slope=1.0), .2, .4)),
    lambda v: on(room(throat(.24, [(0, 260 + 20 * v), (.24, 175)], [(0, A), (.24, O)], .03, .3, slope=1.0), .16, .3)),
    lambda v: on(room(throat(.7, [(0, 200), (.25, 170), (.7, 120)], [(0, O), (.7, U_)], .02, .5, slope=1.05), .2, .4)), -21)
HARD2 = ('ult_hit', 'ult_tap', 'gust_held', 'kite_string', 'kite_falls', 'kite_hung', 'reel_taken', 'reel_down', 'reel_slips', 'nest_out', 'press_down', 'bucket', 'pilot_boots', 'pilot_lands', 'shell_crush', 'foe_', 'updraft_stuck', 'key')
