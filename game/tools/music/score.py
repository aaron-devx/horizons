"""Horizons music: the notes. All melodies are our own. The motif of the game is four notes: step up, leap up, step back (1 2 5 4).
It never comes home by itself: it hangs on the fourth note, like the isles on their chains. Text of a melody: note:length in units, '|' = bar line, r = rest."""
import re
from synth import num, name, PC
SCALES = dict(major=(0, 2, 4, 5, 7, 9, 11), minor=(0, 2, 3, 5, 7, 8, 10), harm=(0, 2, 3, 5, 7, 8, 10, 11), dorian=(0, 2, 3, 5, 7, 9, 10), phrygian=(0, 1, 3, 5, 7, 8, 10), mixo=(0, 2, 4, 5, 7, 9, 10), lydian=(0, 2, 4, 6, 7, 9, 11))
QUAL = {'': (0, 4, 7), 'm': (0, 3, 7), '7': (0, 4, 7, 10), 'm7': (0, 3, 7, 10), 'maj7': (0, 4, 7, 11), 'sus4': (0, 5, 7), 'sus2': (0, 2, 7), '7sus4': (0, 5, 7, 10), 'm6': (0, 3, 7, 9), '6': (0, 4, 7, 9), 'dim': (0, 3, 6), 'add9': (0, 2, 4, 7), 'madd9': (0, 2, 3, 7), '5': (0, 7)}
def pc(s): return (PC[s[0]] + s[1:].count('#') - s[1:].count('b')) % 12
class Chord:
    def __init__(s, t):
        s.t = t; a, _, b = t.partition('/'); m = re.match(r'([A-G][#b]?)(.*)', a); s.root = pc(m[1]); s.pcs = [(s.root + i) % 12 for i in QUAL[m[2]]]; s.bass = pc(b) if b else s.root; s.all = set(s.pcs) | {s.bass}
    def ladder(s, lo, hi=108): return [m for m in range(lo, hi) if m % 12 in s.pcs]
    def low(s, lo): return lo + (s.bass - lo) % 12
    def fifth(s, lo): p = s.pcs[2] if len(s.pcs) > 2 and s.pcs[2] != s.bass else s.root; p = s.pcs[-1] if len(s.pcs) == 2 and p == s.bass else p; return lo + (p - lo) % 12
class Piece:
    def __init__(s, nm, key, scale, unit, per, chords, group, loop=True, tail=0.0, warp=None, beats=None):
        s.name = nm; s.key = key; s.scale = scale; s.unit = unit; s.per = per; s.loop = loop; s.tail = tail; s.group = group; s.warp = warp; s.tr = []; s.ch = []; k = pc(key); s.pcs = {(k + i) % 12 for i in SCALES[scale]}
        for b in chords.replace('|', ' | ').split('|'):
            c = [Chord(x) for x in b.split()]
            if c: s.ch.append(c)
        s.bars = len(s.ch); s.sec = s.bars * per * unit; s.strong = [sum(group[:i]) for i in range(len(group))]
    def at(s, u):                              # units -> seconds; warp = the small swing of a dance
        if s.warp: g, f = s.warp; q = u % g; k = u - q; u = k + (q * f if q <= 1 else f + (q - 1) * (g - f) / (g - 1))
        return u * s.unit
    def chord(s, bar, u=0): c = s.ch[bar % s.bars]; return c[min(len(c) - 1, int(u * len(c) / s.per))]
    def mel(s, bar, text, v=.7, up=0, leg=.97, accent=.10, shape=True):
        out = []
        for i, b in enumerate(x for x in text.split('|') if x.strip()):
            u = 0.0
            for w in b.split():
                n, l = w.split(':'); l = float(l); g = n[0] == '^'; n = n.lstrip('^')
                if n != 'r':
                    m = num(n) + up; vv = v * (1 + (accent if u in s.strong[:1] else accent * .5 if u in s.strong else 0)) + (.012 * ((m - 70) % 24 - 6) * .5 if shape else 0); t0 = s.at((bar + i) * s.per + u); t1 = s.at((bar + i) * s.per + u + l); d = (t1 - t0) * leg
                    if g:                     # a short grace note from the scale step above
                        q = m + 1
                        while q % 12 not in s.pcs: q += 1
                        out.append((t0, .055, q, vv * .75)); t0 += .05; d -= .05
                    out.append((t0, d, m, min(1, vv)))
                u += l
            assert abs(u - s.per) < 1e-6, f'{s.name} bar {bar + i}: {u} units: {b}'
        return out
    def arp(s, bars, pat, lo, v=.6, ring=None, hi=108):
        out = []
        for b in bars:
            for p in pat:
                u, i, k = p[:3]; L = s.chord(b, u).ladder(lo, hi); m = L[min(i, len(L) - 1)]; t = s.at(b * s.per + u); d = ring or s.unit * 2; out.append((t, s.damp(b, u, m, d), m, v * k))
        return out
    def damp(s, b, u, m, d):                   # a player stops a string when the next chord does not want it
        c = s.ch[b % s.bars]; j = min(len(c) - 1, int(u * len(c) / s.per)); t = b * s.per + u
        for i in range(1, 5):
            j += 1
            if j >= len(c): b += 1; c = s.ch[b % s.bars]; j = 0
            e = s.at(b * s.per + j * s.per / len(c)) - s.at(t)
            if e >= d: return d
            if m % 12 not in c[j].pcs: return max(.08, e)
        return d
    def low(s, bars, pat, lo, v=.7, leg=.92):   # pattern: (unit, length, 'r' root | 'f' fifth | 'o' octave | number of half tones, strength)
        out = []
        for b in bars:
            for u, l, w, k in pat:
                c = s.chord(b, u); m = c.low(lo) if w == 'r' else c.fifth(lo) if w == 'f' else c.low(lo) + 12; out.append((s.at(b * s.per + u), s.unit * l * leg, m, v * k))
        return out
    def pad(s, bars, center, k=3, v=.6, leg=1.0, tie=True):   # voices go the shortest way
        out = []; prev = [center - 5 + 5 * i for i in range(k)]; run = {}
        for b in bars:
            cs = s.ch[b % s.bars]; L = s.per / len(cs)
            for j, c in enumerate(cs):
                best = None; lad = c.ladder(center - 14, center + 15)
                import itertools
                for q in itertools.combinations(lad, k):
                    if q[-1] - q[0] > 17 or q[0] == q[-1] or min(q[i + 1] - q[i] for i in range(k - 1)) < 3: continue
                    miss = len(set(c.pcs[:3]) - {x % 12 for x in q}) + .5 * len(set(c.pcs) - {x % 12 for x in q}); cost = sum(abs(a - p) for a, p in zip(q, prev)) + 5 * miss + .6 * abs(sum(q) / k - center)
                    if best is None or cost < best[0]: best = (cost, q)
                q = best[1]; prev = q; t = s.at(b * s.per + j * L); d = s.unit * L
                for m in q:
                    r = run.get(m)
                    if tie and r and abs(out[r][0] + out[r][1] - t) < .02 and out[r][1] < 5.5: out[r] = (out[r][0], out[r][1] + d, m, out[r][3])
                    else: out.append((t, d, m, v)); run[m] = len(out) - 1
        return [(t, d * leg, m, x) for t, d, m, x in out]
    def beat(s, bars, pat, v=.7):              # pattern: (unit, note, strength[, length])
        return [(s.at(b * s.per + p[0]), (p[3] if len(p) > 3 else .3), p[1], v * p[2]) for b in bars for p in pat]
    def add(s, label, inst, notes, level, pan=0.0, send=.25, kind='', **k): s.tr.append(dict(label=label, inst=inst, notes=sorted(notes), level=level, pan=pan, send=send, kind=kind, k=k)); return s
