// Makes the finished page, for the website and for the app: node game/tools/build.js [folder]     (default dist/www)
// All code in one file h.js, all styles in h.css, small pictures in a few packs (p0.json at the start, p1.json for the menus), large pictures and sounds as single files.
// Give a list of what changed since the last build: it compares with <folder>.last.json, so that only new files must be sent.
const fs=require('fs'),path=require('path'),crypto=require('crypto'),es=require('esbuild');
const G=path.join(__dirname,'..'),O=path.resolve(process.argv[2]||path.join(G,'..','dist','www')),rd=f=>fs.readFileSync(path.join(G,f),'utf8'),SMALL=30000;
fs.rmSync(O,{recursive:true,force:true});fs.mkdirSync(O+'/a',{recursive:true});
let html=rd('index.html');const arr=n=>new RegExp('\\b'+n+'=\\[([^\\]]*)\\]').exec(html)[1].split(',').map(s=>s.trim().replace(/'/g,''));
const CSS=arr('CSS'),JS=arr('JS'),SCR=arr('SCR'),there=f=>fs.existsSync(path.join(G,f));
const css=[...CSS,...SCR.map(s=>'screens/'+s)].map(f=>f+'.css').filter(there).map(f=>rd(f).replace(/url\((['"]?)\.\.\/a\//g,'url($1a/')).join('\n');
const inCss=new Set([...css.matchAll(/url\(['"]?a\/([a-zA-Z0-9_.]+)/g)].map(m=>m[1]));
// ---------- pictures
const START=/^(em|face|m|k|ic|sk|st|a|things|fx|fx2|eyes|gear|hr_r|tt|cl_eyes|bust|i|ul)[_.]/,packs={p0:[],p1:[]},single=[];
// pictures of heroes who cannot be there in the first minutes wait in the second pack
const W={};new Function('window',rd('data.js'))(W);const LATER=new Set(W.HZDATA.heroes.map(h=>h.id).filter(i=>!/^(brisa|teo|otta|ilo|marit|leander)$/.test(i))),later=f=>{const m=/^(?:face|a|eyes|sk|ul)_([a-z]+)[_.]/.exec(f);if(m)return LATER.has(m[1]);const e=/^em_([a-z]+)_/.exec(f);return !!e&&!/^(brisa|teo|otta|pip)$/.test(e[1])};   // the feelings of the first four are there from the start
// ---------- chapters that are still closed stay at home: their program text (the page starts faster), their pictures, music and sounds. LAST = the last open chapter in app.js
const LAST=+(/'2-9':'(\d+)-9'/.exec(rd('app.js'))||[0,99])[1],closed=f=>{const m=/^(?:foes|stages|rules|things|ch)(\d+)$/.exec(f);return !!m&&+m[1]>LAST};
const ORDER=W.HZDATA.heroes.map(h=>h.id),FIRST={},WHO={},USE={},SEEN={},first=(o,k,c)=>{o[k]=Math.min(o[k]||99,c)};
for(let c=1;c<40;c++){const n=c<2?'':c,f=G+'/foes'+n+'.js',s=G+'/stages'+n+'.js',h='ch'+c+'.js';delete global.window;
 if(c>1&&fs.existsSync(f)){const o=require(f);for(const v of Object.values(o.look||{}))first(FIRST,String(v).replace(/^~/,''),c)}                                              // the first chapter of an enemy
 if(fs.existsSync(s)){const m=require(s),A=typeof m.all==='function'?m.all():m.stages||m;for(const id in A)if(A[id]&&A[id].groups)first(SEEN,A[id].want||A[id].place,parseInt(id,10))}      // of a place
 if(there(h)){const x=rd(h);for(const q of x.matchAll(/["']?who["']?:\s*["']([A-Za-z0-9_ ]+)["']/g))first(WHO,q[1].toLowerCase(),c);for(const q of x.matchAll(/["']?bg["']?:\s*["']([a-z0-9_]+)["']/g))first(USE,q[1],c)}}      // of a story person and a story picture
for(const f of W.HZDATA.farm)first(SEEN,f.place,1);
const home=f=>{let m;if(m=/^things(\d+)\.webp$/.exec(f))return +m[1]>LAST;if(m=/^st_([a-z0-9]+)_/.exec(f))return SEEN[m[1]]>LAST;if(m=/^bg_([a-z0-9_]+)\.webp$/.exec(f))return USE[m[1]]>LAST;
 if(!(m=/^(a|full|face|em)_([a-z0-9_]+?)\.webp$/.exec(f)))return false;const n=m[1]==='em'?m[2].split('_')[0]:m[2];if(ORDER.includes(n))return false;return m[1]==='a'?FIRST[n]>LAST||+(/[a-z](\d+)$/.exec(n)||[0,0])[1]>LAST:WHO[n]>LAST};
// ---------- the pictures
for(const f of fs.readdirSync(G+'/a').sort()){if(/^bust_/.test(f)||home(f))continue;const b=fs.readFileSync(G+'/a/'+f);if(b.length>=SMALL||inCss.has(f)||!/\.webp$/.test(f)){fs.writeFileSync(O+'/a/'+f,b);single.push(f)}else packs[START.test(f)&&!later(f)?'p0':'p1'].push([f,b])}
// ---------- big pictures that are needed together lie in one pack too (a page holds at most 512 files): st_<place>[_<look>][_boss], b<chapter> = its story pictures, sp<n> = three hero pictures that follow each other in the list
const GRP={},put=(k,f)=>(GRP[k]=GRP[k]||[]).push(f),APP=rd('app.js'),KEEP=new Set(['load','quay_night','cave_hall','field_day','x_lantern','x_links',...[...(/PLACE=\{([^}]*)\}/.exec(APP)||[0,''])[1].matchAll(/:'([a-z0-9_]+)'/g)].map(m=>m[1])]);
// ha<n>, hf<n> = the fight figures and the big paintings of four heroes that follow each other in the list; e<chapter>[b, c ...] = the figures of the enemies of a chapter; pf<chapter> = the paintings of its story people
const four=(k,id)=>k+(1+(ORDER.indexOf(id)>>2)),SIZE={},part=(k,f)=>{const n=fs.statSync(O+'/a/'+f).size;let i=0;for(;;i++){const q=k+(i?String.fromCharCode(97+i):'');if(!SIZE[q]||SIZE[q]+n<900000){SIZE[q]=(SIZE[q]||0)+n;return q}}};
for(const f of single.slice()){if(inCss.has(f))continue;let m,k;if(m=/^st_([a-z0-9]+)_(.*)\.webp$/.exec(f)){const q=m[2].split('_'),l=q.filter(x=>!/^(sky|far|mid|ground|front|glow|gear\d*|boss\d*)$/.test(x));k='st_'+[m[1],...l].join('_')+(/_?boss/.test(m[2])&&there('a/st_'+m[1]+'_ground.webp')?'_boss':'')}else if((m=/^bg_([a-z0-9_]+)\.webp$/.exec(f))&&!KEEP.has(m[1])&&USE[m[1]])k='b'+USE[m[1]];else if((m=/^sp_([a-z]+)\.webp$/.exec(f))&&ORDER.includes(m[1]))k='sp'+(1+(ORDER.indexOf(m[1])/3|0));else if(m=/^(a|full)_([a-z0-9_]+)\.webp$/.exec(f)){const n=m[2];if(ORDER.includes(n))k=four(m[1]==='a'?'ha':'hf',n);else if(m[1]==='a')k=part('e'+(FIRST[n]||(['snagling','crab','gull','winchhand','hats','merrigo','king'].includes(n)?1:0)),f);else k='pf'+(WHO[n]||0)}if(k)put(k,f)}
for(const k in GRP){if(GRP[k].length<2){delete GRP[k];continue}fs.writeFileSync(`${O}/${k}.json`,JSON.stringify(Object.fromEntries(GRP[k].map(f=>[f,fs.readFileSync(O+'/a/'+f).toString('base64')]))));for(const f of GRP[k]){fs.unlinkSync(O+'/a/'+f);single.splice(single.indexOf(f),1)}}
// the viewer of the page takes no .bin, so a pack is a JSON file with the pictures as text. A picture is unpacked when it is asked for the first time
for(const k in packs)fs.writeFileSync(`${O}/${k}.json`,JSON.stringify(Object.fromEntries(packs[k].map(([f,b])=>[f,b.toString('base64')]))));
const loader=`window.HZ_FILES=window.HZ_FILES||{};(function(){var W={};
function put(n,t){var u=null;Object.defineProperty(HZ_FILES,n,{configurable:true,enumerable:true,get:function(){if(u)return u;var s=atob(t),b=new Uint8Array(s.length),i=s.length;while(i--)b[i]=s.charCodeAt(i);t=null;return u=URL.createObjectURL(new Blob([b],{type:'image/webp'}))}})}
window.HZPACK=function(k){return W[k]||(W[k]=(async function(){for(var n=0;n<4;n++){try{var r=await fetch(k+'.json');if(!r.ok)throw new Error('status '+r.status);var o=await r.json();for(var q in o)put(q,o[q]);return 1}catch(e){console.warn('pack',k,e&&e.message);await new Promise(function(g){setTimeout(g,500*(n+1))})}}W[k]=null;return 0})())}})();
(function(){var D=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src'),IN={},G=${JSON.stringify(GRP)};if(!D||!D.set)return;for(var k in G)G[k].forEach(function(n){IN[n]=k});
Object.defineProperty(HTMLImageElement.prototype,'src',{configurable:true,enumerable:true,get:function(){return D.get.call(this)},set:function(v){var i=this,m=/(?:^|\\/)a\\/([\\w.]+)$/.exec(v),n=m&&m[1],k=n&&IN[n];i._src=v;if(!k){D.set.call(i,v);return}
if(Object.prototype.hasOwnProperty.call(HZ_FILES,n)){D.set.call(i,HZ_FILES[n]);return}HZPACK(k).then(function(){if(i._src===v)D.set.call(i,HZ_FILES[n]||v)})}});
function one(e){var g=e.tagName==='IMG',t=e.getAttribute&&e.getAttribute(g?'src':'style'),m,R=/(?:^|["'(\\/])a\\/([\\w.]+)/g;if(!t)return;while(m=R.exec(t))(function(n){var k=IN[n];if(!k)return;if(g){if(!/^blob:/.test(e.currentSrc||''))e.src='a/'+n;return}
HZPACK(k).then(function(){var u=HZ_FILES[n],w=e.getAttribute('style')||'';if(u&&w.indexOf('a/'+n)>=0)e.setAttribute('style',w.split('a/'+n).join(u))})})(m[1])}
function all(e){if(e.nodeType!==1)return;one(e);if(e.firstElementChild){var L=e.querySelectorAll('img[src^="a/"],[style*="a/"]');for(var j=0;j<L.length;j++)one(L[j])}}
if(window.MutationObserver)new MutationObserver(function(M){for(var q=0;q<M.length;q++){var A=M[q].addedNodes;for(var j=0;j<A.length;j++)all(A[j])}}).observe(document.documentElement,{childList:true,subtree:true})})();`;
// ---------- code
const min=(c,n)=>es.transformSync(c,{minify:true,target:'es2020',charset:'utf8',legalComments:'none'}).code;
const sounds=t=>{const q={};new Function('window',t)(q);for(const f in q.HZ_SFX)if(+(/^sfx_ch(\d+)\.mp3$/.exec(f)||[0,0])[1]>LAST)delete q.HZ_SFX[f];return`window.HZ_SFX=${JSON.stringify(q.HZ_SFX)};window.HZ_SFX_MARK=${q.HZ_SFX_MARK};`};      // the table of the sounds, without closed chapters: a sound that is not there must not be asked for
const js=[min(loader)].concat([...JS.filter(f=>!closed(f)),...SCR.map(s=>'screens/'+s),'app'].map(f=>f+'.js').filter(there).map(f=>f==='data.js'?rd(f):f==='sfx_map.js'?sounds(rd(f)):min(rd(f),f))).join('\n;');
fs.writeFileSync(O+'/h.js',js);fs.writeFileSync(O+'/h.css',es.transformSync(css,{loader:'css',minify:true,target:['safari14','chrome90'],charset:'utf8'}).code);
html=html.replace(/var CSS=\[[^\]]*\],\s*JS=\[[^\]]*\],\s*SCR=\[[^\]]*\];/,"var CSS=['h'],JS=['h'],SCR=[];").replace(",[js('app')]","").replace("sum=CSS.length+JS.length+SCR.length*2+1+6;","sum=CSS.length+JS.length+6+4;")
 .replace("await Promise.all(all);","await Promise.all(all);if(window.HZPACK){if(!await HZPACK('p0')){say.textContent='The pictures did not arrive. Please load the page again.';return}step(4)}");
if(!/HZPACK\('p0'\)/.test(html)||/js\('app'\)/.test(html))throw new Error('index.html has changed: look at build.js');
fs.writeFileSync(O+'/index.html',html);
// music and sounds of chapters that are still closed stay at home (a page holds at most 512 files). 
const MUS={5:'cliffs keech keech2',6:'ink queue queue2',7:'paper letters stag stag2',8:'rain terrace letters8 march8 toll toll2',9:'archive index index2',10:'struck roofs crail crail2',11:'sails lamps mainsail mainsail2',12:'masts nightmasts lookout lookout2',13:'reef moss tuesday heldnote heldnote2',14:'promise sleepers courses sixty sixty2',15:'hour lowdecks firstcut saveyour chainwright chainwright2',16:'coldroad soup whisper nine plough plough2',17:'minesong tubs seam roundtrip canary canary2',18:'bricksong catchwork monday bedfour overtime overtime2',19:'leftstair fourteen notches grindstone sisters sisters2',20:'drumhall readaloud signatures hushed winchqueen winchqueen2',21:'slackwater untilnoon flockmoves sayhello eveningcount eveningcount2',22:'oldhelm threedegrees keptwarm wrongway captainsminute captainsminute2'},CLOSED=new Set(Object.keys(MUS).filter(c=>+c>LAST).flatMap(c=>MUS[c].split(' ').map(n=>'mus_'+n+'.mp3')));
for(const f of fs.readdirSync(G))if(/\.mp3$/.test(f)&&!CLOSED.has(f)&&!(+(/^sfx_ch(\d+)\.mp3$/.exec(f)||[0,0])[1]>LAST))fs.copyFileSync(G+'/'+f,O+'/'+f);
// ---------- what is new
const sums={};const walk=d=>{for(const f of fs.readdirSync(O+'/'+d)){const q=d?d+'/'+f:f;if(fs.statSync(O+'/'+q).isDirectory())walk(q);else sums[q]=crypto.createHash('sha256').update(fs.readFileSync(O+'/'+q)).digest('hex')}};walk('');
let old={};try{old=JSON.parse(fs.readFileSync(O+'.last.json','utf8'))}catch(e){}
const neu=Object.keys(sums).filter(k=>old[k]!==sums[k]),gone=Object.keys(old).filter(k=>!sums[k]);fs.writeFileSync(O+'.now.json',JSON.stringify(sums));
const kb=f=>Math.round(fs.statSync(O+'/'+f).size/1024);let all=0;for(const k in sums)all+=kb(k);
console.log('files',Object.keys(sums).length,'KB',all,'| h.js',kb('h.js'),'h.css',kb('h.css'),'p0',kb('p0.json'),packs.p0.length,'p1',kb('p1.json'),packs.p1.length,'| packs',Object.keys(GRP).map(k=>k+' '+GRP[k].length+'/'+kb(k+'.json')+'K').join(', '));
if(Object.keys(sums).length>505)console.log('TOO MANY FILES: a page holds at most 512');console.log('new or changed',neu.length);fs.writeFileSync(O+'.new.txt',neu.join('\n'));fs.writeFileSync(O+'.gone.txt',gone.join('\n'));if(gone.length)console.log('gone',gone.join(' '));
