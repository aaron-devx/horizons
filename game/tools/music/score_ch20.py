"""Music of chapter 20 (World 4, "Read It Aloud"), our own melodies. Same words as score.py (it imports this file at its end).
The chapter goes down into the great winch and up again with one page of paper. Everything stands on D, because the steel wire of the Winch Queen is one string and that string is D.
drumhall = "Five Drums": D minor in 3 + 3 + 2. A machine as big as a town that turns slowly; the tune climbs like the ore on the belt. For the belt, the wool, the gauges and the night crew.
readaloud = "One Page": D major in two threes, horn and voices. Somebody reads aloud into a pipe and a town listens; in every part one more instrument reads along.
signatures = "Five Names": E minor, a quiet walk. A figure of short, short, long goes from one player to the next, like a pen that is passed on.
hushed = "Under the Wool": C minor in 3 + 3 + 2, low and round instruments only. In the last part, in C major, an old voice sings out of the horn.
winchqueen, winchqueen2 = "She Dances Alone": a waltz in D minor. A lady dances with a wire in her hand. Two low plucks ask, and in the first piece nobody answers.
In the second piece strings, horns and voices stay on top and the drums run. The same bars and the same speed: the player can change over on any bar line."""
from synth import num
def build(Piece, scale_v):
    # ===================================================================== drumhall
    def drumhall():
        p = Piece('drumhall', 'D', 'harm', .17, 8, 'Dm|Dm|Bb|A7|Dm|Gm|A7sus4|A7|' 'Dm|F|C|Gm|Bb|Dm|E7|A7|' 'Bb|F|Gm|Dm|Eb|Bb|A7sus4|A7|' 'F|C|Dm|Bb|F|C|Bb|A7|' 'Dm|Bb|Gm|A7|Dm|Bb|A7|Dm', (3, 3, 2)); A, B, C, D, E = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        a = 'D4:3 F4:3 A4:2 | D5:3 A4:3 F4:2 | Bb4:3 D5:3 F5:2 | E5:6 r:2 | D5:3 F5:3 A5:2 | G5:3 Bb5:3 D5:2 | D5:3 E5:3 A4:2 | C#5:5 r:3'
        b = 'F5:3 A5:3 D6:2 | C6:3 A5:3 F5:2 | E5:3 G5:3 C6:2 | D6:3 Bb5:3 G5:2 | F5:3 D5:3 Bb5:2 | A5:3 F5:3 D5:2 | E5:3 G#5:3 B5:2 | C#6:3 A5:3 E5:2'
        c = 'D6:3 Bb5:3 F5:2 | A5:3 C6:3 F5:2 | G5:3 Bb5:3 D6:2 | A5:3 F5:3 D5:2 | Bb5:3 G5:3 Eb5:2 | F5:3 Bb5:3 D6:2 | D6:3 A5:3 E5:2 | C#6:3 E6:3 A5:2'
        d = 'C6:3 A5:3 F5:2 | G5:3 C6:3 E6:2 | F6:3 D6:3 A5:2 | D6:3 Bb5:3 F5:2 | A5:3 C6:3 F6:2 | E6:3 C6:3 G5:2 | D6:3 F6:3 Bb5:2 | A5:3 C#6:3 E6:2'
        e = 'D6:3 A5:3 F5:2 | Bb5:3 F5:3 D5:2 | G5:3 D5:3 Bb4:2 | C#5:3 E5:3 G5:2 | F5:3 A5:3 D5:2 | Bb5:3 D6:3 F5:2 | E5:3 C#5:3 A5:2 | D5:6 r:2'
        p.add('low strings', 'cello', p.mel(0, a, .8, up=-12, leg=.92) + p.mel(32, e, .74, up=-12, leg=.9), -19.6, -.14, .3, 'lead', hum=5); p.add('horns', 'horn', p.mel(8, b, .6, up=-12, leg=.92) + p.mel(24, d, .7, up=-12, leg=.94), -20, -.08, .42, 'lead', hum=5)
        p.add('strings', 'strings', p.mel(16, c, .76, leg=.94) + p.mel(24, d, .8, leg=.94) + p.pad(B, 53, 3, .26) + p.pad(E, 53, 3, .28), -19.8, .18, .32, 'lead', hum=5, eq=[(2600, 2, 1)]); p.add('reed', 'reed', p.mel(8, b, .5, leg=.9) + p.mel(32, e, .52, leg=.9), -21.6, .28, .32, 'lead', hum=5)
        p.add('teeth of the drum', 'spicc', p.arp(every, [(0, 0, .8), (1, 2, .36), (2, 1, .5), (3, 3, .74), (4, 2, .36), (5, 1, .5), (6, 4, .68), (7, 2, .4)], 38, .5, .05), -23.4, .3, .2, hum=2); p.add('bass', 'bass', p.low(every, [(0, 5.4, 'r', 1), (6, 1.6, 'f', .7)], 26, .86, .86), -20, 0, .08, hum=3)
        p.add('the five drums', 'taiko', p.beat(every, [(0, 24, 1, 1), (6, 31, .5, 1)], .92), -19.8, 0, .36, hum=3); p.add('one of them is late', 'taiko', p.beat(range(1, 40, 2), [(3, 28, .6, 1)], .6), -24, -.3, .4, hum=4); p.add('chains', 'chain', p.beat(range(0, 40, 2), [(0, 50, .6, 3)], .4), -30, .4, .4, hum=3)
        p.add('hammers', 'anvil', p.beat(list(B) + list(C) + list(D), [(3, 62, .7, 1), (6, 69, .44, 1)], .44), -28.6, -.4, .4, hum=3); p.add('sand', 'shaker', p.beat(every, [(i, 76, (.6, .24, .4, .56, .24, .4, .6, .3)[i]) for i in range(8)], .36), -30.4, .2, .2, hum=2)
        p.add('voices', 'choir_ah', p.pad(C, 53, 3, .4) + p.pad(D, 53, 3, .52), -24, 0, .55, hum=6); p.add('steam', 'swell', [(p.at(q * 8 + 6), p.at(2), 48, .6) for q in range(5)], -28, .1, .4, hum=0)
        return p, dict(t60=2.6, wet=1.0, dark=4000, press=2.1, bright=2.8, low=-1.8), -15.2
    # ===================================================================== readaloud
    def readaloud():
        p = Piece('readaloud', 'D', 'major', .25, 6, 'D|A|Bm|G|D|G|A7sus4|A7|' 'D|F#m|G|D|Em|Bm|E7|A7|' 'Bm|G|D|A|Em|G|A7sus4|A7|' 'D|A|Bm|F#m|G|D|A7|D', (3, 3)); A, B, C, D = [range(i * 8, i * 8 + 8) for i in range(4)]; every = range(32)
        a = 'D4:3 F#4:3 | E4:2 A4:1 C#5:3 | D5:3 B4:3 | G4:2 B4:1 D5:3 | F#5:3 D5:3 | B4:2 D5:1 G5:3 | E5:3 D5:3 | C#5:5 r:1'
        b = 'F#5:3 A5:3 | A5:2 F#5:1 C#5:3 | B4:2 D5:1 G5:3 | F#5:3 D5:3 | G5:2 B5:1 E5:3 | D5:2 F#5:1 B5:3 | G#5:2 B5:1 E5:3 | A5:5 r:1'
        c = 'B5:3 F#5:3 | D5:2 G5:1 B5:3 | A5:3 F#5:3 | E5:2 A5:1 C#6:3 | B5:3 G5:3 | D6:2 B5:1 G5:3 | A5:3 D6:3 | C#6:3 E6:3'
        d = 'D6:3 A5:3 | C#6:2 A5:1 E5:3 | D5:2 F#5:1 B5:3 | A5:3 C#6:3 | B5:2 D6:1 G5:3 | F#5:2 A5:1 D6:3 | E6:2 C#6:1 A5:3 | D6:5 r:1'
        p.add('one voice in the horn', 'horn', p.mel(0, a, .66, leg=.96) + p.mel(16, c, .56, up=-12, leg=.96) + p.mel(24, d, .72, up=-12, leg=.96), -19.4, -.08, .46, 'lead', hum=6); p.add('a town that listens', 'choir_oo', p.mel(8, b, .6, leg=1.0) + p.pad(A, 54, 3, .26) + p.pad(C, 54, 3, .4), -21, .06, .66, 'lead', hum=8)
        p.add('strings', 'strings', p.pad(A, 54, 3, .2) + p.pad(B, 54, 3, .32) + p.mel(16, c, .74, leg=.98) + p.mel(24, d, .84, leg=.98), -19.8, .18, .4, 'lead', hum=6, eq=[(2600, 2, 1)]); p.add('whistle', 'whistle', p.mel(8, b, .4, leg=.96) + p.mel(24, d, .46, leg=.96), -22, .3, .46, 'lead', hum=6)
        p.add('guitar', 'lute', p.arp(every, [(0, 0, .7), (1, 2, .4), (2, 3, .46), (3, 1, .56), (4, 3, .42), (5, 2, .4)], 47, .5, 1.2), -22.4, -.3, .34, hum=7); p.add('harp', 'harp', p.arp(list(C) + list(D), [(0, 0, .6), (2, 2, .44), (3, 4, .54), (5, 3, .42)], 59, .46, 1.6), -23.6, .34, .46, hum=7)
        p.add('low', 'bass', p.low(every, [(0, 2.8, 'r', 1), (3, 2.6, 'f', .7)], 28, .74, .94), -20.8, 0, .12, hum=4); p.add('cello', 'cello', p.pad(B, 45, 2, .4) + p.pad(C, 45, 2, .46) + p.pad(D, 45, 2, .52), -23, -.24, .36, hum=6)
        p.add('lamps', 'glock', p.arp(range(7, 32, 4), [(0, 2, .5), (2, 3, .46), (4, 4, .52)], 74, .44, .9), -26.4, .4, .6, hum=6); p.add('heart', 'taiko', p.beat(list(C) + list(D), [(0, 29, .8, 1), (3, 34, .4, 1)], .5), -23.6, 0, .34, hum=3); p.add('all together', 'choir_ah', p.pad(D, 54, 3, .56), -23.4, 0, .6, hum=6)
        return p, dict(t60=2.8, wet=1.05, dark=4300, press=1.8, bright=2.7, low=-1.8), -16.0
    # ===================================================================== signatures
    def signatures():
        p = Piece('signatures', 'E', 'harm', .19, 8, 'Em|C|G|D|Em|Am|B7sus4|B7|' 'Em|D|C|G|Am|Em|F#7|B7|' 'C|D|G|Em|Am|D|B7sus4|B7|' 'Em|C|G|D|C|Am|B7|Em', (4, 4)); A, B, C, D = [range(i * 8, i * 8 + 8) for i in range(4)]; every = range(32)
        a = 'E5:2 B4:2 G4:4 | C5:2 E5:2 G5:4 | B4:2 D5:2 G5:4 | A5:2 F#5:2 D5:4 | G5:2 E5:2 B5:4 | C6:2 A5:2 E5:4 | F#5:2 E5:2 B4:4 | D#5:6 r:2'
        b = 'B5:2 G5:2 E5:4 | D5:2 F#5:2 A5:4 | G5:2 E5:2 C6:4 | B5:2 G5:2 D5:4 | E5:2 A5:2 C6:4 | B5:2 E5:2 G5:4 | A#5:2 C#6:2 F#5:4 | B5:2 A5:2 F#5:4'
        c = 'E5:2 G5:2 C6:4 | D6:2 A5:2 F#5:4 | G5:2 B5:2 D6:4 | E6:2 B5:2 G5:4 | A5:2 C6:2 E6:4 | D6:2 F#5:2 A5:4 | B5:2 E6:2 F#6:4 | D#6:2 B5:2 F#5:4'
        d = 'E5:2 G5:2 B5:4 | G5:2 C6:2 E6:4 | D6:2 B5:2 G5:4 | F#5:2 A5:2 D6:4 | E6:2 C6:2 G5:4 | C6:2 A5:2 E5:4 | D#5:2 F#5:2 A5:4 | E5:6 r:2'
        p.add('the first name', 'piano', p.mel(0, a, .6, leg=.9) + p.mel(24, d, .5, leg=.9), -19.8, -.14, .36, 'lead', hum=6); p.add('the second name', 'reed', p.mel(8, b, .56, leg=.92), -21, -.28, .34, 'lead', hum=6)
        p.add('the third name', 'strings', p.mel(16, c, .72, leg=.94) + p.mel(24, d, .7, leg=.94) + p.pad(B, 54, 3, .24), -20, .2, .34, 'lead', hum=6, eq=[(2600, 2, 1)]); p.add('the fourth name', 'horn', p.mel(16, c, .46, up=-12, leg=.94) + p.mel(24, d, .58, up=-12, leg=.94), -21, -.08, .44, 'lead', hum=6)
        p.add('the fifth name', 'whistle', p.mel(24, d, .5, leg=.94), -21.6, .32, .42, 'lead', hum=6); p.add('guitar', 'lute', p.arp(every, [(0, 0, .7), (2, 2, .46), (3, 1, .34), (4, 3, .56), (6, 2, .46), (7, 1, .3)], 47, .5, .6), -22.8, .3, .3, hum=5)
        p.add('steps', 'bass', p.low(every, [(0, 1.7, 'r', 1), (2, 1.5, 'r', .5), (4, 1.7, 'f', .8), (6, 1.5, 'r', .5)], 28, .78, .8), -20.4, 0, .1, hum=3); p.add('boots', 'frame', p.beat(every, [(0, 1, .6), (2, 2, .3), (4, 1, .5), (6, 2, .36)], .42), -26.6, -.16, .24, hum=3)
        p.add('a pen', 'shaker', p.beat(list(B) + list(C) + list(D), [(i, 84, (.44, .2, .34, .2, .4, .2, .34, .24)[i]) for i in range(8)], .3), -31, .3, .2, hum=3); p.add('signed', 'glock', [(p.at(q * 8 + 7) + .19 * 4, .9, num(n), .5) for q, n in enumerate(('B5', 'F#6', 'B5', 'E6'))], -26, .36, .6, hum=0)
        p.add('voices', 'choir_oo', p.pad(C, 52, 3, .34) + p.pad(D, 52, 3, .44), -24.8, 0, .6, hum=6); p.add('low strings', 'cello', p.pad(B, 40, 2, .34) + p.pad(C, 40, 2, .4) + p.pad(D, 40, 2, .44), -23.6, -.26, .34, hum=6)
        return p, dict(t60=2.3, wet=.95, dark=4300, press=1.9, bright=2.7, low=-1.9), -16.0
    # ===================================================================== hushed
    def hushed():
        p = Piece('hushed', 'C', 'harm', .135, 8, 'Cm|Cm|Ab|G7|Cm|Fm|G7sus4|G7|' 'Cm|Eb|Bb|Fm|Ab|Cm|D7|G7|' 'Ab|Eb|Fm|Cm|Db|Ab|G7sus4|G7|' 'Cm|Fm|Cm|G7|Ab|Fm|G7|Cm|' 'C|F|C|G|Am|F|G7|G7', (3, 3, 2)); A, B, C, D, E = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        a = 'C4:3 Eb4:3 G4:2 | C5:3 G4:3 Eb4:2 | Ab4:3 C5:3 Eb5:2 | D5:6 r:2 | G5:3 Eb5:3 C5:2 | F5:3 Ab5:3 C5:2 | D5:3 C5:3 G4:2 | B4:3 D5:3 F5:2'
        b = 'Eb5:3 G5:3 C6:2 | Bb5:3 G5:3 Eb5:2 | D5:3 F5:3 Bb5:2 | Ab5:3 F5:3 C5:2 | Eb5:3 C5:3 Ab5:2 | G5:3 Eb5:3 C5:2 | F#5:3 A5:3 D5:2 | G5:3 B5:3 D6:2'
        c = 'C6:3 Ab5:3 Eb5:2 | G5:3 Bb5:3 Eb6:2 | F5:3 Ab5:3 C6:2 | G5:3 Eb5:3 C5:2 | Ab5:3 F5:3 Db5:2 | Eb5:3 Ab5:3 C6:2 | C6:3 G5:3 D5:2 | B5:3 D6:3 G5:2'
        d = 'C6:3 G5:3 Eb5:2 | F5:3 Ab5:3 C6:2 | Eb6:3 C6:3 G5:2 | D6:3 B5:3 F5:2 | Eb5:3 Ab5:3 C6:2 | Ab5:3 F5:3 C5:2 | B4:3 D5:3 G5:2 | C5:6 r:2'
        e = 'E5:3 G5:3 C6:2 | A5:3 F5:3 C6:2 | G5:3 E5:3 C5:2 | D5:3 G5:3 B5:2 | C6:3 A5:3 E5:2 | F5:3 A5:3 C6:2 | B5:3 D6:3 G5:2 | F5:3 D5:3 B4:2'
        p.add('a big round thing', 'cello', p.mel(0, a, .88, up=-12, leg=.8) + p.mel(24, d, .8, up=-12, leg=.82), -19.2, -.14, .22, 'lead', hum=4); p.add('squeezebox', 'squeeze', p.mel(8, b, .6, up=-12, leg=.84) + p.mel(24, d, .5, up=-12, leg=.84), -21, -.28, .26, 'lead', hum=4)
        p.add('strings', 'strings', p.mel(16, c, .84, leg=.88) + p.mel(24, d, .84, leg=.88) + p.pad(E, 52, 3, .34), -19.6, .18, .26, 'lead', hum=4, eq=[(2400, 2, 1)]); p.add('horns', 'horn', p.mel(8, b, .6, up=-12, leg=.86) + p.mel(16, c, .62, up=-12, leg=.92) + p.mel(32, e, .74, up=-12, leg=.95), -19.8, -.06, .4, 'lead', hum=4)
        p.add('an old voice', 'choir_ah', p.mel(32, e, .6, leg=1.0) + p.pad(C, 51, 3, .36) + p.pad(D, 51, 3, .4), -22, .1, .6, 'lead', hum=6); p.add('stitches', 'spicc', p.arp(every, [(0, 0, .82), (1, 1, .4), (2, 2, .52), (3, 3, .76), (4, 2, .4), (5, 1, .52), (6, 4, .72), (7, 2, .44)], 43, .54, .05), -23, .3, .16, hum=2)
        p.add('bass', 'bass', p.low(every, [(0, 2.2, 'r', 1), (3, 2.2, 'r', .78), (6, 1.4, 'f', .86)], 24, .88, .7), -19.6, 0, .06, hum=3); p.add('soft drums', 'taiko', p.beat(every, [(0, 27, 1, 1), (3, 33, .7, 1), (6, 36, .76, 1)], .84), -19.8, 0, .2, hum=3)
        p.add('sticks', 'frame', p.beat(every, [(1, 2, .34), (2, 2, .4), (3, 1, .7), (4, 2, .3), (5, 2, .4), (6, 1, .74), (7, 2, .46)], .5), -25.8, -.12, .16, hum=2); p.add('wool', 'shaker', p.beat(list(A) + list(B) + list(C) + list(D), [(i, 70, (.6, .26, .4, .6, .26, .4, .64, .36)[i]) for i in range(8)], .4), -29.4, -.3, .16, hum=2)
        p.add('lamps', 'glock', p.arp(E, [(0, 2, .44), (3, 3, .44), (6, 4, .5)], 72, .42, .5), -26.6, .4, .5, hum=4); p.add('breath', 'swell', [(p.at(q * 8 + 6), p.at(2), 50, .56) for q in range(5)], -28, 0, .3, hum=0)
        return p, dict(t60=1.8, wet=.85, dark=4000, press=2.2, bright=2.7, low=-2.2), -14.8
    # ===================================================================== winchqueen, winchqueen2
    U = .19; CH = 'Dm|Dm|Gm|Dm|Bb|Gm|A7sus4|A7|' 'Dm|A7|Dm|D7|Gm|Dm|E7|A7|' 'F|C|Dm|Bb|F|C|A7sus4|A7|' 'Dm|Bb|Gm|A7|Dm|Bb|A7|Dm|' 'Bb|F|Gm|Dm|Eb|Bb|A7|A7'; S1, S2, S3, S4, S5 = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
    t1 = 'A4:4 D5:2 | F5:4 E5:1 D5:1 | D5:4 G5:2 | F5:4 r:2 | F5:4 Bb5:2 | Bb5:3 A5:1 G5:2 | A5:4 D5:2 | C#5:4 r:2'
    t2 = 'D5:4 A5:2 | G5:4 E5:2 | F5:4 A5:2 | C6:4 A5:2 | Bb5:4 G5:2 | A5:4 F5:2 | G#5:4 B5:2 | A5:4 r:2'
    t3 = 'C6:4 F5:2 | E5:4 G5:2 | A5:4 D5:2 | F5:4 Bb5:2 | A5:2 C6:2 F6:2 | E6:4 C6:2 | D6:4 A5:2 | C#6:4 E6:2'
    t4 = 'D6:2 A5:2 F5:2 | D5:2 F5:2 Bb5:2 | G5:2 Bb5:2 D6:2 | C#6:4 A5:2 | F6:2 D6:2 A5:2 | Bb5:2 D6:2 F5:2 | E5:2 G5:2 C#6:2 | D6:4 r:2'
    t5 = 'D5:6 | C5:4 F5:2 | Bb4:4 D5:2 | A4:6 | G4:4 Bb4:2 | F4:4 Bb4:2 | E4:4 A4:2 | C#5:4 r:2'
    def base(p, hard):
        p.add('two pulls', 'cittern', [(p.at(q * 4) + k * 2 * U, .7, num('D3'), .9) for q in range(10) for k in (0, 1)], -21.6, -.2, .4, hum=0); p.add('bass', 'bass', p.low(every, [(0, 3.4, 'r', 1), (4, 1.6, 'f', .66)], 26, .86, .84), -19.8, 0, .08, hum=3)
        p.add('the dance', 'spicc', p.arp(every, [(0, 0, .8), (2, 2, .6), (3, 3, .34), (4, 3, .62), (5, 2, .34)] if not hard else [(0, 0, .86), (1, 2, .44), (2, 3, .66), (3, 2, .44), (4, 4, .7), (5, 3, .46)], 50, .52 + .06 * hard, .05), -23.4 + .8 * hard, .28, .22, hum=2)
        p.add('drums', 'taiko', p.beat(every, [(0, 26, 1, 1), (4, 35, .5, 1)] + ([(2, 33, .5, 1), (5, 38, .5, 1)] if hard else []), .84 + .1 * hard), -20.2 + .6 * hard, 0, .28, hum=3); p.add('sticks', 'frame', p.beat(every, [(2, 1, .6), (4, 1, .56), (5, 2, .3)] + ([(1, 2, .4), (3, 2, .44)] if hard else []), .48 + .06 * hard), -25.8, -.14, .2, hum=2)
        p.add('chain', 'chain', p.beat(range(0, 40, 2), [(0, 50, .6, 2)], .4), -29.6, .4, .36, hum=3); p.add('earrings', 'glock', p.arp(list(S2) + list(S4), [(2, 3, .44), (4, 4, .5)], 74, .4, .4), -26.8, .4, .5, hum=4); p.add('steam', 'swell', [(p.at(q * 8 + 6), p.at(2), 50, .58) for q in range(5)], -27.6, 0, .34, hum=0)
    def winchqueen():
        p = Piece('winchqueen', 'D', 'harm', U, 6, CH, (2, 2, 2)); base(p, 0)
        p.add('the lady', 'cello', p.mel(0, t1, .84, up=-12, leg=.96) + p.mel(24, t4, .7, up=-12, leg=.92), -19.2, -.16, .34, 'lead', hum=5); p.add('her voice', 'choir_oo', p.mel(0, t1, .42, leg=1.0) + p.mel(32, t5, .66, leg=1.0) + p.pad(S3, 53, 3, .34), -22.4, .06, .7, 'lead', hum=6)
        p.add('strings', 'strings', p.mel(8, t2, .82, leg=.94) + p.mel(16, t3, .82, leg=.94) + p.mel(24, t4, .86, leg=.92) + p.pad(S5, 53, 3, .26), -19.6, .2, .32, 'lead', hum=5, eq=[(2600, 2, 1)]); p.add('horns', 'horn', p.mel(16, t3, .62, up=-12, leg=.94) + p.mel(24, t4, .6, up=-12, leg=.92), -20.6, -.06, .42, 'lead', hum=5)
        p.add('piano, alone', 'piano', p.mel(32, t5, .56, up=12, leg=.96) + p.arp(S1, [(2, 2, .34), (4, 3, .3)], 62, .36, .4), -22, .3, .46, 'counter', hum=6); p.add('reed', 'reed', p.mel(8, t2, .5, leg=.92), -21.8, -.3, .32, 'lead', hum=5)
        return p, dict(t60=2.7, wet=1.0, dark=4400, press=2.1, bright=2.9, low=-2.0), -14.8
    def winchqueen2():
        p = Piece('winchqueen2', 'D', 'harm', U, 6, CH, (2, 2, 2)); base(p, 1)
        p.add('strings', 'strings', p.mel(0, t1, .92, leg=.94) + p.mel(8, t2, .92, leg=.94) + p.mel(16, t3, .92, leg=.94) + p.mel(24, t4, .98, leg=.92) + p.mel(32, t5, .9, up=12, leg=.95), -18.6, .2, .3, 'lead', hum=4, eq=[(2600, 2, 1)]); p.add('horns', 'horn', p.mel(0, t1, .7, up=-12, leg=.94) + p.mel(8, t2, .72, up=-12, leg=.94) + p.mel(16, t3, .76, up=-12, leg=.94) + p.mel(24, t4, .8, up=-12, leg=.92) + p.mel(32, t5, .84, leg=.95), -19.4, -.1, .42, 'lead', hum=4)
        p.add('whistle', 'whistle', p.mel(16, t3, .5, leg=.94) + p.mel(24, t4, .52, leg=.92), -21.8, .4, .36, 'lead', hum=5); p.add('low strings', 'cello', p.mel(24, t4, .7, up=-12, leg=.92) + p.mel(32, t5, .8, up=-12, leg=.95) + p.pad(S1, 41, 2, .4) + p.pad(S2, 41, 2, .42) + p.pad(S3, 41, 2, .44), -21, -.26, .3, 'counter', hum=4)
        p.add('voices', 'choir_ah', p.pad(S1, 53, 3, .4) + p.pad(S2, 53, 3, .44) + p.pad(S3, 53, 3, .5) + p.pad(S4, 53, 3, .56) + p.pad(S5, 53, 3, .56), -23.4, 0, .58, hum=5); p.add('iron', 'anvil', p.beat(every, [(0, 62, .7, 1)], .44), -27.6, -.4, .36, hum=3)
        return p, dict(t60=2.6, wet=1.0, dark=4600, press=2.3, bright=3.0, low=-2.1), -14.4
    return dict(drumhall=drumhall, readaloud=readaloud, signatures=signatures, hushed=hushed, winchqueen=winchqueen, winchqueen2=winchqueen2)
