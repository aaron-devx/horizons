#!/usr/bin/env node
/* Horizons: chapter 18 as a campaign (as camp17.js, which gives its players). Starts after won chapters 1 to 17 with their rewards, plays 18-1 to 18-9 with the rules, takes the rewards, puts on gear, calls the Lantern, repeats a lost stage.
 *   node tools/camp18.js                     60 campaigns for weak, normal, good and idle, 2 processes
 *   --runs N   --procs N   --seed N   --players weak,normal,good,idle   --stage 4-4 (prints only this one)   --full (each stage again with four heroes)
 *   --jump 4-9   only this stage, the stages before it are won without a fight
 *   --nohelp     without the help after a lost fight (options.lost)
 *   --sizes  each stage with 1, 2, 3 and 4 heroes at the level of the stage
 *   --set "few.hp.1=0.4"   other numbers without a change of the engine */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const DIR = path.join(__dirname, '..');
const HZ = require(path.join(DIR, 'engine.js')), STG = require(path.join(DIR, 'stages18.js')), RULES = require(path.join(DIR, 'rules18.js')), SIM = require(path.join(DIR, 'sim.js'));
const C = require('../core.js'), DATA = require('./data_node.js').load({ HZ });
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : isNaN(+process.argv[i + 1]) ? process.argv[i + 1] : +process.argv[i + 1]; };
const READY = ['brisa', 'teo', 'otta', 'ilo', 'marit', 'eppie', 'lemuel', 'lindy', 'oatie', 'ogden', 'orso', 'quinta', 'radek', 'leander'];
const IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '18-' + n), CH1 = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17'].flatMap(k => IDS.map(i => k + i.slice(2))), over = arg('set', '');
if (over) for (const kv of String(over).split(';')) { const [k, v] = kv.split('='); let o = HZ.B; const q = k.split('.'); while (q.length > 1) o = o[q.shift()]; o[q[0]] = JSON.parse(v); }
const { Player: Player17 } = require('./camp17.js');
C.init(Object.assign({}, DATA, { ready: READY, lastStage: '18-9', stages: STG.all() }));

