#!/usr/bin/env node
/* Horizons: chapter 12 as a campaign (as camp11.js, which gives its players). Starts after won chapters 1 to 11 with their rewards, plays 12-1 to 12-9 with the rules, takes the rewards, puts on gear, calls the Lantern, repeats a lost stage.
 *   node tools/camp12.js                     60 campaigns for weak, normal, good and idle, 2 processes
 *   --runs N   --procs N   --seed N   --players weak,normal,good,idle   --stage 4-4 (prints only this one)   --full (each stage again with four heroes)
 *   --jump 4-9   only this stage, the stages before it are won without a fight
 *   --nohelp     without the help after a lost fight (options.lost)
 *   --sizes  each stage with 1, 2, 3 and 4 heroes at the level of the stage
 *   --set "few.hp.1=0.4"   other numbers without a change of the engine */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const DIR = path.join(__dirname, '..');
const HZ = require(path.join(DIR, 'engine.js')), STG = require(path.join(DIR, 'stages12.js')), RULES = require(path.join(DIR, 'rules12.js')), SIM = require(path.join(DIR, 'sim.js'));
const C = require('../core.js'), DATA = require('./data_node.js').load({ HZ });
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : isNaN(+process.argv[i + 1]) ? process.argv[i + 1] : +process.argv[i + 1]; };
const READY = ['brisa', 'teo', 'otta', 'ilo', 'marit', 'eppie', 'lemuel', 'lindy', 'oatie', 'ogden', 'orso', 'quinta', 'radek', 'leander'];
const IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '12-' + n), CH1 = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'].flatMap(k => IDS.map(i => k + i.slice(2))), over = arg('set', '');
if (over) for (const kv of String(over).split(';')) { const [k, v] = kv.split('='); let o = HZ.B; const q = k.split('.'); while (q.length > 1) o = o[q.shift()]; o[q[0]] = JSON.parse(v); }
const { Player: Player11 } = require('./camp11.js');
C.init(Object.assign({}, DATA, { ready: READY, lastStage: '12-9', stages: STG.all() }));

