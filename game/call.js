// Horizons: the calling of heroes with the blue lantern. window.HZCall
// HZCall.play(list,{el,onEnd,fast,again}) shows the result of P.C.callLantern(S,n).list. It gives a Promise ('end' or 'again').
// HZCall.pending() gives the list that nobody has seen yet (page closed in the middle), or null. HZCall.resume({el,onEnd}) shows it.
// One canvas (at most 1280 dots wide), one clock. Every part is a function of its own time, so a test can step it: HZCall.film(list,{el}).
(function(){
'use strict';
const TAU=Math.PI*2,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,st=(t,a,b)=>{const u=cl((t-a)/(b-a));return u*u*(3-2*u)},eo=u=>1-Math.pow(1-cl(u),3),eo5=u=>1-Math.pow(1-cl(u),5),ei=u=>Math.pow(cl(u),3),mix=(a,b,u)=>a+(b-a)*u,hump=(t,m,w)=>Math.exp(-Math.pow((t-m)/w,2)),
 back=u=>{u=cl(u);const c=1.9;return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)};
let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},R=(a,b)=>a+(b-a)*rnd();
const PICS=['cl_g0.webp','cl_g1.webp','cl_g2.webp','cl_n0.webp','cl_n1.webp','cl_n2.webp','cl_links.webp','cl_lamp.webp','cl_isles.webp','cl_sea.webp'];
const PAINTED={brisa:1,marit:1,teo:1,otta:1,ilo:1},CUT={brisa:1,otta:1},EDGE={brisa:[.3,0,0],otta:[.3,0,0],ilo:[.12,.12,.05]};           // sides where the painting ends: they fade into the light           // tall paintings. The others are whole figures that stand
const COL={SSR:'255,160,52',SR:'176,112,255',S:'120,196,255',V:'255,120,60',W:'214,240,255'};
const LOOK={
 SSR:{bg:[[0,'#fffaf0'],[.07,'#ffe9b4'],[.17,'#ffbe58'],[.31,'#f5863c'],[.47,'#c94f5f'],[.65,'#6d2f73'],[.84,'#2c1a57'],[1,'#17103c']],sil:['#3a0f2c','#12041c'],rim:'#ffe3a0',glow:'#ff8f2a',left:'24,10,48',cloud:'g'},
 SR:{bg:[[0,'#fdf8ff'],[.06,'#e7d0ff'],[.16,'#b88aff'],[.32,'#7d47dd'],[.52,'#4b279f'],[.76,'#251560'],[1,'#120b36']],sil:['#2f1263','#120627'],rim:'#ecd6ff',glow:'#9a55ff',left:'16,8,48',cloud:'p'},
 V:{bg:[[0,'#ffe0b0'],[.04,'#ff9a4e'],[.13,'#b8403f'],[.28,'#5c1d4c'],[.5,'#261140'],[.76,'#0f081f'],[1,'#06030e']],sil:['#1c0a22','#050208'],rim:'#ff9a5a',glow:'#ff5a2a',left:'6,3,14',cloud:'v'}};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return[c,c.getContext('2d')]};
const el2=(t,c,p,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;if(p)p.appendChild(e);return e};

// ---------- small pictures that are painted once
const K={};let made=false;
function soft(rgb,mid){const[c,x]=mk(128,128),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,`rgba(${rgb},1)`);g.addColorStop(.16,`rgba(${rgb},${mid||.62})`);g.addColorStop(.42,`rgba(${rgb},.2)`);g.addColorStop(.72,`rgba(${rgb},.05)`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.fillRect(0,0,128,128);return c}
function spark(rgb){const[c,x]=mk(96,96);x.translate(48,48);const g=x.createRadialGradient(0,0,0,0,0,30);g.addColorStop(0,`rgba(${rgb},.9)`);g.addColorStop(.3,`rgba(${rgb},.3)`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.fillRect(-48,-48,96,96);x.fillStyle='#fff';x.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,d=k%2?3.4:46;x.lineTo(Math.cos(a)*d,Math.sin(a)*d)}x.fill();return c}
function rays(rgb,seed,n,wide){sd=seed;const[a,x]=mk(256,256);x.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const q=i/n*TAU+R(-.1,.1),w=R(.012,.07)*wide,l=R(70,126),k=R(.25,1),g=x.createRadialGradient(128,128,4,128,128,l);g.addColorStop(0,`rgba(${rgb},${.6*k})`);g.addColorStop(.35,`rgba(${rgb},${.3*k})`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.beginPath();x.moveTo(128,128);x.lineTo(128+Math.cos(q-w)*l,128+Math.sin(q-w)*l);x.lineTo(128+Math.cos(q+w)*l,128+Math.sin(q+w)*l);x.fill()}
 const[b,y]=mk(128,128);y.imageSmoothingQuality='high';y.drawImage(a,0,0,128,128);const[c,z]=mk(384,384);z.imageSmoothingQuality='high';z.globalAlpha=.6;z.drawImage(b,0,0,384,384);z.globalAlpha=.5;z.drawImage(a,0,0,384,384);return c}
const over=(i,col,a,mode)=>{const[c,x]=mk(i.width,i.height);x.drawImage(i,0,0);x.globalCompositeOperation=mode||'source-atop';x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,c.width,c.height);return c};
const grad=(x,h,c,a)=>{const g=x.createLinearGradient(0,0,0,h*.75);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);return g};
function make(){if(made)return;made=true;const I=HZP.img,p=n=>I['cl_'+n+'.webp'];
 K.sW=soft(COL.W);K.sB=soft('90,150,255',.5);K.sSSR=soft(COL.SSR);K.sSR=soft(COL.SR);K.sS=soft(COL.S);K.sV=soft(COL.V);K.sH=soft('255,248,224',.8);K.sHP=soft('248,238,255',.8);
 K.kSSR=spark('255,214,110');K.kSR=spark('206,160,255');K.kS=spark('150,215,255');K.kV=spark('255,150,90');
 K.rSSR=rays('255,184,74',31,40,1);K.rSR=rays('206,160,255',77,34,.9);K.rV=rays('255,130,80',19,22,.8);K.rS=rays('150,205,255',53,26,.8);
 for(const k of['SSR','SR','V']){const[c,x]=mk(480,240),g=x.createRadialGradient(0,0,0,0,0,330);LOOK[k].bg.forEach(([o,q])=>g.addColorStop(o,q));x.translate(317,104);x.scale(1,.82);x.fillStyle=g;x.fillRect(-400,-200,900,600);K['bg'+k]=c}
 const bad=!p('sea');K.sea=bad?mk(16,8)[0]:p('sea');K.lamp=bad?mk(115,242)[0]:p('lamp');K.links=p('links')||mk(672,112)[0];K.isles=p('isles')||mk(335,330)[0];K.linkSSR=over(K.links,'#ffb52e',.5);K.linkSR=over(K.links,'#a56bff',.5);
 for(let i=0;i<3;i++){const g=p('g'+i)||mk(62,28)[0],n=p('n'+i)||mk(62,28)[0];K['g'+i]=g;K['n'+i]=n;{const c=over(n,'#a24dff',.42,'source-atop'),x=c.getContext('2d');x.globalCompositeOperation='source-atop';x.globalAlpha=1;x.fillStyle=grad(x,c.height,'255,138,216',.4);x.fillRect(0,0,c.width,c.height);K['p'+i]=c}{const c=over(n,'#120720',.72,'source-atop'),x=c.getContext('2d');x.globalCompositeOperation='source-atop';x.globalAlpha=1;x.fillStyle=grad(x,c.height,'255,106,58',.42);x.fillRect(0,0,c.width,c.height);K['v'+i]=c}}
 for(const[k,a,b,c]of[['SSR','#fffdf2','#ffe08a','#f0913a'],['SR','#ffffff','#dcc0ff','#8a55e6'],['S','#ffffff','#cfe8ff','#7fb0e8'],['V','#fff0dc','#ff9a5c','#b03426']]){const[q,x]=mk(160,80),g=x.createRadialGradient(80,40,0,80,40,92);g.addColorStop(0,a);g.addColorStop(.06,a);g.addColorStop(.22,b);g.addColorStop(.58,c);x.fillStyle=g;x.fillRect(0,0,160,80);K['f'+k]=q}
 K.isleDark=over(K.isles,'#4b1a3e',.55);K.lampOff=over(K.lamp,'#0a0a26',.76);
 // the chain as a strip of 40 links, dark and lit
 {const n=60,s=34,step=17.6;const[c,x]=mk(36,n*step+20);for(const ps of[0,1])for(let i=0;i<n;i++)if(i%2===ps)x.drawImage(K.links,(i%2)*112,0,112,112,1,i*step-4,s,s);K.chainH=n*step+20;K.chain=over(c,'#0b1038',.5);const l=over(c,'#9fe0ff',.55);const y=l.getContext('2d');y.globalCompositeOperation='source-atop';y.globalAlpha=.35;y.fillStyle='#fff';y.fillRect(10,0,8,l.height);K.chainL=l;K.chainG=over(l,'#ffc444',.62);K.chainP=over(l,'#b685ff',.6);K.chainV=over(l,'#ff7a3a',.66);K.chainS=l}
 // water: the sky once more, upside down. "still" is a mirror, "rough" is torn into waves
 {const w=560,h=130,[a,x]=mk(w,h),src=K.sea,sh=src.height*.83;x.save();x.translate(0,h);x.scale(1,-1);x.drawImage(src,0,src.height*.2,src.width,sh-src.height*.2,0,0,w,h);x.restore();const shade=(y,k)=>{const g=y.createLinearGradient(0,0,0,h);g.addColorStop(0,`rgba(14,20,66,${.12*k})`);g.addColorStop(.5,`rgba(10,14,52,${.5*k})`);g.addColorStop(1,`rgba(5,7,30,${.88*k})`);y.fillStyle=g;y.fillRect(0,0,w,h)};
  const[b,y]=mk(w,h);sd=5;for(let i=0;i<h;i+=2){const amp=1+i*.09;y.globalAlpha=1;y.drawImage(a,0,cl(i+R(-3,3)*amp*.4,0,h-2),w,2,R(-1,1)*amp*1.2-2,i,w+4,2)}y.globalCompositeOperation='lighter';for(let i=0;i<260;i++){const v=Math.pow(rnd(),1.6),yy=v*h,l=mix(3,46,v)*R(.4,1);y.globalAlpha=R(.05,.3)*(1-v*.5);y.fillStyle=rnd()<.3?'#cfe6ff':'#5f86e8';y.beginPath();y.ellipse(R(0,w),yy,l,mix(.4,1.5,v),0,0,TAU);y.fill()}y.globalCompositeOperation='source-over';y.globalAlpha=1;shade(y,1);shade(x,.86);K.still=a;K.rough=b}
 {const[c,x]=mk(400,60);sd=21;x.globalCompositeOperation='lighter';for(let i=0;i<110;i++){const v=rnd(),l=mix(2,26,v);x.globalAlpha=R(.08,.5);x.fillStyle='#bfe2ff';x.beginPath();x.ellipse(R(10,390),3+v*54,l,mix(.3,1,v),0,0,TAU);x.fill()}K.glint=c}
 // the deep: dark water with a last bit of light from above
 {const[c,x]=mk(64,240),g=x.createLinearGradient(0,0,0,240);g.addColorStop(0,'rgba(8,12,44,0)');g.addColorStop(.09,'#080d30');g.addColorStop(.3,'#0a1440');g.addColorStop(.62,'#060a24');g.addColorStop(1,'#02030c');x.fillStyle=g;x.fillRect(0,0,64,240);K.deep=c}
 // dark edges and the dark left side for the letters
 {const[c,x]=mk(200,96),g=x.createRadialGradient(100,48,34,100,48,116);g.addColorStop(0,'rgba(4,3,16,0)');g.addColorStop(1,'rgba(4,3,16,.82)');x.fillStyle=g;x.fillRect(0,0,200,96);K.vig=c}
 for(const k of['SSR','SR','V']){const[c,x]=mk(200,4),g=x.createLinearGradient(0,0,200,0),l=LOOK[k].left;g.addColorStop(0,`rgba(${l},.86)`);g.addColorStop(.42,`rgba(${l},.6)`);g.addColorStop(1,`rgba(${l},0)`);x.fillStyle=g;x.fillRect(0,0,200,4);K['l'+k]=c}
 // a flame, bright inside
 {const[c,x]=mk(64,96);const f=(s,col,a)=>{x.globalAlpha=a;x.fillStyle=col;x.beginPath();x.moveTo(32,94);x.bezierCurveTo(32-26*s,92,32-24*s,58,32-6*s,94-70*s);x.bezierCurveTo(32-2*s,94-50*s,32+4*s,94-66*s,32+3*s,94-90*s);x.bezierCurveTo(32+18*s,94-60*s,32+28*s,92,32,94);x.fill()};f(1,'#2f74ff',.5);f(.86,'#4fa6ff',.8);f(.64,'#8fdcff',.95);f(.38,'#ffffff',1);K.flame=c}
 sd=99;K.sp=[...Array(120)].map(()=>({a:R(0,TAU),v:R(120,820),s:R(.8,2.6),p:R(0,6),b:rnd(),w:rnd()<.2}));K.dust=[...Array(46)].map(()=>[rnd(),rnd(),R(.4,1.4),R(0,6),R(.5,1.6)]);
 hand()}
