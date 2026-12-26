// Horizons: the things of the stages (chips, cranks, doors, feed lines, the broken edge ...). Reads g.things and the enemies that are things, draws them with the tools of view.js.
// SOURCE: tools/things/things.src.js. tools/things/pack.py puts the list of the atlas into it and writes things.js. Pictures: a/things.webp
// HZTHINGS.need(stage) = names of the pictures, HZTHINGS.init(HZV) sets V.thing (between the figures), V.under (on the ground), V.over (light and marks above the figures).
// Every state has a time q.t in seconds. A missing picture or a kind that nobody knows is no error.
(function(){
'use strict';
const A={"gate":[0,0,150,412,-13,-187],"edge":[151,0,100,344,-34,-118],"plate":[252,0,100,318,8,-118],"feed_hurt":[353,0,149,155,-36,-141],"feed_runs":[503,0,149,155,-36,-141],"lamp_on":[653,0,51,138,-35,-134],"lamp_out":[705,0,51,138,-35,-134],"link0_06":[757,0,80,128,-40,-64],"link1_06":[838,0,38,128,-19,-64],"link0_05":[877,0,92,126,-46,-63],"link0_07":[0,413,92,126,-46,-63],"link1_07":[93,413,58,124,-29,-62],"link1_05":[152,413,58,124,-29,-62],"link0_08":[211,413,104,122,-52,-61],"link0_04":[316,413,104,122,-52,-61],"link0_03":[421,413,114,114,-57,-57],"link1_04":[536,413,80,114,-40,-57],"link1_08":[617,413,80,114,-40,-57],"link0_09":[698,413,114,114,-57,-57],"link0_10":[813,413,122,104,-61,-52],"link0_02":[0,540,122,104,-61,-52],"feed_broken":[123,540,160,103,-47,-83],"link1_09":[284,540,98,98,-49,-49],"link1_03":[383,540,98,98,-49,-49],"link0_01":[482,540,126,92,-63,-46],"link0_11":[609,540,126,92,-63,-46],"cloud_0":[0,645,295,86,-148,-44],"crank":[936,413,87,85,-41,-75],"block":[736,540,64,83,-32,-70],"link1_10":[801,540,114,80,-57,-40],"link1_02":[296,645,114,80,-57,-40],"link0_00":[411,645,128,80,-64,-40],"wheel_4":[916,540,80,75,-40,-90],"wheel_3":[540,645,80,75,-40,-90],"wheel_5":[621,645,80,75,-40,-90],"wheel_1":[702,645,80,75,-40,-90],"wheel_2":[783,645,80,75,-40,-90],"wheel_0":[864,645,80,75,-40,-90],"heap_back":[0,732,184,72,-95,-57],"lever_1":[970,0,47,70,-23,-67],"lever_0":[945,645,62,69,-39,-66],"link1_11":[185,732,124,58,-62,-29],"link1_01":[310,732,124,58,-62,-29],"lever_2":[435,732,66,53,-23,-50],"bell":[502,732,40,50,-20,-42],"heap_loose":[543,732,212,46,-102,-10],"cloud_1":[756,732,104,46,-52,-23],"heap_front":[0,805,194,45,-97,-26],"cloud_3":[861,732,74,44,-38,-21],"fish_09":[997,540,22,40,-11,-23],"fish_03":[936,732,22,40,-11,-17],"fish_04":[959,732,31,39,-11,-16],"fish_10":[991,732,31,39,-20,-23],"ropeend":[195,805,67,39,-30,-24],"link1_00":[263,805,128,38,-64,-19],"fish_08":[392,805,31,38,-11,-23],"cloud_4":[424,805,86,38,-43,-19],"fish_02":[511,805,31,38,-20,-15],"clod_4":[543,805,35,34,-17,-19],"cloud_2":[579,805,53,32,-27,-15],"fish_05":[633,805,38,31,-15,-11],"fish_11":[672,805,38,31,-23,-20],"spoon":[1008,645,12,31,-6,-15],"fish_07":[711,805,39,31,-16,-20],"fish_01":[751,805,39,31,-23,-11],"clod_0":[791,805,27,29,-13,-17],"purse":[819,805,24,24,-12,-22],"clod_1":[844,805,19,23,-9,-13],"fish_00":[864,805,40,22,-23,-11],"fish_06":[905,805,40,22,-17,-11],"clink_0":[946,805,16,22,-8,-11],"clink_1":[1018,0,6,20,-3,-10],"chip":[963,805,26,19,-12,-15],"clod_2":[990,805,13,16,-6,-9],"knob":[1004,805,12,15,-6,-7],"coin_3":[0,851,12,14,-6,-7],"coin_0":[13,851,14,14,-7,-7],"coin_2":[1017,805,5,14,-2,-7],"coin_1":[28,851,12,14,-6,-7],"mark":[41,851,14,13,-7,-12],"glint":[56,851,9,9,-4,-4],"tick_off":[66,851,8,8,-4,-4],"clod_3":[75,851,8,8,-3,-4],"tick_on":[84,851,8,8,-4,-4],"glint2":[93,851,5,5,-2,-2]},EDGE={"y0":258,"e":[-31,-29,-29,-28,-24,-20,-17,-16,-14,-11,-9,-8,-8,-8,-7,-6,-6,-7,-8,-8,-6,-5,-5,-4,-2,0,2,3,4,5,5,5,5,5,6,5,4,2,0,1,4,7,8,8,7,7,10,15,19,24,28,30,30,31,33,34,35,35,34,32,31,30,30,31,32,33,35,39,43,47,50,54,56]};
const PIC='things.webp',BACK=276,TAU=Math.PI*2,LOW='#1c1626',GOLD='#ffc93c',PALE='#ffe88a';
let V=null,T=null,asked={},G=null,cx=null,Z=1;
const img=n=>{const i=T.IMG[n];if(i)return i;if(!asked[n]){asked[n]=1;const q=new Image();q.onload=()=>{T.IMG[n]=q};q.src=V.url?V.url(n):'a/'+n}return null};
// one picture of the atlas. X, Y in dots of the canvas = its foot point
function sp(n,X,Y,flip){const f=A[n],im=f&&img(PIC);if(!im)return 0;const w=f[2]*Z,h=f[3]*Z;if(Y+f[5]*Z>T.DH||Y+f[5]*Z+h<0)return 0;if(flip){cx.setTransform(-1,0,0,1,X,0);cx.drawImage(im,f[0],f[1],f[2],f[3],f[4]*Z,Y+f[5]*Z,w,h);cx.setTransform(1,0,0,1,0,0)}else cx.drawImage(im,f[0],f[1],f[2],f[3],X+f[4]*Z,Y+f[5]*Z,w,h);return 1}
const rect=(c,x,y,w,h)=>{cx.fillStyle=c;cx.fillRect(x,y,w*Z,h*Z)};
const hash=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)};
// pictures that are made once in the page and kept
const MADE={};const made=(k,w,h,f)=>MADE[k]||(MADE[k]=T.mk(w,h,f));
function white(n){const f=A[n],im=f&&img(PIC);if(!im)return null;return made('w'+n,f[2],f[3],x=>{x.drawImage(im,f[0],f[1],f[2],f[3],0,0,f[2],f[3]);x.globalCompositeOperation='source-in';x.fillStyle='#fffaf0';x.fillRect(0,0,f[2],f[3])})}
function flash(n,X,Y,a){const f=A[n],c=white(n);if(!c)return;cx.globalAlpha=a;cx.drawImage(c,X+f[4]*Z,Y+f[5]*Z,f[2]*Z,f[3]*Z);cx.globalAlpha=1}
// light in hard steps, no blur
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function halo(c,r){return made('h'+c+r,r*2+1,r*2+1,x=>{const C=c.split(',').map(Number);pixels(r*2+1,r*2+1,(i,y)=>{const d=Math.hypot(i-r,y-r)/r;if(d>=1)return null;const v=Math.pow(1-d,1.5)*7.5+BAY[(y&3)*4+(i&3)]/16,k=Math.floor(v);return k>0?[C[0],C[1],C[2],k*17]:null})(x)})}
function light(c,r,X,Y,a){const h=halo(c,r);a=Math.max(0,Math.min(1,a));cx.globalAlpha=a*.62;cx.drawImage(h,X-r*Z,Y-r*Z,h.width*Z,h.height*Z);cx.globalCompositeOperation='lighter';cx.globalAlpha=a*.6;cx.drawImage(h,X-r*Z,Y-r*Z,h.width*Z,h.height*Z);cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}
const steam=k=>made('s'+k,19,19,x=>{const r=[3,5,7,8,8][k],a=[.95,.9,.75,.5,.28][k];x.fillStyle='rgba(150,150,186,'+a+')';T.disc(x,9.5,10.5,r);x.fillStyle='rgba(232,232,246,'+a+')';T.disc(x,10,9,r*.8)});
// clouds of steam that rise: no memory needed, only the clock
function puffs(X,Y,n,H,wide,sec,seed,a){for(let i=0;i<n;i++){const t=(T.clock/sec+i/n+hash(seed+i))%1,c=steam(Math.min(4,t*5|0)),x=X+Math.round((hash(i+seed*3)-.5)*wide*(.3+t)+Math.sin(t*5+i)*3)*Z,y=Y-Math.round(t*H)*Z;cx.globalAlpha=a==null?1:a;cx.drawImage(c,x-9*Z,y-9*Z,19*Z,19*Z)}cx.globalAlpha=1}
// time in this state: from the engine, or counted here
function tm(q,dt){if(q._ks!==q.state){q._ks=q.state;q._kt=0}else q._kt+=dt||0;return q.t!=null?q.t:q._kt}
const left=(q,d)=>Math.max(0,Math.min(1,q.left!=null?q.left:1-(q._tt||0)/(q.max>0?q.max:d)));
// gold mark: "touch me". It jumps
const MK=[];let MN=0;
function mark(X,Y){let m=MK[MN++];if(!m)m=MK[MN-1]={x:0,y:0};m.x=X;m.y=Y}
function marks(){for(let i=0;i<MN;i++){const m=MK[i],k=Math.round(Math.abs(Math.sin(T.real*4.2+m.x*.01))*7);sp('mark',m.x,Math.max(16*Z,m.y)-k*Z)}MN=0}
function glints(X,Y,w,h,seed,n){for(let i=0;i<(n||3);i++){const t=T.clock*1.5+i*.37+hash(seed+i),k=t%1,j=Math.floor(t);if(k>.55)continue;const x=X+Math.round((hash(j*7+i*3+seed)-.5)*w)*Z,y=Y-Math.round(hash(j*5+i+seed)*h)*Z;sp(k<.14||k>.4?'glint2':'glint',x,y)}}
function arc(x,y,r,p,col,wd){const c=T.g2;c.strokeStyle=col;c.lineWidth=wd;c.beginPath();c.ellipse(T.lx(x),T.ly(y),r*T.T,r*T.TY,0,-Math.PI/2,-Math.PI/2+TAU*p);c.stroke()}
function disk(x,y,r,col,a){const c=T.g2;c.globalAlpha=a;c.fillStyle=col;c.beginPath();c.ellipse(T.lx(x),T.ly(y),Math.max(.5,r*T.T),Math.max(.5,r*T.TY),0,0,TAU);c.fill();c.globalAlpha=1}
const row=r=>T.wy(0,0)+Math.round((r-BACK)*Z);          // a row of the stage pictures on the canvas
const see=(q,m)=>{const X=T.wx(q.x);return X>-m*Z&&X<T.DW+m*Z};

