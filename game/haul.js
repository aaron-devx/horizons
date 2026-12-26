// Horizons: the pull of the net, the summon pictures for gear. window.HZHaul
//   HZHaul.play(list, {el, onEnd(answer), fast, again:{n,have}})  list = what C.pullNet gave. Gives a Promise {again:true|false}. Save BEFORE you call it
//   HZHaul.pending()   null when nothing waits, else it shows the last result and gives a Promise (after a restart)
//   HZHaul.pic(id)     picture address of an item, painted or drawn    HZHaul.need(ids) names of pictures for P.load
//   HZHaul.bag(canvas,{w,h,items,main})  the full net as a still picture (screen net)
//   The whole film is a function of its clock: HZHaul.film.at(seconds) draws one moment (used by tests)
(function(){
'use strict';
const P=window.HZP,TAU=Math.PI*2,O='#17122b',ST='s,sr,ssr'.split(',');
const cl=(v,a,b)=>v<a?a:v>b?b:v,seg=(t,a,b)=>cl((t-a)/(b-a),0,1),mix=(a,b,k)=>a+(b-a)*k,sm=k=>k*k*(3-2*k),out=k=>1-(1-k)*(1-k)*(1-k),inn=k=>k*k*k,
 back=k=>{const c=1.7,q=k-1;return 1+(c+1)*q*q*q+c*q*q},rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c};
const def=id=>def.m[id]||{};def.m={};for(const d of(window.HZDATA&&HZDATA.gear)||[])def.m[d.id]=d;
const TC={s:['214,244,255','150,214,226','#dff7f2','#8fcabb','#3f8375'],sr:['232,208,255','168,104,255','#f0e0ff','#a26bf2','#5a2bb5'],ssr:['255,246,206','255,186,64','#fffbe3','#ffc93c','#d9761c']};
const low=t=>String(t||'s').toLowerCase();

// ---------- drawn items, 320 x 320, for items without a painted picture. Light comes from the upper right
const M={brass:['#fff3bd','#e2ab49','#8f5d22','#5c3714'],iron:['#eef3fb','#9ba6ba','#525a75','#2c3049'],dark:['#a9b1c8','#5b637c','#33384f','#1f2236'],wood:['#e0a868','#a4683a','#5f3720','#3b2015'],leather:['#c08455','#85502f','#4d2a1c','#2f1812'],navy:['#7f95dc','#3f5094','#232c5e','#151a3c'],rope:['#f8e3b4','#cfa769','#8a6438','#5b3c20'],red:['#ff9a86','#dd4a3e','#8f2430','#5c1524'],copper:['#ffd0a6','#cd7746','#7a3a26','#4d2018'],blue:['#a6d3ff','#4f86d8','#28478f','#182a5c'],white:['#ffffff','#e6e4ee','#a3a2bd','#6b6a8c'],hot:['#fff6c0','#ff9a3a','#d9412a','#7a1f1c']};
const pth=(c,d)=>typeof d==='string'?new Path2D(d):d;
const fl=(c,d,m,o)=>{o=o||{};const p=pth(c,d),b=o.b||[60,60,260,260],g=c.createLinearGradient(b[2],b[1],b[0],b[3]);const q=M[m];g.addColorStop(0,q[0]);g.addColorStop(.34,q[1]);g.addColorStop(.78,q[2]);g.addColorStop(1,q[3]);c.lineJoin='round';c.strokeStyle=O;c.lineWidth=o.w||11;c.stroke(p);c.fillStyle=g;c.fill(p);c.save();c.clip(p);c.translate(-3,4);c.strokeStyle=q[0];c.globalAlpha=.6;c.lineWidth=5;c.stroke(p);c.restore();c.save();c.clip(p);c.translate(4,-5);c.strokeStyle=q[3];c.globalAlpha=.45;c.lineWidth=6;c.stroke(p);c.restore()};
const ln=(c,d,m,w,o)=>{const p=pth(c,d),q=M[m];c.lineCap=o||'round';c.lineJoin='round';for(const[k,s,x]of[[w+10,O,0],[w,q[2],0],[w*.72,q[1],w*.08],[w*.24,q[0],w*.24]]){c.save();c.translate(x,-x);c.lineWidth=k;c.strokeStyle=s;c.stroke(p);c.restore()}};
const rp=(c,d,w)=>{ln(c,d,'rope',w);c.save();c.lineCap='butt';c.strokeStyle='rgba(84,50,28,.75)';c.lineWidth=w*.92;c.setLineDash([w*.2,w*.5]);c.stroke(pth(c,d));c.restore()};
const dt=(c,x,y,r,m)=>{const q=M[m||'brass'];c.fillStyle=O;c.beginPath();c.arc(x,y,r+3.5,0,TAU);c.fill();const g=c.createRadialGradient(x+r*.35,y-r*.4,0,x,y,r*1.1);g.addColorStop(0,q[0]);g.addColorStop(.5,q[1]);g.addColorStop(1,q[2]);c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
const mk=(c,d,s,w)=>{c.strokeStyle=s;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(pth(c,d))};
const DR={
 ninth_hand_sabre(c){fl(c,'M104 196Q196 150 236 34Q258 120 206 184Q170 226 122 224Z','iron',{b:[110,40,240,220]});mk(c,'M126 206Q196 170 232 78','rgba(40,46,78,.5)',5);mk(c,'M130 212Q205 176 236 84','rgba(255,255,255,.65)',3);ln(c,'M112 208L62 262','leather',24);for(let i=0;i<8;i++)mk(c,`M${100-i*5.6} ${208+i*6.2}l11 11`,'rgba(28,12,10,.8)',2.6);ln(c,'M88 176Q124 204 140 244','brass',15);ln(c,'M136 240Q118 292 62 280','brass',10);dt(c,54,272,13)},
 cellar_mallet(c){ln(c,'M56 268L176 148','wood',24);c.save();c.translate(196,122);c.rotate(-Math.PI/4);c.scale(1,1);c.rotate(Math.PI/2);fl(c,'M-46 -76Q0 -96 46 -76L46 76Q0 94 -46 76Z','wood',{b:[-46,-80,46,80]});for(const x of[-28,-8,14,32])mk(c,`M${x} -74Q${x+3} 0 ${x} 74`,'rgba(58,28,16,.45)',3);fl(c,'M-49 -62Q0 -80 49 -62L49 -42Q0 -58 -49 -42Z','iron',{w:7,b:[-46,-70,46,-40]});fl(c,'M-49 44Q0 62 49 44L49 64Q0 82 -49 64Z','iron',{w:7,b:[-46,40,46,80]});c.fillStyle='rgba(120,16,44,.62)';c.beginPath();c.ellipse(10,14,24,17,.5,0,TAU);c.ellipse(-16,30,9,7,0,0,TAU);c.fill();c.restore()},
 gull_argument(c){ln(c,'M42 284L214 98','wood',15);ln(c,'M74 250L104 217','leather',21);fl(c,'M196 108Q150 96 118 126Q146 128 142 150Q170 134 186 158Q184 136 208 126Z','red',{b:[118,96,208,158]});for(const[x,y,a]of[[196,70,-.5],[250,120,.9],[232,66,.2]]){c.save();c.translate(x,y);c.rotate(a);c.fillStyle=O;c.beginPath();c.ellipse(0,0,45,32,0,0,TAU);c.fill();const g=c.createLinearGradient(30,-26,-30,26);g.addColorStop(0,'#f4f7ff');g.addColorStop(.5,'#9aa5ba');g.addColorStop(1,'#4c546e');c.fillStyle=g;c.beginPath();c.ellipse(0,0,40,27,0,0,TAU);c.fill();mk(c,'M-27 0a27 17 0 1 0 54 0a27 17 0 1 0 -54 0','rgba(44,50,76,.65)',3);c.restore();dt(c,x,y,7,'brass')}},
 mooring_bow(c){mk(c,'M94 44L262 238',O,9);mk(c,'M94 44L262 238','#f0dba8',4);ln(c,'M94 44Q56 120 108 190Q168 270 262 238','wood',25);ln(c,'M92 58Q84 78 82 98','brass',29,'butt');ln(c,'M246 241Q222 246 200 240','brass',29,'butt');c.save();c.translate(98,214);c.rotate(.76);fl(c,'M-44 -30h88v60h-88Z','rope',{b:[-44,-30,44,30]});for(let i=-34;i<44;i+=12)mk(c,`M${i} -28Q${i+5} 0 ${i} 28`,'rgba(86,52,28,.8)',4);fl(c,'M-56 -38h14v76h-14Z','wood',{w:8,b:[-56,-38,-42,38]});fl(c,'M42 -38h14v76h-14Z','wood',{w:8,b:[42,-38,56,38]});c.restore();rp(c,'M70 246Q50 268 66 290',9)},
 bucket_of_bolts(c){const bolt=(x,y,a,s)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);fl(c,'M-9 0h18v60h-18Z','iron',{w:8,b:[-9,0,9,60]});for(let i=12;i<56;i+=9)mk(c,`M-8 ${i}l16 5`,'rgba(30,34,56,.7)',3);fl(c,'M-20 -16L-11 -26H11L20 -16V2H-20Z','iron',{w:8,b:[-20,-26,20,2]});c.restore()};bolt(112,92,-.5,.9);bolt(206,96,.55,.9);bolt(140,88,.2,.8);bolt(172,56,.12,1.45);ln(c,'M72 128Q34 214 92 246','iron',7);fl(c,'M66 118H254L228 278Q160 296 92 278Z','dark',{b:[70,118,250,290]});fl(c,'M58 108Q160 90 262 108L258 134Q160 116 62 134Z','iron',{w:9,b:[58,96,262,134]});mk(c,'M78 176Q160 192 242 176M88 250Q160 266 232 250','rgba(18,20,38,.6)',5);mk(c,'M196 150q14 34 -4 62','rgba(230,238,255,.5)',6);mk(c,'M120 200q14 10 6 26','rgba(16,18,36,.55)',6)},
 bath_day(c){const D='M84 60Q150 24 226 54Q276 150 226 262Q150 296 84 258Q52 160 84 60Z';fl(c,D,'wood',{b:[70,40,250,280]});c.save();c.clip(new Path2D(D));for(let i=0;i<5;i++)mk(c,`M${104+i*30} 30Q${96+i*36} 160 ${104+i*30} 290`,'rgba(48,24,14,.6)',4);c.restore();fl(c,'M70 92Q156 62 246 90L251 116Q156 88 64 118Z','copper',{w:8,b:[64,70,250,118]});fl(c,'M65 200Q156 232 251 204L244 230Q156 258 72 228Z','copper',{w:8,b:[64,200,250,250]});dt(c,92,100,5,'brass');dt(c,228,100,5,'brass');dt(c,94,216,5,'brass');dt(c,226,220,5,'brass');rp(c,'M116 142Q160 192 206 142',15);for(const[x,y,r]of[[86,52,17],[112,38,22],[142,30,15],[64,72,12],[166,36,11]])dt(c,x,y,r,'white')},
 knot_picker(c){fl(c,'M126 176Q196 112 276 30Q218 144 156 206Z','iron',{b:[126,40,276,206]});mk(c,'M148 184Q212 122 262 54','rgba(255,255,255,.7)',4);ln(c,'M124 170L160 206','brass',14);fl(c,'M130 182Q158 204 134 240Q104 286 66 286Q36 282 38 250Q42 212 84 188Q108 168 130 182Z','wood',{b:[36,170,150,286]});mk(c,'M66 268Q56 236 98 210M88 272Q82 246 118 218','rgba(58,26,14,.45)',4);rp(c,'M60 272Q34 304 18 268',8)},
 shop_door_bell(c){fl(c,'M54 28H172L166 68H60Z','brass',{b:[54,28,172,68]});dt(c,80,48,7,'dark');dt(c,146,48,7,'dark');ln(c,'M112 70C150 84 92 104 118 118C160 134 96 150 138 160C176 170 172 146 184 160','iron',10);fl(c,'M182 158Q232 150 244 208Q248 244 276 262Q208 296 128 270Q152 250 152 214Q152 170 182 158Z','brass',{b:[130,156,270,290]});mk(c,'M176 184Q164 214 170 242','rgba(120,70,20,.4)',6);mk(c,'M222 182Q234 210 240 236','rgba(255,250,220,.75)',7);ln(c,'M132 268Q204 292 272 262','brass',9);dt(c,204,290,13,'brass')},
 night_watch_coat(c){fl(c,'M118 62L64 96Q38 150 40 214L78 222L92 160L84 288Q160 304 236 288L228 160L242 222L280 214Q282 150 256 96L202 62Z','navy',{b:[50,60,270,300]});fl(c,'M116 72Q112 38 128 26Q160 40 192 26Q208 38 204 72L160 112Z','navy',{w:9,b:[112,26,208,112]});mk(c,'M160 112V296','rgba(10,12,34,.8)',5);mk(c,'M92 160L98 128M228 160L222 128M110 296L116 210M210 296L204 210','rgba(10,12,34,.45)',5);for(let i=0;i<4;i++){dt(c,134,136+i*36,8,'brass');dt(c,188,136+i*36,8,'brass')}ln(c,'M42 204L76 212','brass',7,'butt');ln(c,'M278 204L244 212','brass',7,'butt')},
 five_minutes_early(c){ln(c,'M168 66Q196 10 250 34Q300 62 262 120Q250 140 276 168','blue',11);mk(c,'M168 66Q196 10 250 34Q300 62 262 120Q250 140 276 168','rgba(16,28,72,.6)',3);ln(c,'M168 84a16 16 0 1 0 -1 0','brass',8);fl(c,'M136 78h44v26h-44Z','brass',{w:9,b:[136,78,180,104]});dt(c,152,190,96,'brass');dt(c,152,190,78,'white');c.fillStyle='#fff6df';c.beginPath();c.arc(152,190,72,0,TAU);c.fill();c.fillStyle='rgba(120,84,40,.18)';c.beginPath();c.arc(146,196,70,.3,3.6);c.fill();for(let i=0;i<12;i++){const a=i*TAU/12;mk(c,`M${152+Math.sin(a)*(i%3?62:55)} ${190-Math.cos(a)*(i%3?62:55)}L${152+Math.sin(a)*68} ${190-Math.cos(a)*68}`,'#3a2742',i%3?4:7)}const A=a=>[152+Math.sin(a),190-Math.cos(a)];for(const[a,l,w]of[[-TAU*5/60,54,7],[-TAU*.42/60*1.0,36,10]])mk(c,`M152 190L${152+Math.sin(a)*l} ${190-Math.cos(a)*l}`,'#241636',w);dt(c,152,190,6,'brass');mk(c,'M104 150Q122 126 150 122','rgba(255,255,255,.85)',9);mk(c,'M214 250q10 -8 12 -20','rgba(90,50,16,.6)',6)},
 hold_on_to_your_hat(c){ln(c,'M236 84L44 286','brass',10);mk(c,'M58 270L42 288','#fff6d0',4);rp(c,'M214 108Q150 74 118 116Q98 160 146 176Q186 184 196 140',0.1);ln(c,'M214 108Q150 74 118 116Q98 160 146 176Q186 184 196 140','blue',10);ln(c,'M146 176Q150 214 126 236','blue',9);fl(c,'M208 46Q250 14 272 62Q280 88 300 92Q286 128 246 134Q224 150 190 146Q200 124 190 98Q186 66 208 46Z','brass',{b:[190,30,296,146]});ln(c,'M190 144Q250 140 298 94','brass',9);mk(c,'M252 48Q268 70 274 92','rgba(255,252,224,.8)',7);dt(c,254,132,11,'brass');dt(c,226,32,10,'brass')},
 fourth_whistle(c){ln(c,'M112 136Q30 100 58 48Q104 6 168 42Q214 66 180 112','blue',13);c.save();c.setLineDash([12,16]);c.lineCap='butt';c.lineWidth=11;c.strokeStyle='#f2f4ff';c.stroke(new Path2D('M112 136Q30 100 58 48Q104 6 168 42Q214 66 180 112'));c.restore();ln(c,'M104 150a18 18 0 1 0 -1 -1','iron',8);fl(c,'M120 142L272 118L280 164L206 180Q214 262 146 272Q74 268 74 204Q80 156 120 142Z','iron',{b:[74,120,280,272]});fl(c,'M176 134L210 129L204 156L180 160Z','dark',{w:6,b:[176,129,210,160]});dt(c,144,208,34,'dark');dt(c,150,214,15,'wood');mk(c,'M100 174Q90 200 98 226','rgba(255,255,255,.75)',8);mk(c,'M222 134L262 128','rgba(255,255,255,.9)',6)},
 rope_burn(c){rp(c,'M92 116Q48 200 116 250Q206 290 256 206Q276 130 214 90',30);rp(c,'M92 116Q130 58 206 82Q236 92 226 128',28);rp(c,'M208 88Q246 62 268 70',26);c.fillStyle='rgba(30,14,12,.8)';c.beginPath();c.ellipse(268,70,17,17,0,0,TAU);c.fill();dt(c,274,66,13,'hot');for(const[x,y,r]of[[288,40,5],[270,26,4],[298,60,3]]){c.fillStyle='#ffb34a';c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}},
 good_chin_strap(c){ln(c,'M58 78Q38 176 122 238Q206 284 258 196Q284 132 262 66','leather',34);c.save();c.setLineDash([9,9]);c.lineWidth=3;c.strokeStyle='#e8c592';c.stroke(new Path2D('M58 78Q38 176 122 238Q206 284 258 196Q284 132 262 66'));c.restore();c.save();c.translate(230,232);c.rotate(-.85);fl(c,'M-34 -30h68v60h-68ZM-18 -15v30h36v-30Z','brass',{w:8,b:[-34,-30,34,30]});mk(c,'M-22 0H26',O,11);mk(c,'M-22 0H26','#f3cd76',5);c.restore();for(const y of[[52,126],[62,154],[78,180]])dt(c,y[0],y[1],4,'dark');dt(c,58,78,9,'brass');dt(c,262,66,9,'brass')}};
