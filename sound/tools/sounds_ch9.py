"""Sounds of chapter 9 "Stolen Property" (file ch9). Same format as sounds_ch8.py: S9[name] = (file, variants, loudness dB, function(variant)). build_ch9.py calculates them.
The archive has its own set: drawers of old wood with a brass label, wax that is soft or hard, iron wheels on rails, a brass lamp with a brass ear, two dogs of cast iron, cards that fall in place.
The archive is quiet: everything has a short tail of a low stone room. Good news are open steps of B minor that end in D (B D F# A D), bad news is always F5 E5.
The last block copies the sounds of enemies that come back from chapters 6 and 7, because a chapter loads only its own file."""
import sounds_ch2 as c2, sounds_ch34 as c3, sounds_ch5 as c5, sounds_ch6 as c6, sounds_ch7 as c7, sounds_ch8 as c8
from sounds_ch8 import *
from sounds_ch8 import cloth8, coin8, BRONZE, COIN, clonk
from sounds_ch7 import LOG, FLAP7, wings, bites, shine, good, bad, fold, ironbox, whisper
from sounds_ch6 import rustle, sheet, stamp, dingd, steps, boxy, DESK, many, oldstone
from sounds_ch5 import seq, teeth, call, man, captain, lamp
from sounds_ch34 import cat, feet, grind, rockslide, rope_pull, hollow, pipe_, hill, ROCK, BRASS, HM, EE
from sounds_ch2 import noise_, duckin, fit, slide, air, flap, rolls, clear, hall, up, BIG, wingbeat
from sounds import whistle, P, dirt, iron, on, A, O, U_, E_, I_, gloop
from dsp import *
S9 = {}
def snd(db, n=1, name=None):
    def d(f): S9[name or f.__name__] = ('ch9', n, db, f); return f
    return d