// ---------- pictures of the place, once more: the far things where the ground is gone, the quay before the big chain
const layer=n=>{const p=window.HZ_ART&&HZ_ART.places[G.stage.place],l=p&&p.layers[n],im=l&&T.IMG[l[0]+'.webp'];return im?{im,w:l[1],y:l[2],h:l[3],p}:null};
function strip(L,sp0,X1){const w=L.w*Z;let X=-Math.round(V.cam.x*sp0*Z)%w;if(X>0)X-=w;for(;X<X1;X+=w)if(X+w>0)cx.drawImage(L.im,0,0,L.w,L.h,X,row(L.y),w,L.h*Z)}
function quay(){const st=G.stage;if(st.bossGround)return;const L=layer('ground');if(!L)return;const P=(st.pieces||[0,1,2,3,4,0,1,2]).slice(0,Math.ceil(st.len*T.T/640)),h=BACK-L.y;
 for(let i=0;i<P.length;i++){const X=T.wx(i*640/T.T);if(X>=T.DW||X+640*Z<=0)continue;cx.drawImage(L.im,P[i]*640,0,640,h,X,row(L.y),640*Z,h*Z);
  for(const q of L.p.anim)if(q.layer==='ground'){const im=T.IMG[q.f+'.webp'];if(!im)continue;const f=Math.floor(T.real*q.fps)%q.n;for(const a of q.at){const p=q.piece?q.piece-1:Math.floor((a[0]+q.w/2)/640);if(p===P[i]&&a[1]<BACK)cx.drawImage(im,f*q.w,0,q.w,q.h,X+(a[0]-p*640)*Z,row(a[1]),q.w*Z,q.h*Z)}}}}

// ---------- 1-1: the chain behind the quay, as thick as a house
const PI2=74,NL=11,HK=6,RISE=-.27;               // one link is 74 dots long
function chainNew(){const c={t:0,p:[]},a=Math.atan(RISE);for(let i=-NL;i<=NL;i++){const x=Math.cos(a)*PI2*i,y=Math.sin(a)*PI2*i;c.p.push({x,y,ox:x,oy:y})}return c}
function chainStep(c,h){const p=c.p,n=p.length,m=NL;if(c.t===0)for(let i=0;i<n;i++){const d=i-m,k=Math.exp(-Math.abs(d)*.32),s=d<0?-1:1;p[i].ox-=s*k*9;p[i].oy+=k*(d<0?5:9)}c.t+=h;
 for(let i=1;i<m+HK;i++){const q=p[i],vx=(q.x-q.ox)*.996,vy=(q.y-q.oy)*.996;q.ox=q.x;q.oy=q.y;q.x+=vx;q.y+=vy+560*h*h}
 for(let k=0;k<14;k++)for(let i=0;i<n-1;i++){if(i===m)continue;const a=p[i],b=p[i+1];let dx=b.x-a.x,dy=b.y-a.y;const d=Math.hypot(dx,dy)||1,e=(d-PI2)/d*.5,A0=i===0||i>=m+HK,B0=i+1>=m+HK,fa=A0?0:B0?2:1,fb=B0?0:A0?2:1;a.x+=dx*e*fa;a.y+=dy*e*fa;b.x-=dx*e*fb;b.y-=dy*e*fb}}
