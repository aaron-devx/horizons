"""Sounds of chapter 11 "Town of Sails" (file ch11). Same format as sounds_ch10.py: S11[name] = (file, variants, loudness dB, function(variant)). build_ch11.py calculates them.
A town of cloth, rope and old wood that is never quite still: every sound has a soft flap or a creak in it, and there are no walls, so there is little echo. Tin cups, a brass knob, one big bell for the evening count.
The Mainsail has no voice. It is breath: a very low wind that comes in and goes out, and one soft clap at the end. The lifeboat has a horn that is always too happy.
Good news are open steps of B minor that end in D (B D F# A D), bad news is always F5 E5. The last block copies the sounds of enemies that come back from earlier chapters, because a chapter loads only its own file."""
import sounds_ch2 as c2, sounds_ch34 as c3, sounds_ch5 as c5, sounds_ch6 as c6, sounds_ch7 as c7, sounds_ch8 as c8, sounds_ch9 as c9, sounds_ch10 as c10
from sounds_ch10 import *
from sounds_ch10 import heel, roof, water10, HEEL, good9, bad
from sounds_ch9 import cards
from sounds_ch8 import splash, drops, coin8, clonk, cloth8, COIN, BRONZE, canopy
from sounds_ch7 import wings, good
from sounds_ch6 import rustle, sheet, girl, kid, many
from sounds_ch5 import seq, call, man, captain
from sounds_ch34 import cat, rope_pull, hollow, grind, rockslide, cask, BRASS, HM, EE
from sounds_ch2 import noise_, fit, slide, air, flap, rolls
from sounds import whistle, P, dirt, iron, on, A, O, U_, E_, I_, gloop
from dsp import *
S11 = {}
def snd(db, n=1, name=None):
    def d(f): S11[name or f.__name__] = ('ch11', n, db, f); return f
    return d
