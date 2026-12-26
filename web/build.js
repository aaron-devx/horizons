// Makes the website: node web/build.js [folder]     (default dist/site)
// It is the finished page (game/tools/build.js) and the parts with which a phone keeps the game like an app: icons, description, web.js, sw.js.
const fs=require('fs'),path=require('path'),crypto=require('crypto'),{execFileSync}=require('child_process');
const H=__dirname,O=path.resolve(process.argv[2]||path.join(H,'..','dist','site')),URL='https://aaron-devx.github.io/horizons/',rd=f=>fs.readFileSync(path.join(H,f),'utf8');
execFileSync(process.execPath,[path.join(H,'../game/tools/build.js'),O],{stdio:'inherit'});
const once=(t,a,b)=>{if(t.split(a).length!==2)throw new Error('expected exactly once: '+a);return t.replace(a,()=>b)},put=(f,t)=>fs.writeFileSync(path.join(O,f),t),out=f=>fs.readFileSync(path.join(O,f));
fs.mkdirSync(O+'/icons',{recursive:true});for(const f of fs.readdirSync(H+'/icons'))fs.copyFileSync(`${H}/icons/${f}`,`${O}/icons/${f}`);
put('manifest.webmanifest',rd('manifest.webmanifest'));
// ---------- the page: a name and a picture for a shared link, the icon, and web.js before the game starts
const SAY='A party action RPG on floating islands. 108 heroes, no ads, no account. Plays without internet.';
const HEAD=`<meta name="description" content="${SAY}"><meta name="apple-mobile-web-app-title" content="Horizons"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png"><link rel="apple-touch-icon" href="icons/apple-180.png">
<meta property="og:type" content="website"><meta property="og:title" content="Horizons"><meta property="og:description" content="${SAY}"><meta property="og:url" content="${URL}"><meta property="og:image" content="${URL}icons/share.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
`;
let page=once(String(out('index.html')),'<style>',HEAD+'<style>');page=once(page,'<script>','<script src="web.js"></script>\n<script>');if(!/HZ_BEFORE/.test(page))throw new Error('index.html does not wait for HZ_BEFORE');put('index.html',page);
// ---------- the list of all files: {name: [check sum, size]}. What is needed first stands first
const all=[],walk=d=>{for(const f of fs.readdirSync(path.join(O,d)).sort()){const q=d?d+'/'+f:f;if(fs.statSync(path.join(O,q)).isDirectory())walk(q);else all.push(q)}};walk('');
const near=f=>{if(/^(h\.|p0|index|web)|woff2|bg_|tt_/.test(f))return 0;if(/^p1|^sfx_(?!ch)|lobby|calm|fight|^a\/(lb_|st_)/.test(f))return 1;const m=/^(?:e|b|sfx_ch)(\d)/.exec(f);return m?1+ +m[1]:/^mus_/.test(f)?4:/^(ha|hf|sp)/.test(f)?8:7};
const files=all.filter(f=>f!=='sw.js'&&!/\.txt$|share\.jpg$/.test(f)).sort((a,b)=>near(a)-near(b)||(a<b?-1:1)),one=f=>{const b=out(f);return[crypto.createHash('sha256').update(b).digest('hex').slice(0,16),b.length]},text=L=>L.map(f=>JSON.stringify(f)+':'+JSON.stringify(one(f))).join(',');
const es=require('esbuild'),min=t=>es.transformSync(t,{minify:true,target:'es2020',charset:'utf8',legalComments:'none'}).code;
put('web.js',min(once(rd('web.js'),'/*LIST*/',text(files.filter(f=>f!=='index.html')))));
const L=[...files.filter(f=>f!=='web.js'),'web.js'],list=text(L),version=crypto.createHash('sha256').update(list).digest('hex').slice(0,10);
put('sw.js',min(once(once(rd('sw.js'),'/*LIST*/',list),'@VERSION@',version)));
console.log('website',L.length+1,'files',(L.reduce((n,f)=>n+one(f)[1],0)/1e6).toFixed(1)+' MB','version',version);
