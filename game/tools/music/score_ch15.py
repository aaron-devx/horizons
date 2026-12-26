"""Music of chapter 15 (World 3, "One Hour"), our own melodies. Same words as score.py (it imports this file at its end).
The clock is in every piece, because the whole chapter is one hour long. The last scene of the chapter has NO music: only wind (sound only_wind).
hour = "One Hour": D minor. The motif of the game (1 2 5 4), very slow, over a chain that creaks: the Long Ladder, the Luck, the stump where Teo stands.
lowdecks = "Take the Spoon, Leave the Pot": G major, people walk in pairs and tell each other jokes. Lute, squeeze box, whistle, four hundred feet.
firstcut = "Four Minutes": A minor, quick and exact, shears on two and four. The bell strikes four times, then three, two, one.
saveyour = "Two Words": E minor in twelve. The choir shouts two notes (B, E), feet run in threes; in the middle the people walk again, in G major.
chainwright, chainwright2 = "Two Sisters": the lobby tune of the game (Brisa's tune) in D minor. In the second part it is a canon: the same tune two beats later, as if somebody played it with the other hand. The same bars and the same speed: the player can change over on any bar line."""
from synth import num
def build(Piece, scale_v):
    # ===================================================================== hour
    def hour():
        p = Piece('hour', 'D', 'harm', .25, 8, 'Dm|Dm|Bb|Bb|Gm|Dm|A7sus4|A7|' 'Dm|F|Bb|Gm|Dm|Bb|A7sus4|A7|' 'Bb|C|F|Dm|Gm|C|F|A7|' 'Dm|Bb|Gm|A7|Dm|Bb|Gm A7|Dm', (4, 4)); A, B, C, D = [range(i * 8, i * 8 + 8) for i in range(4)]; every = range(32)
        a = 'D4:6 E4:2 | F4:4 A4:4 | D5:6 C5:2 | Bb4:8 | Bb4:4 G4:4 | A4:6 F4:2 | D4:4 E4:4 | C#4:6 r:2'
        b = 'D5:2 E5:2 A5:4 | A5:3 G5:1 F5:4 | D5:2 F5:2 Bb5:4 | Bb5:2 A5:2 G5:4 | F5:2 A5:2 D6:4 | D6:4 Bb5:4 | A5:6 G5:2 | E5:6 r:2'
        c = 'D5:3 F5:1 Bb5:4 | G5:3 C6:1 E5:4 | F5:3 A5:1 C6:4 | A5:6 F5:2 | Bb5:3 A5:1 G5:4 | E5:3 G5:1 C6:4 | A5:3 G5:1 F5:4 | E5:4 C#5:4'
        d = 'D5:2 E5:2 A5:4 | F5:6 D5:2 | G5:3 A5:1 Bb5:4 | A5:4 G5:2 E5:2 | D5:2 E5:2 A5:4 | D6:6 Bb5:2 | G5:4 C#5:4 | D5:8'
        p.add('cello', 'cello', p.mel(0, a, .72, leg=1.02) + p.mel(24, d, .5, up=-12, leg=1.0), -19.4, -.16, .36, 'lead', hum=7); p.add('horn far away', 'horn', p.mel(8, b, .6, up=-12, leg=1.0) + p.mel(24, d, .62, up=-12, leg=.98), -20.4, .1, .5, 'lead', hum=7)
        p.add('strings', 'strings', p.mel(8, b, .56, leg=1.0) + p.mel(24, d, .78, leg=.98), -20.2, .16, .42, 'lead', hum=6); p.add('a whistle on the high side', 'whistle', p.mel(16, c, .56, leg=.96), -21.6, -.24, .5, 'lead', hum=7)
        p.add('pads', 'strings', p.pad(A, 50, 3, .3) + p.pad(C, 53, 3, .4), -25.8, .3, .5, hum=8); p.add('voices', 'choir_oo', p.pad(B, 53, 3, .36) + p.pad(C, 55, 3, .4) + p.pad(D, 53, 3, .5), -25.6, 0, .7, hum=8)
        p.add('harp', 'harp', p.arp(C, [(0, 0, .8), (1, 2, .4), (2, 3, .5), (3, 4, .4), (4, 5, .6), (5, 4, .36), (6, 3, .44), (7, 2, .36)], 45, .5, 1.2) + p.arp(D, [(0, 0, .7), (2, 2, .44), (4, 3, .54), (6, 2, .4)], 45, .46, 1.2), -23.6, .36, .44, hum=7)
        p.add('the chain', 'bass', p.low(every, [(0, 5.4, 'r', 1), (6, 1.6, 'f', .6)], 26, .8, .95), -20.6, 0, .1, hum=5); p.add('one link moves', 'anvil', p.beat(range(0, 32, 2), [(0, 38, .7, 1), (5, 43, .34, 1)], .5), -28.8, -.4, .6, hum=4)
        p.add('the clock', 'tick', p.beat(every, [(0, 80, .8), (2, 76, .5), (4, 80, .7), (6, 76, .5)], .5), -27.6, .38, .3, hum=1); p.add('low drum', 'taiko', p.beat(every, [(0, 30, .8, 1)], .6) + p.beat([7, 15, 23, 31], [(4, 34, .6, 1), (6, 34, .7, 1), (7, 36, .7, 1)], .6), -23, 0, .4, hum=4)
        p.add('a quarter of an hour', 'bell', [(p.at(q * 8), 5, num(n), .7) for q, n in ((0, 'D3'), (8, 'D3'), (16, 'Bb3'), (24, 'D3'))], -27, -.2, .7)
        return p, dict(t60=3.0, wet=1.1, dark=4200, press=2.0, bright=2.6, low=-1.8), -15.8
    # ===================================================================== lowdecks
    def lowdecks():
        p = Piece('lowdecks', 'G', 'major', .2, 8, 'G|D/F#|Em|C|G|Em|Am7|D|' 'G|D/F#|Em|C|G|D7|G|G|' 'C|G|Am|Em|C|G|A7|D7|' 'Em|Bm|C|G|Am|Em|C|D7|' 'G|D/F#|Em|C|G|D7|G|G', (4, 4)); A, A2, B, C, D = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        a = 'D5:3 B4:1 G4:2 B4:2 | A4:3 D5:1 F#5:4 | G5:3 E5:1 B4:2 E5:2 | E5:2 D5:2 C5:4 | D5:3 B4:1 G5:4 | G5:2 F#5:2 E5:4 | C5:3 E5:1 A5:2 G5:2 | F#5:6 r:2'
        a2 = 'D5:3 B4:1 G4:2 B4:2 | A4:3 D5:1 F#5:4 | G5:3 E5:1 B4:2 E5:2 | E5:2 D5:2 C5:4 | D5:3 B4:1 G5:4 | A5:2 F#5:2 D5:2 C5:2 | B4:3 D5:1 G5:4 | G5:6 r:2'
        b = 'E5:3 G5:1 C6:4 | B5:3 G5:1 D5:4 | C5:3 E5:1 A5:4 | G5:3 E5:1 B4:4 | G5:2 E5:2 C5:2 E5:2 | D5:3 G5:1 B5:4 | A5:3 G5:1 E5:2 C#5:2 | D5:4 F#5:4'
        c = 'G5:4 E5:4 | F#5:4 D5:4 | E5:3 D5:1 C5:4 | D5:6 B4:2 | C5:4 E5:4 | G5:4 B5:4 | G5:3 E5:1 C5:4 | D5:4 A5:4'
        p.add('lute', 'lute', p.mel(0, a, .7, leg=.9) + p.mel(8, a2, .7, leg=.9) + p.mel(32, a2, .74, leg=.9), -20.6, -.2, .26, 'lead', hum=6); p.add('squeeze box', 'squeeze', p.mel(8, a2, .54, leg=.92) + p.mel(32, a2, .6, leg=.92), -21.4, .2, .3, 'lead', hum=6)
        p.add('somebody whistles', 'whistle', p.mel(16, b, .6, leg=.94) + p.mel(32, a2, .3, up=12, leg=.86), -21.2, .1, .4, 'lead', hum=6); p.add('cello', 'cello', p.mel(24, c, .66, up=-12, leg=1.0), -19.8, -.14, .4, 'lead', hum=7)
        p.add('they hum', 'choir_oo', p.pad(A2, 55, 3, .3) + p.pad(C, 55, 3, .5) + p.pad(D, 55, 3, .42), -25.4, 0, .6, hum=8); p.add('harp', 'harp', p.arp(list(B) + list(C), [(0, 0, .7), (2, 2, .44), (3, 3, .36), (4, 4, .5), (6, 3, .4), (7, 2, .32)], 45, .46, 1.0), -24, .36, .36, hum=6)
        p.add('chords', 'lute', p.arp(every, [(2, 1, .7), (2, 2, .6), (6, 1, .64), (6, 2, .56)], 50, .42, .2), -25.2, .34, .24, hum=4); p.add('feet', 'bass', p.low(every, [(0, 3, 'r', 1), (4, 3, 'f', .8)], 31, .7, .85), -21, 0, .08, hum=4)
        p.add('four hundred feet', 'frame', p.beat(every, [(0, 0, .9), (2, 2, .4), (4, 1, .8), (6, 2, .44)], .44), -26, -.1, .3, hum=2); p.add('hands on a rail', 'drop', p.beat(range(1, 40, 2), [(3, 62, .5, 1), (7, 67, .4, 1)], .4), -31, -.42, .4, hum=2)
        p.add('the clock', 'tick', p.beat(every, [(0, 80, .7), (2, 76, .4), (4, 80, .6), (6, 76, .4)], .4), -31, .4, .3, hum=1); p.add('she counts', 'glock', [(p.at(q * 8 + 4), 1.6, num(n), .5) for q, n in ((7, 'D6'), (15, 'G6'), (23, 'D6'), (31, 'F#6'), (39, 'G6'))], -27, .3, .6)
        return p, dict(t60=2.0, wet=.9, dark=4600, press=1.8, bright=2.6, low=-1.8), -16.2
    # ===================================================================== firstcut
    def firstcut():
        p = Piece('firstcut', 'A', 'harm', .14, 8, 'Am|Am|F|E7|Am|Dm|E7|Am|' 'Am|Am|F|E7|Dm|Am|E7|Am|' 'Dm|G7|C|F|Dm|Am|B7|E7|' 'F|C|Dm|Am|F|C|E7|E7|' 'Am|Am|F|E7|Dm|Am|E7|Am', (4, 4)); A, A2, B, C, D = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        a = 'A4:1 C5:1 E5:2 A5:2 E5:2 | C5:1 E5:1 A5:2 C6:2 A5:2 | F5:1 A5:1 C6:2 A5:2 F5:2 | E5:1 G#5:1 B5:2 G#5:2 E5:2 | A5:3 E5:1 C5:4 | D5:1 F5:1 A5:2 F5:4 | E5:2 G#5:2 B5:2 D6:2 | C6:2 B5:2 A5:4'
        a2 = 'A4:1 C5:1 E5:2 A5:2 E5:2 | C5:1 E5:1 A5:2 C6:2 A5:2 | F5:1 A5:1 C6:2 F6:2 C6:2 | B5:1 G#5:1 E5:2 B5:4 | A5:2 F5:2 D5:4 | C5:2 E5:2 A5:4 | B5:2 G#5:2 E5:2 D5:2 | A5:6 r:2'
        b = 'D5:3 E5:1 F5:4 | G5:3 F5:1 D5:4 | E5:3 G5:1 C6:4 | A5:3 G5:1 F5:4 | F5:2 A5:2 D6:4 | C6:3 B5:1 A5:4 | B5:2 A5:2 F#5:2 D#5:2 | E5:4 G#5:4'
        c = 'C6:4 A5:4 | G5:4 E5:4 | F5:4 A5:4 | E5:6 C5:2 | F5:4 C6:4 | E6:4 C6:4 | B5:4 G#5:4 | E5:6 r:2'
        p.add('strings', 'strings', p.mel(0, a, .8, leg=.86) + p.mel(8, a2, .84, leg=.86) + p.mel(24, c, .8, leg=.98) + p.mel(32, a2, .92, leg=.86), -19.4, .14, .24, 'lead', hum=4, eq=[(2600, 2, 1)]); p.add('reed', 'reed', p.mel(8, a2, .5, leg=.76) + p.mel(16, b, .74, leg=.9), -20.6, -.16, .26, 'lead', hum=4)
        p.add('horn', 'horn', p.mel(16, b, .5, up=-12, leg=.96) + p.mel(24, c, .66, up=-12, leg=1.0) + p.mel(32, a2, .6, up=-12, leg=.86), -20.8, -.1, .34, 'lead', hum=4); p.add('small teeth', 'spicc', p.arp(every, [(0, 0, .8), (1, 2, .5), (2, 1, .64), (3, 2, .5), (4, 0, .74), (5, 2, .5), (6, 1, .64), (7, 3, .54)], 52, .58, .06), -22.6, .32, .2, hum=2)
        p.add('bass', 'bass', p.low(every, [(0, 1.6, 'r', 1), (3, .8, 'r', .6), (4, 1.6, 'f', .84), (6, 1.4, 'r', .7)], 28, .84, .7), -20.2, 0, .06, hum=3); p.add('cello', 'cello', p.low(every, [(0, 3.4, 'r', .9), (4, 3.2, 'f', .7)], 40, .6, .95), -23.4, -.24, .22, 'counter', hum=4)
        p.add('shears', 'anvil', p.beat(every, [(2, 76, .9, 1), (6, 81, .8, 1)], .56), -26.4, .4, .24, hum=2); p.add('drum', 'taiko', p.beat(every, [(0, 34, .9, 1), (3, 40, .4, 1), (4, 36, .66, 1)], .74), -21.6, 0, .24, hum=3); p.add('sticks', 'frame', p.beat(every, [(1, 2, .4), (2, 1, .7), (5, 2, .4), (6, 1, .76), (7, 2, .4)], .56), -25.6, -.12, .18, hum=2)
        p.add('the watch', 'tick', p.beat(every, [(i, 84 if i % 2 == 0 else 79, .8 if i % 2 == 0 else .4) for i in range(8)], .5), -28, -.4, .2, hum=1)
        p.add('four, three, two, one', 'bell', [(p.at(q * 8 + 4 * i), 2.2, num('A4'), .7) for q, n in ((0, 4), (8, 3), (16, 2), (24, 1)) for i in range(n)], -27, .24, .5); p.add('choir', 'choir_ah', p.pad(C, 57, 3, .44) + p.pad(D, 57, 3, .4), -25.2, 0, .5, hum=5)
        return p, dict(t60=1.9, wet=.85, dark=4800, press=2.2, bright=3.0, low=-2.2), -14.8
    # ===================================================================== saveyour
    def saveyour():
        p = Piece('saveyour', 'E', 'harm', .105, 12, 'Em|Em|C|B7|Em|Am|B7|Em|' 'Am|Em|C|G|Am|Em|B7|B7|' 'G|D|Em|C|G|D|Am|B7|' 'C|G|Am|Em|C|G|B7|B7|' 'Em|Em|C|B7|Am|Em|B7|Em', (3, 3, 3, 3)); A, B, C, D, E = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40); run = list(A) + list(B) + list(D) + list(E)
        a = 'B5:3 E5:9 | B5:3 E5:9 | C6:3 G5:3 E5:3 G5:3 | B5:3 A5:3 F#5:3 D#5:3 | B5:3 E5:9 | C6:3 A5:3 E5:6 | F#5:3 A5:3 B5:3 D#6:3 | E6:9 r:3'
        b = 'A5:1 C6:1 E6:1 C6:3 A5:3 E5:3 | G5:1 B5:1 E6:1 B5:3 G5:3 E5:3 | E5:1 G5:1 C6:1 G5:3 E5:3 C5:3 | D5:1 G5:1 B5:1 G5:3 D5:3 B4:3 | A5:1 C6:1 E6:1 A5:3 C6:3 E6:3 | E6:3 B5:3 G5:6 | F#5:3 B5:3 D#6:3 B5:3 | F#5:6 A5:6'
        c = 'D5:5 E5:1 D5:3 B4:3 | F#5:5 G5:1 F#5:3 D5:3 | G5:5 A5:1 G5:3 E5:3 | E5:6 C5:6 | D5:5 E5:1 D5:3 G5:3 | A5:5 B5:1 A5:3 F#5:3 | E5:6 A5:6 | B5:6 D#5:6'
        d = 'G5:3 C6:3 E6:6 | D6:3 B5:3 G5:6 | E5:3 A5:3 C6:6 | B5:3 G5:3 E5:6 | C6:3 E6:3 G6:6 | B5:3 D6:3 G6:6 | F#6:3 D#6:3 B5:6 | A5:3 F#5:3 B5:6'
        a2 = 'B5:3 E5:9 | B5:3 E5:9 | C6:3 G5:3 E5:3 G5:3 | B5:3 A5:3 F#5:3 D#5:3 | C6:3 A5:3 E5:3 A5:3 | B5:3 G5:3 E5:3 G5:3 | F#5:3 A5:3 B5:3 D#6:3 | E6:9 r:3'
        p.add('two words', 'choir_ah', p.mel(0, a, .8, up=-12, leg=.96) + p.mel(32, a2, .9, up=-12, leg=.96) + p.pad(D, 55, 3, .5), -20.4, 0, .5, 'lead', hum=5); p.add('horns', 'horn', p.mel(0, a, .66, up=-12, leg=.92) + p.mel(24, d, .7, up=-12, leg=.94) + p.mel(32, a2, .76, up=-12, leg=.92), -20.4, -.14, .36, 'lead', hum=4)
        p.add('strings', 'strings', p.mel(8, b, .8, leg=.88) + p.mel(24, d, .84, leg=.96) + p.mel(32, a2, .74, leg=.92), -19.6, .16, .28, 'lead', hum=4, eq=[(2600, 2, 1)]); p.add('the people walk', 'squeeze', p.mel(16, c, .66, leg=.92), -20.8, .12, .3, 'lead', hum=5); p.add('somebody whistles', 'whistle', p.mel(16, c, .4, up=12, leg=.86), -24.6, -.26, .4, 'lead', hum=5)
        p.add('feet', 'spicc', p.arp(run, [(i, (0, 1, 2)[i % 3], .8 if i % 3 == 0 else .5) for i in range(12)], 52, .6, .05), -22.4, .3, .2, hum=2); p.add('lute', 'lute', p.arp(C, [(0, 0, .8), (3, 1, .5), (3, 2, .5), (6, 0, .7), (9, 1, .5), (9, 2, .5)], 45, .5, .3), -23, .3, .24, hum=4)
        p.add('bass', 'bass', p.low(run, [(0, 2.6, 'r', 1), (3, 1.4, 'r', .6), (6, 2.6, 'f', .9), (9, 1.6, 'r', .7)], 28, .84, .74) + p.low(C, [(0, 5, 'r', .9), (6, 5, 'f', .7)], 31, .66), -20.2, 0, .06, hum=3)
        p.add('running', 'taiko', p.beat(run, [(0, 32, 1, 1), (3, 40, .5, 1), (6, 34, .8, 1), (9, 40, .5, 1), (11, 42, .4, 1)], .78), -20.8, 0, .28, hum=3); p.add('hundreds of shoes', 'frame', p.beat(run, [(i, 2 if i % 3 else 1, .4 if i % 3 else .7) for i in range(12)], .5) + p.beat(C, [(0, 0, .8), (6, 1, .7)], .44), -25.4, -.1, .24, hum=2)
        p.add('strings hold', 'strings', p.pad(A, 52, 3, .4) + p.pad(C, 55, 3, .34) + p.pad(E, 52, 3, .44), -26, .2, .4, hum=5); p.add('it breathes in', 'swell', [(p.at(q * 12 + 4), p.at(8), 62, .6) for q in (7, 15, 23, 31, 39)], -28.6, 0, .24, hum=0)
        p.add('the clock', 'tick', p.beat(every, [(0, 80, .7), (6, 76, .5)], .4), -30, .42, .3, hum=1); p.add('ship bell', 'bell', [(p.at(q * 12), 3.4, num('E3'), .7) for q in (0, 8, 24, 32)], -27.6, -.3, .6)
        return p, dict(t60=2.4, wet=1.0, dark=4400, press=2.3, bright=2.9, low=-2.2), -14.8
    # ===================================================================== Two Sisters
    U = 60 / 128 / 2; CH = 'Dm|Gm|Dm/F|A7|Bb|Gm|A7|Dm|' 'Dm|Gm/Bb|Dm|F|Gm|Bb|A7|Dm|' 'Bb|C|Am|Dm|Gm|C|F|A7|' 'Dm|Bb|Gm|A7sus4|Dm|Bb|Gm|A7|' 'Dm|Gm/Bb|Dm|F|Gm|Bb|A7|Dm'
    S1, S2, S3, S4, S5 = [range(i * 8, i * 8 + 8) for i in range(5)]; R = range(40); L = list(S1) + list(S2) + list(S3) + list(S5)
    t1 = 'D5:2 E5:2 A5:4 | G5:6 F5:1 E5:1 | F5:6 E5:1 D5:1 | E5:6 r:2 | D5:2 F5:2 Bb5:4 | Bb5:4 G5:4 | G5:2 F5:1 E5:1 C#5:4 | D5:6 r:2'
    t2 = 'D5:2 E5:2 A5:4 | Bb5:3 A5:1 G5:4 | F5:2 A5:2 D6:4 | C6:4 A5:4 | Bb5:4 G5:4 | F5:2 Bb5:2 D6:4 | C#6:2 A5:2 E5:2 G5:2 | D5:6 r:2'
    t3 = 'Bb5:1 D6:1 F6:2 D6:2 Bb5:2 | G5:1 C6:1 E6:2 C6:2 G5:2 | E5:1 A5:1 C6:2 A5:2 E5:2 | D5:1 F5:1 A5:2 D6:4 | G5:1 Bb5:1 D6:2 Bb5:2 G5:2 | E5:1 G5:1 C6:2 G5:2 E5:2 | F5:1 A5:1 C6:2 F6:4 | E6:2 C#6:2 A5:2 G5:2'
    t4 = 'A5:6 F5:2 | D5:8 | Bb4:4 D5:4 | E5:8 | A5:6 F5:2 | F5:4 D5:4 | G5:6 Bb5:2 | A5:8'
    # the other hand: the same tune two beats later, with the notes that fit the chord of the moment
    o1 = 'r:4 D5:2 F5:2 | G5:4 Bb5:4 | A5:4 F5:4 | A5:4 C#5:4 | F5:4 D5:4 | G5:4 D5:4 | E5:4 A4:4 | F5:6 r:2'
    o2 = 'r:4 D5:2 F5:2 | D5:4 G5:4 | A5:4 F5:4 | A5:4 F5:4 | G5:4 D5:4 | D5:4 F5:4 | E5:4 C#5:4 | F5:6 r:2'
    o3 = 'F5:4 D5:4 | E5:4 G5:4 | C5:4 E5:4 | F5:4 A5:4 | D5:4 G5:4 | C5:4 E5:4 | A5:4 C6:4 | C#6:4 E5:4'
    def base(p, big):
        p.add('bass', 'bass', p.low(L, [(0, 1.8, 'r', 1), (3, .8, 'r', .6), (4, 1.8, 'f', .84), (6, 1.6, 'r', .74)], 26, .88, .76) + p.low(S4, [(0, 7, 'r', .8)], 26, .7), -19.8, 0, .06, hum=3); p.add('cello', 'cello', p.low(R, [(0, 3.4, 'r', .9), (4, 3.4, 'f', .7)], 38, .62 + .08 * big, .96), -22.8, -.24, .24, 'counter', hum=4)
        p.add('two blades', 'spicc', p.arp(L, [(0, 0, .8), (1, 1, .5), (2, 2, .66), (3, 1, .5), (4, 3, .76), (5, 2, .5), (6, 1, .64), (7, 2, .52)], 53, .58 + .08 * big, .06), -23 + big, .32, .2, hum=2)
        p.add('taiko', 'taiko', p.beat(L, [(0, 30, 1, 1), (3, 38, .5, 1), (4, 34, .7, 1)] + ([(6, 38, .5, 1), (7, 40, .4, 1)] if big else []), .86) + p.beat(S4, [(0, 28, .7, 1)], .6), -20.4, 0, .28, hum=3)
        p.add('sticks', 'frame', p.beat(L, [(2, 1, .76), (5, 2, .4), (6, 1, .8), (7, 2, .44)], .54 + .08 * big), -25.4, -.14, .2, hum=2); p.add('steel', 'anvil', p.beat(range(1, 40, 2), [(6, 81, .6, 1)], .5), -30, .42, .4, hum=3)
        p.add('the clock', 'tick', p.beat(R, [(0, 80, .7), (2, 76, .46), (4, 80, .6), (6, 76, .46)], .46), -28.4 + 1.4 * big, .4, .26, hum=1); p.add('one hour', 'bell', [(p.at(q * 8), 4.4, num('D3'), .8) for q in (0, 8, 16, 24, 32)], -26.8, -.3, .6)
        p.add('the line on the deck', 'swell', [(p.at(q * 8 + 3), p.at(5), 64, .5) for q in (7, 15, 23, 31, 39)], -30.4, 0, .2, hum=0)
    def chainwright():
        p = Piece('chainwright', 'D', 'harm', U, 8, CH, (4, 4)); base(p, 0)
        p.add('her tune, on one cello', 'cello', p.mel(0, t1, .8, leg=.98) + p.mel(24, t4, .6, up=-12, leg=1.0), -19, -.12, .34, 'lead', hum=5); p.add('strings', 'strings', p.mel(8, t2, .84, leg=.96) + p.mel(16, t3, .8, leg=.84) + p.mel(32, t2, .9, leg=.96), -19.2, .16, .28, 'lead', hum=4, eq=[(2600, 2, 1)])
        p.add('horn', 'horn', p.mel(8, t2, .5, up=-12, leg=.98) + p.mel(16, o3, .5, up=-12, leg=.98) + p.mel(32, t2, .7, up=-12, leg=.96), -20.8, -.1, .4, 'lead', hum=5); p.add('she waits', 'glock', p.mel(24, t4, .34, up=12, leg=.7), -27, .36, .7, 'lead'); p.add('low voices', 'choir_oo', p.pad(S4, 50, 3, .5) + p.pad(S5, 53, 3, .4), -25, 0, .6, hum=6)
        return p, dict(t60=2.4, wet=.95, dark=4600, press=2.2, bright=3.0, low=-2.2), -14.8
    def chainwright2():
        p = Piece('chainwright2', 'D', 'harm', U, 8, CH, (4, 4)); base(p, 1)
        p.add('her tune', 'strings', p.mel(0, t1, .92, leg=.96) + p.mel(8, t2, .94, leg=.96) + p.mel(16, t3, .92, leg=.84) + p.mel(24, t4, .7, leg=1.0) + p.mel(32, t2, 1.0, leg=.96), -18.8, .24, .28, 'lead', hum=4, eq=[(2600, 2, 1)])
        p.add('the other hand', 'reed', p.mel(0, o1, .74, leg=.94) + p.mel(8, o2, .76, leg=.94) + p.mel(16, o3, .7, leg=.94) + p.mel(32, o2, .8, leg=.94), -20.6, -.34, .3, 'lead', hum=4); p.add('horns', 'horn', p.mel(0, t1, .66, up=-12, leg=.94) + p.mel(8, t2, .72, up=-12, leg=.94) + p.mel(16, o3, .66, up=-12, leg=.96) + p.mel(32, t2, .88, up=-12, leg=.94), -19.8, -.1, .4, 'lead', hum=4)
        p.add('voices', 'choir_ah', p.pad(S2, 57, 3, .46) + p.pad(S3, 57, 3, .5) + p.pad(S5, 57, 3, .6), -22.8, 0, .56, hum=6); p.add('choir far below', 'choir_oo', p.pad(S4, 50, 3, .6), -24.4, 0, .7, hum=7); p.add('she waits', 'glock', p.mel(24, t4, .36, up=12, leg=.7), -26.6, .36, .7, 'lead')
        return p, dict(t60=2.4, wet=.95, dark=4700, press=2.3, bright=3.1, low=-2.2), -14.4
    return dict(hour=hour, lowdecks=lowdecks, firstcut=firstcut, saveyour=saveyour, chainwright=chainwright, chainwright2=chainwright2)
