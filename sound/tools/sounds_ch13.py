"""Sounds of chapter 13 "The Listeners" (file ch13). Same format as sounds_ch12.py: S13[name] = (file, variants, loudness dB, function(variant)). build_ch13.py calculates them.
A reef of singing stones: everything has one clear answer from the other side (reef_), the stones ring like stone plates (LITHO), storm glass sings like the rim of a cup (GLASSY). The choir has held one A for forty years (choir_): every sound of the choir stands on this note.
Sayagain and Lastword are voices in old speaking trumpets. Old Tuesday is a very small storm: a wet cat with thunder. The Held Note is twenty-four people who sing without a breath.
Good news are open steps of B minor that end in D (B D F# A D), bad news is always F5 E5. The last block copies the sounds of enemies that come back from chapters 11 and 12, because a chapter loads only its own file."""
import sounds_ch11 as c11, sounds_ch12 as c12
from sounds_ch12 import *
from sounds_ch12 import trumpet, mast, groan, high, far_, hum_, HULLBELL, DULL, deck_, canvas, breath, woodcreak, horn, sniff, good9, bad, cards, splash, drops, clonk, cloth8, rustle, sheet, kid, many, call, man, cat, hollow, grind, HM, EE, slide, air, flap, rolls, on, A, O, U_, E_, I_
from dsp import *
S13 = {}
def snd(db, n=1, name=None):
    def d(f): S13[name or f.__name__] = ('ch13', n, db, f); return f
    return d
LITHO = [(1, 1, .5), (2.76, .5, .2), (5.4, .28, .09), (8.93, .14, .04)]                                           # a plate of stone that sings
GLASSY = [(1, 1, 1.1), (2.32, .45, .7), (4.25, .28, .4), (6.63, .14, .22)]                                        # storm glass
DOORST = [(1, 1, .16), (1.62, .7, .12), (2.51, .5, .08), (3.8, .3, .05)]                                          # a heavy stone
def reef_(x, a=.17, s=1.0, d=.36, g=.2): x = np.concatenate([x, np.zeros(N(d + .3))]); y = x.copy(); y[N(d):] += lp(x, 2600)[:-N(d)] * g; return room(y, a, s, 4600, .03)      # one clear answer from the other side of the ring
def near_(x, a=.12, s=.5): return room(x, a, s, 5000, .01)
def hall_(x, a=.26, s=1.9): return room(x, a, s, 3900, .04)                                                       # the stone theatre
def choir_(sec, f=220., up=1.0, V=A, W=None, at=.35, rl=.5, br=.08, n=(1, 1.004, .996, .5, .502, 1.498, .749)):    # one held note, many throats
    p = [(0, f), (sec * .5, f * up ** .5), (sec, f * up)]; F = [(0, V), (sec, W or V)]
    x = sum(throat(sec, [(t, q * k * R(.998, 1.002)) for t, q in p], F, .014, br, 0, .5, slope=.9) * (1, .9, .9, .8, .7, .28, .3)[i] for i, k in enumerate(n)); e = np.minimum(1, T(sec) / at) * np.minimum(1, (sec - T(sec)) / rl); x = x[:N(sec)] * e; return x / max(1e-9, np.max(np.abs(x))) * .8
