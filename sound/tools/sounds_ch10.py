"""Sounds of chapter 10 "The Struck Name" (file ch10). Same format as sounds_ch9.py: S10[name] = (file, variants, loudness dB, function(variant)). build_ch10.py calculates them.
Four places: a stone back stair, a room full of paper strips, wet roofs, an office with a red pen. The heels of the Examiner are the clock of the chapter: one dry click on stone, always the same pitch.
Her pen scratches (a steel nib on thick paper) and its ink is thick. No Such Person is only paper: many thin voices that never have the same height. The Great Seal is an iron press that barks like an animal.
Good news are open steps of B minor that end in D (B D F# A D), bad news is always F5 E5. The last block copies the sounds of enemies that come back from the chapters 6 to 9, because a chapter loads only its own file."""
import sounds_ch2 as c2, sounds_ch34 as c3, sounds_ch5 as c5, sounds_ch6 as c6, sounds_ch7 as c7, sounds_ch8 as c8, sounds_ch9 as c9
from sounds_ch9 import *
from sounds_ch9 import DRAWER, LABEL, CAST, arch, label, runs, stop9, wax, wheels, good9, cards, dog
from sounds_ch8 import cloth8, coin8, BRONZE, COIN, clonk
from sounds_ch7 import LOG, FLAP7, wings, bites, shine, good, bad, fold, ironbox, whisper
from sounds_ch6 import rustle, sheet, stamp, dingd, steps, boxy, DESK, many, oldstone
from sounds_ch5 import seq, teeth, call, man, captain, lamp
from sounds_ch34 import cat, feet, grind, rockslide, rope_pull, hollow, pipe_, hill, ROCK, BRASS, HM, EE
from sounds_ch2 import noise_, duckin, fit, slide, air, flap, rolls, clear, hall, up, BIG, wingbeat
from sounds import whistle, P, dirt, iron, on, A, O, U_, E_, I_, gloop
from dsp import *
S10 = {}
def snd(db, n=1, name=None):
    def d(f): S10[name or f.__name__] = ('ch10', n, db, f); return f
    return d
HEEL = [(1, 1, .03), (2.3, .6, .022), (3.9, .4, .014), (6.1, .2, .008)]                                         # a hard heel on a stone step
SLATE = [(1, 1, .05), (1.71, .8, .04), (2.64, .55, .03), (4.12, .4, .02), (6.7, .2, .01)]                       # a roof tile
NIB = [(1, 1, .04), (1.8, .5, .03), (3.1, .35, .02)]                                                            # the steel of a pen
def stairs(x, a=.3, s=.8): return room(x, a, s, 3800)                                                           # a narrow stair of stone
def roof(x, a=.1, s=.5): return room(x, a, s, 5600)                                                             # outside, high up, between chimneys
def heel(b, t, a=1.0, f=640): b.add(t, click(1.6, 1600, 9000, .9 * a)); b.add(t, modal(f * R(.985, 1.015), HEEL, .8 * a)); b.add(t, thump(210, 96, .022, .7 * a, .008)); b.add(t + .055, click(1.2, 1200, 6000, .3 * a)); b.add(t + .055, modal(f * .74, HEEL, .3 * a))
def nib(sec, a=1.0, f=1.0, n=7):                                                                                 # a pen on thick paper: it scratches in little runs
    t = T(sec); e = .55 + .45 * np.sin(2 * np.pi * n * t + 1.2 * np.sin(2 * np.pi * 2.3 * t)); return a * (bp(noise(sec), 2300 * f, 7800 * f) * e * swell(sec, .4, 1.0, 1.2) * 1.7 + bp(noise(sec), 700 * f, 1900 * f) * e ** 2 * swell(sec, .4) * .7 + .25 * fit(creak(sec, 90 * f, 160 * f, RUST, .5, .5), len(t)))
