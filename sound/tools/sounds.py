"""All battle sounds of Horizons. S[name] = (file, variants, loudness dB, function(variant))"""
from dsp import *
import dsp
S = {}
def snd(grp, db, n=1, name=None):
    def d(f):
        S[name or f.__name__] = (grp, n, db, f); return f
    return d
def P(v, step=.05): return 2 ** (((v * 2) % 5 - 2) * step)       # spread of the variants in pitch
def dirt(sec, lo, hi, tau, amp): return amp * bp(noise(sec), lo, hi) * dec(sec, tau) * 2

# =============================================================== HITS BY WEAPON
@snd('battle', -18.5, 4)
def hit_blades(v):
    p = P(v); b = Buf(.36); b.add(0, click(3, 3000, 12000, .9)); b.add(0, thump(250 * p, 98, .042, 1.0, .013))
    b.add(.001, whoosh(.08, 7500 * p, 3600, 1300, .5, .06, 1.4, p0=.5))                    # the cut
    b.add(.002, modal(1480 * p, BLADE, .4)); b.add(.004, dirt(.09, 500, 1700, .022, .55)) # edge, then body
    if v % 2: b.add(.028, click(2, 2200, 8000, .4))
    return room(drive(b.x, 1.5), .14, .22)
@snd('battle', -16.5, 4)
def hit_hammers(v):
    p = P(v); b = Buf(.55); b.add(0, click(6, 900, 6000, 1.0)); b.add(0, thump(235 * p, 64, .075, 1.3, .02, 2.4)); b.add(.001, crunch(.2, .035, 300, 2000, 5, .75)); b.add(.003, modal(205 * p, WOOD, .9)); b.add(.002, modal(430 * p, IRON, .16))
    b.add(.005, dirt(.25, 180, 1300, .05, .8)); b.add(.03, grains(.3, 90, lambda u: (1 - u) ** 2, 900, 4500, .004, .35)); return room(drive(b.x, 1.7), .2, .35, 3500)
@snd('battle', -18.5, 4)
def hit_poles(v):
    p = P(v, .07); b = Buf(.36); b.add(0, click(3.5, 1800, 9000, .8)); b.add(0, modal(455 * p, STAFF, 1.0)); b.add(.002, thump(260 * p, 110, .038, .9, .012)); b.add(.012, modal(690 * p, STAFF, .3))
    b.add(.003, dirt(.08, 600, 2600, .016, .5)); return room(drive(b.x, 1.4), .16, .24)
@snd('battle', -19, 4)
def hit_bows(v):
    p = P(v, .06); b = Buf(.36); b.add(0, click(2, 2600, 11000, 1.0)); b.add(.001, thump(330 * p, 140, .026, .9, .009)); b.add(.001, modal(620 * p, WOOD, .7))
    t = T(.26); b.add(.014, .42 * np.sin(2 * np.pi * 235 * p * t) * (1 + .7 * np.sin(2 * np.pi * 47 * t)) * np.exp(-t / .05)); b.add(.014, .16 * np.sin(2 * np.pi * 705 * p * t) * (1 + .9 * np.sin(2 * np.pi * 47 * t)) * np.exp(-t / .035))
    return room(drive(b.x, 1.3), .14, .22)
@snd('battle', -19, 4)
def hit_throwers(v):
    p = P(v, .08); b = Buf(.34); b.add(0, click(2.2, 2400, 11000, .9)); b.add(0, thump(290 * p, 130, .028, .9, .01)); b.add(0, modal(880 * p, SHELL, .8)); b.add(.045 + .012 * (v % 3), modal(1500 * p, SHELL, .35)); b.add(.045 + .012 * (v % 3), click(1.5, 3000, 9000, .3))
    b.add(.002, modal(2100 * p, BLADE, .14)); b.add(.1 + .02 * (v % 2), modal(1250 * p, SHELL, .14)); return room(drive(b.x, 1.3), .15, .24)
@snd('battle', -17.5, 4)
def hit_shields(v):
    p = P(v); b = Buf(.52); b.add(0, click(5, 1200, 7000, .8)); b.add(0, thump(230 * p, 78, .075, 1.2, .018, 2)); b.add(.001, modal(248 * p, PLATE, .36)); b.add(.002, modal(330 * p, HOLLOW, .7))
    b.add(.004, dirt(.12, 300, 1500, .03, .5)); return room(drive(b.x, 1.5), .18, .32, 3800)
@snd('battle', -18.5, 4)
def hit_tools(v):
    p = P(v, .07); b = Buf(.42); b.add(0, click(3, 2000, 10000, .8)); b.add(0, thump(270 * p, 105, .04, 1, .013)); b.add(.001, modal(760 * p, IRON, .3)); b.add(.001, modal(410 * p, WOOD, .6))
    for i in range(3): b.add(.05 + i * .033 + R(0, .01), modal(1300 * R(.8, 1.5) * p, SHELL, .28 / (i + 1)))
    return room(drive(b.x, 1.4), .15, .26)
@snd('battle', -18.5, 4)
def hit_bells(v):
    n = ['D5', 'A4', 'F#5', 'B4'][v]; b = Buf(.5); b.add(0, click(3, 1800, 9000, .7)); b.add(0, thump(240, 95, .045, 1.0, .014)); b.add(.001, modal(hz(n), [(r, a, t * .5) for r, a, t in BELL], .42, .002)); b.add(.001, modal(hz(n) * 1.006, [(r, a * .5, t * .45) for r, a, t in BELL], .42, .002))
    b.add(.002, dirt(.08, 500, 1800, .018, .4)); return room(drive(b.x, 1.25), .2, .4)
# ---- swings
@snd('battle', -27, 4)
def swing_light(v):
    p = P(v, .09); d = .17 + .012 * v; b = Buf(d + .02); b.add(0, whoosh(d, 900 * p, 3300 * p, 1300 * p, .42, .4, 1, 1.1, 1.6, .25)); b.add(0, click(1.5, 2000, 7000, .05)); return b.x
@snd('battle', -24, 4)
def swing_heavy(v):
    p = P(v, .08); d = .3 + .015 * v; b = Buf(d + .02); b.add(0, whoosh(d, 330 * p, 1250 * p, 330 * p, .5, .42, 1, .55, 1.7, .9, 17, .3)); b.add(0, click(6, 400, 3000, .22)); b.add(.03, whoosh(d - .05, 1200 * p, 3000 * p, 900 * p, .5, .5, .3)); return b.x
@snd('battle', -23, 4)
def shoot_bow(v):
    p = P(v, .06); b = Buf(.3); b.add(0, click(1.5, 1500, 8000, .7)); b.add(0, modal(182 * p, PLUCK, .55, .01)); b.add(.001, modal(520 * p, WOOD, .7)); b.add(.008, whoosh(.2, 1500, 3800 * p, 1600, .4, .22, .8, 1, 1.4, .3)); b.add(.03, modal(182 * p * 1.5, STAFF, .15)); return shape(b.x)
@snd('battle', -24, 4)
def throw(v):
    p = P(v, .08); b = Buf(.27); b.add(0, click(2, 900, 5000, .3)); b.add(0, whoosh(.24, 700 * p, 2200 * p, 1100, .5, .3, 1, .9, 1.5, .4, 31 + 4 * v, .75)); return b.x
# ---- the material of the enemy, played on top of the hit
@snd('battle', -22, 3)
def mat_rope(v):
    p = P(v); b = Buf(.3); b.add(0, click(4, 700, 3800, .8)); b.add(0, thump(210 * p, 120, .022, .7, .01)); b.add(.004, creak(.22, 150, 42, [(f * p, a, t) for f, a, t in ROPE], 1.0, .08)); b.add(0, dirt(.12, 900, 3600, .025, .5)); return drive(b.x, 1.2)
@snd('battle', -21, 3)
def mat_iron(v):
    p = P(v, .08); b = Buf(.4); b.add(0, click(2, 3000, 12000, .7)); b.add(0, modal(520 * p, IRON, .5)); b.add(0, modal(523 * 1.51 * p, IRON, .22)); b.add(.02, chain(.16, 50, lambda u: 1 - u, .3, 1500)); return room(b.x, .2, .35, 6000)
@snd('battle', -24, 3)
def mat_feather(v):
    b = Buf(.32); b.add(0, click(6, 400, 2600, .6)); b.add(0, whoosh(.09, 900, 1500, 600, .7, .1, .8, .6)); b.add(.03, whoosh(.28, 2600, 3400, 1500, .5, .2, .55, 1, 1.6, .5, 27 + 5 * v, .85)); return b.x
@snd('battle', -23, 3)
def mat_straw(v):
    b = Buf(.34); b.add(0, click(5, 1500, 8000, .5)); b.add(0, grains(.3, 420, lambda u: (1 - u) ** 2.2, 1800, 9000, .0022, .9)); b.add(0, dirt(.1, 350, 1200, .02, .5)); return b.x
@snd('battle', -21.5, 3)
def mat_wood(v):
    p = P(v, .09); b = Buf(.3); b.add(0, click(2.5, 2000, 9000, .7)); b.add(0, modal(395 * p, WOOD, .9)); b.add(.009 + .004 * v, modal(610 * p, WOOD, .5)); b.add(.02, grains(.13, 110, lambda u: (1 - u) ** 2, 1800, 6000, .003, .4)); return room(b.x, .15, .22)
@snd('battle', -21.5, 3)
def mat_stone(v):
    p = P(v, .08); b = Buf(.42); b.add(0, click(3, 1800, 9000, .9)); b.add(0, modal(720 * p, STONE, .8)); b.add(.004, modal(310 * p, STONE, .7)); b.add(.02, grains(.36, 85, lambda u: (1 - u) ** 1.8, 900, 5200, .005, .7)); return room(b.x, .14, .25)
