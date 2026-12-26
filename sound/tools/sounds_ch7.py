"""Sounds of chapter 7 "Undelivered" (file ch7). Same format as sounds_ch6.py: S7[name] = (file, variants, loudness dB, function(variant)). build_ch7.py calculates them.
The paper wood has its own set: hollow rolls of bark, soft wings, a small bite, sheets that fold, an iron letter flap, a lamp that hums. Good news are open fifths and thirds of E minor (E G B D), bad news is always F5 E5.
The big moth and the stag have voices of paper: much breath, a second voice a fifth below. Nobody here speaks with words."""
import sounds_ch2 as c2, sounds_ch34 as c3, sounds_ch5 as c5, sounds_ch6 as c6
from sounds_ch6 import *
from sounds_ch6 import rustle, sheet, stamp, dingd, steps, boxy, DESK, many, kid, girl
from sounds_ch5 import seq, teeth, call, man, captain, lamp
from sounds_ch34 import cat, feet, grind, rockslide, rope_pull, hollow, pipe_, hill, ROCK, BRASS, HM, EE
from sounds_ch2 import noise_, duckin, fit, slide, air, flap, rolls, clear, hall, up, BIG, wingbeat
from sounds import whistle, P, dirt, iron, on, A, O, U_, E_, I_, gloop
from dsp import *
S7 = {}
def snd(db, n=1, name=None):
    def d(f): S7[name or f.__name__] = ('ch7', n, db, f); return f
    return d
LOG = [(1, 1, .06), (1.63, .7, .042), (2.7, .5, .026), (4.4, .3, .014), (7.1, .16, .007)]                      # a hollow tree of rolled paper
FLAP7 = [(.5, .3, .1), (1, 1, .12), (1.47, .7, .09), (2.3, .7, .07), (3.4, .5, .05), (5.1, .35, .034), (7.6, .2, .02)]      # the iron flap of a letter box
def wings(sec, r0, r1, f=1700, amp=1.0, env=None): env = env or (lambda u: np.sin(np.pi * u)); return flap(sec, r0, r1, f, amp, env) + .3 * flap(sec, r0, r1, f * 2.3, amp, env)
def bites(b, t, n, gap, f=1500, a=1.0):                  # very small teeth in paper
    for i in range(n): b.add(t + gap * i, click(1.6, f, 8200, .7 * a)); b.add(t + gap * i, crunch(.06, .012, f * .9, 6800, 5, .9 * a))
def shine(b, t, n, a=1.0, sec=1.1): b.add(t, tone(sec, n, (1, .25, .08), 4.2, .004, .02, sec * .6, .2 * a, .002)); b.add(t, note(n, BELL, .2 * a)); b.add(t, note(n, MALLET, .3 * a))
def good(b, t, ns, gap=.08, a=1.0):
    for i, n in enumerate(ns): b.add(t + gap * i, note(n, MALLET, .5 * a)); b.add(t + gap * i, note(n, BELL, .18 * a))
def bad(b, t, a=1.0): b.add(t, note('F5', PLUCK, .55 * a, .6)); b.add(t + .13, note('E5', PLUCK, .7 * a, .8)); b.add(t + .13, note('E4', PLUCK, .4 * a, .8))
def fold(b, t, a=1.0, f=1.0): b.add(t, click(2.5, 2000 * f, 10500, 1.0 * a)); b.add(t, crunch(.09, .016, 1500 * f, 7600, 5, .9 * a)); b.add(t, thump(300 * f, 150, .02, .5 * a, .008)); b.add(t + .008, sheet(.2, .7 * a, f))      # one crisp fold
def ironbox(b, t, f=230, a=1.0): b.add(t, click(4, 1200, 8000, 1.0 * a)); b.add(t, modal(f, FLAP7, .9 * a)); b.add(t, modal(f * .52, PLATE, .3 * a)); b.add(t, thump(250, 88, .05, 1.0 * a, .015, 2.3))
def whisper(sec, p, F, amp=1.0): x = throat(sec, p, F, .03, 1.1, 0, .3, slope=1.0) + .4 * throat(sec, [(t, f * .667) for t, f in p], F, .03, .7, 0, .3, slope=.9); return amp * (x + .22 * rustle(len(x) / SR, 2000, 9500, 23, .8)[:len(x)])
def hoofs(n, gap, a=1.0, f=640, env=lambda u: 1):        # hoofs of folded card: three beats, then the air
    L = []
    for i in range(n):
        for dt, k, r in ((0, .65, 1.12), (.33, .8, 1.0), (.62, 1.0, .82)):
            t = gap * (i + dt * .62); g = k * a * env(i / n); x = fit(modal(f * r * R(.97, 1.03), STAFF, .8 * g), N(.16)); c = click(2.6, 1400, 8500, .8 * g); x[:len(c)] += c; h = thump(230 * r, 96, .024, .9 * g, .01); x[:min(len(h), len(x))] += h[:len(x)]; L.append((t, x))
    return seq(*L)
# =============================================================== hits on the new material
@snd(-18, 3)
def mat_bark(v): b = Buf(.34); b.add(0, click(3, 1200, 8000, 1.0)); b.add(0, modal(300 + 34 * v, LOG, 1.1)); b.add(0, thump(270, 120, .025, .8, .009)); b.add(.004, crunch(.16, .024, 1000, 6200, 4, .9)); b.add(.02, sheet(.2, .5, .8)); return room(b.x, .12, .22, 5600)
# =============================================================== the wood: bark, words, parcels, wardens, the lamp of the big moth
@snd(-16.5, 2)
def bark_rolls(v): b = Buf(1.15); b.add(0, creak(.22, 60, 130, TIMBER, 1.0, .7)); b.add(0, sheet(.3, .7, .7)); b.add(.12, rolls(.98, 7.5, 190 + 14 * v, LOG, 1.3, lambda u: .35 + .65 * u)); b.add(.12, bp(noise(1.0), 260, 1500) * np.linspace(.1, 1, N(1.0)) ** 1.3 * 1.2); b.add(.12, rustle(1.0, 1200, 6200, 15, .7, .8)); return room(b.x, .2, .4, 4200)
@snd(-15.5)
def bark_back(v): b = Buf(1.15); b.add(0, click(6, 900, 7500, 1.3)); b.add(0, thump(260, 72, .07, 1.2, .02, 2.4)); b.add(0, modal(262, LOG, 1.3)); b.add(.05, rolls(.95, 15, 260, LOG, 1.1, lambda u: (1 - u) ** .8)); b.add(.05, slide(.4, 380, 760, (1, .3), .2, .5)); b.add(.0, whoosh(.5, 700, 1900, 600, .6, .2, 1.0)); good(b, .1, ('E5', 'B5'), .09, .8); return room(drive(b.x, 1.15), .2, .4, 5000)
@snd(-15)
def bark_sticks(v):                                      # the roll of bark hits a tree and stays in it
    b = Buf(1.5); b.add(0, click(7, 800, 7500, 1.4)); b.add(0, thump(250, 62, .1, 1.5, .024, 2.7)); b.add(0, modal(170, LOG, 1.5)); b.add(.001, crunch(.3, .04, 400, 3600, 6, 1.1)); b.add(.05, tone(.75, curve([(0, 300), (.75, 262)], .75, True) * (1 + .05 * np.sin(2 * np.pi * 17 * T(.75)) * np.exp(-T(.75) / .25)), (1, .5, .2, .1), 0, 0, .004, .6, .28))
    [b.add(.18 + .13 * i, sheet(.38, .7 - .08 * i, 1.0 + .05 * i)) for i in range(6)]; good(b, .16, ('G5', 'B5', 'E6'), .09, .8); return room(drive(b.x, 1.2), .24, .5, 5000)
