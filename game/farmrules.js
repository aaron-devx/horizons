/* Horizons: the small rules of the five material stages, and the stages themselves. No drawing, no DOM, no Date, no Math.random.
 * Works in Node (module.exports) and in a page (window.HZFARMRULES). Data: farm.json (= HZDATA.farm). Numbers of a rule: rule.v.
 *
 *   const setup = C.farmSetup(S, 'loose_ends', 1);  HZFARMRULES.prepare(setup);      // puts the stage and the rule into setup.options
 *   HZ.fight(setup.options);
 *   HZFARMRULES.make(rule) -> { attach(g) }      stage(farm, step, heroes) -> stage for the engine (heroes = size of the party, 4 when left out)
 *   HZFARMRULES.sign(id)  short sign for the start      hint(id)  text for the first time      star(id, rule)  how many the third star needs
 *
 * What a rule shows: g.things (kinds and states: APP.md), and on a gull e.purse, e.shine, e.shineLeft.
 * R.goal = { kind, n, max }: the counter of the third star (n of max). For 'gull', n = gulls that got away and max = 0.
 * Events: { k:'thing', kind, state, x, y, n } for a sound (ring taken / lost, purse flies, chalk white / gold, block falls / lies, bell rings)
 *         { k:'say', name:'rule first', rule } once, when the rule shows itself for the first time: the moment for hint(id).
 */
