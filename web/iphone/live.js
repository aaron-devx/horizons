// The website that is online, played on the simulated iPhone: node live.js <address>. Steps.swift is the finger, as with serve.js.
// The page cannot tell anything here, so the pictures are the result: saving, the whole game, the first story, and the same without internet.
const fs=require('fs'),{execSync}=require('child_process'),D=process.env.PHONE||'/tmp/phone',U=process.argv[2],t0=Date.now();fs.mkdirSync(D,{recursive:true});
const say=(...a)=>console.log(((Date.now()-t0)/1000).toFixed(1).padStart(6),...a),nap=s=>new Promise(r=>setTimeout(r,s*1000)),has=n=>fs.existsSync(D+'/'+n),gone=n=>{try{fs.unlinkSync(D+'/'+n)}catch(e){}},run=c=>{try{return String(execSync(c,{timeout:60000}))}catch(e){say(c.slice(0,60),String(e.message).split('\n')[0]);return''}};
const finger=async w=>{say(w);gone('did');fs.writeFileSync(D+'/do.new',w);fs.renameSync(D+'/do.new',D+'/do');for(let i=0;i<1200&&!has('did');i++)await nap(.1);if(!has('did'))say('BAD  the finger does not answer',w)};
(async()=>{
 const r=await fetch(U);say('the website',U,'answers',r.status,r.headers.get('content-type'));if(!r.ok)say('BAD  it is not online');
 await nap(25);fs.writeFileSync(D+'/safari','');while(!has('hand'))await nap(.3);
 await finger('icon');await nap(6);await finger('shot first');await finger('left');await nap(4);await finger('shot turned');for(let i=1;i<7;i++){await nap(25);await finger('shot saving_'+i)}
 await finger('tap .42 .62');await nap(6);await finger('shot story');
 // from now on the Mac does not find the address: no internet for the game
 run(`echo "127.0.0.1 ${new URL(U).hostname}" | sudo tee -a /etc/hosts`);run('sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder');
 await finger('home');await nap(2);for(const a of run('xcrun simctl spawn booted launchctl list').split('\n').map(x=>(/UIKitApplication:([\w.-]*)/.exec(x)||[])[1]).filter(a=>/web/i.test(a||'')&&!/xctrunner/.test(a)))run('xcrun simctl terminate booted '+a);
 await finger('icon');await nap(8);await finger('left');await nap(4);await finger('shot offline');await finger('tap .42 .62');await nap(6);await finger('shot offline_story');
 say('=== all good: now look at the pictures');await finger('end')})().catch(e=>{say('BAD ',e.stack);return finger('end')});