@snd(-15)
def bowl(v): b = Buf(1.1); b.add(0, click(5, 900, 7000, 1.2)); b.add(0, thump(250, 76, .07, 1.2, .02, 2.4)); [b.add(t, modal(f, LOG, a)) or b.add(t, modal(f * 2.1, STAFF, .5 * a)) or b.add(t, click(3, 1200, 8000, .8 * a)) for t, f, a in ((0, 290, 1.2), (.05, 390, 1.0), (.09, 340, .9), (.15, 450, .8), (.24, 370, .6), (.36, 420, .4), (.5, 390, .25))]; good(b, .12, ('E5', 'G5', 'B5'), .07, .7); return room(drive(b.x, 1.2), .2, .4, 5600)
@snd(-17, 2)
def word_eaten(v): b = Buf(.95); b.add(0, wings(.4, 30, 40, 1900, .8)); bites(b, 0, 5, .08, 1500 + 200 * v); b.add(.1, slide(.5, 880, 330, (1, .25), .2, .5)); bad(b, .42, .8); return room(b.x, .16, .32, 6500)
@snd(-17)
def word_back(v): b = Buf(1.05); b.add(0, bp(noise(.42), 2600, 9000) * np.abs(np.sin(2 * np.pi * 9 * T(.42))) ** 1.5 * 1.3); b.add(0, sheet(.3, .6, 1.2)); good(b, .12, ('E5', 'G5', 'B5', 'E6'), .075); b.add(.3, tone(.6, 'B5', (1, .2), 5, .004, .05, .4, .14, .002)); return room(b.x, .24, .45, 7500)
@snd(-15.5, 2)
def parcel_opens(v): b = Buf(1.3); b.add(0, click(3, 1800, 9500, 1.1)); b.add(0, bp(noise(.3), 1300, 9000) * np.linspace(1, .1, N(.3)) * (1 + .8 * np.sin(2 * np.pi * 47 * T(.3))) * 1.5); b.add(.02, modal(520, PLUCK, .5, .01)); b.add(.16, click(5, 1500, 9000, 1.0)); b.add(.16, thump(290, 120, .035, .9)); b.add(.17, sheet(.35, .8, 1.1)); good(b, .2, ('G5', 'B5', 'D6', ('G6', 'E6')[v]), .075, 1.1); b.add(.3, grains(.8, 40, lambda u: 1 - u, 4200, 9500, .012, .18, 1)); return room(b.x, .26, .5, 7500)
@snd(-17)
def parcel_runs(v): b = Buf(1.35); b.add(0, click(3, 1500, 8500, .8)); b.add(0, sheet(.2, .7, 1.1)); b.add(0, throat(.2, [(0, 700), (.1, 920), (.2, 620)], [(0, EE), (.2, E_)], .03, .3, slope=1.0), .7); b.add(.14, feet(1.1, 17, lambda u: (1 - u) ** .8, 900, 1.2, STAFF)); b.add(.14, wings(1.0, 26, 34, 1500, .5, lambda u: 1 - u)); b.add(.2, slide(.8, 720, 1250, (1, .25), .14, .4)); bad(b, .12, .8); return room(b.x, .2, .4, 6000)
def owl(b, t, f0, f1, d=.26, a=1.0): b.add(t, tone(d, curve([(0, f0 * .94), (.05, f0), (d, f1)], d, True), (1, .12, .04), 0, 0, .03, .1, .5 * a)); b.add(t, bp(noise(d), f0 * 1.6, f0 * 4) * swell(d, .3) * .5 * a)
@snd(-17, 2)
def warden_calls(v):                                     # a lost warden answers: two soft calls between hollow hands, then the own small bell
    b = Buf(1.7); q = (1, 1.122)[v]; owl(b, 0, hz('G4') * q, hz('G4') * q * .985, .22); owl(b, .3, hz('B4') * q, hz('A4') * q, .4, 1.0); owl(b, .82, hz('D5') * q, hz('D5') * q * .99, .3, .55); b.add(.0, sheet(.4, .35, .8)); shine(b, .84, 'G5', .9, .8); shine(b, .98, 'B5', .8, .7); return room(b.x, .4, 1.0, 5200)
@snd(-15)
def gate_opens(v): b = Buf(2.2); b.add(0, click(6, 900, 7000, 1.1)); b.add(0, modal(330, IRON, .7)); b.add(0, thump(230, 80, .06, 1.1)); b.add(.16, creak(1.15, 14, 38, TIMBER, 1.5, .6)); b.add(.2, creak(1.05, 11, 26, RUST, .6, .5)); [b.add(.35 + .11 * i, modal(560 + 50 * (i % 4), FLAP7, .22)) or b.add(.35 + .11 * i, sheet(.25, .35)) for i in range(8)]; b.add(1.32, click(8, 700, 5200, 1.2)); b.add(1.32, thump(220, 56, .12, 1.5, .028, 2.7)); b.add(1.32, modal(140, LOG, 1.3)); [b.add(1.34 + .07 * i, note(n, BELL, .24)) or b.add(1.34 + .07 * i, note(n, MALLET, .3)) for i, n in enumerate(('E5', 'B5', 'E6'))]; return room(b.x, .3, .7, 4600)
@snd(-16)
def lamp_covered(v): b = Buf(1.6); b.add(0, wingbeat(0), .8); b.add(0, click(6, 500, 3600, .7)); b.add(.05, tone(1.2, curve([(0, hz('B4')), (.4, hz('A#4')), (1.2, hz('E4'))], 1.2, True), (1, .35, .15, .06), 4, .006, .02, .8, .4, .004)); b.add(.1, bp(noise(1.3), 200, 900) * np.linspace(1, 0, N(1.3)) ** 1.5 * 1.1); b.add(.36, thump(150, 58, .12, .7, .04, 2)); return room(b.x, .34, .9, 2600)
@snd(-16)
def lamp_free(v): b = Buf(1.6); b.add(0, crunch(.12, .02, 1700, 8000, 4, .7)); b.add(.02, whoosh(.55, 420, 1300, 900, .7, .3, 1.0)); [shine(b, .08 + .09 * i, n, 1.1, 1.2) for i, n in enumerate(('E4', 'B4', 'E5', 'G5'))]; b.add(.06, modal(1500, GLASS, .4)); return room(b.x, .34, .8, 6500)
@snd(-18.5, 3)
def letter_voice(v):                                     # paper that nearly speaks
    b = Buf(1.3); q = (1, 1.122, .944)[v]; F = ([(0, HM), (.12, A), (.3, E_)], [(0, U_), (.14, O), (.3, A)], [(0, E_), (.14, I_), (.3, U_)])[v]; b.add(0, whisper(.3, [(0, 330 * q), (.12, 392 * q), (.3, 349 * q)], F)); b.add(.34, whisper(.24, [(0, 392 * q), (.24, 440 * q)], [(0, HM), (.12, E_), (.24, A)]), .8); b.add(.62, whisper(.5, [(0, 370 * q), (.2, 330 * q), (.5, 247 * q)], [(0, O), (.25, U_), (.5, HM)]), .8); b.add(0, sheet(.5, .4)); return room(b.x, .34, .9, 6500)
