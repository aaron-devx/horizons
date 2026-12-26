"""Sounds of chapter 5 "Leave the Post" (file ch5). Same format as sounds_ch34.py: S2[name] = (file, variants, loudness dB, function(variant)). build_ch5.py calculates them.
The seven neighbours of 5-8 are the seven notes of one tune: D4 F#4 A4 D5 F#5 A5 D6, each with the tool of its owner. The three rings of the bell are D3 A3 D4."""
import sounds_ch2 as c2, sounds_ch34 as c3
from sounds_ch34 import *
from sounds_ch34 import cat, feet, grind, rockslide, rope_pull, hollow, pipe_, hill, ROCK, BRASS, HM, EE
from sounds_ch2 import *
from sounds_ch2 import noise_, duckin, fit, slide, air, flap, rolls, clear, hall, up, BIG, wingbeat
from sounds import whistle, P, dirt, iron, on, A, O, U_, E_, I_
from dsp import *
S5 = {}
def snd(db, n=1, name=None):
    def d(f): S5[name or f.__name__] = ('ch5', n, db, f); return f
    return d
CRACKED = [(.5, .5, .5), (1, 1, .42), (1.062, .8, .4), (1.21, .55, .3), (1.47, .4, .24), (1.93, .7, .26), (2.07, .5, .22), (2.61, .3, .16), (3.2, .35, .13), (4.4, .22, .08)]
SAW = [(1, 1, .5), (2.02, .35, .3), (3.05, .18, .2), (4.1, .1, .12)]
def seq(*L):                                             # (time, sound) one over the other
    n = max(N(t) + len(x) for t, x in L); y = np.zeros(n)
    for t, x in L: y[N(t):N(t) + len(x)] += x
    return y
def sing(sec, p, a=.4, vib=5.6, vd=.011): return tone(sec, curve(p, sec, True), (1, .08, .03), vib, vd, .06, sec * .35, a) + paint(noise(sec), lambda f, t: hump(f, float(np.interp(np.mean(t), [q[0] for q in p], [q[1] for q in p])) * 1.0, .03), 1024) * swell(sec, .4, .8, 1.3) * a * 3     # a long saw that sings
def teeth(sec, r0, r1, f0, f1, amp=1.0):                 # the teeth of a long saw in wood
    y = np.zeros(N(sec)); t = .0
    while t < sec - .02: u = t / sec; f = f0 + (f1 - f0) * u; q = grains(.03, 700, lambda z: 1 - z, 900, 5200, .003, 1.0) + fit(modal(f * R(.9, 1.1), WOOD, .55), N(.03)); i = N(t); m = min(len(q), len(y) - i); y[i:i + m] += q[:m] * (.5 + .5 * np.sin(np.pi * u)); t += 1 / (r0 + (r1 - r0) * u) * R(.85, 1.15)
    return amp * y
def bagfall(b, t, v=0, a=1.0): b.add(t, click(6, 350, 2600, .8 * a)); b.add(t, thump(190 - 12 * v, 58, .1, 1.4 * a, .026, 2.5)); b.add(t, dirt(.4, 260, 1700, .08, 1.3 * a)); b.add(t + .03, grains(.5, 260, lambda u: (1 - u) ** 1.6, 1300, 6500, .003, .8 * a))
# =============================================================== the things
@snd(-19.5, 2)
def bag_drops(v): b = Buf(.8); b.add(0, creak(.12, 120, 60, ROPE, .9, .3)); b.add(0, click(3, 1200, 7000, .6)); b.add(.06, slide(.6, 880 + 60 * v, 300, (1, .25, .08), .26, .85)); b.add(.06, whoosh(.62, 1700, 900, 380, .5, .7, 1.2, 1.2, .8, .5)); return room(b.x, .12, .28, 5000)
@snd(-15.5, 3)
def bag_lands(v): b = Buf(.8); bagfall(b, 0, v); return room(drive(b.x, 1.3), .16, .3, 3600)
@snd(-16, 2)
def bag_post(v): b = Buf(.9); bagfall(b, 0, v, .8); b.add(0, click(6, 900, 6500, 1.0)); b.add(0, modal(300 + 20 * v, ROCK, 1.1)); b.add(.02, crunch(.3, .05, 300, 2600, 5, .8)); b.add(.1, rockslide(.6, 70, lambda u: 1 - u, 700, 3600, .7)); return room(b.x, .18, .34, 4000)
@snd(-15, 2)
def bag_foe(v): b = Buf(.85); bagfall(b, 0, v); b.add(.0, thump(420, 130, .04, .9, .012)); b.add(.04, throat(.3, [(0, 330 + 40 * v), (.3, 170)], [(0, A), (.3, U_)], .05, .4, slope=.9), .6); b.add(.02, note('D5', PLUCK, .35)); return room(drive(b.x, 1.3), .18, .32, 4200)
@snd(-18)
def bag_floats(v):                                       # much too light: up he goes
    b = Buf(1.1); b.add(0, click(4, 900, 5000, .5)); b.add(0, slide(.8, 330, 1180, (1, .3, .1), .36, .85, vib=9, vd=.02)); b.add(0, flap(.9, 11, 22, 900, .8, lambda u: .4 + .6 * u)); b.add(.12, throat(.7, [(0, 260), (.35, 470), (.7, 420)], [(0, O), (.4, U_), (.7, I_)], .03, .3, slope=.95), .5); return room(b.x, .2, .4, 5600)