DRAWER = [(1, 1, .05), (1.62, .7, .034), (2.71, .5, .022), (4.4, .3, .012), (7.2, .16, .006)]                    # a small oak drawer
LABEL = [(1, 1, .06), (1.41, .5, .045), (2.76, .45, .03), (4.3, .2, .014)]                                      # its brass label
CAST = [(1, 1, .22), (1.33, .7, .19), (2.12, .6, .15), (2.9, .45, .11), (4.2, .3, .07), (6.1, .18, .04)]         # cast iron, short and dull
def arch(x, a=.22, s=.55): return room(x, a, s, 4200)                                                            # the low stone room of the archive
def label(b, t, a=1.0, f=2700): b.add(t, click(1.1, 3200, 12000, .45 * a)); b.add(t, modal(f * R(.98, 1.02), LABEL, .4 * a)); b.add(t + .035, modal(f * 1.08, LABEL, .25 * a))
def runs(sec, a=1.0, f=1.0, pk=.6): return a * (creak(sec, 60 * f, 150 * f, TIMBER, .8, pk) + bp(noise(sec), 260 * f, 1500 * f) * swell(sec, pk, 1.2, 2.0) * 1.3)      # a drawer runs in its rails
def stop9(b, t, f=230, a=1.0): b.add(t, click(4, 900, 7000, 1.1 * a)); b.add(t, thump(f * .95, f * .34, .055, 1.2 * a, .016, 2.4)); b.add(t, modal(f, DRAWER, 1.2 * a)); b.add(t + .004, modal(f * 1.9, HOLLOW, .4 * a)); label(b, t + .012, .9 * a)
def wax(b, t, a=1.0, f=1.0): b.add(t, thump(190 * f, 74 * f, .05, 1.0 * a, .02, 1.7)); b.add(t, gloop(.24, 5, 1.0 * a, 170 * f, 520 * f)); b.add(t, bp(noise(.13), 240, 1500 * f) * dec(.13, .035) * 1.1 * a)
def wheels(sec, f=1.0, a=1.0, env=None): return a * (rolls(sec, 11 * f, 118 * f, CAST, .8, env or (lambda u: np.sin(np.pi * u) ** .6)) + grind(sec, 90 * f, 130 * f, env or (lambda u: np.sin(np.pi * u) ** .6), .8, 13) + creak(sec, 26 * f, 52 * f, RUST, .35, .5))
def good9(b, t, ns=('B4', 'D5', 'F#5', 'A5'), gap=.075, a=1.0): good(b, t, ns, gap, a)
def cards(b, t, n, gap=.018, a=1.0): [b.add(t + gap * i * R(.8, 1.2), click(1.3, 2200, 10500, .55 * a)) or b.add(t + gap * i, bp(noise(.03), 1500, 8000) * dec(.03, .006) * .8 * a) for i in range(n)]
# =============================================================== drawers in the wall
@snd(-18, 2)
def drawer_shakes(v): b = Buf(.9); [b.add(.07 * i, modal(250 + 18 * ((i + v) % 3), DRAWER, .5 + .06 * i)) or label(b, .07 * i + .01, .5 + .06 * i, 2500 + 120 * (i % 2)) for i in range(8)]; b.add(0, runs(.6, .35, 1.2)); return arch(b.x)
@snd(-15)
def drawer_wakes(v): b = Buf(1.4); label(b, 0, 1.0); b.add(.02, runs(.34, 1.4, .9, .8)); stop9(b, .36, 205, 1.3); b.add(.4, throat(.5, [(0, 131), (.18, 156), (.5, 98)], [(0, HM), (.2, O), (.5, HM)], .06, .4, 18, .5, slope=.72), .8); bad(b, .42, .8); return arch(b.x)
# =============================================================== the slidejaw: a drawer that bites
@snd(-19, 2)
def jaw_open(v): b = Buf(.55); b.add(0, runs(.26, 1.2, 1.1 + .06 * v, .5)); label(b, .02, .8); b.add(.24, modal(330 + 22 * v, DRAWER, .7)); return arch(b.x, .16, .35)
@snd(-19, 2)
def jaw_shut(v): b = Buf(.5); b.add(0, runs(.12, .8, 1.3, .8)); stop9(b, .12, 262 + 14 * v, .9); return arch(b.x, .16, .35)
@snd(-15)
def jaw_stuck(v): b = Buf(1.3); stop9(b, 0, 235, 1.1); b.add(.05, creak(.5, 34, 70, RUST, .8, .4)); [b.add(.16 + .11 * i, modal(280 + 26 * (i % 2), DRAWER, .8 - .1 * i)) or label(b, .16 + .11 * i, .7) for i in range(5)]; good9(b, .2, ('B4', 'D5', 'F#5')); return arch(b.x)
# =============================================================== wax
@snd(-16)
def wax_on(v): b = Buf(.95); wax(b, 0, 1.2); b.add(.02, bp(noise(.3), 2200, 9000) * dec(.3, .09) * .7); wax(b, .16, .8, 1.25); b.add(.3, modal(196, DRAWER, .5)); bad(b, .2, .5); return arch(b.x)
@snd(-19, 3)
def wax_tick(v): b = Buf(.4); b.add(0, click(3, 700, 4800, .9)); b.add(0, thump(230 + 16 * v, 100, .035, 1.0, .012)); b.add(0, modal(340 + 30 * v, STONE, .8)); b.add(.006, grains(.12, 110, lambda u: 1 - u, 1500, 6000, .004, .8)); return arch(b.x, .14, .3)
@snd(-14.5, 2)
def wax_breaks(v): b = Buf(1.0); b.add(0, click(6, 1000, 8500, 1.4)); b.add(0, crunch(.24, .035, 600, 5200, 5, 1.3)); b.add(0, modal(410 + 40 * v, STONE, 1.0)); b.add(.02, grains(.5, 130, lambda u: (1 - u) ** 1.6, 1400, 7000, .006, 1.0)); good9(b, .04, ('F#5', 'A5'), .07, .8); return arch(b.x, .18, .4)
@snd(-17)
def wax_melts(v): b = Buf(1.3); b.add(0, gloop(1.0, 16, 1.0, 140, 460)); b.add(0, bp(noise(.9), 1800, 7500) * dec(.9, .25) * .7); wax(b, .3, .8, .85); wax(b, .52, .6, .75); good9(b, .25, ('D5', 'F#5', 'A5'), .08, .7); return arch(b.x)
@snd(-19, 2)
def wax_drop(v): b = Buf(.55); wax(b, 0, 1.0, 1.1 + .12 * v); b.add(.03, bp(noise(.3), 3000, 9500) * dec(.3, .08) * .7); return arch(b.x, .16, .35)
@snd(-13)
def seal_breaks(v): b = Buf(2.2); b.add(0, click(9, 800, 7500, 1.6)); b.add(0, thump(230, 50, .16, 1.6, .03, 2.8)); b.add(0, crunch(.5, .08, 420, 4200, 5, 1.6)); b.add(0, modal(150, STONE, 1.2)); b.add(.03, grains(1.0, 160, lambda u: (1 - u) ** 1.5, 1100, 6500, .008, 1.1)); b.add(.1, gloop(.7, 9, .7, 110, 330)); good9(b, .12, ('B4', 'D5', 'F#5', 'A5', 'D6'), .08, 1.1); return arch(duckin(b.x), .26, .8)
@snd(-17, 2)
def seal_cold(v): b = Buf(.6); b.add(0, click(4, 900, 6500, 1.1)); b.add(0, modal(290 + 24 * v, STONE, 1.3)); b.add(0, thump(210, 92, .04, 1.1, .012)); b.add(.004, modal(640 + 30 * v, ROCK, .5)); return arch(b.x, .2, .4)
@snd(-16)
def seal_glows(v): b = Buf(1.5); b.add(0, flame(1.0, .2, .9)); b.add(0, bp(noise(.9), 2600, 9800) * dec(.9, .2) * .6); b.add(.05, gloop(.9, 10, .7, 160, 420)); [b.add(.12 + .09 * i, note(n, BELL, .4)) for i, n in enumerate(('F#5', 'A5', 'D6'))]; return arch(b.x, .24, .7)
# =============================================================== shelves on rails
@snd(-15.5)
def crank_iron(v): b = Buf(1.15); [b.add(.1 * i, click(2.6, 1400, 9000, .9)) or b.add(.1 * i, modal(520 + 26 * ((i + v) % 3), CAST, .45)) or b.add(.1 * i, thump(240, 120, .018, .6)) for i in range(8)]; b.add(0, creak(.85, 30, 44, RUST, .7, .5)); clonk(b, .84, 610, 1.1); return arch(b.x, .2, .4)
@snd(-15, 2)
def shelf_rolls(v): b = Buf(1.7); b.add(0, wheels(1.2, 1.0 + .07 * v, 1.2)); b.add(.0, dirt(1.2, 120, 700, .5, .7)); clonk(b, 1.12, 420 + 24 * v, 1.2); b.add(1.12, thump(170, 58, .09, 1.2, .024, 2.3)); [b.add(1.16 + .05 * i, modal(300 + 30 * i, WOOD, .35)) for i in range(4)]; return arch(b.x)
@snd(-13.5, 2)
def shelf_hits(v): b = Buf(1.2); b.add(0, click(8, 800, 7500, 1.5)); b.add(0, thump(230, 54, .13, 1.6, .028, 2.7)); b.add(0, modal(168 + 12 * v, WOOD, 1.4)); b.add(0, modal(320, CAST, .6)); [b.add(.05 + .06 * i, thump(300 - 20 * i, 120, .03, .7 - .08 * i)) or b.add(.05 + .06 * i, bp(noise(.05), 900, 5200) * dec(.05, .012) * .8) for i in range(6)]; return arch(duckin(b.x), .2, .45)
@snd(-15)
def exit_opens(v): b = Buf(2.1); clonk(b, 0, 700, 1.1); b.add(.1, modal(290, IRON, .7)); b.add(.12, creak(.9, 22, 40, RUST, .9, .4)); b.add(.95, thump(180, 60, .1, 1.1, .03, 2.2)); good9(b, .3, ('B4', 'D5', 'F#5', 'A5', 'D6'), .09); return arch(b.x, .28, .9)
# =============================================================== the lamp that hears
@snd(-18)
def ear_loud(v): b = Buf(1.1); b.add(0, modal(hz('B4'), BRASS, .5)); b.add(.0, slide(.8, hz('B3'), hz('F4'), (1, .5, .25, .12), .3, .8, .004, 7, .01)); b.add(.0, creak(.6, 24, 52, RUST, .5, .6)); b.add(.1, modal(1480, LABEL, .5)); return arch(b.x)
@snd(-13.5)
def ear_full(v): b = Buf(1.5); [b.add(.09 * i, modal(hz('F5') * (1.0 if i % 2 else 1.06), BRASS, .8)) or b.add(.09 * i, click(3, 1800, 9500, .9)) for i in range(7)]; b.add(.0, slide(1.0, 233, 466, (1, .6, .4, .25, .15), .4, .9, .006, 11, .015)); bad(b, .62, 1.0); return arch(b.x, .26, .7)
@snd(-19)
def ear_empty(v): b = Buf(.9); b.add(0, slide(.4, hz('F4'), hz('B3'), (1, .3, .1), .22, .3, .003)); b.add(.1, note('D5', MALLET, .35)); b.add(.2, note('F#5', MALLET, .3)); return arch(b.x)
@snd(-14.5)
def hush_falls(v): b = Buf(2.0); b.add(0, modal(hz('B3'), BRASS, .9)); b.add(0, slide(.9, 392, 98, (1, .5, .3, .15), .4, .4, .005)); b.add(.1, creak(.7, 40, 14, RUST, .8, .3)); b.add(.2, whoosh(.9, 1600, 700, 220, .8, .2, 1.1)); good9(b, .3, ('B4', 'D5', 'F#5', 'A5'), .1, .9); return arch(b.x, .3, .9)
@snd(-15)
def lamp_dark(v): b = Buf(2.0); b.add(0, click(4, 1400, 9000, 1.0)); b.add(0, modal(880, GLASS, .6)); b.add(.02, slide(1.2, 494, 123, (1, .5, .25), .4, .5, .004)); b.add(.1, air(1.7, [(0, 900, .6), (.6, 420, 1.2), (1.7, 180, 0)], .8, 1.2, 1.3)); bad(b, .25, .9); return arch(b.x, .32, 1.0)
# =============================================================== Row Nine
@snd(-14)
def shelves_close(v): b = Buf(2.6); clonk(b, 0, 390, 1.2); b.add(.08, wheels(2.3, .62, 1.5, lambda u: min(1, u * 4) * (1 - max(0, u - .8) * 4))); b.add(.1, dirt(2.2, 70, 380, 1.4, 1.2)); [b.add(.4 + .45 * i, thump(120, 46, .1, .9, .03, 2.2)) for i in range(4)]; bad(b, .2, .9); return arch(b.x, .3, 1.0)
@snd(-14)
def shelves_held(v): b = Buf(1.8); b.add(0, click(7, 700, 6500, 1.3)); b.add(0, thump(190, 50, .14, 1.4, .03, 2.6)); b.add(0, modal(142, ROCK, 1.3)); b.add(.02, creak(1.1, 46, 10, RUST, 1.1, .2)); b.add(.03, grind(.7, 110, 50, lambda u: 1 - u, 1.0, 16)); good9(b, .3, ('B4', 'D5', 'F#5', 'A5')); return arch(b.x, .26, .8)
@snd(-13)
def shelves_bite(v): b = Buf(1.3); b.add(0, click(9, 900, 8500, 1.6)); b.add(0, thump(220, 46, .16, 1.6, .03, 2.8)); b.add(0, modal(130, CAST, 1.2)); b.add(0, modal(236, WOOD, 1.2)); [b.add(.06 + .055 * i, bp(noise(.05), 800, 5200) * dec(.05, .012) * .8) for i in range(6)]; bad(b, .1); return arch(duckin(b.x), .24, .6)
@snd(-14.5)
def vault_opens(v): b = Buf(3.0); [b.add(.16 * i, click(5, 1100, 8500, 1.1)) or b.add(.16 * i, modal(360 - 18 * i, CAST, .9)) for i in range(5)]; b.add(.85, modal(98, BRONZE, 1.0)); b.add(.9, creak(1.3, 9, 24, RUST, 1.1, .5)); b.add(.9, grind(1.2, 58, 88, lambda u: np.sin(np.pi * u), 1.1, 11)); b.add(2.1, thump(150, 44, .14, 1.2, .03, 2.4)); good9(b, .95, ('B4', 'D5', 'F#5', 'A5', 'D6'), .11); return arch(b.x, .34, 1.2)
# =============================================================== the two halves of a dog
@snd(-15)
def dogs_apart(v): b = Buf(1.7); [b.add(t, thump(150, 56, .06, 1.0, .02, 2)) or b.add(t, modal(210, CAST, .5)) or b.add(t, click(4, 700, 5200, .7)) for t in (0, .17, .34, .5, .66)]; b.add(.1, wheels(1.4, .8, 1.0, lambda u: u ** .7)); b.add(.8, slide(.8, 147, 311, (1, .6, .4, .2), .35, .9, .005)); bad(b, .85, .9); return arch(b.x)
@snd(-12)
def shelf_slam(v): b = Buf(2.2); b.add(0, click(12, 800, 9000, 1.8)); b.add(0, thump(240, 38, .24, 2.0, .04, 3.1)); b.add(0, modal(104, CAST, 1.5)); b.add(0, modal(186, WOOD, 1.6)); b.add(0, modal(330, BRASS, .5)); b.add(.02, crunch(.3, .05, 400, 3800, 5, 1.2)); [b.add(.22 + .11 * i + R(0, .03), thump(280 - 14 * i, 110, .035, .9 - .07 * i)) or b.add(.22 + .11 * i, bp(noise(.07), 700, 4800) * dec(.07, .016) * .9) for i in range(9)]; return hall(duckin(b.x), .3, 1.0, 4200)
# =============================================================== Phoebe's card
@snd(-18, 2)
def card_line(v): b = Buf(1.1); [b.add(t, bp(noise(.09), 1700, 6500) * swell(.09, .4) * 1.4) for t in (0, .11, .2, .33, .42)]; b.add(.55, note(('F#5', 'A5')[v], MALLET, .6)); b.add(.62, note(('A5', 'D6')[v], MALLET, .5)); return arch(b.x, .16, .35)
@snd(-13.5)
def card_done(v): b = Buf(2.4); stamp(b, 0, 1.2); b.add(.12, rustle(.4, 1200, 6500, 9, .8)); good9(b, .2, ('B4', 'D5', 'F#5', 'A5', 'D6', 'F#6'), .09, 1.2); b.add(.75, note('D6', BELL, .7)); b.add(.75, note('A5', BELL, .4)); return arch(b.x, .28, .9)
@snd(-15)
def card_blot(v): b = Buf(1.0); b.add(0, bubble(170, 1.3, .12, 1.3)); b.add(0, bp(noise(.22), 500, 3600) * dec(.22, .05) * 1.6); b.add(.03, gloop(.3, 6, .9, 150, 480)); bad(b, .1, 1.0); return arch(b.x)
@snd(-17, 2)
def ink_spit(v): b = Buf(.7); b.add(0, bubble(260 + 40 * v, 1.6, .07, 1.0)); b.add(.02, whoosh(.5, 900, 2100, 700, .45, .3, 1.3, .6)); b.add(.0, gloop(.25, 4, .8, 220, 640)); return arch(b.x, .16, .35)
@snd(-14.5)
def ink_stopped(v): b = Buf(.95); b.add(0, click(5, 1000, 7500, 1.2)); b.add(0, thump(240, 90, .06, 1.2, .016)); b.add(0, bp(noise(.3), 700, 4800) * dec(.3, .06) * 1.6); b.add(.02, gloop(.3, 7, .8, 260, 800)); good9(b, .06, ('D5', 'F#5', 'A5'), .07); return arch(b.x, .16, .4)
# =============================================================== the pages with sevens
@snd(-21, 3)
def page_falls(v): b = Buf(1.1); b.add(0, rustle(.9, 1500 + 150 * v, 7200, 5 + v, .9, .4)); b.add(.85, bp(noise(.08), 900, 4800) * dec(.08, .02) * .8); return arch(b.x, .2, .5)
@snd(-14.5)
def page_right(v): b = Buf(1.3); b.add(0, rustle(.25, 1600, 7500, 14, 1.0)); good9(b, .06, ('F#5', 'A5', 'D6'), .08, 1.1); b.add(.3, note('F#6', BELL, .35)); return arch(b.x, .22, .6)
@snd(-15)
def page_wrong(v): b = Buf(1.1); b.add(0, rustle(.3, 900, 4800, 11, 1.1)); b.add(.1, runs(.22, 1.0, 1.2, .8)); stop9(b, .34, 215, .9); bad(b, .1, 1.0); return arch(b.x)
@snd(-17)
def page_eaten(v): b = Buf(.95); [b.add(.1 * i, crunch(.07, .014, 1500, 7500, 4, .9)) for i in range(5)]; b.add(0, rustle(.6, 1500, 6800, 16, .7)); bad(b, .35, .8); return arch(b.x)
# =============================================================== the Index
@snd(-14)
def filed_in(v): b = Buf(1.5); b.add(0, whoosh(.32, 700, 2300, 900, .5, .5, 1.5)); b.add(.1, runs(.3, 1.3, 1.0, .8)); stop9(b, .42, 190, 1.5); [b.add(.62 + .13 * i, modal(240, DRAWER, .8)) or label(b, .62 + .13 * i, .6) for i in range(3)]; bad(b, .45, 1.0); return arch(duckin(b.x), .24, .6)
@snd(-14)
def filed_out(v): b = Buf(1.4); label(b, 0, 1.0); b.add(0, runs(.2, 1.5, 1.3, .7)); stop9(b, .2, 280, 1.1); b.add(.2, whoosh(.4, 600, 2600, 1100, .5, .3, 1.4)); good9(b, .22, ('B4', 'D5', 'F#5', 'A5', 'D6'), .07, 1.1); return arch(b.x, .22, .5)
@snd(-15.5, 4)
def count_click(v): b = Buf(.6); clonk(b, 0, 520 + 60 * v, 1.2); b.add(0, modal(hz(('B4', 'C#5', 'D5', 'E5')[v]), BRASS, .6)); cards(b, .02, 5); return arch(b.x)
@snd(-13)
def one_short(v): b = Buf(2.6); dingd(b, 0, 'F5', 1.0); [b.add(.1 + .055 * i, click(2, 1500, 9000, .8)) or b.add(.1 + .055 * i, modal(420 + 40 * (i % 4), CAST, .4)) for i in range(20)]; b.add(.1, slide(1.6, 440, 82, (1, .5, .35, .2), .4, .5, .006, 9, .02)); b.add(.3, creak(1.4, 60, 12, RUST, .9, .3)); cards(b, .5, 40, .03, .9); good9(b, .6, ('B4', 'D5', 'F#5', 'A5', 'D6'), .1, .9); return arch(b.x, .3, 1.0)
# =============================================================== sounds for the story
@snd(-18)
def lamp_talks(v): b = Buf(1.6); b.add(0, modal(hz('B4'), BRASS, .3)); b.add(.05, tone(1.2, curve([(0, 233), (.2, 262), (.5, 233), (.8, 247), (1.2, 196)], 1.2, True), (1, .55, .4, .3, .2, .1), 5, .006, .04, .3, .4, .004) * (1 + .5 * np.sin(2 * np.pi * 27 * T(1.2)))); b.add(.05, bp(noise(1.1), 900, 3800) * swell(1.1, .4) * .35); return arch(b.x, .3, .8)
@snd(-19, 2)
def page(v): b = Buf(.7); b.add(0, rustle(.5, 1300, 7200, 8 + 2 * v, 1.1, .5)); b.add(.42, bp(noise(.09), 700, 4200) * dec(.09, .02) * .9); return arch(b.x, .18, .4)
@snd(-19)
def shelves_far(v): b = Buf(3.4); b.add(0, lp(wheels(2.8, .55, 1.4), 900)); [b.add(.3 + .6 * i, lp(thump(120, 44, .12, .9, .03, 2.0), 700)) for i in range(5)]; b.add(2.75, lp(modal(150, CAST, 1.0), 1200)); return hall(b.x, .5, 1.6, 2600)
@snd(-19)
def phone_off(v): b = Buf(1.1); [b.add(.11 * i, note(n, MALLET, .5)) for i, n in enumerate(('A5', 'F#5', 'D5', 'B4'))]; b.add(.5, click(2, 1500, 7000, .5)); return room(b.x, .14, .3, 5200)
@snd(-15)
def stone_click(v): b = Buf(1.7); b.add(0, grind(.7, 62, 84, lambda u: np.sin(np.pi * u), 1.0, 12)); b.add(.7, click(7, 900, 7000, 1.3)); b.add(.7, modal(210, ROCK, 1.4)); b.add(.7, thump(200, 66, .08, 1.2, .02, 2.4)); b.add(.74, modal(480, STONE, .6)); return arch(b.x, .34, 1.0)
@snd(-19)
def coat(v): b = Buf(.9); b.add(0, flap(.5, 20, 12, 700, 1.2, lambda u: np.sin(np.pi * u))); b.add(0, bp(noise(.6), 320, 2600) * swell(.6, .35) * 1.4); return arch(b.x, .16, .35)
@snd(-15.5)
def index_talks(v): b = Buf(2.0); [b.add(.13 * i, clonk_(i)) for i in range(9)]; b.add(.0, vindex(1.4, [(0, 98), (.3, 110), (.7, 92), (1.4, 73)], [(0, HM), (.3, O), (.8, A), (1.4, HM)]), .9); return arch(b.x, .3, .9)
@snd(-15.5)
def index_counts(v): b = Buf(2.5); [clonk(b, .5 * i, 520 + 50 * i, 1.1) or b.add(.5 * i, modal(hz(n), BRASS, .5)) or cards(b, .5 * i + .03, 7) for i, n in enumerate(('B4', 'C#5', 'D5', 'E5'))]; return arch(b.x, .3, .9)
@snd(-15)
def drawers_close(v):                                     # a whole wall of drawers goes shut, one after the other, and the last one is a little late
    b = Buf(2.8); t = 0.0
    for i in range(15): b.add(t, runs(.09, .5, 1.3)); stop9(b, t + .08, R(190, 300), R(.55, .85)); t += .11 - .003 * i
    stop9(b, t + .55, 250, 1.0); label(b, t + .75, .5); return arch(b.x, .34, 1.1)
