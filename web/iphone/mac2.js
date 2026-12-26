// What needs the graphics memory of the main screen? Each try starts the engine of Apple anew. node mac2.js <site folder> [names]
const fs=require('fs'),path=require('path'),http=require('http'),{execSync}=require('child_process'),{webkit}=require('playwright');
const SITE=process.argv[2],G=path.join(__dirname,'../../game'),wait=ms=>new Promise(r=>setTimeout(r,ms)),t0=Date.now(),PRE=fs.readFileSync(G+'/tools/presets.js','utf8');
const TY={js:'text/javascript',css:'text/css',html:'text/html',json:'application/json',png:'image/png',webp:'image/webp',jpg:'image/jpeg',mp3:'audio/mpeg',woff2:'font/woff2',webmanifest:'application/manifest+json'};
const srv=http.createServer((q,r)=>{const f=decodeURIComponent(q.url.split('?')[0]).replace(/^\/horizons\//,'')||'index.html';if(f==='empty.html'){r.writeHead(200,{'content-type':'text/html'});return r.end('<!doctype html><meta name=viewport content="width=device-width"><body>x')}fs.readFile(path.join(SITE,f),(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TY[f.split('.').pop()]||'application/octet-stream','cache-control':'max-age=600'});r.end(b)})});
const mb=s=>{const m=/([\d.]+)([BKMG])/.exec(s)||[0,0,'M'];return Math.round(+m[1]*{B:1e-6,K:1e-3,M:1,G:1024}[m[2]])};
const mem=()=>{let o='';try{o=execSync('ps -axo pid=,comm=',{timeout:9000}).toString()}catch(e){}const N={};for(const l of o.split('\n')){const m=/^\s*(\d+)\s+.*WebKit\.(GPU|WebContent|Networking)/.exec(l);if(m)N[m[1]]=m[2]}
 try{o=execSync('top -l 1 -o mem -n 80 -stats pid,mem',{timeout:20000}).toString()}catch(e){}const S={GPU:0,WebContent:0};for(const l of o.split('\n')){const m=/^\s*(\d+)\*?\s+([\d.]+[BKMG])/.exec(l);if(m&&N[m[1]])S[N[m[1]]]=(S[N[m[1]]]||0)+mb(m[2])}return S};
const say=(...a)=>console.log(((Date.now()-t0)/1000).toFixed(0).padStart(4),...a),css=c=>`{const s=document.createElement('style');s.textContent=${JSON.stringify(c)};document.head.append(s)}`;
const T={unit1:{w:1171,h:540,d:2.1831},unit1title:{title:1,w:1171,h:540,d:2.1831},novig:{js:css('.lb-vig,.lb-glow,.lb-hero::before{display:none!important}')},nodrop:{js:css('.scr.lobby *,.scr.lobby *::before,.scr.lobby *::after{filter:none!important}')},nomask:{js:css('.scr.lobby *,.scr.lobby *::before,.scr.lobby *::after{mask-image:none!important;-webkit-mask-image:none!important}')},noblend:{js:css('.scr.lobby *,.scr.lobby *::before,.scr.lobby *::after{mix-blend-mode:normal!important;backdrop-filter:none!important}')},noui:{js:css('.lb-ui{display:none!important}')},empty:{empty:1},title:{title:1},lobby:{},dpr2:{d:2},dpr1:{d:1},
 nogl:{js:css('.lb-hc,.lb-pc{display:none!important}'),after:`for(const c of document.querySelectorAll('.scr.lobby canvas')){c.width=c.height=1}`},
 nowill:{js:css('.lb-l{will-change:auto!important}')},
 noanim:{js:css('.scr.lobby *,.scr.lobby *::before,.scr.lobby *::after{animation:none!important}')},
 nofilter:{js:css('.scr.lobby *,.scr.lobby *::before,.scr.lobby *::after{filter:none!important;mask-image:none!important;-webkit-mask-image:none!important;mix-blend-mode:normal!important;backdrop-filter:none!important}')},
 nolayer:{js:css('.scr.lobby *,.scr.lobby *::before,.scr.lobby *::after{animation:none!important;will-change:auto!important;filter:none!important;mask-image:none!important;-webkit-mask-image:none!important;mix-blend-mode:normal!important;backdrop-filter:none!important}')},
 nothing:{js:css('.scr.lobby>*{display:none!important}')},
 nosea:{js:css('.lb-sea,.lb-win,.lb-rays,.lb-vig{display:none!important}')},
 keeps:{after:`for(const k in HZP.img)if(!document.querySelector('img[src$="'+k+'"]'))delete HZP.img[k]`}};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const url=`http://127.0.0.1:${srv.address().port}/horizons/`;
 for(const n of(process.argv[3]||Object.keys(T).join(',')).split(',')){const o=T[n];const b=await webkit.launch({headless:false}),c=await b.newContext({viewport:{width:o.w||852,height:o.h||393},screen:{width:o.w||852,height:o.h||393},deviceScaleFactor:o.d||3,isMobile:true,hasTouch:true});
  await c.addInitScript(()=>{Object.defineProperty(navigator,'standalone',{get:()=>true})});const p=await c.newPage();p.on('pageerror',e=>say('ERR',e.message.slice(0,200)));
  if(o.empty){await p.goto(url+'empty.html');await wait(3000);say(n.padEnd(9),JSON.stringify(mem()));await b.close();continue}
  await p.goto(url);await p.waitForFunction('window.READY',null,{timeout:60000});if(o.title){await wait(3500);say(n.padEnd(9),JSON.stringify(mem()));await b.close();continue}
  await p.evaluate(PRE+`;const S=HZPRESET(HZP.C,'rich');for(const k of Object.keys(S.seen||{}))if(/^news_/.test(k))delete S.seen[k];HZP.S=S;HZP.save();setTimeout(()=>location.reload(),500)`);await wait(1500);await p.waitForFunction('window.READY',null,{timeout:60000});await wait(600);
  if(o.js)await p.evaluate(o.js);await p.evaluate(()=>HZP.root('lobby'));await wait(1500);if(o.after)await p.evaluate(o.after);const L=[];for(let i=0;i<3;i++){await wait(2300);L.push(mem())}
  say(n.padEnd(9),L.map(m=>m.GPU+'/'+m.WebContent).join('  '));if(n==='lobby'||n==='nolayer'||n==='noanim'||n==='nowill')await p.screenshot({path:'/tmp/mac_'+n+'.png'});await b.close()}
 srv.close();say('=== end');process.exit(0)})().catch(e=>{say('BAD',e.message.slice(0,300));process.exit(1)});