const FAM={Blades:'ninth_hand_sabre',Hammers:'cellar_mallet',Poles:'gull_argument',Bows:'mooring_bow',Throwers:'bucket_of_bolts',Shields:'bath_day',Tools:'knot_picker',Bells:'shop_door_bell'};
const drawn=id=>{const d=def(id),f=DR[id]||DR[FAM[d.family]]||DR[d.slot==='armour'?'night_watch_coat':d.slot==='accessory'?'good_chin_strap':'knot_picker'],c=mkc(320,320),x=c.getContext('2d');x.save();x.translate(160,160);x.scale(.94,.94);x.translate(-160,-160);f(x);x.restore();
 // paint strokes, warm light above right, cool shade below left: so it stands beside the painted pictures
 x.globalCompositeOperation='source-atop';const R=rnd(id.length*97+11);for(let i=0;i<230;i++){const a=R()*320,b=R()*320,l=8+R()*26;x.strokeStyle=R()<.5?'rgba(255,240,210,.05)':'rgba(20,10,44,.075)';x.lineWidth=2+R()*6;x.beginPath();x.moveTo(a,b);x.lineTo(a+l,b-l*.7);x.stroke()}
 let g=x.createRadialGradient(236,70,10,236,70,230);g.addColorStop(0,'rgba(255,236,180,.30)');g.addColorStop(1,'rgba(255,220,150,0)');x.fillStyle=g;x.fillRect(0,0,320,320);g=x.createRadialGradient(60,290,10,60,290,190);g.addColorStop(0,'rgba(30,20,90,.42)');g.addColorStop(1,'rgba(30,20,90,0)');x.fillStyle=g;x.fillRect(0,0,320,320);return c};
const PIC={},URLS={},BAGGED={},BIG={last_rung:1,stay_put:1};
const painted=id=>!!(P.has&&P.has('gear',id));
const bmp=(id,big)=>{if(big&&BIG[id]&&P.img['hl_big_'+id+'.webp'])return P.img['hl_big_'+id+'.webp'];if(painted(id)&&P.img['gear_'+id+'.webp'])return P.img['gear_'+id+'.webp'];return PIC[id]||(PIC[id]=drawn(id))};
// the bag has an own drawing for each item: take it, so the thing that falls is the thing that lies in the bag
const fetchBag=ids=>{const B=window.HZBAG;if(!B||!B.svg||!B.ids)return Promise.resolve();return Promise.all([...new Set(ids)].filter(id=>!painted(id)&&!BAGGED[id]&&B.ids.includes(id)).map(id=>new Promise(res=>{try{const i=new Image(),u=URL.createObjectURL(new Blob([B.svg(id,320)],{type:'image/svg+xml'}));i.onload=()=>{const c=mkc(320,320),x=c.getContext('2d');x.drawImage(i,0,0,320,320);PIC[id]=c;BAGGED[id]=1;delete URLS[id];URL.revokeObjectURL(u);res()};i.onerror=()=>{URL.revokeObjectURL(u);res()};i.src=u}catch(e){res()}})))};
const pic=id=>{if(painted(id))return P.gear(id);if(!URLS[id]){const c=mkc(192,192),x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(PIC[id]||(PIC[id]=drawn(id)),0,0,192,192);try{URLS[id]=c.toDataURL('image/png')}catch(e){URLS[id]=''}}return URLS[id]};
// an item in its tier frame, with our drawing when no painted picture is there
const slot=o=>{const h=P.slot(o);return P.gear(o.id)?h:h.replace(/<span class="itg">[\s\S]*?<\/span>/,`<img class="itp" src="${pic(o.id)}" alt="">`)};

