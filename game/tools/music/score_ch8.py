"""Music of chapter 8 (World 2, the terraces), our own melodies. Same words as score.py (it imports this file at its end).
rain = "Rain on Cloth": B minor, four slow beats. A whistle under an umbrella, drops from every edge, the harp counts them.
terrace = "Forty Green Steps": D major, a quick six. Concertina, lute and the small bells of the goats: the only dance of World 2.
letters8 = "Enough": the same tune as terrace, but slow and alone at the piano, for a chair that stays empty.
march8 = "The Oldest Parade": D minor, three beats of 0.6 seconds, exactly the step of the Parade Canopy: step, step, hop.
toll, toll2 = "The Price Has Changed", first and second part: G minor, stone feet and bronze. The same bars and the same speed: the player can change over on any bar line."""
from synth import num
def build(Piece, scale_v):
    # ===================================================================== rain
    def rain():
        p = Piece('rain', 'B', 'minor', .272, 8, 'Bm|G|D|A|Bm|G|Em7|F#m7|' 'Bm|G|D|A|G|A|Bm|Bm|' 'G|A|F#m7|Bm|Em7|A|D|F#7sus4|' 'G|A|Bm|F#m7', (4, 4)); A, A2, B, C = range(0, 8), range(8, 16), range(16, 24), range(24, 28)
        a = 'B4:1 C#5:1 F#5:4 E5:2 | D5:4 B4:2 D5:2 | A4:2 D5:2 F#5:4 | E5:6 r:2 | B4:1 C#5:1 F#5:4 E5:2 | G5:4 D5:2 B4:2 | E5:3 D5:1 B4:4 | C#5:6 r:2'
        a2 = 'B4:1 C#5:1 F#5:4 E5:2 | D5:4 B4:2 D5:2 | A4:2 D5:2 F#5:2 A5:2 | E5:6 C#5:2 | B5:3 A5:1 G5:4 | A5:3 G5:1 E5:4 | F#5:3 E5:1 D5:2 C#5:2 | B4:6 r:2'
        b = 'D5:4 B4:2 G4:2 | E5:4 C#5:2 A4:2 | F#5:3 E5:1 C#5:4 | D5:6 B4:2 | E5:2 G5:2 B5:4 | A5:3 G5:1 E5:4 | F#5:4 D5:2 A4:2 | B4:4 C#5:4'
        c = 'D5:2 B4:2 G4:4 | C#5:2 A4:2 E5:4 | D5:6 C#5:2 | C#5:4 r:4'
        p.add('low whistle', 'whistle', p.mel(0, a, .56, leg=.97) + p.mel(8, a2, .62, leg=.97) + p.mel(24, c, .52, leg=.97), -20.5, -.1, .5, 'lead', hum=8)
        p.add('reed', 'reed', p.mel(16, b, .5, leg=1.0), -21, .18, .45, 'lead', hum=7)
        p.add('piano, one octave below', 'piano', p.mel(8, a2, .5, up=-12, leg=.95) + p.mel(16, b, .44, up=-12, leg=.95), -24.5, .2, .34, 'counter', hum=7)
        p.add('cello', 'cello', p.mel(8, 'B2:4 D3:4 | G3:4 B3:4 | F#3:4 A3:4 | C#4:4 A3:4 | D4:4 B3:4 | C#4:4 E3:4 | D4:4 F#3:4 | B2:8', .5, leg=1.02) + p.mel(16, 'B3:4 G3:4 | A3:4 C#4:4 | A3:4 F#3:4 | B3:4 F#3:4 | G3:4 B3:4 | C#4:4 A3:4 | A3:4 D3:4 | F#3:4 E3:4', .5, leg=1.02) + p.mel(24, 'G3:8 | E3:8 | F#3:8 | F#3:8', .44, leg=1.02), -23.5, -.24, .4, 'counter', hum=6)
        p.add('harp, falling drops', 'harp', p.arp(list(A) + list(C), [(0, 5, .7), (1, 4, .45), (2, 3, .5), (3, 2, .35), (4, 4, .6), (5, 3, .4), (6, 2, .45), (7, 1, .3)], 50, .48, 1.5) + p.arp(list(A2) + list(B), [(0, 0, .75), (1, 4, .45), (2, 3, .5), (3, 5, .4), (4, 1, .6), (5, 4, .4), (6, 3, .45), (7, 2, .35)], 45, .52, 1.6), -23.5, .34, .4, hum=5)
        p.add('bass', 'bass', p.low(A, [(0, 6.8, 'r', .75)], 31, .5) + p.low(list(A2) + list(B), [(0, 3.6, 'r', .9), (4, 3.2, 'f', .55)], 31, .56) + p.low(C, [(0, 7, 'r', .7)], 31, .5), -22.5, 0, .1, hum=5)
        p.add('grey air', 'choir_oo', p.pad(A, 54, 2, .28) + p.pad(A2, 55, 3, .4) + p.pad(B, 56, 3, .36) + p.pad(C, 54, 3, .34), -26.5, 0, .75, hum=11)
        p.add('drops', 'drop', p.mel(0, ' | '.join(['r:3 F#6:1 r:2 B5:2', 'r:5 D6:1 r:1 G5:1', 'r:2 A5:1 r:3 F#6:2', 'r:4 E6:1 r:1 C#6:2'] * 7), .4), -31, .48, .6, hum=3)
        p.add('rain on cloth', 'shaker', p.beat(range(28), [(i, 0, (.6, .28, .4, .25, .5, .3, .4, .22)[i]) for i in range(8)], .4), -33.5, -.42, .35, hum=3)
        p.add('soft drum', 'frame', p.beat(list(A2) + list(B), [(0, 0, .6), (3, 2, .3), (4, 1, .4), (6, 2, .3)], .5), -28.5, -.14, .32, hum=4)
        p.add('small bells', 'glock', p.mel(7, 'r:4 C#6:1 F#6:3', .32) + p.mel(15, 'r:2 F#5:1 B5:1 F#6:4', .34) + p.mel(23, 'r:4 E6:1 C#6:3', .3) + p.mel(26, 'r:4 B5:1 F#6:3', .32), -30, .44, .8, 'lead')
        return p, dict(t60=2.4, wet=1.08, dark=4400, press=1.6, bright=2.2, low=-1.6), -16.8
    # ===================================================================== terrace
    def terrace():
        p = Piece('terrace', 'D', 'major', .186, 6, 'D Dsus4|D|G|A|D Dsus4|Bm|Em|A|' 'D Dsus4|D|G|A|Bm|G|A7|D|' 'G|D|Em|A|G|D|Em|A|' 'G|D|Em|Bm|G|A|D|D|' 'Bm|F#m|G|D|Em|G|A|A7|' 'D Dsus4|D|G|A|Bm|G|A7|D', (3, 3)); A, A2, B, B2, C, A3 = [range(i * 8, i * 8 + 8) for i in range(6)]
        a = 'D5:1 E5:1 A5:1 G5:2 E5:1 | F#5:2 D5:1 A4:3 | B4:2 D5:1 G5:2 B5:1 | A5:3 E5:3 | D5:1 E5:1 A5:1 G5:2 E5:1 | F#5:2 D5:1 B4:3 | G4:2 B4:1 E5:2 G5:1 | E5:3 A4:3'
        a2 = 'D5:1 E5:1 A5:1 G5:2 E5:1 | F#5:2 D5:1 A4:3 | B4:2 D5:1 G5:2 B5:1 | A5:3 C#6:3 | D6:2 B5:1 F#5:3 | G5:2 B5:1 D6:3 | C#6:1 B5:1 A5:1 G5:2 E5:1 | D5:5 r:1'
        b = 'B5:2 D6:1 B5:2 G5:1 | A5:2 F#5:1 D5:3 | G5:2 E5:1 B4:3 | C#5:2 E5:1 A5:3 | B5:2 D6:1 B5:2 G5:1 | A5:2 F#5:1 D5:3 | E5:1 F#5:1 G5:1 B5:2 G5:1 | A5:5 r:1'
        b2 = 'B5:2 D6:1 B5:2 G5:1 | A5:2 F#5:1 D5:3 | G5:2 B5:1 E6:3 | D6:2 B5:1 F#5:3 | G5:1 A5:1 B5:1 D6:2 B5:1 | C#6:2 A5:1 E5:3 | F#5:2 E5:1 D5:3 | D5:5 r:1'
        c = 'D5:3 F#5:3 | C#5:3 A4:3 | B4:2 D5:1 G5:3 | F#5:3 D5:3 | E5:2 G5:1 B5:3 | B5:2 G5:1 D5:3 | E5:3 A5:3 | G5:3 E5:3'
        every = range(48); full = list(A2) + list(B) + list(B2) + list(A3)
        p.add('concertina', 'squeeze', p.mel(0, a, .6, leg=.9) + p.mel(8, a2, .66, leg=.9) + p.mel(40, a2, .7, leg=.9), -20, -.12, .3, 'lead', hum=6)
        p.add('whistle', 'whistle', p.mel(16, b, .6, leg=.92) + p.mel(24, b2, .64, leg=.92) + p.mel(40, a2, .46, up=0, leg=.92), -21, .16, .42, 'lead', hum=6)
        p.add('strings', 'strings', p.mel(32, c, .6, leg=1.0) + p.mel(24, 'B4:6 | A4:6 | G4:3 B4:3 | F#4:6 | B4:6 | A4:3 C#5:3 | A4:6 | F#4:6', .46, leg=1.0), -21.5, .2, .4, 'lead', hum=7)
        p.add('lute', 'lute', p.arp(every, [(0, 0, .85), (1, 2, .5), (2, 3, .55), (3, 1, .75), (4, 3, .5), (5, 2, .5)], 50, .62, .7), -22.5, .38, .2, hum=3)
        p.add('cittern, off the beat', 'cittern', p.arp(full, [(2, 2, .6), (2.06, 3, .5), (5, 2, .6), (5.06, 3, .5)], 55, .5, .22), -27, -.44, .18, hum=2)
        p.add('bass', 'bass', p.low(every, [(0, 2.6, 'r', .95), (3, 2.2, 'f', .7)], 31, .66), -21.5, 0, .08, hum=4)
        p.add('frame drum', 'frame', p.beat(full, [(0, 0, .8), (2, 1, .4), (3, 1, .6), (5, 1, .45)], .55) + p.beat(C, [(0, 0, .6), (3, 2, .4)], .5) + p.beat(A, [(0, 0, .55), (3, 2, .4), (5, 2, .3)], .5), -25.5, -.16, .22, hum=3)
        p.add('wooden spoons', 'spoons', p.beat(list(B) + list(B2) + list(A3), [(1, 2, .4), (2, 3, .6), (4, 2, .4), (5, 3, .7)], .5), -30, .3, .2, hum=3)
        p.add('goat bells', 'glock', p.mel(3, 'r:3 E6:1 A5:2', .34) + p.mel(7, 'r:3 C#6:1 E6:2', .34) + p.mel(19, 'r:3 A5:1 C#6:2', .32) + p.mel(23, 'r:2 E6:1 C#6:1 A5:2', .32) + p.mel(31, 'r:1 A5:1 D6:1 F#6:3', .36) + p.mel(35, 'r:3 A5:1 D6:2', .32) + p.mel(39, 'r:2 E6:1 G6:1 C#6:2', .34) + p.mel(47, 'r:1 A5:1 D6:1 A5:3', .32), -28.5, .46, .6, 'lead')
        p.add('green hills', 'choir_oo', p.pad(C, 55, 3, .4) + p.pad(A3, 57, 3, .4), -27, 0, .7, hum=9)
        return p, dict(t60=1.5, wet=.8, dark=5200, press=1.8, bright=2.6, low=-1.4), -16.2
    # ===================================================================== letters8
    def letters8():
        p = Piece('letters8', 'D', 'major', .352, 8, 'D|A/C#|Bm|G|D/F#|Em7|Asus4|A|' 'G|A|F#m|Bm|Em7|G|Asus4|A', (4, 4)); A, B = range(0, 8), range(8, 16)
        a = 'D4:1 E4:1 A4:4 G4:2 | E4:4 C#4:2 E4:2 | D4:3 E4:1 F#4:4 | D4:2 B3:2 G4:4 | F#4:3 G4:1 A4:4 | B4:3 A4:1 G4:2 E4:2 | D4:4 E4:4 | E4:6 r:2'
        b = 'B4:3 C#5:1 D5:4 | C#5:3 B4:1 A4:4 | A4:2 C#5:2 F#5:4 | F#5:3 E5:1 D5:4 | B4:2 D5:2 G5:4 | B4:3 A4:1 G4:4 | A4:4 D5:4 | C#5:4 E4:4'
        p.add('piano', 'piano', p.mel(0, a, .56, up=12, leg=1.08) + p.mel(8, b, .56, leg=1.08), -19.5, -.06, .42, 'lead', hum=9)
        p.add('piano, left hand', 'piano', p.arp(A, [(0, 0, .75), (2, 2, .4), (4, 3, .5), (6, 2, .35)], 43, .4, 1.6) + p.arp(B, [(0, 0, .8), (1, 2, .35), (2, 3, .4), (4, 4, .5), (6, 3, .38)], 43, .42, 1.6), -24.5, .1, .4, hum=8)
        p.add('cello', 'cello', p.mel(4, 'F#3:4 A3:4 | G3:4 E3:4 | A3:4 D3:4 | C#3:6 r:2', .42, leg=1.03) + p.mel(8, 'B3:4 D4:4 | C#4:4 E4:4 | C#4:4 A3:4 | B3:4 F#3:4 | G3:4 B3:4 | D4:4 B3:4 | D4:4 A3:4 | A3:4 C#4:4', .5, leg=1.03), -22.5, -.24, .45, 'counter', hum=8)
        p.add('strings, very soft', 'strings', p.mel(8, 'D5:8 | E5:8 | C#5:8 | B4:8 | G4:8 | D5:8 | D5:8 | C#5:8', .34, leg=1.03), -26.5, .24, .55, hum=10)
        p.add('empty chair', 'choir_oo', p.pad(B, 55, 3, .32), -28, 0, .85, hum=12)
        p.add('music box', 'glock', p.mel(7, 'r:4 A5:1 E6:3', .28) + p.mel(15, 'r:4 E6:1 A5:3', .28), -31, .4, .85, 'lead')
        return p, dict(t60=2.8, wet=1.15, dark=4200, press=1.4, bright=1.8, low=-1.4), -17.6
    # ===================================================================== march8
    def march8():
        p = Piece('march8', 'D', 'harm', .3, 6, 'Dm|Dm|C|Dm|F|C|Gm|A|' 'Dm|Dm|C|F|Bb|Gm|A7|Dm|' 'F|C|Dm|Am|Bb|Gm|A7sus4|A7', (2, 2, 2)); R = range(24); A, A2, B = range(0, 8), range(8, 16), range(16, 24)
        t = 'D5:1 E5:1 A5:3 G5:1 | F5:2 E5:1 D5:3 | E5:1 G5:1 C6:3 G5:1 | A5:4 F5:2 | A5:1 G5:1 F5:2 C5:2 | E5:3 G5:1 C5:2 | D5:1 Bb4:1 G4:2 Bb4:2 | C#5:4 E5:2'
        u = 'D5:1 E5:1 A5:3 G5:1 | F5:2 E5:1 D5:3 | E5:1 G5:1 C6:3 D6:1 | C6:4 A5:2 | Bb5:1 A5:1 F5:2 D5:2 | G5:3 A5:1 Bb5:2 | A5:2 G5:1 E5:1 C#5:2 | D5:4 r:2'
        w = 'C6:3 A5:1 F5:2 | G5:3 E5:1 C5:2 | F5:3 E5:1 D5:2 | E5:3 C5:1 A4:2 | D5:1 F5:1 Bb5:4 | G5:1 Bb5:1 D6:4 | D6:2 E5:2 A5:2 | C#6:4 A5:2'
        p.add('reed at the head', 'reed', p.mel(0, t, .8, leg=.88) + p.mel(16, w, .6, up=-12, leg=.92), -20, -.14, .34, 'lead', hum=4)
        p.add('strings', 'strings', p.mel(8, u, .84, leg=.94) + p.mel(16, w, .9, leg=.96), -19.2, .14, .3, 'lead', eq=[(2600, 2, 1)])
        p.add('horns', 'horn', p.mel(0, 'D4:4 F4:2 | A4:4 F4:2 | G4:4 E4:2 | F4:4 D4:2 | A4:4 F4:2 | G4:4 E4:2 | D4:4 G4:2 | E4:4 C#4:2', .6, leg=.9) + p.mel(8, 'F4:4 A4:2 | D4:4 F4:2 | E4:4 G4:2 | A4:4 F4:2 | D4:4 F4:2 | Bb4:4 G4:2 | G4:4 E4:2 | F4:4 A4:2', .7, leg=.92) + p.mel(16, 'A4:4 C5:2 | G4:4 E4:2 | A4:4 F4:2 | C5:4 A4:2 | F4:4 D4:2 | Bb4:4 G4:2 | E4:4 G4:2 | G4:4 E4:2', .76, leg=.94), -21.5, -.3, .34, 'counter', hum=4)
        p.add('whistle above', 'whistle', p.mel(8, u, .42, leg=.9), -25.5, .34, .42, 'lead')
        p.add('low strings', 'cello', p.low(R, [(0, 1.7, 'r', 1), (2, 1.6, 'f', .75), (4, 1.2, 'o', .6)], 38, .8, .9), -21.6, -.22, .2, 'counter', hum=3)
        p.add('bass', 'bass', p.low(R, [(0, 1.8, 'r', 1), (2, 1.6, 'r', .7), (4, 1.0, 'f', .45)], 28, .8, .95), -20.4, 0, .05, hum=3)
        p.add('step, step, hop', 'taiko', p.beat(R, [(0, 31, 1.0, 1), (2, 36, .7, 1)], .82) + p.beat([7, 15, 23], [(4, 38, .55, 1), (5, 38, .8, 1)], .8), -20.4, 0, .28, hum=3)
        p.add('frame drum', 'frame', p.beat(R, [(0, 0, .8), (1, 1, .35), (2, 1, .7), (3, 1, .35), (4, 1, .3), (5, 1, .5)], .62), -26, .18, .2, hum=2)
        p.add('gold coins at the hem', 'tick', p.beat(R, [(0, 92, .5), (2, 90, .45), (4, 93, .6), (4.5, 91, .5), (5, 95, .6), (5.5, 92, .5)], .42), -31, .42, .3, hum=2)
        p.add('ribbon', 'cittern', p.arp(R, [(1, 2, .5), (1.08, 3, .45), (2, 2, .7), (2.08, 3, .55), (3, 2, .5), (4, 2, .75), (4.08, 4, .6)], 50, .55, .25), -26, -.44, .18, hum=2)
        p.add('choir of old steps', 'choir_ah', p.pad(A2, 55, 2, .4) + p.pad(B, 57, 3, .58), -24, 0, .5, hum=8)
        p.add('the hop', 'swell', [(p.at(q * 6 + 4), p.at(2), 60, .5) for q in (3, 7, 11, 15, 19, 23)], -31, 0, .14, hum=0)
        p.add('ship bell of the parade', 'bell', [(p.at(q * 6), 3, num('D5'), .6) for q in (0, 8, 16)], -30, .3, .5)
        return p, dict(t60=1.7, wet=.8, dark=4700, press=2.3, bright=3.4, low=-2.2), -14.6
    # ===================================================================== the Tollkeeper
    U = 60 / 104 / 2; CH = 'Gm|Gm|Eb|D|Gm|Bb|Cm|D|' 'Gm|F|Eb|D|Cm|Gm/Bb|Adim|D7|' 'Eb|F|Gm|Bb|Cm|Eb|D7sus4|D7'
    R = range(24); A, A2, B = range(0, 8), range(8, 16), range(16, 24)
    t1 = 'G4:2 A4:1 D5:3 C5:2 | Bb4:4 G4:2 D4:2 | Eb4:2 G4:2 Bb4:3 G4:1 | A4:6 F#4:2 | G4:2 A4:1 D5:3 C5:2 | D5:2 F5:2 Bb4:4 | C5:2 Eb5:2 G5:3 Eb5:1 | D5:6 r:2'
    t2 = 'Bb4:2 D5:2 G5:4 | F5:2 C5:2 A4:4 | G4:2 Bb4:2 Eb5:4 | D5:3 C5:1 A4:4 | C5:2 Eb5:2 G5:4 | D5:3 C5:1 Bb4:4 | A4:2 C5:2 Eb5:4 | D5:4 F#5:4'
    t3 = 'G5:3 F5:1 Eb5:4 | F5:3 G5:1 A5:4 | Bb5:3 A5:1 G5:4 | F5:3 D5:1 Bb4:4 | Eb5:3 D5:1 C5:4 | G5:3 F5:1 Eb5:4 | D5:2 G5:2 A5:2 C6:2 | A5:4 F#5:4'
    under = 'Bb3:4 G3:4 | A3:4 C4:4 | D4:4 Bb3:4 | D4:4 F3:4 | G3:4 C4:4 | Bb3:4 G3:4 | G3:4 A3:4 | F#3:4 A3:4'
    def base(p, big):
        p.add('stone feet, low strings', 'cello', p.low(R, [(0, 2.6, 'r', 1), (3, .8, 'r', .6), (4, 1.7, 'r', .85), (6, .8, 'f', .6), (7, .8, 'r', .7)], 38, .76 + .08 * big, .9), -21.2, -.22, .2, 'counter', hum=3)
        p.add('bass', 'bass', p.low(R, [(0, 2.7, 'r', 1), (3, .9, 'r', .55), (4, 2.6, 'r', .85), (7, .9, 'f', .55)], 28, .8, .95), -20.2, 0, .05, hum=3)
        p.add('counting coins', 'tick', p.beat(R, [(i / 2, 86 + (i * 3) % 8, (.8, .3, .5, .3)[i % 4]) for i in range(16)], .4 + .08 * big), -30.5 + big, .44, .3, hum=2)
        p.add('short strings', 'spicc', p.arp(R, [(i / 2, (0, 1, 2, 1, 3, 2, 1, 2)[i % 8], 1 if i % 8 == 0 else .45 if i % 2 else .62) for i in range(16)] if big else [(i, (0, 2, 1, 2, 3, 2, 1, 2)[i], 1 if i in (0, 4) else .55) for i in range(8)], 55, .5 + .14 * big, .1), -25 + big, .32, .22, hum=3)
        p.add('taiko', 'taiko', p.beat(R, [(0, 31, 1, 1), (3, 36, .55, 1), (4, 33, .85, 1), (6, 36, .5, 1), (7, 38, .6, 1)] if big else [(0, 31, 1, 1), (4, 33, .7, 1), (7, 36, .4, 1)], .84) + p.beat([7, 15, 23], [(5, 38, .7, 1), (5.5, 38, .75, 1), (6, 40, .8, 1), (6.5, 40, .9, 1)] if big else [(5, 38, .6, 1), (6, 40, .75, 1)], .8), -20.2, 0, .28, hum=3)
        p.add('doors of bronze', 'anvil', p.beat(range(0, 24, 2), [(4, 50, 1, 1)], .6) + (p.beat(range(1, 24, 2), [(4, 52, .7, 1), (7, 55, .5, 1)], .6) if big else []), -27.5 + big, -.3, .4, hum=3)
        p.add('chain across the road', 'chain', p.beat(range(3, 24, 4), [(6, 60, .8, 2)], .6), -31, .36, .3, hum=2)
        p.add('breath before the door', 'swell', [(p.at(q * 8 + 4), p.at(4), 60, .6) for q in (7, 15, 23)], -31, 0, .12, hum=0)
    def toll():
        p = Piece('toll', 'G', 'harm', U, 8, CH, (4, 4)); base(p, 0)
        p.add('horns', 'horn', p.mel(0, t1, .72, leg=.95) + p.mel(8, 'G4:4 Bb4:4 | A4:4 F4:4 | G4:4 Eb4:4 | F#4:4 A4:4 | G4:4 Eb4:4 | G4:4 D4:4 | Eb4:4 C5:4 | A4:4 F#4:4', .7, leg=.96), -19.8, -.14, .36, 'lead', hum=4)
        p.add('reed', 'reed', p.mel(8, t2, .7, leg=.95), -20.6, .2, .4, 'lead', hum=4)
        p.add('strings', 'strings', p.mel(16, t3, .82, leg=1.0), -19.8, .14, .32, 'lead', eq=[(2600, 2, 1)])
        p.add('horns below', 'horn', p.mel(16, under, .6, leg=1.0), -23, -.1, .35, 'counter', hum=5)
        p.add('old stone', 'choir_oo', p.pad(A, 52, 2, .42) + p.pad(A2, 54, 3, .48) + p.pad(B, 55, 3, .5), -25, 0, .55, hum=8)
        p.add('deep bell', 'bell', [(p.at(q * 8), 4, num('G4'), .7) for q in (0, 8, 16)], -28.5, .3, .6)
        return p, dict(t60=1.9, wet=.85, dark=4200, press=2.3, bright=3.2, low=-2.2), -14.6
    def toll2():
        p = Piece('toll2', 'G', 'harm', U, 8, CH, (4, 4)); base(p, 1)
        p.add('strings', 'strings', p.mel(0, 'G5:2 A5:1 D6:3 C6:2 | Bb5:4 G5:2 D5:2 | Eb5:2 G5:2 Bb5:3 G5:1 | A5:6 F#5:2 | G5:2 A5:1 D6:3 C6:2 | D6:2 F6:2 Bb5:4 | C6:2 Eb6:2 G5:3 Eb5:1 | D5:4 F#5:2 A5:2', .9, leg=.96) + p.mel(8, t2, .92, up=0, leg=.97) + p.mel(16, t3, .95, leg=1.0), -18.8, .16, .3, 'lead', eq=[(2600, 2, 1)])
        p.add('horns', 'horn', p.mel(0, t1, .86, leg=.95) + p.mel(8, 'G4:4 Bb4:4 | A4:4 F4:4 | G4:4 Eb4:4 | F#4:4 A4:4 | G4:4 Eb4:4 | G4:4 D4:4 | Eb4:4 C5:4 | A4:4 F#4:4', .84, leg=.98) + p.mel(16, under, .84, leg=.99), -19.5, -.16, .3, 'counter', hum=4)
        p.add('whistle runs', 'whistle', p.mel(16, 'Eb5:1 G5:1 Bb5:1 G5:1 Eb6:4 | F5:1 A5:1 C6:1 A5:1 F6:4 | G5:1 Bb5:1 D6:1 Bb5:1 G6:4 | F6:1 D6:1 Bb5:1 D6:1 F6:4 | C6:1 G5:1 Eb5:1 G5:1 C6:4 | Bb5:1 G5:1 Eb5:1 G5:1 Bb5:4 | D6:2 C6:2 A5:2 G5:2 | F#5:1 A5:1 C6:1 A5:1 D6:4', .5, leg=.92), -23.5, .34, .4, 'lead')
        p.add('choir', 'choir_ah', p.pad(A, 53, 2, .5) + p.pad(A2, 55, 3, .62) + p.pad(B, 57, 3, .7), -22.4, 0, .5, hum=8)
        p.add('cittern', 'cittern', p.arp(R, [(0, 1, .85), (.08, 3, .7), (1.5, 2, .45), (2, 3, .6), (3, 2, .45), (4, 1, .8), (4.08, 3, .65), (5.5, 4, .5), (6, 3, .6), (7, 2, .5)], 47, .58, .3), -26.5, -.46, .16, hum=3)
        p.add('deep bell', 'bell', [(p.at(q * 8), 4, num('G4'), .8) for q in (0, 4, 8, 12, 16, 20)], -27.5, .3, .6)
        return p, dict(t60=1.7, wet=.78, dark=4600, press=2.4, bright=3.6, low=-2.4), -14.2
    return dict(rain=rain, terrace=terrace, letters8=letters8, march8=march8, toll=toll, toll2=toll2)