def clonk_(i): b = Buf(.3); clonk(b, 0, 380 + 45 * ((i * 3) % 5), .5); return b.x
# =============================================================== the enemies hit
@snd(-14, 2)
def foe_drawershut(v): b = Buf(.8); b.add(0, runs(.09, 1.0, 1.4, .8)); stop9(b, .08, 205 + 14 * v, 1.6); b.add(.08, crunch(.1, .02, 700, 5200, 5, .8)); return arch(b.x, .18, .4)
@snd(-13.5, 2)
def foe_pullout(v): b = Buf(1.0); label(b, 0, .8); b.add(0, runs(.22, 1.6, .85, .8)); b.add(.0, whoosh(.3, 500, 1800, 600, .6, .5, 1.3)); stop9(b, .22, 160 + 10 * v, 1.7); b.add(.22, thump(230, 50, .12, 1.4, .026, 2.7)); cards(b, .26, 12, .02); return arch(duckin(b.x), .2, .45)
@snd(-15)
def foe_sealon(v): b = Buf(.95); wax(b, 0, 1.4, .9); b.add(.0, bp(noise(.4), 2400, 9500) * dec(.4, .1) * .8); stamp(b, .14, .9); return arch(b.x)
def dog(sec, p, F, gr=26, a=1.0): x = drive(throat(sec, p, F, .05, .16, gr, .6, slope=.68), 1.6); return a * (iron(x, .55) + .2 * fit(modal(p[0][1] * 1.5, CAST, 1.0), len(x)))      # cast iron that barks
@snd(-13.5, 2)
def foe_bark9(v): b = Buf(1.0); b.add(0, click(5, 700, 5200, 1.0)); b.add(0, dog(.2, [(0, 147 + 10 * v), (.05, 233), (.2, 110)], [(0, O), (.06, A), (.2, O)], 24, 1.4)); b.add(.26, dog(.26, [(0, 156 + 10 * v), (.06, 247), (.26, 98)], [(0, O), (.08, A), (.26, U_)], 24, 1.2)); b.add(0, thump(200, 70, .08, 1.0, .02)); return arch(b.x, .26, .7)
@snd(-15, 2)
def foe_wag9(v): b = Buf(.85); [b.add(t, whoosh(.2, 600, 1900, 700, .5, .4, 1.1)) or b.add(t + .1, thump(200 - 10 * v, 84, .05, 1.0, .016)) or b.add(t + .1, modal(260 + 20 * v, CAST, .7)) for t in (0, .2)]; return arch(b.x, .18, .4)
@snd(-13)
def foe_kickshelf(v): b = Buf(1.5); b.add(0, click(8, 800, 7000, 1.4)); b.add(0, thump(220, 52, .12, 1.5, .026, 2.7)); b.add(0, modal(176, WOOD, 1.4)); b.add(0, modal(290, CAST, .6)); [b.add(.12 + .08 * i + R(0, .03), thump(290 - 16 * i, 116, .034, .9 - .08 * i)) or b.add(.12 + .08 * i, bp(noise(.06), 800, 5000) * dec(.06, .014) * .9) for i in range(8)]; return arch(duckin(b.x), .24, .6)
@snd(-15, 2)
def foe_finger9(v): b = Buf(.8); b.add(0, whoosh(.24, 900, 3000, 1100, .4, .5, 1.2)); b.add(.16, click(4, 1500, 9500, 1.2)); b.add(.16, modal(820 + 50 * v, BRASS, .8)); b.add(.16, thump(250, 100, .04, 1.0, .014)); return arch(b.x, .2, .45)
@snd(-15)
def foe_greenlight(v): b = Buf(1.3); b.add(0, click(3, 1800, 9500, .9)); b.add(0, modal(1240, GLASS, .6)); b.add(0, tone(1.0, curve([(0, 370), (.1, 415), (1.0, 392)], 1.0, True), (1, .6, .4, .3, .2, .14, .1), 0, 0, .01, .4, .4, .006) * (1 + .6 * np.sin(2 * np.pi * 44 * T(1.0)))); b.add(0, bp(noise(.8), 2200, 9000) * dec(.8, .2) * .7); return arch(b.x, .24, .6)
@snd(-12)
def foe_quiet9(v): b = Buf(2.2); b.add(0, click(10, 900, 9000, 1.7)); b.add(0, thump(230, 44, .2, 1.7, .036, 2.9)); b.add(0, tone(1.3, curve([(0, 349), (.08, 466), (1.3, 311)], 1.3, True), (1, .8, .65, .5, .4, .3, .2, .15), 6, .008, .004, .7, .6, .007)); b.add(0, modal(hz('B3'), BRASS, 1.3)); b.add(0, bp(noise(1.1), 700, 6500) * dec(1.1, .25) * 1.4); return hall(duckin(b.x), .34, 1.3, 4600)
@snd(-15.5, 2)
def foe_drip(v): b = Buf(.8); b.add(0, bp(noise(.35), 2600, 9500) * dec(.35, .1) * .9); wax(b, 0, 1.4, .95 + .1 * v); b.add(.0, click(4, 800, 5200, .9)); b.add(.06, gloop(.4, 7, .7, 160, 480)); return arch(b.x)
@snd(-17)
def foe_saw(v): b = Buf(.9); b.add(0, wheels(.6, 1.5, 1.2, lambda u: 1 - u)); b.add(0, bp(noise(.4), 200, 1600) * dec(.4, .12) * 1.2); return arch(b.x)      # the two dogs push: the slam itself is shelf_slam
@snd(-13)
def foe_filed9(v): b = Buf(1.3); stamp(b, 0, 1.6); b.add(0, thump(220, 48, .14, 1.4, .03, 2.8)); b.add(.02, runs(.3, 1.2, .8, .3)); stop9(b, .3, 170, 1.0); cards(b, .1, 14, .02); return arch(duckin(b.x), .24, .6)
@snd(-14)
def foe_cards9(v): b = Buf(1.2); b.add(0, whoosh(.6, 700, 2800, 1000, .7, .25, 1.4)); cards(b, 0, 46, .013, 1.2); b.add(0, flap(.6, 44, 26, 1500, 1.1, lambda u: 1 - u)); b.add(0, click(5, 1200, 9000, 1.0)); return arch(b.x, .2, .5)
@snd(-13)
def foe_cross9(v): b = Buf(1.4); [b.add(t, whoosh(.26, 900, 3600, 1200, .4, .5, 1.4)) or b.add(t + .12, click(6, 1400, 10000, 1.4)) or b.add(t + .12, modal(560 + 110 * i, CAST, .9)) or b.add(t + .12, thump(230, 60, .09, 1.2, .022, 2.5)) for i, t in enumerate((0, .2))]; cards(b, .32, 16, .02); return arch(duckin(b.x), .24, .6)
@snd(-12.5)
def foe_fullturn9(v): b = Buf(1.9); b.add(0, click(9, 800, 7500, 1.5)); b.add(0, wheels(1.2, 1.7, 1.6, lambda u: 1 - .5 * u)); b.add(0, thump(230, 46, .18, 1.6, .034, 2.9)); b.add(0, whoosh(1.0, 500, 1900, 400, .7, .3, 1.6, 1, 1.4, .8, 9, .4)); clonk(b, 1.1, 360, 1.3); b.add(1.1, thump(160, 50, .12, 1.2, .03)); return arch(duckin(b.x), .26, .8)
@snd(-12)
def foe_oneshort9(v): b = Buf(2.2); dingd(b, 0, 'B5', 1.3); b.add(0, click(9, 900, 9000, 1.6)); b.add(0, thump(240, 44, .2, 1.8, .036, 3.0)); b.add(0, modal(116, BRONZE, 1.1)); [stop9(b, .05 + .05 * i, R(180, 280), .7) for i in range(8)]; cards(b, .1, 40, .02, 1.0); return hall(duckin(b.x), .3, 1.1, 4400)
# =============================================================== voices without words
def voice(nm, call_, hurt, end, db=-20): S9['v_' + nm] = ('ch9', 2, db, call_); S9['v_%s_hurt' % nm] = ('ch9', 2, db, hurt); S9['v_%s_end' % nm] = ('ch9', 1, db, end)
def jawv(sec, p, F, gr=20): x = hollow(throat(sec, p, F, .06, .3, gr, .6, slope=.75), (240, 520, 980), .9); return drive(x + .35 * fit(creak(sec, 40, 90, TIMBER, 1.0, .5), len(x)), 1.3)      # a voice in a wooden box
voice('slidejaw', lambda v: on(arch(cat(jawv(.14, [(0, 165 + 10 * v), (.14, 208)], [(0, HM), (.14, A)]), .03, jawv(.3, [(0, 220 + 10 * v), (.3, 123)], [(0, A), (.3, U_)])), .2, .4)),
    lambda v: on(arch(jawv(.26, [(0, 294 + 18 * v), (.26, 165)], [(0, E_), (.26, O)]), .18, .36)), lambda v: on(arch(cat(jawv(.2, [(0, 233), (.2, 220)], [(0, A), (.2, O)]), .02, jawv(.8, [(0, 196), (.8, 62)], [(0, O), (.8, HM)], 12)), .24, .6)))
