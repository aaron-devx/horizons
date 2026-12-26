/* Horizons: the small rules of the nine stages of chapter 6 "A Form for Everything" (CH6.md). No drawing, no DOM. Loaded after rules5.js, takes the helpers HZR4 and adds '6-1' to '6-9' to HZRULES.
 * office() = what paper and ink do, the same in all stages of the chapter: a nayblock leaves the word NO on the floor (4 s, it slows everybody who stands on it). A triplicate has two copies that repeat it; without the white one they do not know what to do.
 *   A wellspit has ink for three shots, then it must drink from a puddle (stand on it, and it cannot). A red tape leaves a ribbon across the room. A half landing that lies flat is weak, and from its top step the team hits harder.
 * Things (g.things) that are new: no6 {r,left,by}, pool6 {r,left}, ribbon6 {x0,y0,x1,y1,left}, wait6 {n,k: state waits|green|crossed}, press6 {k,n}, sheets6 {have,need}, sheet6 {c}, nine6 (the state of the shutter), chair6 {left}, tape6 {n,set,i,cut: state tied|loose|cut|open},
 *   posy6 {hp,n}, tap6 {n,k: state runs|turns|shut}, ink6 {x0,x1,y0,dry}, step6 {real,k}, dark6 {k}, lamp6 {n}, foot6 {left,side}, slide6 {x,n: state calm|warn|runs}, door6 {n}, oona6 {hit,go}, greencoat6, coat6 {i,look,face,num}, place6 {k: state free|taken}, sign6 {on}.
 * Events that are new: no {x,y}, copies {how:'cut'|'lost'|'fall'|'new',x,y}, ink {how:'dry'|'drinks'|'full',x,y}, ribbon {how:'tied'|'falls',x,y}, flat6 {x,y}, wait6 {how:'green'|'crossed',n,x,y}, press {n,x,y}, sheet {n,c,x,y}, shutter {how:'up'|'down'|'half',x,y}, chairs {n},
 *   loose {x,y}, tapecut {n,x,y}, doors6 {x,y}, tap6 {n,x,y}, posy {how:'hit'|'up'|'done',x,y}, hides6, creak {x,y}, found6 {x,y}, jumps6 {x,y}, lampout {n,x,y}, sledge {x,y}, slide {how:'warn'|'runs'|'hits'|'past',x,y}, open9 {x,y}, landing {n,x,y}, oona {how:'stops'|'goes'|'hit'|'home',n,x,y},
 *   pushin {n,x,y}, numbers {n}, twolines, turnround, inline6 {n,x,y}, bump6 {x,y}. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules5.js') : root.HZRULES, K4 = root.HZR4;
const { add, put, look, living, free, own, nobodyFell, open, knock, bruise, dazed, calm, hold, letgo, dizzy, inRed, red, stage, quiet, comes } = K4;
const PI = Math.PI, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };
const near = (T, x, y) => hyp(T.x - x, T.y - y), still = (g, S) => !g._way.length && S.walk.v < 0.6, FORCE = { small: 1, byStar: 1.1, byRed: 1.1 };
/* the distance of a point to a line from a to b */
const toLine = (x, y, q) => { const dx = q.x1 - q.x0, dy = q.y1 - q.y0, l = dx * dx + dy * dy || 1e-6, k = clamp(((x - q.x0) * dx + (y - q.y0) * dy) / l, 0, 1); return hyp(x - q.x0 - dx * k, y - q.y0 - dy * k); };
/* do two short lines cross */
const cross = (ax, ay, bx, by, cx, cy, dx, dy) => { const o = (px, py, qx, qy, rx, ry) => (qx - px) * (ry - py) - (qy - py) * (rx - px); return o(ax, ay, bx, by, cx, cy) * o(ax, ay, bx, by, dx, dy) < 0 && o(cx, cy, dx, dy, ax, ay) * o(cx, cy, dx, dy, bx, by) < 0; };

