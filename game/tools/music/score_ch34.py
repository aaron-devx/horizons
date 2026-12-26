"""Music of chapters 3 and 4, our own melodies. Same words as score.py (it imports this file at its end).
low = "Kettle Steps": F major, a waltz for an old accordion that nobody has tuned for years, a pub piano, spoons. Warm, a bit crooked: the low side.
ballast = "Ballast": D minor and F major, 12 eighths in a bar. A lullaby for something as heavy as a town, with a heart of deep drums and small bells in a net. A fight that does not want to hurt.
mill = "The Loom Walks": A dorian, 6/8. A wooden loom beats the time, plucked strings turn like a wheel, whistle and cello take turns.
snarl, snarl2 = "The Great Snarl", first and second part: B minor, 14 eighths in a bar (3 2 2 3 2 2), the same speed and the same bar, so the player can change over on any bar line.
   Part 1: the tune is tied up. Two voices play it one step apart and fall over each other. Part 2: the knot opens, both voices find each other, the same tune stands clear in the horns and high strings."""
import synth
from synth import num, squeeze, INST, CUT, BODY
def oldbox(m, d, v, rng): a = squeeze(m - .06, d, v, rng); b = squeeze(m + .13, d, v * .8, rng); n = min(a.shape[-1], b.shape[-1]); return .62 * a[..., :n] + .5 * b[..., :n]
INST['oldbox'] = oldbox; CUT['oldbox'] = CUT.get('squeeze', 150)
if 'squeeze' in BODY: BODY['oldbox'] = BODY['squeeze']
def build(Piece, scale_v):
    # ===================================================================== low
    def low():
        p = Piece('low', 'F', 'major', .292, 6, 'F|C/E|Dm|Bb|F/A|Gm7|C7|F|' 'Dm|Am|Bb|F|Gm7|C7|F|C7|' 'Bb|F/A|Gm7|C7|Am7|Dm7|Gm7|C7sus4|' 'F|C/E|Dm|Bb|F/A|Gm7|C7|F|' 'Bb|F/A|C7sus4|F', (2, 2, 2)); A, B, C, D, E = range(0, 8), range(8, 16), range(16, 24), range(24, 32), range(32, 36)
        a = 'C5:3 A4:1 C5:2 | D5:2 C5:2 G4:2 | A4:3 F4:1 A4:2 | Bb4:4 A4:2 | C5:3 A4:1 C5:2 | D5:2 F5:2 D5:2 | C5:3 Bb4:1 G4:2 | F4:5 r:1'
        b = 'A4:2 D5:2 F5:2 | E5:4 C5:2 | D5:2 C5:2 Bb4:2 | A4:5 r:1 | Bb4:2 D5:2 G5:2 | E5:4 D5:2 | C5:3 A4:1 F4:2 | G4:5 r:1'
        c = 'F5:4 D5:2 | C5:4 A4:2 | Bb4:2 D5:2 G5:2 | G5:3 F5:1 E5:2 | E5:3 G5:1 E5:2 | F5:4 D5:2 | Bb4:2 C5:2 D5:2 | C5:4 G4:2'
        d = 'C5:2 D5:1 C5:1 A4:2 | G4:2 C5:2 E5:2 | F5:3 E5:1 D5:2 | D5:2 Bb4:2 F4:2 | A4:2 C5:2 F5:2 | G5:3 F5:1 D5:2 | C5:2 E5:2 Bb4:2 | A4:4 r:2'
        e = 'D5:3 F5:3 | C5:3 F5:3 | G4:3 Bb4:3 | A4:6'
        p.add('accordion', 'oldbox', p.mel(0, a, .74, leg=1.02) + p.mel(8, b, .7, leg=1.02) + p.mel(24, d, .8, leg=1.02) + p.mel(32, e, .6, leg=1.03), -18.5, -.12, .3, 'lead', hum=10)
        p.add('accordion low', 'oldbox', p.pad(A, 53, 2, .3) + p.pad(D, 53, 3, .34) + p.pad(E, 53, 3, .3), -27.5, .2, .3)
        p.add('fiddle', 'cello', p.mel(16, c, .75, leg=1.02) + p.mel(24, a, .4, up=-12, leg=1.02), -20, .14, .4, 'lead', hum=6)
        p.add('whistle', 'whistle', p.mel(24, 'r:4 F5:1 G5:1 | A5:4 G5:2 | r:6 | r:2 F5:2 D5:2 | r:4 C5:1 D5:1 | F5:4 D5:2 | r:6 | C5:2 A5:4', .5) + p.mel(12, 'r:6 | G5:3 E5:3 | r:6 | r:2 E5:2 G5:2', .4), -24, .34, .5, 'lead')
        p.add('pub piano', 'piano', p.arp(list(A) + list(B) + list(D), [(0, 0, .75), (2, 2, .5), (2.04, 3, .42), (4, 2, .45), (4.04, 4, .4)], 48, .56, .8) + p.arp(C, [(0, 0, .7), (1, 2, .4), (2, 3, .45), (3, 4, .5), (4, 3, .45), (5, 2, .38)], 50, .52, 1.4) + p.arp(E, [(0, 0, .7), (2, 2, .45), (4, 4, .5)], 50, .5, 2.4), -22, -.36, .28, hum=14)
        p.add('lute', 'lute', p.arp(list(B) + list(D), [(1, 3, .4), (3, 4, .45), (5, 2, .38)], 53, .5, .8), -28, .46, .25, hum=9)
        p.add('bass', 'bass', p.low(A, [(0, 3.2, 'r', .95), (4, 1.6, 'f', .5)], 33, .6) + p.low(list(B) + list(D), [(0, 2.6, 'r', 1), (3, .8, 'r', .4), (4, 1.7, 'f', .65)], 33, .66) + p.low(C, [(0, 5, 'r', .9)], 33, .6) + p.low(E, [(0, 5.5, 'r', .8)], 33, .55), -21.5, 0, .08)
        p.add('warm strings', 'strings', p.pad(C, 57, 3, .42) + p.pad(D, 57, 3, .4) + p.pad(E, 57, 3, .36), -27.5, .05, .5)
        p.add('spoons', 'spoons', p.beat(list(B) + list(D), [(2, 0, .65), (3, 2, .3), (4, 1, .55), (5, 2, .28)], .5) + p.beat(range(4, 8), [(2, 0, .5), (4, 1, .4)], .45), -33.5, -.46, .25, hum=8)
        p.add('foot on the floor', 'frame', p.beat(list(A) + list(B) + list(D), [(0, 0, .7), (4, 2, .3)], .56), -28.5, .06, .25)
        p.add('kettles', 'glock', p.mel(7, 'r:2 C6:1 F6:3', .35) + p.mel(15, 'r:2 E6:1 G6:3', .35) + p.mel(23, 'r:3 C6:1 E6:2', .35) + p.mel(32, 'F5:1 Bb5:1 D6:4 | F5:1 A5:1 C6:4 | G5:1 C6:1 F6:4 | F6:6', .42), -31, .4, .6, 'lead')
        p.add('water in the gutters', 'drop', [(p.at(b * 6 + (b * 5) % 6), .5, 84 + (b * 7) % 9, .3 + .2 * (b % 3 == 0)) for b in range(0, 36, 2)], -38, -.2, .7)
        return p, dict(t60=1.5, wet=.85, dark=4300, press=1.7, bright=3, low=-1), -16.5
    # ===================================================================== ballast
    def ballast():
        p = Piece('ballast', 'D', 'harm', 60 / 138 / 2, 12, 'Dm|Bb|F/A|C|Dm|Gm|A7sus4|A7|' 'F|C/E|Dm7|Bb|Gm7|F/A|Bb|C7sus4|' 'Dm|Bb|F/A|C|Gm|Dm/F|A7sus4|A7', (6, 6)); A, B, A2 = range(0, 8), range(8, 16), range(16, 24)
        a = 'D4:4 E4:2 A4:6 | G4:4 F4:2 D4:6 | F4:4 G4:2 C5:6 | Bb4:4 A4:2 G4:6 | A4:4 D5:2 F5:6 | E5:4 D5:2 Bb4:6 | A4:4 G4:2 D4:6 | E4:6 C#4:6'
        b = 'C5:4 A4:2 F4:6 | G4:4 C5:2 E5:6 | D5:4 C5:2 A4:6 | Bb4:4 A4:2 F4:6 | G4:4 Bb4:2 D5:6 | C5:4 A4:2 F4:6 | D5:4 C5:2 Bb4:6 | C5:6 G4:6'
        a2 = 'D4:4 E4:2 A4:6 | G4:4 F4:2 D4:6 | F4:4 G4:2 C5:6 | Bb4:4 A4:2 G4:6 | Bb4:4 D5:2 G5:6 | F5:4 E5:2 D5:6 | D5:4 C#5:2 A4:6 | A4:6 C#5:6'
        p.add('low choir', 'choir_oo', p.mel(0, a, .72, leg=1.03) + p.mel(16, a2, .7, leg=1.03), -20, 0, .5, 'lead', hum=9)
        p.add('horns', 'horn', p.mel(16, a2, .82, leg=.99) + p.mel(4, 'F4:12 | G4:6 D4:6 | E4:12 | E4:6 C#4:6', .4, leg=1.0), -20, -.12, .35, 'lead', hum=6)
        p.add('accordion', 'oldbox', p.mel(8, b, .72, leg=1.02), -20.5, .16, .35, 'lead', hum=9)
        p.add('cello', 'cello', p.mel(0, a, .45, up=-12, leg=1.02) + p.mel(8, 'F3:6 A3:6 | E3:6 G3:6 | D3:6 F3:6 | D3:6 Bb3:6 | G3:6 Bb3:6 | A3:6 C4:6 | Bb3:6 F3:6 | E3:6 Bb3:6', .55, leg=1.02) + p.mel(16, a2, .5, up=-12, leg=1.02), -21.5, -.2, .35, 'counter', hum=6)
        p.add('strings', 'strings', p.pad(B, 60, 3, .5) + p.mel(16, 'A4:12 | D5:6 F5:6 | C5:12 | E5:6 C5:6 | D5:12 | A5:6 F5:6 | E5:12 | E5:12', .55, leg=1.02), -24.5, .26, .42, 'counter')
        p.add('bass', 'bass', p.low(range(24), [(0, 3.6, 'r', 1), (4, 1.6, 'r', .55), (6, 3.6, 'r', .8), (10, 1.8, 'f', .7)], 28, .78), -20, 0, .06, hum=3)
        p.add('heart', 'taiko', p.beat(range(24), [(0, 33, 1, 1), (2, 33, .5, 1), (6, 33, .8, 1), (8, 33, .4, 1)], .74) + p.beat([7, 15, 23], [(9, 36, .6, 1), (10, 36, .7, 1), (11, 33, .85, 1)], .8), -21, 0, .3, hum=3)
        p.add('stone on stone', 'tom', p.beat(list(B) + list(A2), [(4, 45, .5), (10, 43, .6)], .7) + p.beat([15, 23], [(6, 48, .6), (8, 45, .7), (10, 41, .85)], .8), -27, .2, .3, hum=3)
        p.add('low strings', 'spicc', p.arp(A2, [(0, 0, .85), (2, 1, .5), (4, 2, .6), (6, 0, .8), (8, 1, .5), (10, 2, .65)], 48, .6, .14) + p.arp(B, [(0, 0, .6), (4, 2, .5), (6, 0, .55), (10, 1, .5)], 48, .5, .14), -26, -.34, .25, hum=3)
        p.add('harp', 'harp', p.arp(list(A) + list(B), [(0, 0, .7), (2, 2, .5), (4, 3, .55), (6, 4, .55), (8, 3, .48), (10, 2, .45)], 50, .55, 1.6), -25, -.42, .4, hum=8)
        p.add('small bells in the net', 'glock', p.mel(0, 'r:8 A5:1 D6:3 | r:12 | r:9 C6:1 F6:2 | r:12 | r:8 A5:1 D6:3 | r:12 | r:7 E6:1 A5:4 | r:12', .4) + p.mel(8, 'r:6 C6:2 A5:2 F6:2 | r:12 | r:6 D6:2 A5:2 F6:2 | r:12 | r:6 D6:2 Bb5:2 G6:2 | r:12 | r:6 F6:2 D6:2 Bb5:2 | r:12', .42) + p.mel(16, 'D6:6 A5:6 | r:12 | F6:6 C6:6 | r:12 | G6:6 D6:6 | r:12 | E6:6 A5:6 | r:12', .4), -30, .42, .65, 'lead')
        p.add('deep bell', 'bell', [(p.at(q * 12), 4, num('D4'), .65) for q in (0, 8, 16)], -29, -.3, .75)
        p.add('swell', 'swell', [(p.at(q * 12 + 6), p.at(6), 60, .6) for q in (7, 15, 23)], -32, 0, .1, hum=0)
        return p, dict(t60=2.2, wet=.9, dark=3900, press=2.1, bright=3.2, low=-2), -14.8
    # ===================================================================== mill
    def mill():
        p = Piece('mill', 'A', 'dorian', .212, 6, 'Am|G|Am|D|Am|G|Em|Am|' 'C|G|D|Am|C|G|Em|Em7|' 'Am7|D|G|C|Am7|D|Em|Em|' 'Am|G|Am|D|Am|G|Em|Am|' 'C|G|D|Am|C|G|Em|Em7|' 'Am|Am7|D|D|Am|Am7|Em7|Em7', (3, 3)); A, B, C, D, E, F = [range(i * 8, i * 8 + 8) for i in range(6)]
        a = 'A4:2 C5:1 E5:3 | D5:2 B4:1 G4:3 | A4:2 C5:1 E5:2 F#5:1 | F#5:3 D5:3 | E5:2 C5:1 A4:3 | B4:2 D5:1 G5:3 | E5:2 D5:1 B4:3 | A4:5 r:1'
        b = 'G5:3 E5:3 | D5:2 B4:1 G4:3 | F#5:3 A5:3 | E5:5 r:1 | G5:3 E5:3 | D5:2 G5:1 B5:3 | G5:2 E5:1 B4:3 | D5:3 E5:3'
        c = 'C4:4 E4:2 | F#4:4 A4:2 | B4:4 G4:2 | E4:6 | A3:4 C4:2 | D4:4 F#4:2 | G4:4 F#4:2 | E4:6'
        turn = [(0, 0, .85), (1, 2, .5), (2, 3, .55), (3, 1, .7), (4, 3, .5), (5, 2, .5)]; turn2 = [(0, 0, .85), (1, 3, .5), (2, 2, .5), (3, 4, .72), (4, 2, .5), (5, 3, .52)]
        p.add('whistle', 'whistle', p.mel(0, a, .6) + p.mel(32, b, .7), -19.5, -.1, .45, 'lead', hum=7)
        p.add('fiddle', 'strings', p.mel(8, b, .68, leg=1.0) + p.mel(24, a, .66, leg=1.0), -20.5, .18, .35, 'lead', hum=6)
        p.add('cello', 'cello', p.mel(16, c, .75, leg=1.03) + p.mel(32, 'C4:6 | B3:6 | A3:6 | A3:6 | G3:6 | G3:6 | E3:6 | G3:6', .5, leg=1.02), -20, -.22, .38, 'lead')
        p.add('turning lute', 'lute', [x for i in range(48) for x in p.arp([i], turn2 if i % 2 else turn, 45, .66, .5)], -21.5, -.34, .22, hum=6)
        p.add('cittern', 'cittern', p.arp(list(B) + list(D) + list(E), [(0, 2, .6), (.05, 4, .5), (3, 3, .5), (3.05, 5, .45), (5, 2, .35)], 52, .52, .4), -27, .42, .2, hum=6)
        p.add('bass', 'bass', p.low(range(48), [(0, 2.6, 'r', 1), (3, 1.6, 'f', .6), (5, .8, 'r', .4)], 33, .66), -21, 0, .07, hum=4)
        p.add('loom', 'spoons', p.beat(range(48), [(0, 0, .75), (1, 2, .3), (2, 1, .42), (3, 0, .62), (4, 2, .28), (5, 1, .48)], .55), -29, -.12, .2, hum=3)
        p.add('beam', 'tom', p.beat(range(0, 48, 2), [(0, 43, .8), (3, 47, .4)], .7) + p.beat(range(1, 48, 2), [(0, 45, .6), (3, 47, .4), (4.5, 48, .3)], .66), -26.5, .12, .22, hum=3)
        p.add('shuttle', 'tick', p.beat(range(0, 48, 2), [(1.5, 57, .45), (1.8, 59, .3), (4.5, 55, .45), (4.8, 57, .3)], .45), -36, .52, .3, hum=5)
        p.add('frame drum', 'frame', p.beat(list(B) + list(D) + list(E), [(0, 0, .75), (2, 2, .3), (3, 1, .45), (5, 2, .32)], .6), -27.5, .08, .25, hum=3)
        p.add('warm strings', 'strings', p.pad(C, 57, 3, .42) + p.pad(E, 57, 3, .48) + p.pad(F, 57, 3, .34), -28, .05, .45)
        p.add('dust in the light', 'glock', p.mel(15, 'r:3 B5:1 E6:2', .38) + p.mel(23, 'r:3 E6:1 G6:2', .36) + p.mel(40, 'E6:3 A5:3 | r:6 | F#6:3 D6:3 | r:6 | E6:3 C6:3 | r:6 | D6:3 B5:3 | r:6', .42), -30.5, .36, .6, 'lead')
        return p, dict(t60=1.6, wet=.8, dark=4600, press=1.8, bright=3.4, low=-1), -16.2
    # ===================================================================== snarl
    U = .19; chA = 'Bm|G|D/F#|A|Bm|G|Em|F#7'; chB = 'D|A/C#|Bm|G|D/A|Em7|F#sus4|F#7'; chC = 'Bm|G|Em|F#7'; AC = [0, 3, 5, 7, 10, 12]
    a = 'B4:3 D5:2 F#5:2 E5:3 D5:4 | D5:3 B4:2 G4:2 A4:3 B4:4 | F#5:3 E5:2 D5:2 A4:3 D5:4 | C#5:3 D5:2 E5:2 C#5:7 | B4:3 D5:2 F#5:2 B5:3 A5:4 | G5:3 F#5:2 E5:2 D5:3 B4:4 | E5:3 G5:2 F#5:2 E5:3 C#5:4 | A#4:3 C#5:2 F#5:2 A#4:7'
    b = 'A4:3 D5:2 F#5:2 A5:3 F#5:4 | E5:3 C#5:2 A4:2 E5:7 | D5:3 F#5:2 B5:2 A5:3 F#5:4 | G5:3 F#5:2 D5:2 B4:7 | A4:3 D5:2 F#5:2 A5:3 F#5:4 | G5:3 E5:2 D5:2 B4:3 E5:4 | F#5:3 E5:2 C#5:2 B4:7 | A#4:3 C#5:2 E5:2 F#5:7'
    def base(p, big):
        R = range(20)
        p.add('low strings', 'cello', p.low(R, [(0, 2.6, 'r', 1), (3, 1.7, 'r', .6), (5, 1.7, 'f', .75), (7, 2.6, 'r', .9), (10, 1.7, 'o', .65), (12, 1.7, 'f', .7)], 40, .72 + .1 * big, .92), -22, -.24, .22, 'counter', hum=3)
        p.add('bass', 'bass', p.low(R, [(0, 2.6, 'r', 1), (5, 1.6, 'f', .6), (7, 2.6, 'r', .85), (12, 1.6, 'f', .65)], 28, .76, .95), -20.3, 0, .05, hum=3)
        p.add('ropes that run', 'spicc', p.arp(R, [(i, (0, 2, 3, 1, 2, 4, 2, 0, 3, 2, 1, 3, 4, 2)[i], 1 if i in AC else .5) for i in range(14)], 52, .56 + .16 * big, .12), -24.5 + big, .34, .2, hum=3)
        p.add('taiko', 'taiko', p.beat(R, [(0, 33, 1, 1), (3, 36, .55, 1), (5, 36, .5, 1), (7, 33, .85, 1), (10, 36, .55, 1), (12, 38, .55, 1)] if big else [(0, 33, 1, 1), (7, 33, .7, 1), (12, 36, .45, 1)], .8), -20.5, 0, .27, hum=2)
        p.add('frame drum', 'frame', p.beat(R, [(3, 1, .8), (5, 1, .45), (10, 1, .85), (12, 1, .5), (13, 1, .35)], .66), -26, .16, .18, hum=2)
        p.add('swell', 'swell', [(p.at(q * 14 + 7), p.at(7), 60, .65) for q in (7, 15, 19)], -31.5, 0, .1, hum=0)
    def snarl():
        p = Piece('snarl', 'B', 'harm', U, 14, chA + '|' + chB + '|' + chC, (3, 2, 2, 3, 2, 2)); base(p, 0); A, B, C = range(0, 8), range(8, 16), range(16, 20)
        late = lambda L, u: [(x[0] + p.at(u), *x[1:]) for x in L]      # the second voice comes a step too late
        p.add('voice one', 'reed', p.mel(0, a, .72, up=-12, leg=.98) + p.mel(8, b, .5, up=-12, leg=.98), -20.5, -.36, .3, 'lead', hum=6)
        p.add('voice two', 'lute', late(p.mel(0, a, .75, leg=1.0), 2) + late(p.mel(8, b, .7, leg=1.0), 3), -20.5, .38, .28, 'lead', hum=6)
        p.add('creaking', 'tick', p.beat(range(0, 20), [(1, 43, .5), (1.4, 45, .35), (1.9, 44, .3), (8, 42, .5), (8.5, 44, .35), (9.1, 43, .3)], .5), -32, .5, .4, hum=9)
        p.add('dark strings', 'strings', p.pad(B, 57, 3, .4) + p.mel(16, 'F#4:7 B4:7 | G4:7 D5:7 | G4:7 E5:7 | F#4:14', .55, leg=1.02), -25, .1, .45, 'counter')
        p.add('low choir', 'choir', p.pad(A, 50, 2, .4) + p.pad(C, 50, 3, .5), -26, 0, .55, hum=8)
        return p, dict(t60=1.7, wet=.75, dark=4000, press=2.2, bright=3.2, low=-2.2), -14.8
    def snarl2():
        p = Piece('snarl2', 'B', 'harm', U, 14, chA + '|' + chB + '|' + chC, (3, 2, 2, 3, 2, 2)); base(p, 1); A, B, C = range(0, 8), range(8, 16), range(16, 20)
        p.add('horns', 'horn', p.mel(0, a, .88, up=-12, leg=.98) + p.mel(8, b, .8, up=-12, leg=.98), -18.8, -.12, .3, 'lead', hum=4)
        p.add('high strings', 'strings', p.mel(0, a, .72) + p.mel(8, b, .92) + p.mel(16, 'B5:7 F#5:7 | G5:7 D5:7 | E5:7 G5:7 | F#5:14', .8, leg=1.02), -19.5, .16, .3, 'lead', eq=[(2600, 2, 1)])
        p.add('whistle', 'whistle', p.mel(8, b, .6) + p.mel(16, 'r:3 D5:2 F#5:2 B5:7 | r:3 D5:2 G5:2 B5:7 | r:3 G5:2 E5:2 C#5:7 | F#5:7 C#5:7', .6), -23, .3, .4, 'lead')
        p.add('choir', 'choir_ah', p.pad(B, 59, 3, .6) + p.mel(16, 'F#4:7 B4:7 | G4:7 D5:7 | G4:7 E5:7 | F#4:14', .7, leg=1.0), -22.5, 0, .45, hum=8)
        p.add('cittern', 'cittern', p.arp(range(20), [(0, 1, .85), (.05, 3, .7), (3, 2, .5), (5, 3, .55), (7, 1, .8), (7.05, 3, .7), (10, 2, .5), (12, 4, .55)], 50, .6, .3), -26, -.46, .16, hum=3)
        p.add('anvil', 'anvil', p.beat(range(0, 20, 4), [(0, 66, .8, 1)], .6), -30.5, -.4, .4, hum=3)
        p.add('deep bell', 'bell', [(p.at(q * 14), 4, num('B3'), .65) for q in (0, 8, 16)], -29, .3, .6)
        return p, dict(t60=1.6, wet=.72, dark=4600, press=2.4, bright=3.6, low=-2.4), -14.2
    return dict(low=low, ballast=ballast, mill=mill, snarl=snarl, snarl2=snarl2)
