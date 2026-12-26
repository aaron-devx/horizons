"""Sounds of chapter 15 "One Hour" (file ch15). Same format as sounds_ch14.py: S15[name] = (file, variants, loudness dB, function(variant)). build_ch15.py calculates them.
Three materials carry the chapter: rope and planks (ROPE, PLANK), the biggest iron of the game (LINK: one link of the Luck is bigger than a flat), and people (many soft voices, never one that can be understood).
Good news are open steps of D major played on a small bell (the evening count of Selma); bad news is F5 E5, as everywhere. The blade of the Chainwright and the blade of Brisa ring on the same note, A5.
The last scene has no music: only_wind is 14 seconds of wind, nothing else.
The last block copies the sounds of enemies that come back from chapters 11 to 14, because a chapter loads only its own file."""
import sounds_ch6 as c6, sounds_ch11 as c11, sounds_ch12 as c12, sounds_ch13 as c13, sounds_ch14 as c14
from sounds_ch14 import *
from dsp import *
S15 = {}
def snd(db, n=1, name=None):
    def d(f): S15[name or f.__name__] = ('ch15', n, db, f); return f
    return d
PLANK = [(1, 1, .14), (1.62, .6, .1), (2.41, .4, .07), (3.7, .2, .04)]                                            # a plank over nothing
LINK = [(1, 1, 3.2), (1.48, .8, 2.6), (2.17, .6, 2.0), (3.02, .42, 1.4), (4.4, .26, .8), (6.1, .15, .4)]          # one link of the Luck
SHEAR = [(1, 1, .5), (1.72, .7, .36), (2.63, .5, .24), (4.1, .32, .14), (6.2, .2, .08)]                           # the great shears
SMALLB = [(1, 1, 1.1), (2.0, .3, .7), (2.76, .5, .6), (5.4, .26, .3)]                                             # the bell of the count
KNOCK = [(1, 1, .07), (1.8, .5, .05), (2.9, .3, .03)]                                                             # knuckles on a house door
def deck_(x, a=.12, s=.9): return room(x, a, s, 5000, .03)                                                        # outside, wind and wood
def hold_(x, a=.3, s=2.2): return room(x, a, s, 3600, .035)                                                       # the Cloud Hold, a belly of wood
def abyss(x, a=.24, s=2.8): return room(x, a, s, 3000, .05)                                                       # under the ship, nothing below
def bell_(b, t, L, gap=.11, a=.6): [b.add(t + gap * i, note(n, SMALLB, a * (.85 + .05 * i))) for i, n in enumerate(L)]
def plank_(b, t, f=190, a=1.0): b.add(t, modal(f, PLANK, a)); b.add(t, thump(f * .6, f * .3, .05, .7 * a)); b.add(t, click(2, 900, 6000, .5 * a))
def link_(b, t, f=73, a=1.0): b.add(t, modal(f, LINK, a)); b.add(t, modal(f * 2.02, LINK, .5 * a)); b.add(t, thump(f * 1.4, f * .5, .2, a, .03, 2)); b.add(t, click(3, 900, 7000, .8 * a))
def shear_(b, t, f=420, a=1.0): b.add(t, bp(noise(.16), 1800, 9000) * swell(.16, .85) * 1.2 * a); b.add(t + .13, modal(f, SHEAR, a)); b.add(t + .13, modal(f * 1.06, SHEAR, .6 * a)); b.add(t + .13, click(2, 2500, 12000, .8 * a))
def rope_(sec, f0=26, f1=48, a=1.0): return creak(sec, f0, f1, TIMBER, .7 * a, .7) + .5 * a * bp(noise(sec), 400, 2600) * swell(sec, .5)
def feet_(b, t, n, sec, a=.5, f=150): [b.add(t + sec * (i + R(-.35, .35) + .5) / n, thump(f * R(.8, 1.25), f * .5, .035, a * R(.5, 1))) or b.add(t + sec * (i + .5) / n, modal(R(170, 260), PLANK, .4 * a * R(.4, 1))) for i in range(n)]
def people_(sec, n=7, a=1.0, lo=110, hi=300):                                                                     # a crowd that speaks softly
    o = np.zeros(N(sec))
    for i in range(n):
        t = R(0, sec * .55); d = R(.35, .8); f = R(lo, hi); x = man(d, [(0, f), (d * .3, f * R(1.02, 1.2)), (d, f * R(.8, .96))], [(0, HM), (d * .3, (A, O, E_)[i % 3]), (d, HM)]) * R(.3, .7); k = N(t); m = min(len(x), len(o) - k); o[k:k + m] += x[:m]
    return a * lp(o, 3400)
