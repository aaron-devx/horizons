#!/usr/bin/env node
/* Horizons: chapter 14 as a campaign (as camp13.js, which gives its players). Starts after won chapters 1 to 13 with their rewards, plays 14-1 to 14-9 with the rules, takes the rewards, puts on gear, calls the Lantern, repeats a lost stage.
 *   node tools/camp14.js                     60 campaigns for weak, normal, good and idle, 2 processes
 *   --runs N   --procs N   --seed N   --players weak,normal,good,idle   --stage 4-4 (prints only this one)   --full (each stage again with four heroes)
 *   --jump 4-9   only this stage, the stages before it are won without a fight
 *   --nohelp     without the help after a lost fight (options.lost)
 *   --sizes  each stage with 1, 2, 3 and 4 heroes at the level of the stage
 *   --set "few.hp.1=0.4"   other numbers without a change of the engine */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const DIR = path.join(__dirname, '..');
const HZ = require(path.join(DIR, 'engine.js')), STG = require(path.join(DIR, 'stages14.js')), RULES = require(path.join(DIR, 'rules14.js')), SIM = require(path.join(DIR, 'sim.js'));
const C = require('../core.js'), DATA = require('./data_node.js').load({ HZ });
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : isNaN(+process.argv[i + 1]) ? process.argv[i + 1] : +process.argv[i + 1]; };
const READY = ['brisa', 'teo', 'otta', 'ilo', 'marit', 'eppie', 'lemuel', 'lindy', 'oatie', 'ogden', 'orso', 'quinta', 'radek', 'leander'];
const IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '14-' + n), CH1 = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13'].flatMap(k => IDS.map(i => k + i.slice(2))), over = arg('set', '');
if (over) for (const kv of String(over).split(';')) { const [k, v] = kv.split('='); let o = HZ.B; const q = k.split('.'); while (q.length > 1) o = o[q.shift()]; o[q[0]] = JSON.parse(v); }
const { Player: Player13 } = require('./camp13.js');
C.init(Object.assign({}, DATA, { ready: READY, lastStage: '14-9', stages: STG.all() }));