@snd(-18.5, 2)
def gull_steals(v): b = Buf(.9); b.add(0, flap(.5, 26, 16, 1100, 1.0, lambda u: 1 - u)); b.add(.02, throat(.2, [(0, 980 + 90 * v), (.06, 1250), (.2, 900)], [(0, EE), (.2, A)], .05, .12, 38, .45, slope=.85), .8); b.add(.26, throat(.26, [(0, 1080 + 90 * v), (.07, 1320), (.26, 820)], [(0, EE), (.26, A)], .05, .12, 34, .45, slope=.85), .7); b.add(.05, grains(.2, 150, lambda u: 1 - u, 1500, 7000, .003, .6)); return room(b.x, .2, .4, 6000)
@snd(-19)
def gull_supper(v): b = Buf(1.3); [b.add(t, throat(.17, [(0, f), (.05, f * 1.2), (.17, f * .8)], [(0, EE), (.17, A)], .05, .12, 40, .45, slope=.85), .6 * a) for t, f, a in ((0, 900, 1), (.22, 1020, .9), (.42, 940, .8), (.6, 1100, .8), (.86, 1010, .6))]; [b.add(.08 + .21 * i, grains(.12, 200, lambda u: 1 - u, 1600, 7500, .003, .7)) for i in range(4)]; b.add(.2, flap(.8, 20, 14, 1000, .6, lambda u: 1 - u)); return room(b.x, .24, .45, 5600)
for nm, n_, w_ in (('cliff_low', 'D4', 1.0), ('cliff_mid', 'A4', .8), ('cliff_high', 'F#5', .62)):      # the three hanging bells of 5-2
    S5[nm] = ('ch5', 1, -16, (lambda n, w: lambda v: room(seq((0, click(4, 1500, 10000, .8)), (0, modal(hz(n), [(r, a, t * .95) for r, a, t in BIG], .9, .0006)), (0, modal(hz(n) * 2.01, [(r, a, t * .5) for r, a, t in BELL], .3 * w)), (.002, thump(260, 120, .03, .5 * w))), .34, .9, 6000))(n_, w_))
@snd(-17, 2)
def saw_pull(v): d = .95; b = Buf(d + .3); b.add(0, click(3, 1500, 9000, .4)); b.add(0, teeth(d, 24, 46, 330, 430, 1.0)); b.add(0, slide(d, 620 + 30 * v, 1130, (1, .5, .22, .1), .2, .85, vib=24, vd=.012)); b.add(0, whoosh(d, 900, 3000, 1800, .5, .6, .8)); return room(b.x, .18, .34, 5600)
@snd(-17, 2)
def saw_push(v): d = .95; b = Buf(d + .3); b.add(0, click(3, 1500, 9000, .4)); b.add(0, teeth(d, 44, 22, 420, 300, 1.0)); b.add(0, slide(d, 1080 + 30 * v, 560, (1, .5, .22, .1), .2, .85, vib=22, vd=.012)); b.add(0, whoosh(d, 1800, 2600, 800, .5, .3, .8)); return room(b.x, .18, .34, 5600)
@snd(-15.5)
def saw_stuck(v): b = Buf(1.4); b.add(0, teeth(.2, 50, 26, 420, 300, 1.0)); b.add(.17, click(6, 900, 8000, 1.3)); b.add(.17, thump(260, 78, .07, 1.3, .02, 2.5)); b.add(.17, modal(250, WOOD, 1.0)); t = T(1.1); b.add(.18, np.sin(2 * np.pi * (392 + 9 * np.sin(2 * np.pi * 8.5 * t) * np.exp(-t * 1.5)) * t) * np.exp(-t / .38) * .5 + np.sin(2 * np.pi * (1010 + 26 * np.sin(2 * np.pi * 8.5 * t)) * t) * np.exp(-t / .22) * .25); return room(b.x, .22, .45, 5200)
@snd(-14.5)
def saw_cuts(v):                                         # the old post is through
    b = Buf(1.5); b.add(0, teeth(.16, 60, 60, 400, 460, 1.0)); b.add(.14, click(6, 1200, 9500, 1.4)); b.add(.14, crunch(.3, .035, 400, 3600, 6, 1.2)); b.add(.14, modal(210, WOOD, 1.3)); b.add(.2, creak(.5, 60, 20, TIMBER, 1.2, .2)); b.add(.62, click(7, 600, 5500, 1.0)); b.add(.62, thump(210, 56, .12, 1.4, .028, 2.6)); b.add(.62, modal(130, HOLLOW, 1.2)); b.add(.64, grains(.5, 120, lambda u: (1 - u) ** 1.5, 500, 3600, .007, .9)); return room(drive(b.x, 1.3), .22, .45, 4200)
