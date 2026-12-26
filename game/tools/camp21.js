#!/usr/bin/env node
/* Horizons: chapter 21 as a campaign (as camp20.js, which gives its players). Starts after won chapters 1 to 20 with their rewards, plays 21-1 to 21-9 with the rules, takes the rewards, puts on gear, calls the Lantern, repeats a lost stage.
 *   node tools/camp21.js                     60 campaigns for weak, normal, good and idle, 2 processes
 *   --runs N   --procs N   --seed N   --players weak,normal,good,idle   --stage 4-4 (prints only this one)   --full (each stage again with four heroes)
 *   --jump 4-9   only this stage, the stages before it are won without a fight
 *   --nohelp     without the help after a lost fight (options.lost)
 *   --sizes  each stage with 1, 2, 3 and 4 heroes at the level of the stage
 *   --set "few.hp.1=0.4"   other numbers without a change of the engine */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const DIR = path.join(__dirname, '..');
const HZ = require(path.join(DIR, 'engine.js')), STG = require(path.join(DIR, 'stages21.js')), RULES = require(path.join(DIR, 'rules21.js')), SIM = require(path.join(DIR, 'sim.js'));
const C = require('../core.js'), DATA = require('./data_node.js').load({ HZ });
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : isNaN(+process.argv[i + 1]) ? process.argv[i + 1] : +process.argv[i + 1]; };
const READY = ['brisa', 'teo', 'otta', 'ilo', 'marit', 'eppie', 'lemuel', 'lindy', 'oatie', 'ogden', 'orso', 'quinta', 'radek', 'leander'];
const IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '21-' + n), CH1 = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20'].flatMap(k => IDS.map(i => k + i.slice(2))), over = arg('set', '');
if (over) for (const kv of String(over).split(';')) { const [k, v] = kv.split('='); let o = HZ.B; const q = k.split('.'); while (q.length > 1) o = o[q.shift()]; o[q[0]] = JSON.parse(v); }
const { Player: Player20 } = require('./camp20.js');
C.init(Object.assign({}, DATA, { ready: READY, lastStage: '21-9', stages: STG.all() }));

