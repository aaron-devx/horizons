// Horizons, main screen "The Berth". Everything on the quay is a thing: rail, crane, porthole. All sizes are units (540 = height)
(function(){
'use strict';
const P=window.HZP,mk=P.mk,N=n=>'lb_'+n+'.webp',px=n=>(+n).toFixed(2)+'px',ART=window.HZ_ART||{};
// ---------- light of the scene. m: colour of the figures, r: light edge from the right, s: strength of the shadow
const LIGHT={dawn:{m:[1,.955,.985],r:[1,.72,.60],k:.55,s:.85},day:{m:[1.02,1.02,1.01],r:[1,.97,.82],k:.45,s:.9},gold:{m:[1.03,.97,.90],r:[1,.70,.32],k:.70,s:1},night:{m:[.86,.90,1.06],r:[.50,.74,1],k:.75,s:.9}};
const lightNow=()=>{const h=new Date().getHours();return h>=5&&h<8?'dawn':h>=8&&h<16?'day':h>=16&&h<19?'gold':'night'};
// ---------- big heroes. s = units for one picture pixel, x = left edge at 960 and at 1200 units, lx = where a spoken line starts, y = upper edge.
// rig in picture pixels: waist line, chest, head, hair (inner and outer radius), cloth [x,y,rx,ry, moveX,moveY, speed, phase], eyes = box of the closed eyes
const HERO={
 brisa:{w:1008,h:924,s:.476,x:[-92,2],y:55,lx:[330,372],waist:470,chest:[644,330,150,120],head:[640,130,150],hair:[640,135,56,150],cloth:[[150,860,210,170,13,7,1.05,0],[330,680,130,90,7,4,1.2,1],[890,790,90,150,-8,5,1.15,2],[110,670,60,90,7,2,1.5,.5],[80,300,120,240,5,3,.8,1.5],[470,220,70,60,2,3,1.3,2]],eyes:[564,84,130,90]},
 otta:{w:1008,h:1024,s:.43,x:[-86,-22],y:53,lx:[330,384],waist:640,chest:[560,470,170,130],head:[540,230,170],hair:[540,230,90,170],cloth:[[770,640,70,260,9,3,1.1,0],[700,960,190,120,5,3,1,1],[880,780,90,150,5,3,.9,2],[430,820,60,240,4,4,2.6,.5]],eyes:[423,194,176,90]},
 teo:{w:1008,h:1064,s:.415,x:[-66,0],y:52,lx:[330,378],waist:700,chest:[600,520,170,140],head:[612,190,170],hair:[612,170,95,180],cloth:[[820,560,80,200,7,4,1.1,0],[160,620,170,140,3,6,.9,1],[170,190,130,140,2,9,.8,2],[260,420,170,160,2,7,1.0,.3],[880,900,80,160,3,2,.9,2]],eyes:[514,164,170,90]},
 ilo:{w:1008,h:1064,s:.415,x:[-92,-22],y:52,lx:[330,392],waist:760,chest:[430,560,170,140],head:[510,330,150],hair:[510,330,75,170],cloth:[[300,120,220,120,7,5,.8,0],[250,560,140,130,3,3,1.2,1],[880,230,110,160,6,8,.9,2],[860,470,70,90,4,8,1.1,.6],[330,860,120,110,3,2,.9,2]],eyes:[479,259,130,90]},
 marit:{w:1008,h:984,s:.45,x:[-96,-24],y:52,lx:[330,404],waist:700,chest:[560,520,170,130],head:[470,290,150],hair:[470,280,110,230],cloth:[[180,180,220,180,8,7,.9,0],[130,560,150,150,9,6,1.2,1],[180,800,190,150,8,5,1,2],[880,740,140,190,8,5,1.1,.4],[260,330,150,60,6,5,1.4,1.4]],eyes:[372,214,150,90]}};
// the dolls: [width, height, head x, head y, head radius, chest y, eyes, size, x at 960, x at 1200, y]
const DOLL={leander:[557,900,285,319,125,464,[240,267,172,132],.56,18,62,44],lemuel:[731,900,401,156,164,325,[359,132,210,116],.53,-38,20,66],eppie:[812,900,271,459,125,599,[224,421,172,145],.56,-48,22,30],radek:[587,900,264,306,127,451,[217,263,175,153],.56,8,54,44],
 ogden:[854,730,304,146,149,316,[261,135,197,112],.60,-88,-22,104],lindy:[854,734,371,258,127,406,[324,209,179,155],.60,-120,-54,84],orso:[726,900,464,195,153,352,[409,143,208,140],.54,-20,26,60],quinta:[799,900,494,214,189,435,[429,186,254,180],.54,-40,16,60],oatie:[809,900,232,203,162,380,[174,151,221,185],.54,-40,16,60]};
/*RIG*/
for(const id in DOLL){const d=DOLL[id],[w,h,hx,hy,r,cy,ey,s,x0,x1,y]=d;HERO[id]={doll:1,w,h,s,x:[x0,x1],y,lx:[Math.max(300,x0+(hx+r)*s+34),Math.max(330,x1+(hx+r)*s+34)],waist:cy+r*1.0,chest:[hx,cy,r*1.1,r*.8],head:[hx,hy,r*1.15],hair:[hx,hy-r*.2,r*.95,r*1.5],cloth:[[hx-r*1.1,cy+r*1.5,r*.8,r*1.0,6,3,1.1,0],[hx+r*.9,cy+r*1.7,r*.8,r*.9,4,3,1.0,1.4],[hx+r*2.1,cy-r*.5,r*.9,r*1.6,3,6,.9,.6],[hx-r*1.9,cy-r*.3,r*.8,r*1.6,3,5,.85,2]],eyes:ey}}
// a hero without a rig: the own picture when there is one, else the dark painted shape of the role (the same as on the Heroes screen)
const SHADE={binder:430,caller:352,guard:467,healer:427,shooter:515,striker:483};
function shadeOf(id){
 const h=(P.C.data&&P.C.data.heroes[id])||{};let r=String(h.role||'').toLowerCase();if(!SHADE[r])r='striker';
 const own=P.has&&P.has('full',id),w=own?700:SHADE[r],k=own?900/660:1,s=own?.55:.76,X=Math.round;
 return{doll:1,file:own?'full_'+id+'.webp':'hr_r_'+r+'.webp',w,h:own?900:660,s,x:[X(166-w*s/2),X(216-w*s/2)],y:52,lx:[X(166+w*s*.42+16),X(216+w*s*.42+24)],waist:430*k,chest:[w*.5,330*k,130*k,100*k],head:[w*.52,170*k,150*k],hair:[w*.5,150*k,90*k,170*k],cloth:[[w*.15,520*k,130*k,150*k,7,3,1.05,0],[w*.85,520*k,120*k,140*k,5,3,.95,1.5]],eyes:null}}
// a hero with a new painting: the rig comes from the place of the head (HZ_ART.head: x, y, height of the head in parts; HZ_ART.fs: width, height, how much is cut off at the left and at the right)
function painted(id){
 const h=ART.head&&ART.head[id],z=ART.fs&&ART.fs[id];if(!h||!z||!(P.has&&P.has('full',id)))return null;const[w,H,cl,cr]=z,flip=cr>.03&&cr>cl+.02,hx=(flip?1-h[0]:h[0])*w,hy=h[1]*H,r=h[2]*H*.5,X=Math.round,L=flip?cr:cl,R=flip?cl:cr,s=clamp(56/r,.50,.62);
 let x0=196-hx*s,x1=292-hx*s;if(L>.03){x0=Math.min(x0,-8);x1=Math.min(x1,-8)}x1=Math.min(x1,Math.max(150-hx*s,512-w*s));x0=Math.min(x0,Math.max(140-hx*s,400-w*s));
 return{doll:1,paint:1,flip,soft:[0,R>.03?1:0],file:'full_'+id+'.webp',w,h:H,s,x:[X(x0),X(x1)],y:52,lx:[X(Math.max(300,x0+(hx+r)*s+30)),X(Math.max(330,x1+(hx+r)*s+30))],waist:Math.min(H*.8,hy+r*4),chest:[hx,hy+r*2.4,r*1.7,r*1.2],head:[hx,hy,r*1.25],hair:[hx,hy-r*.2,r*.95,r*1.7],cloth:[[hx-r*1.9,hy+r*4.4,r*1.5,r*1.7,6,3,1.1,0],[hx+r*1.9,hy+r*4.6,r*1.5,r*1.6,4,3,1.0,1.4],[hx+r*2.6,hy+r*1.4,r*1.1,r*1.7,3,5,.9,.6],[hx-r*2.6,hy+r*1.6,r*1.1,r*1.7,3,5,.85,2]],eyes:null}}
// a painting that ends at the edge of its paper: turned round when that edge can stand outside the screen, and else it runs out in small wisps, not in a straight line
function prep(p,cfg){
 if(!p||!cfg.flip&&!(cfg.soft&&(cfg.soft[0]||cfg.soft[1])))return p;const w=p.naturalWidth||p.width,h=p.naturalHeight||p.height,c=mk('canvas'),g=c.getContext('2d');c.width=w;c.height=h;g.save();if(cfg.flip){g.translate(w,0);g.scale(-1,1)}g.drawImage(p,0,0,w,h);g.restore();
 if(cfg.soft[0]||cfg.soft[1]){const mw=48,mh=66,m=mk('canvas'),q=m.getContext('2d'),D=q.createImageData(mw,mh),n=(x,y)=>{const v=Math.sin(x*127.1+y*311.7)*43758.5453;return v-Math.floor(v)},vn=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,U=u*u*(3-2*u),V=v*v*(3-2*v);return(n(a,b)*(1-U)+n(a+1,b)*U)*(1-V)+(n(a,b+1)*(1-U)+n(a+1,b+1)*U)*V};m.width=mw;m.height=mh;
  for(let y=0;y<mh;y++)for(let x=0;x<mw;x++){const N_=vn(x*.24,y*.30)*.65+vn(x*.55+9,y*.62+4)*.35,e=(d,on)=>on?clamp((d/(mw*.20)-.10-(N_-.5)*1.5)*1.7,0,1):1,a=e(x,cfg.soft[0])*e(mw-1-x,cfg.soft[1]);D.data[(y*mw+x)*4+3]=255*a*a*(3-2*a)}
  q.putImageData(D,0,0);g.globalCompositeOperation='destination-in';g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(m,0,0,w,h);P.free(m)}
 return c}
// lines for heroes who have none in the story file yet
const LINES={brisa:['The tide is good. The wind is late.','I count the boats every night.','You look rested. One of us should.'],otta:['Eat first. Save the world after.','I kept a plate warm for you. It is on the shield.'],teo:['If it hums, it works. If it sings, run.','Give me ten minutes and no questions.'],
 ilo:['Forty letters today. Two of them for you.','The wind is honest. It drops everybody.','No letter this time. I only wanted to come.'],marit:['One pull for hello. Two pulls for run.','Every rope ends in a bell or a mistake.'],leander:['Mind the step. This time there is a step.'],
 lemuel:['Good evening. I would have knocked, but you have no door.','I have a notice here. It can wait. It never could before.'],eppie:['Dear me, that chain screams like a gull.','I have oil for everything. Not for people, sadly.'],radek:['Was that a bell? It was a bell. I am calm.','I will sit through one whole dinner. Not this one.'],
 ogden:['THIS IS MY QUIET VOICE!','TELL ME A SECRET! I CAN KEEP IT! ALMOST!'],lindy:['Good morning! Yes, it is dark. That is where they keep the morning.','Four in the morning is a lovely time. Nobody argues.'],orso:['Put me on any rope. If I sneeze, do nothing.','I built that bathhouse twice. The second one is better.'],
 quinta:['The ceiling out here is so high!','I sent a memo to the sky. No answer yet.'],oatie:['Sorry. Did I bump the ship? I did. Sorry.','The big isle looks lonely. I will not touch it.'],none:['The harbour is quiet. That is a good sign, or a bad one.']};
const RAIL=[['party','Party','party'],['heroes','Heroes','heroes'],['bag','Bag','bag'],['forge','Forge','forge'],['shop','Shop','shop'],['journal','Journal','journal']];
const SND={sail:'bell',gather:'rope_creak',lantern:'lantern_glow',net:'net_splash',settings:'button',hero:'talk_blip_mid',map:'page',party:'step_wood',heroes:'coin',bag:'step_wood',forge:'hit_iron',shop:'coin',journal:'page',pennant:'focus',purse:'coin'};
const ZOOM={sail:1.30,lantern:1.16,net:1.12};
const UI=['rail','porthole','ribbon','tag','glint','crane','duty','lantern','net','gather','slate','wheel','pennant','coin','wick','float','party','heroes','bag','forge','shop','journal'];
const LATE=['mark','lamp_on','lamp_off','sign_ship','cl1','cl2','leaf_l','leaf_r','shade','c_party','c_heroes','c_bag','c_forge','c_shop','c_journal','c_lantern','c_net','c_gather'];
// ---------- looks: what the player bought or won for this screen (P.S.looks). What is worn stands in P.S.set: lb_lamp, lb_flag, lb_cat, lb_sky, lb_tune ('' = plain)
const LOOK={lamp:['Lamps',['','Plain','lb_lamp_on'],['lamp_green','Green','lb_lamp_green'],['lamp_rose','Rose','lb_lamp_rose']],flag:['Flag',['','Ship','lb_sign_ship'],['flag_sock','One sock','lb_sign_sock'],['flag_spoon','Spoon','lb_sign_spoon']],
 cat:['Cat',['','Plain','lb_cat'],['cat_scarf','Scarf','sh_cat_scarf'],['cat_crown','Tin crown','lb_crown']],sky:['Sky',['','The hour','lb_v_quay'],['scene_rain','Rain','sh_scene_rain'],['scene_dawn','Morning','sh_scene_dawn']],tune:['Tune',['','Harbour','lb_notes'],['tune_hum','Tibb hums','sh_tune_hum']]};
const own=k=>!!((P.S&&P.S.looks||{})[k]),mine=q=>LOOK[q].slice(2).map(a=>a[0]).filter(own),hammock=()=>{let n=0;for(let i=1;i<11;i++)n+=own('hammock_'+i)?1:0;return n};
function look(q){const L=mine(q),t=P.S.set||{},c=t['lb_'+q];if(!L.length)return'';if(c===undefined||L.length>(t['lb_'+q+'_n']||0))return Object.keys(P.S.looks).filter(k=>L.includes(k)).pop();return L.includes(c)?c:''}   // a new thing is put on at once
function wear(q,k){const t=P.S.set||(P.S.set={});t['lb_'+q]=k;t['lb_'+q+'_n']=mine(q).length;P.save()}
const CAT=['Mrrp.','The cat looks at you. You may go on.','This basket is a ship. The cat is the captain.','The cat was here first. Ask the cat.','Purr. Then no purr. You did it wrong.'],DING=['Ding.','Ding. That is all of it.','Ding. Still a bell.','Ding. Somewhere a cook looks up.','Ding. Edda counts them. That was a lot.'];
const NEWL={bell_ding:'A new bell hangs at the crane. Tap it.',cat_basket:'There is a basket on the quay. Somebody is in it.',cat_scarf:'The cat has a scarf now.',cat_crown:'The cat has a crown. It was only a question of time.',lamp_green:'The lamps burn green now.',lamp_rose:'The lamps burn rose now.',flag_sock:'A new flag. One sock.',flag_spoon:'A new flag. It is a spoon.',scene_rain:'It rains. You stay dry.',scene_dawn:'It is early morning now. All day.',tune_hum:'Somebody hums. She knows four notes.'};
const news=()=>{const n=P.S.seen||(P.S.seen={}),L=Object.keys(P.S.looks||{}).filter(k=>!n['lb_'+k]&&(NEWL[k]||/^hammock_/.test(k))&&P.S.looks[k]);for(const k of L)n['lb_'+k]=1;if(L.length)P.save();return L.pop()};
let S=null,lineNo=0,lastHero='',left=-1e9;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
function im(n,p,c){const e=new Image();e.decoding='async';e.draggable=false;e.alt='';e.src=P.url(n.indexOf('.')<0?N(n):n);if(c)e.className=c;if(p)p.appendChild(e);return e}
function at(e,x,y,w,h){const s=e.style;s.left=px(x);s.top=px(y);if(w!=null)s.width=px(w);if(h!=null)s.height=px(h);return e}

// ---------- what the rules say
function read(){
 const G=P.S,C=P.C,h=C.hints(G),L=C.mapList(G);let next=null,ch=L[0];
 for(const c of L)for(const s of c.stages)if(s.now&&s.open&&!s.soon){next=s;ch=c}
 if(!next)for(const c of L)if(c.stages.some(s=>s.cleared))ch=c;
 let again=null;if(!next)again=ch.stages.find(s=>s.cleared&&s.stars.filter(Boolean).length<3)||null;
 const done=ch.stages.filter(s=>s.cleared).length,after=(C.START&&C.START.opens)||{},ns=C.nextStep(G),lead=G.heroes[G.lead]?G.lead:(G.party.find(Boolean)||Object.keys(G.heroes)[0]);
 const dk=(G.set||{}).lb_hero,deck=dk&&G.heroes[dk]?dk:lead,names={};for(const c of L)for(const s of c.stages)names[s.id]=s.name;
 const is=id=>L.some(c=>c.stages.some(s=>s.id===id&&s.cleared));
 return {h,next,again,ch,done,stars:ch.stages.reduce((a,s)=>a+s.stars.filter(Boolean).length,0),open:{party:true,heroes:true,journal:true,bag:h.open.bag,forge:h.open.forge,shop:h.open.shop,gather:h.open.farm,lantern:h.open.lantern,net:h.open.net,duty:C.dutyOpen?!!C.dutyOpen(G):false},after:{duty:window.HZDUTY?HZDUTY.OPEN:'',bag:after.bag,forge:after.forge,shop:after.shop,gather:after.farm,lantern:after.lantern,net:after.net},names,ns,lead,deck,is,
  chain:!is('1-1')||is('1-9')?'whole':'cut',tight:is('1-9')}}
function marks(d){   // at most three small flames: first the useful step, then what waits longest
 const h=d.h,go={farm:'gather'}[d.ns.go]||d.ns.go,L=[go,'duty','lantern','net','party','heroes','forge','bag','shop','gather'],v={duty:P.C.dutyHint?P.C.dutyHint(P.S):0,lantern:h.lantern,net:h.net,party:h.party,heroes:h.heroes,forge:h.forge,bag:h.bag,shop:h.shop,gather:h.farm},o={};let n=0;
 for(const k of L)if(k!=='map'&&!o[k]&&(v[k]>0||k===go)&&d.open[k]!==false&&n<3){o[k]=1;n++}return o}
function homeLines(id){
 const src=window.HZCH1||window.CH1,G=P.S,L=[],own=k=>!!G.heroes[k],is=S?S.d.is:()=>false,np=G.party.filter(Boolean).length;
 if(src&&src.home)for(const q of src.home){if(q.who!==id.toUpperCase())continue;const c=q.if||{};if(c.done&&!is(c.done)||c.not_done&&is(c.not_done)||c.hero&&!own(c.hero)||c.party&&np<c.party||c.away_days&&!((P.away||G.awayDays||0)>=c.away_days))continue;if(c.away_days)L.unshift(q.t);else L.push(q.t)}
 const A=L.length?L:LINES[id]||LINES.none;if(S&&(S.light==='day'||S.light==='dawn')){const F=q=>q.filter(t=>!/night|evening|is dark/i.test(t)),B=F(A);if(B.length)return B;const D=F(LINES[id]||[]);if(D.length)return D}return A}
// a hero with a voice: every second line is one that they say aloud. The words on the screen are the words that you hear
let hail=-1e9;function lines(id,first){const A=homeLines(id),v=window.HZVoice;if(!v||!v.has(id)||!S)return A;const B=v.home(id,S.light,k=>!!P.S.heroes[k]);if(!B.length)return A;const L=[];for(let i=0;i<Math.max(A.length,B.length);i++){L.push(B[i%B.length]);L.push(A[i%A.length])}
 if(first&&performance.now()-hail>18e5){const g=v.greet(id,S.light);if(g){hail=performance.now();L.unshift(g)}}return L}
function speak(id,t,o){const d=window.HZVoice?HZVoice.text(id,t):0;o=o||{};if(d)o.ms=Math.max(o.ms||4600,d*1000+700);say(t,o);return d}
const nameOf=id=>{const h=P.C.data&&P.C.data.heroes[id];return h?h.name.split(' ')[0]:id};

// ---------- the big hero: one picture on a grid that moves a little (WebGL). Without WebGL: a still picture that breathes
// One canvas with WebGL goes from main screen to main screen: a new one each time would stay in the memory of Safari
let KEEP=null;
function Hero(box,cfg,id,light){
 const c=KEEP&&!KEEP.gl.isContextLost()?KEEP.c:mk('canvas','lb-hc');KEEP=null;c.style.cssText='';box.appendChild(c);
 const o={c,cfg,id,kick:0,blink:1.6,lk:[0,0],lt:[0,0],lw:3.5,ok:false},NX=22,NY=22,tex=[];let gl=null,prog,la,um,ur,ug,pics=[];
 const file=cfg.file||(cfg.doll||!cfg.eyes||!HERO[id]?'full_'+id+'.webp':N('h_'+id)),eye=cfg.eyes?N('e_'+id):null;
 o.place=(k,oy,sc)=>{const x=(cfg.x[0]+(cfg.x[1]-cfg.x[0])*k)*sc,y=cfg.y+oy-(sc-1)*430,w=cfg.w*cfg.s*sc,h=cfg.h*cfg.s*sc,q=P.U*(window.devicePixelRatio||1),f=Math.min(1,cfg.s*sc*q);at(c,x,y,w,h);const W=Math.max(2,Math.round(cfg.w*f)),H=Math.max(2,Math.round(cfg.h*f));if(c.width!==W||c.height!==H){c.width=W;c.height=H}o.x=x;if(o.img)at(o.img,x,y,w,h)};
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x};
 function init(){
  try{gl=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,powerPreference:'low-power'})}catch(e){}
  if(!gl)return still();
  prog=gl.createProgram();const SH=[];
  gl.attachShader(prog,SH[0]=sh(gl.VERTEX_SHADER,'attribute vec2 p;attribute vec2 t;varying vec2 v;varying float y;void main(){v=t;y=p.y;gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}'));
  gl.attachShader(prog,SH[1]=sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 v;varying float y;uniform sampler2D s;uniform float a;uniform vec3 m;uniform vec4 r;void main(){vec4 c=texture2D(s,v);vec3 q=c.rgb*m*(1.05-.24*y*y);float k=c.a*(1.-texture2D(s,v+vec2(r.a,-r.a*.7)).a);q+=r.rgb*k*(c.a-q*.6);gl_FragColor=vec4(min(q,vec3(c.a)),c.a)*a;}'));
  gl.bindAttribLocation(prog,0,'p');gl.bindAttribLocation(prog,1,'t');gl.linkProgram(prog);gl.useProgram(prog);for(const s of SH)gl.deleteShader(s);la=gl.getUniformLocation(prog,'a');um=gl.getUniformLocation(prog,'m');ur=gl.getUniformLocation(prog,'r');gl.uniform3fv(um,light.m);
  pics.forEach((p,i)=>{if(!p)return;const x=tex[i]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,p);
   for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)});
  o.g=[grid(0,0,cfg.w,cfg.h,NX,NY),pics[1]?grid(cfg.eyes[0],cfg.eyes[1],cfg.eyes[2],cfg.eyes[3],4,4):null];
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);o.ok=true;box.classList.add('in')}
 const G=(x,y,cx,cy,rx,ry)=>{x=(x-cx)/rx;y=(y-cy)/ry;return Math.exp(-(x*x+y*y))};
 function grid(x0,y0,w,h,nx,ny){   // flat lists: this runs 30 times a second on cheap phones
  const n=(nx+1)*(ny+1),m=cfg.cloth.length,Pn=new Float32Array(n*2),T=new Float32Array(n*2),B=new Float32Array(n*2),W=new Float32Array(n*(4+m)),I=[];let i=0,a,b;
  for(b=0;b<=ny;b++)for(a=0;a<=nx;a++,i++){const X=x0+w*a/nx,Y=y0+h*b/ny,z=i*(4+m);T[i*2]=a/nx;T[i*2+1]=b/ny;B[i*2]=X;B[i*2+1]=Y;let q=clamp((cfg.waist-Y)/(cfg.waist-cfg.chest[1]),0,1);W[z]=q*q*(3-2*q);W[z+1]=G(X,Y,cfg.chest[0],cfg.chest[1],cfg.chest[2],cfg.chest[3]);W[z+2]=G(X,Y,cfg.head[0],cfg.head[1],cfg.head[2],cfg.head[2]);const d=Math.hypot(X-cfg.hair[0],Y-cfg.hair[1]);W[z+3]=clamp((d-cfg.hair[2])/60,0,1)*G(X,Y,cfg.hair[0],cfg.hair[1]-20,cfg.hair[3],cfg.hair[3]*.8);cfg.cloth.forEach((c,j)=>{const g=G(X,Y,c[0],c[1],c[2],c[3]);W[z+4+j]=g<.012?0:g})}
  for(b=0;b<ny;b++)for(a=0;a<nx;a++){i=b*(nx+1)+a;I.push(i,i+1,i+nx+1,i+1,i+nx+2,i+nx+1)}
  const g={P:Pn,B,W,N:n,n:I.length,p:gl.createBuffer(),t:gl.createBuffer(),i:gl.createBuffer()};
  gl.bindBuffer(gl.ARRAY_BUFFER,g.p);gl.bufferData(gl.ARRAY_BUFFER,Pn,gl.DYNAMIC_DRAW);gl.bindBuffer(gl.ARRAY_BUFFER,g.t);gl.bufferData(gl.ARRAY_BUFFER,T,gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,g.i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);return g}
 function move(g,t,A){
  const br=(Math.sin(t*1.45)+.25*Math.sin(t*2.9))*A,k=o.kick,kk=Math.sin(k*Math.PI*2.2)*k,hd=(Math.sin(t*.62)*3.2+Math.sin(t*.37+1)*2)*A,lx=o.lk[0]*15*A,ly=o.lk[1]*9*A,gu=Math.max(0,Math.sin(t*.47-.6)*Math.sin(t*.19+.4)),cl=cfg.cloth,m=cl.length,z=4+m,am=A*(1+2.2*k)*(.78+.30*Math.sin(t*.41)+1.15*gu*gu),B=g.B,W=g.W,Q=g.P,up=(4.2*br+5)*A,sx=(Math.sin(t*.5)*3.4+o.lk[0]*4)*A+kk*9,iw=1/cfg.w,ih=1/cfg.h;
  for(let i=0,b=0,w=0;i<g.N;i++,b+=2,w+=z){const X=B[b],Y=B[b+1];let x=X,y=Y;const w0=W[w],w1=W[w+1],w2=W[w+2],w3=W[w+3];
   if(w0){y+=w0*(kk*5-up);x+=w0*sx}if(w1>.01)x+=w1*br*(X-cfg.chest[0])*.016;if(w2>.01){x+=w2*(hd+lx+kk*7);y+=w2*((X-cfg.head[0])*(.0075*hd+.0028*lx)+ly+kk*5)}
   if(w3>.01){x+=w3*Math.sin(t*1.7+Y*.028+X*.012)*4.6*am;y+=w3*Math.cos(t*1.35+X*.03)*2.2*am}
   for(let j=0;j<m;j++){const q=W[w+4+j];if(!q)continue;const c=cl[j];x+=q*Math.sin(t*c[6]+c[7]+(X+Y)*.006)*c[4]*am;y+=q*Math.cos(t*c[6]*.83+c[7]+X*.008)*c[5]*am}
   Q[b]=x*iw;Q[b+1]=y*ih}}
 function put(g,i,al){gl.bindTexture(gl.TEXTURE_2D,tex[i]);gl.uniform1f(la,al);const e=i?0:cfg.doll?light.k*1.05:light.k*.55;gl.uniform4f(ur,light.r[0]*e,light.r[1]*e,light.r[2]*e,cfg.doll?.012:.007);gl.bindBuffer(gl.ARRAY_BUFFER,g.p);gl.bufferSubData(gl.ARRAY_BUFFER,0,g.P);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ARRAY_BUFFER,g.t);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,g.i);gl.drawElements(gl.TRIANGLES,g.n,gl.UNSIGNED_SHORT,0)}
 o.see=(x,y,ms)=>{if(!o.ok)return;const a=c.offsetLeft+cfg.head[0]*c.offsetWidth/cfg.w,b=c.offsetTop+cfg.head[1]*c.offsetHeight/cfg.h;o.lt=[clamp((x-a)/260,-1,1),clamp((y-b)/260,-1,1)];o.lw=ms||2.4;if(Math.abs(o.lt[0]-o.lk[0])>.9)o.blink=Math.min(o.blink,.04)};
 o.draw=(t,dt,less)=>{o.kick=Math.max(0,o.kick-dt*1.5);if((o.lw-=dt)<0){const q=Math.random();o.lt=q<.5?[0,0]:[Math.random()*1.5-.6,Math.random()*.9-.4];o.lw=q<.5?3+Math.random()*4:1.4+Math.random()*1.6}const e=1-Math.exp(-dt*5.5);o.lk[0]+=(o.lt[0]-o.lk[0])*e;o.lk[1]+=(o.lt[1]-o.lk[1])*e;o.blink-=dt;let bl=0;if(o.blink<0){bl=o.blink>-.05?.6:o.blink>-.15?1:o.blink>-.20?.5:0;if(o.blink<-.2)o.blink=Math.random()<.2?.18:2.4+Math.random()*3.4}
  gl.viewport(0,0,c.width,c.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);const A=less?.35:1;move(o.g[0],t,A);put(o.g[0],0,1);if(bl>0&&o.g[1]&&tex[1]){move(o.g[1],t,A);put(o.g[1],1,bl)}};
 function still(){o.ok=false;if(!pics[0])return;o.img=pics[0].getContext?pics[0]:pics[0].cloneNode();o.img.className='lb-still';box.appendChild(o.img);c.style.display='none';box.classList.add('in');if(S)lay()}
 o.ready=P.load([file,eye]).then(()=>{if(o.dead)return;pics=[prep(P.img[file],cfg),eye&&P.img[eye]];if(!pics[0])return shape();try{init()}catch(e){still()}});
 function shape(){c.style.display='none';o.img=mk('div','lb-shape',box,'<svg viewBox="0 0 300 420"><defs><linearGradient id="lbs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2f6e"/><stop offset="1" stop-color="#120c28"/></linearGradient></defs><path d="M168 12c-52-4-88 34-92 86-2 24-10 38-24 52 10 4 18 5 26 4C40 178 14 250 4 420h292c-6-150-30-232-76-264 10-2 16-6 22-12-14-12-16-30-18-48-4-46-22-80-56-84z" fill="url(#lbs)"/><path d="M160 40c-34 0-52 30-50 66 2 30 20 50 42 54 26 4 48-20 50-56 2-36-14-62-42-64z" fill="#0c0820"/><path d="M168 12c34 4 52 38 56 84 2 18 4 36 18 48-6 6-12 10-22 12 46 32 70 114 76 264" fill="none" stroke="#ffc46a" stroke-width="4" opacity=".85"/></svg>');box.classList.add('in');if(S)lay()}
 // a phone can take the graphics memory away while the game waits in the background. When it does not give it back soon, the still picture comes
 let late=0;const slow=()=>{if(o.dead||o.ok)return;if(document.hidden)late=setTimeout(slow,1500);else still()},lost=e=>{e.preventDefault();o.ok=false;clearTimeout(late);late=setTimeout(slow,1500)},again=()=>{clearTimeout(late);if(o.dead)return;if(o.img){o.img.remove();o.img=null;c.style.display=''}try{init();if(S)lay()}catch(e){still()}};c.addEventListener('webglcontextlost',lost);c.addEventListener('webglcontextrestored',again);
 o.end=()=>{if(o.dead)return;o.dead=1;o.ok=false;clearTimeout(late);c.removeEventListener('webglcontextlost',lost);c.removeEventListener('webglcontextrestored',again);c.remove();P.free(c);
  if(gl&&!gl.isContextLost()){for(const x of tex)if(x)gl.deleteTexture(x);for(const g of o.g||[])if(g)for(const b of[g.p,g.t,g.i])gl.deleteBuffer(b);gl.deleteProgram(prog);if(!KEEP)KEEP={c,gl};else{const x=gl.getExtension('WEBGL_lose_context');if(x)x.loseContext()}}
  if(pics[0]&&pics[0].getContext)P.free(pics[0]);pics=[];if(o.img)o.img.remove()};
 return o}

