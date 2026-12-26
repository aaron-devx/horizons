// Horizons: the page under all screens. window.HZP
// It turns an upright phone, gives the size in units, loads pictures, opens and closes screens, shows messages and plays the small sounds.
(function(){
'use strict';
const P={},$=s=>document.querySelector(s),mk=(t,c,p,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;if(p)p.appendChild(e);return e};
P.mk=mk;P.app=null;P.rot=false;P.LW=960;P.LH=540;P.U=1;P.UW=960;P.UH=540;P.safe={l:0,r:0,t:0,b:0};
const ART=window.HZ_ART||{};
P.fmt=n=>String(Math.round(n||0)).replace(/\B(?=(\d{3})+(?!\d))/g,',');
P.esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
P.wait=ms=>new Promise(r=>setTimeout(r,ms));

// ---------- size. 540 units are the height of the screen. UW is 900 to 1260. A tablet is higher than 540 units (UH up to 675)
// The scale. Safari draws each layer of the page before transform: scale() makes it smaller: on an iPhone every layer had twice the dots that the glass can show.
// With zoom a layer has only the dots of the glass. All other browsers find the right size by themselves and keep scale().
// ZOOM: 0 = scale(), 1 = zoom, 2 = zoom, and getBoundingClientRect answers in units (older Safari)
// An iPhone takes text-size-adjust: none literally and leaves the letters in their full size under zoom. In per cent they follow it: that is what LETTERS stands for
let ZOOM=0,LETTERS=false;
const zoomOf=e=>{let z=1;for(;e&&e.style;e=e.parentElement)if(e.style.zoom)z*=+e.style.zoom;return z};
function zoom(e,k){e.style.zoom=k;if(LETTERS)e.style.webkitTextSizeAdjust=(zoomOf(e)*100).toFixed(3)+'%'}
function way(){const q=/[?&]zoom=(\d)/.exec(location.search);if(q?q[1]==='0':!/^Apple/.test(navigator.vendor||''))return 0;
 const a=mk('div','',document.body,'<i></i>'),b=a.firstChild,H='position:absolute;visibility:hidden;left:0;top:0;white-space:nowrap;font:40px/1 sans-serif',t=mk('span','',a,'HORIZONS'),u=mk('span','',document.body,'HORIZONS');
 a.style.cssText='position:absolute;visibility:hidden;left:0;top:0;width:400px;height:300px;zoom:.5';b.style.cssText='position:absolute;display:block;left:40px;top:20px;width:100px;height:80px';t.style.cssText=u.style.cssText=H;
 const r=b.getBoundingClientRect(),is=(x,w)=>Math.abs(r.left-x)<1&&Math.abs(r.width-w)<1,right=()=>Math.abs(t.offsetWidth/u.offsetWidth-1)<.1;
 let v=b.offsetWidth!==100||b.offsetLeft!==40?0:is(20,50)?1:is(40,100)?2:0;if(v&&!right()){a.style.webkitTextSizeAdjust='50%';LETTERS=right();if(!LETTERS)v=0}a.remove();u.remove();return v}
// a box with a size of its own (px) at the place x, y (units), k times as large
P.scaled=(e,x,y,k)=>{const s=e.style;if(ZOOM)zoom(e,k);s.transform=ZOOM?`translate(${(x/k).toFixed(2)}px,${(y/k).toFixed(2)}px)`:`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${k.toFixed(4)})`};
// the rectangle of an element on the glass, in pixels
P.rect=e=>{const r=e.getBoundingClientRect();if(ZOOM!==2)return r;const z=zoomOf(e);return{left:r.left*z,top:r.top*z,right:r.right*z,bottom:r.bottom*z,width:r.width*z,height:r.height*z}};
let probe,sizeFns=[];
P.onSize=f=>{sizeFns.push(f);return()=>{sizeFns=sizeFns.filter(q=>q!==f)}};
// the glass in pixels (index.html explains it)
P.glass=window.HZGLASS||(()=>[window.innerWidth,window.innerHeight,'']);
function fit(){const[vw,vh,hi]=P.glass();document.documentElement.style.height=document.body.style.height=hi;P.rot=vh>vw*1.05;P.LW=P.rot?vh:vw;P.LH=P.rot?vw:vh;
 // an iPhone keeps a strip at its lower edge for its own bar: the screens get their 540 units above it
 const cs=getComputedStyle(probe),p=k=>parseFloat(cs['padding'+k])||0;let l=p('Left'),r=p('Right'),t=p('Top'),b=p('Bottom');if(P.rot){const a=[t,b,r,l];l=a[0];r=a[1];t=a[2];b=a[3]}
 const u=P.LH/540;P.U=Math.min(b>8*u?(P.LH-b)/532:u,P.LW/900);P.UW=P.LW/P.U;P.UH=P.LH/P.U;if(P.UW>1260){P.pad=(P.UW-1260)/2}else P.pad=0;
 P.safe={l:Math.max(0,l/P.U-10)+P.pad,r:Math.max(0,r/P.U-10)+P.pad,t:Math.max(0,t/P.U-6),b:Math.max(0,b/P.U-8)};
 document.body.classList.toggle('rot',P.rot);const a=P.app;a.style.width=P.LW+'px';a.style.height=P.LH+'px';a.style.transform=P.rot?`translateX(${vw}px) rotate(90deg)`:'none';
 for(const e of document.querySelectorAll('.unit'))unit(e);for(const f of sizeFns)try{f(P)}catch(x){console.error(x)}}
function unit(e){const s=e.style;s.width=P.UW+'px';s.height=P.UH+'px';if(ZOOM)zoom(e,P.U);else s.transform=`scale(${P.U})`;s.setProperty('--w',P.UW+'px');s.setProperty('--h',P.UH+'px');s.setProperty('--sl',P.safe.l+'px');s.setProperty('--sr',P.safe.r+'px');s.setProperty('--st',P.safe.t+'px');s.setProperty('--sb',P.safe.b+'px');s.setProperty('--lo',P.safe.b+'px');s.setProperty('--dy',(P.UH-540-P.safe.b)/2+'px')}
P.unit=unit;P.fit=fit;
// place of a finger or mouse in units of the game (also when the phone is upright)
P.local=(e,o)=>{o=o||{};const x=P.rot?e.clientY:e.clientX,y=P.rot?window.innerWidth-e.clientX:e.clientY;o.x=x/P.U;o.y=y/P.U;o.px=x;o.py=y;return o};
// box of an element in units, measured in the game (also when the phone is upright)
P.box=e=>{const r=P.rect(e),U=P.U;return P.rot?{x:r.top/U,y:(window.innerWidth-r.right)/U,w:r.height/U,h:r.width/U}:{x:r.left/U,y:r.top/U,w:r.width/U,h:r.height/U}};

// ---------- pictures. names without folder: 'face_brisa.webp'
// They stay in the memory while they are useful. After each change of the screen the oldest go out until the rest fits into ROOM (million bytes, width x height x 4)
const IMG={},USED={},COMING={},ROOM=(navigator.deviceMemory||2)>=4?110:70;P.url=n=>(window.HZ_FILES&&window.HZ_FILES[n])||'a/'+n;P.img=IMG;
P.load=L=>{const t=performance.now();return Promise.all([...new Set(L)].filter(Boolean).map(n=>{USED[n]=t;return IMG[n]?1:COMING[n]||(COMING[n]=new Promise(r=>{const i=new Image(),end=v=>{delete COMING[n];r(v)};i.onload=()=>{const d=i.decode?i.decode().catch(()=>0):Promise.resolve();d.then(()=>{IMG[n]=i;USED[n]=performance.now();end(1)})};i.onerror=()=>end(0);i.src=P.url(n)}))}))};
const mb=i=>(i.naturalWidth||0)*(i.naturalHeight||0)*4e-6;
P.trim=(keep,room)=>{room=room||ROOM;const K=new Set(keep),t=performance.now(),L=[];let sum=0;for(const n in IMG){const m=mb(IMG[n]);sum+=m;if(m>.25&&!K.has(n)&&t-(USED[n]||0)>8000)L.push(n)}L.sort((a,b)=>USED[a]-USED[b]);for(const n of L){if(sum<=room)break;sum-=mb(IMG[n]);delete IMG[n]}return Math.round(sum)};
const has=(k,id)=>!!(ART.pics&&ART.pics[k]&&ART.pics[k].includes(id));P.has=has;
P.face=id=>has('face',id)?P.url('face_'+id+'.webp'):null;P.full=id=>has('full',id)?P.url('full_'+id+'.webp'):null;P.gear=id=>has('gear',id)?P.url('gear_'+id+'.webp'):null;

// ---------- sounds
P.snd=(n,o)=>{const S=window.SFX;if(S&&n)try{S.play(n,o)}catch(e){}};P.music=n=>{const S=window.SFX;if(S)try{S.music(n)}catch(e){}};P.wake=()=>{const S=window.SFX;if(S)try{S.init()}catch(e){}};

// ---------- a touch on something. o.sound: name, or null for none
P.tap=(e,f,o)=>{o=o||{};e.classList.add('tapme');e.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();if(e.classList.contains('dead'))return;P.wake();if(o.sound!==null)P.snd(o.sound||'tap');f(ev)});return e};
// hold: called again and again while the finger stays (for + and -)
P.hold=(e,f)=>{let t=0,n=0;const end=()=>{clearTimeout(t);t=0;window.removeEventListener('blur',end)};const go=()=>{if(!e.isConnected||document.hidden){end();return}f(++n);t=setTimeout(go,n<2?380:Math.max(45,150-n*8))};e.classList.add('tapme');e.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();P.wake();P.snd('tap');n=0;end();window.addEventListener('blur',end);go()});for(const k of['pointerup','pointercancel','pointerleave'])e.addEventListener(k,end);return e};

