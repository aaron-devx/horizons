"""Sounds of chapter 16 "The Cold Road" (file ch16). Same format as sounds_ch15.py: S16[name] = (file, variants, loudness dB, function(variant)). build_ch16.py calculates them.
Four materials carry the chapter: dry snow (SNOW: grains and air, no ring, everything outside is short because snow swallows the echo), ice (ICE: thin, high, long), felt (the mittens: only soft thuds and very small voices) and old thick steel (BLADE16: the plough and the field kitchen).
Good news are open steps of D major on the small bell, bad news is F5 E5, as everywhere. The horn of the plough is a plain fifth, D3 A3; when it is content the fifth stands still, when it is afraid it slides.
The last block copies sounds that come back from older chapters, because a chapter loads only its own file."""
import sounds_ch6 as c6, sounds_ch13 as c13, sounds_ch14 as c14, sounds_ch15 as c15
from sounds_ch15 import *
from dsp import *
S16 = {}
def snd(db, n=1, name=None):
    def d(f): S16[name or f.__name__] = ('ch16', n, db, f); return f
    return d
ICE = [(1, 1, .24), (2.32, .6, .15), (4.25, .42, .09), (6.63, .24, .045), (9.1, .12, .02)]                          # an icicle
SHEET = [(1, 1, .5), (1.59, .7, .4), (2.63, .5, .24), (4.1, .3, .12), (6.3, .16, .06)]                              # a floor of ice that is thin
POT = [(1, 1, .5), (1.51, .75, .4), (2.31, .5, .26), (3.4, .36, .17), (4.9, .2, .08)]                              # the lid of a pot for forty people
SPLOW = [(1, 1, 1.5), (1.41, .8, 1.2), (2.23, .62, .8), (3.1, .5, .5), (4.6, .3, .24), (6.4, .2, .1)]              # the blade of the plough
MILE = [(1, 1, .11), (1.7, .7, .07), (2.9, .5, .04), (4.7, .3, .02)]                                               # a stone that weighs a ton
LOGW = [(1, 1, .09), (1.72, .7, .06), (2.9, .4, .035), (4.6, .2, .02)]                                             # a dry log
def still(x, a=.06, s=.5): return room(x, a, s, 2400, .012)                                                        # outside in the snow: hardly any echo
def shed_(x, a=.18, s=.7): return room(x, a, s, 4200, .012)                                                        # a shed of planks
def icehall(x, a=.32, s=2.2): return room(x, a, s, 5600, .03)                                                      # the lamp tunnel and the wall of ice
def gate_(x, a=.26, s=2.6): return room(x, a, s, 3200, .06)                                                        # in front of the big gate of Quench
def snow_(b, t, a=1.0, f=1.0): b.add(t, grains(.17, 520, lambda u: np.sin(np.pi * u ** .7), 900 * f, 5200 * f, .0022, 1.1 * a)); b.add(t, bp(noise(.15), 380 * f, 2100 * f) * swell(.15, .35) * 1.0 * a); b.add(t + .01, thump(96 * f, 48 * f, .035, .6 * a))
def powder(sec, a=1.0, hi=4200, pk=.25): return a * (bp(noise(sec), 300, hi) * swell(sec, pk, .8, 2.2) * 1.3 + grains(sec, 260, lambda u: (1 - u) ** 1.4, 1200, 7600, .0018, .6))    # snow that falls as dust
def whump(b, t, a=1.0, f=1.0): b.add(t, thump(74 * f, 32 * f, .2, 1.3 * a, .04, 2)); b.add(t, lp(noise(1.3), 620 * f) * dec(1.3, .26) * 2.2 * a); b.add(t + .02, powder(.9, .7 * a, 3400, .12))    # a heap of snow that lies down all at once
def felt(b, t, a=1.0, f=1.0): b.add(t, thump(170 * f, 82 * f, .03, .9 * a)); b.add(t, bp(noise(.07), 260, 1500) * dec(.07, .018) * 1.1 * a)
def ting(b, t, f=2300, a=1.0): b.add(t, modal(f, ICE, .6 * a)); b.add(t, click(1.2, 3500, 14000, .5 * a))
def crackle(b, t, sec, n, a=1.0, lo=900, hi=5200): [b.add(t + sec * (i + R(-.4, .4) + .5) / n, modal(R(lo, hi), ICE, R(.15, .5) * a)) or b.add(t + sec * (i + .5) / n, click(R(.8, 2), 2500, 14000, R(.3, .9) * a)) for i in range(n)]
def lid(b, t, f=310, a=1.0): b.add(t, modal(f, POT, a)); b.add(t, modal(f * 1.027, POT, .6 * a)); b.add(t, click(2.4, 1200, 8000, .9 * a)); b.add(t, thump(170, 80, .04, .7 * a))
def simmer(sec, a=1.0, n=14): b = Buf(sec); [b.add(R(0, sec * .92), bubble(R(150, 420), R(.4, 1.5), R(.05, .12), R(.2, .55) * a)) for _ in range(int(n * sec))]; return b.x
def steel(b, t, f=92, a=1.0): b.add(t, modal(f, SPLOW, a)); b.add(t, modal(f * 1.51, SPLOW, .5 * a)); b.add(t, click(4, 700, 6000, 1.0 * a)); b.add(t, thump(f * 1.2, f * .45, .12, a, .03, 2))
def chug(sec, r0=7, r1=7, a=1.0):                                                                                  # the engine of the plough: a slow old diesel
    n = N(sec); u = np.arange(n) / n; ph = 2 * np.pi * np.cumsum(r0 * (r1 / r0) ** u) / SR; e = np.clip(np.sin(ph), 0, 1) ** 2.2
    return a * (lp(bp(noise(sec), 60, 900), 520) * e * 3.0 + .55 * np.sin(2 * np.pi * np.cumsum(41 * (r1 / r0) ** (u * .3)) / SR) * (.45 + .55 * e) + .24 * bp(noise(sec), 900, 3200) * e ** 2) * np.minimum(1, np.minimum(u, 1 - u) * 12)
def horn_(sec, f=146.8, a=1.0, bend=1.0, fifth=True):                                                              # its horn
    c = curve([(0, f * .94), (.09, f), (sec * .7, f), (sec, f * bend)], sec, True); x = tone(sec, c, (1, .9, .8, .55, .5, .3, .22, .14, .1), 5.0, .002, .05, .18, .34, .002)
    if fifth: x = x + tone(sec, c * 1.4983, (1, .8, .6, .45, .3, .2, .12), 5.0, .002, .06, .18, .26, .002)
    return a * (hollow(x, (260, 520, 1040), .4) + bp(noise(sec), 700, 3600) * swell(sec, .12, .5, 1.2) * .22)
