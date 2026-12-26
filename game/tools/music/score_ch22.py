"""Music of chapter 22 (World 5, "The Old Helm"), our own melodies. Same words as score.py (it imports this file at its end).
One small tune runs through all six pieces: "Left hand, right hand, warm the wood" (A D C A B G A in D dorian). The First Mate hums it, so that he does not fall asleep.
oldhelm = "The Door That Listens": D dorian in two threes. The tune, hummed low and alone, then harp and drops of water in a green stone room. For the stair, the chart room and the drawers.
threedegrees = "Three Degrees to Port": A dorian in 3 + 3 + 2. Wheels that turn wheels. For the school of steering, the long gear and the old bridge.
keptwarm = "Keep Her Warm": F major, a waltz for a party of forty that never began. The same tune in major, slowly, with a clock that has no hands.
wrongway = "Out of Order": G minor, a bassoon that always turns off at the wrong corner. For Old Contrary and the First Passenger.
captainsminute, captainsminute2 = "In a Minute": D dorian in two heavy threes. The hummed tune, now as big as the wheel. In the fifth part he asks for it: please keep it warm.
Both pieces have the same bars and the same speed: the player can change over on any bar line."""
from synth import num
TUNE = 'A4:2 D5:1 C5:2 A4:1 | B4:2 G4:1 A4:3 | A4:2 D5:1 E5:2 C5:1 | B4:2 C5:1 D5:3 | F5:2 E5:1 D5:2 C5:1 | B4:2 G4:1 A4:3 | A4:2 G4:1 E4:2 G4:1 | A4:2 C5:1 D5:3'
def build(Piece, scale_v):
    # ===================================================================== oldhelm
    def oldhelm():
        p = Piece('oldhelm', 'D', 'dorian', .205, 6, 'Dm F|G Dm|Dm Am|G|F G|G Am|Am|Dm|' 'Bb|F|C|Dm|Bb|Gm|A7sus4|A7|' 'Dm F|G Dm|Dm Am|G|F G|G Am|Am|Dm|' 'F|C|G|Dm|Bb|F|Gm|A7|' 'Dm|G|Dm|G|Bb|C|Am|A7sus4', (3, 3)); A, B, C, D, E = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        b = 'D5:3 F5:3 | A5:2 G5:1 F5:3 | E5:3 G5:3 | F5:2 E5:1 D5:3 | D5:3 Bb5:3 | Bb5:2 A5:1 G5:3 | A5:3 G5:3 | E5:3 C#5:3'
        d = 'C6:3 A5:3 | G5:2 E5:1 C5:3 | B4:2 D5:1 G5:3 | F5:2 E5:1 D5:3 | D5:2 F5:1 Bb5:3 | A5:2 G5:1 F5:3 | G5:2 Bb5:1 D6:3 | C#6:3 A5:3'
        e = 'A5:3 F5:3 | G5:3 D5:3 | F5:3 A5:3 | B5:3 G5:3 | Bb5:3 F5:3 | E5:3 G5:3 | A5:3 E5:3 | D5:3 E5:3'
        p.add('somebody hums', 'choir_oo', p.mel(0, TUNE, .74, up=-12, leg=.98) + p.mel(16, TUNE, .56, up=-12, leg=.98) + p.pad(E, 52, 3, .3), -19.6, -.06, .62, 'lead', hum=7); p.add('low strings', 'cello', p.mel(0, TUNE, .3, up=-12, leg=.98) + p.pad(B, 43, 2, .36) + p.pad(C, 43, 2, .36) + p.mel(24, d, .5, up=-12, leg=.96) + p.pad(E, 43, 2, .36), -22, -.2, .36, hum=6)
        p.add('strings', 'strings', p.mel(8, b, .6, leg=.97) + p.mel(24, d, .72, leg=.96) + p.mel(32, e, .46, leg=.98), -20.6, .18, .42, 'lead', hum=7, eq=[(2600, 2, 1)]); p.add('whistle', 'whistle', p.mel(16, TUNE, .58, up=0, leg=.95) + p.mel(24, d, .36, leg=.95), -20.8, .14, .5, 'lead', hum=7)
        p.add('harp', 'harp', p.arp(list(A) + list(B) + list(C) + list(D) + list(E), [(0, 0, .56), (1, 2, .36), (2, 3, .42), (3, 1, .5), (4, 3, .38), (5, 4, .4)], 50, .5, 1.5), -22.4, .32, .48, hum=7); p.add('plucked', 'lute', p.arp(list(C) + list(D), [(0, 0, .6), (3, 2, .5), (5, 1, .34)], 47, .46, .9), -24, -.34, .32, hum=7)
        p.add('bass', 'bass', p.low(list(B) + list(C) + list(D) + list(E), [(0, 2.8, 'r', .9), (3, 2.4, 'f', .6)], 28, .66, .94), -21.6, 0, .12, hum=4); p.add('drops of water', 'glock', p.arp(range(0, 40, 2), [(1, 4, .5), (4, 2, .36)], 74, .38, .9), -27, .42, .66, hum=9)
        p.add('moss', 'shaker', p.beat(list(C) + list(D), [(0, 74, .4), (2, 78, .2), (3, 76, .34), (5, 78, .24)], .3), -31, .24, .3, hum=5); p.add('drum far away', 'frame', p.beat(list(C) + list(D), [(0, 1, .5), (3, 1, .34), (5, 2, .24)], .38), -27.6, -.14, .4, hum=4); p.add('air', 'swell', [(p.at(q * 8 + 6), p.at(2), 54, .5) for q in range(5)], -28.4, .1, .5, hum=0)
        return p, dict(t60=3.2, wet=1.12, dark=4000, press=1.7, bright=2.5, low=-1.6), -16.4
    # ===================================================================== threedegrees
    def threedegrees():
        p = Piece('threedegrees', 'A', 'dorian', .137, 8, 'Am|Am|D|D|Am|C|D|E7sus4|' 'F|C|G|D|F|C|E7sus4|E7|' 'Am|G|D|Am|Am|G|F|E7|' 'Am|D|G|C|F|D|E7|Am|' 'C|G|D|Am|C|G|E7sus4|E7', (3, 3, 2)); A, B, C, D, E = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        a = 'A4:3 C5:3 E5:2 | E5:3 C5:3 A4:2 | A4:3 D5:3 F#5:2 | F#5:3 D5:3 A4:2 | A5:3 E5:3 C5:2 | G5:3 E5:3 C5:2 | F#5:3 A5:3 D5:2 | E5:5 r:3'
        b = 'A5:3 C6:3 F5:2 | G5:3 E5:3 C5:2 | B5:3 D6:3 G5:2 | A5:3 F#5:3 D5:2 | C6:3 A5:3 F5:2 | E5:3 G5:3 C6:2 | B5:3 A5:3 E5:2 | G#5:5 r:3'
        c = 'E5:3 A5:3 C6:2 | B5:3 G5:3 D5:2 | F#5:3 A5:3 D6:2 | C6:3 A5:3 E5:2 | E5:3 A5:3 E6:2 | D6:3 B5:3 G5:2 | C6:3 A5:3 F5:2 | E5:3 G#5:3 B5:2'
        d = 'E6:3 C6:3 A5:2 | F#5:3 A5:3 D6:2 | B5:3 D6:3 G5:2 | E5:3 G5:3 C6:2 | A5:3 C6:3 F6:2 | D6:3 A5:3 F#5:2 | G#5:3 B5:3 E6:2 | A5:6 r:2'
        e = 'G5:3 E5:3 C6:2 | B5:3 G5:3 D6:2 | A5:3 F#5:3 D6:2 | C6:3 E6:3 A5:2 | G5:3 C6:3 E6:2 | D6:3 B5:3 G5:2 | A5:3 B5:3 E5:2 | G#5:3 E5:3 B5:2'
        p.add('reed', 'reed', p.mel(0, a, .66, up=-12, leg=.86) + p.mel(8, b, .5, up=-12, leg=.88) + p.mel(24, d, .5, up=-12, leg=.88), -20.4, -.2, .28, 'lead', hum=5); p.add('whistle', 'whistle', p.mel(8, b, .56, leg=.9) + p.mel(32, e, .54, leg=.92), -21.2, .3, .38, 'lead', hum=5)
        p.add('strings', 'strings', p.mel(16, c, .8, leg=.92) + p.mel(24, d, .86, leg=.92) + p.pad(B, 52, 3, .28) + p.mel(32, e, .6, leg=.94), -19.2, .18, .3, 'lead', hum=4, eq=[(2600, 2, 1)]); p.add('horns', 'horn', p.mel(16, c, .56, up=-12, leg=.92) + p.mel(24, d, .5, up=-12, leg=.92) + p.mel(32, e, .72, up=-12, leg=.95), -20, -.06, .4, 'lead', hum=5)
        p.add('small wheels', 'spicc', p.arp(every, [(0, 0, .82), (1, 2, .38), (2, 3, .48), (3, 1, .74), (4, 2, .38), (5, 3, .48), (6, 4, .68), (7, 2, .42)], 45, .54, .05), -23, .3, .18, hum=2); p.add('plucked', 'cittern', p.arp(list(A) + list(C) + list(E), [(0, 0, .8), (3, 2, .7), (6, 3, .74)], 57, .5, .3), -24, -.36, .22, hum=4)
        p.add('bass', 'bass', p.low(every, [(0, 2.4, 'r', 1), (3, 2.2, 'r', .8), (6, 1.5, 'f', .86)], 26, .84, .76), -19.8, 0, .07, hum=3); p.add('the big wheel', 'taiko', p.beat(every, [(0, 27, 1, 1), (3, 33, .6, 1), (6, 35, .7, 1)], .8), -20.6, 0, .26, hum=3)
        p.add('a tooth and a tooth', 'anvil', p.beat(every, [(0, 62, .5, 1), (3, 69, .34, 1), (6, 66, .4, 1)], .36), -29.4, .36, .34, hum=2); p.add('ratchet', 'tick', p.beat(every, [(i, 80 - (i % 3), (.6, .24, .34, .56, .24, .34, .6, .3)[i]) for i in range(8)], .42), -30, -.4, .22, hum=2)
        p.add('hand drum', 'frame', p.beat(list(B) + list(C) + list(D) + list(E), [(0, 1, .6), (2, 2, .36), (3, 1, .5), (5, 2, .36), (6, 1, .56), (7, 2, .34)], .46), -26, -.12, .2, hum=2); p.add('voices', 'choir_ah', p.pad(D, 52, 3, .4) + p.pad(E, 52, 3, .52), -24, 0, .54, hum=5); p.add('it leans', 'swell', [(p.at(q * 8 + 6), p.at(2), 50, .66) for q in range(5)], -26.8, -.1, .36, hum=0)
        return p, dict(t60=2.0, wet=.92, dark=4400, press=2.1, bright=2.9, low=-1.9), -15.0
    # ===================================================================== keptwarm
    def keptwarm():
        p = Piece('keptwarm', 'F', 'major', .205, 6, 'F|C|Bb|F|F|C|Bb|F|' 'Dm|Am|Bb|F|Gm|F|C7sus4|C7|' 'Bb|C|Am|Dm|Gm|C7|F|F7|' 'F|C|Bb|F|F|C|Bb|F|' 'Db|Ab|Bb|F|Db|Ab|C7sus4|C7', (2, 2, 2)); A, B, C, D, E = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        a = 'C5:4 F5:2 | E5:4 C5:2 | D5:4 Bb4:2 | C5:6 | C5:4 F5:2 | G5:4 E5:2 | D5:3 E5:1 F5:2 | F5:6'
        b = 'A5:4 F5:2 | E5:4 C5:2 | D5:2 F5:2 Bb5:2 | A5:6 | Bb5:4 G5:2 | A5:4 F5:2 | G5:2 F5:2 C5:2 | E5:6'
        c = 'D6:4 Bb5:2 | C6:4 G5:2 | A5:4 E5:2 | F5:4 A5:2 | Bb5:4 D6:2 | C6:4 Bb5:2 | A5:6 | A5:4 Eb5:2'
        e = 'F5:4 Ab5:2 | Eb5:4 C5:2 | D5:4 F5:2 | C5:6 | Db5:4 F5:2 | Ab5:4 Eb5:2 | G5:4 F5:2 | E5:6'
        p.add('piano', 'piano', p.mel(0, a, .62, leg=.95) + p.arp(list(A), [(2, 2, .3), (4, 3, .3)], 53, .4, .6) + p.arp(list(C) + list(D), [(2, 2, .3), (4, 3, .32)], 57, .38, .5), -19.6, -.14, .4, 'lead', hum=7); p.add('squeezebox', 'squeeze', p.mel(8, b, .56, leg=.93) + p.mel(24, a, .4, leg=.94), -21.4, .28, .34, 'lead', hum=7)
        p.add('strings', 'strings', p.mel(16, c, .68, leg=.96) + p.mel(24, a, .72, up=12, leg=.96) + p.pad(B, 55, 3, .24) + p.pad(E, 55, 3, .32), -20, .18, .4, 'lead', hum=6, eq=[(2600, 2, 1)]); p.add('somebody hums', 'choir_oo', p.mel(24, a, .5, leg=.98) + p.mel(32, e, .54, leg=.98), -21.6, .02, .66, 'lead', hum=7)
        p.add('low strings', 'cello', p.mel(16, c, .44, up=-12, leg=.96) + p.pad(B, 43, 2, .36) + p.pad(D, 43, 2, .44) + p.pad(E, 43, 2, .4), -22.4, -.22, .36, hum=6); p.add('harp', 'harp', p.arp(list(B) + list(C) + list(D) + list(E), [(0, 1, .46), (1, 2, .34), (2, 3, .42), (3, 4, .4), (4, 3, .4), (5, 2, .34)], 57, .42, 1.2), -23.8, .36, .46, hum=7)
        p.add('bass', 'bass', p.low(every, [(0, 1.9, 'r', 1), (4, 1.4, 'f', .5)], 28, .66, .9), -21.2, 0, .12, hum=4); p.add('a clock without hands', 'tick', p.beat(every, [(0, 80, .6), (2, 75, .3), (4, 75, .34)], .4), -30.4, .4, .3, hum=2)
        p.add('hand drum', 'frame', p.beat(list(C) + list(D), [(0, 1, .5), (2, 2, .3), (4, 2, .34)], .4), -27.4, -.14, .26, hum=4); p.add('forty glasses', 'glock', p.arp(range(3, 40, 4), [(0, 2, .5), (2, 3, .44), (4, 4, .5)], 77, .4, 1.0), -26.6, .42, .6, hum=7); p.add('rain', 'swell', [(p.at(q * 8 + 6), p.at(2), 60, .5) for q in range(5)], -28.6, .1, .46, hum=0)
        return p, dict(t60=2.9, wet=1.06, dark=4300, press=1.7, bright=2.7, low=-1.6), -16.2
    # ===================================================================== wrongway
    def wrongway():
        p = Piece('wrongway', 'G', 'harm', .145, 8, 'Gm|Gm|D7|Gm|Cm|Gm|A7|D7|' 'Eb|Bb|F|Gm|Eb|Cm|A7|D7|' 'Gm|Cm|F|Bb|Eb|Cm|D7sus4|D7|' 'Gm|D7|Gm|G7|Cm|Gm|D7|Gm|' 'B|Gm|A|Gm|B|F#|A7|D7', (4, 4)); A, B, C, D, E = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        a = 'G4:2 D5:2 Bb4:2 G4:2 | D5:3 C5:1 Bb4:4 | F#4:2 A4:2 C5:2 A4:2 | Bb4:2 G4:2 D5:4 | Eb5:2 C5:2 G5:2 Eb5:2 | D5:2 Bb4:2 G4:4 | A4:2 C#5:2 E5:2 G5:2 | F#5:4 r:4'
        b = 'G5:3 Bb5:1 Eb5:4 | F5:3 D5:1 Bb4:4 | A5:2 F5:2 C6:4 | Bb5:2 G5:2 D5:4 | Eb5:2 G5:2 Bb5:2 G5:2 | C6:2 G5:2 Eb5:4 | E5:2 G5:2 C#6:4 | D6:2 A5:2 F#5:4'
        c = 'D6:4 Bb5:2 G5:2 | Eb6:4 C6:2 G5:2 | C6:4 A5:2 F5:2 | D6:4 Bb5:4 | G5:4 Bb5:2 Eb6:2 | C6:4 G5:2 Eb5:2 | G5:4 A5:4 | F#5:4 A5:2 C6:2'
        d = 'G5:2 D6:2 Bb5:2 G5:2 | F#5:2 A5:2 C6:4 | Bb5:2 D6:2 G6:4 | F6:2 D6:2 B5:4 | Eb6:2 C6:2 G5:4 | D6:2 Bb5:2 G5:4 | A5:2 C6:2 F#5:4 | G5:6 r:2'
        e = 'D#5:4 F#5:4 | D5:4 G5:4 | C#5:4 E5:4 | D5:4 Bb5:4 | B5:4 F#5:4 | A#5:4 C#6:4 | C#6:4 G5:4 | F#5:4 C6:4'
        p.add('bassoon', 'reed', p.mel(0, a, .8, up=-12, leg=.62) + p.mel(8, b, .56, up=-12, leg=.7) + p.mel(24, d, .6, up=-12, leg=.7) + p.mel(32, e, .7, up=-12, leg=.8), -19, -.18, .26, 'lead', hum=4); p.add('whistle', 'whistle', p.mel(8, b, .56, leg=.86) + p.mel(32, e, .5, leg=.94), -21, .32, .36, 'lead', hum=5)
        p.add('strings', 'strings', p.mel(16, c, .82, leg=.92) + p.mel(24, d, .84, leg=.88) + p.pad(E, 52, 3, .4), -19.2, .18, .28, 'lead', hum=4, eq=[(2600, 2, 1)]); p.add('horns', 'horn', p.mel(16, c, .54, up=-12, leg=.92) + p.pad(D, 48, 2, .4) + p.mel(32, e, .5, up=-12, leg=.95), -20.6, -.06, .4, 'lead', hum=5)
        p.add('six thin legs', 'spicc', p.arp(every, [(1, 2, .5), (2, 3, .62), (3, 2, .4), (5, 2, .5), (6, 3, .66), (7, 4, .44)], 55, .52, .04), -23, .3, .18, hum=2); p.add('plucked', 'cittern', p.arp(list(A) + list(B) + list(D), [(0, 0, .8), (2, 2, .5), (4, 1, .7), (6, 3, .54)], 50, .5, .16), -23.6, -.34, .2, hum=3)
        p.add('bass', 'bass', p.low(every, [(0, .9, 'r', 1), (2, .7, 'r', .4), (4, .9, 'f', .84), (6, .7, 'r', .5), (7, .6, 'f', .4)], 28, .84, .7), -19.8, 0, .07, hum=3); p.add('drums', 'taiko', p.beat(list(C) + list(D) + list(E), [(0, 28, .9, 1), (4, 34, .7, 1), (7, 37, .4, 1)], .78), -21, 0, .24, hum=3)
        p.add('tick', 'tick', p.beat(every, [(0, 83, .6), (2, 78, .4), (4, 81, .56), (6, 78, .4)], .44), -29.4, .4, .2, hum=1); p.add('spoons', 'spoons', p.beat(every, [(1, 1, .4), (2, 0, .6), (4, 1, .56), (5, 1, .34), (6, 0, .6)], .44), -27.6, -.4, .18, hum=2)
        p.add('sticks', 'frame', p.beat(list(B) + list(C) + list(D) + list(E), [(0, 1, .6), (3, 2, .4), (4, 1, .6), (6, 2, .4)], .46), -26.2, -.12, .18, hum=2); p.add('a needle', 'glock', p.arp(range(1, 40, 2), [(5, 4, .5), (6, 3, .4), (7, 4, .46)], 76, .4, .5), -26.4, .42, .5, hum=4); p.add('the wrong corner', 'swell', [(p.at(q * 8 + 7), p.at(1), 52, .7) for q in range(5)], -26.8, 0, .36, hum=0)
        return p, dict(t60=1.8, wet=.86, dark=4600, press=2.1, bright=2.9, low=-1.9), -15.0
    # ===================================================================== captainsminute, captainsminute2
    U = .172; CH = 'Dm F|G Dm|Dm Am|G|F G|G Am|A7|Dm|' 'Bb|C|Dm|Dm|Bb|Gm|A7sus4|A7|' 'Dm|C|Bb|F|Gm|Dm|E7|A7|' 'Dm F|G Dm|Dm Am|G|F G|G Am|A7|Dm|' 'F|C|G|Dm|F|C|A7sus4|A7|' 'Bb|F|Gm|Dm|Bb|F|A7sus4|A7'; S1, S2, S3, S4, S5, S6 = [range(i * 8, i * 8 + 8) for i in range(6)]; every = range(48); loud = [b for b in every if b not in S5]
    t1 = TUNE.rsplit('|', 1)[0] + '| A4:2 C#5:1 D5:3'
    t2 = 'D5:2 F5:1 Bb5:3 | G5:2 E5:1 C6:3 | A5:2 F5:1 D6:3 | D6:2 A5:1 F5:3 | F5:2 D5:1 Bb5:3 | G5:2 Bb5:1 D6:3 | A5:3 G5:3 | E5:2 G5:1 C#6:3'
    t3 = 'D6:3 A5:2 F5:1 | E6:3 C6:2 G5:1 | D6:3 Bb5:2 F5:1 | C6:3 A5:3 | Bb5:2 D6:1 G5:3 | A5:2 D6:1 F5:3 | G#5:2 B5:1 E6:3 | C#6:2 A5:1 E5:3'
    t5 = 'A5:3 C6:3 | G5:3 E5:3 | B5:3 G5:3 | A5:3 F5:3 | C6:3 A5:3 | E6:3 C6:3 | D6:3 A5:3 | C#6:3 E6:3'
    t6 = 'F5:2 Bb5:1 D6:3 | C6:2 A5:1 F5:3 | G5:2 Bb5:1 D6:3 | F6:2 D6:1 A5:3 | Bb5:2 D6:1 F6:3 | A5:2 C6:1 F6:3 | E6:3 D6:3 | C#6:2 E6:1 A5:3'
    def base(p, hard):
        p.add('spokes', 'spoons', p.beat(loud, [(0, 1, .7), (2, 0, .44), (3, 1, .6), (5, 0, .5)], .5), -26.6, -.34, .24, hum=2); p.add('bass', 'bass', p.low(every, [(0, 2.6, 'r', 1), (3, 1.7, 'f', .84), (5, .9, 'r', .6)], 26, .88, .86), -19.4, 0, .08, hum=3)
        p.add('the wheel turns', 'spicc', p.arp(loud, [(0, 0, .82), (2, 2, .52), (3, 1, .72), (5, 3, .54)] if not hard else [(0, 0, .86), (1, 2, .46), (2, 3, .6), (3, 1, .78), (4, 2, .46), (5, 4, .62)], 50, .54 + .05 * hard, .05), -23 + .8 * hard, .3, .22, hum=2)
        p.add('drums', 'taiko', p.beat(loud, [(0, 24, 1, 1), (3, 31, .74, 1)] + ([(2, 35, .5, 1), (5, 34, .62, 1)] if hard else [(5, 35, .4, 1)]), .88 + .07 * hard), -19.8 + .6 * hard, 0, .3, hum=3); p.add('sticks', 'frame', p.beat(every, [(0, 1, .5), (2, 2, .4), (3, 1, .5), (5, 2, .44)] + ([(1, 2, .36), (4, 2, .4)] if hard else []), .46 + .07 * hard), -25.8, -.14, .2, hum=2)
        p.add('storm', 'swell', [(p.at(q * 8 + 6), p.at(2), 48, .7) for q in range(6)], -26.4, 0, .4, hum=0); p.add('the watch bell', 'bell', [(p.at(q) + o, 3.0, num('A4'), .6) for q in (32, 36) for o in (0, .3)], -25.4, -.2, .6, hum=0)
        p.add('harp', 'harp', p.arp(S5, [(0, 0, .56), (1, 2, .4), (2, 3, .48), (3, 1, .5), (4, 3, .42), (5, 4, .46)], 52, .48, 1.2), -22.6, .34, .46, hum=6); p.add('brass', 'anvil', p.beat(loud, [(0, 60, .6, 1), (3, 67, .3, 1)], .34), -29.6, .4, .36, hum=3)
    def captainsminute():
        p = Piece('captainsminute', 'D', 'dorian', U, 6, CH, (3, 3)); base(p, 0)
        p.add('he hums', 'horn', p.mel(0, t1, .84, up=-12, leg=.94) + p.mel(16, t3, .54, up=-12, leg=.94) + p.mel(24, t1, .84, leg=.94) + p.mel(40, t6, .6, up=-12, leg=.94), -18.8, -.12, .44, 'lead', hum=6); p.add('low strings', 'cello', p.mel(0, t1, .6, up=-12, leg=.94) + p.mel(8, t2, .74, up=-12, leg=.94) + p.pad(S3, 40, 2, .46) + p.pad(S4, 40, 2, .48) + p.pad(S5, 43, 2, .36) + p.pad(S6, 40, 2, .46), -20.2, -.2, .32, 'lead', hum=5)
        p.add('strings', 'strings', p.pad(S1, 52, 3, .26) + p.mel(8, t2, .72, leg=.94) + p.mel(16, t3, .84, leg=.94) + p.pad(S4, 57, 3, .44) + p.mel(32, t5, .5, leg=.97) + p.mel(40, t6, .82, leg=.94), -19.4, .2, .32, 'lead', hum=5, eq=[(2600, 2, 1)]); p.add('reed', 'reed', p.mel(8, t2, .44, up=-12, leg=.93), -21.8, .3, .32, 'lead', hum=5)
        p.add('please', 'whistle', p.mel(32, t5, .52, leg=.96), -21.2, .12, .5, 'lead', hum=7); p.add('voices', 'choir_oo', p.mel(0, t1, .3, up=-12, leg=.97) + p.pad(S3, 52, 3, .36) + p.pad(S4, 52, 3, .44) + p.pad(S5, 52, 3, .46) + p.pad(S6, 52, 3, .4), -23.4, 0, .64, hum=6)
        return p, dict(t60=2.7, wet=1.0, dark=4200, press=2.1, bright=2.8, low=-2.0), -14.8
    def captainsminute2():
        p = Piece('captainsminute2', 'D', 'dorian', U, 6, CH, (3, 3)); base(p, 1)
        p.add('strings', 'strings', p.mel(0, t1, .9, up=12, leg=.93) + p.mel(8, t2, .92, leg=.94) + p.mel(16, t3, .94, leg=.94) + p.mel(24, t1, .96, up=12, leg=.93) + p.mel(32, t5, .76, leg=.96) + p.mel(40, t6, .94, leg=.94), -18.6, .2, .3, 'lead', hum=4, eq=[(2600, 2, 1)]); p.add('he hums', 'horn', p.mel(0, t1, .84, leg=.94) + p.mel(8, t2, .7, up=-12, leg=.94) + p.mel(16, t3, .74, up=-12, leg=.94) + p.mel(24, t1, .9, leg=.93) + p.mel(32, t5, .5, up=-12, leg=.96) + p.mel(40, t6, .8, up=-12, leg=.94), -19, -.1, .42, 'lead', hum=5)
        p.add('whistle', 'whistle', p.mel(16, t3, .46, leg=.94) + p.mel(32, t5, .54, leg=.96) + p.mel(40, t6, .44, leg=.94), -21.6, .38, .4, 'lead', hum=6); p.add('low strings', 'cello', p.mel(0, t1, .62, up=-12, leg=.94) + p.mel(24, t1, .7, up=-12, leg=.94) + p.pad(S2, 40, 2, .46) + p.pad(S3, 40, 2, .48) + p.pad(S5, 43, 2, .46) + p.pad(S6, 40, 2, .5), -21, -.26, .3, 'counter', hum=4)
        p.add('voices', 'choir_ah', p.pad(S1, 52, 3, .4) + p.pad(S2, 52, 3, .44) + p.pad(S3, 52, 3, .5) + p.pad(S4, 52, 3, .56) + p.pad(S5, 52, 3, .54) + p.pad(S6, 52, 3, .6), -23.4, 0, .58, hum=5)
        return p, dict(t60=2.6, wet=1.0, dark=4500, press=2.3, bright=2.9, low=-2.1), -14.4
    return dict(oldhelm=oldhelm, threedegrees=threedegrees, keptwarm=keptwarm, wrongway=wrongway, captainsminute=captainsminute, captainsminute2=captainsminute2)
