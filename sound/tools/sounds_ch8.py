"""Sounds of chapter 8 "Terrace Road" (file ch8). Same format as sounds_ch7.py: S8[name] = (file, variants, loudness dB, function(variant)). build_ch8.py calculates them.
The road has its own set: rain on cloth, thin steel ribs that click, water that gulps in iron, small bells of goats, a tall glass, old bronze and coins on stone. Good news are open steps of D major (D F# A), bad news is always F5 E5.
The last block copies the sounds of enemies that come back from chapters 6 and 7, because a chapter loads only its own file."""
import sounds_ch2 as c2, sounds_ch34 as c3, sounds_ch5 as c5, sounds_ch6 as c6, sounds_ch7 as c7
from sounds_ch7 import *
from sounds_ch7 import LOG, FLAP7, wings, bites, shine, good, bad, fold, ironbox, whisper
from sounds_ch6 import rustle, sheet, stamp, dingd, steps, boxy, DESK, many, oldstone
from sounds_ch5 import seq, teeth, call, man, captain, lamp
from sounds_ch34 import cat, feet, grind, rockslide, rope_pull, hollow, pipe_, hill, ROCK, BRASS, HM, EE
from sounds_ch2 import noise_, duckin, fit, slide, air, flap, rolls, clear, hall, up, BIG, wingbeat
from sounds import whistle, P, dirt, iron, on, A, O, U_, E_, I_, gloop
from dsp import *
S8 = {}
def snd(db, n=1, name=None):
    def d(f): S8[name or f.__name__] = ('ch8', n, db, f); return f
    return d
RIB = [(1, 1, .05), (1.71, .6, .036), (2.93, .5, .026), (4.6, .32, .015), (6.9, .16, .008)]                      # a thin steel rib of an umbrella
COIN = [(1, 1, .09), (1.52, .65, .07), (2.63, .35, .035), (4.1, .15, .015)]
BRONZE = [(.5, .5, .6), (1, 1, .5), (1.19, .35, .34), (1.62, .55, .3), (2.08, .6, .24), (2.71, .4, .17), (3.6, .3, .11), (5.1, .2, .06)]      # a heavy door of bronze
def drops(sec, rate, env, a=1.0, lo=420, hi=1500):       # single drops that land in water
    b = Buf(sec); t = 0
    while t < sec - .06: b.add(t, bubble(R(lo, hi), R(.5, 1.6), R(.03, .08), R(.25, .7) * env(t / sec))); b.add(t, click(1.2, 2800, 11000, R(.1, .3) * env(t / sec))); t += R(.4, 1.6) / rate
    return a * b.x
def rainbed(sec, env, a=1.0, lo=1300, hi=9800):          # rain on stone: a soft bed with thousands of small hits in it
    return a * (bp(noise(sec), lo, hi) * env(np.linspace(0, 1, N(sec))) * .8 + grains(sec, 420, env, 2200, 11000, .0016, .8))
def splash(b, t, a=1.0, f=1.0): b.add(t, click(4, 700, 5200, .7 * a)); b.add(t, bubble(150 * f, 1.5, .18, 1.2 * a)); b.add(t, whoosh(.45, 2500 * f, 1400 * f, 480 * f, .9, .1, 1.5 * a, .4)); b.add(t + .06, gloop(.5, 15, .9 * a, 230 * f, 900 * f))
def cloth8(b, t, a=1.0, f=1.0): b.add(t, click(3, 1000, 7000, .8 * a)); b.add(t, thump(270 * f, 105, .035, 1.0 * a, .012)); b.add(t, bp(noise(.16), 480 * f, 4200 * f) * dec(.16, .03) * 1.7 * a)      # wet cloth snaps tight
def ribs(b, t, n, gap, f=900, a=1.0, up_=.03):
    for i in range(n): b.add(t + gap * i, click(1.6, 1800, 9500, .6 * a)); b.add(t + gap * i, modal(f * (1 + up_ * i) * R(.98, 1.02), RIB, .6 * a))
def coin8(b, t, f=2350, a=1.0): b.add(t, click(1.2, 3500, 12500, .5 * a)); b.add(t, modal(f * R(.985, 1.015), COIN, .5 * a)); b.add(t + .05, modal(f * 1.335, COIN, .4 * a))
def good8(b, t, ns=('D5', 'F#5', 'A5'), gap=.08, a=1.0): good(b, t, ns, gap, a)
def goaty(sec, p, sh=15, a=1.0, F=None): t = T(sec); x = throat(sec, p, F or [(0, [700, 1700, 2700]), (.1, [860, 1850, 2850]), (sec, [700, 1600, 2600])], .05, .22, 0, slope=.62); m = 1 - .62 * (.5 + .5 * np.sin(2 * np.pi * sh * t)) * np.clip((t - .07) / .1, 0, 1); return a * fit(x, len(t)) * m
def clonk(b, t, f=760, a=1.0): b.add(t, click(2, 1500, 8500, .5 * a)); b.add(t, modal(f, [(1, 1, .07), (1.48, .8, .06), (2.31, .5, .035), (3.7, .3, .02)], .8 * a)); b.add(t + .11, modal(f * 1.06, [(1, 1, .06), (1.48, .8, .05), (2.31, .5, .03)], .45 * a))      # the small tin bell round the neck
# =============================================================== the weather and the umbrellas
@snd(-19)
def rain_heavy(v): d = 2.6; b = Buf(d); b.add(0, air(d, [(0, 500, .1), (.6, 900, 1.3), (1.7, 700, 1.0), (d, 480, 0)], .8, 1.0, .9)); b.add(0, rainbed(d, lambda u: np.sin(np.pi * np.clip(u, 0, 1) ** .55) ** 1.1, 1.3)); b.add(.1, drops(2.2, 30, lambda u: 1 - .6 * u, .8, 300, 1100)); b.add(.12, thump(120, 46, .3, .5, .08, 1.8)); return room(b.x, .28, .7, 6500)
@snd(-22)
def rain_light(v): d = 2.2; b = Buf(d); b.add(0, rainbed(d, lambda u: (1 - np.clip(u, 0, 1)) ** 1.8, .9, 1700)); b.add(.1, drops(2.0, 12, lambda u: 1 - .5 * u, 1.1, 520, 1700)); [b.add(.5 + .16 * i, note(n, MALLET, .3)) for i, n in enumerate(('A5', 'F#5', 'D5'))]; return room(b.x, .34, .9, 7000)
@snd(-15.5, 3)
def umb_ting(v): b = Buf(.55); b.add(0, click(3, 1800, 10500, 1.2)); b.add(0, modal(1180 + 90 * v, RIB, 1.0)); b.add(0, modal(640 + 40 * v, RIB, .7)); cloth8(b, .002, .9, 1.1); b.add(.02, grains(.25, 260, lambda u: 1 - u, 2600, 10500, .003, .6)); return room(b.x, .14, .28, 7500)
@snd(-15.5, 2)
def umb_shut(v): b = Buf(.8); ribs(b, 0, 6, .028, 1150, 1.0, -.05); b.add(.0, flap(.24, 40, 22, 900, 1.2, lambda u: 1 - .6 * u)); b.add(.17, click(5, 1100, 7500, 1.1)); b.add(.17, thump(250, 96, .04, 1.1, .014)); b.add(.17, modal(410 + 30 * v, STAFF, .8)); good8(b, .2, ('A5', 'D6'), .08, .7); b.add(.2, drops(.5, 22, lambda u: 1 - u, .7)); return room(b.x, .16, .32, 6500)
@snd(-18, 3)
def wet_hit(v): b = Buf(.5); b.add(0, click(3, 900, 6000, .8)); b.add(0, bubble(230 + 40 * v, 1.4, .1, 1.1)); b.add(0, bp(noise(.2), 900, 6500) * dec(.2, .04) * 1.6); b.add(.04, gloop(.32, 6, .7, 300, 1000)); return room(b.x, .14, .28, 5600)
# =============================================================== the pipes and the great wash
@snd(-17, 2)
def pipe_gulp(v): b = Buf(1.0); b.add(0, click(4, 800, 5000, .5)); [b.add(.12 * i, bubble(120 + 26 * i + 14 * v, 1.2, .16, 1.0)) for i in range(5)]; b.add(0, hollow(gloop(.8, 9, 1.0, 110, 340), (150, 330, 700), .9)); b.add(.1, modal(210 + 12 * v, IRON, .35)); b.add(.62, modal(236, IRON, .3)); return room(iron(b.x, .22), .22, .45, 3200)
@snd(-15, 2)
def pipe_jet(v): b = Buf(1.05); b.add(0, click(7, 900, 7500, 1.1)); b.add(0, thump(230, 74, .07, 1.2, .02, 2.4)); b.add(0, modal(300 + 20 * v, IRON, .5)); b.add(.0, bp(noise(.8), 900, 7800) * np.minimum(1, (1 - np.linspace(0, 1, N(.8))) * 1.8) * (1 + .3 * np.sin(2 * np.pi * 21 * T(.8))) * 1.6); b.add(.05, gloop(.8, 20, .9, 260, 1100)); return room(b.x, .2, .4, 5600)
@snd(-15.5)
def surge_warn(v): d = 2.0; b = Buf(d); b.add(0, click(5, 400, 2600, .4)); b.add(0, air(d, [(0, 220, .3), (1.0, 420, 1.2), (d, 760, 1.9)], .8, 1.5, 1.4)); b.add(.0, hollow(gloop(1.9, 20, 1.0, 90, 260), (120, 260, 560), .8) * np.linspace(.3, 1, N(1.9))); [b.add(t, note(n, MALLET, .55)) or b.add(t, note(n, PLUCK, .4, .6)) for t, n in ((.25, 'D5'), (.5, 'D5'), (.75, 'F5'))]; b.add(.2, thump(90, 44, .5, .8, .1, 2)); return room(b.x, .26, .7, 3800)
@snd(-13.5)
def surge_cut(v):                                        # the wave breaks on the front hero and goes round the team
    b = Buf(1.9); b.add(0, click(9, 700, 7000, 1.3)); b.add(0, thump(220, 52, .16, 1.5, .034, 2.7)); splash(b, 0, 1.4, .8); b.add(.03, air(1.7, [(0, 1700, 2.6), (.4, 1100, 1.6), (1.7, 420, 0)], .8, 1.7, .8)); b.add(.04, drops(1.4, 34, lambda u: 1 - u, 1.0)); good8(b, .14, ('D5', 'A5', 'D6'), .09, 1.2); return room(drive(b.x, 1.15), .26, .6, 5200)
