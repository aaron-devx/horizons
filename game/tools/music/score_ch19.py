"""Music of chapter 19 (World 4, "The Great Shears"), our own melodies. Same words as score.py (it imports this file at its end).
Two sisters have each held one half of the answer for ten years. So this music is full of halves: a tune with holes, and somewhere else the notes that fit into the holes.
leftstair = "Thirty-Six Bowls": E minor in two threes. A pot is carried up a stair, step by step; spoons knock on it. In the fourth part, in G major, it is still full.
fourteen = "Fourteen Tin Plates": A minor in seven, so two bars are fourteen steps. The tin plates are small bells that count to fourteen again and again.
notches = "What She Counts Every Night": B minor in three, very quiet. A harp counts beds. For the rein hall, the sleeping hall and the top of the Shears.
grindstone = "It Must Drink": G minor in 3 + 3 + 2. A stone that turns and turns; the last part, in G major, is water.
sisters, sisters2 = "Show Me the Mistake": D minor. The strings have one half of every bar, the answer has the other half. Only in the last part, in D major, both halves together are one tune.
In the second part strings, horns and voices stay on top. The same bars and the same speed: the player can change over on any bar line."""
from synth import num
def build(Piece, scale_v):
    # ===================================================================== leftstair
    def leftstair():
        p = Piece('leftstair', 'E', 'harm', .19, 6, 'Em|Em|C|D|Em|Am|B7sus4|B7|' 'Em|G|Am|C|Em|Am|F#7|B7|' 'C|G|Am|Em|C|D|B7sus4|B7|' 'G|D|Em|C|G|D|C|B7|' 'Em|C|Am|B7|Em|C|B7|Em', (3, 3)); A, B, C, D, E = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        a = 'E4:1 F#4:1 G4:1 B4:3 | E5:2 D5:1 B4:3 | C5:1 D5:1 E5:1 G5:3 | F#5:2 E5:1 D5:3 | G5:2 F#5:1 E5:3 | C5:1 D5:1 E5:1 A5:3 | F#5:2 G5:1 F#5:3 | D#5:5 r:1'
        b = 'B5:3 G5:2 E5:1 | D5:1 G5:1 B5:1 D6:3 | C6:3 A5:2 E5:1 | G5:3 E5:3 | B5:2 A5:1 G5:3 | A5:2 B5:1 C6:3 | C#6:2 B5:1 A#5:3 | B5:5 r:1'
        c = 'E5:2 G5:1 C6:3 | B5:2 A5:1 G5:3 | C6:2 B5:1 A5:3 | B5:3 G5:3 | E6:2 D6:1 C6:3 | D6:2 C6:1 A5:3 | B5:2 C6:1 B5:3 | A5:2 F#5:1 D#5:3'
        d = 'G5:1 A5:1 B5:1 D6:3 | A5:1 B5:1 C6:1 D6:3 | B5:2 G5:1 E5:3 | G5:2 E5:1 C5:3 | B5:1 C6:1 D6:1 G6:3 | F#6:2 D6:1 A5:3 | G5:2 C6:1 E6:3 | D#6:3 B5:3'
        e = 'E5:1 F#5:1 G5:1 B5:3 | C6:2 B5:1 G5:3 | A5:1 B5:1 C6:1 E6:3 | D#6:2 C6:1 B5:3 | G5:2 B5:1 E6:3 | G5:2 E5:1 C5:3 | F#5:2 A5:1 D#5:3 | E5:5 r:1'
        p.add('the stair', 'cello', p.mel(0, a, .74, up=-12, leg=.9) + p.mel(32, e, .7, up=-12, leg=.9), -19.8, -.16, .3, 'lead', hum=5); p.add('cold whistle', 'whistle', p.mel(8, b, .56, leg=.94) + p.mel(32, e, .5, leg=.94), -20.6, .2, .42, 'lead', hum=5)
        p.add('strings', 'strings', p.mel(16, c, .74, leg=.94) + p.mel(24, d, .72, leg=.94) + p.pad(B, 54, 3, .26), -20, .14, .34, 'lead', hum=5, eq=[(2600, 2, 1)]); p.add('horns', 'horn', p.mel(24, d, .6, up=-12, leg=.94) + p.mel(16, c, .4, up=-12, leg=.9), -21, -.12, .42, 'lead', hum=5)
        p.add('guitar', 'lute', p.arp(every, [(0, 0, .72), (1, 2, .4), (2, 3, .48), (3, 1, .6), (4, 2, .4), (5, 3, .46)], 47, .5, .6), -23, -.32, .3, hum=5); p.add('bass', 'bass', p.low(every, [(0, 2.6, 'r', 1), (3, 2.4, 'f', .7)], 28, .8, .84), -20.6, 0, .1, hum=3)
        p.add('spoons on the pot', 'spoons', p.beat(every, [(0, 72, .7), (2, 74, .4), (3, 76, .6), (5, 74, .36)], .5), -27.4, .34, .3, hum=4); p.add('steps', 'taiko', p.beat(every, [(0, 30, .8, 1), (3, 36, .5, 1)], .6), -22.8, 0, .28, hum=3); p.add('sticks', 'frame', p.beat(list(B) + list(C) + list(D) + list(E), [(2, 2, .4), (3, 1, .66), (5, 2, .44)], .46), -26.6, -.2, .24, hum=2)
        p.add('voices', 'choir_oo', p.pad(C, 52, 3, .36) + p.pad(D, 55, 3, .46), -24.6, 0, .6, hum=6); p.add('ice', 'glock', p.arp(range(1, 40, 2), [(4, 3, .4), (5, 4, .46)], 76, .4, .6), -27.6, .42, .6, hum=6); p.add('wind', 'swell', [(p.at(q * 8 + 5), p.at(3), 66, .5) for q in (0, 1, 2, 3, 4)], -28.6, -.2, .4, hum=0)
        return p, dict(t60=2.4, wet=.95, dark=4200, press=2.0, bright=2.7, low=-1.9), -15.8
    # ===================================================================== fourteen
    def fourteen():
        p = Piece('fourteen', 'A', 'harm', .155, 7, 'Am|Am|F|E7|Am|Dm|E7sus4|E7|' 'Am|C|G|F|Dm|Am|B7|E7|' 'F|C|Dm|Am|F|G|E7sus4|E7|' 'C|G|Am|F|C|G|F|E7|' 'Am|F|Dm|E7|Am|F|E7|Am', (2, 2, 3)); A, B, C, D, E = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        a = 'A4:2 C5:2 E5:3 | A5:2 E5:2 C5:3 | F5:2 A5:2 C6:3 | B5:2 G#5:2 E5:3 | C5:2 E5:2 A5:3 | D5:2 F5:2 A5:3 | A5:2 B5:2 E5:3 | G#5:5 r:2'
        b = 'E5:2 A5:2 C6:3 | G5:2 C6:2 E6:3 | D6:2 B5:2 G5:3 | A5:2 C6:2 F5:3 | D5:2 A5:2 F5:3 | E5:2 C6:2 A5:3 | B5:2 F#5:2 D#5:3 | E5:2 G#5:2 B5:3'
        c = 'C6:2 A5:2 F5:3 | E5:2 G5:2 C6:3 | D6:2 A5:2 F5:3 | E5:2 A5:2 C6:3 | F6:2 C6:2 A5:3 | D6:2 B5:2 G5:3 | A5:2 B5:2 D6:3 | D6:2 B5:2 G#5:3'
        d = 'E5:2 G5:2 C6:3 | D6:2 B5:2 G5:3 | C6:2 A5:2 E5:3 | F5:2 A5:2 C6:3 | E6:2 C6:2 G5:3 | B5:2 D6:2 G6:3 | F6:2 C6:2 A5:3 | E5:2 G#5:2 B5:3'
        e = 'A5:2 E5:2 C5:3 | F5:2 C5:2 A4:3 | D5:2 F5:2 A5:3 | G#5:2 B5:2 D6:3 | C6:2 E6:2 A5:3 | A5:2 F5:2 C6:3 | B5:2 D6:2 G#5:3 | A5:5 r:2'
        p.add('piano', 'piano', p.mel(0, a, .6, leg=.8) + p.mel(8, b, .54, leg=.8) + p.mel(32, e, .6, leg=.8), -20, -.12, .3, 'lead', hum=4); p.add('reed', 'reed', p.mel(8, b, .54, leg=.88) + p.mel(32, e, .46, leg=.88), -21.4, -.26, .3, 'lead', hum=4)
        p.add('strings', 'strings', p.mel(16, c, .76, leg=.92) + p.mel(24, d, .78, leg=.92) + p.pad(E, 54, 3, .3), -19.8, .16, .3, 'lead', hum=4, eq=[(2600, 2, 1)]); p.add('horns', 'horn', p.mel(24, d, .64, up=-12, leg=.92) + p.mel(16, c, .4, up=-12, leg=.9), -21, -.06, .4, 'lead', hum=4)
        p.add('fourteen tin plates', 'glock', p.arp(range(0, 40, 2), [(0, 0, .6), (1, 1, .34), (2, 2, .44), (3, 3, .36), (4, 4, .56), (5, 3, .36), (6, 2, .4)], 72, .4, .3) + p.arp(range(1, 40, 2), [(0, 4, .6), (1, 3, .34), (2, 2, .44), (3, 1, .36), (4, 0, .5), (5, 2, .36), (6, 5, .46)], 72, .4, .3), -26.4, .36, .4, hum=3)
        p.add('stones that turn', 'spicc', p.arp(every, [(0, 0, .8), (1, 2, .4), (2, 1, .62), (3, 2, .4), (4, 3, .74), (5, 2, .42), (6, 1, .5)], 45, .52, .05), -23, .28, .2, hum=2); p.add('bass', 'bass', p.low(every, [(0, 1.8, 'r', 1), (2, 1.6, 'r', .62), (4, 2.6, 'f', .82)], 28, .82, .8), -20.4, 0, .08, hum=3)
        p.add('hammer', 'anvil', p.beat(every, [(4, 69, .7, 1)], .44), -28.4, -.4, .36, hum=3); p.add('drums', 'taiko', p.beat(every, [(0, 30, .9, 1), (2, 36, .5, 1), (4, 34, .7, 1)], .7), -21.6, 0, .24, hum=3); p.add('sparks', 'shaker', p.beat(every, [(i, 80, (.6, .3, .5, .3, .66, .36, .44)[i]) for i in range(7)], .4), -29.6, .2, .2, hum=2)
        p.add('voices', 'choir_ah', p.pad(C, 53, 3, .34) + p.pad(D, 52, 3, .5), -24.4, 0, .5, hum=5)
        return p, dict(t60=2.0, wet=.9, dark=4600, press=2.1, bright=2.9, low=-2.0), -15.4
    # ===================================================================== notches
    def notches():
        p = Piece('notches', 'B', 'harm', .3, 6, 'Bm|Bm|G|F#7|Bm|Em|F#7sus4|F#7|' 'Bm|D|G|Em|Bm|G|C#7|F#7|' 'D|A|G|D|Em|Bm|F#7|Bm', (2, 2, 2)); A, B, C = [range(i * 8, i * 8 + 8) for i in range(3)]; every = range(24)
        a = 'F#4:2 B4:2 D5:2 | F#5:4 D5:2 | G5:3 D5:1 B4:2 | C#5:4 A#4:2 | B4:2 D5:2 F#5:2 | G5:4 E5:2 | F#5:3 E5:1 C#5:2 | A#4:4 r:2'
        b = 'D5:2 F#5:2 B5:2 | A5:4 F#5:2 | G5:2 B5:2 D6:2 | B5:4 G5:2 | F#5:2 D5:2 B5:2 | D6:4 B5:2 | C#6:2 G#5:2 F5:2 | F#5:4 C#5:2'
        c = 'A5:2 F#5:2 D5:2 | E5:4 C#5:2 | D5:2 G5:2 B5:2 | A5:4 F#5:2 | G5:2 E5:2 B4:2 | D5:2 F#5:2 B5:2 | A#5:2 C#6:2 E5:2 | B4:4 r:2'
        p.add('harp', 'harp', p.arp(every, [(0, 0, .7), (1, 1, .4), (2, 2, .52), (3, 3, .42), (4, 4, .56), (5, 2, .38)], 47, .5, 1.6), -21.6, -.26, .46, hum=8); p.add('voices', 'choir_oo', p.mel(0, a, .58, leg=1.0) + p.pad(B, 54, 3, .34) + p.mel(16, c, .6, leg=1.0), -20.4, .04, .7, 'lead', hum=8)
        p.add('cello', 'cello', p.mel(8, b, .6, up=-12, leg=.98) + p.mel(16, c, .4, up=-12, leg=.98), -20.4, -.14, .46, 'lead', hum=8); p.add('strings', 'strings', p.pad(A, 54, 3, .22) + p.pad(B, 57, 3, .3) + p.pad(C, 57, 3, .36), -24, .22, .5, hum=7); p.add('reed', 'reed', p.mel(8, b, .34, leg=.96), -23.4, .28, .5, 'counter', hum=8)
        p.add('low', 'bass', p.low(every, [(0, 5.4, 'r', .9)], 28, .66, .96), -21.6, 0, .14, hum=5); p.add('a notch for every bed', 'glock', [(p.at(q, (0, 2, 4)[q % 3]) if False else p.at(q) + (q % 3) * .6, .9, num(('B5', 'D6', 'F#6', 'D6')[q % 4]), .4) for q in range(0, 16)], -26.6, .36, .7, hum=6)
        p.add('chains, far away', 'chain', p.beat(range(3, 24, 4), [(0, 50, .5, 4)], .34), -32, -.4, .8, hum=3); p.add('the long note', 'swell', [(p.at(q), p.at(2), 50, .5) for q in (6, 14, 22)], -29.6, 0, .5, hum=0); p.add('a door, far down', 'taiko', p.beat(range(7, 24, 8), [(0, 28, .7, 1)], .4), -26.4, .1, .7, hum=4)
        return p, dict(t60=3.2, wet=1.1, dark=3700, press=1.7, bright=2.4, low=-1.7), -17.0
    # ===================================================================== grindstone
    def grindstone():
        p = Piece('grindstone', 'G', 'harm', .135, 8, 'Gm|Gm|Cm|D7|Gm|Eb|D7sus4|D7|' 'Gm|Bb|Cm|Gm|Eb|F|D7|D7|' 'Eb|Bb|Cm|Gm|Eb|Cm|A7|D7|' 'Gm|Cm|Gm|D7|Gm|Eb|D7|Gm|' 'G|C|G|D|Em|C|D7|D7', (3, 3, 2)); A, B, C, D, E = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        a = 'G4:3 Bb4:3 D5:2 | G5:3 D5:3 Bb5:2 | Eb5:3 C5:3 G5:2 | F#5:6 r:2 | G5:3 D5:3 Bb4:2 | Bb5:3 G5:3 Eb5:2 | A5:3 G5:3 D5:2 | F#5:3 A5:3 C6:2'
        b = 'D6:3 Bb5:3 G5:2 | F5:3 Bb5:3 D6:2 | Eb6:3 C6:3 G5:2 | Bb5:3 G5:3 D5:2 | G5:3 Bb5:3 Eb6:2 | C6:3 A5:3 F5:2 | F#5:3 A5:3 D6:2 | C6:3 A5:3 F#5:2'
        c = 'G5:3 Eb5:3 Bb5:2 | D6:3 Bb5:3 F5:2 | G5:3 C6:3 Eb6:2 | D6:3 Bb5:3 G5:2 | Bb5:3 G5:3 Eb5:2 | Eb5:3 G5:3 C6:2 | C#6:3 A5:3 E5:2 | D5:3 F#5:3 A5:2'
        d = 'G5:3 Bb5:3 D6:2 | Eb6:3 C6:3 G5:2 | D6:3 Bb5:3 G5:2 | A5:3 F#5:3 D5:2 | Bb5:3 D6:3 G6:2 | G6:3 Eb6:3 Bb5:2 | A5:3 C6:3 F#5:2 | G5:6 r:2'
        e = 'B5:3 D6:3 G5:2 | E6:3 C6:3 G5:2 | D6:3 B5:3 G5:2 | F#5:3 A5:3 D6:2 | B5:3 G5:3 E5:2 | C6:3 G5:3 E6:2 | D6:3 A5:3 F#5:2 | A5:6 r:2'
        p.add('low strings', 'cello', p.mel(0, a, .84, up=-12, leg=.84) + p.mel(24, d, .74, up=-12, leg=.86), -19.6, -.14, .24, 'lead', hum=4); p.add('strings', 'strings', p.mel(8, b, .84, leg=.86) + p.mel(24, d, .9, leg=.88) + p.mel(32, e, .8, leg=.92), -19.2, .16, .26, 'lead', hum=4, eq=[(2600, 2, 1)])
        p.add('horns', 'horn', p.mel(0, a, .54, up=-12, leg=.8) + p.mel(16, c, .66, up=-12, leg=.92) + p.mel(32, e, .66, up=-12, leg=.94), -20, -.1, .38, 'lead', hum=4); p.add('reed', 'reed', p.mel(16, c, .56, leg=.86), -21.4, -.26, .28, 'lead', hum=4); p.add('whistle', 'whistle', p.mel(32, e, .5, leg=.94), -21.6, .26, .36, 'lead', hum=4)
        p.add('the stone', 'spicc', p.arp(every, [(0, 0, .86), (1, 1, .44), (2, 2, .56), (3, 3, .8), (4, 2, .44), (5, 1, .56), (6, 4, .76), (7, 2, .48)], 43, .58, .05), -22.4, .3, .18, hum=2); p.add('bass', 'bass', p.low(every, [(0, 2.4, 'r', 1), (3, 2.4, 'r', .76), (6, 1.6, 'f', .86)], 28, .86, .76), -19.8, 0, .06, hum=3)
        p.add('drums', 'taiko', p.beat(every, [(0, 28, 1, 1), (3, 34, .7, 1), (6, 38, .78, 1)], .84), -20.2, 0, .22, hum=3); p.add('sticks', 'frame', p.beat(every, [(1, 2, .4), (2, 2, .46), (3, 1, .74), (4, 2, .36), (5, 2, .46), (6, 1, .8), (7, 2, .52)], .54), -25.2, -.12, .18, hum=2); p.add('iron', 'anvil', p.beat(every, [(0, 67, .8, 1), (6, 74, .5, 1)], .46), -27.4, .4, .3, hum=3)
        p.add('sparks', 'shaker', p.beat(list(A) + list(B) + list(C) + list(D), [(i, 82, (.7, .3, .44, .66, .3, .44, .7, .4)[i]) for i in range(8)], .44), -29, -.3, .2, hum=2); p.add('water', 'water', [(p.at(32), p.at(8), 60, .5)], -29, .1, .3, hum=0); p.add('voices', 'choir_ah', p.pad(C, 53, 3, .4) + p.pad(D, 53, 3, .44) + p.pad(E, 55, 3, .5), -24, 0, .5, hum=5)
        return p, dict(t60=1.9, wet=.85, dark=4700, press=2.2, bright=3.0, low=-2.2), -14.8
    # ===================================================================== sisters, sisters2
    U = .145; CH = 'Dm|Bb|Gm|A7|Dm|C|Bb|A7|' 'Dm|F|Gm|Dm|Bb|Gm|E7|A7|' 'Bb|F|Gm|Dm|Eb|Bb|A7sus4|A7|' 'Dm|Gm|Dm|A7|Bb|Gm|A7|Dm|' 'D|A|Bm|F#m|G|D|G|A7'; S1, S2, S3, S4, S5 = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
    t1 = 'D5:4 A5:4 | F5:3 E5:1 D5:4 | G5:4 Bb5:4 | A5:6 r:2 | D5:4 F5:4 | E5:3 D5:1 C5:4 | D5:4 F5:4 | E5:6 r:2'
    o1 = 'r:2 F4:2 r:2 D5:2 | r:2 Bb4:2 r:2 F5:2 | r:2 D5:2 r:2 G5:2 | r:2 C#5:2 E5:2 G5:2 | r:2 A4:2 r:2 D5:2 | r:2 G4:2 r:2 E5:2 | r:2 F4:2 r:2 Bb4:2 | r:2 C#5:2 A4:2 G4:2'
    t2 = 'A5:3 G5:1 F5:4 | C6:4 A5:4 | Bb5:3 A5:1 G5:4 | F5:4 D5:4 | D6:3 C6:1 Bb5:4 | Bb5:4 D6:4 | B5:4 G#5:4 | A5:6 r:2'
    o2 = 'r:2 D5:2 r:2 A4:2 | r:2 F5:2 r:2 C5:2 | r:2 D5:2 r:2 Bb4:2 | r:2 A4:2 r:2 F4:2 | r:2 F5:2 r:2 D5:2 | r:2 G5:2 r:2 Bb5:2 | r:2 E5:2 r:2 D5:2 | r:2 E5:2 C#5:2 A4:2'
    t3 = 'D6:4 F5:4 | C6:3 Bb5:1 A5:4 | Bb5:4 G5:4 | A5:3 G5:1 F5:4 | G5:4 Bb5:4 | F5:4 D6:4 | D6:4 A5:4 | C#6:6 r:2'
    t4 = 'D6:2 A5:2 F5:4 | G5:2 Bb5:2 D6:4 | F6:2 D6:2 A5:4 | C#6:2 E6:2 A5:4 | D6:2 F6:2 Bb5:4 | Bb5:2 D6:2 G5:4 | E6:2 C#6:2 A5:4 | D6:6 r:2'
    o4 = 'F4:4 D4:4 | G4:4 Bb4:4 | A4:4 F4:4 | E4:4 C#4:4 | D4:4 F4:4 | G4:4 D4:4 | A4:4 G4:4 | F4:6 r:2'
    t5 = 'F#5:2 r:2 A5:2 r:2 | E5:2 r:2 C#6:2 r:2 | D6:2 r:2 B5:2 r:2 | C#6:2 r:2 A5:2 r:2 | B5:2 r:2 G5:2 r:2 | A5:2 r:2 F#5:2 r:2 | G5:2 r:2 B5:2 r:2 | A5:2 r:2 C#6:2 r:2'
    o5 = 'r:2 G5:2 r:2 D6:2 | r:2 A5:2 r:2 E6:2 | r:2 C#6:2 r:2 F#5:2 | r:2 B5:2 r:2 F#5:2 | r:2 A5:2 r:2 D5:2 | r:2 G5:2 r:2 A5:2 | r:2 A5:2 r:2 D6:2 | r:2 B5:2 r:2 E6:2'
    def base(p, hard):
        p.add('steel', 'spicc', p.arp(every, [(0, 0, .86), (1, 2, .4), (2, 1, .56), (3, 2, .4), (4, 3, .78), (5, 2, .4), (6, 1, .56), (7, 2, .44)], 45, .56 + .06 * hard, .05), -23 + .8 * hard, .3, .2, hum=2); p.add('bass', 'bass', p.low(every, [(0, 2.8, 'r', 1), (3, .8, 'r', .5), (4, 2.6, 'f', .8)], 26, .84, .8), -20, 0, .08, hum=3)
        p.add('drums', 'taiko', p.beat(every, [(0, 28, 1, 1), (3, 36, .5, 1), (4, 33, .76, 1), (6, 38, .56, 1)] + ([(7, 38, .5, 1)] if hard else []), .8 + .1 * hard), -20.6 + .6 * hard, 0, .24, hum=3); p.add('sticks', 'frame', p.beat(every, [(1, 2, .36), (2, 1, .7), (3, 2, .4), (5, 2, .4), (6, 1, .76), (7, 2, .5)], .52), -25.4, -.14, .18, hum=2)
        p.add('two blades', 'anvil', [(p.at(q * 4), 1.4, num('D5'), .8) for q in range(10)] + [(p.at(q * 4, 4) if False else p.at(q * 4) + 4 * U, 1.2, num('A5'), .56) for q in range(10)], -26.6, .1, .4, hum=0); p.add('one long note', 'swell', [(p.at(q * 8 + 6), p.at(2), 50, .56) for q in range(5)], -27.6, 0, .3, hum=0)
        p.add('tin plates', 'glock', p.arp(S5, [(0, 0, .46), (2, 2, .4), (4, 3, .46), (6, 4, .5)], 74, .42, .4), -26.6, .4, .5, hum=4); p.add('the low line', 'cello', p.mel(24, o4, .74, leg=.9), -21.6, -.3, .26, 'counter', hum=4)
    def sisters():
        p = Piece('sisters', 'D', 'harm', U, 8, CH, (4, 4)); base(p, 0)
        p.add('one sister', 'strings', p.mel(0, t1, .8, leg=.92) + p.mel(8, t2, .8, leg=.92) + p.mel(16, t3, .74, leg=.94) + p.mel(24, t4, .86, leg=.92) + p.mel(32, t5, .84, leg=.96), -19.4, .3, .28, 'lead', hum=4, eq=[(2600, 2, 1)]); p.add('the other sister', 'reed', p.mel(0, o1, .6, leg=.9) + p.mel(8, o2, .62, leg=.9) + p.mel(32, o5, .66, leg=.96), -20.6, -.34, .3, 'lead', hum=4)
        p.add('horns', 'horn', p.mel(16, t3, .6, up=-12, leg=.94) + p.mel(24, t4, .6, up=-12, leg=.92), -20.6, -.06, .4, 'lead', hum=4); p.add('voices', 'choir_oo', p.pad(S3, 53, 3, .42) + p.pad(S5, 54, 3, .46), -24.8, 0, .6, hum=6)
        return p, dict(t60=2.4, wet=.95, dark=4600, press=2.2, bright=3.0, low=-2.2), -14.8
    def sisters2():
        p = Piece('sisters2', 'D', 'harm', U, 8, CH, (4, 4)); base(p, 1)
        p.add('one sister', 'strings', p.mel(0, t1, .94, leg=.92) + p.mel(8, t2, .94, leg=.92) + p.mel(16, t3, .9, leg=.94) + p.mel(24, t4, .98, leg=.92) + p.mel(32, t5, .94, leg=.96), -18.6, .28, .28, 'lead', hum=4, eq=[(2600, 2, 1)]); p.add('the other sister', 'horn', p.mel(0, o1, .76, leg=.92) + p.mel(8, o2, .78, leg=.92) + p.mel(16, t3, .7, up=-12, leg=.94) + p.mel(24, t4, .8, up=-12, leg=.92) + p.mel(32, o5, .86, leg=.96), -19.6, -.3, .38, 'lead', hum=4)
        p.add('whistle', 'whistle', p.mel(16, t3, .5, leg=.94) + p.mel(32, t5, .5, leg=.94), -21.8, .4, .34, 'lead', hum=4); p.add('reed', 'reed', p.mel(8, o2, .5, leg=.88) + p.mel(32, o5, .56, leg=.94), -22, -.44, .3, 'lead', hum=4); p.add('voices', 'choir_ah', p.pad(S1, 53, 3, .4) + p.pad(S2, 53, 3, .42) + p.pad(S3, 53, 3, .5) + p.pad(S4, 53, 3, .54) + p.pad(S5, 54, 3, .6), -23.6, 0, .55, hum=5)
        return p, dict(t60=2.4, wet=.95, dark=4700, press=2.3, bright=3.1, low=-2.2), -14.4
    return dict(leftstair=leftstair, fourteen=fourteen, notches=notches, grindstone=grindstone, sisters=sisters, sisters2=sisters2)
