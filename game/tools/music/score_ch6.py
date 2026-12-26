"""Music of chapter 6 (World 2, Inkstair), our own melodies. Same words as score.py (it imports this file at its end).
ink = "Nine Hundred Steps": E flat major, four beats. An office that ticks: felt piano and plucked strings on tiptoe, a counter bell, a stamp on wood. In the middle the strings open and become tired and warm: that is Quenby.
queue, queue2 = "There Is a Line", first and second part: C minor, a march that never gets faster. The bass climbs one step in every bar (C D E flat F G A flat B flat B), as the line moves up by one place.
   Part 1: only the line, polite and heavy. Part 2: the tune of the office comes back over the same steps, with full drums and the closing bell. Same speed and bars: the player can change over on any bar line."""
from synth import num
def build(Piece, scale_v):
    # ===================================================================== ink
    def ink():
        p = Piece('ink', 'Eb', 'major', .262, 8, 'Eb|Cm7|Ab|Bb7|Eb/G|Cm|Fm7|Bb7sus4|' 'Eb|Cm7|Ab|Bb/D|Eb/G|Ab|Bb7|Eb|' 'Cm|Bb/D|Eb|Ab|Fm7|Cm/Eb|Ab|G7|' 'Ab|Bb|Gm7|Cm|Fm7|Bb7|Eb|Bb7sus4', (4, 4)); A, A2, B, C = [range(i * 8, i * 8 + 8) for i in range(4)]
        a = 'Bb4:1 r:1 Eb5:1 r:1 G5:2 F5:2 | Eb5:1 r:1 C5:1 r:1 Bb4:4 | C5:1 r:1 Eb5:1 r:1 Ab5:2 G5:2 | F5:6 r:2 | G5:1 r:1 F5:1 r:1 Eb5:2 Bb4:2 | C5:1 r:1 D5:1 r:1 Eb5:4 | F5:2 Ab5:2 G5:2 F5:2 | Bb4:4 D5:2 F5:2'
        a2 = 'Bb4:1 r:1 Eb5:1 r:1 G5:2 F5:2 | Eb5:1 r:1 C5:1 r:1 Bb4:4 | C5:1 r:1 Eb5:1 r:1 Ab5:2 C6:2 | Bb5:6 F5:2 | G5:1 r:1 F5:1 r:1 Eb5:2 Bb4:2 | C5:1 r:1 Eb5:1 r:1 Ab5:4 | G5:2 F5:2 D5:2 F5:2 | Eb5:6 r:2'
        b = 'G4:3 Ab4:1 C5:4 | D5:3 C5:1 Bb4:4 | Bb4:2 Eb5:2 G5:3 F5:1 | Eb5:6 C5:2 | Ab4:2 C5:2 F5:3 Eb5:1 | D5:2 Eb5:2 C5:4 | Ab5:3 G5:1 Eb5:2 C5:2 | B4:4 D5:4'
        c = 'C5:4 Eb5:2 Ab5:2 | Bb5:3 Ab5:1 F5:4 | G5:4 F5:2 D5:2 | Eb5:6 G5:2 | Ab5:3 G5:1 F5:4 | D5:2 F5:2 Ab5:2 Bb5:2 | G5:4 Eb5:2 F5:2 | Bb5:4 Ab5:4'
        p.add('piano tune', 'piano', p.mel(0, a, .66, leg=.8) + p.mel(8, a2, .7, leg=.8), -19.5, -.12, .3, 'lead', hum=7)
        p.add('plucked tune', 'harp', p.mel(0, a, .5, up=-12, leg=.6) + p.mel(8, a2, .55, up=-12, leg=.6), -24, .24, .28, hum=6)
        p.add('reed', 'reed', p.mel(12, 'r:4 G4:2 Bb4:2 | Ab4:4 Eb4:4 | F4:4 Ab4:4 | G4:6 r:2', .42, leg=1.0) + p.mel(16, b, .5, leg=1.0), -22.5, -.3, .35, 'counter', hum=6)
        p.add('strings, tired', 'strings', p.mel(16, b, .5, leg=1.02) + p.mel(24, c, .72, leg=1.01), -19.5, .14, .42, 'lead', hum=6)
        p.add('cello', 'cello', p.mel(16, 'Eb3:8 | D3:4 F3:4 | G3:8 | Ab3:4 C4:4 | Ab3:8 | G3:4 Eb3:4 | C4:4 Ab3:4 | G3:4 B3:4', .52, leg=1.02) + p.mel(24, 'Ab3:4 C4:4 | D4:4 Bb3:4 | Bb3:8 | G3:4 C4:4 | C4:4 Ab3:4 | Bb3:4 D4:4 | Bb3:4 G3:4 | Bb3:8', .5, leg=1.02), -22, -.2, .38, 'counter', hum=7)
        p.add('left hand', 'piano', p.arp(list(A) + list(A2), [(0, 0, .55), (2, 2, .35), (3, 1, .3), (4, 0, .5), (6, 2, .35), (7, 3, .3)], 44, .5, .35), -25.5, -.28, .25, hum=5)
        p.add('harp', 'harp', p.arp(B, [(0, 0, .75), (2, 2, .45), (4, 3, .5), (6, 2, .4)], 46, .5, 1.8) + p.arp(C, [(0, 0, .8), (1, 2, .45), (2, 3, .5), (3, 4, .5), (4, 1, .65), (5, 3, .5), (6, 4, .55), (7, 2, .4)], 48, .55, 1.4), -23.5, .38, .36, hum=7)
        p.add('bass', 'bass', p.low(list(A) + list(A2), [(0, 1.5, 'r', .95), (4, 1.4, 'f', .65), (7, .8, 'r', .35)], 32, .64) + p.low(B, [(0, 3.6, 'r', .8), (4, 3.2, 'f', .5)], 32, .56) + p.low(C, [(0, 2.7, 'r', 1), (3, .8, 'r', .45), (4, 2.6, 'f', .7), (7, .8, 'r', .4)], 32, .66), -21.5, 0, .08, hum=4)
        p.add('pens', 'spicc', p.arp(A2, [(0, 0, .5), (1, 2, .3), (2, 1, .4), (3, 2, .3), (4, 0, .5), (5, 2, .3), (6, 1, .4), (7, 3, .35)], 56, .38, .12) + p.arp(C, [(0, 0, .8), (1, 2, .4), (2, 1, .5), (3, 2, .4), (4, 0, .7), (5, 2, .4), (6, 1, .5), (7, 3, .45)], 56, .46, .14), -28.5, .32, .28, hum=3)
        p.add('wide strings', 'strings', p.pad(B, 56, 3, .3) + p.pad(C, 57, 3, .42), -28, .04, .55)
        p.add('clock', 'tick', p.beat(list(A) + list(A2) + list(C), [(0, 91, .5), (2, 86, .32), (4, 89, .42), (6, 86, .32)], .42) + p.beat(B, [(0, 86, .3), (4, 84, .26)], .3), -33, .46, .2, hum=2)
        p.add('stamp', 'spoons', p.beat(list(A) + list(A2), [(4, 0, .9), (7, 1, .35)], .6) + p.beat(C, [(2, 0, .7), (6, 0, .8), (7, 1, .4)], .6), -29, -.4, .18, hum=3)
        p.add('soft drum', 'frame', p.beat(A2, [(0, 0, .5), (4, 2, .3)], .5) + p.beat(C, [(0, 0, .8), (3, 2, .3), (4, 1, .45), (6, 0, .4)], .58), -27.5, .1, .24, hum=3)
        p.add('counter bell', 'glock', p.mel(3, 'r:4 Bb5:1 Eb6:3', .4) + p.mel(7, 'r:4 F6:1 D6:3', .36) + p.mel(11, 'r:4 D6:1 F6:3', .38) + p.mel(15, 'r:2 G5:1 Bb5:1 Eb6:4', .42) + p.mel(27, 'r:4 G5:1 C6:3', .34) + p.mel(31, 'r:4 Bb5:1 F6:3', .4), -29.5, .4, .6, 'lead')
        return p, dict(t60=1.7, wet=.85, dark=4800, press=1.7, bright=3.0, low=-1.4), -16.4
    # ===================================================================== the queue
    U = 60 / 128 / 2; up = 'Cm|Bb/D|Eb|Fm|Gm|Ab|Bb|G/B'; dn = 'Ab|Eb/G|Fm|Cm/Eb|Db|Ab/C|G7sus4|G7'
    R = range(24); A, A2, B = range(0, 8), range(8, 16), range(16, 24)
    line = 'G4:1 r:1 G4:1 r:1 C5:2 G4:2 | F4:1 r:1 F4:1 r:1 Bb4:2 F4:2 | G4:1 r:1 G4:1 r:1 Eb5:2 Bb4:2 | Ab4:1 r:1 Ab4:1 r:1 C5:2 Ab4:2 | Bb4:1 r:1 Bb4:1 r:1 D5:2 Bb4:2 | C5:1 r:1 C5:1 r:1 Eb5:2 C5:2 | D5:1 r:1 D5:1 r:1 F5:2 D5:2 | G5:4 D5:2 B4:2'
    fall = 'C5:3 Eb5:1 Ab5:4 | G5:3 F5:1 Eb5:4 | F5:3 Ab5:1 C6:4 | G5:6 Eb5:2 | F5:3 Ab5:1 Db6:4 | C6:3 Bb5:1 Ab5:4 | G5:2 C6:2 D6:2 C6:2 | B5:4 G5:2 F5:2'
    office = 'G4:1 r:1 C5:1 r:1 Eb5:2 D5:2 | D5:1 r:1 Bb4:1 r:1 F4:4 | G4:1 r:1 Bb4:1 r:1 G5:2 F5:2 | F5:4 C5:2 Ab4:2 | G5:1 r:1 F5:1 r:1 D5:2 Bb4:2 | C5:1 r:1 D5:1 r:1 Eb5:4 | F5:2 Bb5:2 Ab5:2 F5:2 | G5:4 B4:2 D5:2'
    steps = 'C4:8 | D4:8 | Eb4:8 | F4:8 | G4:8 | Ab4:8 | Bb4:8 | B4:8'
    def base(p, big):
        p.add('low strings', 'cello', p.low(R, [(0, 1.6, 'r', 1), (2, .9, 'r', .6), (4, 1.6, 'r', .9), (6, .9, 'r', .6), (7, .9, 'r', .7)], 36, .74 + .08 * big, .9), -21.6, -.22, .2, 'counter', hum=3)
        p.add('bass', 'bass', p.low(R, [(0, 1.8, 'r', 1), (3, .8, 'r', .4), (4, 1.8, 'r', .85), (7, .8, 'r', .55)], 27, .78, .95), -20.2, 0, .05, hum=3)
        p.add('many shoes', 'spicc', p.arp(R, [(i, (0, 2, 1, 2, 0, 2, 1, 3)[i], 1 if i in (0, 4) else .45) for i in range(8)] + ([(i + .5, (2, 1, 2, 1, 2, 1, 2, 2)[i], .32) for i in range(8)] if big else []), 55, .5 + .12 * big, .1), -25.5 + big, .32, .2, hum=3)
        p.add('taiko', 'taiko', p.beat(R, [(0, 33, 1, 1), (3, 36, .5, 1), (4, 33, .85, 1), (6, 36, .55, 1), (7, 38, .5, 1)] if big else [(0, 33, 1, 1), (4, 33, .75, 1)], .8) + p.beat([7, 15, 23], [(5, 40, .6, 1), (6, 40, .7, 1), (6.5, 40, .7, 1), (7, 40, .85, 1), (7.5, 38, .9, 1)] if big else [(6, 40, .7, 1), (7, 40, .8, 1)], .8), -20.5, 0, .28, hum=3)
        p.add('frame drum', 'frame', p.beat(R, [(1, 1, .3), (2, 1, .85), (3, 1, .35), (5, 1, .3), (6, 1, .9), (7, 1, .45)], .62), -26.2, .16, .18, hum=2)
        p.add('stamp', 'spoons', p.beat(R, [(2, 0, .9), (6, 0, 1)], .7), -28.5, -.42, .25, hum=2)
        p.add('swell', 'swell', [(p.at(q * 8 + 4), p.at(4), 60, .6) for q in (7, 15, 23)], -32, 0, .1, hum=0)
    def queue():
        p = Piece('queue', 'C', 'harm', U, 8, up + '|' + up + '|' + dn, (4, 4)); base(p, 0)
        p.add('polite horns', 'horn', p.mel(0, line, .6, up=-12, leg=.9) + p.mel(8, line, .78, up=-12, leg=.92), -20, -.14, .3, 'lead', hum=4)
        p.add('reed', 'reed', p.mel(0, line, .55, leg=.85) + p.mel(8, line, .5, leg=.85), -22, -.32, .28, 'lead')
        p.add('fiddles', 'strings', p.mel(8, steps, .55, up=12, leg=1.01) + p.mel(16, fall, .86, leg=1.0), -20, .16, .34, 'lead', eq=[(2600, 2, 1)])
        p.add('horns below', 'horn', p.mel(16, 'Ab3:4 C4:4 | Bb3:8 | C4:4 Ab3:4 | G3:8 | Ab3:4 Db4:4 | C4:4 Eb4:4 | C4:4 D4:4 | G4:4 F4:4', .6, leg=1.0), -22.5, -.1, .35, 'counter', hum=5)
        p.add('empty coats', 'choir_oo', p.pad(A, 52, 2, .4) + p.pad(A2, 54, 3, .5) + p.pad(B, 55, 3, .5), -25.5, 0, .55, hum=8)
        p.add('counter bell', 'glock', p.mel(7, 'r:4 D6:1 G6:3', .5) + p.mel(15, 'r:4 D6:1 G6:3', .5) + p.mel(23, 'r:4 B5:1 G6:3', .5), -28.5, .4, .5, 'lead')
        p.add('deep bell', 'bell', [(p.at(q * 8), 4, num('C4'), .6) for q in (0, 8, 16)], -29.5, .3, .6)
        return p, dict(t60=1.8, wet=.8, dark=4200, press=2.3, bright=3.5, low=-2.2), -14.6
    def queue2():
        p = Piece('queue2', 'C', 'harm', U, 8, up + '|' + up + '|' + dn, (4, 4)); base(p, 1)
        p.add('office tune', 'strings', p.mel(0, office, .84, leg=.92) + p.mel(8, office, .9, leg=.92) + p.mel(16, fall, .95, leg=1.0), -19, .16, .3, 'lead', eq=[(2600, 2, 1)])
        p.add('whistle', 'whistle', p.mel(8, office, .5, up=12, leg=.92) + p.mel(16, fall, .5), -24, .32, .4, 'lead')
        p.add('horns', 'horn', p.mel(0, line, .85, up=-12, leg=.92) + p.mel(8, steps, .85, up=-12, leg=1.0) + p.mel(16, 'Ab3:4 C4:4 | Bb3:4 Eb4:4 | C4:4 F4:4 | Eb4:8 | F4:4 Ab4:4 | Eb4:4 C4:4 | D4:4 G4:4 | F4:4 D4:4', .8, leg=.99), -19.5, -.14, .3, 'counter', hum=4)
        p.add('choir', 'choir_ah', p.pad(A, 55, 2, .45) + p.pad(A2, 57, 3, .6) + p.pad(B, 58, 3, .66), -23, 0, .5, hum=8)
        p.add('cittern', 'cittern', p.arp(R, [(0, 1, .85), (.05, 3, .7), (3, 2, .5), (4, 1, .75), (4.05, 3, .65), (6, 4, .55), (7, 3, .45)], 48, .58, .3), -26.5, -.46, .16, hum=3)
        p.add('closing bell', 'bell', [(p.at(q * 8), 4, num('C4'), .75) for q in (0, 4, 8, 12, 16, 22)], -27.5, .3, .6)
        p.add('counter bell', 'glock', p.mel(7, 'r:4 D6:1 G6:3', .5) + p.mel(15, 'r:4 D6:1 G6:3', .5) + p.mel(23, 'r:4 B5:1 G6:3', .5), -28, .4, .5, 'lead')
        return p, dict(t60=1.7, wet=.76, dark=4700, press=2.4, bright=3.8, low=-2.4), -14.2
    return dict(ink=ink, queue=queue, queue2=queue2)
