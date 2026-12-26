"""python build_ch20.py: calculates the sounds of sounds_ch20.py and writes sfx_ch20.mp3 into sound/ and game/ with its table in sfx_map.js. Same program as build_ch19.py."""


import os
os.environ.update(OMP_NUM_THREADS='1', OPENBLAS_NUM_THREADS='1')
import sys, json, subprocess, zlib, time, re, shutil, numpy as np
import dsp, sounds, sounds_ch2 as c2_, sounds_ch34 as c34_, sounds_ch5 as c5_, sounds_ch6 as c6_, sounds_ch7 as c7_, sounds_ch8 as c8_, sounds_ch9 as c9_, sounds_ch10 as c10_, sounds_ch11 as c11_, sounds_ch12 as c12_, sounds_ch13 as c13_, sounds_ch14 as c14_, sounds_ch15 as c15_, sounds_ch16 as c16_, sounds_ch17 as c17_, sounds_ch20 as sounds_ch2; from dsp import *
from scipy.io import wavfile
from multiprocessing import Pool
OUT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); GAME = os.path.join(os.path.dirname(OUT), 'game'); W = '/tmp/v5snd20'; os.makedirs(W, exist_ok=True)
S = sounds_ch2.S2; RATE = dict(ch20='64k'); GAP = .045; MARK = .1; PEAK = .84; TICK = .8 * np.sin(2 * np.pi * 2000 * np.arange(66) / SR)
def make(a):
    name, v = a; dsp.reseed(zlib.crc32(('%s/%d' % (name, v)).encode())); sounds.rng = c2_.rng = c34_.rng = c5_.rng = c6_.rng = c7_.rng = c8_.rng = c9_.rng = c10_.rng = c11_.rng = c12_.rng = c13_.rng = c14_.rng = c15_.rng = c16_.rng = c17_.rng = sounds_ch2.rng = dsp.rng
    x = np.asarray(S[name][3](v), float); x = hp(x, 34); assert np.isfinite(x).all(), name; ult = name.startswith('ult_hit')
    w = N(.02); e = np.sqrt(np.convolve(x * x, np.ones(w) / w, 'same')); k = np.nonzero(e > e.max() * (.012 if ult else .022))[0]; x = x[:k[-1] + N(.01)]
    if name.startswith(sounds_ch2.HARD2): x = punch(x, 5.0 if ult else 7.0)
    x = shape(x, .0002, .012 if '_go_' in name else min(.35 if ult else .09, len(x) / SR / 3)); x /= np.max(np.abs(x)); m = np.abs(x); x = np.where(m > .6, np.sign(x) * (.6 + .3 * np.tanh((m - .6) / .3)), x); x *= PEAK / np.max(np.abs(x)); return name, v, x.astype(np.float32)
if __name__ == '__main__':
    t0 = time.time(); G = [g for g in RATE if g in sys.argv[1:]] or list(RATE)
    with Pool(2) as p: res = p.map(make, [(n, v) for n in S if S[n][0] in G for v in range(S[n][1])], chunksize=4)
    print('made', len(res), 'sounds,', round(sum(len(r[2]) for r in res) / SR, 1), 's in', round(time.time() - t0, 1), 's', flush=True); tab = []; New = {}
    for g in G:
        npz = {}; c = [np.zeros(N(MARK)), np.concatenate([TICK, np.zeros(N(.2))])]; pos = sum(map(len, c)); at = []
        for n, v, x in res:
            if S[n][0] == g: at.append((n, v, pos, x)); c += [x, np.zeros(N(GAP))]; pos += len(x) + N(GAP)
        y = np.concatenate(c + [np.zeros(N(.1))]); wavfile.write(f'{W}/{g}.wav', SR, (y * 32767).astype(np.int16)); f = f'{OUT}/sfx_{g}.mp3'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{W}/{g}.wav', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', RATE[g], '-compression_level', '0', '-map_metadata', '-1', f], check=True)
        d = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32)
        off = int(np.argmax(np.abs(d[:N(.3)]) > .3)) - N(MARK) - int(np.argmax(TICK > .3)); L = []
        for n, v, p, x in at:
            q = d[p + off:p + off + len(x)].astype(float); pk = np.max(np.abs(q)); want = 10 ** ((S[n][2] - loud(q)) / 20); g0 = min(want, 1.0 / pk * (1.12 if n.startswith('ult_hit') else 1)); lead = int(np.argmax(np.abs(q) > pk * .03)) / SR * 1000
            L.append(dict(n=n, v=v, s=round((p + off) / SR, 5), d=round(len(x) / SR, 4), g=round(g0, 4))); npz[f'{n}/{v}'] = (q * g0).astype(np.float32)
            err = 20 * np.log10(np.std(q - x) / np.std(x)); tab.append((n, v, g, len(x) / SR, 20 * np.log10(pk * g0), short(kw(q * g0)), short(phone(kw(q * g0))), lead, loud(q * g0) - S[n][2], err))
        New[f'sfx_{g}.mp3'] = L; np.savez(f'{W}/{g}.npz', **npz); shutil.copy(f, GAME); print(f'sfx_{g}.mp3', len(L), 'entries', round(len(d) / SR, 1), 's', os.path.getsize(f) // 1024, 'KB marker offset', off)
    for f in (f'{OUT}/sfx_map.js', f'{GAME}/sfx_map.js'):
        t = open(f).read(); i = t.index('window.HZ_SFX={') + 14; M, k = json.JSONDecoder().raw_decode(t[i:]); M.update(New); s = t[:i] + json.dumps(M, separators=(',', ':')) + t[i + k:]
        open(f + '.tmp', 'w').write(s); os.replace(f + '.tmp', f)
    o = ['name v file sec peak_dB short_K phone lead_ms under_target mp3_error_dB']
    for r in sorted(tab, key=lambda r: (r[2], r[5])): o.append(f'{r[0]:20}{r[1]} {r[2]:5}{r[3]:5.2f} {r[4]:6.1f} {r[5]:6.1f} {r[6]:6.1f} {r[7]:6.1f} {r[8]:5.1f} {r[9]:6.1f}')
    open(f'{OUT}/loudness_{"_".join(G)}.txt', 'w').write('\n'.join(o)); print('\n'.join(o)); print(round(time.time() - t0, 1), 's')