def thunder(sec, a=1.0, lo=30, hi=420): return a * (lp(noise(sec), hi) * (dec(sec, sec * .22) + .5 * dec(sec, sec * .5)) * (1 + .6 * np.sin(2 * np.pi * 7.3 * T(sec) + 2 * np.sin(2 * np.pi * 2.1 * T(sec)))) * 3.2 + tone(sec, curve([(0, 74), (sec, lo)], sec, True), (1, .5, .3), 3, .02, .002, sec * .6, .5, .01))
def crack(a=1.0): b = Buf(.5); b.add(0, bp(noise(.05), 900, 15000) * dec(.05, .008) * 3.4 * a); [b.add(R(.004, .09), click(2, 1800, 14000, R(.5, 1.2) * a)) for i in range(9)]; b.add(.01, bp(noise(.4), 500, 7000) * dec(.4, .07) * 1.3 * a); return b.x
def stone(b, t, n, a=.5): b.add(t, note(n, LITHO, a)); b.add(t, click(2, 900, 6000, .5 * a))
def glass(b, t, n, a=.4): b.add(t, note(n, GLASSY, a)); b.add(t, click(1.2, 3500, 13000, .4 * a))
# =============================================================== the trumpets that say it again
@snd(-15, 2)
def horn_catches(v): b = Buf(1.3); x = whoosh(.42, 380, 2400, 5200, .5, .85, 1.3); b.add(0, x); b.add(.02, slide(.38, 196, (587, 659)[v], (1, .5, .3), .3, .5, .005)); b.add(.42, thump(260, 120, .04, 1.0)); b.add(.43, modal(622, HULLBELL, .4)); b.add(.62, trumpet(.14, [(0, 330), (.14, 392)], [(0, HM), (.14, A)]) * .6); return near_(b.x)
@snd(-13)
def horn_back(v): b = Buf(1.5); b.add(0, trumpet(.16, [(0, 392), (.16, 440)], [(0, U_), (.16, A)])); b.add(.2, trumpet(.4, [(0, 494), (.12, 523), (.4, 330)], [(0, A), (.4, O)])); b.add(.18, whoosh(.5, 700, 2600, 1100, .5, .4, 1.2)); b.add(.0, modal(622, HULLBELL, .4)); return reef_(b.x)
@snd(-16)
def horn_lost(v): b = Buf(1.2); b.add(0, trumpet(.44, [(0, 440), (.1, 415), (.44, 185)], [(0, O), (.44, HM)], .3) * .9); b.add(.32, clonk(b, .32, 640, .6) or np.zeros(1)); b.add(.1, note('A5', MALLET, .35)); b.add(.2, note('D6', MALLET, .35)); return near_(b.x)
# =============================================================== 13-1 the ring
@snd(-18, 2)
def echo_marks(v): b = Buf(1.5); [stone(b, .13 * i, n, .5 - .1 * i) for i, n in enumerate((('F#5', 'F#5', 'F#5'), ('A5', 'A5', 'A5'))[v])]; b.add(0, whoosh(1.2, 300, 1500, 2600, .4, .85, .6)); return reef_(b.x, .26, 1.3)
@snd(-12.5, 2)
def echo_sounds(v): b = Buf(1.7); b.add(0, thump(170, 48, .13, 1.6, .03, 2.2)); b.add(0, bp(noise(.5), 300, 4200) * dec(.5, .09) * 2.0); b.add(0, note(('D5', 'B4')[v], LITHO, 1.0)); b.add(0, note(('A5', 'F#5')[v], LITHO, .6)); [b.add(.12 * i + .12, note(('D6', 'B5')[v], LITHO, .4 * .6 ** i)) for i in range(4)]; return reef_(b.x, .28, 1.5, .3, .34)
# =============================================================== 13-2 lightning and warm glass
@snd(-17)
def bolt_marks(v): b = Buf(1.7); b.add(0, tone(1.5, curve([(0, 494), (1.5, 988)], 1.5, True), (1, .2, .4, .1), 14, .012, .4, .1, .22, .004) * (.4 + .6 * T(1.5) / 1.5)); [b.add(R(0, 1.45), click(1.4, 3000, 14000, R(.25, .7))) for i in range(26)]; b.add(0, hp(noise(1.5), 5200) * np.linspace(0, .5, N(1.5)) ** 2); return near_(b.x)
@snd(-11, 2)
def bolt_strikes(v): b = Buf(2.6); b.add(0, crack(1.4)); b.add(.03, thunder(2.2, 1.1, 34, (380, 460)[v])); [glass(b, .05 + .05 * i, n, .42) for i, n in enumerate((('F#6', 'A6', 'D7'), ('E6', 'A6', 'C#7'))[v])]; b.add(.05, thump(120, 40, .16, 1.3, .03)); return reef_(b.x, .2, 1.6)
@snd(-15, 3)
def glass_warm(v): b = Buf(1.6); [glass(b, .08 * i, n, .55) for i, n in enumerate((('D6', 'F#6'), ('F#6', 'A6'), ('A6', 'D7'))[v])]; b.add(0, tone(.9, 440, (1, .3, .5), 5, .004, .05, .6, .16, .003)); b.add(0, bp(noise(.12), 1500, 7000) * swell(.12, .3) * .5); return near_(b.x, .18, .9)
@snd(-18)
def glass_cold(v): b = Buf(1.3); glass(b, 0, 'A6', .4); b.add(.09, slide(.5, 1568, 988, (1, .3), .16, .7)); [b.add(.12 + .05 * i, click(1, 4000, 14000, .4 * .8 ** i)) for i in range(5)]; glass(b, .3, 'F6', .3); return near_(b.x)
@snd(-21)
def glass_gone(v): b = Buf(.9); [b.add(R(0, .45), modal(R(2400, 5200), GLASSY, R(.06, .16))) for i in range(9)]; b.add(0, bp(noise(.5), 3000, 11000) * dec(.5, .12) * .5); return near_(b.x)
# =============================================================== 13-3 the quarrel
@snd(-13)
def answer_wrong(v): b = Buf(1.7); b.add(0, trumpet(.2, [(0, 392), (.2, 415)], [(0, O), (.2, A)])); b.add(.2, thump(200, 90, .06, 1.2)); b.add(.2, modal(622, HULLBELL, .8)); b.add(.24, trumpet(.7, [(0, 330), (.1, 294), (.7, 131)], [(0, A), (.7, U_)], .25) * .9); good9(b, .3, ('F#5', 'A5', 'D6'), .08, 1.0); return near_(b.x)
@snd(-12.5)
def both_mouths(v):
    b = Buf(2.4); [b.add(.13 * i, trumpet(.12, [(0, f), (.12, f * 1.05)], [(0, (A, E_, O)[i % 3]), (.12, HM)]) * .7) for i, f in enumerate((392, 415, 440, 392, 466, 415, 494, 440))]; [b.add(.06 + .15 * i, trumpet(.13, [(0, f), (.13, f * .94)], [(0, (O, A, U_)[i % 3]), (.13, HM)]) * .6) for i, f in enumerate((262, 277, 247, 294, 262, 311, 277))]
    b.add(1.15, modal(622, HULLBELL, .9)); b.add(1.15, modal(659, HULLBELL, .7)); b.add(1.2, slide(.9, 587, 233, (1, .4, .2), .3, .8, .004) * (1 + .5 * np.sin(2 * np.pi * 9 * T(.9)))); good9(b, 1.2, ('B4', 'D5', 'F#5', 'A5'), .07, .8); return near_(b.x)
