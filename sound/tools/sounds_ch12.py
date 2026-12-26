"""Sounds of chapter 12 "The Mast Forest" (file ch12). Same format as sounds_ch11.py: S12[name] = (file, variants, loudness dB, function(variant)). build_ch12.py calculates them.
High above the town: big old wood that leans in the wind, ropes that hum, blocks, two ship's wheels. The air is open, so there is no room, only a late, far answer from the other masts (far_).
The good wheel counts to eight with its spokes and then begins again. Half-Mast speaks very low and slow, and its bell has a cloth around it. The Last Lookout is sixty coats that call at the same time, through a speaking trumpet, from very high up.
Good news are open steps of B minor that end in D (B D F# A D), bad news is always F5 E5. The last block copies the sounds of enemies that come back from chapter 11, because a chapter loads only its own file."""
import sounds_ch11 as c11
from sounds_ch11 import *
from sounds_ch11 import deck_, canvas, breath, woodcreak, horn, boatv, coatv11, lampv11, sniff, layer_w, TIN, KNOB, good9, bad, cards, splash, drops, coin8, clonk, cloth8, wings, rustle, sheet, girl, kid, many, call, man, captain, cat, rope_pull, hollow, grind, HM, EE, fit, slide, air, flap, rolls, whistle, P, dirt, iron, on, A, O, U_, E_, I_, gloop, water10, canopy
from dsp import *
S12 = {}
def snd(db, n=1, name=None):
    def d(f): S12[name or f.__name__] = ('ch12', n, db, f); return f
    return d
MAST = [(1, 1, .42), (1.71, .7, .3), (2.63, .5, .2), (3.9, .3, .11), (5.3, .2, .06)]                             # a tree that was a mast: long, dark wood
HULLBELL = [(1, 1, .8), (2.0, .55, .55), (2.74, .5, .4), (4.07, .35, .2), (5.43, .2, .1)]                         # the bell of a ship
DULL = [(1, 1, .5), (2.0, .3, .22), (2.74, .16, .12)]                                                             # the same bell with a cloth around it
def far_(x, a=.13, s=1.1): return room(x, a, s, 3600, .07)                                                        # the masts answer late
def high(x, a=.09, s=.6): return room(x, a, s, 5600, .02)                                                         # outside, near
def mast(b, t, a=1.0, f=92): b.add(t, thump(f * 1.5, f * .55, .14, 1.2 * a, .03, 2.0)); b.add(t, modal(f, MAST, 1.2 * a)); b.add(t, click(4, 500, 3600, .7 * a))
def groan(sec, f0, f1, a=1.0): return a * (creak(sec, 12, 30, [(f0 / 90 * q, g, t) for q, g, t in TIMBER] if False else TIMBER, 1.2, .5) + tone(sec, curve([(0, f0), (sec * .55, f1), (sec, f0 * .9)], sec, True), (1, .7, .5, .34, .2, .12), 6, .02, sec * .3, sec * .5, .34, .006) * (1 + .4 * np.sin(2 * np.pi * 21 * T(sec))))
def hum_(sec, f, a=1.0): return a * tone(sec, curve([(0, f), (sec * .5, f * 1.03), (sec, f * .99)], sec, True), (1, .3, .5, .1, .2), 4.5, .006, sec * .4, sec * .5, .2, .004) * (1 + .3 * np.sin(2 * np.pi * 6.3 * T(sec)))   # wind in a long rope
def spokes(b, t, n, gap, a=1.0, f=294, to=1.0): [b.add(t + gap * i * to ** i, modal(f * (1 + .012 * i), WOOD, .8 * a)) or b.add(t + gap * i * to ** i, click(2.4, 1300, 7600, .7 * a)) for i in range(n)]
def trumpet(sec, p, F, br=.12):                                                                                    # a big voice through a speaking trumpet
    x = many(sec, p, F, (1, 1.004, .75, .5)); x = bp(x, 300, 3400) * 1.5 + .35 * x[:len(x)]; return drive(x / max(1e-9, np.max(np.abs(x))) * .8, 1.8) * .8
