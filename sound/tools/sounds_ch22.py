"""Sounds of chapter 22 "The Old Helm" (file ch22). Same format as sounds_ch21.py: S22[name] = (file, variants, loudness dB, function(variant)). build_ch22.py calculates them.
A green ruin in which one man hums. Four materials carry the chapter: moss (mss, pom: soft, wet, it swallows everything), old brass with a needle in it (brs, ndl), wood that hands have held for three hundred years (wdn) and one very big gear (gtt).
THE TUNE: "Left hand, right hand, warm the wood" (A4 D5 C5 A4 B4 G4 A4). The First Mate hums it (humm), at the end Isaura hums it (isa_steers). The music of the chapter uses the same seven notes.
Good news are D F A steps on the small bell with the sixth of the tune (the music is in D, dorian), bad news is F5 E5, as everywhere. mate_watch strikes eight bells: that is how a watch ends on a ship.
The last block copies sounds of older chapters, because a chapter loads only its own file."""
import sounds_ch14 as c14, sounds_ch16 as c16, sounds_ch17 as c17, sounds_ch18 as c18, sounds_ch19 as c19, sounds_ch20 as c20, sounds_ch21 as c21
from sounds_ch21 import *
from sounds_ch14 import CHINA, STOVE
from dsp import *
S22 = {}
def snd(db, n=1, name=None):
    def d(f): S22[name or f.__name__] = ('ch22', n, db, f); return f
    return d
PAD = [(1, 1, .05), (1.6, .5, .03), (2.7, .2, .02)]                                                                  # a thick cushion, knocked on
CASEB = [(1, 1, .42), (2.32, .6, .3), (4.25, .34, .18), (6.63, .16, .09)]                                            # the brass case of a compass
NEED = [(1, 1, 1.2), (2.01, .4, .8), (3.02, .25, .5), (5.4, .12, .26)]                                               # a long needle that shakes
HELMW = [(1, 1, .34), (1.58, .6, .22), (2.41, .36, .14), (3.9, .18, .07)]                                            # the wood of the great wheel
TOOTH = [(1, 1, .6), (1.47, .8, .44), (2.09, .6, .34), (2.93, .4, .22), (4.4, .2, .12)]                              # one tooth of the long gear
def rui(x, a=.15, s=.9): return room(x, a, s, 2700, .012)                                                            # a stone room full of moss
def woo(x, a=.16, s=.7): return room(x, a, s, 3700, .01)                                                             # a wooden room
def top(x, a=.24, s=1.9): return room(x, a, s, 3600, .04)                                                            # the open deck at the top
def mss(sec, a=1.0, k=.3): return a * (lp(noise(sec), 900) * swell(sec, k) * 1.4 + .3 * rustle(sec, 480, 2600, 9, .8, k))
def hsh(sec, a=1.0, k=.35, lo=2100, hi=7200): return a * bp(noise(sec), lo, hi) * swell(sec, k)                      # "shh"
def pom(b, t, a=1.0, f=90): b.add(t, thump(f * 1.4, f * .55, .09, 1.3 * a)); b.add(t, lp(noise(.24), 520) * dec(.24, .06) * 1.3 * a); b.add(t, modal(f * 2.4, PAD, .5 * a))
def brs(b, t, f=1180, a=1.0): b.add(t, modal(f, CASEB, a)); b.add(t, click(1.2, 2500, 9000, .3 * a))
def ndl(b, t, f=1480, a=1.0): b.add(t, modal(f, NEED, a, .002)); b.add(t, click(1, 3000, 11000, .4 * a))
def wdn(b, t, f=150, a=1.0): b.add(t, modal(f, HELMW, 1.1 * a)); b.add(t, thump(f * .8, f * .36, .05, .9 * a)); b.add(t, click(2.4, 700, 4600, .4 * a))
def gtt(b, t, f=96, a=1.0): b.add(t, modal(f, TOOTH, 1.1 * a)); b.add(t, thump(f, f * .4, .09, 1.2 * a)); b.add(t, crunch(.14, .03, 260, 2800, 5, .6 * a)); b.add(t, click(4, 500, 5200, .5 * a))
def mtv(sec, p, F, a=1.0): x = throat(sec, p, F, .045, .4, 11, .3, slope=1.0); return a * (hollow(x, (120, 300, 660), .64) + .12 * creak(sec, 10, 22, TIMBER, 1, .5))   # a man who has turned to wood
def pasv(sec, p, F, a=1.0): return a * 1.8 * wool_(throat(sec, p, F, .03, .32, 0, .3, slope=.9), 980)                # a very polite man under a lot of moss
def ironv(sec, p, F, a=1.0): x = throat(sec, p, F, .05, .3, 26, .4, slope=1.0); return a * (hollow(x, (150, 410, 830), .74) + .2 * creak(sec, 16, 9, RAIL, 1, .4))        # rudder gear that groans
LINE = [('A4', 2), ('D5', 1), ('C5', 2), ('A4', 1), ('B4', 2), ('G4', 1), ('A4', 3)]                                 # left hand, right hand, warm the wood
def humm(L, beat, oct_, voice_, a=1.0, slow=0.):
    p, t = [], 0.
    for i, (n, d) in enumerate(L): f = hz(n) * oct_; s = d * beat * (1 + slow * i); p += [(t + (.03 if i else 0), f), (t + s - .02, f)]; t += s
    return a * voice_(t + .12, p + [(t + .12, p[-1][1] * .985)], [(0, HM), (t + .12, HM)])
