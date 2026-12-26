// Is the website online complete? node online.js [address]
// It fetches every file of the list in sw.js and compares the check sums. Right after an update some servers still give the old files, so it asks again for two minutes.
const crypto=require('crypto'),wait=ms=>new Promise(r=>setTimeout(r,ms));let U=process.argv[2]||'https://aaron-devx.github.io/horizons/';if(!U.endsWith('/'))U+='/';
async function look(){
 const s=await(await fetch(U+'sw.js',{cache:'no-store'})).text(),L=[...s.matchAll(/"([^"]+)":\["([0-9a-f]{16})",(\d+)\]/g)].map(m=>[m[1],m[2],+m[3]]),v=(/VERSION="(\w+)"/.exec(s)||[])[1];
 console.log(U,'version',v,L.length,'files');if(!L.length){console.log(s.slice(0,300));return 1}
 let bad=0,sum=0;const kinds={},t=Date.now();
 const next=async()=>{for(let q=L.shift();q;q=L.shift()){const r=await fetch(U+q[0]),b=Buffer.from(await r.arrayBuffer()),h=crypto.createHash('sha256').update(b).digest('hex').slice(0,16);sum+=b.length;
  kinds[q[0].split('.').pop()]=r.headers.get('content-type')+' '+(r.headers.get('content-encoding')||'-')+' '+r.headers.get('cache-control');if(!r.ok||h!==q[1]){bad++;console.log('WRONG',r.status,q[0],b.length,'instead of',q[2])}}};
 await Promise.all([1,2,3,4,5,6].map(next));console.log((sum/1e6).toFixed(1)+' MB in',((Date.now()-t)/1000).toFixed(1),'s, wrong files:',bad);console.log(kinds);return bad}
(async()=>{for(let i=0;i<6;i++){if(i)await wait(20000);try{if(!await look())process.exit(0)}catch(e){console.log(String(e.message))}}process.exit(1)})();
