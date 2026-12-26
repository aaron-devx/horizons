"""Sounds of chapter 17 "Coldlink Mine" (file ch17). Same format as sounds_ch16.py: S17[name] = (file, variants, loudness dB, function(variant)). build_ch17.py calculates them.
Four materials carry the chapter: iron on rock (PICKT: the picks), rails and ore tubs (RAIL, TUBM: long rings and a hollow box), old oak that holds a roof (OAK), and the iron bird (BIRDM: a bell that has sung the same two notes for twelve years).
The two notes are A5 E5, a falling fourth. Everything outside is long here, because the mine gives every sound back. When the bird has counted to forty-two the fourth goes up at last: A5 D6.
Good news are open steps of D major on the small bell, bad news is F5 E5, as everywhere. The last block copies sounds that come back from older chapters, because a chapter loads only its own file."""
import sounds_ch6 as c6, sounds_ch16 as c16
from sounds_ch16 import *
from dsp import *
S17 = {}
def snd(db, n=1, name=None):
    def d(f): S17[name or f.__name__] = ('ch17', n, db, f); return f
    return d
PICKT = [(1, 1, .16), (2.71, .7, .1), (5.2, .45, .06), (8.4, .25, .03)]                                            # the point of a pick
RAIL = [(1, 1, 1.4), (2.76, .7, 1.0), (5.4, .5, .7), (8.93, .32, .4), (13.3, .18, .2)]                             # a rail that sings
TUBM = [(1, 1, .3), (1.47, .85, .26), (2.09, .6, .2), (2.86, .5, .14), (4.3, .28, .07)]                            # an iron box full of stones
OAK = [(1, 1, .13), (1.58, .7, .09), (2.6, .42, .05), (4.2, .2, .025)]                                             # a pit prop
BIRDM = [(.5, .5, 1.9), (1, 1, 1.7), (1.183, .6, 1.2), (1.506, .55, .9), (2, .5, .7), (2.514, .32, .45), (3.01, .2, .3), (4.17, .12, .16)]   # the iron bird: a bell with a throat
BLUE = [(1, 1, .9), (1.5, .6, .8), (2.01, .5, .6), (3.02, .3, .4), (4.05, .18, .24)]                               # first iron: it hums in clean steps
def mine_(x, a=.26, s=1.5): return room(x, a, s, 2900, .03)                                                        # a gallery
def deep(x, a=.36, s=3.0): return room(x, a, s, 2100, .07)                                                         # the bird chamber at the foot of the shaft
def pick_(b, t, f=1240, a=1.0): b.add(t, modal(f, PICKT, .8 * a)); b.add(t, click(1.4, 2200, 12000, .8 * a)); b.add(t, thump(190, 90, .025, .6 * a)); b.add(t + .004, grains(.12, 160, lambda u: 1 - u, 1400, 7600, .002, .6 * a))
def tubk(b, t, f=196, a=1.0): b.add(t, modal(f, TUBM, a)); b.add(t, modal(f * 1.06, TUBM, .5 * a)); b.add(t, click(2.6, 900, 6000, .7 * a)); b.add(t, thump(f * .6, f * .3, .06, .8 * a))
def roll(sec, r0, r1, a=1.0):                                                                                      # iron wheels over the joints of a rail
    n = N(sec); u = np.arange(n) / n; ph = np.cumsum(r0 * (r1 / r0) ** u) / SR; e = np.exp(-((ph % 1) * 6)); return a * (bp(noise(sec), 160, 1500) * (.35 + 1.5 * e) + .5 * bp(noise(sec), 1800, 6200) * (.3 + e) + .3 * np.sin(2 * np.pi * np.cumsum(74 * (r1 / r0) ** (u * .4)) / SR)) * np.minimum(1, np.minimum(u, 1 - u) * 14)