const JUMP = String(arg('jump', '') || '');
const KNOW = { weak: 0.55, normal: 0.9, good: 1, idle: 0 }, hyp14 = Math.hypot;
/* the new ideas of chapter 14, as a finger would do them. Each one only when this player has seen it (know) */
class Player14 extends Player13 {
  quick() {
    const g = this.g, T = g.team, p = this.p, wise = p.wise > 0.5, free = !g.reds.some(q => q.shape !== 'ring' && hyp14(q.x - T.x, q.y - T.y) < (q.r || 2) + 0.6);
    /* 14-9: the front to the chair with the star, or to the table with the big knife. The safe place when the candles flare */
    const CH = this.thing('chair14', 'shines'); if (CH && this.answer('chair' + Math.round((g.t - CH.t) * 4), 0.42 + 0.53 * this.know) && this.now > (this.chAt || 0) && !RULES_.faces(T, CH.x, CH.y)) { this.chAt = this.now + 0.7; this.hull(T.x, T.y, Math.atan2(CH.y - T.y, CH.x - T.x)); return true; }
    const K = g.enemies.find(e => e.kind === 'table_of_sixty' && !e.dead); if (K && K.shine14 > 0 && this.answer('knife' + Math.floor(this.now / 5), 0.45 + 0.5 * this.know) && this.now > (this.knAt || 0) && !RULES_.faces(T, K.x, 0.4)) { this.knAt = this.now + 0.7; this.hull(T.x, T.y, Math.atan2(0.4 - T.y, K.x - T.x)); return true; }
    const SA = this.thing('safe14', 'on'); if (SA && SA.t > p.react * 0.7 && this.aware('safe' + Math.floor(this.now / 6)) && this.now > (this.saAt || 0) && hyp14(T.x - SA.x, T.y - SA.y) > 1) { this.saAt = this.now + 0.6; this.decide(); super.touch({ type: 'go', x: SA.x, y: SA.y }); this.block12(0.8); return true; }
    /* 14-6: to the side where the wind goes */
    const PE = this.thing('pennant14'), D = PE && g.enemies.find(e => e.kind === 'dame_promise' && !e.dead && !e.enter); if (D && free && !g.enemies.some(e => e.star) && this.aware('wind' + PE.dir + Math.floor(this.now / 11)) && this.now > (this.wiAt || 0) && (T.x - D.x) * PE.dir < 1) { this.wiAt = this.now + 1.4; this.decide(); super.touch({ type: 'go', x: D.x + PE.dir * 2.6, y: D.y + (T.y > D.y ? 1.4 : -1.4) }); this.block12(1.2); return true; }
    return super.quick();
  }
  goal() {
    const g = this.g, T = g.team, p = this.p, wise = p.wise > 0.5, star = g.enemies.some(e => e.star);
    /* 14-1: a clean shoe is a good start */
    const MA = this.thing('mat14', 'lies'); if (MA && wise && g.phase === 'walk' && T.x < MA.x + 2 && this.aware('mat')) { if (hyp14(T.x - MA.x, T.y - MA.y) > 0.8 && this.now > (this.maAt || 0)) { this.maAt = this.now + 1.2; this.decide(); super.touch({ type: 'go', x: MA.x, y: MA.y }); } this.block12(0.6); return; }
    /* 14-2: beside a cold stove. Then the bowls come to a stove that burns */
    const ST = this.all('stove14', q => q.state !== 'burns').sort((a, b) => Math.abs(a.x - T.x) - Math.abs(b.x - T.x))[0]; if (ST && g.phase === 'fight' && !g.reds.length && !(star && wise) && this.aware('stove' + Math.floor(this.now / 8))) { if (hyp14(T.x - ST.x, T.y - 2.05) > 0.9) { if (this.now > (this.stAt || 0)) { this.stAt = this.now + 1 + Math.abs(ST.x - T.x) / 4.5; this.decide(); super.touch({ type: 'go', x: ST.x, y: 1.2 }); } } this.block12(0.6); return; }
    const TU = g.enemies.find(e => e.kind === 'old_tureen' && !e.dead && !e.was14 && !e.enter), BU = TU && this.all('stove14', q => q.state === 'burns').sort((a, b) => Math.abs(a.x - T.x) - Math.abs(b.x - T.x))[0]; if (BU && wise && !g.reds.length && hyp14(T.x - BU.x, T.y - 2.2) > 1.4 && this.now > (this.buAt || 0) && this.aware('burn' + Math.floor(this.now / 9))) { this.buAt = this.now + 1.8; this.walk(BU.x + 0.6, 2.2, 0.4, 0.9); return; }
    /* 14-3: a short walk makes a full hero light again */
    const FU = this.all('full14', q => q.state === 'full' && q.k > 0.4); if (FU.length > 1 && !star && !g.reds.length && this.now > (this.fuAt || 0) && this.aware('full' + Math.floor(this.now / 5))) { this.fuAt = this.now + 1.6; const G = g.ground, d = T.x > (G.x0 + G.x1) / 2 ? -5 : 5; this.walk(T.x + d, T.y, 0.5, 1); return; }
    /* 14-4: from carpet to carpet */
    const CA = this.all('carpet14'); if (CA.length && g.phase === 'walk' && this.aware('carpet' + Math.floor(this.now / 12))) { const on = CA.find(c => T.x > c.x0 - 0.2 && T.x < c.x1 + 0.2 && Math.abs(T.y - c.y) < 0.95), i = on ? CA.indexOf(on) : -1, nx = i < 0 ? CA.filter(c => c.x1 > T.x).sort((a, b) => hyp14(a.x0 - T.x, a.y - T.y) - hyp14(b.x0 - T.x, b.y - T.y))[0] : CA[i + 1]; const go = on && T.x < (nx && nx.x0 < on.x1 ? nx.x0 + 0.55 : on.x1 - 0.5) ? { x: nx && nx.x0 < on.x1 ? nx.x0 + 0.75 : on.x1 - 0.3, y: on.y } : nx && nx.x0 < T.x + 4 ? { x: Math.max(nx.x0 + 0.75, T.x), y: nx.y } : null; if (go) { if (this.now > (this.caAt || 0)) { this.caAt = this.now + 0.55; this.decide(); super.touch({ type: 'go', x: go.x, y: go.y }); } this.block12(0.4); return; } }
    /* 14-5: the nearest spoon, then the drawers */
    const SP = this.all('spoon14', q => q.state !== 'taken').sort((a, b) => hyp14(a.x - T.x, a.y - T.y) - hyp14(b.x - T.x, b.y - T.y))[0], DR = this.all('drawer14', q => q.state !== 'open' && (!q.small || wise && q.tap)).sort((a, b) => Math.abs(a.x - T.x) - Math.abs(b.x - T.x))[0], AIM = SP || DR; if (AIM && g.phase === 'fight' && !g.reds.length && !(star && wise) && this.now > (this.spAt || 0) && this.aware('spoon' + Math.floor(this.now / 5))) { const y = SP ? AIM.y : 1.2; this.spAt = this.now + 0.8 + hyp14(AIM.x - T.x, y - T.y) / 4.2 + (SP ? 0 : 0.5); this.decide(); super.touch({ type: 'go', x: AIM.x, y }); this.block12(1); return; }
    /* 14-7: beside the lamp */
    const LA = this.thing('lamp14'); if (LA && LA.state !== 'done' && g.phase === 'fight' && (LA.k < 0.6 || this.thing('gust14')) && !g.reds.length && !(star && wise) && hyp14(T.x - LA.x, T.y - LA.y - 0.6) > 2 && this.now > (this.laAt || 0) && this.aware('lamp' + Math.floor(this.now / 7))) { const G = this.thing('gust14'); this.laAt = this.now + 1.6; this.walk(LA.x + (G ? -G.side * 1.2 : 0.4), LA.y + 1.3, 0.3, 1.1); return; }
    /* 14-8: back to Silas */
    const SI = this.thing('silas14'); if (SI && g.phase === 'walk' && SI.state !== 'there') { if ((SI.state !== 'walks' || hyp14(T.x - SI.x, T.y - SI.y) > 2.4) && this.now > (this.siAt || 0)) { this.siAt = this.now + (wise ? 1.4 : 2.6); this.decide(); super.touch({ type: 'go', x: SI.x, y: SI.y }); } return; }
    super.goal();
  }
}
const RULES_ = globalThis.HZR11;
function fight(q, who, seed) {
  const g = HZ.fight(Object.assign({}, q.options, { rule: RULES[q.stageId], seed })), b = new Player14(g, SIM.PLAYER[who], seed % 1000003 + 77, q, KNOW[who]), cap = 60 * 600; let n = 0, wait = 0, bad = null; const say = [];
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
module.exports = { C, HZ, RULES, STG, Player: Player14, fight, campaign, IDS };