/* ===================================================================== paper and ink */
const NO = { r: 1.05, life: 4 }, INK = { shots: 3, r: 0.85, life: 16, drink: 1.7 }, RIB = 10, LOST = 4.2, FLAT = 3, PAPER = { triplicate: 0, triplicate_pink: 1, triplicate_yellow: 2 };
function office(g, S) {
  const T = g.team, N = { stamps: [], trod: 0, ribbons: [], caught: 0, pools: [], drinks: 0, wet: null };
  const fresh = e => { const f = e.move === 'hit' && (e._hm !== 'hit' || e.mt < e._ht); e._hm = e.move; e._ht = e.mt; return f; };
  /* the word NO */
  N.no = (x, y, by) => { const G = g.ground, q = add(g, { kind: 'no6', flat: 1, x: clamp(x, G.x0 + 0.6, G.x1 - 0.6), y: clamp(y, 0.6, 7), r: NO.r, left: NO.life, by, state: 'wet' }); N.stamps.push(q); if (N.stamps.length > 14) N.stamps[0].left = 0; g.ev({ k: 'no', x: q.x, y: q.y }); S.say('first no'); return q; };
  N.pool = (x, y) => { const G = g.ground, q = add(g, { kind: 'pool6', flat: 1, x: clamp(x, G.x0 + 0.8, G.x1 - 0.8), y: clamp(y, 0.8, 6.8), r: INK.r, left: INK.life, state: 'lies' }); N.pools.push(q); if (N.pools.length > 5) N.pools[0].left = 0; return q; };
  /* the white sheet has two copies */
  const lead = c => c.of ? g.enemies.find(e => e.id === c.of && !e.dead) : null, copiesOf = w => g.enemies.filter(e => e.of === w.id && !e.dead);
  N.pair = w => { w.pair = 1; const s = w.x > T.x ? 1 : -1; [['triplicate_pink', 0.95, -0.75], ['triplicate_yellow', 1.55, 0.7]].forEach(([id, dx, dy], i) => { const c = g._add(id, w.x + s * dx, clamp(w.y + dy, 0.6, 7), { enter: w.enter ? true : undefined }, !w.awake); c.hp = c.hpMax = Math.round(w.hpMax * 0.55); c.atk = w.atk * 0.7; c.of = w.id; c.no = i + 1; c.small = 99; c.face = w.face; if (w.born) c.born = w.born; if (w.enter) { c.enter = w.enter; c.gx = w.gx + s * dx; c.gy = c.y; c.rest = 0.4; } }); };
  N.fall = c => { letgo(c); calm(g, c); g._leave(c); c.papers = 1; g.ev({ k: 'copies', how: 'fall', x: c.x, y: c.y }); };
  const cut = (w, dt) => { const q = w.cut; q.t += dt; for (const c of copiesOf(w)) if (!(q.n & c.no) && q.t > 0.28 * c.no && !(c.stumble > 0) && !(c.fx.stun > 0)) { q.n |= c.no; g._move(c, 'hit'); c.mt = 0; const h = g._near(c); if (h && hyp(h.x - c.x, h.y - c.y) < 2.4) g._hurtHero(h, c, 0.4, 'small'); } if (q.t > 1) w.cut = null; };
  N.dry = e => { e.dry = 1; e.phase = 2; e.thirst = 0; e.drinks = 0; calm(g, e); g.ev({ k: 'ink', how: 'dry', x: e.x, y: e.y }); S.say('dry'); };
  N.fill = e => { e.ink = INK.shots; e.dry = 0; e.phase = 1; e.drinks = 0; e.rest = 0.5; e.small = 1; g.ev({ k: 'ink', how: 'full', x: e.x, y: e.y }); };
  /* somebody walks by the rule */
  const goTo = (e, x, y, v, dt) => { const dx = x - e.x, dy = y - e.y, d = hyp(dx, dy); if (d < 0.12) { if (e.hurtT <= 0) g._move(e, 'idle'); return 0; } const m = min(d, v * (e.fx.slow > 0 ? 0.6 : 1) * dt) / d; e.x += dx * m; e.y += dy * m; if (abs(dx) > 0.3) e.face = dx > 0 ? 1 : -1; if (e.hurtT <= 0) g._move(e, 'walk'); return d; };
  N.goTo = goTo;
  N.walk = (e, dt) => {
    if (e.of) { const w = lead(e); if (!w) return false; e.small = 9; const s = w.face || 1, G = g.ground; if (w.star || w.wind) { g._look(e, T.x); g._move(e, 'windup'); return true; } if (e.move === 'hit' && e.mt < 0.35) return true; const d = goTo(e, clamp(w.x - s * (e.no > 1 ? 1.45 : 0.85), G.x0 + 0.5, G.x1 - 0.5), clamp(w.y + (e.no > 1 ? 0.8 : -0.7), 0.6, 7), 4.4, dt); if (d < 0.4) e.face = s; return true; }
    if (e.dry) {
      e.small = 9; e.rest = 0.5; e.thirst += dt; const G = g.ground; let p = null, bd = 1e9; for (const q of N.pools) { const d = hyp(q.x - e.x, q.y - e.y) + (near(T, q.x, q.y) < q.r + 1 ? 6 : 0); if (d < bd) { bd = d; p = q; } } const w = N.wet && N.wet(e); if (w && hyp(w.x - e.x, w.y - e.y) < bd) p = w;
      if (!p) { if (e.thirst > 7) N.fill(e); const s = e.x > T.x ? 1 : -1; goTo(e, clamp(T.x + s * 5, G.x0 + 1, G.x1 - 1), clamp(e.y, 1, 6.6), 1.6, dt); g._look(e, T.x); return true; }
      if (!p.free && near(T, p.x, p.y) < p.r + 0.95) { S.say('on the puddle'); const s = e.x > p.x ? 1 : -1; e.drinks = 0; goTo(e, clamp(p.x + s * 2.7, G.x0 + 1, G.x1 - 1), clamp(p.y, 1, 6.6), 2, dt); g._look(e, T.x); if (e.thirst > 14) N.fill(e); return true; }
      if (hyp(p.x - e.x, p.y - e.y) > 0.45) { goTo(e, p.x, p.y, 3, dt); return true; } if (!e.drinks) g.ev({ k: 'ink', how: 'drinks', x: e.x, y: e.y }); e.drinks += dt; if (e.hurtT <= 0) g._move(e, 'drink'); if (e.drinks >= INK.drink) { if (!p.free) p.left = 0; N.drinks++; e.sips = (e.sips || 0) + 1; N.fill(e); } return true;
    }
    return false;
  };
  N.step = dt => {
    const L = g.enemies.slice(), G = g.ground;
    for (const e of L) {
      if (e.dead) continue; if (e.born > 0) { e.born -= dt; e.y += dt * 1.6; e.rest = 0.3; } if (e.kind === 'triplicate' && !e.pair) N.pair(e); if (!e.awake || e.enter) { fresh(e); continue; } const f = fresh(e);
      if (e.kind === 'nayblock') { if (f) { const h = g._near(e), s = e.face; if (e.attack === 'Refuse Again') { const a = e.dir, r = h ? hyp(h.x - e.x, h.y - e.y) : 2; for (let i = 0; i < 3; i++) N.no(e.x + Math.cos(a) * (r * 0.4 + i * 1.15), e.y + Math.sin(a) * (r * 0.4 + i * 0.7), e.id); } else if (e.attack === 'Refuse') N.no(h ? h.x * 0.8 + e.x * 0.2 : e.x + s, h ? h.y * 0.8 + e.y * 0.2 : e.y, e.id); else if (g.rnd() < 0.4) N.no(e.x + s * 0.85, e.y, e.id); } }
      else if (e.kind === 'triplicate') { if (f && (e.attack !== 'small' || g.rnd() < 0.35)) e.cut = { t: 0, n: 0 }; if (e.cut) cut(e, dt); }
      else if (e.lost > 0) { e.lost -= dt; if (e.hurtT <= 0) g._move(e, 'stun'); e.face = Math.sin(g.t * 5 + e.id) > 0 ? 1 : -1; if (e.lost <= 0) { letgo(e); const w = living(g).find(q => q.kind === 'triplicate' && !q.enter && copiesOf(q).length < 4); if (w) { e.of = w.id; e.no = 1 + copiesOf(w).length % 2; e.lost = 0; } else N.fall(e); } }
      else if (e.kind === 'wellspit' && !e.dry) { if (e.ink === undefined) e.ink = INK.shots; if (f) { const h = g._near(e); e.ink--; if (h && (e.attack !== 'small' || g.rnd() < 0.35)) N.pool(h.x + (e.x - h.x) * 0.12, h.y + 0.2); if (e.ink <= 0) N.dry(e); } }
      else if (e.kind === 'red_tape' && e.roll) { const q = e.roll; q.t += dt; const k = min(1, q.t / q.dur); e.x = q.x0 + (q.x1 - q.x0) * k; e.y = q.y0 + (q.y1 - q.y0) * k; g._move(e, 'roll'); if (k >= 1) { e.roll = null; letgo(e); e.rest = 0.7; g._move(e, 'idle'); const r = add(g, { kind: 'ribbon6', flat: 1, x: (q.x0 + q.x1) / 2, y: (q.y0 + q.y1) / 2, x0: q.x0, y0: q.y0, x1: q.x1, y1: q.y1, left: RIB, by: e.id, state: 'tight' }); N.ribbons.push(r); g.ev({ k: 'ribbon', how: 'tied', x: r.x, y: r.y }); S.say('first ribbon'); } }
      else if (e.kind === 'half_landing' && e.flat > 0) { e.flat -= dt; if (e.hurtT <= 0 || e.move !== 'hurt') g._move(e, 'flat'); if (e.flat <= 0) { e.flat = 0; letgo(e); e.rest = 0.7; g._move(e, 'idle'); } }
    }
    N.top = L.some(e => !e.dead && e.flat > 0 && near(T, e.x, e.y) < 2.5) ? 1 : 0; if (N.top) S.say('top step');
    for (let i = N.stamps.length - 1; i >= 0; i--) { const q = N.stamps[i]; q.left -= dt; if (q.left <= 0) { q.gone = true; N.stamps.splice(i, 1); continue; } for (const h of g.heroes) if (!h.down && hyp(h.x - q.x, h.y - q.y) < q.r) h.fx.slow = max(h.fx.slow, 0.12); for (const e of g.enemies) if (!e.dead && !e.boss && e.id !== q.by && e.z < 0.6 && hyp(e.x - q.x, e.y - q.y) < q.r) e.fx.slow = max(e.fx.slow, 0.12); if (!q.trod && q.t > 0.5 && S.walk.go && near(T, q.x, q.y) < q.r) { q.trod = 1; N.trod++; S.say('on the word'); } }
    for (let i = N.pools.length - 1; i >= 0; i--) { const q = N.pools[i]; q.left -= dt; if (q.left <= 0) { q.gone = true; N.pools.splice(i, 1); } }
    for (let i = N.ribbons.length - 1; i >= 0; i--) { const q = N.ribbons[i]; q.left -= dt; if (q.state === 'falls') { if (q.t > 0.5) { q.gone = true; N.ribbons.splice(i, 1); } continue; } if (q.left <= 0 || g.phase !== 'fight') { put(q, 'falls'); continue; } for (const h of g.heroes) if (!h.down && toLine(h.x, h.y, q) < 0.32) h.fx.slow = max(h.fx.slow, 0.7); }
    void G;
  };
  N.turned = (e, a) => { if (e.kind === 'triplicate') { e.cut = null; for (const c of copiesOf(e)) dizzy(g, c, 1.5); void a; } };
  N.red = q => {
    const e = q.e; if (!q.a || !e || e.dead) return; if (q.a.name === 'Bind' && e.kind === 'red_tape') { const G = g.ground; e.wind = null; hold(e); e.roll = { x0: e.x, y0: e.y, x1: clamp(q.x + Math.cos(q.dir) * q.len, G.x0 + 0.7, G.x1 - 0.7), y1: clamp(q.y + Math.sin(q.dir) * q.len, 0.7, 6.9), t: 0, dur: 0.42 }; }
    if (q.a.name === 'Lie Down') { e.wind = null; hold(e); e.flat = FLAT; e.x = clamp(e.x + Math.cos(q.dir) * 1.1, g.ground.x0 + 1, g.ground.x1 - 1); g._move(e, 'flat'); g.ev({ k: 'flat6', x: e.x, y: e.y }); S.say('lies down'); }
  };
  N.damage = (h, e, n) => { if (N.top) n *= 1.2; return e.lost > 0 ? n * 1.6 : e.flat > 0 ? n * 1.5 : e.dry ? n * 1.3 : n; };
  N.hurt = (h, e, how) => { if (e && e.kind === 'red_tape' && (how === 'byStar' || how === 'byRed') && !(g.t - (e.tiedAt || -9) < 1)) { e.tiedAt = g.t; N.caught++; S.say('bow'); } };
  N.die = e => { if (e.kind === 'triplicate') { const L = copiesOf(e); for (const c of L) { calm(g, c); c.of = 0; c.lost = LOST; hold(c); g._move(c, 'stun'); } if (L.length) { g.ev({ k: 'copies', how: 'lost', x: e.x, y: e.y }); S.say('copies lost'); } } if (e.kind === 'red_tape') { let n = 0; for (const q of N.ribbons) if (q.by === e.id && q.state === 'tight') { put(q, 'falls'); n++; } if (n) { g.ev({ k: 'ribbon', how: 'falls', x: e.x, y: e.y }); S.say('ribbons fall'); } } };
  return N;
}
/* puts the parts together: the helpers of chapter 4, paper and ink, and the own hooks of the stage */
function desk(g, make, force) {
  return stage(g, S => {
    const N = S.N = office(g, S), R = make(S), q = Object.assign({}, R);
    R.step = dt => { N.step(dt); if (q.step && !g.result) q.step(dt); }; R.red = (r, any) => { N.red(r); if (q.red) q.red(r, any); }; R.die = e => { N.die(e); if (q.die) q.die(e); }; R.turned = (e, a) => { N.turned(e, a); if (q.turned) q.turned(e, a); };
    R.walk = (e, dt, gap) => q.walk && q.walk(e, dt, gap) || N.walk(e, dt); R.damage = (h, e, n, src, crit) => { n = N.damage(h, e, n); return q.damage ? q.damage(h, e, n, src, crit) : n; }; R.hurt = (h, e, n, how) => { N.hurt(h, e, how); return q.hurt ? q.hurt(h, e, n, how) : n; }; return R;
  }, force || FORCE);
}
const RULES = {
  /* =================================================================== 6-1 Please Wait Here: who waits at the painted line surprises them */
  '6-1': {
    teach: ['wait6', 'no6'],
    attach: g => desk(g, S => {
      const T = g.team, N = S.N, W = g.stage.groups.map((q, n) => add(g, { kind: 'wait6', flat: 1, x: q.x - 6.7, y: 3.8, n, state: 'waits', k: 0, tap: 1 })); let polite = 0; quiet(g, S, { x: 30, what: 'badges', gift: { health: 0.12, points: 1 } });
      const R = { goal: null,
        wake(q, i) { const w = W[i]; if (!w) return; if (w.state === 'green') { for (const e of g.enemies) if (!e.dead && e.awake) dizzy(g, e, 3.4); g._points(1); g.say('they are polite'); } else { put(w, 'crossed'); g._warnT = min(g._warnT, 0.5); } },
        step(dt) {
          R.goal = { kind: 'trod', n: N.trod, max: 3 }; if (g.phase === 'fight') return;
          for (const w of W) { if (w.state !== 'waits') continue; const d = w.x - T.x; if (d < -0.3) { put(w, 'crossed'); w.tap = 0; g.ev({ k: 'wait6', how: 'crossed', n: w.n, x: w.x, y: T.y }); S.say('crossed'); continue; } if (d < 2.6 && still(g, S)) { w.k += dt / 1.3; if (w.k >= 1) { put(w, 'green'); w.tap = 0; polite++; g.ev({ k: 'wait6', how: 'green', n: polite, x: w.x, y: T.y }); S.say('next please'); } } else w.k = max(0, w.k - dt); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), N.trod < 4 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 6-2 White, Pink, Yellow: the colour that shines, before the white one */
  '6-2': {
    teach: ['copies'],
    attach: g => desk(g, S => {
      const N = S.N, C = g.stage.groups[1].x, EVERY = 20, KEY = ['triplicate', 'triplicate_pink', 'triplicate_yellow'], need = g.rnd() < 0.5 ? [2, 1, 0] : [1, 2, 0], P = add(g, { kind: 'press6', x: C, y: 0.75, state: 'sleeps', k: 0, n: 0 }), H = add(g, { kind: 'sheets6', flat: 1, x: C, y: 0, need, have: 0, state: 'off' }); let on = 0, have = 0, next = EVERY, prints = 0; quiet(g, S, { x: 30, what: 'drying', gift: { ult: 12, points: 1 } });
      const print = () => { prints++; P.n = prints; put(P, 'prints'); next = EVERY; g.ev({ k: 'press', n: prints, x: P.x, y: P.y }); const w = g._add('triplicate', C + (g.rnd() - 0.5) * 2.4, 1.5, { hp: g.stage.groups[1].hp, attack: g.stage.groups[1].attack }, false); w.born = 0.8; if (prints % 2 === 0 && living(g).length < 7) g._enter('nayblock', g.rnd() < 0.5 ? -1 : 1, { hp: 1, attack: 1.2 }, 0); S.say('it prints'); };
      const finish = () => { on = 2; put(P, 'rests'); g._points(2); g._second = null; g.say('three sheets'); for (const e of living(g)) { calm(g, e); if (PAPER[e.kind] !== undefined) { e.lost = 0; N.fall(e); } else dizzy(g, e, 3.5); } };
      const R = { goal: null, hold: () => on === 1,
        wake(q, i) { if (i !== 1) return; on = 1; put(H, 'on'); put(P, 'waits'); g.say('three colours'); },
        die(e) { const c = PAPER[e.kind]; if (on !== 1 || c === undefined) return; if (c !== need[have]) { S.say('wrong colour'); return; } have++; H.have = have; H.t = 0; add(g, { kind: 'sheet6', c, x: e.x, y: e.y, n: have, state: 'flies' }); g.ev({ k: 'sheet', n: have, c, x: e.x, y: e.y }); if (have >= 3) finish(); else g.say('sheet ' + have); },
        step(dt) {
          for (const q of g.things) if (q.kind === 'sheet6' && q.t > 1) q.gone = true; R.goal = { kind: 'sheets', n: have, max: 3 }; for (const e of g.enemies) e.shine = on === 1 && !e.dead && KEY[need[have]] === e.kind ? 1 : 0; if (on !== 1 || g.phase !== 'fight') return;
          next -= dt; P.k = clamp(1 - next / EVERY, 0, 1); if (P.state === 'prints' && P.t > 1.2) put(P, 'waits'); if (next > 1.4 && !g._second && !g.enemies.some(e => !e.dead && PAPER[e.kind] !== undefined)) next = 1.4; if (next <= 0) print();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), prints < 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 6-3 Back in Five Minutes: the wood takes nearly nothing. After each blow the light looks out */
  '6-3': {
    teach: ['shutter'],
    attach: g => desk(g, S => {
      const T = g.team, L = add(g, { kind: 'nine6', state: 'off', x: 0, y: 0, k: 0 }); let K = null, base = null, up = 0, wait = 0, seat = 8, used = 0, blocked = 0, again = 0, ph = 1; quiet(g, S, { x: 28, what: 'umbrellas', gift: { health: 0.15 } });
      const AT = n => K.d.attacks.find(a => a.name === n), fresh = () => { const f = K.move === 'hit' && (K._m9 !== 'hit' || K.mt < K._t9); K._m9 = K.move; K._t9 = K.mt; return f; };
      const lift = sec => { if (K.dead) return; const was = up > 0; up = max(up, sec); calm(g, K); K.stumble = 0; K.fx.stun = 0; hold(K); K.hopT = 0; put(L, 'open'); g._move(K, 'open'); if (!was) g.ev({ k: 'shutter', how: 'up', x: K.x, y: K.y }); S.say('shutter up'); };
      const R = { goal: null,
        wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'window_nine'); base = comes(g, K, () => ph > 1 ? 2.3 : 1.7, 3); put(L, 'shut'); },
        turned(e, a) { if (e === K && a.name === 'Shutter') blocked = 1; }, skill() { if (up > 0) { used++; if (used === 3) S.say('three skills'); } },
        damage: (h, e, n) => e !== K ? n : up > 0 ? n * 1.55 : n * 0.2,
        red(q) { if (q.chair) { put(q.chair, 'lands'); q.chair.left = 3.5; } else if (K && q.e === K && q.a.name === 'Counter Push') { if (ph > 1 && !again) again = 0.35; else again = 0; } },
        step(dt) {
          if (!K) return; R.goal = { kind: 'used9', n: min(3, used), max: 3 }; for (const c of g.things) if (c.kind === 'chair6' && c.state === 'lands') { c.left -= dt; if (c.left <= 0) c.gone = true; } if (K.dead) { if (L.state !== 'off') put(L, 'off'); return; } L.x = K.x; L.y = K.y; L.k = up;
          if (ph < 2 && K.hp <= K.hpMax * 0.5) { ph = K.phase = 2; g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.ev({ k: 'shutter', how: 'half', x: K.x, y: K.y }); S.say('one hinge'); } const f = fresh();
          if (blocked) { blocked = 0; lift(4.5); g.ev({ k: 'open9', x: K.x, y: K.y }); g.say('it stays open'); return; }
          if (up > 0) { up -= dt; if (K.hurtT <= 0 || K.move !== 'hurt') g._move(K, 'open'); g._warnT = max(g._warnT, 0.9); if (up <= 0) { up = 0; letgo(K); K.rest = 0.6; put(L, 'shut'); g._move(K, 'idle'); g.ev({ k: 'shutter', how: 'down', x: K.x, y: K.y }); } return; }
          if (again > 0 && again < 1) { again -= dt; if (again <= 0) { again = 2; letgo(K); K.rest = 0; g._warn(K, AT('Counter Push'), false); } return; } if (K.stumble > 0 || K.fx.stun > 0) { if (!wait) wait = 0.01; }
          if (f && K.attack !== 'small') wait = 0.4; if (wait > 0) { wait -= dt; if (wait <= 0) { wait = 0; lift(ph > 1 ? 2.9 : 2.1); } return; } base(dt); seat -= dt;
          if (seat <= 0 && free(K) && !g.reds.length && !(K.hopT > 0)) { seat = ph > 1 ? 9 : 11; const a = AT('Take a Seat'), G = g.ground; calm(g, K); K.attack = a.name; g._look(K, T.x); g._move(K, 'windup'); K.mt = 0; let id = 0, n = 0; for (const h of g.heroes) if (!h.down) { const x = clamp(h.x + (g.rnd() - 0.5) * 1.2, G.x0 + 1, G.x1 - 1), y = clamp(h.y + (g.rnd() - 0.5), 0.9, 6.8), q = red(g, K, a, { shape: 'circle', x, y, r: 1.15, dur: 1.6 + n * 0.1 }); q.chair = add(g, { kind: 'chair6', x, y, dur: q.dur, n: n++, state: 'falls' }); id = q.id; } K.wind = { a, t: 0, dur: 1.9, red: id }; g.ev({ k: 'chairs', n }); S.say('take a seat'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), used >= 3 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 6-4 Cut Here: only the ribbon with a loose end can be cut */
  '6-4': {
    teach: ['tape6'],
    attach: g => desk(g, S => {
      const T = g.team, N = S.N, TA = []; g.stage.groups.forEach((q, s) => [-6.6, 0, 6.6].forEach((d, i) => TA.push(add(g, { kind: 'tape6', x: q.x + d, y: 1.1, set: s, i, n: s * 3 + i, state: 'tied', cut: 0, tap: 0 })))); let set = -1, cut = 0; quiet(g, S, { x: 35, what: 'stamps', gift: { ult: 12, points: 1 } });
      const rest = () => TA.filter(t => t.set === set && (t.state === 'tied' || t.state === 'loose')), loose = () => { const l = TA.filter(t => t.set === set && t.state === 'tied'); if (!l.length) return; const far = l.slice().sort((a, b) => abs(b.x - T.x) - abs(a.x - T.x)), t = g.rnd() < 0.6 ? far[0] : l[Math.floor(g.rnd() * l.length)]; put(t, 'loose'); t.tap = 1; g.ev({ k: 'loose', x: t.x, y: t.y }); S.say('loose end'); };
      const snip = t => {
        put(t, 'cut'); t.tap = 0; cut++; g.ev({ k: 'tapecut', n: cut, x: t.x, y: t.y }); g.say('cut ' + cut); const e = living(g).filter(q => !q.enter).sort((a, b) => hyp(a.x - t.x, a.y - t.y) - hyp(b.x - t.x, b.y - t.y))[0]; if (e) { letgo(e); knock(g, e, e.hpMax * 0.16); if (!e.dead) dizzy(g, e, 2.4); } else g._points(1);
        if (!rest().length) { for (const q of TA) if (q.set === set) put(q, 'open'); for (const q of living(g)) if (!q.enter) dizzy(g, q, 3.4); g._points(2); g.ev({ k: 'doors6', x: T.x, y: 1 }); g.say(set ? 'doors open 2' : 'doors open'); } else loose();
      };
      const R = { goal: null, wake(q, i) { set = i; loose(); }, hold() { if (set < 0 || !rest().length) return false; S.say('cut the rest'); return true; },
        step(dt) { R.goal = { kind: 'tapes', n: cut, max: 6 }; for (const t of TA) { if (t.state !== 'loose') continue; if (near(T, t.x, t.y + 0.5) < 1.45 && still(g, S)) { t.cut += dt / 0.8; if (t.cut >= 1) snip(t); } else t.cut = max(0, t.cut - dt * 0.7); } },
        end: won => [won ? 1 : 0, nobodyFell(g), N.caught ? 0 : 1] }; return R;
    })
  },
  /* =================================================================== 6-5 The Ink Cellar: Posy closes five taps. Stay near her */
  '6-5': {
    teach: ['posy'],
    attach: g => desk(g, S => {
      const T = g.team, N = S.N, q0 = g.stage.groups[0], X = [-10, -5, 0, 5, 10].map(d => q0.x + d), P = add(g, { kind: 'posy6', x: q0.x - 11.6, y: 2.3, hp: 100, n: 0, state: 'waits', face: 1 }), TP = X.map((x, n) => add(g, { kind: 'tap6', x, y: 0.6, n, state: 'runs', k: 0 })), FL = X.map((x, n) => add(g, { kind: 'ink6', flat: 1, n, x, y: 6, x0: x - 2.5, x1: x + 2.5, y0: 4.5, dry: 0, state: 'wet' }));
      const MORE = [[['wellspit', 2], ['triplicate', 1]], [['wellspit', 2], ['nayblock', 2]], [['nayblock', 2], ['triplicate', 1], ['wellspit', 1]]]; let w = 0, age = 0, run = null, next = 5, done = 0;
      N.wet = e => { let b = null, d0 = 1e9; for (const f of FL) if (f.dry < 0.4) { const x = clamp(e.x, f.x0 + 0.5, f.x1 - 0.5), d = abs(x - e.x) + max(0, 5 - e.y); if (d < d0) { d0 = d; b = { x, y: max(e.y, 5.1), r: 0.7, free: 0 }; } } return b; };
      const send = () => { const l = MORE[w++]; age = 0; let k = 0; for (const [id, n] of g._cut(l)) for (let i = 0; i < n; i++, k++) g._enter(id, k % 2 ? -1 : 1, { hp: q0.hp, attack: q0.attack * 1.05 }, (k >> 1) * 1.2); g.ev({ k: 'more', from: 'both' }); g.say('wave ' + (w + 1)); }, off = () => { if (run) { run.e.job = 0; letgo(run.e); run = null; } next = g.range([4.4, 6.2]); };
      const R = { goal: null, hold() { if (done) return false; if (w < MORE.length) send(); return true; }, wake() { put(P, 'walks'); g.say('posy starts'); },
        walk(e, dt) { if (!run || run.e !== e || run.st !== 'runs') return false; const s = e.x < P.x ? -1 : 1; if (N.goTo(e, P.x + s * (0.7 + e.r), P.y + 0.2, 4, dt) > 0.3) return true; run.st = 'lifts'; run.t = 0; hold(e, e.d.attacks[0]); e.face = -s; g._move(e, 'windup'); e.mt = 0; return true; },
        step(dt) {
          R.goal = { kind: 'taps', n: P.n, max: 5 }; for (const f of FL) if (f.state === 'dries') { f.dry = min(1, f.dry + dt / 1.4); if (f.dry >= 1) put(f, 'dry'); } for (const h of g.heroes) if (!h.down && h.y > 4.5) { const f = FL.find(q => h.x >= q.x0 && h.x < q.x1); if (f && f.dry < 0.5) { h.fx.slow = max(h.fx.slow, 0.12); S.say('wet feet'); } }
          if (g.phase !== 'fight' || done) return; age += dt; P.near = near(T, P.x, P.y) < 2.8 ? 1 : 0; const t = TP[P.n];
          if (P.state === 'falls') { if (P.t > 2.6) { put(P, 'walks'); g.ev({ k: 'posy', how: 'up', x: P.x, y: P.y }); S.say('posy up'); } }
          else if (P.state === 'walks') { const dx = t.x - P.x, dy = 1.7 - P.y, d = hyp(dx, dy); if (d > 0.1) { const m = min(d, 2.5 * dt) / d; P.x += dx * m; P.y += dy * m; P.face = dx > 0 ? 1 : -1; } else { put(P, 'turns'); put(t, 'turns'); } }
          else if (P.state === 'turns') { t.k = min(1, t.k + dt / (P.near ? 5.6 : 7.4)); if (t.k >= 1) { put(t, 'shut'); put(FL[P.n], 'dries'); P.n++; g.ev({ k: 'tap6', n: P.n, x: t.x, y: t.y }); g._points(1); if (P.n < 5) { put(P, 'walks'); g.say('tap ' + P.n); } else { done = 1; put(P, 'cheers'); off(); g.say('all taps'); g.ev({ k: 'posy', how: 'done', x: P.x, y: P.y }); for (const e of living(g)) if (!e.enter) dizzy(g, e, 4); return; } } }
          if (w < MORE.length && (age > 22 || age > 5 && living(g).length <= 1)) send();
          if (run) {
            const e = run.e; run.t += dt; if (e.dead || e.stumble > 0 || e.fx.stun > 0 || run.t > 9 || e.hp < run.hp - e.hpMax * 0.1) { if (!e.dead) { if (e.hp < run.hp - e.hpMax * 0.1) S.say('stopped him'); } off(); return; }
            if (run.st === 'lifts' && run.t > 0.95) { letgo(e); g._move(e, 'hit'); e.mt = 0; e.rest = 0.8; if (P.state !== 'falls') { if (P.state === 'turns') put(t, 'runs'); P.hp = max(5, P.hp - 17); put(P, 'falls'); g.ev({ k: 'posy', how: 'hit', x: P.x, y: P.y, hp: P.hp }); S.say('posy hit'); } if (e.kind === 'nayblock') N.no(P.x, P.y + 0.5, e.id); off(); } return;
          }
          next -= dt; if (next > 0 || P.state === 'falls') return; const l = living(g).filter(e => free(e) && (e.kind === 'nayblock' || e.kind === 'triplicate')); if (!l.length) { next = 1.4; return; } const e = l[Math.floor(g.rnd() * l.length)]; run = { e, st: 'runs', t: 0, hp: e.hp }; e.job = 1; calm(g, e); S.say('at posy');
        },
        end: won => [won ? 1 : 0, nobodyFell(g), P.hp > 50 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 6-6 One Step More: the step without a shadow */
  '6-6': {
    teach: ['step6'],
    attach: g => desk(g, S => {
      const T = g.team, C = g.stage.groups[1].x, LA = [-8, -3, 3, 8].map((d, n) => add(g, { kind: 'lamp6', x: C + d, y: 0.5, n, state: 'lit' })), DK = add(g, { kind: 'dark6', flat: 1, state: 'off', k: 0 }); let K = null, st = '', t = 0, ph = 1, out = 0, fell = 0, slid = 0, SL = [], ex = 0, ey = 0, slide = null, was = 0; quiet(g, S, { x: 28, what: 'shoes', gift: { health: 0.15 } });
      const AT = n => K.d.attacks.find(a => a.name === n), go = s => { st = s; t = 0; }, clearSteps = () => { for (const q of SL) q.gone = true; SL = []; };
      const hide = () => {
        calm(g, K); letgo(K); K.stumble = 0; K.awake = false; K.unseen = 1; const G = g.ground, pts = []; for (let i = 0; i < 90 && pts.length < 5; i++) { const x = G.x0 + 2 + g.rnd() * (G.x1 - G.x0 - 4), y = 1.3 + g.rnd() * 5; if (near(T, x, y) > 2.4 && pts.every(p => hyp(p[0] - x, (p[1] - y) * 1.3) > 2.7)) pts.push([x, y]); } while (pts.length < 3) pts.push([clamp(T.x + 4 * (pts.length - 1), G.x0 + 1, G.x1 - 1), 3.8]);
        const k = Math.floor(g.rnd() * pts.length); SL = pts.map((p, i) => add(g, { kind: 'step6', flat: 1, x: p[0], y: p[1], real: i === k ? 0 : 1, k: 0, tap: 1, state: 'lies' })); K.x = pts[k][0]; K.y = pts[k][1]; g.ev({ k: 'hides6', x: K.x, y: K.y }); S.say('it hides'); go('hidden');
      };
      const seen = () => { K.unseen = 0; K.awake = true; K.hopT = 0; clearSteps(); };
      const R = { goal: null,
        wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'forty_first_step'); own(K, {}); go('starts'); },
        turned(e, a) { if (e === K && a.name === 'Stumble') was = 1; }, damage: (h, e, n) => e !== K ? n : K.stumble > 0 ? n * 1.3 : n * 0.9,
        hurt: (h, e, n, how) => { if (e === K && K.attack === 'Stumble' && how === 'byStar' && !(g.t - (K.felt || -9) < 1)) { K.felt = g.t; fell++; S.say('stumbled'); } return n; },
        red(q) { if (q.e === K && q.a.name === 'Down the Stairs') { K.wind = null; hold(K); const G = g.ground; slide = { x0: K.x, y0: K.y, x1: clamp(q.x + Math.cos(q.dir) * q.len, G.x0 + 1.3, G.x1 - 1.3), y1: clamp(q.y + Math.sin(q.dir) * q.len, 1, 6.6), t: 0 }; slide.dur = max(0.4, hyp(slide.x1 - K.x, slide.y1 - K.y) / 13); g.ev({ k: 'sledge', x: K.x, y: K.y }); go('slides'); } },
        step(dt) {
          if (!K) return; t += dt; R.goal = { kind: 'stumbles', n: fell, max: 1 }; if (DK.state === 'on') DK.k = min(1, DK.k + dt / 1.2); if (K.dead) { K.unseen = 0; clearSteps(); if (DK.state === 'on') put(DK, 'off'); for (const l of LA) if (l.state === 'out') put(l, 'lit'); return; }
          const share = K.hp / K.hpMax, want = share < 0.5 ? 4 : share < 0.62 ? 3 : share < 0.75 ? 2 : share < 0.88 ? 1 : 0; while (out < want) { const l = LA[out++]; put(l, 'out'); g.ev({ k: 'lampout', n: out, x: l.x, y: l.y }); S.say(out < 4 ? 'a lamp goes out' : 'dark'); }
          if (ph < 2 && out > 3) { ph = K.phase = 2; put(DK, 'on'); g.ev({ k: 'phase', enemy: K.id, n: 2 }); } if (ph > 1 && !K.dead && st !== 'hidden') { K.unseen = K.stumble > 0 || K.wind || K.star || K.move === 'hit' ? 0 : min(0.86, (K.unseen || 0) + dt * 2); }
          const mv = hyp(K.x - ex, K.y - ey); if (ph > 1 && mv > 0.55) { if (st !== 'hidden') add(g, { kind: 'foot6', flat: 1, x: K.x, y: K.y + 0.1, dir: Math.atan2(K.y - ey, K.x - ex), side: (K.fn = 1 - (K.fn || 0)), left: 1.5, state: 'lit' }); ex = K.x; ey = K.y; } else if (mv > 3) { ex = K.x; ey = K.y; } for (const q of g.things) if (q.kind === 'foot6') { q.left -= dt; if (q.left <= 0) q.gone = true; }
          if (st === 'starts') { if (t > 0.5) hide(); return; }
          if (st === 'hidden') {
            g._warnT = max(g._warnT, 1); K.awake = false; let hit = null; for (const q of SL) { const on = still(g, S) && hyp(T.x - q.x, (T.y - q.y) * 1.1) < 1.25; q.k = on ? q.k + dt / 0.35 : 0; if (q.k >= 1 && q.state === 'lies') hit = q; }
            if (hit) { if (hit.real) { put(hit, 'creaks'); hit.tap = 0; g.ev({ k: 'creak', x: hit.x, y: hit.y }); S.say('only a step'); } else { seen(); g._points(1); g.ev({ k: 'found6', x: K.x, y: K.y }); g.say('found it'); dizzy(g, K, 4.6); go('fights'); slid = 0; } return; }
            if (t > (ph > 1 ? 6.4 : 7.4)) { seen(); const s = g.rnd() < 0.5 ? 1 : -1, G = g.ground; K.x = clamp(T.x + s * 1.9, G.x0 + 1, G.x1 - 1); K.y = clamp(T.y + (g.rnd() - 0.5) * 1.6, 1, 6.6); g.ev({ k: 'jumps6', x: K.x, y: K.y }); S.say('it jumps up'); g._warn(K, AT('Stumble'), true); if (K.star) K.star.dur = K.wind.dur = ph > 1 ? 1.15 : 1.3; go('jumps'); } return;
          }
          if (st === 'jumps') { if (K.star || K.wind) return; if (was) { was = 0; K.stumble = 3; } go('fights'); slid = 0; return; }
          if (st === 'slides') { slide.t += dt; const k = min(1, slide.t / slide.dur); K.x = slide.x0 + (slide.x1 - slide.x0) * k; K.y = slide.y0 + (slide.y1 - slide.y0) * k; K.face = slide.x1 > slide.x0 ? 1 : -1; g._move(K, 'slide'); if (k >= 1) { letgo(K); dizzy(g, K, 3.1); g.ev({ k: 'laughs6', x: K.x, y: K.y }); S.say('it laughs'); go('fights'); t = 6; } return; }
          if (st === 'fights') { if (K.stumble > 0 || K.fx.stun > 0) { t = min(t, 7.5); return; } if (!slid && t > 3.2 && free(K) && !g.reds.length && !(K.hopT > 0)) { slid = 1; const a = AT('Down the Stairs'), G = g.ground, far = T.x > (G.x0 + G.x1) / 2 ? -1 : 1, dir = Math.atan2(clamp(T.y - K.y, -1.6, 1.6), T.x - K.x || far); calm(g, K); K.attack = a.name; g._look(K, T.x); g._move(K, 'windup'); K.mt = 0; const q = red(g, K, a, { shape: 'line', x: K.x, y: K.y, dir, len: 8.6, w: 2, dur: 1.6 }); K.wind = { a, t: 0, dur: 1.6, red: q.id }; return; } if (t > 9.5 && free(K) && !g.reds.length) hide(); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), fell <= 1 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 6-7 Paper Slide: every ten seconds the old forms come down. A doorway is safe */
  '6-7': {
    teach: ['slide6'],
    attach: g => desk(g, S => {
      const T = g.team, D = []; for (let x = 6.5, n = 0; x < g.stage.len - 2; x += 8.4, n++) D.push(add(g, { kind: 'door6', x, y: 0.5, n, state: 'stands', tap: 0 })); const Q = add(g, { kind: 'slide6', flat: 1, state: 'calm', x: 0, y: 3.8, n: 0 }), LD = [11, 25, 39, 53, 67, 81]; let wait = 6.5, touched = 0, up = 0, seenIt = {}; quiet(g, S, { x: 60, what: 'attic', gift: { health: 0.12, points: 1 } });
      const door = () => D.find(d => abs(d.x - T.x) < 1.45 && T.y < 2.8), low = () => g.enemies.find(e => !e.dead && e.flat > 0 && e.x > T.x - 0.4 && e.x - T.x < 3.4 && abs(e.y - T.y) < 1.9), safe = () => door() || low();
      const R = { goal: null, safe,
        step(dt) {
          R.goal = { kind: 'landings', n: up, max: 6 }; while (up < 6 && T.x > LD[up]) { up++; g._points(1); g.ev({ k: 'landing', n: up, x: T.x, y: T.y }); if (up === 3) S.say('half way'); } const near1 = Q.state !== 'calm'; for (const d of D) { d.tap = near1 && abs(d.x - T.x) < 13 ? 1 : 0; d.on = abs(d.x - T.x) < 1.45 && T.y < 2.8 ? 1 : 0; }
          if (g.result || g.phase === 'won') return; if (Q.state === 'calm') { wait -= dt * (g.phase === 'fight' ? 1 : 1.25); if (wait <= 0 && !g.cut) { put(Q, 'warn'); seenIt = {}; g._warnT = max(g._warnT, 2.6); g.ev({ k: 'slide', how: 'warn', x: T.x + 10, y: 3.8 }); S.say('paper comes'); } return; }
          if (Q.state === 'warn') { if (safe()) S.say('in the doorway'); if (Q.t > 2.5) { put(Q, 'runs'); Q.x = T.x + 17; Q.n++; g.ev({ k: 'slide', how: 'runs', x: T.x + 8, y: 3.8 }); } return; }
          const x0 = Q.x; Q.x -= 18 * dt; const ok = safe(); if (T.x >= Q.x && T.x < x0 + 0.01) { if (ok) { g._points(1); g.ev({ k: 'slide', how: 'past', x: T.x, y: T.y }); S.say('it goes past'); } else { touched++; g.ev({ k: 'slide', how: 'hits', x: T.x, y: T.y }); S.say('buried'); for (const h of g.heroes) if (!h.down) { bruise(g, h, 0.085); dazed(g, h, 0.55); } g._walk(clamp(T.x - 3.2, g.ground.x0 + 1.5, g.ground.x1 - 1.5), T.y, 'go'); T.approach = false; T.focus = null; } }
          for (const e of g.enemies.slice()) if (!e.dead && e.awake && !seenIt[e.id] && e.x >= Q.x && e.x < x0 + 0.01) { seenIt[e.id] = 1; if (e.flat > 0 || e.enter) continue; if (e.kind === 'half_landing') { dizzy(g, e, 1); continue; } letgo(e); knock(g, e, e.hpMax * 0.14); if (e.dead) continue; dizzy(g, e, 2.7); e.shove = 0.25; e.sxv = -8; e.syv = 0; S.say('they are buried'); }
          if (Q.x < T.x - 17) { put(Q, 'calm'); wait = 7.4; }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), touched ? 0 : 1] }; return R;
    })
  },
  /* =================================================================== 6-8 A Sandwich for a Coat: Oona stops at each painted line, and in a fight she stands behind you */
  '6-8': {
    teach: ['oona'],
    attach: g => desk(g, S => {
      const T = g.team, HOME = g.stage.len - 5, W = [9, 35, 41, 62, 68, 74].map((x, n) => add(g, { kind: 'wait6', flat: 1, x, y: 3.8, n, own: 1, state: 'waits', k: 0 })), GC = add(g, { kind: 'greencoat6', x: HOME + 1.2, y: 1.5, state: 'waits' }), O = add(g, { kind: 'oona6', x: 4.6, y: 2.6, state: 'walks', face: 1, hit: 0, go: 0 }); let line = 0, last = 0, home = 0; quiet(g, S, { x: 38, what: 'chairs', gift: { health: 0.12, rope: 20 } });
      const step = (x, y, v, dt) => { const dx = x - O.x, dy = y - O.y, d = hyp(dx, dy); if (d < 0.12) { O.go = 0; return d; } const m = min(d, v * dt) / d; O.x += dx * m; O.y += dy * m; O.go = 1; if (abs(dx) > 0.2) O.face = dx > 0 ? 1 : -1; return d; };
      const R = { goal: null,
        hold() { if (g.wave < g.waves || home) return false; if (!last) { last = 1; g.say('to the green coat'); } open(g, HOME - 0.6, 3); return true; },
        red(q) { if (g.phase === 'fight' && O.state === 'hides' && inRed(q, O.x, O.y, 0.25)) { O.hit++; O.ouch = 1.2; g.ev({ k: 'oona', how: 'hit', n: O.hit, x: O.x, y: O.y }); S.say('squashed'); } },
        step(dt) {
          R.goal = { kind: 'squash', n: O.hit, max: 0 }; if (O.ouch > 0) O.ouch -= dt; if (home) { if (g.phase !== 'fight' && home === 1 && O.t > 1.3) { home = 2; g.phase = 'fight'; g.nextAt = null; g._clear(); } return; }
          if (g.phase === 'fight') { if (O.state !== 'hides') put(O, 'hides'); if (hyp(O.x - T.x, O.y - T.y) > 11) { O.go = 0; return; } const G = g.ground; step(clamp(T.x - Math.cos(T.dir) * 2.7, G.x0 + 0.8, G.x1 - 0.8), clamp(T.y - Math.sin(T.dir) * 2.2, 0.8, 6.9), 3.9, dt); return; }
          const w = W[line], stop = w && O.x > w.x - 0.75; if (stop) {
            if (O.state !== 'stops') { put(O, 'stops'); O.go = 0; O.face = -1; g.ev({ k: 'oona', how: 'stops', n: line, x: O.x, y: O.y }); S.say('she stops'); } if (near(T, O.x, O.y) < 1.95 && still(g, S)) { w.k += dt / 0.6; if (w.k >= 1) { put(w, 'green'); line++; O.face = 1; put(O, 'walks'); g._points(1); g.ev({ k: 'wait6', how: 'green', n: line, x: w.x, y: O.y }); g.say('line ' + line); } } else w.k = max(0, w.k - dt); return;
          }
          if (O.state !== 'walks') put(O, 'walks'); if (O.x > HOME - 0.3) { home = 1; put(O, 'home'); O.go = 0; put(GC, 'gets'); g.ev({ k: 'oona', how: 'home', x: O.x, y: O.y }); g.say('green coat'); return; } const far = T.x - O.x; step(last ? HOME : min(HOME, max(O.x, T.x + 2.4)), 2.6, far > 5 ? 4.6 : last && near(T, O.x, O.y) > 7 ? 0 : 3.3, dt);
        },
        end: won => [won ? 1 : 0, nobodyFell(g), O.hit ? 0 : 1] }; return R;
    })
  },
  /* =================================================================== 6-9 The Queue: walk round the end. Nobody pushes in */
  '6-9': {
    teach: ['queue6', 'inline'],
    attach: g => desk(g, S => {
      const T = g.team, C = g.stage.groups[0].x, NC = 12, GAP = 1.12, CO = [], TR = [], F = add(g, { kind: 'place6', flat: 1, x: 0, y: 0, state: 'off', k: 0, tap: 0 }); let K = null, ph = 1, st = '', t = 0, next = 2.4, push = 0, pushT = 0, line = 0, blocked = 0, free9 = 7, form = 'line', NU = null, last = '', zone = null, swing = 0, walk0 = null, turn = 0;
      const AT = n => K.d.attacks.find(a => a.name === n), go = s => { st = s; t = 0; };
      for (let i = 0; i < NC; i++) CO.push(add(g, { kind: 'coat6', i, look: i === NC - 1 ? 'green' : i % 6, x: C + 4 + i * GAP, y: 3.8, face: -1, state: 'stands', num: 0, go: 0 }));
      /* the line walks where its first coat has walked */
      const track = () => { const a = TR[0]; if (!a || hyp(a[0] - K.x, a[1] - K.y) > 0.16) TR.unshift([K.x, K.y]); if (TR.length > 160) TR.length = 160; }, spot = l => { let x = K.x, y = K.y; for (const p of TR) { const d = hyp(p[0] - x, p[1] - y); if (d >= l) { const k = l / d; return [x + (p[0] - x) * k, y + (p[1] - y) * k]; } l -= d; x = p[0]; y = p[1]; } return [x + l * (TR.dirx || 1), y]; };
      const rows = i => { const G = g.ground, w = G.x1 - G.x0 - 3, n = NC / 2, k = i >> 1; return [G.x0 + 1.5 + w * (k + 0.5) / n, i % 2 ? 6.75 : 0.75]; };
      const coats = dt => {
        for (const c of CO) {
          let x, y, v = 5; if (form === 'line') [x, y] = spot((c.i + 1) * GAP * (c.bump > 0 ? 0.72 : 1)); else if (form === 'rows') { [x, y] = rows(c.i); if (zone && zone.close) { const k = clamp(zone.k, 0, 1); y += ((c.i % 2 ? 4.65 : 2.95) - y) * k; v = 14; } } else { const a = swing + (c.i % 2 ? 0 : PI), r = 1.6 + (c.i >> 1) * GAP; x = K.x + Math.cos(a) * r; y = K.y + Math.sin(a) * r * 0.62; v = 13; }
          if (c.bump > 0) c.bump -= dt; const dx = x - c.x, dy = y - c.y, d = hyp(dx, dy), m = d > 0.03 ? min(d, max(v, d * 3) * dt) / d : 0; c.x += dx * m; c.y += dy * m; c.go = d > 0.12 ? 1 : 0; c.face = st === 'calm' ? (c.x > T.x ? 1 : -1) : form === 'line' && c.go ? (dx > 0 ? 1 : -1) : T.x > c.x ? 1 : -1; const s = st === 'calm' ? 'turned' : c.go ? 'walks' : 'stands'; if (c.state !== s && c.state !== 'falls') put(c, s);
        }
      };
      const end9 = () => form === 'line' ? spot((NC + 1.6) * GAP) : null;
      const strip = () => { const G = g.ground, a = AT('Closing Time'); calm(g, K); hold(K); K.attack = a.name; g._move(K, 'windup'); K.mt = 0; zone = red(g, K, a, { shape: 'line', x: G.x0, y: 3.8, dir: 0, len: G.x1 - G.x0, w: 3.5, dur: 2.1 }); zone.close = 1; zone.k = 0; S.say('closing time'); go('closes'); };
      const pushed = () => { push++; pushT = 3.4; g.ev({ k: 'pushin', n: push, x: T.x, y: T.y }); g.say('pushing in ' + min(3, push), { n: push }); const a = AT('No Pushing In'), G = g.ground; red(g, K, a, { shape: 'circle', x: clamp(T.x, G.x0 + 1, G.x1 - 1), y: clamp(T.y, 1, 6.6), r: 2.5, dur: 1.3 }); };
      const numbers = () => {      // four coats step out with the numbers 1 to 4
        const G = g.ground, A = [0.5, 2.6, 3.7, 5.8].map(a => a + (g.rnd() - 0.5) * 0.3), o = A.map((a, i) => i).sort(() => g.rnd() - 0.5); NU = { L: [], i: -1, t: 0, ok: 0 }; o.forEach((k, n) => { const a = A[k], e = g._add('numbered_coat', clamp(T.x + Math.cos(a) * 3.5, G.x0 + 0.8, G.x1 - 0.8), clamp(T.y + Math.sin(a) * 2.6, 0.8, 6.8), { hp: g.stage.groups[0].hp, attack: g.stage.groups[0].attack }, false); e.num = n + 1; e.face = T.x > e.x ? 1 : -1; hold(e); NU.L.push(e); }); hold(K); g.ev({ k: 'numbers', n: 4, x: T.x, y: T.y }); S.say('take a number'); go('numbers');
      };
      const R = { goal: null,
        spawn() { K = g.enemies.find(e => e.kind === 'the_queue'); if (!K) return; TR.length = 0; for (let i = 0; i < 120; i++) TR.push([K.x + (i + 1) * 0.17, 3.8]); CO.forEach((c, i) => { c.x = K.x + (i + 1) * GAP; c.y = 3.8; }); },
        wake() { K = g.enemies.find(e => e.kind === 'the_queue'); g.say('queue start'); go('stands'); },
        turned(e, a) { if (e === K) blocked = a.name === 'Move Up' ? 2 : 1; else if (e.num) { e.passed = 1; NU && NU.ok++; } },
        damage: (h, e, n) => e.num ? n : e !== K ? n : st === 'calm' ? n * 1.5 : K.stumble > 0 ? n * 1.3 : n * 0.85,
        red(q) { if (q === zone) { zone = null; if (st === 'closes') { letgo(K); K.rest = 0.6; go('stands'); next = 1.6; } } if (q.a && q.a.name === 'Turn Around') { letgo(K); K.rest = 0.8; form = 'line'; relay(); go('stands'); next = 2; } },
        walk(e, dt) { if (e !== K) return e.num ? true : false; const G = g.ground, far = near(T, K.x, K.y); if (form === 'rows') { N9(dt); return true; } if (far > 2.3) { N9(dt, 1); return true; } g._move(K, 'idle'); g._look(K, T.x); return true; },
        step(dt) {
          if (!K) return; if (K.dead) { for (const c of CO) if (c.state !== 'stands') { put(c, 'stands'); c.go = 0; } put(F, 'off'); F.tap = 0; return; } if (!K.awake) { track(); coats(dt); return; } t += dt; pushT -= dt; R.goal = { kind: 'pushes', n: push, max: 0 }; g._warnT = max(g._warnT, 1); K.hopT = 0; track(); if (zone && zone.close) zone.k = clamp((zone.t - zone.dur + 0.28) / 0.28, 0, 1); coats(dt);
          /* pushing in: the team walks between two coats */
          if (S.walk.go && pushT <= 0 && st !== 'calm' && form === 'line') for (let i = 0; i < NC - 1; i++) { const a = CO[i], b = CO[i + 1]; if (hyp(a.x - b.x, a.y - b.y) < 2 && cross(S.walk.px, S.walk.py, T.x, T.y, a.x, a.y, b.x, b.y)) { pushed(); break; } }
          const want = K.hp <= K.hpMax * 0.3 ? 3 : K.hp <= K.hpMax * 0.65 ? 2 : 1; if (want > ph && (st === 'stands' || st === 'down') && !(K.stumble > 0) && !K.wind && !K.star) { ph = K.phase = want; g.ev({ k: 'phase', enemy: K.id, n: ph }); g.say('phase' + ph); put(F, 'off'); F.tap = 0; free9 = ph > 2 ? 5 : 11; if (ph === 2) { form = 'rows'; g.ev({ k: 'twolines', x: T.x, y: 3.8 }); next = 1.8; last = ''; } else { form = 'line'; for (const e of living(g)) if (e.num) { g._leave(e); } relay(); g.ev({ k: 'turnround', x: K.x, y: K.y }); next = 1.6; CO.forEach(c => { c.look = c.i === NC - 1 ? 2 : c.i % 6; }); } go('stands'); }
          /* the free place at the end of the line */
          if (F.state === 'free') { const p = end9(); if (p) { const G = g.ground; F.x += (clamp(p[0], G.x0 + 1.2, G.x1 - 1.2) - F.x) * min(1, dt * 5); F.y += (clamp(p[1], 1, 6.6) - F.y) * min(1, dt * 5); } if (near(T, F.x, F.y) < 1.25 && still(g, S)) { F.k += dt / 0.9; if (F.k >= 1) { line++; put(F, 'taken'); F.tap = 0; F.k = 0; free9 = 20; for (let i = g.reds.length - 1; i >= 0; i--) if (g.reds[i].e === K) g.reds.splice(i, 1); zone = null; calm(g, K); letgo(K); dizzy(g, K, 5.6); g._points(2); g.ev({ k: 'inline6', n: line, x: F.x, y: F.y }); g.say('in line'); go('calm'); return; } } else F.k = max(0, F.k - dt * 0.7); } else { if (F.state === 'taken' && F.t > 1) put(F, 'off'); if (F.state === 'off' && form === 'line' && st === 'stands') { free9 -= dt; if (free9 <= 0) { const p = end9(); F.x = p[0]; F.y = p[1]; put(F, 'free'); F.tap = 1; F.k = 0; S.say('a free place'); } } }
          if (st === 'calm' || st === 'down') { if (!(K.stumble > 0)) go('stands'); next = max(next, 0.8); return; }
          if (blocked) { const b = blocked; blocked = 0; K.stumble = b > 1 ? 4.2 : 2.6; if (b > 1) { for (const c of CO) c.bump = 1.4; g.ev({ k: 'bump6', x: K.x, y: K.y }); S.say('they bump'); } go('down'); return; }
          if (st === 'numbers') {
            g._warnT = 2; g._move(K, 'idle'); const L = NU.L; NU.t += dt; const e = L[NU.i]; if (NU.i >= 0 && e && (e.star || e.wind && e.wind.red !== -7)) { if (!e.dead) return; } if (NU.i < 0 && NU.t < 0.9) return; if (NU.i >= 0 && NU.gap === undefined) { NU.gap = 0.18; return; } if (NU.gap > 0) { NU.gap -= dt; return; } NU.gap = undefined; NU.i++;
            while (NU.i < 4 && L[NU.i].dead) NU.i++; if (NU.i < 4) { const c = L[NU.i]; letgo(c); c.stumble = 0; c.fx.stun = 0; g._warn(c, c.d.attacks[0], true); if (c.star) { c.star.dur = c.wind.dur = ph > 2 ? 0.95 : 1.1; } for (let i = NU.i + 1; i < 4; i++) if (!L[i].dead) hold(L[i]); return; }
            const ok = NU.ok; for (const c of L) if (!c.dead) { letgo(c); c.keepT = 0; g._leave(c); } NU = null; letgo(K); if (ok >= 3) { g.say('all numbers'); g._points(1); dizzy(g, K, 4.4); go('down'); } else { K.rest = 0.6; go('stands'); next = 1.4; } return;
          }
          if (st === 'closes' || st === 'turns') { if (st === 'turns') swing += dt * (t > 1.2 ? 7 : 1.2); return; } if (K.star || K.wind || K.stumble > 0 || K.fx.stun > 0) return; next -= dt; if (next > 0 || g.reds.length || K.move === 'hit' && K.mt < 0.4) return;
          const O = ph === 1 ? ['Move Up', 'Elbows', 'Move Up'] : ph === 2 ? ['numbers', 'strip', 'Elbows', 'strip'] : ['Turn Around', 'Move Up', 'numbers', 'Move Up'], n = O[turn++ % O.length]; last = n; next = ph === 1 ? 2.6 : 2.2;
          if (n === 'numbers') numbers(); else if (n === 'strip') strip(); else if (n === 'Turn Around') { const a = AT(n); calm(g, K); hold(K); K.attack = n; g._move(K, 'windup'); K.mt = 0; form = 'swing'; swing = 0; red(g, K, a, { shape: 'ring', x: K.x, y: K.y, r: 7.2, r2: 2.3, dur: 2.1 }); S.say('turn around'); go('turns'); } else { if (near(T, K.x, K.y) > 6.5) { next = 0.3; return; } g._warn(K, AT(n), true); S.say(n === 'Elbows' ? 'elbows' : 'move up'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), push ? 0 : 1] };
      /* the first coat walks: to the team, or along the edge */
      function N9(dt, near0) { const G = g.ground; let x, y; if (near0) { x = T.x; y = clamp(T.y, 1.2, 6.4); } else { const s = K.x > T.x ? 1 : -1; x = clamp(T.x + s * 2.6, G.x0 + 1, G.x1 - 1); y = clamp(T.y, 1.4, 6.2); } const v = near0 ? (ph > 2 ? 2.9 : 2.1) : 2.4; S.N.goTo(K, x, y, near(T, K.x, K.y) > 6 ? v * 1.5 : v, dt); K.face = T.x > K.x ? 1 : -1; }
      /* a new line behind the first coat: away from the team */
      function relay() { const s = K.x > T.x ? 1 : -1, G = g.ground; TR.length = 0; TR.dirx = s; let x = K.x, y = K.y, sy = y > 3.8 ? -1 : 1, d = s; for (let i = 0; i < 130; i++) { x += d * 0.17; if (x > G.x1 - 1 || x < G.x0 + 1) { d = -d; y = clamp(y + sy * 1.5, 0.9, 6.7); } TR.push([x, y]); } }
      return R;
    }, { small: 1, byStar: 1.1, byRed: 1.1 })
  }
};
if (OLD) for (const k in RULES) OLD[k] = RULES[k];
root.HZRULES6 = RULES; root.HZR6 = { office, toLine, near, still };      // rules7.js takes them
if (node) module.exports = OLD || RULES;
})(typeof window !== 'undefined' ? window : globalThis);
