// The way through a chapter: a long painted strip. Nine stops hang on one rope. Second view: the isles with all chapters.
// Everything that belongs to one chapter stands in WAY below: a new chapter = one picture (tools/map/strip.py) and one entry. A chapter without an entry uses the picture of the last one that has one.
(function(){
'use strict';
const P=HZP,I=HZIC,ART=()=>window.HZ_ART||{},$=(e,s)=>e.querySelector(s),$$=(e,s)=>[...e.querySelectorAll(s)];
/* ---------- small figures from the atlases. Fig(id,{s,dark,flip,eyes}) → {el, put(x,y), tick(ms)}. x, y = foot point in units */
const KIND={snagling:'snagling',rivet_crab:'crab',hookgull:'gull',winchhand:'winchhand',winch_king:'king',eleven_hats:'hats',merrigo:'merrigo'};
const EYES={king:[[-1,-91],[18,-92]]};
function Fig(id,o){o=o||{};const k=KIND[id]||id,A=ART().atlas&&ART().atlas[k];if(!A)return Sim(id,o);const mv=A.moves[o.move||'idle']||A.moves.idle,fr=mv.slice(4),s=o.s||1;let l=0,t=0,r=0,b=0;for(const f of fr){l=Math.min(l,f[4]);t=Math.min(t,f[5]);r=Math.max(r,f[4]+f[2]);b=Math.max(b,f[5]+f[3])}
 const c=document.createElement('canvas'),w=r-l,h=b-t;c.width=w;c.height=h;c.className='hzfig px';c.style.cssText=`position:absolute;width:${w*s}px;height:${h*s}px;transform-origin:${-l*s}px 0;pointer-events:none`+(o.flip?';transform:scaleX(-1)':'');
 const x=c.getContext('2d'),pic='a_'+k+'.webp';let last=-1,off=(id.length*37+(o.seed||0)*53)%400;const F={el:c,id:k,w:w*s,h:h*s,top:t*s,x:0,y:0,dark:o.dark,put(X,Y){F.x=X;F.y=Y;c.style.left=X+l*s+'px';c.style.top=Y+t*s+'px';return F},again(){last=-1},
  tick(ms){const im=P.img[pic];if(!im)return;const i=Math.floor((ms+off)/1000*(mv[0]||8)*(o.slow||1))%fr.length;if(i===last)return;last=i;const f=fr[i];x.clearRect(0,0,w,h);x.drawImage(im,f[0],f[1],f[2],f[3],f[4]-l,f[5]-t,f[2],f[3]);
   if(F.dark){x.globalCompositeOperation='source-atop';x.fillStyle=F.dark;x.fillRect(0,0,w,h);x.globalCompositeOperation='source-over';const E=EYES[k];if(E&&o.eyes)for(const e of E){const X=e[0]-l,Y=e[1]-t+(f[5]-t?0:0),g=x.createRadialGradient(X,Y,0,X,Y,11);g.addColorStop(0,'rgba(255,190,90,.95)');g.addColorStop(.35,'rgba(255,110,40,.6)');g.addColorStop(1,'rgba(255,80,20,0)');x.fillStyle=g;x.fillRect(X-12,Y-12,24,24);x.fillStyle='#fff0b8';x.fillRect(X-2,Y-1,4,2)}}}};
 P.load([pic]);return F}
// the simple drawing of an enemy that has no pictures yet (HZTHINGS.FIGS FIGS3 FIGS4 of things2.js, things3.js, things4.js). When the real figure is there, Fig takes it by itself
const SIM={};
function Sim(id,o){if(id==='mother_updraft')return Fig('hookgull',Object.assign({},o,{s:(o.s||1)*3,slow:.5}));const T=window.HZTHINGS||{},f=(T.FIGS||{})[id]||(T.FIGS3||{})[id]||(T.FIGS4||{})[id];if(!f)return null;
 const L=SIM[id]||(SIM[id]=[0,1,2,3,4,5].map(i=>{const c=document.createElement('canvas');c.width=f.w;c.height=f.h;const x=c.getContext('2d',{willReadFrequently:true});x.translate(f.ox,f.oy);f.draw(x,'idle',i/6,i);const q=x.getImageData(0,0,f.w,f.h),a=q.data,w=f.w,n=w*f.h,on=new Uint8Array(n);for(let j=0;j<n;j++)a[j*4+3]=(on[j]=a[j*4+3]>120?1:0)*255;for(let j=0;j<n;j++)if(!on[j]&&(on[j-1]||on[j+1]||on[j-w]||on[j+w])){a[j*4]=28;a[j*4+1]=22;a[j*4+2]=38;a[j*4+3]=255}x.putImageData(q,0,0);return c}));
 const s=o.s||1,c=document.createElement('canvas');c.width=f.w;c.height=f.h;c.className='hzfig px';c.style.cssText=`position:absolute;width:${f.w*s}px;height:${f.h*s}px;transform-origin:${f.ox*s}px 0;pointer-events:none`+(o.flip?';transform:scaleX(-1)':'');const x=c.getContext('2d');let last=-1;
 const F={el:c,id,w:f.w*s,h:f.h*s,top:-f.oy*s,x:0,y:0,dark:o.dark,put(X,Y){F.x=X;F.y=Y;c.style.left=X-f.ox*s+'px';c.style.top=Y-f.oy*s+'px';return F},again(){last=-1},tick(ms){const i=Math.floor((ms+(o.seed||0)*230)/1000*6*(o.slow||1))%6;if(i===last)return;last=i;x.globalCompositeOperation='source-over';x.clearRect(0,0,f.w,f.h);x.drawImage(L[i],0,0);if(F.dark){x.globalCompositeOperation='source-atop';x.fillStyle=F.dark;x.fillRect(0,0,f.w,f.h)}}};return F}
window.HZFIG=Fig;

const LOCK=s=>`<svg class="ico" width="${s}" height="${s}" viewBox="0 0 48 48"><path d="M14 23v-7a10 10 0 0 1 20 0v7" fill="none" stroke="#17132e" stroke-width="10"/><path d="M14 23v-7a10 10 0 0 1 20 0v7" fill="none" stroke="#d9cfee" stroke-width="5"/><path d="M9 21h30v21H9z" fill="#ffc93c" stroke="#17132e" stroke-width="3" stroke-linejoin="round"/><path d="M10.500 34h27v6.500h-27z" fill="#d98a1c"/><path d="M24 27v8" stroke="#17132e" stroke-width="5" stroke-linecap="round"/></svg>`;
/* ---------- the strips. All x and y in pixels of the picture `land` (y 0 = upper edge of the normal screen).
   land w sky skyw = pictures and widths. low, end = colours under the sky and behind the right end. stop[1..9] = x of the stops. post = x of the posts, one more rope between each two.
   an = moving pictures [file,x,y,w,h,frames,fps,class]. lamp = lights [x,y,class]. win = where the small picture of the card is cut (dots left of the stop, else 150).
   big = {stop:[enemy,dx,y,{more}]} the large ones. folk = people who stand on the way [id,x,y,{flip},when(done,cur)]. dark(n) = colour of the shape of an enemy that nobody has met. foe = [dx,y] of the small ones */
const CLOUD=1400,CARD=432,TOPY=291,D1='rgba(24,17,52,.80)',N1='rgba(52,41,98,.84)',G1='rgba(38,28,76,.88)';
const WAY={
 1:{land:'map_land.webp',w:3630,sky:'map_sky.webp',skyw:2100,pics:['st_field_sails.webp','st_quay_flame.webp','st_quay_smoke.webp'],
  stop:[0,205,585,1130,1450,1790,2110,2560,2900,3270],post:[15,395,775,1000,1260,1640,1940,2280,2400,2720,3080,3460,3660],
  an:[['st_field_sails.webp',2039,22,224,224,6,7],['st_quay_flame.webp',393,139,15,23,6,8],['st_quay_flame.webp',769,129,15,23,6,8],['st_quay_smoke.webp',352,18,44,56,12,7]],
  lamp:[[401,150,''],[777,140,' b'],[574,196,' c'],[3135,158,' b'],[2926,98,'']],win:{6:235},
  big:{3:['eleven_hats',72,308],6:['merrigo',150,316],9:['winch_king',128,308,{eyes:1,slow:.8,shape:G1}]},
  folk:[['pip',668,308,{flip:1},(done,cur)=>done>=2||cur>2],['edda',90,306,{}]],dark:n=>n>6?N1:D1},
 // the wood of the gulls: tools/map/ch2.py
 2:{land:'map2_land.webp',w:5060,sky:'map2_sky.webp',skyw:2480,low:'#342a62',end:['transparent','transparent'],pics:['map2_kites.webp','map2_cask.webp'],
  stop:[0,430,1010,1530,1990,2500,3050,3650,4180,4640],post:[15,225,640,830,1210,1330,1730,1800,2200,2310,2700,2860,3250,3470,3850,4010,4360,4480,4850,5040],
  an:[['map2_cask.webp',103,76,74,116,12,8],['map2_cask.webp',215,54,74,116,12,6],['map2_cask.webp',383,80,74,116,12,7],['map2_kites.webp',1100,44,340,250,12,8]],
  lamp:[[298,222,' s'],[104,222,' s'],[3003,117,' b'],[4273,193,' c']],win:{3:120,6:100,7:70,9:100},
  big:{3:['comealong',150,304,{}],6:['aunt_verjuice',196,316,{}],9:['mother_updraft',196,314,{slow:.8,shape:G1}]},
  folk:[['bronagh',86,306,{}],['bettany',300,308,{flip:1},(done,cur)=>done===9],['nim',3405,308,{},(done,cur)=>cur>6&&done<9]],dark:n=>n>4&&n<7?N1:D1},
 // the leaning town: tools/map/ch3.py
 3:{land:'map3_land.webp',w:5000,sky:'map3_sky.webp',skyw:2480,low:'#342a62',end:['transparent','transparent'],pics:[],
  stop:[0,330,890,1430,1910,2430,2960,3580,4100,4580],post:[15,130,530,690,1090,1185,1660,1705,2115,2180,2680,2760,3230,3370,3785,3870,4330,4400,4760,4895],
  an:[],lamp:[[1443,32,' b'],[1970,214,''],[3422,77,' b']],win:{3:120,6:130,9:110},
  big:{3:['wedding_cask',150,310,{}],6:['makefast',60,310,{}],9:['ballast',176,312,{slow:.8,shape:G1}]},
  folk:[['bettany',612,304,{}],['pip',1040,308,{flip:1},(done,cur)=>cur>1]],dark:n=>n>4?N1:D1},
 // the ropemill and the empty house: tools/map/ch4.py
 4:{land:'map4_land.webp',w:5040,sky:'map4_sky.webp',skyw:2480,low:'#342a62',end:['#1d1430','#141029'],pics:[],
  stop:[0,610,1210,1745,2270,2795,3310,3805,4270,4680],post:[15,235,375,890,960,1455,1530,1965,2035,2505,2565,3020,3090,3530,3600,4000,4060,4480,4535,4825,5015],
  an:[],lamp:[[122,140,' s'],[272,139,' s'],[1414,162,' s'],[2823,82,' b'],[2822,157,' s'],[3810,92,' s'],[3980,92,' s'],[4388,107,' s'],[4710,147,' s'],[4815,132,' s'],[4906,132,' s']],win:{3:120,6:130,9:110},
  big:{3:['fifth_wheel',140,310,{}],6:['general_nuisance',130,310,{}],9:['great_snarl',160,312,{s:.9,slow:.8,shape:G1}]},
  folk:[['gethin',300,308,{}],['corin',1330,308,{flip:1},(done,cur)=>cur>2]],dark:n=>n>4?N1:D1},
 // the cliffs, the Low Chain and the cliff head: tools/map/ch5.py
 5:{land:'map5_land.webp',w:5000,sky:'map5_sky.webp',skyw:2480,low:'#342a62',end:['transparent','transparent'],pics:[],
  stop:[0,330,890,1430,1910,2430,2960,3580,4100,4580],post:[15,130,530,690,1090,1185,1660,1705,2115,2210,2680,2760,3230,3300,3785,3895,4330,4440,4760,4910],
  an:[],lamp:[],win:{3:120,6:130,9:110},
  big:{3:['the_crosscuts',140,310,{}],6:['sour_dora',130,310,{}],9:['sorrel_keech',160,312,{slow:.8,shape:G1}]},
  folk:[['pip',1080,308,{flip:1},(done,cur)=>cur>1],['bettany',3700,308,{flip:1},(done,cur)=>cur>7]],dark:n=>n>3&&n<7||n===8?N1:D1}
};
const wayOf=c=>{if(WAY[c])return WAY[c];let k=1;for(const q in WAY)if(+q<c)k=+q;return WAY[k]};
/* one rope between each two posts: [from, to, number of the stop or 0] */
const spans=w=>w.post.slice(1).map((b,i)=>{const a=w.post[i];return[a,b,Math.max(0,w.stop.findIndex((x,n)=>n&&x>a&&x<b))]});
window.HZWAY={of:wayOf,all:WAY,x0:(w,n)=>w.stop[n]-(w.win&&w.win[n]||150)};
const WORLD=['Hawser Isle','Tallymark Isle','The Drowned Fleet','The Chainworks','The Slack Isles'],WPOS=[[.125,.62],[.345,.36],[.52,.62],[.665,.475],[.885,.37]];
const KINDNAME={normal:'Stage',mini:'Mini-boss',boss:'Boss'};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,mmss=s=>Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0');
let el,st,came=null,lastC=0;            // st = everything of the open screen
/* rope as pixels: from x0 to x1, the lowest point is sag deeper */
const RC={on:['#fff0c4','#e7c58c','#c0935a','#8a5f36'],off:['#a9a0c4','#857ba6','#655b88','#483f68']};
function ropePic(w,sag,c,th){const k=document.createElement('canvas');th=th||9;k.width=w;k.height=sag+th+8;k.className='px';const x=k.getContext('2d');for(let i=0;i<w;i++){const u=2*i/w-1,y=Math.round(sag*(1-u*u))+3;x.fillStyle='#17132e';x.fillRect(i,y-1,1,th+2);for(let j=0;j<th;j++){const q=(i+j*2)%9;x.fillStyle=q===0?c[3]:q===1?c[2]:j<2?c[0]:j<th-3?c[1]:c[2];x.fillRect(i,y+j,1,1)}}return k}
function post(lit){const k=document.createElement('canvas');k.width=26;k.height=100;k.className='px map_post';const x=k.getContext('2d'),R=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},K='#17132e';
 R(K,6,32,14,68);R('#70423a',7,33,12,66);R('#9e6244',7,33,3,66);R('#4a2c34',16,33,3,66);R(K,3,28,20,8);R('#c98e56',4,29,18,3);R('#8a543c',4,32,18,3);
 R(K,5,44,16,9);R('#e7c58c',6,45,14,7);for(let i=0;i<4;i++)R('#a9794a',7+i*4,45,1,7);
 R(K,6,6,14,22);R('#c9a46a',7,7,12,3);R(K,10,1,6,6);R('#c9a46a',11,2,4,4);R(lit?'#ffd65e':'#3d3768',8,11,10,12);if(lit){R('#fffadc',11,13,4,8);R('#ff9a3c',8,20,10,3)}else R('#565088',10,12,2,9);R('#c9a46a',7,24,12,3);return k}

/* which stop is the team at */
function where(m){const n=m.findIndex(s=>s.now&&!s.soon);if(n>=0)return n+1;let k=1;m.forEach((s,i)=>{if(s.open)k=i+1});return k}
const place=id=>{const[c,n]=id.split('-').map(Number),d=P.C.data&&P.C.data.chapters&&P.C.data.chapters[c-1],s=d&&d.stages[n-1];return s&&s.place?s.place.split('. ')[0].replace(/\.$/,''):''};
const strip=(f,x,y,w,h,n,fps,c)=>`<i class="map_an ${c||''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background-image:url(${P.url(f)});--n:${-n*w}px;animation:map_an ${(n/fps).toFixed(2)}s steps(${n}) infinite"></i>`;

/* the chapters that are built, the newest open one, and what stands in front of one that is still closed */
const maps=()=>P.C.mapList(P.S),built=c=>!!c&&!c.stages.every(s=>s.soon),reach=c=>built(c)&&c.stages[0].open,before=c=>c.number>1?`${c.number-1}-9`:'';
const newest=L=>{let k=1;for(const c of L)if(reach(c))k=c.number;return k};
const pics=c=>{const w=wayOf(c);return[w.land,w.sky,'map_cloud.webp','k_ring_rope.webp','k_ring_lit.webp','k_ring_dim.webp',w.pics[0]]};
/* to another chapter: the picture goes dark for a moment, the new strip comes in from its side */
async function sail(c,o){const me=st;if(!me||me.busy)return;me.busy=1;P.mk('i','map_dark',el);await Promise.all([P.load(pics(c)),P.wait(170)]);if(st!==me)return;cancelAnimationFrame(me.raf);voyage(c,o);const d=P.mk('i','map_dark off',el);setTimeout(()=>d.remove(),420)}

function voyage(c0,o0){const S=P.S,C=P.C,all=maps(),c=c0||newest(all),ch=all[c-1],w=wayOf(c),LW=w.w,STOP=w.stop,SPAN=spans(w),isle=Math.ceil(c/5),cur=where(ch.stages),done=ch.stages.filter(s=>s.cleared).length;lastC=c;o0=o0||{};
 st={mode:'way',ch,c,way:w,cur,x:0,v:0,figs:[],drag:null,card:null,t0:performance.now(),glide:null,raf:0};
 const max=C.TUNE&&C.TUNE.chapterStarsFloats,full=ch.stages.length*3,got=S.got&&S.got['stars'+c],farm=C.isOpen(S,'farm'),after=C.START&&C.START.opens&&C.START.opens.farm||'1-3',now=ch.stages[cur-1];
 // the big button leads to the newest open stage, also when it is in another chapter
 const nx=all[c],pv=all[c-2],isles5=all.slice(isle*5-5,isle*5).filter(built);let goal=now;if(now.cleared)for(const q of all)for(const s of q.stages)if(s.now&&s.open&&!s.soon)goal=s;
 el.style.setProperty('--lw',LW+'px');el.style.setProperty('--sw',w.skyw+'px');for(const[k,v]of[['--low',w.low],['--e1',w.end&&w.end[0]],['--e2',w.end&&w.end[1]]])if(v)el.style.setProperty(k,v);else el.style.removeProperty(k);
 el.classList.remove('map_open');el.innerHTML=`<div class="map_view"><div class="mid540"><div class="map_sky" style="background-image:url(${P.url(w.sky)})"></div>
  <div class="map_land"><img class="px map_img" src="${P.url(w.land)}" alt="">
   ${w.an.map(a=>strip(...a)).join('')}
   ${w.lamp.map(l=>`<i class="map_lamp${l[2]||''}" style="left:${l[0]}px;top:${l[1]}px"></i>`).join('')}
   <div class="map_back"></div><div class="map_veil" style="left:${STOP[cur]+210}px;width:${LW-STOP[cur]+400}px"></div><div class="map_ropes"></div><div class="map_team"></div><div class="map_stops"></div></div>
  <div class="map_cloud" style="background-image:url(${P.url('map_cloud.webp')})"></div></div></div>
  <div class="map_foot"><div class="mid540 map_bar">
   <button class="map_arr l" aria-label="${pv?'Chapter before':'Isles'}">${P.ic('back',26)}</button>
   <button class="sign map_chap"><span class="map_cn">Chapter ${c}</span><b>${P.esc(ch.name)}</b><span class="map_dots">${ch.stages.map((s,i)=>`<i class="${s.cleared?'d':''}${i+1===cur&&!s.cleared?' n':''}${s.kind==='mini'?' m':s.kind==='boss'?' b':''}"></i>`).join('')}</span></button>
   <button class="map_arr r" aria-label="Next chapter">${P.ic('back',26)}</button>
   <button class="map_gift"><span class="map_gs">${P.ic('star',26)}<b>${ch.stars}<em>/${full}</em></b></span><span class="map_gb"><i style="width:${ch.stars/full*100}%"></i></span><span class="map_gt">${got?'Gift taken':`Gift ${P.thing('floats',20)} ${max}`}</span></button>
   <button class="sign map_farm${farm?'':' map_shut'}">${P.ic('mats',34)}<span>${farm?'Material<br>stages':`Opens<br>after ${after}`}</span>${farm&&C.hints(S).farm?'<i class="dot"></i>':farm?'':`<i class="map_lk">${LOCK(20)}</i>`}</button>
   <button class="btn go map_go"><b>${goal.cleared?'Sail again':'Set sail'}</b><span>${goal.id} ${P.esc(goal.name)}</span></button></div></div>`;
 const land=$(el,'.map_land'),ropes=$(el,'.map_ropes'),stops=$(el,'.map_stops'),team=$(el,'.map_team'),back=$(el,'.map_back');
 // rope and posts
 SPAN.forEach(([a,b,n],i)=>{const sag=n?Math.round(18+(b-a)*.05):Math.round((b-a)*.09),nx=STOP.findIndex(x=>x>a),lit=n?n<=cur:nx>0?nx<=cur:cur===9&&ch.stages[8].cleared,r=ropePic(b-a,sag,lit?RC.on:RC.off);r.classList.add('map_rope');r.style.cssText=`left:${a}px;top:${TOPY}px;animation-delay:${-i*.7}s`;ropes.appendChild(r);SPAN[i].sag=sag});
 SPAN.forEach(([a,b,n],i)=>{const nx=STOP.findIndex(x=>x>a),lit=nx>0?nx<=cur:cur===9&&ch.stages[8].cleared,p=post(lit);p.style.cssText=`left:${a-13}px;top:${TOPY-36}px`;ropes.appendChild(p);if(lit)ropes.appendChild(P.mk('i','map_lamp s'+(i%2?' b':''),null)).style.cssText=`left:${a}px;top:${TOPY-19}px`});
 // the nine stops
 ch.stages.forEach((s,i)=>{const n=i+1,sp=SPAN.find(q=>q[2]===n),x=STOP[n],y=TOPY+sp.sag+8,c=s.cleared,is=n===cur,big=s.kind==='boss',mini=s.kind==='mini',b=P.mk('button',`map_stop ${s.kind}${c?' done':''}${is?' cur':''}${s.open?'':' shut'}`,stops);b.style.cssText=`left:${x-60}px;top:${y}px`;b.dataset.n=n;b.setAttribute('aria-label','Stage '+s.id+' '+s.name);
  const pic=is&&!c?'k_ring_lit':s.open?'k_ring_rope':'k_ring_dim';
  b.innerHTML=`<span class="map_sw" style="animation-delay:${-i*.83}s"><i class="map_hook"></i><span class="map_ring">${is?'<i class="map_halo"></i>':''}<i class="map_disc"></i><img src="${P.url(pic+'.webp')}" alt=""><b class="o">${n}</b>${s.open?'':`<em>${LOCK(24)}</em>`}</span>${mini||big?`<span class="map_skull">${P.ic('skull',big?26:21)}</span>`:''}${s.open&&(c||!is)?`<span class="map_st">${s.stars.map(v=>P.ic(v?'star':'starx',big?26:23)).join('')}</span>`:is?`<span class="map_nm o">${P.esc(s.name)}</span>`:''}</span>`;
  P.tap(b,()=>card(n))});
 // a board at each end of the rope: the way to the chapter before and to the next one
 const board=(q,x,sp,cl)=>{const open=reach(q),b=P.mk('button','sign map_brd '+cl+(open?'':' shut'),stops,`<span>${cl==='r'&&!open?LOCK(18):''}Chapter ${q.number}</span><b>${P.esc(q.name)}</b>`);b.style.cssText=`left:${x}px;top:${TOPY+Math.round(sp.sag*(1-Math.pow(2*(x-sp[0])/(sp[1]-sp[0])-1,2)))+34}px`;P.tap(b,()=>open?sail(q.number,{dir:cl==='r'?1:-1}):closed(q),{sound:open?'page':null})};
 if(built(nx)){const sp=SPAN[SPAN.length-1];board(nx,(sp[0]+sp[1])/2,sp,'r')}if(pv&&!SPAN[0][2])board(pv,(SPAN[0][0]+SPAN[0][1])/2,SPAN[0],'l');
 // figures
 const add=(id,x,y,o,to)=>{const f=Fig(id,o);if(!f)return;f.put(x,y-(o.up||0));const sh=P.mk('i','map_sh',to||back);sh.style.cssText=`left:${x-Math.min(f.w,150)*.36}px;top:${y-6}px;width:${Math.min(f.w,150)*.72}px`;(to||back).appendChild(f.el);st.figs.push(f);return f};
 ch.stages.forEach((s,i)=>{const n=i+1,x=STOP[n],e=info(s.id).enemies||[],dark=s.open?null:w.dark(n),B=w.big[n];
  if(B)return add(B[0],x+B[1],B[2],Object.assign({up:fly(B[0])},B[3],{dark:dark&&B[3]&&B[3].shape||dark}));
  if(s.cleared)return;const L=e.slice(0,2);L.forEach((q,j)=>add(q,x+84+j*76,(q==='hookgull'?304:312)+j*10,{dark,seed:i+j,up:fly(q)}))});
 for(const f of w.folk)if(!f[4]||f[4](done,cur))add(f[0],f[1],f[2],Object.assign({},f[3]));
 const ids=S.party.filter(Boolean),order=[S.party[3],S.party[1],S.party[2],S.party[0]].filter(Boolean),X=STOP[cur],off=ids.length===1?[-34]:ids.length===2?[-92,-26]:ids.length===3?[-140,-84,-24]:[-186,-132,-80,-22];
 order.forEach((id,i)=>add(id,X+off[i]-6,i%2?330:316,{seed:i},team));
 for(const f of st.figs)f.tick(0);
 // only what is near the screen moves (cheap phones)
 st.near=[...$$(land,'.map_rope,.map_stop,.map_an,.map_lamp')].map(e=>({e,a:e.offsetLeft,b:e.offsetLeft+e.offsetWidth,on:0}));
 // buttons
 P.head(el,{title:ch.name,money:['coins'],more:''});const h1=$(el,'.hd h1');h1.innerHTML=`${P.esc(ch.name)}<small>Chapter ${c}, ${WORLD[isle-1]}</small>`;
 P.tap($(el,'.map_go'),()=>P.open('party',{stage:goal.id}),{sound:'button'});
 P.tap($(el,'.map_chap'),()=>isles(c),{sound:'page'});P.tap($(el,'.map_arr.l'),()=>pv?sail(c-1,{dir:-1}):isles(1),{sound:'page'});P.tap($(el,'.map_arr.r'),()=>reach(nx)?sail(c+1,{dir:1}):isles(Math.min(c+1,all.length)),{sound:'page'});
 P.tap($(el,'.map_farm'),()=>farm?P.open('gather'):(P.snd('skill_no'),P.toast(`Gethin opens the material stages after ${after}.`)),{sound:farm?'button':null});
 P.tap($(el,'.map_gift'),()=>P.toast(got?'You took the gift of this chapter. All stars shine.':`All ${full} stars of this chapter give ${max} net floats. ${full-ch.stars} are missing.`));
 // one knob for each chapter of this isle that is built
 if(isles5.length>1){const k=P.mk('div','map_kn',el);for(const q of isles5){const b=P.mk('button',`map_k${q.number===c?' on':''}${q.stages.every(s=>s.cleared)?' d':''}${reach(q)?'':' shut'}`,k,`<i><b class="o">${q.number}</b></i>${reach(q)?'':`<em>${LOCK(17)}</em>`}`);b.setAttribute('aria-label','Chapter '+q.number+' '+q.name);P.tap(b,()=>q.number===c?0:reach(q)?sail(q.number,{dir:q.number>c?1:-1}):closed(q),{sound:reach(q)?'page':null})}}
 drag($(el,'.map_view'));st.x=clamp(X-P.UW/2+40,0,lim());st.x0=st.x;const to=o0.dir===1&&done===9?0:st.x;st.x=clamp(to-(o0.dir||1)*240,0,lim());go(to,900);loop()}
const closed=q=>{P.snd('skill_no');P.toast(`${q.name} waits. Win ${before(q)} first.`)};

const lim=()=>st.way.w-P.UW+(st.card?CARD:0);
const go=(x,ms)=>{st.v=0;st.glide={a:st.x,b:clamp(x,0,lim()),t:performance.now(),ms:ms||420}};
function draw(ms){const x=Math.round(st.x*2)/2;st.L=st.L||$(el,'.map_land');st.K=st.K||$(el,'.map_sky');st.W=st.W||$(el,'.map_cloud');st.L.style.transform=`translate3d(${-x}px,0,0)`;st.K.style.transform=`translate3d(${-x*(st.way.k||.28)}px,0,0)`;const c=(x*1.35+ms*.006)%CLOUD;st.W.style.transform=`translate3d(${-c}px,0,0)`}
function loop(){cancelAnimationFrame(st.raf);let last=performance.now();const me=st;const f=t=>{if(st!==me||st.mode!=='way')return;me.raf=requestAnimationFrame(f);const dt=Math.min(50,t-last);last=t;if(document.hidden)return;
  if(me.glide){const g=me.glide,k=clamp((t-g.t)/g.ms,0,1),e=1-Math.pow(1-k,3);me.x=g.a+(g.b-g.a)*e;if(k>=1)me.glide=null}
  else if(!me.drag){const m=lim();if(Math.abs(me.v)>.01){me.x+=me.v*dt;me.v*=Math.pow(.9955,dt*1.0)}if(me.x<0||me.x>m){const q=clamp(me.x,0,m);me.x+=(q-me.x)*Math.min(1,dt*.014);me.v*=.8;if(Math.abs(q-me.x)<.4)me.x=q}}
  draw(t);if(t-(me.lt||0)>160){me.lt=t;const a=me.x-60,b=me.x+P.UW-(me.card?CARD:0)+60;for(const q of me.near){const on=q.b>a&&q.a<b;if(on!==q.on){q.on=on;q.e.classList.toggle('live',on)}}}const l=me.x-150,r=me.x+P.UW+150;for(const q of me.figs)if(q.card||q.x>l&&q.x<r)q.tick(t)};
 st.raf=requestAnimationFrame(f)}
function drag(v){let id=null,p={},sx=0,x0=0,mv=0,lx=0,lt=0;v.addEventListener('pointerdown',e=>{if(st.mode!=='way')return;id=e.pointerId;P.local(e,p);sx=lx=p.x;x0=st.x;mv=0;lt=e.timeStamp;st.v=0;st.glide=null;st.drag=1});
 v.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;P.local(e,p);const d=p.x-sx;if(!mv&&Math.abs(d)<9)return;if(!mv){mv=1;try{v.setPointerCapture(id)}catch(_){}}const m=lim();let x=x0-d;if(x<0)x*=.35;if(x>m)x=m+(x-m)*.35;st.x=x;const dt=Math.max(4,e.timeStamp-lt);st.v=st.v*.5+(lx-p.x)/dt*.5;lx=p.x;lt=e.timeStamp});
 const up=e=>{if(e.pointerId!==id)return;id=null;st.drag=null;if(e.timeStamp-lt>90)st.v=0;st.v=clamp(st.v,-3.2,3.2);if(mv){const stop=q=>{q.stopPropagation();q.preventDefault()};window.addEventListener('click',stop,{capture:true,once:true});setTimeout(()=>window.removeEventListener('click',stop,true),60)}else if(st.card&&e.type==='pointerup'&&!e.target.closest('.map_stop'))shut()};v.addEventListener('pointerup',up);v.addEventListener('pointercancel',up)}