@snd('battle', -23, 3)
def mat_cloth(v):
    b = Buf(.24); b.add(0, click(7, 500, 3500, .9)); b.add(0, whoosh(.17, 1900, 1200, 500, .7, .08, 1, .5, 1.7, .6)); b.add(.045 + .01 * v, click(5, 700, 3000, .35)); return drive(b.x, 1.3)
# ---- general hits (old names)
@snd('battle', -20, 3)
def hit_soft(v):
    p = P(v); b = Buf(.24); b.add(0, click(6, 700, 4500, 1.0)); b.add(0, thump(320 * p, 140, .03, .8, .014)); b.add(.001, crunch(.12, .018, 400, 2400, 4, .7)); b.add(0, dirt(.12, 500, 2200, .025, .7)); return drive(b.x, 1.4)
@snd('battle', -18.5, 3)
def hit_wood(v):
    p = P(v, .06); b = Buf(.32); b.add(0, click(3, 1800, 9000, .9)); b.add(0, thump(250 * p, 100, .045, 1, .013)); b.add(0, modal(350 * p, WOOD, .9)); b.add(.007, modal(540 * p, WOOD, .45)); return room(drive(b.x, 1.5), .16, .25)
@snd('battle', -18, 3)
def hit_iron(v):
    p = P(v, .06); b = Buf(.5); b.add(0, click(2.5, 2500, 11000, .9)); b.add(0, thump(250 * p, 95, .05, 1, .014)); b.add(0, modal(455 * p, IRON, .42)); b.add(.001, modal(1210 * p, BLADE, .15)); return room(drive(b.x, 1.4), .2, .35)
@snd('battle', -15.5, 4)
def hit_big(v):
    p = P(v); b = Buf(.85); b.add(0, click(6, 1200, 9000, 1.3)); b.add(0, thump(260 * p, 56, .115, 1.4, .026, 3)); b.add(.001, crunch(.4, .06, 260, 2600, 6, 1.1)); b.add(.001, thump(420 * p, 130, .045, .8, .012)); b.add(0, modal(195 * p, WOOD, .9)); b.add(.008, modal(300 * p, HOLLOW, .6))
    b.add(.002, whoosh(.4, 3800, 1700, 300, .8, .03, 1.0, .5, 2.2, .8)); b.add(.05, grains(.5, 70, lambda u: (1 - u) ** 2, 700, 4500, .006, .5)); return room(drive(b.x, 1.9), .28, .55, 3800)
@snd('battle', -16, 3)
def crit(v):
    p = P(v, .04); b = Buf(.75); b.add(0, click(3, 2500, 13000, 1.2)); b.add(0, thump(300 * p, 72, .085, 1.4, .018, 2.2)); b.add(.001, whoosh(.1, 9000, 4000, 1200, .6, .05, 1.0, .5)); b.add(.002, modal(1175 * p, BLADE, .4))
    b.add(.028, note('A5', GLASS, .35)); b.add(.056, note('D6', GLASS, .32)); return room(drive(b.x, 1.5), .22, .45, 6000)
@snd('battle', -16.5, 3)
def block(v):
    p = P(v, .04); b = Buf(.58); b.add(0, click(3, 1800, 10000, .9)); b.add(0, thump(210, 72, .08, 1.1, .018, 2)); b.add(0, modal(222 * p, PLATE, .55)); b.add(0, modal(612 * p, IRON, .25)); return room(drive(b.x, 1.3), .24, .45)
@snd('battle', -15)
def in_time(v):
    b = Buf(.95); b.add(0, click(3, 2000, 12000, 1.0)); b.add(0, thump(230, 66, .1, 1.2, .02, 2.2)); b.add(0, modal(222, PLATE, .45)); b.add(.055, note('A5', BELL, .32)); b.add(.115, note('D6', BELL, .34)); b.add(.115, note('F#5', BELL, .2)); b.add(.06, whoosh(.5, 3000, 7000, 5000, .4, .3, .12)); return room(drive(b.x, 1.2), .28, .6, 6500)
@snd('battle', -19.5, 3)
def hurt(v):
    p = P(v, .05); b = Buf(.36); b.add(0, click(5, 700, 5000, .9)); b.add(0, thump(280 * p, 105, .045, 1.0, .016, 2.4)); b.add(.001, crunch(.15, .025, 350, 2000, 5, .7)); b.add(0, dirt(.14, 350, 1600, .03, .8)); b.add(.006, note('B3', PLUCK, .35, .4)); b.add(.006, note('F4', PLUCK, .2, .3)); return room(drive(b.x, 1.5), .14, .25, 3000)
@snd('battle', -18.5, 3)
def enemy_die(v):
    p = P(v, .05); b = Buf(.72); b.add(0, click(5, 900, 6000, .9)); b.add(0, thump(330 * p, 70, .08, 1.1, .05, 1.8)); b.add(.01, whoosh(.45, 2500, 1300, 350, .8, .1, .8, .7, 1.6, .8))
    for i, t in enumerate((.11, .18, .27, .39)): b.add(t + R(-.012, .012), modal(R(300, 560) * p, WOOD, .5 - i * .1)); b.add(t, click(2, 1500, 7000, .25 - i * .05))
    return room(drive(b.x, 1.3), .22, .4)
@snd('battle', -17.5)
def stumble(v):
    b = Buf(.95)
    for t, f, a in ((0, 430, .8), (.12, 330, .7), (.27, 235, 1)): b.add(t, modal(f, WOOD, a)); b.add(t, click(4, 1200, 7000, .6 * a)); b.add(t, thump(f * .7, 80, .05, .6 * a, .015))
    b.add(0, tone(.55, curve([(0, 620), (.5, 210)], .55, True) * (1 + .05 * np.sin(2 * np.pi * 10 * T(.55))), (1, .5, .25), a=.02, r=.2, amp=.3)); b.add(.3, note('D6', GLASS, .08)); b.add(.38, note('F#6', GLASS, .07)); b.add(.46, note('E6', GLASS, .06)); return room(drive(b.x, 1.3), .22, .4)
@snd('battle', -18.5)
def fall(v):
    b = Buf(1.0); b.add(0, click(4, 800, 5000, .5)); b.add(0, note('F#4', PLUCK, .6)); b.add(.14, note('D4', PLUCK, .6)); b.add(.3, note('B3', PLUCK, .75)); b.add(.45, thump(170, 58, .11, 1.3, .025, 2)); b.add(.45, dirt(.3, 250, 1300, .06, .8)); b.add(.52, thump(140, 62, .06, .5)); return room(b.x, .3, .6, 3000)
@snd('battle', -18.5)
def rise(v):
    b = Buf(1.1); b.add(0, click(2, 1500, 7000, .2)); b.add(0, whoosh(.6, 400, 2600, 4200, .5, .7, .45, .8))
    for i, n in enumerate(('A3', 'D4', 'F#4', 'A4', 'D5')): b.add(.02 + i * .075, note(n, PLUCK, .4)); b.add(.02 + i * .075, note(n, MALLET, .3))
    b.add(.4, note('A5', BELL, .16)); return room(b.x, .32, .6, 6000)
@snd('battle', -18)
def shield(v):
    b = Buf(.85); b.add(0, click(3, 1500, 8000, .6)); b.add(0, modal(280, WOOD, .6)); b.add(0, modal(294, PLATE, .3)); b.add(0, tone(.9, 'D4', (1, .5, .3, .2, .1), 5, .003, .05, .6, .3, .003)); b.add(.03, tone(.85, 'A4', (1, .4, .2), a=.08, r=.6, amp=.22, det=.003)); b.add(.08, note('D5', BELL, .25)); b.add(.02, whoosh(.6, 500, 1800, 1000, .5, .3, .35)); return room(b.x, .28, .5)
@snd('battle', -18.5)
def heal(v):
    b = Buf(1.25); b.add(0, click(2, 2000, 7000, .1))
    for i, n in enumerate(('D4', 'F#4', 'A4', 'D5', 'A5')): b.add(i * .07, note(n, MALLET, .45)); b.add(i * .07, tone(.8, n, (1, .3, .12), 5, .004, .15, .5, .1, .002))
    b.add(.1, whoosh(.9, 1500, 4500, 6500, .5, .5, .16)); b.add(.42, note('F#6', GLASS, .08)); return room(b.x, .35, .7, 6500)
@snd('battle', -16)
def wave_clear(v):
    b = Buf(1.6); b.add(0, click(2, 1500, 7000, .2))
    for n, t in (('A4', 0), ('D5', .12), ('E5', .24), ('F#5', .42)): b.add(t, note(n, PLUCK, .5)); b.add(t, tone(.13 if t < .4 else .75, n, (1, .6, .4, .3, .2, .1), a=.01, r=.05 if t < .4 else .5, amp=.2, det=.0016))
    for n in ('D4', 'A4'): b.add(.42, tone(.8, n, (1, .6, .4, .3, .2, .1), a=.01, r=.5, amp=.15, det=.0016))
    b.add(.42, note('D5', BELL, .35)); b.add(.42, thump(180, 73, .1, .9, .02, 1.8)); return room(b.x, .35, .7, 5500)
# ---- party skills
@snd('battle', -14)
def bell(v):
    b = Buf(2.1); q = [(r, a, t * 2) for r, a, t in BELL]
    for t, a in ((0, .5), (.34, .65)): b.add(t, modal(hz('D4'), q, a, .001)); b.add(t, modal(hz('D4') * 1.004, q, a * .5, .001)); b.add(t, click(4, 1200, 8000, .6 * a)); b.add(t, thump(180, 73, .09, a, .02))
    return room(drive(b.x, 1.2), .35, .9)
