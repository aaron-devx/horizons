// Mother Tibb's shop. Screen 'shop', args {shelf}. Every price, number and chance comes from HZCORE
(function () {
  const P = HZP, I = HZIC, E = P.esc, X = {};
  let el, st, timers = [], anim = 0;
  const later = (f, ms) => { const t = setTimeout(f, ms); timers.push(t); return t };
  const u = n => P.url(n + '.webp'), q = s => el.querySelector(s), copy = o => JSON.parse(JSON.stringify(o));
  const AR = z => `<svg class="ico" width="${z}" height="${z}" viewBox="0 0 48 48"><path d="M6 18h18V7l19 17-19 17V30H6z" fill="#7fe89a" stroke="#17132e" stroke-width="3" stroke-linejoin="round"/></svg>`;
  const NAME = { tarred_hemp: 'tarred hemp', bell_bronze: 'bell bronze', coins: 'coins', scrap: 'scrap iron', glass: 'lamp glass', wicks: 'wick', floats: 'float' };
  const word = k => NAME[k] || k.replace(/_/g, ' ');
  const have = k => { const S = P.S; return S[k] != null ? S[k] : S.mats && S.mats[k] || 0 };
  // ---------- pictures. PIC: goods that have an own painted picture
  const PIC = { crate: 'cloth_box', book_s: 'book_s', book_l: 'book_l' }, LOOKPIC = k => 'sh_' + (/^hammock_/.test(k) ? 'hammock' : k);
  const main = g => { for (const k of ['coins', 'wicks', 'floats', 'scrap', 'glass']) if (g[k] && !g.look) return { k, n: g[k] }; return g.mat ? { k: g.mat, n: g.n || 1 } : null };
  function pic(i, size) {
    const g = i.give || {}, img = n => `<img src="${n}" alt="" draggable="false">`;
    if (i.jory) return P.slot({ id: i.item, tier: i.tier, slot: i.slot, size: Math.round(size * .8) });
    if (PIC[i.id]) return img(u('sh_' + PIC[i.id]));
    if (g.gear) return P.gear(g.gear) ? img(P.gear(g.gear)) : P.slot({ id: g.gear, tier: 'S', slot: X.slot(g.gear), size: Math.round(size * .8) });
    if (g.look) return img(u(LOOKPIC(g.look)));
    const m = main(g); return m ? P.thing(m.k, Math.round(size * .9)) : P.ic('shop', size);
  }
  X.slot = id => { const c = P.C.itemInfo(id, 1, 0); return c && c.slot || 'weapon' };
  // ---------- shelves. d = picture on the tab
  const TAB = { rope: ['m', 'tarred_hemp'], lights: ['m', 'wicks'], books: ['s', 'book_s'], gear: ['g', 'soup_lid'], cloth: ['s', 'cloth_box'], trade: ['m', 'coins'], nothing: ['s', 'cat_basket'], wish: ['s', 'hammock'], jory: ['m', 'scrap'] };
  const SHORT = { rope: 'Rope', lights: 'Lights', books: 'Books', gear: 'Gear', cloth: 'Surprise', trade: 'Trade', nothing: 'Looks', wish: 'Wish', jory: 'Jory' };
  // which material stage pays what. The strip in the card goes there
  const PAY = { coins: 'penny_gulls', tarred_hemp: 'loose_ends', bell_bronze: 'wrong_note', scrap: 'mind_the_crane' };
  function way(k, miss) {
    const f = PAY[k] && P.C.farmList(P.S).find(x => x.id === PAY[k]); if (!f) return ''; const s = f.steps.filter(x => x.open).pop() || f.steps[0], g = s.give || {}, n = g[k] || g.mats && g.mats[k] || 0; if (!n) return '';
    const r = miss > 0 ? Math.ceil(miss / n) : 0, pay = `${f.open ? r > 1 ? r + ' fights, each' : r ? '1 fight pays' : 'A fight pays' : 'Opens after ' + f.after + '. Pays'} <b>${P.fmt(n)}</b>`;
    return `<button class="sh-way" data-f="${f.id}">${P.thing(k, 38)}<span><b>${E(f.name)}</b><em>${pay}</em></span><svg class="ico" width="20" height="20" viewBox="0 0 48 48"><path d="M16 8l18 16-18 16" fill="none" stroke="#ffe2a0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
  }
  const MONEY = { trade: ['coins', 'tarred_hemp', 'bell_bronze', 'scrap', 'glass'], jory: ['coins', 'scrap'], rope: ['coins', 'tarred_hemp', 'bell_bronze'], lights: ['coins', 'wicks', 'floats'], books: ['coins'], gear: ['coins'] };
  const HI = {
    rope: 'Rope. It holds things. It is not good at anything else.', lights: 'One light, one float. Do not mix them up.', books: 'Somebody wrote all this down. Somebody should read it.',
    gear: 'Used, but only by brave people. Mostly.', cloth: 'Do not lift the cloth. It bites the curious.', trade: 'You bring, I take. I also take a little more.',
    nothing: 'All of this is useless. It is my best shelf.', wish: 'My big work. It needs ten boats of rope and one patient fool.', jory: 'That corner is Jory. He sells iron and says nothing. A dream of a man.'
  };
  const LINE = { sold: ['Gone. A gull was faster.', 'Empty shelf. Looking is free.'], locked: ['Not yet. I have it, but you do not have the face for it.', 'Later. First go and win something.'], owned: ['You have that one. One is enough. Trust me.'], again: ['You liked the first one. I saw it.'] };
  const say = (t, face, ms) => { const b = q('.sh-bub'); if (!b) return; b.innerHTML = `<span>${E(t)}</span>`; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); mood(face || 'idle', ms) };
  const pick = L => L[(st.nth = (st.nth || 0) + 1) % L.length];
  function mood(f, ms) { for (const m of el.querySelectorAll('.sh-tibb img')) m.classList.toggle('on', m.dataset.f === f); clearTimeout(st.mt); if (f !== 'idle') st.mt = later(() => mood('idle'), ms || 2600) }

  // ---------- data
  function shelves() {
    const l = P.C.shopList(P.S), L = l.shelves.map(s => ({ id: s.id, name: s.name, items: s.items }));
    const j = P.C.scrapList(P.S).slice().sort((a, b) => a.scrap - b.scrap); L.push({ id: 'jory', name: "Jory's Corner", items: j.map(i => ({ id: 'j_' + i.id, jory: 1, item: i.id, name: i.name, tier: i.tier, slot: i.slot, family: i.family, price: { scrap: i.scrap }, give: { gear: i.id }, left: 1, stock: 1, renew: 'never', can: i.can, why: i.why, text: '' })) });
    st.keeper = l.keeper; st.open = l.open; return L;
  }
  const shelf = () => st.L.find(s => s.id === st.shelf) || st.L[0], item = () => shelf().items.find(i => i.id === st.sel);
  const stageName = id => { const s = P.C.data && P.C.data.stages && P.C.data.stages[id]; return s ? id + ', ' + s.name : id };
  const built = id => { const d = P.C.data; return !d || !d.at || !d.last || d.at[id] <= d.at[d.last] };
  const when = i => i.from ? built(i.from) ? 'Opens after ' + stageName(i.from) : 'Opens after chapter ' + (+i.from.split('-')[0] - (/-9$/.test(i.from) ? 0 : 1)) : '';
  const priceHtml = (p, s) => Object.keys(p).map(k => `<span class="sh-p${have(k) < p[k] ? ' bad' : ''}">${P.thing(k, s || 24)}${P.fmt(p[k])}</span>`).join('');

  // how much the worn gear of the party needs for its next levels. Also used by the gather screen
  window.HZNeed = function (k, minus) {
    const C = P.C, S = P.S, L = []; let left = have(k) - (minus || 0);
    for (const h of S.party) if (h && S.heroes[h]) for (const s of ['weapon', 'armour', 'acc1', 'acc2']) { const g = S.heroes[h].gear[s]; if (g) { const i = C.gearInfo(S, g); if (i && i.ok !== false && i.price && !i.max) L.push(i) } }
    L.sort((a, b) => a.lv - b.lv); let any = 0;
    for (const i of L) { const n = i.price[k] || 0; if (!n) continue; any = 1; if (left < n) return { need: n - left, item: i.name, by: i.by, lv: i.lv + 1 }; left -= n }
    return { need: 0, any };
  };

  // ---------- the goods on the boards
  function tag(i) {
    if (i.why === 'locked' || i.why === 'needs') return `<div class="sh-tag no">${P.ic('lock', 17)}${E(i.from && built(i.from) ? 'After ' + i.from : i.from ? 'After ch. ' + (+i.from.split('-')[0] - (/-9$/.test(i.from) ? 0 : 1)) : 'Later')}</div>`;
    if (i.why === 'owned') return '<div class="sh-tag own">Yours</div>';
    if (i.why === 'sold') return '<div class="sh-tag no">Empty</div>';
    return `<div class="sh-tag">${priceHtml(i.price, 22)}</div>`;
  }
  const pips = i => i.stock > 1 && !['locked', 'owned'].includes(i.why) ? `<div class="sh-pips">${Array.from({ length: Math.min(6, i.stock) }, (_, k) => `<i class="${k < i.left ? 'on' : ''}"></i>`).join('')}</div>` : '';
  function rows() {
    const s = shelf(), cab = P.UW - P.safe.l - P.safe.r - 246 - 350 - 26, n = cab < 330 ? 2 : Math.max(3, Math.floor(cab / 124)), hh = P.UH - 540, need = Math.max(2, Math.round((326 + hh) / 163)), R = [];
    st.cols = n; const L = s.items; for (let k = 0; k < L.length || R.length < need; k += n) R.push(L.slice(k, k + n));
    const free = R.findIndex(r => !r.length), catAt = !(P.S.looks || {}).cat_basket && L.length ? free >= 0 ? free : R.findIndex(r => r.length < n) : -1, NOTE = { rope: 'More rope after the next boss. Rope takes time.', lights: 'Please do not lick the wicks.', books: 'Lost: page 12. Reward: page 13.', cloth: 'This shelf is under another cloth.', gear: 'Dust. Not for sale.', trade: 'No gulls. No excuses.', jory: 'He is at the forge. He is always at the forge.' };
    q('.sh-list').innerHTML = R.map((r, y) => `<div class="sh-row" style="--n:${n}">${r.map((i, x) => {
      const m = main(i.give || {}); return `<div class="sh-it ${i.why || 'ok'}${i.id === st.sel ? ' on' : ''}" data-id="${i.id}" style="--r:${((x * 7 + y * 5) % 5 - 2) * .9}deg"><i class="sh-lit"></i><div class="sh-pic">${pic(i, 92)}</div>${m && m.n > 1 && i.why !== 'locked' ? `<b class="sh-n o">${m.n}</b>` : ''}${i.why === 'sold' ? '<b class="sh-sold">Sold out</b>' : ''}${pips(i)}${tag(i)}</div>`
    }).join('')}${y === catAt ? `<div class="sh-it cat"><div class="sh-pic"><img src="${u('sh_cat')}" alt=""></div></div>` : ''}${!r.length && y === free && L.length ? `<div class="sh-memo">${E(NOTE[s.id] || 'Dust. Not for sale.')}</div>` : ''}</div>`).join('') + (L.length ? '' : `<div class="sh-none">Everything here is yours already.<br>Jory looks almost happy.</div>`);
    for (const e of q('.sh-list').querySelectorAll('.sh-it[data-id]')) P.tap(e, () => choose(e.dataset.id), { sound: 'item' });
    const c = q('.sh-it.cat'); if (c) P.tap(c, () => { c.classList.remove('hop'); void c.offsetWidth; c.classList.add('hop'); say(pick(['The cat is not for sale. The cat knows the price.', 'That is not goods. That is my manager.']), 'glad') }, { sound: 'item' });
    q('.sh-name span').textContent = s.name; more();
  }
  const more = () => { const l = q('.sh-list'); if (l) q('.sh-more').classList.toggle('on', l.scrollHeight - l.clientHeight - l.scrollTop > 24) };
  function tabs() {
    q('.sh-tabs').innerHTML = st.L.map(s => { const t = TAB[s.id] || ['i'], shut = s.items.length && s.items.every(i => i.why === 'locked'), src = t[0] === 'm' ? P.thing(t[1], 42) : t[0] === 's' ? `<img src="${u('sh_' + t[1])}" alt="">` : t[0] === 'g' && P.gear(t[1]) ? `<img src="${P.gear(t[1])}" alt="">` : P.ic('shop', 36); return `<div class="sh-tab${s.id === st.shelf ? ' on' : ''}${shut ? ' shut' : ''}" data-s="${s.id}" aria-label="${E(s.name)}">${src}${shut ? `<span>${P.ic('lock', 16)}</span>` : ''}<em>${E(SHORT[s.id] || s.name)}</em></div>` }).join('');
    for (const e of q('.sh-tabs').children) P.tap(e, () => go(e.dataset.s), { sound: 'tap' });
  }
  function purse() {
    const p = el.querySelector('.purse'), L = MONEY[st.shelf] || ['coins', 'wicks', 'floats']; for (const m of p.querySelectorAll('.money')) m.remove();
    p.insertAdjacentHTML('beforeend', L.map(k => `<div class="money" data-k="${k}">${P.thing(k, 24)}<b></b></div>`).join('')); P.purse(el);
  }
  function go(id, quiet) {
    st.shelf = id; const s = shelf(), f = s.items.find(i => !i.why) || s.items.find(i => ['coins', 'scrap', 'material', 'glass'].includes(i.why)) || s.items[0]; st.sel = f ? f.id : ''; st.hero = '';
    tabs(); purse(); rows(); q('.sh-list').scrollTop = 0; const o = q('.sh-it.on'), rw = o && o.parentNode; if (rw && rw.offsetTop + 163 > q('.sh-list').clientHeight + 60) q('.sh-list').scrollTop = rw.offsetTop - 80; more(); card(); q('.sh-list').classList.remove('in'); void q('.sh-list').offsetWidth; q('.sh-list').classList.add('in'); if (!quiet) say(HI[id] || pick(st.keeper.lines.hello), 'look')
  }
  function choose(id) {
    st.sel = id; st.hero = st.hero || ''; for (const e of el.querySelectorAll('.sh-it')) e.classList.toggle('on', e.dataset.id === id); card(1); const i = item(); if (!i) return;
    if (i.why === 'locked') say(pick(LINE.locked), 'no'); else if (i.why === 'sold') say(pick(LINE.sold), 'no'); else if (i.why === 'owned') say(pick(LINE.owned), 'idle'); else say(i.text || (i.tier === 'SSR' ? 'Jory found it in a wall. Do not ask which wall.' : 'Jory made it straight again. Almost straight.'), 'look');
  }

  // ---------- the card on the right: what it does, special part, stock, price
  const try_ = (i, o) => { const S = copy(P.S), r = i.jory ? P.C.buyWithScrap(S, i.item) : P.C.buy(S, i.id, o); return r && r.ok ? { S, r } : null };
  const WHAT = {
    tarred_hemp: 'Rope for every upgrade of a weapon, a coat or a ring.', bell_bronze: 'The hard core. A breakthrough at level 10, 20 and so on needs it.', wicks: 'Lights the Lantern once. One hero comes.', floats: 'One throw with the Net. One piece of gear comes up.'
  };
  const LOOK = {
    bell_ding: 'A bell for the main screen. Tap it.', cat_basket: 'A basket for the ship. Then a cat moves in.', cat_scarf: 'The cat of the ship wears it.', lamp_green: 'The lamps of the main screen burn green.', lamp_rose: 'The lamps of the main screen burn rose.', flag_sock: 'Your party flag gets a sock.', flag_spoon: 'Your party flag gets a spoon.', scene_rain: 'Rain on the main screen, day and night.', scene_dawn: 'Early morning on the main screen.', tune_hum: 'New music for the main screen.'
  };
  function lineOf(i) {
    const g = i.give; if (g.crate) return 'One surprise out of the bag. No surprise is empty.'; if (g.xp) return `${P.fmt(g.xp)} practice for one hero.`; if (g.look) return LOOK[g.look] || 'It grows on the main screen, knot after knot.';
    if (g.gear) { const c = P.C.itemInfo(g.gear, 1, 0); return ({ weapon: 'Weapon' + (c.family ? ', ' + c.family.toLowerCase() : ''), armour: 'Armour, for everybody', accessory: 'Accessory, for everybody' })[c.slot] || c.slot }
    const m = main(g); return st.shelf === 'trade' ? `You give ${Object.keys(i.price).map(k => P.fmt(i.price[k]) + ' ' + word(k)).join(' and ')}. You get ${P.fmt(m.n)} ${m.n > 1 || m.k === 'coins' ? word(m.k) : 'net ' + word(m.k)}.`.replace('net wick', 'call wick') : WHAT[m.k] || '';
  }
  function special(i) {
    const g = i.give, S = P.S, C = P.C, shut = i.why === 'locked';
    if (i.crate) return `<div class="sh-odds"><p>Still in the bag</p><div>${i.crate.map(c => { const m = main(c.give), k = c.give.look ? `<img src="${u('lb_crown')}" alt="">` : c.give.xp ? `<img src="${u('sh_book_s')}" alt="">` : P.thing(m.k, 34), n = c.give.look ? 'Tin crown' : c.give.xp ? P.fmt(c.give.xp) + ' practice' : m.n + ' ' + ({ floats: 'net float', wicks: 'call wick' }[m.k] || word(m.k)) + (m.n > 1 && /^(floats|wicks)$/.test(m.k) ? 's' : ''); return `<span class="${c.left ? '' : 'out'}">${k}<em>${E(n)}</em><b>${c.percent}%</b></span>` }).join('')}</div></div>`;
    if (g.xp && !shut) {
      const H = C.heroList(S).filter(h => h.own); if (!H.some(h => h.id === st.hero)) { const p = S.party.filter(Boolean).map(id => H.find(h => h.id === id)).filter(Boolean).concat(H); st.hero = (p.slice().sort((a, b) => a.lv - b.lv).find(h => try_(i, { hero: h.id })) || p[0]).id }
      const t = try_(i, { hero: st.hero }), x = t && t.r.heroXp[0], h = H.find(q => q.id === st.hero), info = C.heroInfo(S, st.hero), w = x ? x.to.lv > x.from.lv ? 100 : Math.min(100, x.to.xp / x.to.need * 100) : 0;
      return `<div class="sh-read"><p>Who reads it?</p><div class="sh-heads">${H.slice(0, 40).map(h => `<div class="sh-h" data-h="${h.id}">${P.portrait({ id: h.id, tier: h.tier, lv: h.lv, size: 54, on: h.id === st.hero, role: h.role })}</div>`).join('')}</div>
      <div class="sh-lv"><b>${E(h.name.split(' ')[0])}</b><span>Lv ${info.lv}</span>${x ? `${x.to.lv > x.from.lv ? `${AR(18)}<span class="up">Lv ${x.to.lv}</span>` : ''}<em class="up">+${P.fmt(x.gain)}</em><div class="bar"><i class="new" style="width:${w}%"></i><i class="old" style="width:${Math.min(100, info.xp / info.need * 100)}%"></i></div>` : ''}</div>${x && x.gain < g.xp ? `<small>Only ${P.fmt(x.gain)} fit now. No hero grows past your best one.</small>` : !x && !i.why ? '<small class="bad">Full for now. No hero grows past your best one.</small>' : ''}</div>`;
    }
    if (g.gear) {
      const c = C.itemInfo(g.gear, 1, 0), own = S.bag.filter(b => b.id === g.gear).length, t = i.why ? null : try_(i); let best = null;
      if (t && t.r.items && t.r.items[0] || t && t.r.item) { const uid = t.r.item ? t.r.item.uid : t.r.items[0].uid; for (const h of S.party) if (h) for (const s of c.slot === 'accessory' ? ['acc1', 'acc2'] : [c.slot]) { const k = C.tryOn(t.S, h, uid, s); if (k && k.ok !== false && k.after && k.after.power > k.before.power && (!best || k.after.power - k.before.power > best.d)) best = { h, d: k.after.power - k.before.power, a: k.before.power, b: k.after.power } } }
      return `<div class="sh-stats">${c.lines.slice(0, 3).map(l => `<div>${P.ic(ST[l.stat] || 'star', 24)}<span>${E(l.name)}</span><b>${l.unit === 'percent' ? l.now + '%' : P.fmt(l.now)}</b></div>`).join('')}</div>${best ? `<div class="sh-best">${P.portrait({ id: best.h, tier: (C.heroInfo(S, best.h) || {}).tier, size: 48 })}<span>Power</span><b>${P.fmt(best.a)}</b>${AR(20)}<b class="up">${P.fmt(best.b)}</b></div>` : `<div class="sh-best txt">${own ? 'You have one. A second one makes it stronger in the forge.' : i.why && i.why !== 'coins' && i.why !== 'scrap' ? '' : t ? 'Nobody in your party needs it now.' : 'You do not have this one.'}</div>`}`;
    }
    if (g.look) return scene(g.look);
    if (g.xp) return `<div class="sh-have">${P.thing('xp', 46)}<span>Practice for one hero</span><b>${P.fmt(g.xp)}</b></div>`;
    const m = main(g); if (st.shelf === 'trade') { const k = Object.keys(i.price)[0], n = HZNeed(k, i.price[k]); return `<div class="sh-swap"><div>${P.thing(k, 58)}<b class="o">${P.fmt(i.price[k])}</b></div>${AR(34)}<div>${P.thing(m.k, 58)}<b class="o">${P.fmt(m.n)}</b></div></div><div class="sh-hint">You have ${P.fmt(have(k))} ${word(k)}. ${k === 'scrap' || k === 'glass' ? '' : n.need ? 'After this trade your next upgrades wait. Think twice.' : 'You do not need it soon.'}</div>` }
    const n = ['tarred_hemp', 'bell_bronze'].includes(m.k) ? HZNeed(m.k) : null;
    return `<div class="sh-have">${P.thing(m.k, 46)}<span>In your bag</span><b>${P.fmt(have(m.k))}</b>${i.why ? '' : `${AR(20)}<b class="up">${P.fmt(have(m.k) + m.n)}</b>`}</div>${n ? `<div class="sh-hint">${n.need ? `${E(n.item)} needs ${n.need} more for level ${n.lv}.` : 'You have enough for the next upgrades.'}</div>` : ''}`;
  }
  const ST = { attack: 'attack', health: 'health', defence: 'def', crit_chance: 'crit', crit_damage: 'crit', healing: 'heal' };
  // a small window on the main screen, with the look on it
  function scene(k) {
    const n = +(k.match(/^hammock_(\d+)/) || [])[1], t = k === 'scene_dawn' ? 'dawn' : 'night', L = k === 'lamp_green' ? 'green' : k === 'lamp_rose' ? 'rose' : '';
    return `<div class="sh-win ${k}"><div class="sky" style="background-image:url(${u('lb_sky_' + t)})"></div><div class="town" style="background-image:url(${u('lb_town_' + t)})"></div><div class="quay" style="background-image:url(${u('lb_quay_' + t)})"></div>${L ? `<i class="gl ${L} a"></i><i class="gl ${L} b"></i><i class="gl ${L} c"></i>` : ''}${/^(flag|bell|cat_basket|hammock|tune|lamp)/.test(k) ? `<img class="ob" src="${u(LOOKPIC(k))}" alt="">` : ''}${k === 'cat_scarf' ? `<img class="ob" src="${u('sh_cat')}" alt=""><img class="ob2" src="${u('sh_cat_scarf')}" alt="">` : ''}${k === 'scene_rain' ? '<i class="rain"></i><i class="rain r2"></i>' : ''}<span>Your main screen</span></div>${n ? `<div class="sh-parts">${Array.from({ length: 10 }, (_, q) => `<i class="${(P.S.looks || {})['hammock_' + (q + 1)] ? 'on' : q + 1 === n ? 'now' : ''}"></i>`).join('')}</div>` : ''}`;
  }
  function stock(i) {
    if (i.jory) return 'He has only one of each.'; if (i.why === 'locked') return when(i); if (i.why === 'owned') return 'It is yours for ever.';
    if (i.renew === 'never') return 'There is only one.'; const a = i.left > 0 ? i.stock === 1 ? 'Only one. ' : `${i.left} of ${i.stock} left. ` : ''; return i.left < i.stock ? a + i.renewText.replace('after 1 more wins', 'after 1 more win') + '.' : a.trim() || 'As many as you like.';
  }
  function card(pop) {
    const i = item(), c = q('.sh-card'); if (!i) { c.innerHTML = `<div class="sh-empty">${P.thing('scrap', 90)}<h2>Nothing left</h2><p>You own all that Jory has. He will never say so, but he is proud.</p></div>`; return }
    const g = i.give, t = i.tier || g.gear && 'S', shut = i.why === 'locked', m = main(g), look = !!g.look, trade = st.shelf === 'trade';
    const p = i.price || {}, miss = ['locked', 'owned', 'sold'].includes(i.why) ? '' : Object.keys(p).find(k => have(k) < p[k]), full = g.xp && !i.why && !try_(i, { hero: st.hero });
    const go2 = miss && PAY[miss] ? way(miss, p[miss] - have(miss)) : !trade && !g.look && !i.why && (m || {}).k in PAY && !g.gear && !g.crate ? way(m.k) : '';
    const btn = full ? '<button class="btn off sh-buy">Full for now</button>' : i.why === 'locked' ? `<button class="btn off sh-buy">${P.ic('lock', 24)}Not open yet</button>` : i.why === 'owned' ? '<button class="btn off sh-buy">It is yours</button>' : i.why === 'sold' ? '<button class="btn off sh-buy">Sold out</button>' : `<button class="btn go big sh-buy${i.why ? ' poor' : ''}">${trade ? 'Trade' : 'Buy'}<span>${priceHtml(i.price, 30)}</span></button>`;
    c.className = `abs frame sh-card ${look ? 'look' : ''}${g.xp && !shut ? ' book' : ''}${i.crate ? ' box' : ''}${trade ? ' trade' : ''}${shut ? ' shut' : ''}${go2 ? ' way' : ''}`;
    c.innerHTML = `<div class="sh-big${pop ? ' pop' : ''}">${trade ? '' : i.jory ? P.gear(i.item) ? `<img src="${P.gear(i.item)}" alt="">` : P.slot({ id: i.item, tier: i.tier, slot: i.slot, size: 120 }) : pic(i, 170)}</div>
     <div class="sh-txt"><h2>${t ? P.tier(t) : ''}${E(i.name)}</h2><p>${E(lineOf(i))}</p></div><div class="sh-spec">${special(i)}</div>
     <div class="sh-foot"><div class="sh-stock">${E(stock(i))}</div>${go2}<div class="sh-btns">${btn}${i.or && !shut && !['owned', 'sold'].includes(i.why) ? `<button class="btn sh-or${i.orCan ? '' : ' off'}">or ${priceHtml(i.or, 24)}</button>` : ''}</div></div>`;
    const wy = c.querySelector('.sh-way'); if (wy) P.tap(wy, () => P.open('gather', { farm: wy.dataset.f }), { sound: 'door' });
    P.tap(c.querySelector('.sh-buy'), () => buy(0), { sound: 'button' }); const o = c.querySelector('.sh-or'); if (o) P.tap(o, () => buy(1), { sound: 'button' });
    for (const h of c.querySelectorAll('.sh-h')) P.tap(h, () => { const l = c.querySelector('.sh-heads').scrollLeft; st.hero = h.dataset.h; card(); q('.sh-heads').scrollLeft = l; const k = try_(i, { hero: st.hero }); say(k ? 'Good. That one can read. I think.' : 'That one knows it all already.', k ? 'idle' : 'no') });
  }

  // ---------- buying
  const dear = (i, or) => { const p = or ? i.or : i.price; return i.jory ? p.scrap >= 40 : p.coins >= 1000 || p.coins >= 500 && p.coins > have('coins') * .5 };
  async function buy(or) {
    const i = item(); if (!i || st.busy) return;
    if (i.why === 'locked') { P.snd('skill_no'); shake(); return say(when(i) + '. I can wait. I am old, I am good at it.', 'no') }
    if (i.why === 'sold' || i.why === 'owned') { P.snd('skill_no'); shake(); return say(pick(i.why === 'sold' ? LINE.sold : LINE.owned), 'no') }
    const p = or ? i.or : i.price, miss = Object.keys(p).find(k => have(k) < p[k]);
    if (miss) { P.snd('skill_no'); shake(); const m = q(`.money[data-k="${miss}"]`); if (m) { m.classList.add('sh-red'); later(() => m.classList.remove('sh-red'), 900) } P.toast(`${P.fmt(p[miss] - have(miss))} more ${word(miss)}, please.`); return say(pick(st.keeper.lines.poor), 'no', 3200) }
    if (i.give.xp && !try_(i, { hero: st.hero })) { shake(); P.snd('skill_no'); return say('That one is full. Choose another reader.', 'no') }
    st.busy = 1;
    try {
      if (dear(i, or) && !await P.ask({ title: E(i.name), html: `<div class="sh-ask">${pic(i, 96)}</div>${st.shelf === 'wish' ? 'A big wish, a big price.' : 'That is a lot of money for one thing.'}<br><b class="gold">${Object.keys(p).map(k => P.fmt(p[k]) + ' ' + word(k)).join(', ')}</b>. You keep ${P.fmt(have(Object.keys(p)[0]) - p[Object.keys(p)[0]])}.`, yes: 'Buy it', no: 'Not today' })) { st.busy = 0; if (el) say('Clever. Or poor. It looks the same from here.', 'idle'); return }
      if (!el) return; const had = {}; for (const m of el.querySelectorAll('.money')) had[m.dataset.k] = have(m.dataset.k); const from = P.box(q('.sh-big').firstElementChild || q('.sh-spec')), art = i.jory ? pic(i, 100) : pic(i, 110);
      const r = i.jory ? P.C.buyWithScrap(P.S, i.item) : P.C.buy(P.S, i.id, { hero: i.give.xp ? st.hero : undefined, or: !!or });
      if (!r.ok) { st.busy = 0; P.no(r); shake(); return say(pick(st.keeper.lines.poor), 'no') }
      P.save(); count(had); P.snd(i.jory || i.give.gear ? 'gear_up' : 'coin'); if (!i.crate && !i.give.xp) fly(art, from, q(st.shelf === 'trade' ? '.money' : '.sh-bag')); coins(); say(i.jory ? 'Jory nodded. That was a speech.' : pick(st.keeper.lines.buy), 'glad', 3000);
      st.L = shelves(); rows(); keep(); card(); tabs();
      if (i.give.xp && r.heroXp[0]) { const x = r.heroXp[0], n = P.C.heroInfo(P.S, x.id).name.split(' ')[0]; if (x.to.lv > x.from.lv) { P.snd('level_up'); P.toast(`${n} is level ${x.to.lv} now!`) } else P.toast(`${n}: ${P.fmt(x.gain)} practice more.`) }
      else if (i.crate) { await crate(r) }
      else if (i.jory || i.give.gear) await wearNow(r)
      else if (r.looks && r.looks.length) { P.toast('Look at your main screen.'); const L = ['wicks', 'floats'].filter(k => r[k]).map(k => ({ what: k, n: r[k] })); if (L.length) await P.gain('Tied into the knots', L) }
      st.busy = 0;
    } catch (e) { console.error(e); st && (st.busy = 0) }
  }
  // a new piece of gear: the hero who gets the most out of it may put it on at once
  async function wearNow(r) {
    const n = r.item || r.items && r.items[0]; if (!n) return; const uid = n.uid, S = P.S, c = P.C.itemInfo(n.id, 1, 0); let b = null;
    for (const h of S.party) if (h) for (const s of c.slot === 'accessory' ? ['acc1', 'acc2'] : [c.slot]) { const k = P.C.tryOn(S, h, uid, s); if (k && k.ok !== false && k.after && k.after.power > k.before.power && (!b || k.after.power - k.before.power > b.a - b.b)) b = { h, s, b: k.before.power, a: k.after.power } }
    if (!b) return; await P.wait(750); if (!el) return; const h = P.C.heroInfo(S, b.h), nm = E(h.name.split(' ')[0]);
    const y = await P.ask({ title: `${nm} wants it`, html: `<div class="sh-wear">${P.portrait({ id: b.h, tier: h.tier, lv: h.lv, size: 92 })}<i>+</i>${P.slot({ id: n.id, tier: c.tier || 'S', slot: c.slot, size: 92 })}</div>Power <b>${P.fmt(b.b)}</b> ${AR(22)} <b class="up">${P.fmt(b.a)}</b>`, yes: 'Put it on', no: 'Into the bag' });
    if (!y) return; const w = P.C.wear(P.S, b.h, uid, b.s); if (w && w.ok === false) return P.no(w); P.save(); P.snd('gear_up'); P.toast(`${h.name.split(' ')[0]} is stronger now.`); if (el) { st.L = shelves(); rows(); keep(); card() }
  }
  function keep() { const i = item(); if (!i && shelf().items.length) st.sel = shelf().items[0].id; const o = q('.sh-it.on'); if (!o) { const e = q(`.sh-it[data-id="${st.sel}"]`); if (e) e.classList.add('on') } }
  const shake = () => { const b = q('.sh-buy'); if (b) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake') } };
  // the numbers on top run from the old to the new value
  function count(had) {
    const t0 = performance.now(), L = [...el.querySelectorAll('.money')].map(m => ({ b: m.querySelector('b'), a: had[m.dataset.k], z: have(m.dataset.k) })).filter(x => x.a !== x.z); cancelAnimationFrame(anim); let s = 0;
    (function f(t) { if (!el) return; const k = Math.min(1, Math.max(0, (t - t0) / 650)), e = 1 - (1 - k) * (1 - k); for (const x of L) x.b.textContent = P.fmt(x.a + (x.z - x.a) * e); if (k < 1) { if (t - s > 90) { s = t; P.snd('point', { gain: .4 }) } anim = requestAnimationFrame(f) } })(t0);
  }
  function fly(html, a, to) {
    if (!to) return; const b = P.box(to), f = P.mk('div', 'sh-fly', el, html), dx = b.x + b.w / 2 - a.x - a.w / 2, dy = b.y + b.h / 2 - a.y - a.h / 2; f.style.left = a.x + a.w / 2 - 55 + 'px'; f.style.top = a.y + a.h / 2 - 55 + 'px';
    const an = f.animate([{ transform: 'translate(0,0) scale(1.15)', opacity: 1 }, { transform: 'translate(-30px,-26px) scale(1.25) rotate(-6deg)', opacity: 1, offset: .28 }, { transform: `translate(${dx}px,${dy}px) scale(.24) rotate(14deg)`, opacity: .9 }], { duration: 720, easing: 'cubic-bezier(.45,0,.7,.6)' }); an.onfinish = () => { f.remove(); to.classList.add('sh-bump'); P.snd('item'); later(() => to.classList.remove('sh-bump'), 320) };
  }
  function coins() { const m = q('.money'), t = q('.sh-tibb'); if (!m || !t) return; const a = P.box(m), b = P.box(t); for (let k = 0; k < 5; k++) { const f = P.mk('div', 'sh-coin', el, P.thing(st.shelf === 'trade' ? Object.keys(item() ? item().price : { coins: 1 })[0] : st.shelf === 'jory' ? 'scrap' : 'coins', 26)); f.style.left = a.x + 8 + 'px'; f.style.top = a.y + 4 + 'px'; const an = f.animate([{ transform: 'translate(0,0)', opacity: 0 }, { opacity: 1, offset: .12 }, { transform: `translate(${(b.x + b.w * .5 - a.x) * .5}px,${90 + k * 16}px) rotate(180deg)`, opacity: 1, offset: .55 }, { transform: `translate(${b.x + b.w * .45 + k * 9 - a.x}px,${b.y + b.h * .86 - a.y}px) rotate(360deg) scale(.7)`, opacity: 0 }], { duration: 760, delay: k * 60, easing: 'ease-in', fill: 'both' }); an.onfinish = () => f.remove() } }
  // the box under the cloth: it shakes, the cloth flies off, the thing jumps out
  async function crate(r) {
    const b = P.mk('div', 'ask sh-open', P.top, `<div class="sh-ob"><div class="ray"></div><img class="bx" src="${u('sh_cloth_box')}" alt=""></div>`); requestAnimationFrame(() => b.classList.add('in')); P.snd('rope_creak'); await P.wait(1000); P.snd('door'); b.firstChild.classList.add('go'); await P.wait(420); b.remove();
    const L = []; for (const k in r.mats) L.push({ what: k, n: r.mats[k] }); for (const k of ['coins', 'wicks', 'floats', 'scrap', 'glass']) if (r[k]) L.push({ what: k, n: r[k] });
    for (const x of r.heroXp || []) L.push({ hero: x.id, tier: (P.C.heroInfo(P.S, x.id) || {}).tier, name: `${P.fmt(x.gain)} practice` }); if ((r.looks || []).length) L.push({ what: 'cat_crown', name: 'A tin crown for the cat' });
    await P.gain('Under the cloth', L);
  }

  // ---------- the screen
  P.screen('shop', {
    need: () => ['sh_wall', 'sh_awning', 'sh_plank', 'sh_post', 'sh_rail', 'sh_tibb_idle', 'sh_tibb_glad', 'sh_tibb_no', 'sh_tibb_look', 'sh_cat', 'sh_cloth_box', 'sh_book_s', 'sh_cat_basket', 'sh_hammock', 'gear_soup_lid'].map(n => n + '.webp'),
    open(e, a) {
      el = e; timers = []; st = { shelf: a.shelf || 'rope' }; st.L = shelves(); if (!st.L.some(s => s.id === st.shelf)) st.shelf = 'rope';
      el.innerHTML = `<div class="sh-bg"></div><div class="sh-glow"></div><div class="sh-tibb">${['idle', 'glad', 'no', 'look'].map(f => `<img data-f="${f}" class="${f === 'idle' ? 'on' : ''}" src="${u('sh_tibb_' + f)}" alt="">`).join('')}</div>
       <div class="sh-cab"><div class="sh-back"></div><div class="sh-list scroll"></div><div class="sh-more"><svg class="ico" width="26" height="26" viewBox="0 0 48 48"><path d="M16 8l18 16-18 16" fill="none" stroke="#fbf1dc" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg></div><i class="sh-post l"></i><i class="sh-post r"></i><div class="sh-aw"></div><div class="sh-name sign"><span></span></div></div>
       <div class="sh-rail"></div><div class="sh-tabs"></div><div class="sh-bub"></div><div class="abs frame sh-card"></div>`;
      P.head(el, { title: 'Mother Tibb', money: [], more: `<button class="sign sh-bag" aria-label="Bag">${P.ic('bag', 28)}</button>` });
      P.tap(q('.sh-bag'), () => P.open('bag', {}), { sound: 'door' }); P.tap(q('.sh-tibb'), () => say(pick(st.keeper.lines.hello), 'glad')); q('.sh-list').addEventListener('scroll', more, { passive: true }); P.tap(q('.sh-more'), () => q('.sh-list').scrollBy({ top: 163, behavior: 'smooth' }));
      go(st.shelf, 1); const k = st.keeper.lines, fresh = P.C.hints(P.S).shop;
      if (!st.open) { const o = 'After ' + stageName('1-3'); el.classList.add('sh-shut'); q('.sh-card').className = 'abs frame sh-card shut'; const f = (shelf().items[0] || {}).from || '1-3'; q('.sh-card').innerHTML = `<div class="sh-empty">${P.ic('lock', 72)}<h2>Closed</h2><p>Mother Tibb opens after stage ${E(stageName(f))}.</p><button class="btn go">To the map</button></div>`; P.tap(q('.sh-card .btn'), () => P.open('map', {}), { sound: 'button' }); say('Closed. I am counting. Do not breathe so loud.', 'no', 6000) }
      else { say(fresh && P.S.clearsAll > 3 ? pick(k.new_stock) : k.hello[(P.S.clearsAll || 0) % k.hello.length], 'glad', 2200); if (fresh) { P.C.markSeen(P.S, 'shop'); P.save() } }
      st.off = P.onSize(() => { if (el) { rows(); keep() } });
    },
    update() { if (el && st.open) { st.L = shelves(); rows(); keep(); card(); tabs(); P.purse(el) } },
    close() { for (const t of timers) clearTimeout(t); cancelAnimationFrame(anim); if (st && st.off) st.off(); el = null }
  });
})();
