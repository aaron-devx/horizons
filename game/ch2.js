/* The story of chapter 2, "Lift Oil". Same format as ch1.js (all fields: help in ch1.js). Load it AFTER ch1.js: the last lines join both chapters into window.CH1, so that app.js, lobby.js and journal.js find everything.
   One new field in a scene: bg = its picture (a/bg_<bg>.webp). While a picture is missing, the picture of the place is shown.
   New people: NIM BRONAGH BETTANY LUCASTA (full_<name>.webp). AUNT_VERJUICE and MOTHER_UPDRAFT speak only with cam:'place' (they are in the picture of the place).
   The red threads: Nim says "tomorrow", Lucasta says "in a minute". Nine hours, eleven hours, nine minutes. The fourth ring. The iron hand and the nuts. */
window.CH2={version:1,chapter:'c02',title:'Lift Oil',
names:{NIM:'Nim',BRONAGH:'Bronagh',BETTANY:'Bettany',LUCASTA:'Lady with keys',AUNT_VERJUICE:'Aunt Verjuice',MOTHER_UPDRAFT:'Mother Updraft',COMEALONG:'Comealong'},
scenes:[
/* ================================================================= 2-1 The Leaning Wood */
{id:'sc_201a',kind:'scene',when:'before 2-1',place:'quay',bg:'quay_day',light:'morning',music:'calm',lines:[
 {who:'NIM',t:'The Lantern Kite! Finest ship in the isles. We fly tomorrow!',face:'proud',side:'r',do:'enters'},
 {who:'PIP',t:'He said that yesterday, Captain. I have it in the log.',face:'calm',side:'r',do:'enters'},
 {who:'PIP',t:'Two hundred and forty times.',face:'calm',side:'r'},
 {who:'BRISA',t:'My sister\'s page is in Inkstair. My chain has a few weeks.',face:'calm',side:'l',do:'enters'},
 {who:'NIM',t:'Gladly! She only needs oil.',face:'happy',side:'r'},
 {who:'BRISA',t:'And a pilot who flies.',face:'calm',side:'l'},
 {who:'NIM',t:'And oil. Let us start with the oil.',face:'calm',side:'r',wait:.6},
 {who:'TEO',t:'What hung on that empty hook?',face:'calm',side:'l'},
 {who:'NIM',t:'My stern lamp! The great gale took it. I fought for it for nine hours.',face:'proud',side:'r'},
 {who:'PIP',t:'Last week it was six.',face:'calm',side:'r'},
 {who:'EDDA',t:'The old press in Gullwood made the oil. Nobody goes there now.',face:'calm',side:'r',do:'enters'},
 {who:'TEO',t:'Why not?',face:'calm',side:'l'},
 {who:'EDDA',t:'The gulls got bigger.',face:'calm',side:'r'},
 {who:'OTTA',t:'How much bigger?',face:'surprised',side:'l'},
 {who:'EDDA',t:'I wrote "barn". Then I closed the ledger.',face:'calm',side:'r',cam:'close',wait:.8}]},
{id:'b_2_1_start',kind:'bubble',when:'in 2-1 start',sec:2.6,lines:[
 {who:'BRISA',t:'You come with us, pilot.',face:'calm'},
 {who:'NIM',t:'On foot? Gladly. I am very good on foot.',face:'happy'}]},
{id:'b_2_1_gust',kind:'bubble',when:'in 2-1 first gust',sec:3,lines:[
 {who:'SIGN',t:'The grass bows: hold and drag. Turn the front into the wind.',face:'calm'}]},
{id:'b_2_1_blown',kind:'bubble',when:'in 2-1 blown',sec:2.6,lines:[
 {who:'TEO',t:'The wood pushed me.',face:'surprised'},
 {who:'OTTA',t:'Then do not show it your back, dear.',face:'calm'}]},
{id:'b_2_1_held',kind:'bubble',when:'in 2-1 gust held',sec:2.6,lines:[
 {who:'OTTA',t:'There. Stand like a door. A shut one.',face:'proud'}]},
{id:'b_2_1_quiet',kind:'bubble',when:'in 2-1 quiet',sec:2.6,lines:[
 {who:'TEO',t:'Somebody puts out bread for them. With butter.',face:'surprised'}]},
{id:'b_2_1_lost',kind:'bubble',when:'in 2-1 lost',sec:2.6,lines:[
 {who:'TEO',t:'Beaten by trees. They did not even walk.',face:'hurt'}]},
{id:'sc_201b',kind:'scene',when:'after 2-1',place:'wood',bg:'hut',light:'morning',music:'calm',lines:[
 {who:'BRONAGH',t:'Hold still, Edda.',face:'calm',side:'r',do:'enters'},
 {who:'BRISA',t:'Edda is here?',face:'surprised',side:'l'},
 {who:'BRONAGH',t:'The gull is Edda. She bites, and she is always right.',face:'calm',side:'r'},
 {who:'TEO',t:'Is there one called Captain?',face:'calm',side:'l'},
 {who:'BRONAGH',t:'Three. None of them listens.',face:'calm',side:'r'},
 {who:'BRISA',t:'We need the oil press.',face:'calm',side:'l'},
 {who:'BRONAGH',t:'Show me your hands. No ropes?',face:'angry',side:'r'},
 {who:'BRONAGH',t:'People get afraid, and they come with ropes. Then I have work.',face:'sad',side:'r'},
 {who:'OTTA',t:'That is a very big blanket, dear.',face:'calm',side:'l'},
 {who:'BRONAGH',t:'I have cold feet.',face:'surprised',side:'r'},
 {who:'TEO',t:'It is as big as a barn.',face:'calm',side:'l',wait:.5},
 {who:'BRONAGH',t:'Walk softly. Somebody up there has not slept for twenty years.',face:'sad',side:'r',cam:'close',mus:'off',wait:1},
 {who:'BRISA',t:'I know somebody with ten.',face:'sad',side:'l',cam:'close',wait:.8}]},

/* ================================================================= 2-2 Forty Loose Kites */
{id:'b_2_2_start',kind:'bubble',when:'in 2-2 start',sec:2.6,lines:[
 {who:'NIM',t:'Forty kites. They told every ship the wind.',face:'sad'},
 {who:'TEO',t:'Now they tell it to the grass.',face:'calm'}]},
{id:'b_2_2_wave_1',kind:'bubble',when:'in 2-2 wave 1',sec:3,lines:[
 {who:'SIGN',t:'Walk over the string on the ground. The kite falls.',face:'calm'}]},
{id:'b_2_2_string',kind:'bubble',when:'in 2-2 first string',sec:2.4,lines:[
 {who:'TEO',t:'Got it. It looks so worried.',face:'happy'}]},
{id:'b_2_2_good',kind:'bubble',when:'in 2-2 good kite',sec:3,lines:[
 {who:'SIGN',t:'Walk to the post. The kite hangs itself up.',face:'calm'}]},
{id:'b_2_2_post',kind:'bubble',when:'in 2-2 post turns',sec:2.6,lines:[
 {who:'NIM',t:'It turns! The old post still knows the wind!',face:'happy'}]},
{id:'b_2_2_quiet',kind:'bubble',when:'in 2-2 quiet',sec:2.6,lines:[
 {who:'OTTA',t:'Somebody sat here and looked at it afterwards.',face:'sad'}]},
{id:'b_2_2_lost',kind:'bubble',when:'in 2-2 lost',sec:2.6,lines:[
 {who:'NIM',t:'I would go home now. But I always say that.',face:'calm'}]},
{id:'sc_202b',kind:'scene',when:'after 2-2',place:'wood',bg:'post',light:'day',music:'tense',lines:[
 {who:'BRISA',t:'Forty strings. Forty smooth ends. Like the chain.',face:'angry',side:'l'},
 {who:'BRISA',t:'This one goes into my pocket. I will find the hand that cut it.',face:'angry',side:'l'},
 {who:'TEO',t:'Who is angry with a kite?',face:'calm',side:'r'},
 {who:'NIM',t:'Somebody who does not want us to read the wind.',face:'calm',side:'r'},
 {who:'BRISA',t:'You did not say that like a man who guesses.',face:'calm',side:'l'},
 {who:'NIM',t:'I guess for a living, Captain! Look, they fly again.',face:'surprised',side:'r'},
 {who:'OTTA',t:'All forty point away from that big tree.',face:'calm',side:'r'},
 {who:'TEO',t:'Does the wind come out of trees here?',face:'surprised',side:'r'},
 {who:'NIM',t:'No.',face:'calm',side:'r',wait:.6},
 {who:'OTTA',t:'Wind. No wind. Wind. No wind.',face:'calm',side:'r',wait:.6},
 {who:'OTTA',t:'That is not weather. Somebody up there is breathing.',face:'surprised',side:'r',cam:'close',mus:'off',wait:1}]},

/* ================================================================= 2-3 Somebody Hold Me */
{id:'b_2_3_start',kind:'bubble',when:'in 2-3 start',sec:2.4,lines:[
 {who:'TEO',t:'A big red kite is following us.',face:'surprised'},
 {who:'BRISA',t:'Walk faster.',face:'calm'},
 {who:'TEO',t:'It also walks faster.',face:'surprised'}]},
{id:'b_2_3_mini_start',kind:'bubble',when:'in 2-3 mini start',sec:3,lines:[
 {who:'TEO',t:'It gives me a handle. Why does it give me a handle?',face:'surprised'},
 {who:'SIGN',t:'Tap the reel. Then walk away from the kite.',face:'calm'}]},
{id:'b_2_3_reel',kind:'bubble',when:'in 2-3 reel taken',sec:2.6,lines:[
 {who:'NIM',t:'Now walk! Away from it! You were all six years old once!',face:'happy'}]},
{id:'b_2_3_slips',kind:'bubble',when:'in 2-3 string slips',sec:2.6,lines:[
 {who:'OTTA',t:'It tugs. Turn to it first, then walk.',face:'calm'}]},
{id:'b_2_3_down',kind:'bubble',when:'in 2-3 kite down 1',sec:2.4,lines:[
 {who:'TEO',t:'I have a kite! It is very angry!',face:'proud'}]},
{id:'b_2_3_mini_50',kind:'bubble',when:'in 2-3 mini 50%',sec:2.6,lines:[
 {who:'BRISA',t:'Now it flies us!',face:'surprised'}]},
{id:'b_2_3_quiet',kind:'bubble',when:'in 2-3 quiet',sec:2.6,lines:[
 {who:'NIM',t:'No wind at all. Perfect weather for a pilot.',face:'happy'}]},
{id:'b_2_3_end',kind:'bubble',when:'in 2-3 end',sec:2.6,lines:[
 {who:'TEO',t:'It does not want to win. It wants a hand.',face:'sad'}]},
{id:'b_2_3_lost',kind:'bubble',when:'in 2-3 lost',sec:2.6,lines:[
 {who:'TEO',t:'It is waiting for us. It wants to play again.',face:'hurt'}]},
{id:'sc_203b',kind:'scene',when:'after 2-3',place:'wood',bg:'hill',light:'day',music:'calm',lines:[
 {who:'TEO',t:'It holds the handle out to you, Captain. Again.',face:'calm',side:'r'},
 {who:'BRISA',t:'I am not good at that.',face:'hurt',side:'l',cam:'close',wait:.9},
 {who:'NIM',t:'Your hand, please. The steel one.',face:'calm',side:'r'},
 {who:'NIM',t:'There. And now you pull too hard.',face:'calm',side:'r',snd:'rope_creak'},
 {who:'BRISA',t:'If I do not pull, it is gone.',face:'angry',side:'l'},
 {who:'NIM',t:'If you pull, it falls. Give it some line.',face:'calm',side:'r'},
 {who:'BRISA',t:'How much?',face:'sad',side:'l',cam:'close',wait:1},
 {who:'NIM',t:'Until it stops shouting.',face:'happy',side:'r'},
 {who:'TEO',t:'It is quiet. It just stands there.',face:'surprised',side:'r',wait:.8},
 {who:'NIM',t:'You see? That is all I know. The rest is moustache.',face:'proud',side:'r'}],
 choice:[
  {t:'You are a good pilot.',lines:[
   {who:'NIM',t:'Down here? The best.',face:'sad',side:'r',cam:'close',wait:.8},
   {who:'TEO',t:'Who leaves a white boat in a wood?',face:'surprised',side:'r'},
   {who:'OTTA',t:'That is not a boat, dear. That is a feather.',face:'calm',side:'l',wait:.7}]},
  {t:'Why do you not fly?',lines:[
   {who:'NIM',t:'I do not like that cloud.',face:'calm',side:'r'},
   {who:'BRISA',t:'There is no cloud.',face:'calm',side:'l'},
   {who:'NIM',t:'That is what I do not like.',face:'sad',side:'r',wait:.6},
   {who:'TEO',t:'Who leaves a white boat in a wood?',face:'surprised',side:'r'},
   {who:'OTTA',t:'That is not a boat, dear. That is a feather.',face:'calm',side:'l',wait:.7}]}]},

/* ================================================================= 2-4 The Walking Nests */
{id:'b_2_4_start',kind:'bubble',when:'in 2-4 start',sec:2.6,lines:[
 {who:'TEO',t:'The tree stumps walk. With nests on their heads.',face:'surprised'},
 {who:'OTTA',t:'Somebody has to carry the children.',face:'calm'}]},
{id:'b_2_4_nest',kind:'bubble',when:'in 2-4 gull in nest',sec:3,lines:[
 {who:'TEO',t:'It lies down? In the middle of a fight?',face:'surprised'},
 {who:'SIGN',t:'Hit the nest with a skill. The gull falls out.',face:'calm'}]},
{id:'b_2_4_again',kind:'bubble',when:'in 2-4 gull again',sec:2.6,lines:[
 {who:'BRISA',t:'I know that gull. I have beaten that gull.',face:'angry'}]},
{id:'b_2_4_quiet',kind:'bubble',when:'in 2-4 quiet',sec:2.6,lines:[
 {who:'OTTA',t:'One feather. And it is still warm.',face:'surprised'}]},
{id:'b_2_4_lost',kind:'bubble',when:'in 2-4 lost',sec:2.6,lines:[
 {who:'TEO',t:'They sleep during work and win. I want that job.',face:'hurt'}]},
{id:'sc_204b',kind:'scene',when:'after 2-4',place:'camp',bg:'camp',light:'night',music:'calm',lines:[
 {who:'OTTA',t:'We sleep here. Bread first.',face:'calm',side:'r'},
 {who:'BRISA',t:'I take the watch.',face:'calm',side:'l'},
 {who:'OTTA',t:'You take the bread.',face:'calm',side:'r'},
 {who:'NIM',t:'In the great gale I was awake for eleven hours!',face:'proud',side:'r'},
 {who:'TEO',t:'It was nine this morning.',face:'calm',side:'l'},
 {who:'TEO',t:'Is that your bell?',face:'surprised',side:'l',cam:'place',bells:3,wait:1.6},
 {who:'BRISA',t:'Three rings. All is well.',face:'calm',side:'l'},
 {who:'TEO',t:'Four.',face:'calm',side:'l',cam:'place',bells:1,mus:'off',wait:1.3},
 {who:'BRISA',t:'That one is for when I am not here.',face:'sad',side:'l',cam:'close',wait:.8},
 {who:'OTTA',t:'He rings it loud.',face:'happy',side:'r',wait:.5},
 {who:'BRISA',t:'I left my post, and the bell still rings.',face:'sad',side:'l',cam:'close',wait:.8},
 {who:'TEO',t:'Is that bad?',face:'calm',side:'r'},
 {who:'BRISA',t:'I do not know yet.',face:'calm',side:'l',wait:.9},
 {who:'OTTA',t:'Then sleep on it. Nim takes the watch.',face:'calm',side:'r',mus:'calm'},
 {who:'BRISA',t:'If nothing happens, do not wake me.',face:'calm',side:'l'},
 {who:'NIM',t:'Hello? That was not a gull.',face:'surprised',side:'r',cam:'close',snd:'mat_iron',mus:'off',wait:1.5}]},

/* ================================================================= 2-5 Quiet as Wool */
{id:'sc_205a',kind:'scene',when:'before 2-5',place:'nightwood',bg:'sleepwood',light:'night',music:'tense',lines:[
 {who:'LEANDER',t:'There you are! Otta, you forgot your bread.',face:'happy',side:'r',do:'enters'},
 {who:'OTTA',t:'My kitchen is one hour away. When did you leave?',face:'calm',side:'l'},
 {who:'LEANDER',t:'Yesterday.',face:'calm',side:'r'},
 {who:'LEANDER',t:'Softly now. Two hundred gulls sleep here. Walk while the wind is loud.',face:'calm',side:'r'},
 {who:'TEO',t:'And when it stops?',face:'calm',side:'l'},
 {who:'LEANDER',t:'Then you are a tree.',face:'happy',side:'r'},
 {who:'TEO',t:'At last, a sport for me.',face:'happy',side:'l'},
 {who:'NIM',t:'Something clicked last night. Like a key.',face:'calm',side:'l'},
 {who:'LEANDER',t:'Once for each step?',face:'hurt',side:'r',cam:'close',mus:'off',wait:1},
 {who:'LEANDER',t:'Nine of us can run after you. She walks.',face:'sad',side:'r'},
 {who:'LEANDER',t:'If she comes, do not ask her anything. Please.',face:'hurt',side:'r'},
 {who:'TEO',t:'Why not?',face:'surprised',side:'l'},
 {who:'LEANDER',t:'She will answer.',face:'sad',side:'r',cam:'close',wait:.9}]},
{id:'b_2_5_start',kind:'bubble',when:'in 2-5 start',sec:3,lines:[
 {who:'SIGN',t:'Short taps. Walk while the wind is loud.',face:'calm'}]},
{id:'b_2_5_stops',kind:'bubble',when:'in 2-5 wind stops',sec:2.4,lines:[
 {who:'BRISA',t:'Stop. Nobody breathes.',face:'calm'},
 {who:'SIGN',t:'Quiet wind: stand still. On white down nobody hears you.',face:'calm'}]},
{id:'b_2_5_awake',kind:'bubble',when:'in 2-5 gulls awake',sec:2.4,lines:[
 {who:'TEO',t:'Sorry. Sorry. Go back to sleep.',face:'hurt'}]},
{id:'b_2_5_again',kind:'bubble',when:'in 2-5 sleep again',sec:2.4,lines:[
 {who:'OTTA',t:'There. Heads under the wing.',face:'calm'}]},
{id:'b_2_5_quiet',kind:'bubble',when:'in 2-5 quiet',sec:2.6,lines:[
 {who:'OTTA',t:'A good pillow. And an egg. We take one of the two.',face:'happy'}]},
{id:'b_2_5_keys',kind:'bubble',when:'in 2-5 keys',sec:2.6,lines:[
 {who:'TEO',t:'Somebody walks there. Why does no gull wake?',face:'surprised'},
 {who:'LEANDER',t:'Count the gulls. Do not look at her.',face:'hurt'}]},
{id:'b_2_5_last',kind:'bubble',when:'in 2-5 last clearing',sec:2.4,lines:[
 {who:'BRISA',t:'These are awake.',face:'angry'}]},
{id:'b_2_5_lost',kind:'bubble',when:'in 2-5 lost',sec:2.6,lines:[
 {who:'LEANDER',t:'Out the way you came. On your toes.',face:'calm'}]},
{id:'sc_205b',kind:'scene',when:'after 2-5',place:'nightwood',bg:'sleepwood',light:'night',music:'tense',lines:[
 {who:'TEO',t:'It is silent again. Nobody move.',face:'calm',side:'l',mus:'off',wait:.9},
 {who:'BRISA',t:'Then who is walking?',face:'calm',side:'l',cam:'place',snd:'mat_iron',wait:1.3},
 {who:'LEANDER',t:'Look at your feet. All of you. Please.',face:'hurt',side:'l',snd:'mat_iron',wait:.9},
 {who:'LUCASTA',t:'Do not get up.',face:'calm',side:'r',do:'rime',snd:'mat_iron',wait:1.1},
 {who:'LUCASTA',t:'Not one gull wakes for me. They know that nothing will happen.',face:'calm',side:'r',cam:'close'},
 {who:'BRISA',t:'Name, trade and ship!',face:'angry',side:'l'},
 {who:'LUCASTA',t:'I answer. That is my whole trade.',face:'calm',side:'r'},
 {who:'BRISA',t:'Then answer. Who cut my chain?',face:'angry',side:'l'},
 {who:'LUCASTA',t:'In a minute.',face:'calm',side:'r',cam:'close',wait:1.3},
 {who:'TEO',t:'My bus stop says that too.',face:'calm',side:'l'},
 {who:'LUCASTA',t:'Leander. Your collar is open. And you forgot your lamp in the cave.',face:'calm',side:'r'},
 {who:'LEANDER',t:'I did not forget it.',face:'hurt',side:'l',wait:.5},
 {who:'LUCASTA',t:'Mr Addery. For eight months they ask, and you say: tomorrow.',face:'calm',side:'r'},
 {who:'LUCASTA',t:'They go home, and they wait. I have never seen it done better.',face:'calm',side:'r',cam:'close'},
 {who:'NIM',t:'Thank you?',face:'surprised',side:'l'},
 {who:'LUCASTA',t:'His place is free. Wear his iron hand, and nobody will ask you to fly again.',face:'calm',side:'r',snd:'gear_up'},
 {who:'NIM',t:'Nobody?',face:'sad',side:'l',cam:'close',wait:1.1},
 {who:'LUCASTA',t:'Think about it. I will be back in a minute.',face:'calm',side:'r',do:'leaves',snd:'mat_iron'},
 {who:'BRISA',t:'My pocket is empty. She took the string.',face:'surprised',side:'l',mus:'cave',wait:.7},
 {who:'TEO',t:'Nim? What is in your hand?',face:'calm',side:'l'},
 {who:'NIM',t:'Nothing.',face:'happy',side:'r',cam:'close',wait:1}]},

/* ================================================================= 2-6 The Hungry Press */
{id:'sc_206a',kind:'scene',when:'before 2-6',place:'press',bg:'press',light:'gold',music:'calm',lines:[
 {who:'AUNT_VERJUICE',t:'Not right yet.',face:'calm',side:'r',cam:'place',snd:'rope_creak',wait:.9},
 {who:'NIM',t:'Aunt Verjuice! She made the oil for every ship. Then nobody brought her nuts.',face:'sad',side:'r'},
 {who:'TEO',t:'What does she press now?',face:'calm',side:'l'},
 {who:'OTTA',t:'Pine cones. A ladder. Eleven boots.',face:'calm',side:'r'},
 {who:'AUNT_VERJUICE',t:'Not right yet.',face:'calm',side:'r',cam:'place',snd:'rope_creak',wait:.5},
 {who:'OTTA',t:'She cooks for nobody. That never tastes right.',face:'sad',side:'r',cam:'close',wait:.6},
 {who:'BRISA',t:'Nim. Why is your hand in your pocket?',face:'calm',side:'l'},
 {who:'NIM',t:'It is cold.',face:'happy',side:'r'},
 {who:'TEO',t:'You are sweating.',face:'calm',side:'l'},
 {who:'NIM',t:'That is the other hand.',face:'calm',side:'r',wait:.5},
 {who:'BRISA',t:'First the oil. Then your hand.',face:'calm',side:'l',cam:'close',wait:.8}]},
{id:'b_2_6_start',kind:'bubble',when:'in 2-6 start',sec:2.6,lines:[
 {who:'OTTA',t:'Mind the floor. It shines, and that is not soap.',face:'calm'}]},
{id:'b_2_6_slide',kind:'bubble',when:'in 2-6 first slide',sec:2.8,lines:[
 {who:'TEO',t:'I stopped! My boots did not.',face:'surprised'},
 {who:'SIGN',t:'On oil you slide two steps too far. Tap shorter.',face:'calm'}]},
{id:'b_2_6_mini_start',kind:'bubble',when:'in 2-6 mini start',sec:2.6,lines:[
 {who:'AUNT_VERJUICE',t:'What is this? Let me taste.',face:'calm'}]},
{id:'b_2_6_bucket',kind:'bubble',when:'in 2-6 bucket falls',sec:3,lines:[
 {who:'SIGN',t:'Stand beside the bucket. Walk out when the stone comes.',face:'calm'}]},
{id:'b_2_6_pressed',kind:'bubble',when:'in 2-6 bucket pressed',sec:2.6,lines:[
 {who:'AUNT_VERJUICE',t:'This is... bucket.',face:'surprised'}]},
{id:'b_2_6_mini_50',kind:'bubble',when:'in 2-6 mini 50%',sec:2.6,lines:[
 {who:'AUNT_VERJUICE',t:'Nothing left to press. You, then.',face:'angry'},
 {who:'TEO',t:'You would not like me! I am mostly coffee!',face:'surprised'}]},
{id:'b_2_6_quiet',kind:'bubble',when:'in 2-6 quiet',sec:2.6,lines:[
 {who:'TEO',t:'Eleven boots. So somebody went home on one.',face:'surprised'}]},
{id:'b_2_6_end',kind:'bubble',when:'in 2-6 end',sec:2.6,lines:[
 {who:'AUNT_VERJUICE',t:'Not right... yet...',face:'sad'}]},
{id:'b_2_6_lost',kind:'bubble',when:'in 2-6 lost',sec:2.6,lines:[
 {who:'AUNT_VERJUICE',t:'Too salty. Come back later.',face:'calm'}]},
{id:'sc_206b',kind:'scene',when:'after 2-6',place:'press',bg:'press',light:'gold',music:'calm',lines:[
 {who:'OTTA',t:'Real nuts. One basket was left. Now one slow turn, dear.',face:'calm',side:'r'},
 {who:'AUNT_VERJUICE',t:'There.',face:'happy',side:'r',cam:'place',snd:'rope_creak',mus:'off',wait:1.4},
 {who:'OTTA',t:'You see? It was never her. It was the nuts.',face:'happy',side:'r',mus:'calm'},
 {who:'TEO',t:'The barrel is pulling me up. Is it meant to do that?',face:'surprised',side:'l'},
 {who:'OTTA',t:'It is lift oil. Hold it like a cat that hates you.',face:'calm',side:'r'},
 {who:'BRISA',t:'I know this smell. It was on my sister\'s glove.',face:'surprised',side:'l',cam:'close',wait:.9},
 {who:'NIM',t:'Then I must say it. I saw a lamp in the air, the night when your chain broke.',face:'sad',side:'r'},
 {who:'BRISA',t:'And you told nobody?',face:'angry',side:'l'},
 {who:'NIM',t:'Somebody would have asked me to fly there.',face:'hurt',side:'r'},
 {who:'BRISA',t:'Now your hand, Nim.',face:'calm',side:'l'},
 {who:'NIM',t:'It holds my thumb. It does not hurt. It only does not let go.',face:'sad',side:'r',wait:.7},
 {who:'NIM',t:'She said that nobody would ask me again.',face:'sad',side:'r'},
 {who:'OTTA',t:'Oil. It works on rings, too.',face:'calm',side:'r',do:'clasp_opens'},
 {who:'OTTA',t:'A good strong spring. I will crack nuts with it.',face:'happy',side:'r'},
 {who:'BRISA',t:'What do you want, Nim?',face:'calm',side:'l'},
 {who:'NIM',t:'Not to fly.',face:'sad',side:'r',cam:'close',wait:.9},
 {who:'NIM',t:'And that somebody asks me again tomorrow.',face:'sad',side:'r',cam:'close',wait:1},
 {who:'BRISA',t:'Good. I will not ask you.',face:'calm',side:'l',wait:.8},
 {who:'NIM',t:'You could ask a little.',face:'sad',side:'r',cam:'close',wait:1.1}]},

/* ================================================================= 2-7 The Pilot Floats */
{id:'sc_207a',kind:'scene',when:'before 2-7',place:'ridge',bg:'ridge',light:'day',music:'calm',lines:[
 {who:'TEO',t:'Captain, the barrel is leaving. Nim is still holding it.',face:'surprised',side:'l'},
 {who:'NIM',t:'I am not flying! I am only being carried!',face:'surprised',side:'r',do:'enters'},
 {who:'BRISA',t:'Let go. It is two steps down.',face:'calm',side:'l'},
 {who:'NIM',t:'Two steps is how it starts!',face:'hurt',side:'r'},
 {who:'OTTA',t:'Then hold on, dear. We walk under you.',face:'calm',side:'l'},
 {who:'LEANDER',t:'The path is narrow. I go first. Today I walk forwards.',face:'proud',side:'r',do:'enters'},
 {who:'LEANDER',t:'It is terrible. One sees everything that comes.',face:'calm',side:'r'},
 {who:'BRISA',t:'And if we see a blue light?',face:'calm',side:'l'},
 {who:'LEANDER',t:'Then it is not mine. I have Otta\'s candle now.',face:'calm',side:'r'},
 {who:'LEANDER',t:'She has the blue one.',face:'sad',side:'r',cam:'close',wait:.9}]},
{id:'b_2_7_start',kind:'bubble',when:'in 2-7 nim flies',sec:2.4,lines:[
 {who:'SIGN',t:'Walk with Nim. Stay below his boots.',face:'calm'},
 {who:'NIM',t:'I do not look down. What is down there?',face:'hurt'},
 {who:'TEO',t:'Nothing.',face:'calm'},
 {who:'NIM',t:'How much nothing?',face:'surprised'}]},
{id:'b_2_7_rope',kind:'bubble',when:'in 2-7 rope',sec:2.8,lines:[
 {who:'NIM',t:'There is a kite on my rope!',face:'surprised'},
 {who:'SIGN',t:'Tap the kite, or walk over its string.',face:'calm'}]},
{id:'b_2_7_boots',kind:'bubble',when:'in 2-7 boots',sec:2.2,lines:[
 {who:'NIM',t:'Ground! Dear ground! Can I stay?',face:'happy'},
 {who:'BRISA',t:'No.',face:'calm'}]},
{id:'b_2_7_quiet',kind:'bubble',when:'in 2-7 quiet',sec:2.4,lines:[
 {who:'TEO',t:'What a view.',face:'happy'},
 {who:'NIM',t:'Tell me about it later.',face:'hurt'}]},
{id:'b_2_7_false',kind:'bubble',when:'in 2-7 false lamp',sec:2.4,lines:[
 {who:'NIM',t:'A blue light! A ship in need! I am coming!',face:'surprised'},
 {who:'SIGN',t:'Only air is under it. Tap the blue lamp.',face:'calm'}]},
{id:'b_2_7_false_out',kind:'bubble',when:'in 2-7 false lamp out',sec:2.8,lines:[
 {who:'LEANDER',t:'So that is how it looks from this side.',face:'sad'}]},
{id:'b_2_7_lost',kind:'bubble',when:'in 2-7 lost',sec:2.6,lines:[
 {who:'NIM',t:'I fell softly. On all of you.',face:'hurt'}]},
{id:'sc_207b',kind:'scene',when:'after 2-7',place:'ridge',bg:'ridge',light:'gold',music:'calm',lines:[
 {who:'NIM',t:'I steered! To the wrong place. But I steered!',face:'happy',side:'l'},
 {who:'TEO',t:'My feet do not move.',face:'surprised',side:'l',snd:'mat_iron',mus:'off',wait:1.2},
 {who:'LUCASTA',t:'It has been a minute.',face:'calm',side:'r',do:'rime',snd:'mat_iron',wait:1},
 {who:'BRISA',t:'You hung up that lamp. He nearly fell.',face:'angry',side:'l'},
 {who:'LUCASTA',t:'The barrel was meant to fall. Who never flies never falls.',face:'calm',side:'r'},
 {who:'LUCASTA',t:'Come, Mr Addery. You only have to stand still.',face:'calm',side:'r',cam:'close'},
 {who:'NIM',t:'Captain? What do I do?',face:'hurt',side:'l'},
 {who:'BRISA',t:'I said that I would not ask.',face:'sad',side:'l',cam:'close',wait:1},
 {who:'NIM',t:'Then ask! A little!',face:'surprised',side:'l'},
 {who:'BRISA',t:'Please fly, Nim.',face:'sad',side:'l',cam:'close',wait:1.2},
 {who:'LUCASTA',t:'Now, Mr Addery.',face:'calm',side:'r'},
 {who:'NIM',t:'Gladly, madam! Tomorrow.',face:'proud',side:'l',mus:'field',wait:1},
 {who:'TEO',t:'He let go of the ground.',face:'surprised',side:'l',snd:'sail'},
 {who:'LUCASTA',t:'People do not say that to me. I say that to people.',face:'surprised',side:'r',cam:'close',wait:1},
 {who:'LUCASTA',t:'And the iron hand?',face:'calm',side:'r'},
 {who:'OTTA',t:'In my bag. It is good for nuts.',face:'calm',side:'l'},
 {who:'LUCASTA',t:'For nuts. I must write that down.',face:'surprised',side:'r',wait:1},
 {who:'LUCASTA',t:'Go home, Captain. It is still winter.',face:'calm',side:'r',cam:'close',do:'leaves',snd:'mat_iron',wait:.8},
 {who:'TEO',t:'I can move again. Who is she?',face:'surprised',side:'l'},
 {who:'LEANDER',t:'Lucasta Morrow. She can hold everything that stands still.',face:'sad',side:'r'},
 {who:'NIM',t:'Captain! How do I stop this thing?',face:'surprised',side:'l',cam:'place',wait:.6},
 {who:'MOTHER_UPDRAFT',t:'Kriiii!',face:'angry',side:'r',cam:'place',snd:'v_gull',mus:'off',wait:.7},
 {who:'TEO',t:'Edda was wrong. That is bigger than a barn.',face:'surprised',side:'l',cam:'close',wait:.6}]},

/* ================================================================= 2-8 Up the Trunk */
{id:'sc_208a',kind:'scene',when:'before 2-8',place:'ridge',bg:'trunk',light:'gold',music:'tense',lines:[
 {who:'BRONAGH',t:'Put that blade down, Captain. She has your pilot. He is fine.',face:'angry',side:'r',do:'enters'},
 {who:'BRISA',t:'Where is he?',face:'angry',side:'l'},
 {who:'BRONAGH',t:'Under her.',face:'calm',side:'r'},
 {who:'TEO',t:'Under her?',face:'surprised',side:'l'},
 {who:'BRONAGH',t:'The great gale took her four eggs. One came back, and she sat down on it.',face:'sad',side:'r'},
 {who:'BRONAGH',t:'Today a second one fell from the sky. Round, with a yellow scarf.',face:'calm',side:'r'},
 {who:'TEO',t:'Nim is an egg.',face:'calm',side:'l',wait:.7},
 {who:'OTTA',t:'How long does she sit on an egg?',face:'calm',side:'l'},
 {who:'BRONAGH',t:'The first one? Twenty years.',face:'sad',side:'r',cam:'close',wait:.9},
 {who:'BRISA',t:'I need him a little sooner.',face:'calm',side:'l',wait:.5},
 {who:'BRONAGH',t:'You will not hurt her, Captain.',face:'angry',side:'r'},
 {who:'BRISA',t:'I stood on one quay for ten years. I know why she sits.',face:'sad',side:'l',cam:'close',wait:.9},
 {who:'BRONAGH',t:'Then take the blanket.',face:'calm',side:'r',wait:.7},
 {who:'OTTA',t:'For cold feet?',face:'happy',side:'l'},
 {who:'BRONAGH',t:'For cold feet.',face:'happy',side:'r'}]},
{id:'b_2_8_start',kind:'bubble',when:'in 2-8 start',sec:2.8,lines:[
 {who:'BRISA',t:'Up! Before she calls again!',face:'angry'},
 {who:'SIGN',t:'Red lane: an eggshell rolls down. Change the lane.',face:'calm'}]},
{id:'b_2_8_call_1',kind:'bubble',when:'in 2-8 call 1',sec:2.4,lines:[
 {who:'TEO',t:'The street bends! Streets do not bend!',face:'surprised'}]},
{id:'b_2_8_shell',kind:'bubble',when:'in 2-8 first shell',sec:2.6,lines:[
 {who:'OTTA',t:'What a fine sink that would make.',face:'happy'}]},
{id:'b_2_8_hits',kind:'bubble',when:'in 2-8 shell hits',sec:2.4,lines:[
 {who:'TEO',t:'The sink is on our side!',face:'happy'}]},
{id:'b_2_8_call_3',kind:'bubble',when:'in 2-8 call 3',sec:2.6,lines:[
 {who:'NIM',t:'Captain? No hurry! It is very warm in here!',face:'happy'}]},
{id:'b_2_8_quiet',kind:'bubble',when:'in 2-8 quiet',sec:2.6,lines:[
 {who:'TEO',t:'The shell sings. It only knows one note.',face:'calm'}]},
{id:'b_2_8_nest',kind:'bubble',when:'in 2-8 nest',sec:2.4,lines:[
 {who:'TEO',t:'She built a harbour. Out of harbours.',face:'surprised'}]},
{id:'b_2_8_lost',kind:'bubble',when:'in 2-8 lost',sec:2.6,lines:[
 {who:'TEO',t:'Down is much faster than up.',face:'hurt'}]},

/* ================================================================= 2-9 Mother Updraft */
{id:'sc_209',kind:'scene',when:'before 2-9',place:'nest',bg:'nest',light:'gold',music:'tense',lines:[
 {who:'NIM',t:'Captain? Is that you? Softly, please.',face:'happy',side:'r',cam:'place',wait:.6},
 {who:'BRISA',t:'Where are you?',face:'calm',side:'l'},
 {who:'NIM',t:'On the left side. She tucked me in.',face:'happy',side:'r',cam:'place'},
 {who:'TEO',t:'Do you want to come out?',face:'calm',side:'l'},
 {who:'NIM',t:'Of course! In a minute.',face:'happy',side:'r',cam:'place'},
 {who:'NIM',t:'No. Now. Now, please.',face:'hurt',side:'r',cam:'place',wait:1.1},
 {who:'OTTA',t:'She only wants to keep them warm.',face:'sad',side:'r'},
 {who:'BRISA',t:'I know. Shields up. And gently.',face:'sad',side:'l'},
 {who:'NIM',t:'Captain, there is a lamp under here.',face:'surprised',side:'r',cam:'place',wait:.6},
 {who:'NIM',t:'I know this lamp.',face:'sad',side:'r',cam:'place',mus:'off',wait:1.2},
 {who:'MOTHER_UPDRAFT',t:'Kriiii!',face:'angry',side:'r',cam:'place',snd:'v_gull',wait:.5}]},
{id:'b_2_9_start',kind:'bubble',when:'in 2-9 start',sec:3,lines:[
 {who:'MOTHER_UPDRAFT',t:'Krii? Krii.',face:'calm'},
 {who:'SIGN',t:'Under the open wing you are safe, and she is not.',face:'calm'}]},
{id:'b_2_9_65',kind:'bubble',when:'in 2-9 65%',sec:2.4,lines:[
 {who:'MOTHER_UPDRAFT',t:'KRIIII!',face:'angry'},
 {who:'NIM',t:'She stands up! Fresh air!',face:'happy'}]},
{id:'b_2_9_gust',kind:'bubble',when:'in 2-9 first great gust',sec:3,lines:[
 {who:'NIM',t:'Bow into the wind, Captain! Like a ship!',face:'proud'}]},
{id:'b_2_9_held',kind:'bubble',when:'in 2-9 gust held',sec:2.6,lines:[
 {who:'NIM',t:'That is it! That is all that flying is!',face:'happy'}]},
{id:'b_2_9_blown',kind:'bubble',when:'in 2-9 blown off',sec:2.6,lines:[
 {who:'TEO',t:'I saw the nothing, Nim. It is a lot.',face:'hurt'}]},
{id:'b_2_9_bread',kind:'bubble',when:'in 2-9 bread',sec:2.6,lines:[
 {who:'OTTA',t:'Look. The little ones bring her supper.',face:'sad'}]},
{id:'b_2_9_35',kind:'bubble',when:'in 2-9 30%',sec:2.8,lines:[
 {who:'BRISA',t:'She takes it with her. She cannot put it down.',face:'sad'},
 {who:'SIGN',t:'Stay out of the light of the lamp.',face:'calm'}]},
{id:'b_2_9_floats',kind:'bubble',when:'in 2-9 floats',sec:2.4,lines:[
 {who:'TEO',t:'Now I am an egg too!',face:'surprised'}]},
{id:'b_2_9_tired',kind:'bubble',when:'in 2-9 tired',sec:2.4,lines:[
 {who:'OTTA',t:'She sits down. Now, all of you!',face:'calm'}]},
{id:'b_2_9_10',kind:'bubble',when:'in 2-9 10%',sec:2.8,lines:[
 {who:'NIM',t:'Let go of it, old girl. It can fly. I know it can.',face:'sad'}]},
{id:'b_2_9_end',kind:'bubble',when:'in 2-9 end',sec:2.8,lines:[
 {who:'MOTHER_UPDRAFT',t:'Krii?',face:'sad'}]},
{id:'b_2_9_lost',kind:'bubble',when:'in 2-9 lost',sec:2.6,lines:[
 {who:'NIM',t:'She put you outside. Gently. She kept me.',face:'hurt'}]},
{id:'sc_209a',kind:'scene',when:'after 2-9',place:'nest',bg:'nest',light:'night',music:'sad',lines:[
 {who:'MOTHER_UPDRAFT',t:'Krii?',face:'sad',side:'r',cam:'place',mus:'off',wait:1},
 {who:'TEO',t:'It is only out of oil.',face:'calm',side:'r',wait:.5},
 {who:'BRISA',t:'Then we fill it.',face:'calm',side:'l'},
 {who:'TEO',t:'It goes up. By itself.',face:'surprised',side:'r',cam:'place',do:'lamp_rises',mus:'sad',wait:1.2},
 {who:'MOTHER_UPDRAFT',t:'Krii!',face:'surprised',side:'r',cam:'place',wait:1.2},
 {who:'TEO',t:'She thinks that it was an egg. Do we tell her?',face:'sad',side:'r'},
 {who:'OTTA',t:'It flew, did it not? Then it was an egg.',face:'happy',side:'r'},
 {who:'NIM',t:'That was my lamp.',face:'sad',side:'r',wait:.8},
 {who:'TEO',t:'You fought for it for eleven hours.',face:'calm',side:'l'},
 {who:'NIM',t:'Nine minutes. I saw the storm, and I turned round.',face:'sad',side:'r',cam:'close',wait:1.1},
 {who:'NIM',t:'You would not have turned round, Captain.',face:'sad',side:'r'},
 {who:'BRISA',t:'No. And today I would have no ship.',face:'calm',side:'l',wait:1},
 {who:'NIM',t:'It hangs there like a star. A man could steer by that.',face:'calm',side:'r',wait:.7},
 {who:'BRISA',t:'A man could.',face:'happy',side:'l',cam:'close'},
 {who:'BRONAGH',t:'Shh. Bring the blanket. She is asleep.',face:'happy',side:'r',cam:'close',wait:1}]},
{id:'sc_209b',kind:'scene',when:'after 2-9',place:'quay',bg:'quay_day',light:'morning',music:'calm',lines:[
 {who:'PIP',t:'Four nights, Captain, and nothing fell. I looked every hour.',face:'proud',side:'r',do:'enters'},
 {who:'NIM',t:'Oil! Lamp! Star! We fly today!',face:'proud',side:'r',do:'enters'},
 {who:'PIP',t:'Today? I have no page for that.',face:'surprised',side:'r'},
 {who:'BRISA',t:'All on board. Inkstair.',face:'proud',side:'l'},
 {who:'BETTANY',t:'Quiet, please.',face:'calm',side:'r',do:'enters',mus:'off',wait:.7},
 {who:'BETTANY',t:'My marble will not stay.',face:'calm',side:'r'},
 {who:'BRISA',t:'Which way does it roll?',face:'calm',side:'l'},
 {who:'BETTANY',t:'Down. It never used to have a down.',face:'sad',side:'r',cam:'close',wait:.9},
 {who:'EDDA',t:'The last chain gave two fingers in the night. The isle leans.',face:'sad',side:'r',mus:'sad'},
 {who:'NIM',t:'Captain? The wind is good.',face:'calm',side:'r'},
 {who:'BRISA',t:'Tomorrow, Nim.',face:'sad',side:'l',cam:'close',wait:1.3},
 {who:'PIP',t:'Shall I write that under your name?',face:'sad',side:'r',cam:'close',wait:1}]}
],
/* one line on the screen "Not today" (HZAPP.tips) */
tips:{'2-1':'The grass bows first. Turn the front into the wind, and you stand.','2-2':'Walk over the string, and the kite lies at your feet.','2-3':'Take the reel, walk away from the kite, and hit it while it lies.','2-4':'Hit the nest with a skill, and no gull gets up again.','2-5':'Short taps. On the white down nobody hears you.','2-6':'Turn to her bucket in time. Then stand beside it, and walk out late.','2-7':'Stay below his boots. The kite at his rope comes first.','2-8':'Look up the lane before you run. The shells roll over enemies, too.','2-9':'Front into the great wind. After the light she is tired. Then hit hard.'},
home:[
 {who:'BRISA',if:{done:'2-1',not_done:'2-5'},face:'calm',t:'Bronagh has three gulls called Captain. I met them. She is right.'},
 {who:'BRISA',if:{done:'2-3'},face:'calm',t:'I gave the red kite more line today. It stayed.'},
 {who:'BRISA',if:{done:'2-4',not_done:'2-9'},face:'sad',t:'I heard the fourth ring from far away. It sounds good from far away.'},
 {who:'BRISA',if:{done:'2-5',not_done:'2-9'},face:'angry',t:'In a minute. I caught myself saying it to Pip. Never again.'},
 {who:'BRISA',if:{done:'2-7'},face:'happy',t:'I asked for something, and I got it. I may try that again.'},
 {who:'BRISA',if:{done:'2-9'},face:'sad',t:'I said "tomorrow" to Nim. It is a heavy little word.'},
 {who:'TEO',if:{done:'2-2'},face:'calm',t:'Forty kites, and every one looks worried. I feel at home.'},
 {who:'TEO',if:{done:'2-7'},face:'happy',t:'Nim says that he does not fly. He only takes long steps.'},
 {who:'TEO',if:{done:'2-9'},face:'proud',t:'See that star? I changed its oil.'},
 {who:'OTTA',if:{done:'2-6'},face:'happy',t:'The iron hand cracks nuts now. It is its first honest work.'},
 {who:'OTTA',if:{done:'2-8'},face:'calm',t:'My new sink was an egg. We do not tell Bronagh.'},
 {who:'OTTA',if:{done:'2-9'},face:'calm',t:'That gull sleeps like a stone. Somebody here could learn from her, love.'},
 {who:'LEANDER',if:{hero:'leander',done:'2-5'},face:'sad',t:'If you hear keys, think of something nice. I think of soup.'},
 {who:'LEANDER',if:{hero:'leander',done:'2-7'},face:'calm',t:'She answers for the captain. Which captain? Nobody ever got that far.'},
 {who:'MARIT',if:{hero:'marit',done:'2-9'},face:'surprised',t:'Twenty years without sleep? I fell asleep twice while I sang to her.'}],
journal:[
 {stage:'2-1',who:'PIP',t:'The wood leans by eleven steps. I measured from the quay, with one eye. I leaned too, to be fair.'},
 {stage:'2-2',who:'PIP',t:'Kites on the post: forty again. Smooth ends: forty. I sharpened my pencil for this page.'},
 {stage:'2-3',who:'PIP',t:'The Captain held a kite. In her report stands "held". Then she added "loosely".'},
 {stage:'2-4',who:'PIP',t:'I rang the fourth ring. I rang it loud. Then I stood there for a while.'},
 {stage:'2-5',who:'PIP',t:'Gulls: two hundred, asleep. Strings: one, gone. In Mr Addery\'s hand: nothing. I underlined "nothing".'},
 {stage:'2-6',who:'PIP',t:'Found: eleven flat boots. I put up a notice. Eleven people came, each with one boot.'},
 {stage:'2-7',who:'PIP',t:'Mr Addery said "tomorrow" and flew today. There is no box for that. I drew one.'},
 {stage:'2-8',who:'PIP',t:'Otta brought an eggshell home. It does not fit through the door. She is now looking at the door.'},
 {stage:'2-9',who:'PIP',t:'There is a new star over Gullwood. I wrote down the time. Then I forgot to write for eight minutes.'}]};