def rocks(b, t, sec, n, a=1.0, lo=70, hi=190): [b.add(t + sec * (i / n) ** 1.3 + R(0, .03), modal(R(lo, hi) * 2.2, OAK, R(.3, .8) * a)) or b.add(t + sec * (i / n) ** 1.3, thump(R(lo, hi), 38, R(.04, .12), R(.4, 1.0) * a, .02, 2)) or b.add(t + sec * (i / n) ** 1.3, grains(.2, 210, lambda u: 1 - u, 500, 4200, .003, .5 * a)) for i in range(n)]
def oak(b, t, f=150, a=1.0): b.add(t, modal(f, OAK, a)); b.add(t, thump(f * .7, f * .33, .05, .9 * a)); b.add(t, click(2.4, 600, 3800, .5 * a))
def birdn(b, t, n, a=1.0, br=.3): b.add(t, modal(hz(n), BIRDM, a, det=.002, atk=.004)); b.add(t, tone(.5, hz(n) * 1.0, (1, .5, .4, .2), 7, .008, .02, .3, .3 * a, .004)); b.add(t, bp(noise(.3), hz(n) * .9, hz(n) * 3) * dec(.3, .07) * br * a)
def two(b, t, a=1.0, gap=.42, k=1.0): birdn(b, t, 'A5', a); birdn(b, t + gap, 'E5', a * 1.05)
def hum_(sec, f, a=1.0): return a * tone(sec, f, (1, .5, .3, .12), 3.2, .004, .2, .4, .3, .003)                    # blue iron hums
def drip(b, t, a=1.0): b.add(t, bubble(R(700, 1500), R(.8, 1.6), .05, .5 * a))
def men(b, t, sec, L, a=1.0, v0=HM, v1=O): [b.add(t + R(0, .05), man(sec, [(0, f * .97), (.12, f), (sec, f * R(.985, 1.0))], [(0, v0), (sec * .4, v1), (sec, v0)]) * a * R(.7, 1)) for f in L]
def pecv(sec, p, F, a=1.0): x = throat(sec, p, F, .02, .24, 31, .45, slope=.75); return a * hollow(x, (520, 1040, 1900), .7)                 # a pick that speaks: iron in the throat
def tubv(sec, p, F, a=1.0): x = throat(sec, p, F, .03, .22, 22, .5, slope=.85); return a * hollow(x, (196, 288, 560), .8)                    # an ore tub that speaks, out of a box
def gauv(sec, p, F, a=1.0): x = throat(sec, p, F, .008, .06, 0, .5, slope=.72); return a * hollow(x, (880, 1420, 2600), .5)                  # a gauge that speaks: very bright, very friendly
def propv(sec, p, F, a=1.0): x = throat(sec, p, F, .07, .4, 19, .5, slope=.95); return a * (hollow(x, (110, 240, 470), .7) + .25 * creak(sec, 26, 40, TIMBER, .8, .5)[:len(x)])   # a prop of oak
def birdv(sec, p, F, a=1.0): x = throat(sec, p, F, .014, .16, 12, .3, slope=.66); return a * drive(hollow(x, (440, 660, 1320), .85), 1.2)     # the bird speaks: a bell with words in it
# =============================================================== the picks and the tubs
@snd(-13, 3)
def pick_sticks(v): b = Buf(1.7); pick_(b, 0, (1180, 1320, 1050)[v], 1.2); b.add(.02, thump(120, 46, .07, 1.2)); b.add(.05, modal((620, 700, 560)[v], RAIL, .3)); [b.add(.12 + .07 * i, modal((620, 700, 560)[v] * (1 + .01 * (-1) ** i), PICKT, .5 * .78 ** i)) for i in range(9)]; bell_(b, .16, (('D5', 'A5'), ('F#5', 'A5'), ('A5', 'D6'))[v], .08, .7); return mine_(b.x)
@snd(-18, 3)
def pick_pecks(v): b = Buf(.8); [pick_(b, .1 * i, (1500, 1680, 1400)[v] * (1 + .04 * i), .5) for i in range(3)]; return mine_(b.x, .2, 1.0)
@snd(-14, 3)
def rail_sings(v): b = Buf(2.2); b.add(0, modal((1175, 1320, 1046)[v], RAIL, .4) * 1.0); b.add(0, bp(noise(1.6), 2400, 9000) * swell(1.6, .9) * .5); b.add(0, roll(1.7, 6, 15, .3)); b.add(.1, tone(1.5, curve([(0, (1175, 1320, 1046)[v]), (1.5, (1245, 1397, 1109)[v])], 1.5, True), (1, .2, .1), 9, .01, .5, .3, .12)); return mine_(b.x, .3, 1.8)
@snd(-11.5, 3)
def tub_runs(v): b = Buf(1.8); b.add(0, roll(1.4, 13, 21, 1.5)); tubk(b, .02, (196, 175, 208)[v], .7); b.add(.1, whoosh(1.0, 200, 900, 300, .8, .4, 1.4)); b.add(0, modal((880, 988, 830)[v], RAIL, .25)); return mine_(b.x)
@snd(-11.5, 3)
def tub_tips(v): b = Buf(2.4); b.add(0, creak(.24, 50, 120, RUST, 1.2, .7)); tubk(b, .22, (165, 175, 147)[v], 1.4); rocks(b, .26, .9, 11, .8, 90, 260); tubk(b, .5, 220, .5); bell_(b, .3, (('D5', 'F#5', 'A5'), ('F#5', 'A5', 'D6'), ('A5', 'D6', 'F#6'))[v], .08, 1.0); return mine_(b.x)
@snd(-12, 2)
def tub_rams(v): b = Buf(1.6); tubk(b, 0, (208, 185)[v], 1.3); b.add(0, thump(110, 44, .1, 1.3)); b.add(.05, pecv(.24, [(0, 660), (.24, 392)], [(0, A), (.24, U_)], .4)); bell_(b, .12, (('D5', 'A5'), ('F#5', 'A5'))[v], .08, .7); return mine_(b.x)
@snd(-11, 2)
def tub_hits(v): b = Buf(1.8); tubk(b, 0, (147, 156)[v], 1.4); b.add(0, thump(96, 36, .14, 1.4, .03, 2)); b.add(.03, man(.42, [(0, 262), (.1, 311), (.42, 165)], [(0, A), (.42, O)]) * .5); b.add(.1, roll(.9, 18, 9, .6)); bad(b, .22, 1.0); return mine_(b.x)
# =============================================================== the gauge
@snd(-14.5, 2)
def good_news(v): b = Buf(2.0); [b.add(.1 * i, note(n, KNOB, .5)) for i, n in enumerate((('G5', 'B5', 'D6', 'G6'), ('A5', 'C#6', 'E6', 'A6'))[v])]; b.add(.1, gauv(.7, [(0, 784), (.2, 988), (.7, 880)], [(0, HM), (.2, A), (.7, E_)], .5)); b.add(.3, bp(noise(1.2), 1800, 6400) * swell(1.2, .3) * .5); b.add(.5, note('F5', KNOB, .3)); return mine_(b.x)
@snd(-13, 2)
def bars_true(v): b = Buf(2.2); [b.add(.02 * i, modal(R(1900, 4200), ICE, .3)) for i in range(7)]; b.add(0, crunch(.2, .03, 1400, 9000, 6, .9)); [b.add(.16 + .06 * i, click(2.2, 800, 5200, .7)) for i in range(4)]; bell_(b, .3, (('A5', 'F#5', 'D5'), ('D6', 'A5', 'F#5'))[v], .12, 1.0); return mine_(b.x)
# =============================================================== 17-1 the crank
@snd(-13, 2)
def crank_turn(v): b = Buf(1.8); [b.add(.09 * i, click(2.6, 700, 4200, 1.0)) or b.add(.09 * i, modal(310 + 12 * i, TUBM, .4)) for i in range(8)]; b.add(0, creak(.8, 22, 34, TIMBER, 1.0, .5)); bell_(b, .74, (('D5', 'A5'), ('F#5', 'D6'))[v], .1, .9); return mine_(b.x)
@snd(-12.5)
def crank_back(v): b = Buf(2.2); [b.add(.55 * (1 - .82 ** i), click(2.6, 700, 4200, .9)) or b.add(.55 * (1 - .82 ** i), modal(360 - 14 * i, TUBM, .35)) for i in range(14)]; b.add(0, whoosh(.8, 700, 300, 130, .7, .5, 1.1)); oak(b, .62, 130, 1.0); bad(b, .7, .9); return mine_(b.x)
@snd(-11)
def lift_up(v): b = Buf(4.4); b.add(0, creak(1.4, 26, 44, RUST, 1.1, .5)); b.add(0, roll(1.3, 9, 5, .6)); tubk(b, 1.3, 131, 1.3); b.add(1.3, thump(80, 32, .2, 1.3, .04, 2)); b.add(1.42, creak(.4, 80, 160, RUST, .8, .4)); tubk(b, 1.84, 262, .6); [b.add(1.9 + .34 * i, note('A5', SMALLB, .7)) for i in range(2)]; bell_(b, 2.0, ('D5', 'F#5', 'A5', 'D6', 'F#6'), .13, 1.0); return deep(b.x, .28, 2.2)
# =============================================================== 17-3 the ring of tubs
@snd(-12.5, 3)
def pin_hit(v): b = Buf(1.2); tubk(b, 0, (262, 294, 330)[v], 1.0); b.add(0, modal((1568, 1760, 1976)[v], RAIL, .3)); pick_(b, 0, 900, .6); b.add(.08, note(('D5', 'F#5', 'A5')[v], SMALLB, .7)); return mine_(b.x)
@snd(-10.5, 2)
def ring_opens(v): b = Buf(3.4); b.add(0, creak(1.1, 150, 34, RUST, 1.5, .25)); b.add(0, bp(noise(1.2), 1600, 8000) * swell(1.2, .2) * .9); [tubk(b, .5 + .11 * i, 208 - 12 * i, 1.1 - .1 * i) for i in range(7)]; b.add(.5, chain(.8, 26, lambda u: 1 - u, .9, 1100)); bell_(b, 1.0, (('D5', 'F#5', 'A5', 'D6'), ('F#5', 'A5', 'D6', 'F#6'))[v], .1, 1.1); return mine_(b.x)
@snd(-12, 2)
def ring_shrinks(v): b = Buf(2.6); b.add(0, chain(1.8, 9, lambda u: .4 + .6 * u, .9, 800)); b.add(0, roll(2.0, 9, 14, .8)); b.add(.2, creak(1.6, 30, 80, RUST, .9, .8)); b.add(.1, note('F5', LITHO, .5)); b.add(.4, note('E5', LITHO, .5)); return mine_(b.x)
@snd(-12)
def ring_small(v): b = Buf(2.6); [tubk(b, .07 * i, 175 + 10 * i, .8) for i in range(7)]; b.add(.1, tubv(.9, [(0, 131), (.3, 165), (.9, 110)], [(0, HM), (.3, O), (.9, U_)], .8)); bad(b, .5, 1.0); return mine_(b.x)
# =============================================================== 17-4 pipes and pumps
@snd(-11, 2)
def pipe_bursts(v): b = Buf(2.8); b.add(0, crunch(.24, .04, 700, 8000, 7, 1.2)); tubk(b, 0, (294, 330)[v], 1.2); b.add(.04, bp(noise(2.3), 700, 7800) * np.minimum(1, 6 * T(2.3)) * dec(2.3, .9) * 1.6); b.add(.05, lp(noise(2.2), 520) * dec(2.2, .7) * 1.8); [b.add(R(.3, 1.9), bubble(R(180, 520), R(.6, 1.4), .09, .6)) for _ in range(12)]; bell_(b, .2, (('D5', 'F#5', 'A5'), ('F#5', 'A5', 'D6'))[v], .09, .9); return mine_(b.x)
@snd(-10.5)
def pumps_run(v): b = Buf(5.6); [tubk(b, t, 98, 1.0) or b.add(t, thump(84, 36, .14, 1.3, .03, 2)) or b.add(t + .12, whoosh(.3, 300, 900, 260, .7, .4, 1.0)) for t in (.1, 1.0, 1.7, 2.26, 2.74, 3.18, 3.6)]; b.add(0, creak(1.0, 14, 50, RUST, 1.1, .6)); b.add(.9, lp(noise(3.6), 700) * swell(3.6, .6) * 1.6); b.add(1.0, bp(noise(3.4), 900, 5200) * swell(3.4, .5) * .6); bell_(b, 1.7, ('D5', 'F#5', 'A5', 'D6', 'F#6'), .14, 1.0); return deep(b.x, .24, 2.0)
# =============================================================== 17-5 the wall with the names
@snd(-16, 3)
def isak_reads(v): b = Buf(2.4); [b.add(.1 + .16 * i, grains(.1, 260, lambda u: np.sin(np.pi * u), 900, 5200, .002, .7)) for i in range(4)]; b.add(.5, man(1.1, [(0, (98, 104, 92)[v]), (.3, (117, 123, 110)[v]), (1.1, 87)], [(0, HM), (.3, (A, O, E_)[v]), (.7, O), (1.1, HM)]) * .6); b.add(.6, note(('D5', 'E5', 'A4')[v], LITHO, .4)); return deep(b.x, .34, 2.4)
@snd(-12.5, 2)
def lamp_pecked(v): b = Buf(1.4); pick_(b, 0, (1760, 1568)[v], .8); [b.add(.01 + .02 * i, modal(R(2100, 4400), ICE, .3)) for i in range(5)]; b.add(.06, man(.34, [(0, 196), (.08, 233), (.34, 139)], [(0, O), (.34, U_)]) * .6); bad(b, .2, 1.0); return mine_(b.x)
@snd(-13)
def wall_end(v): b = Buf(5.2); men(b, .1, 2.2, (98, 147, 196, 220), .28); [b.add(.3 + .5 * i, note(n, SMALLB, .6)) for i, n in enumerate(('A4', 'D5', 'E5', 'F#5', 'A5'))]; b.add(2.6, note('D5', LITHO, .5)); b.add(2.6, note('D6', SMALLB, .5)); return deep(b.x, .4, 3.4)
# =============================================================== 17-6 the roof
@snd(-14, 2)
def jack_taken(v): b = Buf(1.2); b.add(0, rustle(.18, 400, 2400, 6, .5)); tubk(b, .08, (330, 349)[v], .7); b.add(.12, chain(.3, 14, lambda u: 1 - u, .5, 1500)); bell_(b, .16, (('A5',), ('B5',))[v], .1, .5); return mine_(b.x)
@snd(-11.5, 2)
def jack_stands(v): b = Buf(2.2); tubk(b, 0, 196, 1.2); [b.add(.16 + .08 * i, click(3, 800, 4600, 1.0)) or b.add(.16 + .08 * i, modal(420 + 30 * i, TUBM, .4)) for i in range(7)]; oak(b, .8, 110, 1.3); b.add(.8, groan(.6, 60, 48, .6)); bell_(b, .9, (('D5', 'F#5', 'A5'), ('F#5', 'A5', 'D6'))[v], .1, 1.1); return mine_(b.x)
@snd(-13)
def jack_drops(v): b = Buf(1.6); tubk(b, 0, 220, 1.2); tubk(b, .16, 247, .6); tubk(b, .27, 262, .3); bad(b, .2, .9); return mine_(b.x)
@snd(-11.5, 2)
def roof_groans(v): b = Buf(3.0); b.add(0, groan(2.4, (44, 49)[v], 38, 1.5)); b.add(0, creak(1.8, 12, 34, TIMBER, 1.3, .7)); [b.add(R(.2, 1.8), grains(.24, 120, lambda u: 1 - u, 700, 4200, .003, .7)) for _ in range(7)]; b.add(.1, propv(1.0, [(0, 98), (.4, 110), (1.0, 82)], [(0, HM), (.4, O), (1.0, HM)], .7)); return mine_(b.x, .3, 2.0)
@snd(-13, 2)
def both_hands(v): b = Buf(1.8); oak(b, 0, (120, 130)[v], 1.2); b.add(.05, creak(.6, 50, 20, TIMBER, 1.0, .3)); b.add(.1, propv(.6, [(0, 147), (.2, 165), (.6, 110)], [(0, O), (.2, A), (.6, HM)], .7)); bell_(b, .2, (('D5', 'A5'), ('F#5', 'D6'))[v], .09, .8); return mine_(b.x)
@snd(-10.5)
def three_jacks(v): b = Buf(4.6); [oak(b, .0 + .24 * i, 110 + 8 * i, 1.2) or tubk(b, .02 + .24 * i, 220 + 24 * i, .8) for i in range(3)]; b.add(.7, propv(2.0, [(0, 110), (.5, 131), (2.0, 65)], [(0, HM), (.5, A), (1.3, O), (2.0, HM)], 1.1)); b.add(1.2, creak(1.4, 40, 8, TIMBER, 1.0, .2)); bell_(b, .9, ('D5', 'F#5', 'A5', 'D6', 'F#6', 'A6'), .12, 1.1); return mine_(b.x, .3, 2.2)
# =============================================================== 17-7 blue iron
@snd(-14, 3)
def iron_taken(v): b = Buf(1.8); b.add(0, rustle(.16, 400, 2600, 6, .4)); b.add(.06, modal((587, 659, 740)[v], BLUE, .6)); b.add(.06, hum_(1.4, (293.7, 329.6, 370)[v], .8)); b.add(.06, thump(130, 60, .05, .7)); return mine_(b.x, .3, 2.0)
@snd(-12.5, 2)
def iron_in(v): b = Buf(2.2); tubk(b, 0, (165, 175)[v], 1.1); b.add(.02, modal((587, 740)[v], BLUE, .8)); tubk(b, .16, 185, .7); bell_(b, .14, (('D5', 'F#5', 'A5'), ('F#5', 'A5', 'D6'))[v], .09, .9); b.add(.1, hum_(1.6, 293.7, .6)); return mine_(b.x)
@snd(-11.5, 2)
def iron_by_tub(v): b = Buf(2.6); tubk(b, 0, (196, 208)[v], 1.2); b.add(.02, modal((587, 740)[v], BLUE, .8)); b.add(.1, roll(1.8, 18, 12, .9)); bell_(b, .16, (('D5', 'A5', 'D6', 'F#6'), ('F#5', 'A5', 'D6', 'A6'))[v], .08, 1.1); return mine_(b.x)
# =============================================================== 17-8 two notes and what they bring down
@snd(-13, 3)
def two_notes(v): b = Buf(3.4); two(b, 0, (1.0, .9, 1.1)[v], (.42, .4, .45)[v]); return deep(lp(b.x, 5200), .55, 3.6)
@snd(-10, 3)
def roof_falls(v): b = Buf(3.0); b.add(0, whoosh(.24, 300, 1000, 400, .7, .9, 1.4)); b.add(.16, thump((74, 68, 80)[v], 28, .3, 1.7, .05, 2.4)); rocks(b, .16, 1.1, 20, 1.1); b.add(.18, lp(noise(2.0), 640) * dec(2.0, .5) * 2.0); b.add(.3, bp(noise(2.2), 900, 5200) * swell(2.2, .2) * .4); return mine_(b.x, .3, 2.2)
@snd(-11.5, 2)
def stone_hits(v): b = Buf(1.5); oak(b, 0, (180, 165)[v], 1.2); b.add(0, thump(120, 46, .08, 1.3)); b.add(.03, man(.36, [(0, 247), (.08, 294), (.36, 165)], [(0, A), (.36, U_)]) * .6); [b.add(.12 + .1 * i, modal(420 + 60 * i, OAK, .4)) for i in range(3)]; bad(b, .2, 1.0); return mine_(b.x)
# =============================================================== 17-9 the bird, the lift and the count
@snd(-13.5, 2)
def all_inside(v): b = Buf(1.8); [oak(b, .07 * i, 170 + 14 * i, .5) for i in range(4)]; b.add(.2, creak(.3, 70, 130, RUST, .6, .5)); tubk(b, .44, 294, .5); [b.add(.5 + .22 * i, note('A5', SMALLB, .6)) for i in range(2)]; return deep(b.x, .24, 1.8)
@snd(-11.5, 2)
def bird_counts(v): b = Buf(4.6); [b.add(.09 * i, note('A5' if i % 2 else 'E5', KNOB, .3 + .012 * i)) or b.add(.09 * i, click(2.2, 900, 6000, .6)) for i in range(22)]; b.add(.3, birdv(1.6, [(0, 330), (.6, 440), (1.6, 415)], [(0, HM), (.3, O), (.7, A), (1.1, O), (1.6, E_)], .6)); birdn(b, 2.1, 'E5', .8); b.add(2.2, birdv(.7, [(0, 392), (.7, 311)], [(0, HM), (.7, U_)], .5)); bell_(b, .4, (('D5', 'F#5', 'A5', 'D6'), ('F#5', 'A5', 'D6', 'F#6'))[v], .12, .9); return deep(b.x, .3, 2.4)
@snd(-12.5, 2)
def one_missing(v): b = Buf(2.8); birdn(b, 0, ('F5', 'F5')[v], .9); birdn(b, .4, 'E5', 1.0); b.add(.5, birdv(.9, [(0, 415), (.3, 494), (.9, 311)], [(0, O), (.3, A), (.9, I_)], .7)); b.add(.1, whoosh(1.2, 220, 900, 300, .8, .5, 1.2)); return deep(b.x)
@snd(-13, 2)
def echo_asks(v): b = Buf(2.6); two(b, 0, .8, (.34, .3)[v]); return deep(bp(b.x, 420, 3200), .75, 3.2)
@snd(-12, 2)
def echo_yes(v): b = Buf(2.8); [b.add(.1 * i, note(n, SMALLB, .9)) for i, n in enumerate((('A5', 'D6', 'F#6'), ('A5', 'D6', 'A6'))[v])]; b.add(.1, birdv(.8, [(0, 440), (.3, 587), (.8, 554)], [(0, HM), (.3, O), (.8, A)], .6)); b.add(0, bp(noise(.8), 2200, 8800) * swell(.8, .2) * .3); return deep(b.x, .3, 2.2)
@snd(-12.5, 2)
def echo_no(v): b = Buf(2.2); birdn(b, 0, 'E5', 1.0); b.add(0, thump(130, 50, .08, .9)); bad(b, .14, 1.1); return deep(b.x)
@snd(-11.5, 2)
def bird_runs(v): b = Buf(2.6); [tubk(b, .13 * i, (110, 104)[v] * (1 + .04 * (i % 2)), .9) or b.add(.13 * i, thump(76, 34, .07, 1.1)) for i in range(11)]; [b.add(R(0, 1.4), chain(.2, 20, lambda u: 1 - u, .5, 1500)) for _ in range(4)]; b.add(.2, birdv(1.1, [(0, 494), (.3, 587), (.6, 523), (1.1, 440)], [(0, A), (.5, O), (1.1, A)], .5)); return deep(b.x, .3, 2.2)
@snd(-10.5, 2)
def bird_lands(v): b = Buf(3.0); b.add(0, thump((66, 60)[v], 26, .3, 1.8, .05, 2.4)); tubk(b, 0, 98, 1.5); tubk(b, .03, 131, .8); rocks(b, .1, .7, 8, .5); b.add(.02, chain(.8, 18, lambda u: 1 - u, .7, 1300)); b.add(.5, note('A6', SMALLB, .5)); return deep(b.x, .34, 2.6)
@snd(-13.5, 2)
def leg_rings(v): b = Buf(2.2); [b.add(.14 * i, modal((2093, 2349)[v] * (1 + .02 * (-1) ** i), KNOB, .8 * .8 ** i)) for i in range(7)]; bell_(b, .1, (('D5', 'A5', 'D6'), ('F#5', 'A5', 'F#6'))[v], .1, .8); return deep(b.x, .28, 2.0)
@snd(-11.5)
def bird_stops(v): b = Buf(5.0); birdn(b, 0, 'A5', 1.0); b.add(.5, creak(1.2, 60, 8, RUST, 1.0, .2)); tubk(b, 1.5, 98, .7); b.add(1.6, whoosh(2.0, 900, 500, 180, .7, .15, .9)); b.add(2.1, birdv(1.4, [(0, 330), (.4, 370), (1.4, 247)], [(0, HM), (.4, U_), (1.4, HM)], .5)); b.add(2.4, modal(2093, KNOB, .5)); return deep(b.x, .45, 3.6)
@snd(-13)
def tag_reads(v): b = Buf(3.8); [b.add(.1 * i, modal(2093 * (1 + .015 * (-1) ** i), KNOB, .6 * .84 ** i)) for i in range(6)]; b.add(.5, grains(.3, 300, lambda u: np.sin(np.pi * u), 2000, 9000, .002, .5)); [b.add(1.2 + .46 * i, note(n, SMALLB, .7)) for i, n in enumerate(('A5', 'E5', 'A5'))]; return deep(b.x, .4, 3.2)
@snd(-10.5)
def forty_two(v): b = Buf(8.5); birdn(b, 0, 'A5', 1.0); birdn(b, .7, 'D6', 1.2); [b.add(1.5 + .12 * i, note(n, SMALLB, .5)) for i, n in enumerate(('D5', 'F#5', 'A5', 'D6', 'F#6', 'A6'))]; men(b, 2.0, 3.6, (147, 196, 220, 294, 370), .3, HM, A); b.add(2.0, lift_bell_(3.0) * .5); b.add(4.6, birdv(1.8, [(0, 440), (.5, 587), (1.8, 587)], [(0, HM), (.5, A), (1.8, HM)], .4)); return deep(b.x, .5, 4.2)
def lift_bell_(sec): b = Buf(sec); [b.add(.5 * i, modal(1760, SMALLB, .7)) for i in range(int(sec / .5))]; return b.x
# =============================================================== story
@snd(-15)
def ladle_taps(v): b = Buf(1.6); [b.add(t, modal(880, POT, .7)) or b.add(t, click(1.6, 1600, 9000, .6)) for t in (.05, .22, .62)]; return room(b.x, .2, .8, 4200, .012)
@snd(-13)
def three_knocks(v): b = Buf(3.4); [oak(b, .1 + .52 * i, 104, 1.1) or b.add(.1 + .52 * i, modal(310, RAIL, .12)) for i in range(3)]; return deep(b.x, .5, 3.4)
@snd(-18)
def mine_breathes(v): b = Buf(5.0); b.add(0, lp(noise(4.6), 240) * swell(4.6, .5) * 1.6); b.add(.4, groan(3.4, 34, 41, .5)); [drip(b, R(.3, 4.2), R(.4, 1.0)) for _ in range(6)]; return deep(b.x, .5, 3.6)
@snd(-15)
def helmet_down(v): b = Buf(1.8); tubk(b, 0, 392, .7); tubk(b, .15, 415, .35); tubk(b, .25, 440, .18); b.add(.3, rustle(.4, 300, 1800, 5, .4)); return mine_(b.x)
@snd(-14)
def lift_bell(v): b = Buf(2.6); [b.add(.32 * i, note('A5', SMALLB, .9)) or b.add(.32 * i, click(1.6, 2400, 12000, .3)) for i in range(3)]; b.add(1.0, creak(1.2, 24, 40, RUST, .6, .5)); return deep(b.x, .34, 2.4)
@snd(-14)
def song_far(v): b = Buf(7.0); [men(b, .1 + 1.5 * i, 1.6, tuple(hz(n) for n in L), .22, HM, V9) for i, (L, V9) in enumerate(((('D3', 'A3'), O), (('F3', 'C4'), A), (('E3', 'A3'), O), (('D3', 'A3', 'D4'), O)))]; return deep(lp(b.x, 2400), .6, 3.8)
@snd(-15)
def pick_shoulder(v): b = Buf(1.5); b.add(0, rustle(.2, 400, 2600, 5, .5)); pick_(b, .12, 990, .7); b.add(.3, man(.4, [(0, 131), (.4, 110)], [(0, HM), (.4, HM)]) * .5); return mine_(b.x)
@snd(-13)
def lift_goes_up(v): b = Buf(6.0); [b.add(.32 * i, note('A5', SMALLB, .7)) for i in range(2)]; b.add(.8, creak(4.0, 14, 30, RUST, .7, .6)); b.add(.8, roll(4.4, 5, 9, .6)); b.add(1.4, lp(noise(4.0), 420) * swell(4.0, .7) * 1.4); b.add(3.0, hum_(2.4, 293.7, .5)); return deep(b.x, .3, 2.6)
@snd(-16)
def chalk_writes(v): b = Buf(1.4); [b.add(.1 + .36 * i, bp(noise(.26), 1900, 7400) * swell(.26, .5) * .9) or b.add(.1 + .36 * i, click(1.4, 2400, 9000, .5)) for i in range(3)]; b.add(1.12, click(1.6, 1800, 9000, .7)); return mine_(b.x, .22, 1.2)
@snd(-13)
def prop_sits(v): b = Buf(4.0); b.add(0, creak(1.5, 9, 26, TIMBER, 1.2, .6)); b.add(.2, propv(1.4, [(0, 104), (.6, 92), (1.4, 65)], [(0, O), (.6, O), (1.4, HM)], .8)); oak(b, 1.6, 98, 1.0); b.add(1.7, creak(.4, 60, 20, TIMBER, .5, .3)); b.add(2.0, propv(1.4, [(0, 92), (.3, 110), (1.4, 58)], [(0, HM), (.3, O), (1.4, HM)], .7)); return mine_(b.x, .3, 2.2)
@snd(-12)
def works_whistle(v): b = Buf(5.0); b.add(0, bp(noise(3.6), 900, 7000) * swell(3.6, .3) * .7); [b.add(.12 + .02 * i, tone(3.2, curve([(0, f * .86), (.4, f), (2.7, f), (3.2, f * .8)], 3.2, True), (1, .6, .3, .16), 5, .004, .16, .5, .34)) for i, f in enumerate((392, 466, 587))]; b.add(0, whoosh(1.0, 300, 900, 700, .7, .5, .8)); return room(lp(b.x, 3600), .5, 3.4, 2400, .12)
# =============================================================== attacks
@snd(-14, 3)
def foe_onetwo(v): b = Buf(1.1); [b.add(.17 * i, whoosh(.14, 700, 2200, 900, .6, .7, 1.0)) or pick_(b, .1 + .17 * i, (1240, 1400, 1120)[v] * (1 + .12 * i), .8) for i in range(2)]; return mine_(b.x)
@snd(-13, 2)
def foe_andthree(v): b = Buf(1.5); b.add(0, pecv(.4, [(0, (294, 330)[v]), (.2, 440), (.4, 392)], [(0, HM), (.2, A), (.4, I_)], .5)); b.add(.1, whoosh(.7, 300, 1600, 2600, .6, .85, 1.1)); pick_(b, .74, 1046, .8); return mine_(b.x)
@snd(-13.5, 2)
def foe_mindback(v): b = Buf(1.9); [b.add(.16 * i, modal((1568, 1760)[v], KNOB, .7)) or b.add(.16 * i, click(1.6, 2600, 12000, .3)) for i in range(5)]; b.add(.1, tubv(.7, [(0, 131), (.3, 175), (.7, 147)], [(0, HM), (.3, A), (.7, E_)], .6)); b.add(.3, roll(1.3, 5, 12, .5)); return mine_(b.x)
@snd(-13, 2)
def foe_hotair17(v): b = Buf(1.7); b.add(0, modal((880, 988)[v], KNOB, .4)); b.add(.06, bp(noise(1.1), 1500, 8200) * swell(1.1, .2) * 1.3); b.add(.06, whoosh(1.0, 500, 2400, 900, .7, .3, 1.2)); b.add(.1, gauv(.6, [(0, 740), (.2, 932), (.6, 784)], [(0, HM), (.2, A), (.6, E_)], .4)); return mine_(b.x)
@snd(-15, 2)
def foe_goodnews(v): b = Buf(1.3); [b.add(.09 * i, note(n, KNOB, .5)) for i, n in enumerate((('G5', 'B5', 'D6'), ('A5', 'C#6', 'E6'))[v])]; b.add(.1, gauv(.5, [(0, 880), (.5, 988)], [(0, A), (.5, I_)], .4)); return mine_(b.x)
@snd(-12, 2)
def foe_loadshift(v): b = Buf(1.8); [tubk(b, .08 * i, (208, 220)[v] + 10 * i, .8) for i in range(5)]; b.add(.1, whoosh(.6, 220, 1200, 500, .7, .6, 1.4)); rocks(b, .4, .6, 9, .7, 110, 280); return mine_(b.x)
@snd(-12, 2)
def foe_pulltogether(v): b = Buf(2.0); b.add(0, chain(1.4, 12, lambda u: .4 + .6 * u, 1.0, 900)); b.add(0, creak(1.3, 30, 90, RUST, 1.1, .8)); b.add(.1, tubv(.9, [(0, 98), (.4, 147), (.9, 131)], [(0, HM), (.4, U_), (.9, A)], .7)); return mine_(b.x)
@snd(-11.5, 2)
def foe_nextstop17(v): b = Buf(1.9); [b.add(.14 * i, modal(1568, KNOB, .6)) for i in range(2)]; b.add(.1, whoosh(.5, 200, 1100, 360, .8, .75, 1.7)); tubk(b, .5, (131, 123)[v], 1.5); b.add(.5, thump(90, 34, .16, 1.4, .03, 2)); return mine_(b.x)
@snd(-12, 2)
def foe_notnow17(v): b = Buf(1.8); b.add(0, propv(.6, [(0, (110, 117)[v]), (.2, 147), (.6, 98)], [(0, O), (.2, A), (.6, U_)], .8)); b.add(.16, whoosh(.6, 160, 760, 300, .8, .6, 1.8)); oak(b, .56, 110, 1.3); return mine_(b.x)
@snd(-13, 2)
def foe_shiftweight(v): b = Buf(1.9); b.add(0, creak(1.1, 14, 40, TIMBER, 1.2, .7)); b.add(0, groan(1.2, (52, 49)[v], 44, 1.0)); [b.add(R(.2, 1.1), grains(.2, 140, lambda u: 1 - u, 700, 4200, .003, .6)) for _ in range(5)]; return mine_(b.x)
@snd(-10.5, 2)
def foe_ironshoe(v): b = Buf(2.2); b.add(0, whoosh(.4, 500, 260, 90, .7, .7, 1.3)); b.add(.38, thump(70, 26, .26, 1.8, .05, 2.2)); tubk(b, .38, (110, 117)[v], 1.4); b.add(.4, whoosh(1.0, 120, 520, 160, .8, .2, 1.6)); return mine_(b.x, .3, 1.9)
@snd(-13, 2)
def foe_dust80(v): b = Buf(2.2); b.add(0, propv(.7, [(0, 98), (.3, (123, 117)[v]), (.7, 104)], [(0, HM), (.3, E_), (.7, A)], .6)); b.add(.4, bp(noise(1.6), 500, 4600) * swell(1.6, .25) * 1.4); b.add(.4, grains(1.5, 240, lambda u: (1 - u), 600, 3600, .003, .8)); return mine_(b.x)
@snd(-10, 2)
def foe_twonotes(v): b = Buf(4.0); two(b, 0, 1.3, (.42, .38)[v]); b.add(.0, whoosh(1.2, 260, 1500, 500, .8, .5, 1.2)); b.add(.42, thump(96, 40, .16, .9)); return deep(b.x, .4, 3.0)
@snd(-12.5, 2)
def foe_rooflistens(v): b = Buf(2.6); birdn(b, 0, ('E5', 'D5')[v], .8); b.add(.2, groan(1.9, 46, 36, 1.2)); [b.add(R(.3, 1.8), grains(.24, 130, lambda u: 1 - u, 600, 4000, .003, .7)) for _ in range(8)]; return deep(b.x, .3, 2.2)
@snd(-11.5, 2)
def foe_movealong(v): b = Buf(2.2); b.add(0, birdv(.6, [(0, 392), (.2, (523, 494)[v]), (.6, 440)], [(0, HM), (.2, U_), (.6, A)], .6)); b.add(.2, flap(1.2, 7, 9, 620, 1.6, lambda u: np.sin(np.pi * u))); b.add(.2, whoosh(1.3, 200, 1300, 420, .8, .4, 1.8)); return deep(b.x, .28, 2.0)
@snd(-11.5, 2)
def foe_mywing(v): b = Buf(2.4); b.add(0, flap(1.0, 5, 8, 420, 1.6, lambda u: u ** .5)); b.add(0, birdv(.9, [(0, 330), (.3, 392), (.9, (349, 370)[v])], [(0, HM), (.4, O), (.9, HM)], .6)); b.add(.5, whoosh(1.2, 160, 900, 200, .8, .7, 1.6)); return deep(b.x, .3, 2.2)
@snd(-10.5, 2)
def foe_getup17(v): b = Buf(1.9); [b.add(.2 * i, birdv(.16, [(0, 587), (.16, (659, 622)[v])], [(0, E_), (.16, A)], .7)) or birdn(b, .2 * i, 'A5', .6) for i in range(2)]; b.add(.36, whoosh(.4, 500, 2400, 1000, .6, .6, 1.6)); pick_(b, .56, 880, 1.2); tubk(b, .56, 147, 1.0); return deep(b.x, .28, 1.8)
# =============================================================== voices
def voice(nm, call_, hurt, end, db=-20): S17['v_' + nm] = ('ch17', 2, db, call_); S17['v_%s_hurt' % nm] = ('ch17', 2, db, hurt); S17['v_%s_end' % nm] = ('ch17', 1, db, end)
voice('peckaxe', lambda v: on(mine_(with_(cat(pecv(.12, [(0, 330 + 24 * v), (.12, 392)], [(0, HM), (.12, A)]), .06, pecv(.16, [(0, 392 + 24 * v), (.16, 349)], [(0, E_), (.16, HM)])), lambda b: pick_(b, .02, 1500, .24)))),
      lambda v: on(mine_(with_(pecv(.22, [(0, 523 + 30 * v), (.22, 330)], [(0, A), (.22, U_)]), lambda b: pick_(b, 0, 1240, .4)))),
      lambda v: on(mine_(with_(pecv(.7, [(0, 440), (.2, 392), (.7, 196)], [(0, O), (.2, A), (.7, HM)]), lambda b: (pick_(b, .5, 880, .7), pick_(b, .62, 990, .4))))), -20)
