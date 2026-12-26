#!/usr/bin/env node
/* Horizons: the engine as a simulation. Players of different skill send only orders that a finger could send.
 *   node sim.js test      the test stage            node sim.js chapters  25 chapters, S and SSR gear
 *   node sim.js parties   twelve parties and more   node sim.js heroes    each of the 97 heroes and his pair
 *   node sim.js turning   the same player with and without turning     node check.js 500 1   fights for errors and behaviour
 *   node sim.js careful   the setting "Careful heroes"   node sim.js skills4  the four party skills   node sim.js each  every boss and mini-boss
 *   --runs N  fights for each line     --procs N  processes     --seed N  other fights     --gear S|SSR     --players weak,auto     --kinds mini,boss
 *   --set "enemy.boss.star=0.7;points.others=0.3"  try other numbers without a change of the engine
 */
const fs = require('fs'), path = require('path'), cp = require('child_process'), HZ = require('./engine.js');
const ROOT = path.join(__dirname, '..', 'design'), STG = require('./stages.js'), arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : isNaN(+process.argv[i + 1]) ? process.argv[i + 1] : +process.argv[i + 1]; };
const read = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));

/* ------------------------------------------------------------ the worlds */
const MOB = {}, MINI = [], BOSS = [], CHAP = [];
for (let w = 1; w <= 5; w++) {
  for (const m of read(`world${w}/mobs.json`)) MOB[m.id] = HZ.makeEnemy(m, 'normal');
  for (const m of read(`world${w}/minibosses.json`)) { const e = HZ.makeEnemy(m, 'mini'); e.chapter = m.chapter; e.stage = m.stage; MINI.push(e); }
  for (const m of read(`world${w}/bosses.json`)) { const e = HZ.makeEnemy(m, 'boss'); e.chapter = m.chapter; BOSS.push(e); }
  for (const c of read(`world${w}/chapters.json`)) CHAP.push(c);
}
Object.assign(MOB, HZ.MOBS);
const HERO97 = read('skills/skills97.json'), H = {}; for (const h of HERO97) H[h.id] = HZ.HEROES[h.id] || HZ.makeHero(h);
const byRole = r => HERO97.filter(h => h.role.toLowerCase() === r).map(h => h.id);
const levelOf = (c, s) => 2 * c - 1 + (s <= 4 ? 0 : s <= 8 ? 1 : 2);
const normalStage = (ch, n) => STG.build(ch, CHAP[ch - 1].stages.find(x => x.n === n), levelOf(ch, n), MOB, null, HZ.B);
const bigStage = (e, level) => ({ id: e.id, kind: e.kind, level, len: 48, mobs: MOB, groups: [{ x: 24, w: 22, first: 4.6, list: [[e, 1]] }] });

/* ------------------------------------------------------------ the players
 * react: seconds until the finger moves, star / red: how often the answer is tried, hold + drag: the time of a turn on the glass,
 * err: error of the direction in degrees, off: error of a tap in tiles, skill / ult / focus: waiting time before a tap on something that is ready */
