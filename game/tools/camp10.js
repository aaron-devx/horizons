#!/usr/bin/env node
/* Horizons: chapter 10 as a campaign (a copy of camp9.js). Starts after won chapters 1 to 9 with their rewards, plays 10-1 to 10-9 with the rules, takes the rewards, puts on gear, calls the Lantern, repeats a lost stage.
 *   node tools/camp10.js                     60 campaigns for weak, normal, good and idle, 2 processes
 *   --runs N   --procs N   --seed N   --players weak,normal,good,idle   --stage 4-4 (prints only this one)   --full (each stage again with four heroes)
 *   --jump 4-9   only this stage, the stages before it are won without a fight
 *   --nohelp     without the help after a lost fight (options.lost)
 *   --sizes  each stage with 1, 2, 3 and 4 heroes at the level of the stage
 *   --set "few.hp.1=0.4"   other numbers without a change of the engine */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const DIR = path.join(__dirname, '..');
const HZ = require(path.join(DIR, 'engine.js')), STG = require(path.join(DIR, 'stages10.js')), RULES = require(path.join(DIR, 'rules10.js')), SIM = require(path.join(DIR, 'sim.js'));
const C = require('../core.js'), DATA = require('./data_node.js').load({ HZ });
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : isNaN(+process.argv[i + 1]) ? process.argv[i + 1] : +process.argv[i + 1]; };
const READY = ['brisa', 'teo', 'otta', 'ilo', 'marit', 'eppie', 'lemuel', 'lindy', 'oatie', 'ogden', 'orso', 'quinta', 'radek', 'leander'];
const IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '10-' + n), CH1 = ['1', '2', '3', '4', '5', '6', '7', '8', '9'].flatMap(k => IDS.map(i => k + i.slice(2))), over = arg('set', '');
if (over) for (const kv of String(over).split(';')) { const [k, v] = kv.split('='); let o = HZ.B; const q = k.split('.'); while (q.length > 1) o = o[q.shift()]; o[q[0]] = JSON.parse(v); }
C.init(Object.assign({}, DATA, { ready: READY, lastStage: '10-9', stages: STG.all() }));

