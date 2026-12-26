"""Music of chapter 13 (World 3, the Listeners), our own melodies. Same words as score.py (it imports this file at its end).
The choir on the reef has held one A for forty years. This A is in every piece: far away in the first two, all the time in the last ones. The chords move round it, the note never moves.
reef = "Say It Again": A dorian, a light four with a skip. Stones ring a short call, and the other side of the reef gives it back half a bar later. In the fourth part the two sides quarrel: the answer comes back upside down.
moss = "The Door Nobody Oils": D major, a slow three. The chapel: a reed, a harp, one far choir.
tuesday = "A Storm in a Washtub": D minor, a six that stamps. A very small storm that wants to be a big one: low reed, squeeze box, drops.
heldnote, heldnote2 = "The Held Note", first and second part: A minor, a four that cannot stop. The choir sings the A; at the end of every eight bars it takes half a breath. The same bars and the same speed: the player can change over on any bar line."""
from synth import num
def build(Piece, scale_v):
    def echo(p, notes, u, f=.5): return [(t + p.at(u), d, m, v * f) for t, d, m, v in notes]                        # the same notes again, u units later
    def held(p, bars, n, v, size=2, gap=0.): return [(p.at(b * p.per), p.at(size * p.per - gap), num(n), v) for b in bars]   # the one note
    # ===================================================================== reef
    def reef():
        p = Piece('reef', 'A', 'dorian', .152, 8, 'Am|D|Am|D|F|C|Dm|Am|' 'Am|D|F|C|Dm|Am|Em|Am|' 'F|C|Dm|Am|F|C|D|D|' 'Dm|Am|F|C|Dm|F|Em|Am|' 'Am|D|Am|D|F|C|Dm|Am', (3, 3, 2)); A, A2, B, C, D = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        a = 'A4:1 C5:1 E5:2 r:4 | F#5:1 E5:1 D5:2 r:4 | C5:1 E5:1 A5:2 r:4 | F#5:2 D5:1 A4:1 r:4 | A5:1 G5:1 F5:2 r:4 | E5:2 G5:2 r:4 | F5:1 E5:1 D5:2 r:4 | E5:1 C5:1 A4:2 r:4'
        a2 = 'A4:1 C5:1 E5:2 r:4 | F#5:1 A5:1 D6:2 r:4 | C6:1 A5:1 F5:2 r:4 | G5:2 E5:2 r:4 | A5:1 F5:1 D5:2 r:4 | E5:1 A5:1 C6:2 r:4 | B5:1 G5:1 E5:2 r:4 | A5:3 r:5'
        b = 'C5:3 F5:3 A5:2 | G5:5 E5:3 | F5:3 A5:3 D6:2 | C6:5 A5:3 | A5:3 C6:3 A5:2 | G5:3 E5:3 C5:2 | D5:3 F#5:3 A5:2 | A5:6 r:2'
        left = 'D5:1 F5:1 A5:2 r:4 | C5:1 E5:1 A5:2 r:4 | F5:1 A5:1 C6:2 r:4 | E5:1 G5:1 C6:2 r:4 | D5:1 F5:1 A5:2 r:4 | C6:1 A5:1 F5:2 r:4 | B5:1 G5:1 E5:2 r:4 | A4:4 r:4'
        right = 'r:4 A5:1 F5:1 D5:2 | r:4 A5:1 E5:1 C5:2 | r:4 C6:1 A5:1 F5:2 | r:4 C6:1 G5:1 E5:2 | r:4 A5:1 F5:1 D5:2 | r:4 F5:1 A5:1 C6:2 | r:4 E5:1 G5:1 B5:2 | r:4 C5:4'
        call = p.mel(0, a, .66, leg=.9) + p.mel(8, a2, .7, leg=.9) + p.mel(32, a, .7, leg=.9)
        p.add('stones on this side', 'piano', call, -19.6, -.42, .26, 'lead', hum=5); p.add('they shine', 'glock', [(t, d, m + 12, v * .4) for t, d, m, v in call], -28.5, -.36, .5, 'lead')
        p.add('stones on the other side', 'glock', echo(p, call, 4, .62), -25.4, .62, .95, 'lead'); p.add('the other side, low', 'harp', echo(p, call, 4, .6), -24.4, .56, .8, 'lead', hum=6)
        p.add('one who whistles anyway', 'whistle', p.mel(16, b, .64, leg=.95), -20.8, .04, .42, 'lead', hum=6)
        p.add('left mouth', 'reed', p.mel(24, left, .68, leg=.84), -20.6, -.56, .3, 'lead', hum=5); p.add('right mouth', 'squeeze', p.mel(24, right, .62, leg=.84), -21.6, .56, .3, 'lead', hum=5)
        p.add('strings', 'strings', p.pad(A2, 57, 3, .34) + p.pad(B, 57, 3, .46) + p.pad(C, 55, 3, .36) + p.pad(D, 57, 3, .4), -24.6, .1, .4, hum=6)
        p.add('lute', 'lute', p.arp(every, [(0, 0, .8), (1, 2, .36), (3, 1, .66), (4, 3, .36), (6, 2, .56), (7, 1, .32)], 45, .5, .46), -23.8, -.2, .22, hum=5)
        p.add('bass', 'bass', p.low(every, [(0, 2.6, 'r', 1), (3, 2.4, 'f', .74), (6, 1.6, 'r', .7)], 31, .66), -21, 0, .08, hum=4)
        p.add('the note, very far', 'choir_oo', held(p, range(0, 40, 2), 'A3', .4), -31, .2, 1.0, hum=9)
        p.add('hands on a box', 'frame', p.beat(every, [(0, 0, 1), (3, 1, .62), (6, 2, .5), (7, 2, .24)], .54), -24.4, -.08, .22, hum=4)
        p.add('shells', 'shaker', p.beat(every, [(i, 0, (.5, .2, .34, .46, .2, .34, .42, .28)[i]) for i in range(8)], .34), -32.6, .4, .3, hum=2)
        p.add('drops', 'drop', [(p.at(q * 8 + u), .3, num(n), .4) for q, u, n in ((3, 6, 'A5'), (7, 5, 'E5'), (11, 6, 'G5'), (15, 4, 'E5'), (19, 5, 'A5'), (23, 6, 'F#5'), (31, 6, 'E5'), (39, 6, 'A5'))], -28, .3, .9)
        return p, dict(t60=2.4, wet=1.0, dark=4900, press=2.0, bright=2.9, low=-1.9), -15.9
    # ===================================================================== moss
    def moss():
        p = Piece('moss', 'D', 'major', .42, 6, 'D|A|Bm|F#m|G|D|Em7|A7sus4|' 'D|F#m|G|D|Bm|F#m|G|A|' 'G|D|Em|Bm|G|D|A7sus4|A', (3, 3)); A, A2, B = range(0, 8), range(8, 16), range(16, 24); every = range(24)
        a = 'D5:2 E5:1 F#5:3 | E5:4 C#5:2 | D5:2 F#5:1 B5:3 | A5:5 r:1 | B5:2 A5:1 G5:3 | F#5:4 D5:2 | E5:2 G5:1 F#5:1 E5:2 | E5:5 r:1'
        a2 = 'D5:2 E5:1 F#5:3 | A5:4 F#5:2 | B5:2 D6:2 B5:2 | A5:4 F#5:2 | D5:2 F#5:1 B5:3 | A5:4 F#5:2 | G5:2 F#5:1 D5:3 | E5:5 r:1'
        b = 'B5:3 A5:1 G5:2 | D5:2 E5:1 A5:3 | G5:3 F#5:1 E5:2 | D5:5 r:1 | B4:2 D5:2 G5:2 | F#5:2 E5:1 D5:3 | D5:4 E5:2 | C#5:5 r:1'
        p.add('a voice that is not used to it', 'reed', p.mel(0, a, .56, leg=1.0) + p.mel(8, a2, .6, leg=1.0), -20.4, -.1, .5, 'lead', hum=8)
        p.add('cello says it too', 'cello', p.mel(16, b, .6, up=-12, leg=1.02), -19.8, -.14, .44, 'lead', hum=8); p.add('small bells', 'glock', p.mel(16, b, .24, up=12, leg=1.0) + p.mel(8, a2, .18, up=12, leg=1.0), -28, .26, .85, 'lead')
        p.add('harp', 'harp', p.arp(every, [(0, 0, .8), (1, 1, .42), (2, 2, .52), (3, 3, .58), (4, 2, .4), (5, 4, .4)], 40, .46, 1.2), -22.4, .34, .46, hum=7)
        p.add('low strings', 'cello', p.low(every, [(0, 5.8, 'r', .8)], 38, .42, 1.0), -24.4, .16, .4, 'counter', hum=8); p.add('strings', 'strings', p.pad(A2, 57, 3, .34) + p.pad(B, 57, 3, .42), -25, .12, .5, hum=8)
        p.add('the note behind the door', 'choir_oo', held(p, range(0, 24, 2), 'A3', .5) + held(p, range(8, 24, 2), 'A4', .3), -27.5, 0, .95, hum=11)
        p.add('water in the wall', 'drop', [(p.at(q * 6 + u), .4, num(n), .4) for q, u, n in ((1, 4, 'E5'), (4, 5, 'D5'), (9, 5, 'A5'), (13, 4, 'F#5'), (18, 5, 'B5'), (22, 4, 'E5'))], -29, -.4, .9)
        return p, dict(t60=3.4, wet=1.3, dark=3900, press=1.6, bright=2.2, low=-1.6), -17
    # ===================================================================== tuesday
    def tuesday():
        p = Piece('tuesday', 'D', 'harm', .152, 6, 'Dm|Dm|Gm|Dm|Bb|F|A7|Dm|' 'Dm|C|Bb|F|Gm|Dm|A7|A7|' 'F|C|Gm|Dm|Bb|F|Gm|A7|' 'Dm|Dm|Gm|Dm|Bb|A7|Dm|Dm|' 'Gm|Dm|Gm|Dm|Bb|F|A7sus4|A7|' 'Dm|Dm|Gm|Dm|Bb|A7|Dm|Dm', (3, 3)); S1, S2, S3, S4, S5, S6 = [range(i * 8, i * 8 + 8) for i in range(6)]; every = range(48)
        a = 'D4:1 F4:1 A4:1 D5:2 A4:1 | F4:2 A4:1 D4:3 | G4:1 Bb4:1 D5:1 G5:2 D5:1 | F5:2 E5:1 D5:3 | D5:1 Bb4:1 F4:1 Bb4:3 | C5:1 A4:1 F4:1 A4:3 | C#5:1 E5:1 G5:1 A5:2 G5:1 | F5:2 E5:1 D5:3'
        a2 = 'D5:1 A4:1 D5:1 F5:3 | E5:1 C5:1 E5:1 G5:3 | F5:1 D5:1 F5:1 Bb5:3 | A5:1 F5:1 A5:1 C6:3 | Bb5:2 A5:1 G5:3 | A5:2 F5:1 D5:3 | E5:1 G5:1 A5:1 C#6:3 | A5:3 r:3'
        b = 'A5:1 C6:1 A5:1 F5:3 | G5:1 E5:1 G5:1 C6:3 | Bb5:1 D6:1 Bb5:1 G5:3 | A5:1 F5:1 A5:1 D6:3 | D6:1 Bb5:1 F5:1 D5:3 | C6:1 A5:1 F5:1 C5:3 | Bb5:1 G5:1 D5:1 Bb4:3 | A4:1 C#5:1 E5:1 A5:3'
        c = 'D4:1 F4:1 A4:1 D5:2 A4:1 | F4:2 A4:1 D4:3 | G4:1 Bb4:1 D5:1 G5:2 D5:1 | F5:2 E5:1 D5:3 | F5:1 D5:1 Bb4:1 F5:3 | E5:1 C#5:1 A4:1 E5:3 | D5:1 F5:1 A5:1 D6:3 | D5:3 r:3'
        d = 'Bb4:1 r:1 D5:1 G5:3 | A4:1 r:1 D5:1 F5:3 | Bb4:1 r:1 D5:1 G5:2 A5:1 | F5:3 D5:3 | D5:1 F5:1 Bb5:1 D6:3 | C6:2 A5:1 F5:3 | E5:3 D5:3 | C#5:3 E5:3'
        p.add('it stamps', 'reed', p.mel(0, a, .78, leg=.8) + p.mel(24, c, .8, leg=.8) + p.mel(40, c, .84, leg=.8), -19.8, -.12, .2, 'lead', hum=4); p.add('it stamps, below', 'horn', p.mel(0, a, .56, up=-12, leg=.7) + p.mel(40, c, .7, up=-12, leg=.7), -22.6, .1, .24, 'lead', hum=4)
        p.add('squeeze box', 'squeeze', p.mel(8, a2, .7, leg=.84) + p.mel(32, d, .66, leg=.9) + p.mel(40, c, .5, up=12, leg=.8), -21, .24, .24, 'lead', hum=5)
        p.add('rain runs away', 'whistle', p.mel(16, b, .66, leg=.82), -21.2, -.24, .34, 'lead', hum=4); p.add('drops', 'glock', p.mel(16, b, .22, up=12, leg=.7) + p.mel(32, d, .2, up=12, leg=.7), -28.4, .4, .5, 'lead')
        p.add('short strings', 'spicc', p.arp(every, [(1, 1, .7), (2, 2, .6), (4, 1, .7), (5, 2, .6)], 55, .56, .12), -24.4, .3, .2, hum=4)
        p.add('two big feet', 'bass', p.low(every, [(0, 1.7, 'r', 1), (3, 1.5, 'f', .8)], 26, .84, .8), -19.6, 0, .06, hum=4); p.add('cello', 'cello', p.low(every, [(0, 1.4, 'r', .9), (3, 1.2, 'f', .7)], 38, .6, .8), -23.4, -.24, .18, 'counter', hum=4)
        p.add('small thunder', 'taiko', p.beat(every, [(0, 32, .8, 1), (3, 36, .5, 1)], .7) + p.beat([7, 15, 23, 31, 39, 47], [(3, 34, .5, 1), (4, 36, .7, 1), (4.5, 36, .6, 1), (5, 38, .9, 1), (5.5, 38, .7, 1)], .8), -21.8, 0, .3, hum=3)
        p.add('wash tub', 'tom', p.beat(range(1, 48, 2), [(4, 45, .5, 1), (5, 43, .6, 1)], .6), -27, -.34, .28, hum=3); p.add('spoons', 'spoons', p.beat(every, [(1, 1, .4), (2, 0, .5), (4, 1, .4), (5, 0, .56)], .46), -28.8, .42, .24, hum=2)
        p.add('it breathes in', 'swell', [(p.at(q * 6), p.at(6), 62, .5) for q in (7, 23, 39)], -31, 0, .2, hum=0)
        return p, dict(t60=1.7, wet=.8, dark=4800, press=2.2, bright=3.0, low=-2.1), -15.2
    # ===================================================================== the Held Note
    U = .136; CH = 'Am|F|Dm|Am|F|D|Em|Am|' 'F|C|Dm|Am|F|Dm|Esus4|Em|' 'Dm|Am|Dm|Am|F|C|Bm7|Em|' 'F|G|Am|C|F|G|Dm|Em|' 'Am|F|Dm|Am|F|D|Em|Am'
    R = range(40); S1, S2, S3, S4, S5 = [range(i * 8, i * 8 + 8) for i in range(5)]
    t1 = 'A4:3 C5:3 E5:2 | F5:5 C5:3 | D5:3 F5:3 A5:2 | E5:2 D5:1 C5:5 | A4:3 C5:3 F5:2 | F#5:3 A5:3 D5:2 | E5:3 G5:3 B5:2 | A5:6 r:2'
    t2 = 'C6:3 A5:3 F5:2 | G5:3 E5:3 C5:2 | F5:3 A5:3 D6:2 | C6:5 A5:3 | A5:3 C6:3 F5:2 | D6:3 A5:3 F5:2 | E5:3 A5:3 B5:2 | B5:3 G5:3 E5:2'
    run = 'D5:1 F5:1 A5:1 D6:1 A5:1 F5:1 A5:1 F5:1 | C5:1 E5:1 A5:1 C6:1 A5:1 E5:1 A5:1 E5:1 | D5:1 F5:1 A5:1 D6:1 A5:1 F5:1 A5:1 F5:1 | E5:1 A5:1 C6:1 E6:1 C6:1 A5:1 C6:1 A5:1 | C5:1 F5:1 A5:1 C6:1 A5:1 F5:1 A5:1 F5:1 | C5:1 E5:1 G5:1 C6:1 G5:1 E5:1 G5:1 E5:1 | B4:1 D5:1 F#5:1 B5:1 F#5:1 D5:1 F#5:1 D5:1 | B4:1 E5:1 G5:1 B5:1 G5:1 E5:1 B5:2'
    home = 'C5:3 F5:3 A5:2 | B5:5 G5:3 | C6:3 E5:3 A5:2 | G5:5 E5:3 | A5:3 C6:3 F6:2 | D6:3 B5:3 G5:2 | F5:3 A5:3 D6:2 | B5:5 r:3'
    low = 'A3:8 | C4:8 | D4:8 | C4:8 | A3:8 | D4:8 | B3:8 | B3:6 r:2'
    def base(p, big):
        p.add('cello', 'cello', p.low(R, [(0, 1.6, 'r', 1), (2, .8, 'r', .6), (3, 1.6, 'f', .8), (5, .8, 'r', .6), (6, 1.6, 'r', .8)], 38, .76 + .08 * big, .92), -21, -.22, .2, 'counter', hum=4)
        p.add('bass', 'bass', p.low(R, [(0, 2.7, 'r', 1), (3, 2.6, 'f', .76), (6, 1.7, 'r', .8)], 28, .8, .95), -20, 0, .05, hum=3)
        p.add('steps of stone', 'spicc', p.arp(R, [(i / 2, (0, 2, 1, 3, 2, 4, 1, 3, 0, 2, 1, 3, 2, 4, 3, 1)[i], 1 if i in (0, 6, 12) else .44) for i in range(16)] if big else [(i, (0, 1, 2, 3, 2, 1, 3, 2)[i], 1 if i in (0, 3, 6) else .5) for i in range(8)], 53, .52 + .1 * big, .1), -25 + big, .32, .22, hum=3)
        p.add('taiko', 'taiko', p.beat(R, [(0, 30, 1, 1), (3, 34, .66, 1), (6, 32, .74, 1)] + ([(5, 38, .4, 1), (7, 38, .44, 1)] if big else []), .82) + p.beat([7, 15, 23, 31, 39], [(4, 38, .66, 1), (5, 40, .8, 1), (7, 40, .94, 1)], .82), -20.6, 0, .28, hum=3)
        p.add('stones', 'tom', p.beat(range(1, 40, 2), [(3, 43, .5, 1), (5, 41, .54, 1), (7, 41, .62, 1)], .58 + .1 * big), -26, -.36, .3, hum=3)
        p.add('the stage rings', 'bell', [(p.at(q * 8), 3.6, num('A4') if q % 16 else num('A3'), .7) for q in (0, 8, 16, 24, 32)], -28, .3, .6)
        p.add('half a breath', 'swell', [(p.at(q * 8 + 4), p.at(4), 66, .55) for q in (7, 15, 23, 31, 39)], -30, 0, .16, hum=0)
    def heldnote():
        p = Piece('heldnote', 'A', 'minor', U, 8, CH, (3, 3, 2)); base(p, 0)
        p.add('the one note', 'choir_ah', [x for q in range(0, 40, 8) for x in held(p, [q], 'A4', .62, 8, 1.5) + held(p, [q], 'A3', .5, 8, 1.5)], -20.6, 0, .6, 'counter', hum=6)
        p.add('strings', 'strings', p.mel(8, t2, .84, leg=.97) + p.mel(16, run, .64, leg=.8) + p.mel(24, home, .82, leg=.98) + p.pad(S1, 53, 3, .42) + p.pad(S5, 53, 3, .48), -19.6, .14, .32, 'lead', hum=4, eq=[(2600, 2, 1)])
        p.add('Anselm, below', 'horn', p.mel(0, t1, .8, up=-12, leg=.95) + p.mel(32, t1, .84, up=-12, leg=.95) + p.mel(16, low, .56, leg=1.0), -19.8, -.12, .44, 'lead', hum=5)
        p.add('a boy, in the wrong places', 'whistle', p.mel(0, 'r:8 | r:8 | r:8 | r:5 E5:1 G5:1 E5:1 | r:8 | r:8 | r:8 | r:4 C6:1 A5:1 E5:2', .5, leg=.8) + p.mel(24, home, .4, leg=.95), -23.4, .4, .5, 'lead', hum=5)
        return p, dict(t60=2.8, wet=1.05, dark=4500, press=2.2, bright=3.0, low=-2.2), -14.7
    def heldnote2():
        p = Piece('heldnote2', 'A', 'minor', U, 8, CH, (3, 3, 2)); base(p, 1)
        p.add('low row', 'choir', [x for q in range(0, 40, 8) for x in held(p, [q], 'A3', .66, 8, 1.5)], -22, -.4, .5, 'counter', hum=6); p.add('middle row', 'choir_ah', [x for q in range(0, 40, 8) for x in held(p, [q], 'A4', .7, 8, 1.5)], -20.8, 0, .55, 'counter', hum=6); p.add('high row', 'choir_ah', [x for q in range(8, 40, 8) for x in held(p, [q], 'A5', .5, 8, 1.5)], -23.6, .4, .6, 'counter', hum=6)
        p.add('strings', 'strings', p.mel(0, t1, .84, leg=.96) + p.mel(8, t2, .94, leg=.97) + p.mel(16, run, .84, leg=.8) + p.mel(24, home, .95, leg=.98) + p.mel(32, t1, .92, leg=.96), -18.8, .16, .3, 'lead', eq=[(2600, 2, 1)])
        p.add('horns', 'horn', p.mel(0, t1, .86, up=-12, leg=.95) + p.mel(8, low, .66, leg=1.0) + p.mel(16, low, .7, leg=1.0) + p.mel(24, home, .7, up=-12, leg=.97) + p.mel(32, t1, .92, up=-12, leg=.95), -19.2, -.14, .4, 'lead', hum=4)
        p.add('a boy, everywhere', 'whistle', p.mel(8, t2, .42, leg=.95) + p.mel(32, t1, .5, up=12, leg=.9), -24.4, .36, .46, 'lead', hum=6); p.add('glass', 'glock', p.mel(24, home, .34, up=12, leg=1.0) + p.mel(16, run, .2, up=12, leg=.7), -28.8, .42, .6, 'lead')
        return p, dict(t60=2.6, wet=.96, dark=4700, press=2.4, bright=3.3, low=-2.4), -14.2
    return dict(reef=reef, moss=moss, tuesday=tuesday, heldnote=heldnote, heldnote2=heldnote2)
