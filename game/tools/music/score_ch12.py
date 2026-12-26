"""Music of chapter 12 (World 3, the Mast Forest), our own melodies. Same words as score.py (it imports this file at its end).
masts = "Two Captains": D dorian, a light four with a skip. Two lutes that never agree: the left one begins, the right one corrects; a whistle climbs, block by block.
nightmasts = "Above the Weather": E minor, a very slow three. Real stars: harp, a glass bell, one long string, far voices. Under it a beam goes round: one low note every second bar.
lookout, lookout2 = "Sixty Lights", first and second part: C minor, a four that calls and waits for an answer (a horn calls, nobody answers; in the second part everybody answers at the same time). The same bars and the same speed: the player can change over on any bar line."""
from synth import num
def build(Piece, scale_v):
    # ===================================================================== masts
    def masts():
        p = Piece('masts', 'D', 'dorian', .148, 8, 'Dm|G|Dm|C|Dm|G|Am|Dm|' 'Dm|G|F|C|Dm|G|Am|Dm|' 'F|C|G|Dm|F|C|Em|Am|' 'Dm|G|Dm|C|F|G|Am|Dm|' 'G|Dm|G|Dm|F|C|Am|Am', (3, 3, 2)); A, A2, B, C, D = [range(i * 8, i * 8 + 8) for i in range(5)]; every = range(40)
        a = 'D5:2 F5:1 A5:3 G5:1 F5:1 | G5:2 B5:1 A5:2 G5:1 E5:2 | F5:2 E5:1 D5:2 A4:1 D5:2 | E5:2 G5:1 C5:3 r:2 | D5:2 F5:1 A5:3 B5:1 C6:1 | B5:2 A5:1 G5:2 B5:1 D6:2 | C6:2 A5:1 E5:2 G5:1 E5:2 | D5:5 r:3'
        a2 = 'D5:2 F5:1 A5:3 G5:1 F5:1 | G5:2 B5:1 D6:3 B5:2 | C6:2 A5:1 F5:2 A5:1 C6:2 | B5:2 G5:1 E5:3 r:2 | F5:2 A5:1 D6:3 C6:1 A5:1 | B5:2 G5:1 D5:2 G5:1 B5:2 | A5:2 E5:1 C5:2 E5:1 G5:2 | D5:5 r:3'
        b = 'A5:3 C6:3 A5:2 | G5:3 E5:3 C5:2 | B4:3 D5:3 G5:2 | F5:5 D5:3 | A5:3 F5:3 A5:2 | C6:3 G5:3 E5:2 | G5:3 B5:3 E6:2 | C6:5 A5:3'
        left = 'D4:2 r:1 A4:2 r:3 | r:3 B4:2 r:1 G4:2 | D4:2 r:1 F4:2 r:3 | r:3 G4:2 r:1 E4:2 | F4:2 r:1 A4:2 r:3 | r:3 B4:2 r:1 D5:2 | A4:2 r:1 C5:2 r:3 | D4:2 r:1 A4:2 r:3'
        right = 'r:3 F4:2 r:1 D4:2 | G4:2 r:1 D4:2 r:3 | r:3 A4:2 r:1 D4:2 | E4:2 r:1 C4:2 r:3 | r:3 C5:2 r:1 A4:2 | G4:2 r:1 B4:2 r:3 | r:3 E4:2 r:1 A4:2 | r:3 F4:2 r:1 D4:2'
        c = 'B4:2 D5:1 G5:5 | A4:2 D5:1 F5:5 | B4:2 D5:1 G5:3 B5:2 | A5:5 F5:3 | C5:2 F5:1 A5:5 | G5:2 E5:1 C5:5 | E5:2 A5:1 C6:3 B5:2 | A5:5 r:3'
        p.add('whistle that climbs', 'whistle', p.mel(0, a, .62, leg=.86) + p.mel(8, a2, .66, leg=.86) + p.mel(24, a, .62, leg=.86), -21.2, .1, .38, 'lead', hum=6)
        p.add('strings', 'strings', p.mel(16, b, .72, leg=.97) + p.mel(24, a2, .5, up=-12, leg=.95) + p.pad(D, 55, 3, .4), -20.4, .16, .34, 'lead', hum=6, eq=[(2600, 2, 1)])
        p.add('reed for the two who agree', 'reed', p.mel(32, c, .74, leg=.94), -20.2, -.06, .4, 'lead', hum=6)
        p.add('captain on the left', 'lute', p.mel(0, left, .7, leg=.8) + p.mel(8, left, .7, leg=.8) + p.mel(24, left, .72, leg=.8) + p.arp(B, [(0, 0, .8), (2, 2, .45), (3, 1, .7), (5, 3, .45), (6, 2, .6)], 45, .56, .5) + p.arp(D, [(0, 0, .8), (3, 1, .7), (6, 2, .6)], 45, .56, .5), -21.6, -.62, .2, hum=5)
        p.add('captain on the right', 'cittern', p.mel(0, right, .7, leg=.8) + p.mel(8, right, .7, leg=.8) + p.mel(24, right, .72, leg=.8) + p.arp(B, [(1, 3, .4), (3, 2, .7), (4, 3, .42), (6, 1, .6), (7, 3, .4)], 50, .54, .5) + p.arp(D, [(0, 1, .7), (3, 2, .6), (6, 3, .6)], 50, .54, .5), -22.6, .62, .2, hum=5)
        p.add('bass', 'bass', p.low(every, [(0, 2.6, 'r', 1), (3, 2.4, 'f', .78), (6, 1.7, 'r', .7)], 31, .7), -20.8, 0, .07, hum=4)
        p.add('cello', 'cello', p.pad(B, 48, 2, .44) + p.pad(D, 47, 2, .44), -24.2, -.22, .3, 'counter', hum=6)
        p.add('old wood', 'frame', p.beat(every, [(0, 0, 1), (3, 1, .7), (6, 2, .55), (5, 2, .28)], .6), -23.6, -.1, .2, hum=4)
        p.add('blocks', 'spoons', p.beat(list(A2) + list(C), [(1, 1, .42), (3, 0, .62), (4, 1, .36), (6, 2, .55), (7, 1, .3)], .46), -29.5, .4, .28, hum=3)
        p.add('ropes', 'shaker', p.beat(every, [(i, 0, (.52, .22, .34, .5, .22, .34, .46, .3)[i]) for i in range(8)], .36), -32.5, -.46, .3, hum=2)
        p.add('light on the yards', 'glock', p.mel(16, b, .24, up=12, leg=.9) + p.mel(8, a2, .2, up=12, leg=.8), -30, .36, .6, 'lead')
        return p, dict(t60=1.9, wet=.86, dark=5000, press=2.0, bright=3.0, low=-1.9), -15.8
    # ===================================================================== nightmasts
    def nightmasts():
        p = Piece('nightmasts', 'E', 'minor', .43, 6, 'Em|Em|C|G|Am|Em|Bm|Bm|' 'Em|D|C|G|Am|Em|Bsus4|B|' 'C|G|D|Em|C|G|Am|Bm', (3, 3)); A, A2, B = range(0, 8), range(8, 16), range(16, 24); every = range(24)
        a = 'E5:3 B5:3 | G5:4 F#5:2 | E5:3 G5:3 | D5:6 | C5:3 E5:3 | B4:4 G4:2 | F#4:3 B4:3 | D5:5 r:1'
        a2 = 'E5:3 B5:3 | A5:4 F#5:2 | G5:3 C6:3 | B5:6 | A5:3 E5:3 | G5:4 E5:2 | F#5:3 E5:3 | D#5:5 r:1'
        b = 'E5:2 G5:2 C6:2 | B5:4 G5:2 | A5:2 F#5:2 D5:2 | E5:6 | E5:2 G5:2 C6:2 | D6:4 B5:2 | C6:2 A5:2 E5:2 | F#5:5 r:1'
        p.add('glass bells', 'glock', p.mel(0, a, .34, up=12, leg=1.0) + p.mel(8, a2, .3, up=12, leg=1.0) + p.mel(16, b, .3, up=12, leg=1.0), -26.4, .2, .85, 'lead')
        p.add('one long string', 'strings', p.mel(8, a2, .5, leg=1.0) + p.mel(16, b, .56, leg=1.0), -20.8, -.12, .52, 'lead', hum=8, eq=[(2400, 1.6, 1)])
        p.add('piano, very far', 'piano', p.mel(0, a, .44, leg=1.1), -21.4, .06, .7, 'lead', hum=9)
        p.add('harp of the ropes', 'harp', p.arp(every, [(0, 0, .8), (1, 1, .42), (2, 2, .5), (3, 3, .56), (4, 4, .44), (5, 3, .36)], 40, .44, 1.2), -22.8, .36, .5, hum=7)
        p.add('sixty sleepers', 'choir_oo', p.pad(A2, 52, 3, .34) + p.pad(B, 54, 3, .42), -25, 0, .8, hum=11)
        p.add('cello', 'cello', p.low(every, [(0, 5.8, 'r', .8)], 40, .44, 1.0), -23.8, -.26, .42, 'counter', hum=8)
        p.add('the light goes round', 'bass', p.low(range(1, 24, 2), [(0, 5.0, 'r', .8)], 28, .5), -22.4, 0, .16, hum=6)
        p.add('a rope hums', 'swell', [(p.at(q * 6), p.at(6), 64, .4) for q in (3, 7, 11, 15, 19, 23)], -33, .3, .4, hum=0)
        return p, dict(t60=3.2, wet=1.25, dark=4000, press=1.6, bright=2.2, low=-1.6), -17
    # ===================================================================== the Last Lookout
    U = .132; CH = 'Cm|Cm|Ab|Bb|Cm|Eb|Fm|G|' 'Ab|Bb|Cm|Gm|Ab|Fm|G|G|' 'Cm|Bb|Ab|G|Fm|Eb|Dm|G|' 'Ab|Eb|Bb|Cm|Ab|Eb|Fm|G|' 'Cm|Cm|Ab|Bb|Cm|Eb|Fm|G'
    R = range(40); S1, S2, S3, S4, S5 = [range(i * 8, i * 8 + 8) for i in range(5)]
    call = 'G4:1 C5:1 r:1 Eb5:3 D5:1 C5:1 | G5:5 r:3 | Ab5:2 G5:1 Eb5:3 C5:2 | F5:2 D5:1 Bb4:3 r:2 | G4:1 C5:1 r:1 Eb5:3 F5:1 G5:1 | Bb5:5 r:3 | C6:2 Ab5:1 F5:3 Ab5:2 | G5:2 B4:1 D5:3 r:2'
    t2 = 'C6:3 Ab5:3 Eb5:2 | D6:3 Bb5:3 F5:2 | Eb6:3 D6:1 C6:4 | Bb5:3 G5:3 D5:2 | C6:3 Eb6:3 C6:2 | Ab5:3 C6:3 F5:2 | G5:3 B5:3 D6:2 | D6:4 B5:2 G5:2'
    run = 'C5:1 Eb5:1 G5:1 C6:1 G5:1 Eb5:1 G5:1 Eb5:1 | D5:1 F5:1 Bb5:1 D6:1 Bb5:1 F5:1 Bb5:1 F5:1 | C5:1 Eb5:1 Ab5:1 C6:1 Ab5:1 Eb5:1 Ab5:1 Eb5:1 | B4:1 D5:1 G5:1 B5:1 G5:1 D5:1 G5:1 D5:1 | C5:1 F5:1 Ab5:1 C6:1 Ab5:1 F5:1 Ab5:1 F5:1 | Bb4:1 Eb5:1 G5:1 Bb5:1 G5:1 Eb5:1 G5:1 Eb5:1 | A4:1 D5:1 F5:1 Ab5:1 F5:1 D5:1 F5:1 D5:1 | B4:1 D5:1 F5:1 G5:1 B5:2 D6:2'
    home = 'Eb5:3 Ab5:3 C6:2 | Bb5:5 G5:3 | F5:3 Bb5:3 D6:2 | C6:5 G5:3 | Ab5:3 C6:3 Eb6:2 | D6:3 Bb5:3 G5:2 | Ab5:3 F5:3 C6:2 | B5:5 r:3'
    answer = 'r:8 | r:4 G5:1 Eb5:1 D5:1 C5:1 | r:8 | r:5 Bb4:1 D5:1 F5:1 | r:8 | r:4 Bb5:1 G5:1 F5:1 Eb5:1 | r:8 | r:5 B4:1 D5:1 G5:1'
    def base(p, big):
        p.add('cello', 'cello', p.low(R, [(0, 1.6, 'r', 1), (2, .8, 'r', .6), (3, 1.6, 'f', .8), (5, .8, 'r', .6), (6, 1.6, 'r', .8)], 38, .78 + .08 * big, .92), -21, -.22, .2, 'counter', hum=4)
        p.add('bass', 'bass', p.low(R, [(0, 2.7, 'r', 1), (3, 2.6, 'f', .76), (6, 1.7, 'r', .8)], 28, .8, .95), -20, 0, .05, hum=3)
        p.add('sixty needles', 'spicc', p.arp(R, [(i / 2, (0, 2, 1, 3, 2, 4, 1, 3, 0, 2, 1, 3, 2, 4, 3, 1)[i], 1 if i in (0, 6, 12) else .44) for i in range(16)] if big else [(i, (0, 2, 3, 1, 2, 3, 1, 2)[i], 1 if i in (0, 3, 6) else .5) for i in range(8)], 53, .52 + .12 * big, .1), -25 + big, .32, .22, hum=3)
        p.add('taiko', 'taiko', p.beat(R, [(0, 30, 1, 1), (3, 34, .66, 1), (6, 32, .74, 1)] + ([(5, 38, .4, 1), (7, 38, .44, 1)] if big else []), .82) + p.beat([7, 15, 23, 31, 39], [(4, 38, .66, 1), (5, 40, .8, 1), (7, 40, .94, 1)], .82), -20.6, 0, .26, hum=3)
        p.add('masts', 'tom', p.beat(range(1, 40, 2), [(3, 43, .5, 1), (5, 41, .54, 1), (7, 41, .62, 1)], .6 + .1 * big), -26, -.36, .3, hum=3)
        p.add('blocks', 'spoons', p.beat(R, [(2, 0, .5), (4, 1, .4), (7, 0, .56)] + ([(1, 1, .34), (5, 2, .4)] if big else []), .5 + .1 * big), -28.6, .44, .26, hum=2)
        p.add('the light comes', 'swell', [(p.at(q * 8), p.at(8), 62, .62) for q in (7, 15, 23, 31, 39)], -30.5, 0, .12, hum=0)
        p.add('the bell of the watch', 'bell', [(p.at(q * 8), 3.6, num('C5') if q % 16 else num('C4'), .7) for q in (0, 8, 16, 24, 32)], -28, .3, .6)
    def lookout():
        p = Piece('lookout', 'C', 'harm', U, 8, CH, (3, 3, 2)); base(p, 0)
        p.add('it calls', 'horn', p.mel(0, call, .84, leg=.94) + p.mel(32, call, .88, leg=.94) + p.mel(8, 'Ab3:8 | Bb3:8 | C4:8 | D4:8 | Eb4:8 | F4:8 | D4:8 | G4:8', .6, leg=1.0), -19.2, -.1, .46, 'lead', hum=5)
        p.add('strings', 'strings', p.mel(8, t2, .84, leg=.97) + p.mel(16, run, .66, leg=.8) + p.mel(24, home, .8, leg=.98) + p.pad(S1, 56, 3, .44) + p.pad(S5, 56, 3, .5), -19.8, .14, .32, 'lead', hum=4, eq=[(2600, 2, 1)])
        p.add('a coat answers', 'reed', p.mel(0, answer, .5, leg=.86) + p.mel(24, home, .5, leg=.96) + p.mel(32, answer, .56, leg=.86), -22.6, .34, .6, 'lead', hum=5)
        p.add('sixty coats', 'choir_oo', p.pad(S1, 51, 2, .42) + p.pad(S2, 53, 3, .5) + p.pad(S3, 51, 2, .44) + p.pad(S4, 55, 3, .54) + p.pad(S5, 53, 3, .5), -24.6, 0, .6, hum=9)
        return p, dict(t60=2.2, wet=.95, dark=4500, press=2.2, bright=3.1, low=-2.2), -14.6
    def lookout2():
        p = Piece('lookout2', 'C', 'harm', U, 8, CH, (3, 3, 2)); base(p, 1)
        p.add('it calls', 'horn', p.mel(0, call, .92, leg=.93) + p.mel(8, 'Ab3:8 | Bb3:8 | C4:8 | D4:8 | Eb4:8 | F4:8 | D4:8 | G4:8', .74, leg=1.0) + p.mel(16, 'C4:4 Eb4:4 | D4:4 F4:4 | C4:4 Eb4:4 | B3:4 D4:4 | F4:4 Ab4:4 | Eb4:4 G4:4 | D4:4 F4:4 | D4:4 G4:4', .74, leg=.98) + p.mel(24, home, .72, up=-12, leg=.97) + p.mel(32, call, .95, leg=.93), -19, -.14, .4, 'lead', hum=4)
        p.add('strings', 'strings', p.mel(0, call, .74, up=12, leg=.9) + p.mel(8, t2, .94, leg=.97) + p.mel(16, run, .86, leg=.8) + p.mel(24, home, .95, leg=.98) + p.mel(32, call, .84, up=12, leg=.9), -18.9, .16, .3, 'lead', eq=[(2600, 2, 1)])
        p.add('all coats answer', 'choir_ah', p.mel(0, answer, .74, leg=.94) + p.pad(S2, 55, 3, .62) + p.pad(S3, 53, 3, .56) + p.pad(S4, 56, 3, .7) + p.mel(32, answer, .8, leg=.94), -21.6, 0, .5, hum=8)
        p.add('whistles from every mast', 'whistle', p.mel(8, t2, .44, leg=.95) + p.mel(24, home, .52, leg=.96) + p.mel(32, answer, .5, up=12, leg=.86), -24.4, .36, .46, 'lead', hum=6)
        p.add('small bells', 'glock', p.mel(24, home, .36, up=12, leg=1.0) + p.mel(16, run, .22, up=12, leg=.7), -28.6, .42, .6, 'lead')
        return p, dict(t60=2.0, wet=.88, dark=4700, press=2.4, bright=3.4, low=-2.4), -14.2
    return dict(masts=masts, nightmasts=nightmasts, lookout=lookout, lookout2=lookout2)
