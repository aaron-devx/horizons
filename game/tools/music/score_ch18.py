"""Music of chapter 18 (World 4, "The Long Shift"), our own melodies. Same words as score.py (it imports this file at its end).
Everything here waits for the works whistle: two notes, D and F sharp. In this chapter it always comes too early and nobody may stop. Only at the very end of a piece it comes on the beat.
bricksong = "Six Warm Beds": G major in three, a sleeping hall that hums. One guitar, one squeeze box, hot bricks as small bells, a hammer far away.
catchwork = "Heads Up": D minor in 3 + 3 + 2. A thing is thrown on the left side, caught on the right side and laid down in the middle. In the last part, in D major, all twelve are in step.
monday = "Still Monday": B minor. The tune begins with the same bar again and again, eight times. Only the last eight bars, in D major, are a Friday.
bedfour = "Hands Off": G minor, six steps for six iron legs. It gets lighter with every bar that is taken off her: the last part is in G major.
overtime, overtime2 = "Good Night, See You Tomorrow": B minor, a works band that never goes home. The middle is the welcome song of the works, in D major.
In the second part strings, horns and voices stay on top. The same bars and the same speed: the player can change over on any bar line."""
from synth import num
def build(Piece, scale_v):
    # ===================================================================== bricksong
    def bricksong():
        p = Piece('bricksong', 'G', 'major', .275, 6, 'G|G|C|G|Em|Am|D7sus4|D7|' 'G|Bm|C|G|Am|D7|G|G|' 'C|G|Am|Em|C|G|A7|D7|' 'G|Em|C|G|Am|D7|G|G', (2, 2, 2)); A, B, C, D = [range(i * 8, i * 8 + 8) for i in range(4)]; every = range(32)
        a = 'B4:3 D5:1 G5:2 | B5:4 A5:2 | G5:3 E5:1 C5:2 | D5:6 | E5:3 G5:1 B5:2 | C6:4 A5:2 | G5:2 A5:2 D5:2 | F#5:4 r:2'
        a2 = 'B4:3 D5:1 G5:2 | F#5:4 D5:2 | G5:3 E5:1 C5:2 | B5:4 G5:2 | C6:3 B5:1 A5:2 | F#5:3 E5:1 D5:2 | G5:4 D5:2 | G5:4 r:2'
        b = 'E5:2 G5:2 C6:2 | B5:4 G5:2 | A5:2 C6:2 E6:2 | B5:4 G5:2 | E6:2 C6:2 G5:2 | D6:2 B5:2 G5:2 | C#6:3 B5:1 A5:2 | A5:2 F#5:2 D5:2'
        c = 'D6:3 B5:1 G5:2 | E5:4 G5:2 | C6:3 G5:1 E5:2 | D5:4 G5:2 | E5:2 A5:2 C6:2 | A5:3 B5:1 C6:2 | B5:4 G5:2 | G5:4 r:2'
        p.add('forty beds hum', 'choir_oo', p.mel(0, a, .56, up=-12, leg=1.0) + p.pad(B, 50, 3, .36) + p.pad(C, 52, 3, .4) + p.mel(24, c, .52, up=-12, leg=1.0), -20.6, -.1, .6, 'lead', hum=8); p.add('squeeze box', 'squeeze', p.mel(8, a2, .52, leg=.94) + p.mel(24, c, .38, leg=.96), -20.6, .18, .36, 'lead', hum=8)
        p.add('reed', 'reed', p.mel(16, b, .54, leg=.96), -20.6, -.14, .42, 'lead', hum=8); p.add('strings', 'strings', p.pad(B, 55, 3, .24) + p.pad(C, 55, 3, .3) + p.pad(D, 55, 3, .34), -24.8, .26, .46, hum=7)
        p.add('guitar', 'lute', p.arp(every, [(0, 0, .7), (1, 2, .4), (2, 3, .5), (3, 2, .36), (4, 4, .5), (5, 2, .36)], 43, .46, .9), -22.4, -.3, .3, hum=8); p.add('low', 'bass', p.low(every, [(0, 5.2, 'r', .9)], 28, .7, .95), -21.4, 0, .1, hum=5)
        p.add('hot bricks', 'glock', p.arp(range(1, 32, 2), [(4, 3, .46), (5, 4, .56)], 74, .42, .9), -26.4, .38, .6, hum=7); p.add('a hammer far away', 'anvil', p.beat(range(0, 32, 2), [(0, 62, .4, 1)], .36), -31, -.44, 1.0, hum=6)
        p.add('the clock in the hall', 'tick', p.beat(every, [(0, 86, .6), (2, 82, .4), (4, 82, .4)], .36), -32.5, .34, .3, hum=2); p.add('a boot is put down', 'taiko', p.beat(range(3, 32, 4), [(0, 34, .6, 1)], .4), -27, .1, .4, hum=4)
        return p, dict(t60=2.4, wet=.95, dark=4100, press=1.8, bright=2.6, low=-1.7), -16.6
    # ===================================================================== catchwork
    def catchwork():
        p = Piece('catchwork', 'D', 'harm', .14, 8, 'Dm|Dm|Gm|Dm|Bb|Gm|A7|A7|' 'Dm|F|Gm|Dm|Bb|C|A7sus4|A7|' 'F|C|Dm|Bb|F|C|Gm|A7|' 'Dm|Bb|Gm|A7|Dm|Bb|A7|Dm|' 'D|G|D|A|Bm|G|A7|A7', (3, 3, 2)); A, B, C, D, E = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        a = 'D5:3 F5:3 A5:2 | D6:3 A5:3 F5:2 | G5:3 Bb5:3 D6:2 | A5:6 r:2 | F5:3 Bb5:3 D6:2 | G5:3 D5:3 Bb5:2 | A5:3 C#5:3 E5:2 | G5:3 E5:3 C#5:2'
        b = 'F5:3 D5:3 A5:2 | C6:3 A5:3 F5:2 | Bb5:3 G5:3 D5:2 | A5:3 F5:3 D5:2 | D6:3 Bb5:3 F5:2 | E5:3 G5:3 C6:2 | D6:3 A5:3 E5:2 | C#6:6 r:2'
        c = 'A5:3 C6:3 F6:2 | E6:3 C6:3 G5:2 | F5:3 A5:3 D6:2 | D6:3 Bb5:3 F5:2 | C6:3 A5:3 F5:2 | G5:3 E5:3 C5:2 | D5:3 G5:3 Bb5:2 | A5:3 C#6:3 E6:2'
        d = 'D6:3 A5:3 F5:2 | D6:3 Bb5:3 F5:2 | D6:3 Bb5:3 G5:2 | C#6:3 A5:3 E5:2 | D5:3 F5:3 A5:2 | Bb5:3 D6:3 F6:2 | E6:3 C#6:3 A5:2 | D6:6 r:2'
        e = 'F#5:3 A5:3 D6:2 | B5:3 G5:3 D5:2 | A5:3 F#5:3 D5:2 | E5:3 A5:3 C#6:2 | D6:3 B5:3 F#5:2 | G5:3 B5:3 D6:2 | C#6:3 E6:3 G5:2 | A5:6 r:2'
        p.add('low strings', 'cello', p.mel(0, a, .82, up=-12, leg=.86) + p.mel(24, d, .74, up=-12, leg=.86), -19.8, -.14, .24, 'lead', hum=4); p.add('strings', 'strings', p.mel(8, b, .8, leg=.86) + p.mel(24, d, .88, leg=.86) + p.mel(32, e, .84, leg=.92), -19.4, .16, .26, 'lead', hum=4, eq=[(2600, 2, 1)])
        p.add('horns', 'horn', p.mel(0, a, .5, up=-12, leg=.8) + p.mel(16, c, .62, up=-12, leg=.92) + p.mel(32, e, .72, up=-12, leg=.94), -20.2, -.1, .38, 'lead', hum=4); p.add('whistle', 'whistle', p.mel(16, c, .6, leg=.9) + p.mel(32, e, .44, leg=.94), -21.2, .24, .34, 'lead', hum=4); p.add('reed', 'reed', p.mel(8, b, .46, leg=.8), -21.8, -.26, .28, 'lead', hum=4)
        p.add('belts', 'spicc', p.arp(every, [(0, 0, .84), (1, 2, .46), (2, 1, .6), (3, 0, .8), (4, 2, .46), (5, 1, .6), (6, 3, .74), (7, 2, .5)], 50, .56, .05), -22.8, .3, .2, hum=2); p.add('bass', 'bass', p.low(every, [(0, 2.4, 'r', 1), (3, 2.4, 'r', .74), (6, 1.6, 'f', .84)], 28, .84, .76), -20, 0, .06, hum=3)
        p.add('thrown', 'anvil', p.beat(every, [(0, 70, .8, 1)], .5), -26.4, -.66, .3, hum=3); p.add('caught', 'anvil', p.beat(every, [(3, 74, .8, 1)], .5), -26.4, .66, .3, hum=3); p.add('laid down', 'anvil', p.beat(every, [(6, 65, .9, 1)], .5), -26.8, 0, .34, hum=3)
        p.add('drums', 'taiko', p.beat(every, [(0, 28, 1, 1), (3, 34, .66, 1), (6, 38, .74, 1)], .8), -20.6, 0, .24, hum=3); p.add('sticks', 'frame', p.beat(every, [(1, 2, .36), (2, 2, .44), (3, 1, .7), (4, 2, .36), (5, 2, .44), (6, 1, .76), (7, 2, .5)], .52), -25.6, -.12, .18, hum=2)
        p.add('voices', 'choir_ah', p.pad(C, 53, 3, .4) + p.pad(E, 54, 3, .54), -24, 0, .5, hum=5); p.add('red iron', 'glock', p.arp(list(C) + list(E), [(3, 3, .4), (6, 4, .5)], 74, .4, .5), -27, .4, .5, hum=5); p.add('a belt starts', 'swell', [(p.at(q * 8 + 3), p.at(5), 62, .54) for q in (7, 15, 23, 31, 39)], -29.4, 0, .22, hum=0)
        return p, dict(t60=1.8, wet=.85, dark=4600, press=2.2, bright=2.9, low=-2.2), -15.0
    # ===================================================================== monday
    def monday():
        p = Piece('monday', 'B', 'harm', .165, 8, 'Bm|Em|F#7|Bm|Bm|Em|C|F#7|' 'Bm|G|Em|F#7|Bm|G|A7|D|' 'Bm|Em|F#7|G|Bm|C|Em|F#7|' 'D|G|A7|D|G|A7|D|F#7', (4, 4)); A, B, C, D = [range(i * 8, i * 8 + 8) for i in range(4)]; every = range(32); M = 'B4:2 D5:2 F#5:2 B5:2 | '
        a = M + 'G5:4 E5:4 | F#5:2 A#5:2 C#6:4 | B5:6 r:2 | ' + M + 'G5:4 B5:4 | G5:2 E5:2 C5:4 | C#5:6 r:2'
        b = M + 'D6:4 B5:4 | G5:2 B5:2 E6:4 | C#6:6 r:2 | ' + M + 'D6:4 G5:4 | A5:2 C#6:2 E6:4 | D6:6 r:2'
        c = M + 'G5:2 E5:2 B4:4 | A#4:2 C#5:2 F#5:4 | G5:6 r:2 | ' + M + 'C6:4 G5:4 | E5:2 G5:2 B5:4 | A#5:6 r:2'
        d = 'D5:2 F#5:2 A5:2 D6:2 | B5:4 G5:4 | A5:2 C#6:2 E6:4 | D6:4 F#5:4 | G5:2 B5:2 D6:4 | C#6:4 E5:4 | D5:2 F#5:2 A5:4 | F#5:4 C#5:2 r:2'
        p.add('piano', 'piano', p.mel(0, a, .58, leg=.84) + p.mel(16, c, .54, leg=.84), -20.2, -.1, .34, 'lead', hum=3); p.add('the same bar again', 'glock', p.mel(0, a, .4, up=12, leg=.6) + p.mel(8, b, .4, up=12, leg=.6) + p.mel(16, c, .4, up=12, leg=.6), -25.6, .34, .5, 'counter', hum=3)
        p.add('strings', 'strings', p.mel(8, b, .7, leg=.92) + p.mel(24, d, .7, leg=.94) + p.pad(C, 54, 3, .26), -20.4, .16, .34, 'lead', hum=5); p.add('reed', 'reed', p.mel(16, c, .5, up=0, leg=.9), -22, -.24, .3, 'lead', hum=5); p.add('squeeze box', 'squeeze', p.mel(24, d, .62, leg=.9), -21, -.2, .28, 'lead', hum=5)
        p.add('wheels of the clock', 'spicc', p.arp(every, [(0, 0, .74), (1, 2, .34), (2, 1, .5), (3, 2, .34), (4, 3, .66), (5, 2, .34), (6, 1, .5), (7, 2, .34)], 47, .46, .05), -24, .3, .2, hum=2); p.add('bass', 'bass', p.low(every, [(0, 2.8, 'r', 1), (4, 2.6, 'f', .76)], 28, .78, .8), -20.6, 0, .08, hum=3)
        p.add('the great clock', 'tick', p.beat(every, [(i, (88, 83, 86, 83, 87, 83, 86, 83)[i], (.86, .3, .54, .3, .7, .3, .54, .3)[i]) for i in range(8)], .44), -29.8, -.36, .3, hum=1); p.add('the hour', 'bell', [(p.at(q * 8), 4.6, num('B3'), .6) for q in range(0, 24, 4)] + [(p.at(q * 8), 4.6, num('D4'), .66) for q in (24, 27, 30)], -24.4, .06, .8, 'counter')
        p.add('clocked in', 'taiko', p.beat(every, [(0, 30, .8, 1), (4, 36, .5, 1)], .6), -23, 0, .26, hum=3); p.add('stamp', 'frame', p.beat(every, [(2, 2, .4), (4, 1, .8), (6, 2, .4), (7, 2, .36)], .5), -26, .14, .2, hum=2); p.add('hammer', 'anvil', p.beat(range(1, 32, 2), [(4, 67, .6, 1)], .42), -29, .44, .4, hum=3)
        p.add('voices', 'choir_oo', p.pad(B, 54, 3, .3) + p.pad(D, 55, 3, .46), -24.8, 0, .6, hum=6); p.add('friday', 'bell', [(p.at(24 * 8 + 4), 1.0, num('A5'), .5), (p.at(27 * 8 + 2), .9, num('F#5'), .5), (p.at(27 * 8 + 4), .7, num('A5'), .56)], -25.6, .3, .8, 'counter')
        return p, dict(t60=2.2, wet=.95, dark=4500, press=2.0, bright=2.8, low=-2.0), -15.8
    # ===================================================================== bedfour
    def bedfour():
        p = Piece('bedfour', 'G', 'harm', .17, 6, 'Gm|Gm|Eb|D7|Gm|Cm|D7|D7|' 'Gm|Bb|Eb|Cm|Gm|Eb|D7sus4|D7|' 'Eb|Bb|Cm|Gm|Eb|Cm|A7|D7|' 'Gm|Gm|Eb|D7|Gm|Cm|D7|Gm|' 'G|C|G|D|Em|C|D7|D7', (3, 3)); A, B, C, D, E = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40); L = list(A) + list(B) + list(C) + list(D)
        a = 'G4:2 Bb4:1 D5:3 | G4:2 A4:1 Bb4:3 | Eb5:3 Bb4:3 | D5:3 F#4:3 | G4:2 Bb4:1 D5:3 | Eb5:2 D5:1 C5:3 | A4:2 C5:1 F#5:3 | D5:5 r:1'
        b = 'G5:2 F5:1 D5:3 | F5:2 D5:1 Bb5:3 | G5:2 F5:1 Eb5:3 | C5:2 D5:1 Eb5:3 | D5:2 G5:1 Bb5:3 | G5:3 Bb5:3 | A5:3 G5:3 | F#5:5 r:1'
        c = 'Bb5:3 G5:3 | F5:2 Bb5:1 D6:3 | Eb6:2 D6:1 C6:3 | Bb5:3 G5:3 | G5:2 Bb5:1 Eb6:3 | C6:3 G5:3 | A5:2 B5:1 C#6:3 | D6:3 C6:3'
        d = 'G5:2 Bb5:1 D6:3 | Bb5:2 A5:1 G5:3 | Eb6:2 D6:1 Bb5:3 | A5:2 F#5:1 D5:3 | G5:2 Bb5:1 D6:3 | Eb6:2 D6:1 C6:3 | A5:2 C6:1 F#5:3 | G5:5 r:1'
        e = 'B5:2 C6:1 D6:3 | E6:2 D6:1 C6:3 | D6:2 B5:1 G5:3 | A5:2 F#5:1 D5:3 | G5:2 A5:1 B5:3 | C6:2 B5:1 G5:3 | A5:2 B5:1 C6:3 | A5:3 F#5:3'
        p.add('low strings', 'cello', p.mel(0, a, .9, leg=.88) + p.mel(24, d, .8, up=-12, leg=.88), -19.2, -.14, .24, 'lead', hum=4); p.add('horns', 'horn', p.mel(0, a, .7, up=-0, leg=.84) + p.mel(16, c, .74, up=-12, leg=.92) + p.mel(32, e, .56, up=-12, leg=.9), -20.2, .12, .36, 'lead', hum=4)
        p.add('strings', 'strings', p.mel(8, b, .84, leg=.88) + p.mel(16, c, .7, leg=.9) + p.mel(24, d, .92, leg=.88) + p.mel(32, e, .6, leg=.92), -19.4, .18, .26, 'lead', hum=4, eq=[(2600, 2, 1)]); p.add('whistle', 'whistle', p.mel(32, e, .6, leg=.88), -20.8, -.2, .32, 'lead', hum=4)
        p.add('reed', 'reed', p.mel(8, b, .5, up=-12, leg=.8), -21.8, -.28, .26, 'lead', hum=4); p.add('she runs', 'spicc', p.arp(every, [(0, 0, .88), (1, 1, .46), (2, 2, .56), (3, 0, .8), (4, 2, .46), (5, 1, .56)], 43, .6, .05), -22.4, .32, .2, hum=2)
        p.add('bass', 'bass', p.low(every, [(0, 2.4, 'r', 1), (3, 2.0, 'f', .8)], 26, .88, .78), -19.6, 0, .06, hum=3); p.add('six iron legs', 'taiko', p.beat(L, [(0, 28, 1, 1), (1, 40, .4, 1), (2, 36, .54, 1), (3, 30, .9, 1), (4, 40, .4, 1), (5, 36, .54, 1)], .86) + p.beat(E, [(0, 30, .8, 1), (3, 36, .6, 1)], .7), -20.2, 0, .24, hum=3)
        p.add('sticks', 'frame', p.beat(every, [(1, 2, .4), (2, 2, .5), (3, 1, .76), (5, 2, .5)], .54), -25.6, -.14, .18, hum=2); p.add('bars', 'anvil', p.beat(L, [(0, 60, .7, 1), (3, 63, .8, 1)], .5), -26.6, .4, .3, hum=3); p.add('a bar falls', 'anvil', p.beat([7, 15, 23, 31], [(3, 69, .9, 1), (4, 65, .7, 1), (5, 60, .8, 1)], .6), -26, -.4, .5, hum=3)
        p.add('hot sand', 'shaker', p.beat(every, [(i, 0, (.8, .36, .5)[i % 3]) for i in range(6)], .46), -32.5, -.4, .2, hum=2); p.add('voices', 'choir_ah', p.pad(C, 53, 3, .5) + p.pad(E, 55, 3, .44), -24.4, 0, .5, hum=5); p.add('lighter', 'glock', p.mel(32, e, .4, up=12, leg=.6), -27, .36, .5, 'counter', hum=4)
        return p, dict(t60=1.8, wet=.85, dark=4500, press=2.3, bright=2.9, low=-2.2), -14.8
    # ===================================================================== Good Night, See You Tomorrow
    U = 60 / 138 / 2; CH = 'Bm|Bm|G|F#7|Bm|Em|F#7|Bm|' 'D|A|G|D|Em|C|F#7sus4|F#7|' 'D|D|G|A|D|Bm|G|A7|' 'Bm|G|Em|F#7|Bm|G|F#7|Bm'
    S1, S2, S3, S4 = [range(i * 8, i * 8 + 8) for i in range(4)]; R = range(32); L = list(S1) + list(S2) + list(S4)
    t1 = 'B5:3 F#5:1 D5:2 F#5:2 | B5:4 D6:4 | D6:3 B5:1 G5:4 | F#5:2 A#5:2 C#6:4 | B5:3 F#5:1 D5:2 F#5:2 | E6:3 B5:1 G5:4 | C#6:2 A#5:2 F#5:4 | B5:6 r:2'
    t2 = 'A5:3 F#5:1 D5:4 | C#6:3 A5:1 E5:4 | B5:3 G5:1 D5:4 | F#5:2 A5:2 D6:4 | E6:3 B5:1 G5:4 | C6:3 G5:1 E5:4 | B5:4 C#6:4 | A#5:4 C#6:2 r:2'
    t3 = 'D5:2 F#5:2 A5:4 | F#5:2 A5:2 D6:4 | B5:3 D6:1 G5:4 | A5:3 C#6:1 E5:4 | D5:2 F#5:2 A5:4 | B5:2 D6:2 F#6:4 | D6:2 B5:2 G5:4 | A5:6 r:2'
    t4 = 'B5:4 F#5:4 | D6:4 B5:4 | G5:2 B5:2 E6:4 | C#6:2 E6:2 A#5:4 | B5:4 F#6:4 | D6:3 B5:1 G5:4 | F#5:2 C#6:2 A#5:4 | B5:6 r:2'
    o1 = 'D5:4 B4:4 | F#5:4 D5:4 | G5:4 D5:4 | C#5:4 A#4:4 | D5:4 B4:4 | G5:4 E5:4 | A#4:4 C#5:4 | D5:6 r:2'
    o2 = 'F#5:4 A4:4 | E5:4 C#5:4 | D5:4 B4:4 | A4:4 F#5:4 | G5:4 E5:4 | E5:4 C5:4 | F#5:4 E5:4 | F#5:4 A#4:4'
    o4 = 'D5:4 B4:4 | B4:4 G5:4 | B5:4 G5:4 | A#5:4 F#5:4 | D6:4 B5:4 | B5:4 D5:4 | C#5:4 E5:4 | D5:6 r:2'
    def base(p, big):
        p.add('bass', 'bass', p.low(L, [(0, 1.8, 'r', 1), (2, 1.2, 'r', .5), (4, 1.8, 'f', .86), (6, 1.4, 'r', .6)], 28, .88, .74) + p.low(S3, [(0, 3.4, 'r', .9), (4, 3.4, 'f', .76)], 28, .8), -19.6, 0, .06, hum=3)
        p.add('the works', 'spicc', p.arp(L, [(0, 0, .88), (1, 2, .46), (2, 1, .6), (3, 2, .46), (4, 3, .8), (5, 2, .46), (6, 1, .62), (7, 2, .5)], 47, .6 + .08 * big, .05) + p.arp(S3, [(0, 0, .7), (2, 2, .5), (4, 1, .6), (6, 2, .5)], 50, .52, .08), -22.4 + big, .3, .2, hum=2)
        p.add('cello', 'cello', p.low(R, [(0, 3.4, 'r', .9), (4, 3.4, 'f', .7)], 40, .6 + .08 * big, .96), -22.8, -.24, .24, 'counter', hum=4)
        p.add('the whistle comes too early', 'reed', [(p.at(q * 8 + 6), p.at(n), num(x), .74) for q, n in ((6, 5), (10, 5), (19, 5)) for x in ('D5', 'F#5')] + [(p.at(31 * 8), p.at(6), num(x), .84) for x in ('B4', 'D5', 'F#5')], -23, .1, .6, 'counter', hum=2)
        p.add('drums', 'taiko', p.beat(L, [(0, 28, 1, 1), (3, 38, .44, 1), (4, 32, .86, 1)] + ([(2, 38, .5, 1), (6, 36, .6, 1), (7, 40, .44, 1)] if big else []), .86) + p.beat(S3, [(0, 28, .86, 1), (4, 34, .66, 1)], .7), -20.2, 0, .28, hum=3)
        p.add('sticks', 'frame', p.beat(R, [(1, 2, .36), (2, 1, .72), (3, 2, .4), (5, 2, .36), (6, 1, .78), (7, 2, .46)], .54 + .08 * big), -25.4, -.14, .2, hum=2)
        p.add('left', 'anvil', p.beat(L, [(0, 67, .7, 1)], .5), -27, -.5, .34, hum=3); p.add('right', 'anvil', p.beat(L, [(4, 71, .74, 1)], .5), -27, .5, .34, hum=3); p.add('left again', 'anvil', p.beat(L, [(6, 67, .5, 1)], .44), -28, -.5, .34, hum=3)
        p.add('bellows', 'swell', [(p.at(q * 8 + 3), p.at(5), 62, .52) for q in (3, 7, 11, 15, 23, 27, 31)], -30, 0, .2, hum=0); p.add('chain of the whistle', 'chain', p.beat(range(1, 32, 2), [(4, 50, .5, 3)], .4), -31, -.2, .3, hum=2)
    def overtime():
        p = Piece('overtime', 'B', 'harm', U, 8, CH, (4, 4)); base(p, 0)
        p.add('squeeze box', 'squeeze', p.mel(0, t1, .74, leg=.84) + p.mel(8, t2, .7, leg=.84) + p.mel(16, t3, .7, leg=.86), -19.8, -.16, .24, 'lead', hum=4); p.add('strings', 'strings', p.mel(8, t2, .7, leg=.92) + p.mel(24, t4, .86, leg=.94), -19.6, .18, .28, 'lead', hum=4, eq=[(2600, 2, 1)])
        p.add('horns', 'horn', p.mel(0, o1, .56, leg=.92) + p.mel(8, o2, .58, leg=.94) + p.mel(16, t3, .6, up=-12, leg=.9) + p.mel(24, t4, .72, up=-12, leg=.94), -20.4, -.08, .38, 'lead', hum=4); p.add('works band', 'whistle', p.mel(16, t3, .58, leg=.84), -21.2, .26, .32, 'lead', hum=4)
        p.add('welcome', 'glock', p.mel(16, t3, .42, up=12, leg=.6), -26, .36, .5, 'lead', hum=4); p.add('voices', 'choir_oo', p.pad(S3, 54, 3, .5) + p.pad(S4, 54, 3, .4), -24.8, 0, .6, hum=6)
        return p, dict(t60=2.3, wet=.95, dark=4600, press=2.2, bright=3.0, low=-2.2), -14.8
    def overtime2():
        p = Piece('overtime2', 'B', 'harm', U, 8, CH, (4, 4)); base(p, 1)
        p.add('strings', 'strings', p.mel(0, t1, .94, leg=.92) + p.mel(8, t2, .92, leg=.92) + p.mel(16, t3, .84, leg=.92) + p.mel(24, t4, .98, leg=.94), -18.8, .2, .28, 'lead', hum=4, eq=[(2600, 2, 1)]); p.add('horns', 'horn', p.mel(0, o1, .74, leg=.94) + p.mel(8, o2, .72, leg=.94) + p.mel(16, t3, .74, up=-12, leg=.92) + p.mel(24, t4, .88, up=-12, leg=.94), -19.8, -.12, .4, 'lead', hum=4)
        p.add('squeeze box', 'squeeze', p.mel(0, t1, .52, leg=.8) + p.mel(16, t3, .6, leg=.84), -21.4, -.3, .24, 'lead', hum=4); p.add('reed', 'reed', p.mel(24, o4, .66, leg=.92), -21.4, .34, .3, 'lead', hum=4); p.add('welcome', 'glock', p.mel(16, t3, .46, up=12, leg=.6), -25.4, .36, .5, 'lead', hum=4)
        p.add('voices', 'choir_ah', p.pad(S1, 54, 3, .42) + p.pad(S2, 54, 3, .44) + p.pad(S3, 54, 3, .56) + p.pad(S4, 54, 3, .54), -23.6, 0, .55, hum=5)
        return p, dict(t60=2.3, wet=.95, dark=4700, press=2.3, bright=3.1, low=-2.2), -14.4
    return dict(bricksong=bricksong, catchwork=catchwork, monday=monday, bedfour=bedfour, overtime=overtime, overtime2=overtime2)