@snd(-16)
def she_reads(v): b = Buf(2.3); b.add(0, bp(noise(.5), 900, 7500) * swell(.5, .35, 1.2, 1.5) * 1.5); b.add(.38, fit(sheet(.3, .7, .8), N(.3))); b.add(.4, thump(240, 130, .02, .4)); b.add(.5, whisper(1.5, [(0, 220), (.3, 247), (.7, 294), (1.1, 262), (1.5, 247)], [(0, HM), (.4, A), (.9, O), (1.5, HM)]), 1.1); b.add(.55, tone(1.6, 'E3', (1, .5, .2, .1), 4, .004, .3, .7, .16, .003)); shine(b, 1.25, 'B5', .35, .8); return room(b.x, .38, 1.1, 5000)
# =============================================================== Ilo and his lamp
@snd(-17.5, 2)
def lamp_cloth(v): b = Buf(.75); b.add(0, flap(.3, 28, 18, 900, 1.2, lambda u: 1 - u)); b.add(0, bp(noise(.3), 500, 4200) * swell(.3, .3) * 1.1); b.add(.16, modal(1240 + 80 * v, GLASS, .3)); b.add(.18, thump(230, 110, .03, .7)); b.add(.12, tone(.5, curve([(0, hz('B4')), (.5, hz('G4'))], .5, True), (1, .2), 0, 0, .01, .35, .2, .003)); return room(b.x, .18, .36, 4200)
@snd(-17.5)
def lamp_open(v): b = Buf(.95); b.add(0, click(3, 900, 5200, .5)); b.add(0, flap(.24, 22, 34, 1100, 1.0, lambda u: u)); b.add(.03, whoosh(.36, 500, 1500, 1000, .6, .5, .8)); shine(b, .14, 'G5', .9, .7); shine(b, .22, 'B5', .8, .7); b.add(.14, modal(1660, GLASS, .3)); return room(b.x, .24, .5, 6500)
@snd(-16)
def lamp7_out(v): b = Buf(1.3); b.add(0, bp(noise(.5), 600, 4200) * dec(.5, .13) * 1.5); b.add(0, click(4, 1200, 7000, .8)); b.add(0, modal(1100, GLASS, .5)); b.add(.03, tone(.8, curve([(0, hz('B4')), (.8, hz('E3'))], .8, True), (1, .4, .15), 5, .01, .01, .5, .36, .004)); bad(b, .12); b.add(.3, thump(170, 62, .1, .7, .03, 2)); return room(b.x, .32, .8, 3400)
@snd(-16)
def lamp7_on(v): b = Buf(1.5); b.add(0, bp(noise(.16), 2200, 9000) * np.linspace(.2, 1, N(.16)) * 1.4); b.add(.15, crunch(.12, .02, 1800, 8000, 4, .7)); b.add(.17, whoosh(.45, 400, 1100, 700, .7, .25, 1.1)); [shine(b, .22 + .08 * i, n, 1.0, 1.0) for i, n in enumerate(('E5', 'G5', 'B5'))]; return room(b.x, .3, .7, 6500)
@snd(-19, 3)
def light_bite(v): b = Buf(.55); bites(b, 0, 2, .09, 1900 + 220 * v, 1.0); b.add(0, wings(.4, 34, 28, 2100, .6)); b.add(.02, grains(.3, 90, lambda u: 1 - u, 3200, 9500, .004, .4, 1)); b.add(.03, slide(.3, 1250 - 90 * v, 780, (1, .2), .12, .5)); return room(b.x, .16, .32, 7500)
@snd(-15)
def ilo_home(v): b = Buf(2.2); [steps(b, .0, 3, .15, 380, .5)]; b.add(.42, throat(.5, [(0, 196), (.12, 220), (.5, 165)], [(0, HM), (.15, A), (.5, O)], .03, .5, slope=.85), .5); [b.add(.4 + .02 * i, tone(1.6, n, (1, .35, .14, .05), 4.6, .004, .06, .9, a, .002)) for i, (n, a) in enumerate((('G3', .22), ('D4', .2), ('G4', .18), ('B4', .16)))]; good(b, .44, ('G5', 'A5', 'D6', 'B5'), .15, 1.1); return room(b.x, .34, .9, 6500)
# =============================================================== Old Highpost, the hungry box
@snd(-15)
def box_swallows(v): b = Buf(1.3); ironbox(b, 0, 260, .9); b.add(.04, creak(.18, 40, 90, RUST, .8, .5)); b.add(.12, slide(.36, 900, 190, (1, .5, .2), .45, .6)); b.add(.12, whoosh(.36, 2600, 1100, 300, .6, .4, 1.4)); b.add(.42, gloop(.22, 4, 1.1, 120, 300)); ironbox(b, .5, 196, 1.3); b.add(.52, modal(98, PLATE, .6)); b.add(.72, throat(.4, [(0, 98), (.4, 73)], [(0, HM), (.4, HM)], .05, .3, 14, .5, slope=.7), .7); bad(b, .74, .6); return room(iron(b.x, .25), .24, .5, 3800)
@snd(-15)
def box_spits(v): b = Buf(1.1); b.add(0, click(3, 1200, 7000, .6)); b.add(0, modal(300, FLAP7, .3)); b.add(0, throat(.16, [(0, 90), (.16, 150)], [(0, HM), (.16, O)], .05, .4, 16, .4, slope=.7), .7); ironbox(b, .14, 280, 1.1); b.add(.15, click(9, 700, 6000, 1.1)); b.add(.15, thump(330, 90, .06, 1.3, .03, 2.4)); b.add(.16, slide(.34, 240, 980, (1, .4, .15), .4, .6)); b.add(.16, whoosh(.45, 500, 2100, 1300, .6, .25, 1.3)); good(b, .26, ('E5', 'B5', 'E6'), .08); return room(iron(b.x, .2), .22, .45, 5200)
@snd(-14, 2)
def box_lands(v): b = Buf(1.35); b.add(0, click(8, 800, 7500, 1.4)); b.add(0, thump(240, 46, .16, 1.7, .032, 2.9)); b.add(0, modal(118 + 6 * v, PLATE, 1.0)); b.add(0, modal(236 + 9 * v, FLAP7, 1.0)); b.add(.001, crunch(.35, .05, 260, 2500, 6, 1.0)); [b.add(.12 + .1 * i, modal(520 + 40 * i, FLAP7, .35 - .08 * i)) for i in range(3)]; return room(drive(b.x, 1.3), .24, .55, 3800)
@snd(-19.5, 3)
def letter_falls(v): b = Buf(.95); [b.add(.15 * i, bp(noise(.28), 1500 - 90 * i + 120 * v, 7500) * swell(.28, .4, 1.4, 1.5) * (1.0 - .13 * i)) for i in range(5)]; b.add(0, flap(.8, 9, 5, 1400, .6, lambda u: 1 - .5 * u)); b.add(.76, click(1.6, 2000, 9000, .5)); b.add(.76, thump(260, 160, .014, .4)); return room(b.x, .2, .4, 7000)
@snd(-17, 3)
def letter_taken(v): b = Buf(.7); b.add(0, sheet(.26, 1.0, 1.2)); b.add(.02, click(1.8, 2600, 10500, .5)); good(b, .05, (('E5', 'B5'), ('G5', 'D6'), ('B5', 'E6'))[v], .075); return room(b.x, .18, .34, 7500)
@snd(-17.5, 2)
def letter_eaten(v): b = Buf(.95); bites(b, 0, 5, .075, 1350 + 150 * v, 1.1); b.add(0, sheet(.35, .7, .9)); b.add(.38, gloop(.14, 2, .7, 180, 380)); b.add(.42, throat(.26, [(0, 180), (.26, 262)], [(0, HM), (.26, U_)], .05, .5, 20, .4, slope=.8), .5); bad(b, .4, .6); return room(b.x, .16, .32, 5200)
# =============================================================== the folded bridge
@snd(-17, 3)
def crank_turns(v): b = Buf(.8); [b.add(.085 * i, click(2.4, 1500, 9000, .9)) or b.add(.085 * i, modal(640 + 24 * ((i + v) % 3), IRON, .4)) or b.add(.085 * i, thump(260, 130, .016, .5)) for i in range(7)]; b.add(0, creak(.62, 36, 50, RUST, .7, .5)); b.add(.0, rope_pull(.6, 24, 34, .5)); return room(b.x, .18, .36, 5200)
@snd(-15, 3)
def bridge_part(v): b = Buf(1.3); [fold(b, .07 * i, .7 + .1 * i, .9 - .05 * i) for i in range(4)]; b.add(.1, whoosh(.5, 400, 1300, 500, .7, .5, 1.6)); b.add(.42, click(7, 800, 6500, 1.2)); b.add(.42, thump(240, 64, .1, 1.4, .026, 2.6)); b.add(.42, modal(196 + 14 * v, LOG, 1.3)); b.add(.44, sheet(.5, .9, .7)); good(b, .46, (('E5', 'G5'), ('G5', 'B5'), ('B5', 'E6'))[v], .09, 1.0); return room(drive(b.x, 1.15), .24, .5, 5000)
@snd(-16.5)
def bridge_back(v): b = Buf(1.15); b.add(0, creak(.3, 90, 40, RUST, .9, .3)); b.add(.05, slide(.55, 620, 260, (1, .35, .1), .26, .5)); [fold(b, .1 + .11 * i, .9 - .12 * i, .75) for i in range(4)]; b.add(.5, thump(230, 86, .05, 1.0)); b.add(.5, modal(180, LOG, .9)); bad(b, .5, .7); return room(b.x, .22, .45, 4600)
@snd(-14)
def bridge_open(v): b = Buf(2.3); [fold(b, .05 * i, .8, .8) for i in range(5)]; b.add(0, whoosh(.6, 300, 1500, 500, .7, .4, 1.8)); b.add(.3, click(9, 700, 6500, 1.4)); b.add(.3, thump(240, 48, .17, 1.7, .032, 2.9)); b.add(.3, modal(130, LOG, 1.5)); b.add(.32, sheet(.8, 1.0, .6)); [b.add(.34 + .02 * i, tone(1.7, n, (1, .4, .2, .08), 4.6, .004, .04, 1.0, a, .002)) for i, (n, a) in enumerate((('E3', .22), ('B3', .2), ('G4', .18), ('B4', .16)))]; good(b, .4, ('E5', 'G5', 'B5', 'E6'), .1, 1.1); return room(drive(b.x, 1.1), .3, .8, 5600)
# =============================================================== the hill: wind and the stag of paper
@snd(-16)
def wind_warn(v): d = 1.7; b = Buf(d); b.add(0, click(4, 600, 3600, .4)); b.add(0, air(d, [(0, 420, .5), (.7, 900, 1.2), (d, 1500, 1.7)], .55, 1.4, .8)); b.add(.1, whistle(1.5, .6, [(0, 620), (.6, 940), (1.1, 830), (1.5, 1240)])); b.add(.2, flap(1.4, 10, 24, 1300, .6, lambda u: u)); b.add(.3, note('E5', MALLET, .35)); b.add(.55, note('E5', MALLET, .45)); b.add(.8, note('E5', MALLET, .55)); return room(b.x, .28, .7, 4800)
@snd(-14.5)
def wind_turns(v): d = 2.0; b = Buf(d); b.add(0, click(7, 500, 4200, .8)); b.add(0, thump(170, 56, .14, 1.0, .04, 2.2)); b.add(0, air(d, [(0, 900, 1.8), (.3, 1900, 2.6), (.9, 1100, 1.8), (d, 380, 0)], .6, 1.9, .9)); b.add(0, whistle(1.7, .8, [(0, 1300), (.4, 760), (1.0, 1040), (1.7, 520)])); b.add(0, flap(1.5, 30, 12, 1300, 1.1, lambda u: 1 - u)); [b.add(.08 + .16 * i, sheet(.32, .8 - .09 * i)) for i in range(7)]; return room(b.x, .28, .7, 4800)
@snd(-15, 2)
def stag_gallop(v): b = Buf(1.75); b.add(0, hoofs(5, .3, 1.0, 600 + 30 * v, lambda u: .55 + .45 * u)); b.add(0, bp(noise(1.6), 1100, 6500) * (.35 + .65 * np.linspace(0, 1, N(1.6))) * (.55 + .45 * np.sin(2 * np.pi * 3.33 * T(1.6))) * .9); b.add(0, flap(1.6, 18, 26, 1200, .7, lambda u: .4 + .6 * u)); return room(b.x, .24, .5, 5200)
@snd(-15.5)
def stag_edge(v): b = Buf(1.3); b.add(0, bp(noise(.55), 700, 5200) * np.linspace(1, 0, N(.55)) ** .7 * (1 + .6 * np.sin(2 * np.pi * 37 * T(.55))) * 1.5); b.add(0, click(5, 900, 6500, 1.0)); b.add(.0, hoofs(2, .16, .8, 520)); b.add(.4, thump(220, 70, .08, 1.1, .024, 2.3)); b.add(.42, dirt(.5, 260, 1700, .1, .9)); bad(b, .42, 1.0); return room(b.x, .26, .6, 4200)
@snd(-15)
def stag_folds(v): b = Buf(1.75); [fold(b, t, a, f) for t, a, f in ((0, 1.2, .7), (.16, 1.1, .85), (.3, 1.1, 1.0), (.42, 1.0, 1.15), (.52, .9, 1.3), (.6, .8, 1.45))]; b.add(0, thump(240, 80, .06, 1.0)); b.add(.6, whoosh(.5, 900, 2600, 1200, .5, .3, 1.2)); [b.add(.7 + .08 * i, note(n, PLUCK, .5, .7)) or b.add(.7 + .08 * i, modal(hz(n) * .5, STAFF, .4)) or b.add(.7 + .08 * i, click(3, 1500, 8000, .6)) for i, n in enumerate(('E5', 'F5', 'B5', 'C6'))]; return room(b.x, .3, .7, 5600)
@snd(-15)
def stag_joins(v): b = Buf(1.6); [b.add(.09 * i, whoosh(.34, 2400 - 300 * i, 1300, 500, .5, .7, 1.0)) for i in range(4)]; b.add(.5, click(8, 900, 8000, 1.4)); b.add(.5, thump(250, 52, .14, 1.5, .03, 2.8)); fold(b, .5, 1.3, .6); b.add(.52, flap(.7, 26, 9, 900, 1.0, lambda u: 1 - u)); b.add(.52, tone(1.0, 'E2', (1, .9, .7, .4, .2), 3, .004, .02, .7, .3, .004)); return room(drive(b.x, 1.15), .3, .7, 4200)
@snd(-17)
def stags_change(v): b = Buf(1.2); [b.add(.17 * i, whoosh(.3, 700 + 500 * (i % 2), 2100, 900, .45, .5, 1.1)) or b.add(.17 * i + .06, fit(hoofs(1, .16, .7, 640 + 60 * i), N(.2))) or b.add(.17 * i, flap(.24, 30, 20, 1400, .6)) for i in range(4)]; b.add(.72, note('B5', PLUCK, .4)); b.add(.82, note('A#5', PLUCK, .4)); return room(b.x, .24, .5, 6000)
@snd(-13.5)
def stag_opens(v):                                       # the sheet opens to its full size, bigger than the hill
    d = 2.6; b = Buf(d); [fold(b, t, a, f) for t, a, f in ((0, 1.0, 1.0), (.22, 1.1, .85), (.46, 1.25, .7), (.74, 1.4, .58))]; b.add(0, air(d, [(0, 300, .4), (.8, 900, 1.8), (1.3, 700, 1.4), (d, 260, 0)], .7, 1.7, .9)); b.add(.74, thump(200, 44, .26, 1.7, .04, 2.8)); b.add(.74, click(9, 600, 6000, 1.3)); b.add(.76, flap(1.5, 14, 6, 600, 1.4, lambda u: 1 - u)); [b.add(.5 + .03 * i, tone(1.9, n, (1, .8, .5, .3, .15), 4, .006, .3, .9, a, .005)) for i, (n, a) in enumerate((('E2', .3), ('B2', .24), ('F3', .16)))]; return room(drive(b.x, 1.15), .34, 1.1, 3600)
