// Horizons: the saved game. window.HZSAVE
// The save lies in localStorage, with an older copy beside it. A second place (an account, a server) can be joined in host(): the game never waits
// longer than 3 s for it, and a save that lies there is never overwritten before it was read.
(function(){
'use strict';
const KEY='horizons.save',OLD='horizons.save.other',NEW='horizons.save.new',BAD='horizons.save.bad',V=1;
const Z={state:'local',err:'',reads:0,writes:0};
let now=null,sent='',dirty=false,read=false,busy=false,last=0,timer=0,remote=null,adapter=null,onFar=null,far=null,mine=null,told=false;      // mine = the text in the browser that this page read or wrote last

// ---------- the second copy in the browser. It can be missing (private window, blocked storage)
const LS={get(k){try{return window.localStorage.getItem(k)}catch(e){return null}},set(k,v){try{window.localStorage.setItem(k,v);return true}catch(e){return false}},del(k){try{window.localStorage.removeItem(k)}catch(e){}}};
// the time since the page was opened. The clock of the phone may be changed by the player, this one may not
const tick=()=>performance.now();
const good=t=>{try{const o=JSON.parse(t);return!!o&&typeof o==='object'&&!Array.isArray(o)}catch(e){return false}};
const parse=r=>{if(!r)return null;let q=null;try{q=JSON.parse(r)}catch(e){return null}if(!q||typeof q.text!=='string')q={text:r,t:0,v:V};return good(q.text)?q:null};
// writes the game into the browser. Full storage: the older copies go first. If nothing helps, the player gets one word about it
function store(){const r=JSON.stringify(now),was=LS.get(KEY);
 if(was!==null&&mine!==null&&was!==mine&&was!==r)LS.set(OLD,was);                   // a second open page has saved in between: its game stays as the second copy
 let ok=LS.set(KEY,r);if(!ok){LS.del(BAD);LS.del(OLD);ok=LS.set(KEY,r)}
 if(ok){mine=r;return true}Z.err=Z.err||'no localStorage';if(!told&&!adapter){told=true;setTimeout(()=>{if(!adapter&&window.HZP&&HZP.toast&&HZP.top)HZP.toast('This browser keeps no save. Copy yours in the settings.',5200)},6000)}return false}

// ---------- a second place for the save: host() -> {get() -> {text,t,v} or null, set(value)} or null when there is none. Both may throw. This game keeps everything on the device
const host=async()=>null;

// ---------- how far a save is: cleared stages, then all wins, then the time
const far3=q=>{let s={};try{s=JSON.parse(q.text)}catch(e){}const st=s.stages||{};return[Object.keys(st).filter(k=>st[k]&&st[k].clears>0).length,s.clearsAll|0,q.t||0]};
const more=(a,b)=>{const x=far3(a),y=far3(b);for(let i=0;i<3;i++)if(x[i]!==y[i])return x[i]>y[i];return false};
const same=(a,b)=>a&&b&&a.text===b.text;
Z.progress=text=>far3({text,t:0}).slice(0,2);

// ---------- start. Gives the save of the browser at once: {text,t,v} or null
// A damaged save goes aside (it is not thrown away), and the second copy takes its place
Z.local=()=>{const r=LS.get(KEY);if(!r)return null;const q=parse(r);if(q)return q;LS.set(BAD,r);return parse(LS.get(OLD))};
// asks the host. Waits at most ms, then gives null and calls later(save) when a farther save comes after that
Z.begin=(ms,later)=>{now=Z.local();mine=LS.get(KEY);onFar=later;let done=false;
 const job=(async()=>{try{adapter=await host();if(!adapter){Z.state='local';return null}Z.reads++;remote=await adapter.get();read=true;Z.state='host';if(remote)sent=remote.text;return remote}catch(e){Z.err=String(e&&e.message||e);Z.state='local';return null}})();
 const first=job.then(r=>{const good=r&&(!now||more(r,now))&&!same(r,now)&&(r.t||0)>=(+LS.get(NEW)||0)?r:null;if(done){if(good&&onFar){far=good;onFar(good)}else plan()}return good});
 return Promise.race([first,new Promise(r=>setTimeout(()=>r(null),Math.min(ms,300)))]).then(r=>{done=true;if(r)now=r;else plan();return r})};
// the player took the save of the host / stays with his own (the other one is kept in the browser)
Z.take=q=>{far=null;const a=now&&!same(now,q)?now:Z.local();if(a&&!same(a,q))LS.set(OLD,JSON.stringify(a));now=q;mine=LS.get(KEY);store();plan()};
Z.leave=q=>{far=null;mine=LS.get(KEY);store();LS.set(OLD,JSON.stringify(q));plan()};
// the game is open in two pages: the page that comes back to the front looks if the other one went on, and then asks which game to play
function look(){if(!now||far||!onFar)return;const r=LS.get(KEY);if(r===null||r===mine)return;mine=r;const q=parse(r);if(!q||same(q,now))return;if(more(q,now)){far=q;LS.set(OLD,r);onFar(q)}}

// ---------- keep(text): at once into the browser, a little later into the host (one write at a time, at most one in 5 s)
Z.keep=text=>{if(now&&now.text===text)return;now={text,t:Date.now(),v:V};store();plan();
 if(!asked){asked=true;try{const s=navigator.storage;if(s&&s.persist&&!/firefox/i.test(navigator.userAgent))s.persist().catch(()=>0)}catch(e){}}};      // please do not throw this away when the phone gets full. Firefox would ask the player, so not there
let asked=false;
function plan(){dirty=!!now&&now.text!==sent;if(!dirty||!read||!adapter||far||busy||timer)return;timer=setTimeout(()=>{timer=0;write()},Math.max(300,Math.min(66000,last+5000-tick())))}
async function write(){if(busy||!dirty||!read||!adapter||far||!now)return;busy=true;const q=now;last=tick();try{await Promise.race([adapter.set({text:q.text,t:q.t,v:V}),new Promise((r,no)=>setTimeout(()=>no(new Error('the store did not answer')),20000))]);sent=q.text;Z.writes++;Z.err='';Z.fail=0}catch(e){Z.err=String(e&&e.message||e);Z.fail=(Z.fail||0)+1;last=tick()+Math.min(60000,5000*Z.fail)}busy=false;plan()}
Z.flush=()=>{clearTimeout(timer);timer=0;return write()};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')Z.flush();else look()});window.addEventListener('pagehide',()=>Z.flush());window.addEventListener('focus',look);window.addEventListener('pageshow',e=>{if(e.persisted)look()});

// ---------- the save as text, for the settings. 'HZ1.' + the save in letters that every chat keeps + a check number
const sum=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h.toString(36)};
Z.export=()=>{const t=now?now.text:HZP&&HZP.S&&HZP.C?HZP.C.save(HZP.S):'';return'HZ1.'+btoa(unescape(encodeURIComponent(t)))+'.'+sum(t)};
// gives {ok:true,text} or {ok:false,why}. It changes nothing
Z.read=code=>{const m=/HZ1\.([A-Za-z0-9+/=\s]+)\.([a-z0-9]+)/.exec(String(code||''));if(m)try{const t=decodeURIComponent(escape(atob(m[1].replace(/\s+/g,''))));return sum(t)===m[2]?{ok:true,text:t}:{ok:false,why:'broken'}}catch(e){return{ok:false,why:'broken'}}const s=String(code||'').trim();if(s[0]==='{')try{JSON.parse(s);return{ok:true,text:s}}catch(e){}return{ok:false,why:'broken'}};
// reads the text, takes it as the game and goes to the main screen. The old game stays in the browser as the second copy
Z.import=code=>{const r=Z.read(code);if(!r.ok)return r;const P=window.HZP,q=P.C.load(r.text);if(!q.ok)return{ok:false,why:'broken'};if(now)LS.set(OLD,JSON.stringify(now));P.S=q.S;Z.keep(P.C.save(P.S));return{ok:true,fixed:q.fixed}};
Z.other=()=>{try{return JSON.parse(LS.get(OLD))}catch(e){return null}};
// before a new game: the old one becomes the second copy, and an older save of the host does not come back
Z.wipe=()=>{if(now)LS.set(OLD,JSON.stringify(now));LS.set(NEW,String(Date.now()))};
window.HZSAVE=Z;
})();