function bigchain(q,dt){const t=tm(q,dt);let c=q._c||(q._c=chainNew());if(q.state==='taut'&&c.t>0)c=q._c=chainNew();const want=q.state==='parts'?t:q.state==='slack'?Math.max(2.6,1.6+t):0;let k=0;while(c.t<want&&c.t<9&&k++<400)chainStep(c,1/60);
 const X=T.wx(q.x),Y=row(128),p=c.p,shake=q.state==='taut'?Math.round(Math.sin(T.real*47)*.8):0;
 cx.save();cx.beginPath();cx.rect(0,0,T.DW,row(BACK-34));cx.clip();
 for(let o=0;o<2;o++)for(let i=0;i<p.length-1;i++){if((i&1)!==o||i===NL&&want>0)continue;const a=p[i],b=p[i+1],x=X+Math.round((a.x+b.x)/2)*Z,y=Y+Math.round((a.y+b.y)/2+shake*(i&1?1:-1))*Z;if(x<-80*Z||x>T.DW+80*Z||y>row(BACK+60)||y<-80*Z)continue;let g=Math.atan2(-(b.y-a.y),b.x-a.x);g=((Math.round(g/(Math.PI/12))%12)+12)%12;sp('link'+(i&1)+'_'+(g<10?'0':'')+g,x,y)}
 cx.restore();quay();
 if(q.state==='taut'){const s=(T.real*.9)%1;if(s<.5)sp(s<.12||s>.36?'glint2':'glint',X+Math.round((hash(Math.floor(T.real*.9))-.5)*420)*Z,Y-Math.round((hash(Math.floor(T.real*.9))-.5)*420*-RISE+20)*Z)}}
// the flash and the sparks lie over everything
function chainFlash(q){if(q.state!=='parts')return;const t=q._tt,X=T.wx(q.x),Y=row(128);if(t<.12){cx.globalAlpha=.75*(1-t/.12);cx.fillStyle='#fff6d8';cx.fillRect(0,0,T.DW,T.DH);cx.globalAlpha=1}
 if(t<.5)light('255,214,120',110,X,Y,1-t*2);
 for(let i=0;i<34;i++){const a=hash(i)*TAU,v=120+hash(i+50)*330,s=t-hash(i+9)*.08;if(s<0||s>.9)continue;const x=X+Math.round(Math.cos(a)*v*s)*Z,y=Y+Math.round(Math.sin(a)*v*s*.8+420*s*s)*Z,w=s<.35?3:2;rect('#a8431e',x-Z,y-Z,w+2,w+2);rect(s<.3?'#fffbe0':s<.6?GOLD:'#ff8a3c',x,y,w,w)}}

// ---------- 1-5: the ground breaks away
function bank(){return MADE.bank||(img(PIC)?made('bank',720,360,(x,W,H)=>{const im=img(PIC);x.fillStyle='#a9c0e2';x.fillRect(0,0,W,H);x.clearRect(0,0,W,96);for(let k=0;k<54;k++){const lv=Math.floor(k/9),y=30+lv*46+hash(k)*26,i=k%4===3?1:k%7===5?3:0,f=A['cloud_'+i];if(!f)continue;const X=Math.round((k%9)*80+hash(k+90)*60);for(const o of[0,-W])x.drawImage(im,f[0],f[1],f[2],f[3],X+o,Math.round(y),f[2],f[3])}}):null)}
function edge(q,dt){const t=tm(q,dt),X=T.wx(q.x),mv=q.state==='moves';if(X<-90*Z)return;const E=EDGE.e,y0=EDGE.y0,n=E.length;
 if(q._x==null)q._x=q.x;const dx=Math.min(1,Math.abs(q.x-q._x));q._x=q.x;
 cx.save();cx.beginPath();cx.moveTo(-1,-1);cx.lineTo(X+E[0]*Z,-1);for(let i=0;i<n;i++){const y=row(y0+i*4);cx.lineTo(X+E[i]*Z,y);cx.lineTo(X+E[i]*Z,row(y0+i*4+4))}cx.lineTo(X+E[n-1]*Z,T.DH+1);cx.lineTo(-1,T.DH+1);cx.closePath();cx.clip();
 const R=X+80*Z,look=G.stage.look,a=layer('sky_'+look)||layer('sky'),b=layer('far'),B=bank();
 cx.fillStyle='#a9c0e2';cx.fillRect(0,0,Math.min(T.DW,R),T.DH);if(a)strip(a,.1,R);if(b)strip(b,.25,R);
 if(B){strip({im:B,w:720,h:360,y:196},.4,R);strip({im:B,w:720,h:360,y:330},.7,R)}
 // small far clouds pass below
 cx.restore();
 // white dust hides the cut through the things at the back
 for(let i=11;i>=0;i--){const r=262-i*22+Math.sin(T.clock*1.3+i*2)*3,w=Math.round((hash(i+4)-.6)*52+Math.sin(T.clock*.9+i)*3);sp('cloud_'+(i%3?1:4),X+(E[0]+w)*Z,row(r),i&1)}
 const j=mv?Math.round(Math.sin(T.real*40)*.7)*Z:0;sp('edge',X+j,row(376));
 if(mv){const p=.55+.45*Math.sin(T.real*9);cx.globalAlpha=p;for(let i=3;i<n-14;i+=2){const x=X+(E[i]+5)*Z;rect('#5a1626',x-Z,row(y0+i*4),6,7);rect(p>.8?'#ffd0b0':'#ff6a4c',x,row(y0+i*4+1),4,5)}cx.globalAlpha=1}
 // pieces of earth fall
 const P=q._p||(q._p=[]);q._w=(q._w||0)+dx*7+(mv?dt*5:dt*.8);let guard=0;while(q._w>1&&guard++<4){q._w--;let o=null;for(const e of P)if(e.t>1.5){o=e;break}if(!o){if(P.length>=26)break;P.push(o={})}const i=Math.floor(Math.random()*(n-8)),big=mv&&Math.random()<.3;o.t=0;o.x=q.x*T.T+E[i]-(big?14:4);o.y=y0+i*4+6;o.v=-20-Math.random()*50;o.u=-14-Math.random()*40;o.k=big?(Math.random()<.4?4:0):1+Math.floor(Math.random()*3);if(big&&T.dust)T.dust(q.x+E[i]/T.T,Math.max(0,(o.y-BACK)/T.TY),2,.5)}
 for(const o of P){if(o.t>1.5)continue;o.t+=dt;o.v+=620*dt;o.x+=o.u*dt;o.y+=o.v*dt;sp('clod_'+o.k,T.wx(o.x/T.T),row(o.y))}}

