"""Sounds of chapter 14 "First Promise" (file ch14). Same format as sounds_ch13.py: S14[name] = (file, variants, loudness dB, function(variant)). build_ch14.py calculates them.
A clean ship that is polite: china (CHINA), silver spoons (SILVER), domed lids (LID), black stoves (STOVE), doors with felt (FELT), sixty chairs on a wooden floor (chair_). Nothing here is loud on purpose: the attacks are loud because so many plates come at once.
Good news are open steps of B minor that end in D, played on silver. Bad news is F5 E5, as everywhere. Two minutes to eight: the clock of the ship ticks with 60 beats in story sounds.
The last block copies the sounds of enemies that come back from chapters 11 to 13, because a chapter loads only its own file."""
import sounds_ch6 as c6, sounds_ch11 as c11, sounds_ch12 as c12, sounds_ch13 as c13
from sounds_ch13 import *
from dsp import *
S14 = {}
def snd(db, n=1, name=None):
    def d(f): S14[name or f.__name__] = ('ch14', n, db, f); return f
    return d
CHINA = [(1, 1, .2), (2.71, .6, .13), (5.2, .36, .08), (8.4, .2, .04)]                                            # a dinner plate
SILVER = [(1, 1, .95), (2.756, .55, .5), (5.404, .32, .28), (8.93, .18, .14)]                                     # a spoon on a hook
LID = [(1, 1, 1.0), (1.51, .7, .85), (2.4, .5, .55), (3.7, .3, .3), (5.1, .2, .16)]                               # a silver dome
STOVE = [(1, 1, .16), (1.47, .75, .13), (2.2, .5, .1), (3.3, .32, .07), (5.0, .2, .04)]                           # a black stove
FELT = [(1, 1, .09), (1.7, .6, .07), (2.6, .35, .05)]                                                             # a door that closes softly
def cabin_(x, a=.13, s=.45): return room(x, a, s, 4600, .008)                                                     # a corridor with carpet
def dine_(x, a=.2, s=1.4): return room(x, a, s, 5200, .025)                                                       # the dining hall
def deck14(x, a=.1, s=.8): return room(x, a, s, 5000, .03)                                                        # the bow, outside
def clink(b, t, f=1900, a=.6): b.add(t, modal(f, CHINA, a)); b.add(t, click(1.2, 2600, 12000, .5 * a))
def ting(b, t, n, a=.5): b.add(t, note(n, SILVER, a)); b.add(t, click(1.2, 4000, 14000, .35 * a))
def lid_(b, t, f=620, a=.7): b.add(t, modal(f, LID, a)); b.add(t, click(2, 1500, 9000, .5 * a))
def iron_(b, t, f=230, a=1.0): b.add(t, modal(f, STOVE, a)); b.add(t, thump(f * .7, f * .3, .06, .8 * a)); b.add(t, click(3, 900, 6500, .6 * a))
def chair_(b, t, a=.6, f=0): f = f or R(260, 360); b.add(t, creak(.11, 60, 110, TIMBER, .5 * a, .5)); b.add(t + .1, modal(f, WOOD, .9 * a)); b.add(t + .1, thump(f * .5, f * .24, .04, .6 * a)); b.add(t + .13, modal(f * 1.08, WOOD, .5 * a))
def silver9(b, t, L, gap=.08, a=.6): [ting(b, t + gap * i, n, a * (.8 + .06 * i)) for i, n in enumerate(L)]
def flame_(sec, a=1.0, f=900): return a * bp(noise(sec), 180, f) * (1 + .7 * np.sin(2 * np.pi * 11 * T(sec) + 2 * np.sin(2 * np.pi * 1.9 * T(sec)))) * 1.5
def plate(sec, p, F, br=.12): x = hollow(throat(sec, p, F, .012, br, 0, .5, slope=.8), (1250, 2350, 3700), .75); return x                      # a polite voice made of china
def pot(sec, p, F, br=.14): return hollow(throat(sec, p, F, .03, br, 6, .2, slope=.95), (250, 520, 1100), .95)                               # a worried voice in a silver bowl
def lady(sec, p, F, br=.1): return hollow(throat(sec, p, F, .014, br, 0, .5, slope=.95) + .5 * throat(sec, [(t, q * .5) for t, q in p], F, .02, br, 0, .5, slope=.95), (300, 640, 1250), .45)   # oak that speaks calmly
def tablev(sec, p, F): return boatv(sec, p, F, 7) + .3 * groan(sec, p[0][1] * .5, p[-1][1] * .5, .7)[:N(sec)]                                  # a table as long as a street
def rattle_(b, t, sec, n, a=.4, lo=1500, hi=2900): [clink(b, t + sec * (i + R(-.3, .3) + .5) / n, R(lo, hi), a * R(.5, 1)) for i in range(n)]
# =============================================================== 14-1 the welcome committee
@snd(-14.5, 2)
def plate_bows(v): b = Buf(1.5); b.add(0, rustle(.24, 700, 5200, 8, .7)); clink(b, .12, 1870, .7); clink(b, .16, 2240, .5); silver9(b, .2, (('F#5', 'A5', 'D6'), ('A5', 'D6', 'F#6'))[v], .075, .6); return cabin_(b.x)
@snd(-19, 2)
def mat_wipes(v): b = Buf(1.2); [b.add(t, bp(noise(.16), 500, (3600, 4200)[v]) * swell(.16, .4) * 1.5) for t in (0, .2, .4)]; b.add(.62, note('A5', SILVER, .3)); b.add(.72, note('D6', SILVER, .26)); return cabin_(b.x)
# =============================================================== 14-2 the galley
@snd(-15, 2)
def soup_cold(v): b = Buf(1.6); lid_(b, 0, (560, 600)[v], .5); b.add(.08, splash(b, .08, .6, .7) or np.zeros(1)); b.add(.1, slide(.5, 440, 262, (1, .4, .2), .2, .8)); b.add(.14, note('F5', MALLET, .4)); b.add(.27, note('E5', MALLET, .4)); b.add(.3, drops(.7, 14, lambda u: 1 - u, .6)); return cabin_(b.x)
@snd(-14.5, 2)
def soup_warm(v): b = Buf(1.8); lid_(b, 0, (620, 660)[v], .5); b.add(.08, splash(b, .08, .6, .7) or np.zeros(1)); [b.add(.2 + .1 * i, bubble(R(240, 420), 1.5, .09, .5)) for i in range(8)]; good9(b, .16, ('D5', 'F#5', 'A5', 'D6'), .08, .9); b.add(.1, air(1.2, [(0, 600, 0), (.5, 1600, 1), (1.2, 900, 0)], .5, .5)); return cabin_(b.x)
@snd(-18, 3)
def soup_heals(v): b = Buf(1.1); b.add(0, bubble((300, 340, 380)[v], 1.4, .1, .5)); ting(b, .05, ('A5', 'D6', 'F#6')[v], .5); ting(b, .15, ('D6', 'F#6', 'A6')[v], .36); return cabin_(b.x)
@snd(-16)
def stove_lights(v): b = Buf(1.7); iron_(b, 0, 250, .7); b.add(0, creak(.24, 60, 34, RUST, .6, .4)); [b.add(.34 + .13 * i, bp(noise(.07), 2200, 9000) * dec(.07, .02) * 1.6) for i in range(3)]; b.add(.74, whoosh(.5, 260, 1100, 700, .7, .3, 1.0)); b.add(.8, flame_(.8, .5) * np.linspace(.2, 1, N(.8))); return cabin_(b.x)
@snd(-12.5, 3)
def stove_burns(v): b = Buf(2.2); b.add(0, whoosh(.6, 200, 1300, 700, .8, .2, 1.8, .7)); b.add(.05, flame_(1.9, 1.0) * dec(1.9, .7)); iron_(b, .1, 210, .9); good9(b, .16, (('B4', 'D5', 'F#5'), ('D5', 'F#5', 'A5'), ('F#5', 'A5', 'D6'))[v], .09, 1.1); [b.add(R(.3, 1.8), click(1.4, 1800, 9000, R(.4, .9))) for i in range(12)]; return cabin_(b.x)
@snd(-14)
def tureen_warm(v): b = Buf(1.9); [b.add(.09 * i, bubble(R(210, 400), 1.6, .1, .7)) for i in range(12)]; lid_(b, .1, 640, .4); [lid_(b, .3 + .11 * i, 700, .16) for i in range(5)]; b.add(.2, pot(.5, [(0, 262), (.2, 349), (.5, 330)], [(0, HM), (.2, O), (.5, HM)]) * .5); good9(b, .3, ('F#5', 'A5', 'D6'), .09, .8); return cabin_(b.x)
# =============================================================== 14-3 eleven courses
@snd(-16, 3)
def course_served(v): b = Buf(1.2); lid_(b, 0, (580, 640, 700)[v], .7); clink(b, .14, 1750 + 160 * v, .7); b.add(.12, thump(180, 90, .03, .5)); return cabin_(b.x)
@snd(-12.5)
def lids_open(v): b = Buf(2.6); [lid_(b, .055 * i, 520 * 2 ** (i / 12), .55) for i in range(11)]; b.add(.0, whoosh(.9, 400, 2200, 1500, .5, .7, .9)); good9(b, .66, ('B4', 'D5', 'F#5', 'A5', 'D6'), .07, 1.0); return cabin_(b.x, .18, .8)
@snd(-14)
def lids_shut(v): b = Buf(1.7); [lid_(b, .06 * i, 980 / 2 ** (i / 12), .4) for i in range(11)]; [clink(b, .06 * i, R(1500, 2500), .3) for i in range(11)]; iron_(b, .72, 260, .7); return cabin_(b.x)
@snd(-15)
def trolley_warns(v): b = Buf(1.9); [b.add(t, modal(1568, HULLBELL, .5)) or b.add(t, click(2, 2500, 10000, .5)) for t in (0, .15, .3)]; b.add(.3, creak(1.3, 14, 40, RUST, .9, .7)); rattle_(b, .4, 1.2, 12, .3); b.add(.5, note('F5', MALLET, .35)); b.add(.7, note('E5', MALLET, .35)); return cabin_(b.x)
@snd(-12, 2)
def trolley_goes(v): b = Buf(2.2); u = lambda q: np.sin(np.pi * np.clip(q, 0, 1)) ** .7; b.add(0, rolls(1.8, 15, 150 + 12 * v, WOOD, .8, u)); b.add(0, creak(1.8, 26, 38, RUST, .8, .5)); rattle_(b, 0, 1.8, 26, .55); b.add(0, whoosh(1.6, 260, 1300, 420, .7, .5, 1.5)); [lid_(b, R(.1, 1.6), R(540, 800), .2) for i in range(8)]; return cabin_(b.x)
@snd(-15, 2)
def swing_door(v): b = Buf(1.5); [b.add(t, whoosh(.24, 300, 900, 400, .7, .5, a)) or b.add(t + .1, modal(150 + 12 * v, FELT, 1.1 * a)) or b.add(t + .1, thump(120, 60, .05, .8 * a)) for t, a in ((0, 1.1), (.3, .7), (.58, .45), (.84, .26))]; return cabin_(b.x)
@snd(-17)
def trolley_back(v): b = Buf(1.8); b.add(0, creak(1.4, 30, 13, RUST, .7, .3)); rattle_(b, 0, 1.3, 9, .28); b.add(.2, trumpet(.3, [(0, 392), (.3, 440)], [(0, HM), (.3, A)]) * .3); return cabin_(b.x)
@snd(-16, 3)
def too_full(v): b = Buf(1.3); b.add(0, man(.42, [(0, (150, 165, 180)[v]), (.14, (130, 142, 155)[v]), (.42, (98, 108, 118)[v])], [(0, U_), (.2, O), (.42, HM)]) * .7); [b.add(.26 + .11 * i, bubble(R(110, 190), .8, .1, .6)) for i in range(4)]; b.add(.5, note('F5', MALLET, .25)); return cabin_(b.x)
# =============================================================== 14-4 sixty doors
@snd(-16, 3)
def board_creaks(v): b = Buf(1.1); b.add(0, creak(.55, (24, 30, 19)[v], (60, 46, 72)[v], TIMBER, 1.3, .5)); b.add(.4, modal((210, 190, 235)[v], WOOD, .5)); return cabin_(b.x, .2, .8)
@snd(-15, 2)
def cabin_rattles(v): b = Buf(1.1); [b.add(.08 * i, modal((620, 680)[v] * R(.97, 1.03), KNOB, .5)) or b.add(.08 * i, click(2, 1500, 8000, .5)) for i in range(7)]; b.add(.1, man(.4, [(0, 110), (.2, 98), (.4, 104)], [(0, HM), (.4, HM)]) * .4); return cabin_(b.x)
@snd(-12.5, 2)
def cabin_opens(v): b = Buf(1.9); b.add(0, modal(700, KNOB, .7)); b.add(.06, creak(.5, 30, 90, RUST, .9, .4)); b.add(.4, thump(150, 60, .08, 1.2)); b.add(.4, modal(170, FELT, 1.2)); b.add(.46, trumpet(.6, [(0, (262, 247)[v]), (.15, (392, 370)[v]), (.6, 220)], [(0, HM), (.15, A), (.6, U_)], .2) * .8); bad(b, .3, 1.0); return cabin_(b.x, .2, .8)
# =============================================================== 14-5 the silver room
@snd(-16, 4)
def spoon_ting(v): b = Buf(1.7); ting(b, 0, ('D6', 'F#6', 'A6', 'B6')[v], .7); ting(b, .09, ('A6', 'B6', 'D7', 'F#7')[v], .4); return cabin_(b.x, .2, .9)
@snd(-13.5)
def spoon_two(v): b = Buf(2.6); [ting(b, .09 * i, n, .6) for i, n in enumerate(('D6', 'D6', 'F#6', 'F#6', 'A6', 'A6'))]; ting(b, .56, 'D7', .7); ting(b, .58, 'A6', .5); return cabin_(b.x, .24, 1.2)
@snd(-17, 2)
def drawer_rattles(v): b = Buf(1.1); [b.add(.09 * i, modal((330, 360)[v] * R(.97, 1.03), WOOD, .6)) or clink(b, .09 * i + .03, R(2400, 3600), .28) for i in range(6)]; return cabin_(b.x)
@snd(-14.5, 2)
def drawer_opens(v): b = Buf(1.5); b.add(0, bp(noise(.3), 400, 2800) * swell(.3, .7) * 1.2); b.add(.28, modal((250, 270)[v], WOOD, 1.0)); [ting(b, .3 + .05 * i, n, .34) for i, n in enumerate(('F#6', 'A6', 'D7', 'F#7'))]; return cabin_(b.x)
@snd(-17)
def ship_creaks(v): b = Buf(2.2); b.add(0, groan(1.9, 62, 78, 1.0)); b.add(.3, woodcreak(1.4, .9, 14, 30)); [ting(b, R(.3, 1.6), ('A6', 'B6', 'D7')[i % 3], .1) for i in range(5)]; return cabin_(b.x, .24, 1.2)
@snd(-13.5, 2)
def ship_rolls(v): b = Buf(2.6); b.add(0, groan(2.2, 55, (82, 74)[v], 1.4)); b.add(.1, whoosh(1.9, 180, 800, 300, .7, .5, 1.1)); rattle_(b, .3, 1.6, 18, .34, 2400, 4200); [b.add(.5 + .16 * i, bp(noise(.2), 1800, 8000) * swell(.2, .5) * .7) for i in range(6)]; return cabin_(b.x, .22, 1.1)
# =============================================================== 14-6 the lady and the wind
@snd(-14, 2)
def wind_turns(v): b = Buf(2.2); b.add(0, whoosh(1.8, 260, (1500, 1800)[v], 420, .6, .45, 1.4, 1.4, 1.4)); b.add(.3, flap(1.4, 9, 20, 900, 1.3, lambda u: np.sin(np.pi * np.clip(u, 0, 1)))); b.add(.5, note('A5', MALLET, .4)); b.add(.64, note('D6', MALLET, .4)); return deck14(b.x)
@snd(-15)
def lady_turns(v): b = Buf(1.9); b.add(0, woodcreak(1.5, 1.3, 20, 46)); b.add(0, groan(1.6, 73, 62, .9)); b.add(1.1, thump(110, 46, .1, 1.0)); b.add(1.1, modal(123, TIMBER, .9)); return deck14(b.x)
@snd(-13)
def behind_her(v): b = Buf(1.7); b.add(0, whoosh(.5, 600, 2600, 1400, .5, .7, 1.0)); good9(b, .1, ('B4', 'D5', 'F#5', 'A5', 'D6'), .065, 1.2); b.add(.1, woodcreak(.5, .8, 40, 70)); return deck14(b.x)
# =============================================================== 14-7 the log
@snd(-15)
def flame_low(v): b = Buf(1.6); b.add(0, flame_(1.4, .8, 700) * np.linspace(1, .15, N(1.4)) * (1 + .6 * np.sin(2 * np.pi * 6 * T(1.4)))); b.add(.1, note('A5', SILVER, .36)); b.add(.34, note('F5', SILVER, .4)); b.add(.5, note('E5', SILVER, .4)); return cabin_(b.x)
@snd(-13.5)
def flame_out(v): b = Buf(1.9); b.add(0, bp(noise(.5), 700, 5200) * dec(.5, .1) * 1.8); b.add(.02, slide(.9, 587, 165, (1, .4, .2), .3, .9, .004)); bad(b, .1, 1.1); b.add(.3, air(1.2, [(0, 2400, 1), (1.2, 500, 0)], .6, .7)); return cabin_(b.x, .2, .9)
@snd(-15)
def flame_on(v): b = Buf(1.6); b.add(0, bp(noise(.09), 2400, 9000) * dec(.09, .02) * 1.6); b.add(.05, whoosh(.5, 240, 1300, 800, .7, .3, 1.1)); b.add(.1, flame_(1.2, .7) * dec(1.2, .5)); good9(b, .1, ('D5', 'F#5', 'A5'), .08, .9); return cabin_(b.x)
@snd(-15, 2)
def window_rattles(v): b = Buf(1.7); [b.add(.075 * i, modal((880, 960)[v] * R(.96, 1.04), KNOB, .4 + .03 * i)) or b.add(.075 * i, modal(R(2200, 3000), CHINA, .2)) for i in range(16)]; b.add(0, whoosh(1.5, 260, 1100, 1700, .6, .9, 1.0)); return cabin_(b.x)
@snd(-13.5, 2)
def wind_held(v): b = Buf(1.5); b.add(0, whoosh(.7, 1700, 900, 300, .6, .2, 1.5)); canvas(b, .04, .9, (1.0, 1.1)[v]); b.add(.04, thump(150, 66, .08, 1.0)); good9(b, .12, ('D5', 'F#5', 'A5', 'D6'), .07, 1.0); return cabin_(b.x)
@snd(-12.5)
def wind_in(v): b = Buf(1.9); b.add(0, modal(160, FELT, 1.2)); b.add(0, whoosh(1.4, 400, 2200, 500, .7, .25, 2.0)); rattle_(b, .05, .8, 12, .4); bad(b, .14, 1.0); b.add(.2, flap(1.1, 22, 9, 700, .9, lambda u: 1 - u)); return cabin_(b.x)
@snd(-17)
def log_part(v): b = Buf(2.6); b.add(0, tone(2.2, 294, (1, .2, .4, .1, .12), 4.4, .003, .5, 1.2, .3, .003)); glass(b, .0, 'D6', .34); glass(b, .16, 'A6', .24); b.add(.2, man(.9, [(0, 131), (.3, 147), (.6, 139), (.9, 123)], [(0, HM), (.25, A), (.5, E_), (.9, HM)]) * .22); return cabin_(b.x, .26, 1.3)
@snd(-15)
def log_stops(v): b = Buf(1.8); b.add(0, tone(.8, curve([(0, 294), (.8, 220)], .8, True), (1, .2, .4, .1, .12), 4.4, .003, .02, .5, .34, .003)); b.add(0, man(.3, [(0, 139), (.3, 110)], [(0, A), (.3, HM)]) * .4); b.add(.24, slide(.7, 1175, 587, (1, .3), .16, .7)); b.add(.3, note('F5', LITHO, .3)); b.add(.46, note('E5', LITHO, .3)); return cabin_(b.x, .22, 1.0)
@snd(-13.5)
def log_done(v): b = Buf(4.2); b.add(0, tone(3.6, 294, (1, .25, .5, .12, .16), 4.2, .003, .6, 2.0, .3, .003)); b.add(.1, tone(3.4, 440, (1, .2, .3), 4.9, .003, .8, 1.9, .16, .003)); [glass(b, .18 * i, n, .4) for i, n in enumerate(('B5', 'D6', 'F#6', 'A6', 'D7'))]; good9(b, .9, ('D5', 'F#5', 'A5', 'D6'), .13, .9); return cabin_(b.x, .3, 1.8)
# =============================================================== 14-8 Silas
@snd(-19, 2)
def silas_goes(v): b = Buf(1.1); [b.add(.26 * i, thump((150, 160)[v], 80, .03, .6)) or b.add(.26 * i, modal(R(200, 240), WOOD, .4)) for i in range(3)]; b.add(0, note('A5', MALLET, .3)); b.add(.12, note('D6', MALLET, .3)); return cabin_(b.x)
@snd(-18)
def silas_waits(v): b = Buf(1.2); b.add(0, man(.26, [(0, 175), (.1, 196), (.26, 165)], [(0, HM), (.12, U_), (.26, HM)]) * .7); b.add(.3, bp(noise(.3), 900, 4600) * swell(.3, .5) * .8); return cabin_(b.x)
@snd(-15)
def silas_alone(v): b = Buf(1.6); b.add(0, man(.5, [(0, 196), (.15, 247), (.5, 185)], [(0, E_), (.2, O), (.5, HM)]) * .8); b.add(.1, note('F5', MALLET, .45)); b.add(.26, note('E5', MALLET, .45)); b.add(.5, woodcreak(.7, .8, 20, 34)); return cabin_(b.x, .22, 1.1)
@snd(-12.5)
def silas_there(v): b = Buf(3.0); b.add(0, modal(176, FELT, 1.0)); [ting(b, .13 * i, n, .55) for i, n in enumerate(('B5', 'D6', 'F#6', 'A6', 'D7'))]; good9(b, .2, ('B4', 'D5', 'F#5', 'A5', 'D6'), .12, 1.1); b.add(.7, man(.5, [(0, 147), (.2, 175), (.5, 131)], [(0, HM), (.2, A), (.5, HM)]) * .4); return dine_(b.x)
# =============================================================== 14-9 the table of sixty
@snd(-13, 3)
def chair_star(v): b = Buf(1.7); ting(b, 0, 'A6', .6); ting(b, .13, 'A6', .6); ting(b, .26, ('D7', 'E7', 'F#7')[v], .7); chair_(b, .05, .5, 300 + 24 * v); chair_(b, .3, .4, 320 + 24 * v); return dine_(b.x)
@snd(-12, 3)
def chairs_sit(v): b = Buf(2.2); [chair_(b, .05 * i, .75) for i in range(10)]; b.add(.5, thump(140, 60, .1, 1.1)); good9(b, .3, (('B4', 'D5', 'F#5', 'A5'), ('D5', 'F#5', 'A5', 'D6'), ('F#5', 'A5', 'D6', 'F#6'))[v], .07, 1.2); rattle_(b, .1, .6, 6, .3); return dine_(b.x)
@snd(-12.5, 2)
def chair_runs(v): b = Buf(1.6); [b.add(.075 * i, modal(R(260, 350), WOOD, 1.0)) or b.add(.075 * i, thump(150, 70, .03, .8)) for i in range(12)]; b.add(0, whoosh(1.1, 300, 1500, 500, .6, .6, 1.4)); bad(b, .06, .8); return dine_(b.x)
@snd(-10.5)
def table_kneels(v): b = Buf(3.6); b.add(0, groan(1.8, 73, 41, 1.6)); [chair_(b, .04 * i, .4) for i in range(18)]; b.add(.9, thump(90, 32, .34, 1.8, .05, 2.4)); b.add(.92, modal(98, MAST, 1.6)); rattle_(b, .95, 1.0, 26, .6); good9(b, .9, ('B4', 'D5', 'F#5', 'A5', 'D6'), .1, 1.4); [ting(b, 1.1 + .08 * i, n, .3) for i, n in enumerate(('A6', 'D7', 'F#7'))]; return dine_(b.x, .24, 1.8)
@snd(-13)
def chairs_rise(v): b = Buf(2.4); [chair_(b, .045 * i, .8) for i in range(24)]; b.add(.2, groan(1.6, 49, 73, 1.2)); b.add(.3, note('F5', MALLET, .5)); b.add(.5, note('E5', MALLET, .5)); return dine_(b.x)
@snd(-11.5)
def cloth_pulled(v): b = Buf(2.4); b.add(0, bp(noise(.9), 500, 6500) * swell(.9, .7) * 1.7); b.add(.2, whoosh(1.0, 300, 1900, 700, .7, .6, 1.7)); canvas(b, .82, 1.4, .9); rattle_(b, .3, 1.5, 40, .7); b.add(.9, crunch(.7, .16, 1700, 9000, 6, 1.2)); [clink(b, R(.9, 1.8), R(1400, 3200), .5) for i in range(16)]; return dine_(b.x)
@snd(-12)
def candles_flare(v): b = Buf(2.6); [b.add(.03 * i, whoosh(.3, 500, 2000, 900, .5, .3, .5)) for i in range(14)]; b.add(.3, flame_(1.8, 1.5, 1400) * np.linspace(.2, 1, N(1.8)) ** 1.3); b.add(.1, note('F5', LITHO, .5)); b.add(.34, note('E5', LITHO, .5)); return dine_(b.x)
@snd(-10.5)
def ring_closes(v): b = Buf(2.6); b.add(0, whoosh(.5, 300, 2600, 600, .8, .3, 2.2, .8)); b.add(.02, thump(110, 40, .2, 1.7, .04, 2.2)); b.add(0, flame_(1.6, 1.8, 2200) * dec(1.6, .4)); good9(b, .3, ('D5', 'F#5', 'A5', 'D6'), .08, 1.2); return dine_(b.x)
# =============================================================== story
@snd(-19)
def knives_sort(v): b = Buf(3.2); [b.add(t, modal(f, BLADE, .4)) or b.add(t, click(1.6, 2600, 11000, .5)) or clink(b, t + .05, f * .7, .12) for t, f in ((0, 2350), (.42, 2350), (.84, 2100), (1.26, 2100), (1.68, 1870), (2.1, 1870), (2.6, 1660))]; return room(lp(b.x, 5200), .4, 1.2, 3600, .05)
@snd(-20)
def clock_ticks(v): b = Buf(4.2); [b.add(i, modal((900, 760)[i % 2], WOOD, .7)) or b.add(i, click(2, 1800, 9000, .8)) for i in range(4)]; return cabin_(b.x, .24, 1.2)
@snd(-20)
def spoon_taste(v): b = Buf(1.4); clink(b, 0, 1500, .4); b.add(.24, bp(noise(.2), 900, 4200) * swell(.2, .7) * 1.1); b.add(.6, man(.4, [(0, 196), (.2, 220), (.4, 185)], [(0, HM), (.4, HM)]) * .5); return cabin_(b.x)
@snd(-20)
def snores(v):
    b = Buf(5.6); r = np.random.default_rng(14)
    for i in range(9):
        t = float(r.uniform(0, 3.4)); f = float(r.choice((73, 82, 98, 110, 123))); s = float(r.uniform(.9, 1.5)); x = throat(s, [(0, f), (s * .6, f * 1.1), (s, f * .9)], [(0, HM), (s * .5, O), (s, HM)], .3, .5, 24, .6) * swell(s, .55); b.add(t, x[:N(s)] * float(r.uniform(.2, .6))); b.add(t + s + .1, air(.6, [(0, 1700, 1), (.6, 700, 0)], .5, float(r.uniform(.1, .3))))
    return room(lp(b.x, 1700), .4, 1.0, 1900, .05)