const JUMP = String(arg('jump', '') || '');
const KNOW = { weak: 0.55, normal: 0.9, good: 1, idle: 0 }, hyp18 = Math.hypot, clamp18 = (v, a, b) => v < a ? a : v > b ? b : v;
/* the new ideas of chapter 18, as a finger would do them. Each one only when this player has seen it (know) */
class Player18 extends Player17 {
  go18(x, y, wait) { const g = this.g; this.at18 = this.now + (wait || 0.8); this.decide(); super.touch({ type: 'go', x: clamp18(x, g.ground.x0 + 0.6, g.ground.x1 - 0.6), y: clamp18(y, 1, 6.7) }); this.block12(wait || 0.8); return true; }
  foe(kind, f) { const T = this.g.team; return this.g.enemies.filter(e => e.kind === kind && !e.dead && !e.enter && e.awake && (!f || f(e))).sort((a, b) => hyp18(a.x - T.x, a.y - T.y) - hyp18(b.x - T.x, b.y - T.y))[0]; }
  quick() {
    const g = this.g, T = g.team, ready = this.now > (this.at18 || 0);
    /* 18-3: into the nearest small mould when she lies down */
    const LI = g.reds.find(q => q.a && q.a.name === 'Lie Down Now'); if (LI && this.answer('mould' + Math.round((g.t - LI.t) * 2), 0.45 + 0.5 * this.know)) { const m = this.all('mould18').sort((a, b) => hyp18(a.x - T.x, a.y - T.y) - hyp18(b.x - T.x, b.y - T.y))[0]; if (m) { if (hyp18(m.x - T.x, m.y - T.y) > 0.8) { if (ready) return this.go18(m.x, m.y, 0.9); } else { this.block12(0.4); return true; } } }
    /* a clock counts: a few steps away from it */
    const CL = this.foe('clockstamp', e => e.watch18 > 0.45); if (CL && ready && !T.moving && !g.reds.length && this.answer('clock' + Math.floor(this.now / 3), 0.3 + 0.6 * this.know)) { const s = T.x < CL.x ? -1 : 1, x = T.x + s * 2.4; return this.go18(x > g.ground.x0 + 1.2 && x < g.ground.x1 - 1.2 ? x : CL.x - s * 3.6, clamp18(T.y + (T.y > 3.8 ? -1.2 : 1.2), 1.2, 6.4), 1.1); }
    return super.quick();
  }
  goal() {
    const g = this.g, T = g.team, calm = !g.reds.length && !g.enemies.some(e => e.star), ready = this.now > (this.at18 || 0) && !T.moving, key = n => n + Math.floor(this.now / 6); if (!ready) return super.goal();
    /* a guest is in the oven: hit the stove */
    const HO = this.foe('hobmother', e => e.oven18); if (HO && T.focus !== HO.id && this.aware('oven' + HO.id)) { this.at18 = this.now + 1.4; this.decide(); super.touch({ type: 'focus', id: HO.id }); return; }
    /* 18-4: beside a cold stove */
    const ST = this.all('stove18', q => q.state === 'cold').sort((a, b) => Math.abs(a.x - T.x) - Math.abs(b.x - T.x))[0]; if (ST && this.foe('tosstong') && calm && g.phase === 'fight' && g.place && Math.abs(ST.x - g.place.x) < 12 && this.aware(key('stove'))) { if (Math.abs(T.x - ST.x) > 1.7 || T.y > 3) { this.go18(ST.x, 1.9, 0.7 + Math.abs(T.x - ST.x) / 4.2); return; } this.block12(0.7); return; }
    /* 18-6: the envelope, and the counter */
    const K = this.foe('back_pay'), CO = this.thing('counter18'); if (K && calm && !(K.stumble > 0.6)) { const H = this.all('pay18', q => q.state === 'held')[0], P = this.all('pay18', q => q.state === 'lies').sort((a, b) => hyp18(a.x - T.x, a.y - T.y) - hyp18(b.x - T.x, b.y - T.y))[0]; if (!H && P && this.aware(key('pay'))) { this.go18(P.x, P.y, 0.6 + hyp18(T.x - P.x, T.y - P.y) / 4.2); return; } if (H && K.hp > K.hpMax * 0.16 && this.aware(key('counter'))) { this.go18(CO.x, 2.2, 0.6 + hyp18(T.x - CO.x, T.y - 2.2) / 4.2); return; } }
    /* 18-7: whoever walks to the bowls gets a tap */
    const PO = this.thing('pot18'); if (PO && g.phase === 'fight' && this.aware(key('bowl'))) { const SI = this.all('sitter18', q => q.state === 'sits'), e = g.enemies.filter(z => (z.kind === 'bedbrick' || z.kind === 'tosstong') && !z.dead && z.awake && !z.enter && !(z.angry18 > g.t)).sort((a, b) => hyp18(a.x - PO.x, a.y - PO.y) - hyp18(b.x - PO.x, b.y - PO.y))[0]; if (e && SI.length && T.focus !== e.id) { this.at18 = this.now + 0.9; this.decide(); super.touch({ type: 'focus', id: e.id }); return; } }
    /* 18-8: at the upper side of the belt, so that the stove rides away */
    const B = this.all('belt18', q => q.state === 'runs' && g.place && Math.abs(q.x - g.place.x) < 2), HM = this.foe('hobmother'); if (B.length && HM && calm && this.aware(key('belt'))) { const b = HM.y < 3.8 ? B.find(q => q.dir < 0) : B.find(q => q.dir > 0); if (b) { const x = clamp18(HM.x - b.dir * 3.4, g.ground.x0 + 1.5, g.ground.x1 - 1.5); if (Math.abs(T.x - x) > 1.4 || Math.abs(T.y - b.y) > 1.2) { this.go18(x, b.y, 0.9 + hyp18(T.x - x, T.y - b.y) / 4.2); return; } } }
    /* 18-9: beside anvils that still work, later to the door, else to the machine */
    const O = this.foe('overtime'), A = this.all('anvils18', q => q.state === 'works').sort((a, b) => Math.abs(a.x - T.x) - Math.abs(b.x - T.x))[0], DO = this.thing('bigdoor18'); if (O && calm) { if (!(O.stumble > 0.8) && A && this.aware('anvil' + Math.floor(this.now / 14))) { if (Math.abs(T.x - A.x) > 2 || Math.abs(T.y - 3.8) > 2.6) { this.go18(A.x, 3.8, 0.8 + Math.abs(T.x - A.x) / 4.2); return; } this.block12(0.6); return; } else if (hyp18(T.x - O.x, T.y - O.y) > 5.2) { this.go18(O.x - 3.4, 3.8, 0.8 + Math.abs(T.x - O.x) / 4.4); return; } }
    super.goal();
  }
}
const RULES_ = globalThis.HZR11;
function fight(q, who, seed) {
  const g = HZ.fight(Object.assign({}, q.options, { rule: RULES[q.stageId], seed })), b = new Player18(g, SIM.PLAYER[who], seed % 1000003 + 77, q, KNOW[who]), cap = 60 * 600; let n = 0, wait = 0, bad = null; const say = [];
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
module.exports = { C, HZ, RULES, STG, Player: Player18, fight, campaign, IDS };
