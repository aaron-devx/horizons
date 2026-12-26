/* Horizons: the small rules of the nine stages of chapter 20 "Read It Aloud" (the drum hall under the Chainworks). No drawing, no DOM. Loaded after rules19.js, takes the helpers HZR4 to HZR19 and adds '20-1' to '20-9' to HZRULES.
 * All enemies come with forge() of rules18.js: mittens, kettles and icicles (16), tubs, pickaxes and gauges (17), bricks, stoves, tongs and time clocks (18).
 * Things (g.things) that are new: belt20 {flat,x,y,v,pos,k,state: runs}, rib20 {n,x,y,on,state: stands}, ore20 {n,x,y,state: rides|breaks}, bale20 {n,place,x,y,k,state: stands|out}, voice20 {n,x,y,k,left,dur,state: sounds|heard}, dial20 {n,place,x,y,real,tick,v,state: off|shows|right|wrong|done}, chain20 {flat,place,x,x0,x1,y,y0,y1,dir,state: runs}, hook20 {n,x,y,dir,dur,state: warns|runs},
 *   lamp20 {n,side,x,y,state: off|lies|true}, nail20 {x,y,k,state: in|shines|hit|out}, puff20 {n,x,y,state: puffs}, ilo20 {x,y,face,n,k,state: waits|reads|stops|done}, town20 {n,x,y,state: dark|burns}, plate20 {n,x,y,k,state: hangs|down}, quenby20 {x,y,face,n,hurt,state: stands|walks|reads|hurt|pulls}, aim20 {x,y,fx,fy,dur,state: aims|stopped|hits}, drum20 {n,x,y,v,pos,state: runs|fast|quiet|stops}, wire20 {flat,x0,y0,x1,y1,state: still|jumps|pulled|waits}, pull20 {x,y,state}.
 * Events that are new: belt20 {how:'out'|'top'|'full',n,x,y}, ore20 {how:'comes'|'hits',n,x,y}, bale20 {how:'pull'|'out',n,x,y}, mute20 {how:'off'|'on',n,x,y}, voice20 {how:'starts'|'heard'|'ends',n,x,y}, muff20 {how:'loose'|'rolls'|'stops',n,x,y}, dial20 {how:'new'|'right'|'wrong',n,x,y}, steam20 {n,x,y}, hook20 {how:'warns'|'comes'|'takes'|'hits',n,x,y}, lamp20 {how:'lies'|'true',n,x,y}, nail20 {how:'fine'|'hit'|'pulled'|'green',n,x,y},
 *   read20 {how:'line'|'stops'|'on',n,x,y}, plate20 {how:'reads'|'down',n,x,y}, quen20 {how:'aims'|'blocked'|'stopped'|'hit',n,x,y}, wire20 {how:'two'|'answer'|'none',n,x,y}, queen20 {how:'dress'|'balls'|'chains'|'arms'|'empty',n,x,y}, last20 {how:'fifth'|'stops'|'waits'|'pull',n,x,y}. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules19.js') : root.HZRULES, K4 = root.HZR4, K6 = root.HZR6, K11 = root.HZR11, K18 = root.HZR18, { finish, waves } = root.HZR7;
const { add, put, living, free, nobodyFell, open, knock, bruise, dazed, calm, hold, letgo, dizzy, red, quiet } = K4, { still } = K6, { carry, over } = K11, { forge } = K18, stop = g => { g._way.length = 0; g.team.approach = false; g.team.focus = null; };
const PI = Math.PI, D = PI / 180, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, sign = Math.sign, clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };
const AT = (e, n) => e.d.attacks.find(a => a.name === n), up = g => g.heroes.filter(h => !h.down);
/* the distance of a point to the line from a to b */
const toLine = (x, y, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy || 1e-6, k = clamp(((x - ax) * dx + (y - ay) * dy) / l, 0, 1); return hyp(x - ax - dx * k, y - ay - dy * k); };
/* a pose for a boss that stands: it stays until the next one */
/* a cloud of steam: seen and heard */
const steam = (g, n, x, y) => { g.ev({ k: 'steam20', n, x, y }); add(g, { kind: 'puff20', n, x, y, state: 'puffs' }); }, wind = g => { for (const z of g.things) if (z.kind === 'puff20' && z.t > 0.9) z.gone = true; };
const pose = (g, e, name) => { e.pose = name || null; if (name) { g._move(e, name); e.mt = 0; } };
/* everybody stands up and lets the weapons sink: the last scene of a fight */
const calmDown = (g, K) => { calm(g, K); letgo(K); g.reds.length = 0; g.shots.length = 0; K.stumble = 0; K.awake = false; stop(g); for (const h of g.heroes) { if (h.down) g._rise(h, 0.5); h.target = null; h.atkT = -1; h.cast = null; } };
const RULES = {
  /* =================================================================== 20-1 The Wrong Way Down: the ore belt runs to the left and gets faster. Whoever stands beside an iron rib is not carried back */
  '20-1': {
    teach: ['belt20', 'rib20'],
    attach: g => forge(g, S => {
      const T = g.team, L = g.stage.len, HOME = L - 5.5, FULL = 4.4, BE = add(g, { kind: 'belt20', flat: 1, x: L / 2, y: 3.75, v: 0.9, pos: 0, k: 0, state: 'runs' }), RI = [], OR = []; for (let n = 0, x = 6.5; x < L - 4; x += 8, n++) RI.push(add(g, { kind: 'rib20', n, x, y: n % 2 ? 6.1 : 1.45, z: 2, on: 0, state: 'stands', tap: 1 }));
      let clock = 0, run = 0, pin = 0, kick = 0, rode = 0, heap = 4, heaps = 0, outs = 0, home = 0, v0 = 0, rest = 0; quiet(g, S, { x: 40, y: 2.4, what: 'tin20', gift: { health: 0.12, points: 1 } });
      const R = { goal: null, wake(q, i) { g.say(i ? 'the belt brings more' : 'the belt wants to go up'); },
        tap(o) { if (o.type !== 'go') return false; const r = RI.find(q => hyp(o.x - q.x, o.y - q.y) < 1.25); if (r) { o.x = r.x - 0.1; o.y = r.y < 3.8 ? r.y + 0.95 : r.y - 0.95; } return false; },
        hold() { if (g.wave < g.waves) return false; if (!home) { home = 1; run = 0; v0 = max(1.6, BE.v); open(g, HOME, 3.7); g.say('run for the bottom'); } return home < 2; },
        step(dt) {
          R.goal = { kind: 'belt20', n: Math.round(100 * clamp((BE.v - 0.9) / (FULL - 0.9), 0, 1)), max: 100 }; if (g.cut || g.phase === 'clear') return; const f = g.phase === 'fight', G = g.ground; if (home) run += dt; else clock += dt;
          if (rest > 0) { rest -= dt; if (rest <= 0) { run = 0; v0 = 1.7; } } const want = rest > 0 ? 0.6 : home ? min(FULL, v0 + run * 0.062) : min(1.9, 0.9 + clock * 0.02); BE.v += clamp(want - BE.v, -2.2 * dt, 1.2 * dt); const v = BE.v; BE.pos += v * dt; BE.k = clamp((v - 0.9) / (FULL - 0.9), 0, 1);
          if (home === 1 && rest <= 0 && v >= FULL - 0.03) { rode++; rest = 4; g.ev({ k: 'belt20', how: 'full', n: rode, x: T.x, y: T.y }); g.say('full speed'); }
          /* the team: at a rib it stands */
          const r = RI.find(q => hyp(T.x - q.x, T.y - q.y) < 1.7), on = !!r && still(g, S); for (const q of RI) q.on = on && q === r ? 1 : 0; if (on) S.say('hold on to the rib');
          if (kick > 0) { kick -= dt; carry(g, S, 8.5 * dt, 0); } else if (!on) carry(g, S, -v * dt, 0);
          if (T.x <= G.x0 + 1.56 && kick <= 0) { pin += dt; if (pin > 1.4) { pin = 0; kick = 0.55; rode++; for (const h of up(g)) bruise(g, h, 0.06); g.ev({ k: 'belt20', how: 'top', n: rode, x: T.x, y: T.y }); g.say(rode > 1 ? 'at the top again' : 'back at the top'); } } else pin = max(0, pin - dt * 2);
          for (const e of living(g)) { if (e.enter || e.takes18 || e.guest18 || !(e.d.speed > 0)) continue; e.x = max(G.x0 + 0.5, e.x - v * dt); if (e.x > G.x0 + 1) { e.edge20 = 0; continue; } e.edge20 = (e.edge20 || 0) + dt; if (e.edge20 < 0.4) continue; outs++; calm(g, e); g._leave(e); g._points(1); g.ev({ k: 'belt20', how: 'out', n: outs, x: e.x, y: e.y }); S.say('the belt takes it away'); }
          /* the ore rides on the belt */
          heap -= dt; if (heap <= 0 && (f || home === 1)) { heap = home ? 2.6 : 5.2; heaps++; OR.push(add(g, { kind: 'ore20', n: heaps, x: min(L + 1, f ? G.x1 + 1 : T.x + 18), y: [1.6, 3.75, 5.9][Math.floor(g.rnd() * 2.999)], state: 'rides' })); if (heaps === 1) S.say('ore on the belt'); }
          for (const o of OR) {
            if (o.state === 'breaks') { if (o.t > 0.7) o.gone = true; continue; } o.x -= v * dt; if (o.x < (f ? G.x0 : 0) - 0.6) { o.gone = true; continue; }
            if (hyp(o.x - T.x, (o.y - T.y) * 1.15) < 1.3) { put(o, 'breaks'); for (const h of up(g)) bruise(g, h, 0.05); carry(g, S, -1.2, 0); g.ev({ k: 'ore20', how: 'hits', n: 1, x: o.x, y: o.y }); S.say('a heap of ore'); continue; }
            const e = living(g).find(q => !q.enter && hyp(q.x - o.x, q.y - o.y) < q.r + 0.75); if (e) { put(o, 'breaks'); if (free(e)) dizzy(g, e, 1.3); knock(g, e, e.hpMax * 0.1); g.ev({ k: 'ore20', how: 'hits', n: 0, x: o.x, y: o.y }); }
          } for (let i = OR.length - 1; i >= 0; i--) if (OR[i].gone) OR.splice(i, 1);
          if (home === 1 && T.x > HOME - 1.7) { home = 2; g.say('the bottom of the belt'); finish(g); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !rode ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 20-2 Forty Winters of Wool: the wool swallows every sound. Whoever stands beside a bale pulls it out, and for some seconds there is sound again */
  '20-2': {
    teach: ['bale20', 'mute20'],
    attach: g => forge(g, S => {
      const T = g.team, BA = []; g.stage.groups.forEach((q, i) => [[-7.4, 1.45], [0.3, 6.05], [7.6, 1.45]].forEach(([dx, y], n) => BA.push(add(g, { kind: 'bale20', n: i * 3 + n, place: i, x: q.x + dx, y, z: 1.7, k: 0, state: 'stands', tap: 1 }))));
      let outs = 0, loud = 0, first = 0, tug = 0; quiet(g, S, { x: 34, y: 2.2, what: 'sock20', gift: { health: 0.12, points: 1 } });
      const mine = () => BA.filter(b => b.place === g.wave - 1 && b.state !== 'out'), sound = on => g.ev({ k: 'mute20', how: on ? 'on' : 'off', n: outs, x: T.x, y: T.y });
      const out = b => {
        b.k = 1; put(b, 'out'); outs++; loud = outs > 5 ? 1e9 : 4.4; sound(1); g.ev({ k: 'bale20', how: 'out', n: outs, x: b.x, y: b.y }); g._points(1); for (const e of living(g)) if (!e.enter && free(e)) dizzy(g, e, 1.3);
        if (outs === 1) g.say('sound comes through the hole'); else if (outs === 6) g.say('the horn is open'); else S.say('one more bale'); if (g.phase !== 'fight' || living(g).length > 4) return;
        const q = g.stage.groups[b.place], e = g._add('committen', b.x, b.y < 3.8 ? b.y + 1.2 : b.y - 1.2, { hp: q.hp * 0.8, attack: q.attack }, false); e.rest = 1.2;
      };
      const R = { goal: null, wake(q, i) { g.say(i ? 'three more bales' : 'no sound at all'); },
        tap(o) { if (o.type !== 'go') return false; const b = mine().find(q => hyp(o.x - q.x, o.y - q.y) < 1.6); if (b) { o.x = b.x; o.y = b.y < 3.8 ? b.y + 1.5 : b.y - 1.5; } return false; },
        hold: () => { const n = mine().length; if (n) S.say('pull the wool out'); return n > 0; },
        turned() { const b = mine().sort((p, q) => hyp(p.x - T.x, p.y - T.y) - hyp(q.x - T.x, q.y - T.y))[0]; if (!b || hyp(b.x - T.x, b.y - T.y) > 7) return; b.k += 0.4; g.ev({ k: 'bale20', how: 'pull', n: outs, x: b.x, y: b.y }); if (b.k >= 1) out(b); else S.say('the blow loosens the wool'); },
        step(dt) {
          R.goal = { kind: 'bale20', n: outs, max: 6 }; if (!first) { first = 1; sound(0); } if (loud > 0 && loud < 1e8) { loud -= dt; if (loud <= 0) sound(0); } if (g.cut || g.phase !== 'fight') return;
          const b = mine().find(q => hyp(T.x - q.x, T.y - q.y) < 2.1); for (const q of BA) q.on = 0; if (!b || !still(g, S)) return; b.on = 1; const e = living(g).some(q => !q.enter && hyp(q.x - T.x, q.y - T.y) < 2.6); b.k += dt / (e ? 5 : 3); tug -= dt; if (tug <= 0) { tug = 0.55; g.ev({ k: 'bale20', how: 'pull', n: outs, x: b.x, y: b.y }); } S.say('the team pulls'); if (b.k >= 1) out(b);
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && g.stat.turned > 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 20-3 Hush: the Great Muffler. At each lost quarter an old message sounds, and the wool listens too. In the second half it rolls. Nobody gives the last blow */
  '20-3': {
    teach: ['voice20', 'scarf20'],
    attach: g => forge(g, S => {
      const T = g.team, C = g.stage.groups[1].x, TH = [0.75, 0.5, 0.25, 0], SEQ = { 1: ['scarf', 'wrap', 'scarf', 'shh'], 2: ['tumble', 'wrap', 'tumble', 'shh', 'scarf'] }; let K = null, ph = 1, act = null, next = 2.2, turn = 0, rang = 0, said = 0, heard = 0, cool = 0, vo = null, last = 0, lastAt = 0; quiet(g, S, { x: 28, y: 1.5, what: 'goatbell20', gift: { health: 0.15, points: 1 } });
      const sound = on => g.ev({ k: 'mute20', how: on ? 'on' : 'off', n: said, x: T.x, y: T.y }), star = (name, what, dur) => { act = { what, t: 0 }; g._warn(K, AT(K, name), true); if (K.star) K.star.dur = dur; if (K.wind) K.wind.dur = dur; rang = 0; };
      const speak = () => { said++; act = null; calm(g, K); hold(K); pose(g, K, 'listens'); const G = g.ground, s = K.x > C ? -1 : 1; vo = add(g, { kind: 'voice20', n: said, x: clamp(K.x + s * (5.5 + g.rnd() * 3), G.x0 + 2.2, G.x1 - 2.2), y: 2.3 + g.rnd() * 3, k: 0, left: 6.4, dur: 6.4, state: 'sounds' }); sound(1); g.ev({ k: 'voice20', how: 'starts', n: said, x: vo.x, y: vo.y }); g.say(['a lost goat', 'supper is ready', 'the third old voice'][said - 1]); };
      const DO3 = {
        scarf() { star('Long Scarf', 'scarf', 1.35); pose(g, K, 'windup_scarf'); S.say('a long scarf'); },
        tumble() { star('Tumble', 'tumble', 1.55); pose(g, K, 'windup_roll'); S.say('it rolls'); },
        wrap() { act = { what: 'wrap', t: 0, dur: 1.9 }; calm(g, K); hold(K); pose(g, K, 'reaches'); const G = g.ground, a = AT(K, 'Wrapped Up Warm'); [[0, 0], [3.4, 1.6], [-3.4, -1.6]].forEach(([dx, dy]) => red(g, K, a, { shape: 'circle', x: clamp(T.x + dx, G.x0 + 1.4, G.x1 - 1.4), y: clamp(T.y + dy, 1, 6.6), r: 2, dur: 1.9 })); S.say('wool on the floor'); },
        shh() { act = { what: 'shh', t: 0, dur: 2.4 }; calm(g, K); hold(K); pose(g, K, 'covers'); const s = T.x < K.x ? -1 : 1; red(g, K, AT(K, 'Shh'), { shape: 'circle', x: K.x + s * 4.4, y: 3.75, r: 5.2, dur: 2.4 }); S.say('it lays itself over everything'); }
      };
      const end3 = () => { last = 1; lastAt = g.t; act = null; if (vo) vo.gone = true; vo = null; calmDown(g, K); pose(g, K, 'rests'); add(g, { kind: 'voice20', n: 4, x: clamp((T.x + K.x) / 2, g.ground.x0 + 2, g.ground.x1 - 2), y: 3.2, k: 1, left: 9, dur: 9, state: 'heard' }); sound(1); g.ev({ k: 'voice20', how: 'starts', n: 4, x: K.x, y: K.y }); g.say('all sixty here'); };
      const R = { goal: null, wake(q, i) { if (i !== 1) { g.say('warm and silent'); sound(0); return; } K = g.enemies.find(e => e.kind === 'great_muffler'); K.x = C + 8.4; K.y = 3.7; K.face = -1; g.say('the wool turns round'); },
        walk: e => e === K && (!!act || !!vo || !!last), hold: () => !!last && last < 3, tap: () => !!last,
        kill(e) { if (e !== K) return false; e.hp = max(1, e.hp); if (!last) end3(); return true; },
        damage(h, e, n) { if (e !== K) return n; if (last) return 0; n *= vo ? 1.5 : K.stumble > 0.3 ? 1.35 : 0.85; const lim = K.hpMax * (TH[said] || 0); if (said < 3 && n > K.hp - lim) n = max(0, K.hp - lim); if (n >= K.hp - 1) { if (said > 2) end3(); return 0; } return n; },
        turned(e) { if (e === K) rang = 1; },
        step(dt) {
          R.goal = { kind: 'voice20', n: heard + (last ? 1 : 0), max: 4 }; if (!K || K.enter) return; const G = g.ground;
          if (last) { g._warnT = 9; for (const h of g.heroes) { h.target = null; h.atkT = -1; } const t = g.t - lastAt; if (last === 1 && t > 3.6) { last = 2; lastAt = g.t; for (const h of up(g)) g._heal(h, h.hpMax * 0.3, h); g.say('Osric was right'); } else if (last === 2 && t > 3) { last = 3; finish(g); } return; }
          if (g.cut) return; cool -= dt;
          if (vo) {
            vo.left -= dt; g._warnT = max(g._warnT, 0.6); if (K.pose !== 'listens') pose(g, K, 'listens'); const near = hyp(T.x - vo.x, T.y - vo.y) < 2.2; vo.on = near ? 1 : 0; if (near && vo.state === 'sounds') { vo.k = min(1, vo.k + dt / 2); if (vo.k >= 1) { put(vo, 'heard'); heard++; for (const h of up(g)) g._heal(h, h.hpMax * 0.12, h); g._points(1); g.ev({ k: 'voice20', how: 'heard', n: heard, x: vo.x, y: vo.y }); S.say('you hear it to the end'); } }
            if (vo.left > 0) return; vo.gone = true; vo = null; letgo(K); pose(g, K, null); next = 1.1; cool = 5; sound(0); g.ev({ k: 'voice20', how: 'ends', n: said, x: K.x, y: K.y }); if (ph < 2 && said > 1) { if (K.phase < 2) g.ev({ k: 'phase', enemy: K.id, n: 2 }); ph = K.phase = 2; turn = 0; g.ev({ k: 'muff20', how: 'loose', n: 0, x: K.x, y: K.y }); g.say('it comes loose'); } return;
          }
          if (said < 3 && K.hp <= K.hpMax * (TH[said] + 0.002) && cool <= 0 && !(act && act.what === 'rolls')) { speak(); return; }
          if (act) {
            act.t += dt; g._warnT = max(g._warnT, 0.5);
            if (act.what === 'rolls') { const k = min(1, act.t / 0.8), s = k * k * (3 - 2 * k); K.x = act.x0 + (act.x1 - act.x0) * s; K.y += (3.7 - K.y) * min(1, dt * 4); K.vx = K.vy = 0; K.face = act.x1 > act.x0 ? 1 : -1; for (const h of up(g)) if (abs(h.x - K.x) < 1.7 && abs(h.y - K.y) < 1.8 && !act.hit[h.i]) { act.hit[h.i] = 1; h.y = clamp(h.y + (h.y < K.y ? -0.8 : 0.8), 0.6, 7); } if (k < 1) return; act = null; letgo(K); g._look(K, T.x); pose(g, K, null); g.ev({ k: 'muff20', how: 'stops', n: 0, x: K.x, y: K.y }); next = 1.4; return; }
            if (act.what === 'wrap' || act.what === 'shh') { if (act.t < act.dur + 0.06) return; act = null; letgo(K); pose(g, K, null); next = ph > 1 ? 1.2 : 1.5; return; }
            if (K.star || K.wind && K.wind.a) return; if (act.t < 0.1) return; const w = act.what, ok = rang; rang = 0; act = null; if (ok) { dizzy(g, K, w === 'tumble' ? 3.2 : 2.2); pose(g, K, 'flat'); next = 1; if (w === 'tumble') S.say('the bow stops the wool'); return; }
            K.stumble = 0; if (w === 'tumble') { hold(K); pose(g, K, 'rolls'); act = { what: 'rolls', t: 0, x0: K.x, x1: K.x > C ? C - 8.4 : C + 8.4, hit: {} }; g.ev({ k: 'muff20', how: 'rolls', n: 0, x: K.x, y: K.y }); return; } pose(g, K, 'throws'); next = 1.4; return;
          }
          if (K.star || K.wind) return; if (K.stumble > 0) return; if (K.pose === 'flat' || K.pose === 'throws' && K.mt > 0.6) pose(g, K, null); if (abs(T.x - K.x) > 6.4) g._go(K, T.x + (K.x > T.x ? 6 : -6), 3.7, 1.5, dt, 0.12, false); next -= dt; if (next > 0) return; const Q = SEQ[ph]; DO3[Q[turn++ % Q.length]]();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && heard > 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 20-4 Two of Them Lie: three gauges, one of them shakes a little and tells the truth. Its valve lets the steam out on the enemies */
  '20-4': {
    teach: ['dial20', 'steam20'],
    attach: g => forge(g, S => {
      const T = g.team, DI = [], NEED = [1, 2], had = [0, 0]; g.stage.groups.forEach((q, i) => [-6.6, 0, 6.6].forEach((dx, n) => DI.push(add(g, { kind: 'dial20', n: i * 3 + n, place: i, x: q.x + dx, y: 0.7, z: 2.6, real: 0, tick: 0, v: 0.5, state: 'off', tap: 1 }))));
      let wrong = 0, right = 0, wait = 0, aim = null, round = 0, lies = 0; quiet(g, S, { x: 34, y: 2.2, what: 'oilcan20', gift: { health: 0.12, points: 1 } }); const now = i => DI.filter(d => d.place === i), I = () => g.wave - 1;
      const shuffle = i => { const Q = now(i), r = Math.floor(g.rnd() * 2.999), V = [0.14, 0.5, 0.86]; for (let k = 2; k > 0; k--) { const j = Math.floor(g.rnd() * (k + 0.999)); [V[k], V[j]] = [V[j], V[k]]; } Q.forEach((d, n) => { d.real = n === r ? 1 : 0; d.tick = 0; d.v = V[n]; put(d, 'shows'); d.t = 0; }); lies = Q.findIndex(d => !d.real); round++; g.ev({ k: 'dial20', how: 'new', n: round, x: Q[1].x, y: 1 }); if (round === 1) g.say('three gauges'); else S.say('they change places'); };
      const turnOpen = d => {
        const i = d.place, G = g.ground; aim = null;
        if (d.real) { right++; had[i]++; for (const q of now(i)) put(q, q === d ? 'right' : 'done'); g.ev({ k: 'dial20', how: 'right', n: right, x: d.x, y: d.y }); g._points(2); for (const e of living(g)) if (!e.enter) { steam(g, 0, e.x, e.y); if (free(e)) dizzy(g, e, 2); knock(g, e, e.hpMax * 0.25); } if (right === 1) g.say('the honest one'); else if (right > 2) g.say('the steam is out'); else S.say('one more valve'); wait = had[i] < NEED[i] ? 2.4 : 0; return; }
        wrong++; put(d, 'wrong'); g.ev({ k: 'dial20', how: 'wrong', n: wrong, x: d.x, y: d.y }); for (const h of up(g)) { bruise(g, h, 0.08); steam(g, 1, h.x, h.y); } if (wrong === 1) g.say('that one lied'); wait = 1.7;
      };
      const R = { goal: null, wake(q, i) { wait = 1.3; g.say(i ? 'three gauges again' : 'steam from every joint'); },
        tap(o) { if (o.type !== 'go') return false; const d = DI.find(q => q.state === 'shows' && q.place === I() && abs(o.x - q.x) < 1.5 && o.y < 2.5); aim = null; if (!d) return false; aim = d; stop(g); g._walk(d.x, 2, 'go'); g.ev({ k: 'order', type: 'go', x: d.x, y: 2 }); return true; },
        hold() { const i = I(); if (had[i] >= NEED[i]) return false; S.say('open the right valve'); return true; },
        step(dt) {
          wind(g); R.goal = { kind: 'dial20', n: right, max: 3 }; if (g.cut || g.phase !== 'fight') { aim = null; return; } const i = I();
          if (wait > 0) { wait -= dt; if (wait <= 0 && had[i] < NEED[i]) { shuffle(i); if (i && had[i] && living(g).length < 2) { const q = g.stage.groups[1]; for (const [id, n] of g._cut([['peckaxe', 2]])) for (let k = 0; k < n; k++) g._enter(id, k % 2 ? 1 : -1, { hp: q.hp, attack: q.attack }, k); g.ev({ k: 'more', from: 'both' }); } } }
          const Q = now(i), F = living(g).some(e => e.kind === 'fibgauge'); if (Q[lies]) Q[lies].tick = F && Q[lies].state === 'shows' ? 1 : 0; if (F && Q[lies] && Q[lies].tick) S.say('a false green tick');
          if (aim) { if (aim.state !== 'shows') aim = null; else if (hyp(T.x - aim.x, T.y - 2) < 0.9) turnOpen(aim); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !wrong ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 20-5 The Night Crew: a chain as thick as a house runs through the room. Its hook takes everything with it that stands on the chain */
  '20-5': {
    teach: ['hook20', 'chain20'],
    attach: g => forge(g, S => {
      const T = g.team, LA = g.stage.groups.map((q, i) => add(g, { kind: 'chain20', flat: 1, place: i, x: q.x, x0: q.x - (q.w || 24) / 2 - 3, x1: q.x + (q.w || 24) / 2 + 3, y: 3.75, y0: 2.5, y1: 5, dir: i ? 1 : -1, state: 'runs' })); let next = 5.5, HK = null, taken = 0, hits = 0, n = 0, drag = 0, dir = 0; quiet(g, S, { x: 34, y: 1.5, what: 'tea20', gift: { health: 0.15, points: 1 } });
      const inLane = y => y > LA[0].y0 && y < LA[0].y1;
      const R = { goal: null, wake(q, i) { g.say(i ? 'the chain runs back' : 'the crew has gone up'); next = 5.5; },
        clear() { if (HK) HK.gone = true; HK = null; drag = 0; },
        step(dt) {
          R.goal = { kind: 'hook20', n: min(2, taken), max: 2 }; if (g.cut || g.phase !== 'fight') return; const G = g.ground, c = LA[g.wave - 1]; if (drag > 0) { drag -= dt; carry(g, S, dir * 8 * dt, 0); } if (!c) return;
          if (!HK) { next -= dt; if (next > 0 || !living(g).some(e => !e.enter)) return; dir = c.dir; HK = add(g, { kind: 'hook20', n: ++n, x: dir < 0 ? G.x1 + 1 : G.x0 - 1, y: c.y, dir, dur: 2.2, load: 0, state: 'warns' }); g.ev({ k: 'hook20', how: 'warns', n, x: HK.x, y: HK.y }); S.say('the hook comes'); return; }
          if (HK.state === 'warns') { if (HK.t < HK.dur) return; put(HK, 'runs'); g.ev({ k: 'hook20', how: 'comes', n, x: HK.x, y: HK.y }); return; }
          HK.x += dir * 9.5 * dt;
          for (const e of living(g)) { if (e.enter || !inLane(e.y) || abs(e.x - HK.x) > e.r + 0.7) continue; taken++; HK.load++; calm(g, e); g._leave(e); g._points(1); g.ev({ k: 'hook20', how: 'takes', n: taken, x: e.x, y: e.y }); if (taken === 1) g.say('the hook takes one'); else if (taken === 2) g.say('two enemies on the hook'); }
          if (!HK.hit && inLane(T.y) && abs(T.x - HK.x) < 1.1) { HK.hit = 1; hits++; drag = 0.5; stop(g); for (const h of up(g)) { bruise(g, h, 0.12); dazed(g, h, 0.5); } g.ev({ k: 'hook20', how: 'hits', n: hits, x: T.x, y: T.y }); S.say('the hook takes you'); }
          if (dir < 0 ? HK.x < G.x0 - 1.5 : HK.x > G.x1 + 1.5) { HK.gone = true; HK = null; next = 6; }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && taken > 1 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 20-6 All Is Well: its green lamps lie, the red floor never lies. When it says FINE, the nail shines */
  '20-6': {
    teach: ['lamp20', 'nail20'],
    attach: g => forge(g, S => {
      const T = g.team, C = g.stage.groups[1].x, LA = [-1, 1].map((side, n) => add(g, { kind: 'lamp20', n, side, x: C + side * 7.4, y: 0.3, state: 'off' })), NA = add(g, { kind: 'nail20', x: C, y: 1.35, z: 4, k: 0, state: 'in', tap: 1 }), SEQ = { 1: ['safe', 'needle', 'fine', 'fog', 'safe', 'fine'], 2: ['ring', 'safe', 'fine', 'needle', 'safe', 'fine', 'fog', 'ring', 'fine'] };
      let K = null, ph = 1, act = null, next = 2.2, turn = 0, rang = 0, hits = 0, fines = 0, open6 = 0, aim = 0, last = 0, lastAt = 0, lamps = 0; quiet(g, S, { x: 28, y: 1.5, what: 'smile20', gift: { health: 0.15, points: 1 } });
      const star = (name, what, dur) => { act = { what, t: 0 }; g._warn(K, AT(K, name), true); if (K.star) K.star.dur = dur; if (K.wind) K.wind.dur = dur; rang = 0; }, begin = (what, dur, p) => { act = { what, t: 0, dur }; calm(g, K); hold(K); pose(g, K, p); };
      const nail = () => { aim = 0; hits++; act = null; put(NA, 'hit'); letgo(K); open6 = 5; dizzy(g, K, 5); pose(g, K, 'cracks'); g._points(1); g.ev({ k: 'nail20', how: 'hit', n: hits, x: NA.x, y: NA.y }); if (hits === 1) g.say('the nail moves'); else if (hits === 3) g.say('nearly out'); else S.say('hit it again'); };
      const DO6 = {
        safe() { const mine = T.x > C ? 1 : -1, r = g.rnd() < 0.72 ? mine : -mine, honest = ph > 1 && ++lamps % 3 === 0; begin('safe', 1.25, 'smiles'); act.side = r; act.lamp = LA[(honest ? -r : r) > 0 ? 1 : 0]; put(act.lamp, honest ? 'true' : 'lies'); act.lamp.t = 0; g.ev({ k: 'lamp20', how: honest ? 'true' : 'lies', n: act.lamp.n, x: act.lamp.x, y: 0.4 }); S.say(honest ? 'a true word slips out' : 'a green lamp'); },
        needle() { star('Needle Point', 'needle', 1.35); pose(g, K, 'windup'); S.say('the needle swings down'); },
        ring() { star('Round Figure', 'ring', 1.45); pose(g, K, 'windup_ring'); S.say('the whole dial rings'); },
        fog() { begin('fog', 1.75, 'blows'); const G = g.ground, a = AT(K, 'Nothing to See'); [[0, 0], [4, 1.4], [-4, -1.2]].forEach(([dx, dy]) => red(g, K, a, { shape: 'circle', x: clamp(T.x + dx, G.x0 + 1.5, G.x1 - 1.5), y: clamp(T.y + dy, 2, 6.6), r: 2.3, dur: 1.75 })); S.say('warm fog'); },
        fine() { begin('fine', 3.2, 'fine'); T.focus = null; T.approach = false; fines++; put(NA, 'shines'); g.ev({ k: 'nail20', how: 'fine', n: fines, x: NA.x, y: NA.y }); g.say(fines === 1 ? 'it says FINE' : 'FINE again'); }
      };
      const end6 = () => { last = 1; lastAt = g.t; act = null; open6 = 0; calmDown(g, K); for (const l of LA) put(l, 'off'); put(NA, 'out'); pose(g, K, 'screams'); g.ev({ k: 'nail20', how: 'pulled', n: hits, x: NA.x, y: NA.y }); g.say('the nail is out'); };
      const R = { goal: null, wake(q, i) { if (i !== 1) { g.say('everything is normal'); return; } K = g.enemies.find(e => e.kind === 'all_is_well'); K.x = C; K.y = 1.15; K.face = -1; g.say('the needle does not move'); },
        walk: e => e === K && (!!act || !!last), hold: () => !!last && last < 3,
        tap(o) { if (last) return true; if (o.type !== 'go') return false; aim = 0; if (!act || act.what !== 'fine' || abs(o.x - NA.x) > 1.9 || o.y > 3.1) return false; if (hyp(T.x - NA.x, T.y - NA.y) < 4.6) nail(); else { aim = 1; stop(g); g._walk(NA.x, 3.1, 'go'); } return true; },
        kill(e) { if (e !== K) return false; e.hp = max(1, e.hp); if (!last) end6(); return true; },
        damage(h, e, n) { if (e !== K) return n; if (last) return 0; n *= open6 > 0 ? 1.85 : 0.6; if (n >= K.hp - 1) { end6(); return 0; } return n; },
        turned(e) { if (e === K) rang = 1; },
        step(dt) {
          wind(g); R.goal = { kind: 'nail20', n: min(3, hits), max: 3 }; if (!K || K.enter) return; const G = g.ground; if (NA.state === 'hit' && NA.t > 1) put(NA, 'in');
          if (last) { g._warnT = 9; for (const h of g.heroes) { h.target = null; h.atkT = -1; } const t = g.t - lastAt; if (last === 1 && t > 3.4) { last = 2; lastAt = g.t; pose(g, K, 'rests'); g.ev({ k: 'nail20', how: 'green', n: 0, x: K.x, y: K.y }); g.say('this time it is true'); } else if (last === 2 && t > 2.8) { last = 3; finish(g); } return; }
          if (g.cut) return; if (ph < 2 && K.hp <= K.hpMax * 0.5 && !act && !K.star && open6 <= 0) { if (K.phase < 2) g.ev({ k: 'phase', enemy: K.id, n: 2 }); ph = K.phase = 2; turn = 0; next = 1.4; g.say('the smile cracks'); }
          if (open6 > 0) { open6 -= dt; if (open6 <= 0 || !(K.stumble > 0)) { open6 = 0; pose(g, K, null); next = 1.3; } return; }
          if (act) {
            act.t += dt; g._warnT = max(g._warnT, 0.5);
            if (act.what === 'safe') { if (act.t < act.dur) return; if (!act.red) { act.red = 1; act.dur += 1.75; const a = act.side > 0 ? C + 0.5 : G.x0 + 0.2, b = act.side > 0 ? G.x1 - 0.2 : C - 0.5; red(g, K, AT(K, 'Perfectly Safe'), { shape: 'line', x: a, y: 3.75, dir: 0, len: b - a, w: 7.4, dur: 1.72 }); S.say('trust the red floor'); return; } for (const [a, b] of [[3, 2.2], [6.4, 3.6], [9.6, 2.4], [5, 5.6], [8.4, 5.9]]) steam(g, 2, C + act.side * a, b); put(act.lamp, 'off'); act = null; letgo(K); pose(g, K, null); next = 1.3; return; }
            if (act.what === 'fog') { if (act.t < act.dur + 0.06) return; act = null; letgo(K); pose(g, K, null); next = 1.3; return; }
            if (act.what === 'fine') { if (T.focus === K.id) { T.focus = null; if (hyp(T.x - NA.x, T.y - NA.y) < 4.6) { stop(g); nail(); return; } aim = 1; stop(g); g._walk(NA.x, 3.1, 'go'); } if (aim && hyp(T.x - NA.x, T.y - 3.1) < 1.2) { nail(); return; } if (act.t < act.dur) return; aim = 0; act = null; letgo(K); put(NA, 'in'); pose(g, K, null); next = 1; return; }
            if (K.star || K.wind && K.wind.a) return; if (act.t < 0.1) return; const ok = rang; rang = 0; act = null; if (ok) dizzy(g, K, 1.8); else K.stumble = 0; pose(g, K, ok ? 'hurt' : null); next = 1.4; return;
          }
          if (K.star || K.wind || K.stumble > 0) return; if (K.pose === 'hurt') pose(g, K, null); next -= dt; if (next > 0) return; const Q = SEQ[ph]; DO6[Q[turn++ % Q.length]]();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && hits > 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 20-7 Read It Aloud: Ilo reads five lines. An enemy that stands beside him and fights nobody stops him. Each line lights one town and makes the team stronger */
  '20-7': {
    teach: ['page20', 'town20'],
    attach: g => forge(g, S => {
      const T = g.team, C = g.stage.groups[0].x, LINE = 10, IL = add(g, { kind: 'ilo20', x: C, y: 2.3, face: 1, n: 0, k: 0, state: 'waits' }), TO = [0, 1, 2, 3, 4].map(n => add(g, { kind: 'town20', n, x: C - 9.6 + 4.8 * n, y: 0.3, state: 'dark' })), W = waves(g, [[['committen', 3]], [['tosstong', 2], ['clockstamp', 1]], [['brimful', 1], ['committen', 2]], [['hobmother', 1], ['bedbrick', 2]], [['fibgauge', 1], ['tosstong', 2]]], { every: 13 });
      let stops = 0, near = 0, done = 0, doneAt = 0, on = 0, late = 0; quiet(g, S, { x: 7, y: 1.6, what: 'bag20', gift: { health: 0.15, points: 2 } });
      const R = { goal: null, wake() { on = 1; for (const e of g.enemies) if (!e.dead && abs(e.x - IL.x) < 5.5) e.x = e.gx = IL.x + (e.x < IL.x ? -1 : 1) * (5.5 + g.rnd() * 3); put(IL, 'reads'); g.ev({ k: 'read20', how: 'on', n: 0, x: IL.x, y: IL.y }); g.say('one page'); }, hold: () => done < 2,
        damage: (h, e, n) => n * (1 + 0.06 * IL.n),
        walk(e, dt) { if (done || e.boss || e.enter || !free(e) || e.id % 3) return false; const d = hyp(e.x - IL.x, e.y - IL.y); if (up(g).some(h => hyp(h.x - e.x, h.y - e.y) < e.r + 1.3)) return false; if (d < e.r + 0.95) { e.vx = e.vy = 0; g._look(e, IL.x); g._move(e, 'idle'); return true; } g._go(e, IL.x + sign(e.x - IL.x) * 0.7, IL.y + 0.3, e.d.speed, dt, 0.12, false); g._look(e, IL.x); g._move(e, 'walk'); return true; },
        step(dt) {
          R.goal = { kind: 'page20', n: IL.n, max: 5 }; if (!on || g.cut) return; if (done) { g._warnT = 5; if (done === 1 && g.t - doneAt > 3) { done = 2; finish(g); } return; }
          W.step(dt); if (!W.left() && !living(g).length) { late += dt; if (late > 1.5) { late = 0; const q = g.stage.groups[0]; for (const [id, n] of g._cut([['committen', 2]])) for (let k = 0; k < n; k++) g._enter(id, k % 2 ? 1 : -1, { hp: q.hp, attack: q.attack }, k); g.ev({ k: 'more', from: 'both' }); } }
          const b = living(g).some(e => !e.enter && !(e.stumble > 0) && hyp(e.x - IL.x, e.y - IL.y) < e.r + 1.25 && !up(g).some(h => hyp(h.x - e.x, h.y - e.y) < e.r + 1.35)); near = b ? near + dt : 0; g._look(IL, T.x > IL.x ? IL.x - 1 : IL.x + 1);
          if (near > 1.2) { if (IL.state !== 'stops') { put(IL, 'stops'); stops++; g.ev({ k: 'read20', how: 'stops', n: stops, x: IL.x, y: IL.y }); if (stops === 1) g.say('he has to stop'); else S.say('he stops again'); } return; } if (IL.state === 'stops') { if (b) return; put(IL, 'reads'); g.ev({ k: 'read20', how: 'on', n: IL.n, x: IL.x, y: IL.y }); }
          IL.k += dt / LINE; if (IL.k < 1) return; IL.k = 0; put(TO[IL.n], 'burns'); IL.n++; g.ev({ k: 'read20', how: 'line', n: IL.n, x: TO[IL.n - 1].x, y: 0.4 }); g._points(2); for (const h of up(g)) g._heal(h, h.hpMax * 0.08, h); g.say(['the first line', 'the second line', 'the third line', 'the fourth line', 'the last line'][IL.n - 1]);
          if (IL.n > 4) { done = 1; doneAt = g.t; put(IL, 'done'); over(g); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !stops ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 20-8 Five Signatures: Quenby walks from plate to plate, reads his own name and takes the plate down. The team keeps the enemies off him */
  '20-8': {
    teach: ['quenby20', 'aim20'],
    attach: g => forge(g, S => {
      const T = g.team, L = g.stage.len, HOME = L - 7, READ = 3.8, PL = [8.5, 24, 41, 58, 79].map((x, n) => add(g, { kind: 'plate20', n, x, y: 0.3, k: 0, state: 'hangs' })), QU = add(g, { kind: 'quenby20', x: 2.2, y: 1.9, face: 1, n: 0, hurt: 0, state: 'stands' }); let hits = 0, blocks = 0, AI = null, aimT = 4, home = 0; quiet(g, S, { x: 44, y: 5.8, what: 'cuff20', gift: { health: 0.12, points: 1 } });
      const cancel = how => { if (!AI) return; const e = g._enemy(AI.e); if (e && !e.dead) letgo(e); put(AI, how); AI = null; aimT = 4.6; };
      const R = { goal: null, wake(q, i) { aimT = 3.5; g.say(i ? 'they come for the plates' : 'keep them off him'); },
        clear() { cancel('stopped'); },
        hold() { const i = g.wave - 1, p = PL[i * 2 + 1]; if (p && p.state !== 'down') { S.say('let him read'); return true; } if (g.wave < g.waves) return false; if (!home) { home = 1; cancel('stopped'); open(g, HOME, 3.7); g.say('one plate is left'); } return home < 3; },
        step(dt) {
          R.goal = { kind: 'plate20', n: QU.n, max: 5 }; for (const z of g.things) if (z.kind === 'aim20' && z.state !== 'aims' && z.t > 0.5) z.gone = true; if (g.cut) return; const f = g.phase === 'fight', p = PL[QU.n], tx = p ? p.x : HOME, ty = p ? 1.5 : 2.6, dx = tx - QU.x, dy = ty - QU.y, d = hyp(dx, dy);
          if (QU.hurt > 0) { QU.hurt -= dt; if (QU.state !== 'hurt') put(QU, 'hurt'); }
          else if (d > 0.12) { if (f ? tx > g.ground.x1 - 1 : QU.x > T.x + 6) { if (QU.state !== 'stands') put(QU, 'stands'); } else { const v = (T.x - QU.x > 8 ? 5.4 : 3.5) * dt, k = min(1, v / d); QU.x += dx * k; QU.y += dy * k; if (abs(dx) > 0.1) QU.face = dx > 0 ? 1 : -1; if (QU.state !== 'walks') put(QU, 'walks'); } }
          else if (p) { if (QU.state !== 'reads') { put(QU, 'reads'); g.ev({ k: 'plate20', how: 'reads', n: QU.n, x: p.x, y: p.y }); } p.k = min(1, p.k + dt / READ); if (p.k >= 1) { put(p, 'down'); QU.n++; g.ev({ k: 'plate20', how: 'down', n: QU.n, x: p.x, y: p.y }); g._points(1); g.say(['the first plate', 'the second plate', 'the third plate', 'the fourth plate', 'the fifth plate'][QU.n - 1]); } }
          else { if (QU.state !== 'stands') put(QU, 'stands'); if (home === 1 && T.x > HOME - 5) { home = 3; finish(g); return; } }
          if (home === 1 && QU.n < 5) g.nextAt = { x: PL[4].x - 1, y: 3.4, exact: true }; else if (home === 1) g.nextAt = { x: HOME, y: 3.7, exact: true };
          /* somebody aims at him: the team stands between and turns to it */
          if (!f || g.phase !== 'fight') return;
          if (!AI) { aimT -= dt; if (aimT > 0 || abs(QU.x - g.place.x) > (g.place.w || 24) / 2) return; const e = living(g).filter(q => !q.enter && !q.boss && free(q) && hyp(q.x - QU.x, q.y - QU.y) < 13).sort((a, b) => hyp(b.x - QU.x, b.y - QU.y) - hyp(a.x - QU.x, a.y - QU.y))[0]; if (!e) { aimT = 0.6; return; } calm(g, e); hold(e); g._look(e, QU.x); g._move(e, 'windup'); e.mt = 0; AI = add(g, { kind: 'aim20', e: e.id, x: e.x, y: e.y, fx: QU.x, fy: QU.y, dur: 2.6, ok: 0, state: 'aims' }); g.ev({ k: 'quen20', how: 'aims', n: 0, x: e.x, y: e.y }); S.say('they aim at him'); return; }
          const e = g._enemy(AI.e); if (!e || e.dead || e.stumble > 0 || e.fx.stun > 0) { g.ev({ k: 'quen20', how: 'stopped', n: 0, x: AI.x, y: AI.y }); cancel('stopped'); return; } AI.x = e.x; AI.y = e.y; AI.fx = QU.x; AI.fy = QU.y; const w = Math.atan2(e.y - T.y, e.x - T.x); AI.ok = toLine(T.x, T.y, AI.x, AI.y, QU.x, QU.y) < 1.7 && abs(wrap(T.dir - w)) < 75 * D ? 1 : 0; if (AI.t < AI.dur) return;
          letgo(e); g._move(e, 'hit'); e.mt = 0; if (AI.ok) { blocks++; g._points(1); dizzy(g, e, 1.5); g.ev({ k: 'quen20', how: 'blocked', n: blocks, x: T.x, y: T.y }); S.say('the front stops it'); put(AI, 'stopped'); } else { hits++; QU.hurt = 1.3; if (p) p.k = 0; g.ev({ k: 'quen20', how: 'hit', n: hits, x: QU.x, y: QU.y }); if (hits === 1) g.say('Quenby is hit'); else S.say('he starts again'); put(AI, 'hits'); } AI = null; aimT = 4.8;
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !hits ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 20-9 The First Drum: she pulls the wire twice and waits for one pull. Whoever stands on the wire and turns to her in time is the answer */
  '20-9': {
    teach: ['wire20', 'dress20', 'five20'],
    attach: g => forge(g, S => {
      const T = g.team, C = g.stage.groups[0].x, QX = C + 5.6, QY = 3.1, WY = 4.5, DR = [-10.4, -5.2, 0, 5.2, 10.4].map((dx, n) => add(g, { kind: 'drum20', n, x: C + dx, y: 0.3, v: 1, pos: n * 0.37, state: 'runs' })), WI = add(g, { kind: 'wire20', flat: 1, x: C, y: WY, x0: C - 13.4, y0: WY, x1: QX - 0.9, y1: QY + 0.35, state: 'still' }), IR = add(g, { kind: 'irma20', x: C - 13.2, y: 1.5, face: 1, state: 'stands' }), SEQ = { 1: ['two', 'dress', 'two', 'dress'], 2: ['two', 'five', 'ears', 'dress', 'two', 'five'], 3: ['two', 'home', 'five', 'two', 'home', 'ears'] };
      let K = null, QU = null, PU = null, ph = 1, act = null, next = 3, turn = 0, rang = 0, open9 = 0, gain = 1, answers = 0, fast = 0, last = 0, lastAt = 0; quiet(g, S, { x: 5.6, y: 1.5, what: 'needle20', gift: { health: 0.15, points: 2 } });
      const star = (name, what, dur) => { act = { what, t: 0 }; g._warn(K, AT(K, name), true); if (K.star) K.star.dur = dur; if (K.wind) K.wind.dur = dur; rang = 0; }, begin = (what, dur, p) => { act = { what, t: 0, dur, any: 0 }; calm(g, K); hold(K); pose(g, K, p); }, onWire = () => toLine(T.x, T.y, WI.x0, WI.y0, WI.x1, WI.y1) < 1, wait = n => max(0.7, n - 0.2 * fast), opens = (sec, k, p) => { open9 = sec; gain = k; dizzy(g, K, sec); pose(g, K, p); };
      const DO9 = {
        two() { star('Two Pulls', 'two', 1.75); pose(g, K, 'pulls'); put(WI, 'jumps'); put(IR, 'points'); g.ev({ k: 'wire20', how: 'two', n: answers, x: T.x, y: WY }); g.say(answers ? 'two pulls again' : 'two pulls'); },
        dress() { begin('dress', 2.5, 'turns'); red(g, K, AT(K, 'The Long Dress'), { shape: 'ring', x: K.x, y: K.y, r: 8.4, r2: 2.9, dur: 2.5 }); g.ev({ k: 'queen20', how: 'dress', n: 0, x: K.x, y: K.y }); S.say('the dress opens'); },
        ears() { star('Earrings', 'ears', 1.5); pose(g, K, 'balls'); g.ev({ k: 'queen20', how: 'balls', n: 0, x: K.x, y: K.y }); S.say('two iron balls'); },
        five() { begin('five', 2.3, 'raises'); let n = 0; for (const d of DR) if (d.state !== 'quiet') { n++; red(g, K, AT(K, 'All Five'), { shape: 'line', x: d.x, y: 0.2, dir: PI / 2, len: 7.4, w: 3.1, dur: 2.3 }); } g.ev({ k: 'queen20', how: 'chains', n, x: C, y: 1 }); S.say('all chains go tight'); },
        home() { begin('home', 2.6, 'arms'); red(g, K, AT(K, 'Come Home'), { shape: 'arc', x: K.x, y: K.y, r: 9.4, dir: Math.atan2(T.y - K.y, T.x - K.x), ang: 80 * D, dur: 2.6, pull: true }); g.ev({ k: 'queen20', how: 'arms', n: 0, x: K.x, y: K.y }); S.say('walk to her side'); }
      };
      const end9 = () => { last = 1; lastAt = g.t; act = null; open9 = 0; put(IR, 'listens'); calmDown(g, K); pose(g, K, 'waits'); put(WI, 'still'); for (const d of DR) if (d.n < 4) put(d, 'quiet'); else put(d, 'fast'); QU = add(g, { kind: 'quenby20', x: C + 14.4, y: 1.5, face: -1, n: 5, hurt: 0, state: 'walks' }); g.ev({ k: 'last20', how: 'fifth', n: answers, x: DR[4].x, y: 1 }); g.say('the fifth drum'); };
      const pulled = () => { last = 4; lastAt = g.t; if (PU) PU.gone = true; put(WI, 'pulled'); pose(g, K, 'rests'); g.ev({ k: 'last20', how: 'pull', n: 1, x: T.x, y: WY }); g.say('one pull'); };
      const R = { goal: null, wake() { K = g.enemies.find(e => e.kind === 'winch_queen'); K.x = QX; K.y = QY; K.face = -1; g.say('is it tight'); }, walk: e => e === K && (!!act || !!last), hold: () => !!last && last < 5,
        tap(o) { if (last !== 3) return !!last; if (o.type === 'go') pulled(); return true; },
        kill(e) { if (e !== K) return false; e.hp = max(1, e.hp); if (!last) end9(); return true; },
        damage(h, e, n) { if (e !== K) return n; if (last) return 0; n *= open9 > 0 ? gain : 0.8; if (n >= K.hp - 1) { end9(); return 0; } return n; },
        turned(e) { if (e === K) rang = 1; },
        red(q, any) { if (q.e === K && act && any) act.any = 1; },
        step(dt) {
          R.goal = { kind: 'wire20', n: min(4, answers), max: 4 }; if (!K || K.enter) return; for (const d of DR) { const want = d.state === 'quiet' || d.state === 'stops' ? 0 : d.state === 'fast' ? 2.4 : 1 + 0.45 * fast; d.v += clamp(want - d.v, -1.1 * dt, 1.6 * dt); d.pos += d.v * dt; } if (WI.state === 'pulled' && WI.t > 0.9 && !last) put(WI, 'still');
          if (last) {
            g._warnT = 9; for (const h of g.heroes) { h.target = null; h.atkT = -1; } const t = g.t - lastAt;
            if (last === 1) { const d = DR[4].x + 0.9 - QU.x; if (abs(d) > 0.1 && QU.state === 'walks') { QU.x += sign(d) * min(abs(d), 3 * dt); lastAt = g.t; } else { if (QU.state !== 'pulls') { put(QU, 'pulls'); put(DR[4], 'stops'); g.ev({ k: 'last20', how: 'stops', n: 0, x: DR[4].x, y: 1 }); g.say('both hands on the winch'); } if (t > 3.2) { last = 2; lastAt = g.t; put(QU, 'stands'); put(DR[4], 'quiet'); g.say('five drums stand still'); } } }
            else if (last === 2) { if (t > 2.4) { last = 3; lastAt = g.t; put(WI, 'waits'); PU = add(g, { kind: 'pull20', x: C - 3.5, y: (WI.y0 + WI.y1) / 2, state: 'waits', tap: 1 }); g.ev({ k: 'last20', how: 'waits', n: 0, x: PU.x, y: PU.y }); g.say('pull the wire once'); } }
            else if (last === 3) { if (t > 6) pulled(); } else if (last === 4 && t > 3.6) { last = 5; g.say('it is tight'); finish(g); } return;
          }
          if (g.cut) return; const s = K.hp / K.hpMax; if (!act && !K.star && open9 <= 0) { if (ph === 1 && s <= 0.65) { if (K.phase < 2) g.ev({ k: 'phase', enemy: K.id, n: 2 }); ph = K.phase = 2; turn = 0; next = 1.6; g.say('answer me'); } else if (ph === 2 && s <= 0.3) { if (K.phase < 3) g.ev({ k: 'phase', enemy: K.id, n: 3 }); ph = K.phase = 3; turn = 0; next = 1.6; g.say('then I pull until you wake up'); } }
          if (open9 > 0) { open9 -= dt; if (open9 <= 0 || !(K.stumble > 0)) { open9 = 0; K.stumble = 0; pose(g, K, null); next = wait(1.5); } return; }
          if (act) {
            act.t += dt; g._warnT = max(g._warnT, 0.5); const w = act.what;
            if (act.dur) { if (act.t < act.dur + 0.06) return; const any = act.any; act = null; letgo(K); if (w === 'home') { g.ev({ k: 'queen20', how: 'empty', n: any, x: K.x, y: K.y }); if (!any) { S.say('she holds the empty air'); opens(5.5, 1.8, 'holds'); } else opens(2, 1.2, 'holds'); return; } if (w === 'dress' && !any) { S.say('close to her it is quiet'); opens(2.4, 1.35, 'hurt'); return; } pose(g, K, null); next = wait(1.6); return; }
            if (K.star || K.wind && K.wind.a) return; if (act.t < 0.1) return; const ok = rang; rang = 0; act = null; K.stumble = 0;
            if (w === 'ears') { if (ok) { S.say('the bow stops both balls'); opens(2.8, 1.4, 'hurt'); } else { pose(g, K, null); next = wait(1.6); } return; }
            /* did somebody answer */
            if (ok && onWire()) { answers++; const d = DR.find(z => z.n < 4 && z.state !== 'quiet'); if (d) put(d, 'quiet'); put(WI, 'pulled'); fast = max(0, fast - 1); g._points(2); g.ev({ k: 'wire20', how: 'answer', n: answers, x: T.x, y: T.y }); if (answers === 1) g.say('she stops to listen'); else if (answers === 4) g.say('four drums are quiet'); else S.say('one more answer'); opens(5, 1.7, 'listens'); return; }
            put(WI, 'still'); fast = min(3, fast + 1); g.ev({ k: 'wire20', how: 'none', n: fast, x: K.x, y: K.y }); if (fast === 1) g.say('nobody answers'); if (ok) { S.say('stand on the wire'); opens(1.7, 1.1, 'hurt'); } else { pose(g, K, null); next = wait(1.5); } return;
          }
          if (K.star || K.wind || K.stumble > 0) return; next -= dt; if (next > 0) return; const Q = SEQ[ph]; DO9[Q[turn++ % Q.length]]();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && answers > 3 ? 1 : 0] }; return R;
    })
  }
};
Object.assign(OLD, RULES);
if (node) module.exports = OLD; else root.HZRULES = OLD;
})(typeof window !== 'undefined' ? window : globalThis);