# =============================================================== 13-4 Anselm at the door
@snd(-15)
def anselm_startled(v): b = Buf(1.4); b.add(0, man(.34, [(0, 165), (.12, 220), (.34, 175)], [(0, HM), (.12, O), (.34, U_)]) * .8); b.add(.04, note('F5', MALLET, .5)); b.add(.2, note('E5', MALLET, .5)); b.add(.1, splash(b, .1, .5, 1.1) or np.zeros(1)); b.add(.28, drops(.8, 14, lambda u: 1 - u, .6)); return reef_(b.x)
@snd(-13)
def latch_opens(v): b = Buf(3.2); b.add(0, rustle(.3, 500, 4200, 8, .7)); b.add(.3, modal(1480, BLADE, .4)); b.add(.3, click(2, 2000, 10000, .7)); b.add(.62, modal(196, DOORST, 1.0)); b.add(.62, clonk(b, .62, 420, .9) or np.zeros(1)); b.add(.8, grind(1.2, 120, 90, lambda u: np.sin(np.pi * min(1, u)) if np.isscalar(u) else np.sin(np.pi * u), 1.0, 14)); good9(b, 1.0, ('B4', 'D5', 'F#5', 'A5', 'D6'), .13, 1.2); [stone(b, 1.05 + .13 * i, n, .4) for i, n in enumerate(('B4', 'D5', 'F#5', 'A5', 'D6'))]; return hall_(b.x, .22, 1.6)
# =============================================================== 13-5 the flash and the stones
@snd(-17)
def flash_warns(v): b = Buf(1.4); b.add(0, thunder(1.2, .7, 38, 240)[::-1] * 1.0); [b.add(.16 * i, click(1.4, 3000, 12000, .3 + .08 * i)) for i in range(6)]; return far_(b.x)
@snd(-13.5)
def flash_shines(v): b = Buf(2.2); b.add(0, crack(1.1)); b.add(0, tone(1.3, curve([(0, 1760), (1.3, 1661)], 1.3, True), (1, .5, .3), 6, .004, .004, 1.1, .2, .004)); [glass(b, .04 * i, n, .3) for i, n in enumerate(('A5', 'D6', 'F#6', 'A6'))]; b.add(.35, thunder(1.7, .5, 34, 260)); return far_(b.x, .2, 1.5)
@snd(-15, 3)
def stone_right(v): b = Buf(1.4); stone(b, 0, ('D5', 'F#5', 'A5')[v], 1.0); stone(b, .1, ('A5', 'D6', 'F#6')[v], .5); b.add(0, thump(140, 74, .05, .8)); return reef_(b.x, .2, 1.1)
@snd(-13.5)
def stone_wrong(v): b = Buf(2.2); b.add(0, grind(.2, 300, 700, lambda u: 1 - u, .9, 20)); b.add(.1, slide(1.1, 659, 131, (1, .4, .2), .34, .85, .004)); b.add(.1, whoosh(1.0, 1200, 500, 220, .7, .4, 1.4)); bad(b, .08, 1.1); b.add(1.2, flap(.5, 18, 8, 500, .8, lambda u: 1 - u)); return far_(b.x)
@snd(-13)
def gap_over(v): b = Buf(2.6); [stone(b, .12 * i, n, .7) for i, n in enumerate(('B4', 'D5', 'F#5', 'A5', 'B5', 'D6'))]; good9(b, .5, ('D5', 'F#5', 'A5', 'D6'), .08, .9); b.add(.72, note('D6', BELL, .4)); return reef_(b.x, .24, 1.4)
# =============================================================== 13-6 Old Tuesday, a storm as big as a washtub
def cloudv(sec, p, F, wet=.5): x = hollow(throat(sec, p, F, .05, .45, 18, .4, slope=.95), (300, 700, 1200), .6); return x * .9 + wet * bp(noise(sec), 700, 5200)[:len(x)] * np.abs(x[:N(sec)]) * 1.4
@snd(-14)
def storm_breath(v): b = Buf(2.1); b.add(0, breath(1.8, 1, 1.3)); b.add(0, slide(1.8, 147, 330, (1, .5, .3), .22, .9, .006)); [b.add(R(.3, 1.8), click(1.2, 3000, 12000, R(.2, .6))) for i in range(12)]; b.add(0, drops(1.7, 18, lambda u: u, .6)); return near_(b.x, .16, .8)
@snd(-10.5)
def storm_boom(v): b = Buf(2.8); b.add(0, crack(1.2)); b.add(.0, thump(130, 36, .2, 1.8, .03, 2.4)); b.add(.02, thunder(2.5, 1.5, 32, 520)); b.add(.5, cloudv(.3, [(0, 330), (.3, 440)], [(0, HM), (.3, O)]) * .5); return reef_(b.x, .24, 1.6)
@snd(-15)
def storm_hides(v): b = Buf(1.5); [b.add(.07 * i, thump(R(300, 420), 180, .02, .6)) or b.add(.07 * i, splash(b, .07 * i, .22, R(1.2, 1.7)) or np.zeros(1)) for i in range(6)]; b.add(.5, cloudv(.5, [(0, 523), (.2, 494), (.5, 392)], [(0, HM), (.2, U_), (.5, HM)], .3) * .7); [b.add(.55 + .09 * i, thump(90, 60, .03, .35)) for i in range(7)]; return near_(b.x)
@snd(-14)
def storm_calm(v): b = Buf(2.4); b.add(0, lp(noise(2.0), 700) * swell(2.0, .4) * (1 + .8 * np.sin(2 * np.pi * 24 * T(2.0))) * .7); b.add(0, drops(1.8, 26, lambda u: 1 - .5 * u, .7)); b.add(.1, cloudv(.6, [(0, 330), (.25, 392), (.6, 294)], [(0, HM), (.25, U_), (.6, HM)], .2) * .5); good9(b, .3, ('D5', 'F#5', 'A5', 'D6'), .12, .9); return near_(b.x, .18, 1.0)
@snd(-14)
def storm_fright(v): b = Buf(1.5); b.add(0, cloudv(.36, [(0, 587), (.08, 880), (.36, 740)], [(0, I_), (.36, A)], .5)); b.add(.04, crack(.5)); bad(b, .1, 1.0); b.add(.2, whoosh(.6, 700, 2600, 900, .5, .4, 1.2)); b.add(.2, drops(.9, 30, lambda u: 1 - u, .9)); return near_(b.x)
# =============================================================== 13-7 Marlo has thought of something
@snd(-15)
def marlo_thinks(v): b = Buf(1.6); [b.add(.2 * i, note(n, MALLET, .5 + .08 * i)) or b.add(.2 * i, modal(hz(n) * 2, WOOD, .2)) for i, n in enumerate(('D5', 'F#5', 'A5', 'C6'))]; b.add(.1, sniff(.34, 1.1) if False else air(.4, [(0, 900, 0), (.3, 2600, 1), (.4, 2800, 0)], .5, .8)); b.add(.62, kid(.2, [(0, 440), (.2, 523)], [(0, HM), (.2, O)]) * .6); return near_(b.x)
@snd(-16)
def marlo_forgets(v): b = Buf(1.4); b.add(0, kid(.3, [(0, 494), (.1, 466), (.3, 392)], [(0, HM), (.1, O), (.3, HM)]) * .6); b.add(.16, slide(.24, 1047, 523, (1, .3), .24, .5)); good9(b, .3, ('F#5', 'A5', 'D6'), .08, .8); return near_(b.x)
@snd(-14)
def marlo_talks(v):
    b = Buf(2.6); r = np.random.default_rng(13 + v); t = 0.
    for i in range(11): d = float(r.uniform(.07, .13)); f = float(r.choice((440, 494, 523, 587, 659))); b.add(t, kid(d, [(0, f), (d, f * float(r.uniform(.9, 1.12)))], [(0, (A, E_, I_, O)[i % 4]), (d, HM)]) * .7); t += d + float(r.uniform(.02, .05))
    y = lp(b.x[:N(1.5)], 2400) * .5; b.add(.55, y); b.add(1.05, y * .6); [stone(b, 1.1 + .16 * i, n, .4) for i, n in enumerate(('F5', 'E5'))]; return reef_(b.x, .24, 1.4)
