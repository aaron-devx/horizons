#!/usr/bin/env node
/* Horizons: chapter 19 as a campaign (as camp18.js, which gives its players). Starts after won chapters 1 to 18 with their rewards, plays 19-1 to 19-9 with the rules, takes the rewards, puts on gear, calls the Lantern, repeats a lost stage.
 *   node tools/camp19.js                     60 campaigns for weak, normal, good and idle, 2 processes
 *   --runs N   --procs N   --seed N   --players weak,normal,good,idle   --stage 4-4 (prints only this one)   --full (each stage again with four heroes)
 *   --jump 4-9   only this stage, the stages before it are won without a fight
 *   --nohelp     without the help after a lost fight (options.lost)
 *   --sizes  each stage with 1, 2, 3 and 4 heroes at the level of the stage
 *   --set "few.hp.1=0.4"   other numbers without a change of the engine */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const DIR = path.join(__dirname, '..');
const HZ = require(path.join(DIR, 'engine.js')), STG = require(path.join(DIR, 'stages19.js')), RULES = require(path.join(DIR, 'rules19.js')), SIM = require(path.join(DIR, 'sim.js'));
const C = require('../core.js'), DATA = require('./data_node.js').load({ HZ });
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : isNaN(+process.argv[i + 1]) ? process.argv[i + 1] : +process.argv[i + 1]; };
const READY = ['brisa', 'teo', 'otta', 'ilo', 'marit', 'eppie', 'lemuel', 'lindy', 'oatie', 'ogden', 'orso', 'quinta', 'radek', 'leander'];
const IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '19-' + n), CH1 = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18'].flatMap(k => IDS.map(i => k + i.slice(2))), over = arg('set', '');
if (over) for (const kv of String(over).split(';')) { const [k, v] = kv.split('='); let o = HZ.B; const q = k.split('.'); while (q.length > 1) o = o[q.shift()]; o[q[0]] = JSON.parse(v); }
const { Player: Player18 } = require('./camp18.js');
C.init(Object.assign({}, DATA, { ready: READY, lastStage: '19-9', stages: STG.all() }));

