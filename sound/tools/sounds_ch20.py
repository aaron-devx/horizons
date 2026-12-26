"""Sounds of chapter 20 "Read It Aloud" (file ch20). Same format as sounds_ch19.py: S20[name] = (file, variants, loudness dB, function(variant)). build_ch20.py calculates them.
Four materials carry the chapter: wool (everything soft goes through a low filter, wool_), the great winch drums (DRUMM: slow iron, as big as a house), a steel wire that is one string (WIREM, always D) and old voices in a brass horn (horn_).
The wire is the heart of the chapter: two pulls ask (low D, twice), one pull answers (D an octave higher). The five drums beat on D too, so everything fits to the music.
Good news are open steps of D major on the small bell, bad news is F5 E5, as everywhere. The last block copies sounds of older chapters, because a chapter loads only its own file."""
import sounds_ch14 as c14, sounds_ch16 as c16, sounds_ch17 as c17, sounds_ch18 as c18, sounds_ch19 as c19
from sounds_ch19 import *
from sounds_ch14 import CHINA, STOVE
from dsp import *
S20 = {}
def snd(db, n=1, name=None):
    def d(f): S20[name or f.__name__] = ('ch20', n, db, f); return f
    return d
DRUMM = [(1, 1, 1.5), (1.42, .6, 1.1), (2.08, .45, .8), (2.93, .3, .5), (4.4, .18, .3), (7.1, .08, .16)]              # a drum as big as a house
WIREM = [(1, 1, 2.2), (2.003, .6, 1.7), (3.01, .4, 1.2), (4.03, .22, .8), (6.1, .12, .4), (9.2, .06, .2)]              # one long steel wire
DIALM = [(1, 1, .22), (2.32, .6, .16), (4.1, .4, .1), (6.8, .2, .05)]                                                # the glass of a gauge
def tun(x, a=.3, s=1.9): return room(x, a, s, 3000, .03)                                                             # inside a brass pipe
def gal(x, a=.24, s=1.6): return room(x, a, s, 3400, .024)                                                           # a pipe gallery
def dru(x, a=.36, s=3.2): return room(x, a, s, 2300, .06)                                                            # the hall of the great drums
def wool_(x, f=700): return lp(lp(x, f), f * 1.7)                                                                    # everything behind wool
def horn_(x, a=1.0): return a * bp(hollow(x, (410, 930, 1720, 2600), .75), 240, 3300)                                  # an old voice in a brass horn
def boom(b, t, f=49, a=1.0): b.add(t, modal(f, DRUMM, .9 * a, det=.003)); b.add(t, thump(f * 2.3, f * .8, .17, 1.3 * a, .04, 2.0)); b.add(t, lp(noise(.6), 190) * dec(.6, .17) * 1.0 * a)
def wir(b, t, f=147, a=1.0): b.add(t, modal(f, WIREM, .9 * a, det=.0015)); b.add(t, click(1.4, 1500, 9000, .5 * a)); b.add(t, thump(f * .9, f * .5, .04, .6 * a))
def mufv(sec, p, F, a=1.0): return a * wool_(throat(sec, p, F, .03, .5, 0, .3, slope=1.1), 560) * 2.2                   # a voice behind five scarves
def allv(sec, p, F, a=1.0): x = throat(sec, p, F, .02, .2, 0, .3, slope=.72); return a * hollow(x, (640, 1290, 2350), .72)   # cheerful, behind glass
def queenv(sec, p, F, a=1.0): x = throat(sec, p, F, .05, .34, 24, .3, slope=1.0); return a * hollow(x, (160, 390, 780), .72)  # a great lady of iron
def says(L, v=wom, a=1.0, gap=.035): return cat(*[q for s, p, F in L for q in (v(s, [(0, p[0]), (s, p[1])], [(0, F[0]), (s, F[1])], a), gap)])
# =============================================================== 20-1 the belt
@snd(-15, 3)
def ore_out(v): b = Buf(1.6); b.add(0, creak(.24, 34, 70, RUST, .8, .6)); [b.add(.12 + .06 * i + R(0, .03), modal(R(150, 330), STONE, R(.4, .8))) for i in range(9)]; [b.add(.14 + R(0, .6), thump(R(90, 140), 50, .04, R(.4, .8))) for _ in range(6)]; b.add(.1, grains(.9, 90, lambda u: 1 - u, 700, 4200, .004, .8)); return tow(b.x)
@snd(-14, 2)
def belt_top(v): b = Buf(1.7); b.add(0, whoosh(.5, 700, 1700, 500, .6, .5, .9)); b.add(.1, man(.34, [(0, (262, 247)[v]), (.34, 392)], [(0, A), (.34, U_)]) * .35); b.add(.42, thump(110, 48, .07, 1.1)); b.add(.44, rus(.3, .9)); b.add(.5, modal(196, TIMBER, .6)); bad(b, .66, .45); return tow(b.x)
@snd(-11)
def belt_full(v): b = Buf(4.6); b.add(0, tone(3.2, curve([(0, 49), (2.6, 147), (3.2, 147)], 3.2, True), (1, .6, .5, .3, .2), 3, .01, 1.4, .5, .5)); [b.add(t, modal(98, TIMBER, .5)) for t in np.cumsum(np.linspace(.36, .11, 14)) - .36]; b.add(.3, whoosh(2.8, 240, 900, 1700, .8, .95, 1.0)); b.add(1.0, creak(1.8, 12, 60, RUST, .8, .7)); bell_(b, 2.7, ('D5', 'F#5', 'A5', 'D6'), .12, .9); return tow(b.x, .3)
@snd(-15, 3)
def ore_hits(v): b = Buf(.9); b.add(0, modal((208, 185, 233)[v], STONE, 1.1)); b.add(0, thump(150, 56, .05, 1.2)); b.add(0, crunch(.12, .03, 600, 4200, 4, .8)); return tow(b.x, .2, 1.2)
# =============================================================== 20-2 wool in the horn
@snd(-19, 2)
def wool_pull(v): b = Buf(1.6); b.add(0, wool_(rustle(1.3, 260, 2600, (7, 9)[v], 1.5, .7), 1500)); b.add(.1, creak(1.1, 14, 34, ROPE, .8, .8)); b.add(.3, man(.5, [(0, (131, 139)[v]), (.5, 156)], [(0, HM), (.5, U_)]) * .4); return tun(b.x)
@snd(-13, 2)
def wool_out(v): b = Buf(2.4); b.add(0, bubble((130, 118)[v], 2.4, .09, 1.4)); b.add(.02, wool_(whoosh(.7, 300, 1300, 420, .7, .3, 1.8), 1700)); b.add(.1, wool_(thump(90, 40, .14, 1.4), 400)); b.add(.16, horn_(tone(1.7, (147, 147)[v], (1, .8, .6, .5, .3, .2), 4.5, .006, .3, .8, .7))); bell_(b, .4, (('D5', 'A5'), ('F#5', 'A5'))[v], .13, .6); return tun(b.x, .36, 2.4)
# =============================================================== 20-3 old messages, and a very large scarf
@snd(-13, 3)
def voice_old(v):   # somebody calls for a goat; supper is ready; the third old voice
    b = Buf(4.4); b.add(0, tone(.5, (294, 294, 294)[v], (1, .6, .5, .4), 0, 0, .03, .3, .5) * .7); b.add(.02, grains(3.6, 26, lambda u: 1 - .4 * u, 900, 3000, .003, .5))
    L = (([(.2, (196, 262), (A, A)), (.3, (311, 247), (I_, I_)), (.2, (0.1, 0.1), (HM, HM)), (.2, (208, 277), (A, A)), (.44, (330, 233), (I_, I_))], man),
         ([(.17, (294, 330), (A, A)), (.17, (330, 294), (E_, E_)), (.14, (262, 262), (I_, I_)), (.22, (392, 370), (E_, E_)), (.4, (330, 262), (I_, I_))], wom),
         ([(.2, (392, 440), (O, O)), (.16, (440, 415), (A, A)), (.2, (0.1, 0.1), (HM, HM)), (.18, (349, 392), (E_, E_)), (.2, (392, 494), (A, A)), (.44, (494, 370), (U_, I_))], wom))[v]
    x = [np.zeros(N(.12)) if p[0] < 1 else L[1](s, [(0, p[0]), (s, p[1])], [(0, F[0]), (s, F[1])]) for s, p, F in L[0]]; b.add(.5, horn_(cat(*[q for y in x for q in (y, .04)]), 1.7)); b.add(2.0, horn_(tone(1.6, 147, (1, .6, .4, .3), 4, .006, .5, .9, .4))); return tun(b.x, .4, 2.6)