def waxv(sec, p, F): x = throat(sec, p, F, .02, .24, 0, .35, slope=.92); return x + .3 * fit(gloop(sec, int(sec * 12) + 2, 1.0, 200, 520), len(x))      # a candle that thinks it is important
voice('dripseal', lambda v: on(arch(cat(waxv(.16, [(0, 392 + 16 * v), (.16, 440)], [(0, HM), (.16, E_)]), .05, waxv(.34, [(0, 494 + 16 * v), (.1, 523), (.34, 330)], [(0, E_), (.34, O)])), .2, .45)),
    lambda v: on(arch(waxv(.26, [(0, 622 + 26 * v), (.26, 349)], [(0, E_), (.26, U_)]), .18, .4)), lambda v: on(arch(cat(waxv(.2, [(0, 523), (.2, 494)], [(0, A), (.2, E_)]), waxv(.9, [(0, 440), (.9, 131)], [(0, O), (.9, HM)])), .26, .7)))
def lampv(sec, p, F): x = throat(sec, p, F, .012, .3, 0, .4, slope=.95); q = curve(p, sec, True); return iron(x, .4) + .35 * tone(sec, q[:N(sec)] * 1.5, (1, .5, .35, .2), 6, .008, .02, .1, .5)[:len(x)]      # ninety years of "psst"
voice('hushlamp', lambda v: on(arch(cat(bp(noise(.22), 2200, 8800) * swell(.22, .3) * 1.8, .02, lampv(.5, [(0, 262 + 8 * v), (.12, 294), (.5, 220)], [(0, U_), (.2, O), (.5, HM)])), .3, .8)),
    lambda v: on(arch(lampv(.36, [(0, 392 + 22 * v), (.36, 233)], [(0, E_), (.36, O)]), .26, .6)), lambda v: on(arch(cat(lampv(.4, [(0, 349), (.4, 330)], [(0, A), (.4, O)]), lampv(1.3, [(0, 294), (.5, 247), (1.3, 87)], [(0, O), (.6, U_), (1.3, HM)])), .34, 1.1)))