/* ---------- card of one stop */
const foe=id=>{const F=window.HZFOES||{};if((F.mobs||{})[id])return F.mobs[id];for(const g of[F.mini,F.boss])for(const k in g||{})if(g[k]&&g[k].id===id)return g[k];return null};
/* how high it hangs in the air, in dots. The old hookgull has its height in its own picture */
const fly=id=>{const f=/^(cutstring|comealong)$/.test(id)||!KIND[id]&&(foe(id)||{}).fly?foe(id):null;return f&&f.fly?Math.round(f.fly*32*.8):0};
const big_=/hats|merrigo|king|comealong|aunt_|mother_/,BIG={test(id){if(big_.test(id))return true;const F=window.HZFOES||{};for(const g of[F.mini,F.boss])for(const k in g||{})if(g[k]&&g[k].id===id)return true;return false}},BW={comealong:[112,150,.54],aunt_verjuice:[96,150,.5],mother_updraft:[140,240,.66],wedding_cask:[100,170,.7],makefast:[212,150,.7],ballast:[110,170,.5],fifth_wheel:[96,140,.7],general_nuisance:[96,150,.8],great_snarl:[140,250,.44]};
/* what the card tells. From chapter 2 on the enemies come from the real fight (stages2.js ...), not from the old sheet */
function info(id){const q=P.C.stageInfo(P.S,id),Z=window.HZSTAGES;if(id[0]==='1'&&id[1]==='-'||!Z||!Z.all)return q;const s=Z.all()[id];if(!s||!s.groups)return q;const L=[];for(const g of s.groups)for(const l of[g.list,g.second])for(const e of l||[])if(!L.includes(e[0])&&!(foe(e[0])||{}).thing)L.push(e[0]);if(L.length){L.sort((a,b)=>(BIG.test(b)?1:0)-(BIG.test(a)?1:0));q.enemies=L}return q}
function shut(){if(!st.card)return;const c=st.card;st.card=null;st.figs=st.figs.filter(f=>!f.card);c.classList.remove('in');setTimeout(()=>c.remove(),240);el.classList.remove('map_open');$$(el,'.map_stop.sel').forEach(b=>b.classList.remove('sel'));if(st.x>lim())go(lim(),300);P.snd('tap')}
function card(n){const C=P.C,S=P.S,w=st.way,STOP=w.stop,s=st.ch.stages[n-1],q=info(s.id);if(st.card){st.card.remove();st.card=null;st.figs=st.figs.filter(f=>!f.card)}
 $$(el,'.map_stop').forEach(b=>b.classList.toggle('sel',+b.dataset.n===n));const g=q.give||{},L=[];if(g.coins)L.push(['coins',g.coins]);for(const m in g.mats||{})L.push([m,g.mats[m]]);if(g.wicks)L.push(['wicks',g.wicks]);if(g.floats)L.push(['floats',g.floats]);
 const prev=n>1?st.ch.stages[n-2].id:st.c>1?`${st.c-1}-9`:'',names=q.enemies.map(e=>{const m=(foe(e)||{}).name;return m&&!/^(eleven_hats|merrigo|winch_king)$/.test(e)?m:P.nameOf(e).replace(/\b(\w)/g,c=>c.toUpperCase())});
 const c=P.mk('div','map_card',el,`<div class="map_cr"></div><div class="frame map_cb"><div class="map_ch"><span class="gold">${s.kind==='normal'?'Stage':KINDNAME[s.kind]} ${s.id}</span><span class="map_lv">Level ${q.level}</span><h2 class="o2">${P.esc(q.name)}</h2><p class="dim">${P.esc(place(s.id))}</p></div>
  <div class="map_win"><div class="map_wi" style="background-image:url(${P.url(w.land)});background-position:${-window.HZWAY.x0(w,n)}px ${w.winy||-262}px"></div></div><div class="map_wf"></div><div class="map_wn o">${names.map(P.esc).join('<i></i>')}</div>
  <p class="map_goal">${P.esc(q.goal)}</p><div class="map_stars">${q.starTexts.map((t,i)=>`<div class="${q.stars[i]?'on':''}">${P.ic(q.stars[i]?'star':'starx',22)}<span>${P.esc(t)}</span></div>`).join('')}</div>
  <div class="map_low"><div class="map_rw"><span class="dim">${q.first?'First win':'Reward'}${q.best?`<b>Best ${mmss(q.best)}</b>`:''}</span><div>${L.map(r=>P.give({what:r[0],n:r[1],size:46})).join('')}</div></div>${q.open?`<button class="btn go big map_sail">${q.first?'Set sail':'Sail again'}</button>`:`<div class="map_wait"><i class="map_lkb">${LOCK(34)}</i><span>${q.soon?'Still being<br>built':`Win ${prev}<br>first`}</span></div>`}</div></div>`);
 // enemies stand in the picture, big ones look over its edge
 const wf=$(c,'.map_wf'),W=CARD-30,big=q.enemies.filter(e=>BIG.test(e)),small=q.enemies.filter(e=>!big.includes(e));let x=big.length?W-(big[0]==='merrigo'?130:big[0]==='winch_king'?150:(BW[big[0]]||[80])[0]):W/2+(small.length-1)*44;
 const put=(e,X,Y,o)=>{const f=Fig(e,o);if(!f)return;f.card=1;f.put(X,Y);const sh=P.mk('i','map_sh',wf);sh.style.cssText=`left:${X-Math.min(f.w,150)*.38}px;top:${Y-6}px;width:${Math.min(f.w,150)*.76}px`;wf.appendChild(f.el);st.figs.push(f);f.tick(0)};
 const dk=q.open?null:'rgba(22,16,48,.78)';if(big.length){const y=118-fly(big[0]);put(big[0],x,y,{dark:dk,eyes:1,s:(BW[big[0]]||[])[2]||1});x-=big[0]==='merrigo'?170:big[0]==='winch_king'?160:(BW[big[0]]||[0,110])[1]}small.slice(0,3).forEach((e,i,l)=>put(e,Math.max(44+i*70,x-(l.length-1-i)*88),(e==='hookgull'?104:112)-fly(e)+i%2*6,{dark:dk,seed:i}));
 st.card=c;el.classList.add('map_open');void c.offsetWidth;c.classList.add('in');go(STOP[n]-(P.UW-CARD-P.safe.r)/2,460);P.snd('rope_creak');
 const b=$(c,'.map_sail');if(b)P.tap(b,()=>{came=s.id;P.open('party',{stage:s.id})},{sound:'button'});c.addEventListener('click',e=>e.stopPropagation())}