def ink(b, t, a=1.0, f=1.0): b.add(t, bubble(190 * f, 1.4, .1, 1.0 * a)); b.add(t, bp(noise(.2), 480, 3400 * f) * dec(.2, .05) * 1.4 * a); b.add(t + .02, gloop(.28, 5, .8 * a, 150 * f, 470 * f))
def tileclick(b, t, a=1.0, f=880): b.add(t, click(1.8, 1500, 9500, .7 * a)); b.add(t, modal(f * R(.93, 1.07), SLATE, .7 * a))
def water10(sec, a=1.0, lo=500, hi=6500, pk=.2): return a * (bp(noise(sec), lo, hi) * swell(sec, pk, 1.2, 1.6) * 1.5 + .5 * fit(gloop(sec, int(sec * 16) + 2, 1.0, 260, 900), N(sec)))
# =============================================================== 10-1 the Examiner on her stair
@snd(-20, 4)
def crail_step(v): b = Buf(.5); heel(b, 0, 1.0, (640, 655, 632, 648)[v]); b.add(.0, bp(noise(.2), 400, 2200) * swell(.2, .5) * .3); return stairs(b.x)
@snd(-15.5)
def crail_listens(v): b = Buf(1.9); heel(b, 0, 1.2, 610); heel(b, .18, .7, 640); b.add(.3, bp(noise(.5), 500, 2600) * swell(.5, .6) * .7); b.add(.32, note('F5', MALLET, .5)); b.add(.5, note('E5', MALLET, .4)); [b.add(.55 + .3 * i, click(1.2, 2600, 9500, .5)) for i in range(4)]; return stairs(b.x, .36, 1.1)
@snd(-19)
def crail_goes(v): b = Buf(1.1); b.add(0, bp(noise(.4), 420, 2400) * swell(.4, .4) * .8); heel(b, .24, .9); b.add(.24, note('B4', MALLET, .4)); b.add(.34, note('D5', MALLET, .35)); return stairs(b.x)
@snd(-13)
def crail_turns(v): b = Buf(1.7); b.add(0, cloth8(.3, 1.0) if False else flap(.3, 24, 12, 900, 1.3, lambda u: np.sin(np.pi * u))); heel(b, .12, 1.4, 600); heel(b, .24, 1.2, 580); dingd(b, .16, 'F5', .9); b.add(.18, slide(.8, 349, 330, (1, .7, .5, .35, .2), .4, .9, .005, 9, .015)); bad(b, .2, 1.1); return stairs(b.x, .36, 1.1)
@snd(-17)
def plate_down(v): b = Buf(1.5); b.add(0, click(2, 2000, 10000, .8)); b.add(0, modal(1320, GLASS, .8)); b.add(.012, modal(1980, GLASS, .4)); b.add(0, thump(260, 130, .03, .6)); b.add(.14, modal(1290, GLASS, .35)); b.add(.3, rustle(.4, 900, 4200, 6, .6)); b.add(.7, note('D5', MALLET, .3)); b.add(.82, note('F#5', MALLET, .25)); return stairs(b.x, .34, 1.1)
# =============================================================== 10-2 names on the floor
@snd(-18.5, 3)
def name_called(v): b = Buf(1.1); b.add(0, rustle(.5, 1700, 8200, 7, .8, .5)); [b.add(.1 + .07 * i, note(n, MALLET, .45)) for i, n in enumerate((('F#5', 'A5'), ('A5', 'B5'), ('D5', 'F#5'))[v])]; b.add(.24, note(('D6', 'E6', 'A5')[v], BELL, .25)); return arch(b.x, .24, .7)
@snd(-15.5, 2)
def name_taken(v): b = Buf(1.2); b.add(0, rustle(.2, 1700, 8000, 12, .9)); good9(b, .04, (('F#5', 'A5', 'D6'), ('A5', 'B5', 'D6'))[v], .065, 1.0); b.add(.24, note('F#6', BELL, .3)); return arch(b.x, .22, .6)
@snd(-15.5)
def name_swept(v): b = Buf(1.1); b.add(0, whoosh(.3, 800, 2600, 900, .5, .5, 1.2)); b.add(.08, runs(.22, 1.1, 1.2, .8)); stop9(b, .32, 210, 1.0); b.add(.3, rustle(.3, 900, 4800, 9, .8)); bad(b, .34, .9); return arch(b.x)
@snd(-19)
def name_sinks(v): b = Buf(1.3); b.add(0, rustle(.9, 1300, 6000, 5, .9, .3)); b.add(.1, slide(.8, 370, 185, (1, .4, .2, .1), .3, .4, .004)); return arch(b.x, .24, .7)
@snd(-14.5)
def names_trod(v): b = Buf(1.3); [b.add(.05 * i, crunch(.09, .018, 900, 5600, 5, 1.0)) for i in range(5)]; b.add(0, rustle(.5, 1100, 6200, 18, 1.2)); [b.add(.02 + .1 * i, whisper(.3, 1.0) if False else bp(noise(.22), 1800, 6000) * swell(.22, .4) * .7) for i in range(3)]; bad(b, .16, 1.0); return arch(b.x, .24, .7)
# =============================================================== 10-3 a person who is only paper
def paperv(sec, p, F, a=1.0, n=5):                                                                               # many thin voices, each a little beside the others
    x = np.zeros(N(sec))
    for i in range(n): k = 2 ** (R(-.7, .9) / 12 * 4); y = throat(sec, [(t, f * k) for t, f in p], F, .02, .55, 0, .3, slope=1.05); x += fit(y, len(x)) * (.8 - .08 * i)
    return a * (x * .5 + .35 * fit(rustle(sec, 1500, 7500, 14, 1.0), len(x)))
