// The app on a real Android system: an emulator, or a phone with USB debugging. Installs it, plays the first stage by touch, opens every screen, calls a hero,
// goes to the Home Screen and comes back, presses the back button, closes the game and starts it again with the same save, takes its web view away. The player is web/iphone/play.js.
// The page answers through the web view's own debugging socket. Android opens that only on test systems such as its emulators.
// node android/phone.js [Horizons.apk] [folder for the pictures]      (needs adb and Node 22)      SIZE=720x1600 DENSITY=320 = the glass of a cheap phone
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const APK=process.argv[2]||'dist/Horizons.apk',OUT=process.argv[3]||'phone',APP='app.horizons.isles',PORT=+process.env.PORT||9333,t0=Date.now();fs.mkdirSync(OUT,{recursive:true});
const adb=(...a)=>execFileSync('adb',a,{maxBuffer:1<<28,stdio:['ignore','pipe','pipe'],timeout:120000}),sh=(...a)=>String(adb('shell',...a)).trim(),wait=ms=>new Promise(r=>setTimeout(r,ms));
let bad=0;const say=(...a)=>{const t=a.map(v=>typeof v==='string'?v:JSON.stringify(v)).join(' ');if(/^===/.test(t))return;if(/^BAD/.test(t))bad++;console.log(((Date.now()-t0)/1000).toFixed(1).padStart(6),t)},ok=(what,v,more)=>{say((v?'ok   ':'BAD  ')+what,more===undefined?'':JSON.stringify(more).slice(0,900));return v};
// ---------- the line to the page
let line=null,nth=0;const open=new Map();
async function connect(){const pid=sh('pidof',APP).split(' ')[0];adb('forward','tcp:'+PORT,'localabstract:webview_devtools_remote_'+pid);const p=(await(await fetch('http://127.0.0.1:'+PORT+'/json')).json()).find(p=>p.type==='page');if(!p)throw new Error('no page yet');
  const l=new WebSocket(p.webSocketDebuggerUrl);await new Promise((y,n)=>{l.onopen=y;l.onerror=()=>n(new Error('no line to the page'));setTimeout(()=>n(new Error('no line to the page')),8000)});
  l.onmessage=m=>{const r=JSON.parse(m.data),f=open.get(r.id);if(f){open.delete(r.id);f(r)}else if(r.method==='Runtime.exceptionThrown'){const d=r.params.exceptionDetails;say('BAD  error in the game:',String(d.exception&&d.exception.description||d.text).slice(0,400))}else if(r.method==='Log.entryAdded'&&r.params.entry.level==='error')say('     log:',String(r.params.entry.text).slice(0,200),String(r.params.entry.url||'').slice(-60))};
  l.onclose=()=>{if(line===l)line=null;for(const f of open.values())f({error:{message:'the page went away'}});open.clear()};line=l;for(const m of['Runtime.enable','Log.enable'])l.send(JSON.stringify({id:++nth,method:m}))}
async function ask(code,ms){if(!line)await connect();const id=++nth,r=await Promise.race([new Promise(f=>{open.set(id,f);line.send(JSON.stringify({id,method:'Runtime.evaluate',params:{expression:`(async()=>{${code}})()`,awaitPromise:true,returnByValue:true}}))}),wait(ms||90000).then(()=>({error:{message:'the page is silent'}}))]);
  if(r.error||r.result.exceptionDetails)throw new Error(r.error?r.error.message:String((r.result.exceptionDetails.exception||{}).description||r.result.exceptionDetails.text).split('\n')[0]);return r.result.result.value}
// ---------- what the page says about itself, four times a second. Another page has another start time
const STATE=`const get=f=>{try{return f()}catch(e){return null}};return{id:performance.timeOrigin,scr:get(()=>HZP.current()),ready:!!window.READY,talk:get(()=>!!HZTalk.playing()),fight:get(()=>!!HZAPP.fightOpen()),phase:get(()=>HZBattle.g.phase),sound:get(()=>{const i=SFX._.info();return i.ctx+' '+i.cur+' voices '+i.voices}),
  missing:get(()=>HZ_MISSING.length),coins:get(()=>HZP.S.coins),hidden:document.hidden,ask:!!document.querySelector('.ask .yes'),size:innerWidth+'x'+innerHeight+'@'+devicePixelRatio}`;