// ---------- lights and small sprites, painted once
const SP={};let ready=false;
const glow=(n,st)=>{const c=mkc(256,256),x=c.getContext('2d'),g=x.createRadialGradient(128,128,0,128,128,128);for(const q of st)g.addColorStop(q[0],q[1]);x.fillStyle=g;x.fillRect(0,0,256,256);SP[n]=c};
function sprites(){if(ready)return;ready=true;
 for(const t of ST){const[a,b]=TC[t];
  glow('g_'+t,[[0,`rgba(${a},1)`],[.18,`rgba(${a},.72)`],[.42,`rgba(${b},.36)`],[.72,`rgba(${b},.10)`],[1,`rgba(${b},0)`]]);
  glow('h_'+t,[[0,`rgba(${b},.62)`],[.4,`rgba(${b},.30)`],[.75,`rgba(${b},.07)`],[1,`rgba(${b},0)`]]);
  // rays that turn: thin and wide ones, soft edges by three widths
  const c=mkc(512,512),x=c.getContext('2d'),R=rnd(77);for(let i=0;i<26;i++){const q=i/26*TAU+(R()-.5)*.16,w=.02+R()*.06,l=(.55+R()*.45)*256,k=.10+R()*.16;for(const m of[1,.66,.34]){const g=x.createRadialGradient(256,256,8,256,256,l);g.addColorStop(0,`rgba(${a},${k})`);g.addColorStop(.5,`rgba(${b},${k*.55})`);g.addColorStop(1,`rgba(${b},0)`);x.fillStyle=g;x.beginPath();x.moveTo(256,256);x.lineTo(256+Math.cos(q-w*m)*l,256+Math.sin(q-w*m)*l);x.lineTo(256+Math.cos(q+w*m)*l,256+Math.sin(q+w*m)*l);x.fill()}}SP['r_'+t]=c;
  // light column: strong foot, soft sides
  const v=mkc(128,256),y=v.getContext('2d');let g=y.createLinearGradient(0,0,128,0);g.addColorStop(0,`rgba(${b},0)`);g.addColorStop(.3,`rgba(${b},.28)`);g.addColorStop(.5,`rgba(${a},.95)`);g.addColorStop(.7,`rgba(${b},.28)`);g.addColorStop(1,`rgba(${b},0)`);y.fillStyle=g;y.fillRect(0,0,128,256);y.globalCompositeOperation='destination-in';g=y.createLinearGradient(0,0,0,256);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.55,'rgba(0,0,0,.5)');g.addColorStop(.94,'#000');g.addColorStop(1,'rgba(0,0,0,.0)');y.fillStyle=g;y.fillRect(0,0,128,256);SP['c_'+t]=v;
  // spark with four points
  const s=mkc(48,48),z=s.getContext('2d');let q=z.createRadialGradient(24,24,0,24,24,20);q.addColorStop(0,`rgba(${a},.9)`);q.addColorStop(1,`rgba(${b},0)`);z.fillStyle=q;z.fillRect(0,0,48,48);z.fillStyle='#fff';z.beginPath();for(let k=0;k<8;k++){const e=k*Math.PI/4,r=k%2?2.6:23;z.lineTo(24+Math.cos(e)*r,24+Math.sin(e)*r)}z.fill();SP['k_'+t]=s}
 glow('foam',[[0,'rgba(236,244,255,.85)'],[.4,'rgba(200,220,255,.45)'],[1,'rgba(150,180,240,0)']]);glow('dark',[[0,'rgba(8,5,26,.72)'],[.6,'rgba(8,5,26,.4)'],[1,'rgba(8,5,26,0)']]);
 // a wave line of light on the water
 {const c=mkc(256,24),x=c.getContext('2d'),g=x.createRadialGradient(128,12,2,128,12,126);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.moveTo(2,12);x.quadraticCurveTo(128,0,254,12);x.quadraticCurveTo(128,9,2,12);x.fill();for(const t of ST){const d=mkc(256,24),y=d.getContext('2d');y.drawImage(c,0,0);y.globalCompositeOperation='source-in';y.fillStyle=`rgb(${TC[t][0]})`;y.fillRect(0,0,256,24);SP['w_'+t]=d}}
 // the wash over the picture at the cut
 for(const[t,a,b]of[['s','#cfe0fb','#5a74c4'],['sr','#e4d2ff','#7a4fd0'],['ssr','#fff3cc','#e79a3c']]){const c=mkc(4,128),x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,b);g.addColorStop(.62,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,4,128);SP['z_'+t]=c}
 // water that runs off the net: threads, soft at the sides
 {const c=mkc(256,192),x=c.getContext('2d'),R=rnd(9);for(let i=0;i<90;i++){const u=(R()+R()+R())/3,X=16+u*224,y=R()*40,l=70+R()*110,g=x.createLinearGradient(0,y,0,y+l);g.addColorStop(0,'rgba(226,238,255,0)');g.addColorStop(.3,`rgba(226,238,255,${.3+R()*.5})`);g.addColorStop(1,'rgba(190,212,255,0)');x.strokeStyle=g;x.lineWidth=.8+R()*3;x.beginPath();x.moveTo(X,y);x.lineTo(X+(u-.5)*8,y+l);x.stroke()}SP.run=c}
 // the crown of a splash: jets of water from one foot
 for(const[n,sd,wd]of[['crown',21,1],['crown2',33,.72]]){const c=mkc(640,320),x=c.getContext('2d'),R=rnd(sd);x.translate(320,314);for(let i=0;i<54;i++){const u=(R()+R()-1),an=u*1.05*wd,l=(120+R()*180)*(1-Math.abs(u)*.45),w=5+R()*15,x0=u*150*wd,tx=x0+Math.sin(an)*l,ty=-Math.cos(an)*l*.95,g=x.createLinearGradient(x0,0,tx,ty);g.addColorStop(0,'rgba(236,244,255,.75)');g.addColorStop(.55,'rgba(176,202,252,.45)');g.addColorStop(1,'rgba(226,238,255,.85)');x.fillStyle=g;x.beginPath();x.moveTo(x0-w,0);x.quadraticCurveTo(mix(x0,tx,.5)-w*.3+u*-22,ty*.5,tx,ty);x.quadraticCurveTo(mix(x0,tx,.5)+w*.4+u*-22,ty*.5,x0+w,0);x.fill();x.fillStyle='rgba(240,247,255,.9)';for(let k=0;k<4;k++){const e=1+R()*.12-k*.1;x.beginPath();x.arc(x0+(tx-x0)*e+(R()-.5)*14,ty*e+(R()-.5)*12,.8+R()*3.6,0,TAU);x.fill()}}x.globalCompositeOperation='destination-out';x.setTransform(1,0,0,1,0,0);const e=x.createLinearGradient(0,262,0,316);e.addColorStop(0,'rgba(0,0,0,0)');e.addColorStop(1,'#000');x.fillStyle=e;x.fillRect(0,262,640,58);SP[n]=c}
}
// ---------- the net: a turned surface with ropes that wind both ways. Q = shape (part of the height, radius as part of the width)
const FULL=[[0,.045],[.07,.075],[.17,.21],[.3,.37],[.46,.48],[.62,.5],[.77,.44],[.9,.27],[1,.05]],SLACK=[[0,.045],[.08,.07],[.2,.11],[.36,.17],[.54,.235],[.7,.26],[.85,.2],[1,.05]];
const rad=(Q,v)=>{for(let i=1;i<Q.length;i++)if(v<=Q[i][0]){const u=(v-Q[i-1][0])/(Q[i][0]-Q[i-1][0]),q=k=>Q[cl(k,0,Q.length-1)][1],a=q(i-2),b=q(i-1),c=q(i),d=q(i+1);return .5*((2*b)+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u*u*u)}return Q[Q.length-1][1]};
function mesh(x,X0,Y0,WD,HT,Q,front,lw,N){N=N||16;const K=1.75,pt=(v,p)=>{const r=rad(Q,v)*WD;return[X0+Math.cos(p)*r,Y0+v*HT+Math.sin(p)*r*.17,Math.sin(p)]};x.lineJoin='round';x.lineCap='round';
 const seen=[];for(const d of[-1,1])for(let i=0;i<N;i++){let run=[];const flush=()=>{if(run.length>1)seen.push(run);run=[]};for(let v=0;v<=1.0001;v+=.0125){const p=pt(v,i/N*TAU+d*K*v+.1);if((p[2]>=-.02)===front)run.push(p);else flush()}flush()}
 const go=(o,w,s,ds)=>{x.strokeStyle=s;x.lineWidth=w;x.setLineDash(ds||[]);x.beginPath();for(const r of seen)r.forEach((p,k)=>k?x.lineTo(p[0]+o,p[1]-o):x.moveTo(p[0]+o,p[1]-o));x.stroke()};
 for(const r of seen){const one=(o,w,s,ds)=>{x.strokeStyle=s;x.lineWidth=w;x.setLineDash(ds||[]);x.beginPath();r.forEach((p,k)=>k?x.lineTo(p[0]+o,p[1]-o):x.moveTo(p[0]+o,p[1]-o));x.stroke()};one(0,lw*1.75,'#1a1235');one(0,lw,front?'#dfbd83':'#7d5c50');if(front){one(lw*.22,lw*.28,'#fff1cb');x.lineCap='butt';one(0,lw,'rgba(112,70,42,.75)',[lw*.3,lw*1.05]);x.lineCap='round'}}x.setLineDash([]);
 if(front)for(let j=1;j<16;j++){const v=j*Math.PI/N/K;if(v>.97||v<.13)continue;for(let i=0;i<N;i++){const p=pt(v,i/N*TAU+(j%2?Math.PI/N:0)+.1);if(p[2]<0)continue;for(const[r,s,o]of[[1.32,'#1a1235',0],[.9,'#e9c98e',0],[.36,'#fff8e2',.28]]){x.fillStyle=s;x.beginPath();x.arc(p[0]+o*lw,p[1]-o*lw,lw*r,0,TAU);x.fill()}}}
 // collar above, knot below
 if(front){const c=X0,w=WD*.05+lw*1.2;for(const[a,s]of[[lw*4.4,'#1a1235'],[lw*3.1,'#c9a46a'],[lw*.8,'#fff0c4']]){x.strokeStyle=s;x.lineWidth=a;const y=Y0+HT*.035-(a<lw*2?lw*.8:0);x.beginPath();x.moveTo(c-w,y);x.lineTo(c+w,y);x.stroke()}x.strokeStyle='rgba(112,70,42,.7)';x.lineWidth=lw*3;x.lineCap='butt';x.setLineDash([lw*.35,lw*.9]);x.beginPath();x.moveTo(c-w,Y0+HT*.035);x.lineTo(c+w,Y0+HT*.035);x.stroke();x.setLineDash([]);x.lineCap='round';
  const b=pt(1,.8);for(const[r,s]of[[3,'#1a1235'],[2.2,'#cfa769'],[.8,'#fff1cb']]){x.fillStyle=s;x.beginPath();x.arc(c+(r<1?lw*.6:0),b[1]-(r<1?lw*.7:0),lw*r,0,TAU);x.fill()}}}