TIN = [(1, 1, .09), (2.32, .7, .07), (3.86, .45, .05), (5.9, .3, .03)]                                          # a tin cup
KNOB = [(1, 1, .5), (2.01, .5, .36), (2.98, .35, .24), (4.2, .2, .12)]                                          # a round piece of brass
def deck_(x, a=.09, s=.45): return room(x, a, s, 5200)                                                          # outside, between hulls
def inside(x, a=.2, s=.5): return room(lp(x, 5200), a, s, 2300)                                                 # in a fold of the sail: warm and dull
def canvas(b, t, a=1.0, f=1.0): b.add(t, thump(120 * f, 52 * f, .06, .9 * a, .02, 1.6)); b.add(t, bp(noise(.28), 240 * f, 2300 * f) * dec(.28, .05) * 2.0 * a); b.add(t + .02, flap(.3, 26, 14, 800 * f, .8 * a, lambda u: (1 - u) ** 1.2))
def breath(sec, up_, a=1.0): return a * (paint(noise(sec), lambda f, t: hump(f, (210 + 260 * t / sec) if up_ else (470 - 260 * t / sec), .62) + .3 * hump(f, 900, .6)) * swell(sec, .62 if up_ else .32, 1.4, 1.5) * 2.1 + .3 * flap(sec, 5, 8, 420, 1.0, lambda u: np.sin(np.pi * u)))
def woodcreak(sec, a=1.0, r0=26, r1=60): return a * creak(sec, r0, r1, TIMBER, 1.1, .5)
def tin(b, t, a=1.0, f=1350): b.add(t, click(1.6, 2400, 11000, .7 * a)); b.add(t, modal(f * R(.985, 1.015), TIN, .8 * a))
# =============================================================== the floor, the wind, the small ones
@snd(-20, 3)
def puddle_new(v): b = Buf(.9); splash(b, 0, .8, (1, 1.12, .92)[v]); b.add(.1, drops(.6, 16, lambda u: (1 - u) ** 1.6, .7)); return deck_(b.x)
@snd(-17, 2)
def puff(v): b = Buf(1.0); b.add(0, air(.7, [(0, 500, 0), (.2, 1500, 1), (.7, 700, 0)], .5, 1.3)); [b.add(.16 + .06 * i, flap(.18, 34, 20, 1200 * (1 + .08 * i), .8, lambda u: 1 - u)) for i in range(4)]; return deck_(b.x)
@snd(-18)
def lantern_on(v): b = Buf(1.2); b.add(0, click(2, 1800, 9000, .8)); b.add(0, modal(880, KNOB, .4)); b.add(.05, whoosh(.5, 420, 1300, 800, .6, .3, .9, .6)); [b.add(.12 + .08 * i, note(n, BELL, .28)) for i, n in enumerate(('A5', 'E6'))]; return deck_(b.x)
@snd(-20)
def lantern_off(v): b = Buf(.8); b.add(0, whoosh(.35, 1200, 600, 240, .6, .1, 1.0, .5)); b.add(.03, click(2, 1500, 7000, .7)); b.add(.04, modal(660, KNOB, .3)); return deck_(b.x)
@snd(-14.5, 2)
def hull_flips(v): b = Buf(1.4); b.add(0, woodcreak(.3, .8, 40, 90)); b.add(.22, thump(150, 54, .12, 1.4, .03, 2.2)); b.add(.22, modal((196, 208)[v], WOOD, 1.3)); b.add(.24, modal(392, WOOD, .6)); [b.add(.42 + .16 * i, modal(196 * (1 + .03 * i), WOOD, .5 * .7 ** i)) for i in range(4)]; good9(b, .3, ('F#5', 'A5'), .07, .7); return deck_(hollow(b.x) if False else b.x)
# =============================================================== 11-1 the roof of cloth
@snd(-16.5, 3)
def canvas_wave(v): b = Buf(1.1); canvas(b, 0, 1.1, (1, .92, 1.08)[v]); b.add(.05, breath(.8, 0, .9)); return deck_(b.x)
@snd(-16, 2)
def canvas_lifts(v): b = Buf(1.1); b.add(0, slide(.45, 196, 392, (1, .4, .2), .3, .7, .004)); [b.add(.05 + .05 * i, flap(.16, 30, 22, 1300, .7, lambda u: 1 - u)) for i in range(3)]; good9(b, .12, (('D5', 'F#5', 'A5'), ('F#5', 'A5', 'D6'))[v], .06, .8); return deck_(b.x)
@snd(-15)
def canvas_land(v): b = Buf(1.8); canvas(b, 0, 1.4, .8); b.add(.1, breath(1.3, 0, 1.0)); b.add(.35, woodcreak(.8, .5)); canvas(b, .42, .5, .9); return deck_(b.x)
# =============================================================== 11-2 the beam
@snd(-18)
def beam_leans(v): b = Buf(1.4); b.add(0, woodcreak(1.1, 1.1, 20, 52)); b.add(.1, slide(.9, 262, 233, (1, .5, .2), .22, .8, .004)); [b.add(.2 + .24 * i, coin8(Buf(.4), 0) if False else modal(1180, KNOB, .16)) for i in range(3)]; return deck_(b.x)
@snd(-14)
def beam_steep(v): b = Buf(1.6); b.add(0, woodcreak(1.2, 1.5, 34, 96)); b.add(.1, slide(.8, 330, 262, (1, .6, .4, .2), .34, .8, .005)); bad(b, .12, 1.0); [b.add(.3 + .11 * i, modal(R(900, 1500), KNOB, .3)) for i in range(5)]; return deck_(b.x)
@snd(-18)
def beam_level(v): b = Buf(1.1); b.add(0, woodcreak(.4, .6, 40, 22)); b.add(.3, modal(990, KNOB, .5)); b.add(.3, note('D5', MALLET, .4)); b.add(.42, note('A5', MALLET, .4)); return deck_(b.x)
@snd(-14.5, 2)
def slides_off(v): b = Buf(1.9); b.add(0, grind(.6, 260, 420, lambda u: u ** .8, 1.1, 24)); b.add(.1, slide(1.1, 587, 147, (1, .4, .2), .34, .9, .004)); b.add(1.25, thump(110, 48, .1, .7, .03)); b.add(1.27, bp(noise(.3), 200, 900) * dec(.3, .08)); good9(b, .5, (('F#5', 'A5'), ('A5', 'D6'))[v], .08, .8); return deck_(b.x, .16, .8)
# =============================================================== 11-3 the plank
@snd(-13.5)
def plank_warns(v): b = Buf(1.8); b.add(0, modal(440, KNOB, 1.0)); b.add(.01, modal(660, KNOB, .5)); b.add(.1, woodcreak(1.4, 1.4, 18, 62)); b.add(.2, note('F5', MALLET, .6)); b.add(.62, note('F5', MALLET, .6)); b.add(1.04, note('E5', MALLET, .7)); return deck_(b.x)
@snd(-11.5)
def plank_tips(v): b = Buf(1.7); b.add(0, woodcreak(.35, 1.6, 90, 40)); b.add(.12, thump(120, 44, .2, 1.7, .04, 2.4)); b.add(.12, modal(147, WOOD, 1.5)); b.add(.13, modal(294, WOOD, .8)); b.add(.14, crunch(.4, .1, 160, 1800, 4, 1.0)); b.add(.6, modal(150, WOOD, .7)); b.add(.6, thump(100, 46, .09, .8)); return deck_(b.x, .16, .8)
@snd(-14)
def plank_flat(v): b = Buf(1.6); b.add(0, thump(130, 60, .1, 1.0)); b.add(0, modal(330, KNOB, 1.0)); [b.add(.16 * i, modal(330 * (1 + .02 * i), KNOB, .6 * .72 ** i)) for i in range(1, 6)]; good9(b, .1, ('B4', 'D5', 'F#5', 'A5'), .07, .9); return deck_(b.x)
@snd(-15)
def mat_flies(v): b = Buf(1.1); b.add(0, whoosh(.5, 500, 1700, 800, .5, .5, 1.3)); b.add(.1, flap(.4, 30, 22, 900, .9, lambda u: np.sin(np.pi * u))); canvas(b, .44, 1.0, 1.1); b.add(.46, dirt(.3, 500, 4200, .08, .7)); return deck_(b.x)
@snd(-13)
def off_plank(v): b = Buf(1.9); b.add(0, grind(.5, 320, 520, lambda u: u ** .6, 1.2, 26)); b.add(.05, slide(1.0, 494, 165, (1, .5, .3), .34, .9, .004)); bad(b, .1, 1.0); canvas(b, 1.1, 1.0, .9); b.add(1.12, woodcreak(.5, .8)); return deck_(b.x, .16, .7)
# =============================================================== 11-4 lamps
@snd(-18)
def shutter_touch(v): b = Buf(.7); b.add(0, click(2, 1400, 8000, .7)); b.add(.02, creak(.45, 60, 120, RUST, .8, .5)); b.add(.02, bp(noise(.4), 600, 3000) * swell(.4, .5) * .3); return deck_(b.x)
@snd(-14)
def shutter_shut(v): b = Buf(1.3); [b.add(t, modal(f, WOOD, 1.1)) or b.add(t, click(3, 1200, 8000, 1.0)) or b.add(t, thump(210, 92, .04, .9)) for t, f in ((0, 330), (.07, 294))]; b.add(.1, whoosh(.4, 1100, 600, 240, .6, .1, .8, .5)); good9(b, .14, ('D5', 'F#5', 'A5'), .08, .8); return deck_(b.x)
@snd(-14.5)
def shutter_enid(v): b = Buf(2.0); b.add(0, modal(294, WOOD, 1.0)); b.add(0, click(3, 1200, 7000, .8)); b.add(.1, whoosh(.5, 900, 500, 200, .6, .1, .8, .5)); bad(b, .3, .9); b.add(.8, note('D5', MALLET, .35)); return deck_(b.x, .2, 1.0)
# =============================================================== 11-5 cups
@snd(-19, 3)
def cup_rolls(v): b = Buf(1.2); tin(b, 0, .8, (1350, 1460, 1260)[v]); [b.add(.1 + .1 * i * (1 - .04 * i), modal(1350 * R(.94, 1.06), TIN, .3)) for i in range(9)]; b.add(.08, bp(noise(1.0), 900, 4200) * swell(1.0, .3) * .35); return deck_(b.x)
@snd(-14, 3)
def cup_caught(v): b = Buf(1.1); tin(b, 0, 1.0, 1560); b.add(.0, cloth8(b, 0, .3) or np.zeros(1)); good9(b, .05, (('D5', 'A5'), ('F#5', 'B5'), ('A5', 'D6'))[v], .07, 1.0); b.add(.2, note(('D6', 'F#6', 'A6')[v], BELL, .3)); return deck_(b.x)
@snd(-15.5)
def cup_gone(v): b = Buf(2.0); tin(b, 0, .9, 1300); [b.add(.12 + .22 * i, modal(1300 * .93 ** i, TIN, .6 * .62 ** i)) for i in range(5)]; b.add(.1, slide(1.3, 740, 220, (1, .25, .1), .22, .9, .003)); bad(b, .2, .7); return deck_(b.x, .24, 1.2)
@snd(-19)
def cup_down(v): b = Buf(.8); tin(b, 0, .8, 1420); b.add(.0, thump(240, 120, .03, .5)); tin(b, .16, .4, 1800); return deck_(b.x)
# =============================================================== 11-6 the lifeboat
def horn(sec, n, a=1.0): return a * tone(sec, n, (1, .8, .62, .4, .3, .2, .12), 5.5, .004, .03, .12, .3, .003)
@snd(-12.5)
def boat_horn(v): b = Buf(1.7); b.add(0, horn(.24, 'D4')); b.add(0, horn(.24, 'F#4', .7)); b.add(.3, horn(.24, 'D4')); b.add(.3, horn(.24, 'F#4', .7)); b.add(.6, horn(.8, 'A4')); b.add(.6, horn(.8, 'D4', .7)); return deck_(b.x, .2, 1.0)
@snd(-12.5)
def save_warns(v): b = Buf(1.6); b.add(0, horn(.2, 'A4')); b.add(.24, horn(.2, 'A4')); b.add(.48, horn(.7, 'F4')); b.add(.48, horn(.7, 'C4', .6)); [b.add(.1 + .2 * i, modal(1480, BELL, .16)) for i in range(6)]; return deck_(b.x, .18, .8)
@snd(-13)
def save_runs(v): b = Buf(1.1); b.add(0, water10(.8, 1.0, 500, 5200, .3)); b.add(0, whoosh(.8, 300, 1100, 500, .6, .4, 1.4)); b.add(.0, woodcreak(.5, .8, 60, 90)); b.add(.1, horn(.4, 'D4', .4)); return deck_(b.x)
@snd(-13.5)
def save_takes(v): b = Buf(1.5); canvas(b, 0, 1.0, 1.1); b.add(.02, slide(.5, 294, 523, (1, .4, .2), .3, .7)); b.add(.1, horn(.5, 'D4', .5)); b.add(.1, horn(.5, 'A4', .4)); bad(b, .5, .7); return deck_(b.x)
@snd(-17)
def save_bucket(v): b = Buf(1.4); b.add(0, modal(420, [(1, 1, .3), (2.4, .7, .2), (3.9, .5, .12), (6.1, .3, .06)], 1.0)); b.add(0, click(3, 1500, 8000, .8)); b.add(.28, modal(412, [(1, 1, .24), (2.4, .7, .14)], .4)); b.add(.5, horn(.16, 'D4', .4)); b.add(.7, horn(.34, 'B3', .4)); return deck_(b.x)
@snd(-14, 1)
def save_thanks(v): b = Buf(1.5); cloth8(b, 0, .8); good9(b, .04, ('A4', 'D5', 'F#5', 'A5'), .08, 1.0); b.add(.36, note('D6', BELL, .35)); b.add(.4, horn(.4, 'D4', .25)); return deck_(b.x)
@snd(-18)
def save_back(v): b = Buf(1.0); cloth8(b, 0, .8); b.add(.1, note('B4', MALLET, .4)); b.add(.2, note('D5', MALLET, .4)); return deck_(b.x)
# =============================================================== 11-7 Agda
@snd(-15.5)
def agda_well(v): b = Buf(1.2); [b.add(.17 * i, modal(740, WOOD, .7)) or b.add(.17 * i, click(2, 1500, 8000, .6)) for i in range(3)]; bad(b, .5, .7); return deck_(b.x)
@snd(-14.5, 2)
def agda_pokes(v): b = Buf(.8); b.add(0, whoosh(.12, 2500, 7000, 3000, .4, .5, 1.0)); b.add(.08, click(2, 2500, 12000, 1.0)); b.add(.08, modal((2350, 2500)[v], BLADE, .5)); b.add(.1, slide(.3, 880, 1320, (1, .2), .2, .6)); return deck_(b.x)
@snd(-16)
def agda_there(v): b = Buf(1.6); b.add(0, rope_pull(.7, 40, 24, .8)); good9(b, .2, ('D5', 'F#5', 'A5'), .1, .8); b.add(.4, breath(1.1, 1, .5)); return deck_(b.x)
@snd(-19)
def agda_sews(v): b = Buf(1.6); [b.add(.34 * i, bp(noise(.22), 1600, 7000) * swell(.22, .6) * .8) or b.add(.34 * i + .16, click(1.2, 3000, 11000, .4)) for i in range(4)]; return deck_(b.x)
# =============================================================== 11-8 folds, the breath of the sail
@snd(-20)
def sail_in(v): return inside(breath(2.0, 1, 1.0))
@snd(-17)
def sail_out(v): b = Buf(2.2); b.add(0, breath(2.0, 0, 1.2)); b.add(.02, note('A4', MALLET, .3)); b.add(.14, note('D5', MALLET, .3)); return inside(b.x)
@snd(-18, 2)
def fold_pulls(v): b = Buf(1.1); b.add(0, rope_pull(.9, 26, 50, .6)); b.add(0, bp(noise(1.0), 300, 2400) * swell(1.0, .7) * .8); b.add(.1, slide(.9, (196, 208)[v], 294, (1, .3, .1), .18, .8)); return inside(b.x)
@snd(-16)
def fold_shuts(v): b = Buf(1.0); canvas(b, 0, 1.1, .8); b.add(.02, slide(.4, 262, 175, (1, .4), .22, .7)); bad(b, .12, .6); return inside(b.x)
@snd(-13.5, 2)
def fold_opens(v): b = Buf(1.7); canvas(b, 0, 1.0, 1.1); b.add(0, bp(noise(.3), 900, 7000) * dec(.3, .07) * 1.0); good9(b, .06, (('D5', 'F#5', 'A5', 'D6'), ('B4', 'F#5', 'A5', 'B5'))[v], .075, 1.0); b.add(.4, girl(.3, [(0, 330), (.1, 415), (.3, 370)], [(0, HM), (.12, A), (.3, HM)]) * .5); return inside(b.x, .16, .5)
@snd(-17)
def fold_cards(v): b = Buf(1.4); cards(b, 0, 14, .02, 1.0); b.add(.4, man(.18, [(0, 165), (.18, 185)], [(0, HM), (.18, A)]) * .7); b.add(.62, man(.3, [(0, 185), (.3, 139)], [(0, A), (.3, HM)]) * .7); return inside(b.x)
# =============================================================== 11-9 the Mainsail
@snd(-14.5)
def washing(v): b = Buf(1.8); b.add(0, flap(1.6, 16, 30, 1500, 1.2, lambda u: .3 + .7 * u)); b.add(0, air(1.7, [(0, 380, .1), (1.2, 1300, 1), (1.7, 1600, .4)], .5, 1.0)); b.add(.1, note('F5', MALLET, .5)); b.add(.34, note('E5', MALLET, .5)); return deck_(b.x)
@snd(-13)
def gust_firm(v): b = Buf(1.8); b.add(0, layer_w(1.4, 1.2)); canvas(b, .02, 1.0, .9); good9(b, .1, ('D5', 'F#5', 'A5', 'D6'), .08, 1.1); b.add(.42, note('F#6', BELL, .3)); return deck_(b.x)
@snd(-11.5)
def gust_carried(v): b = Buf(1.8); b.add(0, layer_w(1.5, 1.7)); canvas(b, .0, 1.5, .7); b.add(.05, slide(.9, 392, 165, (1, .5, .3), .3, .8)); bad(b, .16, 1.0); canvas(b, .8, .8, .9); return deck_(b.x, .16, .8)
def layer_w(sec, a=1): return whoosh(sec, 500, 1900, 700, .4, .3, a, .7, 1.4, .8, 9, .25) + whoosh(sec, 1500, 4200, 1800, .2, .45, .4 * a, 1, 1.4)
@snd(-13)
def fold_falls(v): b = Buf(1.7); b.add(0, flap(1.3, 8, 18, 520, 1.3, lambda u: .4 + .6 * u)); b.add(0, slide(1.4, 233, 156, (1, .6, .4, .2), .28, .9, .005)); [b.add(.2 + .4 * i, note('F5', MALLET, .4)) for i in range(3)]; return deck_(b.x)
@snd(-12.5)
def fold_covers(v): b = Buf(1.4); canvas(b, 0, 1.7, .62); b.add(.02, thump(86, 36, .2, 1.5, .04, 2)); b.add(.1, lp(noise(.9), 700) * dec(.9, .25) * 1.2); return deck_(b.x, .16, .7)
@snd(-13.5)
def seam_cut(v): b = Buf(1.5); [b.add(.05 * i, click(1.6, 1800, 9500, .8)) or b.add(.05 * i, bp(noise(.05), 1600, 8000) * dec(.05, .014) * 1.2) for i in range(6)]; canvas(b, .32, 1.0, 1.1); good9(b, .34, ('B4', 'D5', 'F#5', 'A5'), .07, 1.0); return deck_(b.x)
@snd(-13.5, 3)
def patch_lands(v): b = Buf(.9); canvas(b, 0, 1.5, (.8, .72, .88)[v]); b.add(.01, thump(100, 42, .1, 1.2, .03, 2)); return deck_(b.x)
@snd(-13)
def bigwave_warns(v): b = Buf(2.0); [b.add(.3 * i, thump(70 + 6 * i, 40, .16, .8 + .15 * i, .04)) for i in range(5)]; b.add(0, breath(1.8, 1, 1.2)); b.add(.2, note('F5', MALLET, .45)); b.add(.8, note('F5', MALLET, .5)); b.add(1.4, note('E5', MALLET, .55)); return deck_(b.x, .16, .8)
@snd(-13)
def bigwave_parts(v): b = Buf(1.6); b.add(0, whoosh(1.1, 300, 1500, 600, .7, .3, 1.5)); canvas(b, 0, 1.0, .9); good9(b, .08, ('F#5', 'A5', 'D6'), .08, 1.1); return deck_(b.x)
@snd(-11.5)
def bigwave_hits(v): b = Buf(1.6); canvas(b, 0, 1.8, .6); b.add(.02, thump(80, 34, .28, 1.7, .05, 2.4)); b.add(.04, whoosh(1.0, 900, 500, 200, .7, .1, 1.4, .5)); bad(b, .14, .9); return deck_(b.x, .18, .9)
@snd(-15)
def hangs_low(v): b = Buf(1.6); b.add(0, breath(1.2, 0, 1.0)); [b.add(.08 * i, note(n, BELL, .3)) for i, n in enumerate(('D5', 'A5', 'D6'))]; b.add(.3, rope_pull(.6, 30, 18, .5)); return deck_(b.x)
@snd(-13)
def sail_breath(v): b = Buf(3.0); b.add(0, breath(1.5, 1, 1.0)); b.add(1.3, breath(1.6, 0, 1.2)); b.add(1.35, canopy(1.3, [(0, 98), (.5, 104), (1.3, 78)], [(0, HM), (.5, O), (1.3, HM)]) * .5); return deck_(b.x, .24, 1.2)
@snd(-15)
def sail_clap(v): b = Buf(2.2); canvas(b, .1, 1.1, .9); b.add(.1, note('D4', MALLET, .35)); b.add(.1, note('A4', MALLET, .3)); b.add(.3, note('F#5', BELL, .2)); return deck_(b.x, .34, 1.8)
# =============================================================== the story
@snd(-13)
def count_bell(v): b = Buf(3.2); [b.add(t, modal(392, [(1, 1, .9), (2.01, .7, .6), (2.76, .5, .4), (4.1, .35, .22), (5.4, .2, .1)], .9)) or b.add(t, click(3, 1200, 7000, .7)) for t in (0, .55, 1.1)]; return deck_(b.x, .28, 1.6)
@snd(-19)
def voices(v):
    b = Buf(3.4)
    for i in range(15): f = R(150, 420); t = .05 + .2 * i + R(-.05, .05); b.add(t, throat(.32, [(0, f), (.08, f * 1.16), (.32, f * .92)], [(0, HM), (.08, (A, O, E_)[i % 3]), (.32, HM)], .03, .25, 0, .3, slope=.95) * R(.25, .8))
    return deck_(b.x, .5, 2.0)
