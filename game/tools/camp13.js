#!/usr/bin/env node
/* Horizons: chapter 13 as a campaign (as camp12.js, which gives its players). Starts after won chapters 1 to 12 with their rewards, plays 13-1 to 13-9 with the rules, takes the rewards, puts on gear, calls the Lantern, repeats a lost stage.
 *   node tools/camp13.js                     60 campaigns for weak, normal, good and idle, 2 processes
 *   --runs N   --procs N   --seed N   --players weak,normal,good,idle   --stage 4-4 (prints only this one)   --full (each stage again with four heroes)
 *   --jump 4-9   only this stage, the stages before it are won without a fight
 *   --nohelp     without the help after a lost fight (options.lost)
 *   --sizes  each stage with 1, 2, 3 and 4 heroes at the level of the stage
 *   --set "few.hp.1=0.4"   other numbers without a change of the engine */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const DIR = path.join(__dirname, '..');
const HZ = require(path.join(DIR, 'engine.js')), STG = require(path.join(DIR, 'stages13.js')), RULES = require(path.join(DIR, 'rules13.js')), SIM = require(path.join(DIR, 'sim.js'));
const C = require('../core.js'), DATA = require('./data_node.js').load({ HZ });
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : isNaN(+process.argv[i + 1]) ? process.argv[i + 1] : +process.argv[i + 1]; };
const READY = ['brisa', 'teo', 'otta', 'ilo', 'marit', 'eppie', 'lemuel', 'lindy', 'oatie', 'ogden', 'orso', 'quinta', 'radek', 'leander'];
const IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '13-' + n), CH1 = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'].flatMap(k => IDS.map(i => k + i.slice(2))), over = arg('set', '');
if (over) for (const kv of String(over).split(';')) { const [k, v] = kv.split('='); let o = HZ.B; const q = k.split('.'); while (q.length > 1) o = o[q.shift()]; o[q[0]] = JSON.parse(v); }
const { Player: Player12 } = require('./camp12.js');
C.init(Object.assign({}, DATA, { ready: READY, lastStage: '13-9', stages: STG.all() }));

