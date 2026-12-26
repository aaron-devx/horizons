#!/usr/bin/env node
/* Horizons: chapter 22 as a campaign (as camp21.js, which gives its players). Starts after won chapters 1 to 21 with their rewards, plays 22-1 to 22-9 with the rules, takes the rewards, puts on gear, calls the Lantern, repeats a lost stage.
 *   node tools/camp22.js                     60 campaigns for weak, normal, good and idle, 2 processes
 *   --runs N   --procs N   --seed N   --players weak,normal,good,idle   --stage 4-4 (prints only this one)   --full (each stage again with four heroes)
 *   --jump 4-9   only this stage, the stages before it are won without a fight
 *   --nohelp     without the help after a lost fight (options.lost)
 *   --sizes  each stage with 1, 2, 3 and 4 heroes at the level of the stage
 *   --set "few.hp.1=0.4"   other numbers without a change of the engine */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const DIR = path.join(__dirname, '..');
const HZ = require(path.join(DIR, 'engine.js')), STG = require(path.join(DIR, 'stages22.js')), RULES = require(path.join(DIR, 'rules22.js')), SIM = require(path.join(DIR, 'sim.js'));
const C = require('../core.js'), DATA = require('./data_node.js').load({ HZ });
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : isNaN(+process.argv[i + 1]) ? process.argv[i + 1] : +process.argv[i + 1]; };
const READY = ['brisa', 'teo', 'otta', 'ilo', 'marit', 'eppie', 'lemuel', 'lindy', 'oatie', 'ogden', 'orso', 'quinta', 'radek', 'leander'];
const IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '22-' + n), CH1 = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21'].flatMap(k => IDS.map(i => k + i.slice(2))), over = arg('set', '');
if (over) for (const kv of String(over).split(';')) { const [k, v] = kv.split('='); let o = HZ.B; const q = k.split('.'); while (q.length > 1) o = o[q.shift()]; o[q[0]] = JSON.parse(v); }
const { Player: Player21 } = require('./camp21.js');
C.init(Object.assign({}, DATA, { ready: READY, lastStage: '22-9', stages: STG.all() }));