# =============================================================== the three of the Old Helm
@snd(-17)
def hush_on(v): b = Buf(1.4); b.add(0, whoosh(.9, 2800, 700, 150, .7, .2, 1.2)); b.add(.1, mss(1.1, 1.0, .3)); b.add(.05, hsh(.7, .5, .3)); pom(b, .2, .7, 60); return rui(b.x)
@snd(-18)
def hush_off(v): b = Buf(1.4); b.add(0, whoosh(.8, 200, 1100, 3400, .7, .8, 1.1)); b.add(0, mss(.5, .7, .2)); bell_(b, .45, ('D5', 'A5'), .1, .45); return rui(b.x)
@snd(-20, 3)
def moss_sinks(v): b = Buf(.6); pom(b, 0, .9, (84, 92, 76)[v]); b.add(0, mss(.4, .8, .1)); b.add(.03, hsh(.16, .2, .3, 1200, 4200)); return rui(b.x)
@snd(-16, 2)
def moss_lies(v): b = Buf(1.6); b.add(0, hsh(.5, .4, .4, 900, 4200)); pom(b, .22, 1.4, (62, 58)[v]); b.add(.2, mss(1.0, 1.3, .1)); b.add(.45, throat(.8, [(0, 147), (.8, 98)], [(0, HM), (.8, HM)], .03, .7, 0, .3, slope=1.1) * .5); return rui(b.x)
@snd(-15)
def moss_lets(v): b = Buf(1.6); b.add(0, grs(.7, .8, 20, .2, 600, 4200)); b.add(.05, mss(.8, 1.0, .2)); [pom(b, .12 + .12 * i, .5, 100 + 20 * i) for i in range(4)]; bell_(b, .4, ('D5', 'A5', 'D6'), .1, .7); return rui(b.x)
@snd(-13, 2)
def needle_back(v): b = Buf(1.6); ndl(b, 0, (1480, 1568)[v], .8); b.add(.02, whoosh(.4, 1200, 3600, 1500, .5, .6, 1.0)); brs(b, .34, 880, 1.0); b.add(.36, creak(.3, 60, 30, WIREM, .6, .3)); bell_(b, .4, ('A5', 'D6'), .09, .7); return rui(b.x)
@snd(-17, 2)
def port_turns(v): b = Buf(1.5); b.add(0, creak(1.0, 8, (18, 16)[v], RAIL, 1.2, .6)); [b.add(.12 * i, modal(R(300, 360), STOVE, .4)) for i in range(8)]; b.add(.1, ironv(.8, [(0, 98), (.8, 82)], [(0, U_), (.8, HM)], .4)); return rui(b.x)
# =============================================================== 22-1 three stones, 22-2 the great needle
@snd(-20, 3)
def stone_rubs(v): b = Buf(.8); [b.add(.22 * i, bp(noise(.22), 480, 3000) * swell(.22, .5) * (.9, .7)[i % 2]) for i in range(3)]; b.add(.05, mss(.6, .7, .4)); b.add(.4, creak(.2, 90, (140, 120, 160)[v], WOOD, .3, .5)); return rui(b.x)
@snd(-12.5)
def stone_hums(v): b = Buf(2.6); b.add(0, modal(147, STONE, 1.0)); b.add(.02, tone(2.3, 147, (1, .6, .4, .2), 4, .005, .12, 1.4, .45)); b.add(.1, tone(2.1, 220, (1, .4, .2), 4, .005, .3, 1.3, .25)); b.add(.0, mss(.5, .8, .1)); bell_(b, .3, ('D5', 'A5', 'D6'), .13, .8); return rui(b.x, .24, 1.8)
@snd(-10.5)
def green_door(v): b = Buf(4.6); b.add(0, lp(noise(3.0), 190) * swell(3.0, .5) * 2.4); b.add(.1, creak(2.2, 7, 24, TIMBER, 1.3, .7)); b.add(.3, crunch(1.6, .5, 160, 1500, 4, .8)); [b.add(.1 + .22 * i, tone(3.4 - .2 * i, f, (1, .5, .3, .15), 4, .005, .4, 1.6, .3)) for i, f in enumerate((147, 220, 294))]; bell_(b, 1.5, ('D5', 'F5', 'A5', 'B5', 'D6'), .15, .9); pom(b, 2.5, 1.0, 70); [b.add(2.7 + .24 * i, note(n, GLASS, .3)) for i, n in enumerate(('A5', 'D6', 'E6'))]; return top(b.x, .3, 2.4)
@snd(-14)
def bigneedle_go(v): b = Buf(2.2); b.add(0, creak(1.4, 5, 20, RAIL, 1.3, .8)); b.add(.1, lp(noise(1.8), 240) * swell(1.8, .7) * 1.6); b.add(.2, modal(98, IRON, .9)); b.add(.6, tone(1.4, curve([(0, 73), (1.4, 98)], 1.4, True), (1, .6, .3), 3, .01, .3, .6, .4)); return rui(b.x, .24, 1.6)
@snd(-14)
def bigneedle_shakes(v): b = Buf(1.8); [ndl(b, .075 * i, 392 * (1 + .012 * (-1) ** i), .32 + .02 * i) for i in range(18)]; b.add(0, creak(1.4, 40, 60, RAIL, .8, .7)); bad(b, .5, .4); return rui(b.x, .22, 1.5)
@snd(-12, 2)
def bigneedle_hits(v): b = Buf(1.4); b.add(0, whoosh(.5, 260, 1100, 420, .7, .4, 1.4)); b.add(.12, modal(147, IRON, .8)); b.add(.14, thump(110, 48, .08, 1.3)); b.add(.16, man(.34, [(0, (311, 277)[v]), (.34, 175)], [(0, U_), (.34, HM)]) * .6); [b.add(.3 + .11 * i, thump(R(110, 160), 60, .04, .6)) for i in range(4)]; bad(b, .4, .5); return rui(b.x)
@snd(-15, 2)
def bigneedle_sweeps(v): b = Buf(1.2); b.add(0, whoosh(.5, 300, 1300, 500, .6, .4, 1.2)); b.add(.1, modal((330, 294)[v], STAFF, .8)); [b.add(.16 + .08 * i, modal(R(600, 1500), STOVE, R(.3, .6))) for i in range(4)]; bell_(b, .3, ('A5',), .1, .3); return rui(b.x)
# =============================================================== 22-3 Old Contrary
@snd(-15, 2)
def corner_points(v): b = Buf(1.0); [brs(b, .07 * i, (1320, 1397)[v] + 90 * i, .5) for i in range(3)]; b.add(.2, creak(.4, 60, 90, WIREM, .7, .5)); b.add(.24, note('A5', GLASS, .5)); b.add(.38, note('D#6', GLASS, .5)); return woo(b.x)
@snd(-12)
def corner_safe(v): b = Buf(1.7); brs(b, 0, 988, .8); b.add(.03, thump(130, 60, .06, .9)); bell_(b, .1, ('D5', 'F5', 'A5', 'D6'), .1, .95); [b.add(.7 + .09 * i, modal(2300, GLASS, .24)) for i in range(4)]; return woo(b.x)
@snd(-14)
def corner_lost(v): b = Buf(1.7); f = curve([(0, 1480), (.5, 988), (.9, 660), (1.3, 440)], 1.3, True); b.add(0, tone(1.3, f, (1, .2, .1), 11, .04, .02, .5, .5)); [b.add(.1 * i, whoosh(.2, 600, 1500, 600, .5, .5, .5)) for i in range(7)]; bad(b, .7, .6); return woo(b.x)
@snd(-10.5)
def true_north(v): b = Buf(5.0); b.add(0, creak(.7, 26, 6, WIREM, .7, .2)); ndl(b, .7, 880, 1.0); b.add(.7, modal(880, [(1, 1, 3.4), (2.01, .3, 1.8), (.5, .4, 2.6)], .8)); b.add(.9, tone(3.6, 294, (1, .3, .15), 3, .004, 1.0, 1.8, .26)); b.add(1.1, tone(3.4, 440, (1, .25), 3, .004, 1.1, 1.8, .2)); bell_(b, 1.4, ('D6', 'A5', 'D6'), .3, .5); return top(b.x, .3, 2.6)
# =============================================================== 22-4 the school of steering
@snd(-16, 2)
def smallwheel_turns(v): b = Buf(1.2); [b.add(.055 * i, modal((760, 820)[v] - 12 * i, WOOD, .5 + .03 * i)) for i in range(9)]; b.add(.1, creak(.6, 12, 30, TIMBER, 1.0, .5)); wdn(b, .56, 190, .7); return woo(b.x)
@snd(-14, 2)
def ball_stops(v): b = Buf(1.4); b.add(0, modal((165, 156)[v], STONE, 1.0)); wdn(b, 0, 130, 1.0); b.add(.1, lp(noise(1.0), 300) * swell(1.0, .2) * 1.0); [b.add(.2 + .13 * i, thump(90, 60, .03, .5 - .07 * i)) for i in range(5)]; bad(b, .3, .35); return woo(b.x)
@snd(-12.5)
def ball_over(v): b = Buf(1.5); wdn(b, 0, 150, 1.1); b.add(.0, modal(196, STONE, .8)); wdn(b, .16, 120, 1.0); b.add(.1, lp(noise(.9), 340) * swell(.9, .4) * 1.4); bell_(b, .24, ('D5', 'A5', 'D6'), .09, .8); return woo(b.x)
@snd(-16, 2)
def ball_bump(v): b = Buf(.8); wdn(b, 0, (120, 110)[v], 1.2); b.add(0, modal(175, STONE, .9)); return woo(b.x)
@snd(-12, 3)
def ball_rolls(v): b = Buf(1.2); b.add(0, lp(noise(.9), 380) * swell(.9, .3) * 2.0); [b.add(.06 * i, thump(R(70, 100), 44, .05, .8)) for i in range(7)]; b.add(.04, crunch(.4, .1, 260, 2400, 5, 1.0)); b.add(.06, modal((210, 190, 230)[v], STONE, .7)); return woo(b.x)
@snd(-10)
def ball_in(v): b = Buf(3.2); b.add(0, lp(noise(.7), 340) * swell(.7, .8) * 1.5); wdn(b, .6, 82, 1.6); b.add(.6, modal(110, STONE, 1.2)); b.add(.62, thump(64, 32, .2, 1.4)); b.add(.7, tone(2.0, 147, (1, .5, .25), 4, .005, .1, 1.3, .3)); bell_(b, .9, ('D5', 'F5', 'A5', 'B5', 'D6'), .12, 1.0); return woo(b.x, .22, 1.5)
# =============================================================== 22-5 the long gear
@snd(-11)
def gear_starts(v): b = Buf(3.4); b.add(0, lp(noise(3.0), 170) * swell(3.0, .8) * 2.6); b.add(.1, creak(2.2, 4, 14, RAIL, 1.5, .8)); [gtt(b, .7 + (0, .74, 1.36, 1.9)[i], (62, 66, 70, 74)[i], .6 + .12 * i) for i in range(4)]; return top(b.x, .34, 2.2)
@snd(-10.5, 2)
def gear_sticks(v): b = Buf(2.2); gtt(b, 0, 82, 1.2); b.add(.02, crunch(.6, .2, 200, 2600, 6, 1.3)); b.add(.05, creak(.8, 90, (24, 30)[v], RAIL, 1.4, .1)); b.add(.3, modal(70, IRON, .9)); b.add(.5, lp(noise(.9), 200) * dec(.9, .24) * 1.4); bell_(b, .5, ('D5', 'A5'), .1, .6); return top(b.x, .3, 2.0)
@snd(-14, 2)
def gear_goes(v): b = Buf(1.8); b.add(0, creak(.7, 6, 20, RAIL, 1.2, .8)); [gtt(b, .5 + .4 * i, (66, 72)[v] + 5 * i, .7 + .15 * i) for i in range(3)]; b.add(.3, lp(noise(1.3), 190) * swell(1.3, .7) * 1.8); return top(b.x, .3, 2.0)
@snd(-11)
def gear_bites(v): b = Buf(1.9); gtt(b, 0, 74, 1.3); gtt(b, .16, 88, 1.0); b.add(.05, crunch(.4, .12, 240, 2600, 6, 1.1)); b.add(.1, man(.5, [(0, 349), (.5, 196)], [(0, A), (.5, U_)]) * .7); b.add(.3, whoosh(.5, 400, 900, 300, .6, .4, 1.0)); [b.add(.5 + .12 * i, thump(130, 60, .04, .7)) for i in range(4)]; bad(b, .5, .6); return top(b.x, .26, 1.7)
@snd(-13)
def hatch_opens(v): b = Buf(2.0); iron_(b, 0, 190, 1.1); b.add(.06, creak(.8, 22, 46, RAIL, 1.0, .6)); b.add(.2, steam_(.8, .4, .3)); iron_(b, .86, 140, .9); bell_(b, .4, ('D5', 'A5', 'D6'), .12, .8); return top(b.x, .24, 1.6)
# =============================================================== 22-6 the First Passenger
@snd(-12, 2)
def pass_asks(v):   # a small cough, and then: are we there yet?
    b = Buf(2.6); b.add(0, pasv(.1, [(0, 165), (.1, 131)], [(0, A), (.1, HM)], .6)); b.add(.14, pasv(.12, [(0, 165), (.12, 123)], [(0, A), (.12, HM)], .7))
    b.add(.5, pasv(1.3, [(0, (147, 139)[v]), (.2, 165), (.45, 147), (.75, 175), (1.3, 262)], [(0, A), (.22, I_), (.48, E_), (.8, E_), (1.3, E_)], 1.0)); b.add(.8, mss(1.0, .5, .5)); [b.add(.5 + .5 * i, modal(1175, DIALM, .3)) for i in range(4)]; return rui(b.x, .2, 1.3)