# =============================================================== 13-8, 13-9 the choir
@snd(-13)
def swell_grows(v): b = Buf(2.6); x = choir_(2.5, 220, 1.122, O, A, 2.0, .12); b.add(0, x * np.linspace(.15, 1, len(x)) ** 1.4 * 1.2); b.add(0, whoosh(2.4, 200, 900, 1900, .7, .92, .9)); b.add(0, lp(noise(2.4), 160) * np.linspace(0, 1, N(2.4)) ** 1.6 * 1.6); b.add(0, note('F5', LITHO, .4)); b.add(.3, note('E5', LITHO, .4)); return hall_(b.x)
@snd(-12.5)
def swell_split(v): b = Buf(2.2); b.add(0, choir_(.8, 247, .84, A, U_, .01, .6) * .7); b.add(0, whoosh(.9, 2600, 1300, 400, .6, .2, 1.8)); b.add(.0, thump(150, 56, .12, 1.2)); b.add(.05, modal(440, HULLBELL, .4)); good9(b, .1, ('B4', 'D5', 'F#5', 'A5', 'D6'), .07, 1.1); return hall_(b.x, .2, 1.5)
@snd(-12)
def swell_pushed(v): b = Buf(2.6); b.add(0, choir_(1.0, 247, .94, A, O, .01, .7)); b.add(0, whoosh(1.1, 500, 1500, 320, .7, .25, 1.9)); [b.add(.22 + .17 * i, thump(150 - 8 * i, 60, .06, 1.1 - .1 * i, .02, 1.8)) or b.add(.22 + .17 * i, modal(R(150, 210), DOORST, .9)) for i in range(5)]; bad(b, .1, 1.0); return hall_(b.x, .2, 1.5)
@snd(-14, 3)
def row_shines(v): b = Buf(1.9); b.add(0, choir_(1.4, (165, 220, 330)[v], 1.03, HM, O, .3, .5) * .8); [b.add(.12 * i, note(n, BELL, .4)) for i, n in enumerate(('A5', 'A5', 'E6'))]; b.add(0, air(.35, [(0, 700, 0), (.3, 2200, 1), (.35, 2300, 0)], .5, 1.2)); return hall_(b.x, .2, 1.4)
@snd(-12.5, 2)
def row_breaks(v): b = Buf(2.4); f = (220, 330)[v]; b.add(0, choir_(.34, f, 1.0, A, A, .01, .04)); b.add(.32, throat(.5, [(0, f * 2.2), (.08, f * 1.5), (.5, f * .7)], [(0, A), (.5, U_)], .12, .4, 20, .5) * .7); b.add(.3, crack(.6)); [b.add(.34 + .07 * i, modal(R(180, 420), DOORST, 1.0 * .8 ** i)) for i in range(7)]; b.add(.34, rolls(1.0, 11, 240, DOORST, .8, lambda u: (1 - u) ** 2)); good9(b, .36, ('F#5', 'A5', 'D6'), .08, 1.1); return hall_(b.x)
@snd(-11.5, 2)
def row_sings(v): b = Buf(2.3); b.add(0, choir_(1.5, (220, 294)[v], .97, A, A, .015, .8, .12) * 1.2); b.add(0, whoosh(.8, 500, 1500, 500, .8, .2, 1.3)); b.add(0, thump(110, 50, .14, 1.0)); bad(b, .1, .9); return hall_(b.x)
@snd(-14, 3)
def row_round(v): b = Buf(1.5); f = (165, 220, 330)[v]; b.add(0, choir_(.7, f, 1.06, HM, A, .05, .4)); b.add(.0, note(('F4', 'A4', 'E5')[v], LITHO, .6)); return hall_(b.x)
@snd(-12)
def stone_opens(v): b = Buf(3.2); b.add(0, grind(1.3, 80, 130, lambda u: np.sin(np.pi * np.clip(u, 0, 1)), 1.4, 12)); b.add(0, thump(90, 34, .3, 1.4, .05)); b.add(.7, breath(1.6, 0, 1.4)); b.add(.6, choir_(2.0, 147, .94, O, HM, .2, 1.4, .3) * .7); good9(b, .6, ('B4', 'D5', 'F#5', 'A5', 'D6'), .1, 1.3); [stone(b, .6 + .1 * i, n, .5) for i, n in enumerate(('B4', 'D5', 'F#5', 'A5', 'D6'))]; return hall_(b.x)
@snd(-14.5)
def stone_again(v): b = Buf(2.6); b.add(0, grind(.8, 130, 80, lambda u: np.sin(np.pi * np.clip(u, 0, 1)), 1.2, 12)); b.add(.75, thump(110, 40, .16, 1.4)); b.add(.75, modal(120, DOORST, 1.6)); b.add(.6, choir_(1.8, 208, 1.0, HM, A, .8, .6) * .8); return hall_(b.x)
@snd(-17, 2)
def note_breath(v): b = Buf(.9); [b.add(R(0, .06), air(.34, [(0, R(700, 1000), 0), (.26, R(2000, 2900), 1), (.34, 2400, 0)], .5, .6)) for i in range(6)]; return hall_(b.x, .3, 1.3)
# =============================================================== story
@snd(-20)
def choir_far(v): b = Buf(5.0); b.add(0, choir_(4.8, 220, 1.0, A, A, 1.4, 1.6, .05) * .8); return room(lp(b.x, 1900), .5, 2.4, 2600, .09)
@snd(-17)
def thunder_far(v): b = Buf(3.4); b.add(0, thunder(3.0, 1.0, 30, 190)); return room(lp(b.x, 700), .4, 2.0, 1500, .1)
@snd(-17)
def glass_hums(v): b = Buf(3.2); b.add(0, tone(2.8, 440, (1, .16, .4, .08, .12), 4.6, .003, .6, 1.4, .34, .003)); b.add(.1, tone(2.6, 880, (1, .1, .2), 5.3, .003, .8, 1.3, .12, .003)); glass(b, 0, 'A5', .5); return near_(b.x, .24, 1.4)
@snd(-14)
def horns_quarrel(v): b = Buf(3.2); t = 0.; L = ((330, 415, A, 1), (247, 220, O, .9), (392, 466, E_, 1), (262, 208, U_, .9), (440, 523, A, 1), (294, 233, O, 1)); [b.add(.38 * i, trumpet(.16, [(0, f0), (.16, f1)], [(0, HM), (.05, V), (.16, V)]) * a) or b.add(.38 * i + .19, trumpet(.13, [(0, f1), (.13, f0)], [(0, V), (.13, HM)]) * a * .8) for i, (f0, f1, V, a) in enumerate(L)]; return reef_(b.x, .3, 1.5, .42, .4)
@snd(-12.5)
def note_ends(v):
    b = Buf(7.5); x = choir_(3.6, 220, 1.0, A, HM, .02, 2.8, .1); b.add(0, x); b.add(2.6, choir_(2.4, 196, .944, HM, HM, .5, 1.7, .25) * .55); [b.add(3.3 + R(0, .5), air(1.6, [(0, 1500, 1), (1.6, 300, 0)], .6, .5)) for i in range(8)]
    b.add(5.3, note('D6', BELL, .2)); b.add(5.6, drops(1.4, 3, lambda u: 1 - u, .5)); return hall_(b.x, .34, 2.4)
