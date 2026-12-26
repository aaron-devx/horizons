"""python build.py [only-table]: calculates every sound, packs four MP3 files, measures the starts in the decoded files, writes sfx_map.js"""
import os
os.environ.update(OMP_NUM_THREADS='1', OPENBLAS_NUM_THREADS='1')
import sys, json, subprocess, zlib, os, time, numpy as np
import dsp; from dsp import *
from scipy.io import wavfile
import sounds; from multiprocessing import Pool
OUT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); W = '/tmp/v5snd'; os.makedirs(W, exist_ok=True)
S = sounds.S
SAME = {'step': 'step_wood', 'star': 'warn_star', 'red': 'warn_red', 'hook_throw': 'foe_chain', 'ult_cut': 'ult_eyes', 'arrow': 'shoot_bow'}  # old name -> the same part of the file
FILES = ('battle', 'skills', 'foes', 'ui'); GAP = .045; MARK = .1; PEAK = .84
HARD = ('hit_', 'mat_', 'land', 'ult_land', 'crit', 'block', 'in_time', 'hurt', 'enemy_die', 'stumble', 'foe_slam', 'foe_chain', 'foe_hats', 'foe_dive', 'red_hit', 'king_slam', 'lid', 'crack', 'reset', 'threads', 'undertow', 'knot', 'hull_set', 'star_', 'gear_up', 'call_', 'win', 'door', 'cut_wind', 'step')
RATE = dict(battle='80k', skills='80k', foes='64k', ui='64k')
def make(a):
    name, v = a; reseed(zlib.crc32(('%s/%d' % (name, v)).encode())); sounds.rng = dsp.rng
    x = np.asarray(S[name][3](v), float); x = hp(x, 34); assert np.isfinite(x).all(), name
    w = N(.02); e = np.sqrt(np.convolve(x * x, np.ones(w) / w, 'same')); k = np.nonzero(e > e.max() * .022)[0]; x = x[:k[-1] + N(.01)]      # cut the end where it is 33 dB below the loudest place
    
    if name.startswith(HARD): x = punch(x)
    x = shape(x, .0002, min(.09, len(x) / SR / 3)); x /= np.max(np.abs(x)); m = np.abs(x); x = np.where(m > .6, np.sign(x) * (.6 + .3 * np.tanh((m - .6) / .3)), x); x *= PEAK / np.max(np.abs(x)); return name, v, x.astype(np.float32)
if __name__ == '__main__':
    t0 = time.time(); todo = [(n, v) for n in S if n not in SAME for v in range(S[n][1])]
    with Pool(2) as p: res = p.map(make, todo, chunksize=4)
    print('made', len(res), 'sounds,', round(sum(len(r[2]) for r in res) / SR, 1), 's in', round(time.time() - t0, 1), 's', flush=True)
    M = {}; tab = []; size = 0; npz = {}
    for g in FILES:
        c = [np.zeros(N(MARK)), np.concatenate([.8 * np.sin(2 * np.pi * 2000 * np.arange(66) / SR), np.zeros(N(.2))])]; pos = sum(map(len, c)); at = []
        for n, v, x in res:
            if S[n][0] != g: continue
            at.append((n, v, pos, x)); c += [x, np.zeros(N(GAP))]; pos += len(x) + N(GAP)
        y = np.concatenate(c + [np.zeros(N(.1))]); wavfile.write(f'{W}/{g}.wav', SR, (y * 32767).astype(np.int16)); f = f'{OUT}/sfx_{g}.mp3'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{W}/{g}.wav', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', RATE[g], '-compression_level', '0', '-map_metadata', '-1', f], check=True)
        d = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32)
        mk = int(np.argmax(np.abs(d[:N(.3)]) > .3)); off = mk - N(MARK) - int(np.argmax(.8 * np.sin(2 * np.pi * 2000 * np.arange(66) / SR) > .3)); size += os.path.getsize(f); L = []
        for n, v, p, x in at:
            seg = d[max(0, p + off - 220):p + off + len(x)]; ref = x[:N(.3)]; k = dsp.fftconvolve(d[p + off - 300:p + off + len(ref) + 300].astype(float), ref[::-1].astype(float), 'valid'); lag = int(np.argmax(k)) - 300 if len(x) > 3000 else 0
            q = d[p + off:p + off + len(x)].astype(float); g0 = 10 ** ((S[n][2] - loud(q)) / 20); pk = np.max(np.abs(q)); g0 = min(g0, 1.0 / pk); lead = int(np.argmax(np.abs(q) > pk * .03)) / SR * 1000   # ms until -30 dB of the peak
            r = dict(n=n, v=v, s=round((p + off) / SR, 5), d=round(len(x) / SR, 4), g=round(g0, 4)); L.append(r); npz[f'{n}/{v}'] = (q * g0).astype(np.float32)
            tab.append((n, v, g, len(x) / SR, 20 * np.log10(pk * g0), short(kw(q * g0)), short(phone(kw(q * g0))), lead, lag))
        for old, new in SAME.items():
            L += [dict(r, n=old) for r in L if r['n'] == new]
        M[f'sfx_{g}.mp3'] = L; print(f'sfx_{g}.mp3', len(L), 'entries', round(len(d) / SR, 1), 's', os.path.getsize(f) // 1024, 'KB marker offset', off, 'samples', flush=True)
    open(f'{OUT}/sfx_map.js', 'w').write('/* made by tools/build.py: s, d in seconds in the decoded file; g = gain. The marker is a short tick at ' + str(MARK) + ' s: the player finds it and corrects the delay of each browser. */\nwindow.HZ_SFX=' + json.dumps(M, separators=(',', ':')) + ';\nwindow.HZ_SFX_MARK=' + str(round(MARK + int(np.argmax(.8 * np.sin(2 * np.pi * 2000 * np.arange(66) / SR) > .3)) / SR, 5)) + ';\n')
    np.savez(f'{W}/clips.npz', **npz)
    print('all', size // 1024, 'KB'); o = ['name v file sec peak_dB short_K phone lead_ms shift']
    for r in sorted(tab, key=lambda r: (FILES.index(r[2]), r[5])): o.append(f'{r[0]:18}{r[1]} {r[2]:7}{r[3]:5.2f} {r[4]:6.1f} {r[5]:6.1f} {r[6]:6.1f} {r[7]:6.1f} {r[8]:4d}')
    open(f'{OUT}/loudness.txt', 'w').write('\n'.join(o)); print('late starts:', [(r[0], r[1], round(r[7], 1)) for r in tab if r[7] > 4.5]); print('shift:', [(r[0], r[1], r[8]) for r in tab if abs(r[8]) > 40]); print('peak over 0 dB:', [(r[0], round(r[4], 1)) for r in tab if r[4] > 0], round(time.time() - t0, 1), 's')