// ---------- the party: pixel figures in whole-number size, coloured once by the light of the scene, drawn only when a picture changes
const SPOT={1:[[.50,1]],2:[[.38,1],[.74,0]],3:[[.52,1],[.86,0],[.20,0]],4:[[.55,1],[.88,0],[.30,0],[.08,1]]};
function Party(box,light){
 const c=mk('canvas','lb-pc',box),g=c.getContext('2d'),o={c,f:[],w:430,h:330,act:5},shp=im('shade');let k=2,W,H,u=1,sig='';
 shp.onload=()=>{sig=''};
 function lit(p){const w=p.naturalWidth,h=p.naturalHeight,a=mk('canvas'),b=mk('canvas');a.width=b.width=w;a.height=b.height=h;const x=a.getContext('2d'),y=b.getContext('2d'),l=v=>'rgb('+v.map(q=>Math.round(clamp(q,0,1)*255)).join()+')';
  x.drawImage(p,0,0);x.globalCompositeOperation='multiply';x.fillStyle=l(light.m);x.fillRect(0,0,w,h);x.globalCompositeOperation='destination-in';x.drawImage(p,0,0);
  y.drawImage(p,0,0);y.globalCompositeOperation='source-in';y.fillStyle=l(light.r);y.fillRect(0,0,w,h);y.globalCompositeOperation='destination-out';y.drawImage(p,-1,0);
  x.globalCompositeOperation='source-atop';x.globalAlpha=.62*light.k/.7;x.drawImage(b,0,0);P.free(b);return a}
 o.end=()=>{for(const f of o.f){P.free(f.p);f.p=null}};
 o.set=(ids,lead)=>{const L=[lead,...ids.filter(q=>q&&q!==lead)].filter(q=>q&&(q!==lead||ids.includes(q))).slice(0,4);if(L.join()===o.key)return;o.key=L.join();o.end();o.f=L.map((id,i)=>{const A=ART.atlas&&ART.atlas[id];if(!A)return null;const f={id,A:A.moves,i,m:'idle',t:i*.37,j:0},n='a_'+id+'.webp';P.load([n]).then(()=>{if(P.img[n]&&S&&o.f.includes(f)){f.p=lit(P.img[n]);sig=''}});return f}).filter(Boolean);o.n=L.length;sig=''};
 o.place=(x,y,w,sc)=>{o.w=w+60;o.sc=sc;at(c,x-60,y,o.w,o.h);const q=P.U*(window.devicePixelRatio||1);u=q;if(q<1.4)u=q*2;k=Math.max(1,Math.round(1.5*sc*u));W=c.width=Math.round(o.w*u);H=c.height=Math.round(o.h*u);sig=''};
 o.foot=f=>{const s=SPOT[o.n][f.i];return[Math.round((90+s[0]*(o.w-150))*u),Math.round((s[1]?o.h-24:o.h-84)*u)]};
 o.hit=(x,y)=>{let b=null;const L=c.offsetLeft,T=c.offsetTop;for(const f of o.f){const p=o.foot(f),X=(x-L)*u-p[0],Y=(y-T)*u-p[1];if(Math.abs(X)<32*k&&Y>-96*k&&Y<8*k&&(!b||SPOT[o.n][f.i][1]))b=f}return b};
 o.play=(f,m)=>{const q=f.A[m];if(q){f.m=m;f.t=0}};
 o.draw=(dt,less)=>{
  o.act-=dt;if(o.act<0&&!less){o.act=9+Math.random()*3;const a=o.f[Math.random()*o.f.length|0];if(a&&a.m==='idle')o.play(a,Math.random()<.5?'attack':'skill')}
  let z='';for(const f of o.f){f.t+=dt;let q=f.A[f.m],n=q.length-4,j=Math.floor(f.t*q[0]*(f.m==='idle'?.85:.8));if(f.m!=='idle'&&j>=n){f.m='idle';f.t=0;j=0;q=f.A.idle;n=q.length-4}f.b=q[4+j%n];if(f.j>0)f.j=Math.max(0,f.j-dt*2.4);f.y=f.j?Math.round(Math.sin(Math.PI*(1-f.j))*20):0;z+=f.m+(j%n)+','+f.y+(f.p?1:0)+';'}
  if(z===sig)return;sig=z;g.clearRect(0,0,W,H);
  for(const f of o.f.slice().sort((a,b)=>SPOT[o.n][a.i][1]-SPOT[o.n][b.i][1]||a.i-b.i)){const p=o.foot(f);
   if(shp.complete&&shp.naturalWidth){g.imageSmoothingEnabled=true;g.globalAlpha=(1-f.y/60)*light.s;g.drawImage(shp,p[0]-100*k,p[1]-10.5*k,122.7*k,40*k);g.globalAlpha=1}
   if(!f.p)continue;g.imageSmoothingEnabled=false;const b=f.b;g.drawImage(f.p,b[0],b[1],b[2],b[3],p[0]+b[4]*k,p[1]+(b[5]-f.y)*k,b[2]*k,b[3]*k)}};
 return o}