/* two pictures of the story: do:'rime' = frost grows from the edges while Lucasta is there (the next do:'leaves' melts it); do:'lamp_rises' = the lamp climbs out of the nest and becomes a star. el = the box of the scene */
window.CH2.fx=(function(){
  function layer(el){var r=el.querySelector('.hzt-fx')||el,c=document.createElement('canvas'),k=Math.min(1,1100/(el.clientWidth||1100));c.width=Math.round(el.clientWidth*k);c.height=Math.round(el.clientHeight*k);c.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;transition:opacity 1.4s';r.insertBefore(c,r.firstChild);return c}
  function rime(el){
    var c=layer(el),g=c.getContext('2d'),W=c.width,H=c.height,u=H/540,q=11,L=[],t0=0;c.className='c2-rime';function R(){q=(q*16807)%2147483647;return q/2147483647}
    var v=g.createRadialGradient(W*.46,H*.40,H*.34,W*.46,H*.44,W*.62);v.addColorStop(0,'rgba(190,228,255,0)');v.addColorStop(1,'rgba(190,228,255,.42)');
    /* seeds on the right edge first, then the corners: she comes from the right */
    for(var i=0;i<78;i++){var e=R(),x,y,a;if(e<.46){x=W+4;y=R()*H*.8;a=Math.PI}else if(e<.8){x=W*(.35+R()*.65);y=-4;a=Math.PI/2}else{x=-4;y=R()*H*.7;a=0}L.push([x,y,a+(R()-.5)*1.1,(18+R()*R()*96)*u*(x>W*.8?1.5:1),(1-x/W)*.9+R()*.5,0])}
    g.lineCap='round';
    function twig(x,y,a,l,w,d){var X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();if(d>0)for(var n=1;n<4;n++){var f=n/4,s=l*(1-f)*(d>1?.6:.42);twig(x+(X-x)*f,y+(Y-y)*f,a+1.05,s,w*.7,d-1);twig(x+(X-x)*f,y+(Y-y)*f,a-1.05,s,w*.7,d-1)}}
    function go(t){if(!c.isConnected)return;if(!t0)t0=t;var T=(t-t0)/1000,left=0;if(!go.v&&T>.05){go.v=1;g.fillStyle=v;g.fillRect(0,0,W,H)}
      for(var i=0;i<L.length;i++){var s=L[i];if(s[5])continue;if(T<s[4]){left++;continue}s[5]=1;g.strokeStyle='rgba(222,242,255,'+(.34+R()*.4)+')';twig(s[0],s[1],s[2],s[3],1.7*u,2)}
      if(left)requestAnimationFrame(go)}
    requestAnimationFrame(go);return c}
  function melt(el){[].forEach.call(el.querySelectorAll('.c2-rime'),function(c){setTimeout(function(){c.style.opacity=0;setTimeout(function(){if(c.parentNode)c.parentNode.removeChild(c)},1500)},900)})}
  function lamp_rises(el){
    var c=layer(el),g=c.getContext('2d'),W=c.width,H=c.height,u=H/540,t0=0;
    function glow(x,y,r,a,col){var q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+col+','+a+')');q.addColorStop(.3,'rgba('+col+','+a*.35+')');q.addColorStop(1,'rgba('+col+',0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
    function go(t){if(!c.isConnected)return;if(!t0)t0=t;var T=(t-t0)/1000,p=Math.min(1,T/5),e=p<.5?2*p*p:1-2*(1-p)*(1-p),x=W*(.5+Math.sin(T*1.1)*.018*(1-e)),y=H*(.70-.60*e),s=u*(1.25-1.02*e),tw=1+.12*Math.sin(T*5.3)*p;
      g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';glow(x,y,u*(300-190*e)*tw,.75,'255,190,84');glow(x,y,u*(110-70*e)*tw,.9,'255,240,190');
      if(p>.86){var k=(p-.86)/.14*u*tw;g.strokeStyle='rgba(255,244,205,'+.85*(p-.86)/.14+')';g.lineWidth=1.6*u;g.beginPath();g.moveTo(x-46*k,y);g.lineTo(x+46*k,y);g.moveTo(x,y-58*k);g.lineTo(x,y+58*k);g.stroke()}
      g.globalCompositeOperation='source-over';
      if(p<.97){g.save();g.translate(x,y);g.scale(s,s);g.rotate(Math.sin(T*2)*.08*(1-e));g.globalAlpha=Math.min(1,(1-p)*8);g.fillStyle='#fff0bf';g.beginPath();g.ellipse(0,2,15,21,0,0,7);g.fill();g.strokeStyle='#5a3a16';g.lineWidth=4;g.beginPath();g.moveTo(-17,-20);g.lineTo(-19,24);g.moveTo(17,-20);g.lineTo(19,24);g.moveTo(0,-22);g.lineTo(0,26);g.stroke();
        g.fillStyle='#b98a3c';g.strokeStyle='#3a2415';g.lineWidth=2.5;[[-22,22,44,9],[-20,-29,40,9]].forEach(function(b){g.fillRect(b[0],b[1],b[2],b[3]);g.strokeRect(b[0],b[1],b[2],b[3])});g.beginPath();g.moveTo(-15,-29);g.quadraticCurveTo(0,-50,15,-29);g.closePath();g.fill();g.stroke();g.beginPath();g.arc(0,-50,7,0,7);g.stroke();g.restore()}
      if(T<60)requestAnimationFrame(go)}
    requestAnimationFrame(go);return c}
  return{rime:rime,melt:melt,lamp_rises:lamp_rises}})();
/* both chapters in one book, and the pictures in the list of app.js */
(function(){var a=window.CH1,b=window.CH2,k;if(!a||a.with2)return;a.with2=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var F=window.HZAPP&&window.HZAPP.fxList,x=b.fx;if(!F){if(++n>600)clearInterval(t);return}clearInterval(t);var T=window.HZAPP.tips,q;if(T)for(q in b.tips)if(!T[q])T[q]=b.tips[q];if(!F.rime)F.rime=function(l,el){x.rime(el)};if(!F.lamp_rises)F.lamp_rises=function(l,el){x.lamp_rises(el)};if(!F.leaves)F.leaves=function(l,el){x.melt(el)}},200)}})();
