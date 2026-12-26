// Horizons: the picture of the fight, seen from the side. One canvas with whole game dots, the browser makes it as large as the screen.
// The picture is always VH game dots high (480 near, 540, 600 far). The camera moves left and right only.
// The view only reads the state of the engine. A missing picture, move or effect never stops the page.
(function(){
'use strict';
// T = width of a tile on the ground, TZ = one unit of height (the figures were drawn for 32), both in game pixels
const T=40,TZ=32,KY=.66,TY=T*KY,TAU=Math.PI*2;
const ART=window.HZ_ART||{atlas:{},places:{},eyes:{},fx:null};
const D={atlas:{},eyes:ART.eyes||{},fx:ART.fx};
for(const k in ART.atlas){const a=ART.atlas[k],m={};for(const n in a.moves){const q=a.moves[n],o={fps:q[0],loop:!!q[1],frames:q.slice(4).map(f=>({x:f[0],y:f[1],w:f[2],h:f[3],ox:f[4],oy:f[5]}))};if(q[2]!=null)o.hit_frame=q[2];Object.assign(o,q[3]||{});m[n]=o}D.atlas[k]={faces:a.faces,stand:a.stand,attacks:a.attacks,body:a.body,doll:a.doll,moves:m}}
const url=n=>(window.HZ_FILES&&window.HZ_FILES[n])||'a/'+n;
const IMG={},V={url,IMG,D};
// colour of each Force; the heroes of the first team have their own
const FC={Wind:'rgb(79,227,220)',Storm:'rgb(120,150,255)',Ember:'rgb(255,140,52)',Echo:'rgb(214,150,255)',Frost:'rgb(150,226,255)',Iron:'rgb(214,206,190)',Ink:'rgb(170,110,240)'};V.FC=FC;
const FORCE={brisa:'rgb(79,227,220)',teo:'rgb(86,150,255)',otta:'rgb(255,140,52)',ilo:'rgb(134,226,120)'};
V.force=(id,f)=>{if(!FORCE[id])FORCE[id]=FC[f]||'rgb(200,190,255)'};
const KIND={snagling:'snagling',rivet_crab:'crab',crab:'crab',hookgull:'gull',gull:'gull',winchhand:'winchhand',winch_king:'king',king:'king',eleven_hats:'hats',merrigo:'merrigo',leander:'leander'};V.KIND=KIND;
const LOW='rgb(22,16,42)';
let cv,cx,Z=2,DW=1920,DH=1080,VW=960,VH=540,dpr=2,cssW=960,cssH=540;
let ox=0,oy=0;                       // camera corner in device pixels
const BACK=276;                      // row of the stage pictures where the ground begins (world y 0)
const cam={x:0,y:0,set:false,look:null,t:0};
let gl,g2,gDirty=false,al,a2,aDirty=false;    // two small layers in game pixels: ground and air
let clock=0;                         // seconds that the picture has seen, stops with the fight
let real=0;

// ---------- loading. Pictures come when a stage needs them and stay
function load(n){if(IMG[n])return Promise.resolve(1);return new Promise(r=>{const i=new Image();i.onload=()=>{const d=i.decode?i.decode().catch(()=>0):Promise.resolve();d.then(()=>{IMG[n]=i;r(1)})};i.onerror=()=>{r(0)};i.src=url(n)})}
// a picture that somebody wants to draw now: it is asked for once and is there a moment later. V.art = the same for a list, before a fight
const ASK={},want=n=>IMG[n]||ASK[n]?ASK[n]:ASK[n]=load(n).then(()=>{delete ASK[n]});V.art=L=>Promise.all([...new Set(L)].map(load));
// the effects in true pixels live in fx2.js; a page that does not name it gets it from here
const HERE=(document.currentScript&&document.currentScript.src)||'';let fx2P=null,seen=[];
function fx2(){if(window.HZFX2)return Promise.resolve();if(fx2P)return fx2P;if(!/view\w*\.js/.test(HERE))return Promise.resolve();return fx2P=new Promise(r=>{const s=document.createElement('script');s.src=HERE.replace(/view\w*\.js/,'fx2.js');s.onload=s.onerror=()=>r();document.head.appendChild(s)})}
V.base=()=>fx2().then(()=>load('fx_s.webp')).then(()=>{if(!S.party)small()});
// figures: ids of heroes and enemies. place: name of the stage pictures, look: morning, gold ...
V.need=function(ids,place,look,boss,on){const L=[...new Set(ids)].map(k=>KIND[k]||k).filter(k=>D.atlas[k]).map(k=>'a_'+k+'.webp'),p=ART.places[place];L.push('fx_s.webp');
 if(p){for(const k in p.layers){if(k==='ground_boss'&&!boss||k==='ground'&&boss&&p.layers.ground_boss)continue;if(k.startsWith('sky')){const q=p.looks&&p.looks[look]&&p.looks[look].sky||'sky';if(k!==q&&!(boss&&NEXT[place]&&p.looks[NEXT[place]]&&k===p.looks[NEXT[place]].sky))continue}L.push(p.layers[k][0]+'.webp')}const lq=p.looks&&p.looks[look]||{};for(const k in lq.over||{})L.push(lq.over[k][0]+'.webp');for(const q of(boss&&p.anim_boss||[]).concat(p.anim,lq.anim||[]))L.push(q.f+'.webp')}
 seen=[...new Set(seen.concat(ids))].slice(-24);let n=0;const N=L.length+1,up=()=>{n++;on&&on(n/N)};return Promise.all(L.map(f=>load(f).then(up)).concat(fx2().then(()=>window.HZFX2&&HZFX2.need(ids)).then(()=>window.HZULT&&(HZULT.init(V),HZULT.need(ids))).then(up))).then(()=>{if(!S.party)small();for(const k of ids)atlas(KIND[k]||k)})};
// big pictures of other places go out of the memory
V.drop=function(place){for(const k in IMG)if(k.startsWith('st_')&&!k.startsWith('st_'+place+'_')){delete IMG[k]}bare()};
// layers that were painted for the light of one stage: made empty, because Safari would keep them for long
function bare(){const o=STAGE,s=new Set();STAGE=null;if(!o)return;for(const L of[o.L,o.L2||{},o.old||{}])for(const k in L)s.add(L[k].im);for(const k in o.A||{})s.add(o.A[k]);for(const c of s)if(c&&c.getContext)c.width=c.height=0}
// after a fight: let the pictures of the stage and the figures go (page.js calls it)
V.free=()=>{if(window.HZULT)HZULT.free();for(const k in IMG)if(/^(st|a)_|^things/.test(k))delete IMG[k];for(const k in ATL)delete ATL[k];bare();R.length=0;ghosts.length=0;G=null};
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);const x=c.getContext('2d');if(f)f(x,w,h);return c};

// ---------- small ready-made pictures
const ATL={},SH=[];let S={};
function atlas(k){const a=D.atlas[k],im=IMG['a_'+k+'.webp'];if(!im||ATL[k])return ATL[k];const i0=a.moves.idle.frames[0];return ATL[k]={im,id:k,moves:a.moves,faces:a.faces||1,h:a.body?a.body[1]:-i0.oy,w:a.body?a.body[0]:i0.w,stand:a.stand,attacks:a.attacks||null,tint:{}}}
// one frame in one colour (white flash, red hurt, blue glow): painted when it is needed for the first time
const TC={white:'#fffaf0',glow:'rgb(150,255,250)',hurt:'rgb(255,66,60)',dead:'#120c26',warn:'#ff4a3c',mark:'#ffffff',lamp:'rgb(96,196,255)'};
function tinted(A,f,c){const m=A.tint[c]||(A.tint[c]=new Map());let q=m.get(f);if(!q){q=mk(f.w,f.h,x=>{x.drawImage(A.im,f.x,f.y,f.w,f.h,0,0,f.w,f.h);x.globalCompositeOperation='source-in';x.fillStyle=TC[c];x.fillRect(0,0,f.w,f.h)});m.set(f,q)}return q}
function shape(A,c,f,X,Y,face){const im=tinted(A,f,c),w=f.w*Z,h=f.h*Z;if(face<0){cx.setTransform(-1,0,0,1,X,0);cx.drawImage(im,f.ox*Z,Y+f.oy*Z,w,h);cx.setTransform(1,0,0,1,0,0)}else cx.drawImage(im,X+f.ox*Z,Y+f.oy*Z,w,h)}
function small(){
 const ring=(rx,ry,col,wd,dash,x,c)=>{x.strokeStyle=col;x.lineWidth=wd;if(dash)x.setLineDash(dash);x.beginPath();x.ellipse(c,c*ry/rx+2,rx,ry,0,0,TAU);x.stroke()};
 const hard=c=>{const x=c.getContext('2d');let d;try{d=x.getImageData(0,0,c.width,c.height)}catch(e){return c}for(let i=3;i<d.data.length;i+=4){const v=d.data[i];d.data[i]=v<70?0:v>150?255:v}x.putImageData(d,0,0);return c};
 S.party=[0,1,2,3].map(k=>hard(mk(56,28,x=>{x.lineDashOffset=-k*7;ring(25,11,'rgba(126,228,232,.9)',2,[16,12],x,28)})));
 S.lead=hard(mk(84,42,x=>{x.strokeStyle='#ffd254';x.lineWidth=3;x.beginPath();x.ellipse(42,20,31,13,0,0,TAU);x.stroke();x.strokeStyle='rgba(255,214,92,.75)';x.lineWidth=1.2;x.beginPath();x.ellipse(42,20,38,17,0,0,TAU);x.stroke()}));
 S.star=[];for(let k=0;k<4;k++)S.star.push(star(9+[0,1,3,1][k]));
 S.ring=[];for(let k=0;k<=16;k++)S.ring.push(mk(37,37,x=>{x.strokeStyle='rgba(40,24,64,.8)';x.lineWidth=4;x.beginPath();x.arc(18.5,18.5,15,-Math.PI/2,-Math.PI/2+TAU*k/16);x.stroke();x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.arc(18.5,18.5,15,-Math.PI/2,-Math.PI/2+TAU*k/16);x.stroke()}));
 S.spark={};for(const n in SPARK)S.spark[n]=[13,17,11,6].map((r,k)=>spark(r,SPARK[n],k));
 S.gem={};
 S.mark=mk(21,13,x=>{x.fillStyle='rgb(48,26,40)';poly(x,[0,0,21,0,21,3,10.5,13,0,3]);x.fillStyle='#ffc93c';poly(x,[2,1.5,19,1.5,10.5,10.5]);x.fillStyle='#fff3b8';x.fillRect(4,2,13,1)});
 S.steam=[4,6,7,6,4].map((r,k)=>mk(17,17,x=>{x.fillStyle='rgba(120,112,136,'+(.5-k*.09)+')';disc(x,8.5,9,r);x.fillStyle='rgba(222,216,230,'+(.55-k*.1)+')';disc(x,7.5,7.5,r*.7)}));
 S.steam2=[5,8,10,9,6].map((r,k)=>mk(25,25,x=>{x.fillStyle='rgba(66,58,86,'+(.6-k*.11)+')';disc(x,12.5,13,r);x.fillStyle='rgba(170,162,186,'+(.5-k*.09)+')';disc(x,11,10.5,r*.66)}));
 S.soup=[3,4,5,4,3].map((r,k)=>mk(13,13,x=>{x.fillStyle='rgba(255,250,232,'+(.62-k*.11)+')';disc(x,6.5,6.5,r)}));
 S.plate=mk(33,33,x=>{x.fillStyle='rgba(14,9,32,.78)';disc(x,16.5,16.5,15);x.strokeStyle='rgba(150,226,255,.9)';x.lineWidth=2;x.beginPath();x.arc(16.5,16.5,15,0,TAU);x.stroke()});
 S.puff=[3,5,6,5,3].map((r,k)=>mk(15,15,x=>{x.fillStyle='rgba(226,206,150,'+(.8-k*.15)+')';x.beginPath();x.arc(7,8,r,0,TAU);x.fill();x.fillStyle='rgba(255,244,206,'+(.7-k*.14)+')';x.beginPath();x.arc(6,6,r*.55,0,TAU);x.fill()}));
 S.stripe=mk(20,20,x=>{x.fillStyle='rgba(255,92,82,.78)';for(let y=0;y<20;y++)for(let i=0;i<20;i++)if(((i+(y>>1))%20)<9)x.fillRect(i,y,1,1)});
 S.arrow=mk(46,34,x=>{x.fillStyle='rgb(40,24,50)';poly(x,[2,2,44,17,2,32,12,17]);x.fillStyle='#ffd65c';poly(x,[5,6,40,17,5,28,14,17]);x.fillStyle='#fff3b8';poly(x,[5,6,40,17,14,16])});
 S.touch=mk(38,38,x=>{x.fillStyle='rgba(18,13,40,.5)';disc(x,19,19,17);x.fillStyle='rgba(255,255,255,.85)';disc(x,19,19,16);x.globalCompositeOperation='destination-out';disc(x,19,19,14.5);x.globalCompositeOperation='source-over';x.fillStyle='rgba(255,255,255,.16)';disc(x,19,19,14.5);x.fillStyle='rgba(18,13,40,.55)';disc(x,19,19,10.5);x.fillStyle='#fffaeb';disc(x,19,19,9.5)});
 S.kite=mk(24,30,x=>{x.fillStyle='rgb(48,20,28)';poly(x,[12,0,22,9,12,22,2,9]);x.fillStyle='#d8542c';poly(x,[12,2,20,9,12,20,4,9]);x.fillStyle='#f58a4e';poly(x,[12,2,12,20,4,9]);x.fillStyle='#fff3dc';x.fillRect(10,23,3,2);x.fillRect(13,26,3,2)});
 S.bowl=mk(20,13,x=>{x.fillStyle='rgb(48,24,22)';x.beginPath();x.ellipse(10,5,10,4.6,0,0,TAU);x.fill();x.beginPath();x.arc(10,4,9,0,Math.PI);x.fill();x.fillStyle='#c5642c';x.beginPath();x.arc(10,4,8,0,Math.PI);x.fill();x.fillStyle='#f0a050';x.beginPath();x.ellipse(10,5,8.6,3.4,0,0,TAU);x.fill();x.fillStyle='#ffe08a';x.beginPath();x.ellipse(9,4.6,5,1.8,0,0,TAU);x.fill()});
 S.letter=mk(11,8,x=>{x.fillStyle=LOW;x.fillRect(0,0,11,8);x.fillStyle='#fff6dc';x.fillRect(1,1,9,6);x.fillStyle='#d9b98a';x.fillRect(2,2,2,1);x.fillRect(4,3,3,1);x.fillRect(7,2,2,1)});
 S.sq=mk(14,14,x=>{x.fillStyle='rgba(56,140,255,.95)';x.fillRect(0,0,14,14);x.fillStyle='rgba(150,220,255,.95)';x.fillRect(2,2,10,10);x.fillStyle='rgba(70,160,255,.95)';x.fillRect(4,4,6,6);x.fillStyle='#fff';x.fillRect(2,2,3,1)});
 const ico=(c,f)=>mk(9,9,x=>{x.fillStyle=LOW;x.fillRect(0,0,9,9);x.fillStyle=c;f(x)});
 S.st={slow:ico('#78d8ff',x=>{x.fillRect(4,1,1,7);x.fillRect(1,4,7,1);x.fillRect(2,2,1,1);x.fillRect(6,2,1,1);x.fillRect(2,6,1,1);x.fillRect(6,6,1,1)}),
  weak:ico('#c79bff',x=>{x.fillRect(3,1,3,4);x.fillRect(2,5,5,1);x.fillRect(3,6,3,1);x.fillRect(4,7,1,1)}),cracked:ico('#fff',x=>{x.fillRect(5,1,1,2);x.fillRect(4,3,1,1);x.fillRect(3,4,3,1);x.fillRect(4,5,1,1);x.fillRect(3,6,1,2)}),
  burn:ico('#ff9a3c',x=>{x.fillRect(4,1,1,2);x.fillRect(3,3,3,2);x.fillRect(2,5,5,2);x.fillRect(3,7,3,1)}),stun:ico('#ffe26a',x=>{x.fillRect(4,1,1,7);x.fillRect(1,4,7,1);x.fillRect(3,3,3,3)}),boost:ico('#8df0a0',x=>{x.fillRect(4,1,1,1);x.fillRect(3,2,3,1);x.fillRect(2,3,5,1);x.fillRect(4,4,1,4)})};
 makeFx();
}
const gem=n=>S.gem[n]||(S.gem[n]=mk(11,11,x=>{dia(x,5,LOW);dia(x,4,'rgb(250,226,160)');dia(x,3,FORCE[n]||'#fff');x.fillStyle='#fff';x.fillRect(4,4,1,1)}));
const SPARK={white:['#ffffff','rgb(126,240,255)'],gold:['#fff6c8','rgb(255,190,80)'],blue:['#dcf8ff','rgb(56,140,255)'],green:['#f4ffe0','rgb(120,226,110)'],red:['#fff0dc','rgb(255,96,70)'],violet:['#f6e6ff','rgb(176,110,250)'],ice:['#ffffff','rgb(150,226,255)']};
const poly=(x,p)=>{x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.closePath();x.fill()};
const disc=(x,a,b,r)=>{x.beginPath();x.arc(a,b,r,0,TAU);x.fill()};
const dia=(x,r,c)=>{x.fillStyle=c;for(let i=-r;i<=r;i++){const w=r-Math.abs(i);x.fillRect(5-w,5+i,2*w+1,1)}};
function star(r){return mk(31,31,x=>{for(const[q,c]of[[r+2,'rgb(60,40,90)'],[r,'#fff']]){const k=Math.max(2,q>>2);x.fillStyle=c;for(let i=-q;i<=q;i++){const a=Math.abs(i),w=a<=k?Math.round(q-(q-k)*a/k):Math.round(k*(q-a)/(q-k));x.fillRect(15-w,15+i,2*w+1,1)}}})}
function spark(r,c,k){return mk(41,41,x=>{for(let i=0;i<8;i++){const a=i*Math.PI/4+.2,q=i%2?r*.5:r,s=2+k*2.2;if(s>=q)continue;const X=Math.cos(a),Y=Math.sin(a);x.lineCap='square';x.strokeStyle=c[1];x.lineWidth=3;x.beginPath();x.moveTo(20.5+X*s,20.5+Y*s);x.lineTo(20.5+X*q,20.5+Y*q);x.stroke();x.strokeStyle=c[0];x.lineWidth=1.2;x.beginPath();x.moveTo(20.5+X*s,20.5+Y*s);x.lineTo(20.5+X*q*.8,20.5+Y*q*.8);x.stroke()}if(k<2){x.fillStyle=c[0];disc(x,20.5,20.5,3.5-k)}})}
function shadow(r){r=Math.max(4,Math.min(90,Math.round(r)));return SH[r]||(SH[r]=mk(r*2+2,Math.ceil(r*.84)+2,x=>{x.fillStyle=SHC;x.beginPath();x.ellipse(r+1,r*.42+1,r,r*.42,0,0,TAU);x.fill()}))}

// ---------- effects of fx2.js: any of the usual shapes of a sprite list is read
const FX={};
function makeFx(){const f=D.fx,im=f&&IMG['fx_s.webp'];if(!im)return;const L=f.fx||f.effects||f.moves||f.anims||f;
 for(const n in L){const a=L[n];if(!a||!Array.isArray(a.frames)||!a.frames.length)continue;const F=a.frames.map(q=>Array.isArray(q)?{x:q[0],y:q[1],w:q[2],h:q[3],ox:q[4],oy:q[5]}:q);
  for(const q of F){if(q.ox==null)q.ox=-(q.w>>1);if(q.oy==null)q.oy=-(q.h>>1)}FX[n]={im,frames:F,fps:a.fps||15,loop:!!a.loop,from:a.loopFrom||0,dur:F.length/(a.fps||15),ground:a.layer==='ground'||!!a.ground}}
 if(FX.red_tile){const q=FX.red_tile.frames[0];S.stripe=mk(q.w,q.h,x=>x.drawImage(im,q.x,q.y,q.w,q.h,0,0,q.w,q.h));S.stripe.fx=1}
 // the soup is red and orange, so that nobody takes it for the gold circle of a stage
 if(FX.broth){const o=FX.broth,F=o.frames,w=Math.max(...F.map(q=>q.w)),h=Math.max(...F.map(q=>q.h)),c=mk(w*F.length,h,(x,W,H)=>{F.forEach((q,i)=>x.drawImage(im,q.x,q.y,q.w,q.h,i*w,0,q.w,q.h));x.globalCompositeOperation='multiply';x.fillStyle='rgb(255,196,142)';x.fillRect(0,0,W,H);x.globalCompositeOperation='destination-in';const m=mk(W,H,y=>F.forEach((q,i)=>y.drawImage(im,q.x,q.y,q.w,q.h,i*w,0,q.w,q.h)));x.drawImage(m,0,0)});o.frames=F.map((q,i)=>({x:i*w,y:0,w:q.w,h:q.h,ox:q.ox,oy:q.oy}));o.im=c}
 V.fx=FX}
const pick=(...n)=>{for(const k of n)if(FX[k])return k;return null};

// ---------- size of the picture
// vh = game dots from the upper to the lower edge. less = 1: a slow phone draws fewer dots, the picture looks the same but softer
V.zoom=540;
V.resize=function(w,h,r,less){dpr=r;cssW=w;cssH=h;VH=V.zoom;Z=Math.max(1,Math.min(4,Math.round(h*r/VH+.2))-(less||0));VW=Math.max(700,Math.min(1300,Math.round(VH*w/h)));DW=VW*Z;DH=VH*Z;
 if(cv.width!==DW||cv.height!==DH){cv.width=DW;cv.height=DH}cv.style.width=w+'px';cv.style.height=h+'px';cv.style.imageRendering=Math.abs(h*r/DH-1)<.02?'pixelated':'auto';cx.imageSmoothingEnabled=false;kx=DW/w;ky=DH/h;
 const w2=VW+2,h2=VH+2;if(!gl||gl.width!==w2||gl.height!==h2){if(gl)gl.width=gl.height=al.width=al.height=0;gl=mk(w2,h2);g2=gl.getContext('2d');al=mk(w2,h2);a2=al.getContext('2d');stripeP=null}
 cam.y=Math.round(376-.622*VH)-BACK;cam.set=false;glyphs();plates.clear();V.Z=Z;V.VW=VW;V.VH=VH};
let kx=1,ky=1;                       // canvas dots in one CSS dot
V.init=function(c){cv=c;cx=c.getContext('2d',{alpha:false});V.cam=cam};V.canvas=()=>cv;

// ---------- numbers and words in the font of the pictures, painted once for each size
let GA,GM=[],GH=[],WORD={};
const CH='0123456789,!+-';
const STYLE=[['#ffffff',18],['#c9f6ff',25],['#fff0b4',36],['#a9f5a6',22],['#ff9d8c',22],['#ffffff',16],['#d6f8ff',34],['#fff0b4',26]];
function glyphs(){const u=DH/540;let w=0,h=0;const m=mk(4,4).getContext('2d');
 STYLE.forEach((s,i)=>{const z=s[1]*u;m.font='800 '+z+'px AS,sans-serif';GM[i]=[];GH[i]={y:h,h:Math.ceil(z*1.25),p:Math.ceil(3*u),z};let x=0;for(let k=0;k<CH.length;k++){const a=m.measureText(CH[k]).width;GM[i].push({x,w:Math.ceil(a+6*u),a});x+=Math.ceil(a+6*u)+2}w=Math.max(w,x);h+=GH[i].h+2});
 if(GA)GA.width=GA.height=0;GA=mk(w,h,x=>{x.textBaseline='alphabetic';STYLE.forEach((s,i)=>{x.font='800 '+GH[i].z+'px AS,sans-serif';for(let k=0;k<CH.length;k++)text(x,CH[k],GM[i][k].x+GH[i].p,GH[i].y+GH[i].z*.92,k===11&&(i===2||i===7)?'#ffc93c':s[0],u)})});
 WORD={};for(const[n,c,z]of[['In time!','#ffe58a',25],['Block','#dfe6ff',19],['Next!','#ffe58a',25]]){WORD[n]=mk(z*u*6,z*u*1.4,(x,W,H)=>{x.font='800 '+z*u+'px AS,sans-serif';x.textAlign='center';text(x,n,W/2,H*.72,c,u)})}}