// ---------- build
function build(root,d,light){
 const s={root,d,light,L:LIGHT[light],t:0,px:0,tx:0,B:{},Ls:[]},R=s.r=mk('div','lb lb-'+light+(d.tight?' lb-tight':''),root),cam=s.cam=mk('div','lb-cam',R);
 const layer=(n,dp,dr,sec)=>{const l=mk('div','lb-l lb-'+n,cam);s.Ls.push([l,dp]);const q=mk('div','lb-dr',l);q.style.setProperty('--d',dr+'px');q.style.animationDuration=sec+'s';return q};
 s.sky=layer('sky',1.2,.8,17);s.iSky=im('sky_'+light,s.sky);if(light!=='night')s.rays=im('rays',s.sky,'lb-rays');else{s.st=mk('div','lb-stars',s.sky);for(let i=0;i<9;i++){const e=mk('i','',s.st);e.style.cssText='left:'+(44+i*6.1%54)+'%;top:'+(3+(i*37)%30)+'%;animation-delay:'+(-i*.9)+'s'}}
 s.isl=layer('isl',2,1.6,15);s.i2=im('i2_'+light,s.isl);s.i1=im('i1_'+light,s.isl);
 if(light!=='night')[[24,0,1],[40,-17,.7],[12,-29,.55]].forEach(a=>{const g=mk('div','lb-gu',s.isl,'<svg viewBox="0 0 40 16"><path d="M1 3 C9 1 15 5 20 11 C25 5 31 1 39 3 C31 5 25 9 20 15 C15 9 9 5 1 3Z" fill="#fffaf0"/></svg>');g.style.cssText='top:'+(60+a[0]*2.6)+'px;animation-delay:'+a[1]+'s;width:'+22*a[2]+'px';g.firstChild.style.animationDuration=(.42+a[2]*.2)+'s'});
 s.town=layer('town',3,2.2,16);s.iTown=im('town_'+light,s.town);s.win=mk('div','lb-win',s.town);
 s.lamps=mk('div','lb-lamps',s.town);
 s.fog=layer('fog',4.5,9,19);s.sea=mk('div','lb-sea',s.fog);for(let i=0;i<2;i++)mk('i','',s.sea).style.backgroundImage='url('+P.url(N('sea_'+light))+')';s.iFog=im('fog_'+light,s.fog);
 s.quay=layer('quay',6,3.4,14);s.iQuay=im('quay_'+light,s.quay);s.th=mk('div','lb-th',s.quay);s.party=Party(s.quay,s.L);s.wet=mk('div','lb-wet',cam);
 mk('div','lb-l lb-vig',cam);
 s.hl=layer('hero',9,4.6,14);
 s.front=layer('front',15,7,13);s.f1=im('leaf_r',s.front);s.f2=im('leaf_l',s.front);
 for(let i=0;i<10;i++){const e=mk('i','lb-du',s.front),z=(.7+Math.random())*3.2;e.style.cssText='left:'+(30+Math.random()*66)+'%;top:'+(34+Math.random()*52)+'%;animation-delay:'+(-Math.random()*11)+'s;animation-duration:'+(9+Math.random()*7)+'s;width:'+z+'px;height:'+z+'px'}
 const ui=s.ui=mk('div','lb-ui',cam);
 const btn=(k,c,lab)=>{const b=mk('button','lb-b '+c,ui);b.type='button';b.setAttribute('aria-label',lab);b.dataset.k=k;b.a=mk('div','lb-a',b);s.B[k]=b;return b};
 const mark=(b,x,y)=>{const m=b.mk=mk('div','lb-mk',b.a);m.style.left=x;m.style.top=y;im('mark',m)},label=(b,t)=>{b.lab=mk('div','lb-t lb-lab',b.a,t)};
 const cov=(b,p,n)=>{b.cov=()=>{b.cov=null;const e=im('c_'+n,null,'lb-p lb-c');p.insertBefore(e,p.firstChild)}};
 s.wet2=mk('div','lb-wet2',cam);cam.insertBefore(s.wet2,ui);btn('hero','lb-ht','Hero');
 let b=btn('pennant','lb-pen','Hero'),wv=mk('div','lb-wv',b.a);im('pennant',wv,'lb-p');s.nm=mk('div','lb-t lb-n1',wv);s.lv=mk('div','lb-t lb-n2',wv);s.sign=mk('div','lb-sign',wv);s.xp=mk('i','',mk('div','lb-xp',wv));
 b=btn('swap','lb-swp','Choose who stands here');mk('i','',b.a,'<svg viewBox="0 0 30 30"><path d="M6 11h15l-4.5-4.6M24 19H9l4.5 4.6" fill="none" stroke="#1b1030" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 11h15l-4.5-4.6M24 19H9l4.5 4.6" fill="none" stroke="#ffe9b0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>');
 b=btn('purse','lb-pur','Money');s.c=[['coin','coins'],['wick','wicks'],['float','floats']].map(a=>{im(a[0],b.a);return[a[1],mk('b','',b.a),null]});
 b=btn('settings','lb-whl','Settings');im('wheel',b.a,'lb-p');
 s.crane=mk('div','lb-crane',ui);for(let i=0;i<3;i++)im('crane',mk('div','',s.crane));
 b=btn('bell','lb-bell','Bell');im('sh_bell_ding.webp',b.a,'lb-p');b.hidden=true;
 b=btn('looks','lb-loo','Looks');s.li=mk('div','lb-li',b.a);label(b,'Looks');b.hidden=true;
 b=btn('duty','lb-dut','Duties');let dw=mk('div','lb-sw',b.a);mk('i','lb-str',dw);im('duty',dw,'lb-p');label(b,'Duties');mark(b,'80%','30%');
 b=btn('net','lb-net','Net');let sw=mk('div','lb-sw',b.a);im('net',sw,'lb-p');cov(b,sw,'net');mk('div','lb-gl',sw);label(b,'Net');mark(b,'78%','26%');
 b=btn('lantern','lb-lan','Lantern');sw=mk('div','lb-sw',b.a);mk('div','lb-fl lb-f0',sw);im('lantern',sw,'lb-p');cov(b,sw,'lantern');mk('div','lb-fl',sw);label(b,'Lantern');mark(b,'82%','26%');
 b=btn('gather','lb-gat','Material stages');im('gather',b.a,'lb-p');cov(b,b.a,'gather');label(b,'Gather');mark(b,'82%','2%');
 b=btn('sail','lb-sail','Set sail');mk('div','lb-dk',b.a);mk('div','lb-halo',b.a);s.view=mk('div','lb-view',b.a);im('porthole',b.a,'lb-p');im('glint',b.a,'lb-gn');{const q=mk('div','lb-tag',b.a);im('tag',q);s.tag=mk('b','',q)}const rb=mk('div','lb-rib',b.a);im('ribbon',rb);s.rt=mk('div','lb-rt',rb);
 b=btn('map','lb-map','Map');im('slate',b.a,'lb-p');s.sl=mk('div','lb-in',b.a);
 const rs=mk('div','lb-rs',ui),rail=s.rail=mk('div','lb-rail',ui);s.rs=rs;im('rail',rail);im('rail',rail,'lb-r2');
 for(const a of RAIL){b=btn(a[0],'lb-r',a[1]);b.style.setProperty('--i',RAIL.indexOf(a));im(a[2],b.a,'lb-p');cov(b,b.a,a[2]);label(b,a[1]);mark(b,'76%','0')}
 s.line=mk('div','lb-line',ui);s.sp=mk('div','lb-sp',R);
 s.glow=mk('div','lb-l lb-glow',R);
 return s}