@snd(-15)
def surge_slide(v): b = Buf(1.5); splash(b, 0, 1.2, .9); b.add(.05, bp(noise(.9), 350, 2600) * swell(.9, .2, 1, 1.4) * (1 + .5 * np.sin(2 * np.pi * 13 * T(.9))) * 1.5); b.add(.1, slide(.8, 560, 210, (1, .4, .1), .3, .5)); b.add(.2, gloop(1.0, 22, 1.0, 180, 700)); b.add(.85, thump(210, 78, .06, .9)); bad(b, .85, .8); return room(b.x, .22, .5, 4200)
@snd(-15)
def drain_opens(v): b = Buf(2.2); b.add(0, click(7, 900, 7000, 1.1)); b.add(0, modal(270, IRON, 1.0)); b.add(0, modal(142, PLATE, .6)); b.add(.06, creak(.45, 30, 66, RUST, .8, .5)); b.add(.4, click(8, 700, 6000, 1.1)); b.add(.4, thump(220, 58, .1, 1.3, .028, 2.6)); b.add(.42, hollow(gloop(1.7, 34, 1.3, 110, 420), (150, 340, 760), .7)); x = air(1.7, [(0, 900, 1.5), (.7, 520, 1.3), (1.7, 260, 0)], .7, 1.3, 1.0); b.add(.42, x * (1 + .35 * np.sin(2 * np.pi * np.cumsum(curve([(0, 3), (1.7, 11)], 1.7)[:len(x)]) / SR))); good8(b, .5, ('D5', 'F#5', 'A5', 'D6'), .1, 1.1); return room(iron(b.x, .12), .26, .6, 4600)
# =============================================================== the parade
@snd(-16, 3)
def canopy_step(v): b = Buf(.62); [b.add(t, thump(210, 84, .035, 1.0 * a, .012)) or b.add(t, modal(230 + 16 * v + 20 * i, WOOD, .9 * a)) or b.add(t, click(4, 900, 6000, .8 * a)) for i, (t, a) in enumerate(((0, 1), (.045, .8), (.085, .7)))]; b.add(.05, flap(.3, 12, 8, 700, .6, lambda u: 1 - u)); [coin8(b, .06 + .05 * i, 3100 + 260 * i, .25) for i in range(3)]; b.add(.0, bubble(300, 1.1, .08, .6)); return room(b.x, .16, .32, 5200)
@snd(-14.5, 2)
def canopy_hop(v):                                       # it leaves the floor, its silk fills with air, and 0.58 seconds later (one beat of its march) it lands
    b = Buf(1.35); b.add(0, click(4, 800, 5200, .5)); b.add(0, creak(.12, 40, 80, TIMBER, .7, .5)); b.add(.0, whoosh(.56, 420, 1100, 620, .7, .55, 1.2)); b.add(.04, flap(.5, 8, 13, 600, 1.0, lambda u: np.sin(np.pi * u))); [coin8(b, .1 + .07 * i, 3000 + 200 * i, .25) for i in range(5)]
    b.add(.58, click(8, 800, 7000, 1.3)); b.add(.58, thump(230, 56, .12, 1.5, .03, 2.7)); [b.add(.58 + .02 * i, modal(196 + 22 * i + 8 * v, WOOD, 1.0)) for i in range(4)]; splash(b, .59, .7, 1.0); [coin8(b, .62 + .06 * i, 2900 + 240 * i, .4) for i in range(4)]; return room(drive(b.x, 1.15), .2, .4, 4800)