@snd(-15)
def stag_stops(v): b = Buf(1.5); b.add(0, click(7, 900, 8000, 1.3)); b.add(0, thump(260, 62, .1, 1.4, .024, 2.6)); b.add(.0, crunch(.5, .09, 900, 6000, 6, 1.4)); [fold(b, .08 + .07 * i, .8 - .12 * i, .9) for i in range(4)]; b.add(.05, throat(.5, [(0, 392), (.1, 440), (.5, 247)], [(0, E_), (.5, O)], .04, 1.0, slope=.9), .5); good(b, .1, ('E5', 'B5', 'E6'), .09, 1.1); return room(drive(b.x, 1.15), .26, .6, 5600)
# =============================================================== story
@snd(-19, 2)
def tam_hums(v):                                         # Tam hums the first line of an old tune, the one for ships that come home
    b = Buf(3.0); L = ((0, 'G4', .42), (.46, 'A4', .42), (.92, 'D5', .8), (1.76, 'C5', .95)) if not v else ((0, 'C5', .42), (.46, 'B4', .42), (.92, 'A4', .8), (1.76, 'G4', 1.0))
    for t, n, d in L: f = hz(n); b.add(t, throat(d, [(0, f * .97), (.07, f), (d, f * .995)], [(0, HM), (d, HM)], .012, .22, 0, .3, slope=1.15, env=[(0, 0), (.06, 1), (d * .7, .8), (d, 0)]))
    return room(b.x, .34, .9, 5200)