function text(x,s,a,b,c,u){x.lineJoin='round';x.shadowColor='rgba(10,6,30,.7)';x.shadowBlur=3*u;x.shadowOffsetY=2*u;x.strokeStyle='#17132e';x.lineWidth=2.6*u;x.strokeText(s,a,b);x.shadowColor='transparent';x.fillStyle=c;x.fillText(s,a,b)}
const NUM=[];for(let i=0;i<36;i++)NUM.push({own:null,sum:0,on:0,x:0,y:0,z:0,t:0,dur:1,st:0,n:0,d:new Uint8Array(12),dx:0,word:null});let numI=0;
function number(x,y,z,n,st,ex){let q=NUM[numI];numI=(numI+1)%NUM.length;q.on=1;q.x=x;q.y=y;q.z=z;q.t=0;q.st=st;q.word=null;q.own=null;q.w=0;q.dx=(Math.random()-.5)*18;q.dur=st===2||st===6?1.05:st===0?.62:.85;
 n=Math.max(0,Math.round(n));let k=0,c=0,b=q.d,s=0;do{if(c===3){b[k++]=10;c=0}b[k++]=n%10;n=(n/10)|0;c++}while(n>0&&k<10);for(;s<k-1-s;s++){const v=b[s];b[s]=b[k-1-s];b[k-1-s]=v}
 if(st===3){for(s=k;s>0;s--)b[s]=b[s-1];b[0]=12;k++}if(ex)b[k++]=11;q.n=k}
// how large a number is depends on what it is worth: normal hits are small, a strong skill is large, a small critical hit stays small
let usual=0;const NSIDE=[-13,11,-3,17,-19,6];
function hitNumber(r,q,x,y,e){let st=e.crit?2:e.big?1:0;if(!e.crit&&!e.big)usual=usual?usual*.94+e.n*.06:e.n;if(usual){if(st===2&&e.n<usual*1.8)st=7;else if(st===1&&e.n>usual*3)st=6}
 if(r&&st===0){const o=r.num;if(o&&o.on&&o.own===r&&o.st===0&&o.t<.24){o.sum+=e.n;digits(o,o.sum);o.t=Math.min(o.t,.03);return}}
 const k=r?(r.nk=((r.nk||0)+1)%6):0;number(x,y+.05,(q?q.z||0:0)+top(r,60)*(q&&q.boss?st?1.06:.99:1)+(q&&q.boss?0:q&&q.wind&&q.wind.a?1.29:.34),e.n,st,e.crit);const o=NUM[(numI+NUM.length-1)%NUM.length];o.dx=NSIDE[k]*(st===2||st===6?.5:1);o.own=r;o.sum=e.n;if(r&&st===0)r.num=o;clearOf(o)}
// a number that belongs to a hero: hurt and healed. Small healings are added up in one number
function heroNumber(h,n,st){const r=h._v;if(st===3&&r){const o=r.hn;if(o&&o.on&&o.own===r&&o.st===3){o.sum+=n;digits(o,o.sum);for(let s=o.n;s>0;s--)o.d[s]=o.d[s-1];o.d[0]=12;o.n++;o.w=0;o.t=Math.min(o.t,.1);return}}
 number(h.x,h.y+.05,top(r)+(st===3?.3:.12),n,st);const o=NUM[(numI+NUM.length-1)%NUM.length];o.dx=st===3?15:-9;o.own=r;o.sum=n;if(st===3&&r)r.hn=o;clearOf(o)}
function digits(q,n){n=Math.max(0,Math.round(n));let k=0,c=0,b=q.d,s=0;do{if(c===3){b[k++]=10;c=0}b[k++]=n%10;n=(n/10)|0;c++}while(n>0&&k<10);for(;s<k-1-s;s++){const v=b[s];b[s]=b[k-1-s];b[k-1-s]=v}q.n=k}
// a new number looks for a free place: here, above, beside. Never under the bars at the top of the screen
const FREEPL=[0,0,0,-1,.6,-1,-.6,-1,1,0,-1,0,0,-2,.7,-2,-.7,-2,0,-3,1,-3,-1,-3];
function clearOf(o){if(!o.w)o.w=o.word?84:(o.n*.56)*STYLE[o.st][1]+4;const u=540/VH,X0=(o.x*T-cam.x)*u+o.dx,Y0=Math.max(92,((o.y*TY-o.z*TZ)-cam.y)*u),h0=STYLE[o.st][1];let X=X0,Y=Y0,k=0;
 for(;k<FREEPL.length;k+=2){X=X0+FREEPL[k]*(o.w+22);Y=Y0+FREEPL[k+1]*(h0*.5+13);if(Y<74)continue;let hit=0;for(let i=0;i<NUM.length;i++){const q=NUM[i];if(!q.on||q===o||q.t>q.dur*.8)continue;const x=(q.x*T-cam.x)*u+q.dx,y=((q.y*TY-q.z*TZ)-cam.y)*u;if(Math.abs(x-X)<(o.w+(q.w||(q.word?84:30)))*.5&&Math.abs(y-Y)<(STYLE[q.st][1]+h0)*.42){hit=1;break}}if(!hit)break}
 if(k>=FREEPL.length){X=X0;Y=Y0}o.dx+=X-X0;o.z=(o.y*TY-cam.y-Y/u)/TZ}
function word(x,y,z,w){const q=NUM[numI];numI=(numI+1)%NUM.length;q.on=1;q.x=x;q.y=y;q.z=z;q.t=0;q.word=w;q.dx=0;q.dur=1;q.st=2;q.w=0;q.own=null;clearOf(q)}
// the name of a hero's skill over the head, in the colour of the Force. Each picture of a name is made once
const SKC={Wind:'#a6f7e6',Ember:'#ffb87e',Storm:'#a9d4ff',Frost:'#cdf3ff',Iron:'#f0e3c0',Echo:'#ebbcff',Ink:'#c9b2ff'};
function skillWord(h,n,F){if(!h||!n||!h._v)return;const k='s'+F+n;let w=WORD[k];if(!w){const u=DH/540,z=18*u,f='800 '+z+'px AS,sans-serif',m=mk(4,4).getContext('2d');m.font=f;const l=m.measureText(n).width;w=WORD[k]=mk(l+16*u,z*1.6,(x,W,H)=>{x.font=f;x.textAlign='center';text(x,n,W/2,H*.7,SKC[F]||'#fff',u)});w.w0=l/u+6}
 for(const q of NUM)if(q.on&&q.own===h._v&&q.word)q.on=0;const q=NUM[numI];numI=(numI+1)%NUM.length;q.on=1;q.x=h.x;q.y=h.y+.05;q.z=top(h._v)+.78;q.t=0;q.word=k;q.dx=0;q.dur=1.05;q.st=1;q.w=w.w0;q.own=h._v;clearOf(q)}

// ---------- effects that live for a moment
const FXN=150,P=[];for(let i=0;i<FXN;i++)P.push({on:0,k:'',x:0,y:0,z:0,t:0,d:1,a:0,b:0,c:0,vx:0,vy:0,vz:0,fl:1,g:0,ref:null,f:null});let pI=0;
function fx(k,x,y,z,d){for(let i=0;i<FXN;i++){pI=(pI+1)%FXN;if(!P[pI].on)break}const p=P[pI];p.on=1;p.k=k;p.x=x;p.y=y;p.z=z||0;p.t=0;p.d=d;p.a=0;p.b=0;p.vx=p.vy=p.vz=0;p.fl=1;p.g=0;p.ref=null;p.f=null;p.c=0;return p}
function anim(n,x,y,z,fl,ang){const f=FX[n];if(!f)return null;const p=fx('A',x,y,z,f.dur);p.ref=f;p.fl=fl||1;p.a=ang||0;p.g=f.ground?1:0;return p}

// ---------- memory of the units, for smooth steps between two engine steps
const R=[];let G=null,ghosts=[];
function rec(id){for(let i=0;i<R.length;i++)if(R[i].id===id)return R[i];const r={id,px:0,py:0,pz:0,x:0,y:0,z:0,flash:0,red:0,move:'',an:Math.random()*2,kind:'',face:1,r:.5,seen:0,dead:0,hp:1,blink:0,atl:null,pop:0};R.push(r);return r}
V.rec=rec;
V.attach=function(g){G=g;R.length=0;ghosts.length=0;for(const p of P)p.on=0;for(const q of NUM)q.on=0;usual=0;dimA=0;darkT=partyT=-1;power=false;cam.set=false;cam.look=null;cam.f=null;clock=0;AT.length=0;KT.on=false;V.landing=null;plates.clear();for(const h of g.heroes){const r=rec('h'+h.id);r.atl=ATL[h.id]||atlas(h.id)||ATL.brisa||null}V.snap(g);warm(g)};
V.snap=function(g){let i,r;for(i=0;i<g.heroes.length;i++){const h=g.heroes[i];r=h._v||(h._v=rec('h'+h.id));r.px=h.x;r.py=h.y;r.pz=h.z||0}
 for(i=0;i<g.enemies.length;i++){const e=g.enemies[i];r=e._v;if(!r){r=e._v=rec('e'+e.id);r.kind=KIND[e.kind]||e.kind;r.atl=ATL[r.kind]||ATL.snagling||null;r.pop=.25}r.px=e.x;r.py=e.y;r.pz=e.z||0}
 for(i=0;i<g.shots.length;i++){const s=g.shots[i];s._x=s.x;s._y=s.y;s._z=s.z||0}};

// ---------- events of the engine become numbers, sparks and flashes
let stop=0;V.takeStop=function(){const s=stop;stop=0;return s};
const enemy=id=>{for(let i=0;i<G.enemies.length;i++)if(G.enemies[i].id===id)return G.enemies[i];return null};
const heroAt=v=>{if(v==null)return null;if(typeof v==='object')return v;if(typeof v==='number')return G.heroes[v]||null;for(let i=0;i<G.heroes.length;i++)if(G.heroes[i].id===v)return G.heroes[i];return null};
const top=(r,d)=>(r&&r.atl?r.atl.h:d||80)/TZ;
const HITC={brisa:'white',teo:'blue',otta:'gold',ilo:'green'},FSP={Wind:'white',Storm:'blue',Ember:'gold',Echo:'violet',Frost:'ice',Iron:'gold',Ink:'violet'},FHIT={Wind:'hit_wind',Storm:'hit_blue',Ember:'hit_ember'};
const forceOf=h=>h&&h.d&&h.d.force||h&&window.HZFX2&&HZFX2.who[h.id]&&HZFX2.who[h.id][0]||({brisa:'Wind',teo:'Storm',otta:'Ember',ilo:'Wind'})[h&&h.id]||'Iron';V.forceOf=forceOf;
V.event=function(e){const h=heroAt(e.hero);let q,r,k;switch(e.k){
 case'hit':q=enemy(e.enemy);r=q&&q._v;if(r&&clock>=(r.fl2||0)){r.flash=e.big||e.crit?.09:.045;r.fl2=clock+(q.boss?.45:.24)}
  {const x=e.x!=null?e.x:q?q.x:0,y=e.y!=null?e.y:q?q.y:0,z=(q?q.z||0:0)+top(r,60)*.48,X=x+(Math.random()-.5)*.45,z1=z+(Math.random()-.5)*.5;
  if(r&&h){const d=x<h.x?-1:1;r.kick=d*(e.big?q.boss?2:5:q.boss?1:2.4);r.sq=e.big?.1:.06}
  if(!hit2(e,h,q,X,y,z1)){const n=e.crit?pick('crit','hit_big'):e.big?pick(HITB[h?h.id:'']||FHIT[forceOf(h)]||'hit_big','hit_big'):pick(HITS[h?h.id:'']||FHIT[forceOf(h)]||'hit_small','hit_small');
  if(n){const p=anim(n,X,y+.02,z1);p.t=Math.max(0,peak(p.ref)-.6/p.ref.fps)}else{const p=fx('spark',X,y+.02,z1,e.big?.2:.14);p.ref=S.spark[h?HITC[h.id]||FSP[forceOf(h)]:'white']}}
  hitNumber(r,q,x,y,e)}
  if(e.big)stop=Math.max(stop,e.crit?.05:.034);break;
 case'hurt':if(h){r=h._v;if(r&&clock>=(r.fl2||0)){r.red=.1;r.fl2=clock+.4;r.sq=.07;HIT=1;put2('h_blunt','red',h.x,h.y+.06,1.15+Math.random()*.4,Math.random()<.5?-1:1);HIT=0}heroNumber(h,e.n,4)}break;
 case'heal':if(h&&e.n>0){if(e.n<h.hpMax*.03){heroNumber(h,e.n,3);const p=fx('plus',h.x+(Math.random()-.5)*.8,h.y+.05,.4+Math.random()*.8,.7);p.vz=1.2;break}if(care.F&&clock-care.t<.45&&put2('heal',care.F,h.x,h.y+.05,0,1,0,0,h)){heroNumber(h,e.n,3);for(let i=0;i<4;i++){const p=fx('plus',h.x+(Math.random()-.5)*1.1,h.y+.07,.3+Math.random()*1.2,.7+Math.random()*.3);p.vz=1.1}break}heroNumber(h,e.n,3);k=clock-patchAt<.4?pick('patch','heal'):pick('heal');if(k){const p=anim(k,h.x,h.y+.03,1.3);if(p)p.f=h}else for(let i=0;i<5;i++){const p=fx('plus',h.x+(Math.random()-.5)*1.1,h.y+.05,Math.random()*1.4,.7+Math.random()*.3);p.vz=1.2}}break;
 case'shield':if(h&&h._v)h._v.shF=clock-care.t<.5&&care.F||'Iron';if(h&&put2('guard',h._v&&h._v.shF||'Iron',h.x,h.y+.05,0,1,0,0,h))break;if(h&&!FX.shield)fx('ring',h.x,h.y,0,.35).a=1.1;break;
 case'block':if(h){r=h._v;if(r)r.flash=.05;const f=h.face||1,n=e.inTime?pick('in_time','block'):pick('block');n?anim(n,h.x+f*.7,h.y+.05,1.15,f):(q=fx('spark',h.x+f*.7,h.y+.04,1.2,.24),q.ref=S.spark.gold);word(h.x,h.y+.1,top(r)+.35,e.inTime?'In time!':'Block');stop=Math.max(stop,.05)}break;
 case'star':q=enemy(e.enemy);if(q&&q._v)q._v.st=real;break;
 case'stumble':q=enemy(e.enemy);if(q)dust(q.x,q.y,5,1.2);break;
 case'die':q=enemy(e.enemy);if(q&&q._v){const n=pick('poof');if(n){const p=anim(n,q.x,q.y+.1,(q.z||0)+.9);if(p){p.t=-.22;if(q.boss){stop=Math.max(stop,.14);put2('ring_l','Iron',q.x,q.y,0);put2('h_crit','Iron',q.x,q.y+.06,top(q._v)*.5);dust(q.x,q.y,14,3.6)}if(q.boss)for(let i=0;i<5;i++){const o=anim(n,q.x+(Math.random()-.5)*3,q.y+.1,.5+Math.random()*3);o.t=-.2-i*.12}}}else dust(q.x,q.y,8,1.2)}break;
 case'fall':if(h){const n=pick('dust_big');n?anim(n,h.x,h.y,0):dust(h.x,h.y,7,1.4)}break;
 case'rise':if(h){const n=pick('rise');n?anim(n,h.x,h.y+.05,0):(fx('ring',h.x,h.y,0,.5).a=1.6)}break;
 case'skill':skillWord(h,e.name,forceOf(h));CAST=1;if(!skill2(e,h))skill(e,h);CAST=0;break;
 case'ult':V.landing={id:h?h.id:'brisa',F:forceOf(h),n:e.name,t:0,x:e.x!=null?e.x:G.team.x,y:e.y!=null?e.y:G.team.y,r:e.r||4,dir:e.dir!=null?e.dir:G.team.dir,hit:0,hx:h?h.x:0,hy:h?h.y:0};if(window.HZULT&&HZULT.has(V.landing.id))try{stop=Math.max(stop,HZULT.play(V.landing,G));for(const q of NUM)q.on=0;for(const q of P)q.on=0}catch(x){V.landing.U=null;console.error(x)}break;
 case'party':{const id=e.id;partyT=clock+.55;put2('ring_l','Iron',G.team.x,G.team.y,0);put2('ring_l','Iron',G.team.x,G.team.y,0,-1,.14);stop=Math.max(stop,.05);{let i=0;for(const o of G.heroes)if(!o.down){put2('pillar',forceOf(o),o.x,o.y-.05,0,1,i*.05,1,o);bits(forceOf(o),o.x,o.y,.4,6,1.8,3.4);i++}}if(id==='bell'&&FX.bell_ring)anim('bell_ring',G.team.x,G.team.y,0);for(const o of G.heroes)if(!o.down){const n=id==='knot'?pick('knot'):id==='course'?pick('course'):null;if(n){const p=anim(n,o.x,o.y+.06,id==='knot'?top(o._v)*.6:1.4);p.f=o}else if(id!=='bell'){fx('ring',o.x,o.y,0,.45).a=1.3}}break}
 case'order':if(e.type==='go'){const n=pick('ripple');n?anim(n,e.x,e.y,0):fx('mark',e.x,e.y,0,.5)}break;
 case'redhit':break;case'red':break;
 case'foe':HIT=1;{const v=foe2(e);HIT=0;if(!v)foe(e)}break;
 case'landed':dust(e.x,e.y,10,2.4);if(!e.walk){const k2=pick('slam_ring');k2?anim(k2,e.x,e.y+.05,0):(fx('ring',e.x,e.y,0,.4).a=2);stop=Math.max(stop,.04)}break;
 case'more':break;
 // the strong night of 1-1: light stands around the heroes, then it goes out
 case'power':power=!!e.on;for(const o of G.heroes){const F=forceOf(o);if(e.on){put2('charge',F,o.x,o.y,0,1,0,0,o)}else{put2('ring_l',F,o.x,o.y,0);put2('after',F,o.x,o.y,0);bits(F,o.x,o.y,1,26,5,3.4);if(o._v)o._v.flash=.09}}if(!e.on)stop=Math.max(stop,.08);break;
 // Leander's lamp calls a hero, the finger sets him free
 case'called':if(h&&h._v){const v=h._v;v.call=e.on?{x:e.x,y:e.y,t:0,n:0}:null;put2(e.on?'charge':'ring','gloam',h.x,h.y+.04,0);if(!e.on)bits('gloam',h.x,h.y,1,12,3)}break;
 case'dark':darkT=clock+(e.sec||2)+.35;break;
 case'phase':q=enemy(e.enemy);if(q&&q.hp>q.hpMax*.03&&(q.boss||q.kind==='leander')){const c=q.kind==='leander'?'gloam':'red';put2('ring_l',c,q.x,q.y,0);put2('ring',c,q.x,q.y,0,-1,.1);put2('pillar',c,q.x,q.y-.05,0,1,0,1);bits(c,q.x,q.y,1.4,22,5,4);dust(q.x,q.y,10,3.4);partyT=clock+.5;stop=Math.max(stop,.1)}break;
  }};
let patchAt=-9;const SHOTV=17;                 // tiles in one second, the arrow of the engine
const HITS={brisa:'hit_wind',teo:'hit_blue',otta:'hit_ember',ilo:'hit_small'},HITB={brisa:'hit_wind',teo:'hit_blue',otta:'hit_ember',ilo:'hit_big'};
function dust(x,y,n,w){for(let i=0;i<n;i++){const p=fx('puff',x+(Math.random()-.5)*w,y+.1+(Math.random()-.5)*.3,.1,.4+Math.random()*.2);p.vx=(Math.random()-.5)*2;p.vz=.7}}
function skill(e,h){if(!h)return;const n=(e.name||'').toLowerCase().replace(/[^a-z]+/g,'_');const A=e.dir!=null?e.dir:0,f=Math.cos(A)<0?-1:1;let k,p;const X=e.x!=null?e.x:h.x,Y=e.y!=null?e.y:h.y,rr=e.r||2.4;
 if(h._v)h._v.flash=.06;
 if(n==='keel_cut'){k=pick('keel_cut');if(k){p=anim(k,h.x,h.y+.12,1,f);p.t=peak(p.ref)-HITIN;p.f=h;p.b=Math.sin(A)}else{p=fx('slash',h.x,h.y,.5,.26);p.a=A;p.b=rr;p.ref='rgb(120,232,246)'}}
 else if(n==='lid_slam'){k=pick('lid_burst');if(k){p=anim(k,h.x+f*.8,h.y+.12,1.1,f);p.t=peak(p.ref)-HITIN;p.f=h;p.b=Math.sin(A);p.c=f*.8}else{p=fx('slash',h.x,h.y,.2,.3);p.a=A;p.b=rr;p.ref='rgb(255,176,96)'}}
 else if(n==='screen_crack'){if(window.HZFX2){tl('lightning','Storm',h.x+Math.cos(A)*.5,h.y+.06,1.2,A,{len:8,base:296,t:.09});put2('boom_s','Storm',X,Y+.05,1,f,.14);at(.15,()=>bits('Storm',X,Y,.8,9,3.4))}p=fx('crackline',h.x,h.y,0,1.1);p.t=-.14;p.a=A;p.b=8;p=fx('bolt',h.x+f*.7,h.y+.02,1.5,.3);p.t=-.14;p.a=X;p.b=Y;if(X===h.x&&Y===h.y){p.a=h.x+Math.cos(A)*8;p.b=h.y+Math.sin(A)*8}}
 else if(n==='patch')patchAt=clock;
 else if(n==='express'&&window.HZFX2){const F=forceOf(h),L=Math.max(2.4,Math.hypot(X-h.x,Y-h.y));tl('lance',F,h.x+Math.cos(A)*.5,h.y+.06,1.15,A,{len:L,base:296,t:.1+L/SHOTV});tl('muzzle',F,h.x+f*.75,h.y+.07,1.25,A,{t:.1,snap:.32});if(h._v)h._v.boom=clock}
 else if(n==='bulk_mail'&&window.HZFX2){const F=forceOf(h);tl('muzzle',F,h.x+f*.3,h.y+.07,1.9,A,{t:.08,snap:.32});put2('ring_l',F,X,Y,0,1,.14);put2('pillar',F,X,Y-.05,0,1,.08,1);at(.15,()=>bits(F,X,Y,.4,10,3.4,3))}
 else if(n==='hot_broth'||n==='undertow'||n==='bulk_mail'||n==='express'){}
 else skillAny(e,h,A,X,Y,rr)}