@snd(-14)
def listener_laughs(v): b = Buf(1.8); [b.add(t, call(d, [(0, f), (d, f * .86)], [(0, A), (d, HM)], rough=.08) * a) for t, d, f, a in ((0, .2, 392, 1.1), (.3, .12, 370, .7), (.46, .12, 349, .6), (.62, .14, 330, .5), (.8, .2, 311, .35))]; return hall_(b.x, .2, 1.5)
@snd(-13.5)
def storm_groans(v): b = Buf(6.2); b.add(0, groan(3.4, 49, 62, 1.4)); b.add(.2, creak(3.0, 4, 9, HULLBELL, .5, .5)); b.add(.4, boatv(4.6, [(0, 73), (1.4, 98), (2.8, 82), (4.6, 55)], [(0, HM), (1.4, O), (2.8, A), (4.6, HM)], 5) * .9 if 'boatv' in globals() else np.zeros(1)); b.add(1.2, thunder(4.4, .6, 28, 170)); return room(lp(b.x, 1500), .42, 2.6, 1800, .1)
# =============================================================== attacks
@snd(-13.5, 2)
def foe_pardon(v): b = Buf(1.0); b.add(0, trumpet(.12, [(0, 262), (.12, 294)], [(0, HM), (.12, A)])); b.add(.14, trumpet(.28, [(0, (392, 415)[v]), (.28, (587, 622)[v])], [(0, A), (.28, O)])); b.add(.1, whoosh(.36, 600, 2200, 1200, .5, .5, 1.0)); return near_(b.x)
@snd(-13)
def foe_comeagain(v): b = Buf(1.3); b.add(0, trumpet(.4, [(0, 494), (.12, 523), (.4, 262)], [(0, O), (.4, A)])); b.add(.1, thump(180, 60, .1, 1.3)); b.add(.1, bp(noise(.4), 400, 4200) * dec(.4, .08) * 1.7); return reef_(b.x, .2, 1.0, .24, .34)
@snd(-12, 2)
def foe_localthunder(v): b = Buf(1.7); b.add(0, crack(1.1)); b.add(.02, thunder(1.4, 1.0, 40, 480)); [glass(b, .03 + .04 * i, n, .3) for i, n in enumerate((('A6', 'E7'), ('F#6', 'C#7'))[v])]; return near_(b.x, .18, .9)
@snd(-14, 2)
def foe_hail13(v): b = Buf(1.3); [b.add(R(0, .75), modal(R(1500, 4200), GLASSY, R(.1, .3))) or b.add(R(0, .75), click(1.4, 2500, 12000, R(.4, 1.0))) for i in range(26)]; b.add(0, whoosh(.7, 900, 3600, 1500, .5, .4, 1.0)); return near_(b.x)
@snd(-13)
def foe_another13(v): b = Buf(1.3); [b.add(.1 * i, trumpet(.09, [(0, f), (.09, f * 1.08)], [(0, V), (.09, HM)])) for i, (f, V) in enumerate(((294, A), (330, O), (311, E_), (392, A), (440, O)))]; b.add(.36, whoosh(.5, 500, 2000, 800, .5, .5, 1.3)); return near_(b.x)
@snd(-12.5)
def foe_youalways(v): b = Buf(1.5); b.add(0, trumpet(.3, [(0, 220), (.3, 247)], [(0, U_), (.3, A)])); b.add(.3, trumpet(.5, [(0, 330), (.5, 196)], [(0, A), (.5, E_)])); b.add(.2, whoosh(.7, 240, 1300, 500, .6, .5, 1.6)); b.add(.62, thump(150, 56, .1, 1.1)); return near_(b.x)
@snd(-12)
def foe_noyou(v): b = Buf(1.6); b.add(0, trumpet(.16, [(0, 247), (.16, 233)], [(0, O), (.16, U_)])); b.add(.24, trumpet(.6, [(0, 440), (.1, 523), (.6, 392)], [(0, I_), (.12, U_), (.6, U_)]) * 1.2); b.add(.26, whoosh(.6, 400, 2300, 900, .7, .3, 1.5)); b.add(.26, modal(622, HULLBELL, .6)); return reef_(b.x)
@snd(-12.5, 2)
def foe_smallbolt(v): b = Buf(1.2); b.add(0, crack(1.0)); b.add(.0, slide(.24, (1760, 2093)[v], 392, (1, .5, .4, .3), .4, .5, .004)); b.add(.04, thunder(1.0, .7, 44, 400)); return near_(b.x)
@snd(-15)
def foe_rainin(v): b = Buf(1.6); b.add(0, bp(noise(1.4), 1100, 7800) * swell(1.4, .3) * 1.3); b.add(0, drops(1.4, 60, lambda u: np.sin(np.pi * np.clip(u, 0, 1)), 1.1)); b.add(0, cloudv(.3, [(0, 392), (.3, 330)], [(0, U_), (.3, HM)], .3) * .5); return near_(b.x, .18, .8)
@snd(-10.5)
def foe_bigthunder(v): return storm_boom(v)
@snd(-12)
def foe_lowrow(v): return row_sings(0) * .9
@snd(-12)
def foe_middlerow(v): b = Buf(2.0); b.add(0, choir_(1.3, 262, .97, A, O, .015, .8, .12)); b.add(0, whoosh(.8, 500, 1700, 600, .8, .2, 1.4)); return hall_(b.x)
@snd(-12.5)
def foe_highrow(v): b = Buf(1.8); b.add(0, choir_(1.0, 440, .97, I_, A, .01, .6, .12)); b.add(0, whoosh(.5, 900, 3000, 1200, .6, .3, 1.2)); b.add(0, modal(1760, GLASSY, .4)); return hall_(b.x)
@snd(-13)
def foe_round13(v): b = Buf(1.4); b.add(0, choir_(.6, 220, 1.12, O, A, .02, .4) * .8); b.add(.05, thump(150, 56, .1, 1.3)); b.add(.05, bp(noise(.4), 400, 3600) * dec(.4, .08) * 1.5); return hall_(b.x, .2, 1.2)
@snd(-11)
def foe_swell13(v): return swell_pushed(v)
@snd(-11)
def foe_halfbreath(v): b = Buf(3.0); b.add(0, note_breath(0)[:N(.8)] * .9); b.add(.8, choir_(1.4, 247, .97, A, A, .01, .8, .14) * 1.3); b.add(.8, whoosh(1.0, 500, 1800, 400, .8, .2, 1.8)); b.add(.8, thump(100, 40, .2, 1.4)); return hall_(b.x)
# =============================================================== voices
def voice(nm, call_, hurt, end, db=-20): S13['v_' + nm] = ('ch13', 2, db, call_); S13['v_%s_hurt' % nm] = ('ch13', 2, db, hurt); S13['v_%s_end' % nm] = ('ch13', 1, db, end)
voice('sayagain', lambda v: on(near_(cat(trumpet(.11, [(0, 294 + 14 * v), (.11, 330)], [(0, HM), (.11, A)]), .03, trumpet(.22, [(0, 392 + 14 * v), (.22, 523 + 20 * v)], [(0, A), (.22, O)])))), lambda v: on(near_(trumpet(.24, [(0, 523 + 24 * v), (.24, 247)], [(0, A), (.24, U_)]))), lambda v: on(reef_(cat(trumpet(.2, [(0, 392), (.2, 370)], [(0, O), (.2, A)]), .05, trumpet(.6, [(0, 330), (.6, 131)], [(0, O), (.6, HM)], .35)))))
voice('sureglass', lambda v: on(near_(cat(modal(988 * (1 + .06 * v), GLASSY, .7)[:N(.18)], .02, modal(1319 * (1 + .06 * v), GLASSY, .7)[:N(.4)]))), lambda v: on(near_(modal(1568 * (1 + .05 * v), GLASSY, .8)[:N(.4)] * (1 + .5 * np.sin(2 * np.pi * 18 * T(.4))))), lambda v: on(near_(cat(modal(1319, GLASSY, .7)[:N(.2)], .02, modal(988, GLASSY, .7)[:N(.24)], .02, crunch(.4, .1, 2400, 12000, 5, .9) + modal(740, GLASSY, .5)[:N(.4)]))))
def quarrel(L): return cat(*[x for i, (d, f0, f1, V) in enumerate(L) for x in (trumpet(d, [(0, f0), (d, f1)], [(0, V), (d, HM)]), .03)])
voice('lastword', lambda v: on(near_(quarrel(((.12, 330 + 14 * v, 392, A), (.14, 220, 208, O), (.2, 440 + 14 * v, 330, A))))), lambda v: on(near_(quarrel(((.14, 494 + 20 * v, 330, A), (.16, 277, 196, U_))))), lambda v: on(reef_(cat(quarrel(((.16, 330, 349, A), (.16, 247, 233, O))), .24, trumpet(.3, [(0, 294), (.3, 247)], [(0, O), (.3, U_)], .3), .16, trumpet(.7, [(0, 220), (.7, 147)], [(0, O), (.7, HM)], .4) * .7))), -19)
voice('old_tuesday', lambda v: on(near_(cat(cloudv(.16, [(0, 262 + 12 * v), (.16, 330)], [(0, HM), (.16, U_)]), .03, cloudv(.34, [(0, 440 + 16 * v), (.34, 294)], [(0, A), (.34, O)])))), lambda v: on(near_(cloudv(.32, [(0, 587 + 24 * v), (.32, 330)], [(0, I_), (.32, A)]))), lambda v: on(near_(cat(cloudv(.4, [(0, 440), (.4, 349)], [(0, A), (.4, U_)]), .05, cloudv(.9, [(0, 330), (.4, 294), (.9, 247)], [(0, U_), (.9, HM)], .2) * .7, .02, drops(.6, 20, lambda u: 1 - u, .5)), .2, 1.0)), -19)
voice('held_note', lambda v: on(hall_(choir_(1.1, (220, 233)[v], 1.0, A, O, .1, .7))), lambda v: on(hall_(choir_(.5, (330, 311)[v], .84, A, U_, .01, .3))), lambda v: on(hall_(cat(choir_(1.4, 220, .94, A, HM, .02, 1.0), breath(1.4, 0, 1.0)))), -17)
# =============================================================== back from chapters 11 and 12
def back(src, *names):
    for n in names: S13[n] = ('ch13',) + src[n][1:]