@snd(-15)
def canopy_bow(v): b = Buf(1.7); b.add(0, click(4, 1000, 6000, .6)); b.add(0, creak(.9, 12, 30, TIMBER, 1.2, .5)); b.add(.1, flap(1.0, 7, 4, 600, 1.0, lambda u: np.sin(np.pi * u))); [coin8(b, .2 + .07 * i, 3300 - 160 * i, .4) for i in range(8)]; [b.add(.62 + .13 * i, note(n, MALLET, .5)) or b.add(.62 + .13 * i, note(n, BELL, .22)) for i, n in enumerate(('A5', 'F#5', 'D5'))]; b.add(.95, thump(220, 78, .06, .9)); return room(b.x, .28, .6, 5600)
# =============================================================== six goats
@snd(-17.5, 3)
def goat_bites(v): b = Buf(.85); [b.add(.12 * i, crunch(.1, .02, 1200, 6600, 5, 1.0)) or b.add(.12 * i, click(4, 1300, 7500, .7)) for i in range(4)]; b.add(0, sheet(.4, .7, 1.1)); clonk(b, .06, 720 + 50 * v, .7); b.add(.52, throat(.18, [(0, 290 + 20 * v), (.18, 240)], [(0, U_), (.18, U_)], .04, .3), .5); return room(b.x, .14, .28, 6000)
@snd(-16, 2)
def goat_hit(v): b = Buf(.95); b.add(0, click(4, 1000, 7000, 1.0)); b.add(0, thump(250, 100, .04, 1.0)); clonk(b, 0, 700 + 40 * v, 1.0); b.add(.06, goaty(.55, [(0, 420 + 30 * v), (.06, 560 + 30 * v), (.3, 500), (.55, 330)], 19)); return room(on(b.x), .16, .32, 5600)
@snd(-15.5)
def goat_home(v): b = Buf(1.35); b.add(0, feet(.36, 17, lambda u: 1 - u, 520, .9, WOOD)); clonk(b, .02, 740, .8); clonk(b, .3, 790, .6); b.add(.24, goaty(.5, [(0, 340), (.08, 440), (.3, 420), (.5, 350)], 14, .8)); good8(b, .34, ('D5', 'F#5', 'A5', 'D6'), .075, 1.1); return room(b.x, .2, .4, 6000)
@snd(-16)
def goat_lost(v): b = Buf(1.5); b.add(0, feet(.6, 19, lambda u: 1 - .8 * u, 560, .9, ROCK)); b.add(.05, goaty(.9, [(0, 460), (.1, 600), (.5, 520), (.9, 300)], 17) * np.linspace(1, .3, N(.9))); clonk(b, .1, 760, .8); clonk(b, .45, 700, .4); clonk(b, .8, 660, .2); bad(b, .5, .9); return room(b.x, .34, .8, 4600)
@snd(-15.5)
def goat_saved(v): b = Buf(1.2); b.add(0, feet(.45, 20, lambda u: 1 - u, 560, .8, ROCK)); clonk(b, .0, 780, 1.0); clonk(b, .22, 830, .6); b.add(.12, goaty(.42, [(0, 380), (.06, 500), (.42, 440)], 15, .8)); good8(b, .1, ('A5', 'D6'), .09, .9); return room(b.x, .2, .4, 6000)
@snd(-15)
def farmgate_opens(v): b = Buf(1.9); b.add(0, click(6, 900, 6500, 1.0)); b.add(0, modal(420, IRON, .5)); b.add(.08, creak(1.1, 13, 34, TIMBER, 1.5, .6)); b.add(.1, creak(1.0, 9, 21, RUST, .5, .5)); b.add(1.18, click(7, 800, 5600, 1.1)); b.add(1.18, thump(220, 72, .07, 1.1, .02, 2.3)); b.add(1.18, modal(190, WOOD, 1.1)); [clonk(b, .9 + .17 * i, 700 + 55 * i, .4) for i in range(4)]; good8(b, 1.2, ('D5', 'F#5', 'A5', 'D6'), .09, 1.1); return room(b.x, .24, .5, 5200)
# =============================================================== the two gates behind the water
@snd(-16.5, 3)
def gate8_turns(v): b = Buf(.9); [b.add(.1 * i, click(3, 1300, 8000, .9)) or b.add(.1 * i, modal(430 + 22 * ((i + v) % 3), IRON, .5)) or b.add(.1 * i, thump(230, 108, .025, .7)) for i in range(6)]; b.add(0, creak(.65, 26, 42, RUST, .8, .5)); b.add(.0, creak(.65, 14, 22, TIMBER, .8, .5)); b.add(.62, gloop(.25, 5, .8, 180, 520)); return room(iron(b.x, .12), .2, .4, 4600)
@snd(-14.5)
def gate8_runs(v): b = Buf(2.2); b.add(0, click(8, 800, 6500, 1.2)); b.add(0, thump(210, 54, .12, 1.4, .03, 2.6)); b.add(0, modal(178, WOOD, 1.2)); b.add(.02, air(2.1, [(0, 420, .6), (.5, 1200, 2.4), (1.3, 900, 1.7), (2.1, 500, 0)], .8, 1.7, 1.0)); b.add(.05, gloop(2.0, 46, 1.2, 160, 760)); b.add(.1, drops(1.8, 26, lambda u: 1 - .6 * u, .8)); [b.add(.16 + .1 * i, tone(1.4, n, (1, .3, .1), 4.6, .004, .05, .9, a, .002)) for i, (n, a) in enumerate((('D4', .2), ('A4', .18), ('F#5', .13)))]; good8(b, .2, ('D5', 'A5', 'D6'), .1, 1.0); return room(b.x, .28, .7, 5200)
@snd(-14.5, 2)
def washed8(v): b = Buf(1.35); splash(b, 0, 1.4, 1.0 + .1 * v); b.add(.03, whoosh(.7, 700, 1700, 420, .8, .3, 1.8)); b.add(.12, slide(.6, 860 - 60 * v, 300, (1, .3, .1), .3, .4)); b.add(.72, click(6, 700, 5200, .8)); splash(b, .72, .9, .7); good8(b, .1, ('A5', 'D6'), .08, .9); return room(b.x, .24, .5, 5400)
@snd(-14)
def curtain_opens(v):                                    # the waterfall parts in the middle like two halves of a curtain
    d = 3.4; b = Buf(d); b.add(0, click(6, 500, 4200, .6)); b.add(0, air(d, [(0, 700, 2.2), (.9, 900, 2.0), (2.0, 520, .9), (d, 360, .2)], .9, 1.7, 1.1)); b.add(.1, gloop(2.6, 44, .9, 200, 900) * np.linspace(1, .2, N(2.6))); [b.add(.5 + .16 * i, tone(2.3, n, (1, .35, .15, .06), 4.4, .004, .16, 1.3, a, .003)) for i, (n, a) in enumerate((('D3', .24), ('A3', .22), ('D4', .2), ('F#4', .17), ('A4', .14)))]; [b.add(1.1 + .12 * i, note(n, BELL, .3)) or b.add(1.1 + .12 * i, note(n, MALLET, .4)) for i, n in enumerate(('D5', 'F#5', 'A5', 'D6', 'F#6'))]; return room(b.x, .4, 1.3, 6200)