@snd(-14)
def voice_heard(v): b = Buf(2.6); b.add(0, horn_(tone(1.6, 294, (1, .7, .5, .3), 5, .006, .15, .9, .7))); b.add(.1, horn_(tone(1.5, 440, (1, .6, .4), 5, .006, .2, .9, .4))); bell_(b, .2, ('D5', 'F#5', 'A5', 'D6'), .13, .7); return tun(b.x, .36, 2.4)
@snd(-17)
def voice_ends(v): b = Buf(1.8); b.add(0, wool_(tone(1.0, curve([(0, 294), (1.0, 220)], 1.0, True), (1, .6, .4), 4, .01, .04, .7, .9), 900)); b.add(.2, wool_(rustle(1.0, 200, 2200, 6, 1.6, .5), 1100)); b.add(.5, wool_(thump(80, 40, .12, 1.0), 300)); return tun(b.x)
@snd(-12)
def muff_loose(v): b = Buf(2.4); [b.add(.09 * i, click(3, 600, 4200, .9 - .06 * i)) for i in range(9)]; b.add(0, creak(.9, 60, 20, ROPE, 1.2, .3)); b.add(.7, wool_(whoosh(.9, 300, 1500, 500, .7, .3, 2.0), 1500)); b.add(1.0, wool_(thump(84, 38, .18, 1.5), 400)); b.add(.4, mufv(.8, [(0, 131), (.4, 175), (.8, 147)], [(0, HM), (.4, U_), (.8, HM)], .8)); bell_(b, 1.2, ('A5', 'D6'), .13, .5); return tun(b.x)
@snd(-12, 2)
def muff_rolls(v): b = Buf(1.8); [b.add(.13 * i, wool_(thump((86, 80)[v] + 4 * i, 38, .1, 1.3), 340)) for i in range(7)]; b.add(0, wool_(rustle(1.1, 160, 2200, 11, 2.2, .4), 1300)); b.add(0, whoosh(1.0, 200, 900, 300, .7, .4, 1.2)); return tun(b.x)
@snd(-14, 2)
def muff_stops(v): b = Buf(1.5); b.add(0, wool_(thump((96, 90)[v], 36, .22, 1.9), 420)); b.add(.02, wool_(whoosh(.7, 700, 400, 200, .6, .1, 1.6), 1200)); b.add(.1, mufv(.4, [(0, 165), (.4, 110)], [(0, U_), (.4, HM)], .7)); b.add(.06, modal(147, STOVE, .4)); return tun(b.x)
# =============================================================== 20-4 three gauges
@snd(-18, 2)
def dials_turn(v): b = Buf(1.3); [b.add(.16 * i, modal(R(620, 900), DIALM, .7)) for i in range(3)]; [b.add(.05 * i, click(1.4, 1800, 8000, .4)) for i in range(16)]; b.add(.1, creak(.7, 40, 80, RUST, .4, .6)); return gal(b.x)
def steam_(sec, a=1.0, k=.15): return a * (bp(noise(sec), 1500, 9500) * .8 + bp(noise(sec), 400, 1700) * .5) * swell(sec, k)
@snd(-13)
def valve_right(v): b = Buf(2.6); b.add(0, creak(.4, 30, 110, RUST, .9, .8)); b.add(.34, steam_(1.6, 1.5, .1)); b.add(.4, tone(1.2, curve([(0, 880), (1.2, 440)], 1.2, True), (1, .2), 0, 0, .05, .7, .14)); b.add(.36, modal(392, STOVE, .7)); bell_(b, .5, ('D5', 'F#5', 'A5'), .13, .8); return gal(b.x)
@snd(-12, 2)
def valve_wrong(v): b = Buf(1.9); b.add(0, creak(.24, 60, 30, RUST, 1.0, .5)); b.add(.18, steam_(1.2, 2.2, .06)); b.add(.18, thump(150, 50, .09, 1.2)); b.add(.24, man(.34, [(0, (330, 311)[v]), (.34, 208)], [(0, A), (.34, U_)]) * .4); bad(b, .5, .6); return gal(b.x)
@snd(-13)
def steam_out(v): b = Buf(3.4); b.add(0, steam_(2.6, 1.7, .2)); [b.add(.1 * i, modal(147 * (1 + .5 * (i % 3)), STOVE, .4)) for i in range(6)]; b.add(.5, tone(1.8, curve([(0, 220), (1.8, 110)], 1.8, True), (1, .4, .2), 0, 0, .2, .9, .3)); bell_(b, .9, ('D5', 'A5', 'D6'), .14, .8); return gal(b.x, .3, 2.2)
# =============================================================== 20-5 the chain in the wall
@snd(-14, 2)
def hook_warns(v): b = Buf(2.2); [b.add(.44 * i, modal((165, 156)[v], IRON, 1.0)) for i in range(4)]; [b.add(.44 * i, note('F5', MALLET, .45)) for i in range(4)]; b.add(0, chain(1.9, 8, lambda u: .3 + .7 * u, 1.0, 420)); b.add(.2, creak(1.6, 10, 28, RUST, .8, .8)); return big(b.x, .24, 1.8)
@snd(-11, 2)
def hook_comes(v): b = Buf(2.4); b.add(0, chain(2.0, 26, lambda u: 1 - .4 * u, 1.7, (430, 400)[v])); b.add(0, whoosh(1.7, 200, 700, 260, .8, .45, 1.6)); [b.add(.16 * i, modal(110, IRON, .5)) for i in range(11)]; b.add(0, lp(noise(1.9), 170) * swell(1.9, .4) * 1.3); return big(b.x, .24, 1.8)
@snd(-13, 3)
def hook_takes(v): b = Buf(1.6); b.add(0, modal((311, 294, 330)[v], IRON, 1.1)); b.add(0, thump(140, 60, .05, 1.1)); b.add(.06, throat(.8, [(0, 392 + 30 * v), (.8, 740)], [(0, A), (.8, I_)], .05, .3, 0, .3, slope=.8) * np.linspace(1, .15, N(.8)) * .6); b.add(.1, chain(.7, 22, lambda u: 1 - u, .8, 640)); bell_(b, .3, ('A5', 'D6'), .11, .6); return big(b.x, .24, 1.8)
@snd(-11, 2)
def hook_hits(v): b = Buf(1.6); b.add(0, modal((196, 185)[v], IRON, 1.3)); b.add(0, thump(130, 40, .13, 1.7)); b.add(0, crunch(.16, .05, 500, 3600, 5, .9)); b.add(.08, man(.3, [(0, 277), (.3, 175)], [(0, A), (.3, U_)]) * .4); bad(b, .4, .5); return big(b.x, .24, 1.8)
# =============================================================== 20-6 a gauge that smiles
@snd(-17, 3)
def lamp_lies(v): b = Buf(1.2); [b.add(.13 * i, modal(740 * (1, 1.247)[i % 2] * (1, 1.012, .988)[v], DIALM, .7)) for i in range(2)]; b.add(0, tone(.8, 120, (1, .7, .6, .5, .4), 0, 0, .02, .5, .12)); b.add(.3, allv(.16, [(0, 494), (.16, 622)], [(0, I_), (.16, E_)], .3)); return gal(b.x)
@snd(-17)
def lamp_true(v): b = Buf(1.4); bell_(b, 0, ('D5', 'A5'), .14, 1.0); b.add(0, modal(587, DIALM, .4)); return gal(b.x)
@snd(-12, 2)
def says_fine(v): b = Buf(1.8); b.add(0, click(4, 500, 4000, 1.2)); b.add(0, modal(233, IRON, .8)); b.add(.05, allv(.5, [(0, 392), (.2, (587, 622)[v]), (.5, 494)], [(0, A), (.2, A), (.5, I_)], 1.0)); [b.add(.1 + .07 * i, modal(f, DIALM, .6)) for i, f in enumerate((740, 932, 1109))]; return gal(b.x)
@snd(-11, 3)
def nail_hit(v): b = Buf(1.9); anv(b, 0, (880, 932, 988)[v], 1.1); b.add(.02, creak(.4, 120, 60, IRON, .9, .2)); b.add(.1, allv(.3, [(0, 698), (.3, 440)], [(0, A), (.3, U_)], .5)); b.add(.05, modal(311, GLASS, .5)); bell_(b, .3, ('A5', 'D6'), .11, .7); return gal(b.x)
@snd(-11)
def nail_out(v): b = Buf(4.2); b.add(0, creak(.9, 40, 160, IRON, 1.2, .9)); b.add(.86, click(5, 700, 7000, 1.6)); anv(b, .88, 1175, .9); [b.add(1.3 + .16 * i ** .85, modal(1480 * .985 ** i, IRON, .5 * .8 ** i)) for i in range(9)]; b.add(1.0, grains(1.4, 40, lambda u: 1 - u, 1500, 6000, .003, .9)); b.add(1.2, allv(1.5, [(0, 494), (.5, 440), (1.5, 233)], [(0, A), (.5, A), (1.5, HM)], .7)); bell_(b, 1.5, ('D5', 'F#5', 'A5', 'D6'), .14, .9); return gal(b.x, .3, 2.4)
@snd(-13)
def gauge_green(v): b = Buf(2.8); b.add(0, tone(2.2, 294, (1, .3, .1), 0, 0, .3, 1.2, .2)); [b.add(.12 * i, modal(f, DIALM, .8)) for i, f in enumerate((587, 740, 880, 1175))]; bell_(b, .1, ('D5', 'F#5', 'A5', 'D6'), .12, .9); b.add(.5, steam_(1.0, .3)); return gal(b.x)
# =============================================================== 20-7 one page, read into the pipe
@snd(-13)
def line_read(v): b = Buf(3.4); [b.add(.0, horn_(tone(2.4, f, (1, .8, .6, .4, .3), 5, .006, .35, 1.2, a))) for f, a in ((147, .8), (220, .6), (294, .6), (370, .4))]; b.add(0, rus(.3, .5)); bell_(b, .3, ('D5', 'F#5', 'A5'), .15, .8); return hall_(b.x, .34, 2.6)
@snd(-15, 2)
def read_stops(v): b = Buf(1.4); b.add(0, rus(.4, 1.0)); b.add(0, horn_(tone(.6, curve([(0, 294), (.6, (208, 220)[v])], .6, True), (1, .7, .5), 0, 0, .02, .3, .9))); b.add(.3, thump(110, 60, .04, .6)); bad(b, .4, .5); return hall_(b.x)
@snd(-19, 2)
def read_on(v): b = Buf(1.1); b.add(0, rus(.35, .9)); b.add(.12, horn_(tone(.6, (220, 247)[v], (1, .6, .4), 5, .005, .06, .3, .5))); bell_(b, .3, ('A5',), .1, .4); return hall_(b.x)
# =============================================================== 20-8 five names on five plates
@snd(-18, 2)
def plate_reads(v): b = Buf(2.0); b.add(0, tone(1.5, (196, 185)[v], (1, .5, .6, .3, .4), 0, 0, .3, .5, .16)); [b.add(.1 + .11 * i, modal(R(880, 1480), DIALM, .35)) for i in range(11)]; b.add(.2, grains(1.3, 34, lambda u: .5 + .5 * u, 2400, 9000, .002, .6)); return hall_(b.x, .18, 1.4)
@snd(-12)
def order_down(v): b = Buf(2.6); [b.add(.1 * i, creak(.09, 90, 120, IRON, .7, .5)) for i in range(4)]; plt(b, .5, 294, .5); b.add(.6, whoosh(.3, 900, 500, 260, .5, .5, .8)); plt(b, .9, 220, 1.1); b.add(.9, thump(150, 60, .06, 1.2)); [plt(b, .9 + t, 247, a) for t, a in ((.16, .4), (.27, .24), (.35, .14))]; bell_(b, 1.1, ('D5', 'A5', 'D6'), .13, .9); return hall_(b.x)
@snd(-13, 2)
def quen_aims(v): b = Buf(2.8); [b.add(.3 * i, click(2.4, 900, 6000, .7)) for i in range(8)]; b.add(0, tone(2.4, curve([(0, 330), (2.4, (622, 659)[v])], 2.4, True), (1, .3, .2), 0, 0, .5, .1, .3)); b.add(.1, creak(1.8, 20, 60, RUST, .7, .8)); return hall_(b.x)
@snd(-13, 2)
def quen_safe(v): b = Buf(1.5); plt(b, 0, (277, 294)[v], 1.0); b.add(0, thump(170, 70, .05, 1.1)); b.add(.02, crunch(.1, .03, 1200, 6000, 4, .6)); bell_(b, .16, ('A5', 'D6'), .1, .8); return hall_(b.x)
@snd(-18)
def quen_stops(v): b = Buf(1.1); b.add(0, wom(.3, [(0, 294), (.3, 262)], [(0, A), (.3, HM)], .6)); b.add(.14, rus(.3, .5)); b.add(.1, modal(660, DIALM, .4)); return hall_(b.x)
@snd(-12)
def quen_hit(v): b = Buf(1.6); b.add(0, thump(140, 50, .08, 1.3)); b.add(0, modal(233, IRON, .7)); b.add(.04, wom(.4, [(0, 440), (.4, 277)], [(0, A), (.4, U_)], .7)); bad(b, .34, .7); return hall_(b.x)
# =============================================================== 20-9 one wire and five drums
@snd(-11)
def wire_two(v): b = Buf(3.4); wir(b, 0, 147, 1.1); wir(b, .5, 147, 1.2); boom(b, 0, 36.7, .5); boom(b, .5, 36.7, .55); b.add(.1, creak(.5, 12, 26, RUST, .4, .5)); return dru(b.x, .3, 2.6)
@snd(-11)
def wire_one(v): b = Buf(3.6); wir(b, 0, 294, 1.2); wir(b, .01, 440, .4); boom(b, .1, 49, .5); bell_(b, .3, ('D5', 'A5', 'D6'), .15, .9); b.add(.6, queenv(.7, [(0, 147), (.7, 110)], [(0, A), (.7, HM)], .4)); return dru(b.x, .32, 2.8)
@snd(-13)
def wire_none(v): b = Buf(2.6); b.add(0, tone(1.2, curve([(0, 147), (1.2, 98)], 1.2, True), (1, .7, .5, .3), 7, .03, .02, .8, .5)); b.add(0, chain(.8, 14, lambda u: 1 - u, .8, 500)); [boom(b, .5 + t, 41, .5 + .08 * i) for i, t in enumerate((0, .34, .62, .84))]; bad(b, .4, .7); return dru(b.x, .3, 2.4)
@snd(-12, 2)
def dress_opens(v): b = Buf(2.6); b.add(0, chain(2.0, 34, lambda u: np.sin(np.pi * np.clip(u, 0, 1)) + .1, 1.6, (520, 480)[v])); b.add(0, whoosh(1.6, 180, 900, 340, .8, .55, 1.5)); b.add(.1, creak(1.2, 10, 30, RUST, .8, .5)); b.add(.7, modal(73.4, DRUMM, .6)); return dru(b.x)
@snd(-11, 2)
def balls_fly(v): b = Buf(2.2); [b.add(.32 * i, whoosh(.4, 300, 1100, 380, .6, .5, 1.3)) for i in range(4)]; b.add(0, tone(1.5, curve([(0, 98), (.7, (196, 185)[v]), (1.5, 110)], 1.5, True), (1, .5, .3), 6, .05, .2, .5, .35)); fall_(b, 1.3, 58, 1.0); b.add(1.3, modal(131, IRON, 1.0)); return dru(b.x)
@snd(-11)
def chains_five(v): b = Buf(3.0); [(b.add(.2 * i, modal(196 * 1.06 ** i, IRON, .9)), b.add(.2 * i, chain(.34, 30, lambda u: 1 - u, 1.0, 560 + 60 * i)), b.add(.2 * i, thump(130, 50, .06, .9))) for i in range(5)]; b.add(1.0, creak(1.2, 10, 40, RUST, 1.0, .8)); return dru(b.x)
@snd(-12)
def arms_open(v): b = Buf(3.2); b.add(0, creak(1.6, 8, 22, TIMBER, 1.0, .5)); b.add(0, queenv(1.8, [(0, 131), (.8, 175), (1.8, 147)], [(0, HM), (.8, O), (1.8, A)], .8)); b.add(.3, tone(2.0, 147, (1, .5, .3), 4, .01, .8, .9, .3)); b.add(.3, tone(2.0, 174.6, (1, .4, .2), 4, .01, .9, .9, .22)); b.add(.2, chain(1.4, 10, lambda u: u, .6, 520)); return dru(b.x)
@snd(-14)
def arms_empty(v): b = Buf(2.4); b.add(0, modal(165, IRON, .9)); b.add(0, thump(110, 50, .08, 1.0)); b.add(.2, queenv(1.2, [(0, 165), (1.2, 98)], [(0, A), (1.2, HM)], .8)); b.add(.6, chain(.8, 9, lambda u: 1 - u, .6, 480)); bell_(b, .5, ('F#5', 'A5'), .13, .5); return dru(b.x)
@snd(-10)
def drum_fifth(v): b = Buf(4.6); [boom(b, t, 55 if i % 2 else 49, .5 + .05 * i) for i, t in enumerate(np.cumsum(np.linspace(.62, .2, 9)) - .62)]; b.add(0, tone(3.6, curve([(0, 73), (3.6, 147)], 3.6, True), (1, .6, .4, .3), 4, .02, 1.0, .5, .3)); b.add(.4, chain(2.8, 20, lambda u: .3 + .7 * u, 1.0, 520)); bad(b, .1, .5); return dru(b.x)
@snd(-10)
def drum_stops(v): b = Buf(5.2); boom(b, 0, 49, 1.0); boom(b, .5, 46, .8); boom(b, 1.2, 43.6, .6); b.add(1.1, creak(1.6, 30, 6, TIMBER, 1.6, .15)); b.add(1.1, creak(1.4, 50, 10, RUST, 1.0, .2)); fall_(b, 2.7, 50, 1.0); b.add(2.7, modal(73.4, DRUMM, .9)); bell_(b, 3.2, ('D5', 'F#5', 'A5', 'D6'), .16, .9); return dru(b.x, .4, 3.6)
@snd(-20)
def wire_waits(v): b = Buf(3.0); b.add(0, tone(2.4, 147, (1, .5, .3, .2), 5, .004, .9, 1.2, .5)); [b.add(.3 + .5 * i, note(n, SMALLB, .3)) for i, n in enumerate(('A5', 'D6', 'A5'))]; return dru(b.x)
@snd(-9.5)
def wire_last(v): b = Buf(7.0); wir(b, 0, 294, 1.3); wir(b, .02, 147, .8); boom(b, .05, 36.7, .6); [b.add(.6 + .1 * i, tone(5.0 - .2 * i, f, (1, .4, .2), 4, .005, 1.2, 2.4, .16)) for i, f in enumerate((147, 220, 294, 370, 440))]; b.add(1.4, queenv(2.0, [(0, 147), (.8, 165), (2.0, 98)], [(0, A), (.8, A), (2.0, HM)], .5)); bell_(b, .8, ('D5', 'F#5', 'A5', 'D6', 'F#6', 'A6'), .2, 1.0); return dru(b.x, .42, 4.0)
# =============================================================== attacks
@snd(-12, 2)
def foe_longscarf(v): b = Buf(1.7); b.add(0, mufv(.4, [(0, 131), (.4, (175, 165)[v])], [(0, HM), (.4, U_)], .7)); b.add(.2, wool_(rustle(1.0, 260, 3000, 8, 1.8, .7), 1900)); b.add(.4, whoosh(.8, 260, 1200, 500, .6, .8, 1.3)); return tun(b.x)
@snd(-13, 2)
def foe_wrappedup(v): b = Buf(2.0); b.add(0, mufv(.7, [(0, 110), (.4, (147, 156)[v]), (.7, 131)], [(0, HM), (.4, A), (.7, HM)], .8)); b.add(.1, wool_(rustle(1.5, 200, 2400, 5, 2.0, .6), 1500)); b.add(.5, wool_(whoosh(1.1, 200, 700, 300, .8, .7, 1.6), 1200)); return tun(b.x)
@snd(-13, 2)
def foe_shh20(v): b = Buf(2.6); b.add(0, bp(noise(1.6), 1800, 7000) * swell(1.6, .3) * .8); b.add(.6, wool_(lp(noise(1.7), 500) * swell(1.7, .8) * 2.0, 600)); b.add(.7, wool_(thump(70, 36, .3, 1.0), 300)); b.add(.3, tone(1.8, curve([(0, (147, 139)[v]), (1.8, 98)], 1.8, True), (1, .3), 0, 0, .5, .5, .3)); return tun(b.x)
@snd(-11.5, 2)
def foe_tumble20(v): b = Buf(1.9); b.add(0, mufv(.6, [(0, 147), (.6, (233, 220)[v])], [(0, U_), (.6, A)], .9)); b.add(.1, creak(1.0, 16, 50, ROPE, .9, .8)); [b.add(.3 + .22 * i, wool_(thump(80 + 7 * i, 40, .12, .9 + .15 * i), 380)) for i in range(5)]; b.add(.3, wool_(rustle(1.2, 200, 2600, 9, 1.6, .8), 1500)); return tun(b.x)
@snd(-12, 2)
def foe_perfectlysafe(v): b = Buf(1.7); b.add(0, allv(.5, [(0, 370), (.25, (494, 523)[v]), (.5, 440)], [(0, E_), (.25, A), (.5, E_)], .8)); [b.add(.1 + .13 * i, modal((740, 932)[i % 2], DIALM, .6)) for i in range(4)]; b.add(.5, steam_(.9, .9, .8)); return gal(b.x)
@snd(-12, 2)
def foe_needlepoint(v): b = Buf(1.6); b.add(0, creak(.6, 60, 150, IRON, .8, .9)); b.add(.1, allv(.3, [(0, 494), (.3, (659, 622)[v])], [(0, I_), (.3, I_)], .6)); b.add(.3, tone(.9, curve([(0, 440), (.9, 1175)], .9, True), (1, .4, .2), 0, 0, .2, .06, .22)); b.add(.6, whoosh(.6, 700, 2600, 1300, .5, .9, 1.0)); return gal(b.x)
@snd(-12, 2)
def foe_nothingtosee(v): b = Buf(1.9); b.add(0, allv(.6, [(0, (523, 494)[v]), (.3, 440), (.6, 392)], [(0, A), (.3, I_), (.6, I_)], .8)); b.add(.2, steam_(1.5, 1.4, .6)); b.add(.2, modal(277, STOVE, .5)); return gal(b.x)
@snd(-12, 2)
def foe_roundfigure(v): b = Buf(1.8); [b.add(.1 * i, click(2, 1200, 6500, .6)) for i in range(12)]; b.add(.1, allv(.5, [(0, 440), (.5, (587, 554)[v])], [(0, O), (.5, I_)], .7)); b.add(.3, whoosh(1.1, 300, 1300, 700, .7, .8, 1.2)); b.add(.2, modal(220, GLASS, .5)); return gal(b.x)
@snd(-11)
def foe_twopulls(v): b = Buf(2.6); wir(b, 0, 147, .8); wir(b, .42, 147, .9); b.add(.3, queenv(1.0, [(0, 131), (.4, 165), (1.0, 196)], [(0, A), (.4, U_), (1.0, I_)], .7)); return dru(b.x, .28, 2.2)
@snd(-11, 2)
def foe_longdress(v): b = Buf(2.6); b.add(0, queenv(.8, [(0, (147, 139)[v]), (.8, 175)], [(0, O), (.8, A)], .7)); b.add(.1, chain(2.0, 24, lambda u: .2 + .8 * u, 1.4, 500)); b.add(.4, whoosh(1.7, 160, 700, 1000, .8, .9, 1.4)); return dru(b.x, .28, 2.2)
@snd(-11, 2)
def foe_earrings(v): b = Buf(2.2); b.add(0, queenv(.5, [(0, 165), (.5, (208, 196)[v])], [(0, E_), (.5, I_)], .7)); [b.add(.2 + .3 * i, whoosh(.36, 300, 1000, 360, .6, .5, .8 + .2 * i)) for i in range(4)]; b.add(.1, creak(1.4, 12, 40, RUST, .8, .7)); return dru(b.x, .28, 2.2)
@snd(-10.5, 2)
def foe_allfive(v): b = Buf(2.8); b.add(0, queenv(1.0, [(0, 147), (.5, (233, 220)[v]), (1.0, 208)], [(0, A), (.5, A), (1.0, I_)], .8)); [b.add(.3 + .3 * i, modal(147 * 1.06 ** i, IRON, .8)) for i in range(5)]; [boom(b, .3 + .3 * i, 41, .4) for i in range(5)]; b.add(.3, chain(1.7, 26, lambda u: u, 1.2, 560)); return dru(b.x, .28, 2.4)
@snd(-10.5)
def foe_comehome(v): b = Buf(3.0); b.add(0, queenv(1.6, [(0, 147), (.6, 196), (1.1, 185), (1.6, 131)], [(0, A), (.6, O), (1.1, O), (1.6, HM)], 1.0)); b.add(.2, tone(2.2, curve([(0, 147), (2.2, 73.4)], 2.2, True), (1, .5, .3), 4, .02, .8, .4, .4)); b.add(.6, whoosh(1.7, 1200, 500, 180, .8, .8, 1.5)); b.add(.4, chain(1.8, 16, lambda u: u, 1.0, 460)); return dru(b.x, .32, 2.8)
# =============================================================== voices
def voice(nm, call_, hurt, end, db=-20): S20['v_' + nm] = ('ch20', 2, db, call_); S20['v_%s_hurt' % nm] = ('ch20', 2, db, hurt); S20['v_%s_end' % nm] = ('ch20', 1, db, end)
voice('great_muffler', lambda v: on(tun(with_(cat(mufv(.3, [(0, 131 + 10 * v), (.3, 165)], [(0, HM), (.3, U_)]), .06, mufv(.4, [(0, 175 + 8 * v), (.4, 123)], [(0, U_), (.4, HM)])), lambda b: b.add(.1, wool_(rustle(.7, 200, 2200, 6, .8), 1300))))),
      lambda v: on(tun(with_(mufv(.36, [(0, 220 + 16 * v), (.36, 139)], [(0, A), (.36, HM)], 1.2), lambda b: b.add(0, wool_(thump(90, 44, .08, .9), 380))))),
      lambda v: on(tun(with_(mufv(1.5, [(0, 175), (.6, 165), (1.5, 98)], [(0, U_), (.6, O), (1.5, HM)], 1.1), lambda b: b.add(.7, wool_(whoosh(.9, 400, 300, 160, .7, .2, 1.4), 900))), .34, 2.2)), -18)
