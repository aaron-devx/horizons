// A robot plays fights by touch in Chrome and checks every button.
//   node tools/fight_robot.js                      buttons on four screens, then a fight to the end on each
//   node tools/fight_robot.js buttons              only the buttons on four screens
//   node tools/fight_robot.js 'stage=1-9&party=otta,brisa,teo,leander' 1200x540x1 [turbo]     only this fight on this screen
const {chromium}=require('playwright'),fs=require('fs');fs.mkdirSync('shots',{recursive:true});
const SIZES=['1200x540x1','960x540x1','720x540x1','412x915x1'],PARTY=['otta,brisa,teo,ilo','marit,lemuel,eppie,radek','ogden,lindy,orso','brisa,quinta'];
let bad=0;const say=(...a)=>console.log(...a),fail=t=>{bad++;say('  FAIL',t)};
async function page(b,size,q){const[w,h,d]=size.split('x').map(Number),c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:d||1,hasTouch:true}),p=await c.newPage();
 p.on('console',m=>{if(m.type()==='error'&&!/ERR_FILE_NOT_FOUND/.test(m.text()))fail('console: '+m.text().slice(0,300))});p.on('pageerror',e=>fail('error: '+e.message+' '+(e.stack||'').split('\n')[1]));
 await p.goto('file://'+__dirname+'/../fight.html?'+q);await p.waitForFunction('window.READY',{timeout:25000}).catch(()=>fail('the fight did not open'));
 const cdp=await c.newCDPSession(p),css=(x,y)=>p.evaluate(([x,y])=>{const P=HZP;return P.rot?[innerWidth-y*P.U,x*P.U]:[x*P.U,y*P.U]},[x,y]);
 const touch=(type,L)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:L.map(([x,y,id])=>({x,y,id:id||0}))});
 const tap=async(x,y)=>{const[a,e]=await css(x,y);await p.touchscreen.tap(a,e)};
 return{p,c,css,touch,tap}}