// sprites of the net in the film: box 300 x 330 units, the ring is at (150, 12)
const NW=300,NH=330,NK=1.7;
function meshes(){for(const[n,Q,w,h]of[['full',FULL,262,292],['slack',SLACK,262,292]])for(const f of[0,1]){if(SP[n+f])continue;const c=mkc(NW*NK,NH*NK),x=c.getContext('2d');x.scale(NK,NK);mesh(x,150,18,w,h,Q,!!f,n==='full'?4.1:3.7,n==='full'?14:12);SP[n+f]=c}}
function nets(items){meshes();
 // dark shapes of the things inside
 const c=mkc(NW*NK,NH*NK),x=c.getContext('2d');x.scale(NK,NK);const S=items.slice(0,7),one=S.length===1;const at=one?[[150,196,150,-.25]]:[[104,188,96,-.4],[196,184,100,.35],[150,232,104,.1],[92,246,84,.6],[208,246,84,-.5],[150,158,86,-.15],[150,276,72,.4]];S.forEach((it,i)=>{const a=at[i];x.save();x.translate(a[0],a[1]);x.rotate(a[3]);x.drawImage(bmp(it.id),-a[2]/2,-a[2]/2,a[2],a[2]);x.restore()});x.globalCompositeOperation='source-atop';x.fillStyle='rgba(28,16,54,.86)';x.fillRect(0,0,NW,NH);SP.inside=c}

// ---------- an item that can turn: front, dark sides, halo
const TURN={};
function turn(id,t){const k=id+t;if(TURN[k])return TURN[k];const b=bmp(id,1),z=360,f=mkc(z,z),x=f.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(b,0,0,z,z);
 const s=mkc(z,z),y=s.getContext('2d');y.drawImage(f,0,0);y.globalCompositeOperation='source-in';const g=y.createLinearGradient(z,0,0,z);g.addColorStop(0,t==='ssr'?'#b9772c':t==='sr'?'#6f4aa8':'#4b6f78');g.addColorStop(.5,'#3a2338');g.addColorStop(1,'#140d28');y.fillStyle=g;y.fillRect(0,0,z,z);
 const e=z*.4,h=mkc(e*1.25,e*1.25),q=h.getContext('2d');q.shadowColor=`rgba(${TC[t][1]},1)`;q.shadowBlur=12;for(let i=0;i<(t==='s'?1:2);i++)q.drawImage(f,e*.125,e*.125,e,e);q.shadowColor=`rgba(${TC[t][0]},1)`;q.shadowBlur=3.6;q.drawImage(f,e*.125,e*.125,e,e);
 const w=mkc(z,z),v=w.getContext('2d');v.drawImage(f,0,0);v.globalCompositeOperation='source-in';v.fillStyle='#fff';v.fillRect(0,0,z,z);
 return TURN[k]={f,s,h,w}}
let shineC=null;
function drawTurn(x,T,X,Y,size,a,o){o=o||{};const co=Math.cos(a),si=Math.sin(a),th=size*.075,n=9;x.save();x.translate(X,Y);x.rotate(o.r||0);const kx=Math.sign(co||1)*Math.max(.03,Math.abs(co));if(o.halo){x.globalAlpha=o.halo;x.save();x.scale(Math.max(.12,Math.abs(co))*Math.sign(co||1),1);const h=size*1.25;x.drawImage(T.h,-h/2,-h/2,h,h);x.restore();x.globalAlpha=1}
 // thickness: many thin slices behind the front
 if(Math.abs(si)>.04)for(let i=n;i>0;i--){x.save();x.translate(-si*Math.sign(co)*th*i/n,0);x.scale(kx,1);x.drawImage(T.s,-size/2,-size/2,size,size);x.restore()}
 x.scale(kx,1);x.drawImage(T.f,-size/2,-size/2,size,size);
 // a band of light runs over the front
 if(o.shine!=null&&o.shine>0&&o.shine<1){if(!shineC)shineC=mkc(180,180);const c=shineC.getContext('2d');c.globalCompositeOperation='copy';c.drawImage(T.w,0,0,180,180);c.globalCompositeOperation='source-in';const p=-60+o.shine*360,g=c.createLinearGradient(p-46,0,p+20,46);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,252,232,.85)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,180,180);x.globalCompositeOperation='lighter';x.drawImage(shineC,-size/2,-size/2,size,size)}
 if(o.white>0){x.globalCompositeOperation='source-over';x.globalAlpha=o.white;x.drawImage(T.w,-size/2,-size/2,size,size)}x.restore()}

// ---------- the film. Units: 540 = height. Every moment is calculated from the clock t, so it can jump, stop and be filmed
let F=null;
const FOLD=.42;
function plan(list,W,H,fast){const n=list.length,b=Math.max(...list.map(q=>ST.indexOf(low(q.tier)))),f={list,n,b,W,H};
 f.dip=1.1;f.sub=1.42;f.tp=b>0?1.86:99;f.tg=b>1?2.48:99;f.lift=[2.1,2.45,2.95][b];f.cut=f.lift+.8;f.open=f.cut+.3;
 const ord=list.map((q,i)=>i).sort((a,c)=>ST.indexOf(low(list[a].tier))-ST.indexOf(low(list[c].tier))||a-c);
 let t=f.open+.1;f.it=ord.map((i,k)=>{const q=list[i],r=ST.indexOf(low(q.tier));if(k)t+=[.13,.2,.46][r];return{q,i,r,t0:t,land:t+FOLD,tier:ST[r]}});
 f.down=t+FOLD;f.shows=[];let s=f.down+(n>1?.6:[.22,.34,.42][b]);
 if(n>1){for(const o of f.it)if(o.r===2){f.shows.push({o,t:s,e:s+2.9});s+=2.9}}f.end=s;
 f.beats=[f.sub,f.lift,f.open,f.end];if(f.shows.length)f.beats=[f.sub,f.lift,f.open,...f.shows.map(q=>q.t),f.end];
 f.start=fast===2?.78:fast?f.lift-.02:0;place(f,W,H);
 const R=rnd(1234+n);const mkd=(m,k)=>Array.from({length:m},()=>({a:(R()-.5)*2,u:.35+R()*.65,x:R()*2-1,s:1+R()*2.4,d:R()*.16*k,q:R()}));
 f.d1=mkd(20,.4);f.d2=mkd(84,1);f.d3=mkd(40,3);f.m=mkd(30,1);f.dl=mkd(9,.2);
 const c=[[.02,'rope_creak'],[.62,'rope_creak'],[f.dip,'net_splash',{gain:.55}],[f.sub+.12,'rope_creak'],[f.lift-.35,'net_pull'],[f.lift+.06,'net_splash'],[f.open,'rope_creak',{gain:.6}]];
 if(b<1);else c.push([f.tp,'call_sr',{gain:.5}]);if(b>1)c.push([f.tg,'call_ssr',{gain:.6}]);
 for(const o of f.it)c.push([o.land,o.r?'item':'step_wood',{gain:o.r?.8:.5}]);
 for(const q of f.shows)c.push([q.t+.42,'call_ssr']);c.push([f.end+(n>1?.05:.4),n>1&&f.shows.length?'item':'call_'+ST[b]]);
 f.cues=c.sort((p,q)=>p[0]-q[0]);return f}
function place(f,W,H){f.W=W;f.H=H;f.cx=W/2;const n=f.n,sl=P.safe?P.safe.l:0,sr=P.safe?P.safe.r:0;
 // the places on the ground: the best things lie in the middle of the front row
 const s=[];if(n===1)s.push([0,.80,150]);else{const back=n<6?0:Math.floor(n/2),fr=n-back,g=Math.min(136,(W-150)/Math.max(fr,1)),g2=g*.92;for(let i=0;i<fr;i++)s.push([(i-(fr-1)/2)*g,.865-Math.abs(i-(fr-1)/2)*.012,116]);for(let i=0;i<back;i++)s.push([(i-(back-1)/2)*g2,.70-Math.abs(i-(back-1)/2)*.008,98]);}
 s.sort((a,b)=>Math.abs(a[0])-Math.abs(b[0])+(b[1]-a[1])*(n<6?0:160));const o=f.it.slice().reverse();o.forEach((q,k)=>{const p=s[k];q.x=W/2+p[0];q.y=H*p[1];q.z=p[2];q.rot=((k*37)%11-5)*.05});
 f.one={x:sl+(W-sl-sr)*.29,y:H*.47,z:Math.min(340,W*.33)};const L=W-sl-sr-446;f.tab={x:sl+L/2+4,y:H/2-72,z:Math.min(290,L*.62)}}
function drops(x,L,t,X,Y,o){const g=o.g||900;x.lineCap='round';for(let b=0;b<3;b++){x.beginPath();let any=0;for(let i=b;i<L.length;i+=3){const d=L[i],q=t-d.d;if(q<=0)continue;const vx=d.a*o.w,vy=-d.u*o.h*(1-Math.abs(d.a)*.35),px=X+d.x*(o.x||20)+vx*q,py=Y+vy*q+g*q*q/2;if(py>Y+(o.fl||6)&&q>.05)continue;const vy2=vy+g*q,k=.018;x.moveTo(px,py);x.lineTo(px-vx*k,py-vy2*k);any=1}if(any){x.lineWidth=(b+1)*1.25*(o.s||1);x.strokeStyle=o.c||'rgba(214,230,255,.85)';x.stroke()}}}
const add=(x,s,X,Y,w,h,a)=>{if(a<=.004||!s)return;x.globalAlpha=a>1?1:a;x.drawImage(s,X-w/2,Y-h/2,w,h)};
function ring(x,X,Y,r,k,c,w){if(r<=0)return;x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.ellipse(X,Y,r,r*k,0,0,TAU);x.stroke()}
function rope(x,x0,y0,x1,y1,sag,w,vib){const mx=(x0+x1)/2+(vib||0),my=(y0+y1)/2+sag;x.lineCap='round';for(const[a,s,d]of[[w+3.4,'#17112e',0],[w,'#cfa769',0],[w*.3,'#fff0c8',0],[w,'rgba(96,58,36,.7)',1]]){x.lineWidth=a;x.strokeStyle=s;if(d){x.lineCap='butt';x.setLineDash([w*.4,w*1.1])}x.beginPath();x.moveTo(x0+(a===w*.3?w*.2:0),y0);x.quadraticCurveTo(mx+(a===w*.3?w*.2:0),my,x1+(a===w*.3?w*.2:0),y1);x.stroke()}x.setLineDash([])}
const CW=700,CK=CW/800;       // the boom: its wheel is at (32,34) of the picture 800 x 232
function boom(x,X,Y,a){const c=P.img['hl_crane.webp'];x.save();x.translate(X+CW,Y);x.rotate(a);if(c)x.drawImage(c,-CW-26*CK-6,-36*CK,CW,232*CK);x.restore();return[X-2,Y+Math.sin(-a)*CW]}
function netAt(x,X,Y,s,k,rot,full,light,col,o){o=o||{};x.save();x.translate(X,Y);x.rotate(rot);x.scale(s,s*(o.sy||1));const d=(n,a)=>{if(a>.01){const q=full>0&&full<1?(n[0]==='f'?mix(.55,1,full):mix(1,1.75,full)):1;x.globalAlpha=Math.min(1,a*1.25);x.drawImage(SP[n],-NW/2*q,-12,NW*q,NH)}};
 d('slack0',1-full);d('full0',full);if(o.inside){x.globalCompositeOperation='lighter';add(x,SP['g_'+col],0,176,330,330,light*.95);x.globalCompositeOperation='source-over';x.globalAlpha=1;d('inside',o.inside);x.globalCompositeOperation='lighter';add(x,SP['h_'+col],0,190,340,340,light*.7);x.globalCompositeOperation='source-over'}
 d('slack1',1-full);d('full1',full);x.globalAlpha=1;x.restore()}