@snd(-12, 2)
def pass_nods(v): b = Buf(1.9); b.add(0, pasv(.6, [(0, 196), (.2, (262, 277)[v]), (.6, 196)], [(0, A), (.2, A), (.6, HM)], .9)); b.add(.1, mss(.6, .6, .3)); bell_(b, .3, ('D5', 'F5', 'A5'), .13, .85); return rui(b.x, .18, 1.2)
@snd(-15, 2)
def pass_sighs(v): b = Buf(1.8); b.add(0, pasv(1.2, [(0, (208, 196)[v]), (1.2, 117)], [(0, A), (1.2, HM)], .9)); b.add(.1, hsh(.9, .24, .3, 700, 3600)); bad(b, .7, .4); return rui(b.x, .18, 1.2)
@snd(-13, 2)
def pass_walks(v): b = Buf(1.8); [pom(b, .15 * i, .6 + .05 * i, (96, 88)[v]) for i in range(9)]; b.add(0, mss(1.5, .9, .6)); [b.add(.1 + .3 * i, creak(.14, 40, 60, ROPE, .5, .5)) for i in range(5)]; b.add(.0, pasv(.5, [(0, 175), (.5, 220)], [(0, E_), (.5, I_)], .5)); return rui(b.x)
@snd(-10.5, 2)
def pass_sits(v): b = Buf(2.0); pom(b, 0, 1.8, (54, 50)[v]); b.add(0, thump(80, 32, .26, 1.6)); b.add(.02, creak(.9, 30, 7, TIMBER, 1.3, .1)); b.add(.0, mss(1.2, 1.6, .08)); b.add(.4, pasv(.7, [(0, 175), (.7, 110)], [(0, A), (.7, HM)], .7)); return rui(b.x, .22, 1.4)
@snd(-19, 2)
def pass_moss(v): b = Buf(.9); pom(b, 0, 1.0, (100, 112)[v]); wat(b, .02, .3, .3); b.add(.02, mss(.5, .9, .1)); return rui(b.x)
@snd(-12)
def pass_waits(v): b = Buf(3.4); pom(b, 0, .8, 70); b.add(.02, creak(.7, 18, 8, TIMBER, .8, .2)); b.add(.5, humm(LINE[:4], .26, .5, pasv, .8)); bell_(b, .8, ('A5', 'D6'), .5, .4); [b.add(.3 + .6 * i, modal(1175, DIALM, .24)) for i in range(5)]; return rui(b.x, .22, 1.5)
# =============================================================== 22-7 the toast
@snd(-14, 2)
def cup_takes(v): b = Buf(1.1); b.add(0, modal((1568, 1661)[v], CHINA, 1.0)); b.add(.05, modal(2349, CHINA, .5)); drops(b, .05, 3, .25, .5); bell_(b, .14, ('A5', 'D6'), .09, .5); return rui(b.x)
@snd(-13, 2)
def cup_spills(v): b = Buf(1.3); b.add(0, modal((1175, 1109)[v], CHINA, .9)); b.add(.07, modal(1480, CHINA, .5)); wat(b, .05, .9, .7); drops(b, .2, 5, .5, .7); bad(b, .3, .6); return rui(b.x)
@snd(-15, 2)
def cup_fills(v): b = Buf(1.5); [b.add(.06 * i, bubble(420 + 55 * i, 1.3, .05, .7)) for i in range(14)]; b.add(0, rain_(1.0, .4, .3)); b.add(.86, modal((1760, 1865)[v], CHINA, .8)); bell_(b, .9, ('D6',), .1, .4); return rui(b.x)
@snd(-13, 3)
def cup_sets(v): b = Buf(1.2); b.add(0, modal((1319, 1397, 1568)[v], CHINA, 1.0)); b.add(0, modal(330, STONE, .7)); b.add(0, thump(180, 80, .03, .6)); bell_(b, .12, (('D5', 'A5'), ('F5', 'B5'), ('A5', 'D6'))[v], .1, .7); return rui(b.x)
@snd(-9.5)
def toast_spring(v):
    b = Buf(5.6); [b.add((0, .08, .19, .3, .44)[i], modal((1319, 1568, 1760, 1976, 2349)[i], CHINA, .9)) for i in range(5)]; F = [(0, U_), (.3, U_), (.34, I_), (.9, I_)]
    for i, f in enumerate((131, 165, 196)): b.add(.7 + .02 * i, man(.9, [(0, f), (.3, f), (.36, f * 1.335), (.9, f * 1.26)], F) * .4)
    b.add(.72, girl(.9, [(0, 330), (.3, 330), (.36, 440), (.9, 415)], F) * .5); bell_(b, 1.5, ('D5', 'F5', 'A5', 'B5', 'D6', 'A5', 'D6'), .15, 1.0); [b.add(1.5 + .16 * i, tone(3.4 - .2 * i, f, (1, .4, .2), 3, .005, .6, 1.8, .2)) for i, f in enumerate((147, 220, 294, 349))]; b.add(1.2, rain_(3.4, .5, .4)); return top(b.x, .3, 2.4)