@snd(-20)
def plate_down(v): b = Buf(1.4); clink(b, 0, 1420, .8); clink(b, .05, 1450, .3); b.add(0, thump(170, 90, .03, .6)); b.add(.3, bp(noise(.3), 900, 4200) * swell(.3, .5) * .4); return cabin_(b.x, .2, .8)
@snd(-17)
def door_polite(v): b = Buf(2.6); b.add(0, creak(.9, 22, 12, TIMBER, .7, .4)); b.add(1.0, modal(132, FELT, 1.4)); b.add(1.0, thump(100, 48, .09, 1.1)); b.add(1.24, modal(1040, KNOB, .4)); b.add(1.24, click(2, 1800, 8000, .5)); return dine_(b.x)
@snd(-20)
def page_turn(v): b = Buf(1.2); b.add(0, bp(noise(.5), 900, 7600) * swell(.5, .6) * 1.1); b.add(.42, flap(.3, 24, 10, 1700, .8, lambda u: 1 - u)); b.add(.56, thump(190, 110, .02, .4)); return cabin_(b.x)
@snd(-19)
def feast_hall(v):
    b = Buf(6.0); r = np.random.default_rng(140)
    for i in range(46):
        t = float(r.uniform(0, 5.0)); f = float(r.choice((131, 147, 175, 196, 220, 262, 294, 330))); s = float(r.uniform(.12, .4)); V = (A, O, E_, U_)[int(r.integers(4))]; b.add(t, throat(s, [(0, f), (s * .4, f * 1.12), (s, f * .92)], [(0, HM), (s * .4, V), (s, HM)], .03, .2, 0, .5) * float(r.uniform(.08, .3)))
    [clink(b, float(r.uniform(0, 5.4)), float(r.uniform(1500, 3000)), float(r.uniform(.05, .2))) for i in range(34)]; [ting(b, float(r.uniform(0, 5.0)), ('A6', 'B6', 'D7')[i % 3], .07) for i in range(8)]; return room(lp(b.x, 4200), .34, 1.7, 3600, .05)