// ---------- small flying dots, one look for each Force
const BIT={Wind:['#e9ffff','#4fe3dc','#1c8f9c'],Storm:['#ffffff','#8fb4ff','#3c5be0'],Ember:['#fff2b0','#ff9a34','#d8431e'],Echo:['#ffffff','#d696ff','#7a3cc8'],Frost:['#ffffff','#b6ecff','#5aa6e0'],Iron:['#ffffff','#d6cebe','#7d7468'],Ink:['#e8d2ff','#8a4ce0','#2c1658'],dust:['#fff4ce','#d9c193','#8d7650'],red:['#fff0dc','#ff7a58','#a8283a']};
function bits(F,x,y,z,n,sp,up){const c=BIT[F]||BIT.dust;for(let i=0;i<n;i++){const a=Math.random()*TAU,v=sp*(.35+.65*Math.random()),p=fx('bit',x+Math.cos(a)*.2,y+.06+Math.sin(a)*.2,z+Math.random()*.4,.32+Math.random()*.38);p.vx=Math.cos(a)*v;p.vy=Math.sin(a)*v*.8;p.vz=(up==null?1.6:up)*(.4+Math.random());p.ref=c;p.a=Math.random()<.35?3:2;p.c=F==='Ember'||F==='Frost'?-1:3.4}}
// a crescent of light in the small layer. a: direction, r: size in tiles, w: half of the angle
function crescent(x,y,z,a,r,w,c,d,t0,fl){const p=fx('moon',x,y,z,d||.3);p.a=a;p.b=r;p.c=w;p.ref=c;p.t=-(t0||0);p.fl=fl||1;return p}
function skillAny(e,h,A,X,Y,rr){const F=forceOf(h),c=BIT[F],k=h.d.skills[e.slot]||{},sh=k.shape,z=1;V.lastForce=F;
 if(k.kind==='heal'||k.kind==='shield'||k.kind==='boost'){if(!(k.factor>0)&&!k.status){const p=fx('wave',h.x,h.y,0,.5);p.a=1.5;p.ref=c;p.t=-.12;bits(F,h.x,h.y,.4,10,1.6,2.4);return}}
 if(sh==='arc'){crescent(h.x,h.y,z,A,rr,(k.ang||2)/2,c,.32,.13).f=h;bits(F,h.x+Math.cos(A)*rr*.7,h.y+Math.sin(A)*rr*.7,.7,9,3)}
 else if(sh==='line'){const p=fx('beam',h.x,h.y,.9,k.dash?.28:.42);p.a=A;p.b=k.size||6;p.c=(k.w||1.4)*T/2;p.ref=c;p.t=-.13;bits(F,h.x+Math.cos(A)*2,h.y+Math.sin(A)*2,.8,8,3)}
 else if(sh==='circle'){for(let i=0;i<2;i++){const p=fx('wave',X,Y,0,.42);p.a=rr*(1-i*.3);p.ref=c;p.t=-.13-i*.08}const p=fx('pillar',X,Y,0,.36);p.a=rr*T*.62;p.ref=c;p.t=-.13;bits(F,X,Y,.3,14,3.4,3)}
 else if(sh==='ring'){for(let i=0;i<3;i++){const p=fx('wave',h.x,h.y,0,.5);p.a=rr;p.ref=c;p.t=-.12-i*.09}bits(F,h.x,h.y,.5,14,4,2)}
 else if(sh==='shot')bits(F,h.x,h.y,1.1,6,1.6);
 else{const p=fx('wave',h.x,h.y,0,.45);p.a=1.6;p.ref=c;bits(F,h.x,h.y,.6,8,2)}}
// an enemy's attack lands: every shape has its own picture
const FOEC={snagling:'Iron',rivet_crab:'Ember',hookgull:'Wind',winchhand:'Iron',winch_king:'Ember',eleven_hats:'Echo',merrigo:'Echo'};
function foe(e){const q=enemy(e.enemy);if(!q)return;const c=BIT[FOEC[q.kind]||'red'],F=FOEC[q.kind]||'dust',a=e.dir,s=Math.max(1.2,e.r||1.5);
 if(e.shape==='arc')crescent(q.x,q.y,.75+q.r*.5,a,Math.min(6,s+q.r*.5),(e.ang||1.9)/2,c,.3,0,Math.cos(a)<0?-1:1);
 else if(e.shape==='line'){if(e.shot)return;const p=fx('beam',e.x!=null?e.x:q.x,e.y!=null?e.y:q.y,.6+(q.z||0),.34);p.a=a;p.b=e.len||s;p.c=(e.w||1.2)*T/2;p.ref=c;for(let i=0;i<5;i++)dust(q.x+Math.cos(a)*s*i/5,q.y+Math.sin(a)*s*i/5,1,.6)}
 else if(e.shape==='circle'){const n=pick('slam_ring');if(n&&e.r>1.3)anim(n,e.x,e.y,0);const p=fx('wave',e.x,e.y,0,.4);p.a=e.r||2;p.ref=c;dust(e.x,e.y,7,(e.r||2)*1.2);for(let i=0;i<5;i++){const r=fx('rock',e.x+(Math.random()-.5)*(e.r||2)*1.4,e.y+(Math.random()-.5)*(e.r||2),0,.3);r.a=1.6;r.vz=0}bits(F,e.x,e.y,.2,10,3.6,3)}
 else if(e.shape==='ring'){for(let i=0;i<3;i++){const p=fx('wave',q.x,q.y,0,.55);p.a=(e.r||4);p.ref=c;p.t=-i*.08}dust(q.x,q.y,8,3)}
 if(q.boss)stop=Math.max(stop,.045)}

// ---------- skills in true pixels (fx2.js, a/fx2_*.webp). Force = colour and element, weapon family = shape, hero and skill name = rhythm.
// Large things (element, pillar, ultimate) stand BEHIND the figures, only thin edges and sparks lie in front: heroes and enemies stay visible.
const AT=[],at=(t,f)=>{AT.push({t:clock+t,f})},care={F:null,t:-9};
const E2=(n,F)=>{const X=window.HZFX2;return X?X.get(n,F):null};
const fam=h=>h._w||(h._w=window.HZFX2?HZFX2.hero(h.id,h.d):{force:forceOf(h),family:'Blades'});
const elem=F=>'e_'+F.toLowerCase();
// one effect at a place. delay in seconds, back: 1 behind all figures, own: it walks with this hero
// The rules decide when a blow falls. peak = seconds until an effect is largest. HIT: the blow falls now, so the effect starts at its largest picture.
// CAST: a hero's skill has begun, the blow falls HITIN seconds later, so the largest picture is put there
let HIT=0,CAST=0;const HITIN=.165,FREE={charge:1,ring:1,ring_l:1,whirl:1,stun:1,dome:1,guard:1};
function peak(f){if(f.pk==null){let m=0,k=0,i;const L=f.frames;for(i=0;i<L.length;i++)m=Math.max(m,L[i].w*L[i].h);while(k<L.length-1&&L[k].w*L[k].h<m*.9)k++;f.pk=f.loop?0:Math.min(k/f.fps,L.length/f.fps*.5)}return f.pk}
function begins(n,f,d){if(HIT)return d>.06?-d*.4:Math.max(0,peak(f)-.6/f.fps);if(CAST&&!FREE[n]&&!f.loop)return Math.min(peak(f)-HITIN-Math.max(0,d-.13),peak(f)*.7);return -d}
function put2(n,F,x,y,z,fl,delay,back,own){const f=E2(n,F);if(!f)return null;const p=fx('A',x,y,z,f.loop?.5:f.dur);p.ref=f;p.fl=fl||1;p.g=f.ground||back?1:0;p.t=begins(n,f,delay||0);if(own){p.f=own;p.c=x-own.x}return p}
// one effect that points in a direction. o: {len, base (its own length in dots), t delay, up -1 mirrored, own, snap}
function tl(n,F,x,y,z,dir,o){const f=E2(n,F);if(!f)return null;let dx=Math.cos(dir),dy=Math.sin(dir)*KY;const q=Math.hypot(dx,dy)||1;dx/=q;dy/=q;if(Math.abs(dy)<(o&&o.snap||.05)){dx=dx<0?-1:1;dy=0}const p=fx('T',x,y,z,f.loop?.6:f.dur);p.ref=f;p.a=dx;p.b=dy;p.c=1;if(o){if(o.len){const sy=Math.sin(dir),far=sy<-.05?(y+1)/-sy:sy>.05?(8.6-y)/sy:99,s=Math.min(o.len,Math.max(2.4,far))*T*q/o.base;p.c=Math.abs(s-1)<.07?1:Math.max(.4,Math.min(1.5,s))}p.fl=o.up||1;if(o.own)p.f=o.own}p.t=begins(n,f,o&&o.t||0);return p}
function tilt(p){const f=p.ref,n=f.frames.length;let i=Math.floor(p.t*f.fps);i=f.loop?i%n:Math.min(n-1,i);const q=f.frames[i],o=p.f&&p.f._v;if(o){p.x=o.x;p.y=o.y+.1}
 if(p.b===0&&p.c===1&&p.fl===1){sprite(f.im,q,wx(p.x),wy(p.y,p.z),p.a);return}
 A_();const dx=p.a,dy=p.b,s=p.c,m=p.fl*(dx<0?-1:1);a2.imageSmoothingEnabled=false;a2.setTransform(dx*s,dy*s,-dy*m,dx*m,Math.round(lx(p.x)),Math.round(ly(p.y,p.z)));a2.drawImage(f.im,q.x,q.y,q.w,q.h,q.ox,q.oy,q.w,q.h);a2.setTransform(1,0,0,1,0,0)}
// the gold mark over the leader lies above figures, effects and numbers
function leadMark(g){if(g.heroes.length<2||g.phase==='won'||g.phase==='lost')return;for(let i=0;i<g.heroes.length;i++){const e=g.heroes[i],r=e._v;if(e.id!==(g.lead||'brisa')||e.down||!r)continue;put(S.mark,wx(r.x)-7*Z,wy(r.y,r.z)-((r.atl?r.atl.h:70)+26+Math.round(Math.sin(real*4)*1.3)+(marked(e)?11:0))*Z)}}
// what this fight will need is painted in small steps while the team walks in
function warm(g){const X=window.HZFX2;if(!X)return;const keep={red:1,Iron:1},L=[];for(const h of g.heroes){h._w=null;const w=fam(h),F=w.force,M=X.FAM[w.family];keep[F]=1;L.push([M.hit,F],['h_crit',F],['charge',F]);
  for(const k of h.d.skills){const s=k.shape,f=k.fshape||s;if(k.heal)L.push(['heal',F]);if(k.shield)L.push(['guard',F],['dome',F]);if(k.boost)L.push(['boost',F]);if(HERO4[h.id]&&OWN[k.name])continue;if(s==='arc')L.push([M.arc,F],['slash_l',F]);else if(s==='line')L.push([k.dash?'dash':F==='Storm'?'lightning':'lance',F]);else if(s==='circle')L.push(['ring',F],['crack',F],['pillar',F]);else if(s==='ring')L.push(['ring_l',F],['ring',F]);else if(s==='shot')L.push([M.shot,F],['muzzle',F],['boom_s',F]);if(f!=='party'&&f!=='heal')L.push([elem(F),F])}
  if(h.d.ult)L.push([elem(F),F],['u_'+F.toLowerCase(),F],['ring_l',F],['after',F])}
 L.push(['h_blunt','red'],['guard','Iron'],['dome','Iron']);for(const id of seen){const Q=WARM[KIND[id]||id];if(Q){const c=id==='leander'?'gloam':'red';keep[c]=1;for(const n of Q)L.push([n,c])}}
 X.drop(keep);X.later(L);if(window.HZULT){HZULT.init(V);HZULT.warm(g.heroes.filter(h=>h.d.ult).map(h=>({id:h.id,F:fam(h).force})))}}
const WARM={snagling:['m_lash','m_lunge'],crab:['m_clamp','m_shell'],gull:['m_swoop','m_snatch'],winchhand:['m_swing','m_bite'],hats:['m_bow','m_rake','splash'],merrigo:['m_around','m_foot'],king:['m_chain','m_bite','m_reel','crack','ring','m_link','ring_l'],leander:['m_lamp','m_moth','m_dark','boom','e_ember','ring']};

// small hits: the weapon gives the shape, the Force the colour
function hit2(e,h,q,X,y,z){HIT=1;const v=hit3(e,h,q,X,y,z);HIT=0;return v}
function hit3(e,h,q,X,y,z){const F2=window.HZFX2;if(!h||!F2)return false;const w=fam(h),M=F2.FAM[w.family],F=w.force,fl=q&&q.x<h.x?-1:1;if(!put2(e.crit?'h_crit':M.hit,F,X,y+.03,z,fl))return false;
 if(e.big){bits(F,X,y,z-.3,5,2.6,1.4);if(h._v&&clock-(h._v.boom||-9)<1.3){h._v.boom=-9;put2('boom_s',F,X,y+.04,z,fl);put2(elem(F),F,X,y-.05,0,fl,0,1)}}return true}

const OWN={'Keel Cut':1,Undertow:1,'Screen Crack':1,Patch:1,'Lid Slam':1,'Hot Broth':1,Express:1,'Bulk Mail':1};
function skill2(e,h){const X2=window.HZFX2;if(!h||!X2)return false;const w=fam(h),F=w.force;if(!E2('charge',F))return false;
 const M=X2.FAM[w.family],k=h.d.skills[e.slot]||{},sh=k.shape,A=e.dir!=null?e.dir:0,f=Math.cos(A)<0?-1:1,X=e.x!=null?e.x:h.x,Y=e.y!=null?e.y:h.y,rr=e.r||2.4,seed=X2.hash(h.id+(e.name||'')),el=elem(F),t0=.13;
 if(h._v)h._v.flash=.06;V.lastForce=F;let i,p=put2('charge',F,h.x,h.y+.02,0,1,-.03,0,h);
 if(k.heal||k.shield||k.boost){care.F=F;care.t=clock+.16;if(sh!=='arc'&&sh!=='line'&&sh!=='circle'&&sh!=='ring'&&sh!=='shot'){at(t0,()=>{put2('ring',F,h.x,h.y,0);bits(F,h.x,h.y,.4,10,1.8,2.6)});return true}}
 if(HERO4[h.id]&&OWN[e.name])return false;                       // eight skills of the first four keep their own pictures, with the new gathering of light before
 const stop=k.kind==='stop',strong=(k.points||1)>=2;
 if(sh==='arc'){
  if(M.arc==='smash')put2('smash',F,X-f*1.8,Y+.12,.82,f,.05);else tl(M.arc,F,h.x,h.y+.1,1.1,A,{t:.06,snap:.32,own:h,up:seed&1&&M.arc==='sweep'?-1:1});
  if(M.arc==='smash'){if(strong)put2('crack',F,X,Y,0,f,.16)}else if(strong||w.family==='Blades')tl(M.arc==='cut'||M.arc==='sweep'?'slash_l':M.arc,F,h.x,h.y+.1,1.05,A,{t:.24,snap:.32,own:h});
  if(stop||seed%3===0)put2(el,F,X,Y-.05,0,f,.15,1);if(stop)hold(F,X,Y,.16);
  at(t0,()=>{bits(F,h.x+Math.cos(A)*rr*.7,h.y+Math.sin(A)*rr*.7,.7,8+seed%6,3.4);if(M.hit==='h_blunt')dust(X,Y,4,1.4)})}
 else if(sh==='line'){const L=k.size||7,c=Math.cos(A),s=Math.sin(A);
  if(k.dash){tl('dash',F,h.x,h.y+.06,.95,A,{len:L,base:172,t:.05});tl(M.arc==='cut'||M.arc==='sweep'?'slash_l':'h_crit',F,X-c*.6,Y+.08,1.1,A,{t:.16,snap:.32});if(stop||strong)put2(el,F,X,Y-.05,0,f,.16,1)}
  else if(M.line==='row'){const n=F==='Echo'?3:4+seed%2;for(i=0;i<n;i++){const d=1.2+i*(L-1)/n,sd=(i&1?1:-1)*.22;put2(el,F,h.x+c*d-s*sd,h.y+s*d+c*sd-.05,0,i&1?-1:1,.08+i*.055,1);put2('splash',F,h.x+c*d,h.y+s*d+.15,0,1,.1+i*.055)}at(t0,()=>dust(X,Y,5,2))}
  else{tl(F==='Storm'?'lightning':'lance',F,h.x+c*.5,h.y+.06,1.1,A,{len:L,base:296,t:.09});if(seed&1)tl('sound',F,h.x+c*.6,h.y+.07,1.1,A,{t:.12,snap:.32});put2('boom_s',F,X,Y+.05,1.1,f,.16);if(strong)put2(el,F,X,Y-.05,0,f,.17,1)}
  if(stop)hold(F,X,Y,.18);at(t0,()=>bits(F,X,Y,.7,10,3.4))}
 else if(sh==='circle'){
  if(k.over>=3){for(i=0;i<4;i++){const a=seed+i*2.1;at(.5+i,()=>{put2(el,F,X+Math.cos(a)*.9,Y+Math.sin(a)*.7,0,i&1?-1:1,0,1);put2('ring',F,X,Y,0);bits(F,X,Y,.4,8,3)})}put2('pillar',F,X,Y-.05,0,1,.08,1);return true}
  if(stop&&M.circle!=='quake'){p=put2('whirl',F,X,Y,0,f,.04);if(p)p.d=.6}
  switch(M.circle){
   case'blade':put2('spin',F,X,Y+.05,.7,f,.08);put2('ring',F,X,Y,0,1,.14);put2(el,F,X,Y-.05,0,f,.15,1);break;
   case'pole':put2('pillar',F,X,Y-.05,0,1,.06,1);put2('ring',F,X,Y,0,1,.13);for(i=0;i<3;i++)put2('splash',F,X+Math.cos(seed+i*2.1)*1.5,Y+Math.sin(seed+i*2.1)*1.2,0,1,.16+i*.07);break;
   case'quake':put2('crack',F,X,Y,0,f,.1);put2('ring',F,X,Y,0,1,.13);put2('boom_s',F,X,Y+.04,.5,f,.1);if(strong)put2(el,F,X,Y-.05,0,f,.2,1);at(t0,()=>dust(X,Y,7,3));break;
   case'toll':for(i=0;i<3;i++)put2('ring',F,X,Y,0,i&1?-1:1,.08+i*.13);put2(el,F,X,Y-.05,0,f,.12,1);break;
   case'beam':put2('pillar',F,X,Y-.05,0,1,.07,1);put2('ring',F,X,Y,0,1,.14);for(i=0;i<5;i++)drop(F,X+Math.cos(seed+i*1.3)*1.7,Y+Math.sin(seed+i*1.3)*1.3,.02+i*.05);break;
   default:for(i=0;i<(stop?5:9);i++)drop(F,X+Math.cos(seed+i*2.4)*(.4+i*.22),Y+Math.sin(seed+i*2.4)*(.3+i*.2),i*.045);if(!stop)put2('ring',F,X,Y,0,1,.16);put2('boom_s',F,X,Y+.04,.6,f,.17)}
  if(stop)for(const q of G.enemies)if(q.hp>0&&Math.hypot(q.x-X,q.y-Y)<rr)hold(F,q.x,q.y,.17);
  at(t0,()=>bits(F,X,Y,.3,12,3.6,2.8))}
 else if(sh==='ring'){put2('ring_l',F,h.x,h.y,0,1,.1);put2('ring',F,h.x,h.y,0,-1,.2);if(M.arc==='cut'||M.arc==='sweep')put2('spin',F,h.x,h.y+.05,.8,f,.07,0,h);
  for(i=0;i<6;i++){const a=seed+i*TAU/6;put2(el,F,h.x+Math.cos(a)*rr*.72,h.y+Math.sin(a)*rr*.6,0,i&1?-1:1,.12+i*.045,1)}at(t0,()=>bits(F,h.x,h.y,.5,14,4,2))}
 else if(sh==='shot'){tl('muzzle',F,h.x+f*.75,h.y+.06,1.25,A,{t:.1,snap:.32});if(h._v)h._v.boom=clock;at(t0,()=>bits(F,h.x+f*.6,h.y,1.1,5,1.6))}
 return true}
// something is held fast: ice for Frost, a closing ring for the others
function hold(F,x,y,t){if(F==='Frost')put2('freeze',F,x,y+.05,0,1,t);else put2('splash',F,x,y+.06,.05,1,t)}
function drop(F,x,y,t){const f=E2('fall',F);if(!f)return;const p=fx('drop',x,y,0,.17);p.ref=f;p.a=6.5;p.b=F;p.t=-t}
// a place on the ground that works for a while
function zone2(q,F,a,left){const n=q.heal>0?'zone_h':'zone',f=E2(n,F);if(!f)return false;cx.globalAlpha=a*.9;fxFrame(f,clock,wx(q.x),wy(q.y,0),1);cx.globalAlpha=1;q._n=q._n||0;while(q._n<q.t*(q.heal>0?4:11)&&left>.1){q._n++;const an=q._n*2.4,d=Math.sqrt((q._n*.618)%1)*q.r*.88,x=q.x+Math.cos(an)*d,y=q.y+Math.sin(an)*d;if(q.heal>0){const p=fx('plus',x,y,.1,.8);p.vz=1.4}else drop(F,x,y,0)}return true}
// shots: skill shots in the shape of the weapon, normal ones small
function shot2(s){const X=window.HZFX2;if(!X||s.kind==='hook'||s.kind==='block')return null;if(s.foe||!s.h||!s.h.id)return s.kind==='blue'?E2('m_moth','gloam'):E2('orb','red');
 if(HERO4[s.h.id]&&(!s.k||OWN[s.k.name]))return null;const w=fam(s.h),M=X.FAM[w.family];return E2(s.k?M.shot:M.shot==='orb'?'orb_s':'dart',w.force)}