# =============================================================== 22-8 Isaura calls
@snd(-10, 2)
def isa_port(v): b = Buf(1.6); b.add(0, girl(.62, [(0, (440, 466)[v]), (.16, 523), (.62, 392)], [(0, O), (.4, O), (.62, HM)], 1.0)); b.add(.02, .4 * bp(noise(.5), 900, 4200) * swell(.5, .2) * .2); b.add(.0, note('D5', BELL, .5)); return top(b.x, .24, 1.6)
@snd(-10, 2)
def isa_star(v): b = Buf(1.8); b.add(0, girl(.34, [(0, (440, 466)[v]), (.34, 523)], [(0, A), (.34, A)], 1.0)); b.add(.38, girl(.56, [(0, 587), (.2, 587), (.56, 440)], [(0, O), (.36, O), (.56, HM)], 1.0)); b.add(0, note('A5', BELL, .5)); return top(b.x, .24, 1.6)
@snd(-13, 2)
def isa_hit(v): b = Buf(1.1); b.add(0, thump(150, 60, .06, 1.1)); b.add(.02, girl(.4, [(0, (587, 554)[v]), (.4, 330)], [(0, A), (.4, U_)], .8)); b.add(.0, rus(.4, .6)); bad(b, .3, .6); return top(b.x, .18, 1.2)
@snd(-12.5, 2)
def helm_quarter(v): b = Buf(2.0); b.add(0, creak(.9, 9, 40, RAIL, 1.2, .7)); b.add(.2, crunch(.5, .16, 300, 3000, 5, .7)); wdn(b, .7, 110, 1.0); b.add(.7, modal((147, 165)[v], IRON, .7)); bell_(b, .8, ('D5', 'A5'), .12, .8); return top(b.x, .22, 1.6)
@snd(-9.5)
def helm_awake(v):
    b = Buf(6.0); b.add(0, creak(2.0, 5, 34, TIMBER, 1.4, .8)); b.add(.2, lp(noise(2.6), 200) * swell(2.6, .6) * 2.0); [wdn(b, .5 + .26 * i, 98 + 8 * i, .8) for i in range(6)]; [b.add(1.3 + .2 * i, tone(4.2 - .3 * i, f, (1, .5, .3, .15), 4, .005, .7, 2.0, .24)) for i, f in enumerate((73, 147, 220, 294, 440))]
    [b.add(1.6 + .28 * i, note(n, GLASS, .5)) for i, n in enumerate(('D5', 'A5', 'B5', 'D6', 'F6', 'A6'))]; b.add(1.9, note('D4', BELL, 1.0)); bell_(b, 2.4, ('D5', 'F5', 'A5', 'D6'), .16, 1.0); return top(b.x, .34, 2.8)
