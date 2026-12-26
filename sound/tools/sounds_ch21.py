"""Sounds of chapter 21 "Slackwater" (file ch21). Same format as sounds_ch20.py: S21[name] = (file, variants, loudness dB, function(variant)). build_ch21.py calculates them.
Everything here is out of doors, so the rooms are small and bright (sky). Five materials carry the chapter: tall grass (grs), wind that has a job (gst), pale driftwood (drf, hollow and dry),
isles that touch (isl: earth, roots, and every plate in the kitchen) and chalk on a board (chk).
Good news are open steps of G major on the small bell (the music of the meadow is in G), bad news is F5 E5, as everywhere. The Drover counts: four low knocks on driftwood, and the fifth one does not come.
The last block copies sounds of older chapters, because a chapter loads only its own file."""
import sounds_ch14 as c14, sounds_ch16 as c16, sounds_ch17 as c17, sounds_ch18 as c18, sounds_ch19 as c19, sounds_ch20 as c20
from sounds_ch20 import *
from sounds_ch14 import CHINA, STOVE
from dsp import *
S21 = {}
def snd(db, n=1, name=None):
    def d(f): S21[name or f.__name__] = ('ch21', n, db, f); return f
    return d
DRIFT = [(1, 1, .09), (1.71, .7, .06), (2.92, .5, .035), (4.6, .28, .02), (7.4, .12, .01)]                             # wood that was in the clouds for years: dry and hollow
TURF = [(1, 1, .16), (1.4, .7, .11), (2.2, .4, .07), (3.7, .2, .04)]                                                 # an isle, knocked on
def sky(x, a=.12, s=1.1): return room(x, a, s, 5200, .018)                                                           # a meadow with nothing around it
def far(x, a=.3, s=2.4): return room(x, a, s, 2900, .07)                                                             # between big isles
def grs(sec, a=1.0, r=9, k=.4, lo=1100, hi=8200): return a * (rustle(sec, lo, hi, r, 1.3, k) + .4 * bp(noise(sec), 2600, 9500) * swell(sec, k))   # tall grass
def gst(sec, a=1.0, f0=300, fm=1300, f1=420, k=.45): return a * (whoosh(sec, f0, fm, f1, .5, k, 1.3, flutter=7, fl_d=.35) + .22 * tone(sec, curve([(0, f0 * 1.4), (sec * k, fm * .8), (sec, f1 * 1.2)], sec, True), (1, .15), 5, .02, sec * .35, sec * .5, .5))   # wind with a whistle in it
def drf(b, t, f=230, a=1.0): b.add(t, modal(f, DRIFT, 1.1 * a)); b.add(t, click(2.2, 900, 5200, .5 * a)); b.add(t, thump(f * .8, f * .42, .03, .7 * a))
def isl(b, t, a=1.0, f=58): b.add(t, thump(f * 2, f * .7, .2, 1.6 * a, .05, 2.2)); b.add(t, lp(noise(.8), 260) * dec(.8, .19) * 1.3 * a); b.add(t, modal(f * 1.9, TURF, .8 * a)); b.add(t, crunch(.3, .08, 240, 2600, 5, .8 * a)); b.add(t + .02, creak(.5, 40, 14, ROPE, .8 * a, .2))
def plates(b, t, n=6, a=.5): [b.add(t + R(0, .4), modal(R(900, 2300), CHINA, R(.4, 1) * a)) for _ in range(n)]
def chk(sec, a=1.0, k=.5): x = grains(sec, 210, lambda u: np.sin(np.pi * np.clip(u, 0, 1)) ** .5, 1700, 6800, .0022, 1.2); return a * (x + .3 * bp(noise(sec), 2300, 5200) * swell(sec, k) + .05 * tone(sec, curve([(0, 1900), (sec, 2300)], sec, True), (1, .3), 0, 0, .03, .05, .6))
def rain_(sec, a=1.0, k=.4): return a * (bp(noise(sec), 1200, 9000) * .5 * swell(sec, k) + grains(sec, 120, lambda u: np.sin(np.pi * np.clip(u, 0, 1)) + .1, 1500, 7000, .003, .8))
def drops(b, t, n=4, sec=.4, a=.6): [b.add(t + R(0, sec), bubble(R(500, 1300), R(1.3, 1.8), R(.03, .06), R(.5, 1) * a)) for _ in range(n)]
def crier(sec, p, F, a=1.0): x = girl(sec, p, F); return a * 1.5 * (bp(hollow(x, (640, 1480, 2650), .7), 420, 4600) + .35 * x)   # Junia in her tin horn
def grsv(sec, p, F, a=1.0): x = throat(sec, p, F, .08, .85, 0, .3, slope=.8); return a * (hp(x, 300) + .5 * grs(sec, .5, 16))      # a voice made of grass
def drov(sec, p, F, a=1.0): x = throat(sec, p, F, .06, .9, 13, .28, slope=.95); return a * (hollow(x, (130, 340, 700), .6) + .5 * bp(noise(sec), 260, 1500) * swell(sec, .5))   # a man who is more weather than man
def acrv(sec, p, F, a=1.0): x = throat(sec, p, F, .03, .3, 0, .3, slope=1.0); return a * hollow(x, (110, 270, 610), .72)              # a house that says hello
def rusv(sec, p, F, a=1.0): x = throat(sec, p, F, .02, .2, 0, .3, slope=.6); return a * hp(x, 260)                                    # a very small animal
def dwv(b, t, L, a=1.0): [b.add(t + i * g, modal(f, DRIFT, a)) for i, (f, g) in enumerate(L)]
# =============================================================== the four of the Slack Isles
@snd(-20, 3)
def tuss_crouch(v): b = Buf(.8); b.add(0, grs(.6, .9, 14, .25)); b.add(.1, grsv(.2, [(0, (390, 430, 350)[v]), (.2, 330)], [(0, U_), (.2, HM)], .4)); return sky(b.x)
@snd(-14, 2)
def tuss_falls(v): b = Buf(1.5); [(b.add(.07 * i, thump(R(110, 170), 60, .05, R(.5, .9))), b.add(.07 * i, grs(.3, .7, 18, .1)), b.add(.07 * i + .02, grsv(.16, [(0, R(420, 560)), (.16, R(260, 330))], [(0, I_), (.16, U_)], .4))) for i in range(6)]; bell_(b, .3, (('G5', 'B5', 'D6'), ('B5', 'D6', 'G6'))[v], .1, .7); return sky(b.x)
@snd(-15, 2)
def tuss_jump(v): b = Buf(1.0); [(b.add(R(0, .12), whoosh(.3, 500, 1900, 900, .5, .4, .7)), b.add(R(.02, .14), grsv(.2, [(0, R(330, 420)), (.2, R(560, 720))], [(0, U_), (.2, I_)], .4))) for _ in range(5)]; b.add(.3, grs(.5, 1.0, 20, .2)); [b.add(.32 + R(0, .12), thump(R(120, 170), 60, .05, .8)) for _ in range(4)]; return sky(b.x)
@snd(-22, 2)
def tuss_hides(v): b = Buf(1.0); b.add(0, grs(.8, .7, 6, .3)); b.add(.25, grsv(.24, [(0, (520, 560)[v]), (.24, 410)], [(0, HM), (.24, HM)], .3)); return sky(b.x)
@snd(-15, 2)
def shoo_push(v): b = Buf(1.4); b.add(0, gst(.9, 1.1, 300, (1500, 1700)[v], 420, .3)); b.add(.08, grs(.9, .9, 12, .2)); [b.add(.12 + .09 * i, thump(120 - 6 * i, 60, .04, .6)) for i in range(4)]; b.add(.02, bp(hollow(noise(.5), (900, 1800), .6), 700, 2600) * swell(.5, .3) * .8); return sky(b.x)
@snd(-15, 2)
def drift_falls(v): b = Buf(1.4); [drf(b, .08 * i + R(0, .03), (300, 240, 270, 190, 330, 160, 210)[i] * (1, 1.08)[v], .9 - .07 * i) for i in range(7)]; b.add(0, creak(.4, 40, 16, ROPE, .8, .2)); return sky(b.x)
@snd(-16, 2)
def drift_stands(v): b = Buf(1.6); [drf(b, .13 * i, (160, 200, 180, 240, 220, 300)[i] * (1, 1.07)[v], .5 + .07 * i) for i in range(6)]; b.add(.1, creak(1.1, 12, 34, TIMBER, .9, .8)); b.add(.9, acrv(.4, [(0, 165), (.4, (208, 196)[v])], [(0, HM), (.4, A)], .4)); return sky(b.x)
@snd(-15)
def drift_stays(v): b = Buf(1.6); drf(b, 0, 180, 1.1); drf(b, .12, 140, .8); b.add(.1, creak(.5, 30, 8, TIMBER, .9, .2)); b.add(.2, grs(.6, .5, 6, .3)); bell_(b, .35, ('G5', 'D6'), .12, .7); return sky(b.x)
@snd(-18, 2)
def shower_comes(v): b = Buf(1.7); b.add(0, rain_(1.5, .9, .35)); drops(b, .1, 9, .9, .7); b.add(.1, tone(1.0, curve([(0, (392, 370)[v]), (1.0, 294)], 1.0, True), (1, .3), 5, .02, .3, .5, .16)); return sky(b.x)
@snd(-17, 2)
def shower_wet(v): b = Buf(1.0); wat(b, 0, .6, .6); drops(b, .05, 6, .4, .8); bad(b, .25, .3); return sky(b.x)
@snd(-20)
def shower_ends(v): b = Buf(1.5); b.add(0, rain_(.9, .5, .1)); drops(b, .4, 4, .6, .7); bell_(b, .5, ('B5', 'D6'), .11, .4); return sky(b.x)
# =============================================================== 21-1 a gate that comes past, 21-2 the streets
@snd(-16, 2)
def wgate_comes(v): b = Buf(2.0); b.add(0, creak(.9, 9, 22, TIMBER, 1.0, .6)); drf(b, .7, (330, 350)[v], .8); [b.add(.8 + .16 * i, note(n, SMALLB, .5)) for i, n in enumerate(('D6', 'G5', 'D6'))]; b.add(.2, gst(1.2, .5)); return sky(b.x)
@snd(-13)
def wgate_used(v): b = Buf(2.2); b.add(0, modal(700, STAFF, .7)); b.add(.06, creak(.5, 24, 60, TIMBER, 1.1, .5)); drf(b, .5, 220, 1.0); b.add(.2, grs(1.0, .8, 12, .3)); bell_(b, .4, ('G5', 'B5', 'D6', 'G6'), .11, .9); return sky(b.x)
@snd(-19)
def wgate_gone(v): b = Buf(1.7); b.add(0, creak(1.0, 22, 7, TIMBER, 1.0, .3)); drf(b, .75, 180, .7); b.add(.2, gst(1.2, .5, 500, 700, 260)); bad(b, .5, .3); return sky(b.x)
@snd(-16, 2)
def street_part(v): b = Buf(1.8); b.add(0, creak(.9, 14, 40, ROPE, 1.3, .4)); b.add(.1, crunch(.5, .2, 200, 1800, 4, .8)); b.add(.3, gst(1.2, .8, 260, 700, 300, .5)); [b.add(R(.2, .9), modal(R(170, 340), STONE, R(.2, .5))) for _ in range(6)]; return sky(b.x)
@snd(-14, 2)
def street_meet(v): b = Buf(1.6); isl(b, 0, .8, (62, 56)[v]); plates(b, .05, 5, .45); b.add(.3, creak(.6, 30, 10, TIMBER, .7, .2)); bell_(b, .3, ('D5', 'G5'), .1, .4); return sky(b.x)
@snd(-14, 2)
def street_fall(v): b = Buf(1.5); b.add(0, man(.5, [(0, (330, 294)[v]), (.5, 165)], [(0, A), (.5, U_)]) * .7); b.add(0, whoosh(.8, 900, 700, 260, .6, .3, 1.0)); b.add(.45, thump(100, 46, .07, 1.0)); b.add(.46, grs(.4, .8, 16, .1)); bad(b, .5, .5); return sky(b.x)
@snd(-12, 3)
def junia_shout(v):   # three streets, three tunes
    L = ([(.26, (440, 440), (I_, I_)), (.2, (392, 392), (I_, HM)), (.6, (523, 494), (I_, I_))], [(.24, (392, 440), (O, O)), (.22, (440, 392), (E_, E_)), (.62, (587, 523), (A, A))], [(.2, (494, 494), (U_, U_)), (.2, (440, 494), (A, A)), (.7, (659, 587), (E_, I_))])[v]
    b = Buf(2.4); x = cat(*[q for s, p, F in L for q in (crier(s, [(0, p[0]), (s, p[1])], [(0, F[0]), (s, F[1])]), .035)]); b.add(0, x); b.add(.42, .3 * lp(x, 2400)); b.add(.84, .14 * lp(x, 1600)); return sky(b.x, .2, 1.6)