@snd(-19)
def letters_rustle(v): d = 2.4; b = Buf(d); b.add(0, air(d, [(0, 700, .3), (.8, 1300, 1.0), (1.6, 900, .7), (d, 600, 0)], .5, .8, .5)); [b.add(R(0, 1.8), sheet(.4, R(.3, .8), R(.8, 1.3))) for _ in range(16)]; b.add(0, grains(d - .1, 26, lambda u: np.sin(np.pi * u), 1500, 8000, .004, .7)); return room(b.x, .34, .9, 6000)
@snd(-17)
def box_clunk(v): b = Buf(.9); b.add(0, click(2, 1500, 8000, .4)); b.add(0, creak(.12, 40, 80, RUST, .6, .5)); ironbox(b, .1, 250, 1.0); b.add(.2, modal(480, FLAP7, .4)); b.add(.22, click(3, 1200, 7000, .5)); b.add(.24, thump(200, 90, .04, .6)); return room(iron(b.x, .2), .26, .55, 4200)
@snd(-17)
def seal_breaks(v): b = Buf(1.2); b.add(0, click(3, 1500, 9500, 1.2)); b.add(0, crunch(.1, .016, 1200, 7000, 5, 1.1)); b.add(0, modal(900, SHELL, .8)); b.add(.0, thump(290, 150, .02, .7)); b.add(.14, bp(noise(.5), 1100, 8000) * swell(.5, .4, 1.2, 1.4) * 1.2); b.add(.5, sheet(.4, .7)); return room(b.x, .2, .4, 7000)
@snd(-20)
def pen(v):
    b = Buf(1.7); t = 0
    for k in (.16, .1, .2, .12, .24, .1, .17): b.add(t, bp(noise(k), 2400, 8800) * swell(k, .4, .8, .9) * (1 + .5 * np.sin(2 * np.pi * R(26, 40) * T(k))) * 1.3); b.add(t, click(1.2, 2500, 9000, .3)); t += k + R(.03, .07)
    b.add(1.5, click(2, 1800, 8000, .6)); b.add(1.5, thump(300, 170, .014, .4)); return room(b.x, .16, .3, 7500)
