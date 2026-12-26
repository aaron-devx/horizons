/* Horizons: the small rules of the nine stages of chapter 15 "One Hour". No drawing, no DOM. Loaded after rules14.js, takes the helpers HZR4 to HZR14 and adds '15-1' to '15-9' to HZRULES.
 * The enemies are those of chapters 11 to 14 (ship() puts them together). Teo is not in the team from 15-4 to 15-9 (stage.out), he stands in the ground picture and holds the chain.
 * Things (g.things) that are new: child15 {n,state: sits|carried|team|up,by}, bench15, rung15 {x0,x1,n,state: firm|rings|falls}, clock15 {k}, link15 {state: shines|open}, gap15 {x,y,dir,len,left}, door15 {n,state: shut|knocks|open}, folk15 {n,kind,state: comes|walks|waits,face,go}, luff15 {n,state: hides|clings|drops,hero}, hold15 {state: shut|open}, sign15 {n},
 *   home15 {n,thing,state: shut|knocks|open|empty}, owner15 {n,thing,state: waits|walks|there}, load15 {n,thing,state: held|lies|done}, cart15 {n}, row15 {n,state: walks|runs|stops,go}, lane15 {x,y,dir,len,k}, mikkel15 {k,state: holds|slips}, bridge15 {k}, cross15 {n}, plank15 {n,row,good,state: firm|breaks|gone}, suvi15 {row,state: rides|points,x1,y1}, sail15 {k},
 *   teo15 {k}, boat15 {n,k}, chalk15 {x,y,dir,len,hits,k,state: drawn|open}, phone15 {state: quiet|rings}.
 * Events that are new: child15 {how:'lifted'|'yours'|'up',n,x,y}, rung15 {how:'rings'|'falls'|'under',n,x,y}, watch15 {how:'looks'|'caught'|'back',n,x,y}, chalk15 {how:'drawn'|'opens'|'boats',x,y}, door15 {how:'knocks'|'opens',n,x,y}, luff15 {how:'clings'|'drops',n,x,y}, hold15 {x,y}, home15 {how:'opens'|'cloud',n,x,y}, load15 {how:'taken'|'dropped'|'there',n,thing,x,y},
 *   shout15 {how:'save'|'held'|'runs'|'yourselves'|'steps'|'all'|'breath',n,x,y}, mikkel15 {how:'reached'|'helped'|'slips',n,x,y}, cross15 {how:'half'|'all',n}, plank15 {how:'good'|'breaks',n,x,y}, sail15 {how:'catches'|'lifts',n,x,y}, suvi15 {how:'points',x,y}, wait15 {how:'waits'|'answers'|'opens',n,x,y}, falls15 {x,y}, phone15, boats15 {how:'stop'|'go',n}, last15 {how:'609'|'goes'|'low'}. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules14.js') : root.HZRULES, K4 = root.HZR4, K6 = root.HZR6, K7 = root.HZR7, K11 = root.HZR11, K14 = root.HZR14;
const { add, put, living, free, nobodyFell, open, knock, bruise, dazed, calm, hold, letgo, dizzy, red, quiet } = K4, { still } = K6, { waves, finish } = K7, { faces, carry, over } = K11, { ship } = K14, stop = g => { g._way.length = 0; g.team.approach = false; g.team.focus = null; };
const PI = Math.PI, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, sign = Math.sign, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const AT = (e, n) => e.d.attacks.find(a => a.name === n), skill = src => !!src && src !== 'normal' && src !== 'echo';
/* somebody of the rule comes to a place on the ground */
const come = (q, x, y, v, dt) => { const dx = x - q.x, dy = y - q.y, d = hyp(dx, dy); if (d < 0.12) return true; const k = min(1, v * dt / d); q.x += dx * k; q.y += dy * k; if (abs(dx) > 0.3) q.face = dx > 0 ? 1 : -1; return false; };
const lead = g => g.heroes.find(h => !h.down && h.place === 'bow') || g.heroes.find(h => !h.down) || g.heroes[0];
/* the way of the team, so that people can walk behind it like a long tail */
function tail(g) { const T = g.team, L = [{ x: T.x, y: T.y }]; return { step() { const q = L[0]; if (hyp(T.x - q.x, T.y - q.y) > 0.3) { L.unshift({ x: T.x, y: T.y }); if (L.length > 160) L.pop(); } }, at(d) { let a = { x: T.x, y: T.y }, s = 0; for (const q of L) { const l = hyp(q.x - a.x, q.y - a.y); if (s + l >= d) { const k = l ? (d - s) / l : 0; return { x: a.x + (q.x - a.x) * k, y: a.y + (q.y - a.y) * k }; } s += l; a = q; } return a; }, turn(x) { L.length = 1; L[0] = { x: T.x, y: T.y }; L.push({ x, y: T.y }); } }; }
const RULES = {
  /* =================================================================== 15-1 Ten to Noon: the strangers stop in the middle of the fight and carry a child to the high side. Nobody hits somebody who carries a child */
  '15-1': {
    teach: ['child15'],
    attach: g => ship(g, S => {
      const T = g.team, B = g.stage.groups.map(q => add(g, { kind: 'bench15', x: q.x + 8.4, y: 0.7, state: 'stands', n: 0 })), K = []; let up = 0, mine = null, next = 3, on = -1; quiet(g, S, { x: 32.5, y: 1.4, what: 'chair15', gift: { health: 0.12, points: 1 } });
      [[-4.6, 5.8], [2.4, 2.2]].forEach(p => K.push([0, p])); [[-7.4, 2.4], [-2.2, 6.1], [1.6, 1.9], [4.4, 5.5]].forEach(p => K.push([1, p]));
      const L = K.map(([a, p], n) => add(g, { kind: 'child15', a, n, x: g.stage.groups[a].x + p[0], y: p[1], state: 'sits', tap: 0, face: n % 2 ? 1 : -1 }));
      const seat = c => { const b = B[c.a]; c.seat = b.n++; c.x = b.x - 1.2 + c.seat * 0.8; c.y = b.y + 0.05; put(c, 'up'); c.tap = 0; up++; g.ev({ k: 'child15', how: 'up', n: up, x: c.x, y: c.y }); if (up === 6) g.say('all six sit'); };
      const drop = e => { const c = e.child15; e.child15 = null; e.awake = true; e.pose = null; e.rest = max(e.rest, 0.8); return c; };
      const R = { goal: null, wake(q, i) { on = i; next = 3.2; for (const b of B) b.tap = 0; for (const c of L) c.tap = c.a === i && c.state === 'sits' ? 1 : 0; g.say(i ? 'more of them' : 'who are you'); },
        clear() { for (const c of L) c.tap = 0; if (mine) { seat(mine); mine = null; } }, hold: () => L.some(c => c.state === 'carried') || !!mine,
        tap(o) { if (o.type !== 'go' || g.phase !== 'fight') return false; if (mine) { const b = B[mine.a]; if (hyp(o.x - b.x, o.y - b.y) < 2.4) { T.focus = null; g._walk(b.x, b.y + 1.1, 'go'); return true; } return false; } const c = L.find(z => z.a === on && z.state === 'sits' && hyp(o.x - z.x, o.y - z.y) < 1.1); if (!c) return false; T.focus = null; g._walk(c.x, clamp(c.y + 0.4, 1, 6.6), 'go'); return true; },
        /* he does not cut toward a child, and nobody hits him while he carries one */
        damage: (h, e, n) => e.child15 && e.child15.state === 'carried' ? 0 : n,
        step(dt) {
          R.goal = { kind: 'child15', n: up, max: 6 }; if (on < 0) return;
          for (const e of g.enemies) {
            const c = e.child15; if (!c) continue; if (e.dead) { if (c.state === 'carried') { put(c, 'sits'); c.tap = 1; } e.child15 = null; continue; }
            const to = c.state === 'sits' ? { x: c.x - (e.x < c.x ? 0.7 : -0.7), y: c.y + 0.05 } : { x: B[c.a].x - 1.2 + B[c.a].n * 0.8, y: B[c.a].y + 0.9 }, d = hyp(to.x - e.x, to.y - e.y); if (c.state !== 'sits' && c.state !== 'carried') { drop(e); continue; }
            if (d > 0.25) { const v = 3.6 * dt / d; e.x += (to.x - e.x) * min(1, v); e.y += (to.y - e.y) * min(1, v); if (abs(to.x - e.x) > 0.2) e.face = to.x > e.x ? 1 : -1; g._move(e, c.state === 'carried' ? 'carry' : 'walk'); } else if (c.state === 'sits') { put(c, 'carried'); c.by = e.id; c.tap = 0; e.awake = false; calm(g, e); g._move(e, 'carry'); g.ev({ k: 'child15', how: 'lifted', n: up, x: c.x, y: c.y }); S.say('he lifts a child'); } else { seat(c); drop(e); S.say('he comes back'); }
            if (c.state === 'carried') { c.x = e.x + e.face * 0.25; c.y = e.y + 0.02; c.face = e.face; }
          }
          if (mine) { const h = lead(g), b = B[mine.a]; mine.x = h.x; mine.y = h.y + 0.02; mine.face = h.face; mine.hero = h.i; for (const e of living(g)) if (e.kind === 'loosed_cutter' && !e.child15) { if (e.wind && e.wind.t < e.wind.dur * 0.5) calm(g, e); e.rest = max(e.rest, 0.5); } if (hyp(T.x - b.x, T.y - b.y) < 2) { const c = mine; mine = null; seat(c); g._points(1); S.say('you carried one'); if (!living(g).length) g.nextAt = null; } else if (!living(g).length && g.phase === 'fight') g.nextAt = { x: b.x, y: b.y + 1.1, exact: true }; }
          if (g.phase !== 'fight' || g.cut) return;
          if (!mine && !g._way.length) { const c = L.find(z => z.a === on && z.state === 'sits' && hyp(T.x - z.x, T.y - z.y) < 1.15); if (c) { c.k = (c.k || 0) + dt / 0.45; if (c.k >= 1) { for (const e of g.enemies) if (e.child15 === c) drop(e); mine = c; put(c, 'team'); c.tap = 0; B[c.a].tap = 1; g.ev({ k: 'child15', how: 'yours', n: up, x: c.x, y: c.y }); S.say('you lift one'); } } }
          next -= dt; if (next > 0 || g.enemies.some(e => e.child15)) return; const e = living(g).find(z => z.kind === 'loosed_cutter' && free(z)), c = e && L.filter(z => z.a === on && z.state === 'sits').sort((a, b) => hyp(a.x - e.x, a.y - e.y) - hyp(b.x - e.x, b.y - e.y))[0]; if (!c) { next = 0.6; return; } next = 4.2; e.child15 = c; calm(g, e); hold(e); e.pose = null; setTimeout0(e);
        },
        walk: e => !!e.child15,
        end: won => [won ? 1 : 0, nobodyFell(g), won && up >= 6 ? 1 : 0] };
      const setTimeout0 = e => { letgo(e); }; return R;
    })
  },
  /* =================================================================== 15-2 Noon: with each ring of the shears one rung of the long ladder falls away behind the team. Who stands on it falls: a cutter into his net, a ram with a bang, the team with a bruise */
  '15-2': {
    teach: ['rung15'],
    attach: g => ship(g, S => {
      const T = g.team, W = 3.2, HOME = g.stage.len - 4, N = Math.floor((HOME - 3) / W), RU = []; let at = 0, next = 6, fell = 0, home = 0, gone = 0, nets = 0; for (let n = 0; n < N; n++) RU.push(add(g, { kind: 'rung15', flat: 1, n, x: (n + 0.5) * W, y: 3.8, x0: n * W, x1: (n + 1) * W, state: 'firm' })); quiet(g, S, { x: 45.5, y: 1.4, what: 'lamp15', gift: { health: 0.12, points: 1 } });
      const edge = () => gone ? RU[gone - 1].x1 : 0;
      const R = { goal: null, wake(q, i) { next = max(next, 5); g.say(i ? 'iron on iron' : 'they are below'); },
        hold() { if (g.wave < g.waves || home) return false; open(g, HOME, 3.8); g.say('the chain'); return true; },
        step(dt) {
          R.goal = { kind: 'rung15', n: fell, max: 0, one: 1 }; if (home) return; const F = g.phase === 'fight', cx = F && g.place ? g.place.x : 1e9, lim = F ? cx - 2.4 : T.x - 3, G = g.ground; if (G.x0 < edge() + 0.2) G.x0 = edge() + 0.2;
          if (!g.cut) next -= dt; const q = RU[at]; if (next <= 0 && q && q.x1 <= lim + (F ? 0 : 1.2)) { put(q, 'rings'); q.dur = F ? 2.1 : 1.6; at++; next = F ? 5.2 : T.x - q.x1 > 11 ? 0.3 : 1.7; g.ev({ k: 'rung15', how: 'rings', n: at, x: q.x, y: q.y }); S.say('a rung falls'); }
          for (const r of RU) if (r.state === 'rings' && r.t >= r.dur) {
            put(r, 'falls'); r.gone15 = 1; gone = max(gone, r.n + 1); g.ev({ k: 'rung15', how: 'falls', n: r.n, x: r.x, y: r.y });
            if (T.x < r.x1 + 0.1) { fell++; const d = r.x1 + 1.5 - T.x; carry(g, S, d, 0); stop(g); for (const h of g.heroes) if (!h.down) { h.x = max(h.x, r.x1 + 0.4); bruise(g, h, 0.1); dazed(g, h, 0.7); } g.ev({ k: 'rung15', how: 'under', n: fell, x: T.x, y: T.y }); g.say(fell > 1 ? 'again a rung' : 'under your feet'); }
            for (const h of g.heroes) if (!h.down && h.x < r.x1 + 0.3) h.x = r.x1 + 0.4;
            for (const e of living(g)) if (e.x < r.x1 && e.x > r.x0 - 3) { if (e.kind === 'loosed_cutter') { nets++; g._kill(e); S.say('into his own net'); } else { calm(g, e); e.shove = 0.4; e.sxv = (r.x1 + 1.6 - e.x) / 0.4; e.syv = 0; knock(g, e, e.hpMax * 0.42); if (!e.dead) dizzy(g, e, 1.6); S.say('the ram falls too'); } }
          }
          if (g.wave >= g.waves && g.phase === 'walk' && T.x > HOME - 1.1 && !S.amb.on()) { home = 1; finish(g); g.say(fell ? 'at the chain' : 'every rung held'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !fell ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 15-3 Four Minutes: she blocks, steps back and looks at her watch, every twelve seconds. With the edge behind her there is no step back */
  '15-3': {
    teach: ['watch15', 'edge15'],
    attach: g => ship(g, S => {
      const T = g.team, C = g.stage.groups[1].x, CL = add(g, { kind: 'clock15', flat: 1, x: C, y: 3.9, r: 3.1, k: 0, state: 'runs' }), LI = add(g, { kind: 'link15', x: C + 11.2, y: 1.2, state: 'shines' }); let K = null, ph = 1, clock = 6.5, look = 0, caught = 0, hit = 0, corner = 0, was = false, lines = 6, looks = 0; quiet(g, S, { x: 28.5, what: 'letter15', gift: { health: 0.15 } });
      const TURN = 12, LOOK = 2.4;
      const cross = () => { lines = 8.5; const a0 = Math.atan2(T.y - K.y, T.x - K.x) + 0.3, a = AT(K, 'Two Chalk Lines'); for (const d of [0, PI / 2]) { const dir = a0 + d; red(g, K, a, { shape: 'line', x: T.x - Math.cos(dir) * 8, y: T.y - Math.sin(dir) * 8, dir, len: 16, w: 1.5, dur: 1.85 }); add(g, { kind: 'gap15', flat: 1, x: T.x, y: T.y, dir, len: 16, left: 4.2, wait: 1.85, state: 'drawn' }); } g._move(K, 'windup_chalk'); K.mt = 0; g.ev({ k: 'chalk15', how: 'drawn', x: T.x, y: T.y }); S.say('two lines'); };
      const R = { goal: null, wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'first_cut'); g.say('she looks at her watch'); },
        damage(h, e, n, src) { if (e !== K) return n; if (look > 0) { if (!hit && (skill(src) || n > 0)) { hit = 1; caught++; g._points(2); g.ev({ k: 'watch15', how: 'caught', n: caught, x: K.x, y: K.y }); if (caught === 1) S.say('her guard is down'); if (caught === 3) g.say('three times'); } return n * 2.1; } return n * (corner > 0 ? 1.45 : K.stumble > 0 ? 1.5 : ph > 1 ? 0.75 : 0.5); },
        step(dt) {
          for (const q of g.things) if (q.kind === 'gap15' && !q.gone) { if (q.wait > 0) { q.wait -= dt; if (q.wait <= 0) { put(q, 'open'); if (!q.done) g.ev({ k: 'chalk15', how: 'opens', x: q.x, y: q.y }); q.done = 1; } } else { q.left -= dt; if (q.left <= 0) q.gone = true; } }
          if (!K) return; R.goal = { kind: 'watch15', n: min(3, caught), max: 3 }; if (K.dead || K.enter) { if (K.dead && LI.state === 'shines') put(LI, 'open'); return; }
          if (g.cut) return; clock += dt; CL.k = (clock % TURN) / TURN; if (corner > 0) corner -= dt;
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !(look > 0) && !K.star) { ph = K.phase = 2; lines = 2.5; g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('she stops talking'); }
          if (look > 0) { look -= dt; CL.on = 1; if (K.stumble > 0) return; g._move(K, 'watch'); K.vx = K.vy = 0; if (look <= 0) { letgo(K); K.pose = null; CL.on = 0; g.ev({ k: 'watch15', how: 'back', n: caught, x: K.x, y: K.y }); } return; }
          if (clock >= TURN * (looks + 1) && g.phase === 'fight' && !(K.stumble > 0) && !K.star) { looks++; look = LOOK; hit = 0; calm(g, K); hold(K); g._warnT = max(g._warnT, LOOK); g._move(K, 'watch'); K.mt = 0; g.ev({ k: 'watch15', how: 'looks', n: looks, x: K.x, y: K.y }); g.say(['four', 'three', 'two', 'one'][min(3, looks - 1)]); return; }
          /* after each attack one step back, if there is room */
          const w = !!K.wind; if (was && !w && !(K.stumble > 0)) { const s = sign(K.x - T.x) || 1, G = g.ground, room = s > 0 ? G.x1 - 1.3 - K.x : K.x - G.x0 - 1.3; if (ph > 1) corner = max(corner, 1.2); else if (room > 1.6) { K.shove = 0.34; K.sxv = s * min(room, 3.2) / 0.34; K.syv = (3.8 - K.y) * 0.5; g._move(K, 'step'); K.mt = 0; K.rest = max(K.rest, 0.9); S.say('one step back'); } else { corner = 3.2; g.ev({ k: 'edge15', x: K.x, y: K.y }); S.say('no step back'); } } was = w;
          if (ph > 1 && !w && free(K)) { lines -= dt; if (lines <= 0) cross(); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && caught >= 3 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 15-4 Fifty-Eight Minutes: open the doors of the street, the people walk behind the team. Frightened lufflings jump on the coats */
  '15-4': {
    teach: ['folk15', 'coat15'],
    attach: g => ship(g, S => {
      const T = g.team, HOME = g.stage.len - 5, TA = tail(g), PLUS = [41, 44, 43, 45, 41], DR = [8, 19, 47, 57, 85].map((x, n) => add(g, { kind: 'door15', x, y: 0.15, n, state: 'knocks', tap: 1 })), HO = add(g, { kind: 'hold15', x: HOME + 1.4, y: 0.4, state: 'shut' }), SI = add(g, { kind: 'sign15', x: HOME - 2.4, y: 0.1, n: 0, state: 'hangs' }), FO = [];
      const LU = [[13.5, 5.6], [25.5, 2.1], [43.5, 5.9], [53, 2.2], [81, 5.4]].map(([x, y], n) => add(g, { kind: 'luff15', x, y, n, state: 'hides', tap: 1, face: -1 })); let out = 0, count = 0, home = 0, k = 0, need = null; quiet(g, S, { x: 62, y: 1.4, what: 'kettle15', gift: { health: 0.12, points: 1 } });
      const on = () => LU.filter(q => q.state === 'clings').length;
      const R = { goal: null, wake(q, i) { g.say(i ? 'the boom' : 'rams in the street'); },
        tap(o) { if (o.type !== 'go' || g.phase !== 'walk') return false; const d = DR.find(z => z.state === 'knocks' && abs(o.x - z.x) < 1.4 && o.y < 2.4), l = !d && LU.find(z => z.state === 'hides' && hyp(o.x - z.x, o.y - z.y) < 1.1); if (d) { T.focus = null; g._walk(d.x, 1.6, 'go'); return true; } if (l) { T.focus = null; g._walk(l.x, l.y, 'go'); return true; } return false; },
        hurt(h, e, n, how) { if ((how === 'byRed' || how === 'byStar') && !h.down) { const q = LU.find(z => z.state === 'clings' && z.hero === h.i); if (q) { put(q, 'drops'); q.x = clamp(h.x - h.face * 0.8, g.ground.x0 + 1, g.ground.x1 - 1); q.y = clamp(h.y + 0.5, 1, 6.6); g.ev({ k: 'luff15', how: 'drops', n: on(), x: q.x, y: q.y }); S.say('one falls off'); } } return n; },
        hold() { if (g.wave < g.waves || home) return false; open(g, HOME, 3.4); return true; },
        step(dt) {
          R.goal = { kind: 'folk15', n: count, max: 214 }; TA.step(); SI.n = count; need = DR.find(z => z.state === 'knocks');
          if (g.phase === 'walk') { const G = g.ground, d = need && need.x < G.x1 ? need : null, nx = g.stage.groups[g.wave]; if (d && (!nx || d.x < nx.x - 8)) g.nextAt = { x: d.x, y: 1.6, exact: true }; else if (nx) g.nextAt = { x: nx.x, y: 3.8 }; else g.nextAt = { x: HOME, y: 3.4, exact: true };
            if (d && hyp(T.x - d.x, T.y - 1.6) < 1.1 && still(g, S)) { k += dt / 0.6; if (k >= 1) { k = 0; put(d, 'open'); d.tap = 0; out++; count += PLUS[d.n]; for (let i = 0; i < 2; i++) FO.push(add(g, { kind: 'folk15', n: FO.length, x: d.x + (i ? 0.5 : -0.4), y: 0.7, state: 'comes', face: 1, go: true })); g._points(1); g.ev({ k: 'door15', how: 'opens', n: out, x: d.x, y: d.y }); g.say('door ' + out); } } else k = 0;
            for (const q of LU) if (q.state === 'hides' && hyp(T.x - q.x, T.y - q.y) < 1.05) { const busy = LU.map(z => z.state === 'clings' ? z.hero : -1), h = g.heroes.find(z => !z.down && busy.indexOf(z.i) < 0) || g.heroes.find(z => !z.down); put(q, 'clings'); q.tap = 0; q.hero = h.i; g.ev({ k: 'luff15', how: 'clings', n: on(), x: q.x, y: q.y }); S.say('on your coat'); if (on() === 3) S.say('three on the coats'); } }
          for (const q of LU) { if (q.state === 'clings') { const h = g.heroes[q.hero]; q.x = h.x; q.y = h.y + 0.02; q.face = h.face; if (g.phase === 'walk') h.fx.slow = max(h.fx.slow, 0.2); if (h.down) { put(q, 'drops'); } } else if (q.state === 'drops' && q.t > 1) { put(q, 'hides'); q.tap = 1; } }
          FO.forEach((q, i) => { const F = g.phase === 'fight', p = F ? { x: max(g.ground.x0 + 1 + i * 0.95, q.x > g.ground.x0 + 12 ? 0 : 0), y: 0.8 } : TA.at(2.4 + i * 0.95); if (home) { q.go = !come(q, HOME + 1.4, 0.7, 3.4, dt); return; } if (!F && q.state === 'comes' && q.t < 0.8) { q.y = min(1.5, q.y + dt); return; } const d = hyp(p.x - q.x, p.y - q.y), v = d > 5 ? 6.4 : d > 1.2 ? 4.9 : 3; q.go = !come(q, p.x, p.y + (F ? 0 : (i % 2 ? 0.35 : -0.25)), v, dt) && d > 0.3; put(q, F ? 'waits' : q.go ? 'walks' : 'stands'); });
          if (g.wave >= g.waves && g.phase === 'walk' && !need && T.x > HOME - 1.1 && !S.amb.on() && !home) { home = 1; put(HO, 'open'); stop(g); g.ev({ k: 'hold15', x: HO.x, y: HO.y }); g.say(on() >= 3 ? 'three on the coats at the door' : 'two hundred and fourteen'); R.homeAt = g.t; } if (home === 1 && g.t - R.homeAt > 1.8) { home = 2; finish(g); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && on() >= 3 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 15-5 Forty-Four Minutes: six people went back for one thing. Nobody can make them drop it. Help to carry it */
  '15-5': {
    teach: ['thing15'],
    attach: g => ship(g, S => {
      const T = g.team, C = g.stage.groups[0].x, WHAT = ['hat', 'clock', 'jar', 'bird', 'chair', 'boots'], CA = add(g, { kind: 'cart15', x: C + 11, y: 5.4, n: 0, state: 'stands', tap: 0 }), order = [0, 1, 2, 3, 4, 5, 6, 7]; for (let i = 7; i > 0; i--) { const j = Math.floor(g.rnd() * (i + 1)), t = order[i]; order[i] = order[j]; order[j] = t; }
      const HM = [-11, -7.9, -4.8, -1.7, 1.4, 4.5, 7.6, 10.6].map((dx, n) => { const w = order.indexOf(n); return add(g, { kind: 'home15', x: C + dx, y: 0.15, n, thing: w < 6 ? WHAT[w] : null, state: 'shut', tap: 0 }); }); let on = 0, load = null, own = null, n = 0, drops = 0, k = 0, done = 0, doneAt = 0, nudge = 6; quiet(g, S, { x: 6, what: 'button15', gift: { points: 2 } });
      const M = waves(g, [[['dampling', 2]], [['keelover', 1], ['dampling', 2]], [['headlong', 2], ['dampling', 1]], [['keelover', 1], ['headlong', 1], ['dampling', 1]]], { every: 21 });
      const lies = () => load && load.state === 'lies';
      const R = { goal: null, wake() { on = 1; for (const h of HM) h.tap = 1; g.say('the doors stand open'); }, hold() { if (done) return false; if (M.left()) M.send(); return true; },
        tap(o) { if (o.type !== 'go' || g.phase !== 'fight') return false; if (load && !lies() && hyp(o.x - CA.x, o.y - CA.y) < 2.2) { T.focus = null; g._walk(CA.x - 1.2, CA.y, 'go'); return true; } if (lies() && hyp(o.x - load.x, o.y - load.y) < 1.4) { T.focus = null; g._walk(load.x, load.y, 'go'); return true; } const d = !load && HM.find(z => z.tap && abs(o.x - z.x) < 1.35 && o.y < 2.4); if (!d) return false; T.focus = null; g._walk(d.x, 1.5, 'go'); return true; },
        hurt(h, e, d, how) { if (load && load.state === 'held' && (how === 'byRed' || how === 'byStar') && h.i === lead(g).i) { put(load, 'lies'); load.x = clamp(h.x - h.face, C - 12, C + 12); load.y = clamp(h.y + 0.3, 1.2, 6.6); load.tap = 1; CA.tap = 0; drops++; g.ev({ k: 'load15', how: 'dropped', n: drops, thing: load.thing, x: load.x, y: load.y }); S.say('it falls'); } return d; },
        step(dt) {
          R.goal = { kind: 'thing15', n, max: 6 }; if (done) { if (done === 1 && g.t - doneAt > 1.3) { done = 2; finish(g); } return; } if (!on || g.phase !== 'fight' || g.cut) return; M.step(dt);
          nudge -= dt; if (nudge <= 0) { nudge = 5; const q = HM.filter(z => z.state === 'shut' && z.thing); if (q.length && !load) { const z = q[Math.floor(g.rnd() * q.length)]; put(z, 'knocks'); g.ev({ k: 'home15', how: 'knocks', n: z.n, x: z.x, y: z.y }); S.say('somebody moves'); } } for (const z of HM) if (z.state === 'knocks' && z.t > 1.6) put(z, 'shut');
          if (!load && !g._way.length) { const d = HM.find(z => z.tap && hyp(T.x - z.x, T.y - 1.5) < 1.15); if (d) { k += dt / 0.55; if (k >= 1) { k = 0; d.tap = 0; if (d.thing) { put(d, 'open'); own = add(g, { kind: 'owner15', n: WHAT.indexOf(d.thing), thing: d.thing, x: d.x + 0.4, y: 1, face: 1, state: 'walks', go: false }); load = add(g, { kind: 'load15', n: own.n, thing: d.thing, x: T.x, y: T.y, state: 'held', tap: 0 }); CA.tap = 1; g.ev({ k: 'load15', how: 'taken', n, thing: d.thing, x: d.x, y: 1 }); g.say('thing ' + d.thing); } else { put(d, 'empty'); g.ev({ k: 'home15', how: 'cloud', n: d.n, x: d.x, y: d.y }); S.say('only a cloud'); const q0 = g.stage.groups[0], e = g._add('dampling', d.x, 1.2, { hp: q0.hp, attack: q0.attack }, false); e.rest = 1; e.awake = true; } } } else k = 0; }
          if (!load) return; if (load.state === 'held') { const h = lead(g); load.x = h.x; load.y = h.y + 0.02; load.face = h.face; load.hero = h.i; for (const p of g.heroes) if (!p.down) p.fx.slow = max(p.fx.slow, 0.15); if (hyp(T.x - CA.x, T.y - CA.y) < 2.1) { put(load, 'done'); load.gone = true; put(own, 'there'); CA.n++; CA.tap = 0; n++; g._points(2); g.ev({ k: 'load15', how: 'there', n, thing: load.thing, x: CA.x, y: CA.y }); own.seat = n; const o2 = own; load = own = null; o2.x1 = CA.x - 1.6 + n * 0.5; if (n >= 6) { done = 1; doneAt = g.t; over(g); g.say(drops ? 'all six' : 'all six and nothing broken'); } else S.say('the first thing'); } }
          else if (!g._way.length && hyp(T.x - load.x, T.y - load.y) < 1.2) { k += dt / 0.5; if (k >= 1) { k = 0; load.tap = 0; CA.tap = 1; put(load, 'held'); g.ev({ k: 'load15', how: 'taken', n, thing: load.thing, x: load.x, y: load.y }); } }
          if (own) { const p = lies() ? { x: load.x - 0.9, y: load.y } : { x: T.x - (T.x < CA.x ? 1.7 : -1.7), y: T.y + 0.2 }; own.go = !come(own, p.x, p.y, 3.2, dt); }
          for (const q of g.things) if (q.kind === 'owner15' && q.state === 'there' && q.x1) q.go = !come(q, q.x1 + 1.2, 6.5, 2.4, dt);
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !drops ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 15-6 Thirty Minutes: a shout of two words. Stand in its way and turn the front to it: behind the team everybody walks slowly */
  '15-6': {
    teach: ['shout15'],
    attach: g => ship(g, S => {
      const T = g.team, C = g.stage.groups[1].x, PX = C - 10.4, RO = [0, 1, 2, 3, 4, 5, 6].map(n => add(g, { kind: 'row15', n, x: PX, y: 0.7 + n * 0.92, state: 'walks', go: true, face: 1 })), LA = add(g, { kind: 'lane15', flat: 1, x: C, y: 3.8, dir: PI, len: 20, k: 0, state: 'off' }), SI = add(g, { kind: 'sign15', x: C - 12, y: 0.1, n: 214, state: 'hangs' }); let K = null, ph = 1, act = null, rest = 2.6, turn = 0, runs = 0, held = 0, breath = 0, count = 214; quiet(g, S, { x: 28.5, what: 'joke15', gift: { health: 0.15 } });
      const mouth = () => ({ x: K.x - 1, y: K.y }), side = q => { const m = mouth(), dx = Math.cos(LA.dir), dy = Math.sin(LA.dir), a = (q.x - m.x) * dx + (q.y - m.y) * dy, b = -(q.x - m.x) * dy + (q.y - m.y) * dx; return { a, b: abs(b) }; };
      const DO = {
        save() { const q = RO[1 + Math.floor(g.rnd() * 5)], m = mouth(); act = { what: 'save', t: 0, ok: 0, q }; LA.dir = Math.atan2(q.y - m.y, q.x - m.x); LA.x = m.x; LA.y = m.y; LA.len = hyp(q.x - m.x, q.y - m.y) + 0.6; put(LA, 'on'); letgo(K); calm(g, K); g._warn(K, AT(K, 'SAVE'), true); if (K.star) { K.star.dur = K.wind.dur = ph > 1 ? 1.75 : 2.3; act.dur = K.star.dur; } g.ev({ k: 'shout15', how: 'save', n: runs, x: m.x, y: m.y }); S.say('stand in its way'); },
        word() { const m = mouth(), dir = Math.atan2(T.y - m.y, T.x - m.x); act = { what: 'word', t: 0, dur: 1.7 }; red(g, K, AT(K, 'YOURSELVES'), { shape: 'line', x: m.x, y: m.y, dir, len: 22, w: 2.2, dur: 1.7 }); g._move(K, 'windup_word'); K.mt = 0; g.ev({ k: 'shout15', how: 'yourselves', n: runs, x: m.x, y: m.y }); },
        steps() { act = { what: 'steps', t: 0, dur: 2.1, i: 0 }; g._move(K, 'windup_steps'); K.mt = 0; g.ev({ k: 'shout15', how: 'steps', n: runs, x: K.x, y: K.y }); S.say('footsteps'); },
        all() { act = { what: 'all', t: 0 }; letgo(K); calm(g, K); g._warn(K, AT(K, 'Everybody at Once'), true); if (K.star) K.star.dur = K.wind.dur = 1.7; g.ev({ k: 'shout15', how: 'all', n: runs, x: K.x, y: K.y }); S.say('everybody at once'); } };
      const SEQ = { 1: ['save', 'word', 'save', 'steps', 'all'], 2: ['save', 'word', 'all', 'save', 'word', 'steps', 'save', 'word'] };
      const R = { goal: null, wake(q, i) { if (i !== 1) return; K = g.enemies.find(e => e.kind === 'save_yourselves'); K.x = C + 9.4; K.y = 3.7; g.say('two words'); }, walk: e => e === K,
        damage: (h, e, n) => e !== K ? n : breath > 0 ? n * 1.9 : n * 0.85, turned(e, a) { if (e === K && act && act.what === 'save') act.ok = 1; },
        step(dt) {
          if (!K) { R.goal = null; return; } R.goal = { kind: 'row15', n: runs, max: 0, one: 1 }; if (!g.cut && !K.dead) { count = min(431, count + dt * (RO.some(q => q.state === 'runs') ? 0.6 : 2.2)); SI.n = Math.floor(count); }
          for (const q of RO) { if (q.state === 'runs') { q.y += dt * 2.6; q.x = PX + Math.sin(q.t * 9) * 0.35; if (q.t > 2.6) { put(q, 'stops'); q.x = PX; } } else if (q.state === 'stops') { if (q.t > 1.1) put(q, 'walks'); } else q.y += dt * (ph > 1 ? 0.5 : 0.34); q.go = q.state !== 'stops'; if (q.y > 7.4) { q.y -= 6.9; q.n = (q.n + 3) % 9; if (q.state !== 'walks') put(q, 'walks'); } }
          if (K.dead || K.enter) { put(LA, 'off'); return; } K.x = C + 9.4; K.y = 3.7; K.face = -1; g._warnT = max(g._warnT, 0.5);
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !act && !(breath > 0)) { ph = K.phase = 2; rest = 1.6; turn = 0; g.ev({ k: 'phase', enemy: K.id, n: 2 }); g.say('no pause'); }
          if (breath > 0) { breath -= dt; hold(K); g._move(K, 'open'); if (breath <= 0) { rest = 1.1; g._move(K, 'idle'); } return; }
          if (act) {
            act.t += dt; if (act.what === 'save') { LA.k = min(1, act.t / act.dur); if (K.wind && K.star) return; const me = side(T), ok = act.ok && me.a > 0.5 && me.a < LA.len && me.b < 1.35; put(LA, 'off'); if (ok) { held++; g._points(1); g.ev({ k: 'shout15', how: 'held', n: held, x: T.x, y: T.y }); if (held === 1) S.say('only a draught'); } else { runs++; for (const q of RO) if (abs(q.y - act.q.y) < 1.3) put(q, 'runs'); g.ev({ k: 'shout15', how: 'runs', n: runs, x: act.q.x, y: act.q.y }); g.say(runs > 1 ? 'they run again' : 'they run'); } act = null; if (K.stumble > 0) K.stumble = min(K.stumble, 1.4); rest = ph > 1 ? 0.7 : 2; return; }
            if (act.what === 'all') { if (K.wind && K.star) return; act = null; calm(g, K); breath = 4.2; dizzy(g, K, 4.2); g.ev({ k: 'shout15', how: 'breath', n: runs, x: K.x, y: K.y }); S.say('out of breath'); return; }
            if (act.what === 'steps') while (act.i < 3 && act.t > act.i * 0.55) { const L = g.heroes.filter(h => !h.down), h = L[act.i++ % max(1, L.length)]; if (h) red(g, K, AT(K, 'Footsteps'), { shape: 'circle', x: h.x, y: h.y, r: 1.9, dur: 1.35 }); }
            if (act.t >= act.dur) { act = null; rest = ph > 1 ? 1.1 : 1.9; g._move(K, 'idle'); } return;
          }
          if (K.stumble > 0) return; hold(K); g._move(K, 'idle'); if (g.cut) return; rest -= dt; if (rest > 0) return; const Q = SEQ[ph]; DO[Q[turn++ % Q.length]]();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !runs ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 15-7 Nineteen Minutes: a man holds the torn end of the last bridge. Enemies want to push him, and he gets tired */
  '15-7': {
    teach: ['bridge15'],
    attach: g => ship(g, S => {
      const T = g.team, C = g.stage.groups[0].x, MI = add(g, { kind: 'mikkel15', x: C + 8.6, y: 2.5, k: 1, state: 'holds', face: 1 }), BR = add(g, { kind: 'bridge15', x: C + 12.6, y: 1.9, k: 0, state: 'steady' }), SI = add(g, { kind: 'sign15', x: C - 11.4, y: 0.1, n: 431, state: 'hangs' }), CR = [0, 1, 2, 3, 4, 5, 6, 7].map(n => add(g, { kind: 'cross15', n, x: C - 13 + n * 3.4, y: 1.1, state: 'walks', go: true, face: 1 })); let on = 0, count = 431, reached = 0, sway = 0, done = 0, doneAt = 0, half = 0, near = 0, tired = 0; quiet(g, S, { x: 6, what: 'thread15', gift: { points: 2 } });
      const M = waves(g, [[['headlong', 1], ['sayagain', 1]], [['headlong', 2]], [['sureglass', 1], ['headlong', 1]], [['headlong', 2], ['sayagain', 1]], [['mind_your_head', 1], ['headlong', 1]]], { every: 14, side: -1 });
      let grace = 0; const R = { goal: null, wake() { on = 1; grace = g.t + 6; g.say('mikkel'); }, hold() { if (done) return false; if (M.left()) M.send(); else g._enter('headlong', -1, { hp: g.stage.groups[0].hp, attack: g.stage.groups[0].attack }); return true; },
        /* the rams want to be first on the bridge */
        walk(e, dt) { if (e.kind !== 'headlong' || !free(e) || e.wind || done || g.t < grace) return false; const d = hyp(MI.x - e.x, MI.y + 0.5 - e.y), h = g._near(e); if (h && hyp(h.x - e.x, h.y - e.y) < 2.3 + e.r && d > 1.6) return false; e.to15 = g.t; g._go(e, MI.x - 0.6 * sign(MI.x - e.x || 1), MI.y + 0.5, 2.5 * (e.fx.slow > 0 ? 0.55 : 1), dt, 0.12, false); g._move(e, 'walk'); g._look(e, MI.x); return true; },
        step(dt) {
          R.goal = { kind: 'cross15', n: Math.floor(count), max: 610 }; SI.n = Math.floor(count); BR.k = max(0, BR.k - dt * 0.5); const go = !(sway > 0) && on && !g.cut;
          for (const q of CR) { q.go = go || done; if (q.go) { q.x += dt * (MI.k < 0.3 ? 0.75 : 1.5); if (q.x > C + 15) { q.x -= 27.2; q.n = (q.n + 3) % 9; } } q.y = q.x > C + 9 ? 1.45 : 1.1; q.sway = BR.k; }
          if (done) { if (done === 1 && g.t - doneAt > 2) { done = 2; finish(g); } return; } if (!on || g.phase !== 'fight' || g.cut) return; M.step(dt); if (sway > 0) sway -= dt;
          const by = hyp(T.x - MI.x, T.y - MI.y - 0.6) < 3; MI.k = clamp(MI.k + dt * (by ? 0.16 : -0.026), 0, 1); MI.near = by ? 1 : 0; if (by && !near && MI.k < 0.7) { g.ev({ k: 'mikkel15', how: 'helped', n: reached, x: MI.x, y: MI.y }); S.say('four hands'); } near = by; const t = MI.k < 0.3; if (t !== !!tired) { tired = t ? 1 : 0; put(MI, t ? 'slips' : 'holds'); if (t) { g.ev({ k: 'mikkel15', how: 'slips', n: reached, x: MI.x, y: MI.y }); S.say('he gets tired'); } }
          for (const e of living(g)) if (!e.enter && !e.boss && g.t - (e.to15 || -9) < 0.25 && hyp(e.x - MI.x, e.y - MI.y - 0.4) < e.r + 0.75 && !(e.shove > 0) && !(e.pushed > g.t)) { e.pushed = g.t + 3; reached++; sway = 3.4; BR.k = 1; MI.k = max(0.1, MI.k - 0.25); const s = e.x > MI.x ? 1 : -1; calm(g, e); e.shove = 0.4; e.sxv = -abs(s) * 9; e.syv = 3; dizzy(g, e, 1.4); g.ev({ k: 'mikkel15', how: 'reached', n: reached, x: MI.x, y: MI.y }); g.say(reached > 1 ? 'again at the bridge' : 'the bridge sways'); }
          if (go) count += dt * (t ? 1.3 : 3); if (!half && count > 520) { half = 1; g.ev({ k: 'cross15', how: 'half', n: 520 }); g.say('half of them'); } if (count >= 610) { count = 610; SI.n = 610; done = 1; doneAt = g.t; over(g); g._points(2); g.ev({ k: 'cross15', how: 'all', n: 610 }); g.say('six hundred and ten'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !reached ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 15-8 Nine Minutes: the planks of the lowest deck are rotten. Suvi rides on a back and points at the good ones */
  '15-8': {
    teach: ['suvi15'],
    attach: g => ship(g, S => {
      const T = g.team, HOME = g.stage.len - 4, Y = [1.7, 3.8, 5.9], STEP = 2.7, Z = [[7, 7], [49, 5], [87 - 2.7 * 3, 3]].map(([x, n]) => ({ x, n, x1: x + n * STEP, L: [], at: 0 })), SU = add(g, { kind: 'suvi15', x: T.x, y: T.y, row: 1, state: 'rides' }), SA = add(g, { kind: 'sail15', x: 0, y: 3.8, k: 0, state: 'waits' }); let bad = 0, home = 0, zi = 0, seen = 0, look = 0, fly = null, met = 0; quiet(g, S, { x: 61, y: 1.4, what: 'boat15', gift: { health: 0.12, points: 1 } });
      Z.forEach((z, zi2) => { let r = 1; for (let c = 0; c < z.n; c++) { r = clamp(r + (g.rnd() < 0.5 ? -1 : 1) * (g.rnd() < 0.8 ? 1 : 0), 0, 2); z.L.push([0, 1, 2].map(row => add(g, { kind: 'plank15', flat: 1, z: 0, zone: zi2, n: c, row, x: z.x + (c + 0.5) * STEP, y: Y[row], good: row === r ? 1 : 0, state: 'firm', lit: 0, tap: 0 }))); } });
      const zone = () => Z.find(z => T.x > z.x - 4.2 && T.x < z.x1 + 0.4 && z.at < z.n), goodOf = (z, c) => z.L[c].find(p => p.good);
      const fall = p => { bad++; put(p, 'breaks'); stop(g); const z = Z[p.zone]; g.ev({ k: 'plank15', how: 'breaks', n: bad, x: p.x, y: p.y }); const far = bad % 3 === 0, to = far ? { x: z.x1 + 1.2, y: 3.8 } : z.at > 0 ? { x: goodOf(z, z.at - 1).x, y: goodOf(z, z.at - 1).y } : { x: z.x - 1.4, y: T.y }; if (far) z.at = z.n; fly = { t: 0, x0: T.x, y0: T.y, to, far }; for (const h of g.heroes) if (!h.down) bruise(g, h, 0.05); SA.x = T.x; SA.y = T.y; put(SA, 'catches'); g.ev({ k: 'sail15', how: far ? 'lifts' : 'catches', n: bad, x: T.x, y: T.y }); g.say(far ? 'the sail lifts you' : bad > 1 ? 'the sail again' : 'the sail'); };
      const R = { goal: null, wake(q, i) { put(SU, 'rides'); g.say(i ? 'close your eyes' : 'hold tight'); },
        tap(o) {
          if (g.phase !== 'walk') return false; if (fly) return true; const z = zone(); if (!z) { const nz = o.type === 'go' && Z.find(q => q.at < q.n && q.x > T.x - 1); if (!nz || o.x < nz.x - 1.4) return false; T.focus = null; g._walk(nz.x - 1.4, clamp(o.y, 1, 6.6), 'go'); return true; } if (o.type === 'next' || o.type === 'focus') { S.say('where she points'); return true; } if (o.type !== 'go') return false; const c = z.at; if (o.x < z.x - 0.5) return false; let b = null, d = 9; for (const p of z.L[c]) { const l = hyp((o.x - p.x) * 0.6, o.y - p.y); if (l < d) { d = l; b = p; } } if (!b) return true; T.focus = null; g._walk(b.x, b.y, 'go'); return true; },
        hold() { if (g.wave < g.waves || home) return false; open(g, HOME, 3.8); return true; },
        step(dt) {
          R.goal = { kind: 'plank15', n: bad, max: 0, one: 1 }; const h = lead(g); SU.x = h.x; SU.y = h.y + 0.02; SU.face = h.face; SU.hero = h.i; if (!met && g.t > 1.2) { met = 1; g.say('mister teo said'); }
          if (fly) { fly.t += dt; const k = min(1, fly.t / (fly.far ? 1.5 : 1)), e = k * k * (3 - 2 * k), x = fly.x0 + (fly.to.x - fly.x0) * e, y = fly.y0 + (fly.to.y - fly.y0) * e; stop(g); for (const p of g.heroes) if (!p.down) p.z = Math.sin(k * PI) * (fly.far ? 2.6 : 1.3); carry(g, S, x - T.x, y - T.y); SA.x = T.x; SA.y = T.y; SA.k = Math.sin(k * PI); if (k >= 1) { for (const p of g.heroes) p.z = 0; fly = null; put(SA, 'waits'); SA.k = 0; } return; }
          { const w = g._way[g._way.length - 1], nz = w && g.phase !== 'fight' && Z.find(q => q.at < q.n && q.x1 > T.x); if (nz && w.x > nz.x - 1.3 && !nz.L[nz.at].some(p => abs(p.x - w.x) < 0.1)) { stop(g); if (T.x < nz.x - 1.5) g._walk(nz.x - 1.4, clamp(w.y, 1, 6.6), 'go'); } }
          const z = g.phase === 'walk' ? zone() : null; for (const q of Z) for (const c of q.L) for (const p of c) { p.tap = 0; p.lit = 0; } if (!z) { put(SU, 'rides'); if (g.phase === 'walk' && g.wave >= g.waves && !home && T.x > HOME - 1.1 && !S.amb.on()) { home = 1; finish(g); g.say(bad ? 'at the bridge' : 'only good planks'); } else if (g.phase === 'walk') { const nz = Z.find(q => q.at < q.n && q.x > T.x - 1); const pl = g.stage.groups[g.wave], px = pl ? pl.x : HOME; g.nextAt = nz && nz.x < px ? { x: nz.x - 1.4, y: 3.8, exact: true } : { x: px, y: 3.8, exact: !pl }; } return; }
          g.nextAt = null; const p = goodOf(z, z.at), L = z.L[z.at]; for (const q of L) q.tap = 1; if (still(g, S)) look += dt; else look = 0; if (look > 0.35) { if (SU.state !== 'points') { put(SU, 'points'); g.ev({ k: 'suvi15', how: 'points', x: p.x, y: p.y }); S.say('there'); } SU.x1 = p.x; SU.y1 = p.y; SU.row = p.row; p.lit = min(1, (look - 0.35) * 3); } else put(SU, 'rides');
          if (T.x > L[0].x - STEP * 0.5 + 0.35) { let b = L[0]; for (const q of L) if (abs(q.y - T.y) < abs(b.y - T.y)) b = q; const on = g._way.length ? g._way[g._way.length - 1] : T, w = L.slice().sort((a, c) => abs(a.y - on.y) - abs(c.y - on.y))[0]; if (abs(T.y - w.y) > 1 && abs(T.x - w.x) > 0.7) return; b = w; if (b.good) { if (T.x > L[0].x - 0.5) { z.at++; seen++; look = 0; put(SU, 'rides'); g.ev({ k: 'plank15', how: 'good', n: seen, x: b.x, y: b.y }); if (z.at >= z.n) { g._points(1); S.say('good planks'); } } } else fall(b); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !bad ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 15-9 One Hour: the Chainwright wants to reach the chain. People climb into the boats at the back, and Teo holds the town */
  '15-9': {
    teach: ['boats15', 'lines15', 'wait15'],
    attach: g => ship(g, S => {
      const T = g.team, C = g.stage.groups[0].x, TE = add(g, { kind: 'teo15', x: C, y: 0.35, k: 0, state: 'holds' }), BO = [-8.2, 7.6, 3.2].map((dx, n) => add(g, { kind: 'boat15', x: C + dx, y: 0.25, n, k: 0, state: 'fills' })), PH = add(g, { kind: 'phone15', x: C - 1.5, y: 0.7, state: 'quiet' }), SEQ = { 1: ['star', 'lines', 'link', 'star', 'lines'], 2: ['wait', 'left', 'lines', 'star', 'wait', 'link'], 3: ['fall', 'left', 'lines', 'wait', 'left', 'lines'] };
      let K = null, ph = 1, act = null, rest = 2.4, turn = 0, count = 560, time = 0, paid = 0, lost = 0, halt = 0, last = 0, lastAt = 0, ring = 0, cnt = 0, open9 = 0, ch = []; quiet(g, S, { x: 5.5, what: 'knot15', gift: { points: 2, health: 0.15 } });
      const star = (name, dur) => { letgo(K); calm(g, K); g._warn(K, AT(K, name), true); if (K.star && dur) K.star.dur = K.wind.dur = dur; act = { what: 'star', t: 0, name }; };
      /* two chalk lines through the team. They follow it for a moment, then they stand. A line that reaches the back edge stops the boats */
      const aim = q => { const a = Math.atan2(T.y - K.y, T.x - K.x) + q.off; q.x = K.x; q.y = K.y; q.dir = a; const s = Math.sin(a), c = Math.cos(a); let l = 22; if (s < -0.02) { const t = (0.95 - K.y) / s, x = K.x + c * t; if (t < 22 && abs(x - C) < 12.6) { l = t; q.hits = 1; } else q.hits = 0; } else q.hits = 0; q.len = l; };
      const DO = {
        star() { star('Clean Cut'); }, left() { star('Left-Handed', ph > 2 ? 1.05 : 1.25); S.say('the same stroke'); }, link() { star('Dropped Link'); if (!K.star) act = { what: 'star', t: 0 }; },
        lines() { act = { what: 'lines', t: 0, dur: ph > 2 ? 2 : 2.35, set: 0 }; ch = [-0.16, 0.16].map(off => add(g, { kind: 'chalk15', flat: 1, x: K.x, y: K.y, dir: 0, len: 20, off, hits: 0, k: 0, state: 'drawn' })); ch.forEach(aim); hold(K); g._move(K, 'windup_chalk'); K.mt = 0; g.ev({ k: 'chalk15', how: 'drawn', x: K.x, y: K.y }); S.say('two lines on the deck'); },
        wait() { act = { what: 'wait', t: 0, dur: 2.7 }; hold(K); g._move(K, 'wait'); K.mt = 0; K.wait15 = 1; g.ev({ k: 'wait15', how: 'waits', n: 0, x: K.x, y: K.y }); S.say('she waits'); },
        fall() { star('Everything Falls', 1.7); act.fall = 1; g.ev({ k: 'falls15', x: C, y: 0.6 }); S.say('the whole deck'); } };
      const end9 = () => { last = 1; lastAt = g.t; act = null; calm(g, K); for (const q of ch) q.gone = true; ch = []; g.reds.length = 0; g.shots.length = 0; letgo(K); K.wait15 = 0; K.awake = false; K.hp = max(K.hp, K.hpMax * 0.28); g._move(K, 'low'); K.mt = 0; stop(g); g.team.focus = null; for (const h of g.heroes) { if (h.down) g._rise(h, 0.5); h.target = null; h.atkT = -1; h.cast = null; } g.ev({ k: 'last15', how: '609', x: K.x, y: K.y }); g.say('six hundred and nine'); };
      const go9 = by => { last = 2; lastAt = g.t; g.ev({ k: 'last15', how: 'goes', x: K.x, y: K.y }); g._walk(clamp(K.x - sign(K.x - T.x || 1) * 3.4, C - 11, C + 11), clamp(K.y + 0.3, 1.6, 6.2), 'go'); g.say(by ? 'she goes alone' : 'the team runs'); };
      const R = { goal: null, wake() { K = g.enemies[0]; K.y = 3.8; g.say('step aside'); }, walk: e => e === K && (!!last || !!act && act.what !== 'star' || open9 > 0),
        tap(o) { if (!last) return false; if (last === 1 && g.t - lastAt > 0.6 && (o.type === 'focus' || o.type === 'next' || o.type === 'go' && hyp(o.x - K.x, o.y - K.y) < 2)) go9(0); return true; },
        hold: () => last < 4 && !!last,
        kill(e) { if (e !== K || last > 3) return false; e.hp = max(1, e.hp); if (!last) end9(); return true; },
        damage(h, e, n, src) { if (e !== K) return n; if (last) return 0; if (act && act.what === 'wait' && skill(src)) act.used = 1; return open9 > 0 ? n * 1.9 : act && act.what === 'wait' ? n * 0.25 : n; },
        skill() { if (act && act.what === 'wait') act.used = 1; },
        step(dt) {
          if (!K) return; R.goal = { kind: 'boats15', n: Math.floor(count), max: 611 }; for (const b of BO) b.k = clamp((count - 560 - b.n * 17) / 17, 0, 1); TE.k = clamp((count - 560) / 51, 0, 1); if (K.enter) return;
          if (last) {
            g._warnT = 9; for (const h of g.heroes) { h.target = null; h.atkT = -1; } const B9 = g.heroes.find(h => h.id === 'brisa') || lead(g);
            if (last === 1) { K.face = T.x < K.x ? -1 : 1; g._move(K, 'low'); g.nextAt = { x: K.x, y: K.y, exact: true }; if (g.t - lastAt > 10) go9(1); }
            else if (last === 2) { g.nextAt = null; g._move(K, 'low'); if (!g._way.length && g.t - lastAt > 0.8 || g.t - lastAt > 5) { last = 3; lastAt = g.t; R.bx = B9.x; R.by = B9.y; g.ev({ k: 'last15', how: 'low', x: K.x, y: K.y }); g.say('three steps'); } }
            else if (last === 3) { const k = min(1, (g.t - lastAt) / 1.6), s = sign(K.x - R.bx || 1), x = K.x - s * 1.25; B9.x = R.bx + (x - R.bx) * k; B9.y = R.by + (K.y + 0.05 - R.by) * k; B9.face = s; g._move(B9, k < 1 ? 'walk' : 'idle'); if (g.t - lastAt > 2.2 && count < 611) { count = min(611, count + dt * 1.6); } if (g.t - lastAt > 4) { count = 611; last = 4; R.goal.n = 611; finish(g); } }
            return;
          }
          const s = K.hp / K.hpMax; if (g.phase === 'fight' && !g.cut) { time += dt; if (halt > 0) { halt -= dt; if (halt <= 0) g.ev({ k: 'boats15', how: 'go', n: Math.floor(count) }); } else paid += dt; count = max(count, 560 + 49 * clamp(max((1 - s) / 0.7 * (halt > 0 ? 0.97 : 1), paid / 175), 0, 1)); }
          { const c = count >= 602 ? 3 : count >= 592 ? 2 : count >= 578 ? 1 : 0; if (c > cnt) { cnt = c; g.say('boat ' + c); } }
          if (count >= 609 && !K.star && !(act && act.what === 'lines')) { count = 609; end9(); return; }
          const p = s <= 0.5 ? 3 : s <= 0.75 ? 2 : 1; if (p > ph && !act && !K.star) { ph = K.phase = p; turn = 0; rest = 1.5; calm(g, K); g.ev({ k: 'phase', enemy: K.id, n: p }); g.say(p > 2 ? 'it rings' : 'the same stance'); }
          if (ph > 2) { ring -= dt; if (ring <= 0) { ring = 4.6; put(PH, 'rings'); g.ev({ k: 'phone15', x: PH.x, y: PH.y }); } if (PH.state === 'rings' && PH.t > 1.8) put(PH, 'quiet'); }
          if (open9 > 0) { open9 -= dt; if (!(K.stumble > 0)) { open9 = 0; K.pose = null; rest = 0.8; } return; } if (K.stumble > 0) { if (act && act.what !== 'star') { for (const q of ch) q.gone = true; ch = []; act = null; K.wait15 = 0; } return; }
          if (act) {
            act.t += dt; if (act.what === 'star') { if (K.wind || K.star || act.t < 0.1) return; if (act.fall) for (const h of g.heroes) if (!h.down && !(h.blocked > g.t - 0.6) && !act.ok) dazed(g, h, 0.6); act = null; rest = ph > 2 ? 1.3 : ph > 1 ? 1.6 : 2; return; } K.vx = K.vy = 0; g._warnT = max(g._warnT, 0.5);
            if (act.what === 'lines') { const lock = act.dur * 0.55; for (const q of ch) { q.k = act.t / act.dur; if (act.t < lock) aim(q); } K.face = Math.cos(ch[0].dir) >= 0 ? 1 : -1; if (!act.set && act.t >= lock) { act.set = 1; const a = AT(K, 'Measure Twice'); for (const q of ch) { q.set = 1; red(g, K, a, { shape: 'line', x: q.x, y: q.y, dir: q.dir, len: q.len, w: 1.35, dur: act.dur - lock }); } }
              if (act.t >= act.dur) { let hit = 0; for (const q of ch) { put(q, 'open'); q.left = 1.4; if (q.hits) hit = 1; } if (hit) { lost++; halt = 5; g.ev({ k: 'chalk15', how: 'boats', x: K.x, y: 0.8 }); g.ev({ k: 'boats15', how: 'stop', n: Math.floor(count) }); g.say(lost > 1 ? 'again at the boats' : 'the line reaches the boats'); } else g.ev({ k: 'chalk15', how: 'opens', x: K.x, y: K.y }); g._move(K, 'chalk'); K.mt = 0; act = null; letgo(K); rest = ph > 2 ? 1.2 : 1.8; } return; }
            if (act.what === 'wait') { g._autoT = max(g._autoT, 0.3); K.face = T.x < K.x ? -1 : 1; g._move(K, 'wait'); if (act.used) { K.wait15 = 0; g.ev({ k: 'wait15', how: 'answers', n: 1, x: K.x, y: K.y }); S.say('she answers'); star('Waiting', 0.95); return; } if (act.t >= act.dur) { K.wait15 = 0; act = null; letgo(K); open9 = 3.6; dizzy(g, K, 3.6); K.pose = 'open'; g._points(2); g.ev({ k: 'wait15', how: 'opens', n: 1, x: K.x, y: K.y }); S.say('she moves first'); } return; }
          }
          if (g.cut) return; if (K.wind || K.star) return; g._warnT = max(g._warnT, 0.4); rest -= dt; if (rest > 0) return; const Q = SEQ[ph], w = Q[turn % Q.length], d = hyp(T.x - K.x, T.y - K.y); if ((w === 'star' || w === 'left') && d > (w === 'left' ? 6 : 4.4)) { rest = 0.25; if ((R.far = (R.far || 0) + 0.25) < 2.5) return; } R.far = 0; turn++; DO[w]();
        },
        turned(e, a) { if (e === K && act) act.ok = 1; if (a.name === 'Left-Handed') S.say('the same note'); },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !lost ? 1 : 0] }; return R;
    })
  }
};
Object.assign(OLD, RULES); root.HZR15 = { tail };
if (node) module.exports = OLD; else root.HZRULES = OLD;
})(typeof window !== 'undefined' ? window : globalThis);