const PLAYER = {
  weak:   { react: 0.62, rsd: 0.16, star: 0.42, red: 0.62, hold: 0.22, drag: 0.50, err: 30, off: 0.7, skill: 2.6, ult: 4.0, focus: 2.2, heal: 0.45, wise: 0.2 },
  normal: { react: 0.42, rsd: 0.09, star: 0.74, red: 0.87, hold: 0.20, drag: 0.32, err: 15, off: 0.4, skill: 1.1, ult: 1.8, focus: 1.0, heal: 0.58, wise: 0.6 },
  good:   { react: 0.30, rsd: 0.05, star: 0.96, red: 0.98, hold: 0.19, drag: 0.22, err: 7, off: 0.2, skill: 0.4, ult: 0.6, focus: 0.45, heal: 0.65, wise: 0.95 },
  auto:   { react: 0.42, rsd: 0.09, star: 0, red: 0, hold: 0.2, drag: 0.3, err: 15, off: 0.4, skill: 1e9, ult: 1e9, focus: 1.0, heal: 0, wise: 0, auto: true, again: 5 },
  idle:   { idle: true, react: 0.5, rsd: 0.1, star: 0, red: 0, focus: 1e9, skill: 1e9, ult: 1e9 }
};
function rng(seed) { let s = (seed * 2654435761 + 12345) >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), s | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
class Bot {
  constructor(g, p, seed) {
    this.g = g; this.p = p; this.r = rng(seed); this.now = 0; this.free = 0; this.todo = []; this.seen = new Set(); this.act = null; this.touches = 0; this.last = 0; this.gaps = []; this.skillAt = 1; this.ultAt = {}; this.focusAt = 0; this.nextAt = 0.8; this.lastDecision = 0;
  }
  n() { return (this.r() + this.r() + this.r() - 1.5) * 1.6; }
  /* two thumbs: the left one moves the team, the right one taps skills. A tap on a skill holds the other thumb back only for a moment */
  touch(o, cost) { const r = this.g.order(o), right = o.type === 'skill' || o.type === 'ult' || o.type === 'party'; this.touches++; this.free = this.now + (right ? 0.12 : Math.max(0.334, cost || 0.12)); return r; }
  decide() { this.gaps.push(this.now - this.lastDecision); this.lastDecision = this.now; }
  /* a tap or hull place outside all red floors, near the team */
  out(margin) {
    const g = this.g, T = g.team; let best = null, bv = 1e9;
    for (let i = 0; i < 20; i++) for (let d = 1; d <= 6.5; d += 0.55) {
      const a = i / 20 * 2 * Math.PI, x = T.x + Math.cos(a) * d, y = T.y + Math.sin(a) * d; if (!g.ground.inside(x, y)) continue; let v = d; const dir = a;
      for (const h of g.heroes) if (!h.down) { const pl = HZ.B.team.places[h.place], hx = x + Math.cos(dir) * pl[0] - Math.sin(dir) * pl[1], hy = y + Math.sin(dir) * pl[0] + Math.cos(dir) * pl[1]; if (g._inRed(hx, hy, margin)) v += 5; }
      for (const e of g.enemies) if (!e.dead && Math.hypot(e.x - x, e.y - y) < e.r + 1.4) v += 1.5; if (v < bv) { bv = v; best = { x, y }; }
    } return best;
  }
  step() {
    const g = this.g, p = this.p; this.now += 1 / 60; if (g.result) return;
    if (this.act) { const a = this.act; if (this.now >= a.t) { if (a.kind === 'aim') { g.order({ type: 'aim', on: true }); this.act = { kind: 'drop', t: this.now + a.drag, e: a.e, why: a.why }; } else { this.act = null; this.drop(a); } } return; }
    if (this.now < this.free || g.cut) return;
    if (g.phase !== 'fight') { if (g.nextAt && !g.team.moving && this.now > this.nextAt) { this.decide(); this.touch({ type: 'next' }); this.nextAt = this.now + 1.2; } else if (!g.nextAt) this.nextAt = this.now + 0.4 + p.react; this.focusAt = this.now + 0.3 + p.react; return; }
    if (p.idle) return;
    // what is new on the screen
    for (const e of g.enemies) if (e.star && !this.seen.has(e.id + ':' + g.stat.stars)) { this.seen.add(e.id + ':' + g.stat.stars); if (this.r() < p.star) this.todo.push({ k: 'star', e: e.id, t: this.now + Math.max(0.15, p.react + this.n() * p.rsd) }); }
    for (const q of g.reds) if (!this.seen.has(q.id)) { this.seen.add(q.id); if (this.r() < p.red) this.todo.push({ k: 'red', id: q.id, t: this.now + Math.max(0.15, p.react + this.n() * p.rsd) }); }
    if (this.todo.length) {
      this.todo.sort((a, b) => a.t - b.t); const a = this.todo[0]; if (this.now >= a.t) {
        this.todo.shift();
        if (a.k === 'star') { const e = g._enemy(a.e); if (e && e.star) { this.decide(); this.act = { kind: 'aim', t: this.now + p.hold, drag: p.drag * (0.8 + 0.4 * this.r()), e: a.e }; this.touches++; return; } }
        else { const q = g.reds.find(z => z.id === a.id); if (q && g.heroes.some(h => !h.down && g._inRed(h.x, h.y, 0.4))) { const o = this.out(p.wise > 0.5 ? 0.35 : 0.1); if (o) { this.decide(); this.touch({ type: 'go', x: o.x + this.n() * p.off, y: o.y + this.n() * p.off }); this.back = this.now + 0.3; this.focusAt = Math.max(this.focusAt, this.now + (q.dur - q.t) + 0.1 + 0.3 * p.focus); return; } } }
      }
      if (this.todo.length && this.todo[0].t - this.now < 0.3) return;       // the finger is ready for the warning
    }
    // tap an enemy
    const T = g.team, f = T.focus && g._enemy(T.focus); const lazy = !f || p.again && this.now - this.lastFocus > p.again || !T.approach && Math.hypot(f.x - T.x, f.y - T.y) - f.r > 3.6;
    if (!lazy) this.focusAt = this.now + p.focus * (0.6 + 0.8 * this.r()); else if (this.now >= this.focusAt && !(g.reds.length && p.wise > this.r())) {
      let b = null, bv = 1e9; for (const e of g.enemies) if (!e.dead) { let v = Math.hypot(e.x - T.x, e.y - T.y) + (e.id === T.focus ? -3 : 0); if (p.wise > 0.5) v += e.hp / e.hpMax * 1.5 + (e.boss && g.enemies.length > 1 ? 1 : 0); v += this.n() * (1 - p.wise) * 3; if (v < bv) { bv = v; b = e; } } if (b) { this.decide(); this.lastFocus = this.now + this.r() * 3; this.touch({ type: 'focus', id: b.id }); return; }
    }
    if (p.auto) return;
    // ultimate and party skill
    const boss = g.enemies.some(e => e.boss && !e.dead), alive = g.enemies.filter(e => !e.dead && e.awake).length, low = g.heroes.reduce((a, h) => h.down ? a : Math.min(a, h.hp / h.hpMax), 1), fallen = g.heroes.some(h => h.down);
    for (const h of g.heroes) if (h.ready && !h.down && !h.queue && g.t !== 0) { if (!this.ultAt[h.i]) this.ultAt[h.i] = this.now + p.ult * (0.5 + this.r()); if (this.now >= this.ultAt[h.i] && (boss || alive >= 2 || alive && this.now > this.ultAt[h.i] + 6)) { this.ultAt[h.i] = 0; this.decide(); this.touch({ type: 'ult', hero: h.i }); return; } }
    if (g.party.charge >= 100) { if (!this.partyAt) this.partyAt = this.now + p.ult; const id = g.party.id, want = id === 'bell' ? low < 0.4 || fallen : id === 'knot' ? low < 0.55 || boss : id === 'course' ? g.sp <= 3 : true; if (this.now >= this.partyAt && want) { this.partyAt = 0; this.decide(); this.touch({ type: 'party' }); return; } }
    // skills
    if (this.now >= this.skillAt) { const s = this.pick(low, boss, alive); if (s) { this.decide(); const r = this.touch({ type: 'skill', hero: s[0], slot: s[1] }); this.skillAt = this.now + (r.ok ? p.skill * (0.5 + this.r()) : 0.4); } else this.skillAt = this.now + 0.15 + p.skill * 0.15; }
  }
  drop(a) { const g = this.g, e = g._enemy(a.e), p = this.p; this.free = this.now + 0.12; if (!e) { g.order({ type: 'aim', on: false }); return; } const T = g.team; let x = T.x, y = T.y; if (g.reds.length && p.wise > this.r()) { const o = this.out(0.3); if (o && g.heroes.some(h => !h.down && g._inRed(h.x, h.y, 0.3))) { x = o.x; y = o.y; } } const v = e; g.order({ type: 'hull', x: x + this.n() * p.off * 0.4, y: y + this.n() * p.off * 0.4, dir: Math.atan2(v.y - y, v.x - x) + this.n() * p.err * Math.PI / 180 }); this.focusAt = Math.max(this.focusAt, this.now + 0.7); }
  pick(low, boss, alive) {
    const g = this.g, p = this.p, T = g.team; let best = null, bv = 0; let near = 0, star = null, stum = false, healer = false; for (const e of g.enemies) if (!e.dead && e.awake) { if (Math.hypot(e.x - T.x, e.y - T.y) - e.r < 4) near++; if (e.star) star = e; if (e.stumble > 0) stum = true; } for (const h of g.heroes) if (!h.down) for (const s of h.skills) if (s.kind === 'heal') healer = true;
    let save = 0; if (low < p.heal + 0.05 && this.r() < p.wise) for (const h of g.heroes) if (!h.down) h.skills.forEach((s, i) => { if (s.kind === 'heal' && s.cd < 2) { const c = g._cost(h, i); if (g.sp < c) save = save ? Math.min(save, c) : c; } });      // somebody is hurt and a heal is nearly paid: the points wait for it
    for (const h of g.heroes) if (!h.down && h.lock <= 0.2) h.skills.forEach((s, i) => {
      const c = g._cost(h, i); if (s.cd > 0 || g.sp < c) return; let v = 0;
      if (s.kind === 'heal') v = low < p.heal ? 6 : 0; else if (s.kind === 'shield') v = (star || g.reds.length || low < 0.6) && !g.heroes.some(q => q.shield > 0) ? 3 : g.sp >= 7 ? 1 : 0; else if (s.kind === 'boost') v = g.sp >= 5 && (alive > 1 || boss) ? 2.6 : 0;
      else if (s.kind === 'stop') v = (star && !star.boss ? 3.2 : near >= 3 ? 2.6 : boss ? 1.4 : near ? 1 : 0); else v = near >= 2 || boss ? 2.5 : near ? 1.8 : g.sp >= 6 ? 0.8 : 0;
      if (v && p.wise > 0.4) { if (stum && (s.kind === 'hit' || s.kind === 'stop')) v += 1; if (s.kind !== 'heal' && healer && low < 0.7 && g.sp - c < 2) v -= 2; if (s.kind !== 'heal' && save && g.sp - c < save) v = 0; if (h.trait.name === 'Wind') v += h.trait.n * 0.2; if (boss && !stum && p.wise > 0.9 && g.sp < 5 && s.kind !== 'heal') v -= 0; } v *= 1 + this.r() * (1 - p.wise) * 1.5; if (v > bv) { bv = v; best = [h.i, i]; }
    }); return best;
  }
}