# =============================================================== attacks of the enemies
@snd(-13.5, 2)
def foe_rollout(v): b = Buf(1.2); b.add(0, click(7, 900, 8000, 1.4)); b.add(0, thump(250, 56, .13, 1.6, .028, 2.8)); b.add(0, modal(180 + 10 * v, LOG, 1.5)); b.add(.03, rolls(.9, 13, 170, LOG, 1.2, lambda u: 1 - u)); b.add(.001, crunch(.35, .05, 320, 3000, 6, 1.1)); b.add(.05, sheet(.4, .8, .7)); return room(drive(b.x, 1.35), .2, .4, 4400)
@snd(-15, 2)
def foe_flatslap(v): b = Buf(.65); b.add(0, click(4, 1300, 9500, 1.5)); b.add(0, bp(noise(.2), 700, 5200) * dec(.2, .03) * 2.4); b.add(0, thump(290, 92, .05, 1.2, .014, 2.4)); b.add(0, modal(330 + 30 * v, LOG, .9)); b.add(.03, sheet(.26, .8, .8)); return room(drive(b.x, 1.25), .16, .3, 5600)
@snd(-15.5, 3)
def foe_eatword(v): b = Buf(.55); b.add(0, click(2.5, 1800, 10500, 1.4)); b.add(0, crunch(.12, .02, 1300 + 120 * v, 7000, 6, 1.3)); b.add(0, thump(300, 130, .03, .9, .01)); bites(b, .07, 2, .06, 1700, .8); b.add(0, wings(.4, 34, 24, 1900, .6, lambda u: 1 - u)); return room(b.x, .14, .28, 7000)
@snd(-15.5, 2)
def foe_wingdust(v): b = Buf(.9); b.add(0, click(3, 1200, 7500, .9)); b.add(0, whoosh(.45, 900, 2400, 1300, .6, .2, 1.7)); b.add(0, wings(.6, 26, 14, 1300, 1.3, lambda u: 1 - u)); b.add(.03, grains(.7, 150, lambda u: 1 - u, 3400, 10500, .004, .8, 1)); b.add(0, thump(250, 100, .04, .8)); b.add(.05, slide(.4, 1300 + 80 * v, 700, (1, .2), .1, .4)); return room(b.x, .2, .4, 7500)
@snd(-14.5, 3)
def foe_delivery(v): b = Buf(.75); b.add(0, click(5, 1100, 8500, 1.4)); b.add(0, thump(270, 76, .07, 1.4, .018, 2.6)); b.add(0, modal(270 + 26 * v, LOG, 1.2)); b.add(0, modal(540 + 40 * v, WOOD, .6)); b.add(.02, crunch(.18, .03, 700, 5000, 5, .9)); b.add(.04, sheet(.25, .7)); b.add(.06, note(('D5', 'E5', 'B4')[v], PLUCK, .3, .5)); return room(drive(b.x, 1.3), .16, .3, 5200)
@snd(-14, 2)
def foe_dearyou(v):                                      # a line of handwriting made of light
    b = Buf(1.0); b.add(0, click(3, 1800, 11000, 1.3)); b.add(0, bp(noise(.34), 2400, 11000) * np.linspace(1, .1, N(.34)) * (1 + .7 * np.sin(2 * np.pi * 34 * T(.34))) * 1.5); b.add(0, thump(270, 74, .08, 1.3, .02, 2.5)); [b.add(.0 + .03 * i, tone(.7, n, (1, .5, .3, .15), 6, .006, .004, .5, .22, .004)) for i, n in enumerate(('E4', 'B4', ('G5', 'F5')[v]))]; b.add(.05, grains(.5, 90, lambda u: 1 - u, 3600, 10000, .008, .4, 1)); return room(drive(b.x, 1.2), .26, .5, 6500)