// ---------- lay out in units
function lay(){
 const s=S;if(!s)return;const W=P.UW,H=P.UH,oy=H-540,k=clamp((W-960)/240,0,1),R=s.r,L=(a,b)=>a+(b-a)*k,sl=P.safe.l,sr=P.safe.r,st=P.safe.t,z=Math.max(1,H/540);
 const sc=Math.max((W+22)/1260,H/540,1),SW=1260*sc,X=SW-W<30?(W-SW)/2:clamp(L(-190,-32)*sc,W-SW+11,-11),qy=H-375*sc,mr=L(22,40)+sr,ml=L(22,40)+sl;s.k=k;
 R.style.setProperty('--mr',px(mr));R.style.setProperty('--ml',px(ml));R.style.setProperty('--st',px(st));
 at(s.iSky,X,0,SW,540*sc+1);at(s.iTown,X,0,SW,380*sc);at(s.iFog,X-20,205*sc,SW+40,150*sc);at(s.iQuay,X,qy,SW,375*sc);at(s.sea,-34,206*sc,W+68,qy+135*sc-206*sc);[...s.sea.children].forEach((e,i)=>at(e,i?-240:0,(i?22:0)*sc,(W+990)/2,105));if(s.rays)at(s.rays,X+458*sc,-38*sc,215*sc);
 const ix=W*.715-6*k,iy=L(60,58)*z;at(s.i1,ix-98,iy-10,122*Math.min(z,1.12));at(s.i2,W*L(.500,.53),L(26,22)*z,46);
 // the chain with its nine lamps goes from the bell tower to the great isle
 const tx=X+566*sc,cw=ix-44-tx;at(s.lamps,tx,iy+10,Math.max(170,cw),60);s.lw=Math.max(170,cw);
 at(s.win,X,0,SW/4,95*sc);
 at(s.f1,W-140,H-150,190);at(s.f2,-46,H-150,150);
 s.q=[X,qy,sc];s.party.place(W*L(.345,.385)+sl*.4,H-396-22-30*(z-1),L(384,470),z);
 if(s.hero){s.hero.place(k,oy,1+(z-1)*(s.hero.cfg.doll?.2:.55));const q=s.hero.cfg;at(s.B.hero,Math.max(0,s.hero.x+(q.head[0]-(q.doll?170:190))*q.s*1),70+oy*.6,Math.min(300,(q.doll?340:420)*q.s+70),360);s.line.style.left=px(L(q.lx[0],q.lx[1])+sl*.3);s.line.style.top=px(128+oy*.55)}
 const ra=L(20,44)+sl,rw=Math.min(L(650,856)+sl,W-mr-286),step=(rw-ra-L(24,34))/6;at(s.rail,0,H-76,rw,76);{const g=Math.max(0,mr-40),c=s.crane.children,f=(e,x,w,l,iw)=>{at(e,x,0,w,97);at(e.firstChild,l,0,iw,96.2)};f(c[0],0,260,0,330);f(c[1],259,g?g+2:0,-.40*(g+2)/.075,(g+2)/.075);f(c[2],259+g,71,-259,330)}   // the beam grows to the edge of the screen beside a notch or on a very wide phone
s.rs.style.width=px((rw+30)/4);RAIL.forEach((a,i)=>{const b=s.B[a[0]];b.style.left=px(ra+i*step);b.style.width=px(step-9)});
 dress();lamps()}
