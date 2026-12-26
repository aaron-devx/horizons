#!/usr/bin/env node
/* Horizons: chapter 15 as a campaign (as camp14.js, which gives its players). Starts after won chapters 1 to 14 with their rewards, plays 15-1 to 15-9 with the rules, takes the rewards, puts on gear, calls the Lantern, repeats a lost stage.
 *   node tools/camp15.js                     60 campaigns for weak, normal, good and idle, 2 processes
 *   --runs N   --procs N   --seed N   --players weak,normal,good,idle   --stage 4-4 (prints only this one)   --full (each stage again with four heroes)
 *   --jump 4-9   only this stage, the stages before it are won without a fight
 *   --nohelp     without the help after a lost fight (options.lost)
 *   --sizes  each stage with 1, 2, 3 and 4 heroes at the level of the stage
 *   --set "few.hp.1=0.4"   other numbers without a change of the engine */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const DIR = path.join(__dirname, '..');
const HZ = require(path.join(DIR, 'engine.js')), STG = require(path.join(DIR, 'stages15.js')), RULES = require(path.join(DIR, 'rules15.js')), SIM = require(path.join(DIR, 'sim.js'));
const C = require('../core.js'), DATA = require('./data_node.js').load({ HZ });
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : isNaN(+process.argv[i + 1]) ? process.argv[i + 1] : +process.argv[i + 1]; };
const READY = ['brisa', 'teo', 'otta', 'ilo', 'marit', 'eppie', 'lemuel', 'lindy', 'oatie', 'ogden', 'orso', 'quinta', 'radek', 'leander'];
const IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '15-' + n), CH1 = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14'].flatMap(k => IDS.map(i => k + i.slice(2))), over = arg('set', '');
if (over) for (const kv of String(over).split(';')) { const [k, v] = kv.split('='); let o = HZ.B; const q = k.split('.'); while (q.length > 1) o = o[q.shift()]; o[q[0]] = JSON.parse(v); }
const { Player: Player14 } = require('./camp14.js');
C.init(Object.assign({}, DATA, { ready: READY, lastStage: '15-9', stages: STG.all() }));

