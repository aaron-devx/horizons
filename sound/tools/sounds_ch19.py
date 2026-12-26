"""Sounds of chapter 19 "The Great Shears" (file ch19). Same format as sounds_ch18.py: S19[name] = (file, variants, loudness dB, function(variant)). build_ch19.py calculates them.
Four materials carry the chapter: long steel that sings on and on (SHEARM: the blades, one long note), floor plates (PLATEM: a dull bell, a plate rings twice before it drops), thin tin (TINM: the fourteen number plates) and wind in a high tower (wind_).
The long note of the blades is always D. When the two sisters agree, at the very end, the tin plates play D F# A on top of it. Good news are open steps of D major on the small bell, bad news is F5 E5, as everywhere.
The last block copies sounds that come back from older chapters, because a chapter loads only its own file."""
import sounds_ch14 as c14, sounds_ch16 as c16, sounds_ch17 as c17, sounds_ch18 as c18
from sounds_ch18 import *
from sounds_ch14 import CHINA, STOVE
from dsp import *
S19 = {}
def snd(db, n=1, name=None):
    def d(f): S19[name or f.__name__] = ('ch19', n, db, f); return f
    return d
SHEARM = [(1, 1, 2.6), (2.01, .5, 1.9), (2.76, .55, 1.5), (5.4, .34, .9), (8.9, .2, .45), (13.3, .1, .2)]            # a blade as long as a ship
PLATEM = [(1, 1, .7), (1.48, .7, .55), (2.31, .5, .36), (3.9, .3, .2), (6.2, .18, .1)]                               # a floor plate that hangs in its frame
TINM = [(1, 1, .16), (1.83, .8, .13), (3.1, .6, .1), (5.2, .45, .06), (7.9, .3, .035)]                              # a thin tin plate
GRINDM = [(1, 1, .5), (1.72, .6, .34), (2.9, .4, .2), (4.7, .25, .1)]                                               # a stone that turns
STEAMY = (300, 900, 2100)
def tow(x, a=.26, s=2.2): return room(x, a, s, 2900, .034)                                                          # a stair tower
def hi_(x, a=.36, s=3.4): return room(x, a, s, 2400, .06)                                                           # the top of the Shears
def shr(b, t, f=147, a=1.0): b.add(t, modal(f, SHEARM, .8 * a, det=.002)); b.add(t, click(1.6, 1800, 12000, .7 * a)); b.add(t, thump(f, f * .4, .05, .8 * a))
def plt(b, t, f=233, a=1.0): b.add(t, modal(f, PLATEM, .85 * a)); b.add(t, click(2, 900, 6000, .6 * a)); b.add(t, thump(f * .6, f * .26, .05, .7 * a))
def rus(sec, a): return rustle(sec, 900, 7000, 14, a)                                                               # cloth
def tin(b, t, f=1100, a=1.0): b.add(t, modal(f, TINM, .7 * a)); b.add(t, click(1.2, 2400, 12000, .5 * a))
def wind_(sec, a=1.0, k=.5, lo=180, hi=1300): u = np.arange(N(sec)) / SR; return a * (bp(noise(sec), lo, hi) * (.75 + .25 * np.sin(6.283 * .9 * u)) + .35 * bp(noise(sec), hi * .6, hi * 1.5) * (.5 + .5 * np.sin(6.283 * 1.7 * u + 1))) * swell(sec, k)
def wat(b, t, a=1.0, sec=.8): b.add(t, bp(noise(sec), 260, 5200) * dec(sec, sec * .24) * 1.3 * a); b.add(t, lp(noise(sec * .5), 420) * dec(sec * .5, .1) * 1.1 * a); [b.add(t + R(.02, sec * .7), bubble(R(420, 1100), R(1.2, 1.7), R(.03, .07), .5 * a)) for _ in range(9)]
def icy(b, t, f=2200, a=1.0): b.add(t, modal(f, [(1, 1, .09), (1.61, .7, .07), (2.73, .5, .04)], .6 * a)); b.add(t, click(1.2, 3000, 14000, .7 * a))
def burv(sec, p, F, a=1.0): x = throat(sec, p, F, .02, .42, 0, .3, slope=.95); return a * hollow(x, (420, 980, 1700), .55)                     # a tired young voice behind a welding mask
def whev(sec, p, F, a=1.0): x = throat(sec, p, F, .16, .3, 38, .6, slope=.7); return a * hollow(x, (720, 1500, 2700), .7)                     # the thin wheel: sharp, always right
def wom(sec, p, F, a=1.0): return a * girl(sec, p, F)
# =============================================================== 19-1 the stair, the pot, the ice and the wind
@snd(-15, 2)
def rope_cut(v): b = Buf(1.2); b.add(0, hiss(.34, 1.0, .3, 2600, 12000)); b.add(.16, grains(.16, 260, lambda u: 1 - u, 1600, 7000, .002, 1.0)); b.add(.3, modal((330, 311)[v], [(1, 1, .16), (2.0, .5, .1), (3.1, .3, .05)], 1.0)); b.add(.3, thump(150, 60, .05, .8)); bad(b, .42, .34); return tow(b.x)
@snd(-20)
def rope_whole(v): b = Buf(1.1); b.add(0, creak(.3, 40, 90, ROPE, .7, .7)); bell_(b, .2, ('A5', 'D6'), .11, .4); return tow(b.x)
@snd(-18, 3)
def cutter_sits(v): b = Buf(1.3); b.add(0, modal((392, 370, 415)[v], STOVE, .6)); b.add(.1, modal((587, 554, 622)[v], TINM, .4)); b.add(.22, thump(110, 50, .07, .8)); b.add(.2, rus(.3, .8)); b.add(.42, burv(.5, [(0, (233, 220, 247)[v]), (.5, 156)], [(0, A), (.5, HM)], .55)); return tow(b.x)
@snd(-20, 2)
def pot_turns(v): b = Buf(1.1); b.add(0, creak(.4, 26, 60, WOOD, .8, .5)); b.add(.12, modal((262, 247)[v], CHINA, .5)); [b.add(.1 + .13 * i, thump(95, 50, .035, .6)) for i in range(4)]; bell_(b, .3, ('D6', 'A5')[::1 - 2 * v], .09, .25); return tow(b.x)
@snd(-15, 2)
def pot_spills(v): b = Buf(1.5); b.add(0, creak(.3, 30, 70, WOOD, .8, .6)); b.add(.12, modal((233, 220)[v], STOVE, .9)); wat(b, .18, 1.0, .9); [b.add(.35 + .09 * i, bubble(R(300, 620), .7, .06, .5)) for i in range(5)]; bad(b, .6, .4); return tow(b.x)
@snd(-21, 2)
def pot_bowl(v): b = Buf(1.0); b.add(0, bubble((520, 580)[v], 1.5, .07, .7)); b.add(.06, bubble(640, 1.4, .06, .5)); b.add(.14, modal((880, 988)[v], CHINA, .5)); bell_(b, .22, ('F#5',), .1, .3); return tow(b.x)
@snd(-13)
def pot_up(v): b = Buf(3.0); b.add(0, thump(120, 46, .1, 1.2)); b.add(0, modal(196, STOVE, 1.0)); b.add(.06, modal(294, STOVE, .6)); b.add(.2, man(.6, [(0, 165), (.2, 196), (.6, 131)], [(0, A), (.6, HM)]) * .4); bell_(b, .4, ('D5', 'F#5', 'A5', 'D6'), .14, .8); b.add(.5, hiss(1.4, .3, .3)); return tow(b.x, .3)
@snd(-17, 3)
def ice_creaks(v): b = Buf(1.8); b.add(0, creak(1.3, 8, 36, [(k * 9, g, t) for k, g, t in ((90, 1, .07), (151, .7, .05), (233, .5, .03))], 1.0, .9)); [icy(b, t, R(1500, 2600), .5) for t in (.2, .62, .96, 1.14 + .06 * v)]; b.add(.5, wind_(1.2, .3)); return tow(b.x)
@snd(-13, 2, 'ice_lands19')
def ice_lands(v): b = Buf(1.6); b.add(0, whoosh(.3, 2600, 1400, 700, .5, .95, .7)); b.add(.26, thump(140, 44, .09, 1.5)); b.add(.26, crunch(.3, .06, 900, 7000, 6, 1.2)); [icy(b, .27 + R(0, .5) ** 1.5, R(1700, 4200), R(.4, 1.0)) for _ in range(16)]; return tow(b.x)
@snd(-17, 2)
def wind_comes(v): b = Buf(2.2); b.add(0, wind_(2.0, 1.2, .9, 160, (1000, 1150)[v])); b.add(.3, tone(1.5, curve([(0, 294), (1.5, (440, 466)[v])], 1.5, True), (1, .2), 4, .02, .8, .4, .1)); return tow(b.x)
@snd(-13, 2, 'wind_blows19')
def wind_blows(v): b = Buf(1.8); b.add(0, wind_(1.5, 1.8, .2, 200, 2200)); b.add(0, whoosh(.9, 500, 1700, 400, .7, .3, 1.2)); b.add(.1, tone(1.1, curve([(0, (587, 622)[v]), (1.1, 392)], 1.1, True), (1, .2), 6, .02, .08, .5, .12)); b.add(.2, rus(.8, .7)); return tow(b.x)
@snd(-17, 3)
def ice_slips(v): b = Buf(1.0); b.add(0, whoosh(.34, 1500, 3200, 1100, .5, .4, .7)); b.add(.02, tone(.26, curve([(0, (660, 700, 620)[v]), (.26, (1100, 1180, 990)[v])], .26, True), (1, .3), 0, 0, .01, .08, .2)); b.add(.32, thump(105, 46, .08, 1.0)); icy(b, .34, 2100, .5); return tow(b.x)
# =============================================================== 19-2 plates that ring
@snd(-14, 2)
def chain_pulls(v): b = Buf(2.0); b.add(0, chain(1.1, 13, lambda u: .4 + .6 * u, 1.2, 620)); b.add(0, creak(1.2, 12, 34, RUST, 1.0, .8)); shr(b, .9, (147, 139)[v], .4); return tow(b.x, .3)
@snd(-14, 2)
def plate_rings(v): b = Buf(1.6); plt(b, 0, (233, 247)[v], 1.0); b.add(.01, modal((466, 494)[v], BELL, .3)); b.add(.0, chain(.3, 30, lambda u: 1 - u, .3, 1500)); return tow(b.x)
@snd(-12, 2)
def plate_drops(v): b = Buf(2.6); b.add(0, creak(.16, 60, 30, RUST, 1.2, .2)); b.add(.06, click(4, 500, 3800, 1.4)); plt(b, .08, (196, 185)[v], .9); b.add(.12, whoosh(1.0, 900, 380, 120, .7, .2, 1.1)); plt(b, 1.3, (147, 139)[v], .32); plt(b, 1.62, (156, 147)[v], .16); b.add(.14, wind_(1.2, .5, .3)); return tow(b.x, .32)
@snd(-14)
def team_falls(v): b = Buf(1.8); b.add(0, whoosh(.7, 1500, 700, 260, .6, .3, 1.2)); b.add(.05, man(.4, [(0, 294), (.4, 196)], [(0, A), (.4, U_)]) * .35); b.add(.6, creak(.4, 60, 30, ROPE, 1.2, .3)); b.add(.6, thump(90, 44, .12, 1.0)); bad(b, .86, .4); return tow(b.x)
@snd(-16, 2)
def net_throws(v): b = Buf(1.1); b.add(0, creak(.2, 40, 110, ROPE, 1.0, .8)); b.add(.14, modal((165, 175)[v], ROPE, 1.0)); b.add(.16, whoosh(.5, 300, 1400, 800, .6, .4, 1.0)); b.add(.6, thump(120, 60, .04, .7)); return tow(b.x)
@snd(-20)
def plate_back(v): b = Buf(1.2); b.add(0, chain(.5, 22, lambda u: 1 - u, .6, 800)); plt(b, .5, 262, .7); return tow(b.x)
@snd(-11)
def floor_goes(v): b = Buf(3.6); [plt(b, .19 * i * (1 - .02 * i), 233 * .965 ** i, .9 - .05 * i) for i in range(9)]; b.add(.2, wind_(2.8, .9, .6)); b.add(.4, chain(1.8, 20, lambda u: 1 - .5 * u, 1.0, 640)); shr(b, 1.7, 73.4, .8); bad(b, .1, .5); return tow(b.x, .34, 2.8)
@snd(-14)
def ladder_there(v): b = Buf(2.0); [b.add(.1 * i, modal(523 * 1.06 ** i, TUBM, .5)) for i in range(5)]; b.add(.1, thump(130, 60, .04, .6)); bell_(b, .5, ('D5', 'A5', 'D6'), .13, .8); return tow(b.x)
# =============================================================== 19-3 the grinding floor
@snd(-12, 2)
def tub_over(v): b = Buf(2.0); b.add(0, thump(140, 60, .05, 1.2)); b.add(0, creak(.24, 34, 70, WOOD, 1.0, .5)); wat(b, .16, 1.4, 1.1); [icy(b, .8 + R(0, .7), R(1700, 3200), R(.25, .7)) for _ in range(14)]; b.add(.7, grains(.7, 90, lambda u: 1 - u, 3000, 9000, .003, .5)); b.add(.3, modal((294, 277)[v], TIMBER, .8)); return hall_(b.x)
def grind(sec, f0, f1, a=1.0, k=.5): u = curve([(0, f0), (sec, f1)], sec, True); return a * (bp(noise(sec), 900, 7600) * (.6 + .4 * np.sin(6.283 * np.cumsum(u) / SR / 24)) * swell(sec, k) * .8 + tone(sec, u, (1, .5, .4, .3, .2), 0, 0, sec * .2, sec * .2, .16))
@snd(-14, 2)
def wheel_thin(v): b = Buf(1.8); b.add(0, grind(1.3, 392, (784, 830)[v], 1.0, .9)); b.add(.1, whev(.4, [(0, 440), (.4, 587)], [(0, I_), (.4, E_)], .4)); b.add(1.2, modal(1568, GLASS, .4)); return hall_(b.x)
@snd(-12, 2)
def thin_rolls(v): b = Buf(1.6); b.add(0, grind(1.1, (830, 880)[v], 440, 1.4, .25)); b.add(0, whoosh(1.0, 700, 2600, 900, .6, .3, 1.2)); b.add(0, grains(1.0, 140, lambda u: 1 - .6 * u, 2400, 9800, .003, .9)); b.add(0, lp(noise(1.0), 240) * swell(1.0, .3) * 1.0); return hall_(b.x)
@snd(-12, 2)
def thin_wall(v): b = Buf(1.5); b.add(0, modal((311, 294)[v], GRINDM, 1.1)); b.add(0, thump(150, 46, .1, 1.5)); b.add(0, crunch(.24, .05, 700, 5200, 5, 1.1)); [b.add(.05 + R(0, .4), click(1.6, 2000, 9000, .5)) for _ in range(8)]; return hall_(b.x)
@snd(-11)
def wheel_falls(v): b = Buf(3.0); b.add(0, whoosh(.5, 1600, 3000, 900, .5, .4, 1.0)); b.add(.1, whev(.5, [(0, 587), (.5, 311)], [(0, A), (.5, U_)], .7)); [b.add(.5 + .2 * i ** .8, modal(262 * (1 + .015 * i), GRINDM, 1.0 * .78 ** i)) for i in range(9)]; b.add(.5, thump(130, 40, .14, 1.6)); [icy(b, .5 + R(0, .5), R(1700, 3600), .5) for _ in range(9)]; bell_(b, .8, ('D5', 'A5'), .13, .7); return hall_(b.x)
@snd(-16, 2)
def wheel_drinks(v): b = Buf(2.0); b.add(0, hiss(.8, .9, .2)); [b.add(.16 + .2 * i, bubble((300, 330)[v] * 1.06 ** i, 1.5, .09, .8)) for i in range(7)]; b.add(.1, wat_(1.2, .4)); b.add(1.3, whev(.36, [(0, 294), (.36, 392)], [(0, A), (.36, HM)], .5)); return hall_(b.x)
def wat_(sec, a): return a * bp(noise(sec), 300, 2600) * swell(sec, .4)
@snd(-15)
def wheel_hot(v): b = Buf(1.6); b.add(0, grind(1.2, 523, 660, 1.1, .7)); b.add(.1, fire_(1.2, .6, .6)); bad(b, .3, .5); return hall_(b.x)
# =============================================================== 19-4 the scale and the drawbridge
@snd(-18, 2)
def tub_pushed(v): b = Buf(1.2); b.add(0, creak(.8, 20, 44, RUST, 1.0, .5)); b.add(0, lp(noise(.8), 300) * swell(.8, .5) * .8); b.add(.1, man(.5, [(0, (147, 139)[v]), (.5, 165)], [(0, HM), (.5, U_)]) * .35); return tow(b.x)
@snd(-12, 3)
def scale_load(v): b = Buf(2.2); b.add(0, chain(.4, 26, lambda u: 1 - u, .6, 900)); fall_(b, .62, 74, .9); plt(b, .62, (175, 196, 220)[v], 1.0); b.add(.8, creak(.7, 40, 14, RUST, .7, .3)); bell_(b, .9, (('D5',), ('D5', 'F#5'), ('D5', 'F#5', 'A5'))[v], .12, .7); return tow(b.x)
@snd(-15)
def gauge_lies(v): b = Buf(1.8); [b.add(.09 * i, modal(988 + 40 * (i % 2), GLASS, .4)) for i in range(5)]; b.add(.1, tone(1.0, curve([(0, 587), (.5, 740), (1.0, 554)], 1.0, True), (1, .3), 9, .03, .05, .4, .22)); b.add(.6, plate_soft(208, .5)); return tow(b.x)
def plate_soft(f, a): return modal(f, PLATEM, a)
@snd(-15)
def gauge_truth(v): b = Buf(1.4); b.add(0, modal(740, GLASS, .6)); b.add(0, crunch(.12, .03, 2200, 9000, 4, .7)); b.add(.1, tone(.6, curve([(0, 740), (.6, 415)], .6, True), (1, .3), 0, 0, .01, .3, .2)); bell_(b, .5, ('A5', 'D6'), .1, .5); return tow(b.x)
@snd(-10)
def bridge_down(v): b = Buf(3.8); b.add(0, chain(1.5, 18, lambda u: .5 + .5 * u, 1.2, 560)); b.add(0, creak(1.5, 10, 38, TIMBER, 1.3, .8)); b.add(.9, whoosh(.7, 900, 400, 140, .7, .9, 1.2)); fall_(b, 1.55, 54, 1.3); b.add(1.55, modal(98, TIMBER, 1.3)); b.add(1.57, crunch(.3, .07, 260, 2600, 5, 1.0)); bell_(b, 1.95, ('D5', 'F#5', 'A5', 'D6'), .13, .9); return tow(b.x, .32, 2.8)
@snd(-13)
def bridge_none(v): b = Buf(1.8); b.add(0, whoosh(.5, 1500, 600, 300, .5, .3, 1.0)); b.add(.1, man(.36, [(0, 330), (.36, 208)], [(0, A), (.36, O)]) * .4); b.add(.45, thump(100, 44, .1, 1.2)); bad(b, .6, .6); return tow(b.x)
# =============================================================== 19-5 tin plates and small isles
@snd(-17, 4)
def tin_taken(v): b = Buf(1.0); tin(b, 0, (988, 1109, 1175, 1318)[v], 1.0); tin(b, .05, (1480, 1661, 1760, 1976)[v], .4); b.add(.08, note(('A5', 'B5', 'C#6', 'D6')[v], SMALLB, .4)); return hall_(b.x, .18, 1.2)
@snd(-17, 2)
def tins_fly(v): b = Buf(1.8); b.add(0, wind_(1.5, 1.0, .4, 220, 1700)); [tin(b, .1 + R(0, 1.0), R(880, 1900), R(.25, .7)) for _ in range(12)]; return hall_(b.x)
@snd(-13)
def tins_all(v): b = Buf(3.0); [tin(b, .07 * i, 587 * 2 ** ((0, 4, 7, 12, 16, 19, 24, 19, 16, 12, 7, 12, 16, 24)[i] / 12), .6) for i in range(14)]; bell_(b, 1.0, ('D5', 'F#5', 'A5', 'D6'), .13, 1.0); return hall_(b.x)
@snd(-15, 3)
def isle_bumps(v): b = Buf(1.3); b.add(0, modal((196, 208, 185)[v], HOLLOW, 1.2)); b.add(0, thump(130, 58, .05, 1.2)); b.add(.04, creak(.6, 26, 12, ROPE, .8, .2)); b.add(.1, modal((659, 698, 622)[v], WOOD, .4)); return hall_(b.x, .18, 1.2)
# =============================================================== 19-6 wedges
@snd(-16, 2)
def wedge_set(v): b = Buf(1.1); b.add(0, modal((784, 740)[v], IRON, .7)); b.add(0, crunch(.12, .03, 700, 4600, 4, .8)); b.add(.0, thump(170, 80, .03, .8)); return tow(b.x, .2, 1.4)
@snd(-11, 3)
def wedge_crack(v): b = Buf(2.0); anv(b, 0, (587, 554, 622)[v], 1.2); fall_(b, 0, 62, .8); [b.add(.06 + .035 * i, crunch(.07, .02, 600, 5200, 5, 1.1 - .07 * i)) for i in range(10)]; b.add(.1, creak(.7, 60, 16, RUST, .8, .2)); return tow(b.x)
@snd(-15)
def belt_empty(v): b = Buf(1.4); b.add(0, rus(.3, .8)); [b.add(.06 * i, click(1.6, 1500, 7000, .4)) for i in range(4)]; b.add(.24, wom(.4, [(0, 262), (.4, 196)], [(0, HM), (.4, O)], .4)); bell_(b, .5, ('F#5', 'A5'), .11, .6); return tow(b.x)
@snd(-18, 3)
def wedge_taken(v): b = Buf(.9); b.add(0, creak(.14, 40, 90, RUST, .8, .8)); b.add(.12, modal((880, 988, 1047)[v], IRON, .7)); b.add(.2, click(2, 900, 5000, .6)); return tow(b.x, .2, 1.4)
@snd(-17)
def spoon_taps(v): b = Buf(2.0); [b.add(t, modal(392 if i % 3 else 440, STOVE, .9)) for i, t in enumerate((0, .2, .4, .8, 1.0))]; [b.add(t, click(2, 900, 5200, .5)) for t in (0, .2, .4, .8, 1.0)]; return tow(b.x)
# =============================================================== 19-7 the reins
@snd(-17, 3)
def rein_strains(v): b = Buf(1.2); b.add(0, creak(.7, 16, 40, RUST, 1.2, .6)); b.add(.1, chain(.4, 16, lambda u: 1 - u, .6, 700)); b.add(.5, modal((196, 208, 220)[v], SHEARM, .3)); return hi_(b.x, .24, 2.2)
@snd(-11, 2)
def rein_breaks(v): b = Buf(3.2); b.add(0, click(5, 500, 6000, 1.8)); b.add(0, modal((392, 370)[v], IRON, 1.3)); b.add(.02, chain(1.2, 34, lambda u: 1 - u, 1.4, 760)); b.add(.05, whoosh(.9, 700, 2200, 1500, .6, .4, 1.1)); shr(b, .1, 73.4, .8); bell_(b, .5, ('D5', 'A5', 'D6'), .13, .8); return hi_(b.x, .3, 2.8)
@snd(-14)
def floor_warns(v): b = Buf(2.2); b.add(0, creak(1.6, 8, 26, TIMBER, 1.2, .8)); shr(b, .1, 98, .5); [b.add(.3 + .26 * i, note('F5', MALLET, .4)) for i in range(3)]; return hi_(b.x, .28, 2.4)
@snd(-12, 2)
def floor_leans(v): b = Buf(3.0); b.add(0, creak(2.2, 14, 40, TIMBER, 1.5, .4)); b.add(0, lp(noise(2.4), 220) * swell(2.4, .4) * 1.4); b.add(.1, tone(1.8, curve([(0, (98, 92)[v]), (1.8, 73)], 1.8, True), (1, .6, .4), 3, .02, .3, .6, .4)); b.add(.4, chain(1.4, 12, lambda u: 1 - .4 * u, .6, 620)); return hi_(b.x, .28, 2.4)
@snd(-17)
def floor_level(v): b = Buf(1.6); b.add(0, creak(.6, 30, 12, TIMBER, .9, .2)); b.add(.6, thump(90, 44, .1, 1.1)); plt(b, .6, 175, .5); return hi_(b.x, .24, 2.2)
@snd(-14, 2)
def floor_bump(v): b = Buf(1.2); b.add(0, thump(120, 46, .09, 1.5)); b.add(0, modal((165, 156)[v], TIMBER, 1.1)); b.add(.02, chain(.3, 30, lambda u: 1 - u, .6, 900)); return hi_(b.x, .22, 2.0)
# =============================================================== 19-8 the beds
@snd(-21, 2)
def bed_stirs(v): b = Buf(1.3); b.add(0, rus(.5, .8)); b.add(.1, creak(.4, 30, 50, RUST, .5, .5)); b.add(.3, burv(.5, [(0, (165, 156)[v]), (.3, 208), (.5, 185)], [(0, HM), (.3, A), (.5, HM)], .5)); return tow(b.x)
@snd(-16, 2)
def bed_wakes(v): b = Buf(1.6); b.add(0, creak(.3, 40, 90, RUST, 1.0, .7)); b.add(.2, thump(110, 56, .05, .8)); b.add(.3, burv(.5, [(0, (208, 220)[v]), (.2, 294), (.5, 247)], [(0, E_), (.2, A), (.5, I_)], .8)); b.add(.7, fire_(.5, .7, .2)); bad(b, .5, .5); return tow(b.x)
# =============================================================== 19-9 two sisters
@snd(-18, 2, 'chalk_cut')
def chalk_cut(v): b = Buf(1.2); x = bp(noise(.75), 1700, 7000) * swell(.75, .5) * 1.0; b.add(0, x * (.7 + .3 * np.sign(np.sin(6.283 * 31 * np.arange(len(x)) / SR)))); b.add(.7, click(2, 1500, 8000, .8)); b.add(.72, note(('A5', 'G#5')[v], SMALLB, .3)); return hi_(b.x, .22, 2.0)
@snd(-11, 3)
def blade_falls(v): b = Buf(1.6); b.add(0, chain(.2, 40, lambda u: 1 - u, 1.0, 900)); b.add(0, whoosh(.34, 2800, 1400, 300, .55, .85, 1.7)); b.add(.0, tone(.3, curve([(0, (880, 932, 830)[v]), (.3, 294)], .3, True), (1, .5, .3), 0, 0, .01, .05, .3)); return hi_(b.x, .24, 2.0)
@snd(-10, 3)
def blade_stands(v): b = Buf(4.2); fall_(b, 0, 56, 1.4); shr(b, 0, (147, 156, 139)[v], 1.3); b.add(0, crunch(.3, .07, 500, 4600, 6, 1.2)); b.add(.03, modal(73.4, SHEARM, .8)); [b.add(R(.05, .5), click(2, 900, 6000, .5)) for _ in range(9)]; return hi_(b.x, .3, 3.0)
@snd(-16, 2)
def blade_lifts(v): b = Buf(2.0); b.add(0, chain(1.0, 20, lambda u: .6 + .4 * u, 1.0, 640)); b.add(0, creak(.9, 16, 44, RUST, .8, .7)); b.add(.2, tone(1.0, curve([(0, 147), (1.0, (220, 208)[v])], 1.0, True), (1, .5, .3), 4, .01, .2, .5, .24)); return hi_(b.x, .28, 2.4)
@snd(-12, 2)
def cut_twice(v): b = Buf(2.2); b.add(0, whoosh(.24, 900, 3400, 1500, .5, .6, 1.2)); shr(b, .16, (587, 622)[v], .9); b.add(.17, crunch(.14, .04, 800, 6000, 5, .9)); return hi_(b.x, .26, 2.2)
@snd(-14)
def bow_reads(v): b = Buf(2.0); [tin(b, .06 * i, (1175, 1480, 1760, 1480, 2349)[i], .8) for i in range(5)]; b.add(.1, modal(294, WOOD, .8)); bell_(b, .4, ('A5', 'D6'), .11, .7); return hi_(b.x, .24, 2.0)
@snd(-12, 2)
def rein_whips(v): b = Buf(1.8); b.add(0, chain(.3, 60, lambda u: u, 1.2, 1000)); b.add(.1, whoosh(.3, 700, 4200, 2200, .5, .8, 1.5)); b.add(.34, click(5, 900, 9000, 1.8)); b.add(.34, modal((440, 415)[v], IRON, 1.1)); b.add(.4, chain(.6, 24, lambda u: 1 - u, .6, 700)); return hi_(b.x, .24, 2.0)
@snd(-10, 2)
def blades_held(v): b = Buf(4.0); anv(b, 0, (294, 330)[v], 1.2); shr(b, 0, 73.4, 1.2); b.add(.02, creak(1.6, 40, 10, RUST, 1.3, .2)); b.add(.1, tone(2.0, curve([(0, 147), (2.0, 147)], 2.0, True), (1, .7, .5, .3), 5, .01, .1, 1.0, .3)); bell_(b, .4, (('D5', 'A5', 'D6'), ('F#5', 'A5', 'D6'))[v], .14, 1.0); return hi_(b.x, .34, 3.4)
@snd(-10, 2)
def blades_close(v): b = Buf(3.6); b.add(0, whoosh(.9, 300, 1300, 500, .8, .7, 1.6)); shr(b, .5, 73.4, 1.4); shr(b, .54, (147, 139)[v], 1.0); fall_(b, .52, 50, 1.2); bad(b, .9, .6); return hi_(b.x, .34, 3.4)
@snd(-9)
def rudder_in(v): b = Buf(5.4); b.add(0, whoosh(.5, 400, 1900, 700, .6, .8, 1.5)); fall_(b, .42, 52, 1.5); anv(b, .42, 294, 1.3); b.add(.42, modal(110, TIMBER, 1.3)); shr(b, .44, 73.4, 1.3); b.add(.6, creak(2.2, 46, 6, RUST, 1.4, .15)); b.add(1.2, tone(3.2, curve([(0, 147), (3.2, 147)], 3.2, True), (1, .6, .4, .2), 4, .006, .5, 2.0, .34)); bell_(b, 1.5, ('D5', 'F#5', 'A5', 'D6'), .2, 1.0); return hi_(b.x, .4, 4.0)
@snd(-16)
def she_stands(v): b = Buf(2.2); [b.add(.26 * i, thump(105 - 5 * i, 52, .05, .7 - .08 * i)) for i in range(4)]; b.add(.9, wom(.8, [(0, 220), (.3, 247), (.8, 165)], [(0, HM), (.3, A), (.8, HM)], .5)); b.add(1.2, note('D5', SMALLB, .4)); return hi_(b.x, .28, 2.6)
@snd(-14)
def tin_morning(v): b = Buf(5.0); b.add(0, tone(4.2, curve([(0, 147), (4.2, 147)], 4.2, True), (1, .5, .3), 4, .005, .8, 2.4, .2)); [tin(b, .3 + .2 * i, 587.3 * 2 ** ((0, 4, 7, 4, 0, 7, 12, 7, 4, 7, 12, 16, 12, 19)[i] / 12), .55) for i in range(14)]; bell_(b, 3.2, ('A5', 'D6'), .24, .7); return hi_(b.x, .36, 3.4)
# =============================================================== the attacks
@snd(-12, 2)
def foe_cutoff19(v): b = Buf(1.8); b.add(0, burv(.4, [(0, (262, 247)[v]), (.2, 311), (.4, 233)], [(0, U_), (.2, A), (.4, I_)], .5)); b.add(.1, hiss(1.2, .9, .7, 2000, 12000)); b.add(.2, tone(1.1, curve([(0, 880), (1.1, 1320)], 1.1, True), (1, .3), 0, 0, .3, .2, .14)); return tow(b.x)
@snd(-13, 2)
def foe_standback(v): b = Buf(1.9); b.add(0, burv(.7, [(0, (208, 220)[v]), (.3, 262), (.7, 196)], [(0, E_), (.3, A), (.7, I_)], .6)); b.add(.4, fire_(1.3, 1.5, .5)); b.add(.4, whoosh(1.1, 300, 1500, 700, .8, .5, 1.1)); return tow(b.x)
@snd(-12, 2)
def foe_edgeon(v): b = Buf(2.0); b.add(0, whev(.5, [(0, (494, 523)[v]), (.24, 659), (.5, 587)], [(0, E_), (.24, A), (.5, I_)], .6)); b.add(.2, grind(1.4, 330, 740, 1.1, .85)); return hall_(b.x)
@snd(-12, 2)
def foe_sparkfan(v): b = Buf(1.8); b.add(0, grind(1.2, (660, 700)[v], 880, 1.0, .5)); b.add(.1, grains(1.3, 200, lambda u: .3 + .7 * u, 2600, 11000, .003, 1.2)); b.add(.3, whoosh(.9, 600, 2600, 1200, .7, .6, 1.0)); return hall_(b.x)
@snd(-12, 2)
def foe_letmesee(v): b = Buf(1.6); b.add(0, cat(whev(.14, [(0, 523), (.14, 587)], [(0, E_), (.14, E_)], .7), .05, whev(.3, [(0, (659, 698)[v]), (.3, 494)], [(0, I_), (.3, A)], .7))); b.add(.2, creak(.7, 40, 90, WOOD, .9, .7)); b.add(.4, modal(988, BLADE, .6)); return hall_(b.x)
@snd(-10.5, 3)
def foe_fatherswing(v): b = Buf(2.0); b.add(0, wom(.34, [(0, (233, 247, 220)[v]), (.34, 311)], [(0, HM), (.34, A)], .5)); b.add(.2, whoosh(.7, 180, 900, 300, .7, .8, 1.7)); fall_(b, .86, 60, 1.1); anv(b, .86, 392, .5); return tow(b.x)
@snd(-12, 2)
def foe_driveitin(v): b = Buf(1.9); b.add(0, wom(.5, [(0, (220, 208)[v]), (.3, 294), (.5, 262)], [(0, HM), (.3, A), (.5, A)], .5)); b.add(.1, creak(1.0, 14, 40, WOOD, .7, .8)); b.add(.4, whoosh(1.0, 220, 900, 1300, .8, .9, 1.2)); return tow(b.x)
@snd(-12, 2)
def foe_offmystep(v): b = Buf(1.6); b.add(0, cat(wom(.16, [(0, 294), (.16, 330)], [(0, O), (.16, O)], .7), .04, wom(.34, [(0, (349, 330)[v]), (.34, 233)], [(0, A), (.34, E_)], .7))); b.add(.3, whoosh(.7, 400, 1500, 500, .7, .6, 1.3)); return tow(b.x)
@snd(-10, 2)
def foe_allsix(v): b = Buf(3.0); b.add(0, wom(.9, [(0, 247), (.5, (370, 392)[v]), (.9, 349)], [(0, HM), (.5, A), (.9, A)], .6)); [b.add(.2 + .24 * i, modal(587 * 1.06 ** i, IRON, .7)) for i in range(6)]; b.add(.5, whoosh(1.7, 160, 800, 1600, .8, .9, 1.5)); return tow(b.x, .3, 2.6)
@snd(-12, 2)
def foe_cleancut(v): b = Buf(1.8); b.add(0, modal((1175, 1109)[v], SHEARM, .4)); b.add(.0, creak(.3, 60, 120, BLADE, .4, .7)); b.add(.1, wom(.3, [(0, 196), (.3, 233)], [(0, HM), (.3, A)], .35)); b.add(.3, tone(.9, curve([(0, 587), (.9, 1175)], .9, True), (1, .3), 0, 0, .4, .1, .12)); return hi_(b.x, .24, 2.0)
@snd(-11, 2)
def foe_cutonce(v): b = Buf(2.2); b.add(0, wom(.4, [(0, 185), (.4, (165, 156)[v])], [(0, U_), (.4, A)], .35)); b.add(.1, chain(1.2, 16, lambda u: .3 + .7 * u, .9, 560)); b.add(.4, tone(1.3, curve([(0, 294), (1.3, 587)], 1.3, True), (1, .5, .3), 3, .01, .6, .2, .2)); return hi_(b.x, .28, 2.4)
@snd(-12, 2)
def foe_letgo19(v): b = Buf(2.0); b.add(0, wom(.6, [(0, (220, 233)[v]), (.3, 262), (.6, 175)], [(0, E_), (.3, E_), (.6, O)], .45)); b.add(.2, chain(1.0, 22, lambda u: u, 1.0, 860)); b.add(.4, creak(.8, 20, 60, RUST, .9, .8)); return hi_(b.x, .26, 2.2)
@snd(-11)
def foe_floorleans(v): b = Buf(2.8); b.add(0, creak(2.0, 8, 30, TIMBER, 1.5, .8)); shr(b, .1, 98, .8); b.add(.2, lp(noise(2.0), 200) * swell(2.0, .8) * 1.4); return hi_(b.x, .3, 2.8)
@snd(-12, 2)
def foe_fourteen19(v): b = Buf(1.9); [tin(b, .09 * i, (988, 1047)[v] * 1.05 ** i, .4 + .05 * i) for i in range(12)]; b.add(.5, whoosh(.9, 500, 2200, 900, .7, .8, 1.0)); b.add(0, wom(.4, [(0, 208), (.4, 247)], [(0, HM), (.4, A)], .35)); return hi_(b.x, .24, 2.0)
@snd(-9.5, 2)
def foe_theyclose(v): b = Buf(3.4); shr(b, 0, 73.4, 1.4); b.add(0, tone(2.4, curve([(0, 73.4), (2.4, (110, 104)[v])], 2.4, True), (1, .8, .6, .4, .3), 3, .01, .9, .4, .5)); b.add(.1, creak(2.2, 10, 50, RUST, 1.3, .9)); b.add(.6, whoosh(1.6, 260, 1400, 2200, .8, .95, 1.4)); return hi_(b.x, .36, 3.2)
# =============================================================== voices
def voice(nm, call_, hurt, end, db=-20): S19['v_' + nm] = ('ch19', 2, db, call_); S19['v_%s_hurt' % nm] = ('ch19', 2, db, hurt); S19['v_%s_end' % nm] = ('ch19', 1, db, end)
voice('burner', lambda v: on(tow(with_(cat(burv(.2, [(0, 208 + 12 * v), (.2, 247)], [(0, E_), (.2, HM)]), .08, burv(.34, [(0, 262 + 10 * v), (.34, 185)], [(0, O), (.34, I_)])), lambda b: b.add(0, hiss(.5, .2, .3))))),
      lambda v: on(tow(with_(burv(.28, [(0, 330 + 20 * v), (.28, 208)], [(0, A), (.28, U_)]), lambda b: b.add(0, modal(494, STOVE, .4))))),
      lambda v: on(tow(with_(burv(1.0, [(0, 262), (.4, 233), (1.0, 139)], [(0, A), (.4, O), (1.0, HM)]), lambda b: (b.add(.7, modal(392, STOVE, .7)), b.add(.86, modal(440, STOVE, .3)))))), -20)
