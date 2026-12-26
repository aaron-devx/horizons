/* HZTalk: shows the story scenes of Horizons and the small talk in the fight. Plain script, no library.
   HZTalk.play(scene, {el, pictures, names, back, onEnd, onDo, onLine, speed, auto, onAuto, still})
     el        element that fills the game (position relative or absolute)
     pictures  {BRISA:"url" or {src, x, y, s, flip, faces:{sad:"url" or {src,x,y,s,flip}}}}   x, y in units, s = size (1), flip = mirror on the left side (default true)
     names     {BRISA:"Brisa"}
     back      canvas, image, "url" or {quay:canvas|image|"url", …} by scene.place. Without it the game stays visible behind
     sprite(who) → {el, w, h, x, y, faces} a living figure (canvas) for people without a picture, or null     dust  name of the small moving things in the air: spark seed fog ember dust
     onSnd(name, options)  small sounds of the letters     onDo(name, line, index, late): late = true when the scene was skipped before this line
     onDo(name, line, index), onLine(line, index), onEnd({skipped, choice}), onAuto(on)
     fields of a line for the staging: wait = seconds of silence before the words (a tap ends it), cam = 'close' (near the speaker, the other one leaves the picture)
     or 'place' (nobody in the picture, only the voice), black:1 = black ground, snd = one sound, mus = music from here on ('off' = silence), bells = n rings with circles
     A face picture is used by itself when it is in the lists of the page: a/full_<who>_<face>.webp (full_brisa_sad.webp). Without one, small painted parts (mouth, brows: MIEN at the end of this file) are laid over the laughing pictures
   HZTalk.skip()                       ends the scene now
   HZTalk.bubble(text, who, el, sec, at)   at = {x, y} in pixels of el (top of the head); without it: top middle. Returns {move(x,y), end()}
   HZTalk.talk(scene, el, at, onDo)    plays the lines of a "bubble" scene one after the other. at(who) gives {x, y} or null
   HZTalk.find(data, when)             all scenes for one moment, in the right order */