// the hand with the match, a dark shape with warm light on its edge. Point 0,0 = tip of the match
function hand(){const[c,x]=mk(800,560);x.translate(24,24);const O='#120b2c';
 x.lineJoin=x.lineCap='round';const body=new Path2D('M42 17C41 9 49 6 57 7C73 6 87 0 103-1C126-4 148 5 166 19L210 48L186 100C174 93 160 91 148 93C134 99 116 99 106 91C94 91 86 83 90 75C80 73 76 63 84 57C78 53 78 47 84 43C74 43 60 37 52 34C43 33 42 25 49 23C45 22 43 20 42 17Z'),cuff=new Path2D('M196 34L238 56L210 126L168 98Z'),sl=new Path2D('M232 50C300 70 400 130 520 230C620 312 700 400 790 520L790 560L420 560C360 420 280 230 204 120Z');
 let g=x.createLinearGradient(210,60,480,330);g.addColorStop(0,'#3a2c78');g.addColorStop(1,'#120d30');x.fillStyle=g;x.strokeStyle=O;x.lineWidth=4;x.fill(sl);x.stroke(sl);x.strokeStyle='rgba(150,130,240,.55)';x.lineWidth=2.4;x.beginPath();x.moveTo(236,54);x.bezierCurveTo(302,76,400,136,516,232);x.bezierCurveTo(590,292,650,360,700,420);x.stroke();
 x.strokeStyle='rgba(10,6,34,.5)';x.lineWidth=5;x.beginPath();x.moveTo(262,96);x.quadraticCurveTo(350,150,440,260);x.moveTo(240,120);x.quadraticCurveTo(320,210,380,330);x.moveTo(400,170);x.quadraticCurveTo(500,250,560,350);x.stroke();
 x.fillStyle='#8a6330';x.strokeStyle=O;x.lineWidth=4;x.fill(cuff);x.stroke(cuff);x.strokeStyle='#ffe0a0';x.lineWidth=2.4;x.beginPath();x.moveTo(198,37);x.lineTo(234,56);x.stroke();
 x.strokeStyle='#e8c98e';x.lineWidth=4.4;x.beginPath();x.moveTo(4,3);x.lineTo(60,25);x.stroke();x.strokeStyle='#5a2a1a';x.lineWidth=5;x.beginPath();x.moveTo(1,1);x.lineTo(9,5);x.stroke();
 g=x.createRadialGradient(10,8,6,40,20,190);g.addColorStop(0,'#ffcf9a');g.addColorStop(.3,'#c47a4e');g.addColorStop(.62,'#6b3a45');g.addColorStop(1,'#2a1a48');x.fillStyle=g;x.strokeStyle=O;x.lineWidth=4;x.fill(body);x.stroke(body);
 x.strokeStyle='rgba(40,14,34,.75)';x.lineWidth=2.6;x.beginPath();x.moveTo(84,43);x.quadraticCurveTo(104,46,124,42);x.moveTo(84,57);x.quadraticCurveTo(106,64,128,58);x.moveTo(90,75);x.quadraticCurveTo(108,80,126,75);x.moveTo(52,34);x.quadraticCurveTo(80,30,100,22);x.stroke();
 x.strokeStyle='#ffe2b4';x.lineWidth=2.4;x.beginPath();x.moveTo(45,12);x.bezierCurveTo(60,6,88,1,104,2);x.bezierCurveTo(124,0,146,8,163,21);x.stroke();x.fillStyle='#ffe9cf';x.globalAlpha=.8;x.beginPath();x.ellipse(50,13,5,2.6,-.2,0,TAU);x.fill();K.hand=c}