// the great hammock grows with each part: ropes, then the net, the cloth, the pillows, the place for the cat
function net(n){const r=(d,c)=>`<path d="${d}" fill="none" stroke="#2c1626" stroke-width="5.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c||'#c9935a'}" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 1.6"/>`;let o='',i;const Y=(x,k)=>8+(1-Math.pow((x-134)/134,2))*k,L=Math.min(4,n),K=[44,56,68,80];
 if(n>=7){let a='',b='';for(let x=34;x<=234;x+=10){a+=(a?'L':'M')+x+' '+(Y(x,43)-3).toFixed(1);b='L'+x+' '+(Y(x,78)).toFixed(1)+b}o+=`<path d="${a}${b}Z" fill="#a8323c" stroke="#2c1626" stroke-width="2.4"/>`;for(const k of[53,66]){let d='';for(let x=34;x<=234;x+=10)d+=(d?'L':'M')+x+' '+Y(x,k).toFixed(1);o+=`<path d="${d}" fill="none" stroke="#f0c878" stroke-width="3.4"/>`}}
 for(i=0;i<L;i++){let d='';for(let x=0;x<=268;x+=12)d+=(d?'L':'M')+x+' '+Y(x,K[i]).toFixed(1);o+=r(d)}
 if(n>=5){const st=n>=6?17:34;for(let x=49;x<=219;x+=st){if(n<7)o+=r(`M${x} ${Y(x,44).toFixed(1)}L${x+(x<134?5:x>134?-5:0)} ${Y(x,L>3?80:56).toFixed(1)}`,'#b27f49')}}
 if(n>=8)o+=`<ellipse cx="72" cy="${Y(72,43)-7}" rx="22" ry="10" transform="rotate(14 72 40)" fill="url(#lbp)" stroke="#5a3a2a" stroke-width="1.8"/>`;if(n>=9)o+=`<ellipse cx="190" cy="${Y(190,43)-5}" rx="20" ry="8" transform="rotate(-14 190 40)" fill="url(#lbq)" stroke="#1c2c5a" stroke-width="1.8"/><circle cx="190" cy="${Y(190,43)-7}" r="3.4" fill="#ffd873"/>`;
 if(n>=10)for(let x=44;x<=224;x+=12)o+=`<path d="M${x} ${Y(x,80).toFixed(1)}v9" stroke="#f0c878" stroke-width="3" stroke-linecap="round"/>`;
 return `<svg viewBox="0 0 268 104"><defs><radialGradient id="lbp" cx=".6" cy=".25" r=".8"><stop offset="0" stop-color="#fff6de"/><stop offset=".55" stop-color="#ead4a8"/><stop offset="1" stop-color="#a87c56"/></radialGradient><radialGradient id="lbq" cx=".6" cy=".25" r=".8"><stop offset="0" stop-color="#9cc8f4"/><stop offset=".55" stop-color="#4a7fc8"/><stop offset="1" stop-color="#253f80"/></radialGradient></defs>${o}</svg>`}