ELEVEN = [n for n in ('foe_wrap11', 'foe_flapface', 'foe_squelch', 'foe_cry11', 'foe_beam11', 'foe_oarpoke', 'foe_tortoise', 'puddle_new', 'puff', 'lantern_on', 'lantern_off', 'hull_flips', 'hull_up') + tuple('v_%s%s' % (n, s) for n in ('luffling', 'sternlamp', 'dampling', 'keelover') for s in ('', '_hurt', '_end')) if n not in c11.S11 or back(c11.S11, n)]
TWELVE = [n for n in ('foe_mindbelow', 'foe_longkick', 'foe_afterme', 'foe_sharpturn', 'foe_swinground', 'foe_boomdown', 'ram_friends', 'ram_stops', 'ram_happy', 'boom_friend', 'boom_lies') + tuple('v_%s%s' % (n, s) for n in ('headlong', 'mind_your_head') for s in ('', '_hurt', '_end')) if n not in c12.S12 or back(c12.S12, n)]
import sounds_ch6 as c6; back(c6.S6, 'mat_glass')
S2 = S13
HARD2 = tuple(n for n in S13 if n.startswith('foe_')) + ('echo_sounds', 'bolt_strikes', 'storm_boom', 'swell_pushed', 'row_sings', 'row_breaks', 'stone_opens')