const JUMP = String(arg('jump', '') || '');
const KNOW = { weak: 0.55, normal: 0.9, good: 1, idle: 0 }, hyp19 = Math.hypot, clamp19 = (v, a, b) => v < a ? a : v > b ? b : v;
/* the new ideas of chapter 21, as a finger would do them. Each one only when this player has seen it (know) */
class Player21 extends Player20 {
  quick() {
    const g = this.g, T = g.team;
    /* 21-1: the gate comes past */
    const GA = this.thing('gate21', 'comes'); if (GA && GA.t > 0.5 && GA.k < 0.75 && g.phase === 'fight' && !this.gate21 && this.answer('gate' + Math.round((g.t - GA.t) * 2), 0.45 + 0.5 * this.know, 0.3)) { this.gate21 = GA; this.decide(); super.touch({ type: 'go', x: GA.x, y: 0.9 }); return true; } if (!GA) this.gate21 = null;
    /* 21-9: his front shows him the gap */
    const EM = this.thing('empty21'), K = EM && this.foe('drover'); if (K && K.awake && !K.star && !(K.stumble > 0) && !g.reds.length && g.phase === 'fight' && this.now > (this.at21 || 0)) { this.at21 = this.now + 1.1; if (this.aware('gap' + Math.floor(this.now / 7)) && this.r() < 0.5) { this.decide(); const x = clamp19(T.x, K.x + 2.4, EM.x - 6), y = 4.4; super.touch({ type: 'hull', x, y, dir: Math.atan2(EM.y - y, EM.x - x) }); this.at21 = this.now + 3; return true; } }
    /* 21-8: the rain follows the team, so the team leads it away from her */
    const RA = this.thing('rain21'), NE = RA && this.thing('nell21'); if (NE && NE.state !== 'done' && !g.reds.length && hyp19(T.x - NE.x, T.y - NE.y) < 4.2 && this.answer('rain' + RA.n, 0.3 + 0.6 * this.know, 0.3)) { const s = T.x < NE.x ? -1 : 1; return this.go18(clamp19(NE.x + s * 6.5, g.ground.x0 + 1.5, g.ground.x1 - 1.5), 5.2, RA.left - 0.6); }
    return super.quick();
  }
  goal() {
    const g = this.g, T = g.team, calm = !g.reds.length && !g.enemies.some(e => e.star), ready = this.now > (this.at18 || 0) && !T.moving, key = n => n + Math.floor(this.now / 6), few = g.enemies.filter(e => !e.dead).length; if (!ready) return super.goal();
    /* 21-2, 21-8: beside the one who needs help */
    const JU = this.thing('junia21', 'shouts') || !this.thing('rain21') && this.all('nell21', q => q.k > 0 && q.state !== 'done')[0]; if (JU && JU.n < 6 && g.phase === 'fight' && calm && this.aware(key('beside'))) { const b = g.enemies.filter(e => !e.dead && !e.enter && hyp19(e.x - JU.x, e.y - JU.y) < 5).sort((p, q) => hyp19(p.x - JU.x, p.y - JU.y) - hyp19(q.x - JU.x, q.y - JU.y))[0], sx = b ? Math.sign(b.x - JU.x) || 1 : 0; if (hyp19(JU.x + sx - T.x, JU.y + 0.9 - T.y) > 1.4) { this.go18(JU.x + sx, JU.y + 0.9, 0.7); return; } this.block12(0.5); return; }
    /* 21-3: on the side with the hay */
    const HA = this.thing('hay21', 'lies'), AC = HA && this.foe('friendly_acre'); if (AC && calm && g.phase === 'fight' && !(AC.stumble > 0) && this.aware(key('hay'))) { const C = g.stage.groups[1].x, x = C + HA.side * 5; if (Math.abs(T.x - x) > 1.5) { this.go18(x, 3.8, 0.5 + Math.abs(T.x - x) / 4.2); return; } }
    /* 21-4: the chalk */
    const CH = g.phase === 'fight' && this.all('chalk21', q => q.state === 'glints' && q.place === g.wave - 1).sort((a, b) => hyp19(a.x - T.x, a.y - T.y) - hyp19(b.x - T.x, b.y - T.y))[0]; if (CH && calm && (few < 2 || this.aware(key('chalk')) && this.r() < 0.5)) { this.go18(CH.x, CH.y, 0.6 + hyp19(CH.x - T.x, CH.y - T.y) / 3); return; }
    /* 21-6: cut the grass */
    const RU = this.foe('big_rustle'), BU = g.phase === 'fight' && this.all('bush21', q => q.state === 'stands').sort((a, b) => hyp19(a.x - T.x, a.y - T.y) - hyp19(b.x - T.x, b.y - T.y))[0]; if (RU && BU && calm && !(RU.stumble > 0) && this.aware(key('bush'))) { if (hyp19(BU.x - T.x, BU.y - T.y) > 1.8) { this.go18(BU.x, BU.y < 3.8 ? BU.y + 1.25 : BU.y - 1.25, 0.5 + hyp19(BU.x - T.x, BU.y - T.y) / 4.2); return; } this.block12(0.9); return; }
    /* 21-7: the signs */
    const PO = g.phase === 'fight' && g.wave > 1 && this.all('post21', q => q.state !== 'right').sort((a, b) => hyp19(a.x - T.x, a.y - T.y) - hyp19(b.x - T.x, b.y - T.y))[0]; if (PO && calm && (few < 1 || this.aware(key('post')) && this.r() < 0.6)) { this.decide(); super.touch({ type: 'hull', x: PO.x - 0.9, y: Math.min(6.2, PO.y + 0.7), dir: [0, Math.PI / 2, Math.PI, -Math.PI / 2][PO.goal] }); this.at18 = this.now + 0.6 + hyp19(PO.x - T.x, PO.y - T.y) / 4.2; if (hyp19(PO.x - T.x, PO.y - T.y) < 2.3) this.turn21 = PO.n; return; }
    super.goal();
  }
}
const RULES_ = globalThis.HZR11;
function fight(q, who, seed) {
  const g = HZ.fight(Object.assign({}, q.options, { rule: RULES[q.stageId], seed })), b = new Player21(g, SIM.PLAYER[who], seed % 1000003 + 77, q, KNOW[who]), cap = 60 * 600; let n = 0, wait = 0, bad = null; const say = [];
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
module.exports = { C, HZ, RULES, STG, Player: Player21, fight, campaign, IDS };