voice('all_is_well', lambda v: on(gal(with_(cat(allv(.16, [(0, 440 + 20 * v), (.16, 494)], [(0, I_), (.16, I_)]), .04, allv(.4, [(0, 587 + 20 * v), (.4, 494)], [(0, A), (.4, I_)])), lambda b: b.add(.2, modal(932, DIALM, .3))))),
      lambda v: on(gal(with_(allv(.3, [(0, 659 + 30 * v), (.3, 415)], [(0, A), (.3, U_)]), lambda b: b.add(0, modal(740, DIALM, .6))))),
      lambda v: on(gal(with_(allv(1.4, [(0, 494), (.4, 440), (1.4, 247)], [(0, A), (.4, O), (1.4, HM)]), lambda b: b.add(.7, steam_(.9, .5))), .3, 2.2)), -18)
voice('winch_queen', lambda v: on(dru(with_(queenv(.9, [(0, 131 + 8 * v), (.4, 175), (.9, 156)], [(0, HM), (.4, A), (.9, I_)]), lambda b: b.add(.1, chain(.6, 10, lambda u: 1 - u, .5, 480))), .28, 2.2)),
      lambda v: on(dru(with_(queenv(.4, [(0, 196 + 12 * v), (.4, 131)], [(0, A), (.4, HM)]), lambda b: b.add(0, modal(165, IRON, .5))), .26, 2.0)),
      lambda v: on(dru(with_(queenv(2.4, [(0, 165), (.8, 175), (2.4, 82)], [(0, A), (.8, A), (2.4, HM)]), lambda b: (b.add(1.0, creak(1.3, 24, 6, RUST, .8, .2)), b.add(2.2, thump(80, 40, .12, 1.0)))), .4, 3.4)), -17)