@snd(-14)
def junia_done(v): b = Buf(1.8); b.add(0, crier(.5, [(0, 494), (.2, 587), (.5, 740)], [(0, A), (.2, A), (.5, I_)], .8)); bell_(b, .2, ('G5', 'B5', 'D6'), .12, .8); plates(b, .5, 3, .3); return sky(b.x)
@snd(-14)
def junia_hit(v): b = Buf(1.3); b.add(0, modal(520, TINM, .9)); b.add(.02, girl(.4, [(0, 587), (.4, 370)], [(0, A), (.4, U_)], .8)); b.add(.2, grs(.4, .6, 14, .2)); bad(b, .35, .6); return sky(b.x)
# =============================================================== 21-3 the Friendly Acre
@snd(-14, 2)
def acre_comes(v): b = Buf(2.6); b.add(0, lp(noise(2.4), 210) * swell(2.4, .8) * 2.0); b.add(.1, acrv(1.0, [(0, 98), (.5, (147, 139)[v]), (1.0, 131)], [(0, HM), (.5, A), (1.0, O)], .8)); b.add(.6, creak(1.6, 8, 26, ROPE, 1.2, .9)); [b.add(.3 + .28 * i, steam_(.3, .4, .2)) for i in range(5)]; return far(b.x)
@snd(-10.5, 2)
def acre_bump(v): b = Buf(2.6); isl(b, 0, 1.2, (50, 46)[v]); isl(b, .09, .6, 70); plates(b, .05, 12, .7); b.add(.12, modal(392, GLASS, .7)); b.add(.3, acrv(.5, [(0, 165), (.5, 98)], [(0, O), (.5, HM)], .6)); b.add(.5, creak(.9, 26, 8, TIMBER, .8, .2)); return far(b.x)
@snd(-12, 2)
def acre_soft(v): b = Buf(2.4); b.add(0, lp(thump(80, 36, .26, 1.6), 400)); b.add(0, grs(1.0, 1.4, 12, .15, 700, 5200)); b.add(.1, acrv(.6, [(0, 147), (.3, (196, 208)[v]), (.6, 175)], [(0, HM), (.3, A), (.6, I_)], .7)); drf(b, .4, 260, .5); bell_(b, .4, ('G5', 'B5', 'D6'), .13, .8); return far(b.x, .2, 1.8)
@snd(-17)
def acre_back(v): b = Buf(2.2); b.add(0, creak(1.4, 20, 7, ROPE, 1.1, .3)); b.add(.1, acrv(.9, [(0, 147), (.9, 87)], [(0, O), (.9, HM)], .8)); b.add(.4, lp(noise(1.6), 200) * swell(1.6, .2) * 1.5); [b.add(.5 + .3 * i, steam_(.24, .3, .2)) for i in range(4)]; return far(b.x)
@snd(-11)
def acre_number(v): b = Buf(3.8); [(b.add(.18 * i, modal(880, STAFF, .8)), b.add(.18 * i, thump(240, 120, .02, .7))) for i in range(3)]; b.add(.7, crier(.9, [(0, 494), (.3, 587), (.9, 740)], [(0, A), (.3, E_), (.9, A)], .7)); bell_(b, .9, ('G5', 'B5', 'D6', 'G6', 'B6'), .14, 1.0); b.add(1.2, acrv(1.6, [(0, 98), (.5, 147), (1.6, 196)], [(0, HM), (.5, A), (1.6, A)], .8)); [b.add(1.5 + .16 * i, steam_(.24, .5, .2)) for i in range(8)]; return far(b.x, .26, 2.2)
# =============================================================== 21-4 tall grass and white chalk, 21-5 the isles close
@snd(-16, 3)
def grass_cut(v): b = Buf(.8); b.add(0, whoosh(.24, 900, 3000, 1500, .5, .5, 1.1)); b.add(.06, bp(noise(.09), 2200, 9000) * dec(.09, .02) * 1.6); b.add(.08, grs(.5, 1.0, 20, .1)); b.add(.1, modal((830, 930, 740)[v], BLADE, .16)); return sky(b.x)
@snd(-13)
def chalk_found(v): b = Buf(1.6); b.add(0, modal(1300, WOOD, .9)); b.add(.02, chk(.16, .8)); b.add(.1, modal(1960, WOOD, .5)); bell_(b, .14, ('B5', 'D6', 'G6'), .1, .9); return sky(b.x)
@snd(-15, 2)
def isle_shakes(v): b = Buf(2.0); b.add(0, lp(noise(1.8), 170) * swell(1.8, .7) * 2.4); b.add(.1, creak(1.5, 9, 40, ROPE, 1.2, .9)); [b.add(R(.1, 1.5), modal(R(160, 330), STONE, R(.2, .5))) for _ in range(9)]; bad(b, .2, .3); return far(b.x, .2, 1.8)
@snd(-10, 2)
def isle_crash(v): b = Buf(2.4); isl(b, 0, 1.4, (46, 42)[v]); isl(b, .11, .8, 60); [b.add(R(.05, .9), modal(R(120, 300), STONE, R(.3, .8))) for _ in range(14)]; b.add(.1, grs(1.2, .9, 9, .1, 500, 4200)); b.add(.2, creak(.9, 36, 8, TIMBER, 1.2, .1)); return far(b.x)
# =============================================================== 21-6 the Big Rustle
@snd(-15, 2)
def bush_cut(v): b = Buf(1.1); b.add(0, whoosh(.26, 800, 2600, 1300, .5, .5, 1.2)); b.add(.05, grs(.8, 1.5, 22, .1, 700, 7000)); b.add(.1, creak(.24, 60, 24, TIMBER, .8, .3)); b.add(.2, rusv(.14, [(0, 880), (.14, (740, 700)[v])], [(0, I_), (.14, U_)], .3)); return sky(b.x)
@snd(-12)
def rustle_found(v): b = Buf(1.8); b.add(0, grs(.7, 1.3, 22, .1, 600, 7000)); b.add(.12, rusv(.4, [(0, 988), (.12, 1319), (.4, 880)], [(0, I_), (.12, I_), (.4, U_)], .7)); bell_(b, .4, ('D5', 'G5', 'B5', 'D6'), .11, .8); return sky(b.x)
@snd(-15, 2)
def rustle_runs(v): b = Buf(1.4); b.add(0, grs(1.2, 1.5, 26, .5, 500, 6500)); [b.add(.09 * i, thump(R(80, 110), 45, .05, .6)) for i in range(11)]; b.add(0, whoosh(1.2, 220, 900, 500, .6, .7, .9)); return sky(b.x)
@snd(-14, 2)
def rustle_jumps(v): b = Buf(1.9); b.add(0, grs(.5, 1.2, 20, .1, 500, 6000)); b.add(.1, whoosh(1.0, 700, 300, 900, .6, .7, 1.1)); b.add(1.1, thump(84, 38, .2, 1.6)); b.add(1.1, grs(.6, 1.5, 24, .05, 400, 5200)); b.add(1.1, lp(noise(.5), 240) * dec(.5, .13) * 1.3); return sky(b.x)
@snd(-15)
def grass_flat(v): b = Buf(1.9); b.add(0, gst(1.6, 1.2, 420, 900, 200, .2)); b.add(0, grs(1.5, 1.2, 7, .15, 900, 7600)); bell_(b, .6, ('G5', 'D6'), .12, .5); return sky(b.x)
@snd(-13)
def rustle_small(v): b = Buf(2.4); b.add(0, grs(.8, 1.0, 14, .1)); b.add(.4, rusv(.24, [(0, 1175), (.24, 1319)], [(0, I_), (.24, I_)], .6)); b.add(.75, rusv(.3, [(0, 1175), (.3, 784)], [(0, I_), (.3, U_)], .6)); [b.add(1.2 + .1 * i, thump(300, 160, .015, .4)) for i in range(6)]; bell_(b, 1.1, ('B5', 'G5'), .16, .5); return sky(b.x)
@snd(-13)
def nonie_comes(v): b = Buf(2.6); [b.add(.17 * i, thump(190, 90, .025, .7)) for i in range(6)]; b.add(.1, grs(1.0, .9, 10, .5)); b.add(.9, girl(.7, [(0, 440), (.2, 523), (.7, 392)], [(0, HM), (.2, A), (.7, I_)], .7)); b.add(1.5, rusv(.3, [(0, 1047), (.3, 880)], [(0, HM), (.3, HM)], .5)); bell_(b, 1.4, ('G5', 'B5', 'D6', 'G6'), .14, .8); return sky(b.x)
# =============================================================== 21-7 three signposts
@snd(-17, 2)
def sign_turns(v): b = Buf(1.0); b.add(0, creak(.6, 14, 34, TIMBER, 1.2, .5)); drf(b, .5, (260, 280)[v], .6); return sky(b.x)
@snd(-12)
def sign_right(v): b = Buf(1.7); drf(b, 0, 320, 1.1); drf(b, .1, 480, .7); b.add(0, creak(.3, 40, 20, TIMBER, .7, .3)); bell_(b, .14, ('G5', 'B5', 'D6'), .11, .9); return sky(b.x)
@snd(-10.5)
def signs_all(v): b = Buf(3.4); [drf(b, .16 * i, f, 1.0) for i, f in enumerate((240, 300, 360))]; bell_(b, .5, ('G5', 'B5', 'D6', 'G6', 'B6'), .14, 1.0); b.add(.6, gst(2.0, .9, 260, 900, 1500, .7)); b.add(.7, tone(2.0, 196, (1, .5, .3, .2), 4, .006, .5, .9, .35)); b.add(.7, tone(2.0, 294, (1, .4, .2), 4, .006, .6, .9, .25)); return far(b.x, .24, 2.2)
@snd(-15, 2)
def gust_turns(v): b = Buf(1.8); b.add(0, gst(1.3, 1.3, 260, (1500, 1300)[v], 400, .4)); b.add(.2, grs(1.1, 1.0, 9, .3)); b.add(.4, creak(.6, 34, 12, TIMBER, 1.0, .3)); drf(b, 1.0, 210, .6); bad(b, .8, .35); return sky(b.x)
# =============================================================== 21-8 Nell draws
@snd(-17, 3)
def chalk_map(v): b = Buf(1.4); b.add(0, chk((.5, .7, .36)[v], 1.2)); b.add((.6, .8, .46)[v], chk(.2, 1.1)); b.add((.86, 1.06, .7)[v], modal(1240, WOOD, .5)); return sky(b.x)
@snd(-15)
def chalk_stops(v): b = Buf(1.2); b.add(0, chk(.14, 1.4)); b.add(.12, modal(1650, WOOD, .8)); [b.add(.24 + .07 * i, modal(1400 + 300 * i, WOOD, .5)) for i in range(3)]; b.add(.2, girl(.3, [(0, 392), (.3, 311)], [(0, O), (.3, HM)], .5)); bad(b, .4, .4); return sky(b.x)
@snd(-15)
def chalk_wet(v): b = Buf(1.4); wat(b, 0, .6, .7); drops(b, .1, 6, .5, .7); b.add(.1, chk(.3, .5)); b.add(.3, girl(.36, [(0, 440), (.36, 294)], [(0, A), (.36, U_)], .5)); bad(b, .4, .5); return sky(b.x)
@snd(-10.5)
def map_done(v): b = Buf(3.2); b.add(0, chk(.6, 1.3)); b.add(.6, modal(1240, WOOD, 1.0)); bell_(b, .7, ('G5', 'B5', 'D6', 'G6', 'D6', 'G6'), .13, 1.0); b.add(.9, girl(.5, [(0, 440), (.2, 523), (.5, 659)], [(0, A), (.2, A), (.5, I_)], .6)); [b.add(1.5 + .5 * i, modal(2200, DIALM, .4)) for i in range(3)]; return sky(b.x, .18, 1.6)
@snd(-13, 2)
def isles_press(v): b = Buf(3.0); b.add(0, lp(noise(2.8), 180) * swell(2.8, .6) * 2.4); b.add(.1, creak(2.4, 7, 20, ROPE, 1.4, .6)); b.add(.4, creak(1.8, 5, 14, TIMBER, 1.2, .6)); [b.add(R(.2, 2.4), modal(R(120, 260), STONE, R(.2, .6))) for _ in range(12)]; bad(b, .2, .4); return far(b.x)
# =============================================================== 21-9 the Drover
@snd(-11, 2)
def drov_counts(v):   # one, two, three, four; and no five
    b = Buf(3.6); [(drf(b, .42 * i, (110, 123, 131, 147)[i], 1.1), b.add(.42 * i, thump(70, 38, .1, .9)), b.add(.42 * i + .02, drov(.3, [(0, (98, 110, 117, 131)[i] * (1, 1.06)[v]), (.3, (104, 116, 124, 123)[i])], [(0, (U_, U_, I_, O)[i]), (.3, (HM, U_, I_, O)[i])], .7))) for i in range(4)]; b.add(1.7, gst(1.6, .6, 240, 420, 180, .4)); return far(b.x)