def scale_v(notes, f): return [(t, d, m, min(1, v * f)) for t, d, m, v in notes]
P = {}
# ===================================================================== lobby: evening in the harbour, a slow waltz, D major
def lobby():
    p = Piece('lobby', 'D', 'major', 2.0 / 6, 6, 'D|G|D/F#|A|Bm7|G|A7|D|' 'D|G/B|Bm|F#m|G|Gm|A7|D|' 'Bm|F#m|G|D|Em|A/C#|Bm7|A7|' 'D|G|D/F#|A|Bm7|G|A7|D|' 'G/D|D|Em7|A7sus4', (2, 2, 2)); A, B, C, D, E = range(0, 8), range(8, 16), range(16, 24), range(24, 32), range(32, 36)
    a = 'D5:2 E5:2 A5:2 | G5:4 F#5:1 E5:1 | F#5:3 E5:1 D5:2 | E5:5 r:1 | D5:2 E5:2 A5:2 | B5:4 A5:2 | ^G5:2 F#5:1 E5:1 C#5:2 | D5:5 r:1'
    a2 = 'D5:2 E5:2 A5:2 | G5:3 A5:1 G5:1 E5:1 | F#5:2 A5:2 B5:2 | A5:4 F#5:2 | B5:4 G5:2 | Bb5:4 G5:2 | A5:2 F#5:1 E5:1 C#5:2 | D5:5 r:1'
    b = 'F#5:3 E5:1 D5:2 | C#5:4 A4:2 | B4:2 D5:2 G5:2 | F#5:5 r:1 | G5:3 F#5:1 E5:2 | C#5:2 E5:2 A5:2 | F#5:3 E5:1 D5:2 | E5:4 C#5:2'
    a3 = 'D5:2 E5:2 A5:2 | G5:4 F#5:1 E5:1 | ^F#5:3 E5:1 D5:2 | E5:5 F#5:1 | D5:2 E5:2 A5:2 | B5:3 C#6:1 D6:2 | A5:2 G5:1 E5:1 C#5:2 | D5:6'
    p.add('melody whistle', 'whistle', p.mel(0, a, .62) + p.mel(24, a3, .72) + p.mel(34, 'B4:3 D5:1 E5:2 | D5:6', .45), -19, -.08, .42, 'lead')
    p.add('melody concertina', 'squeeze', p.mel(8, a2, .66, leg=.94) + p.mel(24, a3, .42, up=-12, leg=.94), -20, .12, .28, 'lead')
    p.add('melody cello', 'cello', p.mel(16, b, .7, up=-12, leg=1.02), -19.5, -.15, .4, 'lead')
    p.add('counter', 'strings', p.mel(8, 'F#4:4 E4:2 | D4:6 | D4:4 F#4:2 | C#4:6 | D4:6 | D4:4 Bb3:2 | C#4:4 E4:2 | F#4:3 E4:1 D4:2', .5, leg=1.02) + p.mel(24, 'F#4:4 A4:2 | B4:6 | A4:4 B4:2 | C#5:4 A4:2 | B4:2 A4:2 F#4:2 | D4:2 G4:2 B4:2 | A4:4 G4:2 | F#4:4 A4:2 | B4:6 | A4:6 | G4:6 | G4:6', .62, leg=1.02), -24, .25, .4, 'counter')
    pat = [(0, 1, .9), (1, 3, .55), (2, 4, .7), (3, 5, .55), (4, 4, .65), (5, 3, .5)]; pat2 = [(0, 1, .9), (1, 2, .5), (2, 4, .7), (3, 6, .55), (4, 5, .65), (5, 3, .5)]
    p.add('lute', 'lute', [x for i in list(A) + list(B) + list(D) for x in p.arp([i], pat if i % 2 else pat2, 45, .62, 1.5)] + p.arp([35], [(0, 1, .8), (2, 3, .6), (4, 4, .6)], 45, .6, 1.6), -22.5, -.35, .25, hum=9)
    p.add('harp', 'harp', p.arp(C, [(0, 1, .9), (1, 3, .6), (2, 5, .7), (3, 7, .7), (4, 5, .6), (5, 3, .5)], 45, .62, 2) + p.arp(E, [(0, 0, .9), (1, 2, .6), (2, 4, .65), (3, 6, .7), (4, 8, .7), (5, 9, .6)], 50, .6, 2) + p.arp([7, 15, 23, 31], [(3, 6, .5), (4, 7, .55), (5, 8, .6)], 57, .6, 2), -23.5, .38, .4, hum=10)
    p.add('bass', 'bass', p.low(A, [(0, 4, 'r', 1), (4, 2, 'f', .6)], 33, .62) + p.low(list(B) + list(D), [(0, 3.6, 'r', 1), (4, 2, 'f', .7)], 33, .7) + p.low(C, [(0, 5.5, 'r', .9)], 33, .62) + p.low(E, [(0, 5.5, 'r', .8)], 33, .6), -22, 0, .08)
    p.add('choir', 'choir_oo', p.pad(C, 59, 3, .5) + p.pad(D, 61, 3, .5) + p.pad(E, 59, 3, .42), -28, 0, .55)
    p.add('warm strings', 'strings', p.pad(range(0, 8), 55, 3, .32) + p.pad(range(8, 16), 55, 2, .4), -30, .05, .5)
    p.add('glockenspiel', 'glock', p.mel(19, 'r:2 A5:1 D6:1 F#6:2', .5) + p.mel(23, 'r:2 A5:1 C#6:1 E6:2', .5) + p.mel(31, 'r:2 F#6:2 A6:2', .5) + p.mel(32, 'D6:2 E6:2 A6:2 | F#6:4 r:2 | D6:2 E6:2 B6:2 | A6:4 r:2', .6), -29, .3, .5, 'lead')
    p.add('ship bell', 'bell', [(p.at(0), 3, num('D5'), .5), (p.at(16 * 6), 3, num('B4'), .4), (p.at(24 * 6), 3, num('D5'), .6), (p.at(24 * 6 + 2), 3, num('A5'), .3)], -33, -.45, .8)
    p.add('frame drum', 'frame', p.beat(list(B) + list(D), [(0, 0, .8), (2, 2, .4), (4, 1, .32), (5, 2, .22)], .6) + p.beat(C, [(0, 0, .6), (4, 2, .3)], .5) + p.beat([15, 23], [(3, 2, .4), (4, 1, .5), (5, 1, .5)], .6), -29, .1, .3)
    p.add('shaker', 'shaker', p.beat(D, [(2, 0, .7), (3, 0, .35), (4, 0, .55), (5, 0, .4)], .5), -37, .3, .2, hum=8)
    p.add('water', 'water', [(p.at(b * 6 + (b % 3)), 3.2, 60, .6 + .3 * (b % 2)) for b in range(0, 36, 3)], -40, 0, .1)
    return p, dict(t60=1.9, wet=.95, dark=4600, press=1.8, bright=3.5, low=-1), -16
