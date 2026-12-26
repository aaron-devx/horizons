"""Music of chapter 7 (World 2, the paper wood), our own melodies. Same words as score.py (it imports this file at its end).
paper = "The Paper Wood": E minor, a slow walk in six by night. A low whistle asks, the harp answers like lamps behind trees, dry small drums like bark. In the middle the strings tell what the letters say.
letters = "Every Word Arrives": G major, four slow beats. The tune of the letter tree and of the hill, for everybody who still waits for an answer. The motif of the game stands here in the open: G A D C.
stag, stag2 = "Dead Letter", first and second part: E minor, four beats of three, a gallop. The same bars and the same speed: the player can change over on any bar line.
   Part 1: only wind and hoofs, the horns call from far. Part 2: all drums, all strings, choir, and the high whistle runs in front."""
from synth import num
def build(Piece, scale_v):
    # ===================================================================== paper
    def paper():
        p = Piece('paper', 'E', 'minor', .25, 6, 'Em|Cmaj7|G|Am7|Em/G|C|D|Bm7|' 'Em|C|G|Am7|C|D|Em|Em|' 'C|D|Bm7|Em|Am7|D7|G|B7|' 'C|G/B|Am7|Em|C|D|Em|B7sus4', (3, 3)); A, A2, B, C = [range(i * 8, i * 8 + 8) for i in range(4)]
        a = 'E5:2 F#5:1 B5:3 | A5:1 G5:2 E5:3 | D5:2 E5:1 G5:3 | E5:4 r:2 | E5:2 F#5:1 B5:3 | C6:2 B5:1 G5:3 | A5:2 F#5:1 D5:3 | F#5:4 r:2'
        a2 = 'E5:2 F#5:1 B5:3 | A5:1 G5:2 E5:3 | D5:2 E5:1 G5:3 | C6:3 A5:3 | C6:1 B5:2 G5:3 | A5:2 F#5:1 A5:3 | G5:2 F#5:1 E5:3 | E5:4 r:2'
        b = 'E4:2 G4:1 C5:3 | D5:3 A4:3 | B4:2 D5:1 F#5:3 | E5:3 B4:3 | C5:2 E5:1 G5:3 | F#5:3 D5:3 | D5:2 B4:1 G4:3 | F#4:3 D#5:3'
        c = 'G5:2 E5:1 C6:3 | B5:3 D5:3 | A5:2 C6:1 E6:3 | D6:1 B5:2 G5:3 | E5:2 G5:1 C6:3 | A5:3 F#5:3 | G5:2 F#5:1 E5:3 | F#5:4 r:2'
        p.add('low whistle', 'whistle', p.mel(0, a, .56, leg=.96) + p.mel(8, a2, .62, leg=.96) + p.mel(24, c, .62, leg=.97), -20.5, -.1, .5, 'lead', hum=8)
        p.add('piano, one octave below', 'piano', p.mel(8, a2, .5, up=-12, leg=.9) + p.mel(24, c, .5, up=-12, leg=.9), -24.5, .22, .32, 'counter', hum=7)
        p.add('strings tell', 'strings', p.mel(16, b, .62, leg=1.01), -20.5, .14, .42, 'lead', hum=7)
        p.add('cello', 'cello', p.mel(8, 'E3:6 | G3:6 | B3:6 | A3:3 C4:3 | G3:6 | F#3:3 A3:3 | G3:3 B3:3 | E3:6', .48, leg=1.02) + p.mel(16, 'C4:6 | A3:6 | B3:3 F#3:3 | G3:6 | E3:3 A3:3 | A3:6 | B3:3 D4:3 | A3:3 F#3:3', .52, leg=1.02) + p.mel(24, 'E4:3 C4:3 | D4:3 B3:3 | C4:6 | B3:3 G3:3 | G3:6 | F#3:3 A3:3 | B3:6 | E3:3 F#3:3', .5, leg=1.02), -22.5, -.24, .4, 'counter', hum=8)
        p.add('harp', 'harp', p.arp(list(A) + list(A2), [(0, 0, .8), (1, 2, .4), (2, 3, .45), (3, 4, .55), (4, 3, .35), (5, 2, .35)], 45, .5, 1.6) + p.arp(B, [(0, 0, .8), (2, 2, .45), (3, 3, .55), (5, 2, .4)], 45, .5, 1.8) + p.arp(C, [(0, 0, .85), (1, 2, .45), (2, 3, .5), (3, 5, .6), (4, 4, .45), (5, 3, .45)], 45, .55, 1.5), -23, .36, .38, hum=6)
        p.add('bass', 'bass', p.low(A, [(0, 4.6, 'r', .8)], 31, .55) + p.low(list(A2) + list(C), [(0, 2.8, 'r', .95), (3, 2.4, 'f', .55)], 31, .6) + p.low(B, [(0, 2.8, 'r', .85), (3, 2.6, 'f', .5)], 31, .56), -22, 0, .1, hum=5)
        p.add('the wood breathes', 'choir_oo', p.pad(A, 54, 2, .32) + p.pad(A2, 55, 3, .4) + p.pad(B, 55, 3, .34) + p.pad(C, 57, 3, .5), -26, 0, .7, hum=10)
        p.add('dry leaves', 'shaker', p.beat(A2, [(0, 0, .3), (2, 0, .24), (3, 0, .36), (5, 0, .28)], .4) + p.beat(C, [(0, 0, .35), (1, 0, .18), (2, 0, .28), (3, 0, .4), (4, 0, .18), (5, 0, .3)], .42), -34, -.4, .3, hum=5)
        p.add('bark', 'frame', p.beat(A2, [(0, 2, .6), (3, 2, .35), (5, 2, .25)], .5) + p.beat(C, [(0, 0, .6), (2, 2, .3), (3, 1, .4), (5, 2, .35)], .52), -28, -.16, .3, hum=4)
        p.add('lamps behind trees', 'glock', p.mel(3, 'r:3 B5:1 E6:2', .32) + p.mel(7, 'r:3 F#6:1 D6:2', .32) + p.mel(11, 'r:3 E6:1 A6:2', .34) + p.mel(15, 'r:1 B5:1 E6:1 G6:3', .36) + p.mel(23, 'r:3 B5:1 F#6:2', .32) + p.mel(27, 'r:3 G5:1 E6:2', .34) + p.mel(31, 'r:3 B5:1 E6:2', .34), -30, .44, .8, 'lead')
        return p, dict(t60=2.3, wet=1.05, dark=4300, press=1.6, bright=2.4, low=-1.6), -16.6
    # ===================================================================== letters
    def letters():
        p = Piece('letters', 'G', 'major', .29, 8, 'G|D/F#|Em7|C|G/B|C|Am7|D7sus4|' 'G|D/F#|Em7|C|G/B|C|D|G|' 'Em|Bm7|C|G/B|Am7|Em|C|D', (4, 4)); A, A2, B = [range(i * 8, i * 8 + 8) for i in range(3)]
        a = 'G4:1 A4:1 D5:4 C5:2 | A4:4 F#4:2 A4:2 | G4:1 B4:1 E5:4 D5:2 | E5:3 D5:1 C5:4 | D5:3 B4:1 G4:4 | G4:2 C5:2 E5:4 | E5:2 D5:2 C5:2 A4:2 | A4:4 D5:2 C5:2'
        a2 = 'G5:1 A5:1 D6:4 C6:2 | A5:4 F#5:2 A5:2 | G5:1 B5:1 E6:4 D6:2 | C6:3 B5:1 G5:4 | B5:3 A5:1 G5:2 D5:2 | E5:2 G5:2 C6:4 | A5:2 B5:2 A5:2 F#5:2 | G5:6 r:2'
        b = 'B4:3 C5:1 B4:2 G4:2 | A4:3 B4:1 F#4:4 | G4:2 C5:2 E5:4 | D5:6 B4:2 | C5:3 D5:1 E5:2 A4:2 | G4:3 A4:1 B4:4 | E5:2 G5:2 E5:2 C5:2 | D5:4 A4:2 F#4:2'
        p.add('piano', 'piano', p.mel(0, a, .6, leg=1.05) + p.mel(8, a2, .52, up=-12, leg=1.0) + p.mel(16, b, .58, leg=1.05), -19.5, -.08, .4, 'lead', hum=8)
        p.add('strings', 'strings', p.mel(8, a2, .58, leg=1.02), -21, .16, .5, 'lead', hum=8)
        p.add('reed', 'reed', p.mel(16, 'r:4 E4:4 | D4:4 F#4:4 | E4:4 G4:4 | G4:4 D4:4 | A4:4 C5:4 | B4:4 E4:4 | G4:4 E4:4 | F#4:4 A4:4', .38, leg=1.02), -25, -.32, .5, 'counter', hum=8)
        p.add('cello', 'cello', p.mel(4, 'B3:4 D4:4 | C4:4 E4:4 | C4:4 A3:4 | A3:4 D4:4', .42, leg=1.02) + p.mel(8, 'G3:4 B3:4 | A3:4 D4:4 | B3:4 G3:4 | E3:4 G3:4 | D4:4 B3:4 | C4:4 G3:4 | A3:4 F#3:4 | G3:8', .5, leg=1.02) + p.mel(16, 'G3:8 | F#3:4 D4:4 | C4:8 | B3:4 G3:4 | A3:4 C4:4 | B3:8 | G3:4 C4:4 | A3:8', .48, leg=1.02), -23, -.2, .45, 'counter', hum=8)
        p.add('harp', 'harp', p.arp(A, [(0, 0, .7), (2, 2, .4), (3, 3, .4), (4, 4, .5), (6, 3, .35)], 43, .46, 2.0) + p.arp(A2, [(0, 0, .8), (1, 2, .4), (2, 3, .45), (3, 4, .45), (4, 5, .55), (5, 4, .4), (6, 3, .4), (7, 2, .35)], 43, .5, 1.7) + p.arp(B, [(0, 0, .75), (2, 2, .42), (4, 3, .5), (6, 4, .42)], 43, .46, 2.0), -23.5, .34, .42, hum=7)
        p.add('bass', 'bass', p.low(A, [(0, 7, 'r', .75)], 31, .5) + p.low(A2, [(0, 3.7, 'r', .95), (4, 3.4, 'f', .55)], 31, .58) + p.low(B, [(0, 3.7, 'r', .85), (4, 3.4, 'f', .5)], 31, .54), -23, 0, .12, hum=5)
        p.add('voices far away', 'choir_oo', p.pad(A, 55, 2, .28) + p.pad(A2, 57, 3, .46) + p.pad(B, 56, 3, .36), -26, 0, .8, hum=12)
        p.add('music box', 'glock', p.mel(16, b, .34, up=12, leg=1.0) + p.mel(7, 'r:4 A5:1 D6:3', .32) + p.mel(15, 'r:4 D6:1 G6:3', .34), -30.5, .42, .8, 'lead')
        return p, dict(t60=2.4, wet=1.1, dark=4600, press=1.5, bright=2.2, low=-1.6), -17.0
    # ===================================================================== the stag
    U = 60 / 132 / 3; CH = 'Em|Em|C|D|Em|G|Am|B|' 'Em|Em|C|D|Am|C|B7sus4|B7|' 'C|D|Bm|Em|Am|D|G|B7'
    R = range(24); A, A2, B = range(0, 8), range(8, 16), range(16, 24)
    t1 = 'E4:6 F#4:3 B4:3 | A4:3 B4:3 G4:3 E4:3 | G4:6 A4:3 C5:3 | D5:6 A4:3 F#4:3 | E4:6 F#4:3 B4:3 | D5:6 B4:3 G4:3 | C5:6 B4:3 A4:3 | B4:9 D#5:3'
    t2 = 'E5:6 F#5:3 B5:3 | A5:3 B5:3 G5:3 E5:3 | G5:6 A5:3 C6:3 | D6:6 A5:3 F#5:3 | C6:6 A5:3 E5:3 | G5:6 E5:3 G5:3 | F#5:6 E5:3 F#5:3 | D#5:6 F#5:3 A5:3'
    t3 = 'E5:3 G5:3 C6:6 | A5:3 F#5:3 D5:6 | D5:3 F#5:3 B5:6 | G5:3 F#5:3 E5:6 | C5:3 E5:3 A5:6 | F#5:3 A5:3 D6:6 | B5:3 A5:3 G5:6 | F#5:3 A5:3 D#6:6'
    under = 'G3:6 C4:6 | F#3:6 A3:6 | F#3:6 B3:6 | G3:6 B3:6 | A3:6 C4:6 | A3:6 F#3:6 | B3:6 D4:6 | B3:6 A3:6'
    def base(p, big):
        p.add('hoofs, low strings', 'cello', p.low(R, [(0, 1.7, 'r', 1), (2, .8, 'r', .6), (3, 1.7, 'r', .8), (5, .8, 'r', .6), (6, 1.7, 'r', .92), (8, .8, 'r', .6), (9, 1.7, 'r', .8), (11, .8, 'r', .7)], 40, .74 + .08 * big, .9), -21.4, -.22, .2, 'counter', hum=3)
        p.add('bass', 'bass', p.low(R, [(0, 2.6, 'r', 1), (3, 1.4, 'r', .5), (6, 2.6, 'r', .85), (9, 1.4, 'f', .55), (11, .9, 'r', .5)], 28, .78, .95), -20.4, 0, .05, hum=3)
        p.add('wind of paper', 'spicc', p.arp(R, [(i, (0, 1, 2, 3, 2, 1, 0, 2, 3, 4, 3, 2)[i], 1 if i in (0, 6) else .62 if i in (3, 9) else .42) for i in range(12)], 55, .48 + .14 * big, .1), -25.5 + 1.2 * big, .32, .22, hum=3)
        p.add('taiko', 'taiko', p.beat(R, [(0, 33, 1, 1), (5, 36, .5, 1), (6, 33, .85, 1), (9, 36, .6, 1), (11, 38, .55, 1)] if big else [(0, 33, 1, 1), (6, 33, .75, 1), (11, 36, .4, 1)], .8) + p.beat([7, 15, 23], [(3, 40, .6, 1), (6, 40, .7, 1), (8, 40, .75, 1), (9, 40, .85, 1), (10, 38, .85, 1), (11, 38, .95, 1)] if big else [(9, 40, .7, 1), (11, 40, .8, 1)], .8), -20.6, 0, .28, hum=3)
        p.add('frame drum', 'frame', p.beat(R, [(0, 0, .5), (2, 1, .35), (3, 1, .8), (5, 1, .4), (6, 0, .45), (8, 1, .35), (9, 1, .85), (11, 1, .5)], .62), -26, .16, .2, hum=2)
        p.add('dry sheets', 'shaker', p.beat(R, [(i, 0, (.9, .35, .55)[i % 3]) for i in range(12)], .5), -32.5 + 1.5 * big, -.38, .2, hum=2)
        p.add('gust', 'swell', [(p.at(q * 12 + 6), p.at(6), 60, .6) for q in (7, 15, 23)], -31, 0, .12, hum=0)
    def stag():
        p = Piece('stag', 'E', 'harm', U, 12, CH, (3, 3, 3, 3)); base(p, 0)
        p.add('horns from far', 'horn', p.mel(0, t1, .66, leg=.96) + p.mel(8, t1.split('|')[0] + '|' + t1.split('|')[1] + '|' + t1.split('|')[2] + '|' + t1.split('|')[3] + '| E4:6 C4:3 A3:3 | E4:6 G4:3 E4:3 | F#4:6 E4:3 B3:3 | D#4:6 F#4:3 A4:3', .7, leg=.96), -20, -.14, .4, 'lead', hum=4)
        p.add('whistle in the wind', 'whistle', p.mel(8, t2, .56, leg=.95) + p.mel(16, t3, .5, leg=.96), -21.5, .3, .5, 'lead', hum=5)
        p.add('strings', 'strings', p.mel(16, t3, .8, leg=1.0), -20.2, .14, .34, 'lead', eq=[(2600, 2, 1)])
        p.add('horns below', 'horn', p.mel(16, under, .6, leg=1.0), -23, -.1, .35, 'counter', hum=5)
        p.add('empty air', 'choir_oo', p.pad(A, 54, 2, .4) + p.pad(A2, 56, 3, .48) + p.pad(B, 57, 3, .5), -25, 0, .6, hum=8)
        p.add('deep bell', 'bell', [(p.at(q * 12), 4, num('E4'), .6) for q in (0, 8, 16)], -29.5, .3, .6)
        return p, dict(t60=1.9, wet=.85, dark=4300, press=2.3, bright=3.4, low=-2.2), -14.6
    def stag2():
        p = Piece('stag2', 'E', 'harm', U, 12, CH, (3, 3, 3, 3)); base(p, 1)
        p.add('strings', 'strings', p.mel(0, t2.split('|')[0] + '|' + t2.split('|')[1] + '|' + t2.split('|')[2] + '|' + t2.split('|')[3] + '| E5:6 F#5:3 B5:3 | D6:6 B5:3 G5:3 | C6:6 B5:3 A5:3 | B5:9 D#6:3', .88, leg=.97) + p.mel(8, t2, .92, leg=.97) + p.mel(16, t3, .95, leg=1.0), -19, .16, .3, 'lead', eq=[(2600, 2, 1)])
        p.add('horns', 'horn', p.mel(0, t1, .86, leg=.95) + p.mel(8, 'E4:9 B3:3 | G4:9 E4:3 | C4:6 E4:6 | F#4:6 A4:6 | A3:6 C4:6 | E4:6 G4:6 | E4:6 F#4:6 | D#4:6 B3:6', .82, leg=.99) + p.mel(16, under, .82, leg=.99), -19.6, -.16, .3, 'counter', hum=4)
        p.add('whistle runs', 'whistle', p.mel(16, 'G5:2 E5:1 G5:2 C6:1 E6:6 | D6:2 A5:1 F#5:2 A5:1 D6:6 | B5:2 F#5:1 B5:2 D6:1 F#6:6 | E6:2 B5:1 D6:2 B5:1 E6:6 | A5:2 E5:1 A5:2 C6:1 E6:6 | D6:2 A5:1 D6:2 F#6:1 A6:6 | G6:2 D6:1 B5:2 D6:1 G6:6 | F#6:2 D#6:1 B5:2 D#6:1 F#6:6', .5, leg=.93) + p.mel(8, t2, .44, up=12, leg=.94), -24, .34, .4, 'lead')
        p.add('choir', 'choir_ah', p.pad(A, 55, 2, .46) + p.pad(A2, 57, 3, .6) + p.pad(B, 58, 3, .68), -22.8, 0, .5, hum=8)
        p.add('cittern', 'cittern', p.arp(R, [(0, 1, .85), (.08, 3, .7), (2, 2, .45), (3, 3, .6), (5, 2, .45), (6, 1, .8), (6.08, 3, .65), (8, 4, .5), (9, 3, .6), (11, 2, .5)], 47, .58, .3), -26.5, -.46, .16, hum=3)
        p.add('deep bell', 'bell', [(p.at(q * 12), 4, num('E4'), .75) for q in (0, 4, 8, 12, 16, 20)], -28, .3, .6)
        return p, dict(t60=1.7, wet=.78, dark=4700, press=2.4, bright=3.8, low=-2.4), -14.2
    return dict(paper=paper, letters=letters, stag=stag, stag2=stag2)