@snd(-13.5)
def foe_embrace(v): b = Buf(1.3); b.add(0, click(7, 700, 6000, 1.1)); b.add(0, wingbeat(1), 1.0); b.add(0, thump(230, 54, .14, 1.5, .032, 2.7)); b.add(0, bp(noise(.5), 400, 3000) * dec(.5, .08) * 2.0); b.add(.04, wings(.8, 20, 9, 900, 1.2, lambda u: 1 - u)); b.add(.06, whisper(.8, [(0, 196), (.3, 220), (.8, 147)], [(0, A), (.4, O), (.8, HM)]), .5); return room(drive(b.x, 1.25), .24, .55, 3600)
@snd(-12.5)
def foe_myheart(v): b = Buf(1.7); [b.add(t, click(8, 800, 7000, 1.4 * a)) or b.add(t, thump(230, 44, .19, 1.8 * a, .036, 3.0)) or b.add(t, bp(noise(.4), 300, 2400) * dec(.4, .07) * 1.8 * a) for t, a in ((0, .75), (.17, 1.0))]; b.add(.18, wings(1.1, 18, 7, 800, 1.3, lambda u: 1 - u)); b.add(.2, dirt(.7, 220, 1700, .14, 1.0)); b.add(.18, tone(1.0, 'E2', (1, .9, .6, .3), 3, .004, .01, .8, .3, .004)); return room(drive(b.x, 1.35), .26, .7, 3200)
@snd(-13.5)
def foe_ps(v): b = Buf(1.0); b.add(0, click(4, 1500, 10500, 1.5)); b.add(0, whoosh(.3, 3200, 1700, 600, .5, .08, 1.9, .4)); b.add(0, thump(280, 70, .08, 1.4, .018, 2.7)); b.add(0, bp(noise(.22), 1400, 9000) * dec(.22, .04) * 2.0); b.add(0, wings(.5, 30, 14, 1100, 1.1, lambda u: 1 - u)); b.add(.05, note('E6', BELL, .3)); b.add(.12, note('B5', BELL, .28)); return room(drive(b.x, 1.3), .2, .4, 6000)
@snd(-14, 2)
def foe_collection(v): b = Buf(.95); ironbox(b, 0, 270 + 18 * v, 1.5); b.add(0, click(7, 1200, 9500, 1.5)); b.add(0, thump(260, 60, .1, 1.5, .024, 2.8)); b.add(.05, modal(640, FLAP7, .6)); b.add(.0, crunch(.2, .03, 500, 4000, 6, 1.0)); b.add(.1, chain(.4, 18, lambda u: 1 - u, .6, 700)); return room(drive(iron(b.x, .2), 1.3), .2, .4, 4800)
@snd(-13)
def foe_rootstep(v): b = Buf(1.3); b.add(0, click(8, 700, 6500, 1.4)); b.add(0, thump(230, 46, .17, 1.7, .034, 3.0)); b.add(0, modal(132, LOG, 1.4)); [b.add(.03 + .05 * i, creak(.18, 90, 60, TIMBER, 1.2 - .15 * i, .3)) for i in range(5)]; b.add(.001, crunch(.5, .08, 240, 2400, 6, 1.3)); b.add(.05, dirt(.6, 220, 1600, .12, 1.0)); return room(drive(b.x, 1.4), .22, .48, 3400)
@snd(-13.5, 2)
def foe_returnpost(v): b = Buf(1.3); [b.add(t, click(5, 1200, 9000, 1.3 * a)) or b.add(t, thump(260, 66, .09, 1.4 * a, .022, 2.7)) or b.add(t, bp(noise(.2), 700, 5500) * dec(.2, .035) * 1.8 * a) or b.add(t, sheet(.3, .9 * a, .9)) or b.add(t, modal(f, LOG, .7 * a)) for t, a, f in ((0, 1, 300), (.13, .8, 350), (.24, .9, 280), (.38, .55, 390))]; b.add(.02, tone(.6, ('E4', 'F4')[v], (1, .6, .3), 7, .008, .004, .4, .22, .004)); return room(drive(b.x, 1.3), .22, .45, 4800)
@snd(-12.5)
def foe_boxswing(v): b = Buf(1.6); b.add(0, click(9, 900, 9000, 1.6)); b.add(0, thump(250, 42, .2, 1.8, .036, 3.0)); b.add(0, modal(104, PLATE, 1.4)); b.add(0, modal(208, FLAP7, 1.2)); b.add(0, modal(331, IRON, .8)); b.add(.0, chain(.9, 22, lambda u: 1 - u, 1.0, 560)); b.add(.001, crunch(.5, .07, 260, 2800, 6, 1.2)); [b.add(.14 + .12 * i, modal(430 + 60 * i, FLAP7, .5 - .13 * i)) for i in range(3)]; return room(drive(b.x, 1.4), .26, .7, 3800)
@snd(-13)
def foe_dear(v): b = Buf(1.4); b.add(0, click(7, 1000, 8500, 1.5)); b.add(0, thump(250, 54, .13, 1.6, .028, 2.8)); b.add(0, hoofs(3, .24, 1.2, 560, lambda u: 1 - .6 * u)); b.add(0, whoosh(.7, 1300, 2600, 700, .55, .12, 1.8, .5)); b.add(.0, crunch(.4, .06, 700, 5200, 6, 1.2)); b.add(.05, flap(.8, 32, 12, 1200, 1.0, lambda u: 1 - u)); return room(drive(b.x, 1.3), .22, .45, 5000)
@snd(-13.5, 2)
def foe_crease(v): b = Buf(.85); b.add(0, click(2.5, 2400, 13500, 1.8)); b.add(0, bp(noise(.24), 2200, 12000) * dec(.24, .05) * 2.3); b.add(0, modal(1350 + 110 * v, BLADE, .8)); b.add(0, thump(280, 72, .08, 1.3, .018, 2.6)); fold(b, .05, 1.1, .9); fold(b, .13, .8, 1.1); b.add(.0, slide(.24, 1500, 520, (1, .3), .2, .4)); return room(drive(b.x, 1.25), .18, .36, 7500)
@snd(-14, 2)
def foe_paperrain(v): b = Buf(1.3); [b.add(t, click(4, 1300, 9500, 1.2 * a)) or b.add(t, thump(270, 84, .06, 1.2 * a, .018, 2.4)) or b.add(t, bp(noise(.16), 1100, 8000) * dec(.16, .03) * 1.7 * a) or b.add(t, sheet(.26, .8 * a, 1.1)) for t, a in ((0, 1), (.08, .7), (.15, .85), (.24, .7), (.33, .6), (.43, .5), (.55, .35))]; b.add(0, whoosh(.6, 2800, 1500, 600, .6, .1, 1.1)); return room(drive(b.x, 1.2), .2, .4, 6000)
@snd(-13.5, 2)
def foe_everyaddress(v): b = Buf(1.05); [stamp(b, t, 1.2 * a, i % 3) or b.add(t, click(4, 1200, 9000, a)) for i, (t, a) in enumerate(((0, 1), (.07, .8), (.13, .85), (.19, .8), (.26, .7), (.33, .75), (.41, .5)))]; b.add(0, thump(250, 60, .1, 1.3, .024, 2.6)); b.add(.0, sheet(.7, 1.0, .9)); return room(drive(b.x, 1.3), .18, .36, 5000)
@snd(-13)
def foe_sender(v): b = Buf(1.4); b.add(0, click(7, 1000, 9000, 1.4)); b.add(0, thump(250, 52, .14, 1.6, .03, 2.8)); b.add(0, whoosh(.8, 1800, 2700, 500, .6, .1, 2.0, .5)); b.add(0, modal(420, STAFF, .9)); b.add(0, modal(690, STAFF, .7)); stamp(b, .12, 1.2, 0); b.add(.05, flap(.9, 30, 10, 1100, 1.2, lambda u: 1 - u)); b.add(.14, note('E4', PLUCK, .5, .6)); b.add(.14, note('F4', PLUCK, .4, .6)); return room(drive(b.x, 1.3), .24, .55, 4600)
@snd(-12)
def foe_unfold(v): b = Buf(2.2); b.add(0, click(10, 800, 9000, 1.7)); b.add(0, thump(250, 40, .24, 1.9, .04, 3.1)); b.add(0, bp(noise(.6), 350, 5200) * dec(.6, .09) * 2.6); b.add(.001, crunch(.6, .09, 400, 4200, 7, 1.3)); b.add(.06, flap(1.5, 22, 6, 620, 1.7, lambda u: 1 - u)); [b.add(.03 + .1 * i, sheet(.5, 1.0 - .13 * i, .6)) for i in range(6)]; [b.add(0, tone(1.6, n, (1, .8, .5, .3), 4, .005, .008, 1.2, .24, .005)) for n in ('E2', 'B2')]; return room(drive(b.x, 1.35), .3, .95, 3800)
# =============================================================== voices without words
def voice(nm, call_, hurt, end, db=-20): S7['v_' + nm] = ('ch7', 2, db, call_); S7['v_%s_hurt' % nm] = ('ch7', 2, db, hurt); S7['v_%s_end' % nm] = ('ch7', 1, db, end)
def barky(sec, p, F, gr=26): x = throat(sec, p, F, .06, .5, gr, .5, slope=.85); return hollow(x + .3 * creak(sec, 50, 90, TIMBER, 1.0, .5)[:len(x)], (300, 620, 1200), .5)
voice('curlbark', lambda v: on(room(cat(barky(.14, [(0, 247 + 14 * v), (.14, 294)], [(0, HM), (.14, E_)]), .02, barky(.13, [(0, 330 + 14 * v), (.13, 262)], [(0, A), (.13, O)]), .02, barky(.22, [(0, 294), (.22, 196 + 10 * v)], [(0, O), (.22, HM)])), .18, .34, 4800)),
    lambda v: on(room(barky(.22, [(0, 392 + 26 * v), (.22, 220)], [(0, A), (.22, O)]), .15, .3, 4800)), lambda v: on(room(cat(barky(.2, [(0, 349), (.2, 330)], [(0, A), (.2, E_)]), .02, barky(.6, [(0, 294), (.6, 104)], [(0, O), (.6, HM)], 17)), .22, .42, 4400)), -19)