@snd(-13)
def drov_four(v): b = Buf(2.6); drf(b, 0, 147, 1.2); b.add(0, thump(80, 40, .12, 1.0)); b.add(.2, drov(1.2, [(0, 131), (.5, 147), (1.2, 98)], [(0, O), (.5, O), (1.2, HM)], .9)); bell_(b, .5, ('G5', 'D6'), .14, .5); return far(b.x)
@snd(-13)
def drov_looks(v): b = Buf(3.0); b.add(0, drov(1.6, [(0, 110), (.7, 156), (1.6, 131)], [(0, HM), (.7, I_), (1.6, I_)], .9)); b.add(.2, gst(2.2, .8, 240, 800, 300, .4)); b.add(.4, grs(1.8, .7, 5, .4)); bell_(b, .8, ('B5', 'G5'), .2, .45); return far(b.x)
@snd(-13)
def drov_isle(v): b = Buf(2.6); b.add(0, lp(noise(2.2), 200) * swell(2.2, .5) * 2.0); b.add(.1, creak(1.4, 10, 30, ROPE, 1.1, .7)); b.add(.3, drov(1.0, [(0, 147), (1.0, 110)], [(0, A), (1.0, HM)], .7)); isl(b, 1.5, .5, 60); return far(b.x)
@snd(-12)
def drov_whistle(v): b = Buf(2.4); f = curve([(0, 880), (.3, 1319), (.5, 1175), (.9, 1760), (1.3, 1480)], 1.3, True); b.add(0, tone(1.3, f, (1, .12, .05), 6, .01, .03, .3, .8)); b.add(0, bp(noise(1.3), 1100, 3600) * swell(1.3, .4) * .3); b.add(1.0, gst(1.2, .9, 400, 1400, 500, .5)); return far(b.x, .36, 2.6)
@snd(-12)
def drov_kneels(v): b = Buf(3.0); b.add(0, creak(1.2, 12, 5, TIMBER, 1.4, .5)); b.add(0, grs(1.6, 1.3, 6, .5, 700, 6000)); isl(b, 1.1, .8, 48); b.add(.3, drov(1.6, [(0, 123), (.8, 131), (1.6, 82)], [(0, A), (.8, O), (1.6, HM)], .8)); return far(b.x)
@snd(-12)
def drov_lifts(v): b = Buf(2.0); b.add(0, gst(1.4, 1.2, 200, 700, 1700, .7)); b.add(.1, grs(1.2, 1.0, 9, .4)); b.add(.2, drov(.8, [(0, 98), (.8, 175)], [(0, HM), (.8, A)], .8)); b.add(.3, man(.4, [(0, 262), (.4, 392)], [(0, A), (.4, U_)]) * .3); return far(b.x)
@snd(-12)
def noon_comes(v): b = Buf(6.0); [b.add(.62 * i, note('G4', BELL, .8)) for i in range(4)]; b.add(.4, tone(4.6, 196, (1, .4, .2, .1), 3, .005, 1.4, 1.8, .3)); b.add(.6, tone(4.4, 247, (1, .3, .15), 3, .005, 1.6, 1.8, .2)); b.add(.8, tone(4.2, 294, (1, .3, .1), 3, .005, 1.8, 1.8, .2)); b.add(1.0, gst(3.0, .5, 240, 500, 300, .5)); bell_(b, 2.8, ('D6', 'G6'), .3, .4); return far(b.x, .32, 2.8)
@snd(-13)
def winnie_waves(v): b = Buf(3.2); b.add(0, girl(.3, [(0, 330), (.3, 370)], [(0, U_), (.3, U_)], .7)); b.add(.34, girl(.5, [(0, 392), (.2, 440), (.5, 330)], [(0, A), (.2, A), (.5, A)], .7)); b.add(1.1, throat(.5, [(0, 370), (.5, 330)], [(0, E_), (.5, E_)], .1, .3, 24, .5, slope=.8) * .5); [b.add(.3 + .22 * i, note('B5' if i % 2 else 'D6', SMALLB, .3)) for i in range(5)]; return far(b.x, .24, 2.0)
@snd(-9.5)
def flock_rests(v): b = Buf(7.6); [drf(b, .34 * i, f, .8) for i, f in enumerate((110, 123, 131, 147, 165))]; b.add(.9, thump(60, 34, .3, .8)); b.add(1.7, drov(2.4, [(0, 110), (.8, 131), (2.4, 73)], [(0, I_), (.8, A), (2.4, HM)], .8)); [b.add(1.9 + .1 * i, tone(4.6 - .2 * i, f, (1, .4, .2), 3, .005, 1.2, 2.2, .17)) for i, f in enumerate((98, 147, 196, 247, 294))]; b.add(2.6, gst(4.2, .9, 300, 700, 200, .3)); b.add(2.6, grs(4.0, .9, 4, .3)); bell_(b, 1.9, ('G5', 'B5', 'D6', 'G6', 'B6', 'D7'), .22, 1.0); return far(b.x, .4, 3.6)
# =============================================================== attacks
@snd(-14, 2)
def foe_alltogether(v): b = Buf(1.4); [b.add(.12 * i, grsv(.2, [(0, (330, 350)[v] + 40 * i), (.2, 440 + 40 * i)], [(0, U_), (.2, I_)], .45)) for i in range(4)]; b.add(0, grs(1.0, 1.0, 14, .7)); b.add(.4, whoosh(.7, 400, 1500, 800, .5, .7, 1.0)); return sky(b.x)
@snd(-14, 2)
def foe_kneehigh(v): b = Buf(1.1); b.add(0, grs(.9, 1.2, 26, .6)); [b.add(.07 * i, thump(R(120, 160), 60, .03, .6)) for i in range(10)]; b.add(.05, grsv(.34, [(0, (440, 470)[v]), (.34, 620)], [(0, I_), (.34, I_)], .5)); return sky(b.x)
@snd(-14, 2)
def foe_offyougo(v): b = Buf(1.4); b.add(0, gst(1.2, 1.4, 260, (1700, 1500)[v], 700, .7)); b.add(.1, bp(hollow(noise(.8), (820, 1700, 3000), .7), 600, 4200) * swell(.8, .7) * 1.0); b.add(.2, grs(.9, .7, 12, .7)); return sky(b.x)
@snd(-14, 2)
def foe_roundup(v): b = Buf(1.9); [b.add(.24 * i, whoosh(.36, 420 + 50 * i, 1300 + 120 * i, 500, .5, .5, .8 + .1 * i)) for i in range(6)]; b.add(0, tone(1.6, curve([(0, 440), (1.6, (880, 830)[v])], 1.6, True), (1, .12), 9, .03, .3, .2, .22)); b.add(.1, grs(1.6, .8, 16, .7)); return sky(b.x)
@snd(-14, 2)
def foe_longerarm(v): b = Buf(1.4); b.add(0, creak(.6, 14, 44, TIMBER, 1.1, .8)); drf(b, .1, (190, 175)[v], .7); b.add(.4, whoosh(.7, 260, 1100, 480, .6, .7, 1.2)); return sky(b.x)
@snd(-14, 2)
def foe_itsownleg(v): b = Buf(1.4); drf(b, 0, (240, 262)[v], .9); b.add(.02, modal(500, WOOD, .7)); b.add(.1, creak(.4, 40, 80, ROPE, .8, .6)); drf(b, .24, 300, .7); b.add(.5, whoosh(.6, 300, 1500, 600, .6, .7, 1.2)); return sky(b.x)
@snd(-14, 2)
def foe_wrongwayup(v): b = Buf(1.6); [drf(b, .13 * i, (180, 260, 210, 310)[i] * (1, 1.08)[v], .8) for i in range(4)]; b.add(.2, creak(.8, 12, 40, TIMBER, .9, .7)); b.add(.6, whoosh(.7, 900, 400, 1200, .6, .6, 1.1)); return sky(b.x)
@snd(-15, 2)
def foe_fatdrops(v): b = Buf(1.4); b.add(0, bp(noise(.6), 500, 2200) * swell(.6, .4) * .6); [b.add(.35 + .2 * i, bubble((620, 580)[v] - 70 * i, 1.6, .09, 1.2)) for i in range(3)]; b.add(.2, rain_(1.0, .5, .6)); return sky(b.x)
@snd(-15, 2)
def foe_personalrain(v): b = Buf(1.9); b.add(0, tone(.9, curve([(0, (494, 466)[v]), (.9, 330)], .9, True), (1, .3, .1), 5, .02, .1, .4, .25)); b.add(.2, rain_(1.6, 1.1, .8)); drops(b, .4, 10, 1.1, .7); return sky(b.x)
@snd(-10.5, 2)
def foe_hello21(v): b = Buf(2.4); b.add(0, acrv(1.0, [(0, 110), (.3, (165, 156)[v]), (1.0, 196)], [(0, HM), (.3, E_), (1.0, O)], 1.0)); b.add(.1, lp(noise(2.0), 220) * swell(2.0, .85) * 2.2); b.add(.5, creak(1.6, 9, 30, ROPE, 1.0, .9)); [b.add(.2 + .2 * i, steam_(.2, .5, .2)) for i in range(7)]; return far(b.x)
@snd(-10, 2)
def foe_bighello(v): b = Buf(3.0); b.add(0, acrv(1.7, [(0, 98), (.6, (175, 165)[v]), (1.7, 233)], [(0, HM), (.6, E_), (1.7, O)], 1.1)); b.add(0, lp(noise(2.8), 240) * swell(2.8, .9) * 2.6); b.add(.4, whoosh(2.2, 140, 520, 900, .7, .9, 1.3)); b.add(.4, creak(2.2, 7, 36, ROPE, 1.1, .95)); plates(b, 1.6, 6, .4); return far(b.x)
@snd(-11.5, 2)
def foe_hedgehug(v): b = Buf(1.9); b.add(0, acrv(.7, [(0, 131), (.7, (165, 175)[v])], [(0, HM), (.7, U_)], .8)); b.add(.1, grs(1.5, 1.7, 16, .75, 500, 6000)); b.add(.2, creak(1.2, 14, 44, TIMBER, 1.0, .8)); return far(b.x, .2, 1.6)
@snd(-12, 2)
def foe_chimneycough(v): b = Buf(1.9); [(b.add(.32 * i, acrv(.16, [(0, (165, 156)[v] - 10 * i), (.16, 110)], [(0, A), (.16, HM)], .9)), b.add(.32 * i + .06, lp(thump(150, 60, .06, 1.0), 900)), b.add(.32 * i + .06, steam_(.4, .9, .1))) for i in range(3)]; return far(b.x, .2, 1.6)
@snd(-11.5, 2)
def foe_sthruns(v): b = Buf(1.6); b.add(0, throat(.8, [(0, 82), (.8, (123, 116)[v])], [(0, U_), (.8, A)], .1, .5, 28, .5, slope=1.0) * .8); b.add(0, grs(1.4, 1.7, 26, .8, 400, 6000)); [b.add(.09 * i, thump(R(80, 105), 42, .05, .5 + .04 * i)) for i in range(13)]; return sky(b.x)
@snd(-11.5, 2)
def foe_sthjumps(v): b = Buf(1.9); b.add(0, throat(.6, [(0, (98, 92)[v]), (.6, 165)], [(0, U_), (.6, A)], .1, .5, 30, .5, slope=1.0) * .8); b.add(.1, grs(.7, 1.4, 22, .2, 400, 5600)); b.add(.4, whoosh(1.3, 700, 260, 1000, .6, .85, 1.2)); return sky(b.x)
@snd(-9.5, 2)
def foe_terribleroar(v): b = Buf(2.6); b.add(0, throat(1.9, [(0, 98), (.5, (165, 156)[v]), (1.3, 147), (1.9, 82)], [(0, U_), (.5, A), (1.3, A), (1.9, U_)], .14, .5, 34, .7, slope=.9) * 1.2); b.add(0, bp(noise(2.2), 200, 1600) * swell(2.2, .4) * 1.2); b.add(.2, grs(2.0, 1.3, 9, .4, 700, 7000)); b.add(2.0, rusv(.2, [(0, 1175), (.2, 988)], [(0, I_), (.2, HM)], .35)); return far(b.x, .24, 1.8)
@snd(-13, 2)
def foe_panic21(v): b = Buf(1.3); [b.add(.12 * i, rusv(.11, [(0, (1175, 1245)[v] + 50 * i), (.11, 1480)], [(0, I_), (.11, I_)], .6)) for i in range(5)]; [b.add(.05 * i, thump(R(240, 320), 150, .012, .5)) for i in range(18)]; b.add(.1, grs(.9, .7, 24, .6)); return sky(b.x)
@snd(-11, 2)
def foe_thecrook(v): b = Buf(2.2); b.add(0, drov(.7, [(0, 110), (.7, (147, 139)[v])], [(0, HM), (.7, O)], .8)); b.add(.2, creak(.9, 10, 30, TIMBER, 1.2, .8)); b.add(.4, whoosh(1.3, 170, 700, 1100, .7, .9, 1.5)); drf(b, .1, 130, .8); return far(b.x, .26, 2.0)
@snd(-10.5, 2)
def foe_onetwothree(v): b = Buf(2.6); [(drf(b, .36 * i, (110, 123, 131, 147)[i] * (1, 1.05)[v], 1.1), b.add(.36 * i, drov(.28, [(0, (98, 110, 117, 131)[i]), (.28, (104, 117, 123, 139)[i])], [(0, (U_, U_, I_, O)[i]), (.28, (HM, U_, I_, O)[i])], .9)), b.add(.36 * i, whoosh(.32, 200, 700, 300, .6, .5, .7))) for i in range(4)]; return far(b.x, .26, 2.0)
@snd(-11, 2)
def foe_swathe21(v): b = Buf(2.2); b.add(0, drov(.6, [(0, 123), (.6, (156, 147)[v])], [(0, A), (.6, A)], .7)); b.add(.2, whoosh(1.6, 240, 900, 1900, .7, .85, 1.5)); b.add(.3, grs(1.5, 1.8, 18, .85, 600, 7600)); b.add(.4, modal(620, BLADE, .2)); return far(b.x, .24, 1.8)
@snd(-10.5, 2)
def foe_isleshove(v): b = Buf(2.6); b.add(0, drov(.9, [(0, 98), (.9, (139, 131)[v])], [(0, HM), (.9, U_)], .8)); b.add(0, lp(noise(2.4), 210) * swell(2.4, .85) * 2.6); b.add(.3, creak(1.9, 8, 34, ROPE, 1.3, .95)); [b.add(R(.4, 2.0), modal(R(130, 280), STONE, R(.2, .6))) for _ in range(9)]; return far(b.x)
@snd(-10.5)
def foe_seeyou21(v): b = Buf(2.8); b.add(0, drov(1.4, [(0, 110), (.5, 165), (1.4, 147)], [(0, HM), (.5, I_), (1.4, U_)], 1.0)); b.add(.3, gst(2.1, 1.4, 200, 600, 1600, .85)); b.add(.4, grs(1.8, 1.0, 10, .8)); bell_(b, .4, ('B5', 'G5'), .2, .3); return far(b.x)
# =============================================================== voices
def voice(nm, call_, hurt, end, db=-20): S21['v_' + nm] = ('ch21', 2, db, call_); S21['v_%s_hurt' % nm] = ('ch21', 2, db, hurt); S21['v_%s_end' % nm] = ('ch21', 1, db, end)
voice('tussle', lambda v: on(sky(with_(grsv(.3, [(0, 390 + 50 * v), (.3, 520)], [(0, U_), (.3, I_)], .8), lambda b: b.add(0, grs(.5, .6, 18))))),
      lambda v: on(sky(with_(grsv(.2, [(0, 620 + 60 * v), (.2, 390)], [(0, I_), (.2, U_)], .9), lambda b: b.add(0, grs(.3, .9, 24, .1))))),
      lambda v: on(sky(with_(grsv(.6, [(0, 520), (.2, 560), (.6, 260)], [(0, A), (.2, I_), (.6, HM)], .8), lambda b: b.add(.2, grs(.9, .9, 7, .2))))), -21)
