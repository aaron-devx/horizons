#!/usr/bin/env node
/* Horizons: chapter 2 as a campaign (a copy of camp.js). Starts after a won chapter 1 with its rewards, plays 2-1 to 2-9 with the rules, takes the rewards, puts on gear, calls the Lantern, repeats a lost stage.
 *   node tools/camp2.js                     60 campaigns for weak, normal, good and idle, 2 processes
 *   --runs N   --procs N   --seed N   --players weak,normal,good,idle   --stage 2-4 (prints only this one)   --full (each stage again with four heroes)
 *   --jump 2-9   only this stage, the stages before it are won without a fight
 *   --nohelp     without the help after a lost fight (options.lost)
 *   --sizes  each stage with 1, 2, 3 and 4 heroes at the level of the stage
 *   --set "few.hp.1=0.4"   other numbers without a change of the engine */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const DIR = path.join(__dirname, '..');
const HZ = require(path.join(DIR, 'engine.js')), STG = require(path.join(DIR, 'stages2.js')), RULES = require(path.join(DIR, 'rules2.js')), SIM = require(path.join(DIR, 'sim.js'));
const C = require('../core.js'), DATA = require('./data_node.js').load({ HZ });
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : isNaN(+process.argv[i + 1]) ? process.argv[i + 1] : +process.argv[i + 1]; };
const READY = ['brisa', 'teo', 'otta', 'ilo', 'marit', 'eppie', 'lemuel', 'lindy', 'oatie', 'ogden', 'orso', 'quinta', 'radek', 'leander'];
const IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '2-' + n), CH1 = IDS.map(i => '1' + i.slice(1)), over = arg('set', '');
if (over) for (const kv of String(over).split(';')) { const [k, v] = kv.split('='); let o = HZ.B; const q = k.split('.'); while (q.length > 1) o = o[q.shift()]; o[q[0]] = JSON.parse(v); }
C.init(Object.assign({}, DATA, { ready: READY, lastStage: '2-9', stages: STG.all() }));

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
function fight(q, who, seed) {
  const g = HZ.fight(Object.assign({}, q.options, { rule: RULES[q.stageId], seed })), b = new Player2(g, SIM.PLAYER[who], seed % 1000003 + 77, q, KNOW[who]), cap = 60 * 600; let n = 0, wait = 0, bad = null; const say = [];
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
/* each stage again with a party of 1, 2, 3 or 4 heroes at level 2: health and attack of the enemies must fit every size (few in engine.js) */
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
module.exports = { C, HZ, RULES, STG, Player: Player2, fight, campaign, IDS };