const JUMP = String(arg('jump', '') || '');
const KNOW = { weak: 0.55, normal: 0.9, good: 1, idle: 0 }, hyp13 = Math.hypot;
/* the new ideas of chapter 13, as a finger would do them. Each one only when this player has seen it (know) */
class Player13 extends Player12 {
  quick() {
    const g = this.g, T = g.team, p = this.p, wise = p.wise > 0.5, free = !g.reds.some(q => hyp13(q.x - T.x, q.y - T.y) < q.r + 0.6), hide = g.enemies.find(e => e.hide13 && !e.dead);
    /* 13-6: it hides behind the team. Nothing turns, nobody walks */
    if (hide && free && this.aware('hide' + Math.floor(this.now / 9)) && this.r() < 0.5 + 0.5 * this.know) { this.block12(0.3); this.nextAt = this.now + 0.12; return true; }
    /* 13-9: the row that shines. When all of them shine, the choir itself */
    const RO = this.all('row13', q => q.state === 'shines'); if (RO.length && this.answer('row' + Math.round((g.t - RO[0].t) * 4), 0.42 + 0.52 * this.know) && this.now > (this.roAt || 0)) { const K = g.enemies.find(e => e.kind === 'held_note'), q = RO.length > 1 && K ? { x: K.x, y: K.y - 1 } : RO[0]; if (!RULES_.faces(T, q.x, q.y)) { this.roAt = this.now + 0.7; this.hull(T.x, T.y, Math.atan2(q.y - T.y, q.x - T.x)); return true; } }
    /* 13-8: the front points up the steps */
    const SW = this.thing('swell13', 'grows'); if (SW && this.answer('swell' + Math.round((g.t - SW.t) * 4), 0.45 + 0.52 * this.know) && this.now > (this.swAt || 0) && !RULES_.faces(T, T.x + 5, T.y)) { this.swAt = this.now + 0.7; this.hull(T.x, T.y, 0); return true; }
    /* 13-7: to Marlo, before he opens his mouth */
    const MA = this.thing('marlo13', 'thinks'); if (MA && free && MA.t > p.react * 0.8 && this.aware('marlo' + Math.round((g.t - MA.t) * 2)) && this.now > (this.mrAt || 0) && hyp13(T.x - MA.x, T.y - MA.y) > 1.3) { this.mrAt = this.now + 0.9; this.decide(); super.touch({ type: 'go', x: MA.x, y: MA.y }); this.block12(1); return true; }
    /* 13-2: out of the place where the lightning comes */
    const BO = this.all('bolt13', q => q.state === 'marks' && hyp13(q.x - T.x, q.y - T.y) < q.r + 0.7)[0]; if (BO && this.aware('bolt' + Math.round((g.t - BO.t) * 2)) && this.now > (this.boAt || 0)) { this.boAt = this.now + 0.8; this.walk(T.x + (T.x > BO.x ? 3 : -3), T.y, 0.3, 0.6); return true; }
    return super.quick();
  }
  goal() {
    const g = this.g, T = g.team, p = this.p, wise = p.wise > 0.5, star = g.enemies.some(e => e.star);
    /* 13-5: remembers the path that the lightning shows */
    const PA = this.thing('path13'); if (PA && PA.state === 'flash' && !this.path && this.now > (this.lookAt || 0)) { this.lookAt = this.now + 0.4; const m = wise ? 0.975 : 0.88; this.path = PA.path.map(v => this.r() < m ? v : Math.floor(this.r() * 3)); this.wrong = PA.wrong; }
    if (PA && g.phase !== 'fight' && PA.state !== 'over' && T.x > PA.from - 6) { if (this.path && this.wrong !== PA.wrong) { this.path = null; return; } if (this.path && !PA.go && this.now > (this.stoneAt || 0)) { this.stoneAt = this.now + 1.1; const i = PA.at + 1; this.decide(); super.touch({ type: 'go', x: i < PA.path.length ? PA.x0 + i * PA.step : PA.to + 2, y: i < PA.path.length ? PA.rows[this.path[i]] : 3.8 }); this.block12(0.8); } if (T.x > PA.from - 3) return; }
    /* 13-2: the nearest warm piece */
    const GL = this.all('glass13', q => q.state === 'warm').sort((a, b) => hyp13(a.x - T.x, a.y - T.y) - hyp13(b.x - T.x, b.y - T.y))[0]; if (GL && !g.reds.length && !(star && wise) && this.now > (this.glAt || 0) && this.aware('glass' + Math.floor(this.now / 6))) { this.glAt = this.now + 0.7 + hyp13(GL.x - T.x, GL.y - T.y) / 4; this.decide(); super.touch({ type: 'go', x: GL.x, y: GL.y }); this.block12(0.9); return; }
    /* 13-4: whoever comes too near to Anselm */
    const AN = this.thing('anselm13', 'listens'); if (AN && g.phase === 'fight') { const e = g.enemies.filter(o => !o.dead && o.awake && !o.enter && (o.at13 > 0 || hyp13(o.x - AN.x, o.y - AN.y) < (wise ? 3 : 1.6))).sort((a, b) => (b.at13 || 0) - (a.at13 || 0))[0]; if (e && T.focus !== e.id && this.now > (this.anAt || 0) && this.aware('an' + Math.floor(this.now / 5))) { this.anAt = this.now + 1; this.decide(); super.touch({ type: 'focus', id: e.id }); this.lastFocus = this.now; return; } if (Math.abs(T.x - AN.x) > 5 && this.now > (this.a2At || 0) && this.aware('an2' + Math.floor(this.now / 9))) { this.a2At = this.now + 2; this.walk(AN.x, 3.4, 0.6, 0.9); return; } }
    super.goal();
  }
}
const RULES_ = globalThis.HZR11;
function fight(q, who, seed) {
  const g = HZ.fight(Object.assign({}, q.options, { rule: RULES[q.stageId], seed })), b = new Player13(g, SIM.PLAYER[who], seed % 1000003 + 77, q, KNOW[who]), cap = 60 * 600; let n = 0, wait = 0, bad = null; const say = [];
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
module.exports = { C, HZ, RULES, STG, Player: Player13, fight, campaign, IDS };