def kid(sec, p, F, br=.12): return throat(sec, p, F, .02, br, 0, .5, slope=.75)
def sail_(b, t, sec=1.2, a=1.0): b.add(t, whoosh(sec, 180, 900, 300, .7, .45, 1.6 * a)); canvas(b, t + sec * .3, 1.1 * a, .8); b.add(t, groan(sec, 58, 74, .7 * a))
def blade_(b, t, n='A5', a=.7): b.add(t, note(n, BLADE, a)); b.add(t, click(1.4, 3000, 13000, .7 * a)); b.add(t, bp(noise(.05), 3000, 11000) * dec(.05, .015) * a)
# =============================================================== 15-1 the children
@snd(-16, 3)
def child_lifted(v): b = Buf(1.2); b.add(0, rustle(.22, 500, 3600, 7, .6)); b.add(.08, kid(.32, [(0, (392, 440, 370)[v]), (.12, (523, 587, 494)[v]), (.32, (466, 494, 440)[v])], [(0, HM), (.14, A), (.32, E_)]) * .6); bell_(b, .16, (('A5', 'D6'), ('F#5', 'A5'), ('D6', 'F#6'))[v], .1, .4); return deck_(b.x)
@snd(-15, 3)
def child_laughs(v): b = Buf(1.7); f = (523, 587, 494)[v]; [b.add(.13 * i, kid(.11, [(0, f * 1.06 ** (3 - i % 4)), (.11, f * .9)], [(0, A), (.11, E_)]) * (.7 - .06 * i)) for i in range(6)]; bell_(b, .1, ('D5', 'F#5', 'A5', 'D6'), .09, .5); plank_(b, 0, 220, .4); return deck_(b.x)
# =============================================================== 15-2 the Long Ladder
@snd(-14, 3)
def rung_rings(v): b = Buf(1.4); [b.add(.1 * i, modal((523, 494, 554)[v] * R(.985, 1.015), KNOB, .6)) or b.add(.1 * i, modal(R(190, 230), PLANK, .4)) for i in range(5)]; b.add(0, rope_(.9, 30, 70, .6)); b.add(.3, note('F5', MALLET, .35)); b.add(.45, note('E5', MALLET, .35)); return abyss(b.x, .16, 1.4)
@snd(-12.5, 3)
def rung_falls(v): b = Buf(2.8); b.add(0, woodcreak(.3, 1.4, 40, 90)); b.add(.12, crunch(.35, .06, 500, 6000, 5, 1.2)); plank_(b, .14, (170, 185, 160)[v], 1.3); b.add(.2, whoosh(1.8, 1300, 300, 90, .7, .1, 1.3)); [plank_(b, .7 + .5 * i, 260 - 30 * i, .34 / (1 + i)) for i in range(3)]; return abyss(b.x)
@snd(-12.5, 2)
def rung_under(v): b = Buf(1.9); b.add(0, whoosh(.7, 1400, 500, 150, .8, .2, 1.8)); b.add(.05, trumpet(.5, [(0, (330, 294)[v]), (.5, 165)], [(0, A), (.5, U_)], .2) * .6); b.add(.42, rope_(.5, 60, 24, 1.2)); plank_(b, .5, 150, 1.0); bad(b, .1, .9); return abyss(b.x)
@snd(-14, 2)
def hood_falls(v): b = Buf(3.0); b.add(0, man(1.6, [(0, (247, 220)[v]), (.2, (294, 262)[v]), (1.6, 98)], [(0, O), (.3, A), (1.6, U_)]) * np.linspace(1, .12, N(1.6))); b.add(1.7, rope_(.7, 20, 60, .5)); b.add(1.75, thump(120, 60, .1, .6)); b.add(1.9, bubble(330, 1.4, .1, .2)); return abyss(b.x, .3, 2.4)
# =============================================================== 15-3 the watch
@snd(-14, 2)
def watch_opens(v): b = Buf(2.0); b.add(0, modal(1760, KNOB, .7)); b.add(0, click(1.6, 3000, 14000, .8)); [b.add(.3 + .25 * i, modal((1320, 1175)[i % 2], WOOD, .7)) or b.add(.3 + .25 * i, click(1.6, 2400, 11000, .7)) for i in range(6)]; bell_(b, .06, (('A5', 'D6'), ('D6', 'F#6'))[v], .12, .4); return deck_(b.x)
@snd(-12, 3)
def watch_caught(v): b = Buf(1.7); shear_(b, 0, (520, 560, 600)[v], .8); [b.add(.04 * i, modal(R(1500, 2600), KNOB, .3)) for i in range(8)]; bell_(b, .1, (('D5', 'F#5', 'A5'), ('F#5', 'A5', 'D6'), ('A5', 'D6', 'F#6'))[v], .07, .9); b.add(.05, thump(140, 60, .08, 1.0)); return deck_(b.x)
@snd(-16, 2)
def watch_shuts(v): b = Buf(1.0); b.add(0, modal((1480, 1560)[v], KNOB, .9)); b.add(0, click(2, 2600, 13000, 1.0)); b.add(.03, modal(520, WOOD, .7)); b.add(.12, bp(noise(.2), 600, 3400) * swell(.2, .5) * .7); return deck_(b.x)
@snd(-13, 3)
def edge_scrape(v): b = Buf(1.5); b.add(0, creak(.6, (70, 62, 78)[v], 34, RUST, 1.0, .6)); b.add(0, bp(noise(.6), 900, 6500) * swell(.6, .3) * 1.0); link_(b, .05, 98, .35); b.add(.4, crunch(.4, .08, 700, 6000, 4, .5)); return abyss(b.x, .2, 1.8)
@snd(-16, 3)
def chalk_line(v): b = Buf(1.1); b.add(0, bp(noise(.42), 2200, 8800) * swell(.42, .5) * (1 + .6 * np.sin(2 * np.pi * (46, 52, 41)[v] * T(.42))) * 1.0); b.add(.42, click(2, 1600, 9000, .9)); b.add(.42, modal((1200, 1320, 1100)[v], WOOD, .4)); return deck_(b.x)
@snd(-10.5)
def link_breaks(v): b = Buf(6.0); shear_(b, 0, 380, 1.2); link_(b, .2, 55, 1.5); b.add(.26, crunch(.8, .08, 400, 7000, 9, 1.4)); b.add(.3, whoosh(2.4, 200, 1200, 90, .8, .2, 2.0)); link_(b, 1.2, 65, .8); link_(b, 2.1, 49, .6); b.add(.4, groan(4.6, 41, 27, 1.8)); b.add(.5, note('F4', LITHO, .5)); b.add(.9, note('E4', LITHO, .6)); return abyss(b.x, .34, 3.4)
@snd(-11)
def chain_caught(v): b = Buf(4.6); link_(b, 0, 58, 1.2); b.add(0, creak(1.6, 20, 9, RUST, 1.5, .4)); b.add(.1, groan(2.4, 30, 49, 1.7)); b.add(.4, tone(3.6, 220, (1, .5, .3, .2), 5.2, .004, 1.4, 1.2, .28, .004)); b.add(.5, tone(3.4, 330, (1, .3, .2), 4.6, .004, 1.4, 1.2, .2, .004)); b.add(.1, man(.7, [(0, 131), (.2, 165), (.7, 110)], [(0, E_), (.3, A), (.7, HM)]) * .6); return abyss(b.x, .3, 3.0)
# =============================================================== 15-4 the street
@snd(-14, 2)
def deck_opens(v): b = Buf(1.8); b.add(0, woodcreak(.5, 1.2, 30, 80)); b.add(.1, crunch(.5, .07, 500, 6000, 5, .9)); plank_(b, .12, (150, 164)[v], 1.2); b.add(.2, whoosh(1.0, 300, 1500, 500, .7, .4, 1.3)); bad(b, .1, .8); return deck_(b.x)
@snd(-15)
def house_opens(v): b = Buf(1.9); b.add(0, modal(640, KNOB, .5)); b.add(.06, creak(.45, 36, 80, TIMBER, .8, .4)); b.add(.34, people_(1.3, 6, 1.1)); feet_(b, .5, 7, 1.1, .5); bell_(b, .2, ('D5', 'A5'), .14, .4); return deck_(b.x)
S15['house_opens'] = ('ch15', 3, -15, lambda v, f=S15['house_opens'][3]: f(v))
@snd(-15, 3)
def door_knocks(v): b = Buf(1.1); [b.add(t, modal((260, 280, 245)[v], KNOCK, 1.2)) or b.add(t, thump(180, 90, .03, .9)) or b.add(t, click(2, 900, 5000, .6)) for t in ((0, .17, .34), (0, .14, .42), (0, .2, .3))[v]]; return deck_(b.x, .16)
@snd(-14, 2)
def cloud_out(v): b = Buf(1.5); b.add(0, creak(.2, 60, 120, TIMBER, .8, .4)); b.add(.1, whoosh(.7, 300, 1700, 700, .6, .3, 1.6)); b.add(.16, trumpet(.5, [(0, (440, 494)[v]), (.16, (587, 659)[v]), (.5, 330)], [(0, U_), (.2, A), (.5, U_)], .3) * .6); bad(b, .1, .6); return deck_(b.x)
@snd(-16, 3)
def luff_clings(v): b = Buf(1.2); b.add(0, rustle(.2, 700, 4600, 8, .6)); b.add(.04, trumpet(.36, [(0, (523, 587, 494)[v]), (.12, (659, 740, 587)[v]), (.36, (587, 659, 554)[v])], [(0, U_), (.14, O), (.36, U_)], .3) * .5); bell_(b, .1, ('F#5', 'A5'), .1, .36); return deck_(b.x)
@snd(-15, 2)
def luff_drops(v): b = Buf(1.4); b.add(0, trumpet(.5, [(0, (587, 554)[v]), (.5, (294, 277)[v])], [(0, O), (.5, U_)], .3) * .6); b.add(.42, bubble(260, .7, .12, .7)); b.add(.42, thump(120, 60, .04, .6)); b.add(.6, note('F5', MALLET, .3)); return deck_(b.x)
@snd(-13.5)
def hold_opens(v): b = Buf(3.2); b.add(0, creak(1.4, 14, 30, TIMBER, 1.4, .6)); b.add(0, groan(1.8, 49, 65, 1.1)); b.add(1.0, thump(90, 40, .16, 1.2)); b.add(1.1, people_(1.6, 9, .9)); bell_(b, .7, ('D5', 'F#5', 'A5', 'D6'), .13, .8); return hold_(b.x)
# =============================================================== 15-5 six things
@snd(-15, 3)
def thing_taken(v): b = Buf(1.2); b.add(0, rustle(.2, 500, 3600, 7, .6)); plank_(b, .06, (240, 270, 220)[v], .4); bell_(b, .1, (('F#5', 'A5'), ('A5', 'D6'), ('D5', 'A5'))[v], .1, .5); return deck_(b.x)
@snd(-14, 2)
def thing_falls(v): b = Buf(1.5); plank_(b, 0, (230, 210)[v], 1.0); plank_(b, .16, 280, .5); plank_(b, .27, 310, .3); rattle_(b, .02, .5, 6, .4); b.add(.06, note('F5', MALLET, .4)); b.add(.2, note('E5', MALLET, .4)); return deck_(b.x)
@snd(-13.5, 3)
def thing_there(v): b = Buf(1.9); plank_(b, 0, 170, .9); b.add(.05, rope_(.35, 40, 80, .6)); bell_(b, .12, (('D5', 'F#5', 'A5'), ('F#5', 'A5', 'D6'), ('A5', 'D6', 'F#6'))[v], .1, .9); b.add(.3, people_(1.0, 3, .5)); return deck_(b.x)
# =============================================================== 15-6 the shout
@snd(-11.5, 2)
def shout_save(v): b = Buf(2.9); L = [(1.0, .5), (1.5, .3), (.75, .4), (2.0, .16)]; [b.add(.012 * i, man(.55, [(0, 165 * r), (.14, 233 * r), (.55, 208 * r)], [(0, HM), (.12, E_), (.4, E_), (.55, U_)]) * a) for i, (r, a) in enumerate(L)]; [b.add(.62 + .012 * i, man(1.1, [(0, 185 * r), (.2, 262 * r), (.55, 247 * r), (1.1, 156 * r)], [(0, O), (.25, E_), (.6, E_), (1.1, U_)]) * a) for i, (r, a) in enumerate(L)]; b.add(0, whoosh(2.0, 300, 1700, 400, .7, .4, 1.4)); return hold_(b.x, .4, 2.6)
@snd(-12, 2)
def shout_held(v): b = Buf(2.0); b.add(0, whoosh(.8, 1700, 800, 260, .7, .2, 1.8)); b.add(0, thump(130, 60, .1, 1.2)); canvas(b, .03, .9, 1.0); bell_(b, .12, (('D5', 'F#5', 'A5', 'D6'), ('F#5', 'A5', 'D6', 'F#6'))[v], .08, 1.0); b.add(.3, man(.7, [(0, 185), (.7, 123)], [(0, A), (.7, U_)]) * .3); return hold_(b.x, .3, 1.6)
@snd(-12, 2)
def people_run(v): b = Buf(2.6); feet_(b, 0, 46, 2.1, .9, (150, 165)[v]); b.add(0, people_(2.0, 14, 1.5, 180, 420)); b.add(.1, rope_(1.8, 26, 60, .8)); bad(b, .06, 1.1); return hold_(b.x)
@snd(-13)
def shout_yourselves(v): b = Buf(3.4); [b.add(.5 * i, man(.7, [(0, 262 / 1.12 ** i), (.16, 294 / 1.12 ** i), (.7, 185 / 1.12 ** i)], [(0, O), (.2, E_), (.7, U_)]) * .8 / (1 + .6 * i)) for i in range(5)]; b.add(0, whoosh(2.4, 500, 1500, 300, .6, .3, .8)); return hold_(b.x, .5, 2.6)
@snd(-15, 3)
def footsteps(v): b = Buf(1.8); [b.add(t, thump((110, 122, 100)[v], 50, .06, 1.1)) or b.add(t, modal(R(150, 180), PLANK, .8)) or b.add(t, bp(noise(.09), 500, 2600) * dec(.09, .03) * .5) for t in (0, .34, .66, 1.0)]; return hold_(b.x, .36, 2.0)
@snd(-10.5)
def shout_all(v): b = Buf(3.6); [b.add(R(0, .12), man(1.9, [(0, f), (.3, f * 1.35), (1.9, f * .8)], [(0, O), (.3, A), (1.9, U_)]) * .34) for f in (98, 110, 131, 147, 165, 196, 220, 247, 294, 330)]; b.add(0, whoosh(2.4, 200, 2200, 300, .8, .4, 2.2)); b.add(.1, thump(80, 34, .3, 1.5, .05, 2)); b.add(.2, note('F5', LITHO, .5)); b.add(.4, note('E5', LITHO, .5)); return hold_(b.x, .4, 2.8)
@snd(-14)
def out_of_breath(v): b = Buf(3.0); [b.add(.62 * i, air(.5, [(0, 700, 0), (.2, 2200, 1), (.5, 900, 0)], .7, .9 - .14 * i)) or b.add(.62 * i, man(.4, [(0, 123), (.4, 98)], [(0, HM), (.4, U_)]) * (.5 - .08 * i)) for i in range(4)]; bell_(b, .2, ('D5', 'A5', 'D6'), .12, .6); return hold_(b.x, .3, 2.0)
# =============================================================== 15-7 the bridge
@snd(-12.5, 2)
def bridge_sways(v): b = Buf(3.0); b.add(0, rope_(2.4, (18, 21)[v], 34, 1.5)); [plank_(b, .16 + .2 * i, R(150, 230), .6 * (1 - .06 * i)) for i in range(10)]; b.add(.1, people_(1.6, 8, 1.0, 180, 380)); b.add(0, whoosh(2.0, 200, 900, 300, .7, .5, 1.2)); bad(b, .1, .8); return abyss(b.x)
@snd(-13)
def four_hands(v): b = Buf(2.2); b.add(0, rope_(.9, 24, 66, 1.4)); b.add(.3, thump(120, 60, .08, 1.1)); b.add(.1, man(.5, [(0, 110), (.2, 139), (.5, 104)], [(0, HM), (.3, A), (.5, HM)]) * .6); bell_(b, .36, ('D5', 'F#5', 'A5', 'D6'), .1, 1.0); return abyss(b.x, .2, 1.8)
@snd(-13, 2)
def rope_slips(v): b = Buf(2.0); b.add(0, bp(noise(1.0), 500, 3600) * swell(1.0, .3) * 1.4); b.add(0, rope_(1.2, 70, 22, 1.2)); b.add(.3, man(.5, [(0, (156, 147)[v]), (.5, 104)], [(0, E_), (.5, HM)]) * .6); bad(b, .1, .9); return abyss(b.x, .2, 1.8)
@snd(-11.5)
def bridge_cheer(v): b = Buf(4.4); b.add(0, people_(3.4, 34, 2.6, 130, 460)); feet_(b, .4, 30, 2.8, .5); bell_(b, .2, ('D5', 'F#5', 'A5', 'D6', 'F#6'), .16, 1.0); b.add(.1, rope_(1.4, 30, 50, .4)); return abyss(b.x, .24, 2.4)
# =============================================================== 15-8 the planks
@snd(-14, 4)
def plank_good(v): b = Buf(1.3); plank_(b, 0, (196, 220, 247, 262)[v], 1.1); bell_(b, .05, (('D5', 'A5'), ('E5', 'B5'), ('F#5', 'D6'), ('A5', 'E6'))[v], .09, .6); return abyss(b.x, .16, 1.4)
@snd(-12, 3)
def plank_breaks(v): b = Buf(2.6); b.add(0, woodcreak(.22, 1.6, 50, 120)); b.add(.1, crunch(.6, .06, 500, 7000, 7, 1.6)); plank_(b, .12, (150, 164, 140)[v], 1.4); b.add(.2, whoosh(1.4, 1500, 500, 100, .8, .15, 1.6)); plank_(b, 1.0, 230, .3); plank_(b, 1.6, 200, .16); return abyss(b.x)
@snd(-12.5, 2)
def sail_catches(v): b = Buf(2.6); sail_(b, 0, 1.5, 1.4); b.add(.3, boatv(1.2, [(0, (98, 110)[v]), (.4, (131, 147)[v]), (1.2, 104)], [(0, HM), (.4, U_), (1.2, HM)]) * .5); bell_(b, .6, ('D5', 'F#5', 'A5'), .12, .8); return abyss(b.x, .22, 2.0)
@snd(-13)
def sail_lifts(v): b = Buf(3.2); b.add(0, whoosh(2.4, 140, 1300, 900, .7, .7, 1.8)); b.add(0, flap(2.2, 5, 14, 800, 1.2, lambda u: np.sin(np.pi * np.clip(u, 0, 1)))); b.add(.2, groan(2.2, 58, 116, 1.0)); bell_(b, .9, ('D5', 'F#5', 'A5', 'D6', 'F#6'), .16, .9); return abyss(b.x, .24, 2.2)
@snd(-17, 3)
def suvi_points(v): b = Buf(.9); b.add(0, kid(.22, [(0, (494, 523, 466)[v]), (.1, (622, 659, 587)[v]), (.22, (554, 587, 523)[v])], [(0, E_), (.12, A), (.22, HM)]) * .6); bell_(b, .1, ('A5', 'D6'), .08, .4); return abyss(b.x, .12, 1.0)
# =============================================================== 15-9 the Chainwright
@snd(-13)
def she_waits(v): b = Buf(3.2); blade_(b, 0, 'A5', .7); b.add(.05, tone(2.8, 440, (1, .2, .3), 4.4, .002, .5, 1.6, .16, .002)); b.add(.0, bp(noise(2.4), 200, 900) * swell(2.4, .5) * .3); b.add(.5, note('F5', LITHO, .26)); b.add(1.1, note('E5', LITHO, .26)); return deck_(b.x, .3, 2.6)
@snd(-10.5, 2)
def she_answers(v): b = Buf(2.0); b.add(0, bp(noise(.12), 1500, 9000) * swell(.12, .9) * 1.4); blade_(b, .1, 'A5', 1.4); blade_(b, .13, ('E6', 'A6')[v], .8); b.add(.1, thump(150, 50, .12, 1.4)); b.add(.12, whoosh(.5, 600, 3000, 800, .7, .2, 1.8)); bad(b, .2, .9); return deck_(b.x, .24, 1.8)
@snd(-12)
def she_opens(v): b = Buf(2.2); b.add(0, whoosh(.5, 500, 2400, 900, .6, .5, 1.5)); blade_(b, .3, 'D6', .7); shear_(b, .28, 440, .7); bell_(b, .36, ('D5', 'F#5', 'A5', 'D6'), .08, 1.2); return deck_(b.x, .2, 1.4)
@snd(-13.5, 2)
def deck_groans(v): b = Buf(3.4); b.add(0, groan(2.8, (46, 41)[v], (33, 30)[v], 1.7)); b.add(.3, woodcreak(2.2, 1.3, 8, 22)); link_(b, .1, 49, .4); b.add(.5, crunch(1.2, .3, 400, 4000, 6, .4)); return deck_(b.x, .24, 2.0)
@snd(-15)
def boats_stop(v): b = Buf(2.2); b.add(0, people_(1.2, 10, 1.4, 200, 420)); [plank_(b, .1 + .13 * i, R(170, 240), .5) for i in range(5)]; b.add(.05, rope_(1.0, 60, 24, .8)); bad(b, .05, 1.0); return deck_(b.x)
S15['boats_stop'] = ('ch15', 2, -13.5, lambda v, f=S15['boats_stop'][3]: f(v))
@snd(-12.5)
def boats_go(v): b = Buf(3.8); b.add(0, rope_(1.0, 30, 70, 1.0)); b.add(.4, plankslide(1.4)); sail_(b, .9, 1.6, 1.0); bell_(b, .3, ('D5', 'A5', 'D6'), .16, 1.0); b.add(.6, people_(2.0, 9, .9)); return deck_(b.x, .2, 1.8)
def plankslide(sec): return bp(noise(sec), 250, 2200) * swell(sec, .6) * 1.1 + creak(sec, 16, 44, TIMBER, .6, .5)
@snd(-14)
def phone_rings(v):
    b = Buf(4.2)
    for k in (0, 1.7):
        for i in range(2):
            for j, n in enumerate(('E6', 'B5', 'D6', 'A5')): b.add(k + .56 * i + .11 * j, note(n, MALLET, .6)); b.add(k + .56 * i + .11 * j, tone(.12, 1318 if j % 2 == 0 else 988, (1, .3), 5, .002, .02, .06, .08, .002))
        b.add(k, bp(noise(.9), 90, 260) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 26 * T(.9)))) * .8)
    return deck_(b.x, .12, 1.0)