@snd('battle', -17)
def sail(v):
    b = Buf(1.3); b.add(0, whoosh(1.2, 350, 1500, 800, .6, .5, .9, .8, 1.5, .9))
    for t, a in ((0, 1), (.09, .8), (.2, .6)): b.add(t, thump(260, 95, .05, a, .014)); b.add(t, click(8, 500, 4500, a)); b.add(t, dirt(.12, 600, 2500, .025, .7 * a))
    b.add(.35, creak(.6, 26, 38, TIMBER, .7, .4)); 
    for i, n in enumerate(('D4', 'A4', 'D5')): b.add(.2 + .08 * i, note(n, PLUCK, .35))
    return room(b.x, .25, .5)
@snd('battle', -17)
def knot(v):
    b = Buf(1.1); b.add(0, click(3, 900, 5000, .3)); b.add(0, creak(.46, 28, 130, ROPE, 1.8, .85)); b.add(.46, click(4, 1500, 8000, .9)); b.add(.46, modal(260, WOOD, .9)); b.add(.46, thump(230, 73, .09, 1.2, .018, 2)); b.add(.46, note('D4', PLUCK, .6)); b.add(.5, note('A4', PLUCK, .45)); b.add(.54, note('D5', BELL, .2)); return room(drive(b.x, 1.2), .28, .5)
@snd('battle', -18)
def course(v):
    b = Buf(1.25)
    for i in range(11): b.add(.42 * (i / 11) ** .5, modal(480 + 24 * i, SHELL, .6)); b.add(.42 * (i / 11) ** .5, click(1.5, 2000, 8000, .25))
    for i, n in enumerate(('D5', 'E5', 'F#5', 'A5', 'B5')): b.add(.4 + i * .07, note(n, MALLET, .45)); b.add(.4 + i * .07, note(n, PLUCK, .18))
    b.add(.5, whoosh(.6, 1200, 3500, 5000, .5, .5, .2)); return room(b.x, .3, .6, 6000)