// ---------- circles on the ground
const NO=(x,y)=>hash(x*3.1+y*57.3);
const soft=(x,y,s)=>{const X=Math.floor(x/s),Y=Math.floor(y/s),a=x/s-X,b=y/s-Y,u=a*a*(3-2*a),v=b*b*(3-2*b);return(NO(X,Y)*(1-u)+NO(X+1,Y)*u)*(1-v)+(NO(X,Y+1)*(1-u)+NO(X+1,Y+1)*u)*v};
const hex=s=>[parseInt(s.slice(1,3),16),parseInt(s.slice(3,5),16),parseInt(s.slice(5,7),16)];
function pixels(w,h,f){return x=>{const d=x.createImageData(w,h);for(let y=0;y<h;y++)for(let i=0;i<w;i++){const c=f(i,y);if(c){const k=(y*w+i)*4;d.data[k]=c[0];d.data[k+1]=c[1];d.data[k+2]=c[2];d.data[k+3]=c[3]==null?255:c[3]}}x.putImageData(d,0,0)}}
function grade(){const p=window.HZ_ART&&HZ_ART.places[G.stage.place],l=p&&p.looks&&p.looks[G.stage.look];return l&&l.grade||[1,1,1]}
function yard(q){const r=q.r||4.5,w=Math.round(r*T.T*2)+30,h=Math.round(r*T.TY*2)+22;const g=grade(),C=['#8b7146','#a98c58','#c0a368','#d3b97e','#6f8a3a'].map(c=>hex(c).map((v,i)=>v*g[i]));
 const c=made('yard'+r+G.stage.look,w,h,pixels(w,h,(x,y)=>{const X=(x-w/2)/(r*T.T),Y=(y-h/2)/(r*T.TY),d=Math.hypot(X,Y),n=soft(x,y,9)*.6+soft(x+50,y,3.4)*.4,b=1-Math.abs(d-.86)/.17;let k=b*1.5-n*.9;
  if(k<0){if(d<.72&&n>.80)return C[1];return null}if(k<.16)return NO(x,y)<.5?C[4]:C[1];
  const an=(Math.atan2(Y,X)+Math.PI)*r*3.1,ia=Math.floor(an);for(let o=0;o<3;o++){const H=hash(ia*3+o);if(H<.42)continue;const u=an-ia-.5,v=(d-(.77+o*.085+(hash(ia+o*31)-.5)*.05))*r*3.1,m=Math.hypot(u*1.5,v*2.6);if(m<.40)return m<.27?C[0]:v>0?C[3]:C[0]}return n>.62?C[1]:n<.3?C[3]:C[2]}));
 cx.drawImage(c,T.wx(q.x)-(w>>1)*Z,T.wy(q.y,0)-(h>>1)*Z,w*Z,h*Z)}
function chalkPic(r,gold){const w=Math.round(r*T.T*2)+14,h=Math.round(r*T.TY*2)+12,C=gold?[hex('#ffd65c'),hex('#fff0a8'),hex('#c98a24')]:[hex('#e6e4f2'),hex('#ffffff'),hex('#a5a2bd')];const S=[[-.17,-.17,.17,.17],[.17,-.17,-.17,.17]];for(let i=0;i<4;i++){const c=Math.cos(i*TAU/4),k=Math.sin(i*TAU/4);for(const v of[-1,1])S.push([c*.42,k*.42,c*.58-k*v*.15,k*.58+c*v*.15])}
 return made('chalk'+r+gold,w,h,pixels(w,h,(x,y)=>{const X=(x-w/2)/(r*T.T),Y=(y-h/2)/(r*T.TY),d=Math.hypot(X,Y),a=Math.atan2(Y,X),n=NO(x,y),e=1+Math.sin(a*3+1)*.012;let on=Math.abs(d-e+.02)*r*33<2.4?1:Math.abs(d-e*.9)*r*33<1.1&&Math.sin(a*14)>-.2?.8:0;
  if(!on)for(const s of S){const vx=s[2]-s[0],vy=s[3]-s[1],t=Math.max(-.04,Math.min(1.04,((X-s[0])*vx+(Y-s[1])*vy)/(vx*vx+vy*vy)));if(Math.hypot(X-s[0]-vx*t,Y-s[1]-vy*t)*r*33<1.3){on=.75;break}}
  if(!on||n>on*.9)return gold&&d<e-.03&&NO(x+7,y)<.0?C[0]:null;return n<.2?C[2]:n<.62?C[0]:C[1]}))}
function chalk(q,dt){const t=tm(q,dt);q._tt=t;const r=q.r||2.2,gold=q.state!=='white',c=chalkPic(r,gold),b=Math.sin(T.real*(gold?4:2)),pop=t<.2?.6+t*2:1,X=T.wx(q.x),Y=T.wy(q.y,0);
 if(gold){disk(q.x,q.y,r*.97,'rgb(255,206,84)',.17+.07*b);T.g2.globalAlpha=.55+.3*b;arc(q.x,q.y,r*(1.05+.03*b),1,'rgb(255,214,92)',2);T.g2.globalAlpha=1;const p=left(q,6);arc(q.x,q.y,r*1.0,p,LOW,6);arc(q.x,q.y,r*1.0,p,p<.25?'#ff9a4c':'#fff0a8',3)}
 else disk(q.x,q.y,r*.97,'rgb(230,230,250)',.07+.03*b);
 const w=Math.round(c.width*pop)*Z,h=Math.round(c.height*pop)*Z;cx.drawImage(c,X-(w>>1),Y-(h>>1),w,h)}

// ---------- 1-3 hats, 1-4 bright iron, loose rope ends
function hat(q,dt){const t=tm(q,dt),n=Math.max(1,Math.min(11,q.n||1)),D=.75;let z=q.z,x=q.x;const fl=q.state==='flies';if(z==null)z=fl?Math.max(0,2.6*(1-t/D)+Math.sin(Math.min(1,t/D)*Math.PI)*1.5):0;const X=T.wx(x),Y=T.wy(q.y,z);
 const M=V.D.atlas.hats,im=T.IMG['a_hats.webp']||(M?img('a_hats.webp'):null),m=M&&M.moves['hat_'+n];if(!m||!im)return;cx.fillStyle='rgba(18,14,38,.35)';cx.fillRect(X-10*Z,T.wy(q.y,0)-Z,21*Z,3*Z);cx.fillRect(X-7*Z,T.wy(q.y,0)-2*Z,15*Z,5*Z);
 T.sprite(im,m.frames[0],X,Y-Z*(fl?0:2),fl?((T.clock*9|0)&1?-1:1):1);if(!fl&&t<.25&&T.dust&&!q._d){q._d=1;T.dust(q.x,q.y,3,.6)}}
function chip(q,dt){const t=tm(q,dt),X=T.wx(q.x),Y=T.wy(q.y,0);if(q.state==='stolen')return;if(q.state==='taken'){if(t>.55)return;const y=Y-Math.round((1-(1-t/.55)*(1-t/.55))*46)*Z;if(t>.35)cx.globalAlpha=(.55-t)/.2;sp('chip',X,y);cx.globalAlpha=1;for(let i=0;i<6;i++){const a=i*TAU/6+t*3;sp('glint2',X+Math.round(Math.cos(a)*(10+t*40))*Z,y-(8+Math.round(Math.sin(a)*(8+t*26)))*Z)}return}
 light('255,226,130',20,X+Z,Y-6*Z,.6+.25*Math.sin(T.real*4));sp('chip',X,Y);glints(X,Y,28,18,q.x*3,3)}