def mit(sec, p, F, br=.1): return throat(sec, p, F, .012, br, 0, .5, slope=.7)                                      # a mitten of felt that speaks: very small
def bigsnow(sec, p, F, a=1.0): return a * lp(hollow(throat(sec, p, F, .05, .9, 0, .5, slope=1.15), (120, 260, 540), .7), 1800)   # a bank of snow that speaks: nearly only breath
def rock_(sec, p, F, a=1.0): x = throat(sec, p, F, .06, .3, 26, .55, slope=.85); return a * (hollow(x, (150, 330, 700), .7) + .4 * grains(sec, 160, lambda u: np.sin(np.pi * u), 300, 1700, .006, .8)[:len(x)])  # a milestone that speaks
def cookv(sec, p, F, a=1.0): x = throat(sec, p, F, .02, .14, 17, .35, slope=.8); return a * hollow(x, (310, 468, 716), .75)                                                                         # a field kitchen that speaks, out of a pot
def plv(sec, p, F, a=1.0): x = throat(sec, p, F, .02, .2, 9, .4, slope=.72); return a * drive(hollow(x, (147, 294, 590), .8), 1.3)                                                                    # the plough speaks
def flag(b, t, a=1.0): b.add(t, flap(.22, 24, 16, 1100, .7 * a, lambda u: 1 - u))
# =============================================================== 16-1 the steps
@snd(-15.5, 3)
def boots_march(v): b = Buf(1.3); [snow_(b, .15 * i, .8 - .06 * i, (1, .92, 1.08)[v] * R(.94, 1.06)) or (i % 2 and ting(b, .15 * i + .04, (2100, 2350, 1900)[v] + 160 * i, .3)) for i in range(6)]; return still(b.x)
@snd(-12.5, 2)
def ice_slip(v): b = Buf(1.7); b.add(0, bp(noise(.5), 1600, 8200) * swell(.5, .35) * 1.1); b.add(0, slide(.42, (880, 784)[v], 1480, (1, .3, .14), .2, .8, .004)); b.add(.4, thump(130, 52, .08, 1.3)); crackle(b, .4, .4, 8, .9); bad(b, .5, .9); return still(b.x, .1)
@snd(-13, 3)
def heap_trapped(v): b = Buf(1.6); whump(b, 0, .9, (1, 1.1, .92)[v]); b.add(.12, bubble((620, 700, 560)[v], 1.2, .12, .7)); bell_(b, .16, (('D5', 'F#5', 'A5'), ('F#5', 'A5', 'D6'), ('A5', 'D6', 'F#6'))[v], .08, .8); return still(b.x)
# =============================================================== 16-2 the shed, the lamp and the logs
@snd(-15, 3)
def vote_asks(v): b = Buf(1.1); [b.add(.035 * i, mit(.2, [(0, f), (.12, f * 1.3), (.2, f * 1.22)], [(0, A), (.12, I_), (.2, I_)]) * .5) or felt(b, .02 + .035 * i, .5, 1.3) for i, f in enumerate(((620, 700, 590), (660, 740, 610), (580, 690, 640))[v])]; b.add(.26, click(2, 1200, 7000, .5)); return still(b.x)
@snd(-15, 3)
def vote_argues(v): b = Buf(1.8); [b.add(R(0, 1.05), mit(R(.09, .2), [(0, f), (.1, f * R(.8, 1.35)), (.2, f * R(.7, 1.0))], [(0, (A, E_, O)[i % 3]), (.1, (I_, U_, A)[i % 3]), (.2, HM)]) * R(.3, .6)) or felt(b, R(0, 1.1), .5, 1.4) for i, f in enumerate(R(480, 840) for _ in range(13))]; return still(b.x)
@snd(-14, 2)
def vote_no(v): b = Buf(1.6); [b.add(.03 * i, mit(.42, [(0, f), (.1, f * 1.1), (.42, f * .62)], [(0, HM), (.08, O), (.42, U_)]) * .55) for i, f in enumerate((620, 700, 560, 760))]; [felt(b, .4 + .07 * i, .9, 1.1) for i in range(5)]; bell_(b, .12, (('D5', 'A5', 'D6'), ('F#5', 'A5', 'D6'))[v], .09, .8); return still(b.x)
@snd(-13.5)
def lamp_low(v): b = Buf(2.0); b.add(0, bp(noise(1.3), 900, 5200) * np.clip(np.sin(2 * np.pi * 9 * T(1.3)) + .2, 0, 1) * np.linspace(1, .2, N(1.3)) * .6); b.add(.1, whoosh(1.2, 700, 380, 160, .6, .3, .8)); bad(b, .2, .8); return shed_(b.x)
@snd(-12)
def lamp_out16(v): b = Buf(2.6); b.add(0, whoosh(.5, 900, 420, 120, .7, .2, 1.5)); b.add(.12, bp(noise(1.4), 2400, 9000) * dec(1.4, .3) * .6); b.add(.3, whoosh(2.0, 160, 420, 130, .8, .5, 1.2)); b.add(.24, note('F4', PLUCK, .7)); b.add(.44, note('E4', PLUCK, .9)); return shed_(b.x, .24, 1.2)
def log_(b, t, f=180, a=1.0): b.add(t, modal(f, LOGW, a)); b.add(t, thump(f * .7, f * .34, .04, .8 * a)); b.add(t, click(2, 700, 4600, .5 * a))
@snd(-14.5, 3)
def log_taken(v): b = Buf(1.1); b.add(0, rustle(.18, 500, 3600, 6, .5)); log_(b, .07, (190, 210, 172)[v], .8); snow_(b, .02, .4); bell_(b, .14, (('A5',), ('B5',), ('D6',))[v], .1, .5); return shed_(b.x)
@snd(-13.5, 3)
def log_in(v): b = Buf(1.8); log_(b, 0, (170, 188, 158)[v], 1.0); log_(b, .11, 230, .5); b.add(.1, grains(1.3, 34, lambda u: 1 - .6 * u, 700, 4200, .003, 1.1)); b.add(.12, whoosh(.9, 220, 700, 260, .7, .4, 1.2)); bell_(b, .16, (('D5', 'F#5'), ('F#5', 'A5'), ('A5', 'D6'))[v], .1, .8); return shed_(b.x)
@snd(-12)
def stove_burns16(v): b = Buf(4.2); b.add(0, creak(.3, 60, 130, RUST, .7, .4)); b.add(.3, modal(230, POT, .8)); b.add(.32, whoosh(2.8, 130, 640, 240, .8, .35, 2.0)); b.add(.4, grains(3.4, 26, lambda u: 1 - .7 * u, 600, 4600, .0034, 1.3)); bell_(b, .5, ('D5', 'F#5', 'A5', 'D6', 'F#6'), .14, 1.0); [b.add(1.1 + .06 * i, mit(.5, [(0, f), (.2, f * 1.12), (.5, f)], [(0, HM), (.2, A), (.5, HM)]) * .3) for i, f in enumerate((440, 554, 659))]; return shed_(b.x, .22, 1.2)
# =============================================================== 16-3 the milestone
@snd(-13, 2)
def stone_runs(v): b = Buf(1.9); [b.add(t, modal((86, 94)[v], MILE, 1.2)) or b.add(t, thump(82, 34, .07, 1.3)) or snow_(b, t, .7, .8) for t in (0, .19, .37, .54, .7, .85, 1.0)]; return still(b.x, .1)
@snd(-12.5, 2)
def stone_misses(v): b = Buf(2.0); b.add(0, bp(noise(.6), 300, 2600) * swell(.6, .6) * 1.3); b.add(.34, thump(90, 34, .16, 1.5, .03, 2)); b.add(.35, modal(82, MILE, 1.2)); whump(b, .4, .6); b.add(.7, rock_(.5, [(0, (110, 98)[v]), (.5, 73)], [(0, O), (.5, U_)], .5)); return still(b.x, .1)
@snd(-11.5, 3)
def pole16_breaks(v): b = Buf(1.9); b.add(0, crunch(.3, .045, 500, 7000, 7, 1.4)); b.add(0, modal((240, 262, 222)[v], LOGW, 1.3)); b.add(.01, modal(86, MILE, 1.1)); b.add(.02, thump(92, 36, .14, 1.4, .03, 2)); log_(b, .42, 260, .5); log_(b, .56, 230, .3); bell_(b, .16, (('D5', 'A5'), ('F#5', 'D6'), ('A5', 'F#6'))[v], .1, .8); return still(b.x, .1)
@snd(-16, 2)
def pole16_rises(v): b = Buf(1.4); b.add(0, creak(.5, 40, 90, TIMBER, .8, .6)); b.add(.05, powder(.6, .5)); log_(b, .5, (200, 216)[v], .7); flag(b, .5, .6); return still(b.x)
@snd(-13, 2)
def seat_sits(v): b = Buf(2.6); b.add(0, modal(78, MILE, 1.2)); b.add(0, thump(76, 32, .16, 1.3, .04, 2)); snow_(b, .02, .8, .7); b.add(.3, rock_(1.3, [(0, 73), (.4, (92, 87)[v]), (1.3, 58)], [(0, HM), (.4, A), (1.3, HM)], .8)); bell_(b, .4, ('D5', 'F#5', 'A5', 'D6'), .12, .8); return still(b.x, .1)
@snd(-14.5, 2)
def seat_up(v): b = Buf(1.4); b.add(0, bp(noise(.4), 200, 1500) * swell(.4, .7) * 1.2); b.add(.34, modal(88, MILE, .8)); b.add(.36, rock_(.34, [(0, 82), (.34, (110, 104)[v])], [(0, HM), (.34, O)], .6)); return still(b.x)
# =============================================================== 16-4 the patrol under the ice
@snd(-15, 3)
def ice_hears(v): b = Buf(1.5); ting(b, 0, (2640, 2350, 2960)[v], .9); ting(b, .09, (3520, 3140, 3950)[v], .6); b.add(.14, throat(.5, [(0, (1100, 1000, 1200)[v]), (.5, 1480)], [(0, I_), (.5, EE)], .01, .5, 24, .4, slope=.9) * .3); b.add(.1, bp(noise(1.0), 4200, 11000) * swell(1.0, .7) * .3); return icehall(b.x)
@snd(-11.5, 3)
def ice_sticks(v): b = Buf(2.0); b.add(0, whoosh(.16, 1200, 3600, 2000, .6, .8, 1.2)); b.add(.1, thump(150, 52, .08, 1.3)); b.add(.1, crunch(.24, .04, 900, 9000, 6, 1.2)); ting(b, .1, (1760, 1570, 1980)[v], 1.4); [ting(b, .16 + .05 * i, R(2200, 4200), .35) for i in range(5)]; bell_(b, .22, (('D5', 'A5'), ('F#5', 'A5'), ('A5', 'D6'))[v], .09, .6); return icehall(b.x)
@snd(-15.5, 2)
def ice_climbs(v): b = Buf(1.5); crackle(b, 0, .5, 9, .6, 1800, 4800); b.add(.1, whoosh(.8, 500, 2400, 3600, .6, .6, .9)); ting(b, .8, (3140, 3520)[v], .6); return icehall(b.x)
@snd(-13.5, 3)
def icicle_shakes(v): b = Buf(1.5); [ting(b, .06 * i + R(0, .02), (2350, 2640, 2100)[v] * R(.94, 1.07), .22 + .05 * i) for i in range(16)]; b.add(0, bp(noise(1.0), 3600, 12000) * swell(1.0, .85) * .5); b.add(.2, note('F5', ICE, .3)); b.add(.6, note('E5', ICE, .35)); return icehall(b.x)
@snd(-11, 3)
def icicle_falls(v): b = Buf(2.4); b.add(0, whoosh(.2, 900, 3000, 1500, .6, .85, 1.5)); b.add(.16, thump(120, 40, .12, 1.5, .03, 2)); b.add(.16, crunch(.5, .06, 700, 9000, 7, 1.5)); ting(b, .16, (1320, 1175, 1480)[v], 1.5); crackle(b, .2, .9, 22, 1.0, 1300, 5600); return icehall(b.x)
@snd(-12, 2)
def patrol_hit(v): b = Buf(1.8); b.add(0, man(.42, [(0, (220, 247)[v]), (.1, 262), (.42, 147)], [(0, O), (.12, A), (.42, U_)]) * .8); b.add(0, thump(140, 60, .08, 1.0)); [snow_(b, .1 + .12 * i, .6) for i in range(3)]; ting(b, .02, 1760, .6); bad(b, .2, 1.0); return icehall(b.x, .24)
@snd(-12)
def patrol_there(v):
    b = Buf(3.6); [b.add(.012 * i, man(.36, [(0, f), (.1, f * 1.2), (.36, f * .9)], [(0, HM), (.1, O), (.36, A)]) * .4) for i, f in enumerate((131, 147, 165, 196, 247, 294))]
    [snow_(b, .5 + .3 * i, .7) or snow_(b, .515 + .3 * i, .5, 1.1) for i in range(4)]; b.add(1.8, tone(.5, 1760, (1, .3, .1), 18, .02, .01, .08, .16, .003)); b.add(1.8, bp(noise(.5), 2600, 6000) * swell(.5, .2) * .5); bell_(b, .3, ('D5', 'F#5', 'A5', 'D6', 'F#6'), .16, 1.0); return icehall(b.x)
