// Horizons: the title picture. Pictures: tt_*.webp, cut from our own paintings. The name: own letters, made by /tmp/tt/logo.py
(function(){
'use strict';
const P=HZP;let fresh=0,off=null,box=null,done=false,tm=[];
const bird=(s)=>`<svg width="${s}" height="${s*.5}" viewBox="0 0 40 20"><path d="M2 5C9 1 15 5 20 13C25 5 31 1 38 5C31 5 26 9 20 18C14 9 9 5 2 5Z" fill="#2a1a46"/></svg>`;
const B=[[90,250,20,900,-150,52,0],[60,275,15,940,-160,56,-3],[120,290,13,900,-120,58,-7],[-60,330,17,1200,-240,66,-30],[-90,350,12,1200,-230,70,-31],[1500,300,16,-1200,-120,74,-18],[1530,316,12,-1200,-130,78,-20]];
const isl=(n,x,y,w,d,t,b,tb)=>`<div class="tt-l" style="--d:${d}px;animation:tt-dx ${t}s ease-in-out infinite alternate"><div class="tt-l" style="animation:tt-bob ${tb}s ease-in-out ${-b}s infinite alternate"><img src="${P.url('tt_'+n+'.webp')}" style="left:${x}px;top:${y}px;width:${w}px" alt=""></div></div>`;
function fit(){if(!box)return;const s=Math.max(.8,P.UW/1500,P.UH/850);const x=P.UW/2-770*s,fx=Math.min(-16*s,Math.max(P.UW-1520*s,x)),y=P.UH>600?(P.UH-864*s)/2:-24*s-(s-.8)*110;box.style.transform=`translate(${fx.toFixed(1)}px,${y.toFixed(1)}px) scale(${s.toFixed(4)})`;const q=box.querySelector('.tt-shp');if(q)q.style.left=Math.min(0,(P.UW-fx)/s-1500)+'px'}
const started=S=>!!S&&(Object.keys(S.stages||{}).some(k=>S.stages[k]&&S.stages[k].clears)||Object.keys(S.seen||{}).length>0);
const where=S=>{const C=P.C;let id=null;for(const c of C.mapList(S)||[])for(const s of c.stages||[])if(s.now&&!s.soon)id=s;if(!id){const L=[];for(const c of C.mapList(S)||[])for(const s of c.stages||[])if(s.cleared)L.push(s);id=L.pop()}const all=C.mapList(S)||[];const ch=id&&all.find(c=>c.stages.includes(id));return id?`${ch&&ch.name?P.esc(ch.name)+' &nbsp;·&nbsp; ':''}Stage ${id.id} &nbsp;${P.esc(id.name||'')}`:''};
P.newGame=P.newGame||async function(){
 if(!await P.ask({title:'New game?',text:'You start again at the first bell. The game that you have now ends.',yes:'New game',no:'Keep my game',safe:1}))return false;
 if(!await P.ask({title:'Really?',text:'All heroes, all gear and all stars go back to the sky. Nobody can call them back.',yes:'Yes, start again',no:'No, wait',safe:1}))return false;
 if(window.HZAPP&&HZAPP.newGame){await HZAPP.newGame();return true}
 if(window.HZSAVE&&HZSAVE.wipe)HZSAVE.wipe();const set=P.S&&P.S.set;P.S=P.C.newGame(Date.now());if(set)P.S.set=set;P.save();P.play({stage:'1-1'});return true};
P.sound=P.sound||function(on){const s=P.S&&P.S.set;if(s){s.sound=on?1:0;s.music=on?1:0;P.save()}P.volume()};
P.volume=P.volume||function(){const s=(P.S&&P.S.set)||{},v=x=>x===undefined?1:Math.max(0,Math.min(1,+x));if(window.SFX&&SFX.setVolume)try{SFX.setVolume({sound:v(s.sound),music:v(s.music),voice:v(s.voice)})}catch(e){}};
P.spk=P.spk||((on,s)=>`<svg class="ico" width="${s||26}" height="${s||26}" viewBox="0 0 48 48"><path d="M7 18h9l12-10v32L16 30H7z" fill="${on?'#ffe9b0':'#9c93b8'}" stroke="#17132e" stroke-width="2.6" stroke-linejoin="round"/>${on?'<path d="M33 17c4 4 4 10 0 14M38 11c8 7 8 19 0 26" fill="none" stroke="#4fe3dc" stroke-width="3.6" stroke-linecap="round"/>':'<path d="M34 18l10 12M44 18L34 30" stroke="#ff8a7c" stroke-width="4" stroke-linecap="round"/>'}</svg>`);
P.screen('title',{
 need:()=>['sky','white','forge','kites','low','bigship','cl_l','cl_r','logo','isle'].map(k=>'tt_'+k+'.webp'),
 open(el){
  if(off)off();fresh=1;Promise.resolve().then(()=>fresh=0);if(P.volume)P.volume();done=false;const S=P.S,old=started(S),u=n=>P.url('tt_'+n+'.webp');
  el.innerHTML=`<div class="tt-w">
   <img src="${u('sky')}" style="left:0;top:0;width:1536px;height:864px" alt=""><img src="${u('sky')}" style="left:-1534px;top:0;width:1536px;height:864px;transform:scaleX(-1)" alt="">
   <div class="tt-sun"></div><div class="tt-rays"></div>
   ${[[930,540,240,150,0],[690,360,200,130,-2.6],[600,650,260,150,-4.4],[1190,560,230,150,-5.6],[1220,700,260,160,-1.4]].map(q=>`<i class="tt-bolt" style="left:${q[0]-q[2]/2}px;top:${q[1]-q[3]/2}px;width:${q[2]}px;height:${q[3]}px;animation-delay:${q[4]}s;animation-duration:${6+(q[0]%5)}s"></i>`).join('')}
   ${isl('kites',1178,47,363,3,19,2,5.2)}
   ${isl('white',352,5,356,4,17,0,4.6)}
   <div class="tt-l" style="--d:5px;animation:tt-dx 16s ease-in-out infinite alternate"><div class="tt-l" style="animation:tt-bob 5s ease-in-out -2s infinite alternate"><img src="${u('forge')}" style="left:893px;top:76px;width:357px" alt=""><i class="tt-fire" style="left:1087px;top:211px;width:120px;height:120px"></i><i class="tt-fire" style="left:1027px;top:106px;width:110px;height:120px;animation-delay:-.8s"></i>${[0,1,2,3,4,5].map(i=>`<i class="tt-em" style="left:${1047+i*28}px;top:${200-(i%3)*30}px;--x:${40+i*13}px;--y:${-120-i*14}px;animation-delay:${-i*.9}s"></i>`).join('')}</div></div>
   ${B.map(b=>`<div class="tt-b" style="left:${b[0]}px;top:${b[1]}px;--x:${b[3]}px;--y:${b[4]}px;animation-duration:${b[5]}s;animation-delay:${b[6]}s">${bird(b[2]).replace('<svg','<svg style="animation-delay:'+(-b[2]*.07).toFixed(2)+'s"')}</div>`).join('')}
   ${[0,1,2,3].map(i=>`<i class="tt-sh" style="left:${600+i*30}px;top:${60+i*44}px;--x:${330+i*50}px;--y:${-60+i*46}px;animation-delay:${-i*4.3}s"></i>`).join('')}
   <div class="tt-l" style="--d:9px;animation:tt-dx 15s ease-in-out infinite alternate"><img src="${u('low')}" style="left:0;top:264px;width:604px" alt=""><i class="tt-fire" style="left:455px;top:500px;width:70px;height:60px;animation-duration:2.3s"></i></div>
   <div class="tt-l tt-shp"><div class="tt-l" style="animation:tt-sail 9s ease-in-out infinite alternate;transform-origin:1290px 700px"><img src="${u('bigship')}" style="left:1130px;top:425px;width:320px" alt=""><i class="tt-lamp" style="left:1368px;top:532px;width:126px;height:126px"></i></div><i class="tt-mist"></i></div>
   <div class="tt-l" style="--d:14px;animation:tt-dx 13s ease-in-out infinite alternate-reverse"><img src="${u('cl_l')}" style="left:-26px;top:647px;width:372px" alt=""><img src="${u('cl_r')}" style="left:948px;top:596px;width:620px" alt=""></div>
   <div class="tt-sea"></div>
   <div class="tt-logo" style="top:306px"><div class="tt-in" style="position:absolute;inset:0"><i class="tt-a tt-back"></i><img class="tt-n" src="${u('logo')}" alt="Horizons"><div class="tt-a tt-hole"><img src="${u('isle')}" alt=""></div><i class="tt-a tt-lamp"></i><div class="tt-a tt-shine"><i></i></div></div></div>
  </div>
  <div class="tt-go wait"><b>${old?'Tap to sail on':'Tap to begin'}</b><p>${old?where(S):'Every isle hangs on a chain. Tonight one of them breaks.'}</p></div>
  <div class="tt-cor wait"><button class="sign tt-lang" aria-label="Language">EN</button><button class="sign tt-snd" aria-label="Sound"></button>${old?'<button class="sign tt-new">New game</button>':''}</div><div class="tt-white"></div>`;
  box=el.querySelector('.tt-w');fit();off=P.onSize(fit);P.music('calm');
  tm=[setTimeout(()=>el.querySelectorAll('.wait').forEach(q=>q.classList.remove('wait')),900)];
  const sb=el.querySelector('.tt-snd'),on=()=>{const s=(P.S&&P.S.set)||{};return !!(+s.sound||+s.music)||s.sound===undefined},ds=()=>sb.innerHTML=P.spk(on());ds();
  P.tap(sb,()=>{P.sound(!on());ds();P.snd('tap')},{sound:null});
  P.tap(el.querySelector('.tt-lang'),()=>P.ask({title:'Language',text:'English is ready. Japanese comes later.',no:null,yes:'English it is'}));
  const n=el.querySelector('.tt-new');if(n)P.tap(n,()=>{P.newGame()});
  P.tap(el,()=>{if(done)return;done=true;P.snd('door');el.querySelector('.tt-white').style.opacity=.9;tm.push(setTimeout(()=>{if(started(P.S))P.home();else P.play({stage:'1-1'});setTimeout(()=>{done=false;const w=el.querySelector('.tt-white');if(w)w.style.opacity=0},900)},380))},{sound:null});
 },
 back(){return true},
 close(){if(fresh)return;if(off)off();off=null;box=null;tm.forEach(clearTimeout);tm=[]}
});
})();