/* ------------------------------------------------------------ one fight */
function play(o) {
  const st = o.st, g = HZ.fight({ stage: st, level: o.level || st.level, heroLevel: o.heroLevel, gear: o.gear || 'S', party: o.party.map(x => typeof x === 'string' ? H[x] : x), partySkill: o.skill || 'bell', auto: o.player === 'auto' || !!(o.mod && o.mod.autoSkills), careful: !!(o.mod && o.mod.careful), seed: o.seed }), p = Object.assign({}, PLAYER[o.player], o.mod || {}), b = new Bot(g, p, o.seed + 77), cap = o.cap || 60 * 900; let n = 0;
  while (!g.result && n < cap) { b.step(); g.step(); g.events.length = 0; n++; }
  const s = g.stat, tot = s.normal + s.skill + s.ult || 1, bossE = g.enemies.find(e => e.boss);
  return { won: g.result ? +g.result.won : 0, end: !g.result, sec: n / 60, hp: g.heroes.reduce((a, h) => a + (h.down ? 0 : h.hp / h.hpMax), 0) / g.heroes.length, falls: s.falls, normal: s.normal / tot, skill: s.skill / tot, ult: s.ult / tot, sp: s.points, stars: s.stars, blocked: s.blocked, turned: s.turned, starHits: s.starHits, reds: s.reds, redHits: s.redHits, ults: s.ults, gap: b.gaps.length ? n / 60 / b.gaps.length : 0, touches: b.touches / (n / 60), left: bossE ? bossE.hp / bossE.hpMax : 0, by: s.byHero.map(x => x / tot), taken: s.taken, tStar: s.byStar, tRed: s.byRed, tSmall: s.small, tGuard: s.byGuard };
}
module.exports = { play, normalStage, bigStage, MOB, MINI, BOSS, CHAP, H, HERO97, HZ, PLAYER, Bot, rng, byRole, levelOf };