// a ring that lies flat is painted into the small layer of the ground, over its own gold floor
function ring(q,dt){if(q.flat){const c=cx,z=Z;cx=T.g2;Z=1;try{ring2(q,dt,Math.round(T.lx(q.x)),Math.round(T.ly(q.y,0)))}finally{cx=c;Z=z}}else ring2(q,dt,T.wx(q.x),T.wy(q.y,0))}
function ring2(q,dt,X,Y){const t=tm(q,dt);q._tt=t;if(q.state==='taken'){if(t>.55)return;const k=t/.55,y=Y-Math.round((1-(1-k)*(1-k))*58)*Z;cx.globalAlpha=k>.6?(1-k)/.4:1;sp('ropeend',X,y);cx.globalAlpha=1;for(let i=0;i<8;i++){const a=i*TAU/8+t*4;sp(i&1?'glint':'glint2',X+Math.round(Math.cos(a)*(16+k*26))*Z,y-(6+Math.round(Math.sin(a)*(10+k*18)))*Z)}return}
 if(q.state==='lost'){if(t>.6)return;cx.globalAlpha=(1-t/.6)*.7;sp('ropeend',X,Y);cx.globalAlpha=1;puffs(X,Y,3,18,30,.6,3,1-t/.6);return}
 const p=left(q,6);if(p<.3&&(T.real*8|0)&1)cx.globalAlpha=.55;sp('ropeend',X,Y);cx.globalAlpha=1;glints(X,Y,44,20,q.x*5,3)}
function ringFloor(q){if(q.state!=='lies')return;const p=left(q,6),r=q.r||1,b=Math.sin(T.real*4);disk(q.x,q.y,r,'rgb(255,196,60)',.26+.08*b);arc(q.x,q.y,r,1,LOW,6);arc(q.x,q.y,r,1,'rgb(134,96,60)',3);arc(q.x,q.y,r,p,p<.3?'#ff7a58':GOLD,3.4);arc(q.x,q.y,r-.05,p,p<.3?'#ffd9cf':'#fff3b8',1.2)}

// ---------- 1-2: he landed on fish
function stranger(q,dt){const t=tm(q,dt),X=T.wx(q.x),Y=T.wy(q.y,0),hit=q.state==='hit'&&t<.35,j=hit?Math.round(Math.sin(t*70)*2)*Z:0,b=.5+.5*Math.sin(T.real*2.4);
 const M=V.D.atlas.teo,im=T.IMG['a_teo.webp']||(M?img('a_teo.webp'):null);
 light('86,150,255',78,X+8*Z,Y-26*Z,.5+.3*b);sp('heap_loose',X,Y+2*Z);sp('heap_back',X+j,Y);
 if(M&&im){const m=M.moves,up=q.state==='wakes'?Math.min(1,t/.7):0;
  if(up<1){const br=q.state==='sleeps'?Math.round(Math.sin(T.real*1.8)*.7+.3):0;if(m.down){const f=m.down.frames[m.down.frames.length-1];T.sprite(im,f,X+j,Y-(26+br+Math.round(up*14))*Z,1)}else{const f=(m.hurt||m.idle).frames[0];
    // he lies on his back: a quarter turn keeps every dot whole
    cx.setTransform(0,-1,1,0,0,0);cx.setTransform(0,-1,1,0,X+j+(f.h*.47|0)*Z,Y-(10+br+Math.round(up*12))*Z);cx.drawImage(im,f.x,f.y,f.w,f.h,0,-f.h*Z,f.w*Z,f.h*Z);cx.setTransform(1,0,0,1,0,0)}}
  else{const f=m.idle.frames[Math.floor(T.clock*m.idle.fps)%m.idle.frames.length];T.sprite(im,f,X,Y-24*Z,-1)}}
 sp('heap_front',X+j,Y);
 // blue light runs over the fish
 for(let i=0;i<7;i++){const k=(T.clock*.55+hash(i))%1,x=X+Math.round((hash(i+3)-.5)*120)*Z,y=Y-Math.round(14+k*52)*Z;cx.globalAlpha=k<.2?k*5:1-k;rect('#2c5fd0',x-Z,y-Z,4,4);rect('#bfe4ff',x,y,2,2)}cx.globalAlpha=1;
 if(hit){cx.globalAlpha=.5*(1-t/.35);const w=white('heap_back');if(w)cx.drawImage(w,X+j+A.heap_back[4]*Z,Y+A.heap_back[5]*Z,w.width*Z,w.height*Z);cx.globalAlpha=1;if(!q._h){q._h=1;q._f=0}for(let i=0;i<5;i++){const s=t,x=X+Math.round((i-2)*(26+90*s))*Z,y=Y-Math.round(18+190*s-420*s*s)*Z;sp('fish_'+(i*2<10?'0':'')+i*2,x,y)}}else q._h=0}

// ---------- 1-5 false lamp
function falselamp(q,dt){const t=tm(q,dt),X=T.wx(q.x);let Y=T.wy(q.y,0);for(const e of G.things)if(e.kind==='edge'&&e.x>q.x+.3){q._fl=(q._fl||0)+dt;if(q._fl>1.4)return;Y+=Math.round(420*q._fl*q._fl)*Z}const lx=X-28*Z,ly=Y-92*Z;if(q.state==='out'){sp('lamp_out',X,Y);if(t<.18)light('120,255,236',60,lx,ly,1-t*5);if(t<4)puffs(lx,ly-14*Z,4,40,12,1.6,5,t>3?4-t:.9);return}
 const f=Math.sin(T.real*7)*.5+Math.sin(T.real*11.3)*.5;light('60,220,200',66,lx,ly,.62+.1*f);light('150,255,236',26,lx,ly,.7+.2*f);sp('lamp_on',X,Y);const h=Math.round(2+f*1.4);rect('#f4fffb',lx-Z,ly-(h+1)*Z,3,h+4);
 for(let i=0;i<5;i++){const k=(T.clock*.3+i/5)%1,a=k*6+i*2;cx.globalAlpha=1-k;rect('#8ff5e2',lx+Math.round(Math.cos(a)*(8+k*20))*Z,ly+Math.round(Math.sin(a)*8-k*34)*Z,2,2)}cx.globalAlpha=1}
function lampFloor(q){if(q.state!=='out')disk(q.x-.7,q.y+.2,1.9,'rgb(70,230,206)',.16+.03*Math.sin(T.real*7))}

// ---------- 1-7 crank and water door
function crank(q,dt){const t=tm(q,dt),X=T.wx(q.x),Y=T.wy(q.y,0),on=q.state==='turning';q._a=(q._a||0)+(on?dt*2.4:0);cx.fillStyle='rgba(18,14,38,.4)';cx.fillRect(X-46*Z,Y-3*Z,92*Z,14*Z);cx.fillRect(X-40*Z,Y,80*Z,14*Z);sp('crank',X,Y);
 const a=q._a,step=Math.floor((a%(Math.PI/3))/(Math.PI/18));sp('wheel_'+Math.max(0,Math.min(5,step)),X,Y);const kx=X+Math.round(Math.sin(a)*31)*Z,ky=Y-Math.round(62-9+Math.cos(a)*29)*Z;sp('knob',kx,ky);
 if(on&&(T.clock*9|0)&1)sp('glint2',X+Math.round(Math.sin(a*3)*8)*Z,Y-60*Z)}