// put the looks where they belong. Posts of the quay in picture units: 427, 700 and 842
function dress(){
 const s=S,b=s.th,[X,Y,z]=s.q,cat=look('cat'),fl=look('flag'),sky=look('sky'),la=look('lamp'),tu=look('tune'),h=hammock(),key=[cat,fl,sky,la,tu,h,own('cat_basket'),own('bell_ding'),own('tune_hum'),Object.keys(LOOK).map(q=>mine(q).length)].join()+[X,Y,z].map(Math.round)+s.k.toFixed(2);if(s.dk===key)return;const first=s.dk===undefined;s.dk=key;s.pr=[];b.innerHTML='';
 const put=(k,cl,x,y,w,hh)=>{const e=mk('div','lb-o '+cl,b);at(e,x,y,w,hh);if(k)s.pr.push({k,e,x,y,w,h:hh});return e};
 if(h){const e=put('hammock','lb-ham',X+429*z,Y+74*z,268*z,104*z);e.innerHTML=net(h)}
 if(fl){const w=92*z,one=X+842*z>P.UW-P.safe.r-190,e=put('flag','lb-flg',(one?X+712*z:X+842*z)-w*.891,Y+(one?80:66)*z-w*.978,w,w);im(fl,e)}
 if(own('cat_basket')){const w=100*z,x=(s.k>.5?X+(738+33*s.k)*z:Math.min(X+(738+33*s.k)*z,s.party.c.offsetLeft+110+.57*(s.party.w-150)))-w/2,e=put('cat','lb-cat',x,Y+140*z-w,w,w);im(cat?'cat_'+cat.slice(4):'cat',e);im('cat_e',e,'lb-ey')}
 else if(cat){const w=36*z,e=put('nail','lb-nail',X+846*z,Y+84*z,w,w);im(cat==='cat_crown'?'crown':'sh_cat_scarf.webp',e)}
 if(own('tune_hum')){const w=40*z,e=put('tune','lb-cup'+(tu?' on':''),X+696*z-w/2,Y+75*z-w*.74,w,w*.74);im('cup',e);if(tu)for(let i=0;i<2;i++)im('notes',e,'lb-no'+i)}
 s.B.bell.hidden=!own('bell_ding');const L=Object.keys(LOOK).filter(q=>mine(q).length);s.B.looks.hidden=!L.length;if(L.length){s.li.innerHTML='';const n=Object.keys(P.S.looks).filter(k=>L.some(q=>mine(q).includes(k))).pop(),a=[].concat(...L.map(q=>LOOK[q].slice(2))).find(a=>a[0]===n);im(a[2]+'.webp',s.li)}
 s.sign.innerHTML='';if(fl)im('sign_'+fl.slice(5),s.sign);const c=s.r.classList;c.toggle('lb-gr',la==='lamp_green');c.toggle('lb-ro',la==='lamp_rose');c.toggle('lb-dy',!!fl);rain(sky==='scene_rain');
 air();if(!first&&s.lp2)panel(1)}
// rain: two sheets of drawn lines that slide along their own direction
function rain(on){const s=S;s.r.classList.toggle('lb-rn',on);if(!on||s.rn){if(!on&&s.rn){s.wet.innerHTML=s.wet2.innerHTML='';s.rn=0}return}s.rn=1;
 const T=(n,l,w,a)=>{const c=mk('canvas'),W=c.width=256,H=c.height=256,g=c.getContext('2d');g.lineCap='round';for(let i=0;i<n;i++){const x=(i*97.3+Math.random()*30)%W,y=Math.random()*H,q=l*(.6+Math.random()*.7),o=a*(.5+Math.random()*.5);for(const d of[0,-H]){const m=g.createLinearGradient(0,y+d,0,y+d+q);m.addColorStop(0,'rgba(214,230,255,0)');m.addColorStop(1,'rgba(226,238,255,'+o+')');g.strokeStyle=m;g.lineWidth=w;g.beginPath();g.moveTo(x,y+d);g.lineTo(x,y+d+q);g.stroke()}}return 'url('+c.toDataURL()+')'};
 mk('i','lb-r1',s.wet).style.backgroundImage=T(46,46,1.3,.62);let h='';for(let i=0;i<14;i++)h+=`<b style="left:${(34+i*37.7%58).toFixed(1)}%;top:${(62+i*23.9%24).toFixed(1)}%;animation-delay:${(-i*.13).toFixed(2)}s"></b>`;s.wet.insertAdjacentHTML('beforeend',h);mk('i','lb-r3',s.wet2).style.backgroundImage=T(11,96,2,.5)}
// the hum and the sound of the rain: two small files, only here, as loud as the settings say
const AU={},OWN={};function air(){const s=S,q=P.S.set||{},m=q.music===undefined?1:+q.music,n=q.sound===undefined?1:+q.sound,X=window.SFX,want={hum:s&&look('tune')?m*.6:0,rain:s&&look('sky')==='scene_rain'?n*.42:0};
 for(const k in want){let a=AU[k];if(want[k]>0){if(!a){a=AU[k]=new Audio(P.url('lb_'+k+'.mp3'));a.loop=true}const l=clamp(want[k],0,1);a.volume=l;if(Math.abs(a.volume-l)>.02){if(X&&X.loop){OWN[k]=1;X.loop(a.src,l)}continue}if(a.paused&&!document.hidden){const r=a.play();if(r&&r.catch)r.catch(()=>0)}}else if(OWN[k]){OWN[k]=0;X.loop(a.src,0)}else if(a&&!a.paused)a.pause()}
 if(s){const t=want.hum>0||look('tune')?'off':'lobby';if(s.mu!==t){s.mu=t;let ok;try{ok=X&&X.music(t)}catch(e){}if(ok===false&&t!=='off')P.music('calm')}}}
const hush=()=>{for(const k in AU)if(OWN[k]){OWN[k]=0;SFX.loop(AU[k].src,0)}else AU[k].pause()};
// the small board with everything that can be changed. The scene beside it changes at once
function panel(on){
 const s=S;if(s.lp2){s.lp2.remove();s.lp2=null}s.r.classList.toggle('lb-pan',!!on);if(!on)return;const e=s.lp2=mk('div','lb-lp frame',s.ui.parentNode),L=Object.keys(LOOK).filter(q=>mine(q).length);e.style.left=getComputedStyle(s.r).getPropertyValue('--ml');e.style.top=px(92);
 e.innerHTML=`<div class="lb-lh"><b>Looks</b><span>Yours for ever</span><button class="lb-lx" aria-label="Close"><svg width="22" height="22" viewBox="0 0 22 22"><path d="M4 4L18 18M18 4L4 18" stroke="#120d28" stroke-width="7" stroke-linecap="round"/><path d="M4 4L18 18M18 4L4 18" stroke="#ffe9b0" stroke-width="3.6" stroke-linecap="round"/></svg></button></div>`;
 for(const q of L){const w=look(q),a=LOOK[q].slice(1).filter((x,i)=>!i||own(x[0])),r=mk('div','lb-lr',e,`<div><b>${LOOK[q][0]}</b><small>${a.find(x=>x[0]===w)[1]}</small></div>`);
  for(const x of a){const b=mk('button','lb-lo'+(x[0]===w?' on':''),r);b.type='button';b.dataset.look=x[0]||'plain_'+q;b.setAttribute('aria-label',LOOK[q][0]+': '+x[1]);im(x[2]+'.webp',b);P.tap(b,()=>{if(x[0]===w)return;put(q,x[0])},{sound:'button'})}}
 P.tap(e.querySelector('.lb-lx'),()=>panel(0),{sound:'tap'})}
// who stands on the deck: the leader of the party, or any hero of the player. Big paintings first, then the strongest
function choose(){
 const s=S,G=P.S,now=(G.set||{}).lb_hero||'',D=P.C.data&&P.C.data.heroes||{},ti={SSR:0,SR:1,S:2},big=i=>HERO[i]&&!HERO[i].doll||ART.head&&ART.head[i]?0:1,L=Object.keys(G.heroes).filter(i=>D[i]).sort((a,b)=>big(a)-big(b)||(ti[D[a].tier]||0)-(ti[D[b].tier]||0)||(G.heroes[b].lv||1)-(G.heroes[a].lv||1));
 panel(0);s.r.classList.add('lb-pan');const e=s.lp2=mk('div','lb-lp lb-who frame',s.ui.parentNode);e.style.left=getComputedStyle(s.r).getPropertyValue('--ml');e.style.top=px(92);e.style.height=px(P.UH-92-88);
 e.innerHTML=`<div class="lb-lh"><b>On the deck</b><span></span><button class="lb-lx" aria-label="Close"><svg width="22" height="22" viewBox="0 0 22 22"><path d="M4 4L18 18M18 4L4 18" stroke="#120d28" stroke-width="7" stroke-linecap="round"/><path d="M4 4L18 18M18 4L4 18" stroke="#ffe9b0" stroke-width="3.6" stroke-linecap="round"/></svg></button></div><div class="lb-wl scroll"></div>`;
 const l=e.querySelector('.lb-wl'),add=(id,face,name,on)=>{const b=mk('button','lb-wh'+(on?' on':'')+(face&&D[face]?' '+D[face].tier.toLowerCase():''),l);b.type='button';b.dataset.id=id||'leader';b.setAttribute('aria-label',name);const q=mk('i','',b);if(P.has('face',face))q.style.backgroundImage='url('+P.url('face_'+face+'.webp')+')';else{q.style.backgroundImage='url('+P.url('p_'+face+'.webp')+')'}mk('b','',b).textContent=name;
  P.tap(b,()=>{const t=G.set||(G.set={});if((t.lb_hero||'')===id)return void panel(0);t.lb_hero=id;P.save();P.snd('page');panel(0);apply();const T=lines(s.d.deck);lineNo=1;setTimeout(()=>{if(S===s)speak(s.d.deck,T[0])},450)},{sound:'button'})};
 add('',s.d.lead,'Leader',!now);for(const i of L)add(i,i,nameOf(i),now===i);
 P.tap(e.querySelector('.lb-lx'),()=>panel(0),{sound:'tap'})}