# =============================================================== Full Measure, a glass with forty lines
@snd(-19, 4)
def glass_tick(v): b = Buf(.42); n = ('D6', 'E6', 'F#6', 'A6')[v]; b.add(0, click(1.6, 3200, 12000, .5)); b.add(0, modal(hz(n), GLASS, .8)); b.add(.01, bubble(520 + 90 * v, .9, .09, .7)); return room(b.x, .2, .4, 8500)
@snd(-14.5)
def glass_kneels(v): b = Buf(1.8); b.add(0, creak(.5, 22, 44, TIMBER, 1.1, .6)); [b.add(.12 * i, click(5, 900, 6500, .9)) or b.add(.12 * i, thump(230 - 12 * i, 84, .05, 1.0)) or b.add(.12 * i, modal(300 - 26 * i, WOOD, .9)) for i in range(3)]; b.add(.36, modal(980, GLASS, .9)); b.add(.36, modal(1460, GLASS, .5)); b.add(.4, hollow(gloop(1.1, 15, 1.2, 130, 460), (190, 420, 900), .7)); [b.add(.5 + .16 * i, note('D5', MALLET, .5)) for i in range(4)]; return room(b.x, .26, .6, 5400)
@snd(-13.5)
def glass_pours(v): d = 2.3; b = Buf(d); b.add(0, click(8, 900, 8000, 1.2)); b.add(0, thump(220, 56, .12, 1.4, .03, 2.6)); x = air(2.0, [(0, 1500, 2.4), (.8, 1000, 1.9), (2.0, 420, 0)], .8, 1.7, .9); b.add(0, x); pitch = curve([(0, 620), (1.7, 190)], 1.7, True); b.add(.05, tone(1.7, pitch, (1, .3, .1), 7, .02, .02, .5, .3)); b.add(.05, gloop(1.9, 42, 1.1, 200, 900) * np.linspace(1, .3, N(1.9))); b.add(1.7, modal(1240, GLASS, .8)); good8(b, 1.72, ('A5', 'D6'), .09, 1.0); return room(b.x, .26, .6, 5800)
@snd(-16)
def well8(v): b = Buf(1.1); [b.add(.075 * i, note(n, MALLET, .55)) or b.add(.075 * i, note(n, BELL, .22)) for i, n in enumerate(('D5', 'F#5', 'A5', 'D6'))]; b.add(0, click(2, 2500, 9000, .4)); b.add(0, whoosh(.4, 600, 1700, 1100, .6, .4, .7)); return room(b.x, .26, .5, 7500)
@snd(-14.5)
def ice8(v): d = 1.7; b = Buf(d); b.add(0, click(4, 2200, 12500, 1.2)); [b.add(R(0, .7) * i / 18, modal(R(1500, 4200), GLASS, R(.25, .6))) for i in range(18)]; b.add(0, bp(noise(1.0), 3200, 12000) * swell(1.0, .25, 1, 1.5) * 1.3); b.add(.05, grains(1.1, 220, lambda u: 1 - u, 3000, 12500, .004, .9)); b.add(.6, click(6, 1500, 9500, 1.1)); b.add(.6, thump(240, 88, .06, 1.0)); [b.add(.62 + .05 * i, note(n, BELL, .3)) for i, n in enumerate(('F6', 'E6', 'B5'))]; return room(b.x, .34, .9, 9000)
# =============================================================== the wall that leans
@snd(-15, 2)
def log_warn(v): d = 1.4; b = Buf(d); b.add(0, click(4, 700, 4800, .6)); b.add(0, creak(.5, 40, 16, TIMBER, 1.3, .4)); b.add(.2, rolls(1.1, 6, 150 + 10 * v, LOG, 1.2, lambda u: .3 + .7 * u)); b.add(.2, bp(noise(1.1), 110, 620) * np.linspace(.2, 1, N(1.1)) * 1.6); [b.add(t, note('F5', PLUCK, .5, .6)) for t in (.1, .3, .5)]; return room(b.x, .22, .5, 3400)
@snd(-13.5)
def log_back(v): b = Buf(1.4); b.add(0, click(8, 900, 7500, 1.4)); b.add(0, thump(240, 56, .12, 1.6, .028, 2.8)); b.add(0, modal(150, WOOD, 1.4)); b.add(0, modal(284, LOG, 1.0)); b.add(.06, rolls(1.1, 13, 180, LOG, 1.1, lambda u: (1 - u) ** .8)); b.add(.05, slide(.4, 300, 640, (1, .4, .1), .22, .5)); good8(b, .1, ('D5', 'A5', 'D6'), .09, 1.1); return room(drive(b.x, 1.2), .22, .45, 4800)
@snd(-13.5)
def log_crash(v): b = Buf(1.6); b.add(0, click(9, 700, 7000, 1.5)); b.add(0, thump(230, 46, .18, 1.7, .034, 2.9)); b.add(0, modal(126, WOOD, 1.5)); b.add(.001, crunch(.55, .07, 240, 2800, 7, 1.3)); [b.add(.08 + .1 * i, modal(420 + 70 * (i % 3), WOOD, .6 - .08 * i)) or b.add(.08 + .1 * i, click(3, 1200, 7500, .5 - .06 * i)) for i in range(6)]; b.add(.05, dirt(.9, 220, 1700, .16, 1.0)); bad(b, .3, .8); return room(drive(b.x, 1.35), .24, .55, 3600)
@snd(-15.5, 3)
def pole_hit(v): b = Buf(.6); b.add(0, click(5, 1100, 8000, 1.2)); b.add(0, thump(250, 84, .05, 1.2, .016, 2.3)); b.add(0, modal(310 + 26 * v, WOOD, 1.2)); b.add(.01, crunch(.14, .022, 700, 5200, 5, .9)); b.add(.05, creak(.35, 60, 24, TIMBER, .9, .3)); return room(b.x, .16, .3, 4800)
@snd(-13.5)
def pole_breaks(v): b = Buf(1.7); b.add(0, click(7, 1200, 9500, 1.6)); b.add(0, modal(340, WOOD, 1.5)); b.add(0, thump(260, 58, .11, 1.5, .026, 2.8)); b.add(.0, crunch(.24, .03, 800, 6500, 7, 1.4)); [b.add(t, crunch(.1, .015, 1000, 7000, 5, a)) or b.add(t, click(3, 1500, 9000, a)) for t, a in ((.09, .8), (.15, .6), (.25, .5))]; b.add(.3, creak(.7, 50, 12, TIMBER, 1.3, .3)); b.add(.8, rockslide(.8, 90, lambda u: 1 - u, 380, 2800, .9)); bad(b, .35, .9); return room(drive(b.x, 1.25), .24, .55, 4400)
@snd(-16.5)
def field_leans(v): d = 1.9; b = Buf(d); b.add(0, creak(1.7, 9, 20, TIMBER, 1.7, .5)); b.add(0, rope_pull(1.6, 9, 24, .8, 1.3)); b.add(.2, bp(noise(1.6), 70, 420) * swell(1.6, .5) * 2.0); b.add(.4, rockslide(1.3, 46, lambda u: np.sin(np.pi * u), 420, 3000, .7)); return room(b.x, .26, .7, 2800)
# =============================================================== the toll houses
@snd(-15.5, 2)
def toll_paid(v): b = Buf(1.25); [coin8(b, .055 * i, 2350 + 210 * ((i * 2 + v) % 4), .9) for i in range(4)]; b.add(.24, click(6, 1000, 7000, 1.0)); b.add(.24, modal(330, WOOD, .9)); b.add(.24, thump(240, 92, .05, 1.0)); b.add(.26, creak(.35, 40, 70, RUST, .6, .5)); dingd(b, .5, 'A6', .8); good8(b, .5, ('D5', 'F#5', 'A5'), .07, .8); return room(b.x, .2, .4, 6500)
@snd(-17)
def toll_poor(v): b = Buf(.8); coin8(b, 0, 2100, .6); b.add(.12, click(5, 900, 6000, .9)); b.add(.12, modal(270, WOOD, .9)); b.add(.12, thump(210, 92, .04, .9)); bad(b, .2, .8); return room(b.x, .18, .36, 5200)
# =============================================================== the Tollkeeper, a house of old stone with doors of bronze
@snd(-15, 3)
def door_clang(v): b = Buf(1.2); b.add(0, click(4, 1500, 9500, 1.3)); b.add(0, modal(290 + 16 * v, BRONZE, 1.2)); b.add(0, modal(146 + 8 * v, BRONZE, .6)); b.add(0, thump(250, 82, .05, 1.1, .016, 2.3)); return room(drive(b.x, 1.1), .26, .6, 4800)
@snd(-13)
def doors_open(v): b = Buf(2.7); b.add(0, click(9, 900, 7500, 1.4)); b.add(0, modal(118, BRONZE, 1.4)); b.add(0, thump(230, 50, .15, 1.6, .032, 2.8)); b.add(.1, grind(1.5, 90, 150, lambda u: np.sin(np.pi * u) ** .6, 1.3, 16)); b.add(.12, creak(1.4, 9, 24, RUST, 1.0, .5)); [b.add(t, click(8, 800, 6500, 1.2)) or b.add(t, modal(f, BRONZE, 1.1)) or b.add(t, thump(210, 58, .1, 1.3, .026, 2.5)) for t, f in ((1.5, 172), (1.62, 153))]; good8(b, 1.55, ('D5', 'F#5', 'A5', 'D6'), .1, 1.3); [b.add(1.55, tone(1.0, n, (1, .4, .15), 4.5, .004, .05, .7, .16, .002)) for n in ('D4', 'A4')]; return room(drive(b.x, 1.1), .3, .9, 4600)
@snd(-13.5)
def doors_shut(v): b = Buf(2.0); b.add(0, creak(.5, 26, 60, RUST, 1.0, .7)); b.add(0, grind(.5, 150, 110, lambda u: u ** .5, 1.0, 18)); [b.add(t, click(10, 800, 7000, 1.5)) or b.add(t, modal(f, BRONZE, 1.4)) or b.add(t, thump(230, 46, .17, 1.7, .034, 2.9)) for t, f in ((.5, 124), (.58, 131))]; b.add(.95, click(5, 1200, 8000, .9)); b.add(.95, modal(410, IRON, .8)); b.add(.95, thump(240, 110, .03, .8)); return room(drive(b.x, 1.25), .3, .9, 3800)
@snd(-15.5)
def price_turns(v): b = Buf(1.7); [b.add(.1 * i, click(3, 1500, 9000, .9)) or b.add(.1 * i, modal(520 + 34 * i, WOOD, .7)) or b.add(.1 * i, modal(1100 + 50 * i, IRON, .2)) for i in range(12)]; b.add(0, creak(1.2, 20, 60, RUST, .5, .6)); [b.add(t, note(n, PLUCK, .55, .7)) for t, n in ((.1, 'D5'), (.4, 'E5'), (.7, 'F5'), (1.0, 'G#5'))]; return room(b.x, .22, .45, 5600)
@snd(-14)
def price_stopped(v): b = Buf(1.5); b.add(0, click(8, 1000, 8500, 1.4)); b.add(0, thump(250, 60, .1, 1.4, .026, 2.6)); b.add(0, modal(300, WOOD, 1.2)); b.add(0, modal(610, IRON, .7)); b.add(.03, slide(.45, 980, 320, (1, .4, .15), .32, .5)); [b.add(.08 + .06 * i, click(3, 1500, 9000, .7 - .1 * i)) or b.add(.08 + .06 * i, modal(560 - 50 * i, WOOD, .6 - .08 * i)) for i in range(6)]; good8(b, .3, ('D5', 'A5', 'D6'), .09, 1.2); [coin8(b, .3 + .09 * i, 2500 + 200 * i, .5) for i in range(4)]; return room(drive(b.x, 1.1), .24, .5, 5400)
@snd(-14.5)
def price_up(v): b = Buf(1.4); dingd(b, 0, 'F6', 1.4); b.add(0, click(7, 1000, 7500, 1.2)); b.add(0, thump(230, 60, .1, 1.3, .026, 2.6)); b.add(0, modal(150, BRONZE, .9)); [b.add(.02, tone(.9, n, (1, .7, .45, .25), 6, .008, .01, .6, .24, .004)) for n in ('E4', 'F4')]; bad(b, .28, 1.0); return room(b.x, .28, .7, 4600)
@snd(-14.5)
def toll_turns(v): b = Buf(2.1); [b.add(.27 * i, click(8, 700, 5600, 1.1)) or b.add(.27 * i, thump(210, 48, .13, 1.4, .034, 2.7)) or b.add(.27 * i, modal(150 + 10 * (i % 2), ROCK, 1.3)) or b.add(.27 * i, modal(130 + 9 * (i % 2), BRONZE, .4)) for i in range(5)]; b.add(0, grind(1.6, 60, 90, lambda u: np.sin(np.pi * u), 1.2, 13)); b.add(.1, rockslide(1.5, 70, lambda u: np.sin(np.pi * u), 380, 2800, .8)); return room(drive(b.x, 1.2), .24, .6, 3200)
@snd(-12)
def toll_falls(v): b = Buf(3.2); b.add(0, creak(.7, 12, 34, RUST, 1.2, .7)); b.add(0, grind(.8, 70, 160, lambda u: u, 1.3, 14)); b.add(.75, click(12, 700, 8000, 1.7)); b.add(.75, thump(230, 38, .3, 2.0, .044, 3.1)); b.add(.75, modal(96, BRONZE, 1.6)); b.add(.75, modal(161, BRONZE, .9)); b.add(.751, crunch(.9, .12, 210, 2600, 7, 1.5)); b.add(.8, rockslide(1.8, 150, lambda u: (1 - u) ** 1.4, 340, 3200, 1.1)); [coin8(b, .95 + .1 * i + R(0, .05), R(1900, 3400), .7 - .025 * i) for i in range(17)]; return room(drive(b.x, 1.35), .3, 1.0, 3800)
@snd(-15)
def coins_roll(v): b = Buf(2.0); b.add(0, click(6, 1300, 9500, 1.0)); b.add(0, thump(230, 90, .05, .9)); [coin8(b, R(0, .5) * (i / 14) + .08 * i, R(2000, 3500), .7) for i in range(14)]; b.add(.1, rolls(1.7, 26, 1900, [(1, 1, .03), (1.52, .6, .02), (2.6, .3, .01)], .6, lambda u: np.sin(np.pi * u) ** .7)); b.add(.1, bp(noise(1.7), 1500, 6500) * swell(1.7, .4) * .6); return room(b.x, .24, .5, 7500)
# =============================================================== story
@snd(-21)
def water_far(v): d = 3.6; b = Buf(d); b.add(0, air(d, [(0, 420, .1), (1.2, 620, 1.1), (2.6, 520, .8), (d, 400, 0)], .8, 1.1, 1.0)); b.add(.2, drops(3.2, 9, lambda u: np.sin(np.pi * u), .8, 420, 1300)); return room(b.x, .5, 1.6, 3400)
@snd(-19)
def canopy_far(v):                                       # a small band that nobody can see: a drum, little coins, a pipe
    d = 3.4; b = Buf(d)
    for i in range(5): b.add(.6 * i, thump(150, 70, .07, 1.0, .02)); b.add(.6 * i, modal(190, WOOD, .6)); b.add(.6 * i + .3, thump(170, 92, .04, .5, .015)); [coin8(b, .6 * i + .06 + .05 * k, 3000 + 240 * k, .3) for k in range(3)]
    for t, n, k in ((.6, 'D5', .5), (1.2, 'E5', .28), (1.5, 'A5', .28), (1.8, 'F#5', 1.0)): f = hz(n); b.add(t, tone(k, f, (1, .45, .3, .12), 5.5, .007, .03, .1, .42)); b.add(t, bp(noise(k), f * 1.5, f * 5) * swell(k, .1) * .25)
    return room(b.x, .6, 1.6, 2800)