voice('bookends', lambda v: on(arch(cat(dog(.18, [(0, 131 + 8 * v), (.05, 196), (.18, 104)], [(0, O), (.06, A), (.18, O)]), .06, dog(.3, [(0, 139 + 8 * v), (.07, 208), (.3, 92)], [(0, O), (.1, A), (.3, U_)])), .28, .8)),
    lambda v: on(arch(dog(.34, [(0, 247 + 16 * v), (.1, 277), (.34, 139)], [(0, E_), (.34, O)], 18), .24, .6)), lambda v: on(arch(cat(dog(.4, [(0, 233), (.4, 196)], [(0, E_), (.4, O)], 14), dog(1.3, [(0, 185), (.4, 196), (1.3, 65)], [(0, U_), (.7, O), (1.3, HM)], 10)), .32, 1.1)))
for q in ('', '_hurt', '_end'): S9['v_bookend_back' + q] = S9['v_bookends' + q]
def vindex(sec, p, F, gr=16): x = throat(sec, p, F, .02, .1, gr, .5, slope=.6) + .5 * throat(sec, [(t, f * 2.01) for t, f in p], F, .015, .08, slope=.75); return hollow(drive(x, 1.4), (150, 340, 760), .8) + .16 * fit(grains(sec, 34, lambda u: 1.0, 1600, 7500, .003, 1.0), len(x))      # a wall of drawers that speaks
voice('the_index', lambda v: on(arch(cat(vindex(.24, [(0, 104 + 4 * v), (.24, 117)], [(0, HM), (.24, O)]), .04, vindex(.9, [(0, 139 + 4 * v), (.3, 131), (.9, 82)], [(0, A), (.5, O), (.9, HM)])), .34, 1.0)),
    lambda v: on(arch(vindex(.44, [(0, 185 + 10 * v), (.44, 104)], [(0, A), (.44, O)]), .3, .8)), lambda v: on(arch(cat(vindex(.5, [(0, 165), (.5, 147)], [(0, A), (.5, O)]), vindex(1.6, [(0, 131), (.6, 110), (1.6, 46)], [(0, O), (.8, U_), (1.6, HM)], 10)), .38, 1.4)))