# ===================================================================== quay: night, E minor with the raised sixth
def quay():
    p = Piece('quay', 'E', 'dorian', 3.5 / 8, 8, 'Em|D/F#|Em/C|Bm7|Em|G|Am7|Bm|' 'Em/C|G/B|Am|Em|Em/C|D|Em7|Em', (4, 4)); A, B = range(0, 8), range(8, 16)
    a = 'E5:2 F#5:2 B5:4 | A5:5 G5:1 F#5:2 | G5:4 E5:4 | F#5:6 r:2 | E5:2 F#5:2 B5:4 | D6:3 B5:1 A5:2 G5:2 | A5:3 G5:1 E5:4 | F#5:6 r:2'
    b = 'E5:3 D5:1 B4:4 | D5:4 B4:4 | C5:2 D5:2 E5:4 | B4:6 r:2 | E5:3 F#5:1 G5:4 | A5:4 F#5:4 | B5:3 A5:1 G5:2 D5:2 | E5:6 r:2'
    p.add('melody whistle', 'whistle', p.mel(0, a, .55), -20.5, .15, .7, 'lead')
    p.add('melody piano', 'piano', p.mel(8, b, .62, leg=1.05) + p.mel(4, 'r:4 E4:2 F#4:2 | B4:4 r:4 | r:4 C5:2 B4:2 | A4:4 r:4', .4), -20, -.1, .4, 'lead')
    p.add('piano left', 'piano', p.arp(A, [(0, 0, .8), (1, 2, .5), (2, 3, .5), (3, 4, .55), (4, 5, .55), (5, 4, .45), (6, 3, .45), (7, 2, .4)], 43, .5, 1.4) + p.arp(B, [(0, 0, .8), (2, 2, .5), (3, 3, .45), (4, 4, .55), (6, 3, .45)], 43, .5, 1.7), -24, -.12, .35, hum=12)
    p.add('harp', 'harp', p.arp(B, [(1, 5, .5), (3, 7, .6), (5, 8, .6), (7, 6, .5)], 52, .55, 2.2) + p.arp([3, 7], [(5, 5, .4), (6, 6, .45), (7, 7, .5)], 52, .6, 2), -26, .4, .5, hum=14)
    p.add('bass', 'bass', p.low(range(16), [(0, 7, 'r', .9)], 33, .5) + p.low([3, 7, 11], [(6, 2, 'f', .5)], 33, .5), -23, 0, .1)
    p.add('night strings', 'strings', p.pad(range(16), 57, 3, .4), -28, .1, .55)
    p.add('choir', 'choir_oo', p.pad(B, 62, 2, .4), -30, -.1, .7)
    p.add('cello', 'cello', p.mel(8, 'G3:8 | G3:4 D3:4 | E3:8 | G3:6 F#3:2 | E3:8 | F#3:8 | G3:8 | E3:8', .45, leg=1.02), -26, -.25, .4, 'counter')
    p.add('low bell', 'bell', [(p.at(0), 4, num('E4'), .6), (p.at(8 * 4), 4, num('B3'), .45), (p.at(8 * 8), 4, num('E4'), .55), (p.at(8 * 15 + 4), 3, num('E5'), .25)], -31, .5, 1.0)
    p.add('water', 'water', [(p.at(b * 8 + 3 * (b % 4 == 0)), 3.6, 60, .6 + .3 * (b % 4 == 0)) for b in range(0, 16, 2)], -37, 0, .15)
    return p, dict(t60=2.6, wet=1.05, dark=4200, press=1.6, bright=3), -17
# ===================================================================== field: a walk in the sun, 6/8, G major
def field():
    p = Piece('field', 'G', 'major', 60 / 106 / 3, 6, 'G|C|G/B|D|G|C|D7|G|' 'G|C|Em|D|C|G/B|D7|G|' 'Em|Bm|C|G|Am|Em|A7|D|' 'G|C|G/B|D|G|C|D7|G|' 'G|F|C|G|G|F|D|D7|' 'G|C|Em|D|C|G/B|D7|G', (3, 3), warp=(3, 1.09)); A, A2, B, A3, C, A4 = [range(i, i + 8) for i in range(0, 48, 8)]
    a = 'G4:2 A4:1 D5:3 | C5:3 B4:1 A4:1 G4:1 | B4:2 G4:1 D5:2 B4:1 | ^A4:5 D4:1 | G4:2 A4:1 D5:3 | E5:2 D5:1 C5:2 A4:1 | F#4:1 A4:1 C5:1 B4:2 A4:1 | G4:5 D4:1'
    a2 = 'G4:2 A4:1 D5:3 | C5:2 E5:1 G5:3 | ^G5:2 E5:1 B4:3 | A4:2 B4:1 A4:3 | C5:2 D5:1 E5:3 | D5:2 B4:1 G4:3 | A4:1 B4:1 A4:1 F#4:2 A4:1 | G4:5 r:1'
    b = 'E5:3 B4:2 E5:1 | D5:2 B4:1 F#4:3 | E5:2 D5:1 C5:2 E5:1 | D5:5 r:1 | C5:2 B4:1 A4:2 C5:1 | B4:2 G4:1 E4:3 | C#5:2 B4:1 A4:2 E5:1 | D5:3 A4:2 F#4:1'
    c = 'D5:1 D5:1 D5:1 B4:2 G4:1 | C5:1 C5:1 C5:1 A4:2 F4:1 | E4:2 G4:1 C5:2 E5:1 | ^D5:5 r:1 | D5:1 D5:1 E5:1 D5:2 B4:1 | C5:1 C5:1 D5:1 C5:2 A4:1 | F#4:2 A4:1 D5:2 A4:1 | C5:1 B4:1 A4:1 F#4:2 D4:1'
    p.add('melody whistle', 'whistle', p.mel(0, a, .66, up=12, leg=.92) + p.mel(24, a, .7, up=12, leg=.92) + p.mel(40, a2, .76, up=12, leg=.92), -19.5, -.1, .3, 'lead')
    p.add('melody fiddle', 'cello', p.mel(8, a2, .72, up=0, leg=.95) + p.mel(16, b, .72, leg=1.0) + p.mel(40, a2, .55, leg=.95), -20, .18, .3, 'lead', hum=5)
    p.add('melody concertina', 'squeeze', p.mel(32, c, .72, leg=.82) + p.mel(24, a, .4, leg=.9), -20.5, .1, .22, 'lead')
    p.add('counter', 'strings', p.mel(16, 'G4:6 | F#4:6 | E4:6 | G4:6 | E4:6 | G4:3 B3:3 | E4:6 | F#4:3 A4:3', .5, leg=1.02) + p.mel(24, 'B3:6 | E4:6 | D4:6 | F#4:6 | B3:3 D4:3 | E4:3 G4:3 | F#4:6 | D4:6', .5, leg=1.02) + p.mel(40, 'B4:6 | C5:3 G4:3 | G4:6 | F#4:6 | G4:6 | G4:3 D4:3 | F#4:6 | D4:5 r:1', .55, leg=1.02), -25, .28, .4, 'counter')
    st = [(0, 1, 1), (0.06, 3, .8), (0.12, 4, .8), (2, 2, .45), (2.05, 4, .5), (3, 1, .8), (3.06, 3, .7), (3.12, 5, .7), (5, 3, .45), (5.05, 5, .5)]
    p.add('cittern', 'cittern', p.arp(range(48), st, 48, .6, .34), -23, -.42, .18, hum=5)
    p.add('lute', 'lute', p.arp(list(A) + list(A3), [(0, 1, .8), (1, 3, .5), (2, 4, .6), (3, 5, .7), (4, 4, .5), (5, 3, .55)], 50, .55, .6) + p.arp(list(B), [(0, 1, .8), (2, 3, .5), (3, 5, .7), (5, 4, .5)], 50, .55, .8), -25, .42, .22, hum=6)
    p.add('bass', 'bass', p.low(range(48), [(0, 2.6, 'r', 1), (3, 2.2, 'f', .75)], 31, .7) + p.low([7, 15, 23, 31, 39], [(5, 1, 'f', .6)], 31, .7), -21, 0, .06, hum=4)
    p.add('frame drum', 'frame', p.beat(range(8, 48), [(0, 0, .9), (2, 2, .4), (3, 1, .5), (5, 2, .45)], .68) + p.beat(range(0, 8), [(0, 0, .6), (3, 2, .45)], .6) + p.beat([7, 15, 23, 31, 39, 47], [(4, 1, .6), (4.5, 1, .45), (5, 1, .7)], .7) + p.beat(C, [(1, 1, .3), (4, 1, .35), (5, 1, .5)], .7), -25, .05, .2, hum=4)
    p.add('shaker', 'shaker', p.beat(range(8, 48), [(0, 0, .8), (1, 0, .4), (2, 0, .6), (3, 0, .75), (4, 0, .4), (5, 0, .6)], .5), -33, .35, .12, hum=4)
    p.add('spoons', 'spoons', p.beat(C, [(2, 1, .7), (3, 0, .5), (5, 1, .8), (5.5, 1, .4)], .6) + p.beat(A4, [(2, 1, .5), (5, 1, .6)], .6), -32, -.3, .15, hum=4)
    p.add('glockenspiel', 'glock', p.mel(12, 'r:3 C6:1 E6:1 G6:1 | r:6', .5) + p.mel(19, 'r:3 G5:1 B5:1 D6:1', .5) + p.mel(23, 'r:3 A5:1 D6:1 F#6:1', .5) + p.mel(40, 'G5:2 A5:1 D6:3 | r:6 | r:6 | r:6 | C6:2 D6:1 E6:3 | r:6 | r:6 | G6:3 r:3', .55), -29, .3, .4, 'lead')
    return p, dict(t60=1.2, wet=.75, dark=5200, press=2.0, bright=2, low=-1.5), -16