@snd(-17)
def feast_laughs(v):
    b = Buf(3.6); r = np.random.default_rng(141)
    for i in range(9):
        t0 = float(r.uniform(0, .7)); f = float(r.choice((165, 196, 247, 294, 330, 392))); n = int(r.integers(4, 8)); [b.add(t0 + .17 * k, call(.13, [(0, f * 1.1 * .97 ** k), (.13, f * .9 * .97 ** k)], [(0, A), (.13, HM)], rough=.05) * .3 * .88 ** k) for k in range(n)]
    rattle_(b, .2, 2.4, 14, .14); return room(lp(b.x, 4600), .34, 1.6, 3600, .05)
# =============================================================== attacks
@snd(-13, 2)
def foe_forkknife(v): b = Buf(.9); b.add(0, whoosh(.2, 1500, 5200, 2600, .4, .5, .9)); [b.add(.12 + .11 * i, modal((2100, 2500)[i] * (1 + .05 * v), BLADE, .8)) or b.add(.12 + .11 * i, click(2, 2200, 12000, 1.0)) for i in range(2)]; clink(b, .26, 1700, .5); return cabin_(b.x)
@snd(-14.5, 2)
def foe_passsalt(v): b = Buf(1.1); [b.add(.09 * i, bp(noise(.07), 3000, 12000) * dec(.07, .02) * 1.8) for i in range(4)]; b.add(.05, whoosh(.6, 1400, 4600, 2400, .5, .5, 1.0)); clink(b, .02, (1900, 2050)[v], .5); return cabin_(b.x)
@snd(-13.5)
def foe_ohdear(v): b = Buf(1.5); b.add(0, pot(.5, [(0, 294), (.16, 349), (.5, 220)], [(0, O), (.2, E_), (.5, U_)]) * .8); lid_(b, .12, 600, .6); b.add(.2, splash(b, .2, .7, .9) or np.zeros(1)); b.add(.2, whoosh(.5, 400, 1500, 600, .6, .4, 1.2)); return cabin_(b.x)
@snd(-13)
def foe_eatsome(v): b = Buf(1.2); b.add(0, whoosh(.34, 380, 1500, 700, .6, .6, 1.3)); lid_(b, .26, 760, .8); b.add(.26, thump(170, 70, .08, 1.1)); b.add(.28, splash(b, .28, .4, 1.1) or np.zeros(1)); return cabin_(b.x)
@snd(-13, 2)
def foe_trythis(v): b = Buf(1.0); lid_(b, 0, (640, 700)[v], .5); b.add(.02, whoosh(.36, 500, 2200, 900, .5, .5, 1.2)); clink(b, .28, (1650, 1850)[v], 1.0); b.add(.28, thump(180, 84, .05, .9)); return cabin_(b.x)
@snd(-12.5)
def foe_onemore(v): b = Buf(1.7); [b.add(.17 * i, whoosh(.24, 500, 2000, 900, .5, .5, .9)) or clink(b, .17 * i + .14, 1500 + 190 * i, .9) or b.add(.17 * i + .14, thump(170, 80, .04, .7)) for i in range(5)]; return cabin_(b.x)
@snd(-12.5, 2)
def foe_hotplate(v): b = Buf(1.4); iron_(b, .1, (300, 330)[v], 1.0); b.add(0, whoosh(.3, 500, 1900, 800, .5, .6, 1.1)); b.add(.12, bp(noise(.9), 2400, 11000) * dec(.9, .24) * 1.4); clink(b, .12, 1700, .8); return cabin_(b.x)
@snd(-11)
def foe_coming14(v): return trolley_goes(0) * 1.0
@snd(-12, 2)
def foe_forward14(v): b = Buf(1.3); b.add(0, woodcreak(.4, 1.2, 30, 70)); b.add(.1, whoosh(.5, 260, 1300, 500, .7, .5, 1.7)); mast(b, .42, 1.4, (92, 86)[v]); b.add(.1, lady(.4, [(0, 196), (.1, 233), (.4, 185)], [(0, O), (.4, A)]) * .5); return deck14(b.x)
@snd(-12.5)
def foe_cloak14(v): b = Buf(1.4); b.add(0, flap(.9, 7, 15, 520, 1.3, lambda u: np.sin(np.pi * np.clip(u, 0, 1)))); b.add(0, whoosh(.9, 220, 1100, 420, .7, .5, 1.6)); canvas(b, .6, 1.2, .8); return deck14(b.x)
@snd(-11, 2)
def foe_bowwave(v): b = Buf(2.0); b.add(0, whoosh(1.5, 180, (1300, 1500)[v], 360, .9, .4, 2.2)); b.add(.05, bp(noise(1.6), 400, 5200) * swell(1.6, .35) * 1.5); b.add(.1, drops(1.6, 40, lambda u: 1 - u, 1.0)); b.add(.1, thump(100, 42, .16, 1.3)); return deck14(b.x)
@snd(-12)
def foe_lookahead(v): b = Buf(1.8); b.add(0, tone(1.2, curve([(0, 1568), (.06, 1175), (1.2, 1109)], 1.2, True), (1, .6, .4, .25, .15), 14, .012, .004, .9, .3, .005)); b.add(0, bp(noise(1.2), 1400, 8600) * swell(1.2, .15) * 1.0); b.add(0, lady(.7, [(0, 220), (.7, 233)], [(0, A), (.7, A)]) * .6); return deck14(b.x)
@snd(-12.5)
def foe_soupserved(v): b = Buf(2.0); lid_(b, 0, 420, 1.0); b.add(.1, whoosh(.7, 280, 1200, 420, .8, .5, 1.6)); [b.add(.24 + .12 * i, splash(b, .24 + .12 * i, .5, R(.6, 1.0)) or np.zeros(1)) for i in range(5)]; [b.add(.3 + .1 * i, bubble(R(180, 340), 1.4, .1, .7)) for i in range(8)]; return dine_(b.x)
@snd(-12)
def foe_pullchair(v): return chair_runs(0)
@snd(-11.5, 2)
def foe_silverrain(v): b = Buf(2.0); [b.add(t, modal(R(1900, 4200), BLADE, R(.3, .7))) or b.add(t, click(1.6, 2500, 13000, R(.5, 1.1))) or b.add(t, thump(R(170, 260), 110, .02, .4)) for t in sorted(R(0, 1.2) for i in range(26))]; b.add(0, whoosh(.9, 3600, 2200, 800, .5, .3, 1.0)); return dine_(b.x)
@snd(-11)
def foe_thecloth(v): return cloth_pulled(v)
@snd(-10.5, 2)
def foe_carving(v): b = Buf(1.9); b.add(0, creak(.4, 160, 240, BLADE, .6, .5)); b.add(.2, whoosh(.6, 500, 3000, 800, .6, .5, 2.0)); b.add(.56, modal((620, 660)[v], BLADE, 1.5)); b.add(.56, thump(120, 44, .14, 1.6, .03, 2.0)); b.add(.56, crunch(.4, .08, 260, 4200, 5, 1.2)); return dine_(b.x)
@snd(-10.5)
def foe_sitdown(v): b = Buf(2.2); b.add(0, tablev(.34, [(0, 98), (.34, 82)], [(0, I_), (.34, HM)]) * 1.0); b.add(.5, tablev(.6, [(0, 87), (.6, 58)], [(0, A), (.6, HM)]) * 1.2); b.add(.52, thump(86, 34, .26, 1.8, .04, 2.2)); mast(b, .52, 1.6, 60); [chair_(b, .5 + .03 * i, .6) for i in range(12)]; rattle_(b, .56, .8, 16, .5); return dine_(b.x)
# =============================================================== voices
def voice(nm, call_, hurt, end, db=-20): S14['v_' + nm] = ('ch14', 2, db, call_); S14['v_%s_hurt' % nm] = ('ch14', 2, db, hurt); S14['v_%s_end' % nm] = ('ch14', 1, db, end)
def with_(x, f): b = Buf(len(x) / SR + .5); b.add(0, x); f(b); return b.x
voice('cover_for_one', lambda v: on(cabin_(with_(cat(plate(.12, [(0, 392 + 16 * v), (.12, 440)], [(0, HM), (.12, E_)]), .03, plate(.2, [(0, 494 + 20 * v), (.2, 440)], [(0, A), (.2, HM)])), lambda b: clink(b, .02, 1900 + 120 * v, .3)))),
      lambda v: on(cabin_(with_(plate(.2, [(0, 587 + 24 * v), (.2, 440)], [(0, O), (.2, HM)]), lambda b: clink(b, 0, 2100 + 150 * v, .7)))),
      lambda v: on(cabin_(with_(cat(plate(.16, [(0, 440), (.16, 415)], [(0, O), (.16, HM)]), .04, plate(.4, [(0, 392), (.4, 262)], [(0, A), (.4, HM)]) * .8), lambda b: [clink(b, .3 + .05 * i, R(1500, 3200), .6 * .85 ** i) for i in range(8)]))))