# =============================================================== old enemies who work here too: the same sounds as in chapters 6 and 7
def back(src, *names):
    for n in names: S9[n] = ('ch9',) + src[n][1:]
def back_if(src, *names):
    for n in names:
        if n in src: S9[n] = ('ch9',) + src[n][1:]
back_if(c7.S7, 'pen', 'foe_eatword', 'foe_wingdust', 'word_eaten', 'word_back', 'mat_bark', *('v_%s%s' % (n, s) for n in ('wordmoth',) for s in ('', '_hurt', '_end')))
back_if(c6.S6, 'phone', 'paper', 'no_stamp', 'mat_paper', 'mat_glass', 'stair_flat', 'foe_refuse', 'foe_liedown', 'foe_heavystep', 'foe_papercut', 'foe_blot', 'foe_pour', *('v_%s%s' % (n, s) for n in ('nayblock', 'half_landing', 'triplicate', 'triplicate_pink', 'triplicate_yellow', 'wellspit') for s in ('', '_hurt', '_end')))
S2 = S9
HARD2 = tuple(n for n in S9 if n.startswith('foe_')) + ('shelf_slam', 'shelf_hits', 'seal_breaks', 'shelves_bite', 'shelves_held', 'filed_in', 'filed_out', 'drawer_wakes', 'ink_stopped', 'wax_breaks')
