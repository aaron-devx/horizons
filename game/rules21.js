/* Horizons: the small rules of the nine stages of chapter 21 "Slackwater" (the Slack Isles, the first chapter of world 5). No drawing, no DOM. Loaded after rules20.js, takes the helpers HZR4 to HZR18 and adds '21-1' to '21-9' to HZRULES. HZR21 = { slack } for later chapters.
 * slack(g, S => R) = the four kinds of enemies of the Slack Isles, with forge() of rules18.js below it, so that every older enemy may come too. S.W = { fell, jumps, rains, piles, pushes, rain }:
 *   tussle: three or more crouch, a star shines on one of them; turned in time the whole group falls over, else they all jump. The last one pretends to be grass and takes double damage.
 *   shoo: its star does little harm, but whoever does not turn is pushed away. driftjack: falls apart into a pile, and stands up once more if the pile is not beaten in time. mizzle: a small shower follows the team and makes everybody under it slow, enemies too.
 * Things (g.things) that are new: rain21 {x,y,r,left,dur,state: comes|rains}, disc21 {flat,x,y,pos}, gate21 {n,x,y,k,state: away|comes|opens}, gap21 {flat,n,x,y,w,k,state: open|shut}, stool21 {n,x,y,k,state: waits|done}, junia21 {x,y,face,n,k,hurt,state: walks|waits|shouts|hurt}, hay21 {side,x,y,n,state: lies|flat}, tall21 {n,place,c,r,x,y,k,state: stands|cut}, chalk21 {n,x,y,state: glints|taken}, nell21 {x,y,face,k,n,state: waits|draws|stops|wet|done},
 *   isle21 {flat,n,x,y,w,k,state: lies|shakes|shut}, crush21 {x,y}, bush21 {n,x,y,k,on,state: stands|cut}, shape21 {x,y,s,state: hides|flat|runs}, nonie21 {x,y,face,state: walks|holds}, post21 {n,x,y,dir,goal,on,state: wrong|right}, hole21 {x,y,state: dark|shines}, gust21 {n,x,y,dur,state: comes|blows}, press21 {side,x,y,k}, sun21 {flat,x,x0,x1}, empty21 {flat,x,y,on}, noon21 {x,y,state: comes|waits|waves}, hat21 {x,y}.
 * Events that are new: tog21 {how:'crouch'|'falls'|'jump'|'hides',n,x,y}, shoo21 {n,x,y}, pile21 {how:'falls'|'stands'|'stays',n,x,y}, rain21 {how:'comes'|'wet'|'ends',n,x,y}, gate21 {how:'comes'|'used'|'gone',n,x,y}, gap21 {how:'open'|'shut'|'falls',n,x,y}, junia21 {how:'shouts'|'done'|'hit',n,x,y}, acre21 {how:'comes'|'bump'|'soft'|'back'|'number',n,x,y}, tall21 {n,x,y}, chalk21 {n,x,y},
 *   isle21 {how:'shakes'|'shut',n,x,y}, bush21 {how:'cut'|'found',n,x,y}, rust21 {how:'runs'|'jumps'|'flat'|'small'|'girl',n,x,y}, post21 {how:'turns'|'right'|'all',n,x,y}, gust21 {n,x,y}, map21 {how:'line'|'stops'|'wet'|'done',n,x,y}, press21 {n,x,y}, drov21 {how:'counts'|'four'|'looks'|'isle'|'whistle'|'kneels'|'lifts',n,x,y}, last21 {how:'noon'|'waves'|'eleven',x,y}. */
