"""Music of chapter 16 (World 4, "The Cold Road"), our own melodies. Same words as score.py (it imports this file at its end).
Snow swallows echoes: the pieces of the road are dry and thin, the pieces of the ice tunnel ring.
coldroad = "Nobody's Footprints": E minor, slow steps in snow. One foot is always missing: the drum of the left foot is silent in every second bar.
soup = "Soup for Six": G major waltz. Squeeze box, lute, and the lid of a pot on every second bar. For the shed of the mittens and for the field kitchen.
whisper = "Whisper Pass": B minor, nearly nothing: skills are loud there, so the music holds its breath. Piano, icicles, low voices.
nine = "Only Nine More": B minor, nine steps in each bar (two, two, two and three). The tune wants to sit down at the end of each line, and each time it stands up again.
plough, plough2 = "Road Open": D minor. The horn of the Plough is a plain fifth (D A), its engine is the string figure. In the middle seven notes answer in D major: seven footprints.
In the second part the seven notes stay, on top of the engine. The same bars and the same speed: the player can change over on any bar line."""
from synth import num
def build(Piece, scale_v):
    # ===================================================================== coldroad
    def coldroad():
        p = Piece('coldroad', 'E', 'harm', .235, 8, 'Em|Em|C|G|Am|Em|B7sus4|B7|' 'Em|D|C|Am|Em|C|B7sus4|B7|' 'C|D|G|Em|Am|D|G|B7|' 'Em|C|Am|B7|Em|C|Am B7|Em', (4, 4)); A, B, C, D = [range(i * 8, i * 8 + 8) for i in range(4)]; every = range(32)
        a = 'E4:6 F#4:2 | B4:8 | G4:6 E4:2 | D5:6 B4:2 | C5:4 A4:4 | B4:6 G4:2 | E4:4 F#4:4 | D#4:6 r:2'
        b = 'E5:2 F#5:2 B5:4 | A5:3 B5:1 F#5:4 | E5:2 G5:2 C6:4 | C6:2 B5:2 A5:4 | G5:2 B5:2 E6:4 | E6:4 C6:4 | B5:6 A5:2 | F#5:6 r:2'
        c = 'E5:3 G5:1 C6:4 | A5:3 D6:1 F#5:4 | G5:3 B5:1 D6:4 | B5:6 G5:2 | C6:3 B5:1 A5:4 | F#5:3 A5:1 D6:4 | B5:3 A5:1 G5:4 | F#5:4 D#5:4'
        d = 'E5:2 F#5:2 B5:4 | G5:6 E5:2 | A5:3 B5:1 C6:4 | B5:4 A5:2 F#5:2 | E5:2 F#5:2 B5:4 | E6:6 C6:2 | A5:4 D#5:4 | E5:8'
        p.add('piano', 'piano', p.mel(0, a, .62, leg=1.0) + p.mel(24, d, .4, leg=.96), -20.4, -.14, .4, 'lead', hum=7); p.add('cello', 'cello', p.mel(8, b, .68, up=-12, leg=1.0) + p.mel(24, d, .58, up=-12, leg=1.0), -19.8, .14, .36, 'lead', hum=7)
        p.add('a whistle in the wind', 'whistle', p.mel(16, c, .54, leg=.96), -21.4, -.24, .5, 'lead', hum=7); p.add('strings', 'strings', p.mel(24, d, .72, leg=.98) + p.pad(A, 52, 3, .22) + p.pad(C, 55, 3, .36), -22.4, .2, .44, hum=7)
        p.add('voices', 'choir_oo', p.pad(B, 52, 3, .34) + p.pad(C, 55, 3, .36) + p.pad(D, 52, 3, .46), -25.6, 0, .66, hum=8); p.add('harp', 'harp', p.arp(list(B) + list(C), [(0, 0, .7), (2, 2, .4), (3, 3, .34), (4, 4, .5), (6, 3, .38), (7, 2, .3)], 45, .44, 1.1) + p.arp(D, [(0, 0, .7), (3, 2, .4), (4, 3, .5), (6, 2, .38)], 45, .46, 1.2), -23.8, .36, .42, hum=7)
        p.add('icicles', 'glock', [(p.at(q * 8 + s), 1.8, num(n), v) for q, s, n, v in ((1, 6, 'B6', .4), (3, 6, 'D6', .34), (5, 6, 'B6', .4), (7, 6, 'D#6', .3), (11, 6, 'E6', .34), (15, 6, 'F#6', .34), (19, 6, 'E6', .36), (23, 6, 'B6', .3), (27, 6, 'F#6', .34), (31, 4, 'E6', .4))], -27.4, .42, .7)
        p.add('low', 'bass', p.low(every, [(0, 5.4, 'r', 1), (6, 1.6, 'f', .5)], 28, .74, .95), -21.2, 0, .1, hum=5); p.add('right foot', 'shaker', p.beat(every, [(0, 60, .9, 1), (4, 60, .7, 1)], .62), -25.6, .12, .16, hum=2)
        p.add('right foot, low', 'frame', p.beat(every, [(0, 0, .8), (4, 1, .5)], .46), -26.4, .1, .2, hum=2); p.add('left foot, sometimes', 'frame', p.beat(range(0, 32, 2), [(2, 1, .7), (6, 1, .6)], .46), -26.4, -.2, .2, hum=2)
        return p, dict(t60=2.2, wet=.85, dark=4400, press=1.9, bright=2.7, low=-1.8), -16.2
    # ===================================================================== soup
    def soup():
        p = Piece('soup', 'G', 'major', .172, 6, 'G|G|C|G|Em|Am|D7|D7|' 'G|G|C|G|Am|D7|G|G|' 'C|C|G|G|Am|D7|G|G7|' 'C|G/B|Am|G|C|G|A7|D7|' 'G|G|C|G|Em|Am|D7|D7|' 'G|G|C|G|Am|D7|G|G', (2, 2, 2)); A, A2, B, C, D, E = [range(i * 8, i * 8 + 8) for i in range(6)]; every = range(48)
        a = 'D5:2 G5:2 B5:2 | B5:3 A5:1 G5:2 | E5:2 G5:2 C6:2 | B5:4 G5:2 | G5:2 B5:2 E6:2 | C6:3 B5:1 A5:2 | F#5:2 A5:2 D6:2 | C6:2 A5:2 F#5:2'
        a2 = 'D5:2 G5:2 B5:2 | D6:3 B5:1 G5:2 | E5:2 G5:2 C6:2 | B5:4 G5:2 | A5:2 C6:2 E6:2 | D6:2 C6:2 A5:2 | G5:2 B5:2 D6:2 | G5:5 r:1'
        b = 'E5:2 C5:2 E5:2 | G5:4 E5:2 | D5:2 B4:2 D5:2 | G5:4 D5:2 | C5:2 E5:2 A5:2 | F#5:2 A5:2 C6:2 | B5:3 A5:1 G5:2 | F5:4 D5:2'
        c = 'E6:3 D6:1 C6:2 | D6:3 B5:1 G5:2 | C6:3 B5:1 A5:2 | B5:4 G5:2 | G5:2 C6:2 E6:2 | D6:4 B5:2 | C#6:2 A5:2 E6:2 | D6:4 F#5:2'
        p.add('squeeze box', 'squeeze', p.mel(0, a, .66, leg=.9) + p.mel(8, a2, .68, leg=.9) + p.mel(40, a2, .7, leg=.9), -20.6, -.18, .26, 'lead', hum=6); p.add('reed', 'reed', p.mel(16, b, .62, leg=.86) + p.mel(32, a, .5, leg=.86), -20.8, .18, .28, 'lead', hum=6)
        p.add('strings', 'strings', p.mel(24, c, .72, leg=.94) + p.mel(40, a2, .42, leg=.94), -20.4, .1, .32, 'lead', hum=6); p.add('somebody whistles', 'whistle', p.mel(32, a, .5, leg=.88) + p.mel(8, a2, .22, up=12, leg=.8), -21.8, -.1, .38, 'lead', hum=6)
        p.add('um', 'bass', p.low(every, [(0, 1.8, 'r', 1)], 31, .74, .8), -20.8, 0, .08, hum=4); p.add('pah pah', 'lute', p.arp(every, [(2, 1, .74), (2, 2, .66), (4, 1, .7), (4, 2, .6)], 50, .46, .22), -23.6, .3, .22, hum=4)
        p.add('harp', 'harp', p.arp(list(B) + list(C), [(0, 0, .7), (1, 2, .4), (2, 3, .46), (3, 4, .5), (4, 3, .4), (5, 2, .34)], 47, .42, .8), -24.4, -.36, .32, hum=6); p.add('they hum', 'choir_oo', p.pad(C, 55, 3, .46) + p.pad(E, 55, 3, .4), -25.6, 0, .6, hum=8)
        p.add('the lid', 'anvil', p.beat(range(1, 48, 2), [(0, 66, .8, 1), (2, 70, .4, 1)], .4), -29, .4, .28, hum=3); p.add('spoons', 'spoons', p.beat(every, [(2, 0, .7), (4, 1, .6), (5, 1, .3)], .44), -28, -.4, .22, hum=2)
        p.add('a drum', 'frame', p.beat(every, [(0, 0, .9), (2, 2, .44), (4, 2, .4)], .44), -26, .06, .2, hum=2); p.add('bowls', 'glock', [(p.at(q * 6 + 2 * i), 1.2, num(n), .44) for q in (7, 15, 31, 39, 47) for i, n in enumerate(('G6', 'B6', 'D7') if q in (15, 47) else ('D6', 'F#6', 'A6'))], -27.6, .36, .5)
        return p, dict(t60=1.5, wet=.8, dark=4800, press=1.8, bright=2.6, low=-1.8), -16.0
    # ===================================================================== whisper
    def whisper():
        p = Piece('whisper', 'B', 'harm', .27, 8, 'Bm|Bm|G|Em|Bm|G|F#7sus4|F#7|' 'Bm|D|G|Em|Bm|G|F#7|F#7|' 'G|D|Em|Bm|G|Em|F#7|Bm', (4, 4)); A, B, C = [range(i * 8, i * 8 + 8) for i in range(3)]; every = range(24)
        a = 'B4:2 C#5:2 F#5:4 | D5:8 | r:2 B4:2 D5:4 | E5:6 r:2 | B4:2 C#5:2 F#5:4 | G5:8 | r:2 F#5:2 B4:4 | A#4:6 r:2'
        b = 'F#5:6 D5:2 | A5:8 | B5:6 G5:2 | G5:4 E5:4 | F#5:6 D5:2 | D5:8 | C#5:4 E5:4 | A#4:6 r:2'
        c = 'B5:4 D5:4 | A5:4 F#5:4 | G5:4 B5:4 | F#5:8 | D5:4 G5:4 | E5:4 G5:4 | F#5:4 C#5:4 | B4:6 r:2'
        p.add('piano', 'piano', p.mel(0, a, .5, leg=1.0) + p.mel(16, c, .54, leg=1.0), -20.4, .12, .5, 'lead', hum=8); p.add('a cello under the ice', 'cello', p.mel(8, b, .5, up=-12, leg=1.0), -21, -.16, .5, 'lead', hum=8)
        p.add('voices', 'choir_oo', p.pad(A, 54, 3, .3) + p.pad(B, 54, 3, .4) + p.pad(C, 54, 3, .46), -23.8, 0, .8, hum=9); p.add('strings hold their breath', 'strings', p.pad(B, 59, 3, .26) + p.pad(C, 59, 3, .34), -26.4, .24, .6, hum=9)
        p.add('icicles', 'glock', p.arp(every, [(3, 3, .5), (7, 4, .34)], 74, .4, .9), -28, .4, .8, hum=8); p.add('harp', 'harp', p.arp(every, [(0, 0, .7), (4, 2, .44), (6, 3, .34)], 42, .4, 1.4), -24.6, -.34, .56, hum=8)
        p.add('the mountain', 'bass', p.low(range(0, 24, 2), [(0, 7, 'r', 1)], 23, .7, 1.0), -21.6, 0, .1, hum=5); p.add('one drop', 'drop', p.beat([1, 3, 9, 11, 17, 19], [(5, 74, .6, 1)], .4), -29, -.44, .8, hum=4)
        p.add('snow', 'water', p.beat(range(0, 24, 4), [(0, 50, .4, 24)], .4), -34, .2, .5, hum=2)
        return p, dict(t60=3.6, wet=1.25, dark=4600, press=1.7, bright=2.6, low=-1.6), -17.4
    # ===================================================================== nine
    def nine():
        p = Piece('nine', 'B', 'harm', .132, 9, 'Bm|Bm|G|F#7|Em|Bm|F#7|G|' 'Em|A7|D|G|Em|Bm|F#7|F#7|' 'G|D|Em|Bm|G|D|F#7|F#7|' 'Bm|Bm|G|F#7|Em|Bm|F#7|G|' 'Em|Bm|G|D|Em|Bm|F#7|Bm', (2, 2, 2, 3)); A, B, C, D, E = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40); L = list(A) + list(B) + list(D) + list(E)
        a = 'B4:2 D5:2 F#5:2 B5:3 | F#5:2 D5:2 B4:2 F#5:3 | G5:2 B5:2 D6:2 B5:3 | A#5:2 C#6:2 E6:2 C#6:3 | B5:2 G5:2 E5:2 G5:3 | F#5:2 D5:2 B4:2 D5:3 | C#5:2 E5:2 F#5:2 A#5:3 | B5:6 G5:3'
        b = 'E5:2 G5:2 B5:2 E6:3 | C#6:2 A5:2 G5:2 E5:3 | F#5:2 A5:2 D6:2 F#6:3 | D6:2 B5:2 G5:2 D5:3 | G5:2 B5:2 E6:2 G5:3 | F#5:2 B5:2 D6:2 F#5:3 | E5:2 F#5:2 A#5:2 C#6:3 | A#5:6 r:3'
        c = 'B5:4 G5:5 | A5:4 F#5:5 | G5:4 E5:5 | F#5:4 D5:5 | D6:4 B5:5 | A5:4 D6:5 | C#6:4 A#5:5 | F#5:6 r:3'
        e = 'E6:2 B5:2 G5:2 E5:3 | D6:2 B5:2 F#5:2 D5:3 | G5:2 B5:2 D6:2 G6:3 | F#6:2 D6:2 A5:2 F#5:3 | G5:2 B5:2 E6:2 B5:3 | F#5:2 B5:2 D6:2 F#6:3 | E6:2 C#6:2 A#5:2 F#5:3 | B5:6 r:3'
        p.add('low strings', 'cello', p.mel(0, a, .84, up=-12, leg=.84) + p.mel(24, a, .8, up=-12, leg=.84), -19.6, -.14, .24, 'lead', hum=4); p.add('strings', 'strings', p.mel(8, b, .82, leg=.86) + p.mel(24, a, .84, leg=.86) + p.mel(32, e, .92, leg=.88), -19.4, .16, .26, 'lead', hum=4, eq=[(2600, 2, 1)])
        p.add('horns', 'horn', p.mel(16, c, .74, up=-12, leg=.98) + p.mel(32, e, .6, up=-12, leg=.9), -20, -.1, .38, 'lead', hum=4); p.add('reed', 'reed', p.mel(8, b, .46, leg=.8), -21.6, -.26, .26, 'lead', hum=4)
        p.add('boots', 'spicc', p.arp(L, [(0, 0, .84), (1, 2, .46), (2, 1, .66), (3, 2, .46), (4, 1, .66), (5, 2, .46), (6, 0, .8), (7, 2, .5), (8, 3, .56)], 50, .56, .05), -22.8, .32, .2, hum=2); p.add('bass', 'bass', p.low(L, [(0, 1.6, 'r', 1), (2, 1.4, 'r', .6), (4, 1.4, 'f', .7), (6, 2.4, 'r', .9)], 28, .84, .74) + p.low(C, [(0, 3.6, 'r', .9), (4, 4.4, 'f', .7)], 28, .74), -20, 0, .06, hum=3)
        p.add('the stone walks', 'taiko', p.beat(L, [(0, 28, 1, 1), (2, 36, .5, 1), (4, 34, .6, 1), (6, 30, .86, 1), (8, 40, .4, 1)], .8) + p.beat(C, [(0, 28, .9, 1), (4, 32, .7, 1)], .7), -20.8, 0, .24, hum=3); p.add('sticks', 'frame', p.beat(every, [(1, 2, .4), (2, 1, .6), (4, 1, .7), (6, 1, .74), (7, 2, .4), (8, 2, .5)], .54), -25.6, -.12, .18, hum=2)
        p.add('nine', 'bell', [(p.at(q * 9), 3.0, num('B3'), .7) for q in (0, 8, 16, 24, 32)], -27.4, -.3, .5); p.add('iron plate', 'anvil', p.beat(range(1, 40, 2), [(6, 74, .7, 1)], .5), -28.6, .4, .26, hum=3)
        p.add('voices', 'choir_ah', p.pad(C, 54, 3, .5) + p.pad(E, 54, 3, .46), -24.6, 0, .5, hum=5); p.add('it breathes in', 'swell', [(p.at(q * 9 + 3), p.at(6), 62, .56) for q in (7, 15, 23, 31, 39)], -29, 0, .22, hum=0)
        return p, dict(t60=1.8, wet=.85, dark=4600, press=2.2, bright=2.9, low=-2.2), -15.0
    # ===================================================================== Road Open
    U = 60 / 120 / 2; CH = 'Dm|Dm|Bb|A7|Dm|Gm|A7|Dm|' 'F|C|Gm|Dm|Bb|F|A7sus4|A7|' 'D|G|D|A|Bm|G|A7sus4|A7|' 'Dm|Bb|Gm|A7|Dm|Gm/Bb|A7|Dm'
    S1, S2, S3, S4 = [range(i * 8, i * 8 + 8) for i in range(4)]; R = range(32); L = list(S1) + list(S2) + list(S4)
    t1 = 'D5:4 A5:4 | D6:3 A5:1 F5:4 | Bb5:4 F5:4 | E5:2 C#5:2 A4:4 | D5:4 A5:4 | Bb5:3 D6:1 G5:4 | A5:2 G5:2 E5:4 | D5:6 r:2'
    t2 = 'C6:3 A5:1 F5:4 | G5:3 C6:1 E5:4 | Bb5:3 G5:1 D5:4 | A5:6 F5:2 | D6:3 C6:1 Bb5:4 | C6:3 A5:1 F5:4 | E5:4 D5:4 | C#5:4 E5:4'
    t3 = 'D5:1 E5:1 F#5:2 A5:4 | B5:2 D6:2 G5:4 | F#5:2 A5:2 D6:4 | C#6:2 E6:2 A5:4 | D6:2 F#6:2 B5:4 | B5:2 D6:2 G6:4 | E6:4 D6:4 | C#6:6 r:2'
    t4 = 'D5:4 A5:4 | D6:4 Bb5:4 | Bb5:2 A5:2 G5:4 | A5:2 C#6:2 E6:4 | D6:4 A5:4 | Bb5:3 A5:1 G5:4 | E5:2 G5:2 C#6:4 | D6:6 r:2'
    o1 = 'F5:4 D5:4 | F5:4 A5:4 | D5:4 Bb4:4 | A4:4 E5:4 | F5:4 D5:4 | D5:4 Bb5:4 | C#5:4 A5:4 | F5:6 r:2'
    o2 = 'A5:4 C6:4 | E5:4 C6:4 | D5:4 G5:4 | F5:4 A5:4 | F5:4 D6:4 | A5:4 C6:4 | A5:4 G5:4 | E5:4 A5:4'
    o4 = 'F5:4 D5:4 | F5:4 D6:4 | D5:4 Bb5:4 | E5:4 A5:4 | F5:4 D6:4 | G5:4 D5:4 | A5:4 E5:4 | F5:6 r:2'
    def base(p, big):
        p.add('bass', 'bass', p.low(L, [(0, 1.8, 'r', 1), (2, .9, 'r', .6), (4, 1.8, 'r', .86), (6, .9, 'f', .7)], 26, .88, .76) + p.low(S3, [(0, 3.6, 'r', .9), (4, 3.6, 'f', .7)], 26, .74), -19.8, 0, .06, hum=3)
        p.add('the engine', 'spicc', p.arp(L, [(0, 0, .86), (1, 0, .5), (2, 1, .66), (3, 0, .5), (4, 0, .8), (5, 0, .5), (6, 2, .7), (7, 1, .5)], 45, .6 + .08 * big, .06) + p.arp(S3, [(0, 0, .7), (2, 1, .5), (4, 2, .6), (6, 1, .5)], 50, .5, .1), -22.4 + big, .3, .2, hum=2)
        p.add('cello', 'cello', p.low(R, [(0, 3.4, 'r', .9), (4, 3.4, 'f', .7)], 38, .62 + .08 * big, .96), -22.8, -.24, .24, 'counter', hum=4); p.add('its horn', 'horn', [(p.at(q * 8), p.at(5.5), num(n), v) for q in (0, 4, 24, 28) for n, v in (('D3', .8), ('A3', .74))], -21.2, -.08, .44, hum=3)
        p.add('taiko', 'taiko', p.beat(L, [(0, 28, 1, 1), (3, 38, .5, 1), (4, 32, .8, 1)] + ([(6, 38, .5, 1), (7, 40, .4, 1)] if big else []), .86) + p.beat(S3, [(0, 28, .8, 1), (4, 34, .5, 1)], .66), -20.4, 0, .28, hum=3)
        p.add('sticks', 'frame', p.beat(L, [(2, 1, .76), (5, 2, .4), (6, 1, .8), (7, 2, .44)], .54 + .08 * big), -25.4, -.14, .2, hum=2); p.add('steel blade', 'anvil', p.beat(L, [(2, 69, .7, 1), (6, 74, .8, 1)], .5), -27.8, .4, .34, hum=3)
        p.add('wheels', 'chain', p.beat(R, [(0, 50, .5, 3), (4, 50, .4, 3)], .4), -31, .2, .3, hum=2); p.add('the gate', 'bell', [(p.at(q * 8), 4.4, num('D3'), .8) for q in (0, 8, 16, 24)], -27, -.3, .6); p.add('it breathes in', 'swell', [(p.at(q * 8 + 3), p.at(5), 64, .5) for q in (7, 15, 23, 31)], -30, 0, .2, hum=0)
    def plough():
        p = Piece('plough', 'D', 'harm', U, 8, CH, (4, 4)); base(p, 0)
        p.add('horns', 'horn', p.mel(0, t1, .8, up=-12, leg=.96) + p.mel(24, t4, .76, up=-12, leg=.96), -19.4, -.12, .38, 'lead', hum=4); p.add('strings', 'strings', p.mel(8, t2, .84, leg=.94) + p.mel(24, t4, .86, leg=.94) + p.pad(S1, 53, 3, .3), -19.4, .16, .28, 'lead', hum=4, eq=[(2600, 2, 1)])
        p.add('seven steps', 'glock', p.mel(16, t3, .5, leg=.7), -23.6, .3, .6, 'lead', hum=4); p.add('somebody small', 'whistle', p.mel(16, t3, .6, leg=.92), -21, -.18, .4, 'lead', hum=5); p.add('voices', 'choir_oo', p.pad(S3, 54, 3, .5) + p.pad(S4, 53, 3, .4), -24.8, 0, .6, hum=6)
        return p, dict(t60=2.4, wet=.95, dark=4600, press=2.2, bright=3.0, low=-2.2), -14.8
    def plough2():
        p = Piece('plough2', 'D', 'harm', U, 8, CH, (4, 4)); base(p, 1)
        p.add('strings', 'strings', p.mel(0, t1, .92, leg=.94) + p.mel(8, t2, .92, leg=.94) + p.mel(16, t3, .88, leg=.92) + p.mel(24, t4, .98, leg=.94), -18.8, .2, .28, 'lead', hum=4, eq=[(2600, 2, 1)]); p.add('horns', 'horn', p.mel(0, o1, .72, up=-12, leg=.96) + p.mel(8, o2, .72, up=-12, leg=.96) + p.mel(16, t3, .7, up=-12, leg=.94) + p.mel(24, t4, .88, up=-12, leg=.94), -19.8, -.12, .4, 'lead', hum=4)
        p.add('reed', 'reed', p.mel(24, o4, .66, leg=.92), -21.4, -.34, .3, 'lead', hum=4); p.add('seven steps', 'glock', p.mel(16, t3, .5, up=12, leg=.7), -25, .34, .6, 'lead', hum=4)
        p.add('voices', 'choir_ah', p.pad(S2, 57, 3, .44) + p.pad(S3, 57, 3, .58) + p.pad(S4, 57, 3, .56), -23, 0, .56, hum=6)
        return p, dict(t60=2.4, wet=.95, dark=4700, press=2.3, bright=3.1, low=-2.2), -14.4
    return dict(coldroad=coldroad, soup=soup, whisper=whisper, nine=nine, plough=plough, plough2=plough2)
