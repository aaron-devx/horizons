// Horizons: the BOOM of the ultimates. After the eyes each SSR and SR hero has his own thing (a painting on black, or a drawn shape until it is painted) and his own movement.
//
// ===== FORMAT (for ult_sr.js and everybody who adds a hero) =====
// HZULT.add('dagny',{
//   move:'fall',            how the thing moves, see the list below (must be there)
//   shape:'anchor',         drawn shape for the time without a painting: one of HZULT.shapes(), or your own with HZULT.shape(...)
//   pic:'ul_dagny.webp',    painting in a/ (this name is the default). It is used by itself as soon as tools/ult_pics.py has made it
//   w:220,h:290,            size of the DRAWN shape in game dots (a hero is about 80 high, the picture 540 high). Tall things about 220 x 290, wide ones about 460 x 210. A painting brings its own size
//   pre:.45,                seconds in which the fight stands still, the world gets dark and the thing comes. .3 to .65. The engine waits, no hit is moved
//   rest:'crack',           what glows on the ground for one second after it: crack fire ice snow ink light water none
//   col:'Ember',            colours of another Force than the hero's own (rare)
//   sound:'fall',           kind of sound: fall sweep rise beam bell storm ink iron  (see "SOUNDS")
//   small:1,                smaller booms between the hits (default 1), last: size of the last boom (default 1.3)
//   dark:.66,               how dark the world gets (0 to 1)   stay:1.05, hold:.42  seconds after the last hit until all is gone / until the thing goes
//   lane:1                  the rest on the ground is long (hits along a line)   gifts:1|'flame'  bowls or flames fly to the friends   frost:1  white field with ice flowers over the whole ground
//   ...                     more values of the movement, see below
// });
// TIME: 0 = the engine goes on after the eyes. The engine counts hit number i at .12 + i * .28 (d.ult.hits.length hits). Before 0 the time runs from -pre to 0. After the last hit the thing goes, the rest glows for 1 s.
// All movements read these times by themselves. You only choose.
// MOVEMENTS (thing = the picture; anchor = the point of the picture that is put on the place)
//   fall    falls from the sky onto the place. land:0 = number of the hit when it touches the ground (default first; -1 = last). chain:1 = chains run from it to all enemies. steps:1 = it breaks one ring in the air with each hit
//   sweep   goes from the hero's side through all enemies and out of the picture (painting looks to the RIGHT). wake:'water'|'fire'|'light'
//   wave    rolls over the field and breaks at the last hit (painting looks to the RIGHT)
//   rise    comes out of the ground round the enemies. end:'split' (breaks into two halves at the last hit) | 'burst' | 'sink'
//   spin    a round thing stands high behind the enemies and turns. turns:1. drop:1 = it falls on the place at the last hit
//   swing   hangs on a rope from the sky and swings through, each hit at one side (bell, lantern, hammer)
//   slash   a long thing (painting lies flat, grip LEFT, point RIGHT) turns over like a sword. drops:1 = it bursts into burning rain
//   beam    hangs in the sky and sends a ray that runs over the ground. breaks:1 = it breaks at the end
//   rain    many small copies fall on the area, a big one at the last hit. n:14, tilt:.3 (radians), point:1 (stays in the ground)
//   close   two copies (left one mirrored) come from both sides and close at the last hit (hands, gates, a book)
//   burst   grows out of the hero or of the place (from:'hero'|'place') and flies apart as large as the screen. off:1 = the picture goes off and on like an old screen
//   gather  small copies fly together from the hero, one big thing grows over the enemies and comes down at the last hit. bolt:1 = with lightning
//   hang    hangs over the field, a thread to each enemy, all are pulled at the last hit. line:'thread'|'chain'|'bolt'|'ink'
//   open    a wide thing in the sky breathes in and out, light comes down. rain:1. bolts:1
//   ring    a big ring stands round the enemies and gets narrow with each hit, sound runs inwards
//   wrap    a flat ring (painting seen from above at an angle) unrolls round the enemies: the back half behind them, the front half before them, gets narrow and tears at the last hit. cuts:1 = ink strokes at the other hits
//   stamp   lines are drawn through all enemies at the first hits, then the round thing is pressed on the ground at the last. lines:3
//   unroll  a long thing (left end first) lies down along the way of the hit and burns at the last hit. gifts:1 = small light flies to each friend
// OWN SHAPE: HZULT.shape('ladder',(x,c,w,h)=>{...}): x = 2D context w x h, c = 7 colours of the Force from dark [0] to white [6]. Draw simple big forms. Outline, hard dots and glow are made for you.
//   Helps: HZULT.P(x,[x0,y0,x1,y1..],colour) polygon, HZULT.O(x,cx,cy,rx,ry,colour) oval, HZULT.B(x,[points],c) polygon with light and shadow, HZULT.S(x,[points],colour,width) line
// OWN MOVEMENT: HZULT.move('name',{init(U),ground(U,c),air(U,c)}): see the movements below.
// OWN DRAWING (the way of ult_sr_*.js): HZULT.add('lemuel',{pre:.45, rest:'none', sound:'iron', floor(U,L,T){}, draw(U,L,T){}, hit(U,i,last){}})
//   floor = on the ground, below the figures; draw = in the air, over the figures; both in every picture. L = V.landing, T = V.TOOL (T.g2 floor layer, T.a2 air layer, game dots).
//   U.T = time in seconds: it runs from -pre to 0 while the fight STANDS STILL (dt = 0, V.TOOL.clock stands too), then on with the engine. U.H = times of the hits, U.last = the last one. Let the thing come in the time -pre to U.H[0].
//   U.g the fight, U.h the hero, U.foes the enemies that are meant, U.x U.y the place in tiles, U.f direction 1 or -1, U.q the seven colours, U.paint = the painting {im,w,h} or null, U.once(name) true only one time, U.k(a,b) = 0..1 between two times.
//   Darkness, short stop at each hit (.05, last .085) and rest on the ground are made here. No boom is drawn for you: HZULT.h.boom(U,x,y,size,last,height) if you want it (or 'hit' in the entry).
//   Example with your bridge: floor:(U,L,T)=>HZULTSR.floor(U.my||(U.my=HZULTSR.make(L,T,U.g,U.paint&&U.paint.im)),L,T) and take k.t=U.T there (L.U.T) in place of L.t.
// PAINTINGS: a/ul_<id>.webp, listed in ult_list.js (square 512 x 512, wide 704 x 368).
//   one thing, whole, in the middle, "The background is one flat pure black, empty and dark." Seed and size can be chosen in tools/ult_judge.json.
// SOUNDS (ult_sounds.md): each kind has ult_go_<kind> (the way to the first hit), ult_tap_<kind> (each hit before the last), ult_hit_<kind> (the last one). They are started here.
(function(){
'use strict';
const TAU=Math.PI*2,KY=.66,E={},SH={},MV={},PIC={},REST={};let D=null,V=null;
const cl=v=>v<0?0:v>1?1:v,mix=(a,b,p)=>a+(b-a)*p,oc=p=>1-(1-p)*(1-p)*(1-p),ic=p=>p*p*p,io=p=>p<.5?2*p*p:1-2*(1-p)*(1-p),over=p=>{const q=p-1;return 1+q*q*(2.7*q+1.7)};
const rnd=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const PAL={Wind:['#082a38','#125263','#1a8896','#2fbdc0','#5fe8de','#b4fbf2','#f6ffff'],Storm:['#120f40','#27288a','#3d47d8','#6472ff','#94a4ff','#cdd9ff','#ffffff'],Ember:['#380c12','#8a1c18','#d63f1c','#ff7421','#ffa837','#ffd96e','#fff8dc'],Frost:['#0f2c4c','#26619a','#459ad6','#7ccaf4','#b2eaff','#dcf8ff','#ffffff'],Iron:['#2b2017','#665031','#a0834a','#cfb371','#ead69a','#fff0c2','#ffffff'],Echo:['#2d0b42','#7a2aa6','#bb48dc','#e673ee','#faa6f2','#ffd6f8','#ffffff'],Ink:['#090414','#1a0c36','#351670','#5b2bb0','#8c54e4','#c69cff','#f2e6ff']};
const pal=F=>PAL[F]||PAL.Iron,rgb=h=>{const v=parseInt(h.slice(1),16);return[v>>16,v>>8&255,v&255]},rgba=(h,a)=>'rgba('+rgb(h).join(',')+','+a+')';
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c};

// ---------- drawn shapes
const P=(x,p,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.closePath();x.fill()};
const O=(x,a,b,r,q,c)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,Math.max(.5,r),Math.max(.5,q),0,0,TAU);x.fill()};
const S=(x,p,c,w)=>{x.strokeStyle=c;x.lineWidth=w;x.lineJoin='round';x.lineCap='round';x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.stroke()};
const C=(x,a,b,r,c,w,q,s,e)=>{x.strokeStyle=c;x.lineWidth=w;x.lineCap='butt';x.beginPath();x.ellipse(a,b,r,q==null?r:q,0,s||0,e==null?TAU:e);x.stroke()};
// a polygon with a light side (upper left) and a dark side
const B=(x,p,c,d)=>{d=d||5;P(x,p,c[2]);x.save();x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.closePath();x.clip();const s=k=>p.map((v,i)=>v+k);P(x,s(-d*.55),c[3]);P(x,s(-d*1.5),c[4]);x.restore()};
const T3=(x,p,c,w)=>{S(x,p,c[1],w);S(x,p.map(v=>v-w*.12),c[3],w*.62);S(x,p.map(v=>v-w*.22),c[5],w*.22)};      // a round bar
function finish(im,c,glow){const w=im.width,h=im.height,x=im.getContext('2d'),d=x.getImageData(0,0,w,h),a=d.data,A=new Uint8Array(w*h);for(let i=0;i<w*h;i++)A[i]=a[i*4+3]>110?1:0;const o=rgb(c[0]),g=rgb(c[3]),R=glow==null?9:glow;
 // distance to the shape in two passes: outline of one dot, then a glow in three steps
 const N=new Uint8Array(w*h);for(let i=0;i<w*h;i++)N[i]=A[i]?0:99;for(let y=0;y<h;y++)for(let X=0;X<w;X++){const i=y*w+X;if(X)N[i]=Math.min(N[i],N[i-1]+1);if(y)N[i]=Math.min(N[i],N[i-w]+1)}for(let y=h-1;y>=0;y--)for(let X=w-1;X>=0;X--){const i=y*w+X;if(X<w-1)N[i]=Math.min(N[i],N[i+1]+1);if(y<h-1)N[i]=Math.min(N[i],N[i+w]+1)}
 for(let i=0;i<w*h;i++){const j=i*4,n=N[i];if(!n)a[j+3]=255;else if(n===1){a[j]=o[0];a[j+1]=o[1];a[j+2]=o[2];a[j+3]=255}else{a[j]=g[0];a[j+1]=g[1];a[j+2]=g[2];a[j+3]=n<=R*.35?120:n<=R*.7?72:n<=R?34:0}}x.putImageData(d,0,0);return im}
SH.orb=(x,c,w,h)=>{O(x,w/2,h/2,w*.42,h*.42,c[2]);O(x,w*.46,h*.45,w*.34,h*.34,c[3]);O(x,w*.42,h*.4,w*.22,h*.22,c[5]);O(x,w*.39,h*.36,w*.1,h*.1,c[6])};
SH.island=(x,c,w,h)=>{const R=['#1a2233','#33425a','#4b5d78','#6c819c','#93a9bd'],G=['#173f35','#26705a','#3fa678','#8fe0a0'],t=h*.3;P(x,[w*.04,t,w*.96,t,w*.86,h*.46,w*.72,h*.6,w*.6,h*.82,w*.5,h*.98,w*.42,h*.8,w*.27,h*.62,w*.14,h*.46],R[1]);P(x,[w*.04,t,w*.5,t,w*.55,h*.5,w*.44,h*.78,w*.27,h*.62,w*.14,h*.46],R[2]);P(x,[w*.08,t,w*.32,t,w*.36,h*.46,w*.28,h*.56,w*.16,h*.45],R[3]);
 for(let i=0;i<9;i++){const a=w*(.14+.08*i),b=h*(.36+.05*(i%3));P(x,[a,b,a+w*.05,b-h*.01,a+w*.035,b+h*.09,a+w*.01,b+h*.07],i<4?R[4]:R[3])}S(x,[w*.62,t+8,w*.57,h*.5,w*.6,h*.62,w*.53,h*.8],c[4],3);S(x,[w*.35,t+12,w*.4,h*.5,w*.37,h*.6],c[4],2);S(x,[w*.8,t+8,w*.76,h*.45],c[4],2);
 P(x,[w*.02,t+4,w*.1,t-6,w*.3,t-12,w*.6,t-14,w*.9,t-7,w*.98,t+4,w*.8,t+10,w*.62,t+6,w*.45,t+12,w*.25,t+6],G[1]);P(x,[w*.05,t,w*.12,t-6,w*.3,t-12,w*.6,t-14,w*.88,t-8,w*.7,t-2,w*.4,t+1],G[2]);
 for(const[a,s]of[[.3,1],[.52,1.25],[.72,.85]]){const X=w*a,Y=t-10;S(x,[X,Y,X-2,Y-h*.09*s],'#3a2a2a',4);O(x,X-6,Y-h*.13*s,w*.085*s,h*.05*s,G[1]);O(x,X-10,Y-h*.145*s,w*.06*s,h*.033*s,G[2]);O(x,X-13,Y-h*.155*s,w*.03*s,h*.015*s,G[3])}};
SH.anchor=(x,c,w,h)=>{const M=w/2,I=['#1c1626','#3a3550','#5d5878','#8a86a6','#c4c2d8','#fff0c2'];C(x,M,h*.09,h*.06,I[1],10);C(x,M-1,h*.088,h*.06,I[3],4);B(x,[M-9,h*.15,M+9,h*.15,M+12,h*.86,M-12,h*.86],I);B(x,[M-w*.27,h*.21,M+w*.27,h*.21,M+w*.27,h*.265,M-w*.27,h*.265],['#1c1626','#4a2f28','#7a4a34','#a86c42','#d9a066','#ffe0a8']);
 x.save();C(x,M,h*.56,w*.36,I[1],25,h*.34,.12*Math.PI,.88*Math.PI);C(x,M-1,h*.555,w*.355,I[2],16,h*.335,.13*Math.PI,.87*Math.PI);C(x,M-2,h*.548,w*.35,I[4],4,h*.33,.3*Math.PI,.86*Math.PI);x.restore();for(const s of[-1,1]){const X=M+s*w*.35;B(x,[X-s*w*.1,h*.7,X+s*w*.02,h*.52,X+s*w*.13,h*.74,X+s*w*.02,h*.8],I)}P(x,[M-14,h*.86,M+14,h*.86,M,h*.985],I[2]);P(x,[M-14,h*.86,M,h*.86,M,h*.985],I[4]);
 S(x,[M-w*.3,h*.86,M,h*.975,M+w*.3,h*.86],'#ff7421',4);S(x,[M-w*.18,h*.92,M,h*.98,M+w*.18,h*.92],'#ffd96e',2)};
