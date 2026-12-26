// What the player does after the icon is on the Home Screen. serve.js runs this on the Mac.
// PARTS="offline version fight win screens" plays only these parts (win needs fight).
// js(code) runs code in the page and gives its answer, finger(what) lets Steps.swift touch the phone, the lines "ok" and "BAD" are the result
const fs=require('fs'),path=require('path'),G=path.join(__dirname,'../../game');
module.exports=async({js,finger,ready,quit,say,wait,state,mark,unmark,whole,ROBOT})=>{
 const PARTS=(process.env.PARTS||'offline version fight win screens').split(' ');let bad=0;const ok=(name,v,more)=>{if(!v)bad++;say(v?'ok   '+name:'BAD  '+name,more===undefined?'':JSON.stringify(more).slice(0,900));return v};
 const until=async(f,sec)=>{for(let i=0;i<sec*5;i++){let v=null;try{v=f(state())}catch(e){}if(v)return v;await wait(200)}return false};
 const shot=n=>finger('shot '+n);
 // every touch and click that the page gets
 const LOG=`if(!window.__ev){window.__ev=[];for(const k of['pointerdown','pointercancel','touchend','click'])window.addEventListener(k,e=>{const q=e.changedTouches?e.changedTouches[0]:e;__ev.push({k,x:q.clientX,y:q.clientY,own:e.isTrusted?0:1,to:String(e.target.className||e.target.tagName||'').slice(0,24)})},true)}`;
 const seen=()=>js('return __ev.splice(0)'),clicks=L=>(L||[]).filter(e=>e.k==='click');
 const tap=(x,y)=>finger('tap '+x.toFixed(4)+' '+y.toFixed(4)),drag=(...a)=>finger('drag '+a.map(v=>v.toFixed(4)).join(' '));
 // Does the finger arrive where it should? A glass plate over the game takes these touches. Steps.swift knows three ways to tell a place: the first right one stays
 const aim=async()=>{await js(LOG+`;const d=document.createElement('div');d.id='plate';d.style.cssText='position:fixed;left:0;top:0;width:2000px;height:2000px;z-index:99999';for(const k of['pointerdown','pointerup','touchstart','touchend','click'])d.addEventListener(k,e=>e.stopPropagation());document.body.appendChild(d)`);let good=0;
  for(const w of['points','web','turned']){await finger('way '+w);good=0;for(const[x,y]of[[.42,.62],[.8,.3]]){await seen();await tap(x,y);await wait(800);const d=(await seen()||[]).find(e=>e.k==='pointerdown'),[W,H]=await js('return[HZP.LW,HZP.LH]')||[1,1];say('way',w+': finger at',x,y,'arrives at',d?(d.x/W).toFixed(2)+' '+(d.y/H).toFixed(2):'nothing');if(d&&Math.hypot(d.x/W-x,d.y/H-y)<.03)good++}if(good===2)break}
  await js(`document.getElementById('plate').remove()`);return ok('the finger arrives where it should',good===2)};
 // is a part of this element in view? Lists that scroll cut their pictures off
 const VIEW=`(e=>{let r=HZP.rect(e),a=Math.max(0,r.left),b=Math.max(0,r.top),c=Math.min(innerWidth,r.right),d=Math.min(innerHeight,r.bottom);for(let q=e.parentElement;q;q=q.parentElement)if(getComputedStyle(q).overflow!=='visible'){r=HZP.rect(q);a=Math.max(a,r.left);b=Math.max(b,r.top);c=Math.min(c,r.right);d=Math.min(d,r.bottom)}return c-a>2&&d-b>2})`;
 const at=sel=>js(`const e=[...document.querySelectorAll(${JSON.stringify(sel)})].pop();if(!e)return null;const r=HZP.rect(e);return[(r.left+r.width/2)/HZP.LW,(r.top+r.height/2)/HZP.LH]`);
 const size=async name=>{const r=await js(`const E=document.documentElement,L=[];for(let i=0;i<30;i++){L.push(innerHeight);await new Promise(r=>setTimeout(r,100))}return{inner:innerWidth+'x'+innerHeight,seen:[...new Set(L)].join(' '),glass:screen.width+'x'+screen.height,game:HZP.LW+'x'+HZP.LH,body:document.body.getBoundingClientRect().height,scroll:scrollY+' of '+E.scrollHeight,rot:HZP.rot}`);const s=(r&&r.glass||'').split('x').map(Number).sort((a,b)=>a-b),g=(r&&r.game||'').split('x').map(Number).sort((a,b)=>a-b);ok('the game fills the glass and stays still, '+name,!!r&&s[0]===g[0]&&s[1]===g[1]&&Math.abs(r.body-(r.rot?s[1]:s[0]))<1&&!/ /.test(r.seen),r)};

 // the game is closed and started again from its icon. When the page before is still there, once more
 const again=async how=>{for(let i=0;i<2;i++){await quit();await finger(how);if(await ready())return true;await finger('home');await wait(1500)}return false};

 // ---------- the first start: upright, then the phone turns
 await finger('icon');await ready();await wait(1500);await shot('upright');say('     drawn by',await js(`return['scale','zoom','zoom, rectangles in units'][HZP.zoom()]+', '+devicePixelRatio+' dots, unit '+HZP.U.toFixed(3)+', '+navigator.userAgent.replace(/.*OS ([\\d_]+).*/,'iOS $1')`));await size('upright');await finger('left');await wait(2500);await shot('title');await size('turned');
 ok('all files are on the phone',await until(whole,160));await shot('whole');

 // ---------- a tap starts the game
 await aim();await seen();await tap(.42,.62);await wait(2600);const L=await seen();ok('one click',clicks(L).length===1,L);ok('the first tap opens the story',await until(s=>s.talk,6),state());await wait(1500);await shot('story');
 ok('the sound runs',/^running/.test(state().sound||''),state().sound);

 if(PARTS.includes('offline')){
 // ---------- without internet, and the phone turns while the game starts
 await finger('home');await wait(1500);mark('off');await again('icon turn');await wait(2500);await shot('offline');await size('started while turning, no internet');
 await js(LOG);await tap(.42,.62);await wait(3000);ok('no internet: the tap goes on',state().talk||state().fight||!/^title/.test(state().scr||''),state());ok('nothing is missing',state().missing===0);await shot('offline_on');unmark('off');await wait(4000);
 }

 if(PARTS.includes('version')){
 // ---------- a new version of the game
 await js('HZP.S.coins=4321;HZP.save()');await wait(1200);const coins=state().coins;await finger('home');await wait(1500);mark('swap');await wait(1200);await again('icon turn');ok('it asks for the new version',await until(s=>s.ask,60));await shot('new_version');
 const y=await at('.ask .yes');if(y)await tap(...y);ok('the new version opens',await until(s=>s.b,60));await wait(3500);ok('with the same save',state().coins===coins,[coins,state().coins]);await shot('new_title');await size('new version');
 }
 // ---------- the story goes on with a tap
 if(PARTS.includes('fight')){
 if(!state().talk){await tap(.42,.62);await until(s=>s.talk,8);await wait(1200)}
 const text=()=>js(`return (document.querySelector('.hzt-text')||{}).textContent||''`),before=await text();let after=before;for(let i=0;i<4&&after===before;i++){await tap(.5,.6);await wait(1300);after=await text()}ok('a tap brings the next line',after!==before,[before,after]);
 for(let i=0;i<20&&!state().fight;i++){if(state().talk)await js('HZTalk.skip()');await wait(700)}
 ok('the fight opens',await until(s=>s.fight,20));await until(s=>s.phase==='walk'||s.phase==='fight',12);for(let i=0;i<8&&state().talk;i++){await js('HZTalk.skip()');await wait(900)}

 // ---------- walk and formation with the finger
 await js(`const g=HZBattle.g,o=g.order;window.__o=[];g.order=function(q){__o.push(q.type);return o.apply(this,arguments)}`);await seen();
 const mid=()=>js(`const h=HZBattle.g.heroes.filter(h=>!h.dead);return h.reduce((s,h)=>s+h.x,0)/h.length`),x0=await mid();await tap(.6,.55);let x1=x0;for(let k=0;k<6&&Math.abs(x1-x0)<=5;k++){await wait(2200);x1=await mid()}const o1=await js('return __o.splice(0)');ok('a tap on the ground lets the team walk',o1&&o1.length>0&&Math.abs(x1-x0)>5,[o1,x0,x1]);
 await drag(.4,.55,.4,.3);await wait(1200);const o2=await js('return __o.splice(0)');ok('hold and drag gives an order',o2&&o2.length>0,o2);await shot('fight');

 }

 if(PARTS.includes('win')){
 // ---------- the robot plays the fight to its end
 mark('play');for(let i=0;i<3;i++){await wait(9000);if(/^result/.test(state().scr||''))break;await shot('fight')}
 ok('the fight is won',await until(s=>/^result/.test(s.scr||''),110),state());unmark('play');await wait(2500);await shot('result');
 await js(LOG);
 for(let i=0;i<14&&/^result/.test(state().scr||'');i++){const p=await at('.scr.result .nxt');await tap(...(p&&i>5?p:[.3,.5]));await wait(1500)}ok('the result screen can be left with the finger',!/^result/.test(state().scr||''),state().scr);
 }

 if(PARTS.includes('screens')){
 // ---------- all screens with a rich save: each button that takes a tap gets exactly one click
 await js(fs.readFileSync(G+'/tools/presets.js','utf8')+`;const S=HZPRESET(HZP.C,'rich');for(const k of Object.keys(S.seen||{}))if(/^news_/.test(k))delete S.seen[k];HZP.S=S;HZP.save();setTimeout(()=>location.reload(),1500)`);
 await ready();await wait(3800);await js(LOG);await shot('title2');if(state().ask){const n=await at('.ask .no');if(n)await tap(...n);await wait(900)}await tap(.42,.62);ok('with a save, a tap opens the main screen',await until(s=>/^lobby/.test(s.scr||''),12),state().scr);await wait(2000);await shot('lobby');
 const door=await js(`for(const e of document.querySelectorAll('.scr.lobby .lb-b')){const r=HZP.rect(e),x=r.left+r.width/2,y=r.top+r.height/2,z=document.elementFromPoint(x,y);if(e.dataset.k!=='hero'&&z&&e.contains(z))return[x/HZP.LW,y/HZP.LH,e.dataset.k]}return null`);
 if(door){await tap(door[0],door[1]);ok('a button of the main screen opens its screen',await until(s=>s.scr&&!/^lobby/.test(s.scr),8),[door,state().scr])}else ok('the main screen has buttons',false);
 let boxes=0,one=0;for(const s of['map','party','heroes','bag','forge','shop','gather','duty','journal','settings']){
  for(let i=0;i<2;i++){const ms=await js(`if(HZP.current()==='${s}')return null;const t=performance.now(),now=()=>Math.round(performance.now()-t);await HZP.root('lobby');const a=now();for(let i=0;i<12&&HZP.current()!=='${s}';i++){await new Promise(r=>setTimeout(r,250));await HZP.open('${s}',{})}const b=now(),open=()=>[...document.querySelectorAll('.scr.${s} img')].filter(e=>!(e.complete&&e.naturalWidth)&&${VIEW}(e));for(let i=0;i<150&&open().length;i++)await new Promise(r=>setTimeout(r,100));return[a,b,now(),open().map(e=>String(e.src).slice(-40))]`);if(ms){say('     '+s+': main screen after',ms[0],'ms, open after',ms[1],'ms, all pictures after',ms[2],'ms');if(ms[3].length)ok('all pictures of '+s+' come',false,ms[3])}await wait(1800);if(!i)await shot('s_'+s);await js('window.__top=[...HZP.top.children]');
   const p=await js(`const L=[...document.querySelectorAll('.scr.${s} .tapme,.scr.${s} .it')].filter(e=>!e.closest('a,input,textarea,.bk')).map(e=>{const r=HZP.rect(e),x=r.left+r.width/2,y=r.top+r.height/2,z=document.elementFromPoint(x,y);return r.width>14&&x>20&&x<HZP.LW-20&&y>8&&y<HZP.LH-14&&z&&e.contains(z)?[x/HZP.LW,y/HZP.LH,String(e.className).slice(0,30)]:null}).filter(Boolean);return L.length?L[Math.floor(L.length*${i?.75:.2})]:null`);
   if(!p){say('     no button in',s);break}await seen();await tap(p[0],p[1]);let c=[],E=[];for(let k=0;k<9&&!c.length;k++){await wait(900);const L=await seen()||[];E.push(...L);c=clicks(L)}boxes++;if(c.length===1)one++;else{ok('one click in '+s,false,[p,E]);await shot('no_click_'+s)}await js('for(const e of[...HZP.top.children])if(!__top.includes(e))e.remove()')}}
 ok(one+' of '+boxes+' buttons on all screens got one click',boxes>13&&one===boxes);
 // the blue lantern: one call, and the finger brings it to its end
 await js(`await HZP.root('lobby');for(let i=0;i<12&&HZP.current()!=='lantern';i++){await new Promise(r=>setTimeout(r,250));await HZP.open('lantern',{})}`);await wait(1500);const call=await at('.scr.lantern .lantern-c1');if(call)await tap(...call);await wait(2500);await shot('call');
 let n=0,on=await js(`return !!document.querySelector('.hzcall')`);const was=on;for(;on&&n<24;n++){await tap(.4,.5);await wait(900);on=await js(`return !!document.querySelector('.hzcall')`)}ok('the call of a hero goes on with taps',was&&!on,[call,was,n]);await shot('called');
 }

 say(bad?'=== '+bad+' BAD':'=== all good');await finger('end')};