@snd(-18)
def saw_sings(v): d = 2.6; b = Buf(d + .4); b.add(0, click(3, 1500, 7000, .25)); b.add(0, sing(d, [(0, hz('A4')), (.35, hz('D5')), (1.0, hz('D5')), (1.25, hz('F#5')), (1.9, hz('F#5')), (2.1, hz('A5')), (d, hz('A5'))], .5)); b.add(.03, sing(d - .1, [(0, hz('F#4')), (.4, hz('A4')), (1.1, hz('A4')), (1.35, hz('D5')), (d, hz('D5'))], .22, 5.1)); return room(b.x, .4, 1.1, 6000)
@snd(-15.5)
def timber(v): b = Buf(1.5); b.add(0, creak(.8, 14, 60, TIMBER, 1.4, .8)); b.add(0, click(5, 700, 4500, .6)); b.add(.1, whoosh(.75, 400, 1500, 700, .6, .85, 1.5, 1.6, .7, .7)); b.add(.84, click(8, 700, 7000, 1.2)); b.add(.84, thump(210, 48, .16, 1.6, .034, 2.8)); b.add(.84, modal(120, WOOD, 1.4)); b.add(.86, crunch(.4, .06, 240, 2300, 6, 1.0)); return room(drive(b.x, 1.3), .24, .5, 3800)
@snd(-17.5, 2)
def seen_whistle(v): b = Buf(.9); f = 2050 + 90 * v; t = T(.2); q = lambda s, m: shape((np.sin(2 * np.pi * f * m * T(s) + 4 * np.sin(2 * np.pi * 29 * T(s))) * .5 + bp(noise(s), f * m * .85, f * m * 1.2) * .5), .006, .03); b.add(0, q(.14, 1)); b.add(.17, q(.32, 1.26)); b.add(.5, note('A5', BELL, .16)); return room(b.x, .24, .5, 6500)
@snd(-15.5, 2)
def pip_blocks(v): b = Buf(.7); b.add(0, click(4, 1400, 9000, 1.3)); b.add(0, modal(520 + 40 * v, STAFF, 1.3)); b.add(0, thump(280, 110, .04, 1.0, .012)); b.add(.03, throat(.22, [(0, 430 + 50 * v), (.06, 520), (.22, 380)], [(0, A), (.22, E_)], .03, .25, slope=1.0), .75); b.add(.02, note('D5', PLUCK, .4)); return room(b.x, .18, .34, 5400)
@snd(-17)
def pip_falls(v): b = Buf(.95); b.add(0, click(5, 900, 6000, .8)); b.add(0, throat(.36, [(0, 520), (.1, 560), (.36, 300)], [(0, A), (.36, O)], .04, .35, slope=1.0), .8); b.add(.3, thump(220, 90, .06, 1.2, .018, 2.3)); b.add(.3, dirt(.3, 300, 1600, .06, .8)); b.add(.38, modal(620, WOOD, .5)); b.add(.5, modal(560, WOOD, .3)); return room(b.x, .18, .34, 4600)
@snd(-16)
def pip_up(v):                                           # he stands up again
    b = Buf(1.4); b.add(0, click(4, 1100, 7000, .6)); b.add(0, throat(.16, [(0, 330), (.16, 450)], [(0, U_), (.16, O)], .03, .3, slope=1.0), .7); b.add(.2, throat(.4, [(0, 470), (.1, 590), (.4, 560)], [(0, A), (.4, A)], .03, .25, 0, slope=1.0), .8); [b.add(.16 + .09 * i, note(n, BELL, .36)) or b.add(.16 + .09 * i, note(n, PLUCK, .5)) for i, n in enumerate(('D5', 'F#5', 'A5', 'D6'))]; return room(b.x, .3, .6, 6500)
@snd(-13.5)
def dora_toll(v): b = Buf(2.3); b.add(0, click(6, 900, 8000, 1.1)); b.add(0, thump(230, 70, .1, 1.1, .024, 2.3)); b.add(0, modal(hz('C#3'), CRACKED, 1.0, .0007)); b.add(0, modal(hz('G3'), [(r, a, t * .6) for r, a, t in CRACKED], .5, .0007)); t = T(1.6); b.add(.01, bp(noise(1.6), 900, 4200) * np.abs(np.sin(2 * np.pi * 69 * t)) ** 6 * np.exp(-t / .3) * 1.6); return room(drive(b.x, 1.2), .36, 1.1, 3800)
@snd(-15)
def dora_heard(v):                                       # the crack is silent for once, it is the old true sound
    b = Buf(2.6); b.add(0, click(4, 900, 7000, .7)); [b.add(.02 * i, modal(hz(n), BIG, a, .0008)) for i, (n, a) in enumerate((('D3', 1.0), ('A3', .55), ('D4', .45), ('F#4', .22)))]; b.add(.1, tone(2.2, 'D4', (1, .4, .2, .08), 4.5, .004, .5, 1.0, .14, .002)); return room(b.x, .46, 1.6, 5600)
@snd(-15)
def dora_rolls(v): d = 1.8; b = Buf(d); b.add(0, click(7, 700, 6000, 1.0)); b.add(0, thump(210, 62, .1, 1.1, .024, 2.3)); b.add(0, rolls(d, 6, 130, IRON, 1.2, lambda u: min(1, .5 + u * 2) * min(1, (1 - u) * 3))); b.add(0, grind(d, 220, 300, lambda u: np.sin(np.pi * u), .5, 14)); [b.add(.1 + .3 * i, modal(hz('C#3') * (1 + .02 * i), [(r, a, t * .4) for r, a, t in CRACKED], .55)) for i in range(5)]; return room(drive(b.x, 1.3), .26, .6, 3600)
@snd(-17)
def dora_lifts(v): b = Buf(1.1); b.add(0, creak(.6, 20, 50, RUST, 1.2, .7)); b.add(0, click(5, 700, 4500, .6)); b.add(.0, tone(.9, curve([(0, 92), (.9, 139)], .9, True), (1, .7, .5, .3), 5, .02, .1, .2, .4)); b.add(.3, whoosh(.7, 300, 900, 500, .7, .6, 1.2)); return room(b.x, .24, .5, 3600)
for nm, n_ in (('ring_one', 'D3'), ('ring_two', 'A3'), ('ring_three', 'D4')):
    S5[nm] = ('ch5', 1, -14, (lambda n: lambda v: room(seq((0, click(5, 1100, 9000, .9)), (0, thump(240, 80, .06, .8)), (0, modal(hz(n), BIG, 1.0, .0007)), (0, modal(hz(n) * 2.004, [(r, a, t * .7) for r, a, t in BIG], .35))), .4, 1.3, 5000))(n_))