# =============================================================== 16-5 the soup
@snd(-16, 3)
def bowl_fills(v): b = Buf(1.1); lid(b, 0, (330, 350, 310)[v], .4); b.add(.12, bp(noise(.5), 500, 2600) * swell(.5, .4) * .6); [b.add(.12 + .05 * i, bubble(200 + 36 * i, .7, .08, .5)) for i in range(8)]; b.add(.56, modal((980, 1040, 920)[v], ICE, .3)); return still(b.x, .08)
def bowl_(L, up): b = Buf(1.7); b.add(0, bubble(260, 1.4, .1, .8)); b.add(.08, modal(960, ICE, .4)); b.add(.12, cookv(.5, [(0, 196), (.18, 262 * up), (.5, 208)], [(0, HM), (.18, A), (.5, HM)], .5)); bell_(b, .16, L, .1, .8); return still(b.x, .08)
@snd(-14.5, 2)
def bowl_one(v): return bowl_((('D5', 'F#5', 'A5'), ('F#5', 'A5', 'D6'))[v], 1.0)
@snd(-13.5, 2)
def bowl_two(v): b = Buf(1.8); b.add(0, bubble(200, 1.6, .12, .8)); b.add(.06, whoosh(.7, 200, 900, 300, .7, .5, 1.3)); b.add(.1, throat(.5, [(0, 98), (.2, (147, 139)[v]), (.5, 110)], [(0, U_), (.2, A), (.5, O)], .05, .2, 24, .5, slope=.8) * .8); bad(b, .24, .7); return still(b.x, .08)
@snd(-14, 2)
def bowl_three(v): b = Buf(3.0); b.add(0, bubble(230, 1.0, .12, .7)); b.add(.2, throat(1.0, [(0, (196, 208)[v]), (.3, 247), (1.0, 131)], [(0, HM), (.35, A), (1.0, HM)], .02, .5, 0, .5, slope=1.0) * .6); whump(b, 1.05, .5); [b.add(1.4 + .7 * i, air(.6, [(0, 300, 0), (.3, 900, .7), (.6, 260, 0)], .7, .7)) for i in range(2)]; bell_(b, .3, ('A5', 'F#5', 'D5'), .2, .7); return still(b.x, .08)
@snd(-17, 2)
def pot_eats(v): b = Buf(1.2); lid(b, 0, (290, 310)[v], .4); b.add(.05, bp(noise(.3), 600, 3400) * swell(.3, .4) * .7); [b.add(.2 + .08 * i, bubble(R(200, 330), .8, .06, .4)) for i in range(5)]; return still(b.x, .08)
@snd(-13.5)
def pot_low(v): b = Buf(2.0); b.add(0, bp(noise(.9), 300, 2600) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 11 * T(.9)))) * .6 * np.linspace(1, .3, N(.9))); lid(b, .1, 262, .8); bad(b, .3, .9); b.add(.4, cookv(.6, [(0, 233), (.6, 165)], [(0, O), (.6, U_)], .5)); return still(b.x, .08)
@snd(-11.5)
def pot_ready(v): b = Buf(4.0); lid(b, 0, 294, 1.2); lid(b, .22, 330, .9); lid(b, .44, 392, 1.0); b.add(.3, simmer(2.8, .8)); b.add(.2, whoosh(2.2, 240, 1100, 500, .7, .3, 1.0)); bell_(b, .5, ('D5', 'F#5', 'A5', 'D6', 'F#6'), .13, 1.0); b.add(.7, cookv(1.0, [(0, 196), (.2, 294), (1.0, 220)], [(0, HM), (.3, A), (1.0, HM)], .6)); return still(b.x, .1)
# =============================================================== 16-6 the bank of snow
@snd(-13.5, 2)
def bank_looks(v): b = Buf(2.0); b.add(0, bp(noise(1.1), 90, 700) * swell(1.1, .6) * 1.8); b.add(0, powder(1.0, .6)); b.add(.3, bigsnow(.8, [(0, (98, 92)[v]), (.3, 131), (.8, 123)], [(0, HM), (.3, O), (.8, E_)], .9)); b.add(.5, note('A5', ICE, .4)); return still(b.x, .1)
@snd(-11, 3)
def bank_caught(v): b = Buf(2.0); whump(b, 0, 1.2, (1, 1.08, .94)[v]); b.add(.04, bigsnow(.5, [(0, 196), (.5, 110)], [(0, A), (.5, O)], 1.2)); bell_(b, .1, (('D5', 'F#5', 'A5'), ('F#5', 'A5', 'D6'), ('A5', 'D6', 'F#6'))[v], .07, 1.0); return still(b.x, .1)
@snd(-15, 2)
def bank_away(v): b = Buf(1.8); b.add(0, bigsnow(.7, [(0, (131, 123)[v]), (.7, 82)], [(0, HM), (.7, U_)], .8)); b.add(.2, bp(noise(1.0), 90, 600) * swell(1.0, .4) * 1.5); return still(b.x, .1)
@snd(-10.5)
def bank_turns(v): b = Buf(4.4); b.add(0, lp(noise(3.4), 360) * swell(3.4, .5) * 3.0); b.add(0, groan(3.0, 41, 55, 1.2)); b.add(.4, powder(2.6, 1.2)); whump(b, 1.9, 1.3, .8); b.add(1.2, bigsnow(1.9, [(0, 82), (.6, 123), (1.9, 73)], [(0, HM), (.6, A), (1.9, O)], 1.3)); b.add(2.0, note('F4', LITHO, .5)); b.add(2.3, note('E4', LITHO, .6)); return still(b.x, .14, 1.0)
# =============================================================== 16-7 where skills are loud
@snd(-14)
def snow_listens(v): b = Buf(2.6); b.add(0, lp(noise(2.0), 260) * swell(2.0, .6) * 1.6); b.add(.2, groan(1.8, 36, 44, .8)); [b.add(.3 + R(0, 1.3), powder(.3, .4)) for _ in range(5)]; b.add(.4, note('F5', MALLET, .4)); b.add(.62, note('E5', MALLET, .4)); return icehall(b.x, .2, 1.6)
@snd(-10)
def snow_comes(v): b = Buf(5.0); b.add(0, crunch(.3, .05, 300, 3000, 6, 1.2)); b.add(.1, lp(noise(4.2), 420) * swell(4.2, .45) * 4.0); b.add(.2, powder(3.8, 1.8, 3400, .5)); b.add(.1, groan(3.6, 33, 49, 1.6)); [b.add(R(.4, 3.0), thump(R(60, 90), 30, .16, R(.5, 1.0), .04, 2)) for _ in range(9)]; b.add(.0, note('F4', LITHO, .5)); b.add(.3, note('E4', LITHO, .6)); return icehall(b.x, .24, 2.2)
@snd(-11, 3)
def stripe_lands(v): b = Buf(1.9); b.add(0, whoosh(.24, 300, 1200, 500, .7, .9, 1.3)); whump(b, .16, 1.5, (1, .92, 1.1)[v]); return icehall(b.x, .2, 1.6)
# =============================================================== 16-8 the plough in the lane
@snd(-10.5, 2)
def plough_horn(v): b = Buf(2.6); b.add(0, horn_(.5, (146.8, 146.8)[v], 1.0)); b.add(.66, horn_(1.3, 146.8, 1.0, (1.0, .97)[v])); b.add(0, chug(2.4, 5, 7, .5)); return icehall(b.x, .22, 1.8)
@snd(-10.5, 2)
def plough_drives(v): b = Buf(3.0); b.add(0, chug(2.8, 7, 14, 1.2)); b.add(0, bp(noise(2.6), 700, 5200) * swell(2.6, .5) * 1.2); steel(b, .1, (92, 87)[v], .6); b.add(.2, powder(2.4, 1.2, 5200, .5)); return icehall(b.x, .2, 1.6)
@snd(-12, 3)
def plough_pushes(v): b = Buf(1.6); steel(b, 0, (104, 98, 110)[v], 1.0); whump(b, .03, .8); bell_(b, .12, (('D5', 'A5'), ('F#5', 'A5'), ('A5', 'D6'))[v], .08, .7); return icehall(b.x, .2, 1.4)
@snd(-11)
def plough_team(v): b = Buf(2.4); steel(b, 0, 82, 1.2); whump(b, .02, 1.1); b.add(.06, man(.5, [(0, 247), (.1, 294), (.5, 156)], [(0, A), (.5, O)]) * .5); bad(b, .2, 1.1); return icehall(b.x, .22, 1.6)
# =============================================================== 16-9 the plough
@snd(-13.5, 2)
def chock_taken(v): b = Buf(1.4); [log_(b, .09 * i, (210, 230)[v] - 14 * i, .8 - .1 * i) for i in range(4)]; b.add(.02, rope_(.4, 40, 80, .5)); bell_(b, .2, (('D5', 'A5', 'D6'), ('F#5', 'A5', 'D6'))[v], .09, .8); return gate_(b.x)
@snd(-10.5, 2)
def chock_under(v): b = Buf(3.2); [log_(b, .05 * i, 190 - 10 * i, 1.2) for i in range(4)]; b.add(.1, creak(.9, 60, 14, RUST, 1.6, .3)); steel(b, .12, (73, 78)[v], 1.2); b.add(.2, chug(1.6, 12, 3, 1.2)); b.add(1.0, whoosh(1.5, 1800, 900, 300, .7, .15, 1.2)); bell_(b, .3, ('D5', 'F#5', 'A5', 'D6', 'F#6'), .1, 1.1); return gate_(b.x)
@snd(-16)
def chock_hangs(v): b = Buf(1.4); b.add(0, rope_(.5, 70, 30, .7)); [log_(b, .4 + .1 * i, 220 + 12 * i, .5) for i in range(4)]; bell_(b, .5, ('A5', 'D6'), .1, .5); return gate_(b.x)
@snd(-12, 2)
def plough_lamp(v): b = Buf(2.4); b.add(0, click(4, 700, 5000, 1.2)); b.add(0, modal(210, POT, .7)); b.add(.06, tone(2.0, curve([(0, 196), (.5, 392), (2.0, 415)], 2.0, True), (1, .3, .5, .16, .2), 0, 0, .2, .4, .24, .004)); b.add(.1, bp(noise(1.9), 2600, 7400) * swell(1.9, .3) * .3); b.add(.1, chug(2.0, 6, 9, .5)); b.add(.4, note(('F5', 'F5')[v], MALLET, .3)); b.add(.56, note('E5', MALLET, .3)); return gate_(b.x)
@snd(-9.5, 2)
def plough_charges(v): b = Buf(2.8); b.add(0, horn_(.6, 146.8, .8, 1.06)); b.add(0, chug(2.6, 9, 20, 1.7)); b.add(.1, bp(noise(2.3), 600, 5400) * swell(2.3, .45) * 1.7); steel(b, .15, (87, 92)[v], .8); b.add(.2, powder(2.2, 1.6, 5600, .45)); return gate_(b.x, .2, 1.8)
@snd(-12.5, 2)
def plough_brakes(v): b = Buf(2.6); b.add(0, creak(1.1, 130, 30, RUST, 1.4, .25)); b.add(0, bp(noise(1.2), 1400, 7000) * swell(1.2, .2) * .9); steel(b, .7, (82, 78)[v], .7); b.add(.9, whoosh(1.3, 2200, 1000, 400, .7, .15, 1.0)); b.add(.6, chug(1.8, 9, 5, .6)); return gate_(b.x)
@snd(-13)
def plough_dark(v): b = Buf(4.4); b.add(0, chug(2.6, 7, 2, 1.0)); b.add(1.4, whoosh(2.0, 1500, 600, 200, .7, .12, 1.0)); b.add(.0, horn_(.9, 146.8, .4, .86, False)); b.add(2.4, tone(1.8, 196, (1, .3, .4), 0, 0, .3, 1.0, .14, .003)); b.add(2.0, bp(noise(2.2), 160, 800) * swell(2.2, .5) * .3); return gate_(b.x, .3, 2.8)
@snd(-13)
def one_step(v): b = Buf(2.8); snow_(b, 0, 1.4, .92); b.add(.02, thump(80, 38, .09, 1.0)); b.add(.6, note('D5', SMALLB, .8)); b.add(.6, note('D4', LITHO, .24)); return gate_(b.x, .32, 2.8)
@snd(-11.5)
def seven_steps(v): b = Buf(6.0); [snow_(b, .36 * i, 1.1 - .04 * i, R(.9, 1.1)) for i in range(7)]; [b.add(.36 * i + .02, note(n, SMALLB, .62)) for i, n in enumerate(('D5', 'E5', 'F#5', 'A5', 'B5', 'D6', 'F#6'))]; b.add(2.9, horn_(1.6, 146.8, .5)); b.add(3.3, creak(2.0, 12, 26, RUST, .7, .5)); b.add(3.3, groan(2.2, 49, 65, .6)); return gate_(b.x, .3, 2.8)
# =============================================================== story
@snd(-16)
def vote_thumb(v): b = Buf(1.4); [b.add(.03 * i, mit(.3, [(0, f), (.12, f * 1.2), (.3, f)], [(0, HM), (.1, A), (.3, I_)]) * .5) for i, f in enumerate((587, 659, 740, 554, 698))]; [felt(b, .3 + .02 * i, .7, 1.1 + .1 * i) for i in range(3)]; return still(b.x)
@snd(-15.5)
def mittens_home(v): b = Buf(2.8); [felt(b, .06 + .17 * i, .8, R(.9, 1.3)) for i in range(9)]; [b.add(.2 + .22 * i, mit(.24, [(0, f), (.1, f * 1.25), (.24, f * 1.1)], [(0, HM), (.1, A), (.24, I_)]) * .4) for i, f in enumerate((587, 659, 740, 880, 988))]; bell_(b, 1.4, ('D5', 'F#5', 'A5', 'D6'), .13, .8); return still(b.x)
@snd(-16)
def stone_steps(v): b = Buf(2.4); [b.add(t, modal(84, MILE, .9)) or snow_(b, t, .8, .8) or b.add(t, thump(74, 32, .08, .9)) for t in (.1, .5, .84)]; b.add(1.3, rock_(.5, [(0, 82), (.5, 73)], [(0, HM), (.5, HM)], .4)); return still(b.x, .08)
@snd(-15)
def sits_down(v): b = Buf(2.6); b.add(0, rustle(.4, 300, 2200, 5, .7)); snow_(b, .3, 1.0, .8); b.add(.4, thump(90, 42, .09, .9)); b.add(.7, throat(1.2, [(0, 247), (.3, 262), (1.2, 165)], [(0, HM), (.3, A), (1.2, HM)], .015, .5, 0, .5, slope=1.0) * .5); return still(b.x, .06)
@snd(-15)
def lid_claps(v): b = Buf(2.6); [lid(b, t, f, a) for t, f, a in ((.0, 330, .7), (.18, 294, .5), (.62, 330, .8), (.8, 294, .6), (1.24, 350, .9))]; b.add(0, creak(2.2, 8, 9, RUST, .5, .5)); [snow_(b, .3 * i, .4) for i in range(7)]; return lp(still(b.x, .2, 1.0), 5200)
@snd(-17)
def snow_sigh(v): b = Buf(3.4); b.add(0, bigsnow(2.4, [(0, 98), (.7, 117), (2.4, 65)], [(0, HM), (.7, A), (2.4, U_)], 1.0)); b.add(.6, powder(2.2, .4)); return still(b.x, .12, 1.0)
@snd(-13)
def snow_lies_down(v): b = Buf(5.0); b.add(0, lp(noise(3.6), 300) * swell(3.6, .55) * 2.2); b.add(.3, bigsnow(2.4, [(0, 110), (.8, 131), (2.4, 58)], [(0, HM), (.8, O), (2.4, HM)], .9)); whump(b, 2.3, 1.3, .8); b.add(2.5, powder(2.2, .9, 3000, .1)); bell_(b, 2.7, ('D5', 'A5', 'D6'), .3, .4); return still(b.x, .14, 1.2)
@snd(-17)
def phone_hums(v): b = Buf(2.6); [b.add(t, bp(noise(.62), 90, 300) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 27 * T(.62)))) * 1.0) or b.add(t, modal(520, KNOB, .14)) for t in (0, .9)]; [b.add(1.7 + .12 * i, note(n, MALLET, .5)) for i, n in enumerate(('A5', 'D6'))]; return still(b.x, .06)
@snd(-13)
def plough_sighs(v): b = Buf(6.0); b.add(0, chug(3.6, 6, 1.6, .9)); b.add(.3, horn_(1.8, 146.8, .5, 1.0)); b.add(1.9, whoosh(3.0, 1300, 700, 240, .7, .15, 1.1)); b.add(2.6, plv(1.8, [(0, 110), (.6, 123), (1.8, 73)], [(0, HM), (.6, A), (1.8, HM)], .5)); bell_(b, 2.4, ('D5', 'F#5', 'A5'), .3, .5); return gate_(b.x, .3, 2.8)
@snd(-15)
def window_opens(v): b = Buf(2.2); b.add(0, modal(700, KNOB, .5)); b.add(.08, creak(.5, 44, 96, TIMBER, .9, .5)); b.add(.12, crunch(.2, .03, 1400, 9000, 5, .5)); [ting(b, .3 + .07 * i, R(2300, 3900), .3) for i in range(5)]; b.add(.5, thump(150, 80, .04, .7)); b.add(.6, powder(1.0, .4)); return gate_(b.x, .3, 2.4)
# =============================================================== attacks
@snd(-14, 3)
def foe_snownudge(v): b = Buf(1.1); snow_(b, 0, .8); b.add(.06, whoosh(.32, 260, 900, 360, .7, .6, 1.4)); whump(b, .2, .6, (1.1, 1.2, 1.0)[v]); return still(b.x)
@snd(-15, 2)
def foe_sameboots(v): b = Buf(1.2); [snow_(b, .2 * i, .8, (1, .94)[v]) or ting(b, .2 * i + .03, 1980 + 220 * i, .3) for i in range(4)]; return still(b.x)
@snd(-13.5, 2)
def foe_favour(v): b = Buf(1.3); [b.add(.022 * i, mit(.34, [(0, f), (.12, f * 1.28), (.34, f * 1.16)], [(0, A), (.12, I_), (.34, I_)]) * .5) for i, f in enumerate(((587, 659, 740, 523, 830), (554, 698, 784, 494, 880))[v])]; [felt(b, .12 + .03 * i, .9, 1.1) for i in range(5)]; b.add(.16, whoosh(.4, 400, 1500, 600, .7, .4, 1.1)); return still(b.x)
@snd(-13.5, 2)
def foe_order16(v): b = Buf(1.4); [ting(b, .09 * i, (2350, 2640)[v] * (1 + .06 * i), .3 + .1 * i) for i in range(6)]; b.add(0, bp(noise(1.0), 3200, 12000) * swell(1.0, .9) * .7); return icehall(b.x)
@snd(-13, 2)
def foe_remark(v): b = Buf(1.2); b.add(0, throat(.24, [(0, (1175, 1320)[v]), (.1, 1568), (.24, 1100)], [(0, I_), (.12, EE), (.24, I_)], .01, .5, 0, .5, slope=.8) * .5); b.add(.1, whoosh(.3, 1500, 5200, 2400, .5, .5, 1.3)); ting(b, .14, 2960, 1.0); ting(b, .2, 3950, .6); return icehall(b.x)
@snd(-12.5, 2)
def foe_lidclap(v): b = Buf(1.4); b.add(0, whoosh(.24, 300, 1100, 500, .7, .8, 1.2)); lid(b, .16, (262, 247)[v], 1.4); lid(b, .3, 330, .6); b.add(.18, bubble(180, 1.2, .14, .7)); return still(b.x, .1)
@snd(-12.5, 2)
def foe_ishot(v): b = Buf(1.9); lid(b, 0, 294, .6); b.add(.06, whoosh(1.2, 400, 2600, 900, .8, .25, 1.6)); b.add(.1, bp(noise(1.3), 2400, 9000) * swell(1.3, .2) * .7); b.add(.1, simmer(1.4, 1.0, 26)); return still(b.x, .1)
@snd(-11.5, 2)
def foe_ninemore(v): b = Buf(1.7); b.add(0, rock_(.4, [(0, (98, 104)[v]), (.4, 82)], [(0, HM), (.4, O)], .7)); [b.add(t, modal(86, MILE, 1.2)) or b.add(t, thump(84, 34, .08, 1.3)) for t in (.3, .46, .6, .73, .85, .96)]; b.add(.3, bp(noise(1.0), 300, 2600) * swell(1.0, .7) * 1.2); return still(b.x, .1)
@snd(-12, 2)
def foe_haveaseat(v): b = Buf(1.7); b.add(0, whoosh(.7, 700, 300, 120, .7, .6, 1.2)); b.add(.62, thump(76, 28, .22, 1.6, .04, 2)); b.add(.62, modal(78, MILE, 1.4)); whump(b, .64, .8); return still(b.x, .1)
@snd(-13, 2)
def foe_longway(v): b = Buf(1.7); b.add(0, rock_(.9, [(0, (82, 87)[v]), (.4, 104), (.9, 78)], [(0, O), (.4, A), (.9, U_)], .7)); b.add(.2, whoosh(1.1, 200, 900, 400, .8, .5, 1.6)); b.add(.3, powder(1.0, .7)); return still(b.x, .1)
@snd(-12.5, 2)
def foe_shrug(v): b = Buf(1.6); b.add(0, bigsnow(.6, [(0, (110, 104)[v]), (.25, 147), (.6, 92)], [(0, HM), (.25, A), (.6, HM)], 1.0)); b.add(.2, whoosh(.6, 160, 620, 260, .8, .5, 1.8)); whump(b, .46, 1.0); return still(b.x, .1)
@snd(-12.5, 2)
def foe_isnothing(v): b = Buf(2.0); b.add(0, bigsnow(1.0, [(0, 123), (.3, (131, 139)[v]), (1.0, 82)], [(0, HM), (.4, O), (1.0, U_)], 1.1)); b.add(.3, powder(1.5, 1.2, 3600, .5)); b.add(.3, lp(noise(1.5), 420) * swell(1.5, .6) * 1.8); return still(b.x, .12)
@snd(-11.5, 2)
def foe_shove16(v): b = Buf(1.7); b.add(0, bigsnow(.34, [(0, 131), (.34, 185)], [(0, HM), (.34, A)], 1.0)); b.add(.16, lp(noise(1.1), 560) * swell(1.1, .35) * 3.0); b.add(.2, thump(80, 32, .2, 1.4, .04, 2)); b.add(.2, powder(1.2, 1.0)); return still(b.x, .1)
@snd(-10.5, 2)
def foe_winters16(v): b = Buf(2.6); b.add(0, bigsnow(1.6, [(0, 87), (.5, (147, 139)[v]), (1.6, 73)], [(0, O), (.5, A), (1.6, O)], 1.4)); b.add(.2, lp(noise(2.0), 700) * swell(2.0, .4) * 3.2); b.add(.2, powder(2.1, 1.5, 4600, .35)); b.add(.1, groan(1.9, 41, 55, .8)); return still(b.x, .14, 1.0)
@snd(-11, 2)
def foe_bladedown(v): b = Buf(2.0); b.add(0, creak(.3, 40, 90, RUST, .9, .6)); b.add(.12, whoosh(.36, 500, 1500, 300, .7, .8, 1.4)); steel(b, .4, (87, 92)[v], 1.4); b.add(.41, crunch(.5, .06, 500, 6000, 6, 1.0)); return gate_(b.x, .2, 1.8)
@snd(-12, 2)
def foe_toside(v): b = Buf(1.9); b.add(0, horn_(.34, (220, 196)[v], .6, 1.0, False)); b.add(.2, bp(noise(1.2), 500, 5000) * swell(1.2, .4) * 1.5); b.add(.22, powder(1.4, 1.5, 5400, .4)); steel(b, .24, 110, .5); return gate_(b.x, .18, 1.4)
@snd(-10.5, 2)
def foe_clearahead(v): b = Buf(2.6); b.add(0, horn_(.9, 146.8, .9, 1.05)); b.add(.2, chug(2.2, 8, 17, 1.4)); b.add(.4, bp(noise(1.9), 600, 5000) * swell(1.9, .6) * 1.1); return gate_(b.x, .2, 1.8)
@snd(-10.5, 2)
def foe_turnplace(v): b = Buf(2.4); b.add(0, creak(1.4, 26, 70, RUST, 1.3, .6)); b.add(0, chug(1.9, 10, 16, 1.2)); b.add(.3, whoosh(1.6, 260, 1300, 300, .8, .5, 1.9)); steel(b, 1.0, (92, 98)[v], .9); return gate_(b.x, .2, 1.8)
@snd(-10)
def foe_goodmorning(v): b = Buf(3.6); b.add(0, horn_(.6, 146.8, 1.0)); b.add(.8, horn_(1.9, 220, 1.1)); b.add(.8, whoosh(1.8, 200, 1600, 400, .8, .3, 1.6)); steel(b, .8, 73, .6); return gate_(b.x, .3, 2.6)
# =============================================================== what a hit on snow sounds like
@snd(-18.5, 3)
def mat_snow(v): b = Buf(.5); snow_(b, 0, 1.2, (1, 1.12, .9)[v]); b.add(0, lp(noise(.2), 700) * dec(.2, .05) * 1.4); b.add(.03, powder(.36, .6)); return b.x
# =============================================================== voices
def voice(nm, call_, hurt, end, db=-20): S16['v_' + nm] = ('ch16', 2, db, call_); S16['v_%s_hurt' % nm] = ('ch16', 2, db, hurt); S16['v_%s_end' % nm] = ('ch16', 1, db, end)
def hood(sec, p, F, a=1.0): return a * lp(throat(sec, p, F, .02, .5, 0, .5, slope=1.0), 2600)                       # the followfoot: a voice under a blue cap
voice('followfoot', lambda v: on(still(with_(hood(.42, [(0, 220 + 12 * v), (.16, 277 + 12 * v), (.42, 247)], [(0, HM), (.2, O), (.42, HM)]), lambda b: snow_(b, .02, .5)))),
      lambda v: on(still(with_(hood(.3, [(0, 330 + 16 * v), (.3, 208)], [(0, O), (.3, U_)]), lambda b: snow_(b, 0, .6)))),
      lambda v: on(still(with_(hood(1.1, [(0, 262), (.3, 294), (1.1, 147)], [(0, HM), (.3, A), (1.1, HM)]), lambda b: whump(b, .7, .5)))), -20)