voice('shoo', lambda v: on(sky(gst(.7, .9, 500, 1500 + 200 * v, 900, .4))),
      lambda v: on(sky(with_(gst(.4, 1.0, 1500, 900 + 100 * v, 400, .2), lambda b: b.add(0, rus(.2, .5))))),
      lambda v: on(sky(with_(gst(1.4, .9, 1300, 700, 180, .15), lambda b: b.add(.3, grs(.9, .5, 6, .2))))), -21)
voice('driftjack', lambda v: on(sky(with_(np.zeros(N(.7)), lambda b: [drf(b, .1 * i, (210, 280, 240)[i] * (1 + .1 * v), .8) for i in range(3)]))),
      lambda v: on(sky(with_(np.zeros(N(.5)), lambda b: (drf(b, 0, 190 + 20 * v, 1.1), b.add(.02, creak(.2, 40, 20, ROPE, .7, .3)))))),
      lambda v: on(sky(with_(np.zeros(N(1.4)), lambda b: ([drf(b, .11 * i, 300 - 28 * i, .9 - .08 * i) for i in range(7)], b.add(.1, creak(.7, 26, 7, TIMBER, .8, .2)))))), -20)
voice('mizzle', lambda v: on(sky(with_(tone(.6, curve([(0, 440 + 40 * v), (.6, 370)], .6, True), (1, .3, .1), 5, .02, .1, .3, .4), lambda b: (b.add(0, rain_(.6, .5)), drops(b, .1, 4, .4, .6))))),
      lambda v: on(sky(with_(np.zeros(N(.5)), lambda b: (wat(b, 0, .6, .4), drops(b, 0, 5, .2, .9))))),
      lambda v: on(sky(with_(tone(1.1, curve([(0, 415), (1.1, 208)], 1.1, True), (1, .3), 5, .03, .05, .6, .35), lambda b: (b.add(0, rain_(1.1, .7, .1)), drops(b, .4, 7, .9, .7))))), -21)
