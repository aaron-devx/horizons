"""Music of chapter 21 (World 5, "Slackwater"), our own melodies. Same words as score.py (it imports this file at its end).
Nothing in this chapter is tied to anything, so the music begins its phrases a little late and lets them go early.
slackwater = "Nothing Is Tied": G major in two threes. A whistle that starts after the bar, grass, a gate that comes past. For the meadow, Driftgrass, the hollow and the flock.
untilnoon = "Good Until Noon": C major, a town at work with a clock in it. In the last twelve bars a big bell strikes twelve, once in every bar.
flockmoves = "Nine Small Isles": A minor in 3 + 3 + 2, a run over ground that is pushed from behind.
sayhello = "Hello": D minor and then D major. Somebody very heavy takes a run, stops, and is shy. For the Friendly Acre and the Big Rustle.
eveningcount, eveningcount2 = "Two Hundred and Eleven": E minor. A horn counts one, two, three, four, and where the next number should come there is a gap.
In the last part, in E major, the missing one comes. Both pieces have the same bars and the same speed: the player can change over on any bar line."""
from synth import num
def build(Piece, scale_v):
    # ===================================================================== slackwater
    def slackwater():
        p = Piece('slackwater', 'G', 'major', .2, 6, 'G|D|Em|C|G|C|D7sus4|D7|' 'Em|Bm|C|G|Am|Em|A7|D7|' 'C|D|Bm|Em|C|G|D7sus4|D7|' 'G|D|Em|Bm|C|G|D7|G|' 'Eb|Bb|C|G|Eb|Bb|D7sus4|D7', (3, 3)); A, B, C, D, E = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        a = 'r:1 B4:1 D5:1 G5:3 | F#5:2 A5:1 D5:3 | E5:2 G5:1 B5:3 | C6:2 B5:1 G5:3 | B5:2 A5:1 G5:3 | E5:2 G5:1 C6:3 | A5:3 G5:3 | F#5:5 r:1'
        b = 'G5:2 F#5:1 E5:3 | D5:2 F#5:1 B5:3 | G5:2 E5:1 C5:3 | D5:2 G5:1 B5:3 | C6:2 A5:1 E5:3 | G5:2 B5:1 E6:3 | C#6:2 A5:1 E5:3 | F#5:2 A5:1 D6:3'
        c = 'E6:3 C6:3 | D6:2 A5:1 F#5:3 | B5:2 D6:1 F#5:3 | G5:3 B5:3 | C6:2 E6:1 G5:3 | B5:2 G5:1 D5:3 | G5:3 A5:3 | A5:2 F#5:1 C6:3'
        d = 'D6:3 B5:3 | A5:2 F#5:1 D6:3 | B5:2 G5:1 E6:3 | D6:2 B5:1 F#5:3 | E5:2 G5:1 C6:3 | B5:2 D6:1 G5:3 | A5:2 C6:1 F#5:3 | G5:5 r:1'
        e = 'Bb5:3 G5:3 | F5:3 D5:3 | E5:3 G5:3 | D5:3 B4:3 | Eb5:3 G5:3 | F5:3 Bb5:3 | A5:3 G5:3 | F#5:3 D5:3'
        p.add('whistle', 'whistle', p.mel(0, a, .62, leg=.94) + p.mel(24, d, .58, leg=.94), -20.4, -.12, .42, 'lead', hum=7); p.add('reed', 'reed', p.mel(8, b, .56, leg=.92) + p.mel(24, d, .4, up=-12, leg=.92), -21.4, .26, .34, 'lead', hum=7)
        p.add('strings', 'strings', p.pad(B, 55, 3, .24) + p.mel(16, c, .74, leg=.96) + p.mel(24, d, .72, leg=.95) + p.pad(E, 55, 3, .3), -20, .18, .38, 'lead', hum=6, eq=[(2600, 2, 1)]); p.add('nobody holds it', 'choir_oo', p.mel(32, e, .6, leg=1.0) + p.pad(C, 55, 3, .3), -21.8, .04, .66, 'lead', hum=7)
        p.add('guitar', 'lute', p.arp(every, [(0, 0, .72), (1, 2, .38), (2, 3, .46), (3, 1, .58), (4, 3, .4), (5, 2, .44)], 47, .52, .9), -22, -.32, .3, hum=7); p.add('harp', 'harp', p.arp(list(B) + list(D) + list(E), [(0, 1, .5), (2, 3, .42), (3, 4, .54), (5, 2, .4)], 59, .46, 1.4), -23.6, .36, .46, hum=7)
        p.add('bass', 'bass', p.low(every, [(0, 2.6, 'r', 1), (3, 1.6, 'f', .7), (5, .9, 'r', .44)], 28, .76, .9), -20.6, 0, .1, hum=4); p.add('grass', 'shaker', p.beat(every, [(i, 80, (.36, .2, .3, .56, .24, .34)[i]) for i in range(6)], .4), -30, .28, .24, hum=4)
        p.add('hand drum', 'frame', p.beat(list(B) + list(C) + list(D), [(0, 1, .6), (2, 2, .3), (3, 1, .44), (5, 2, .4)], .46), -26.4, -.16, .24, hum=4); p.add('a gate comes past', 'glock', p.arp(range(3, 40, 4), [(1, 2, .46), (2, 3, .42), (4, 4, .5)], 74, .42, .9), -26.4, .42, .6, hum=6)
        p.add('low strings', 'cello', p.mel(32, e, .5, up=-12, leg=1.0) + p.pad(C, 43, 2, .4) + p.pad(D, 43, 2, .44), -22.6, -.22, .36, hum=6); p.add('wind', 'swell', [(p.at(q * 8 + 6), p.at(2), 56, .56) for q in range(5)], -27.6, .1, .44, hum=0)
        return p, dict(t60=2.6, wet=1.0, dark=4400, press=1.8, bright=2.8, low=-1.7), -15.8
    # ===================================================================== untilnoon
    def untilnoon():
        p = Piece('untilnoon', 'C', 'major', .16, 8, 'C|G|Am|F|C|F|G7sus4|G7|' 'F|C|Dm|Am|F|C|D7|G7|' 'Am|Em|F|C|Dm|Am|G7sus4|G7|' 'C|G|Am|Em|F|C|G7|C|' 'Ab|Eb|F|C|Ab|Eb|G7sus4|G7', (4, 4)); A, B, C, D, E = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        a = 'C5:2 E5:1 G5:1 E5:2 C5:2 | D5:2 G5:2 B5:2 G5:2 | A5:3 G5:1 E5:2 C5:2 | F5:2 A5:2 C6:4 | G5:2 E5:1 G5:1 C6:2 G5:2 | A5:2 F5:2 C5:4 | D5:2 F5:2 G5:4 | B5:2 A5:1 B5:1 D6:2 r:2'
        b = 'C6:2 A5:2 F5:2 A5:2 | G5:2 E5:2 C5:4 | D5:2 F5:2 A5:2 F5:2 | E5:2 A5:2 C6:4 | A5:3 C6:1 F6:2 C6:2 | E6:2 C6:2 G5:4 | F#5:2 A5:2 D6:2 C6:2 | B5:2 G5:2 F5:2 D5:2'
        c = 'A5:4 C6:2 E6:2 | B5:4 G5:2 E5:2 | C6:4 A5:2 F5:2 | G5:4 E5:2 G5:2 | F5:3 A5:1 D6:4 | C6:3 B5:1 A5:4 | C6:4 D6:4 | B5:4 G5:2 F5:2'
        d = 'E6:2 C6:2 G5:2 C6:2 | D6:2 B5:2 G5:4 | C6:2 A5:2 E5:2 A5:2 | G5:2 B5:2 E6:4 | F6:2 C6:2 A5:4 | G5:2 C6:2 E6:4 | D6:2 B5:2 F5:2 G5:2 | C6:6 r:2'
        e = 'C6:4 Ab5:4 | Bb5:4 G5:4 | A5:4 C6:4 | G5:4 E5:4 | Ab5:4 C6:4 | G5:4 Bb5:4 | C6:4 D6:4 | B5:4 G5:4'
        p.add('piano', 'piano', p.mel(0, a, .62, leg=.84) + p.mel(24, d, .5, leg=.86) + p.arp(B, [(2, 2, .34), (6, 3, .34)], 60, .4, .3), -19.8, -.14, .3, 'lead', hum=6); p.add('squeezebox', 'squeeze', p.mel(8, b, .62, leg=.88) + p.mel(24, d, .5, up=-12, leg=.88), -21, .28, .28, 'lead', hum=6)
        p.add('strings', 'strings', p.mel(16, c, .74, leg=.94) + p.mel(24, d, .74, leg=.92) + p.pad(E, 55, 3, .34), -19.8, .18, .32, 'lead', hum=6, eq=[(2600, 2, 1)]); p.add('horns', 'horn', p.mel(16, c, .44, up=-12, leg=.94) + p.mel(32, e, .72, up=-12, leg=.97), -20.4, -.08, .42, 'lead', hum=6)
        p.add('plucked', 'cittern', p.arp(every, [(0, 0, .8), (2, 2, .5), (3, 3, .36), (4, 1, .62), (6, 2, .5), (7, 3, .34)], 48, .52, .3), -23.2, .34, .2, hum=5); p.add('bass', 'bass', p.low(every, [(0, 1.7, 'r', 1), (3, .8, 'r', .5), (4, 1.7, 'f', .8), (6, 1.6, 'r', .56)], 28, .78, .8), -20.2, 0, .08, hum=4)
        p.add('the clock', 'tick', p.beat(every, [(0, 82, .7), (2, 77, .44), (4, 80, .6), (6, 77, .44)], .46), -29.6, .42, .24, hum=1); p.add('spoons', 'spoons', p.beat(list(A) + list(B) + list(C) + list(D), [(2, 0, .6), (4, 1, .5), (5, 1, .3), (6, 0, .56)], .4), -29, -.38, .2, hum=3)
        p.add('hand drum', 'frame', p.beat(list(B) + list(C) + list(D) + list(E), [(0, 1, .66), (3, 2, .34), (4, 1, .5), (6, 2, .4)], .46), -26.4, -.14, .2, hum=3); p.add('twelve o clock', 'bell', [(p.at(28 + q), 3.4, num('C4' if q in (0, 4, 6, 8) else 'G3'), .5 + .025 * q) for q in range(12)], -24.6, .1, .56, hum=0)
        p.add('voices', 'choir_ah', p.pad(E, 55, 3, .56) + p.pad(D, 55, 3, .3), -24, 0, .56, hum=6); p.add('window boxes', 'glock', p.arp(range(1, 28, 3), [(2, 3, .44), (4, 4, .5), (6, 2, .4)], 74, .4, .5), -27, .4, .5, hum=5)
        return p, dict(t60=2.1, wet=.92, dark=4500, press=1.9, bright=2.8, low=-1.8), -15.6
    # ===================================================================== flockmoves
    def flockmoves():
        p = Piece('flockmoves', 'A', 'harm', .135, 8, 'Am|Am|F|E7|Am|Dm|E7sus4|E7|' 'Am|G|C|F|Dm|Am|B7|E7|' 'F|C|G|Am|F|C|E7sus4|E7|' 'Am|F|G|C|Dm|Am|E7|Am|' 'C|G|F|C|Dm|Am|E7|E7', (3, 3, 2)); A, B, C, D, E = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        a = 'A4:3 C5:3 E5:2 | A5:3 E5:3 C5:2 | F5:3 A5:3 C6:2 | B5:6 r:2 | E5:3 A5:3 C6:2 | D6:3 A5:3 F5:2 | E5:3 A5:3 B5:2 | G#5:5 r:3'
        b = 'C6:3 E6:3 A5:2 | B5:3 D6:3 G5:2 | G5:3 C6:3 E6:2 | A5:3 C6:3 F5:2 | F5:3 D5:3 A5:2 | E5:3 A5:3 C6:2 | D#6:3 B5:3 F#5:2 | G#5:3 B5:3 E6:2'
        c = 'C6:3 A5:3 F5:2 | E5:3 G5:3 C6:2 | D6:3 B5:3 G5:2 | E6:3 C6:3 A5:2 | F5:3 A5:3 C6:2 | G5:3 E5:3 C6:2 | B5:3 E6:3 A5:2 | G#5:3 D6:3 B5:2'
        d = 'E6:3 C6:3 A5:2 | C6:3 F5:3 A5:2 | B5:3 G5:3 D6:2 | E6:3 C6:3 G5:2 | F5:3 A5:3 D6:2 | C6:3 A5:3 E5:2 | G#5:3 B5:3 D6:2 | A5:6 r:2'
        e = 'G5:3 C6:3 E6:2 | D6:3 B5:3 G5:2 | C6:3 A5:3 F6:2 | E6:3 C6:3 G5:2 | A5:3 D6:3 F6:2 | E6:3 C6:3 A5:2 | B5:3 G#5:3 E5:2 | D5:3 G#5:3 B5:2'
        p.add('low strings', 'cello', p.mel(0, a, .84, up=-12, leg=.86) + p.mel(24, d, .7, up=-12, leg=.88), -19.6, -.16, .26, 'lead', hum=4); p.add('whistle', 'whistle', p.mel(8, b, .56, leg=.9) + p.mel(32, e, .54, leg=.92), -21.2, .3, .36, 'lead', hum=5)
        p.add('strings', 'strings', p.mel(16, c, .84, leg=.92) + p.mel(24, d, .88, leg=.92) + p.mel(32, e, .8, leg=.93) + p.pad(B, 52, 3, .26), -19, .18, .28, 'lead', hum=4, eq=[(2600, 2, 1)]); p.add('horns', 'horn', p.mel(8, b, .6, up=-12, leg=.92) + p.mel(16, c, .56, up=-12, leg=.92) + p.mel(32, e, .74, up=-12, leg=.95), -20, -.06, .4, 'lead', hum=4)
        p.add('small feet', 'spicc', p.arp(every, [(0, 0, .84), (1, 2, .4), (2, 3, .5), (3, 1, .76), (4, 2, .4), (5, 3, .5), (6, 4, .7), (7, 2, .44)], 45, .56, .05), -23, .3, .16, hum=2); p.add('bass', 'bass', p.low(every, [(0, 2.4, 'r', 1), (3, 2.2, 'r', .8), (6, 1.5, 'f', .86)], 26, .86, .74), -19.8, 0, .06, hum=3)
        p.add('isles that meet', 'taiko', p.beat(every, [(0, 26, 1, 1), (3, 32, .66, 1), (6, 35, .74, 1)], .86), -20, 0, .24, hum=3); p.add('sticks', 'frame', p.beat(every, [(1, 2, .34), (2, 2, .42), (3, 1, .7), (5, 2, .42), (6, 1, .74), (7, 2, .46)], .5), -25.8, -.12, .16, hum=2)
        p.add('grass', 'shaker', p.beat(every, [(i, 78, (.6, .24, .4, .6, .24, .4, .66, .34)[i]) for i in range(8)], .42), -29.4, .26, .16, hum=2); p.add('plucked', 'cittern', p.arp(list(B) + list(D), [(0, 0, .8), (3, 2, .7), (6, 3, .74)], 57, .5, .3), -24.4, -.36, .2, hum=4)
        p.add('voices', 'choir_ah', p.pad(C, 52, 3, .34) + p.pad(D, 52, 3, .46) + p.pad(E, 52, 3, .54), -24, 0, .54, hum=5); p.add('pushed from behind', 'swell', [(p.at(q * 8 + 6), p.at(2), 50, .7) for q in range(5)], -26.6, -.1, .34, hum=0)
        return p, dict(t60=1.9, wet=.88, dark=4400, press=2.2, bright=2.9, low=-2.0), -14.8
    # ===================================================================== sayhello
    def sayhello():
        p = Piece('sayhello', 'D', 'harm', .15, 8, 'Dm|A7|Dm|Gm|Dm|Bb|A7sus4|A7|' 'Gm|Dm|A7|Dm|Gm|Bb|E7|A7|' 'Bb|F|C|Dm|Bb|Gm|A7sus4|A7|' 'D|G|A7|D|Bm|G|A7sus4|A7|' 'D|A|Bm|F#m|G|D|A7|D', (4, 4)); A, B, C, D, E = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        a = 'D4:3 F4:1 A4:4 | G4:3 E4:1 C#4:4 | D4:2 F4:2 A4:2 D5:2 | Bb4:4 G4:4 | F4:3 A4:1 D5:4 | D5:3 Bb4:1 F4:4 | E4:4 A4:4 | C#5:4 r:4'
        b = 'D5:3 G5:1 Bb5:4 | A5:3 F5:1 D5:4 | E5:3 G5:1 C#6:4 | D6:2 A5:2 F5:4 | G5:3 Bb5:1 D6:4 | F5:3 D5:1 Bb5:4 | G#5:3 B5:1 E5:4 | A5:2 G5:2 E5:4'
        c = 'F5:4 D5:2 Bb5:2 | A5:4 C6:2 F5:2 | G5:4 E5:2 C6:2 | D6:4 A5:2 F5:2 | Bb5:4 F5:2 D6:2 | G5:4 Bb5:2 D6:2 | D6:4 A5:4 | C#6:4 E6:4'
        d = 'F#5:2 A5:2 D6:4 | B5:2 G5:2 D5:4 | E5:2 A5:2 C#6:4 | D6:2 A5:2 F#5:4 | B5:2 D6:2 F#6:4 | G5:2 B5:2 D6:4 | E6:2 D6:2 A5:4 | C#6:2 E6:2 A5:4'
        e = 'A5:3 F#5:1 D6:4 | C#6:3 A5:1 E5:4 | D5:3 F#5:1 B5:4 | A5:3 C#6:1 F#5:4 | G5:3 B5:1 D6:4 | F#6:3 D6:1 A5:4 | E6:3 C#6:1 G5:4 | D6:6 r:2'
        p.add('somebody heavy', 'cello', p.mel(0, a, .9, leg=.82) + p.mel(8, b, .6, up=-12, leg=.86), -18.8, -.12, .24, 'lead', hum=5); p.add('horns', 'horn', p.mel(0, a, .66, leg=.84) + p.mel(16, c, .6, up=-12, leg=.92) + p.mel(32, e, .78, up=-12, leg=.92), -19.6, -.06, .4, 'lead', hum=5)
        p.add('squeezebox', 'squeeze', p.mel(8, b, .64, leg=.86) + p.mel(32, e, .5, up=-12, leg=.88), -20.8, .28, .26, 'lead', hum=5); p.add('strings', 'strings', p.mel(16, c, .84, leg=.92) + p.pad(D, 54, 3, .28) + p.mel(32, e, .86, leg=.92), -19.4, .18, .3, 'lead', hum=5, eq=[(2600, 2, 1)])
        p.add('a small shy voice', 'whistle', p.mel(24, d, .56, leg=.94), -20.6, .2, .44, 'lead', hum=8); p.add('is anybody there', 'glock', [(p.at(q) + .15 * s, .9, num(n), v) for q, w in ((3, 'D6 G6'), (7, 'E6 A5'), (11, 'A5 D6'), (15, 'E6 C#6'), (19, 'F6 D6'), (23, 'E6 A6')) for s, n, v in ((5, w.split()[0], .46), (6, w.split()[1], .54))] + p.arp(D, [(0, 2, .44), (4, 3, .46)], 74, .42, .8), -25, .4, .56, hum=5)
        p.add('one step and one step', 'taiko', p.beat(every, [(0, 24, 1, 1), (4, 30, .74, 1)], .9), -19.6, 0, .28, hum=4); p.add('bass', 'bass', p.low(every, [(0, 2.8, 'r', 1), (4, 2.4, 'f', .84)], 26, .9, .78), -19.4, 0, .06, hum=4)
        p.add('plates', 'spoons', p.beat(list(A) + list(B) + list(C) + list(E), [(2, 1, .6), (3, 0, .34), (6, 1, .66), (7, 0, .4)], .44), -28, -.36, .2, hum=4); p.add('sticks', 'frame', p.beat(list(B) + list(C) + list(E), [(0, 1, .6), (2, 2, .4), (4, 1, .56), (5, 2, .3), (6, 2, .44)], .48), -26, -.14, .18, hum=3)
        p.add('off the beat', 'spicc', p.arp(list(A) + list(B) + list(C) + list(E), [(2, 2, .66), (3, 3, .4), (6, 2, .7), (7, 4, .44)], 50, .56, .05), -22.8, .32, .2, hum=3); p.add('harp', 'harp', p.arp(D, [(0, 0, .56), (1, 2, .36), (2, 3, .44), (4, 1, .5), (5, 3, .38), (6, 4, .46)], 57, .46, 1.0), -22.8, -.3, .44, hum=6)
        p.add('voices', 'choir_ah', p.pad(C, 53, 3, .4) + p.pad(E, 54, 3, .56), -23.8, 0, .56, hum=6); p.add('a long run', 'swell', [(p.at(q * 8 + 6), p.at(2), 46, .7) for q in range(5)], -26.6, 0, .32, hum=0)
        return p, dict(t60=2.2, wet=.95, dark=4200, press=2.1, bright=2.8, low=-2.0), -14.9
    # ===================================================================== eveningcount, eveningcount2
    U = .17; CH = 'Em|Em|C|Am|Em|Am|B7sus4|B7|' 'Em|D|C|G|Am|Em|F#7|B7|' 'C|G|D|Em|C|G|B7sus4|B7|' 'Em|C|Am|B7|Em|G|B7|Em|' 'E|B|C#m|A|E|A|B7sus4|B7'; S1, S2, S3, S4, S5 = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
    t1 = 'E5:2 G5:2 B5:2 E5:2 | r:4 B4:4 | C5:2 E5:2 G5:2 C5:2 | r:4 A4:4 | B4:2 E5:2 G5:2 B5:2 | C6:4 A5:4 | F#5:2 E5:2 B4:4 | D#5:6 r:2'
    t2 = 'G5:4 B5:2 E6:2 | D6:4 A5:2 F#5:2 | G5:4 E5:2 C6:2 | B5:4 G5:2 D5:2 | E5:4 A5:2 C6:2 | B5:4 G5:2 E5:2 | A#5:4 C#6:2 F#5:2 | B5:4 A5:2 F#5:2'
    t3 = 'E6:4 C6:2 G5:2 | D6:4 B5:2 G5:2 | F#5:4 A5:2 D6:2 | B5:4 E6:2 G5:2 | C6:4 E6:2 G6:2 | D6:4 B5:2 G5:2 | E6:4 F#6:4 | D#6:4 B5:2 F#5:2'
    t4 = 'E6:2 B5:2 G5:2 E5:2 | G5:2 C6:2 E6:4 | C6:2 A5:2 E5:4 | F#5:2 B5:2 D#6:4 | E6:2 G6:2 B5:4 | D6:2 B5:2 G5:4 | A5:2 F#5:2 B5:4 | E5:6 r:2'
    t5 = 'E5:2 G#5:2 B5:2 E6:2 | D#6:4 B5:4 | C#6:2 E6:2 G#5:4 | A5:2 C#6:2 E6:4 | B5:2 G#5:2 E5:4 | C#6:2 A5:2 E5:4 | F#5:4 E5:4 | D#5:4 F#5:4'
    def base(p, hard):
        p.add('one two three four', 'spoons', p.beat(every, [(0, 1, .7), (2, 0, .5), (4, 1, .6), (6, 0, .5)], .5), -26.4, -.34, .24, hum=2); p.add('bass', 'bass', p.low(every, [(0, 3.4, 'r', 1), (4, 1.7, 'f', .8), (6, 1.5, 'r', .6)], 26, .88, .84), -19.6, 0, .08, hum=3)
        p.add('the flock', 'spicc', p.arp(every, [(0, 0, .8), (2, 2, .56), (4, 1, .7), (6, 3, .56)] if not hard else [(0, 0, .86), (1, 2, .44), (2, 3, .6), (3, 2, .44), (4, 1, .76), (5, 3, .46), (6, 4, .66), (7, 3, .44)], 52, .54 + .05 * hard, .05), -23.2 + .8 * hard, .3, .22, hum=2)
        p.add('drums', 'taiko', p.beat(every, [(0, 24, 1, 1), (4, 31, .7, 1)] + ([(3, 34, .5, 1), (6, 34, .6, 1), (7, 38, .44, 1)] if hard else [(7, 34, .4, 1)]), .86 + .08 * hard), -20 + .6 * hard, 0, .3, hum=3); p.add('sticks', 'frame', p.beat(every, [(2, 1, .56), (6, 1, .56), (7, 2, .3)] + ([(1, 2, .36), (3, 2, .44), (5, 2, .4)] if hard else []), .48 + .06 * hard), -25.8, -.14, .2, hum=2)
        p.add('grass', 'shaker', p.beat(every, [(i, 74, (.5, .22, .36, .22, .5, .22, .4, .3)[i]) for i in range(8)], .36), -30, .24, .22, hum=2); p.add('storm', 'swell', [(p.at(q * 8 + 6), p.at(2), 48, .7) for q in range(5)], -26.4, 0, .4, hum=0)
        p.add('a house comes by', 'glock', p.arp(S5, [(0, 2, .5), (2, 3, .44), (4, 4, .54), (6, 3, .44)], 74, .44, .7), -25.8, .4, .56, hum=5); p.add('the goat bell', 'bell', [(p.at(q), 3.0, num(n), .56) for q, n in ((32, 'E4'), (36, 'E4'))], -26, -.3, .56, hum=0)
    def eveningcount():
        p = Piece('eveningcount', 'E', 'harm', U, 8, CH, (4, 4)); base(p, 0)
        p.add('he counts', 'horn', p.mel(0, t1, .84, up=-12, leg=.9) + p.mel(16, t3, .56, up=-12, leg=.94) + p.mel(24, t4, .7, up=-12, leg=.92), -19, -.12, .46, 'lead', hum=6); p.add('low strings', 'cello', p.mel(8, t2, .78, up=-12, leg=.94) + p.pad(S1, 40, 2, .44) + p.pad(S3, 40, 2, .44) + p.pad(S5, 40, 2, .4), -20, -.2, .32, 'lead', hum=5)
        p.add('strings', 'strings', p.mel(16, t3, .82, leg=.94) + p.mel(24, t4, .86, leg=.92) + p.pad(S2, 52, 3, .28) + p.pad(S5, 52, 3, .3), -19.6, .2, .32, 'lead', hum=5, eq=[(2600, 2, 1)]); p.add('reed', 'reed', p.mel(8, t2, .54, leg=.93), -21.4, .3, .32, 'lead', hum=5)
        p.add('back by noon', 'whistle', p.mel(32, t5, .58, leg=.95), -20.6, .12, .46, 'lead', hum=6); p.add('voices', 'choir_oo', p.pad(S1, 52, 3, .34) + p.pad(S3, 52, 3, .4) + p.pad(S4, 52, 3, .44) + p.pad(S5, 52, 3, .5), -23.6, 0, .66, hum=6)
        return p, dict(t60=2.7, wet=1.0, dark=4300, press=2.1, bright=2.8, low=-2.0), -14.8
    def eveningcount2():
        p = Piece('eveningcount2', 'E', 'harm', U, 8, CH, (4, 4)); base(p, 1)
        p.add('strings', 'strings', p.mel(0, t1, .92, leg=.92) + p.mel(8, t2, .92, leg=.94) + p.mel(16, t3, .92, leg=.94) + p.mel(24, t4, .98, leg=.92) + p.mel(32, t5, .9, leg=.95), -18.6, .2, .3, 'lead', hum=4, eq=[(2600, 2, 1)]); p.add('he counts', 'horn', p.mel(0, t1, .82, up=-12, leg=.92) + p.mel(8, t2, .7, up=-12, leg=.94) + p.mel(16, t3, .76, up=-12, leg=.94) + p.mel(24, t4, .8, up=-12, leg=.92) + p.mel(32, t5, .84, up=-12, leg=.95), -19.2, -.1, .42, 'lead', hum=5)
        p.add('whistle', 'whistle', p.mel(16, t3, .48, leg=.94) + p.mel(24, t4, .5, leg=.92) + p.mel(32, t5, .54, leg=.95), -21.6, .38, .38, 'lead', hum=5); p.add('low strings', 'cello', p.mel(24, t4, .7, up=-12, leg=.92) + p.pad(S1, 40, 2, .46) + p.pad(S2, 40, 2, .46) + p.pad(S3, 40, 2, .48) + p.pad(S5, 40, 2, .5), -21, -.26, .3, 'counter', hum=4)
        p.add('voices', 'choir_ah', p.pad(S1, 52, 3, .4) + p.pad(S2, 52, 3, .44) + p.pad(S3, 52, 3, .5) + p.pad(S4, 52, 3, .54) + p.pad(S5, 52, 3, .6), -23.4, 0, .58, hum=5); p.add('the crook', 'anvil', p.beat(range(0, 32), [(0, 57, .6, 1)], .36), -29, -.4, .36, hum=3)
        return p, dict(t60=2.6, wet=1.0, dark=4500, press=2.3, bright=2.9, low=-2.1), -14.4
    return dict(slackwater=slackwater, untilnoon=untilnoon, flockmoves=flockmoves, sayhello=sayhello, eveningcount=eveningcount, eveningcount2=eveningcount2)