async function buttons(b,size,party){say('buttons',size,party);const{p,c,css,touch,tap}=await page(b,size,'stage=1-4&own=1&rules=0&seed=5&party='+party);const T='HZBattle.test',ev=f=>p.evaluate(f);
 await ev(`HZBattle.g.order({type:'next'})`);await p.waitForFunction(`HZBattle.g.phase==='fight'`,{timeout:15000}).catch(()=>fail('no fight'));
 await ev(`(()=>{const f=HZBattle.g.order;window.WHY=[];HZBattle.g.order=function(q){const r=f.call(this,q);if(r&&r.ok===false)WHY.push(q.type+' '+(q.hero==null?'':q.hero)+' '+r.why);return r}})()`);
 const calm=`(()=>{const g=HZBattle.g;g.sp=8;for(const h of g.heroes){h.hp=h.hpMax;h.down=false;h.lock=0;h.fx.stun=0;h.queue=0;h.ult=100;h.ready=h.hasUlt;for(const s of h.skills)s.cd=0}g._queue.length=0;g.cut=null;g._ultBusy=0;g.party.charge=100;for(const e of g.enemies)e.hp=e.hpMax})()`;
 const spots=await ev(`${T}.spots.map(s=>({k:s.k,i:s.i,j:s.j,x:s.x,y:s.y}))`),U=await ev('HZP.U');let n=0;
 for(const s of spots)for(const off of [[0,0],[-20,14]]){await ev(calm);await p.waitForTimeout(30);await ev(calm);const was=await ev(`(WHY.length=0,{sk:HZBattle.g.stat.skills,au:HZBattle.g.auto,two:${T}.two,ul:HZBattle.g.stat.ults})`);await tap(s.x+off[0],s.y+off[1]);await p.waitForTimeout(70);
  let r,good;for(let w=0;w<25;w++){r=await ev(`(()=>{const g=HZBattle.g;return{sk:g.stat.skills,ul:g.stat.ults,q:g.heroes.map(h=>h.queue),cut:!!g.cut,ch:g.party.charge,au:g.auto,two:${T}.two,m:HZBattle.mode,why:WHY.join()}})()`);good=s.k==='skill'?r.sk>was.sk||r.ul>was.ul:s.k==='ult'?r.ul>was.ul||r.q[s.i]>0||r.cut:s.k==='party'?r.ch<50:s.k==='auto'?r.au!==was.au:s.k==='speed'?r.two!==was.two:r.m==='pause';if(good)break;await p.waitForTimeout(120)}n++;
  if(!good&&r.why&&r.why.split(',').every(w=>/ far$/.test(w)))say('  the touch arrived, but the engine found nobody in reach: '+s.k+' '+s.i+' '+s.j);
  else if(!good)fail(`${s.k} ${s.i==null?'':s.i} ${s.j==null?'':s.j} at ${off}: ${JSON.stringify(r)}`);
  if(s.k==='pause'){if(!off[0]&&off[1]===0)await p.screenshot({path:`shots/pause_${size}.png`});const q=await ev(`(()=>{const L=[...document.querySelectorAll('.hzb-pz button')].map(e=>{const b=HZP.box(e);return[e.textContent.trim(),Math.round(b.w),Math.round(b.h),b.x>=0&&b.y>=0&&b.x+b.w<=HZP.UW&&b.y+b.h<=HZP.UH]});return L})()`);for(const z of q)if(!z[3])fail('outside the screen: '+z);
   const g0=await ev(`(()=>{const b=HZP.box(document.querySelector('[data-b=on]'));return[b.x+b.w/2,b.y+b.h/2]})()`);await tap(...g0);await p.waitForTimeout(250);if(await ev('HZBattle.mode')!=='run')fail('Go on does not go on')}
  await ev(`HZBattle.g.cut&&(()=>{let n=0;while(HZBattle.g.cut&&n++<200)HZBattle.g.step()})()`);await p.waitForTimeout(40)}
 // one finger holds and turns the team while another presses a skill
 await ev(calm);await ev(`HZBattle.g.order({type:'auto',on:false})`);const sk=spots.find(s=>s.k==='skill'),A=await css(500,330),B=await css(560,300),C=await css(sk.x,sk.y);await touch('touchStart',[[...A,1]]);await touch('touchMove',[[...B,1]]);await p.waitForTimeout(60);const aim=await ev('HZV.aim.on'),k0=await ev('HZBattle.g.stat.skills');await ev(calm);await touch('touchStart',[[...B,1],[...C,2]]);await p.waitForTimeout(60);await touch('touchMove',[[B[0]+4,B[1]+4,1],[...C,2]]);await p.waitForTimeout(400);const k1=await ev('HZBattle.g.stat.skills'),still=await ev('HZV.aim.on');await touch('touchEnd',[]);await p.waitForTimeout(80);
 const o=await ev(`({aim:HZV.aim.on,m:HZBattle.g.team.mode})`);if(!aim)fail('hold and drag does not open the formation');if(!(k1>k0))fail('second finger: no skill');if(!still)fail('second finger closed the formation');if(o.aim)fail('formation stays open');
 // tap on the ground and on an enemy
 await ev(calm);await p.waitForTimeout(300);await ev(`HZBattle.g.team.focus=null`);const e=await ev(`(()=>{const e=HZBattle.g.enemies.find(e=>!e.dead&&!e.enter);if(!e)return null;const o={};HZV.toScreen(e.x,e.y,(e.z||0)+.9,o);return[o.x/HZP.U,o.y/HZP.U]})()`);if(e){await tap(...e);await p.waitForTimeout(60);if(await ev('HZBattle.g.team.focus')==null)fail('tap on an enemy: no focus')}
 await ev('HZBattle.pause()');await p.waitForTimeout(100);const v=await ev(`(()=>{const R=[];for(const k of ['near','far','normal']){document.querySelector('[data-v='+k+']').click();R.push(HZV.VH)}for(const e of document.querySelectorAll('.bsw')){e.click();e.click()}return R})()`);if(v.join()!=='480,600,540')fail('view '+v);
 say('  '+n+' taps done');await c.close()}