voice('old_tureen', lambda v: on(cabin_(with_(cat(pot(.18, [(0, 233 + 10 * v), (.18, 277)], [(0, U_), (.18, O)]), .03, pot(.3, [(0, 294 + 10 * v), (.3, 220)], [(0, O), (.3, HM)])), lambda b: lid_(b, .02, 620, .16)))),
      lambda v: on(cabin_(with_(pot(.3, [(0, 349 + 16 * v), (.3, 233)], [(0, A), (.3, U_)]), lambda b: lid_(b, 0, 560 + 40 * v, .6)))),
      lambda v: on(cabin_(with_(cat(pot(.3, [(0, 294), (.3, 262)], [(0, O), (.3, E_)]), .05, pot(.6, [(0, 247), (.6, 147)], [(0, O), (.6, HM)]) * .8), lambda b: [lid_(b, .5 + .13 * i * .9 ** i, 520, .5 * .7 ** i) for i in range(6)]))))
voice('eleven_courses', lambda v: on(cabin_(with_(cat(trumpet(.1, [(0, 330 + 14 * v), (.1, 392)], [(0, HM), (.1, A)]), .02, trumpet(.12, [(0, 440 + 16 * v), (.12, 494)], [(0, E_), (.12, A)]), .02, trumpet(.22, [(0, 523 + 20 * v), (.22, 392)], [(0, O), (.22, HM)])), lambda b: lid_(b, 0, 700, .2)))),
      lambda v: on(cabin_(with_(trumpet(.26, [(0, 587 + 24 * v), (.26, 330)], [(0, A), (.26, U_)]), lambda b: rattle_(b, 0, .3, 6, .5)))),
      lambda v: on(cabin_(with_(cat(trumpet(.24, [(0, 392), (.24, 440)], [(0, A), (.24, O)]), .05, trumpet(.7, [(0, 440), (.7, 196)], [(0, A), (.7, HM)], .3)), lambda b: [lid_(b, .1 * i, 800 / 2 ** (i / 12), .3) for i in range(11)]))), -19)