function put(q,k){const s=S,was=pick({});wear(q,k);if(q==='lamp')P.snd('lantern_glow');if(pick({})!==was&&!s.arg)return void P.swap('lobby',{looks:1});dress();lamps()}
// a finger on a thing of the quay
function poke(o){const s=S,k=o.k;o.e.classList.remove('go');void o.e.offsetWidth;o.e.classList.add('go');
 if(k==='cat'){P.snd('talk_blip_high',{rate:1.5});say(CAT[(s.ci=(s.ci===undefined?(Math.random()*CAT.length)|0:s.ci+1))%CAT.length],{who:'Cat'})}
 else if(k==='nail'){P.snd('page');say('It waits for a cat. The cat waits for a basket.')}
 else if(k==='hammock'){const n=hammock();P.snd('rope_creak');say(n>9?'Ready. The whole party fits. The cat fits twice.':n>6?'Almost a hammock. Do not jump.':`${n} of 10 parts. Nobody sits on it yet.`)}
 else if(k==='flag'){const L=mine('flag'),n=L[(L.indexOf(look('flag'))+1)%L.length];P.snd('page');if(L.length>1)put('flag',n);say(n==='flag_spoon'?'Otta says that it is the only serious flag.':'One sock. Dermot looks for the other one.')}
 else if(k==='tune'){const on=!look('tune');P.snd('button');put('tune',on?'tune_hum':'');say(on?'Five notes. She knows four.':'The harbour plays again.')}
 else if(k==='lamps'){const L=[''].concat(mine('lamp')),n=L[(L.indexOf(look('lamp'))+1)%L.length];put('lamp',n);say(n?n==='lamp_green'?'Green. Everybody looks a little ill.':'Rose. Even Edda looks kind.':'Plain lamps. Also good.')}}
function lamps(){
 const s=S,b=s.lamps,d=s.d,n=d.ch.stages.length,la=look('lamp'),on=la?la:'lamp_on',key=d.chain+d.done+n+Math.round(s.lw)+la;if(s.lk===key)return;s.lk=key;const w=s.lw,ch=w*184/780,whole=d.chain==='whole';b.innerHTML='';
 // height of the chain at x (0..1), measured in the picture: two ends high, the middle low
 const Y=x=>whole?(ch*(.18+2.35*x*(1-x)-.06*x)):4+38*x*(1-x)*1.15;
 if(whole){at(im('chain_whole',b,'lb-ch'),0,0,w)}else{const e=mk('div','lb-ch2',b);at(e,0,-6,w);im('chain_cut',e);mk('div','lb-wire',b,'<svg viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0 2 Q50 23 100 1" fill="none" stroke="#2a1a2c" stroke-width="1.8" vector-effect="non-scaling-stroke"/></svg>')}
 d.ch.stages.forEach((q,i)=>{const x=.075+.85*i/(n-1),e=mk('span',q.cleared?'lit':'',b);e.style.left=px(x*w);e.style.top=px(Y(x)+(whole?1:-1));im(q.cleared?on:'lamp_off',e);if(q.cleared)e.style.animationDelay=i*.07+'s'})}
// chalk drawing of the way: nine stages, done = full, next = ring in gold
function route(d){const L=d.ch.stages,n=L.length;let now='',o='<svg viewBox="0 0 176 22" class="lb-way"><path pathLength="1" d="M8 13 Q30 5 48 12 T88 12 T128 11 T168 12"/>';L.forEach((s,i)=>{const x=8+160*i/(n-1),y=12+[1,-3,-1,1,0,-1,-1,0,0][i%9],r=s.kind==='boss'?6.2:s.kind==='mini'?5:3.9;if(s.now&&!s.cleared)now=`<i class="lb-now" style="left:${(52+x*.784-9).toFixed(1)}px;bottom:${(4+(22-y)*24/22-9).toFixed(1)}px"></i>`;o+=s.now&&!s.cleared?`<circle class="on" cx="${x}" cy="${y}" r="${r-.4}"/>`:`<circle class="${s.cleared?'do':'no'}" cx="${x}" cy="${y}" r="${r}"/>`});return o+'</svg>'+now}

// ---------- data on the screen
function roll(c,to){const from=c[2]==null?to:c[2];c[2]=to;if(from===to){c[1].textContent=P.fmt(to);return}const t0=performance.now(),f=()=>{if(c[2]!==to||!S)return;const q=Math.min(1,(performance.now()-t0)/500);c[1].textContent=P.fmt(from+(to-from)*(1-Math.pow(1-q,3)));if(q<1)requestAnimationFrame(f)};f()}
const PLACE={'1-1':'quay','1-2':'quay','1-7':'cave','1-8':'cave','1-9':'cave'};
function apply(){
 const s=S,d=s.d=read(),G=P.S,H=G.heroes[d.deck]||{},hi=(()=>{try{return P.C.heroInfo(G,d.deck)||{}}catch(e){return{}}})();
 s.nm.textContent=nameOf(d.deck);s.lv.textContent='Level '+(H.lv||1);s.xp.style.transform='scaleX('+clamp((H.xp||0)/(hi.need||1)||0,0,1).toFixed(3)+')';s.B.pennant.setAttribute('aria-label',nameOf(d.deck)+', level '+(H.lv||1));
 s.c.forEach(c=>roll(c,G[c[0]]||0));
 const M=marks(d);for(const k in s.B){const b=s.B[k];if(b.mk)b.mk.classList.toggle('on',!!M[k]);const shut=d.open[k]===false;if(shut!==!!b.shut){b.shut=shut;b.classList.toggle('shut',shut);if(shut&&b.cov)b.cov();if(b.lab){const n=b.lab.dataset.n||(b.lab.dataset.n=b.lab.textContent);b.lab.innerHTML=shut?`${n}<small>after ${d.after[k]}</small>`:n}}}
 const to=d.next||d.again;s.B.sail.classList.toggle('done',!d.next);s.tag.innerHTML=d.next?d.next.id:d.again?`${d.again.id}<i>${[0,1,2].map(i=>`<svg viewBox="0 0 24 24"><path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5L7 14.3l-5.3-5 7.2-.9z" fill="${d.again.stars[i]?'#ffd24a':'#4c0c14'}" stroke="${d.again.stars[i]?'#7a3d06':'#e9b8a0'}" stroke-width="1.8"/></svg>`).join('')}</i>`:'Map';s.tag.classList.toggle('st',!d.next&&!!d.again);s.B.sail.setAttribute('aria-label','Set sail'+(to?', '+to.id:''));s.rt.innerHTML=[...'Set sail'].map((c,i)=>`<i style="transform:translateY(${(-.42*Math.pow(i-3.5,2)+3).toFixed(1)}px) rotate(${((3.5-i)*1.5).toFixed(1)}deg)">${c===' '?'&nbsp;':c}</i>`).join('');
 const v=to?PLACE[to.id]||(+to.id.split('-')[0]<3?'field':'quay'):'quay';if(s.vk!==v){s.vk=v;s.view.innerHTML='';im('v_'+v,s.view,'lb-vp');if(v!=='cave'){im('cl1',s.view,'lb-cl').style.top=v==='quay'?'62%':'74%';im('cl2',s.view,'lb-cl lb-cl2').style.top='78%'}mk('div','lb-sh',s.view)}
 s.sl.innerHTML=`<svg class="lb-mi" viewBox="0 0 46 40"><path pathLength="1" d="M4 9 L16 4 L30 9 L42 4 L42 31 L30 36 L16 31 L4 36 Z M16 4 L16 31 M30 9 L30 36"/><path pathLength="1" class="x" d="M20 18 l6 6 m0 -6 l-6 6"/></svg><em>Map</em><b>${P.esc(to?to.name:d.ch.name)}</b>${route(d)}`;{const q=s.sl.querySelector('b');let z=19.5;while(q.scrollWidth>q.clientWidth&&z>16)q.style.fontSize=(z-=.5)+'px';if(q.scrollWidth>q.clientWidth)q.classList.add('lb-2l'),q.style.fontSize='';q.style.right='6px'}
 s.party.set(G.party,d.lead);
 if(s.hid!==d.deck){if(s.hero)s.hero.end();s.hid=d.deck;s.hl.classList.remove('in');const id=d.deck,h=HERO[id];s.hero=Hero(s.hl,h&&!h.doll?h:painted(id)||h||shadeOf(id),id,s.L)}
 s.B.swap.hidden=Object.keys(G.heroes).length<2;
 lay()}
function say(t,o){const s=S;if(!s)return;o=o||{};clearTimeout(s.lt);s.line.innerHTML=(o.who?`<b>${P.esc(o.who)}</b> `:'')+P.esc(t);s.line.classList.toggle('go',!!o.go);s.go=o.go||null;s.line.classList.add('on');s.lt=setTimeout(()=>{if(S===s){s.line.classList.remove('on');s.go=null;if(o.then)s.lt=setTimeout(o.then,900)}},o.ms||4600)}
// things that opened since the last visit (the app keeps them as seen.news_*): the sailcloth comes off before your eyes
function fresh(){const s=S,n=P.S.seen||{},L=Object.keys(n).filter(k=>/^news_/.test(k)&&n[k]).map(k=>({farm:'gather'}[k.slice(5)]||k.slice(5)));
 L.forEach((k,i)=>{const b=s.B[k];if(!b||b.shut||!b.cov||s.less)return;b.cov();b.classList.add('lb-new');setTimeout(()=>{if(S!==s)return;b.classList.add('lb-off');P.snd(i?'page':'rope_creak');setTimeout(()=>b.classList.remove('lb-new','lb-off'),900)},1000+i*260)});return L.length}
// after the first words: one useful step, if there is one. The thing itself lights up at the same time
function hint(){const s=S;if(!s)return;const n=s.d.ns;if(!n||n.go==='map'||s.hinted)return;const k={farm:'gather'}[n.go]||n.go,b=s.B[k];if(!b||b.shut)return;s.hinted=1;b.classList.add('lb-call');setTimeout(()=>b.classList.remove('lb-call'),6400);say(n.text,{go:k,ms:6200})}

