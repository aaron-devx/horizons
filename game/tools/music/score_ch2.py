"""Music of chapter 2, our own melodies. Same words as score.py (it imports this file at its end).
wood = "Gullwood": D mixolydian, a slow 3/4 on wood: harp, low whistle, wooden clicks, ropes that creak in time. The melody leans, as the trees do: it always steps up and lets itself fall.
updraft, updraft2 = "Mother Updraft", first and second part: both 6 beats in a bar (12 eighths), the same speed and the same length of a bar, so that the player can change over on any bar line.
   Part 1, on the nest: a cradle song that is too big. Low choir, cello, a heart of deep drums. Part 2, standing up: the same cradle song in horns and high strings, with the whole wood running under it. The motif of the game (1 2 5 4) calls once in each part on the whistle."""
from synth import num
def build(Piece, scale_v):
    # ===================================================================== wood
    def wood():
        p = Piece('wood', 'D', 'mixo', 60 / 92 / 2, 6, 'D|C|G/B|D|D|Am7|C|G|' 'D|C|G/B|Bm7|Em7|C|G|D|' 'Bm|F#m7|G|D/F#|Em|C|Am7|Asus4|' 'D|C|G/B|D|Bm7|C|G|D|' 'C|G/B|C|D', (2, 2, 2)); A, B, C, D, E = range(0, 8), range(8, 16), range(16, 24), range(24, 32), range(32, 36)
        a = 'A4:3 D5:1 E5:2 | G5:4 E5:2 | D5:3 B4:1 G4:2 | A4:5 r:1 | A4:3 D5:1 F#5:2 | E5:4 C5:2 | E5:2 D5:1 C5:1 G4:2 | B4:5 r:1'
        b = 'A4:3 D5:1 E5:2 | G5:3 A5:1 G5:2 | B5:3 A5:1 G5:2 | F#5:5 r:1 | G5:2 F#5:1 E5:1 B4:2 | C5:3 D5:1 E5:2 | D5:2 B4:2 G4:2 | A4:5 r:1'
        c = 'F#5:4 D5:2 | C#5:4 A4:2 | B4:2 D5:2 G5:2 | F#5:6 | E5:3 G5:1 B5:2 | G5:4 E5:2 | C5:2 E5:2 A5:2 | G5:3 E5:3'
        d = 'A4:3 D5:1 E5:2 | G5:4 E5:2 | D5:3 B4:1 G4:2 | A4:5 r:1 | D5:3 F#5:1 A5:2 | G5:3 E5:1 C5:2 | B4:2 D5:2 G5:2 | F#5:3 E5:1 D5:2'
        p.add('melody whistle', 'whistle', p.mel(0, a, .56) + p.mel(24, d, .66) + p.mel(34, 'E5:3 G5:3 | A5:6', .4), -19.5, -.1, .5, 'lead', hum=8)
        p.add('melody lute', 'lute', p.mel(8, b, .72, leg=1.15) + p.mel(24, d, .4, up=-12, leg=1.1), -19.5, .15, .3, 'lead', hum=9)
        p.add('melody cello', 'cello', p.mel(16, c, .68, up=-12, leg=1.02) + p.mel(8, 'F#3:6 | E3:6 | D3:6 | D3:4 F#3:2 | G3:6 | E3:4 G3:2 | D3:6 | F#3:6', .4, leg=1.02), -20, -.18, .4, 'lead')
        p.add('counter', 'strings', p.mel(16, 'D4:6 | E4:4 C#4:2 | D4:4 B3:2 | A3:6 | B3:4 D4:2 | E4:6 | E4:4 C4:2 | D4:4 E4:2', .45, leg=1.02) + p.mel(24, 'F#4:4 A4:2 | G4:6 | G4:4 D4:2 | F#4:6 | F#4:4 A4:2 | G4:4 E4:2 | D4:4 G4:2 | A4:6', .5, leg=1.02), -25, .28, .45, 'counter')
        lean = [(0, 0, .95), (1, 2, .5), (2, 3, .62), (3, 4, .5), (3.5, 5, .55), (5, 3, .5)]; lean2 = [(0, 0, .9), (1, 2, .5), (1.5, 3, .5), (2, 4, .65), (4, 5, .6), (5, 3, .5)]
        p.add('harp', 'harp', [x for i in list(A) + list(B) + list(C) + list(D) for x in p.arp([i], lean2 if i % 2 else lean, 45, .6, 1.7)] + p.arp(E, [(0, 0, .9), (1, 2, .6), (2, 4, .65), (3, 6, .7), (4, 7, .7), (5, 8, .6)], 47, .58, 2), -22, -.32, .32, hum=10)
        p.add('cittern', 'cittern', p.arp(list(B) + list(D), [(2, 3, .5), (2.06, 4, .5), (4, 2, .4), (4.06, 5, .55)], 52, .5, .5), -27.5, .45, .22, hum=7)
        p.add('bass', 'bass', p.low(A, [(0, 5, 'r', .9)], 33, .55) + p.low(list(B) + list(C), [(0, 3.4, 'r', 1), (4, 1.8, 'f', .6)], 33, .64) + p.low(D, [(0, 2.6, 'r', 1), (3, .9, 'r', .5), (4, 1.8, 'f', .7)], 33, .68) + p.low(E, [(0, 5.5, 'r', .8)], 33, .55), -22, 0, .08)
        p.add('warm strings', 'strings', p.pad(range(0, 16), 55, 3, .32) + p.pad(E, 57, 3, .4), -29, .08, .5)
        p.add('choir', 'choir_oo', p.pad(C, 59, 3, .45) + p.pad(D, 62, 3, .5) + p.pad(E, 62, 3, .42), -28, -.05, .6)
        p.add('wood clicks', 'spoons', p.beat(list(B) + list(C) + list(D), [(2, 0, .6), (4, 1, .45), (5, 0, .3)], .5) + p.beat(D, [(3.5, 2, .35), (5.5, 1, .25)], .5), -33, -.42, .35, hum=6)
        p.add('frame drum', 'frame', p.beat(list(B) + list(D), [(0, 0, .75), (3, 2, .3), (4, 2, .4)], .58) + p.beat(C, [(0, 0, .55), (4, 2, .25)], .5), -28.5, .1, .3)
        p.add('ropes', 'tick', p.beat(range(0, 32, 2), [(0, 45, .5), (.35, 47, .35), (.65, 46, .25)], .4) + p.beat(range(1, 32, 4), [(3, 43, .5), (3.3, 45, .35), (3.6, 44, .3)], .4), -36, .5, .5, hum=14)
        p.add('leaves', 'shaker', p.beat(range(0, 36), [(0, 0, .5), (1, 0, .25), (2, 0, .4), (3, 0, .3), (4, 0, .55), (5, 0, .3)], .4), -38.5, .3, .3, hum=16)
        p.add('glockenspiel', 'glock', p.mel(7, 'r:2 D6:1 G6:1 B6:2', .4) + p.mel(15, 'r:2 A5:1 D6:1 F#6:2', .45) + p.mel(23, 'r:3 E6:1 A6:2', .4) + p.mel(32, 'G5:1 A5:1 D6:2 C6:2 | D6:2 G6:4 | E6:2 G6:2 B6:2 | A6:4 r:2', .5), -30.5, .35, .6, 'lead')
        p.add('wind', 'water', [(p.at(b * 6), 3.4, 60, .55 + .25 * (b % 8 == 0)) for b in range(0, 36, 4)], -41, .1, .2)
        return p, dict(t60=1.8, wet=.95, dark=4500, press=1.7, bright=3.5, low=-1), -16.5
    # ===================================================================== updraft: E minor with the raised sixth now and then; 6 beats, 152 a minute
    U = 60 / 152 / 2
    a = 'B4:4 E5:2 F#5:6 | G5:4 F#5:2 E5:6 | D5:4 E5:2 B4:6 | A4:4 B4:2 F#4:6 | B4:4 E5:2 F#5:6 | A5:4 G5:2 E5:6 | C5:4 E5:2 A5:6 | F#5:6 D#5:6'
    chA = 'Em|C|G/B|D/A|Em|Am|F#dim/C|B7'; chB = 'C|D|Bm7|Em|Am|Em/G|F|B7sus4 B7'
    b = 'G5:4 E5:2 C5:6 | F#5:4 D5:2 A4:6 | D5:4 F#5:2 A5:6 | G5:8 F#5:2 E5:2 | E5:4 A5:2 C6:6 | B5:4 G5:2 E5:6 | F5:4 A5:2 C6:4 B5:2 | A5:6 F#5:6'
    def updraft():
        p = Piece('updraft', 'E', 'harm', U, 12, chA + '|' + chB + '|' + chA, (6, 6)); A, B, A2 = range(0, 8), range(8, 16), range(16, 24)
        p.add('choir low', 'choir', p.mel(0, a, .7, up=-12, leg=1.03) + p.mel(16, a, .8, up=-12, leg=1.03), -20, 0, .5, 'lead', hum=9)
        p.add('cello song', 'cello', p.mel(0, a, .5, up=-12, leg=1.02) + p.mel(8, b, .85, up=-12, leg=1.02), -19.5, -.15, .35, 'lead', hum=6)
        p.add('horns', 'horn', p.mel(16, a, .8, up=-12, leg=.99) + p.mel(12, 'E4:6 C4:6 | B3:6 E4:6 | A3:6 C4:6 | B3:12', .5), -20.5, .12, .35, 'lead', hum=6)
        p.add('whistle far', 'whistle', p.mel(8, b, .42) + p.mel(16, 'E5:2 F#5:2 B5:4 A5:4 | r:6 G5:2 F#5:2 E5:2 | r:12 | r:6 A5:4 F#5:2 | r:12 | r:6 C6:2 B5:2 A5:2 | r:12 | B5:6 A5:6', .45), -25, .3, .7, 'lead')
        p.add('counter', 'strings', p.mel(16, 'G4:6 E4:6 | G4:6 C5:6 | B4:12 | F#4:6 A4:6 | G4:6 B4:6 | C5:6 A4:6 | A4:12 | A4:6 B4:6', .55, leg=1.02) + p.pad(B, 62, 2, .5), -24, .25, .4, 'counter')
        p.add('bass motif', 'bass', p.low(list(A) + list(A2), [(0, 3.6, 'r', 1), (4, 1.6, 'r', .6), (6, 3.6, 'r', .85), (10, 1.8, 'f', .8)], 28, .8) + p.low(B, [(0, 5, 'r', .95), (6, 3.5, 'f', .75), (10, 1.8, 'r', .7)], 28, .75), -20.5, 0, .06, hum=3)
        p.add('low strings', 'cello', p.low(range(24), [(0, 5.8, 'r', .9), (6, 5.8, 'r', .75)], 40, .6, .98), -24.5, -.25, .3, hum=5)
        p.add('spiccato', 'spicc', p.arp(A2, [(0, 1, .9), (2, 2, .5), (3, 1, .4), (4, 3, .75), (6, 1, .85), (8, 2, .5), (9, 1, .4), (10, 4, .8)], 52, .55, .14) + p.arp(B, [(0, 1, .7), (4, 3, .6), (6, 1, .65), (10, 2, .6)], 52, .5, .14), -26.5, .32, .25, hum=3)
        p.add('heart', 'taiko', p.beat(range(24), [(0, 33, 1, 1), (2, 33, .55, 1), (6, 33, .85, 1), (8, 33, .45, 1)], .78) + p.beat([7, 15, 23], [(9, 38, .6, 1), (10, 36, .75, 1), (11, 33, .85, 1)], .85), -20.5, 0, .3, hum=3)
        p.add('frame drum', 'frame', p.beat(list(B) + list(A2), [(4, 1, .6), (5, 1, .3), (10, 1, .7), (11, 1, .4)], .62), -27.5, .2, .25, hum=3)
        p.add('masts', 'tick', p.beat(range(0, 24, 2), [(3, 45, .6), (3.4, 47, .4), (3.8, 46, .3)], .5), -33, -.5, .6, hum=9)
        p.add('deep bell', 'bell', [(p.at(q * 12), 4, num('E4'), .7) for q in (0, 8, 16)] + [(p.at(q * 12 + 6), 3, num('B3'), .45) for q in (7, 15, 23)], -28, .3, .75)
        p.add('harp', 'harp', p.arp(list(A) + list(B), [(0, 1, .7), (2, 3, .5), (4, 4, .6), (6, 5, .55), (8, 3, .5), (10, 2, .5)], 47, .55, 1.6), -25.5, -.38, .4, hum=7)
        p.add('swell', 'swell', [(p.at(q * 12 + 6), p.at(6), 60, .7) for q in (7, 15, 23)], -31, 0, .1, hum=0)
        return p, dict(t60=2.1, wet=.85, dark=4200, press=2.2, bright=4, low=-2.5), -14.5
    def updraft2():
        p = Piece('updraft2', 'E', 'harm', U, 12, chA + '|' + chB + '|' + chA, (3, 3, 3, 3)); A, B, A2 = range(0, 8), range(8, 16), range(16, 24)
        p.add('horns', 'horn', p.mel(0, a, .85, up=-12, leg=.98) + p.mel(16, a, .95, up=-12, leg=.98) + p.mel(8, b, .55, up=-12, leg=.98), -18.5, -.1, .3, 'lead', hum=4)
        p.add('high strings', 'strings', p.mel(0, a, .62) + p.mel(8, b, .85) + p.mel(16, a, .85, up=12), -19.5, .15, .3, 'lead', eq=[(2600, 2, 1)])
        p.add('choir', 'choir_ah', p.mel(16, a, .75, leg=1.0) + p.mel(16, a, .5, up=-12, leg=1.0) + p.pad(B, 62, 3, .6), -21, 0, .42, 'lead', hum=8)
        p.add('whistle', 'whistle', p.mel(8, b, .72, up=0) + p.mel(4, a.split('|', 4)[4], .5) + p.mel(0, 'E5:2 F#5:2 B5:4 A5:4', .6) + p.mel(16, 'E5:2 F#5:2 B5:4 A5:4', .7), -22, .05, .35, 'lead')
        p.add('low strings', 'cello', p.low(range(24), [(0, 2.6, 'r', 1), (3, 1.6, 'r', .7), (5, .9, 'r', .6), (6, 2.6, 'f', .85), (9, 1.6, 'r', .75), (11, .9, 'o', .65)], 40, .8, .93), -21.5, -.25, .2, 'counter', hum=3)
        p.add('bass', 'bass', p.low(range(24), [(0, 1.6, 'r', 1), (2, .8, 'r', .5), (3, 1.6, 'r', .8), (5, .8, 'r', .55), (6, 1.6, 'r', .95), (8, .8, 'r', .5), (9, 1.6, 'f', .8), (11, .8, 'r', .6)], 28, .8, .95), -20, 0, .05, hum=3)
        run = [(i, (0, 2, 3, 1, 2, 4, 0, 2, 3, 1, 3, 4)[i], 1 if i % 6 == 0 else .75 if i % 3 == 0 else .5) for i in range(12)]; run2 = [(i, (0, 2, 3, 2, 3, 4, 1, 3, 4, 2, 4, 5)[i], 1 if i % 6 == 0 else .78 if i % 3 == 0 else .55) for i in range(12)]
        p.add('spiccato', 'spicc', p.arp(A, run, 52, .72, .12) + p.arp(list(B) + list(A2), run2, 52, .76, .12), -22.5, .32, .2, hum=3)
        p.add('cittern', 'cittern', p.arp(range(24), [(0, 1, .9), (.05, 3, .8), (3, 2, .6), (3.05, 4, .6), (6, 1, .85), (6.05, 3, .7), (9, 2, .65), (9.05, 5, .6), (11, 3, .45)], 50, .62, .28), -26, -.45, .15, hum=3)
        p.add('taiko', 'taiko', p.beat(range(24), [(0, 33, 1, 1), (3, 36, .7, 1), (5, 33, .5, 1), (6, 33, .95, 1), (9, 36, .75, 1), (11, 38, .5, 1)], .86) + p.beat([7, 15, 23], [(7, 40, .6, 1), (8, 40, .7, 1), (10, 36, .85, 1), (10.5, 36, .7, 1)], .86), -20, 0, .25, hum=2)
        p.add('frame drum', 'frame', p.beat(range(24), [(1, 1, .35), (2, 1, .5), (3, 1, .9), (4, 1, .35), (5, 1, .5), (7, 1, .35), (8, 1, .5), (9, 1, .95), (10, 1, .4), (11, 1, .55), (11.5, 1, .35)], .72), -24.5, .18, .16, hum=2)
        p.add('toms', 'tom', p.beat([7, 15, 23], [(6, 50, .7), (6.5, 50, .55), (7, 50, .7), (8, 47, .8), (8.5, 47, .65), (9, 45, .85), (10, 43, .9), (10.5, 43, .75), (11, 41, .95)], .85), -27, -.25, .28, hum=2)
        p.add('anvil', 'anvil', p.beat(range(0, 24, 4), [(0, 64, .85, 1)], .65) + p.beat(range(1, 24, 2), [(9, 71, .45, 1)], .5), -30, -.45, .4, hum=3)
        p.add('deep bell', 'bell', [(p.at(q * 12), 4, num('E4'), .7) for q in (0, 8, 16)] + [(p.at(q * 12), 3, num('B4'), .4) for q in (4, 12, 20)], -29, .3, .6)
        p.add('shaker', 'shaker', p.beat(range(8, 24), [(i, 0, 1 if i % 3 == 0 else .5) for i in range(12)], .5), -33, .4, .08, hum=2)
        p.add('swell', 'swell', [(p.at(q * 12), p.at(12), 60, .7) for q in (7, 15, 23)], -31, 0, .1, hum=0)
        return p, dict(t60=1.7, wet=.75, dark=4600, press=2.4, bright=3.5, low=-2.5), -14
    return dict(wood=wood, updraft=updraft, updraft2=updraft2)