const JUMP = String(arg('jump', '') || '');
const KNOW = { weak: 0.55, normal: 0.9, good: 1, idle: 0 }, hyp19 = Math.hypot, clamp19 = (v, a, b) => v < a ? a : v > b ? b : v;
/* the new ideas of chapter 19, as a finger would do them. Each one only when this player has seen it (know) */
class Player19 extends Player18 {
  /* 19-8: no skill beside a bed */
  touch(o, cost) {
    if ((o.type === 'skill' || o.type === 'ult') && this.g.stage.id === '19-8') { const h = this.g.heroes[o.hero], r = o.type === 'ult' ? 3.8 : 2.95; if (h && this.all('bed19', q => q.state !== 'up' && hyp19(q.x - h.x, q.y - h.y) < r).length && this.aware('loud' + Math.floor(this.now / 15))) return { ok: false }; }
    return super.touch(o, cost);
  }
  quick() {
    const g = this.g, T = g.team, ready = this.now > (this.at18 || 0);
    /* 19-1: the carriers go to the other side */
    const PO = this.thing('pot19'), IC = PO && this.thing('icicle19', 'hangs'), GU = PO && this.thing('gust19', 'warns'), th = IC || GU; if (th && (IC ? !PO.lane && Math.abs(PO.x - IC.x) < 13 : PO.lane) && this.answer('pot' + Math.round((g.t - th.t) * 2), 0.35 + 0.6 * this.know, 0.2)) { this.decide(); super.touch({ type: 'go', x: PO.x, y: PO.y - 0.4 }); return true; }
    /* 19-2: a plate rings under the team */
    const RI = this.all('plate19', q => q.state === 'rings' && Math.abs(T.x - q.x) < 2.2 && Math.abs(T.y - q.y) < 1.3)[0]; if (RI && ready && !T.moving && this.answer('ring' + Math.round((g.t - RI.t) * 2), 0.4 + 0.55 * this.know)) { const X = this.all('cross19', q => Math.abs(q.x - T.x) < 7 && q.x > g.ground.x0 + 1 && q.x < g.ground.x1 - 1).sort((a, b) => hyp19(a.x - T.x, a.y - T.y) - hyp19(b.x - T.x, b.y - T.y))[0]; if (X) return this.go18(X.x, X.y, 1); return this.go18(RI.x + (T.x > RI.x ? 3.2 : -3.2), T.y, 1); }
    /* 19-7: to the nearest rein before the floor leans */
    const LE = this.thing('lean19', 'warns'), RE = LE && this.all('rein19', q => q.state === 'tight' && g.place && Math.abs(q.x - g.place.x) < 13).sort((a, b) => hyp19(a.x - T.x, a.y - T.y) - hyp19(b.x - T.x, b.y - T.y))[0]; if (RE && ready && hyp19(RE.x - T.x, RE.y - T.y) > 1.8 && this.answer('rein' + Math.round((g.t - LE.t) * 2), 0.35 + 0.6 * this.know)) return this.go18(RE.x + (T.x > RE.x ? 0.9 : -0.9), RE.y + (RE.y < 3.7 ? 0.8 : -0.7), 1.2);
    if (this.thing('lean19', 'leans') && this.all('rein19', q => q.hold).length) { this.block12(0.5); return false; }
    /* 19-9: between the blades when the bolt shines */
    const BO = this.thing('bolt19', 'shines'); if (BO && ready && Math.abs(T.x - BO.x) > 4 && this.answer('bolt' + Math.round((g.t - BO.t) * 2), 0.4 + 0.55 * this.know)) return this.go18(BO.x + (T.x > BO.x ? 2 : -2), 3.4, 0.9);
    return super.quick();
  }
  goal() {
    const g = this.g, T = g.team, calm = !g.reds.length && !g.enemies.some(e => e.star), ready = this.now > (this.at18 || 0) && !T.moving, key = n => n + Math.floor(this.now / 6); if (!ready) return super.goal();
    /* 19-3: a tub on the floor, then behind the ice */
    const K = this.foe('thin_wheel'), TU = K && this.all('tub19', q => q.state === 'full').sort((a, b) => hyp19(a.x - T.x, a.y - T.y) - hyp19(b.x - T.x, b.y - T.y))[0], IC = K && this.all('ice19')[0]; if (K && calm && !(K.stumble > 0.5)) { if (!IC && TU && this.aware('tub' + Math.floor(this.now / 9))) { this.go18(TU.x, TU.y, 1 + hyp19(T.x - TU.x, T.y - TU.y) / 4); return; } if (IC && this.aware(key('ice'))) { const s = K.x > IC.x ? -1 : 1, x = clamp19(IC.x + s * 4.4, g.ground.x0 + 1.5, g.ground.x1 - 1.5); if (Math.abs(T.x - x) > 1.6 || Math.abs(T.y - IC.y) > 1.2) { this.go18(x, IC.y, 0.8 + Math.abs(T.x - x) / 4.2); return; } this.block12(0.7); return; } }
    /* 19-4: a tub that lies on its side */
    const LO = this.thing('scale19') && this.foe('tiptub', e => e.tub === 'tipped' && e.stumble > 1); if (LO && g.phase === 'fight' && this.aware('load' + LO.id + Math.floor(this.now / 6))) { if (hyp19(LO.x - T.x, LO.y - T.y) > 1.8) { this.go18(LO.x + (T.x > LO.x ? 1.2 : -1.2), LO.y, 0.4 + hyp19(LO.x - T.x, LO.y - T.y) / 4.2); return; } this.block12(0.6); return; }
    /* 19-5: a plate near the team */
    const TI = this.all('tin19', q => q.state === 'lies' && hyp19(q.x - T.x, q.y - T.y) < 6 && q.x > g.ground.x0 + 0.5 && q.x < g.ground.x1 - 0.5).sort((a, b) => hyp19(a.x - T.x, a.y - T.y) - hyp19(b.x - T.x, b.y - T.y))[0]; if (TI && g.phase === 'fight' && calm && this.aware(key('tin'))) { this.go18(TI.x, TI.y, 0.4 + hyp19(TI.x - T.x, TI.y - T.y) / 4.2); return; }
    /* 19-7: when it is calm, to a chain */
    const RE = g.phase === 'fight' && this.all('rein19', q => q.rust && q.state === 'tight' && g.place && Math.abs(q.x - g.place.x) < 13).sort((a, b) => hyp19(a.x - T.x, a.y - T.y) - hyp19(b.x - T.x, b.y - T.y))[0], few = g.enemies.filter(e => !e.dead).length < 2; if (RE && calm && (few || this.aware(key('chain')) && this.r() < 0.4)) { if (hyp19(RE.x - T.x, RE.y - T.y) > 1.8) { this.go18(RE.x + (T.x > RE.x ? 0.9 : -0.9), RE.y + (RE.y < 3.7 ? 0.8 : -0.7), 0.6 + hyp19(RE.x - T.x, RE.y - T.y) / 4.2); return; } this.block12(0.8); return; }
    /* 19-8: back to the middle between the beds */
    if (this.all('bed19').length && calm && (T.y < 2.5 || T.y > 5.2) && this.aware(key('middle'))) { this.go18(T.x, 3.8, 0.7); return; }
    super.goal();
  }
}
const RULES_ = globalThis.HZR11;
function fight(q, who, seed) {
  const g = HZ.fight(Object.assign({}, q.options, { rule: RULES[q.stageId], seed })), b = new Player19(g, SIM.PLAYER[who], seed % 1000003 + 77, q, KNOW[who]), cap = 60 * 600; let n = 0, wait = 0, bad = null; const say = [];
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
module.exports = { C, HZ, RULES, STG, Player: Player19, fight, campaign, IDS };