@snd(-12.5)
def hour_ends(v): b = Buf(6.4); [b.add(1.5 * i, note('D4', HULLBELL, .9 - .16 * i)) or b.add(1.5 * i, note('A4', HULLBELL, .4 - .08 * i)) for i in range(4)]; b.add(0, tone(5.8, 147, (1, .3, .2), 3.6, .003, 1.2, 3.4, .2, .003)); b.add(.2, bp(noise(5.6), 160, 900) * swell(5.6, .6) * .4); return deck_(b.x, .3, 3.2)
@snd(-18)
def steps_alone(v): b = Buf(3.6); [plank_(b, t, f, .7) or b.add(t, modal(f * 1.5, KNOCK, .5)) for t, f in ((0, 175), (1.05, 168), (2.2, 160))]; b.add(0, bp(noise(3.4), 160, 700) * swell(3.4, .5) * .25); return deck_(b.x, .34, 2.6)
@snd(-17)
def sword_low(v): b = Buf(3.0); b.add(0, bp(noise(.5), 1400, 7000) * swell(.5, .4) * .4); blade_(b, .5, 'A4', .5); b.add(.52, modal(180, PLANK, .5)); b.add(.6, tone(2.2, 220, (1, .2, .2), 4.0, .002, .3, 1.7, .12, .002)); return deck_(b.x, .34, 2.6)
# =============================================================== story
@snd(-18)
def shears_far(v): b = Buf(4.0); [shear_(b, 1.2 * i, 330, .8) or link_(b, 1.2 * i + .16, 73, .3) for i in range(3)]; return lp(abyss(b.x, .5, 3.0), 2600)
@snd(-15)
def bell_noon(v): b = Buf(7.5); [b.add(1.2 * i, note('D4', HULLBELL, .8)) or b.add(1.2 * i, note('A4', HULLBELL, .34)) or b.add(1.2 * i, note('F#5', HULLBELL, .12)) for i in range(5)]; return deck_(b.x, .3, 3.0)
@snd(-19)
def kettle_boils(v): b = Buf(4.0); u = np.linspace(0, 1, N(3.6)); b.add(0, slide(3.6, 1175, 1480, (1, .16, .1), .14, .9) * u ** 1.4 * 2); b.add(0, bp(noise(3.6), 2000, 7000) * u ** 1.2 * .5); [b.add(.12 * i, bubble(R(240, 460), 1.4, .08, .3)) for i in range(28)]; return room(b.x, .16, .6, 4600, .01)
@snd(-19)
def sail_breathes(v): b = Buf(6.0); [b.add(2.8 * i, whoosh(2.6, 120, 520, 160, .7, .5, 1.4)) or b.add(2.8 * i, groan(2.5, 46, 52, .6)) for i in range(2)]; b.add(.2, flap(5.2, 2, 4, 500, .5, lambda u: np.sin(np.pi * np.clip(u, 0, 1)))); return abyss(b.x, .26, 2.4)
@snd(-17)
def steps_iron(v): b = Buf(3.2); [b.add(.62 * i, modal(R(300, 330), SHEAR, .5)) or b.add(.62 * i, modal(R(700, 760), KNOB, .3)) or b.add(.62 * i, click(2, 1500, 8000, .5)) for i in range(4)]; return abyss(b.x, .36, 2.6)
@snd(-16)
def net_opens(v): b = Buf(4.6); b.add(0, rustle(.3, 500, 4000, 8, .5)); b.add(.1, whoosh(2.2, 1200, 400, 100, .7, .1, 1.0)); b.add(2.3, rope_(.9, 24, 60, .6)); canvas(b, 2.4, .5, .7); return abyss(b.x, .44, 3.2)
@snd(-12)
def half_falls(v): b = Buf(9.0); link_(b, 0, 49, .7); b.add(.2, groan(5.0, 44, 22, 1.8)); b.add(.6, whoosh(6.4, 160, 500, 50, .8, .3, 2.2)); b.add(.3, woodcreak(3.6, .8, 7, 14)); w = np.linspace(1, 0, len(b.x)) ** 1.5; return abyss(b.x * w, .4, 3.6)
@snd(-20)
def only_wind(v):
    L = 14.0; r = np.random.default_rng(15); t = T(L); e = .55 + .25 * np.sin(2 * np.pi * .11 * t + .4) + .2 * np.sin(2 * np.pi * .19 * t + 2.1); x = lp(bp(noise(L), 110, 620), 700) * e * 1.4 + bp(noise(L), 700, 1500) * np.clip(e - .6, 0, 1) * .6
    return x * np.minimum(1, t / 2.0) * np.minimum(1, (L - t) / 4.0)
