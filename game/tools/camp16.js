#!/usr/bin/env node
/* Horizons: chapter 16 as a campaign (as camp15.js, which gives its players). Starts after won chapters 1 to 15 with their rewards, plays 16-1 to 16-9 with the rules, takes the rewards, puts on gear, calls the Lantern, repeats a lost stage.
 *   node tools/camp16.js                     60 campaigns for weak, normal, good and idle, 2 processes
 *   --runs N   --procs N   --seed N   --players weak,normal,good,idle   --stage 4-4 (prints only this one)   --full (each stage again with four heroes)
 *   --jump 4-9   only this stage, the stages before it are won without a fight
 *   --nohelp     without the help after a lost fight (options.lost)
 *   --sizes  each stage with 1, 2, 3 and 4 heroes at the level of the stage
 *   --set "few.hp.1=0.4"   other numbers without a change of the engine */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const DIR = path.join(__dirname, '..');
const HZ = require(path.join(DIR, 'engine.js')), STG = require(path.join(DIR, 'stages16.js')), RULES = require(path.join(DIR, 'rules16.js')), SIM = require(path.join(DIR, 'sim.js'));
const C = require('../core.js'), DATA = require('./data_node.js').load({ HZ });
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : isNaN(+process.argv[i + 1]) ? process.argv[i + 1] : +process.argv[i + 1]; };
const READY = ['brisa', 'teo', 'otta', 'ilo', 'marit', 'eppie', 'lemuel', 'lindy', 'oatie', 'ogden', 'orso', 'quinta', 'radek', 'leander'];
const IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '16-' + n), CH1 = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15'].flatMap(k => IDS.map(i => k + i.slice(2))), over = arg('set', '');
if (over) for (const kv of String(over).split(';')) { const [k, v] = kv.split('='); let o = HZ.B; const q = k.split('.'); while (q.length > 1) o = o[q.shift()]; o[q[0]] = JSON.parse(v); }
const { Player: Player15 } = require('./camp15.js');
C.init(Object.assign({}, DATA, { ready: READY, lastStage: '16-9', stages: STG.all() }));

