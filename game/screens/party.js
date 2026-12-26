// Choose the team: four places on the deck, a rope lies round them like the edge of a ship. The bow looks to the right, where the enemies are
(function(){
'use strict';
const P=HZP,I=HZIC,$=(e,s)=>e.querySelector(s),$$=(e,s)=>[...e.querySelectorAll(s)],clamp=(v,a,b)=>v<a?a:v>b?b:v;
// small figures from the atlases (the same helper is in map.js)
const Fig=window.HZFIG||(window.HZFIG=function(id,o){o=o||{};const K={rivet_crab:'crab',hookgull:'gull',winch_king:'king',eleven_hats:'hats'},k=K[id]||id,A=((window.HZ_ART||{}).atlas||{})[k];if(!A)return null;const mv=A.moves[o.move||'idle']||A.moves.idle,fr=mv.slice(4),s=o.s||1;let l=0,t=0,r=0,b=0;for(const f of fr){l=Math.min(l,f[4]);t=Math.min(t,f[5]);r=Math.max(r,f[4]+f[2]);b=Math.max(b,f[5]+f[3])}
 const c=document.createElement('canvas'),w=r-l,h=b-t;c.width=w;c.height=h;c.className='hzfig px';c.style.cssText=`position:absolute;width:${w*s}px;height:${h*s}px;pointer-events:none`;const x=c.getContext('2d'),pic='a_'+k+'.webp';let last=-1;const off=(id.length*37+(o.seed||0)*53)%400;
 const F={el:c,id:k,w:w*s,h:h*s,x:0,y:0,put(X,Y){F.x=X;F.y=Y;c.style.left=X+l*s+'px';c.style.top=Y+t*s+'px';return F},tick(ms){const im=P.img[pic];if(!im)return;const i=Math.floor((ms+off)/1000*(mv[0]||8)*(o.slow||1))%fr.length;if(i===last)return;last=i;const f=fr[i];x.clearRect(0,0,w,h);x.drawImage(im,f[0],f[1],f[2],f[3],f[4]-l,f[5]-t,f[2],f[3])}};P.load([pic]);return F});
// place 0 bow, 1 port, 2 star, 3 stern: where it lies on the deck (part of the width, feet)
const PL=[{n:'Bow',w:'takes the hits',x:.87,y:318,like:['Guard']},{n:'Port',w:'hits hard',x:.385,y:300,like:['Striker','Binder']},{n:'Star',w:'hits or helps',x:.625,y:344,like:['Striker','Binder','Shooter','Caller','Healer']},{n:'Stern',w:'stands safe',x:.125,y:328,like:['Healer','Shooter','Caller']}];
const PSK={sail:['o_sail','Eight seconds of fast feet and fast hits.'],bell:['o_bell','Health for all. The fallen stand up.'],knot:['o_knot','A shield for each hero.'],course:['o_wheel','Five skill points at once.']};
const SORT=[['Power',(a,b)=>b.power-a.power],['Tier',(a,b)=>T(b)-T(a)||b.power-a.power],['Force',(a,b)=>a.force.localeCompare(b.force)||b.power-a.power],['Role',(a,b)=>a.role.localeCompare(b.role)||b.power-a.power]],T=h=>({S:1,SR:2,SSR:3}[h.tier]||0);
const RNK={guard:0,striker:1,shooter:2,binder:3,healer:4,caller:5},first=n=>String(n||'').split(' ')[0],num=n=>P.fmt(n);
const LOCK=s=>`<svg class="ico" width="${s}" height="${s}" viewBox="0 0 48 48"><path d="M14 23v-7a10 10 0 0 1 20 0v7" fill="none" stroke="#17132e" stroke-width="10"/><path d="M14 23v-7a10 10 0 0 1 20 0v7" fill="none" stroke="#d9cfee" stroke-width="5"/><path d="M9 21h30v21H9z" fill="#ffc93c" stroke="#17132e" stroke-width="3" stroke-linejoin="round"/><path d="M10.500 34h27v6.500h-27z" fill="#d98a1c"/><path d="M24 27v8" stroke="#17132e" stroke-width="5" stroke-linecap="round"/></svg>`;
let el,st,sortBy=0;
const KN={snagling:'snagling',rivet_crab:'crab',hookgull:'gull',winchhand:'winchhand',winch_king:'king',eleven_hats:'hats',merrigo:'merrigo'};

/* everything that this visit is about: a stage, a material stage or only the team */
function about(a){const C=P.C,S=P.S;if(a.stage){const q=C.stageInfo(S,a.stage);if(q.ok===false)return {none:1};const only=q.first&&C.START&&C.START.only&&C.START.only[a.stage];return {stage:a.stage,top:({normal:'Stage',mini:'Mini-boss',boss:'Boss'}[q.kind]||'Stage')+' '+a.stage,name:q.name,level:q.level,enemies:q.enemies||[],only:!!only,play:{stage:a.stage}}}
 if(a.farm){const f=C.farmList(S).find(x=>x.id===a.farm),n=+a.step||1,s=f&&f.steps.find(x=>x.n===n);if(!s)return {none:1};let en=[];try{const g=C.farmSetup(S,a.farm,n).options.stage,l=new Set();(g.groups||[]).forEach(q=>[].concat(q.list||[],q.second||[]).forEach(m=>l.add(m[0])));en=[...l]}catch(e){}return {farm:a.farm,top:'Material stage'+(f.steps.length>1?', step '+n:''),name:f.name,level:s.level,enemies:en.filter(e=>KN[e]),text:f.rule&&f.rule.text,play:{farm:a.farm,step:n}}}
 return {none:1}}
function check(){const C=P.C,S=P.S,A=st.A;let r=A.stage?C.partyCheck(S,A.stage):null;if(!r||!r.ok){const ids=S.party.filter(Boolean),L=C.heroList(S).filter(h=>h.own),of=i=>L.find(h=>h.id===i)||{lv:1,power:0},lv=ids.length?Math.round(ids.reduce((q,i)=>q+of(i).lv,0)/ids.length):0,why=r&&!r.ok?r.why:'';r={ok:!why,why,party:S.party.slice(),story:false,level:A.level||0,partyLevel:lv,low:A.level?lv<A.level-1:false,power:ids.reduce((q,i)=>q+of(i).power,0),noGuard:ids.length>2&&!ids.some(i=>of(i).role==='Guard')}}
 r.fixed=!!(A.only||r.story);return r}

function build(){const w=P.UW-P.safe.l-P.safe.r,A=st.A,CW=276;st.aw=w-CW-(w<1080?52:34);
 el.innerHTML=`<div class="party_bg" style="background-image:url(${P.url('map_deck.webp')})"></div><div class="party_glow"></div><div class="party_sh"></div>
 <div class="mid540"><div class="party_deck"><svg class="party_hull" width="${st.aw+30}" height="190"></svg><i class="party_lp a"></i><i class="party_lp b"></i><div class="party_rings"></div><div class="party_figs"></div><div class="party_act"></div></div>
 <div class="party_right"><div class="frame party_info"></div><div class="party_low"></div></div>
 <div class="party_row"><button class="sign party_sort">${P.ic('sort',26)}<span></span></button><div class="party_list"></div></div><div class="party_fix"></div>
 <button class="btn go party_go"></button></div>`;
 P.head(el,{title:'The team',money:[],more:''});
 // the rope on the deck: a ship seen from the side and above
 const W=st.aw,x0=4,x1=W-4,cy=106,d=`M${x0+30} ${cy-40}C${W*.35} ${cy-66} ${W*.76} ${cy-60} ${x1} ${cy+22}C${W*.90} ${cy+100} ${W*.34} ${cy+110} ${x0+30} ${cy+70}C${x0-12} ${cy+36} ${x0-12} ${cy-22} ${x0+30} ${cy-40}Z`;
 $(el,'.party_hull').innerHTML=`<path d="${d}" fill="rgba(255,206,120,.13)" stroke="#17132e" stroke-width="10"/><path d="${d}" fill="none" stroke="#c99a5e" stroke-width="6.500"/><path d="${d}" fill="none" stroke="#fbe6b6" stroke-width="6.500" stroke-dasharray="5 4.500"/><path d="${d}" fill="none" stroke="#6b4420" stroke-width="6.500" stroke-dasharray="1.300 8.200" stroke-dashoffset="-6.500"/>`;
 P.tap($(el,'.party_go'),start,{sound:'button'});P.tap($(el,'.party_sort'),()=>{sortBy=(sortBy+1)%SORT.length;list();side()});
 const dk=$(el,'.party_deck');dk.addEventListener('pointerdown',down);
 paint();loop()}

function start(){const c=check();if(st.A.none)return P.back();if(!c.ok&&c.why)return P.no(c);if(!c.party.filter(Boolean).length)return P.toast('Somebody has to go. Tap a hero.');P.play(st.A.play)}
const hero=id=>st.H[id]||{id,name:id,lv:1,power:0,force:'Iron',role:'Guard',tier:'S'};
function paint(pop){const S=P.S;st.H={};for(const h of P.C.heroList(S))if(h.own)st.H[h.id]=h;st.c=check();st.W=st.c.stand||null;st.out=st.c.out||[];st.must=st.c.must||[];st.party=st.c.fixed||st.out.length||st.must.length?st.c.party.slice():S.party.slice();
 if(st.sel!=null&&(st.c.fixed||!st.party[st.sel]&&!st.pick))st.sel=null;deck(pop);side();list();acts()}
/* figures and their signs */
function deck(pop){const S=P.S,rings=$(el,'.party_rings'),box=$(el,'.party_figs');rings.innerHTML='';box.innerHTML='';st.figs=[];st.node=[];
 const lead=st.party.includes(S.lead)?S.lead:st.out.length&&st.party.includes('brisa')?'brisa':st.party.find(Boolean);
 [1,3,0,2].forEach(i=>{const p=PL[i],x=st.aw*p.x,y=p.y,id=st.party[i],r=P.mk('button','party_ring'+(id?' on':'')+(st.sel===i?' sel':'')+(st.pick?' wants':''),rings,`<i class="party_rg" style="background-image:url(${P.url('k_ring_rope.webp')})"></i>${id||st.c.fixed?'':'<b>+</b>'}`);r.style.cssText=`left:${x-70}px;top:${y-26}px`;r.dataset.p=i;P.tap(r,()=>place(i));
  const g=P.mk('div','party_one',box);g.dataset.p=i;g.style.zIndex=y;st.node[i]=g;
  if(id){const h=hero(id),isL=id===lead;if(isL)g.insertAdjacentHTML('beforeend',`<img class="px party_flag" src="${P.url('map_flag.webp')}" style="left:${x-84}px;top:${y-196}px" alt="">`);
   const f=Fig(id,{s:2,seed:i});if(f){f.put(x,y);const sh=P.mk('i','party_sd',g);sh.style.cssText=`left:${x-58}px;top:${y-11}px`;g.appendChild(f.el);st.figs.push(f);f.tick(performance.now());if(pop===i||pop==='all')f.el.classList.add('party_pop')}
   else if(P.full(id))g.insertAdjacentHTML('beforeend',`<img src="${P.full(id)}" style="position:absolute;left:${x-70}px;top:${y-206}px;height:210px" alt="">`);
   const pl=P.mk('div','sign party_plate'+(isL?' lead':''),g,`${I.force(h.force,30)}<span><b>${P.esc(first(h.name))}</b><em>Level ${h.lv}</em></span>${I.role(h.role,26)}`);pl.style.cssText=`left:${x-74}px;top:${y+12}px`}
  const l=P.mk('div','party_lab o'+(id?'':' free'),g,`<b>${p.n}:</b> ${st.W&&st.W.place===i?'walks for '+P.esc(first(hero(st.W.away).name)):id||!st.c.fixed?p.w:'free'}`);l.style.cssText=`left:${x-80}px;top:${y+(id?58:20)}px`});
}
/* board on the right */
function side(){const A=st.A,c=st.c,C=P.C,S=P.S,b=$(el,'.party_info'),n=c.party.filter(Boolean).length;
 const tip=st.pick?[`Where does ${P.esc(first(hero(st.pick).name))} stand? Tap a place on the deck.`,'gold']:c.why==='locked'?['This stage is not open yet.','bad']:c.why==='soon'?['This stage is not built yet.','bad']:st.W?[`${P.esc(first(hero(st.W.away).name))} holds the chain with both hands. <b>Who walks for ${P.esc(first(hero(st.W.away).name))}?</b> Tap a hero below.`,'gold']:c.low?[`The team is ${c.level-c.partyLevel} levels below this stage. A material stage first is no shame.`,'bad']:c.noGuard?['No Guard in the team. Somebody soft must stand at the bow.','bad']:!c.fixed&&n<4&&Object.keys(st.H).length>n&&!(A.play&&A.play.farm&&A.text)?[(n===3?'One place is free.':4-n+' places are free.')+' Tap a hero below.','gold']:!A.none&&A.text?[A.text,'']:!c.fixed&&st.party[0]&&hero(st.party[0]).role!=='Guard'&&st.party.some(i=>i&&hero(i).role==='Guard')?['Your Guard does not stand at the bow. The bow stops the hits.','gold']:A.none?['Drag a hero to another place to swap.','dim']:['The rope holds. Off you go.','up'];
 const d=A.none?0:clamp((c.partyLevel-c.level)/6,-1,1),pos=50+d*38;
 b.innerHTML=A.none?`<span class="party_t1">Power of the team</span><div class="party_big">${num(c.power)}</div><div class="party_two"><span>Heroes <b>${n}/4</b></span><span>Level <b>${c.partyLevel}</b></span></div><p class="party_tip ${tip[1]}">${tip[0]}</p>`
 :`<span class="party_t1">${P.esc(A.top)}</span><h2>${P.esc(A.name)}</h2><div class="party_en">${A.enemies.slice(0,4).map(e=>`<canvas class="px" data-e="${KN[e]||e}" width="46" height="46"></canvas>`).join('')}</div>
  <div class="party_tug"><i class="l"></i><i class="r"></i><u style="left:${pos}%" class="${c.low?'bad':''}"></u></div><div class="party_two t3"><span>Team<b>Level ${c.partyLevel}</b></span><span class="party_pw">Power<b>${num(c.power)}</b></span><span class="party_foe">Stage<b>Level ${A.level}</b></span></div><p class="party_tip ${tip[1]}">${tip[0]}</p>`;
 $$(b,'canvas').forEach(k=>face(k));
 const open=C.isOpen(S,'partySkill'),ps=C.partySkills(S).find(q=>q.on),best=!c.fixed&&!st.W&&Object.keys(st.H).length>1?C.bestParty(S,A.stage):null,low=$(el,'.party_low');
 low.innerHTML=`<button class="sign party_ps${open?'':' shut'}">${open&&ps?`<span class="party_pi"><i style="background-image:url(${P.url('ic_'+PSK[ps.id][0]+'.webp')})"></i><img src="${P.url('k_ring_skill.webp')}" alt=""></span><span><em>Party skill</em><b>${P.esc(ps.name)}</b></span>`:`${LOCK(26)}<span><em>Party skill</em><b>after ${C.START&&C.START.opens?C.START.opens.partySkill:'1-5'}</b></span>`}</button>`+(best?`<button class="sign party_best${best.same?' same':''}">${P.ic('party',28)}<span>${best.same?'This is the<br>best team':'Best team'}</span></button>`:'');
 P.tap($(low,'.party_ps'),()=>open?skills():(P.snd('skill_no'),P.toast('The team learns its first party skill in 1-5.')),{sound:open?'tap':null});
 const bb=$(low,'.party_best');if(bb)P.tap(bb,()=>{if(best.same)return P.toast('Nothing better to find. This is it.');C.setParty(S,best.party,best.lead);P.save();st.sel=null;st.pick=null;P.snd('level_up');paint('all')},{sound:null});
 $(el,'.party_sort span').textContent=SORT[sortBy][0];
 const g=$(el,'.party_go');g.innerHTML=A.none?'<b>Done</b>':'<b>Start</b>';g.classList.toggle('off',!c.ok);el.classList.toggle('party_isfix',c.fixed);
 $(el,'.party_fix').innerHTML=c.fixed?`<b class="gold">The story chooses.</b> ${c.party.filter(Boolean).map(i=>P.esc(first(hero(i).name))).join(', ').replace(/, ([^,]*)$/,' and $1')} ${n>1?'walk':'walks'} into this one. After the first win you may take anybody.`:''}
async function face(k){const id=k.dataset.e,A=((window.HZ_ART||{}).atlas||{})[id];if(!A)return k.remove();const n='a_'+id+'.webp';await P.load([n]);const f=A.moves.idle[4],im=P.img[n];if(!im)return;const z={hats:[.5,.42,70],king:[.46,.30,74],merrigo:[.40,.5,110],mother_updraft:[.19,.29,110],gull:[.5,.45,66],crab:[.5,.5,72],snagling:[.5,.42,62],winchhand:[.5,.5,72]}[id]||[.5,.4,64];const x=k.getContext('2d');x.imageSmoothingEnabled=z[2]>60;x.drawImage(im,f[0]+clamp(f[2]*z[0]-z[2]/2,-20,999),f[1]+clamp(f[3]*z[1]-z[2]/2,-20,999),z[2],z[2],0,0,46,46)}
/* heroes that you have */
function list(){const L=Object.values(st.H).filter(h=>h.own).sort(SORT[sortBy][1]).slice(0,60),b=$(el,'.party_list'),x=b.scrollLeft,S=P.S;
 b.innerHTML=L.map(h=>{const p=st.party.indexOf(h.id);const away=st.out.includes(h.id),stands=st.W&&st.W.who===h.id;return `<button class="party_h${p>=0?' in':''}${st.pick===h.id?' pick':''}${away?' away':''}" data-id="${h.id}">${P.portrait({id:h.id,tier:h.tier,lv:h.lv,role:h.role,size:70,isNew:h.isNew&&p<0,on:st.pick===h.id})}<i class="party_fm">${I.force(h.force,22)}</i>${away?`<u>${st.c.hour>1?st.c.hour+' min':'one minute'}</u>`:p>=0?`<u>${stands?'for '+P.esc(first(hero(st.W.away).name)):PL[p].n}</u>`:''}<b>${P.esc(first(h.name))}</b></button>`}).join('')+(L.length<2?`<div class="party_wait">More people come aboard soon. The story brings them, and later the Lantern.</div>`:'');
 b.scrollLeft=x;$$(b,'.party_h').forEach(q=>{P.tap(q,()=>choose(q.dataset.id),{sound:null});lift(q)})}

/* ---------- what a tap does */
function done(r,i,snd){if(!r||r.ok===false){if(r&&r.why==='empty')return P.snd('skill_no'),P.toast('One hero must stay on deck.');return P.no(r)}P.save();P.snd(snd||'step_wood');st.pick=null;paint(i)}
const inTeam=id=>st.party.indexOf(id);
/* a hero who has both hands full, a hero who has to be there, and the place of the one who walks for Teo */
const busy=id=>st.out.includes(id)?(P.snd('skill_no'),P.toast(`${first(hero(id).name)}: "Busy."`),1):0,needs=id=>st.must.includes(id)?(P.snd('skill_no'),P.toast(`${first(hero(id).name)} has to go. Nobody else can.`),1):0;
function stand(id){st.sel=null;st.pick=null;return done(P.C.setStand(P.S,id,st.A.stage),st.W.place)}
function put(k,id){const S=P.S,C=P.C,o=st.party[k];if(o&&id!==o&&needs(o)&&inTeam(id)<0)return;if(st.W&&st.W.place===k)return inTeam(id)<0?stand(id):P.toast('One hero cannot walk for two.');if(st.W&&id===st.W.who&&o){S.stand=o;S.party[k]=id;return done({ok:true},k)}return done(C.setPlace(S,k,id),k)}
function choose(id){if(st.c.fixed)return P.toast('The story chooses this time.');if(busy(id))return;const S=P.S,C=P.C,i=inTeam(id);if(i>=0){st.sel=null;if(needs(id))return;if(st.W&&st.W.who===id){st.sel=i;P.snd('tap');P.toast(`Who walks for ${first(hero(st.W.away).name)}? Tap another hero.`);return paint()}return done(C.setPlace(S,i,null),null,'tap')}
 if(st.sel!=null){const k=st.sel;st.sel=null;return put(k,id)}
 const free=[0,1,2,3].filter(k=>!st.party[k]);if(free.length){const h=hero(id),k=free.find(q=>PL[q].like.includes(h.role)&&PL[q].like.indexOf(h.role)<2)??free.find(q=>PL[q].like.includes(h.role))??free[free.length-1];return put(k,id)}
 st.pick=st.pick===id?null:id;P.snd('tap');paint()}
function place(i){if(st.c.fixed)return P.toast('The story chooses this time.');if(st.pick){const id=st.pick;return put(i,id)}
 if(!st.party[i])return P.toast(Object.keys(st.H).length>st.party.filter(Boolean).length?`${PL[i].n}: ${PL[i].w}. Tap a hero below.`:'Nobody is free yet.');st.sel=st.sel===i?null:i;paint()}
/* three small buttons over the chosen figure */
function acts(){const b=$(el,'.party_act');b.innerHTML='';const i=st.sel;if(i==null||!st.party[i])return;const id=st.party[i],p=PL[i],S=P.S,lead=S.lead===id,x=clamp(st.aw*p.x-98,4,st.aw-190);
 b.innerHTML=`<div class="party_ab" style="left:${x}px;top:${p.y-96}px"><button class="sign" data-a="lead">${P.ic('party',26)}<span>${lead?'Leads':'Lead'}</span></button><button class="sign" data-a="info">${P.ic('crew',26)}<span>About</span></button><button class="sign" data-a="out"><svg class="ico" width="26" height="26" viewBox="0 0 48 48"><path d="M12 12l24 24M36 12L12 36" stroke="#17132e" stroke-width="13" stroke-linecap="round"/><path d="M12 12l24 24M36 12L12 36" stroke="#ff8a7a" stroke-width="7" stroke-linecap="round"/></svg><span>Out</span></button></div>`;
 P.tap($(b,'[data-a=lead]'),()=>{if(lead)return P.toast(`${first(hero(id).name)} leads already.`);const r=P.C.setLead(S,id);st.sel=null;done(r,i,'page')},{sound:null});P.tap($(b,'[data-a=info]'),()=>P.open('heroes',{id}));P.tap($(b,'[data-a=out]'),()=>{st.sel=null;if(needs(id))return;if(st.W&&st.W.place===i)return P.toast(`Somebody has to walk for ${first(hero(st.W.away).name)}. Tap another hero.`);done(P.C.setPlace(S,i,null),null,'tap')},{sound:null})}
/* drag a figure to another place, or a portrait up to the deck */
const near=(x,y)=>{let k=-1,d=1e9;PL.forEach((p,i)=>{const q=Math.hypot(x-st.aw*p.x,(y-(p.y-60))*.8);if(q<d){d=q;k=i}});return d<130?k:-1};
const here=e=>{const q=P.local(e),r=P.box($(el,'.party_deck'));return {x:q.x-r.x,y:q.y-r.y}};
const hot=k=>$$(el,'.party_ring').forEach(r=>r.classList.toggle('hot',+r.dataset.p===k));
function down(e){if(e.target.closest('button.sign'))return;const a=here(e);let i=-1,d=1e9;PL.forEach((p,k)=>{if(!st.party[k])return;const dx=Math.abs(a.x-st.aw*p.x),in_=dx<72&&a.y>p.y-190&&a.y<p.y+58;if(in_&&dx-p.y*.1<d){d=dx-p.y*.1;i=k}});if(i<0){if(st.sel!=null&&!e.target.closest('.party_ring')){st.sel=null;paint()}return}
 if(st.c.fixed||st.pick)return e.target.closest('.party_ring')?0:tapOnly(e,i);const g=st.node[i],id=e.pointerId;let mv=0,to=-1;
 const m=q=>{if(q.pointerId!==id)return;const b=here(q),dx=b.x-a.x,dy=b.y-a.y;if(!mv&&Math.hypot(dx,dy)<10)return;if(!mv){mv=1;g.classList.add('drag');$(el,'.party_act').innerHTML='';P.snd('tap')}g.style.transform=`translate(${dx}px,${dy}px)`;to=near(b.x,b.y);if(to===i)to=-1;hot(to)};
 const u=q=>{if(q.pointerId!==id)return;end();if(!mv){if(q.type==='pointerup'&&!e.target.closest('.party_ring')){eat(350);place(i)}return}g.classList.remove('drag');hot(-1);eat(60);
  if(q.type==='pointerup'&&to>=0){st.sel=null;if(st.W&&(st.W.place===i||st.W.place===to)){const a=P.S.party,t=a[i];a[i]=a[to];a[to]=t;done({ok:true},to)}else done(P.C.setPlace(P.S,to,st.party[i]),to)}else{g.style.transition='transform .18s';g.style.transform='';setTimeout(()=>g.style.transition='',200)}};
 const end=()=>{window.removeEventListener('pointermove',m);window.removeEventListener('pointerup',u);window.removeEventListener('pointercancel',u)};window.addEventListener('pointermove',m);window.addEventListener('pointerup',u);window.addEventListener('pointercancel',u)}
function tapOnly(e,i){const id=e.pointerId,u=q=>{if(q.pointerId!==id)return;window.removeEventListener('pointerup',u);eat(350);place(i)};window.addEventListener('pointerup',u)}
function eat(ms){const f=c=>{c.stopPropagation();c.preventDefault()};window.addEventListener('click',f,{capture:true,once:true});setTimeout(()=>window.removeEventListener('click',f,true),ms)}
function lift(q){q.addEventListener('pointerdown',e=>{if(st.c.fixed||st.out.includes(q.dataset.id))return;const a=P.local(e,{}),id=e.pointerId,hid=q.dataset.id;let g=null,to=-1;const m=v=>{if(v.pointerId!==id)return;const b=P.local(v,{}),dx=b.x-a.x,dy=b.y-a.y;if(!g){if(dy>-14||Math.abs(dx)>-dy*1.2)return;g=P.mk('div','party_ghost',el,P.portrait({id:hid,tier:hero(hid).tier,size:84}));P.snd('tap')}g.style.transform=`translate(${b.x-42}px,${b.y-60}px)`;const h=here(v);to=near(h.x,h.y+30);hot(to)};
 const u=v=>{if(v.pointerId!==id)return;window.removeEventListener('pointermove',m);window.removeEventListener('pointerup',u);window.removeEventListener('pointercancel',u);hot(-1);if(!g)return;g.remove();eat(60);if(v.type==='pointerup'&&to>=0){st.sel=null;put(to,hid)}};
 window.addEventListener('pointermove',m);window.addEventListener('pointerup',u);window.addEventListener('pointercancel',u)})}
/* the four party skills */
function skills(){const C=P.C,S=P.S,b=P.mk('div','party_skills',el,`<div class="frame party_sb"><h3>Party skill</h3><p class="dim">The whole team does it together, once the wheel is full.</p><div class="party_s4">${C.partySkills(S).map(q=>`<button class="party_s1${q.on?' on':''}${q.open?'':' shut'}" data-k="${q.id}"><span class="party_pi big"><i style="background-image:url(${P.url('ic_'+PSK[q.id][0]+'.webp')})"></i><img src="${P.url('k_ring_skill.webp')}" alt="">${q.open?'':`<s>${LOCK(30)}</s>`}</span><b>${P.esc(q.name)}</b><em>${q.open?PSK[q.id][1]:`After ${q.after}`}</em></button>`).join('')}</div></div>`);
 void b.offsetWidth;b.classList.add('in');st.pop=b;const end=()=>{st.pop=null;b.classList.remove('in');setTimeout(()=>b.remove(),180)};b.addEventListener('click',e=>{if(e.target===b)end()});st.endPop=end;
 $$(b,'.party_s1').forEach(q=>P.tap(q,()=>{const r=C.setPartySkill(S,q.dataset.k);if(r.ok===false)return P.snd('skill_no'),P.toast(`The team learns this in ${r.after}.`);P.save();P.snd('gear_up');end();paint()},{sound:null}))}
function loop(){const me=st;cancelAnimationFrame(st.raf);const f=t=>{if(st!==me)return;me.raf=requestAnimationFrame(f);if(!document.hidden)for(const q of me.figs)q.tick(t)};st.raf=requestAnimationFrame(f)}

P.screen('party',{
 need:a=>['map_deck.webp','map_flag.webp','k_ring_rope.webp','k_ring_skill.webp'].concat((P.S&&P.S.party||[]).filter(Boolean).map(i=>'a_'+i+'.webp')),
 open(e,a){el=e;st={A:about(a||{}),figs:[],node:[],sel:null,pick:null,raf:0};build();let wh=P.UW+'x'+P.UH;this.off=P.onSize(()=>{const n=P.UW+'x'+P.UH;if(st&&n!==wh){wh=n;st.sel=null;build()}})},
 update(){if(st){paint();P.purse(el)}},
 back(){if(st&&st.pop){st.endPop();return true}if(st&&(st.pick||st.sel!=null)){st.pick=null;st.sel=null;paint();return true}return false},
 close(){if(st)cancelAnimationFrame(st.raf);if(this.off)this.off();st=null}
});
})();
