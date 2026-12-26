// Pip's duty list: five small jobs a day and long goals. Screen 'duty', args {tab:'day'|'long'}. Rules: duties.js
(function () {
  const P = HZP, E = P.esc; let el, tab = 'day', clock = 0, was = '', lineNo = 0, busy = 0;
  const C = () => P.C, q = s => el.querySelector(s), u = n => P.url(n + '.webp');
  const TICK = '<svg viewBox="0 0 42 42"><path d="M7 21l10 12L38 4" fill="none" stroke="#c8261c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  // a gift as a flat list: [{what, n}]
  const flat = g => { const L = []; for (const k in g || {}) if (k === 'mats') for (const m in g.mats) L.push({ what: m, n: g.mats[m] }); else if (typeof g[k] === 'number' && g[k] > 0) L.push({ what: k, n: g[k] }); return L };
  const gift = (g, z) => flat(g).map(x => `${P.thing(x.what, z)}<span>${P.fmt(x.n)}</span>`).join('');
  const SAY = {
    take: ['You did it! I had the pay ready since six this morning.', 'That one is done. I ticked it twice, to be safe.', 'Sign here. No, you do not have to. Just take it.'],
    none: ['Five jobs. I wrote them small, so they look easy.', 'New day, new list. I sharpened the pencil for it.', 'The gulls stole the first list. This one is heavier.'],
    some: ['Good start. The list looks shorter from here.', 'I tell everybody that we are nearly done.', 'Two more and I may ring the small bell.'],
    all: ['All five! I have nothing left to write. Can I come with you now?', 'Done, all of it. Otta says you may sleep. So may the list.'],
    long: ['These take longer. I wrote them in ink.', 'I count everything. Somebody has to.', 'My longest list. It goes on the back, too.'],
    longtake: ['Look! One of the long ones is done!', 'I waited weeks to tick this one.'],
    late: ['It is late. The list does not mind if you sleep.']
  };
  const FACE = { take: 'proud', none: 'calm', some: 'happy', all: 'happy', long: 'calm', longtake: 'happy', late: 'calm' };
  const wait = m => m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${Math.max(1, m)} min`;
  function mood(L) { const h = new Date().getHours(), can = L.list.some(j => j.done && !j.got) || L.gifts.some(g => g.can); if (tab === 'long') return L.goals.some(g => g.can) ? 'longtake' : 'long'; if (can) return 'take'; if (L.done >= L.list.length) return 'all'; if (h < 4 || h > 22) return 'late'; return L.done ? 'some' : 'none' }
  // his painting smiles; other feelings lie over his face, as in the story (HZ_ART.mood, made by faces.py)
  const moodOf = m => { const G = window.HZ_ART && HZ_ART.mood && HZ_ART.mood.pip; return G && G.f[FACE[m]] ? { G, f: G.f[FACE[m]] } : null };
  function pip(m) {
    const i = q('.du-pip i'), x = moodOf(m); if (!i) return; if (!x) { i.style.display = 'none'; return }
    const b = x.G.b, K = Math.min(330 / b[4], 440 / b[5]), X = (330 - b[4] * K) / 2, Y = 440 - b[5] * K;      // the painting stands in a box of 330 x 440 (contain, bottom)
    i.style.cssText = `display:block;left:${X + b[0] * K}px;top:${Y + b[1] * K}px;width:${b[2] * K}px;height:${b[3] * K}px;background-image:url("${u('em_pip_' + x.f)}")`;
  }
  function say(m, force) { const L = SAY[m], t = L[lineNo % L.length]; if (!force && was === m) return; was = m; lineNo++; const o = q('.du-say'); if (o) o.remove(); P.mk('div', 'du-say', q('.du-left'), `<b>Pip</b>${E(t)}`); pip(m) }
  function tick(on, now) { return `<span class="du-x${now ? ' now' : ''}">${on ? TICK : ''}</span>` }
  function day(L, just) {
    const rows = L.list.map(j => `<div class="du-j${j.got ? ' got' : j.done ? ' can' : ''}" data-j="${j.id}">${tick(j.done, just === j.id)}<div class="du-t"><b>${E(j.text)}</b><small>${E(j.note)}</small></div>
      <div class="du-p${j.done ? ' ok' : ''}">${j.have} / ${j.n}<span><i style="width:${j.have / j.n * 100}%"></i></span></div><div class="du-g">${gift(j.give, 26)}</div>${j.got ? '<span class="du-ok">PAID</span>' : j.done ? '<button class="btn go du-b" data-a="take">Take</button>' : '<button class="btn du-b out" data-a="go">Go</button>'}</div>`).join('');
    const N = Math.max(1, L.list.length), at = n => `calc(30px + (100% - 76px) * ${n / N})`;
    return `<div class="du-l">${rows}</div><div class="du-s"><div class="du-r"><i style="width:${Math.min(1, L.done / N) * 100}%"></i></div>${L.gifts.map((g, i) => { const F = flat(g.give); return `<div class="du-k${g.got ? ' got' : g.can ? ' can' : ''}" data-g="${i}" style="left:${at(g.at)}"><span class="c">${F.map(f => P.thing(f.what, F.length > 1 ? 30 : 38)).join('')}<b>${F.map(f => f.n).join('+')}</b></span>${g.got ? TICK : ''}<em>${g.at} jobs</em></div>` }).join('')}</div>`;
  }
  function long(L) {
    return `<div class="du-w scroll">${L.goals.map(g => `<div class="du-q${g.can ? ' can' : g.end ? ' end' : ''}" data-q="${g.id}"><div class="du-t"><b>${E(g.name)}<span class="d">${Array.from({ length: g.steps }, (_, i) => `<i class="${i < g.step ? 'on' : ''}"></i>`).join('')}</span></b><small>${E(g.text)}</small></div>
      <div class="du-p${g.end || g.can ? ' ok' : ''}">${P.fmt(g.have)} / ${P.fmt(g.n)}<span><i style="width:${Math.min(1, g.have / g.n) * 100}%"></i></span></div><div class="du-g">${g.end ? '' : gift(g.give, 26)}</div>${g.end ? '<span class="du-ok">DONE</span>' : g.can ? '<button class="btn go du-b" data-a="goal">Take</button>' : '<span></span>'}</div>`).join('')}</div>`;
  }
  const waiting = L => L.list.filter(j => j.done && !j.got).length + L.gifts.filter(g => g.can).length + L.goals.filter(g => g.can).length;
  function draw(just) {
    if (!el) return; const L = C().dutyList(P.S), a = L.list.filter(j => j.done && !j.got).length + L.gifts.filter(g => g.can).length, b = L.goals.filter(g => g.can).length, sc = q('.du-w'), y = sc ? sc.scrollTop : 0;
    q('.du-in').innerHTML = tab === 'day' ? day(L, just) : long(L); if (tab === 'long' && y) q('.du-w').scrollTop = y;
    q('.du-tabs').innerHTML = `<button class="du-tab${tab === 'day' ? ' on' : ''}" data-t="day">Today${a ? `<u>${a}</u>` : ''}</button><button class="du-tab${tab === 'long' ? ' on' : ''}" data-t="long">Long goals${b ? `<u>${b}</u>` : ''}</button>`;
    q('.du-n').textContent = tab === 'day' ? `New list in ${wait(L.left)}` : 'Every goal comes back bigger.'; q('.du-all').classList.toggle('no', waiting(L) < 2); q('.du-all').innerHTML = `Take all <small>(${waiting(L)})</small>`;
    for (const e of el.querySelectorAll('.du-tab')) P.tap(e, () => { if (tab === e.dataset.t) return; tab = e.dataset.t; draw(); say(mood(C().dutyList(P.S))) }, { sound: 'page' });
    for (const e of el.querySelectorAll('[data-j]')) { const b2 = e.querySelector('.du-b'); if (b2) P.tap(b2, () => b2.dataset.a === 'take' ? takeOne(e, () => C().dutyTake(P.S, e.dataset.j)) : go(e.dataset.j), { sound: b2.dataset.a === 'take' ? null : 'button' }) }
    for (const e of el.querySelectorAll('[data-g]')) P.tap(e, () => e.classList.contains('can') ? big(() => C().dutyGift(P.S, +e.dataset.g), 'Pip pays') : P.toast(e.classList.contains('got') ? 'You have this already.' : `Finish ${L.gifts[+e.dataset.g].at} jobs today.`), { sound: null });
    for (const e of el.querySelectorAll('[data-q]')) { const b2 = e.querySelector('.du-b'); if (b2) P.tap(b2, () => big(() => C().goalTake(P.S, e.dataset.q), 'Well done'), { sound: null }) }
    say(mood(L));
  }
  // one small pay: the coins fly up from the row
  function takeOne(row, f) {
    if (busy) return; const r = f(); if (!r.ok) return P.no(r); P.save(); P.snd('coin'); const b = P.box(row), h = q('.du-hold'), y = P.box(h), F = flat(r.out); const o = P.mk('div', 'du-fly', h, F.map(x => `${P.thing(x.what, 30)}<span>+${P.fmt(x.n)}</span>`).join('')); o.style.left = b.x - y.x + b.w - 210 + 'px'; o.style.top = b.y - y.y + 6 + 'px'; setTimeout(() => o.remove(), 820); P.purse(el); draw();
  }
  async function big(f, title) { if (busy) return; const r = f(); if (!r.ok) return P.no(r); busy = 1; P.save(); P.purse(el); draw(); await P.gain(title, flat(r.out)); busy = 0; if (el) draw() }
  async function takeAll() {
    if (busy) return; const S = P.S, sum = {}, add = r => { if (r.ok) for (const x of flat(r.out)) sum[x.what] = (sum[x.what] || 0) + x.n; return r.ok }; let L = C().dutyList(S);
    for (const j of L.list) if (j.done && !j.got) add(C().dutyTake(S, j.id)); L.gifts.forEach((g, i) => { if (g.can) add(C().dutyGift(S, i)) }); for (const g of L.goals) if (g.can) for (let n = 0; n < 9 && add(C().goalTake(S, g.id)); n++);
    const O = ['wicks', 'floats', 'glass', 'coins', 'scrap'], K = Object.keys(sum).sort((a, b) => (O.indexOf(a) + 9) % 9 - (O.indexOf(b) + 9) % 9); if (!K.length) return; busy = 1; P.save(); P.purse(el); draw(); await P.gain('Pip pays', K.map(k => ({ what: k, n: sum[k] }))); busy = 0; if (el) draw();
  }
  function go(id) { const w = window.HZDUTY.JOBS[id].go; P.open(P.has_screen(w) ? w : 'map', {}) }
  P.screen('duty', {
    need: () => ['bg_office_morning.webp', 'full_pip.webp', 'du_board.webp', ...new Set(Object.keys(FACE).map(moodOf).filter(Boolean).map(x => `em_pip_${x.f}.webp`))],
    open(e, a) {
      el = e; tab = a && a.tab || 'day'; was = ''; busy = 0; lineNo = Math.floor(Math.random() * 6); const thin = P.UW < 880, W = thin ? P.UW - 24 : Math.min(690, P.UW - 316); el.classList.toggle('thin', thin); el.classList.toggle('slim', W < 612);
      el.innerHTML = `<div class="du-bg" style="background-image:url(${u('bg_office_morning')})"></div><div class="mid540 du-hold"><div class="du-left"><div class="du-pip"><img src="${u('full_pip')}" alt=""><i style="display:none"></i></div></div>
        <button class="btn go big du-all no"></button><div class="du-bd" style="--bw:${W}px"><img src="${u('du_board')}" alt=""><div class="du-tabs"></div><div class="du-in"></div><div class="du-n"></div></div></div>`;
      P.head(el, { title: 'Duty list', money: ['coins', 'wicks', 'floats'] }); P.tap(q('.du-all'), takeAll, { sound: 'button' }); P.tap(q('.du-pip'), () => say(mood(C().dutyList(P.S)), 1), { sound: 'talk_blip_high' });
      draw(); clock = setInterval(() => { if (el && !busy) { const L = C().dutyList(P.S), n = q('.du-n'); if (n && tab === 'day') n.textContent = `New list in ${wait(L.left)}` } }, 20000);
    },
    update() { draw() }, close() { clearInterval(clock); el = null }
  });
})();
