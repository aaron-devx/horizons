// The website on the Mac, for the simulated iPhone: node serve.js <folder of the website> [port]
// It adds a reporter to web.js: the page tells twice a second where it is, its errors and warnings, and it gets orders back. play.js says what happens, Steps.swift is the finger.
// They talk with small files in /tmp/phone: do = what the finger does next, did = it is done, off = no internet, play = the robot plays, swap = a new version, quit = close the game.
const fs=require('fs'),path=require('path'),http=require('http'),crypto=require('crypto');
const SITE=path.resolve(process.argv[2]),PORT=+process.argv[3]||8080,D=process.env.PHONE||'/tmp/phone',G=path.join(__dirname,'../../game');fs.mkdirSync(D,{recursive:true});
const has=n=>fs.existsSync(D+'/'+n),mark=n=>{if(!has(n)){fs.writeFileSync(D+'/'+n,'');console.log('@@MARK',n)}},t0=Date.now(),say=(...a)=>console.log(((Date.now()-t0)/1000).toFixed(1).padStart(6),...a);
const REPORT=function(){
  const Q=[],home=navigator.standalone===true,id=Math.random().toString(36).slice(2,6);let fr=0,at=performance.now(),busy=false;
  const say=t=>Q.push((performance.now()/1000).toFixed(1)+' '+t),get=f=>{try{return f()}catch(e){return null}};
  addEventListener('error',e=>say('ERROR '+(e.message||'file '+(e.target&&(e.target.src||e.target.href)))+' '+(e.filename||'').split('/').pop()+':'+e.lineno+':'+e.colno),true);
  addEventListener('unhandledrejection',e=>say('REJECT '+(e.reason&&(e.reason.message+' '+String(e.reason.stack).slice(0,300))||e.reason)));
  for(const k of['warn','error']){const f=console[k];console[k]=function(...a){say(k+' '+a.map(String).join(' ').slice(0,300));f.apply(console,a)}}
  (function f(){fr++;requestAnimationFrame(f)})();
  const edge=()=>{const d=document.createElement('div');d.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';document.body.appendChild(d);const p=getComputedStyle(d).padding;d.remove();return p};
  const state=()=>({scr:get(()=>HZP.current()),web:get(()=>HZWEB.state+' '+HZWEB.part.toFixed(2)),size:innerWidth+'x'+innerHeight+'@'+devicePixelRatio,edge:get(edge),ready:!!window.READY,talk:get(()=>!!HZTalk.playing()),fight:get(()=>!!HZAPP.fightOpen()),phase:get(()=>HZBattle.g.phase),
    sound:get(()=>{const i=SFX._.info();return i.ctx+' '+i.cur+' voices '+i.voices+' files '+i.files}),missing:get(()=>HZ_MISSING.length),coins:get(()=>HZP.S.coins),worker:!!(navigator.serviceWorker&&navigator.serviceWorker.controller),hidden:document.hidden,ask:!!document.querySelector('.ask .yes'),b:!!window.VERSION_B});
  async function tick(){if(busy)return;busy=true;const n=performance.now(),s=state();s.fps=Math.round(fr*1000/(n-at));fr=0;at=n;const b={id,home,log:Q.splice(0),state:s,old:get(()=>localStorage.getItem('test.log'))||''};
    try{const r=await fetch('/_log',{method:'POST',body:JSON.stringify(b)}),L=await r.json();get(()=>localStorage.removeItem('test.log'));for(const c of L)try{const v=await(0,eval)('(async()=>{'+c+'})()');if(v!==undefined)say('-> '+JSON.stringify(v).slice(0,6000))}catch(e){say('order failed: '+e.message)}}
    catch(e){const old=b.old;delete b.old;try{localStorage.setItem('test.log',(old+JSON.stringify(b)+'\n').slice(-60000))}catch(x){}}busy=false}
  setInterval(tick,500)};
// ---------- the reporter goes to the end of web.js, and its new check sum into sw.js
{const h=b=>[crypto.createHash('sha256').update(b).digest('hex').slice(0,16),b.length],f=SITE+'/web.js',a=fs.readFileSync(f);if(!/test\.log/.test(String(a))){const z=Buffer.from(String(a)+'\n;('+REPORT+')();');fs.writeFileSync(f,z);const s=fs.readFileSync(SITE+'/sw.js','utf8'),[x,y]=[h(a),h(z)].map(q=>`["${q[0]}",${q[1]}]`);if(s.split(x).length!==2)throw new Error('sw.js does not know web.js');fs.writeFileSync(SITE+'/sw.js',s.replace(x,y))}}
// ---------- another version: h.js has changed
let two=false;setInterval(()=>{if(two||!has('swap'))return;two=true;const h=f=>{const b=fs.readFileSync(SITE+'/'+f);return`["${crypto.createHash('sha256').update(b).digest('hex').slice(0,16)}",${b.length}]`},put=(f,a,z)=>fs.writeFileSync(SITE+'/'+f,fs.readFileSync(SITE+'/'+f,'utf8').replace(a,z)),a=h('h.js'),w=h('web.js');
  fs.appendFileSync(SITE+'/h.js','\n;window.VERSION_B=1;');const z=h('h.js');put('web.js',a,z);put('sw.js',a,z);put('sw.js',w,h('web.js'));say('now there is a new version')},300);
// ---------- closes the web app as a player does who swipes it away
const run=c=>new Promise((r,j)=>require('child_process').exec(c,{timeout:40000},(e,o)=>e?j(e):r(String(o))));let closing=false;      // a busy Mac needs long for this, so it is tried three times
setInterval(async()=>{if(closing||!has('quit'))return;closing=true;gone('quit');for(let i=0;i<3;i++)try{const L=(await run('xcrun simctl spawn booted launchctl list')).split('\n').map(x=>(/UIKitApplication:([\w.-]*)/.exec(x)||[])[1]).filter(Boolean);say('open apps:',L.join(' '));for(const a of L)if(/web/i.test(a)&&!/xctrunner/.test(a)){say('close',a);await run('xcrun simctl terminate booted '+a)}break}catch(e){say('quit: '+String(e.message).slice(0,200))}mark('quitted');closing=false},300);
// ---------- what the Mac does meanwhile: the page is only as quick as the Mac lets it be
if(process.platform==='darwin')setInterval(()=>require('child_process').exec('top -l 2 -s 1 -n 7 -o cpu -stats command,cpu,mem',{timeout:20000},(e,o)=>{const L=String(o||'').split('Processes:').pop().split('\n').filter(Boolean);say('mac:',(L.find(l=>/^CPU usage/.test(l))||'').slice(0,60),'|',(L.find(l=>/^PhysMem/.test(l))||'').slice(0,80),'|',L.slice(-7).map(l=>l.trim().replace(/\s+/g,' ')).join(', '))}),25000);
// ---------- the robot that plays the first stage: the player of the balance tools
const cut=(f,a,z)=>{const t=fs.readFileSync(G+f,'utf8'),i=t.indexOf(a),j=t.indexOf(z,i);if(i<0||j<0)throw new Error('robot: '+f+' '+a);return t.slice(i,j)},cam=fs.readFileSync(G+'/tools/camp.js','utf8'),who=(/new (Player\w*)\(g/.exec(cam.slice(cam.indexOf('function fight(')))||[0,'Player'])[1];
const ROBOT=`const g=window.HZBattle&&HZBattle.g;if(!g||g.__bot)return;const HZ=window.HZ,C=HZP.C;if(!window.__P){${cut('/sim.js','const PLAYER = {','/* ------------------------------------------------------------ one fight */')}
 const SIM={Bot,PLAYER,rng},SET=(()=>{${cut('/tools/camp.js','const KNOW','function fight(')} return{KNOW,Player:${who}}})();window.__P={PLAYER,SET}}
 const Z=__P.SET,b=new Z.Player(g,__P.PLAYER.good,1234,{partySkill:1},Z.KNOW.good),step=g.step;g.__bot=b;for(const h of g.heroes)h.ult=70;g.step=function(){try{b.step()}catch(e){console.warn('robot '+e.message)}return step.apply(this,arguments)};return'robot plays'`;
// ---------- the page of the game that runs now, and the code that waits for it
let page='',ok=false,now={},nr=0;const Q=[],W={},nap=ms=>new Promise(r=>setTimeout(r,ms)),gone=n=>{try{fs.unlinkSync(D+'/'+n)}catch(e){}};
const orders=b=>{const s=b.state,L=[];if(!b.home){mark('safari');return L}if(b.id!==page){page=b.id;Q.length=0}now=s;ok=!!(s.ready&&(s.scr||s.talk||s.fight));if(!ok)return L;L.push(...Q.splice(0));
 if(has('play')){if(s.talk)L.push('for(let i=0;i<6&&HZTalk.playing();i++){HZTalk.skip();await new Promise(r=>setTimeout(r,250))}');else if(s.fight)L.push(ROBOT)}return L};
const answer=l=>{const m=/^[\d.]+ -> (\{"k":(\d+),.*)$/.exec(l);if(!m||!W[m[2]])return false;let v;try{v=JSON.parse(m[1]).v}catch(e){v=null;say('answer cut',m[1].slice(0,200))}W[m[2]](v);delete W[m[2]];return true};
const hands={say,wait:nap,ROBOT,mark:n=>fs.writeFileSync(D+'/'+n,''),unmark:gone,state:()=>now,whole:s=>/^whole/.test(s.web||''),
 js:c=>new Promise(r=>{const k=++nr,t=setTimeout(()=>{delete W[k];say('BAD  no answer to',c.slice(0,90));r(null)},25000);W[k]=v=>{clearTimeout(t);r(v)};Q.push(`const __v=await(async()=>{${c}})();return{k:${k},v:__v===undefined?null:__v}`)}),
 finger:async w=>{gone('did');fs.writeFileSync(D+'/do.new',w);fs.renameSync(D+'/do.new',D+'/do');for(let i=0;i<400&&!has('did');i++)await nap(100);if(!has('did'))say('BAD  the finger does not answer',w)},
 ready:async()=>{const p=page;for(let i=0;i<600;i++){if(page!==p&&ok)return true;await nap(100)}say('BAD  the game does not start');return false},
 quit:async()=>{gone('quitted');fs.writeFileSync(D+'/quit','');for(let i=0;i<1300&&!has('quitted');i++)await nap(100)}};
{const i=setInterval(()=>{if(!has('hand'))return;clearInterval(i);require(path.resolve(__dirname,process.env.PLAY||'play.js'))(hands).catch(e=>say('BAD ',e.stack)).then(()=>hands.finger('end'))},200)}
// ---------- the server: /horizons/ like GitHub Pages
const TY={js:'text/javascript',css:'text/css',html:'text/html',json:'application/json',png:'image/png',webp:'image/webp',jpg:'image/jpeg',mp3:'audio/mpeg',woff2:'font/woff2',webmanifest:'application/manifest+json'};let last='',seen=0;
const srv=http.createServer((q,r)=>{if(has('off')&&q.method!=='POST'){say('asked without internet',q.url);return q.socket.destroy()}   // the reports still come through
  if(q.method==='POST'){let t='';q.on('data',d=>t+=d).on('end',()=>{let L=[];try{const b=JSON.parse(t),n=(b.home?'APP    ':'SAFARI ')+b.id;for(const l of String(b.old||'').split('\n').filter(Boolean))try{const o=JSON.parse(l);say(n,'(kept, without internet)',JSON.stringify(o.state),o.log.filter(l=>!answer(l)).join(' | '))}catch(e){}
    const s=b.state,z=[n,s.scr,s.web.split(' ')[0],s.talk,s.fight,s.phase,s.size,s.missing,s.ask].join();if(z!==last)say(n,JSON.stringify(s));last=z;for(const l of b.log)if(!answer(l))say(n,'  '+l);L=orders(b)}catch(e){say('bad report',e.message)}r.writeHead(200,{'content-type':'application/json'});r.end(JSON.stringify(L))});return}
  const f=decodeURIComponent(q.url.split('?')[0]).replace(/^\/horizons\//,'')||'index.html';fs.readFile(path.join(SITE,f),(e,b)=>{if(e||!q.url.startsWith('/horizons/')){say('404',q.url);r.writeHead(404);return r.end()}if(++seen%60===1)say(seen,'files asked for, now',f);const tag='"'+crypto.createHash('md5').update(b).digest('hex')+'"',h={'content-type':TY[f.split('.').pop()]||'application/octet-stream','cache-control':'max-age=600',etag:tag};if(q.headers['if-none-match']===tag){r.writeHead(304,h);return r.end()}r.writeHead(200,h);r.end(b)})});
srv.keepAliveTimeout=120000;srv.listen(PORT,()=>say('website at http://localhost:'+PORT+'/horizons/'));