# =============================================================== 22-9 the First Mate
@snd(-12, 2)
def mate_steers(v): b = Buf(1.9); b.add(0, creak(1.4, 6, (22, 26)[v], TIMBER, 1.4, .7)); [wdn(b, .16 * i, 170 + 6 * i, .6) for i in range(8)]; b.add(.1, mtv(.7, [(0, 82), (.7, 110)], [(0, HM), (.7, A)], .6)); return top(b.x)
@snd(-10)
def mate_pulls(v): b = Buf(2.8); b.add(0, creak(1.3, 8, 70, TIMBER, 1.6, .9)); b.add(.1, mtv(1.2, [(0, 73), (.9, 123), (1.2, 131)], [(0, HM), (.9, A), (1.2, A)], .9)); b.add(1.2, crunch(.5, .12, 300, 4200, 6, 1.6)); wdn(b, 1.2, 90, 1.6); b.add(1.22, thump(70, 32, .22, 1.6)); [b.add(1.3 + R(0, .6), modal(R(500, 1400), WOOD, R(.3, .6))) for _ in range(9)]; b.add(1.4, whoosh(.9, 900, 500, 180, .7, .2, .9)); return top(b.x, .3, 2.2)
@snd(-11)
def mate_asks(v): b = Buf(2.4); b.add(0, mtv(1.5, [(0, 98), (.25, 110), (.5, 104), (.8, 117), (1.1, 147), (1.5, 131)], [(0, A), (.26, U_), (.5, E_), (.8, A), (1.1, E_), (1.5, I_)], 1.0)); [wdn(b, .0 + 1.6 * i, 160, .7) for i in range(1)]; b.add(1.55, thump(120, 60, .05, .8)); return top(b.x, .26, 1.9)
@snd(-10.5)
def mate_salutes(v): b = Buf(2.2); wdn(b, 0, 210, 1.1); wdn(b, .05, 160, .9); b.add(.2, mtv(.7, [(0, 131), (.2, 147), (.7, 110)], [(0, A), (.3, I_), (.7, I_)], .9)); b.add(.1, rus(.3, .6)); bell_(b, .4, ('D5', 'F5', 'A5', 'D6'), .11, .95); return top(b.x, .24, 1.7)
@snd(-12)
def mate_wrong(v): b = Buf(1.8); b.add(0, mtv(.36, [(0, 131), (.36, 123)], [(0, O), (.36, U_)], .9)); b.add(.42, mtv(.6, [(0, 110), (.6, 78)], [(0, O), (.6, HM)], .9)); wdn(b, .4, 100, 1.0); bad(b, .7, .7); return top(b.x)
@snd(-17)
def mate_writes(v): b = Buf(2.6); [b.add(t, chk(d, .7) * .8) for t, d in ((.1, .24), (.42, .34), (.86, .16), (1.1, .42), (1.62, .3))]; b.add(0, rustle(.4, 1500, 7000, 12, .8, .3)); b.add(2.0, modal(1500, WOOD, .6)); b.add(.2, humm(LINE[:3], .3, .5, mtv, .22)); return top(b.x, .16, 1.2)
@snd(-11.5)
def mate_throws(v): b = Buf(1.6); b.add(0, mtv(.6, [(0, 98), (.4, 156), (.6, 131)], [(0, HM), (.4, A), (.6, A)], .9)); b.add(.3, whoosh(1.1, 300, 900, 500, .7, .5, 1.5, flutter=11, fl_d=.5)); wdn(b, .3, 140, .9); return top(b.x)
@snd(-13, 2)
def mate_catches(v): b = Buf(1.2); wdn(b, 0, (130, 122)[v], 1.4); wdn(b, .05, 190, .8); b.add(.04, creak(.4, 30, 10, TIMBER, .9, .2)); b.add(.06, mtv(.3, [(0, 117), (.3, 98)], [(0, HM), (.3, HM)], .5)); return top(b.x)
@snd(-12)
def mate_runs(v): b = Buf(1.8); [wdn(b, .17 * i, 105 + 9 * (i % 2), .9) for i in range(9)]; [b.add(.17 * i, thump(80, 42, .06, .9)) for i in range(9)]; b.add(.1, mtv(1.0, [(0, 123), (1.0, 98)], [(0, A), (1.0, U_)], .5)); return top(b.x)
@snd(-16, 2)
def mate_warms(v): b = Buf(1.7); [b.add(.2 * i, bp(noise(.2), 380, 2400) * swell(.2, .5) * (.9, .7)[i % 2]) for i in range(6)]; b.add(.1, humm(LINE[(0, 4)[v]:(4, 7)[v]], .2, .5, mtv, .5)); return top(b.x, .18, 1.3)
@snd(-15, 4)
def post_turn(v): b = Buf(.9); wdn(b, 0, (147, 165, 196, 220)[v], .8); b.add(.02, creak(.3, 20, 40, TIMBER, .7, .5)); b.add(.06, note(('D5', 'F5', 'A5', 'B5')[v], SMALLB, .5)); return top(b.x, .16, 1.2)
@snd(-9.5)
def post_warm(v): b = Buf(3.4); wdn(b, 0, 110, 1.1); [b.add(.05 * i, tone(2.8 - .1 * i, f, (1, .5, .3, .15), 4, .005, .15, 1.8, .26)) for i, f in enumerate((147, 220, 294, 370))]; bell_(b, .1, ('D5', 'F#5', 'A5', 'D6'), .1, 1.0); [b.add(.3 + R(0, 1.4), click(1.6, 900, 5200, R(.2, .5))) for _ in range(16)]; return top(b.x, .28, 2.2)
@snd(-12)
def post_cold(v): b = Buf(2.6); b.add(0, gst(2.0, .9, 900, 500, 240, .2)); [b.add(.13 * i, note(n, GLASS, .5)) for i, n in enumerate(('A6', 'F6', 'E6', 'C#6', 'A#5'))]; b.add(.4, creak(.9, 24, 6, WOOD, .7, .2)); bad(b, .7, .8); return top(b.x, .3, 2.2)
@snd(-11)
def mate_long(v): b = Buf(3.0); b.add(0, mtv(1.3, [(0, 98), (.3, 110), (.6, 104), (1.3, 147)], [(0, O), (.3, A), (.6, I_), (1.3, O)], .9)); b.add(1.2, creak(.9, 8, 4, TIMBER, .6, .3)); b.add(.2, gst(2.2, .3, 240, 420, 200, .4)); return top(b.x, .34, 2.8)
@snd(-10)
def mate_watch(v): b = Buf(6.2); [b.add(.86 * i + .3 * k, note('A4', BELL, .8 - .04 * i)) for i in range(4) for k in range(2)]; b.add(.5, tone(4.8, 147, (1, .4, .2), 3, .004, 1.6, 2.0, .18)); return top(b.x, .36, 3.0)
@snd(-10)
def isa_steers(v): b = Buf(6.4); [b.add(.3 * i, thump(150, 70, .03, .5)) for i in range(3)]; b.add(.7, creak(1.0, 9, 18, TIMBER, .8, .5)); [wdn(b, .9 + .2 * i, 165, .4) for i in range(3)]; b.add(1.6, humm(LINE, .33, 1.0, girl, .55)); [b.add(1.6 + .2 * i, tone(4.0, f, (1, .4, .2), 3, .004, .9, 1.8, .15)) for i, f in enumerate((147, 220, 294))]; bell_(b, 5.0, ('D5', 'A5'), .3, .4); return top(b.x, .32, 2.6)
@snd(-9.5)
def mate_rests(v): b = Buf(8.2); b.add(0, creak(1.6, 14, 4, TIMBER, 1.3, .3)); pom(b, 1.2, 1.2, 56); wdn(b, 1.2, 90, .7); b.add(1.3, mss(1.6, 1.1, .2)); b.add(2.0, humm(LINE, .3, .5, mtv, .7, .07)); b.add(5.6, mtv(1.5, [(0, 98), (1.5, 73)], [(0, HM), (1.5, HM)], .4)); b.add(5.5, hsh(1.6, .24, .4, 500, 2600)); [b.add(2.2 + .24 * i, tone(4.8 - .2 * i, f, (1, .4, .2), 3, .004, 1.2, 2.2, .16)) for i, f in enumerate((73, 147, 220, 294))]; bell_(b, 6.2, ('D5', 'A5', 'D6'), .28, .5); return top(b.x, .36, 3.2)
# =============================================================== attacks
@snd(-15, 2)
def foe_shhnow(v): b = Buf(1.3); b.add(0, hsh(.9, 1.1, .6, (2100, 1800)[v])); b.add(.1, mss(.9, .8, .7)); b.add(.5, whoosh(.5, 300, 900, 500, .6, .8, .9)); return rui(b.x)
@snd(-14, 2)
def foe_liehere(v): b = Buf(1.6); b.add(0, throat(1.0, [(0, (131, 123)[v]), (.6, 165), (1.0, 110)], [(0, I_), (.6, HM), (1.0, HM)], .03, .7, 0, .3, slope=1.1) * .8); b.add(0, mss(1.4, 1.3, .8)); b.add(.4, creak(.8, 9, 20, ROPE, .7, .8)); return rui(b.x)
@snd(-14, 2)
def foe_pointmade(v): b = Buf(1.2); [brs(b, .06 * i, (1175, 1245)[v] + 60 * i, .4) for i in range(5)]; b.add(.1, creak(.6, 40, 110, WIREM, 1.0, .9)); b.add(.4, whoosh(.5, 900, 3400, 1800, .5, .8, 1.0)); return rui(b.x)
@snd(-14, 2)
def foe_lostnorth(v): b = Buf(1.6); b.add(0, tone(1.2, curve([(0, 988), (.4, 1319), (.8, 1047), (1.2, (1568, 1480)[v])], 1.2, True), (1, .2, .1), 9, .03, .05, .3, .5)); [brs(b, .09 * i, R(1100, 1700), .3) for i in range(12)]; b.add(.4, whoosh(.9, 500, 1900, 900, .6, .7, .9)); return rui(b.x)
@snd(-12.5, 2)
def foe_beamswing(v): b = Buf(1.7); b.add(0, creak(.9, 7, 26, RAIL, 1.4, .8)); b.add(.1, ironv(.7, [(0, 82), (.7, (110, 104)[v])], [(0, U_), (.7, A)], .8)); b.add(.5, whoosh(1.0, 150, 620, 300, .7, .7, 1.5)); b.add(.1, modal(147, IRON, .7)); return rui(b.x, .2, 1.3)
@snd(-12.5, 2)
def foe_fullrudder(v): b = Buf(2.0); [gtt(b, .22 * i, 98 + 7 * i, .5 + .06 * i) for i in range(6)]; b.add(0, creak(1.5, 5, 30, RAIL, 1.3, .9)); b.add(.5, whoosh(1.3, 180, 800, 1100, .7, .85, 1.3)); b.add(0, ironv(1.0, [(0, 73), (1.0, (98, 92)[v])], [(0, HM), (1.0, A)], .7)); return rui(b.x, .2, 1.3)
@snd(-12, 2)
def foe_thatway(v): b = Buf(1.9); [brs(b, .05 * i, (1480, 1397)[v] * (1 + .03 * (-1) ** i), .34) for i in range(20)]; b.add(0, creak(1.4, 50, 90, WIREM, 1.0, .7)); b.add(.2, note('A5', GLASS, .6)); b.add(.36, note('D#6', GLASS, .6)); b.add(.7, note('A5', GLASS, .5)); b.add(.86, note('D#6', GLASS, .6)); return woo(b.x)
@snd(-12, 2)
def foe_needlework(v): b = Buf(1.2); ndl(b, 0, (1175, 1245)[v], .7); b.add(.05, creak(.5, 60, 140, WIREM, .9, .9)); b.add(.4, whoosh(.45, 1100, 4200, 2000, .5, .8, 1.2)); b.add(.1, modal(660, CASEB, .5)); return woo(b.x)
@snd(-12, 2)
def foe_lostyourway(v): b = Buf(1.7); b.add(0, tone(1.4, curve([(0, 660), (1.4, (1760, 1661)[v])], 1.4, True), (1, .3, .15), 8, .02, .3, .2, .5)); [b.add(.1 * i, note('A6' if i % 2 else 'E6', GLASS, .2 + .02 * i)) for i in range(12)]; return woo(b.x)
@snd(-11, 2)
def foe_everyway(v): b = Buf(2.2); [b.add(.16 * i, whoosh(.3, 500 + 60 * i, 1500 + 140 * i, 700, .5, .5, .8 + .05 * i)) for i in range(11)]; [brs(b, .16 * i, (880, 932)[v] + 40 * i, .4) for i in range(11)]; b.add(0, creak(1.8, 20, 90, WIREM, 1.0, .9)); return woo(b.x)
@snd(-12, 2)
def foe_arewethere(v): b = Buf(2.0); b.add(0, pasv(1.4, [(0, (147, 139)[v]), (.25, 175), (.5, 147), (.85, 196), (1.4, 294)], [(0, A), (.25, I_), (.5, E_), (.9, E_), (1.4, E_)], 1.1)); b.add(.2, mss(1.4, .8, .8)); b.add(.0, modal(1175, DIALM, .5)); b.add(.5, modal(1175, DIALM, .5)); return rui(b.x, .22, 1.5)
@snd(-12, 2)
def foe_suitcase22(v): b = Buf(1.6); b.add(0, pasv(.4, [(0, 147), (.4, (196, 185)[v])], [(0, HM), (.4, A)], .7)); b.add(.1, creak(.5, 30, 50, ROPE, 1.0, .5)); b.add(.3, modal(420, STOVE, .4)); b.add(.4, whoosh(.9, 200, 800, 400, .7, .8, 1.5)); return rui(b.x)
@snd(-12, 2)
def foe_excuseme22(v): b = Buf(1.9); b.add(0, pasv(.9, [(0, (165, 156)[v]), (.3, 220), (.6, 185), (.9, 233)], [(0, E_), (.3, U_), (.6, I_), (.9, I_)], 1.0)); [pom(b, .5 + .13 * i, .5 + .06 * i, 80) for i in range(9)]; b.add(.4, mss(1.4, 1.0, .9)); return rui(b.x)
@snd(-12, 2)
def foe_nextbench(v): b = Buf(1.9); b.add(0, pasv(1.1, [(0, 147), (.5, (196, 208)[v]), (1.1, 165)], [(0, U_), (.5, A), (1.1, HM)], .9)); b.add(.2, whoosh(1.5, 900, 300, 120, .8, .8, 1.3)); b.add(.2, mss(1.6, 1.0, .9)); b.add(.1, creak(.8, 12, 26, TIMBER, .7, .8)); return rui(b.x)
@snd(-10.5, 2)
def foe_hardover(v): b = Buf(2.4); b.add(0, mtv(1.0, [(0, 82), (.4, (123, 117)[v]), (1.0, 98)], [(0, A), (.5, O), (1.0, O)], 1.0)); b.add(0, creak(2.0, 5, 40, TIMBER, 1.6, .9)); b.add(.2, lp(noise(2.1), 200) * swell(2.1, .85) * 2.2); [wdn(b, .3 + .15 * i, 150 + 8 * i, .5) for i in range(10)]; return top(b.x, .28, 2.0)
@snd(-11, 2)
def foe_spokeswing(v): b = Buf(1.4); b.add(0, mtv(.5, [(0, 98), (.5, (139, 131)[v])], [(0, HM), (.5, A)], .8)); b.add(.1, creak(.5, 14, 36, TIMBER, 1.1, .8)); b.add(.3, whoosh(.9, 180, 760, 380, .7, .7, 1.6)); wdn(b, .08, 130, .7); return top(b.x)
@snd(-12, 2)
def foe_takebearing(v): b = Buf(1.7); [b.add(.09 * i, modal((1480, 1568)[v], DIALM, .4 + .03 * i)) for i in range(10)]; b.add(.2, creak(.8, 40, 90, WIREM, .8, .8)); b.add(.3, tone(1.2, curve([(0, 880), (1.2, 1760)], 1.2, True), (1, .15), 4, .006, .3, .2, .32)); b.add(.0, mtv(.5, [(0, 98), (.5, 110)], [(0, HM), (.5, HM)], .5)); return top(b.x)
@snd(-10.5, 2)
def foe_offthewheel(v): b = Buf(2.0); b.add(0, mtv(1.3, [(0, 110), (.3, (147, 139)[v]), (.7, 139), (1.3, 98)], [(0, A), (.3, A), (.7, O), (1.3, I_)], 1.2)); b.add(.1, creak(1.2, 10, 30, TIMBER, 1.0, .7)); b.add(.5, whoosh(1.1, 200, 500, 900, .8, .8, 1.3)); return top(b.x, .28, 2.0)
@snd(-10.5, 2)
def foe_wheelflies(v): b = Buf(2.4); b.add(0, mtv(.8, [(0, 87), (.6, (156, 147)[v]), (.8, 131)], [(0, HM), (.6, A), (.8, A)], 1.0)); b.add(.3, whoosh(1.9, 260, 1000, 1500, .7, .85, 1.6, flutter=12, fl_d=.55)); wdn(b, .3, 120, 1.0); b.add(.1, creak(.6, 12, 40, TIMBER, 1.0, .8)); return top(b.x, .26, 2.0)
@snd(-11)
def foe_whoseorders(v): b = Buf(2.4); b.add(0, mtv(1.5, [(0, 104), (.4, 123), (.9, 110), (1.5, 147)], [(0, U_), (.4, O), (.9, A), (1.5, E_)], 1.0)); wdn(b, 1.5, 190, .8); return top(b.x, .28, 2.0)
@snd(-11, 2)
def foe_outofmyway(v): b = Buf(2.0); b.add(0, mtv(1.0, [(0, 123), (.4, (165, 156)[v]), (1.0, 117)], [(0, A), (.4, O), (1.0, E_)], 1.1)); [wdn(b, .6 + .14 * i, 100, .5 + .06 * i) for i in range(8)]; b.add(.4, whoosh(1.4, 160, 600, 900, .7, .85, 1.2)); return top(b.x, .26, 1.9)
# =============================================================== voices
def voice(nm, call_, hurt, end, db=-20): S22['v_' + nm] = ('ch22', 2, db, call_); S22['v_%s_hurt' % nm] = ('ch22', 2, db, hurt); S22['v_%s_end' % nm] = ('ch22', 1, db, end)
voice('hushmoss', lambda v: on(rui(with_(hsh(.8, .9, .4, 2100 + 300 * v), lambda b: b.add(0, mss(.7, .5))))),
      lambda v: on(rui(with_(mss(.4, 1.0, .1), lambda b: (pom(b, 0, .8, 90 + 14 * v), b.add(.04, throat(.2, [(0, 165), (.2, 123)], [(0, HM), (.2, HM)], .03, .6, 0, .3, slope=1.1) * .6))))),
      lambda v: on(rui(with_(hsh(1.5, 1.0, .15, 1200, 6000), lambda b: (b.add(.1, mss(1.2, 1.0, .2)), pom(b, .5, 1.0, 64))))), -21)
