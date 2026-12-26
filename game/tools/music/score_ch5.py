"""Music of chapter 5, our own melodies. Same words as score.py (it imports this file at its end).
cliffs = "Gliders Over the Old Road": D mixolydian, four beats, a whistle, a harp and high strings. Wide and windy, a road along the edge of the isle.
keech, keech2 = "Captain Keech", first and second part: the same speed and the same bar, so the player can change over on any bar line.
   Part 1: D minor. A call for flyers on horns, low strings that gallop, drums. Part 2: the same tune in D major: the town holds the rope. In its middle the seven lamps of 5-8 light up one after the other: D F# A D F# A D."""
from synth import num
def build(Piece, scale_v):
    # ===================================================================== cliffs
    def cliffs():
        p = Piece('cliffs', 'D', 'mixo', .284, 8, 'D|Am7|C|G/B|D|Em7|C|A7sus4|' 'Bm|G|D/F#|A|Bm|Em7|G|A|' 'G|D/F#|Em7|D|G|A|C|A7sus4|' 'D|Am7|C|G/B|Em7|G|A7sus4|D', (4, 4)); A, B, C, D = [range(i * 8, i * 8 + 8) for i in range(4)]
        a = 'D5:3 A4:1 D5:2 E5:2 | E5:3 C5:1 A4:4 | G4:2 C5:2 E5:3 D5:1 | D5:6 B4:2 | A4:2 D5:2 F#5:4 | G5:3 F#5:1 E5:4 | E5:2 D5:1 C5:3 G4:2 | A4:4 D5:4'
        b = 'F#5:3 D5:1 B4:4 | B4:2 D5:2 G5:4 | F#5:3 E5:1 D5:2 A4:2 | E5:6 r:2 | F#5:3 A5:1 B5:4 | G5:3 F#5:1 E5:4 | D5:2 E5:2 G5:2 B5:2 | A5:6 r:2'
        c = 'B5:4 G5:4 | A5:4 F#5:4 | G5:3 F#5:1 E5:4 | D5:6 F#5:2 | G5:2 A5:2 B5:4 | C#6:4 A5:4 | G5:4 E5:4 | E5:4 D5:4'
        d = 'D5:3 A4:1 D5:2 E5:2 | E5:3 C5:1 A4:4 | G4:2 C5:2 E5:3 D5:1 | D5:6 B4:2 | G4:2 B4:2 E5:4 | D5:3 B4:1 G4:4 | A4:2 D5:2 E5:4 | D5:7 r:1'
        p.add('whistle', 'whistle', p.mel(0, a, .66) + p.mel(24, d, .6), -19.5, -.1, .5, 'lead', hum=8)
        p.add('fiddles', 'strings', p.mel(8, b, .7, leg=1.0) + p.mel(16, c, .62, up=-12, leg=1.01), -20, .16, .4, 'lead', hum=6)
        p.add('horns', 'horn', p.mel(16, c, .62, up=-12, leg=1.0) + p.mel(12, 'r:8 | r:4 B3:2 E4:2 | D4:4 G4:4 | E4:6 r:2', .4, leg=1.0), -21, -.14, .4, 'lead', hum=6)
        p.add('cello', 'cello', p.mel(8, 'B3:8 | G3:4 B3:4 | A3:8 | A3:4 C#4:4 | D4:8 | B3:8 | G3:4 D4:4 | C#4:8', .5, leg=1.02) + p.mel(24, 'F#3:8 | E3:8 | E3:4 G3:4 | G3:8 | G3:4 B3:4 | B3:8 | A3:4 G3:4 | F#3:8', .45, leg=1.02), -22, -.22, .4, 'counter', hum=7)
        p.add('harp', 'harp', p.arp(list(A) + list(D), [(0, 0, .8), (1, 2, .5), (2, 3, .55), (3, 4, .5), (4, 1, .7), (5, 3, .5), (6, 4, .55), (7, 2, .45)], 48, .6, 1.4) + p.arp(C, [(0, 0, .8), (2, 2, .5), (3, 3, .5), (4, 4, .6), (6, 3, .5)], 50, .55, 1.8), -22.5, -.4, .38, hum=7)
        p.add('lute', 'lute', p.arp(list(B) + list(C), [(0, 0, .8), (1.5, 2, .45), (2, 3, .55), (3, 1, .45), (4, 0, .7), (5.5, 2, .45), (6, 3, .55), (7, 4, .45)], 50, .58, .7), -24.5, .44, .25, hum=6)
        p.add('bass', 'bass', p.low(A, [(0, 5.5, 'r', .9), (6, 1.6, 'f', .5)], 33, .6) + p.low(list(B) + list(C), [(0, 2.7, 'r', 1), (3, .8, 'r', .45), (4, 2.6, 'f', .7), (7, .8, 'r', .4)], 33, .66) + p.low(D, [(0, 3.6, 'r', .9), (4, 3.4, 'f', .55)], 33, .58), -21.5, 0, .08, hum=4)
        p.add('wings', 'spicc', p.arp(B, [(0, 0, .7), (1, 2, .35), (2, 1, .45), (3, 2, .35), (4, 0, .6), (5, 2, .35), (6, 1, .45), (7, 3, .4)], 57, .42, .14) + p.arp(C, [(0, 0, .8), (1, 2, .4), (2, 1, .5), (3, 2, .4), (4, 0, .7), (5, 2, .4), (6, 1, .5), (7, 3, .45)], 57, .48, .14), -28, .3, .3, hum=3)
        p.add('wide strings', 'strings', p.pad(A, 57, 3, .3) + p.pad(C, 57, 3, .46) + p.pad(D, 57, 3, .34), -27.5, .06, .55)
        p.add('frame drum', 'frame', p.beat(range(4, 8), [(0, 0, .6), (3, 2, .25), (4, 0, .4), (6, 1, .35)], .5) + p.beat(list(B) + list(C), [(0, 0, .8), (1.5, 2, .25), (3, 1, .45), (4, 0, .5), (6, 1, .5), (7, 2, .3)], .6), -27, .08, .25, hum=3)
        p.add('soft steps', 'taiko', p.beat(C, [(0, 33, .7, 1), (4, 36, .4, 1)], .6), -26, 0, .35, hum=3)
        p.add('light on the wires', 'glock', p.mel(7, 'r:4 A5:1 D6:3', .36) + p.mel(15, 'r:4 E6:1 A5:3', .36) + p.mel(19, 'r:4 A5:1 F#6:3', .36) + p.mel(23, 'r:4 D6:1 G6:3', .36) + p.mel(31, 'r:2 A5:1 D6:1 F#6:4', .38), -31, .4, .65, 'lead')
        return p, dict(t60=2.0, wet=.95, dark=5000, press=1.7, bright=3.3, low=-1.2), -16.2
    # ===================================================================== keech
    U = 60 / 154 / 2; a1 = 'Dm|Bb|C|A7|Dm|Gm|Bb|A7'; b1 = 'F|C/E|Gm|Dm|Bb|F/A|Gm7|A7'; c1 = 'Dm|C|Bb|A7'; a2 = 'D|G|A|F#m|Bm|Em7|G|A7'; b2 = 'D|A/C#|Em7|Bm|G|D/F#|Em7|A7'; c2 = 'Bm|G|D/A|A7sus4'
    A1 = 'D4:1 F4:1 A4:3 D5:3 | D5:3 C5:1 Bb4:4 | C5:3 E5:1 G5:2 E5:2 | E5:6 C#5:2 | D5:1 F5:1 A5:3 G5:1 F5:2 | G5:3 F5:1 D5:4 | F5:3 E5:1 D5:2 Bb4:2 | C#5:4 A4:4'
    B1 = 'A4:3 C5:1 F5:4 | G5:3 E5:1 C5:4 | Bb4:2 D5:2 G5:3 A5:1 | F5:6 D5:2 | D5:3 F5:1 Bb5:4 | A5:3 F5:1 C5:4 | D5:2 F5:2 G5:2 Bb5:2 | A5:4 E5:2 C#5:2'
    A2 = 'D4:1 F#4:1 A4:3 D5:3 | D5:3 C#5:1 B4:4 | C#5:3 E5:1 A5:2 E5:2 | F#5:6 C#5:2 | D5:1 F#5:1 B5:3 A5:1 F#5:2 | G5:3 F#5:1 E5:4 | G5:3 F#5:1 D5:2 B4:2 | C#5:4 E5:4'
    B2 = 'A4:3 D5:1 F#5:4 | A5:3 E5:1 C#5:4 | B4:2 E5:2 G5:3 A5:1 | F#5:6 D5:2 | D5:3 G5:1 B5:4 | A5:3 F#5:1 D5:4 | E5:2 G5:2 B5:2 D6:2 | C#6:4 A5:4'
    R = range(20); A, B, C = range(0, 8), range(8, 16), range(16, 20)
    def base(p, big):
        p.add('low strings', 'cello', p.low(R, [(0, 1.4, 'r', 1), (1.5, .5, 'r', .6), (2, .9, 'r', .7), (3, .9, 'r', .6), (4, 1.4, 'r', .95), (5.5, .5, 'r', .6), (6, .9, 'f', .75), (7, .9, 'f', .65)], 38, .74 + .08 * big, .9), -21.8, -.22, .2, 'counter', hum=3)
        p.add('bass', 'bass', p.low(R, [(0, 1.7, 'r', 1), (2, .9, 'r', .5), (3, .9, 'r', .6), (4, 1.7, 'r', .9), (6, 1.7, 'f', .75)], 28, .78, .95), -20.3, 0, .05, hum=3)
        p.add('wings', 'spicc', p.arp(R, [(i * .5, (0, 2, 1, 2, 3, 2, 1, 2, 0, 2, 1, 2, 4, 2, 3, 2)[i], 1 if i in (0, 4, 8, 12) else .42) for i in range(16)], 55, .5 + .14 * big, .1), -25 + big, .32, .2, hum=3)
        p.add('taiko', 'taiko', p.beat(R, [(0, 33, 1, 1), (3, 36, .5, 1), (4, 33, .8, 1), (6, 36, .55, 1), (7, 38, .5, 1)] if big else [(0, 33, 1, 1), (3, 36, .55, 1), (4, 33, .7, 1), (6, 38, .5, 1)], .82) + p.beat([7, 15, 19], [(5, 40, .6, 1), (6, 40, .7, 1), (6.5, 40, .7, 1), (7, 40, .85, 1), (7.5, 38, .9, 1)], .8), -20.5, 0, .27, hum=2)
        p.add('frame drum', 'frame', p.beat(R, [(1, 1, .35), (2, 1, .85), (2.5, 1, .3), (3, 1, .4), (5, 1, .35), (6, 1, .9), (6.5, 1, .35), (7, 1, .5)], .66), -25.8, .16, .18, hum=2)
        p.add('swell', 'swell', [(p.at(q * 8 + 4), p.at(4), 60, .65) for q in (7, 15, 19)], -31.5, 0, .1, hum=0)
    def keech():
        p = Piece('keech', 'D', 'harm', U, 8, a1 + '|' + b1 + '|' + c1, (4, 4)); base(p, 0)
        p.add('horns', 'horn', p.mel(0, A1, .88, up=-12, leg=.97) + p.mel(8, B1, .62, up=-12, leg=.97) + p.mel(16, 'D4:4 A3:4 | C4:4 G3:4 | Bb3:4 D4:4 | C#4:3 E4:1 A4:4', .75, leg=.98), -19, -.14, .3, 'lead', hum=4)
        p.add('fiddles', 'strings', p.mel(4, 'D5:1 F5:1 A5:3 G5:1 F5:2 | G5:3 F5:1 D5:4 | F5:3 E5:1 D5:2 Bb4:2 | C#5:4 A4:4', .5) + p.mel(8, B1, .85) + p.mel(16, 'A5:8 | G5:8 | F5:4 G5:4 | E5:4 C#5:4', .6, leg=1.02), -20, .16, .3, 'lead', eq=[(2600, 2, 1)])
        p.add('reed', 'reed', p.mel(8, B1, .5, up=-12) + p.mel(16, 'D5:1 r:1 D5:1 r:1 F5:2 E5:2 | E5:1 r:1 E5:1 r:1 G5:2 E5:2 | D5:1 r:1 D5:1 r:1 F5:2 D5:2 | C#5:4 E5:4', .55), -23, -.32, .28, 'lead')
        p.add('choir', 'choir_oo', p.pad(A, 53, 2, .4) + p.pad(C, 53, 3, .55), -26, 0, .5, hum=8)
        p.add('cittern', 'cittern', p.arp(B, [(0, 1, .8), (.05, 3, .65), (3, 2, .5), (4, 1, .7), (4.05, 3, .6), (6, 4, .55)], 50, .56, .25), -27, .46, .16, hum=3)
        p.add('anvil', 'anvil', p.beat([0, 4, 8, 12, 16], [(0, 62, .8, 1)], .6), -31, -.42, .4, hum=3)
        p.add('deep bell', 'bell', [(p.at(q * 8), 4, num('D4'), .65) for q in (0, 8, 16)], -29.5, .3, .6)
        return p, dict(t60=1.7, wet=.74, dark=4300, press=2.3, bright=3.6, low=-2.2), -14.6
    def keech2():
        p = Piece('keech2', 'D', 'major', U, 8, a2 + '|' + b2 + '|' + c2, (4, 4)); base(p, 1)
        p.add('horns', 'horn', p.mel(0, A2, .92, up=-12, leg=.97) + p.mel(8, B2, .78, up=-12, leg=.97) + p.mel(16, 'F#4:4 B3:4 | G4:4 D4:4 | F#4:4 A4:4 | G4:4 E4:4', .7, leg=.99), -18.8, -.12, .3, 'lead', hum=4)
        p.add('high strings', 'strings', p.mel(0, A2, .7) + p.mel(8, B2, .95) + p.mel(16, 'D6:8 | B5:8 | A5:8 | A5:4 G5:4', .75, leg=1.02), -19.5, .16, .3, 'lead', eq=[(2600, 2, 1)])
        p.add('whistle', 'whistle', p.mel(4, 'r:2 F#5:1 B5:1 D6:4 | B5:4 G5:4 | r:4 G5:2 B5:2 | A5:8', .5) + p.mel(8, B2, .6), -23, .32, .4, 'lead')
        p.add('choir', 'choir_ah', p.pad(A, 57, 3, .5) + p.pad(B, 59, 3, .66) + p.mel(16, 'D5:8 | D5:4 B4:4 | A4:4 D5:4 | D5:4 E5:4', .7, leg=1.0), -22.5, 0, .45, hum=8)
        p.add('cittern', 'cittern', p.arp(range(16), [(0, 1, .85), (.05, 3, .7), (3, 2, .5), (4, 1, .75), (4.05, 3, .65), (6, 4, .55), (7, 3, .45)], 50, .6, .3), -26, -.46, .16, hum=3)
        p.add('seven lamps', 'glock', p.mel(16, 'D4:1 F#4:1 A4:1 D5:1 F#5:1 A5:1 D6:2 | G4:1 B4:1 D5:1 G5:1 B5:1 D6:1 G6:2 | A4:1 D5:1 F#5:1 A5:1 D6:1 F#6:1 A6:2 | A4:1 D5:1 E5:1 G5:1 A5:1 D6:1 E6:2', .7) + p.mel(3, 'r:4 C#6:1 F#6:3', .4) + p.mel(11, 'r:4 D6:1 F#6:3', .4), -23.5, .3, .5, 'lead')
        p.add('seven lamps harp', 'harp', p.mel(16, 'D4:1 F#4:1 A4:1 D5:1 F#5:1 A5:1 D6:2 | G4:1 B4:1 D5:1 G5:1 B5:1 D6:1 G6:2 | A4:1 D5:1 F#5:1 A5:1 D6:1 F#6:1 A6:2 | A4:1 D5:1 E5:1 G5:1 A5:1 D6:1 E6:2', .8, up=-12), -24, -.34, .4)
        p.add('deep bell', 'bell', [(p.at(q * 8), 4, num('D4') if q else num('D4'), .7) for q in (0, 8, 16)], -28.5, .3, .6)
        return p, dict(t60=1.6, wet=.74, dark=4900, press=2.4, bright=3.8, low=-2.4), -14.2
    return dict(cliffs=cliffs, keech=keech, keech2=keech2)