voice('tiptub', lambda v: on(mine_(with_(tubv(.4, [(0, 147 + 10 * v), (.14, 196), (.4, 165)], [(0, HM), (.14, O), (.4, HM)]), lambda b: b.add(.3, modal(1568, KNOB, .3))))),
      lambda v: on(mine_(with_(tubv(.3, [(0, 233 + 12 * v), (.3, 147)], [(0, O), (.3, U_)]), lambda b: tubk(b, 0, 220, .5)))),
      lambda v: on(mine_(with_(tubv(.9, [(0, 196), (.3, 185), (.9, 98)], [(0, A), (.3, O), (.9, HM)]), lambda b: (tubk(b, .7, 147, 1.0), rocks(b, .75, .5, 7, .5, 110, 260))))), -19)
voice('fibgauge', lambda v: on(mine_(with_(gauv(.44, [(0, 784 + 40 * v), (.16, 988), (.44, 880)], [(0, HM), (.16, A), (.44, E_)]), lambda b: b.add(.4, note('D6', KNOB, .3))))),
      lambda v: on(mine_(with_(gauv(.24, [(0, 1175 + 60 * v), (.24, 740)], [(0, I_), (.24, O)]), lambda b: b.add(0, modal(2300, ICE, .5))))),
      lambda v: on(mine_(with_(gauv(.9, [(0, 988), (.3, 932), (.9, 466)], [(0, A), (.3, O), (.9, U_)]), lambda b: (b.add(.6, crunch(.2, .03, 1400, 9000, 6, .7)), [b.add(.6 + .04 * i, modal(R(1900, 4200), ICE, .3)) for i in range(8)])))), -20)