const ROBOT=require('../web/iphone/robot.js'),marks=new Set();let now={},page=0,good=false,busy=false,last='';
setInterval(async()=>{if(busy)return;busy=true;try{const s=await ask(STATE,15000);now=s;page=s.id;good=s.ready&&!!(s.scr||s.talk||s.fight);const z=[s.scr,s.talk,s.fight,s.phase,s.size,s.missing,s.ask].join();if(z!==last)say('    ',s);last=z;
  if(good&&marks.has('play')){if(s.talk)await ask('for(let i=0;i<6&&HZTalk.playing();i++){HZTalk.skip();await new Promise(r=>setTimeout(r,250))}');else if(s.fight)await ask(ROBOT)}}catch(e){good=false}busy=false},250);
// ---------- the hands
const js=async c=>{try{const v=await ask(c);return v===undefined?null:v}catch(e){say('BAD  no answer to',c.slice(0,90),e.message);return null}};
const start=()=>sh('am','start','-W','-n',APP+'/.MainActivity'),shot=async(n,still)=>{if(!still)await ask('await Promise.race([new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))),new Promise(r=>setTimeout(r,8000))])',15000).catch(()=>{});try{fs.writeFileSync(`${OUT}/${String(++pic).padStart(2,'0')}_${n}.png`,adb('exec-out','screencap','-p'))}catch(e){say('no picture of',n)}};let pic=0;
// the message that another app does not answer can lie over the game on a slow emulator
const clear=()=>{for(let i=0;i<5;i++){const m=/Application (?:Not Responding|Error): (\S+)/.exec(sh('dumpsys','window','windows'));if(!m)return;if(m[1].startsWith(APP))return ok('the game answers the system',false);say('closed:',m[0]);sh('am','broadcast','-a','android.intent.action.CLOSE_SYSTEM_DIALOGS')}};
const finger=async w=>{const[a,...r]=w.split(' '),n=r.map(Number),px=async(x,y)=>{const[W,H]=String(now.size||'').split('@')[0].split('x').map(Number),d=+String(now.size).split('@')[1];return[Math.round(x*W*d),Math.round(y*H*d)].map(String)};
  if(a==='tap'){clear();sh('input','tap',...await px(n[0],n[1]))}else if(a==='drag')sh('input','swipe',...await px(n[0],n[1]),...await px(n[2],n[3]),'700');else if(a==='icon')start();else if(a==='home')sh('input','keyevent','KEYCODE_HOME');else if(a==='shot')await shot(r[0])};
const ready=async()=>{const p=page;for(let i=0;i<1200;i++){if(page!==p&&good)return true;await wait(100)}say('BAD  the game does not start');return false},quit=async()=>{sh('am','force-stop',APP);good=false;await wait(1500)};
const until=async(f,sec)=>{for(let i=0;i<sec*5;i++){let v=null;try{v=f(now)}catch(e){}if(v)return v;await wait(200)}return false};
const memory=when=>{const L=sh('dumpsys','meminfo').split('\n').filter(l=>/^\s*[\d,]+K: (app\.horizons|com\.google\.android\.webview:sandboxed|com\.android\.webview:sandboxed|.*:sandboxed_process)/.test(l)),m=new Map(L.map(l=>/([\d,]+)K: (\S+)/.exec(l)).map(a=>[a[2],Math.round(+a[1].replace(/,/g,'')/1024)]));say('     memory in MB,',when+':',[...m].map(([k,v])=>k.split(':')[0].split('.').pop()+' '+v).join(', '))};