# ===================================================================== cave: E phrygian, drops, low choir, a slow winch
def cave():
    p = Piece('cave', 'E', 'phrygian', 3.5 / 8, 8, 'Em|F|Em|Am/E|C|G/B|Am|B|' 'Em|F|Em|Am|F|C/E|F|B', (4, 4)); A, B = range(0, 8), range(8, 16)
    p.add('reed', 'reed', p.mel(0, 'E4:2 F4:2 B4:4 | A4:6 r:2 | G4:3 F4:1 E4:4 | r:8 | E4:2 G4:2 C5:4 | B4:5 A4:1 G4:2 | A4:3 G4:1 E4:4 | F#4:6 r:2', .6, leg=1.0) + p.mel(12, 'A4:2 G4:2 F4:4 | E4:4 G4:4 | A4:2 C5:2 F5:4 | D#5:4 B4:4', .5), -19.5, -.12, .75, 'lead')
    p.add('choir melody', 'choir', p.mel(8, 'E4:2 F4:2 B4:4 | A4:4 F4:4 | G4:6 F4:2 | E4:8 | C4:8 | C4:4 E4:4 | F4:8 | F#4:4 D#4:4', .6, up=-12, leg=1.03) + p.mel(8, 'E4:2 F4:2 B4:4 | A4:4 F4:4 | G4:6 F4:2 | E4:8', .5, leg=1.03), -21, 0, .75, 'lead')
    p.add('low choir', 'choir_oo', p.low(range(16), [(0, 8.1, 'r', 1)], 40, .6, 1) + p.low(range(16), [(0, 8.1, 'f', .8)], 45, .5, 1), -25, 0, .6)
    p.add('dark strings', 'strings', p.pad(range(16), 55, 3, .4), -27, .15, .55)
    p.add('deep bass', 'bass', p.low(range(16), [(0, 6, 'r', 1), (6, 2, 'r', .5)], 28, .7), -21.5, 0, .15)
    p.add('deep drum', 'taiko', p.beat(range(0, 16, 2), [(0, 33, .8, 1), (3, 33, .35, 1)], .6) + p.beat([7, 15], [(4, 36, .4, 1), (6, 33, .5, 1), (7, 33, .6, 1)], .6), -26, 0, .7)
    p.add('winch', 'tick', p.beat(range(16), [(0, 76, .8), (2, 74, .5), (4, 76, .65), (6, 74, .5)], .5) + p.beat(B, [(1, 71, .3), (3, 71, .3), (5, 71, .3), (7, 71, .35)], .5), -34, -.5, .6, hum=3)
    p.add('drops', 'drop', p.mel(0, 'r:3 B5:1 r:4 | r:6 E6:2 | r:1 G5:1 r:6 | r:5 A5:1 r:2 | r:2 E6:1 r:5 | r:7 D6:1 | r:3 C6:1 r:4 | r:8 | r:5 B5:1 r:2 | r:2 A5:1 r:5 | r:6 E6:1 r:1 | r:8 | r:3 C6:1 r:4 | r:6 G5:1 r:1 | r:1 A5:1 r:6 | r:8', .6), -29, .35, .9, delay=(p.unit * 1.5, .55, .5))
    p.add('glass', 'glock', p.mel(3, 'r:2 E5:1 F5:1 B5:4', .5) + p.mel(7, 'r:4 F#5:2 D#5:2', .4) + p.mel(11, 'r:2 E5:1 A5:1 C6:4', .5), -31, -.35, .9, 'lead', delay=(p.unit * 1.5, .5, .4))
    p.add('chains', 'chain', [(p.at(3 * 8 + 4), 1.5, 60, .6), (p.at(11 * 8 + 4), 1.7, 60, .6), (p.at(15 * 8 + 2), 1.0, 60, .4)], -34, .55, .8)
    return p, dict(t60=3.6, wet=1.15, dark=3600, press=1.6, bright=4), -17
