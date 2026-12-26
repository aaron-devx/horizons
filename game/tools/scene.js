// pictures of a story scene:  node tools/scene.js sc_101b 0,2,4 [last=5-9]    line numbers, pictures shots/<scene>_<line>.png   (V=1200x540x1)
const {chromium}=require('playwright');const fs=require('fs');fs.mkdirSync('shots',{recursive:true});
(async()=>{const [w,h,d]=(process.env.V||'1200x540x1').split('x').map(Number),id=process.argv[2],want=(process.argv[3]||'0').split(',').map(Number);
const b=await chromium.launch({channel:'chrome',args:['--no-sandbox','--allow-file-access-from-files']});const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:d||1,hasTouch:true}),p=await c.newPage();
p.on('console',m=>{if(m.type()==='error'&&!/ERR_FILE_NOT_FOUND/.test(m.text()))console.log('ERR',m.text().slice(0,200))});p.on('pageerror',e=>console.log('PAGEERR',e.message));
await p.goto('file://'+__dirname+'/../index.html?stub=1&ch5=1');await p.waitForFunction('window.HZP&&HZP.story&&window.HZTalk',{timeout:15000}).catch(()=>console.log('not ready'));await p.waitForTimeout(300);
await p.evaluate(i=>{HZP.story(i)},id);await p.waitForTimeout(900);const max=Math.max(...want);let n=0;
for(let k=0;k<400;k++){const l=await p.evaluate('[HZTalk.playing(),HZTalk.line(),!!document.querySelector(".hzt.choose")]');if(!l[0])break;if(l[1]>max)break;if(l[2]){const q=await p.$('.hzt.choose button,.hzt.choose .opt,.hzt.choose .c');if(q)await q.click().catch(()=>{});else break}
 if(want.includes(l[1])){want.splice(want.indexOf(l[1]),1);await p.evaluate('HZTalk.tap()');await p.waitForTimeout(650);await p.screenshot({path:`shots/${id}_${l[1]}.png`});console.log(`shots/${id}_${l[1]}.png`);n++}
 await p.evaluate('HZTalk.tap()');await p.waitForTimeout(70)}
console.log(n,'pictures');await b.close()})()