(async()=>{
 const v=/versionName=(\S+)/.exec(sh('dumpsys','package','com.google.android.webview')||'');say('Android',sh('getprop','ro.build.version.release')+', web view',v?v[1]:'?');
 if(process.env.SIZE)sh('wm','size',process.env.SIZE);if(process.env.DENSITY)sh('wm','density',process.env.DENSITY);sh('settings','put','secure','immersive_mode_confirmations','confirmed');sh('settings','put','global','hide_error_dialogs','1');
 // the emulators of Android 15 and 16 mix up the parts of a page that the web view draws with extra samples: menus look torn. Without these samples the pictures are right
 if(/1/.test(sh('getprop','ro.boot.qemu')+sh('getprop','ro.kernel.qemu'))){const f=path.join(OUT,'flags');fs.writeFileSync(f,'_ --gpu-rasterization-msaa-sample-count=0\n');adb('push',f,'/data/local/tmp/webview-command-line');sh('chmod','644','/data/local/tmp/webview-command-line');fs.unlinkSync(f)}
 say(String(adb('install','-r',APK)).trim());adb('logcat','-c');process.env.PARTS=process.env.PARTS||'fight win screens';
 await require('../web/iphone/play.js')({js,finger,ready,quit,say,wait,state:()=>now,mark:n=>marks.add(n),unmark:n=>marks.delete(n),whole:()=>true,ROBOT});memory('after all screens');

 // ---------- away and back on the main screen. Android asks for memory meanwhile, as it does on a small phone
 await js(`await HZP.root('lobby')`);await wait(3500);await shot('main');sh('input','keyevent','KEYCODE_HOME');ok('away: the game is hidden and silent',await until(s=>s.hidden&&!/^running/.test(s.sound||''),30),[now.hidden,now.sound]);
 try{sh('am','send-trim-memory',APP,'COMPLETE')}catch(e){say('     no trim:',String(e.message).split('\n').pop())}await wait(4000);await shot('away',1);start();ok('back: the main screen is still there',await until(s=>/^lobby/.test(s.scr||'')&&!s.hidden,30),now);ok('back: the sound goes on',await until(s=>/^running/.test(s.sound||''),20),now.sound);await wait(4000);await shot('main_back');
 // ---------- the back button
 await js(`await HZP.open('heroes',{})`);await until(s=>/^heroes/.test(s.scr),20);sh('input','keyevent','KEYCODE_BACK');ok('the back button closes a screen',await until(s=>/^lobby/.test(s.scr||''),20),now.scr);
 // ---------- closed and started again
 await js('HZP.S.coins=4321;HZP.save();await new Promise(r=>setTimeout(r,2500))');await quit();start();await ready();await wait(2500);await shot('again');ok('closed and started again: the same save',now.coins===4321,now.coins);
 await finger('tap .42 .62');await wait(1500);if(now.ask){await js(`const b=document.querySelector('.ask .no')||document.querySelector('.ask .yes');b.click()`);await wait(1000);await finger('tap .42 .62')}ok('and a tap opens the main screen',await until(s=>/^lobby/.test(s.scr||''),25),now.scr);await wait(3500);await shot('main_again');memory('at the end');
 const log=String(adb('logcat','-d'));fs.writeFileSync(OUT+'/log.txt',log);const broke=log.split('\n').filter(l=>/FATAL EXCEPTION|Fatal signal|ANR in|Renderer process .* (crash|kill)|Killing \d+:\S*(horizons|sandboxed)|Process \S*(horizons|sandboxed)\S* .*died|lowmemorykiller.*(horizons|sandboxed)/.test(l)&&!/(stop|from pid|remove task|isolated not needed)/.test(l));
 for(const l of broke.slice(0,20))say('     '+l.slice(0,300));const own=broke.filter(l=>/horizons|sandboxed|Fatal/.test(l));ok('nothing crashed',!own.length,own.length);
 // ---------- a phone that is short of memory takes the web view away: the game starts again by itself. (Only an emulator lets the test do that)
 let root=false;try{adb('root');await wait(4000);adb('wait-for-device');root=sh('id','-u')==='0'}catch(e){}
 const web=root?sh('ps','-A','-o','PID,NAME').split('\n').filter(l=>/webview.*sandboxed/.test(l)).map(l=>l.trim().split(/\s+/)[0]):[];
 if(web.length){sh('kill','-9',...web);await ready();await wait(2500);ok('the web view was taken away: the game starts again by itself, with the same save',now.coins===4321,now.coins);await shot('after_short_memory')}else say('     the web view cannot be taken away here');
})().catch(e=>{say('BAD  stopped:',e.stack);return shot('stopped',1)}).then(()=>{console.log(bad?'=== '+bad+' BAD':'=== all good');process.exit(bad?1:0)});