(function(){
'use strict';
var CLOTH={GETHIN:'#bcd3a0',CORIN:'#b9c6bd',GENERAL:'#f0d9a8',EULALIA:'#a8e6d3',SNARL:'#d3c1f0',WIND:'#d3dbe8',PHONE:'#a9e4f5',INA:'#a9e4f5',V_BRI:'#f3e3c0',V_BARNABY:'#f0cfa0',WHEEL:'#e6cfa0',DORCAS:'#e4c6ee',CONSTANCE:'#eba9a2',CUTHBERT:'#d9d6c8',JORY:'#e6b583',BARNABY:'#f2dba9',FATHER:'#ffe07a',WEDDING_CASK:'#e9c17e',MAKEFAST:'#b9c6d2',BALLAST:'#b9dafa',NIM:'#c9dc8e',BRONAGH:'#cdb28c',BETTANY:'#ffe07a',LUCASTA:'#cfe6ff',AUNT_VERJUICE:'#dcb765',MOTHER_UPDRAFT:'#e4e8f2',COMEALONG:'#ea8f7d',BRISA:'#f1c64e',TEO:'#9fc0f2',OTTA:'#e2a06c',PIP:'#b9c9e8',EDDA:'#a9cbb0',MARIT:'#eab0bd',LEANDER:'#a4d8ff',WINCH_KING:'#d9b48c',HATS:'#e5d38e',MERRIGO:'#e7a596'};
var INK={GETHIN:'#3f5f24',CORIN:'#3f5a4c',GENERAL:'#8a5a10',EULALIA:'#14705a',SNARL:'#5b3a99',WIND:'#4b5a75',PHONE:'#12708c',INA:'#12708c',V_BRI:'#7a5a1c',V_BARNABY:'#8a5312',WHEEL:'#7a5418',DORCAS:'#6d3f86',CONSTANCE:'#8c2f3a',CUTHBERT:'#5a564a',JORY:'#7d4417',BARNABY:'#80591a',FATHER:'#8a6400',WEDDING_CASK:'#855414',MAKEFAST:'#41515f',BALLAST:'#2a5487',NIM:'#4d6410',BRONAGH:'#6b4a1f',BETTANY:'#8a6400',LUCASTA:'#2c4f86',AUNT_VERJUICE:'#7d5208',MOTHER_UPDRAFT:'#46536e',COMEALONG:'#a03424',BRISA:'#8a5a00',TEO:'#27539c',OTTA:'#a03f12',PIP:'#3b5487',EDDA:'#2b6340',MARIT:'#a23657',LEANDER:'#1267a8',WINCH_KING:'#8c3d12',HATS:'#77600d',MERRIGO:'#9b3a26'};
var RIM={GETHIN:'#b7d08a',CORIN:'#a9c4b0',GENERAL:'#f0c66a',EULALIA:'#35b39a',DORCAS:'#d9a8ec',CONSTANCE:'#e98f80',CUTHBERT:'#d8d2b8',JORY:'#f5a25a',NIM:'#d8e08a',BRONAGH:'#c9a878',BETTANY:'#ffd95a',LUCASTA:'#cfefff',PIP:'#7fa5e6',EDDA:'#7fc493',LEANDER:'#38a9ff',WINCH_KING:'#ff9a3c',HATS:'#e8cd6a',MERRIGO:'#f0846a',MARIT:'#ea8fa6',BRISA:'#f1c64e',TEO:'#4fe3dc',OTTA:'#f0924a'};
/* the splash pictures are cut at their right edge: on the left side they are mirrored, so that this edge is outside the screen */
var TUNE={BRONAGH:{y:2,s:1.08,x:8,right:1},NIM:{y:6,s:1.12},BETTANY:{y:78,s:.8,x:-30},MARIT:{y:-6,s:1.2,x:20},BRISA:{y:8},TEO:{y:4},OTTA:{y:0},PIP:{y:58,s:.84,x:-34},EDDA:{y:18,s:.95,x:-34},DORCAS:{y:46,s:.86,x:-20},CONSTANCE:{y:6,s:1.12,x:6,right:1},CUTHBERT:{y:6,s:1.08},JORY:{y:10,s:1.0,x:-6},GETHIN:{y:12,s:1.13,x:-2},CORIN:{y:40,s:.86,x:-16},GENERAL:{y:34,s:.9,x:-12},KEECH:{y:24,s:1.0,x:-6},DOT:{y:52,s:.86,x:-20},GIL:{y:14,s:.96,x:-10},MASK:{y:6,s:1.04,x:-4,right:0}};
var BLIP={MATE:'low',PASSENGER:'mid',JOSPER:'mid',JUNIA:'high',NELL:'high',NONIE:'high',WINIFRED:'mid',VESTER:'low',WAT:'low',ACRE:'low',RUSTLE:'low',DROVER:'low',IRMA:'mid',MUFFLER:'low',FINE:'high',QUEEN:'low',HORN:'mid',TOWNS:'mid',REIDUN:'mid',BURNER:'high',GRIND:'low',IDA:'high',KARSTEN:'mid',ROALD:'low',BRICK:'high',HOB:'low',TONGS:'mid',STAMP:'high',SOW:'low',BACKPAY:'low',OVERTIME:'low',WORKERS:'mid',FINA:'mid',KIRSA:'mid',ISAK:'low',PICK:'high',TUB:'low',TRIP:'mid',GAUGE:'high',STULL:'low',CANARY:'high',FENNA:'mid',PATROL:'low',STILL:'low',SHOULDER:'low',MITTENS:'high',KITCHEN:'low',PLOUGH:'low',WINDOW:'high',GETHIN:'low',CORIN:'high',GENERAL:'mid',EULALIA:'low',SNARL:'low',PHONE:'mid',INA:'high',V_BRI:'high',V_BARNABY:'mid',DORCAS:'mid',CONSTANCE:'low',CUTHBERT:'high',JORY:'low',BARNABY:'mid',FATHER:'mid',WEDDING_CASK:'low',MAKEFAST:'low',BALLAST:'low',NIM:'low',BRONAGH:'low',BETTANY:'high',LUCASTA:'low',AUNT_VERJUICE:'low',PIP:'high',MARIT:'high',LEANDER:'mid',TEO:'mid',BRISA:'mid',HATS:'high',EDDA:'low',OTTA:'low',MERRIGO:'low',WINCH_KING:'low',PLATE:0,SIGN:0};
/* everybody from chapter 5 on: one colour angle and how high the voice is (L low, M mid, H high). Name plate, letters and rim light are three shades of it */
'KEECH:18L DOT:200H GIL:150H DORA:75L TIBB:32L CASSIA:280M EVERYBODY:45M VOICE:220M SCOUT:120M OONA:190H NINE:30M QUEUE:260L TAM:95M DEAREST:340M POSTBOX:5L LINNET:40M STAG:265L PIERS:215M LUBIN:28H OLWEN:110L MEASURE:195L TOLLKEEPER:10L HUGO:240M HUSHLAMP:50H INDEX:300L ILO:170M PERPETUA:320M HOBART:20L NOBODY:230M NAY:0M QUENBY:100M SEAL:8L POSY:330H PHOEBE:55H SUVI:44H MOIRA:14L GANGWAY:25L ESKO:205H ENID:285M SPARE:2M SELMA:160L AGDA:350L CARDS:250M LORNE:35L MAUD:130M EZRA:22L HALFMAST:225L SILAS:210M CUTTER:245L LOOKOUT:195M MARLO:48H LEFTMOUTH:270L RIGHTMOUTH:290L ANSELM:205L CHOIR:52M LISTENER:90L COVERS:42M COURSES:16L DAME:345M LOGBOOK:34M TABLE:4L LOOSED:245L HEDRA:36L TOWN:60M SHOUT:215L MIKKEL:28M EMERIC:140L MASK:12L ISAURA:325M FENNA:205M PATROL:200L STILL:28M SHOULDER:210H MITTENS:215L KITCHEN:18M PLOUGH:32H WINDOW:46H KIRSA:12M ISAK:38M PICK:205M TUB:24M TRIP:20M GAUGE:48H STULL:32M CANARY:46M IDA:190H KARSTEN:220M ROALD:22L BRICK:14H HOB:8L TONGS:200M STAMP:46H SOW:18L BACKPAY:150M OVERTIME:26L WORKERS:34M FINA:212M REIDUN:352M BURNER:204H GRIND:52L IRMA:214M MUFFLER:6M FINE:134H QUEEN:196M HORN:42H TOWNS:48M JOSPER:42M JUNIA:54H NELL:204H NONIE:4H WINIFRED:216M VESTER:190L WAT:88L ACRE:120L RUSTLE:74L DROVER:158L MATE:32L PASSENGER:104M'.split(' ').forEach(function(t){var a=t.split(':'),k=a[0],h=parseInt(a[1],10),v=a[1].slice(-1),x=function(s,l){var f=function(n){var q=(n+h/30)%12,c=l-s*Math.min(l,1-l)*Math.max(-1,Math.min(q-3,9-q,1));return('0'+Math.round(255*c).toString(16)).slice(-2);};return'#'+f(0)+f(8)+f(4);};CLOTH[k]=CLOTH[k]||x(.6,.82);INK[k]=INK[k]||x(.55,.28);RIM[k]=RIM[k]||x(.75,.68);if(BLIP[k]==null)BLIP[k]=v==='L'?'low':v==='H'?'high':'mid';});
var MOVE={surprised:'hop',angry:'lean',sad:'sink',proud:'rise',hurt:'ache',happy:'rise'};
var DRAW={enters:1,leaves:1,shake_no:1,light:1,light_out:1,dark:1,bell:1,ground_jumps:1,chain_runs:1,title:1};
var cur=null,autoOn=false,NAMES={};
function mk(tag,cls,par){var e=document.createElement(tag);if(cls)e.className=cls;if(par)par.appendChild(e);return e}
function rect(e){return window.HZP&&window.HZP.rect?window.HZP.rect(e):e.getBoundingClientRect()}
function unit(el){return window.HZP?window.HZP.U:(el.clientHeight||540)/540}      /* pixels of one unit of the page */
function isBoss(w){return w==='SNARL'||w==='WINCH_KING'}

/* ---- a dark painted shape for people without a picture ---- */
var shapes={};
function shape(who){
  if(shapes[who])return shapes[who];
  var W=540,H=720,c=document.createElement('canvas');c.width=W;c.height=H;
  var g=c.getContext('2d'),rim=RIM[who]||'#e3c389',P=[],extra=null;
  /* every part is its own path, so that parts may cover each other */
  function part(){var p=new Path2D();P.push(p);return p}
  function el(x,y,rx,ry){part().ellipse(x,y,rx,ry,0,0,7)}
  function rect(x,y,w,h){part().rect(x,y,w,h)}
  function poly(a){var p=part();p.moveTo(a[0],a[1]);for(var i=2;i<a.length;i+=2)p.lineTo(a[i],a[i+1]);p.closePath()}
  function body(top,neck,sh,hem){var p=part();p.moveTo(270-neck,top);p.bezierCurveTo(270-neck,top+40,270-sh,top+34,270-sh-8,top+110);p.bezierCurveTo(270-sh-22,top+240,270-hem,600,270-hem-10,740);
    p.lineTo(270+hem+10,740);p.bezierCurveTo(270+hem,600,270+sh+22,top+240,270+sh+8,top+110);p.bezierCurveTo(270+sh,top+34,270+neck,top+40,270+neck,top);p.closePath()}
  if(who==='PIP'){body(318,34,112,150);el(270,262,66,76);
    poly([168,236,178,176,232,146,318,148,368,182,374,232,392,250,330,246,250,240,150,262]);            /* cap that sits too low */
    poly([196,322,270,372,344,322,362,378,270,410,178,378]);                                            /* big collar */
    poly([330,470,408,462,416,560,336,566])}                                                              /* log book */
  else if(who==='EDDA'){body(268,30,118,128);el(270,118,40,34);el(270,206,62,78);poly([206,276,270,340,334,276,348,330,270,392,192,330]);
    poly([356,430,438,418,452,590,372,600])}                                                              /* bun and ledger */
  else if(who==='LEANDER'){body(326,28,120,196);el(262,272,54,68);var q=part();q.moveTo(40,232);q.bezierCurveTo(120,196,190,196,206,168);q.bezierCurveTo(226,132,304,132,322,168);q.bezierCurveTo(340,198,420,200,506,240);q.bezierCurveTo(400,262,150,262,40,232);q.closePath();
    for(var i=0;i<6;i++){poly([150-i*13,400+i*52,120-i*16,452+i*52,190,440+i*50]);poly([390+i*13,400+i*52,420+i*16,452+i*52,350,440+i*50])}
    extra=function(){g.lineCap='round';g.lineWidth=13;g.strokeStyle='#241d3d';g.beginPath();g.moveTo(400,420);g.bezierCurveTo(500,250,470,60,330,40);g.bezierCurveTo(200,24,130,90,128,170);g.stroke();
      g.lineWidth=2.5;g.strokeStyle=rim;g.globalAlpha=.7;g.beginPath();g.moveTo(407,418);g.bezierCurveTo(507,248,477,54,332,34);g.stroke();g.globalAlpha=1;
      var r=g.createRadialGradient(128,214,4,128,214,150);r.addColorStop(0,'rgba(190,232,255,1)');r.addColorStop(.12,'rgba(56,169,255,.95)');r.addColorStop(.4,'rgba(56,169,255,.28)');r.addColorStop(1,'rgba(56,169,255,0)');
      g.fillStyle=r;g.fillRect(-22,64,300,300);g.fillStyle='#1c1732';g.fillRect(106,170,44,10);g.fillRect(110,246,36,9);g.fillRect(108,176,4,74);g.fillRect(144,176,4,74);g.fillStyle='#e8f7ff';g.beginPath();g.moveTo(128,190);g.bezierCurveTo(146,214,142,240,128,242);g.bezierCurveTo(114,240,112,214,128,190);g.fill()}}
  else if(who==='LUCASTA'){var kw=function(r,w){var p=part();p._w=w;p.arc(270,262,r,0,6.3)};kw(214,15);kw(142,8);for(var kn=0;kn<30;kn++){var ka=-Math.PI/2+kn*Math.PI/15;if(!kn)continue;var kp=part(),kx=Math.cos(ka),ky=Math.sin(ka);kp._w=6;kp.moveTo(270+kx*142,262+ky*142);kp.lineTo(270+kx*250,262+ky*250);kp.moveTo(270+kx*236-ky*11,262+ky*236+kx*11);kp.lineTo(270+kx*236,262+ky*236)}
    var ho=part();ho._w=7;ho.moveTo(270,48);ho.lineTo(270,26);ho.arc(281,26,11,Math.PI,6.6);body(268,24,82,104);el(270,200,47,68);el(270,156,46,34);el(270,286,62,19);el(276,304,58,15);poly([200,322,262,300,258,352,214,372]);poly([340,322,278,300,282,352,326,372]);el(238,440,25,23);
    var ti=part();ti._w=21;ti.moveTo(356,720);ti.bezierCurveTo(372,560,392,470,440,360);ti.lineTo(462,330);
    extra=function(){g.fillStyle='#dff3ff';g.shadowColor='#9fd8ff';g.shadowBlur=14;[252,288].forEach(function(x){g.beginPath();g.ellipse(x,206,6,2.6,0,0,7);g.fill()});g.shadowBlur=0}}
  else if(who==='NIM'){body(292,44,152,196);el(270,232,70,82);var cp=part();cp.moveTo(194,214);cp.bezierCurveTo(190,120,350,120,346,214);cp.quadraticCurveTo(270,186,194,214);cp.closePath();
    var fl=part();fl.moveTo(194,206);fl.bezierCurveTo(176,240,182,300,204,316);fl.bezierCurveTo(220,290,212,240,214,206);fl.closePath();var fr=part();fr.moveTo(346,206);fr.bezierCurveTo(364,240,358,300,336,316);fr.bezierCurveTo(320,290,328,240,326,206);fr.closePath();el(242,172,21,15);el(298,172,21,15);
    var sf=part();sf.moveTo(186,322);sf.bezierCurveTo(230,360,320,360,356,318);sf.bezierCurveTo(430,290,470,346,560,296);sf.lineTo(552,344);sf.bezierCurveTo(480,392,430,342,360,384);sf.bezierCurveTo(300,412,220,400,186,372);sf.closePath();
    extra=function(){var h=g.createLinearGradient(196,0,344,0);h.addColorStop(0,'#5d4226');h.addColorStop(1,'#c99a5a');g.fillStyle=h;for(var q=-1;q<2;q+=2){g.beginPath();g.moveTo(270,256);g.bezierCurveTo(270+q*22,250,270+q*36,272,270+q*56,264);g.bezierCurveTo(270+q*68,258,270+q*68,240,270+q*58,240);g.bezierCurveTo(270+q*82,232,270+q*88,272,270+q*62,284);g.bezierCurveTo(270+q*36,294,270+q*12,284,270,270);g.fill()}
      g.fillStyle='rgba(255,214,140,.5)';[242,298].forEach(function(x){g.beginPath();g.ellipse(x+5,169,9,5,-.3,0,7);g.fill()});g.strokeStyle='rgba(240,214,90,.35)';g.lineWidth=5;g.beginPath();g.moveTo(196,352);g.bezierCurveTo(240,384,320,384,360,350);g.bezierCurveTo(430,316,470,366,552,322);g.stroke()}}
  else if(who==='BRONAGH'){body(286,36,122,160);el(270,234,60,76);[[232,150,46],[290,140,52],[336,172,42],[204,196,44],[350,222,34],[196,250,36],[210,296,30],[344,276,28],[268,128,36]].forEach(function(h){el(h[0],h[1],h[2],h[2]*.86)});
    var gb=part();gb.moveTo(372,318);gb.bezierCurveTo(376,262,410,232,436,214);gb.bezierCurveTo(438,182,480,178,488,204);gb.lineTo(516,214);gb.lineTo(510,226);gb.lineTo(488,222);gb.bezierCurveTo(490,262,474,300,430,308);gb.lineTo(392,316);gb.lineTo(352,372);gb.closePath();var fe=part();fe.moveTo(318,140);fe.bezierCurveTo(322,96,346,64,372,48);fe.bezierCurveTo(376,86,360,122,330,148);fe.closePath();
    extra=function(){g.fillStyle='rgba(246,243,230,.82)';g.beginPath();g.moveTo(322,138);g.bezierCurveTo(326,98,348,70,369,55);g.bezierCurveTo(371,86,356,120,330,143);g.fill();g.fillStyle='#ffd27a';g.beginPath();g.arc(468,202,4.5,0,7);g.fill();g.strokeStyle='rgba(246,243,230,.5)';g.lineWidth=8;g.beginPath();g.moveTo(398,292);g.lineTo(436,272);g.moveTo(404,304);g.lineTo(446,284);g.stroke()}}
  else if(who==='BETTANY'){poly([222,346,318,346,412,740,128,740]);el(270,270,64,68);el(270,224,60,38);el(188,306,14,52);el(354,286,14,48);el(192,256,18,15);el(350,238,18,15);poly([318,372,398,336,412,362,332,414]);el(414,342,18,18);
    extra=function(){var r=g.createRadialGradient(424,312,2,424,312,52);r.addColorStop(0,'#eafff0');r.addColorStop(.3,'#58d68a');r.addColorStop(1,'rgba(60,200,120,0)');g.fillStyle=r;g.fillRect(372,260,104,104)}}
  else if(who==='DORCAS'){var ch=part();ch.moveTo(120,740);ch.lineTo(120,250);ch.bezierCurveTo(120,110,196,60,270,60);ch.bezierCurveTo(344,60,420,110,420,250);ch.lineTo(420,740);ch.closePath();poly([52,408,170,392,170,446,52,454]);poly([370,392,488,408,488,454,370,446]);body(288,24,98,150);el(270,236,46,58);
    extra=function(){g.fillStyle='rgba(20,14,40,.5)';g.beginPath();g.moveTo(144,420);g.lineTo(144,254);g.bezierCurveTo(144,132,204,86,270,86);g.bezierCurveTo(336,86,396,132,396,254);g.lineTo(396,420);g.closePath();g.fill();
      var bd=g.createLinearGradient(0,280,0,470);bd.addColorStop(0,'#5a3d72');bd.addColorStop(1,'#33244e');g.fillStyle=bd;g.beginPath();g.moveTo(246,284);g.bezierCurveTo(240,316,166,318,156,384);g.lineTo(150,470);g.lineTo(392,470);g.lineTo(384,384);g.bezierCurveTo(374,318,300,316,294,284);g.closePath();g.fill();g.fillStyle='#3a2a4a';g.beginPath();g.ellipse(270,238,42,54,0,0,7);g.fill();
      [[222,206,31],[244,178,35],[284,174,36],[314,204,31],[212,240,21],[328,238,21],[266,160,30]].forEach(function(h){var q=g.createRadialGradient(h[0]+8,h[1]-10,3,h[0],h[1],h[2]);q.addColorStop(0,'#f3e9fa');q.addColorStop(1,'#a893c4');g.fillStyle=q;g.beginPath();g.ellipse(h[0],h[1],h[2],h[2]*.86,0,0,7);g.fill()});
      g.save();g.translate(186,372);g.rotate(-.18);g.fillStyle='#efe6d2';g.strokeStyle='#4a2f14';g.lineWidth=3;g.beginPath();g.moveTo(0,-62);g.lineTo(42,0);g.lineTo(0,66);g.lineTo(-42,0);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(0,-62);g.lineTo(0,66);g.moveTo(-42,0);g.lineTo(42,0);g.globalAlpha=.3;g.stroke();g.globalAlpha=1;g.fillStyle='#4a2f14';g.beginPath();g.arc(-13,-9,4,0,7);g.arc(13,-9,4,0,7);g.fill();g.beginPath();g.moveTo(-22,-22);g.lineTo(-8,-26);g.moveTo(22,-22);g.lineTo(8,-26);g.stroke();g.restore();
      g.fillStyle='#e9e2f2';g.beginPath();g.moveTo(312,372);g.lineTo(358,372);g.quadraticCurveTo(356,404,342,408);g.lineTo(328,408);g.quadraticCurveTo(314,404,312,372);g.fill();g.strokeStyle='#e9e2f2';g.lineWidth=5;g.beginPath();g.arc(361,386,9,-1.6,1.7);g.stroke();g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=3;g.beginPath();g.moveTo(326,362);g.bezierCurveTo(316,346,338,338,328,318);g.moveTo(343,362);g.bezierCurveTo(334,344,356,334,346,314);g.stroke()}}
  else if(who==='CONSTANCE'){body(276,34,132,150);el(270,208,62,78);el(270,160,68,44);el(212,204,15,46);el(328,204,15,46);for(var cb=0;cb<8;cb++)el(338+cb*4,286+cb*20,21-cb*1.2,16);poly([206,400,334,400,360,740,180,740]);
    var kr=part();kr._w=8;kr.arc(150,322,36,0,6.3);[[-.75,58],[-.1,70],[.6,56]].forEach(function(k){var p=part();p._w=9;var a=Math.PI/2+k[0],x=150+Math.cos(a)*(36+k[1]),y=322+Math.sin(a)*(36+k[1]);p.moveTo(150+Math.cos(a)*36,322+Math.sin(a)*36);p.lineTo(x,y);p.lineTo(x+Math.sin(a)*15,y-Math.cos(a)*15)});poly([128,300,176,300,232,452,150,470]);el(152,292,27,20);
    extra=function(){for(var i=0;i<8;i++){var q=g.createLinearGradient(330,0,390,0);q.addColorStop(0,'rgba(214,214,232,.55)');q.addColorStop(1,'rgba(150,146,178,.15)');g.fillStyle=q;g.beginPath();g.ellipse(338+i*4,286+i*20,17-i,12,-.4,0,7);g.fill()}var hq=g.createLinearGradient(200,110,340,240);hq.addColorStop(0,'rgba(150,146,178,.45)');hq.addColorStop(1,'rgba(226,226,242,.62)');g.fillStyle=hq;g.beginPath();g.moveTo(206,236);g.bezierCurveTo(186,96,354,96,334,236);g.bezierCurveTo(326,186,300,168,262,166);g.bezierCurveTo(232,172,214,192,206,236);g.fill();g.strokeStyle='#ffd36a';g.shadowColor='#ffb53c';g.shadowBlur=14;g.lineWidth=5;g.beginPath();g.arc(120,346,11,0,7);g.stroke();g.shadowBlur=0;g.strokeStyle='rgba(255,150,130,.4)';g.lineWidth=4;g.beginPath();g.moveTo(206,404);g.lineTo(334,404);g.stroke()}}
  else if(who==='CUTHBERT'){body(270,24,88,96);el(270,200,48,70);var cc=part();cc.moveTo(220,196);cc.bezierCurveTo(212,126,328,122,322,196);cc.bezierCurveTo(300,158,252,152,220,196);cc.closePath();poly([204,262,270,302,336,262,344,306,270,344,196,306]);poly([172,356,362,344,376,592,186,604]);
    extra=function(){g.fillStyle='rgba(240,234,212,.8)';g.beginPath();g.moveTo(206,264);g.lineTo(270,303);g.lineTo(334,264);g.lineTo(340,300);g.lineTo(270,338);g.lineTo(200,300);g.closePath();g.fill();g.strokeStyle='rgba(240,234,212,.45)';g.lineWidth=5;for(var y=386;y<580;y+=26){g.beginPath();g.moveTo(202,y+4);g.lineTo(312-(y%52?34:0),y-3);g.stroke()}g.fillStyle='rgba(214,60,60,.8)';g.beginPath();g.arc(332,392,15,0,7);g.fill();g.fillStyle='rgba(190,84,52,.62)';g.beginPath();g.moveTo(221,196);g.bezierCurveTo(206,100,334,100,319,196);g.bezierCurveTo(308,166,262,158,240,164);g.bezierCurveTo(230,170,224,180,221,196);g.fill()}}
  else if(who==='JORY'){body(284,46,168,170);el(270,216,62,76);el(270,170,66,42);el(210,196,13,30);el(330,196,13,30);poly([196,380,344,380,372,740,168,740]);var hj=part();hj._w=11;hj.moveTo(322,214);hj.lineTo(398,158);poly([384,128,424,176,408,190,366,142]);
    extra=function(){g.strokeStyle='rgba(255,178,96,.4)';g.lineWidth=5;g.beginPath();g.moveTo(196,384);g.lineTo(344,384);g.stroke();[[230,470,8],[300,530,11],[262,600,7]].forEach(function(b){var r=g.createRadialGradient(b[0],b[1],1,b[0],b[1],b[2]*2.4);r.addColorStop(0,'rgba(255,190,110,.9)');r.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=r;g.fillRect(b[0]-30,b[1]-30,60,60)})}}
  else if(who==='GETHIN'){body(236,24,94,120);el(270,164,50,74);poly([222,140,218,98,250,78,296,80,324,104,320,140,300,118,250,116]);var pt=part();pt.moveTo(314,120);pt.bezierCurveTo(356,150,344,230,362,300);pt.bezierCurveTo(348,330,330,300,328,250);pt.bezierCurveTo(326,200,318,170,306,150);pt.closePath();
    poly([222,236,270,290,318,236,334,262,300,330,240,330,206,262]);var ar=part();ar._w=40;ar.moveTo(352,350);ar.lineTo(398,470);ar.lineTo(330,520);var a2=part();a2._w=40;a2.moveTo(188,350);a2.lineTo(150,480);a2.lineTo(230,528);
    extra=function(){g.lineCap='round';g.strokeStyle='#1a1220';g.lineWidth=30;g.beginPath();g.moveTo(196,536);g.bezierCurveTo(250,500,310,556,360,512);g.bezierCurveTo(430,456,500,560,560,520);g.stroke();g.strokeStyle='#b8925a';g.lineWidth=20;g.stroke();g.strokeStyle='#e4c78c';g.lineWidth=5;g.setLineDash([9,13]);g.stroke();g.setLineDash([]);
      for(var q=0;q<6;q++)[236,304].forEach(function(x,i){g.fillStyle='#120e22';g.beginPath();g.arc(x+q*(i?3:-3),362+q*58,11,0,7);g.fill();g.fillStyle='#c79a5c';g.beginPath();g.arc(x+q*(i?3:-3),361+q*58,8.5,0,7);g.fill();g.fillStyle='#5a3d1c';g.fillRect(x+q*(i?3:-3)-3.5,359+q*58,2.4,2.4);g.fillRect(x+q*(i?3:-3)+1.2,359+q*58,2.4,2.4)})}}
  else if(who==='CORIN'){body(316,26,120,150);el(270,252,56,68);var wc=part();wc.moveTo(208,240);wc.bezierCurveTo(204,150,250,146,270,146);wc.bezierCurveTo(292,146,336,150,332,240);wc.quadraticCurveTo(270,222,208,240);wc.closePath();rect(206,222,128,26);poly([200,322,270,384,340,322,356,372,270,424,184,372]);
    var ca=part();ca._w=42;ca.moveTo(382,420);ca.lineTo(446,470);ca.lineTo(424,352);el(424,336,25,24);var cb=part();cb._w=46;cb.moveTo(166,430);cb.lineTo(150,560);cb.lineTo(224,602);
    var s1=part();s1._w=17;s1.moveTo(410,330);s1.lineTo(452,176);var s2=part();s2._w=17;s2.moveTo(440,330);s2.lineTo(394,180);var h1=part();h1._w=13;h1.ellipse(402,362,19,24,.35,0,6.3);var h2=part();h2._w=13;h2.ellipse(452,362,19,24,-.35,0,6.3);
    extra=function(){g.lineCap='round';g.lineJoin='round';g.strokeStyle='#cfd8ea';g.lineWidth=9;g.beginPath();g.moveTo(414,316);g.lineTo(452,176);g.moveTo(436,316);g.lineTo(394,180);g.stroke();g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=2.5;g.beginPath();g.moveTo(417,300);g.lineTo(450,184);g.moveTo(429,300);g.lineTo(393,188);g.stroke();g.fillStyle='#8f9ab4';g.beginPath();g.arc(424,276,6,0,7);g.fill();g.strokeStyle='#8f5b4a';g.lineWidth=8;g.beginPath();g.ellipse(402,362,19,24,.35,0,7);g.stroke();g.beginPath();g.ellipse(452,362,19,24,-.35,0,7);g.stroke();
      g.strokeStyle='#c9a868';g.lineWidth=6;g.beginPath();g.moveTo(222,346);g.quadraticCurveTo(270,410,318,346);g.moveTo(262,382);g.quadraticCurveTo(246,412,258,440);g.moveTo(276,382);g.quadraticCurveTo(298,404,286,432);g.stroke();
      g.fillStyle='rgba(240,232,214,.5)';[250,290].forEach(function(x){g.beginPath();g.ellipse(x,258,4.5,3.4,0,0,7);g.fill()})}}
  else if(who==='GENERAL'){body(330,20,104,96);el(270,236,72,78);poly([206,176,214,130,238,152,270,118,302,152,326,130,334,176]);var gl=part();gl._w=38;gl.moveTo(176,396);gl.lineTo(96,470);gl.lineTo(120,560);el(112,560,84,84);rect(262,640,16,110);var gr=part();gr._w=34;gr.moveTo(366,392);gr.lineTo(452,330);gr.lineTo(352,214);var sw=part();sw._w=18;sw.moveTo(400,720);sw.lineTo(440,470);
    extra=function(){g.lineCap='round';g.strokeStyle='#f3efe2';g.lineWidth=20;g.beginPath();g.moveTo(376,384);g.lineTo(452,330);g.lineTo(362,226);g.stroke();g.strokeStyle='rgba(90,80,100,.8)';g.lineWidth=4;for(var q=0;q<8;q++){var x=386+q*9.5,y=378-q*7;g.beginPath();g.moveTo(x-5,y-10);g.lineTo(x+7,y+8);g.stroke()}
      g.strokeStyle='#f3efe2';g.lineWidth=7;g.beginPath();g.ellipse(386,370,13,8,.6,0,7);g.moveTo(376,382);g.lineTo(362,410);g.moveTo(390,384);g.lineTo(396,412);g.stroke();
      g.strokeStyle='#e8c25a';g.lineWidth=5;g.beginPath();g.arc(112,560,70,0,7);g.stroke();g.fillStyle='#ffd77a';g.beginPath();for(var k=0;k<10;k++){var a=-Math.PI/2+k*Math.PI/5,r=k%2?17:42;g.lineTo(112+Math.cos(a)*r,560+Math.sin(a)*r)}g.closePath();g.fill();
      g.strokeStyle='rgba(240,232,214,.85)';g.lineWidth=7;g.beginPath();g.arc(270,240,40,.35,2.8);g.stroke();g.fillStyle='rgba(240,232,214,.85)';[244,296].forEach(function(x){g.beginPath();g.arc(x,216,7,0,7);g.fill()});
      ['#d8544a','#e8c25a','#7ab0e8'].forEach(function(c,i){g.fillStyle=c;g.beginPath();g.arc(226+i*32,424+i*4,11,0,7);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.fillRect(220+i*32,398+i*4,12,16)})}}
  else if(who==='WINCH_KING'){el(270,250,96,92);for(var k=0;k<7;k++){var x=150+k*40,h=k%2?96:120;var hk=part();hk._w=19;hk.moveTo(x-8,214);hk.lineTo(x-8,226-h);hk.arc(x+7,226-h,15,Math.PI,6.6)}
    rect(108,330,324,300);el(108,480,96,150);el(432,480,96,150);poly([0,370,120,350,130,440,0,470]);poly([540,370,420,350,410,440,540,470]);
    extra=function(){for(var s=-1;s<2;s+=2){var r=g.createRadialGradient(270+s*38,250,2,270+s*38,250,46);r.addColorStop(0,'#ffe6b0');r.addColorStop(.22,'#ff9a3c');r.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=r;g.fillRect(270+s*38-46,204,92,92)}
      g.strokeStyle='rgba(255,170,90,.16)';g.lineWidth=9;for(var y=352;y<630;y+=30){g.beginPath();g.moveTo(112,y);g.quadraticCurveTo(270,y+20,428,y);g.stroke()}}}
  else if(who==='HATS'){body(406,22,84,96);el(270,352,56,62);
    [[270,300,104,20,66],[262,250,86,17,58],[280,206,96,17,56],[268,162,74,15,48],[276,124,82,14,42],[268,90,56,12,34],[274,60,34,9,24]].forEach(function(h){el(h[0],h[1],h[2],h[3]);poly([h[0]-h[4],h[1],h[0]-h[4]*.8,h[1]-44,h[0]+h[4]*.8,h[1]-44,h[0]+h[4],h[1]])});
    poly([190,470,30,380,24,396,184,506]);poly([350,470,510,330,520,344,356,506]);
    extra=function(){g.fillStyle='#8fc4ff';[248,294].forEach(function(x){g.beginPath();g.arc(x,346,10,0,7);g.fill()})}}
  else if(who==='MERRIGO'){rect(-10,300,560,30);poly([40,216,60,200,500,384,486,404]);poly([500,216,480,200,40,384,54,404]);rect(140,200,260,370);el(270,200,130,42);el(270,570,150,46);for(var q=0;q<4;q++)rect(150+q*68,580,34,120);
    extra=function(){[214,326].forEach(function(x){var r=g.createRadialGradient(x,318,3,x,318,48);r.addColorStop(0,'#fff3cf');r.addColorStop(.4,'#ffc56a');r.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=r;g.fillRect(x-48,270,96,96)})}}
  else{el(270,212,66,80);body(280,34,124,150)}
  /* dark paint, light from the upper right, soft brush marks */
  function layer(){var k=document.createElement('canvas');k.width=W;k.height=H;return k}
  var d=g.createLinearGradient(120,60,420,700);d.addColorStop(0,'#332a59');d.addColorStop(.5,'#1d1738');d.addColorStop(1,'#100c22');
  var mask=layer(),m=mask.getContext('2d');m.lineJoin=m.lineCap='round';m.lineWidth=9;P.forEach(function(p){m.lineWidth=p._w||9;if(!p._w)m.fill(p);m.stroke(p)});
  g.lineJoin=g.lineCap='round';P.forEach(function(p){g.fillStyle=g.strokeStyle=d;g.lineWidth=p._w||9;g.stroke(p);if(p._w)return;g.fill(p);
    g.save();g.clip(p);g.globalAlpha=.3;g.strokeStyle='#0c0820';g.lineWidth=7;g.stroke(p);g.translate(-3,3);g.globalAlpha=.2;g.strokeStyle='#9d8fe0';g.lineWidth=5;g.stroke(p);g.restore()});
  var seed=7;function R(){seed=(seed*16807)%2147483647;return seed/2147483647}
  g.globalCompositeOperation='source-atop';g.lineCap='round';
  for(var n=0;n<190;n++){var bx=R()*W,by=R()*H,l=30+R()*90;g.globalAlpha=.05+R()*.08;g.lineWidth=5+R()*20;g.strokeStyle=bx>W*.52?'#8577d0':'#0e0a20';g.beginPath();g.moveTo(bx,by);g.quadraticCurveTo(bx+l*.4,by+l*.2,bx+l*.3,by+l);g.stroke()}
  [[3,.34],[5,.24],[8,.18],[12,.13],[17,.1],[23,.08],[30,.06],[38,.05]].forEach(function(o){var k=layer(),x=k.getContext('2d');x.drawImage(mask,0,0);x.globalCompositeOperation='destination-out';x.drawImage(mask,-o[0],o[0]*.7);
    x.globalCompositeOperation='source-in';x.fillStyle=rim;x.fillRect(0,0,W,H);g.globalAlpha=o[1];g.drawImage(k,0,0)});
  g.globalAlpha=1;g.globalCompositeOperation='source-over';
  if(extra)extra();
  return shapes[who]=c;
}

/* ---- scene ---- */
function play(scene,o){
  if(cur)finish(cur,true,true);
  o=o||{};var el=o.el||document.body,names=o.names||NAMES;if(o.names)NAMES=o.names;if('auto' in o)autoOn=!!o.auto;
  var r=mk('div','hzt');r.tabIndex=-1;if(o.still)r.className+=' still';
  var back=mk('div','hzt-back',r),tone=mk('div','hzt-tone '+(scene.light||''),r);if(o.dust)air(r,o.dust,scene.light);mk('div','hzt-dark',r);
  var pl=portrait(r,'l'),pr=portrait(r,'r'),flash=mk('div','hzt-flash',r),fx=mk('div','hzt-fx',r);
  var strip=mk('div','hzt-strip',r);mk('div','hzt-shade',strip);
  var tag=mk('div','hzt-tag l',strip),text=mk('div','hzt-text',strip),wick=mk('div','hzt-wick',strip),choice=mk('div','hzt-choice',strip);
  tag.style.opacity=0;
  wick.innerHTML='<svg viewBox="0 0 26 44"><defs><radialGradient id="hztg"><stop offset="0" stop-color="#ffd36b" stop-opacity=".8"/><stop offset="1" stop-color="#ff9a2c" stop-opacity="0"/></radialGradient></defs><circle class="gl" cx="13" cy="17" r="21" fill="url(#hztg)"/><path d="M13 29v13" stroke="#e9dcb8" stroke-width="3.4" stroke-linecap="round"/><path d="M13 27v5" stroke="#3a2415" stroke-width="3.4" stroke-linecap="round"/><g class="fl"><path d="M13 2C19 11 22 16 21 22a8 8 0 0 1-16 0C4 16 10 12 13 2z" fill="#ffb02e"/><path d="M13 13c3 5 5 7 4 11a4 4 0 0 1-8 0c-.500-4 2.500-6 4-11z" fill="#fff6dc"/></g></svg>';
  var top=mk('div','hzt-top',r),auto=mk('button','hzt-auto'+(autoOn?' on':''),top),skipB=mk('button','hzt-skip',top),ask=mk('div','hzt-ask',top);
  auto.textContent='Auto';skipB.innerHTML='Skip<svg viewBox="0 0 24 24"><path d="M4 5l7 7-7 7M12 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';ask.innerHTML='<span>Skip this talk?</span>';
  var yes=mk('button','yes',ask),no=mk('button','no',ask);yes.textContent='Yes';no.textContent='No';
  var b=o.back;if(b&&typeof b==='object'&&!b.nodeType)b=b[scene.place];
  if(typeof b==='string')back.style.backgroundImage='url("'+b+'")';
  else if(b&&b.nodeType){var cc=mk('canvas','hzt-back',back);cc.style.transform='none';cc._src=b}
  else if(!b)back.style.background='rgba(23,19,46,.25)';
  el.appendChild(r);
  var s=cur={scene:scene,o:o,el:el,r:r,back:back,pl:pl,pr:pr,tag:tag,text:text,wick:wick,choice:choice,flash:flash,fx:fx,names:names,lines:scene.lines.slice(),i:-1,n:0,full:0,wait:0,last:0,speed:o.speed||1,chosen:null,cc:cc};
  size(s);s.onsize=function(){size(s)};window.addEventListener('resize',s.onsize);
  if(window.ResizeObserver){s.ro=new ResizeObserver(s.onsize);s.ro.observe(el)}
  function stop(e){e.stopPropagation();if(e.cancelable&&e.type!=='click')e.preventDefault()}
  ['pointerdown','pointermove','pointerup','touchstart','touchmove','touchend','mousedown','mouseup','wheel','contextmenu'].forEach(function(t){r.addEventListener(t,function(e){e.stopPropagation();if(t==='contextmenu')e.preventDefault()},{passive:t!=='contextmenu'})});
  r.addEventListener('click',function(e){stop(e);if(r.classList.contains('ask')){r.classList.remove('ask');return}tap(s)});
  function on(btn,f){btn.addEventListener('click',function(e){stop(e);f()})}
  on(auto,function(){autoOn=!autoOn;auto.classList.toggle('on',autoOn);s.wait=0;if(o.onAuto)o.onAuto(autoOn)});
  on(skipB,function(){finish(s,true)});on(no,function(){r.classList.remove('ask')});on(yes,function(){finish(s,true)});
  ask.addEventListener('click',stop);
  s.key=function(e){if(e.repeat)return;if(e.key===' '||e.key==='Enter'){e.preventDefault();e.stopPropagation();if(r.classList.contains('ask'))finish(s,true);else tap(s)}else if(e.key==='Escape'){e.stopPropagation();r.classList.toggle('ask')}};
  window.addEventListener('keydown',s.key,true);
  /* load the pictures of this scene first, then begin (never longer than 0.8 s) */
  var left=0,begun=false;
  function begin(){if(begun||cur!==s)return;begun=true;r.offsetWidth;r.classList.add('on');s.go=setTimeout(function(){if(cur===s){next(s);s.last=performance.now();s.raf=requestAnimationFrame(function f(t){if(cur!==s)return;tick(s,t);s.raf=requestAnimationFrame(f)})}},260)}
  var srcs={};scene.lines.forEach(function(l){srcs[pic(s,l.who,l.face).src]=1});Object.keys(srcs).forEach(function(u){if(!u)return;left++;var im=PICS[u]=new Image();im.onload=im.onerror=function(){if(!--left)begin()};im.src=u});
  if(!left)begin();else setTimeout(begin,800);
  return s;
}
/* light and small things in the air: only transform and opacity move */
function air(r,k,light){var a=mk('div','hzt-air '+k,r),n={spark:16,seed:18,fog:5,ember:18,dust:22,rain:1}[k]||14,h='<i class="ray '+(light||'')+'"></i>',q=7;function R(a,b){q=(q*16807)%2147483647;return a+(b-a)*q/2147483647}
  for(var i=0;i<n;i++)h+='<b style="left:'+R(0,100).toFixed(1)+'%;top:'+R(k==='fog'?30:4,k==='fog'?66:88).toFixed(1)+'%;--s:'+R(.5,1.5).toFixed(2)+';animation-duration:'+R(7,17).toFixed(1)+'s;animation-delay:-'+R(0,17).toFixed(1)+'s"></b>';a.innerHTML=h}
function portrait(r,side){var p=mk('div','hzt-p '+side,r),m=mk('div','mv',p);p._pic=mk('div','pic',m);p._who=null;return p}
function pic(s,who,face){var p=(s.o.pictures||{})[who]||{};if(typeof p==='string')p={src:p};var t=TUNE[who]||{};
  var P=window.HZP,k=String(who).toLowerCase()+'_'+face,f=p.faces&&p.faces[face]||(p.src&&P&&P.has&&P.has('full',k)?P.full(k):0),own=!!f;if(f){if(typeof f==='string')f={src:f,x:p.x,y:p.y,s:p.s,flip:p.flip};p=f}
  return{src:p.src||'',x:p.x!=null?p.x:t.x||0,y:p.y!=null?p.y:t.y||0,s:p.s||t.s||1,flip:p.flip!==false,right:t.right,own:own}}
function size(s){var u=unit(s.el);s.u=u;s.r.style.setProperty('--u',u+'px');var sf=window.HZP&&window.HZP.safe;if(sf){s.r.style.setProperty('--sr',sf.r*u+'px');s.r.style.setProperty('--sl',sf.l*u+'px')}
  if(s.cc){var c=s.cc,b=c._src,W=s.el.clientWidth,H=s.el.clientHeight,bw=b.naturalWidth||b.width,bh=b.naturalHeight||b.height,k=Math.max(W/bw,H/bh);c.width=W;c.height=H;var g=c.getContext('2d');g.imageSmoothingEnabled=!(k>=1&&b.getContext);try{g.drawImage(b,(W-bw*k)/2,(H-bh*k)*.4,bw*k,bh*k)}catch(e){}}}
function setPic(s,p,line,side){
  var q=pic(s,line.who,line.face),e=p._pic,fl=q.right?(side==='l'?1:-1):side==='l'&&q.flip?-1:1,      /* right = the painting looks to the right */
    u='calc(var(--u)*';
  e.innerHTML='';e.style.backgroundImage=q.src?'url("'+q.src+'")':'none';
  var sp=!q.src&&s.o.sprite?s.o.sprite(line.who):null;if(sp)q.y=0;
  p.classList.toggle('fig',!!sp);p.classList.toggle('ph',!!line.phone);p.style.marginTop=u+q.y+')';p.style.marginLeft=side==='l'?u+(-q.x)+')':0;p.style.marginRight=side==='r'?u+(-q.x)+')':0;
  p.style.width=u+510*q.s+')';p.style.height=u+680*q.s+')';
  if(sp){p._m=(sp.faces<0)===(side==='r')?1:-1;sp.el.style.cssText='position:absolute;left:50%;bottom:'+u+(680-430+(-sp.y))+');width:'+u+sp.w+');height:'+u+sp.h+');margin-left:'+u+(-sp.w/2+(sp.x||0)*(p._m))+')';e.appendChild(sp.el)}
  else if(q.src){e.style.backgroundPosition='50% 0';p._m=fl}
  else{p._m=line.who==='LEANDER'&&side==='l'?-1:1;var c=mk('canvas','',e),k=shape(line.who);c.width=k.width;c.height=k.height;c.getContext('2d').drawImage(k,0,0);c.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%'}
  /* the mirror sits on the mover's parent so that the dim and the mask still work */
  e.parentNode.parentNode.style.setProperty('--m',p._m);e.style.backgroundOrigin='border-box';
  p._who=line.who;p._src=q.src;mien(p,line,q);
}
/* another mouth and other brows on the painted face. b = place in the picture (x y w h, size of the picture), a = its mean colour there: a new picture with another face gets nothing */
function mien(p,line,q){
  var o=p._pic.querySelectorAll('.mien'),M=MIEN[line.who],f=M&&!q.own&&q.src&&M.f[line.face],i;for(i=0;i<o.length;i++)o[i].parentNode.removeChild(o[i]);
  p._mien=line;
  /* a painted face with this feeling (HZ_ART.mood, pictures em_<who>_<name>.webp, made by pic/faces.py) */
  var G=window.HZ_ART&&HZ_ART.mood&&HZ_ART.mood[String(line.who).toLowerCase()],w=G&&!q.own&&q.src&&G.f[line.face];
  if(w){var K=Math.min(510/G.b[4],680/G.b[5])*q.s,X0=(510*q.s-G.b[4]*K)/2,U='calc(var(--u)*',E=mk('div','mien',p._pic);E.style.cssText='left:'+U+(X0+G.b[0]*K).toFixed(2)+');top:'+U+(G.b[1]*K).toFixed(2)+');width:'+U+(G.b[2]*K).toFixed(2)+');height:'+U+(G.b[3]*K).toFixed(2)+');background-image:url("'+window.HZP.url('em_'+String(line.who).toLowerCase()+'_'+w+'.webp')+'")';return}
  if(!f)return;
  var im=PICS[q.src]||(PICS[q.src]=new Image());if(!im.src)im.src=q.src;
  if(!im.complete){im.addEventListener('load',function(){if(p._mien===line&&p._src===q.src)mien(p,line,q)});return}
  if(!fits(M,q.src,im))return;
  var k=Math.min(510/M.b[4],680/M.b[5])*q.s,x0=(510*q.s-M.b[4]*k)/2,u='calc(var(--u)*';
  f.split(' ').forEach(function(n){var b=n==='brow'?M.bb:M.b,e=mk('div','mien',p._pic);e.style.cssText='left:'+u+(x0+b[0]*k).toFixed(2)+');top:'+u+(b[1]*k).toFixed(2)+');width:'+u+(b[2]*k).toFixed(2)+');height:'+u+(b[3]*k).toFixed(2)+');background-image:url(data:image/webp;base64,'+M[n]+')'})}
var PICS={};
function fits(M,src,im){
  if(M.ok&&M.src===src)return M.ok>0;if(!im.naturalWidth)return false;M.src=src;M.ok=1;
  if(im.naturalWidth!==M.b[4]||im.naturalHeight!==M.b[5]){M.ok=-1;return false}
  try{var c=document.createElement('canvas'),g=c.getContext('2d'),t=[0,0,0],n=M.b[2]*M.b[3],i;c.width=M.b[2];c.height=M.b[3];g.drawImage(im,-M.b[0],-M.b[1]);var d=g.getImageData(0,0,M.b[2],M.b[3]).data;for(i=0;i<d.length;i++)if(i%4<3)t[i%4]+=d[i]/n;
    if(Math.abs(t[0]-M.a[0])+Math.abs(t[1]-M.a[1])+Math.abs(t[2]-M.a[2])>36)M.ok=-1}catch(e){}                /* a page from a file may not look into its pictures: then the size alone decides */
  return M.ok>0}
function mirror(p,off){/* mask is painted before the mirror: use the other edge when mirrored */
  var e=p._pic,l=p.classList.contains('l'),m=p._m||1,dir=(l?m>0:m<0)?90:270,g='linear-gradient('+dir+'deg,#000 86%,transparent 100%)';
  if(p.classList.contains('ph'))g+=',repeating-linear-gradient(0deg,#000 0 calc(var(--u)*3.4),rgba(0,0,0,.5) calc(var(--u)*3.4) calc(var(--u)*5.2))';
  e.style.webkitMaskImage=g;e.style.maskImage=g;e.style.transform='scale('+(m*(off?.965:1))+','+(off?.965:1)+')';
}
function show(s,line){
  var side=line.side==='r'?'r':'l',p=side==='l'?s.pl:s.pr,q=side==='l'?s.pr:s.pl;
  if(line.who==='PLATE'||line.who==='SIGN'){s.pl.classList.add('off');s.pr.classList.add('off');if(s.pl._who)mirror(s.pl,1);if(s.pr._who)mirror(s.pr,1);return null}
  if(q._who===line.who){q.classList.remove('in');q._who=null;q._want=null}
  p._want=line;
  function come(){if(cur!==s||p._want!==line)return;var talks=s.talker===line;setPic(s,p,line,side);p.classList.toggle('off',!talks);p.style.zIndex=talks?2:1;mirror(p,!talks);p.offsetWidth;p.classList.add('in')}
  s.talker=line;s.r.classList.toggle('away',line.cam==='place');
  if(line.cam==='place'){p._want=null;return null}
  var low=line.face==='sad'||line.face==='hurt';
  if(p._who!==line.who){if(p._who&&p.classList.contains('in')){p.classList.remove('in');p._who=null;setTimeout(come,190)}else come()}
  else{if(pic(s,line.who,line.face).src!==p._src)setPic(s,p,line,side);p.classList.remove('off');p.style.zIndex=2;q.style.zIndex=1;mirror(p,0);p.classList.add('in')}
  p.classList.toggle('low',low);if(p._who===line.who)mien(p,line,pic(s,line.who,line.face));
  if(q._who){q.classList.add('off');mirror(q,1)}
  return p;
}
function move(p,m){if(!p)return;p.className=p.className.replace(/ ?m-\w+/g,'');if(m){p.offsetWidth;p.classList.add('m-'+m)}}
function next(s){
  s.wait=0;s.i++;
  if(s.leaving){s.leaving.classList.remove('in');s.leaving._who=s.leaving._want=null;s.leaving=null}
  if(s.i>=s.lines.length){
    if(s.scene.choice&&s.chosen===null&&!s.asked){s.asked=true;return choose(s)}
    return finish(s,false);
  }
  var l=s.lines[s.i],p=show(s,l),nm=l.as||s.names[l.who]||l.who;
  s.tag.textContent=nm;s.tag.className='hzt-tag '+(l.side==='r'?'r':'l');s.tag.style.opacity=l.who==='SIGN'?0:1;s.tag.style.setProperty('--cloth',CLOTH[l.who]||'#e9dcb8');
  s.text.className='hzt-text'+(isBoss(l.who)||l.who==='PLATE'?' caps':'')+(l.who==='PLATE'?' plate':'');
  s.a=document.createTextNode('');s.b=mk('i');s.text.textContent='';s.text.appendChild(s.a);s.text.appendChild(s.b);s.b.textContent=l.t;
  s.n=0;s.full=0;s.hold=l.wait||0;s.blip=0;s.wick.classList.remove('on');
  move(p,MOVE[l.face]);
  if(s.o.onLine)s.o.onLine(l,s.i);
  s.r.classList.toggle('close-l',l.cam==='close'&&l.side!=='r');s.r.classList.toggle('close-r',l.cam==='close'&&l.side==='r');s.r.classList.toggle('is-black',!!l.black);
  /* the walk of Merrigo belongs to two lines. Who speaks after them stands free again */
  if(s.el.classList.contains('gone')&&l.do!=='walks_round'&&(s.lines[s.i-1]||{}).do!=='walks_round'){s.el.classList.remove('gone');[].forEach.call(document.querySelectorAll('.hza-fx canvas.hzx'),function(c){c.style.transition='opacity .3s';c.style.opacity=0})}
  if(l.mus&&window.HZP&&window.HZP.music)window.HZP.music(l.mus);
  if(l.snd&&s.o.onSnd)s.o.onSnd(l.snd);
  if(l.bells)for(var i=0;i<l.bells;i++){ring(s,i*430);peal(s,i*430)}
  if(l.do)act(s,l,p);
}
function peal(s,ms){setTimeout(function(){if(cur===s&&s.o.onSnd)s.o.onSnd('bell')},ms)}
function act(s,l,p){
  var d=l.do;
  if(d==='shake_no')move(p,'no');
  if(d==='leaves')s.leaving=p;
  if(d==='dark'||d==='light_out')s.r.classList.add('is-dark');
  if(d==='candle')s.r.classList.remove('is-dark');
  if(d==='light'){s.r.classList.remove('is-dark');again(s.flash,'go')}
  if(d==='ground_jumps'||d==='chain_runs')again(s.back,'sink');
  if(d==='bell')for(var i=0;i<4;i++)ring(s,i*430);
  if(d==='title'&&!s.fx.querySelector('.hzt-title')){mk('div','hzt-title',s.fx).textContent='Horizons'}
  if(s.o.onDo)s.o.onDo(d,l,s.i);
}
function again(e,c){e.classList.remove(c);e.offsetWidth;e.classList.add(c)}
function ring(s,ms){setTimeout(function(){if(cur!==s)return;var e=mk('div','hzt-ring',s.fx);setTimeout(function(){if(e.parentNode)e.parentNode.removeChild(e)},1600)},ms)}
function tick(s,t){
  var dt=Math.min(.1,(t-s.last)/1000);s.last=t;
  if(s.i<0||s.i>=s.lines.length||s.r.classList.contains('choose')||s.r.classList.contains('ask'))return;
  var T=s.lines[s.i].t;
  if(!s.full){
    if(s.hold>0){s.hold-=dt*s.speed;return}
    var a=Math.floor(s.n);s.n+=dt*42*s.speed;var b=Math.min(T.length,Math.floor(s.n));
    for(var k=a;k<b;k++)if(/[.,!?]/.test(T[k])&&k<T.length-1&&T[k+1]===' '){b=k+1;s.n=b;s.hold=T[k]===','?.09:.2;break}
    if(b>a){s.a.data=T.slice(0,b);s.b.textContent=T.slice(b);if(s.o.onSnd&&b-(s.blip||0)>3){s.blip=b;var bl=BLIP[s.lines[s.i].who];if(bl)s.o.onSnd('talk_blip_'+bl,{gain:.5})}}
    if(b>=T.length)filled(s);
  }else if(autoOn){s.wait+=dt*s.speed;if(s.wait>.9+T.length*.03)next(s)}
}
function filled(s){var T=s.lines[s.i].t;s.a.data=T;s.b.textContent='';s.full=1;s.wait=0;s.wick.classList.add('on')}
function tap(s){if(s!==cur||s.i<0||s.r.classList.contains('choose'))return;if(!s.full&&s.i<s.lines.length)filled(s);else next(s)}
function choose(s){
  s.r.classList.add('choose');s.tag.style.opacity=0;s.choice.innerHTML='';
  var f=s.scene.choice[0].lines;if(f&&f[0])show(s,f[0]);
  s.scene.choice.forEach(function(c,i){var b=mk('button','',s.choice);b.textContent=c.t;b.addEventListener('click',function(e){e.stopPropagation();
    s.r.classList.remove('choose');s.chosen=i;s.lines=s.lines.concat(c.lines||[]);s.i--;next(s)})});
}
function finish(s,skipped,quiet){
  if(cur!==s)return;cur=null;PICS={};clearTimeout(s.go);cancelAnimationFrame(s.raf);window.removeEventListener('keydown',s.key,true);window.removeEventListener('resize',s.onsize);if(s.ro)s.ro.disconnect();
  /* a skip still tells the game what happened: every "do" that was not shown yet */
  if(skipped&&s.o.onDo)for(var i=s.i+1;i<s.scene.lines.length;i++){var l=s.scene.lines[i];if(l.do&&!DRAW[l.do])s.o.onDo(l.do,l,i,true)}
  var r=s.r;r.classList.remove('on');r.style.pointerEvents='none';setTimeout(function(){if(r.parentNode)r.parentNode.removeChild(r)},quiet?0:320);
  if(s.o.onEnd)s.o.onEnd({skipped:!!skipped,choice:s.chosen===null&&s.scene.choice?0:s.chosen});
}

/* ---- bubble in the fight ---- */
function bubble(text,who,el,sec,at){
  el=el||document.body;who=who||'SIGN';
  if(el._hzb)el._hzb.end();
  var sign=who==='SIGN',b=mk('div','hzt-bub'+(sign?' sign':'')+(at&&!sign?' at':'')+(isBoss(who)?' caps':''),el),h,u=unit(el);
  b.style.setProperty('--u',u+'px');b.style.setProperty('--who',INK[who]||'#7b4b1d');
  if(!sign){mk('b','',b).textContent=NAMES[who]||who.charAt(0)+who.slice(1).toLowerCase().replace('_',' ')}
  if(window.HZP)b.style.marginLeft=0;b.appendChild(document.createTextNode(text));
  function mv(x,y){if(sign||!at)return;var w=b.offsetWidth,W=el.clientWidth,H=el.clientHeight,m=8*u,cx=Math.max(w/2+m,Math.min(W-w/2-m,x)),hh=b.offsetHeight;
    y=Math.max(hh+m+8*u,y);b.style.left=cx+'px';b.style.bottom=(H-y+10*u)+'px';b.style.setProperty('--tx',Math.max(20*u,Math.min(w-20*u,x-cx+w/2))+'px')}
  if(at)mv(at.x,at.y);b.offsetWidth;b.classList.add('on');
  // a hint of the fight stands there: the bubble goes down until both are free (also when the hint comes later)
  // the fight is won or lost: old words go, so that the big word stands free. Words that come after it stay
  function over(){var B=window.HZBattle,g=B&&B.g;return!!g&&(g.phase==='won'||g.phase==='lost')}var W0=over();
  function free(){if(!W0&&h&&over()){el._hzq=[];h.end();return}var q=el.querySelector('.bhi.on span'),t=b.offsetTop,i=0,r,z;if(!q||(at&&!sign))return;for(;i<14;i++){r=rect(q);z=rect(b);
    if(r.right+6<z.left||z.right+6<r.left||r.bottom+6<z.top||z.bottom+6<r.top)break;t+=12*u;b.style.top=t+'px'}}
  free();var fr=setInterval(free,160);
  h={el:b,who:who,move:mv,end:function(){if(h.dead)return;h.dead=1;clearTimeout(h.t);clearInterval(fr);if(el._hzb===h)el._hzb=null;b.classList.remove('on');setTimeout(function(){if(b.parentNode)b.parentNode.removeChild(b)},220)}};
  h.t=setTimeout(h.end,(sec||2.6)*1000);el._hzb=h;return h;
}
/* talk() keeps a line of waiting scenes for each element, so nothing covers anything */
function talk(scene,el,at,onDo){
  var q=el._hzq=el._hzq||[];scene.lines.forEach(function(l){q.push([l,scene.sec||2.6,at,onDo])});if(!el._hzr)run(el);
}
function run(el){var x=(el._hzq||[]).shift();if(!x){el._hzr=0;return}
  var l=x[0],p=x[2]?x[2](l.who):null,h=bubble(l.t,l.who,el,x[1],p),fol=x[2]&&l.who!=='SIGN'?setInterval(function(){var z=x[2](l.who);if(z)h.move(z.x,z.y)},50):0;
  if(window.HZP&&window.HZP.snd){for(var i=0;i<(l.bells||0);i++)setTimeout(function(){window.HZP.snd('bell')},i*330);if(l.snd)window.HZP.snd(l.snd)}
  if(l.do&&x[3])x[3](l.do,l);el._hzr=setTimeout(function(){clearInterval(fol);run(el)},x[1]*1000+160)}
function clear(el){el._hzq=[];clearTimeout(el._hzr);el._hzr=0;if(el._hzb)el._hzb.end()}
function find(data,when){return(data.scenes||data).filter(function(s){return s.when===when}).sort(function(a,b){return(a.order||0)-(b.order||0)})}
/* parts of faces, painted from our own pictures full_brisa, full_teo, full_otta, full_pip. flat = closed mouth, down = sad mouth, open = small open mouth, brow = raised brows */
var MIEN={"BRISA":{"b":[314,165,72,47,675,900],"a":[167,120,97],"down":"UklGRioDAABXRUJQVlA4WAoAAAAQAAAARwAALgAAQUxQSH8BAAAB5+GokSRHjm7kev9bHZiLiBgQTFPwMVqIt73/pb0HtRh/0jhDSCho24ZR9y9/whuHiP5PwNg7uC3imogAwLwhIphhDhEcgCQAbNpGYDn9/2NTEgxtV/LgGBEK27ZtkgKZXRntD/CnIREBI0Q5YBfGQwDLFa0dyBeWxoC1yyLTJTo3RhGRUhNRMBMzN+k8NNWhu4eq2cOeancNcPctTO6frqkmD6QlU3h2QMKdCFe2gfSAqLUA+R7cyoCEB1IfJKoyIB6EI0gKyHdY6OMR5ARkRA4OHdzl6MLJ5RjDGN71+yBpzMmlPWzmmw9uE9AYEYrQcJJtR4Id0J0IZiS5B18naT24BXkCKsIO5ObBW5il39UANiDIcI9pvrlhBcFz4XNgJk7e0OIDbOFGhMkQ6j75gsqa0m520+UjeXLlq8ZqnFE1Usf6dYnTZNfnq/fELM7CZIMnSS2egLYHByb0b+TiwEkPP6s8wjuN6UOr1tErT8DuVfmIx+y47nUJhd8eAQBWUDgghAEAAFAIAJ0BKkgALwA+PRqKQ6IhoSIu+SgAQAeJZQDJvHvk/BWpOi039Bi3V3dEdIygknAcUKt8/d0fjrQ9vpqXV/Map3K+v/pUXzEVgAD+5c7kvWo//CtcGujDPN//JT+iHru3Dat5SWNZpJSQ2hGvUQ85HIvI9HVnK8Ctc9Snndku/Zn1kon2Va4sJDJf/XEne2vXwS0AcYpyqPZ1CG8ziN3zLrQMA3ZkIynLCC/CyAY+3OWmOKgSJ8GFM3UeUhWTHmTXBTAi+cR98XAlUOHTMBm/kw+GO46S2U8W7ZZvMiN0nDsl0S/pEl00FABE0MY9V1hjkMebk7M4KHqGKhHEJePArEIBv/vwZp6E4TdW0qDnIE0uCB8PIZAh93/RrfnvRvYFXh6w/Kd1cyAllW8amrTQQgA7gjeYnvobr/LGuP8wejeTm325KvoPz5skLXmy5hHXGUWFTo1LKAjJFIuTpVnI36CmUV8cubwKKgfO19Mvvl5u8teKgrThcqciU5DD7N8YAAA=","flat":"UklGRiYDAABXRUJQVlA4WAoAAAAQAAAARwAALgAAQUxQSH8BAAAB5+GokSRHjm7kev9bHZiLiBgQTFPwMVqIt73/pb0HtRh/0jhDSCho24ZR9y9/whuHiP5PwNg7uC3imogAwLwhIphhDhEcgCQAbNpGYDn9/2NTEgxtV/LgGBEK27ZtkgKZXRntD/CnIREBI0Q5YBfGQwDLFa0dyBeWxoC1yyLTJTo3RhGRUhNRMBMzN+k8NNWhu4eq2cOeancNcPctTO6frqkmD6QlU3h2QMKdCFe2gfSAqLUA+R7cyoCEB1IfJKoyIB6EI0gKyHdY6OMR5ARkRA4OHdzl6MLJ5RjDGN71+yBpzMmlPWzmmw9uE9AYEYrQcJJtR4Id0J0IZiS5B18naT24BXkCKsIO5ObBW5il39UANiDIcI9pvrlhBcFz4XNgJk7e0OIDbOFGhMkQ6j75gsqa0m520+UjeXLlq8ZqnFE1Usf6dYnTZNfnq/fELM7CZIMnSS2egLYHByb0b+TiwEkPP6s8wjuN6UOr1tErT8DuVfmIx+y47nUJhd8eAQBWUDgggAEAABAIAJ0BKkgALwA+PRqKQ6IhoSIu+SgAQAeJZQDJRG3QX65g0GoAaL1uru6I6RlJV/gEwkQz0Uk9XRbEjY3L5Xvbx5DeZBmorPgA/uXO5L1qP/wrUw72dzX/8lPruyi57sikNkivh1YPT6GEz++cjkXjOjjEiF+1ahtWqc+lj+7vlg5eyrXFCdLf+wnO9thHyBW8jN3VOmOxhDz7kJMnBRgrhMBJUWCZo/fpRjeCZmEuUw86ItXf1c06ofTO17U5iIfU+wX3+18JpxOXk4HaW7Z3a1KT0TQ5S0/wV7oJE4uRnAe4laGpmsh9bfKXUnk8UM87VZIAlgfBaMlVlZmx/8q9SvKJ9fESKxPP58KPmsVBp46HcYca35x/JrkR5+g8x4r52mV26fV3anVllT+lvKDOd2Tmhv8qGrH+wRPzW3NLzj4RDrebJcOBguYR1zQduDINz6tvbVASuBLnXbE3Mor45cngUVA64Yir8+EvF4ianXgf9tpphoBFmYIyYAAAAA==","brow":"UklGRigFAABXRUJQVlA4WAoAAAAQAAAATAAAJAAAQUxQSOcBAAABgCRte5vGNiWNlnYHpcuDzwArRtnlFLkWw66tyBUQk55olyPQ0l1nLPH/MmKSbUQ4cBtJkVK9u3eLQw1vsP5T2bmCopy9FmwR6qaipJRfgx8F0h7dpuK91knJMQ/ln77U4rnXrDrGcW/9RCoOpsNmTZ01w6iKZsNLT85aWV4yyLK9izs5a8yjZMs8SRwqsybuRm1SMAz86CenBtGQf+sagvLfdYJ0J77vhzEGN4RVanT57Z14D+Afi8FRQTN0YPHDzqHhxCkR6nps8PweAYRv14cO8isvW6dK9QBFZUKVZmxhfS2fsOEsyrDbOm71+K0q1QPkVzymNGbUOdlEnMvO15qg+eN6EZnQztPCh7QQd7ep7oTSmO/nKw91LqfavHkHEKwCUqzz7xjzAN+HlsuX4LhzObvsGVjq8x4pgC26FIgTaHiXjnMVTnqT5VO/cKtKjZv3BNSK/KHUSO+BWgW7QJSR+Ftxe/ye1AAQ58xG9P7UIQVL0zRwb/2M22zIjrcsS8+mfqpPTrXRCW0yM+RtS9O6igO0yWqIg3cx7mbIWU4JcE0Y7fsXzwNWJ3rZFA0aCJpnxLjXOimvKE8haJ5h9aWKYeVonpH3m6kPoOgCnzFXuUBxb/mM0ZoKisjKGcPVHpYr/lpZAFZQOCAaAwAA0A4AnQEqTQAlAD49GItDIiGhGIoFtCADxKALs5wNX+WlH54viKj019NC15jfOmbdzoXfRO8LmGNEUePVQO630axz/ZWwFOXKurT5jXAJByDT3qL4nD6S0nIgSKCHh9lviQAucfRMuGxe7SHHL6lSFkeGHh/7A23V8sOv7SJrAAD+8d3woWI5k1mxAiu+8/U3gc5em1hHy3Cftr0BjDiA3HfztXzrDfbfVkk5Dsl5ZiM4Kgh8FDvpYCQe/85IBWCQ3QCD2yBQYUtrhnti08CFRrdYQ6M0jVUPJGJA/YcwWe6/xS2RYOVc/tg301H0Vxd0PWQ6a1yJn732d/7P0P/HpYJrIoXTouPPHmUJdfiTli+fIMwXFKS0C//mn8pv/9U7Yp7/+NNWuzjHj/Cq9yP7p66JvgdR3//f02DHE/p2D1Fto4rs3MX+O6gP8x1ptLs2XMgtKg4tnwM6bRzsbAUOpE4QcBO2J4+fX/8cAv8Rb+/lK+RQA/6ikPEUs0lwblonAdC3c8TpEVn1gw3RrRmrj1F4R3VcY5DU6H8KYWKYUlpEpCG/PhzrvzsZFHTAAY1yOLg5/3ADes3TcBOxFUvbxlkSPEQDuE1jfahq+j1xCwTf5dS7sgWJs5OYZOWYaMKTiVEnc86NB1qo3iw+FE9a9LCoMZFTlkRjutD92+ANL6xYY2QLIfyqNsfNxqejhdQpzrjXm9NkQa6r62z7/v1UGsPDLK1MtoHABySjszqSK27HfTEePfazYfEgqtxapOi8SIRLy7j+FFiLiharZP/u+Pj3+aLvGdOiX1JxuCfmazZNmMyA8BXSm+GDGelRTR/JtX1ot7TkqcTdVyoeLNlOr/3n+aW20kjf2b8LOTqUTNNOPD3EvpAlokGmmPen9wtaI/1L4xUiAx+3gMs3a3zcrqpULHM9DaV9X9zGkuKcyDjli/1qo1GhESj+gCA2IXAOv+lMgIRzD7/TE8sm5SRfFVF8SUFOgmW24c/MZxBd8QuMM/yn1a8GDEvemTiJJywL7SmJ0Sek6TGwsVuX/hGk36On7X3YcC/gAAA=","bb":[319,106,77,37],"f":{"calm":"flat","sad":"down brow","hurt":"down brow","angry":"down","surprised":"flat brow"}},"TEO":{"b":[344,162,71,41,664,900],"a":[169,129,109],"down":"UklGRv4CAABXRUJQVlA4WAoAAAAQAAAARgAAKAAAQUxQSJ4BAAABgORsm9rGoCTlNnyKMgaPYHkbzcFygIyytbItO7KyKh2DGTyyKDDj+v+ntIwIBm7bxum1wBaS3dsblL+ra6lMJpPSpDd1frlSrazmp2QL6ZX2iWNT0hgLUtNm9vafmXt/1aekWeEtWUvn2g8DbywMbNGSgapZo/cYRlEUeEy0alJQvUzOWDTucZYjB81s0mt/3OKsL9GUhiZZN9xIijZW8xmcQC+awkiI9mlrAwnXS6Z1y41kqHt/3uVxlMElTywwAc9oeMlhOJ8aKzkE51NndbTk0NRGSYcnv2YBNPDca8sEj5JBz+9dDyr4N5ZZhI7sRov2r+5ZAB5GVgW+fzP51QbpnkMD/5puZuAv8qn8RgscsDNS5iQoPglgFyd87JnljIYSQC+Of9sj4tONcXEguP/IPd0TAeHixOCAJ4A0ludVRTLOfTTs9kp68gFGw5MLLycV/pbDwpNXYk6Nb0g4oNLnadyCXInFW/51J07GrWQPeCvRU41bqdIULcbc68k7Rtavk2g5jmPHvDllWrVarbKa1b/BDx3/S/cf6gpWUDggOgEAAPAHAJ0BKkcAKQA+PRyLRKIhoRM6rKwgA8SzgGQQxjZ8iaT5irEubJzDrh6pk7Jv8mWmIpJOclpvwG/j557i5NKrBUg5eGRBAAD+rwouaiQTzXohpEeyOB/+4/ytfsCUH/5Z//st/yi52wMzNSxc6Maew0b6ZK/C4QtRAep3gS6GQoYJ/+aOkoGKdldI6MBFFXjlQuEDVDg/MFXd7e0/OUczedzTfvff+sIjYLhYcqbEF6dzb+O9nj+FKgwlUNMrzil5kxefAjVgE2dWxV6FRHkrtk2byTGBuk1gI4lBB7ep7lvfVhmO6tnSOSMIXZnIYmGXyDVFydir/hb8YRTJkj/GiZx3S9frml+LckhuiGC1KLKGhkMhgZjNh6Zu90AybJ6ujU0pM7ZwgbGp3hFBfL7oSvu0lNbXROAA","flat":"UklGRvQCAABXRUJQVlA4WAoAAAAQAAAARgAAKAAAQUxQSJ4BAAABgORsm9rGoCTlNnyKMgaPYHkbzcFygIyytbItO7KyKh2DGTyyKDDj+v+ntIwIBm7bxum1wBaS3dsblL+ra6lMJpPSpDd1frlSrazmp2QL6ZX2iWNT0hgLUtNm9vafmXt/1aekWeEtWUvn2g8DbywMbNGSgapZo/cYRlEUeEy0alJQvUzOWDTucZYjB81s0mt/3OKsL9GUhiZZN9xIijZW8xmcQC+awkiI9mlrAwnXS6Z1y41kqHt/3uVxlMElTywwAc9oeMlhOJ8aKzkE51NndbTk0NRGSYcnv2YBNPDca8sEj5JBz+9dDyr4N5ZZhI7sRov2r+5ZAB5GVgW+fzP51QbpnkMD/5puZuAv8qn8RgscsDNS5iQoPglgFyd87JnljIYSQC+Of9sj4tONcXEguP/IPd0TAeHixOCAJ4A0ludVRTLOfTTs9kp68gFGw5MLLycV/pbDwpNXYk6Nb0g4oNLnadyCXInFW/51J07GrWQPeCvRU41bqdIULcbc68k7Rtavk2g5jmPHvDllWrVarbKa1b/BDx3/S/cf6gpWUDggMAEAAFAHAJ0BKkcAKQA+PRyMRCIhoRM9VQAgA8SzgGRFStlf4tf+Vse4oKD0yn73kW2AcfRARKXOODUQFD6DTjaP/26/yAAA/ugZXvbJDs+2/mvK/fWdwzRv/wHFOxp3f/xvHku7d8/eCzIi/UTw1y1W3x8tVG3N0tBUZFrC3pM/FSmMfOJ4hswhym6i+VO7zLrxArysfgf/BULLPeiJNceyJV3urypX9Z+XSrvRxHZX1wqVxIBcymR8WhkDNeWoigtePdaNRQIMqvUDHu1ELu3kq3mRsPk9qYrGMiRCXWSU72ErDb+jM9R48hiCxEVIywXvZurzaYaglyzCCIbvw2YkDLfRfyhiuRxZPtj+vbRONR6HtQ0axk85j/L/bohX8cE/bJjrGpupoQbWLepo7qucwAA=","open":"UklGRuQCAABXRUJQVlA4WAoAAAAQAAAARgAAKAAAQUxQSJ4BAAABgORsm9rGoCTlNnyKMgaPYHkbzcFygIyytbItO7KyKh2DGTyyKDDj+v+ntIwIBm7bxum1wBaS3dsblL+ra6lMJpPSpDd1frlSrazmp2QL6ZX2iWNT0hgLUtNm9vafmXt/1aekWeEtWUvn2g8DbywMbNGSgapZo/cYRlEUeEy0alJQvUzOWDTucZYjB81s0mt/3OKsL9GUhiZZN9xIijZW8xmcQC+awkiI9mlrAwnXS6Z1y41kqHt/3uVxlMElTywwAc9oeMlhOJ8aKzkE51NndbTk0NRGSYcnv2YBNPDca8sEj5JBz+9dDyr4N5ZZhI7sRov2r+5ZAB5GVgW+fzP51QbpnkMD/5puZuAv8qn8RgscsDNS5iQoPglgFyd87JnljIYSQC+Of9sj4tONcXEguP/IPd0TAeHixOCAJ4A0ludVRTLOfTTs9kp68gFGw5MLLycV/pbDwpNXYk6Nb0g4oNLnadyCXInFW/51J07GrWQPeCvRU41bqdIULcbc68k7Rtavk2g5jmPHvDllWrVarbKa1b/BDx3/S/cf6gpWUDggIAEAAJAHAJ0BKkcAKQA+PRyMRKIhoRIsBOwgA8SzgGZ/UAITIaRnCL7UpFnvgbiTrXVsjvbHR4ln/bxW1JAeLlgpW63cnEPTAAD+6Ble9skOz7b+a8r99Z3DNG//Ytjc+yg//jePSt5LrxHdmYumaKHztKzEFXIPqQ4SqF64pBrIc0M925zLGFfW86lhH4ZxR5pzRC/IgbF/EEbq3PbeZcCXr5fZI0nP1O3GpXZ5CbWN62V+WHOVVsYRyQcNMrzA9i/+uHFlJm21ssb3wO4zxq0Lj9mGU5mffjeheQXc05DGmsMnynMkeDCSg+M+yRt7GXMOeD2Y0JZ3WBOH19be84N3+VAhGDZoAL5Mn+X+3G19/qP3VoTGpzfkRHytTopqL86gAA==","f":{"calm":"flat","sad":"down","hurt":"down","angry":"down","surprised":"open"}},"OTTA":{"b":[283,165,80,51,679,900],"a":[172,98,51],"down":"UklGRu4DAABXRUJQVlA4WAoAAAAQAAAATwAAMgAAQUxQSIkBAAABgCRte9rGME6Z6RThFd+Atp4crPvWk22mFwgnq9IpmDkMkmz/+n8VlhHhwG3bSIodqGsEe29m36D9yTKsBUGWoUjpa8FEiikR3llUIwiEDmttpoZTyqgRLCSqrz2m74fLphAsGORV/5pyjQdCYMeoD4Gwcz+Zl0dwVrZjtHet79invamHxj12IL7rhXj5YQ7vA79rcZwcXnftMU4L8DghJMbpIDVOBJlxHpBAYtwV4AM87rkDFIDfDuDjBMD4CP03tjQwPsIFpsWdsHtjLxiSQPgIsymmbMlpiBvbjm2ZUKAF3TZT9/LhW9zYZ05uS4cCK+gJGozd7//VUSgABJm+aokFDQTCqrNSCaObY3ZDIYxuK3k2AgRVF/fYHQFB1fu8oSBsMOgaCudmRNVQbOUrtyOKlpC5V2QmaCnvc6O3Kh73bsRWxaOnMyfPG8sY6UlJ2N54xkgP+FUW00gprjFSdMun6L757kH0/eBO8Z13Gm0/+VyUCbwVTqQgShD+ozesBZgsQ/vHSgMAVlA4ID4CAADwCwCdASpQADMAPj0ei0OiIaEU3VTcIAPEsoBgEDIQt+RmF1TDu2veayI5/X4H5dVk9RiZ8RW1zXvfU7ZZSPJSY/89Y/HaAnB+T+F8LOCEiiMCyVu/fdrU+aho0GHrJtfn2oiz68D8AAD+y/YMhq1EmXKALTH25hYDeWa1hrQ2Xdc+tKJnTv/+dn0y3PjNACPjGfXr/9CiHAxV+Jszz3hf/JtkFCCwcdhiWxYHr9I2UDkhAFqYdU5C0HkxwLvV+oHDTdvuiPyggEuHbYFCjkK6t+kJxhmAJe3R1m44e5i8Z7PcEMHv4EM51N5jcbIadVN5KR613HusIN/WxOmpbHBPr+fHzFfWmM2P+o6X/1NZhCCyDJvp1xINwqp9OG7wbRjY47F76eidKYXe7xfQOqkGaryZBuvQzNLZWa6KkgCmIdLIvom40Qerqm0k6DP7bX8Y77eYvgGwzLTIyQG4RfBnVNJwXCQ5akCPqg6LEESOxgQWImono7IFHC76Dpk1CZgaqdZB4pinc36mjTNzqxw9BxsmB4jyKCSoZBxrPn8sEGK/kotaXEEn0XEQo+IJQDD8gY+RXSWn+WaSZAtNivUVn9H5W4f8S1O5dO1BNoyAFs19i0+TEnNqaCV5hfzJvIyI2u5ANOX/6SwZWFcjBOJ3RgEgClZaK40D8+rMLutZ2V5t0Oi4feiE4W5UIAxFUemv8MtO5Wbol+HHRtL6fuNNjYvx2fytDc8r3OtsFnz4N2PUjuDnGyfM7nfdgAAA","flat":"UklGRuADAABXRUJQVlA4WAoAAAAQAAAATwAAMgAAQUxQSIkBAAABgCRte9rGME6Z6RThFd+Atp4crPvWk22mFwgnq9IpmDkMkmz/+n8VlhHhwG3bSIodqGsEe29m36D9yTKsBUGWoUjpa8FEiikR3llUIwiEDmttpoZTyqgRLCSqrz2m74fLphAsGORV/5pyjQdCYMeoD4Gwcz+Zl0dwVrZjtHet79invamHxj12IL7rhXj5YQ7vA79rcZwcXnftMU4L8DghJMbpIDVOBJlxHpBAYtwV4AM87rkDFIDfDuDjBMD4CP03tjQwPsIFpsWdsHtjLxiSQPgIsymmbMlpiBvbjm2ZUKAF3TZT9/LhW9zYZ05uS4cCK+gJGozd7//VUSgABJm+aokFDQTCqrNSCaObY3ZDIYxuK3k2AgRVF/fYHQFB1fu8oSBsMOgaCudmRNVQbOUrtyOKlpC5V2QmaCnvc6O3Kh73bsRWxaOnMyfPG8sY6UlJ2N54xkgP+FUW00gprjFSdMun6L757kH0/eBO8Z13Gm0/+VyUCbwVTqQgShD+ozesBZgsQ/vHSgMAVlA4IDACAACwDACdASpQADMAPj0WiEQiIQueOBAB4llAMSZADrBDVwP2wGzAerznb9Nr3mwlXnlhGq4+r+aqie3mTkNBPAoMEUadPuVlEmeh2AocXClcoko/HiWZ5AEGGkzkdGAl5Nqxpa6h6SmPl2h98OeEAAD+y/YM6acceT2b5fhZr7oNknEEC6D1bzGDPowd3/+do71i//nf3TN/0w+vX9Cow754f9Js/ZNSZu/Jtj8sTtg8uFAL3AhF+u7phFfe1mUvCXY+IW/F3LxGPygzdhh00WXURXpw1MLR+LbLM7Zj6C+54qF7QAkD92e1iYtLpgtK7w4ciLqInDw56kTXfiw1a2n72xKh0qrF/jeWgY+MmXwHVa4u2GnMqMP04Ya+s5mn27l1Y1JXEEw2zsFLYMnTFNQn9by1fd5KE7txNpXRPORkrHXVF5WKOCuXU9DiDE3dDewUYGrhewoYVjIEVZOZ/sL6iMUbk967zHEdAQvOvYaO+/OrO852Tn5SPxxaRL90kbsCcFPwkZGsYXmmczdnsg4g9rOC4lKqnrS4iF/1sz+oYnuKRmhGvWOPQrVtYjFYbgShmfiMf4hVwiMeJPx69NRR+ZWOE5IhpHLtV9NYEVt47gBybNOoueB41U7GQuZViYHJED9Co3EnX2MNz3Elsy0vaxDyKHHJgsaGNRSXeNVoFhWA4XzkSvT+hL4cdfqEr4h1nkmaEWz9PcC/kqG0vfn/z4N2PjKp6Hbs35xA/iMAAA==","open":"UklGRs4DAABXRUJQVlA4WAoAAAAQAAAATwAAMgAAQUxQSIkBAAABgCRte9rGME6Z6RThFd+Atp4crPvWk22mFwgnq9IpmDkMkmz/+n8VlhHhwG3bSIodqGsEe29m36D9yTKsBUGWoUjpa8FEiikR3llUIwiEDmttpoZTyqgRLCSqrz2m74fLphAsGORV/5pyjQdCYMeoD4Gwcz+Zl0dwVrZjtHet79invamHxj12IL7rhXj5YQ7vA79rcZwcXnftMU4L8DghJMbpIDVOBJlxHpBAYtwV4AM87rkDFIDfDuDjBMD4CP03tjQwPsIFpsWdsHtjLxiSQPgIsymmbMlpiBvbjm2ZUKAF3TZT9/LhW9zYZ05uS4cCK+gJGozd7//VUSgABJm+aokFDQTCqrNSCaObY3ZDIYxuK3k2AgRVF/fYHQFB1fu8oSBsMOgaCudmRNVQbOUrtyOKlpC5V2QmaCnvc6O3Kh73bsRWxaOnMyfPG8sY6UlJ2N54xkgP+FUW00gprjFSdMun6L757kH0/eBO8Z13Gm0/+VyUCbwVTqQgShD+ozesBZgsQ/vHSgMAVlA4IB4CAAAwDACdASpQADMAPj0ci0SiIaEUCZyIIAPEsoBi+0r3t2QqqTdrW89ERr+yIdbpr5TcE3Whrm0gSsqmeWYePEqOwL2XtcfjZRSwQXR2VDkDNefarDh4Zy9hBiKzXYDNSf8MKTewjqJvYgjgAP7Lm9/nj2At5uuZRqj9B2P3p7K51EUq3LeSnsMz//z9hsIwf/O/zLLp3x0Jv/1CW2+zT/y0P/ify1HvkrgeEwrAze9s/pwx2R6il7G3wv1V2JGMfuR/c5NkFoCe2kgUxGSdiWHxTc+qIEkPBOko9eegdLlWWZ7Fp5NntwDxWjjh4NJrCIodj4fzo+7geD6v9SYKG+yUOHYc7rirnl478mQIvWRLEbLjtA379mN2d8XdIwolUkaAsw0XXdw4IVy3jE/vMD5Pad8IInx/0vwEJuc8uOM6R4xk+d85WmM728qFgNqQXR5uyBVHAPRvyU+YZRYWz9CJ56vP7stu6l2WgN4pinc36mjTNzq0Y/p9FYugRIQVjvl8Tzrq0ZvCPDWPHSN+zdUTdIfIMv5PLYYFA7T/3R5wxLDnzbf1xZceLEK1WOGi5vlZesd4FhiZkBu/rtPchfXT6PjOzGoVPVbeICRYTmJBoO7su3pa8Ey5NWSy9noabnAUd4XM/25DbCegeuirKjGTyz3R8XIm4D/xK6VipmGbUUQlp+l1IiWNG06FaiiOLvfwabNRy5KITO2NU0cAAA==","brow":"UklGRrgFAABXRUJQVlA4WAoAAAAQAAAAUwAALgAAQUxQSPABAAABgKTtf6KGEdxvkfpQvYHLdNWb9Eo87EhZ1S4A1G22PQGuwSFM/v8mlWVEMJQk2cWu8FytF3DBL3j+fGqGl6OhqYQgsVJTWiRiqtPwknThccoiPVmK6MrAKjbZjLV3updQpRtv6pGNZhz2yldnGyQ6NSgCnoO6c0/tjdkLVQijYZ/VpoaTpWlDCbgb3nNcQxnMvdA619Dl3tYejiANuhuR6heZ99YEgEYpS7wy/Xfp/IONAOwWLZnQAsu0NACAPaa8UjuJ7F5VBqCDXOjxves60Cx3S9rvIk3LudyNSHfiJZGm/3WxE+OCo1Kaxt1RgoNsjWAbVK724tymQAeCbTeCyXIwGhq+g0GJLnmhliixUiK6JD10B+zdTuowy4ZNi48QFunJYhDfQf1aqNHMyMxy79QYjLW3DPECO0BpgosnnKU/HME4bM9cHr+JfNhLMm/uFmBo+obOO/k1LyTCo4HuvEqJV5iJvge4zpljxzwIYEI9rnP2tOnDAR5CYR2UWX8Ieoa+zScRhGmeT53gLTv35TdFzzBmOwyurzv3uDpPj8x7aCEt6otWEfqce9mEiyQWCbpfb9x3MXrX8g4b8QxNeI3Sy6o/aBWjl1gndRXRC70CqFejjmeMuelV+N9wCftzenX+ixT7N9IMQRr9n9ADVlA4IKIDAAAQEQCdASpUAC8APj0WikMiISEZyu20IAPEsQBjdahiY9V/FDmvekYOb7cZzbweZb9gPV16KrqXt6A8qTMAOq7IzNxca4q+GgeSIYHknolsC5HiQNnFG34UA0OYX+FD3pjqc/ScyZNZmEyWR7VaLg4itJfiFPq3lvR4VIKwPo18K+hYz4df9AHJEU66+CdFvhegAPp6FCJiIRwWd+Gm+4BEmrMoHS0sp+RTeGbIdZL8y9dtq9au7jl9PpRf3nPIU8EQwslrfiJrE9a+Dkkj//KFi7OvMgcpz8XdK//5bETsOmpXSLOeW3xVO4BVeL8gVYE9BmEk9boembhH8iN+ybTWVLyGMUUJHT1ncfRa6J6z/6BOLV8TtyoWgMDxKAmV72i2nVJf//RS9bb7hM4kAFMhYwB5BaFwiBX+fP/znq12ALvQrcZfMWG2mWyGGAJqdXfm3/yMgJ+AP2BrGLEt8ppVeWub51DSiiAOW5CeSacB1Dm8cbPXLf3djf/1znEQgYpGGaiM58SkER/s74C1W6B5lM8Z5pc/hJDpPhGTDtIgcoY2OnL9ER3DGBAyVob92/R+tq6xSu12U+rZR7DxVYq0RONiKun4ytARJgd0rUEc9weaMqAv94TYXOksnO5NTWuOcsctPmanNb61Ddvwe63ylVN6+JoTxNQR6ff7z3fRQs9p5zRscff536dOxgGHpxm57/LunpVhFnf+2nybR/gzIY+kUdFoTS4mR/mHrDBth27JoAk+xUTmfJTuqgheSJUYmzGY391K1Lr+nXTXODZowsW/MkflvaoYfL7XYxv4d+CsSHog30wdJvmmiAb1IBnmWKt1dE6HQU1BN4L1enoLyU31wXtNlLw5HPtNaAf8LhQYcsP7gUoSCLnoMWF+YhtD4j45+CaOQH1/Y7gqufduXqOL39BZJQg5q9+MD47RU0VuLPGcOQfGd5k5SD7mubvWOG5wmdJ0EwJ+84sqGV+7rkqJT0Yp15cZ+i9LlTP7Txajx6Qz7557rlfFxSUjT0AkjP660xlXjH1ixBNME54QdXuj+Zrjv/T1/OPhoD7ITnMtf9+vwgXQNAl3NcL2mez0A3NHUQm8laTyzoGkxv+iv6PeKJainvDPEeNffK5ORxJi1L4kE0oBZIloFOPhAcCo49RIj/IsRxQXc4FdP4lMugJoYTiatmTUIvtn/71BKZ+/3HtUjUPyI23/kuewtiz03gHQVGhAP22+7YDj5WOFAAA=","bb":[303,106,84,47],"f":{"calm":"flat brow","sad":"flat brow","hurt":"down brow","angry":"down","surprised":"open brow"}},"PIP":{"b":[307,347,92,67,548,900],"a":[197,156,127],"down":"UklGRngEAABXRUJQVlA4WAoAAAAQAAAAWwAAQgAAQUxQSF8CAAABkCRte9s2JDUkZDuNo7bLDdxXjNoJXLYa5iI5iQ8QpOw8OkGXVik8QNbuvUIiJc5QAPgT+NN2EcFAjSQp3UiP49jDgOv1BOOfmJZNiG0hjUhh3fNWX5o4o60W7XUO1hyc0efvF8+3HY9gQ87lIjaL2bBKsGUru5SL4piNm0vYzvLbJ4sowSTwCya2JldRzHN+QdcdfE1EPnU9gq6JCK4QWRMRQiGqJiJkhfiayAvRNUkpRNIEDBRNYIhOPq45CJoAMb9q77qm9DlCbEtjE8CZ7ys5g4f5ctV7560X8ralvgn0eL8uWVbO2kFn2KN+PUkktiqbgPfPpa7E69yy54ugT/0G1NayCcd8QWySCexbq2BKUB2yOJ5Nk8RYtHVyDpEwX1j3qgs2fCHKpheft4mRhniRkNhuvN3gxhBGob3hguOAjxQoBHEssf364Ss3hjjKM+M4XURKFAaJ7eWvS24MyChqFIKUQyF0DFWaiqzUpwbxuk8QIFHDWacXc6xqmAU/mKDSFC41xwwJJoFfNBPoLMx8d9SK7HdHEBBVg4CsOnVh4VLAwkKlgIWFSSELC5GCCpEoVkQnNFGkiE4Pd10TJ2bs5HC/lDNQIrr6TnfLwoZt0UanbX/LFTfQoj2fa/XYr5AMr4FmofWNafUQysC72/SIzXR7ZBB3h36/ivR5ZP9M4N+41ZdxHqq+FK4ifWWqkprK1CV1XPJqk8oveSTJ2ZTxfL6QemhIQicJxkOOPdpKPPR9wz8zBprEb1Q5eusFYun7JOY+fkCT5AlP29L757JarWKZBPqxKZvkP4kGAFZQOCDyAQAA0AoAnQEqXABDAD49HItDoiGhIi34mABAB4llAMk4KKba1OkuaO8yvtV7gHMACSqovEWQPDD/N4/oN11CbQqbT0SDrjKrsMSsi4KW+Z+IHx769xLgPdyJ5pAHYUnLR5oA/uHr///xKqthhP97JPfrXn7/Q3yQLYoX/X/BFWf+gf9dsbAi1HSipnS1s52VpS7bgsi6BRgLLua9Iz7p2Q2so/Tu6yHiFYiymkcIULZZ/tjzCM3OX8I5Fi0I9x4T72CWidxSyifE2n/c41E/cDz6P0penBqYedQqjlU2t89TkWYW9rSJyvMbPgf5NHphVhFHhQ2NB7bKcwlHhAQUotmN7xyh3XxcZ4ihSVetoR+LhrdgaOg5SLZmUAYWvA+Jx8e4svfyJvtreMlYKorRNlKguc+5joz+nP/MJtbCl87+bzbg3c7dPbNP+Kk8v3fst0z7COczto+XfcvC0t/2DL23IA8WF2YNyfvz/h5SDyvt9WRvEA5cQQFUXmhG7sQoKq2x4jcDXu71wraD+DQSeUO16cfpkgkdja/Z/kJ0v5/vGhLO24RLO6b22QyRW+Brlh/+Bv/1GZbnHfhHT1XHb4FVeOSml4nlWMBN5BBvCaP+CsLkDR3mRVj09Vpsj9CsT+YGJqscOUSlv5uv5oKbV/lMAAAA","flat":"UklGRp4EAABXRUJQVlA4WAoAAAAQAAAAWwAAQgAAQUxQSF8CAAABkCRte9s2JDUkZDuNo7bLDdxXjNoJXLYa5iI5iQ8QpOw8OkGXVik8QNbuvUIiJc5QAPgT+NN2EcFAjSQp3UiP49jDgOv1BOOfmJZNiG0hjUhh3fNWX5o4o60W7XUO1hyc0efvF8+3HY9gQ87lIjaL2bBKsGUru5SL4piNm0vYzvLbJ4sowSTwCya2JldRzHN+QdcdfE1EPnU9gq6JCK4QWRMRQiGqJiJkhfiayAvRNUkpRNIEDBRNYIhOPq45CJoAMb9q77qm9DlCbEtjE8CZ7ys5g4f5ctV7560X8ralvgn0eL8uWVbO2kFn2KN+PUkktiqbgPfPpa7E69yy54ugT/0G1NayCcd8QWySCexbq2BKUB2yOJ5Nk8RYtHVyDpEwX1j3qgs2fCHKpheft4mRhniRkNhuvN3gxhBGob3hguOAjxQoBHEssf364Ss3hjjKM+M4XURKFAaJ7eWvS24MyChqFIKUQyF0DFWaiqzUpwbxuk8QIFHDWacXc6xqmAU/mKDSFC41xwwJJoFfNBPoLMx8d9SK7HdHEBBVg4CsOnVh4VLAwkKlgIWFSSELC5GCCpEoVkQnNFGkiE4Pd10TJ2bs5HC/lDNQIrr6TnfLwoZt0UanbX/LFTfQoj2fa/XYr5AMr4FmofWNafUQysC72/SIzXR7ZBB3h36/ivR5ZP9M4N+41ZdxHqq+FK4ifWWqkprK1CV1XPJqk8oveSTJ2ZTxfL6QemhIQicJxkOOPdpKPPR9wz8zBprEb1Q5eusFYun7JOY+fkCT5AlP29L757JarWKZBPqxKZvkP4kGAFZQOCAYAgAAsAsAnQEqXABDAD49GopDoiGhIi75KABAB4llAMa2T38BaefE5wKHvAggNYl8++wB+pnV0/YAVIz9qgvgOCagQv9EMcT2iGdu1//XEgheI5Fxq/qTcxZ7FCajhVd1RJgTLpeTWGrgAP7h6///8SqCYTX8rNAHt2v7lDGAXxYP/X5dKq+EBmiipAhgoasbjEOCyOII3cLhLK13856deNIvbX1r2RoM2RRq0FvKV2ajE/i1ULyyKzkoap02Nle9HyHvNfa9T14lTfn+y5glNeURGwN4PmpXa3H0c+91Vii4g4Qa/lNjpSCDN/QWnq24mqRWMjlSMdOD4zcE1YtvfY2CFOz7zIGSK2ZD8egT9oV/VNfZEKaUyZP+fj5yPUnve/ERRW/yMr5HSw6FHr8Q/qwuy6vdhZ3z6T/H5MF0x2qFr4AN3wz/4wG308+/Deykjo9fTIwhnHVUrOjfPyr/4Cjb8Bx/4fpppKYeijNI6Zrw+uvVEsLBFf283mrx2SgXSB1tDbFSN8dF4ZeTyvI1f4r5rTmAXnEUyk5zyoRrnq5LBAJAwjqrK4IpTBTTVvhWn7W1AZEvU8w/xkg3NjMV/+yOgfr/eWWsLsnsa95bwHKU4BMROPRv+5v/5GioE9z/Rwu5lNJ8qt139TidsZEAQd+5KpS/wVi7BMcHqpjzuhpvYPKT4SVYGJrDXz6c11Yc85DO6c/zL67gAAA=","open":"UklGRooEAABXRUJQVlA4WAoAAAAQAAAAWwAAQgAAQUxQSF8CAAABkCRte9s2JDUkZDuNo7bLDdxXjNoJXLYa5iI5iQ8QpOw8OkGXVik8QNbuvUIiJc5QAPgT+NN2EcFAjSQp3UiP49jDgOv1BOOfmJZNiG0hjUhh3fNWX5o4o60W7XUO1hyc0efvF8+3HY9gQ87lIjaL2bBKsGUru5SL4piNm0vYzvLbJ4sowSTwCya2JldRzHN+QdcdfE1EPnU9gq6JCK4QWRMRQiGqJiJkhfiayAvRNUkpRNIEDBRNYIhOPq45CJoAMb9q77qm9DlCbEtjE8CZ7ys5g4f5ctV7560X8ralvgn0eL8uWVbO2kFn2KN+PUkktiqbgPfPpa7E69yy54ugT/0G1NayCcd8QWySCexbq2BKUB2yOJ5Nk8RYtHVyDpEwX1j3qgs2fCHKpheft4mRhniRkNhuvN3gxhBGob3hguOAjxQoBHEssf364Ss3hjjKM+M4XURKFAaJ7eWvS24MyChqFIKUQyF0DFWaiqzUpwbxuk8QIFHDWacXc6xqmAU/mKDSFC41xwwJJoFfNBPoLMx8d9SK7HdHEBBVg4CsOnVh4VLAwkKlgIWFSSELC5GCCpEoVkQnNFGkiE4Pd10TJ2bs5HC/lDNQIrr6TnfLwoZt0UanbX/LFTfQoj2fa/XYr5AMr4FmofWNafUQysC72/SIzXR7ZBB3h36/ivR5ZP9M4N+41ZdxHqq+FK4ifWWqkprK1CV1XPJqk8oveSTJ2ZTxfL6QemhIQicJxkOOPdpKPPR9wz8zBprEb1Q5eusFYun7JOY+fkCT5AlP29L757JarWKZBPqxKZvkP4kGAFZQOCAEAgAA0AoAnQEqXABDAD49GotDoiGhIi76SABAB4ljAMiMdHwyekhys3AD2ABivRootJk94lkkY+CkfDxiLbvIeib9l9URN9usPIayvsTcH5qocBEesYtFV3RF166Xq/6BaAAA/uHr///xKqtDmt7OoP7qqdymsQFQaAf9fllOH/+EDv9SnDlbxVxR7yU8XjqUuG/bfp0ojbNYZzu6+CXWp/0NhV0hyI5Z+x/qed+N4hEATdtbbFxGNzwXTXajFiflSPro7ZSZIr6e95WAJkVbfDTc39bwuB2/m8PT9LnJJlt8MEYAqL0Yq3SIKbqy84nRKWcI4BbROvQrgjaYPsap28+Pl2WMaJKGWr/8fFNYBXpOWJTvgpc/JtOiY+B9mI7WYu0VN0Bc4iVFi/RfjZltflDKiDnSzyMXtdYBb/zq3LnKGA1Ow+EA12fnB/xHfs/pBn/f9O3aHZ0YiBGHv39H17e7sUrSKH/IsfjbwOfjwoRWRzsyPe0K8R5MLXcOru4zoomByhaieLqTq3CrqqA5U0E8e4Y5xwy5Rtw7soyz8JbAPnJs/8Sim/9jh+UWL/uPGdkwUJeH0zqr8tfPtLiPIg3+Wv/5Gm7Ndy/8jqhrIPTruH5DyeKw/PbhaVU2qRcn/BWFyBo7zLcO6b75aeaa4JnFTpQiRV10xbiwgR0qHOHmQfPpQAAA","f":{"calm":"flat","sad":"down","hurt":"down","angry":"down","surprised":"open"}}};
window.HZTalk={play:play,skip:function(){if(cur)finish(cur,true)},tap:function(){if(cur)tap(cur)},bubble:bubble,talk:talk,clear:clear,find:find,shape:shape,playing:function(){return cur?cur.scene.id:null},line:function(){return cur?cur.i:-1},setNames:function(n){NAMES=n}};
})();