// ---------- small building blocks (text that goes into innerHTML)
const T={ssr:'SSR',sr:'SR',s:'S'};
P.tier=(t,big)=>`<b class="tier ${String(t).toLowerCase()}${big?' big':''}">${T[String(t).toLowerCase()]||t}</b>`;
P.ic=(n,s)=>window.HZIC.ic(n,s);
const MT={tarred_hemp:'hemp',bell_bronze:'bronze',paperbark:'bark',seal_wax:'wax'},MN={coins:'coin',wicks:'wick',floats:'float'};
// picture of money or material: coins wicks floats glass scrap tarred_hemp bell_bronze ...
P.thing=(k,s)=>{const n=MN[k]||k;if(has('m',n))return `<img class="thg" src="${P.url('m_'+n+'.webp')}" style="width:${s||24}px;height:${s||24}px" alt="">`;if(MT[k]&&window.HZIC.has(MT[k]))return window.HZIC.mat(MT[k],s||24);if(window.HZIC.has(n))return window.HZIC.mat(n,s||24);return P.ic(n==='glass'||n==='scrap'?n:'mats',s||24)};
P.nameOf=k=>({coins:'Coins',wicks:'Call wicks',floats:'Net floats',glass:'Lamp glass',scrap:'Scrap'}[k]||String(k).replace(/_/g,' ').replace(/^./,c=>c.toUpperCase()));
// item with its tier frame. o: {id,tier,slot,lv,temper,lock,isNew,by,n,size,on,cl}
const GL={weapon:'sword',armour:'coat',acc:'ring',accessory:'ring',acc1:'ring',acc2:'ring'};
P.slot=o=>{const s=o.size||66,t=String(o.tier||'s').toLowerCase(),g=P.gear(o.id),dr=!g&&o.id&&window.HZBAG&&HZBAG.img?HZBAG.img(o.id,'itp'):'';return `<div class="it ${t}${o.cl?' '+o.cl:''}${o.on?' on':''}" style="width:${s}px;height:${s}px"${o.uid?` data-uid="${o.uid}"`:''}${o.id?` data-id="${o.id}"`:''}><i class="itb"></i><i class="itf"></i><i class="itr"></i>${g?`<img class="itp" src="${g}" alt="" loading="lazy" decoding="async">`:dr?dr:`<span class="itg">${P.ic(GL[o.slot]||'gear',Math.round(s*.62))}</span>`}${o.noTier?'':`<b class="itt">${T[t]||''}</b>`}${o.lv?`<b class="itl o">Lv ${o.lv}</b>`:''}${o.n?`<b class="itn">${o.n}</b>`:''}${o.temper?`<span class="itm">${'<i></i>'.repeat(o.temper)}</span>`:''}${o.lock?`<span class="itk">${P.ic('lock',16)}</span>`:''}${o.by&&P.face(o.by)?`<img class="itw" src="${P.face(o.by)}" alt="">`:''}${o.isNew?'<i class="dot"></i>':''}${o.on?'<i class="its"></i>':''}</div>`};
// money or material in a small green slot
P.give=o=>`<div class="it s mat" style="width:${o.size||56}px;height:${o.size||56}px"><i class="itb"></i><i class="itf"></i><i class="itr"></i><span class="itg">${P.thing(o.what,Math.round((o.size||56)*.74))}</span>${o.n!=null?`<b class="itn">${P.fmt(o.n)}</b>`:''}</div>`;
// portrait of a hero in the frame of his tier. o: {id,tier,lv,size,on,own,isNew,name}
P.portrait=o=>{const s=o.size||64,t=String(o.tier||'s').toLowerCase(),f=P.face(o.id);return `<div class="it hero ${t}${o.own===false?' no':''}${o.cl?' '+o.cl:''}${o.on?' on':''}" style="width:${s}px;height:${s}px" data-id="${o.id||''}"><i class="itb"></i><i class="itf"></i><i class="itr"></i>${f?`<img class="itp" src="${f}" alt="" loading="lazy" decoding="async">`:`<span class="itg">${P.shade(o.role,s*.86)}</span>`}${o.lv?`<b class="itl o">Lv ${o.lv}</b>`:''}${o.isNew?'<i class="dot"></i>':''}${o.on?'<i class="its"></i>':''}</div>`};
// dark shape for a hero without a picture
const RP=['binder','caller','guard','healer','shooter','striker','villain'];
P.shade=(role,s)=>RP.includes(String(role).toLowerCase())?`<img class="shd" src="${P.url('hr_r_'+String(role).toLowerCase()+'.webp')}" style="width:${s|0}px;height:${s|0}px" alt="">`:`<svg width="${s|0}" height="${s|0}" viewBox="0 0 64 64"><path d="M32 10c8 0 13 6 13 14s-5 15-13 15-13-7-13-15 5-14 13-14zM8 64c1-15 10-22 24-22s23 7 24 22z" fill="#120d28" opacity=".78"/></svg>`;
// round picture of a skill. s = one skill of the hero (name, kind, shape), o: {hero, force, size, off, ult}
P.skill=(s,o)=>{o=o||{};const z=o.size||58,K=window.HZSKILL,n=K&&K.html?K.html(o.hero,s.name,z,o):null;if(n)return n;const f=window.HZIC.forceColour(o.force||'iron');return `<span class="sk${o.ult?' ult':''}${o.off?' off':''}" style="width:${z}px;height:${z}px;--a:${f[0]};--b:${f[1]}">${P.ic({hit:'attack',stop:'bolt',heal:'heal',shield:'shield',boost:'plus'}[s.kind]||'star',Math.round(z*.56))}</span>`};

