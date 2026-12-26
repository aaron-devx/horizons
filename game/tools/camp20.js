#!/usr/bin/env node
/* Horizons: chapter 20 as a campaign (as camp19.js, which gives its players). Starts after won chapters 1 to 19 with their rewards, plays 20-1 to 20-9 with the rules, takes the rewards, puts on gear, calls the Lantern, repeats a lost stage.
 *   node tools/camp20.js                     60 campaigns for weak, normal, good and idle, 2 processes
 *   --runs N   --procs N   --seed N   --players weak,normal,good,idle   --stage 4-4 (prints only this one)   --full (each stage again with four heroes)
 *   --jump 4-9   only this stage, the stages before it are won without a fight
 *   --nohelp     without the help after a lost fight (options.lost)
 *   --sizes  each stage with 1, 2, 3 and 4 heroes at the level of the stage
 *   --set "few.hp.1=0.4"   other numbers without a change of the engine */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const DIR = path.join(__dirname, '..');
const HZ = require(path.join(DIR, 'engine.js')), STG = require(path.join(DIR, 'stages20.js')), RULES = require(path.join(DIR, 'rules20.js')), SIM = require(path.join(DIR, 'sim.js'));
const C = require('../core.js'), DATA = require('./data_node.js').load({ HZ });
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : isNaN(+process.argv[i + 1]) ? process.argv[i + 1] : +process.argv[i + 1]; };
const READY = ['brisa', 'teo', 'otta', 'ilo', 'marit', 'eppie', 'lemuel', 'lindy', 'oatie', 'ogden', 'orso', 'quinta', 'radek', 'leander'];
const IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '20-' + n), CH1 = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19'].flatMap(k => IDS.map(i => k + i.slice(2))), over = arg('set', '');
if (over) for (const kv of String(over).split(';')) { const [k, v] = kv.split('='); let o = HZ.B; const q = k.split('.'); while (q.length > 1) o = o[q.shift()]; o[q[0]] = JSON.parse(v); }
const { Player: Player19 } = require('./camp19.js');
C.init(Object.assign({}, DATA, { ready: READY, lastStage: '20-9', stages: STG.all() }));