# =============================================================== attacks of the First Cut, Save Yourselves and the Chainwright
@snd(-13.5, 2)
def foe_cleanedge(v): b = Buf(1.3); shear_(b, .1, (440, 480)[v], 1.2); b.add(0, whoosh(.5, 400, 2200, 700, .7, .4, 1.6)); return deck_(b.x)
@snd(-13)
def foe_notyet15(v): b = Buf(1.7); b.add(0, creak(.5, 60, 28, RUST, .7, .4)); b.add(.1, modal(300, SHEAR, .9)); b.add(.12, thump(140, 60, .08, 1.1)); b.add(.3, man(.4, [(0, 233), (.4, 185)], [(0, E_), (.4, HM)]) * .5); return deck_(b.x)
@snd(-13.5, 2)
def foe_twochalk(v): b = Buf(1.8); [b.add(.34 * i, bp(noise(.3), 2200, 8800) * swell(.3, .6) * (1 + .6 * np.sin(2 * np.pi * 48 * T(.3))) * 1.1) for i in range(2)]; b.add(.7, click(3, 1200, 8000, 1.2)); b.add(.3, note('F5', MALLET, .34)); b.add(.46, note('E5', MALLET, .34)); return deck_(b.x)
@snd(-11.5, 2)
def foe_savecry(v): return S15['shout_save'][3](v)
@snd(-13, 2)
def foe_yourselves(v): b = Buf(1.9); [b.add(.012 * i, man(1.1, [(0, 185 * r), (.2, 262 * r), (.55, 247 * r), (1.1, 156 * r)], [(0, O), (.25, E_), (.6, E_), (1.1, U_)]) * a) for i, (r, a) in enumerate([(1.0, .6), (1.5, .3), (.75, .4)])]; b.add(0, whoosh(1.1, 300, 1800, 500, .7, .4, 1.5)); return hold_(b.x)
@snd(-14, 2)
def foe_footsteps15(v): return S15['footsteps'][3](v)
@snd(-10.5)
def foe_everybody(v): return S15['shout_all'][3](v)
@snd(-12, 3)
def foe_cleancut15(v): b = Buf(1.5); b.add(0, bp(noise(.2), 1500, 9000) * swell(.2, .8) * 1.5); blade_(b, .16, ('A5', 'B5', 'G5')[v], 1.2); b.add(.14, whoosh(.5, 700, 3200, 900, .7, .25, 1.7)); b.add(.16, thump(150, 60, .07, 1.0)); return deck_(b.x)
@snd(-13)
def foe_droppedlink(v): b = Buf(2.4); link_(b, .1, 82, 1.2); b.add(0, whoosh(.4, 1200, 700, 200, .7, .6, 1.2)); [link_(b, .5 + .24 * i, 98 + 12 * i, .3 / (1 + i)) for i in range(3)]; return deck_(b.x, .2, 1.6)
@snd(-12, 2)
def foe_lefthanded(v): b = Buf(1.6); [blade_(b, t, n, a) or b.add(t, bp(noise(.1), 1800, 9000) * dec(.1, .03) * a) for t, n, a in ((0, 'A5', .8), (.16, 'E5', .8), (.34, 'A5', 1.3))]; b.add(.3, whoosh(.5, 700, 2800, 800, .7, .3, 1.5)); return deck_(b.x)
@snd(-14, 2)
def foe_measuretwice(v): b = Buf(1.9); [b.add(t, bp(noise(.26), 2200, 8800) * swell(.26, .5) * (1 + .6 * np.sin(2 * np.pi * (44, 50)[v] * T(.26))) * 1.0) or b.add(t + .26, modal(1200, WOOD, .4)) for t in (0, .46)]; b.add(.9, modal(520, SHEAR, .5)); return deck_(b.x)
@snd(-13)
def foe_waiting15(v): return S15['she_waits'][3](v)
@snd(-10)
def foe_everythingfalls(v): b = Buf(4.0); link_(b, .0, 55, 1.4); b.add(0, whoosh(1.6, 200, 2400, 200, .8, .4, 2.4)); b.add(.3, crunch(1.3, .1, 400, 6000, 8, 1.5)); b.add(.1, groan(3.0, 49, 27, 1.8)); [plank_(b, .3 + .13 * i, R(130, 230), .7) for i in range(10)]; blade_(b, .06, 'A5', .8); b.add(.2, note('F4', LITHO, .6)); b.add(.5, note('E4', LITHO, .6)); return deck_(b.x, .3, 2.4)
# =============================================================== what a hit on a cloud that shouts sounds like
@snd(-19, 3)
def mat_air(v): b = Buf(.5); b.add(0, bp(noise(.2), 300, 2600) * dec(.2, .06) * 1.6); b.add(0, thump((150, 165, 140)[v], 70, .05, 1.0)); b.add(.02, slide(.24, (330, 370, 300)[v], 165, (1, .3), .1, .8)); return b.x
# =============================================================== voices
def voice(nm, call_, hurt, end, db=-20): S15['v_' + nm] = ('ch15', 2, db, call_); S15['v_%s_hurt' % nm] = ('ch15', 2, db, hurt); S15['v_%s_end' % nm] = ('ch15', 1, db, end)
def cook(sec, p, F, br=.12): return throat(sec, p, F, .012, br, 0, .5, slope=.92)                                 # Hedra: a calm woman who counts
def mask_(sec, p, F, br=.16): return hollow(throat(sec, p, F, .008, br, 0, .5, slope=.9), (420, 900, 1700), .55)  # a calm voice behind a mask
def cry_(sec, p, F, a=1.0):                                                                                       # one shout with sixty voices in it
    o = np.zeros(N(sec))
    for r, g in ((1.0, .5), (1.5, .26), (.75, .4), (2.02, .14), (1.12, .2)): x = man(sec, [(t, q * r) for t, q in p], F) * g; m = min(len(o), len(x)); o[:m] += x[:m]
    return a * o