// ---------- the monsters: every attack has its own picture, red at the edge (Leander: blue lamps with a dark red edge)
const FO={
 Lash:(e,q,c,a,x,y)=>tl('m_lash',c,x,y+.08,.95,a,{snap:.3}),
 Lunge:(e,q,c,a,x,y)=>tl('m_lunge',c,x,y+.08,.8,a,{len:3.3,base:136}),
 Clamp:(e,q,c,a,x,y)=>{tl('m_clamp',c,x-Math.cos(a)*.3,y+.08,.8,a,{snap:.3});dust(x+Math.cos(a)*1.4,y+Math.sin(a)*1.4,3,.8)},
 'Shell Spin':(e,q,c,a,x,y,L)=>{tl('m_shell',c,x,y+.08,.55,a,{len:L||5,base:216});for(let i=1;i<6;i++)at(i*.045,()=>dust(x+Math.cos(a)*L*i/6,y+Math.sin(a)*L*i/6,1,.4))},
 Swoop:(e,q,c,a,x,y,L)=>tl('m_swoop',c,x,y+.08,1.15,a,{len:L||5,base:210}),
 Snatch:(e,q,c,a,x,y)=>tl('m_snatch',c,x,y+.08,1.1,a,{snap:.3}),
 'Block Swing':(e,q,c,a,x,y)=>{tl('m_swing',c,q.x,q.y+.1,1.15,a,{snap:.3});at(.13,()=>dust(q.x+Math.cos(a)*2,q.y+Math.sin(a)*2,6,1.4))},
 'Block Throw':(e,q,c,a,x,y,L)=>{const X=q.x+Math.cos(a)*L,Y=q.y+Math.sin(a)*L;tl('lance',c,x,y+.05,.9,a,{len:L,base:296});put2('crack',c,X,Y,0,1,.18);put2('m_bite',c,X,Y+.05,0,1,.18);at(.18,()=>dust(X,Y,7,1.8))},
 'Good Morning':(e,q,c,a,x,y)=>{tl('m_bow',c,q.x,q.y+.1,1.2,a,{snap:.3})},
 'Rake Step':(e,q,c,a,x,y,L)=>{tl('m_rake',c,x,y+.08,.35,a,{snap:.3});at(.16,()=>dust(x+Math.cos(a)*3.2,y+Math.sin(a)*3.2,5,1))},
 'Hat Rain':(e,q,c,a,x,y)=>{const A=ATL.hats,R=e.r||1.6;put2('ring',c,e.x,e.y,0,1,.14);for(let i=0;i<11;i++){const M=A&&A.moves['hat_'+(i+1)];if(!M)continue;const d=Math.sqrt((i+.5)/11)*R*.95,p=fx('hatfall',e.x+Math.cos(i*2.4)*d,e.y+Math.sin(i*2.4)*d,0,.24);p.ref=M.frames[0];p.a=6;p.t=-i*.022;p.fl=i&1?-1:1}},
 Around:(e,q,c,a)=>{const f=Math.cos(a)<0?-1:1;put2('m_around',c,q.x,q.y,0,f);at(.1,()=>dust(q.x,q.y,10,8))},
 'Change of Way':(e,q,c,a)=>{const f=Math.cos(a)<0?1:-1;put2('m_around',c,q.x,q.y,0,f);put2('spin',c,q.x,q.y+.05,.4,-f,.06);at(.1,()=>dust(q.x,q.y,10,8))},
 'Heavy Foot':(e,q,c)=>{put2('m_foot',c,e.x,e.y,0,1);at(.02,()=>dust(e.x,e.y,9,4))},
 'Hook Throw':(e,q,c,a,x,y,L)=>{const X=q.x+Math.cos(a)*L,Y=q.y+Math.sin(a)*L;tl('dash',c,x,y+.05,1.2,a,{len:Math.min(L,6),base:172});put2('m_bite',c,X,Y+.05,0,1,.2);at(.2,()=>dust(X,Y,6,1.6))},
 'Drum Slam':(e,q,c)=>{put2('crack',c,e.x,e.y,0,1);put2('ring',c,e.x,e.y,0,1,.03);at(.02,()=>{dust(e.x,e.y,10,3.6);bits('red',e.x,e.y,.2,14,4,3.4)})},
 'Chain Sweep':(e,q,c,a)=>{tl('m_chain',c,q.x,q.y+.12,.75,a,{snap:.2});for(let i=0;i<6;i++){const b=a-1.1+i*.44;at(.02+i*.025,()=>dust(q.x+Math.cos(b)*4.7,q.y+Math.sin(b)*4.7,2,.6))}},
 'Reel In':(e,q,c,a,x,y,L)=>{tl('m_reel',c,x,y+.06,.7,a,{len:L||9,base:352})},
 'Crew Call':(e,q,c)=>{for(let i=0;i<2;i++){tl('sound',c,q.x,q.y+.1,2.4,0,{t:i*.2});tl('sound',c,q.x,q.y+.1,2.4,Math.PI,{t:i*.2})}put2('ring',c,q.x,q.y,0)},
 Snapback:(e,q,c)=>{const R=e.r||6;put2('ring_l',c,q.x,q.y,0,1,.02);put2('ring',c,q.x,q.y,0,-1,.1);for(let i=0;i<16;i++){const a=i*TAU/16+.1,p=tl('m_link',c,q.x+Math.cos(a)*R*.45,q.y+Math.sin(a)*R*.45,.6,a,null);if(p){p.d=.36;p.vx=Math.cos(a)*R*.6/.36;p.vy=Math.sin(a)*R*.6/.36}}at(.05,()=>dust(q.x,q.y,10,6))},
 'Come and See':(e,q,c)=>{put2('m_lamp',c,e.x,e.y+.05,0,1)},
 'Moth to It':(e,q,c,a,x,y,L)=>{tl('muzzle',c,q.x+Math.cos(a)*.8,q.y+.05,1.6,a,{snap:.3});if(e.shape==='line'){const n=Math.round(L/1.25);for(let i=1;i<=n;i++){const X=q.x+Math.cos(a)*L*i/n,Y=q.y+Math.sin(a)*L*i/n;put2('e_ember',c,X,Y-.03,0,i&1?-1:1,.04+i*.045,1);if(i===n)put2('boom_s',c,X,Y+.05,.8,1,.06+i*.045)}at(.12,()=>bits('gloam',q.x+Math.cos(a)*L*.6,q.y+Math.sin(a)*L*.6,.6,10,3));return}put2('e_ember',c,e.x,e.y-.03,0,1,.12,1);put2('boom_s',c,e.x,e.y+.05,.9,1,.12);at(.12,()=>bits('gloam',e.x,e.y,.6,10,3))},
 // the lights of a harbour stand up around the place, then they are fire
 'A Harbour That Is Not There':(e,q,c)=>{const R=e.r||2.3;for(let i=0;i<3;i++)put2('m_lamp',c,e.x+[-.62,.62,0][i]*R,e.y+[-.25,-.25,.5][i]*R,0,i&1?-1:1,i*.07,i<2?1:0);put2('ring',c,e.x,e.y,0,1,.1);put2('boom',c,e.x,e.y+.05,.7,1,.2);for(let i=0;i<5;i++)put2('e_ember',c,e.x+Math.cos(i*1.26)*R*.75,e.y+Math.sin(i*1.26)*R*.62-.03,0,i&1?-1:1,.24+i*.05,1);at(.22,()=>{stop=Math.max(stop,.045);bits('gloam',e.x,e.y,.5,14,4,3)})},
 'Everything You Have':(e,q,c)=>{const R=e.r||2.4;put2('boom',c,e.x,e.y+.05,.9,1);put2('ring',c,e.x,e.y,0,1,.03);for(let i=0;i<5;i++)put2('e_ember',c,e.x+Math.cos(i*1.26)*R*.7,e.y+Math.sin(i*1.26)*R*.6-.03,0,i&1?-1:1,.08+i*.05,1);at(.03,()=>bits('gloam',e.x,e.y,.5,14,4,3))},
 'Lights Out':(e,q,c)=>{put2('m_dark',c,e.shape==='ring'?q.x:e.x,e.shape==='ring'?q.y:e.y,0,1)}
};
function foe2(e){const q=enemy(e.enemy);if(!q||!window.HZFX2)return false;const c=q.kind==='leander'||q.d&&q.d.id==='leander'?'gloam':'red';if(!E2('ring','red'))return false;
 const a=e.dir||0,L=Math.max(1.2,e.len||e.r||3),x=q.x+Math.cos(a)*q.r*.5,y=q.y+Math.sin(a)*q.r*.5;let p=null;const F=FO[e.name];
 if(q.boss)stop=Math.max(stop,.045);
 if(F){F(e,q,c,a,x,y,L);return true}
 // monsters of later chapters: a picture for each shape
 const f=Math.cos(a)<0?-1:1;
 if(e.shape==='arc'){tl((e.r||1.5)<2.3?'slash_l':'cut',c,q.x,q.y+.1,.8+q.r*.4,a,{snap:.3});if((e.r||0)>2)at(.08,()=>dust(x+Math.cos(a)*e.r*.7,y+Math.sin(a)*e.r*.7,5,1.4))}
 else if(e.shape==='line'){if(e.shot)tl('muzzle',c,x,y+.06,.95+(q.z||0),a,{snap:.3});else if(L<4.2)tl('dash',c,x,y+.06,.8+(q.z||0),a,{len:L,base:172});else tl('lance',c,x,y+.06,.8+(q.z||0),a,{len:L,base:296})}
 else if(e.shape==='cone')tl('spray',c,x,y+.1,.8+q.r*.4,a,{snap:.3});
 else if(e.shape==='ring'){put2('ring_l',c,q.x,q.y,0,1);put2('ring',c,q.x,q.y,0,-1,.1);at(0,()=>dust(q.x,q.y,8,3))}
 else if(e.shape==='shot'){put2('boom_s',c,e.x,e.y+.05,.9,f)}
 else{if((e.r||2)>1.7)put2('crack',c,e.x,e.y,0,f);else put2('splash',c,e.x,e.y+.04,0,f);put2('ring',c,e.x,e.y,0,1,.02);put2('boom_s',c,e.x,e.y+.04,.5,f);at(0,()=>dust(e.x,e.y,6,(e.r||2)*1.2))}
 return true}
BIT.gloam=['#ffffff','#80ceff','#17307c'];
// the rim of a red floor once more, over every effect: nothing is brighter than the warning
function redEdge(q){A_();a2.save();a2.beginPath();a2.rect(0,ly(-.2),al.width,((G.ground&&G.ground.y1||7.6)+.4)*TY);a2.clip();pathRed(a2,q,lx(q.x),ly(q.y),1);a2.globalAlpha=.95;a2.strokeStyle=q.dur-q.t<.25?'#fff0dc':'#ff9a80';a2.lineWidth=2;a2.stroke();if(q.dur-q.t>=.25){a2.setLineDash(RUN);a2.lineDashOffset=-real*46;a2.strokeStyle='#fff6e4';a2.stroke();a2.setLineDash(NODASH)}a2.restore()}

// ---------- ultimates: light gathers, the strike comes, the ground glows. Each Force has its own large picture
function steps(L,Q){L.S=Q.sort((a,b)=>a[0]-b[0]);L.i=0}
function ult2(L,dt,air){const F=L.F,X2=window.HZFX2;if(!X2||!E2('u_'+F.toLowerCase(),F))return false;const x=L.x,y=L.y,t=L.t,c=BIT[F],r=L.r*T;
 if(!air){L.t+=dt;if(!L.S)plan(L);while(L.i<L.S.length&&t>=L.S[L.i][0])L.S[L.i++][1]();
  const R=L.sh==='all'?6*T:L.sh==='line'?3*T:Math.min(r,6.4*T),p=Math.min(1,t/.38);if(t<1.15){G_();g2.globalAlpha=t>.7?Math.max(0,1-(t-.7)*2.3):1;dusk(lx(x),ly(y),R*(.5+.5*p),.2+.36*p);if(t<.42){oval(g2,lx(x),ly(y),R*(1.15-.95*p),c[2],5);oval(g2,lx(x),ly(y),R*(1.15-.95*p),c[1],2)}g2.globalAlpha=1}
  return true}
 if(t>.4&&t<.46){cx.globalAlpha=.15;cx.fillStyle=c[0];cx.fillRect(0,0,DW,DH);cx.globalAlpha=1}return true}
function plan(L){const F=L.F,X2=window.HZFX2,h=heroAt(L.id),sh=L.sh=h&&h.d.ult&&h.d.ult.shape||'circle',x=L.x,y=L.y,R=Math.min(L.r,6.4),el=elem(F),u='u_'+F.toLowerCase(),sd=X2.hash(L.id+(L.n||'')),Q=[],cy=v=>Math.max(.3,Math.min(7.4,v));
 const E=(a,d,t,k)=>Q.push([t,()=>{put2(el,F,x+Math.cos(a)*d,cy(y+Math.sin(a)*d*.8),0,k&1?-1:1,0,1)}]);
 Q.push([0,()=>{put2('charge',F,x,y+.05,0,1);if(h)put2('charge',F,h.x,h.y+.05,0,1,0,0,h);bits(F,x,y,.3,10,1.5,3)}]);
 Q.push([.1,()=>{put2('ring',F,x,y,0,1);put2('h_crit',F,x,y+.05,.8,1);stop=Math.max(stop,.03)}]);
 Q.push([.4,()=>{put2('ring_l',F,x,y,0,1);bits(F,x,y,.4,24,6,5);dust(x,y,10,R*1.3);stop=Math.max(stop,.07)}]);
 Q.push([.56,()=>put2('after',F,x,y,0,1)]);
 if(sh==='line'){const a=L.dir||0,n=8;Q.push([.05,()=>tl(F==='Storm'?'lightning':'lance',F,x-Math.cos(a)*L.r/2,y-Math.sin(a)*L.r/2,1.1,a,{len:L.r,base:296})]);
  for(let i=0;i<n;i++){const d=-L.r/2+(i+.5)*L.r/n,s=(i&1?1:-1)*.8;Q.push([.1+i*.045,()=>{put2(el,F,x+Math.cos(a)*d-Math.sin(a)*s,cy(y+Math.sin(a)*d+Math.cos(a)*s),0,i&1?-1:1,0,1);put2('splash',F,x+Math.cos(a)*d,y+Math.sin(a)*d+.2,0,1)}])}
  Q.push([.27,()=>put2(u,F,x,y-.1,0,1,0,1)]);Q.push([.62,()=>tl(F==='Storm'?'lightning':'lance',F,x-Math.cos(a)*L.r/2,y-Math.sin(a)*L.r/2,.8,a,{len:L.r,base:296})])}
 else if(sh==='ring'){Q.push([.27,()=>put2(u,F,x,y-.1,0,1,0,1)]);for(let k=0;k<2;k++)for(let i=0;i<7;i++)E(sd+i*TAU/7+k*.45,R*(.45+k*.42),.36+k*.2+i*.02,i);Q.push([.24,()=>put2('spin',F,x,y+.05,.8,1)]);Q.push([.62,()=>put2('ring_l',F,x,y,0,-1)])}
 else if(sh==='all'){Q.push([.27,()=>put2(u,F,x,y-.1,0,1,0,1)]);for(let k=0;k<2;k++)Q.push([.12+k*.28,()=>{for(const q of G.enemies)if(q.hp>0&&q._v)put2(el,F,q.x,q.y-.05,0,k?-1:1,Math.random()*.08,1)}]);for(const s of[-1,1])Q.push([.5,()=>put2('ring_l',F,x+s*5,y,0,s)])}
 else{Q.push([.27,()=>put2(u,F,x,y-.1,0,1,0,1)]);for(let i=0;i<3;i++)E(sd+i*TAU/3,R*.5,.1+i*.05,i);const n=5+sd%2;for(let i=0;i<n;i++)E(sd*.7+i*TAU/n,R*.78,.5+i*.065,i);Q.push([.5,()=>put2('crack',F,x,y,0,1)])}
 steps(L,Q)}
// the first four keep their own ultimates and get the element of their Force and the glow after it
function ult4(L){const F=L.F;if(!window.HZFX2||!E2('after',F))return;if(!L.S){const x=L.x,y=L.y,R=Math.min(L.r,6),el=elem(F),Q=[[0,()=>{const h=heroAt(L.id);if(h)put2('charge',F,h.x,h.y+.05,0,1,0,0,h)}]],E=(a,d,t,k)=>Q.push([t,()=>put2(el,F,x+Math.cos(a)*d,Math.max(.3,Math.min(7.4,y+Math.sin(a)*d*.8)),0,k&1?-1:1,0,1)]);
  if(L.id==='brisa'){for(let i=0;i<6;i++)E(i*TAU/6,R*.85,.68+i*.04,i);Q.push([.66,()=>{put2('ring_l',F,x,y,0,1);bits(F,x,y,.4,18,6,4)}],[.8,()=>put2('after',F,x,y,0,1)])}
  else if(L.id==='teo'){Q.push([.05,()=>put2('ring_l',F,x,y,0,1)],[.12,()=>{for(const q of G.enemies)if(q.hp>0&&q._v)put2(el,F,q.x,q.y-.05,0,1,Math.random()*.12,1)}],[.3,()=>put2('ring_l',F,x,y,0,-1)],[.5,()=>put2('after',F,x,y,0,1)])}
  else if(L.id==='otta'){const a=L.dir||0;for(let i=0;i<9;i++){const d=-4.2+i*1.05,s=(i&1?1:-1)*.9;Q.push([.16+i*.055,()=>put2(el,F,x+Math.cos(a)*d-Math.sin(a)*s,Math.max(.3,Math.min(7.4,y+Math.sin(a)*d+Math.cos(a)*s)),0,i&1?-1:1,0,1)])}Q.push([.75,()=>put2('after',F,x,y,0,1)])}
  else if(L.id==='ilo')Q.push([.42,()=>{for(const q of G.enemies)if(q.hp>0&&q._v)put2(el,F,q.x,q.y-.05,0,1,Math.random()*.08,1)}]);
  steps(L,Q)}
 while(L.i<L.S.length&&L.t>=L.S[L.i][0])L.S[L.i++][1]()}

// ---------- names of the monsters' skills: a small plate above the head, white star = turn, red = walk out
const plates=new Map();
function plate(t,red){const key=t+(red?1:0);let c=plates.get(key);if(c)return c;const u=DH/540,z=Math.round(17*u),m=mk(4,4).getContext('2d');m.font=`800 ${z}px AS,sans-serif`;const w=Math.ceil(m.measureText(t).width),h=Math.round(z*1.5),p=Math.round(9*u),ic=Math.round(13*u);
 c=mk(w+p*2+ic+4*u,h+4*u,(x,W,H)=>{const b=h/2,y=2*u;x.fillStyle='rgba(14,9,32,.86)';x.beginPath();x.moveTo(b,y);x.lineTo(W-b,y);x.lineTo(W-1,y+b);x.lineTo(W-b,y+h);x.lineTo(b,y+h);x.lineTo(1,y+b);x.closePath();x.fill();x.lineWidth=1.8*u;x.strokeStyle=red?'#ff6a58':'#f4f0ff';x.stroke();const X=p+ic*.5,Y=y+b;x.fillStyle=red?'#ff6a58':'#fff';x.beginPath();if(red){x.moveTo(X,Y-ic*.52);x.lineTo(X+ic*.58,Y+ic*.45);x.lineTo(X-ic*.58,Y+ic*.45)}else for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,r=i%2?ic*.22:ic*.58;x.lineTo(X+Math.cos(a)*r,Y+Math.sin(a)*r)}x.closePath();x.fill();x.font=`800 ${z}px AS,sans-serif`;x.textBaseline='middle';x.fillStyle=red?'#ffd9cf':'#fff';x.fillText(t,p+ic+4*u,Y+u)});plates.set(key,c);return c}

// ---------- the two ropes that close a fight place
function ropes(g){const p=g.place;if(!p||g.phase!=='fight'){RO=0;return}RO=Math.min(1,RO+KT.dt*2.6);const L=g.ground,k=1-(1-RO)*(1-RO);G_();for(const x of[L.x0,L.x1]){const X=lx(x);if(X<-20||X>VW+20)continue;const y0=ly(-.15),y1=ly(L.y1+.15),H=26*k;for(let i=0;i<2;i++){const y=i?y1:y0;g2.fillStyle='rgba(16,10,34,.4)';g2.fillRect(X-5,y-2,11,4)}
  for(let j=0;j<2;j++){const yy=j?-9:-20;g2.strokeStyle='rgb(48,30,36)';g2.lineWidth=5;g2.beginPath();g2.moveTo(X,y0+yy*k);g2.quadraticCurveTo(X+(x===L.x0?-7:7),(y0+y1)/2+yy*k+8,X,y1+yy*k);g2.stroke();g2.strokeStyle='rgb(214,170,100)';g2.lineWidth=3;g2.stroke();g2.strokeStyle='rgb(255,226,160)';g2.lineWidth=1;g2.setLineDash(BEAD2);g2.stroke();g2.setLineDash(NODASH)}
  for(let i=0;i<2;i++){const y=Math.round(i?y1:y0);g2.fillStyle='rgb(40,26,40)';g2.fillRect(X-4,y-Math.round(H)-1,9,Math.round(H)+2);g2.fillStyle='rgb(136,92,60)';g2.fillRect(X-3,y-Math.round(H),7,Math.round(H));g2.fillStyle='rgb(190,138,86)';g2.fillRect(X+1,y-Math.round(H),2,Math.round(H));g2.fillStyle='rgb(255,206,92)';g2.fillRect(X-3,y-Math.round(H),7,3)}}}
let RO=0;const BEAD2=[2,4];

// ---------- the place: five pictures behind each other, each with its own speed
let STAGE=null;
const NEXT={nest:'night'};      // place: look of the last part of the boss fight
function graded(im,g,ov,dy){return mk(im.width,im.height,(x,w,h)=>{x.drawImage(im,0,0);if(g){x.globalCompositeOperation='multiply';x.fillStyle=`rgb(${g.slice(0,3).map(v=>Math.round(v*255)).join(',')})`;x.fillRect(0,0,w,h);if(g.length>5){x.globalCompositeOperation='lighter';x.fillStyle=`rgb(${g.slice(3).join(',')})`;x.fillRect(0,0,w,h)}x.globalCompositeOperation='destination-in';x.drawImage(im,0,0)}if(ov){x.globalCompositeOperation='source-over';x.drawImage(ov,0,dy)}})}
V.stage=function(st){bare();const p=ART.places[st.place];if(!p)return;const boss=!!(st.bossGround&&p.layers.ground_boss),lk=p.looks&&p.looks[st.look]||null,sky=lk&&lk.sky||'sky',g=lk&&lk.grade&&lk.grade.some(v=>v<.995)?lk.grade:null,o={p,len:st.len,boss,pieces:boss?null:(st.pieces||[0,1,2,3,4,0,1,2]).slice(0,Math.ceil(st.len*T/640)),L:{},anim:{far:[],mid:[],ground:[],front:[]}};
 for(const[k,q]of[['sky',sky],['far','far'],['mid','mid'],['ground',boss?'ground_boss':'ground'],['front','front']]){const l=p.layers[q],im=l&&IMG[l[0]+'.webp'];const v=lk&&lk.over&&lk.over[k],ov=v&&IMG[v[0]+'.webp'];if(im)o.L[k]={im:(g||ov)&&k!=='sky'?graded(im,g,ov,v?v[2]-l[2]:0):im,w:l[1],y:l[2],h:l[3]}}
 for(const q of boss&&p.anim_boss?p.anim.filter(a=>a.layer!=='ground').concat(p.anim_boss):p.anim.concat(lk&&lk.anim||[]))if(IMG[q.f+'.webp']&&o.anim[q.layer])o.anim[q.layer].push(q);
 SH.length=0;SHC=`rgba(${p.shadow.join(',')})`;STAGE=o;V.step=p.step;o.next=boss&&NEXT[st.place]&&p.looks&&p.looks[NEXT[st.place]]||null};