voice('thin_wheel', lambda v: on(hall_(with_(cat(whev(.12, [(0, 494 + 20 * v), (.12, 554)], [(0, I_), (.12, E_)]), .05, whev(.24, [(0, 587 + 20 * v), (.24, 494)], [(0, A), (.24, E_)])), lambda b: b.add(0, grind(.5, 392, 440, .3))))),
      lambda v: on(hall_(with_(whev(.3, [(0, 698 + 30 * v), (.3, 440)], [(0, A), (.3, U_)]), lambda b: b.add(0, modal(311, GRINDM, .6))))),
      lambda v: on(hall_(with_(whev(1.4, [(0, 587), (.5, 659), (1.4, 294)], [(0, O), (.5, I_), (1.4, HM)]), lambda b: [b.add(.7 + .1 * i ** .8, modal(880, CHINA, .5 * .8 ** i)) for i in range(9)]))), -18)
voice('reidun_stithe', lambda v: on(tow(wom(.5, [(0, 220 + 12 * v), (.2, 294), (.5, 247)], [(0, HM), (.2, A), (.5, E_)]))),
      lambda v: on(tow(with_(wom(.3, [(0, 330 + 16 * v), (.3, 220)], [(0, A), (.3, U_)]), lambda b: b.add(0, thump(120, 60, .04, .5))))),
      lambda v: on(tow(with_(wom(1.3, [(0, 262), (.5, 247), (1.3, 165)], [(0, A), (.5, O), (1.3, HM)]), lambda b: (b.add(.9, modal(294, WOOD, .8)), b.add(1.0, thump(110, 50, .06, .7)))))), -18)