voice('first_cut', lambda v: on(deck_(with_(cat(cook(.16, [(0, 233 + 8 * v), (.16, 247)], [(0, HM), (.16, E_)]), .05, cook(.26, [(0, 262 + 8 * v), (.26, 220)], [(0, A), (.26, HM)])), lambda b: b.add(.3, modal(1480, KNOB, .2))))),
      lambda v: on(deck_(cook(.24, [(0, 330 + 14 * v), (.24, 233)], [(0, E_), (.24, HM)]))),
      lambda v: on(deck_(with_(cat(cook(.3, [(0, 247), (.3, 233)], [(0, O), (.3, HM)]), .16, cook(.7, [(0, 220), (.2, 233), (.7, 175)], [(0, A), (.3, O), (.7, HM)], .2) * .8), lambda b: b.add(.9, modal(1480, KNOB, .5))), .16, 1.2)), -19)
voice('save_yourselves', lambda v: on(hold_(cry_(.5, [(0, 165 + 8 * v), (.14, 220 + 8 * v), (.5, 175)], [(0, HM), (.16, E_), (.5, U_)]))),
      lambda v: on(hold_(cry_(.4, [(0, 262 + 12 * v), (.4, 165)], [(0, A), (.4, U_)]))),
      lambda v: on(hold_(cat(cry_(.6, [(0, 220), (.6, 185)], [(0, O), (.6, HM)]), .2, man(1.3, [(0, 165), (.4, 175), (1.3, 123)], [(0, HM), (.4, A), (1.3, HM)]) * .5), .4, 2.6)), -17)
