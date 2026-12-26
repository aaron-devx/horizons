"""Music of chapter 10 (World 2, the Struck Room and the roofs of Inkstair), our own melodies. Same words as score.py (it imports this file at its end).
struck = "Bread at Nine": A minor, a slow three. The lullaby of the Crail family: the piano remembers it, a clock counts the ten steps of the Examiner.
roofs = "Nine Roofs": G minor, a run over wet tiles in the rain; whistle and strings jump from chimney to chimney.
crail, crail2 = "The Red Pen", first and second part: A minor, a fast and strict three. It is the SAME lullaby, but every line is drawn with a ruler. In the second part piano and small bells let the lullaby through again. The same bars and the same speed: the player can change over on any bar line."""
from synth import num
def build(Piece, scale_v):
    # ===================================================================== struck
    def struck():
        p = Piece('struck', 'A', 'harm', .352, 6, 'Am|G|Am|Em|F|E7|Am|Am|' 'Am|G|Am|Em|F|E7|Am|Am|' 'C|G|Dm|Am|F|C|Dm|E7|' 'Am|Dm|E7|Am', (2, 2, 2)); A, A2, B, C = range(0, 8), range(8, 16), range(16, 24), range(24, 28); every = range(28)
        a = 'A4:2 C5:2 E5:2 | D5:3 C5:1 B4:2 | C5:4 A4:2 | B4:4 G4:2 | A4:2 C5:2 F5:2 | E5:3 D5:1 B4:2 | C5:3 B4:1 A4:2 | E4:4 r:2'
        a2 = 'A4:2 C5:2 E5:2 | D5:3 C5:1 B4:2 | C5:4 A4:2 | G5:4 E5:2 | F5:2 A5:2 F5:2 | E5:3 D5:1 G#4:2 | A4:3 B4:1 C5:2 | A4:5 r:1'
        b = 'E5:3 F5:1 G5:2 | D5:4 B4:2 | F5:3 E5:1 D5:2 | C5:4 E5:2 | A5:3 G5:1 F5:2 | E5:4 G5:2 | F5:2 E5:2 D5:2 | B4:3 D5:1 G#4:2'
        c = 'A4:2 C5:2 E5:2 | F5:4 D5:2 | B4:2 G#4:2 E4:2 | A4:5 r:1'
        p.add('the piano remembers', 'piano', p.mel(0, a, .6, leg=1.0) + p.mel(8, a2, .5, leg=1.0) + p.mel(24, c, .52, leg=1.05), -19.6, -.08, .4, 'lead', hum=8)
        p.add('music box', 'glock', p.mel(0, a, .3, up=12, leg=.9) + p.mel(24, c, .28, up=12, leg=.9), -29.5, .32, .7, 'lead')
        p.add('reed', 'reed', p.mel(8, a2, .56, leg=.98), -21.2, .16, .46, 'lead', hum=7)
        p.add('strings', 'strings', p.mel(16, b, .62, leg=1.0), -20.4, .12, .42, 'lead', hum=7)
        p.add('cello', 'cello', p.mel(8, 'A2:4 E3:2 | G2:4 D3:2 | A2:4 C3:2 | E3:4 B2:2 | F3:4 C3:2 | E3:4 G#2:2 | A2:4 E3:2 | A2:6', .5, leg=1.02) + p.mel(16, 'C3:4 G3:2 | B2:4 G3:2 | D3:4 A3:2 | C3:4 A3:2 | F3:4 A3:2 | E3:4 C3:2 | D3:4 F3:2 | E3:4 B2:2', .52, leg=1.02) + p.mel(24, 'A2:6 | D3:6 | E3:6 | A2:6', .44, leg=1.02), -23, -.24, .36, 'counter', hum=6)
        p.add('lute', 'lute', p.arp(every, [(0, 0, .85), (1, 2, .42), (2, 3, .55), (3, 2, .4), (4, 4, .5), (5, 3, .38)], 45, .5, 1.0), -23.4, .36, .3, hum=4)
        p.add('bass', 'bass', p.low(A, [(0, 5.6, 'r', .8)], 31, .5) + p.low(list(A2) + list(B), [(0, 3.4, 'r', .9), (4, 1.7, 'f', .55)], 31, .56) + p.low(C, [(0, 5.4, 'r', .75)], 31, .5), -22, 0, .1, hum=5)
        p.add('she counts the steps', 'tick', p.beat(every, [(0, 86, .8), (2, 82, .5), (4, 82, .5)], .42), -30.5, -.42, .34, hum=2)
        p.add('soft drum', 'frame', p.beat(list(A2) + list(B), [(0, 0, .7), (2, 2, .3), (3, 1, .3), (4, 1, .4)], .5), -27, -.14, .28, hum=4)
        p.add('strips of paper', 'shaker', p.beat(every, [(i, 0, (.5, .2, .34, .2, .36, .22)[i]) for i in range(6)], .36), -33.5, .44, .4, hum=3)
        p.add('an empty chair', 'choir_oo', p.pad(A2, 53, 2, .3) + p.pad(B, 55, 3, .42) + p.pad(C, 53, 3, .32), -26, 0, .75, hum=10)
        return p, dict(t60=2.3, wet=1.05, dark=4200, press=1.7, bright=2.2, low=-1.7), -16.6
    # ===================================================================== roofs
    def roofs():
        p = Piece('roofs', 'G', 'harm', .218, 8, 'Gm|Gm|Eb|F|Gm|Bb|Cm|D7|' 'Gm|F|Eb|Bb|Cm|Gm|D7|Gm|' 'Eb|F|Dm|Gm|Cm|F|Bb|D7|' 'Gm|Eb|Cm|D7|Gm|F|D7|Gm', (4, 4)); A, A2, B, C = [range(i * 8, i * 8 + 8) for i in range(4)]; every = range(32)
        a = 'G4:1 Bb4:1 D5:2 G5:3 F5:1 | D5:2 Bb4:2 G4:4 | Eb5:1 D5:1 Eb5:2 G5:2 Bb5:2 | A5:3 G5:1 F5:2 C5:2 | G4:1 Bb4:1 D5:2 G5:3 A5:1 | Bb5:2 F5:2 D5:4 | Eb5:2 D5:1 C5:1 G5:4 | F#5:3 G5:1 A5:4'
        a2 = 'Bb5:2 A5:1 G5:1 D5:4 | C5:2 F5:2 A5:4 | G5:2 F5:1 Eb5:1 Bb4:4 | D5:2 F5:2 Bb5:4 | C6:2 Bb5:1 A5:1 G5:2 Eb5:2 | D5:2 G5:2 Bb5:4 | A5:2 F#5:2 D5:2 C5:2 | G4:6 r:2'
        b = 'G5:4 Eb5:4 | A5:4 F5:4 | F5:3 G5:1 A5:4 | Bb5:4 G5:4 | Eb5:2 G5:2 C6:4 | A5:3 G5:1 F5:4 | D5:2 F5:2 Bb5:4 | A5:4 F#5:4'
        c = 'G5:1 r:1 D5:1 r:1 Bb4:1 r:1 G4:2 | Eb5:1 r:1 Bb4:1 r:1 G4:1 r:1 Eb4:2 | C5:1 r:1 Eb5:1 r:1 G5:1 r:1 C6:2 | A5:2 F#5:2 D5:4 | G4:1 Bb4:1 D5:2 G5:4 | F5:1 A5:1 C6:2 A5:4 | F#5:2 A5:2 C6:2 A5:2 | Bb5:2 G5:4 r:2'
        p.add('whistle', 'whistle', p.mel(0, a, .66, leg=.9) + p.mel(24, c, .66, leg=.88), -19.8, -.12, .36, 'lead', hum=5)
        p.add('strings', 'strings', p.mel(8, a2, .74, leg=.94) + p.mel(16, b, .5, up=-12, leg=1.0), -19.6, .16, .32, 'lead', hum=5, eq=[(2600, 2, 1)])
        p.add('horns', 'horn', p.mel(16, b, .7, up=-12, leg=.97), -20, -.1, .36, 'lead', hum=5)
        p.add('concertina answers', 'squeeze', p.mel(16, 'r:4 G4:2 Bb4:2 | r:4 A4:2 C5:2 | r:4 F4:2 A4:2 | r:4 G4:2 Bb4:2 | r:4 G4:2 Eb5:2 | r:4 A4:2 C5:2 | r:4 F4:2 Bb4:2 | r:4 F#4:2 A4:2', .46, leg=.85), -24, .4, .3, 'counter', hum=4)
        p.add('cittern runs', 'cittern', p.arp(every, [(0, 0, .9), (1, 2, .45), (2, 3, .55), (3, 2, .45), (4, 1, .8), (5, 3, .45), (6, 4, .55), (7, 2, .42)], 43, .56, .4), -23.4, .36, .2, hum=3)
        p.add('short strings', 'spicc', p.arp(list(A2) + list(C), [(i, (0, 1, 2, 1, 3, 1, 2, 1)[i], 1 if i in (0, 4) else .52) for i in range(8)], 55, .54, .1) + p.arp(B, [(i / 2, (0, 2, 1, 2, 3, 2, 1, 2)[i % 8], 1 if i % 8 == 0 else .42 if i % 2 else .6) for i in range(16)], 55, .5, .1), -25, -.34, .22, hum=3)
        p.add('bass', 'bass', p.low(every, [(0, 1.7, 'r', 1), (3, .9, 'r', .5), (4, 1.7, 'f', .8), (6, 1.5, 'r', .6)], 31, .7), -20.8, 0, .07, hum=3)
        p.add('cello', 'cello', p.pad(B, 48, 2, .46) + p.pad(A2, 48, 2, .36), -24.5, -.2, .3, 'counter', hum=5)
        p.add('running drum', 'frame', p.beat(every, [(0, 0, 1), (2, 1, .5), (3, 2, .3), (4, 0, .75), (6, 1, .6), (7, 2, .35)], .6), -24, -.1, .22, hum=3)
        p.add('taiko', 'taiko', p.beat(list(B) + list(C), [(0, 31, 1, 1), (4, 33, .7, 1), (6, 36, .45, 1)], .74) + p.beat([7, 15, 31], [(4, 38, .6, 1), (6, 40, .7, 1), (7, 40, .75, 1)], .74), -22.4, 0, .26, hum=3)
        p.add('loose tiles', 'spoons', p.beat(range(1, 32, 2), [(3, 1, .6), (3.5, 0, .4), (5, 2, .6), (5.5, 1, .45), (6, 0, .5)], .55), -29, -.46, .34, hum=2)
        p.add('rain', 'shaker', p.beat(every, [(i, 0, (.6, .3, .42, .28, .55, .3, .42, .26)[i]) for i in range(8)], .42), -31.5, .46, .3, hum=2)
        p.add('clouds', 'choir_oo', p.pad(B, 56, 3, .46) + p.pad(A2, 55, 2, .32), -26.5, 0, .6, hum=9)
        return p, dict(t60=1.8, wet=.86, dark=4600, press=2.1, bright=3.0, low=-2.0), -15.4
    # ===================================================================== the Red Pen
    U = .19; CH = 'Am|G|Am|Em|F|Bb|E7|Am|' 'Am|Am|Dm|Am|F|C|E7|E7|' 'F|G|Em|Am|Dm|G|C|E7|' 'Am|Bb|Am|Bb|F|Dm|E7|E7|' 'Am|G|Am|Em|F|Bb|E7|Am'
    R = range(40); S1, S2, S3, S4, S5 = [range(i * 8, i * 8 + 8) for i in range(5)]
    t1 = 'A4:3 C5:1 E5:2 | D5:3 C5:1 B4:2 | C5:3 B4:1 A4:2 | E4:4 G4:2 | F4:3 A4:1 C5:2 | D5:3 F5:1 D5:2 | B4:2 G#4:2 E4:2 | A4:5 r:1'
    t2 = 'E5:1 A5:1 C6:2 A5:2 | E5:1 A5:1 E6:2 C6:2 | D6:3 C6:1 A5:2 | C6:4 A5:2 | A5:1 C6:1 F5:2 A5:2 | G5:1 C6:1 E5:2 G5:2 | B5:3 A5:1 G#5:2 | E5:4 B4:2'
    t3 = 'C5:4 F5:2 | B4:4 D5:2 | G5:4 E5:2 | E5:4 C5:2 | F5:3 E5:1 D5:2 | G5:3 F5:1 D5:2 | E5:4 G5:2 | G#5:4 B5:2'
    t4 = 'A4:1 r:1 E5:1 r:1 C5:1 r:1 | Bb4:1 r:1 F5:1 r:1 D5:1 r:1 | C5:1 r:1 A5:1 r:1 E5:1 r:1 | D5:1 r:1 Bb5:1 r:1 F5:1 r:1 | A5:3 G5:1 F5:2 | F5:3 E5:1 D5:2 | E5:2 G#5:2 B5:2 | D6:2 B5:2 G#5:2'
    under = 'A4:6 | G4:4 B4:2 | B4:4 G4:2 | C5:4 A4:2 | A4:4 F4:2 | B4:4 G4:2 | G4:4 E4:2 | B4:4 G#4:2'
    def base(p, big):
        p.add('low strings, one stroke a bar', 'cello', p.low(R, [(0, 1.8, 'r', 1), (2, .8, 'f', .6), (4, .8, 'f', .66)], 38, .78 + .08 * big, .86), -21.2, -.22, .2, 'counter', hum=3)
        p.add('bass', 'bass', p.low(R, [(0, 1.9, 'r', 1), (3, .9, 'r', .45), (4, 1.7, 'f', .7)], 28, .8, .95), -20.2, 0, .05, hum=3)
        p.add('the pen', 'tick', p.beat(R, [(i, 88 + (i * 5) % 7, (.9, .34, .55, .34, .6, .4)[i]) for i in range(6)], .44 + .08 * big), -29.5 + big, .42, .28, hum=2)
        p.add('short strings', 'spicc', p.arp(R, [(i / 2, (0, 1, 2, 1, 3, 1, 2, 1, 3, 2, 1, 2)[i], 1 if i == 0 else .62 if i % 4 == 0 else .42) for i in range(12)] if big else [(i, (0, 2, 1, 3, 1, 2)[i], 1 if i == 0 else .56) for i in range(6)], 52, .52 + .14 * big, .1), -25 + big, .32, .22, hum=3)
        p.add('taiko', 'taiko', p.beat(R, [(0, 31, 1, 1), (2, 38, .5, 1), (4, 38, .6, 1)] + ([(3, 36, .4, 1), (5, 40, .5, 1)] if big else []), .82) + p.beat([7, 15, 23, 31, 39], [(3, 38, .7, 1), (4, 40, .85, 1), (5, 40, .95, 1)], .82), -20.8, 0, .26, hum=3)
        p.add('the stamp', 'anvil', p.beat(range(0, 40, 2) if big else range(0, 40, 4), [(0, 45, .85, 1)], .6 + .1 * big), -28 + big, -.3, .4, hum=3)
        p.add('ruler on the desk', 'spoons', p.beat(R, [(2, 0, .55), (4, 1, .7)] + ([(5, 0, .45), (5.5, 1, .4)] if big else []), .55 + .1 * big), -28.5, -.42, .28, hum=2)
        p.add('breath before the line', 'swell', [(p.at(q * 6 + 2), p.at(4), 60, .6) for q in (7, 15, 23, 31, 39)], -31, 0, .12, hum=0)
    def crail():
        p = Piece('crail', 'A', 'harm', U, 6, CH, (2, 2, 2)); base(p, 0)
        p.add('horns, very correct', 'horn', p.mel(0, t1, .76, leg=.86) + p.mel(32, t1, .8, leg=.86) + p.mel(16, under, .56, leg=1.0), -19.8, -.14, .34, 'lead', hum=4)
        p.add('strings', 'strings', p.mel(8, t2, .8, leg=.92) + p.mel(16, t3, .82, leg=.98), -19.6, .14, .32, 'lead', eq=[(2600, 2, 1)])
        p.add('reed', 'reed', p.mel(24, t4, .74, leg=.8) + p.mel(32, t1, .5, leg=.86), -20.4, .2, .38, 'lead', hum=4)
        p.add('horns below', 'horn', p.mel(8, 'A3:6 | C4:6 | D4:4 F4:2 | E4:4 C4:2 | F4:6 | E4:6 | G#3:4 B3:2 | E4:6', .58, leg=1.0), -23.4, -.1, .35, 'counter', hum=5)
        p.add('a cold room', 'choir_oo', p.pad(S1, 52, 2, .4) + p.pad(S2, 53, 3, .44) + p.pad(S3, 55, 3, .5) + p.pad(S4, 53, 2, .42) + p.pad(S5, 53, 3, .46), -25.2, 0, .55, hum=8)
        return p, dict(t60=1.8, wet=.82, dark=4300, press=2.3, bright=3.2, low=-2.2), -14.6
    def crail2():
        p = Piece('crail2', 'A', 'harm', U, 6, CH, (2, 2, 2)); base(p, 1)
        p.add('strings', 'strings', p.mel(0, t1, .9, up=12, leg=.92) + p.mel(8, t2, .92, leg=.95) + p.mel(16, t3, .95, leg=.99) + p.mel(24, t4, .86, leg=.86) + p.mel(32, t1, .95, up=12, leg=.95), -18.8, .16, .3, 'lead', eq=[(2600, 2, 1)])
        p.add('horns', 'horn', p.mel(0, t1, .86, leg=.9) + p.mel(8, 'A3:6 | C4:6 | D4:4 F4:2 | E4:4 C4:2 | F4:6 | E4:6 | G#3:4 B3:2 | E4:6', .74, leg=1.0) + p.mel(16, under, .84, leg=.99) + p.mel(24, 'A3:6 | Bb3:6 | C4:6 | D4:6 | F4:6 | D4:6 | E4:6 | G#4:6', .76, leg=.98) + p.mel(32, t1, .9, leg=.9), -19.6, -.16, .3, 'counter', hum=4)
        p.add('the lullaby under it', 'piano', p.mel(0, t1, .6, up=12, leg=1.0) + p.mel(32, t1, .7, up=12, leg=1.0), -22.5, -.3, .4, 'lead', hum=5)
        p.add('small bells', 'glock', p.mel(0, t1, .42, up=12, leg=1.0) + p.mel(16, 'C6:4 r:2 | B5:4 r:2 | G5:4 r:2 | E5:4 r:2 | A5:4 r:2 | D6:4 r:2 | C6:4 r:2 | B5:4 r:2', .4) + p.mel(32, t1, .5, up=12, leg=1.0), -27.5, .4, .6, 'lead')
        p.add('whistle runs', 'whistle', p.mel(16, 'A5:1 C6:1 F5:1 C6:1 A5:2 | G5:1 B5:1 D5:1 B5:1 G5:2 | E5:1 G5:1 B5:1 G5:1 E5:2 | A5:1 C6:1 E5:1 C6:1 A5:2 | D5:1 F5:1 A5:1 F5:1 D5:2 | G5:1 B5:1 D6:1 B5:1 G5:2 | C6:1 G5:1 E5:1 G5:1 C6:2 | B5:1 G#5:1 E5:1 G#5:1 B5:2', .5, leg=.92), -23.8, .34, .4, 'lead')
        p.add('choir', 'choir_ah', p.pad(S1, 53, 2, .5) + p.pad(S2, 55, 3, .6) + p.pad(S3, 57, 3, .7) + p.pad(S4, 55, 3, .56) + p.pad(S5, 56, 3, .7), -22.6, 0, .5, hum=8)
        p.add('deep bell', 'bell', [(p.at(q * 6), 4, num('A3'), .75) for q in (0, 8, 16, 24, 32)], -28, .3, .6)
        return p, dict(t60=1.7, wet=.78, dark=4600, press=2.4, bright=3.6, low=-2.4), -14.2
    return dict(struck=struck, roofs=roofs, crail=crail, crail2=crail2)
