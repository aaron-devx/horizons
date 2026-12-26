/* Horizons: Pip's duty list. Only the rules (the screen is screens/duty.js). Loaded after core.js; its functions land on HZCORE.
 *   C.dutyList(S, now)      { open, day, left (minutes until the next list), list:[{id,text,note,have,n,done,got,give,go}], done, gifts:[{at,give,got,can}], goals:[{id,name,text,have,n,step,steps,can,end,give}] }
 *   C.dutyTake(S, id, now)  pays one job of today      C.dutyGift(S, i, now)  the gift for 2, 4 or 5 jobs      C.goalTake(S, id)  the next step of a long goal
 *   C.dutyCount(S, stat, now)  what happened in one fight (result.stat of the engine: kills ults skills turned). Wins, calls, throws, upgrades, purchases count by themselves
 *   C.dutyHint(S, now)      how many things wait to be taken
 * Save: S.duty = { day, list:[ids], n:{key: today}, got:{id:1}, gifts:[0,0,0], all:{key: ever}, goal:{id: steps taken}, days }. now = milliseconds (only for tests) */
(function (root) {
'use strict';
const C = typeof module !== 'undefined' && module.exports ? require('./core.js') : root.HZCORE;
const OPEN = '1-7', NEWDAY = 4;                                                          // the list comes after stage 1-7. A new day begins at 4 in the morning
const won = (S, id) => !!(S.stages[id] && S.stages[id].clears > 0), part = (S, p) => C.isOpen(S, p);
/* the jobs of a day. key = what is counted, when = only if this is open, go = where the button leads */
const JOBS = {
  win: { n: 3, key: 'win', text: 'Win 3 fights', note: 'The watch walks three rounds.', go: 'map' },
  foes: { n: 30, key: 'foes', text: 'Beat 30 enemies', note: 'You hit them. I count them.', go: 'map' },
  skills: { n: 20, key: 'skills', text: 'Use 20 skills', note: 'Nim says they do not wear out.', go: 'map' },
  turned: { n: 5, key: 'turned', text: 'Answer 5 white stars', note: 'Front to the star. Always.', go: 'map' },
  ults: { n: 3, key: 'ults', text: 'Use 3 ultimates', note: 'I hold my hat every time.', go: 'map', when: S => won(S, '1-6') },
  three: { n: 1, key: 'three', text: 'Win with all three stars', note: 'Two stars are nice. Three look better.', go: 'map' },
  farm: { n: 2, key: 'farm', text: 'Gather 2 times', note: 'The harbour board is full again.', go: 'gather', when: S => part(S, 'farm') },
  gear: { n: 2, key: 'gear', text: 'Make gear 2 levels better', note: 'Jory listens for the hammer.', go: 'bag', when: S => part(S, 'bag') },
  call: { n: 1, key: 'call', text: 'Light the blue lantern', note: 'Somebody may see it.', go: 'lantern', when: S => part(S, 'lantern') },
  net: { n: 1, key: 'net', text: 'Throw the net', note: 'Not at the cat this time.', go: 'net', when: S => part(S, 'net') },
  buy: { n: 1, key: 'buy', text: 'Buy something in the shop', note: 'Mother Tibb likes company.', go: 'shop', when: S => part(S, 'shop') }
};
const GIFTS = [{ at: 2, give: { wicks: 1 } }, { at: 4, give: { floats: 2 } }, { at: 5, give: { wicks: 2, glass: 3 } }];
const fmt = n => String(n).replace(/\B(?=(\d{3})+$)/g, ','), all = (S, k) => S.duty.all[k] || 0, built = () => { const d = C.data; return d.order.slice(0, d.at[d.last] + 1); };
/* long goals. have = the number now, steps = [number, gift]. max = no step above this number is shown (only what the game can give) */
const GOALS = [
  { id: 'road', name: 'The long road', text: n => `Win ${n} different stages`, have: S => built().filter(i => won(S, i)).length, max: () => built().length, steps: [[8, { wicks: 2 }], [13, { wicks: 3 }], [18, { wicks: 5 }], [27, { wicks: 5 }], [36, { wicks: 5 }], [45, { wicks: 10 }]] },
  { id: 'stars', name: 'More stars', text: n => `Collect ${n} stars`, have: S => built().reduce((a, i) => a + (S.stages[i] ? S.stages[i].stars.reduce((x, y) => x + (y ? 1 : 0), 0) : 0), 0), max: () => built().length * 3, steps: [[15, { floats: 2 }], [30, { floats: 3 }], [54, { floats: 5 }], [81, { floats: 5 }], [108, { floats: 5 }], [135, { floats: 10 }]] },
  { id: 'crew', name: 'A full ship', text: n => `Have ${n} heroes`, have: S => Object.keys(S.heroes).length, steps: [[6, { wicks: 1 }], [12, { wicks: 2 }], [20, { wicks: 3 }], [35, { wicks: 4 }], [55, { wicks: 5 }], [80, { wicks: 5 }], [108, { wicks: 10 }]] },
  { id: 'big', name: 'The big ones', text: n => n === 1 ? 'Beat a chapter boss' : `Beat ${n} chapter bosses`, have: S => built().filter(i => /-9$/.test(i) && won(S, i)).length, max: () => built().filter(i => /-9$/.test(i)).length, steps: [[1, { glass: 10 }], [2, { glass: 15 }], [3, { glass: 20 }], [4, { glass: 30 }], [5, { glass: 40, wicks: 5 }]] },
  { id: 'clean', name: 'Clean work', text: n => `Get all three stars on ${n} stages`, have: S => built().filter(i => S.stages[i] && S.stages[i].stars.every(Boolean)).length, max: () => built().length, steps: [[3, { wicks: 1 }], [9, { wicks: 3 }], [18, { wicks: 5 }], [30, { wicks: 5 }], [45, { wicks: 10 }]] },
  { id: 'ends', name: 'Loose ends', text: n => `Beat ${fmt(n)} enemies`, have: S => all(S, 'foes'), steps: [[50, { coins: 200 }], [200, { coins: 400 }], [600, { coins: 800 }], [1500, { coins: 1500 }], [4000, { coins: 3000 }]] },
  { id: 'gold', name: 'Gold rope', text: n => `Use ${fmt(n)} ultimates`, have: S => all(S, 'ults'), steps: [[5, { wicks: 1 }], [25, { wicks: 2 }], [80, { wicks: 3 }], [200, { wicks: 5 }]] },
  { id: 'front', name: 'Front to the star', text: n => `Answer ${fmt(n)} white stars`, have: S => all(S, 'turned'), steps: [[10, { floats: 1 }], [50, { floats: 2 }], [150, { floats: 3 }], [400, { floats: 5 }]] },
  { id: 'grown', name: 'Grown strong', text: n => `Bring a hero to level ${n}`, have: S => Math.max(1, ...Object.keys(S.heroes).map(i => S.heroes[i].lv)), steps: [[4, { coins: 200 }], [7, { coins: 400 }], [10, { glass: 10 }], [15, { glass: 20 }], [20, { wicks: 5 }]] },
  { id: 'iron', name: 'Good iron', text: n => `Bring one piece of gear to level ${n}`, have: S => S.bag.reduce((a, b) => Math.max(a, b.lv), 0), steps: [[5, { mats: { tarred_hemp: 10 } }], [10, { mats: { bell_bronze: 3 } }], [15, { mats: { tarred_hemp: 25 } }], [20, { mats: { bell_bronze: 6 } }], [30, { scrap: 40 }]] },
  { id: 'hands', name: 'Harbour hands', text: n => `Win ${n} material stages`, have: S => all(S, 'farm'), steps: [[5, { scrap: 5 }], [20, { scrap: 10 }], [60, { scrap: 20 }], [150, { scrap: 40 }]] },
  { id: 'awake', name: 'Wide awake', text: n => n === 1 ? 'Awaken a hero' : `Awaken heroes ${n} times`, have: S => Object.keys(S.heroes).reduce((a, i) => a + (S.heroes[i].aw || 0), 0), steps: [[1, { glass: 10 }], [5, { glass: 20 }], [15, { glass: 40 }], [40, { glass: 80 }]] },
  { id: 'other', name: 'The other side', text: n => n === 1 ? 'A villain joins your crew' : `${n} villains join your crew`, have: S => Object.keys(C.data.villains).filter(i => S.heroes[i]).length, steps: [[1, { wicks: 1 }], [3, { wicks: 3 }], [6, { wicks: 5 }], [11, { wicks: 10 }]] },
  { id: 'free', name: 'Nothing left to do', text: n => n === 1 ? 'Finish all five jobs of a day' : `Finish all five jobs on ${n} days`, have: S => S.duty.days, steps: [[1, { floats: 2 }], [3, { wicks: 3 }], [7, { wicks: 5 }], [14, { floats: 10 }], [30, { wicks: 10 }]] }
];
const no = (why, x) => Object.assign({ ok: false, why }, x), yes = x => Object.assign({ ok: true }, x);
const local = now => { const d = new Date(now); return now - d.getTimezoneOffset() * 60000 - NEWDAY * 3600000; }, dayOf = now => Math.floor(local(now) / 86400000);
const isOpen = S => won(S, OPEN);
/* a new day: a new list. A clock that goes back changes nothing */
function today(S, now) {
  now = now === undefined ? Date.now() : now; const d = dayOf(now), q = S.duty; if (!isOpen(S) || q.list.length && d <= q.day) return q;
  let r = (d * 2654435761) >>> 0; const rnd = () => { r = (r + 0x6D2B79F5) >>> 0; let t = r; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const L = Object.keys(JOBS).filter(i => i !== 'win' && (!JOBS[i].when || JOBS[i].when(S))), out = ['win']; while (out.length < 5 && L.length) out.push(L.splice(Math.floor(rnd() * L.length), 1)[0]);
  q.day = d; q.list = out; q.n = {}; q.got = {}; q.gifts = [0, 0, 0]; return q;
}
const pay = S => ({ coins: Math.round((60 + 40 * C.chapterNow(S)) / 10) * 10 });
const doneToday = q => q.list.filter(i => JOBS[i] && (q.n[JOBS[i].key] || 0) >= JOBS[i].n).length;
function list(S, now) {
  now = now === undefined ? Date.now() : now; const q = today(S, now), k = doneToday(q);
  return { open: isOpen(S), after: OPEN, day: q.day, left: Math.ceil(((q.day + 1) * 86400000 - local(now)) / 60000), done: k,
    list: q.list.filter(i => JOBS[i]).map(i => { const j = JOBS[i], have = Math.min(j.n, q.n[j.key] || 0); return { id: i, text: j.text, note: j.note, have, n: j.n, done: have >= j.n, got: !!q.got[i], give: pay(S), go: j.go }; }),
    gifts: GIFTS.map((g, i) => ({ at: g.at, give: g.give, got: !!q.gifts[i], can: !q.gifts[i] && k >= g.at })), goals: goals(S) };
}
function goals(S) {
  const L = GOALS.map(g => { const m = g.max ? g.max() : Infinity, T = g.steps.filter(s => s[0] <= m), i = Math.min(S.duty.goal[g.id] || 0, T.length), end = i >= T.length, t = T[Math.min(i, T.length - 1)], have = g.have(S); return t && { id: g.id, name: g.name, text: g.text(t[0]), have: Math.min(have, t[0]), n: t[0], step: i, steps: T.length, can: !end && have >= t[0], end, give: t[1] }; }).filter(Boolean);
  return L.map((g, i) => [g, i]).sort((a, b) => (b[0].can - a[0].can) || (a[0].end - b[0].end) || (b[0].have / b[0].n - a[0].have / a[0].n) || a[1] - b[1]).map(x => x[0]);
}
function take(S, id, now) { const q = today(S, now), j = JOBS[id]; if (!isOpen(S) || !j || !q.list.includes(id)) return no('unknown'); if (q.got[id]) return no('taken'); if ((q.n[j.key] || 0) < j.n) return no('not_done'); q.got[id] = 1; return yes({ out: C.gift(S, pay(S)) }); }
function gift(S, i, now) { const q = today(S, now), g = GIFTS[i]; if (!isOpen(S) || !g) return no('unknown'); if (q.gifts[i]) return no('taken'); if (doneToday(q) < g.at) return no('not_done'); q.gifts[i] = 1; return yes({ out: C.gift(S, g.give) }); }
function goalTake(S, id) { const g = GOALS.find(x => x.id === id); if (!isOpen(S) || !g) return no('unknown'); const m = g.max ? g.max() : Infinity, T = g.steps.filter(s => s[0] <= m), i = S.duty.goal[id] || 0; if (i >= T.length) return no('taken'); if (g.have(S) < T[i][0]) return no('not_done'); S.duty.goal[id] = i + 1; return yes({ out: C.gift(S, T[i][1]) }); }
/* count one thing. The fifth finished job of a day is one full day */
function add(S, key, n, now) { if (!(n > 0) || !S.duty) return; const q = today(S, now), before = doneToday(q); q.all[key] = (q.all[key] || 0) + n; q.n[key] = (q.n[key] || 0) + n; if (q.list.length && before < q.list.length && doneToday(q) >= q.list.length) q.days++; }
function count(S, stat, now) { const t = stat || {}; add(S, 'foes', t.kills, now); add(S, 'ults', t.ults, now); add(S, 'skills', t.skills, now); add(S, 'turned', t.turned, now); }
function hint(S, now) { if (!isOpen(S)) return 0; const L = list(S, now); return L.list.filter(j => j.done && !j.got).length + L.gifts.filter(g => g.can).length + L.goals.filter(g => g.can).length; }
/* the rules of the game count by themselves */
const wrap = (name, f) => { const old = C[name]; if (typeof old === 'function') C[name] = function (S) { const r = old.apply(this, arguments); if (r && r.ok && S && S.duty) f(S, r, arguments); return r; }; };
const three = x => { const s = x && x.stars; return Array.isArray(s) ? s.length > 2 && s.every(Boolean) : !!s && Object.values(s).length > 2 && Object.values(s).every(Boolean); };
wrap('finish', (S, r, a) => { if (r.won) { add(S, 'win', 1); if (three(a[2])) add(S, 'three', 1); } });
wrap('farmFinish', (S, r, a) => { if (r.won) { add(S, 'win', 1); add(S, 'farm', 1); if (three(a[3])) add(S, 'three', 1); } });
wrap('farmAgain', S => add(S, 'farm', 1));
wrap('levelUp', (S, r) => add(S, 'gear', r.steps || 1)); wrap('breakthrough', S => add(S, 'gear', 1)); wrap('temper', S => add(S, 'gear', 1));
wrap('callLantern', (S, r) => add(S, 'call', r.list.length)); wrap('pullNet', (S, r) => add(S, 'net', r.list.length)); wrap('buy', S => add(S, 'buy', 1));
Object.assign(C, { dutyList: list, dutyTake: take, dutyGift: gift, goalTake, dutyCount: count, dutyHint: hint, dutyOpen: isOpen });
root.HZDUTY = { JOBS, GIFTS, GOALS, OPEN }; if (typeof module !== 'undefined' && module.exports) module.exports = C;
})(typeof window !== 'undefined' ? window : globalThis);