voice('committen', lambda v: on(still(cat(mit(.12, [(0, 659 + 40 * v), (.12, 784)], [(0, HM), (.12, A)]), .03, mit(.14, [(0, 740 + 40 * v), (.14, 880)], [(0, E_), (.14, I_)])))),
      lambda v: on(still(mit(.2, [(0, 988 + 60 * v), (.2, 622)], [(0, I_), (.2, U_)]))),
      lambda v: on(still(cat(mit(.16, [(0, 784), (.16, 698)], [(0, A), (.16, HM)]), .05, mit(.4, [(0, 659), (.4, 440)], [(0, O), (.4, U_)])))), -21)
def thin(sec, p, F): return throat(sec, p, F, .01, .7, 0, .5, slope=.85)
voice('eavesdrop', lambda v: on(icehall(with_(cat(thin(.1, [(0, 1046), (.1, 1175 + 60 * v)], [(0, EE), (.1, I_)]), .04, thin(.2, [(0, 1175), (.2, 1396 + 70 * v)], [(0, I_), (.2, EE)])), lambda b: ting(b, .1, 2960, .3)))),
      lambda v: on(icehall(with_(thin(.2, [(0, 1568 + 80 * v), (.2, 1046)], [(0, EE), (.2, I_)]), lambda b: ting(b, 0, 2350, .5)))),
      lambda v: on(icehall(with_(thin(.6, [(0, 1396), (.6, 784)], [(0, EE), (.6, U_)]), lambda b: crackle(b, .3, .8, 14, .8)))), -21)