(function (root) {
'use strict';
const min = Math.min, max = Math.max, hyp = (a, b) => Math.sqrt(a * a + b * b);

/* ===================================================================== words */
const SIGN = {
  coils: 'Loose ends shine. Walk over them.', thieves: 'The gull that shines leaves next. Tap it.', chalk: 'Stand in the gold circle. Hit harder.',
  crane: 'Red floor? Walk away. The iron falls on them.', echo: 'White star? Turn to it. Everybody stumbles.'
};
const HINT = {
  coils: 'Walk over the gold ring. Three rings give one skill point.', thieves: 'This gull flies off soon. Tap it, and take the purse back.', chalk: 'Gold circle: walk in. All hits are stronger there.',
  crane: 'The iron falls where it is red. Walk out and let them stand there.', echo: 'Turn the front to the white star. A bell rings, and all near enemies stumble.'
};
/* the third star: how many. rule.v.star wins */
const STAR = { coils: 10, thieves: 0, chalk: 8, crane: 7, echo: 4 };
const OF = { loose_ends: 'coils', penny_gulls: 'thieves', pips_whistle: 'chalk', mind_the_crane: 'crane', wrong_note: 'echo' };
const ruleId = id => OF[id] || id;
const star = (id, rule) => rule && rule.v && rule.v.star !== undefined ? rule.v.star : STAR[ruleId(id)];

/* ===================================================================== small helpers for all rules */
function kit(g, id) {
  const K = {
    first: false,
    put(o) { const q = Object.assign({ kind: '', x: 0, y: 0, state: '', t: 0, n: 0, max: 0, r: 0, dir: 0, flat: false, tap: false, gone: false }, o); g.things.push(q); return q; },
    state(q, s, m) { q.state = s; q.t = 0; q.max = m || 0; g.ev({ k: 'thing', kind: q.kind, state: s, x: q.x, y: q.y, n: q.n }); },
    show() { if (!K.first) { K.first = true; g.say('rule first', { rule: id }); } },
    clock(dt) { for (let i = g.things.length - 1; i >= 0; i--) { const q = g.things[i]; q.t += dt; if (q.gone) g.things.splice(i, 1); } },
    end(won, third) { return won ? [1, g.stat.falls === 0 ? 1 : 0, third ? 1 : 0] : [0, 0, 0]; }
  };
  return K;
}

/* ===================================================================== the five rules */
const RULES = {
  /* a beaten snagling leaves a gold ring. Walk over it: +1 end. Three ends = one skill point. When a fight is won, the rings that still lie come to the team */
  coils(g, v, need) {
    const K = kit(g, 'coils'), sec = v.ringSec || 6, reach = v.takeTiles || 1.4, per = v.endsPerPoint || 3, touch = 0.75, goal = { kind: 'ring', n: 0, max: need };
    const take = q => { goal.n++; q.n = goal.n; K.state(q, 'taken', 0.6); if (goal.n % per === 0) g._points(1); };
    return {
      goal,
      die(e) { if (e.kind !== 'snagling') return; const q = { x: e.x, y: e.y }; g.ground.keep(q, 0.9); K.state(K.put({ kind: 'ring', x: q.x, y: q.y, r: 1, flat: true, tap: true }), 'lies', sec); K.show(); },
      step(dt) {
        K.clock(dt); const T = g.team;
        for (const q of g.things) if (q.kind === 'ring') {
          if (q.state !== 'lies') { if (q.t > q.max) q.gone = true; continue; }
          let on = hyp(q.x - T.x, q.y - T.y) <= reach; if (!on && q.t > 0.35) for (const h of g.heroes) if (!h.down && hyp(h.x - q.x, h.y - q.y) <= touch) on = true;
          if (on) take(q); else if (q.t >= sec) K.state(q, 'lost', 0.4);
        }
      },
      clear() { for (const q of g.things) if (q.kind === 'ring' && q.state === 'lies') take(q); },
      end(won) { return K.end(won, goal.n >= need); }
    };
  },
  /* each gull has a purse and a clock. In the last seconds it shines, then it is gone. No second gull shines at the same time */
  thieves(g, v, need) {
    const K = kit(g, 'thieves'), first = v.firstSec || 14, next = v.nextSec || 5, shine = v.shineSec || 5, goal = { kind: 'gull', n: 0, max: need }; let purses = 0;
    const isGull = e => e.kind === 'hookgull', clocks = () => { let m = first - next; for (const e of g.enemies) if (!e.dead && e.leaveIn !== undefined) m = max(m, e.leaveIn); return m; };
    return {
      goal, get purses() { return purses; },
      step(dt) {
        K.clock(dt); for (const q of g.things) if (q.kind === 'purse' && q.t > q.max) q.gone = true;
        for (const e of g.enemies) {
          if (!isGull(e)) continue; if (e.dead) { if (e.left) e.z += dt * (3 + e.deadT * 14); continue; }
          if (e.purse === undefined) e.purse = true; if (!e.awake || e.enter || g.phase !== 'fight') continue;
          if (e.leaveIn === undefined) { e.leaveIn = clocks() + next; continue; }
          e.leaveIn -= dt; if (e.leaveIn <= shine) { if (!e.shine) { e.shine = true; K.show(); g.ev({ k: 'thing', kind: 'gull', state: 'shines', x: e.x, y: e.y, n: goal.n }); } e.shineLeft = max(0, e.leaveIn / shine); }
          if (e.leaveIn <= 0 && !g.cut) { e.shine = false; goal.n++; g._leave(e); }
        }
      },
      die(e) { if (!isGull(e)) return; e.shine = false; e.purse = false; purses++; const q = K.put({ kind: 'purse', x: e.x, y: e.y, state: '', n: v.coins || 5 }); K.state(q, 'flies', 0.9); },
      end(won) { return K.end(won, goal.n <= need); }
    };
  },
  /* a circle on the ground. White: it will be gold in a moment. Gold: all damage of the team is higher while the middle of the team is in it */
  chalk(g, v, need) {
    const K = kit(g, 'chalk'), R0 = v.radius || 2.2, sec = v.goldSec || 6, more = v.damage || 1.4, jump = v.jumpTiles || [3, 5], white = 0.6, goal = { kind: 'chalk', n: 0, max: need }; let c = null;
    const inside = () => !!c && c.state === 'gold' && hyp(g.team.x - c.x, g.team.y - c.y) <= R0 + 0.2;
    /* a new place, so many tiles from the old one, inside the band and between the ropes, and near an enemy */
    const place = (x, y, d) => {
      const G = g.ground, m = min(R0 * 0.75, 1.6), a0 = g.rnd() * Math.PI * 2; let b = null, bv = 1e9;
      for (let i = 0; i < 12; i++) { const a = a0 + i / 12 * Math.PI * 2, l = g.range(d), p = { x: x + Math.cos(a) * l, y: y + Math.sin(a) * l }; p.x = max(G.x0 + 2.2, min(G.x1 - 2.2, p.x)); p.y = max(G.y0 + m, min(G.y1 - m, p.y));
        let n = 9; for (const e of g.enemies) if (!e.dead) n = min(n, hyp(e.x - p.x, e.y - p.y)); const s = Math.abs(n - 2.4) + max(0, d[0] - 0.4 - hyp(p.x - x, p.y - y)) * 4; if (s < bv) { bv = s; b = p; } }
      return b;
    };
    return {
      goal,
      wake() { const T = g.team, p = place(T.x, T.y, [4, 4]); c = K.put({ kind: 'chalk', x: p.x, y: p.y, r: R0, flat: true, tap: true }); K.state(c, 'white', white); K.show(); },
      step(dt) {
        K.clock(dt); if (!c || g.phase !== 'fight') return;
        if (c.t >= c.max) { if (c.state === 'white') K.state(c, 'gold', sec); else { const p = place(c.x, c.y, jump); c.x = p.x; c.y = p.y; K.state(c, 'white', white); } }
        c.on = inside(); c.n = goal.n;
      },
      damage(h, e, n) { return inside() ? n * more : n; },
      die() { if (inside()) goal.n++; },
      clear() { if (c) { c.gone = true; c = null; } },
      end(won) { return K.end(won, goal.n >= need); }
    };
  },
  /* the crane drops iron on the place where the team stands. All red floors of this stage come from the crane. crane = a quiet enemy that is not in g.enemies */
  crane(g, v, need) {
    const K = kit(g, 'crane'), HZ = root.HZ || (typeof require === 'function' ? require('./engine.js') : null), B = HZ.B, F = B.formulas, C = B.enemy.normal, goal = { kind: 'block', n: 0, max: need }, drops = [], near = v.nearTiles === undefined ? 3 : v.nearTiles; let wait = 1e9;
    const crane = { id: -7, kind: 'crane', name: 'The crane', boss: false, cls: 'normal', x: 0, y: 0, z: 0, r: 0.5, hp: 1, hpMax: 1, dead: true, deadT: 0, awake: false, wind: null, star: null, stumble: 0, rest: 0, move: 'idle', mt: 0, smallT: -1, crack: 1, atk: (F.enemyAttack[0] + F.enemyAttack[1] * (g.level - 1)) * C.attack * (g.stage.groups[0].attack || 1), def: 0, fx: { slow: 0, weak: 0, cracked: 0, burn: 0, stun: 0, boost: 0 }, d: { id: 'crane', speed: 0, attacks: [] } };
    g.noRed = true;
    const drop = () => {
      const T = g.team, q = { id: g._id++, shape: 'circle', x: T.x, y: T.y, r: v.radius || 1.8, r2: 0, dir: 0, len: 0, w: 0, ang: 0, t: 0, dur: v.fillSec || 1.8, e: crane, f: v.force || 1.3, effect: null, pull: false, flee: [], a: null, crane: true };
      if (g.careful) for (const h of g.heroes) if (g.rnd() < B.careful.chance) q.flee.push(h.i);
      crane.x = q.x; crane.y = q.y; g.reds.push(q); g.ev({ k: 'red', id: q.id }); const b = K.put({ kind: 'block', x: q.x, y: q.y, r: q.r }); K.state(b, 'hangs', q.dur - 0.35);
      drops.push({ q, b, run: g.enemies.filter(e => !e.dead && e.awake && !e.enter && !e.boss && hyp(e.x - q.x, e.y - q.y) - e.r <= q.r + near) }); K.show();
    };
    return {
      goal,
      wake() { wait = v.firstSec === undefined ? 3 : v.firstSec; },
      step(dt) {
        K.clock(dt); for (const q of g.things) if (q.kind === 'block') { if (q.state === 'lies' && q.t > q.max) K.state(q, 'gone', 0.5); else if (q.state === 'gone' && q.t > 0.5) q.gone = true; }
        for (let i = drops.length - 1; i >= 0; i--) { const { q, b } = drops[i]; if (b.state === 'lies' || b.state === 'gone') { drops.splice(i, 1); continue; } if (g.reds.indexOf(q) < 0) { K.state(b, 'gone'); drops.splice(i, 1); } else if (b.state === 'hangs' && q.dur - q.t <= 0.35) K.state(b, 'falls', 0.35);
          /* the enemies run to the place where the team stood, and wait there. Nobody looks up */
          for (const e of drops[i] && drops[i].run || []) { if (e.dead || e.wind || e.stumble > 0) continue; const dx = e.x - q.x, dy = e.y - q.y, l = hyp(dx, dy), k = q.r * 0.55; e.think = 0.3; e.lone = 0; e.direct = 0; if (l <= k + 0.15) { e.settle = 0.1; continue; } e.settle = 0; e.gx = q.x + dx / l * k; e.gy = q.y + dy / l * k; const w = min(l - k, 1.3 * dt); e.x -= dx / l * w; e.y -= dy / l * w; } }
        if (g.phase !== 'fight') return; wait -= dt; if (wait > 0) return; if (!g.enemies.some(e => !e.dead && !e.enter)) { wait = 0.5; return; } wait = v.everySec || 7; drop();
      },
      red(q, hurt) {
        if (!q.crane) return; let clean = 0; const d = drops.find(z => z.q === q); if (d) K.state(d.b, 'lies', 1.3);
        for (const e of g.enemies.slice()) {
          if (e.dead || !e.awake || e.enter || !HZ.redHas(q, e.x, e.y, e.r * 0.6)) continue; if (!hurt) { goal.n++; clean++; } const n = min(e.hp, max(1, Math.round(e.hpMax * (e.boss ? v.bossShare || 0.06 : v.enemyShare || 0.3))));
          e.hp -= n; g._since = 0; g.ev({ k: 'hit', x: e.x, y: e.y, z: e.z + e.r, n, crit: false, hero: -1, enemy: e.id, big: true, iron: true }); if (d) d.b.n++;
          if (e.hp <= 0) { g._kill(e); continue; } if (!e.boss) g._breakStar(e); g._stumble(e); e.stumble = max(e.stumble, e.boss ? 0 : v.stumbleSec || 2); e.over = e.kind === 'rivet_crab';
        }
        if (clean) g._points(1);          // all heroes stood clear and the iron hit somebody: one skill point
      },
      hurt(h, e, n) { if (e !== crane) return n; for (const { q } of drops) if (q.t >= q.dur && hyp(h.x - q.x, h.y - q.y) > q.r - 0.35) return 0; return n; },          // kind at the edge
      damage(h, e, n) { return e.over && e.stumble > 0 ? n * 1.2 : n; },          // a crab on its back has no front plate
      clear() { wait = 1e9; },
      end(won) { return K.end(won, goal.n >= need); }
    };
  },
  /* only white stars, and more of them. Turned in time: a bell rings, and all near enemies stumble. A guest boss keeps his red floors */
  echo(g, v, need) {
    const K = kit(g, 'echo'), reach = v.reach || 6, sec = v.stumbleSec || 1.5, goal = { kind: 'bell', n: 0, max: need }; g.noRed = true; g.rhythm = v.warnTime || 0.6;
    return {
      goal,
      star() { K.show(); },
      turned(e) {
        goal.n++; const T = g.team, b = K.put({ kind: 'bell', x: T.x, y: T.y, r: reach, n: goal.n, flat: true }); K.state(b, 'rings', 1.5);
        for (const q of g.enemies) if (q !== e && !q.dead && q.awake && !q.enter && hyp(q.x - T.x, q.y - T.y) - q.r <= reach) { if (!q.boss) g._breakStar(q); g._stumble(q); q.stumble = max(q.stumble, sec); }
      },
      step(dt) { K.clock(dt); for (const q of g.things) if (q.kind === 'bell' && q.t > q.max) q.gone = true; },
      end(won) { return K.end(won, goal.n >= need); }
    };
  }
};
function make(rule) { const r = typeof rule === 'string' ? { id: ruleId(rule), v: {} } : rule || {}, f = RULES[r.id]; return { id: r.id || '', attach(g) { if (!f) return {}; const R = f(g, r.v || {}, star(r.id, r)); R.id = r.id; return R; } }; }

/* ===================================================================== the stages
 * hp, attack: factors for the enemies of a step, found with tools/farm_test.js. pieces: the five pictures of the ground in another order */
const LOOK = {
  loose_ends: { place: 'field', look: ['morning', 'day', 'gold'], pieces: [[1, 3, 0, 2, 4], [2, 0, 4, 1, 3], [3, 1, 2, 4, 0]] },
  penny_gulls: { place: 'quay', look: [], pieces: [[2, 0, 3, 1, 4], [4, 1, 0, 3, 2], [0, 3, 1, 4, 2]] },
  pips_whistle: { place: 'quay', look: [], pieces: [[3, 4, 1, 0, 2], [1, 2, 4, 3, 0], [4, 0, 2, 1, 3]] },
  mind_the_crane: { place: 'cave', look: [], pieces: [[2, 1, 4, 0, 3], [0, 4, 3, 1, 2], [3, 2, 0, 4, 1]] },
  wrong_note: { place: 'cave', look: [], pieces: [[4, 3, 1, 2, 0], [1, 0, 3, 4, 2], [2, 4, 1, 3, 0]] }
};
const FORCE = {
  loose_ends: [{ hp: 1.08, attack: 2.85 }, { hp: 0.96, attack: 4.2 }, { hp: 0.8, attack: 4 }],
  penny_gulls: [{ hp: 0.8, attack: 3.1 }, { hp: 1.12, attack: 3.7 }, { hp: 1.12, attack: 3.7 }],
  pips_whistle: [{ hp: 1.4, attack: 3.5 }, { hp: 1.33, attack: 3.8 }, { hp: 1.35, attack: 3.8 }],
  mind_the_crane: [{ hp: 1.8, attack: 2.8 }, { hp: 1.15, attack: 3.2 }, { hp: 1.35, attack: 3.2 }],
  wrong_note: [{ hp: 1.85, attack: 3.5 }, { hp: 1.42, attack: 2.7 }, { hp: 1.07, attack: 3 }]
};
/* What farm.json should say after the test (24 December 2026). fix(farm) writes it into the entries: level and groups of a step, rule.v, the text of the third star.
 * An entry with fixed:1 is left alone, so farm.json can carry these numbers itself. prepare() and stage() call it, so the fight is right in any case. */
const N = (id, n) => [id, n], FIX = {
  loose_ends: { v: { star: 10 }, star: 'Pick up ten loose ends', level: { 2: 3, 3: 7 }, groups: {
    1: [{ x: 16, list: [N('snagling', 3)], second: [N('snagling', 2)] }, { x: 42, list: [N('snagling', 4)], second: [N('snagling', 3)] }],
    2: [{ x: 16, list: [N('snagling', 4)], second: [N('snagling', 2)] }, { x: 42, list: [N('snagling', 3), N('rivet_crab', 1)], second: [N('snagling', 2), N('hookgull', 1)] }],
    3: [{ x: 16, list: [N('snagling', 4)], second: [N('snagling', 2)] }, { x: 42, list: [N('snagling', 3), N('rivet_crab', 1)], second: [N('snagling', 2), N('rivet_crab', 1)] }] } },
  penny_gulls: { v: { star: 0, firstSec: 9, nextSec: 4 }, star: 'No gull gets away', text: 'Each gull carries a purse and flies off after 9 seconds. Tap the gull that shines first.', does: 'Each hookgull of a group gets a clock of 9 s, plus 4 s for each gull before it. In the last 5 s it shines gold and a small ring runs down. At 0 it flies up and is gone (counts as beaten for the group, gives no purse). A beaten gull drops a purse: 5 coins fly to the counter. These are part of the reward, not more.', level: { 2: 3, 3: 7 }, groups: {
    3: [{ x: 16, list: [N('hookgull', 4)], second: [N('hookgull', 2), N('snagling', 1)] }, { x: 42, list: [N('hookgull', 3), N('winchhand', 1)], second: [N('hookgull', 3), N('snagling', 1)] }] } },
  pips_whistle: { v: { star: 8 }, star: 'Beat eight enemies from inside the circle', level: { 2: 3, 3: 7 }, groups: {
    1: [{ x: 16, list: [N('snagling', 2), N('hookgull', 1)], second: [N('snagling', 2)] }, { x: 42, list: [N('rivet_crab', 1), N('snagling', 2)], second: [N('snagling', 2), N('hookgull', 1)] }] } },
  mind_the_crane: { v: { star: 7 }, star: 'Drop iron on seven enemies and stand clear', does: 'Every 7 s, from second 3 of each fight, a red floor (circle, radius 1.8 tiles) opens at the middle of the team and fills in 1.8 s. The enemies near it run to that place. Then the block falls: heroes in it take a normal red hit. Every enemy in it loses 30% of its full health (a boss 6%) and stumbles for 2 s. A crab turns on its back and takes 20% more. When no hero is hit, each enemy counts for the star, and the team gets one skill point. These are the only red floors of the stage.', level: { 2: 3, 3: 7 } },
  wrong_note: { v: { star: 4, warnTime: 0.5 }, star: 'Ring four bells', level: { 2: 4, 3: 7 } }
};
function fix(farm) {
  for (const f of Array.isArray(farm) ? farm : [farm]) { const X = f && FIX[f.id]; if (!X || f.fixed) continue; f.fixed = 1; Object.assign(f.rule.v, X.v); if (X.text) f.rule.text = X.text; if (X.does) f.rule.does = X.does; f.stars = [f.stars[0], f.stars[1], X.star]; for (const s of f.steps) { if (X.level && X.level[s.n]) s.level = X.level[s.n]; if (X.groups && X.groups[s.n]) s.groups = X.groups[s.n]; } }
  return farm;
}
const SMALL = { 1: [0.8, 0.42], 2: [0.76, 0.6], 3: [0.8, 0.85], 4: [1, 1] };          // health and attack of the enemies for a party of so many
/* the guests of The Wrong Note, as HZ.makeEnemy gives them (world1/minibosses.json) */
const RAD = Math.PI / 180, hit = (name, factor, shape, size, answer, effect, ang) => { const o = { name, factor, shape, size, answer, effect: effect || null, phases: null, red: shape }; if (ang) o.ang = ang * RAD; return o; };
const GUESTS = {
  eleven_hats: { id: 'eleven_hats', name: 'Eleven Hats', kind: 'mini', r: 0.85, hp: 0.85, attack: 0.9, defence: 0.85, speed: 2.6, far: 0, attacks: [hit('Good Morning', 1.4, 'arc', 2.6, 'turn', null, 110), hit('Rake Step', 1.2, 'line', 4, 'turn'), hit('Hat Rain', 1.0, 'circle', 1.6, 'walk', 'weak')] },
  merrigo: { id: 'merrigo', name: 'Merrigo', kind: 'mini', r: 1.4, hp: 1.1, attack: 0.95, defence: 1.1, speed: 2.2, far: 0, attacks: [hit('Around', 1.4, 'ring', 5, 'either'), hit('Change of Way', 1.2, 'ring', 5, 'turn'), hit('Heavy Foot', 1.6, 'circle', 2.4, 'walk')] }
};
function stage(farm, step, heroes) {
  fix(farm); const s = typeof step === 'object' ? step : farm.steps.find(x => x.n === step) || farm.steps[0], i = min(2, max(0, s.n - 1)), L = LOOK[farm.id] || { place: farm.place, look: [], pieces: [[0, 1, 2, 3, 4]] }, F = (FORCE[farm.id] || [])[i] || { hp: 1, attack: 1 }, Z = SMALL[min(4, max(1, heroes || 4))];
  const W = s.groups, len = W.length >= 3 ? 80 : W.length === 2 ? 64 : 48, n = Math.ceil(len / 16), P = L.pieces[i % L.pieces.length], big = W.some(g => g.list.some(q => GUESTS[q[0]]));
  return {
    id: farm.id + ':' + s.n, name: farm.name, place: farm.place || L.place, look: L.look[i], level: s.level, kind: big ? 'mini' : 'normal', len, mobs: GUESTS, rule: farm.rule,
    pieces: Array.from({ length: n }, (_, k) => P[k % P.length]),
    few: 0, groups: W.map((g, k) => { const o = { x: g.x, list: g.list.map(q => q.slice()), from: g.from || (k ? 'both' : 'right'), hp: (g.hp || 1) * F.hp * Z[0], attack: (g.attack || 1) * F.attack * Z[1] * api.ease }; if (g.second) o.second = g.second.map(q => q.slice()); return o; })
  };
}
/* setup = what C.farmSetup gives. farm = the entry of farm.json (left out: from HZDATA.farm) */
function prepare(setup, farm) {
  if (!setup || !setup.options) return setup; const f = farm || ((root.HZDATA || {}).farm || []).find(x => x.id === setup.farm); if (!f) return setup; const o = setup.options;
  o.stage = stage(f, setup.step, o.party.length); o.level = o.stage.level; o.rule = make(f.rule); setup.stars = f.stars; setup.rule = f.rule; return setup;
}
/* ease: attack of all enemies in all material stages x this. 0.78, checked 24 December 2026 with 60 fights a line: a normal player wins 98 to 100%, a weak one 83 to 100% at the first try, Auto alone about half */
const api = { ease: 0.78, make, stage, prepare, sign: id => SIGN[ruleId(id)] || '', hint: id => HINT[ruleId(id)] || '', star, fix, FIX, RULES, FORCE, GUESTS };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
root.HZFARMRULES = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