def moth(sec, p, F): return throat(sec, p, F, .03, .7, 34, .5, slope=1.1) + .35 * wings(sec, 38, 46, 2200, .8)[:N(sec)]
voice('wordmoth', lambda v: on(room(cat(*[q for f in (740 + 40 * v, 880, 784 + 30 * v) for q in (moth(.09, [(0, f), (.09, f * 1.15)], [(0, EE), (.09, I_)]), .03)]), .16, .32, 7500)),
    lambda v: on(room(moth(.18, [(0, 1100 + 60 * v), (.18, 700)], [(0, I_), (.18, E_)]), .14, .28, 7500)), lambda v: on(room(cat(moth(.16, [(0, 940), (.16, 880)], [(0, E_), (.16, I_)]), moth(.5, [(0, 840), (.5, 370)], [(0, E_), (.5, U_)])), .2, .4, 7000)), -21)
def mite(sec, p, F): return boxy(throat(sec, p, F, .02, .15, 0, .3, slope=.95), .55)
voice('parcelmite', lambda v: on(room(cat(mite(.1, [(0, 587 + 30 * v), (.1, 740)], [(0, HM), (.1, I_)]), .05, mite(.13, [(0, 698 + 30 * v), (.13, 880)], [(0, HM), (.13, I_)])), .14, .28, 6500)),
    lambda v: on(room(mite(.18, [(0, 988 + 40 * v), (.18, 587)], [(0, I_), (.18, A)]), .13, .26, 6500)), lambda v: on(room(cat(mite(.14, [(0, 830), (.14, 784)], [(0, E_), (.14, A)]), .02, mite(.5, [(0, 740), (.5, 262)], [(0, A), (.5, U_)])), .2, .38, 6000)), -20)
def dearest(sec, p, F, br=.7): x = throat(sec, p, F, .016, br, 0, .3, slope=.95) + .55 * throat(sec, [(t, f * .5) for t, f in p], F, .016, br * .5, 0, .3, slope=.8) + .25 * throat(sec, [(t, f * 1.5) for t, f in p], F, .016, br * .7, 0, .3, slope=1.1); return x + .2 * wings(sec, 11, 14, 1000, 1.0)[:len(x)]
voice('my_dearest', lambda v: on(room(cat(dearest(.35, [(0, 220 + 10 * v), (.35, 247)], [(0, HM), (.35, A)]), dearest(1.0, [(0, 294 + 12 * v), (.3, 330), (1.0, 220)], [(0, A), (.4, O), (1.0, HM)])), .38, 1.0, 4600)),
    lambda v: on(room(dearest(.42, [(0, 440 + 24 * v), (.1, 466), (.42, 277)], [(0, E_), (.42, O)]), .28, .7, 4800)), lambda v: on(room(cat(dearest(.6, [(0, 392), (.2, 415), (.6, 330)], [(0, A), (.6, O)]), dearest(1.6, [(0, 330), (.5, 294), (1.0, 247), (1.6, 165)], [(0, A), (.6, O), (1.6, HM)], .95)), .44, 1.4, 4200)), -17.5)
def post(sec, p, F, gr=15): x = throat(sec, p, F, .045, .22, gr, .5, slope=.68); return drive(hollow(x, (150, 310, 640), .9) * .7 + .06 * fit(modal(230, FLAP7, 1), len(x)), 1.3)
voice('old_highpost', lambda v: on(room(cat(post(.26, [(0, 87 + 4 * v), (.26, 104)], [(0, HM), (.26, O)]), .03, post(.8, [(0, 117 + 4 * v), (.25, 110), (.8, 69)], [(0, A), (.4, O), (.8, HM)])), .3, .7, 3200)),
    lambda v: on(room(post(.36, [(0, 165 + 10 * v), (.36, 92)], [(0, A), (.36, O)]), .24, .5, 3400)), lambda v: on(room(cat(post(.4, [(0, 147), (.4, 131)], [(0, A), (.4, O)]), .04, post(1.2, [(0, 117), (.4, 104), (1.2, 49)], [(0, O), (.6, U_), (1.2, HM)], 11)), .34, .9, 3000)), -17)
def stag(sec, p, F, br=1.2): x = whisper(sec, p, F) + .7 * throat(sec, [(t, f * .5) for t, f in p], F, .03, br * .5, 12, .35, slope=.75); return x + .3 * air(sec, [(0, 700, .4), (sec * .4, 1500, 1), (sec, 500, 0)], .5, 1.0, .5)[:len(x)]
voice('dead_letter', lambda v: on(room(cat(stag(.3, [(0, 165 + 8 * v), (.3, 220)], [(0, U_), (.3, O)]), stag(1.0, [(0, 262 + 10 * v), (.25, 294), (.6, 247), (1.0, 156)], [(0, A), (.4, O), (1.0, U_)])), .4, 1.1, 4400)),
    lambda v: on(room(stag(.4, [(0, 392 + 24 * v), (.1, 415), (.4, 220)], [(0, E_), (.4, O)]), .3, .7, 4800)), lambda v: on(room(cat(stag(.5, [(0, 349), (.2, 370), (.5, 294)], [(0, A), (.5, O)]), stag(1.7, [(0, 277), (.5, 247), (1.1, 185), (1.7, 98)], [(0, O), (.8, U_), (1.7, HM)], 1.6)), .46, 1.5, 4000)), -17)
# =============================================================== enemies that come back from chapter 6: the same sounds, because a chapter loads only its own file
def back(src, *names):
    for n in names: S7[n] = ('ch7',) + src[n][1:]
back(c6.S6, 'foe_refuse', 'foe_bind', 'foe_bow', 'foe_blot', 'foe_pour', *('v_%s%s' % (n, s) for n in ('nayblock', 'red_tape', 'wellspit') for s in ('', '_hurt', '_end')))
S2 = S7
HARD2 = tuple(n for n in S7 if n.startswith('foe_')) + ('bark_back', 'bark_sticks', 'bowl', 'box_lands', 'box_swallows', 'bridge_part', 'bridge_open', 'stag_joins', 'stag_opens', 'stag_stops')
