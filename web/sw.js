// Horizons: keeps the files of the game on the phone, so that it starts without internet. web/build.js writes the version and the list of files.
// All files lie in one box, each under its name and the check sum of its content. So a new version fetches only what has changed,
// a download that was cut off goes on where it stopped, and a running game never gets half of a new version.
const VERSION='@VERSION@',LIST={/*LIST*/},BOX='horizons-files',BASE=self.registration.scope,DIR=new URL(BASE).pathname,WHOLE=BASE+'whole';      // WHOLE = the mark that says: every file is here
const FIRST=['index.html','web.js'],CORE=[...FIRST,'h.js','h.css'],place=p=>BASE+p+'?h='+LIST[p][0];
const KIND={js:'text/javascript',css:'text/css',html:'text/html; charset=utf-8',json:'application/json',webmanifest:'application/manifest+json',png:'image/png',webp:'image/webp',jpg:'image/jpeg',mp3:'audio/mpeg',woff2:'font/woff2',txt:'text/plain'};
const sum=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].slice(0,8).map(x=>x.toString(16).padStart(2,'0')).join('');
const answer=(p,b)=>new Response(b,{headers:{'content-type':KIND[p.split('.').pop()]||'application/octet-stream','content-length':b.byteLength,'accept-ranges':'bytes'}});

// a file from the internet, but only when it belongs to this version
async function load(p){for(const cache of['no-cache','reload']){const r=await fetch(BASE+p,{cache});if(!r.ok)throw new Error(p+' '+r.status);const b=await r.arrayBuffer();if(await sum(b)===LIST[p][0])return b}throw new Error(p+' belongs to another version')}

// The first visit takes only the page itself: the game asks for the rest, or web.js brings everything. When the phone already has the whole game, a new version is fetched completely before it takes over.
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const box=await caches.open(BOX),have=new Set((await box.keys()).map(q=>q.url)),want=(have.has(WHOLE)?Object.keys(LIST):have.size?CORE:FIRST).filter(p=>!have.has(place(p)));
  const next=async()=>{for(let p=want.shift();p;p=want.shift())await box.put(place(p),answer(p,await load(p)))};
  await Promise.all([next(),next(),next(),next()]);
})()));

self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const box=await caches.open(BOX),mine=new Set([WHOLE,...Object.keys(LIST).map(place)]);
  for(const q of await box.keys())if(!mine.has(q.url))await box.delete(q);       // files of the version before
  await self.clients.claim();
})()));

self.addEventListener('message',e=>{if(e.data==='go')self.skipWaiting()});

self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET'||!q.url.startsWith(BASE)||u.search==='?load')return;       // ?load = web.js fetches and keeps this one itself
  const p=decodeURIComponent(u.pathname.slice(DIR.length))||'index.html';if(!LIST[p])return;
  e.respondWith(give(p,q.headers.get('range'),job=>{try{e.waitUntil(job)}catch(x){}}));
});
async function give(p,range,later){
  const box=await caches.open(BOX),old=await box.match(place(p));
  if(old)return range?part(old,range):old;
  const r=await fetch(BASE+p,{cache:'no-cache'});if(!r.ok)return r;
  const b=await r.arrayBuffer();later(sum(b).then(s=>s===LIST[p][0]?box.put(place(p),answer(p,b)):0).catch(()=>0));
  return range?part(answer(p,b),range):answer(p,b);
}
// Safari plays a sound only when it can ask for a piece of the file
async function part(r,range){
  const b=await r.arrayBuffer(),n=b.byteLength,m=/bytes=(\d*)-(\d*)/.exec(range)||['','0',''],from=m[1]?+m[1]:Math.max(0,n-(+m[2]||n)),to=m[1]&&m[2]?Math.min(n-1,+m[2]):n-1;
  if(from>to)return new Response(null,{status:416,headers:{'content-range':'bytes */'+n}});
  return new Response(b.slice(from,to+1),{status:206,headers:{'content-type':r.headers.get('content-type'),'content-length':to-from+1,'content-range':`bytes ${from}-${to}/${n}`,'accept-ranges':'bytes'}});
}
