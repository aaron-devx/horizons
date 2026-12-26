#!/usr/bin/env node
/* Horizons: chapter 3 as a campaign (built on camp2.js). Starts after a won chapter 1 and 2 with their rewards, plays 3-1 to 3-9 with the rules, takes the rewards, puts on gear, calls the Lantern, repeats a lost stage.
 *   node tools/camp3.js   --runs N  --procs N  --seed N  --players weak,normal,good,idle  --stage 3-4 (prints only this one)  --jump 3-9 (only this stage)  --nohelp  --sizes  --say  --bad  --set "few.hp.1=0.4" */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const C2 = require('./camp2.js'), STG = require('../stages3.js'), RULES = require('../rules3.js'), SIM = require('../sim.js'), HZ = C2.HZ, C = C2.C;
const DIR = path.join(__dirname, '..'), DATA = require('./data_node.js').load({ HZ });
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : isNaN(+process.argv[i + 1]) ? process.argv[i + 1] : +process.argv[i + 1]; };
const READY = ['brisa', 'teo', 'otta', 'ilo', 'marit', 'eppie', 'lemuel', 'lindy', 'oatie', 'ogden', 'orso', 'quinta', 'radek', 'leander'], N9 = [1, 2, 3, 4, 5, 6, 7, 8, 9], IDS = N9.map(n => '3-' + n), BEFORE = N9.map(n => '1-' + n).concat(N9.map(n => '2-' + n));
/* --g "3-9:0:hp=1.4,attack=2.6;3-6:1:hp=2" tries other numbers of a group without a change of stages3.js */
for (const t of String(arg('g', '') || '').split(';').filter(Boolean)) { const [id, i, l] = t.split(':'); for (const kv of l.split(',')) { const [k, v] = kv.split('='); STG.all()[id].groups[+i][k] = +v; } }
C.init(Object.assign({}, DATA, { ready: READY, lastStage: '3-9', stages: STG.all() }));
const JUMP = String(arg('jump', '') || '');
/* from here to `function fight` tools/robot.js takes the text into the page: it must need nothing else than SIM. Player and Player2 are copies of camp2.js */
const KNOW = { weak: 0.55, normal: 0.9, good: 1, idle: 0 };
class Player extends SIM.Bot {
  constructor(g, p, seed, setup, know) { super(g, p, seed); this.know = know; this.goalAt = 0.6; this.sees = {}; this.party0 = !setup.partySkill; }
  aware(k) { if (this.sees[k] === undefined) this.sees[k] = this.r() < this.know; return this.sees[k]; }
  pick(a, b, c) { const g = this.g, hid = []; for (const h of g.heroes) for (const s of h.skills) if (s.hidden) hid.push([s, s.cd]), s.cd = 1; const r = super.pick(a, b, c); for (const [s, cd] of hid) s.cd = cd; return r; }
  step() { const g = this.g; if (this.party0 && g.party.charge > 98) g.party.charge = 98; if (!this.p.idle && !g.result && !this.act && !g.cut && this.now >= this.free && this.now >= this.goalAt && !this.todo.length) this.goal(); super.step(); }
  go(x, y, wait) { const n = this.n() * this.p.off * 0.5; this.decide(); this.touch({ type: 'go', x: x + n, y: y + this.n() * this.p.off * 0.5 }); this.goalAt = this.now + (wait || 0.8) + this.p.react; }
  goal() {
    const g = this.g, T = g.team, p = this.p, star = g.enemies.some(e => e.star), G = g.ground, up = g.enemies.filter(e => !e.dead && e.awake); if (g.reds.length || star && p.wise > 0.5) return;
    if (g.phase === 'fight' && g.nextAt && !up.some(e => e.d.thing)) {                     // a goal without a fight: the run, the last chips, the crank
      const d = Math.hypot(g.nextAt.x - T.x, g.nextAt.y - T.y); this.focusAt = Math.max(this.focusAt, this.now + 1); if (d > 0.9 && !T.moving) { this.decide(); this.touch({ type: 'next' }); this.goalAt = this.now + 0.7 + p.react; } return; }
    const chip = g.things.filter(t => t.kind === 'chip' && t.state === 'lies' && !t.gone && t.x > G.x0 + 1 && t.x < G.x1 - 1 && this.aware('chip' + t.n)).sort((a, b) => Math.abs(a.x - T.x) - Math.abs(b.x - T.x))[0];
    if (chip && (g.phase !== 'fight' || up.length <= 2) && !(g.phase !== 'fight' && T.moving && this.chip === chip)) { this.chip = chip; this.nextAt = this.now + 1.5; this.go(chip.x, chip.y, 1); return; }
    const K = g.things.find(t => t.kind === 'crank'); if (K && K.state !== 'done' && g.phase === 'fight' && g.wave === 2 && this.aware('crank')) { this.focusAt = Math.max(this.focusAt, this.now + 1); if (Math.hypot(T.x - K.x, T.y - K.y) > 1.35 && !T.moving) this.go(K.x + 0.2, K.y + 0.7, 0.8); return; }
    if (g.phase !== 'fight') return; const shine = up.find(e => e.shine || e.prey);
    if (shine && T.focus !== shine.id && this.aware('e' + shine.id)) { this.decide(); this.touch({ type: 'focus', id: shine.id }); this.lastFocus = this.now; this.goalAt = this.now + 1 + p.focus; this.focusAt = this.now + 2.5; return; }
    const line = up.filter(e => e.d.thing); if (line.length && up.length - line.length <= (p.wise > 0.5 ? 1 : 0) && !(T.focus && line.some(e => e.id === T.focus)) && this.aware('line')) { line.sort((a, b) => b.hp - a.hp); this.decide(); this.touch({ type: 'focus', id: line[line.length > 1 && p.wise > 0.5 ? 0 : line.length - 1].id }); this.goalAt = this.now + (p.wise > 0.5 ? 3 : 1.5); this.focusAt = this.now + 2.5; }
  }
}
/* the new ideas of chapter 2, as a finger would do them. Each one only when this player has seen it (know) */
const hy = Math.hypot, LANE = [1.45, 3.8, 6.15];
class Player2 extends Player {
  constructor(g, p, seed, setup, know) { super(g, p, seed, setup, know); this.did = {}; }
  thing(k, s) { return this.g.things.find(t => t.kind === k && !t.gone && (!s || t.state === s)); }
  /* once for each event: does he answer it, and when */
  answer(key, chance, more) { let d = this.did[key]; if (d === undefined) d = this.did[key] = this.r() < chance ? this.now + Math.max(0.15, this.p.react + this.n() * this.p.rsd) + (more || 0) : 1e9; return this.now >= d; }
  across(s) { const T = this.g.team, mx = s.ax * 0.45 + s.x * 0.55, my = s.ay * 0.45 + s.y * 0.55, dx = mx - T.x, dy = my - T.y, d = hy(dx, dy) || 1; return [mx + dx / d * 1.3, my + dy / d * 0.9]; }
  /* what cannot wait, also outside of a fight. true = the finger is busy */
  quick() {
    const g = this.g, T = g.team, p = this.p, W = this.thing('gust');
    if (W && !W.call && (W.state === 'bows' || W.state === 'blows') && Math.abs(Math.cos(T.dir) - (W.dir > 0 ? -1 : 1)) > 0.5 && this.answer('g' + W.n, p.star * (this.know < 0.7 ? 1.1 : 1), p.hold + p.drag)) { this.did['g' + W.n] = W.state === 'bows' ? this.now + 0.9 : 1e9; this.decide(); this.touch({ type: 'hull', x: T.x, y: T.y, dir: (W.dir > 0 ? Math.PI : 0) + this.n() * p.err * Math.PI / 180 }); this.focusAt = Math.max(this.focusAt, this.now + Math.max(0.6, (W.state === 'bows' ? W.sec - W.t : 0) + 0.6)); return true; }
    if (g.phase !== 'fight') { const q = g.reds.find(z => z.roll && Math.abs(z.y - T.y) < 1.55 && z.dur - z.t < 2.2); if (q && this.answer('r' + q.id, p.red)) { const L = LANE.filter(y => !g.reds.some(z => z.roll && Math.abs(z.y - y) < 1)).sort((a, b) => Math.abs(a - T.y) - Math.abs(b - T.y)); if (L.length) { this.did['r' + q.id] = 1e9; this.decide(); this.touch({ type: 'go', x: T.x + 3.5, y: L[0] + this.n() * p.off * 0.4 }); this.nextAt = this.now + Math.max(0.3, q.dur - q.t + 0.15); return true; } } if (q || g.reds.some(z => z.roll && z.dur - z.t < 1.2)) this.nextAt = Math.max(this.nextAt, this.now + 0.1); }
    const L = this.thing('lamplight', 'wanders') || this.thing('lamplight', 'stops'); if (L && hy(L.x - T.x, L.y - T.y) < L.r + 0.6 && this.answer('l' + Math.floor(this.now), p.red)) { const d = hy(T.x - L.x, T.y - L.y) || 1, G = g.ground; let x = T.x + (T.x - L.x) / d * 3.5, y = T.y + (T.y - L.y) / d * 3; if (x < G.x0 + 2 || x > G.x1 - 2) { x = L.x + (x < G.x0 + 2 ? 4 : -4); y = L.y > 3.8 ? 1.6 : 6; } this.did['l' + Math.floor(this.now)] = 1e9; this.decide(); this.touch({ type: 'go', x, y }); this.focusAt = Math.max(this.focusAt, this.now + 0.8); return true; }
    return false;
  }
  sneak() {
    const g = this.g, H = this.thing('hush'); if (!H || H.state === 'over' || H.state === 'awake' || g.wave > 0) return false; this.nextAt = this.now + 0.2; const T = g.team, p = this.p;
    if (g._way.length) { if (H.state !== 'loud' && this.answer('h' + H.state + Math.round(g.t - H.t), Math.min(1, this.know * 1.1)) && H.state === 'fades') { this.did['h' + H.state + Math.round(g.t - H.t)] = 1e9; this.decide(); this.touch({ type: 'go', x: T.x + 0.5, y: T.y }); } return true; }
    if (H.state !== 'loud' && this.know > 0.3) return true; if (H.state !== 'loud') { this.touch({ type: 'next' }); return true; }
    const left = 1 / Math.max(1e-6, 1) * (H.t < 0.15 ? 0 : 1) * ((1 - H.t / 5)) * 5 + 0.7, reach = Math.min(6, Math.max(0, left * 4.2 - 1)); if (reach < 1.2) return true;
    const w = g.things.filter(t => t.kind === 'wool' && t.x > T.x + 1 && t.x < T.x + reach + 1.2)[0], Q = this.thing('quiet', 'waits'); this.decide(); if (Q && Math.abs(Q.x - T.x) < reach && this.aware('quiet')) this.touch({ type: 'go', x: Q.x, y: Q.y + 0.4 }); else if (w) this.touch({ type: 'go', x: w.x + this.n() * p.off * 0.4, y: w.y + this.n() * p.off * 0.4 }); else this.touch({ type: 'go', x: T.x + reach, y: 3.8 }); return true;
  }
  step() { const g = this.g; if (!this.p.idle && !g.result && !this.act && !g.cut && this.now >= this.free) { if (this.quick()) { this.now += 1 / 60; return; } if (this.sneak()) { this.now += 1 / 60; return; } } super.step(); }
  goal() {
    const g = this.g, T = g.team, p = this.p, star = g.enemies.some(e => e.star), G = g.ground, up = g.enemies.filter(e => !e.dead && e.awake && !e.inNest);
    if (g.phase !== 'fight') { const Q = this.thing('quiet', 'waits'), N = this.thing('pilot'); if (Q && Math.abs(Q.x - T.x) < 7 && Q.x > T.x - 3 && !up.length && this.aware('quiet') && !g.reds.length) { if (!T.moving) { this.nextAt = this.now + 1.2; this.go(Q.x, Q.y + 0.5, 0.8); } return; } if (N && g.wave > 0 && hy(N.x - T.x, N.y + 1 - T.y) > 1.8 && !T.moving) { this.go(N.x + 1, N.y + 0.8, 0.5); return; } }
    const r = this.thing('reel'); if (r && g.phase === 'fight') {
      const K = up.find(e => e.kind === 'comealong'); if (r.state === 'held' && K && !star && this.aware('pull')) { this.focusAt = Math.max(this.focusAt, this.now + 0.8); if (!T.moving || this.now > (this.pullAt || 0)) { const dx = T.x - K.x, dy = T.y - K.y, d = hy(dx, dy) || 1; let x = T.x + dx / d * 5, y = T.y + dy / d * 3; if (x < G.x0 + 1.6 || x > G.x1 - 1.6) { x = T.x + (x < G.x0 + 2 ? 1.5 : -1.5); y = T.y > 3.8 ? 1.6 : 6; } this.pullAt = this.now + 1; this.go(x, y, 0.15); } return; }
      if (r.state === 'waits' && !g.reds.length && !star && hy(r.x - T.x, r.y - T.y) < 8 && this.aware('reel')) { this.focusAt = Math.max(this.focusAt, this.now + 1); this.go(r.x, r.y, 0.9); return; } }
    if (g.reds.length || star && p.wise > 0.5) return;
    const P = this.thing('kitepost'); if (P && P.state === 'empty' && (g.phase !== 'fight' ? g.wave >= g.waves : g.wave >= 2)) { const held = g.things.filter(t => t.kind === 'goodkite' && (t.state === 'held' || t.state === 'falls')), fly = g.things.filter(t => t.kind === 'goodkite' && t.state === 'flies').sort((a, b) => hy(a.ax - T.x, a.ay - T.y) - hy(b.ax - T.x, b.ay - T.y)); if (g.phase !== 'fight' || up.length <= 2) { if (T.moving && g.phase !== 'fight') return; this.nextAt = this.now + 1.2; this.focusAt = Math.max(this.focusAt, this.now + 1); if (held.length && (!fly.length || held.length > 1)) { this.go(P.x, P.y + 1.5, 0.7); return; } if (fly.length && this.aware('kite')) { const q = this.across(fly[0]); this.go(q[0], q[1], 0.7); return; } } }
    const N = this.thing('pilot'); if (N && g.phase === 'fight') { const lamp = up.find(e => e.kind === 'falselamp'); if (lamp && T.focus !== lamp.id && this.aware('lamp')) { this.touch({ type: 'focus', id: lamp.id }); this.goalAt = this.now + 1.5; this.focusAt = this.now + 2.5; return; } }
    const kites = up.filter(e => e.kind === 'cutstring' && e.str && !(e.low > 0) && !e.enter && hy(e.x - T.x, e.y - T.y) < 9).sort((a, b) => hy(a.x - T.x, a.y - T.y) - hy(b.x - T.x, b.y - T.y));
    if (g.phase === 'fight' && kites.length && this.now > (this.kiteAt || 0) && this.aware('string')) { const q = this.across(kites[0].str); this.kiteAt = this.now + (p.wise > 0.5 ? 3 : 5); this.focusAt = Math.max(this.focusAt, this.now + 0.9 + p.react); this.go(q[0], q[1], 0.8); return; }
    const stump = up.find(e => e.kind === 'broodstump' && e.nest && e.nest.length) || (p.wise > 0.5 ? up.find(e => e.kind === 'broodstump' && !e.enter) : null); if (g.phase === 'fight' && stump && T.focus !== stump.id && this.aware('stump')) { this.decide(); this.touch({ type: 'focus', id: stump.id }); this.goalAt = this.now + 1.2 + p.focus; this.focusAt = this.now + 2.5; return; }
    const B = this.thing('bucket', 'lies'); if (B && g.phase === 'fight' && hy(B.x - T.x, B.y - T.y) > 1.6 && !T.moving && this.aware('bucket')) { this.focusAt = Math.max(this.focusAt, this.now + 1.2); this.go(B.x, B.y, 0.9); return; }
    super.goal();
  }
}
/* the new ideas of chapter 3, as a finger would do them. Each one only when this player has seen it (know) */
class Player3 extends Player2 {
  block(sec) { this.focusAt = Math.max(this.focusAt, this.now + sec); }
  tapAt(x, y, wait) { this.decide(); this.touch({ type: 'go', x, y }); this.block(wait || 0.8); this.goalAt = this.now + (wait || 0.8); }
  quick() {
    const g = this.g, T = g.team, p = this.p; if (super.quick()) return true;
    /* 3-2: the ring closes on the chair */
    const C = this.thing('chair'); if (C && C.tap && C.calm) {
      this.nextAt = this.now + 0.5; if (C.state === 'jumps') { this.beat = 0; return false; } if (!C.on) { if (!T.moving && this.now > (this.chairAt || 0)) { this.chairAt = this.now + 0.8; this.tapAt(C.x, C.y, 0.5); return true; } return false; }
      const left = C.ring * 1.4; if (!this.beat) this.beat = this.now + left + this.n() * (p.wise > 0.5 ? 0.1 : 0.22) * (p.wise > 0.9 ? 0.5 : 1) + (left < 0.25 ? 1.4 : 0); if (this.now >= this.beat) { this.beat = 0; this.decide(); this.touch({ type: 'go', x: C.x + this.n() * 0.3, y: C.y }); return true; } return false; }
    /* 3-8: a door before the stone is there */
    const Z = this.thing('lstone'); if (Z && Z.state !== 'far') {
      const key = 'z' + Math.round(g.t - Z.t), D = g.things.filter(t => t.kind === 'refuge' && !t.last), here = D.find(d => Math.abs(d.x - T.x) < 1.3 && T.y < 2.7 && d.state !== 'shut');
      if (here) { this.nextAt = this.now + 0.3; this.block(0.4); this.did['in'] = this.now; return true; } if (this.answer(key + Math.floor((this.now - (this.did['at' + key] || 0)) / 1.6), Math.max(p.red, this.know))) { const L = D.filter(d => d.state !== 'open' || d.t < 4).sort((a, b) => hy(a.x - T.x, 0) - hy(b.x - T.x, 0) - (b.x > T.x && g.phase !== 'fight' ? 1.5 : 0) + (a.x > T.x && g.phase !== 'fight' ? -1.5 : 0)), G = g.ground, d = L.find(q => q.x > G.x0 + 1 && q.x < G.x1 - 1); if (d && (Math.abs(d.x - T.x) > 0.9 || T.y > 2.4) && this.now > (this.doorAt || 0)) { this.doorAt = this.now + 1.4; this.nextAt = this.now + 2; this.tapAt(d.x, d.y + 0.6, 2.2); return true; } }
      if (this.did['at' + key]) this.nextAt = this.now + 0.3; this.did['at' + key] = this.did['at' + key] || this.now; if (this.now < (this.doorAt || 0)) return true; }
    /* 3-1: into the gold ring */
    const D = g.things.find(t => t.kind === 'drop' && !t.gone && (t.state === 'opens' || t.state === 'lies')); if (D && g.phase === 'fight' && !g.reds.length && !g.enemies.some(e => e.star) && this.answer('d' + D.n, Math.min(p.red, 0.3 + this.know * 0.7))) { const d = hy(D.x - T.x, D.y - T.y); if (d > D.r * 0.5) { if (!T.moving || !this.did['w' + D.n]) { this.did['w' + D.n] = 1; this.tapAt(D.x + this.n() * p.off * 0.4, D.y + this.n() * p.off * 0.4, Math.max(0.4, D.dur - D.t)); return true; } } this.block(0.3); }
    if (D && D.what === 'cat' && !T.moving && this.answer('cat', this.know)) { this.did.cat = 1e9; this.tapAt(D.x, D.y, 2); this.nextAt = this.now + 2.8; return true; }
    /* 3-9: the wedge */
    const W = g.things.find(t => t.kind === 'wedge' && t.tap); if (W && this.answer('v' + Math.round(g.t / 5), this.know) && hy(W.x - T.x, W.y - T.y) > 1.2 && !T.moving) { this.tapAt(W.x, W.y, 1.4); return true; }
    return false;
  }
  goal() {
    const g = this.g, T = g.team, p = this.p, star = g.enemies.some(e => e.star), G = g.ground, up = g.enemies.filter(e => !e.dead && e.awake && !e.enter);
    if (g.phase !== 'fight') { if (this.thing('chair')) return; if (this.thing('lstone') && this.thing('lstone').state !== 'far') return; super.goal(); return; }
    if (g.reds.length || star && p.wise > 0.5) return;
    const held = this.thing('drop', 'held'); if (held && up.length && this.aware('throw')) { const L = up.slice().sort((a, b) => up.filter(q => hy(q.x - b.x, q.y - b.y) < 2).length - up.filter(q => hy(q.x - a.x, q.y - a.y) < 2).length || hy(a.x - T.x, a.y - T.y) - hy(b.x - T.x, b.y - T.y)); this.decide(); this.touch({ type: 'focus', id: L[0].id }); this.goalAt = this.now + 1; this.block(1); return; }
    const cross = up.find(e => e.row && e.row.cross === e); if (cross && T.focus !== cross.id && hy(cross.x - T.x, cross.y - T.y) < 9 && this.aware('cross') && this.now > (this.crossAt || 0)) { this.crossAt = this.now + 2.5; this.decide(); this.touch({ type: 'focus', id: cross.id }); this.lastFocus = this.now; this.goalAt = this.now + 0.6 + p.focus; this.block(1.6 + p.focus); return; }
    const chair = this.thing('chair'); if (chair && hy(T.x - chair.x, T.y - chair.y) > 4.2 && !T.moving && this.aware('chair')) { this.tapAt(chair.x - 1.5, chair.y + (T.y > 3.8 ? 1.4 : -1.4), 0.9); return; }
    const cork = this.thing('cork', 'lies'), K = up.find(e => e.kind === 'wedding_cask'); if (cork && K && this.aware('cork')) {      // to the far side of the cork, then through it
      const dx = cork.x - K.x, dy = cork.y - K.y, d = hy(dx, dy) || 1, ux = dx / d, uy = dy / d, a = (T.x - cork.x) * ux + (T.y - cork.y) * uy, b = -(T.x - cork.x) * uy + (T.y - cork.y) * ux; this.block(1.2);
      if (a > 0.9 && Math.abs(b) < 1.1 + a * 0.35 || p.wise < 0.5 && this.r() < 0.5) this.tapAt(cork.x - ux * 1.6 + this.n() * p.off * 0.3, cork.y - uy * 1.2 + this.n() * p.off * 0.3, 0.55); else { let x = cork.x + ux * 2.1, y = cork.y + uy * 1.9; if (a < 0.6 && Math.abs(b) < 1.7) { const s = (b || (cork.y > 3.8 ? -1 : 1)) * ux >= 0 ? 1 : -1; x = cork.x - uy * 2.1 * Math.sign(b || 1); y = cork.y + ux * 2.1 * Math.sign(b || 1); if (y < 1.4 || y > 6.2) y = cork.y - ux * 2.3 * Math.sign(b || 1); } this.tapAt(x, y, 0.5); } return; }
    const pot = this.thing('souppot'); if (pot && this.now > (this.potAt || 0) && this.aware('pot')) { const X = g.stage.groups[0].x, off = pot.x - X + pot.v * 1.6, lim = p.wise > 0.5 ? 2.2 : 3.5; if (Math.abs(off) > lim) { const x = X - Math.sign(off) * Math.min(7, 2.5 + Math.abs(off) * 0.8); if (Math.abs(T.x - x) > 1.6) { this.potAt = this.now + 1.4; this.tapAt(x, T.y, 1.0); return; } } else if (Math.abs(T.x - X) > 4) { this.potAt = this.now + 1.2; this.tapAt(X + Math.sign(T.x - X), T.y, 0.7); return; } }
    const goat = this.thing('goat'); if (goat && goat.state !== 'home' && !up.length && this.aware('goat') && this.r() < 0.9) { const q = g.things.filter(t => t.kind === 'folk' && t.state === 'follows').length; if (q < 6) { this.nextAt = this.now + 1; if (T.x < goat.x + 0.6) this.tapAt(goat.x + 4.4, goat.y > 3.8 ? 1.7 : 6, 0.9); else this.tapAt(goat.x - 1.5, goat.y, 0.6); return; } }
    const M = up.find(e => e.kind === 'makefast'); if (M && !(M.hop) && this.now > (this.slingAt || 0) && this.aware('sling')) { const L = g.things.filter(t => t.kind === 'sling' && t.n > 0 && t.t > 1).sort((a, b) => Math.abs(a.x - T.x) - Math.abs(b.x - T.x)); if (L.length && !(M.stumble > 0.8)) { const s = L[0]; if (Math.abs(M.y - T.y) < 1.8 && Math.abs(T.x - s.x) < 2) { this.slingAt = this.now + (p.wise > 0.5 ? 3 : 5); return; } this.slingAt = this.now + 2.2; this.tapAt(s.x + s.side * 2, Math.max(1.5, Math.min(6.1, M.y + this.n() * p.off)), 2.4); return; } }
    const w = g.things.find(t => t.kind === 'wheel' && t.tap); if (w && up.length && this.aware('wheel')) { const inC = up.filter(e => e.y > 2.45 && e.y < 5.45).length, by = Math.abs(T.x - w.x) < 1.8 && T.y < 2.7; if (inC >= Math.min(up.length, p.wise > 0.5 ? 3 : 1) && inC && !(g._second && up.length < 3 && w.n)) { this.tapAt(w.x, w.y + 0.6, by ? 0.9 : 1.6); return; } if (!by && T.y > 2.8 && this.r() < 0.5) { this.tapAt(w.x + (this.r() < 0.5 ? -2.4 : 2.4), 1.6, 1.2); return; } }
    const B = up.find(e => e.kind === 'ballast'); if (B && this.now > (this.leadAt || 0) && this.aware('lead') && !(B.stumble > 0) && !B.roll) { const L = g.things.filter(t => t.kind === 'gutter' && t.state === 'empty' && t.x < G.x1 - 1.2).sort((a, b) => Math.abs(a.x - 3.6 - T.x) - Math.abs(b.x - 3.6 - T.x)); const q = L.find(z => z.x - 3.6 > G.x0 + 1.2); if (q && !B.sunk && Math.abs(T.x - (q.x - 3.6)) > 0.5) { this.leadAt = this.now + (p.wise > 0.5 ? 1.8 : 3.2); this.tapAt(q.x - 3.6 + this.n() * p.off * 0.5, 3.8 + this.n() * 0.6, 1.6); return; } if (q && !B.sunk) { this.leadAt = this.now + 1; this.block(1); return; } }
    super.goal();
  }
}
function fight(q, who, seed) {
  const g = HZ.fight(Object.assign({}, q.options, { rule: RULES[q.stageId], seed })), b = new Player3(g, SIM.PLAYER[who], seed % 1000003 + 77, q, KNOW[who]), cap = 60 * 600; let n = 0, wait = 0, bad = null; const say = [];
  while (!g.result && n < cap) {
    b.step(); g.step(); for (const e of g.events) if (e.k === 'say') say.push(e.name); g.events.length = 0; n++; if (g.phase !== 'fight') wait += 1 / 60;
    if (n % 30 === 0) { for (const o of g.heroes) if (!isFinite(o.x + o.y + o.hp + o.ult) || o.x < -0.01 || o.x > g.stage.len + 0.01 || o.y < -0.01 || o.y > 7.61) bad = 'hero ' + o.id + ' ' + o.x.toFixed(1) + ' ' + o.y.toFixed(1); for (const e of g.enemies) if (!e.dead && !e.enter && e.awake && !e.gone && (!isFinite(e.x + e.y + e.hp) || g.place && (e.x < g.ground.x0 - 0.9 || e.x > g.ground.x1 + 0.9) || e.y < -0.3 || e.y > 7.9)) bad = e.kind + ' ' + e.x.toFixed(1) + ' ' + e.y.toFixed(1); }
  }
  return { won: !!(g.result && g.result.won), end: !g.result, sec: n / 60, list: g.result ? g.result.list : [0, 0, 0], hp: g.heroes.reduce((a, h) => a + (h.down ? 0 : h.hp / h.hpMax), 0) / g.heroes.length, falls: g.stat.falls, bad, say, starsSeen: g.stat.stars, turned: g.stat.turned, walk: wait, left: (g.enemies.find(e => e.boss) || { hp: 0, hpMax: 1 }), why: [g.stat.byStar, g.stat.byRed, g.stat.small, g.stat.byGuard].map(Math.round) };
}
/* what a normal player does between two stages (as in camp2.js) */
function between(S, who) {
  if (who === 'idle') return; const lazy = who === 'weak';
  if (C.isOpen(S, 'lantern')) { let n = 0; while (n++ < 5) { const r = C.callLantern(S, 1); if (!r.ok) break; C.pullSeen(S); } const b = C.bestParty(S); if (b.ok) C.setParty(S, b.party, b.lead); }
  if (C.isOpen(S, 'net')) { let n = 0; while (n++ < 10) { const r = C.pullNet(S, 1); if (!r.ok) break; C.pullSeen(S); } }
  if (C.isOpen(S, 'bag')) for (const id of S.party) if (id) { C.wearBest(S, id); const w = S.heroes[id].gear.weapon; if (w) C.levelUp(S, w, lazy ? 1 : 3); const a = S.heroes[id].gear.armour; if (a && !lazy) C.levelUp(S, a, 2); }
}
function campaign(who, seed) {
  const r = SIM.rng(seed * 97 + 13); let S = C.newGame(seed * 7919 + 11); const out = [];
  for (const id of BEFORE) { C.finish(S, id, { won: true, sec: 90, stars: [1, 1, r() < 0.5 ? 1 : 0] }); between(S, who); }
  for (const id of IDS) {
    if (JUMP && id !== JUMP) { if (id > JUMP) break; C.finish(S, id, { won: true, sec: 90, stars: [1, 1, 0] }); between(S, who); continue; }
    const o = { id, tries: 0, first: null, won: false }; while (o.tries < 8 && !o.won) {
      const q = C.fightSetup(S, id); if (!q.ok) throw new Error(id + ' ' + q.why); if (!process.argv.includes('--nohelp')) q.options.lost = o.tries; const f = fight(q, who, Math.floor(r() * 4e9) >>> 0); f.left = f.left.hp / f.left.hpMax; o.tries++; if (!o.first) o.first = f;
      const z = C.finish(S, id, { won: f.won, sec: f.sec, stars: f.list }); if (!z.ok) throw new Error('finish ' + z.why); o.won = f.won; o.last = f; o.n = q.party.filter(Boolean).length; o.lv = q.heroes.map(h => h.lv); if (f.won) between(S, who);
      if (who === 'idle' && !f.won && o.tries >= 2) { C.finish(S, id, { won: true, sec: 99, stars: [1, 0, 0] }); break; }
    } out.push(o); if (!o.won && who !== 'idle') { C.finish(S, id, { won: true, sec: 99, stars: [1, 0, 0] }); }
  }
  return out;
}
/* each stage with a party of 1, 2, 3 or 4 heroes at the level of the stage */
function sizes(who, seed) {
  const r = SIM.rng(seed * 131 + 7), S = C.newGame(seed * 7919 + 11), out = []; for (const id of BEFORE.concat(IDS)) { C.finish(S, id, { won: true, sec: 90, stars: [1, 1, 1] }); between(S, 'normal'); }
  const four = S.party.find(x => x && !['otta', 'brisa', 'teo'].includes(x)) || null, P = { 1: [null, 'brisa', null, null], 2: [null, 'brisa', 'teo', null], 3: ['otta', 'brisa', 'teo', null], 4: ['otta', 'brisa', 'teo', four] };
  for (const id of IDS) { if (JUMP && id !== JUMP) continue; for (const n of [1, 2, 3, 4]) { const lv = C.stageInfo(S, id).level; for (const h in S.heroes) S.heroes[h].lv = lv; S.party = P[n].slice(); S.lead = 'brisa'; const q = C.fightSetup(S, id), f = fight(q, who, Math.floor(r() * 4e9) >>> 0); f.left = f.left.hp / f.left.hpMax; out.push({ id: id + ' with ' + n, tries: 1, first: f, last: f, won: f.won, n, lv: q.heroes.map(h => h.lv) }); } }
  return out;
}
const runs = arg('runs', 60), players = String(arg('players', 'weak,normal,good,idle')).split(','), J = []; for (const p of players) for (let i = 0; i < (p === 'idle' ? Math.min(runs, 20) : runs); i++) J.push([p, i + 1 + arg('seed', 0) * 1000]);
const mean = (L, f) => L.reduce((a, x) => a + f(x), 0) / (L.length || 1), pc = v => Math.round(v * 100) + '%';
function report(all, sec) {
  const only = arg('stage', '');
  for (const p of players) {
    console.log('\n' + p + '\n| Stage | First try | Tries (most) | Seconds | Stars 2 / 3 | Falls | Heroes, level | Health left | White stars / turned | star red small guard | boss left when lost |\n|---|---|---|---|---|---|---|---|---|---|---|');
    const A = all.filter(x => x.who === p), ids = [...new Set(A.flatMap(x => x.out.map(o => o.id)))];
    for (const id of ids) { if (only && !id.startsWith(only)) continue; const L = A.flatMap(x => x.out.filter(o => o.id === id)), W = L.filter(o => o.won), w = W.length ? W : L, X = L.filter(o => !o.first.won); console.log(`| ${id} | ${pc(mean(L, o => o.first.won ? 1 : 0))} | ${mean(L, o => o.tries).toFixed(2)} (${Math.max(...L.map(o => o.tries))})${W.length < L.length ? ' not won ' + (L.length - W.length) : ''} | ${mean(w, o => o.last.sec).toFixed(0)} | ${pc(mean(w, o => o.last.list[1]))} / ${pc(mean(w, o => o.last.list[2]))} | ${mean(w, o => o.last.falls).toFixed(1)} | ${mean(L, o => o.n).toFixed(1)}, L${mean(L, o => mean(o.lv, v => v)).toFixed(1)} | ${pc(mean(w, o => o.last.hp))} | ${mean(w, o => o.last.starsSeen).toFixed(1)} / ${mean(w, o => o.last.turned).toFixed(1)} | ${[0, 1, 2, 3].map(i => Math.round(mean(w, o => o.last.why[i]))).join(' ')} | ${X.length ? pc(mean(X, o => o.first.left)) : '-'} |`); }
  }
  const F = all.flatMap(x => x.out.map(o => Object.assign({ who: x.who }, o))), bad = F.filter(o => o.last.bad || o.first.bad || o.last.end), m = {}; for (const b of bad) { const k = b.id + ': ' + (b.last.end ? 'no end' : (b.last.bad || b.first.bad).split(' ').slice(0, 2).join(' ')); m[k] = (m[k] || 0) + 1; }
  console.log(`\n${all.length} campaigns, ${F.length} stages in ${sec.toFixed(0)} s. Outside the ground or without an end: ${JSON.stringify(m)}`); if (process.argv.includes('--say')) for (const id of IDS) { const s = {}; let n = 0; for (const o of F.filter(o => o.id === id)) { n++; for (const k of new Set(o.last.say)) s[k] = (s[k] || 0) + 1; } if (n) console.log(id, Object.keys(s).map(k => k + ' ' + pc(s[k] / n)).join(' | ')); } if (process.argv.includes('--bad')) console.log(bad.slice(0, 12).map(b => b.who + ' ' + b.id + ' ' + (b.last.bad || b.first.bad)).join('\n'));
}
if (require.main === module) {
  if (process.send && process.env.HZ_PART) { const [a, b] = process.env.HZ_PART.split('/').map(Number), out = []; for (let i = a; i < J.length; i += b) out.push({ who: J[i][0], out: (process.argv.includes('--sizes') ? sizes : campaign)(J[i][0], J[i][1]) }); process.send(out, () => process.exit(0)); }
  else { const N = arg('procs', 1), all = []; let done = 0; const t0 = process.hrtime.bigint(); for (let i = 0; i < N; i++) { const c = cp.fork(__filename, process.argv.slice(2), { env: Object.assign({}, process.env, { HZ_PART: i + '/' + N }) }); c.on('message', m => all.push(...m)); c.on('exit', code => { if (code) console.error('process failed', code); if (++done === N) report(all, Number(process.hrtime.bigint() - t0) / 1e9); }); } }
}
module.exports = { C, HZ, RULES, STG, Player: Player3, fight, campaign, IDS };