# =============================================================== SKILLS BY FORCE
def layer_wind(sec, a=1): return whoosh(sec, 500, 1900, 700, .33, .35, a, .7, 1.4, .8, 9, .25) + whoosh(sec, 1500, 4200, 1800, .2, .45, .4 * a, 1, 1.3, .2)
def zap(sec, f, a=1.0, rate=70):
    n = N(sec); hold = np.repeat(rng.uniform(.6, 1.7, n // N(1 / rate) + 2), N(1 / rate))[:n]; ph = np.cumsum(f * hold) / SR; x = np.sign(np.sin(2 * np.pi * ph)) * .5 + noise(sec) * .7
    g = np.repeat(rng.uniform(0, 1, n // N(.007) + 2) > .35, N(.007))[:n].astype(float); return a * bp(x * lp(g, 900, 1), 900, 9500) * dec(sec, sec / 3)
def thunder(sec, a=1.0):
    b = Buf(sec)
    for t in np.sort(rng.exponential(.05, 14)): b.add(t, click(R(3, 9), 500, 7000, R(.4, 1.1)))
    r = lp(noise(sec), 190, 2) * 6 * dec(sec, sec / 3.2) * (1 + .7 * lp(noise(sec), 9, 1) * 30); b.add(0, r, .9); b.add(.02, dirt(sec * .7, 200, 1100, sec / 7, 1.0)); return a * b.x
def crackle(sec, rate, a=1.0): return grains(sec, rate, lambda u: (1 - u) ** 1.2, 1200, 8000, .0016, a) + grains(sec, rate / 6, lambda u: (1 - u), 400, 1800, .006, a * .8)
def flame(sec, pk, a=1.0): return paint(noise(sec), lambda f, t: hump(f, 330 + 500 * np.exp(-((t - sec * pk) / (sec * .25)) ** 2), .9) + .3 * hump(f, 2300, .8)) * swell(sec, pk, .9, 1.5) * (1 + .5 * np.sin(2 * np.pi * 23 * T(sec) + 2 * np.sin(2 * np.pi * 7 * T(sec)))) * 3 * a
def ice(sec, n, lo, hi, a=1.0, up=1):
    b = Buf(sec)
    for i in range(n): u = i / n; f = lo * (hi / lo) ** (u if up else 1 - u) * R(.93, 1.07); b.add(sec * .55 * u ** 1.3 + R(0, .01), modal(f, GLASS, a * R(.3, .6), .01)); b.add(sec * .55 * u ** 1.3, click(1, 5000, 13000, .2 * a))
    return b.x
def gloop(sec, n, a=1.0, lo=130, hi=420):
    b = Buf(sec)
    for i in range(n): d = R(.05, .13); b.add(sec * .7 * i / n + R(0, .02), bubble(R(lo, hi), R(.5, 1.6), d, a * R(.3, .8)))
    return b.x
@snd('skills', -19, 2)
def cast_wind(v): b = Buf(.62); b.add(0, click(3, 1200, 6000, .3)); b.add(0, layer_wind(.6)); b.add(0, tone(.5, curve([(0, 440), (.25, 880), (.5, 587)], .5, True), (1, .1), a=.12, r=.25, amp=.13)); b.add(0, thump(200, 110, .05, .6)); return room(b.x, .2, .4)
@snd('skills', -17, 2)
def land_wind(v):
    b = Buf(.8); b.add(0, click(4, 2000, 11000, 1.0)); b.add(0, thump(260 * P(v), 78, .075, 1.3, .018, 2)); b.add(0, whoosh(.55, 5200, 2100, 600, .5, .05, 1.2, .5, 1.8, .8, 13, .3)); b.add(.06, whoosh(.4, 2500, 5000, 2000, .25, .4, .5)); b.add(.004, dirt(.15, 400, 1500, .03, .7)); return room(drive(b.x, 1.5), .24, .5)
@snd('skills', -19, 2)
def cast_storm(v): b = Buf(.62); b.add(0, click(2, 2500, 11000, .6)); b.add(0, zap(.28, 210 + 40 * v, .7)); b.add(.1, tone(.5, curve([(0, 160), (.45, 620)], .5, True), (1, .7, .5, .4, .3, .3, .2, .2), 60, .02, .3, .05, .16)); b.add(.3, zap(.25, 420, .5, 110)); b.add(0, whoosh(.55, 300, 900, 2500, .6, .75, .4)); return room(b.x, .2, .4)
@snd('skills', -16, 2)
def land_storm(v): b = Buf(1.0); b.add(0, click(3, 1500, 13000, 1.8)); b.add(0, thunder(.95, .8)); b.add(0, zap(.24, 330, 1.4, 130)); b.add(0, thump(240, 62, .09, 1.2, .02, 2.4)); b.add(.001, crunch(.35, .05, 300, 3200, 6, .9)); return room(drive(b.x, 1.6), .28, .7, 4500)
@snd('skills', -19, 2)
def cast_ember(v): b = Buf(.65); b.add(0, click(2, 2500, 10000, .7)); b.add(0, grains(.09, 300, lambda u: 1, 2500, 8000, .002, .5)); b.add(.03, flame(.6, .3, .9)); b.add(.05, crackle(.55, 60, .6)); b.add(.02, thump(150, 85, .08, .6, .03)); return room(b.x, .16, .35)
@snd('skills', -16.5, 2)
def land_ember(v): b = Buf(.95); b.add(0, click(5, 900, 8000, 1.1)); b.add(0, thump(230 * P(v), 58, .11, 1.4, .03, 2.8)); b.add(.001, crunch(.4, .06, 240, 2200, 5, .9)); b.add(0, flame(.85, .08, 1.4)); b.add(.05, crackle(.85, 80, .8)); b.add(.002, whoosh(.3, 3000, 1200, 300, .8, .05, .9, .5, 1.8)); return room(drive(b.x, 1.7), .2, .5, 4000)
@snd('skills', -20, 2)
def cast_frost(v): b = Buf(.7); b.add(0, ice(.7, 9, 1100, 3300, .55)); b.add(0, whoosh(.55, 2500, 5500, 7500, .4, .6, .4, .6)); b.add(0, tone(.6, 'A4', (1, .2), a=.1, r=.4, amp=.12, det=.004)); return room(b.x, .3, .6, 7500)
@snd('skills', -17, 2)
def land_frost(v):
    b = Buf(.95); b.add(0, click(2.5, 2500, 13000, 1.4)); b.add(0, thump(290 * P(v), 85, .06, 1.2, .014, 2)); b.add(.001, modal(1350 * P(v), STONE, .9)); b.add(.004, grains(.25, 240, lambda u: (1 - u) ** 1.5, 2500, 9000, .003, .8)); b.add(.02, ice(.8, 10, 4200, 1300, .5)); return room(drive(b.x, 1.4), .28, .6, 7500)
@snd('skills', -19, 2)
def cast_iron(v): b = Buf(.65); b.add(0, click(2, 3000, 11000, .5)); b.add(0, chain(.3, 34, lambda u: .5 + .5 * u, .6)); b.add(0, modal(330, IRON, .25)); b.add(.05, whoosh(.5, 250, 700, 1300, .5, .7, .5)); b.add(.1, tone(.5, curve([(0, 98), (.5, 147)], .5, True), (1, .8, .6, .5, .4, .3, .2), a=.25, r=.08, amp=.16)); return room(b.x, .2, .4)
@snd('skills', -16, 2)
def land_iron(v): b = Buf(.85); b.add(0, click(4, 2000, 12000, 1.3)); b.add(0, thump(230 * P(v), 58, .1, 1.4, .02, 2.6)); b.add(.001, crunch(.3, .045, 300, 2600, 5, .7)); b.add(0, modal(147 * P(v), PLATE, .8)); b.add(0, modal(415 * P(v), IRON, .8)); b.add(.06, chain(.4, 30, lambda u: (1 - u) ** 2, .35)); return room(drive(b.x, 1.6), .26, .6)
@snd('skills', -19, 2)
def cast_echo(v):
    b = Buf(.68); x = np.zeros(N(.68)); y = note(['A4', 'B4'][v], BELL, .5); k = N(.16); x[:k] += (note('D5', BELL, .4)[:k])[::-1] * np.linspace(.15, 1, k) ** 1.5; x[k:k + len(y)] += y[:len(x) - k]; b.add(0, echoes(x, .11, .55, 4)); b.add(0, click(1.5, 2000, 7000, .1)); b.add(0, whoosh(.5, 600, 1500, 900, .4, .4, .25)); return room(b.x, .4, .7)
@snd('skills', -17, 2)
def land_echo(v):
    x = np.zeros(N(.9)); b = Buf(.9); h = Buf(.4); h.add(0, click(3, 1500, 9000, .9)); h.add(0, thump(250, 74, .07, 1.2, .016, 2)); h.add(0, note(['D5', 'E5'][v], BELL, .35)); h.add(0, note('D4', BELL, .4)); x[:N(.4)] = h.x; b.add(0, echoes(x, .125, .5, 5, 2600)); return room(drive(b.x, 1.3), .35, .8)
@snd('skills', -19, 2)
def cast_ink(v): b = Buf(.65); b.add(0, click(6, 400, 2500, .4)); b.add(0, gloop(.62, 7, .7)); b.add(0, whoosh(.55, 1400, 600, 250, .6, .35, .8, .8, 1.4, 1)); b.add(0, tone(.55, curve([(0, 220), (.55, 110)], .55, True), (1, .5, .4, .2), 7, .04, .1, .3, .2)); return room(b.x, .2, .4, 2500)
@snd('skills', -17, 2)
def land_ink(v): b = Buf(.9); b.add(0, click(7, 600, 5000, 1.2)); b.add(0, thump(230 * P(v), 60, .1, 1.4, .03, 2)); b.add(0, whoosh(.4, 2600, 1100, 300, .8, .04, 1.4, .5, 1.9, 1)); b.add(.05, gloop(.75, 11, 1.4, 190, 620)); b.add(.03, grains(.5, 60, lambda u: (1 - u) ** 2, 700, 3000, .006, .4)); return room(drive(b.x, 1.5), .22, .45, 3000)
# ---- ultimates
def riser(sec, n0='D3', n1='D5', a=1.0):
    e = np.linspace(0, 1, N(sec)) ** 2.2; f = curve([(0, hz(n0)), (sec, hz(n1))], sec, True); H = (1, .6, .45, .35, .25, .2, .12)
    x = .3 * tone(sec, f, H, a=.01, r=.01, det=.004) + .22 * tone(sec, f * 1.5, H, a=.01, r=.01, det=.004); w = paint(noise(sec), lambda f, t: hump(f, 500 * 12 ** (t / sec), .5)) * 2; return a * (x + w) * e
@snd('skills', -15)
def ult_eyes(v):
    b = Buf(1.3); b.add(0, click(3, 2500, 12000, .5)); b.add(0, thump(170, 62, .08, .55, .02, 2)); b.add(.004, note('D6', GLASS, .24)); b.add(.004, note('A6', GLASS, .15)); b.add(.004, note('D5', BELL, .12))   # the eyes light up
    b.add(.08, whoosh(.34, 2600, 1200, 500, .5, .75, .16, 1.5, .5))                                                       # the breath goes in
    for t in (.36, .56): b.add(t, thump(95, 62, .045, .4, .02, 2.5)); b.add(t, dirt(.05, 200, 700, .012, .2))              # heart, in the stillness
    b.add(.52, riser(.78, 'D3', 'D5', 1.5)); b.add(.7, grains(.6, 60, lambda u: u ** 2, 3000, 9000, .004, .25)); return shape(b.x, .0003, .006)
def boom(sec, f=46, a=1.0):
    b = Buf(sec); b.add(0, click(7, 900, 11000, 1.8)); b.add(0, thump(260, f, .21, 1.6, .035, 3.2)); b.add(.001, crunch(.8, .12, 240, 2600, 6, 1.2)); b.add(.002, thump(500, 120, .07, 1, .014, 2)); b.add(0, whoosh(min(sec, 1.1), 5500, 1700, 220, .9, .015, 1.4, .5, 2.4, .9)); b.add(.05, grains(min(sec, 1.2), 60, lambda u: (1 - u) ** 1.8, 500, 4000, .008, .6)); return a * b.x
def ult(name, sec, f, n=1):
    def g(v):
        c = Buf(sec); f(c, sec); y = drive(boom(sec), 1.7) * BOOM[name]; c = drive(c.x, 1.1)
        c = c * 10 ** ((short(kw(drive(boom(sec), 1.7))) + 1 - short(kw(c))) / 20); return room(y + c, .32, 1.0, COL[name])   # boom and the force's own voice, equally strong
    S['ult_land_' + name] = ('skills', n, -11, g)
BOOM = dict(wind=.6, storm=.85, ember=.75, frost=.55, iron=.7, echo=.6, ink=.65); COL = dict(wind=5500, storm=4500, ember=3500, frost=8000, iron=5500, echo=4000, ink=2200)
def whistle(sec, a, pts): return a * paint(noise(sec), lambda f, t: hump(f, np.exp(np.interp(t, [p[0] for p in pts], np.log([p[1] for p in pts]))), .045), 1024) * swell(sec, .4, .8, 1.3) * 9
def _w(b, s): b.add(0, whistle(1.4, .7, [(0, 700), (.35, 2300), (.7, 1300), (1.4, 3100)])); b.add(0, layer_wind(1.3, 1.7)); b.add(.32, whoosh(.9, 900, 3400, 900, .3, .4, 1.1, 1, 1.4, .7, 11, .3)); [b.add(t, whoosh(.2, 2000, 5500, 1800, .35, .4, .9)) for t in (.1, .24, .4)]; b.add(.02, note('D4', PLUCK, .4)); b.add(.02, note('A4', PLUCK, .35))
def _s(b, s): b.add(0, thunder(s * .95, 1.1)); [b.add(t, zap(.24, f, 1.6, 120)) for t, f in ((0, 300), (.17, 420), (.38, 260))]; b.add(.17, click(6, 1200, 12000, 3)); b.add(.38, click(7, 1200, 12000, 3)); b.add(.38, crunch(.6, .08, 300, 3000, 6, 1.6)); b.add(.38, thump(200, 55, .13, 1.3, .03, 3))
def _e(b, s): b.add(0, flame(1.7, .1, 2.2)); b.add(.2, flame(1.4, .2, 1.6)); b.add(.04, crackle(1.7, 45, 1.3)); b.add(.14, thump(150, 42, .22, 1.1, .04, 2.5))
def _f(b, s): b.add(0, modal(700, STONE, 1.2)); b.add(.01, grains(.5, 260, lambda u: (1 - u) ** 1.4, 2200, 9500, .003, 1.3)); b.add(.03, ice(1.7, 24, 5200, 900, .85)); b.add(.3, click(3, 2000, 12000, .9)); b.add(.3, grains(.4, 200, lambda u: (1 - u) ** 1.6, 2500, 9500, .003, .7)); b.add(0, tone(1.4, 'D5', (1, .3), a=.01, r=1.2, amp=.15, det=.004))
def _i(b, s): b.add(0, modal(98, [(r, a, t * 1.8) for r, a, t in PLATE], .9)); b.add(0, modal(311, [(r, a, t * 1.5) for r, a, t in PLATE], .7)); b.add(.001, modal(640, [(r, a, t * 2) for r, a, t in IRON], .55)); b.add(.12, chain(.9, 26, lambda u: (1 - u) ** 1.3, .6)); b.add(.45, thump(150, 50, .14, .9, .02, 2.5)); b.add(.45, modal(147, PLATE, .5)); b.add(.45, click(4, 1500, 10000, .8))
def _o(b, s):
    q = [(r, a, t * .5) for r, a, t in BELL]; x = np.zeros(N(s)); y = modal(hz('D4'), q, .7, .001) ; x[:min(len(x), len(y))] += y[:len(x)]; y = modal(hz('A4'), q, .35, .001); x[:min(len(x), len(y))] += y[:len(x)]; b.add(0, echoes(x, .19, .74, 8, 3400))
    for i in range(1, 5): b.add(.19 * i, thump(210, 62, .05, 1.5 * .8 ** i, .02, 2)); b.add(.19 * i, click(6, 900, 6000, 2.0 * .76 ** i))
def _k(b, s): b.add(0, whoosh(.8, 2200, 800, 180, .9, .05, 1.8, .5, 1.8, 1.2)); b.add(.06, gloop(1.5, 24, 1.5, 130, 620)); b.add(.03, tone(1.5, curve([(0, 196), (.3, 98), (1.5, 73)], 1.5, True), (1, .5, .8, .3, .5), 5, .05, .02, 1.2, .3)); b.add(.4, grains(.9, 60, lambda u: (1 - u) ** 1.5, 700, 3500, .007, .5))
for nm, sec, fn in (('wind', 1.7, _w), ('storm', 1.9, _s), ('ember', 1.8, _e), ('frost', 2.0, _f), ('iron', 1.8, _i), ('echo', 1.9, _o), ('ink', 1.9, _k)): ult(nm, sec, fn)
@snd('skills', -16.5)
def ult_ready(v):   # high and rising: no hit lives between 600 and 2400 Hz with a long tone
    b = Buf(1.1); b.add(0, click(2, 3000, 11000, .3))
    for i, n in enumerate(('D5', 'A5', 'D6')): b.add(i * .075, note(n, BELL, .42)); b.add(i * .075, note(n, MALLET, .3))
    b.add(.15, tone(.8, 'F#6', (1, .15), 6, .003, .05, .65, .1)); b.add(0, whoosh(.6, 1500, 4500, 7000, .4, .5, .25)); return room(b.x, .32, .7, 7000)
@snd('skills', -16.5)
def ult_cut(v): return ult_eyes(v)
# ---- the old hero skills, made strong
@snd('skills', -16, 2)
def cut_wind(v): b = Buf(.6); b.add(0, click(3, 2500, 11000, .6)); b.add(0, whoosh(.42, 900, 4200, 900, .4, .22, 1.2, .8, 1.7, .6)); b.add(.03, whoosh(.45, 400, 1500, 350, .5, .3, .9, 1, 1.5, .8)); b.add(.02, modal(1900 * P(v), BLADE, .2)); b.add(0, thump(240, 95, .05, .8)); return room(drive(b.x, 1.2), .2, .4)
@snd('skills', -17.5)
def undertow(v):
    b = Buf(1.15); b.add(0, click(5, 500, 3000, .4)); b.add(0, whoosh(.75, 1900, 900, 260, .7, .55, 1.1, .7, 1.2, 1, 11, .35)); b.add(.03, gloop(.75, 11, .6, 200, 700)); b.add(0, tone(.6, curve([(0, 440), (.6, 98)], .6, True), (1, .5, .3), 11, .03, .05, .1, .3)); b.add(.58, click(6, 700, 6000, .9)); b.add(.58, thump(240, 56, .13, 1.4, .03, 2.2)); b.add(.58, whoosh(.45, 2800, 1300, 400, .7, .05, 1, .5, 1.8)); return room(drive(b.x, 1.3), .25, .5, 3500)
@snd('skills', -12.5)
def landfall(v):
    b = Buf(2.05); b.add(0, click(2, 2500, 9000, .3)); b.add(0, whoosh(.64, 3800, 2400, 500, .4, .75, .8, 1, .6, .7)); b.add(0, tone(.62, curve([(0, 1175), (.62, 196)], .62, True), (1, .3), a=.3, r=.05, amp=.16))
    for i, (t, a) in enumerate(((.62, .7), (.88, .8), (1.17, 1.4))): b.add(t, click(5, 1000, 10000, a)); b.add(t, thump(250, (80, 72, 46)[i], (.08, .09, .16)[i], 1.3 * a, .025, 3)); b.add(t, crunch(.4, (.03, .04, .08)[i], 260, 2400, 6, .9 * a)); b.add(t, modal((290, 260, 190)[i], WOOD, a)); b.add(t, whoosh((.25, .28, .7)[i], 4000, 1500, 250, .8, .03, a, .5, 2.2))
    b.add(1.22, grains(.6, 60, lambda u: (1 - u) ** 2, 600, 4000, .007, .6)); return room(drive(b.x, 1.7), .3, .8, 4000)
@snd('skills', -16.5)
def crack(v):
    b = Buf(.65); b.add(0, click(3, 2000, 12000, 1.2)); b.add(0, thump(280, 88, .055, 1.1, .015, 2))
    for i, t in enumerate((0, .018, .031, .06, .072, .11, .15, .21)): b.add(t, modal(R(700, 2100), STONE, .9 - i * .08)); b.add(t, click(1.5, 3000, 11000, .6 - i * .06))
    b.add(.03, grains(.45, 120, lambda u: (1 - u) ** 2, 2000, 8000, .003, .5)); return room(drive(b.x, 1.3), .25, .5, 5500)
@snd('skills', -19)
def patch(v): b = Buf(.8); b.add(0, click(4, 900, 5000, .4)); b.add(0, creak(.14, 90, 180, ROPE, .8, .5)); b.add(.05, note('A4', MALLET, .5)); b.add(.15, note('D5', MALLET, .6)); b.add(.15, note('F#5', BELL, .15)); b.add(.05, tone(.7, 'D4', (1, .4, .2), a=.1, r=.4, amp=.16, det=.002)); return room(b.x, .3, .5)
@snd('skills', -14)
def reset(v):
    b = Buf(1.6); b.add(0, click(2, 2000, 8000, .4)); b.add(0, tone(.42, curve([(0, 520), (.42, 65)], .42, True), (1, .6, .4, .3), 24, .05, .02, .04, .5)); b.add(.42, click(5, 1000, 10000, 1.2)); b.add(.42, thump(230, 46, .22, 1.6, .03, 2.6)); b.add(.42, whoosh(.8, 700, 3000, 5000, .6, .2, .7, .6))
    for i, n in enumerate(('D4', 'A4', 'D5', 'F#5', 'A5')): b.add(.46 + i * .045, note(n, BELL, .38))
    return room(drive(b.x, 1.3), .35, .8, 6000)
@snd('skills', -16.5)
def lid(v): b = Buf(.95); b.add(0, click(4, 1800, 11000, 1.0)); b.add(0, thump(240, 62, .1, 1.4, .02, 2.3)); b.add(0, modal(262, PLATE, .6)); b.add(.04, modal(393, IRON, .25)); b.add(0, modal(330, WOOD, .5)); return room(drive(b.x, 1.4), .24, .5)
@snd('skills', -18)
def broth(v): b = Buf(1.15); b.add(0, click(3, 1500, 7000, .5)); b.add(0, modal(520, IRON, .2)); b.add(0, modal(290, WOOD, .5)); b.add(.03, gloop(1.1, 20, .7, 200, 560)); b.add(.03, whoosh(1.0, 1500, 2600, 5000, .7, .3, .35, .6)); return room(b.x, .2, .4)
@snd('skills', -14)
def bowls(v):
    b = Buf(1.65); b.add(0, click(5, 1000, 8000, .8)); b.add(0, thump(210, 55, .15, 1.3, .03, 2.2)); b.add(0, whoosh(1.2, 600, 2200, 500, .7, .35, .9, .7, 1.4, 1))
    for i in range(24): t = .08 + 1.15 * (i / 24) ** 1.25; b.add(t, modal((330, 392, 440, 494, 587, 659)[i % 6] * R(.97, 1.03), HOLLOW, R(.35, .65))); b.add(t, click(2, 1500, 8000, R(.1, .35)))
    b.add(1.05, note('D5', BELL, .3)); return room(drive(b.x, 1.3), .3, .6, 5000)
@snd('skills', -21, 2)
def arrow(v): return shoot_bow(v)
@snd('skills', -16.5)
def rain(v):
    b = Buf(1.3); b.add(0, click(2, 2000, 8000, .3))
    for i in range(18): t = .01 + 1.0 * (i + .7 * R(0, 1)) / 18; b.add(t, whoosh(.1, 4000, 2600, 1200, .4, .6, .35)); b.add(t + .08, click(2, 2000, 10000, .6)); b.add(t + .08, modal(R(320, 620), WOOD, R(.4, .7))); b.add(t + .08, thump(230, 105, .025, .5, .01))
    return room(drive(b.x, 1.2), .22, .4)
@snd('skills', -13.5)
def threads(v):
    b = Buf(1.65); b.add(0, click(2, 2000, 8000, .3))
    for i, n in enumerate(('D4', 'E4', 'F#4', 'A4', 'B4', 'D5', 'E5', 'F#5', 'A5')): b.add(i * .052, note(n, PLUCK, .4)); b.add(i * .052, whoosh(.1, 2500, 5000, 2500, .3, .4, .2))
    b.add(.5, creak(.42, 35, 130, ROPE, 1.6, .9)); b.add(.93, click(5, 1200, 10000, 1.2)); b.add(.93, thump(250, 58, .13, 1.5, .025, 2.8)); b.add(.93, crunch(.4, .06, 260, 2600, 6, .9)); b.add(.93, whoosh(.5, 4500, 1700, 400, .8, .04, 1, .5, 2)); b.add(.93, note('D4', PLUCK, .7)); b.add(.93, note('A4', PLUCK, .5)); return room(drive(b.x, 1.4), .3, .7)
@snd('skills', -21, 2)
def square(v): b = Buf(.26); b.add(0, click(1.5, 2500, 9000, .4)); b.add(0, note(['E5', 'F#5'][v], MALLET, .5, .5)); b.add(.03, note('B5', MALLET, .35, .4)); b.add(0, modal(820, SHELL, .5)); return b.x

# =============================================================== FOES
@snd('foes', -15.5)
def warn_star(v):   # clean fourth D6 to A6 with a soft edge: nothing else rings there
    b = Buf(1.0); q = [(1, 1, .26), (2, .22, .13), (3, .06, .05)]
    b.add(0, modal(hz('D6'), q, .55, .0005, .002)); b.add(.085, modal(hz('A6'), [(1, 1, .3), (2, .1, .1)], .55, .0005, .002)); b.add(.085, modal(hz('A6') * 1.003, [(1, .4, .28)], .5, .0005, .002)); b.add(0, note('D5', MALLET, .22)); b.add(0, click(1.5, 4000, 11000, .1)); return room(b.x, .2, .5, 6000)
@snd('foes', -19)
def warn_red(v):    # low and growing, faster beats
    b = Buf(1.25); d = 1.2; u = np.linspace(0, 1, N(d)); ph = 2 * np.pi * np.cumsum(3 + 9 * u ** 1.5) / SR; am = .45 + .55 * (.5 - .5 * np.cos(ph)) ** .8
    f = curve([(0, 98), (d, 139)], d, True); x = tone(d, f, (.7, .9, 1, .9, .8, .65, .5, .4, .3, .2), a=.01, r=.03, det=.006) * (.25 + .75 * u ** 1.3) * am; b.add(0, drive(x * .6, 1.6)); b.add(0, thump(150, 75, .07, .5, .02, 2)); b.add(0, paint(noise(d), lambda f, t: hump(f, 260 * 3 ** (t / d), .6)) * u ** 2 * 1.0); return lp(b.x, 3600, 1)
S['star'] = ('foes', 1, -15.5, warn_star); S['red'] = ('foes', 1, -19, warn_red)
@snd('foes', -16)
def red_hit(v): b = Buf(.95); b.add(0, click(7, 800, 8000, 1.3)); b.add(0, thump(230, 52, .14, 1.5, .03, 3)); b.add(.001, crunch(.5, .08, 240, 2000, 6, 1.1)); b.add(0, modal(180, STONE, 1.2)); b.add(0, whoosh(.6, 3200, 1100, 200, .9, .03, 1.2, .5, 2)); b.add(.05, grains(.6, 90, lambda u: (1 - u) ** 2, 500, 3500, .008, .7)); return room(drive(b.x, 1.9), .24, .5, 3200)
@snd('foes', -20, 2)
def foe_swipe(v): b = Buf(.4); b.add(0, click(3, 700, 4000, .3)); b.add(0, whoosh(.32, 600 * P(v), 2100, 500, .5, .35, 1.2, .8, 1.7, .9)); b.add(.03, creak(.2, 60, 120, ROPE, .5, .5)); return b.x
@snd('foes', -18, 2)
def foe_lunge(v): b = Buf(.55); b.add(0, creak(.14, 60, 160, ROPE, 1.1, .7)); b.add(0, click(4, 700, 4000, .4)); b.add(.12, thump(240, 110, .05, .9)); b.add(.12, whoosh(.36, 500, 1900, 700, .55, .35, 1.2, .8, 1.5, .9)); return room(b.x, .15, .3)
@snd('foes', -18)
def foe_spin(v):
    d = .85; b = Buf(.9); u = T(d); e = swell(d, .4, .7, 1.1); am = .5 + .5 * np.sin(2 * np.pi * np.cumsum(9 + 9 * np.sin(np.pi * u / d)) / SR); x = paint(noise(d), lambda f, t: hump(f, 1500, .6) + hump(f, 3300, .3) + .6 * hump(f, 500, .5)) * 2; b.add(0, x * am * e, 1.2); b.add(0, creak(d, 50, 110, RUST, .5, .4)); b.add(0, click(4, 1500, 8000, .7)); b.add(0, modal(480, IRON, .15)); return room(b.x, .18, .35)
@snd('foes', -18)
def foe_dive(v): b = Buf(.85); b.add(0, click(2, 1500, 6000, .3)); b.add(0, tone(.62, curve([(0, 1500), (.6, 420)], .62, True), (1, .5, .2), 24, .02, .15, .1, .18)); b.add(0, whoosh(.66, 3800, 2300, 700, .4, .8, 1.0, .8, .5, .6, 19, .3)); b.add(.62, thump(230, 90, .05, 1.0)); b.add(.62, click(5, 900, 6000, .7)); return room(b.x, .18, .3)
@snd('foes', -19, 2)
def foe_throw(v): b = Buf(.5); b.add(0, click(3, 900, 5000, .4)); b.add(0, creak(.1, 70, 160, TIMBER, .8, .6)); b.add(.06, whoosh(.4, 450, 1700, 900, .55, .3, 1.2, .8, 1.5, .8, 14, .6)); return b.x
@snd('foes', -16, 2)
def foe_slam(v): b = Buf(1.0); b.add(0, click(6, 900, 8000, 1.3)); b.add(0, thump(230 * P(v), 52, .14, 1.5, .03, 3)); b.add(.001, crunch(.5, .07, 240, 2200, 6, 1.1)); b.add(0, modal(160, WOOD, 1.1)); b.add(0, modal(118, PLATE, .4)); b.add(.04, grains(.7, 80, lambda u: (1 - u) ** 2, 500, 3800, .008, .7)); b.add(0, whoosh(.5, 2800, 1000, 200, .9, .03, 1, .5, 2)); return room(drive(b.x, 1.8), .28, .6, 3400)
@snd('foes', -17)
def foe_sweep(v): b = Buf(.75); b.add(0, click(4, 600, 3500, .3)); b.add(0, whoosh(.68, 220, 950, 240, .6, .5, 1.4, .8, 1.5, 1, 12, .35)); b.add(0, creak(.6, 30, 55, TIMBER, .8, .5)); b.add(.2, grains(.4, 90, lambda u: np.sin(np.pi * u), 800, 4000, .005, .3)); return room(b.x, .2, .4, 3500)
@snd('foes', -17)
def foe_chain(v):
    b = Buf(1.1); b.add(0, click(2, 2500, 10000, .5)); b.add(0, chain(.66, 30, lambda u: .5 + .5 * u, .8, 800)); b.add(0, whoosh(.66, 350, 1300, 700, .5, .7, .9, .8, .7, .8)); b.add(.66, click(4, 1500, 9000, 1.0)); b.add(.66, thump(220, 66, .09, 1.2, .02, 2.2)); b.add(.66, modal(262, IRON, .4)); return room(drive(b.x, 1.2), .25, .45)
S['hook_throw'] = ('foes', 1, -17, foe_chain)
@snd('foes', -18)
def foe_steam(v): d = 1.0; b = Buf(1.05); b.add(0, click(6, 1500, 9000, .7)); x = paint(noise(d), lambda f, t: hump(f, 5200 - 2200 * t, .8) + .4 * hump(f, 1500, .5) + .35 * hump(f, 420, .6)) * 2; b.add(0, x * swell(d, .06, .5, 1.4), 1.0); b.add(0, tone(.8, curve([(0, 880), (.2, 1240), (.8, 780)], .8, True), (1, .3), 30, .01, .05, .5, .07)); b.add(0, creak(.25, 30, 60, RUST, .4, .3)); return room(b.x, .12, .3)
@snd('foes', -16.5)
def foe_call(v): b = Buf(1.25); b.add(0, click(4, 800, 4000, .4)); [b.add(t, modal(196, PLATE, .5)) or b.add(t, thump(190, 70, .08, 1, .02, 2)) for t in (0, .3)]; b.add(0, tone(1.0, curve([(0, 139), (.3, 147), (1, 131)], 1.0, True), (1, .9, .8, .7, .5, .4, .3, .2), 6, .01, .08, .4, .22, .005)); b.add(0, tone(1.0, 'A3', (1, .6, .5, .3), 6, .01, .1, .4, .13, .005)); return room(drive(b.x, 1.2), .32, .7, 3500)
@snd('foes', -18)
def foe_hats(v):
    b = Buf(1.1); b.add(0, click(3, 900, 5000, .4)); b.add(0, whoosh(.5, 700, 2200, 1200, .5, .4, .7, .8, 1.4, .6, 12, .6)); [b.add(.22 + .12 * i, whoosh(.16, 2200, 1600, 800, .4, .7, .5)) for i in range(5)]
    for i in range(5): t = .33 + .12 * i; b.add(t, thump(260 - 14 * i, 120, .03, .9, .012)); b.add(t, click(6, 500, 3500, .7)); b.add(t, modal(300 + 45 * (i * 2 % 5), HOLLOW, .4))
    return room(b.x, .18, .3)
S['king_slam'] = ('foes', 1, -14, lambda v: foe_king())
def foe_king(): b = Buf(1.4); b.add(0, boom(1.35, 42, .9)); b.add(0, modal(110, PLATE, .9)); b.add(0, modal(196, IRON, .4)); b.add(.12, chain(.8, 18, lambda u: (1 - u) ** 1.5, .5, 700)); return room(drive(b.x, 1.8), .3, .8, 3600)
# ---- voices without words: 2 calls, 2 hurt, 1 end for each enemy
def voice(nm, call, hurt, end, db=-20):
    S['v_' + nm] = ('foes', 2, db, call); S['v_%s_hurt' % nm] = ('foes', 2, db, hurt); S['v_%s_end' % nm] = ('foes', 1, db, end)
def on(x): x = x.copy(); c = click(3, 700, 4000, .15 * np.max(np.abs(x))); x[:len(c)] += c; return x
A, O, U_, E_, I_ = [780, 1250, 2700], [480, 850, 2500], [330, 750, 2300], [520, 1800, 2600], [320, 2200, 3000]
def sc(F, k): return [q * k for q in F]
voice('snagling',
    lambda v: on(room(throat(.38, [(0, 330 + 50 * v), (.15, 520), (.38, 400 - 60 * v)], [(0, sc(O, 1.4)), (.18, sc(E_, 1.35)), (.38, sc(U_, 1.4))], .05, .25, 38, .8) + creak(.38, 60, 110, ROPE, .5, .4), .12, .2)),
    lambda v: on(room(throat(.22, [(0, 640 + 80 * v), (.22, 380)], [(0, sc(E_, 1.4)), (.22, sc(O, 1.4))], .06, .3, 45, .7), .12, .2)),
    lambda v: on(room(throat(.7, [(0, 560), (.12, 600), (.7, 190)], [(0, sc(A, 1.3)), (.7, sc(U_, 1.3))], .06, .3, 22, .8) + creak(.7, 90, 18, ROPE, .8, .2), .16, .3)))
def crabtalk(sec, n, f, up):
    b = Buf(sec)
    for i in range(n): t = sec * .8 * i / n + (R(0, .012) if i else 0); b.add(t, modal(f * (1 + up * i / n) * R(.94, 1.06), SHELL, .8)); b.add(t, click(1.5, 2500, 9000, .4)); b.add(t, bubble(R(260, 420), .9, .05, .5))
    return b.x
voice('crab', lambda v: on(crabtalk(.45, 7 + v * 2, 1300, .4) + throat(.45, [(0, 150), (.45, 120)], [(0, O), (.45, U_)], .08, .5, 29, .9, amp=.6)),
    lambda v: on(crabtalk(.24, 3, 1700, -.4) + throat(.24, [(0, 260), (.24, 150)], [(0, A), (.24, O)], .09, .5, 33, .8)),
    lambda v: on(crabtalk(.8, 11, 1800, -.6) + throat(.8, [(0, 230), (.8, 80)], [(0, A), (.8, U_)], .08, .6, 18, .9)))
G1 = [1150, 2100, 3300]
voice('gull', lambda v: on(room(np.concatenate([throat(.2, [(0, 760), (.06, 1180), (.2, 900)], [(0, G1), (.2, sc(G1, .85))], .035, .12, slope=.8), throat(.26, [(0, 700), (.07, 1080 + 90 * v), (.26, 640)], [(0, G1), (.26, sc(G1, .8))], .035, .12, slope=.8)]), .2, .35)),
    lambda v: on(room(throat(.2, [(0, 1350), (.2, 850 - 80 * v)], [(0, G1), (.2, sc(G1, .8))], .06, .25, 60, .6, slope=.8), .16, .25)),
    lambda v: on(room(throat(.75, [(0, 1250), (.15, 1000), (.4, 820), (.75, 380)], [(0, G1), (.75, sc(G1, .6))], .05, .25, 17, .7, slope=.85), .24, .4)))
def iron(x, a=.5): return x + a * fftconvolve(x, modal(173, PLATE, .02))[:len(x)]
voice('winchhand', lambda v: on(room(iron(throat(.55, [(0, 85), (.2, 110 + 12 * v), (.55, 78)], [(0, U_), (.2, O), (.55, U_)], .04, .2, 31, .7, slope=.8) + creak(.55, 45, 90, RUST, .6, .5)), .2, .35)),
    lambda v: on(room(iron(throat(.28, [(0, 175 + 20 * v), (.28, 95)], [(0, A), (.28, O)], .06, .3, 40, .8, slope=.8) + creak(.28, 130, 60, RUST, .9, .2)), .18, .3)),
    lambda v: on(room(iron(throat(1.0, [(0, 150), (1.0, 45)], [(0, A), (1, U_)], .05, .3, 15, .8, slope=.8) + creak(1.0, 80, 12, RUST, 1.0, .2)), .22, .45)))
def hoot(sec, f0, f1, a=.3): return tone(sec, curve([(0, f0), (sec * .3, f1), (sec, f0 * .9)], sec, True), (1, .12), 7, .02, .05, sec * .5, a) + paint(noise(sec), lambda f, t: hump(f, f1 * 1.02, .12)) * a * 3 * swell(sec, .3)
voice('hats', lambda v: on(room(hoot(.65, 294, 392 + 48 * v) + throat(.65, [(0, 140), (.3, 185), (.65, 130)], [(0, O), (.3, A), (.65, O)], .03, .6) + grains(.65, 60, lambda u: np.sin(np.pi * u), 2500, 7000, .003, .3), .22, .4)),
    lambda v: on(room(hoot(.26, 520 + 60 * v, 440) + throat(.26, [(0, 280), (.26, 170)], [(0, A), (.26, O)], .05, .6) + grains(.26, 260, lambda u: 1 - u, 2000, 8000, .002, .5), .18, .3)),
    lambda v: on(room(hoot(1.1, 392, 330, .35) + throat(1.1, [(0, 200), (.3, 220), (1.1, 95)], [(0, A), (1.1, U_)], .04, .7, 9, .3) + grains(1.1, 130, lambda u: (1 - u), 2000, 8000, .002, .5), .28, .5)))
voice('merrigo', lambda v: on(room(throat(.8, [(0, 66), (.35, 88 + 8 * v), (.8, 62)], [(0, U_), (.35, O), (.8, U_)], .03, .12, slope=.75) + creak(.8, 22, 40, TIMBER, 1.1, .5), .22, .45, 3000)),
    lambda v: on(room(throat(.34, [(0, 140 + 14 * v), (.34, 82)], [(0, A), (.34, O)], .05, .2, 26, .6, slope=.8) + creak(.34, 90, 40, TIMBER, 1.3, .2), .2, .35, 3500)),
    lambda v: on(room(throat(1.35, [(0, 120), (.3, 128), (1.35, 42)], [(0, A), (.6, O), (1.35, U_)], .04, .2, 8, .5, slope=.75) + creak(1.35, 50, 9, TIMBER, 1.4, .25), .28, .6, 3000)))
def king(sec, p, F, gr=23, a=.9): return drive(iron(throat(sec, p, F, .035, .18, gr, .6, slope=.62) + .6 * throat(sec, [(t, f * 1.49) for t, f in p], F, .05, .1, gr * .7, .6, slope=.75) + creak(sec, 24, 40, RUST, .5, .5), .7) * 1.4, 1.3) * a
voice('king', lambda v: on(room(king(1.0, [(0, 60), (.35, 78 + 8 * v), (1, 52)], [(0, U_), (.35, A), (1, O)]), .3, .8, 3200)),
    lambda v: on(room(king(.42, [(0, 118 + 14 * v), (.42, 66)], [(0, A), (.42, O)], 34), .25, .5, 3500)),
    lambda v: on(room(king(2.0, [(0, 98), (.3, 104), (2, 33)], [(0, A), (.8, O), (2, U_)], 13) + np.pad(chain(1.2, 9, lambda u: (1 - u), .4, 600), (N(.7), N(.2)))[:N(2)], .34, 1.0, 3000)), -17)
@snd('foes', -13)
def boss_roar(v): b = Buf(2.1); b.add(0, king(1.9, [(0, 62), (.5, 105), (1.1, 98), (1.9, 48)], [(0, U_), (.45, A), (1.2, A), (1.9, O)], 27, 1.0)); b.add(0, thump(170, 48, .2, 1.0, .03, 2.5)); b.add(0, click(6, 600, 5000, .6)); b.add(.1, chain(1.3, 14, lambda u: 1 - u, .3, 650)); return room(b.x, .36, 1.0, 3800)

# =============================================================== STEPS, REWARDS, MENU
def step(f): return f
@snd('ui', -36, 4)
def step_stone(v): p = P(v, .08); b = Buf(.12); b.add(0, click(3, 1200, 6000, .5)); b.add(0, thump(190 * p, 110, .014, .7, .008)); b.add(.002, modal(620 * p, STONE, .5)); b.add(.03, grains(.06, 120, lambda u: 1 - u, 1500, 5000, .003, .3)); return b.x
@snd('ui', -37, 4)
def step_grass(v): p = P(v, .08); b = Buf(.15); b.add(0, thump(150 * p, 95, .014, .6, .008)); b.add(0, click(4, 600, 3000, .3)); b.add(0, grains(.13, 420, lambda u: (1 - u) ** 1.5, 1800, 7000, .002, .8)); return b.x
@snd('ui', -36, 4)
def step_metal(v): p = P(v, .07); b = Buf(.18); b.add(0, click(2, 1800, 8000, .4)); b.add(0, thump(180 * p, 110, .013, .6, .008)); b.add(0, modal(410 * p, [(r, a, t * .3) for r, a, t in IRON], .4)); return b.x
@snd('ui', -36, 4)
def step_wood(v): p = P(v, .08); b = Buf(.13); b.add(0, click(3, 1000, 5000, .35)); b.add(0, thump(170 * p, 100, .016, .7, .008)); b.add(0, modal(265 * p, HOLLOW, .6)); return b.x
S['step'] = ('ui', 4, -36, step_wood)
@snd('ui', -27, 2)
def tap(v): b = Buf(.09); b.add(0, click(1.5, 2500, 9000, .4)); b.add(0, modal(700 * (1 + .06 * v), SHELL, .7)); b.add(0, thump(260, 170, .012, .4, .006)); return b.x
@snd('ui', -24.5)
def button(v): b = Buf(.3); b.add(0, click(2, 2000, 8000, .5)); b.add(0, modal(470, WOOD, .7)); b.add(0, thump(220, 120, .025, .5, .01)); b.add(.015, note('A4', MALLET, .35, .6)); b.add(.03, note('D5', MALLET, .2, .6)); return b.x
@snd('ui', -23.5)
def order(v): b = Buf(.38); b.add(0, click(2, 2000, 8000, .4)); b.add(0, note('A4', PLUCK, .5, .5)); b.add(.07, note('D5', PLUCK, .6, .6)); b.add(0, modal(390, WOOD, .35)); return b.x
@snd('ui', -22.5)
def focus(v): b = Buf(.42); b.add(0, click(2, 2500, 10000, .6)); b.add(0, modal(740, IRON, .25)); b.add(0, modal(430, WOOD, .5)); b.add(.05, note('F#5', MALLET, .5, .7)); return room(b.x, .18, .25)
@snd('ui', -23)
def hull_open(v): b = Buf(.46); b.add(0, click(3, 1200, 6000, .4)); b.add(0, creak(.38, 35, 100, ROPE, 1.1, .6)); b.add(0, whoosh(.44, 700, 2200, 3200, .5, .6, .5, .8)); b.add(.02, tone(.42, curve([(0, 220), (.42, 440)], .42, True), (1, .4, .2), a=.15, r=.15, amp=.15)); return b.x
@snd('ui', -29, 2)
def hull_turn(v): b = Buf(.08); b.add(0, click(1.2, 2500, 9000, .3)); b.add(0, modal(930 + 90 * v, SHELL, .6)); b.add(.012, modal(560, SHELL, .5)); return b.x
@snd('ui', -21)
def hull_set(v): b = Buf(.4); b.add(0, click(3, 1800, 9000, .7)); b.add(0, modal(310, WOOD, .9)); b.add(.045, modal(465, WOOD, .7)); b.add(0, thump(210, 85, .055, .9, .014)); b.add(.045, note('D4', PLUCK, .5, .5)); return room(b.x, .14, .25)
@snd('ui', -24)
def skill_no(v): b = Buf(.26); [b.add(t, modal(f, HOLLOW, .8)) or b.add(t, click(2.5, 900, 4000, .4)) or b.add(t, thump(f * .55, 100, .025, .5)) for t, f in ((0, 300), (.095, 235))]; return b.x
@snd('ui', -23)
def point(v): b = Buf(.4); b.add(0, note('F#5', MALLET, .4, .7)); b.add(.055, note('B5', MALLET, .55, .7)); b.add(0, click(1.5, 3000, 9000, .15)); return b.x
@snd('ui', -22, 3)
def coin(v): b = Buf(.42); f = 2350 * 2 ** ((v - 1) / 12); b.add(0, click(1, 4000, 13000, .4)); b.add(0, modal(f, [(1, 1, .05), (1.52, .7, .06), (2.63, .4, .03)], .45)); b.add(.055, modal(f * 1.335, [(1, 1, .09), (1.52, .6, .07), (2.63, .3, .03)], .5)); return b.x
@snd('ui', -21.5)
def item(v): b = Buf(.6); b.add(0, click(3, 1200, 6000, .4)); b.add(0, modal(420, HOLLOW, .5)); b.add(.03, note('D5', MALLET, .45)); b.add(.09, note('F#5', MALLET, .4)); b.add(.15, note('A5', BELL, .25)); return room(b.x, .22, .4, 6000)
def star_(k):
    def f(v):
        b = Buf(.8 + .25 * k); ns = (('D5', 'A5'), ('F#5', 'D6'), ('A5', 'F#6'))[k - 1]; b.add(0, click(3, 2000, 11000, .5)); b.add(0, thump(200, 80, .05 + .02 * k, .6 + .2 * k, .015)); b.add(0, modal(500, WOOD, .3))
        b.add(.01, note(ns[0], BELL, .4)); b.add(.06, note(ns[1], BELL, .35)); b.add(0, whoosh(.4, 3000, 6500, 5000, .4, .3, .15 * k))
        if k == 3: [b.add(.12 + .05 * i, note(n, GLASS, .16)) for i, n in enumerate(('D6', 'F#6', 'A6', 'D7'))]; [b.add(.06, tone(1.2, n, (1, .5, .3, .15), a=.02, r=1, amp=.14, det=.002)) for n in ('D4', 'A4', 'F#5')]
        return room(b.x, .3, .7, 7000)
    return f
for k in (1, 2, 3): S['star_%d' % k] = ('ui', 1, -19.5 + 1.2 * k, star_(k))
@snd('ui', -16.5)
def level_up(v):
    b = Buf(1.6); b.add(0, click(3, 1500, 9000, .4))
    for i, n in enumerate(('D4', 'F#4', 'A4', 'D5', 'F#5', 'A5')): b.add(i * .06, note(n, PLUCK, .4)); b.add(i * .06, note(n, MALLET, .3))
    b.add(.38, thump(200, 73, .12, 1.1, .02, 2)); [b.add(.38, tone(1.0, n, (1, .7, .5, .35, .2, .1), 5, .003, .02, .7, .12, .002)) for n in ('D4', 'A4', 'D5', 'F#5')]; b.add(.38, note('D6', BELL, .3)); b.add(.3, whoosh(.9, 2000, 6000, 8000, .5, .3, .3)); return room(b.x, .35, .8, 7000)
@snd('ui', -18)
def gear_up(v): b = Buf(1.15); [b.add(t, modal(f, IRON, a)) or b.add(t, click(2.5, 2200, 11000, a * 1.6)) or b.add(t, thump(230, 90, .04, a * 1.6)) for t, f, a in ((0, 620, .35), (.17, 700, .4), (.36, 880, .5))]; b.add(.4, note('A5', BELL, .25)); b.add(.45, note('D6', BELL, .22)); b.add(.36, grains(.4, 80, lambda u: (1 - u) ** 2, 3000, 9000, .003, .5)); return room(b.x, .25, .5, 6500)
@snd('ui', -26, 2)
def page(v): b = Buf(.32); b.add(0, click(2, 2500, 8000, .2)); b.add(0, whoosh(.26, 2500, 4800, 2800, .55, .5, .8, .8, 1.4, .3, 40 + 9 * v, .5)); b.add(.21, click(5, 900, 5000, .5)); return b.x
@snd('ui', -20)
def door(v): b = Buf(.95); b.add(0, click(3, 1200, 6000, .6)); b.add(0, modal(700, IRON, .15)); b.add(.06, creak(.5, 22, 55, TIMBER, 1.1, .6)); b.add(.6, thump(170, 72, .08, 1.1, .02, 2)); b.add(.6, modal(210, WOOD, .8)); b.add(.6, click(4, 900, 5000, .5)); return room(b.x, .28, .5, 3000)
@snd('ui', -25, 2)
def rope_creak(v): b = Buf(.75); b.add(0, creak(.72, 16 + 6 * v, 38, ROPE, 1.2, .5)); b.add(0, creak(.72, 12, 24, TIMBER, .7, .4)); b.add(0, click(3, 900, 4000, .2)); return b.x
@snd('ui', -21)
def lantern_glow(v): b = Buf(1.25); b.add(0, click(2, 2500, 9000, .3)); b.add(0, flame(.5, .2, .3)); [b.add(.03 + .05 * i, tone(1.25, n, (1, .35, .15), 4, .004, .35, .7, .13, .003)) for i, n in enumerate(('D4', 'A4', 'F#5'))]; b.add(.3, note('A5', GLASS, .12)); b.add(.5, note('D6', GLASS, .1)); return room(b.x, .38, .8, 6000)
def call_(k):
    sec = (1.2, 1.7, 2.6)[k]; t1 = (.35, .6, 1.0)[k]; ch = (('D4', 'A4', 'D5'), ('D4', 'A4', 'D5', 'F#5'), ('D3', 'A3', 'D4', 'F#4', 'A4', 'D5', 'A5'))[k]
    def f(v):
        b = Buf(sec); b.add(0, click(3, 1200, 7000, .4)); b.add(0, creak(t1, 25, 80 + 40 * k, ROPE, .7, .9)); b.add(0, riser(t1, 'D3', ('A3', 'D4', 'D5')[k], .35 + .2 * k)); b.add(t1, click(5, 1200, 11000, 1 + .5 * k)); b.add(t1, thump(230, (85, 65, 50)[k], (.07, .11, .2)[k], 1.1 + .5 * k, .025, 2.8)); b.add(t1, crunch(.4, .03 + .03 * k, 300, 3000, 5, .3 + .3 * k))
        for i, n in enumerate(ch): b.add(t1 + .012 * i, note(n, BELL, .26)); b.add(t1, tone(sec - t1, n, (1, .6, .4, .25, .15, .08), 5, .003, .02, (sec - t1) * .8, .05 + .02 * k, .002))
        if k: b.add(t1, whoosh(sec - t1, 4000, 7000, 3500, .5, .15, .25 * k, .5, 1.6, .2))
        if k == 2: [b.add(t1 + .12 + .085 * i, note(n, GLASS, .2)) for i, n in enumerate(('D6', 'F#6', 'A6', 'D7', 'A6', 'F#6', 'D6'))]
        return room(drive(b.x, 1.2), .35, .9, 6500)
    return f
for k, n in enumerate(('call_s', 'call_sr', 'call_ssr')): S[n] = ('ui', 1, (-19, -16.5, -13.5)[k], call_(k))
@snd('ui', -18.5)
def net_splash(v): b = Buf(.9); b.add(0, click(7, 700, 6000, .9)); b.add(0, thump(200, 70, .07, 1.0, .02, 2)); b.add(0, whoosh(.5, 3200, 1900, 700, .8, .06, 1.2, .5, 1.8, .7)); b.add(.08, gloop(.75, 11, .5, 300, 900)); b.add(.12, grains(.6, 90, lambda u: (1 - u) ** 2, 1500, 6000, .003, .4)); return room(b.x, .2, .4)
@snd('ui', -20)
def net_pull(v): b = Buf(1.1); b.add(0, click(3, 900, 4000, .4)); [b.add(t, creak(.28, 40, 120, ROPE, 1.1, .7)) for t in (0, .33, .66)]; [b.add(t + .2, whoosh(.2, 1200, 2400, 1400, .7, .4, .35)) for t in (0, .33, .66)]; b.add(.2, gloop(.8, 8, .35, 300, 800)); return room(b.x, .16, .3)
for nm, f, F in (('low', 130, sc(O, 1)), ('mid', 220, sc(E_, 1.05)), ('high', 370, sc(I_, 1.15))):
    S['talk_blip_' + nm] = ('ui', 3, -29, lambda v, f=f, F=F: throat(.075, [(0, f * (1 + .07 * (v - 1))), (.075, f * (.96 + .05 * v))], [(0, F), (.075, sc(F, 1.05 - .1 * v))], .005, .06, env=[(0, 0), (.006, 1), (.05, .8), (.075, 0)]))
@snd('ui', -15)
def win(v):
    b = Buf(2.4); b.add(0, click(3, 1500, 9000, .4)); [b.add(t, note(n, BELL, .45)) or b.add(t, note(n, PLUCK, .3)) for n, t in (('D5', 0), ('A5', .19), ('F#5', .37))]; b.add(.56, thump(200, 60, .18, 1.4, .025, 2.4)); b.add(.56, note('D4', BELL, .6)); b.add(.56, note('D5', BELL, .5)); b.add(.6, note('A5', BELL, .3))
    [b.add(.56 + i * .025, note(n, PLUCK, .35)) or b.add(.56, tone(1.7, n, (1, .7, .5, .35, .2, .1), 5, .003, .02, 1.3, .1, .002)) for i, n in enumerate(('D4', 'F#4', 'A4', 'D5'))]; b.add(.56, whoosh(1.2, 3500, 6500, 5000, .5, .1, .3)); return room(b.x, .38, 1.0, 6500)
@snd('ui', -18)
def lose(v): b = Buf(2.0); b.add(0, click(3, 700, 4000, .3)); H = (1, .7, .5, .35, .2, .1); [b.add(t, tone(d, n, H, 4, .004, .03, d * .6, .3, .002)) or b.add(t, note(n, PLUCK, .3)) for n, t, d in (('F#4', 0, .45), ('E4', .42, .45), ('D4', .84, 1.3), ('B3', .84, 1.3))]; b.add(.84, thump(150, 55, .16, 1.0, .03, 2.2)); return room(b.x, .38, .9, 3200)