# ===================================================================== fight: D minor, 140 beats
def fight():
    p = Piece('fight', 'D', 'harm', 60 / 140 / 2, 8, 'Dm|Bb|F|C|Dm|Bb|Gm|A|' 'Dm|Bb|F|C|Dm|Bb|C|Dm|' 'Bb|C|Am|Dm|Bb|F/A|Gm|A|' 'Dm|Bb|F|C|Dm|Bb|Gm A|Dm|' 'Dm|Dm|Bb C|A', (4, 4)); A, A2, B, A3 = [range(i, i + 8) for i in range(0, 32, 8)]; K = range(32, 36)
    a = 'D5:1 E5:1 A5:4 G5:2 | F5:3 E5:1 D5:4 | C5:1 F5:1 A5:4 G5:1 F5:1 | E5:3 D5:1 E5:2 C5:2 | D5:1 E5:1 A5:4 C6:2 | Bb5:3 A5:1 F5:2 D5:2 | G5:3 A5:1 Bb5:2 G5:2 | A5:3 G5:1 E5:2 C#5:2'
    a2 = 'D5:1 E5:1 A5:4 G5:2 | F5:3 E5:1 D5:4 | C5:1 F5:1 A5:4 G5:1 F5:1 | E5:3 D5:1 E5:2 G5:2 | A5:1 G5:1 F5:2 A5:2 D6:2 | D6:3 C6:1 Bb5:2 F5:2 | G5:3 F5:1 E5:2 C5:2 | D5:6 r:2'
    b = 'D5:3 F5:1 Bb5:4 | G5:3 A5:1 G5:2 E5:2 | A5:3 G5:1 E5:4 | F5:3 E5:1 D5:4 | D5:2 F5:2 Bb5:3 A5:1 | A5:3 G5:1 F5:4 | G5:2 A5:2 Bb5:4 | A5:2 G5:2 E5:2 C#5:2'
    a3 = 'D5:1 E5:1 A5:4 G5:2 | F5:3 E5:1 D5:4 | C5:1 F5:1 A5:4 G5:1 F5:1 | E5:3 D5:1 E5:2 G5:2 | A5:1 G5:1 F5:2 A5:2 D6:2 | D6:3 C6:1 Bb5:2 F5:2 | G5:2 Bb5:2 A5:2 E5:2 | D5:6 r:2'
    p.add('melody whistle', 'whistle', p.mel(0, a, .75, leg=.93) + p.mel(8, a2, .8, leg=.93) + p.mel(24, a3, .85, leg=.93), -18, -.08, .25, 'lead', hum=4)
    p.add('melody strings', 'strings', p.mel(16, b, .8, leg=1.0) + p.mel(8, a2, .5, up=-12) + p.mel(24, a3, .62, up=-12), -20, .15, .3, 'lead', hum=4, eq=[(2600, 2, 1)])
    p.add('concertina', 'squeeze', p.mel(24, a3, .55, leg=.9) + p.mel(16, 'F5:4 D5:4 | E5:4 C5:4 | C5:4 A4:4 | A4:6 r:2 | Bb4:4 D5:4 | C5:6 r:2 | D5:4 G4:4 | E5:4 E4:4', .42, leg=.95), -22.5, .2, .2, 'lead')
    ost = [(0, 0, 1), (1, 0, .55), (2, 3, .8), (3, 0, .5), (4, 2, .9), (5, 0, .5), (6, 3, .8), (7, 2, .6)]; ost2 = [(0, 0, 1), (.5, 0, .4), (1, 0, .55), (2, 3, .85), (3, 0, .5), (3.5, 0, .4), (4, 2, .9), (5, 0, .5), (6, 3, .85), (6.5, 3, .45), (7, 2, .65)]
    p.add('spiccato', 'spicc', p.arp(A, ost, 55, .7, .13) + p.arp(list(A2) + list(B) + list(A3), ost2, 55, .75, .13) + p.arp(K, [(i / 2, 0 if i % 4 else 3, 1 if i % 4 == 0 else .5) for i in range(16)], 55, .8, .12), -22, .3, .2, hum=3)
    p.add('low strings', 'cello', p.low(range(32), [(0, 1.5, 'r', 1), (3, 1, 'r', .7), (4, 1.5, 'f', .85), (6, 1, 'r', .7), (7, 1, 'o', .6)], 38, .75, .85) + p.mel(32, 'D3:1 E3:1 A3:4 G3:2 | D3:1 E3:1 A3:4 G3:2 | F3:3 D3:1 G3:3 E3:1 | A3:3 G3:1 E3:2 C#3:2', .85, leg=.95), -22, -.25, .2, 'counter', hum=3)
    p.add('bass', 'bass', p.low(range(34), [(0, .9, 'r', 1), (1, .8, 'r', .55), (2, .8, 'r', .7), (3, .8, 'r', .75), (4, .9, 'r', .95), (5, .8, 'r', .55), (6, .9, 'f', .8), (7, .8, 'r', .6)], 33, .78, .95) + p.low([34, 35], [(0, .9, 'r', 1), (2, .9, 'r', .8), (4, .9, 'r', 1), (6, .9, 'r', .8)], 33, .8, .95), -20.5, 0, .05, hum=3)
    p.add('choir', 'choir_ah', p.pad(B, 62, 3, .5) + p.pad(A3, 62, 3, .6) + p.pad(range(34, 36), 60, 3, .6), -26, 0, .45)
    p.add('cittern', 'cittern', p.arp(range(0, 32), [(0, 2, .9), (.05, 4, .7), (3, 3, .6), (3.05, 5, .6), (6, 2, .8), (6.05, 4, .7), (7, 4, .45)], 50, .6, .3), -25.5, -.45, .15, hum=3)
    p.add('taiko', 'taiko', p.beat(range(32), [(0, 38, 1, 1), (3, 38, .6, 1), (4, 41, .5, 1), (6, 38, .75, 1)], .75) + p.beat([7, 15, 23, 31], [(5, 43, .6, 1), (6, 41, .7, 1), (7, 38, .8, 1)], .8) + p.beat([32, 33], [(0, 38, 1, 1), (2, 41, .5, 1), (3, 38, .8, 1), (4, 38, .9, 1), (6, 41, .7, 1), (7, 41, .6, 1)], .85) + p.beat([34, 35], [(0, 38, 1, 1), (1, 41, .5, 1), (2, 38, .8, 1), (3, 41, .6, 1), (4, 38, 1, 1), (5, 41, .7, 1), (6, 38, .9, 1), (6.5, 41, .7, 1), (7, 38, 1, 1), (7.5, 41, .8, 1)], .85), -21, 0, .22, hum=2)
    p.add('frame drum', 'frame', p.beat(range(36), [(0, 0, .5), (1, 1, .35), (2, 1, .9), (3, 1, .35), (4, 0, .5), (5, 1, .4), (6, 1, .95), (7, 1, .45), (7.5, 1, .35)], .75), -24.5, .15, .15, hum=2)
    p.add('toms', 'tom', p.beat([7, 23], [(4, 50, .6), (4.5, 50, .5), (5, 47, .7), (5.5, 47, .6), (6, 45, .8), (6.5, 45, .7), (7, 43, .9), (7.5, 43, .8)], .8) + p.beat([15, 31, 35], [(6, 47, .8), (6.5, 47, .6), (7, 43, .9), (7.5, 43, .8)], .85), -27, -.2, .25, hum=2)
    p.add('shaker', 'shaker', p.beat(range(4, 36), [(i / 2, 0, 1 if i % 4 == 0 else .7 if i % 2 == 0 else .4) for i in range(16)], .5), -32, .4, .08, hum=2)
    p.add('anvil', 'anvil', p.beat([0, 8, 16, 24, 32, 34], [(0, 69, .8, 1)], .7) + p.beat([33, 35], [(4, 74, .5, 1)], .7), -31, -.5, .4)
    p.add('swell', 'swell', [(p.at(b * 8), p.at(8), 60, .7) for b in (7, 15, 23, 35)], -32, 0, .1, hum=0)
    return p, dict(t60=1.15, wet=.7, dark=5000, press=2.4, bright=3, low=-2.5), -14