/* ------------------------------------------------------------ many fights in processes */
const mean = (r, k) => r.reduce((a, x) => a + x[k], 0) / (r.length || 1), pc = v => (100 * v).toFixed(0) + '%';
function sum(r) { const m = {}; for (const k of ['won', 'sec', 'hp', 'falls', 'normal', 'skill', 'ult', 'sp', 'stars', 'blocked', 'turned', 'reds', 'redHits', 'starHits', 'ults', 'gap', 'touches', 'tStar', 'tRed', 'tSmall', 'tGuard']) m[k] = mean(r, k); const w = r.filter(x => x.won); m.wsec = mean(w, 'sec'); m.whp = mean(w, 'hp'); m.n = r.length; return m; }
const HEAD = '| Fight | Player | Fights | Wins | Seconds (wins) | Health left | Falls | Normal hits | Skills | Ultimates | Points | Stars turned / blocked / all | Red floors hit / all | Sec. between decisions |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|---|';
const line = (a, b, m) => `| ${a} | ${b} | ${m.n} | ${pc(m.won)} | ${m.wsec.toFixed(0)} | ${pc(m.whp)} | ${m.falls.toFixed(1)} | ${pc(m.normal)} | ${pc(m.skill)} | ${pc(m.ult)} | ${m.sp.toFixed(0)} | ${m.turned.toFixed(1)} / ${m.blocked.toFixed(1)} / ${m.stars.toFixed(1)} | ${m.redHits.toFixed(1)} / ${m.reds.toFixed(1)} | ${m.gap.toFixed(1)} |`;
const pickParty = (r, roles) => { const used = {}; return roles.map(q => { const L = byRole(q); let id; do id = L[Math.floor(r() * L.length)]; while (used[id]); used[id] = 1; return id; }); };
const GENERIC = r => pickParty(r, ['guard', 'striker', r() < 0.5 ? 'healer' : 'caller', 'shooter']);