// the light changes: every layer gets a second picture (one in each frame, so nothing stops), then both are mixed for some seconds
V.turn=function(){const o=STAGE;if(!o||!o.next||o.L2)return;const n=o.next,p=o.p;o.L2={};o.mix=0;o.A={};o.todo=Object.keys(o.L).map(k=>()=>{const q=k==='sky'?p.layers[n.sky||'sky']:null,im=q&&IMG[q[0]+'.webp'];o.L2[k]=q&&im?{im,w:q[1],y:q[2],h:q[3]}:Object.assign({},o.L[k],{im:graded(o.L[k].im,n.grade)})});for(const k in o.anim)for(const q of o.anim[k])if(!/lamp|glow|flame|glint/.test(q.f))o.todo.push(()=>{if(!o.A[q.f]&&IMG[q.f+'.webp'])o.A[q.f]=graded(IMG[q.f+'.webp'],n.grade)})};
function turning(dt){const o=STAGE;if(!o||!o.next)return;if(!o.L2){const E=G&&G.enemies;if(E)for(let i=0;i<E.length;i++)if(E[i].boss&&E[i].phase>2){V.turn();break}return}if(o.todo.length){o.todo.shift()();return}if(o.mix<1){o.mix=Math.min(1,o.mix+dt/7);if(o.mix===1){o.old=o.L;o.L=o.L2;o.next=null}}}
function both(k,f){const o=STAGE;f(o.L[k]);if(o.next&&o.mix>0&&o.L2[k]){cx.globalAlpha=o.mix;f(o.L2[k]);cx.globalAlpha=1}}
let SHC='rgba(18,14,38,.46)';
// a picture that joins with itself: only the part that can be seen
function strip(im,L,x0,w){const top=BACK+cam.y,y0=Math.max(L.y,top),y1=Math.min(L.y+L.h,top+VH);if(y1<=y0)return;const h=y1-y0,Y=(y0-top)*Z;let sx=((x0%(w*Z))+w*Z)%(w*Z),X=0;while(X<DW){const s=Math.floor(sx/Z),d=sx-s*Z,n=Math.min(w-s,Math.ceil((DW-X+d)/Z));cx.drawImage(im,s,y0-L.y,n,h,X-d,Y,n*Z,h*Z);X+=n*Z-d;sx=0}}
const SPEED={sky:.1,far:.25,mid:.6,front:1.25};
function anims(k){const A=STAGE.anim[k],top=BACK+cam.y;for(let i=0;i<A.length;i++){const q=A[i],im=STAGE.mix>.5&&STAGE.A[q.f]||IMG[q.f+'.webp'],f=Math.floor(real*q.fps)%q.n;for(let j=0;j<q.at.length;j++){const a=q.at[j],Y=(a[1]-top)*Z;if(Y>DH||Y+q.h*Z<0)continue;
  if(k==='ground'){if(STAGE.boss){const X=a[0]*Z-ox;if(X<DW&&X+q.w*Z>0)cx.drawImage(im,f*q.w,0,q.w,q.h,X,Y,q.w*Z,q.h*Z);continue}const p=q.piece?q.piece-1:Math.floor((a[0]+q.w/2)/640);for(let n=0;n<STAGE.pieces.length;n++)if(STAGE.pieces[n]===p){const X=(n*640+a[0]-p*640)*Z-ox;if(X<DW&&X+q.w*Z>0)cx.drawImage(im,f*q.w,0,q.w,q.h,X,Y,q.w*Z,q.h*Z)}continue}
  const w=STAGE.L[k].w*Z;let X=a[0]*Z-Math.round(cam.x*SPEED[k]*Z);X=((X%w)+w)%w;if(X>w-q.w*Z)X-=w;for(;X<DW;X+=w)if(X+q.w*Z>0)cx.drawImage(im,f*q.w,0,q.w,q.h,X,Y,q.w*Z,q.h*Z)}}}
function backdrop(){const L=STAGE&&STAGE.L;if(!L||!L.ground){cx.fillStyle='#2a2350';cx.fillRect(0,0,DW,DH);cx.fillStyle='#4b4468';cx.fillRect(0,wy(0,0),DW,DH);return}
 if(!L.sky||L.sky.h<330){cx.fillStyle='#0d0a1c';cx.fillRect(0,0,DW,DH)}
 for(const k of['sky','far','mid'])if(L[k]){both(k,l=>strip(l.im,l,Math.round(cam.x*SPEED[k]*Z),l.w));if(STAGE.anim[k]&&STAGE.anim[k].length)anims(k)}
 const G=L.ground;if(STAGE.boss)both('ground',l=>strip(l.im,l,ox,l.w));else{const top=BACK+cam.y,y0=Math.max(G.y,top),y1=Math.min(G.y+G.h,top+VH),P=STAGE.pieces;for(let i=0;i<P.length;i++){const X=i*640*Z-ox;if(X>=DW||X+640*Z<=0)continue;cx.drawImage(G.im,P[i]*640,y0-G.y,640,y1-y0,X,(y0-top)*Z,640*Z,(y1-y0)*Z)}}anims('ground')}
function foreground(){const L=STAGE&&STAGE.L.front;if(L)both('front',l=>strip(l.im,l,Math.round(cam.x*SPEED.front*Z),l.w))}

// ---------- camera: left and right only. It walks with the team, stands still in a fight and can look at something for a moment
V.look=(x,sec)=>{cam.look={x,t:sec}};
V.camera=function(g,dt){const t=g.team,max=(STAGE?STAGE.len:80)*T-VW;let gx,k=4.2;if(cam.look){cam.look.t-=dt;gx=cam.look.x*T-VW*.56;k=4.5;if(cam.look.t<=0)cam.look=null}
 else if(g.phase==='fight'&&g.place){const L=g.ground,c=g.place.x*T-VW/2;let hi=L.x1+.8,at1=0;if(g.things)for(let i=0;i<g.things.length;i++){const q=g.things[i];if(q.kind==='bridge7'&&q.n<3)hi=Math.max(hi,q.x0+6.6);if(q.kind==='door'&&q.x>L.x1-2&&q.x<L.x1+4){hi=Math.max(hi,q.x+3);if(q.state==='opens')at1=1}}const a=Math.min(c,(L.x0-.8)*T),b=Math.max(c,hi*T-VW),u=at1||Math.max(0,Math.min(1,(t.x-L.x0)/(L.x1-L.x0)));gx=a+(b-a)*u*u*(3-2*u)}else if(g.phase==='won'||g.phase==='lost')gx=cam.x;else{const f=Math.cos(t.dir)<-.3&&t.moving?.62:.38;cam.f=cam.f==null?f:cam.f+(f-cam.f)*(1-Math.exp(-dt*2.4));gx=t.x*T-VW*cam.f;k=6}
 gx=Math.max(0,Math.min(max,gx));if(!cam.set){cam.x=gx;cam.set=true}else cam.x+=(gx-cam.x)*(1-Math.exp(-dt*k));if(max<=0)cam.x=max/2;ox=Math.round(cam.x*Z);oy=Math.round(cam.y*Z)};
V.toWorld=(sx,sy,o)=>{o.x=(sx*kx+ox)/Z/T;o.y=(sy*ky+oy)/Z/TY;return o};
V.toScreen=(x,y,z,o)=>{o.x=(x*T*Z-ox)/kx;o.y=((y*TY-(z||0)*TZ)*Z-oy)/ky;return o};
// the enemy under the finger: a generous area of at least 48 CSS px, the nearest one wins
V.pick=function(g,sx,sy){const X=(sx*kx+ox)/Z,Y=(sy*ky+oy)/Z,m=22*kx/Z+4;let best=null,bd=1e9;
 for(let i=0;i<g.enemies.length;i++){const e=g.enemies[i];if(e.move==='die'||e.hp<=0)continue;const r=e._v,A=r&&r.atl,th=e.thing||e.d&&e.d.thing,h=th?150:(A?A.h:60),w=th?52:(A?A.w:60)*.42,cx0=e.x*T,cy0=e.y*TY-(e.z||0)*TZ-h*.45;
  const dx=Math.max(0,Math.abs(X-cx0)-Math.max(0,w-8)),dy=Math.max(0,Math.abs(Y-cy0)-Math.max(0,h*.45-8));if(dx>m||dy>m||dx*dx+dy*dy>m*m)continue;const d=Math.hypot(X-cx0,(Y-cy0)*.8)-(e.thing?14:0);if(d<bd){bd=d;best=e}}
 return best};

// ---------- drawing helpers. All world places are in tiles; w... gives device pixels
const wx=x=>Math.round(x*T*Z)-ox,wy=(y,z)=>Math.round((y*TY-z*TZ)*Z)-oy;
function put(im,X,Y){const w=im.width*Z,h=im.height*Z;if(X>DW||Y>DH||X+w<0||Y+h<0)return;cx.drawImage(im,X,Y,w,h)}
function mid(im,x,y,z){put(im,wx(x)-(im.width>>1)*Z,wy(y,z)-(im.height>>1)*Z)}
const FALL={run:['run','walk','idle'],walk:['walk','run','idle'],attack:['attack','hit','skill','idle'],skill:['skill','attack','idle'],block:['block','skill','idle'],hurt:['hurt','idle'],down:['down','hurt','idle'],ult:['ult','skill','attack','idle'],windup:['windup','skill','attack','idle'],hit:['hit','attack','idle'],stun:['stun','dizzy','open','rest','hurt','idle'],die:['die','down','rest','hurt','idle'],leave:['walk','run','idle'],idle:['idle'],tuck:['tuck','idle'],rise:['rise','idle'],jump:['jump','walk','idle']};
// bosses have their own names for each attack (atlas: attacks). b_ = moves of the second phase
function move(A,m,e){if(m==='die'&&e&&!A.moves.die&&A.moves.rest)return A.moves.rest;const at=e&&e.attack;let k=null;if(at&&A.attacks&&A.attacks[at])k=A.attacks[at][m==='windup'?0:m==='hit'?1:m==='stun'?2:9];const b=e&&e.phase>2&&A.moves.c_idle?'c_':e&&e.phase>1&&A.moves.b_idle?'b_':'';if(e&&e.pose&&(m==='idle'||m==='walk'||m==='hurt'||m==='stun')&&(A.moves[b+e.pose]||A.moves[e.pose]))return A.moves[b+e.pose]||A.moves[e.pose];if(k&&A.moves[k])return b&&A.moves[b+k]||A.moves[k];if(!FALL[m]){const q=A.moves[b+m]||A.moves[m];if(q)return q}if(b){const L=FALL[m]||FALL.idle;for(let i=0;i<L.length;i++)if(A.moves[b+L[i]])return A.moves[b+L[i]]}const L=FALL[m]||FALL.idle;for(let i=0;i<L.length;i++)if(A.moves[L[i]])return A.moves[L[i]];return A.moves.idle}
let bob=0;
function frame(A,m,mt,r,e){if(m==='idle'&&A.moves.blink&&r&&(r.an*1.7+clock)%4.1<.12){bob=0;return A.moves.blink.frames[0]}const M=move(A,m,e&&!e.d.combo?e:null),n=M.frames.length;let i;bob=0;
 if(m==='idle'||m==='run'||m==='walk'||m==='stun'&&M.loop){i=Math.floor((m==='idle'?r.an+clock:r.an)*M.fps)%n;if(n===1)bob=m==='idle'?Math.round(Math.sin((r.an+clock)*3)*.6+.6):Math.abs(Math.round(Math.sin(r.an*11)*3))}
 else if(m==='attack'&&e&&e.d&&e.d.combo&&e.d.combo[e.swing|0]){const c=e.d.combo[e.swing|0],h=M.hit_frame!=null?M.hit_frame:M.hit?M.hit[0]:n>>1;i=mt<c[2]?Math.floor(mt/c[2]*h):h+Math.floor((mt-c[2])/Math.max(.05,c[1]-c[2])*(n-h))}
 else if(m==='skill'){const h=M.hit_frame!=null?M.hit_frame:1;i=mt<.16?Math.floor(mt/.16*h):h+Math.floor((mt-.16)/.34*(n-h))}
 else if(e&&A.moves.run&&(m==='windup'||m==='hit')){const h=M.hit_frame!=null?M.hit_frame:n>>1;i=m==='windup'?Math.min(Math.max(0,h-1),Math.floor(mt*M.fps*.8)):Math.min(n-1,Math.max(0,h-1)+Math.floor(mt*M.fps))}
 else if(m==='ult'){const q=M.hold_loop;i=Math.floor(mt*M.fps);if(q&&i>q[1])i=q[0]+(i-q[0])%(q[1]-q[0]+1)}
 else if(m==='block'&&M.hold!=null)i=Math.min(M.hold,Math.floor(mt*M.fps));
 else if(M.loop)i=Math.floor((m==='hit'?clock:mt)*M.fps)%n;else i=Math.floor(mt*M.fps);
 return M.frames[i<0?0:i>=n?n-1:i]}
function sprite(im,f,X,Y,face){const w=f.w*Z,h=f.h*Z;if(face<0){cx.setTransform(-1,0,0,1,X,0);cx.drawImage(im,f.x,f.y,f.w,f.h,f.ox*Z,Y+f.oy*Z,w,h);cx.setTransform(1,0,0,1,0,0)}else cx.drawImage(im,f.x,f.y,f.w,f.h,X+f.ox*Z,Y+f.oy*Z,w,h)}
const G_=(m)=>{if(!gDirty){gDirty=true;g2.setTransform(1,0,0,1,0,0);g2.clearRect(0,0,gl.width,gl.height)}};
const A_=(m)=>{if(!aDirty){aDirty=true;a2.setTransform(1,0,0,1,0,0);a2.clearRect(0,0,al.width,al.height)}};
let gx0=0,gy0=0;                     // corner of the small layers in game pixels
const lx=x=>x*T-gx0,ly=(y,z)=>y*TY-(z||0)*TZ-gy0;

// ---------- red floors
let stripeP=null;
function pathRed(c,q,X,Y,p){const t=q.shape,r=q.r*T;c.beginPath();c.setTransform(1,0,0,KY,X,Y);
 if(t==='line'){const L=q.len*T*p,w=(q.w||1)*T/2,a=Math.cos(q.dir),b=Math.sin(q.dir);c.moveTo(-b*w,a*w);c.lineTo(a*L-b*w,b*L+a*w);c.lineTo(a*L+b*w,b*L-a*w);c.lineTo(b*w,-a*w);c.closePath()}
 else if(t==='arc'){const h=(q.ang||2)/2;c.moveTo(0,0);c.arc(0,0,r*p,q.dir-h,q.dir+h);c.closePath()}
 else if(t==='ring'){const A=Math.min(q.r,q.r2||0)*T,B=Math.max(q.r,q.r2||0)*T;c.arc(0,0,A+(B-A)*p,0,TAU);if(A>2){c.moveTo(A,0);c.arc(0,0,A,0,TAU,true)}}
 else c.arc(0,0,r*p,0,TAU);c.setTransform(1,0,0,1,0,0)}
function red(q){G_();g2.save();g2.beginPath();g2.rect(0,ly(-.2),gl.width,((G.ground&&G.ground.y1||7.6)+.4)*TY);g2.clip();red2(q);g2.restore()}
function red2(q){const X=lx(q.x),Y=ly(q.y),p=Math.max(0,Math.min(1,q.t/q.dur)),last=q.dur-q.t<.25;
 pathRed(g2,q,X,Y,1);g2.fillStyle='rgba(176,34,52,.38)';g2.fill();
 if(p>.02){pathRed(g2,q,X,Y,p);if(!stripeP)stripeP=g2.createPattern(S.stripe,'repeat');const sx=-(gx0%S.stripe.width),sy=-(gy0%S.stripe.height);g2.setTransform(1,0,0,1,sx,sy);g2.fillStyle=stripeP;g2.fill();g2.setTransform(1,0,0,1,0,0);if(last&&(real*14&1)){g2.fillStyle='rgba(255,150,110,.35)';g2.fill()}
  if(p<.97){g2.strokeStyle='rgba(255,214,190,.9)';g2.lineWidth=1.5;g2.stroke()}}
 pathRed(g2,q,X,Y,1);const born=Math.max(0,1-q.t*7);g2.strokeStyle='rgba(255,70,60,'+(.2+.4*born+(last?.2:0)).toFixed(2)+')';g2.lineWidth=8+14*born;g2.stroke();g2.strokeStyle='rgba(60,10,30,.85)';g2.lineWidth=4;g2.stroke();g2.strokeStyle=last?'#ffe2c8':'rgb(255,128,104)';g2.lineWidth=2;g2.stroke();
 if(!last){g2.setLineDash(RUN);g2.lineDashOffset=-real*46;g2.strokeStyle='#fff0d8';g2.stroke();g2.setLineDash(NODASH)}}
const RUN=[9,23];

// ---------- zones on the ground
// the light goes out around an ultimate: four steps, no hard edge
function dusk(X,Y,R,a){g2.fillStyle='rgba(12,8,30,'+a*.36+')';for(let i=0;i<4;i++){const r=R*(1.06-i*.13);g2.beginPath();g2.ellipse(X,Y,r,r*KY,0,0,TAU);g2.fill()}}
function oval(c,x,y,r,col,w){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(x,y,Math.max(.5,r),Math.max(.5,r*KY),0,0,TAU);c.stroke()}
function zone(q){const x=q.x,y=q.y,left=q.dur-q.t,a=Math.min(1,q.t*6,q.dur>0?Math.max(0,left*3):1);const k=q.kind,own=q.own!=null&&G.heroes[q.own],F=own?forceOf(own):'Wind',main=!own||HERO4[own.id],n=!main&&k!=='pull'?null:k==='broth'?'broth':k==='shadow'?'kite_shadow':k==='pull'?'undertow':null,f=n&&FX[n];
 if(!main&&k!=='pull'&&zone2(q,F,a,left))return;
 if(f&&k!=='shadow'){cx.globalAlpha=k==='pull'?Math.max(.35,a):k==='broth'?a*.82:a;fxFrame(f,clock,wx(x),wy(y,0),1);cx.globalAlpha=1;if(k==='broth'){q._n=q._n||0;while(q._n<q.t*7&&left>.2){const i=q._n++,an=i*2.4,d=Math.sqrt((i*.618)%1)*q.r*.8,p=fx('steam',x+Math.cos(an)*d,y+Math.sin(an)*d,.1,.95);p.ref=S.soup;p.vz=1.5;p.a=i}}return}
 G_();const X=lx(x),Y=ly(y),r=q.r*T;g2.globalAlpha=a;
 if(!main){const c=BIT[F];g2.fillStyle=c[1];g2.globalAlpha=a*.2;g2.beginPath();g2.ellipse(X,Y,r,r*KY,0,0,TAU);g2.fill();g2.globalAlpha=a;oval(g2,X,Y,r,LOW,4);oval(g2,X,Y,r,c[1],2);const w=(clock*.7)%1;g2.globalAlpha=a*(1-w);oval(g2,X,Y,r*w,c[0],1.6);g2.globalAlpha=1;q._n=q._n||0;const heal=q.heal>0;while(q._n<q.t*(heal?5:16)&&left>.1){q._n++;const an=Math.random()*TAU,d=Math.sqrt(Math.random())*q.r*.9,X1=x+Math.cos(an)*d,Y1=y+Math.sin(an)*d;if(heal){const p=fx('plus',X1,Y1,.1,.8);p.vz=1.4}else{const p=fx('fallbit',X1,Y1,0,.26);p.ref=c;p.a=5}}return}
 if(k==='broth'){g2.fillStyle='rgba(255,176,66,.5)';g2.beginPath();g2.ellipse(X,Y,r,r*KY,0,0,TAU);g2.fill();oval(g2,X,Y,r-1,'rgb(255,214,120)',2)}
 else if(k==='shadow'){g2.fillStyle='rgba(16,52,40,.3)';g2.beginPath();g2.ellipse(X,Y,r,r*KY,0,0,TAU);g2.fill();g2.setLineDash(OWNDASH);g2.lineDashOffset=clock*9;oval(g2,X,Y,r-1,'rgba(12,34,30,.7)',4);oval(g2,X,Y,r-1,'rgb(162,236,140)',2);g2.setLineDash(NODASH);const w=r*.3;g2.fillStyle='rgba(12,34,30,.45)';g2.beginPath();g2.moveTo(X,Y-w*.8);g2.lineTo(X+w,Y);g2.lineTo(X,Y+w*.8);g2.lineTo(X-w,Y);g2.closePath();g2.fill()}
 else if(k==='rain'){g2.fillStyle='rgba(40,120,60,.26)';g2.beginPath();g2.ellipse(X,Y,r,r*KY,0,0,TAU);g2.fill();oval(g2,X,Y,r,'rgb(24,50,40)',4);oval(g2,X,Y,r,'rgb(170,240,140)',2);
  if(q._n==null)q._n=0;while(q._n<q.t*30&&left>.1){q._n++;const an=Math.random()*TAU,d=Math.sqrt(Math.random())*q.r*.92,X1=x+Math.cos(an)*d,Y1=y+Math.sin(an)*d;if(q._n%3===0&&E2('fall',F))drop(F,X1,Y1,0);else{const p2=fx('rain',X1,Y1,0,.24);p2.a=6.5}if(q._n%9===0)put2('ring',F,x,y,0,q._n%2?1:-1)}}
 else for(let i=0;i<4;i++){const t=1-((clock*1.8+i/4)%1);g2.globalAlpha=a*(1-t*.6);oval(g2,X,Y,r*t,i%2?'rgb(150,250,246)':'rgb(60,196,214)',2)}
 g2.globalAlpha=1}
const NODASH=[],OWNDASH=[10,7],HERO4={brisa:1,teo:1,otta:1,ilo:1};

// ---------- marks of the own passives (g.marks, game/traits_*.js): a pinwheel on the floor, the thin ring of the best distance
const PW=['#4fe3dc','#fff6dc'],RING=[9,9];
function mark(q){const h=G.heroes[q.own];if(q.kind==='ring'){if(!h||h.down||G.phase!=='fight')return;const v=h._v||h,on=h.trait.n>0;G_();const X=lx(v.x),Y=ly(v.y);g2.setLineDash(RING);g2.lineDashOffset=clock*8;g2.globalAlpha=on?.85:.45;oval(g2,X,Y,q.r2*T,LOW,4);oval(g2,X,Y,q.r2*T,'rgb(206,172,255)',2);g2.globalAlpha*=.6;oval(g2,X,Y,q.r*T,'rgb(206,172,255)',2);g2.setLineDash(NODASH);g2.globalAlpha=1;return}
 if(q.kind!=='pinwheel')return;const X=Math.round(wx(q.x)),Y=Math.round(wy(q.y,0)),a=Math.min(1,q.t*5,(q.dur-q.t)*2);if(a<=0)return;
 const y=Y-24*Z,p=(clock*10|0)%2,R=(x0,y0,w,k,c)=>{cx.fillStyle=c;cx.fillRect(X+x0*Z,y+y0*Z,w*Z,k*Z)};
 cx.globalAlpha=a*.3;cx.fillStyle=LOW;cx.beginPath();cx.ellipse(X,Y,8*Z,3*Z,0,0,TAU);cx.fill();cx.globalAlpha=a;R(-2,0,4,24,LOW);R(-1,0,2,23,'#b98a56');
 const D=p?[[-10,-10],[2,-10],[2,2],[-10,2]]:[[-4,-13],[5,-4],[-4,5],[-13,-4]];for(const d of D)R(d[0]-1,d[1]-1,10,10,LOW);D.forEach((d,i)=>{R(d[0],d[1],8,8,PW[i%2]);R(d[0]+(i%3?0:4),d[1]+(i>1?0:4),4,4,i%2?'#d9c9a4':'#2aa7b4')});R(-3,-3,6,6,LOW);R(-2,-2,4,4,'#ffc93c');cx.globalAlpha=1}
// ---------- a stack of holed stones, a price tag, a goat
const CAIRN=[[18,8,-1],[14,7,1],[11,6,-1],[7,5,0]];
function mark1(q){if(q.kind!=='cairn')return;const a=Math.min(1,(q.dur-q.t)*2);if(a<=0)return;const X=Math.round(wx(q.x)),Y=Math.round(wy(q.y,0)),B=(x,y,w,h,c)=>{cx.fillStyle=c;cx.fillRect(X+x*Z,Y+y*Z,w*Z,h*Z)};
 cx.globalAlpha=a*.3;cx.fillStyle=LOW;cx.beginPath();cx.ellipse(X,Y,13*Z,4*Z,0,0,TAU);cx.fill();cx.globalAlpha=a;let y=0;
 for(let i=0;i<4;i++){const[w,h,s]=CAIRN[i],up=Math.max(0,1-(q.t-i*.09)*7);if(q.t<i*.09)break;const top=Math.round(y-h-up*up*22),x=s-(w>>1);B(x,top,w,h,LOW);B(x+1,top-1,w-2,h+2,LOW);B(x+1,top+1,w-2,h-2,'#8d88b4');B(x+2,top,w-4,h,'#8d88b4');B(x+2,top,w-4,2,'#c9c4e6');B(x+2,top+h-2,w-4,1,'#5f5a8c');B(s-1,top+(h>>1)-1,3,2,LOW);y-=h}
 if(q.t>.5){const k=(clock*.9+q.x)%1;cx.globalAlpha=a*(1-k)*.9;for(const s of[-1,1]){B(s*(12+Math.round(k*9))-(s<0?1:0),-22,2,7,'#cbb4ff');B(s*(14+Math.round(k*9))-(s<0?1:0),-20,1,3,'#fff')}}cx.globalAlpha=1}