function crankLamps(q){const X=T.wx(q.x),Y=T.wy(q.y,0),mx=q.max||3,n=q.state==='done'?mx:Math.floor(q.n||0);
 // one lamp for each turn
 const w=mx*11+3,lx=X-(w>>1)*Z,y=Y-112*Z;rect(LOW,lx-Z,y-Z,w+2,14);rect('#4b4a5e',lx,y,w,12);rect('#6b6e86',lx,y,w,1);for(let i=0;i<mx;i++){const o=i<n;if(o)light('255,200,80',11,lx+(7+i*11)*Z,y+6*Z,.8);sp(o?'tick_on':'tick_off',lx+(7+i*11)*Z,y+6*Z)}}
function crankFloor(q){if(q.state==='done')return;const r=q.r||1.6,on=q.state==='turning',f=q.part!=null?q.part:(q.n||0)%1,c=T.g2;disk(q.x,q.y,r,'rgb(255,196,60)',on?.24:.12+.05*Math.sin(T.real*3));c.setLineDash([9,7]);c.lineDashOffset=on?-T.real*24:0;arc(q.x,q.y,r,1,'rgba(28,22,38,.8)',5);arc(q.x,q.y,r,1,on?'#fff0a8':GOLD,2.4);c.setLineDash([]);if(f>0){arc(q.x,q.y,r*.88,f,LOW,6);arc(q.x,q.y,r*.88,f,GOLD,3.4)}}
const HZN=[0,40,80,122],WL=(p)=>[14+p*96,-9+p*223];      // the line of the door on the ground, back to front, in dots
function door(q,dt){const t=tm(q,dt),X=T.wx(q.x),Y=T.wy(0,0),n=q.state==='open'?3:Math.max(0,Math.min(3,q.n||0)),i=Math.floor(n),to=HZN[i]+(i<3?(HZN[i+1]-HZN[i])*(n-i):0);if(q._h==null)q._h=to;const mv=Math.abs(to-q._h)>.5;q._h+=Math.max(-60*dt,Math.min(60*dt,to-q._h));const h=Math.round(q._h),j=mv?((T.real*30|0)&1)*Z:0;
 q._w=q.state==='open'?Math.max(.25,(q._w==null?1:q._w)-dt*.35):1;
 // water behind the plate
 if(h>2)for(let k=0;k<34;k++){const p=.09+.82*k/33,[lx,ly]=WL(p),v=hash(k),x=X+(lx+3)*Z,b=Y+Math.round(ly)*Z,w=v<q._w*1.1?h:0;if(w<2)continue;rect(k%3?'#4f86c6':'#6fb0e2',x-2*Z,b-w*Z,5,w);const s=(T.clock*(1.6+v)+v*7)%1,L=Math.min(w,10+v*14),yy=Math.round(s*(w+L)-L),a=Math.max(0,yy),e=Math.min(w,yy+L);if(e>a)rect('#dff4ff',x-(k%2)*Z,b-(w-a)*Z,2,e-a)}
 sp('plate',X,Y-h*Z+j);sp('gate',X,Y);
 if(h>2)for(let k=0;k<20;k++){const p=.08+.84*hash(k+3),[lx,ly]=WL(p),s=(T.clock*2.2+hash(k))%1;if(hash(k+40)>q._w)continue;const c=Math.round(4-s*3);rect('#ffffff',X+Math.round(lx-6-s*16)*Z,Y+Math.round(ly-Math.sin(s*3.1)*9)*Z,c,c-1)}
 else for(let k=0;k<3;k++){const p=.25+k*.25,[lx,ly]=WL(p),s=(T.clock*.8+k*.37)%1;rect('#bfe4ff',X+(lx-5)*Z,Y+Math.round(ly-26+s*26)*Z,2,3)}}
function doorFloor(q){const h=q._h||0,X=T.lx(q.x),Y=T.ly(0),c=T.g2;if(h<2&&q.state==='shut'){return}const w=(q._w==null?1:q._w);c.globalAlpha=.42*Math.min(1,h/30)*(.4+.6*w);for(let i=0;i<2;i++){c.fillStyle=i?'#8cc6ee':'#3f6fb4';c.beginPath();for(let k=0;k<=12;k++){const[a,b]=WL(k/12);c.lineTo(X+a-(i?14:26)-9*Math.sin(k*1.7+T.clock*3)-8*hash(k),Y+b)}for(let k=12;k>=0;k--){const[a,b]=WL(k/12);c.lineTo(X+a+6,Y+b)}c.closePath();c.fill()}c.globalAlpha=1}

// ---------- 1-8 feed line: an enemy that is a thing, with its own health
const dead=e=>e.state==='broken'||e.move==='die'||e.hp!=null&&e.hp<=0;
function feedline(e,dt){const X=T.wx(e.x)-40*Z,Y=T.wy(e.y,0),br=dead(e),v=e.hpMax?e.hp/e.hpMax:1,hu=!br&&(e.state==='hurt'||v<.5),r=e._v;if(br){if(e._bt==null)e._bt=e.state==='broken'&&e.t>1?9:0;e._bt+=dt}else e._bt=null;const n='feed_'+(br?'broken':hu?'hurt':'runs');let j=0;if(r&&r.flash>0){j=((T.real*60|0)&1?1:-1)*Z}
 cx.fillStyle='rgba(18,14,38,.4)';for(const o of[0,80]){cx.fillRect(X+(o-36)*Z,Y-6*Z,72*Z,12*Z);cx.fillRect(X+(o-30)*Z,Y-9*Z,60*Z,18*Z)}
 sp(n,X+j,Y);
 if(!br){const sd=hu?1.7:.95,s=(T.clock*sd)%1,y=Y-Math.round(31+s*26)*Z,fl=hu&&(T.real*13|0)%3===0;rect(fl?'#7a3a1c':'#c9581c',X-4*Z+j,Y-62*Z,8,31);if(!fl){rect('#ff9a34',X-4*Z+j,y-Z,8,8<(y-Y)/-Z-30?8:4);rect('#fff3b8',X-3*Z+j,y,6,4);light('255,160,60',26,X+j,y+2*Z,.8)}
  // the light goes on in the pipe above
  const k=(s+.35)%1;if(k<.8){const u=k/.8,px=u<.2?0:u>.7?80:Math.round((u-.2)/.5*80),py=u<.2?-Math.round(90+u/.2*30):u>.7?-Math.round(120-(u-.7)/.3*90):-120;light('255,150,60',16,X+px*Z,Y+py*Z,.85)}
  if(hu){puffs(X-18*Z,Y-82*Z,4,44,16,.8,2,.9);puffs(X+14*Z,Y-40*Z,3,30,12,.7,7,.8);for(let i=0;i<4;i++){const u=(T.clock*1.9+hash(i))%1;rect(u<.5?PALE:'#ff8a3c',X+Math.round((hash(i+8)-.3)*50*u)*Z,Y-Math.round(60+18*u-70*u*u)*Z,2,2)}}
  if(r&&r.flash>0){flash(n,X+j,Y,.6);r.flash-=dt}if(r&&r.red>0)r.red-=dt}
 else{const t=e._bt;puffs(X,Y-34*Z,7,t<2?96:52,t<2?46:22,t<2?.8:1.6,4,.95);puffs(X+80*Z,Y-58*Z,4,t<2?70:44,18,1.2,9,.85);light('255,130,50',30,X,Y-32*Z,.5+.2*Math.sin(T.real*6));if(t<.14){light('255,230,170',90,X,Y-50*Z,1-t*7);flash(n,X,Y,.8)}if(t<.7)for(let i=0;i<18;i++){const a=hash(i)*TAU,s=t,x=X+Math.round(Math.cos(a)*(80+hash(i+4)*110)*s)*Z,y=Y-Math.round(48+Math.abs(Math.sin(a))*190*s-330*s*s)*Z;rect(LOW,x-Z,y-Z,5,5);rect(i%3?'#4b4a5e':GOLD,x,y,3,3)}}}
