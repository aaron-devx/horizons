/* The story of chapter 10, "The Struck Name", the last of world 2 (the hidden room behind the back stair, the roofs of Inkstair, the office of the Examiner). Same format as ch1.js (all fields: help in ch1.js). Load it AFTER ch1.js to ch9.js: the last lines join it to window.CH1.
   New person: HOBART (58, storm counter, struck thirty years ago by his own sister, lives behind a door that is on no plan). Only voices, cut from the figure of the fight: NOBODY (No Such Person), SEAL, PEN.
   Back: PERPETUA (Examiner, his sister), QUENBY (Registrar), POSY (ink), PHOEBE, HUGO, NIM.
   The word of the chapter is "sign": Perpetua signs away her brother, Quenby signs a true report, and Brisa finds her own name under the page of her sister. She was seventeen, and nobody told her to read it.
   Paid back here: "When it is finished, you read it first" (chapter 9), the empty shelf V, Ilo's key, the red hand of the Examiner (chapter 6: "It is ink").
   Planted here for later: the page that is missing ("Helms, see page twelve"), the loan to the ship First Promise, the damp rope of Nim (world 3), the sixty ships of Quenby.
   Nobody says that Isaura could live (rule until 15-9). */
window.CH10={version:1,chapter:'c10',title:'The Struck Name',
names:{HOBART:'Hobart Crail',NOBODY:'No Such Person',SEAL:'The Great Seal'},
scenes:[
/* ================================================================= 10-1 Bread at Nine */
{id:'sc_1001a',kind:'scene',when:'before 10-1',place:'backstair',bg:'backstair',light:'night',music:'calm',lines:[
 {who:'ILO',t:'This is the back stair. My key fits a door down here. But there is no door on the plan.',face:'calm',side:'r'},
 {who:'BRISA',t:'Quiet. Somebody is coming.',face:'surprised',side:'l',snd:'crail_steps',wait:1.2},
 {who:'PERPETUA',t:'...thirty-eight. Thirty-nine. Forty.',face:'calm',side:'r',cam:'place',wait:1},
 {who:'OTTA',t:'That is the Examiner. She has a plate under a cloth.',face:'surprised',side:'l'},
 {who:'TEO',t:'And no lamp. Who goes down a dark stair without a lamp?',face:'surprised',side:'l'},
 {who:'ILO',t:'Somebody who knows every step.',face:'calm',side:'r',wait:.7},
 {who:'ILO',t:'She counts to ten. Then she stops and listens. Then she counts again.',face:'calm',side:'r'},
 {who:'BRISA',t:'Then we walk when she walks. And we stand when she stands.',face:'proud',side:'l'},
 {who:'OTTA',t:'I smell bread. Fresh bread. At nine in the evening.',face:'happy',side:'l',wait:.6}]},
{id:'b_10_1_start',kind:'bubble',when:'in 10-1 start',sec:3.2,lines:[
 {who:'ILO',t:'Look at the number above her. At ten, tap your own feet. Then we stand still.',face:'calm'}]},
{id:'b_10_1_ten',kind:'bubble',when:'in 10-1 eight nine ten',sec:2,lines:[
 {who:'BRISA',t:'Eight. Nine. Stop!',face:'surprised'}]},
{id:'b_10_1_on',kind:'bubble',when:'in 10-1 she walks on',sec:2,lines:[
 {who:'TEO',t:'She walks. I may breathe again.',face:'happy'}]},
{id:'b_10_1_hears',kind:'bubble',when:'in 10-1 she hears a step',sec:2.6,lines:[
 {who:'PERPETUA',t:'Is somebody there? ... A stair does not cough.',face:'angry'}]},
{id:'b_10_1_near',kind:'bubble',when:'in 10-1 too near',sec:2.4,lines:[
 {who:'OTTA',t:'Too near, loves! She can smell my apron!',face:'surprised'}]},
{id:'b_10_1_look',kind:'bubble',when:'in 10-1 somebody comes to look',sec:2.4,lines:[
 {who:'ILO',t:'Now somebody comes to look. That is our fault.',face:'hurt'}]},
{id:'b_10_1_plate',kind:'bubble',when:'in 10-1 she puts it down',sec:3,lines:[
 {who:'BRISA',t:'She puts the plate on the floor. She lifts her hand to knock. And then she does not knock.',face:'sad'}]},
{id:'b_10_1_alone',kind:'bubble',when:'in 10-1 the plate is alone',sec:2.4,lines:[
 {who:'OTTA',t:'She is gone. Quickly, before the bread gets cold.',face:'calm'}]},
{id:'b_10_1_door',kind:'bubble',when:'in 10-1 the hidden door',sec:2.4,lines:[
 {who:'ILO',t:'My key turns. For five years I had this key in my pocket.',face:'surprised'}]},
{id:'b_10_1_quiet',kind:'bubble',when:'in 10-1 quiet',sec:3,lines:[
 {who:'OTTA',t:'Crumbs on the step. Old ones and new ones. She comes here every night.',face:'sad'}]},
{id:'b_10_1_lost',kind:'bubble',when:'in 10-1 lost',sec:2.4,lines:[
 {who:'TEO',t:'We wait until tomorrow. At nine. She is never late.',face:'calm'}]},
{id:'sc_1001b',kind:'scene',when:'after 10-1',place:'struckroom',bg:'struckroom',light:'lamp',music:'calm',lines:[
 {who:'HOBART',t:'Mind the step. Sorry. I do not get visitors. I do not get anything.',face:'surprised',side:'r',do:'enters'},
 {who:'HOBART',t:'You can see me? Good. Yes. Hello. Hello is what one says.',face:'happy',side:'r',wait:.8},
 {who:'BRISA',t:'Who are you?',face:'surprised',side:'l'},
 {who:'HOBART',t:'Nobody. It is official. I was Hobart Crail. I counted the storm. Then I was struck.',face:'calm',side:'r'},
 {who:'ILO',t:'Crail? Like the Examiner?',face:'surprised',side:'l'},
 {who:'HOBART',t:'My sister. She did it. Very neatly.',face:'sad',side:'r',cam:'close',wait:1},
 {who:'OTTA',t:'You have fresh bread here.',face:'calm',side:'l'},
 {who:'HOBART',t:'Somebody leaves it. At nine, every night. For thirty years. I never see who.',face:'calm',side:'r'},
 {who:'HOBART',t:'It is cut the way that our mother cut it.',face:'happy',side:'r',cam:'close',wait:1.2},
 {who:'OTTA',t:'...',face:'sad',side:'l',cam:'close',wait:.9}]},

/* ================================================================= 10-2 Names on the Floor */
{id:'sc_1002a',kind:'scene',when:'before 10-2',place:'struckroom',bg:'struckroom',light:'lamp',music:'sad',lines:[
 {who:'TEO',t:'It looks like autumn in here. What are all these little papers?',face:'surprised',side:'l'},
 {who:'HOBART',t:'Names.',face:'calm',side:'r',wait:.9},
 {who:'HOBART',t:'When somebody is struck, a clerk cuts the line out of the book. The strip falls down here. Through that hole.',face:'calm',side:'r'},
 {who:'ILO',t:'I thought that they burn them.',face:'hurt',side:'l'},
 {who:'HOBART',t:'So does everybody. It is easier to sleep.',face:'calm',side:'r',wait:.6},
 {who:'HOBART',t:'I made paths between them. Please, only walk on the paths. They are still somebody.',face:'sad',side:'r'},
 {who:'BRISA',t:'I need the page of Isaura Vantar.',face:'sad',side:'l',cam:'close',wait:.6},
 {who:'HOBART',t:'Vantar. V. Hm. I do not know. But I know some who knew her. I can call them.',face:'calm',side:'r'},
 {who:'HOBART',t:'When I say a name, it lifts up. It is glad. You would be, too.',face:'happy',side:'r',wait:.8}]},
{id:'b_10_2_paths',kind:'bubble',when:'in 10-2 stay on the paths',sec:3,lines:[
 {who:'ILO',t:'Walk in short steps between the heaps. Tap the name that lifts up.',face:'calm'}]},
{id:'b_10_2_calls',kind:'bubble',when:'in 10-2 he calls a name',sec:2.2,lines:[
 {who:'HOBART',t:'Weir, Rosalind! She sold umbrellas!',face:'happy'}]},
{id:'b_10_2_n2',kind:'bubble',when:'in 10-2 name 2',sec:2.4,lines:[
 {who:'HOBART',t:'Stock, Benno. He asked why. Only that. "Why?"',face:'calm'}]},
{id:'b_10_2_n4',kind:'bubble',when:'in 10-2 name 4',sec:2.6,lines:[
 {who:'HOBART',t:'Marl, Edda. She was four years old. A mistake. Nobody has the form for a mistake.',face:'sad'}]},
{id:'b_10_2_n6',kind:'bubble',when:'in 10-2 name 6',sec:2.4,lines:[
 {who:'TEO',t:'This one has a little heart above the i. I will be very careful with it.',face:'calm'}]},
{id:'b_10_2_sweep',kind:'bubble',when:'in 10-2 a drawer sweeps it up',sec:2.4,lines:[
 {who:'BRISA',t:'The drawer has eaten a name! Faster!',face:'angry'}]},
{id:'b_10_2_not',kind:'bubble',when:'in 10-2 not on the names',sec:2.6,lines:[
 {who:'HOBART',t:'...',face:'hurt'},{who:'OTTA',t:'We stepped on them. Now he does not speak. Sorry, love.',face:'sad'}]},
{id:'b_10_2_on',kind:'bubble',when:'in 10-2 he reads on',sec:2,lines:[
 {who:'HOBART',t:'Good. Where was I? Yes. Names.',face:'calm'}]},
{id:'b_10_2_seven',kind:'bubble',when:'in 10-2 seven names',sec:2.4,lines:[
 {who:'HOBART',t:'Seven. In one evening. That is more than in all of last year.',face:'happy'}]},
{id:'b_10_2_quiet',kind:'bubble',when:'in 10-2 quiet',sec:3,lines:[
 {who:'OTTA',t:'A blanket made of old maps. He sleeps under the whole isle, the poor man.',face:'sad'}]},
{id:'b_10_2_lost',kind:'bubble',when:'in 10-2 lost',sec:2.4,lines:[
 {who:'HOBART',t:'Do not worry. They have waited longer than that.',face:'calm'}]},
{id:'sc_1002b',kind:'scene',when:'after 10-2',place:'struckroom',bg:'struckroom',light:'lamp',music:'calm',lines:[
 {who:'HOBART',t:'All seven say the same. Vantar never came down here.',face:'calm',side:'r'},
 {who:'ILO',t:'But she was struck. I saw the hole in the book.',face:'surprised',side:'l'},
 {who:'HOBART',t:'Then the Examiner has it upstairs. She keeps the hard ones herself.',face:'calm',side:'r'},
 {who:'TEO',t:'What makes a name hard?',face:'calm',side:'l'},
 {who:'HOBART',t:'When the reason is not on the page.',face:'sad',side:'r',wait:.9},
 {who:'BRISA',t:'Come with us. The door is open.',face:'calm',side:'l'},
 {who:'HOBART',t:'Oh no. No, no. If I go out, nobody sees me. That is worse than in here.',face:'hurt',side:'r',wait:.7},
 {who:'HOBART',t:'But if you meet her... say that the bread is good.',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'BRISA',t:'You know who brings it.',face:'surprised',side:'l',cam:'close',wait:.7},
 {who:'HOBART',t:'Since the second evening. She hums on the stairs.',face:'happy',side:'r',cam:'close',wait:1.2}]},

/* ================================================================= 10-3 No Such Person */
{id:'sc_1003a',kind:'scene',when:'before 10-3',place:'struckroom',bg:'struckroom',light:'dark',music:'tense',lines:[
 {who:'HOBART',t:'The way up is behind that wall. But there is... somebody in it.',face:'surprised',side:'r'},
 {who:'TEO',t:'I only see a hole. It has the shape of a man.',face:'calm',side:'l'},
 {who:'HOBART',t:'Two hundred and twelve names. They leaned on each other for years. One night they stood up.',face:'calm',side:'r'},
 {who:'NOBODY',t:'Anna Voss? ... No. Tomas Reel? ... No.',face:'calm',side:'r',cam:'place',snd:'nobody_talks',wait:1},
 {who:'OTTA',t:'What does it do?',face:'sad',side:'l'},
 {who:'HOBART',t:'It tries them on. Like coats. None of them fits.',face:'sad',side:'r',wait:.8},
 {who:'NOBODY',t:'You have one. It looks warm.',face:'calm',side:'r',cam:'place',snd:'nobody_talks',wait:.9},
 {who:'BRISA',t:'It means me.',face:'surprised',side:'l',cam:'close',wait:.6},
 {who:'HOBART',t:'If it takes your name, your friends will believe it. Then tap it. Loudly. Until they look again.',face:'calm',side:'r'}]},
{id:'b_10_3_start',kind:'bubble',when:'in 10-3 is it me',sec:2.4,lines:[
 {who:'NOBODY',t:'Is it me? Is it me? Is it me?',face:'calm'}]},
{id:'b_10_3_reach',kind:'bubble',when:'in 10-3 it reaches for you',sec:2.2,lines:[
 {who:'BRISA',t:'It reaches for my name! Turn to it!',face:'surprised'}]},
{id:'b_10_3_empty',kind:'bubble',when:'in 10-3 empty hands',sec:2.6,lines:[
 {who:'OTTA',t:'It looks at its empty hands. Oh, love. Hit it now, before I cry.',face:'sad'}]},
{id:'b_10_3_knows',kind:'bubble',when:'in 10-3 it knows your name',sec:2.4,lines:[
 {who:'NOBODY',t:'I know it now. I heard them call you.',face:'happy'}]},
{id:'b_10_3_has',kind:'bubble',when:'in 10-3 it has your name',sec:3,lines:[
 {who:'TEO',t:'Hello, Captain! ... Wait. Which one of you is the Captain?',face:'surprised'},{who:'BRISA',t:'Me! Tap that thing! It is not me!',face:'angry'}]},
{id:'b_10_3_believe',kind:'bubble',when:'in 10-3 the heroes believe it',sec:2.6,lines:[
 {who:'OTTA',t:'Captain, you look thin today. Like paper.',face:'calm'}]},
{id:'b_10_3_back',kind:'bubble',when:'in 10-3 the name comes back',sec:2.4,lines:[
 {who:'BRISA',t:'Brisa Vantar. That is me. And I keep it!',face:'proud'}]},
{id:'b_10_3_fit',kind:'bubble',when:'in 10-3 it does not fit',sec:2.6,lines:[
 {who:'NOBODY',t:'This one is too big. There is somebody else in it, too.',face:'sad'}]},
{id:'b_10_3_quiet',kind:'bubble',when:'in 10-3 quiet',sec:3,lines:[
 {who:'ILO',t:'A mirror. He has written "HOBART, GOOD MORNING" on it. In very small letters.',face:'sad'}]},
{id:'b_10_3_lost',kind:'bubble',when:'in 10-3 lost',sec:2.4,lines:[
 {who:'NOBODY',t:'You may have it back. For now.',face:'calm'}]},
{id:'sc_1003b',kind:'scene',when:'after 10-3',place:'struckroom',bg:'struckroom',light:'dark',music:'sad',lines:[
 {who:'NOBODY',t:'...who was I?',face:'sad',side:'r',cam:'place',snd:'nobody_falls',wait:1.4},
 {who:'ILO',t:'Wait. Please. Nobody walks now.',face:'sad',side:'l',wait:.6},
 {who:'ILO',t:'"Weir, Tilda. Baker." "Lund, Ansgar. Sang too loud." "Pell, Iris."',face:'sad',side:'l',cam:'close',snd:'page',wait:1.4},
 {who:'TEO',t:'What does he do?',face:'calm',side:'r'},
 {who:'OTTA',t:'He reads them. Somebody should.',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'HOBART',t:'It takes until midnight. I tried it once.',face:'calm',side:'r'},
 {who:'BRISA',t:'Then it takes until midnight.',face:'calm',side:'l',cam:'close',wait:1.4},
 {who:'ILO',t:'"Brandt, Odo. Forty years a courier."',face:'hurt',side:'l',cam:'close',wait:1},
 {who:'ILO',t:'I have his bag. They gave it to me new. They said that it was new.',face:'hurt',side:'l',cam:'close',wait:1.4}]},

/* ================================================================= 10-4 The Attic of Forms */
{id:'sc_1004a',kind:'scene',when:'before 10-4',place:'attic',bg:'attic',light:'rain',music:'tense',lines:[
 {who:'TEO',t:'Somebody has done the washing.',face:'happy',side:'l'},
 {who:'ILO',t:'Forms. Every one that was refused. They hang here until the ink is dry.',face:'calm',side:'r'},
 {who:'OTTA',t:'And when it is dry?',face:'calm',side:'r'},
 {who:'ILO',t:'Then nobody remembers why they hang here.',face:'sad',side:'r',wait:.7},
 {who:'BRISA',t:'I cannot see my own hand. What is behind them?',face:'angry',side:'l'},
 {who:'NAY',t:'NO.',face:'angry',side:'r',cam:'place',snd:'no_stamp',wait:.6},
 {who:'TEO',t:'Ah. The usual people.',face:'calm',side:'l',wait:.4},
 {who:'BRISA',t:'Skills tear paper. Small hits do not. So we begin with the big ones.',face:'proud',side:'l'}]},
{id:'b_10_4_start',kind:'bubble',when:'in 10-4 forms everywhere',sec:3,lines:[
 {who:'ILO',t:'Use a skill near the forms. Each one that hits tears a bundle down.',face:'calm'}]},
{id:'b_10_4_tear',kind:'bubble',when:'in 10-4 a skill tears it',sec:2.2,lines:[
 {who:'TEO',t:'"Request for a window." Granted! There you go!',face:'happy'}]},
{id:'b_10_4_paper',kind:'bubble',when:'in 10-4 they hit paper',sec:2.4,lines:[
 {who:'OTTA',t:'I hit something! It was a complaint about soup. Rude!',face:'angry'}]},
{id:'b_10_4_open',kind:'bubble',when:'in 10-4 the room is open',sec:2.2,lines:[
 {who:'BRISA',t:'Now I see you all!',face:'proud'}]},
{id:'b_10_4_quiet',kind:'bubble',when:'in 10-4 quiet',sec:3,lines:[
 {who:'ILO',t:'A pigeon has built her nest from form nine. It is the first good use of it.',face:'happy'}]},
{id:'b_10_4_lost',kind:'bubble',when:'in 10-4 lost',sec:2.4,lines:[
 {who:'TEO',t:'Refused. In three copies. Once more.',face:'sad'}]},
{id:'sc_1004b',kind:'scene',when:'after 10-4',place:'attic',bg:'attic',light:'rain',music:'calm',lines:[
 {who:'OTTA',t:'This one is not a form. It is a menu.',face:'surprised',side:'r'},
 {who:'ILO',t:'"Form three. Request for lunch. Signed: O. Quenby." It is forty years old.',face:'surprised',side:'r'},
 {who:'TEO',t:'He refused his own lunch?',face:'surprised',side:'l'},
 {who:'ILO',t:'"Reason: I do not think that I have earned it."',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'OTTA',t:'Now I am angry. Where is this man?',face:'angry',side:'r'},
 {who:'BRISA',t:'There is light under the roof door. And it smells of wet earth.',face:'surprised',side:'l',wait:.8}]},

/* ================================================================= 10-5 The Registrar's Beans */
{id:'sc_1005a',kind:'scene',when:'before 10-5',place:'beanroof',bg:'beanroof',light:'evening',music:'calm',lines:[
 {who:'QUENBY',t:'Please, sit. The beans are mine. I come here when I cannot sleep.',face:'calm',side:'r',do:'enters'},
 {who:'BRISA',t:'You knew what the chains do.',face:'angry',side:'l',cam:'close',wait:.6},
 {who:'QUENBY',t:'Since your sister told me. She sat on that bench. She was very good.',face:'sad',side:'r',wait:.8},
 {who:'ILO',t:'Then tell the people!',face:'angry',side:'l'},
 {who:'QUENBY',t:'I am sorry. I really am. Do you hear that? The gutters are waking up.',face:'surprised',side:'r',snd:'gutter',wait:.7},
 {who:'QUENBY',t:'They want to give the rain back. To anybody. Mostly to my beans.',face:'hurt',side:'r'},
 {who:'OTTA',t:'Not to these beans. I have not eaten since the pigeon.',face:'proud',side:'l'},
 {who:'BRISA',t:'We save the beans. Then you talk.',face:'calm',side:'l',wait:.5}]},
{id:'b_10_5_start',kind:'bubble',when:'in 10-5 four boxes',sec:3,lines:[
 {who:'QUENBY',t:'Four boxes. When a pipe aims at one, turn your front to the water. I will... keep watering.',face:'calm'}]},
{id:'b_10_5_aims',kind:'bubble',when:'in 10-5 it aims at the beans',sec:2.2,lines:[
 {who:'TEO',t:'It aims at the salad!',face:'surprised'}]},
{id:'b_10_5_stops',kind:'bubble',when:'in 10-5 the front stops the jet',sec:2,lines:[
 {who:'OTTA',t:'I am wet. The beans are not. Good.',face:'proud'}]},
{id:'b_10_5_edge',kind:'bubble',when:'in 10-5 a box is near the edge',sec:2.4,lines:[
 {who:'ILO',t:'One box stands at the edge! Tap it! We pull it back!',face:'surprised'}]},
{id:'b_10_5_nobody',kind:'bubble',when:'in 10-5 nobody fights now',sec:2.4,lines:[
 {who:'BRISA',t:'All hands on the box! Be quick, nobody fights now!',face:'calm'}]},
{id:'b_10_5_back',kind:'bubble',when:'in 10-5 it is back',sec:2,lines:[
 {who:'TEO',t:'Back in its place. My back is not.',face:'happy'}]},
{id:'b_10_5_half',kind:'bubble',when:'in 10-5 half a minute',sec:2.4,lines:[
 {who:'QUENBY',t:'Half a minute more. I never had help with this. It feels strange.',face:'surprised'}]},
{id:'b_10_5_b1',kind:'bubble',when:'in 10-5 box 1',sec:2.4,lines:[
 {who:'QUENBY',t:'That was the early sort. It does not matter. ... It does matter.',face:'hurt'}]},
{id:'b_10_5_b3',kind:'bubble',when:'in 10-5 box 3',sec:2.4,lines:[
 {who:'OTTA',t:'Only one box left! Everybody to that box!',face:'surprised'}]},
{id:'b_10_5_stand',kind:'bubble',when:'in 10-5 the beans stand',sec:2.4,lines:[
 {who:'QUENBY',t:'They stand. All those little hands around the poles.',face:'happy'}]},
{id:'b_10_5_none',kind:'bubble',when:'in 10-5 no beans',sec:2.4,lines:[
 {who:'QUENBY',t:'I have seeds in my pocket. I always have seeds in my pocket.',face:'sad'}]},
{id:'b_10_5_quiet',kind:'bubble',when:'in 10-5 quiet',sec:3,lines:[
 {who:'OTTA',t:'A flower pot with a label: "Not a bean. I do not know what it is. I like it."',face:'happy'}]},
{id:'b_10_5_lost',kind:'bubble',when:'in 10-5 lost',sec:2.4,lines:[
 {who:'QUENBY',t:'It rains here every evening. You may try again. I would be glad.',face:'calm'}]},
{id:'sc_1005b',kind:'scene',when:'after 10-5',place:'beanroof',bg:'beanroof',light:'evening',music:'sad',lines:[
 {who:'BRISA',t:'Now you talk.',face:'calm',side:'l',cam:'close',wait:.5},
 {who:'QUENBY',t:'I told the people. Once. A true storm report. I was thirty-one, and proud of it.',face:'sad',side:'r'},
 {who:'QUENBY',t:'Sixty ships left that night. I waved to the first one.',face:'sad',side:'r',wait:.9},
 {who:'QUENBY',t:'I thought that it was a holiday.',face:'hurt',side:'r',cam:'close',mus:'off',wait:1.8},
 {who:'BRISA',t:'...',face:'sad',side:'l',cam:'close',wait:1.2},
 {who:'QUENBY',t:'Nobody came back. So, no, Mr. Fenn. I will not wave again.',face:'hurt',side:'r',cam:'close',wait:1},
 {who:'ILO',t:'They had no chart, sir. You gave them the number. Nobody gave them the way.',face:'sad',side:'l',wait:.8},
 {who:'QUENBY',t:'...',face:'surprised',side:'r',cam:'close',wait:1.2},
 {who:'QUENBY',t:'The north roof is not guarded at six. I say it so that nobody gets hurt.',face:'calm',side:'r'},
 {who:'OTTA',t:'You have not eaten either, have you?',face:'sad',side:'l'},
 {who:'QUENBY',t:'Please do not be kind to me, madam. I still have to send the Examiner.',face:'hurt',side:'r',wait:.9}]},

/* ================================================================= 10-6 The Wrong Kind of Seal */
{id:'sc_1006a',kind:'scene',when:'before 10-6',place:'sealhouse',bg:'sealhouse',light:'rain',music:'calm',lines:[
 {who:'ILO',t:'The Great Seal of Tallymark. I have never seen it. No courier has.',face:'proud',side:'r'},
 {who:'TEO',t:'Ilo. It has whiskers.',face:'surprised',side:'l',cam:'place',wait:.9},
 {who:'ILO',t:'They ordered a great seal for the papers. The smith did not know the word.',face:'calm',side:'r'},
 {who:'ILO',t:'So he looked it up in a very old book. "Seal: a fat animal that lives in the sea."',face:'calm',side:'r',wait:.6},
 {who:'OTTA',t:'And nobody told him?',face:'surprised',side:'r'},
 {who:'ILO',t:'Nobody alive had seen the sea. So nobody could be sure.',face:'calm',side:'r',wait:.7},
 {who:'SEAL',t:'ARF.',face:'proud',side:'r',cam:'place',snd:'seal_barks',wait:.9},
 {who:'TEO',t:'It closes letters with its belly. I love this town. I really do.',face:'happy',side:'l'},
 {who:'BRISA',t:'It lies in front of the way to the north roof.',face:'calm',side:'l'},
 {who:'OTTA',t:'Its own wax is sticky, loves. Think of flypaper.',face:'happy',side:'r'}]},
{id:'b_10_6_start',kind:'bubble',when:'in 10-6 the wrong seal',sec:2.2,lines:[
 {who:'SEAL',t:'ARF! ARF!',face:'proud'}]},
{id:'b_10_6_wax',kind:'bubble',when:'in 10-6 hot wax',sec:2.8,lines:[
 {who:'OTTA',t:'Hot wax on the floor! Stand behind it, so that the wax is between you and the seal!',face:'calm'}]},
{id:'b_10_6_lies',kind:'bubble',when:'in 10-6 it lies down',sec:2.2,lines:[
 {who:'TEO',t:'It lies down. That is not a nap! It slides!',face:'surprised'}]},
{id:'b_10_6_rain',kind:'bubble',when:'in 10-6 rain on the roof',sec:2.6,lines:[
 {who:'BRISA',t:'Rain! The roof is smooth. Now it slides from one side to the other!',face:'surprised'}]},
{id:'b_10_6_stuck',kind:'bubble',when:'in 10-6 it is stuck',sec:2.6,lines:[
 {who:'SEAL',t:'ARF?',face:'surprised'},{who:'BRISA',t:'It is stuck in its own wax! Now!',face:'proud'}]},
{id:'b_10_6_again',kind:'bubble',when:'in 10-6 stuck again',sec:2.4,lines:[
 {who:'TEO',t:'Stuck again! It barks for a clerk. The clerk has gone home.',face:'happy'}]},
{id:'b_10_6_quiet',kind:'bubble',when:'in 10-6 quiet',sec:3,lines:[
 {who:'ILO',t:'A little cap for the seal. For Sundays. Somebody knitted this.',face:'happy'}]},
{id:'b_10_6_lost',kind:'bubble',when:'in 10-6 lost',sec:2.4,lines:[
 {who:'OTTA',t:'Run over by a letter press. That will be a good story later.',face:'calm'}]},
{id:'sc_1006b',kind:'scene',when:'after 10-6',place:'sealhouse',bg:'sealhouse',light:'rain',music:'calm',lines:[
 {who:'OTTA',t:'It is tired. Look at it. Three hundred years of letters.',face:'sad',side:'r'},
 {who:'ILO',t:'It looks at my bag.',face:'surprised',side:'l'},
 {who:'SEAL',t:'...',face:'calm',side:'r',cam:'place',snd:'seal_stamps',wait:1.4},
 {who:'TEO',t:'It has put the great seal on your bag. Very gently.',face:'surprised',side:'r'},
 {who:'ILO',t:'That means that everything in it is true.',face:'surprised',side:'l',cam:'close',wait:1},
 {who:'ILO',t:'I carried so much in this bag that was not.',face:'sad',side:'l',cam:'close',wait:.9},
 {who:'BRISA',t:'Then we fill it with something else now.',face:'happy',side:'r',wait:.8},
 {who:'SEAL',t:'Arf.',face:'happy',side:'r',cam:'place',snd:'seal_barks',wait:.8},
 {who:'OTTA',t:'It lies on its back. The rain falls on its belly. I think that it smiles.',face:'happy',side:'r',wait:.8}]},

/* ================================================================= 10-7 The North Roof */
{id:'sc_1007a',kind:'scene',when:'before 10-7',place:'northroof',bg:'northroof',light:'night',music:'tense',lines:[
 {who:'ILO',t:'From up here I can see every door that I ever knocked on.',face:'calm',side:'r',wait:.8},
 {who:'TEO',t:'I can see how far down it is. Very well.',face:'surprised',side:'l'},
 {who:'BRISA',t:'Nine roofs. And at the end there is one window with light.',face:'calm',side:'l'},
 {who:'OTTA',t:'These tiles are loose. That row, and that row. Not this one.',face:'calm',side:'r'},
 {who:'BRISA',t:'How do you know?',face:'surprised',side:'l'},
 {who:'OTTA',t:'It is a little darker. A tile that sits well stays wet. Like a good cake.',face:'proud',side:'r'},
 {who:'TEO',t:'I put my life into the hands of a cake.',face:'happy',side:'l',wait:.6}]},
{id:'b_10_7_start',kind:'bubble',when:'in 10-7 start',sec:3,lines:[
 {who:'OTTA',t:'Three rows on every roof. Go over the dark one. At the chimneys you are safe.',face:'calm'}]},
{id:'b_10_7_loose',kind:'bubble',when:'in 10-7 this row is loose',sec:2,lines:[
 {who:'ILO',t:'It moves! Off this row!',face:'surprised'}]},
{id:'b_10_7_slide',kind:'bubble',when:'in 10-7 the tiles slide',sec:2.4,lines:[
 {who:'TEO',t:'Aaah! ... I am fine! The chimney caught me!',face:'hurt'}]},
{id:'b_10_7_more',kind:'bubble',when:'in 10-7 another row slides',sec:2.2,lines:[
 {who:'OTTA',t:'The dark row, love! The dark one!',face:'surprised'}]},
{id:'b_10_7_flat',kind:'bubble',when:'in 10-7 a flat roof',sec:2.2,lines:[
 {who:'BRISA',t:'A flat roof! Here we can fight!',face:'proud'}]},
{id:'b_10_7_five',kind:'bubble',when:'in 10-7 five roofs',sec:2.4,lines:[
 {who:'ILO',t:'Five roofs. My old teacher lives under this one. He sleeps early. Softly, please.',face:'calm'}]},
{id:'b_10_7_to',kind:'bubble',when:'in 10-7 to the window',sec:2.2,lines:[
 {who:'BRISA',t:'There is the window. She still works.',face:'calm'}]},
{id:'b_10_7_window',kind:'bubble',when:'in 10-7 the window',sec:2.2,lines:[
 {who:'TEO',t:'After you, Captain. I never go through a window first.',face:'happy'}]},
{id:'b_10_7_quiet',kind:'bubble',when:'in 10-7 quiet',sec:3,lines:[
 {who:'OTTA',t:'A cat with a bell. It walks over nine roofs every night, and nobody writes that down.',face:'happy'}]},
{id:'b_10_7_lost',kind:'bubble',when:'in 10-7 lost',sec:2.4,lines:[
 {who:'TEO',t:'We took the fast way down. Up again.',face:'calm'}]},
{id:'sc_1007b',kind:'scene',when:'after 10-7',place:'gallery',bg:'gallery',light:'gallery',music:'calm',lines:[
 {who:'POSY',t:'You are late! I have been sitting in this chimney for an hour!',face:'angry',side:'r',do:'enters'},
 {who:'OTTA',t:'Posy! You are black all over!',face:'surprised',side:'l'},
 {who:'POSY',t:'Black. Yes. Finally a new colour.',face:'happy',side:'r',wait:.6},
 {who:'POSY',t:'Look. Three glass pipes. Red ink comes up from my cellar. Her pen drinks it.',face:'calm',side:'r'},
 {who:'POSY',t:'They told me: red is for mistakes. I stirred it for three years.',face:'calm',side:'r'},
 {who:'POSY',t:'I never asked whose.',face:'sad',side:'r',cam:'close',wait:1}]},

/* ================================================================= 10-8 The Red Pipe */
{id:'sc_1008a',kind:'scene',when:'before 10-8',place:'gallery',bg:'gallery',light:'gallery',music:'tense',lines:[
 {who:'POSY',t:'I drew chalk marks in front of the pipes. When one breaks, do not stand on the chalk.',face:'calm',side:'r'},
 {who:'TEO',t:'What happens on the chalk?',face:'calm',side:'l'},
 {who:'POSY',t:'Your eyebrows go. Mine took a month.',face:'calm',side:'r',wait:.6},
 {who:'BRISA',t:'And if THEY stand on the chalk?',face:'proud',side:'l'},
 {who:'POSY',t:'Oh.',face:'surprised',side:'r',wait:.5},
 {who:'POSY',t:'I like her.',face:'happy',side:'r'}]},
{id:'b_10_8_start',kind:'bubble',when:'in 10-8 three pipes',sec:3,lines:[
 {who:'POSY',t:'Tap a pipe when they stand in front of it. Then run!',face:'happy'}]},
{id:'b_10_8_front',kind:'bubble',when:'in 10-8 they stand in front of it',sec:2.2,lines:[
 {who:'ILO',t:'Now! They stand on the chalk!',face:'surprised'}]},
{id:'b_10_8_burn',kind:'bubble',when:'in 10-8 it burns them',sec:2.2,lines:[
 {who:'BRISA',t:'It burns them, too!',face:'proud'}]},
{id:'b_10_8_out',kind:'bubble',when:'in 10-8 out of the ink',sec:2.2,lines:[
 {who:'TEO',t:'Hot! Hot! Out of the red!',face:'hurt'}]},
{id:'b_10_8_p1',kind:'bubble',when:'in 10-8 pipe 1',sec:2.2,lines:[
 {who:'POSY',t:'One! That was three years of stirring!',face:'happy'}]},
{id:'b_10_8_p2',kind:'bubble',when:'in 10-8 pipe 2',sec:2.2,lines:[
 {who:'POSY',t:'Two! I never want to see red again!',face:'proud'}]},
{id:'b_10_8_p3',kind:'bubble',when:'in 10-8 pipe 3',sec:2.4,lines:[
 {who:'ILO',t:'Three! Listen. Up there a pen has stopped.',face:'surprised'}]},
{id:'b_10_8_five',kind:'bubble',when:'in 10-8 five in the ink',sec:2.2,lines:[
 {who:'OTTA',t:'Five of them! All red to the ears!',face:'happy'}]},
{id:'b_10_8_hungry',kind:'bubble',when:'in 10-8 her pen is hungry',sec:2.4,lines:[
 {who:'POSY',t:'Now her pen is hungry. Go!',face:'proud'}]},
{id:'b_10_8_quiet',kind:'bubble',when:'in 10-8 quiet',sec:3,lines:[
 {who:'TEO',t:'An apron on a hook. "P. CRAIL." It has flour on it. Not ink. Flour.',face:'surprised'}]},
{id:'b_10_8_lost',kind:'bubble',when:'in 10-8 lost',sec:2.4,lines:[
 {who:'POSY',t:'Wash it off with milk. Do not ask me why. Again!',face:'calm'}]},
{id:'sc_1008b',kind:'scene',when:'after 10-8',place:'gallery',bg:'gallery',light:'gallery',music:'sad',lines:[
 {who:'ILO',t:'That is her door.',face:'calm',side:'r'},
 {who:'BRISA',t:'Wait.',face:'sad',side:'l',cam:'close',wait:1},
 {who:'BRISA',t:'For ten years I wanted this page. Now it is behind that door.',face:'sad',side:'l',cam:'close',wait:.8},
 {who:'BRISA',t:'And I do not want to read it.',face:'sad',side:'l',cam:'close',wait:1},
 {who:'TEO',t:'Then we stand here for a moment. I have worked in worse offices. They had carpets.',face:'calm',side:'l',wait:1},
 {who:'OTTA',t:'We have time, love. We came up nine hundred steps. One minute is free.',face:'calm',side:'r',wait:1.2},
 {who:'BRISA',t:'...',face:'sad',side:'l',cam:'close',wait:1.4},
 {who:'BRISA',t:'All right.',face:'calm',side:'l',cam:'close',snd:'latch',wait:.8}]},

/* ================================================================= 10-9 The Red Pen */
{id:'sc_1009a',kind:'scene',when:'before 10-9',place:'office',bg:'office',light:'lamp',music:'tense',lines:[
 {who:'PERPETUA',t:'You are not in order, Captain. Wet boots. No appointment. Please stand still.',face:'calm',side:'r'},
 {who:'BRISA',t:'The page of Isaura Vantar.',face:'calm',side:'l',cam:'close'},
 {who:'PERPETUA',t:'Shelf four. You will not reach shelf four.',face:'angry',side:'r'},
 {who:'ILO',t:'We found the room, Examiner. The names are still there. They are all still there.',face:'sad',side:'l',wait:.6},
 {who:'PERPETUA',t:'...',face:'surprised',side:'r',cam:'close',wait:1.2},
 {who:'PERPETUA',t:'I strike one name so that a thousand can sleep. That is the work.',face:'calm',side:'r'},
 {who:'OTTA',t:'And do you sleep?',face:'sad',side:'l',wait:1},
 {who:'PERPETUA',t:'Your elbow is too high, Captain. You will lose your balance.',face:'angry',side:'r',cam:'close',snd:'pen_draws',wait:.8}]},
{id:'b_10_9_start',kind:'bubble',when:'in 10-9 please stand still',sec:2.2,lines:[
 {who:'PERPETUA',t:'Please stand still. It will be a clean line.',face:'calm'}]},
{id:'b_10_9_strike',kind:'bubble',when:'in 10-9 strike out',sec:2.4,lines:[
 {who:'ILO',t:'A red line! Walk out to her side of it!',face:'surprised'}]},
{id:'b_10_9_wet',kind:'bubble',when:'in 10-9 the line is wet',sec:2.6,lines:[
 {who:'BRISA',t:'The line is wet. Nobody walks over it!',face:'calm'}]},
{id:'b_10_9_corner',kind:'bubble',when:'in 10-9 nowhere to go',sec:2.6,lines:[
 {who:'TEO',t:'She does not step on her own line! It would smudge! Now she has nowhere to go!',face:'happy'}]},
{id:'b_10_9_dips',kind:'bubble',when:'in 10-9 she dips her pen',sec:2.6,lines:[
 {who:'OTTA',t:'We stand on the wrong side. She dips her pen. The next one is two lines!',face:'surprised'}]},
{id:'b_10_9_over',kind:'bubble',when:'in 10-9 over a wet line',sec:2.2,lines:[
 {who:'PERPETUA',t:'You have smudged it. I must do that again.',face:'angry'}]},
{id:'b_10_9_p2',kind:'bubble',when:'in 10-9 remarks',sec:2.8,lines:[
 {who:'PERPETUA',t:'Remarks. Too loud. Late. Sleeves.',face:'angry'}]},
{id:'b_10_9_hook',kind:'bubble',when:'in 10-9 the hook',sec:2,lines:[
 {who:'ILO',t:'The hook of the pen! Out of the way!',face:'surprised'}]},
{id:'b_10_9_see',kind:'bubble',when:'in 10-9 see me',sec:2.6,lines:[
 {who:'PERPETUA',t:'You. To my desk.',face:'calm'},{who:'BRISA',t:'Go and get them back!',face:'angry'}]},
{id:'b_10_9_back',kind:'bubble',when:'in 10-9 back in the group',sec:2.2,lines:[
 {who:'TEO',t:'What did she say? "Work on your handwriting"? Harsh!',face:'happy'}]},
{id:'b_10_9_lets',kind:'bubble',when:'in 10-9 she lets go',sec:2.2,lines:[
 {who:'OTTA',t:'That took too long. Next time we run, loves.',face:'sad'}]},
{id:'b_10_9_p3',kind:'bubble',when:'in 10-9 a clean book',sec:3,lines:[
 {who:'PERPETUA',t:'It is a clean book. It is a clean book. It is a clean book.',face:'hurt'}]},
{id:'b_10_9_white',kind:'bubble',when:'in 10-9 one square is white',sec:2.4,lines:[
 {who:'BRISA',t:'She crosses out the whole room! One square stays white. There!',face:'surprised'}]},
{id:'b_10_9_dry',kind:'bubble',when:'in 10-9 the pen is dry',sec:2.6,lines:[
 {who:'ILO',t:'The pen is dry! She shakes it! Now!',face:'proud'}]},
{id:'b_10_9_lost',kind:'bubble',when:'in 10-9 lost',sec:2.6,lines:[
 {who:'PERPETUA',t:'You may try again tomorrow. Bring dry boots.',face:'calm'}]},
{id:'sc_1009b',kind:'scene',when:'after 10-9',place:'office',bg:'office',light:'lamp',music:'sad',order:1,lines:[
 {who:'PERPETUA',t:'...',face:'hurt',side:'r',cam:'close',snd:'pen_breaks',mus:'off',wait:1.6},
 {who:'BRISA',t:'She stands in front of the shelf. With empty hands. She does not move.',face:'sad',side:'l',wait:.9},
 {who:'PERPETUA',t:'If one can come back, all of them could have come back.',face:'hurt',side:'r',cam:'close',wait:1},
 {who:'PERPETUA',t:'On every single day. For thirty years.',face:'hurt',side:'r',cam:'close',wait:1.4},
 {who:'OTTA',t:'Put the sword down, love.',face:'calm',side:'l',wait:.9},
 {who:'ILO',t:'He asked us to tell you something.',face:'calm',side:'l',cam:'close',wait:.8},
 {who:'ILO',t:'He says that the bread is good.',face:'sad',side:'l',cam:'close',wait:2},
 {who:'PERPETUA',t:'...',face:'sad',side:'r',cam:'close',mus:'sad',wait:2},
 {who:'PERPETUA',t:'He knows.',face:'sad',side:'r',cam:'close',wait:1.4},
 {who:'TEO',t:'She has picked up the end of the pen. She opens the book.',face:'surprised',side:'l',snd:'pen',wait:1.2},
 {who:'PERPETUA',t:'Crail, Hobart. One b.',face:'calm',side:'r',cam:'close',snd:'pen',wait:1.4},
 {who:'PERPETUA',t:'I can still spell it.',face:'sad',side:'r',cam:'close',wait:1.8}]},
{id:'sc_1009c',kind:'scene',when:'after 10-9',place:'office',bg:'office',light:'lamp',music:'sad',order:2,lines:[
 {who:'PERPETUA',t:'Shelf four. The grey file. I am sorry, Captain. For the page, I mean.',face:'sad',side:'r',wait:.8},
 {who:'BRISA',t:'Ilo. Please. You read it.',face:'sad',side:'l',cam:'close'},
 {who:'ILO',t:'"Isaura Vantar. Struck. At the wish of her family."',face:'surprised',side:'r',snd:'page',wait:1},
 {who:'BRISA',t:'That is a lie.',face:'angry',side:'l'},
 {who:'ILO',t:'It is signed.',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'BRISA',t:'Read it.',face:'angry',side:'l',cam:'close',wait:.8},
 {who:'ILO',t:'It is your name.',face:'hurt',side:'r',cam:'close',mus:'off',wait:2.4},
 {who:'BRISA',t:'I was seventeen. They said that it was a letter. To say goodbye to her.',face:'hurt',side:'l',cam:'close',wait:1.2},
 {who:'BRISA',t:'I asked if I should read it. They said that it was late.',face:'hurt',side:'l',cam:'close',wait:1.6},
 {who:'TEO',t:'...',face:'sad',side:'r',cam:'close',wait:1.4},
 {who:'BRISA',t:'"When it is finished, you read it first." She said that to me. And I did not read.',face:'hurt',side:'l',cam:'close',mus:'sad',wait:1.8},
 {who:'OTTA',t:'Come here, girl.',face:'sad',side:'r',snd:'coat',wait:2},
 {who:'PERPETUA',t:'I held the paper. I saw that you did not read it. I said nothing.',face:'hurt',side:'r',cam:'close',wait:1.2},
 {who:'PERPETUA',t:'I can write her back in. But it needs one name from her family.',face:'sad',side:'r',wait:.8},
 {who:'BRISA',t:'Give me the pen.',face:'sad',side:'l',cam:'close',wait:.8},
 {who:'BRISA',t:'First I read it. Every word.',face:'proud',side:'l',cam:'close',wait:1.4},
 {who:'BRISA',t:'...',face:'proud',side:'l',cam:'close',snd:'pen',wait:2}]},
{id:'sc_1009d',kind:'scene',when:'after 10-9',place:'office',bg:'office',light:'lamp',music:'tense',order:3,lines:[
 {who:'ILO',t:'There is a second sheet in the file. Her work. "The isles were not always tied."',face:'surprised',side:'r',wait:.6},
 {who:'ILO',t:'"For helms, see page twelve." There is no page twelve.',face:'surprised',side:'r'},
 {who:'TEO',t:'Helms? Like on a ship? Why would an isle have a helm?',face:'surprised',side:'l',wait:.8},
 {who:'PHOEBE',t:'Quiet, please. ... Sorry. I ran. I have never run before.',face:'surprised',side:'r',do:'enters'},
 {who:'PHOEBE',t:'I brought the loan book. Page twelve is on loan.',face:'calm',side:'r'},
 {who:'BRISA',t:'To whom?',face:'surprised',side:'l'},
 {who:'PHOEBE',t:'To a ship. The First Promise. It is forty years late.',face:'calm',side:'r',wait:.8},
 {who:'QUENBY',t:'That was the first one. The one that I waved to.',face:'hurt',side:'r',do:'enters',wait:1.2},
 {who:'TEO',t:'And that ship went into the storm.',face:'sad',side:'l',wait:.8},
 {who:'BRISA',t:'Then ask Nim if his rope is still damp.',face:'proud',side:'l',cam:'close',wait:1.4}]},
{id:'sc_1009e',kind:'scene',when:'after 10-9',place:'backstair',bg:'backstair',light:'night',music:'calm',order:4,lines:[
 {who:'PERPETUA',t:'...eight. Nine. Ten.',face:'sad',side:'l',cam:'place',snd:'crail_steps',wait:1.4},
 {who:'PERPETUA',t:'...',face:'sad',side:'l',cam:'close',wait:1.6},
 {who:'PERPETUA',t:'...',face:'hurt',side:'l',cam:'close',snd:'knock_once',mus:'off',wait:2.2},
 {who:'HOBART',t:'It is open. It was always open.',face:'calm',side:'r',wait:1.4},
 {who:'PERPETUA',t:'I am late.',face:'hurt',side:'l',cam:'close',wait:1},
 {who:'HOBART',t:'Four minutes. That is also not on time.',face:'happy',side:'r',cam:'close',mus:'calm',wait:1.6},
 {who:'PERPETUA',t:'I brought two plates.',face:'sad',side:'l',cam:'close',wait:1.4},
 {who:'HOBART',t:'Come in, Perpetua. Mind the step.',face:'happy',side:'r',cam:'close',wait:2}]}],
tips:{'10-1':'The Examiner counts her steps. When she comes to ten, tap your own feet and stand still. Do not go too near.',
'10-2':'Walk in short steps on the paths between the heaps of names. Tap the name that lifts up.',
'10-3':'When it has your name, the heroes do not hit it by themselves. Tap it. Three hits bring the name back.',
'10-4':'Heroes hit badly through hanging paper. Every skill that hits tears one bundle down.',
'10-5':'Stand at the box that a pipe aims at, with your front to the water. Tap a box to pull it back from the edge.',
'10-6':'Let it stamp first. Then stand so that the hot wax lies between you and the seal. It slides into it and sticks.',
'10-7':'One row of tiles on each roof is a little darker. That one holds. You are safe beside the chimneys.',
'10-8':'Tap a pipe when enemies stand in front of it, then walk out of the red. It burns them, too.',
'10-9':'Walk out of the red line to the side where she stands. She cannot cross it, and then she has nowhere to go.'},
home:[
 {who:'BRISA',if:{done:'10-2',not_done:'10-9'},face:'sad',t:'All those names on the floor. I keep looking at my feet now.'},
 {who:'BRISA',if:{done:'10-9'},face:'calm',t:'I signed it when I was seventeen. Yesterday I signed again. This time I read it first.'},
 {who:'TEO',if:{done:'10-3'},face:'happy',t:'If I ever greet the wrong captain again, hit me with the soup ladle. Otta has offered.'},
 {who:'TEO',if:{done:'10-6'},face:'happy',t:'I have met many office machines. That was the first one that I wanted to pat.'},
 {who:'OTTA',if:{done:'10-5'},face:'proud',t:'The Registrar ate soup. Two plates. He wanted to fill in a form for the second one. I ate the form.'},
 {who:'OTTA',if:{done:'10-9'},face:'sad',t:'Whoever cuts bread like that is not cold inside, love. I knew it on the stairs.'},
 {who:'ILO',if:{done:'10-3'},face:'sad',t:'I read all two hundred and twelve. One of them had my bag before me. I say good morning to him now.'},
 {who:'ILO',if:{done:'10-6'},face:'proud',t:'There is a true seal on my bag. It has whiskers. I would not change it for anything.'},
 {who:'NIM',if:{done:'10-9'},face:'surprised',t:'The rope, Captain. It is damp again. I did not water it. I swear on my hat.'},
 {who:'PIP',if:{done:'10-9'},face:'happy',t:'Brisa cried and laughed at the same time. I wrote it down as "weather, mixed".'}],
journal:[
 {stage:'10-1',who:'HUGO',t:'Hugo.'},
 {stage:'10-2',who:'HUGO',t:'My name is Hugo. I wrote that. Phoebe says that the H is good.'},
 {stage:'10-3',who:'HUGO',t:'I can read a sign now. It says PUSH. I have pulled that door for twenty years.'},
 {stage:'10-4',who:'HUGO',t:'From two to three I read. The word "the" is everywhere. I greet it.'},
 {stage:'10-5',who:'HUGO',t:'Mr. Quenby gave me five beans in an envelope. On it stands: "For Hugo". I read it eleven times.'},
 {stage:'10-6',who:'HUGO',t:'The great seal barked all night. I looked up "seal" in the book. There are two of them! Now I understand.'},
 {stage:'10-7',who:'HUGO',t:'Somebody walked over my roof at six. I wrote "cat" into the report. It is a short word, and I can spell it.'},
 {stage:'10-8',who:'HUGO',t:'Red rain fell from the gallery. I did not close the window in time. I have a red kettle now. I like it better.'},
 {stage:'10-9',who:'HUGO',t:'Today I read a whole page by myself. It was the first page of the big book. At the bottom stands a new name, in red. It has one b.'}]};
/* all chapters in one book */
(function(){var a=window.CH1,b=window.CH10,k;if(!a||a.with10)return;a.with10=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var T=window.HZAPP&&window.HZAPP.tips,q;if(!T){if(++n>600)clearInterval(t);return}clearInterval(t);for(q in b.tips)if(!T[q])T[q]=b.tips[q]},200)}})();