/* ---------- all isles and all chapters */
async function isles(n){const list=maps();cancelAnimationFrame(st.raf);const me=st;await P.load(['map_isles.webp']);if(st!==me)return;const nowCh=newest(list),came0=me.c||me.from||nowCh;st={mode:'isles',figs:[],sel:n||nowCh,from:came0};
 const isleBuilt=i=>i===0||list.slice(i*5,i*5+5).some(built),w=P.UW,h=P.UH,k=Math.max(w/1366,h/768)*1.02,iw=1366*k,ih=768*k,ix=(w-iw)/2,iy=(h-ih)*.32;
 el.classList.remove('map_open');el.innerHTML=`<div class="map_isle"><img class="map_paint" src="${P.url('map_isles.webp')}" style="left:${ix}px;top:${iy}px;width:${iw}px;height:${ih}px" alt=""><i class="map_mist" style="left:${ix}px;top:${iy}px;width:${iw}px;height:${ih}px"></i>
  <div class="map_cloud far" style="background-image:url(${P.url('map_cloud.webp')})"></div><div class="map_shade"></div>
  ${WORLD.map((t,i)=>`<button class="map_ws sign${isleBuilt(i)?'':' shut'}" data-w="${i}" style="left:${clamp(ix+iw*WPOS[i][0],118+P.safe.l,w-118-P.safe.r)}px;top:${Math.min(iy+ih*WPOS[i][1],h-196)}px"><b>${isleBuilt(i)?'':LOCK(20)}${t}</b></button>`).join('')}
  <div class="map_say"></div><div class="map_low5"><div class="rope map_r5"></div><div class="map_chs"></div><button class="btn go map_go"><b>Sail</b><span>Chapter ${nowCh}</span></button></div></div>`;
 P.head(el,{title:'The Isles',money:['coins']});const world=()=>Math.ceil(st.sel/5);
 const paint=()=>{const wd=world();$$(el,'.map_ws').forEach(b=>b.classList.toggle('on',+b.dataset.w===wd-1));const box=$(el,'.map_chs');box.innerHTML=list.slice((wd-1)*5,wd*5).map(c=>{const soon=!built(c),shut=!reach(c);return `<button class="sign map_c5${shut?' shut':''}${c.number===st.sel?' on':''}" data-c="${c.number}"><span>${c.number}</span><b>${P.esc(c.name)}</b>${shut?`<i class="map_lk">${LOCK(20)}</i>`:`<em>${P.ic('star',17)} ${c.stars}/${c.stages.length*3}</em>`}</button>`}).join('');
  $$(box,'.map_c5').forEach(b=>P.tap(b,()=>{const c=+b.dataset.c;if(reach(list[c-1]))return sail(c);st.sel=c;paint()}));
  const c=list[st.sel-1],say=$(el,'.map_say'),soon=!built(c),shut=!reach(c);say.className='map_say'+(shut?' in':'');say.innerHTML=soon?`<b class="gold">${P.esc(c.name)}</b> is not built yet. The story goes on there later.`:shut?`<b class="gold">${P.esc(c.name)}</b> waits. Win ${before(c)} first.`:'';
 };
 $$(el,'.map_ws').forEach(b=>P.tap(b,()=>{const i=+b.dataset.w;st.sel=Math.ceil(nowCh/5)===i+1?nowCh:i*5+1;paint()},{sound:'page'}));P.tap($(el,'.map_go'),()=>sail(nowCh),{sound:'button'});paint()}