@snd(-17.5)
def ring_bad(v): b = Buf(.8); b.add(0, click(6, 900, 7000, 1.1)); b.add(0, modal(hz('F3'), [(r * (1 + .03 * i), a, t * .16) for i, (r, a, t) in enumerate(CRACKED)], 1.1)); b.add(0, thump(230, 90, .05, 1.0)); b.add(.06, modal(hz('C#3'), [(r, a, t * .12) for r, a, t in CRACKED], .6)); return room(b.x, .16, .3, 3600)
@snd(-15.5)
def chain_groans(v): d = 2.0; b = Buf(d); b.add(0, click(5, 500, 3500, .6)); b.add(0, creak(d, 9, 20, [(f * .5, a, t * 2.2) for f, a, t in RUST], 1.8, .5)); b.add(.05, chain(1.6, 9, lambda u: np.sin(np.pi * u), 1.0, 420)); b.add(0, tone(d, curve([(0, 55), (1.0, 65), (d, 49)], d, True), (1, .8, .5, .35, .2), 3, .02, .4, .8, .42)); return room(drive(b.x, 1.3), .32, .9, 2800)
@snd(-14)
def chain_tips(v): d = 1.6; b = Buf(d); b.add(0, click(8, 700, 6500, 1.2)); b.add(0, thump(210, 48, .16, 1.5, .034, 2.7)); b.add(0, modal(104, PLATE, 1.1)); b.add(0, modal(196, IRON, .8)); b.add(.06, chain(1.3, 24, lambda u: (1 - u), 1.1, 520)); b.add(.05, creak(1.0, 30, 10, RUST, 1.2, .2)); return room(drive(b.x, 1.4), .3, .8, 3400)
@snd(-17.5, 2)
def slips_off(v): d = 1.4; b = Buf(d); b.add(0, click(4, 900, 6000, .6)); b.add(0, throat(1.0, [(0, 430 + 40 * v), (.15, 470), (1.0, 150)], [(0, A), (.6, O), (1.0, U_)], .04, .3, slope=.9, env=None), .7); b.add(0, whoosh(1.2, 1500, 900, 300, .5, .2, 1.2, .6, 1.6)); b.add(.0, creak(.25, 90, 50, ROPE, .8, .3)); return room(b.x, .3, .9, 4400)
@snd(-15, 2)
def harp_cut(v): b = Buf(1.0); b.add(0, click(3, 2200, 13000, 1.5)); b.add(0, modal(1320 + 90 * v, BLADE, 1.0)); b.add(.01, modal(hz('E2'), PLUCK, 1.1, .015)); b.add(.01, slide(.35, 900, 240, (1, .4, .2), .3, .5)); b.add(.03, flap(.5, 40, 14, 1000, .9, lambda u: 1 - u)); b.add(.02, creak(.4, 120, 40, ROPE, 1.1, .1)); return room(b.x, .2, .4, 5600)
# ---- the seven neighbours: a lamp is lit, a note of the tune, and the tool of the person
def lamp(b, n, t=.0): b.add(t, crunch(.12, .02, 1800, 8000, 4, .6)); b.add(t + .06, whoosh(.4, 420, 1100, 700, .7, .25, .9, .6)); b.add(t + .08, note(n, BELL, .55)); b.add(t + .08, note(n, MALLET, .5)); b.add(t + .08, tone(1.3, n, (1, .3, .12), 4.5, .004, .1, .7, .2, .003))
def call(sec, p, F, amp=.75, **k): return throat(sec, p, F, k.get('rough', .03), k.get('breath', .2), k.get('growl', 0), .5, slope=k.get('slope', .95)) * amp
@snd(-16)
def nb_tibb(v): b = Buf(1.7); lamp(b, 'D4'); b.add(.3, slide(.22, 900, 2100, (1, .3), .16, .8)); b.add(.5, modal(1650, PLUCK, .5, .01)); b.add(.34, call(.5, [(0, 300), (.12, 360), (.3, 330), (.5, 390)], [(0, HM), (.2, E_), (.5, HM)], .6, breath=.3, growl=22)); return room(b.x, .3, .7, 6000)
@snd(-16)
def nb_barnaby(v): b = Buf(1.7); lamp(b, 'F#4'); b.add(.3, call(.55, [(0, 98), (.15, 131), (.55, 104)], [(0, U_), (.2, O), (.55, O)], .8, slope=.68)); [b.add(.42 + .14 * i, thump(200, 90, .04, .8)) or b.add(.42 + .14 * i, modal(260, HOLLOW, .7)) for i in range(3)]; return room(b.x, .3, .7, 4600)
@snd(-16)
def nb_cassia(v): b = Buf(1.7); lamp(b, 'A4'); b.add(.3, whistle(.55, .5, [(0, 1300), (.2, 2350), (.35, 1900), (.55, 2700)])); b.add(.36, whoosh(.5, 900, 3400, 900, .4, .4, 1.2, 1, 1.4)); return room(b.x, .3, .7, 6500)
@snd(-16)
def nb_constance(v): b = Buf(1.7); lamp(b, 'D5'); b.add(.3, modal(hz('A5'), [(r, a, t * .5) for r, a, t in BRASS], .5)); b.add(.3, click(3, 1800, 9000, .7)); b.add(.42, modal(hz('D6'), [(r, a, t * .5) for r, a, t in BRASS], .4)); b.add(.36, call(.42, [(0, 240), (.12, 330), (.42, 262)], [(0, A), (.42, A)], .7, slope=.85)); return room(b.x, .3, .7, 6000)
@snd(-16)
def nb_bronagh(v): b = Buf(1.7); lamp(b, 'F#5'); b.add(.3, fit(feet(.5, 12, lambda u: .8, 380, 1.0, WOOD), N(.5))); b.add(.4, call(.4, [(0, 290), (.1, 400), (.4, 350)], [(0, E_), (.2, A), (.4, A)], .7)); return room(b.x, .3, .7, 6000)
@snd(-16)
def nb_jory(v): b = Buf(1.7); lamp(b, 'A5'); [b.add(.3 + .11 * i, modal(330 + 30 * i, STAFF, .8)) or b.add(.3 + .11 * i, click(3, 1300, 8000, .7)) for i in range(4)]; b.add(.42, call(.4, [(0, 150), (.14, 196), (.4, 175)], [(0, O), (.2, A), (.4, A)], .7, slope=.78)); return room(b.x, .3, .7, 5600)
@snd(-15)
def nb_edda(v):                                          # the last lamp: the whole tune answers
    b = Buf(2.6); lamp(b, 'D6'); [b.add(.35 + .1 * i, note(n, BELL, .3)) or b.add(.35 + .1 * i, note(n, PLUCK, .42)) for i, n in enumerate(('D4', 'F#4', 'A4', 'D5', 'F#5', 'A5', 'D6'))]; b.add(1.05, modal(hz('D3'), BIG, .7, .001)); b.add(1.05, modal(hz('D4'), BIG, .35, .001)); return room(b.x, .4, 1.2, 6000)
