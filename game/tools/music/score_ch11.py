"""Music of chapter 11 (World 3, Tarpaulin, the town of sixty tied ships), our own melodies. Same words as score.py (it imports this file at its end).
sails = "Washing Day": A major, a swinging six. The town: a concertina leads, everybody claps on the beat that the deck gives them.
lamps = "One Window": G major, a slow three. Lamp Lane and the warm folds of the sail: a piano, a music box and a kettle that is nearly hot.
mainsail, mainsail2 = "Nobody Falls", first and second part: F minor, a rolling six like waves in cloth. It is the tune of the town (first bar: up to the third and back), but afraid. In the second part the concertina of the town plays against it. The same bars and the same speed: the player can change over on any bar line."""
from synth import num
def build(Piece, scale_v):
    # ===================================================================== sails
    def sails():
        p = Piece('sails', 'A', 'major', .204, 6, 'A|E|F#m|D|A|E|D|E|' 'A|E|F#m|D|A|E|A|A|' 'D|A|E|F#m|D|A|Bm|E|' 'D|A|E|F#m|D|E|A|A|' 'F#m|C#m|D|A|Bm|F#m|E|E', (3, 3)); A, A2, B, B2, C = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        a = 'E5:2 A5:1 C#6:2 A5:1 | B5:2 G#5:1 E5:3 | F#5:2 A5:1 C#6:2 B5:1 | A5:2 F#5:1 D5:3 | E5:2 A5:1 C#6:2 E6:1 | D6:1 C#6:1 B5:1 G#5:3 | F#5:2 A5:1 D6:2 C#6:1 | B5:5 r:1'
        a2 = 'E5:2 A5:1 C#6:2 A5:1 | B5:2 G#5:1 E5:3 | F#5:2 A5:1 C#6:2 B5:1 | A5:2 F#5:1 D6:3 | C#6:2 B5:1 A5:2 C#6:1 | B5:2 A5:1 G#5:2 B5:1 | A5:3 C#6:1 B5:2 | A5:5 r:1'
        b = 'F#5:3 A5:3 | E5:3 C#5:3 | G#5:3 B5:3 | A5:4 F#5:2 | D6:3 A5:3 | C#6:3 A5:3 | B5:2 C#6:1 D6:2 B5:1 | G#5:5 r:1'
        b2 = 'F#5:3 A5:3 | E5:3 A5:3 | B5:3 E6:3 | C#6:4 A5:2 | D6:2 C#6:1 B5:2 A5:1 | B5:2 A5:1 G#5:3 | A5:5 r:1 | A5:3 E5:3'
        c = 'C#5:2 F#5:1 A5:3 | G#5:2 E5:1 C#5:3 | D5:2 F#5:1 A5:3 | C#6:2 A5:1 E5:3 | B4:2 D5:1 F#5:3 | A5:2 F#5:1 C#5:3 | E5:2 G#5:1 B5:3 | E6:3 D6:1 B5:2'
        p.add('concertina', 'squeeze', p.mel(0, a, .7, leg=.88) + p.mel(8, a2, .74, leg=.88) + p.mel(32, 'r:3 A4:3 | r:3 G#4:3 | r:3 F#4:3 | r:3 E4:3 | r:3 F#4:3 | r:3 C#4:3 | r:3 G#4:3 | r:3 G#4:3', .5, leg=.8), -19.8, -.12, .28, 'lead', hum=6)
        p.add('whistle', 'whistle', p.mel(8, a2, .5, leg=.86) + p.mel(24, b2, .56, leg=.92), -23.4, .3, .4, 'lead', hum=6)
        p.add('strings', 'strings', p.mel(16, b, .72, leg=.97) + p.mel(24, b2, .76, leg=.97), -19.8, .14, .34, 'lead', hum=6, eq=[(2600, 2, 1)])
        p.add('one calls', 'reed', p.mel(32, c, .72, leg=.92), -20, .06, .4, 'lead', hum=6)
        p.add('and all answer', 'choir_ah', p.pad(C, 57, 3, .52), -24.6, 0, .5, hum=8)
        p.add('cittern', 'cittern', p.arp(every, [(0, 0, .85), (1, 2, .4), (2, 3, .5), (3, 1, .75), (4, 3, .42), (5, 2, .5)], 45, .56, .5), -23.4, .36, .2, hum=4)
        p.add('lute on two', 'lute', p.arp(every, [(2, 2, .5), (2, 3, .45), (5, 2, .55), (5, 3, .5)], 52, .5, .5), -25.5, -.36, .22, hum=4)
        p.add('bass', 'bass', p.low(every, [(0, 1.8, 'r', 1), (3, 1.8, 'f', .78)], 31, .7), -20.6, 0, .07, hum=4)
        p.add('cello', 'cello', p.pad(B, 48, 2, .42) + p.pad(B2, 48, 2, .46) + p.pad(C, 47, 2, .4), -24.5, -.22, .3, 'counter', hum=6)
        p.add('the deck', 'frame', p.beat(every, [(0, 0, 1), (2, 2, .34), (3, 1, .62), (5, 2, .42)], .62), -23.8, -.1, .2, hum=4)
        p.add('spoons', 'spoons', p.beat(list(A2) + list(B2), [(0, 1, .6), (1, 0, .3), (2, 0, .45), (3, 2, .65), (4, 0, .3), (5, 0, .5)], .5), -29, .44, .24, hum=3)
        p.add('ropes', 'shaker', p.beat(every, [(i, 0, (.55, .25, .4, .5, .25, .42)[i]) for i in range(6)], .4), -32, -.46, .3, hum=2)
        p.add('a tin cup now and then', 'glock', [(p.at(q * 6 + 5), 1, num('E6'), .4) for q in (3, 11, 19, 27, 35)] + p.mel(24, b2, .26, up=12, leg=.9), -29, .4, .5, 'lead')
        return p, dict(t60=1.6, wet=.78, dark=4800, press=2.0, bright=2.9, low=-1.9), -15.8
    # ===================================================================== lamps
    def lamps():
        p = Piece('lamps', 'G', 'major', .345, 6, 'G|D|Em|C|G|Am|D|D|' 'G|D|Em|C|Am|D|G|G|' 'Em|Bm|C|G|Am|Em|D|D|' 'G|D|C|G', (2, 2, 2)); A, A2, B, C = range(0, 8), range(8, 16), range(16, 24), range(24, 28); every = range(28)
        a = 'B4:2 D5:2 G5:2 | F#5:3 E5:1 D5:2 | E5:4 B4:2 | C5:3 D5:1 E5:2 | D5:2 G5:2 B5:2 | A5:3 G5:1 E5:2 | F#5:4 D5:2 | A4:5 r:1'
        a2 = 'B4:2 D5:2 G5:2 | F#5:3 E5:1 D5:2 | E5:4 G5:2 | C6:3 B5:1 G5:2 | A5:2 E5:2 C5:2 | D5:3 E5:1 F#5:2 | G5:5 r:1 | G5:3 D5:1 B4:2'
        b = 'G5:3 F#5:1 E5:2 | D5:4 F#5:2 | E5:3 G5:1 C6:2 | B5:4 G5:2 | A5:3 B5:1 C6:2 | B5:3 G5:1 E5:2 | A5:2 F#5:2 D5:2 | F#5:5 r:1'
        c = 'B4:2 D5:2 G5:2 | A4:2 D5:2 F#5:2 | G5:3 E5:1 C5:2 | D5:5 r:1'
        p.add('piano at the window', 'piano', p.mel(0, a, .58, leg=1.0) + p.mel(8, a2, .5, leg=1.0) + p.mel(24, c, .5, leg=1.05), -19.6, -.1, .42, 'lead', hum=8)
        p.add('music box', 'glock', p.mel(8, a2, .3, up=12, leg=.9) + p.mel(24, c, .28, up=12, leg=.9), -29, .34, .7, 'lead')
        p.add('reed', 'reed', p.mel(16, b, .58, leg=.98), -20.8, .14, .46, 'lead', hum=7)
        p.add('strings', 'strings', p.pad(A2, 57, 3, .34) + p.pad(B, 57, 3, .42) + p.pad(C, 55, 3, .32), -23.6, .1, .44, 'counter', hum=7)
        p.add('cello', 'cello', p.mel(8, 'G2:4 D3:2 | F#2:4 D3:2 | E2:4 B2:2 | C3:4 G2:2 | A2:4 E3:2 | D3:4 A2:2 | G2:6 | G2:4 D3:2', .46, leg=1.02) + p.mel(16, 'E3:4 G3:2 | D3:4 F#3:2 | C3:4 E3:2 | G2:4 D3:2 | A2:4 C3:2 | E3:4 B2:2 | D3:6 | D3:4 C3:2', .48, leg=1.02), -23.4, -.24, .36, 'counter', hum=6)
        p.add('harp', 'harp', p.arp(every, [(0, 0, .8), (1, 2, .4), (2, 3, .5), (3, 4, .42), (4, 3, .45), (5, 2, .36)], 43, .46, 1.0), -23.8, .34, .4, hum=5)
        p.add('bass', 'bass', p.low(every, [(0, 5.4, 'r', .75)], 31, .48), -23, 0, .1, hum=5)
        p.add('forty lamps', 'choir_oo', p.pad(B, 55, 3, .38) + p.pad(C, 53, 3, .3), -26.5, 0, .75, hum=10)
        p.add('needles', 'tick', p.beat(every, [(1, 90, .5), (3, 93, .4), (5, 90, .5)], .34), -33, -.44, .3, hum=2)
        return p, dict(t60=2.4, wet=1.05, dark=4200, press=1.7, bright=2.3, low=-1.7), -16.6
    # ===================================================================== the Mainsail
    U = .176; CH = 'Fm|Fm|Db|Eb|Fm|Ab|Bbm|C7|' 'Fm|Eb|Db|Ab|Bbm|Fm|C7|C7|' 'Db|Eb|Cm|Fm|Db|Eb|Ab|C7|' 'Fm|Gb|Fm|Gb|Db|Bbm|C7|C7|' 'Fm|Fm|Db|Eb|Fm|Ab|Bbm|C7'
    R = range(40); S1, S2, S3, S4, S5 = [range(i * 8, i * 8 + 8) for i in range(5)]
    t1 = 'C5:2 F5:1 Ab5:2 F5:1 | G5:2 F5:1 C5:3 | Db5:2 F5:1 Ab5:2 G5:1 | Bb5:3 G5:3 | C5:2 F5:1 Ab5:2 C6:1 | Bb5:1 Ab5:1 G5:1 Eb5:3 | F5:2 Bb5:1 Db6:2 Bb5:1 | C6:3 G5:1 E5:2'
    t2 = 'Ab5:3 C6:3 | Bb5:3 G5:3 | Ab5:2 F5:1 Db5:3 | Eb5:2 Ab5:1 C6:3 | Db6:2 C6:1 Bb5:3 | C6:2 Ab5:1 F5:3 | G5:2 Bb5:1 C6:3 | E5:3 G5:3'
    t3 = 'F5:3 Ab5:3 | G5:3 Bb5:3 | Eb5:3 G5:3 | Ab5:4 F5:2 | Ab5:3 Db6:3 | Bb5:3 Eb6:3 | C6:3 Ab5:3 | G5:3 E5:3'
    t4 = 'F5:1 r:1 C5:1 Ab5:1 r:1 F5:1 | Gb5:1 r:1 Db5:1 Bb5:1 r:1 Gb5:1 | Ab5:1 r:1 F5:1 C6:1 r:1 Ab5:1 | Bb5:1 r:1 Gb5:1 Db6:1 r:1 Bb5:1 | Ab5:3 F5:3 | Db5:3 F5:3 | E5:2 G5:1 Bb5:3 | C6:2 Bb5:1 G5:3'
    low2 = 'F3:6 | G3:6 | F3:6 | Eb3:6 | Db4:6 | C4:6 | Bb3:3 G3:3 | G3:3 E3:3'; low3 = 'Db4:6 | Eb4:6 | C4:6 | C4:6 | F4:6 | G4:6 | Eb4:6 | E4:6'
    def base(p, big):
        p.add('the cloth rolls', 'cello', p.low(R, [(0, 2.6, 'r', 1), (3, 1.7, 'f', .7), (5, .9, 'r', .5)], 38, .78 + .08 * big, .96), -21, -.22, .2, 'counter', hum=4)
        p.add('bass', 'bass', p.low(R, [(0, 2.7, 'r', 1), (3, 2.5, 'f', .72)], 28, .8, .95), -20, 0, .05, hum=3)
        p.add('ropes', 'spicc', p.arp(R, [(i / 2, (0, 1, 2, 3, 2, 1, 0, 2, 3, 4, 3, 2)[i], 1 if i in (0, 6) else .46) for i in range(12)] if big else [(i, (0, 2, 3, 1, 3, 2)[i], 1 if i in (0, 3) else .52) for i in range(6)], 53, .52 + .12 * big, .1), -25 + big, .32, .22, hum=3)
        p.add('taiko', 'taiko', p.beat(R, [(0, 30, 1, 1), (3, 34, .62, 1)] + ([(5, 38, .42, 1)] if big else []), .82) + p.beat([7, 15, 23, 31, 39], [(2, 38, .6, 1), (4, 40, .8, 1), (5, 40, .92, 1)], .82), -20.6, 0, .26, hum=3)
        p.add('masts', 'tom', p.beat(range(1, 40, 2), [(2, 43, .5, 1), (5, 41, .6, 1)], .6 + .1 * big), -26, -.36, .3, hum=3)
        p.add('loose blocks', 'spoons', p.beat(R, [(2, 0, .45), (5, 1, .6)] + ([(1, 0, .35), (4, 0, .4)] if big else []), .5 + .1 * big), -29, .44, .26, hum=2)
        p.add('it breathes in', 'swell', [(p.at(q * 6 + 1), p.at(5), 58, .62) for q in (7, 15, 23, 31, 39)], -30.5, 0, .12, hum=0)
    def mainsail():
        p = Piece('mainsail', 'F', 'harm', U, 6, CH, (3, 3)); base(p, 0)
        p.add('strings', 'strings', p.mel(0, t1, .8, leg=.95) + p.mel(16, t3, .84, leg=.99) + p.mel(32, t1, .86, leg=.95), -19.4, .14, .32, 'lead', hum=4, eq=[(2600, 2, 1)])
        p.add('horns', 'horn', p.mel(8, t2, .76, up=-12, leg=.98) + p.mel(16, low3, .56, leg=1.0) + p.mel(32, t1, .6, up=-12, leg=.95), -20, -.14, .34, 'lead', hum=5)
        p.add('reed', 'reed', p.mel(8, t2, .5, leg=.95) + p.mel(24, t4, .72, leg=.82), -21.2, .2, .38, 'lead', hum=4)
        p.add('horns below', 'horn', p.mel(24, 'F4:6 | Gb4:6 | F4:6 | Gb4:6 | F4:6 | F4:6 | G4:6 | E4:6', .5, leg=1.0), -23.6, -.1, .35, 'counter', hum=5)
        p.add('sixty sails', 'choir_oo', p.pad(S1, 53, 2, .44) + p.pad(S2, 53, 3, .46) + p.pad(S3, 56, 3, .54) + p.pad(S4, 53, 2, .44) + p.pad(S5, 53, 3, .5), -24.6, 0, .6, hum=9)
        return p, dict(t60=2.0, wet=.88, dark=4300, press=2.2, bright=3.0, low=-2.2), -14.6
    def mainsail2():
        p = Piece('mainsail2', 'F', 'harm', U, 6, CH, (3, 3)); base(p, 1)
        p.add('strings', 'strings', p.mel(0, t1, .9, leg=.95) + p.mel(8, t2, .92, leg=.97) + p.mel(16, t3, .95, leg=.99) + p.mel(24, t4, .86, leg=.86) + p.mel(32, t1, .95, leg=.96), -18.9, .16, .3, 'lead', eq=[(2600, 2, 1)])
        p.add('horns', 'horn', p.mel(0, t1, .8, up=-12, leg=.94) + p.mel(8, low2, .7, leg=1.0) + p.mel(16, low3, .8, leg=.99) + p.mel(24, 'F4:6 | Gb4:6 | F4:6 | Gb4:6 | F4:6 | F4:6 | G4:6 | E4:6', .74, leg=.98) + p.mel(32, t1, .86, up=-12, leg=.94), -19.8, -.16, .3, 'counter', hum=5)
        p.add('the concertina of the town', 'squeeze', p.mel(0, t1, .62, leg=.86) + p.mel(16, 'F5:1 Ab5:1 Db6:1 Ab5:3 | G5:1 Bb5:1 Eb6:1 Bb5:3 | Eb5:1 G5:1 C6:1 G5:3 | F5:1 Ab5:1 C6:1 Ab5:3 | F5:1 Ab5:1 Db6:1 Ab5:3 | G5:1 Bb5:1 Eb6:1 Bb5:3 | Eb5:1 Ab5:1 C6:1 Ab5:3 | E5:1 G5:1 C6:1 Bb5:3', .56, leg=.84) + p.mel(32, t1, .7, leg=.86), -22.4, -.34, .34, 'lead', hum=5)
        p.add('whistle', 'whistle', p.mel(8, 'C6:6 | Bb5:6 | Ab5:6 | C6:6 | Db6:6 | C6:6 | Bb5:6 | G5:6', .5, leg=.96) + p.mel(32, t1, .5, leg=.88), -24.4, .36, .42, 'lead', hum=6)
        p.add('small bells', 'glock', p.mel(0, t1, .36, leg=1.0) + p.mel(32, t1, .42, up=12, leg=1.0), -28, .42, .6, 'lead')
        p.add('choir', 'choir_ah', p.pad(S1, 53, 2, .52) + p.pad(S2, 55, 3, .6) + p.pad(S3, 57, 3, .7) + p.pad(S4, 55, 3, .56) + p.pad(S5, 56, 3, .7), -22.6, 0, .5, hum=8)
        p.add('the evening bell', 'bell', [(p.at(q * 6), 4, num('F3'), .75) for q in (0, 8, 16, 24, 32)], -28, .3, .6)
        return p, dict(t60=1.9, wet=.82, dark=4600, press=2.4, bright=3.4, low=-2.4), -14.2
    return dict(sails=sails, lamps=lamps, mainsail=mainsail, mainsail2=mainsail2)