voice('northling', lambda v: on(rui(with_(np.zeros(N(.7)), lambda b: [brs(b, .08 * i, (1319, 1568, 1397)[i] * (1 + .06 * v), .7) for i in range(3)]))),
      lambda v: on(rui(with_(np.zeros(N(.5)), lambda b: (brs(b, 0, 1047 + 90 * v, 1.0), b.add(.02, creak(.2, 90, 50, WIREM, .5, .3)))))),
      lambda v: on(rui(with_(np.zeros(N(1.6)), lambda b: ([brs(b, .1 * i + .012 * i * i, 1568 - 90 * i, .7 - .05 * i) for i in range(9)], ndl(b, .1, 740, .4))))), -21)
voice('hardaport', lambda v: on(rui(ironv(.9, [(0, 78 + 6 * v), (.5, 104), (.9, 87)], [(0, U_), (.5, A), (.9, U_)]), .2, 1.3)),
      lambda v: on(rui(with_(ironv(.4, [(0, 117 + 8 * v), (.4, 78)], [(0, A), (.4, HM)], .8), lambda b: iron_(b, 0, 210 + 20 * v, .8)))),
      lambda v: on(rui(with_(ironv(1.6, [(0, 104), (1.6, 49)], [(0, A), (1.6, HM)]), lambda b: ([iron_(b, .5 + .19 * i, 230 - 22 * i, .7) for i in range(6)], b.add(.2, creak(1.2, 18, 5, RAIL, 1.0, .2)))), .24, 1.6)), -18)