// ---------- touch
const OPEN={
 sail(){const n=S.d.next||S.d.again;return n?['party',{stage:n.id}]:['map',{}]},map(){return['map',{chapter:S.d.ch.number}]},pennant(){return['heroes',{id:S.d.deck}]},
 gather(){return['gather',{}]}};
function go(k,b){
 const s=S;if(s.busy)return;const [n,a]=OPEN[k]?OPEN[k]():[k,{}],z=ZOOM[k];s.busy=1;
 const run=()=>{if(S!==s)return;Promise.resolve(P.open(n,a)).then(ok=>{if(S===s){s.busy=0;s.cam.style.transform='';s.glow.style.opacity=0}})};
 if(!z||s.less)return void setTimeout(run,b.classList.contains('lb-r')?70:0);
 s.r.style.setProperty('--ox',px(b.offsetLeft+b.offsetWidth/2));s.r.style.setProperty('--oy',px(b.offsetTop+b.offsetHeight*.45));s.cam.style.transform='scale('+z+')';if(k==='sail')s.glow.style.opacity=1;setTimeout(run,210)}
function press(k,b){
 const s=S;
 if(b.shut){P.snd('rope_creak');b.classList.remove('lb-no');void b.offsetWidth;b.classList.add('lb-no');const a=s.d.after[k],n={gather:'The material stages open',net:'The Net opens',lantern:'The Lantern opens',bag:'The Bag opens',forge:'The Forge opens',shop:'The Shop opens'}[k]||'This opens';say(a?`${n} after ${a}, ${s.d.names[a]||''}.`:'This is not open yet.');return}
 if(k==='hero'){const L=lines(s.d.deck),spoke=speak(s.d.deck,L[lineNo++%L.length]);if(s.hero){s.hero.kick=1;s.hero.blink=Math.min(s.hero.blink,.35)}const f=s.party.f.find(q=>q.id===s.d.deck);if(f&&!f.j)f.j=1;if(!spoke)P.snd(SND.hero);return}
 if(k==='bell'){const n=s.dn=(s.dn||0)+1;P.snd('star_1',{rate:.8});P.snd('bell',{gain:.5});b.classList.remove('go');void b.offsetWidth;b.classList.add('go');say(DING[Math.min(DING.length-1,n>11?4:n>6?3:n>3?2:n>1?1:0)],{ms:2200});return}
 if(k==='looks'){P.snd('page');panel(1);return}
 if(k==='swap'){P.snd('page');choose();return}
 if(k==='purse'){P.snd(SND.purse);say('Coins pay for work and goods. Wicks light the Lantern. Floats throw the Net.',{ms:5600});return}
 P.snd(SND[k]||'tap');if(k==='sail')P.snd('door');if(b.classList.contains('lb-r')){b.classList.remove('lb-hop');void b.offsetWidth;b.classList.add('lb-hop')}
 go(k,b)}
function wire(){
 const s=S,R=s.r;let dn=null;const up=()=>{if(dn&&dn.b)dn.b.classList.remove('dn');if(dn)clearTimeout(dn.h);const d=dn;dn=null;return d};
 R.addEventListener('pointerdown',e=>{if(S!==s||dn)return;if(s.lp2){if(!e.target.closest('.lb-lp'))panel(0);return}air();const b=e.target.closest&&e.target.closest('.lb-b'),p=P.local(e);dn={b,x:p.x,y:p.y,id:e.pointerId};s.tx=(p.x/P.UW-.5)*2;
  if(R.classList.contains('quiet')){dn.q=1;return}if(b)b.classList.add('dn');s.sp.classList.remove('go');s.sp.style.left=px(p.x);s.sp.style.top=px(p.y);void s.sp.offsetWidth;s.sp.classList.add('go');if(s.hero&&s.hero.see)s.hero.see(p.x,p.y);
  if(!b||b.dataset.k==='hero')dn.h=setTimeout(()=>{if(!dn||S!==s)return;dn.held=1;if(b){b.classList.remove('dn');P.snd('page');P.open('party',{})}else{R.classList.add('quiet');P.snd('focus')}},520)});
 R.addEventListener('pointermove',e=>{const p=P.local(e);if(dn&&e.pointerId===dn.id){s.tx=(p.x/P.UW-.5)*2;if(Math.abs(p.x-dn.x)+Math.abs(p.y-dn.y)>26){if(dn.b)dn.b.classList.remove('dn');clearTimeout(dn.h);dn.far=1}}else if(e.pointerType==='mouse')s.tx=(p.x/P.UW-.5)*2});
 R.addEventListener('pointerup',e=>{if(!dn||e.pointerId!==dn.id)return;const d=up();if(e.pointerType!=='mouse')s.tx=0;if(d.held||d.far)return;
  if(d.q){R.classList.remove('quiet');return}
  if(!d.b||d.b.dataset.k==='hero'){if(s.go&&s.line.classList.contains('on')){const l=s.line;if(d.x>l.offsetLeft-20&&d.x<l.offsetLeft+l.offsetWidth+20&&d.y>l.offsetTop-20&&d.y<l.offsetTop+l.offsetHeight+20){const k=s.go;return press(k,s.B[k])}}
   const f=s.party.hit(d.x,d.y);if(f){const n=performance.now();if(f.last&&n-f.last<1100){s.busy=1;P.snd('page');P.open('heroes',{id:f.id}).then(()=>{if(S===s)s.busy=0});return}f.last=n;f.j=1;P.snd('step_stone');const L=lines(f.id);speak(f.id,L[(f.li=(f.li||0)+1)%L.length],{who:nameOf(f.id)});return}
   const o=s.pr.find(o=>d.x>o.x-6&&d.x<o.x+o.w+6&&d.y>o.y-8&&d.y<o.y+o.h+4)||mine('lamp').length&&(l=>d.x>l.offsetLeft&&d.x<l.offsetLeft+l.offsetWidth&&d.y>l.offsetTop-12&&d.y<l.offsetTop+62)(s.lamps)&&{k:'lamps',e:s.lamps};if(o)return poke(o)}
  if(d.b)press(d.b.dataset.k,d.b)});
 R.addEventListener('pointercancel',up);
 R.addEventListener('click',e=>{if(e.detail===0){const b=e.target.closest('.lb-b');if(b)press(b.dataset.k,b)}})}   // keyboard and screen reader

function frame(now){
 const s=S;if(!s)return;if(Math.abs((s.less?0:s.tx)-s.px)>.01)s.raf=requestAnimationFrame(frame);else s.to=setTimeout(()=>{s.raf=requestAnimationFrame(frame)},20);const dt=Math.min(.1,(now-(s.now||now))/1000);s.now=now;s.t+=dt;s.fa=(s.fa||.03)+(dt-(s.fa||.03))*.06;if(!s.less&&s.t>2.5&&s.fa>.066){s.less=true;s.r.classList.add('less')}s.ac=(s.ac||0)+dt;
 s.px+=((s.less?0:s.tx)-s.px)*Math.min(1,dt*4);if(Math.abs(s.px-(s.lp==null?9:s.lp))>.003){s.lp=s.px;for(const l of s.Ls)l[0].style.transform='translate3d('+(-s.px*l[1]*.42).toFixed(2)+'px,0,0)'}
 if(s.ac>(s.less?.06:.026)){if(s.hero&&s.hero.ok)s.hero.draw(s.t,s.ac,s.less);s.party.draw(s.ac,s.less);s.ac=0}}

const pick=a=>LIGHT[a&&a.light]?a.light:LIGHT[window.HZ_LIGHT]?window.HZ_LIGHT:look('sky')==='scene_dawn'?'dawn':lightNow();
P.screen('lobby',{
 need(a){const l=pick(a);return['sky_','town_','quay_'].map(n=>N(n+l)).concat(['rail','porthole','ribbon'].map(N))},
 open(el,a){
  end();const l=pick(a);S=build(el,read(),l);const s=S;s.arg=!!(a&&LIGHT[a.light]);s.less=!!(P.S.set&&(P.S.set.less||P.S.set.calm))||!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);s.r.classList.toggle('less',s.less);if(performance.now()-left>15000)s.ui.classList.add('lb-show');
  apply();const nw=fresh();wire();if(window.HZVoice)HZVoice.ready([s.d.deck]);s.off=P.onSize(()=>{if(S===s)lay()});s.vis=()=>{if(S===s){s.r.classList.toggle('pause',document.hidden);document.hidden?hush():air()}};document.addEventListener('visibilitychange',s.vis);
  P.load(UI.map(N)).then(()=>{if(S===s){s.ui.classList.add('in');P.load(LATE.map(N))}});
  s.raf=requestAnimationFrame(frame);
  s.t1=setTimeout(()=>{if(S!==s)return;const k=news();if(k){const o=s.pr.find(o=>o.k===k.split('_')[0]);if(o)o.e.classList.add('go');if(k==='bell_ding')s.B.bell.classList.add('go');return say(NEWL[k]||`The great hammock: ${hammock()} of 10 parts.`,{ms:5600,go:mine(k.split('_')[0].replace('scene','sky')).length>1?'looks':null,then:hint})}const h0=hail,L=lines(s.d.deck,1);if(hail!==h0){lastHero=s.d.deck;lineNo=0}else if(lastHero!==s.d.deck){lastHero=s.d.deck;lineNo=(Math.random()*L.length)|0}speak(s.d.deck,L[lineNo++%L.length],{then:hint})},nw?nw>1?6500:5500:900);if(a&&a.looks){clearTimeout(s.t1);s.ui.classList.add('in');panel(1)}   // after the news of the app

  air()},
 update(){if(S)apply()},
 back(){if(S&&S.lp2){panel(0);return true}if(S&&S.r.classList.contains('quiet'))S.r.classList.remove('quiet');return true},
 close(){if(P.current()==='lobby')return;end()}
});
function end(){const s=S;if(!s)return;S=null;hush();if(s.mu==='off'&&window.SFX)try{SFX.music('lobby')}catch(e){}left=performance.now();cancelAnimationFrame(s.raf);clearTimeout(s.to);clearTimeout(s.lt);clearTimeout(s.t1);if(s.off)s.off();document.removeEventListener('visibilitychange',s.vis);s.party.end();if(s.hero){const h=s.hero;setTimeout(()=>h.end(),260);h.ok=false}}
window.HZLobby={look,wear,lights:Object.keys(LIGHT),state:()=>S,heroes:HERO};
})();
