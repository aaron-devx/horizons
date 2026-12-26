#!/usr/bin/env node
/* Horizons: chapter 4 as a campaign (a copy of camp2.js). Starts after won chapters 1 to 3 with their rewards, plays 4-1 to 4-9 with the rules, takes the rewards, puts on gear, calls the Lantern, repeats a lost stage.
 *   node tools/camp4.js                     60 campaigns for weak, normal, good and idle, 2 processes
 *   --runs N   --procs N   --seed N   --players weak,normal,good,idle   --stage 4-4 (prints only this one)   --full (each stage again with four heroes)
 *   --jump 4-9   only this stage, the stages before it are won without a fight
 *   --nohelp     without the help after a lost fight (options.lost)
 *   --sizes  each stage with 1, 2, 3 and 4 heroes at the level of the stage
 *   --set "few.hp.1=0.4"   other numbers without a change of the engine */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const DIR = path.join(__dirname, '..');
const HZ = require(path.join(DIR, 'engine.js')), STG = require(path.join(DIR, 'stages4.js')), RULES = require(path.join(DIR, 'rules4.js')), SIM = require(path.join(DIR, 'sim.js'));
const C = require('../core.js'), DATA = require('./data_node.js').load({ HZ });
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : isNaN(+process.argv[i + 1]) ? process.argv[i + 1] : +process.argv[i + 1]; };
const READY = ['brisa', 'teo', 'otta', 'ilo', 'marit', 'eppie', 'lemuel', 'lindy', 'oatie', 'ogden', 'orso', 'quinta', 'radek', 'leander'];
const IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '4-' + n), CH1 = ['1', '2', '3'].flatMap(k => IDS.map(i => k + i.slice(1))), over = arg('set', '');
if (over) for (const kv of String(over).split(';')) { const [k, v] = kv.split('='); let o = HZ.B; const q = k.split('.'); while (q.length > 1) o = o[q.shift()]; o[q[0]] = JSON.parse(v); }
C.init(Object.assign({}, DATA, { ready: READY, lastStage: '4-9', stages: STG.all() }));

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
/* the new ideas of chapter 4, as a finger would do them. Each one only when this player has seen it (know) */
const hy = Math.hypot, PI = Math.PI;
class Player4 extends Player {
  constructor(g, p, seed, setup, know) { super(g, p, seed, setup, know); this.did = {}; this.plan = []; }
  thing(k, s) { return this.g.things.find(t => t.kind === k && !t.gone && (!s || t.state === s)); }
  answer(key, chance, more) { let d = this.did[key]; if (d === undefined) d = this.did[key] = this.r() < chance ? this.now + Math.max(0.15, this.p.react + this.n() * this.p.rsd) + (more || 0) : 1e9; return this.now >= d; }
  up() { return this.g.enemies.filter(e => !e.dead && e.awake); }
  /* what cannot wait. true = the finger is busy */
  quick() {
    const g = this.g, T = g.team, p = this.p, Q = this.thing('drill');
    if (Q && Q.state === 'asks') {      // the lesson of the General
      const k = 'd' + Q.i + ':' + Math.round(g.t - Q.t); if (Q.what === 'halt') { if (this.answer(k, 0.35 + 0.65 * this.know * p.star)) return true; return false; }
      if (!this.answer(k, p.star * (0.5 + this.know * 0.5), Q.what === 'front' ? p.hold + p.drag : 0)) return this.did[k] < 1e8; if (this.did[k + 'x']) return true; this.did[k + 'x'] = 1; this.decide();
      if (Q.what === 'front') this.touch({ type: 'hull', x: T.x, y: T.y, dir: Q.dir + this.n() * p.err * PI / 180 }); else this.touch({ type: 'go', x: Q.x + this.n() * p.off * 0.5, y: Q.y + this.n() * p.off * 0.5 }); this.focusAt = this.now + 1; return true;
    }
    if (Q && (Q.state === 'bows' || Q.state === 'done')) return this.know > 0.6;
    return false;
  }
  hide() {      // 4-2: into the grass, wait until they stand together, then jump
    const g = this.g, T = g.team, S = g.things.filter(t => t.kind === 'tallgrass'); if (!S.length || g.phase !== 'fight') return false; const L = this.up().filter(e => !e.enter), H = S.find(t => t.state === 'hides');
    if (H) { if (H.t < (this.p.wise > 0.5 ? 3.4 : 2) + this.p.react) return true; const e = L.slice().sort((a, b) => L.filter(q => hy(q.x - b.x, q.y - b.y) < 3).length - L.filter(q => hy(q.x - a.x, q.y - a.y) < 3).length)[0]; if (e) { this.decide(); this.touch({ type: 'focus', id: e.id }); this.lastFocus = this.now; this.hideAt = this.now + 6; this.focusAt = this.now + 2; } return true; }
    if (L.length < 3 || g._awake === false || this.now < (this.hideAt || 0) || !this.aware('grass' + g.wave) || g.enemies.some(e => e.star) && this.p.wise > 0.5 || g.reds.length) return false;
    const b = S.filter(t => t.tap).sort((a, c) => hy(a.x - T.x, a.y - T.y) - hy(c.x - T.x, c.y - T.y))[0]; if (!b || hy(b.x - T.x, b.y - T.y) > 9) return false;
    if (hy(b.x - T.x, b.y - T.y) < 1) { this.focusAt = Math.max(this.focusAt, this.now + 0.9); return true; } if (!T.moving || this.bed !== b) { this.bed = b; this.go(b.x, b.y, 0.4); this.focusAt = this.now + 3; } return true;
  }
  song() {      // 4-4: the tune
    const g = this.g, T = g.team, Q = this.thing('tune'); if (!Q || Q.state === 'off' || Q.state === 'done' || g.phase === 'fight') return false; if (Q.state !== 'plays') { if (Q.state === 'hums') this.tuneAt = this.now + this.p.react + 0.3; return Q.state === 'hums'; }
    if (this.now < (this.tuneAt || 0) || g._way.length) return true; const C = g.things.filter(t => t.kind === 'cord' && t.set === Q.set); let n = Q.show[Q.i], k = 'c' + Q.set + ':' + Q.i; if (this.did[k] === undefined) this.did[k] = this.r(); const sure = this.know - 0.04 * Q.i;
    if (Q.seq.length === 4 && Q.i === 3) { if (this.did[k] < this.know * 0.75 || this.did.last) n = Q.seq[0]; this.did.last = 1; } else if (this.did[k] > sure) { n = (n + 1) % 3; this.did[k] = 0; } const c = C.find(q => q.n === n); this.decide(); this.touch({ type: 'go', x: c.x + this.n() * this.p.off * 0.3, y: c.y + 0.1 }); this.tuneAt = this.now + 0.5 + this.p.react; return true;
  }
  lasso() {      // 4-7: take the end, walk round them
    const g = this.g, T = g.team, p = this.p, E = this.thing('ropeend'); if (!E || E.boss || g.phase !== 'fight') return false; const L = this.up().filter(e => !e.enter && !(e.tied > 0)); if (g.reds.length || L.length < 2 || !this.aware('loop' + g.wave)) { this.plan = []; return false; }
    if (E.state === 'waits') { this.plan = []; if (g.enemies.some(e => e.star) && p.wise > 0.5 || hy(E.x - T.x, E.y - T.y) > 8) return false; if (!T.moving || this.endAt !== E) { this.endAt = E; this.go(E.x, E.y, 0.3); this.focusAt = this.now + 1.5; } return true; }
    if (!this.plan.length) { if (this.now < (this.loopAt || 0)) return false; let cx = 0, cy = 0; for (const e of L) { cx += e.x; cy += e.y; } cx /= L.length; cy = Math.max(3, Math.min(4.6, cy / L.length)); const a0 = Math.atan2(T.y - cy, T.x - cx), s = this.r() < 0.5 ? 1 : -1; for (let i = 0; i < 6; i++) { const a = a0 + s * i * PI / 2.5, G = g.ground; this.plan.push([Math.max(G.x0 + 1.6, Math.min(G.x1 - 1.6, cx + Math.cos(a) * 2.9)), Math.max(1.5, Math.min(6.1, cy + Math.sin(a) * 2.4))]); } this.loopAt = this.now + (p.wise > 0.5 ? 6 : 9); }
    if (g._way.length) return true; const q = this.plan.shift(); this.decide(); this.touch({ type: 'go', x: q[0] + this.n() * p.off * 0.5, y: q[1] + this.n() * p.off * 0.4 }); this.focusAt = this.now + 0.8; return true;
  }
  step() { const g = this.g; if (!this.p.idle && !g.result && !this.act && !g.cut && this.now >= this.free) { if (this.quick() || this.hide() || this.song() || this.lasso()) { this.now += 1 / 60; return; } } super.step(); }
  goal() {
    const g = this.g, T = g.team, p = this.p, star = g.enemies.some(e => e.star), G = g.ground, up = this.up();
    if (g.phase !== 'fight') { const Q = this.thing('quiet', 'waits'); if (Q && Math.abs(Q.x - T.x) < 7 && Q.x > T.x - 3 && !up.length && this.aware('quiet')) { if (!T.moving) { this.nextAt = this.now + 1.2; this.go(Q.x, Q.y + 0.5, 0.8); } } return; }
    const K = up.find(e => e.kind === 'great_snarl');
    if (K) {      // the two ends
      const E = g.things.filter(t => t.kind === 'ropeend' && !t.gone), H = E.find(t => t.state === 'held'), t = H ? E.find(q => q !== H) : E.filter(q => q.tap).sort((a, b) => hy(a.x - T.x, a.y - T.y) - hy(b.x - T.x, b.y - T.y))[0];
      if (t && t.tap && !g.reds.length && !(star && p.wise > 0.4) && !(K.stumble > 0) && this.aware('ends')) { this.focusAt = Math.max(this.focusAt, this.now + 1); if (T.moving && this.now < (this.endAt || 0)) return; this.endAt = this.now + 1.2; let x = t.x, y = t.y; const q = g.things.find(z => z.kind === 'tripline' && z.state === 'tight' && (z.x - T.x) * (z.x - x) < 0 && Math.abs(z.x - T.x) < 9); if (q && this.aware('gap')) { const s = x > T.x ? 1 : -1, gy = q.top ? 1.5 : 6.2; if (Math.abs(T.y - gy) > 0.7) { x = q.x - s * 1.4; y = gy; } else { x = q.x + s * 1.4; y = gy; } this.endAt = this.now + 0.4; } this.go(x, y, 0.25); return; }
    }
    if (g.reds.length || star && p.wise > 0.5) return;
    const W = up.find(e => e.kind === 'fifth_wheel');
    if (W && !(W.stumble > 0) && this.now > (this.wallAt || 0) && this.aware('walls')) {      // stand so that a dark plate is behind the team
      const D = g.things.filter(t => t.kind === 'plate' && t.state !== 'lit'); if (D.length) { let b = null, bv = 1e9; for (const d of D) { const x = d.side === 'left' ? W.x - 3 : d.side === 'right' ? W.x + 3 : T.x > W.x ? W.x + 1 : W.x - 1, y = d.side === 'back' ? 1.6 : d.side === 'front' ? 6 : W.y, ok = (d.side === 'back' ? W.y > 3 : d.side === 'front' ? W.y < 4.7 : true) && x > G.x0 + 1.6 && x < G.x1 - 1.6, v = hy(x - T.x, y - T.y) + (ok ? 0 : 20); if (v < bv) { bv = v; b = [x, y]; } } if (b && bv < 15) { this.wallAt = this.now + 3; this.focusAt = this.now + 1.2; if (bv > 0.8) { this.go(b[0], b[1], 1); return; } } } }
    const PH = up.find(e => e.job === 9); if (PH && p.wise > 0.5 && this.aware('phone' + PH.id)) { this.focusAt = Math.max(this.focusAt, this.now + 1); if (T.focus !== PH.id) { this.decide(); this.touch({ type: 'focus', id: PH.id }); this.goalAt = this.now + 0.8 + p.react; } return; }      // the phone comes before the lamps
    const L = g.things.filter(t => t.kind === 'lamp4' && t.state === 'out').sort((a, b) => hy(a.x - T.x, a.y - T.y) - hy(b.x - T.x, b.y - T.y))[0]; if (L && this.aware('lamp' + Math.floor(this.now / 12))) { this.focusAt = Math.max(this.focusAt, this.now + 1.2); if (!T.moving) this.go(L.x, L.y, 0.6); return; }
    const J = up.find(e => e.job === 9) || (p.wise > 0.5 ? up.find(e => e.job) : null); if (J && T.focus !== J.id && this.aware('job' + J.id)) { this.decide(); this.touch({ type: 'focus', id: J.id }); this.goalAt = this.now + 1.2 + p.focus; this.focusAt = this.now + 2; return; }
    const q = g.things.find(t => t.kind === 'tripline' && !t.boss && t.state === 'tight' && t.left > 2); if (q && this.aware('line' + g.wave)) {      // the line between the team and them
      const s = T.x > q.x ? 1 : -1, O = up.filter(e => e.kind !== 'bobbinjack' && !q.had[e.id]), far = O.filter(e => (e.x - q.x) * s < 0).length, same = O.length - far; if (far) { this.focusAt = Math.max(this.focusAt, this.now + 0.8); return; }
      if (same >= 2 && p.wise > 0.4 && this.now > (this.crossAt || 0)) { const gy = q.top ? 1.5 : 6.2; this.focusAt = this.now + 1.6; if (Math.abs(T.y - gy) > 0.7 || Math.abs(T.x - q.x) > 2) this.go(q.x + s * 1.1, gy, 0.5); else { this.crossAt = this.now + 5; this.go(q.x - s * 2.2, gy, 0.6); } return; } }
    const B = this.thing('belt', 'walks'); if (B && this.now > (this.beltAt || 0) && this.aware('belt')) { this.beltAt = this.now + 2.5; const x = B.x + 4.5, y = 5.1; if (T.y < 3.9 || T.x < B.x - 1 || T.x > B.x + 6.5) { this.focusAt = this.now + 1; this.go(x, y, 0.8); return; } }
    super.goal();
  }
}
function fight(q, who, seed) {
  const g = HZ.fight(Object.assign({}, q.options, { rule: RULES[q.stageId], seed })), b = new Player4(g, SIM.PLAYER[who], seed % 1000003 + 77, q, KNOW[who]), cap = 60 * 600; let n = 0, wait = 0, bad = null; const say = [];
  while (!g.result && n < cap) {
    b.step(); g.step(); for (const e of g.events) if (e.k === 'say') say.push(e.name); g.events.length = 0; n++; if (g.phase !== 'fight') wait += 1 / 60;
    if (n % 30 === 0) { for (const o of g.heroes) if (!isFinite(o.x + o.y + o.hp + o.ult) || o.x < -0.01 || o.x > g.stage.len + 0.01 || o.y < -0.01 || o.y > 7.61) bad = 'hero ' + o.id + ' ' + o.x.toFixed(1) + ' ' + o.y.toFixed(1); for (const e of g.enemies) if (!e.dead && !e.enter && e.awake && !e.gone && (!isFinite(e.x + e.y + e.hp) || g.place && (e.x < g.ground.x0 - 0.5 || e.x > g.ground.x1 + 0.5) || e.y < -0.3 || e.y > 7.9)) bad = e.kind + ' ' + e.x.toFixed(1) + ' ' + e.y.toFixed(1); }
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
module.exports = { C, HZ, RULES, STG, Player: Player4, fight, campaign, IDS };