const JUMP = String(arg('jump', '') || '');
const KNOW = { weak: 0.55, normal: 0.9, good: 1, idle: 0 }, hyp16 = Math.hypot;
/* the new ideas of chapter 16, as a finger would do them. Each one only when this player has seen it (know) */
class Player16 extends Player15 {
  go16(x, y, wait) { const g = this.g; this.at16 = this.now + (wait || 0.8); this.decide(); super.touch({ type: 'go', x: clamp16(x, g.ground.x0 + 0.6, g.ground.x1 - 0.6), y: clamp16(y, 1, 6.7) }); this.block12(0.5); return true; }
  quick() {
    const g = this.g, T = g.team, p = this.p, ready = this.now > (this.at16 || 0);
    /* 16-4: out from under the icicle */
    const I = this.all('ice16', q => q.state === 'shakes' && hyp16(T.x - q.x, T.y - q.y) < q.r + 1)[0]; if (I && ready && this.answer('ice' + I.n, 0.5 + 0.5 * this.know)) return this.go16(T.x < I.x ? I.x - 3 : I.x + 3, T.y, 0.7);
    /* 16-7: into a gap between two stripes */
    const L = this.all('stripe16', q => q.state === 'drawn'); if (L.length && ready && this.answer('stripe' + Math.round(L[0].x * 9), 0.45 + 0.5 * this.know)) { const bad = x => L.some(q => Math.abs(q.x - x) < q.w / 2 + 0.6); if (bad(T.x)) for (const d of [2.5, -2.5]) if (!bad(T.x + d) && T.x + d > g.ground.x0 + 1 && T.x + d < g.ground.x1 - 1) return this.go16(T.x + d, T.y, 1); }
    const N = this.thing('noise16'); if (N && N.k > 0.52 && this.aware('noise')) this.quiet15 = this.now + 0.4;
    /* 16-8: into the hole in the wall, and stay there */
    const P = this.thing('plough16'); if (P && P.state !== 'away') { const q = this.all('niche16').find(z => z.n === P.at); if (q && this.answer('plough' + Math.round((g.t - P.t) * 2 + (P.state === 'drives' ? 0 : 0)), 0.55 + 0.45 * this.know) || this.in16) { const z = q || this.in16; this.in16 = z; if (hyp16(T.x - z.x, T.y - 1.35) > 0.7 && ready) return this.go16(z.x, 1.35, 0.6); this.block12(0.4); if (hyp16(T.x - z.x, T.y - 1.35) <= 0.7) return true; } } else this.in16 = null;
    /* 16-6: skills wait for its face */
    const K = g.enemies.find(e => e.kind === 'cold_shoulder' && !e.dead); if (K && K.pose === 'back' && g.sp < 9 && this.aware('back')) this.quiet15 = this.now + 0.3;
    /* 16-3: a seat. Stand still beside it */
    const S9 = g.enemies.find(e => e.kind === 'still_nine' && !e.dead); if (S9 && g.phase === 'fight' && !(S9.stumble > 0) && !g.reds.length && this.aware('seat' + Math.floor(this.now / 9)) && !(S9.sat > g.t - 1) && hyp16(S9.x - T.x, S9.y - T.y) < 7) { if (!T.moving && !T.approach) { this.block12(0.5); return true; } if (ready) return this.go16(T.x + 0.1, T.y, 1.1); }
    return super.quick();
  }
  touch(o) { if (o && o.type === 'ult') { const N = this.thing('noise16'); if (N && N.k > 0.6 && this.aware('noise')) return { ok: false, why: 'noise' }; } return super.touch(o); }
  goal() {
    const g = this.g, T = g.team, p = this.p, calm = !g.reds.length && !g.enemies.some(e => e.star), ready = this.now > (this.at16 || 0) && !T.moving;
    if (!ready) return super.goal();
    /* 16-2: the logs */
    const LO = this.all('log16', q => q.state === 'lies'), H = this.all('log16', q => q.state === 'held').length; if (LO.length && calm && H < 3 && this.aware('logs')) { const q = LO.filter(z => z.x > g.ground.x0 + 0.5 && z.x < g.ground.x1 - 0.5 && Math.abs(z.x - T.x) < 14).sort((a, b) => Math.abs(a.x - T.x) - Math.abs(b.x - T.x))[0], up = g.enemies.filter(e => !e.dead && e.awake).length; if (q && (up < 2 || Math.abs(q.x - T.x) < 5)) { this.go16(q.x, q.y + 0.2, 0.6 + hyp16(q.x - T.x, q.y - T.y) / 4.2); return; } }
    /* 16-3: in front of a pole */
    const K = g.enemies.find(e => e.kind === 'still_nine' && !e.dead && !e.enter), PO = this.all('pole16', q => q.state === 'stands'); if (K && PO.length && calm && this.know > 0.4 && this.aware('pole' + Math.floor(this.now / 8)) && !(K.stumble > 0)) { const q = PO.sort((a, b) => hyp16(a.x - T.x, a.y - T.y) - hyp16(b.x - T.x, b.y - T.y))[0], dx = K.x - q.x, dy = K.y - q.y, d = Math.max(0.1, hyp16(dx, dy)); if (hyp16(T.x - q.x, T.y - q.y) > 2.2) { this.go16(q.x + dx / d * 1.4, q.y + dy / d * 1.4, 1.4); return; } }
    /* 16-5: whoever eats gets a tap */
    const PT = this.thing('pot16', 'cooks'); if (PT && PT.eats && this.aware('eats' + Math.floor(this.now / 5))) { const e = g.enemies.filter(z => !z.dead && z.awake && !z.enter && hyp16(z.x - PT.x, z.y - PT.y) < 1.9 && !(z.angry16 > g.t))[0]; if (e) { this.at16 = this.now + 1.2; this.decide(); super.touch({ type: 'focus', id: e.id }); return; } }
    /* 16-9: the chocks */
    const CH = this.thing('chocks16', 'hangs'); if (CH && CH.tap && calm && this.aware('chock' + Math.floor(this.now / 9)) && hyp16(T.x - CH.x, T.y - 1.6) > 1.3) { this.go16(CH.x, 1.6, 0.8 + hyp16(CH.x - T.x, 1.6 - T.y) / 4); return; }
    super.goal();
  }
}
const clamp16 = (v, a, b) => v < a ? a : v > b ? b : v;
const RULES_ = globalThis.HZR11;
function fight(q, who, seed) {
  const g = HZ.fight(Object.assign({}, q.options, { rule: RULES[q.stageId], seed })), b = new Player16(g, SIM.PLAYER[who], seed % 1000003 + 77, q, KNOW[who]), cap = 60 * 600; let n = 0, wait = 0, bad = null; const say = [];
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
module.exports = { C, HZ, RULES, STG, Player: Player16, fight, campaign, IDS };