voice('dame_promise', lambda v: on(deck14(cat(lady(.4, [(0, 196 + 10 * v), (.16, 220 + 10 * v), (.4, 196)], [(0, HM), (.16, A), (.4, O)]), .04, lady(.5, [(0, 233 + 10 * v), (.5, 175)], [(0, O), (.5, HM)])))),
      lambda v: on(deck14(with_(lady(.4, [(0, 294 + 14 * v), (.4, 196)], [(0, A), (.4, U_)]), lambda b: b.add(0, woodcreak(.4, .9, 40, 70))))),
      lambda v: on(deck14(cat(lady(.7, [(0, 220), (.3, 247), (.7, 196)], [(0, O), (.3, A), (.7, O)]), .06, lady(1.1, [(0, 196), (1.1, 147)], [(0, U_), (1.1, HM)], .2) * .8), .2, 1.4)), -18)
voice('table_of_sixty', lambda v: on(dine_(with_(tablev(1.0, [(0, 73 + 4 * v), (.3, 87), (1.0, 65)], [(0, HM), (.3, A), (1.0, O)]), lambda b: rattle_(b, .1, .8, 7, .24)))),
      lambda v: on(dine_(with_(tablev(.6, [(0, 98 + 5 * v), (.6, 65)], [(0, A), (.6, U_)]), lambda b: rattle_(b, 0, .4, 10, .5)))),
      lambda v: on(dine_(with_(cat(tablev(1.2, [(0, 82), (.4, 98), (1.2, 73)], [(0, O), (.4, A), (1.2, O)]), .1, tablev(1.4, [(0, 73), (1.4, 49)], [(0, U_), (1.4, HM)]) * .8), lambda b: [chair_(b, 1.2 + .07 * i, .5) for i in range(16)]), .26, 1.8)), -16.5)