function tags(e,X,Y,g){const w=(e.boss?36:e.r>.75?26:22)*Z,B=(x,y,w2,h2,c)=>{cx.fillStyle=c;cx.fillRect(x*Z,y*Z,w2*Z,h2*Z)};
 if(e.tag){const x=Math.round((X+w)/Z),y=Math.round(Y/Z)+Math.round(Math.sin(real*3+e.id)),p=e.price||0,c=p>=10?'#ffc93c':p>4?'#ffe08a':'#fff6dc';B(x-4,y-3,5,1,LOW);B(x,y-5,14,10,LOW);B(x-1,y-3,1,6,LOW);B(x+1,y-4,12,8,c);B(x,y-2,1,4,c);B(x+2,y-1,2,2,LOW);B(x+6,y-2,Math.min(6,1+Math.round(p/2)),1,'#8a4b2a');B(x+6,y+1,5,1,'#8a4b2a')}
 if(e.goat>g.t){const x=Math.round((X-w)/Z)-12,y=Math.round(Y/Z)-6;B(x+1,y,3,6,LOW);B(x+9,y,3,6,LOW);B(x+2,y+1,1,4,'#e3c389');B(x+10,y+1,1,4,'#e3c389');B(x+2,y+4,9,9,LOW);B(x,y+5,13,4,LOW);B(x+1,y+6,2,2,'#d9d2c0');B(x+10,y+6,2,2,'#d9d2c0');B(x+3,y+5,7,7,'#fff6dc');B(x+4,y+7,2,1,LOW);B(x+7,y+7,2,1,LOW);B(x+5,y+10,3,1,'#c98f86')}}
// ---------- a cloud, iron animals, a fence post, copper rods, a padlock
// each picture: size, colours (light, middle, dark), round parts [x, y, half width, half height], then single boxes [x, y, w, h, colour]
const IR4=['#cdd3e2','#8c95ac','#565e78'],INK4='#1c1626',PIC4={
 cloud:{w:46,h:24,c:['#ffffff','#dbe8fa','#9db2dc'],r:[[11,15,9,6],[20,10,10,9],[31,11,9,8],[37,16,7,5],[23,17,14,5]]},
 frog:{w:32,h:23,c:IR4,r:[[16,13,11,7],[9,6,4,4],[22,6,4,4],[6,18,5,3],[26,18,5,3],[16,17,8,4]],b:[[8,4,3,3,INK4],[21,4,3,3,INK4],[8,4,1,1,'#fff'],[21,4,1,1,'#fff'],[9,12,14,1,INK4],[8,11,1,1,INK4],[23,11,1,1,INK4],[14,17,4,1,'#565e78']]},
 hedgehog:{w:36,h:24,c:IR4,r:[[15,14,12,8],[28,17,5,4],[8,21,3,2],[20,21,3,2],[5,8,1.5,4],[10,5,1.5,4],[16,4,1.5,4],[22,6,1.5,4],[3,13,3,1.5]],b:[[29,15,2,2,INK4],[32,17,2,2,INK4],[8,10,2,2,'#565e78'],[13,8,2,2,'#565e78'],[18,10,2,2,'#565e78'],[11,14,2,2,'#565e78'],[17,15,2,2,'#565e78']]},
 whale:{w:48,h:26,c:IR4,r:[[30,15,16,9],[14,12,7,4],[6,6,5,2.5],[9,9,3,5],[26,23,5,2]],b:[[38,12,2,2,INK4],[34,18,11,1,INK4],[33,17,1,1,INK4],[24,20,14,1,'#565e78'],[28,3,2,2,INK4]]},
 post:{w:12,h:36,b:[[2,0,8,36,INK4],[3,1,6,34,'#8a5c38'],[3,1,2,34,'#c08e58'],[8,1,1,34,'#5f3d24'],[4,0,4,1,INK4],[0,6,12,6,INK4],[1,7,10,4,'#d07a3c'],[1,7,10,1,'#ffc08a'],[0,18,12,6,INK4],[1,19,10,4,'#d07a3c'],[1,19,10,1,'#ffc08a'],[4,14,1,3,'#5f3d24'],[5,27,1,5,'#5f3d24']]},
 rod:{w:6,h:20,b:[[0,0,6,6,INK4],[1,1,4,4,'#ffb36b'],[1,1,2,2,'#ffe3c4'],[1,5,4,15,INK4],[2,5,2,14,'#d07a3c'],[2,5,1,14,'#ffb36b']]},
 lock:{w:16,h:20,b:[[3,0,10,10,INK4],[2,2,12,8,INK4],[4,2,8,7,'#cdd3e2'],[6,4,4,6,INK4],[0,8,16,12,INK4],[1,9,14,10,'#ffc93c'],[1,9,14,2,'#ffe99a'],[1,17,14,2,'#c98f2a'],[13,11,2,6,'#c98f2a'],[7,12,3,3,INK4],[8,14,1,3,INK4]]}},MADE4={};
function pic4(n){let c=MADE4[n];if(c)return c;const p=PIC4[n],w=p.w,h=p.h,R=p.r||[],In=(x,y)=>R.some(r=>((x+.5-r[0])/r[2])**2+((y+.5-r[1])/r[3])**2<1);c=MADE4[n]=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d'),B=(x,y,a,b,k)=>{q.fillStyle=k;q.fillRect(x,y,a,b)};
 if(R.length)for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(In(x,y))B(x,y,1,1,!In(x+1,y-2)?p.c[0]:!In(x-1,y+3)?p.c[2]:p.c[1]);else if(In(x-1,y)||In(x+1,y)||In(x,y-1)||In(x,y+1))B(x,y,1,1,INK4);for(const b of p.b||[])B(...b);return c}
function put4(n,X,Y,flip){const c=pic4(n),w=c.width*Z,h=c.height*Z,x=Math.round(X-w/2),y=Math.round(Y-h);if(flip){cx.save();cx.translate(x+w,y);cx.scale(-1,1);cx.drawImage(c,0,0,w,h);cx.restore()}else cx.drawImage(c,x,y,w,h)}      // the middle of its lower edge stands on X, Y
function mark4(q,over){const X=wx(q.x);if(over){if(q.kind!=='cloud'||G.phase==='won')return;const Y=wy(q.y,3.4)+Math.round(Math.sin(clock*1.7)*2)*Z,n=q.hard?9:4;for(let i=0;i<n;i++){const u=(clock*1.5+i*.37)%1,x=Math.round(X+((i*11)%31-15)*Z),y=Math.round(Y+(u*92)*Z);cx.globalAlpha=.9*(1-u*.6);cx.fillStyle=LOW;cx.fillRect(x-Z,y,3*Z,6*Z);cx.fillStyle=i&1?'#8fd0ff':'#e6f4ff';cx.fillRect(x,y,Z,5*Z)}cx.globalAlpha=1;put4('cloud',X,Y);return}
 const Y=wy(q.y,0),a=q.dur?Math.min(1,(q.dur-q.t)*2):1;if(a<=0||q.kind!=='animal'&&q.kind!=='post')return;cx.globalAlpha=a*.3;cx.fillStyle=LOW;cx.beginPath();cx.ellipse(X,Y,(q.kind==='post'?9:16)*Z,4*Z,0,0,TAU);cx.fill();cx.globalAlpha=a;
 if(q.kind==='animal'){const u=Math.min(1,q.t*3);put4(q.look,X,Y+2*Z-Math.round(Math.sin(u*Math.PI)*14)*Z,q.flip);cx.globalAlpha=1;return}
 const u=Math.max(0,1-q.t*7);put4('post',X,Y+Z-Math.round(u*u*26)*Z);G_();const X1=lx(q.x),Y1=ly(q.y);g2.setLineDash(OWNDASH);g2.lineDashOffset=clock*6;g2.globalAlpha=a*.55;oval(g2,X1,Y1,q.r*T,LOW,3);oval(g2,X1,Y1,q.r*T,'rgb(142,180,255)',1.5);g2.setLineDash(NODASH);g2.globalAlpha=1;
 if((clock*3+q.x|0)%4===0){cx.fillStyle='#fff';const k=(clock*20|0)%5;cx.fillRect(X+(k*3-7)*Z,Y-(33-k*2)*Z,3*Z,Z);cx.fillStyle='#8fb4ff';cx.fillRect(X+(k*3-6)*Z,Y-(32-k*2)*Z,Z,3*Z)}cx.globalAlpha=1}
function tags4(e,X,Y,h){if(e.rods>0)for(let i=0;i<e.rods;i++)put4('rod',X+(i-1)*9*Z,Y-Math.round(h*(.6+(i&1)*.12))*Z,i===2);if(e.lock)put4('lock',X+Math.round(e.r*14)*Z,Y+2*Z)}
// ---------- the hull. Places in tiles: forward, side
const PL={bow:[1.7,0],port:[.2,-1.4],star:[.2,1.4],stern:[-1.6,0]};V.PLACES=PL;
const HF=new Float32Array(41),HS=new Float32Array(41);for(let i=0;i<=40;i++){const u=i/40;HF[i]=-2.75+u*5.7;HS[i]=2.25*Math.pow(Math.sin(Math.PI*Math.min(1,u*.9+.1)),.62)*(1-Math.pow(u,5))}
const aim={on:false,x:0,y:0,dir:0,fx:0,fy:0,t:0,open:0,ok:true};V.aim=aim;
function hullPath(c,X,Y,k){const a=Math.cos(aim.dir)*T,b=Math.sin(aim.dir)*T;c.beginPath();for(let i=0;i<=40;i++){const f=HF[i]*k,s=HS[i]*k,x=X+f*a-s*b,y=Y+(f*b+s*a)*KY;i?c.lineTo(x,y):c.moveTo(x,y)}for(let i=40;i>=0;i--){const f=HF[i]*k,s=-HS[i]*k;c.lineTo(X+f*a-s*b,Y+(f*b+s*a)*KY)}c.closePath()}
function hull(g){G_();const X=lx(aim.x),Y=ly(aim.y),o=Math.min(1,aim.open*9),k=.75+.25*o+(o<1?0:0),a=Math.cos(aim.dir)*T,b=Math.sin(aim.dir)*T;
 hullPath(g2,X,Y,k);g2.fillStyle='rgba(70,226,226,.23)';g2.fill();g2.lineJoin='round';g2.strokeStyle='rgb(20,14,44)';g2.lineWidth=6;g2.stroke();g2.strokeStyle='rgb(58,214,216)';g2.lineWidth=4;g2.stroke();
 g2.setLineDash(BEAD);g2.lineDashOffset=-real*22;g2.strokeStyle='rgb(236,255,255)';g2.lineWidth=2;g2.stroke();g2.setLineDash(NODASH);
 for(let p=0;p<2;p++){g2.strokeStyle=p?'rgb(255,222,120)':'rgba(40,24,50,.86)';g2.lineWidth=p?2:4;g2.beginPath();for(let f=-2.3;f<2.7;f+=.5){g2.moveTo(X+f*a,Y+f*b*KY);g2.lineTo(X+(f+.28)*a,Y+(f+.28)*b*KY)}g2.stroke()}
 for(let i=0;i<g.heroes.length;i++){const h=g.heroes[i],p=PL[h.place]||PL.bow,x=X+(p[0]*a-p[1]*b)*k,y=Y+(p[0]*b+p[1]*a)*k*KY;g2.fillStyle='rgba(18,14,38,.4)';g2.beginPath();g2.ellipse(x,y,20,8.4,0,0,TAU);g2.fill();const c=h.place==='bow';const F=FX[c?'place_lead':'place'];if(F){const q=F.frames[Math.floor(real*F.fps)%F.frames.length];g2.drawImage(F.im,q.x,q.y,q.w,q.h,Math.round(x)+q.ox,Math.round(y)+q.oy,q.w,q.h)}else oval2(x,y,c?'#ffd254':'rgb(190,250,250)')}}
// the gold arrow lies over the figures: the direction is what the player looks for
function hullArrow(){A_();const X=lx(aim.x),Y=ly(aim.y),a=Math.cos(aim.dir)*T,b=Math.sin(aim.dir)*T,q=Math.sin(real*7)*.1+.15;a2.globalAlpha=.5;hullPath(a2,X,Y,1);a2.lineJoin='round';a2.strokeStyle='rgb(120,244,244)';a2.lineWidth=2;a2.stroke();a2.globalAlpha=1;a2.beginPath();vert(4.5+q,0,X,Y,a,b,1);vert(3.3+q,-1,X,Y,a,b);vert(3.65+q,0,X,Y,a,b);vert(3.3+q,1,X,Y,a,b);a2.closePath();a2.fillStyle='rgb(255,214,92)';a2.strokeStyle='rgb(40,24,50)';a2.lineWidth=4;a2.lineJoin='round';a2.stroke();a2.fill();a2.beginPath();vert(4.5+q,0,X,Y,a,b,1);vert(3.3+q,-1,X,Y,a,b);vert(3.65+q,0,X,Y,a,b);a2.closePath();a2.fillStyle='rgba(255,246,200,.75)';a2.fill()}
const BEAD=[3,11];
function oval2(x,y,c){g2.strokeStyle='rgba(20,14,44,.8)';g2.lineWidth=4;g2.beginPath();g2.ellipse(x,y,25,11,0,0,TAU);g2.stroke();g2.strokeStyle=c;g2.lineWidth=2;g2.stroke()}
function vert(f,s,X,Y,a,b,m){const x=X+f*a-s*b,y=Y+(f*b+s*a)*KY;m?a2.moveTo(x,y):a2.lineTo(x,y)}
function hullGhosts(g){const a=Math.cos(aim.dir),b=Math.sin(aim.dir),fc=a<-.05?-1:1,al0=.5+.16*Math.sin(real*8);
 for(let i=0;i<4;i++)GO[i]=g.heroes[i]||null;GO.sort(byPlace);
 for(let i=0;i<4;i++){const h=GO[i];if(!h||h.down)continue;const r=h._v,A=r&&r.atl;if(!A)continue;const p=PL[h.place]||PL.bow,x=aim.x+p[0]*a-p[1]*b,y=aim.y+p[0]*b+p[1]*a,f=frame(A,'idle',0,r);const X=wx(x),Y=wy(y,0);
  const s=fc*A.faces;cx.globalAlpha=al0;shape(A,'glow',f,X-2*Z,Y,s);shape(A,'glow',f,X+2*Z,Y,s);shape(A,'glow',f,X,Y-2*Z,s);shape(A,'glow',f,X,Y+2*Z,s);cx.globalAlpha=.86;sprite(A.im,f,X,Y,s);cx.globalAlpha=al0*.3;shape(A,'glow',f,X,Y,s);cx.globalAlpha=1}}
const GO=[null,null,null,null];const gy=h=>h?(PL[h.place]||PL.bow)[0]*Math.sin(aim.dir)+(PL[h.place]||PL.bow)[1]*Math.cos(aim.dir):99;const byPlace=(p,q)=>gy(p)-gy(q);

// ---------- health bars
function bar(x,y,w,v,col,hi,sh,gem){const X=x-(w>>1)*Z;cx.fillStyle=LOW;cx.fillRect(X-Z,y-Z,(w+2)*Z,6*Z);const n=Math.round(w*Math.max(0,Math.min(1,v)));if(n>0||v>0){const k=Math.max(1,n);cx.fillStyle=col;cx.fillRect(X,y,k*Z,4*Z);cx.fillStyle=hi;cx.fillRect(X,y,k*Z,Z)}
 if(sh>0){cx.fillStyle='rgb(150,226,255)';cx.fillRect(X,y+2*Z,Math.min(w,Math.max(1,Math.round(w*sh)))*Z,2*Z)}
 if(gem)cx.drawImage(gem,X-9*Z,y-4*Z,11*Z,11*Z)}

// ---------- order of drawing: from the back to the front
const U=[];let UN=0;
function unit(o,hero,y){let i=UN++;let u=U[i];if(!u)u=U[i]={o:null,h:0,y:0};u.o=o;u.h=hero;u.y=y;while(i>0&&U[i-1].y>y){U[i]=U[i-1];i--}U[i]=u}

const MOT=48,mx=new Float32Array(MOT),my=new Float32Array(MOT),mv=new Float32Array(MOT);for(let i=0;i<MOT;i++){mx[i]=Math.random();my[i]=Math.random();mv[i]=Math.random()}
let dimA=0,darkT=-1,partyT=-1,power=false,powN=0;const lerp=(a,b,t)=>Math.abs(b-a)>2.5?b:a+(b-a)*t;

V.draw=function(g,a,dt,rdt){G=g;clock+=dt;real+=rdt;KT.dt=dt;V.camera(g,rdt);const menu=V.menu;
 gx0=Math.floor(ox/Z);gy0=Math.floor(oy/Z);gDirty=aDirty=false;let i,n,e,r;
 for(i=AT.length-1;i>=0;i--)if(clock>=AT[i].t){const q=AT[i];AT.splice(i,1);q.f()}
 turning(dt);backdrop();{const w=clock<darkT?.58:V.landing&&!V.landing.U&&V.landing.t<1.05?.36:clock<partyT?.26:0;dimA+=(w-dimA)*Math.min(1,rdt*(w>dimA?14:5));if(dimA>.02){cx.globalAlpha=dimA;cx.fillStyle='#0a0720';cx.fillRect(0,0,DW,DH);cx.globalAlpha=1}}
 // ground
 if(V.landing){land(V.landing,dt,0);if(gDirty){cx.drawImage(gl,gx0*Z-ox,gy0*Z-oy,gl.width*Z,gl.height*Z);gDirty=false}}
 for(i=0;i<FXN;i++)if(P[i].on)groundFx(P[i],dt);
 ropes(g);if(V.under)V.under(TOOL,g,dt);
 for(i=0;i<g.zones.length;i++)zone(g.zones[i]);
 if(g.marks)for(i=0;i<g.marks.length;i++){mark(g.marks[i]);mark1(g.marks[i]);mark4(g.marks[i],0)}   // OWN: pictures of the passives on the ground
 for(i=0;i<g.reds.length;i++)red(g.reds[i]);

 if(aim.on){aim.open+=rdt;hull(g)}
 if(gDirty)cx.drawImage(gl,gx0*Z-ox,gy0*Z-oy,gl.width*Z,gl.height*Z);
 // where is everybody
 UN=0;
 for(i=0,n=g.heroes.length;i<n;i++){e=g.heroes[i];r=e._v||(e._v=rec('h'+e.id));r.x=lerp(r.px,e.x,a);r.y=lerp(r.py,e.y,a);r.z=lerp(r.pz,e.z||0,a);if(!e.inside)unit(e,1,r.y)}
 for(i=0,n=menu?0:g.enemies.length;i<n;i++){e=g.enemies[i];r=e._v;if(!r){r=e._v=rec('e'+e.id);r.kind=KIND[e.kind]||e.kind;r.atl=ATL[r.kind]||ATL.snagling||null;r.px=e.x;r.py=e.y;r.pz=e.z||0;r.pop=.25}if(e.enter)r.pop=0;r.x=lerp(r.px,e.x,a);r.y=lerp(r.py,e.y,a);r.z=lerp(r.pz,e.z||0,a);unit(e,e.d&&e.d.thing||e.thing?2:0,r.y)}
 // an enemy with 'thing' (a feed line, a crate) has no figure here: things.js draws it, with its health
 // things of the stage rule (chips, cranks, gates ...), sorted by depth with the figures. things.js draws them: V.thing(TOOL,thing,g,dt)
 if(V.thing&&g.things)for(i=0,n=g.things.length;i<n;i++){e=g.things[i];if(!e.gone&&!e.flat)unit(e,2,e.sy==null?e.y:e.sy)}
 // shadows and rings
 for(i=0;i<UN;i++){e=U[i].o;if(U[i].h===2||e.unseen>.3)continue;r=e._v;const h=U[i].h,s=shadow(h?20:(r.atl?Math.max(16,r.atl.w*.34):16)-Math.min(8,r.z*3));mid(s,r.x,r.y,0);
  if(h&&!aim.on&&!e.down){if(e.id===(g.lead||'brisa'))mid(S.lead,r.x,r.y,0);else mid(S.party[(clock*4&3)],r.x,r.y,0)}}
 const fo=g.team.focus!=null?enemy(g.team.focus):null;if(fo&&fo.move!=='die'&&!(fo.unseen>.3))focusRing(fo._v,fo);   // unseen 0..1 = the rule of the stage hides this enemy (6-6)
 // figures
 for(i=0;i<UN;i++){if(U[i].h===2){try{V.thing(TOOL,U[i].o,g,dt)}catch(x){if(!V.bad){V.bad=1;console.error(x)}}}else figure(U[i].o,U[i].h,g,dt)}
 if(!menu)behind(g);
 for(i=0;i<g.heroes.length;i++)aura(g.heroes[i],g);
 if(g.marks)for(i=0;i<g.marks.length;i++)mark4(g.marks[i],1);   // OWN
 // ghosts of the hull stand over the others
 if(aim.on)hullGhosts(g);
 // shots
 if(g.phase!=='won'&&g.phase!=='lost')for(i=0;i<g.shots.length;i++)shot(g.shots[i],a);
 for(i=0;i<FXN;i++)if(P[i].on)airFx(P[i],dt);
 if(V.landing){land(V.landing,dt,1);if(V.landing.t>(V.landing.end||2.2))V.landing=null}
 for(i=0;i<g.reds.length;i++)redEdge(g.reds[i]);
 kite(g);if(aim.on)hullArrow();
 if(aDirty)cx.drawImage(al,gx0*Z-ox,gy0*Z-oy,al.width*Z,al.height*Z);
 if(V.over)V.over(TOOL,g,dt);foreground();
 // bars and signs
 if(!menu)for(i=0;i<UN;i++)if(U[i].h!==2&&!(U[i].o.unseen>.3))signs(U[i].o,U[i].h,g);
 motes(rdt);
 if(aim.on)finger();else if(V.demo)demo(g);
 if(!menu&&!V.noNext&&g.nextAt&&(g.phase==='clear'||g.phase==='walk')&&!g.team.moving)nextArrow(g);else V.next.on=false;
 numbers(dt>0?rdt:0);if(!menu)leadMark(g);if(!menu)for(i=0;i<g.enemies.length;i++)plateOver(g.enemies[i]);
};