@snd(-17, 2)
def glider_up(v): b = Buf(1.2); b.add(0, flap(.5, 14, 26, 800, 1.0, lambda u: .5 + .5 * u)); b.add(0, click(5, 600, 4000, .6)); b.add(.1, air(1.0, [(0, 350, .3), (.3, 900 + 80 * v, 1.5), (1.0, 2300, 0)], .5, 1.5, .7)); b.add(.05, creak(.35, 40, 90, TIMBER, .7, .5)); return room(b.x, .22, .45, 4600)
@snd(-16)
def glider_low(v): d = 1.7; b = Buf(d); b.add(0, click(4, 700, 4000, .3)); b.add(0, air(d, [(0, 420, .15), (.9, 1500, 1.8), (d, 520, .05)], .5, 1.7, .9)); b.add(.1, flap(1.4, 22, 30, 850, .8, lambda u: np.sin(np.pi * u) ** 1.5)); b.add(.0, whistle(d, .35, [(0, 900), (.9, 1700), (d, 800)])); return room(b.x, .22, .5, 4800)
@snd(-17)
def glider_lands(v): b = Buf(.95); b.add(0, flap(.3, 24, 10, 800, 1.0, lambda u: 1 - u)); b.add(.12, click(6, 700, 5000, .9)); b.add(.12, thump(220, 84, .06, 1.1, .02, 2.3)); b.add(.24, thump(240, 96, .045, .8)); b.add(.14, modal(420, WOOD, .5)); b.add(.3, creak(.4, 40, 18, TIMBER, .8, .2)); return room(b.x, .18, .36, 4200)
@snd(-15)
def glider_dives(v): d = 1.3; b = Buf(d); b.add(0, click(4, 900, 5000, .5)); b.add(0, whistle(1.1, .8, [(0, 2700), (.5, 2000), (1.1, 900)])); b.add(0, air(d, [(0, 2600, .4), (.7, 1500, 2.0), (d, 420, .1)], .5, 1.6, .9)); b.add(.1, flap(1.0, 30, 38, 1000, .7, lambda u: u)); return room(b.x, .2, .42, 5000)
@snd(-13.5)
def glider_breaks(v): b = Buf(1.5); b.add(0, click(6, 1200, 9500, 1.4)); [b.add(t, modal(f, WOOD, a)) or b.add(t, crunch(.2, .025, 500, 4200, 6, a)) for t, f, a in ((0, 330, 1.2), (.07, 410, .8), (.16, 280, 1.0), (.3, 360, .6))]; b.add(.05, bp(noise(.5), 1600, 7500) * np.abs(np.sin(2 * np.pi * 46 * T(.5))) * dec(.5, .16) * 2.4); b.add(.1, flap(.9, 26, 8, 800, 1.0, lambda u: 1 - u)); b.add(.42, thump(190, 60, .1, 1.3, .026, 2.5)); return room(drive(b.x, 1.3), .22, .45, 4600)
@snd(-14.5)
def harp_in_post(v): b = Buf(1.4); b.add(0, click(4, 1500, 10000, 1.5)); b.add(0, thump(300, 78, .07, 1.3, .018, 2.6)); b.add(0, modal(270, WOOD, 1.3)); b.add(.0, crunch(.2, .025, 500, 3600, 5, .8)); t = T(1.1); b.add(.02, np.sin(2 * np.pi * 146.8 * t + .8 * np.sin(2 * np.pi * 7 * t)) * np.exp(-t / .3) * .5 + np.sin(2 * np.pi * 440.5 * t) * np.exp(-t / .22) * .3); b.add(.04, creak(.5, 100, 30, ROPE, 1.0, .1)); return room(b.x, .2, .42, 5000)
@snd(-13.5)
def pulled_down(v): b = Buf(1.5); b.add(0, rope_pull(.4, 40, 160, 1.4, 1.2)); b.add(0, click(4, 900, 6000, .7)); b.add(.34, modal(hz('D2'), PLUCK, 1.4, .02)); b.add(.34, click(4, 1500, 10000, 1.2)); b.add(.36, air(.5, [(0, 1700, 1.5), (.5, 420, .5)], .5, 1.6, .8)); b.add(.36, flap(.6, 34, 16, 900, .9, lambda u: 1 - u * .5)); b.add(.86, click(8, 600, 5500, 1.2)); b.add(.86, thump(200, 48, .17, 1.6, .034, 2.8)); b.add(.88, dirt(.5, 260, 1900, .1, 1.1)); return room(drive(b.x, 1.4), .24, .5, 4000)
@snd(-14.5)
def rope_holds(v): d = 1.7; b = Buf(d + .5); b.add(0, click(5, 1100, 8500, 1.1)); b.add(0, modal(hz('D2'), PLUCK, 1.5, .02)); b.add(0, modal(hz('A2'), PLUCK, .8, .02)); b.add(.0, creak(1.3, 60, 9, [(f * .55, a, t * 1.8) for f, a, t in ROPE], 1.8, .1)); b.add(.1, tone(d, 'D3', (1, .6, .4, .25, .12), 4, .004, .3, .8, .3, .003)); b.add(.16, tone(d, 'A3', (1, .5, .3, .15), 4, .004, .3, .8, .2, .003)); return room(drive(b.x, 1.2), .3, .8, 4200)
@snd(-15)
def held_up(v):                                          # many hands hold the rope: nobody falls today
    b = Buf(3.4); b.add(0, click(4, 1000, 7000, .5)); b.add(0, thump(200, 80, .06, .8)); [b.add(.05 * i, tone(3.1, n, (1, .5, .28, .14, .08), 5, .005, .06, 1.4, a, .0025)) for i, (n, a) in enumerate((('D3', .28), ('A3', .26), ('D4', .24), ('F#4', .2), ('A4', .16), ('D5', .12)))]; [b.add(.5 + .16 * i, note(n, BELL, .3)) for i, n in enumerate(('A4', 'D5', 'F#5', 'A5'))]; return room(b.x, .44, 1.5, 6000)