voice('friendly_acre', lambda v: on(far(with_(acrv(.9, [(0, 110 + 8 * v), (.4, 156), (.9, 139)], [(0, HM), (.4, A), (.9, O)]), lambda b: b.add(.5, steam_(.4, .4, .2))), .22, 1.8)),
      lambda v: on(far(with_(acrv(.36, [(0, 185 + 12 * v), (.36, 110)], [(0, O), (.36, HM)], 1.1), lambda b: (plates(b, 0, 4, .5), b.add(0, modal(147, TURF, .8)))), .2, 1.6)),
      lambda v: on(far(with_(acrv(2.0, [(0, 131), (.7, 175), (2.0, 98)], [(0, HM), (.7, O), (2.0, HM)]), lambda b: [b.add(.8 + .22 * i, steam_(.24, .4, .2)) for i in range(6)]), .3, 2.4)), -17)
voice('big_rustle', lambda v: on(sky(with_(throat(.7, [(0, 92 + 8 * v), (.3, 131), (.7, 104)], [(0, U_), (.3, A), (.7, U_)], .12, .5, 30, .6, slope=.95), lambda b: b.add(0, grs(.8, .8, 14))), .18, 1.4)),
      lambda v: on(sky(with_(rusv(.24, [(0, 1175 + 90 * v), (.24, 784)], [(0, I_), (.24, U_)], .9), lambda b: b.add(0, grs(.3, .8, 22, .1))))),
      lambda v: on(sky(with_(cat(rusv(.24, [(0, 1175), (.24, 1319)], [(0, I_), (.24, I_)], .8), .1, rusv(.8, [(0, 1175), (.8, 659)], [(0, I_), (.8, HM)], .8)), lambda b: b.add(.4, grs(.9, .6, 6, .3))))), -18)