function figure(e,hero,g,dt){const r=e._v;if(e.boss&&r.atl){const p=e.move==='die'?'':e.phase>2?'_c':e.phase>1?'_b':'';r.atl=p&&atlas(r.kind+p)||atlas(r.kind)||r.atl}const A=r.atl;let m=e.move||'idle';if(m==='die'&&e.keep&&r.z>0)r.z*=Math.max(0,1-(e.mt||0)*1.8);if(r.move!==m){r.was=r.move;r.move=m;if(m==='hit'&&e.boss&&FX.slam_ring&&(e.attack==='Drum Slam'||e.attack==='Snapback')){const I=A&&A.moves.slam&&A.moves.slam.impact||[0,0],p=anim('slam_ring',r.x+(e.face<0?1:-1)*(e.attack==='Drum Slam'?I[0]/T:0),r.y+.1,0);if(p)p.t=-.14}if(m!=='run'&&m!=='walk')r.an=(m==='idle')?r.an:0}
 if(m==='run'||m==='walk'||m==='stun'||m==='windup'){let k=1;if((m==='run'||m==='walk')&&A){const M=move(A,m,hero?null:e),v=Math.hypot(e.vx||0,(e.vy||0)*KY)*T,q=M.ground_speed||M.px_per_s||0;k=q?Math.max(.65,Math.min(1.75,(e.hop||e.enter?q*1.6:v)/q)):hero?1.25:1}r.an+=dt*k}if(r.flash>0)r.flash-=dt;if(r.red>0)r.red-=dt;if(r.pop>0)r.pop-=dt;if(!A)return;
 if(m==='die'&&e.keep&&e.z>0)e.z=Math.max(0,e.z-dt*2.4);const X=wx(r.x),Y=wy(r.y,r.z);const face=(e.face<0?-1:1)*A.faces;let mt=e.mt||0;if(e.boss){const T1=n=>A.moves[n]?A.moves[n].frames.length/A.moves[n].fps:0;if(m==='idle'&&r.was==='hit'&&mt<T1('tuck'))m='tuck';if(r.ph&&e.phase>r.ph)r.rise=0;r.ph=e.phase;if(r.rise<T1('rise')){if(!/die|windup|hit|stun/.test(m)){m='rise';mt=r.rise}r.rise+=dt}}let f=frame(A,m,mt,r,e);const y=Y-bob*Z;r.bob=bob;
 let al0=1;if(m==='die'&&!e.keep){const t=e.mt||0;al0=Math.max(0,1-Math.max(0,t-.35)*3)}if(r.pop>0)al0=1-r.pop*4;if(e.unseen>0&&m!=='die')al0*=1-e.unseen;if(al0<=.01)return;
 cx.globalAlpha=al0;
 if(hero&&e.down&&!A.moves.down){const s=e.face<0?-1:1;cx.setTransform(0,s,1,0,0,0);cx.setTransform(0,-s,s,0,X,Y);cx.drawImage(A.im,f.x,f.y,f.w,f.h,-4*Z,-(f.h>>1)*Z,f.w*Z,f.h*Z);cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=1;return}
 let jx=0;if(!hero&&m==='windup'){const w=e.star||e.mt>.1;if(w)jx=Math.round(Math.sin(real*52)*.7)*Z}if(m==='stun')jx=Math.round(Math.sin(real*9))*Z;
 if(hero&&power){cx.globalAlpha=al0*(.3+.12*Math.sin(real*5));for(let i=0;i<4;i++)shape(A,'glow',f,X+jx+(i===0?-3:i===1?3:0)*Z,y+(i===2?-3:i===3?1:0)*Z,face);cx.globalAlpha=al0*(.8+.2*Math.sin(real*5));shape(A,'glow',f,X+jx-Z,y,face);shape(A,'glow',f,X+jx+Z,y,face);shape(A,'glow',f,X+jx,y-Z,face);shape(A,'glow',f,X+jx,y+Z,face);cx.globalAlpha=al0}
 if(!hero&&e.wind&&e.wind.a&&m!=='die'){const c=e.star?'mark':'warn',d=Z*(e.boss?1:1);cx.globalAlpha=al0*(.72+.28*Math.sin(real*16));shape(A,c,f,X+jx-d,y,face);shape(A,c,f,X+jx+d,y,face);shape(A,c,f,X+jx,y-d,face);shape(A,c,f,X+jx,y+d,face);cx.globalAlpha=al0}
 if(r.kick){r.kick*=Math.exp(-dt*16);if(Math.abs(r.kick)<.5)r.kick=0;jx+=Math.round(r.kick)*Z}
 if(r.sq>0){r.sq-=dt;const w=(f.w+2)*Z,h=(f.h-2)*Z;if(face<0){cx.setTransform(-1,0,0,1,X+jx,0);cx.drawImage(A.im,f.x,f.y,f.w,f.h,(f.ox-1)*Z,y+(f.oy+2)*Z,w,h);cx.setTransform(1,0,0,1,0,0)}else cx.drawImage(A.im,f.x,f.y,f.w,f.h,X+jx+(f.ox-1)*Z,y+(f.oy+2)*Z,w,h)}else sprite(A.im,f,X+jx,y,face);
 if(r.red>0){cx.globalAlpha=al0*.42*Math.min(1,r.red*16);shape(A,'hurt',f,X+jx,y,face)}
 else if(r.flash>0){cx.globalAlpha=al0*(e.boss?.17:hero?.26:r.flash>.012?.9:.4);shape(A,'white',f,X+jx,y,face)}
 else if(e.star){cx.globalAlpha=Math.max(0,(.10+.09*Math.sin(real*18))*(e.boss?.35:1));shape(A,'white',f,X+jx,y,face)}
 else if(hero&&r.call){cx.globalAlpha=.22+.12*Math.sin(real*7);shape(A,'lamp',f,X+jx,y,face)}
 else if(hero&&power){cx.globalAlpha=.1+.06*Math.sin(real*6);shape(A,'glow',f,X+jx,y,face)}
 else if(hero&&e.ready){cx.globalAlpha=Math.max(0,.07+.06*Math.sin(real*5));shape(A,'white',f,X+jx,y,face)}
 // a beaten machine grows dark and smokes. The two who only wanted company sit up and wave
 if(m==='die'&&e.keep){const t=e.mt||0,k=Math.min(1,Math.max(0,t-.4)/1.3),soft=/hats|merrigo|comealong|verjuice|updraft/.test(r.kind);if(!soft&&k>0){cx.globalAlpha=.5*k;shape(A,'dead',f,X+jx,y,face)}r.sm=r.sm||0;if(t<9&&r.sm<t*(soft?1.6:6)&&t<(soft?1.4:9)){const i=r.sm++,p=fx('steam',r.x+(((i*.618)%1)-.5)*A.w/T*.6,r.y+.08,top(r)*(.4+.45*((i*.37)%1)),1.7);p.ref=i%3?S.steam:S.steam2;p.vz=1.5;p.a=i}}
 cx.globalAlpha=1}

// a hero who stands behind the big king shines through it
function behind(g){let b=null;for(let i=0;i<g.enemies.length;i++)if(g.enemies[i].boss&&g.enemies[i].move!=='die')b=g.enemies[i];if(!b||!b._v||!b._v.atl)return;const v=b._v,w=v.atl.w*.5;
 for(let i=0;i<g.heroes.length;i++){const h=g.heroes[i],r=h._v;if(!r.atl||h.down||r.y>=v.y||Math.abs(r.x-v.x)*T>w||(v.y-r.y)*TY>v.atl.h)continue;cx.globalAlpha=.42;sprite(r.atl.im,frame(r.atl,h.move||'idle',h.mt||0,r,h),wx(r.x),wy(r.y,r.z)-(r.bob||0)*Z,(h.face<0?-1:1)*r.atl.faces)}cx.globalAlpha=1}

// a line of small lamps between the lamp and the hero that it calls
function calls(h,r){const c=r.call;c.t+=KT.dt;if(h.down||g0().reds.length===0&&c.t>.6){r.call=null;return}A_();const X=lx(r.x),Y=ly(r.y,1.1),X2=lx(c.x),Y2=ly(c.y,1.3);for(let i=0;i<9;i++){const u=(i/9+clock*.5)%1,x=X+(X2-X)*u,y=Y+(Y2-Y)*u+Math.sin(u*Math.PI)*9;a2.fillStyle='rgb(12,30,84)';a2.fillRect(Math.round(x)-2,Math.round(y)-2,5,5);a2.fillStyle=i%3?'rgb(88,190,255)':'#fff';a2.fillRect(Math.round(x)-1,Math.round(y)-1,3,3)}const p=plate('Called! Tap to free',true);cx.imageSmoothingEnabled=true;cx.drawImage(p,Math.max(4,Math.min(DW-p.width-4,wx(r.x)-(p.width>>1))),wy(r.y,top(r)+1.55)-p.height);cx.imageSmoothingEnabled=false}
const g0=()=>G;
function aura(h,g){if(h.down)return;const r=h._v,X=wx(r.x),Y=wy(r.y,0);if(r.call)calls(h,r);if(power){r.pr=(r.pr||0)+KT.dt;if(r.pr>.85){r.pr=0;put2('ring',forceOf(h),r.x,r.y,0,1,0,0,h)}r.pw=(r.pw||0)+KT.dt;if(r.pw>.05){r.pw=0;const p=fx('bit',r.x+(Math.random()-.5)*1.2,r.y+(Math.random()-.4)*.5,.1+Math.random()*.5,.7);p.vz=2.6+Math.random()*1.6;p.ref=BIT[forceOf(h)];p.a=2;p.c=0}}if(h.shield>0){const D2=E2('dome',r.shF||'Iron');cx.globalAlpha=.62;if(D2)fxFrame(D2,clock+h.i*.3,X,Y,1);else if(FX.shield)fxFrame(FX.shield,clock,X,Y-44*Z,1);cx.globalAlpha=1}if(h.fx){if(h.fx.boost>(r.bo||0)+.4)put2('boost',clock-care.t<.5&&care.F||fam(h).force,h.x,h.y+.05,0,1,0,1,h);r.bo=h.fx.boost||0}if(h.fx&&h.fx.boost>0&&FX.boost)fxFrame(FX.boost,clock,X,Y,1);if(g.party.sail>0&&FX.sail_wind&&h.move==='run')fxFrame(FX.sail_wind,clock,X,Y-40*Z,h.face<0?-1:1);if(h.move==='run'&&!aim.on){r.dt=(r.dt||0)+KT.dt;if(r.dt>.26){r.dt=0;if(FX.dust)anim('dust',r.x-(h.face<0?-1:1)*.35,r.y+.02,0,h.face<0?-1:1)}}}
const marked=e=>{if(e.fx)for(let i=0;i<6;i++)if(e.fx[ST[i]]>0)return true;return false};
const ST=['stun','cracked','slow','weak','burn','boost'];
function signs(e,hero,g){const r=e._v,A=r.atl,h=A?A.h:70;if(!hero&&(e.move==='die'||e.hp<=0))return;const X=wx(r.x),Y=wy(r.y,r.z)-(h+8)*Z;
 if(hero){if(e.inside)return;if(e.down){downClock(e,X,wy(r.y,0)-34*Z);return}const v=e.hp/e.hpMax;if(G.heroes.length>1&&e.id===(g.lead||'brisa')){cx.fillStyle='#ffc93c';cx.fillRect(X+(3-17-3)*Z,Y-3*Z,40*Z,10*Z)}bar(X+3*Z,Y,34,v,v<.35?'rgb(255,108,82)':'rgb(92,220,122)',v<.35?'rgb(255,178,152)':'rgb(162,255,192)',e.shield>0?e.shield/e.hpMax:0,gem(e.id))}
 else{const w=e.boss?64:e.r>.75?42:34;if(!e.boss){const lie=g.lie17&&e.kind!=='fibgauge';bar(X,Y,w,lie?1:e.hp/e.hpMax,lie?'rgb(92,190,110)':'rgb(236,78,70)',lie?'rgb(176,244,176)':'rgb(255,148,140)',0,null)}
  if(e.star){const p=Math.min(1,e.star.t/e.star.dur),sx=Math.max(22*Z,Math.min(DW-22*Z,X+(e.boss?(e.face<0?-46:46):Math.round((A?A.w:60)*.3))*Z)),sy=Math.max(Math.round(VH*.2)*Z,e.boss?Y+52*Z:Y+6*Z);const k=S.ring[Math.max(0,Math.min(16,Math.round((1-p)*16)))];cx.drawImage(k,sx-18*Z,sy-18*Z,37*Z,37*Z);if(FX.star)fxFrame(FX.star,e.star.t,sx,sy,1);else{const s=S.star[(real*10|0)&3];cx.drawImage(s,sx-15*Z,sy-15*Z,31*Z,31*Z)}}
  if((e.stumble>0||e.move==='stun')&&FX.stumble)fxFrame(FX.stumble,real,X,Math.max(Y+(e.boss?30:12)*Z,50*Z),1);else if(e.stumble>0||e.move==='stun'){for(let i=0;i<3;i++){const t=real*4+i*2.09,x=X+Math.round(Math.cos(t)*15)*Z,y=Y+Math.round(10+Math.sin(t)*5)*Z;cx.fillStyle=LOW;cx.fillRect(x-2*Z,y-Z,5*Z,3*Z);cx.fillRect(x-Z,y-2*Z,3*Z,5*Z);cx.fillStyle='#ffe26a';cx.fillRect(x-Z,y,3*Z,Z);cx.fillRect(x,y-Z,Z,3*Z)}}}
 if(!hero&&(e.tag||e.goat>g.t))tags(e,X,Y,g);if(!hero&&(e.rods>0||e.lock))tags4(e,X,wy(r.y,r.z),h);   // OWN
 if(e.fx){let n=0;for(let i=0;i<6;i++)if(e.fx[ST[i]]>0){const f=FX[ST[i]],px=X+(hero?-6:-10)*Z+n*15*Z;if(f&&ST[i]!=='boost')fxFrame(f,real+i*.2,px,Y-9*Z,1);else cx.drawImage(S.st[ST[i]],px-4*Z,Y-12*Z,9*Z,9*Z);n++}}
 if(hero&&e.trait&&e.trait.max&&e.trait.n>0&&e.trait.max<=6){const w=e.trait.max;for(let i=0;i<w;i++){cx.fillStyle=LOW;cx.fillRect(X+(-14+i*6)*Z,Y+6*Z,5*Z,4*Z);cx.fillStyle=i<e.trait.n?FORCE[e.id]||'#fff':'rgb(74,66,104)';cx.fillRect(X+(-13+i*6)*Z,Y+6*Z,3*Z,3*Z)}}}
function plateOver(e){const r=e._v;if(!r||e.move==='die'||!e.wind||!e.wind.a)return;const A=r.atl,h=A?A.h:70,X=wx(r.x),Y=wy(r.y,r.z)-(h+8)*Z,hero=0; if(!hero&&e.wind&&e.wind.a){const p=plate(e.wind.a.name,!e.star),k=Math.min(1,e.wind.t*9),w=p.width,q=p.height,x=Math.max(4*Z,Math.min(DW-w-4*Z,X-(w>>1))),y=Math.max(Math.round(VH*.135)*Z,Y-q-(e.boss?0:4*Z));cx.imageSmoothingEnabled=true;cx.drawImage(p,x,Math.round(y+q*(1-k)/2),w,Math.max(1,Math.round(q*k)));cx.imageSmoothingEnabled=false}}
function downClock(e,X,Y){put(S.plate,X-16*Z,Y-23*Z);const s=Math.max(0,Math.ceil(e.downLeft||0));const m=GM[1],h=GH[1];let w=0;if(s>9)w+=m[(s/10)|0].a;w+=m[s%10].a;let x=X-w/2;cx.imageSmoothingEnabled=true;if(s>9){glyph(1,(s/10)|0,x,Y);x+=m[(s/10)|0].a}glyph(1,s%10,x,Y);cx.imageSmoothingEnabled=false}
function glyph(st,k,x,y){const m=GM[st][k],h=GH[st];cx.drawImage(GA,m.x,h.y,m.w,h.h,Math.round(x)-h.p,Math.round(y)-Math.round(h.z*.92),m.w,h.h)}

function focusRing(r,e){const w=Math.max(24,(r.atl?r.atl.w:60)*.42),k=(real*3)%1,X=lx(r.x),Y=ly(r.y);
 if(FX.focus&&!e.boss&&e.r<.7){fxFrame(FX.focus,real,wx(r.x),wy(r.y,0),1);return}const c=ringPic(Math.round(w)+(k<.5?0:1));put(c,wx(r.x)-(c.width>>1)*Z,wy(r.y,0)-(c.height>>1)*Z);
 }
const RP=[];function ringPic(w){return RP[w]||(RP[w]=mk(w*2+16,Math.ceil(w*.92)+12,(x,W,H)=>{const a=W/2,b=H/2,h=w*.43;x.strokeStyle='rgba(40,24,50,.85)';x.lineWidth=5;x.beginPath();x.ellipse(a,b,w,h,0,0,TAU);x.stroke();x.strokeStyle='#ffd254';x.lineWidth=3;x.stroke();x.fillStyle='#ffd254';for(const s of[-1,1]){poly(x,[a+s*(w-4),b-5,a+s*(w+7),b,a+s*(w-4),b+5])}x.strokeStyle='#fff3b8';x.lineWidth=1;x.beginPath();x.ellipse(a,b,w,h,0,Math.PI*1.1,Math.PI*1.9);x.stroke()}))}

// ---------- shots
function shot(s,a){const x=lerp(s._x==null?s.x:s._x,s.x,a),y=lerp(s._y==null?s.y:s._y,s.y,a),z=lerp(s._z==null?s.z||0:s._z,s.z||0,a)+.25;let dx=s.dx||0,dy=(s.dy||0)*KY;const q=Math.hypot(dx,dy)||1;dx/=q;dy/=q;const k=s.kind;if(s._x0==null){s._x0=s.x;s._y0=s.y}
 {const q2=shot2(s);if(q2){turned(q2,clock+(s._x0||0),x,y,z,dx,dy);return}}
 if(k==='square'&&FX.square){turned(FX.square,clock,x,y,z,dx,dy);return}
 if(k==='hook'||k==='block'){A_();const K=ATL.king&&ATL.king.moves.hook,c=FX.chain_link,X=lx(x),Y=ly(y,z),X0=lx(s._x0),Y0=ly(s._y0,1.5),L=Math.hypot(X-X0,Y-Y0);
  if(c){const f=c.frames[Math.abs(dy)>Math.abs(dx)?1:0];for(let i=0;i<L-20;i+=10)a2.drawImage(c.im,f.x,f.y,f.w,f.h,Math.round(X0+(X-X0)*i/L)+f.ox,Math.round(Y0+(Y-Y0)*i/L)+f.oy,f.w,f.h)}
  if(K){const f=K.frames[0];a2.setTransform(dx<0?1:-1,0,0,1,Math.round(X),Math.round(Y));a2.drawImage(ATL.king.im,f.x,f.y,f.w,f.h,f.ox,f.oy,f.w,f.h);a2.setTransform(1,0,0,1,0,0)}return}
 const f=k==='bright'?FX.arrow_bright:FX.arrow;if(f){turned(f,clock,x,y,z,dx,dy);return}
 A_();const X=lx(x),Y=ly(y,z),L=k==='bright'?26:17;a2.strokeStyle='rgba(24,18,40,.85)';a2.lineWidth=k==='bright'?5:3.4;a2.beginPath();a2.moveTo(X,Y);a2.lineTo(X-dx*L,Y-dy*L);a2.stroke();a2.strokeStyle=k==='square'?'rgb(120,200,255)':k==='bright'?'rgb(190,255,150)':'rgb(250,240,214)';a2.lineWidth=k==='bright'?3:1.6;a2.stroke()}
// a sprite that points in a direction: turned in the small layer, so its pixels stay whole
function turned(f,t,x,y,z,dx,dy){A_();const n=f.frames.length,q=f.frames[Math.floor(t*f.fps)%n];a2.imageSmoothingEnabled=false;a2.setTransform(dx,dy,dx<0?dy:-dy,dx<0?-dx:dx,Math.round(lx(x)),Math.round(ly(y,z)));a2.drawImage(f.im,q.x,q.y,q.w,q.h,q.ox,q.oy,q.w,q.h);a2.setTransform(1,0,0,1,0,0)}
function fxFrame(f,t,X,Y,fl){const n=f.frames.length;let i=Math.floor(t*f.fps);i=f.loop?(i<n?i:f.from+(i-f.from)%(n-f.from)):Math.min(n-1,i);sprite(f.im,f.frames[i],X,Y,fl)}
function kite(g){let q=null,h=null,i;for(i=0;i<g.zones.length;i++)if(g.zones[i].kind==='shadow')q=g.zones[i];for(i=0;i<g.heroes.length;i++)if(g.heroes[i].id==='ilo')h=g.heroes[i];if(!h||!h._v||h.down)return;const A=ATL.ilo,M=A&&A.moves.kite;if(!M&&!q)return;const r=h._v,L=V.landing&&V.landing.id==='ilo'&&!V.landing.U&&V.landing.t<1.2;
 // the kite flies over the enemy that everybody attacks, else behind Ilo
 const f=h.face<0?-1:1,tx=L?V.landing.x:q?q.x:r.x-f*1.15,ty=L?V.landing.y:q?q.y+.02:r.y-.05,tz=Math.min((ty*TY-oy/Z-22)/TZ,(L?5.4:q?4.4:3.35))+Math.sin(clock*2.2)*.12;if(!KT.on){KT.on=true;KT.x=tx;KT.y=ty;KT.z=tz}const k=1-Math.exp(-KT.dt*(L?14:5));KT.x+=(tx-KT.x)*k;KT.y+=(ty-KT.y)*k;KT.z+=(tz-KT.z)*k;
 const X2=lx(KT.x),Y2=ly(KT.y,KT.z);{A_();const X=lx(r.x)+f*8,Y=ly(r.y,r.z+1.4);a2.strokeStyle='rgba(255,246,220,.6)';a2.lineWidth=1;a2.beginPath();a2.moveTo(X,Y);a2.quadraticCurveTo((X+X2)/2,(Y+Y2)/2+(q||L?12:4),X2,Y2+6);a2.stroke()}
 if(M){const F=M.frames,i=Math.floor(clock*M.fps)%F.length;sprite(A.im,F[i],wx(KT.x),wy(KT.y,KT.z),1)}else mid(S.kite,KT.x,KT.y,KT.z)}
const KT={on:false,x:0,y:0,z:0,dt:.016};

// ---------- moments
function groundFx(p,dt){if(p.t<0)return;const t=p.t/p.d;if(p.k==='A'){if(p.g){const o=p.f&&p.f._v;if(o){p.x=o.x+p.c;p.y=o.y-.02}fxFrame(p.ref,p.t,wx(p.x),wy(p.y,p.z),p.fl)}return}const X=lx(p.x),Y=ly(p.y);
 if(p.k==='crackline'){const f=FX.crack,ca=Math.cos(p.a),sa=Math.sin(p.a),st1=31.4/T,n=Math.ceil(p.b/st1);if(!f)return;G_();g2.imageSmoothingEnabled=false;g2.globalAlpha=t>.7?(1-t)/.3:1;for(let i=0;i<n;i++){const s=p.t*24/st1-i;if(s<0)break;const st=s<3?2:s<8?1:0,q=f.frames[((i*7+3)%4)*3+st],d=.8+i*st1;g2.setTransform(ca,sa*KY,-sa/KY,ca,Math.round(X+ca*d*T),Math.round(Y+sa*d*TY));g2.drawImage(f.im,q.x,q.y,q.w,q.h,q.ox,q.oy,q.w,q.h)}g2.setTransform(1,0,0,1,0,0);g2.globalAlpha=1;return}
 if(p.k==='ring'){G_();const e=1-(1-t)*(1-t);g2.globalAlpha=1-t;oval(g2,X,Y,p.a*T*e,'rgb(20,14,44)',5);oval(g2,X,Y,p.a*T*e,'#fff3b8',3);g2.globalAlpha=1}
 else if(p.k==='mark'){G_();const e=1-t;g2.globalAlpha=Math.min(1,e*2);oval(g2,X,Y,6+20*e,'rgba(20,14,44,.8)',4);oval(g2,X,Y,6+20*e,'rgb(236,255,255)',2);g2.fillStyle='rgb(126,240,240)';g2.beginPath();g2.ellipse(X,Y,4,2.6,0,0,TAU);g2.fill();g2.globalAlpha=1}
 else if(p.k==='wave'){G_();const e=1-(1-t)*(1-t),r=p.a*T*(.2+.8*e);g2.globalAlpha=(1-t)*.24;g2.fillStyle=p.ref[1];g2.beginPath();g2.ellipse(X,Y,r,r*KY,0,0,TAU);g2.fill();g2.globalAlpha=1-t*t;oval(g2,X,Y,r,p.ref[2],7);oval(g2,X,Y,r,p.ref[1],4.4);oval(g2,X,Y,r,p.ref[0],1.8);g2.globalAlpha=1}
 else if(p.k==='pull'&&p.t>0){G_();g2.globalAlpha=.3+t*.7;oval(g2,X,Y,p.a*T*(1-t),'rgb(150,250,246)',3);g2.globalAlpha=1}
 else if(p.k==='slash'){G_();const r=p.b*T*(.6+.4*Math.min(1,t*3));g2.globalAlpha=.35*(1-t);g2.setTransform(1,0,0,KY,X,Y);g2.beginPath();g2.moveTo(0,0);g2.arc(0,0,r,p.a-.96,p.a+.96);g2.closePath();g2.setTransform(1,0,0,1,0,0);g2.fillStyle=p.ref;g2.fill();g2.globalAlpha=1}}