voice('brimful', lambda v: on(still(with_(cookv(.62, [(0, 175 + 10 * v), (.2, 262), (.62, 220)], [(0, HM), (.2, A), (.62, HM)]), lambda b: lid(b, .5, 330, .3)))),
      lambda v: on(still(with_(cookv(.34, [(0, 294 + 14 * v), (.34, 196)], [(0, O), (.34, U_)]), lambda b: lid(b, 0, 294, .4)))),
      lambda v: on(still(with_(cookv(1.1, [(0, 262), (.3, 247), (1.1, 131)], [(0, A), (.3, O), (1.1, HM)]), lambda b: lid(b, .9, 262, .8)))), -19)
voice('still_nine', lambda v: on(still(rock_(.62, [(0, 82 + 5 * v), (.2, 98), (.62, 78)], [(0, HM), (.2, O), (.62, HM)]), .1)),
      lambda v: on(still(rock_(.36, [(0, 123 + 6 * v), (.36, 82)], [(0, A), (.36, HM)]), .1)),
      lambda v: on(still(with_(rock_(1.5, [(0, 98), (.5, 104), (1.5, 58)], [(0, O), (.5, A), (1.5, HM)]), lambda b: b.add(1.2, thump(70, 30, .2, .8, .04, 2))), .1)), -17)