@snd(-18)
def small_tools(v): b = Buf(1.6); [b.add(t, click(1.4, 2600, 11000, .6)) or b.add(t, modal(R(1900, 2900), BLADE, .3)) for t in (0, .22, .34, .8, .92, 1.2)]; b.add(.45, creak(.3, 90, 140, ROPE, .4, .5)); return deck_(b.x)
@snd(-18)
def polish(v): b = Buf(1.5); [b.add(.26 * i, bp(noise(.24), 1200, 6500) * swell(.24, .5) * .8) for i in range(5)]; b.add(1.2, modal(880, KNOB, .3)); return deck_(b.x)
@snd(-14.5)
def announce(v): b = Buf(1.9); [b.add(t, modal(147, WOOD, 1.1)) or b.add(t, thump(130, 60, .06, 1.0)) for t in (0, .3)]; good9(b, .55, ('D5', 'F#5', 'A5'), .1, 1.0); b.add(.55, modal(440, KNOB, .6)); return deck_(b.x, .2, .9)
@snd(-17)
def plank_creak(v): b = Buf(1.4); b.add(0, woodcreak(1.1, 1.2, 14, 44)); b.add(.7, modal(440, KNOB, .4)); return deck_(b.x)
# =============================================================== attacks
@snd(-15, 2)
def foe_wrap11(v): b = Buf(.7); b.add(0, whoosh(.25, 700, 2200, 1000, .5, .5, 1.2)); b.add(.1, flap(.35, 36, 22, 1300, 1.2, lambda u: 1 - u)); cloth8(b, .16, .9); return deck_(b.x)
@snd(-14.5, 2)
def foe_flapface(v): b = Buf(.6); b.add(0, whoosh(.15, 900, 3000, 1500, .5, .6, 1.1)); canvas(b, .1, 1.0, 1.5); return deck_(b.x)
@snd(-14, 2)
def foe_oarpoke(v): b = Buf(.8); b.add(0, whoosh(.18, 500, 1700, 900, .5, .6, 1.0)); b.add(.12, modal((262, 277)[v], WOOD, 1.3)); b.add(.12, click(4, 800, 6000, 1.0)); b.add(.12, thump(170, 74, .06, 1.1, .02, 2)); return deck_(b.x)
@snd(-13)
def foe_tortoise(v): b = Buf(1.1); b.add(0, rolls(.7, 9, 150, WOOD, 1.0, lambda u: np.sin(np.pi * u) ** .5)); b.add(.6, thump(130, 48, .12, 1.4, .03, 2.2)); b.add(.6, modal(175, WOOD, 1.2)); return deck_(b.x)
@snd(-14, 2)
def foe_beam11(v): b = Buf(.8); b.add(0, zapless(.5)); b.add(0, modal(1320, KNOB, .4)); b.add(.02, whoosh(.4, 1400, 3200, 1800, .3, .3, 1.0)); return deck_(b.x)
def zapless(sec): return tone(sec, curve([(0, 1175), (sec, 880)], sec, True), (1, .5, .3, .2), 22, .01, .01, sec * .6, .22, .004)
@snd(-15, 2)
def foe_cry11(v): b = Buf(1.1); b.add(0, kid(.5, [(0, 392), (.12, 523), (.5, 330)], [(0, I_), (.15, A), (.5, HM)]) * .7); splash(b, .3, 1.0); b.add(.34, drops(.6, 24, lambda u: 1 - u, .8)); return deck_(b.x)
@snd(-15)
def foe_squelch(v): b = Buf(.8); b.add(0, gloop(.4, 9, 1.2, 130, 420)); b.add(.0, thump(140, 58, .09, 1.0, .03)); b.add(.1, bp(noise(.3), 500, 3000) * dec(.3, .07) * 1.2); return deck_(b.x)
@snd(-12.5)
def foe_afteryou(v): return plank_tips(v)
@snd(-14)
def foe_wipefeet(v): b = Buf(1.0); [b.add(.13 * i, bp(noise(.13), 600, 4200) * swell(.13, .5) * 1.4) for i in range(4)]; canvas(b, .5, 1.0, 1.0); return deck_(b.x)
@snd(-12.5, 2)
def foe_railslap(v): b = Buf(1.0); b.add(0, whoosh(.25, 300, 1300, 600, .6, .6, 1.4)); b.add(.18, modal((165, 175)[v], WOOD, 1.5)); b.add(.18, thump(140, 50, .12, 1.5, .03, 2.4)); b.add(.19, click(5, 700, 5000, 1.0)); return deck_(b.x)
@snd(-13)
def foe_ihaveyou(v): return save_runs(v)
@snd(-13, 2)
def foe_bump11(v): b = Buf(.9); b.add(0, whoosh(.35, 600, 2300, 1100, .4, .5, 1.2)); b.add(.0, rope_pull(.4, 60, 30, .8)); b.add(.3, clonk(b, .3, 620, .8) or np.zeros(1)); canvas(b, .32, .6, 1.3); return deck_(b.x)
@snd(-13)
def foe_blankets(v): b = Buf(1.3); [canvas(b, .16 * i, .9, 1.0 + .06 * i) for i in range(4)]; b.add(.0, horn(.3, 'D4', .4)); return deck_(b.x)
@snd(-12.5)
def foe_corner(v): b = Buf(1.1); b.add(0, whoosh(.3, 400, 2000, 900, .6, .6, 1.5)); b.add(.2, click(7, 500, 7000, 1.5)); canvas(b, .2, 1.6, .9); return deck_(b.x, .16, .7)
@snd(-13)
def foe_fold11(v): return fold_covers(v)
@snd(-12)
def foe_allofyou(v): b = Buf(1.8); b.add(0, breath(1.0, 0, 1.4)); canvas(b, .1, 1.8, .55); b.add(.12, thump(74, 32, .3, 1.8, .05, 2.4)); b.add(.2, flap(1.2, 12, 6, 500, 1.2, lambda u: 1 - u)); return deck_(b.x, .2, 1.0)
# =============================================================== voices. The small sail only sniffs, the boat on its back knocks, the lantern hums strictly, the coat cries a little
def voice(nm, call_, hurt, end, db=-20): S11['v_' + nm] = ('ch11', 2, db, call_); S11['v_%s_hurt' % nm] = ('ch11', 2, db, hurt); S11['v_%s_end' % nm] = ('ch11', 1, db, end)
def sniff(sec, p, F): return throat(sec, p, F, .03, .75, 0, .3, slope=1.1) + .4 * flap(sec, 30, 42, 1700, .9, lambda u: np.sin(np.pi * u))[:N(sec)]
def boatv(sec, p, F, gr=15): x = hollow(throat(sec, p, F, .045, .2, gr, .5, slope=.7), (180, 360, 700), .9); return drive(x + .35 * creak(sec, 30, 60, TIMBER, 1.0, .5)[:len(x)], 1.3)
def lampv11(sec, p, F): x = throat(sec, p, F, .01, .2, 0, .35, slope=1.0); q = curve(p, sec, True); return iron(x, .35) + .3 * tone(sec, q[:N(sec)] * 2, (1, .3), 7, .008, .02, .08, .3)
def coatv11(sec, p, F): return throat(sec, p, F, .03, .45, 0, .4, slope=.95) + .3 * gloop(sec, int(sec * 10) + 2, .8, 220, 560)[:N(sec)]
voice('luffling', lambda v: on(deck_(sniff(.24, [(0, 523 + 40 * v), (.08, 698 + 40 * v), (.24, 587)], [(0, I_), (.1, E_), (.24, I_)]))), lambda v: on(deck_(sniff(.2, [(0, 784 + 40 * v), (.2, 440)], [(0, E_), (.2, U_)]))), lambda v: on(deck_(cat(sniff(.2, [(0, 698), (.2, 587)], [(0, E_), (.2, A)]), sniff(.8, [(0, 523), (.8, 196)], [(0, A), (.8, U_)])), .16, .7)))
voice('keelover', lambda v: on(deck_(boatv(.38, [(0, 131 + 6 * v), (.12, 156 + 6 * v), (.38, 117)], [(0, O), (.14, A), (.38, O)]))), lambda v: on(deck_(boatv(.3, [(0, 208 + 10 * v), (.3, 123)], [(0, A), (.3, O)]))), lambda v: on(deck_(cat(boatv(.3, [(0, 175), (.3, 147)], [(0, A), (.3, O)]), boatv(1.1, [(0, 139), (1.1, 62)], [(0, O), (1.1, HM)], 10)), .18, .8)))
voice('sternlamp', lambda v: on(deck_(cat(lampv11(.12, [(0, 330 + 10 * v), (.12, 330)], [(0, HM), (.12, E_)]), .05, lampv11(.24, [(0, 415 + 10 * v), (.24, 392)], [(0, E_), (.24, HM)])))), lambda v: on(deck_(lampv11(.28, [(0, 554 + 20 * v), (.28, 370)], [(0, E_), (.28, O)]))), lambda v: on(deck_(cat(lampv11(.3, [(0, 494), (.3, 440)], [(0, E_), (.3, A)]), lampv11(1.0, [(0, 392), (1.0, 131)], [(0, A), (1.0, HM)])), .2, .9)))
voice('dampling', lambda v: on(deck_(coatv11(.42, [(0, 294 + 12 * v), (.1, 349 + 12 * v), (.42, 247)], [(0, U_), (.12, E_), (.42, HM)]))), lambda v: on(deck_(coatv11(.36, [(0, 466 + 20 * v), (.36, 277)], [(0, I_), (.36, U_)]))), lambda v: on(deck_(cat(coatv11(.4, [(0, 392), (.4, 330)], [(0, E_), (.4, A)]), coatv11(1.2, [(0, 311), (1.2, 110)], [(0, A), (.6, U_), (1.2, HM)])), .2, .9)))
voice('old_gangway', lambda v: on(deck_(cat(boatv(.2, [(0, 98 + 4 * v), (.2, 110)], [(0, O), (.2, A)], 18), .05, boatv(.5, [(0, 123 + 4 * v), (.5, 82)], [(0, A), (.5, O)], 18)) + 0, .2, .8)), lambda v: on(deck_(boatv(.4, [(0, 165 + 8 * v), (.4, 92)], [(0, E_), (.4, O)], 20), .16, .6)), lambda v: on(deck_(cat(boatv(.5, [(0, 147), (.5, 123)], [(0, A), (.5, E_)], 16), boatv(1.6, [(0, 117), (1.6, 49)], [(0, O), (1.6, HM)], 11)), .26, 1.2)), -18)
def spare(sec, p, F): return captain(sec, p, F, .12) * .8 + .2 * horn(sec, 'D4', 1.0)[:N(sec)]
voice('spare', lambda v: on(deck_(cat(spare(.16, [(0, 294 + 12 * v), (.16, 349)], [(0, E_), (.16, A)]), .04, spare(.36, [(0, 440 + 12 * v), (.36, 392)], [(0, A), (.36, O)])), .18, .7)), lambda v: on(deck_(spare(.34, [(0, 523 + 20 * v), (.34, 330)], [(0, O), (.34, U_)]), .16, .5)), lambda v: on(deck_(cat(spare(.4, [(0, 392), (.4, 440)], [(0, O), (.4, A)]), spare(1.2, [(0, 370), (1.2, 147)], [(0, A), (1.2, HM)])), .24, 1.1)), -18)
voice('mainsail', lambda v: on(deck_(breath(1.4, 0, 1.0) + .8 * canopy(1.4, [(0, 82 + 4 * v), (.5, 98), (1.4, 65)], [(0, HM), (.5, O), (1.4, HM)])[:N(1.4)], .24, 1.2)), lambda v: on(deck_(fit(breath(.7, 0, 1.0), N(.7)) + fit(canopy(.7, [(0, 131 + 6 * v), (.7, 78)], [(0, O), (.7, HM)]), N(.7)), .2, .8)), lambda v: on(deck_(fit(breath(3.0, 0, 1.0), N(3.0)) + fit(canopy(3.0, [(0, 117), (1.2, 98), (3.0, 49)], [(0, O), (1.2, U_), (3.0, HM)]), N(3.0)), .34, 1.8)), -17)
S2 = S11
HARD2 = tuple(n for n in S11 if n.startswith('foe_')) + ('plank_tips', 'fold_covers', 'patch_lands', 'bigwave_hits', 'gust_carried', 'hull_flips', 'shutter_shut')
