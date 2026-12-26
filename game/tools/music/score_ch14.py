"""Music of chapter 14 (World 3, the ship First Promise), our own melodies. Same words as score.py (it imports this file at its end).
One waltz goes through the whole ship: "Supper Is at Eight". In the hall it is polite and small, a music box with a clock in it. At the table of sixty the same tune comes back in minor, with heavy feet, because it has practised for forty years.
promise = "Supper Is at Eight": D major, a waltz. A piano that nobody plays, a music box, strings that have been dusted.
sleepers = "Sixty People Who Snore": G major, a slow lullaby in six. A choir breathes in for one bar and out for the next one. The night corridor and the captain's cabin.
courses = "Eleven Courses": G major, a quick polka with pots and spoons. The galley and the trolley.
sixty, sixty2 = "The Table of Sixty", first and second part: D minor, the waltz with a heavy first step; the chairs knock on two and three. The same bars and the same speed: the player can change over on any bar line."""
from synth import num
def build(Piece, scale_v):
    def held(p, bars, n, v, size=2, gap=0.): return [(p.at(b * p.per), p.at(size * p.per - gap), num(n), v) for b in bars]
    # ===================================================================== promise
    def promise():
        p = Piece('promise', 'D', 'major', .2, 6, 'D|D|A7|D|Bm|Em|A7|D|' 'D|D|A7|Bm|G|D|A7|D|' 'G|G|D|D|Em|Em|A7sus4|A7|' 'Bm|F#m|G|D|Bm|F#m|G|A7|' 'D|D|A7|Bm|G|D|A7|D', (2, 2, 2)); A, A2, B, C, D = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        a = 'F#5:4 A5:2 | D5:4 F#5:2 | E5:2 G5:2 C#5:2 | D5:5 r:1 | B5:4 F#5:2 | G5:2 B5:2 E5:2 | C#5:2 E5:2 G5:2 | F#5:5 r:1'
        a2 = 'F#5:4 A5:2 | D6:4 A5:2 | G5:2 E5:2 C#5:2 | D5:4 B4:2 | G5:2 B5:2 D6:2 | A5:4 F#5:2 | E5:2 G5:2 C#5:2 | D5:5 r:1'
        b = 'B5:3 A5:1 G5:2 | D5:4 G5:2 | A5:3 G5:1 F#5:2 | D5:5 r:1 | G5:2 E5:2 B4:2 | E5:4 G5:2 | D5:2 E5:2 A5:2 | C#5:4 E5:2'
        c = 'D5:2 F#5:2 B5:2 | A5:4 F#5:2 | B5:2 D6:2 G5:2 | F#5:5 r:1 | D5:2 F#5:2 B5:2 | C#6:4 A5:2 | B5:2 G5:2 D5:2 | E5:2 G5:2 A5:2'
        lead = p.mel(0, a, .6, leg=.92) + p.mel(32, a2, .66, leg=.92)
        p.add('a piano that nobody plays', 'piano', lead + p.mel(16, b, .5, leg=.94), -20, -.16, .36, 'lead', hum=8); p.add('music box', 'glock', p.mel(0, a, .34, up=12, leg=.8) + p.mel(8, a2, .3, up=12, leg=.8) + p.mel(32, a2, .34, up=12, leg=.8), -26.4, .34, .6, 'lead', hum=4)
        p.add('strings that were dusted', 'strings', p.mel(8, a2, .66, leg=.97) + p.mel(32, a2, .5, leg=.97), -20.4, .14, .42, 'lead', hum=7); p.add('a reed in the pantry', 'reed', p.mel(16, b, .54, leg=.95), -22, .3, .4, 'lead', hum=7); p.add('cello', 'cello', p.mel(24, c, .64, up=-12, leg=1.0), -19.6, -.14, .4, 'lead', hum=8); p.add('small bells answer the cello', 'glock', p.mel(24, c, .2, up=12, leg=.9), -29, .4, .8, 'lead')
        p.add('soft strings', 'strings', p.pad(B, 57, 3, .36) + p.pad(C, 57, 3, .42), -25.4, .1, .5, hum=8); p.add('harp', 'harp', p.arp(every, [(2, 2, .6), (4, 3, .52)] , 45, .5, .8) + p.arp(every, [(2, 1, .4), (4, 1, .36)], 45, .44, .8), -23, .36, .4, hum=6)
        p.add('one', 'bass', p.low(every, [(0, 3.4, 'r', .86)], 31, .6), -21.6, 0, .1, hum=5)
        p.add('the clock', 'tick', p.beat(every, [(0, 80, .8), (2, 76, .4), (4, 76, .4)], .46), -29.6, -.4, .34, hum=2); p.add('a spoon', 'spoons', p.beat(range(1, 40, 2), [(4, 0, .4)], .3), -33, .46, .34, hum=3)
        p.add('two minutes to eight', 'bell', [(p.at(q * 6), 4, num(n), .5) for q, n in ((0, 'D4'), (16, 'G4'), (24, 'B3'), (32, 'D4'))], -30.4, -.3, .8)
        return p, dict(t60=2.4, wet=1.05, dark=4600, press=1.8, bright=2.5, low=-1.8), -16.4
    # ===================================================================== sleepers
    def sleepers():
        p = Piece('sleepers', 'G', 'major', .37, 6, 'G|C|G|D|Em|C|Am7|D7sus4|' 'G|Bm|C|G|Em|Am|G|D|' 'C|G|Am|Em|C|G|Am7|D', (3, 3)); A, A2, B = range(0, 8), range(8, 16), range(16, 24); every = range(24)
        a = 'D5:2 B4:1 G4:3 | C5:2 E5:1 G5:3 | D5:2 B4:1 G4:3 | A4:5 r:1 | B4:2 E5:1 G5:3 | E5:2 D5:1 C5:3 | A4:2 C5:1 E5:3 | D5:5 r:1'
        a2 = 'D5:2 B4:1 G4:3 | F#5:2 D5:1 B4:3 | E5:2 G5:1 C6:3 | B5:5 r:1 | G5:2 E5:1 B4:3 | C5:2 E5:1 A5:3 | G5:3 D5:3 | F#5:5 r:1'
        b = 'G5:3 E5:1 C5:2 | D5:2 G5:1 B5:3 | A5:3 E5:1 C5:2 | B4:5 r:1 | E5:2 G5:2 C6:2 | B5:2 A5:1 G5:3 | E5:3 C5:3 | D5:2 F#5:1 A5:3'
        p.add('music box', 'glock', p.mel(0, a, .5, leg=.9) + p.mel(8, a2, .5, leg=.9), -23.2, .2, .7, 'lead', hum=8); p.add('harp says it with her', 'harp', p.mel(0, a, .56, leg=1.0) + p.mel(8, a2, .58, leg=1.0) + p.mel(16, b, .3, leg=1.0), -21.4, -.1, .5, 'lead', hum=8)
        p.add('somebody hums', 'cello', p.mel(16, b, .54, up=-12, leg=1.02), -20.4, -.16, .5, 'lead', hum=9); p.add('low harp', 'harp', p.arp(every, [(0, 0, .7), (1, 2, .36), (2, 3, .4), (3, 1, .5), (4, 3, .36), (5, 4, .34)], 38, .42, 1.2), -24, .34, .5, hum=7)
        p.add('they breathe in', 'choir_oo', p.pad(range(0, 24, 2), 55, 3, .34), -25.6, -.34, .9, hum=10); p.add('they breathe out', 'choir_oo', p.pad(range(1, 24, 2), 50, 3, .28), -26.6, .34, .9, hum=10)
        p.add('low strings', 'cello', p.low(every, [(0, 5.8, 'r', .8)], 36, .4, 1.0), -25, .1, .4, 'counter', hum=8); p.add('the clock, two doors away', 'tick', p.beat(every, [(0, 78, .7), (3, 74, .4)], .36), -33.6, -.5, .7, hum=2)
        p.add('a board', 'drop', [(p.at(q * 6 + u), .4, num(n), .34) for q, u, n in ((3, 5, 'D5'), (7, 4, 'A4'), (11, 5, 'D5'), (15, 5, 'A4'), (19, 5, 'B4'), (23, 5, 'D5'))], -31, .4, .9)
        return p, dict(t60=3.0, wet=1.2, dark=3700, press=1.5, bright=2.0, low=-1.6), -17.4
    # ===================================================================== courses
    def courses():
        p = Piece('courses', 'G', 'major', .132, 8, 'G|G|D7|G|C|G|A7|D7|' 'G|G|D7|G|C|G|D7|G|' 'Em|Am|B7|Em|C|G|A7|D7|' 'C|G|D7|G|C|G|A7|D7|' 'G|G|D7|G|C|G|D7|G', (2, 2, 2, 2)); A, A2, B, C, D = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        a = 'D5:1 G5:1 B5:2 G5:1 B5:1 D5:2 | G5:1 B5:1 D6:2 B5:2 G5:2 | A5:1 F#5:1 D5:2 C5:2 F#5:2 | B5:2 G5:2 G5:4 | E5:1 G5:1 C6:2 G5:1 E5:1 C5:2 | D5:1 G5:1 B5:2 D6:2 B5:2 | C#6:1 A5:1 E5:2 G5:2 E5:2 | F#5:2 A5:2 D5:4'
        a2 = 'D5:1 G5:1 B5:2 G5:1 B5:1 D5:2 | G5:1 B5:1 D6:2 B5:2 G5:2 | A5:1 F#5:1 D5:2 C5:2 F#5:2 | B5:2 G5:2 G5:4 | E5:1 G5:1 C6:2 E6:2 C6:2 | B5:2 D6:2 G5:4 | A5:1 F#5:1 D5:2 C6:2 A5:2 | G5:2 B5:2 G5:4'
        b = 'E5:2 G5:1 B5:1 E6:2 B5:2 | C6:2 A5:1 E5:1 A5:4 | B5:2 F#5:1 D#5:1 B4:2 D#5:2 | E5:2 G5:2 E5:4 | G5:2 E5:1 C5:1 G5:4 | B5:2 G5:1 D5:1 B5:4 | A5:2 C#6:2 E6:2 C#6:2 | D6:2 A5:2 F#5:4'
        c = 'G5:3 E5:1 C5:4 | B5:3 G5:1 D5:4 | A5:3 F#5:1 D5:4 | B5:3 A5:1 G5:4 | E5:2 G5:2 C6:4 | D5:2 G5:2 B5:4 | E5:2 A5:2 C#6:4 | D6:2 C6:2 A5:4'
        p.add('the trolley', 'reed', p.mel(0, a, .74, leg=.72) + p.mel(8, a2, .78, leg=.72) + p.mel(32, a2, .8, leg=.72), -20, -.16, .2, 'lead', hum=4); p.add('eleven lids', 'glock', p.mel(8, a2, .24, up=12, leg=.6) + p.mel(32, a2, .28, up=12, leg=.6), -28.4, .4, .4, 'lead')
        p.add('a small whistle in the steam', 'whistle', p.mel(16, b, .66, leg=.78) + p.mel(32, a2, .3, up=12, leg=.7), -21, .2, .3, 'lead', hum=4); p.add('fiddle from the pantry', 'strings', p.mel(24, c, .7, leg=.9), -20.4, .1, .28, 'lead', hum=5)
        p.add('squeeze box', 'squeeze', p.arp(every, [(2, 1, .8), (2, 2, .7), (6, 1, .7), (6, 2, .6)], 55, .5, .1), -24, .34, .2, hum=3); p.add('lute', 'lute', p.arp(every, [(2, 3, .6), (3, 2, .3), (6, 3, .56), (7, 1, .3)], 50, .5, .3), -25, -.36, .2, hum=4)
        p.add('two feet', 'bass', p.low(every, [(0, 1.7, 'r', 1), (4, 1.7, 'f', .86)], 31, .78, .8), -20, 0, .06, hum=3); p.add('kitchen drum', 'frame', p.beat(every, [(0, 0, 1), (4, 1, .7), (6, 2, .4)], .56), -24.4, -.08, .18, hum=3)
        p.add('spoons', 'spoons', p.beat(every, [(2, 0, .8), (3, 1, .34), (6, 0, .7), (7, 1, .44)], .56), -27, .42, .22, hum=2); p.add('a pot', 'anvil', p.beat(range(3, 40, 4), [(4, 74, .7, 1), (6, 79, .5, 1)], .5), -31, -.4, .3, hum=3)
        p.add('strings', 'strings', p.pad(B, 55, 3, .42) + p.pad(C, 55, 3, .4), -26, .14, .4, hum=6)
        return p, dict(t60=1.5, wet=.75, dark=5000, press=2.2, bright=3.0, low=-2.0), -15.6
    # ===================================================================== the Table of Sixty
    U = .17; CH = 'Dm|Dm|A7|Dm|Bb|Gm|A7|Dm|' 'Dm|Dm|A7|Bb|Gm|Dm|A7|Dm|' 'Gm|Gm|Dm|Dm|Bb|Bb|A7sus4|A7|' 'Bb|F|Gm|Dm|Bb|F|Gm|A7|' 'Gm|A7|Dm|Bb|Gm|A7|A7sus4|A7|' 'Dm|Dm|A7|Bb|Gm|Dm|A7|Dm'
    R = range(48); S1, S2, S3, S4, S5, S6 = [range(i * 8, i * 8 + 8) for i in range(6)]
    t1 = 'F5:4 A5:2 | D5:4 F5:2 | E5:2 G5:2 C#5:2 | D5:5 r:1 | Bb5:4 F5:2 | G5:2 Bb5:2 D5:2 | C#5:2 E5:2 G5:2 | F5:5 r:1'
    t2 = 'F5:4 A5:2 | D6:4 A5:2 | G5:2 E5:2 C#5:2 | D5:4 Bb4:2 | G5:2 Bb5:2 D6:2 | A5:4 F5:2 | E5:2 G5:2 C#5:2 | D5:5 r:1'
    t3 = 'Bb5:3 A5:1 G5:2 | D5:4 G5:2 | A5:3 G5:1 F5:2 | D5:5 r:1 | D5:2 F5:2 Bb5:2 | D6:4 Bb5:2 | D6:2 E5:2 A5:2 | C#5:4 E5:2'
    t4 = 'D5:2 F5:2 Bb5:2 | C6:4 A5:2 | Bb5:2 D6:2 G5:2 | F5:5 r:1 | D5:2 F5:2 Bb5:2 | C6:4 F6:2 | D6:2 Bb5:2 G5:2 | E5:2 G5:2 A5:2'
    run = 'G4:1 Bb4:1 D5:1 G5:1 D5:1 Bb4:1 | A4:1 C#5:1 E5:1 A5:1 E5:1 C#5:1 | D5:1 F5:1 A5:1 D6:1 A5:1 F5:1 | D5:1 F5:1 Bb5:1 D6:1 Bb5:1 F5:1 | G5:1 Bb5:1 D6:1 G6:1 D6:1 Bb5:1 | A5:1 C#6:1 E6:1 A6:1 E6:1 C#6:1 | D6:1 A5:1 E5:1 D5:1 E5:1 A5:1 | C#5:1 E5:1 G5:1 A5:1 C#6:1 E6:1'
    low1 = 'D4:6 | F4:6 | E4:6 | D4:6 | Bb3:6 | G3:6 | A3:6 | D4:5 r:1'
    low5 = 'G3:6 | A3:6 | D4:6 | Bb3:6 | G3:6 | A3:6 | A3:6 | A3:5 r:1'
    def base(p, big):
        p.add('one, very heavy', 'bass', p.low(R, [(0, 3.2, 'r', 1)], 28, .9, .95), -19.4, 0, .06, hum=3); p.add('cello', 'cello', p.low(R, [(0, 1.6, 'r', 1)] + ([(2, 1.2, 'f', .6), (4, 1.2, 'f', .6)] if big else []), 38, .78 + .06 * big, .92), -21.4, -.22, .2, 'counter', hum=4)
        p.add('two, three', 'spicc', p.arp(R, [(2, 1, .8), (2, 2, .7), (4, 1, .74), (4, 2, .64)] + ([(3, 3, .4), (5, 3, .44)] if big else []), 55, .58 + .08 * big, .12), -23.8 + big, .3, .22, hum=3)
        p.add('taiko', 'taiko', p.beat(R, [(0, 30, 1, 1)] + ([(4, 36, .4, 1)] if big else []), .86) + p.beat([7, 15, 23, 31, 39, 47], [(2, 38, .6, 1), (3, 38, .5, 1), (4, 40, .8, 1), (5, 40, .9, 1)], .82), -20.4, 0, .28, hum=3)
        p.add('sixty chairs', 'tom', p.beat(R, [(2, 50, .5, 1), (4, 48, .46, 1)], .56 + .1 * big), -26.4, -.38, .3, hum=3); p.add('knives and forks', 'spoons', p.beat(R, [(2, 0, .6), (4, 0, .5)] + ([(3, 1, .3), (5, 1, .36)] if big else []), .5), -28.4, .44, .24, hum=2)
        p.add('two minutes to eight', 'bell', [(p.at(q * 6), 3.6, num('D4') if q % 16 else num('D3'), .7) for q in (0, 8, 16, 24, 32, 40)], -27.6, .3, .6); p.add('the clock', 'tick', p.beat(R, [(0, 82, .7), (2, 78, .4), (4, 78, .4)], .44), -31, -.44, .3, hum=2)
        p.add('it pulls the cloth', 'swell', [(p.at(q * 6 + 2), p.at(4), 64, .55) for q in (7, 15, 23, 31, 39, 47)], -30, 0, .16, hum=0)
    def sixty():
        p = Piece('sixty', 'D', 'harm', U, 6, CH, (2, 2, 2)); base(p, 0)
        p.add('strings', 'strings', p.mel(0, t1, .8, leg=.95) + p.mel(8, t2, .84, leg=.95) + p.mel(24, t4, .84, leg=.97) + p.mel(32, run, .66, leg=.8) + p.mel(40, t2, .86, leg=.95) + p.pad(S3, 53, 3, .4), -19.4, .14, .3, 'lead', hum=4, eq=[(2600, 2, 1)])
        p.add('a very polite reed', 'reed', p.mel(16, t3, .76, leg=.9), -20.2, -.16, .3, 'lead', hum=4); p.add('horn', 'horn', p.mel(8, low1, .5, leg=1.0) + p.mel(32, low5, .6, leg=1.0) + p.mel(40, t2, .66, up=-12, leg=.92), -20.6, -.1, .4, 'lead', hum=5)
        p.add('music box, still polite', 'glock', p.mel(0, t1, .26, up=12, leg=.7) + p.mel(16, t3, .24, up=12, leg=.7), -27.8, .4, .6, 'lead'); p.add('piano', 'piano', p.arp(S4, [(0, 0, .8), (1, 2, .4), (2, 3, .56), (3, 4, .4), (4, 3, .5), (5, 2, .4)], 45, .5, .5), -24, -.34, .28, hum=5)
        return p, dict(t60=2.4, wet=.95, dark=4600, press=2.2, bright=3.0, low=-2.2), -14.8
    def sixty2():
        p = Piece('sixty2', 'D', 'harm', U, 6, CH, (2, 2, 2)); base(p, 1)
        p.add('strings', 'strings', p.mel(0, t1, .92, leg=.95) + p.mel(8, t2, .96, leg=.95) + p.mel(16, t3, .9, leg=.92) + p.mel(24, t4, .96, leg=.97) + p.mel(32, run, .84, leg=.8) + p.mel(40, t2, 1.0, leg=.95), -18.8, .16, .3, 'lead', eq=[(2600, 2, 1)])
        p.add('sixty voices', 'choir_ah', p.pad(S2, 57, 3, .5) + p.pad(S4, 57, 3, .56) + p.pad(S5, 57, 3, .56) + p.pad(S6, 57, 3, .6), -22.4, 0, .56, hum=6); p.add('horns', 'horn', p.mel(0, t1, .84, up=-12, leg=.92) + p.mel(8, low1, .66, leg=1.0) + p.mel(16, t3, .7, up=-12, leg=.9) + p.mel(24, t4, .7, up=-12, leg=.95) + p.mel(32, low5, .76, leg=1.0) + p.mel(40, t2, .9, up=-12, leg=.92), -19.4, -.14, .4, 'lead', hum=4)
        p.add('music box, too fast', 'glock', p.mel(32, run, .24, up=12, leg=.6) + p.mel(40, t2, .3, up=12, leg=.7), -28, .42, .5, 'lead'); p.add('whistle', 'whistle', p.mel(16, t3, .4, up=12, leg=.9) + p.mel(24, t4, .4, leg=.94), -25, .34, .4, 'lead', hum=5)
        return p, dict(t60=2.4, wet=.95, dark=4700, press=2.3, bright=3.1, low=-2.2), -14.4
    return dict(promise=promise, sleepers=sleepers, courses=courses, sixty=sixty, sixty2=sixty2)