voice('old_contrary', lambda v: on(woo(with_(np.zeros(N(.9)), lambda b: ([brs(b, .05 * i, (1175 + 60 * v) * (1 + .04 * (-1) ** i), .4) for i in range(12)], b.add(.1, creak(.6, 50, 80, WIREM, .8, .5)))))),
      lambda v: on(woo(with_(np.zeros(N(.6)), lambda b: (brs(b, 0, 740 + 50 * v, 1.1), b.add(.02, modal(2100, GLASS, .6)), b.add(.03, creak(.3, 90, 40, WIREM, .7, .2)))))),
      lambda v: on(woo(with_(np.zeros(N(2.4)), lambda b: ([brs(b, .09 * i + .01 * i * i, 1319 - 60 * i, .7 - .04 * i) for i in range(12)], ndl(b, 1.9, 880, .6))), .2, 1.2)), -17)
voice('first_passenger', lambda v: on(rui(with_(pasv(.8, [(0, 165 + 10 * v), (.4, 208), (.8, 185)], [(0, HM), (.4, A), (.8, HM)]), lambda b: b.add(0, mss(.6, .4))), .18, 1.2)),
      lambda v: on(rui(with_(pasv(.36, [(0, 233 + 16 * v), (.36, 165)], [(0, O), (.36, HM)], 1.1), lambda b: pom(b, 0, .8, 88)))),
      lambda v: on(rui(with_(pasv(1.9, [(0, 175), (.6, 220), (1.9, 131)], [(0, A), (.6, A), (1.9, HM)]), lambda b: b.add(.4, mss(1.4, .9, .2))), .24, 1.8)), -17)