P.screen('map',{
 need:a=>{const L=maps(),c=+a.chapter||(a.stage?+String(a.stage).split('-')[0]:0)||newest(L),q=L[c-1];return pics(reach(q)?c:newest(L)).concat((P.S&&P.S.party||[]).filter(Boolean).map(i=>'a_'+i+'.webp')).concat(reach(q)?[]:['map_isles.webp'])},
 open(e,a){const L=maps(),ret=e.classList.contains('from');el=e;let c=+a.chapter||(a.stage?+String(a.stage).split('-')[0]:0)||newest(L);if(ret&&lastC)c=lastC;const back=ret&&came;came=null;if(back)a=Object.assign({},a,{stage:back});const ok=reach(L[c-1]);voyage(ok?c:newest(L));if(!ok)isles(c);else if(a.stage&&+a.stage.split('-')[0]===c){const n=+a.stage.split('-')[1];if(n)setTimeout(()=>st&&st.mode==='way'&&st.c===c&&card(n),350)}this.off=P.onSize(()=>{if(!st)return;if(st.mode==='isles')isles(st.sel);else{const k=st.card;st.x=clamp(st.x,0,Math.max(0,lim()))}})},
 update(){P.purse(el)},
 back(){if(!st)return false;if(st.mode==='isles'){sail(st.from);return true}if(st.card){shut();return true}return false},
 close(){if(st)cancelAnimationFrame(st.raf);if(this.off)this.off();st=null}
});
})();