function jobs(mode) {
  const runs = arg('runs', 0), J = []; let id = 0; const add = (group, o) => J.push(Object.assign({ group, seed: ++id * 7 + arg('seed', 1) * 100003 }, o));
  const who = (arg('players', '') + '').split(',').filter(x => PLAYER[x]); const players = who.length ? who : ['weak', 'normal', 'good', 'auto', 'idle'], gears = arg('gear', '') ? [arg('gear', '')] : ['S', 'SSR'];
  if (mode === 'test') for (const p of players) for (let i = 0; i < (runs || 60); i++) add(['Test stage', p], { kind: 'test', player: p, party: ['otta', 'brisa', 'teo', 'ilo'] });
  if (mode === 'chapters' || mode === 'quick') for (const g of gears) for (const k of (arg('kinds', '') ? String(arg('kinds', '')).split(',') : ['normal', 'mini', 'boss'])) for (const p of players) for (let i = 0; i < (runs || 50); i++) add([(k === 'normal' ? 'Normal stage' : k === 'mini' ? 'Mini-boss' : 'Boss') + ', ' + g, p], { kind: k, player: p, gear: g, ch: k === 'mini' ? 0 : i % 25 + 1, pick: i, generic: 1 });
  if (mode === 'each') for (const p of (who.length ? who : ['normal'])) for (const k of ['mini', 'boss']) (k === 'mini' ? MINI : BOSS).forEach((e, j) => { for (let i = 0; i < (runs || 24); i++) add([e.name, p], { kind: k, player: p, foe: j, generic: 1 }); });
  if (mode === 'parties') for (const [name, roles] of PARTIES) for (const k of ['normal', 'mini', 'boss']) for (let i = 0; i < (runs || 50); i++) add([name, k], { kind: k, player: arg('player', 'normal'), ch: i % 25 + 1, pick: i, roles });
  if (mode === 'heroes') for (const h of HERO97) for (let i = 0; i < (runs || 30); i++) add([h.id, h.role], { kind: 'boss', player: 'normal', ch: i % 25 + 1, pick: i, hero: h.id });
  if (mode === 'turning') for (const k of ['normal', 'mini', 'boss']) for (const [n, m] of [['Auto skills on, turns, walks, taps ultimates', { autoSkills: true, skill: 1e9 }], ['turns in time', { star: 0.96 }], ['as usual', {}], ['never turns', { star: 0 }], ['never turns, never walks out', { star: 0, red: 0 }]]) for (let i = 0; i < (runs || 60); i++) add([k, n], { kind: k, player: 'normal', mod: m, ch: i % 25 + 1, pick: i, generic: 1 });
  if (mode === 'careful') for (const k of ['mini', 'boss']) for (const p of ['weak', 'normal', 'auto']) for (const c of [0, 1]) for (let i = 0; i < (runs || 60); i++) add([k + (c ? ', Careful heroes on' : ', off'), p], { kind: k, player: p, mod: { careful: c }, ch: i % 25 + 1, pick: i, generic: 1 });
  if (mode === 'skills4') for (const s of ['sail', 'bell', 'knot', 'course']) for (const k of ['mini', 'boss']) for (let i = 0; i < (runs || 60); i++) add([s, k], { kind: k, player: 'normal', ch: i % 25 + 1, pick: i, generic: 1, skill: s });
  return J;
}
const PARTIES = [['Guard, Striker, Healer, Shooter', 'guard striker healer shooter'], ['Guard, Striker, Caller, Shooter', 'guard striker caller shooter'], ['Guard, Striker, Binder, Healer', 'guard striker binder healer'], ['Guard, Striker, Striker, Healer', 'guard striker striker healer'], ['Guard, Shooter, Shooter, Healer', 'guard shooter shooter healer'], ['Guard, Guard, Striker, Healer', 'guard guard striker healer'], ['Guard, Binder, Caller, Shooter', 'guard binder caller shooter'], ['Guard, Striker, Striker, Shooter (no Healer)', 'guard striker striker shooter'], ['Striker, Binder, Healer, Shooter (no Guard)', 'striker binder healer shooter'], ['Striker, Striker, Healer, Shooter (no Guard)', 'striker striker healer shooter'], ['Striker, Caller, Healer, Shooter (no Guard)', 'striker caller healer shooter'], ['Striker, Striker, Caller, Shooter (neither)', 'striker striker caller shooter'], ['Four Strikers', 'striker striker striker striker'], ['Four Shooters', 'shooter shooter shooter shooter'], ['Guard, Healer, Healer, Striker', 'guard healer healer striker']].map(([a, b]) => [a, b.split(' ')]);
function runJob(j) {
  const r = rng(j.seed * 31 + 5); let st;
  if (j.kind === 'test') st = HZ.STAGES.test;
  else if (j.kind === 'normal') { const S = CHAP[j.ch - 1].stages.filter(s => s.kind !== 'mini' && s.kind !== 'boss'); st = normalStage(j.ch, S[Math.floor(r() * S.length)].n); }
  else if (j.kind === 'mini') { const e = j.foe !== undefined ? MINI[j.foe] : MINI[j.pick % MINI.length]; st = bigStage(e, levelOf(e.chapter, e.stage)); }
  else { const e = j.foe !== undefined ? BOSS[j.foe] : BOSS.filter(b => b.id !== 'last_bus')[(j.ch - 1) % 25]; st = bigStage(e, levelOf(e.chapter > 25 ? 25 : e.chapter, 9)); }
  let party = j.party; if (j.generic) party = GENERIC(r); if (j.roles) party = pickParty(r, j.roles);
  if (j.hero) { const role = H[j.hero].role, slots = ['guard', 'striker', r() < 0.5 ? 'healer' : 'caller', 'shooter']; let i = slots.indexOf(role); if (i < 0) i = role === 'binder' ? 1 : 2; slots[i] = role; do party = pickParty(r, slots); while (party.some((x, q) => q !== i && x === j.hero)); party[i] = j.hero; }
  const x = play({ st, player: j.player, party, gear: j.gear, seed: j.seed, mod: j.mod, skill: j.skill || ['bell', 'knot', 'sail', 'course'][Math.floor(r() * 4)] }); x.group = j.group; if (j.hero) x.share = x.by[party.indexOf(j.hero)]; return x;
}
if (require.main === module) {
  const mode = process.argv[2] || 'test', over = arg('set', '');
  if (over) for (const kv of String(over).split(';')) { const [k, v] = kv.split('='); let o = HZ.B; const q = k.split('.'); while (q.length > 1) o = o[q.shift()]; o[q[0]] = JSON.parse(v); }
  if (process.send && process.env.HZ_PART) { const [a, b] = process.env.HZ_PART.split('/').map(Number), J = jobs(mode), out = []; for (let i = a; i < J.length; i += b) out.push(runJob(J[i])); process.send(out, () => process.exit(0)); }
  else {
    const N = arg('procs', 4), all = []; let done = 0; const t0 = process.hrtime.bigint();
    for (let i = 0; i < N; i++) { const c = cp.fork(__filename, process.argv.slice(2), { env: Object.assign({}, process.env, { HZ_PART: i + '/' + N }) }); c.on('message', m => all.push(...m)); c.on('exit', code => { if (code) console.error('process failed', code); if (++done === N) report(mode, all, Number(process.hrtime.bigint() - t0) / 1e9); }); }
  }
}
function report(mode, all, sec) {
  const G = new Map(); for (const J of jobs(mode)) G.set(J.group.join('|'), []); for (const r of all) G.get(r.group.join('|')).push(r);
  if (mode === 'heroes') { const L = [...G].map(([k, r]) => { const m = sum(r); return [k, m, mean(r, 'share')]; }).sort((a, b) => b[1].won - a[1].won || a[1].wsec - b[1].wsec); for (const [k, m, s] of L) console.log(k.padEnd(24), pc(m.won).padStart(5), m.wsec.toFixed(0).padStart(5) + ' s', 'share', pc(s), 'health', pc(m.whp)); }
  else { console.log(HEAD); for (const [k, r] of G) { const [a, b] = k.split('|'); console.log(line(a, b, sum(r))); } }
  const m = sum(all); console.log(`\n${all.length} fights in ${sec.toFixed(0)} s, not ended: ${all.filter(x => x.end).length}. Damage taken: star ${m.tStar.toFixed(0)}, red ${m.tRed.toFixed(0)}, small ${m.tSmall.toFixed(0)}, blocked ${m.tGuard.toFixed(0)}`);
}