@snd(-21)
def cup(v): b = Buf(.5); b.add(0, click(3, 1800, 9000, .6)); b.add(0, modal(1480, GLASS, .5)); b.add(0, modal(690, SHELL, 1.0)); b.add(0, thump(260, 140, .025, .7)); b.add(.06, modal(1520, GLASS, .2)); return room(b.x, .16, .3, 6500)
@snd(-19.5)
def key(v): b = Buf(.9); [b.add(t, click(3, 2200, 11000, a)) or b.add(t, modal(f, IRON, .3 * a)) for t, f, a in ((0, 1500, .6), (.05, 1800, .4), (.24, 1100, .9), (.42, 900, 1.2))]; b.add(.42, modal(210, WOOD, .7)); b.add(.42, thump(220, 110, .035, .8)); return room(b.x, .2, .4, 5600)
@snd(-22.5, 2)
def page(v): d = .5; b = Buf(d); b.add(0, bp(noise(d), 1800, 9000) * swell(d, .35, 1.2, 1.4) * (1 + .5 * np.sin(2 * np.pi * (19 + 3 * v) * T(d))) * 1.4); b.add(.3, grains(.16, 260, lambda u: 1 - u, 2200, 9000, .002, .8)); b.add(.36, click(2, 1500, 7000, .4)); return room(b.x, .08, .2, 8000)
# =============================================================== attacks of the enemies
@snd(-14.5, 2)
def foe_bagdrop(v): b = Buf(.9); bagfall(b, 0, v, 1.1); b.add(0, click(6, 900, 6500, 1.0)); b.add(.0, modal(150, HOLLOW, .7)); return room(drive(b.x, 1.5), .18, .34, 3800)
@snd(-15)
def foe_boot(v): b = Buf(.65); b.add(0, click(5, 1100, 8000, 1.3)); b.add(0, thump(280, 84, .065, 1.4, .018, 2.6)); b.add(.001, thump(190, 80, .05, .8)); b.add(0, whoosh(.3, 1800, 1100, 400, .6, .06, 1.5, .4)); b.add(.12, thump(260, 100, .045, .9, .014)); b.add(.12, click(4, 1000, 6000, .7)); return room(drive(b.x, 1.4), .18, .32, 4000)
@snd(-14.5, 2)
def foe_saw(v): b = Buf(.95); b.add(0, click(4, 1800, 12000, 1.5)); b.add(0, modal(720 + 60 * v, BLADE, 1.1)); b.add(0, thump(290, 90, .05, 1.1, .015, 2.4)); b.add(.0, teeth(.42, 60, 34, 480, 330, 1.1)); b.add(0, slide(.5, 1250, 700, (1, .5, .25, .12), .3, .3, vib=26, vd=.02)); return room(drive(b.x, 1.3), .2, .38, 5600)
@snd(-12.5)
def foe_timber(v): b = Buf(1.5); b.add(0, click(8, 800, 8000, 1.4)); b.add(0, thump(230, 44, .2, 1.7, .036, 3.0)); b.add(0, modal(112, [(r, a, t * 2.2) for r, a, t in WOOD], 1.7)); b.add(.001, modal(205, HOLLOW, 1.1)); b.add(.001, crunch(.6, .09, 230, 2600, 7, 1.4)); b.add(.05, grains(1.1, 130, lambda u: (1 - u) ** 1.6, 420, 3800, .008, 1.1)); b.add(.1, modal(640, BLADE, .5)); return room(drive(b.x, 1.5), .26, .6, 4000)
@snd(-13)
def foe_toll(v): b = Buf(1.9); b.add(0, click(7, 1000, 9000, 1.4)); b.add(0, thump(240, 54, .15, 1.5, .03, 2.8)); b.add(0, modal(hz('C#3'), [(r, a, t * .8) for r, a, t in CRACKED], 1.2, .0006)); b.add(0, modal(hz('D4') * 1.03, [(r, a, t * .5) for r, a, t in CRACKED], .6)); t = T(.9); b.add(0, bp(noise(.9), 800, 4600) * np.abs(np.sin(2 * np.pi * 69 * t)) ** 5 * np.exp(-t / .2) * 2.2); return room(drive(b.x, 1.4), .32, .9, 3800)
@snd(-13.5)
def foe_hop(v): b = Buf(1.1); b.add(0, click(8, 800, 6500, 1.2)); b.add(0, thump(220, 50, .15, 1.6, .032, 2.8)); b.add(0, modal(118, PLATE, 1.0)); b.add(0, modal(hz('C#3'), [(r, a, t * .35) for r, a, t in CRACKED], .8)); b.add(.02, dirt(.5, 240, 1800, .09, 1.2)); b.add(.03, rockslide(.8, 60, lambda u: 1 - u, 500, 3200, .8)); return room(drive(b.x, 1.4), .22, .45, 3600)
@snd(-14.5)
def foe_tongue(v): b = Buf(.9); b.add(0, click(5, 1300, 9500, 1.5)); b.add(0, thump(290, 74, .08, 1.4, .02, 2.7)); b.add(0, modal(330, IRON, .9)); b.add(0, modal(176, PLATE, .8)); b.add(0, whoosh(.3, 900, 2200, 600, .6, .1, 1.7, .5)); b.add(.05, chain(.6, 30, lambda u: 1 - u, .8, 700)); return room(drive(b.x, 1.4), .22, .42, 4400)
@snd(-13)
def foe_alarm(v): d = 1.5; b = Buf(d); [b.add(t, click(7, 900, 7500, 1.2 * a)) or b.add(t, thump(230, 54, .12, 1.4 * a, .028, 2.7)) or b.add(t, modal(hz(n), [(r, q, z * .3) for r, q, z in CRACKED], .9 * a)) for t, n, a in ((0, 'C#3', 1), (.19, 'D3', .75), (.36, 'C#3', .8), (.55, 'D3', .5))]; b.add(0, rolls(1.3, 7, 140, IRON, .9, lambda u: 1 - u)); return room(drive(b.x, 1.4), .26, .6, 3600)
@snd(-14, 2)
def foe_harpoon(v): b = Buf(1.0); b.add(0, click(4, 1700, 12000, 1.6)); b.add(0, thump(310, 74, .07, 1.3, .018, 2.6)); b.add(0, modal(520 + 40 * v, BLADE, 1.0)); b.add(0, modal(250, WOOD, .8)); b.add(0, whoosh(.28, 4200, 2200, 700, .5, .05, 1.8, .4)); b.add(.03, modal(hz('E2'), PLUCK, .9, .02)); b.add(.03, creak(.5, 140, 40, ROPE, 1.1, .1)); return room(drive(b.x, 1.4), .2, .4, 5200)
@snd(-14)
def foe_swoop(v): b = Buf(1.1); b.add(0, click(5, 1100, 9000, 1.3)); b.add(0, thump(280, 70, .09, 1.3, .022, 2.6)); b.add(0, air(.8, [(0, 2100, 2.0), (.2, 1300, 1.4), (.8, 420, 0)], .5, 1.8, .9)); b.add(0, modal(860, BLADE, .8)); b.add(.03, flap(.6, 30, 14, 900, .9, lambda u: 1 - u)); return room(drive(b.x, 1.3), .2, .4, 5000)
@snd(-15, 2)
def foe_spear(v): p = P(v, .06); b = Buf(.7); b.add(0, click(3.5, 1900, 12000, 1.6)); b.add(0, modal(980 * p, BLADE, 1.1)); b.add(0, modal(430 * p, STAFF, 1.0)); b.add(0, thump(300, 96, .05, 1.1, .015, 2.4)); b.add(0, whoosh(.2, 5200, 2600, 800, .5, .05, 1.5, .4)); return room(b.x, .18, .34, 5800)
@snd(-12.5)
def foe_cutground(v): b = Buf(1.3); b.add(0, click(6, 1200, 10000, 1.5)); b.add(0, thump(250, 48, .18, 1.6, .034, 2.9)); b.add(0, modal(230, ROCK, 1.2)); b.add(0, modal(640, BLADE, .8)); b.add(.001, crunch(.6, .08, 300, 3200, 7, 1.4)); b.add(.02, grind(.7, 420, 260, lambda u: 1 - u, 1.0, 24)); b.add(.05, rockslide(1.1, 120, lambda u: (1 - u) ** 1.7, 500, 3800, 1.1)); return room(drive(b.x, 1.5), .24, .5, 4200)
@snd(-12)
def foe_nottied(v): d = 1.9; b = Buf(d); b.add(0, click(8, 1000, 9000, 1.5)); b.add(0, thump(260, 44, .2, 1.7, .036, 3.0)); b.add(0, modal(hz('D2'), PLUCK, 1.3, .02)); b.add(0, air(1.4, [(0, 2600, 2.2), (.3, 1200, 1.8), (1.4, 320, 0)], .6, 1.9, 1.0)); b.add(.001, crunch(.5, .08, 240, 2600, 6, 1.1)); b.add(.03, flap(.9, 32, 10, 800, .9, lambda u: 1 - u)); b.add(.05, creak(1.0, 100, 16, ROPE, 1.3, .1)); return room(drive(b.x, 1.5), .28, .7, 4000)
@snd(-12.5)
def foe_doubleknot(v): b = Buf(1.5); [b.add(t, click(5, 1500, 10500, 1.5 * a)) or b.add(t, thump(280, 58, .1, 1.5 * a, .024, 2.8)) or b.add(t, modal(480, BLADE, .9 * a)) or b.add(t, modal(hz('D2') * (1 + .5 * (t > 0)), PLUCK, 1.1 * a, .02)) for t, a in ((0, .8), (.2, 1.0))]; b.add(.22, creak(.7, 120, 26, ROPE, 1.4, .1)); b.add(.22, crunch(.4, .05, 300, 3000, 6, 1.0)); return room(drive(b.x, 1.4), .24, .5, 4400)
# =============================================================== voices without words
def voice(nm, call_, hurt, end, db=-20): S5['v_' + nm] = ('ch5', 2, db, call_); S5['v_%s_hurt' % nm] = ('ch5', 2, db, hurt); S5['v_%s_end' % nm] = ('ch5', 1, db, end)
def man(sec, p, F, gr=0, br=.25): return throat(sec, p, F, .035, br, gr, .5, slope=.8)
voice('sandbagger', lambda v: on(room(cat(man(.18, [(0, 160 + 14 * v), (.18, 205)], [(0, O), (.18, A)]), .03, man(.34, [(0, 215 + 14 * v), (.12, 250), (.34, 178)], [(0, A), (.2, I_), (.34, U_)])), .18, .34, 4200)),
    lambda v: on(room(cat(man(.24, [(0, 310 + 30 * v), (.06, 340), (.24, 190)], [(0, A), (.24, O)])), .16, .3, 4200)), lambda v: on(room(cat(man(.2, [(0, 320), (.2, 260)], [(0, A), (.2, O)]), .02, man(.6, [(0, 280), (.15, 300), (.6, 110)], [(0, O), (.4, U_), (.6, U_)], 18)), .22, .4, 4000)), -19.5)