@snd(-15)
def nobody_reaches(v): b = Buf(1.7); b.add(0, paperv(1.1, [(0, 196), (.5, 220), (1.1, 294)], [(0, U_), (.5, O), (1.1, A)], 1.0)); b.add(0, rustle(1.2, 1200, 7000, 16, .9, .8)); b.add(.4, note('F5', MALLET, .4)); b.add(.62, note('E5', MALLET, .4)); return arch(b.x, .34, 1.0)
@snd(-14.5)
def borrow_fails(v): b = Buf(1.7); b.add(0, flap(.4, 34, 20, 1500, 1.0, lambda u: 1 - u)); b.add(.05, paperv(.7, [(0, 294), (.7, 147)], [(0, O), (.7, U_)], .8)); good9(b, .16, ('B4', 'D5', 'F#5', 'A5'), .08); return arch(b.x, .28, .8)
@snd(-13)
def name_stolen(v): b = Buf(2.1); b.add(0, whoosh(.4, 700, 3200, 900, .6, .5, 1.6)); b.add(.1, sheet(.2) if False else crunch(.14, .02, 1200, 7600, 5, 1.2)); b.add(.2, paperv(1.0, [(0, 220), (.3, 330), (1.0, 311)], [(0, HM), (.3, A), (1.0, E_)], 1.1)); dingd(b, .2, 'F5', .8); bad(b, .3, 1.1); b.add(.5, air(1.4, [(0, 900, .5), (.6, 500, 1.0), (1.4, 220, 0)], .7, 1.2, 1.0)); return arch(b.x, .34, 1.1)
@snd(-13.5)
def name_back(v): b = Buf(2.0); b.add(0, crunch(.12, .02, 1100, 7200, 5, 1.1)); b.add(0, rustle(.4, 1500, 7800, 16, 1.0)); good9(b, .08, ('B4', 'D5', 'F#5', 'A5', 'D6'), .07, 1.2); b.add(.46, note('F#6', BELL, .5)); b.add(.46, note('D6', BELL, .5)); return arch(b.x, .28, .9)
# =============================================================== 10-4 hanging forms
@snd(-15, 3)
def form_torn(v): b = Buf(1.2); b.add(0, crunch(.2, .012, 1500 + 200 * v, 8600, 7, 1.4)); b.add(.0, bp(noise(.26), 1900, 9000) * swell(.26, .3) * 1.6); b.add(.18, rustle(.8, 1100, 6500, 9, .9, .3)); b.add(.1, note(('D5', 'F#5', 'A5')[v], MALLET, .4)); return arch(b.x, .2, .6)
@snd(-14.5)
def room_open(v): b = Buf(1.9); b.add(0, flap(.9, 30, 14, 1300, 1.1, lambda u: 1 - u)); b.add(0, rustle(1.0, 1100, 6800, 18, 1.0, .2)); good9(b, .1, ('B4', 'D5', 'F#5', 'A5', 'D6'), .08); return arch(b.x, .26, .8)
# =============================================================== 10-5 jets and boxes
@snd(-17)
def jet_aims(v): b = Buf(1.7); [b.add(.16 * i, modal(210 + 22 * i, CAST, .5)) or b.add(.16 * i, bubble(150 + 22 * i, 1.3, .1, .8)) for i in range(8)]; b.add(0, slide(1.4, 98, 233, (1, .5, .3, .2), .3, .9, .005)); return roof(b.x)
@snd(-13.5, 2)
def jet_hits(v): b = Buf(1.5); b.add(0, click(5, 700, 6000, 1.1)); b.add(0, water10(.8, 1.7, 450, 7000)); b.add(.12, thump(190, 62, .1, 1.3, .024, 2.3)); b.add(.12, modal(180 + 10 * v, WOOD, 1.0)); b.add(.14, grind(.5, 80, 60, lambda u: 1 - u, .7, 12)); bad(b, .22, .7); return roof(b.x)
@snd(-14, 2)
def jet_stopped(v): b = Buf(1.3); b.add(0, water10(.6, 1.6, 700, 8000)); b.add(.03, click(5, 1100, 8200, 1.2)); b.add(.03, modal(330 + 20 * v, IRON, .7)); good9(b, .1, ('D5', 'F#5', 'A5'), .07); return roof(b.x)
@snd(-18, 2)
def box_scrapes(v): b = Buf(.9); b.add(0, grind(.6, 74 + 8 * v, 52, lambda u: np.sin(np.pi * u), 1.0, 13)); b.add(0, creak(.55, 40, 70, TIMBER, .8, .4)); b.add(.05, rustle(.4, 900, 4200, 9, .5)); return roof(b.x)
@snd(-14.5)
def box_back(v): b = Buf(1.4); b.add(0, grind(.4, 60, 86, lambda u: u, 1.0, 13)); b.add(.4, thump(200, 74, .07, 1.2, .02, 2.2)); b.add(.4, modal(190, WOOD, 1.2)); b.add(.42, rustle(.4, 900, 4400, 9, .7)); good9(b, .4, ('B4', 'D5', 'F#5', 'A5'), .07, 1.1); return roof(b.x)
@snd(-13)
def box_falls(v): b = Buf(2.5); b.add(0, creak(.5, 50, 20, TIMBER, 1.1, .4)); b.add(.4, whoosh(.9, 900, 700, 260, .7, .2, 1.2)); b.add(1.35, thump(150, 46, .16, 1.3, .03, 2.6)); b.add(1.35, crunch(.5, .06, 300, 3600, 6, 1.4)); b.add(1.4, rustle(.7, 700, 3600, 14, .9)); bad(b, .3, 1.1); return roof(b.x, .2, .9)
# =============================================================== 10-6 wax and a seal of iron
def sealv(sec, p, F, a=1.0, gr=30): x = drive(throat(sec, p, F, .04, .2, gr, .55, slope=.7), 1.5); return a * (iron(x, .4) + .3 * fit(modal(p[0][1] * 1.02, CAST, 1.0), len(x)))      # a letter press that thinks it is an animal
@snd(-15, 2)
def wax_splash(v): b = Buf(1.3); wax(b, 0, 1.4, .8); b.add(0, bp(noise(.6), 2300, 9500) * dec(.6, .16) * 1.0); b.add(.05, gloop(.8, 14, .9, 130, 430)); b.add(0, thump(180, 58, .1, 1.1, .024, 2.3)); return roof(b.x)
@snd(-15)
def seal_lies(v): b = Buf(1.6); b.add(0, modal(130, CAST, 1.0)); b.add(0, thump(170, 56, .1, 1.0, .026, 2.2)); b.add(.08, grind(1.0, 50, 84, lambda u: u, .9, 11)); b.add(.2, sealv(.4, [(0, 147), (.4, 220)], [(0, HM), (.4, A)], .7)); b.add(.3, slide(1.0, 116, 247, (1, .6, .4, .25), .3, .9, .005)); return roof(b.x)
@snd(-13)
def seal_slides(v): b = Buf(1.7); b.add(0, wheels(1.2, .7, 1.2, lambda u: 1 - .6 * u)); b.add(0, water10(1.3, 1.3, 380, 5600)); b.add(0, whoosh(1.1, 400, 1700, 500, .8, .35, 1.6)); b.add(0, sealv(.8, [(0, 294), (.3, 330), (.8, 262)], [(0, A), (.4, E_), (.8, A)], .9, 22)); return roof(b.x, .16, .7)
@snd(-14.5)
def seal_bumps(v): b = Buf(1.3); b.add(0, click(7, 700, 6500, 1.3)); b.add(0, thump(210, 48, .13, 1.4, .028, 2.7)); b.add(0, modal(150, CAST, 1.2)); b.add(0, modal(230, ROCK, .8)); b.add(.1, sealv(.3, [(0, 247), (.3, 139)], [(0, A), (.3, O)], .8)); return roof(b.x, .16, .6)
@snd(-13)
def seal_stuck(v): b = Buf(2.0); wax(b, 0, 1.5, .7); b.add(0, thump(200, 50, .12, 1.3, .028, 2.6)); b.add(0, modal(140, CAST, .9)); b.add(.03, gloop(.9, 16, 1.1, 120, 400)); b.add(.2, sealv(.26, [(0, 208), (.26, 277)], [(0, O), (.26, A)], 1.0)); b.add(.62, sealv(.4, [(0, 220), (.4, 311)], [(0, O), (.4, E_)], .9)); good9(b, .18, ('B4', 'D5', 'F#5', 'A5', 'D6'), .08); return roof(b.x, .16, .7)
# =============================================================== 10-7 tiles
@snd(-16.5)
def tiles_shake(v): b = Buf(.95); [tileclick(b, .045 * i + R(0, .015), .5 + .035 * i, 820 + 60 * (i % 3)) for i in range(15)]; b.add(0, grind(.7, 90, 130, lambda u: u, .7, 14)); return roof(b.x)
@snd(-12.5)
def tiles_slide(v): b = Buf(2.2); [tileclick(b, .03 * i + R(0, .02), 1.2 - .02 * i, 700 + 80 * (i % 4)) for i in range(26)]; b.add(0, rockslide(1.0, 1.0) if False else grind(.9, 130, 60, lambda u: 1 - u, 1.4, 16)); b.add(0, dirt(1.0, 160, 1400, 1.2, .3)); b.add(.9, crunch(.4, .05, 900, 6500, 6, 1.0)); [tileclick(b, 1.0 + .07 * i, .7 - .07 * i, 900) for i in range(7)]; bad(b, .22, 1.1); return roof(b.x, .18, .8)
@snd(-18, 2)
def roof_done(v): b = Buf(1.0); tileclick(b, 0, .8, 760); [b.add(.04 + .08 * i, note(n, MALLET, .5)) for i, n in enumerate((('B4', 'D5', 'F#5'), ('D5', 'F#5', 'A5'))[v])]; return roof(b.x)
# =============================================================== 10-8 red pipes
@snd(-15.5, 2)
def pipe_tap(v): b = Buf(.8); b.add(0, click(4, 1500, 10000, 1.2)); b.add(0, modal(980 + 90 * v, GLASS, 1.0)); b.add(.004, modal(430, CAST, .5)); b.add(.02, grains(.25, 90, lambda u: 1 - u, 2600, 9500, .004, .8)); b.add(.05, bubble(230, 1.4, .1, .7)); return arch(b.x, .2, .5)
@snd(-12)
def pipe_breaks(v): b = Buf(2.2); b.add(0, click(9, 1100, 10000, 1.6)); b.add(0, crunch(.3, .04, 1800, 9800, 7, 1.5)); [b.add(.03 + .06 * i + R(0, .03), modal(R(1300, 2800), GLASS, .6 - .05 * i)) for i in range(9)]; b.add(0, thump(210, 60, .1, 1.3, .024, 2.5)); b.add(.08, water10(1.7, 1.6, 360, 6200, .15)); b.add(.1, gloop(1.4, 22, 1.0, 140, 520)); good9(b, .16, ('B4', 'D5', 'F#5', 'A5'), .08, .8); return arch(duckin(b.x), .24, .8)
@snd(-19)
def pipe_empty(v): b = Buf(1.4); [b.add(.13 * i ** 1.15, bubble(180 + 20 * i, 1.5, .08, 1.0 - .1 * i)) for i in range(7)]; b.add(0, modal(392, CAST, .3)); b.add(.6, bp(noise(.5), 700, 3800) * dec(.5, .16) * .5); return arch(b.x, .24, .7)
@snd(-16.5, 3)
def ink_burns(v): b = Buf(.7); b.add(0, bp(noise(.5), 2600, 9800) * dec(.5, .12) * 1.4); ink(b, 0, .9, 1.0 + .1 * v); b.add(.0, click(3, 1200, 8000, .8)); b.add(.06, note(('D5', 'F#5', 'A5')[v], MALLET, .35)); return arch(b.x, .16, .4)
# =============================================================== 10-9 the red pen
@snd(-14, 2)
def line_drawn(v): b = Buf(1.2); b.add(0, nib(.42, 1.8, .9 + .08 * v, 5)); b.add(0, whoosh(.34, 1300, 4200, 1500, .4, .4, 1.3)); ink(b, .3, 1.2, .9); b.add(.3, thump(200, 72, .08, 1.0, .02, 2.1)); b.add(.3, note('B3', BRASS, .3) if False else modal(247, NIB, .7)); return arch(b.x, .2, .5)
@snd(-22, 2)
def line_dry(v): b = Buf(.8); b.add(0, bp(noise(.5), 3000, 9000) * dec(.5, .18) * .8); [b.add(.05 * i + R(0, .03), click(1, 2600, 9500, .3)) for i in range(9)]; return arch(b.x, .14, .3)
@snd(-14)
def line_smudged(v): b = Buf(1.3); ink(b, 0, 1.3, .8); b.add(0, bp(noise(.5), 500, 2600) * swell(.5, .3) * 1.6); ink(b, .16, .9, 1.1); b.add(.1, nib(.3, .8, 1.2, 9)); bad(b, .18, 1.1); return arch(b.x)
@snd(-13.5)
def crail_cornered(v): b = Buf(1.8); heel(b, 0, 1.1, 620); heel(b, .14, 1.0, 600); heel(b, .26, .8, 590); b.add(.3, flap(.3, 20, 10, 900, .9, lambda u: np.sin(np.pi * u))); good9(b, .16, ('B4', 'D5', 'F#5', 'A5', 'D6'), .075, 1.1); return arch(b.x, .26, .8)
@snd(-17)
def pen_dips(v): b = Buf(1.1); b.add(0, modal(1660, GLASS, .7)); b.add(0, click(1.6, 2400, 10000, .7)); ink(b, .06, .9, 1.4); b.add(.36, modal(1580, GLASS, .5)); b.add(.44, modal(1610, GLASS, .4)); b.add(.5, note('F5', MALLET, .35)); return arch(b.x, .22, .6)
@snd(-13)
def hook_in(v): b = Buf(1.6); b.add(0, whoosh(.3, 900, 3800, 1100, .45, .5, 1.6)); b.add(.2, click(6, 1500, 10000, 1.3)); b.add(.2, modal(700, IRON, .8)); b.add(.26, flap(.3, 28, 14, 900, 1.1, lambda u: 1 - u)); b.add(.5, thump(200, 80, .06, 1.0, .018)); b.add(.5, modal(210, DRAWER, 1.0)); dingd(b, .55, 'F5', .5); bad(b, .5, 1.0); return arch(duckin(b.x), .24, .7)
@snd(-14)
def hook_out(v): b = Buf(1.5); b.add(0, click(4, 1500, 9500, 1.0)); b.add(0, modal(820, IRON, .7)); b.add(.04, whoosh(.4, 700, 2600, 1100, .5, .3, 1.4)); good9(b, .08, ('B4', 'D5', 'F#5', 'A5', 'D6'), .07, 1.1); return arch(b.x, .22, .6)
@snd(-14.5)
def hook_late(v): b = Buf(1.5); stamp(b, 0, 1.4); b.add(.16, nib(.3, 1.2, .9, 9)); b.add(.4, modal(600, IRON, .4)); bad(b, .3, 1.1); return arch(b.x, .24, .7)
@snd(-13)
def fair_warn(v): b = Buf(2.8); [b.add(.11 * i, nib(.2, 1.0 + .05 * i, 1.0 + .03 * (i % 4), 9)) for i in range(21)]; b.add(0, slide(2.4, 123, 294, (1, .7, .5, .35, .25, .15), .3, .95, .006, 7, .01)); [b.add(.45 * i, thump(130 + 8 * i, 50, .1, .8 + .08 * i, .03, 2.1)) for i in range(5)]; b.add(.1, note('D6', BELL, .5)); return arch(b.x, .3, .9)
@snd(-13.5)
def fair_done(v): b = Buf(2.2); b.add(0, click(8, 1000, 9500, 1.5)); b.add(0, nib(.3, 1.6, .8, 4)); [b.add(.35 + .13 * i, click(2, 2200, 9500, .8)) or b.add(.35 + .13 * i, modal(1250, NIB, .6)) for i in range(4)]; b.add(.35, bp(noise(.6), 2600, 8000) * swell(.6, .4) * .4); good9(b, .3, ('B4', 'D5', 'F#5', 'A5', 'D6'), .09, 1.0); return arch(duckin(b.x), .28, .9)
# =============================================================== sounds for the story
@snd(-17)
def crail_steps(v): b = Buf(3.2); [heel(b, .52 * i, .75 + .05 * i, 640 + 6 * (i % 2)) for i in range(5)]; return stairs(b.x, .42, 1.3)
@snd(-16)
def nobody_talks(v): b = Buf(1.9); b.add(0, paperv(.5, [(0, 208), (.2, 233), (.5, 247)], [(0, U_), (.2, O), (.5, A)])); b.add(.6, paperv(.7, [(0, 220), (.3, 208), (.7, 175)], [(0, O), (.3, A), (.7, HM)])); return arch(b.x, .36, 1.1)
@snd(-15)
def nobody_falls(v): b = Buf(3.0); b.add(0, paperv(1.6, [(0, 220), (.6, 196), (1.6, 110)], [(0, A), (.6, O), (1.6, HM)], .8)); b.add(.3, rustle(2.4, 1300, 7000, 8, 1.2, .25)); [b.add(.5 + .16 * i, bp(noise(.06), 1000, 5000) * dec(.06, .015) * .7) for i in range(12)]; return arch(b.x, .36, 1.3)
@snd(-17)
def gutter(v): b = Buf(2.4); [b.add(.16 * i + R(0, .05), bubble(120 + 26 * (i % 4), 1.5, .13, 1.0)) for i in range(12)]; b.add(.2, slide(1.7, 73, 104, (1, .6, .4, .3), .3, .8, .006)); b.add(1.7, modal(196, CAST, .7)); b.add(1.7, water10(.6, .9)); return roof(b.x, .18, .8)
@snd(-13.5, 2)
def seal_barks(v): b = Buf(1.4); b.add(0, sealv(.24, [(0, 175 + 10 * v), (.06, 294 + 14 * v), (.24, 185)], [(0, O), (.07, A), (.24, O)], 1.3)); b.add(.34, sealv(.34, [(0, 185 + 10 * v), (.08, 311 + 14 * v), (.34, 165)], [(0, O), (.09, A), (.34, U_)], 1.2)); return roof(b.x, .22, .9)
@snd(-15.5)
def seal_stamps(v): b = Buf(1.8); b.add(0, creak(.5, 26, 44, RUST, .5, .5)); wax(b, .45, 1.0, 1.0); b.add(.45, thump(170, 70, .1, 1.1, .03, 1.9)); b.add(.45, modal(147, CAST, .6)); b.add(.5, bp(noise(.6), 2400, 9000) * dec(.6, .16) * .6); b.add(.9, note('D5', MALLET, .4)); b.add(1.02, note('A5', BELL, .35)); return roof(b.x, .2, .8)
@snd(-17)
def latch(v): b = Buf(1.5); b.add(0, click(3, 1300, 8500, 1.0)); b.add(0, modal(720, BRASS, .6)); b.add(.12, click(3, 900, 6500, .9)); b.add(.12, modal(430, IRON, .5)); b.add(.2, creak(.9, 16, 30, TIMBER, 1.0, .5)); return stairs(b.x, .32, 1.0)
@snd(-15)
def pen_draws(v): b = Buf(1.5); b.add(0, bp(noise(.35), 2600, 9500) * swell(.35, .7) * .9); b.add(.3, modal(1180, [(1, 1, .5), (1.5, .6, .4), (2.76, .4, .3), (4.1, .2, .18)], .9)); b.add(.3, click(3, 2200, 11000, 1.0)); b.add(.34, slide(.9, 587, 622, (1, .4, .2), .3, .2, .002)); return arch(b.x, .3, 1.0)
@snd(-13)
def pen_breaks(v): b = Buf(2.6); b.add(0, click(8, 1200, 10000, 1.6)); b.add(0, modal(1100, NIB, 1.3)); b.add(0, crunch(.12, .02, 1500, 8500, 5, 1.3)); b.add(.4, modal(1500, NIB, .8)); b.add(.4, click(2, 2200, 9500, .7)); [b.add(.55 + .1 * i, modal(1400 + 90 * (i % 2), NIB, .45 - .08 * i)) for i in range(5)]; ink(b, 1.2, .8, 1.0); ink(b, 1.5, .5, 1.2); return arch(b.x, .36, 1.3)
@snd(-16)
def knock_once(v): b = Buf(1.4); b.add(0, click(3, 700, 4800, .9)); b.add(0, modal(196, [(1, 1, .09), (1.9, .6, .06), (3.3, .3, .03)], 1.6)); b.add(0, thump(210, 96, .05, 1.1, .014)); return stairs(b.x, .4, 1.2)
# =============================================================== the enemies hit
@snd(-14.5, 2)
def foe_isitme(v): b = Buf(1.0); b.add(0, paperv(.4, [(0, 233 + 12 * v), (.12, 330), (.4, 262)], [(0, I_), (.12, E_), (.4, HM)], 1.0)); b.add(.0, whoosh(.3, 900, 3200, 1100, .5, .4, 1.4)); b.add(.1, crunch(.1, .016, 1400, 8000, 5, 1.0)); return arch(b.x, .24, .6)
@snd(-14)
def foe_loosenames(v): b = Buf(1.3); b.add(0, whoosh(.7, 800, 3200, 1000, .7, .25, 1.5)); b.add(0, flap(.7, 46, 26, 1600, 1.2, lambda u: 1 - u)); cards(b, 0, 40, .014, 1.0); b.add(.05, paperv(.5, [(0, 294), (.5, 196)], [(0, A), (.5, O)], .6)); return arch(b.x, .22, .6)
@snd(-14)
def foe_borrow10(v): b = Buf(1.3); b.add(0, whoosh(.5, 600, 2700, 900, .6, .5, 1.5)); b.add(.06, paperv(.8, [(0, 262), (.3, 349), (.8, 233)], [(0, U_), (.3, A), (.8, HM)], 1.0)); return arch(b.x, .3, .8)
@snd(-12)
def foe_sealstamp(v): b = Buf(1.7); b.add(0, click(10, 700, 7500, 1.6)); b.add(0, thump(210, 40, .2, 1.8, .036, 3.0)); b.add(0, modal(120, CAST, 1.3)); wax(b, .02, 1.6, .75); b.add(.04, gloop(.8, 14, 1.0, 120, 420)); b.add(.02, bp(noise(.7), 2300, 9500) * dec(.7, .18) * 1.1); return roof(duckin(b.x), .18, .7)
@snd(-14, 2)
def foe_flipper10(v): b = Buf(.95); b.add(0, whoosh(.28, 400, 1700, 500, .7, .45, 1.5)); b.add(.12, thump(210, 58, .1, 1.4, .022, 2.6)); b.add(.12, modal(170 + 12 * v, CAST, 1.0)); b.add(.12, water10(.3, .9, 700, 6000)); return roof(b.x, .16, .5)
@snd(-15)
def foe_whiskers10(v): b = Buf(1.1); [b.add(.03 * i, modal(900 + 130 * (i % 5), [(1, 1, .16), (2.7, .4, .08)], .7)) or b.add(.03 * i, click(2, 1800, 9500, .7)) for i in range(9)]; b.add(0, whoosh(.3, 1100, 3800, 1300, .4, .4, 1.1)); return roof(b.x, .16, .5)
@snd(-13)
def foe_bellyslide(v): b = Buf(1.2); b.add(0, click(7, 700, 6500, 1.3)); b.add(0, thump(220, 46, .15, 1.6, .03, 2.8)); b.add(0, modal(142, CAST, 1.2)); b.add(0, water10(.6, 1.2)); return roof(duckin(b.x), .16, .6)
@snd(-14, 2)
def foe_underline10(v): b = Buf(.9); b.add(0, nib(.24, 1.8, .9 + .1 * v, 4)); b.add(0, whoosh(.26, 1300, 4600, 1600, .4, .4, 1.4)); b.add(.12, modal(1050 + 60 * v, NIB, 1.0)); b.add(.12, click(4, 1600, 10000, 1.1)); b.add(.12, thump(230, 90, .05, .9, .016)); return arch(b.x, .2, .5)
@snd(-12.5)
def foe_fullstop10(v): b = Buf(1.4); b.add(0, click(9, 900, 9000, 1.6)); b.add(0, thump(230, 44, .18, 1.8, .032, 3.0)); b.add(0, modal(760, NIB, 1.2)); ink(b, .02, 1.4, .8); b.add(.0, modal(180, ROCK, .9)); return arch(duckin(b.x), .24, .7)
@snd(-15.5, 2)
def foe_margin10(v): b = Buf(.8); b.add(0, nib(.14, 1.4, 1.2, 9)); b.add(.03, whoosh(.36, 1500, 4200, 1700, .35, .3, 1.2)); ink(b, .16, .8, 1.3 + .1 * v); return arch(b.x, .18, .4)
@snd(-12.5)
def foe_strikeout(v): b = Buf(1.4); b.add(0, nib(.5, 2.2, .75, 3)); b.add(0, whoosh(.5, 900, 3600, 900, .6, .4, 1.7)); b.add(.16, click(8, 1000, 9000, 1.5)); b.add(.16, thump(230, 50, .16, 1.6, .03, 2.8)); ink(b, .2, 1.2, .8); return arch(duckin(b.x), .24, .7)
@snd(-13.5)
def foe_seeme10(v): b = Buf(1.0); b.add(0, whoosh(.3, 800, 3600, 1000, .5, .45, 1.6)); b.add(.14, modal(640, IRON, 1.0)); b.add(.14, click(6, 1300, 9800, 1.3)); return arch(b.x, .22, .6)
@snd(-12)
def foe_faircopy(v): b = Buf(2.2); [b.add(.03 * i, nib(.3, 1.6, .7 + .05 * i, 5)) for i in range(7)]; b.add(0, click(10, 900, 9500, 1.7)); b.add(0, thump(230, 40, .22, 1.9, .038, 3.0)); b.add(0, whoosh(1.0, 700, 3000, 500, .8, .2, 1.7)); ink(b, .1, 1.6, .7); return hall(duckin(b.x), .3, 1.1, 4600)
# =============================================================== voices without words
def voice(nm, call_, hurt, end, db=-20): S10['v_' + nm] = ('ch10', 2, db, call_); S10['v_%s_hurt' % nm] = ('ch10', 2, db, hurt); S10['v_%s_end' % nm] = ('ch10', 1, db, end)
voice('no_such_person', lambda v: on(arch(cat(paperv(.2, [(0, 220 + 12 * v), (.2, 262)], [(0, I_), (.2, I_)]), .04, paperv(.4, [(0, 262 + 12 * v), (.4, 330)], [(0, HM), (.4, E_)])), .32, .9)),
    lambda v: on(arch(paperv(.34, [(0, 349 + 18 * v), (.34, 208)], [(0, E_), (.34, O)]), .28, .7)), lambda v: on(arch(cat(paperv(.4, [(0, 294), (.4, 262)], [(0, U_), (.4, A)]), paperv(1.5, [(0, 247), (.6, 208), (1.5, 98)], [(0, A), (.7, O), (1.5, HM)])), .38, 1.4)))