# ===================================================================== boss: C minor with the low second in the chords, five beats in a bar (3 3 2 2)
def boss():
    p = Piece('boss', 'C', 'minor', 2.5 / 10, 10, 'Cm|Cm|Cm|Db|' 'Cm|Fm|Ab|G|Cm|Ab|Db|G|' 'Fm|Eb|Db|G|Ab|Fm|Db|G|' 'Cm|Fm|Ab|G|Cm|Ab|Db|Gsus4 G', (3, 3, 2, 2)); I, A, B, A2 = range(0, 4), range(4, 12), range(12, 20), range(20, 28)
    a = 'C4:3 D4:3 G4:4 | F4:6 Eb4:2 C4:2 | Eb4:3 C4:3 Ab3:4 | D4:6 B3:4 | C4:3 D4:3 G4:4 | Ab4:6 G4:2 F4:2 | F4:3 Ab4:3 Db5:4 | D5:6 B4:4'
    b = 'Ab4:3 C5:3 F5:4 | Eb5:6 Bb4:4 | Db5:3 F5:3 Ab5:4 | G5:6 F5:2 D5:2 | C5:3 Eb5:3 Ab5:4 | Ab5:3 F5:3 C5:4 | Db5:6 F5:4 | D5:6 B4:4'
    a2 = 'C4:3 D4:3 G4:4 | F4:6 Eb4:2 C4:2 | Eb4:3 C4:3 Ab3:4 | D4:6 B3:4 | C4:3 D4:3 G4:4 | Ab4:6 G4:2 F4:2 | F4:3 Ab4:3 Db5:4 | C5:5 B4:5'
    p.add('choir low', 'choir_ah', p.mel(4, a, .8, leg=1.0) + p.mel(4, a, .4, up=-12, leg=1.0) + p.mel(20, a2, .85, leg=1.0) + p.mel(20, a2, .5, up=-12, leg=1.0), -19.5, 0, .4, 'lead', hum=8)
    p.add('horns', 'horn', p.mel(4, a, .75, leg=.98) + p.mel(12, b, .5, up=-12, leg=.98) + p.mel(20, a2, .9, leg=.98), -19.5, -.12, .3, 'lead', hum=5)
    p.add('high strings', 'strings', p.mel(12, b, .8, leg=1.0) + p.mel(20, a2, .72, up=12, leg=1.0), -19.5, .15, .3, 'lead', eq=[(2600, 2, 1)])
    p.add('reed', 'reed', p.mel(8, 'C4:3 D4:3 G4:4 | Ab4:6 G4:2 F4:2 | F4:3 Ab4:3 Db5:4 | D5:6 B4:4', .55) + p.mel(12, b, .6, up=-12) + p.mel(20, a2, .6), -22.5, -.2, .3, 'lead')
    r1 = [(0, 2.6, 'r', 1), (3, 2.6, 'r', .9), (6, 1.7, 'r', .85), (8, 1.7, 'f', .85)]
    p.add('low strings', 'cello', p.low(list(A) + list(B) + list(A2), r1, 36, .8, .95) + p.mel(0, 'C3:3 C3:3 Eb3:2 F3:2 | C3:3 C3:3 G3:2 F3:2 | C3:3 C3:3 Eb3:2 F3:2 | Db3:3 Db3:3 Ab3:2 F3:2', .8), -21.5, -.2, .2, 'counter', hum=4)
    p.add('bass', 'bass', p.low(range(4, 28), [(0, 1.4, 'r', 1), (1.5, 1.2, 'r', .55), (3, 1.4, 'r', .9), (4.5, 1.2, 'r', .55), (6, 1.6, 'r', .9), (8, 1.6, 'f', .8)], 31, .8, .95) + p.mel(0, 'C2:3 C2:3 Eb2:2 F2:2 | C2:3 C2:3 G2:2 F2:2 | C2:3 C2:3 Eb2:2 F2:2 | Db2:3 Db2:3 Ab1:2 F2:2', .8), -21, 0, .05, hum=3)
    p.add('spiccato', 'spicc', p.arp(A, [(0, 2, 1), (1, 1, .5), (2, 1, .55), (3, 3, .95), (4, 1, .5), (5, 1, .55), (6, 2, .85), (7, 1, .5), (8, 3, .85), (9, 1, .55)], 48, .7, .13) + p.arp(list(B) + list(A2), [(0, 3, 1), (.5, 1, .4), (1, 1, .5), (2, 2, .55), (3, 4, .95), (3.5, 1, .4), (4, 1, .5), (5, 2, .55), (6, 3, .85), (7, 1, .5), (8, 4, .85), (8.5, 2, .4), (9, 2, .55)], 48, .72, .13), -23.5, .32, .2, hum=3)
    p.add('choir pad', 'choir_oo', p.pad(I, 55, 3, .5) + p.pad(B, 60, 3, .6), -25.5, 0, .5)
    p.add('taiko', 'taiko', p.beat(list(I) + list(A) + list(A2), [(0, 33, 1, 1), (3, 33, .85, 1), (6, 36, .65, 1), (8, 36, .75, 1)], .85) + p.beat(B, [(0, 33, 1, 1), (3, 33, .7, 1), (5, 40, .4, 1), (6, 36, .7, 1), (7, 40, .4, 1), (8, 36, .8, 1), (9, 40, .5, 1)], .85) + p.beat([3, 11, 19, 27], [(5, 40, .6, 1), (7, 40, .7, 1), (9, 36, .85, 1), (9.5, 36, .7, 1)], .85), -20.5, 0, .3, hum=2)
    p.add('frame drum', 'frame', p.beat(range(2, 28), [(1, 1, .4), (2, 1, .5), (3, 0, .5), (4, 1, .45), (5, 1, .5), (6, 1, .85), (7, 1, .4), (8, 1, .9), (9, 1, .5), (9.5, 1, .35)], .7), -26, .2, .2, hum=2)
    p.add('toms', 'tom', p.beat([11, 19, 27], [(6, 50, .7), (6.5, 50, .6), (7, 47, .75), (7.5, 47, .65), (8, 45, .8), (8.5, 45, .7), (9, 41, .9), (9.5, 41, .85)], .85), -28, -.25, .3, hum=2)
    p.add('anvil', 'anvil', p.beat(list(I) + list(A) + list(A2), [(6, 62, .6, 1)], .6) + p.beat([4, 8, 12, 16, 20, 24], [(0, 57, .9, 1)], .7) + p.beat(B, [(8, 64, .5, 1)], .6), -28, -.45, .4, hum=3)
    p.add('chains', 'chain', [(p.at(b * 10 + 6), 1.0, 60, .8) for b in (1, 3, 7, 11, 15, 19, 23, 27)], -30, .5, .4)
    p.add('deep bell', 'bell', [(p.at(b * 10), 4, num('C4') if b not in (12, 16) else num('F4') if b == 12 else num('Eb4'), .7) for b in (0, 4, 8, 12, 16, 20, 24)], -29, .25, .7)
    p.add('swell', 'swell', [(p.at(b * 10), p.at(10), 60, .7) for b in (3, 11, 19, 27)], -32, 0, .1, hum=0)
    return p, dict(t60=1.9, wet=.8, dark=4300, press=2.4, bright=4, low=-2.5), -14