async function play(b,size,q,turbo){say('fight  ',size,q);const{p,c,css,touch,tap}=await page(b,size,q),ev=f=>p.evaluate(f),T='HZBattle.test';await ev(`${T}.turbo=${turbo==null?4:turbo}`);const t0=Date.now();let n=0,last='',same=0;
 while(Date.now()-t0<110000){const s=await ev(`(()=>{const g=HZBattle.g;if(window.RESULT)return{end:RESULT};if(!g)return{end:{none:1}};const P=HZP,o={},S=${T}.spots,c=e=>{HZV.toScreen(e.x,e.y,(e.z||0)+.8,o);return[o.x/P.U,o.y/P.U]},st=g.enemies.find(e=>e.star&&!e.dead),R={ph:g.phase,wave:g.wave,moving:g.team.moving,next:HZV.next.on?[HZV.next.x/P.U,HZV.next.y/P.U]:null,cut:!!g.cut};
   if(st){HZV.toScreen(g.team.x,g.team.y,0,o);const a=[o.x/P.U,o.y/P.U];HZV.toScreen(st.x,st.y,0,o);R.star=[a,[o.x/P.U,o.y/P.U]]}if(g.reds.length){const q=g.reds[0];if(Math.hypot(q.x-g.team.x,q.y-g.team.y)<(q.r||2)+1){HZV.toScreen(Math.max((g.ground.x0||0)+2,g.team.x-(q.r||2)-2),g.team.y,0,o);R.red=[o.x/P.U,o.y/P.U]}}
   const e=g.enemies.find(e=>!e.dead&&!e.enter);if(e&&g.team.focus==null)R.enemy=c(e);R.go=S.filter(s=>s.k==='ult'&&g.heroes[s.i].ready&&!g.heroes[s.i].down&&!g.heroes[s.i].queue||s.k==='party'&&g.party.charge>=100||s.k==='skill'&&!g.heroes[s.i].down&&!(g.heroes[s.i].skills[s.j].cd>0)&&g.sp>=g.heroes[s.i].skills[s.j].points+1).map(s=>[s.x,s.y]);return R})()`);
  if(s.end){say('  end after',((Date.now()-t0)/1000).toFixed(0),'s real:',JSON.stringify(s.end).slice(0,260),'moments:',(await ev(`LOG.filter(l=>l[0]==='moment').map(l=>l[1])`)).join(', '));break}
  n++;const key=s.ph+s.wave;same=key===last?same+1:0;last=key;if(same>700){fail('stuck in '+key);break}
  if(s.next&&s.ph!=='fight')await tap(...s.next);else if(s.star){const A=await css(...s.star[0]),B=await css(...s.star[1]);await touch('touchStart',[[...A,1]]);await touch('touchMove',[[(A[0]+B[0])/2,(A[1]+B[1])/2,1]]);await touch('touchMove',[[...B,1]]);await touch('touchEnd',[])}else if(s.red)await tap(...s.red);else if(s.ph==='fight'){if(s.go.length)await tap(...s.go[n%s.go.length]);else if(s.enemy&&s.enemy[1]<430)await tap(...s.enemy)}
  await p.waitForTimeout(30)}
 if(!(await ev('window.RESULT?1:0')))fail('no end after '+n+' turns '+last);say('  perf',JSON.stringify(await ev(`(()=>{const q=${T}.perf,L=[...q.list.slice(0,Math.min(600,q.n))].sort((a,b)=>a-b),r=v=>Math.round(v*100)/100;return{pictures:q.n,panelsMedian:r(L[L.length>>1]),panels95:r(L[L.length*.95|0]),draw:r(q.draw)}})()`)));await p.screenshot({path:`shots/end_${size}.png`});await c.close()}
(async()=>{const b=await chromium.launch({channel:'chrome',args:['--no-sandbox','--allow-file-access-from-files']});
 if(process.argv[2]==='buttons')for(let i=0;i<4;i++)await buttons(b,SIZES[i],PARTY[i]);
 else if(process.argv[2])await play(b,process.argv[3]||SIZES[0],process.argv[2],process.argv[4]);
 else for(let i=0;i<4;i++){await buttons(b,SIZES[i],PARTY[i]);await play(b,SIZES[i],'own=1&rules=0&stage=1-'+[5,9,3,6][i]+'&party='+PARTY[i],4)}
 await b.close();say(bad?bad+' problems':'all good');process.exit(bad?1:0)})()