voice('great_seal', lambda v: on(roof(cat(sealv(.2, [(0, 165 + 8 * v), (.05, 277 + 12 * v), (.2, 175)], [(0, O), (.06, A), (.2, O)]), .08, sealv(.28, [(0, 175 + 8 * v), (.07, 294 + 12 * v), (.28, 156)], [(0, O), (.08, A), (.28, U_)])), .22, .8)),
    lambda v: on(roof(sealv(.34, [(0, 330 + 18 * v), (.34, 185)], [(0, E_), (.34, O)], 1.0, 20), .2, .6)), lambda v: on(roof(cat(sealv(.4, [(0, 294), (.4, 262)], [(0, A), (.4, E_)], 1.0, 18), sealv(1.3, [(0, 247), (.5, 262), (1.3, 82)], [(0, A), (.6, U_), (1.3, HM)], 1.0, 12)), .28, 1.1)))
def lady(sec, p, F, a=1.0): return a * throat(sec, p, F, .008, .3, 0, .3, slope=.85)                             # a strict woman who does not raise her voice
voice('perpetua_crail', lambda v: on(arch(cat(lady(.12, [(0, 247 + 8 * v), (.12, 262)], [(0, HM), (.12, HM)]), .03, lady(.26, [(0, 277 + 8 * v), (.26, 208)], [(0, HM), (.1, E_), (.26, HM)])), .22, .5)),
    lambda v: on(arch(lady(.22, [(0, 392 + 20 * v), (.22, 277)], [(0, A), (.22, HM)]), .2, .45)), lambda v: on(arch(cat(lady(.3, [(0, 330), (.3, 294)], [(0, O), (.3, A)]), .06, lady(1.0, [(0, 262), (.4, 247), (1.0, 165)], [(0, HM), (.4, O), (1.0, HM)], .8)), .3, 1.0)))
