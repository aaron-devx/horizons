// The robot: code for the page that plays the fight that runs now, with the player of the balance tools. serve.js and android/phone.js send it into the game.
const fs=require('fs'),path=require('path'),G=path.join(__dirname,'../../game');
const cut=(f,a,z)=>{const t=fs.readFileSync(G+f,'utf8'),i=t.indexOf(a),j=t.indexOf(z,i);if(i<0||j<0)throw new Error('robot: '+f+' '+a);return t.slice(i,j)},cam=fs.readFileSync(G+'/tools/camp.js','utf8'),who=(/new (Player\w*)\(g/.exec(cam.slice(cam.indexOf('function fight(')))||[0,'Player'])[1];
module.exports=`const g=window.HZBattle&&HZBattle.g;if(!g||g.__bot)return;const HZ=window.HZ,C=HZP.C;if(!window.__P){${cut('/sim.js','const PLAYER = {','/* ------------------------------------------------------------ one fight */')}
 const SIM={Bot,PLAYER,rng},SET=(()=>{${cut('/tools/camp.js','const KNOW','function fight(')} return{KNOW,Player:${who}}})();window.__P={PLAYER,SET}}
 const Z=__P.SET,b=new Z.Player(g,__P.PLAYER.good,1234,{partySkill:1},Z.KNOW.good),step=g.step;g.__bot=b;for(const h of g.heroes)h.ult=70;g.step=function(){try{b.step()}catch(e){console.warn('robot '+e.message)}return step.apply(this,arguments)};return'robot plays'`;
