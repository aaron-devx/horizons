"""Sounds of chapter 18 "The Long Shift" (file ch18). Same format as sounds_ch17.py: S18[name] = (file, variants, loudness dB, function(variant)). build_ch18.py calculates them.
Four materials carry the chapter: the anvil (ANVILM: bright and long, twelve of them never stop), hot brick (MILE with steam), black iron that opens and shuts (TUBM, STOVE), and steam (hiss, wh = the whistle of the works).
The whistle of the works is a chord that always comes too early. Only at the very end it is blown for real: then it is long, clean and goes up. Good news are open steps of D major on the small bell, bad news is F5 E5, as everywhere.
The last block copies sounds that come back from older chapters, because a chapter loads only its own file."""
import sounds_ch6 as c6, sounds_ch14 as c14, sounds_ch16 as c16, sounds_ch17 as c17
from sounds_ch17 import *
from sounds_ch14 import CHINA, STOVE
from dsp import *
S18 = {}
def snd(db, n=1, name=None):
    def d(f): S18[name or f.__name__] = ('ch18', n, db, f); return f
    return d
ANVILM = [(1, 1, 1.05), (2.42, .7, .75), (3.9, .5, .5), (6.1, .34, .32), (8.7, .2, .18)]                            # an anvil
TONGM = [(1, 1, .22), (2.1, .7, .16), (3.7, .42, .1), (5.9, .22, .05)]                                              # long tongs
COIN = [(1, 1, .34), (1.52, .7, .26), (2.74, .5, .17), (4.4, .3, .08)]                                              # a coin of the works
def hall_(x, a=.24, s=1.7): return room(x, a, s, 3200, .024)                                                        # a forge hall
def big(x, a=.34, s=2.8): return room(x, a, s, 2500, .05)                                                           # the main forge
def anv(b, t, f=1046, a=1.0): b.add(t, modal(f, ANVILM, .7 * a, det=.002)); b.add(t, click(1.5, 2400, 13000, .8 * a)); b.add(t, thump(210, 96, .03, .8 * a))
def hiss(sec, a=1.0, k=.2, lo=1400, hi=9000): return a * bp(noise(sec), lo, hi) * swell(sec, k)
def brk(b, t, f=150, a=1.0): b.add(t, modal(f * 1.6, MILE, .9 * a)); b.add(t, thump(f * .8, f * .36, .05, .9 * a)); b.add(t + .004, grains(.1, 180, lambda u: 1 - u, 700, 4600, .002, .5 * a))
def tong(b, t, f=523, a=1.0): b.add(t, modal(f, TONGM, .8 * a)); b.add(t, click(1.8, 1600, 9000, .7 * a)); b.add(t + .012, modal(f * 1.13, TONGM, .5 * a))
def lid(b, t, f=233, a=1.0): b.add(t, modal(f, STOVE, a)); b.add(t, modal(f * 1.9, TUBM, .4 * a)); b.add(t, click(2.4, 700, 4600, .8 * a)); b.add(t, thump(f * .5, f * .24, .06, .9 * a))
def fire_(sec, a=1.0, k=.35): return a * (lp(noise(sec), 460) * 1.0 + bp(noise(sec), 500, 2600) * .4 + grains(sec, 30, lambda u: 1 + 0 * u, 900, 5200, .002, .9)) * swell(sec, k)
def coins(b, t, n, a=1.0, sec=.5): [b.add(t + sec * (i / n) ** 1.2 + R(0, .02), modal(R(2100, 3900), COIN, R(.3, .8) * a)) for i in range(n)]
def wh(b, t, sec, f=392, a=1.0): b.add(t, hiss(sec + .16, .7 * a, .12)); [b.add(t + .012 * i, tone(sec, curve([(0, f * k * .84), (min(.12, sec * .3), f * k), (sec * .86, f * k), (sec, f * k * .84)], sec, True), (1, .6, .3, .16), 5, .004, .04, .12, .34 * a)) for i, k in enumerate((1, 1.19, 1.5))]
def fall_(b, t, f=62, a=1.0): b.add(t, thump(f * 1.2, f * .45, .24, 1.6 * a, .05, 2.4)); b.add(t, lp(noise(.7), 300) * dec(.7, .16) * 1.3 * a)
def brkv(sec, p, F, a=1.0): x = throat(sec, p, F, .05, .34, 24, .5, slope=.9); return a * hollow(x, (300, 540, 1150), .6)                    # a hot brick that speaks
def hobv(sec, p, F, a=1.0): x = throat(sec, p, F, .012, .2, 8, .35, slope=.8); return a * hollow(x, (260, 430, 900), .6)                     # a stove on four legs, somebody's mother
def tonv(sec, p, F, a=1.0): x = throat(sec, p, F, .02, .2, 26, .45, slope=.72); return a * hollow(x, (640, 1180, 2100), .65)                 # tongs
def clov(sec, p, F, a=1.0): x = throat(sec, p, F, .02, .28, 18, .4, slope=.8); return a * hollow(x, (380, 760, 1500), .7)                     # the clock that stamps
def sowv(sec, p, F, a=1.0): x = throat(sec, p, F, .1, .34, 30, .6, slope=.95); return a * hollow(x, (96, 190, 410), .8)                       # the sow of bed four: raw iron
def safv(sec, p, F, a=1.0): x = throat(sec, p, F, .02, .2, 12, .3, slope=.85); return a * hollow(x, (150, 310, 640), .85)                     # a safe with a mouth
def ovev(sec, p, F, a=1.0): x = throat(sec, p, F, .04, .3, 20, .5, slope=.85); return a * drive(hollow(x, (110, 230, 470), .75), 1.3)         # Overtime: a very friendly foreman, as tall as a house
def girl(sec, p, F, a=1.0): return a * man(sec, p, F)
# =============================================================== 18-1 the beds
@snd(-14.5, 3)
def brick_white(v): b = Buf(1.6); b.add(0, hiss(1.0, 1.1, .8, 1800, 10000)); b.add(0, tone(.9, curve([(0, (392, 440, 370)[v]), (.9, (784, 880, 740)[v])], .9, True), (1, .4, .2), 8, .008, .3, .2, .3)); b.add(.7, brkv(.3, [(0, 523), (.3, 659)], [(0, A), (.3, I_)], .6)); [b.add(R(.1, .9), click(1.6, 1800, 8000, .5)) for _ in range(6)]; b.add(.75, note('F5', SMALLB, .4)); return hall_(b.x)
@snd(-13.5, 3)
def brick_dull(v): b = Buf(1.4); b.add(0, hiss(.8, 1.5, .08, 1500, 9500)); brk(b, 0, (165, 150, 178)[v], .8); [b.add(.03 + .05 * i, click(1.8, 1200, 6400, .5)) for i in range(5)]; b.add(.14, brkv(.4, [(0, 330), (.4, 196)], [(0, O), (.4, HM)], .5)); bell_(b, .2, (('D5', 'A5'), ('F#5', 'D6'), ('A5', 'F#6'))[v], .08, .7); return hall_(b.x)
@snd(-13, 3)
def bed_warm(v): b = Buf(2.0); b.add(0, whoosh(.36, 300, 1100, 500, .7, .5, .9)); b.add(.32, thump(120, 60, .08, 1.1)); b.add(.3, rustle(.5, 300, 2400, 7, .9)); b.add(.34, creak(.3, 60, 100, TIMBER, .6, .4)); b.add(.6, brkv(.8, [(0, 220), (.3, 247), (.8, 165)], [(0, HM), (.3, A), (.8, HM)], .55)); bell_(b, .5, (('D5', 'F#5', 'A5'), ('F#5', 'A5', 'D6'), ('A5', 'D6', 'F#6'))[v], .11, .9); return hall_(b.x)
@snd(-12.5, 2)
def bed_burns(v): b = Buf(2.2); b.add(0, fire_(1.8, 1.5, .2)); b.add(0, whoosh(.7, 240, 1300, 600, .8, .4, 1.4)); [b.add(R(.1, 1.4), click(2.2, 900, 5200, .7)) for _ in range(9)]; b.add(.1, crunch(.4, .05, 500, 4200, 5, .7)); bad(b, .4, 1.1); return hall_(b.x)
# =============================================================== 18-2 the ovens and the hot doors
@snd(-13, 3)
def oven_in(v): b = Buf(1.7); b.add(0, creak(.24, 70, 140, RUST, .8, .6)); b.add(.1, whoosh(.3, 400, 900, 260, .7, .6, 1.0)); brk(b, .36, 160, .7); lid(b, .5, (233, 220, 247)[v], 1.1); b.add(.6, hobv(.6, [(0, 262), (.2, 330), (.6, 294)], [(0, HM), (.2, A), (.6, HM)], .6)); return hall_(b.x)
@snd(-12.5, 2)
def oven_warm(v): b = Buf(2.0); lid(b, 0, (262, 247)[v], .9); b.add(.04, fire_(1.0, 1.5, .12)); b.add(.1, whoosh(.5, 260, 1500, 700, .8, .4, 1.4)); b.add(.2, brkv(.6, [(0, 330), (.2, 494), (.6, 440)], [(0, HM), (.2, A), (.6, E_)], .8)); bad(b, .4, 1.0); return hall_(b.x)
@snd(-12.5, 3)
def oven_freed(v): b = Buf(2.5); lid(b, 0, (294, 277, 311)[v], 1.0); b.add(.02, hiss(.7, .9, .1)); brk(b, .24, 140, 1.0); [b.add(.7 + .7 * i, brkv(.5, [(0, 131), (.25, 147), (.5, 117)], [(0, HM), (.25, U_), (.5, HM)], .4 - .1 * i)) for i in range(2)]; bell_(b, .3, (('D5', 'F#5', 'A5'), ('F#5', 'A5', 'D6'), ('A5', 'D6', 'F#6'))[v], .1, 1.0); return hall_(b.x)
@snd(-13, 2)
def hotdoor_opens(v): b = Buf(2.2); b.add(0, creak(.7, 26, (60, 70)[v], RUST, 1.3, .6)); b.add(.4, whoosh(1.4, 180, 760, 260, .9, .4, 1.6)); b.add(.4, fire_(1.4, .9)); lid(b, .64, 175, .5); return hall_(b.x)
@snd(-12, 3)
def hotdoor_shuts(v): b = Buf(2.0); b.add(0, creak(.34, 90, 40, RUST, 1.0, .4)); lid(b, .32, (165, 156, 175)[v], 1.4); b.add(.32, thump(88, 38, .1, 1.3)); b.add(.46, click(2.8, 700, 4400, 1.0)); b.add(.46, modal(392, TUBM, .5)); b.add(.36, hiss(.9, .5, .06)); bell_(b, .5, (('D5', 'A5'), ('F#5', 'D6'), ('A5', 'F#6'))[v], .1, .9); return hall_(b.x)
@snd(-11.5, 3)
def gatelock_breaks(v): b = Buf(2.2); b.add(0, crunch(.12, .02, 1200, 8000, 6, 1.2)); tubk(b, 0, (330, 349, 370)[v], 1.2); b.add(.08, chain(.9, 24, lambda u: 1 - u, 1.0, 1200)); tubk(b, .5, 208, .8); bell_(b, .16, (('D5', 'F#5'), ('F#5', 'A5', 'D6'), ('D5', 'F#5', 'A5', 'D6'))[v], .1, 1.1); return hall_(b.x)
@snd(-10.5)
def workgate_opens(v): b = Buf(5.2); b.add(0, creak(1.8, 12, 40, TIMBER, 1.4, .6)); b.add(0, roll(2.2, 4, 8, .9)); b.add(.6, bp(noise(3.4), 400, 2600) * swell(3.4, .5) * .8); lid(b, 2.1, 147, 1.0); [b.add(1.2 + .19 * i + R(0, .05), thump(R(90, 130), 50, .04, .7)) or b.add(1.2 + .19 * i, grains(.08, 200, lambda u: 1 - u, 800, 4800, .002, .4)) for i in range(16)]; men(b, 1.6, 1.8, (147, 196, 247, 294), .26, HM, A); bell_(b, .9, ('D5', 'F#5', 'A5', 'D6', 'F#6'), .14, 1.1); return big(b.x, .24, 2.2)
# =============================================================== 18-3 the sow
@snd(-12.5, 3)
def bar_off(v): b = Buf(1.9); anv(b, 0, (587, 659, 740)[v], .8); b.add(0, thump(150, 60, .06, 1.1)); [b.add(.2 + .16 * (1 - .74 ** i) * 2.4, modal((587, 659, 740)[v] * (.98 + .02 * i), TUBM, .7 * .74 ** i)) for i in range(7)]; b.add(.1, note(('D5', 'F#5', 'A5')[v], SMALLB, .8)); return hall_(b.x)
@snd(-11, 2)
def side_bare(v): b = Buf(2.8); [anv(b, .07 * i, 494 + 52 * i, .7) for i in range(6)]; b.add(.1, sowv(.9, [(0, 87), (.3, 117), (.9, 69)], [(0, O), (.3, A), (.9, U_)], .9)); b.add(.4, chain(.8, 16, lambda u: 1 - u, .7, 900)); bell_(b, .4, (('D5', 'F#5', 'A5', 'D6'), ('F#5', 'A5', 'D6', 'F#6'))[v], .1, 1.1); return hall_(b.x)
@snd(-20, 3)
def bar_count(v): b = Buf(.5); b.add(0, modal((880, 988, 932)[v], TONGM, .8)); b.add(0, click(1.6, 1800, 8000, .6)); return hall_(b.x, .16, .9)
@snd(-12, 3)
def iron_runs(v): b = Buf(3.0); b.add(0, lp(noise(2.7), 340) * swell(2.7, .3) * 1.9); b.add(0, bp(noise(2.6), 700, 3400) * swell(2.6, .25) * .5); b.add(0, whoosh(.5, 140, 620, 300, .8, .5, 1.3)); [b.add(R(.1, 2.3), bubble(R(90, 260), R(.7, 1.3), .12, .8)) for _ in range(14)]; b.add(.1, hiss(2.0, .5, .3, 3000, 10000)); return hall_(b.x)
# =============================================================== the tongs, the clocks
@snd(-12, 3)
def rivet_back(v): b = Buf(1.8); anv(b, 0, (1175, 1318, 1046)[v], .9); b.add(.02, tone(.36, curve([(0, 880), (.36, 1760)], .36, True), (1, .3), 9, .01, .02, .1, .4)); b.add(.02, whoosh(.34, 900, 3400, 1800, .5, .7, .8)); tong(b, .36, (440, 494, 415)[v], 1.2); b.add(.4, tonv(.34, [(0, 523), (.1, 622), (.34, 349)], [(0, O), (.1, A), (.34, U_)], .7)); bell_(b, .2, (('D5', 'A5'), ('F#5', 'D6'), ('A5', 'F#6'))[v], .09, .9); return hall_(b.x)
@snd(-11, 2)
def clock_whistle(v): b = Buf(2.2); [b.add(.07 * i, click(1.8, 1600, 8000, .8)) or b.add(.07 * i, modal(1175, KNOB, .2)) for i in range(5)]; wh(b, .36, .34, (415, 440)[v], 1.0); wh(b, .78, .8, (415, 440)[v], 1.1); bad(b, .9, .8); return hall_(b.x, .3, 2.0)
@snd(-11.5, 3)
def stove_lit(v): b = Buf(3.0); lid(b, 0, (196, 208, 185)[v], 1.2); anv(b, 0, 988, .4); b.add(.06, whoosh(.8, 140, 900, 420, .8, .35, 1.8)); b.add(.06, fire_(2.4, 1.6, .2)); bell_(b, .2, (('D5', 'F#5', 'A5'), ('F#5', 'A5', 'D6'), ('D5', 'F#5', 'A5', 'D6'))[v], .11, 1.1); return hall_(b.x)
@snd(-10.5)
def bridge_moves(v): b = Buf(6.0); b.add(0, chain(4.2, 9, lambda u: .5 + .5 * np.sin(np.pi * u), 1.3, 760)); b.add(0, creak(3.6, 9, 26, RUST, 1.3, .5)); b.add(.2, roll(4.2, 3, 7, 1.0)); [lid(b, .3 + .9 * i, 98, .8) for i in range(4)]; wh(b, 3.6, .9, 330, .4); bell_(b, 1.0, ('D5', 'F#5', 'A5', 'D6', 'F#6', 'A6'), .16, 1.1); return big(b.x, .26, 2.4)
# =============================================================== 18-5 Ida and the great clock
@snd(-13)
def clock_turns(v): b = Buf(3.4); [b.add(.17 * i, click(2.8, 700, 4600, 1.0)) or b.add(.17 * i, modal(330 + 8 * (i % 3), TUBM, .4)) or b.add(.17 * i, modal(1320, KNOB, .16)) for i in range(15)]; b.add(0, creak(1.4, 14, 34, TIMBER, 1.0, .5)); bell_(b, .8, ('A4', 'D5', 'E5'), .5, .8); return hall_(b.x, .3, 2.2)
@snd(-13.5, 2)
def ida_ducks(v): b = Buf(1.4); b.add(0, girl(.34, [(0, 392 + 30 * v), (.08, 554 + 20 * v), (.34, 440)], [(0, I_), (.34, I_)], .8)); b.add(.05, rustle(.4, 300, 2600, 7, .8)); [b.add(.2 + .06 * i, click(2.2, 700, 4600, .6 - .08 * i)) for i in range(6)]; b.add(.24, note('F5', SMALLB, .5)); return hall_(b.x)
@snd(-10)
def friday_rings(v): b = Buf(7.0); [b.add(.8 * i, modal(hz(n), HULLBELL, 1.0)) or b.add(.8 * i, modal(hz(n) * .5, HULLBELL, .7)) or b.add(.8 * i, thump(120, 60, .06, .7)) for i, n in enumerate(('D4', 'F#4', 'A4', 'D5', 'F#5'))]; men(b, 3.2, 2.4, (147, 185, 220, 294, 370), .3, HM, A); b.add(3.3, girl(1.0, [(0, 440), (.3, 587), (1.0, 587)], [(0, HM), (.3, A), (1.0, A)], .5)); bell_(b, 3.4, ('A5', 'D6', 'F#6', 'A6'), .13, .9); return big(b.x, .4, 3.4)
# =============================================================== 18-6 the safe
@snd(-15.5, 2)
def pay_falls(v): b = Buf(1.3); b.add(0, flap(.7, 9, 6, 900, 1.0, lambda u: 1 - u)); b.add(.5, rustle(.16, 900, 5200, 6, .7)); coins(b, .5, 4, .5, .16); return hall_(b.x)
@snd(-14, 3)
def pay_taken(v): b = Buf(1.2); b.add(0, rustle(.26, 900, 5600, 7, .9)); coins(b, .06, 3, .5, .14); bell_(b, .12, (('A5',), ('B5',), ('D6',))[v], .1, .8); return hall_(b.x)
@snd(-11, 3)
def safe_opens(v): b = Buf(3.0); [b.add(.4 * (i / 12) ** 1.4, click(2.0, 1200, 7000, .8)) for i in range(12)]; lid(b, .46, (165, 175, 156)[v], 1.2); b.add(.5, creak(.8, 60, 24, RUST, 1.3, .4)); b.add(.6, safv(.9, [(0, 147), (.3, 185), (.9, 117)], [(0, O), (.3, A), (.9, U_)], .8)); coins(b, .7, 18, .9, .9); bell_(b, .5, (('D5', 'F#5', 'A5', 'D6'), ('F#5', 'A5', 'D6', 'F#6'), ('A5', 'D6', 'F#6', 'A6'))[v], .1, 1.1); return hall_(b.x)
@snd(-13, 2)
def pay_eaten(v): b = Buf(1.6); lid(b, 0, (208, 196)[v], .8); b.add(.06, rustle(.14, 900, 5200, 6, .6)); lid(b, .2, 185, 1.0); coins(b, .26, 5, .5, .2); b.add(.3, safv(.5, [(0, 131), (.5, 98)], [(0, HM), (.5, HM)], .7)); bad(b, .3, .8); return hall_(b.x)
@snd(-11, 2)
def safe_wall(v): b = Buf(2.6); fall_(b, 0, (72, 66)[v], .9); lid(b, 0, 117, 1.5); b.add(.02, crunch(.3, .05, 300, 3200, 6, 1.0)); coins(b, .1, 12, .7, .7); b.add(.2, safv(.6, [(0, 196), (.6, 87)], [(0, A), (.6, U_)], .7)); bell_(b, .3, (('D5', 'A5', 'D6'), ('F#5', 'D6', 'F#6'))[v], .1, 1.0); return hall_(b.x)
@snd(-11, 2)
def safe_lands(v): b = Buf(2.4); fall_(b, 0, (60, 56)[v], 1.1); lid(b, 0, 98, 1.5); lid(b, .05, 131, .8); coins(b, .08, 9, .6, .5); rocks(b, .08, .5, 6, .4); return hall_(b.x)
@snd(-10.5)
def otta_signs(v): b = Buf(5.0); [b.add(.1 + .3 * i, bp(noise(.24), 1900, 7400) * swell(.24, .5) * 1.0) for i in range(3)]; b.add(1.1, thump(150, 70, .05, 1.2)); lid(b, 1.1, 247, .6); coins(b, 1.3, 40, .9, 2.2); b.add(1.4, safv(1.4, [(0, 165), (.4, 196), (1.4, 98)], [(0, HM), (.4, O), (1.4, HM)], .6)); bell_(b, 1.4, ('D5', 'F#5', 'A5', 'D6', 'F#6', 'A6'), .13, 1.1); men(b, 2.0, 1.8, (147, 185, 220, 294), .24, HM, A); return hall_(b.x, .3, 2.2)
# =============================================================== 18-7 twelve bowls
@snd(-15, 3)
def one_sits(v): b = Buf(1.7); b.add(0, thump(130, 70, .05, .9)); b.add(0, rustle(.24, 300, 2200, 5, .6)); [b.add(.26 + .17 * i, modal((1480, 1660, 1568)[v], POT, .4)) or b.add(.26 + .17 * i, click(1.4, 1800, 9000, .4)) for i in range(2)]; b.add(.5, man(.6, [(0, (131, 147, 165)[v]), (.2, (165, 185, 208)[v]), (.6, (139, 156, 175)[v])], [(0, HM), (.2, HM), (.6, HM)]) * .7); b.add(.5, note(('D5', 'F#5', 'A5')[v], SMALLB, .8)); return hall_(b.x)
@snd(-12.5, 2)
def bowl_spills(v): b = Buf(1.7); b.add(0, modal((740, 830)[v], CHINA, 1.0)); [b.add(.12 + .11 * i, modal((740, 830)[v] * (1 + .03 * i), CHINA, .7 * .7 ** i)) for i in range(6)]; b.add(.03, bp(noise(.5), 500, 4200) * dec(.5, .1) * 1.3); [b.add(R(.04, .4), bubble(R(260, 700), R(.6, 1.3), .06, .6)) for _ in range(6)]; b.add(.1, man(.36, [(0, 220), (.1, 262), (.36, 165)], [(0, O), (.36, U_)]) * .5); bad(b, .26, 1.0); return hall_(b.x)
@snd(-10.5)
def all_sit(v): b = Buf(6.4); [b.add(.05 + .11 * i, modal(R(1400, 1800), POT, .4)) for i in range(12)]; men(b, .8, 2.6, (98, 147, 185, 220, 294, 370), .3, HM, O); men(b, 3.0, 2.8, (110, 147, 220, 277, 330, 440), .26, O, A); bell_(b, 1.4, ('D5', 'F#5', 'A5', 'D6', 'F#6', 'A6'), .15, 1.0); return big(b.x, .34, 2.8)
@snd(-11, 3)
def press_quiet(v): b = Buf(4.0); [fall_(b, t, 58, 1.0 - .22 * i) or lid(b, t, (98, 104, 92)[v], 1.2 - .3 * i) for i, t in enumerate((0, .7))]; b.add(1.0, hiss(2.6, 1.3, .06, 900, 7600)); b.add(1.0, creak(1.2, 40, 6, RUST, .9, .2)); bell_(b, 1.1, (('D5', 'F#5', 'A5'), ('F#5', 'A5', 'D6'), ('A5', 'D6', 'F#6'))[v], .13, 1.1); return big(b.x, .24, 2.0)
# =============================================================== 18-8 the belts
@snd(-12, 3)
def out_snow(v): b = Buf(2.6); lid(b, 0, (262, 277, 247)[v], .7); b.add(.04, whoosh(1.6, 300, 1500, 500, .9, .25, 1.6)); b.add(.1, tone(.7, curve([(0, 784), (.7, 262)], .7, True), (1, .3), 7, .02, .04, .2, .3)); b.add(.9, thump(90, 40, .1, .8)); b.add(.9, lp(noise(.5), 900) * dec(.5, .1) * .9); bell_(b, .3, (('D5', 'F#5', 'A5'), ('F#5', 'A5', 'D6'), ('A5', 'D6', 'F#6'))[v], .1, 1.0); return hall_(b.x)
@snd(-12, 2)
def belt_stops(v): b = Buf(3.4); b.add(0, roll(2.2, (15, 14)[v], 2, 1.4)); b.add(.4, creak(1.7, 70, 7, RUST, 1.1, .3)); lid(b, 2.2, 165, 1.0); b.add(2.3, hiss(.9, .8, .06)); bell_(b, 1.6, (('D5', 'A5', 'D6'), ('F#5', 'D6', 'F#6'))[v], .12, 1.0); return hall_(b.x)
# =============================================================== 18-9 Overtime
@snd(-10.5, 3)
def hammer_rings(v): b = Buf(3.2); fall_(b, 0, 66, 1.0); anv(b, 0, (392, 440, 370)[v], 1.5); anv(b, .01, (784, 880, 740)[v], .8); b.add(0, crunch(.12, .02, 900, 8000, 6, .9)); [anv(b, .3 + .16 * i, (1046, 1175, 988)[v], .34 - .08 * i) for i in range(4)]; bell_(b, .2, (('D5', 'A5'), ('F#5', 'D6'), ('A5', 'F#6'))[v], .1, .9); return big(b.x)
@snd(-11.5, 2)
def anvils_quiet(v): b = Buf(3.6); [anv(b, t, 1046 * (1 + .03 * (i % 3)), .6 - .1 * i) for i, t in enumerate((0, .2, .46, .82))]; b.add(1.0, bp(noise(1.2), 500, 2600) * swell(1.2, .4) * .4); men(b, 1.0, 1.1, (131, 165, 196), .22, A, HM); [b.add(1.2 + .12 * i, thump(130, 70, .04, .6)) for i in range(4)]; bell_(b, .9, (('D5', 'F#5', 'A5'), ('F#5', 'A5', 'D6'))[v], .14, 1.1); return big(b.x)
@snd(-10.5)
def anvils_all(v): b = Buf(5.4); [anv(b, t, 1046 * (1 + .03 * (i % 3)), .6 - .1 * i) for i, t in enumerate((0, .24, .6, 1.1))]; men(b, 1.3, 2.4, (98, 147, 196, 247, 294), .3, HM, O); bell_(b, 1.4, ('D5', 'F#5', 'A5', 'D6', 'F#6', 'A6'), .15, 1.2); anv(b, 3.2, 330, .5); return big(b.x, .44, 3.2)
@snd(-11, 2)
def hand_at_door(v): b = Buf(3.8); tong(b, 0, (165, 175)[v], 1.5); oak(b, .02, 120, 1.4); b.add(.1, creak(1.6, 40, 14, TIMBER, 1.4, .4)); b.add(.7, whoosh(2.0, 260, 900, 380, .9, .4, 1.3)); b.add(.8, ovev(1.2, [(0, 117), (.4, 147), (1.2, 104)], [(0, HM), (.4, O), (1.2, HM)], .6)); bell_(b, .5, (('D5', 'F#5', 'A5', 'D6'), ('F#5', 'A5', 'D6', 'F#6'))[v], .14, 1.1); return big(b.x)
@snd(-11.5, 2)
def hand_grabs(v): b = Buf(2.0); tong(b, 0, (147, 156)[v], 1.6); lid(b, .01, 131, .9); b.add(.04, man(.44, [(0, 262), (.1, 311), (.44, 165)], [(0, A), (.44, O)]) * .6); b.add(.1, creak(.5, 80, 40, RUST, .7, .4)); bad(b, .24, 1.1); return big(b.x, .26, 2.0)
@snd(-13, 2)
def hand_misses(v): b = Buf(1.9); b.add(0, whoosh(.3, 500, 1800, 600, .6, .6, 1.2)); tong(b, .26, (208, 220)[v], 1.2); tong(b, .4, 262, .5); b.add(.4, ovev(.5, [(0, 131), (.5, 98)], [(0, HM), (.5, U_)], .4)); bell_(b, .3, (('D5', 'A5'), ('F#5', 'D6'))[v], .1, .7); return big(b.x, .26, 2.0)
@snd(-10.5)
def forge_sinks(v): b = Buf(6.4); b.add(0, hiss(4.6, 1.3, .1, 600, 6400)); b.add(0, creak(2.6, 34, 5, RUST, 1.5, .25)); b.add(.2, ovev(2.6, [(0, 131), (.6, 147), (2.6, 58)], [(0, A), (.6, O), (1.6, O), (2.6, HM)], .8)); fall_(b, 2.6, 50, 1.2); lid(b, 2.6, 82, 1.3); [lid(b, 3.2 + .5 * i, 110, .5 - .14 * i) for i in range(3)]; b.add(3.4, fire_(2.6, .6, .1)); return big(b.x, .4, 3.4)
@snd(-13.5)
def ida_shouts(v): b = Buf(3.6); [b.add(t, girl(d, [(0, f * .94), (d * .4, f), (d, f * .97)], [(0, V), (d, W)], .8)) for t, d, f, V, W in ((0, .2, 494, I_, I_), (.22, .2, 440, U_, U_), (.46, .2, 494, O, O), (.68, .3, 587, O, A), (1.0, .5, 523, O, O))]; b.add(.1, note('D5', LITHO, .3)); b.add(1.0, note('A5', LITHO, .3)); return big(b.x, .6, 3.4)
@snd(-9.5)
def end_whistle(v): b = Buf(9.5); wh(b, 0, 4.4, 294, 1.0); [b.add(.03 * i + 2.0, tone(2.6, curve([(0, f * .94), (.3, f), (2.2, f), (2.6, f * .9)], 2.6, True), (1, .5, .25, .12), 5, .004, .4, .5, .3)) for i, f in enumerate((587, 740, 880))]; men(b, 3.6, 3.4, (147, 185, 220, 294, 370, 440), .32, HM, A); [b.add(4.0 + .15 * i + R(0, .06), thump(R(90, 130), 50, .04, .5)) for i in range(26)]; bell_(b, 4.4, ('D5', 'F#5', 'A5', 'D6', 'F#6', 'A6'), .16, 1.0); return big(b.x, .44, 4.0)
# =============================================================== story
@snd(-16)
def forge_far(v): b = Buf(6.0); [anv(b, .4 * i + R(0, .02), 1046 * (1 + .02 * (i % 3)), .3) for i in range(14)]; [fall_(b, 1.6 * i + .1, 54, .4) for i in range(4)]; b.add(0, lp(noise(5.8), 240) * swell(5.8, .5) * .8); return big(lp(b.x, 1900), .6, 3.6)
@snd(-14)
def pencil_nail(v): b = Buf(1.4); [b.add(.1 + .34 * i, bp(noise(.28), 1700, 7000) * swell(.28, .5) * .9) for i in range(3)]; b.add(1.12, click(1.6, 1800, 9000, .7)); return hall_(b.x, .2, 1.2)
@snd(-13)
def snow_door(v): b = Buf(3.6); b.add(0, creak(.7, 24, 60, TIMBER, 1.0, .5)); b.add(.4, bp(noise(3.0), 300, 2400) * swell(3.0, .4) * 1.3); b.add(.5, whoosh(2.4, 240, 900, 360, .9, .4, .9)); return hall_(b.x)
@snd(-13)
def bread_down(v): b = Buf(1.8); b.add(0, crunch(.3, .06, 700, 5200, 5, .9)); b.add(.4, thump(140, 80, .05, .7)); [b.add(.7 + .2 * i, modal(1560, POT, .4)) for i in range(2)]; return hall_(b.x, .2, 1.2)
@snd(-12)
def boots_home(v): b = Buf(5.6); [b.add(.17 * i + R(0, .05), thump(R(90, 130), 50, .04, .8 * (1 - i / 40))) or b.add(.17 * i, grains(.08, 200, lambda u: 1 - u, 800, 4800, .002, .4 * (1 - i / 40))) for i in range(30)]; men(b, 1.0, 2.6, (147, 196, 247), .16, HM, O); return big(b.x, .34, 2.6)
@snd(-12)
def whistle_early(v): b = Buf(2.6); wh(b, 0, 1.3, 392, 1.0); return big(b.x, .4, 2.8)
@snd(-13)
def safe_clicks(v): b = Buf(2.0); [b.add(.06 * i, click(1.8, 1500, 8000, .7)) for i in range(16)]; lid(b, 1.1, 175, .8); return hall_(b.x)
# =============================================================== attacks
@snd(-14, 3)
def foe_toetoast(v): b = Buf(1.1); b.add(0, brkv(.2, [(0, (392, 440, 370)[v]), (.2, 494)], [(0, O), (.2, U_)], .6)); b.add(.12, whoosh(.24, 500, 1700, 700, .6, .7, 1.0)); brk(b, .34, (165, 150, 178)[v], 1.0); b.add(.36, hiss(.5, .8, .1)); return hall_(b.x)
@snd(-13, 2)
def foe_nicewarm(v): b = Buf(1.8); b.add(0, brkv(.5, [(0, 262), (.2, (330, 311)[v]), (.5, 294)], [(0, HM), (.2, A), (.5, HM)], .6)); b.add(.1, fire_(1.4, 1.4, .5)); b.add(.1, whoosh(1.2, 200, 900, 1500, .8, .85, 1.0)); return hall_(b.x)
@snd(-13, 2)
def foe_youfreeze(v): b = Buf(2.0); b.add(0, hobv(.8, [(0, 294), (.2, (440, 415)[v]), (.5, 392), (.8, 330)], [(0, U_), (.2, A), (.5, I_), (.8, HM)], .8)); lid(b, .2, 277, .5); b.add(.24, fire_(1.5, 1.5, .4)); b.add(.3, whoosh(1.1, 240, 1300, 500, .8, .5, 1.5)); return hall_(b.x)
@snd(-12.5, 3)
def foe_mykitchen(v): b = Buf(1.3); b.add(0, hobv(.3, [(0, 392), (.12, (523, 554, 494)[v]), (.3, 440)], [(0, A), (.3, E_)], .7)); b.add(.14, whoosh(.24, 400, 1500, 500, .7, .7, 1.4)); lid(b, .38, (220, 208, 233)[v], 1.4); return hall_(b.x)
@snd(-13, 3)
def foe_headsup(v): b = Buf(1.4); tong(b, 0, (523, 587, 494)[v], .8); b.add(.04, tonv(.34, [(0, 440), (.12, 659), (.34, 554)], [(0, E_), (.12, A), (.34, O)], .7)); b.add(.3, whoosh(.5, 500, 2600, 1100, .5, .5, 1.2)); b.add(.34, tone(.5, curve([(0, 1046), (.5, 1568)], .5, True), (1, .3), 9, .01, .03, .16, .3)); return hall_(b.x)
@snd(-12.5, 2)
def foe_pickpieces(v): b = Buf(1.5); tong(b, 0, (392, 415)[v], .6); tong(b, .14, 440, .6); b.add(.2, whoosh(.5, 260, 1300, 520, .7, .6, 1.6)); tong(b, .56, (262, 277)[v], 1.2); rocks(b, .58, .4, 6, .5, 160, 380); return hall_(b.x)
@snd(-12.5, 3)
def foe_clockedin(v): b = Buf(1.2); [b.add(.09 * i, click(1.8, 1600, 8200, .8)) for i in range(3)]; b.add(.24, whoosh(.2, 600, 300, 140, .6, .7, 1.1)); b.add(.42, thump((150, 140, 160)[v], 60, .06, 1.4)); lid(b, .42, (247, 262, 233)[v], .9); b.add(.44, modal(1175, KNOB, .5)); return hall_(b.x)
@snd(-13, 2)
def foe_lateagain(v): b = Buf(1.8); b.add(0, clov(.6, [(0, 294), (.2, (392, 370)[v]), (.6, 262)], [(0, E_), (.2, A), (.6, E_)], .7)); [b.add(.1 + .1 * i, click(1.8, 1600, 8200, .7)) for i in range(9)]; b.add(.2, whoosh(1.1, 260, 1100, 1700, .7, .85, 1.0)); return hall_(b.x)
@snd(-12, 2)
def foe_handsoff18(v): b = Buf(1.6); b.add(0, sowv(.5, [(0, 98), (.2, (139, 131)[v]), (.5, 92)], [(0, O), (.2, A), (.5, O)], .9)); b.add(.2, whoosh(.36, 220, 1000, 300, .8, .7, 1.7)); lid(b, .54, 117, 1.4); b.add(.54, thump(96, 38, .12, 1.3)); return hall_(b.x)
@snd(-12, 2)
def foe_hotchannel(v): b = Buf(2.2); [b.add(.1 + .22 * i, crunch(.18, .03, 500, 3800, 5, .8)) for i in range(4)]; b.add(0, sowv(.7, [(0, 82), (.4, (110, 104)[v]), (.7, 87)], [(0, HM), (.4, O), (.7, HM)], .7)); b.add(.5, lp(noise(1.5), 320) * swell(1.5, .8) * 1.8); b.add(.4, hiss(1.5, .6, .8)); return hall_(b.x)
@snd(-12, 2)
def foe_liedown18(v): b = Buf(2.4); b.add(0, sowv(1.2, [(0, 110), (.4, (98, 104)[v]), (1.2, 65)], [(0, A), (.4, O), (1.2, HM)], .9)); b.add(.2, creak(1.5, 50, 14, RUST, 1.2, .5)); b.add(.4, whoosh(1.6, 160, 600, 120, .9, .8, 1.5)); return hall_(b.x)
@snd(-12.5, 2)
def foe_hotsand(v): b = Buf(1.7); b.add(0, sowv(.3, [(0, 117), (.3, 98)], [(0, O), (.3, U_)], .6)); b.add(.1, grains(1.2, 420, lambda u: 1 - u, 900, 6400, .002, 1.5)); b.add(.1, whoosh(.9, 300, 1700, 700, .8, .4, 1.4)); b.add(.2, hiss(1.0, .6, .2)); return hall_(b.x)
@snd(-12, 2)
def foe_closedlunch(v): b = Buf(1.5); b.add(0, safv(.5, [(0, 165), (.2, (208, 196)[v]), (.5, 147)], [(0, O), (.2, A), (.5, U_)], .8)); b.add(.2, creak(.24, 60, 120, RUST, .9, .6)); b.add(.3, whoosh(.24, 400, 1200, 300, .7, .8, 1.5)); lid(b, .54, 139, 1.6); coins(b, .56, 5, .5, .3); return hall_(b.x)
@snd(-12.5, 2)
def foe_smallchange(v): b = Buf(1.7); lid(b, 0, 247, .6); b.add(.06, safv(.4, [(0, 185), (.4, 220)], [(0, E_), (.4, I_)], .6)); b.add(.1, whoosh(.9, 400, 2200, 900, .7, .4, 1.2)); coins(b, .14, 24, .9, .9); return hall_(b.x)
@snd(-12, 2)
def foe_interest18(v): b = Buf(2.2); b.add(0, creak(.4, 30, 90, RUST, 1.1, .7)); b.add(.2, safv(.8, [(0, 131), (.4, (196, 185)[v]), (.8, 262)], [(0, I_), (.4, E_), (.8, A)], .8)); b.add(.3, whoosh(1.0, 140, 900, 1800, .8, .8, 1.4)); coins(b, .4, 6, .5, .7); return hall_(b.x)
@snd(-11.5, 2)
def foe_notyours(v): b = Buf(2.0); b.add(0, safv(.6, [(0, 147), (.2, (220, 208)[v]), (.6, 175)], [(0, O), (.2, A), (.4, O), (.6, HM)], .9)); [lid(b, .4 + .17 * i, 110 + 4 * i, .5 + .1 * i) for i in range(6)]; b.add(.4, whoosh(1.1, 200, 700, 1300, .8, .85, 1.3)); return hall_(b.x)
@snd(-11, 2)
def foe_nextpiece(v): b = Buf(2.2); b.add(0, ovev(.6, [(0, 117), (.2, (165, 156)[v]), (.6, 131)], [(0, E_), (.2, A), (.6, I_)], .8)); b.add(.1, chain(.9, 16, lambda u: .5 + .5 * u, 1.1, 700)); b.add(.2, whoosh(1.0, 500, 260, 120, .8, .85, 1.4)); b.add(.1, hiss(.8, .6, .3)); return big(b.x, .24, 1.9)
@snd(-11.5, 2)
def foe_holdthis(v): b = Buf(2.2); b.add(0, ovev(.7, [(0, 131), (.3, (147, 139)[v]), (.7, 117)], [(0, O), (.3, O), (.7, I_)], .8)); tong(b, .1, 208, .7); tong(b, .3, 220, .8); b.add(.3, creak(1.2, 24, 70, RUST, 1.2, .7)); b.add(.5, whoosh(1.0, 180, 800, 1200, .8, .85, 1.3)); return big(b.x, .24, 1.9)
@snd(-11, 2)
def foe_goodwork(v): b = Buf(2.4); [b.add(.22 * i, ovev(.2, [(0, (165, 156)[v] * k), (.2, 117 * k)], [(0, A), (.2, A)], .9)) for i, k in enumerate((1.12, 1.06, 1.0, .94, .9))]; b.add(.3, whoosh(1.2, 160, 1000, 400, .9, .6, 1.5)); b.add(.4, fire_(1.4, .8, .5)); return big(b.x, .28, 2.0)
@snd(-12, 2)
def foe_nochairs(v): b = Buf(2.4); b.add(0, ovev(.8, [(0, 147), (.3, (131, 123)[v]), (.8, 98)], [(0, O), (.3, E_), (.8, HM)], .8)); lid(b, .3, 196, .7); b.add(.36, fire_(1.8, 1.7, .6)); b.add(.5, whoosh(1.4, 180, 700, 1500, .8, .85, 1.1)); return big(b.x, .24, 1.9)
@snd(-11, 3)
def foe_leftright(v): b = Buf(1.5); b.add(0, ovev(.24, [(0, (147, 165, 147)[v]), (.24, (165, 147, 131)[v])], [(0, E_), (.24, A)], .9)); b.add(.2, whoosh(.4, 300, 1500, 500, .7, .7, 1.8)); fall_(b, .62, 70, .7); lid(b, .62, 131, .9); return big(b.x, .22, 1.6)
@snd(-10.5, 2)
def foe_holdwhistle(v): b = Buf(3.0); b.add(0, hiss(1.0, 1.2, .8)); wh(b, .5, 1.2, (370, 392)[v], 1.0); b.add(.4, chain(.8, 14, lambda u: 1 - u, .8, 900)); b.add(.7, whoosh(1.0, 260, 1700, 700, .8, .5, 1.3)); return big(b.x)
@snd(-13, 2)
def foe_minddoor(v): b = Buf(2.0); b.add(0, creak(.5, 30, (80, 72)[v], RUST, 1.2, .7)); b.add(.3, fire_(1.4, 1.5, .7)); b.add(.3, whoosh(1.3, 160, 760, 1300, .9, .85, 1.3)); return hall_(b.x)
@snd(-11.5, 3)
def foe_steamhammer(v): b = Buf(2.2); b.add(0, hiss(.9, 1.0, .5, 900, 7000)); b.add(.2, chain(.8, 14, lambda u: .4 + .6 * u, .8, 800)); b.add(.3, whoosh(.9, 700, 300, 120, .8, .9, 1.4)); lid(b, 0, (147, 156, 139)[v], .6); return hall_(b.x)
# =============================================================== voices
def voice(nm, call_, hurt, end, db=-20): S18['v_' + nm] = ('ch18', 2, db, call_); S18['v_%s_hurt' % nm] = ('ch18', 2, db, hurt); S18['v_%s_end' % nm] = ('ch18', 1, db, end)
voice('bedbrick', lambda v: on(hall_(with_(cat(brkv(.14, [(0, 294 + 20 * v), (.14, 330)], [(0, HM), (.14, A)]), .07, brkv(.2, [(0, 349 + 20 * v), (.2, 262)], [(0, O), (.2, HM)])), lambda b: b.add(0, hiss(.4, .2, .2))))),
      lambda v: on(hall_(with_(brkv(.24, [(0, 440 + 26 * v), (.24, 277)], [(0, A), (.24, U_)]), lambda b: brk(b, 0, 170, .4)))),
      lambda v: on(hall_(with_(brkv(.9, [(0, 330), (.3, 294), (.9, 147)], [(0, A), (.3, O), (.9, HM)]), lambda b: (b.add(.2, hiss(.9, .6, .1)), brk(b, .7, 130, .7))))), -20)