@snd(-17)
def phone_cheer(v): b = Buf(1.6); [b.add(t, tone(.14, n, (1, .15, .06), 0, 0, .004, .08, .5)) for t, n in ((0, 'D6'), (.1, 'F#6'), (.2, 'A6'), (.36, 'D7'))]; x = sum(throat(.9, [(0, f), (.3, f * 1.25), (.9, f * .9)], [(0, A), (.5, E_), (.9, A)], .05, .5, 0, .4, slope=.9) for f in (196, 247, 311)); b.add(.32, bp(x, 420, 3200) * .5 * swell(.9, .2)[:len(x)]); b.add(.4, grains(1.0, 34, lambda u: 1 - .6 * u, 900, 5200, .008, .9)); return room(b.x, .14, .3, 5200)
@snd(-17.5, 3)
def goat_bleat(v): d = .66 + .1 * v; b = Buf(d + .5); b.add(0, goaty(d, [(0, 330 + 24 * v), (.08, 420 + 30 * v), (d * .6, 392 + 20 * v), (d, 300)], 14 + 2 * v)); clonk(b, .12, 700 + 45 * v, .45); return room(on(b.x), .22, .45, 5200)
@snd(-21, 3)
def drip(v): b = Buf(1.3); [b.add(t, bubble(f, 1.3, .07, a)) or b.add(t, click(1.2, 3000, 11000, .3 * a)) for t, f, a in ((0, 760 + 90 * v, 1.0), (.44 + .06 * v, 620 + 60 * v, .7), (.86, 830, .45))]; return room(b.x, .6, 1.2, 5200)
@snd(-17, 2)
def toll_talks(v): b = Buf(1.9); b.add(0, click(4, 700, 5000, .5)); b.add(0, modal(120 + 8 * v, BRONZE, .6)); b.add(0, grind(.7, 80, 120, lambda u: np.sin(np.pi * u), .7, 14)); b.add(.12, oldstone(1.2, [(0, 73 + 4 * v), (.3, 87), (.8, 78), (1.2, 62)], [(0, HM), (.3, A), (.7, O), (1.2, HM)])); [coin8(b, .5 + .18 * i, 2300 + 180 * i, .25) for i in range(3)]; return room(b.x, .36, 1.0, 3200)
# =============================================================== attacks of the enemies
@snd(-14.5, 3)
def foe_point8(v): b = Buf(.6); b.add(0, click(3, 1800, 11500, 1.5)); b.add(0, whoosh(.2, 3200, 1900, 900, .5, .1, 1.5, .4)); b.add(0, modal(900 + 70 * v, STAFF, .9)); b.add(0, thump(280, 92, .045, 1.2, .013, 2.4)); b.add(.02, modal(1500 + 60 * v, RIB, .5)); b.add(.03, drops(.3, 26, lambda u: 1 - u, .7)); return room(drive(b.x, 1.25), .15, .3, 7000)
@snd(-14, 2)
def foe_shakedry(v): b = Buf(1.05); b.add(0, click(5, 1200, 8500, 1.2)); b.add(0, flap(.7, 30, 16, 1000, 1.7, lambda u: 1 - .7 * u)); b.add(0, whoosh(.6, 1300, 2300, 900, .6, .2, 1.5)); b.add(.02, grains(.7, 260, lambda u: 1 - u, 1800, 9500, .005, 1.3)); b.add(0, thump(260, 82, .06, 1.2, .018, 2.4)); b.add(.05, gloop(.6, 16, .7, 420, 1400)); ribs(b, .04, 5, .07, 1000 + 60 * v, .5); return room(drive(b.x, 1.2), .18, .36, 6500)
@snd(-13.5, 2)
def foe_waterjet(v): b = Buf(1.15); b.add(0, click(7, 1000, 9000, 1.4)); b.add(0, thump(250, 62, .1, 1.5, .024, 2.7)); b.add(0, bp(noise(.7), 800, 8800) * np.minimum(1, (1 - np.linspace(0, 1, N(.7))) * 1.6) * (1 + .35 * np.sin(2 * np.pi * 26 * T(.7))) * 1.9); b.add(.0, modal(240 + 18 * v, IRON, .8)); b.add(.03, slide(.5, 1250, 460, (1, .3), .16, .4)); splash(b, .28, .9, .9); return room(drive(b.x, 1.25), .2, .4, 5600)
@snd(-13)
def foe_overflow(v): b = Buf(1.4); b.add(0, click(8, 900, 7500, 1.4)); b.add(0, thump(240, 50, .16, 1.6, .032, 2.8)); splash(b, 0, 1.6, .75); b.add(.01, modal(170, IRON, 1.0)); b.add(.05, air(1.2, [(0, 1500, 2.2), (.4, 900, 1.5), (1.2, 380, 0)], .8, 1.5, 1.0)); b.add(.1, gloop(1.1, 30, 1.2, 150, 700)); return room(drive(b.x, 1.3), .22, .48, 4400)
@snd(-13.5, 2)
def foe_stephop(v): b = Buf(1.4); [b.add(t, click(6, 900, 7000, 1.2 * a)) or b.add(t, thump(240, 66, .08, 1.3 * a, .022, 2.6)) or b.add(t, modal(f, WOOD, 1.1 * a)) for t, a, f in ((0, .7, 250), (.24, .8, 280), (.62, 1.25, 190))]; b.add(.3, whoosh(.34, 420, 1200, 600, .7, .7, 1.4)); b.add(.62, crunch(.35, .05, 260, 2700, 6, 1.1)); splash(b, .62, .9, .9); [coin8(b, .64 + .05 * i, 2900 + 200 * i, .4) for i in range(5)]; return room(drive(b.x, 1.25), .2, .42, 4600)
@snd(-13.5, 2)
def foe_goldfringe(v): b = Buf(1.1); b.add(0, click(5, 1500, 10500, 1.4)); b.add(0, whoosh(.55, 1300, 2700, 800, .55, .18, 1.8, .4)); b.add(0, thump(260, 70, .08, 1.3, .02, 2.6)); [coin8(b, .03 * i, 2600 + 170 * ((i * 3 + v) % 7), .6 - .04 * i) for i in range(11)]; b.add(.0, flap(.5, 26, 12, 900, 1.2, lambda u: 1 - u)); return room(drive(b.x, 1.2), .2, .42, 7000)
@snd(-12.5)
def foe_grandbow(v): b = Buf(1.7); b.add(0, click(9, 800, 8000, 1.5)); b.add(0, thump(240, 44, .2, 1.8, .036, 3.0)); b.add(0, modal(150, WOOD, 1.5)); b.add(.001, crunch(.45, .06, 260, 2800, 6, 1.2)); b.add(0, flap(1.0, 20, 7, 620, 1.7, lambda u: 1 - u)); splash(b, .03, 1.3, .7); b.add(.1, drops(1.3, 40, lambda u: 1 - u, 1.0)); [coin8(b, .1 + .06 * i, 2500 + 160 * i, .5 - .04 * i) for i in range(9)]; return room(drive(b.x, 1.3), .24, .55, 4400)
@snd(-13.5, 2)
def foe_needles(v): b = Buf(1.25); [b.add(t, click(2.5, 2400, 12500, 1.3 * a)) or b.add(t, modal(1700 + 130 * ((i + v) % 5), RIB, .6 * a)) or b.add(t, thump(290, 110, .03, 1.0 * a, .01)) or b.add(t, bubble(700 + 60 * i, 1.2, .05, .5 * a)) for i, (t, a) in enumerate(((0, 1), (.07, .8), (.13, .9), (.2, .7), (.28, .8), (.35, .6), (.44, .6), (.55, .4)))]; b.add(0, whoosh(.5, 5200, 3000, 1500, .5, .1, 1.3)); b.add(0, thump(250, 72, .07, 1.1, .02, 2.4)); return room(drive(b.x, 1.2), .2, .4, 8000)
@snd(-14, 2)
def foe_shower(v): b = Buf(1.2); b.add(0, click(5, 1000, 8000, 1.2)); b.add(0, thump(250, 72, .08, 1.2, .02, 2.5)); splash(b, 0, 1.2, 1.1 + .1 * v); b.add(.02, grains(.9, 330, lambda u: 1 - u, 1500, 9500, .004, 1.4)); b.add(0, modal(1180 + 90 * v, GLASS, .6)); return room(drive(b.x, 1.2), .2, .4, 6500)
@snd(-13.5, 2)
def foe_reading(v): b = Buf(1.0); b.add(0, click(3, 2400, 13000, 1.6)); [b.add(.022 * i, modal(hz(n), GLASS, .5)) for i, n in enumerate(('D6', 'E6', 'F#6', 'G6', 'A6', 'B6'))]; b.add(0, thump(270, 74, .08, 1.3, .018, 2.6)); b.add(0, bp(noise(.3), 1800, 10500) * dec(.3, .05) * 1.8); b.add(.0, tone(.6, ('D4', 'E4')[v], (1, .5, .3, .15), 6, .006, .004, .4, .3, .004)); return room(drive(b.x, 1.2), .24, .5, 8000)
@snd(-13)
def foe_threelegs(v): b = Buf(1.3); [b.add(t, click(7, 1000, 8000, 1.3 * a)) or b.add(t, thump(240, 58, .1, 1.4 * a, .026, 2.7)) or b.add(t, modal(f, WOOD, 1.2 * a)) for t, a, f in ((0, 1, 210), (.11, .85, 240), (.22, 1.1, 185))]; b.add(.0, modal(860, GLASS, .7)); b.add(.22, crunch(.35, .05, 260, 2600, 6, 1.0)); b.add(.05, hollow(gloop(.8, 14, .9, 160, 560), (200, 430, 900), .6)); return room(drive(b.x, 1.3), .2, .42, 4400)
@snd(-12)
def foe_forty(v):                                        # forty lines at once
    b = Buf(2.2); b.add(0, click(10, 800, 9000, 1.6)); b.add(0, thump(240, 40, .24, 1.9, .04, 3.0)); splash(b, 0, 1.8, .6); b.add(.02, air(1.9, [(0, 1700, 3.0), (.6, 1100, 2.2), (1.9, 380, 0)], .8, 1.7, 1.0)); b.add(.03, gloop(1.8, 50, 1.3, 150, 800)); [b.add(.02 * i, modal(hz(n), GLASS, .6)) for i, n in enumerate(('D5', 'A5', 'D6', 'F6', 'E6'))]; b.add(.001, crunch(.5, .07, 260, 3200, 6, 1.0)); [b.add(0, tone(1.3, n, (1, .8, .5, .3), 4, .005, .008, 1.0, .22, .005)) for n in ('D2', 'A2')]; return room(drive(b.x, 1.3), .28, .8, 4800)
