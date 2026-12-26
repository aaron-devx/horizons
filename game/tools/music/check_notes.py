"""python check_notes.py [piece ..]: looks for wrong notes. 1 notes outside of the scale and the chord, 2 long melody notes on strong beats that rub against the chord,
3 two voices a half tone (or 13) apart on a strong beat, 4 the motif 1 2 5 4 in each piece. Writes piano roll pictures to /tmp/mus/roll_<piece>.png"""
import sys, collections
from score import ALL, SCALES, pc; from synth import name
from PIL import Image, ImageDraw
NOPITCH = 'frame tom taiko shaker spoons anvil tick chain swell water'.split(); DUR = dict(glock=1.2, bell=1.2)
COL = dict(whistle=(255, 201, 60), squeeze=(226, 120, 61), cello=(200, 90, 80), strings=(120, 170, 255), spicc=(90, 130, 220), choir=(190, 140, 255), choir_oo=(150, 110, 220), choir_ah=(190, 140, 255), lute=(120, 220, 140), harp=(79, 227, 220), cittern=(170, 200, 90), bass=(150, 110, 70), piano=(240, 230, 210), reed=(240, 120, 160), horn=(255, 160, 60), glock=(255, 255, 255), bell=(230, 190, 120), drop=(120, 200, 255), shimmer=(200, 240, 255))
def roll(p):
    W = 1800; w = W / p.sec; lo, hi = 26, 104; H = (hi - lo) * 8; im = Image.new('RGB', (W, H + 110), (23, 18, 46)); d = ImageDraw.Draw(im); k = pc(p.key)
    for m in range(lo, hi): 
        if m % 12 == k: d.rectangle([0, (hi - m - 1) * 8, W, (hi - m) * 8 - 1], fill=(42, 35, 80))
    for b in range(p.bars + 1): x = p.at(b * p.per) * w; d.line([x, 0, x, H + 110], fill=(110, 95, 150) if b % 8 == 0 else (50, 42, 88)); b < p.bars and d.text((x + 3, H + 2), ' '.join(c.t for c in p.ch[b]), fill=(255, 246, 220))
    row = 0
    for t in p.tr:
        c = COL.get(t['inst'], (200, 200, 200))
        if t['inst'] in NOPITCH:
            y = H + 18 + row * 8; row += 1; [d.rectangle([a * w, y + 6 - 6 * v, a * w + 2, y + 6], fill=(200, 190, 230)) for a, l, m, v in t['notes']]; continue
        for a, l, m, v in t['notes']: y = (hi - m - 1) * 8; e = 2 if t['kind'] else 3; d.rectangle([a * w, y + e, max(a * w + 2, (a + l) * w - 1), y + 8 - e], fill=tuple(int(q * (.45 + .55 * v)) for q in c))
    im.save(f'/tmp/mus/roll_{p.name}.png')
def check(p):
    bad = []; rub = []; clash = collections.Counter(); ev = []; ex = {}
    U = lambda t: t / p.unit
    for t in p.tr:
        if t['inst'] in NOPITCH: continue
        for a, l, m, v in t['notes']:
            u = U(a) + .06; b = int(u // p.per); c = p.chord(b, u - b * p.per); ev.append((a, a + min(l, DUR.get(t['inst'], 9)), m, t['label'], v))
            if m % 12 not in p.pcs and m % 12 not in c.all and p.name != 'summon': bad.append((t['label'], b + 1, round(u - b * p.per, 1), name(m), c.t))
            if t['kind'] and l >= p.unit * 1.5 and any(abs(u - .06 - b * p.per - s) < .15 for s in p.strong) and m % 12 not in c.all:
                hard = (m - 1) % 12 in c.all; rub.append((t['label'], b + 1, round(u - .06 - b * p.per, 1), name(m), c.t, 'HARD' if hard else 'soft'))
    n = 0
    for b in range(p.bars):
        for s in p.strong:
            t = p.at(b * p.per + s) + .12; on = [e for e in ev if e[0] <= t < e[1] - .05]
            for i in range(len(on)):
                for j in range(i):
                    x, y = sorted((on[i], on[j]), key=lambda e: e[2]); d = y[2] - x[2]
                    if d in (1, 13): clash[(b + 1, s, name(x[2]), x[3], name(y[2]), y[3], p.chord(b, s).t)] += 1
    k = pc(p.key); mot = 0
    for t in p.tr:
        if t['kind']:
            q = [e for e in sorted(t['notes']) if e[1] > .06]
            for i in range(len(q) - 3):
                g = [q[i + j][2] - q[i][2] for j in range(4)]; mot += g in ([0, 2, 7, 5], [0, 1, 7, 5], [0, 1, 7, 6], [0, 2, 7, 6], [0, 2, 7, 4])
    print(f'== {p.name}: {p.key} {p.scale}, {p.bars} bars, {p.sec:.2f} s, notes {sum(len(t["notes"]) for t in p.tr)}, tracks {len(p.tr)}, motif heard {mot} times | outside of scale and chord: {len(bad)} | melody rubs on strong beats: {sum(r[5] == "HARD" for r in rub)} hard {sum(r[5] == "soft" for r in rub)} soft | half tone clashes: {len(clash)}')
    for x in bad[:12]: print('   outside', x)
    for x in rub: 
        if x[5] == 'HARD': print('   rub', x)
    for x in list(clash)[:14]: print('   clash', x)
    return len(bad), len(clash)
if __name__ == '__main__':
    for n in sys.argv[1:] or ALL: p = ALL[n]()[0]; check(p); roll(p)