const JUMP = String(arg('jump', '') || '');
const KNOW = { weak: 0.55, normal: 0.9, good: 1, idle: 0 }, hyp14 = Math.hypot;
/* the new ideas of chapter 15, as a finger would do them. Each one only when this player has seen it (know) */
class Player15 extends Player14 {
  quick() {
    const g = this.g, T = g.team, p = this.p, free = !g.reds.some(q => q.shape !== 'ring' && hyp14(q.x - T.x, q.y - T.y) < (q.r || 2) + 0.6);
    /* 15-6: into the lane of the shout, the front to the mouth */
    const LA = this.thing('lane15', 'on'), K6 = LA && g.enemies.find(e => e.kind === 'save_yourselves' && !e.dead);
    if (LA && K6 && this.answer('lane' + Math.round((g.t - LA.t) * 4), 0.42 + 0.53 * this.know)) { const dx = Math.cos(LA.dir), dy = Math.sin(LA.dir), a = clamp15((T.x - LA.x) * dx + (T.y - LA.y) * dy, 3, LA.len - 1.6), x = LA.x + dx * a, y = LA.y + dy * a, off = hyp14(T.x - x, T.y - y); if (off > 0.9 && this.now > (this.laneAt || 0)) { this.laneAt = this.now + 0.55; this.decide(); super.touch({ type: 'go', x, y }); return true; } if (off <= 0.9 && !RULES_.faces(T, K6.x, K6.y) && this.now > (this.hullAt || 0)) { this.hullAt = this.now + 0.5; this.hull(T.x, T.y, Math.atan2(K6.y - T.y, K6.x - T.x)); return true; } if (off <= 0.9) { this.block12(0.4); return true; } }
    /* 15-9: a line that would reach the boats: to the front side of her */
    const CH = this.all('chalk15', q => q.state === 'drawn' && !q.set && q.hits)[0]; if (CH && this.answer('chalk' + Math.round((g.t - CH.t) * 4), 0.35 + 0.6 * this.know) && this.now > (this.chkAt || 0)) { this.chkAt = this.now + 0.7; this.decide(); super.touch({ type: 'go', x: T.x, y: clamp15(CH.y + 1.6, 4.4, 6.6) }); this.block12(0.6); return true; }
    const K9 = g.enemies.find(e => e.kind === 'chainwright' && !e.dead); if (K9 && K9.awake === false && this.thing('teo15') && this.now > (this.lastAt || 0) && this.know > 0.4) { this.lastAt = this.now + 2; this.decide(); super.touch({ type: 'focus', id: K9.id }); return true; }
    /* she waits: no skill now */
    if (K9 && K9.wait15 && this.aware('waits')) { this.quiet15 = this.now + 0.3; return true; }
    return super.quick();
  }
  touch(o) { if (o && o.type === 'skill' && this.now < (this.quiet15 || 0)) return { ok: false, why: 'waits' }; return super.touch(o); }
  goal() {
    const g = this.g, T = g.team, p = this.p, wise = p.wise > 0.5, star = g.enemies.some(e => e.star), calm = !g.reds.length && !(star && wise);
    /* 15-1: a child, then the high side */
    const CI = this.all('child15'); if (CI.length && g.phase === 'fight') { const mine = CI.find(c => c.state === 'team'), sits = CI.filter(c => c.state === 'sits' && c.tap).sort((a, b) => hyp14(a.x - T.x, a.y - T.y) - hyp14(b.x - T.x, b.y - T.y))[0], b = mine && this.all('bench15', q => q.x > g.ground.x0).sort((a, c) => Math.abs(a.x - T.x) - Math.abs(c.x - T.x))[0], to = mine ? { x: b.x, y: b.y + 1.1 } : sits ? { x: sits.x, y: clamp15(sits.y + 0.4, 1, 6.6) } : null; if (to && calm && this.now > (this.ciAt || 0) && this.aware('child' + Math.floor(this.now / 6))) { this.ciAt = this.now + 0.8 + hyp14(to.x - T.x, to.y - T.y) / 4.2; this.decide(); super.touch({ type: 'go', x: to.x, y: to.y }); this.block12(1); return; } }
    /* 15-4: the doors and the lufflings */
    const FO = this.all('door15', q => q.state === 'knocks'), LU = this.all('luff15', q => q.state === 'hides' && Math.abs(q.x - T.x) < 5 && q.x > T.x - 2)[0]; if (this.thing('hold15') && g.phase === 'walk' && this.now > (this.foAt || 0)) { const d = FO.find(q => q.x < T.x + 14), to = wise && LU && this.aware('luff' + LU.n) ? { x: LU.x, y: LU.y } : d && this.aware('door' + d.n + Math.floor(this.now / 9)) ? { x: d.x, y: 1.6 } : null; if (to) { if (hyp14(T.x - to.x, T.y - to.y) > 0.9) { this.foAt = this.now + 1; this.decide(); super.touch({ type: 'go', x: to.x, y: to.y }); } this.block12(1); return; } }
    /* 15-5: a door, then the cart */
    const HO = this.all('home15', q => q.tap), LO = this.all('load15')[0], CA = this.thing('cart15'); if (CA && g.phase === 'fight' && calm && this.now > (this.hoAt || 0) && this.aware('home' + Math.floor(this.now / 6))) { const kn = HO.filter(q => q.state === 'knocks')[0], h = wise && kn || HO.sort((a, b) => Math.abs(a.x - T.x) - Math.abs(b.x - T.x))[0], to = LO ? LO.state === 'lies' ? LO : { x: CA.x - 1.2, y: CA.y } : h ? { x: h.x, y: 1.5 } : null; if (to) { this.hoAt = this.now + 0.7 + hyp14(to.x - T.x, to.y - T.y) / 3.4; this.decide(); super.touch({ type: 'go', x: to.x, y: to.y }); this.block12(1); return; } }
    /* 15-7: beside Mikkel */
    const MI = this.thing('mikkel15') || this.thing('mikkel15', 'slips'); if (MI && g.phase === 'fight' && calm && this.now > (this.miAt || 0) && hyp14(T.x - MI.x, T.y - MI.y - 0.6) > 2.6 && this.aware('mikkel' + Math.floor(this.now / 7))) { this.miAt = this.now + 1.4; this.decide(); super.touch({ type: 'go', x: MI.x - 1.2, y: MI.y + 0.9 }); this.block12(1); return; }
    /* 15-8: wait for Suvi's hand, then that plank */
    const SU = this.thing('suvi15'); if (SU && g.phase === 'walk') { const L = this.all('plank15', q => q.tap); if (L.length) { if (T.moving || this.now < (this.suAt || 0)) return; const pt = SU.state === 'points', w = pt || !this.aware('suvi' + Math.floor(this.now / 11)); if (!w) return; const q = pt && this.r() < 0.9 + 0.1 * this.know ? L.find(z => z.good) : L[Math.floor(this.r() * L.length)]; this.suAt = this.now + 0.9 + p.react; this.decide(); super.touch({ type: 'go', x: q.x, y: q.y }); return; } const Z = this.all('plank15', q => !q.gone && q.n === 0 && q.x > T.x - 1 && q.x - T.x < 12)[0]; if (Z && g.nextAt && g.nextAt.exact && this.now > (this.suAt || 0) && !T.moving) { this.suAt = this.now + 1; super.touch({ type: 'go', x: g.nextAt.x, y: g.nextAt.y }); return; } }
    super.goal();
  }
}
const clamp15 = (v, a, b) => v < a ? a : v > b ? b : v;
const RULES_ = globalThis.HZR11;
function fight(q, who, seed) {
  const g = HZ.fight(Object.assign({}, q.options, { rule: RULES[q.stageId], seed })), b = new Player15(g, SIM.PLAYER[who], seed % 1000003 + 77, q, KNOW[who]), cap = 60 * 600; let n = 0, wait = 0, bad = null; const say = [];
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
module.exports = { C, HZ, RULES, STG, Player: Player15, fight, campaign, IDS };