# =============================================================== the topman, the blocks, the rams
@snd(-15, 2)
def topman_bent(v): b = Buf(1.3); b.add(0, woodcreak(.5, 1.2, 60, 26)); b.add(.32, clonk(b, .32, 520, .7) or np.zeros(1)); good9(b, .3, (('D5', 'F#5', 'A5'), ('F#5', 'A5', 'D6'))[v], .06, .9); return high(b.x)
@snd(-12.5, 3)
def block_lands(v): b = Buf(1.4); mast(b, 0, 1.2, (110, 98, 124)[v]); b.add(.0, crunch(.3, .06, 200, 2400, 5, 1.0)); b.add(.02, rolls(.7, 8, 210, WOOD, .6, lambda u: (1 - u) ** 2)); clonk(b, .05, 430, .9); return far_(b.x)
@snd(-13.5)
def ram_friends(v): b = Buf(1.6); b.add(0, whoosh(.3, 400, 1500, 700, .5, .6, 1.0)); [mast(b, t, a, f) for t, a, f in ((.14, 1.0, 130), (.27, .8, 156), (.42, .6, 142))]; good9(b, .3, ('F#5', 'A5', 'D6'), .07, 1.0); return high(b.x, .14, .7)
@snd(-15)
def ram_stops(v): b = Buf(1.3); [b.add(.08 * i, bp(noise(.09), 500, 3800) * swell(.09, .2) * (1.5 - .15 * i)) for i in range(6)]; b.add(0, creak(.6, 90, 30, TIMBER, 1.0, .3)); b.add(.6, modal(220, WOOD, .7)); b.add(.64, note('D5', MALLET, .35)); return high(b.x)
@snd(-14)
def boom_friend(v): b = Buf(1.6); mast(b, 0, 1.1, 118); b.add(.02, crunch(.25, .05, 300, 2600, 4, .9)); good9(b, .12, ('F#5', 'A5', 'D6'), .07, 1.0); b.add(.55, woodcreak(.4, .7, 30, 60)); b.add(.98, woodcreak(.3, .5, 60, 30)); return high(b.x)
@snd(-15.5)
def boom_lies(v): b = Buf(1.7); mast(b, 0, 1.2, 84); b.add(.1, groan(1.2, 104, 82, .6)); b.add(.12, note('D5', MALLET, .35)); b.add(.24, note('A5', MALLET, .35)); return high(b.x)
# =============================================================== the pairs
@snd(-16)
def pair_lost(v): b = Buf(1.2); b.add(0, slide(.5, 440, 330, (1, .4, .2), .3, .7)); b.add(.05, man(.4, [(0, 196), (.12, 233), (.4, 165)], [(0, HM), (.12, O), (.4, HM)]) * .8); b.add(.1, note('F5', MALLET, .4)); b.add(.4, note('E5', MALLET, .4)); return high(b.x)
@snd(-13.5)
def pair_quick(v): b = Buf(1.3); [b.add(.09 * i, click(2, 2200, 10000, .8)) or b.add(.09 * i, modal((1480, 1865)[i], BLADE, .5)) for i in range(2)]; good9(b, .06, ('B4', 'D5', 'F#5', 'A5', 'D6'), .06, 1.0); b.add(.34, note('F#6', BELL, .3)); return high(b.x)
@snd(-16.5)
def pair_slow(v): b = Buf(1.0); b.add(0, note('F#5', MALLET, .5)); b.add(.09, note('D5', MALLET, .45)); b.add(0, click(2, 1500, 8000, .6)); return high(b.x)
@snd(-14.5)
def into_net(v): b = Buf(2.2); b.add(0, slide(.8, 660, 196, (1, .3, .1), .26, .85, .003)); b.add(0, whoosh(.8, 700, 1900, 900, .5, .6, .9)); b.add(.86, rope_pull(.5, 60, 24, 1.1)); b.add(.88, thump(150, 62, .09, .9, .03)); b.add(1.2, creak(.7, 40, 18, ROPE, .8, .3)); b.add(1.3, man(.3, [(0, 175), (.12, 233), (.3, 208)], [(0, HM), (.12, A), (.3, HM)]) * .5); return high(b.x, .14, .7)
@snd(-16)
def shears_down(v): b = Buf(1.2); b.add(0, modal(1250, BLADE, .5)); b.add(0, creak(.35, 80, 50, RUST, .7, .5)); b.add(.4, click(3, 1500, 9000, .7)); b.add(.4, modal(880, BLADE, .35)); b.add(.42, note('D5', MALLET, .35)); b.add(.56, note('F#5', MALLET, .35)); return high(b.x)
# =============================================================== 12-2 two wheels
@snd(-16.5)
def helm_creaks(v): b = Buf(2.0); b.add(0, woodcreak(1.7, 1.5, 18, 74)); spokes(b, .3, 4, .4, .5, 262, .96); b.add(.2, slide(1.5, 294, 392, (1, .4, .2), .16, .85)); return high(b.x)
@snd(-13)
def helm_slips(v): b = Buf(1.6); spokes(b, 0, 14, .1, .9, 311, .955); b.add(0, whoosh(1.0, 300, 1300, 700, .5, .7, 1.0)); bad(b, .08, 1.1); b.add(.5, note('F5', MALLET, .4)); b.add(.64, note('E5', MALLET, .5)); return high(b.x)
@snd(-12.5)
def helm_late(v): b = Buf(2.2); spokes(b, 0, 22, .075, .8, 330, .985); b.add(0, groan(2.0, 82, 62, 1.0)); b.add(.1, slide(1.4, 392, 147, (1, .6, .4, .2), .3, .9, .005)); bad(b, .12, 1.1); mast(b, 1.35, .9, 74); return far_(b.x)
@snd(-13)
def helm_held(v): b = Buf(1.6); b.add(0, bp(noise(.2), 500, 4000) * dec(.2, .05) * 1.8); b.add(.02, thump(170, 80, .06, 1.1)); spokes(b, .02, 2, .1, 1.0, 262); good9(b, .1, ('B4', 'D5', 'F#5', 'A5'), .075, 1.1); b.add(.42, note('D6', BELL, .4)); b.add(.3, woodcreak(.5, .6, 40, 18)); return high(b.x)
# =============================================================== 12-3 the good wheel
@snd(-13)
def wheel_warns(v): b = Buf(2.2); spokes(b, 0, 8, .22, 1.1, 220, .95); [b.add(.22 * i * .95 ** i, note(n, MALLET, .34)) for i, n in enumerate(('F4', 'F4', 'A4', 'A4', 'C5', 'C5', 'F5', 'E5'))]; b.add(.3, groan(1.6, 73, 98, .6)); return high(b.x)
@snd(-11.5)
def wheel_rolls(v): b = Buf(2.0); b.add(0, rolls(1.8, 9, 86, MAST, 1.5, lambda u: np.sin(np.pi * min(1, .1 + u) if np.isscalar(u) else np.pi * np.clip(.1 + u, 0, 1)) ** .6)); b.add(0, lp(noise(1.8), 260) * swell(1.8, .4) * 2.4); spokes(b, 0, 16, .11, .7, 247, 1.0); b.add(.0, whoosh(1.6, 200, 900, 400, .6, .4, 1.1)); return high(b.x, .14, .8)
@snd(-10.5)
def wheel_wall(v): b = Buf(2.4); mast(b, 0, 1.7, 62); b.add(0, crunch(.6, .12, 140, 2600, 6, 1.5)); b.add(.05, modal(110, HULLBELL, .7)); [b.add(.16 + .12 * i * 1.1 ** i, modal(247 * R(.96, 1.04), WOOD, .6 * .82 ** i)) for i in range(7)]; good9(b, .2, ('B4', 'D5', 'F#5', 'A5', 'D6'), .075, 1.2); return far_(b.x)
@snd(-17)
def wheel_turns(v): b = Buf(1.7); spokes(b, 0, 5, .24, .8, 247, 1.03); b.add(0, woodcreak(1.4, .9, 22, 40)); b.add(.1, slide(1.2, 196, 220, (1, .4), .14, .8)); return high(b.x)
@snd(-13)
def wheel_jumps(v): b = Buf(1.5); b.add(0, slide(.45, 165, 440, (1, .5, .2), .4, .8, .004)); b.add(0, whoosh(.5, 300, 1500, 700, .5, .5, 1.2)); mast(b, .52, 1.4, 70); spokes(b, .56, 4, .09, .7, 247, 1.1); return high(b.x)
@snd(-12)
def wheel_flat(v): b = Buf(2.6); f = 1.0; t = 0.0; [mast(b, .02 + .5 * (1 - .8 ** i) * 1.9, 1.2 * .8 ** i, 78 + 3 * i) for i in range(7)]; [b.add(.02 + .5 * (1 - .8 ** i) * 1.9, modal(233, WOOD, .7 * .85 ** i)) for i in range(7)]; good9(b, .1, ('D5', 'F#5', 'A5'), .09, .9); b.add(1.4, groan(1.0, 73, 55, .7)); return far_(b.x)
# =============================================================== 12-4 the round log, the race
@snd(-14, 2)
def log_turns(v): b = Buf(2.0); b.add(0, groan(1.7, (62, 69)[v], (87, 58)[v], 1.2)); b.add(0, rolls(1.6, 5, 98, MAST, .9, lambda u: np.sin(np.pi * u) ** .6)); b.add(.1, note('F5', MALLET, .3)); b.add(.3, note('E5', MALLET, .3)); return high(b.x, .12, .7)
@snd(-14)
def log_slips(v): b = Buf(1.4); b.add(0, grind(.5, 300, 520, lambda u: u ** .7, 1.2, 24)); b.add(.05, slide(.7, 523, 196, (1, .5, .3), .32, .85)); bad(b, .1, 1.0); b.add(.72, thump(150, 60, .08, 1.0, .02)); return high(b.x)
@snd(-12.5)
def race_first(v): b = Buf(2.2); [b.add(t, horn(d, n, .5)) or b.add(t, note(n, BELL, .3)) for t, d, n in ((0, .13, 'D5'), (.16, .13, 'D5'), (.32, .13, 'D5'), (.48, .2, 'F#5'), (.72, .9, 'A5'))]; good9(b, .72, ('D5', 'F#5', 'A5', 'D6'), .06, 1.0); b.add(.72, wings(.9, 22, 12, 1500, .7, lambda u: 1 - u)); return high(b.x, .14, .8)
@snd(-15)
def race_lost(v): b = Buf(1.8); [b.add(t, horn(d, n, .45)) for t, d, n in ((0, .16, 'D5'), (.2, .16, 'C#5'), (.4, .8, 'A4'))]; b.add(.5, modal(330, WOOD, .5)); b.add(.62, modal(311, WOOD, .5)); return high(b.x, .14, .8)
# =============================================================== 12-5 little sails, the bridge
@snd(-14.5, 2)
def trim_turns(v): b = Buf(1.4); b.add(0, creak(.4, 70, 110, RUST, .7, .5)); canvas(b, .22, .9, (1.2, 1.32)[v]); b.add(.26, clonk(b, .26, 700, .6) or np.zeros(1)); b.add(.3, note(('D5', 'F#5')[v], MALLET, .4)); b.add(.62, flap(.6, 14, 8, 900, .7, lambda u: 1 - u)); b.add(.62, modal(392, WOOD, .3)); return high(b.x)
@snd(-13.5)
def bridge_still(v): b = Buf(2.2); b.add(0, rope_pull(.8, 50, 10, 1.0)); b.add(.0, air(1.4, [(0, 1500, 1), (1.4, 260, 0)], .5, 1.1)); good9(b, .5, ('B4', 'D5', 'F#5', 'A5', 'D6'), .1, 1.0); [b.add(.9 + .1 * i, note(n, BELL, .3)) for i, n in enumerate(('A5', 'D6'))]; return high(b.x, .16, .9)
@snd(-13)
def bridge_throws(v): b = Buf(1.7); b.add(0, rope_pull(.4, 30, 90, 1.2)); b.add(.3, slide(.6, 220, 587, (1, .4, .2), .34, .8)); b.add(.3, whoosh(.9, 400, 1800, 700, .5, .4, 1.4)); [b.add(.35 + .07 * i, modal(R(300, 420), WOOD, .5)) for i in range(7)]; bad(b, .4, .9); return high(b.x)
# =============================================================== 12-6 Half-Mast
@snd(-15)
def hush_bows(v): b = Buf(2.6); b.add(0, groan(1.5, 78, 52, .9)); b.add(.1, modal(196, DULL, 1.0)); b.add(1.2, modal(196, DULL, .8)); b.add(.5, flap(1.4, 5, 3, 400, .8, lambda u: np.sin(np.pi * u))); return far_(b.x, .2, 1.4)
@snd(-19)
def hush_silence(v): b = Buf(3.4); b.add(0, modal(147, DULL, 1.0, atk=.004)); b.add(0, lp(noise(3.2), 420) * swell(3.2, .3) * .5); b.add(.6, hum_(2.4, 294, .5)); return far_(b.x, .24, 1.6)
@snd(-12.5)
def hush_rude(v): b = Buf(2.0); b.add(0, modal(233, HULLBELL, 1.0)); b.add(0, modal(247, HULLBELL, 1.0)); b.add(0, click(6, 700, 6000, 1.0)); bad(b, .1, 1.2); b.add(.2, groan(1.2, 98, 65, .9)); b.add(.0, cards(b, 0, 9, .03, .8) or np.zeros(1)); return far_(b.x)
@snd(-14.5)
def hush_thanks(v): b = Buf(2.4); [b.add(.16 * i, note(n, MALLET, .5)) for i, n in enumerate(('B4', 'D5', 'F#5', 'A5'))]; b.add(.64, note('D6', BELL, .4)); b.add(.1, modal(294, DULL, .7)); b.add(.3, flap(1.0, 6, 12, 700, .6, lambda u: np.sin(np.pi * u))); return far_(b.x, .2, 1.2)
# =============================================================== 12-8 the white beam
@snd(-13)
def ray_found(v): b = Buf(1.8); b.add(0, tone(1.3, curve([(0, 784), (.12, 1175), (1.3, 1109)], 1.3, True), (1, .5, .35, .2), 9, .012, .01, .8, .3, .004)); b.add(.0, click(3, 2500, 12000, .8)); b.add(.1, horn(.7, 'F4', .5)); b.add(.1, horn(.7, 'C5', .4)); bad(b, .16, 1.1); return far_(b.x)
@snd(-19, 2)
def ray_passed(v): b = Buf(1.3); b.add(0, whoosh(1.1, 900, 2600, 700, .35, .5, .8, 1.4, 1.4)); b.add(.7, note(('D5', 'F#5')[v], MALLET, .35)); b.add(.82, note(('F#5', 'A5')[v], MALLET, .35)); return high(b.x)
# =============================================================== 12-9 the lamps, the masts, the beam, oil, the calls
@snd(-13.5)
def lamp_star(v): b = Buf(1.9); [b.add(.13 * i, note(n, BELL, .5)) or b.add(.13 * i, modal(hz(n) * 2, KNOB, .16)) for i, n in enumerate(('A5', 'A5', 'E6'))]; b.add(0, whoosh(.8, 700, 2400, 1400, .4, .4, .9)); b.add(.3, tone(1.2, 880, (1, .4, .2), 11, .006, .1, .8, .12, .004)); return high(b.x, .16, .9)
@snd(-12.5)
def lamp_follow(v): b = Buf(1.9); good9(b, 0, ('B4', 'D5', 'F#5', 'A5', 'D6'), .065, 1.2); b.add(.33, note('F#6', BELL, .4)); b.add(.33, note('A6', BELL, .25)); b.add(.05, groan(1.0, 87, 116, .5)); b.add(.1, whoosh(.7, 600, 2200, 1200, .4, .3, .8)); return far_(b.x)
@snd(-13)
def lamp_missed(v): b = Buf(1.8); b.add(0, note('A5', BELL, .4)); bad(b, .08, 1.2); b.add(.1, slide(1.0, 587, 233, (1, .4, .2), .26, .9)); b.add(.3, trumpet(.7, [(0, 233), (.2, 262), (.7, 175)], [(0, O), (.3, A), (.7, O)]) * .5); return far_(b.x)
@snd(-13)
def masts_sway(v): b = Buf(2.8); b.add(0, groan(2.4, 55, 78, 1.3)); b.add(.2, woodcreak(2.0, 1.2, 10, 30)); b.add(0, layer_w(2.4, 1.1)); b.add(.2, note('F5', MALLET, .35)); b.add(.5, note('E5', MALLET, .35)); [b.add(.5 + .5 * i, clonk(b, .5 + .5 * i, 480, .4) or np.zeros(1)) for i in range(4)]; return far_(b.x)
@snd(-12)
def beam_strikes(v): b = Buf(1.7); b.add(0, tone(1.1, curve([(0, 2093), (.05, 1175), (1.1, 1047)], 1.1, True), (1, .6, .45, .3, .2), 17, .015, .002, .9, .34, .006)); b.add(0, bp(noise(1.1), 1500, 9000) * dec(1.1, .3) * 1.0); b.add(0, thump(150, 60, .12, 1.0, .03)); return far_(b.x)
@snd(-14)
def oil_burns(v): b = Buf(1.8); b.add(0, whoosh(.5, 300, 1500, 700, .7, .2, 1.6, .7)); b.add(.1, bp(noise(1.5), 200, 1600) * (1 + .7 * np.sin(2 * np.pi * 13 * T(1.5) + 2 * np.sin(2 * np.pi * 2.2 * T(1.5)))) * dec(1.5, .5) * 1.1); b.add(.1, grains(1.4, 40, lambda u: 1 - u, 1500, 8000, .004) * .9); b.add(0, click(4, 1500, 9000, .8)); return high(b.x)
@snd(-14.5)
def lookout_low(v): b = Buf(2.2); b.add(0, groan(1.2, 116, 58, 1.0)); b.add(.1, rustle(1.2, 500, 4200, 9, 1.0)); good9(b, .7, ('D5', 'A5', 'D6'), .09, 1.0); mast(b, .95, .6, 82); return far_(b.x)
AHOY = lambda k=1.0, s=1.0: cat(trumpet(.34 * s, [(0, 220 * k), (.1, 262 * k), (.34 * s, 247 * k)], [(0, I_), (.34 * s, HM)]), .05, trumpet(.3 * s, [(0, 294 * k), (.3 * s, 294 * k)], [(0, A), (.3 * s, A)]), trumpet(.8 * s, [(0, 370 * k), (.3, 392 * k), (.8 * s, 294 * k)], [(0, O), (.4, O), (.8 * s, I_)]))
@snd(-12.5)
def ship_ahoy(v): return far_(cat(AHOY(), .5), .22, 1.7)
# =============================================================== the story
@snd(-15)
def ship_passes(v): b = Buf(3.2); b.add(0, groan(2.6, 65, 82, .8)); b.add(0, layer_w(2.8, 1.0)); b.add(.4, woodcreak(2.2, .9, 16, 26)); b.add(1.1, modal(587, HULLBELL, .4)); b.add(1.45, modal(587, HULLBELL, .3)); return far_(b.x, .2, 1.4)
@snd(-19)
def wheel_far(v): b = Buf(3.0); spokes(b, 0, 8, .3, .9, 220, 1.0); b.add(0, rolls(2.6, 6, 80, MAST, .6, lambda u: np.sin(np.pi * u))); return far_(lp(b.x, 2200), .5, 1.8)
@snd(-14.5)
def wheel_counts(v): b = Buf(3.4); [b.add(.32 * i, modal(196 * 2 ** (i / 24), WOOD, 1.1)) or b.add(.32 * i, click(3, 1000, 7000, .8)) or b.add(.32 * i, thump(130, 74, .04, .8)) for i in range(8)]; b.add(2.72, modal(196, WOOD, .6)); b.add(0, woodcreak(2.9, .6, 14, 22)); return far_(b.x, .2, 1.1)
@snd(-15)
def log_groans(v): b = Buf(2.6); b.add(0, groan(2.2, 58, 73, 1.4)); b.add(.4, rolls(1.6, 3.4, 92, MAST, .8, lambda u: np.sin(np.pi * u))); return far_(b.x)
@snd(-15.5)
def ram_happy(v): b = Buf(1.3); [b.add(t, hollow(call(.24, [(0, 262 * k), (.08, 392 * k), (.24, 330 * k)], [(0, E_), (.1, A), (.24, E_)], rough=.03), (240, 520, 900), .6) * 1.3) for t, k in ((0, 1), (.3, 1.19))]; [b.add(.06 + .3 * i, clonk(b, .06 + .3 * i, 640, .6) or np.zeros(1)) for i in range(3)]; return high(b.x)
@snd(-13)
def mast_sighs(v): b = Buf(3.2); b.add(0, groan(2.6, 73, 49, 1.0)); b.add(.2, boatv(2.2, [(0, 98), (.6, 104), (2.2, 65)], [(0, HM), (.6, O), (2.2, HM)], 6) * .8); b.add(.3, modal(196, DULL, .8)); return far_(b.x, .26, 1.7)
@snd(-13)
def pennant_up(v): b = Buf(3.4); [b.add(.22 * i, creak(.16, 50 + 6 * i, 70 + 6 * i, RUST, .6, .5)) for i in range(8)]; b.add(.2, flap(2.6, 5, 16, 900, 1.1, lambda u: .3 + .7 * u)); [b.add(.35 + .28 * i, note(n, MALLET, .5)) for i, n in enumerate(('B4', 'D5', 'F#5', 'A5', 'B5'))]; b.add(1.8, note('D6', BELL, .5)); b.add(1.8, note('F#5', BELL, .4)); b.add(1.8, note('D5', MALLET, .5)); return far_(b.x, .22, 1.5)
@snd(-18)
def chalk(v): b = Buf(1.6); [b.add(t, bp(noise(d), 1700, 6800) * swell(d, .4) * 1.1 + creak(d, 160, 220, BLADE, .2, .5)[:N(d)]) for t, d in ((0, .34), (.44, .16), (.72, .5))]; b.add(1.3, click(2, 1800, 9000, .7)); return high(b.x)
@snd(-19)
def lookout_far(v): return room(lp(cat(trumpet(.3, [(0, 233), (.3, 220)], [(0, I_), (.3, HM)]), .16, trumpet(.3, [(0, 233), (.3, 220)], [(0, I_), (.3, HM)]), .16, trumpet(.8, [(0, 247), (.2, 262), (.8, 196)], [(0, I_), (.4, I_), (.8, HM)]), .6), 1500), .7, 2.4, 2200, .12)
@snd(-12.5)
def lookout_calls(v): b = Buf(3.6); b.add(0, cat(AHOY(.94, 1.1), .1)); [b.add(.05 + .12 * i, flap(.5, 20, 9, 700, .7, lambda u: 1 - u)) for i in range(6)]; b.add(.0, modal(294, HULLBELL, .5)); return far_(b.x, .3, 2.0)
@snd(-16.5)
def spyglass(v): b = Buf(1.6); [b.add(.26 * i, bp(noise(.2), 900, 4600) * swell(.2, .8) * .9) or b.add(.26 * i + .18, modal(740 * 1.12 ** i, KNOB, .5)) or b.add(.26 * i + .18, click(2, 1800, 9000, .7)) for i in range(3)]; b.add(.9, note('A5', BELL, .22)); b.add(1.04, note('D6', BELL, .22)); return high(b.x)
@snd(-15)
def coats_fold(v): b = Buf(4.4); [b.add(.34 * i, rustle(.5, 380, 3400, 7, .9 - .05 * i)) or b.add(.34 * i + .2, thump(120 - 5 * i, 50, .1, .7 - .04 * i, .03)) for i in range(9)]; b.add(3.1, breath(1.2, 0, .8)); b.add(3.2, groan(1.0, 62, 46, .4)); return far_(b.x, .2, 1.3)
@snd(-15)
def one_note(v): sec = 4.2; b = Buf(4.4); x = tone(sec, 220, (1, .5, .6, .25, .2, .1), 4.2, .003, 1.4, 1.2, .3, .003); y = tone(sec, 110, (1, .7, .3, .2), 3.1, .003, 1.8, 1.2, .3, .004); b.add(0, x * (1 + .16 * np.sin(2 * np.pi * .9 * T(sec)))); b.add(0, y); b.add(0, paint(noise(sec), lambda f, t: hump(f, 440, .05), 1024) * swell(sec, .6) * 4); return far_(lp(b.x, 2600), .5, 2.6)
# =============================================================== attacks
@snd(-13, 2)
def foe_mindbelow(v): b = Buf(1.1); b.add(0, slide(.4, 880, 262, (1, .3, .1), .3, .85)); mast(b, .4, 1.0, (130, 118)[v]); clonk(b, .42, 520, .9); return high(b.x)
@snd(-13.5, 2)
def foe_longkick(v): b = Buf(.8); b.add(0, whoosh(.26, 500, 2100, 900, .5, .6, 1.3)); b.add(.0, creak(.2, 90, 160, TIMBER, .7, .5)); b.add(.2, modal((208, 220)[v], WOOD, 1.4)); b.add(.2, thump(150, 60, .07, 1.2, .02, 2)); b.add(.2, click(4, 800, 6000, 1.0)); return high(b.x)
@snd(-13, 2)
def foe_afterme(v): b = Buf(1.0); [b.add(.085 * i, modal(R(230, 270), WOOD, .8)) or b.add(.085 * i, thump(140, 70, .03, .8)) for i in range(6)]; b.add(.1, whoosh(.5, 300, 1300, 600, .5, .6, 1.1)); mast(b, .56, 1.0, 140); return high(b.x)
@snd(-14.5)
def foe_sharpturn(v): b = Buf(.8); b.add(0, bp(noise(.35), 700, 5200) * swell(.35, .3) * 1.7); b.add(0, creak(.3, 160, 90, TIMBER, 1.0, .4)); b.add(.2, whoosh(.3, 700, 2300, 1000, .5, .4, 1.1)); return high(b.x)
@snd(-12.5, 2)
def foe_swinground(v): b = Buf(1.2); b.add(0, whoosh(.55, 200, 1000, 420, .6, .6, 1.7)); b.add(0, woodcreak(.4, .8, 40, 80)); mast(b, .42, 1.2, (92, 87)[v]); return high(b.x)
@snd(-11.5)
def foe_boomdown(v): b = Buf(1.5); b.add(0, whoosh(.3, 900, 500, 200, .6, .7, 1.3)); mast(b, .24, 1.8, 66); b.add(.24, crunch(.5, .1, 160, 2200, 5, 1.4)); b.add(.5, rolls(.7, 7, 130, WOOD, .5, lambda u: 1 - u)); return far_(b.x)
@snd(-13.5, 2)
def foe_twohands(v): b = Buf(.8); b.add(0, creak(.12, 120, 200, RUST, .7, .5)); b.add(.1, whoosh(.2, 1800, 5200, 2400, .4, .5, 1.0)); [b.add(.2 + .03 * i, modal((1760, 2090)[i] * (1 + .04 * v), BLADE, .9)) or b.add(.2 + .03 * i, click(3, 2500, 12000, 1.2)) for i in range(2)]; return high(b.x)
@snd(-15)
def foe_chalksnap(v): b = Buf(1.0); b.add(0, click(3, 2000, 10000, 1.0)); b.add(0, modal(1500, WOOD, .6)); b.add(.03, bp(noise(.6), 1200, 7600) * dec(.6, .14) * 1.4); b.add(.04, whoosh(.5, 1300, 2600, 900, .6, .2, .8)); return high(b.x)
@snd(-15, 2)
def foe_emptysleeve(v): b = Buf(.8); b.add(0, whoosh(.3, 500, 1700, 700, .6, .5, 1.2)); canvas(b, .2, .9, (1.1, 1.2)[v]); b.add(.22, thump(200, 90, .05, .7)); return high(b.x)
@snd(-12.5, 2)
def foe_eighthands(v): b = Buf(1.2); b.add(0, whoosh(.5, 260, 1200, 500, .6, .5, 1.4)); spokes(b, .05, 8, .055, 1.0, (247, 262)[v], .98); mast(b, .46, .9, 104); return high(b.x)
@snd(-11)
def foe_fullturn(v): return wheel_rolls(v)
@snd(-12)
def foe_lean12(v): b = Buf(1.8); b.add(0, groan(1.0, 98, 62, 1.0)); mast(b, .9, 1.6, 64); b.add(.9, crunch(.5, .1, 150, 2200, 5, 1.2)); return far_(b.x)
@snd(-14)
def foe_pennant(v): b = Buf(1.1); b.add(0, flap(.9, 26, 12, 800, 1.4, lambda u: np.sin(np.pi * u) ** .6)); b.add(.0, whoosh(.5, 400, 1600, 700, .6, .5, 1.2)); canvas(b, .38, 1.0, .9); return high(b.x)
@snd(-12.5)
def foe_laidtorest(v): b = Buf(2.0); b.add(0, modal(147, DULL, 1.0)); b.add(.1, groan(.8, 78, 52, .8)); mast(b, .7, 1.5, 58); b.add(.72, bp(noise(.8), 200, 2600) * dec(.8, .2) * 1.3); return far_(b.x, .2, 1.4)
@snd(-12, 2)
def foe_sparswing(v): b = Buf(1.4); b.add(0, whoosh(.7, 170, 900, 360, .6, .6, 1.9)); b.add(.05, rustle(.6, 400, 3600, 9, .8)); mast(b, .56, 1.3, (78, 73)[v]); return far_(b.x)
@snd(-12)
def foe_whitebeam(v): return beam_strikes(v)
@snd(-14)
def foe_coatdown(v): b = Buf(1.5); b.add(0, flap(.9, 7, 15, 520, 1.2, lambda u: .4 + .6 * u)); b.add(0, slide(.8, 392, 196, (1, .3, .1), .2, .8)); canvas(b, .82, 1.1, .8); b.add(.84, thump(130, 56, .08, .8)); return high(b.x)
@snd(-13)
def foe_takelamp(v): b = Buf(1.7); b.add(0, whoosh(.5, 500, 1900, 800, .5, .6, 1.1)); b.add(.46, crunch(.2, .04, 1800, 9000, 5, 1.0)); [b.add(.46 + .02 * i, modal(R(2100, 3900), BLADE, .4)) for i in range(6)]; b.add(.48, oil_burns(0)[:N(1.15)] * .8); return high(b.x)
# =============================================================== voices: the topman is a carpenter very high up; the ram is always happy; the boom is slow and sorry; the hoods whisper
def voice(nm, call_, hurt, end, db=-20): S12['v_' + nm] = ('ch12', 2, db, call_); S12['v_%s_hurt' % nm] = ('ch12', 2, db, hurt); S12['v_%s_end' % nm] = ('ch12', 1, db, end)
def top(sec, p, F, gr=0): x = throat(sec, p, F, .03, .2, gr, .4, slope=.92); return hollow(x, (420, 760, 1300), .7) + .25 * creak(sec, 40, 70, TIMBER, 1.0, .5)[:N(sec)]
def ramv(sec, p, F): x = throat(sec, p, F, .05, .18, 26, .35, slope=.85); return hollow(x, (240, 520, 900), .8)
def boomv(sec, p, F, gr=9): return boatv(sec, p, F, gr) + .3 * groan(sec, p[0][1] * .5, p[-1][1] * .5, .8)[:N(sec)]
def hood(sec, p, F, br=.75): return throat(sec, p, F, .03, br, 0, .35, slope=.95) * .9
def wheelv(sec, p, F): x = hollow(throat(sec, p, F, .03, .2, 0, .4, slope=.8), (170, 330, 610), .9); return x + .6 * creak(sec, 16, 30, TIMBER, 1.1, .5)[:len(x)]
def blackv(sec, p, F): x = boatv(sec, p, F, 5); return x + .4 * tone(sec, curve(p, sec, True), (1, .5, .3), 5, .006, .05, sec * .4, .24, .004)[:len(x)]
voice('long_topman', lambda v: on(high(cat(top(.14, [(0, 294 + 12 * v), (.14, 330)], [(0, HM), (.14, O)]), .03, top(.34, [(0, 392 + 14 * v), (.34, 262)], [(0, O), (.34, A)])))), lambda v: on(high(top(.28, [(0, 494 + 20 * v), (.28, 262)], [(0, A), (.28, O)]))), lambda v: on(high(cat(top(.3, [(0, 392), (.3, 440)], [(0, O), (.3, A)]), top(1.0, [(0, 415), (1.0, 110)], [(0, A), (1.0, O)])), .18, .9)))
voice('headlong', lambda v: on(high(cat(ramv(.12, [(0, 262 + 12 * v), (.12, 349)], [(0, E_), (.12, A)]), .03, ramv(.3, [(0, 392 + 14 * v), (.3, 330)], [(0, A), (.3, E_)])))), lambda v: on(high(ramv(.26, [(0, 440 + 20 * v), (.26, 247)], [(0, E_), (.26, A)]))), lambda v: on(high(cat(ramv(.3, [(0, 330), (.3, 370)], [(0, E_), (.3, A)]), ramv(.9, [(0, 349), (.9, 123)], [(0, A), (.9, HM)])), .16, .8)))
voice('mind_your_head', lambda v: on(high(cat(boomv(.2, [(0, 110 + 5 * v), (.2, 123)], [(0, HM), (.2, O)]), .06, boomv(.5, [(0, 131 + 5 * v), (.5, 87)], [(0, O), (.5, HM)])))), lambda v: on(high(boomv(.36, [(0, 175 + 8 * v), (.36, 104)], [(0, A), (.36, O)], 14))), lambda v: on(high(cat(boomv(.4, [(0, 147), (.4, 131)], [(0, O), (.4, A)]), boomv(1.3, [(0, 123), (1.3, 52)], [(0, O), (1.3, HM)])), .18, 1.0)))
voice('loosed_cutter', lambda v: on(high(cat(hood(.14, [(0, 196 + 10 * v), (.14, 208)], [(0, HM), (.14, A)]), .02, hood(.26, [(0, 233 + 10 * v), (.26, 165)], [(0, A), (.26, HM)])))), lambda v: on(high(hood(.24, [(0, 294 + 14 * v), (.24, 185)], [(0, A), (.24, O)], .5))), lambda v: on(high(cat(hood(.2, [(0, 247), (.2, 220)], [(0, A), (.2, HM)], .5), hood(.8, [(0, 208), (.8, 104)], [(0, O), (.8, HM)], .8)), .14, .7)))
voice('night_coat', lambda v: on(high(coatv11(.44, [(0, 175 + 8 * v), (.14, 220 + 8 * v), (.44, 147)], [(0, U_), (.14, O), (.44, HM)]))), lambda v: on(high(coatv11(.34, [(0, 294 + 14 * v), (.34, 175)], [(0, O), (.34, U_)]))), lambda v: on(high(cat(coatv11(.3, [(0, 233), (.3, 196)], [(0, O), (.3, U_)]), rustle(.9, 400, 3200, 8, .9)), .16, .8)))
voice('good_wheel', lambda v: on(high(cat(wheelv(.22, [(0, 131 + 6 * v), (.22, 147)], [(0, HM), (.22, U_)]), .05, wheelv(.5, [(0, 165 + 6 * v), (.2, 196 + 6 * v), (.5, 185)], [(0, U_), (.2, O), (.5, U_)])), .2, .9)), lambda v: on(high(wheelv(.4, [(0, 233 + 10 * v), (.4, 139)], [(0, O), (.4, U_)]), .16, .7)), lambda v: on(far_(cat(wheelv(.5, [(0, 196), (.5, 220)], [(0, U_), (.5, O)]), wheelv(1.5, [(0, 196), (1.5, 98)], [(0, O), (1.5, HM)])), .24, 1.4)), -18)
voice('half_mast', lambda v: on(far_(blackv(1.0, [(0, 82 + 4 * v), (.3, 98 + 4 * v), (1.0, 65)], [(0, HM), (.3, O), (1.0, HM)]), .2, 1.2)), lambda v: on(far_(blackv(.5, [(0, 131 + 6 * v), (.5, 78)], [(0, O), (.5, HM)]), .16, .9)), lambda v: on(far_(cat(blackv(.7, [(0, 110), (.7, 98)], [(0, O), (.7, A)]), blackv(1.9, [(0, 98), (1.9, 44)], [(0, O), (1.9, HM)])), .28, 1.6)), -18)
voice('last_lookout', lambda v: on(far_(cat(trumpet(.24, [(0, 262 + 10 * v), (.24, 294)], [(0, O), (.24, HM)]), .04, trumpet(.6, [(0, 392 + 12 * v), (.6, 294)], [(0, O), (.6, I_)])), .22, 1.5)), lambda v: on(far_(trumpet(.5, [(0, 440 + 20 * v), (.5, 220)], [(0, A), (.5, O)]), .2, 1.2)), lambda v: on(far_(cat(trumpet(.6, [(0, 330), (.6, 294)], [(0, A), (.6, O)]), .1, fit(many(2.2, [(0, 262), (.8, 220), (2.2, 110)], [(0, A), (.8, O), (2.2, HM)]), N(2.2)) * .8), .34, 2.2)), -17)
# =============================================================== back from chapter 11 
def back(src, *names):
    for n in names: S12[n] = ('ch12',) + src[n][1:]
MISS = [n for n in ('foe_wrap11', 'foe_flapface', 'foe_squelch', 'foe_cry11', 'foe_beam11', 'puddle_new', 'puff', 'lantern_on', 'lantern_off') + tuple('v_%s%s' % (n, s) for n in ('luffling', 'sternlamp', 'dampling') for s in ('', '_hurt', '_end')) if n not in S11 or back(S11, n)]
@snd(-19)
def paper(v): b = Buf(1.2); b.add(0, sheet(.4, 1.0)); b.add(.42, sheet(.3, .7, 1.1)); b.add(.5, thump(210, 110, .03, .5)); return deck_(b.x)
S2 = S12
HARD2 = tuple(n for n in S12 if n.startswith('foe_')) + ('block_lands', 'wheel_wall', 'wheel_flat', 'wheel_jumps', 'boom_lies', 'boom_friend', 'ram_friends', 'helm_late', 'hush_rude', 'beam_strikes')