voice('hobmother', lambda v: on(hall_(with_(hobv(.7, [(0, 262 + 14 * v), (.2, 370), (.45, 330), (.7, 294)], [(0, HM), (.2, A), (.45, I_), (.7, HM)]), lambda b: lid(b, .02, 277, .24)))),
      lambda v: on(hall_(with_(hobv(.36, [(0, 440 + 20 * v), (.36, 277)], [(0, O), (.36, U_)]), lambda b: lid(b, 0, 247, .5)))),
      lambda v: on(hall_(with_(hobv(1.3, [(0, 392), (.4, 349), (1.3, 175)], [(0, O), (.4, A), (1.3, HM)]), lambda b: (lid(b, .9, 196, .8), b.add(.4, hiss(1.0, .5, .2)))))), -19)
voice('tosstong', lambda v: on(hall_(with_(cat(tonv(.12, [(0, 440 + 30 * v), (.12, 523)], [(0, HM), (.12, E_)]), .05, tonv(.18, [(0, 554 + 20 * v), (.18, 440)], [(0, A), (.18, O)])), lambda b: tong(b, .02, 587, .3)))),
      lambda v: on(hall_(with_(tonv(.24, [(0, 659 + 30 * v), (.24, 415)], [(0, A), (.24, U_)]), lambda b: tong(b, 0, 494, .5)))),
      lambda v: on(hall_(with_(tonv(.8, [(0, 587), (.3, 523), (.8, 262)], [(0, O), (.3, A), (.8, HM)]), lambda b: (tong(b, .6, 392, .8), tong(b, .74, 415, .5), tong(b, .84, 440, .3))))), -20)
