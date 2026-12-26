/* Horizons: sounds and music. The sounds come from four MP3 files, each piece of music from its own file mus_<name>.mp3. No library.
 *
 *   <script src="sound/sfx_map.js"></script><script src="sound/sfx2.js"></script>       the MP3 files lie beside sfx2.js (or set SFX.base)
 *   SFX.init()                                  call it from every touch; safe to call again
 *   SFX.play('hit_blades', {pan:-1..1, gain:1, rate:1})      false = not played (missing, too many, muted): nothing breaks
 *   SFX.hit('blades', 'rope', {pan, gain, big, crit})        weapon + material of the enemy (+ big hit or critical) in one call
 *   SFX.voice('snagling', 'hurt'|'end'|'', {pan})            SFX.land('ember', {ult:true})
 *   SFX.music('lobby'|'quay'|'field'|'cave'|'fight'|'boss'|'calm'|'sad'|'summon'|'win'|'lose'|'off')
 *        loads the piece when it is asked for, then changes with a cross-fade. win and lose play once. At most 200 s of music (about three pieces) stay in memory.
 *        If a file is missing, the old calculated music plays (calm, fight, boss, win; one bar = 1.11 s).
 *   SFX.preload('fight')                                     loads a piece early, so that it starts at once later
 *   SFX.wool(0.06)  SFX.wool(1)                              everything under wool, and normal again (stages 20-2 and 20-3)
 *   SFX.duck(1)  SFX.duck(1, 0.3)                            music quieter for so many seconds (an ultimate starts)
 *   SFX.talk(true|false)                                     music lower while somebody speaks. The talk_blip sounds do it by themselves
 *   SFX.setVolume({music:0..1, sound:0..1})   SFX.mute(true|false)   SFX.ready   SFX.names   SFX.has(name)
 *
 * If the page may not use fetch: window.HZ_SFX_DATA = {'sfx_battle.mp3': '<base64>', ...} before this file.
 */