# =============================================================== old enemies who live in this house too: the same sounds as in the chapters 6 to 9
def back(src, *names):
    for n in names: S10[n] = ('ch10',) + src[n][1:]
three = lambda *N9: tuple('v_%s%s' % (n, s) for n in N9 for s in ('', '_hurt', '_end'))
BACK9 = ('page', 'coat', 'jaw_open', 'jaw_shut', 'jaw_stuck', 'wax_on', 'wax_tick', 'wax_breaks', 'wax_melts', 'wax_drop', 'foe_drawershut', 'foe_pullout', 'foe_sealon', 'foe_drip') + three('slidejaw', 'dripseal')
BACK8 = ('foe_point8', 'foe_shakedry', 'foe_waterjet', 'foe_overflow', 'umb_ting', 'umb_shut', 'wet_hit', 'pipe_gulp', 'pipe_jet', 'rain_heavy', 'rain_light') + three('ferrule', 'downspout')
BACK7 = ('pen', 'foe_rollout', 'foe_flatslap', 'foe_eatword', 'foe_wingdust', 'word_eaten', 'word_back', 'mat_bark') + three('wordmoth', 'curlbark')
BACK6 = ('phone', 'foe_bind', 'foe_bow', 'no_stamp', 'mat_paper', 'mat_glass', 'stair_flat', 'foe_refuse', 'foe_liedown', 'foe_heavystep', 'foe_papercut', 'foe_blot', 'foe_pour') + three('nayblock', 'half_landing', 'triplicate', 'wellspit', 'red_tape')
MISS = []
for src, L in ((c9.S9, BACK9), (c8.S8, BACK8), (c7.S7, BACK7), (c6.S6, BACK6)):
    for n in L:
        if n in src: back(src, n)
        else: MISS.append(n)
S2 = S10
HARD2 = tuple(n for n in S10 if n.startswith('foe_')) + ('tiles_slide', 'pipe_breaks', 'seal_stuck', 'seal_bumps', 'name_stolen', 'hook_in', 'jet_hits', 'line_drawn', 'pen_breaks', 'box_falls')
