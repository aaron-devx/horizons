/* Horizons: all rules outside the fight. No drawing, no DOM, no Date, no Math.random, no library.
 * Works in Node (module.exports) and in a page (window.HZCORE).
 *
 *   HZCORE.init({ HZ, HZGear, gear, rules, heroes, chapters, shop, farm, ready, lastStage })     // once. See data_node.js
 *   let S = HZCORE.newGame(seed);   const text = HZCORE.save(S);   S = HZCORE.load(text).S;
 *
 * Every function that changes S returns a plain object: { ok:true, ... } or { ok:false, why:'coins'|'material'|'max'|'locked'|... }.
 * API.md describes every function. */
(function (root) {
'use strict';

/* ===================================================================== START OF THE GAME: easy to change */
const START = {
  hero: 'brisa', lead: 'brisa', party: [null, 'brisa', null, null], partySkill: 'sail',
  coins: 0, wicks: 0, floats: 0, glass: 0, scrap: 0,
  joins: { '1-2': 'teo', '1-3': 'otta', '7-9': 'ilo', '13-9': 'anselm' },              // after the first win of this stage
  place: { otta: 0, brisa: 1, teo: 2 },                                                 // where a story hero stands when the place is free
  opens: { bag: '1-2', shop: '1-3', farm: '1-3', lantern: '1-4', net: '1-5', partySkill: '1-5', forge: '1-6' },      // after the first win of this stage
  partySkills: { sail: '1-5', bell: '1-8', knot: '1-8', course: '1-8' },                // 1-5 teaches Full Sail, 1-8 gives the other three
  lessonSkill: { '1-5': 'sail' },                                                       // this stage already uses the party skill, before the menu opens
  secondSkillAfter: '1-3', ultimateAfter: '1-5',                                        // everybody has them from then on, also below level 2 and 3 (stage 1-6 teaches the ultimate)
  only: { '1-1': ['brisa'], '1-2': ['brisa'], '1-3': ['brisa', 'teo'], '1-4': ['otta', 'brisa', 'teo'] },       // who fights the first time (the story). Again: any party
  lanternSr: 5,                                                                         // so many calls without SR are already counted: the 5th call is surely SR or better
  netSr: 0,
  gifts: {},                                                                            // more gifts for a first win, for example { '1-5': { floats: 3 } }. The wicks and floats of chapters.json always come
  villains: { leander: '1-9' }                                                          // other unlock stage than villains.json (GAME.md, section 6)
};
/* ===================================================================== NUMBERS that no gear or fight file holds */
const TUNE = {
  heroMax: 60, xpBase: 18, xpPerLevel: 20, stagesForLevel: 6.2, kindXp: { normal: 1, mini: 1.5, boss: 2 }, ship: 0.8, behind: 3,
  coinBase: 40, coinPerLevel: 12, firstCoins: 3, bossCoins: 2, common: 3, coreMini: 1, coreBoss: 3, chapterStarsFloats: 2,
  skillLevels: [1, 2, 4, 8, 12, 17, 23, 30], ultimateLevel: 3,
  odds: { SSR: 3, SR: 17, S: 80 }, srWithin: 10, riseFrom: 31, rise: 5, sureAt: 40, nameShare: 0.5, history: 100,
  glass: { S: 1, SR: 5, SSR: 20 }, glassBuy: { S: 10, SR: 40, SSR: 120 }, glassBoss: { first: 3, again: 1 },
  awaken: [3, 6, 9, 12, 15], strength: { S: [1, 0.04], SR: [1.05, 0.03], SSR: [1.10, 0.02] }, awakenSkill: 1.1,
  bag: 400, wavesAt: [16, 42, 68], bossAt: 30,
  /* one point of each value in the power number. The first three values of a role (gear_rules, roleOrder) count more */
  power: { attack: 6, health: 0.8, defence: 5, crit_chance: 8, crit_damage: 2.5, skill_power: 6, gauge_gain: 4, healing: 4, effect_damage: 4, stumble_damage: 1.5, floor_cut: 2, damage_cut: 8 },
  powerRole: [1.5, 1.3, 1.15], powerTrait: [40, 2], powerEffect: [15, 0.8]
};
const VERSION = 1, SLOTS = ['weapon', 'armour', 'acc1', 'acc2'], PLACES = ['bow', 'port', 'star', 'stern'], MONEY = ['coins', 'wicks', 'floats', 'glass', 'scrap'];
const MATS = [['tarred_hemp', 'bell_bronze'], ['paperbark', 'seal_wax'], ['sailcloth', 'storm_glass'], ['slag_iron', 'blue_frost'], ['driftwood', 'lodestone']], MATLIST = [].concat(...MATS);
const TIERS = ['S', 'SR', 'SSR'], SKILLNAME = { sail: 'Full Sail', bell: 'Evening Bell', knot: 'Tight Knot', course: 'New Course' };
const OPENTEXT = { bag: 'the bag', shop: 'the shop', farm: 'the material stages', lantern: 'the Lantern', net: 'the Net', partySkill: 'the party skill', forge: 'the forge' };
const min = Math.min, max = Math.max, floor = Math.floor, round = Math.round, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const no = (why, more) => Object.assign({ ok: false, why }, more), yes = more => Object.assign({ ok: true }, more), copy = o => JSON.parse(JSON.stringify(o));
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

/* ===================================================================== data */
let D = null;                                                                           // { heroes:{id}, gear:{id}, rules, stages:{id}, order:[id], ... }
function init(o) {
  const d = { HZ: o.HZ || null, rules: o.rules, heroes: {}, heroList: o.heroes, gear: {}, gearList: o.gear, stages: {}, order: [], chapters: o.chapters, ready: null, last: o.lastStage || '1-9' };
  for (const h of o.heroes) d.heroes[h.id] = h; for (const g of o.gear) d.gear[g.id] = g;
  d.book = o.HZGear.book(o.HZ, o.gear, o.rules);
  for (const c of o.chapters) for (const s of c.stages) {
    const id = c.number + '-' + s.n, num = w => { const m = new RegExp('(\\d+) ' + w).exec(s.reward || ''); return m ? +m[1] : 0; };
    d.stages[id] = { id, c: c.number, n: s.n, world: Math.ceil(c.number / 5), name: s.name, chapter: c.name, goal: (o.stages && o.stages[id] || {}).goal || s.goal, place: s.place, kind: s.n === 9 ? 'boss' : s.n % 3 === 0 ? 'mini' : 'normal', level: 2 * c.number - 1 + (s.n < 5 ? 0 : s.n < 9 ? 1 : 2), stars: (o.stages && o.stages[id] || {}).starTexts || s.stars, waves: s.waves || [], enemy: s.enemy, wicks: num('Wick'), floats: num('Float'), fight: o.stages && o.stages[id] || null };
    d.order.push(id);
  }
  for (const id in d.stages) if (d.stages[id].fight && d.stages[id].fight.level) d.stages[id].level = d.stages[id].fight.level;      // the map shows the level of the fight
  d.at = {}; d.order.forEach((id, i) => { d.at[id] = i; });
  const V = d.villains = {}; for (const h of o.heroes) if (h.villain) V[h.id] = START.villains[h.id] || h.unlock;
  d.shop = o.shop || { keeper: '', shelves: [], crates: {} }; d.farm = o.farm || []; d.goods = {}; d.fields = {};
  for (const s of d.shop.shelves || []) for (const i of s.items) d.goods[i.id] = i; for (const f of d.farm) d.fields[f.id] = f;
  d.defs = {}; D = d; setReady(o.ready); return api;
}
/* ids of the heroes with finished pictures. null = all */
function setReady(list) { D.ready = list ? new Set(list) : null; }
const isReady = id => !D.ready || D.ready.has(id);

/* ===================================================================== small helpers */
function rnd(S) { S.rng = (S.rng + 0x6D2B79F5) >>> 0; let t = S.rng; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const pick = (S, list) => list[floor(rnd(S) * list.length)];
const cleared = (S, id) => !!(S.stages[id] && S.stages[id].clears > 0);
const isOpen = (S, part) => !START.opens[part] || cleared(S, START.opens[part]);        // a part of the menu
const reached = (S, id) => D.at[id] !== undefined && (S.open === 'end' || D.at[id] <= D.at[S.open]);
const chapterNow = S => S.open === 'end' ? D.stages[D.order[D.order.length - 1]].c : D.stages[S.open].c;
const worldNow = S => Math.ceil(min(chapterNow(S), chapterOf(D.last) + 1) / 5), chapterOf = id => D.stages[id] ? D.stages[id].c : 1;
const chaptersDone = S => { let n = 0; for (const id in S.stages) if (/-9$/.test(id) && S.stages[id].clears) n++; return n; };
const item = (S, uid) => S.bag.find(b => b.uid === uid) || null;
const heroIds = S => Object.keys(S.heroes);
const inParty = S => S.party.filter(Boolean);
const wearers = S => { const m = {}; for (const h in S.heroes) for (const s of SLOTS) { const u = S.heroes[h].gear[s]; if (u) m[u] = h; } return m; };
const slotOf = d => d.slot === 'accessory' ? 'acc1' : d.slot, fits = (slot, d) => d.slot === (slot === 'acc1' || slot === 'acc2' ? 'accessory' : slot);
const purse = S => { const p = { mats: Object.assign({}, S.mats) }; for (const m of MONEY) p[m] = S[m]; return p; };
const nice = m => m.replace(/_/g, ' ');

/* price: { coins:200, scrap:2, tarred_hemp:3 }. Returns what is missing: 'coins', 'scrap', 'material' ... or '' */
function lacks(S, price) { for (const k in price) { const have = MONEY.includes(k) ? S[k] : S.mats[k] || 0; if (have < price[k]) return MONEY.includes(k) ? k : 'material'; } return ''; }
function pay(S, price) { for (const k in price) if (MONEY.includes(k)) S[k] -= price[k]; else S.mats[k] -= price[k]; }
/* give: the format of shop.json and farm.json. All that came is added to out */
const newOut = () => ({ coins: 0, wicks: 0, floats: 0, glass: 0, scrap: 0, mats: {}, items: [], looks: [], heroXp: [] });
function grant(S, give, out, hero) {
  if (Array.isArray(give)) { for (const g of give) grant(S, g, out, hero); return out; }
  for (const k in give) {
    const v = give[k];
    if (MONEY.includes(k)) { const n = max(0, round(v)); S[k] += n; out[k] += n; }
    else if (k === 'mat') addMat(S, v, give.n || 1, out);
    else if (k === 'mats') for (const m in v) addMat(S, m, v[m], out);
    else if (k === 'gear') for (let i = 0; i < (give.n || 1); i++) out.items.push(newItem(S, v, out));
    else if (k === 'xp') { const id = hero && S.heroes[hero] ? hero : lowest(S); const f = lvOf(S, id); const n = bookXp(S, id, v); out.heroXp.push({ id, gain: n, from: f, to: lvOf(S, id) }); }
    else if (k === 'look') { S.looks[v] = (S.looks[v] || 0) + 1; out.looks.push(v); }
    else if (k === 'pick') S.choose.push(0);                                              // one SSR item of any world that the player knows
    else if (k === 'crate') openCrate(S, v, out, hero);
  }
  return out;
}
/* words for a gift or a price: [{ what:'tarred_hemp', n:5, text:'5 tarred hemp' }] */
function giveText(give) {
  const L = [], add = (what, n, one, many) => L.push({ what, n, text: n + ' ' + (n === 1 ? one : many || one) }), names = { coins: ['coin', 'coins'], wicks: ['wick', 'wicks'], floats: ['float', 'floats'], glass: ['lamp glass'], scrap: ['scrap iron'] };
  for (const k in give) { const v = give[k]; if (k === 'mat') add(v, give.n || 1, nice(v)); else if (k === 'mats') for (const m in v) add(m, v[m], nice(m)); else if (k === 'n') continue; else if (names[k]) add(k, v, ...names[k]); else if (MATLIST.includes(k)) add(k, v, nice(k)); else if (k === 'xp') add('xp', v, 'experience'); else if (k === 'gear' && D.gear[v]) L.push({ what: v, n: 1, text: D.gear[v].name }); else if (k === 'crate') L.push({ what: v, n: 1, text: ((D.shop.crates || {})[v] || {}).name || 'A box' }); else if (k === 'pick') L.push({ what: 'pick', n: 1, text: 'One SSR item of your choice' }); }
  return L;
}
function addMat(S, m, n, out) { m = String(m).replace(/ /g, '_'); if (!MATLIST.includes(m)) return; S.mats[m] = (S.mats[m] || 0) + n; out.mats[m] = (out.mats[m] || 0) + n; }
/* a crate: { list:[{ w:3, give:{...}, again:{...} }], bag:true }. w = weight. bag: w lots of each kind lie in a bag, and each comes out once. Then the bag is full again. again = when the look is already there */
const crateList = c => (Array.isArray(c) ? c : c.list || []).map(e => ({ w: +(e.w !== undefined ? e.w : 1), give: e.give || {}, again: e.again || null, text: e.text || '' }));
/* the weights that count now */
function crateLeft(S, id) { const c = (D.shop.crates || {})[id], L = crateList(c || []); if (!c || !c.bag) return L.map(e => e.w); const q = S.crates[id]; return Array.isArray(q) && q.length === L.length && q.some(Boolean) ? q.map((n, i) => min(n, L[i].w)) : L.map(e => e.w); }
function openCrate(S, id, out, hero) {
  const c = (D.shop.crates || {})[id]; if (!c) return; const L = crateList(c);
  for (let i = 0; i < (c.rolls || 1); i++) { const W = crateLeft(S, id), sum = W.reduce((a, w) => a + w, 0); if (!(sum > 0)) return; let r = rnd(S) * sum, k = 0; while (k < L.length - 1 && (r -= W[k]) >= 0) k++; if (c.bag) { W[k]--; S.crates[id] = W; } const e = L[k]; grant(S, e.again && e.give.look && S.looks[e.give.look] ? e.again : e.give, out, hero); }
}
/* a new item in the bag. Returns { uid, id, scrap }: scrap > 0 = it became scrap at once (bag full, or that item is already fully tempered) */
function newItem(S, id, out) {
  const d = D.gear[id]; if (!d) return { uid: 0, id, scrap: 0 };
  const fresh = !S.bag.some(b => b.id === id), done = !fresh && S.bag.some(b => b.id === id && b.temper >= D.rules.temper.steps);
  if (done || S.bag.length >= TUNE.bag && d.tier !== 'SSR') { const n = D.rules.scrap.fromSpare[d.tier]; S.scrap += n; if (out) out.scrap += n; return { uid: 0, id, tier: d.tier, name: d.name, isNew: fresh, scrap: n }; }
  const b = { uid: S.nextUid++, id, lv: 1, temper: 0, lock: 0, isNew: 1 }; S.bag.push(b); return { uid: b.uid, id, tier: d.tier, name: d.name, isNew: fresh, scrap: 0 };
}

/* ===================================================================== new game, save, load */
function blank(seed) {
  const S = { v: VERSION, coins: START.coins, wicks: START.wicks, floats: START.floats, glass: START.glass, scrap: START.scrap, mats: {}, heroes: {}, bag: [], nextUid: 1, party: START.party.slice(), lead: START.lead, partySkill: START.partySkill, stages: {}, open: '1-1', seen: {}, clearsAll: 0,
    lantern: { n: 0, sr: START.lanternSr, ssr: 0, named: null, sure: '', wait: [], hist: [] }, net: { n: 0, sr: START.netSr, ssr: 0, named: null, sure: '', wait: [], hist: [] },
    shop: {}, crates: {}, farm: {}, quick: {}, got: {}, choose: [], looks: {}, duty: { day: 0, list: [], n: {}, got: {}, gifts: [0, 0, 0], all: {}, goal: {}, days: 0 }, pending: null, rng: (seed === undefined ? 1 : seed) >>> 0, set: { auto: 0, speed: 1, view: 'normal', sound: 1, music: 1, lang: 'en' } };
  for (const m of MATLIST) S.mats[m] = 0; return S;
}
function newGame(seed) { const S = blank(seed); addHero(S, START.hero); S.heroes[START.hero].isNew = 0; for (const b of S.bag) b.isNew = 0; return S; }
const save = S => JSON.stringify(S);
/* steps from an older version: STEPS[1] makes version 2 from version 1 */
const STEPS = { 0: S => { S.v = 1; } };
/* Returns { ok, S, fresh, fixed:[...] }. ok:false = the text was no saved game, S is a new game. fixed = what was repaired */
function load(text, seed) {
  let o = null; try { o = typeof text === 'string' ? JSON.parse(text) : copy(text); } catch (e) { o = null; }
  if (!o || typeof o !== 'object' || Array.isArray(o)) return { ok: false, why: 'broken', S: newGame(seed), fresh: true, fixed: ['all'] };
  const fixed = [], F = t => { if (fixed.length < 50) fixed.push(t); }, obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : null;
  let v = Number.isInteger(o.v) && o.v >= 0 ? o.v : 0; while (v < VERSION) { if (STEPS[v]) STEPS[v](o); v++; F('version'); }
  const B = blank(seed), S = {}; const int = (x, d, hi, name) => { if (typeof x === 'number' && isFinite(x) && x >= 0) { const r = min(floor(x), hi || 999999999); if (r !== x) F(name); return r; } F(name); return d; };
  S.v = VERSION; for (const m of MONEY) S[m] = int(o[m], 0, 0, m);
  S.mats = {}; const mo = obj(o.mats) || {}; for (const m of MATLIST) S.mats[m] = int(mo[m], 0, 0, m);
  S.rng = Number.isInteger(o.rng) ? o.rng >>> 0 : (F('rng'), B.rng);
  // stages first: they say what else must be there
  S.stages = {}; const so = obj(o.stages) || (F('stages'), {});
  for (const id in so) { const q = obj(so[id]); if (!D.stages[id] || !q) { F('stage ' + id); continue; } const st = Array.isArray(q.stars) ? q.stars : []; S.stages[id] = { stars: [0, 1, 2].map(i => st[i] ? 1 : 0), clears: int(q.clears, 1, 0, 'stage ' + id), best: int(q.best === undefined ? 0 : q.best, 0, 0, 'stage ' + id) }; }
  let k = 0; while (k < D.order.length && cleared(S, D.order[k])) k++;
  for (let i = D.order.length - 1; i > k; i--) if (cleared(S, D.order[i])) { delete S.stages[D.order[i]]; F('stage ' + D.order[i]); }           // a won stage behind a gap cannot be
  S.open = k < D.order.length ? D.order[k] : 'end'; if (S.open !== o.open) F('open');
  // bag
  S.bag = []; const used = {}; let top = 0;
  for (const b of Array.isArray(o.bag) ? o.bag : (F('bag'), [])) {
    if (!obj(b) || !has(D.gear, b.id) || !Number.isInteger(b.uid) || b.uid < 1 || used[b.uid]) { F('item'); continue; }
    used[b.uid] = b.id; top = max(top, b.uid); S.bag.push({ uid: b.uid, id: b.id, lv: clamp(int(b.lv, 1, D.rules.level.max, 'item level'), 1, 60), temper: int(b.temper === undefined ? 0 : b.temper, 0, D.rules.temper.steps, 'temper'), lock: b.lock ? 1 : 0, isNew: b.isNew ? 1 : 0 });
  }
  S.nextUid = max(int(o.nextUid, top + 1, 0, 'nextUid'), top + 1);
  // heroes
  S.heroes = {}; S.party = [null, null, null, null]; const ho = obj(o.heroes) || (F('heroes'), {}), worn = {};
  for (const id in ho) {
    const q = obj(ho[id]), d = has(D.heroes, id) && D.heroes[id]; if (!d || !q) { F('hero ' + id); continue; }
    const h = S.heroes[id] = { lv: clamp(int(q.lv, 1, TUNE.heroMax, 'level ' + id), 1, TUNE.heroMax), xp: int(q.xp, 0, 0, 'experience ' + id), aw: int(q.aw === undefined ? 0 : q.aw, 0, 5, 'awakening ' + id), slots: startSlots(d), gear: { weapon: 0, armour: 0, acc1: 0, acc2: 0 }, isNew: q.isNew ? 1 : 0 };
    if (h.xp >= need(h.lv)) { h.xp = h.lv >= TUNE.heroMax ? 0 : need(h.lv) - 1; F('experience ' + id); }
    const sl = q.slots; if (Array.isArray(sl) && sl.length === 2 && sl[0] !== sl[1] && sl.every(i => Number.isInteger(i) && d.skills[i])) h.slots = sl.slice(); else F('skills ' + id);
    const g = obj(q.gear) || {}; for (const s of SLOTS) { const u = g[s]; if (!u) continue; const t = used[u] && D.gear[used[u]]; if (!t || worn[u] || !fits(s, t) || s === 'weapon' && t.family !== d.family || s === 'acc2' && h.gear.acc1 && used[h.gear.acc1] === used[u]) { F('gear ' + id); continue; } worn[u] = 1; h.gear[s] = u; }
  }
  const must = [START.hero]; for (const st in START.joins) if (cleared(S, st)) must.push(START.joins[st]);
  S.lead = ''; const po = Array.isArray(o.party) ? o.party : (F('party'), []), inP = {};
  for (let i = 0; i < 4; i++) { const id = po[i]; if (id && S.heroes[id] && !inP[id]) { S.party[i] = id; inP[id] = 1; } else if (id) F('party'); }
  for (const id of must) if (!S.heroes[id]) { F('hero ' + id); addHero(S, id); }
  if (!inParty(S).length) { S.party[1] = START.hero; F('party'); }
  if (S.heroes[o.stand]) S.stand = o.stand;                                             // who walks for Teo in chapter 15
  S.lead = inParty(S).includes(o.lead) ? o.lead : (F('lead'), inParty(S)[0]); S.partySkill = has(START.partySkills, o.partySkill) ? o.partySkill : (F('partySkill'), START.partySkill);
  // the two boxes
  for (const n of ['lantern', 'net']) {
    const q = obj(o[n]) || (F(n), {}), okId = i => n === 'lantern' ? has(D.heroes, i) : has(D.gear, i);
    S[n] = { n: int(q.n === undefined ? 0 : q.n, 0, 0, n), sr: int(q.sr === undefined ? B[n].sr : q.sr, 0, TUNE.srWithin - 1, n), ssr: int(q.ssr === undefined ? 0 : q.ssr, 0, TUNE.sureAt - 1, n), named: q.named && okId(q.named) ? q.named : null, sure: TIERS.includes(q.sure) ? q.sure : '', wait: [], hist: (Array.isArray(q.hist) ? q.hist : []).filter(okId).slice(-TUNE.history) };
  }
  const asked = obj(o.lantern) && Array.isArray(o.lantern.wait) ? o.lantern.wait : [];
  for (const id in D.villains) if (cleared(S, D.villains[id]) && !S.heroes[id]) { S.lantern.wait.push(id); if (!asked.includes(id)) F('villain'); }
  const map = (x, f) => { const r = {}, q = obj(x) || {}; for (const i in q) { const w = f(q[i]); if (w !== null) r[i] = w; } return r; };
  S.seen = map(o.seen, x => x ? 1 : null); S.got = map(o.got, x => x ? 1 : null); S.looks = map(o.looks, x => Number.isInteger(x) && x > 0 ? x : null); S.crates = map(o.crates, x => Array.isArray(x) && x.every(n => Number.isInteger(n) && n >= 0) ? x : null); S.clearsAll = int(o.clearsAll === undefined ? 0 : o.clearsAll, 0, 0, 'clearsAll');
  S.shop = map(o.shop, x => obj(x) && Number.isInteger(x.k) && Number.isInteger(x.n) && x.n >= 0 ? { k: x.k, n: x.n } : null);
  S.quick = map(o.quick, x => obj(x) && x.n > 0 ? { k: floor(x.k) || 0, n: floor(x.n) } : null);
  S.farm = map(o.farm, x => obj(x) ? map(x, y => obj(y) && y.clears > 0 ? { stars: [0, 1, 2].map(i => y.stars && y.stars[i] ? 1 : 0), clears: floor(y.clears), best: y.best > 0 ? floor(y.best) : 0 } : null) : null);
  { const q = obj(o.duty) || {}, num = x => typeof x === 'number' && isFinite(x) && x > 0 ? floor(x) : null; S.duty = { day: num(q.day) || 0, list: (Array.isArray(q.list) ? q.list : []).filter(x => typeof x === 'string').slice(0, 9), n: map(q.n, num), got: map(q.got, x => x ? 1 : null), gifts: [0, 1, 2].map(i => q.gifts && q.gifts[i] ? 1 : 0), all: map(q.all, num), goal: map(q.goal, num), days: num(q.days) || 0 }; }          // the duty list (duties.js)
  S.choose = (Array.isArray(o.choose) ? o.choose : []).filter(w => Number.isInteger(w) && w >= 0 && w <= 5);
  S.pending = obj(o.pending) && Array.isArray(o.pending.list) ? o.pending : null; S.set = Object.assign({}, B.set); const eo = obj(o.set) || {};
  for (const i in eo) { const x = eo[i], t = B.set[i]; if (t === undefined ? typeof x === 'string' || typeof x === 'number' && isFinite(x) && x >= 0 || typeof x === 'boolean' : typeof t === 'string' ? typeof x === 'string' : typeof x === 'boolean' || typeof x === 'number' && x >= 0 && x <= 100) S.set[i] = x; else F('setting ' + i); }
  lift(S); const out = {}; for (const i in B) out[i] = S[i]; if (S.stand) out.stand = S.stand;                             // always the same order of the fields
  return { ok: true, S: out, fresh: false, fixed };
}

/* ===================================================================== heroes */
const stageXp = L => TUNE.xpBase + TUNE.xpPerLevel * L, need = L => round(TUNE.stagesForLevel * stageXp(L) / 10) * 10;
const startSlots = d => d.default.map(n => max(0, d.skills.findIndex(s => s.name === n)));
/* the order in which the skills of a hero open: his two first ones, then the others as in the list */
const skillOrder = d => { const a = startSlots(d); return a.concat(d.skills.map((s, i) => i).filter(i => !a.includes(i))); };
const skillLevel = (d, i) => TUNE.skillLevels[skillOrder(d).indexOf(i)] || 1;
const skillOpen = (S, d, i, lv) => { const L = skillLevel(d, i); return lv >= L || L === 2 && cleared(S, START.secondSkillAfter); };
const ultOpen = (S, d, lv) => !!d.ultimate && (lv >= TUNE.ultimateLevel || cleared(S, START.ultimateAfter));
const lvOf = (S, id) => { const h = S.heroes[id]; return { lv: h.lv, xp: h.xp, need: h.lv >= TUNE.heroMax ? 0 : need(h.lv) }; };
const topLevel = S => heroIds(S).reduce((a, i) => max(a, S.heroes[i].lv), 1);
const lowest = S => inParty(S).reduce((a, i) => { const x = S.heroes[i], y = S.heroes[a]; return x.lv < y.lv || x.lv === y.lv && x.xp < y.xp ? i : a; });
function rawXp(S, id, n) { const h = S.heroes[id]; n = max(0, round(n)); if (h.lv >= TUNE.heroMax) return 0; h.xp += n; while (h.lv < TUNE.heroMax && h.xp >= need(h.lv)) { h.xp -= need(h.lv); h.lv++; } if (h.lv >= TUNE.heroMax) h.xp = 0; return n; }
/* a book: it never lifts a hero above the best hero of the player */
function bookXp(S, id, n) { const h = S.heroes[id], top = topLevel(S); let room = -h.xp - 1; for (let l = h.lv; l <= top && l < TUNE.heroMax; l++) room += need(l); return rawXp(S, id, clamp(n, 0, max(0, room))); }
function lift(S) { const low = topLevel(S) - TUNE.behind; const up = []; for (const id in S.heroes) if (S.heroes[id].lv < low) { S.heroes[id].lv = low; S.heroes[id].xp = 0; up.push(id); } return up; }
/* how much of the experience a hero of level lv gets on a stage of level L */
function xpShare(lv, L) { const d = L - lv; return d > 0 ? 1 + min(2, 0.5 * max(0, d - 1)) : max(0.1, 1 - 0.2 * max(0, -d - 2)); }
/* ids = who fought. All others on the ship get 80%. Returns { heroes:[{id, gain, from, to, up, opens}], ship:[...], lifted } */
function addXp(S, ids, amount, stageLevel) {
  if (!(amount >= 0)) return no('amount'); const out = { ok: true, heroes: [], ship: [], lifted: [] }, before = {};
  for (const id in S.heroes) before[id] = lvOf(S, id);
  for (const id in S.heroes) { const fought = ids.includes(id); before[id].gain = rawXp(S, id, amount * xpShare(S.heroes[id].lv, stageLevel === undefined ? S.heroes[id].lv : stageLevel) * (fought ? 1 : TUNE.ship)); }
  out.lifted = lift(S);
  for (const id in S.heroes) { const f = before[id], t = lvOf(S, id), d = D.heroes[id]; (ids.includes(id) ? out.heroes : out.ship).push({ id, gain: f.gain, from: { lv: f.lv, xp: f.xp, need: f.need }, to: t, up: t.lv - f.lv, opens: t.lv > f.lv ? opened(S, d, f.lv, t.lv) : [] }); }
  return out;
}
const opened = (S, d, a, b) => d.skills.filter((s, i) => !skillOpen(S, d, i, a) && skillOpen(S, d, i, b)).map(s => s.name).concat(!ultOpen(S, d, a) && ultOpen(S, d, b) ? [d.ultimate.name] : []);

/* a hero comes on board: lowest level of the party, never with empty hands */
function addHero(S, id) {
  if (S.heroes[id]) return no('owned'); const d = D.heroes[id]; if (!d) return no('unknown'); const p = inParty(S).filter(i => S.heroes[i]), lv = max(p.length ? p.reduce((a, i) => min(a, S.heroes[i].lv), 99) : 1, topLevel(S) - TUNE.behind);
  S.heroes[id] = { lv, xp: 0, aw: 0, slots: startSlots(d), gear: { weapon: 0, armour: 0, acc1: 0, acc2: 0 }, isNew: 1 };
  const A = D.rules.arrival, w = wearers(S), free = f => S.bag.some(b => !w[b.uid] && !b.lock && f(D.gear[b.id])), items = [];
  if (!free(g => g.slot === 'weapon' && g.family === d.family)) items.push(newItem(S, A.weapons[d.family]));
  if (!free(g => g.slot === 'armour')) items.push(newItem(S, A.armour));
  for (const i of items) { const b = item(S, i.uid); if (b) b.isNew = 0; } wearBest(S, id);
  return yes({ id, lv, items: items.map(i => i.uid) });
}

/* the hero as the engine wants him: { id, name, role, tier, hp, attack, defence, skills, ult, ... }. rel = level of the fight */
function heroDef(S, id, rel) {
  const d = D.heroes[id], h = S.heroes[id] || { lv: 1, aw: 0, slots: startSlots(d) }, H = D.HZ, on = h.slots.filter(i => skillOpen(S, d, i, h.lv)); if (!on.length) on.push(startSlots(d)[0]);
  const names = on.map(i => d.skills[i].name), key = id + '|' + names.join('|'); let base = D.defs[key];
  if (!base) {
    const own = H.HEROES[id], made = H.makeHero(Object.assign({}, d, { trait: d.trait || { name: '' } }), names);
    base = own ? Object.assign({}, own, { skills: made.skills.map(k => own.skills.find(x => x.name === k.name) || k) }) : made; D.defs[key] = base;       // the five story heroes have finer values in the engine
  }
  const r = Object.assign({}, base), better = k => { const n = Object.assign({}, k); for (const f of ['factor', 'heal', 'shield']) if (n[f]) n[f] *= TUNE.awakenSkill; return n; };
  if (h.aw >= 2) r.skills = r.skills.map((k, i) => i === 0 || d.tier === 'S' && h.aw >= 3 ? better(k) : k); if (h.aw >= 3 && r.ult) r.ult = better(r.ult); if (!ultOpen(S, d, h.lv)) r.ult = null;
  // the engine knows one level for all heroes. The own level and the awakening are in his three values
  const F = H.B.formulas, c = (q, L) => q[0] + q[1] * (L - 1), L = rel || h.lv, st = TUNE.strength[d.tier], m = 1 + h.aw * st[1] / st[0];
  r.hp *= m * c(F.heroHp, h.lv) / c(F.heroHp, L); r.attack *= m * c(F.heroAttack, h.lv) / c(F.heroAttack, L); r.defence *= m * c(F.heroDefence, h.lv) / c(F.heroDefence, L); return r;
}
const piece = b => b ? { id: b.id, level: b.lv, temper: b.temper } : null;
function gearSet(S, id, swap) { const g = Object.assign({}, S.heroes[id] ? S.heroes[id].gear : {}, swap), p = s => piece(g[s] && item(S, g[s])); return { weapon: p('weapon'), armour: p('armour'), accessory: [p('acc1'), p('acc2')].filter(Boolean) }; }
function weights(role) { const w = Object.assign({}, TUNE.power), o = D.rules.loadouts.roleOrder[role] || []; o.forEach((s, i) => { w[s] *= TUNE.powerRole[i] || 1; }); if (role !== 'Healer') w.healing *= 0.4; return w; }
/* all values of a hero. swap = other gear, for a comparison: { acc1: uid } */
function values(S, id, swap) {
  const h = S.heroes[id] || { lv: 1 }, d = D.heroes[id], set = gearSet(S, id, swap), q = D.book.hero(heroDef(S, id), h.lv, set), s = q.sum.stats, W = weights(d.role);
  let p = q.attack * W.attack + q.health * W.health + q.defence * W.defence; for (const k in W) if (k !== 'attack' && k !== 'health' && k !== 'defence') p += (s[k] || 0) * W[k];
  for (const b of [set.weapon, set.armour].concat(set.accessory)) if (b) p += extra(b.id, b.level);
  const r = { attack: floor(q.attack + 1e-6), health: q.health, defence: floor(q.defence + 1e-6), crit: floor(q.crit * 1000 + 1e-5) / 10, critDamage: round((q.critMult - 1) * 1000) / 10, more: {}, power: round(p) };
  for (const k in s) if (s[k] && !['attack', 'health', 'defence', 'crit_chance', 'crit_damage'].includes(k)) r.more[k] = floor(s[k] * 10 + 1e-5) / 10; return r;
}
const extra = (id, lv) => { const d = D.gear[id]; return d.trait ? TUNE.powerTrait[0] + TUNE.powerTrait[1] * lv : d.effect ? TUNE.powerEffect[0] + TUNE.powerEffect[1] * lv : 0; };
/* what one item is worth for a role: the same count as the power number */
function worth(b, W) { const d = D.gear[b.id]; return D.book.number(b.id, 'main', b.lv, b.temper) * W[d.main.stat] + D.book.number(b.id, 'second', b.lv, b.temper) * W[d.second.stat] + extra(b.id, b.lv); }

const awText = (d, n) => ['Stronger, and one line of the story opens', 'The first skill is 10% better', d.tier === 'S' ? 'The second skill is 10% better too' : 'The ultimate is 10% better', 'Stronger, and a second summon line', 'Stronger. All five lamps burn'][n - 1] + (n === 2 || n === 3 ? '. Also stronger.' : '.');
const locked = (S, id) => has(D.villains, id) && !cleared(S, D.villains[id]) && !S.heroes[id];
function heroInfo(S, id) {
  const d = has(D.heroes, id) && D.heroes[id]; if (!d) return no('unknown'); if (locked(S, id)) return yes({ own: false, locked: true, tier: d.tier, force: d.force, hint: d.hint });
  const h = S.heroes[id], lv = h ? h.lv : 1, slots = h ? h.slots : startSlots(d), v = values(S, id), aw = h ? h.aw : 0, cost = aw < 5 ? TUNE.awaken[aw] : 0;
  const r = yes({ id, name: d.name, title: d.title || '', tier: d.tier, force: d.force, role: d.role, family: d.family, about: d.about, keepsake: d.keepsake, summon: d.summon, story: d.story, villain: !!d.villain, own: !!h, ready: isReady(id), isNew: !!(h && h.isNew), lv, xp: h ? h.xp : 0, need: lv >= TUNE.heroMax ? 0 : need(lv), max: lv >= TUNE.heroMax, aw, place: S.party.indexOf(id), lead: S.lead === id,
    awaken: aw < 5 ? { step: aw + 1, glass: cost, can: !!h && S.glass >= cost, text: awText(d, aw + 1) } : null, stats: { attack: v.attack, health: v.health, defence: v.defence, crit: v.crit, critDamage: v.critDamage, more: v.more }, power: v.power, gear: {},
    trait: d.trait, ult: d.ultimate ? { name: d.ultimate.name, text: d.ultimate.text, icon: d.ultimate.icon, open: ultOpen(S, d, lv), at: TUNE.ultimateLevel } : null,
    skills: d.skills.map((s, i) => ({ i, name: s.name, kind: s.kind, points: s.points, wait: s.wait, text: s.text, icon: s.icon, at: skillLevel(d, i), open: skillOpen(S, d, i, lv), slot: slots.indexOf(i) })) });
  if (h) for (const s of SLOTS) { const b = item(S, h.gear[s]); r.gear[s] = b ? { uid: b.uid, id: b.id, name: D.gear[b.id].name, tier: D.gear[b.id].tier, lv: b.lv, temper: b.temper } : null; }
  else r.glassPrice = has(D.villains, id) || !d.story ? TUNE.glassBuy[d.tier] : 0;
  return r;
}
/* all heroes for the crew book, short. Own heroes first, strongest first */
function heroList(S) {
  const L = D.heroList.filter(d => !locked(S, d.id)).map(d => { const h = S.heroes[d.id]; return { id: d.id, name: d.name, tier: d.tier, force: d.force, role: d.role, own: !!h, ready: isReady(d.id), lv: h ? h.lv : 0, aw: h ? h.aw : 0, isNew: !!(h && h.isNew), place: S.party.indexOf(d.id), power: h ? values(S, d.id).power : 0 }; });
  return L.sort((a, b) => b.own - a.own || (b.place >= 0) - (a.place >= 0) || b.power - a.power || TIERS.indexOf(b.tier) - TIERS.indexOf(a.tier));
}
/* villains that are still locked: no name */
const villainList = S => Object.keys(D.villains).filter(id => locked(S, id)).map((id, n) => { const d = D.heroes[id]; return { n, tier: d.tier, force: d.force, role: d.role, hint: d.hint, near: reached(S, D.villains[id]) }; });
function setSkills(S, id, pair) {
  const h = S.heroes[id], d = D.heroes[id]; if (!h) return no('owned'); if (!Array.isArray(pair) || pair.length !== 2 || pair[0] === pair[1]) return no('two');
  const ix = pair.map(p => typeof p === 'string' ? d.skills.findIndex(s => s.name === p) : p); if (ix.some(i => !d.skills[i])) return no('unknown');
  if (ix.some(i => !skillOpen(S, d, i, h.lv) && !startSlots(d).includes(i))) return no('level', { at: max(...ix.map(i => skillLevel(d, i))) }); h.slots = ix; return yes({ slots: ix.slice() });
}
function awaken(S, id) {
  const h = S.heroes[id], d = D.heroes[id]; if (!h) return no('owned'); if (h.aw >= 5) return no('max'); const glass = TUNE.awaken[h.aw]; if (S.glass < glass) return no('glass', { need: glass - S.glass });
  const before = values(S, id); S.glass -= glass; h.aw++; return yes({ id, aw: h.aw, glass, text: awText(d, h.aw), before, after: values(S, id) });
}
/* a missing hero for lamp glass */
function buyWithGlass(S, id) {
  const d = D.heroes[id]; if (!d) return no('unknown'); if (S.heroes[id]) return no('owned'); if (!isOpen(S, 'lantern') || !lanternPool(S).all.includes(id)) return no('locked'); const n = TUNE.glassBuy[d.tier]; if (S.glass < n) return no('glass', { need: n - S.glass });
  S.glass -= n; return yes({ glass: n, hero: addHero(S, id) });
}

/* ===================================================================== party. Place 0 bow, 1 port, 2 star, 3 stern */
function setPlace(S, place, id) {
  if (!(place >= 0 && place < 4)) return no('place'); id = id || null; if (id && !S.heroes[id]) return no('owned'); const old = S.party[place], from = id ? S.party.indexOf(id) : -1; if (old === id) return yes({ party: S.party.slice(), lead: S.lead });
  if (!id && inParty(S).length < 2) return no('empty'); if (from >= 0) S.party[from] = old; S.party[place] = id; if (!inParty(S).includes(S.lead)) S.lead = inParty(S)[0]; return yes({ party: S.party.slice(), lead: S.lead });
}
function setParty(S, list, lead) { const l = [0, 1, 2, 3].map(i => list[i] || null), ids = l.filter(Boolean); if (!ids.length) return no('empty'); if (ids.some(i => !S.heroes[i])) return no('owned'); if (new Set(ids).size < ids.length) return no('double'); S.party = l; S.lead = ids.includes(lead) ? lead : ids.includes(S.lead) ? S.lead : ids[0]; return yes({ party: l.slice(), lead: S.lead }); }
function setLead(S, id) { if (!inParty(S).includes(id)) return no('party'); S.lead = id; return yes({ lead: id }); }
const partySkills = S => Object.keys(START.partySkills).map(id => ({ id, name: SKILLNAME[id], open: cleared(S, START.partySkills[id]), after: START.partySkills[id], on: S.partySkill === id }));
function setPartySkill(S, id) { if (!has(START.partySkills, id)) return no('unknown'); if (!cleared(S, START.partySkills[id])) return no('locked', { after: START.partySkills[id] }); S.partySkill = id; return yes({ partySkill: id }); }
/* who really walks into this stage. The first time, the story decides in 1-1 to 1-4 */
/* chapter 15: Teo holds the chain (stage data out:['teo']), somebody walks for him on his place and on his level. must: a hero who has to be there */
const rulesOf = id => { const f = (D.stages[id] || {}).fight || {}; return f.out || f.must ? { out: f.out || [], must: f.must || [], hour: f.hour || 0 } : null; };
function standFor(S, stageId) {
  const f = rulesOf(stageId); if (!f) return null; const away = f.out.find(i => S.party.includes(i)); if (!away) return null; const free = i => i && S.heroes[i] && !S.party.includes(i) && !f.out.includes(i), i = S.party.indexOf(away);
  const who = free(S.stand) ? S.stand : free('anselm') ? 'anselm' : heroIds(S).filter(free).sort((a, b) => (isReady(b) ? 1 : 0) - (isReady(a) ? 1 : 0) || values(S, b).power - values(S, a).power)[0] || null; return { place: i, who, away };
}
function setStand(S, id, stageId) { const w = standFor(S, stageId); if (!w) return no('place'); if (!S.heroes[id]) return no('owned'); if (S.party.includes(id) || rulesOf(stageId).out.includes(id)) return no('double'); S.stand = id; return yes({ stand: id, place: w.place }); }
/* the same player, but the hero who walks for Teo has at least Teo's level */
function asStand(S, stageId) { const w = standFor(S, stageId); if (!w || !w.who || S.heroes[w.who].lv >= S.heroes[w.away].lv) return S; const h = Object.assign({}, S.heroes); h[w.who] = Object.assign({}, h[w.who], { lv: S.heroes[w.away].lv }); return Object.assign({}, S, { heroes: h }); }
function partyFor(S, stageId) {
  const only = !cleared(S, stageId) && START.only[stageId], f = rulesOf(stageId);
  if (!only && f) {
    const p = S.party.slice(), w = standFor(S, stageId); if (w) p[w.place] = w.who; for (let i = 0; i < 4; i++) if (p[i] && f.out.includes(p[i])) p[i] = null;
    for (const m of f.must) if (S.heroes[m] && !p.includes(m)) { const a = START.place[m] || 1, i = !p[a] ? a : p.indexOf(null) >= 0 ? p.indexOf(null) : a; p[i] = m; } return p;
  }
  if (!only) return S.party.slice(); const p = [null, null, null, null], L = only.filter(i => S.heroes[i]);
  for (const id of L) { const i = START.place[id]; p[p[i] === null ? i : p.indexOf(null)] = id; } return p;
}
function partyCheck(S, stageId) {
  const st = D.stages[stageId]; if (!st) return no('unknown'); if (!reached(S, stageId)) return no('locked'); if (D.at[stageId] > D.at[D.last]) return no('soon');
  const f = rulesOf(stageId), w = f && standFor(S, stageId), p = partyFor(S, stageId), ids = p.filter(Boolean); S = asStand(S, stageId); const lv = ids.length ? round(ids.reduce((a, i) => a + S.heroes[i].lv, 0) / ids.length) : 0; if (!ids.length) return no('empty');
  return yes({ party: p, story: !f && p.join() !== S.party.join(), out: f ? f.out : [], must: f ? f.must : [], hour: f ? f.hour : 0, stand: w || null, level: st.level, partyLevel: lv, low: lv < st.level - 1, power: ids.reduce((a, i) => a + values(S, i).power, 0), noGuard: ids.length > 2 && !ids.some(i => D.heroes[i].role === 'Guard') });
}
function bestParty(S, stageId) {
  const F = rulesOf(stageId), L = heroIds(S).filter(id => !F || !F.out.includes(id)).map(id => ({ id, r: D.heroes[id].role, p: values(S, id).power + (F && F.must.includes(id) ? 1e9 : 0) })).sort((a, b) => b.p - a.p), out = [null, null, null, null], take = roles => { const i = L.findIndex(h => roles.includes(h.r)); return i < 0 ? null : L.splice(i, 1)[0].id; };
  out[0] = take(['Guard']); out[3] = take(['Healer', 'Caller']); out[1] = take(['Striker', 'Shooter', 'Binder']); out[2] = take(['Striker', 'Shooter', 'Binder', 'Caller']);
  for (const i of [1, 2, 0, 3]) if (!out[i] && L.length) out[i] = L.shift().id;
  const only = stageId && !cleared(S, stageId) && START.only[stageId], p = only ? partyFor(S, stageId) : out, ids = p.filter(Boolean); return yes({ party: p, lead: ids.find(i => D.heroes[i].role === 'Striker') || ids[0], same: p.join() === S.party.join() });
}

/* ===================================================================== gear */
const R = () => D.rules, isBreak = lv => R().breakthrough.at.includes(lv), bandWorld = lv => min(5, Math.ceil(lv / 10));
/* the price of the step from level lv to lv + 1 */
function stepPrice(slot, lv) {
  if (isBreak(lv)) return { [MATS[bandWorld(lv) - 1][1]]: R().breakthrough.cores }; const c = R().level.coins, q = c[slot], m = R().level.material[slot], p = { coins: c.roundTo * floor((q.base + q.perLevel * lv) / c.roundTo + 0.5) };
  if (m) p[MATS[bandWorld(lv) - 1][0]] = m; return p;
}
const statText = (s, v) => R().stats[s].name + ' ' + v + (R().stats[s].unit === 'percent' ? '%' : '');
/* card of an item that need not be in the bag */
function itemInfo(id, lv, temper) {
  const d = has(D.gear, id) && D.gear[id]; if (!d) return no('unknown'); lv = lv || 1; temper = temper || 0; const T = R().temper, full = temper >= T.steps, top = lv >= R().level.max, B = D.book;
  const lines = ['main', 'second'].map(p => { const s = d[p].stat, now = B.show(id, p, lv, temper); return { stat: s, name: R().stats[s].name, says: R().stats[s].says, unit: R().stats[s].unit, now, next: top ? now : B.show(id, p, lv + 1, temper), text: statText(s, now) }; });
  let effect = null; if (d.effect) { const e = B.effect(id, temper), o = d.effect; effect = { name: o.name, text: e.chance !== o.chance ? o.text.replace(o.chance + '%', e.chance + '%') : e.amount !== o.amount ? o.text.replace(o.amount + '%', floor(e.amount * 10 + 1e-5) / 10 + '%') : o.text }; }
  const trait = d.trait ? { name: d.trait.name, text: full ? d.trait.text + ' ' + d.trait.max : d.trait.text, max: d.trait.max, tip: d.trait.tip, full } : null;
  return yes({ id, name: d.name, tier: d.tier, slot: d.slot, family: d.family || '', world: d.world, look: d.look, story: d.story, picture: d.picture || '', lv, temper, max: top, breakNext: !top && isBreak(lv), lines, effect, trait, text: lines.map(l => l.text).concat(effect ? effect.text : [], trait ? trait.name + ': ' + trait.text : []).join('. ').replace(/\.\. /g, '. ') });
}
function gearInfo(S, uid, by) {
  const b = item(S, uid); if (!b) return no('unknown'); const r = itemInfo(b.id, b.lv, b.temper), d = D.gear[b.id]; r.uid = uid; r.lock = !!b.lock; r.isNew = !!b.isNew; r.by = (by || wearers(S))[uid] || null; r.scrap = R().scrap.fromSpare[d.tier];
  if (!r.max) { const price = stepPrice(d.slot, b.lv), why = isOpen(S, 'bag') ? lacks(S, price) : 'locked'; r.price = price; r.can = !why; r.why = why; }
  if (b.temper < R().temper.steps) { const c = spare(S, b), n = R().temper.price.orScrap[d.tier]; r.temperNext = { step: b.temper + 1, copy: c ? c.uid : 0, scrap: n, can: !!c || S.scrap >= n, last: b.temper + 1 === R().temper.steps ? R().temper.lastStep[d.tier] : '' }; }
  return r;
}
/* the whole bag, short, best first. filter: { slot, hero, free:true } */
function gearList(S, f) {
  f = f || {}; const by = wearers(S), role = f.hero && D.heroes[f.hero], W = weights(role ? role.role : ''), out = [];
  for (const b of S.bag) { const d = D.gear[b.id]; if (f.slot && !fits(f.slot, d) && d.slot !== f.slot || role && d.slot === 'weapon' && d.family !== role.family || f.free && by[b.uid]) continue; out.push({ uid: b.uid, id: b.id, name: d.name, tier: d.tier, slot: d.slot, family: d.family || '', world: d.world, lv: b.lv, temper: b.temper, lock: !!b.lock, isNew: !!b.isNew, by: by[b.uid] || null, main: statText(d.main.stat, D.book.show(b.id, 'main', b.lv, b.temper)), second: statText(d.second.stat, D.book.show(b.id, 'second', b.lv, b.temper)), worth: round(worth(b, W)) }); }
  return out.sort((a, b) => b.worth - a.worth);
}
/* up to n normal steps. It stops before a breakthrough, at 60 and when something is missing */
function levelUp(S, uid, n) {
  const b = item(S, uid); if (!b) return no('unknown'); if (!isOpen(S, 'bag')) return no('locked'); const d = D.gear[b.id], from = b.lv, before = itemInfo(b.id, b.lv, b.temper).lines, paid = {}; let why = '', left = n === undefined ? 1 : n;
  while (left-- > 0) { if (b.lv >= R().level.max) { why = 'max'; break; } if (isBreak(b.lv)) { why = 'breakthrough'; break; } const p = stepPrice(d.slot, b.lv); why = lacks(S, p); if (why) break; pay(S, p); for (const k in p) paid[k] = (paid[k] || 0) + p[k]; b.lv++; }
  if (b.lv === from) return no(why || 'steps', why === 'breakthrough' || why === 'max' ? {} : { price: stepPrice(d.slot, b.lv) }); return yes({ uid, from, to: b.lv, steps: b.lv - from, paid, why, before, after: itemInfo(b.id, b.lv, b.temper).lines });
}
function breakthrough(S, uid) {
  const b = item(S, uid); if (!b) return no('unknown'); if (!isOpen(S, 'bag')) return no('locked'); if (b.lv >= R().level.max) return no('max'); if (!isBreak(b.lv)) return no('level', { at: R().breakthrough.at.find(x => x > b.lv) }); const price = stepPrice(D.gear[b.id].slot, b.lv), why = lacks(S, price); if (why) return no(why, { price });
  const before = itemInfo(b.id, b.lv, b.temper).lines; pay(S, price); b.lv++; return yes({ uid, from: b.lv - 1, to: b.lv, paid: price, before, after: itemInfo(b.id, b.lv, b.temper).lines, opensTo: min(60, b.lv + 9) });
}
/* a free copy that may be used up: the one with the lowest temper and level */
function spare(S, b, by) { by = by || wearers(S); return S.bag.filter(q => q.id === b.id && q.uid !== b.uid && !q.lock && !by[q.uid]).sort((x, y) => x.temper - y.temper || x.lv - y.lv)[0] || null; }
/* how: 'copy', 'scrap' or nothing (a copy when there is one) */
function temper(S, uid, how) {
  const b = item(S, uid); if (!b) return no('unknown'); if (!isOpen(S, 'bag')) return no('locked'); if (b.temper >= R().temper.steps) return no('max'); const d = D.gear[b.id], n = R().temper.price.orScrap[d.tier], c = how === 'scrap' ? null : spare(S, b); if (how === 'copy' && !c) return no('copy');
  if (!c && S.scrap < n) return no('scrap', { need: n - S.scrap }); const before = itemInfo(b.id, b.lv, b.temper).lines;
  if (c) { b.lv = max(b.lv, c.lv); S.bag.splice(S.bag.indexOf(c), 1); } else S.scrap -= n;                                  // the higher level of the two stays: nothing is lost
  b.temper++; return yes({ uid, temper: b.temper, paid: c ? { copy: c.uid } : { scrap: n }, before, after: itemInfo(b.id, b.lv, b.temper).lines, last: b.temper >= R().temper.steps ? R().temper.lastStep[d.tier] : '' });
}
function handOver(S, a, b) { const x = item(S, a), y = item(S, b); if (!x || !y || x === y) return no('unknown'); if (!isOpen(S, 'bag')) return no('locked'); if (D.gear[x.id].slot !== D.gear[y.id].slot) return no('slot'); const l = x.lv; x.lv = y.lv; y.lv = l; return yes({ a: { uid: a, lv: x.lv }, b: { uid: b, lv: y.lv } }); }
const canWear = (hero, d, slot) => fits(slot, d) && (d.slot !== 'weapon' || d.family === D.heroes[hero].family);
/* slot may be left out. When another hero wears it, he gets the old item of this hero if he can use it */
function wear(S, hero, uid, slot) {
  const h = S.heroes[hero], b = item(S, uid); if (!h) return no('owned'); if (!b) return no('unknown'); const d = D.gear[b.id]; slot = slot || (d.slot === 'accessory' && h.gear.acc1 && !h.gear.acc2 ? 'acc2' : slotOf(d)); if (!SLOTS.includes(slot) || !fits(slot, d)) return no('slot'); if (!canWear(hero, d, slot)) return no('family');
  if (h.gear[slot] === uid) return yes({ hero, slot, uid, off: 0, from: null }); const other = slot === 'acc1' ? 'acc2' : slot === 'acc2' ? 'acc1' : ''; if (other && h.gear[other] && h.gear[other] !== uid && item(S, h.gear[other]).id === b.id) return no('double');
  const before = values(S, hero), who = wearers(S)[uid], old = h.gear[slot]; b.isNew = 0;
  if (who) { const g = S.heroes[who].gear, s = SLOTS.find(x => g[x] === uid), o = old && D.gear[item(S, old).id], t = s === 'acc1' ? 'acc2' : s === 'acc2' ? 'acc1' : ''; const swap = old && canWear(who, o, s) && !(who !== hero && t && g[t] && item(S, g[t]).id === o.id); g[s] = swap ? old : 0; }
  h.gear[slot] = uid; return yes({ hero, slot, uid, off: old, from: who && who !== hero ? who : null, before, after: values(S, hero) });
}
/* slot left out = everything of this hero. hero 'ship' = everything of all heroes who are not in the party */
function takeOff(S, hero, slot) { const L = hero === 'ship' ? heroIds(S).filter(i => !S.party.includes(i)) : [hero]; if (!S.heroes[L[0]]) return no('owned'); const off = []; for (const i of L) for (const s of slot ? [slot] : SLOTS) if (S.heroes[i].gear[s]) { off.push(S.heroes[i].gear[s]); S.heroes[i].gear[s] = 0; } return off.length ? yes({ off }) : no('empty'); }
/* what the hero would have with this item */
function tryOn(S, hero, uid, slot) { const b = item(S, uid); if (!S.heroes[hero] || !b) return no('unknown'); slot = slot || slotOf(D.gear[b.id]); if (!canWear(hero, D.gear[b.id], slot)) return no('family'); return yes({ slot, before: values(S, hero), after: values(S, hero, { [slot]: uid }) }); }
/* the best free items. A locked item is never moved: a worn one stays, a free one is not taken */
function bestSet(S, hero, by) {
  const d = D.heroes[hero], g = S.heroes[hero].gear, W = weights(d.role), out = Object.assign({}, g), w = {}; by = by || wearers(S); const val = b => w[b.uid] || (w[b.uid] = worth(b, W));
  const L = S.bag.filter(b => b.uid && (by[b.uid] === hero || !by[b.uid] && !b.lock)), best = (f, now) => { let c = null; for (const b of L) if (f(b, D.gear[b.id]) && (!c || val(b) > val(c) + 1e-9 || Math.abs(val(b) - val(c)) < 1e-9 && b.uid === now)) c = b; return c ? c.uid : 0; };
  const stays = s => g[s] && item(S, g[s]).lock;
  if (!stays('weapon')) out.weapon = best((b, q) => q.slot === 'weapon' && q.family === d.family, g.weapon); if (!stays('armour')) out.armour = best((b, q) => q.slot === 'armour', g.armour);
  const id = u => u ? item(S, u).id : '', acc = (b, q) => q.slot === 'accessory';
  if (stays('acc1') && !stays('acc2')) out.acc2 = best((b, q) => acc(b, q) && b.id !== id(g.acc1), g.acc2);
  else if (!stays('acc1') && stays('acc2')) out.acc1 = best((b, q) => acc(b, q) && b.id !== id(g.acc2), g.acc1);
  else if (!stays('acc1')) { const a = best(acc, g.acc1), c = a ? best((b, q) => acc(b, q) && b.id !== id(a), g.acc2) : 0; if (a === g.acc2 && a || c === g.acc1 && c) { out.acc1 = c; out.acc2 = a; } else { out.acc1 = a; out.acc2 = c; } }
  return out;
}
const sameSet = (a, b) => SLOTS.every(s => a[s] === b[s]) || a.weapon === b.weapon && a.armour === b.armour && a.acc1 === b.acc2 && a.acc2 === b.acc1;
function wearBest(S, hero) { const h = S.heroes[hero]; if (!h) return no('owned'); const n = bestSet(S, hero); if (sameSet(n, h.gear)) return no('best'); const before = values(S, hero), changed = SLOTS.filter(s => h.gear[s] !== n[s]).map(s => ({ slot: s, on: n[s], off: h.gear[s] })); h.gear = n; for (const s of SLOTS) if (n[s]) item(S, n[s]).isNew = 0; return yes({ hero, changed, before, after: values(S, hero) }); }
function lock(S, uid, on) { const b = item(S, uid); if (!b) return no('unknown'); b.lock = (on === undefined ? !b.lock : on) ? 1 : 0; return yes({ uid, lock: !!b.lock }); }
/* locked and worn items stay in the bag and are in `kept` */
function scrap(S, uids) {
  if (!isOpen(S, 'bag')) return no('locked'); const by = wearers(S), kept = [], gone = []; let n = 0; for (const u of new Set(Array.isArray(uids) ? uids : [uids])) { const b = item(S, u); if (!b || b.lock || by[u]) { kept.push(u); continue; } n += R().scrap.fromSpare[D.gear[b.id].tier]; gone.push(u); }
  if (!gone.length) return no('kept', { kept }); const g = new Set(gone); S.bag = S.bag.filter(b => !g.has(b.uid)); S.scrap += n; return yes({ scrap: n, gone, kept });
}
/* items for the button "choose what I do not need": S items that nobody wears, not locked, and a copy of them is fully tempered or they are two worlds old */
const spareList = S => { const by = wearers(S), w = worldNow(S); return S.bag.filter(b => !by[b.uid] && !b.lock && D.gear[b.id].tier === 'S' && b.lv <= 1 && (D.gear[b.id].world <= w - 2 || S.bag.some(q => q !== b && q.id === b.id && q.temper >= R().temper.steps))).map(b => b.uid); };
/* a missing item for scrap iron */
function buyWithScrap(S, id) { const d = has(D.gear, id) && D.gear[id]; if (!d) return no('unknown'); if (!isOpen(S, 'shop') || d.world > worldNow(S)) return no('locked'); if (S.bag.some(b => b.id === id)) return no('owned'); const n = R().scrap.buyMissing[d.tier]; if (S.scrap < n) return no('scrap', { need: n - S.scrap }); S.scrap -= n; return yes({ scrap: n, item: newItem(S, id) }); }
/* Jory's Corner: all missing items of the worlds that the player knows */
const scrapList = S => { const own = new Set(S.bag.map(b => b.id)), w = worldNow(S), open = isOpen(S, 'shop'); return D.gearList.filter(d => d.world <= w && !own.has(d.id)).map(d => { const scrap = R().scrap.buyMissing[d.tier]; return { id: d.id, name: d.name, tier: d.tier, slot: d.slot, family: d.family || '', world: d.world, scrap, can: open && S.scrap >= scrap, why: !open ? 'locked' : S.scrap < scrap ? 'scrap' : '' }; }); };
const forgePrice = d => { const f = R().forge; return { coins: f.coins[d.world], [MATS[d.world - 1][0]]: f.recipe.common, [MATS[d.world - 1][1]]: f.recipe.cores }; };
const forgeList = S => D.gearList.filter(d => d.tier === 'SR' && d.world <= worldNow(S)).map(d => { const price = forgePrice(d), why = isOpen(S, 'forge') ? lacks(S, price) : 'locked'; return { id: d.id, name: d.name, slot: d.slot, family: d.family || '', world: d.world, price, own: S.bag.filter(b => b.id === d.id).length, can: !why, why }; });
function forge(S, id) { const d = has(D.gear, id) && D.gear[id]; if (!d || d.tier !== 'SR') return no('unknown'); if (!isOpen(S, 'forge') || d.world > worldNow(S)) return no('locked'); const price = forgePrice(d), why = lacks(S, price); if (why) return no(why, { price }); pay(S, price); return yes({ paid: price, item: newItem(S, id) }); }

/* ===================================================================== Lantern (heroes) and Net (gear) */
const chance = box => { const k = box.ssr + 1; return k >= TUNE.sureAt ? 100 : k >= TUNE.riseFrom ? TUNE.odds.SSR + TUNE.rise * (k - TUNE.riseFrom + 1) : TUNE.odds.SSR; };
function boxInfo(S, name) { const b = S[name], p = chance(b); return { open: isOpen(S, name), n: b.n, odds: Object.assign({}, TUNE.odds), ssrNow: p, srIn: TUNE.srWithin - b.sr, ssrIn: TUNE.sureAt - b.ssr, named: b.named, sure: b.sure, tickets: name === 'lantern' ? S.wicks : S.floats }; }
/* the tier of the next call. Both counters move */
function rollTier(S, box) {
  const p = chance(box), r = rnd(S) * 100, t = r < p ? 'SSR' : r < p + TUNE.odds.SR || box.sr + 1 >= TUNE.srWithin ? 'SR' : 'S';
  box.n++; box.ssr = t === 'SSR' ? 0 : box.ssr + 1; box.sr = t === 'S' ? box.sr + 1 : 0; return t;
}
/* from the list, with the chosen name: half, and after a miss surely */
function rollName(S, box, tier, list, tierOf) {
  const n = box.named; if (!n || tierOf(n) !== tier || !list.includes(n)) return pick(S, list); const rest = list.filter(i => i !== n);
  if (box.sure === tier || !rest.length || rnd(S) < TUNE.nameShare) { box.sure = ''; return n; } box.sure = tier; return pick(S, rest);
}
/* who may come now: { SSR:[], SR:[], S:[], all:[], names:[...], wait:[villain], ...boxInfo }. Only heroes with a finished picture */
function lanternPool(S) {
  const w = worldNow(S), r = Object.assign(boxInfo(S, 'lantern'), { SSR: [], SR: [], S: [], wait: S.lantern.wait.filter(isReady) });
  for (const d of D.heroList) if (isReady(d.id) && !d.story && (d.villain ? cleared(S, D.villains[d.id]) && !r.wait.includes(d.id) : d.arc <= w)) r[d.tier].push(d.id);
  const story = heroIds(S).filter(i => D.heroes[i].story && isReady(i)), later = t => D.heroList.filter(d => d.tier === t && isReady(d.id) && !d.story && !d.villain).map(d => d.id);
  if (!r.SSR.length) r.SSR = story.slice(); if (!r.SR.length) r.SR = later('SR'); if (!r.S.length) r.S = later('S');                   // while few pictures are finished, no tier may be empty
  r.all = r.S.concat(r.SR, r.SSR); r.names = r.SSR.concat(r.SR, story.filter(i => !r.SSR.includes(i))); return r;
}
function netPool(S) { const w = worldNow(S), r = Object.assign(boxInfo(S, 'net'), { SSR: [], SR: [], S: [] }); for (const d of D.gearList) if (d.world <= w) r[d.tier].push(d.id); r.names = r.SSR; return r; }
/* the name on the lantern or on the net. null = no name */
function setNamed(S, box, id) { if (box !== 'lantern' && box !== 'net') return no('unknown'); if (id && !(box === 'lantern' ? lanternPool(S) : netPool(S)).names.includes(id)) return no('locked'); S[box].named = id || null; return yes({ named: S[box].named }); }
const keep = (box, id) => { box.hist.push(id); if (box.hist.length > TUNE.history) box.hist.shift(); };
const bestOf = L => L.reduce((a, r) => TIERS.indexOf(r.tier) > TIERS.indexOf(a) ? r.tier : a, 'S');
function callLantern(S, n) {
  n = n || 1; if (!isOpen(S, 'lantern')) return no('locked'); if (!(n >= 1 && n <= 10 && n % 1 === 0)) return no('number'); if (S.wicks < n) return no('wicks', { need: n - S.wicks }); let P = lanternPool(S); if (!P.all.length) return no('empty');
  const box = S.lantern, list = [], tierOf = i => D.heroes[i].tier; S.wicks -= n;
  for (let i = 0; i < n; i++) {
    let t = rollTier(S, box), id, villain = false; if (!P[t].length) t = ({ S: ['SR', 'SSR'], SR: ['SSR', 'S'], SSR: ['SR', 'S'] })[t].find(x => P[x].length);      // only while a tier has no finished picture
    const v = box.wait.find(x => isReady(x) && D.heroes[x].tier === t);
    if (v) { id = v; villain = true; box.wait.splice(box.wait.indexOf(v), 1); P = lanternPool(S); }
    else { const L = P[t], want = box.named && P.names.includes(box.named) && !L.includes(box.named) && tierOf(box.named) === t; id = rollName(S, box, t, want ? L.concat(box.named) : L, tierOf); }
    const d = D.heroes[id], isNew = !S.heroes[id]; let glass = 0, lv = 0; if (isNew) lv = addHero(S, id).lv; else { glass = TUNE.glass[d.tier]; S.glass += glass; } keep(box, id);
    list.push({ id, name: d.name, tier: d.tier, force: d.force, isNew, glass, villain, named: id === box.named, summon: d.summon, lv });
  }
  S.pending = { box: 'lantern', list }; return yes({ list, best: bestOf(list), glass: list.reduce((a, r) => a + r.glass, 0), left: S.wicks });
}
function pullNet(S, n) {
  n = n || 1; if (!isOpen(S, 'net')) return no('locked'); if (!(n >= 1 && n <= 10 && n % 1 === 0)) return no('number'); if (S.floats < n) return no('floats', { need: n - S.floats }); const P = netPool(S), box = S.net, list = [], tierOf = i => D.gear[i].tier; S.floats -= n;
  for (let i = 0; i < n; i++) { const t = rollTier(S, box), id = rollName(S, box, t, P[t], tierOf), r = newItem(S, id); keep(box, id); list.push(Object.assign(r, { slot: D.gear[id].slot, family: D.gear[id].family || '', named: id === box.named })); }
  S.pending = { box: 'net', list }; return yes({ list, best: bestOf(list), scrap: list.reduce((a, r) => a + r.scrap, 0), left: S.floats });
}
/* the page calls this when the player has seen the result. Until then S.pending holds it, also after a restart */
function pullSeen(S) { S.pending = null; return yes(); }
/* newest first: [{ n, id, name, tier }] */
const history = (S, box) => S[box].hist.map((id, i) => { const d = box === 'net' ? D.gear[id] : D.heroes[id]; return { n: S[box].n - S[box].hist.length + i + 1, id, name: d.name, tier: d.tier }; }).reverse();

/* ===================================================================== fight */
/* all that HZ.fight() wants, for these heroes */
function options(S, party, stage, partySkill) {
  const ids = party.filter(Boolean), L = max(...ids.map(i => S.heroes[i].lv)), seed = (S.rng ^ Math.imul(S.clearsAll + 1, 2654435761)) >>> 0;
  return { stage, level: stage.level, heroLevel: L, party: ids.map(i => heroDef(S, i, L)), items: ids.map(i => gearSet(S, i)), book: D.book, lead: ids.includes(S.lead) ? S.lead : ids.includes('brisa') ? 'brisa' : ids[0], partySkill, auto: !!S.set.auto, seed };
}
const placesOf = party => party.filter(Boolean).map(i => PLACES[party.indexOf(i)]);          // the places that the player chose. The engine keeps them (options.places)
const heroesOut = (S, party) => party.map((id, i) => id && { id, name: D.heroes[id].name, place: PLACES[i], lv: S.heroes[id].lv, aw: S.heroes[id].aw, ult: ultOpen(S, D.heroes[id], S.heroes[id].lv), skills: heroDef(S, id).skills.map(k => k.name), stats: values(S, id) }).filter(Boolean);
/* the stage in the format of GAME.md. A finished stage from init({stages}) wins */
function stageData(S, st) {
  if (st.fight) return st.fight; const groups = st.waves.map((w, i) => ({ x: TUNE.wavesAt[i], list: Object.keys(w).map(m => [m, w[m]]) })), add = m => groups.push({ x: st.kind === 'boss' ? TUNE.bossAt : TUNE.wavesAt[groups.length] || TUNE.wavesAt[2], list: [[m, 1]] });
  if (st.enemy) add(st.enemy); if (st.id === '1-8') add('leander'); return { id: st.id, name: st.name, place: st.c === 1 ? st.n < 3 ? 'quay' : st.n < 7 ? 'field' : 'cave' : st.place, level: st.level, kind: st.kind, groups, boss: st.enemy };
}
function fightSetup(S, stageId) {
  const c = partyCheck(S, stageId); if (!c.ok) return c; const st = D.stages[stageId], first = !cleared(S, stageId), skill = isOpen(S, 'partySkill') ? S.partySkill : START.lessonSkill[stageId] || null, W = asStand(S, stageId);
  return yes({ stageId, first, stars: st.stars, had: S.stages[stageId] ? S.stages[stageId].stars.slice() : [0, 0, 0], party: c.party, heroes: heroesOut(W, c.party), low: c.low, stand: c.stand, partySkill: skill, options: Object.assign(options(W, c.party, stageData(S, st), skill), first && START.only[stageId] ? null : { places: placesOf(c.party) }) });
}
/* result: { won, sec, stars:[1,0,1] } or the result of the engine with stars:{clear, nobodyFell, turned} */
const starsOf = r => { const s = r.stars; const l = Array.isArray(s) ? s : s && typeof s === 'object' ? [s.clear, s.nobodyFell, s.turned] : []; return [1, l[1] ? 1 : 0, l[2] ? 1 : 0]; };
function putStars(rec, r) { const got = starsOf(r), fresh = got.map((s, i) => s && !rec.stars[i] ? 1 : 0); rec.stars = rec.stars.map((s, i) => s || got[i] ? 1 : 0); rec.clears++; const sec = r.sec > 0 ? max(1, round(r.sec)) : 0; const record = sec > 0 && (!rec.best || sec < rec.best); if (record) rec.best = sec; return { got, fresh, all: rec.stars.slice(), record, best: rec.best }; }
const lost = (S, id, party) => yes({ won: false, stage: id, stars: { got: [0, 0, 0], fresh: [0, 0, 0], all: null }, coins: 0, heroes: party.filter(Boolean).map(i => ({ id: i, gain: 0, from: lvOf(S, i), to: lvOf(S, i), up: 0, opens: [] })), tip: nextStep(S) });
/* experience with the values before and after, for the result screen */
function fightXp(S, party, xp, level) { const ids = party.filter(Boolean), was = {}; for (const i of ids) was[i] = values(S, i); const r = addXp(S, ids, xp, level); for (const h of r.heroes) { h.before = was[h.id]; h.after = values(S, h.id); } r.heroes.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id)); return r; }

function finish(S, stageId, result) {
  const c = partyCheck(S, stageId); if (!c.ok) return c; if (!result || typeof result !== 'object') return no('result'); const st = D.stages[stageId]; if (!result.won) return lost(S, stageId, c.party);
  const first = !cleared(S, stageId), before = purse(S), rec = S.stages[stageId] || (S.stages[stageId] = { stars: [0, 0, 0], clears: 0, best: 0 }), out = newOut(), parts = Object.keys(START.opens).filter(p => !isOpen(S, p)), M = MATS[st.world - 1], boss = st.kind === 'boss', mini = st.kind === 'mini';
  const ultBefore = c.party.filter(Boolean).filter(i => ultOpen(S, D.heroes[i], S.heroes[i].lv)), skillBefore = START.secondSkillAfter === stageId && first;
  const stars = putStars(rec, result); S.clearsAll++;
  grant(S, { coins: (TUNE.coinBase + TUNE.coinPerLevel * st.level) * (first ? TUNE.firstCoins : 1) * (boss ? TUNE.bossCoins : 1), mats: Object.assign({ [M[0]]: TUNE.common }, mini ? { [M[1]]: TUNE.coreMini } : boss ? { [M[1]]: TUNE.coreBoss } : null) }, out);
  if (boss) grant(S, { scrap: first ? R().scrap.fromBossFirst : R().scrap.fromBossAgain, glass: first ? TUNE.glassBoss.first : TUNE.glassBoss.again }, out); if (mini) grant(S, { scrap: R().scrap.fromMiniEachWin }, out);
  const xp = fightXp(S, c.party, stageXp(st.level) * TUNE.kindXp[st.kind], st.level), joined = [], r = { chapterStars: false, choose: null, villain: null, next: null };
  if (first) {
    grant(S, { wicks: st.wicks, floats: st.floats }, out); if (START.gifts[stageId]) grant(S, START.gifts[stageId], out);
    if (boss) { const g = R().bossGifts['c' + String(st.c).padStart(2, '0')]; if (g && has(D.gear, g)) grant(S, { gear: g }, out); else if (g) { S.choose.push(st.world); r.choose = chooseList(st.world); } }
    const j = START.joins[stageId]; if (j && !S.heroes[j]) { const a = addHero(S, j), want = START.place[j], p = want !== undefined && !S.party[want] ? want : S.party.indexOf(null); if (p >= 0) S.party[p] = j; joined.push({ id: j, name: D.heroes[j].name, lv: a.lv, place: p }); }
    if (stageId === S.open) S.open = D.order[D.at[stageId] + 1] || 'end'; r.next = D.at[S.open] <= D.at[D.last] ? S.open : null;
    for (const v in D.villains) if (D.villains[v] === stageId && !S.heroes[v] && !S.lantern.wait.includes(v)) { S.lantern.wait.push(v); r.villain = { id: v, name: D.heroes[v].name, tier: D.heroes[v].tier, ready: isReady(v) }; }
    if (skillBefore) for (const h of xp.heroes) { const d = D.heroes[h.id], s = d.skills[skillOrder(d)[1]]; if (h.from.lv < 2 && !h.opens.includes(s.name)) h.opens.push(s.name); }
    if (START.ultimateAfter === stageId) for (const h of xp.heroes) { const u = D.heroes[h.id].ultimate; if (u && !ultBefore.includes(h.id) && !h.opens.includes(u.name)) h.opens.push(u.name); }
  }
  const ch = 'stars' + st.c; if (!S.got[ch] && [1, 2, 3, 4, 5, 6, 7, 8, 9].every(n => { const q = S.stages[st.c + '-' + n]; return q && q.stars[0] && q.stars[1] && q.stars[2]; })) { S.got[ch] = 1; grant(S, { floats: TUNE.chapterStarsFloats }, out); r.chapterStars = true; }
  return yes(Object.assign({ won: true, stage: stageId, name: st.name, kind: st.kind, first, sec: result.sec > 0 ? round(result.sec) : 0, stars, xp: round(stageXp(st.level) * TUNE.kindXp[st.kind]), heroes: xp.heroes, ship: xp.ship, joined, opened: parts.filter(p => isOpen(S, p)).map(p => ({ id: p, text: OPENTEXT[p] })), partySkills: first ? Object.keys(START.partySkills).filter(p => START.partySkills[p] === stageId).map(p => ({ id: p, name: SKILLNAME[p] })) : [], before, after: purse(S) }, out, r));
}
/* a gift to choose: one of the SSR items of world w. 0 = of every world that the player knows */
const chooseList = (w, S) => D.gearList.filter(d => (w ? d.world === w : d.world <= (S ? worldNow(S) : 1)) && d.tier === 'SSR').map(d => d.id);
function chooseGift(S, id) { const d = has(D.gear, id) && D.gear[id], i = d ? S.choose.includes(d.world) ? S.choose.indexOf(d.world) : S.choose.findIndex(w => chooseList(w, S).includes(id)) : -1; if (i < 0 || d.tier !== 'SSR') return no('unknown'); S.choose.splice(i, 1); return yes({ item: newItem(S, id) }); }
/* the stage map: [{ number, name, stars, stages:[{ id, name, kind, level, open, cleared, stars, best, now, soon }] }] */
const mapList = S => D.chapters.map(c => { const L = c.stages.map(s => { const id = c.number + '-' + s.n, d = D.stages[id], q = S.stages[id]; return { id, name: s.name, kind: d.kind, level: d.level, open: reached(S, id) && D.at[id] <= D.at[D.last], soon: D.at[id] > D.at[D.last], cleared: cleared(S, id), stars: q ? q.stars.slice() : [0, 0, 0], best: q ? q.best : 0, now: id === S.open }; }); return { number: c.number, name: c.name, stars: L.reduce((a, s) => a + s.stars[0] + s.stars[1] + s.stars[2], 0), stages: L }; });
function stageInfo(S, id) {
  const d = D.stages[id]; if (!d) return no('unknown'); const first = !cleared(S, id), M = MATS[d.world - 1], q = S.stages[id];
  return yes({ id, name: d.name, chapter: d.chapter, kind: d.kind, level: d.level, goal: d.goal, starTexts: d.stars, stars: q ? q.stars.slice() : [0, 0, 0], best: q ? q.best : 0, first, open: reached(S, id), soon: D.at[id] > D.at[D.last], enemies: [...new Set([].concat(...d.waves.map(Object.keys), d.enemy || []))],
    give: { coins: (TUNE.coinBase + TUNE.coinPerLevel * d.level) * (first ? TUNE.firstCoins : 1) * (d.kind === 'boss' ? TUNE.bossCoins : 1), xp: round(stageXp(d.level) * TUNE.kindXp[d.kind]), mats: Object.assign({ [M[0]]: TUNE.common }, d.kind === 'mini' ? { [M[1]]: TUNE.coreMini } : d.kind === 'boss' ? { [M[1]]: TUNE.coreBoss } : null), wicks: first ? d.wicks : 0, floats: first ? d.floats : 0 } });
}

/* ===================================================================== shop (shop.json) */
const renewKey = (S, i) => i.renew === 'chapter' ? chaptersDone(S) : i.renew === 'clears10' ? floor(S.clearsAll / 10) : 0;
const stockLeft = (S, i) => { if (i.stock === undefined || i.stock === null || i.stock < 0) return Infinity; const q = S.shop[i.id]; return max(0, i.stock - (q && q.k === renewKey(S, i) ? q.n : 0)); };
const cost = p => { const r = Object.assign({}, p); if (r.mat) { r[r.mat] = r.n || 1; delete r.mat; delete r.n; } return r; };        // { mat:'tarred_hemp', n:10 } -> { tarred_hemp:10 }
/* '' = it can be bought. closed: 'locked' (not yet), 'needs' (another look first), 'owned', 'sold'. Else what is missing */
function shopClosed(S, i) { if (!isOpen(S, 'shop') || i.from && !cleared(S, i.from)) return 'locked'; if (i.needs && !S.looks[i.needs]) return 'needs'; if (i.give.look && S.looks[i.give.look] >= (i.stock || 1) || i.hide_if_owned && S.bag.some(b => b.id === i.give.gear)) return 'owned'; return stockLeft(S, i) <= 0 ? 'sold' : ''; }
const renewText = (S, i) => i.renew === 'chapter' ? 'New stock after the next chapter boss' : i.renew === 'clears10' ? 'New stock after ' + (S.clearsAll % 10 === 9 ? 'one more win' : (10 - S.clearsAll % 10) + ' more wins') : '';
/* items with hide_if_owned that are owned are left out */
function shopList(S) {
  const line = i => { const shut = shopClosed(S, i), price = cost(i.price), or = i.or ? cost(i.or) : null, n = stockLeft(S, i), why = shut || lacks(S, price); return { id: i.id, name: i.name, text: i.text, icon: i.icon || '', give: i.give, price, or, left: n === Infinity ? null : n, stock: i.stock, renew: i.renew, renewText: renewText(S, i), from: i.from, needs: i.needs || '', can: !why, why, orCan: !!or && !shut && !lacks(S, or), crate: i.give.crate ? crateOdds(i.give.crate, S) : null, count: i.give.look ? S.looks[i.give.look] || 0 : 0, steps: i.steps || null }; };
  return yes({ keeper: D.shop.keeper, open: isOpen(S, 'shop'), shelves: D.shop.shelves.map(s => ({ id: s.id, name: s.name, items: s.items.map(line).filter((x, k) => !(s.items[k].hide_if_owned && x.why === 'owned')) })) });
}
/* what is in a crate now: [{ percent, left, give, text }] */
function crateOdds(id, S) { const L = crateList((D.shop.crates || {})[id] || []), W = S ? crateLeft(S, id) : L.map(e => e.w), sum = W.reduce((a, w) => a + w, 0); return L.map((e, i) => ({ percent: round(W[i] / sum * 1000) / 10, left: W[i], give: e.give, text: e.text })); }
/* more: { hero:'teo' } who reads a book (else the lowest hero of the party), { or:true } to pay the second price */
function buy(S, id, more) {
  const i = has(D.goods, id) && D.goods[id]; more = more || {}; if (!i) return no('unknown'); const shut = shopClosed(S, i); if (shut) return no(shut); if (more.or && !i.or) return no('price'); const price = cost(more.or ? i.or : i.price), why = lacks(S, price); if (why) return no(why, { price });
  if (i.give.xp) { const h = more.hero || lowest(S); if (!S.heroes[h]) return no('owned'); if (S.heroes[h].lv >= TUNE.heroMax || S.heroes[h].lv >= topLevel(S) && S.heroes[h].xp >= need(S.heroes[h].lv) - 1) return no('max'); }
  const before = purse(S); pay(S, price); const k = renewKey(S, i), q = S.shop[id]; S.shop[id] = { k, n: (q && q.k === k ? q.n : 0) + 1 }; const out = grant(S, i.give, newOut(), more.hero); let step = null;
  if (i.steps) { step = i.steps.find(x => x.at === S.shop[id].n) || null; if (step && step.give) grant(S, step.give, out, more.hero); }
  const n = stockLeft(S, i); return yes(Object.assign({ id, paid: price, left: n === Infinity ? null : n, step: step && step.text, choose: S.choose.length > 0, before, after: purse(S) }, out));
}

/* ===================================================================== material stages (farm.json) */
const farmRec = (S, id, n) => S.farm[id] && S.farm[id][n] || null;
function farmWhy(S, f, n) { if (!f || !f.steps.some(s => s.n === n)) return 'unknown'; if (!isOpen(S, 'farm') || !cleared(S, f.open)) return 'locked'; const i = f.steps.findIndex(s => s.n === n); if (f.steps[i].open && !cleared(S, f.steps[i].open)) return 'locked'; return i > 0 && !farmRec(S, f.id, f.steps[i - 1].n) ? 'step' : ''; }
/* how often the reward without a fight is still possible for this stage. The number starts again after each chapter boss */
const againLeft = (S, f) => { const m = f.again && f.again.perChapter, q = S.quick && S.quick[f.id]; return m ? max(0, m - (q && q.k === chaptersDone(S) ? q.n : 0)) : 99; };
const farmList = S => D.farm.map(f => ({ id: f.id, world: f.world, name: f.name, text: f.text || '', reward: f.reward || '', place: f.place, rule: f.rule, after: f.open, open: isOpen(S, 'farm') && cleared(S, f.open), stars: f.stars, againLeft: againLeft(S, f), steps: f.steps.map(s => { const q = farmRec(S, f.id, s.n), why = farmWhy(S, f, s.n); return { n: s.n, level: s.level, after: s.open || f.open, give: s.give, first: q ? null : s.first || null, open: !why, why, stars: q ? q.stars.slice() : [0, 0, 0], best: q ? q.best : 0, clears: q ? q.clears : 0, again: !!q && q.stars.every(Boolean) && againLeft(S, f) > 0 }; }) }));
function farmSetup(S, id, n) {
  const f = D.fields[id], why = farmWhy(S, f, n); if (why) return no(why); const s = f.steps.find(x => x.n === n), stage = { id: id + ':' + n, name: f.name, place: f.place, level: s.level, kind: s.kind || 'normal', groups: s.groups, boss: s.boss || null, rule: f.rule }, skill = isOpen(S, 'partySkill') ? S.partySkill : null;
  return yes({ farm: id, step: n, rule: f.rule, stars: f.stars, had: farmRec(S, id, n) ? farmRec(S, id, n).stars.slice() : [0, 0, 0], party: S.party.slice(), heroes: heroesOut(S, S.party), partySkill: skill, options: Object.assign(options(S, S.party, stage, skill), { places: placesOf(S.party) }) });
}
function farmPay(S, f, s, result, quick) {
  const before = purse(S), recs = S.farm[f.id] || (S.farm[f.id] = {}), first = !recs[s.n], rec = recs[s.n] || (recs[s.n] = { stars: [0, 0, 0], clears: 0, best: 0 }), stars = putStars(rec, result), give = Object.assign({}, s.give), xp = give.xp || 0, out = newOut(); delete give.xp; if (!quick) S.clearsAll++;         // a reward without a fight does not fill the shop again
  grant(S, give, out); const x = fightXp(S, S.party, xp, s.level); if (first && s.first) grant(S, s.first, out); return yes(Object.assign({ won: true, farm: f.id, step: s.n, name: f.name, first, again: !!quick, sec: result.sec > 0 ? round(result.sec) : 0, stars, xp, heroes: x.heroes, ship: x.ship, joined: [], opened: [], before, after: purse(S), nextStep: farmWhy(S, f, s.n + 1) ? null : s.n + 1 }, out));
}
function farmFinish(S, id, n, result) { const f = D.fields[id], why = farmWhy(S, f, n); if (why) return no(why); if (!result || typeof result !== 'object') return no('result'); if (!result.won) return lost(S, id + ':' + n, S.party); return farmPay(S, f, f.steps.find(s => s.n === n), result); }
/* the reward without a fight. Only with three stars */
function farmAgain(S, id, n) { const f = D.fields[id], why = farmWhy(S, f, n); if (why) return no(why); const q = farmRec(S, id, n); if (!q || !q.stars.every(Boolean)) return no('stars'); if (againLeft(S, f) <= 0) return no('again');
  const k = chaptersDone(S), u = S.quick || (S.quick = {}); u[id] = { k, n: (u[id] && u[id].k === k ? u[id].n : 0) + 1 }; return Object.assign(farmPay(S, f, f.steps.find(s => s.n === n), { won: true, stars: [1, 1, 1] }, true), { againLeft: againLeft(S, f) }); }

/* ===================================================================== small lights and the next step */
const goal = S => D.stages[S.open] && D.at[S.open] <= D.at[D.last] ? D.stages[S.open] : D.stages[D.last];
/* weapons and armour of the party that are below the level of the next stage and can be paid now */
function gearToLevel(S) { const L = goal(S).level, out = []; if (!isOpen(S, 'bag')) return out; for (const id of inParty(S)) for (const s of ['weapon', 'armour']) { const b = item(S, S.heroes[id].gear[s]); if (b && b.lv < L + 1 && !lacks(S, stepPrice(D.gear[b.id].slot, b.lv))) out.push({ hero: id, uid: b.uid, lv: b.lv }); } return out.sort((a, b) => a.lv - b.lv); }
const betterGear = S => { if (!isOpen(S, 'bag')) return []; const by = wearers(S); return inParty(S).filter(id => !sameSet(bestSet(S, id, by), S.heroes[id].gear)); };
const canAwaken = S => heroIds(S).filter(i => S.heroes[i].aw < 5 && S.glass >= TUNE.awaken[S.heroes[i].aw]);
/* { map, heroes, bag, party, lantern, net, forge, shop, farm }: 0 = no light, a number = how many things. open:{...} = which parts are open at all */
function hints(S) {
  const free = heroIds(S).filter(i => !S.party.includes(i)).length, empty = S.party.filter(x => !x).length, open = {}; for (const p in START.opens) open[p] = isOpen(S, p); const by = wearers(S);
  return { open, map: D.at[S.open] <= D.at[D.last] ? 1 : 0, heroes: heroIds(S).filter(i => S.heroes[i].isNew).length + (canAwaken(S).some(i => S.party.includes(i)) ? 1 : 0), bag: open.bag ? S.bag.filter(b => b.isNew && !by[b.uid]).length + betterGear(S).length + (gearToLevel(S).length ? 1 : 0) + S.choose.length : 0, party: min(free, empty),
    lantern: open.lantern ? S.wicks : 0, net: open.net ? S.floats : 0, forge: open.forge ? forgeList(S).filter(f => f.can && !f.own).length : 0, shop: open.shop && !S.seen['shop' + chaptersDone(S)] ? 1 : 0, farm: open.farm ? D.farm.reduce((a, f) => a + f.steps.filter(s => !farmWhy(S, f, s.n) && !farmRec(S, f.id, s.n)).length, 0) : 0 };
}
/* the page calls this when a new thing was looked at: ('hero', id) ('item', uid) ('items') ('shop') ('scene', 'sc_101') */
function markSeen(S, what, id) { if (what === 'hero' && S.heroes[id]) S.heroes[id].isNew = 0; else if (what === 'item') { const b = item(S, id); if (b) b.isNew = 0; } else if (what === 'items') for (const b of S.bag) b.isNew = 0; else if (what === 'shop') S.seen['shop' + chaptersDone(S)] = 1; else if (what === 'scene') S.seen[id] = 1; else return no('unknown'); return yes(); }
/* one useful step: { text, go:'map'|'lantern'|'net'|'party'|'bag'|'heroes'|'farm', id } */
function nextStep(S) {
  const say = (text, go, id) => ({ text, go, id: id === undefined ? null : id }), nm = i => D.heroes[i].name.split(' ')[0], next = D.at[S.open] <= D.at[D.last] ? D.stages[S.open] : null;
  if (S.choose.length) return say('A gift waits for you. Choose one thing.', 'bag');
  if (isOpen(S, 'lantern') && S.wicks > 0 && lanternPool(S).all.length) return say(S.wicks === 1 ? 'Light the Lantern. You have one wick.' : 'Light the Lantern. You have ' + S.wicks + ' wicks.', 'lantern');
  if (isOpen(S, 'net') && S.floats > 0) return say(S.floats === 1 ? 'Throw the Net. You have one float.' : 'Throw the Net. You have ' + S.floats + ' floats.', 'net');
  const e = S.party.indexOf(null), f = e >= 0 && heroIds(S).filter(i => !S.party.includes(i)).map(i => [values(S, i).power, i]).sort((a, b) => b[0] - a[0]).map(x => x[1])[0]; if (f) return say('One place in the party is free. Take ' + nm(f) + ' with you.', 'party', f);
  const b = betterGear(S)[0]; if (b) return say(nm(b) + ' can wear something better.', 'heroes', b);
  const g = gearToLevel(S)[0]; if (g) return say('Make the ' + (D.gear[item(S, g.uid).id].name) + ' of ' + nm(g.hero) + ' stronger.', 'bag', g.uid);
  const a = canAwaken(S).find(i => S.party.includes(i)); if (a) return say('You have enough lamp glass to awaken ' + nm(a) + '.', 'heroes', a);
  if (next) { const c = partyCheck(S, next.id); if (c.ok && c.low) { const again = [...D.order].reverse().find(i => cleared(S, i)); if (isOpen(S, 'farm') && D.farm.some(q => !farmWhy(S, q, q.steps[0].n))) return say('The party is a little weak. Visit a material stage first.', 'farm'); if (again) return say('The party is a little weak. Play ' + again + ' once more.', 'map', again); } return say('Go on with ' + next.id + ', ' + next.name + '.', 'map', next.id); }
  const m = D.order.find(i => cleared(S, i) && S.stages[i].stars.some(x => !x)); if (m) return say('Get the missing stars in ' + m + ', ' + D.stages[m].name + '.', 'map', m);
  return say('All is done here. Collect material for better gear.', 'farm');
}

const api = { START, TUNE, VERSION, MATS, PLACES, SLOTS, init, setReady, newGame, save, load, isOpen, need, stageXp, heroInfo, heroList, villainList, addXp, addHero, setSkills, awaken, buyWithGlass, values,
  setPlace, setParty, setStand, setLead, partySkills, setPartySkill, partyFor, partyCheck, bestParty, itemInfo, gearInfo, gearList, stepPrice, levelUp, breakthrough, temper, handOver, wear, takeOff, tryOn, wearBest, lock, scrap, spareList, scrapList, buyWithScrap, giveText, forgeList, forge,
  lanternPool, netPool, setNamed, callLantern, pullNet, pullSeen, history, mapList, stageInfo, fightSetup, finish, chooseList, chooseGift, shopList, buy, farmList, farmSetup, farmFinish, farmAgain, hints, markSeen, nextStep, gift(S, give, hero) { return grant(S, give, newOut(), hero); }, chapterNow(S) { return min(chapterNow(S), chapterOf(D.last)); }, get data() { return D; } };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.HZCORE = api;
if (typeof window !== 'undefined') window.HZCORE = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
