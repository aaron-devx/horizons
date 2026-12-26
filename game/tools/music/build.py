"""python build.py [piece ..]: calculates the pieces, writes ../../mus_<piece>.mp3, measures them, writes tracks.json and the table in ../../sfx2.js
A loop file = 0.1 s silence, a short tick, silence until 0.3 s, the last 0.25 s of the loop, the whole loop, the first 0.25 s again. The player finds the tick and loops exactly between START and START + length."""
import os, sys, json, time, subprocess
os.environ.update(OMP_NUM_THREADS='1', OPENBLAS_NUM_THREADS='1')
import numpy as np
from multiprocessing import Pool
from synth import *; import score
HERE = os.path.dirname(os.path.abspath(__file__)); GAME = os.path.dirname(os.path.dirname(HERE)); W = '/tmp/mus'; os.makedirs(W, exist_ok=True)
START = .55; PRE = .25; MARK = .1
RATE = dict(lobby=72, fight=76, boss=68, field=68, win=72, lose=64)
tick = .8 * np.sin(TAU * 2000 * np.arange(48) / SR)
def make(nm):
    t0 = time.time(); p, m, target = score.ALL[nm](); x = Mix(p.sec, p.loop, p.tail)
    for t in p.tr: x.track(t['inst'], t['notes'], t['level'], t['pan'], t['send'], label=t['label'], **t['k'])
    y = x.master(target, **m)
    if not p.loop: k = n_(1.2); y[:, -k:] *= np.linspace(1, 0, k) ** 1.5
    np.save(f'{W}/{nm}.npy', y.astype(np.float32)); return nm, x.red, x.log, time.time() - t0
def encode(nm):
    y = np.load(f'{W}/{nm}.npy').astype(float); loop = score.ALL[nm]()[0].loop; n = y.shape[1]; pre = n_(PRE); head = np.zeros((2, n_(START) - pre)); head[:, n_(MARK):n_(MARK) + 48] = tick
    z = np.concatenate([head, y[:, -pre:] if loop else np.zeros((2, pre)), y, y[:, :pre] if loop else np.zeros((2, n_(.05)))], 1); f = f'{GAME}/mus_{nm}.mp3'; r = RATE.get(nm, 64)    # LAME makes these rates 0.4 dB softer: 1.045
    a = ['-abr', '1'] if r not in (64, 80) else []; pcm = (np.clip(z.T * 1.045, -1, 1).astype('<f4')).tobytes()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'libmp3lame', '-b:a', f'{r}k', *a, '-joint_stereo', '1', '-compression_level', '0', '-map_metadata', '-1', f], input=pcm, check=True)
    d = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).T.astype(float)
    mk = int(np.argmax(np.abs(d[0, :n_(.3)]) > .3)); off = mk - n_(MARK) - int(np.argmax(np.abs(tick) > .3)); s = n_(START) + off; q = d[:, s:s + n]; c = d[:, s - pre:s]
    j = None
    if loop:                                  # the joint: last sample -> first sample, compared with all other steps, and the level of the codec error there
        a, b = q[:, -1], q[:, 0]; st = np.abs(np.diff(q, axis=1)); e = np.abs(b - a).max(); loc = np.abs(np.diff(np.concatenate([q[:, -800:], q[:, :800]], 1), axis=1)); j = (round(float(e), 4), round(float(np.percentile(st, 99)), 4), round(float(loc.max()), 4), round(20 * np.log10(np.sqrt(np.mean((q[:, -1600:] - d[:, s - 1600:s]) ** 2)) / np.sqrt(np.mean(q[:, -1600:] ** 2) + 1e-12)), 1))
    return dict(name=nm, sec=n / SR, loop=loop, size=os.path.getsize(f), off=off, joint=j, y=q)
def tp(x): return 20 * np.log10(max(np.abs(resample_poly(q, 4, 1)).max() for q in x))
def bands(x):
    m = np.fft.rfft(x.mean(0)); P = np.abs(m) ** 2; f = np.fft.rfftfreq(x.shape[1], 1 / SR); s = P.sum(); return [10 * np.log10(P[(f >= a) & (f < b)].sum() / s + 1e-9) for a, b in ((0, 120), (120, 400), (400, 1500), (1500, 5000), (5000, 16000))]
if __name__ == '__main__':
    names = sys.argv[1:] or list(score.ALL); t0 = time.time()
    with Pool(2) as pool:
        for nm, red, log, dt in pool.imap_unordered(make, names): print(f'{nm}: {dt:.0f} s, compressor at most {red:.1f} dB', flush=True)
        R = pool.map(encode, names)
    T = json.load(open(f'{HERE}/tracks.json')) if os.path.exists(f'{HERE}/tracks.json') else {}
    print('piece    sec    KB   LUFS  min..max(3 s)  peak  corr  mono_loss  <120 120-400 400-1.5k 1.5-5k >5k | joint: step, usual step 99%, biggest near, codec difference')
    for r in R:
        y = r['y']; L = lufs(y); M = lufs(y, each=True); k = 27; s3 = 10 * np.log10(np.convolve(10 ** (M / 10), np.ones(k) / k, 'valid')) if len(M) > k else M; c = np.corrcoef(y[0], y[1])[0, 1]; ml = lufs(np.stack([y.mean(0)] * 2)) - L
        print(f"{r['name']:8}{r['sec']:5.1f} {r['size'] / 1000:5.0f} {L:6.1f} {s3.min():6.1f} {s3.max():5.1f} {tp(y):6.1f} {c:5.2f} {ml:6.1f}    ", ' '.join('%6.1f' % b for b in bands(y)), '|', r['joint'], 'off', r['off'], flush=True)
        T[r['name']] = dict(sec=round(r['sec'], 6), loop=r['loop'], lufs=round(L, 1), bytes=r['size'])
    json.dump(T, open(f'{HERE}/tracks.json', 'w'), indent=1); js = f'{GAME}/sfx2.js'; q = open(js).read(); i = q.index('/*tracks*/') + 10; k = q.index('/*end*/'); open(js, 'w').write(q[:i] + '{ ' + ', '.join(f"{n}: [{round(T[n]['sec'], 5)}, {int(T[n]['loop'])}]" for n in score.ALL if n in T) + ' }' + q[k:])
    print('all files', sum(v['bytes'] for v in T.values()) / 1e6, 'MB,', round(time.time() - t0), 's')