voice('cold_shoulder', lambda v: on(still(bigsnow(.9, [(0, 92 + 6 * v), (.3, 123), (.9, 78)], [(0, HM), (.3, O), (.9, HM)], 1.2), .1)),
      lambda v: on(still(with_(bigsnow(.5, [(0, 156 + 8 * v), (.5, 98)], [(0, A), (.5, U_)], 1.2), lambda b: snow_(b, 0, .8)), .1)),
      lambda v: on(still(with_(bigsnow(2.4, [(0, 117), (.7, 131), (2.4, 55)], [(0, O), (.7, A), (2.4, HM)], 1.2), lambda b: whump(b, 1.6, 1.0, .8)), .14, 1.0)), -17)
voice('faithful_plough', lambda v: on(gate_(with_(plv(.8, [(0, 98 + 6 * v), (.24, 147), (.8, 110)], [(0, HM), (.24, A), (.8, O)]), lambda b: b.add(0, chug(.9, 7, 7, .3))), .2, 1.6)),
      lambda v: on(gate_(with_(plv(.44, [(0, 196 + 10 * v), (.44, 110)], [(0, A), (.44, O)]), lambda b: steel(b, 0, 110, .3)), .2, 1.4)),
      lambda v: on(gate_(cat(plv(.7, [(0, 147), (.7, 123)], [(0, O), (.7, HM)]), .2, plv(1.7, [(0, 131), (.5, 147), (1.7, 73)], [(0, HM), (.5, A), (1.7, HM)]) * .8), .28, 2.6)), -17)
# =============================================================== back from older chapters
def back(src, *names):
    for n in names: S16[n] = ('ch16',) + src[n][1:]
back(c6.S6, 'mat_glass')
S2 = S16
HARD2 = tuple(n for n in S16 if n.startswith('foe_') and n not in ('foe_sameboots', 'foe_order16')) + ('pole16_breaks', 'bank_caught', 'stripe_lands', 'icicle_falls', 'ice_sticks', 'chock_under', 'plough_pushes', 'plough_team', 'plough_charges')