// ---------- messages
let top;
P.toast=(t,ms)=>{const e=mk('div','toast',top,`<span>${P.esc(t)}</span>`);requestAnimationFrame(()=>e.classList.add('in'));setTimeout(()=>{e.classList.remove('in');setTimeout(()=>e.remove(),260)},ms||2000);while(top.querySelectorAll('.toast').length>2)top.querySelector('.toast').remove()};
P.why={coins:'Not enough coins.',wicks:'Not enough call wicks.',floats:'Not enough net floats.',glass:'Not enough lamp glass.',scrap:'Not enough scrap.',material:'Not enough material.',locked:'This is not open yet.',soon:'This part is not built yet.',max:'This is the highest level.',best:'Nothing better in the bag.',sold:'Sold out.',again:'No more quick rewards until the next chapter boss.',stars:'Win it with three stars first.',owned:'You have this already.',needs:'Something else comes first.',breakthrough:'This piece needs a breakthrough first.',copy:'You need a second piece of the same kind.'};
P.no=r=>{P.snd('skill_no');P.toast(P.why[r&&r.why]||'That is not possible now.')};
// a question with one or two buttons. o: {title,html,yes,no,wide}. Gives true or false
P.ask=o=>new Promise(r=>{const b=mk('div','ask',top,`<div class="askb frame"><h3>${o.title||''}</h3><div class="askt">${o.html||P.esc(o.text||'')}</div><div class="askf">${o.no===null?'':`<button class="btn ${o.safe?'go ':''}no">${o.no||'No'}</button>`}<button class="btn ${o.safe?'':'go '}yes">${o.yes||'OK'}</button></div></div>`);if(o.wide)b.firstChild.style.width=o.wide+'px';requestAnimationFrame(()=>b.classList.add('in'));const end=v=>{b.classList.remove('in');setTimeout(()=>b.remove(),200);r(v)};P.tap(b.querySelector('.yes'),()=>end(true),{sound:'button'});const n=b.querySelector('.no');if(n)P.tap(n,()=>end(false),{sound:'tap'});b.addEventListener('click',e=>{if(e.target===b&&o.no!==undefined)end(false)});if(o.after)o.after(b)});
// shows what came in: list of {what,n} or items {id,tier,name,slot} or heroes {hero,tier,name}
P.gain=(title,L)=>new Promise(r=>{const b=mk('div','ask gain',top,`<div class="gainb"><h2 class="o2">${P.esc(title||'You got')}</h2><div class="gainl">${L.map((q,i)=>`<div class="gq" style="animation-delay:${i*90}ms">${q.hero?P.portrait({id:q.hero,tier:q.tier,size:92}):q.id?P.slot({id:q.id,tier:q.tier,slot:q.slot,size:92}):P.give({what:q.what,n:q.n,size:84})}<span>${P.esc(q.name||P.nameOf(q.what))}</span></div>`).join('')}</div><p>Tap to go on</p></div>`);requestAnimationFrame(()=>b.classList.add('in'));P.snd('item');let ok=0;setTimeout(()=>ok=1,350);b.addEventListener('click',()=>{if(!ok)return;ok=0;b.classList.remove('in');P.snd('tap');setTimeout(()=>{b.remove();r()},200)})});