@snd(-12.5, 2)
def foe_barrier(v): b = Buf(1.3); b.add(0, click(8, 1000, 9000, 1.6)); b.add(0, thump(250, 50, .15, 1.7, .032, 2.9)); b.add(0, modal(176 + 10 * v, BRONZE, 1.1)); b.add(0, modal(330, WOOD, 1.2)); b.add(0, whoosh(.4, 900, 2100, 500, .6, .12, 1.7, .5)); b.add(.001, crunch(.35, .05, 280, 3200, 6, 1.2)); b.add(.12, chain(.5, 18, lambda u: 1 - u, .6, 700)); return room(drive(b.x, 1.35), .22, .48, 4400)
@snd(-13.5, 2)
def foe_change8(v): b = Buf(1.15); [coin8(b, t, 2100 + 190 * ((i * 2 + v) % 6), 1.1 * a) or b.add(t, thump(280, 96, .035, 1.0 * a, .012)) or b.add(t, click(4, 1500, 10000, 1.0 * a)) for i, (t, a) in enumerate(((0, 1), (.06, .85), (.12, .9), (.19, .75), (.27, .7), (.36, .5)))]; b.add(0, whoosh(.45, 2600, 1500, 700, .6, .1, 1.3)); b.add(0, thump(250, 66, .08, 1.2, .02, 2.6)); return room(drive(b.x, 1.2), .2, .4, 7000)
@snd(-12)
def foe_irondoors(v): b = Buf(1.8); b.add(0, click(11, 900, 9000, 1.7)); b.add(0, thump(240, 40, .24, 1.9, .04, 3.1)); b.add(0, modal(112, BRONZE, 1.7)); b.add(0, modal(204, BRONZE, 1.0)); b.add(0, modal(330, IRON, .8)); b.add(.001, crunch(.45, .06, 250, 3000, 7, 1.3)); b.add(.05, whoosh(.7, 900, 1500, 320, .7, .1, 1.6)); return room(drive(b.x, 1.4), .28, .85, 4000)
@snd(-12.5)
def foe_across(v): b = Buf(1.7); b.add(0, click(8, 900, 8000, 1.4)); b.add(0, thump(240, 46, .18, 1.7, .034, 2.9)); b.add(0, bp(noise(1.1), 180, 1500) * dec(1.1, .3) * 2.2); b.add(0, grind(1.1, 120, 70, lambda u: 1 - u, 1.4, 15)); b.add(.0, modal(140, ROCK, 1.6)); b.add(.03, rockslide(1.2, 120, lambda u: (1 - u) ** 1.3, 380, 3200, 1.1)); b.add(.1, chain(.7, 22, lambda u: 1 - u, .9, 560)); return room(drive(b.x, 1.4), .22, .5, 3600)
@snd(-12)
def foe_coins200(v): b = Buf(2.1); b.add(0, click(10, 900, 9500, 1.6)); b.add(0, thump(240, 42, .22, 1.8, .038, 3.0)); b.add(0, modal(132, BRONZE, 1.3)); [coin8(b, .02 + .035 * i + R(0, .02), R(1900, 3600), .95 - .017 * i) for i in range(38)]; b.add(.0, bp(noise(1.4), 1700, 9000) * dec(1.4, .35) * 1.2); b.add(.001, crunch(.45, .07, 260, 3000, 6, 1.1)); return room(drive(b.x, 1.3), .26, .7, 5600)
# =============================================================== voices without words
def voice(nm, call_, hurt, end, db=-20): S8['v_' + nm] = ('ch8', 2, db, call_); S8['v_%s_hurt' % nm] = ('ch8', 2, db, hurt); S8['v_%s_end' % nm] = ('ch8', 1, db, end)
def umb(sec, p, F, gr=0): x = throat(sec, p, F, .022, .3, gr, .35, slope=1.0); return x + .22 * flap(sec, 26, 34, 1100, .8)[:len(x)]                  # a voice behind wet cloth
voice('ferrule', lambda v: on(room(cat(umb(.12, [(0, 440 + 20 * v), (.12, 494)], [(0, HM), (.12, E_)]), .04, umb(.24, [(0, 587 + 20 * v), (.08, 622), (.24, 440)], [(0, E_), (.24, O)])), .16, .3, 6000)),
    lambda v: on(room(umb(.22, [(0, 698 + 30 * v), (.22, 392)], [(0, E_), (.22, U_)]), .14, .28, 6000)), lambda v: on(room(cat(umb(.18, [(0, 587), (.18, 554)], [(0, A), (.18, E_)]), .02, umb(.55, [(0, 494), (.55, 175)], [(0, O), (.55, HM)])), .2, .4, 5400)), -20)