# ===================================================================== sad: piano and a cello, D minor
def sad():
    p = Piece('sad', 'D', 'harm', 2.9 / 6, 6, 'Dm|Gm/Bb|C|F|Bb|Gm|A7sus4|A|' 'F|C/E|Dm|Am|Bb|Gm|A7|Dm', (2, 2, 2)); A, B = range(0, 8), range(8, 16)
    a = 'D5:2 E5:2 A5:2 | G5:5 r:1 | E5:2 F5:1 E5:1 C5:2 | A4:5 r:1 | D5:2 E5:1 F5:3 | Bb5:3 A5:1 G5:2 | A5:4 G5:2 | E5:3 C#5:3'
    b = 'C5:3 A5:3 | G5:3 E5:3 | F5:3 D5:3 | E5:4 C5:2 | D5:2 F5:2 Bb5:2 | G5:4 Bb4:2 | A4:2 E5:2 C#5:2 | D5:5 r:1'
    p.add('melody piano', 'piano', p.mel(0, a, .62, leg=1.05) + p.mel(8, b, .4, leg=1.05), -19, -.05, .4, 'lead', hum=10)
    p.add('melody cello', 'cello', p.mel(8, b, .7, up=-12, leg=1.03) + p.mel(4, 'F3:6 | G3:4 Bb3:2 | D4:4 A3:2 | E4:3 C#4:3', .45, leg=1.02), -19.5, .15, .45, 'lead', hum=8)
    p.add('piano left', 'piano', p.arp(range(16), [(0, 0, .85), (1, 2, .5), (2, 3, .55), (3, 4, .55), (4, 3, .5), (5, 2, .45)], 38, .5, 1.6), -23.5, -.1, .35, hum=12)
    p.add('strings', 'strings', p.pad(range(0, 8), 53, 3, .28) + p.pad(B, 57, 3, .5), -27, .1, .6)
    p.add('choir', 'choir_oo', p.pad(range(12, 16), 62, 2, .45), -31, 0, .7)
    p.add('bass', 'bass', p.low(B, [(0, 5.5, 'r', .9)], 33, .5), -24, 0, .1)
    p.add('glass', 'glock', p.mel(1, 'r:3 D6:1 r:2', .35) + p.mel(3, 'r:2 F5:1 A5:1 C6:2', .4) + p.mel(15, 'r:2 D6:1 E6:1 A6:2', .45), -31, .3, .7, 'lead')
    return p, dict(t60=2.4, wet=1.0, dark=3800, press=1.5, bright=2), -17
# ===================================================================== calm: people talk, C major
def calm():
    p = Piece('calm', 'C', 'major', 3.0 / 8, 8, 'C|F|C/E|G|Am|F|G|C|' 'F|C/E|Dm|Am|F|G|Am/F|Gsus4 G', (4, 4)); A, B = range(0, 8), range(8, 16)
    a = 'C5:2 D5:2 G5:4 | F5:5 E5:1 C5:2 | E5:3 D5:1 C5:4 | D5:6 r:2 | C5:2 D5:2 E5:4 | A5:3 G5:1 F5:4 | D5:3 E5:1 D5:2 B4:2 | C5:6 r:2'
    b = 'A4:3 C5:1 F5:4 | E5:4 G4:4 | D5:3 E5:1 F5:4 | E5:6 r:2 | A5:2 G5:2 F5:4 | G5:3 F5:1 D5:4 | C5:4 A4:4 | G4:4 B4:4'
    p.add('melody lute', 'lute', p.mel(0, a, .72, leg=1.15), -19, .1, .35, 'lead', hum=10)
    p.add('melody whistle', 'whistle', p.mel(8, b, .5), -20.5, -.1, .5, 'lead')
    p.add('harp', 'harp', p.arp(A, [(0, 0, .8), (2, 2, .5), (3, 3, .5), (4, 4, .6), (6, 3, .5)], 45, .5, 2) + p.arp(B, [(0, 0, .8), (1, 2, .5), (2, 3, .55), (3, 4, .5), (4, 5, .6), (5, 4, .5), (6, 3, .5), (7, 2, .4)], 45, .5, 1.8), -23, -.35, .35, hum=12)
    p.add('strings', 'strings', p.pad(range(16), 57, 3, .4), -27.5, .12, .5)
    p.add('counter', 'cello', p.mel(8, 'F3:8 | G3:4 E3:4 | F3:4 A3:4 | C4:6 B3:2 | A3:8 | B3:4 G3:4 | A3:4 C4:4 | D4:4 D4:4', .45, leg=1.02), -25.5, -.2, .4, 'counter')
    p.add('bass', 'bass', p.low(range(16), [(0, 5.5, 'r', .9), (6, 2, 'f', .5)], 33, .55), -22.5, 0, .1)
    p.add('glockenspiel', 'glock', p.mel(3, 'r:4 G5:1 B5:1 D6:2', .4) + p.mel(7, 'r:4 C6:1 E6:1 G6:2', .4) + p.mel(15, 'r:4 D6:2 G6:2', .4), -31, .35, .6, 'lead')
    p.add('frame drum', 'frame', p.beat(B, [(0, 0, .6), (3, 2, .3), (4, 2, .4), (6, 2, .3)], .5), -31, 0, .4)
    return p, dict(t60=1.8, wet=.9, dark=4400, press=1.6, bright=5), -17
# ===================================================================== summon: it goes up and up (roots climb by three half tones, high notes fade out, low ones fade in)
def summon():
    p = Piece('summon', 'D', 'lydian', 3.0 / 12, 12, 'D|G/D|F|Bb/F|Ab|Db/Ab|B|E/B', (3, 3, 3, 3)); import math
    roots = [2, 2, 5, 5, 8, 8, 11, 11]; H = []; G = []; S = []; W = []
    for b in range(8):
        k = roots[b]; h = b % 2; L = [m for m in range(50, 100) if m % 12 in {(k + 5 * h + x) % 12 for x in (0, 2, 4, 7, 9)}]; i0 = next(i for i, m in enumerate(L) if m >= 50 + (h * 9)); k2 = roots[(b + 1) % 8] + 5 * (1 - h); nxt = {(k2 + x) % 12 for x in (0, 2, 4, 7, 9)}; ring = lambda u, m, d: d if m % 12 in nxt else min(d, p.at(12 - u))
        for i in range(12): m = L[min(len(L) - 1, i0 + i)]; g = math.exp(-((m - 72) / 15) ** 2); H.append((p.at(b * 12 + i), ring(i, m, 1.8), m, .25 + .5 * g))
        for i in range(0, 12, 2): m = L[min(len(L) - 1, i0 + i + 5)]; g = math.exp(-((m - 86) / 11) ** 2); G.append((p.at(b * 12 + i + 1), ring(i + 1, m, 1), m, .15 + .5 * g))
        root = 60 + (k - 60) % 12
        if h == 0:
            for u, l, x in ((0, 3, 0), (3, 3, 2), (6, 12, 7)): S.append((p.at(b * 12 + u), p.at(l), root + x, .6))
        else:
            S.append((p.at(b * 12), p.at(11), root + 5, .55)); W += [(p.at(b * 12 + u), p.at(l), root + x, .5) for u, l, x in ((0, 6, 0), (6, 6, 9))]
    p.add('harp', 'harp', H, -20, -.2, .5, hum=5); p.add('glockenspiel', 'glock', G, -25, .3, .7, hum=5); p.add('motif', 'whistle', S, -21, 0, .7, 'lead'); p.add('answer', 'choir_oo', W, -24, 0, .8, 'counter')
    p.add('strings', 'strings', p.pad(range(8), 60, 3, .5), -24, .1, .6); p.add('choir', 'choir_ah', p.pad(range(8), 65, 3, .4), -27, -.1, .7)
    p.add('bass', 'bass', p.low(range(0, 8, 2), [(0, 11, 'r', .9)], 35, .6), -24, 0, .2)
    p.add('shimmer', 'shimmer', [(p.at(b * 24 + 12 * j), p.at(12), 84 + (roots[b * 2] - 84) % 12 + x, .5) for b in range(4) for j, x in ((0, 7), (1, 0))], -31, 0, .6)
    p.add('swell', 'swell', [(p.at(b * 12), p.at(12), 60, .6) for b in (1, 3, 5, 7)], -34, 0, .2, hum=0)
    return p, dict(t60=2.8, wet=1.1, dark=6000, press=1.6, bright=3), -16.5