// ---------- screens. A screen: HZP.screen('party',{need(args) -> names of pictures, open(el,args), update(), close(), back() -> true when it has used the back button itself})
// A canvas holds its memory until the browser cleans up, and Safari does that late: every new main screen left 10 MB behind. So what is no longer seen gives it back at once: canvases, or everything drawn below an element
P.free=(...L)=>{for(const q of L)if(q)for(const c of q.getContext?[q]:q.querySelectorAll?q.querySelectorAll('canvas'):[])c.width=c.height=0};
const gone=e=>{P.free(e);e.remove()};
const DEF={},stack=[];let now=null,layer,busy=false,spin;
P.screen=(n,d)=>{DEF[n]=d};P.has_screen=n=>!!DEF[n];P.stack=stack;P.current=()=>now&&now.name;
async function show(name,args,dir){const d=DEF[name];if(!d){P.toast('This part is not built yet.');return false}if(busy)return false;busy=true;const old=now;let need=[],slow=setTimeout(()=>spin.classList.add('on'),260);
 try{if(window.HZPACK&&!/^(title|result)/.test(name))await window.HZPACK('p1');need=d.need?d.need(args||{})||[]:[];await Promise.race([P.load(need),P.wait(6000)])}catch(e){console.error(e)}clearTimeout(slow);spin.classList.remove('on');
 now=null;                                         // the old screen asks P.current() in its close(): it is not the open one any more
 if(old)try{old.def.close&&old.def.close()}catch(e){console.error(e)}
 const el=mk('div','unit scr '+name+(dir<0?' from':''),layer);el.dataset.screen=name;unit(el);now={name,args,el,def:d};layer.classList.add('on');
 try{d.open(el,args||{})}catch(e){console.error(name,e)}
 void el.offsetWidth;el.classList.add('in');if(old){old.el.classList.add('out');setTimeout(()=>gone(old.el),230)}setTimeout(()=>{busy=false},120);setTimeout(()=>{P.trim(need);
  // the great pictures of the last fight go out too (view.js and fx2.js, when they can). After 'result' the same fight may start again
  if(!/^result/.test(name)&&now&&!(window.HZBattle&&window.HZBattle.g))for(const k of['HZV','HZFX2'])if(window[k]&&window[k].free)try{window[k].free()}catch(e){console.error(e)}},900);if(P.onScreen)P.onScreen(name);document.dispatchEvent(new CustomEvent('hz:screen',{detail:name}));return true}