(function (root) {
'use strict';
var SR = 22050;                       // of the music only
var EIGHTH = 4096, BAR = EIGHTH * 6;  // samples: 6/8 at 107.7 beats a minute, loops end on a whole sample
var TAU = Math.PI * 2;

/* ---------- building blocks: each one adds into a Float32Array ---------- */
var seed = 1;
function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
function make(sec) { return new Float32Array(Math.ceil(sec * SR)); }
var NAMES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
var noteCache = {};
function hz(n) {                      // 'F#4' -> 369.99
  if (typeof n === 'number') return n;
  if (noteCache[n]) return noteCache[n];
  var sharp = n.charAt(1) === '#', oct = +n.slice(sharp ? 2 : 1);
  return (noteCache[n] = 440 * Math.pow(2, (NAMES[n.charAt(0)] + (sharp ? 1 : 0) + oct * 12 - 57) / 12));
}
var TS = 2048, tables = {};
function table(name, amps) {          // one wave shape, with one extra point for the interpolation
  if (tables[name]) return tables[name];
  var t = new Float32Array(TS + 1);
  for (var h = 0; h < amps.length; h++) if (amps[h]) for (var i = 0; i <= TS; i++) t[i] += amps[h] * Math.sin(TAU * (h + 1) * i / TS);
  return (tables[name] = t);
}
var SINE = [1], ROUND = [1, 0.35, 0.16, 0.05], REED = [1, 0.62, 0.42, 0.3, 0.2, 0.13, 0.08, 0.05, 0.03];
function reed(f) { var n = Math.max(2, Math.min(9, Math.floor(4200 / f))); return table('reed' + n, REED.slice(0, n)); }

// a struck body part: a sine that dies away (tau in seconds)
function ring(b, t0, f, tau, amp, atk) {
  var i = Math.round(t0 * SR), n = Math.min(b.length - i, Math.ceil(tau * 6.2 * SR));
  if (i < 0 || n <= 0) return;
  var r = Math.exp(-1 / (tau * SR)), w = TAU * f / SR, c = 2 * r * Math.cos(w), r2 = r * r;
  var y1 = 0, y2 = -Math.sin(w) / r * amp, a = Math.max(1, Math.round((atk || 0.0012) * SR));
  for (var k = 0; k < n; k++) { var y = c * y1 - r2 * y2; y2 = y1; y1 = y; b[i + k] += k < a ? y * k / a : y; }
}
// several parts together: list of [ratio, loudness, tau]
function body(b, t0, f, parts, amp, atk) { for (var i = 0; i < parts.length; i++) ring(b, t0, f * parts[i][0], parts[i][2], amp * parts[i][1], atk); }
var WOOD = [[1, 1, 0.045], [2.42, 0.45, 0.026], [4.1, 0.18, 0.014]];
var BLOCK = [[1, 1, 0.022], [2.6, 0.35, 0.012]];
var IRON = [[1, 1, 0.16], [1.52, 0.6, 0.13], [2.31, 0.5, 0.1], [3.43, 0.3, 0.07], [4.62, 0.14, 0.045]];
var MALLET = [[1, 1, 0.16], [3.93, 0.16, 0.05]];
var BELL = [[0.5, 0.12, 0.45], [1, 1, 0.42], [2, 0.42, 0.26], [2.98, 0.2, 0.16], [4.1, 0.05, 0.08]];
var PLUCK = [[1, 1, 0.3], [2, 0.55, 0.2], [3, 0.34, 0.13], [4, 0.18, 0.09], [5, 0.1, 0.06], [6, 0.05, 0.04]];
function mallet(b, t, n, a) { body(b, t, hz(n), MALLET, a, 0.002); }
function bell(b, t, n, a) { body(b, t, hz(n), BELL, a, 0.0015); }
function pluck(b, t, n, a) { body(b, t, hz(n), PLUCK, a, 0.002); }
function wood(b, t, f, a) { body(b, t, f, WOOD, a); }

// a falling thump: drum, fist, foot
function thud(b, t0, f0, f1, tau, amp, drop) {
  var i = Math.round(t0 * SR), n = Math.min(b.length - i, Math.ceil(tau * 6 * SR)), T = table('round', ROUND), ph = 0;
  var d = Math.exp(-1 / ((drop || 0.03) * SR)), e = Math.exp(-1 / (tau * SR)), g = f0 - f1, a = amp;
  for (var k = 0; k < n; k++) {
    ph += (f1 + g) / SR * TS; if (ph >= TS) ph -= TS; g *= d; a *= e;
    var p = ph | 0; b[i + k] += (T[p] + (T[p + 1] - T[p]) * (ph - p)) * (k < 40 ? a * k / 40 : a);
  }
}
// a tone that slides and swells: peak = where it is loudest (0..1)
function slide(b, t0, dur, f0, f1, amp, peak, T, trem, tremDepth) {
  var i = Math.round(t0 * SR), n = Math.min(b.length - i, Math.round(dur * SR)), ph = 0, q = Math.pow(f1 / f0, 1 / n), f = f0 / SR * TS;
  T = T || table('sine', SINE);
  for (var k = 0; k < n; k++) {
    f *= q; ph += f; if (ph >= TS) ph -= TS;
    var x = k / n, e = x < peak ? x / peak : (1 - x) / (1 - peak); e = e * e * (3 - 2 * e);
    if (trem) e *= 1 - tremDepth * (0.5 + 0.5 * Math.sin(TAU * trem * k / SR));
    var p = ph | 0; b[i + k] += amp * e * (T[p] + (T[p + 1] - T[p]) * (ph - p));
  }
}
// moving air or water: noise through a filter that travels f0 -> fm -> f1. low = true: only the dark part
function air(b, t0, dur, f0, fm, f1, res, amp, peak, low) {
  var i = Math.round(t0 * SR), n = Math.min(b.length - i, Math.round(dur * SR)), s1 = 0, s2 = 0, g = 0, a1 = 0, a2 = 0, a3 = 0, e = 0, de = 0, k1 = 1 / res;
  for (var k = 0; k < n; k++) {
    if ((k & 31) === 0) {
      var x = k / n, f = x < peak ? f0 * Math.pow(fm / f0, x / peak) : fm * Math.pow(f1 / fm, (x - peak) / (1 - peak));
      g = Math.tan(Math.PI * f / SR); a1 = 1 / (1 + g * (g + k1)); a2 = g * a1; a3 = g * a2;
      var x2 = Math.min(1, (k + 32) / n), e2 = x2 < peak ? x2 / peak : (1 - x2) / (1 - peak); e2 = e2 * e2; de = (e2 - e) / 32;
    }
    e += de;
    var v = (rnd() * 2 - 1) - s2, v1 = a1 * s1 + a2 * v, v2 = s2 + a2 * s1 + a3 * v; s1 = 2 * v1 - s1; s2 = 2 * v2 - s2;
    b[i + k] += amp * e * (low ? v2 : v1 * k1 * 2);
  }
}
// rope or timber under load: it sticks and slips, each slip knocks on the body parts [f, loudness, tau]
function creak(b, t0, dur, r0, r1, parts, amp, peak) {
  var i = Math.round(t0 * SR), n = Math.min(b.length - i, Math.round(dur * SR));
  var x = new Float32Array(n), t = 0;
  while (t < n) { var u = t / n, e = u < peak ? u / peak : (1 - u) / (1 - peak); x[t | 0] = e * (0.6 + 0.4 * rnd()); t += SR / (r0 * Math.pow(r1 / r0, u)) * (0.78 + 0.44 * rnd()); }
  for (var m = 0; m < parts.length; m++) {
    var p = parts[m], r = Math.exp(-1 / (p[2] * SR)), w = TAU * p[0] / SR, c = 2 * r * Math.cos(w), r2 = r * r, g = amp * p[1] * Math.sin(w), y1 = 0, y2 = 0;
    for (var k = 0; k < n; k++) { var y = x[k] * g + c * y1 - r2 * y2; y2 = y1; y1 = y; b[i + k] += y; }
  }
}
function drive(b, k) { var m = Math.tanh(k); for (var i = 0; i < b.length; i++) b[i] = Math.tanh(b[i] * k) / m; }
/* ---------- music ---------- */
// one accordion note, two reeds a little apart; at and len in samples; wraps round the loop end when wrap is true
function squeeze(b, at, len, n, amp, wrap, one) {
  var f = hz(n), T = reed(f), w1 = f * 1.0016 / SR * TS, w2 = f * 0.9984 / SR * TS, p1 = 300, p2 = 1100, N = b.length;
  var i = Math.round(at), L = Math.round(len), a = 700, r = 1300, tot = L + r, e = 0;
  for (var k = 0; k < tot; k++) {
    p1 += w1; if (p1 >= TS) p1 -= TS;
    if (k < a) e = k / a; else if (k >= L - 200) e = Math.max(0, 1 - (k - L + 200) / (r + 200)); else e = 1 - 0.18 * (k - a) / (L + 1);
    var q = p1 | 0, s = T[q] + (T[q + 1] - T[q]) * (p1 - q);
    if (!one) { p2 += w2; if (p2 >= TS) p2 -= TS; q = p2 | 0; s = 0.6 * (s + T[q] + (T[q + 1] - T[q]) * (p2 - q)); }
    var j = i + k; if (j >= N) { if (!wrap) return; j -= N; }
    b[j] += s * e * e * (3 - 2 * e) * amp;
  }
}
// short instruments are made once for each note and then only added
var stamps = {};
function stamp(kind, n) {
  var key = kind + n; if (stamps[key]) return stamps[key];
  var b; seed = 4242;
  if (kind === 'pluck') { b = make(0.85); pluck(b, 0, n, 0.5); ring(b, 0, hz(n) * 1.004, 0.22, 0.16); wood(b, 0, 420, 0.05); }
  else if (kind === 'bass') { b = make(0.7); body(b, 0, hz(n), [[1, 1, 0.24], [2, 0.75, 0.2], [3, 0.5, 0.15], [4, 0.28, 0.1], [5, 0.14, 0.07]], 0.6, 0.004); thud(b, 0, 150, 90, 0.02, 0.15); drive(b, 1.3); }
  else if (kind === 'drum') { b = make(0.5); thud(b, 0, 210, n === 'low' ? 74 : 104, n === 'low' ? 0.11 : 0.06, 0.9, 0.022); body(b, 0, n === 'low' ? 165 : 220, [[1, 0.5, 0.06], [1.6, 0.4, 0.04], [2.3, 0.25, 0.03]], 0.7); air(b, 0, 0.05, 1200, 900, 400, 0.8, 0.35, 0.1, true); }
  else if (kind === 'spoon') { b = make(0.12); body(b, 0, n === 'a' ? 820 : 690, [[1, 1, 0.014], [2.2, 0.35, 0.008]], 0.5); }
  else if (kind === 'iron') { b = make(0.7); body(b, 0, 247, IRON, 0.5); thud(b, 0, 170, 70, 0.08, 0.6); }
  else if (kind === 'bell') { b = make(1.4); bell(b, 0, n, 0.5); }
  else if (kind === 'pad') { b = make(1.2); squeeze(b, 0, BAR * 0.94, CHORD[n][1], 0.07, false, true); squeeze(b, 0, BAR * 0.94, CHORD[n][2], 0.06, false, true); }
  else if (kind === 'stab') { b = make(0.15); for (var v = 1; v < 4; v++) squeeze(b, 0, EIGHTH * 0.42, CHORD[n][v], 0.12, false, true); }
  return (stamps[key] = b);
}
function put(b, at, kind, n, amp) { var s = stamp(kind, n), N = b.length, L = s.length, j = Math.round(at) % N, m = Math.min(L, N - j), k; for (k = 0; k < m; k++) b[j + k] += s[k] * amp; for (j -= N; k < L; k++) b[j + k] += s[k] * amp; }
var CHORD = { D: ['D3', 'A3', 'D4', 'F#4'], G: ['G2', 'B3', 'D4', 'G4'], A: ['A2', 'A3', 'C#4', 'E4'], Bm: ['B2', 'B3', 'D4', 'F#4'], Em: ['E3', 'B3', 'E4', 'G4'], 'F#m': ['F#2', 'A3', 'C#4', 'F#4'], 'F#': ['F#2', 'A#3', 'C#4', 'F#4'] };
var FIFTH = { D: 'A2', G: 'D3', A: 'E3', Bm: 'F#2', Em: 'B2', 'F#m': 'C#3', 'F#': 'C#3' };
// Our own melody. Each bar: note:length in eighths, r = rest. Six eighths in a bar.
var TUNE = {
  walk: {
    ch: 'D G D A Bm G Em D  D G D F#m Bm G A D  G A F#m Bm G D Em A',
    mel: 'D5:3 A4:1 D5:1 E5:1 | G5:2 E5:1 D5:2 B4:1 | A4:2 D5:1 F#5:3 | E5:4 r:1 C#5:1 | D5:2 F#5:1 B5:2 A5:1 | G5:2 B4:1 D5:3 | E5:1 F#5:1 G5:1 B4:2 C#5:1 | D5:5 r:1 |' +
         'D5:3 A4:1 D5:1 E5:1 | G5:2 E5:1 D5:2 B4:1 | A4:2 D5:1 F#5:3 | C#5:2 F#5:1 A5:3 | B5:2 A5:1 F#5:2 D5:1 | E5:1 D5:1 B4:1 G5:3 | F#5:1 E5:1 C#5:1 E5:2 C#5:1 | D5:5 r:1 |' +
         'B5:3 G5:2 A5:1 | A5:2 E5:1 C#5:3 | A5:1 F#5:1 C#5:1 F#5:3 | D5:1 E5:1 F#5:1 B4:3 | G5:3 D5:2 B4:1 | A4:1 D5:1 F#5:1 A5:3 | G5:2 F#5:1 E5:2 B4:1 | C#5:2 E5:1 A4:2 r:1'
  },
  boss: {
    ch: 'Bm Bm G A Bm Em F# Bm  D A Em Bm G Em F# F#',
    mel: 'B4:3 F#4:1 B4:1 C#5:1 | D5:2 C#5:1 B4:2 F#4:1 | G4:2 B4:1 D5:3 | C#5:3 A4:3 | B4:2 D5:1 F#5:2 E5:1 | G5:2 E5:1 B4:3 | C#5:1 D5:1 C#5:1 A#4:3 | B4:5 r:1 |' +
         'F#5:3 D5:2 A4:1 | E5:2 C#5:1 A4:3 | G5:2 F#5:1 E5:2 B4:1 | D5:1 C#5:1 B4:1 F#4:3 | B4:1 D5:1 G5:1 F#5:3 | E5:2 G4:1 B4:3 | A#4:2 C#5:1 F#5:3 | E5:1 C#5:1 A#4:1 F#4:3'
  },
  win: { ch: 'D G A D', mel: 'D5:1 E5:1 F#5:1 A5:3 | B5:2 A5:1 G5:2 E5:1 | F#5:1 E5:1 C#5:1 E5:2 C#5:1 | D5:6' }
};
function notes(txt) { var o = [], p = 0; txt.replace(/\|/g, ' ').trim().split(/\s+/).forEach(function (w) { var a = w.split(':'), l = +a[1]; if (a[0] !== 'r') o.push([p, a[0], l]); p += l; }); return o; }
function octave(n, d) { return n.replace(/\d$/, function (x) { return +x + d; }); }
var LAYERS = { calm: BAR * 24, fight: BAR * 24, boss: BAR * 16, win: BAR * 5 };
var LEVEL = { calm: 0.32, fight: 0.42, boss: 0.40, win: 0.42 }; // fixed mix, checked in sfx_check.js
// each layer is a list of small jobs
function layerJobs(name, done) {
  var b, J = [], E = EIGHTH;
  function job(f) { J.push(f); }
  job(function () { b = new Float32Array(LAYERS[name]); });
  if (name === 'calm') {
    var ch = TUNE.walk.ch.split(/\s+/);
    notes(TUNE.walk.mel).forEach(function (m) { job(function () {
      var bar = Math.floor(m[0] / 6);
      if (bar < 16) squeeze(b, m[0] * E, m[2] * E * 0.92, m[1], 0.26, true); else { put(b, m[0] * E, 'pluck', m[1], 0.75); squeeze(b, m[0] * E, m[2] * E * 0.9, octave(m[1], -1), 0.13, true, true); }
      if (bar >= 8 && bar < 16) put(b, m[0] * E, 'pluck', m[1], 0.38);
    }); });
    ch.forEach(function (c, i) {
      var C = CHORD[c], t = i * BAR;
      job(function () { [[0, 0, 0.62], [1, 2, 0.26], [2, 3, 0.3], [3, 1, 0.42], [4, 2, 0.26], [5, 3, 0.3]].forEach(function (p, k) { put(b, t + p[0] * E + (k % 3 ? 90 : 0), 'pluck', C[p[1]], p[2]); }); });
      job(function () { put(b, t, 'pad', c, 1); });
      job(function () { put(b, t, 'drum', 'high', 0.16); put(b, t + 3 * E, 'spoon', 'b', 0.2); put(b, t + 5 * E, 'spoon', 'a', 0.13); });
    });
  } else if (name === 'fight') {
    TUNE.walk.ch.split(/\s+/).forEach(function (c, i) {
      var C = CHORD[c], t = i * BAR, fill = i % 8 === 7;
      job(function () { put(b, t, 'bass', C[0], 0.85); put(b, t + 2 * E, 'bass', C[0], 0.45); put(b, t + 3 * E, 'bass', FIFTH[c], 0.75); put(b, t + 5 * E, 'bass', C[0], 0.5); });
      job(function () {
        put(b, t, 'drum', 'low', 0.95); put(b, t + 2 * E, 'drum', 'high', 0.4); put(b, t + 3 * E, 'drum', 'low', 0.7); put(b, t + 5 * E, 'drum', 'high', 0.5);
        if (fill) { put(b, t + 4 * E, 'drum', 'high', 0.5); put(b, t + 4.5 * E, 'drum', 'high', 0.4); }
        [1, 2, 4, 5].forEach(function (k) { put(b, t + k * E, 'spoon', k % 2 ? 'a' : 'b', 0.24); });
      });
      job(function () { put(b, t + 2 * E, 'stab', c, 1); put(b, t + 5 * E, 'stab', c, 1); });
    });
  } else if (name === 'boss') {
    notes(TUNE.boss.mel).forEach(function (m) { job(function () {
      var second = m[0] >= 48; squeeze(b, m[0] * E, m[2] * E * 0.9, octave(m[1], -1), 0.3, true); if (second) squeeze(b, m[0] * E, m[2] * E * 0.9, m[1], 0.12, true, true);
      put(b, m[0] * E, 'pluck', octave(m[1], -1), 0.5);
    }); });
    TUNE.boss.ch.split(/\s+/).forEach(function (c, i) {
      var C = CHORD[c], t = i * BAR;
      job(function () { put(b, t, 'bass', C[0], 1); put(b, t + E, 'bass', C[0], 0.5); put(b, t + 2 * E, 'bass', C[0], 0.55); put(b, t + 3 * E, 'bass', FIFTH[c], 0.9); put(b, t + 5 * E, 'bass', C[0], 0.6); });
      job(function () { put(b, t, 'drum', 'low', 1.25); put(b, t + 3 * E, 'drum', 'low', 1); put(b, t + 4 * E, 'drum', 'high', 0.5); put(b, t + 5 * E, 'drum', 'high', 0.65); if (i % 4 === 3) put(b, t + 2 * E, 'drum', 'low', 0.7); if (i % 2 === 0) put(b, t, 'iron', '', 0.3); });
      job(function () { put(b, t, 'pad', c, 1.3); put(b, t + 2 * E, 'stab', c, 0.6); put(b, t + 5 * E, 'stab', c, 0.6); });
    });
  } else {
    notes(TUNE.win.mel).forEach(function (m) { job(function () { squeeze(b, m[0] * E, m[2] * E * 0.92, m[1], 0.28); put(b, m[0] * E, 'pluck', m[1], 0.45); }); });
    TUNE.win.ch.split(' ').forEach(function (c, i) {
      var C = CHORD[c], t = i * BAR;
      job(function () { put(b, t, 'bass', C[0], 0.85); if (i < 3) put(b, t + 3 * E, 'bass', FIFTH[c], 0.7); put(b, t, 'drum', 'low', 0.9); if (i < 3) put(b, t + 3 * E, 'drum', 'low', 0.7); if (i === 2) [4, 4.5, 5, 5.5].forEach(function (k) { put(b, t + k * E, 'drum', 'high', 0.5); }); });
      job(function () { for (var v = 1; v < 4; v++) { put(b, t + v * 130, 'pluck', C[v], 0.35); squeeze(b, t, BAR * 0.92, C[v], 0.08, false, true); } if (i === 3) { put(b, t, 'bell', 'D5', 0.4); put(b, t + 400, 'bell', 'A5', 0.28); } });
    });
  }
  // the room for the music: echoes read across the loop end, so the loop has no seam
  var past, keep = [0, 0, 0], N = LAYERS[name], STEP = 12288, wrap = name !== 'win', g = LEVEL[name];
  job(function () { past = new Float32Array(8192); if (wrap) for (var i = -8000; i < -3000; i++) past[i & 8191] = b[N + i]; });
  function sweep(from, to, write) {
    return function () {
      var P = past, B = b, lp = keep[0], hp = keep[1], x1 = keep[2];
      for (var i = from; i < to; i++) {
        var j = i < 0 ? i + N : i, x = B[j];
        P[i & 8191] = x;
        lp += 0.3 * (0.34 * P[(i - 1117) & 8191] + 0.27 * P[(i - 1759) & 8191] + 0.2 * P[(i - 2689) & 8191] + 0.13 * P[(i - 4211) & 8191] - lp);
        var v = x + 0.5 * lp; hp = 0.988 * (hp + v - x1); x1 = v; // takes away what no phone can play
        if (write) { v = hp * g; var m = v < 0 ? -v : v; if (m > 0.5) { m = 0.5 + 0.35 * Math.tanh((m - 0.5) / 0.35); v = v < 0 ? -m : m; } B[j] = v; }
      }
      keep = [lp, hp, x1];
    };
  }
  if (wrap) job(sweep(-3000, 0, false));
  for (var p = 0; p < N; p += STEP) job(sweep(p, Math.min(N, p + STEP), true));
  job(function () { stamps = {}; if (!wrap) for (var i = 0; i < 6000; i++) b[N - 1 - i] *= i / 6000; done(b); });
  return J;
}

/* ---------- the music is calculated in small steps, as before ---------- */
var raw = {}, mbuf = {}, jobs = [], prepared = false, started = false; // only when a file of the music is missing
var now = (typeof performance !== 'undefined' && performance.now) ? function () { return performance.now(); } : Date.now;
function prepare() {
  if (started) return; started = true;
  Object.keys(LAYERS).forEach(function (n) { jobs = jobs.concat(layerJobs(n, function (b) { raw[n] = b; })); });
  jobs.push(function () { stamps = {}; tables = {}; });
  var at = 0, ch = typeof MessageChannel !== 'undefined' && root.document ? new MessageChannel() : null;
  if (ch) ch.port1.onmessage = work;
  function wake() { if (ch) ch.port2.postMessage(0); else setTimeout(work, 0); }
  function work() {
    var s = now();
    try { do { jobs[at](); jobs[at++] = null; } while (at < jobs.length && now() - s < 7); } catch (e) { at++; }
    if (ctx) adopt();
    if (at < jobs.length) wake(); else { jobs = []; prepared = true; if (ch) ch.port1.close(); if (ctx) adopt(); }
  }
  wake();
}
function adopt() {
  for (var n in raw) { var d = raw[n], b = ctx.createBuffer(1, d.length, SR); if (b.copyToChannel) b.copyToChannel(d, 0); else b.getChannelData(0).set(d); mbuf[n] = b; delete raw[n]; }
  if (want !== 'off' && !cur) applyOld();
}

/* ---------- loading the sound files ---------- */
var MAP = root.HZ_SFX || {}, MARK = root.HZ_SFX_MARK || 0.1, clips = {}, files = {}, left = 0, loading = false, failed = [];
var base = ''; try { var me = root.document && root.document.currentScript; if (me && me.src) base = me.src.replace(/[^\/]*$/, ''); } catch (e) {}
var LATER = /^sfx_(ch\d|voc_)/, begun = {};    // the sounds of one chapter are loaded when a fight of that chapter begins (SFX.chapter), or when one of them is asked for
Object.keys(MAP).forEach(function (f) { if (!LATER.test(f)) left++; MAP[f].forEach(function (c) { (clips[c.n] = clips[c.n] || []).push({ f: f, s: c.s, d: c.d, g: c.g, name: c.n }); }); });
function decode(data, ok, no, rate) {       // Safari knows only the callbacks, newer browsers also give a promise
  var C = root.OfflineAudioContext || root.webkitOfflineAudioContext, c = null, done = false;
  function yes(b) { if (!done) { done = true; b ? ok(b) : no(); } } function bad_(e) { if (!done) { done = true; no(e); } }
  if (rate) try { c = C ? new C(2, 1, rate) : null; } catch (e0) { c = null; }  // the music stays at 32000 samples a second: a third less memory. Old iPhones refuse this rate
  if (!c) try { c = C ? new C(1, 1, 44100) : ctx; } catch (e) { c = ctx; }
  if (!c) { waiting.push(function () { decode(data, ok, no, rate); }); return; }   // a very old phone: wait for the first touch
  try { var p = c.decodeAudioData(data, yes, bad_); if (p && p.then) p.then(yes, bad_); } catch (e2) { bad_(e2); }
}
var waiting = [];
function gotFile(f, b) { if (sayWait && sayWait.f === f) { var q = sayWait; sayWait = null; if (Date.now() - q.at < 2500) setTimeout(function () { say(q.id, q.key, q.o); }, 0); }
  // each browser cuts the start of an MP3 in its own way. The short tick at the start of the file tells where we are
  var d = b.getChannelData(0), n = Math.min(d.length, Math.floor(b.sampleRate * 0.3)), i = 0, off = 0;
  while (i < n && d[i] < 0.3) i++;
  if (i < n) off = i / b.sampleRate - MARK;
  files[f] = { b: b, off: off }; if (!LATER.test(f)) { left--; tell(); }
}
function tell() { if (left <= 0) { var l = readyList; readyList = []; l.forEach(function (fn) { try { fn(); } catch (e) {} }); } }
var readyList = [];
function lost(f, e) { failed.push(f); begun[f] = 0; if (!LATER.test(f)) left--; if (root.console) console.warn('sound file missing: ' + f, e || ''); tell(); }
function load() {
  if (loading) return; loading = true;
  Object.keys(MAP).forEach(function (f) { if (!LATER.test(f) || begun[f] === 2) fetchFile(f); });
}
function fetchFile(f) {
  if (begun[f] === 1 || files[f] || !MAP[f] || failed.filter(function (q) { return q === f; }).length > 2) return;
  if (!loading) { begun[f] = 2; return; }       // before the first touch: only remember it
  begun[f] = 1; bytesOf(f, function (a) { decode(a, function (b) { gotFile(f, b); }, function (e) { lost(f, e); }); }, function (e) { lost(f, e); });
}
function chapter(n) {      // the sounds of this chapter come, those of the other chapters may go (about 15 MB each when they are open)
  var mine = 'sfx_ch' + n + '.mp3'; Object.keys(MAP).forEach(function (f) { if (/^sfx_ch\d/.test(f) && f !== mine) { delete files[f]; begun[f] = 0; } }); fetchFile(mine);
}
function bytesOf(f, ok, no) {         // from the page itself, by fetch, or (page opened as a file) by XMLHttpRequest. Never throws
  var D = root.HZ_SFX_DATA && root.HZ_SFX_DATA[f], tries = 0, local = !!(root.location && root.location.protocol === 'file:');
  if (D) { try { var s = atob(D.replace(/^data:[^,]*,/, '')), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); ok(u.buffer); } catch (e) { no(e); } return; }
  function again(e) { if (++tries < 3 && !(e && e.gone) && !local) setTimeout(go, 700 * tries); else no(e); }
  function old_way() {
    try {
      var x = new XMLHttpRequest(); x.open('GET', SFX.base + f, true); x.responseType = 'arraybuffer';
      x.onload = function () { if ((x.status === 200 || x.status === 0) && x.response && x.response.byteLength) ok(x.response); else again({ gone: x.status === 404, message: x.status }); };
      x.onerror = function () { again(null); }; x.send();
    } catch (e) { no(e); }
  }
  function go() {
    if (local || typeof fetch === 'undefined') { old_way(); return; }
    try { fetch(SFX.base + f).then(function (r) { if (!r.ok) throw { gone: r.status === 404, message: r.status }; return r.arrayBuffer(); }).then(ok, again); } catch (e) { again(e); }
  }
  go();
}

/* ---------- the mixer ----------
 * hits -> soundDuck \
 * music -> eq -> musicDuck -> master -> limiter -> soft ceiling -> out
 * important sounds (top) ----^         */
var MUSIC = 0.62;   // music under the hits: about 4 dB lower than in version 1
var ctx = null, bus = null, vol = { music: 0.7, sound: 0.9, voice: 1 }, muted = false, hidden = false, wokeAt = 0, bad = false, watch = 0;
var MAXV = 22, SAME = 6, APART = 0.035, HITS = 9, voices = [], lastAt = {}, lastV = {}, offline = false;
function graph(c) {
  var g = { music: c.createGain(), sound: c.createGain(), top: c.createGain(), mDuck: c.createGain(), sDuck: c.createGain(), master: c.createGain(), mTalk: c.createGain() };
  var low = c.createBiquadFilter(), hole = c.createBiquadFilter();
  low.type = 'highpass'; low.frequency.value = 70; low.Q.value = 0.5;            // the deepest part belongs to the big hits
  hole.type = 'peaking'; hole.frequency.value = 1500; hole.Q.value = 0.8; hole.gain.value = -3; // room for the star and the clicks of the hits
  g.music.connect(low); low.connect(hole); hole.connect(g.mDuck); g.mDuck.connect(g.mTalk); g.mTalk.connect(g.master); g.hole = hole;
  g.sound.connect(g.sDuck); g.sDuck.connect(g.master); g.top.connect(g.master);
  var lim = c.createDynamicsCompressor(), trim = c.createGain(), ceil = c.createWaveShaper(), N = 2049, curve = new Float32Array(N);
  lim.threshold.value = -4; lim.knee.value = 6; lim.ratio.value = 10; lim.attack.value = 0.002; lim.release.value = 0.14;
  trim.gain.value = 0.84; // the compressor makes everything louder by itself, this takes it back
  for (var i = 0; i < N; i++) { var x = i / (N - 1) * 2 - 1, m = Math.abs(x); if (m > 0.6) m = 0.6 + 0.32 * Math.tanh((m - 0.6) / 0.32); curve[i] = x < 0 ? -m : m; }
  ceil.curve = curve;
  g.master.connect(lim); lim.connect(trim); trim.connect(ceil); ceil.connect(c.destination); g.last = ceil; g.lim = lim;
  return g;
}
var wool = 1;   // 1 = normal, near 0 = everything sounds as if it were under wool (chapter 20)
function levels(slow) {
  if (!bus) return; var t = ctx.currentTime, k = slow || 0.02;
  bus.music.gain.setTargetAtTime(vol.music * vol.music * MUSIC * wool, t, k + 0.01); bus.sound.gain.setTargetAtTime(vol.sound * wool, t, k); bus.top.gain.setTargetAtTime(vol.sound * wool, t, k);
  bus.master.gain.setTargetAtTime(muted ? 0 : 1, t, 0.02);
}
function dip(g, to, sec, back) { var p = g.gain, t = ctx.currentTime; if (g.until > t + sec && g.low <= to) return; g.until = t + sec; g.low = to; p.cancelScheduledValues(t); p.setTargetAtTime(to, t, 0.012); p.setTargetAtTime(1, t + sec, back); }
// which sounds push others down: [sounds to, music to, seconds, time to come back]
var DUCK = {
  star: [0.5, 0.45, 0.36, 0.14], warn_star: [0.5, 0.45, 0.36, 0.14], warn_red: [0.75, 0.7, 0.5, 0.2], ult_ready: [0.7, 0.6, 0.35, 0.2],
  ult_eyes: [0.1, 0.16, 1.15, 0.2], ult_cut: [0.1, 0.16, 1.15, 0.2], ult_land: [0.45, 0.3, 0.75, 0.45], landfall: [0.55, 0.35, 1.3, 0.4], reset: [0.55, 0.4, 0.7, 0.4], bowls: [0.6, 0.4, 0.9, 0.4], threads: [0.55, 0.4, 1.1, 0.4],
  hit_big: [1, 0.72, 0.07, 0.12], crit: [1, 0.8, 0.06, 0.1], in_time: [0.7, 0.6, 0.3, 0.2], boss_roar: [0.6, 0.35, 1.3, 0.4], king_slam: [0.8, 0.5, 0.35, 0.3], foe_slam: [0.9, 0.65, 0.15, 0.2], red_hit: [0.9, 0.65, 0.15, 0.2], call_ssr: [1, 0.25, 1.8, 0.5]
};
DUCK.red = DUCK.warn_red;
DUCK.ult_hit = [0.32, 0.22, 0.85, 0.5]; DUCK.ult_tap = [0.45, 0.32, 0.2, 0.15]; DUCK.ult_go = [0.4, 0.3, 0.4, 0.2]; DUCK.updraft_call = DUCK.updraft_rises = [0.6, 0.35, 1.6, 0.4]; DUCK.updraft_gust = [0.75, 0.5, 1.1, 0.5];
DUCK.press_down = DUCK.bucket_pressed = DUCK.foe_beak = DUCK.foe_wing = DUCK.foe_box = DUCK.reel_down = [0.8, 0.5, 0.3, 0.3];
function first(n) { return DUCK[n] ? n : /^ult_(land|hit|tap|go)/.test(n) ? n.slice(0, n.charAt(4) === 'l' ? 8 : n.charAt(4) === 'g' ? 6 : 7) : ''; }
var TOP = { star: 1, warn_star: 1, warn_red: 1, red: 1, ult_ready: 1, ult_eyes: 1, ult_cut: 1, ult_land: 1, ult_hit: 1, ult_tap: 1, ult_go: 1, updraft_call: 1, updraft_rises: 1, landfall: 1, reset: 1, bowls: 1, threads: 1, in_time: 1, boss_roar: 1, call_ssr: 1 };
var STILL = { warn_star: 1, star: 1, ult_ready: 1, ult_eyes: 1, ult_cut: 1, win: 1, lose: 1, level_up: 1, wave_clear: 1, heal: 1, bell: 1, in_time: 1, ult_hit: 1, ult_go: 1, gust_held: 1, kite_hung: 1, kite_good: 1, hush_quiet: 1, lamp_floats: 1 }; // tuned sounds keep their notes
function isHit(n) { return n.indexOf('hit_') === 0 || n.indexOf('mat_') === 0; }

function wakeUp() {   // must run inside a touch on iPhone
  if (!ctx || hidden || offline) return;
  if (ctx.state !== 'running') { // 'suspended' or, on iPhone after a call, 'interrupted'
    wokeAt = now();
    try { var p = ctx.resume(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
    try { var s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, SR); s.connect(ctx.destination); s.start(0); } catch (e2) {}
  }
  if (!watch) { // some iPhones say 'running' but the clock stands still: then the next touch builds a new context
    var c = ctx, t = ctx.currentTime;
    watch = setTimeout(function () { watch = 0; if (c === ctx && !hidden) bad = c.currentTime === t && c.state !== 'suspended'; }, 700);
  }
}
function use(c) {
  ctx = c; bus = graph(ctx); bus.music.gain.value = vol.music * vol.music * MUSIC; bus.sound.gain.value = bus.top.gain.value = vol.sound; bus.master.gain.value = muted ? 0 : 1;
  voices = []; lastAt = {}; old = []; cur = next = null; song = null; leaving = []; waiting.splice(0).forEach(function (f) { f(); });
}
function open() {
  var C = root.AudioContext || root.webkitAudioContext, c; if (!C) return false;
  try { if (root.navigator.audioSession) root.navigator.audioSession.type = 'playback'; } catch (e0) {}   // iPhone: else the switch at the side of the phone takes the sound away
  try { c = new C({ latencyHint: 'interactive' }); } catch (e) { try { c = new C(); } catch (e2) { ctx = null; return false; } }
  use(c); return true;
}
function init() {
  if (!root.document) return false;
  try {
    if (bad && ctx) { bad = false; try { ctx.close(); } catch (e) {} ctx = null; }
    hidden = !!root.document.hidden;
    if (!ctx) { if (!open()) return false; load(); adopt(); applyMusic(); }
    wakeUp(); return true;
  } catch (e3) { return false; }
}
function stopVoice(i, t) { var v = voices.splice(i, 1)[0]; try { v.g.gain.cancelScheduledValues(t); v.g.gain.setTargetAtTime(0, t, 0.006); v.s.stop(t + 0.04); } catch (e) {} }
function clean(t) { for (var i = voices.length - 1; i >= 0; i--) if (voices[i].end <= t) voices.splice(i, 1); }
function make_room(name, t) {
  clean(t); var i, n = 0, h = 0, a = -1, b = -1;
  for (i = voices.length - 1; i >= 0; i--) { if (voices[i].name === name) { n++; a = i; } if (voices[i].hit) { h++; b = i; } }
  if (n >= SAME) stopVoice(a, t); else if (isHit(name) && h >= HITS) stopVoice(b, t);
  while (voices.length && voices.length + musicVoices() >= MAXV) { for (i = 0; i < voices.length - 1 && voices[i].top; i++); stopVoice(i, t); }
}
function pick(name) { // never the same variant twice in a row
  var L = clips[name]; if (!L) return null;
  var ok = L.filter(function (c) { return files[c.f]; }); if (!ok.length) { if (L[0] && LATER.test(L[0].f)) fetchFile(L[0].f); return null; }
  if (ok.length > 1) ok = ok.filter(function (c) { return c !== lastV[name]; });
  return (lastV[name] = ok[Math.floor(Math.random() * ok.length)]);
}
// small sounds that were lost under the music: louder by this factor (table: tools/music/mix.txt)
var LIFT = { tap: 3.4, button: 2.1, page: 1.5, step: 7, step_stone: 8, step_grass: 8, step_metal: 8, step_wood: 7, hull_turn: 2.6, hull_set: 1.4, focus: 1.4, order: 1.2, coin: 1.4, item: 1.2, point: 1.2, talk_blip_low: 2.3, talk_blip_mid: 2.3, talk_blip_high: 2.6,
  mat_stone: 1.6, mat_straw: 1.5, mat_cloth: 1.5, mat_wood: 1.5, mat_feather: 1.2, hit_soft: 1.25, hit_bows: 1.2, hit_wood: 1.15, hit_throwers: 1.15, square: 1.2 };
var ALSO = { v_leander: ['lantern_glow', 0.6, 0.62], v_leander_hurt: ['mat_cloth', 0.9, 0.8], v_leander_end: ['lantern_glow', 0.9, 0.5], v_falselamp: ['lantern_glow', 0.5, 0.9], v_falselamp_hurt: ['mat_iron', 0.7, 1.3], v_falselamp_end: ['lantern_glow', 0.8, 0.6], v_slow_snagling: ["v_snagling", 1, 0.8], v_slow_snagling_hurt: ["v_snagling_hurt", 1, 0.8], v_slow_snagling_end: ["v_snagling_end", 1, 0.8], v_small_stag: ['v_dead_letter', 0.8, 1.35], v_small_stag_hurt: ['v_dead_letter_hurt', 0.8, 1.35], v_small_stag_end: ['v_dead_letter_end', 0.7, 1.35], v_triplicate_pink: ['v_triplicate', 1, 1.12], v_triplicate_pink_hurt: ['v_triplicate_hurt', 1, 1.12], v_triplicate_pink_end: ['v_triplicate_end', 1, 1.12], v_triplicate_yellow: ['v_triplicate', 1, 0.9], v_triplicate_yellow_hurt: ['v_triplicate_hurt', 1, 0.9], v_triplicate_yellow_end: ['v_triplicate_end', 1, 0.9], hooks: ['foe_chain', 1, 1], stone_break: ['foe_slam', 1, 0.8], heavy_hit: ['hit_big', 1, 0.85], leander_lamp: ['lantern_glow', 1, 0.75], gear_down: ['mat_cloth', 1, 1.2] }; // names that other files use: [sound, loudness, speed]
function play(name, o) {
  try {
    var A = !clips[name] && ALSO[name]; if (A) { o = mix(o, A[1]); o.rate = (o.rate || 1) * A[2]; name = A[0]; }
    if ((name === 'win' || name === 'lose') && ask === name && ctx && !muted && !(mus[name] && mus[name].bad) && (!song || song.name !== name || song.end > ctx.currentTime)) return true; // the short piece of music plays instead, never both tunes at once
    if (!ctx || muted || hidden || bad || !clips[name]) return false;
    if (!offline && ctx.state !== 'running' && now() - wokeAt > 300) return false; // never save old sounds for later
    var t = ctx.currentTime, since = t - (lastAt[name] == null ? -9 : lastAt[name]); if (since < APART) return false;
    var c = pick(name); if (!c) return false;
    o = o || {}; lastAt[name] = t; make_room(name, t);
    var F = files[c.f], s = ctx.createBufferSource(), g = ctx.createGain(), r = o.rate > 0 ? Math.max(0.5, Math.min(2, o.rate)) : 1, k = first(name), said = name.indexOf('say_') === 0, top = said || !!TOP[k];
    var a = c.g * (LIFT[name] || 1) * (o.gain >= 0 ? Math.min(2, o.gain) : 1);
    if (said) a *= vol.voice; else if (!STILL[name] && !STILL[k]) { r *= 0.96 + 0.08 * Math.random(); a *= Math.pow(10, (Math.random() * 3 - 1.5) / 20); }
    if (since < 0.12 && !top) a *= 0.72;                        // a crowd of equal hits does not become a wall
    s.buffer = F.b; s.playbackRate.value = r; g.gain.value = a; s.connect(g);
    var out = top ? bus.top : bus.sound, pan = Math.max(-1, Math.min(1, +o.pan || 0)) * 0.7;
    if (pan && ctx.createStereoPanner) { var p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(out); } else g.connect(out);
    s.start(t, Math.max(0, c.s + F.off - 0.0005), c.d + 0.004); voices.push({ name: name, s: s, g: g, top: top, hit: isHit(name), end: t + c.d / r });
    if (name.indexOf('talk_blip') === 0) talkFor(0.7);
    var D = DUCK[k]; if (D) { if (D[0] < 1) dip(bus.sDuck, D[0], D[2], D[3]); dip(bus.mDuck, D[1], D[2], D[3]); }
    return true;
  } catch (e) { return false; }
}
function mix(o, g) { var q = {}, k; for (k in o) q[k] = o[k]; q.gain = (o && o.gain >= 0 ? o.gain : 1) * g; return q; }
function hit(weapon, material, o) { // the parts of one blow in one call
  o = o || {}; var n = 'hit_' + weapon, any = play(clips[n] ? n : 'hit_wood', mix(o, o.big || o.crit ? 0.7 : 1));
  if (material) any = play('mat_' + material, mix(o, 0.8)) || any;
  if (o.big) any = play('hit_big', mix(o, 1)) || any; if (o.crit) any = play('crit', mix(o, 1)) || any;
  return any;
}

/* ---------- the old calculated music (only when a file is missing): groups of loops, changed on the bar ---------- */
var want = 'off', cur = null, next = null, BARS = BAR / SR, old = [];
function have(k) { return k === 'walk' ? mbuf.calm && mbuf.fight : mbuf[k]; }
function group(kind, t, state) {
  var g = { kind: kind, t0: t, out: ctx.createGain(), src: [], end: kind === 'win' ? t + LAYERS.win / SR : 1e9 };
  g.out.gain.setValueAtTime(0, 0); g.out.gain.setValueAtTime(0, t); g.out.gain.linearRampToValueAtTime(1, t + 0.006); g.out.connect(bus.music);
  (kind === 'walk' ? ['calm', 'fight'] : [kind]).forEach(function (n) {
    var s = ctx.createBufferSource(), o = g.out; s.buffer = mbuf[n]; s.loop = kind !== 'win';
    if (n === 'fight') { o = g.more = ctx.createGain(); o.gain.value = state === 'fight' ? 1 : 0; o.connect(g.out); }
    s.connect(o); s.start(t); g.src.push(s);
  });
  return g;
}
function drop(g, t) { // fade at t, then stop
  g.end = Math.min(g.end, t + 0.4); g.out.gain.cancelScheduledValues(ctx.currentTime); g.out.gain.setTargetAtTime(0, t, 0.05);
  g.src.forEach(function (s) { try { s.stop(t + 0.4); } catch (e) {} });
  old.push(g);
}
function musicVoices() { var t = ctx.currentTime, n = 0; old = old.filter(function (g) { return g.end > t; }); [cur, next].concat(old).forEach(function (g) { if (g && g.end > t) n += g.src.length; }); leaving = leaving.filter(function (g) { return g.end > t; }); return n + leaving.length + (song && song.end > t ? 1 : 0); }
function applyOld() {
  if (!ctx) return;
  var t = ctx.currentTime, kind = want === 'calm' || want === 'fight' ? 'walk' : want;
  if (kind !== 'off' && !have(kind)) return;   // adopt() calls again when it is ready
  if (next && t >= next.t0 - 0.01) { cur = next; next = null; }
  if (next) { next.src.forEach(function (s) { try { s.stop(0); } catch (e) {} }); next.end = 0; next = null; } // the wish changed again before the bar
  if (cur && cur.end <= t) cur = null;
  var bar = t + 0.05;
  if (cur) bar = cur.t0 + Math.ceil((t + 0.03 - cur.t0) / BARS) * BARS;
  if (cur && cur.kind === kind && !cur.leaving) { if (cur.more) { var g = cur.more.gain; g.cancelScheduledValues(t); g.setTargetAtTime(want === 'fight' ? 1 : 0, Math.max(t, bar - 0.012), want === 'fight' ? 0.006 : 0.12); } return; }
  if (cur) { if (!cur.leaving) { drop(cur, bar); cur.leaving = true; } if (kind === 'off') return; }
  if (kind === 'off') return;
  var n = group(kind, bar, want); if (cur) next = n; else cur = n;
}
function oldMusic(state) { if (state !== 'off' && !started) prepare(); if (state === want && !(state === 'win' && !next && cur && cur.end <= (ctx ? ctx.currentTime : 0))) return; want = state; applyOld(); }

/* ---------- the music files ----------
 * A file = 0.1 s silence, a short tick, silence, the last 0.25 s of the loop, the loop, its first 0.25 s again.
 * The tick tells where we are (each browser cuts the start of an MP3 in its own way). The loop runs exactly from START to START + length, so the joint has no gap. */
var TRACKS = /*tracks*/{ lobby: [72.0, 1], quay: [56.0, 1], field: [54.33962, 1], cave: [56.0, 1], fight: [61.71428, 1], boss: [70.0, 1], sad: [46.4, 1], calm: [48.0, 1], wood: [70.43478, 1], updraft: [56.84209, 1], updraft2: [56.84209, 1], low: [63.072, 1], ballast: [62.60869, 1], mill: [61.056, 1], snarl: [53.2, 1], snarl2: [53.2, 1], cliffs: [72.704, 1], keech: [31.16884, 1], keech2: [31.16884, 1], ink: [67.072, 1], queue: [45.0, 1], queue2: [45.0, 1], paper: [48.0, 1], letters: [55.68, 1], stag: [43.63638, 1], stag2: [43.63638, 1], rain: [60.928, 1], terrace: [53.568, 1], letters8: [45.056, 1], march8: [43.2, 1], toll: [55.38462, 1], toll2: [55.38462, 1], archive: [46.256, 1], index: [51.42856, 1], index2: [51.42856, 1], struck: [59.136, 1], roofs: [55.808, 1], crail: [45.6, 1], crail2: [45.6, 1], summon: [24.0, 1], win: [7.91428, 0], lose: [10.97144, 0], sails: [48.96, 1], lamps: [57.96, 1], mainsail: [42.24, 1], mainsail2: [42.24, 1], masts: [47.36, 1], nightmasts: [61.92, 1], lookout: [42.24, 1], lookout2: [42.24, 1], reef: [48.64, 1], moss: [60.48, 1], tuesday: [43.776, 1], heldnote: [43.52, 1], heldnote2: [43.52, 1], promise: [48.0, 1], sleepers: [53.28, 1], courses: [42.24, 1], sixty: [48.96, 1], sixty2: [48.96, 1], hour: [64.0, 1], lowdecks: [64.0, 1], firstcut: [44.8, 1], saveyour: [50.4, 1], chainwright: [75.0, 1], chainwright2: [75.0, 1], coldroad: [60.16, 1], soup: [49.536, 1], whisper: [51.84, 1], nine: [47.52, 1], plough: [64.0, 1], plough2: [64.0, 1], minesong: [60.16, 1], tubs: [49.92, 1], seam: [53.76, 1], roundtrip: [44.8, 1], canary: [60.95238, 1], canary2: [60.95238, 1], bricksong: [52.8, 1], catchwork: [44.8, 1], monday: [42.24, 1], bedfour: [40.8, 1], overtime: [55.65219, 1], overtime2: [55.65219, 1], leftstair: [45.6, 1], fourteen: [43.4, 1], notches: [43.2, 1], grindstone: [43.2, 1], sisters: [46.4, 1], sisters2: [46.4, 1], drumhall: [54.4, 1], readaloud: [48.0, 1], signatures: [48.64, 1], hushed: [43.2, 1], winchqueen: [45.6, 1], winchqueen2: [45.6, 1], slackwater: [48.0, 1], untilnoon: [51.2, 1], flockmoves: [43.2, 1], sayhello: [48.0, 1], eveningcount: [54.4, 1], eveningcount2: [54.4, 1], oldhelm: [49.2, 1], threedegrees: [43.84, 1], keptwarm: [49.2, 1], wrongway: [46.4, 1], captainsminute: [49.536, 1], captainsminute2: [49.536, 1] }/*end*/;     // name: [seconds, loops 1/0], written by tools/music/build.py
var INSTEAD = { fight: 'fight', boss: 'boss', win: 'win', lose: 'off' }, START = 0.55, MTICK = 0.1, KEEP = 200; // seconds of music that stay open: about three pieces, 51 MB
var TRIM = { lobby: 2, summon: 1.8, win: 1.9, lose: 1.8, calm: 1.25, sad: 1.25, quay: 1.2, field: 1.15, cave: 1.25, wood: 1.2, updraft: 1.25, updraft2: 1.25, low: 1.2, mill: 1.2, ballast: 1.25, snarl: 1.25, snarl2: 1.25, fight: 1.2, boss: 1.25, cliffs: 1.2, keech: 1.25, keech2: 1.25, ink: 1.2, queue: 1.25, queue2: 1.25, paper: 1.2, letters: 1.2, stag: 1.25, stag2: 1.25, rain: 1.2, terrace: 1.2, letters8: 1.2, march8: 1.2, toll: 1.25, toll2: 1.25, archive: 1.2, index: 1.25, index2: 1.25, struck: 1.2, roofs: 1.2, crail: 1.25, crail2: 1.25, sails: 1.2, lamps: 1.25, mainsail: 1.25, mainsail2: 1.25, masts: 1.2, nightmasts: 1.25, lookout: 1.25, lookout2: 1.25, reef: 1.2, moss: 1.25, tuesday: 1.2, heldnote: 1.25, heldnote2: 1.25, promise: 1.2, sleepers: 1.25, courses: 1.2, sixty: 1.25, sixty2: 1.25, hour: 1.2, lowdecks: 1.2, firstcut: 1.25, saveyour: 1.25, chainwright: 1.25, chainwright2: 1.25, coldroad: 1.25, soup: 1.2, whisper: 1.3, nine: 1.25, plough: 1.25, plough2: 1.25, minesong: 1.25, tubs: 1.2, seam: 1.3, roundtrip: 1.25, canary: 1.25, canary2: 1.25, bricksong: 1.25, catchwork: 1.2, monday: 1.25, bedfour: 1.25, overtime: 1.25, overtime2: 1.25, leftstair: 1.25, fourteen: 1.2, notches: 1.3, grindstone: 1.2, sisters: 1.25, sisters2: 1.25, drumhall: 1.25, readaloud: 1.3, signatures: 1.3, hushed: 1.2, winchqueen: 1.25, winchqueen2: 1.25, slackwater: 1.3, untilnoon: 1.3, flockmoves: 1.25, sayhello: 1.25, eveningcount: 1.25, eveningcount2: 1.25, oldhelm: 1.3, threedegrees: 1.25, keptwarm: 1.3, wrongway: 1.25, captainsminute: 1.25, captainsminute2: 1.25 }; // menus louder, places and talk lower than the fight; see tools/music/mix.txt
var FOLLOW = { updraft2: ['updraft', 2.368421], snarl2: ['snarl', 2.66], keech2: ['keech', 1.558442], queue2: ['queue', 1.875], stag2: ['stag', 1.818182], toll2: ['toll', 2.307692], index2: ['index', 2.142857], crail2: ['crail', 1.14], mainsail2: ['mainsail', 1.056], lookout2: ['lookout', 1.056], heldnote2: ['heldnote', 1.088], sixty2: ['sixty', 1.02], chainwright2: ['chainwright', 1.875], plough2: ['plough', 2.0], canary2: ['canary', 1.904762], overtime2: ['overtime', 1.7391309], sisters2: ['sisters', 1.16], winchqueen2: ['winchqueen', 1.14], eveningcount2: ['eveningcount', 1.14], captainsminute2: ['captainsminute', 1.14] };   // this piece starts on the next bar line of the other one: [piece, seconds of a bar]
function loud_(n) { return /^(fight|boss|ballast|updraft|snarl|keech|queue|stag|toll|index|crail|mainsail|lookout|heldnote|sixty|firstcut|saveyour|chainwright|nine|plough|roundtrip|canary|bedfour|overtime|grindstone|sisters|hushed|winchqueen|sayhello|eveningcount|wrongway|captainsminute)/.test(n); }
var STAY = { lobby: 1, quay: 1, field: 1, cave: 1, wood: 1, calm: 1, sad: 1 }; // go on where they stopped, when the player comes back within 90 s
var ask = 'off', mus = {}, song = null, leaving = [], place = {}, count = 0;
try { if (root.navigator && root.navigator.deviceMemory && root.navigator.deviceMemory <= 1) KEEP = 135; } catch (e) {}
function fetchSong(n, early) {
  var m = mus[n]; if (m && early) m.early = true; if (m && (m.b || m.busy || (m.bad && now() - m.bad < 30000))) return;
  m = mus[n] = { busy: true, early: !!early, used: ++count };
  function bad_(e) { m.busy = false; m.bad = now() || 1; if (root.console) console.warn('music file missing: mus_' + n + '.mp3', (e && e.message) || ''); if (ask === n) applyMusic(); }
  bytesOf('mus_' + n + '.mp3', function (a) {
    if (ask !== n && !m.early) { delete mus[n]; return; }   // nobody wants it any more: do not open it
    room_(n);
    decode(a, function (b) {
      var d = b.getChannelData(0), k = Math.min(d.length, Math.floor(b.sampleRate * 0.3)), i = 0, T = TRACKS[n]; while (i < k && Math.abs(d[i]) < 0.3) i++;
      m.at = START + (i < k ? i / b.sampleRate - MTICK : 0); m.len = T[0]; m.loop = !!T[1]; if (m.at + m.len > b.duration + 0.01) { bad_({ message: 'too short' }); return; }
      m.b = b; m.busy = false; room_(n); if (ask === n) applyMusic();
    }, bad_, 32000);
  }, bad_);
}
function room_(n) {                    // cheap phones: only a few open pieces. The one that was not used for the longest time goes first
  var L = Object.keys(mus).filter(function (k) { return mus[k].b && k !== n && k !== ask && !(song && song.name === k); }).sort(function (a, b) { return mus[a].used - mus[b].used; });
  var all = TRACKS[n][0], k; for (k in mus) if (mus[k].b && k !== n) all += TRACKS[k][0]; while (all > KEEP && L.length) { k = L.shift(); all -= TRACKS[k][0]; delete mus[k]; }
}
var RAMP = [0, 0.5, 0.866, 1];         // a quarter of a sine: two pieces together stay equally loud
function levelAt(g, t) { var x = Math.max(0, Math.min(1, (t - g.f0) / g.fd)) * 3, i = Math.min(2, Math.floor(x)), up = RAMP[i] + (RAMP[i + 1] - RAMP[i]) * (x - i), y = 3 - x, j = Math.min(2, Math.floor(y)), dn = RAMP[j] + (RAMP[j + 1] - RAMP[j]) * (y - j); return g.to ? Math.max(g.from, up) : g.from * dn; }
function fade(g, to, t, sec) {
  var p = g.out.gain, n = ctx.currentTime, v = g.f0 == null ? 0 : levelAt(g, n); g.from = v; g.to = to; g.f0 = t; g.fd = sec; p.cancelScheduledValues(n); p.setValueAtTime(v, n); p.setValueAtTime(v, t);
  for (var i = 1; i < 4; i++) p.linearRampToValueAtTime(to ? Math.max(v, RAMP[i]) : v * RAMP[3 - i], t + sec * i / 3);
}
function endSong(t, sec) {
  var g = song; song = null; if (!g) return; place[g.name] = { at: g.len ? (g.pos + (t - g.t0)) % g.len : 0, when: t };
  if (g.end <= t) return; fade(g, 0, t, sec); g.end = t + sec + 0.05; try { g.src.stop(g.end); } catch (e) {} leaving.push(g);
}
function applyMusic() {
  if (ask === 'off') { if (ctx) { endSong(ctx.currentTime, 0.7); oldMusic('off'); } return; }
  var m = mus[ask]; if (!m || !(m.b || m.busy)) { fetchSong(ask); m = mus[ask]; }
  if (!ctx) return;
  var t = ctx.currentTime + 0.02, sec = ask === 'win' || ask === 'lose' ? 0.25 : loud_(ask) ? 0.6 : 1, follow = FOLLOW[ask], join = false;
  if (m && m.bad) { endSong(t, 0.6); oldMusic(INSTEAD[ask] || 'calm'); return; }
  if (!m || !m.b) return;              // still loading: the piece before goes on, then this function runs again
  m.used = ++count; if (song && song.name === ask && song.end > t) return;
  leaving.forEach(function (g) { if (g.f0 > t) { fade(g, 0, t, 0.25); g.end = t + 0.3; try { g.src.stop(g.end); } catch (e) {} } });   // a change that waits for its bar line, but the wish is another one now
  if (follow && song && song.name === follow[0] && song.end > t && song.t0 <= t) { var bar = follow[1], w = bar - (song.pos + t - song.t0) % bar; if (w < 0.08) w += bar; t += w; join = true; sec = 0.5; }
  endSong(t, sec); oldMusic('off');
  var q = place[ask], g = { name: ask, out: ctx.createGain(), src: ctx.createBufferSource(), t0: t, len: m.loop ? m.len : 0, pos: STAY[ask] && q && t - q.when < 90 && q.at < m.len - 1 ? q.at : 0, end: m.loop ? 1e9 : t + m.len };
  var trim = ctx.createGain(); trim.gain.value = TRIM[ask] || 1; g.out.gain.value = 0; g.src.buffer = m.b; g.src.connect(trim); trim.connect(g.out); g.out.connect(bus.music);
  if (m.loop) { g.src.loop = true; g.src.loopStart = m.at; g.src.loopEnd = m.at + m.len; g.src.start(t, m.at + g.pos); } else g.src.start(t, m.at, m.len);
  fade(g, 1, t, join ? 0.03 : m.loop ? (g.pos ? sec : Math.min(sec, 0.35)) : 0.02); song = g;
  if (loud_(ask)) setTimeout(function () { SFX.preload(['win', 'lose']); }, 1500); // two short files: the end of a fight comes without a warning
  bus.hole.gain.setTargetAtTime(loud_(ask) ? -3 : 0, t, 0.2); // room for the hits only where there are hits
}
function music(name) {
  if (name !== 'off' && !TRACKS[name]) return false;
  try {
    if (name === ask && !((name === 'win' || name === 'lose') && ctx && song && song.end <= ctx.currentTime)) { if (name !== 'off' && ctx && !song) applyMusic(); return true; }
    ask = name; applyMusic();
  } catch (e) { if (root.console) console.warn('music', e); }
  return true;
}
function talkTo(v, back) { if (!bus) return; try { var p = bus.mTalk.gain, t = ctx.currentTime; p.cancelScheduledValues(t); p.setTargetAtTime(v, t, v < 1 ? 0.08 : 0.3); if (back) p.setTargetAtTime(1, t + back, 0.3); } catch (e) {} }
var speaking = false;
/* a spoken line: SFX.say('brisa', 'idle_3', {gain}) gives its length in seconds, or 0 when it cannot be heard now. One voice at a time; {cut:true} may speak over another line. The file of a hero comes when the first line is asked for */
var sayEnd = 0, sayNow = null, sayWait = null;      // sayWait: the first line of a hero waits up to 2.5 seconds for its file
function say(id, key, o) {
  var n = 'say_' + id + '_' + key, c = clips[n]; if (!c || !ctx || muted || hidden || !(vol.voice > 0)) return 0; if (!files[c[0].f]) { fetchFile(c[0].f); sayWait = { f: c[0].f, id: id, key: key, o: o, at: Date.now() }; return begun[c[0].f] ? c[0].d : 0; }
  var t = ctx.currentTime; if (t < sayEnd) { if (!(o && o.cut)) return 0; hush(); } if (!play(n, o)) return 0; sayEnd = t + c[0].d; sayNow = n; talkFor(c[0].d + 0.15); return c[0].d;
}
function hush() { if (!ctx) return; for (var i = voices.length - 1; i >= 0; i--) if (voices[i].name === sayNow) stopVoice(i, ctx.currentTime); sayEnd = 0; }
function voices_of(id) { var f = 'sfx_voc_' + id + '.mp3'; if (MAP[f] && vol.voice > 0) fetchFile(f); return !!MAP[f]; }
function talkFor(sec) { if (!speaking) talkTo(0.5, sec); }

/* ---------- page events ---------- */
// a quiet sound that goes on and on (the hum and the rain of the main screen). loud 0 = it stops. Needed on iPhone: there an <audio> has always its full loudness
var loops = {};
function loop(u, loud) {
  var L = loops[u];
  if (!(loud > 0)) { if (L && L.s) try { L.g.gain.setTargetAtTime(0, ctx.currentTime, 0.08); L.s.stop(ctx.currentTime + 0.5); } catch (e) {} delete loops[u]; return; }
  if (!L) { L = loops[u] = {}; root.fetch(u).then(function (r) { return r.arrayBuffer(); }).then(function (a) { decode(a, function (b) { L.b = b; turn(u, L); }, function () { delete loops[u]; }); }).catch(function () { delete loops[u]; }); }
  L.loud = loud; if (L.g) L.g.gain.setTargetAtTime(loud, ctx.currentTime, 0.05); else if (L.b) turn(u, L);
}
function turn(u, L) { if (!ctx || loops[u] !== L || L.s) return; try { L.s = ctx.createBufferSource(); L.g = ctx.createGain(); L.s.buffer = L.b; L.s.loop = true; L.g.gain.value = 0; L.g.gain.setTargetAtTime(L.loud, ctx.currentTime, 0.3); L.s.connect(L.g); L.g.connect(ctx.destination); L.s.start(0); } catch (e) { L.s = L.g = null; } }
var SFX = {
  base: base, init: init, loop: loop, play: play, hit: hit, music: music, say: say, hush: hush, speaker: voices_of,
  wool: function (v) { v = v >= 0 ? Math.min(1, v) : 1; if (v === wool) return; wool = v; try { levels(0.12); } catch (e) {} },   duck: function (sec, to) { if (bus) try { dip(bus.mDuck, to >= 0 ? Math.min(1, to) : 0.3, sec > 0 ? Math.min(20, sec) : 1, 0.35); } catch (e) {} },
  talk: function (on) { speaking = !!on; talkTo(on ? 0.5 : 1); },
  chapter: chapter,
  preload: function (n) { [].concat(n).forEach(function (k) { if (TRACKS[k]) try { fetchSong(k, true); } catch (e) {} }); },
  voice: function (who, what, o) { return play('v_' + who + (what ? '_' + what : ''), o); },
  land: function (force, o) { return play((o && o.ult ? 'ult_land_' : 'land_') + force, o); },
  setVolume: function (v) { if (v) { if (v.music >= 0) vol.music = Math.min(1, v.music); if (v.sound >= 0) vol.sound = Math.min(1, v.sound); if (v.voice >= 0) vol.voice = Math.min(1, v.voice); } levels(); },
  mute: function (on) { muted = !!on; levels(); },
  has: function (n) { return !!(clips[n] || ALSO[n] && clips[ALSO[n][0]]); }, whenReady: function (f) { if (left <= 0) f(); else readyList.push(f); },
  names: Object.keys(clips), pieces: Object.keys(TRACKS), bar: BARS, failed: failed,
  _: { graph: graph, use: function (c) { offline = true; use(c); adopt(); applyMusic(); }, load: load, prepare: prepare, clips: clips, files: files, mus: mus, music: function () { return ask === 'off' || !!(mus[ask] && (mus[ask].b || (mus[ask].bad && prepared))); },
       info: function () { if (ctx) clean(ctx.currentTime); return { ctx: ctx && ctx.state, voices: voices.length, music: ctx ? musicVoices() : 0, want: ask, cur: song ? song.name : cur && !cur.leaving ? 'old ' + cur.kind : null, pos: song && song.len ? (song.pos + ctx.currentTime - song.t0) % song.len : 0, open: Object.keys(mus).filter(function (k) { return mus[k].b; }), files: Object.keys(files).length, failed: failed, offsets: Object.keys(files).map(function (f) { return files[f].off; }), reduction: bus && bus.lim.reduction }; } }
};
Object.defineProperty(SFX, 'ready', { enumerable: true, get: function () { return left <= 0; } });
if (root.document && root.document.addEventListener) {
  var D = root.document;
  D.addEventListener('visibilitychange', function () {
    hidden = !!D.hidden; if (!ctx || offline) return;
    if (hidden) { try { var p = ctx.suspend(); if (p && p.catch) p.catch(function () {}); } catch (e) {} } else wakeUp(); // on iPhone the next touch does it
  });
  if (root.addEventListener) root.addEventListener('pagehide', function () { if (ctx && !offline) try { var p = ctx.suspend(); if (p && p.catch) p.catch(function () {}); } catch (e) {} });
  if (root.addEventListener) root.addEventListener('pageshow', function (e) { if (e.persisted) { hidden = !!D.hidden; wakeUp(); } });
  // the end of a touch is what the browsers accept as "the person did something"
  ['touchend', 'pointerup', 'click', 'keydown'].forEach(function (k) { D.addEventListener(k, function () { if (ctx && !offline && (bad || ctx.state !== 'running')) init(); }, { passive: true, capture: true }); });
  setTimeout(load, 0);   // the files come and are opened before the first touch
}
if (typeof window !== 'undefined') window.SFX = SFX;
if (typeof module !== 'undefined' && module.exports) module.exports = SFX;
})(typeof window !== 'undefined' ? window : globalThis);