voice('drover', lambda v: on(far(with_(drov(1.1, [(0, 98 + 7 * v), (.5, 139), (1.1, 117)], [(0, HM), (.5, O), (1.1, O)]), lambda b: b.add(.1, grs(1.0, .5, 6))), .28, 2.2)),
      lambda v: on(far(with_(drov(.5, [(0, 165 + 10 * v), (.5, 104)], [(0, A), (.5, HM)], 1.1), lambda b: (b.add(0, grs(.5, 1.0, 20, .1)), drf(b, .02, 150, .5))), .26, 2.0)),
      lambda v: on(far(with_(drov(2.6, [(0, 139), (.8, 156), (2.6, 73)], [(0, A), (.8, O), (2.6, HM)]), lambda b: (b.add(.8, gst(2.4, .9, 500, 700, 160, .2)), b.add(.8, grs(2.0, .9, 5, .2)))), .4, 3.4)), -17)
# =============================================================== back from older chapters
def back(src, *names):
    for n in names: S21[n] = ('ch21',) + src[n][1:]
OWN = ('mat_glass', 'good_news', 'bars_true')
for src in (c16.S16, c17.S17, c18.S18, c19.S19, c20.S20): back(src, *[n for n in src if n in OWN])
S2 = S21
HARD2 = tuple(n for n in S21 if n.startswith('foe_')) + ('acre_bump', 'isle_crash', 'street_meet', 'street_fall', 'tuss_jump', 'drov_counts', 'chalk_found', 'sign_right')