P.open=async(name,args)=>{const o=now;const ok=await show(name,args,1);if(ok&&o)stack.push({name:o.name,args:o.args});return ok};
P.swap=(name,args)=>show(name,args,1);                       // takes the place of the screen that is open
P.back=async()=>{if(busy)return;if(now&&now.def.back&&now.def.back())return;const q=stack.pop();if(q)return show(q.name,q.args,-1);if(P.home)P.home()};
P.root=async(name,args)=>{stack.length=0;return show(name,args,1)};
P.closeAll=()=>{stack.length=0;if(now){const o=now;now=null;o.el.classList.add('out');try{o.def.close&&o.def.close()}catch(e){console.error(e)}setTimeout(()=>{gone(o.el);if(!now){layer.classList.remove('on');P.trim([],30)}},230)}};
P.refresh=()=>{if(now&&now.def.update)now.def.update()};
// the upper line of a menu: back button, title, money. o: {title, money:['coins','wicks'], more:html}
P.head=(el,o)=>{const h=mk('div','hd',el,`<button class="bk sign" aria-label="Back">${P.ic('back',24)}</button><h1 class="o2">${P.esc(o.title)}</h1><div class="purse">${o.more||''}${(o.money||[]).map(k=>`<div class="money" data-k="${k}">${P.thing(k,24)}<b></b></div>`).join('')}</div>`);P.tap(h.querySelector('.bk'),()=>P.back(),{sound:'tap'});P.purse(el);return h};
P.purse=el=>{const S=P.S;for(const m of(el||document).querySelectorAll('.money')){const k=m.dataset.k,v=S?(S[k]!=null?S[k]:S.mats&&S.mats[k])||0:0,b=m.querySelector('b');if(b.textContent!==P.fmt(v)){if(b.textContent)m.classList.add('blink'),setTimeout(()=>m.classList.remove('blink'),400);b.textContent=P.fmt(v)}}};

