// ---------- the bridge between ult.js and the movements: U = what ult.js knows (time, place, hits), k = what the movements read
(function(){
'use strict';
const U=window.HZULTSR,M=U.M;
// the painting, brought to the width that the movement asks for (one time). It has no rim
function fit(p,w){if(p.sr)return p.sr;const k=Math.min(w/p.w,1.25),c=document.createElement('canvas');c.width=Math.max(1,Math.round(p.w*k));c.height=Math.max(1,Math.round(p.h*k));const x=c.getContext('2d');x.imageSmoothingEnabled=k<.98;x.drawImage(p.im,0,0,c.width,c.height);c.pad=0;return p.sr=c}
function make(u,L,T){const id=L.id,m=M[id],g=u.g,h=u.h||{x:L.hx,y:L.hy},sh=u.shape,k={id,U:u,F:u.F,P:U.PAL[id==='leander'?'gloam':u.F]||U.PAL.Iron,H:u.H.map(q=>q+u.pre),S:{},fl:-9,m,hero:h,h:{x:h.x,y:h.y},x:L.x,y:Math.max(1.6,Math.min(6.4,L.y)),sh,g,V:Object.create(T)};
 k.b=k.H[k.H.length-1];k.V.put2=(n,f,...a)=>T.put2(n,f,...a);k.V.ly=T.ly;k.V.lx=T.lx;k.V.tx=X=>(X-T.lx(0))/T.T;k.V.ty=Y=>(Y-T.ly(0))/T.TY;
 const E=g.enemies.filter(q=>q.hp>0&&!q.dead&&q.awake!==false&&!q.enter&&Math.abs(q.x-h.x)<14);if(sh==='all'&&E.length&&!m.self){k.x=E.reduce((v,q)=>v+q.x,0)/E.length;k.y=Math.max(2,Math.min(6,E.reduce((v,q)=>v+q.y,0)/E.length))}
 k.s=k.x<h.x-.3||Math.cos(L.dir||0)<-.05&&k.x<h.x+.3?-1:1;k.E0=E;k.R=Math.min(5.8,sh==='line'?4.2:sh==='all'?5.2:L.r||4)*T.T;if(m.self){u.x=h.x;u.y=h.y}else{u.x=k.x;u.y=k.y}k.pic=u.paint?fit(u.paint,m.w):U.shape(id);k.painted=!!u.paint;return k}
// in every picture: where everything is now (the camera and the figures move). Fallen enemies keep their place
function now(k,T){k.t=k.U.T+k.U.pre;k.VW=T.VW;k.VH=T.g2.canvas.height;k.X=T.lx(k.x);k.Y=T.ly(k.y);const v=k.hero._v||k.hero;k.h.x=v.x;k.h.y=v.y;k.h.X=T.lx(v.x);k.h.Y=T.ly(v.y);const f=q=>{const v=q._v||q;return{x:v.x,y:v.y,X:T.lx(v.x),Y:T.ly(v.y,v.z||0),o:q}};
 k.E=k.E0.map(f).filter(q=>q.X>-40&&q.X<k.VW+40);k.A=k.g.heroes.filter(q=>!q.down).map(f);if(!k.A.length)k.A=[k.h]}
const get=(u,L,T)=>u.sr||(u.sr=make(u,L,T));
U.entry=(id,o)=>Object.assign({floor(u,L,T){const k=get(u,L,T);now(k,T);if(k.m.f){U.use(T.g2);k.m.f(k);T.g2.globalAlpha=1}},draw(u,L,T){const k=get(u,L,T);now(k,T);if(k.m.a){U.use(T.a2);k.m.a(k);U.flash(k);T.a2.globalAlpha=1}}},o);
// before the fight: the shapes of this party are made one time, so that no ultimate has to wait for them. After the fight they go
U.warm=ids=>{for(const id of ids)if(M[id]){U.shape(id);(M[id].use||[]).forEach(U.shape)}};
const Z=window.HZULT;if(Z&&!Z.sr){const w=Z.warm,f=Z.free;Z.sr=1;Z.warm=L=>{w(L);U.warm(L.map(h=>h.id))};Z.free=()=>{f();U.free()}}
})();
