#!/usr/bin/env node
/* Plays every step of every material stage, with the small rules, gear and levels of a real campaign.
 *   node tools/farm_test.js [--runs 40] [--only loose_ends] [--step 1] [--players weak,normal,good] [--at fit|open|both (fit)] [--procs 2] [--set key=number] [--plus 2] [--ease 0.7]
 * plus: heroes so many levels above the step (only at fit, for all steps). ease: attack of all enemies x
 * at open: the heroes as they are when the step opens (one win of each stage, no material stage, best gear).
 * at fit : the same party, but nobody is below the level of the step ("the level that belongs to it"). Step 1 is always played as it opens.
 * The players are those of sim.js. FBot adds what a finger does for the small rule. see = how often the player answers a thing of the rule. */
const path = require('path'), cp = require('child_process'), G = path.join(__dirname, '..'), HZ = require(path.join(G, 'engine.js')); globalThis.HZ = HZ;
const S9 = require(path.join(G, 'sim.js')), C = require(path.join(G, 'core.js')), R = require(path.join(G, 'farmrules.js'));
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : isNaN(+process.argv[i + 1]) ? process.argv[i + 1] : +process.argv[i + 1]; };
const D = require('./data_node.js').load({ HZ, lastStage: '25-9', ready: ['brisa', 'teo', 'otta', 'marit', 'ilo', 'pip', 'orso', 'edda', 'eppie', 'lindy', 'oatie', 'ogden', 'quinta', 'radek', 'lemuel'] }); R.fix(D.farm); C.init(D);
const FARM = D.farm, SEE = { weak: 0.35, normal: 0.7, good: 0.95, auto: 0, idle: 0 };
if (arg('set', '')) for (const kv of String(arg('set', '')).split(',')) { const [k, v] = kv.split('='); for (const f of FARM) if (!arg('only', '') || f.id === arg('only', '')) f.rule.v[k] = JSON.parse(v); }

const PLUS = arg('plus', 0); R.ease = arg('ease', R.ease);

/* ------------------------------------------------------------ the campaign: the save right after each stage */
const SAVE = {};
{ const need = new Set(FARM.flatMap(f => f.steps.map(s => s.open || f.open))); const S = C.newGame(12345);
  for (let c = 1; c <= 3; c++) for (let n = 1; n <= 9; n++) {
    const id = c + '-' + n; C.finish(S, id, { won: true, sec: 80, stars: [1, 1, n % 2] }); while (S.choose.length) C.chooseGift(S, C.chooseList(S.choose[0], S)[0]);
    if (id === '1-4' || id === '1-9' || id === '2-9') { if (S.wicks) C.callLantern(S, Math.min(10, S.wicks)); C.pullSeen(S); if (S.floats) C.pullNet(S, Math.min(10, S.floats)); C.pullSeen(S); }
    if (!S.party[3] && Object.keys(S.heroes).length > 3) { const b = C.bestParty(S, id), h = b.party && b.party.find(x => x && !S.party.includes(x)) || Object.keys(S.heroes).find(x => !S.party.includes(x)); if (h) C.setPlace(S, S.party.indexOf(null), h); }
    for (const h of S.party.filter(Boolean)) { C.wearBest(S, h); for (const s of ['weapon', 'armour']) if (S.heroes[h].gear[s]) C.levelUp(S, S.heroes[h].gear[s], 1); }
    if (need.has(id)) SAVE[id] = C.save(S);
  } }
function options(f, s, at, seed) {
  const S = C.load(SAVE[s.open || f.open]).S; S.seen = S.seen || {}; for (const q of f.steps) if (q.n < s.n) (S.farm[f.id] = S.farm[f.id] || {})[q.n] = { stars: [1, 1, 1], clears: 1, best: 50 };
  if (at === 'fit') for (const h of S.party.filter(Boolean)) S.heroes[h].lv = Math.max(S.heroes[h].lv, s.level) + PLUS;
  const U = C.farmSetup(S, f.id, s.n); if (!U.ok) throw new Error(f.id + ' ' + s.n + ': ' + U.why); R.prepare(U, f); U.options.seed = seed; return U.options;
}