function bar(X,Y,w,v){X-=(w>>1)*Z;rect(LOW,X-Z,Y-Z,w+2,7);rect('#4a2a3a',X,Y,w,5);const n=Math.max(v>0?1:0,Math.round(w*Math.max(0,Math.min(1,v))));if(n){rect('#ff9a34',X,Y,n,5);rect('#ffe0a0',X,Y,n,1);rect('#c9581c',X,Y+4*Z,n,1)}}

// ---------- 1-9 lever on the back of the King
function lever(q,dt){if(q.state==='hidden')return;const t=tm(q,dt);let X=T.wx(q.x),Y=T.wy(q.y,0)-96*Z,f=1;for(const e of G.enemies)if(e.boss&&e._v&&!dead(e)){f=e.face<0?1:-1;X=T.wx(e._v.x)+f*40*Z;Y=T.wy(e._v.y,e._v.z||0)-(e.move==='stun'?84:98)*Z;break}
 if(q.state==='pulled'){if(t>1.2)return;const k=t<.1?1:0;cx.globalAlpha=t>.9?(1.2-t)/.3:1;sp('lever_'+k,X,Y,f<0);cx.globalAlpha=1;if(t<.35)light('255,226,150',66,X,Y-20*Z,1-t*2.4);puffs(X,Y-6*Z,4,60,34,.6,3,Math.max(0,1-t));if(t<.5)for(let i=0;i<14;i++){const a=hash(i)*TAU;rect(i&1?GOLD:'#fffbe0',X+Math.round(Math.cos(a)*170*t)*Z,Y-Math.round(14+Math.sin(a)*130*t-160*t*t)*Z,3,3)}return}
 const b=(T.real*1.3)%1;light('255,206,92',40,X,Y-18*Z,.55+.3*Math.sin(T.real*7));sp('lever_2',X,Y,f<0);ringAir(X,Y-24*Z,Math.round(26+b*24),1-b);glints(X,Y,44,40,3,3);mark(X,Y-60*Z)}
// a round ring of light in whole dots
function ringAir(X,Y,r,a){r=Math.round(r/3)*3;const c=made('o'+r,r*2+5,r*2+5,pixels(r*2+5,r*2+5,(x,y)=>{const d=Math.hypot(x-r-2,y-r-2);return Math.abs(d-r)<1?hex(PALE):Math.abs(d-r)<2?hex('#8a5a1c'):null}));cx.globalAlpha=Math.max(0,a);cx.drawImage(c,X-(r+2)*Z,Y-(r+2)*Z,c.width*Z,c.height*Z);cx.globalAlpha=1}

// ---------- material stages: purse, iron of the crane, bell
function purse(q,dt){const t=tm(q,dt),n=q.n||5,X=T.wx(q.x),Y=T.wy(q.y,.6),to=V.purseAt||null,X2=to?to.x*T.DW:T.DW*.9,Y2=to?to.y*T.DH:22*Z;if(t<.3){const y=Y-Math.round(Math.sin(t/.3*1.6)*22)*Z;sp('purse',X,y);light('255,214,92',24,X,y-10*Z,.7)}
 for(let i=0;i<n;i++){const s=(t-.12-i*.07)/.75;if(s<0||s>1)continue;const e=s*s*(3-2*s),x=Math.round((X+(X2-X)*e)/Z)*Z,y=Math.round((Y+(Y2-Y)*e-Math.sin(s*Math.PI)*(46+i*7)*Z)/Z)*Z;for(let k=1;k<4;k++){const u=Math.max(0,s-k*.035),g=u*u*(3-2*u);cx.globalAlpha=.6-k*.15;rect(PALE,Math.round((X+(X2-X)*g)/Z)*Z,Math.round((Y+(Y2-Y)*g-Math.sin(u*Math.PI)*(46+i*7)*Z)/Z)*Z,2,2)}cx.globalAlpha=1;sp('coin_'+((T.clock*14+i|0)&3),x,y)}
 if(t>.8&&t<1.3)light('255,214,92',22,X2,Y2,(1.3-t)*1.6)}
const HIGH=7;
function blockZ(q){const t=q._tt;return q.z!=null?q.z:q.state==='hangs'?HIGH-Math.max(0,1-t*2)*3+1.2*Math.max(0,1-t*2):q.state==='falls'?HIGH*Math.max(0,1-Math.pow(t/(q.fall||.35),2)):0}
function block(q,dt){const t=tm(q,dt);q._tt=t;if(q.state==='gone'&&t>.5)return;const z=blockZ(q),X=T.wx(q.x)+(q.state==='hangs'?Math.round(Math.sin(T.clock*3)*2)*Z:0),Y=T.wy(q.y,z);
 if(q.state==='hangs'||q.state==='falls'){const d=q.state==='falls'?Math.round(t*260):0;for(let y=Y-(66+d)*Z,i=0;y>-20*Z&&i<60;y-=12*Z,i++)sp('clink_'+(i&1),X,y)}
 let j=0;if(q.state==='lies'&&t<.2)j=Math.round(Math.sin(t*90)*2*(1-t*5))*Z;if(q.state==='gone')cx.globalAlpha=1-t*2;sp('block',X,Y+j);cx.globalAlpha=1;
 if(q.state==='falls')for(let i=0;i<4;i++)rect('rgba(230,232,250,.7)',X+(-28+i*18)*Z,Y-(74+i%2*10)*Z,2,20);
 if(q.state==='lies'){if(!q._d){q._d=1;if(t<.3){T.dust(q.x,q.y,10,(q.r||1.8)*1.5);T.stop(.05)}}if(t<.12)flash('block',X,Y+j,.7*(1-t*8));if(t<.8){const k=t/.8;for(let i=0;i<10;i++){const a=i*TAU/10,c=steam(Math.min(4,1+(k*4|0)));cx.globalAlpha=1-k;cx.drawImage(c,X+Math.round(Math.cos(a)*(30+k*44))*Z-9*Z,Y+Math.round(Math.sin(a)*(12+k*20)-k*14)*Z-9*Z,19*Z,19*Z)}cx.globalAlpha=1}}else q._d=0}
