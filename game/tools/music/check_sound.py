"""python check_sound.py [piece ..]: listens to the calculated sound (/tmp/mus/<piece>.npy), not to the score.
1 share of the sound outside of scale and chord (overtones give 1 to 6 %)   2 is the melody heard: how often its note is one of the three strongest tones between 250 and 2600 Hz, and how well it is in tune
3 loudness of each four bars   4 bass, middle, high in dB of the whole   5 the same through a phone speaker (nothing below 300 Hz)"""
import sys
from build import *
from scipy.signal import find_peaks
def listen(n):
    p = score.ALL[n]()[0]; Y = np.load(f'{W}/{n}.npy').astype(float); y = Y.mean(0); out = []; F = 1 << 17; f = np.fft.rfftfreq(F, 1 / SR); k = (f > 110) & (f < 1100); m = 69 + 12 * np.log2(f[k] / 440); c = np.round(m).astype(int) % 12; near = np.abs(m - np.round(m)) < .3
    for i in range(p.bars):
        s = y[int(i * p.per * p.unit * SR):int((i + 1) * p.per * p.unit * SR)]; X = np.abs(np.fft.rfft(s[:F] * np.hanning(len(s[:F])), F)) ** 2; h = np.bincount(c[near], X[k][near], 12); al = set().union(*[q.all for q in p.ch[i]]) | p.pcs; out.append(sum(h[q] for q in range(12) if q not in al) / h.sum())
    hit = tot = 0; cents = []; miss = []; G = 1 << 16; g = np.fft.rfftfreq(G, 1 / SR); b = (g > 250) & (g < 2600)
    for t in p.tr:
        if t['kind'] != 'lead' or t['inst'] in ('glock',): continue
        for a, d, q, v in t['notes']:
            if d < .22 or hz(q) < 250: continue
            i = n_(a + .06); s = y[i:i + n_(min(d, .5) - .05)]
            if len(s) < 3000: continue
            X = np.abs(np.fft.rfft(s * np.hanning(len(s)), G)); pk, _ = find_peaks(X * b, distance=30); top = sorted(pk, key=lambda j: -X[j])[:3]; ct = [1200 * np.log2(g[j] / hz(q)) for j in top]; tot += 1; best = min(ct, key=abs)
            if abs(best) < 45: hit += 1; cents.append(best)
            else: miss.append((t['label'], int(a / p.unit / p.per) + 1, name(q)))
    ph = np.stack([hp(hp(q, 300, 4), 200, 2) for q in Y]); bar = n_(p.per * p.unit * 4); L = [round(lufs(Y[:, i:i + bar], False), 1) for i in range(0, Y.shape[1] - bar // 2, bar)]
    print(f"{n:7} outside {100 * np.mean(out):4.1f}% (worst bar {int(np.argmax(out)) + 1}: {100 * max(out):.0f}%) | melody among the 3 strongest tones {hit}/{tot}, off by {np.mean(np.abs(cents)) if cents else 0:.1f} cents | bands", ' '.join('%.0f' % x for x in bands(Y)), f'| phone {lufs(ph) - lufs(Y):+.1f} dB | four bars', L)
    if len(miss) > tot * .12: print('        not clear:', miss[:14])
if __name__ == '__main__':
    for n in sys.argv[1:] or score.ALL: listen(n)