const JUMP = String(arg('jump', '') || '');
const KNOW = { weak: 0.55, normal: 0.9, good: 1, idle: 0 }, hyp19 = Math.hypot, clamp19 = (v, a, b) => v < a ? a : v > b ? b : v;
/* the new ideas of chapter 22, as a finger would do them. Each one only when this player has seen it (know) */
class Player22 extends Player21 {
  quick() {
    const g = this.g, T = g.team, F = g.phase === 'fight', G = g.ground;
    /* 22-9: he asks for the captain's order. Nobody moves */
    const K9 = this.foe('first_mate'); if (K9 && K9.awake && K9.pose === 'asks' && this.aware('order' + Math.floor(this.now / 9))) { if (g._way.length) { this.go18(T.x, T.y, 1); } this.block12(0.4); return true; }
    if (K9 && K9.pose !== 'asks' && F) { const PO = this.thing('post22'); if (PO && PO.tap && PO.warm < 0.62 && !g.reds.length && !K9.star && !(K9.stumble > 0) && this.now > (this.at22 || 0) && this.aware('post' + Math.floor(this.now / 8))) { const d = hyp19(T.x - PO.x, T.y - PO.y - 1.2); this.decide(); if (d > 1.4) { super.touch({ type: 'go', x: PO.x, y: PO.y + 1.2 }); this.at22 = this.now + 0.4 + d / 4.2; } else { this.dir22 = (this.dir22 || T.dir) + 0.9; super.touch({ type: 'hull', x: PO.x, y: PO.y + 1.2, dir: Math.atan2(Math.sin(this.dir22), Math.cos(this.dir22)) }); this.at22 = this.now + (this.know > 0.95 ? 0.26 : 0.4); } return true; } }
    /* 22-3: into the corner that it shows */
    const K3 = this.foe('old_contrary'); if (K3 && K3.pose === 'shakes' && g.reds.length && F) { const q = this.thing('corner22', 'points'); if (q && this.answer('corner' + Math.round((g.t - g.reds[0].t) * 2), 0.35 + 0.62 * this.know, 0)) { const C = g.stage.groups[1].x, x = C + Math.sign(q.x - C) * 3.4, y = q.y < 3.75 ? 2.05 : 5.5; if (hyp19(T.x - x, T.y - y) > 0.8 && !(this.key22 === q.n && this.now < this.at22b)) { this.key22 = q.n; this.at22b = this.now + 2.4; return this.go18(x, y, 1.5); } } }
    /* 22-6: to the bright spot, then the front to him */
    const K6 = this.foe('first_passenger'), SP = K6 && this.thing('spot22', 'shines'); if (SP && K6.star && this.answer('spot' + Math.round((g.t - SP.t) * 2), 0.4 + 0.58 * this.know, 0)) { const d = hyp19(T.x - SP.x, T.y - SP.y); if (d > 1.1) { if (this.now > (this.at22c || 0)) { this.at22c = this.now + 1; return this.go18(SP.x, SP.y, 0.3 + d / 4.4); } return false; } if (this.now > (this.at22d || 0)) { this.at22d = this.now + 1.2; this.decide(); super.touch({ type: 'hull', x: SP.x, y: SP.y, dir: Math.atan2(K6.y - SP.y, K6.x - SP.x) }); this.block12(1); return true; } }
    /* 22-8: to the high side */
    const LE = this.thing('lean19', 'warns'), IS = LE && this.thing('isaura22'); if (IS && F && this.answer('call' + Math.round((g.t - LE.t) * 2), 0.4 + 0.55 * this.know, 0.1)) { const x = LE.x - LE.dir * 6.4; if ((T.x - LE.x) * LE.dir > -4.4 && this.now > (this.at22e || 0)) { this.at22e = this.now + 2; return this.go18(x, 3.7, 3.2); } }
    /* 22-4: the small wheel */
    const BA = this.thing('ball22'), WH = BA && this.thing('wheel22'); if (WH && BA.state !== 'in' && F && this.now > (this.at22f || 0) && !g.enemies.some(e => e.star)) { const few = g.enemies.filter(e => !e.dead).length, HO = this.thing('hollow22'), BR = this.all('bar22'); if (few < 2 || this.aware('wheel' + Math.floor(this.now / 7)) && this.r() < 0.5) { const past = BA.x > BR[1].x ? 2 : BA.x > BR[0].x ? 1 : 0, back = past ? BR[past - 1].x + 1 : g.ground.x0 + 1.05, run = BA.x - back; let n = 0; if (past === 2) { const near = g.enemies.filter(e => !e.dead && !e.enter && Math.abs(e.y - 3.75) < 1.5 && Math.abs(e.x - BA.x) < 9)[0]; n = HO.state === 'open' ? BA.x < HO.x - 0.5 ? 1 : BA.x > HO.x + 0.9 ? -1 : 0 : near ? Math.sign(near.x - BA.x) : 0; } else if (BA.v > 0.4) n = 1; else if (run > 1.5 && !(this.run22 === past)) n = -1; else { n = 1; this.run22 = past; } if (BA.v < 0.3 && BA.state === 'lies' && past < 2 && run > 1.5 && this.run22 === past) { this.run22 = -1; n = -1; } if (n && (WH.lean !== n || BA.t > 1)) { const h = this.all('half22', q => q.n === n)[0]; this.decide(); super.touch({ type: 'go', x: h.x, y: h.y }); this.at22f = this.now + (n < 0 ? 1.2 : 1.6); return true; } this.at22f = this.now + 0.4; } }
    /* 22-2: out of the way of the needle */
    const NE = F && this.thing('needle22'); if (NE && Math.abs(NE.v) > 0.1 && !g.reds.length && this.now > (this.at22g || 0)) { const dx = T.x - NE.x, dy = (T.y - NE.y) / NE.fl, d = hyp19(dx, dy), a = Math.atan2(dy, dx) - NE.a, s = Math.sign(NE.v), to = ((a * s) % 6.283 + 6.283) % 6.283; if (d < NE.len + 0.8 && to / Math.abs(NE.v) < 2.6 && this.aware('needle' + Math.floor(this.now / 6))) { this.at22g = this.now + 1.4; return this.go18(NE.x + (dx < 0 ? -1 : 1) * (NE.len + 2.2), 3.75, 1.3); } }
    return super.quick();
  }
  goal() {
    const g = this.g, T = g.team, F = g.phase === 'fight', calm = !g.reds.length && !g.enemies.some(e => e.star), ready = this.now > (this.at18 || 0) && !T.moving, key = n => n + Math.floor(this.now / 6), few = g.enemies.filter(e => !e.dead).length, by = L => L.sort((a, b) => hyp19(a.x - T.x, a.y - T.y) - hyp19(b.x - T.x, b.y - T.y))[0]; if (!ready) return super.goal();
    /* 22-1: the stones */
    const ST = F && g.wave > 1 && by(this.all('stone22', q => q.state === 'mossy')); if (ST && calm && (few < 1 || this.aware(key('stone')) && this.r() < 0.7)) { const y = ST.y < 3.75 ? ST.y + 0.7 : ST.y - 0.7; if (hyp19(ST.x - T.x, y - T.y) > 0.9) { this.go18(ST.x, y, 0.6 + hyp19(ST.x - T.x, y - T.y) / 4.2); return; } this.block12(1); return; }
    /* 22-7: cups, then the table */
    const TA = this.thing('table22'); if (TA && TA.n < 5 && calm) { const TR = this.thing('tray22'), n = TR ? TR.n : 0, c = by(this.all('cup22', q => q.state === 'waits' && (!F || q.x > g.ground.x0 + 0.5 && q.x < g.ground.x1 - 0.5))), BU = this.thing('butt22'); if (c && (Math.abs(c.x - T.x) < 14) && (few < 2 || this.aware(key('cup')) && this.r() < 0.6)) { this.go18(c.x, c.y, 0.6 + hyp19(c.x - T.x, c.y - T.y) / 4.2); return; } if (TR && TR.e && BU && (few < 1 || this.aware(key('butt'))) && Math.abs(BU.x - T.x) < 16 && (!F || BU.x > g.ground.x0)) { this.go18(BU.x, BU.y + 0.9, 1.2 + Math.abs(BU.x - T.x) / 4.2); return; } if (n && (n + TA.n > 4 || !c) && g.wave > 1 && (few < 1 || this.aware(key('table')) && this.r() < 0.7)) { if (Math.abs(T.x - TA.x) > 4 || T.y > 3) { this.go18(TA.x, 2.5, 0.8 + Math.abs(TA.x - T.x) / 4.2); return; } this.block12(0.8); return; } }
    /* 22-8: beside Isaura */
    const IS = this.thing('isaura22', 'turns'); if (IS && F && calm && this.aware(key('beside'))) { const b = by(g.enemies.filter(e => !e.dead && !e.enter && hyp19(e.x - IS.x, e.y - IS.y) < 5)), sx = b ? Math.sign(b.x - IS.x) || 1 : 0; if (hyp19(IS.x + sx - T.x, IS.y + 1 - T.y) > 1.5) { this.go18(IS.x + sx, IS.y + 1, 0.7); return; } this.block12(0.5); return; }
    /* 22-5: the enemies between the team and the gear */
    const GE = this.thing('gear22'); if (GE && F && calm && few && this.aware(key('gear'))) { const L = g.enemies.filter(e => !e.dead && !e.enter), m = L.reduce((a, e) => Math.max(a, e.x), -99), x = Math.min(g.ground.x1 - 1.6, m + 2); if (T.x < x - 1.5 && x - GE.x < 26) { this.go18(x, 3.75, 0.8 + (x - T.x) / 4.2); return; } }
    super.goal();
  }
}
const RULES_ = globalThis.HZR11;
function fight(q, who, seed) {
  const g = HZ.fight(Object.assign({}, q.options, { rule: RULES[q.stageId], seed })), b = new Player22(g, SIM.PLAYER[who], seed % 1000003 + 77, q, KNOW[who]), cap = 60 * 600; let n = 0, wait = 0, bad = null; const say = [];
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
module.exports = { C, HZ, RULES, STG, Player: Player22, fight, campaign, IDS };