/* ------------------------------------------------------------ the finger for the small rules */
class FBot extends S9.Bot {
  constructor(g, p, seed, see) { super(g, p, seed); this.see = see; this.saw = new Map(); }
  /* the same as in sim.js, but the finger knows that the middle of the team stays away from the edges of the band */
  out(margin) {
    const g = this.g, T = g.team; let best = null, bv = 1e9;
    for (let i = 0; i < 20; i++) for (let d = 1; d <= 6.5; d += 0.55) {
      const a = i / 20 * 2 * Math.PI, q = { x: T.x + Math.cos(a) * d, y: T.y + Math.sin(a) * d }; if (!g.ground.inside(q.x, q.y)) continue; g.ground.keepTeam(q); const l = Math.hypot(q.x - T.x, q.y - T.y); if (l < 0.8) continue; let v = l; const dir = Math.atan2(q.y - T.y, q.x - T.x);
      for (const h of g.heroes) if (!h.down) { const pl = HZ.B.team.places[h.place]; if (g._inRed(q.x + Math.cos(dir) * pl[0] - Math.sin(dir) * pl[1], q.y + Math.sin(dir) * pl[0] + Math.cos(dir) * pl[1], margin)) v += 5; }
      for (const e of g.enemies) if (!e.dead && Math.hypot(e.x - q.x, e.y - q.y) < e.r + 1.4) v += 1.5; if (v < bv) { bv = v; best = q; }
    } return best;
  }
  step() { if (!this.chore()) return super.step(); this.now += 1 / 60; }
  chore() {
    const g = this.g, p = this.p, T = g.team, id = g.R && g.R.id; if (!this.see || this.act || this.now < this.free || g.cut || g.result || g.phase !== 'fight') return false;
    if (g.reds.length || g.enemies.some(e => e.star) || this.todo.length) return false;
    const want = (key, late) => { let q = this.saw.get(key); if (!q) this.saw.set(key, q = { yes: this.r() < this.see, t: this.now + Math.max(0.2, p.react + this.n() * p.rsd) + (late || 0) }); return q.yes && !q.done && this.now >= q.t ? q : null; };
    const go = (x, y) => { this.decide(); this.touch({ type: 'go', x: x + this.n() * p.off * 0.6, y: y + this.n() * p.off * 0.6 }); this.focusAt = Math.max(this.focusAt, this.now + Math.hypot(x - T.x, y - T.y) / 4.4); };
    if (id === 'coils') { for (const q of g.things) if (q.kind === 'ring' && q.state === 'lies') { if (!q.key) q.key = 'r' + (this.key = (this.key || 0) + 1); const w = want(q.key); if (w && 6 - q.t > Math.hypot(q.x - T.x, q.y - T.y) / 4.4) { w.done = true; go(q.x, q.y); return true; } } }
    if (id === 'thieves') { const e = g.enemies.find(q => q.shine && !q.dead); if (e && T.focus !== e.id) { const w = want('g' + e.id); if (w) { w.done = true; this.decide(); this.lastFocus = this.now + 3; this.touch({ type: 'focus', id: e.id }); return true; } } }
    if (id === 'chalk') { const c = g.things.find(q => q.kind === 'chalk' && q.state === 'gold'); if (c) { const k = 'c' + c.x.toFixed(2), w = want(k); if (w) { w.done = true; this.stay = this.now + c.max - c.t; if (Math.hypot(c.x - T.x, c.y - T.y) > 1.5) { go(c.x, c.y); return true; } } if (this.now < (this.stay || 0)) this.focusAt = Math.max(this.focusAt, this.now + 0.3); } }
    return false;
  }
}
function play(j) {
  const f = FARM.find(x => x.id === j.id), s = f.steps.find(x => x.n === j.n), g = HZ.fight(options(f, s, j.at, j.seed)), p = Object.assign({}, S9.PLAYER[j.pl]); if (j.pl === 'auto') g.auto = true;
  const b = new FBot(g, p, j.seed + 77, SEE[j.pl]); let n = 0; while (!g.result && n < 60 * 400) { b.step(); g.step(); g.events.length = 0; n++; }
  const r = g.result; return { won: r && r.won ? 1 : 0, end: !r, sec: n / 60, falls: g.stat.falls, use: f.rule.id === 'thieves' ? g.R.purses : g.R.goal.n, bad: g.R.goal.n, s2: r ? r.list[1] : 0, s3: r ? r.list[2] : 0, stars: g.stat.stars, hp: g.heroes.reduce((a, h) => a + (h.down ? 0 : h.hp / h.hpMax), 0) / g.heroes.length };
}
function jobs() {
  const J = [], at = arg('at', 'fit'), P = String(arg('players', 'weak,normal,good')).split(','), N = arg('runs', 40);
  for (const f of FARM) if (!arg('only', '') || f.id === arg('only', '')) for (const s of f.steps) if (!arg('step', 0) || s.n === arg('step', 0)) for (const a of at === 'both' ? (s.n === 1 ? ['open'] : ['open', 'fit']) : [s.n === 1 && !PLUS ? 'open' : at]) for (const pl of P) for (let i = 0; i < N; i++) J.push({ id: f.id, n: s.n, at: a, pl, seed: 101 + i * 7919 });
  return J;
}
module.exports = { play, options, FBot, SEE, FARM, SAVE, C };
if (require.main === module) {
  if (process.env.FT) { const [a, b] = process.env.FT.split('/').map(Number), J = jobs(), out = []; for (let i = a; i < J.length; i += b) out.push([i, play(J[i])]); process.send(out, () => process.exit(0)); }
  else {
    const N = Math.min(2, arg('procs', 2)), J = jobs(), all = []; let done = 0; const t0 = process.hrtime.bigint();
    for (let i = 0; i < N; i++) { const c = cp.fork(__filename, process.argv.slice(2), { env: Object.assign({}, process.env, { FT: i + '/' + N }) }); c.on('message', m => { for (const [k, r] of m) all[k] = r; }); c.on('exit', code => { if (code) console.error('process failed', code); if (++done === N) report(); }); }
    const report = () => {
      const M = new Map(); J.forEach((j, i) => { const k = [j.id, j.n, j.at].join('|'); if (!M.has(k)) M.set(k, {}); const q = M.get(k); (q[j.pl] = q[j.pl] || []).push(all[i]); });
      const m = (r, k) => r.reduce((a, x) => a + x[k], 0) / (r.length || 1), pc = v => Math.round(100 * v) + '%';
      console.log('| Stage, step | Heroes | Player | Wins | Seconds | Falls | Rule used | Star 2 | Star 3 | White stars | Health left |\n|---|---|---|---|---|---|---|---|---|---|---|');
      for (const [k, q] of M) { const [id, n, at] = k.split('|'), S = C.load(SAVE[(f => f.steps[n - 1].open || f.open)(FARM.find(f => f.id === id))]).S, L = FARM.find(f => f.id === id).steps[n - 1].level, lv = S.party.filter(Boolean).map(h => at === 'fit' ? Math.max(L, S.heroes[h].lv) + PLUS : S.heroes[h].lv).join(' ');
        for (const pl in q) { const r = q[pl].filter(Boolean), w = r.filter(x => x.won); console.log(`| ${id} ${n} (L${L}) | ${at} ${lv} | ${pl} | ${pc(m(r, 'won'))} | ${m(w, 'sec').toFixed(0)} | ${m(r, 'falls').toFixed(1)} | ${m(r, 'use').toFixed(1)} | ${pc(m(w, 's2'))} | ${pc(m(w, 's3'))} | ${m(r, 'stars').toFixed(1)} | ${pc(m(w, 'hp'))} |`); } }
      console.log(`\n${all.length} fights in ${(Number(process.hrtime.bigint() - t0) / 1e9).toFixed(0)} s, without an end: ${all.filter(x => x && x.end).length}`);
    };
  }
}