const JUMP = String(arg('jump', '') || '');
const KNOW = { weak: 0.55, normal: 0.9, good: 1, idle: 0 }, hyp12 = Math.hypot;
/* the new ideas of chapter 12, as a finger would do them. Each one only when this player has seen it (know) */
class Player12 extends Player11 {
  hush() { return this.g.things.find(q => q.kind === 'hush12'); }
  step(...a) { const q = this.hush(); if (q && q.state === 'silence' && q.t > 0.1 && this.answer('hush' + Math.round((this.g.t - q.t) * 3), 0.4 + 0.58 * this.know)) return this.idle12(...a); if (this.g.phase !== 'fight' && this.todo.length && !this.g.enemies.some(e => e.awake && !e.dead)) this.todo.length = 0; return super.step(...a); }
  idle12() { this.now += 1 / 60; }
  quick() {
    const g = this.g, T = g.team, p = this.p, star = g.enemies.some(e => e.star), wise = p.wise > 0.5;
    /* 12-9: the front to the lamp with the star. 12-6: the front to the one who bows */
    const LA = this.thing('lamp12', 'star'); if (LA && this.answer('lamp' + Math.round((g.t - LA.t) * 4), 0.45 + 0.5 * this.know) && this.now > (this.laAt || 0) && !RULES_.faces(T, LA.x, LA.y)) { this.laAt = this.now + 0.7; this.hull(T.x, T.y, Math.atan2(LA.y - T.y, LA.x - T.x)); return true; }
    const HU = this.thing('hush12', 'bows'), HK = HU && g.enemies.find(e => e.kind === 'half_mast' && !e.dead); if (HK && this.answer('bow' + Math.round((g.t - HU.t) * 4), 0.45 + 0.5 * this.know) && this.now > (this.huAt || 0) && !RULES_.faces(T, HK.x, HK.y)) { this.huAt = this.now + 0.7; this.hull(T.x, T.y, Math.atan2(HK.y - T.y, HK.x - T.x)); return true; }
    /* 12-2: the wheel that slips */
    const HE = this.thing('helm12', 'slips') || wise && this.thing('helm12', 'creaks'); if (HE && HE.t > 0.2 + p.react * 0.6 && !g.reds.some(q => hyp12(q.x - T.x, q.y - T.y) < 2.4) && this.aware('helm' + Math.round((g.t - HE.t) * 2)) && hyp12(T.x - HE.x, T.y - 2.1) > 1.3 && this.now > (this.heAt || 0)) { this.heAt = this.now + 0.8; this.decide(); super.touch({ type: 'go', x: HE.x, y: 1.3 }); this.focusAt = Math.max(this.focusAt, this.now + 1.6); this.goalAt = this.now + 1.4; return true; }
    /* 12-8: the beam comes, the mast is near */
    const RA = this.thing('ray12', 'on'); if (RA && g.phase !== 'fight') {
      const M = this.all('mast12'), here = M.find(q => Math.abs(q.x - T.x) < 1.3 && T.y < 3.9), near = Math.abs(RA.x - T.x), comes = (T.x - RA.x) * RA.dir > -1.2;
      if (near < (wise ? 9.5 : 6) && comes && this.aware('ray' + Math.floor(this.now / 6))) { if (here) { this.block12(0.25); this.nextAt = this.now + 0.12; if (T.moving && this.now > (this.stAt || 0)) { this.stAt = this.now + 1; this.decide(); super.touch({ type: 'go', x: here.x, y: 2.2 }); } return true; } const L = M.slice().sort((a, b) => Math.abs(a.x - T.x) + (RA.dir < 0 && a.x > T.x ? (a.x - T.x) * 0.4 : 0) - Math.abs(b.x - T.x) - (RA.dir < 0 && b.x > T.x ? (b.x - T.x) * 0.4 : 0))[0]; if (L && Math.abs(L.x - T.x) < 13 && this.now > (this.maAt || 0)) { this.maAt = this.now + 0.9; this.decide(); super.touch({ type: 'go', x: L.x, y: 2.2 }); this.block12(0.8); return true; } if (L && Math.abs(L.x - T.x) < 13) return true; }
    }
    /* a topman bends down: tap him */
    if (!star && !g.reds.some(q => hyp12(q.x - T.x, q.y - T.y) < q.r + 0.4)) { const B = g.enemies.find(e => e.kind === 'long_topman' && !e.dead && e.bent12 > 0.35 && !e.tap12 && hyp12(e.x - T.x, e.y - T.y) < 9); if (B && this.now > (this.beAt12 || 0) && this.aware('bent' + B.id)) { this.beAt12 = this.now + 1.5; this.decide(); super.touch({ type: 'focus', id: B.id }); this.lastFocus = this.now; return true; } }
    return super.quick();
  }
  block12(sec) { this.focusAt = Math.max(this.focusAt, this.now + sec); this.goalAt = Math.max(this.goalAt || 0, this.now + sec); }
  goal() {
    const g = this.g, T = g.team, p = this.p, star = g.enemies.some(e => e.star), wise = p.wise > 0.5, G = g.ground;
    /* 12-3: wait in front of an end wall */
    const K = g.phase === 'fight' && g.enemies.find(e => e.kind === 'good_wheel' && !e.dead && !e.enter); if (K && !g.reds.length && !star && !(K.stumble > 0.5) && this.aware('lure' + Math.floor(this.now / 8))) { const s = K.x > (G.x0 + G.x1) / 2 ? -1 : 1, x = s > 0 ? G.x1 - 4.5 : G.x0 + 4.5, on = this.all('track12', q => q.state === 'on')[0]; if (Math.abs(T.x - x) > 1.8 && this.now > (this.luAt || 0)) { this.luAt = this.now + 1.6; this.walk(x, on ? on.y : 3.8, 0.4, 1.1); return; } }
    /* 12-2: back to the middle between two slips */
    const WH = this.thing('helm12'); if (WH && wise && g.phase === 'fight' && !g.reds.length && !this.all('helm12', q => q.state !== 'still').length && this.now > (this.miAt || 0) && this.aware('mid' + Math.floor(this.now / 9))) { const C = g.stage.groups[0].x; if (Math.abs(T.x - C) > 3.6) { this.miAt = this.now + 2.2; this.walk(C, 3.6, 0.4, 0.9); return; } }
    /* 12-4: up to the high side */
    const LO = this.thing('log12'); if (LO && !g.reds.length && this.now > (this.loAt || 0) && (LO.side > 0 ? T.y > (wise ? 4.6 : 5.6) : T.y < (wise ? 3 : 2)) && this.aware('log' + Math.floor(this.now / 6))) { this.loAt = this.now + 1.2; this.walk(T.x + (g.phase === 'fight' ? 0 : 3.4), LO.side > 0 ? 1.9 : 5.7, 0.2, 0.7); return; }
    if (LO && g.phase !== 'fight') { this.loAt = this.loAt || 0; const N = g.nextAt; if (N && this.now > (this.ruAt || 0)) { this.ruAt = this.now + 1.1; this.walk(Math.min(N.x + 0.4, T.x + 7), LO.side > 0 ? 1.9 : 5.7, 0.2, 0.7); return; } }
    /* 12-5: the three sails */
    const TR = this.all('trim12', q => q.tap); if (TR.length && g.phase !== 'fight') { if (this.now > (this.trAt || 0) && this.aware('trim' + Math.floor(this.now / 6))) { const q = TR.find(z => z.pos !== 1), pick = wise && this.r() < 0.6 + 0.4 * this.know ? q : TR[Math.floor(this.r() * 3)]; if (pick) { this.trAt = this.now + 1.6 + hyp12(pick.x - T.x, pick.y - T.y) / 4; this.decide(); super.touch({ type: 'go', x: pick.x, y: 1 }); this.block12(1.2); } } return; }
    /* 12-7: the second one of the pair */
    if (g.phase === 'fight' && !g.reds.length && !(star && wise)) { const L = g.enemies.filter(e => e.kind === 'loosed_cutter' && !e.dead && e.awake && !e.enter && e.mate), hot = L.find(e => e.lostK > 0.05) || (wise ? L.sort((a, b) => a.hp + (g.enemies.find(o => o.id === a.mate && !o.dead) || { hp: 0 }).hp - b.hp - (g.enemies.find(o => o.id === b.mate && !o.dead) || { hp: 0 }).hp)[0] : null); if (hot && T.focus !== hot.id && this.now > (this.paAt || 0) && this.aware('pair' + Math.floor(this.now / 6))) { this.paAt = this.now + 1.2; this.decide(); super.touch({ type: 'focus', id: hot.id }); this.lastFocus = this.now; this.goalAt = this.now + 0.8; return; } }
    super.goal();
  }
}
const RULES_ = globalThis.HZR11;
function fight(q, who, seed) {
  const g = HZ.fight(Object.assign({}, q.options, { rule: RULES[q.stageId], seed })), b = new Player12(g, SIM.PLAYER[who], seed % 1000003 + 77, q, KNOW[who]), cap = 60 * 600; let n = 0, wait = 0, bad = null; const say = [];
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
module.exports = { C, HZ, RULES, STG, Player: Player12, fight, campaign, IDS };