voice('clockstamp', lambda v: on(hall_(with_(clov(.44, [(0, 220 + 12 * v), (.16, 294), (.44, 247)], [(0, E_), (.16, A), (.44, E_)]), lambda b: [b.add(.11 * i, click(1.8, 1600, 8200, .5)) for i in range(4)]))),
      lambda v: on(hall_(with_(clov(.28, [(0, 370 + 20 * v), (.28, 220)], [(0, A), (.28, U_)]), lambda b: b.add(0, modal(1175, KNOB, .4))))),
      lambda v: on(hall_(with_(clov(1.2, [(0, 294), (.4, 262), (1.2, 131)], [(0, O), (.4, A), (1.2, HM)]), lambda b: ([b.add(.1 * i * (1 + .09 * i), click(1.8, 1600, 8200, .6)) for i in range(9)], b.add(1.0, modal(988, KNOB, .7)))))), -20)
voice('sow_of_bed_four', lambda v: on(hall_(sowv(.8, [(0, 87 + 5 * v), (.2, 117), (.5, 98), (.8, 82)], [(0, HM), (.2, O), (.5, A), (.8, HM)]), .22, 1.6)),
      lambda v: on(hall_(with_(sowv(.44, [(0, 139 + 8 * v), (.44, 92)], [(0, A), (.44, U_)]), lambda b: anv(b, 0, 587, .3)), .22, 1.6)),
      lambda v: on(hall_(with_(sowv(1.8, [(0, 117), (.5, 123), (1.8, 55)], [(0, O), (.5, A), (1.8, HM)]), lambda b: (b.add(1.0, creak(.9, 30, 6, RUST, .9, .2)), fall_(b, 1.5, 54, .7))), .28, 2.2)), -17)