const JUMP = String(arg('jump', '') || '');
/* the players of sim.js with a head for the rules. know: how often the player sees the small goal of a stage */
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
/* the new ideas of chapter 7, as a finger would do them. Each one only when this player has seen it (know) */
const hy = Math.hypot, PI = Math.PI;
class Player7 extends Player {
  constructor(g, p, seed, setup, know) { super(g, p, seed, setup, know); this.did = {}; }
  thing(k, s) { return this.g.things.find(t => t.kind === k && !t.gone && (!s || t.state === s)); }
  all(k, f) { return this.g.things.filter(t => t.kind === k && !t.gone && (!f || f(t))); }
  answer(key, chance, more) { let d = this.did[key]; if (d === undefined) d = this.did[key] = this.r() < chance ? this.now + Math.max(0.15, this.p.react + this.n() * this.p.rsd) + (more || 0) : 1e9; return this.now >= d; }
  up() { return this.g.enemies.filter(e => !e.dead && e.awake); }
  walk(x, y, k, hold) { const p = this.p; this.decide(); this.touch({ type: 'go', x: x + this.n() * p.off * (k == null ? 0.35 : k), y: y + this.n() * p.off * (k == null ? 0.35 : k) }); this.focusAt = Math.max(this.focusAt, this.now + (hold || 1.2)); this.goalAt = this.now + 0.5 + p.react; }
  /* 7-1: from one dark place to the next, when the light has just gone past */
  sneak() {
    const g = this.g, T = g.team, SH = this.all('shade7').sort((a, b) => a.x - b.x), here = SH.find(p => hy(T.x - p.sx, T.y - p.sy) < 1.1), next = SH.find(p => p.sx > T.x + 1.4), W = this.all('light7').find(l => next ? Math.abs(l.cx - next.sx) < 8 : l.cx > T.x - 7 && l.cx - T.x < 8);
    if (!W || !this.aware('sneak' + W.n)) return false; this.nextAt = this.now + 0.7; if (T.moving) return true; const v = W.x - (this.lx === undefined ? W.x : this.lx); this.lx = W.x; const to = next && Math.abs(next.sx - W.cx) < 8 ? { x: next.sx, y: next.sy } : { x: W.cx + 8.2, y: 3.6 }, far = Math.abs(to.x - T.x) / 4.4, mid = (to.x + T.x) / 2;
    if (!here && Math.abs(T.x - W.cx) > 7.4) { this.walk(to.x, to.y, 0.12, 0.5); return true; } const ok = here && here.sx < W.cx - 2 ? W.x > mid + 1 && v > 0 || W.x > W.cx + 2.6 : W.x < mid - 2.4 && v < 0 || W.x < W.cx - 2.2; void far; if (ok) this.walk(to.x, to.y, 0.12, 0.5); return true;
  }
  /* what cannot wait. true = the finger is busy */
  quick() {
    const g = this.g, T = g.team, p = this.p, star = g.enemies.some(e => e.star);
    const I = this.thing('ilo7'); if (I && g.phase !== 'cut' && I.state !== 'home') { const moths = this.up().filter(e => e.kind === 'wordmoth' && !e.enter && hy(e.x - I.x, e.y - I.y) < 1.5).length, want = g.phase === 'fight' ? (I.cover ? I.lamp < 80 && this.up().some(e => e.kind === 'wordmoth') : I.lamp < 60 && moths > 0) : false; if (!!I.cover !== want && !star && I.state !== 'out' && this.now > (this.tapAt || 0) && this.aware('lamp')) { this.tapAt = this.now + 2.4 + p.react; this.decide(); this.touch({ type: 'go', x: I.x, y: I.y - 0.6 }); return false; } }
    const U = g.reds.find(q => q.a && q.a.name === 'Unfold'); if (U && this.answer('unfold' + U.id, 0.45 + 0.55 * this.know)) { const s = Math.cos(U.dir) > 0 ? 1 : -1; if ((T.x - U.x) * s > -2 && (!T.moving || this.now > (this.halfAt || 0))) { this.halfAt = this.now + 1.4; this.walk(U.x - s * 3.4, Math.min(6, Math.max(1.6, T.y)), 0.2, 1.2); } return true; }
    if (g.reds.length || star) return false;
    const L = this.all('letter7', l => l.state !== 'eaten').sort((a, b) => hy(a.x - T.x, a.y - T.y) - hy(b.x - T.x, b.y - T.y))[0]; if (L && this.aware('letter' + L.n) && L.t > 0.4 + p.react) { if (!T.moving || this.now > (this.letterAt || 0)) { this.letterAt = this.now + 1.2; this.walk(L.x, L.y, 0.15, 1); } return true; }
    return false;
  }
  step() { const g = this.g; if (!this.p.idle && !g.result && !this.act && !g.cut && this.now >= this.free) { if (this.quick()) { this.now += 1 / 60; return; } } super.step(); }
  goal() {
    const g = this.g, T = g.team, p = this.p, star = g.enemies.some(e => e.star), up = this.up(), wise = p.wise > 0.5;
    if (g.phase !== 'fight') {
      const I = this.thing('ilo7'); if (I) { if (I.cover) { this.nextAt = this.now + 1; this.decide(); this.touch({ type: 'go', x: I.x, y: I.y - 0.6 }); this.goalAt = this.now + 1.4; return; } if (T.x > I.x + 4 && this.know > 0) { this.nextAt = this.now + 0.8; return; } }
      const Q = this.thing('quiet', 'waits'); if (Q && Math.abs(Q.x - T.x) < 7 && Q.x > T.x - 3 && !up.length && this.aware('quiet')) { if (!T.moving) { this.nextAt = this.now + 1.2; this.go(Q.x, Q.y + 0.5, 0.8); } return; }
      if (this.thing('light7')) this.sneak(); return;
    }
    if (g.reds.length || star && wise) return;
    const P9 = g.enemies.find(e => e.kind === 'my_dearest' && !e.dead && e.awake); if (P9 && wise && P9.move === 'windup' === false) { void 0; }
    const J = up.find(e => e.job), CR = this.thing('crank7');
    if (CR && CR.state !== 'done' && g.phase === 'fight') { if (J && this.aware('job' + J.id)) { if (hy(J.x - T.x, J.y - T.y) < 6 && this.now > (this.jobAt || 0)) { this.jobAt = this.now + 0.9; this.decide(); this.touch({ type: 'hull', dir: Math.atan2(J.y - T.y, J.x - T.x) }); this.focusAt = this.now + 1; } return; } if (this.aware('crank' + CR.n) && up.length <= (wise ? 3 : 2)) { this.focusAt = Math.max(this.focusAt, this.now + 1.2); if (hy(CR.x - 0.9 - T.x, CR.y + 0.9 - T.y) > 1.3 && !T.moving) this.walk(CR.x - 0.9, CR.y + 0.9, 0.2, 1); return; } }
    if (J && T.focus !== J.id && this.aware('job' + J.id)) { this.decide(); this.touch({ type: 'focus', id: J.id }); this.lastFocus = this.now; this.focusAt = this.now + 2.5; this.goalAt = this.now + 1; return; }
    super.goal();
  }
}
/* the new ideas of chapter 8 */
class Player8 extends Player7 {
  hull(x, y, dir) { this.decide(); this.touch({ type: 'hull', x, y, dir: dir + this.n() * 0.12 }); this.focusAt = Math.max(this.focusAt, this.now + 1); this.goalAt = this.now + 0.4 + this.p.react; }
  quick() {
    const g = this.g, T = g.team, p = this.p, star = g.enemies.some(e => e.star);
    /* 8-2: the front uphill, not too early */
    const SU = this.thing('surge8'); if (SU && SU.state !== 'off') { const k = 'surge' + Math.round((g.t - SU.t - (SU.state === 'runs' ? 2.3 : 0)) * 2); void k; if (SU.state === 'comes' && SU.t > 1.5 || SU.state === 'runs' && SU.x > T.x + 2) { const id = 'su' + (this.suN = SU.state === 'comes' && SU.t < 1.6 ? (this.suN || 0) + (this.suS ? 0 : 1) : this.suN || 1); this.suS = 1; if (Math.abs(T.dir) > 0.5 && this.answer(id, 0.35 + 0.63 * this.know, 0) && this.now > (this.hullAt || 0)) { this.hullAt = this.now + 0.5; this.hull(undefined, undefined, 0); return true; } } } else this.suS = 0;
    /* 8-7: stand in the way of what rolls down */
    const LA = this.thing('lane8'); if (LA && (LA.state === 'warn' || LA.state === 'runs')) { if (LA.state === 'warn' && LA.t < 0.1) this.laN = (this.laN || 0) + 1; if (this.answer('la' + this.laN, 0.4 + 0.58 * this.know) && this.now > (this.laAt || 0) && (Math.abs(T.y - LA.y) > 0.7 || Math.abs(T.dir) > 0.5) && !(star && LA.state === 'warn' && LA.t < 1)) { this.laAt = this.now + 0.9; this.hull(T.x, Math.min(6.2, Math.max(1.4, LA.y)), 0); return true; } if (Math.abs(T.y - LA.y) < 0.9 && Math.abs(T.dir) < 0.6 && this.did['la' + this.laN] < 1e8) return !star; }
    const K = g.enemies.find(e => e.boss && !e.dead && e.awake);
    /* 8-6: behind the glass */
    const F = g.reds.find(q => q.a && q.a.name === 'Forty'); if (F && K && this.answer('forty' + F.id, 0.3 + 0.65 * this.know)) { const c = Math.cos(F.dir), ang = Math.atan2(T.y - K.y, T.x - K.x) - F.dir; if (Math.cos(ang) > -0.2) { if (!T.moving || this.now > (this.beAt || 0)) { this.beAt = this.now + 1.1; const s = T.y > K.y ? 1 : -1; if (Math.abs(T.x - K.x) > 0.8 && (T.x - K.x) * c > 0 && Math.abs(T.y - K.y) < 1.6) this.walk(K.x - c * 0.4, K.y + s * 2.2, 0.1, 0.6); else this.walk(K.x - c * 2.6, K.y + s * 0.6, 0.1, 0.8); } return true; } return false; }
    /* 8-3: under the silk */
    const NE = g.reds.find(q => q.a && q.a.name === 'Needles of Rain'); if (NE && this.answer('needles' + NE.id, 0.5 + 0.48 * this.know)) { if (hy(T.x - NE.x, T.y - NE.y) > 0.9 && (!T.moving || this.now > (this.neAt || 0))) { this.neAt = this.now + 1; this.walk(NE.x + (T.x > NE.x ? 0.5 : -0.5), NE.y + 0.4, 0.1, 1); } return true; }
    /* 8-9: into the doorway, through the doors, to the box */
    const AC = g.reds.find(q => q.a && q.a.name === 'Across the Road'); if (AC && K && this.answer('across' + AC.id, 0.45 + 0.52 * this.know)) { if (Math.abs(T.y - 3.8) > 0.25 && (!T.moving || this.now > (this.acAt || 0))) { this.acAt = this.now + 1; this.walk(T.x, 3.8, 0.06, 0.8); } return true; }
    if (K && K.kind === 'tollkeeper') {
      const back = K.x - K.guard * 2.6, front = (T.x - K.x) * K.guard > 0; if (K.move === 'open' && front) { if (!this.opS) { this.opS = 1; this.opN = (this.opN || 0) + 1; } if (this.answer('open' + this.opN, 0.25 + 0.65 * this.know, 0.1)) { if (this.now > (this.opAt || 0)) { this.opAt = this.now + 1.5; this.walk(back, K.y, 0.05, 1.2); } return true; } } else if (K.move !== 'open') this.opS = 0;
      if (K.move === 'price' && front) { if (!this.prS) { this.prS = 1; this.prN = (this.prN || 0) + 1; } if (this.answer('price' + this.prN, 0.25 + 0.65 * this.know, 0.1)) { if (this.now > (this.prAt || 0)) { this.prAt = this.now + 1.6; const s = T.y > 3.8 ? 1 : -1; this.walk(back, K.y + s * 1.4, 0.05, 1.2); } return true; } } else if (K.move !== 'price') this.prS = 0;
    }
    return super.quick();
  }
  goal() {
    const g = this.g, T = g.team, p = this.p, star = g.enemies.some(e => e.star), up = this.up(), wise = p.wise > 0.5;
    if (g.phase === 'fight' && !g.reds.length && !(star && wise)) {
      const PC = up.find(e => e.kind === 'parade_canopy'); if (PC && this.aware('silk') && hy(PC.x - T.x, PC.y - T.y) > 1.7 && PC.move !== 'lies' && this.now > (this.siAt || 0)) { this.siAt = this.now + (wise ? 1.4 : 2.6); this.walk(PC.x + (PC.face || 1) * 0.9, PC.y + 0.4, 0.2, 0.7); return; }
      const Q = this.all('gate8', q => q.state === 'ready' && q.n < 3).sort((a, b) => b.fill - a.fill)[0]; if (Q && !(star && wise) && Q.fill >= (wise ? 0.9 : 1) && this.aware('gate' + Q.i + Q.n) && up.length <= (wise ? 5 : 3)) { this.focusAt = Math.max(this.focusAt, this.now + 1.2); if (hy(Q.x - T.x, 2.3 - T.y) > 1.2) { if (!T.moving) this.walk(Q.x, 2.3, 0.15, 1.4); } return; }
      const TO = this.thing('toll8', 'waits'); if (TO && TO.tap && !this.p.idle && this.now > (this.payAt || 0)) { this.payAt = this.now + 4; const low = g.heroes.filter(h => !h.down && h.hp < h.hpMax * 0.35).length + g.heroes.filter(h => h.down).length; if (g.sp >= TO.price && this.r() < (wise ? (low > 1 ? 0.35 : 0) : low ? 0.6 : 0.15)) { this.decide(); this.touch({ type: 'go', x: TO.x, y: TO.y }); return; } }
    }
    super.goal();
  }
}
/* the new ideas of chapter 9 */
class Player9 extends Player8 {
  quick() {
    const g = this.g, T = g.team, p = this.p, star = g.enemies.some(e => e.star);
    /* 9-7: the front of the team to the ink */
    const IK = this.thing('ink9', 'flies'), DE = this.thing('desk9'); if (IK && DE && this.answer('ink' + Math.round((g.t - IK.t) * 4), 0.35 + 0.6 * this.know) && this.now > (this.inkAt || 0) && !(Math.hypot(T.x - DE.x, T.y - 2.6) < 2.6 && Math.cos(T.dir) * IK.side > 0.35)) { this.inkAt = this.now + 0.7; this.hull(DE.x + IK.side * 0.8, 2.8, IK.side > 0 ? 0 : PI); return true; }
    /* 9-8: her pages */
    if (!g.reds.length && !star) { const L = this.all('page9', q => q.state === 'lies').filter(q => (q.seven || (this.did['pw' + q.n] === undefined ? (this.did['pw' + q.n] = this.r() < 0.06 + 0.2 * (1 - this.know) ? 1 : 0) : this.did['pw' + q.n])) && this.aware('page' + q.n)).sort((a, b) => hy(a.x - T.x, a.y - T.y) - hy(b.x - T.x, b.y - T.y))[0]; if (L && L.t > 0.5 + p.react) { if (!T.moving || this.now > (this.pageAt || 0)) { this.pageAt = this.now + 1.5; this.decide(); this.touch({ type: 'go', x: L.x + this.n() * 0.2, y: L.y + this.n() * 0.2 }); this.focusAt = Math.max(this.focusAt, this.now + 1.2); } return true; } }
    /* 9-1: walk on the side where the drawers sleep */
    if (g.phase !== 'fight') { const W = this.all('drawer9', q => q.state !== 'awake' && q.x > T.x - 1 && q.x < T.x + 7).sort((a, b) => a.x - b.x)[0]; if (W && this.aware('draw' + W.n)) { const y = W.side === 'front' ? 1.7 : 5.9; if (Math.abs(T.y - y) > 0.8 || !T.moving) { if (this.now > (this.drAt || 0)) { this.drAt = this.now + 0.8; this.walk(W.x + 3.4, y, 0.1, 0.6); this.nextAt = this.now + 1; } return true; } this.nextAt = this.now + 0.6; } }
    /* 9-6: out of the middle, or up on the books */
    const PU = g.reds.find(q => q.a && q.a.name === 'Push'); if (PU && this.answer('push' + PU.id, 0.35 + 0.6 * this.know)) { const b = this.all('fallen9', q => q.state === 'lies' && q.left > 2.6).sort((x, y) => hy(x.x - T.x, x.y - T.y) - hy(y.x - T.x, y.y - T.y))[0], to = b && hy(b.x - T.x, b.y - T.y) < 4 ? b : { x: T.x, y: T.y > 3.7 ? 6.9 : 0.9 }; if (hy(to.x - T.x, to.y - T.y) > 0.6 && (!T.moving || this.now > (this.puAt || 0))) { this.puAt = this.now + 1; this.walk(to.x, to.y, 0.1, 1); } return true; }
    return super.quick();
  }
  pick(a, b, c) { const E = this.thing('ear9', 'listens'); if (E && E.n > 62 && this.aware('ear' + Math.floor(this.now / 6))) return null; return super.pick(a, b, c); }
}
/* the new ideas of chapter 10 */
const crosses = (q, ax, ay, bx, by) => { const s = (x, y) => (q.x1 - q.x0) * (y - q.y0) - (q.y1 - q.y0) * (x - q.x0); return s(ax, ay) * s(bx, by) < 0; };
class Player10 extends Player9 {
  /* a free way between the heaps of names: over at most two of the points of the paths */
  lane(x, y) {
    const T = this.g.team, P = this.all('names10'), bad = (ax, ay, bx, by) => P.some(p => { for (let i = 0; i <= 12; i++) { const k = i / 12, u = ax + (bx - ax) * k, v = ay + (by - ay) * k; if (hy((u - p.x) / p.rx, (v - p.y) / p.ry) < 1.02) return true; } return false; }); if (!bad(T.x, T.y, x, y)) return [x, y];
    const C = this.g.stage.groups[0].x, N = [[-6.4, 1.9], [-6.4, 4.1], [-5.8, 6.2], [-11.6, 4], [-1.4, 2.9], [-1.3, 5.2], [-2.0, 6.4], [1.0, 3.9], [3.4, 1.9], [2.6, 3.0], [2.6, 5.2], [3.6, 6.2], [7.4, 2.4], [7.6, 4], [7.4, 5.6], [12.2, 4], [-12, 6.6], [-12, 1.4], [12.4, 6.8], [12.4, 1.2]].map(p => [C + p[0], p[1]]); let best = null, bl = 1e9;
    const len = (a, b, c, d) => hy(a - c, b - d); for (const a of N) { if (bad(T.x, T.y, a[0], a[1])) continue; if (!bad(a[0], a[1], x, y)) { const l = len(T.x, T.y, a[0], a[1]) + len(a[0], a[1], x, y); if (l < bl) { bl = l; best = a; } } else for (const b of N) if (!bad(a[0], a[1], b[0], b[1]) && !bad(b[0], b[1], x, y)) { const l = len(T.x, T.y, a[0], a[1]) + len(a[0], a[1], b[0], b[1]) + len(b[0], b[1], x, y) + 1; if (l < bl) { bl = l; best = a; } } } return best || [x, y];
  }
  touch(o) {
    if (o.type === 'go' && o.x !== undefined) { const T = this.g.team, W = this.all('line10', q => q.state === 'wet'); if (W.length && !this.g.reds.length && W.some(q => crosses(q, T.x, T.y, o.x, o.y)) && this.aware('wet' + W[0].n)) return; if (this.thing('names10') && this.g.phase === 'fight' && !this.g.reds.length && this.aware('path' + Math.floor(this.now / 5))) { const p = this.lane(o.x, o.y); o = Object.assign({}, o, { x: p[0], y: p[1] }); } }
    return super.touch(o);
  }
  quick() {
    const g = this.g, T = g.team, p = this.p, star = g.enemies.some(e => e.star), wise = p.wise > 0.5;
    /* 10-1: behind her, and still when she listens */
    const PE = this.thing('perpetua10'); if (PE && g.phase !== 'fight' && PE.state !== 'gone' && PE.state !== 'away') {
      this.nextAt = this.now + 0.6; if (PE.state === 'listens' || PE.state === 'walks' && PE.n >= 9 && wise) { if (!this.liS) { this.liS = 1; this.liN = (this.liN || 0) + 1; } if (T.moving && this.answer('lis' + this.liN, 0.45 + 0.54 * this.know, -0.1)) { this.decide(); g.order({ type: 'go', x: T.x, y: T.y }); } return true; } this.liS = 0;
      const gap = PE.x - T.x, want = PE.state === 'plate' || PE.state === 'leaves' ? 6 : 5; if (gap > want + 1.4 && (!T.moving || this.now > (this.peAt || 0))) { this.peAt = this.now + 1.1; this.walk(Math.min(PE.x - want, T.x + 5.5), 4, 0.1, 0.4); } return true; }
    /* 10-7: the darker row */
    const TI = this.all('tiles10'); if (TI.length && g.phase !== 'fight') { const n = TI.filter(q => q.good && q.x1 > T.x + 0.2).sort((a, b) => a.x0 - b.x0)[0]; if (n && n.x0 - T.x < 4) { this.nextAt = this.now + 0.7; if (T.moving && this.now < (this.tiAt || 0)) return true; const sees = this.aware('tile' + n.n), y = (n.y0 + n.y1) / 2, w = sees ? y : [1.4, 3.9, 6.3][Math.floor(this.r() * 3)]; if (T.x < n.x0 && (Math.abs(T.y - w) > 0.5 || T.x < n.x0 - 1.6)) this.walk(n.x0 - 0.8, w, 0.08, 0.3); else this.walk(n.x1 + 1, T.x < n.x0 ? w : T.y, 0.08, 0.3); this.tiAt = this.now + 1.6; return true; } }
    /* 10-9: the white square, and the hero at the desk */
    const WH = this.thing('white10', 'shows'); if (WH && this.answer('white' + Math.round((g.t - WH.t) * 3), 0.55 + 0.44 * this.know)) { if (hy(T.x - WH.x, T.y - WH.y) > 0.7 && (!T.moving || this.now > (this.whAt || 0))) { this.whAt = this.now + 1; this.decide(); super.touch({ type: 'go', x: WH.x + this.n() * 0.2, y: WH.y + this.n() * 0.2 }); } return true; }
    /* 10-5: the front of the team to the jet */
    const ST = this.thing('stream10', 'aims'); if (ST && !g.reds.length && this.answer('jet' + Math.round((g.t - ST.t) * 4), 0.35 + 0.6 * this.know) && this.now > (this.jtAt || 0) && !(hy(T.x - ST.x1, T.y - ST.y1 - 0.5) < 2.1 && Math.cos(T.dir) * (ST.x0 - ST.x1) > 0)) { this.jtAt = this.now + 0.8; this.hull(ST.x1 + (ST.x0 > ST.x1 ? 0.8 : -0.8), Math.min(7, ST.y1 + 0.4), ST.x0 > ST.x1 ? 0 : PI); return true; }
    if (g.reds.length || star) return super.quick();
    /* 10-2: the names that he calls */
    const L = this.all('strip10', q => q.state === 'hovers').filter(q => this.aware('strip' + q.n)).sort((a, b) => hy(a.x - T.x, a.y - T.y) - hy(b.x - T.x, b.y - T.y))[0]; if (L && L.t > 0.3 + p.react) { if (!T.moving || this.now > (this.stAt || 0)) { this.stAt = this.now + 1.3; this.decide(); this.touch({ type: 'go', x: L.x, y: L.y }); this.focusAt = Math.max(this.focusAt, this.now + 1.2); } return true; }
    /* 10-3: a tap on the one who has the name */
    const NA = this.thing('name10', 'on'), K = g.enemies.find(e => e.boss && !e.dead && e.awake); if (NA && K && T.focus !== K.id) { if (!this.naS) { this.naS = 1; this.naN = (this.naN || 0) + 1; } if (this.answer('name' + this.naN, 0.5 + 0.48 * this.know, 0.4) && this.now > (this.naAt || 0)) { this.naAt = this.now + 1; this.decide(); super.touch({ type: 'focus', id: K.id }); this.focusAt = this.now + 2; } return false; } if (!NA) this.naS = 0;
    const HO = this.thing('hook10', 'holds'); if (HO && hy(T.x - HO.x, T.y - HO.y) > 2 && this.aware('hook' + Math.round((g.t - HO.t) * 2)) && (!T.moving || this.now > (this.hoAt || 0))) { this.hoAt = this.now + 1.2; this.walk(HO.x - 1.2, 3, 0.1, 0.8); return true; }
    return super.quick();
  }
  goal() {
    const g = this.g, T = g.team, p = this.p, star = g.enemies.some(e => e.star), wise = p.wise > 0.5;
    if (g.phase === 'fight' && !g.reds.length && !(star && wise)) {
      const B = this.all('box10', q => q.state !== 'fallen' && q.want > (wise ? 0.3 : 0.6)).sort((a, b) => b.want - a.want)[0]; if (B && this.aware('box' + B.n + Math.floor(this.now / 8))) { this.focusAt = Math.max(this.focusAt, this.now + 1); if (hy(T.x - B.x, T.y - Math.min(7, B.y + 0.9)) > 1.2 && !T.moving || !B.p && this.now > (this.boAt || 0)) { this.boAt = this.now + 2.2; this.decide(); super.touch({ type: 'go', x: B.x, y: B.y }); } this.goalAt = this.now + 0.4; return; }
      const K = g.enemies.find(e => e.kind === 'great_seal' && !e.dead && e.awake), W = K && this.all('wax10', q => q.left > 3)[0]; if (W && this.aware('wax' + Math.round((g.t - W.t) * 2)) && this.now > (this.waAt || 0)) { const s = W.x > K.x ? 1 : -1, x = Math.min(g.ground.x1 - 1.4, Math.max(g.ground.x0 + 1.4, W.x + s * 3)); if (hy(T.x - x, T.y - W.y) > 1.1) { this.waAt = this.now + (wise ? 1.3 : 3); this.walk(x, W.y, 0.2, 0.8); return; } }
      const PI9 = this.all('pipe10', q => q.state === 'whole' || q.state === 'cracks'); if (PI9.length && this.now > (this.piAt || 0)) { const up = this.up().filter(e => !e.enter), c = q => up.filter(e => Math.abs(e.x - q.x) < 1.9).length, b = PI9.map(q => [c(q), q]).sort((a, z) => z[0] - a[0] || Math.abs(a[1].x - T.x) - Math.abs(z[1].x - T.x))[0]; if (b[0] >= (wise ? 2 : 1) && this.aware('pipe' + b[1].n + Math.floor(this.now / 10)) || up.length <= 1 && this.aware('pipe')) { this.piAt = this.now + 2.6; this.decide(); super.touch({ type: 'go', x: b[1].x, y: 0.8 }); this.focusAt = Math.max(this.focusAt, this.now + 2.2); this.goalAt = this.now + 2; return; } }
      const SP = this.thing('spray10', 'runs'); if (SP && Math.abs(T.x - SP.x) < 1.6 && this.answer('spray' + Math.round((g.t - SP.t) * 3), 0.7 + 0.28 * this.know, -0.2) && (!T.moving || this.now > (this.spAt || 0))) { this.spAt = this.now + 1; this.walk(SP.x + (T.x >= SP.x ? 3 : -3), Math.max(2.2, T.y), 0.1, 0.8); return; }
    }
    super.goal();
  }
}
function fight(q, who, seed) {
  const g = HZ.fight(Object.assign({}, q.options, { rule: RULES[q.stageId], seed })), b = new Player10(g, SIM.PLAYER[who], seed % 1000003 + 77, q, KNOW[who]), cap = 60 * 600; let n = 0, wait = 0, bad = null; const say = [];
  while (!g.result && n < cap) {
    b.step(); g.step(); for (const e of g.events) if (e.k === 'say') say.push(e.name); g.events.length = 0; n++; if (g.phase !== 'fight') wait += 1 / 60;
    if (n % 30 === 0) { for (const o of g.heroes) if (!o.inside && !isFinite(o.x + o.y + o.hp + o.ult) || o.x < -0.01 || o.x > g.stage.len + 0.01 || o.y < -0.01 || o.y > 7.61) bad = 'hero ' + o.id + ' ' + o.x.toFixed(1) + ' ' + o.y.toFixed(1); for (const e of g.enemies) if (!e.dead && !e.enter && e.awake && !e.gone && (!isFinite(e.x + e.y + e.hp) || g.place && (e.x < g.ground.x0 - 0.5 || e.x > g.ground.x1 + 0.5) || e.y < -0.3 || e.y > 7.9)) bad = e.kind + ' ' + e.x.toFixed(1) + ' ' + e.y.toFixed(1); }
  }
  return { won: !!(g.result && g.result.won), end: !g.result, sec: n / 60, list: g.result ? g.result.list : [0, 0, 0], hp: g.heroes.reduce((a, h) => a + (h.down ? 0 : h.hp / h.hpMax), 0) / g.heroes.length, falls: g.stat.falls, bad, say, starsSeen: g.stat.stars, turned: g.stat.turned, walk: wait };
}
/* what a normal player does between two stages */
function between(S, who) {
  if (who === 'idle') return; const lazy = who === 'weak';
  if (C.isOpen(S, 'lantern')) { let n = 0; while (n++ < 5) { const r = C.callLantern(S, 1); if (!r.ok) break; C.pullSeen(S); } const b = C.bestParty(S); if (b.ok) C.setParty(S, b.party, b.lead); }
  if (C.isOpen(S, 'net')) { let n = 0; while (n++ < 10) { const r = C.pullNet(S, 1); if (!r.ok) break; C.pullSeen(S); } }
  if (C.isOpen(S, 'bag')) for (const id of S.party) if (id) { C.wearBest(S, id); const w = S.heroes[id].gear.weapon; if (w) C.levelUp(S, w, lazy ? 1 : 3); const a = S.heroes[id].gear.armour; if (a && !lazy) C.levelUp(S, a, 2); }
}
function campaign(who, seed) {
  const r = SIM.rng(seed * 97 + 13); let S = C.newGame(seed * 7919 + 11); const out = [];
  for (const id of CH1) { C.finish(S, id, { won: true, sec: 90, stars: [1, 1, r() < 0.5 ? 1 : 0] }); between(S, who); }
  for (const id of IDS) {
    if (JUMP && id !== JUMP) { if (id > JUMP) break; C.finish(S, id, { won: true, sec: 90, stars: [1, 1, 0] }); between(S, who); continue; }
    const o = { id, tries: 0, first: null, won: false }; while (o.tries < 8 && !o.won) {
      const q = C.fightSetup(S, id); if (!q.ok) throw new Error(id + ' ' + q.why); if (!process.argv.includes('--nohelp')) q.options.lost = o.tries; const f = fight(q, who, Math.floor(r() * 4e9) >>> 0); o.tries++; if (!o.first) o.first = f;
      const z = C.finish(S, id, { won: f.won, sec: f.sec, stars: f.list }); if (!z.ok) throw new Error('finish ' + z.why); o.won = f.won; o.last = f; o.n = q.party.filter(Boolean).length; o.lv = q.heroes.map(h => h.lv); if (f.won) between(S, who);
      if (who === 'idle' && !f.won && o.tries >= 2) { C.finish(S, id, { won: true, sec: 99, stars: [1, 0, 0] }); break; }                      // so that every stage is tried
    } out.push(o); if (!o.won && who !== 'idle') break;
  }
  if (arg('full', 0) || process.argv.includes('--full')) { S.party = ['otta', 'brisa', 'teo', S.party.find(x => x && !['otta', 'brisa', 'teo'].includes(x)) || null]; for (const id of IDS) if (S.stages[id] && who !== 'idle') { const q = C.fightSetup(S, id); if (!q.ok) continue; const f = fight(q, who, Math.floor(r() * 4e9) >>> 0); out.push({ id: id + ' again', tries: 1, first: f, last: f, won: f.won, n: q.party.filter(Boolean).length, lv: q.heroes.map(h => h.lv) }); } }
  return out;
}
/* each stage again with a party of 1, 2, 3 or 4 heroes at the level of the stage: health and attack of the enemies must fit every size (few in engine.js) */
function sizes(who, seed) {
  const r = SIM.rng(seed * 131 + 7), S = C.newGame(seed * 7919 + 11), out = []; for (const id of CH1.concat(IDS)) { C.finish(S, id, { won: true, sec: 90, stars: [1, 1, 1] }); between(S, 'normal'); }
  const four = S.party.find(x => x && !['otta', 'brisa', 'teo'].includes(x)) || null, P = { 1: [null, 'brisa', null, null], 2: [null, 'brisa', 'teo', null], 3: ['otta', 'brisa', 'teo', null], 4: ['otta', 'brisa', 'teo', four] };
  for (const id of IDS) for (const n of [1, 2, 3, 4]) { const lv = C.stageInfo(S, id).level; for (const h in S.heroes) S.heroes[h].lv = lv; S.party = P[n].slice(); S.lead = 'brisa'; const q = C.fightSetup(S, id), f = fight(q, who, Math.floor(r() * 4e9) >>> 0); out.push({ id: id + ' with ' + n, tries: 1, first: f, last: f, won: f.won, n, lv: q.heroes.map(h => h.lv) }); }
  return out;
}
const runs = arg('runs', 60), players = String(arg('players', 'weak,normal,good,idle')).split(','), J = []; for (const p of players) for (let i = 0; i < (p === 'idle' ? Math.min(runs, 20) : runs); i++) J.push([p, i + 1 + arg('seed', 0) * 1000]);
const mean = (L, f) => L.reduce((a, x) => a + f(x), 0) / (L.length || 1), pc = v => Math.round(v * 100) + '%';
function report(all, sec) {
  const only = arg('stage', '');
  for (const p of players) {
    console.log('\n' + p + '\n| Stage | First try | Tries until won (most) | Seconds | Stars 2 / 3 | Falls | Heroes, level | Health left | White stars / turned |\n|---|---|---|---|---|---|---|---|---|');
    const A = all.filter(x => x.who === p), ids = [...new Set(A.flatMap(x => x.out.map(o => o.id)))];
    for (const id of ids) { if (only && !id.startsWith(only)) continue; const L = A.flatMap(x => x.out.filter(o => o.id === id)), W = L.filter(o => o.won), w = W.length ? W : L; console.log(`| ${id} | ${pc(mean(L, o => o.first.won ? 1 : 0))} | ${mean(L, o => o.tries).toFixed(2)} (${Math.max(...L.map(o => o.tries))})${W.length < L.length ? ' not won ' + (L.length - W.length) : ''} | ${mean(w, o => o.last.sec).toFixed(0)} | ${pc(mean(w, o => o.last.list[1]))} / ${pc(mean(w, o => o.last.list[2]))} | ${mean(w, o => o.last.falls).toFixed(1)} | ${mean(L, o => o.n).toFixed(1)}, L${mean(L, o => mean(o.lv, v => v)).toFixed(1)} | ${pc(mean(w, o => o.last.hp))} | ${mean(w, o => o.last.starsSeen).toFixed(1)} / ${mean(w, o => o.last.turned).toFixed(1)} |`); }
  }
  const F = all.flatMap(x => x.out.map(o => Object.assign({ who: x.who }, o))), bad = F.filter(o => o.last.bad || o.first.bad || o.last.end), m = {}; for (const b of bad) { const k = b.id + ': ' + (b.last.end ? 'no end' : (b.last.bad || b.first.bad).split(' ').slice(0, 2).join(' ')); m[k] = (m[k] || 0) + 1; }
  console.log(`\n${all.length} campaigns, ${F.length} stages in ${sec.toFixed(0)} s. Outside the ground or without an end: ${JSON.stringify(m)}`); if (process.argv.includes('--say')) for (const id of IDS) { const s = new Set(F.filter(o => o.id === id).flatMap(o => o.last.say)); if (s.size) console.log(id, [...s].join(' | ')); } if (process.argv.includes('--bad')) console.log(bad.slice(0, 12).map(b => b.who + ' ' + b.id + ' ' + (b.last.bad || b.first.bad)).join('\n'));
}
if (require.main === module) {
  if (process.send && process.env.HZ_PART) { const [a, b] = process.env.HZ_PART.split('/').map(Number), out = []; for (let i = a; i < J.length; i += b) out.push({ who: J[i][0], out: (process.argv.includes('--sizes') ? sizes : campaign)(J[i][0], J[i][1]) }); process.send(out, () => process.exit(0)); }
  else { const N = arg('procs', 2), all = []; let done = 0; const t0 = process.hrtime.bigint(); for (let i = 0; i < N; i++) { const c = cp.fork(__filename, process.argv.slice(2), { env: Object.assign({}, process.env, { HZ_PART: i + '/' + N }) }); c.on('message', m => all.push(...m)); c.on('exit', code => { if (code) console.error('process failed', code); if (++done === N) report(all, Number(process.hrtime.bigint() - t0) / 1e9); }); } }
}
module.exports = { C, HZ, RULES, STG, Player: Player10, fight, campaign, IDS };
