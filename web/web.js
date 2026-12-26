// Horizons as a website. window.HZWEB
// From its icon on the Home Screen of a phone the game opens like an app. Then this file fetches every file of the game, so that it also plays without internet.
// In the browser of a phone it first shows how to get that icon. web/build.js writes the list of files into it. The game waits for HZ_BEFORE (index.html), and page.js tells with 'hz:screen' which screen is open.
(function(){
'use strict';
const LIST={/*LIST*/},BOX='horizons-files',BASE=location.href.split(/[?#]/)[0].replace(/[^/]*$/,''),WHOLE=BASE+'whole',W=window.HZWEB={state:'off',part:0};
const nav=navigator,ua=nav.userAgent,D=document,wait=ms=>new Promise(r=>setTimeout(r,ms)),shown=m=>!!window.matchMedia&&matchMedia('(display-mode:'+m+')').matches;
const apple=/iPhone|iPad|iPod/.test(ua)||(nav.platform==='MacIntel'&&nav.maxTouchPoints>1),android=/Android/.test(ua),home=W.home=nav.standalone===true||shown('standalone')||shown('fullscreen');
const inside=!home&&(/FBAN|FBAV|FB_IAB|Instagram|Messenger|Line\/|MicroMessenger|Twitter|TikTok|musical_ly|Bytedance|Snapchat|Viber/i.test(ua)||(apple&&!/Safari\//.test(ua)));      // a link that was opened inside a chat: no icon can be made there
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}},toast=(t,ms)=>{if(window.HZP&&HZP.top)HZP.toast(t,ms||4200)};
const fight=()=>{const A=window.HZAPP;return!!A&&!!((A.fightOpen&&A.fightOpen())||(A.sceneOpen&&A.sceneOpen()))};
let screen='',reg=null,offer=null;

// ====================================================================== the service worker (sw.js): it answers from the phone. A new version waits until it may take over
const sw=nav.serviceWorker&&window.isSecureContext?nav.serviceWorker:null;
let going=false,again=false;const change=()=>{again=true;if(!fight())location.reload()};
const go=()=>{const w=reg&&reg.waiting;if(w){going=true;w.postMessage('go')}return!!w};      // the new worker takes over when the old one has nothing more to do (Safari at once, Chrome after up to 30 s). Then the page opens again
async function keeper(){if(!sw)return;try{
  reg=await sw.register('sw.js');sw.addEventListener('controllerchange',()=>{if(going)change()});
  if(sw.controller&&go())await wait(2500);                                                         // it came during the last visit: take it now, before the game starts
  const watch=n=>n&&n.addEventListener('statechange',()=>{if(n.state==='installed'&&sw.controller){W.fresh=true;tell()}});watch(reg.installing);reg.addEventListener('updatefound',()=>watch(reg.installing));if(sw.controller)setTimeout(look,3000);      // Safari does not always look by itself
  if(!sw.controller)await new Promise(r=>sw.addEventListener('controllerchange',r,{once:true}));
 }catch(e){console.warn('offline part:',e&&e.message)}}
let asked=false;function tell(){if(again){change();return}if(!W.fresh||asked||!/^(title|lobby)$/.test(screen)||!window.HZP||HZP.top.querySelector('.ask'))return;asked=true;
 HZP.ask({title:'A new version is here',text:'It opens in a moment. Your game stays as it is.',yes:'Open it',no:'Later'}).then(y=>{if(y&&go())toast('The new version opens in a moment.',30000)})}
let looked=0;function look(){if(!reg||Date.now()-looked<6e5)return;looked=Date.now();reg.update().catch(()=>0)}D.addEventListener('visibilitychange',()=>{if(!D.hidden)look()});      // a game on a phone can stay open for days

// ====================================================================== every file of the game comes to the phone
const sum=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].slice(0,8).map(x=>x.toString(16).padStart(2,'0')).join(''),place=p=>BASE+p+'?h='+LIST[p][0];
async function one(box,p){if(await box.match(place(p)))return;
 for(const cache of['no-cache','reload']){const r=await fetch(BASE+p+'?load',{cache});if(!r.ok)throw new Error(p+' '+r.status);const b=await r.arrayBuffer();if(await sum(b)!==LIST[p][0])continue;
  await box.put(place(p),new Response(b,{headers:{'content-type':r.headers.get('content-type')||'application/octet-stream','content-length':b.byteLength}}));return}
 const e=new Error(p);e.name='OtherVersion';throw e}
async function bring(){if(!window.caches||!window.crypto||!crypto.subtle)return;
 const box=await caches.open(BOX),have=new Set((await box.keys()).map(q=>q.url)),all=Object.keys(LIST),todo=all.filter(p=>!have.has(place(p)));let total=0,here=0,bad=0,odd=0,stop='';
 for(const p of all){total+=LIST[p][1];if(have.has(place(p)))here+=LIST[p][1]}W.total=total;
 const say=s=>{W.state=s;W.part=here/total;draw()};
 if(todo.length){say('loading');
  const run=async n=>{while(todo.length&&!stop){if(n&&fight()){await wait(1200);continue}                             // one at a time while a fight runs
    const p=todo.shift();try{await one(box,p);here+=LIST[p][1];bad=odd=0;say('loading')}catch(e){todo.push(p);
     if(/Quota/.test(e&&e.name))stop='full';
     else if(e&&e.name==='OtherVersion'){if(++odd>8){say('waiting');look();await wait(Math.min(3e5,2500*2**(odd-9)))}}      // the page of a hotel Wi-Fi, or a new version is there: then sw.js brings it
     else{bad++;if(!nav.onLine||bad>3)say('waiting');await wait(Math.min(20000,800*bad))}}}};
  await Promise.all([0,1,2,3].map(run));if(stop){say(stop);return}
  W.news=true}
 if(!have.has(WHOLE))await box.put(WHOLE,new Response('all files are here'));say('whole')}

// ---------- one line about it: on the title picture, in the settings (screens/settings.js), and a word when it is done
const proc=()=>Math.min(99,Math.floor(W.part*100))+'%';
W.line=()=>!home?(apple||android?'To play without internet, put the game on your Home Screen.':''):({loading:`Saving the game on this phone: ${proc()}. Stay online until it is done.`,waiting:`Waiting for the internet. ${proc()} of the game is on this phone.`,full:`This phone has too little space. The game needs ${Math.round((W.total||13e7)/1e6)} MB.`,whole:'The whole game is on this phone. It plays without internet.'})[W.state]||'';
let pill=null;function draw(){
 if(W.news&&W.state==='whole'&&!fight()&&/^(title|lobby|map|party|bag|heroes|shop|forge|gather)$/.test(screen)){W.news=false;toast('The whole game is on this phone now. It plays without internet.',5200)}
 const on=home&&screen==='title'&&!/^(off|whole)$/.test(W.state),box=on&&window.HZP&&HZP.layer.querySelector('.scr.title');if(!box){if(pill){pill.remove();pill=null}return}
 if(!pill||!box.contains(pill)){pill=D.createElement('div');pill.style.cssText='position:absolute;left:calc(var(--sl) + 18px);top:calc(var(--st) + 16px);max-width:330px;padding:9px 16px 11px;border-radius:13px;background:rgba(18,13,40,.74);border:1.5px solid rgba(231,196,124,.6);color:#fff2d2;font:700 17px/1.25 AS,sans-serif;pointer-events:none;z-index:5';pill.innerHTML='<span></span><i style="display:block;height:4px;margin-top:7px;border-radius:2px;background:rgba(255,255,255,.18);overflow:hidden"><u style="display:block;height:100%;background:#ffcf6b;transform-origin:0 0"></u></i>';box.appendChild(pill)}
 pill.firstChild.textContent=W.line();pill.querySelector('u').style.transform=`scaleX(${W.part.toFixed(3)})`}

// ====================================================================== how to get the icon
const I={share:'<svg viewBox="0 0 24 24"><path d="M12 15V3m0 0L8 7m4-4l4 4M7 10H5v11h14V10h-2" /></svg>',lines:'<svg viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h11"/></svg>',dots:'<svg viewBox="0 0 24 24"><path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.6"/></svg>',plus:'<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>'};
const CSS=`#web{position:fixed;inset:0;z-index:1000;overflow:auto;-webkit-overflow-scrolling:touch;background:#0d0a1c center 30%/cover;color:#f4ecff;font:500 17px/1.4 -apple-system,system-ui,"Segoe UI",Roboto,sans-serif;-webkit-text-size-adjust:100%}
#web *{box-sizing:border-box}#web .w-in{min-height:100%;display:flex;flex-direction:column;justify-content:center;gap:16px;padding:calc(20px + env(safe-area-inset-top)) calc(18px + env(safe-area-inset-right)) calc(20px + env(safe-area-inset-bottom)) calc(18px + env(safe-area-inset-left));background:linear-gradient(rgba(13,10,28,.2),rgba(13,10,28,.72) 30%,rgba(13,10,28,.94))}
#web .w-top{display:flex;align-items:center;justify-content:center;gap:16px}#web .w-top img{width:84px;height:84px;border-radius:19px;box-shadow:0 6px 22px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.14)}#web h1{margin:0;font:800 32px/1.05 Georgia,"Times New Roman",serif;letter-spacing:.03em;color:#ffe3a6;text-shadow:0 2px 8px rgba(0,0,0,.8)}#web .w-top p{margin:4px 0 0;font-size:15px;color:#e6dbf5;text-shadow:0 1px 4px #000}
#web .w-box{width:100%;max-width:460px;margin:0 auto;padding:16px 16px 14px;border-radius:18px;background:rgba(27,20,58,.93);border:1.5px solid rgba(231,196,124,.55)}#web h2{margin:0 0 12px;font-size:19px;line-height:1.25;color:#ffe3a6}
#web ol{margin:0;padding:0;list-style:none;display:grid;gap:12px}#web li{display:grid;grid-template-columns:30px 1fr;gap:12px;align-items:start}#web li>i{width:30px;height:30px;border-radius:50%;background:#ffcf6b;color:#2a1a10;font:800 16px/30px -apple-system,system-ui,sans-serif;text-align:center}#web li span{padding-top:2px}#web b{color:#fff}#web small{display:block;font-size:14px;color:#c9bce6}
#web svg{width:25px;height:25px;padding:3px;margin:-3px 2px;vertical-align:middle;border-radius:7px;background:#fff;fill:none;stroke:#0a6cff;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}#web svg.w-grey{stroke:#555}
#web .w-btn{display:block;width:100%;max-width:460px;min-height:50px;margin:0 auto;padding:12px 16px;border:0;border-radius:14px;background:#ffcf6b;color:#2a1a10;font:800 18px/1.3 -apple-system,system-ui,sans-serif;text-align:center;text-decoration:none}#web .w-no{background:rgba(27,20,58,.7);color:#ffe3a6;border:1.5px solid rgba(231,196,124,.45);font-weight:650;font-size:16px;min-height:46px;padding:10px 16px}#web .w-note{max-width:460px;margin:-6px auto 0;font-size:14px;color:#c9bce6;text-align:center}
@media(orientation:portrait) and (max-height:560px){#web .w-in{gap:11px}#web .w-top img{width:58px;height:58px;border-radius:13px}#web h1{font-size:26px}#web{font-size:16px}}
@media(orientation:landscape) and (max-height:560px){#web .w-in{display:grid;grid-template-columns:minmax(210px,.8fr) minmax(320px,1.3fr);gap:12px 24px;align-content:center;align-items:center}#web .w-top{flex-direction:column;text-align:center;grid-row:1}#web .w-box{grid-column:2;grid-row:1/span 3;margin:0}#web .w-btn,#web .w-note{grid-column:1;max-width:none}}`;
const V=+(/Version\/(\d+)/.exec(ua)||[0,0])[1],other=/CriOS|FxiOS|EdgiOS|OPT\/|DuckDuckGo/.test(ua),APK='https://github.com/aaron-devx/horizons/raw/main/download/Horizons.apk';
const li=(L,n)=>`<ol>${L.map((t,i)=>`<li><i>${i+(n||1)}</i><span>${t}</span></li>`).join('')}</ol>`;
function steps(){const go=other?`Tap ${I.share} <b>Share</b> beside the address.`:V>=27?`Tap ${I.lines.replace('<svg','<svg class="w-grey"')} beside the address, then ${I.share} <b>Share</b>.<small>No lines there? Tap ${I.share} in the bar.</small>`:V===26?`Tap ${I.dots.replace('<svg','<svg class="w-grey"')} beside the address, then ${I.share} <b>Share</b>.<small>No dots there? Tap ${I.share} in the bar.</small>`:`Tap ${I.share} <b>Share</b> in the bar of Safari.`;
 return[go,`Scroll down and tap ${I.plus.replace('<svg','<svg class="w-grey"')} <b>Add to Home Screen</b>.${V>=26?'<small>Not in the list? Tap View More first.</small>':''}`,V>=26?'Leave <b>Open as Web App</b> on and tap <b>Add</b>.':'Tap <b>Add</b>.','Open <b>Horizons</b> from its new icon and turn the phone sideways.<small>Use Wi‑Fi for the first start. It brings about 100 MB. After that the game plays without internet.</small>']}
// again = opened from the game: then there is only a way back
function guide(again){return new Promise(done=>{
 const s=D.createElement('style');s.textContent=CSS;const e=D.createElement('div');e.id='web';e.style.backgroundImage='url(a/bg_load.webp)';const br=other||!apple?'the browser':'Safari';
 const box=inside?`<h2>Open this page in ${apple?'Safari':'Chrome'} first</h2>${li([`Tap ${I.dots.replace('<svg','<svg class="w-grey"')} or the arrow of this app, then <b>Open in ${apple?'Safari':'Chrome'}</b> or <b>Open in browser</b>.`,'Or copy the link and paste it there. The next steps wait on that page.'])}`
  :apple?`<h2>Put it on your Home Screen</h2>${li(steps())}`:`<h2>Play it on Android</h2>${li(['Download the app and open the file.<small>102 MB. Android asks once if it may install apps from this source.</small>','Or play right here in the browser.'])}`;
 e.innerHTML=`<div class="w-in"><div class="w-top"><img src="icons/apple-180.png" alt=""><div><h1>Horizons</h1><p>Free. No ads, no account.</p></div></div><div class="w-box">${box}</div>${inside?'<button class="w-btn w-copy">Copy the link</button>':!apple&&android?`<a class="w-btn" href="${APK}">Download the app</a>`:''}<button class="w-btn w-no">${again?'Back to the game':`Play here in ${inside?'this app':br}`}</button>${again||!apple||inside?'':'<p class="w-note">The icon keeps its own progress. A game that you start here does not move to it.</p>'}</div>`;
 D.head.appendChild(s);D.body.appendChild(e);for(const k of['touchstart','touchmove','pointerdown','contextmenu','selectstart'])e.addEventListener(k,x=>x.stopPropagation(),{passive:true});
 const c=e.querySelector('.w-copy');if(c)c.onclick=async()=>{try{await nav.clipboard.writeText(BASE);c.textContent='Copied'}catch(x){prompt('Copy this link:',BASE)}};
 e.querySelector('.w-no').onclick=()=>{e.remove();s.remove();if(!again)LS.set('horizons.here','1');done()}})}
W.guide=()=>guide(1);

// ---------- on the title picture: a button for the icon, as long as the game runs in a browser
addEventListener('beforeinstallprompt',e=>{e.preventDefault();offer=e;corner()});addEventListener('appinstalled',()=>{offer=null;corner()});
function corner(){const c=screen==='title'&&window.HZP&&HZP.layer.querySelector('.scr.title .tt-cor'),b=c&&c.querySelector('.web-in');if(!c)return;if(home||!(offer||apple||(android&&inside))){if(b)b.remove();return}if(b)return;
 const n=D.createElement('button');n.className='sign tt-new web-in';n.textContent='Install';c.insertBefore(n,c.firstChild);HZP.tap(n,()=>{if(offer){const o=offer;offer=null;o.prompt();corner()}else guide(1)})}
D.addEventListener('hz:screen',e=>{screen=e.detail;draw();corner();tell()});

// ====================================================================== the screen of the phone stays on while somebody plays (10 minutes after the last touch at most)
if(nav.wakeLock&&(apple||android)){let lock=null,busy=false,last=0;const on=async()=>{if(lock||busy||D.hidden)return;busy=true;try{lock=await nav.wakeLock.request('screen');lock.addEventListener('release',()=>{lock=null})}catch(e){}busy=false};
 for(const k of['touchend','click'])D.addEventListener(k,()=>{last=Date.now();on()},{passive:true,capture:true});D.addEventListener('visibilitychange',()=>{if(!D.hidden&&Date.now()-last<6e5)on()});setInterval(()=>{if(lock&&Date.now()-last>6e5&&W.state!=='loading')lock.release().catch(()=>0)},30000)}

// ====================================================================== the start. index.html waits for this
window.HZ_BEFORE=(async()=>{
 if(!home&&(apple||android||inside)&&!LS.get('horizons.save')&&!LS.get('horizons.here'))await guide();
 const k=keeper();if(!home)return;
 try{if(nav.storage&&nav.storage.persist)nav.storage.persist().catch(()=>0)}catch(e){}
 await Promise.race([k,wait(4000)]);                                                               // so that the first files already land in the box
 k.then(()=>wait(2500)).then(bring).catch(e=>console.warn('offline:',e&&e.message))})();
})();