voice('back_pay', lambda v: on(hall_(with_(safv(.7, [(0, 131 + 8 * v), (.24, 175), (.7, 147)], [(0, HM), (.24, E_), (.7, HM)]), lambda b: [b.add(.05 * i, click(1.6, 1500, 8000, .4)) for i in range(7)]), .22, 1.6)),
      lambda v: on(hall_(with_(safv(.4, [(0, 208 + 12 * v), (.4, 131)], [(0, O), (.4, U_)]), lambda b: (lid(b, 0, 165, .6), coins(b, .03, 3, .4, .14))), .22, 1.6)),
      lambda v: on(hall_(with_(safv(1.7, [(0, 175), (.5, 185), (1.7, 82)], [(0, A), (.5, O), (1.7, HM)]), lambda b: (coins(b, .5, 16, .6, 1.0), lid(b, 1.4, 131, .9))), .28, 2.2)), -17)
voice('overtime', lambda v: on(big(ovev(.9, [(0, 117 + 6 * v), (.2, 156), (.5, 139), (.9, 147)], [(0, HM), (.2, A), (.5, O), (.9, A)]), .28, 2.0)),
      lambda v: on(big(with_(ovev(.44, [(0, 185 + 10 * v), (.44, 117)], [(0, A), (.44, O)]), lambda b: lid(b, 0, 117, .6)), .24, 1.7)),
      lambda v: on(big(cat(ovev(.8, [(0, 147), (.8, 117)], [(0, O), (.8, HM)]), .3, ovev(1.9, [(0, 117), (.5, 147), (1.9, 65)], [(0, HM), (.5, O), (1.9, HM)]) * .8), .4, 3.2)), -17)
# =============================================================== back from older chapters
def back(src, *names):
    for n in names: S18[n] = ('ch18',) + src[n][1:]
back(c17.S17, 'v_fibgauge', 'v_fibgauge_hurt', 'v_fibgauge_end', 'foe_hotair17', 'foe_goodnews', 'good_news', 'bars_true', 'works_whistle', 'mat_glass')
back(c16.S16, *[n for n in c16.S16 if n.startswith(('v_committen', 'v_brimful', 'vote_', 'lamp_low')) or n in ('foe_favour', 'foe_lidclap', 'foe_ishot', 'foe_snownudge', 'foe_sameboots', 'foe_ninemore', 'pot_eats')])
S2 = S18
HARD2 = tuple(n for n in S18 if n.startswith('foe_') and n not in ('foe_goodnews',)) + ('bar_off', 'side_bare', 'rivet_back', 'hotdoor_shuts', 'gatelock_breaks', 'safe_wall', 'safe_lands', 'safe_opens', 'hammer_rings', 'hand_grabs', 'hand_at_door', 'stove_lit', 'bed_burns', 'bowl_spills', 'press_quiet')
