"""Music of chapter 9 (World 2, the archive under the Registry), our own melodies. Same words as score.py (it imports this file at its end).
archive = "Nine Rows Down": E minor in bars of SEVEN (2+2+3), because Isaura puts a line through each seven. Short plucked notes, a clock, small brass, a reed that walks on its toes.
index, index2 = "Everything in Its Place", first and second part: E minor, four beats that count: one, two, three, four. Drawers, a typewriter of ticks, stone and brass. The same bars and the same speed: the player can change over on any bar line."""
from synth import num
def build(Piece, scale_v):
    # ===================================================================== archive
    def archive():
        p = Piece('archive', 'E', 'harm', .236, 7, 'Em|Em|C|D|Em|G|Am|B7|' 'Em|Em|C|D|G|D|Am|B7|' 'C|D|G|Em|Am|D|G|B7|' 'C|Am|Em|B7', (2, 2, 3)); A, A2, B, C = range(0, 8), range(8, 16), range(16, 24), range(24, 28); every = range(28)
        a = 'E4:2 G4:2 B4:3 | A4:2 G4:2 F#4:3 | E4:2 G4:2 C5:3 | B4:1 A4:1 F#4:2 D4:3 | E4:2 G4:2 B4:3 | D5:2 B4:2 G4:3 | C5:2 B4:1 A4:1 E4:3 | D#4:4 F#4:3'
        a2 = 'E4:2 G4:2 B4:3 | A4:2 G4:2 F#4:3 | E4:2 G4:2 C5:3 | D5:1 C5:1 A4:2 F#4:3 | B4:2 D5:2 G5:3 | F#5:2 D5:2 A4:3 | C5:2 E5:2 A4:3 | B4:4 r:3'
        b = 'E5:3 D5:1 C5:3 | F#5:3 E5:1 D5:3 | G5:2 D5:2 B4:3 | E5:4 B4:3 | C5:2 E5:2 A5:3 | F#5:2 A5:2 D5:3 | G5:3 F#5:1 D5:3 | D#5:4 B4:3'
        c = 'G4:4 E5:3 | E4:4 C5:3 | B4:4 G4:3 | F#4:4 r:3'
        p.add('lute on its toes', 'lute', p.mel(0, a, .72, leg=.6) + p.mel(8, a2, .62, leg=.6) + p.mel(24, c, .5, leg=.9), -19.5, -.12, .3, 'lead', hum=4)
        p.add('small brass, an octave above', 'glock', p.mel(0, a, .34, up=12, leg=.8) + p.mel(16, b, .26, up=0, leg=.8), -29, .3, .6, 'lead')
        p.add('reed', 'reed', p.mel(8, a2, .62, leg=.84) + p.mel(24, c, .5, leg=.95), -20.8, .16, .42, 'lead', hum=6)
        p.add('low whistle', 'whistle', p.mel(16, b, .62, leg=.93), -20.2, -.1, .46, 'lead', hum=7)
        p.add('cello', 'cello', p.mel(8, 'E3:4 B3:3 | E3:4 G3:3 | C4:4 G3:3 | A3:4 F#3:3 | G3:4 D4:3 | F#3:4 A3:3 | A3:4 E4:3 | B3:4 F#3:3', .5, leg=1.0) + p.mel(16, 'C4:4 G3:3 | D4:4 A3:3 | B3:4 G3:3 | G3:4 E3:3 | A3:4 C4:3 | F#3:4 A3:3 | G3:4 B3:3 | F#3:4 A3:3', .54, leg=1.0), -23, .22, .3, 'counter', hum=6)
        p.add('short strings', 'spicc', p.arp(list(A) + list(A2) + list(C), [(0, 0, .9), (2, 2, .55), (4, 1, .6), (5, 3, .42), (6, 2, .5)], 52, .5, .12) + p.arp(B, [(0, 0, .9), (1, 2, .4), (2, 1, .6), (3, 3, .4), (4, 2, .62), (5, 3, .42), (6, 1, .52)], 52, .54, .12), -25, .34, .22, hum=3)
        p.add('bass', 'bass', p.low(every, [(0, 1.8, 'r', .95), (2, 1.6, 'f', .55), (4, 2.6, 'r', .75)], 31, .62), -21.2, 0, .08, hum=4)
        p.add('the clock', 'tick', p.beat(every, [(i, (88, 84, 86, 84, 87, 84, 84)[i], (.8, .35, .6, .32, .7, .34, .34)[i]) for i in range(7)], .42), -30.5, -.4, .3, hum=2)
        p.add('soft drum', 'frame', p.beat(list(A2) + list(B), [(0, 0, .75), (2, 1, .35), (4, 0, .5), (5, 2, .3), (6, 1, .4)], .5) + p.beat(A, [(0, 0, .5), (4, 2, .35)], .45), -26.5, -.14, .24, hum=3)
        p.add('a drawer, far away', 'spoons', p.beat(range(3, 28, 4), [(4, 0, .7), (4.5, 1, .5), (6, 0, .6)], .5), -30, .46, .55, hum=3)
        p.add('dust in the light', 'choir_oo', p.pad(A2, 52, 2, .3) + p.pad(B, 55, 3, .4) + p.pad(C, 52, 3, .34), -26.5, 0, .7, hum=9)
        return p, dict(t60=2.1, wet=1.0, dark=4300, press=1.8, bright=2.4, low=-1.8), -16.4
    # ===================================================================== the Index
    U = 60 / 112 / 2; CH = 'Em|Em|C|B7|Em|Em|Am|B7|' 'C|D|Em|Em|Am|C|F#dim|B7|' 'C|G|Am|Em|F|C|B7sus4|B7'
    R = range(24); A, A2, B = range(0, 8), range(8, 16), range(16, 24)
    t1 = 'E4:2 E4:2 E4:2 B4:2 | A4:3 G4:1 F#4:2 E4:2 | C4:2 C4:2 C4:2 G4:2 | F#4:4 D#4:4 | E4:2 E4:2 E4:2 B4:2 | D5:3 C5:1 B4:2 G4:2 | C5:2 B4:2 A4:2 E4:2 | D#4:4 F#4:4'
    t2 = 'G4:3 C5:1 E5:4 | F#5:3 E5:1 D5:4 | G5:3 F#5:1 E5:2 B4:2 | E5:6 r:2 | C5:3 E5:1 A5:4 | G5:3 E5:1 C5:4 | A5:2 F#5:2 C5:2 A4:2 | B4:4 D#5:4'
    t3 = 'G5:4 E5:2 C5:2 | D5:4 B4:2 G4:2 | E5:3 D5:1 C5:2 A4:2 | B4:6 G4:2 | A4:2 C5:2 F5:4 | G5:3 F#5:1 E5:4 | E5:2 F#5:2 A5:4 | D#5:4 F#5:4'
    under = 'E4:4 G4:4 | G4:4 D4:4 | A4:4 E4:4 | G4:4 B3:4 | F4:4 C4:4 | E4:4 G4:4 | E4:4 F#4:4 | D#4:4 B3:4'
    def base(p, big):
        p.add('rails, low strings', 'cello', p.low(R, [(0, 1.7, 'r', 1), (2, 1.6, 'r', .7), (4, 1.7, 'r', .9), (6, 1.4, 'f', .7)], 38, .78 + .08 * big, .88), -21.2, -.22, .2, 'counter', hum=3)
        p.add('bass', 'bass', p.low(R, [(0, 1.8, 'r', 1), (2, 1.6, 'r', .6), (4, 1.8, 'r', .85), (6, .9, 'r', .5), (7, .9, 'f', .6)], 28, .8, .95), -20.2, 0, .05, hum=3)
        p.add('the machine writes', 'tick', p.beat(R, [(i / 2, 84 + (i * 5) % 9, (.85, .3, .5, .32, .7, .3, .5, .4)[i % 8]) for i in range(16)], .42 + .08 * big), -30 + big, .42, .3, hum=2)
        p.add('short strings', 'spicc', p.arp(R, [(i / 2, (0, 2, 1, 2, 3, 2, 1, 2)[i % 8], 1 if i % 8 == 0 else .44 if i % 2 else .62) for i in range(16)] if big else [(i, (0, 1, 2, 1, 3, 1, 2, 1)[i], 1 if i in (0, 4) else .55) for i in range(8)], 52, .52 + .14 * big, .1), -25 + big, .32, .22, hum=3)
        p.add('taiko', 'taiko', p.beat(R, [(0, 31, 1, 1), (2, 36, .5, 1), (4, 33, .85, 1), (6, 36, .6, 1), (6.5, 38, .5, 1), (7, 38, .7, 1)] if big else [(0, 31, 1, 1), (4, 33, .75, 1), (6, 36, .45, 1)], .84) + p.beat([7, 15, 23], [(4, 38, .7, 1), (5, 38, .75, 1), (6, 40, .85, 1), (7, 40, .95, 1)] if big else [(5, 38, .6, 1), (6, 40, .7, 1), (7, 40, .75, 1)], .84), -20.6, 0, .26, hum=3)
        p.add('drawers', 'spoons', p.beat(R, [(1, 0, .5), (3, 1, .7), (5, 0, .5), (7, 1, .75), (7.5, 2, .5)], .55 + .1 * big), -28.5, -.42, .3, hum=2)
        p.add('one, two, three, four', 'anvil', p.beat([3, 7, 11, 15, 19, 23], [(0, 52, .6, 1), (2, 52, .7, 1), (4, 52, .8, 1), (6, 57, 1, 1)], .6 + .1 * big), -28.5 + big, -.28, .4, hum=3)
        p.add('breath of the shelves', 'swell', [(p.at(q * 8 + 4), p.at(4), 60, .6) for q in (7, 15, 23)], -31, 0, .12, hum=0)
    def index():
        p = Piece('index', 'E', 'harm', U, 8, CH, (4, 4)); base(p, 0)
        p.add('horns that count', 'horn', p.mel(0, t1, .74, leg=.86) + p.mel(8, 'E4:4 G4:4 | F#4:4 A4:4 | G4:4 B4:4 | B4:4 G4:4 | A4:4 E4:4 | G4:4 E4:4 | F#4:4 A4:4 | D#4:4 F#4:4', .68, leg=.96), -19.8, -.14, .34, 'lead', hum=4)
        p.add('reed', 'reed', p.mel(8, t2, .72, leg=.93), -20.4, .2, .4, 'lead', hum=4)
        p.add('strings', 'strings', p.mel(16, t3, .82, leg=.98), -19.8, .14, .32, 'lead', eq=[(2600, 2, 1)])
        p.add('horns below', 'horn', p.mel(16, under, .6, leg=1.0), -23, -.1, .35, 'counter', hum=5)
        p.add('two hundred years of paper', 'choir_oo', p.pad(A, 52, 2, .42) + p.pad(A2, 54, 3, .48) + p.pad(B, 55, 3, .5), -25, 0, .55, hum=8)
        p.add('small brass', 'glock', p.mel(0, 'B5:2 r:6 | r:8 | G5:2 r:6 | r:8 | B5:2 r:6 | r:8 | E5:2 r:6 | F#5:2 r:6', .4), -30, .4, .6, 'lead')
        return p, dict(t60=1.8, wet=.82, dark=4300, press=2.3, bright=3.2, low=-2.2), -14.6
    def index2():
        p = Piece('index2', 'E', 'harm', U, 8, CH, (4, 4)); base(p, 1)
        p.add('strings', 'strings', p.mel(0, 'E5:2 E5:2 E5:2 B5:2 | A5:3 G5:1 F#5:2 E5:2 | C5:2 C5:2 C5:2 G5:2 | F#5:4 D#5:4 | E5:2 E5:2 E5:2 B5:2 | D6:3 C6:1 B5:2 G5:2 | C6:2 B5:2 A5:2 E5:2 | D#5:4 F#5:2 A5:2', .9, leg=.92) + p.mel(8, t2, .92, leg=.96) + p.mel(16, t3, .95, leg=.99), -18.8, .16, .3, 'lead', eq=[(2600, 2, 1)])
        p.add('horns', 'horn', p.mel(0, t1, .86, leg=.9) + p.mel(8, 'E4:4 G4:4 | F#4:4 A4:4 | G4:4 B4:4 | B4:4 G4:4 | A4:4 E4:4 | G4:4 E4:4 | F#4:4 A4:4 | D#4:4 F#4:4', .82, leg=.98) + p.mel(16, under, .84, leg=.99), -19.5, -.16, .3, 'counter', hum=4)
        p.add('whistle runs', 'whistle', p.mel(16, 'C5:1 E5:1 G5:1 E5:1 C6:4 | B4:1 D5:1 G5:1 D5:1 B5:4 | C5:1 E5:1 A5:1 E5:1 C6:4 | B5:1 G5:1 E5:1 G5:1 B5:4 | A5:1 F5:1 C5:1 F5:1 A5:4 | G5:1 E5:1 C5:1 E5:1 G5:4 | B5:2 A5:2 F#5:2 E5:2 | D#5:1 F#5:1 A5:1 F#5:1 B5:4', .5, leg=.92), -23.5, .34, .4, 'lead')
        p.add('choir', 'choir_ah', p.pad(A, 53, 2, .5) + p.pad(A2, 55, 3, .62) + p.pad(B, 57, 3, .7), -22.4, 0, .5, hum=8)
        p.add('cittern', 'cittern', p.arp(R, [(0, 1, .85), (.08, 3, .7), (2, 2, .6), (3, 3, .45), (4, 1, .8), (4.08, 3, .65), (6, 2, .6), (7, 4, .5)], 47, .58, .3), -26.5, -.46, .16, hum=3)
        p.add('deep bell', 'bell', [(p.at(q * 8), 4, num('E4'), .75) for q in (0, 4, 8, 12, 16)], -28, .3, .6)
        return p, dict(t60=1.7, wet=.78, dark=4600, press=2.4, bright=3.6, low=-2.4), -14.2
    return dict(archive=archive, index=index, index2=index2)