SH.ship=(x,c,w,h)=>{B(x,[w*.03,h*.62,w*.16,h*.66,w*.78,h*.66,w*.98,h*.5,w*.86,h*.86,w*.76,h*.95,w*.16,h*.95,w*.07,h*.82],c,7);S(x,[w*.05,h*.7,w*.8,h*.73,w*.95,h*.57],c[5],3);S(x,[w*.09,h*.81,w*.86,h*.82],c[1],2);for(let i=0;i<9;i++)O(x,w*(.18+i*.065),h*.765,4,4,c[6]);S(x,[w*.93,h*.53,w*1,h*.42],c[3],5);
 for(const[a,k]of[[.24,.82],[.48,1],[.71,.86]]){const X=w*a,H=h*.6*k;S(x,[X,h*.66,X,h*.66-H],c[2],6);for(let j=0;j<3;j++){const y=h*.63-H*(.06+j*.31),q=H*.27,l=w*(.1-j*.016);x.fillStyle=c[4];x.beginPath();x.moveTo(X-l*.8,y-q);x.lineTo(X+l*.7,y-q);x.quadraticCurveTo(X+l*1.75,y-q*.5,X+l*.8,y);x.lineTo(X-l,y);x.quadraticCurveTo(X-l*.1,y-q*.5,X-l*.8,y-q);x.fill();x.fillStyle=c[6];x.beginPath();x.moveTo(X+l*.1,y-q);x.lineTo(X+l*.7,y-q);x.quadraticCurveTo(X+l*1.7,y-q*.5,X+l*.8,y);x.lineTo(X+l*.3,y);x.quadraticCurveTo(X+l*1.1,y-q*.5,X+l*.1,y-q);x.fill()}P(x,[X,h*.66-H-2,X+w*.06,h*.66-H-10,X,h*.66-H-16],c[5])}};
SH.sword=(x,c,w,h)=>{const m=h/2;P(x,[w*.13,m-h*.3,w*.9,m-h*.24,w*.995,m,w*.9,m+h*.24,w*.13,m+h*.3],c[2]);P(x,[w*.13,m-h*.22,w*.9,m-h*.17,w*.98,m,w*.9,m+h*.12,w*.13,m+h*.16],c[4]);P(x,[w*.13,m-h*.12,w*.92,m-h*.07,w*.96,m,w*.13,m+h*.03],c[6]);P(x,[w*.105,m-h*.46,w*.14,m-h*.46,w*.15,m+h*.46,w*.115,m+h*.46],c[1]);P(x,[w*.108,m-h*.42,w*.122,m-h*.42,w*.13,m+h*.4,w*.12,m+h*.4],c[3]);P(x,[0,m-h*.1,w*.11,m-h*.1,w*.11,m+h*.1,0,m+h*.1],'#3a2030');P(x,[0,m-h*.08,w*.11,m-h*.08,w*.11,m-h*.02,0,m-h*.02],'#7a4a4a')};
SH.sunhoop=(x,c,w,h)=>{const M=w/2,N=h/2,r=Math.min(w,h);for(let i=0;i<16;i++){const a=i*TAU/16;P(x,[M+Math.cos(a-.07)*r*.2,N+Math.sin(a-.07)*r*.2,M+Math.cos(a)*r*(i&1?.4:.49),N+Math.sin(a)*r*(i&1?.4:.49),M+Math.cos(a+.07)*r*.2,N+Math.sin(a+.07)*r*.2],i&1?'#ffe9a0':'#fff8dc')}C(x,M,N,r*.37,'#1d2740',20);C(x,M,N,r*.375,'#52688c',12);C(x,M-1,N-1,r*.385,c[5],4);for(let i=0;i<12;i++){const a=i*TAU/12+.1;O(x,M+Math.cos(a)*r*.37,N+Math.sin(a)*r*.37,3,3,c[6])}O(x,M,N,r*.27,r*.27,'#ffc94a');O(x,M,N,r*.24,r*.24,'#ffe88a');O(x,M-3,N-3,r*.18,r*.18,'#ffffff')};
SH.bell=(x,c,w,h)=>{const G=['#3a1a14','#7a4418','#b8742a','#e2a63e','#ffd772','#fff4c0'],M=w/2;B(x,[M-w*.4,h*.03,M+w*.4,h*.03,M+w*.34,h*.15,M-w*.34,h*.15],['#1c1626','#3f2a2c','#6b4638','#94674a','#c69a6c']);O(x,M,h*.86,w*.1,h*.085,G[1]);O(x,M-3,h*.85,w*.07,h*.06,G[3]);x.fillStyle=G[2];x.beginPath();x.moveTo(M-w*.2,h*.17);x.quadraticCurveTo(M,h*.1,M+w*.2,h*.17);x.bezierCurveTo(M+w*.3,h*.4,M+w*.26,h*.62,M+w*.46,h*.8);x.lineTo(M-w*.46,h*.8);x.bezierCurveTo(M-w*.26,h*.62,M-w*.3,h*.4,M-w*.2,h*.17);x.fill();
 x.save();x.clip();P(x,[M-w*.5,0,M-w*.04,0,M-w*.12,h*.85,M-w*.5,h*.85],G[3]);P(x,[M-w*.17,h*.1,M-w*.08,h*.1,M-w*.2,h*.85,M-w*.36,h*.85],G[4]);P(x,[M+w*.22,h*.1,M+w*.5,h*.1,M+w*.5,h*.85,M+w*.26,h*.85],G[1]);x.restore();for(const[y,q]of[[.3,.245],[.62,.3]]){S(x,[M-w*q,h*y,M+w*q,h*y],G[1],7);S(x,[M-w*q,h*y-2,M+w*q*.7,h*y-2],G[5],2)}O(x,M,h*.8,w*.46,h*.045,G[1]);O(x,M,h*.795,w*.42,h*.03,c[4]);C(x,M,h*.79,w*.45,G[5],3,h*.04,Math.PI*.9,Math.PI*1.5)};
SH.wheel=(x,c,w,h)=>{const M=w/2,N=h/2,r=Math.min(w,h)/2,W=['#231c3a','#4b4a72','#7d86b0','#b5c8e6','#e6f6ff','#ffffff'];for(let i=0;i<8;i++){const a=i*TAU/8,q=(k,d)=>[M+Math.cos(a)*r*k-Math.sin(a)*d,N+Math.sin(a)*r*k+Math.cos(a)*d];T3(x,q(.1,0).concat(q(.92,0)),W,13);const e=q(.93,0);O(x,e[0],e[1],9,9,W[2]);O(x,e[0]-2,e[1]-2,5,5,W[4])}C(x,M,N,r*.62,W[1],24);C(x,M,N,r*.625,W[3],15);C(x,M,N,r*.655,W[5],4);C(x,M,N,r*.565,c[3],3);
 for(let i=0;i<16;i++){const a=(i+.5)*TAU/16,X=M+Math.cos(a)*r*.7,Y=N+Math.sin(a)*r*.7;C(x,X,Y+5,4,W[1],3);S(x,[X,Y+9,X,Y+24,X+5,Y+24],i&1?W[2]:c[4],3);S(x,[X,Y+19,X+4,Y+19],i&1?W[2]:c[4],2)}O(x,M,N,r*.17,r*.17,W[1]);O(x,M,N,r*.13,r*.13,c[4]);O(x,M-3,N-3,r*.07,r*.07,'#fff')};
SH.cage=(x,c,w,h)=>{const M=w/2,I=['#1c1626','#3b3650','#646080','#9a96b2','#d8d2c4'],link=(X,Y,a,k)=>{x.save();x.translate(X,Y);x.rotate(a);C(x,0,0,9,I[0],k?7:9,k?3:6);C(x,0,-1,9,k?I[3]:I[2],k?4:5,k?3:6);if(!k)C(x,-1,-2,9,I[4],1.6,6,Math.PI,Math.PI*1.7);x.restore()};for(const b of[0,1])for(let i=0;i<4;i++){const s=[-1,-.42,.42,1][i]*(b?1:.72),y0=b?h*.98:h*.86;let px=0,py=0,k=0,X0=M,Y0=h*.1;for(let u=.05;u<1;u+=.002){const X=M+s*w*.47*Math.pow(u,.62),Y=h*.1+(y0-h*.1)*Math.pow(u,1.25);if(!px||Math.hypot(X-px,Y-py)>13){if(px)link((X+px)/2,(Y+py)/2,Math.atan2(Y-py,X-px),k++&1);px=X;py=Y}}}C(x,M,h*.09,h*.055,'#7a2a10',15);C(x,M,h*.09,h*.055,'#ff9a34',9);C(x,M,h*.09,h*.055,'#fff8dc',4)};
SH.avalanche=(x,c,w,h)=>{const W=['#12305a','#2a5f9c','#5fa3d8','#9fd6f4','#dff6ff','#ffffff'];x.fillStyle=W[1];x.beginPath();x.moveTo(0,h);x.bezierCurveTo(w*.2,h*.75,w*.3,h*.2,w*.62,h*.08);x.bezierCurveTo(w*.85,0,w*1.02,h*.2,w*.97,h*.5);x.bezierCurveTo(w*.9,h*.3,w*.76,h*.3,w*.74,h*.55);x.bezierCurveTo(w*.74,h*.8,w*.85,h*.95,w*.95,h);x.fill();x.save();x.clip();x.fillStyle=W[3];x.beginPath();x.moveTo(-9,h*1.05);x.bezierCurveTo(w*.2,h*.7,w*.32,h*.24,w*.6,h*.12);x.bezierCurveTo(w*.85,h*.04,w*.96,h*.2,w*.95,h*.32);x.bezierCurveTo(w*.86,h*.16,w*.66,h*.2,w*.6,h*.52);x.bezierCurveTo(w*.56,h*.8,w*.62,h,w*.6,h*1.05);x.fill();x.restore();for(let i=0;i<30;i++){const u=rnd(i),X=w*(.06+u*.86),Y=h*(1-.86*Math.sin(Math.min(1,u*1.12)*1.5))+rnd(i+50)*h*.2,r=6+rnd(i+90)*15;O(x,X,Y,r*1.2,r,W[4]);O(x,X-3,Y-3,r*.8,r*.6,W[5])}for(let i=0;i<11;i++){const X=w*(.3+rnd(i+7)*.55),Y=h*(.45+rnd(i+17)*.5),r=8+rnd(i+27)*13;B(x,[X,Y-r,X+r,Y-r*.2,X+r*.6,Y+r*.8,X-r*.5,Y+r*.7,X-r,Y-r*.1],['',W[1],W[2],W[3],W[5]],3)}};
SH.firewave=(x,c,w,h)=>{const back=(k,m)=>{x.fillStyle=c[k];x.beginPath();x.moveTo(0,h);for(let i=0;i<11;i++){const u=i/10,X=w*(.02+u*.6),H=h*(.12+.72*Math.pow(u,.8))*m,t=h*(.13+.05*(i%3))*m;x.quadraticCurveTo(X+w*.005,h-H*.9,X+w*.05*m,h-H-t);x.quadraticCurveTo(X+w*.03,h-H*.95,X+w*.06,h-H*.92)}x.lineTo(w*.7,h);x.fill()},curl=(k,a)=>{x.fillStyle=c[k];x.beginPath();x.moveTo(w*(.2+a*.5),h);x.bezierCurveTo(w*(.32+a*.5),h*.7,w*(.36+a*.5),h*(.2+a*.4),w*(.64+a*.1),h*(.07+a*.5));x.bezierCurveTo(w*(.84-a*.05),h*(.0+a*.42),w*(1-a*.2),h*(.14+a*.4),w*(.98-a*.22),h*(.42+a*.1));x.bezierCurveTo(w*(.92-a*.18),h*(.26+a*.35),w*(.8-a*.05),h*(.27+a*.38),w*(.77-a*.03),h*(.55+a*.1));x.bezierCurveTo(w*(.76-a*.04),h*.8,w*(.84-a*.08),h*.94,w*(.93-a*.12),h);x.fill()};back(1,1);back(2,.86);curl(2,0);back(3,.68);curl(3,.1);curl(4,.2);back(4,.46);curl(5,.32);curl(6,.45);
 for(const[a,b,k]of[[.7,.1,5],[.83,.13,4],[.93,.27,5],[.6,.16,6],[.5,.3,5]])P(x,[w*a-9,h*b+9,w*a+16,h*b-22,w*a+13,h*b+12],c[k])};
SH.storm=(x,c,w,h)=>{const K=['#0d1030','#1c2358','#33408c','#5a6cc4','#a9baf4','#e2eaff'],b=[[.5,.42,.25],[.28,.46,.17],[.72,.46,.18],[.4,.27,.18],[.62,.28,.16],[.18,.55,.11],[.83,.56,.11],[.36,.6,.17],[.6,.62,.18],[.5,.18,.11]];for(const[k,s,o]of[[1,1.06,0],[2,.92,.016],[3,.68,.045],[4,.4,.075],[5,.18,.095]])for(const v of b){if(k>3&&v[1]>.5)continue;O(x,w*(v[0]-o),h*(v[1]-o),w*v[2]*s,h*v[2]*s*.86,K[k])}const Z=(p,k)=>{S(x,p,'#b8f05a',k*2.4);S(x,p,'#ffffff',k)};Z([w*.4,h*.34,w*.52,h*.46,w*.42,h*.52,w*.56,h*.66],3);Z([w*.62,h*.3,w*.7,h*.42,w*.62,h*.48],2);Z([w*.5,h*.68,w*.42,h*.8,w*.54,h*.84,w*.47,h*.98],4);Z([w*.7,h*.64,w*.66,h*.76,w*.74,h*.8,w*.69,h*.9],2);for(let i=0;i<9;i++){const a=i*TAU/9+.3,X=w/2+Math.cos(a)*w*.44,Y=h*.45+Math.sin(a)*h*.2;if(i&1){P(x,[X-4,Y-6,X+4,Y-6,X+3,Y+5,X-3,Y+5],'#c08e58')}else{P(x,[X-4,Y-3,X-2,Y-9,X+2,Y-9,X+4,Y-3,X+4,Y+8,X-4,Y+8],c[4]);P(x,[X-3,Y,X,Y,X,Y+6,X-3,Y+6],'#fff')}}};
SH.power=(x,c,w,h)=>{const M=w/2,N=h/2,r=Math.min(w,h)*.4,q=13;for(let y=0;y<h;y+=q)for(let X=0;X<w;X+=q){const dx=X+q/2-M,dy=y+q/2-N,d=Math.hypot(dx,dy),gap=Math.abs(Math.atan2(dx,-dy))<.42,ring=Math.abs(d-r)<19&&!gap,bar=Math.abs(dx)<14&&dy<-r*.18&&dy>-r*1.22;if(ring||bar){const e=ring?Math.abs(d-r)<10:Math.abs(dx)<9;x.fillStyle=c[e?4:2];x.fillRect(X,y,q-1,q-1);x.fillStyle=c[e?6:4];x.fillRect(X+2,y+2,q-7,q-7)}else if(Math.abs(d-r)<42&&rnd(X*3+y)>.9){x.fillStyle=c[3];x.fillRect(X+2,y+2,4,4)}}};
SH.table=(x,c,w,h)=>{const y=h*.55;for(let i=0;i<34;i++){const X=w*(i+.5)/34,H=h*(.1+.17*rnd(i));P(x,[X-7,y+h*.18,X-3,y+h*.18+H*.5,X+1,y+h*.18+H,X+7,y+h*.18],i&1?c[2]:c[3])}for(let i=0;i<6;i++){const X=w*(.06+i*.176);B(x,[X-7,y,X+7,y,X+5,h*.97,X-5,h*.97],c,4)}B(x,[0,y,w,y,w,y+h*.16,0,y+h*.16],c,4);S(x,[2,y+2,w-2,y+2],c[6],3);S(x,[4,y+h*.1,w-4,y+h*.1],c[1],2);
 for(let i=0;i<9;i++){const X=w*(.06+i*.11),Y=y-2;x.fillStyle='#8a3a1c';x.beginPath();x.arc(X,Y-13,17,0,Math.PI);x.fill();x.fillStyle='#d9803c';x.beginPath();x.arc(X-2,Y-13,13,.3,Math.PI);x.fill();O(x,X,Y-13,18,5,'#ffcf8a');O(x,X,Y-13,14,3.5,c[5]);for(let k=0;k<3;k++)S(x,[X-7+k*7,Y-20,X-10+k*7,Y-32,X-5+k*7,Y-42-k*4,X-8+k*7,Y-54],k===1?'#fff8dc':c[4],3)}};