voice('chainwright', lambda v: on(deck_(with_(cat(mask_(.2, [(0, 220 + 8 * v), (.2, 233)], [(0, HM), (.2, E_)]), .04, mask_(.32, [(0, 247 + 8 * v), (.32, 196)], [(0, A), (.32, HM)])), lambda b: b.add(.05, note('A5', BLADE, .08))))),
      lambda v: on(deck_(mask_(.22, [(0, 311 + 12 * v), (.22, 220)], [(0, E_), (.22, HM)]))),
      lambda v: on(deck_(cat(mask_(.4, [(0, 233), (.4, 220)], [(0, O), (.4, HM)]), .3, throat(.9, [(0, 233), (.3, 247), (.9, 185)], [(0, HM), (.3, A), (.9, HM)], .012, .2, 0, .5, slope=.9) * .8), .24, 2.0)), -18)
# =============================================================== back from chapters 11 to 14
def back(src, *names):
    for n in names: S15[n] = ('ch15',) + src[n][1:]
def also(src, names): return [n for n in names if n not in src or back(src, n)]
back(c6.S6, 'mat_glass'); back(c14.S14, 'clock_ticks')
MISS = also(c11.S11, ('foe_wrap11', 'foe_flapface', 'foe_squelch', 'foe_cry11', 'foe_oarpoke', 'foe_tortoise', 'puddle_new', 'puff', 'hull_flips', 'hull_up') + V3('luffling', 'dampling', 'keelover'))
MISS += also(c12.S12, ('foe_twohands', 'foe_chalksnap', 'foe_afterme', 'foe_sharpturn', 'foe_swinground', 'foe_boomdown', 'foe_mindbelow', 'foe_longkick', 'ram_friends', 'ram_stops', 'ram_happy', 'boom_friend', 'boom_lies') + V3('headlong', 'mind_your_head', 'loosed_cutter', 'long_topman'))
MISS += also(c13.S13, ('foe_pardon', 'foe_comeagain', 'foe_localthunder', 'foe_hail13', 'horn_catches', 'horn_back', 'horn_lost', 'echo_marks', 'echo_sounds', 'glass_warm', 'glass_cold', 'glass_gone') + V3('sayagain', 'sureglass'))
S2 = S15
HARD2 = tuple(n for n in S15 if n.startswith('foe_') and n not in ('foe_waiting15', 'foe_measuretwice')) + ('link_breaks', 'chain_caught', 'shout_all', 'shout_held', 'watch_caught', 'she_opens', 'she_answers', 'plank_breaks', 'rung_falls')