voice('round_trip', lambda v: on(mine_(with_(cat(tubv(.3, [(0, 110 + 6 * v), (.3, 131)], [(0, HM), (.3, O)]), .06, tubv(.4, [(0, 131 + 6 * v), (.4, 110)], [(0, A), (.4, HM)])), lambda b: b.add(0, roll(.8, 8, 10, .3))), .2, 1.5)),
      lambda v: on(mine_(with_(tubv(.36, [(0, 185 + 10 * v), (.36, 117)], [(0, A), (.36, O)]), lambda b: tubk(b, 0, 175, .6)), .2, 1.4)),
      lambda v: on(mine_(with_(tubv(1.6, [(0, 147), (.5, 139), (1.6, 65)], [(0, O), (.5, A), (1.6, HM)]), lambda b: [tubk(b, .9 + .12 * i, 185 - 10 * i, .8 - .08 * i) for i in range(7)]), .28, 2.0)), -17)
voice('old_stull', lambda v: on(mine_(propv(.8, [(0, 92 + 5 * v), (.26, 117), (.8, 87)], [(0, HM), (.26, O), (.8, HM)]), .22, 1.6)),
      lambda v: on(mine_(with_(propv(.44, [(0, 139 + 8 * v), (.44, 98)], [(0, O), (.44, U_)]), lambda b: oak(b, 0, 130, .5)), .2, 1.5)),
      lambda v: on(mine_(with_(propv(1.9, [(0, 117), (.6, 123), (1.9, 58)], [(0, O), (.6, A), (1.9, HM)]), lambda b: b.add(1.2, creak(.9, 30, 6, TIMBER, .9, .2))), .28, 2.2)), -17)