voice('first_mate', lambda v: on(top(with_(mtv(1.0, [(0, 92 + 6 * v), (.4, 123), (1.0, 104)], [(0, HM), (.4, O), (1.0, O)]), lambda b: wdn(b, .05, 140, .4)), .26, 1.9)),
      lambda v: on(top(with_(mtv(.46, [(0, 147 + 9 * v), (.46, 98)], [(0, A), (.46, HM)], 1.1), lambda b: (wdn(b, 0, 120, .9), b.add(.04, creak(.3, 40, 16, TIMBER, .6, .2)))), .22, 1.6)),
      lambda v: on(top(with_(mtv(2.4, [(0, 131), (.8, 139), (2.4, 73)], [(0, A), (.8, O), (2.4, HM)]), lambda b: b.add(.8, creak(1.6, 12, 4, TIMBER, .8, .3))), .36, 2.8)), -17)
# =============================================================== back from older chapters
def back(src, *names):
    for n in names: S22[n] = ('ch22',) + src[n][1:]
OWN = ('mat_glass', 'good_news', 'bars_true', 'floor_warns', 'floor_leans', 'floor_level', 'floor_bump')
for src in (c16.S16, c17.S17, c18.S18, c19.S19, c20.S20): back(src, *[n for n in src if n in OWN])
back(c21.S21, *[n for n in c21.S21 if n.startswith(('tuss_', 'drift_', 'shower_')) or n in ('shoo_push', 'foe_alltogether', 'foe_kneehigh', 'foe_offyougo', 'foe_roundup', 'foe_longerarm', 'foe_itsownleg', 'foe_wrongwayup', 'foe_fatdrops', 'foe_personalrain') or n.startswith(('v_tussle', 'v_shoo', 'v_driftjack', 'v_mizzle'))])
S2 = S22
HARD2 = tuple(n for n in S22 if n.startswith('foe_')) + ('bigneedle_hits', 'ball_stops', 'ball_bump', 'ball_rolls', 'gear_sticks', 'gear_bites', 'pass_sits', 'mate_pulls', 'mate_catches', 'corner_safe', 'ball_over')