SH.kite=(x,c,w,h)=>{const M=w/2,R=['#4a1424','#8f2230','#d2402f','#f2704a','#ffb08a'];for(let i=0;i<13;i++){const a=-1+i/6,X=M+a*w*.47,Y=h*(.97-Math.abs(a)*.12);S(x,[M+a*8,h*.62,M+a*w*.2,h*.78,X,Y],'#ffffff',1.6);P(x,[X-4,Y-7,X+4,Y-7,X,Y+7],c[5])}P(x,[M,h*.02,M+w*.36,h*.27,M,h*.68,M-w*.36,h*.27],R[1]);P(x,[M,h*.02,M+w*.36,h*.27,M,h*.27],R[2]);P(x,[M,h*.02,M,h*.27,M-w*.36,h*.27],R[3]);P(x,[M,h*.27,M,h*.68,M-w*.36,h*.27],R[2]);P(x,[M-w*.05,h*.08,M-w*.05,h*.24,M-w*.27,h*.24],R[4]);S(x,[M,h*.03,M,h*.67],'#fff3dc',5);S(x,[M-w*.35,h*.27,M+w*.35,h*.27],'#fff3dc',5);S(x,[M,h*.02,M+w*.36,h*.27,M,h*.68,M-w*.36,h*.27,M,h*.02],c[4],4)};
SH.skyring=(x,c,w,h)=>{const K=['#1b1748','#352f86','#5a57c0','#8f93e8','#d6dcff'];O(x,w/2,h/2,w*.23,h*.2,c[4]);O(x,w/2,h/2,w*.19,h*.15,'#ffffff');for(const[i,s]of[[0,1],[1,.93],[2,.84],[3,.72],[4,.6]])for(let j=0;j<22;j++){const a=j*TAU/22+i*.7,q=.36+.045*Math.sin(j*2.1+i),X=w/2+Math.cos(a)*w*q,Y=h/2+Math.sin(a)*h*q-(i*h*.012),r=w*(.1-i*.018)*(.8+.4*rnd(j+i*30));if(i>1&&Math.sin(a)>.55)continue;O(x,X,Y,r*s,r*s*.72,K[i])}for(let i=0;i<5;i++){const a=.5+i*1.25,X=w/2+Math.cos(a)*w*.33,Y=h/2+Math.sin(a)*h*.33;S(x,[X-14,Y-6,X,Y+3,X-4,Y+8,X+15,Y+13],c[5],2.4)}};
SH.paper=(x,c,w,h)=>{const M=w/2,N=h/2;C(x,M,N+7,w*.4,c[2],h*.21,h*.33);C(x,M,N,w*.4,'#cfc6e6',h*.2,h*.33);C(x,M,N-1,w*.4,'#fffaf0',h*.155,h*.33);for(let i=0;i<30;i++){const a=i*TAU/30,X=M+Math.cos(a)*w*.4,Y=N+Math.sin(a)*h*.33,q=5+4*rnd(i);x.save();x.translate(X,Y);x.rotate(a+1.57);S(x,[-q,-6+3*rnd(i+4),0,-2,q*.8,-7],c[1],4);S(x,[-q*.4,2,q*.5,6*rnd(i+9)],c[3],4);x.restore()}C(x,M,N-h*.015,w*.455,c[5],3,h*.4)};
SH.bellring=(x,c,w,h)=>{const G=['#3a1a14','#8a5320','#c98d34','#ffcf66','#fff4c0'],M=w/2,N=h/2,b=(X,Y,a,k)=>{x.save();x.translate(X,Y);x.rotate(a);x.scale(k,k);P(x,[-4,-12,4,-12,8,3,12,9,-12,9,-8,3],G[1]);P(x,[-3,-11,2,-11,4,3,6,8,-10,8,-7,3],G[2]);P(x,[-2,-10,0,-10,0,7,-7,7],G[3]);O(x,0,12,3,3,G[4]);x.restore()};C(x,M,N,w*.43,'#2a2035',5);C(x,M,N,w*.43,c[4],2);C(x,M,N,w*.3,c[2],2);for(let i=0;i<14;i++){const a=(i+.5)*TAU/14;b(M+Math.cos(a)*w*.33,N+Math.sin(a)*h*.33,a+1.57,1)}for(let i=0;i<20;i++){const a=i*TAU/20;b(M+Math.cos(a)*w*.42,N+Math.sin(a)*h*.42,a+1.57,1.35)}};
SH.seal=(x,c,w,h)=>{const M=w/2,N=h/2,r=Math.min(w,h)/2;C(x,M,N,r*.74,c[2],13);C(x,M,N,r*.74,c[5],4);C(x,M,N,r*.6,c[4],4);for(let k=0;k<3;k++)for(let i=0;i<9;i++){const a=i*TAU/9+k*.2,b=a+[2.09,2.62,1.5][k],q=r*[.7,.58,.58][k];S(x,[M+Math.cos(a)*q,N+Math.sin(a)*q,M+Math.cos(b)*q,N+Math.sin(b)*q],[c[4],c[3],c[5]][k],[3.4,2.6,2][k])}O(x,M,N,r*.15,r*.15,c[6]);O(x,M,N,r*.09,r*.09,c[3]);for(let i=0;i<6;i++){const a=i*TAU/6+.5;x.save();x.translate(M+Math.cos(a)*r*.76,N+Math.sin(a)*r*.76);x.rotate(a);P(x,[-8,0,6,-7,30,-5,46,0,30,5,6,7],'#8a5320');P(x,[-6,0,6,-6,30,-4,40,-1,6,0],'#ffd772');P(x,[-10,0,2,-4,2,4],'#fff4c0');x.restore()}};
SH.hand=(x,c,w,h)=>{B(x,[w*.3,h*.98,w*.24,h*.62,w*.06,h*.5,w*.02,h*.38,w*.12,h*.36,w*.3,h*.46,w*.27,h*.14,w*.36,h*.08,w*.43,h*.15,w*.46,h*.42,w*.48,h*.05,w*.58,h*.02,w*.64,h*.08,w*.62,h*.42,w*.7,h*.1,w*.79,h*.1,w*.82,h*.17,w*.76,h*.46,w*.87,h*.26,w*.95,h*.28,w*.96,h*.36,w*.84,h*.66,w*.76,h*.98],c,8);S(x,[w*.32,h*.62,w*.52,h*.7,w*.72,h*.6],c[1],4)};
SH.hammer=(x,c,w,h)=>{T3(x,[w/2,h*.02,w/2,h*.66],['','#4a2f28','#7a4a34','#a86c42','#d9a066','#ffe0a8'],20);B(x,[w*.08,h*.58,w*.92,h*.58,w*.98,h*.68,w*.98,h*.9,w*.92,h*.99,w*.08,h*.99,w*.02,h*.9,w*.02,h*.68],c,9);S(x,[w*.2,h*.6,w*.2,h*.97],c[1],5);S(x,[w*.8,h*.6,w*.8,h*.97],c[1],5);S(x,[w*.06,h*.63,w*.9,h*.63],c[6],4)};
SH.tree=(x,c,w,h)=>{T3(x,[w*.5,h*.99,w*.48,h*.45],['','#3a2a2a','#5f4236','#8a6248','#b98c62','#e6c890'],26);S(x,[w*.49,h*.62,w*.28,h*.4],'#5f4236',11);S(x,[w*.49,h*.58,w*.72,h*.38],'#5f4236',11);for(const[k,s]of[[1,1],[2,.86],[3,.66],[5,.34]])for(let i=0;i<11;i++){const a=i*TAU/11;O(x,w*.5+Math.cos(a)*w*.27*s-(1-s)*w*.1,h*.3+Math.sin(a)*h*.15*s-(1-s)*h*.07,w*.17*s,h*.11*s,c[k])}};
SH.crystal=(x,c,w,h)=>{for(const[a,b,k,s]of[[.2,.42,.09,-.12],[.8,.38,.09,.12],[.34,.2,.11,-.05],[.66,.24,.11,.06],[.5,.02,.14,0]]){const X=w*a,Y=h*b,q=w*k,l=w*s;P(x,[X+l,Y,X+l+q,Y+q*1.6,w*(.5+(a-.5)*.7)+q,h,w*(.5+(a-.5)*.7)-q,h,X+l-q,Y+q*1.4],c[2]);P(x,[X+l,Y,X+l+q*.2,Y+q*1.8,w*(.5+(a-.5)*.7)+q*.1,h,w*(.5+(a-.5)*.7)-q,h,X+l-q,Y+q*1.4],c[4]);P(x,[X+l,Y,X+l-q*.4,Y+q*1.8,w*(.5+(a-.5)*.7)-q*.6,h,w*(.5+(a-.5)*.7)-q,h,X+l-q,Y+q*1.4],c[6])}};
SH.star=(x,c,w,h)=>{const M=w/2,N=h/2;for(const[k,q]of[[2,1],[4,.74],[6,.42]]){const p=[];for(let i=0;i<16;i++){const a=i*TAU/16-Math.PI/2,r=(i%2?.17:i%4?.32:.49)*q;p.push(M+Math.cos(a)*w*r,N+Math.sin(a)*h*r)}P(x,p,c[k])}};
SH.lantern=(x,c,w,h)=>{const M=w/2;C(x,M,h*.09,h*.06,'#8a5320',7);P(x,[M-w*.18,h*.24,M,h*.13,M+w*.18,h*.24],'#c98d34');B(x,[M-w*.3,h*.24,M+w*.3,h*.24,M+w*.38,h*.36,M-w*.38,h*.36],['','#5a3216','#a8702a','#dba044','#ffe08a']);P(x,[M-w*.33,h*.36,M+w*.33,h*.36,M+w*.28,h*.84,M-w*.28,h*.84],c[1]);O(x,M,h*.62,w*.24,h*.2,c[3]);O(x,M,h*.64,w*.16,h*.15,c[5]);O(x,M,h*.66,w*.08,h*.09,c[6]);for(const s of[-.31,0,.31])S(x,[M+w*s,h*.36,M+w*s*.88,h*.84],'#8a5320',6);B(x,[M-w*.34,h*.84,M+w*.34,h*.84,M+w*.28,h*.95,M-w*.28,h*.95],['','#5a3216','#a8702a','#dba044','#ffe08a'])};
SH.arrow=(x,c,w,h)=>{const m=h/2;S(x,[w*.06,m,w*.8,m],c[2],h*.16);S(x,[w*.06,m-h*.03,w*.8,m-h*.03],c[5],h*.06);B(x,[w*.74,m-h*.36,w*.99,m,w*.74,m+h*.36,w*.8,m],c,4);for(const s of[-1,1])P(x,[w*.02,m+s*h*.4,w*.16,m+s*h*.4,w*.26,m,w*.12,m],s<0?c[5]:c[3])};
SH.drop=(x,c,w,h)=>{const q=(k,s,d)=>{x.fillStyle=c[k];x.beginPath();x.moveTo(w/2-d,h*.5-h*.48*s);x.bezierCurveTo(w*.5+w*.12*s,h*.32,w*.5+w*.42*s,h*.45,w*.5+w*.4*s-d,h*.68);x.bezierCurveTo(w*.5+w*.36*s,h*(.7+.3*s),w*.5-w*.36*s,h*(.7+.3*s),w*.5-w*.4*s-d,h*.68);x.bezierCurveTo(w*.5-w*.42*s,h*.45,w*.5-w*.12*s,h*.32,w/2-d,h*.5-h*.48*s);x.fill()};q(2,1,0);q(3,.8,3);q(5,.42,9)};
SH.gate=(x,c,w,h)=>{B(x,[0,h*.05,w*.96,0,w,h*.98,0,h],c,8);for(let i=1;i<4;i++)S(x,[0,h*i/4+3,w*.97,h*i/4-1],c[1],5);for(let i=0;i<4;i++)O(x,w*.86,h*(.13+i*.245),6,6,c[6])};
SH.moon=(x,c,w,h)=>{O(x,w*.5,h*.5,w*.46,h*.46,c[2]);O(x,w*.48,h*.49,w*.43,h*.43,c[4]);O(x,w*.44,h*.46,w*.36,h*.37,c[6]);x.globalCompositeOperation='destination-out';O(x,w*.7,h*.38,w*.38,h*.38,'#000');x.globalCompositeOperation='source-over'};
SH.gear=(x,c,w,h)=>{const M=w/2,N=h/2,r=Math.min(w,h)/2,p=[];for(let i=0;i<48;i++){const a=i*TAU/48,q=(i%4<2?.96:.78)*r;p.push(M+Math.cos(a)*q,N+Math.sin(a)*q)}B(x,p,c,7);C(x,M,N,r*.55,c[1],5);C(x,M,N,r*.53,c[5],2);x.globalCompositeOperation='destination-out';O(x,M,N,r*.24,r*.24,'#000');x.globalCompositeOperation='source-over';C(x,M,N,r*.27,c[1],6)};