# =============================================================== back from chapters 11 to 13
def back(src, *names):
    for n in names: S14[n] = ('ch14',) + src[n][1:]
def also(src, names): return [n for n in names if n not in src or back(src, n)]
V3 = lambda *L: tuple('v_%s%s' % (n, s) for n in L for s in ('', '_hurt', '_end'))
back(c6.S6, 'mat_glass')
MISS = also(c11.S11, ('foe_wrap11', 'foe_flapface', 'foe_squelch', 'foe_cry11', 'foe_beam11', 'foe_oarpoke', 'foe_tortoise', 'puddle_new', 'puff', 'lantern_on', 'lantern_off', 'hull_flips', 'hull_up') + V3('sternlamp', 'dampling', 'keelover'))
MISS += also(c12.S12, ('foe_mindbelow', 'foe_longkick', 'foe_afterme', 'foe_sharpturn', 'foe_swinground', 'foe_boomdown', 'ram_friends', 'ram_stops', 'ram_happy', 'boom_friend', 'boom_lies') + V3('headlong', 'mind_your_head'))
MISS += also(c13.S13, ('foe_pardon', 'foe_comeagain', 'foe_localthunder', 'foe_hail13', 'horn_catches', 'horn_back', 'horn_lost', 'echo_marks', 'echo_sounds', 'glass_warm', 'glass_cold', 'glass_gone') + V3('sayagain', 'sureglass'))
S2 = S14
HARD2 = tuple(n for n in S14 if n.startswith('foe_')) + ('table_kneels', 'ring_closes', 'cloth_pulled', 'chairs_sit', 'cabin_opens', 'echo_sounds')