function sceneA(x,f,t){const{W,H,cx,b}=f,k=sm(seg(t,0,1)),hor=mix(.70,.40,k)*H,s=Math.max(W*1.06/1280,.62*H/431,.72*H/449),cy=mix(1.16,.765,k)*H;
 const st=sm(seg(t,f.sub,f.sub+.3))*(1-seg(t,f.lift+.1,f.lift+.4)),gold=t>=f.tg,pur=t>=f.tp,col=gold?'ssr':pur?'sr':'s',lt=seg(t,f.sub-.05,f.sub+.5);
 const pop=q=>t<q?0:Math.exp(-(t-q)*5),pp=pop(f.tp),pg=pop(f.tg),pl=t>f.lift?Math.exp(-(t-f.lift)*5):0;
 const sh=(st*(1+b*1.1)+pp*5+pg*11+pl*(5+b*2)),qx=(Math.sin(t*71)+Math.sin(t*43.7))*.5*sh,qy=(Math.sin(t*64+1)+Math.sin(t*51.3))*.5*sh;
 const z=1+.05*sm(seg(t,f.sub,f.lift))+pg*.05+.05*sm(seg(t,f.lift,f.cut));
 x.save();x.translate(cx+qx,cy+qy);x.scale(z,z);x.translate(-cx,-cy);
 const im=P.img['hl_sea.webp'];if(im)x.drawImage(im,(W-1280*s)/2,hor-449*s,1280*s,880*s);else{x.fillStyle='#1a1746';x.fillRect(-50,-50,W+100,H+100)}
 // before the gold everything goes dark for a moment
 let dk=.22*seg(t,f.sub,f.sub+.5);if(b>1)dk=mix(dk,.66,sm(seg(t,f.tg-.42,f.tg-.12))*(t<f.tg?1:mix(1,.62,seg(t,f.tg,f.tg+.3))));else if(b>0)dk=mix(dk,.42,seg(t,f.tp-.2,f.tp));x.globalAlpha=dk;x.fillStyle='#07051c';x.fillRect(-60,-60,W+120,H+120);x.globalAlpha=1;
 x.globalCompositeOperation='lighter';
 // light on the waves
 const RR=f.m;for(let i=0;i<RR.length;i++){const d=RR[i],yy=mix(hor+14,H+20,Math.pow(d.u*1.5-.5,1)*.98+.01),p=(yy-hor)/(H-hor),wd=mix(70,230,p)*(.6+d.q*.7),X=cx+d.x*W*.56+Math.sin(t*.7+i)*14*p,near=Math.exp(-Math.pow((X-cx)/(W*(.13+b*.07)),2)),a=(.10+.16*Math.sin(t*(1.6+d.q)+i*2.1)),lit=lt*near*(gold?1.3:pur?.95:.55);add(x,SP['w_s'],X,yy,wd,mix(5,15,p),a*.9);if(lit>.05)add(x,SP['w_'+col],X,yy,wd*1.1,mix(6,18,p),lit*(.45+.55*Math.sin(t*5+i*1.7)))}
 // light under the water. First hidden and small, then it breaks out
 const br=1+.06*Math.sin(t*9)+.03*Math.sin(t*23),up=1-.75*seg(t,f.lift+.15,f.cut),pwr=lt*up;
 if(lt>0){const sz=gold?1:pur?.62:.36,gx=mix(sz*.55,sz,lt)*(1+pp*.35+pg*.45)*br*(1-(b>1&&!gold?.6*sm(seg(t,f.tg-.34,f.tg-.02)):0)),ww=W*1.05*gx+120;
  add(x,SP['h_'+col],cx,cy+34,ww*1.25,ww*.62,pwr*(gold?1:.9));add(x,SP['g_'+col],cx,cy+40,ww*.62,ww*.27,pwr*(col==='s'?.75:1));if(gold)add(x,SP.g_ssr,cx,cy+34,ww*.34,ww*.15,pwr);
  // the light comes out of the water as beams
  const beam=gold?1:pur?.5:0;if(beam)for(let i=0;i<9;i++){const an=(i-4)*.21+Math.sin(t*.9+i*2)*.05,q=seg(t,(gold?f.tg:f.tp)+Math.abs(i-4)*.025,(gold?f.tg:f.tp)+.22+Math.abs(i-4)*.03),L=(gold?H*1.05:H*.5)*(.62+.38*Math.abs(Math.sin(i*3.3+1)))*out(q);if(q<=0)continue;x.save();x.translate(cx+(i-4)*16,cy+26);x.rotate(an);x.globalAlpha=pwr*(gold?.52:.42)*(.7+.3*Math.sin(t*7+i*1.9));x.drawImage(SP['c_'+col],-26-14*beam,-L,52+28*beam,L);x.restore()}
  // rings of light run out over the water
  for(let i=0;i<4;i++){const q=((t-f.sub)*1.5+i/4)%1,r=q*(gold?W*.5:pur?W*.3:W*.17);x.globalAlpha=pwr*(1-q)*(gold?.6:.5);ring(x,cx,cy+22,r,.2,`rgb(${TC[col][1]})`,3.2*(1-q)+.6)}
 }
 x.globalCompositeOperation='source-over';x.globalAlpha=1;
 // rings where the net went in and comes out
 for(const[q0,am]of[[f.dip,.6],[f.dip+.18,.45],[f.lift,1],[f.lift+.16,.8],[f.lift+.34,.6]]){const q=(t-q0)/.95;if(q>0&&q<1){x.globalAlpha=(1-q)*am;ring(x,cx,cy+12,30+out(q)*W*.27*am,.2,'rgba(206,222,255,.85)',4.5*(1-q)+.5)}}x.globalAlpha=1;
 // the boom
 const tipY=mix(176,60,k),bend=.004*Math.sin(t*2.6)+st*(.011+b*.011)+st*Math.sin(t*38)*.0012*(1+b)-pl*.02,tip=boom(x,cx,tipY,-bend);
 const tx=cx,ty=tip[1]+4,swg=Math.sin(t*3.1)*.075*(1-seg(t,.8,f.dip))*(1-k*.35);
 if(t<f.lift){const dn=inn(seg(t,.42,f.sub)),ts=.86,top0=ty+20,top=mix(top0,cy+26,dn),wob=1+.05*Math.sin(t*6.2)*(1-dn);
  const nx=tx+Math.sin(swg)*(top-ty),bot=top+292*ts;
  // under the surface: only a faint shape
  if(bot>cy){const fd=.36*(1-seg(t,f.dip+.12,f.sub+.12));if(fd>.01){x.save();x.beginPath();x.rect(cx-240,cy+4,480,H);x.clip();x.translate(nx,top);x.scale(ts,ts*.9);x.globalAlpha=fd;x.drawImage(SP.slack1,-NW/2,-12,NW,NH);x.restore();x.globalAlpha=1}}
  rope(x,tx,ty,nx,Math.min(top+4,cy+8),0,5.4,st*Math.sin(t*47)*(2+b*1.8)*Math.exp(-Math.max(0,t-f.sub-.3)*.6)+Math.sin(t*3)*3*(1-st));
  if(top<cy){x.save();x.beginPath();x.rect(-50,-300,W+100,cy+302+Math.sin(t*8)*1.5);x.clip();netAt(x,nx,top,ts,1,-swg,0,0,'s',{sy:wob});x.restore()}
  // the second rope: slack at first, then tight
  const s2=sm(seg(t,f.sub-.02,f.sub+.24)),lx=-30,ly=mix(H*.9,H*.52,k);if(t>f.dip-.25)rope(x,lx,ly,mix(cx-60,cx-9,s2),cy+8,mix(96,0,back(s2))+s2*Math.sin(t*52)*(2+b)*Math.exp(-(t-f.sub)*1.2),4.6,0);
  const dq=t-f.sub-.14;if(dq>0&&dq<.6){x.strokeStyle='rgba(220,234,255,.8)';x.lineWidth=1.6;x.globalAlpha=1-dq/.6;x.beginPath();for(let i=0;i<26;i++){const d=f.d2[i],k=(i+.5)/26,X=mix(lx,cx-9,k),Y=mix(ly,cy+8,k)-d.u*50*dq+420*dq*dq;x.moveTo(X,Y);x.lineTo(X,Y+3+dq*12)}x.stroke();x.globalAlpha=1}
  // foam and bubbles at the rope
  if(t>f.dip){const fo=seg(t,f.dip,f.dip+.1);for(let i=0;i<7;i++){const p=(t*1.3+i*.29)%1;add(x,SP.foam,cx+Math.sin(i*2.4)*(30+p*50)*(1.1-st*.3),cy+12+Math.cos(i*1.7)*7,46+p*50,15+p*12,fo*(1-p)*.75)}if(st>0){x.strokeStyle='rgba(224,238,255,.8)';x.lineWidth=1.3;for(let i=0;i<12;i++){const p=(t*(1.1+b*.4)+i*.37)%1;x.globalAlpha=(1-p)*st;x.beginPath();x.arc(cx+Math.sin(i*4.1)*66,cy+30-p*22,2+i%4*1.4,0,TAU);x.stroke()}x.globalAlpha=1}}
  {const p=(t-f.dip)/.5;if(p>0&&p<1){const hh=92*Math.sin(Math.pow(p,.6)*Math.PI);x.globalAlpha=(1-p)*.8;x.drawImage(SP.crown,cx-110,cy+12-hh,220,hh);x.globalAlpha=1}}drops(x,f.d1,t-f.dip,cx,cy+8,{w:210,h:330,x:60})}
 else{const q=t-f.lift,u=seg(q,0,.52),kk=back(u),ts=.93,top=mix(cy+30,ty+26,kk),sw=Math.sin(q*6)*.05*seg(q,.2,.5),vel=1+.16*Math.sin(Math.min(1,u*1.15)*Math.PI);
  add(x,SP.foam,cx,cy+14,380*(1+q*.6),64*(1+q),.9*(1-seg(q,.1,.75)));
  rope(x,tx,ty,cx+Math.sin(sw)*30,top+5,0,5.6,Math.sin(t*50)*3*(1-seg(q,0,.5)));
  x.save();x.beginPath();x.rect(-50,-300,W+100,cy+306);x.clip();netAt(x,cx,top,ts,1,sw,1,1+pl*.4,col,{inside:1,sy:vel});
  // water runs off the net
  const wa=1-seg(q,.18,.8);if(wa>0){x.globalAlpha=wa*.8;const o=(q*900)%60;x.drawImage(SP.run,cx-124,top+190,248,Math.max(10,cy-top-160))}x.globalAlpha=1;x.restore();
  for(const[n,d,w,h]of[['crown2',.05,330,330],['crown',0,520,270]]){const p=(q-d)/.62;if(p>0&&p<1){const hh=h*(p<.4?out(p/.4):1-inn((p-.4)/.6)*.75);x.globalAlpha=(1-seg(p,.45,1))*.95;x.drawImage(SP[n],cx-w/2*(1+p*.25),cy+16-hh,w*(1+p*.25),hh)}}x.globalAlpha=1;
  drops(x,f.d2,q-.02,cx,cy+8,{w:430,h:720,g:1250,x:100,s:1.5});
  x.globalCompositeOperation='lighter';if(b)drops(x,f.d2.slice(0,45),q-.05,cx,cy+8,{w:520,h:800,g:1200,x:80,s:1.1,c:`rgba(${TC[col][1]},.9)`});
  for(let i=0;i<8;i++){const p=seg(q,i*.02,.55+i*.03);if(p>0&&p<1)add(x,SP.foam,cx+(i-3.5)*46*(1+p*.8),cy-Math.sin(p*Math.PI)*(70+(i*53%60)),130,150,(1-p)*.5)}x.globalCompositeOperation='source-over'}
 x.restore();x.globalAlpha=1;
 const fa=Math.max(pg*.75*(t>=f.tg),pp*.32);if(fa>.01){x.globalCompositeOperation='lighter';x.fillStyle=`rgba(${gold?'255,214,120':'170,110,255'},${fa})`;x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over'}}

function sceneB(x,f,t,hide){const{W,H,cx,b}=f,u=t-f.cut,im=P.img['hl_quay.webp'],hit=f.it.reduce((a,o)=>t>o.land?Math.max(a,Math.exp(-(t-o.land)*9)*[1.2,3.5,10][o.r]):a,0),qx=Math.sin(t*73)*hit,qy=Math.cos(t*61)*hit,s=Math.max(W/1280,H/720)*1.24*(1+.03*sm(seg(u,0,2.5)));
 x.save();x.translate(qx,qy);if(im)x.drawImage(im,cx-640*s-8,H+10-720*s,1280*s,720*s);else{x.fillStyle='#17132e';x.fillRect(0,0,W,H)}
 x.globalAlpha=.30;x.fillStyle='#07051c';x.fillRect(-20,-20,W+40,H*.62);x.globalAlpha=1;
 const col=ST[b],op=t>=f.open?1-Math.exp(-(t-f.open)*14):0,q=Math.max(0,t-f.open),land=f.it;
 // light of the net on the ground
 x.globalCompositeOperation='lighter';add(x,SP['h_'+col],cx,H*.82,W*.8,H*.42,(1-op)*[.35,.7,1][b]);
 const lat=f.it[f.it.length-1];
 for(const o of land){const l=t-o.land;if(l<=0||hide===o||hide===1)continue;const on=1-Math.exp(-l*12),fl=Math.exp(-l*4.5);if(o.r===0)add(x,SP.h_s,o.x,o.y+o.z*.30,o.z*1.3,o.z*.42,fl*.55);
  else{add(x,SP['h_'+o.tier],o.x,o.y+o.z*.30,o.z*(o.r>1?3.6:2.3),o.z*(o.r>1?1.2:.75),on*.85+fl);const hh=(o.r>1?H*1.05:H*.42)*out(seg(l,0,.16));add(x,SP['c_'+o.tier],o.x,o.y+o.z*.36-hh/2,o.z*(o.r>1?1.55:.95)*(1+fl*.7),hh,(o.r>1?.72+.1*Math.sin(t*8):.34+.06*Math.sin(t*6+o.x))*on+fl*.5);
   for(let i=0;i<2;i++){const p=seg(l,i*.12,.6+i*.16);if(p>0&&p<1){x.globalAlpha=1-p;ring(x,o.x,o.y+o.z*.34,o.z*(.3+out(p)*(o.r>1?3.4:1.5)),.26,`rgb(${TC[o.tier][1]})`,5*(1-p)+.5)}}
   if(o.r>1)add(x,SP.r_ssr,o.x,o.y,o.z*4.4,o.z*4.4,on*.7)}}
 x.globalCompositeOperation='source-over';x.globalAlpha=1;
 // before the gold thing falls everything else gets dark
 const gd=f.n>1&&lat.r===2?f.it.find(o=>o.r===2):null;if(gd){x.globalAlpha=.55*sm(seg(t,gd.t0-.34,gd.t0-.04));if(x.globalAlpha>.01){x.fillStyle='#07051c';x.fillRect(-20,-20,W+40,H+40)}x.globalAlpha=1}
 // the boom swings in, the net opens and jumps up
 const sw=(1-out(seg(u,-.1,.5)))*.22+Math.sin(q*13)*.09*Math.exp(-q*3.4),ty=62,lift=q>0?30*back(seg(q,0,.3))+230*inn(seg(q,.12,.62)):0;boom(x,cx,ty-20,-.012*(1-op)+.012*Math.sin(q*18)*Math.exp(-q*5)*op);
 const ns=.93,top=ty-6-lift;if(q<.8){const a=1;x.globalAlpha=a;rope(x,cx,ty-18,cx-Math.sin(sw)*20,top+8,0,5.4,0);x.globalAlpha=1;if(a===1)netAt(x,cx,top,ns,1,sw,1-op,(1-op)*1.1,col,{inside:1-op,sy:1-.14*Math.sin(Math.min(1,q*3)*Math.PI)});else{x.save();x.translate(0,-(1-a)*150);netAt(x,cx,top,ns,1,sw,0,0,col,{});x.restore()}}
 if(q<.5)drops(x,f.d3,(u%.9),cx,250,{w:90,h:20,g:1100,x:80,fl:H*.62,s:.9});
 // the things: back row first
 const L=land.slice().sort((a,c)=>a.y-c.y);for(const o of L){if(t<o.t0||hide===o||hide===1)continue;const fly=t<o.land,k=seg(t,o.t0,o.land),l=t-o.land;let X=o.x,Y=o.y,r=o.rot,sx=1,sy=1,sc=1;
  if(fly){X=mix(cx,o.x,k);Y=mix(262,o.y,k*k*.75+k*.25);r=mix(o.rot+(o.i%2?2.6:-2.6),o.rot,k);sy=1+.12*k;sx=1-.08*k;sc=mix(.62,1,Math.min(1,k*1.6))}else{const b1=seg(l,0,.26),b2=seg(l,.26,.42);Y-=Math.sin(b1*Math.PI)*(o.r>1?34:24)+Math.sin(b2*Math.PI)*6;const c=Math.exp(-l*16);sy=1-.24*c;sx=1+.18*c;r+=Math.sin(b1*Math.PI)*.12*(o.i%2?1:-1)}
  const sk=fly?k:1-.35*Math.sin(seg(l,0,.26)*Math.PI);x.globalAlpha=.85*sk;x.drawImage(SP.dark,o.x-o.z*.56,o.y+o.z*.34-o.z*.13,o.z*1.12,o.z*.30);x.globalAlpha=1;
  if(o.r){x.globalCompositeOperation='lighter';if(fly)for(let i=3;i>=0;i--){const kk=Math.max(0,k-i*.07);add(x,SP['g_'+o.tier],mix(cx,o.x,kk),mix(262,o.y,kk*kk*.75+kk*.25),o.z*(1.7-i*.25),o.z*(1.7-i*.25),(o.r>1?.7:.55)*(1-i*.2))}else add(x,SP['h_'+o.tier],X,Y,o.z*1.9,o.z*1.9,.7+Math.exp(-l*6)*.3);x.globalCompositeOperation='source-over';x.globalAlpha=1}
  const T=turn(o.q.id,o.tier);x.save();x.translate(X,Y+o.z*.4*(1-sy));x.rotate(r);x.scale(sx*sc,sy*sc);if(o.r){x.drawImage(T.h,-o.z*.625,-o.z*.625,o.z*1.25,o.z*1.25)}x.drawImage(T.f,-o.z/2,-o.z/2,o.z,o.z);if(o.r&&l>0&&l<.3){x.globalAlpha=1-l/.3;x.drawImage(T.w,-o.z/2,-o.z/2,o.z,o.z);x.globalAlpha=1}x.restore();
  if(!fly)drops(x,f.dl,l,o.x,o.y+o.z*.36,{w:240,h:210,g:900,x:o.z*.3,s:.9,c:o.r?`rgba(${TC[o.tier][0]},.9)`:undefined})}
 x.restore();x.globalAlpha=1;
 if(lat.r===2&&t>lat.land){const a=.62*Math.exp(-(t-lat.land)*6);if(a>.01){x.globalCompositeOperation='lighter';x.fillStyle=`rgba(255,206,110,${a})`;x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over'}}}

// one item in its light. r = seconds since it began, from = place on the ground, to = place in the picture
function reveal(x,f,o,r,from,to,quick){const{W,H}=f,q=o.r,c=ST[q],k=out(seg(r,0,.34)),tr=quick?.16:.42,X=mix(from.x,to.x,sm(seg(r,0,tr))),Y=mix(from.y,to.y,sm(seg(r,0,tr)))-Math.sin(seg(r,0,tr)*Math.PI)*(quick?0:36),z=mix(from.z,to.z,back(seg(r,0,tr+.08)));
 const bu=r-tr,bl=bu>0?Math.exp(-bu*5):0,sh=bl*[0,4,11][q]*(quick?.2:1);
 x.globalAlpha=(quick?1:k)*.80;x.fillStyle=['#0c1030','#110a30','#160a26'][q];x.fillRect(0,0,W,H);x.globalAlpha=1;
 // the light of the ground goes with the thing, so it never gets dark between the fall and the picture
 if(q&&!quick&&r<tr+.1){const e=1-seg(r,tr*.4,tr+.1);x.globalCompositeOperation='lighter';add(x,SP['h_'+c],X,Y+z*.2,from.z*(q>1?4.4:2.8),from.z*(q>1?2.6:1.7),1.0*e);if(q>1)add(x,SP.r_ssr,from.x,from.y,from.z*4.4,from.z*4.4,.7*e);add(x,SP['g_'+c],X,Y+z*.15,from.z*1.7,from.z*1.3,.6*e);add(x,SP['c_'+c],from.x,from.y+from.z*.36-H*(q>1?.5:.21),from.z*(q>1?1.7:1),H*(q>1?1.05:.42),.75*e);x.globalCompositeOperation='source-over'}
 x.save();x.translate(Math.sin(r*77)*sh,Math.cos(r*69)*sh);
 const lit=quick?1:seg(r,.1,tr);x.globalCompositeOperation='lighter';
 if(q===0){add(x,SP.h_s,to.x,to.y,to.z*2.1,to.z*2.1,.55*lit);add(x,SP.h_s,to.x,to.y+to.z*.56,to.z*1.1,to.z*.22,.6*lit)}
 else{const g=lit*(1+bl*.4),S=q>1?1:.74;add(x,SP['h_'+c],to.x,to.y,H*2.3*S,H*2.0*S,g*(q>1?.95:.8));for(const[w,sp,a]of[[H*2.1*S,.10,.85],[H*1.45*S,-.17,.7]]){x.save();x.translate(to.x,to.y);x.rotate(r*sp);add(x,SP['r_'+c],0,0,w*(1+bl*.25),w*(1+bl*.25),a*g*(q>1?1:.75));x.restore()}add(x,SP['g_'+c],to.x,to.y,to.z*1.9,to.z*1.9,g*(q>1?.62:.42));
  for(let i=0;i<2;i++){const p=seg(bu,i*.13,.7+i*.15);if(p>0&&p<1){x.globalAlpha=(1-p)*.8;ring(x,to.x,to.y,to.z*(.4+out(p)*.62),1,`rgb(${TC[c][0]})`,8*(1-p)+.5)}}}
 x.globalCompositeOperation='source-over';x.globalAlpha=1;
 // the thing turns: fast in the beginning, then slow
 const spin=quick?(1-out(seg(r,0,.6)))*1.6:(1-out(seg(r,.05,[.8,1.3,1.8][q])))*TAU*[1,1,2][q],sway=Math.sin((r-.2)*.95)*[.26,.5,.62][q]*seg(r,.5,1.6),a=spin+sway,fl=Math.sin(r*1.7)*5;
 add(x,SP.dark,to.x,to.y+to.z*.60,to.z*.8,to.z*.14,.6*lit*(q?.5:1));x.globalAlpha=1;
 drawTurn(x,turn(o.q.id,c),X,Y+fl,z,a,{halo:q?lit:lit*.55,shine:q?((r-tr-.5)%3.2)/.75:r>.8?(r-.8)/.8:null,white:q&&!quick?seg(r,0,.14)*(1-seg(bu,0,.28)):0,r:Math.sin(r*.8)*.03+(quick?0:(from.rot||0)*(1-seg(r,0,tr)))});
 // sparks fly out, then slow motes go up
 if(q){x.globalCompositeOperation='lighter';const N=q>1?34:16;if(bu>0&&bu<1.3&&!quick)for(let i=0;i<N;i++){const d=f.d2[i],an=i/N*TAU+d.a*.3,p=out(seg(bu,0,.7+d.q*.6)),R=to.z*(.3+p*(.7+d.u*.9));add(x,SP['k_'+c],to.x+Math.cos(an)*R,to.y+Math.sin(an)*R*.9+p*p*26,(8+d.s*6),(8+d.s*6),(1-seg(bu,.3,.8+d.q*.5)))}
  const m=q>1?26:12;for(let i=0;i<m;i++){const d=f.m[i],p=((r*(.10+d.q*.12)+d.u*3)%1),s=(5+d.s*6.5)*(.6+.4*Math.sin(r*4+i*2));add(x,SP['k_'+c],to.x+d.x*to.z*.95+Math.sin(r+i)*8,to.y+to.z*.75-p*to.z*1.6,s*1.4,s*1.4,lit*Math.sin(p*Math.PI)*.95)}x.globalCompositeOperation='source-over'}
 x.restore();x.globalAlpha=1;if(q&&bl>.02&&!quick){x.globalCompositeOperation='lighter';x.fillStyle=q>1?`rgba(255,214,130,${bl*.85})`:`rgba(150,96,240,${bl*.6})`;x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over'}}

// behind a big thing the quay stands still: one small soft picture is enough
function still(x,f,hide){const{W,H}=f;if(!f.st||f.sh!==hide||f.sw!==W||f.sz!==H){const c=f.st||mkc(4,4);c.width=W*.5;c.height=H*.5;const y=c.getContext('2d');y.scale(.5,.5);sceneB(y,f,f.down+1,hide);f.st=c;f.sh=hide;f.sw=W;f.sz=H}x.drawImage(f.st,0,0,W,H)}
function draw(x,f,t){const{W,H}=f;x.globalAlpha=1;x.globalCompositeOperation='source-over';
 if(f.sel){still(x,f,1);const s=f.sel;reveal(x,f,s.o,t-s.t,{x:f.tab.x,y:f.tab.y,z:f.tab.z*.9},f.tab,1);return}
 const sh=f.shows.find(s=>t>=s.t&&t<s.e);
 if(t<f.cut)sceneA(x,f,t);else if(sh||t>=f.end)still(x,f,sh?sh.o:1);else sceneB(x,f,t);
 // a curtain of water covers the cut from the sea to the quay
 const c=t-f.cut;if(c>-.3&&c<.6){if(c<0){const k=seg(c,-.3,0);for(let i=0;i<4;i++){const p=out(seg(k,i*.05,.8));x.globalAlpha=p;x.drawImage(SP.run,W*(i*.25-.06),H*(1.02-p*1.15+(i%2)*.12),W*.38,H*1.5)}for(let i=0;i<5;i++)add(x,SP.foam,W*(.1+i*.2),H*(1.25-out(k)*.85+(i%2)*.12),W*.62,H*1.1,k)}
   else{const k=seg(c,0,.6);x.globalAlpha=(1-k)*.8;for(let i=0;i<4;i++)x.drawImage(SP.run,W*(i*.25-.06),H*(-.35+k*(.75+i%2*.25)),W*.36,H*1.15)}
   x.globalAlpha=c<0?inn(seg(c,-.24,-.02)):1-sm(seg(c,.03,.3));x.drawImage(SP['z_'+ST[f.b]],0,0,W,H);x.globalAlpha=1}
 if(sh)reveal(x,f,sh.o,t-sh.t,sh.o,f.one);
 else if(t>=f.end){const o=f.it[f.it.length-1];if(f.n===1)reveal(x,f,o,t-f.end,o,f.one);else reveal(x,f,o,t-f.end,f.shows.length?f.one:o,f.tab,f.shows.length)}}

// ---------- the player: clock, touch, texts
const need=ids=>['hl_sea.webp','hl_quay.webp','hl_crane.webp',...ids.filter(painted).map(i=>'gear_'+i+'.webp'),...ids.filter(i=>BIG[i]).map(i=>'hl_big_'+i+'.webp')];
let A=null,shown=0;const esc=s=>P.esc(s);
const flags=(t,nw)=>{const c=TC[t],L={s:'S',sr:'SR',ssr:'SSR'}[t],id='hlf'+t;let o=`<svg class="hl_fl" width="${L.length*42+(nw?84:12)}" height="50" viewBox="0 0 ${L.length*42+(nw?84:12)} 50"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[2]}"/><stop offset=".5" stop-color="${c[3]}"/><stop offset="1" stop-color="${c[4]}"/></linearGradient></defs><path d="M0 5Q${L.length*21} 13 ${L.length*42+6} 4" fill="none" stroke="${O}" stroke-width="6"/><path d="M0 5Q${L.length*21} 13 ${L.length*42+6} 4" fill="none" stroke="#e3c389" stroke-width="3" stroke-dasharray="6 2"/>`;
 for(let i=0;i<L.length;i++)o+=`<g transform="translate(${4+i*42} 8) rotate(${[-2,1.5,-1][i]} 17 0)"><path d="M0 0H36V38L18 30L0 38Z" fill="url(#${id})" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/><path d="M2.500 2.500H33.500" stroke="#fff" stroke-opacity=".7" stroke-width="2"/><text x="18" y="25" text-anchor="middle" font-family="AS" font-weight="800" font-size="25" fill="${t==='sr'?'#fff':t==='s'?'#0f2f2b':'#3a1f00'}">${L[i]}</text></g>`;
 if(nw)o+=`<g transform="translate(${L.length*42+12} 14) rotate(-2)"><path d="M0 0H64L56 12L64 24H0Z" fill="#ef4f45" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/><text x="28" y="18" text-anchor="middle" font-family="AS" font-weight="800" font-size="18" fill="#fff">New</text></g>`;return o+'</svg>'};
const cap=s=>esc(String(s||'').replace(/^./,c=>c.toUpperCase()));
const famOf=q=>{const d=def(q.id);return d.family||({armour:'Armour',accessory:'Accessory'}[d.slot]||'')};
const info=id=>{try{return P.C&&P.C.itemInfo?P.C.itemInfo(id,1,0):null}catch(e){return null}};
// texts beside the item. small = in the table of ten
function card(o,small){const q=o.q,t=o.tier,I=info(q.id)||{},d=def(q.id),tr=I.trait||I.effect,ln=(I.lines||[]).map(l=>`<span><i>${esc(l.name)}</i> ${esc(String(l.text||'').replace(l.name,'').trim())}</span>`).join('');
 return `${flags(t,q.isNew)}<div class="hl_nm ${t}${(q.name||'').length>15?' long':''}"><span>${esc(q.name||I.name)}</span></div><div class="hl_ln"><span class="hl_fa">${esc(famOf(q))}</span>${ln}</div>${tr&&!small?`<div class="hl_tr">${tr.name?`<b>${P.ic('star',22)}${cap(tr.name)}</b>`:''}<p>${esc(tr.text)}</p></div>`:tr&&tr.name&&small?`<div class="hl_tn">${P.ic('star',20)}${cap(tr.name)}</div>`:!small?`<div class="hl_tr st"><p>${esc(d.story||I.story||d.look||'')}</p></div>`:''}${q.scrap&&!small?`<div class="hl_sc">${P.thing('scrap',26)}<span>You have this one. <b class="up">+${q.scrap} scrap</b></span></div>`:''}`}
function buttons(f,a){const g=a.again,can=g&&g.have>=g.n;return `<div class="hl_bt">${g?`<button class="btn hl_ag${can?'':' off'}">Again <span>${P.thing('floats',24)}<b class="${can?'':'bad'}">${g.n}</b></span></button>`:''}<button class="btn go big hl_ok">Done</button></div>`}
function table(f,a){const s=f.sel?f.sel.o:f.it[f.it.length-1],L=f.it.slice().reverse(),hi=L.filter(o=>o.r>0).length,big=hi>0&&hi<=4,sum=f.list.reduce((n,q)=>n+(q.scrap||0),0);
 const one=(o,z)=>`<button class="hl_c ${o.tier}${o===s?' on':''}" data-k="${o.i}" style="width:${z+(z>90?8:z>70?10:12)}px">${slot({id:o.q.id,tier:o.q.tier,slot:o.q.slot||def(o.q.id).slot,size:z})}${o.q.isNew?'<i class="hl_nw">New</i>':o.q.scrap?`<i class="hl_sp">${P.thing('scrap',18)}${o.q.scrap}</i>`:''}<b>${esc(o.q.name)}</b></button>`;
 const h=big?`<div class="hl_r">${L.filter(o=>o.r).map(o=>one(o,94)).join('')}</div><div class="hl_r">${L.filter(o=>!o.r).map(o=>one(o,70)).join('')}</div>`:`<div class="hl_r">${L.map(o=>one(o,74)).join('')}</div>`;
 return `<div class="hl_big">${card(s,1)}</div><div class="hl_g">${h}</div>${sum?`<div class="hl_sum">${P.thing('scrap',30)}<b class="up">+${sum}</b></div>`:''}`}
function texts(f,a){const t=f.t,sh=f.shows.findIndex(s=>t>=s.t+.5&&t<s.e),k=t>=f.end+(f.n===1?[.34,.62,.7][f.b]:.25)?'end':sh>=0?'show'+sh:t<f.end?'film':'wait';if(k===f.stage)return;f.stage=k;const T=a.txt;a.el.dataset.stage=k;
 T.className='hl_t '+(k==='end'?(f.n===1?'hl_one':'hl_ten'):'hl_'+k.slice(0,4));a.skip.style.display=k==='end'?'none':'';
 if(k==='film'||k==='wait'){T.innerHTML='';return}
 if(k==='end'){seen();T.innerHTML=(f.n===1?`<div class="hl_card">${card(f.it[0])}</div>`:table(f,a))+buttons(f,a);wire(f,a)}else T.innerHTML=`<div class="hl_card">${card(f.shows[sh].o)}</div><p class="hl_go o2">Tap to go on</p>`}
function wire(f,a){const T=a.txt,ok=T.querySelector('.hl_ok'),ag=T.querySelector('.hl_ag');P.tap(ok,()=>close(false),{sound:'button'});if(ag)P.tap(ag,()=>{if(a.again.have>=a.again.n)close(true);else P.no({why:'floats'})},{sound:'button'});
 for(const b of T.querySelectorAll('.hl_c'))P.tap(b,()=>{const o=f.it.find(q=>q.i===+b.dataset.k);f.sel={o,t:f.t};T.querySelector('.hl_big').innerHTML=card(o,1);for(const e of T.querySelectorAll('.hl_c'))e.classList.toggle('on',e===b)})}
function seen(){const f=F;if(!f||f.seen)return;f.seen=1;try{if(P.C&&P.S&&P.S.pending&&P.S.pending.box==='net'){P.C.pullSeen(P.S);P.save()}}catch(e){console.error(e)}}
function close(again){const a=A;if(!a||a.done)return;a.done=1;cancelAnimationFrame(a.raf);seen();a.el.classList.remove('in');P.music(a.back||'lobby');setTimeout(()=>{if(a.off)a.off();a.el.remove();if(A===a){A=null;F=null;for(const k in TURN)delete TURN[k];delete SP.inside}},again?120:240);const r={again:!!again};if(a.onEnd)try{a.onEnd(r)}catch(e){console.error(e)}a.res(r)}
function size(a){const W=P.UW,H=P.UH,dpr=window.devicePixelRatio||1,ph=Math.min(P.LH*dpr,720)*a.q,k=ph/H;a.k=k;const w=Math.round(W*k),h=Math.round(H*k);if(a.cv.width!==w||a.cv.height!==h){a.cv.width=w;a.cv.height=h}if(F&&(F.W!==W||F.H!==H))place(F,W,H)}
function paint(a,f){const x=a.x;x.setTransform(a.k,0,0,a.k,0,0);draw(x,f,f.t);texts(f,a)}
function cues(f,from,to,jump){for(const c of f.cues)if(c[0]>from&&c[0]<=to&&(!jump||c[0]>to-.3))P.snd(c[1],c[2])}
function jump(f,to){const o=f.t;f.t=to;cues(f,o,to,1)}
function tapped(){const a=A,f=F;if(!a||a.done||!f||f.stage==='end')return;const sh=f.shows.find(s=>f.t>=s.t&&f.t<s.e);if(sh&&f.t<sh.t+.8){jump(f,sh.t+.8);return}const b=f.beats.find(q=>q>f.t+.04);if(b!=null)jump(f,b)}
function loop(a){let last=0,n=0,sum=0,bad=0;const step=now=>{if(a.done)return;a.raf=requestAnimationFrame(step);const dt=last?Math.min(.12,(now-last)/1000):0,real=last?now-last:16;last=now;const f=F,o=f.t;f.t+=dt;cues(f,o,f.t);if(a.uw!==P.UW||a.uh!==P.UH){a.uw=P.UW;a.uh=P.UH;size(a)}
  // a slow phone gets fewer picture points, never fewer pictures
  if(real<200){sum+=real;if(++n>=24){if(sum/n>36&&a.q>.67){a.q=Math.max(.67,a.q*.84);size(a)}n=0;sum=0}}
  try{paint(a,f);bad=0}catch(e){if(!bad++)console.error(e);if(f.t<f.end){f.t=f.end;f.stage='';texts(f,a)}}};a.raf=requestAnimationFrame(step)}
function play(list,o){o=o||{};if(A&&!A.done){cancelAnimationFrame(A.raf);A.done=1;A.el.remove();if(A.off)A.off()}
 return new Promise(async res=>{if(!list||!list.length){if(o.onEnd)o.onEnd({again:false});res({again:false});return}
  const el=P.mk('div','unit hz_haul',o.el||P.app,'<canvas></canvas><div class="hl_t"></div><button class="btn hl_skip">Skip</button>');P.unit(el);const a=A={el,res,onEnd:o.onEnd,again:o.again,back:o.music,q:1,cv:el.querySelector('canvas'),txt:el.querySelector('.hl_t'),skip:el.querySelector('.hl_skip')};a.x=a.cv.getContext('2d',{alpha:false});
  void el.offsetWidth;el.classList.add('in');P.music('summon');el.addEventListener('click',e=>{e.stopPropagation();P.wake();tapped()});P.tap(a.skip,()=>{if(F&&F.t<F.end)jump(F,F.end)},{sound:'tap'});
  await Promise.race([Promise.all([P.load(need(list.map(q=>q.id))),fetchBag(list.map(q=>q.id))]),P.wait(5000)]);if(a.done)return;
  sprites();const nn=P.S&&P.S.net?P.S.net.n||0:0,f=plan(list,P.UW,P.UH,o.fast||(!o.still&&(nn>20||shown>2)?2:0));shown++; /* who knows the net already does not wait for the rope */ nets(f.it.slice().reverse().map(p=>p.q));for(const q of f.it)turn(q.q.id,q.tier);F=f;f.t=o.at!=null?o.at==='end'?f.end:o.at:f.start;f.stage='';size(a);a.uw=P.UW;a.uh=P.UH;try{paint(a,f)}catch(e){console.error(e);f.t=f.end;texts(f,a)}
  a.ready=1;if(!o.still)loop(a)})}
// after a restart: the things are in the bag already, so show them once more, without the film
function pending(o){const S=P.S,p=S&&S.pending;if(!p||p.box!=='net'||!p.list||!p.list.length)return null;return play(p.list,Object.assign({fast:true},o||{}))}

// ---------- the full net as a still picture for the screen
function bag(cv,o){sprites();const k=o.k||1.6,W=o.w,H=o.h;cv.width=W*k;cv.height=H*k;const x=cv.getContext('2d');x.scale(k,k);const cx=W/2,WD=W*.86,HT=H-40,t=low((def(o.main)||{}).tier),lw=o.lw||4.6;
 mesh(x,cx,16,WD,HT,FULL,false,lw*.9,17);x.globalCompositeOperation='lighter';add(x,SP['g_'+t],cx,H*.56,W*1.0,W*1.0,.95);add(x,SP['h_'+t],cx,H*.56,W*1.2,H*1.1,.8);x.globalCompositeOperation='source-over';x.globalAlpha=1;
 const at=[[.27,.40,.32,-.2],[.76,.46,.32,.25],[.22,.60,.33,-.3],[.79,.67,.31,.2],[.36,.80,.31,.4],[.64,.83,.30,-.3],[.50,.27,.25,.1]];(o.items||[]).slice(0,7).forEach((id,i)=>{const a=at[i],z=a[2]*W,c=low(def(id).tier),T=turn(id,c);x.save();x.translate(a[0]*W,a[1]*H);x.rotate(a[3]);x.globalAlpha=.95;x.drawImage(T.h,-z*.625,-z*.625,z*1.25,z*1.25);x.globalAlpha=1;x.drawImage(T.f,-z/2,-z/2,z,z);x.restore()});
 x.globalCompositeOperation='source-atop';x.fillStyle='rgba(34,16,52,.12)';x.fillRect(0,0,W,H);x.globalCompositeOperation='lighter';add(x,SP['g_'+t],cx,H*.57,W*.72,W*.72,.62);x.globalCompositeOperation='source-over';x.globalAlpha=1;
 const M=turn(o.main,t),z=W*.60,item=c=>{c.save();c.translate(cx,H*.565);c.rotate(-.08);c.drawImage(M.h,-z*.625,-z*.625,z*1.25,z*1.25);c.drawImage(M.f,-z/2,-z/2,z,z);c.restore()};item(x);mesh(x,cx,16,WD,HT,FULL,true,lw,17);
 // the upper right part of the thing has found a gap: it stands before the ropes
 x.save();x.beginPath();x.moveTo(cx-z*.30,H*.565-z*.62);x.lineTo(cx+z*.62,H*.565+z*.30);x.lineTo(W*1.4,-H);x.closePath();x.clip();item(x);x.restore();
 x.globalCompositeOperation='lighter';add(x,SP['h_'+t],cx,H*.55,W*1.1,H,.30);x.globalCompositeOperation='source-over';x.globalAlpha=1}
// the screen calls this while the player looks, so that the film starts at once
function warm(){setTimeout(()=>{sprites();setTimeout(meshes,60)},60);P.load(['hl_quay.webp'])}
window.HZHaul={warm,play,pending,pic,slot,need,bag,flags,sprite:n=>{sprites();return SP[n]},close:()=>close(false),film:{get f(){return F},get a(){return A},at:t=>{F.t=t;paint(A,F)},plan}};
})();