# ===================================================================== win and lose: short, no loop
def win():
    p = Piece('win', 'D', 'major', 60 / 126 / 2, 8, 'D|G A|D', (4, 4), loop=False, tail=2.2)
    m = 'D5:1 E5:1 A5:3 G5:1 F#5:1 A5:1 | B5:3 A5:1 C#6:3 E5:1 | D6:7 r:1'
    p.add('melody whistle', 'whistle', p.mel(0, m, .8, leg=.94), -18, -.1, .35, 'lead', hum=3); p.add('melody concertina', 'squeeze', p.mel(0, m, .7, up=-12, leg=.92), -20, .15, .25, 'lead', hum=3)
    p.add('horns', 'horn', p.mel(0, m, .8, up=-12, leg=.95), -20.5, .05, .3, 'lead', hum=4)
    p.add('strings', 'strings', p.mel(0, 'F#4:4 A4:4 | D5:4 E5:4 | F#5:8', .7) + p.mel(0, 'D4:4 F#4:4 | G4:4 A4:4 | A4:8', .6), -21, .2, .35, 'counter'); p.add('choir', 'choir_ah', p.pad(range(1, 3), 62, 3, .6), -25, 0, .5)
    p.add('cittern', 'cittern', p.arp([0, 1], [(0, 1, 1), (.05, 3, .8), (.1, 5, .8), (2, 3, .5), (3, 4, .6), (4, 1, .9), (4.05, 3, .8), (6, 5, .6), (7, 3, .6)], 50, .7, .5) + p.arp([2], [(0, 0, 1), (.08, 2, .9), (.16, 3, .9), (.24, 5, .9), (.32, 6, .9)], 50, .8, 2.4), -23, -.4, .2)
    p.add('bass', 'bass', p.low([0, 1], [(0, 2, 'r', 1), (3, 1, 'r', .7), (4, 2, 'r', .95), (6, 1, 'f', .8)], 33, .8) + p.low([2], [(0, 6, 'r', 1)], 33, .85), -20.5, 0, .1); p.add('taiko', 'taiko', p.beat([0, 1], [(0, 38, 1, 1), (3, 38, .6, 1), (4, 41, .8, 1), (6, 38, .7, 1)], .8) + p.beat([1], [(7, 41, .8, 1), (7.5, 41, .8, 1)], .8) + p.beat([2], [(0, 38, 1, 1)], .95), -22, 0, .3, hum=2)
    p.add('frame drum', 'frame', p.beat([0, 1], [(1, 1, .5), (2, 1, .9), (3, 1, .4), (5, 1, .5), (6, 1, .9), (7, 1, .6)], .7), -26, .2, .2, hum=2); p.add('bells', 'glock', p.mel(1, 'r:8 | D6:1 F#6:1 A6:2 r:4', .7), -26, .3, .5, 'lead'); p.add('ship bell', 'bell', [(p.at(16), 3, num('D5'), .8), (p.at(18), 3, num('A5'), .5)], -27, -.3, .5)
    return p, dict(t60=1.6, wet=.8, dark=5200, press=2.0, bright=2.5), -15
def lose():
    p = Piece('lose', 'D', 'harm', 60 / 84 / 2, 8, 'Dm Bb|Gm A|Dm', (4, 4), loop=False, tail=2.4)
    p.add('melody cello', 'cello', p.mel(0, 'D4:1 E4:1 A4:2 F4:2 D4:2 | Bb3:3 G3:1 E4:2 C#4:2 | D4:7 r:1', .75, leg=1.02), -18.5, -.1, .4, 'lead'); p.add('piano', 'piano', p.arp([0, 1], [(0, 0, .9), (1, 2, .5), (2, 3, .55), (4, 0, .8), (5, 2, .5), (6, 3, .55)], 38, .6, 1.4) + p.arp([2], [(0, 0, .9), (.1, 2, .7), (.2, 3, .7), (.3, 4, .7)], 38, .6, 3.2), -21.5, .1, .35, hum=8)
    p.add('strings', 'strings', p.pad(range(3), 57, 3, .5), -24, .15, .5); p.add('bass', 'bass', p.low([0, 1], [(0, 3.5, 'r', .9), (4, 3.5, 'r', .8)], 33, .6) + p.low([2], [(0, 7, 'r', .9)], 33, .6), -22, 0, .1); p.add('bell', 'bell', [(p.at(16), 4, num('D4'), .6)], -28, .3, .7); p.add('drum', 'taiko', [(p.at(0), 1, 33, .5), (p.at(16), 1, 33, .6)], -27, 0, .4)
    return p, dict(t60=2.2, wet=.95, dark=3800, press=1.6, bright=4), -17
ALL = dict(lobby=lobby, quay=quay, field=field, cave=cave, fight=fight, boss=boss, sad=sad, calm=calm, summon=summon, win=win, lose=lose)
import score_ch2; ALL.update(score_ch2.build(Piece, scale_v))   # chapter 2: wood, updraft, updraft2
import score_ch34; ALL.update(score_ch34.build(Piece, scale_v))   # chapters 3 and 4: low, ballast, mill, snarl, snarl2
import score_ch5; ALL.update(score_ch5.build(Piece, scale_v))   # chapter 5: cliffs, keech, keech2
import score_ch6; ALL.update(score_ch6.build(Piece, scale_v))   # chapter 6: ink, queue, queue2
import score_ch7; ALL.update(score_ch7.build(Piece, scale_v))   # chapter 7: paper, letters, stag, stag2
import score_ch8; ALL.update(score_ch8.build(Piece, scale_v))   # chapter 8: rain, terrace, letters8, march8, toll, toll2
import score_ch9; ALL.update(score_ch9.build(Piece, scale_v))   # chapter 9: archive, index, index2
import score_ch10; ALL.update(score_ch10.build(Piece, scale_v))   # chapter 10: struck, roofs, crail, crail2
import score_ch11; ALL.update(score_ch11.build(Piece, scale_v))   # chapter 11: sails, lamps, mainsail, mainsail2
import score_ch12; ALL.update(score_ch12.build(Piece, scale_v))   # chapter 12: masts, nightmasts, lookout, lookout2
import score_ch13; ALL.update(score_ch13.build(Piece, scale_v))   # chapter 13: reef, moss, tuesday, heldnote, heldnote2
import score_ch14; ALL.update(score_ch14.build(Piece, scale_v))   # chapter 14: promise, sleepers, courses, sixty, sixty2
import score_ch15; ALL.update(score_ch15.build(Piece, scale_v))   # chapter 15: hour, lowdecks, firstcut, saveyour, chainwright, chainwright2
import score_ch16; ALL.update(score_ch16.build(Piece, scale_v))   # chapter 16: coldroad, soup, whisper, nine, plough, plough2
import score_ch17; ALL.update(score_ch17.build(Piece, scale_v))   # chapter 17: minesong, tubs, seam, roundtrip, canary, canary2
import score_ch18; ALL.update(score_ch18.build(Piece, scale_v))   # chapter 18: bricksong, catchwork, monday, bedfour, overtime, overtime2
import score_ch19; ALL.update(score_ch19.build(Piece, scale_v))   # chapter 19: leftstair, fourteen, notches, grindstone, sisters, sisters2
import score_ch20; ALL.update(score_ch20.build(Piece, scale_v))   # chapter 20: drumhall, readaloud, signatures, hushed, winchqueen, winchqueen2
import score_ch21; ALL.update(score_ch21.build(Piece, scale_v))   # chapter 21: slackwater, untilnoon, flockmoves, sayhello, eveningcount, eveningcount2
import score_ch22; ALL.update(score_ch22.build(Piece, scale_v))   # chapter 22: oldhelm, threedegrees, keptwarm, wrongway, captainsminute, captainsminute2
