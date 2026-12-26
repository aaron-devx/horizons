"""Music of chapter 17 (World 4, "Coldlink Mine"), our own melodies. Same words as score.py (it imports this file at its end).
Everything in the mine leans on two notes: A E, a falling fourth. That is what the iron bird sings. Only in the last piece the fourth goes up (A D).
minesong = "Forty-One Lines": D minor, the song on the wall. One voice calls, the others answer, and the pick strikes one, two, and rests on three.
tubs = "Zero Days Since": G major, a brisk works band on wheels. In every eighth bar somebody plays an F that does not belong there: the gauge says all is well.
seam = "First Iron": D major, blue and wide. The bell of the bird is far away and answers each fourth bar with A E.
roundtrip = "Round Trip": E minor, seven steps in each bar for seven tubs. The figure of the strings goes in a circle.
canary, canary2 = "Everybody Out": A minor. The tune begins with the two notes. In the middle, in D major, the same two bells go up: somebody has counted to forty-two.
In the second part the bells stay on top of the engine. The same bars and the same speed: the player can change over on any bar line."""
from synth import num
def build(Piece, scale_v):
    # ===================================================================== minesong
    def minesong():
        p = Piece('minesong', 'D', 'harm', .235, 8, 'Dm|Dm|Bb|F|Gm|Dm|A7sus4|A7|' 'Dm|Dm|Bb|F|Gm|Dm|A7|Dm|' 'F|C|Gm|Dm|Bb|F|A7sus4|A7|' 'Dm|Bb|Gm|Dm|Bb|Gm|A7|Dm', (4, 4)); A, B, C, D = [range(i * 8, i * 8 + 8) for i in range(4)]; every = range(32)
        a = 'D5:4 F5:2 G5:2 | A5:6 F5:2 | Bb5:4 D6:4 | C6:6 A5:2 | Bb5:4 G5:4 | A5:6 F5:2 | E5:4 D5:4 | C#5:6 r:2'
        a2 = 'D5:4 F5:2 G5:2 | A5:6 D6:2 | Bb5:4 D6:4 | C6:4 F5:4 | D6:4 Bb5:4 | A5:4 F5:4 | E5:4 C#5:4 | D5:6 r:2'
        b = 'F5:3 G5:1 A5:4 | G5:3 E5:1 C5:4 | D5:3 Bb4:1 G4:4 | A4:6 r:2 | D5:3 F5:1 Bb5:4 | A5:3 G5:1 F5:4 | E5:4 D5:4 | C#5:6 r:2'
        c = 'D5:4 F5:2 A5:2 | D5:4 Bb4:4 | G4:4 Bb4:4 | A4:4 F4:4 | D5:4 F5:4 | G5:4 D5:4 | C#5:4 E5:4 | D5:8'
        call = lambda q, m, v: [x for x in p.mel(q, m, v, up=-12, leg=1.0)]
        p.add('one calls', 'cello', call(0, a, .74) + call(8, a2, .66) + call(24, c, .6), -19.4, -.12, .36, 'lead', hum=7); p.add('the others answer', 'choir_oo', p.mel(8, a2, .5, up=-12, leg=1.0) + p.pad(range(2, 4), 50, 3, .44) + p.pad(range(6, 8), 50, 3, .44) + p.pad(C, 53, 3, .42) + p.mel(24, c, .5, leg=1.0), -22.6, .06, .7, 'lead', hum=8)
        p.add('reed', 'reed', p.mel(16, b, .56, leg=.94), -21, .2, .4, 'lead', hum=7); p.add('strings', 'strings', p.pad(B, 53, 3, .28) + p.pad(C, 53, 3, .34) + p.pad(D, 53, 3, .4), -24.4, .24, .46, hum=7)
        p.add('harp', 'harp', p.arp(list(B) + list(C) + list(D), [(0, 0, .7), (2, 2, .4), (3, 3, .34), (5, 3, .4), (6, 2, .34)], 45, .42, 1.1), -24.6, .36, .44, hum=7); p.add('low', 'bass', p.low(every, [(0, 3.6, 'r', 1), (4, 3.4, 'f', .5)], 26, .74, .95), -21, 0, .1, hum=5)
        p.add('one, two', 'anvil', p.beat(every, [(0, 72, .8, 1), (2, 74, .66, 1)], .44), -27.2, -.34, .5, hum=3); p.add('a boot on wood', 'taiko', p.beat(every, [(0, 34, .8, 1), (2, 40, .4, 1)], .5), -23.6, .1, .34, hum=3)
        p.add('chain', 'chain', p.beat(range(3, 32, 4), [(4, 50, .5, 3)], .4), -31.6, .3, .4, hum=2); p.add('drops', 'drop', p.beat([1, 5, 9, 13, 18, 22, 27, 30], [(6, 76, .6, 1)], .4), -30, -.44, .8, hum=4)
        p.add('the bird, far away', 'bell', [(p.at(q * 8 + s), 3.0, num(n), v) for q in (15, 31) for s, n, v in ((2, 'A5', .4), (4, 'E5', .44))], -29, .2, 1.0)
        return p, dict(t60=2.8, wet=1.0, dark=4000, press=1.9, bright=2.6, low=-1.8), -16.4
    # ===================================================================== tubs
    def tubs():
        p = Piece('tubs', 'G', 'major', .13, 8, 'G|G|C|G|Am|D7|G|D7|' 'G|G|C|G|Am|D7|G|G7|' 'C|C|G|G|A7|A7|D7|D7|' 'Em|B7|Em|C|Am|G|D7|D7|' 'G|G|C|G|Am|D7|G|G7|' 'C|G|C|G|Am|D7|G|G', (4, 4)); A, A2, B, C, D, E = [range(i * 8, i * 8 + 8) for i in range(6)]; every = range(48)
        a = 'G5:2 B5:1 G5:1 D5:2 G5:2 | B5:2 D6:1 B5:1 G5:4 | E5:2 G5:1 E5:1 C6:2 G5:2 | B5:2 G5:2 D5:4 | C6:2 A5:1 C6:1 E6:2 C6:2 | A5:2 F#5:1 A5:1 D6:4 | B5:2 G5:2 D5:2 G5:2 | F#5:4 D5:4'
        a2 = 'G5:2 B5:1 G5:1 D5:2 G5:2 | B5:2 D6:1 B5:1 G5:4 | E5:2 G5:1 E5:1 C6:2 G5:2 | B5:2 G5:2 D5:4 | C6:2 B5:1 A5:1 E5:2 A5:2 | F#5:2 A5:1 F#5:1 D5:4 | G5:2 B5:2 D6:2 B5:2 | G5:4 F5:4'
        b = 'E5:3 F#5:1 G5:4 | C6:3 B5:1 G5:4 | D5:3 E5:1 G5:4 | B5:3 A5:1 G5:4 | E5:3 F#5:1 A5:4 | C#6:3 B5:1 A5:4 | F#5:3 G5:1 A5:4 | C6:4 A5:4'
        c = 'B5:4 G5:2 E5:2 | D#5:4 F#5:2 B5:2 | G5:4 E5:4 | C6:4 G5:4 | A5:4 E5:4 | G5:4 D5:4 | F#5:2 A5:2 C6:2 A5:2 | D6:4 r:4'
        e = 'E6:2 C6:1 E6:1 G6:4 | D6:2 B5:1 D6:1 G5:4 | E6:2 C6:1 E6:1 G6:2 E6:2 | D6:2 B5:2 G5:4 | C6:2 A5:1 C6:1 E6:4 | D6:2 C6:1 A5:1 F#5:4 | G5:2 B5:1 D6:1 G6:4 | G5:4 r:4'
        p.add('squeeze box', 'squeeze', p.mel(0, a, .68, leg=.8) + p.mel(8, a2, .7, leg=.8) + p.mel(40, e, .72, leg=.8), -20.4, -.18, .22, 'lead', hum=4); p.add('whistle', 'whistle', p.mel(8, a2, .4, leg=.8) + p.mel(32, a2, .56, leg=.8), -22, .2, .3, 'lead', hum=4)
        p.add('strings', 'strings', p.mel(16, b, .74, leg=.92) + p.mel(40, e, .56, leg=.9) + p.pad(C, 55, 3, .3), -20.6, .14, .28, 'lead', hum=5); p.add('reed', 'reed', p.mel(24, c, .66, leg=.86) + p.mel(32, a2, .4, leg=.8), -20.8, -.1, .28, 'lead', hum=5)
        p.add('um', 'bass', p.low(every, [(0, 1.4, 'r', 1), (4, 1.4, 'f', .8)], 31, .78, .7), -20.4, 0, .06, hum=3); p.add('pah', 'lute', p.arp(every, [(2, 1, .74), (2, 2, .66), (6, 1, .7), (6, 2, .62)], 50, .48, .16), -23.2, .32, .18, hum=3)
        p.add('sixteen wheels', 'spoons', p.beat(every, [(0, 0, .6), (1, 1, .3), (2, 0, .7), (3, 1, .3), (4, 0, .6), (5, 1, .3), (6, 0, .7), (7, 1, .36)], .4), -27, -.38, .16, hum=2); p.add('joints of the rail', 'anvil', p.beat(every, [(2, 70, .7, 1), (3, 72, .4, 1)], .4), -28.4, .42, .24, hum=2)
        p.add('drum', 'frame', p.beat(every, [(0, 0, 1), (4, 1, .7), (6, 2, .4), (7, 2, .5)], .5), -24.6, .04, .16, hum=2); p.add('a bell on a rope', 'glock', [(p.at(q * 8 + i), .7, num('G6'), .5) for q in (7, 15, 39, 47) for i in (4, 5, 6)], -27, .3, .4)
        p.add('low brass', 'horn', p.low(list(C) + list(E), [(0, 3.0, 'r', .8), (4, 3.0, 'f', .6)], 43, .56, .86), -23.6, -.24, .3, hum=4)
        return p, dict(t60=1.5, wet=.75, dark=4900, press=2.0, bright=2.8, low=-2.0), -15.4
    # ===================================================================== seam
    def seam():
        p = Piece('seam', 'D', 'major', .28, 8, 'D|Bm|G|A7sus4|D|F#m|G|A7sus4|' 'Bm|G|D|A|Em|G|A7sus4|A7|' 'G|A|F#m|Bm|Em|D|A7sus4|D', (4, 4)); A, B, C = [range(i * 8, i * 8 + 8) for i in range(3)]; every = range(24)
        a = 'F#5:4 A5:4 | D5:8 | B4:4 D5:4 | E5:8 | F#5:4 A5:4 | C#6:6 A5:2 | B5:4 D5:4 | E5:8'
        b = 'D5:4 F#5:4 | B5:6 G5:2 | A5:4 F#5:4 | E5:6 C#5:2 | G5:4 B5:4 | D6:4 B5:4 | A5:4 D5:4 | C#5:6 r:2'
        c = 'B5:4 D6:4 | C#6:4 A5:4 | A5:4 F#5:4 | D5:6 F#5:2 | G5:4 E5:4 | F#5:4 A5:4 | E5:4 D5:4 | D5:8'
        p.add('piano', 'piano', p.mel(0, a, .54, leg=1.0) + p.mel(16, c, .5, leg=1.0), -20.4, .1, .5, 'lead', hum=8); p.add('strings', 'strings', p.mel(8, b, .6, leg=1.0) + p.pad(A, 54, 3, .24) + p.mel(16, c, .44, leg=1.0), -21.4, -.14, .5, 'lead', hum=8)
        p.add('blue iron hums', 'choir_oo', p.pad(every, 54, 3, .44), -23.4, 0, .8, hum=9); p.add('it glitters', 'glock', p.arp(every, [(1, 2, .4), (3, 3, .5), (5, 4, .4), (6, 3, .3)], 74, .36, 1.0), -27.6, .4, .8, hum=8)
        p.add('harp', 'harp', p.arp(every, [(0, 0, .7), (2, 2, .4), (4, 3, .5), (6, 4, .38)], 45, .44, 1.4), -23.8, -.34, .5, hum=8); p.add('low', 'bass', p.low(every, [(0, 7.2, 'r', 1)], 26, .72, 1.0), -21.4, 0, .1, hum=6)
        p.add('the bird, far away', 'bell', [(p.at(q * 8 + s), 3.6, num(n), v) for q in (3, 7, 14, 22) for s, n, v in ((2, 'A5', .5), (4, 'E5', .54))], -25.6, .24, 1.0, 'counter'); p.add('water', 'water', p.beat(range(0, 24, 4), [(0, 50, .4, 24)], .4), -34, .2, .5, hum=2)
        p.add('one step', 'taiko', p.beat(range(0, 24, 2), [(0, 30, .6, 1)], .44), -26.4, 0, .5, hum=4)
        return p, dict(t60=3.8, wet=1.25, dark=5000, press=1.7, bright=2.8, low=-1.6), -17.0
    # ===================================================================== roundtrip
    def roundtrip():
        p = Piece('roundtrip', 'E', 'harm', .16, 7, 'Em|Em|C|B7|Em|Am|B7|B7|' 'Em|G|C|D|Am|Em|B7|B7|' 'C|D|G|Em|C|Am|B7sus4|B7|' 'Em|Em|C|B7|Em|Am|B7|Em|' 'Am|Em|F#7|B7|C|Am|B7|Em', (2, 2, 3)); A, B, C, D, E = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40); L = list(A) + list(B) + list(D) + list(E)
        a = 'E5:2 G5:2 B5:3 | G5:2 E5:2 B4:3 | C5:2 E5:2 G5:3 | F#5:2 D#5:2 B4:3 | E5:2 G5:2 B5:3 | C6:2 A5:2 E5:3 | D#5:2 F#5:2 A5:3 | B5:4 r:3'
        b = 'E6:2 B5:2 G5:3 | D6:2 B5:2 G5:3 | C6:2 G5:2 E5:3 | A5:2 D6:2 F#5:3 | C6:2 E6:2 A5:3 | B5:2 G5:2 E5:3 | F#5:2 A5:2 D#6:3 | B5:4 r:3'
        c = 'G5:4 E5:3 | F#5:4 A5:3 | B5:4 G5:3 | E5:4 B5:3 | C6:4 G5:3 | A5:4 C6:3 | B5:4 E5:3 | D#5:4 r:3'
        e = 'C6:2 E6:2 A5:3 | G5:2 E6:2 B5:3 | A#5:2 C#6:2 F#5:3 | D#6:2 B5:2 F#5:3 | G5:2 C6:2 E6:3 | A5:2 C6:2 E6:3 | D#6:2 A5:2 F#5:3 | E5:4 r:3'
        p.add('low strings', 'cello', p.mel(0, a, .84, up=-12, leg=.86) + p.mel(24, a, .8, up=-12, leg=.86), -19.6, -.14, .24, 'lead', hum=4); p.add('strings', 'strings', p.mel(8, b, .84, leg=.86) + p.mel(24, a, .84, leg=.86) + p.mel(32, e, .92, leg=.88), -19.4, .16, .26, 'lead', hum=4, eq=[(2600, 2, 1)])
        p.add('horns', 'horn', p.mel(16, c, .76, up=-12, leg=.98) + p.mel(32, e, .6, up=-12, leg=.9), -20, -.1, .38, 'lead', hum=4); p.add('reed', 'reed', p.mel(8, b, .46, leg=.8) + p.mel(16, c, .4, leg=.9), -21.8, -.26, .28, 'lead', hum=4)
        p.add('round and round', 'spicc', p.arp(L, [(0, 0, .84), (1, 1, .5), (2, 2, .7), (3, 3, .5), (4, 4, .8), (5, 3, .5), (6, 1, .54)], 50, .58, .05), -22.6, .32, .2, hum=2); p.add('bass', 'bass', p.low(L, [(0, 1.6, 'r', 1), (2, 1.4, 'r', .6), (4, 2.4, 'f', .86)], 28, .86, .74) + p.low(C, [(0, 3.6, 'r', .9), (4, 2.6, 'f', .7)], 28, .76), -20, 0, .06, hum=3)
        p.add('seven tubs', 'taiko', p.beat(L, [(0, 28, 1, 1), (2, 36, .5, 1), (4, 32, .84, 1), (6, 40, .44, 1)], .82) + p.beat(C, [(0, 28, .9, 1), (4, 34, .6, 1)], .7), -20.6, 0, .24, hum=3); p.add('sticks', 'frame', p.beat(every, [(1, 2, .4), (2, 1, .6), (4, 1, .76), (5, 2, .4), (6, 2, .5)], .54), -25.4, -.12, .18, hum=2)
        p.add('couplings', 'chain', p.beat(every, [(4, 50, .5, 2)], .44), -30, .2, .3, hum=2); p.add('joints of the rail', 'anvil', p.beat(every, [(2, 72, .7, 1), (3, 74, .44, 1)], .46), -28, .4, .26, hum=3)
        p.add('voices', 'choir_ah', p.pad(C, 55, 3, .5) + p.pad(E, 55, 3, .46), -24.6, 0, .5, hum=5); p.add('it breathes in', 'swell', [(p.at(q * 7 + 2), p.at(5), 62, .56) for q in (7, 15, 23, 31, 39)], -29, 0, .22, hum=0)
        return p, dict(t60=1.8, wet=.85, dark=4600, press=2.2, bright=2.9, low=-2.2), -15.0
    # ===================================================================== Everybody Out
    U = 60 / 126 / 2; CH = 'Am|Am|F|E7|Am|Dm|E7|Am|' 'C|G|Dm|Am|F|C|E7sus4|E7|' 'D|G|D|A|Bm|G|A7sus4|A7|' 'Am|F|Dm|E7|Am|Dm/F|E7|Am'
    S1, S2, S3, S4 = [range(i * 8, i * 8 + 8) for i in range(4)]; R = range(32); L = list(S1) + list(S2) + list(S4)
    t1 = 'A5:4 E5:4 | C6:3 B5:1 A5:4 | A5:4 F5:4 | G#5:2 B5:2 E5:4 | A5:4 E5:4 | F5:3 A5:1 D6:4 | B5:2 G#5:2 E5:4 | A5:6 r:2'
    t2 = 'G5:3 E5:1 C5:4 | D5:3 G5:1 B5:4 | A5:3 F5:1 D5:4 | E5:6 C5:2 | A5:3 C6:1 F5:4 | G5:3 E5:1 C6:4 | B5:4 A5:4 | G#5:4 B5:4'
    t3 = 'A5:4 D6:4 | B5:2 D6:2 G5:4 | A5:4 D6:4 | E6:2 C#6:2 A5:4 | F#6:4 D6:4 | B5:2 D6:2 G6:4 | E6:4 D6:4 | C#6:6 r:2'
    t4 = 'A5:4 E5:4 | C6:4 A5:4 | F5:2 A5:2 D6:4 | B5:2 D6:2 G#5:4 | A5:4 E6:4 | D6:3 A5:1 F5:4 | E5:2 B5:2 G#5:4 | A5:6 r:2'
    o1 = 'C5:4 A4:4 | E5:4 C5:4 | F5:4 C5:4 | E5:4 G#4:4 | C5:4 A4:4 | D5:4 F5:4 | G#4:4 B4:4 | C5:6 r:2'
    o2 = 'E5:4 G4:4 | B4:4 D5:4 | F5:4 A4:4 | C5:4 A4:4 | C5:4 A4:4 | E5:4 G5:4 | E5:4 D5:4 | B4:4 E5:4'
    o4 = 'C5:4 A4:4 | A4:4 F5:4 | A5:4 F5:4 | G#5:4 E5:4 | C6:4 A5:4 | A5:4 D5:4 | B4:4 D5:4 | C5:6 r:2'
    def base(p, big):
        p.add('bass', 'bass', p.low(L, [(0, 1.8, 'r', 1), (3, .9, 'r', .6), (4, 1.8, 'r', .86), (6, .9, 'f', .7)], 28, .88, .76) + p.low(S3, [(0, 3.6, 'r', .9), (4, 3.6, 'f', .7)], 26, .74), -19.8, 0, .06, hum=3)
        p.add('long legs', 'spicc', p.arp(L, [(0, 0, .86), (1, 2, .5), (2, 1, .66), (3, 0, .5), (4, 3, .8), (5, 2, .5), (6, 1, .7), (7, 2, .5)], 45, .6 + .08 * big, .06) + p.arp(S3, [(0, 0, .7), (2, 1, .5), (4, 2, .6), (6, 1, .5)], 50, .5, .1), -22.4 + big, .3, .2, hum=2)
        p.add('cello', 'cello', p.low(R, [(0, 3.4, 'r', .9), (4, 3.4, 'f', .7)], 40, .62 + .08 * big, .96), -22.8, -.24, .24, 'counter', hum=4)
        p.add('two notes', 'bell', [(p.at(q * 8 + s), 2.3 if s else 3.2, num(n), .8) for q in (0, 4, 24, 28) for s, n in ((0, 'A4'), (4, 'E4'))] + [(p.at(q * 8 + s), 3.4, num(n), .84) for q in (16, 18) for s, n in ((0, 'A4'), (4, 'D5'))], -23.4, -.1, .6, 'counter', hum=3)
        p.add('taiko', 'taiko', p.beat(L, [(0, 28, 1, 1), (3, 38, .5, 1), (4, 32, .8, 1)] + ([(6, 38, .5, 1), (7, 40, .4, 1)] if big else []), .86) + p.beat(S3, [(0, 28, .8, 1), (4, 34, .5, 1)], .66), -20.4, 0, .28, hum=3)
        p.add('sticks', 'frame', p.beat(L, [(1, 2, .4), (2, 1, .76), (5, 2, .4), (6, 1, .8), (7, 2, .44)], .54 + .08 * big), -25.4, -.14, .2, hum=2); p.add('iron feet', 'anvil', p.beat(L, [(0, 67, .6, 1), (4, 69, .7, 1)], .5), -28, .4, .34, hum=3)
        p.add('it counts', 'tick', p.beat(S3, [(i, 0, .8 if i % 4 == 0 else .5, 1) for i in range(8)], .5), -27.6, .3, .2, hum=1); p.add('chains', 'chain', p.beat(R, [(0, 50, .5, 3)], .4), -31, -.2, .3, hum=2); p.add('it breathes in', 'swell', [(p.at(q * 8 + 3), p.at(5), 64, .5) for q in (7, 15, 23, 31)], -30, 0, .2, hum=0)
    def canary():
        p = Piece('canary', 'A', 'harm', U, 8, CH, (4, 4)); base(p, 0)
        p.add('strings', 'strings', p.mel(0, t1, .84, leg=.94) + p.mel(8, t2, .84, leg=.94) + p.mel(24, t4, .86, leg=.94), -19.2, .16, .28, 'lead', hum=4, eq=[(2600, 2, 1)]); p.add('horns', 'horn', p.mel(8, o2, .66, up=-0, leg=.96) + p.mel(24, t4, .76, up=-12, leg=.96), -20, -.12, .38, 'lead', hum=4)
        p.add('forty-two', 'glock', p.mel(16, t3, .5, leg=.7), -23.6, .3, .6, 'lead', hum=4); p.add('somebody small', 'whistle', p.mel(16, t3, .6, leg=.92), -21, -.18, .4, 'lead', hum=5); p.add('voices', 'choir_oo', p.pad(S3, 54, 3, .5) + p.pad(S4, 52, 3, .4), -24.8, 0, .6, hum=6)
        return p, dict(t60=2.6, wet=1.0, dark=4600, press=2.2, bright=3.0, low=-2.2), -14.8
    def canary2():
        p = Piece('canary2', 'A', 'harm', U, 8, CH, (4, 4)); base(p, 1)
        p.add('strings', 'strings', p.mel(0, t1, .92, leg=.94) + p.mel(8, t2, .92, leg=.94) + p.mel(16, t3, .88, leg=.92) + p.mel(24, t4, .98, leg=.94), -18.8, .2, .28, 'lead', hum=4, eq=[(2600, 2, 1)]); p.add('horns', 'horn', p.mel(0, o1, .72, leg=.96) + p.mel(8, o2, .72, leg=.96) + p.mel(16, t3, .7, up=-12, leg=.94) + p.mel(24, t4, .88, up=-12, leg=.94), -19.8, -.12, .4, 'lead', hum=4)
        p.add('reed', 'reed', p.mel(24, o4, .66, leg=.92), -21.4, -.34, .3, 'lead', hum=4); p.add('forty-two', 'glock', p.mel(16, t3, .5, up=12, leg=.7), -25, .34, .6, 'lead', hum=4)
        p.add('voices', 'choir_ah', p.pad(S1, 52, 3, .4) + p.pad(S2, 52, 3, .44) + p.pad(S3, 54, 3, .54) + p.pad(S4, 52, 3, .54), -23.6, 0, .55, hum=5)
        return p, dict(t60=2.6, wet=1.0, dark=4700, press=2.3, bright=3.1, low=-2.2), -14.4
    return dict(minesong=minesong, tubs=tubs, seam=seam, roundtrip=roundtrip, canary=canary, canary2=canary2)
