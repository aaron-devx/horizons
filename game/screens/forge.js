// ===== screen: forge. args {uid, tab: up temper hand make jory}. It uses the drawings and small parts of bag.js (HZBAG)
(function(){
'use strict';
const P=window.HZP,B=window.HZBAG;
const SWAP='<svg class="ico" width="SS" height="SS" viewBox="0 0 48 48"><path d="M5 17h24v-9l14 13-14 13v-9H5z" transform="translate(0 -4)" fill="#ffc93c" stroke="#17132e" stroke-width="2.6" stroke-linejoin="round"/><path d="M43 33H22v-8L8 37l14 11v-8h21z" transform="translate(-1 -2)" fill="#8fd8ff" stroke="#17132e" stroke-width="2.6" stroke-linejoin="round"/></svg>',swap=s=>SWAP.replace(/SS/g,s);
const TABS=[['up','Upgrade',()=>P.ic('forge',36)],['temper','Temper',()=>P.ic('star',36)],['hand','Swap levels',()=>swap(36)],['make','Make',()=>P.ic('mats',36)],['jory','Scrap shop',()=>P.ic('scrap',36)]];
const KIND=[['','All','keep'],['weapon','Weapons','gear'],['armour','Armour','coat'],['accessory','Accessories','ring']];
const LAY=g=>['Blades','Hammers','Poles','Tools'].includes(g.family)&&!['small_oil_can','stuck_on_tuesday'].includes(g.id);
let el,a,S,C,st,L=[],vg,off,fx,busy=0,skip=0,stale=0;
const q=s=>el.querySelector(s),pct=l=>l.unit==='percent'?'%':'';
const wall=lv=>{const A=HZDATA.rules.breakthrough.at.find(x=>x>=lv);return A||HZDATA.rules.level.max};
const cost=(slot,lv,to)=>{const p={};for(let i=lv;i<to;i++){const c=C.stepPrice(slot,i);for(const k in c)p[k]=(p[k]||0)+c[k]}return p};
const have=k=>S[k]!=null&&k!=='mats'?S[k]:S.mats[k]||0,lack=p=>{for(const k in p)if(have(k)<p[k])return k;return ''};
const far=(g)=>{const w=wall(g.lv);let t=g.lv;while(t<w&&!lack(cost(g.slot,g.lv,t+1)))t++;return t};
const G=()=>st.uid?C.gearInfo(S,st.uid):null;

// ---------- fire behind the item, sparks before it
function fire(){const c1=q('.forge-c1'),c2=q('.forge-c2'),x1=c1.getContext('2d'),x2=c2.getContext('2d'),spr=(a,b)=>{const v=document.createElement('canvas');v.width=v.height=64;const x=v.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,a);g.addColorStop(.35,b);g.addColorStop(1,'rgba(200,40,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return v};
 const HOT=spr('rgba(255,250,200,.95)','rgba(255,190,70,.6)'),RED=spr('rgba(255,170,60,.8)','rgba(240,90,20,.42)'),F=[],K=[];const TG=[['#ff6a16',.8,[[42,150,34,1],[88,196,40,2],[140,206,42,3],[194,158,34,4]]],['#ffb838',.85,[[26,104,24,5],[64,158,32,6],[116,182,36,7],[166,150,32,8],[208,108,22,9]]],['#fff2b0',.85,[[50,100,22,10],[92,132,26,11],[138,124,26,12],[182,94,22,13]]]];let on=1,t0=0,acc=0,raf=0,boost=0;
 for(let i=0;i<34;i++)F.push({t:Math.random()});const born=f=>{f.x=(Math.random()+Math.random()-1)*88;f.s=.65+Math.random()*.7;f.t=0;f.r=26+Math.random()*30;f.w=Math.random()*6};F.forEach(f=>{const t=f.t;born(f);f.t=t});
 const spark=(x,y,v,n)=>{for(let i=0;i<n;i++){const an=-Math.PI*(.06+.88*Math.random()),u=v*(.35+Math.random()*.9);K.push({x,y,vx:Math.cos(an)*u,vy:Math.sin(an)*u*.95,t:0,l:.45+Math.random()*.7,g:1,w:1+Math.random()*2.2,c:Math.random()>.5?'#fff3b8':'#ffb648'})}};
 const loop=t=>{raf=0;if(!on)return;raf=requestAnimationFrame(loop);const dt=Math.min(.05,(t-(t0||t))/1000);acc+=dt;t0=t;if(!K.some(k=>k.g)&&acc<.03)return;const d=acc;acc=0;boost*=.93;
  x1.setTransform(.5,0,0,.5,0,0);x1.clearRect(0,0,240,240);x1.globalCompositeOperation='source-over';const T=t/1000;for(const [cl,al,L] of TG){x1.fillStyle=cl;x1.globalAlpha=al;for(const [x,h,w,p] of L){const hh=h*(.86+.14*Math.sin(T*5.1+p*3)+.07*Math.sin(T*11+p))*(1+Math.min(.35,boost*.09)),k=Math.sin(T*3.1+p*2)*.7,y=244;x1.beginPath();x1.moveTo(x-w,y);x1.bezierCurveTo(x-w*1.15,y-hh*.42,x-w*.1+k*4,y-hh*.46,x+k*w*.5,y-hh);x1.bezierCurveTo(x+k*w*.55+w*.35,y-hh*.66,x+w*1.2,y-hh*.42,x+w,y);x1.fill()}}
  x1.globalCompositeOperation='lighter';for(const f of F){f.t+=d*f.s*(1+boost);if(f.t>=1)born(f);const y=232-f.t*(150+f.r*1.3)*(1+boost*.15),k=Math.sin(Math.min(1,f.t*1.15)*Math.PI),r=f.r*(1.25-f.t*.75);x1.globalAlpha=k*.4;x1.drawImage(f.t<.42?HOT:RED,120+f.x*(1-f.t*.55)+Math.sin(f.w+f.t*7)*7-r,y-r*1.7,r*2,r*3.1)}x1.globalAlpha=1;
  if(Math.random()<d*7)K.push({x:300+(Math.random()-.5)*190,y:300-Math.random()*50,vx:(Math.random()-.5)*46,vy:-70-Math.random()*90,t:0,l:1.2+Math.random()*1.3,g:0,w:1.1+Math.random()*1.3,c:Math.random()>.5?'#ffe28a':'#ff9a3a'});
  x2.clearRect(0,0,600,470);x2.lineCap='round';for(let i=K.length;i--;){const k=K[i];k.t+=d;if(k.t>k.l){K.splice(i,1);continue}if(k.g)k.vy+=900*d;else k.vx+=(Math.random()-.5)*9;k.x+=k.vx*d;k.y+=k.vy*d;x2.globalAlpha=Math.min(1,(1-k.t/k.l)*1.8);x2.strokeStyle=k.c;x2.lineWidth=k.w;x2.beginPath();x2.moveTo(k.x,k.y);x2.lineTo(k.x-k.vx*(k.g?.028:.06),k.y-k.vy*(k.g?.028:.06));x2.stroke()}x2.globalAlpha=1};
 raf=requestAnimationFrame(loop);return{hit(n){spark(300,298,560,n);boost=5},stop(){on=0;cancelAnimationFrame(raf)}}}

// ---------- the hammer. n blows; a tap ends it at once
async function strike(n,big){const it=q('.forge-it'),hm=q('.forge-hm'),fl=q('.forge-fl');if(!it||busy)return;busy=1;skip=0;el.classList.add('forge-busy');const quick=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
 for(let i=0;i<n&&!skip&&!quick;i++){const last=i===n-1,d=big?520:380;hm.style.opacity=1;P.snd('swing_heavy',{gain:.7});
  const m=hm.animate([{transform:'rotate(28deg)',easing:'cubic-bezier(.6,0,.9,.5)'},{transform:'rotate(38deg)',offset:.3,easing:'cubic-bezier(.7,0,1,.6)'},{transform:'rotate(-66deg)',offset:.62,easing:'cubic-bezier(0,.6,.4,1)'},{transform:'rotate(-52deg)',offset:.72},{transform:'rotate(28deg)'}],{duration:d});
  await nap(d*.62);if(!el)return;if(skip){m.cancel();break}P.snd('hit_hammers');P.snd('mat_iron');fx.hit(last?(big?90:56):30);
  it.animate([{transform:'translateY(5px) scale(1.04,.93)'},{transform:'translateY(-7px) scale(.98,1.04)',offset:.5},{transform:'none'}],{duration:210});q('.forge-sc').animate([{transform:'translate(0,5px)'},{transform:'translate(-3px,-3px)',offset:.4},{transform:'none'}],{duration:180});fl.animate([{opacity:last?1:.6,transform:'scale(.7)'},{opacity:0,transform:'scale(1.35)'}],{duration:last?420:230});await nap(d*.38)}
 if(!el)return;hm.style.opacity=0;if(skip||quick)fx.hit(40);el.classList.remove('forge-busy');busy=0}
const nap=ms=>new Promise(r=>{const t=performance.now(),f=()=>{if(skip||!el||performance.now()-t>=ms)r();else setTimeout(f,16)};f()});
// numbers run up
function run(root){for(const b of root.querySelectorAll('[data-from]')){const x=+b.dataset.from,y=+b.dataset.to,u=b.dataset.u||'',dec=(x%1||y%1)?1:0,t0=performance.now();b.classList.add('forge-new');const f=()=>{const k=Math.min(1,(performance.now()-t0)/520),e=1-Math.pow(1-k,3);b.textContent=(k===1?y:(x+(y-x)*e).toFixed(dec))+u;if(k<1&&b.isConnected)requestAnimationFrame(f)};f()}}
function pop(t){const e=P.mk('div','forge-pop o2',q('.forge-sc'),t);setTimeout(()=>e.remove(),1500)}

// ---------- a big moment over everything
function moment(o){return new Promise(r=>{const g=o.g,m=P.mk('div','forge-mo '+(o.cl||''),el,`${B.rays(g.tier)}<div class="forge-mw"><i class="forge-ring"></i><i class="forge-ring r2"></i>${B.img(g.id,'forge-mi')}</div><div class="forge-mt"><h2 class="o2">${o.title}</h2>${o.sub?`<p class="s">${o.sub}</p>`:''}${o.html||''}<p class="go">Tap to go on</p></div>`);
 requestAnimationFrame(()=>m.classList.add('in'));P.snd(o.snd||'level_up');setTimeout(()=>run(m),320);let ok=0;setTimeout(()=>ok=1,450);m.addEventListener('click',()=>{if(!ok)return;ok=0;P.snd('tap');m.classList.remove('in');setTimeout(()=>{m.remove();r()},200)})})}
const twoRows=(b,c)=>`<div class="forge-mr">${b.map((l,i)=>`<div>${B.stat(l.stat,30)}<span>${P.esc(l.name)}</span><b>${B.val(l)}</b>${B.arrow(1)}<b class="up" data-from="${l.now}" data-to="${c[i].now}" data-u="${pct(l)}">${B.val(c[i])}</b></div>`).join('')}</div>`;

// ---------- signs on the left
function rail(){const o=C.hints(S).open,r=q('.bag-rail');r.innerHTML=`<i class="bag-ln" style="left:22px"></i><i class="bag-ln" style="left:68px"></i>`+TABS.map(t=>{const shut=t[0]==='make'?!o.forge:t[0]==='jory'?!o.shop:!o.bag;return `<div class="sign bag-tab forge-tab${st.tab===t[0]?' on':''}${shut?' shut':''}" data-k="${t[0]}">${t[2]()}<span>${t[1]}</span>${shut?`<i class="forge-lk">${P.ic('lock',26)}</i>`:t[0]==='make'&&C.hints(S).forge?'<i class="dot"></i>':''}</div>`}).join('');
 for(const e of r.querySelectorAll('.bag-tab'))P.tap(e,()=>{if(busy)return;if(st.tab===e.dataset.k)return;st.tab=a.tab=e.dataset.k;st.b=0;st.side='b';st.n=1;all()},{sound:'page'})}
// ---------- the row of pieces below
function list(){if(st.tab==='make')return C.forgeList(S);if(st.tab==='jory')return C.scrapList(S);const g=st.uid&&C.gearInfo(S,st.uid),hand=st.tab==='hand'&&g;
 let l=C.gearList(S,hand&&st.side==='b'?{slot:g.slot}:{});if(!(hand&&st.side==='b')&&st.k)l=l.filter(x=>x.slot===st.k);if(hand&&st.side==='b')l=l.filter(x=>x.uid!==st.uid).sort((x,y)=>y.lv-x.lv||y.worth-x.worth);
 else{const T={SSR:3,SR:2,S:1},w=x=>(x.by?S.party.includes(x.by)?200:100:0)+T[x.tier]*10+x.lv/10;l.sort((x,y)=>w(y)-w(x)||y.worth-x.worth)}return l}
const picked=()=>st.tab==='make'||st.tab==='jory'?st.id:st.tab==='hand'&&st.side==='b'?st.b:st.uid;
function strip(keep){const s=q('.forge-row'),k=q('.forge-kd'),x=s.scrollLeft,free=st.tab==='make'||st.tab==='jory'||st.tab==='hand'&&st.side==='b';k.style.display=free?'none':'';s.style.left=free?'0':'74px';k.innerHTML=P.ic(KIND.find(y=>y[0]===st.k)[2],30)+`<span>${KIND.find(y=>y[0]===st.k)[1].slice(0,7).replace('Accesso','Rings')}</span>`;
 if(!L.length){s.onscroll=null;s.innerHTML=`<p class="forge-none o2">${st.tab==='jory'?'Jory has nothing that you lack.':st.tab==='hand'?'No second piece of this kind.':'Nothing of this kind.'}</p>`;vg=null;return}
 const on=picked();vg=B.grid({el:s,row:1,cols:1,n:L.length,size:72,gap:10,html:i=>{const y=L[i],me=(y.uid||y.id)===picked();return `<div class="${y.can===false&&!y.uid?'forge-cant':''}">`+B.slot({id:y.id,tier:y.tier||'SR',slot:y.slot,lv:y.lv,temper:y.temper,by:y.by,uid:y.uid,size:72,on:me})+(y.scrap&&!y.uid?`<span class="forge-pr o">${P.ic('scrap',16)}${y.scrap}</span>`:y.own?`<span class="forge-pr o">x${y.own}</span>`:'')+'</div>'}});
 if(keep){s.scrollLeft=x;vg.draw()}else{const i=L.findIndex(y=>(y.uid||y.id)===on);if(i>2)vg.to(i)}}
function tapRow(e){const k=e.target.closest('.bag-c');if(!k||busy)return;const y=L[+k.dataset.i];P.wake();P.snd('tap');if(st.tab==='make'||st.tab==='jory')st.id=y.id;else if(st.tab==='hand'&&st.side==='b')st.b=y.uid;else{st.uid=a.uid=y.uid;st.b=0;if(st.tab==='hand')st.side='b';if(y.isNew){C.markSeen(S,'item',y.uid);P.save()}}st.n=1;if(st.tab==='hand')all();else{strip(1);scene(1);panel()}}

// ---------- the item on the anvil
function scene(drop){const b=q('.forge-ib');let g=null;if(st.tab==='make'||st.tab==='jory')g=st.id?C.itemInfo(st.id,1,0):null;else g=G();if(!g){b.innerHTML='';return}
 if(st.tab==='hand'){const h=st.b&&C.gearInfo(S,st.b);b.innerHTML=`<div class="forge-two"><div class="forge-h a">${B.img(g.id)}<b class="o">Lv ${g.lv}</b></div><div class="forge-sw">${swap(58)}</div><div class="forge-h b">${h?B.img(h.id)+`<b class="o">Lv ${h.lv}</b>`:'<span>?</span>'}</div></div>`;return}
 b.innerHTML=`<div class="forge-it ${LAY(g)?'lay':''}${st.tab==='make'&&!g.uid?' ghost':''}">${B.img(g.id)}</div>`;if(drop)b.firstChild.animate([{transform:'translateY(-34px)',opacity:0},{transform:'translateY(4px)',opacity:1,offset:.7},{transform:'none'}],{duration:240,easing:'ease-in'})}

// ---------- the right board
const top=(g,x)=>`<div class="bag-l1">${P.tier(g.tier)}<span>${B.kind(g)}</span>${st.tab==='up'?B.stars(g.temper,18):''}${x||''}${g.by&&P.face(g.by)?`<img class="forge-by" src="${P.face(g.by)}" alt="">`:''}</div><div class="forge-nm"><h2 class="o2${g.name.length>15?' long':''}">${P.esc(g.name)}</h2></div>`;
const line=(l,m)=>`<div class="forge-st">${B.stat(l.stat,26)}<span>${P.esc(l.name)}</span><b>${B.val(l)}</b>${!m?'':m.now===l.now&&st.tab==='temper'?`<i class="forge-pc">${Math.round(HZDATA.rules.temper.perStep[G().tier]*100)}% better</i>`:B.arrow(m.now>l.now?1:m.now<l.now?-1:0)+`<b class="${m.now>l.now?'up':m.now<l.now?'bad':''}">${B.val(m)}</b>`}</div>`;
// what the change means for the hero who wears it. Tried on a copy of the game
const wearer=(g,lv,tp)=>{if(!g.by)return '<div class="forge-who no">Nobody wears it yet.</div>';let x,y;try{const c=JSON.parse(C.save(S)),b=c.bag.find(q=>q.uid===g.uid);x=C.heroInfo(S,g.by).power;b.lv=lv;b.temper=tp;y=C.heroInfo(c,g.by).power}catch(e){return ''}return `<div class="forge-who">${P.face(g.by)?`<img src="${P.face(g.by)}" alt="">`:''}<span>Power of ${P.esc(B.name(g.by))}</span><b>${P.fmt(x)}</b>${B.arrow(y-x)}<b class="${y>x?'up':''}">${P.fmt(y)}</b></div>`};
const pay=p=>`<div class="forge-pay">${Object.keys(p).map(k=>{const ok=have(k)>=p[k];return `<div class="forge-p">${`<div class="it ${/bronze|wax|glass$|frost|lodestone/.test(k)?'sr':'s'} mat" style="width:62px;height:62px"><i class="itb"></i><i class="itf"></i><i class="itr"></i><span class="itg">${B.thing(k,48)}</span></div>`}<div><span>${P.nameOf(k)}</span><b class="${ok?'up':'bad'}">${P.fmt(p[k])}</b><i>/ ${P.fmt(have(k))}</i></div></div>`}).join('')}</div>`;
const need=k=>k==='coins'?'coins':k==='scrap'?'scrap iron':P.nameOf(k).toLowerCase();
const where=k=>{const o=C.hints(S).open,m=C.MATS.findIndex(p=>p.includes(k));if(k==='coins'||m>=0&&C.MATS[m][0]===k)return o.farm?['Gather some','gather']:['To the map','map'];return['To the map','map']};
function shut(k){return `<div class="forge-shut">${P.ic('lock',62)}<h3 class="o2">Not your anvil yet</h3><p>${B.after(k)} Keep your hammer warm.</p><button class="btn go map">To the map</button></div>`}
function panel(count){const p=q('.forge-pn'),o=C.hints(S).open,t=st.tab;p.className='frame plain bag-det forge-pn t-'+t;const need=t==='make'?'forge':t==='jory'?'shop':'bag';
 if(!o[need]&&t!=='make'&&t!=='jory'){p.innerHTML=shut(need);P.tap(p.querySelector('.map'),()=>P.open('map'));return}
 ({up,temper,hand,make,jory})[t](p,o);if(count)run(p)}
const none=p=>{p.innerHTML=`<div class="forge-shut">${P.ic('gear',62)}<h3 class="o2">The anvil waits</h3><p>Choose a piece from the row below.</p></div>`};
// --- upgrade
function up(p){const g=G();if(!g)return none(p);if(g.max){p.innerHTML=`<div class="forge-in scroll">${top(g)}<div class="forge-top o2">Level ${g.lv}<small>The highest level. The anvil takes its hat off.</small></div>${g.lines.map(l=>line(l)).join('')}${B.trait(g)}</div>`;return}
 if(g.breakNext)return wallPanel(p,g);
 const w=wall(g.lv),f=far(g),base=w===60?51:w-9;st.n=Math.max(1,Math.min(st.n,w-g.lv));
 p.innerHTML=`<div class="forge-in">${top(g)}<div class="forge-lv"><button class="sign forge-pm mi" aria-label="Less"><svg width="24" height="24"><path d="M4 12h16" stroke="#fbf1dc" stroke-width="5" stroke-linecap="round"/></svg></button><div class="o2"><small>Lv</small>${g.lv}${B.arrow(1)}<b class="up to"></b></div><button class="sign forge-pm pl" aria-label="More"><svg width="24" height="24"><path d="M4 12h16M12 4v16" stroke="#fbf1dc" stroke-width="5" stroke-linecap="round"/></svg></button></div>
 <div class="forge-br"><div class="tk">${'<i></i>'.repeat(10)}</div><span>${w<60?'Wall at '+w:'Top at 60'}</span><button class="bag-chip mx">Max</button></div><div class="forge-ls"></div></div><div class="rope"></div><div class="forge-pb"></div><div class="bag-bt"><button class="btn go big yes"></button></div>`;
 // + and - stay in the page while the finger holds them: only the numbers are drawn again
 const e=k=>p.querySelector(k),tk=p.querySelectorAll('.tk i');let lk='';
 const draw=()=>{const to=g.lv+st.n,pr=cost(g.slot,g.lv,to),m=C.itemInfo(g.id,to,g.temper);lk=lack(pr);e('.to').textContent=to;e('.mi').classList.toggle('off',st.n<2);e('.pl').classList.toggle('off',to>=w);tk.forEach((t,i)=>{const v=base+i;t.className=v<=g.lv?'a':v<=to?'b':''});e('.forge-ls').innerHTML=g.lines.map((l,i)=>line(l,m.lines[i])).join('')+wearer(g,to,g.temper);e('.forge-pb').innerHTML=pay(pr);const y=e('.yes');y.textContent=lk?where(lk)[0]:st.n>1?`Upgrade x${st.n}`:'Upgrade';y.classList.toggle('off',!!lk)};draw();
 const set=n=>{const v=Math.max(1,Math.min(w-g.lv,n));if(v!==st.n){st.n=v;draw()}};
 P.hold(e('.pl'),()=>set(st.n+1));P.hold(e('.mi'),()=>set(st.n-1));P.tap(e('.mx'),()=>{set(Math.max(1,f-g.lv))});
 P.tap(e('.yes'),()=>{if(lk){P.toast(`Not enough ${need(lk)}.`);const z=where(lk);return P.open(z[1])}doUp(g,g.lv+st.n)},{sound:'button'})}
async function doUp(g,to){if(busy)return;const r=C.levelUp(S,g.uid,to-g.lv);if(!r.ok)return P.no(r);P.save();await strike(r.steps>4?3:r.steps>1?2:1);if(!el)return;P.snd('level_up');pop(`Level ${r.to}`);st.n=1;all(1);counted(r.before,r.after)}
// the first number of each line runs from the old value to the new one
function counted(b,c){const R=el.querySelectorAll('.forge-st');b.forEach((l,i)=>{const e=R[i]&&R[i].querySelector('b');if(e){e.dataset.from=l.now;e.dataset.to=c[i].now;e.dataset.u=pct(l)}});run(q('.forge-pn'))}
// --- the wall at 10, 20, 30, 40, 50
function wallPanel(p,g){const m=C.itemInfo(g.id,g.lv+1,g.temper),lk=lack(g.price),t=Math.min(60,g.lv+10);
 p.innerHTML=`<div class="forge-in">${top(g)}<div class="forge-wall"><h3 class="o2">Breakthrough</h3><div class="o2"><small>Lv</small>${g.lv}${B.arrow(1)}<b class="gold">${g.lv+1}</b></div><p>Opens the levels up to <b>${t}</b>.</p></div><div class="forge-ls">${g.lines.map((l,i)=>line(l,m.lines[i])).join('')}${wearer(g,g.lv+1,g.temper)}</div></div><div class="rope"></div>${pay(g.price)}<div class="bag-bt"><button class="btn go big yes${lk?' off':''}">${lk?where(lk)[0]:'Break through'}</button></div>`;
 P.tap(p.querySelector('.yes'),async()=>{if(busy)return;if(lk){P.toast(`Not enough ${need(lk)}.`);return P.open(where(lk)[1])}const r=C.breakthrough(S,g.uid);if(!r.ok)return P.no(r);P.save();await strike(3,1);if(!el)return;all(1);await moment({g,cl:'wall',title:'Breakthrough!',sub:`Level <b data-from="${r.from}" data-to="${r.to}">${r.from}</b>. The way to level ${Math.min(60,r.opensTo)} is open.`,html:twoRows(r.before,r.after),snd:'star_3'})},{sound:'button'})}
// --- temper: five stars
function temper(p){const g=G();if(!g)return none(p);const n=g.temperNext;
 const big=`<div class="forge-hx">${[0,1,2,3,4].map(i=>B.hex(i<g.temper,36,i===g.temper?'nx':'')).join('')}</div>`;
 if(!n){p.innerHTML=`<div class="forge-in scroll">${top(g)}${big}<div class="forge-top o2" style="font-size:25px">Five stars<small>There is nothing left to prove.</small></div><div class="forge-ls">${g.lines.map(l=>line(l)).join('')}</div>${B.trait(g)}</div>`;B.more(p.querySelector('.forge-in'));return}
 const m=C.itemInfo(g.id,g.lv,g.temper+1),c=n.copy&&C.gearInfo(S,n.copy),cp=S.bag.filter(b=>b.id===g.id&&b.uid!==g.uid).length;let how=st.how;if(how==='copy'&&!c)how='';if(how==='scrap'&&S.scrap<n.scrap)how='';how=how||(c?'copy':'scrap');const ok=how==='copy'?!!c:S.scrap>=n.scrap;
 p.innerHTML=`<div class="forge-in scroll">${top(g)}${big}<div class="forge-ls">${g.lines.map((l,i)=>line(l,m.lines[i])).join('')}</div>${B.trait(g)}</div>
 <div class="forge-ch"><button class="forge-o${how==='copy'?' on':''}${c?'':' no'}" data-h="copy">${B.slot({id:g.id,tier:g.tier,slot:g.slot,size:54,noTier:1})}<span>Second piece<b class="${c?'up':'bad'}">${c?`Lv ${c.lv}`:cp?'in use':'none'}</b></span></button><button class="forge-o${how==='scrap'?' on':''}${S.scrap>=n.scrap?'':' no'}" data-h="scrap">${B.thing('scrap',50)}<span>Scrap iron<b class="${S.scrap>=n.scrap?'up':'bad'}">${n.scrap}<i>/ ${P.fmt(S.scrap)}</i></b></span></button></div>
 <div class="bag-bt"><button class="btn go big yes${ok?'':' off'}">Temper</button></div>`;
 B.more(p.querySelector('.forge-in'));for(const e of p.querySelectorAll('.forge-o'))P.tap(e,()=>{const h=e.dataset.h;if(h==='copy'&&!c)return P.toast(cp?'The other piece is worn or locked.':'You need a second piece of the same kind.');if(h==='scrap'&&S.scrap<n.scrap)return P.toast(`${n.scrap-S.scrap} scrap iron is missing.`);st.how=h;temper(p)});
 P.tap(p.querySelector('.yes'),async()=>{if(busy)return;if(!ok){P.snd('skill_no');return P.toast(`You need a second piece, or ${n.scrap} scrap iron.`)}
  if(how==='copy'&&!await P.ask({title:'Melt the second piece?',html:`<div class="bag-ask">${B.slot({id:c.id,tier:c.tier,slot:c.slot,lv:c.lv,temper:c.temper,size:84})}${B.arrow(1)}<div>${B.hex(1,54)}</div></div>It gives one star.${c.lv>1||g.lv>1?` Level ${Math.max(c.lv,g.lv)} stays.`:''}${c.temper?` Its own ${c.temper===1?'star is':c.temper+' stars are'} lost.`:''}`,yes:'Melt it',no:'Not yet'}))return;
  const r=C.temper(S,g.uid,how);if(!r.ok)return P.no(r);P.save();await strike(2);if(!el)return;all(1);const e=el.querySelectorAll('.forge-hx svg')[r.temper-1];if(e)e.animate([{transform:'scale(3.4) rotate(-40deg)',opacity:0},{transform:'scale(.8)',opacity:1,offset:.7},{transform:'none'}],{duration:380,easing:'ease-in'});P.snd('star_'+Math.min(3,r.temper));counted(r.before,r.after);
  if(r.temper>=HZDATA.rules.temper.steps){const z=G();await moment({g:z,cl:'full',title:'Five stars',sub:z.trait?`${P.esc(z.trait.name)} has its full strength.`:z.effect?'Its effect has its full strength.':'An old friend now.',html:B.trait(z),snd:'star_3'})}else pop(`Star ${r.temper}`)},{sound:'button'})}
// --- hand over: levels change places
function hand(p){const g=G();if(!g)return none(p);const h=st.b&&C.gearInfo(S,st.b),A=h&&C.itemInfo(g.id,h.lv,g.temper),Z=h&&C.itemInfo(h.id,g.lv,h.temper);
 const box=(x,y,s)=>`<div class="forge-hb${st.side===s?' on':''}" data-s="${s}">${x?B.slot({id:x.id,tier:x.tier,slot:x.slot,by:x.by,size:74}):`<div class="bag-no" style="width:74px;height:74px">${P.ic('plus',34)}</div>`}<div><h4>${x?P.esc(x.name):'Choose a piece'}</h4>${x?(y?`<p>Lv ${x.lv}${B.arrow(y.lv-x.lv)}<b class="${y.lv>x.lv?'up':y.lv<x.lv?'bad':''}">${y.lv}</b></p>${x.lines.map((l,i)=>`<span>${B.stat(l.stat,19)}${B.val(l)}<em>›</em><b class="${y.lines[i].now>l.now?'up':y.lines[i].now<l.now?'bad':''}">${B.val(y.lines[i])}</b></span>`).join('')}`:`<p>Lv ${x.lv}</p>`):`<p class="q">From the row below. It must be the same kind of place.</p>`}</div></div>`;
 p.innerHTML=`<div class="forge-in"><h2 class="o2 forge-ht">Levels change places</h2>${box(g,A,'a')}<div class="forge-mid">${swap(40)}</div>${box(h,Z,'b')}<p class="forge-la c">Free, and always possible. Stars stay where they are.</p></div><div class="bag-bt"><button class="btn go big yes${h&&h.lv!==g.lv?'':' off'}">Change places</button></div>`;
 for(const e of p.querySelectorAll('.forge-hb'))P.tap(e,()=>{st.side=e.dataset.s;all()});
 P.tap(p.querySelector('.yes'),async()=>{if(busy)return;if(!h){P.snd('skill_no');return P.toast('Choose the second piece first.')}if(h.lv===g.lv)return P.toast('Both have the same level.');const r=C.handOver(S,g.uid,h.uid);if(!r.ok)return r.why==='slot'?P.toast('Both must be of the same kind.'):P.no(r);P.save();busy=1;P.snd('gear_up');
  const x=q('.forge-h.a'),y=q('.forge-h.b'),t=q('.forge-sw'),o={duration:520,easing:'ease-in-out'};x.querySelector('b').animate([{transform:'none'},{transform:'translate(100px,-70px) scale(1.4)',offset:.5},{transform:'translate(204px,0)'}],o);y.querySelector('b').animate([{transform:'none'},{transform:'translate(-100px,60px) scale(1.4)',offset:.5},{transform:'translate(-204px,0)'}],o);t.animate([{transform:'rotate(0)'},{transform:'rotate(180deg)'}],o);await P.wait(500);busy=0;if(!el)return;fx.hit(50);P.snd('level_up');all(1)},{sound:'button'})}
// --- make a new piece
function make(p,o){const x=L.find(y=>y.id===st.id);if(!x){p.innerHTML=shut('forge');P.tap(p.querySelector('.map'),()=>P.open('map'));return}const g=C.itemInfo(x.id,1,0),lk=lack(x.price);
 p.innerHTML=`<div class="forge-in scroll">${top(g,x.own?`<b class="o2 forge-ow">You have ${x.own}</b>`:'<b class="o2 forge-ow gold">New for you</b>')}<div class="forge-ls">${B.rows(g)}</div>${B.trait(g)}<p class="bag-story">${P.esc(g.story)}</p></div><div class="rope"></div>${pay(x.price)}<div class="bag-bt"><button class="btn go big yes${!o.forge||lk?' off':''}">${!o.forge?B.after('forge').replace('.',''):lk?where(lk)[0]:'Make it'}</button></div>`;B.more(p.querySelector('.forge-in'));
 P.tap(p.querySelector('.yes'),async()=>{if(busy)return;if(!o.forge){P.snd('skill_no');return P.toast('The big fire '+B.after('forge').toLowerCase())}if(lk){P.toast(`Not enough ${need(lk)}.`);return P.open(where(lk)[1])}
  if(x.own&&!await P.ask({title:'One more?',text:`You have ${x.own} of these. A second piece can give the first one a star.`,yes:'Make it',no:'Not now'}))return;
  const r=C.forge(S,x.id);if(!r.ok)return P.no(r);P.save();await strike(3);if(!el)return;all(1);await moment({g,title:P.esc(g.name),sub:'Fresh from the anvil. Careful, it is hot.',html:B.trait(g),snd:'item'})},{sound:'button'})}
// --- Jory's corner: missing pieces for scrap
function jory(p,o){const x=L.find(y=>y.id===st.id);if(!x){p.innerHTML=o.shop?`<div class="forge-shut">${P.ic('scrap',62)}<h3 class="o2">Jory shrugs</h3><p>You have every piece that he knows of. He takes it well. He takes everything.</p><button class="btn go tobag">To the bag</button></div>`:shut('shop');const b=p.querySelector('.map');if(b)P.tap(b,()=>P.open('map'));const z=p.querySelector('.tobag');if(z)P.tap(z,()=>P.open('bag',{}));return}const g=C.itemInfo(x.id,1,0),ok=S.scrap>=x.scrap;
 p.innerHTML=`<div class="forge-in scroll">${top(g,'<b class="o2 forge-ow">Missing</b>')}<div class="forge-ls">${B.rows(g)}</div>${B.trait(g)}<p class="bag-story">${P.esc(g.story)}</p></div><div class="rope"></div>${pay({scrap:x.scrap})}<div class="bag-bt"><button class="btn go big yes${!o.shop||!ok?' off':''}">${!o.shop?B.after('shop').replace('.',''):ok?'Take it':`${P.fmt(x.scrap-S.scrap)} scrap short`}</button></div>`;B.more(p.querySelector('.forge-in'));
 P.tap(p.querySelector('.yes'),async()=>{if(busy)return;if(!o.shop){P.snd('skill_no');return P.toast("Jory's corner "+B.after('shop').toLowerCase())}if(!ok){P.snd('skill_no');return P.toast('Spare gear in the bag becomes scrap.')}
  if(!await P.ask({title:`${P.esc(g.name)}?`,html:`<div class="bag-ask"><div>${B.thing('scrap',52)}<b>${x.scrap}</b></div>${B.arrow(1)}${B.slot({id:g.id,tier:g.tier,slot:g.slot,size:84})}</div>Jory asks no questions. You keep ${P.fmt(S.scrap-x.scrap)} scrap iron.`,yes:'Take it',no:'Not now'}))return;
  const r=C.buyWithScrap(S,x.id);if(!r.ok)return P.no(r);P.save();st.id='';all(1);await moment({g,title:P.esc(g.name),sub:'Jory never saw you here.',html:B.trait(g),snd:'item'})},{sound:'button'})}

function all(keep){L=list();const T=st.tab;if(T==='make'||T==='jory'){if(!L.some(x=>x.id===st.id)){const f=L.find(x=>x.can)||L[0];st.id=f?f.id:''}}else if(!st.uid||!S.bag.some(b=>b.uid===st.uid)){const l=T==='hand'&&st.side==='b'?C.gearList(S):L;st.uid=l.length?l[0].uid:0;if(T==='hand')L=list()}
 if(T==='hand'&&st.b&&!S.bag.some(b=>b.uid===st.b))st.b=0;rail();strip(keep);scene();panel();q('.forge-say').innerHTML=T==='jory'&&L.length?'<b>Jory</b> It fell off a ship. Several times.':'';q('.forge-say').classList.toggle('on',T==='jory'&&!!L.length)}
function place(){const w=P.UW,pw=Math.max(326,Math.min(400,w*.325)),l=128+P.safe.l,r=w-pw-26-P.safe.r;el.style.setProperty('--cx',(l+r)/2+'px')}
P.screen('forge',{need:()=>['i_forge.webp','k_wood.webp'],
 open(e,ar){if(el){bye();stale=1}el=e;a=ar;S=P.S;C=P.C;busy=0;L=[];const t={upgrade:'up',level:'up',scrap:'jory',forge:'make'}[ar.tab]||ar.tab;st={tab:TABS.some(x=>x[0]===t)?t:'up',uid:ar.uid||0,b:0,side:'b',n:1,k:'',id:ar.id||'',how:''};
  el.innerHTML=`<div class="forge-sc"><div class="forge-bg" style="background-image:url(${P.url('i_forge.webp')})"></div><canvas class="forge-c1" width="120" height="120"></canvas><div class="forge-ib"></div><i class="forge-fl"></i><div class="forge-hm">${B.thing('forge_hammer',190)}</div><canvas class="forge-c2" width="600" height="470"></canvas><div class="forge-say"></div></div><div class="forge-dk"></div><div class="bag-rail forge-rail"></div><div class="forge-strip"><button class="sign forge-kd"></button><div class="forge-row scroll"></div></div><div class="frame plain bag-det forge-pn"></div>`;
  place();P.head(el,{title:'Forge',money:['coins','scrap']});fx=fire();q('.forge-row').addEventListener('click',tapRow);P.tap(q('.forge-kd'),()=>{if(busy)return;const i=KIND.findIndex(k=>k[0]===st.k);st.k=KIND[(i+1)%4][0];L=list();P.toast(KIND[(i+1)%4][1]);strip()});
  // a tap while the hammer falls ends the animation
  el.addEventListener('pointerdown',()=>{if(busy)skip=1},{capture:true});
  all();off=P.onSize(()=>{if(el&&el.isConnected){place();setTimeout(()=>{if(el)strip(1)},0)}})},
 update(){if(el&&!busy)all(1)},
 back(){const m=el&&el.querySelector('.forge-mo');if(m){m.click();return true}if(busy){skip=1;return true}return false},
 close(){if(stale){stale=0;return}bye()}});
function bye(){if(off)off();if(fx)fx.stop();skip=1;el=null;busy=0}
})();