const JUMP = String(arg('jump', '') || '');
const KNOW = { weak: 0.55, normal: 0.9, good: 1, idle: 0 }, hyp19 = Math.hypot, clamp19 = (v, a, b) => v < a ? a : v > b ? b : v;
/* the new ideas of chapter 20, as a finger would do them. Each one only when this player has seen it (know) */
class Player20 extends Player19 {
  quick() {
    const g = this.g, T = g.team, ready = this.now > (this.at18 || 0);
    /* 20-5: out of the lane when the hook comes */
    const HK = this.all('hook20', q => q.state === 'warns' || q.state === 'runs' && (T.x - q.x) * q.dir > 0)[0]; if (HK && ready && T.y > 2.4 && T.y < 5.1 && this.answer('hook' + HK.n, 0.5 + 0.8 * this.know, 0.2)) return this.go18(T.x, T.y > 3.75 ? 5.8 : 1.7, 1);
    /* 20-8: between Quenby and the one who aims, the front to him */
    const AI = this.thing('aim20', 'aims'); if (AI && AI.t > 0.25 && !AI.ok && this.answer('aim' + Math.round((g.t - AI.t) * 2), 0.4 + 0.55 * this.know, 0.2)) { this.decide(); super.touch({ type: 'hull', x: AI.fx + (AI.x - AI.fx) * 0.35, y: Math.max(1.3, AI.fy + (AI.y - AI.fy) * 0.35), dir: Math.atan2(AI.y - AI.fy, AI.x - AI.fx) }); return true; }
    /* 20-6: the nail shines */
    const NA = this.thing('nail20', 'shines'); if (NA && NA.t > 0.3 && this.answer('nail' + Math.round((g.t - NA.t) * 2), 0.35 + 0.6 * this.know, 0.3)) { this.decide(); super.touch({ type: 'go', x: NA.x, y: NA.y }); return true; }
    /* 20-9: on the wire, the front to her */
    const WI = this.thing('wire20', 'jumps'), K = WI && this.foe('winch_queen'); if (K && K.star && this.answer('wire' + Math.round((g.t - WI.t) * 2), 0.35 + 0.6 * this.know, 0.15)) { this.decide(); const x = clamp19(T.x, WI.x0 + 1, WI.x1 - 2), k = (x - WI.x0) / (WI.x1 - WI.x0), y = WI.y0 + (WI.y1 - WI.y0) * k; super.touch({ type: 'hull', x, y, dir: Math.atan2(K.y - y, K.x - x) }); return true; }
    const PU = this.thing('pull20'); if (PU && this.r() < 0.02) { super.touch({ type: 'go', x: PU.x, y: PU.y }); return true; }
    return super.quick();
  }
  goal() {
    const g = this.g, T = g.team, calm = !g.reds.length && !g.enemies.some(e => e.star), ready = this.now > (this.at18 || 0) && !T.moving, key = n => n + Math.floor(this.now / 6); if (!ready) return super.goal();
    /* 20-1: to an iron rib */
    if (this.thing('belt20') && g.phase === 'fight' && calm && !this.all('rib20', q => q.on).length && this.aware(key('rib'))) { const RI = this.all('rib20', q => q.x > g.ground.x0 + 5 && q.x < g.ground.x1 - 3).sort((a, b) => hyp19(a.x - T.x - 3, a.y - T.y) - hyp19(b.x - T.x - 3, b.y - T.y))[0]; if (RI) { this.go18(RI.x, RI.y < 3.8 ? RI.y + 0.95 : RI.y - 0.95, 1 + Math.abs(RI.x - T.x) / 2.6); return; } }
    /* 20-2: to a bale when it is calm */
    const BA = g.phase === 'fight' && this.all('bale20', q => q.state !== 'out' && q.place === g.wave - 1).sort((a, b) => hyp19(a.x - T.x, a.y - T.y) - hyp19(b.x - T.x, b.y - T.y))[0]; if (BA && calm && (g.enemies.filter(e => !e.dead).length < 3 || this.aware(key('bale')))) { if (hyp19(BA.x - T.x, BA.y - T.y) > 2) { this.go18(BA.x, BA.y < 3.8 ? BA.y + 1.5 : BA.y - 1.5, 0.6 + hyp19(BA.x - T.x, BA.y - T.y) / 4.2); return; } this.block12(1); return; }
    /* 20-3: to the old voice */
    const VO = this.thing('voice20', 'sounds'); if (VO && this.aware('voice' + VO.n)) { if (hyp19(VO.x - T.x, VO.y - T.y) > 1.7) { this.go18(VO.x, VO.y, 0.4 + hyp19(VO.x - T.x, VO.y - T.y) / 4.2); return; } this.block12(0.6); return; }
    /* 20-4: the honest gauge */
    const DI = g.phase === 'fight' && this.all('dial20', q => q.state === 'shows' && q.place === g.wave - 1); if (DI && DI.length && calm && DI[0].t > 1.2 && this.r() < 0.35) { const real = DI.find(q => q.real), other = DI.find(q => !q.real), d = this.aware('dial' + Math.round(DI[0].t < 4 ? (g.t - DI[0].t) : g.t / 5)) || g.enemies.filter(e => !e.dead).length < 1 && this.r() < 0.8 ? real : this.r() < 0.12 ? other : null; if (d) { this.decide(); super.touch({ type: 'go', x: d.x, y: d.y }); this.at18 = this.now + 0.6 + Math.abs(d.x - T.x) / 4.2; return; } }
    /* 20-7: beside Ilo */
    const IL = this.thing('ilo20'); if (IL && IL.state !== 'done' && calm && this.aware(key('ilo'))) { const b = g.enemies.filter(e => !e.dead && !e.enter && hyp19(e.x - IL.x, e.y - IL.y) < 5).sort((p, q) => hyp19(p.x - IL.x, p.y - IL.y) - hyp19(q.x - IL.x, q.y - IL.y))[0], sx = b ? Math.sign(b.x - IL.x) || 1 : 0; if (hyp19(IL.x + sx - T.x, IL.y + 0.5 - T.y) > 1.3) { this.go18(IL.x + sx, IL.y + 0.5, 0.7); return; } this.block12(0.5); return; }
    /* 20-9: she turns: close to her. On the wire while she waits */
    const Q = this.foe('winch_queen'); if (Q && calm && g.phase === 'fight' && Q.x - T.x > 6.5 && this.aware(key('near'))) { this.go18(Q.x - 3.4, Q.y + 0.6, 0.9); return; }
    super.goal();
  }
}
const RULES_ = globalThis.HZR11;
function fight(q, who, seed) {
  const g = HZ.fight(Object.assign({}, q.options, { rule: RULES[q.stageId], seed })), b = new Player20(g, SIM.PLAYER[who], seed % 1000003 + 77, q, KNOW[who]), cap = 60 * 600; let n = 0, wait = 0, bad = null; const say = [];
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
module.exports = { C, HZ, RULES, STG, Player: Player20, fight, campaign, IDS };