def gutter(sec, p, F, gr=22): x = hollow(throat(sec, p, F, .05, .28, gr, .5, slope=.72), (170, 390, 820), .9); return drive(x + .4 * fit(gloop(sec, int(sec * 26) + 2, 1.0, 190, 620), len(x)), 1.2)      # an iron pipe that is full of water
voice('downspout', lambda v: on(room(cat(gutter(.2, [(0, 131 + 8 * v), (.2, 165)], [(0, HM), (.2, O)]), .03, gutter(.42, [(0, 175 + 8 * v), (.42, 110)], [(0, O), (.42, U_)])), .2, .4, 3800)),
    lambda v: on(room(gutter(.3, [(0, 233 + 16 * v), (.3, 131)], [(0, A), (.3, O)]), .18, .36, 4000)), lambda v: on(room(cat(gutter(.24, [(0, 208), (.24, 185)], [(0, A), (.24, O)]), .02, gutter(.9, [(0, 165), (.9, 58)], [(0, O), (.9, HM)], 14)), .26, .55, 3400)), -18.5)
def canopy(sec, p, F, br=.35): x = throat(sec, p, F, .014, br, 0, .35, slope=.85) + .6 * throat(sec, [(t, f * .5) for t, f in p], F, .014, br * .6, 0, .35, slope=.75); return x + .14 * flap(sec, 7, 9, 700, 1.2)[:len(x)]      # a grand old lady who walks at the head of every procession
voice('parade_canopy', lambda v: on(room(cat(canopy(.3, [(0, 294 + 10 * v), (.3, 330)], [(0, HM), (.3, A)]), canopy(.95, [(0, 440 + 12 * v), (.25, 466), (.95, 294)], [(0, A), (.5, O), (.95, HM)])), .34, .9, 4800)),
    lambda v: on(room(canopy(.4, [(0, 523 + 24 * v), (.1, 554), (.4, 349)], [(0, E_), (.4, O)]), .28, .7, 5000)), lambda v: on(room(cat(canopy(.5, [(0, 466), (.2, 494), (.5, 392)], [(0, A), (.5, O)]), canopy(1.5, [(0, 392), (.5, 349), (1.5, 185)], [(0, A), (.7, O), (1.5, HM)], .6)), .42, 1.3, 4400)), -17.5)
