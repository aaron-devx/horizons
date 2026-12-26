"""python build_ch22.py [piece ..]: makes oldhelm, threedegrees, keptwarm, wrongway, captainsminute, captainsminute2 (score_ch22.py) exactly as build.py does, but does not write into sfx2.js: the line for its table is printed at the end."""
import os, sys, json, time
os.environ.update(OMP_NUM_THREADS='1', OPENBLAS_NUM_THREADS='1')
import numpy as np; from multiprocessing import Pool
import build; from build import *
build.RATE.update(oldhelm=60, threedegrees=66, keptwarm=60, wrongway=64, captainsminute=66, captainsminute2=72)
if __name__ == '__main__':
    names = sys.argv[1:] or ["oldhelm", "threedegrees", "keptwarm", "wrongway", "captainsminute", "captainsminute2"]; t0 = time.time()
    with Pool(2) as pool:
        for nm, red, log, dt in pool.imap_unordered(make, names): print(f'{nm}: {dt:.0f} s, compressor at most {red:.1f} dB', flush=True)
        R = pool.map(encode, names)
    T = json.load(open(f'{HERE}/tracks.json'))
    print('piece    sec    KB   LUFS  min..max(3 s)  peak  corr  mono_loss  <120 120-400 400-1.5k 1.5-5k >5k | joint: step, usual step 99%, biggest near, codec difference')
    for r in R:
        y = r['y']; L = lufs(y); M = lufs(y, each=True); k = 27; s3 = 10 * np.log10(np.convolve(10 ** (M / 10), np.ones(k) / k, 'valid')); c = np.corrcoef(y[0], y[1])[0, 1]; ml = lufs(np.stack([y.mean(0)] * 2)) - L
        print(f"{r['name']:8}{r['sec']:9.5f} {r['size'] / 1000:5.0f} {L:6.1f} {s3.min():6.1f} {s3.max():5.1f} {tp(y):6.1f} {c:5.2f} {ml:6.1f}    ", ' '.join('%6.1f' % b for b in bands(y)), '|', r['joint'], 'off', r['off'], flush=True); T[r['name']] = dict(sec=round(r['sec'], 6), loop=r['loop'], lufs=round(L, 1), bytes=r['size'])
    json.dump(T, open(f'{HERE}/tracks.json', 'w'), indent=1); print('for sfx2.js:', ', '.join(f"{n}: [{round(T[n]['sec'], 5)}, 1]" for n in ("oldhelm", "threedegrees", "keptwarm", "wrongway", "captainsminute", "captainsminute2") if n in T), round(time.time() - t0), 's')