voice('the_crosscuts', lambda v: on(room(cat(man(.3, [(0, 116 + 6 * v), (.14, 140), (.3, 131)], [(0, HM), (.3, O)], 22), .04, man(.46, [(0, 147), (.2, 156 + 6 * v), (.46, 104)], [(0, A), (.46, U_)], 20)), .2, .38, 3600)),
    lambda v: on(room(man(.28, [(0, 200 + 16 * v), (.28, 124)], [(0, A), (.28, O)], 26), .18, .32, 3600)), lambda v: on(room(cat(man(.34, [(0, 196), (.34, 165)], [(0, A), (.34, O)], 22), .05, man(.7, [(0, 156), (.7, 82)], [(0, O), (.7, U_)], 20, .4)), .24, .45, 3400)), -18.5)
def dotv(sec, p, F, gr=26): return throat(sec, p, F, .03, .16, gr, .45, slope=.85)
voice('crosscut_dot', lambda v: on(room(cat(dotv(.14, [(0, 262 + 16 * v), (.14, 330)], [(0, HM), (.14, A)]), .03, dotv(.2, [(0, 392), (.2, 349 + 16 * v)], [(0, A), (.2, E_)]), .03, dotv(.26, [(0, 370), (.26, 262)], [(0, E_), (.26, HM)])), .18, .34, 5000)),
    lambda v: on(room(dotv(.24, [(0, 470 + 40 * v), (.24, 290)], [(0, E_), (.24, A)]), .16, .3, 5000)), lambda v: on(room(cat(dotv(.24, [(0, 440), (.24, 392)], [(0, A), (.24, E_)]), .04, dotv(.6, [(0, 370), (.6, 185)], [(0, O), (.6, HM)], 20)), .22, .42, 4600)), -19)