// ---------- pictures: the painting if it is there, else the drawn shape
const url=n=>V&&V.url?V.url(n):(window.HZ_FILES&&window.HZ_FILES[n])||'a/'+n;
const listed=id=>{const L=window.HZ_ULTPICS,A=window.HZ_ART&&window.HZ_ART.pics&&window.HZ_ART.pics.ul;return!!(L&&L.includes(id)||A&&A.includes(id))};
function wrapPic(im,real){const o={im,w:im.width,h:im.height,real:!!real,s:{}};return o}
function drawn(e,F){const w=e.w||240,h=e.h||280,im=mk(w+24,h+24),x=im.getContext('2d');x.translate(12,12);try{(SH[e.shape]||SH.orb)(x,pal(F),w,h)}catch(q){console.error('ult shape',e.shape,q)}x.setTransform(1,0,0,1,0,0);return wrapPic(finish(im,pal(F),10))}
function pic(id,F){let o=PIC[id];if(o)return o;const e=E[id];return PIC[id]=drawn(e,e.col||F)}
// one colour over the whole picture (white at the blow), and a small copy for the many
function white(p){if(p.white)return p.white;const c=mk(p.w,p.h),x=c.getContext('2d');x.drawImage(p.im,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#fffaf0';x.fillRect(0,0,p.w,p.h);return p.white=c}
function small(p,k){const n='s'+k;if(p.s[n])return p.s[n];const c=mk(p.w*k,p.h*k),x=c.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(p.im,0,0,c.width,c.height);return p.s[n]=wrapPic(c,p.real)}
function need(ids){const J=[];for(const id of ids){const e=E[id];if(!e||PIC[id]&&PIC[id].real)continue;if(!listed(id))continue;J.push(new Promise(r=>{const i=new Image();i.onload=()=>{const d=i.decode?i.decode().catch(()=>0):Promise.resolve();d.then(()=>{PIC[id]=wrapPic(i,true);r(1)})};i.onerror=()=>r(0);i.src=url(e.pic||'ul_'+id+'.webp')}))}return Promise.all(J)}
// everything that a fight needs is made before it begins: shape, white copy, rest on the ground
const TODO=[];let busy=0;function step(){const f=TODO.shift();if(f)try{f()}catch(x){console.error(x)}if(TODO.length)setTimeout(step,45);else busy=0}
function warm(list){TODO.length=0;for(const h of list){const e=E[h.id];if(!e)continue;const F=e.col||h.F,own=e.draw||e.floor;if(!own){TODO.push(()=>pic(h.id,F),()=>white(pic(h.id,F)));if(e.move==='rain'||e.move==='gather')TODO.push(()=>small(pic(h.id,F),e.k||(e.move==='rain'?.3:.24)))}else if(e.warm)TODO.push(e.warm);if(e.rest!=='none')TODO.push(()=>rest(e.rest||'crack',F,!!e.lane));if(e.frost)TODO.push(field)}if(!busy&&TODO.length){busy=1;setTimeout(step,60)}}
function free(){TODO.length=0;for(const k in PIC)delete PIC[k];for(const k in REST)delete REST[k];HALO={}}

// ---------- the glow that stays on the ground
const vn=(x,y,s)=>{const X=Math.floor(x),Y=Math.floor(y),a=x-X,b=y-Y,h=(i,j)=>rnd(i*57+j*131+s*17),u=a*a*(3-2*a),v=b*b*(3-2*b);return mix(mix(h(X,Y),h(X+1,Y),u),mix(h(X,Y+1),h(X+1,Y+1),u),v)};
function rest(kind,F,lane){const n=kind+F+(lane?1:0);if(REST[n])return REST[n];const w=lane?560:330,h=lane?104:216,c=mk(w,h),x=c.getContext('2d'),d=x.createImageData(w,h),a=d.data,C7=pal(F).map(rgb),put=(i,q,al)=>{a[i]=q[0];a[i+1]=q[1];a[i+2]=q[2];a[i+3]=al},sn=[[118,160,206],[186,220,242],[238,250,255]];
 for(let y=0;y<h;y++)for(let X=0;X<w;X++){const i=(y*w+X)*4,dx=(X-w/2)/(w/2),dy=(y-h/2)/(h/2),d0=lane?Math.hypot(dy,Math.max(0,Math.abs(dx)-.35)/.65):Math.hypot(dx,dy),n1=vn(X/22,y/15,1),n2=vn(X/7,y/5,2),r=d0+(n1-.5)*.34;if(r>1)continue;const chk=(X+y)&1;
  if(kind==='crack'){const an=Math.atan2(dy,dx),q=Math.abs(vn(X/26+n2*.3,y/18,5)-.5),s=Math.abs(vn(Math.cos(an)*5+9,Math.sin(an)*5+9,7)-.5);const k=Math.min(q*1.1,lane?1:s*.9+.012),e=.052*(1.15-r);if(k<e*.42)put(i,C7[6],255);else if(k<e)put(i,C7[5],235);else if(k<e*1.7)put(i,C7[3],190);else if(r<.86)put(i,C7[0],r<.5||chk?120:60)}
  else if(kind==='fire'){if(n2>.68&&r<.85)put(i,C7[n2>.8?6:5],255);else if(n1+n2*.4>.72+r*.2)put(i,C7[4],220);else if(n1>.44&&r<.9)put(i,C7[2],chk||r<.5?190:110);else put(i,C7[0],r<.75?170:90)}
  else if(kind==='ice'){const q=Math.abs(vn(X/19,y/13,3)-vn(X/13,y/19,4));if(q<.018)put(i,C7[6],240);else if(q<.05)put(i,C7[5],200);else if(r<.92||chk)put(i,C7[n1>.5?4:3],r<.6?150:95)}
  else if(kind==='snow'){const q=vn(X/16,y/9,3)-(dy*.18);put(i,sn[q>.58?2:q>.4?1:0],r<.8?255:chk?255:0)}
  else if(kind==='ink'){if(r>.8&&n2<.45)continue;const q=n1+n2*.3;put(i,q>.95?C7[5]:q>.86?C7[3]:C7[r<.7?0:1],r<.86?225:160)}
  else if(kind==='water'){const q=(d0*9+n1*2)%1;if(q<.12)put(i,C7[6],210);else if(q<.3)put(i,C7[5],140);else if(chk||r<.6)put(i,C7[3],90)}
  else{const q=(d0*7+n1*.8)%1;if(q<.1)put(i,C7[6],230);else if(q<.2)put(i,C7[5],170);else if(n2>.84)put(i,C7[6],220);else if(r<.8||chk)put(i,C7[4],r<.5?120:70)}}
 x.putImageData(d,0,0);return REST[n]=c}
// the white field of the last winter
function field(){if(REST.field)return REST.field;const w=1100,h=250,c=mk(w,h),x=c.getContext('2d'),d=x.createImageData(w,h),a=d.data,K=[[168,204,232],[206,228,244],[236,247,254],[255,255,255]];for(let y=0;y<h;y++)for(let X=0;X<w;X++){const dx=(X-w/2)/(w/2),dy=(y-h/2)/(h/2),n1=vn(X/30,y/13,1),r=Math.hypot(dx,dy)+(n1-.5)*.22;if(r>1||r>.9&&(X+y)&1)continue;const i=(y*w+X)*4,q=Math.abs(vn(X/34,y/15,3)-vn(X/21,y/24,4)),n=vn(X/50,y/9,6),k=q<.012?0:q<.03?1:n>.62?3:n>.3?2:1,v=K[k];a[i]=v[0];a[i+1]=v[1];a[i+2]=v[2];a[i+3]=k?225:255}x.putImageData(d,0,0);return REST.field=c}
let HALO={};
function halo(F){if(HALO[F])return HALO[F];const c=mk(96,96),x=c.getContext('2d'),q=pal(F);for(let i=0;i<8;i++){x.fillStyle=rgba(q[i<4?2:i<6?3:4],.11);x.beginPath();x.arc(48,48,48-i*5.6,0,TAU);x.fill()}return HALO[F]=c}
function sky(F){const n='sky'+F;if(HALO[n])return HALO[n];const c=mk(4,48),x=c.getContext('2d'),q=rgb(pal(F)[1]),z=[8,6,26];for(let i=0;i<48;i++){const k=Math.max(0,1-i/26),m=q.map((v,j)=>Math.round(mix(z[j],v,k*.95)));x.fillStyle=`rgb(${m.join(',')})`;x.fillRect(0,i,4,1)}return HALO[n]=c}

// ---------- drawing into the layers of game dots
function im(c,p,X,Y,o){o=o||{};const a=o.a==null?1:o.a;if(a<=.02)return;const ax=(o.ax==null?.5:o.ax)*p.w,ay=(o.ay==null?.5:o.ay)*p.h,s=o.s||1,sx=s*(o.kx||1)*(o.flip?-1:1),sy=s*(o.ky||1),r=o.r||0,src=o.white?white(p):p.im;c.globalAlpha=a;c.imageSmoothingEnabled=false;
 let x0=o.x0?Math.round(o.x0*p.w):0,x1=o.x1!=null?Math.round(o.x1*p.w):p.w,y0=o.y0?Math.round(o.y0*p.h):0,y1=o.y1!=null?Math.round(o.y1*p.h):p.h;if(x1<=x0||y1<=y0){c.globalAlpha=1;return}
 if(!r&&sx===1&&sy===1)c.drawImage(src,x0,y0,x1-x0,y1-y0,Math.round(X-ax)+x0,Math.round(Y-ay)+y0,x1-x0,y1-y0);else{const q=Math.cos(r),z=Math.sin(r);c.setTransform(q*sx,z*sx,-z*sy,q*sy,Math.round(X),Math.round(Y));c.drawImage(src,x0,y0,x1-x0,y1-y0,x0-ax,y0-ay,x1-x0,y1-y0);c.setTransform(1,0,0,1,0,0)}c.globalAlpha=1}
const R=(c,x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(Math.round(x),Math.round(y),w,h)};
function ov(c,x,y,r,k,w,ky){c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.ellipse(x,y,Math.max(.5,r),Math.max(.5,r*(ky||KY)),0,0,TAU);c.stroke()}
function ring3(c,x,y,r,q,w,a,ky){if(a<=0)return;c.globalAlpha=a;ov(c,x,y,r,q[1],w+4,ky);ov(c,x,y,r,q[4],w,ky);ov(c,x,y,r,q[6],Math.max(1,w*.35),ky);c.globalAlpha=1}
function disk(c,x,y,r,k,a,ky){c.globalAlpha=a;c.fillStyle=k;c.beginPath();c.ellipse(x,y,Math.max(.5,r),Math.max(.5,r*(ky||KY)),0,0,TAU);c.fill();c.globalAlpha=1}
// a thick ray between two points, three colours, w0 and w1 wide
function ray(c,x0,y0,x1,y1,w0,w1,q,a){const L=Math.hypot(x1-x0,y1-y0)||1,nx=-(y1-y0)/L,ny=(x1-x0)/L;for(let i=0;i<3;i++){const k=[1,.62,.26][i];c.globalAlpha=(a==null?1:a)*[.45,.85,1][i];c.fillStyle=q[[2,4,6][i]];c.beginPath();c.moveTo(x0+nx*w0*k,y0+ny*w0*k);c.lineTo(x1+nx*w1*k,y1+ny*w1*k);c.lineTo(x1-nx*w1*k,y1-ny*w1*k);c.lineTo(x0-nx*w0*k,y0-ny*w0*k);c.closePath();c.fill()}c.globalAlpha=1}
function bolt(c,x0,y0,x1,y1,q,w,seed,a){if(a!=null&&a<=.02||w<=.1)return;const n=Math.max(4,Math.round(Math.hypot(x1-x0,y1-y0)/26)),p=[x0,y0];for(let i=1;i<n;i++){const k=i/n;p.push(mix(x0,x1,k)+(rnd(seed+i*3)-.5)*w*7,mix(y0,y1,k)+(rnd(seed+i*7)-.5)*8)}p.push(x1,y1);c.globalAlpha=a==null?1:a;c.lineCap='butt';c.lineJoin='miter';for(const[k,s]of[[1,2.6],[4,1.5],[6,.6]]){c.strokeStyle=q[k];c.lineWidth=Math.max(1,w*s);c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()}c.globalAlpha=1}
// thread, chain, lightning or ink from one point to another, p = how far it has come
function line(c,x0,y0,x1,y1,kind,q,p,sag,seed,a){x1=mix(x0,x1,p);y1=mix(y0,y1,p);if(kind==='bolt')return bolt(c,x0,y0,x1,y1,q,2,seed||1,a);const mx=(x0+x1)/2,my=(y0+y1)/2+(sag||0);c.globalAlpha=a==null?1:a;
 if(kind==='chain'){const L=Math.hypot(x1-x0,y1-y0),n=Math.max(2,Math.round(L/9));for(let i=0;i<=n;i++){const k=i/n,X=(1-k)*(1-k)*x0+2*k*(1-k)*mx+k*k*x1,Y=(1-k)*(1-k)*y0+2*k*(1-k)*my+k*k*y1;if(i&1){R(c,X-4,Y-4,9,8,'#1c1626');R(c,X-3,Y-3,7,6,'#8a86a6');R(c,X-1,Y-1,3,2,'#1c1626');R(c,X-3,Y-3,7,1,'#fff0c2')}else{R(c,X-2,Y-3,5,6,'#1c1626');R(c,X-1,Y-2,3,4,'#5d5878')}}c.globalAlpha=1;return}
 c.lineCap='round';for(const[k,w]of kind==='ink'?[[0,9],[3,5],[5,1.6]]:[[1,4],[6,1.6]]){c.strokeStyle=q[k];c.lineWidth=w;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(mx,my,x1,y1);c.stroke()}c.lineCap='butt';c.globalAlpha=1}
// light dots that run to a point (p 0 to 1), or away from it
function motes(c,X,Y,Rr,p,n,q,seed,out){for(let i=0;i<n;i++){let k=(p*1.6+rnd(seed+i))%1;const a=rnd(seed+i*3)*TAU+(out?0:k*.7),d=Rr*(out?k:1-k)*(.5+.5*rnd(seed+i*5)),s=k<.3?2:3;R(c,X+Math.cos(a)*d-1,Y+Math.sin(a)*d*.8-1,s+2,s+2,q[1]);R(c,X+Math.cos(a)*d,Y+Math.sin(a)*d*.8,s,s,q[i%3?5:6])}}
// a pale column of light from the sky to the ground
function column(c,X,Y,w,q,a){if(a<=0)return;for(const[k,s,o]of[[2,1,.2],[4,.66,.2],[5,.3,.22]]){c.globalAlpha=a*o;c.fillStyle=q[k];c.beginPath();c.moveTo(X-w*s*.72,0);c.lineTo(X+w*s*.72,0);c.lineTo(X+w*s,Y);c.ellipse(X,Y,w*s,w*s*.3,0,0,Math.PI);c.closePath();c.fill()}c.globalAlpha=1}
// long thin lines of speed
function rush(c,X,Y,w,h,q,t,n,ang){for(let i=0;i<n;i++){const u=(t*3.1+rnd(i+3))%1,x=X+(rnd(i+11)-.5)*w,y=Y-h*u,l=26+40*rnd(i+5);R(c,x,y-l,i%3?2:3,l,q[i%3?4:6])}}
// spikes of light round a point
function spikes(c,X,Y,Rr,p,q,seed,n){n=n||16;const r1=Rr*oc(cl(p*1.25)),r0=Rr*.86*ic(cl(p*1.02));for(const[k,s,w]of[[1,1.05,.17],[4,.95,.12],[6,.78,.07]]){c.fillStyle=q[k];c.beginPath();for(let i=0;i<n;i++){const a=(i+.3*rnd(seed+i))*TAU/n,l=(.55+.6*rnd(seed+i*7))*s,b=r0*.8+4,e=r1*l;if(e<=b)continue;c.moveTo(X+Math.cos(a-w)*b,Y+Math.sin(a-w)*b*.8);c.lineTo(X+Math.cos(a)*e,Y+Math.sin(a)*e*.8);c.lineTo(X+Math.cos(a+w)*b,Y+Math.sin(a+w)*b*.8)}c.fill()}}

// ---------- the play
const HIT=i=>.12+i*.28;
function play(L,g){const e=E[L.id];if(!e)return 0;D=V.TOOL;const h=g.heroes.find(q=>q.id===L.id),u=h&&h.d.ult||{},n=Math.max(1,(u.hits||[1]).length),H=[];for(let i=0;i<n;i++)H.push(HIT(i));const F=e.col||L.F,last=H[n-1],pre=e.pre==null?.45:e.pre,f=Math.cos(L.dir||0)<-.05||h&&L.x<h.x-.3?-1:1;
 const foes=g.enemies.filter(q=>q.hp>0&&!q.dead&&(u.shape==='all'||Math.hypot(q.x-L.x,(q.y-L.y)*(u.shape==='line'?1.6:1))<(L.r||4)+1)).slice(0,8);
 const U=L.U={e,L,g,id:L.id,F,q:pal(F),c:PAL[L.F]?pal(L.F):pal(F),n,H,last,pre,T:-pre,fresh:1,real:D.real,f,x:L.x,y:Math.max(.6,Math.min(7,L.y)),h,foes,p:e.draw||e.floor?null:pic(L.id,F),shape:u.shape||'circle',R:Math.min(L.r||4,6.4)*40,dir:L.dir||0,A:[],i:0,B:[],fl:0,seed:L.id.length*7+L.id.charCodeAt(0),end:last+(e.stay||1.05),gone:last+(e.hold||.42),k:(a,b)=>cl((U.T-a)/(b-a)),on:(t,fn)=>U.A.push([t,fn])};
 U.paint=PIC[L.id]&&PIC[L.id].real?PIC[L.id]:null;const ON={};U.once=k=>ON[k]?false:ON[k]=true;const M=e.draw||e.floor?OWN:MV[e.move]||MV.fall;U.M=M;U.hd=0;const s=window.SFX,K=e.sound,snd=s&&s.has&&s.has('ult_hit_'+K)?x=>{try{s.play(x,{pan:0})}catch(q){}}:null;
 U.blow=i=>{const z=i===n-1;L.t=U.T=Math.max(U.T,H[i]);U.hit=i;if(z)U.imp=U.T;if(snd)snd((z?'ult_hit_':'ult_tap_')+K);if(M.hit)M.hit(U,i,z);else boom(U,U.x,U.y,z?e.last||1.3:(e.small||1)*.62,z)};
 if(snd){U.snd=true;U.on(Math.max(-pre+.01,H[0]-.42),()=>snd('ult_go_'+K));U.on(last+.35,()=>snd('ult_glow'))}if(M.init)M.init(U);U.A.sort((a,b)=>a[0]-b[0]);L.end=U.end;return pre}
const OWN={hit(U,i,z){D.stop(z?.085:.05);if(U.e.hit)U.e.hit(U,i,z)},ground(U){if(U.e.floor)U.e.floor(U,U.L,D)},air(U){if(U.e.draw)U.e.draw(U,U.L,D)}};
// small light flies to each friend (bowls of soup, warm flames)
function gifts(U,c){if(U.gt==null)return;const q=U.q,d=(U.T-U.gt)/.55;if(d>=1||d<0)return;for(const h of U.g.heroes){if(h.down)continue;const w=at(U,h,1.2),u=io(d),x=mix(U.X,w[0],u),y=mix(U.Y-40,w[1],u)-Math.sin(u*3.14)*110;if(U.e.gifts==='flame'){for(let i=4;i>=0;i--){const v=Math.max(0,u-i*.05),X=mix(U.X,w[0],v),Y=mix(U.Y-40,w[1],v)-Math.sin(v*3.14)*110,s=10-i*2;R(c,X-s/2,Y-s/2,s,s,q[[6,5,4,3,2][i]])}}else{R(c,x-7,y-3,15,9,q[0]);R(c,x-6,y-2,13,6,q[3]);R(c,x-5,y-2,11,2,q[6]);R(c,x-2,y-9,2,5,q[6]);R(c,x+2,y-11,2,6,q[5])}}}
// the blow: flash, short stop, ring on the ground, spikes, dust, stones
function boom(U,x,y,k,big,z){const F=U.F;U.B.push({x,y,big,z:z==null?.5:z,k,t:U.T,s:U.B.length*31+U.seed});D.stop(big?.085:.05);if(!big)U.fl=Math.max(U.fl,.34);D.bits(F,x,y,.5,big?26:10,big?7:4.4,big?5.4:3.4);D.dust(x,y,big?13:5,k*4.4);if(big){for(let i=0;i<7;i++){const a=i*TAU/7,p=D.fx('puff',x+Math.cos(a)*1.4,y+Math.sin(a)*1.2,.2,.5+rnd(i)*.4);p.vx=Math.cos(a)*5;p.vy=Math.sin(a)*4;p.vz=1.4*rnd(i+3)}}}
function draw(L,dt,air){const U=L.U;if(!U)return false;const e=U.e,M=U.M,q=U.q;
 if(!air){const rd=Math.min(.1,Math.max(0,D.real-U.real));U.real=D.real;if(U.fresh)U.fresh=0;else if(dt>0){if(U.T<0)U.T=0;L.t+=dt;U.T=L.t}else if(U.T<0)U.T=Math.min(-.0005,U.T+rd);if(U.T>=0)U.fl=Math.max(0,U.fl-rd*9);
  // the engine says when a hit is counted (g._later); without it the clock says it
  let left=-1;const Q=U.g._later;if(Q&&U.T>=0){left=0;for(let i=0;i<Q.length;i++)if(Q[i].src==='ult'&&Q[i].h===U.h)left++}
  while(U.hd<U.n&&U.T>=0&&(left>=0?U.n-left>U.hd:U.T>=U.H[U.hd])||U.hd<U.n&&U.T>U.H[U.hd]+.12)U.blow(U.hd++);
  while(U.i<U.A.length&&U.T>=U.A[U.i][0])U.A[U.i++][1]()}
 const T=U.T,c=air?D.a2:D.g2;U.X=D.lx(U.x);U.Y=D.ly(U.y,0);U.hv=U.h&&U.h._v||U.h||U;U.HX=D.lx(U.hv.x);U.HY=D.ly(U.hv.y,0);U.W=D.VW;U.Hh=D.DH/D.Z;U.dt=dt;
 if(!air){const cx=D.cx,dk=Math.min(U.k(-U.pre,-U.pre+.16),1-U.k(U.last+.1,U.last+.62));if(dk>0){cx.globalAlpha=dk*(e.dark==null?.66:e.dark);cx.imageSmoothingEnabled=false;cx.drawImage(sky(U.F),0,0,4,48,0,0,D.DW,D.DH);cx.globalAlpha=1}
  // the picture stands still at the last hit: everything dark, rays of light, white figures. Then the flash
  if(U.imp!=null){if(T-U.imp<.012){cx.globalAlpha=.93;cx.fillStyle=q[0];cx.fillRect(0,0,D.DW,D.DH);cx.globalAlpha=1;const n=26,Y=U.Y-46;for(const[k,w]of[[2,.052],[4,.03],[6,.012]]){c.fillStyle=q[k];c.beginPath();for(let i=0;i<n;i++){const a=(i+.7*rnd(U.seed+i))*TAU/n,r0=90+90*rnd(i+3),m=w*(.6+rnd(i+8));c.moveTo(U.X+Math.cos(a)*r0,Y+Math.sin(a)*r0);c.lineTo(U.X+Math.cos(a-m)*1700,Y+Math.sin(a-m)*1700);c.lineTo(U.X+Math.cos(a+m)*1700,Y+Math.sin(a+m)*1700)}c.fill()}}else if(!U.fd){U.fd=1;U.fl=1.15}}
  // light at the hero while the thing comes
  if(T<.02){const p=U.k(-U.pre,0);ring3(c,U.HX,U.HY,10+46*(1-p),q,3,.9*p);motes(c,U.HX,U.HY-34,90,p,14,q,U.seed)}
  if(e.rest!=='none'&&U.imp!=null){const a=cl((T-U.last+.02)*14)*(1-U.k(U.end-.45,U.end)),r=rest(e.rest||'crack',U.F,!!e.lane),z=T-U.last;if(a>0){c.globalAlpha=Math.round(a*8)/8*(.86+.14*Math.sin(T*22));c.imageSmoothingEnabled=false;c.drawImage(r,Math.round(U.X-r.width/2),Math.round(U.Y-r.height/2));if(z<.16){c.globalAlpha=1-z/.16;disk(c,U.X,U.Y,r.width*.42,q[6],(1-z/.16)*.8,r.height/r.width)}c.globalAlpha=1}}
  if(M.ground)M.ground(U,c);
  for(const b of U.B){const p=(T-b.t)/.46;if(p<0||p>1)continue;const X=D.lx(b.x),Y=D.ly(b.y,0);if(b.big&&p<.6)column(c,X,Y,150*b.k*Math.pow(1-p/.6,1.6),q,2.6*(1-p/.6));ring3(c,X,Y,(30+190*oc(p))*b.k,q,Math.max(1,9*(1-p))*Math.min(1.2,b.k),1-p*p)}
  return true}
 if(M.air)M.air(U,c);
 for(const b of U.B){const p=(T-b.t)/.24;if(p<0||p>1)continue;spikes(c,D.lx(b.x),D.ly(b.y,b.z),150*b.k,p,q,b.s)}
 if(U.fl>0&&T<U.last+.3){const cx=D.cx;cx.globalAlpha=Math.min(.42,U.fl*.42);cx.fillStyle=q[6];cx.fillRect(0,0,D.DW,D.DH);cx.globalAlpha=1}
 return true}
// glow behind a thing
function glow(U,X,Y,r,a){if(a<=0)return;const cx=D.cx,Z=D.Z;cx.globalAlpha=a;cx.globalCompositeOperation='lighter';cx.imageSmoothingEnabled=false;cx.drawImage(halo(U.F),(X-r)*Z,(Y-r)*Z,r*2*Z,r*2*Z);cx.globalCompositeOperation='source-over';cx.globalAlpha=1}
const at=(U,q,z)=>{const v=q._v||q;return[D.lx(v.x),D.ly(v.y,(v.z||0)+(z==null?1.1:z))]};

// ---------- the movements
// falls from the sky
MV.fall={init(U){const e=U.e;U.li=e.steps?U.n-1:e.land==null?0:e.land<0?U.n-1:Math.min(e.land,U.n-1);U.tl=U.H[U.li];U.t0=-U.pre*(e.steps?.8:.72)},
 hit(U,i,z){const e=U.e;if(e.steps&&!z){U.B.push({x:U.x,y:U.y,z:MV.fall.zs(U,i),k:.7,t:U.T,s:i*9});D.stop(.05);U.fl=.34;D.bits(U.F,U.x,U.y,MV.fall.zs(U,i),12,5,1);return}if(i===U.li)boom(U,U.x,U.y,e.last||1.3,true);else if(z){boom(U,U.x,U.y,1.1,true);for(const q of U.foes)D.put2('boom_s',U.F,q.x,q.y+.05,.9,1)}else boom(U,U.x,U.y,.6,false)},
 zs:(U,i)=>[5.4,2.7,1.2,.6][i+Math.max(0,3-U.n)]||.6,
 // height of the point over the ground in dots
 z(U){const T=U.T,top=U.Y+40;if(T>=U.tl)return 0;if(!U.e.steps)return top*(1-Math.pow(U.k(U.t0,U.tl),2));let a=top,t0=U.t0;for(let i=0;i<U.n;i++){const b=i===U.n-1?0:MV.fall.zs(U,i)*32;if(T<U.H[i])return mix(a,b,Math.pow(U.k(t0,U.H[i]),i?3:2));a=b;t0=U.H[i]}return 0},
 ground(U,c){const T=U.T,q=U.q,p=U.k(-U.pre,U.tl),a=1-U.k(U.tl,U.tl+.1);if(a>0){column(c,U.X,U.Y,U.p.w*.62*oc(U.k(-U.pre,-U.pre*.4)),q,a*1.3);disk(c,U.X,U.Y,U.R*(.3+.6*p),'#06040f',.2+.42*p);c.setLineDash([14,8]);c.lineDashOffset=-D.real*60;c.globalAlpha=.9*a;ov(c,U.X,U.Y,U.R*(1.25-.35*p),q[5],2);c.setLineDash([]);c.globalAlpha=1;ring3(c,U.X,U.Y,U.R*(1.1-p*.95),q,2,.8*p)}
  if(T>U.tl+.09)MV.fall.thing(U,c,0);if(U.e.chain&&T>U.tl&&T<U.gone+.3){const s=cl((T-U.tl)/.1),z=U.k(U.last-.1,U.last),al=1-U.k(U.gone,U.gone+.28);for(let i=0;i<U.foes.length;i++){const w=at(U,U.foes[i],.7);line(c,U.X,U.Y-60,w[0],w[1],'chain',q,oc(s),30*(1-z),i,al)}}},
 air(U,c){const T=U.T;if(U.e.steps)for(let i=0;i<U.n-1;i++){const d=(T-U.H[i])/.3,Y=U.Y-MV.fall.zs(U,i)*32,p=U.k(-U.pre+i*.06,-U.pre+.2+i*.06);if(d<0)ring3(c,U.X,Y,U.p.w*.5*over(p)+2,U.q,4,p,.3);else if(d<1)ring3(c,U.X,Y,U.p.w*(.5+.5*oc(d)),U.q,5*(1-d)+1,1-d,.3)}if(T<=U.tl+.09)MV.fall.thing(U,c,1)},
 thing(U,c,air){const T=U.T,p=U.p,z=MV.fall.z(U),a=1-U.k(U.gone,U.gone+.3);if(T<U.t0||a<=0)return;const d=T-U.tl,sk=d>0?Math.min(.07,.045+d*.03):0,Y=U.Y-z+(U.e.dy||10),v=T<U.tl&&!U.e.steps;if(v){rush(c,U.X,Y,p.w*1.1,U.Y,U.q,T,12);im(c,p,U.X,Y-34,{ay:1,a:.28})}im(c,p,U.X,Y+sk*p.h,{ay:1,y1:1-sk,a:Math.round(a*6)/6});if(d>=0&&d<.07||U.e.steps&&U.fl>.35)im(c,p,U.X,Y+sk*p.h,{ay:1,y1:1-sk,a:.8,white:1});if(a<1&&a>0)motes(c,U.X,U.Y-p.h*.5,p.w,T,12,U.q,U.seed,1)}};

// goes through all of them, from the hero's side to the other side
MV.sweep={init(U){U.mid=(U.H[0]+U.last)/2;U.e.lane=U.e.lane==null?1:U.e.lane},
 hit(U,i,z){const x=U.x+U.f*(i-(U.n-1)/2)*3;boom(U,x,U.y,z?1.15:.75,z)},
 X(U,t){const s=U.W*.5+U.p.w*.5+50,t0=-U.pre*.72,v=s/(U.mid-t0);return U.X+U.f*(t-U.mid)*v*(t>U.mid?1.05:1)},
 ground(U,c){const T=U.T,q=U.q,X=MV.sweep.X(U,T),x0=MV.sweep.X(U,-U.pre*.72),a=1-U.k(U.last+.2,U.last+.7);if(a<=0||T<-U.pre*.72)return;const w=X-x0,Y=U.Y+6;for(let i=0;i<4;i++){c.globalAlpha=[.35,.45,.6,.9][i]*a;c.fillStyle=q[[1,3,4,6][i]];const h=[46,32,18,5][i];c.beginPath();c.moveTo(x0,Y);c.quadraticCurveTo(x0+w*.7,Y-h*.62,X,Y-h*.5);c.lineTo(X,Y+h*.5);c.quadraticCurveTo(x0+w*.7,Y+h*.62,x0,Y);c.fill()}c.globalAlpha=1},
 air(U,c){const T=U.T,p=U.p,X=MV.sweep.X(U,T);if(T<-U.pre*.72||X<-p.w&&U.f<0||X>U.W+p.w&&U.f>0)return;const Y=U.Y+26+Math.round(Math.sin(T*9)*4),r=Math.sin(T*9+1)*.025*U.f;for(let i=2;i>0;i--)im(c,p,X-U.f*i*30,Y,{ay:1,a:.17,flip:U.f<0});im(c,p,X,Y,{ay:1,r,a:.94,flip:U.f<0});const q=U.q,bx=X+U.f*p.w*.42;for(let i=0;i<16;i++){const k=(T*3.4+rnd(i))%1,x=bx-U.f*(k*120*rnd(i+4)),y=Y-8-Math.sin(k*Math.PI)*(24+54*rnd(i+8))*(1-k*.4);R(c,x-1,y-1,6,6,q[2]);R(c,x,y,4,4,q[i&1?6:5])}if(U.dt>0&&(U.sp=(U.sp||0)+U.dt)>.05){U.sp=0;const w=U.x+(bx-U.X)/40;D.put2(U.e.wake==='fire'?'splash':'splash',U.F,w,U.y+.3,0,U.f);D.dust(w,U.y+.4,2,1)}}};

// rolls over the field and breaks
MV.wave={hit(U,i,z){if(z&&U.e.gifts)U.gt=U.T;boom(U,z&&U.n>1?U.x+U.f*1.2:U.x,U.y,z?1.35:.8,z);if(z)for(const q of U.foes)D.put2('e_'+U.F.toLowerCase(),U.F,q.x,q.y-.05,0,1,rnd(q.x)*.08,1)},
 X(U){const T=U.T,a=-U.pre*.8,far=U.W*.5+U.p.w*.4;if(U.shape==='all'||U.e.out)return U.X+U.f*(T-U.H[0])*far/(U.H[0]-a);return U.X-U.f*far*(1-io(U.k(a,U.last)))+U.f*30},
 ground(U,c){const T=U.T,q=U.q,X=MV.wave.X(U),a=(1-U.k(U.last+.1,U.last+.5))*.7;if(T>-U.pre*.8&&a>0){const x0=U.X-U.f*(U.W*.5+100);c.globalAlpha=a;for(const[k,h]of[[1,96],[3,70],[5,30]]){c.fillStyle=q[k];c.globalAlpha=a*(k===5?.8:.5);c.beginPath();c.ellipse((X+x0)/2,U.Y+4,Math.abs(X-x0)/2+20,h/2,0,0,TAU);c.fill()}c.globalAlpha=1}},
 air(U,c){const T=U.T,p=U.p,a=-U.pre*.8,all=U.shape==='all'||U.e.out,X=MV.wave.X(U),up=oc(U.k(a,a+.3));gifts(U,c);const d=all?1:1-U.k(U.last+.02,U.last+.3);if(T<a||d<=0||Math.abs(X-U.X)>U.W)return;const Y=U.Y+34,fall=all?0:U.k(U.last-.06,U.last+.24);im(c,p,X-U.f*34,Y+4,{ay:1,y1:up,a:.3*d,flip:U.f<0,ky:1-fall*.5});im(c,p,X,Y+(1-up)*p.h,{ay:1,y1:up,a:d*.96,flip:U.f<0,ky:1-fall*.55,kx:1+fall*.25});const q=U.q,fo=T*14|0;for(let i=0;i<46;i++){const x=X+((i+rnd(i+fo)*.8)/45-.5)*p.w*(1.02+fall*.3),s=(5+15*rnd(i*3+fo)*rnd(i))*Math.min(1,up)*d|0,y=Y-s*.6-6+(i%3)*5;if(s<3)continue;R(c,x-s/2-1,y-1,s+2,s+2,q[2]);R(c,x-s/2,y,s,s,q[i%3?i%2?4:5:6]);R(c,x-s/2,y,s,s*.4+1|0,q[i%2?5:6])}for(let i=0;i<22;i++){const k=(T*2.6+rnd(i))%1,x=X-U.f*(p.w*(.5-rnd(i+4))+k*60),y=Y-p.h*up*(.2+.75*rnd(i+9))-Math.sin(k*3.1)*30,s=2+3*rnd(i+2)|0;R(c,x-1,y-1,s+2,s+2,q[2]);R(c,x,y,s,s,q[i&1?6:5])}}};

// comes out of the ground round the enemies
MV.rise={hit(U,i,z){if(z){boom(U,U.x,U.y,U.e.last||1.35,true);for(const q of U.foes)D.put2('boom_s',U.F,q.x,q.y+.05,.9,1)}else{boom(U,U.x,U.y,.55,false);U.tight=U.T}},
 ground(U,c){const T=U.T,p=U.k(-U.pre,0);if(T<U.H[0]){disk(c,U.X,U.Y,U.R*.9*oc(p),'#06040f',.45);ring3(c,U.X,U.Y,U.R*oc(p),U.q,3,.9)}},
 air(U,c){const T=U.T,p=U.p,e=U.e,t0=-U.pre*.85,u=over(U.k(t0,U.H[0])),Y=U.Y+44;if(T<t0)return;if(T<U.last){const s=1-.06*Math.exp(-Math.pow((T-(U.tight||9))*12,2)),w=.5-.5*Math.cos(T*60);im(c,p,U.X,Y+(1-Math.min(1,u))*p.h,{ay:1,y1:Math.min(1,u),kx:u<1?1:s,a:.96});if(U.tight&&T-U.tight<.06)im(c,p,U.X,Y,{ay:1,a:.7,white:1});if(u<1)for(let i=0;i<14;i++){const x=U.X+(rnd(i)-.5)*p.w,k=(T*4+rnd(i+5))%1;R(c,x,Y-6-Math.sin(k*3.1)*40,5,5,U.q[0]);R(c,x+1,Y-5-Math.sin(k*3.1)*40,3,3,U.q[4])}if(e.end==='split'&&T>U.last-.09){const k=U.k(U.last-.09,U.last-.02);ray(c,U.X-130,Y-p.h-30,mix(U.X-130,U.X+130,k),mix(Y-p.h-30,Y-p.h+70,k),1,6,U.q)}return}
  const d=(T-U.last)/.42;if(d>=1)return;if(e.end==='sink'){im(c,p,U.X,Y+d*p.h,{ay:1,y1:1-d,a:1-d*.4});return}const o=oc(d),al=1-ic(d);if(e.end==='burst'){im(c,p,U.X,Y,{ay:1,s:1+o*.5,a:al*.8,white:d<.2});return}
  for(const s of[-1,1])im(c,p,U.X+s*(6+150*o),Y+26*d-20*Math.sin(d*3.1),{ay:1,x0:s<0?0:.5,x1:s<0?.5:1,r:s*(.1+.85*o),a:al,white:d<.16})}};

// a round thing stands high behind the enemies and turns
MV.spin={init(U){U.cy=()=>Math.max(U.p.h*.42,U.Y-U.p.h*.5-60)},hit(U,i,z){boom(U,U.x,U.y,z?1.5:.8,z);if(z)for(const q of U.foes)D.put2('e_'+U.F.toLowerCase(),U.F,q.x,q.y-.05,0,1,0,1)},
 ground(U,c){const T=U.T,e=U.e,p=U.p,a=Math.min(U.k(-U.pre,-U.pre+.2),1-U.k(U.gone,U.gone+.3));if(a<=0)return;const Y=U.cy(),s=.72+.28*over(U.k(-U.pre,-U.pre+.26)),k=io(U.k(-U.pre+.08,U.last-.03)),r=(e.turns||1)*TAU*k*U.f;glow(U,U.X,Y,p.w*(.8+.1*Math.sin(T*14)),a*.9);
  if(e.frost){const w=oc(U.k(-U.pre+.12,U.H[0]-.05)),o=1-U.k(U.last+.5,U.end),cx=D.cx;if(w>0&&o>0&&!(U.imp!=null&&T-U.imp<.012)){cx.globalAlpha=.62*w*o;cx.fillStyle='#d3e8f8';cx.fillRect(0,0,D.DW,D.DH);cx.globalAlpha=1;const g=field(),s=.12+.95*w;c.globalAlpha=Math.min(1,o*1.4);c.imageSmoothingEnabled=false;c.drawImage(g,U.X-g.width*s/2,U.Y+4-g.height*s/2,g.width*s,g.height*s);c.globalAlpha=1}}
  if(e.drop&&T>U.last-.12)return;im(c,p,U.X,Y,{r,s,a:a*.97});if(T>U.last&&T<U.last+.08)im(c,p,U.X,Y,{r,s,a:.85,white:1})},
 air(U,c){const T=U.T,e=U.e,p=U.p;if(e.drop&&T>U.last-.12&&T<U.last+.3){const k=ic(U.k(U.last-.12,U.last)),d=U.k(U.last,U.last+.3);im(c,p,U.X,mix(U.cy(),U.Y-30,k)+d*10,{r:0,kx:1,ky:mix(1,.62,k),a:1-d,white:d>0&&d<.25})}
  if(e.frost){const n=46;for(let i=0;i<n;i++){const y=(rnd(i)*540+T*(60+90*rnd(i+4))+600)%540,x=(rnd(i+9)*U.W+Math.sin(T*2+i)*22+U.W)%U.W,s=i%4?2:3;c.globalAlpha=cl((T+U.pre)*4)*(1-U.k(U.end-.4,U.end));R(c,x,y,s,s,i%3?'#dff2ff':'#ffffff')}c.globalAlpha=1;if(T>U.last&&T<U.last+.42){const d=(T-U.last)/.42;for(const q of U.foes){const w=at(U,q,.9);bolt(c,w[0],w[1]-60*(1-d),w[0]+8,w[1]+46,U.q,3*(1-d),q.x*7|0,1-d)}}}}};

// hangs on a rope from the sky and swings through
MV.swing={hit(U,i,z){const s=i&1?-1:1;boom(U,U.x+s*U.f*1.2,U.y,z?1.35:1.05,z);U.rg=(U.rg||[]);U.rg.push([U.T,s*U.f])},
 th(U){const T=U.T,A=.5,H=U.H,f=U.f;if(T<H[0])return f*mix(-1.25,A,io(U.k(-U.pre,H[0])));let i=0;while(i<U.n-1&&T>=H[i+1])i++;const s=i&1?-1:1;if(i<U.n-1)return f*s*A*Math.cos(Math.PI*U.k(H[i],H[i+1]));return f*s*A*Math.cos(Math.PI*.9*U.k(H[i],H[i]+.42))},
 ground(U,c){const T=U.T;glow(U,U.X+Math.sin(MV.swing.th(U))*300,U.Y-150,170,.7*Math.min(U.k(-U.pre,0),1-U.k(U.gone,U.gone+.3)));},
 air(U,c){const T=U.T,p=U.p,a=1-U.k(U.gone,U.gone+.3),th=MV.swing.th(U),L=Math.max(40,U.Y-10-p.h),Y0=-30-280*(1-oc(U.k(-U.pre,-U.pre+.3))),x=U.X-Math.sin(th)*-L,y=Y0+Math.cos(th)*L;if(a<=0)return;const X1=U.X+Math.sin(th)*L;S(c,[U.X,Y0,X1,y+8],'#1c1626',9);S(c,[U.X-1,Y0,X1-1,y+8],'#a86c42',5);S(c,[U.X-2,Y0,X1-2,y+8],'#ffe0a8',1.5);im(c,p,X1,y,{ay:.03,r:-th,a});let near=9;for(const h of U.H)if(T>=h)near=Math.min(near,T-h);if(near<.07)im(c,p,X1,y,{ay:.03,r:-th,a:.6,white:1});
  // rings of sound in the air
  for(const g of U.rg||[])for(let k=0;k<3;k++){const p2=(T-g[0]-k*.06)/.5;if(p2>0&&p2<1){const mx=U.X+Math.sin(g[1]*.5)*(L+p.h*.8),my=Y0+Math.cos(.5)*(L+p.h*.8);ring3(c,mx,my,40+260*oc(p2),U.q,4*(1-p2)+1,(1-p2)*.8,1)}}}};

// a long thing turns over like a sword
MV.slash={init(U){U.e.lane=U.e.lane==null?1:U.e.lane},hit(U,i,z){const e=U.e,f=U.f;if(!i){U.fl=1;D.stop(.085);for(let k=-2;k<3;k++){U.B.push({x:U.x+k*2.2,y:U.y,z:.4,k:.75-.1*Math.abs(k),t:U.T+Math.abs(k)*.02,s:k*7+20});D.dust(U.x+k*2,U.y,4,2);D.put2('crack',U.F,U.x+k*2.6,U.y,0,1)}D.bits(U.F,U.x,U.y,.5,24,8,4)}else{boom(U,U.x+f*(i&1?-3:2.4),U.y,z?1.2:.8,z);if(!z)boom(U,U.x+f*4.4,U.y,.7,false)}
   if(e.drops&&i){for(let k=0;k<11;k++){const p=D.fx('fallbit',U.x+(rnd(k+i*20)-.5)*13,Math.max(.3,Math.min(7,U.y+(rnd(k+i*9)-.5)*4)),0,.3+.3*rnd(k));p.ref=D.BIT[U.F]||D.BIT.Ember;p.a=9}}},
 pv(U){const L=U.p.w,x=U.X-U.f*L*.52,near=Math.abs(U.HX-x)<150;return[near?U.HX+U.f*10:x,U.Y-(near?Math.max(20,U.Y-U.HY+34):34)]},
 th(U){const T=U.T,k=ic(U.k(-.1,U.H[0]));return mix(-1.95,.02,k)},
 ground(U,c){const T=U.T,q=U.q,a=1-U.k(U.last+.25,U.end),k=cl((T-U.H[0])/.08);if(k<=0||a<=0)return;const w=U.p.w*.62;for(const[i,h]of[[1,34],[3,20],[6,7]]){c.globalAlpha=a*(i===1?.6:1);c.fillStyle=q[i];c.beginPath();c.ellipse(U.X,U.Y,w*k,h*.5*(1-.4*U.k(U.last,U.end)),0,0,TAU);c.fill()}c.globalAlpha=1},
 air(U,c){const T=U.T,p=U.p,q=U.q,pv=MV.slash.pv(U),X=pv[0],Y=pv[1],f=U.f,g=oc(U.k(-U.pre,-.12)),th=MV.slash.th(U),brk=U.H[Math.min(1,U.n-1)],d=U.n>1?U.k(brk,brk+.3):U.k(U.last+.12,U.last+.4);if(d>=1)return;
  // the way of the blade: a wide fan of light
  if(T>-.1&&T<U.H[0]+.2){const a=(1-U.k(U.H[0]+.02,U.H[0]+.2)),R1=p.w*.97,A=v=>f>0?v:Math.PI-v,lo=mix(-1.95,.02,ic(U.k(-.03,U.H[0]+.1)));for(const[i,r0]of[[1,.34],[3,.55],[5,.78],[6,.92]]){c.globalAlpha=a*[0,.5,0,.62,0,.8,.95][i];c.fillStyle=q[i];c.beginPath();c.arc(X,Y,R1,A(lo),A(th),f<0);c.arc(X,Y,R1*r0,A(th),A(lo),f>0);c.closePath();c.fill()}c.globalAlpha=1}
  const r=f>0?th:-th,o={ax:.02,x1:g,r,a:1-ic(d),flip:f<0};if(d>0){for(let i=0;i<4;i++){const u=i/4;im(c,p,X+f*p.w*0,Y-18*oc(d)*(1+i%2)+40*d*d,{ax:.02,x0:u,x1:u+.25,r:r+(i%2?.12:-.1)*d,a:1-d,flip:f<0,white:d<.35})}return}
  im(c,p,X,Y,o);if(g<1)motes(c,X+Math.cos(th)*p.w*g*f,Y+Math.sin(th)*p.w*g,46,T*2,10,q,3,1);if(T>=U.H[0]&&T<U.H[0]+.07)im(c,p,X,Y,Object.assign({},o,{white:1,a:.85}))}};

// hangs in the sky, a ray runs over the ground
MV.beam={init(U){U.e.lane=U.e.lane==null?1:U.e.lane;U.P=()=>{const w=U.shape==='line'?U.L.r*.5*40*.9:U.R*.9;return[Math.max(U.p.w*.5,Math.min(U.W-U.p.w*.5,U.X-U.f*(w*.55))),Math.max(U.p.h*.42,U.Y-U.p.h*.5-120)]};U.wd=U.shape==='line'?U.L.r*.5*.9:Math.min(5,U.L.r*.9)},
 hit(U,i,z){const x=U.x+U.f*(z?U.wd*.35:-U.wd+2*U.wd*(i+.5)/U.n);boom(U,x,U.y,z?1.4:.8,z);D.put2('pillar',U.F,x,U.y-.05,0,1,0,1);if(z&&U.e.breaks)U.brk=U.T},
 g(U){return-U.wd+2*U.wd*io(U.k(-.02,U.last+.1))},
 ground(U,c){const T=U.T,q=U.q,p=U.p,o=U.P(),a=Math.min(U.k(-U.pre,-U.pre+.2),U.brk?1-U.k(U.brk,U.brk+.4):1-U.k(U.gone,U.gone+.3));glow(U,o[0],o[1],p.w*(.7+.2*U.k(-U.pre,0)+.05*Math.sin(T*30)),a);
  const s=.6+.4*over(U.k(-U.pre,-U.pre+.3));if(!U.brk){im(c,p,o[0],o[1],{s,r:U.f*(1-U.k(-U.pre,-.05))*-1.2,a});if(T>-.05&&T<.06)im(c,p,o[0],o[1],{s,a:.6,white:1})}else{const d=(T-U.brk)/.45;if(d<1)for(let i=0;i<4;i++){const X=i&1,Yy=i>>1;im(c,p,o[0]+(X?1:-1)*120*oc(d),o[1]+(Yy?1:-1)*50*oc(d)+130*d*d,{x0:X*.5,x1:X*.5+.5,y0:Yy*.5,y1:Yy*.5+.5,r:(X?1:-1)*d*.7,a:1-ic(d),white:d<.2})}}
  if(T>-.02){const x0=U.X-U.f*U.wd*40,x1=U.X+U.f*MV.beam.g(U)*40,al=1-U.k(U.last+.3,U.end);for(const[k,h]of[[1,30],[3,18],[6,6]]){c.globalAlpha=al*(k===1?.55:.95);c.fillStyle=q[k];c.beginPath();c.ellipse((x0+x1)/2,U.Y,Math.abs(x1-x0)/2+8,h/2,0,0,TAU);c.fill()}c.globalAlpha=1}},
 air(U,c){const T=U.T,q=U.q,o=U.P(),a=1-U.k(U.last+.12,U.last+.26);if(T<-.02||a<=0)return;const x1=U.X+U.f*MV.beam.g(U)*40,w=.8+.2*Math.sin(T*90);ray(c,o[0],o[1],x1,U.Y,15*w,31*w*a,q,a);ring3(c,x1,U.Y,26+8*Math.sin(T*40),q,5,a);disk(c,x1,U.Y,20,q[6],a);motes(c,x1,U.Y-10,80,T*2,14,q,4,1)}};

// many small ones, then the big one
MV.rain={init(U){const e=U.e,n=e.n||14,k=e.k||.3;U.sm=small(U.p,k);U.dr=[];for(let i=0;i<n;i++){const j=Math.min(U.n-1,Math.floor(i/n*U.n)),a=i*2.4+U.seed,d=Math.sqrt((i+.5)/n)*(U.shape==='all'?1:.95),x=U.shape==='line'?U.x+(i/n-.5)*U.L.r:U.shape==='all'?U.x+Math.cos(a)*d*9:U.x+Math.cos(a)*d*U.R/40,y=Math.max(.3,Math.min(7.3,U.y+Math.sin(a)*d*(U.shape==='all'?3.4:U.R/40*.8)));U.dr.push({x,y,t:U.H[j]+((i*7)%5)*.035-.03,s:rnd(i)})}for(const q of U.dr)U.on(q.t,()=>{D.put2('splash',U.F,q.x,q.y+.02,0,1);D.dust(q.x,q.y,1,.5)});U.dr.sort((a,b)=>a.y-b.y)},
 hit(U,i,z){boom(U,U.x,U.y,z?1.35:.6,z)},
 one(U,c,q,air){const T=U.T,e=U.e,r=-(e.tilt||0)*U.f,d=q.t-T,p=U.sm;if(d>.3||T<-U.pre)return;if(d>0!==!!air)return;if(d>0){const h=d/.3*430,X=D.lx(q.x)+Math.sin(r)*h,Y=D.ly(q.y,0)-h;im(c,p,X,Y,{ay:1,r:r+(e.whirl?T*9+q.s*6:0)});R(c,X-1,Y-p.h-44,2,40,U.q[5])}else if(e.point){const a=1-U.k(U.gone,U.gone+.3);im(c,p,D.lx(q.x),D.ly(q.y,0)+p.h*.12,{ay:1,y1:.88,r,a})}},
 ground(U,c){const p=U.k(-U.pre,U.H[0]);if(U.T<U.last){disk(c,U.X,U.Y,U.R*oc(p),'#06040f',.4*p);ring3(c,U.X,U.Y,U.R*(1.2-.2*p),U.q,2,p)}for(const q of U.dr)MV.rain.one(U,c,q,0);if(U.e.big!==0&&U.T>U.last+.08)MV.rain.big(U,c)},
 air(U,c){for(const q of U.dr)MV.rain.one(U,c,q,1);if(U.e.big!==0&&U.T<=U.last+.08)MV.rain.big(U,c)},
 big(U,c){const T=U.T,t0=U.last-.3,a=1-U.k(U.gone,U.gone+.3);if(T<t0||a<=0)return;const k=Math.pow(U.k(t0,U.last),2),Y=U.Y+12-(1-k)*(U.Y+60);im(c,U.p,U.X,Y,{ay:1,y1:T>U.last?.95:1,a});if(T>=U.last&&T<U.last+.07)im(c,U.p,U.X,Y,{ay:1,a:.8,white:1})}};

// two of them close from both sides
MV.close={hit(U,i,z){boom(U,U.x,U.y,z?1.5:.6,z,1.4)},
 dx(U){const T=U.T,far=U.W*.5+U.p.w*.5,gap=U.p.w*.5;if(T<0)return mix(far,gap+150,oc(U.k(-U.pre,0)));let g=150;for(let i=0;i<U.n;i++){const n=i===U.n-1?0:150*(1-(i+1)/U.n);if(T<U.H[i]){return gap+mix(g,n,ic(U.k(i?U.H[i-1]:0,U.H[i])))}g=n}return gap-6*(1-U.k(U.last,U.last+.1))},
 ground(U,c){if(U.T<U.last){const p=U.k(-U.pre,U.last);disk(c,U.X,U.Y,U.R,'#06040f',.4*p);ring3(c,U.X,U.Y,U.R*(1.2-p),U.q,3,p)}if(U.e.back&&U.T>U.last+.1)MV.close.both(U,c)},
 air(U,c){if(!(U.e.back&&U.T>U.last+.1))MV.close.both(U,c)},
 both(U,c){const T=U.T,d=MV.close.dx(U),a=1-U.k(U.gone,U.gone+.3),Y=U.Y+30;if(a<=0)return;for(const s of[-1,1]){im(c,U.p,U.X+s*d,Y,{ay:1,a,flip:s>0});if(T>=U.last&&T<U.last+.07)im(c,U.p,U.X+s*d,Y,{ay:1,a:.8,white:1,flip:s>0})}if(T<U.last&&T>0)rushX(c,U.X,Y-U.p.h*.5,d,U.p.h*.8,U.q,T)}};
function rushX(c,X,Y,d,h,q,t){for(let i=0;i<12;i++){const u=(t*3+rnd(i))%1,y=Y+(rnd(i+7)-.5)*h,l=20+36*rnd(i+3);for(const s of[-1,1])R(c,X+s*(d+40+u*90)-l/2,y,l,2,q[i%3?4:6])}}

// grows out of one point and flies apart
MV.burst={hit(U,i,z){const p=MV.burst.pt(U);boom(U,p[0],p[1],z?1.7:1,z,1.2);U.rg=(U.rg||[]);U.rg.push(U.T);for(const q of U.foes)D.put2('e_'+U.F.toLowerCase(),U.F,q.x,q.y-.05,0,1,rnd(q.x)*.1,1)},
 pt:U=>U.e.from==='place'?[U.x,U.y]:[U.hv.x,U.hv.y],
 ground(U,c){const T=U.T,o=MV.burst.pt(U),X=D.lx(o[0]),Y=D.ly(o[1],0);glow(U,X,Y-60,150*(.5+U.k(-U.pre,0)),1-U.k(U.last,U.last+.4));for(const t of U.rg||[])for(let k=0;k<3;k++){const p=(T-t-k*.09)/.8;if(p>0&&p<1)ring3(c,X,Y,40+U.W*.75*oc(p),U.q,k?5:10,1-p*p)}},
 air(U,c){const T=U.T,p=U.p,o=MV.burst.pt(U),X=D.lx(o[0]),Y=D.ly(o[1],1.4),g=U.k(-U.pre,-.06),d=U.k(U.last,U.last+.5);if(d<1){if(T<U.last)im(c,p,X,mix(Y,Y-60,oc(g)),{s:.16+.62*over(g),r:(1-g)*-2,a:Math.min(1,g*4)});else{const s=.78+1.5*oc(d);im(c,p,X,Y-60,{s,a:1-d,white:d<.14})}}motes(c,X,Y-40,130,g*2,T<0?20:0,U.q,U.seed);
  if(U.e.off){const cx=D.cx,W=D.DW,H=D.DH,k=ic(U.k(-.3,-.14)),op=oc(U.k(U.H[0]-.05,U.H[0]+.1));if(k>0&&op<1){const h=Math.round(H/2*k*(1-op)),m=H/2;c.clearRect(0,0,U.W+2,Math.round(h/D.Z));c.clearRect(0,Math.round((H-h)/D.Z),U.W+2,Math.round(h/D.Z)+2);cx.fillStyle='#03030c';cx.fillRect(0,0,W,h);cx.fillRect(0,H-h,W,h);const l=k>.9?1:0,b=Math.round((3+7*(1-k))*D.Z);if(k>.55){cx.fillStyle=U.q[4];cx.fillRect(W*.5*(1-1)+0,h-b,W,b);cx.fillRect(0,H-h,W,b);cx.fillStyle='#ffffff';cx.fillRect(0,h-Math.round(b*.4),W,Math.round(b*.4)+ (H-2*h>b*3?0:H-2*h));cx.fillRect(0,H-h,W,Math.round(b*.4))}}}}};

// small ones fly together, one big thing grows and comes down
MV.gather={init(U){U.sm=small(U.p,U.e.k||.24);const n=U.e.n||18;U.fly=[];for(let i=0;i<n;i++){const j=Math.floor(i/n*Math.max(1,U.n-1)),t1=(U.n>1?U.H[j]:U.H[0]-.1)-rnd(i)*.06;U.fly.push([t1-.38-rnd(i+3)*.1,t1,rnd(i+7),rnd(i+13)])}},
 hit(U,i,z){if(z){boom(U,U.x,U.y,1.6,true);if(U.e.bolt)for(let k=0;k<3;k++)U.on(U.T,()=>0)}else{const q=U.foes[i%Math.max(1,U.foes.length)];U.kick=U.T;if(q){U.bo=(U.bo||[]);U.bo.push([U.T,q]);boom(U,q.x,q.y,.45,false)}}},
 Y:U=>Math.max(U.p.h*.45,U.Y-U.p.h*.45-95),sz(U){const g=U.n>1?U.k(-U.pre*.4,U.last-.12):U.k(-U.pre,0);return .28+.72*g+(U.T-(U.kick||-9)<.08?.06:0)},
 ground(U,c){const T=U.T,q=U.q;disk(c,U.X,U.Y,U.R*.9*U.k(-U.pre,U.last),'#06040f',.45*(1-U.k(U.last,U.last+.2)));ring3(c,U.X,U.Y,U.R*(1.15-U.k(-U.pre,U.last)),q,2,T<U.last?.8:0);const a=1-U.k(U.gone,U.gone+.25);if(T<U.last+.02)glow(U,U.X,MV.gather.Y(U),U.p.w*MV.gather.sz(U)*.9,.9*a);if(T>U.last+.1&&a>0)MV.gather.big(U,c,a)},
 big(U,c,a){const T=U.T,k=ic(U.k(U.last-.13,U.last)),s=MV.gather.sz(U),Y=mix(MV.gather.Y(U),U.Y-U.p.h*(U.e.sink==null?.36:U.e.sink),k);im(c,U.p,U.X,Y,{s:s>.97?1:s,a,r:U.e.whirl?T*3:0});if(T>=U.last&&T<U.last+.07)im(c,U.p,U.X,Y,{a:.85,white:1})},
 air(U,c){const T=U.T,q=U.q,Y=MV.gather.Y(U),a=1-U.k(U.gone,U.gone+.25);for(const w of U.fly){const k=(T-w[0])/(w[1]-w[0]);if(k<0||k>1)continue;const u=io(k),x=mix(U.HX,U.X,u)+Math.sin(k*3.14)*(w[2]-.5)*300,y=mix(U.HY-44,Y,u)-Math.sin(k*3.14)*(40+90*w[3]);im(c,U.sm,x,y,{r:k*5*(w[2]-.5),a:Math.min(1,k*6)});R(c,x-10*(U.X>U.HX?1:-1),y+6,4,4,q[5])}if(T<=U.last+.1&&a>0&&T>-U.pre*.4)MV.gather.big(U,c,a);
  for(const b of U.bo||[]){const d=(T-b[0])/.16;if(d<1){const w=at(U,b[1],.6);bolt(c,U.X,Y+30,w[0],w[1],q,3,(b[0]*50|0)+(d*3|0),1-d*.6)}}if(U.e.bolt&&T>=U.last-.02&&T<U.last+.26){const d=(T-U.last)/.26,s=(T*30|0)*9;for(let i=0;i<4;i++)bolt(c,U.X+(i-1.5)*22,Math.max(0,U.Y-330),U.X+(i-1.5)*74,U.Y+(i%2)*14,q,(i%3?4:8)*(1-cl(d)*.7),s+i*17,1-cl(d))}}};

// hangs over the field with a line to each enemy
MV.hang={hit(U,i,z){if(z){U.pull=U.T;boom(U,U.x,U.y,.9,true);for(const q of U.foes){boom(U,q.x,q.y,.62,false,1)}}else{for(const q of U.foes)U.B.push({x:q.x,y:q.y,z:1,k:.4,t:U.T,s:q.x*9|0});U.fl=.34;D.stop(.05)}},
 P(U){const T=U.T,z=U.pull!=null?oc(cl((T-U.pull+.0)/.16)):0,w=U.k(U.last-.14,U.last)*(U.pull==null?1:0);return[U.X+Math.sin(T*2.2)*8,Math.max(U.p.h*.46,U.Y-U.p.h*.5-96)-(1-oc(U.k(-U.pre,-.04)))*(U.p.h+120)+w*16-z*46]},
 ground(U,c){const T=U.T,a=Math.min(U.k(-U.pre,-.1),1-U.k(U.gone,U.gone+.3)),o=MV.hang.P(U);if(a<=0)return;c.globalAlpha=.42*a;c.fillStyle='#06040f';c.beginPath();const w=Math.min(U.W*.46,U.R*1.7),h=w*.4;c.moveTo(U.X,U.Y-h);c.lineTo(U.X+w,U.Y);c.lineTo(U.X,U.Y+h);c.lineTo(U.X-w,U.Y);c.fill();c.globalAlpha=1;glow(U,o[0],o[1],U.p.w*.75,a*.8);im(c,U.p,o[0],o[1],{a,r:Math.sin(T*2.2)*.05});if(U.pull!=null&&T-U.pull<.08)im(c,U.p,o[0],o[1],{a:.7,white:1})},
 air(U,c){const T=U.T,q=U.q,o=MV.hang.P(U),y0=o[1]+U.p.h*(U.e.eye==null?.18:U.e.eye),a=1-U.k(U.last+.1,U.last+.35),t0=-.1;if(T<t0||a<=0)return;for(let i=0;i<U.foes.length;i++){const w=at(U,U.foes[i],1),k=U.k(t0+i*.015,U.H[0]),tight=U.k(U.last-.12,U.last);line(c,o[0]+(i-U.foes.length/2)*6,y0,w[0],w[1],U.e.line||'thread',q,ic(k),26*(1-tight),i*13+(T*20|0),a);if(k<1){const x=mix(o[0],w[0],ic(k)),y=mix(y0,w[1],ic(k));R(c,x-4,y-4,9,9,q[1]);R(c,x-3,y-3,7,7,q[6])}else if(tight>0&&T<U.last){R(c,w[0]-5,w[1]-5,11,11,q[1]);R(c,w[0]-4,w[1]-4,9,9,'#fff')}}}};

// a wide thing in the sky breathes in and out
MV.open={hit(U,i,z){boom(U,U.x,U.y,z?1.25:.8,z);U.out=U.out==null?U.T:U.out;for(const q of U.foes)U.B.push({x:q.x,y:q.y,z:.9,k:.42,t:U.T,s:q.x*7|0})},
 Y:U=>Math.max(U.p.h*.36,U.p.h*.5-26),
 ground(U,c){const T=U.T,p=U.p,q=U.q,a=Math.min(U.k(-U.pre,-U.pre+.25),1-U.k(U.end-.4,U.end)),inn=io(U.k(-U.pre,U.H[0]-.04)),out=U.out==null?0:oc(cl((T-U.out)/.35)),s=1.18-.36*inn+.5*out,X=U.W*.5+(U.X-U.W*.5)*.5,Y=MV.open.Y(U);if(a<=0)return;glow(U,X,Y,p.w*(.7+.4*out),a);
  if(out>0)column(c,U.X,U.Y+20,mix(40,U.W*.33,out),q,2.4*(1-U.k(U.last+.35,U.end)));
  im(c,p,X,Y,{s,a:a*.97});if(U.out!=null&&T-U.out<.07)im(c,p,X,Y,{s,a:.8,white:1});if(T<U.H[0])motes(c,X,Y,p.w*.9,inn*2.4,26,q,U.seed)},
 air(U,c){const T=U.T,q=U.q;if(U.out==null)return;const d=T-U.out,a=1-U.k(U.end-.4,U.end),X=U.W*.5+(U.X-U.W*.5)*.5,Y=MV.open.Y(U);if(U.e.rain){for(let i=0;i<60;i++){const y=(rnd(i)*560+d*(620+300*rnd(i+4)))%560,x=(rnd(i+9)*(U.W+120)-y*.08);if(y>d*1400)continue;c.globalAlpha=a*(i%3?.7:1);R(c,x,y,i%3?1:2,i%3?12:18,q[i%3?5:6])}c.globalAlpha=1}
  if(U.e.bolts&&d<.42)for(let i=0;i<U.foes.length;i++){const w=at(U,U.foes[i],.3);bolt(c,X+(w[0]-X)*.14,Y+14,w[0],w[1],q,3*(1-d*1.4),i*31+(T*16|0),1-d*2)}}};

// a big ring stands round the enemies and gets narrow
MV.ring={hit(U,i,z){U.kick=U.T;boom(U,U.x,U.y,z?1.3:.7,z,1.4);U.rg=(U.rg||[]);U.rg.push(U.T)},
 Y:U=>Math.max(U.p.h*.5-40,U.Y-U.p.h*.36),
 ground(U,c){const T=U.T,p=U.p,a=Math.min(U.k(-U.pre,-U.pre+.18),1-U.k(U.gone,U.gone+.3)),Y=MV.ring.Y(U);if(a<=0)return;let s=1.45-.45*over(U.k(-U.pre,-.02)),k=T-(U.kick==null?-9:U.kick);if(k<.3)s*=1-.09*Math.exp(-k*9)*Math.cos(k*50);glow(U,U.X,Y,p.w*.72,a*.8);im(c,p,U.X,Y,{s:Math.abs(s-1)<.012?1:s,a,r:(1-U.k(-U.pre,0))*-.5+(k<.3?Math.sin(k*90)*.03*(1-k/.3):0)});if(k<.07)im(c,p,U.X,Y,{s,a:.7,white:1})},
 air(U,c){const T=U.T,q=U.q,Y=MV.ring.Y(U);for(const t of U.rg||[])for(let j=0;j<3;j++){const p=(T-t-j*.05+.1)/.42;if(p>0&&p<1){for(const e of U.foes){const w=at(U,e,1);ring3(c,w[0],w[1],150*(1-oc(p))+6,q,3,p<.2?p*5:1-p*.5,.92)}}}}};

// a flat ring unrolls round the enemies, front half before them
MV.wrap={hit(U,i,z){if(z){boom(U,U.x,U.y,1.45,true);for(let k=0;k<10;k++){const p=D.fx('letter',U.x+(rnd(k)-.5)*5,U.y+(rnd(k+4)-.5)*3,1,.7+.4*rnd(k+8));p.vx=(rnd(k+1)-.5)*9;p.vz=2+3*rnd(k+2)}}else{U.cut=(U.cut||[]);U.cut.push(U.T);U.fl=.45;D.stop(.05);const q=U.foes[i%Math.max(1,U.foes.length)]||U;D.bits(U.F,q.x,q.y,1,9,5,2);U.B.push({x:q.x,y:q.y,z:1,k:.45,t:U.T,s:i*7})}},
 s(U){const T=U.T;return 1-.42*ic(U.k(U.last-.16,U.last))+U.k(U.last,U.last+.3)*.9},
 ground(U,c){const p=U.p,u=U.k(-U.pre,.02),a=1-U.k(U.last+.02,U.last+.3);if(a<=0)return;if(u<1)disk(c,U.X,U.Y,U.R*u,'#06040f',.4);im(c,p,U.X,U.Y+Math.sin(U.T*8)*2,{x1:cl(u*2),y1:.5,s:MV.wrap.s(U),a:a*.97,white:U.T>U.last&&U.T<U.last+.08})},
 air(U,c){const T=U.T,p=U.p,q=U.q,u=U.k(-U.pre,.02),a=1-U.k(U.last+.02,U.last+.3);if(a>0&&u>.5)im(c,p,U.X,U.Y+Math.sin(T*8)*2,{x0:1-cl(u*2-1),y0:.5,s:MV.wrap.s(U),a:a*.97,white:T>U.last&&T<U.last+.08});if(U.e.cuts!==0)(U.cut||[]).forEach((t,i)=>{const d=(T-t)/.3;if(d<0||d>1)return;const an=[-.5,.42,-.12][i%3],l=230,w=22*(1-ic(d)),k=oc(cl(d*3)),X=U.X,Y=U.Y-50,x0=X-Math.cos(an)*l,y0=Y-Math.sin(an)*l,x1=mix(x0,X+Math.cos(an)*l,k),y1=mix(y0,Y+Math.sin(an)*l,k),nx=-Math.sin(an),ny=Math.cos(an);for(const[j,s]of[[0,1],[3,.62],[6,.2]]){c.fillStyle=q[j];c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo((x0+x1)/2+nx*w*s*1.6,(y0+y1)/2+ny*w*s*1.6,x1,y1);c.quadraticCurveTo((x0+x1)/2-nx*w*s*.6,(y0+y1)/2-ny*w*s*.6,x0,y0);c.fill()}})}};

// lines through everybody, then the seal is pressed on the ground
MV.stamp={init(U){U.ln=[]},hit(U,i,z){if(z){boom(U,U.x,U.y,1.6,true);for(const q of U.foes)U.B.push({x:q.x,y:q.y,z:.9,k:.45,t:U.T,s:q.x*7|0});return}const n=U.e.lines||3;for(let k=0;k<n;k++){const q=U.foes[(i*n+k)%Math.max(1,U.foes.length)]||U,w=at(U,q,1);U.ln.push([U.T+k*.03-.05,q,(i&1?-1:1)*(.25+.5*rnd(i*9+k))+(k&1?2.6:0)])}U.fl=.34;D.stop(.05);for(const q of U.foes)D.bits(U.F,q.x,q.y,1,5,4,2)},
 Y:U=>Math.max(U.p.h*.45,U.Y-U.p.h*.5-70),
 ground(U,c){const T=U.T,p=U.p,q=U.q,a=Math.min(U.k(-U.pre,-U.pre+.2),1-U.k(U.end-.45,U.end)),t0=U.last-.13;if(a<=0)return;if(T<t0){glow(U,U.X,MV.stamp.Y(U),p.w*.7,a*.8);im(c,p,U.X,MV.stamp.Y(U),{s:.7+.3*over(U.k(-U.pre,-.05)),r:T*.9+1,a:a*.92})}else if(T>=U.last){im(c,p,U.X,U.Y,{ky:.62,s:1.14,a:a,white:T<U.last+.08})}},
 air(U,c){const T=U.T,p=U.p,q=U.q,t0=U.last-.13;if(T>=t0&&T<U.last){const k=ic(U.k(t0,U.last));im(c,p,U.X,mix(MV.stamp.Y(U),U.Y,k),{ky:mix(1,.62,k),s:mix(1,1.14,k)})}for(const l of U.ln){const d=(T-l[0])/.42;if(d<0||d>1)continue;const w=at(U,l[1],1),k=oc(cl(d*4)),L=U.W,cs=Math.cos(l[2]),sn=Math.sin(l[2]),x0=w[0]-cs*L,y0=w[1]-sn*L;ray(c,x0,y0,mix(x0,w[0]+cs*L,k),mix(y0,w[1]+sn*L,k),1,9*(1-d)+1,q,1-ic(d))}}};

// a long thing lies down along the way and burns
MV.unroll={init(U){U.e.lane=U.e.lane==null?1:U.e.lane},hit(U,i,z){if(!i&&!z){for(let k=-2;k<3;k++){U.B.push({x:U.x+k*2.1,y:U.y+.2,z:.2,k:.5,t:U.T+Math.abs(k)*.02,s:k*7+20});D.dust(U.x+k*2.2,U.y+.5,3,1.6)}U.fl=.7;D.stop(.06);return}if(!z){for(const k of i&1?[-1.7,1.7]:[0,-2.4,2.4]){U.B.push({x:U.x+k*1.2,y:U.y,z:.6,k:.62,t:U.T,s:k*9+40});D.put2('pillar',U.F,U.x+k*1.2,U.y-.1,0,.8,0,1)}boom(U,U.x,U.y,.7,false);if(U.e.gifts)U.gt=U.T;return}for(let k=-2;k<3;k++){U.B.push({x:U.x+k*2.3,y:U.y,z:.6,k:.95-.12*Math.abs(k),t:U.T+Math.abs(k)*.03,s:k*9+40});D.put2('pillar',U.F,U.x+k*2.2,U.y-.1,0,1,Math.abs(k)*.03,1)}boom(U,U.x,U.y,1.2,true);if(U.e.gifts)U.gt=U.T},
 ground(U,c){const T=U.T,p=U.p,f=U.f,t0=-U.pre*.62,k=io(U.k(t0,U.H[0]-.06)),a=1-U.k(U.gone,U.gone+.35),drop=ic(U.k(U.H[0]-.08,U.H[0])),Y=U.Y+34-26*(1-drop);if(a<=0||T<t0)return;disk(c,U.X-f*p.w*(1-k)*.5,U.Y+36,p.w*.52*k,'#06040f',.4*a,.09);im(c,p,U.X,Y,{ay:.98,x1:k,flip:f<0,a});if(T>=U.last&&T<U.last+.08)im(c,p,U.X,Y,{ay:.98,a:.8,white:1,flip:f<0});if(k<1)motes(c,U.X+f*(k-.5)*p.w,Y-p.h*.5,60,T*2,14,U.q,3,1)},
 air(U,c){const T=U.T,q=U.q,p=U.p,a=1-U.k(U.gone,U.gone+.3);if(T>U.last&&a>0)for(let i=0;i<26;i++){const k=(T*2.4+rnd(i))%1,x=U.X+(rnd(i+5)-.5)*p.w,y=U.Y+20-k*150*(.5+rnd(i+8)),s=k<.4?6:4;c.globalAlpha=a*(1-k*.6);R(c,x-1,y-1,s+2,s+4,q[2]);R(c,x,y,s,s+2,q[i%3?4:6])}c.globalAlpha=1;
  gifts(U,c)}};

window.HZULT={add(id,e){E[id]=e;return this},has:id=>!!E[id],get:id=>E[id],ids:()=>Object.keys(E),shape(n,f){SH[n]=f},shapes:()=>Object.keys(SH),move(n,m){MV[n]=m},moves:()=>Object.keys(MV),P,O,B,S,C,T3,PAL,
 init(v){V=v;D=v.TOOL},need,warm,play,draw,free,
 // helps for own movements: im(c,U.p,X,Y,{ax,ay,s,r,a,flip,white,x0,x1,y0,y1}), boom(U,x,y,size,last,height), ...
 h:{im,boom,ring3,disk,ray,bolt,line,motes,rush,rushX,spikes,glow,at,small,white,cl,mix,oc,ic,io,over,rnd,R,get D(){return D}}};

// ---------- the 18 SSR heroes
const A=(id,e)=>window.HZULT.add(id,e);
A('brisa',{move:'fall',steps:1,shape:'island',w:270,h:300,pre:.5,rest:'crack',sound:'fall',last:1.6});
A('dagny',{move:'fall',chain:1,shape:'anchor',w:220,h:290,pre:.55,rest:'crack',sound:'iron',last:1.45});
A('rafferty',{lane:1,move:'sweep',shape:'ship',w:440,h:270,pre:.42,rest:'light',wake:'water',sound:'sweep'});
A('eldrid',{lane:1,move:'slash',drops:1,shape:'sword',w:460,h:76,pre:.6,rest:'fire',sound:'iron'});
A('nevin',{lane:1,move:'beam',breaks:1,shape:'sunhoop',w:240,h:240,pre:.5,rest:'crack',sound:'beam'});
A('marit',{move:'swing',shape:'bell',w:230,h:250,pre:.5,rest:'light',sound:'bell'});
A('lucasta',{move:'spin',frost:1,turns:1,shape:'wheel',w:270,h:270,pre:.95,rest:'ice',sound:'storm'});
A('isaura',{move:'rise',end:'split',shape:'cage',w:330,h:270,pre:.5,rest:'crack',sound:'rise'});
A('ursel',{move:'wave',shape:'avalanche',w:460,h:230,pre:.5,rest:'snow',sound:'sweep',stay:1.3});
A('evren',{move:'gather',bolt:1,shape:'storm',w:270,h:270,pre:.35,rest:'crack',sound:'storm'});
A('teo',{move:'burst',off:1,from:'hero',shape:'power',w:260,h:260,pre:.8,rest:'light',sound:'beam'});
A('otta',{lane:1,move:'unroll',gifts:1,shape:'table',w:470,h:170,pre:.5,rest:'fire',sound:'rise'});
A('ilo',{move:'hang',line:'thread',shape:'kite',w:300,h:270,pre:.5,rest:'crack',sound:'sweep'});
A('anselm',{move:'open',rain:1,bolts:1,shape:'skyring',w:360,h:230,pre:.85,rest:'water',sound:'storm'});
A('tirza',{move:'wrap',cuts:1,shape:'paper',w:420,h:250,pre:.42,rest:'ink',sound:'ink'});
A('eulalia',{move:'ring',shape:'bellring',w:330,h:330,pre:.5,rest:'light',sound:'bell'});
A('ambrose',{move:'stamp',lines:3,shape:'seal',w:280,h:280,pre:.45,rest:'ink',sound:'ink'});
A('roswitha',{move:'wave',gifts:'flame',shape:'firewave',w:460,h:230,pre:.78,rest:'fire',sound:'sweep'});
})();
