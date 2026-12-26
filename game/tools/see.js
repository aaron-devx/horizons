// pictures of one screen in Chrome:  node tools/see.js '<name of the picture>' '<query for dev.html>' '<steps as JSON>'
// V=1200x540x1 (css width x height x dots). steps: {"tap":".css"} {"wait":ms} {"js":"..."} {"shot":"name"} {"drag":[x1,y1,x2,y2]}   pictures go to shots/
const {chromium}=require('playwright');const fs=require('fs');fs.mkdirSync('shots',{recursive:true});
(async()=>{const [w,h,d]=(process.env.V||'1200x540x1').split('x').map(Number),name=process.argv[2]||'see';
const b=await chromium.launch({channel:'chrome',args:['--no-sandbox','--allow-file-access-from-files']});
const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:d||1,hasTouch:true});const p=await c.newPage();p.on('console',m=>{if(m.type()==='error'&&!/ERR_FILE_NOT_FOUND/.test(m.text()))console.log('ERR',m.text())});p.on('pageerror',e=>console.log('PAGEERR',e.message,(e.stack||'').split('\n').slice(1,3).join(' | ')));
await p.goto('file://'+__dirname+'/../dev.html?'+(process.argv[3]||''));await p.waitForFunction('window.READY',{timeout:15000}).catch(()=>console.log('not ready'));await p.waitForTimeout(500);
const steps=JSON.parse(process.argv[4]||'[]');if(!steps.length)steps.push({shot:name});
for(const s of steps){if(s.tap)await p.locator(s.tap).first().tap({timeout:4000}).catch(e=>console.log('no tap',s.tap,e.message.split('\n')[0]));if(s.drag){const[a,e,f,g]=s.drag;await p.mouse.move(a,e);await p.mouse.down();for(let i=1;i<=8;i++)await p.mouse.move(a+(f-a)*i/8,e+(g-e)*i/8);await p.mouse.up()}
 if(s.wait)await p.waitForTimeout(s.wait);if(s.js)console.log(JSON.stringify(await p.evaluate(s.js)));if(s.shot){await p.waitForTimeout(250);await p.screenshot({path:`shots/${s.shot}.png`});console.log('shots/'+s.shot+'.png')}}
await b.close()})()