function blockFloor(q){const s=q.state,r=q.r||1.8;if(s==='gone')return;const z=blockZ(q),k=s==='lies'?1:Math.max(.3,1-z/HIGH*.7);disk(q.x,q.y,Math.min(r,1.15)*k,'rgb(14,9,30)',.28+.3*k);if(s==='lies'){const c=T.g2;c.strokeStyle='rgba(20,12,34,.8)';c.lineWidth=2;c.beginPath();const X=T.lx(q.x),Y=T.ly(q.y);for(let i=0;i<9;i++){const a=i*TAU/9+.3,m=r*(.55+.4*hash(i+2));c.moveTo(X+Math.cos(a)*26,Y+Math.sin(a)*15);c.lineTo(X+Math.cos(a+.14)*m*.7*T.T,Y+Math.sin(a+.14)*m*.7*T.TY);c.lineTo(X+Math.cos(a-.06)*m*T.T,Y+Math.sin(a-.06)*m*T.TY)}c.stroke()}}
function bell(q,dt){const t=tm(q,dt);q._tt=t;if(t>1.5)return;const X=T.wx(q.x),Y=T.wy(q.y,3.1),s=Math.round(Math.sin(t*16)*5*Math.max(0,1-t*.8)),a=t<.1?t*10:t>1.1?Math.max(0,(1.5-t)/.4):1;cx.globalAlpha=a;light('255,214,92',46,X,Y-16*Z,a*.8);cx.globalAlpha=a;sp('bell',X+s*Z,Y);cx.globalAlpha=1;for(let i=0;i<3;i++){const k=(t*1.6-i*.22);if(k>0&&k<1)ringAir(X,Y-16*Z,Math.round(20+k*58),(1-k)*.9)}}
function bellFloor(q){const t=q._tt||0,r=q.r||6;for(let i=0;i<3;i++){const k=(t-i*.16)/.8;if(k<=0||k>=1)continue;const e=1-(1-k)*(1-k),c=T.g2;c.globalAlpha=1-k*k;arc(q.x,q.y,r*e,1,'#6a4312',7);arc(q.x,q.y,r*e,1,GOLD,4);arc(q.x,q.y,r*e,1,'#fffbe0',1.4);c.globalAlpha=1}}

// ---------- gull that shines: gold light, the stolen thing over it, the time as a ring
function shine(e){const r=e._v;if(!r||dead(e))return;const X=T.wx(r.x),z=r.z||0,Y=T.wy(r.y,z),mid=Y-46*Z,p=e.shineLeft!=null?e.shineLeft:1,b=Math.sin(T.real*6);light('255,196,60',50,X,mid,.62+.2*b);
 for(let i=0;i<8;i++){const a=i*TAU/8+T.real*.9,q=42+((T.real*30+i*9)%14),x=X+Math.round(Math.cos(a)*q)*Z,y=mid+Math.round(Math.sin(a)*q*.8)*Z;rect('#7a4a12',x-Z,y-Z,5,5);rect(i&1?PALE:GOLD,x,y,3,3)}glints(X,Y-20*Z,70,60,e.id*3,4);
 const k=Math.round(Math.sin(T.real*3)*2),cy=Y-(127+k)*Z,n=typeof e.shine==='string'&&A[e.shine]?e.shine:has('chip')||G.stage.place==='field'?'chip':(e.id&1?'spoon':'purse'),d=17;
 const c=made('disc'+d,d*2+1,d*2+1,pixels(d*2+1,d*2+1,(x,y)=>{const h=Math.hypot(x-d,y-d);return h<d?[...hex(LOW),h<d-4?190:255]:null}));cx.drawImage(c,X-d*Z,cy-d*Z,c.width*Z,c.height*Z);
 const s=Math.round(p*40),h=p<.35&&(T.real*8|0)&1?'#ffd9cf':p<.35?'#ff7a58':GOLD;for(let i=0;i<s;i++){const a=-Math.PI/2+i/40*TAU;rect(h,X+Math.round(Math.cos(a)*14.5-1)*Z,cy+Math.round(Math.sin(a)*14.5-1)*Z,3,3)}
 const f=A[n];if(f)sp(n,X-Math.round(f[4]+f[2]/2)*Z,cy-Math.round(f[5]+f[3]/2)*Z);mark(X,cy-(d+4)*Z)}
const has=k=>{for(const q of G.things||[])if(q.kind===k)return 1;return 0};

// ---------- which function draws which kind
const STAND={stranger,hat,chip,falselamp,crank,door,feedline,ring,block},FLOOR={bigchain,edge,yard,chalk,ring:ringFloor,falselamp:lampFloor,crank:crankFloor,door:doorFloor,block:blockFloor,bell:bellFloor},OVER={bigchain:chainFlash,crank:crankLamps,bell,lever,purse};
const start=(t,g)=>{T=t;G=g;cx=t.cx;Z=t.Z};
let bad={};const safe=(f,q,dt,k)=>{try{f(q,dt)}catch(e){try{cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}catch(x){}if(!bad[k]){bad[k]=1;console.error('things: '+k+' '+(e&&e.stack||e))}}};
const kindOf=q=>STAND[q.kind]?q.kind:q.hp!=null&&(q.thing||q.d&&q.d.thing)?'feedline':q.kind;
const H={A,
 need:st=>{const L=[PIC],id=st&&(st.id||st);if(id==='1-2')L.push('a_teo.webp');if(id==='1-3')L.push('a_hats.webp');return L},
 init(v){V=v;V.thing=H.thing;V.under=H.under;V.over=H.over;T=V.TOOL},
 thing(t,q,g,dt){start(t,g);const k=kindOf(q),f=STAND[k];if(k==='feedline'&&q.kind&&q.d&&dead(q)&&has('feedline'))return;if(f&&see(q,170))safe(f,q,dt,k)},
 under(t,g,dt){start(t,g);if(!img(PIC)&&!T.IMG[PIC])return;const L=g.things||[];for(let i=0;i<L.length;i++){const q=L[i];if(q.gone)continue;q._tt=q.t!=null?q.t:q._kt||0;const f=FLOOR[q.kind];if(f)safe(f,q,dt,q.kind);
   if(q.flat&&STAND[q.kind]&&see(q,170))safe(STAND[q.kind],q,dt,q.kind)}
  for(let i=0;i<g.enemies.length;i++){const q=g.enemies[i];if(q.shine&&q._v&&!dead(q)){const b=Math.sin(T.real*6);disk(q._v.x,q._v.y,1,'rgb(255,196,60)',.34+.1*b);arc(q._v.x,q._v.y,1+.04*b,1,LOW,5);arc(q._v.x,q._v.y,1+.04*b,1,GOLD,3)}}},
 over(t,g,dt){start(t,g);const L=g.things||[];MN=0;let i,q;for(i=0;i<L.length;i++){q=L[i];if(q.gone)continue;q._tt=q.t!=null?q.t:q._kt||0;const f=OVER[q.kind];if(f)safe(f,q,dt,q.kind);if(!see(q,40))continue;const X=T.wx(q.x),Y=T.wy(q.y,0);
   if(q.kind==='chip'&&q.state==='lies')mark(X,Y-26*Z);else if(q.kind==='ring'&&q.state==='lies')mark(X,Y-32*Z);else if(q.kind==='crank'&&q.state==='idle')mark(X,Y-122*Z);else if(q.kind==='feedline'&&!dead(q)&&!g.enemies.includes(q)){if(q.hpMax)bar(X,Y-146*Z,46,q.hp/q.hpMax);mark(X,Y-156*Z)}else if(q.tap&&!STAND[q.kind]&&!OVER[q.kind]&&!FLOOR[q.kind])mark(X,Y-8*Z)}
  for(i=0;i<g.enemies.length;i++){q=g.enemies[i];if(q.shine)safe(shine,q,dt,'shine');if((q.thing||q.d&&q.d.thing)&&kindOf(q)==='feedline'&&!dead(q)&&see(q,60)){const X=T.wx(q.x),Y=T.wy(q.y,0);bar(X,Y-146*Z,46,q.hp/q.hpMax);mark(X,Y-156*Z)}}
  marks();cx.globalAlpha=1}};
window.HZTHINGS=H;
})();