def glassy(sec, p, F): x = throat(sec, p, F, .008, .1, 0, .3, slope=1.15); q = curve(p, sec, True); return x + .5 * tone(sec, q[:N(sec)] * 2, (1, .12, .05), 5.2, .006, .03, .1, .5)[:len(x)]      # a strict teacher in a tube of glass
voice('full_measure', lambda v: on(room(cat(glassy(.14, [(0, 392 + 12 * v), (.14, 392)], [(0, HM), (.14, E_)]), .05, glassy(.14, [(0, 440 + 12 * v), (.14, 440)], [(0, HM), (.14, E_)]), .05, glassy(.6, [(0, 587 + 14 * v), (.15, 587), (.6, 494)], [(0, E_), (.3, A), (.6, HM)])), .34, .8, 6500)),
    lambda v: on(room(glassy(.34, [(0, 784 + 30 * v), (.08, 831), (.34, 494)], [(0, E_), (.34, O)]), .28, .6, 6800)), lambda v: on(room(cat(glassy(.4, [(0, 740), (.4, 698)], [(0, E_), (.4, A)]), glassy(1.4, [(0, 659), (.5, 554), (1.4, 196)], [(0, A), (.6, O), (1.4, HM)])), .4, 1.2, 6000)), -18)
def gatev(sec, p, F, gr=13): x = oldstone(sec, p, F, gr); return drive(hollow(x, (110, 240, 520), .7) * .8 + .1 * fit(modal(112, BRONZE, 1), len(x)), 1.3)      # stone and bronze, two hundred years old
voice('tollkeeper', lambda v: on(room(cat(gatev(.4, [(0, 65 + 3 * v), (.4, 82)], [(0, HM), (.4, O)]), .03, gatev(1.1, [(0, 98 + 3 * v), (.3, 92), (1.1, 55)], [(0, A), (.5, O), (1.1, HM)])), .36, 1.1, 2800)),
    lambda v: on(room(gatev(.5, [(0, 139 + 8 * v), (.5, 78)], [(0, A), (.5, O)]), .3, .8, 3000)), lambda v: on(room(cat(gatev(.5, [(0, 123), (.5, 110)], [(0, A), (.5, O)]), .04, gatev(1.6, [(0, 98), (.5, 87), (1.6, 41)], [(0, O), (.8, U_), (1.6, HM)], 10)), .4, 1.3, 2600)), -16.5)
# =============================================================== old enemies who walk this road too: the same sounds as in chapters 6 and 7
def back(src, *names):
    for n in names: S8[n] = ('ch8',) + src[n][1:]
back(c7.S7, 'mat_bark', 'pen', 'foe_rollout', 'foe_flatslap', 'foe_eatword', 'foe_wingdust', 'foe_delivery', *('v_%s%s' % (n, s) for n in ('curlbark', 'wordmoth', 'parcelmite') for s in ('', '_hurt', '_end')))
back(c6.S6, 'phone', 'mat_paper', 'mat_glass', 'stair_flat', 'foe_refuse', 'foe_liedown', 'foe_heavystep', *('v_%s%s' % (n, s) for n in ('nayblock', 'half_landing') for s in ('', '_hurt', '_end')))
S2 = S8
HARD2 = tuple(n for n in S8 if n.startswith('foe_')) + ('surge_cut', 'canopy_hop', 'log_back', 'log_crash', 'pole_breaks', 'door_clang', 'doors_open', 'doors_shut', 'price_stopped', 'toll_falls', 'gate8_runs')