// ---------- one hero: his picture in the size of the screen, his dark shape with light on the edge, his glow
const HC={};
function hero(id,q,W,H,look){const key=id+look+Math.round(W)+Math.round(H);if(HC[key])return HC[key];const img=HZP.img['cl_full_'+id+'.webp']||HZP.img['full_'+id+'.webp'],L=LOOK[look]||LOOK.SR,pt=!!PAINTED[id]&&!!img;let w,h,src=img;if(!img){src=figure(id);}
 let cutR=0;if(pt){h=H*1.2;w=h*src.width/src.height;cutR=CUT[id]?1:0;if(cutR){h=H*1.44;w=h*src.width/src.height}}else{const k=Math.min(H*.84/src.height,W*.5/src.width);h=src.height*k;w=src.width*k}
 const cw=w*q,ch=h*q,[pic,x]=mk(cw,ch);x.imageSmoothingQuality='high';x.drawImage(src,0,0,pic.width,pic.height);
 if(EDGE[id]){const W1=pic.width,H1=pic.height,[l,r,t]=EDGE[id];x.globalCompositeOperation='destination-out';const cut=(x0,y0,x1,y1)=>{const g=x.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.3,'rgba(0,0,0,.86)');g.addColorStop(.6,'rgba(0,0,0,.4)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W1,H1)};if(l)cut(0,0,W1*l,0);if(r)cut(W1,0,W1*(1-r),0);if(t)cut(0,0,0,H1*t);x.globalCompositeOperation='source-over'}
 const sil=(()=>{const[c,y]=mk(pic.width,pic.height),g=y.createLinearGradient(0,0,0,c.height);g.addColorStop(0,L.sil[0]);g.addColorStop(1,L.sil[1]);y.drawImage(pic,0,0);y.globalCompositeOperation='source-in';y.fillStyle=g;y.fillRect(0,0,c.width,c.height);y.globalCompositeOperation='source-atop';y.globalAlpha=.13;y.drawImage(pic,0,0);
  const edge=(dx,dy,a)=>{const[r,z]=mk(c.width,c.height);z.drawImage(pic,0,0);z.globalCompositeOperation='source-in';z.fillStyle=L.rim;z.fillRect(0,0,r.width,r.height);z.globalCompositeOperation='destination-out';z.drawImage(pic,dx*q,dy*q);y.globalAlpha=a;y.drawImage(r,0,0)};edge(-3.4,2.6,.95);edge(3,2.2,.8);edge(-1.4,1.2,1);return c})();
 const glow=(()=>{const s=.09,p=26,[c,y]=mk(pic.width*s+p*2,pic.height*s+p*2);y.drawImage(pic,p,p,pic.width*s,pic.height*s);y.globalCompositeOperation='source-in';y.fillStyle=L.glow;y.fillRect(0,0,c.width,c.height);let a=c;for(let i=0;i<3;i++){const[b,z]=mk(c.width,c.height);z.globalAlpha=.24;for(const[dx,dy]of[[-3,0],[3,0],[0,-3],[0,3],[-2,-2],[2,2],[2,-2],[-2,2]])z.drawImage(a,dx*(i+.7)*.8,dy*(i+.7)*.8);a=b}return{c:a,p,s}})();
 const white=(()=>{const[c,y]=mk(pic.width/3,pic.height/3);y.drawImage(pic,0,0,c.width,c.height);y.globalCompositeOperation='source-in';y.fillStyle=look==='SR'?'#f3e6ff':look==='V'?'#ffd9b8':'#fff4d2';y.fillRect(0,0,c.width,c.height);return c})();
 if(!img){const y=pic.getContext('2d');y.globalCompositeOperation='source-over';y.globalAlpha=1;y.clearRect(0,0,pic.width,pic.height);y.drawImage(sil,0,0);y.globalCompositeOperation='source-atop';const g=y.createRadialGradient(cw*.62,ch*.1,0,cw*.62,ch*.1,ch*.75);g.addColorStop(0,L.rim);g.addColorStop(.35,L.glow);g.addColorStop(1,'rgba(0,0,0,0)');y.globalAlpha=.3;y.fillStyle=g;y.fillRect(0,0,cw,ch);y.globalAlpha=1}      // no picture yet: he stays a shadow with light on the edge
 return HC[key]={pic,sil,glow,white,w,h,pt,cutR,q}}
// a figure for a hero without a picture: cloak in the wind and the tool of his role
function figure(id){const d=(HZDATA.heroes||[]).find?HZDATA.heroes.find(h=>h.id===id):null,role=String(d&&d.role||'striker').toLowerCase(),[c,x]=mk(560,760),P=s=>x.fill(new Path2D(s));x.fillStyle='#8890c8';x.strokeStyle='#8890c8';x.lineCap='round';
 P('M280 60C326 60 350 96 346 138C342 176 318 200 282 200C246 200 220 174 218 138C216 96 238 60 280 60Z');P('M226 120C206 70 250 30 296 40C350 44 372 96 352 150C346 116 320 104 292 108C262 112 240 108 226 120Z');P('M250 190H312L322 226C380 236 410 270 416 340L440 520C462 600 500 660 540 700C470 700 420 676 392 640L380 740H306L288 560L262 740H186L196 540C150 600 90 640 30 640C90 580 120 500 138 400C148 300 178 240 240 226Z');
 x.lineWidth=18;x.beginPath();({guard(){P('M60 300C120 290 170 300 214 330C214 430 190 510 128 560C66 510 48 420 60 300Z')},striker(){x.moveTo(400,420);x.lineTo(520,120);x.stroke();x.lineWidth=40;x.beginPath();x.moveTo(440,320);x.lineTo(530,90);x.stroke()},shooter(){x.lineWidth=14;x.arc(420,360,210,-1.35,1.35);x.stroke();x.lineWidth=4;x.beginPath();x.moveTo(466,155);x.lineTo(466,565);x.stroke()},binder(){x.lineWidth=12;x.moveTo(400,380);x.bezierCurveTo(520,300,440,180,540,140);x.stroke()},healer(){x.moveTo(430,120);x.lineTo(430,720);x.stroke();x.beginPath();x.arc(430,90,40,0,TAU);x.lineWidth=14;x.stroke()},caller(){x.moveTo(420,300);x.lineTo(470,180);x.stroke();P('M440 180C440 110 470 80 500 80C540 90 552 130 548 200Z')}}[role]||(()=>{}))();return c}

// ---------- the words over the picture
const FL={SSR:['#fff6cf','#ffc93c','#f58f2a','#3a1f00','#fffbe6'],SR:['#dcc0ff','#a26bf2','#6a35c8','#ffffff','#e6d2ff'],S:['#d5f5e9','#8fcabb','#5fa595','#0f2f2b','#e6fff6']};let fid=0;
const flag=(l,t)=>{const c=FL[t],id='clf'+(fid++);return `<svg class="hzcall-flag" width="50" height="62" viewBox="0 0 42 52"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".5" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient></defs><path d="M-2 5H44" stroke="#17132e" stroke-width="6"/><path d="M-2 5H44" stroke="#e3c389" stroke-width="3" stroke-dasharray="6 2"/><path d="M3 7h36v40l-18-7-18 7z" fill="url(#${id})" stroke="#17132e" stroke-width="2.6" stroke-linejoin="round"/><path d="M6.500 11h29" stroke="${c[4]}" stroke-width="2" opacity=".9"/><text x="21" y="36" text-anchor="middle" font-family="AS" font-weight="800" font-size="28" fill="${c[3]}">${l}</text></svg>`};
const ribbon=t=>`<svg class="hzcall-new" width="84" height="38" viewBox="0 0 66 30"><path d="M2 3h60l-9 12 9 12H2z" fill="#ef4f45" stroke="#17132e" stroke-width="2.600" stroke-linejoin="round"/><text x="27" y="21" text-anchor="middle" font-family="AS" font-weight="800" font-size="17" fill="#fff">${t}</text></svg>`;
function words(o){const P=HZP,d=P.C&&P.C.data?P.C.data.heroes[o.id]:null,n=(o.name||o.id).split(' '),last=n.length>1?n.pop():'',first=last?n.join(' '):n[0];let say=String(o.summon||(d&&d.summon)||'');
 const nm=(o.name||'').toLowerCase();let L=say.match(/[^.!?]+[.!?]+(\s|$)/g)||[say];L=L.map(s=>s.trim()).filter(Boolean);if(L.length>1)L=L.filter(q=>!nm.includes(q.replace(/[.!?]/g,'').toLowerCase()));if(!L.length)L=[say];const big=last||first,f=Math.min(1,11.4/big.length);
 return `<div class="hzcall-w ${o.tier.toLowerCase()}${o.villain?' vil':''}" data-id="${o.id}"><div class="hzcall-fl">${[...o.tier].map(l=>flag(l,o.tier)).join('')}${o.isNew?ribbon('New'):''}</div><div class="hzcall-nm">${last?`<span class="a">${P.esc(first)}</span>`:''}<span class="b" style="font-size:${Math.round((o.tier==='S'?62:76)*f)}px">${P.esc(big)}</span></div>
 <div class="hzcall-me"><span>${HZIC.force(o.force||(d&&d.force)||'iron',28)}${P.esc(o.force||(d&&d.force)||'')}</span><span>${HZIC.role(d&&d.role||'striker',28)}${P.esc(d&&d.role||'')}</span>${d&&d.title?`<span class="ti">${P.esc(d.title)}</span>`:''}</div><div class="hzcall-sa">${L.map(s=>`<i>${P.esc(s)} </i>`).join('')}</div>${o.isNew||!o.glass?'':`<div class="hzcall-gl">${P.thing('glass',30)}<b>+${o.glass}</b> lamp glass. ${P.esc(first)} is here already.</div>`}</div>`}

// ---------- a hero with a painting that has its own sky: a/sp_<id>.webp, 864 x 1152, the face at about one fifth of the height
const FACE={};                                                   // id: [x,y] of the face as parts of the painting, when it is not [.5,.19]
const spImg=id=>HZP.img['sp_'+id+'.webp']||null,pre0_=(s,lk)=>h=>{if(!spImg(h.id))return 0;painting(h.id,s.q,s.W,s.H,h.tier==='S'&&!h.villain?'S':lk(h));return 1};
function painting(id,q,W,H,k){const key='sp'+id+k+Math.round(W)+Math.round(H);if(HC[key])return HC[key];const im=spImg(id),ra=im.width/im.height,w=Math.max(W*.62,H*1.2*ra),h=w/ra,zq=Math.min(q,im.width*1.1/w),[pic,x]=mk(w*zq,h*zq);x.imageSmoothingQuality='high';x.drawImage(im,0,0,pic.width,pic.height);
 x.globalCompositeOperation='destination-out';const g=x.createLinearGradient(0,0,pic.width*.36,0);for(const[o,a]of[[0,1],[.2,.93],[.45,.62],[.72,.2],[1,0]])g.addColorStop(o,`rgba(0,0,0,${a})`);x.fillStyle=g;x.fillRect(0,0,pic.width*.36+1,pic.height);
 // the same sky, soft, for the rest of the screen: made small and then large again
 const sh=im.width*H/W,[a,y]=mk(20,9);y.imageSmoothingQuality='high';y.drawImage(im,0,0,im.width,Math.min(im.height,sh*1.5),0,0,20,9);const[b,z]=mk(80,36);z.imageSmoothingQuality='high';z.drawImage(a,0,0,80,36);const[c,v]=mk(160,72);v.imageSmoothingQuality='high';v.drawImage(b,0,0,160,72);v.fillStyle=k==='S'?'rgba(16,24,70,.35)':k==='SR'?'rgba(34,12,84,.4)':k==='V'?'rgba(20,4,18,.5)':'rgba(66,20,34,.42)';v.fillRect(0,0,160,72);
 return HC[key]={im,pic,back:c,w,h,f:FACE[id]||window.HZ_ART&&HZ_ART.spf&&HZ_ART.spf[id]||[.5,.19]}}
// darkness with a round hole
function hole(k){if(K['h_'+k])return K['h_'+k];const[c,x]=mk(256,256),l=k==='V'?'5,1,9':k==='SR'?'9,4,32':'14,4,26',g=x.createRadialGradient(128,128,0,128,128,128);for(const[o,a]of[[0,0],[.05,.02],[.1,.3],[.15,.72],[.21,.93],[.3,.965],[1,.975]])g.addColorStop(o,`rgba(${l},${a})`);x.fillStyle=g;x.fillRect(0,0,256,256);return K['h_'+k]=c}
// sparks that fall slowly, some of them near the eye
function fall(x,W,H,t,k,n,a){lite(x);for(let i=0;i<n;i++){const d=K.dust[i%46],e=K.dust[(i*7+3)%46],sp=24+40*d[4]*(.6+e[0]),X=((e[0]*W*1.2+Math.sin(t*.7+d[3])*22-t*14*d[4])%(W*1.2)+W*1.2)%(W*1.2)-W*.1,Y=(e[1]*(H+60)+t*sp)%(H+60)-30,tw=.5+.5*Math.sin(t*(2+d[4]*2)+d[3]*2),near=i%9===0,z=near?46+d[2]*26:7+d[2]*9;S(x,near?K['s'+k]:K['k'+k],X,Y,z,z,a*(near?.3:.35+.65*tw));if(!near)S(x,K.sH,X,Y,z*.3,z*.3,a*tw)}norm(x)}
// one painting on the screen. rt = seconds since it is there. It begins as wide as the screen and comes to rest on the right
function spDraw(x,A,W,H,rt,from){const u=eo5(rt/.95),z=1+.075*(1-Math.exp(-Math.max(0,rt)/7)),w=mix(from?from[2]:A.w*1.05,A.w,u)*z,h=w*A.h/A.w,X1=W-A.w*.985+(A.w-A.w*z)*.5,Y1=H*.36-A.f[1]*h*1.02-(A.f[1]*A.h>H*.3?0:H*.03)+8*Math.sin(rt*.25),Y=Math.min(0,Math.max(H-h,mix(from?from[1]:Y1,Y1,u))),X=mix(from?from[0]:X1,X1,u);x.drawImage(A.pic,X,Y,w,h);return[X+w*A.f[0],Y+h*A.f[1]]}

// ---------- the show
function Show(list,o){const P=HZP;this.o=o||{};const DH=P.C&&P.C.data?P.C.data.heroes:{};list=list.map(h=>DH[h.id]&&DH[h.id].villain&&!h.villain?Object.assign({},h,{villain:true}):h);        // a villain always comes in his own way
 this.list=list;this.n=list.length;const T=['S','SR','SSR'],rk=r=>T.indexOf(r.tier)*4+(r.villain?2:0)+(r.isNew?1:0);this.best=list.slice().sort((a,b)=>rk(b)-rk(a))[0];
 const r=this.root=el2('div','hzcall unit',this.o.el||P.app);P.unit(r);this.cv=el2('canvas','',r);this.x=this.cv.getContext('2d',{alpha:false});this.tx=el2('div','hzcall-t',r);this.skip=el2('button','hzcall-skip',r,'Skip all <b>&#187;</b>');this.nx=el2('div','hzcall-nx',r,'Tap to go on');this.q=0;this.low=1;this.size();this.i=0;this.t=0;this.parts=[];make();
 let s=0;for(const h of list)s=(s*31+h.id.charCodeAt(0)+h.id.length*7+(h.glass||0))|0;this.fake=this.best.tier==='SSR'&&(this.o.fake!=null?this.o.fake:((s>>>3)+(P.S&&P.S.lantern?P.S.lantern.n:0))%5<3);
 const lk=h=>h.villain?'V':h.tier,q=()=>this.q;const pre=h=>{if(h.tier!=='S'||h.villain)hero(h.id,q(),this.W,this.H,lk(h));else hero(h.id,q(),this.W,this.H,'SR')},pre0=pre0_(this,lk);
 if(this.n===1){const h=list[0];if(!this.o.fast)this.parts.push(gather(h.tier,this.fake,h.villain));this.parts.push(h.tier==='S'&&!h.villain?stand(h,1):arrive(h,1));this.pre=[()=>pre0(h)||pre(h)]}
 else{const rest=list.slice();rest.splice(rest.indexOf(this.best),1);const row=[...rest,this.best];if(!this.o.fast)this.parts.push(gather('W',0,0,1));this.parts.push(lights(row,this.fake));const sc=row.filter(h=>h.tier==='SSR'||h.villain||(h.tier==='SR'&&h.isNew));if(!sc.length)sc.push(this.best);
  const seen={},uq=sc.filter(h=>seen[h.id]?0:(seen[h.id]=1));uq.forEach((h,i)=>this.parts.push(h.tier==='S'&&!h.villain?stand(h,0):arrive(h,0,i===uq.length-1)));this.pre=uq.map(h=>()=>pre0(h)||pre(h));this.parts.push(table(list))}
 this.enter()}
Show.prototype={
 size(){const P=HZP;this.W=P.UW;this.H=P.UH;const want=Math.min(1280,this.W*P.U*(window.devicePixelRatio||1))*this.low,q=Math.max(want,Math.min(640,this.W))/this.W;if(Math.abs(q-this.q)<.005&&this.cw===this.W&&this.chh===this.H)return;this.q=q;this.cw=this.W;this.chh=this.H;this.cv.width=Math.round(this.W*q);this.cv.height=Math.round(this.H*q);this.cv.style.width=this.W+'px';this.cv.style.height=this.H+'px';this.x.imageSmoothingEnabled=true},
 enter(){const p=this.p=this.parts[this.i];this.t=0;this.ci=0;this.tx.innerHTML='';this.fx=null;this.nx.classList.remove('on');if(p.enter)p.enter(this);if(p.html){this.tx.innerHTML=p.html;const w=this.tx;this.el={fl:[...w.querySelectorAll('.hzcall-flag')],nw:w.querySelector('.hzcall-new'),nm:w.querySelector('.hzcall-nm'),me:w.querySelector('.hzcall-me'),sa:[...w.querySelectorAll('.hzcall-sa i')],gl:w.querySelector('.hzcall-gl')}}this.root.classList.toggle('tab',p.id==='table')},
 frame(t){const x=this.x,q=this.q;x.setTransform(q,0,0,q,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';this.p.draw(this,t)},
 next(){if(this.i<this.parts.length-1){this.i++;this.enter()}else this.end('end')},
 tap(){const p=this.p;if(p.id==='table')return;if(p.mid&&this.t<p.mid-.08){this.t=p.mid;while(p.cues&&this.ci<p.cues.length&&p.cues[this.ci][0]<this.t-.02){const c=p.cues[this.ci++];if(c[1].slice(0,4)==='mus:')HZP.music(c[1].slice(4))}}else if(this.t<p.full-.05){this.t=p.full;while(p.cues&&this.ci<p.cues.length&&p.cues[this.ci][0]<=this.t){const c=p.cues[this.ci++];if(c[1].slice(0,4)==='mus:')HZP.music(c[1].slice(4))}}else if(this.t>p.full+.12||!p.hold)this.next()},
 all(){HZP.snd('tap');if(this.n>1){this.i=this.parts.length-1;this.enter()}else if(this.i<this.parts.length-1){this.i=this.parts.length-1;this.enter();this.t=this.p.full;this.ci=99}else this.end('end')},
 run(){let last=performance.now(),slow=0,cnt=0;const go=now=>{if(this.dead)return;this.raf=requestAnimationFrame(go);const dt=now-last>400?.016:Math.min(.12,(now-last)/1000);if(now-last<250){slow+=now-last;cnt++}last=now;
   if(cnt>=24){const avg=slow/cnt;slow=cnt=0;this.fps=1000/avg;if(avg>36&&this.low>.66){this.low=Math.max(.66,this.low*.82);this.size()}}
   if(this.pre&&this.pre.length&&this.t>.12){this.pre.shift()()}
   this.t+=dt;const p=this.p;if(p.cues)while(this.ci<p.cues.length&&p.cues[this.ci][0]<=this.t){const s=p.cues[this.ci++];if(s[1].slice(0,4)==='mus:')HZP.music(s[1].slice(4));else HZP.snd(s[1],s[2])}
   if(p.hold){if(this.t>=p.full+.25)this.nx.classList.add('on')}else if(this.t>=p.len){this.next();return}
   this.frame(this.t)};this.raf=requestAnimationFrame(go)},
 end(v){if(this.dead)return;this.dead=1;cancelAnimationFrame(this.raf);this.off&&this.off();const P=HZP;try{if(P.S&&P.C&&P.S.pending&&!this.o.keep){P.C.pullSeen(P.S);P.save()}}catch(e){console.error(e)}for(const k in HC)delete HC[k];this.root.classList.add('bye');setTimeout(()=>this.root.remove(),260);if(this.o.onEnd)this.o.onEnd(v);if(this.done)this.done(v)}};

// drawing helpers
const S=(x,i,cx,cy,w,h,a)=>{if(a<=.004)return;x.globalAlpha=a>1?1:a;x.drawImage(i,cx-w/2,cy-h/2,w,h)};
const lite=x=>x.globalCompositeOperation='screen',norm=x=>{x.globalCompositeOperation='source-over';x.globalAlpha=1};
const fillA=(x,W,H,c,a)=>{if(a<=.004)return;x.globalAlpha=cl(a);x.fillStyle=c;x.fillRect(0,0,W,H);x.globalAlpha=1};
// a flash of light: first it only makes things brighter, at its height it covers all
// k = tier: the flash is white in its middle (cx, cy) and has the colour of the tier at the sides, so it is never an empty sheet
const flash=(x,W,H,k,a,cx,cy)=>{if(a<=.004)return;const i=K['f'+k],w=W*2.3,h=H*2.7,X=(cx==null?W/2:cx)-w/2,Y=(cy==null?H/2:cy)-h/2;x.globalCompositeOperation='screen';x.globalAlpha=cl(a*1.15);x.drawImage(i,X,Y,w,h);x.globalCompositeOperation='source-over';if(a>.55){x.globalAlpha=cl((a-.55)/.45)*.9;x.drawImage(i,X,Y,w,h)}x.globalAlpha=1};
// a chain that runs from (cx,cy) in one direction. dark = all of it, lit = how far the light has come (0..1), k = tier
function ray(x,cx,cy,an,r0,len,w,k,lit,dark){const rn=k==='SSR'?'G':k==='SR'?'P':k==='V'?'V':'S';x.save();x.translate(cx,cy);x.rotate(an-Math.PI/2);const strip=(im,l)=>{const m=35.2*28*w/36;for(let y=0;y<l;y+=m){const q=Math.min(m,l-y);x.drawImage(im,0,8,36,Math.max(1,q/w*36),-w/2,r0+y,w,q)}};if(dark>.01){x.globalAlpha=dark;strip(K.chain,len)}
 if(lit>0){const l=len*cl(lit);if(w>=18){x.globalCompositeOperation='screen';x.globalAlpha=.55;x.drawImage(K['s'+k],-w*1.7,r0-w,w*3.4,l+w*2)}x.globalCompositeOperation='source-over';x.globalAlpha=1;strip(K['chain'+rn],l);if(lit<1){x.globalCompositeOperation='screen';S(x,K['k'+k],0,r0+l,w*5,w*5,1);S(x,K.sH,0,r0+l,w*2,w*2,1)}}x.restore();norm(x)}
const turn=(x,i,cx,cy,s,r,a)=>{if(a<=.004)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.rotate(r);x.drawImage(i,-s/2,-s/2,s,s);x.restore()};
const HZN=286,LX=.5;                                             // the line where the sky meets the water
const FY=136;                                                    // the flame of the lantern
// the night, the ship and the water. m: 0 waves, 1 mirror. lit: 0..1 light of the lantern
function sea(s,t,m,lit,lx,o){o=o||{};const x=s.x,W=s.W,H=s.H,sw=W*1.09,sh=sw*K.sea.height/K.sea.width,dx=-W*.045+Math.sin(t*.16)*5,col=o.col||'sB',hz=HZN+(H-540)*.4;s.hz=hz;
 x.globalAlpha=1;x.drawImage(K.sea,dx,hz-sh*.83,sw,sh);if(hz-sh*.83>0){x.fillStyle='#0b1238';x.fillRect(0,0,W,hz-sh*.83+1)}fillA(x,W,hz+2,'#050824',.42*(1-lit*.55));
 const wh=H-hz+4;x.globalAlpha=1;x.drawImage(K.still,dx,hz,sw,wh);if(m<1){x.globalAlpha=1-m;x.drawImage(K.rough,dx+Math.sin(t*1.1)*3*(1-m),hz,sw,wh)}
 lite(x);if(m<1){S(x,K.glint,W*.5+Math.sin(t*.9)*16,hz+wh*.42,W*1.15,wh*.9,.3*(1-m)*(.7+.3*Math.sin(t*2.1)));}
 x.globalAlpha=.5;x.fillStyle='#8fb6ff';x.fillRect(0,hz-.5,W,1);
 {const mx=dx+sw*.607;S(x,K.sB,mx,hz,190,120,.55);S(x,K.sW,mx,hz-3,52,48,.95);S(x,K.sW,mx,hz+30,30,120,.3)}     // the moon that goes down, with its light on the water
 if(lit>0){S(x,K[col],lx,FY,W*.95,W*.72,.62*lit);S(x,K[col],lx,hz+wh*.62,W*mix(.5,.2,m),wh*1.7,.6*lit);S(x,K.sW,lx,hz+wh*.5,mix(240,70,m),wh*1.25,.34*lit*mix(.6,1,m))}norm(x)}
// the lantern on its chain. Its mirror picture stands on the head in the water
function lamp(s,t,lx,sway,lit,m,bow,o){o=o||{};const x=s.x,h=150*(o.k||1),w=h*K.lamp.width/K.lamp.height,top=62,col=o.col||'sB';
 const one=(al)=>{x.save();x.translate(lx,-30);x.rotate(sway);x.globalAlpha=al;const n=top+44;x.drawImage(K.chain,0,0,36,n/ .62,-11,-6,22,n+2);x.globalAlpha=al;x.drawImage(K.lampOff,-w/2,top+30,w,h);if(lit>0){x.globalAlpha=al*cl(lit);x.drawImage(K.lamp,-w/2,top+30,w,h)}
  if(lit>0){const fy=top+30+h*.72,fl=1+.07*Math.sin(t*21)+.05*Math.sin(t*33+1),fh=h*.36*fl*(1-.5*Math.abs(bow))*(o.flame==null?1:o.flame);lite(x);x.globalAlpha=al*cl(lit)*.95;x.save();x.translate(0,fy);x.transform(1,0,bow*1.5,1,0,0);x.drawImage(K.flame,-fh*.34,-fh,fh*.68,fh);x.restore();S(x,K[col],0,fy-14,h*1.5*fl,h*1.5*fl,al*.75*lit);S(x,K.sW,0,fy-14,h*.62*fl,h*.62*fl,al*.8*lit);norm(x)}x.restore()};
 // mirror
 if(o.mirror!==0&&m>.02){const ax=s.hz+44+(s.H-540)*.3;x.save();x.beginPath();x.rect(0,s.hz+2,s.W,s.H);x.clip();x.translate(0,ax*2);x.scale(1,-1);one(.62*m);x.restore()}
 one(1)}
const link=(x,k,cx,cy,s,r,a,im)=>{x.save();x.globalAlpha=a==null?1:a;x.translate(cx,cy);x.rotate(r);x.drawImage(im||K.links,k*112,0,112,112,-s/2,-s/2,s,s);x.restore()};
const ring=(x,cx,cy,r,w,c,a,sq)=>{if(a<=.01||r<=0)return;x.globalAlpha=cl(a);x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.ellipse(cx,cy,r,r*(sq||1),0,0,TAU);x.stroke()};
function sparks(x,k,cx,cy,T,n,sx,sy,pw,W){lite(x);for(let i=0;i<n;i++){const s=K.sp[i],u=T-s.b*.16;if(u<0)continue;const d=30+s.v*pw*(1-Math.exp(-u*1.9))+u*10,X=cx+Math.cos(s.a)*d*sx,Y=cy+Math.sin(s.a)*d*sy+u*u*2-u*6,tw=.55+.45*Math.sin(u*5*(.5+s.b)+s.p),a=cl(1.4-u*.22)*tw;if(X<-20||X>W+20||a<.03)continue;const z=s.w?s.s*13:s.s*6;S(x,s.w?k:K.sH,X,Y,z,z,a)}norm(x)}

// ---------- part: the hand, the flame, the mirror, the chain, the deep, the colour
function gather(tier,fake,vil,ten){const g=ten?.8:.88,B=2.62*g,rev=B+.36,gold=fake?rev+.98:rev,rare=tier!=='S'||vil,big=tier==='SSR'||vil,RL=big?1.2:.88,len=ten?B+.18:gold+(rare?RL:.56),col=vil?'V':tier;
 const cues=[[.5*g,'lantern_glow'],[1.42*g,'rope_creak'],[2.05*g,'mus:off']];if(!ten){if(fake)cues.push([rev,'ult_ready']);cues.push([gold-.02,tier==='SSR'?'call_ssr':tier==='SR'?'call_sr':'call_s']);if(!vil)cues.push([gold,'mus:summon'])}
 return{id:'gather',len,full:ten?len-.02:rev-.02,cues,enter(s){const o=s.o,n=HZP.S&&HZP.S.lantern?HZP.S.lantern.n||0:0;if(o.quick||(o.quick==null&&!o.keep&&n>20))s.t=.98*g},draw(s,t){const x=s.x,W=s.W,H=s.H,lx=W*LX,u=t/g,lit=st(u,.52,.6)*(1+.55*hump(u,.66,.1)),m=st(u,.95,1.75),bow=.62*hump(u,1.18,.2)-.16*hump(u,1.5,.12),D=H*1.42,run=cl((u-1.42)/(2.5-1.42)),re=run*run*(3-2*run),cam=D*st(u,1.55,2.55);
  x.save();x.translate(0,-cam);
  if(cam<H*1.02){sea(s,t,m,lit,lx,{});}
  // under the water
  const wy=H-84;x.globalAlpha=1;x.drawImage(K.deep,0,wy,W,H*1.6+84);if(cam>4){lite(x);S(x,K.sB,lx,wy+40,W*.8,H*.9,.34*st(u,1.5,2)*(1-st(u,2.3,2.8)));norm(x)}
  // the chain that goes down
  const c0=205,cw=24,cs=.667,cH=K.chainH*cs,shk=0;x.globalAlpha=1;const cy=c0,run_y=mix(FY+30,H*.5+D,re);x.drawImage(K.chain,lx-cw/2,cy,cw,cH);if(cH+cy<H*2.6)x.drawImage(K.chain,lx-cw/2,cy+cH-14,cw,cH);
  if(u>1.4){const a=Math.max(0,run_y-190-cy),b=Math.min(cH,run_y-cy);if(b>a){x.save();x.beginPath();for(let i=0;i<6;i++){}x.globalAlpha=1;const seg=(b-a)/6;for(let i=0;i<6;i++){x.globalAlpha=(i+1)/6;x.drawImage(K.chainL,0,(a+seg*i)/cs,36,seg/cs,lx-cw/2,cy+a+seg*i,cw,seg)}x.restore()}}
  // where it meets the water
  if(cam<H){const sy=s.hz+74;lite(x);for(let i=0;i<3;i++){const v=((u*.5+i/3)%1);ring(x,lx,sy,10+v*84,1.4,'#a9d2ff',(1-v)*.3*(1-m*.7)*lit,.16)}const p=u-1.72;if(p>0)for(let i=0;i<3;i++){const v=cl(p*1.5-i*.16);ring(x,lx,sy,12+eo(v)*W*.42,3.4*(1-v)+.6,'#d5efff',(1-v)*.95,.15)}S(x,K.sW,lx,sy,120,26,hump(u,1.74,.1));norm(x)}
  if(cam<H)lamp(s,t,lx,Math.sin(t*1.7)*.022*(1-m*.8)+.03*hump(u,.6,.12),lit,m,bow,{});
  // the hand
  const hin=eo((u-.02)/.44),hout=st(u,.7,1.15),hx=lx+13+(1-hin)*W*.34+hout*W*.42,hy=FY-4+(1-hin)*120+hout*150;if(hout<1){x.save();x.translate(hx,hy);x.rotate((1-hin)*.18+hout*.22);const z=1.0;x.globalAlpha=1;x.drawImage(K.hand,-24*z,-24*z,800*z,560*z);if(u<.8){lite(x);const f=1-st(u,.6,.8);S(x,K.sV,2,-6,170,170,.75*f);S(x,K.sH,2,-7,44,56,.95*f);norm(x)}x.restore()}
  // the light on its way
  const by=run_y,dim=st(u,2.45,2.62),pulse=.5+.5*Math.sin((u-2.5)*17);if(u>1.38){const k=st(u,1.38,1.5);lite(x);S(x,K.sB,lx,by,mix(330,150,dim),mix(330,150,dim),.85*k*(1-dim*.55));S(x,K.sW,lx,by,mix(110,34,dim),mix(110,34,dim),k*(1-dim*.25));S(x,K.kS,lx,by,mix(130,30,dim),mix(130,30,dim),k*(1-dim*.5));norm(x)}
  x.restore();
  if(cam>H*.4){lite(x);for(let i=0;i<30;i++){const d=K.dust[i],Y=(d[1]*H*1.3-t*18*d[4]-cam*.35*d[4]+H*4)%(H*1.1);S(x,K.sB,d[0]*W,Y,d[2]*7,d[2]*7,.32*st(cam,H*.4,H))}norm(x)}
  S(x,K.vig,W/2,H/2,W,H,.55+.45*st(u,2.2,2.6));norm(x);
  if(ten){fillA(x,W,H,'#02030c',st(t,len-.16,len));return}
  // the colour
  const cx=lx,cyy=H/2,go=(c,k,T,big)=>{lite(x);S(x,K['s'+c],cx,cyy,W*big*k,W*big*k*.8,.95*cl(k*1.6));if(c!=='S')S(x,K['s'+c],cx,cyy,W*1.9*big*k,W*1.5*big*k,.85*cl(k));if(c!=='S'||1)turn(x,K['r'+c],cx,cyy,W*1.15*k*big,T*.5,.9*cl(k));S(x,c==='SR'?K.sHP:c==='S'?K.sW:K.sH,cx,cyy,W*.24*k*big,W*.24*k*big,cl(k*2));norm(x)};
  if(fake){const T=t-rev;if(T>0){const k=st(T,0,.22)*(1-st(T,.42,.62));fillA(x,W,H,'#1a0a46',.35*k);go('SR',.62*k+.04*Math.sin(T*46)*k,T,1);lite(x);if(T<.5)ring(x,cx,cyy,30+eo(T/.5)*W*.22,4*(1-T*2)+.5,'#d9b8ff',1-T*2);norm(x);
    if(T>.55){const z=st(T,.55,.7);fillA(x,W,H,'#02020a',.8*z*(t<gold?1:0));if(t<gold){lite(x);const p=1+.5*Math.sin(T*40);S(x,K.sH,cx,cyy,10*p,10*p,z);norm(x)}}}}
  const T=t-gold;if(T>0){const c=tier,V=vil,L=len-gold,k=eo(T/(L*.9));if(c==='S'&&!V){go('S',.5*k,T,1);lite(x);ring(x,cx,cyy,20+k*W*.3,2,'#cdeaff',1-k);norm(x)}
   else{const sh=(1-st(T,0,L))*9;x.save();x.translate(Math.sin(T*90)*sh,Math.cos(T*77)*sh);fillA(x,W+20,H+20,V?'#1a0612':c==='SSR'?'#1b0a35':'#170840',.8*k);
    // the whole deep was full of dark chains. The light runs along them, link by link
    const nR=c==='SSR'?12:6,k1=eo(T/.5),z1=1+(big?.75:.4)*ei((T-.3)/(L-.3));x.save();x.translate(cx,cyy);x.scale(z1,z1);x.translate(-cx,-cyy);
    const pull=Math.sin(T*70)*4*hump(T,.62,.12);for(let i=0;i<nR;i++){const far=i%2,an=i/nR*TAU+(c==='SSR'?.26:.03)+Math.sin(i*5.1)*.09,dl=.05+(i*5%nR)/nR*(big?.3:.2),lt=eo((T-dl)/(big?.42:.4));ray(x,cx+pull,cyy,an,far?26:16,W*.62,far?17:big?30:26,c,lt,.75*st(T,0,.1))}
    ray(x,cx,cyy,-Math.PI/2,10,H*.7,34,c,eo(T/.3),1);ray(x,cx,cyy,Math.PI/2,10,H*.7,34,c,eo(T/.3),1);x.restore();
    go(c,(c==='SR'?.62:.7)*k1+.75*ei((T-.35)/(L-.35)),T,1);
    lite(x);for(let i=0;i<4;i++){const v=cl(T*2.6-i*.14);if(v>0)ring(x,cx,cyy,16+eo(v)*W*(.34+i*.1),7*(1-v)+.6,c==='SR'?'#e3ccff':'#fff0c0',(1-v))}norm(x);
    if(big){for(let i=0;i<16;i++){const a=i*2.4+.3,d=eo(T/.75)*(120+i%5*70),r=Math.sin(a)*3*T+a;link(x,2+i%4,cx+Math.cos(a)*d*1.25,cyy+Math.sin(a)*d*.85-(i%3)*20,34+(i%4)*14+T*60,r+T*4*(i%2?1:-1),1-st(T,.8,1.1)*.6,K['link'+c])}}
    // up again: the light pulls everything with it
    lite(x);const up=st(T,.12,L);x.fillStyle=c==='SR'?'#dcc0ff':'#ffe6a0';for(let i=0;i<34;i++){const d=K.dust[i%46],X=(d[0]*1.3%1)*W,l=(60+240*d[1])*up,Y=((d[1]*3+T*(2.6+d[4]*2))%1.6-.3)*H;x.globalAlpha=.5*up;x.fillRect(X,Y,1.2+d[2]*1.6,l)}norm(x);x.restore()}
   if(V)fillA(x,W,H,'#000',st(T,L-.2,L-.04));else flash(x,W,H,c,ei((T-L*.45)/(L*.55)))}
 }}}

// ---------- part: ten lights rise out of the water and take their colour, the best one last
function lights(row,fake){const n=row.length,t0=.95,dt=.13,tl=t0+(n-1)*dt+.42,gold=fake?tl+.72:tl,best=row[n-1],bc=best.tier,len=gold+(best.tier==='S'&&!best.villain?.62:1.05);
 const pos=(i,W)=>i===n-1?[W*.5,96]:[W*(.5+(i-(n-2)/2)*.092),158+Math.abs(i-(n-2)/2)*-7+((i%2)?20:0)];
 const cues=[[.05,'net_splash']];row.forEach((h,i)=>{if(i<n-1)cues.push([t0+i*dt,h.tier==='S'?'point':h.tier==='SR'?'star_2':'star_3'])});if(fake)cues.push([tl,'star_2']);cues.push([gold,best.tier==='SSR'?'call_ssr':best.tier==='SR'?'call_sr':'call_s']);if(!best.villain)cues.push([gold+.01,'mus:summon']);
 return{id:'lights',len,full:gold-.02,cues,draw(s,t){const x=s.x,W=s.W,H=s.H,cam=(1-eo(t/.6))*H*.5,bt=t-tl,gt=t-gold;x.save();x.translate(0,-cam);const hush=st(t,tl-.36,tl-.1)*(1-st(gt,0,.2)),any=st(t,.1,.7);
  sea(s,t+3,1,.4+.5*any-.35*hush,W*.5,{});if(cam>1){x.globalAlpha=1;x.drawImage(K.deep,0,H-84,W,H*1.6+84)}
  const ax=s.hz+40+(H-540)*.3;fillA(x,W,H,'#03041a',.5*hush);
  {   // a chain holds the ten lights. A link takes the colour of its light
   const at=i=>{const p=pos(i,W),up=eo((t-.12-i*.045)/.75);return up<=0?null:[p[0]+(1-up)*(W*.5-p[0])*.4+Math.sin(t*1.3+i)*3,mix(s.hz+60,p[1]+(H-540)*.2,up)+Math.sin(t*1.7+i*2)*4]},al=st(t,.45,.9);
   if(al>0){for(let i=0;i<n-2;i++){const a=at(i),b=at(i+1);if(!a||!b)continue;const dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy),h=row[i+1],c=h.tier,on=c==='S'?0:st(t-(t0+(i+1)*dt),0,.25);x.globalAlpha=1;ray(x,a[0],a[1],Math.atan2(dy,dx),0,m,13,c==='S'?'S':c,on,al*.9);if(gt>0&&bc!=='S')ray(x,a[0],a[1],Math.atan2(dy,dx),0,m,13,bc,eo((gt-Math.abs(i-n/2+1)*.05)/.2),0)}
    const b=at(n-1);if(b)ray(x,b[0],b[1],-Math.PI/2,0,b[1]+30,16,bc,gt>0?eo(gt/.2):0,al)}norm(x)}
  for(let i=0;i<n;i++){const h=row[i],lastOne=i===n-1,p=pos(i,W),up=eo((t-.12-i*.045)/.75),X=p[0]+(1-up)*(W*.5-p[0])*.4+Math.sin(t*1.3+i)*3,Y=mix(s.hz+60,p[1]+(H-540)*.2,up)+Math.sin(t*1.7+i*2)*4;if(up<=0)continue;
   let on=lastOne?gt:t-(t0+i*dt),c=h.tier,k=st(on,0,.12),pop=on>0?Math.exp(-on*5):0;let sz=1+pop*1.2;if(lastOne&&fake&&bt>0&&gt<0){c='SR';k=st(bt,0,.1)*(1-st(bt,.4,.55));sz=1+.5*k}if(lastOne){sz*=1.25+.12*Math.sin(t*(bt>-.36&&gt<0?38:4))}
   const f=(!lastOne&&hush>0)?1-.6*hush:1,base=c==='S'?.72:1;lite(x);
   const pic=(yy,a,sq)=>{S(x,K.sB,X,yy,150*sz,150*sz*sq,a*(1-k)*.9);S(x,K.sW,X,yy,56*sz,56*sz*sq,a*(1-k*.6));if(sq===1&&k<1)S(x,K.kS,X,yy,54*sz,54*sz,a*(1-k)*.8);if(k>0){const z=(c==='S'?130:c==='SR'?230:320)*sz;S(x,K['s'+c],X,yy,z,z*sq,a*k*base);S(x,c==='SR'?K.sHP:c==='S'?K.sW:K.sH,X,yy,(c==='S'?40:58)*sz,(c==='S'?40:58)*sz*sq,a*k);if(sq===1){if(c!=='S')turn(x,K['r'+c],X,yy,z*1.25,t*.6+i,a*k*.75);S(x,K['k'+c],X,yy,(c==='S'?60:112)*sz,(c==='S'?60:112)*sz,a*k*.9)}}};
   pic(Y,f,1);pic(ax*2-Y+30,f*.34,1.25);if(on>0&&on<.5)ring(x,X,Y,14+eo(on/.5)*(c==='S'?34:86),3*(1-on*2)+.4,c==='S'?'#cfeaff':c==='SR'?'#e3ccff':'#fff0c0',1-on*2);
   // drops
   const w=t-.12-i*.045;if(w>0&&w<.7)ring(x,X,s.hz+64,6+w*70,1.6,'#cfe6ff',.7*(1-w/.7),.2);norm(x)}
  x.restore();
  if(gt>0&&!(best.tier==='S'&&!best.villain)){const p=pos(n-1,W),L=len-gold,c=bc,k=eo(gt/L);fillA(x,W,H,c==='SSR'?'#1e0b34':'#170840',.72*k);if(c!=='S')for(let i=0;i<8;i++){const an=.26+i*.375;ray(x,p[0],p[1],an,24,W*.7,i%2?18:28,c,eo((gt-.04-(i*3%8)*.03)/.4),.6*st(gt,0,.12))}lite(x);S(x,K['s'+c],p[0],p[1],W*2.4*k,W*2*k,.9*k);for(let i=0;i<3;i++){const v=cl(gt*2.4-i*.15);if(v>0)ring(x,p[0],p[1],20+eo(v)*W*(.36+i*.12),7*(1-v)+.6,c==='SR'?'#e3ccff':c==='V'?'#ffb48a':'#fff0c0',1-v)}S(x,K['s'+c],p[0],p[1],W*1.5*k,W*1.2*k,k);S(x,c==='SR'?K.sHP:K.sH,p[0],p[1],W*.3*k,W*.3*k,k);turn(x,K['r'+c],p[0],p[1],W*1.6*k,gt*.5,k);norm(x)}S(x,K.vig,W/2,H/2,W,H,.5*(1-st(gt,0,.3)));norm(x);if(gt>0){const L=len-gold;if(best.villain)fillA(x,W,H,'#000',st(gt,L-.3,L-.05));else if(bc==='S')flash(x,W,H,'S',ei((gt-.3)/(L-.3)),W*.5,96);else flash(x,W,H,bc,ei((gt-L*.4)/(L*.6)),W*.5,96)}}}}

// ---------- the letters
function letters(s,t,K1){const e=s.el;if(!e||!e.nm)return;const set=(n,o,x,y,z)=>{n.style.opacity=o;n.style.transform=`translate(${x}px,${y}px) scale(${z==null?1:z})`};
 e.fl.forEach((n,i)=>{const u=cl((t-K1.flag-i*.11)/.26);set(n,cl(u*4),0,(1-back(u))*-70)});if(e.nw){const u=cl((t-K1.flag-e.fl.length*.11-.06)/.24);set(e.nw,cl(u*3),(1-back(u))*46,0)}
 const nm=e.nm.children;for(let i=0;i<nm.length;i++){const u=(t-K1.name-i*.1)/.36;set(nm[i],cl(u*3),(1-eo5(u))*-120,0,1+.16*(1-eo(u)))}
 {const u=eo((t-K1.meta)/.35);set(e.me,u,(1-u)*-26,0)}if(t>=K1.say&&e.vox!==1){e.vox=1;if(window.HZVoice)try{HZVoice.at(e.nm.closest('.hzcall-w').dataset.id,'summon')}catch(x){}}e.sa.forEach((n,i)=>{n.style.opacity=eo((t-K1.say-i*.34)/.4)});if(e.gl){const u=eo((t-K1.say-.2)/.4);set(e.gl,u,0,(1-u)*12)}}

// ---------- part: the arrival of SSR, SR and villains
const CL=[[0,-2.55,430,1.1,0],[1,-.62,440,1.05,0],[2,2.72,400,1,0],[1,.52,430,1,0],[0,-1.45,400,.95,0],  // at the back: picture, angle, distance, size
 [2,2.3,470,1.35,1],[0,.95,470,1.3,1],[1,1.7,380,1.45,1]];                                              // in front, over the feet
function arrive(h,one,lastOne){const V=h.villain,G=h.tier==='SSR',k=V?'V':h.tier,pt=!!PAINTED[h.id],sp=!!spImg(h.id),eyes=!sp&&(G||V)&&eyeName(h.id);
 const K1=V?{dark:.62,s0:.72,s1:1.35,e0:eyes?1.35:9,e1:2.15,rev:eyes?2.15:1.6}:G?{dark:0,s0:.3,s1:1.05,e0:eyes?1.12:9,e1:1.98,rev:eyes?1.98:1.45}:{dark:0,s0:.12,s1:.5,e0:9,e1:9,rev:.82};if(sp){K1.rev=G?1.75:V?1.95:.95;K1.dark=0}K1.flag=K1.rev+(G?.3:.22);K1.name=K1.flag+(G?.42:.3);K1.meta=K1.name+.34;K1.say=K1.meta+.22;const nS=Math.min(4,(String(h.summon||'').match(/[.!?]+(\s|$)/g)||[1]).length);const full=K1.say+.3+nS*.3;
 const cues=[];if(V)cues.push([.02,'foe_steam',{gain:.5}],[.62,'lantern_glow'],[.7,'mus:summon']);else cues.push([.01,'mus:summon']);if(eyes)cues.push([K1.e0,'ult_eyes']);if(G||V)cues.push([K1.rev,V?'call_sr':'ult_land_'+String(h.force||'wind').toLowerCase()]);cues.push([K1.flag,'star_1']);if(h.tier.length>1)cues.push([K1.flag+.11,'star_2']);if(G)cues.push([K1.flag+.22,'star_3']);
 return{id:'arrive',hold:one||G||V||lastOne,len:full+1,full,mid:h.isNew&&(G||V)?K1.rev:0,cues,html:words(h),draw(s,t){if(sp){spArrive(s,t,h,k,K1);return}const x=s.x,W=s.W,H=s.H,cx=W*(pt?.665:.68),cy=H*.44,L=LOOK[k],T=t-K1.dark,A=hero(h.id,s.q,W,H,k),rt=t-K1.rev,rv=rt>0;letters(s,t,K1);
  if(V&&t<K1.dark){x.fillStyle='#000';x.fillRect(0,0,W,H);const f=hump(t,.34,.05)*.5+hump(t,.52,.04)*.8;if(f>.02){lite(x);S(x,K.sV,cx,cy,90,90,f);S(x,K.sH,cx,cy,16,22,f);norm(x)}return}
  const band=eyes&&t>K1.e0&&t<K1.e1,open=eo(T/(G?1.5:1)),shk=rv?Math.exp(-rt*7)*(G?11:7):T<.4&&!V?Math.exp(-T*9)*8:0,z=(rv?1+.05*Math.exp(-rt*3.4)+.012*Math.min(rt,30)*.35:1.03)*1;
  x.save();x.translate(Math.sin(t*83)*shk,Math.cos(t*97)*shk);if(z!==1){x.translate(cx,cy);x.scale(z,z);x.translate(-cx,-cy)}
  // the sky with the sun behind the hero
  x.globalAlpha=1;x.drawImage(K['bg'+k],-20,-20,W+40,H+40);const pw=V?st(T,.1,1.2)*.8:1;lite(x);turn(x,K['r'+k],cx,cy,W*1.5,t*.05,.75*pw);turn(x,K['r'+k],cx,cy,W*1.15,-t*.08+1,.55*pw);S(x,K['s'+k],cx,cy,W*.95,W*.95,.6*pw);if(!V)S(x,k==='SR'?K.sHP:K.sH,cx,cy,W*.62,W*.62,(G?.95:.6)*pw);norm(x);
  // isles on their chains
  if(G){const y=(1-eo((T-.05)/1.6))*150;x.globalAlpha=1;const iw=128*W/1200;x.drawImage(K.isleDark,186,0,149,250,W*.335-T*1.1,H*.13+y*.8+Math.sin(t*.6)*3,iw*.95,iw*.95*250/149);x.drawImage(K.isleDark,0,0,180,330,W*.875+T*1.6,H*.05+y+Math.sin(t*.5+2)*4,iw*1.25,iw*1.25*330/180)}
  const cloud=l=>{for(let i=0;i<CL.length;i++){const c=CL[i];if(c[4]!==l)continue;const d=c[2]*mix(.18,1,open)*W/1200*1.12+T*(l?2.4:1.6),X=cx+Math.cos(c[1])*d*1.2,Y=cy+Math.sin(c[1])*d*(l?.62:.66)+Math.sin(t*.5+i)*3+(l?H*.12:0),im=K[L.cloud+c[0]],w=W*.36*c[3]*mix(.8,1,open);x.globalAlpha=1;if(i%2){x.save();x.translate(X,Y);x.scale(-1,1);x.drawImage(im,-w/2,-w*.22,w,w*im.height/im.width);x.restore()}else x.drawImage(im,X-w/2,Y-w*.22,w,w*im.height/im.width)}};
  if(!band){cloud(0);
  // rings of light
  lite(x);for(let i=0;i<3;i++){const u=(T*.3+i/3)%1;ring(x,cx,cy,W*(.12+u*.42),1.8,G?'#ffe9ae':V?'#ff9a6a':'#dcc4ff',.34*Math.sin(u*Math.PI)*pw)}
  x.strokeStyle=G?'#fff3cf':V?'#ffb08a':'#efe2ff';for(const[r,a,b,w]of[[.232,3.3,4.7,3],[.262,-.6,.95,3.4],[.215,1.75,2.75,2.4],[.3,-1.35,-.5,2]]){x.globalAlpha=.85*pw*open;x.lineWidth=w;x.beginPath();x.arc(cx,cy,W*r*mix(.7,1,open),a+t*.06,b+t*.06);x.stroke()}norm(x);
  if(G){for(let i=0;i<9;i++){const u=eo(T/(1.1+i*.07)),a=[2.9,-2.6,-.45,.35,2.45,-1.0,3.5,.9,-2.1][i],d=W*(.21+(i%4)*.045)*u,far=i%3===0;link(x,2+i%4,cx+Math.cos(a)*d*1.3,cy+Math.sin(a)*d*.8+Math.sin(t*.8+i)*4,(far?70:44)*mix(.3,1,u),a+(1-u)*4+t*.05*(i%2?1:-1),1)}}
  // the hero
  const rise=eo((t-K1.s0)/(K1.s1-K1.s0+.25)),al=st(t,K1.s0,K1.s0+.22),bob=Math.sin(t*.9)*3.5,hx=A.cutR?W-A.w+12:cx-A.w*.5+(pt?(A.w*.02):0),hy=(pt?(A.cutR?-H*.02:H*.012):H*.93-A.h)+(1-rise)*H*.2+bob;
  if(al>0){const gx=A.glow,gs=1/(gx.s*A.q);lite(x);x.globalAlpha=al*(V?.55:.8);x.drawImage(gx.c,hx-gx.p*gs,hy-gx.p*gs,gx.c.width*gs,gx.c.height*gs);norm(x);
   if(rt<.3){x.globalAlpha=al*(1-st(rt,0,.3));x.drawImage(A.sil,hx,hy,A.w,A.h)}
   if(rv){x.globalAlpha=st(rt,0,.12);x.drawImage(A.pic,hx,hy,A.w,A.h);const f=Math.exp(-rt*5.5);if(f>.02){lite(x);x.globalAlpha=f*.9;x.drawImage(A.white,hx,hy,A.w,A.h);norm(x)}
    // a line of light runs over the picture
   }
   else if(G&&t>K1.s1-.25){const e=st(t,K1.s1-.25,K1.s1)}}
  if(A.cutR){const w=W*.3,l=hx+A.w*.1;for(const[i,dx,yy,q]of[[1,-.02,.6,.9],[0,.03,.86,1.15]]){const im=K[L.cloud+i],ww=w*q;x.globalAlpha=al;x.drawImage(im,l-ww*.55+dx*W-(1-open)*60+Math.sin(t*.45+i)*4,H*yy-ww*.2,ww,ww*im.height/im.width)}}
  cloud(1)}
  // dark side for the letters
  x.globalAlpha=rv?st(rt,.05,.5):.35;x.drawImage(K['l'+k],-30,-30,W*.6,H+60);S(x,K.vig,W/2,H/2,W+40,H+40,V?.95:.55);norm(x);
  if(rv)sparks(x,K['k'+k],cx,cy,rt,G?96:52,1.25,.8,G?1:.75,W);else if(!band&&!V)sparks(x,K['k'+k],cx,cy,T,40,1.2,.8,.7,W);
  if(rv){lite(x);const u=rt/.7;if(u<1)for(let i=0;i<3;i++)ring(x,cx,cy,W*.08+eo(u-i*.12)*W*.6,9*(1-u)+.5,G?'#fff1c4':V?'#ffb48a':'#e6d2ff',(1-u)*.9);for(let i=0;i<20;i++){const d=K.dust[i+20],X=d[0]*W,Y=H-((d[1]*H+rt*22*d[4])%H),z=(6+d[2]*16);S(x,K['s'+k],X,Y,z,z,(.18+.2*Math.sin(t*1.4+d[3]))*st(rt,.2,1))}norm(x)}
  x.restore();
  // the eyes
  if(eyes&&t>K1.e0-.16&&t<K1.e1+.02){const u=t-K1.e0,D=K1.e1-K1.e0;fillA(x,W,H,V?'#020106':'#14051c',.94*st(u,-.16,.02));if(u>0){const im=HZP.img[eyes],slit=st(u,0,.1)*8,o1=eo5((u-.2)/.22),cl2=st(u,D-.12,D),by=H*.5,z2=1.12-u*.07,iw=W*1.06*z2,ih=iw*im.height/im.width,bh=(slit+o1*Math.min(H*.47,ih*.76))*(1-cl2)+cl2*3,ix=(W-iw)/2+(u-.4)*-26;
    x.save();x.beginPath();x.moveTo(0,by-bh/2+bh*.06);x.lineTo(W,by-bh/2-bh*.06);x.lineTo(W,by+bh/2-bh*.06);x.lineTo(0,by+bh/2+bh*.06);x.closePath();x.clip();const g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,V?'#1a0610':'#5a1d2e');g.addColorStop(.5,V?'#6a1c18':'#ff9a3c');g.addColorStop(1,V?'#12040c':'#8a2c3a');x.fillStyle=g;x.fillRect(0,by-H*.3,W,H*.6);x.globalAlpha=st(u,.16,.3);x.drawImage(im,ix,by-ih*.52,iw,ih);x.globalAlpha=1;if(V){fillA(x,W,H,'#0a0210',.62*(1-st(u,.42,.5)))}
    lite(x);x.fillStyle=V?'#ff8a5a':'#ffe2a0';for(let i=0;i<14;i++){const d=K.dust[i],l=W*.14*(.4+d[1]),X=((d[0]+u*(1.4+d[4]))%1.3-.15)*W;x.globalAlpha=.2;x.fillRect(X,by-H*.2+d[1]*H*.4,l,.8+d[2])}norm(x);x.restore();
    lite(x);const ed=V?'#ff9a6a':'#ffe9b0';x.strokeStyle=ed;x.lineWidth=2.6;x.globalAlpha=1;x.beginPath();x.moveTo(0,by-bh/2+bh*.06);x.lineTo(W,by-bh/2-bh*.06);x.moveTo(0,by+bh/2+bh*.06);x.lineTo(W,by+bh/2-bh*.06);x.stroke();S(x,K['s'+k],W/2,by,W*1.2,bh*.7+40,.4*hump(u,.2,.12)+.05);const fx=st(u,.2,.75);S(x,K['k'+k],mix(-.1,1.1,fx)*W,by-bh/2-bh*.12*(fx-.5),160,160,.9);norm(x)}}
  if(!V)flash(x,W,H,k,1-st(T,0,.36),cx,cy);
  if(rv)flash(x,W,H,k,(1-st(rt,0,.36))*(V?.6:.72),cx,cy)}}}
// the arrival with a painting. A lantern goes over the dark painting from the boots to the heart, then its light fills the screen
function spArrive(s,t,h,k,K1){const x=s.x,W=s.W,H=s.H,A=painting(h.id,s.q,W,H,k),G=k==='SSR',V=k==='V',rt=t-K1.rev,w1=W*1.12,h1=w1*A.h/A.w,x1=(W-w1)/2,yEnd=H*.62-(A.f[1]+.2)*h1,yTop=Math.max(H-h1,H*.5-.86*h1);letters(s,t,K1);
 if(rt<0){const u=t/K1.rev,p=st(u,.02,.95),y=mix(yTop,yEnd,p),z=1.06-.06*p,X=x1-(z-1)*w1/2;x.fillStyle='#06030f';x.fillRect(0,0,W,H);x.globalAlpha=1;x.drawImage(A.im,X,y,w1*z,h1*z);
  const side=Math.sin(Math.min(1,p*1.08)*Math.PI),lx=W*(.5+(A.f[0]-.5)*.6)+W*(.25*side+.12*(1-p))*(V?-1:1),ly=H*(.5+.05*Math.sin(t*3)+.1*(1-p)),q=st(u,.86,1),fl=1+.03*Math.sin(t*23)+.02*Math.sin(t*37),hs=W*2.7*fl*mix(st(t,.0,.35)*.55+.55,.55,q);x.drawImage(hole(k),lx-hs/2,ly-hs/2,hs,hs);x.fillStyle=V?'#05010a':k==='SR'?'#090420':'#0e041a';x.globalAlpha=.975;if(lx-hs/2>0)x.fillRect(0,0,lx-hs/2+1,H);if(lx+hs/2<W)x.fillRect(lx+hs/2-1,0,W,H);
  lite(x);S(x,K['s'+k],lx,ly,W*.62*fl,W*.62*fl,.34+.3*q);S(x,K.sH,lx,ly,mix(26,60,q),mix(26,60,q),.9);S(x,K['k'+k],lx,ly,mix(80,240,q)*fl,mix(80,240,q)*fl,1);norm(x);fall(x,W,H,t,k,14,.5);S(x,K.vig,W/2,H/2,W,H,.6);norm(x);if(!V)flash(x,W,H,k,1-st(t,0,.34));else fillA(x,W,H,'#000',1-st(t,.05,.5));return}
 const shk=Math.exp(-rt*7)*(G?10:6);x.save();x.translate(Math.sin(t*83)*shk,Math.cos(t*97)*shk);x.globalAlpha=1;x.drawImage(A.back,-24-rt*.5,-16,W+60,H+32);
 const cx=W*.69,cy=H*.4;lite(x);turn(x,K['r'+k],cx,cy,W*1.5,t*.05,(G?.6:.45));S(x,K['s'+k],cx,cy,W*.95,W*.95,G?.6:.36);if(G||V)S(x,K['s'+k],W*.3,H*1.02,W*.9,H*.9,.5);norm(x);
 // chains of light behind the hero
 for(const[a,b,an,w,d]of[[-.03,.16,.2,15,.0],[-.03,.3,.02,22,.12]].slice(0,G||V?2:1))ray(x,W*a,H*(b+.012*Math.sin(t*.8+d*9)),an+.006*Math.sin(t*.6),0,W*.92,w,h.tier,eo((rt-.12-d)/.8),0);
 x.globalAlpha=1;const p=spDraw(x,A,W,H,rt,[x1,yEnd,w1]);
 x.globalAlpha=st(rt,.05,.5);x.drawImage(K['l'+k],-30,-30,W*.56,H+60);S(x,K.vig,W/2,H/2,W+40,H+40,V?.8:.5);norm(x);
 if(rt<.8){lite(x);for(let i=0;i<3;i++)ring(x,cx,cy,W*.08+eo(rt/.7-i*.12)*W*.6,9*(1-cl(rt/.7))+.5,G?'#fff1c4':V?'#ffb48a':'#e6d2ff',(1-rt/.7)*.8);norm(x)}
 sparks(x,K['k'+k],cx,cy,rt,G?80:44,1.25,.8,G?1:.75,W);fall(x,W,H,t,k,G?42:26,st(rt,.1,.8)*(G?.95:.7));
 // a band of light goes over the painting once
 const bu=(rt-.9)/.9;if(bu>0&&bu<1){lite(x);x.save();x.translate(mix(W*.4,W*1.1,bu),H/2);x.rotate(.35);x.globalAlpha=.3*Math.sin(bu*Math.PI);x.drawImage(K['s'+k],-70,-H,140,H*2);x.restore();norm(x)}
 x.restore();flash(x,W,H,k,(1-st(rt,0,.4))*(V?.7:.9),mix(W*.5,cx,st(rt,0,.4)),cy)}
function eyeName(id){const I=HZP.img;return I['cl_eyes_'+id+'.webp']?'cl_eyes_'+id+'.webp':I['eyes_'+id+'.webp']?'eyes_'+id+'.webp':null}

// ---------- part: S tier. The lantern swings, he stands there
function stand(h,one){const K1={flag:.62,name:.78,meta:1.05,say:1.25},nS=Math.min(4,(String(h.summon||'').match(/[.!?]+(\s|$)/g)||[1]).length),full=1.5+nS*.3;
 return{id:'stand',hold:1,len:full+1,full,cues:[[.01,'mus:summon'],[.05,'rope_creak'],[.6,'item']],html:words(h),draw(s,t){const x=s.x,W=s.W,H=s.H,sp=!!spImg(h.id);if(sp){const A=painting(h.id,s.q,W,H,'S'),lx=W*.36,sw=Math.sin(t*2.3+.6)*.14*Math.exp(-t*.35)+Math.sin(t*1.1)*.012;letters(s,t,K1);sea(s,t+5,1,.8,lx,{});x.globalAlpha=st(t,.1,.5);spDraw(x,A,W,H,t+.6);norm(x);x.globalAlpha=.8;x.drawImage(K.lSR,-30,0,W*.5,H);norm(x);lamp(s,t,lx,sw,1,.8,Math.sin(t*2.3)*.12,{mirror:0});S(x,K.vig,W/2,H/2,W,H,.45);norm(x);flash(x,W,H,'S',1-st(t,0,.36));return}const A=hero(h.id,s.q,W,H,'SR'),lx=W*.43,sw=Math.sin(t*2.3+.6)*.16*Math.exp(-t*.35)+Math.sin(t*1.1)*.012;letters(s,t,K1);
  sea(s,t+5,1,.8,lx+sw*-110,{});const hx=W*.7,foot=H*.9,k=st(t,.12,.5),y=foot-A.h+(1-eo((t-.1)/.55))*26;lite(x);S(x,K.sB,hx,H*.5,W*.5,W*.46,.6*k);S(x,K.sW,hx,H*.42,W*.2,W*.2,.22*k);norm(x);
  x.save();x.beginPath();x.rect(0,foot-6,W,H);x.clip();x.translate(0,foot*2-10);x.scale(1,-1);x.globalAlpha=.3*k;x.drawImage(A.pic,hx-A.w/2,y,A.w,A.h);x.restore();lite(x);for(let i=0;i<2;i++){const v=(t*.4+i*.5)%1;ring(x,hx,foot-4,40+v*150,1.5,'#bfe0ff',.45*(1-v)*k,.17)}norm(x);
  lamp(s,t,lx,sw,1,.8,Math.sin(t*2.3)*.12,{});x.globalAlpha=k;x.drawImage(A.pic,hx-A.w/2,y,A.w,A.h);norm(x);S(x,K.vig,W/2,H/2,W,H,.5);x.globalAlpha=.8;x.drawImage(K.lSR,-30,0,W*.5,H);norm(x);flash(x,W,H,'S',1-st(t,0,.36))}}}

// ---------- part: the table of ten
function table(list){const T=['S','SR','SSR'],P=HZP,L=list.map((h,i)=>({h,i})).sort((a,b)=>T.indexOf(b.h.tier)-T.indexOf(a.h.tier)||(b.h.isNew?1:0)-(a.h.isNew?1:0)||a.i-b.i).map(q=>q.h),gl=list.reduce((a,h)=>a+(h.glass||0),0);
 return{id:'table',hold:1,len:9,full:0,cues:[[.01,'mus:summon'],[.02,'page']],html:'',enter(s){const o=s.o,ag=o.again;s.tx.innerHTML=`<div class="hzcall-tb"><div class="hzcall-row">${L.map((h,i)=>`<div class="hzcall-c ${h.tier.toLowerCase()}" style="animation-delay:${80+i*55}ms"><u></u>${P.portrait({id:h.id,tier:h.tier,size:126,role:(P.C.data&&P.C.data.heroes[h.id]||{}).role})}<b>${P.esc(h.name.split(' ')[0])}</b>${h.isNew?'<em>New</em>':h.glass?`<s>${P.thing('glass',22)}+${h.glass}</s>`:''}</div>`).join('')}</div></div>
   <div class="hzcall-sum">${gl?`${P.thing('glass',34)}<b>+${gl}</b><span>lamp glass for heroes who are here already</span>`:'<span>Ten new friends. Otta needs more bowls.</span>'}</div><div class="hzcall-bt">${ag?`<button class="btn hzcall-ag">${ag.text||'Call 10'} ${P.thing('wicks',26)} ${ag.n||10}</button>`:''}<button class="btn go hzcall-ok">Good</button></div>`;
   P.tap(s.tx.querySelector('.hzcall-ok'),()=>s.end('end'),{sound:'button'});const a=s.tx.querySelector('.hzcall-ag');if(a)P.tap(a,()=>s.end('again'),{sound:'button'})},
  draw(s,t){const x=s.x,W=s.W,H=s.H;sea(s,t+9,1,.5,W*.5,{});fillA(x,W,H,'#0a0726',.55);lite(x);S(x,K.sB,W/2,H*.42,W*1.1,H*1.1,.4);for(let i=0;i<24;i++){const d=K.dust[i],Y=H-((d[1]*H+t*14*d[4])%H);S(x,K.sB,d[0]*W,Y,d[2]*14,d[2]*14,.4+.3*Math.sin(t+d[3]))}norm(x);S(x,K.vig,W/2,H/2,W,H,.7);norm(x);flash(x,W,H,'S',.55*(1-st(t,0,.35)))}}}

// ---------- outside
const need=list=>[...new Set([...PICS,...list.flatMap(h=>[h.id==='marit'?'cl_full_marit.webp':'full_'+h.id+'.webp','face_'+h.id+'.webp',...(list.length===1||h.tier==='SSR'||h.villain||h.isNew&&h.tier==='SR'?['sp_'+h.id+'.webp']:[]),...(h.tier==='SSR'||h.villain||((HZP.C&&HZP.C.data.heroes[h.id])||{}).villain?[h.id==='marit'?'cl_eyes_marit.webp':'eyes_'+h.id+'.webp']:[])])])].filter(n=>{const m=/^(full|face|eyes|sp)_(.+)\.webp$/.exec(n);if(m&&m[1]==='sp')return !(window.HZ_ART&&HZ_ART.pics&&HZ_ART.pics.sp)||HZP.has('sp',m[2]);return !m||m[1]==='eyes'||HZP.has(m[1],m[2])});
let now=null;
const API={
 need,preload:()=>HZP.load(PICS),
 async play(list,o){o=o||{};if(now)return'busy';if(!list||!list.length){o.onEnd&&o.onEnd('end');return'end'}now=1;const P=HZP;await Promise.race([P.load(need(list)),P.wait(5000)]);P.music('summon');
  return new Promise(r=>{let s;try{s=now=new Show(list,o)}catch(e){console.error(e);now=null;try{P.C.pullSeen(P.S);P.save()}catch(e2){}o.onEnd&&o.onEnd('end');r('end');return}
   s.done=v=>{now=null;r(v)};s.off=P.onSize(()=>{s.size();for(const k in HC)delete HC[k]});s.root.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();s.tap()});for(const k of['pointerdown','touchstart'])s.root.addEventListener(k,e=>e.stopPropagation(),{passive:true});
   P.tap(s.skip,()=>s.all(),{sound:null});s.root.classList.add('in');s.run()})},
 pending(){const S=HZP.S,p=S&&S.pending;return p&&p.box==='lantern'&&p.list&&p.list.length?p.list:null},
 resume(o){const L=API.pending();return L?API.play(L,o):Promise.resolve('end')},
 open:()=>!!now,back(){if(now&&now.tap){now.p.id==='table'?now.end('end'):now.tap();return true}return !!now},   // back button of the phone
 async film(list,o){await HZP.load(need(list));const s=new Show(list,Object.assign({keep:1},o||{}));for(const f of s.pre)f();s.root.classList.add('in');return s}};
window.HZCall=API;
})();