def bellvoice(sec, p, F, ring=.35): x = throat(sec, p, F, .03, .1, 12, .4, slope=.62) + .5 * throat(sec, [(t, f * 1.5) for t, f in p], F, .02, .06, slope=.7); return iron(drive(x, 1.4), .45) + ring * fit(modal(p[0][1] * 2, CRACKED, 1.0, .004), N(sec))
voice('sour_dora', lambda v: on(room(cat(bellvoice(.6, [(0, 98 + 5 * v), (.25, 139), (.6, 131)], [(0, U_), (.3, O), (.6, O)]), bellvoice(.95, [(0, 147 + 5 * v), (.3, 156), (.95, 92)], [(0, A), (.4, O), (.95, U_)])), .32, .9, 3400)),
    lambda v: on(room(bellvoice(.42, [(0, 208 + 16 * v), (.1, 220), (.42, 124)], [(0, A), (.42, O)], .6), .26, .6, 3400)), lambda v: on(room(cat(bellvoice(.7, [(0, 185), (.2, 196), (.7, 147)], [(0, A), (.7, O)]), bellvoice(1.5, [(0, 147), (.5, 139), (1.5, 73.4)], [(0, O), (.7, U_), (1.5, U_)], .6)), .4, 1.3, 3000)), -16.5)
def captain(sec, p, F, br=.14): return throat(sec, p, F, .018, br, 0, .4, slope=.88)
voice('sorrel_keech', lambda v: on(room(cat(captain(.18, [(0, 233 + 10 * v), (.18, 294)], [(0, A), (.18, A)]), .02, captain(.42, [(0, 330 + 10 * v), (.12, 349), (.42, 247)], [(0, A), (.2, O), (.42, O)])), .2, .4, 5200)),
    lambda v: on(room(captain(.24, [(0, 370 + 24 * v), (.05, 392), (.24, 233)], [(0, E_), (.24, A)], .3), .16, .32, 5200)), lambda v: on(room(cat(captain(.34, [(0, 349), (.1, 370), (.34, 294)], [(0, A), (.34, O)]), .05, captain(1.0, [(0, 262), (.3, 247), (1.0, 175)], [(0, O), (.5, U_), (1.0, HM)], .5)), .3, .7, 4600)), -18.5)
# =============================================================== enemies that come back from chapters 2 to 4: the same sounds, because a chapter loads only its own file
def back(src, *names):
    for n in names: S5[n] = ('ch5',) + src[n][1:]
back(c2.S2, 'foe_zap', 'v_cutstring', 'v_cutstring_hurt', 'v_cutstring_end')
back(c3.S3, 'foe_snip', 'foe_shears', 'foe_needle', 'foe_supper', 'foe_spoon', *('v_%s%s' % (n, s) for n in ('shearling', 'bobbinjack', 'spoonbell') for s in ('', '_hurt', '_end')))
S2 = S5
HARD2 = tuple(n for n in S5 if n.startswith('foe_')) + ('bag_lands', 'bag_foe', 'bag_post', 'timber', 'saw_cuts', 'chain_tips', 'pulled_down', 'glider_breaks', 'dora_toll')