voice('isaura_great_shears', lambda v: on(hi_(wom(.6, [(0, 185 + 10 * v), (.3, 220), (.6, 196)], [(0, HM), (.3, A), (.6, O)]), .26, 2.2)),
      lambda v: on(hi_(wom(.32, [(0, 277 + 14 * v), (.32, 185)], [(0, A), (.32, HM)]), .24, 2.0)),
      lambda v: on(hi_(with_(wom(1.6, [(0, 208), (.6, 220), (1.6, 147)], [(0, A), (.6, A), (1.6, HM)]), lambda b: b.add(.8, tone(1.6, curve([(0, 147), (1.6, 147)], 1.6, True), (1, .4), 4, .01, .4, .9, .2))), .34, 3.0)), -18)
# =============================================================== back from older chapters
def back(src, *names):
    for n in names: S19[n] = ('ch19',) + src[n][1:]
back(c18.S18, *[n for n in c18.S18 if n.startswith(('v_committen', 'v_hobmother', 'v_clockstamp', 'v_fibgauge', 'vote_', 'oven_')) or n in ('foe_favour', 'foe_nicewarm', 'foe_youfreeze', 'foe_mykitchen', 'foe_clockedin', 'foe_lateagain', 'foe_hotair17', 'foe_goodnews', 'good_news', 'bars_true', 'works_whistle', 'mat_glass', 'clock_whistle')])
back(c17.S17, *[n for n in c17.S17 if n.startswith(('v_tiptub', 'v_eavesdrop', 'tub_', 'ear_')) or n in ('foe_order16', 'foe_remark', 'foe_mindback', 'foe_fullload', 'foe_rollsover', 'foe_stopover', 'foe_listenin')])
back(c16.S16, *[n for n in c16.S16 if n.startswith(('v_eavesdrop', 'ear_', 'whisper'))])
S2 = S19
HARD2 = tuple(n for n in S19 if n.startswith('foe_') and n not in ('foe_goodnews',)) + ('ice_lands19', 'plate_drops', 'thin_wall', 'wheel_falls', 'scale_load', 'bridge_down', 'wedge_crack', 'rein_breaks', 'floor_bump', 'blade_falls', 'blade_stands', 'cut_twice', 'rein_whips', 'blades_held', 'blades_close', 'rudder_in')