voice('iron_canary', lambda v: on(deep(with_(birdv(.8, [(0, 440 + 20 * v), (.2, 659), (.5, 587), (.8, 494)], [(0, HM), (.2, A), (.8, O)]), lambda b: birdn(b, 0, 'A5', .3)), .28, 2.0)),
      lambda v: on(deep(with_(birdv(.4, [(0, 740 + 30 * v), (.4, 440)], [(0, A), (.4, U_)]), lambda b: tubk(b, 0, 131, .5)), .24, 1.7)),
      lambda v: on(deep(cat(birdv(.7, [(0, 587), (.7, 440)], [(0, O), (.7, HM)]), .2, birdv(1.8, [(0, 440), (.5, 587), (1.8, 294)], [(0, HM), (.5, A), (1.8, HM)]) * .8), .4, 3.2)), -17)
# =============================================================== back from older chapters
def back(src, *names):
    for n in names: S17[n] = ('ch17',) + src[n][1:]
back(c6.S6, 'mat_glass'); back(c16.S16, 'v_eavesdrop', 'v_eavesdrop_hurt', 'v_eavesdrop_end', 'foe_order16', 'foe_remark', 'ice_hears', 'ice_sticks', 'ice_climbs', 'phone_hums')
S2 = S17
HARD2 = tuple(n for n in S17 if n.startswith('foe_') and n not in ('foe_goodnews', 'foe_order16')) + ('pick_sticks', 'tub_tips', 'tub_rams', 'tub_hits', 'roof_falls', 'stone_hits', 'bird_lands', 'ring_opens', 'pin_hit', 'lamp_pecked', 'pipe_bursts', 'ice_sticks')