// ---------- lists on an upright phone. The page is turned there, and the browser would scroll along the glass, so the finger moves the list here
{let d=null,stop=0;const q={},own=e=>{const L=e.target&&e.target.closest&&e.target.closest('.scroll');return L&&!L.dataset.own?L:null};
 const glide=(L,vx,vy)=>{const go=()=>{if(d||!L.isConnected||Math.abs(vx)+Math.abs(vy)<.5)return;L.scrollTop+=vy;L.scrollLeft+=vx;vx*=.94;vy*=.94;requestAnimationFrame(go)};go()};
 document.addEventListener('pointerdown',e=>{stop=0;if(!P.rot||e.pointerType==='mouse')return;const L=own(e);if(!L){d=null;return}P.local(e,q);d={L,id:e.pointerId,x:q.x,y:q.y,x0:q.x,y0:q.y,vx:0,vy:0,on:0}},true);
 document.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;P.local(e,q);if(!d.on&&Math.hypot(q.x-d.x0,q.y-d.y0)<9)return;d.on=1;stop=1;d.vx=d.x-q.x;d.vy=d.y-q.y;d.x=q.x;d.y=q.y;d.L.scrollTop+=d.vy;d.L.scrollLeft+=d.vx},true);
 const end=e=>{if(!d||e.pointerId!==d.id)return;const k=d;d=null;if(k.on)glide(k.L,k.vx,k.vy)};document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true);
 document.addEventListener('click',e=>{if(stop&&own(e)){stop=0;e.preventDefault();e.stopPropagation()}},true)}

// ---------- rules and save. P.C = HZCORE, P.S = the game. Call P.save() after each function of P.C that changes something
P.C=null;P.S=null;P.keep=null;P.save=()=>{if(P.keep)P.keep(P.S);P.purse()};
P.init=()=>{P.app=$('#app')||mk('div','',document.body);P.app.id='app';ZOOM=way();P.zoom=()=>ZOOM;P.letters=()=>LETTERS;probe=mk('div','probe',document.body);layer=mk('div','layer',P.app);P.layer=layer;top=mk('div','unit top',P.app);P.top=top;spin=mk('div','spin',P.app,'<i></i>');
 const field=e=>e.target&&e.target.closest&&e.target.closest('textarea,input');
 for(const k of['contextmenu','selectstart','dragstart','gesturestart','gesturechange','dblclick'])document.addEventListener(k,e=>{if(!field(e))e.preventDefault()},{passive:false});
 document.addEventListener('pointerdown',()=>P.wake(),{capture:true,passive:true});
 // The size is asked again a little later: an iPhone gives the old numbers while it turns. A keyboard makes the window low: that is no reason to turn or shrink the game
 let t=0,t2=0,w0=0,h0=0;const typing=()=>{const a=document.activeElement;return!!a&&/^(TEXTAREA|INPUT)$/.test(a.tagName)},same=()=>window.innerWidth===w0&&P.glass()[1]===h0,go=()=>{if(typing()&&window.innerWidth===w0||same())return;w0=window.innerWidth;h0=P.glass()[1];fit()},
  again=()=>{go();clearTimeout(t);clearTimeout(t2);t=setTimeout(go,260);t2=setTimeout(()=>{if(!typing())fit()},900)};
 for(const k of['resize','orientationchange','pageshow'])window.addEventListener(k,again);if(window.visualViewport)window.visualViewport.addEventListener('resize',again);
 document.addEventListener('focusout',()=>setTimeout(()=>{if(!typing()){window.scrollTo(0,0);again()}},120));go()};
window.HZP=P;
})();