# =============================================================== back from older chapters
def back(src, *names):
    for n in names: S20[n] = ('ch20',) + src[n][1:]
W18 = ('v_committen', 'v_brimful', 'v_eavesdrop', 'v_tiptub', 'v_peckaxe', 'v_fibgauge', 'v_bedbrick', 'v_hobmother', 'v_tosstong', 'v_clockstamp')
for src in (c16.S16, c17.S17, c18.S18, c19.S19): back(src, *[n for n in src if n.startswith(W18 + ('vote_', 'oven_', 'tub_', 'ear_', 'whisper'))])
OWN = ('foe_favour', 'foe_nicewarm', 'foe_youfreeze', 'foe_mykitchen', 'foe_clockedin', 'foe_lateagain', 'foe_hotair17', 'foe_goodnews', 'good_news', 'bars_true', 'works_whistle', 'mat_glass', 'clock_whistle', 'foe_order16', 'foe_remark', 'foe_mindback', 'foe_fullload', 'foe_rollsover', 'foe_stopover', 'foe_listenin', 'foe_onetwo', 'foe_andthree', 'foe_toetoast', 'foe_lidclap', 'foe_ishot', 'foe_headsup', 'foe_pickpieces')
for src in (c16.S16, c17.S17, c18.S18, c19.S19): back(src, *[n for n in src if n in OWN])
S2 = S20
HARD2 = tuple(n for n in S20 if n.startswith('foe_') and n not in ('foe_goodnews',)) + ('hook_takes', 'hook_hits', 'nail_hit', 'order_down', 'ore_hits', 'quen_safe', 'wire_one', 'wire_two', 'wire_last', 'drum_fifth', 'drum_stops', 'chains_five', 'balls_fly', 'valve_wrong')