function airFx(p,dt){const t0=p.t;p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.t>=p.d){p.on=0;return}if(p.t<0)return;const t=p.t/p.d;
 switch(p.k){
 case'bit':{if(p.c){p.vz-=p.c*dt*2.4;if(p.z<0){p.z=0;p.vz=p.vx=p.vy=0}}const X=wx(p.x),Y=wy(p.y,p.z),w=p.a,c=p.ref;cx.fillStyle=c[2];cx.fillRect(X-Z,Y-Z,(w+2)*Z,(w+2)*Z);cx.fillStyle=t<.45?c[0]:c[1];cx.fillRect(X,Y,w*Z,w*Z);break}
 case'fallbit':{const z=(1-t)*p.a,X=wx(p.x),Y=wy(p.y,z),c=p.ref;cx.fillStyle=c[2];cx.fillRect(X-2*Z,Y-13*Z,5*Z,14*Z);cx.fillStyle=c[1];cx.fillRect(X-Z,Y-12*Z,3*Z,12*Z);cx.fillStyle=c[0];cx.fillRect(X,Y-10*Z,Z,8*Z);if(p.t+dt>=p.d){const q=fx('wave',p.x,p.y,0,.22);q.a=.45;q.ref=c}break}
 case'moon':{A_();const o=p.f&&p.f._v,X=lx(o?o.x:p.x),Y=ly(o?o.y:p.y,p.z),R=p.b*T*.94,e=Math.min(1,t*2.6),f=Math.max(0,t*1.8-.8),s=p.fl,a0=p.a-p.c*s,a1=a0+2*p.c*s*e,b0=a0+2*p.c*s*f,c=p.ref;a2.globalAlpha=t>.75?(1-t)*4:1;a2.setTransform(1,0,0,KY*1.08,X,Y);for(let i=0;i<3;i++){const O=R-i*3,th=R*(.40-i*.115)*(1-t*.45);a2.beginPath();for(let j=0;j<=16;j++){const an=b0+(a1-b0)*j/16;a2.lineTo(Math.cos(an)*O,Math.sin(an)*O)}for(let j=16;j>=0;j--){const u=j/16,an=b0+(a1-b0)*u,q=O-th*Math.pow(Math.sin(Math.PI*Math.min(1,u*.86+.07)),.8);a2.lineTo(Math.cos(an)*q,Math.sin(an)*q)}a2.closePath();a2.fillStyle=c[2-i];a2.fill()}a2.setTransform(1,0,0,1,0,0);a2.globalAlpha=1;break}
 case'beam':{A_();const X=lx(p.x),Y=ly(p.y,p.z),L=p.b*T,s0=L*Math.max(0,t*1.7-.7),s1=L*Math.min(1,t*3.2),a=Math.cos(p.a),b=Math.sin(p.a)*KY,q=Math.hypot(a,b)||1,nx=-b/q,ny=a/q,c=p.ref;for(let i=0;i<3;i++){const w=p.c*(1-t*.6)*(.62-i*.2);a2.beginPath();a2.moveTo(X+a*s0,Y+b*s0);const m=s0+(s1-s0)*.72;a2.lineTo(X+a*m+nx*w,Y+b*m+ny*w);a2.lineTo(X+a*(s1+8-i*3),Y+b*(s1+8-i*3));a2.lineTo(X+a*m-nx*w,Y+b*m-ny*w);a2.closePath();a2.fillStyle=c[2-i];a2.globalAlpha=i?1:.8;a2.fill()}a2.globalAlpha=1;break}
 case'pillar':{A_();const X=lx(p.x),Y=ly(p.y,0),w=p.a*(1-t*t),H=Math.min(1,t*4)*(150+p.a*.6),c=p.ref;for(let i=0;i<3;i++){const q=w*(1-i*.32);if(q<1)break;a2.globalAlpha=[.42,.7,.95][i]*(1-t*.6);a2.fillStyle=c[2-i];a2.beginPath();a2.moveTo(X-q*.55,Y-H);a2.lineTo(X+q*.55,Y-H);a2.lineTo(X+q,Y);a2.ellipse(X,Y,q,q*KY*.6,0,0,Math.PI);a2.closePath();a2.fill()}a2.globalAlpha=1;break}
 case'spark':mid(p.ref[Math.min(3,t*4|0)],p.x,p.y,p.z);break;
 case'puff':mid(S.puff[Math.min(4,t*5|0)],p.x,p.y,p.z);break;
 case'steam':mid(p.ref[Math.min(4,t*5|0)],p.x+Math.sin(p.t*3+p.a)*.12,p.y,p.z);break;
 case'plus':cx.globalAlpha=Math.min(1,2-2*t);{const X=wx(p.x),Y=wy(p.y,p.z);cx.fillStyle='rgb(24,70,46)';cx.fillRect(X-3*Z,Y-Z,7*Z,3*Z);cx.fillRect(X-Z,Y-3*Z,3*Z,7*Z);cx.fillStyle='rgb(170,255,170)';cx.fillRect(X-2*Z,Y,5*Z,Z);cx.fillRect(X,Y-2*Z,Z,5*Z)}cx.globalAlpha=1;break;
 case'sq':cx.globalAlpha=1-t;mid(S.sq,p.x,p.y,p.z);cx.globalAlpha=1;break;
 case'letter':mid(S.letter,p.x,p.y,p.z);break;
 case'rock':{const z=(1-t)*p.a,X=wx(p.x),Y=wy(p.y,z);cx.fillStyle=LOW;cx.fillRect(X-4*Z,Y-6*Z,8*Z,8*Z);cx.fillStyle='rgb(126,112,112)';cx.fillRect(X-3*Z,Y-5*Z,6*Z,6*Z);cx.fillStyle='rgb(176,164,150)';cx.fillRect(X-3*Z,Y-5*Z,4*Z,2*Z);if(p.t+dt>=p.d)dust(p.x,p.y,3,.6);break}
 case'flare':{const s=S.star[2],w=Math.round(31*(1+2.2*(1-t)))*Z;const X=wx(p.x),Y=wy(p.y,p.z);cx.globalAlpha=t;cx.drawImage(s,X-(w>>1),Y-(w>>1),w,w);cx.globalAlpha=1;break}
 case'slash':{A_();const X=lx(p.x),Y=ly(p.y,p.z),r=p.b*T*.82,e=Math.min(1,t*2.2),a0=p.a-1.1,a1=a0+2.2*e,b0=a0+2.2*Math.max(0,t*2-1);a2.lineCap='round';for(let i=0;i<3;i++){a2.globalAlpha=i?1:.6;a2.strokeStyle=i===0?p.ref:i===1?'rgb(214,250,255)':'#fff';a2.lineWidth=i===0?13:i===1?7:3;a2.setTransform(1,0,0,KY,X,Y);a2.beginPath();a2.arc(0,0,r-(i*2),b0,a1);a2.setTransform(1,0,0,1,0,0);a2.stroke()}a2.globalAlpha=1;a2.lineCap='butt';break}
 case'bolt':{A_();const X=lx(p.x),Y=ly(p.y,p.z),X2=lx(p.a),Y2=ly(p.b,.9);for(let i=0;i<2;i++){a2.strokeStyle=i?'rgb(220,248,255)':'rgb(56,140,255)';a2.lineWidth=i?1.4:4;a2.beginPath();a2.moveTo(X,Y);for(let k=1;k<9;k++){const s=Math.sin(k*91.7+Math.floor(p.t*24)*37.3)*9*(k<8?1:0);a2.lineTo(X+(X2-X)*k/8+s*.4,Y+(Y2-Y)*k/8+s)}a2.stroke()}break}
 case'T':tilt(p);break;
 case'drop':{const z=(1-t)*p.a;fxFrame(p.ref,p.t+p.x,wx(p.x),wy(p.y,z),1);if(p.t+dt>=p.d)put2('splash',p.b,p.x,p.y+.02,0,1);break}
 case'hatfall':{const f=p.ref,z=(1-t)*p.a;if(ATL.hats)sprite(ATL.hats.im,f,wx(p.x),wy(p.y,z)+(f.h>>2)*Z,p.fl);if(p.t+dt>=p.d){put2('splash','red',p.x,p.y+.02,0,1);dust(p.x,p.y,2,.5)}break}
 case'A':{if(p.g)break;const o=p.f&&p.f._v;if(o){p.x=o.x+p.c;p.y=o.y+.1}fxFrame(p.ref,p.t,wx(p.x),wy(p.y+p.b*.55,p.z),p.fl);break}
 case'rain':{const f=FX.rain_arrow,z=(1-t)*p.a,X=wx(p.x),Y=wy(p.y,z);if(f)fxFrame(f,p.t,X,Y,1);else{cx.fillStyle='rgb(214,255,180)';cx.fillRect(X,Y-18*Z,Z,18*Z)}if(p.t+dt>=p.d&&FX.rain_mark)anim('rain_mark',p.x,p.y,0);break}
 }}

// ---------- the four landings of an ultimate
function landAny(L,dt,air){const x=L.x,y=L.y,t=L.t,c=BIT[L.F],r=L.r*T;if(!air){L.t+=dt;const p=Math.min(1,t/.4);if(t<1){G_();g2.globalAlpha=t>.6?1-(t-.6)*2.5:1;dusk(lx(x),ly(y),r*(.4+.6*p),.25+.35*p);oval(g2,lx(x),ly(y),r*(.4+.6*p),c[1],3);oval(g2,lx(x),ly(y),r*(1-.7*p),c[0],1.6);g2.globalAlpha=1}
  while(L.hit<2&&t>(L.hit?.4:.12)){const k=L.hit++;const w=fx('wave',x,y,0,.5);w.a=L.r*(k?1.15:.8);w.ref=c;for(let i=0;i<(k?5:3);i++){const a=i*2.4+k,d=L.r*(i?.55:0),q=fx('pillar',x+Math.cos(a)*d,y+Math.sin(a)*d,0,.4);q.a=k?34-i*3:24;q.ref=c;q.t=-i*.04}crescent(x,y,1.2,k?.5:Math.PI-.5,L.r*.95,1.5,c,.36,0,k?1:-1);bits(L.F,x,y,.4,k?26:14,5.4,4.4);stop=Math.max(stop,.045)}
  return}
 if(t>.4&&t<.5){cx.globalAlpha=.3;cx.fillStyle=c[0];cx.fillRect(0,0,DW,DH);cx.globalAlpha=1}}
function land(L,dt,air){if(L.U){try{if(HZULT.draw(L,dt,air))return}catch(x){L.U=null;console.error(x)}}if(!HERO4[L.id]){if(!ult2(L,dt,air))landAny(L,dt,air);return}if(!air)ult4(L);const x=L.x,y=L.y;if(!air){L.t+=dt;const t=L.t;
  if(L.id==='brisa'){const p=Math.min(1,t/.64);if(t<1.1){G_();g2.globalAlpha=t>.7?Math.max(0,1-(t-.7)*2.5):1;dusk(lx(x),ly(y),L.r*T*(.35+.5*p),.2+.4*p);oval(g2,lx(x),ly(y),L.r*T,'rgba(150,240,246,.9)',2);g2.globalAlpha=1}
   while(L.hit<8&&t>.02+L.hit*.075){const a=L.hit*2.4,d=L.r*(.35+.5*((L.hit*.618)%1)),q=fx('rock',x+Math.cos(a)*d,y+Math.sin(a)*d,0,.24);q.a=7;L.hit++}
   if(t>.66&&L.hit<9){L.hit=9;stop=Math.max(stop,.05);if(FX.landfall_hit)anim('landfall_hit',x,y,0);for(let i=0;i<20;i++){const a=i/20*TAU,p2=fx('puff',x+Math.cos(a)*2,y+Math.sin(a)*2,.2,.5+Math.random()*.4);p2.vx=Math.cos(a)*4.5;p2.vy=Math.sin(a)*4.5;p2.vz=Math.random()*1.5}}}
  else if(L.id==='teo'){for(let i=0;i<3;i++){const q=(t-i*.12)/.7;if(q>0&&q<1){G_();g2.globalAlpha=1-q*q;const r=L.r*T*(1-(1-q)*(1-q));oval(g2,lx(x),ly(y),r,'rgb(24,50,140)',9);oval(g2,lx(x),ly(y),r,i===1?'rgb(200,240,255)':'rgb(70,160,255)',5);g2.globalAlpha=1}}
   if(t<.7&&L.hit<t*60){L.hit+=2;const a=Math.random()*TAU,q=t/.7,r=L.r*(1-(1-q)*(1-q)),p=fx('sq',x+Math.cos(a)*r,y+Math.sin(a)*r,Math.random()*.6,.5);p.vz=1.4}}
  else if(L.id==='otta'){G_();const q=Math.min(1,t/.8),fade=Math.max(0,1-Math.max(0,t-1)*1.6);const a=Math.cos(L.dir),b=Math.sin(L.dir),n=3.6*T,w=1.7*T;g2.setTransform(1,0,0,KY,lx(x),ly(y));g2.lineCap='round';for(let i=0;i<4;i++){g2.globalAlpha=(.13+i*.03)*fade;g2.strokeStyle=i<2?'rgb(214,92,30)':'rgb(255,168,66)';g2.lineWidth=2*w*(1-i*.21);g2.beginPath();g2.moveTo(-a*n,-b*n);g2.lineTo(-a*n+2*n*q*a+.1,-b*n+2*n*q*b);g2.stroke()}g2.lineCap='butt';g2.setTransform(1,0,0,1,0,0);g2.globalAlpha=1}
  return}
 const t=L.t;
 if(L.id==='brisa'){const f=FX.landfall_island,im=f?f.im:IMG['island.webp'],q=f?f.frames[0]:im?{x:0,y:0,w:im.width,h:im.height}:null;if(q&&t>.2){const p=Math.min(1,(t-.2)/.46),h=(1-p*p)*13,sink=t>.66?Math.min(1,(t-.66)/.9):0,k=t>1.15?Math.max(0,1-(t-1.15)*2.6):1;if(k>0){cx.globalAlpha=k;const dn=t>.66?Math.round(q.h*.30+sink*8):0,cutH=q.h-dn,X=wx(x)-(q.w>>1)*Z,Y=wy(y,h)-(q.h-dn-8)*Z;cx.drawImage(im,q.x,q.y,q.w,cutH,X,Y,q.w*Z,cutH*Z);cx.globalAlpha=1}}
  if(t>.64&&t<.73){cx.globalAlpha=.36;cx.fillStyle='#eafcff';cx.fillRect(0,0,DW,DH);cx.globalAlpha=1}}
 else if(L.id==='teo'){if(t<.09){cx.globalAlpha=.45;cx.fillStyle='#9fd8ff';cx.fillRect(0,0,DW,DH);cx.globalAlpha=1}}
 else if(L.id==='otta'){const a=Math.cos(L.dir),b=Math.sin(L.dir),F=FX.bowls;for(let i=0;i<12;i++){const s=t+.14-i*.055;if(s<0)continue;const k=s/.26,f=-4.4+i*.8,sd=((i*5)%3-1)*.75;if(k>=1){if(!(L.hit&1<<i)){L.hit|=1<<i;const X=x+f*a-sd*b,Y=y+f*b+sd*a;if(FX.bowl_burst)anim('bowl_burst',X,Y+.05,.5);else{const p=fx('spark',X,Y+.05,.2,.2);p.ref=S.spark.gold}}continue}
   const X=lerp2(L.hx,x+f*a-sd*b,k),Y=lerp2(L.hy,y+f*b+sd*a,k),z=1.2*(1-k)+Math.sin(k*Math.PI)*3.2+.3;if(F)fxFrame(F,t+i*.1,wx(X),wy(Y,z),1);else mid(S.bowl,X,Y,z)}}
 else if(L.id==='ilo'){A_();const kx=Math.round(lx(KT.x)),ky=Math.round(ly(KT.y,KT.z));const q=Math.min(1,t/.13),o=t<.75?1:Math.max(0,1-(t-.75)*2.5),tight=t>.4;a2.globalAlpha=o;for(let i=0;i<G.enemies.length;i++){const e=G.enemies[i],r=e._v;if(!r)continue;const X=lx(r.x),Y=ly(r.y,r.z+top(r,60)*.45),tx=kx+(X-kx)*q,ty=ky+(Y-ky)*q;a2.strokeStyle='rgba(20,40,30,.85)';a2.lineWidth=3.4;a2.beginPath();a2.moveTo(kx,ky);a2.quadraticCurveTo((kx+tx)/2,(ky+ty)/2+(tight?0:18),tx,ty);a2.stroke();a2.strokeStyle=tight?'#ffffff':'rgb(143,232,166)';a2.lineWidth=1.5;a2.stroke();if(!tight)for(let j=0;j<3;j++){const z=(t*2.4+j*.33)%1;mid2(S.letter,kx+(tx-kx)*z,ky+(ty-ky)*z)}
   if(tight&&!(L.hit&1<<(i&15))){L.hit|=1<<(i&15);if(FX.thread_pull)anim('thread_pull',r.x,r.y+.05,r.z+top(r,60)*.45)}}a2.globalAlpha=1}}
const lerp2=(a,b,t)=>a+(b-a)*t;
function mid2(im,X,Y){a2.drawImage(im,Math.round(X)-(im.width>>1),Math.round(Y)-(im.height>>1))}

// ---------- numbers
function numbers(dt){cx.imageSmoothingEnabled=true;const u=DH/540;for(let i=0;i<NUM.length;i++){const q=NUM[i];if(!q.on)continue;q.t+=dt;const t=q.t/q.dur;if(t>=1){q.on=0;continue}
  const up=(1-Math.pow(1-t,3))*9*u,X=wx(q.x)+q.dx*u,Y=wy(q.y,q.z)-up,al0=t>.7?(1-t)/.3:1,big=q.st===2,s=q.t<.1?1+(big||q.st===6?.7:.3)*(1-q.t/.1):1;cx.globalAlpha=al0;
  if(q.word){const w=WORD[q.word];if(w){const W=w.width*s,H=w.height*s;cx.drawImage(w,Math.round(X-W/2),Math.round(Y-H/2),W,H)}continue}
  const m=GM[q.st],h=GH[q.st];let W=0,k;for(k=0;k<q.n;k++)W+=m[q.d[k]].a;
  if(big||s>1){const r=big?-.087:0,c=Math.cos(r)*s,d=Math.sin(r)*s;cx.setTransform(c,d,-d,c,X,Y);let x=-W/2;for(k=0;k<q.n;k++){const o=m[q.d[k]];cx.drawImage(GA,o.x,h.y,o.w,h.h,x-h.p,-h.z*.92,o.w,h.h);x+=o.a}cx.setTransform(1,0,0,1,0,0)}
  else{let x=X-W/2;for(k=0;k<q.n;k++){glyph(q.st,q.d[k],x,Y);x+=m[q.d[k]].a}}}
 cx.globalAlpha=1;cx.imageSmoothingEnabled=false}

function motes(dt){for(let i=0;i<MOT;i++){mx[i]+=dt*(.006+.012*mv[i]);if(mx[i]>1)mx[i]-=1;my[i]-=dt*.005*mv[i];if(my[i]<0)my[i]+=1;const s=Math.sin(real*1.7+i*2.1);if(s<-.2)continue;let X=(mx[i]*VW*1.3-cam.x*.4)%VW;if(X<0)X+=VW;let Y=(my[i]*VH*1.3-cam.y*.4)%VH;if(Y<0)Y+=VH;cx.fillStyle=i%3?'rgba(255,240,186,.75)':'rgba(255,255,255,.75)';cx.fillRect(Math.round(X)*Z,Math.round(Y)*Z,(i%4===0?2:1)*Z,Z)}}
function finger(){const X=Math.round(aim.fx*kx),Y=Math.round(aim.fy*ky);cx.drawImage(S.touch,X-19*Z,Y-19*Z,38*Z,38*Z)}
// the small moving finger of the hints
function demo(g){const d=V.demo;d.t=(d.t||0)+0.016;const c=d.t%2.4;let X,Y,o=1;if(d.k==='tap'){X=d.x;Y=d.y;const p=c%1.2;const s=p<.18?1-.18*Math.sin(p/.18*Math.PI):1;o=p<1?1:1-(p-1)*5;V.toScreen(X,Y,d.z||0,TMP);fingerAt(TMP.x,TMP.y,s,Math.max(0,o))}
 else{const p=Math.max(0,Math.min(1,(c-.5)/1));const e=p*p*(3-2*p);X=d.x+(d.x2-d.x)*e;Y=d.y+(d.y2-d.y)*e;o=c>1.9?Math.max(0,1-(c-1.9)*4):1;V.toScreen(X,Y,0,TMP);fingerAt(TMP.x,TMP.y,1,o)}}
const TMP={x:0,y:0};
function fingerAt(x,y,s,o){const w=Math.round(38*Z*s);cx.globalAlpha=o*.9;cx.drawImage(S.touch,Math.round(x*kx)-(w>>1),Math.round(y*ky)-(w>>1),w,w);cx.globalAlpha=1}
// the gold arrow at the edge
V.next={on:false,x:0,y:0};
function nextArrow(g){const x=cssW*.925-(V.edge||0),y=cssH*.5;V.next.on=true;V.next.x=x;V.next.y=y;const k=Math.round(Math.abs(Math.sin(real*4))*6)*Z,X=Math.round(x*kx)+k,Y=Math.round(y*ky),s=S.arrow;cx.drawImage(s,X-23*Z,Y-17*Z,46*Z,34*Z);cx.globalAlpha=.75;cx.drawImage(s,X-53*Z,Y-Math.round(12*Z),33*Z,24*Z);cx.globalAlpha=1}
const TMQ={x:0,y:0};
V.glyphs=()=>{if(cv.width>2)glyphs()};
const TOOL={get cx(){return cx},get g2(){G_();return g2},get a2(){A_();return a2},wx,wy,lx,ly,put,mid,fx,anim,bits,dust,crescent,mk,poly,disc,oval,sprite,fxFrame,plate,put2,tl,at,BIT,FX,ATL,T,TY,TZ,KY,LOW,get Z(){return Z},get DW(){return DW},get DH(){return DH},get VW(){return VW},get real(){return real},get clock(){return clock},IMG,want,stop(v){stop=Math.max(stop,v)}};V.TOOL=TOOL;
window.HZV=V;
})();
