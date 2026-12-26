// five material stages as posters on the harbour board. Screen 'gather', args {farm, step}
(function () {
  const P = HZP, E = P.esc; let el, st, off, timers = [];
  const q = s => el.querySelector(s), u = n => P.url(n + '.webp'), later = (f, ms) => { const t = setTimeout(f, ms); timers.push(t); return t };
  const WORD = { tarred_hemp: 'tarred hemp', bell_bronze: 'bell bronze', scrap: 'scrap iron', coins: 'coins', xp: 'practice', wicks: 'call wick', floats: 'net float' }, word = k => WORD[k] || k.replace(/_/g, ' ');
  const have = k => { const S = P.S; return S[k] != null ? S[k] : S.mats && S.mats[k] || 0 };
  const flat = g => { const L = []; for (const k in g || {}) if (k === 'mats') for (const m in g.mats) L.push({ k: m, n: g.mats[m] }); else if (typeof g[k] === 'number' && g[k]) L.push({ k, n: g[k] }); return L };
  const MAIN = { loose_ends: 'tarred_hemp', penny_gulls: 'coins', pips_whistle: 'xp', mind_the_crane: 'scrap', wrong_note: 'bell_bronze' };
  // what a material is for: short under the poster, longer in the panel
  const USE = { tarred_hemp: ['for every gear upgrade', 'Every gear upgrade needs hemp.'], coins: ['for gear and the shop', 'Upgrades and Mother Tibb both want coins.'], xp: ['for hero levels', 'Practice brings the whole team to the next level.'], scrap: ["for gear at Jory's", "Jory in the shop sells good gear for scrap."], bell_bronze: ['for gear at level 10', 'Gear past level 10 needs it.'] };
  const hint = f => { const R = window.HZFARMRULES; const k = f.rule && f.rule.id || f.id; return R && (k === 'thieves' ? R.sign : R.hint)(k) || f.rule.text };  // the hint of the gulls speaks of one gull in the fight, so here its sign
  const main = (f, s) => { const L = flat(s.give), k = MAIN[f.id]; return L.find(x => x.k === k) || L.find(x => f.reward && word(x.k) === f.reward) || L[0] || { k: 'coins', n: 0 } };
  const rest = (f, s) => flat(s.give).filter(x => x.k !== main(f, s).k);
  const at = f => f.steps.find(s => s.n === st.step[f.id]) || f.steps[0];
  const name = id => { const s = P.C.data && P.C.data.stages && P.C.data.stages[id]; return s ? `${id}, ${s.name}` : id };
  const soon = id => { const d = P.C.data; return d && d.at && d.last && !(d.at[id] <= d.at[d.last]) };
  const ch = id => +id.split('-')[0] - (/-9$/.test(id) ? 0 : 1);
  const after = id => soon(id) ? `Opens after chapter ${ch(id)}` : `Opens after ${name(id)}`;
  const star = (on, z) => `<svg width="${z}" height="${z}" viewBox="0 0 24 24"><path d="M12 1.8l3 6.500 7.100.8-5.300 4.800 1.500 7L12 17.300l-6.300 3.600 1.500-7L1.900 9.100 9 8.300z" fill="${on ? '#ffc93c' : '#2a2148'}" stroke="${on ? '#5a2c08' : '#8f83b6'}" stroke-width="1.700" stroke-linejoin="round"/></svg>`;
  const stars = (L, z) => `<span class="ga-st">${L.map(x => star(x, z)).join('')}</span>`;
  // small sign for the rule, on a round cut of the poster
  const SIGN = {
    coils: '<ellipse cx="24" cy="30" rx="17" ry="9" fill="none" stroke="#17132e" stroke-width="9"/><ellipse cx="24" cy="30" rx="17" ry="9" fill="none" stroke="#ffc93c" stroke-width="5"/><path d="M24 4v15m-6-6l6 7 6-7" fill="none" stroke="#17132e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 4v15m-6-6l6 7 6-7" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
    thieves: '<circle cx="24" cy="24" r="18" fill="#fff6dc" stroke="#17132e" stroke-width="4"/><path d="M24 24V6a18 18 0 0 1 17 23z" fill="#ff5a4e"/><path d="M24 24V11M24 24l9 5" stroke="#17132e" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="24" r="18" fill="none" stroke="#17132e" stroke-width="4"/>',
    chalk: '<ellipse cx="24" cy="31" rx="19" ry="11" fill="#ffc93c" stroke="#17132e" stroke-width="4"/><path d="M24 34V10m-8 8l8-9 8 9" fill="none" stroke="#17132e" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 34V10m-8 8l8-9 8 9" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
    crane: '<ellipse cx="24" cy="34" rx="19" ry="9" fill="#ff5a4e" stroke="#17132e" stroke-width="4"/><path d="M12 8h24v17H12z" fill="#cfd8e2" stroke="#17132e" stroke-width="4" stroke-linejoin="round"/><path d="M19 16h10" stroke="#17132e" stroke-width="4"/>',
    echo: '<path d="M24 3l6 13.500 14.500 1.500-11 10 3 14.500L24 35l-12.500 7.500 3-14.500-11-10L18 16.500z" fill="#fff" stroke="#17132e" stroke-width="4" stroke-linejoin="round"/>'
  };

  // how much is missing for the next upgrade
  function need(k) {
    const C = P.C, S = P.S; if (k === 'xp') { let b = null; for (const h of S.party) if (h && S.heroes[h]) { const i = C.heroInfo(S, h); if (!i.max && (!b || i.lv < b.lv)) b = { lv: i.lv, need: i.need - i.xp, name: i.name.split(' ')[0] } } return b ? { need: b.need, text: `${b.name} needs ${P.fmt(b.need)} for level ${b.lv + 1}.` } : null }
    if (k === 'scrap') { const L = C.scrapList(S).filter(x => x.scrap > S.scrap).sort((a, b) => a.scrap - b.scrap); if (C.scrapList(S).some(x => x.scrap <= S.scrap)) return { need: 0, text: 'You have enough for a trip to Jory.' }; return L[0] ? { need: L[0].scrap - S.scrap, text: `Jory wants ${L[0].scrap - S.scrap} more for ${/^the /i.test(L[0].name) ? '' : 'the '}${L[0].name}.` } : null }
    const f = window.HZNeed; if (!f) return null; const n = f(k); if (n.need) return { need: n.need, text: `${n.item} needs ${P.fmt(n.need)} more for level ${n.lv}.` };
    if (n.any) return { need: 0, text: 'You have enough for the next upgrade.' };
    if (k === 'bell_bronze') return { need: 0, text: 'No gear waits for it now.' }; return { need: 0, text: 'You have enough for now.' };
  }
  const runs = (n, per) => { const r = Math.ceil(n / Math.max(1, per)); return r === 1 ? 'That is 1 run.' : `That is ${r} runs.` };

  function posters() {
    q('.ga-wall').innerHTML = st.L.map((f, i) => {
      const s = at(f), m = main(f, s), n = f.open ? need(m.k) : null; return `<div class="ga-p${f.id === st.id ? ' on' : ''}${f.open ? '' : ' shut'}" data-id="${f.id}" style="--r:${[-1.6, 1.1, -.7, 1.5, -1.2][i % 5]}deg"><i class="pin"></i><div class="ga-pp"><div class="ga-pic" style="background-image:url(${u('sh_po_' + f.id)})"></div><h3>${E(f.name)}</h3>
      <div class="ga-get">${f.open ? `${P.thing(m.k, 46)}<b>${P.fmt(m.n)}</b><em>${E(word(m.k))}</em>` : `${P.ic('lock', 26)}<em class="w">${E(soon(f.after) ? 'After chapter ' + ch(f.after) : 'After ' + f.after)}</em>`}</div>${USE[m.k] ? `<div class="ga-use">${E((f.open ? '' : word(m.k) + ' ') + USE[m.k][0])}</div>` : ''}</div>${n && n.need ? `<div class="ga-note">${P.fmt(n.need)} more</div>` : ''}${f.steps.some(x => x.stars.every(Boolean)) ? '<div class="ga-stamp">Well done</div>' : ''}</div>`
    }).join('');
    for (const e of q('.ga-wall').children) P.tap(e, () => { if (st.id === e.dataset.id) return; st.id = e.dataset.id; sel() }, { sound: 'page' });
  }
  const sel = () => { for (const e of q('.ga-wall').children) e.classList.toggle('on', e.dataset.id === st.id); panel(1) };
  const cur = () => st.L.find(f => f.id === st.id) || st.L[0];
  function panel(pop) {
    const f = cur(), s = at(f), m = main(f, s), n = f.open ? need(m.k) : null, S = P.S, can = f.open && s.open, best = P.C.data && P.S.party.filter(Boolean).map(h => (S.heroes[h] || {}).lv || 1), avg = best && best.length ? best.reduce((a, b) => a + b, 0) / best.length : 1;
    const why = !f.open ? after(f.after) : s.why === 'step' ? `First win step ${s.n - 1}` : s.why ? after(s.after) : '';
    const map = !f.open && !soon(f.after), full = s.stars.every(Boolean), left = f.againLeft;
    q('.ga-panel').innerHTML = `<div class="ga-in${pop ? ' pop' : ''}"><div class="ga-hint"><svg viewBox="0 0 48 48" width="34" height="34">${SIGN[f.rule.id] || SIGN.echo}</svg><p>${E(hint(f))}</p></div>
      <div class="ga-rule"><button class="ga-eye" aria-label="How it goes" style="background-image:url(${u('sh_po_' + f.id)})"><b>Rules</b></button><div class="ga-goals">${goals(f, s)}</div></div>
      <div class="ga-steps">${f.steps.map(x => { const y = main(f, x), o = f.open && x.open; return `<div class="ga-s${x.n === s.n ? ' on' : ''}${o ? '' : ' no'}" data-n="${x.n}"><b class="lv${o && avg + 2 < x.level ? ' hot' : ''}">Level ${x.level}</b>${o ? stars(x.stars, 21) : `<span class="ga-lk">${P.ic('lock', 20)}</span>`}<div class="gv">${P.thing(y.k, 30)}<b>${P.fmt(y.n)}</b></div>${x.first ? `<div class="fi">${flat(x.first).map(z => P.thing(z.k, 24)).join('')}<span>first win</span></div>` : `<div class="fi got">${P.ic('star', 16)}<span>gift taken</span></div>`}</div>` }).join('')}</div>
      <div class="ga-act"><div class="ga-need">${why ? `<span class="wait">${P.ic('lock', 20)} ${E(why)}</span>` : n && !n.need ? `<i>${E((USE[m.k] || ['', ''])[1])}</i>` : ''}${why ? '' : n ? `${E(n.text)}${n.need ? ` <b>${runs(n.need, m.n)}</b>` : ''}` : `Also ${rest(f, s).map(x => P.fmt(x.n) + ' ' + word(x.k)).join(', ')}`}</div>
       <div class="ga-bt"><button class="btn ga-more${can && full && left > 0 ? '' : ' off'}"><span>Once more</span><small>${!can || !full ? 'needs 3 stars' : left > 0 ? `${left} of 3 left` : 'none left now'}</small></button><button class="btn big ${can || map ? 'go' : 'off'} ga-go">${map ? 'To the map' : 'Fight'}</button></div></div></div>`;
    for (const e of el.querySelectorAll('.ga-s')) P.tap(e, () => { const x = f.steps.find(y => y.n === +e.dataset.n); st.step[f.id] = x.n; posters(); panel(); if (!x.open || !f.open) { P.snd('skill_no'); P.toast(!f.open ? after(f.after) : x.why === 'step' ? `Win step ${x.n - 1} first.` : after(x.after)) } }, { sound: 'tap' });
    P.tap(q('.ga-eye'), () => card(f, s), { sound: 'page' });
    P.tap(q('.ga-go'), async () => { if (map) return P.open('map', {}); if (!can) { P.snd('skill_no'); return P.toast(why + '.') }
      const k = 'farm_' + f.id; if (!P.S.seen[k] && !f.steps.some(x => x.clears)) { if (st.busy) return; st.busy = 1; const y = await card(f, s, 1); if (!el || !st) return; st.busy = 0; if (!y) return; P.S.seen[k] = 1; P.save() }
      P.open('party', { farm: f.id, step: s.n }) }, { sound: can || map ? 'button' : null });
    P.tap(q('.ga-more'), () => { if (!can) { P.snd('skill_no'); return P.toast(why + '.') } if (!full) { P.snd('skill_no'); return P.toast('Win it with three stars. Then I bring it to you.') } if (left <= 0) { P.snd('skill_no'); return P.toast('No more until the next chapter boss. A fight always works.') } again(f.id, s.n) }, { sound: 'button' });
  }

  const goals = (f, s) => f.stars.map((t, i) => `<div>${star(s.stars[i], 20)}<span>${E(t)}</span></div>`).join('');
  // the rules on one card. It comes by itself before the first fight of a poster, and later with a touch on the round picture
  const card = (f, s, first) => P.ask({
    title: E(f.name), wide: 720, yes: first ? 'To the team' : 'Good', no: first ? 'Not now' : null,
    html: `<div class="ga-card"><div class="ga-cp" style="background-image:url(${u('sh_po_' + f.id)})"></div><div class="ga-ct"><p class="t">${E(f.text)}</p><div class="ga-ch"><svg viewBox="0 0 48 48" width="52" height="52">${SIGN[f.rule.id] || SIGN.echo}</svg><b>${E(hint(f))}</b></div><p class="r">${E(f.rule.text)}</p><div class="ga-goals">${goals(f, s)}</div></div></div>`
  });

  // the reward without a fight: the clock runs, the numbers count up
  async function again(id, n) {
    if (st.busy) return; st.busy = 1; const r = P.C.farmAgain(P.S, id, n); if (!r.ok) { st.busy = 0; return P.no(r) } P.save(); st.L = P.C.farmList(P.S); const f = st.L.find(x => x.id === id), s = f.steps.find(x => x.n === n), L = [], m = main(f, s);
    for (const k in r.mats) L.push({ k, n: r.mats[k] }); for (const k of ['scrap', 'coins', 'wicks', 'floats', 'glass']) if (r[k]) L.push({ k, n: r[k] }); if (r.xp && m.k === 'xp') L.unshift({ k: 'xp', n: r.xp }); L.sort((a, b) => (b.k === m.k) - (a.k === m.k));
    const b = P.mk('div', 'ask ga-run', P.top, `<div class="ga-rb"><div class="ga-rp" style="background-image:url(${u('sh_po_' + id)})"><i class="hand"></i></div><div class="ga-rr"><h2 class="o2">${E(f.name)}</h2><div class="ga-rl">${L.map(x => `<div class="${x.k === m.k ? 'big' : ''}">${P.thing(x.k, x.k === m.k ? 74 : 44)}<b data-n="${x.n}">0</b><span>${E(word(x.k))}</span></div>`).join('')}</div>
      <div class="ga-hs">${(r.heroes || []).map(h => { const i = P.C.heroInfo(P.S, h.id); return `<div>${P.portrait({ id: h.id, tier: i.tier, size: 58, lv: i.lv })}<em class="${h.up ? 'gold' : 'up'}">${h.up ? 'Level up' : '+' + P.fmt(h.gain)}</em></div>` }).join('')}</div>
      <div class="ga-rf"><button class="btn cl">Good</button><button class="btn go ag${r.againLeft > 0 ? '' : ' off'}">${r.againLeft > 0 ? `Once more (${r.againLeft})` : 'That was the last one'}</button></div></div></div>`);
    requestAnimationFrame(() => b.classList.add('in')); P.snd('gear_up'); const t0 = performance.now() + 420, D = 900; let tick = 0, done = 0;
    const end = () => { if (done) return; done = 1; for (const x of b.querySelectorAll('.ga-rl b')) x.textContent = P.fmt(+x.dataset.n); b.classList.add('done'); P.snd((r.heroes || []).some(h => h.up) ? 'level_up' : 'item') };
    (function run(t) { if (done || !b.isConnected) return; const k = Math.min(1, Math.max(0, (t - t0) / D)); for (const x of b.querySelectorAll('.ga-rl b')) x.textContent = P.fmt(+x.dataset.n * (1 - (1 - k) * (1 - k))); if (k > 0 && t - tick > 80) { tick = t; P.snd('point', { gain: .5 }) } if (k < 1) requestAnimationFrame(run); else end() })(performance.now()); setTimeout(end, 1700);
    const shut = f => { if (!done) return end(); b.classList.remove('in'); setTimeout(() => b.remove(), 190); st && (st.busy = 0); if (el) { posters(); panel(); P.purse(el) } f && f() };
    P.tap(b.querySelector('.cl'), () => shut(), { sound: 'tap' }); P.tap(b.querySelector('.ag'), () => r.againLeft > 0 || !done ? shut(() => again(id, n)) : P.toast('Three times for each chapter. A fight always works.'), { sound: 'button' }); b.addEventListener('click', () => { if (!done) end() }); st.run = b;
  }

  P.screen('gather', {
    need: () => ['sh_wall', 'sh_post', 'm_tarred_hemp', 'm_bell_bronze', 'm_scrap', 'm_xp', 'm_coin', 'm_wick', 'm_float'].concat(P.C.farmList(P.S).map(f => 'sh_po_' + f.id)).map(n => n + '.webp'),
    open(e, a) {
      el = e; timers = []; const F = window.HZFARMRULES, D = P.C.data && P.C.data.farm; if (F && F.fix && D) F.fix(D); st = { L: P.C.farmList(P.S), step: {} };   // fix: the levels and star goals that the fight really uses
      for (const f of st.L) { const o = f.steps.filter(s => s.open); st.step[f.id] = (o.find(s => !s.clears) || o[o.length - 1] || f.steps[0]).n } if (a.farm && a.step) st.step[a.farm] = a.step;
      const o = st.L.filter(f => f.open); st.id = a.farm && st.L.some(f => f.id === a.farm) ? a.farm : (o.find(f => { const n = need(main(f, at(f)).k); return n && n.need }) || o[o.length - 1] || st.L[0]).id;
      el.innerHTML = '<div class="ga-bg"></div><div class="ga-frame"></div><div class="ga-wall"></div><div class="abs frame ga-panel"></div>'; P.head(el, { title: 'Harbour board', money: ['coins', 'scrap', 'tarred_hemp', 'bell_bronze'] }); posters(); panel();
    },
    update() { if (!el) return; st.L = P.C.farmList(P.S); posters(); panel(); P.purse(el) },
    close() { for (const t of timers) clearTimeout(t); if (st && st.run) st.run.remove(); el = null }
  });
})();