(function (root) {
'use strict';
const node = typeof module !== 'undefined' && module.exports, OLD = node ? require('./rules20.js') : root.HZRULES, K4 = root.HZR4, K6 = root.HZR6, K11 = root.HZR11, K18 = root.HZR18, { finish, waves } = root.HZR7;
const { add, put, living, free, own, nobodyFell, open, knock, bruise, dazed, calm, hold, letgo, dizzy, red, quiet } = K4, { still } = K6, { carry, over } = K11, { forge } = K18, stop = g => { g._way.length = 0; g.team.approach = false; g.team.focus = null; };
const PI = Math.PI, D = PI / 180, hyp = (a, b) => Math.sqrt(a * a + b * b), min = Math.min, max = Math.max, abs = Math.abs, sign = Math.sign, clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };
const AT = (e, n) => e.d.attacks.find(a => a.name === n), up = g => g.heroes.filter(h => !h.down), pose = (g, e, name) => { e.pose = name || null; if (name) { g._move(e, name); e.mt = 0; } };
/* everybody stands up and lets the weapons sink: the last scene of a fight */
const calmDown = (g, K) => { calm(g, K); letgo(K); g.reds.length = 0; g.shots.length = 0; K.stumble = 0; K.awake = false; stop(g); for (const h of g.heroes) { if (h.down) g._rise(h, 0.5); h.target = null; h.atkT = -1; h.cast = null; } };
const sink = g => { g._warnT = 9; for (const h of g.heroes) { h.target = null; h.atkT = -1; } };
const TOG = { first: 4, every: 8, reach: 5.4, band: 7, fall: 2.6, jump: 0.45 }, PILE = { time: 3.4, hp: 0.26, back: 0.55, fast: 3.5 }, RAIN = { first: 5, every: 9, time: 4.6, r: 1.9, v: 3, hurt: 0.012 }, PUSH = { time: 0.36, v: 8 };

/* the four kinds of enemies of the Slack Isles */
function slack(g, make, force) {
  return forge(g, S => {
    const T = g.team, W = S.W = { fell: 0, jumps: 0, rains: 0, piles: 0, pushes: 0, rain: null }, R = make(S), q = Object.assign({}, R), of = k => g.enemies.filter(e => !e.dead && e.kind === k), far = e => hyp(e.x - T.x, e.y - T.y);
    let togT = TOG.first, lead = null, band = [], rang = 0, rainT = RAIN.first, push = 0, px = 0, py = 0, wet = 0;
    /* the star of the leader is over: the group falls over or jumps */
    const together = ok => {
      const L = band.filter(e => !e.dead); for (const e of L) { letgo(e); e.pose = null; if (ok) { W.fell++; if (e !== lead) dizzy(g, e, TOG.fall); continue; } if (e === lead) continue; const h = g._near(e); if (!h) continue; g._move(e, 'hit'); e.mt = 0; e.rest = max(e.rest, 0.9); const d = hyp(h.x - e.x, h.y - e.y) || 1; if (d > 5.5) continue; const k = clamp((d - e.r - h.r) / d, 0, 1); e.x += (h.x - e.x) * k; e.y += (h.y - e.y) * k; W.jumps++; g._hurtHero(h, e, TOG.jump, 'byJump'); }
      g.ev({ k: 'tog21', how: ok ? 'falls' : 'jump', n: L.length, x: T.x, y: T.y }); S.say(ok ? 'the whole group falls over' : 'they all jump'); lead = null; band = []; togT = TOG.every;
    };
    R.step = dt => {
      const F = g.phase === 'fight' && !g.cut, A = living(g);
      if (push > 0) { push -= dt; carry(g, S, px * PUSH.v * dt, py * PUSH.v * 0.6 * dt); }
      /* the tufts */
      const TU = of('tussle');
      if (lead) { if (lead.dead) { for (const e of band) if (!e.dead) { letgo(e); e.pose = null; } lead = null; band = []; togT = TOG.every * 0.6; } else if (!lead.star && !(lead.wind && lead.wind.a)) { const ok = rang; rang = 0; together(ok); } }
      else if (F && TU.length > 2) { togT -= dt; if (togT <= 0) { const Q = TU.filter(e => free(e) && !e.grass21), e = Q.sort((a, b) => far(a) - far(b))[0]; if (Q.length < 3 || far(e) > TOG.reach || g.enemies.some(z => z.star)) togT = 0.4; else { lead = e; rang = 0; band = Q.filter(z => hyp(z.x - e.x, z.y - e.y) < TOG.band).slice(0, 6); for (const z of band) if (z !== e) { hold(z); z.pose = 'crouch'; g._move(z, 'crouch'); z.mt = 0; z.vx = z.vy = 0; } g._warn(e, AT(e, 'All Together'), true); g.ev({ k: 'tog21', how: 'crouch', n: band.length, x: e.x, y: e.y }); S.say('the grass bends'); } } }
      if (F && TU.length === 1 && A.length === 1 && !TU[0].enter) { const e = TU[0]; if (!e.grass21 && free(e)) { e.grass21 = 1; hold(e); pose(g, e, 'hides'); g.ev({ k: 'tog21', how: 'hides', n: 1, x: e.x, y: e.y }); S.say('that is not normal grass'); } }
      for (const e of TU) if (e.grass21) { e.vx = e.vy = 0; if (A.length > 1) { e.grass21 = 0; letgo(e); e.pose = null; } }
      /* the driftwood */
      for (const e of of('driftjack')) if (e.form21 === 1) { e.vx = e.vy = 0; if (F) e.pile21 -= dt; if (e.pile21 > 0) continue; e.form21 = 2; e.hp = Math.round(e.hpMax * PILE.back); letgo(e); e.stumble = 0; e.pose = null; e.phase = 2; own(e, { speed: PILE.fast }); e.rest = 0.9; g._move(e, 'stands'); e.mt = 0; g.ev({ k: 'pile21', how: 'stands', n: W.piles, x: e.x, y: e.y }); S.say('it stands up again'); }
      /* the rain that comes along */
      const z = W.rain; if (z && !F && g.phase !== 'fight') { z.gone = true; W.rain = null; rainT = RAIN.first; }
      else if (z && !g.cut) {
        z.left -= dt; if (z.state === 'comes') { if (z.t > 0.8) put(z, 'rains'); } else { const dx = T.x - z.x, dy = T.y - z.y, d = hyp(dx, dy), v = RAIN.v * dt; if (d > 0.1) { z.x += dx / d * min(v, d); z.y += dy / d * min(v, d); } const L = up(g).filter(h => hyp(h.x - z.x, h.y - z.y) < z.r); for (const h of L) h.fx.slow = max(h.fx.slow, 0.3); if (L.length) { wet += dt; S.say('the rain comes along'); if (wet > 0.5) { wet = 0; for (const h of L) bruise(g, h, RAIN.hurt); g.ev({ k: 'rain21', how: 'wet', n: L.length, x: z.x, y: z.y }); } } for (const e of A) if (e.kind !== 'mizzle' && hyp(e.x - z.x, e.y - z.y) < z.r + e.r) e.fx.slow = max(e.fx.slow, 0.35); }
        if (z.left <= 0) { z.gone = true; W.rain = null; rainT = RAIN.every; g.ev({ k: 'rain21', how: 'ends', n: W.rains, x: z.x, y: z.y }); }
      } else if (F) { const M = of('mizzle').filter(free); if (M.length) rainT -= dt; if (M.length && rainT <= 0) { const e = M.sort((a, b) => far(a) - far(b))[0]; g._look(e, T.x); g._move(e, 'leans'); e.mt = 0; e.rest = max(e.rest, 1); W.rains++; const at = W.from ? W.from(e) : T; W.rain = add(g, { kind: 'rain21', n: W.rains, x: at.x, y: at.y, r: RAIN.r, left: RAIN.time + 0.8, dur: RAIN.time + 0.8, state: 'comes' }); g.ev({ k: 'rain21', how: 'comes', n: W.rains, x: at.x, y: at.y }); S.say('personal rain'); } }
      if (q.step && !g.result) q.step(dt);
    };
    R.hurt = (h, e, n, how) => { if (e && e.kind === 'shoo' && how === 'byStar' && push <= 0) { const d = far(e) || 1; push = PUSH.time; px = (T.x - e.x) / d; py = (T.y - e.y) / d; W.pushes++; g.ev({ k: 'shoo21', n: W.pushes, x: T.x, y: T.y }); S.say('pushed into one heap'); } return q.hurt ? q.hurt(h, e, n, how) : n; };
    R.damage = (h, e, n, src, crit) => { if (e.grass21) n *= 2; return q.damage && n > 0 ? q.damage(h, e, n, src, crit) : n; };
    R.turned = (e, a) => { if (e === lead) rang = 1; if (q.turned) q.turned(e, a); };
    R.kill = e => {
      if (q.kill && q.kill(e)) return true; if (e.kind !== 'driftjack' || e.form21) { if (e.form21 === 1) g.ev({ k: 'pile21', how: 'stays', n: W.piles, x: e.x, y: e.y }); return false; }
      e.form21 = 1; e.pile21 = PILE.time; e.hp = max(1, Math.round(e.hpMax * PILE.hp)); calm(g, e); hold(e); e.stumble = 0; e.fx.stun = 0; e.vx = e.vy = 0; pose(g, e, 'pile'); W.piles++; g.ev({ k: 'pile21', how: 'falls', n: W.piles, x: e.x, y: e.y }); S.say('it falls apart'); return true;
    };
    return R;
  }, force);
}
root.HZR21 = { slack };

const RULES = {
  /* =================================================================== 21-1 No Knots Here: the meadow turns. At the back it carries everybody to the left, at the front to the right. The gate to the next street comes past every 20 seconds */
  '21-1': {
    teach: ['gate21', 'disc21'],
    attach: g => slack(g, S => {
      const T = g.team, SEE = 11, TURN = 20, V = 0.62, DI = add(g, { kind: 'disc21', flat: 1, x: g.stage.len / 2, y: 3.75, pos: 0, state: 'turns' }), GA = add(g, { kind: 'gate21', x: -30, y: 0.6, z: 1.7, k: 0, state: 'away', tap: 1 }), spin = y => V * clamp((y - 3.75) / 2.4, -1, 1);
      let on = 0, clock = 0, used = 0, missed = 0, aim = 0, again = 0; quiet(g, S, { x: 32, y: 5.6, what: 'rope21', gift: { health: 0.12, points: 1 } }); const away = () => { put(GA, 'away'); GA.x = -30; aim = 0; };
      const R = { goal: null, wake(q, i) { g.say(i ? 'one more round meadow' : 'no post and no ring'); },
        tap(o) { if (o.type !== 'go') return false; aim = GA.state === 'comes' && abs(o.x - GA.x) < 2.2 && o.y < 3.4 ? 1 : 0; again = 0; return false; },
        hold() { const i = g.wave - 1; if (used > i) return false; if (!on) { on = 1; clock = 0; g.say(i ? 'the gate comes again' : 'wait for the gate'); } return true; },
        step(dt) {
          R.goal = { kind: 'gate21', n: used, max: 2 }; if (GA.state === 'opens') { if (GA.t > 1.3) away(); } if (g.cut || g.phase !== 'fight') return; const G = g.ground; DI.pos += dt; carry(g, S, spin(T.y) * dt, 0); for (const e of living(g)) if (!e.enter && e.d.speed > 0) e.x = clamp(e.x + spin(e.y) * dt, G.x0 + 0.5, G.x1 - 0.5);
          if (!on || GA.state === 'opens') return; clock += dt; const t = (clock - 2) % TURN;
          if (clock < 2 || t > SEE) { if (GA.state !== 'comes') return; away(); missed++; g.ev({ k: 'gate21', how: 'gone', n: missed, x: G.x0 + 1, y: 1 }); g.say('the gate is gone'); return; }
          if (GA.state !== 'comes') { put(GA, 'comes'); g.ev({ k: 'gate21', how: 'comes', n: used, x: G.x1 - 1, y: 1 }); S.say('the gate comes past'); } GA.k = t / SEE; GA.x = G.x1 + 0.8 - (G.x1 - G.x0 + 1.6) * GA.k;
          if (aim) { again -= dt; if (again <= 0) { again = 0.2; g._walk(clamp(GA.x - 0.8, G.x0 + 1.2, G.x1 - 1.2), 1.4, 'go'); } }
          if (hyp(T.x - GA.x, T.y - 1.4) < 1.45) { used++; on = 0; aim = 0; put(GA, 'opens'); g._points(1); g.ev({ k: 'gate21', how: 'used', n: used, x: GA.x, y: GA.y }); g.say(used > 1 ? 'the gate to Fish Street' : 'through the gate'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !missed ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 21-2 Fish Street, Until Noon: Junia shouts the street names at three corners. The gaps between the streets open and close */
  '21-2': {
    teach: ['junia21', 'gap21'],
    attach: g => slack(g, S => {
      const T = g.team, L = g.stage.len, SHUT = 3, WIDE = 3.4, CALL = 9, HOME = L - 8, GP = [[40.5, 3.4], [75.5, 3.4]].map(([x, w], n) => add(g, { kind: 'gap21', flat: 1, n, x, y: 3.75, w, k: 1, state: 'open' })), ST = [24, 58, HOME].map((x, n) => add(g, { kind: 'stool21', n, x, y: 0.9, k: 0, state: 'waits' })), JU = add(g, { kind: 'junia21', x: 3.6, y: 1.7, face: 1, n: 0, k: 0, hurt: 0, state: 'walks' });
      let hits = 0, clock = 0, home = 0, near = 0, wish = null; quiet(g, S, { x: 46, y: 5.8, what: 'cat21', gift: { health: 0.12, points: 1 } });
      const R = { goal: null, wake(q, i) { g.say(i ? 'everybody hears her' : 'she never waits'); },
        tap() { wish = null; return false; },
        hold() { const i = g.wave - 1; if (ST[i] && ST[i].state !== 'done') { S.say('let her finish'); return true; } if (g.wave < g.waves) return false; if (!home) { home = 1; open(g, HOME - 1.5, 3.7); g.say('one corner is left'); } return home < 2; },
        walk(e, dt) { if (e.boss || e.enter || !free(e) || e.id % 3 || JU.state !== 'shouts') return false; const d = hyp(e.x - JU.x, e.y - JU.y); if (up(g).some(h => hyp(h.x - e.x, h.y - e.y) < e.r + 1.3)) return false; if (d < e.r + 0.9) { e.vx = e.vy = 0; g._look(e, JU.x); g._move(e, 'idle'); return true; } g._go(e, JU.x + sign(e.x - JU.x || 1) * 0.7, JU.y + 0.5, e.d.speed, dt, 0.12, false); g._look(e, JU.x); g._move(e, 'walk'); return true; },
        step(dt) {
          R.goal = { kind: 'stool21', n: JU.n, max: 3 }; if (g.cut) return; const f = g.phase === 'fight', s = ST[JU.n]; clock += dt;
          /* the gaps: three seconds together, then apart again */
          for (const q of GP) {
            const shut = (clock + q.n * 2.3) % (SHUT + WIDE) < SHUT, a = q.x - q.w / 2, b = q.x + q.w / 2; q.k = clamp(q.k + (shut ? -3.2 : 3.2) * dt, 0, 1); if (q.state !== (shut ? 'shut' : 'open')) { put(q, shut ? 'shut' : 'open'); if (abs(T.x - q.x) < 13) g.ev({ k: 'gap21', how: q.state, n: q.n, x: q.x, y: 3.75 }); }
            if (f) continue; if (shut) { if (wish && abs(T.x - a) < 2.5) { g._walk(wish.x, wish.y, 'go'); wish = null; } continue; }
            if (T.x > a + 0.2 && T.x < b) { const to = T.x > q.x ? b + 0.9 : a - 1; carry(g, S, to - T.x, 0); stop(g); wish = null; for (const h of up(g)) bruise(g, h, 0.07); g.ev({ k: 'gap21', how: 'falls', n: q.n, x: q.x, y: T.y }); S.say('the streets part'); }
            else if (T.x > a - 1 && T.x <= a + 0.2) { if (g._way.length) { const w = g._way[g._way.length - 1]; if (w.x > a) { wish = { x: w.x, y: w.y }; stop(g); S.say('wait until the streets touch'); } } carry(g, S, a - 1 - T.x, 0); }
          }
          /* Junia */
          if (JU.hurt > 0) { JU.hurt -= dt; if (JU.state !== 'hurt') put(JU, 'hurt'); return; }
          if (s) {
            const dx = s.x - JU.x, dy = s.y + 0.5 - JU.y, d = hyp(dx, dy); if (d > 0.15) { if (JU.x > T.x + 8 && !f) { if (JU.state !== 'waits') put(JU, 'waits'); return; } const v = min(d, 3.4 * dt); JU.x += dx / d * v; JU.y += dy / d * v; JU.face = dx < -0.1 ? -1 : 1; if (JU.state !== 'walks') put(JU, 'walks'); return; }
            if (JU.state !== 'shouts') { put(JU, 'shouts'); JU.face = -1; g.ev({ k: 'junia21', how: 'shouts', n: JU.n, x: JU.x, y: JU.y }); g.say(['Fish Street is in the west', 'Lamp Street is upside down', 'Low Street is above you'][JU.n]); }
            s.k = min(1, s.k + dt / (JU.n > 1 ? 3.2 : CALL)); if (s.k >= 1) { put(s, 'done'); JU.n++; g._points(1); g.ev({ k: 'junia21', how: 'done', n: JU.n, x: JU.x, y: JU.y }); if (JU.n > 2 && home === 1) { home = 2; finish(g); } return; }
          } else if (JU.state !== 'waits') put(JU, 'waits');
          if (!f || JU.state !== 'shouts') { near = 0; return; } const b = living(g).find(e => !e.enter && !(e.stumble > 0) && hyp(e.x - JU.x, e.y - JU.y) < e.r + 1.2 && !up(g).some(h => hyp(h.x - e.x, h.y - e.y) < e.r + 1.35)); near = b ? near + dt : max(0, near - dt);
          if (near > 1.7) { near = 0; hits++; JU.hurt = 1.2; g._move(b, 'hit'); b.mt = 0; g.ev({ k: 'junia21', how: 'hit', n: hits, x: JU.x, y: JU.y }); if (hits === 1) g.say('Junia is hit'); else S.say('stay close to her'); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !hits ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 21-3 The Friendly Acre: it bumps the side where the team stands. Its door is open only after a bump, and twice as long when it lands in the hay */
  '21-3': {
    teach: ['acre21', 'hay21'],
    attach: g => slack(g, S => {
      const T = g.team, C = g.stage.groups[1].x, OUT = 15.5, EDGE = 11.4, IN = 8.4, HA = add(g, { kind: 'hay21', side: -1, x: C - 11.4, y: 3.75, state: 'lies' }), SEQ = { 1: ['hello', 'cough', 'hello', 'hug'], 2: ['big', 'hug', 'hello', 'big', 'cough'] };
      let K = null, ph = 1, act = null, next = 2.6, turn = 0, rang = 0, caught = 0, softs = 0, open3 = 0, hayT = 0, last = 0, lastAt = 0, JU = null; quiet(g, S, { x: 28, y: 1.6, what: 'plates21', gift: { health: 0.15, points: 1 } });
      const star = (name, what, dur) => { act = { what, t: 0 }; g._warn(K, AT(K, name), true); if (K.star) K.star.dur = dur; if (K.wind) K.wind.dur = dur; rang = 0; }, side = () => K.x > C ? 1 : -1;
      const bump = big => { const s = T.x > C ? 1 : -1, G = g.ground, w = big ? 8.6 : 6, dur = big ? 2.7 : 2.25, soft = HA.state === 'lies' && HA.side === s, q = red(g, K, AT(K, big ? 'A Very Big Hello' : 'Hello'), { shape: 'line', x: s > 0 ? G.x1 - w : G.x0, y: 3.75, dir: 0, len: w, w: 7.6, dur }); if (soft) q.f *= 0.55; act = { what: 'bump', t: 0, dur, s, from: side(), x0: K.x, soft, any: 0 }; K.awake = false; K.wind = null; K.star = null; pose(g, K, 'backs'); g.ev({ k: 'acre21', how: 'comes', n: s, x: C + s * 11, y: 3.7 }); S.say(big ? 'a very big hello' : 'it wants to say hello'); };
      const DO3 = { hello: () => bump(0), big: () => bump(1), cough() { star('Chimney Cough', 'cough', 1.35); pose(g, K, 'puffs'); S.say('it is nervous'); }, hug() { star('Hedge Hug', 'hug', 1.5); pose(g, K, 'hugs'); S.say('a very strong hug'); } };
      const end3 = () => { last = 1; lastAt = g.t; act = null; open3 = 0; calmDown(g, K); pose(g, K, 'backs'); JU = add(g, { kind: 'junia21', x: C - side() * 3, y: 1.5, face: side(), n: 9, k: 0, hurt: 0, state: 'shouts' }); g.say('one step away'); };
      const R = { goal: null, wake(q, i) { if (i !== 1) { g.say('that isle comes closer'); return; } K = g.enemies.find(e => e.kind === 'friendly_acre'); K.x = C + EDGE; K.y = 3.6; K.face = -1; g.say('it only wants to say hello'); },
        walk: e => e === K, hold: () => !!last && last < 3, tap: () => !!last,
        kill(e) { if (e !== K) return false; e.hp = max(1, e.hp); if (!last) end3(); return true; },
        damage(h, e, n) { if (e !== K) return n; if (last) return 0; n *= open3 > 0 ? 1.75 : 0.42; if (n >= K.hp - 1) { end3(); return 0; } return n; },
        turned(e) { if (e === K) rang = 1; },
        red(q, any) { if (q.e === K && act && act.what === 'bump' && any) { act.any = 1; caught++; } },
        step(dt) {
          R.goal = { kind: 'hay21', n: min(3, softs), max: 3 }; if (!K || K.enter) return; K.vx = K.vy = 0; K.y += (3.6 - K.y) * min(1, dt * 5);
          if (last) { sink(g); const t = g.t - lastAt, to = C + side() * (EDGE + 1.6); K.x += (to - K.x) * min(1, dt * 1.6); if (last === 1 && t > 3.2) { last = 2; lastAt = g.t; pose(g, K, 'happy'); g.ev({ k: 'acre21', how: 'number', n: 1, x: K.x, y: K.y }); g.say('Friendly Acre, number one'); } else if (last === 2 && t > 3.2) { last = 3; finish(g); } return; }
          if (g.cut) return; if (HA.state === 'flat') { hayT -= dt; if (hayT <= 0) { HA.side = -HA.side; HA.x = C + HA.side * 11.4; HA.n = 0; put(HA, 'lies'); S.say('new hay on the other side'); } }
          if (ph < 2 && K.hp <= K.hpMax * 0.5 && !act && !K.star && open3 <= 0) { if (K.phase < 2) g.ev({ k: 'phase', enemy: K.id, n: 2 }); ph = K.phase = 2; turn = 0; next = 1.4; g.say('it takes a longer run'); }
          if (open3 > 0) { open3 -= dt; if (open3 <= 0 || !(K.stumble > 0)) { open3 = 0; K.stumble = 0; pose(g, K, 'backs'); act = { what: 'home', t: 0, x0: K.x, x1: C + side() * EDGE }; g.ev({ k: 'acre21', how: 'back', n: 0, x: K.x, y: K.y }); } return; }
          if (act) {
            act.t += dt; g._warnT = max(g._warnT, 0.5); const w = act.what;
            if (w === 'home') { const k = min(1, act.t / 0.9), s = k * k * (3 - 2 * k); K.x = act.x0 + (act.x1 - act.x0) * s; if (k >= 1) { act = null; letgo(K); pose(g, K, null); next = ph > 1 ? 1.3 : 1.7; } return; }
            if (w === 'bump') {
              const A = 0.7, B = act.dur - 0.12; if (act.t < A) { K.x = act.x0 + (C + act.from * OUT - act.x0) * min(1, act.t / A); return; } if (act.t < B) { K.x = C + act.s * OUT; g._look(K, C); if (K.pose !== 'comes') pose(g, K, 'comes'); return; }
              const k = min(1, (act.t - B) / 0.22); K.x = C + act.s * (OUT + (IN - OUT) * k); if (k < 1 || act.t < act.dur + 0.05) return;
              const soft = act.soft; act = null; K.awake = true; letgo(K); open3 = soft ? 4.6 : 2.5; dizzy(g, K, open3); pose(g, K, 'open'); if (soft) { softs++; HA.n++; put(HA, HA.n > 1 ? 'flat' : 'lies'); if (HA.n > 1) hayT = 2.5; g._points(1); } g.ev({ k: 'acre21', how: soft ? 'soft' : 'bump', n: softs, x: K.x, y: K.y }); if (soft && softs === 1) g.say('soft like a bed'); else S.say(soft ? 'the hay is soft' : 'the red door is open'); return;
            }
            if (K.star || K.wind && K.wind.a) return; if (act.t < 0.1) return; const ok = rang; rang = 0; act = null; if (ok) { dizzy(g, K, 1.6); open3 = 1.6; pose(g, K, 'open'); S.say('the door flies open'); } else { K.stumble = 0; pose(g, K, null); next = 1.4; } return;
          }
          if (K.star || K.wind || K.stumble > 0) return; next -= dt; if (next > 0) return; const Q = SEQ[ph]; DO3[Q[turn++ % Q.length]]();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !caught ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 21-4 White Chalk: the grass is taller than the heroes. The team cuts a path, and the path stays */
  '21-4': {
    teach: ['tall21', 'chalk21'],
    attach: g => slack(g, S => {
      const T = g.team, HOME = g.stage.len - 6, TA = [], CH = [], NEED = [2, 3], SP = [[[3, 0], [8, 3]], [[1, 3], [6, 0], [10, 2]]], got = [0, 0], NE = add(g, { kind: 'nell21', x: HOME + 2.4, y: 1.7, face: -1, k: 0, n: 0, state: 'waits' });
      g.stage.groups.forEach((q, i) => { for (let c = 0; c < 11; c++) for (let r = 0; r < 4; r++) { const x = q.x - 9.6 + c * 2, y = 1.3 + r * 1.62 + (c % 2 ? 0.25 : -0.1), z = SP[i].findIndex(p => p[0] === c && p[1] === r); TA.push(add(g, { kind: 'tall21', n: TA.length, place: i, c, r, x, y, k: 0, state: 'stands' })); if (z >= 0) CH.push(add(g, { kind: 'chalk21', n: CH.length, place: i, x: x + 0.2, y: y + 0.1, z: 0.6, state: 'glints', tap: 1 })); } });
      let cuts = 0, home = 0, lx = T.x, ly = T.y, all = 0; quiet(g, S, { x: 34, y: 2.2, what: 'watch21', gift: { health: 0.12, points: 1 } }); const inside = (x, y, r) => TA.some(q => q.state === 'stands' && abs(q.x - x) < r && abs(q.y - y) < r);
      const R = { goal: null, wake(q, i) { g.say(i ? 'more white between the stalks' : 'you see only heads'); },
        hold() { const i = g.wave - 1; if (got[i] < NEED[i]) { S.say('look for the chalk'); return true; } if (g.wave < g.waves) return false; if (!home) { home = 1; open(g, HOME, 3.4); g.say('bring the chalk to Nell'); } return home < 2; },
        damage: (h, e, n) => e.in21 ? n * 0.62 : n,
        step(dt) {
          R.goal = { kind: 'chalk21', n: all, max: 5 }; if (g.cut) return; let slow = 0;
          for (const q of TA) { if (q.state !== 'stands' || abs(q.x - T.x) > 3) continue; const d = hyp(T.x - q.x, (T.y - q.y) * 1.15); if (d < 1.3) { slow = 1; q.k += dt / 0.3; if (q.k >= 1) { put(q, 'cut'); cuts++; g.ev({ k: 'tall21', n: cuts, x: q.x, y: q.y }); if (cuts === 1) g.say('the path stays'); } } else q.k = max(0, q.k - dt); }
          const dx = T.x - lx, dy = T.y - ly; if (slow && hyp(dx, dy) < 1) carry(g, S, -dx * 0.36, -dy * 0.36); lx = T.x; ly = T.y;
          for (const e of living(g)) { e.in21 = !e.enter && inside(e.x, e.y, 1.05); e.unseen = e.in21 && !e.wind && !(e.stumble > 0) && !(e.hurtT > 0) ? 1 : 0; }
          for (const c of CH) if (c.state === 'glints' && hyp(T.x - c.x, T.y - c.y) < 1.35) { put(c, 'taken'); c.tap = 0; got[c.place]++; all++; g._points(1); g.ev({ k: 'chalk21', n: all, x: c.x, y: c.y }); if (all === 1) g.say('white chalk'); else if (all === 5) g.say('all five stones'); else S.say('one more stone'); }
          if (home === 1 && T.x > HOME - 1.6) { home = 2; put(NE, 'draws'); g.ev({ k: 'map21', how: 'line', n: 1, x: NE.x, y: NE.y }); g.say('the map of today'); finish(g); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && cuts < TA.length / 2 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 21-5 The Flock Moves: nine isles, and every seven seconds the last one is squeezed shut */
  '21-5': {
    teach: ['isle21', 'wet21'],
    attach: g => slack(g, S => {
      const T = g.team, X0 = 3, IW = 10, HOME = g.stage.len - 4.5, FIRST = 9, EVERY = 7.2, IS = []; for (let n = 0; n < 9; n++) IS.push(add(g, { kind: 'isle21', flat: 1, n, x: X0 + IW * (n + 0.5), y: 3.75, w: IW, k: 0, state: 'lies' })); const CR = add(g, { kind: 'crush21', x: 0, y: 3.75, v: 0, state: 'pushes' });
      let clock = 0, shut = 0, home = 0, hits = 0; quiet(g, S, { x: 46.5, y: 1.6, what: 'sign21', gift: { health: 0.15, points: 1 } });
      const R = { goal: null, wake(q, i) { g.say(i ? 'more rain on the way' : 'the isles crash behind you'); },
        hold() { if (g.wave < g.waves) return false; if (!home) { home = 1; open(g, HOME, 3.7); g.say('run over the last isles'); } return home < 2; },
        step(dt) {
          R.goal = { kind: 'isle21', n: 9 - shut, max: 9 }; if (g.cut || home > 1) return; if (g.phase !== 'clear') clock += dt; const q = IS[shut], due = FIRST + EVERY * shut;
          if (q && q.state === 'lies' && clock > due - 3) { put(q, 'shakes'); g.ev({ k: 'isle21', how: 'shakes', n: shut, x: q.x, y: 3.75 }); if (T.x < q.x + IW / 2 + 1) S.say('this isle shakes'); }
          if (q && clock > due) {
            put(q, 'shut'); shut++; g.ev({ k: 'isle21', how: 'shut', n: shut, x: q.x, y: 3.75 }); if (T.x < q.x + IW / 2) { hits++; for (const h of up(g)) bruise(g, h, 0.12); S.say('the isles squeeze you'); }
            if (shut > 8) { home = 3; g.say('the last isle is shut'); g._end(false); return; }
          }
          const to = shut ? X0 + IW * shut : 0; CR.v = to > CR.x + 0.05 ? 1 : 0; CR.x += clamp(to - CR.x, 0, 15 * dt); const edge = CR.x; if (edge < 0.1) return;
          if (T.x < edge + 1.4) carry(g, S, min(10 * dt, edge + 1.4 - T.x), 0); for (const e of living(g)) if (!e.enter && e.x < edge + e.r + 0.2) { e.x += min(11 * dt, edge + e.r + 0.2 - e.x); if (!e.boss && CR.v && !(e.shut21 === shut)) { e.shut21 = shut; if (free(e)) dizzy(g, e, 1.2); knock(g, e, e.hpMax * 0.12); } }
          if (g.phase === 'fight' && edge > g.ground.x1 - 4) for (const e of living(g)) { calm(g, e); g._leave(e); }
          if (home === 1 && T.x > HOME - 1.6) { home = 2; g.say('grass that stands still'); finish(g); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && 9 - shut > 3 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 21-6 As Big as People Say: it is as big as the grass around it. Every cut bush makes it smaller */
  '21-6': {
    teach: ['bush21', 'rustle21'],
    attach: g => slack(g, S => {
      const T = g.team, C = g.stage.groups[1].x, BU = []; for (let c = 0; c < 6; c++) for (let r = 0; r < 2; r++) BU.push(add(g, { kind: 'bush21', n: BU.length, x: C - 9.6 + c * 3.85, y: r ? 5.8 : 1.9, z: 1.2, k: 0, on: 0, state: 'stands', tap: 1 })); const SH = add(g, { kind: 'shape21', x: C + 6, y: 1.9, s: 1, face: -1, state: 'hides' });
      const SEQ = { 1: ['runs', 'jumps', 'runs', 'roar'], 2: ['panic', 'panic', 'jumps', 'panic', 'roar'] }, stands = () => BU.filter(b => b.state === 'stands'), size = () => stands().length / 12; let K = null, ph = 1, act = null, next = 2.4, turn = 0, rang = 0, cuts = 0, open6 = 0, gain = 1, bed = null, last = 0, lastAt = 0, NO = null; quiet(g, S, { x: 28, y: 1.6, what: 'beware21', gift: { health: 0.15, points: 1 } });
      const star = (name, what, dur) => { act = { what, t: 0 }; g._warn(K, AT(K, name), true); if (K.star) K.star.dur = dur; if (K.wind) K.wind.dur = dur; rang = 0; }, opens = (sec, k, p) => { open6 = sec; gain = k; dizzy(g, K, sec); pose(g, K, p); };
      /* the next bush: one that is far from the team */
      const flee = () => { const Q = stands().filter(b => b !== bed && hyp(b.x - T.x, b.y - T.y) > 3).sort((a, b) => hyp(a.x - T.x, a.y - T.y) - hyp(b.x - T.x, b.y - T.y)); bed = Q[Math.min(Q.length - 1, 1 + Math.floor(g.rnd() * 3))] || Q[0] || null; const G = g.ground, x = bed ? bed.x : clamp(T.x + (T.x > C ? -7 : 7), G.x0 + 1.5, G.x1 - 1.5), y = bed ? clamp(bed.y, 2, 5.7) : 3.75; act = { what: 'moves', t: 0, x0: K.x, y0: K.y, x1: x, y1: y, dur: clamp(hyp(x - K.x, y - K.y) / 15, 0.25, 0.8) }; hold(K); pose(g, K, 'runs'); };
      const cut = b => { put(b, 'cut'); b.tap = 0; b.k = 1; cuts++; g._points(1); g.ev({ k: 'bush21', how: 'cut', n: cuts, x: b.x, y: b.y }); if (cuts === 1) g.say('it is smaller now'); else if (cuts === 6) g.say('half as big'); else if (cuts === 12) g.say('no grass is left'); else S.say('one bush less'); if (b !== bed || !K || last || act && act.what === 'moves') return; bed = null; act = null; letgo(K); calm(g, K); g.ev({ k: 'bush21', how: 'found', n: cuts, x: K.x, y: K.y }); S.say('found it'); opens(2.2, 1.6, 'hurt'); };
      const DO6 = {
        runs() { star('Something Runs', 'runs', 1.4); pose(g, K, 'windup'); S.say('something runs'); }, panic() { star('Panic', 'panic', 1.15); pose(g, K, 'windup'); S.say('it runs between your feet'); }, roar() { star('A Terrible Roar', 'roar', 1.55); pose(g, K, 'roars'); S.say('a terrible roar'); },
        jumps() { const G = g.ground, r = 1.7 + 1.5 * size(); act = { what: 'jumps', t: 0, dur: 1.95, x0: K.x, y0: K.y, x1: clamp(T.x, G.x0 + 1.5, G.x1 - 1.5), y1: clamp(T.y, 1.4, 6.2) }; calm(g, K); hold(K); pose(g, K, 'crouch'); red(g, K, AT(K, 'Something Jumps'), { shape: 'circle', x: act.x1, y: act.y1, r, dur: 1.95 }); g.ev({ k: 'rust21', how: 'jumps', n: cuts, x: act.x1, y: act.y1 }); S.say('something jumps'); }
      };
      const end6 = () => { last = 1; lastAt = g.t; act = null; open6 = 0; calmDown(g, K); K.unseen = 0; pose(g, K, 'ears'); NO = add(g, { kind: 'nonie21', x: max(g.ground.x0 + 0.5, K.x - 9), y: 4.4, face: 1, state: 'walks' }); g.ev({ k: 'rust21', how: 'girl', n: cuts, x: K.x, y: K.y }); g.say('two ears over the eyes'); };
      const R = { goal: null, wake(q, i) { if (i !== 1) { g.say('beware of the grass'); return; } K = g.enemies.find(e => e.kind === 'big_rustle'); bed = BU[8]; K.x = bed.x; K.y = 2; g.say('something very big'); },
        walk: e => e === K && (!!act || !!last), hold: () => !!last && last < 3,
        tap(o) { if (last) return true; if (o.type !== 'go') return false; const b = stands().find(q => hyp(o.x - q.x, o.y - q.y) < 1.5); if (b) { o.x = b.x; o.y = b.y < 3.8 ? b.y + 1.25 : b.y - 1.25; } return false; },
        kill(e) { if (e !== K) return false; e.hp = max(1, e.hp); if (!last) end6(); return true; },
        hurt: (h, e, n) => e === K ? n * (0.6 + 0.65 * size()) : n,
        damage(h, e, n) { if (e !== K) return n; if (last) return 0; n *= open6 > 0 ? gain : K.unseen ? 0.34 : 0.95; if (n >= K.hp - 1) { end6(); return 0; } return n; },
        turned(e) { if (e === K) rang = 1; },
        step(dt) {
          R.goal = { kind: 'bush21', n: cuts, max: 12 }; const s = size();
          if (!last && !g.cut && g.phase === 'fight') { const b = stands().find(q => hyp(T.x - q.x, T.y - q.y) < 1.95), ok = b && still(g, S); for (const q of BU) { q.on = 0; if (q !== b && q.state === 'stands') q.k = max(0, q.k - dt * 0.5); } if (ok) { b.on = 1; b.k += dt / 0.65; S.say('the team cuts the grass'); if (b.k >= 1) cut(b); } }
          if (!K || K.enter) return; K.k = s; SH.s = s; SH.x = K.x; SH.y = K.y + 0.05; SH.face = K.face; const flat = act && act.what === 'roar' || open6 > 0 || last; K.unseen = !flat && !!bed && bed.state === 'stands' && !(act && (act.what === 'moves' || act.what === 'jumps' && act.t > act.dur - 0.3)) ? 1 : 0; const st = K.unseen ? 'hides' : flat ? 'flat' : 'runs'; if (SH.state !== st) put(SH, st);
          if (last) { sink(g); const t = g.t - lastAt; if (last === 1) { const d = K.x - 0.9 - NO.x; if (abs(d) > 0.1) { NO.x += sign(d) * min(abs(d), 3.6 * dt); NO.y += (K.y + 0.2 - NO.y) * min(1, dt * 2); lastAt = g.t; } else { if (NO.state !== 'holds') { put(NO, 'holds'); K.unseen = 1; SH.gone = true; g.say('it is only little'); } if (t > 3.4) { last = 3; finish(g); } } } return; }
          if (g.cut) return; if (ph < 2 && (K.hp <= K.hpMax * 0.4 || !stands().length) && !act && !K.star && open6 <= 0) { if (K.phase < 2) g.ev({ k: 'phase', enemy: K.id, n: 2 }); ph = K.phase = 2; turn = 0; next = 1.2; g.ev({ k: 'rust21', how: 'small', n: cuts, x: K.x, y: K.y }); g.say('everyone is looking'); }
          if (open6 > 0) { open6 -= dt; if (open6 <= 0 || !(K.stumble > 0)) { open6 = 0; K.stumble = 0; flee(); } return; }
          if (act) {
            act.t += dt; g._warnT = max(g._warnT, 0.5); const w = act.what;
            if (w === 'moves') { const k = min(1, act.t / act.dur); K.x = act.x0 + (act.x1 - act.x0) * k; K.y = act.y0 + (act.y1 - act.y0) * k; K.vx = K.vy = 0; K.face = act.x1 > act.x0 ? 1 : -1; if (k < 1) return; act = null; letgo(K); pose(g, K, null); g._look(K, T.x); next = ph > 1 ? 1.1 : 1.6; return; }
            if (w === 'jumps') { const a = act.dur - 0.3; if (act.t > a) { const k = min(1, (act.t - a) / 0.3); K.x = act.x0 + (act.x1 - act.x0) * k; K.y = act.y0 + (act.y1 - act.y0) * k; K.z = Math.sin(k * PI) * 1.6; } if (act.t < act.dur + 0.05) return; K.z = 0; act = null; letgo(K); opens(1.5, 1.25, 'lands'); return; }
            if (K.star || K.wind && K.wind.a) return; if (act.t < 0.1) return; const ok = rang; rang = 0; act = null; K.stumble = 0;
            if (w === 'roar') { g.ev({ k: 'rust21', how: 'flat', n: cuts, x: K.x, y: K.y }); S.say('all the grass lies flat'); opens(ok ? 4.4 : 2.8, 1.6, 'small'); return; }
            g.ev({ k: 'rust21', how: 'runs', n: cuts, x: K.x, y: K.y }); if (ok) { opens(w === 'panic' ? 2.4 : 2.1, 1.5, 'hurt'); return; } flee(); return;
          }
          if (K.star || K.wind || K.stumble > 0) return; next -= dt; if (next > 0) return; const Q = SEQ[ph]; DO6[Q[turn++ % Q.length]]();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && cuts > 7 ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 21-7 Three Signposts: a sign turns with the bow of the team. All three must point to the gap in the flock. Every gust turns one of them again */
  '21-7': {
    teach: ['post21', 'gust21'],
    attach: g => slack(g, S => {
      const T = g.team, C = g.stage.groups[1].x, GO = [0, 3, 2], PO = [-7.4, 0, 7.4].map((dx, n) => add(g, { kind: 'post21', n, x: C + dx, y: n === 1 ? 5 : 2.8, z: 1.5, dir: [2, 1, 0][n], goal: GO[n], on: 0, state: 'wrong', tap: 1 })), HO = add(g, { kind: 'hole21', x: C, y: 0.25, state: 'dark' }), good = () => PO.filter(q => q.state === 'right').length, quarter = a => ((Math.round(a / (PI / 2)) % 4) + 4) % 4;
      let done = 0, early = 0, turns = 0, gustT = 7, GU = null; quiet(g, S, { x: 34, y: 2.2, what: 'stick21', gift: { health: 0.15, points: 1 } });
      const set = (q, d, how) => { q.dir = d; const was = q.state; put(q, d === q.goal ? 'right' : 'wrong'); if (how) { turns++; g.ev({ k: 'post21', how: q.state === 'right' ? 'right' : 'turns', n: good(), x: q.x, y: q.y }); if (q.state === 'right' && was !== 'right' && good() < 3) g.say(good() > 1 ? 'two signs point to the gap' : 'one sign points to the gap'); } if (good() < 3 || done) return; done = 1; early = living(g).length ? 1 : 0; put(HO, 'shines'); if (GU) GU.gone = true; g.ev({ k: 'post21', how: 'all', n: 3, x: HO.x, y: 1 }); g._points(2); for (const e of living(g)) if (!e.enter) { if (free(e)) dizzy(g, e, 2.2); knock(g, e, e.hpMax * 0.22); } g.say('all three point to the gap'); };
      const R = { goal: null, wake(q, i) { g.say(i ? 'one place is empty' : 'two hundred and eleven sticks'); },
        tap(o) { if (o.type !== 'go') return false; const q = PO.find(z => hyp(o.x - z.x, (o.y - z.y) * 0.9) < 1.4); if (q) { o.x = q.x + (T.x < q.x ? -1.1 : 1.1); o.y = clamp(q.y + 0.7, 1.2, 6.4); } return false; },
        hold() { if (g.wave < g.waves || done) return false; S.say('turn the signs to the gap'); return true; },
        step(dt) {
          R.goal = { kind: 'post21', n: good(), max: 3 }; if (g.cut || g.phase !== 'fight' || g.wave < 2) return; const near = PO.filter(q => hyp(T.x - q.x, T.y - q.y) < 2.5).sort((a, b) => hyp(T.x - a.x, T.y - a.y) - hyp(T.x - b.x, T.y - b.y))[0]; for (const q of PO) q.on = q === near ? 1 : 0;
          if (near && !done) { if (T.mode === 'hull' && !T.moving) { const d = quarter(T.dir); if (d !== near.dir) set(near, d, 1); S.say('the sign follows the bow'); } else if (near.state !== 'right') S.say('drag, and the sign turns'); }
          if (done) return; if (GU) { if (GU.state === 'blows') { if (GU.t > 0.7) { GU.gone = true; GU = null; } return; } if (GU.t < GU.dur) return; const q = PO[GU.n]; put(GU, 'blows'); g.ev({ k: 'gust21', n: GU.n, x: q.x, y: q.y }); if (q === near) { S.say('the team holds the sign'); return; } set(q, (q.dir + 1) % 4, 0); S.say('a gust turns a sign'); return; }
          gustT -= dt; if (gustT > 0) return; gustT = 9.5; const Q = PO.filter(q => q !== near), q = Q[Math.floor(g.rnd() * (Q.length - 0.001))]; if (q) GU = add(g, { kind: 'gust21', n: q.n, x: q.x, y: q.y, dur: 1.8, state: 'comes' });
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && early ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 21-8 Hold the Chalk Still: Nell draws for sixty seconds between two big isles that press in. Rain washes the chalk away */
  '21-8': {
    teach: ['nell21', 'press21'],
    attach: g => slack(g, S => {
      const T = g.team, Q0 = g.stage.groups[0], C = Q0.x, HW = (Q0.w || 27) / 2, TIME = 60, NE = add(g, { kind: 'nell21', x: C, y: 2.1, face: 1, k: 0, n: 0, state: 'waits' }), PR = [-1, 1].map(side => add(g, { kind: 'press21', side, x: C + side * HW, y: 3.75, k: 0, state: 'lies' })), W = waves(g, [[['tussle', 3]], [['driftjack', 1], ['mizzle', 1]], [['shoo', 1], ['tussle', 3]], [['driftjack', 1], ['mizzle', 2]], [['shoo', 1], ['driftjack', 1]]], { every: 14 });
      let on = 0, wets = 0, stops = 0, near = 0, wet = 0, press = 0, goal = 0, done = 0, doneAt = 0, late = 0; quiet(g, S, { x: 6.5, y: 1.6, what: 'pockets21', gift: { health: 0.15, points: 2 } });
      const R = { goal: null, wake() { on = 1; S.W.from = () => { const s = T.x < NE.x ? -1 : 1; return { x: clamp(NE.x + s * 7, g.ground.x0 + 1.5, g.ground.x1 - 1.5), y: 5.6 }; }; for (const e of g.enemies) if (!e.dead && abs(e.x - NE.x) < 5.5) e.x = e.gx = NE.x + (e.x < NE.x ? -1 : 1) * (5.5 + g.rnd() * 3); put(NE, 'draws'); g.say('sixty seconds of chalk'); }, hold: () => done < 2,
        walk(e, dt) { if (done || e.boss || e.enter || !free(e) || e.id % 3 || e.kind === 'mizzle') return false; const d = hyp(e.x - NE.x, e.y - NE.y); if (up(g).some(h => hyp(h.x - e.x, h.y - e.y) < e.r + 1.3)) return false; if (d < e.r + 0.95) { e.vx = e.vy = 0; g._look(e, NE.x); g._move(e, 'idle'); return true; } g._go(e, NE.x + sign(e.x - NE.x || 1) * 0.7, NE.y + 0.4, e.d.speed, dt, 0.12, false); g._look(e, NE.x); g._move(e, 'walk'); return true; },
        step(dt) {
          R.goal = { kind: 'nell21', n: Math.round(100 * NE.k), max: 100 }; if (!on || g.cut) return; const G = g.ground;
          /* the two big isles */
          press += clamp(goal - press, 0, 0.9 * dt); if (g.phase === 'fight') { G.x0 = C - HW + press; G.x1 = C + HW - press; } for (const p of PR) { p.x = C + p.side * (HW - press); p.k = goal - press > 0.05 ? 1 : 0; if (p.state !== (p.k ? 'comes' : 'lies')) put(p, p.k ? 'comes' : 'lies'); }
          if (T.x < G.x0 + 1.5) carry(g, S, min(3 * dt, G.x0 + 1.5 - T.x), 0); else if (T.x > G.x1 - 1.5) carry(g, S, -min(3 * dt, T.x - G.x1 + 1.5), 0); for (const e of living(g)) if (!e.enter) e.x = clamp(e.x, G.x0 + 0.5, G.x1 - 0.5); else e.gx = clamp(e.gx, G.x0 + 1.2, G.x1 - 1.2);
          if (done) { sink(g); if (done === 1 && g.t - doneAt > 3) { done = 2; finish(g); } return; }
          W.step(dt); if (!W.left() && !living(g).length) { late += dt; if (late > 1.6) { late = 0; const q = g.stage.groups[0]; for (const [id, n] of g._cut([['tussle', 3]])) for (let k = 0; k < n; k++) g._enter(id, k % 2 ? 1 : -1, { hp: q.hp, attack: q.attack }, k); g.ev({ k: 'more', from: 'both' }); } }
          const w = S.W.rain, rain = w && w.state === 'rains' && hyp(w.x - NE.x, w.y - NE.y) < w.r + 0.6 || living(g).some(e => e.kind === 'mizzle' && !e.enter && hyp(e.x - NE.x, e.y - NE.y) < 1.35);
          if (rain) { wet += dt; NE.k = max(NE.n / 5, NE.k - dt * 0.03); if (NE.state !== 'wet') put(NE, 'wet'); if (wet > 0.7 && !NE.told) { NE.told = 1; wets++; g.ev({ k: 'map21', how: 'wet', n: wets, x: NE.x, y: NE.y }); if (wets === 1) g.say('rain on the map'); else S.say('keep the rain away from her'); } return; } wet = 0; NE.told = 0;
          const b = living(g).some(e => !e.enter && !(e.stumble > 0) && hyp(e.x - NE.x, e.y - NE.y) < e.r + 1.25 && !up(g).some(h => hyp(h.x - e.x, h.y - e.y) < e.r + 1.35)); near = b ? near + dt : 0;
          if (near > 1.2) { if (NE.state !== 'stops') { put(NE, 'stops'); stops++; g.ev({ k: 'map21', how: 'stops', n: stops, x: NE.x, y: NE.y }); if (stops === 1) g.say('she cannot draw'); else S.say('she stops again'); } return; } if (NE.state !== 'draws') { if (b && NE.state === 'stops') return; put(NE, 'draws'); }
          NE.k = min(1, NE.k + dt / TIME); g._look(NE, NE.x + 1); const n = Math.floor(NE.k * 5 + 1e-6); if (n > NE.n) { NE.n = n; g.ev({ k: 'map21', how: 'line', n, x: NE.x, y: NE.y }); g._points(1); goal = min(4.2, 1.1 * n); if (n < 5) { g.ev({ k: 'press21', n, x: C, y: 3.75 }); g.say(['the first line of chalk', 'the isles press in', 'half past the map', 'one line is missing'][n - 1]); } }
          if (NE.k >= 1) { done = 1; doneAt = g.t; put(NE, 'done'); g.ev({ k: 'map21', how: 'done', n: 5, x: NE.x, y: NE.y }); g.say('good until two o clock'); over(g); }
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && !wets ? 1 : 0] }; return R;
    })
  },
  /* =================================================================== 21-9 The Evening Count: he looks where the front of the team points. Show him the gap in his flock, and he forgets his knees. The line of sunlight is his health: when it reaches the gap, it is noon */
  '21-9': {
    teach: ['empty21', 'count21', 'isle21b'],
    attach: g => slack(g, S => {
      const T = g.team, C = g.stage.groups[0].x, HX = C - 5.6, HY = 1.9, EM = add(g, { kind: 'empty21', flat: 1, x: C + 12.4, y: 3.75, on: 0, k: 0, state: 'dark' }), SU = add(g, { kind: 'sun21', flat: 1, x: C - 13.5, x0: C - 13.5, x1: C + 11.6, y: 3.75, state: 'creeps' }), SEQ = { 1: ['crook', 'count', 'swathe', 'crook'], 2: ['shove', 'crook', 'whistle', 'count', 'shove', 'swathe'], 3: ['see', 'shove', 'crook', 'see', 'swathe'] };
      let K = null, ph = 1, act = null, next = 3, turn = 0, rang = 0, open9 = 0, gain = 1, shown = 0, look = 0, cool = 2, last = 0, lastAt = 0, NO = null, home = HX; quiet(g, S, { x: 5.6, y: 1.5, what: 'counting21', gift: { health: 0.15, points: 2 } });
      const star = (name, what, dur) => { act = { what, t: 0 }; g._warn(K, AT(K, name), true); if (K.star) K.star.dur = dur; if (K.wind) K.wind.dur = dur; rang = 0; }, begin = (what, dur, p) => { act = { what, t: 0, dur, any: 0 }; calm(g, K); hold(K); pose(g, K, p); }, opens = (sec, k, p) => { act = null; open9 = sec; gain = k; dizzy(g, K, sec); pose(g, K, p); }, toGap = () => Math.atan2(EM.y - T.y, EM.x - T.x);
      const step4 = () => { K.count21 = act.i + 1; const G = g.ground, s = act.i % 2 ? 1 : -1; act.go = 0.42; act.x0 = K.x; act.y0 = K.y; act.x1 = clamp(T.x + s * 5, G.x0 + 1.6, G.x1 - 1.6); act.y1 = clamp(T.y - 0.7, 1.5, 4.6); if (abs(act.x1 - T.x) < 3) act.x1 = clamp(T.x - s * 5, G.x0 + 1.6, G.x1 - 1.6); hold(K); pose(g, K, 'walks'); };
      const DO9 = {
        crook() { star('The Crook', 'crook', 1.4); pose(g, K, 'windup'); S.say('the crook comes down'); },
        count() { act = { what: 'count', t: 0, i: 0, ok: 0 }; step4(); g.say('he counts the team'); },
        swathe() { begin('swathe', 2.3, 'mows'); red(g, K, AT(K, 'Swathe'), { shape: 'arc', x: K.x, y: K.y, r: 8.2, dir: Math.atan2(T.y - K.y, T.x - K.x), ang: 84 * D, dur: 2.3 }); S.say('he mows the grass'); },
        shove() { const G = g.ground, up9 = T.y < 3.75; begin('shove', 2.5, 'shoves'); act.y = up9 ? 2 : 5.5; red(g, K, AT(K, 'Isle Shove'), { shape: 'line', x: G.x0, y: act.y, dir: 0, len: G.x1 - G.x0, w: 3.5, dur: 2.5 }); act.is = add(g, { kind: 'isle21', flat: 0, n: 99, x: G.x1 + 4, y: act.y, w: 5, k: 0, state: 'lies' }); g.ev({ k: 'drov21', how: 'isle', n: up9 ? 0 : 1, x: K.x, y: act.y }); S.say('a whole isle comes'); },
        whistle() { begin('whistle', 1.3, 'whistles'); const q = g.stage.groups[0], n = living(g).filter(e => e.kind === 'shoo').length; if (n < 3) for (let k = 0; k < 2; k++) g._enter('shoo', k % 2 ? 1 : -1, { hp: q.hp * 0.8, attack: q.attack }, k); g.ev({ k: 'drov21', how: 'whistle', n: 2, x: K.x, y: K.y }); S.say('he whistles for his dogs'); },
        see() { star('Let Me See You', 'see', 1.6); pose(g, K, 'bends'); S.say('let me see you'); }
      };
      const end9 = () => { last = 1; lastAt = g.t; open9 = 0; if (act && act.is) act.is.gone = true; act = null; calmDown(g, K); pose(g, K, 'looks'); for (const e of living(g)) { calm(g, e); g._leave(e); } EM.on = 1; NO = add(g, { kind: 'noon21', x: C + 20, y: 1.5, state: 'comes' }); g.ev({ k: 'last21', how: 'noon', x: EM.x, y: 2 }); g.say('it is noon'); };
      const R = { goal: null, wake() { K = g.enemies.find(e => e.kind === 'drover'); K.x = HX; K.y = HY; K.face = 1; g.say('two hundred and ten'); }, walk: e => e === K, hold: () => !!last && last < 5, tap: () => !!last,
        kill(e) { if (e !== K) return false; e.hp = max(1, e.hp); if (!last) end9(); return true; },
        damage(h, e, n) { if (e !== K) return n; if (last) return 0; n *= open9 > 0 ? gain : 0.8; if (n >= K.hp - 1) { end9(); return 0; } return n; },
        turned(e) { if (e === K) rang = 1; },
        red(q, any) { if (q.e === K && act && any) act.any = 1; },
        step(dt) {
          R.goal = { kind: 'empty21', n: min(3, shown), max: 3 }; if (!K || K.enter) return; K.vx = K.vy = 0; const sh = last ? 1 : 1 - K.hp / K.hpMax; SU.x += (SU.x0 + (SU.x1 - SU.x0) * sh - SU.x) * min(1, dt * 1.5);
          if (last) {
            sink(g); const t = g.t - lastAt; if (last === 1) { const d = EM.x - 1.2 - NO.x; NO.x += sign(d) * min(abs(d), 3.2 * dt); if (abs(d) > 0.05) { lastAt = g.t; return; } last = 2; lastAt = g.t; put(NO, 'waits'); g.say('good day papa'); }
            else if (last === 2 && t > 3) { last = 3; lastAt = g.t; put(NO, 'waves'); pose(g, K, 'hat'); g.ev({ k: 'last21', how: 'waves', x: NO.x, y: 1.5 }); g.say('two hundred and eleven'); } else if (last === 3 && t > 3.4) { last = 4; lastAt = g.t; pose(g, K, 'rests'); g.ev({ k: 'last21', how: 'eleven', x: K.x, y: K.y }); g.say('the grass lies down'); } else if (last === 4 && t > 3) { last = 5; finish(g); } return;
          }
          if (g.cut) return; cool -= dt; const s = K.hp / K.hpMax;
          if (!act && !K.star && open9 <= 0) { if (ph === 1 && s <= 0.65) { if (K.phase < 2) g.ev({ k: 'phase', enemy: K.id, n: 2 }); ph = K.phase = 2; turn = 0; next = 1.6; g.say('closer then nobody gets lost'); } else if (ph === 2 && s <= 0.3) { if (K.phase < 3) g.ev({ k: 'phase', enemy: K.id, n: 3 }); ph = K.phase = 3; turn = 0; next = 1.6; home = C - 2.6; g.say('winnie it is getting dark'); } }
          /* he looks where the front points */
          const a = toGap(), k9 = Math.atan2(K.y - T.y, K.x - T.x), shows = T.mode === 'hull' && T.x < EM.x - 3 && abs(wrap(T.dir - a)) < 32 * D && abs(wrap(k9 - a)) > 50 * D; EM.on = shows && open9 <= 0 && cool <= 0 ? 1 : 0; const lit = cool <= 0 && open9 <= 0 ? 'shines' : 'dark'; if (EM.state !== lit) put(EM, lit);
          if (EM.on && !K.star && (!act || act.dur)) { look += dt; if (look > 0.65) { look = 0; cool = 11; shown++; if (act && act.is) act.is.gone = true; calm(g, K); letgo(K); g._look(K, EM.x); g.ev({ k: 'drov21', how: 'looks', n: shown, x: K.x, y: K.y }); g._points(1); if (shown === 1) g.say('he looks for the missing isle'); else if (shown === 3) g.say('he forgets to count'); else S.say('he looks again'); opens(5, 1.8, 'looks'); return; } } else look = max(0, look - dt);
          if (open9 > 0) { open9 -= dt; if (open9 <= 0 || !(K.stumble > 0)) { open9 = 0; K.stumble = 0; pose(g, K, null); next = 1.5; } return; }
          if (act) {
            act.t += dt; g._warnT = max(g._warnT, 0.5); const w = act.what;
            if (w === 'count') {
              if (act.go > 0) { act.go -= dt; const k = 1 - max(0, act.go) / 0.42, z = k * k * (3 - 2 * k); K.x = act.x0 + (act.x1 - act.x0) * z; K.y = act.y0 + (act.y1 - act.y0) * z; if (act.go > 0) return; letgo(K); g._warn(K, AT(K, 'One, Two, Three, Four'), true); if (K.star) K.star.dur = 1.05; if (K.wind) K.wind.dur = 1.05; pose(g, K, 'counts'); rang = 0; act.t = 0; return; }
              if (K.star || K.wind && K.wind.a) return; if (act.t < 0.1) return; if (rang) act.ok++; rang = 0; K.stumble = 0; act.i++; g.ev({ k: 'drov21', how: 'counts', n: act.i, x: K.x, y: K.y }); if (act.i < 4) { step4(); return; } const ok = act.ok; if (ok > 2) { g.ev({ k: 'drov21', how: 'four', n: ok, x: K.x, y: K.y }); g._points(2); S.say('all four are here'); opens(4.2, 1.5, 'pleased'); } else { act = null; pose(g, K, null); next = 1.4; } return;
            }
            if (act.dur) {
              if (w === 'shove' && act.is) { const G = g.ground, k = clamp((act.t - act.dur + 0.35) / 0.75, 0, 1); act.is.x = G.x1 + 4 + (G.x0 - 5 - G.x1 - 4) * k; } if (act.t < act.dur + (w === 'shove' ? 0.42 : 0.06)) return; if (act.is) act.is.gone = true; act = null; letgo(K); pose(g, K, null); next = ph > 1 ? 1.5 : 1.8; return;
            }
            if (K.star || K.wind && K.wind.a) return; if (act.t < 0.1) return; const ok = rang; rang = 0; act = null; K.stumble = 0;
            if (w === 'see') { if (ok) { g.ev({ k: 'drov21', how: 'kneels', n: 1, x: K.x, y: K.y }); g.say('his hat hangs low'); opens(5, 1.7, 'kneels'); } else { const h = up(g).sort((p, q) => hyp(p.x - K.x, p.y - K.y) - hyp(q.x - K.x, q.y - K.y))[0]; if (h) { dazed(g, h, 1.4); bruise(g, h, 0.08); g.ev({ k: 'drov21', how: 'lifts', n: h.i, x: h.x, y: h.y }); } S.say('he puts you down too hard'); pose(g, K, null); next = 1.6; } return; }
            if (ok) { S.say('it slides off the bow'); opens(1.8, 1.25, 'hurt'); } else { pose(g, K, null); next = ph > 1 ? 1.5 : 1.8; } return;
          }
          if (abs(K.x - home) > 0.1 || abs(K.y - HY) > 0.1) { const dx = home - K.x, dy = HY - K.y, d = hyp(dx, dy), v = min(d, 6 * dt); K.x += dx / d * v; K.y += dy / d * v; }
          if (K.star || K.wind || K.stumble > 0) return; g._look(K, T.x); next -= dt; if (next > 0) return; const Q = SEQ[ph]; DO9[Q[turn++ % Q.length]]();
        },
        end: won => [won ? 1 : 0, nobodyFell(g), won && shown > 2 ? 1 : 0] }; return R;
    })
  }
};
Object.assign(OLD, RULES);
if (node) module.exports = OLD; else root.HZRULES = OLD;
})(typeof window !== 'undefined' ? window : globalThis);
