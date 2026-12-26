/* The story of chapter 11, "Town of Sails", the first of world 3 (Tarpaulin: sixty ships that never sank, tied together under one sail). Same format as ch1.js (all fields: help in ch1.js). Load it AFTER ch1.js to ch10.js: the last lines join it to window.CH1.
   New people: SUVI (6, captain of a toy boat), MOIRA (57, weigher of votes), SELMA (63, evening count), AGDA (81, sailmaker, the last of twelve), ENID (74, one lamp in one window), ESKO (17, tea runner), LORNE (70, grandfather of Suvi, once a steersman).
   Only voices, cut from the figure of the fight: GANGWAY (the plank that is the front door), SPARE (a lifeboat full of joy), CARDS (somebody in a fold of the sail).
   Back: NIM.
   The word of the chapter is "count". Everybody here is counted, every evening, by name. In the book of the Registry the same people are sixty lines with "sunk" behind them.
   Paid back here: Ilo's letters for the sixty ships (chapter 7), the wave of Quenby (chapter 10), the damp rope.
   Planted here for later: Aron, the son of Enid; the ship First Promise behind the masts; "it never learned to let go" (chapter 15); the low half of the town; Esko has never seen a road.
   Nobody says that Isaura could live (rule until 15-9). */
window.CH11={version:1,chapter:'c11',title:'Town of Sails',
names:{SUVI:'Suvi',MOIRA:'Moira',SELMA:'Selma',AGDA:'Agda',ENID:'Enid',ESKO:'Esko',LORNE:'Lorne',GANGWAY:'Old Gangway',SPARE:'The Lifeboat',CARDS:'A voice in the fold'},
scenes:[
/* ================================================================= 11-1 You Are on Our Roof */
{id:'sc_1101a',kind:'scene',when:'before 11-1',place:'canvasroof',bg:'canvasroof',light:'day',music:'calm',lines:[
 {who:'NIM',t:'Sixty ships sank here. I am not looking down. Somebody tell me what is there.',face:'hurt',side:'r'},
 {who:'ILO',t:'There is a lamp. And another lamp.',face:'surprised',side:'l',wait:.7},
 {who:'ILO',t:'And washing.',face:'surprised',side:'l',cam:'place',wait:1.2},
 {who:'NIM',t:'I will land on the white field there. It looks soft.',face:'calm',side:'r',snd:'canvas_land',wait:1},
 {who:'TEO',t:'It is soft. It is very soft. Nim, the ground is moving.',face:'surprised',side:'l'},
 {who:'SUVI',t:'You are standing on our roof.',face:'calm',side:'r',do:'enters',wait:.9},
 {who:'BRISA',t:'Child! Step away from the edge!',face:'surprised',side:'l'},
 {who:'SUVI',t:'Which one?',face:'calm',side:'r',wait:1},
 {who:'TEO',t:'I like her.',face:'happy',side:'l'},
 {who:'SUVI',t:'You woke up the lufflings. Now they all want the wind for themselves.',face:'proud',side:'r'}]},
{id:'b_11_1_start',kind:'bubble',when:'in 11-1 start',sec:3,lines:[
 {who:'SUVI',t:'They are only little sails with feet. But they push very hard.',face:'calm'}]},
{id:'b_11_1_moves',kind:'bubble',when:'in 11-1 the roof moves',sec:2.8,lines:[
 {who:'TEO',t:'Our skills make waves in the floor. Everybody goes up. We, too!',face:'surprised'}]},
{id:'b_11_1_five',kind:'bubble',when:'in 11-1 five in the air',sec:2.4,lines:[
 {who:'OTTA',t:'Five of them in the air! Like pancakes!',face:'happy'}]},
{id:'b_11_1_wind',kind:'bubble',when:'in 11-1 the wind takes them',sec:2.4,lines:[
 {who:'ILO',t:'One wind, and all of them hop to the same side.',face:'surprised'}]},
{id:'b_11_1_quiet',kind:'bubble',when:'in 11-1 quiet',sec:3,lines:[
 {who:'BRISA',t:'A chimney in the middle of a sail. It smells of onions. Somebody is cooking under our feet.',face:'surprised'}]},
{id:'b_11_1_lost',kind:'bubble',when:'in 11-1 lost',sec:2.4,lines:[
 {who:'SUVI',t:'You fell on your bottom. Everybody does that first. Again!',face:'happy'}]},
{id:'sc_1101b',kind:'scene',when:'after 11-1',place:'canvasroof',bg:'canvasroof',light:'day',music:'calm',lines:[
 {who:'MOIRA',t:'Who sent you? The book?',face:'angry',side:'r',do:'enters'},
 {who:'BRISA',t:'Nobody sent us.',face:'calm',side:'l'},
 {who:'MOIRA',t:'The one with the kite has Registry buttons.',face:'angry',side:'r',wait:.7},
 {who:'ILO',t:'I can take them off.',face:'sad',side:'l'},
 {who:'MOIRA',t:'Leave them on, boy. We like to see you coming.',face:'calm',side:'r',wait:.8},
 {who:'OTTA',t:'Is there a kitchen?',face:'happy',side:'l',wait:.8},
 {who:'MOIRA',t:'...',face:'surprised',side:'r'},
 {who:'MOIRA',t:'There are eleven. And here is the bill for the roof.',face:'calm',side:'r',snd:'paper',wait:.7},
 {who:'BRISA',t:'How many people live here?',face:'surprised',side:'l'},
 {who:'MOIRA',t:'That is a question for the evening. First the town must decide if it likes you.',face:'proud',side:'r'}]},
/* ================================================================= 11-2 The Weight of a Vote */
{id:'sc_1102a',kind:'scene',when:'before 11-2',place:'tiltmarket',bg:'tiltmarket',light:'day',music:'calm',lines:[
 {who:'MOIRA',t:'This is the Tilt. The town votes here. With its bottom.',face:'proud',side:'r'},
 {who:'TEO',t:'Pardon?',face:'surprised',side:'l'},
 {who:'MOIRA',t:'Who wants you to stay sits on the left. Who wants you to go sits on the right. I read the pointer.',face:'calm',side:'r'},
 {who:'OTTA',t:'Then heavy people are worth more.',face:'surprised',side:'l'},
 {who:'MOIRA',t:'Heavy people are very popular here. Before a vote everybody eats.',face:'happy',side:'r',wait:.7},
 {who:'OTTA',t:'I love this town.',face:'happy',side:'l'},
 {who:'MOIRA',t:'A guest must keep the beam level while we vote. One minute. Nobody has fallen off this year.',face:'calm',side:'r'},
 {who:'ILO',t:'Has anybody tried this year?',face:'surprised',side:'l'},
 {who:'MOIRA',t:'No.',face:'calm',side:'r',wait:1}]},
{id:'b_11_2_start',kind:'bubble',when:'in 11-2 start',sec:3.2,lines:[
 {who:'MOIRA',t:'The beam sinks where most feet stand. When it sinks, walk to the high side.',face:'calm'}]},
{id:'b_11_2_beam',kind:'bubble',when:'in 11-2 the beam',sec:2.4,lines:[
 {who:'BRISA',t:'It tips! To the other side!',face:'surprised'}]},
{id:'b_11_2_steep',kind:'bubble',when:'in 11-2 the beam is steep',sec:2.4,lines:[
 {who:'MOIRA',t:'Too steep! Go up, guests, or you go down!',face:'surprised'}]},
{id:'b_11_2_half',kind:'bubble',when:'in 11-2 half the votes',sec:2.4,lines:[
 {who:'MOIRA',t:'Half of the town has voted. The other half is still eating.',face:'calm'}]},
{id:'b_11_2_hull',kind:'bubble',when:'in 11-2 the hull is hard',sec:3,lines:[
 {who:'BRISA',t:'That hull is hard. Turn its oar with our front, then it falls on its back.',face:'calm'}]},
{id:'b_11_2_back',kind:'bubble',when:'in 11-2 it lies on its back',sec:2.2,lines:[
 {who:'TEO',t:'Like a turtle! Now it is soft. Now!',face:'happy'}]},
{id:'b_11_2_slides',kind:'bubble',when:'in 11-2 one slides off',sec:2.4,lines:[
 {who:'OTTA',t:'And away it slides. Mind your heads down there!',face:'happy'}]},
{id:'b_11_2_voted',kind:'bubble',when:'in 11-2 the town has voted',sec:2.4,lines:[
 {who:'MOIRA',t:'Finished! Everybody sit still. I read the pointer.',face:'proud'}]},
{id:'b_11_2_quiet',kind:'bubble',when:'in 11-2 quiet',sec:3,lines:[
 {who:'ILO',t:'A box for letters about the vote. Somebody has put a biscuit into it. That is a clear opinion.',face:'happy'}]},
{id:'b_11_2_lost',kind:'bubble',when:'in 11-2 lost',sec:2.4,lines:[
 {who:'MOIRA',t:'That was the low side. We begin again. The town is not in a hurry.',face:'calm'}]},
{id:'sc_1102b',kind:'scene',when:'after 11-2',place:'tiltmarket',bg:'tiltmarket',light:'day',music:'calm',lines:[
 {who:'MOIRA',t:'The town has decided. You may stay until Thursday.',face:'proud',side:'r'},
 {who:'TEO',t:'What day is today?',face:'calm',side:'l'},
 {who:'MOIRA',t:'Wednesday.',face:'calm',side:'r',wait:1},
 {who:'SUVI',t:'My boat is broken. Her name is Not a Toy.',face:'sad',side:'r',do:'enters',wait:.8},
 {who:'TEO',t:'One mast, snapped. Hold this. Do not breathe on it.',face:'calm',side:'l',snd:'small_tools'},
 {who:'SUVI',t:'...',face:'surprised',side:'r',cam:'close',wait:1.2},
 {who:'TEO',t:'There. Back as it was.',face:'happy',side:'l'},
 {who:'SUVI',t:'Can you put everything back?',face:'surprised',side:'r',cam:'close',wait:.8},
 {who:'TEO',t:'If I have all the parts.',face:'calm',side:'l',wait:.8},
 {who:'SUVI',t:'Good. I will find you more broken things.',face:'proud',side:'r'}]},
/* ================================================================= 11-3 Shoes, Please */
{id:'sc_1103a',kind:'scene',when:'before 11-3',place:'gangway',bg:'gangway',light:'day',music:'calm',lines:[
 {who:'MOIRA',t:'You came in through the roof. That does not count. Guests come in through the front door.',face:'proud',side:'r'},
 {who:'BRISA',t:'I see no door. I see a plank with a doormat.',face:'surprised',side:'l'},
 {who:'MOIRA',t:'That is the door. Forty years ago each of us walked over it. Wet, and in the dark. It did not bend once.',face:'calm',side:'r',wait:.8},
 {who:'MOIRA',t:'Since then it is a little proud.',face:'calm',side:'r'},
 {who:'GANGWAY',t:'Halt! Who arrives?',face:'calm',side:'r',do:'enters',snd:'plank_creak',wait:.8},
 {who:'BRISA',t:'Brisa Vantar. Captain. And friends.',face:'calm',side:'l'},
 {who:'GANGWAY',t:'I do not ask for names. I look at SHOES.',face:'angry',side:'r',cam:'close',wait:.8},
 {who:'GANGWAY',t:'...',face:'surprised',side:'r',cam:'close',wait:1.2},
 {who:'GANGWAY',t:'Mud.',face:'hurt',side:'r',cam:'close',mus:'tense',wait:1}]},
{id:'b_11_3_start',kind:'bubble',when:'in 11-3 shoes please',sec:3.2,lines:[
 {who:'ILO',t:'Watch the brass knob. It leans to the side that tips next. Walk to the other side.',face:'calm'}]},
{id:'b_11_3_after',kind:'bubble',when:'in 11-3 after you',sec:2.2,lines:[
 {who:'GANGWAY',t:'After YOU!',face:'angry'}]},
{id:'b_11_3_stay',kind:'bubble',when:'in 11-3 they stay on it',sec:2.2,lines:[
 {who:'BRISA',t:'We are still here. Good morning.',face:'proud'}]},
{id:'b_11_3_flat',kind:'bubble',when:'in 11-3 the knob lies flat',sec:2.6,lines:[
 {who:'TEO',t:'The knob lies flat! Now it cannot see our shoes. Go!',face:'happy'}]},
{id:'b_11_3_boots',kind:'bubble',when:'in 11-3 those boots',sec:2.6,lines:[
 {who:'GANGWAY',t:'Those BOOTS! In forty years I have not seen such boots!',face:'angry'}]},
{id:'b_11_3_mat',kind:'bubble',when:'in 11-3 the doormat',sec:2.2,lines:[
 {who:'GANGWAY',t:'Wipe! Your! Feet!',face:'angry'}]},
{id:'b_11_3_off',kind:'bubble',when:'in 11-3 off the plank',sec:2.6,lines:[
 {who:'OTTA',t:'I slid like butter in a pan. Look at the knob, loves. It tells us the side.',face:'surprised'}]},
{id:'b_11_3_quiet',kind:'bubble',when:'in 11-3 quiet',sec:3,lines:[
 {who:'OTTA',t:'Boots in all sizes, and every pair is tied to a nail. Even the shoes are careful here.',face:'calm'}]},
{id:'b_11_3_lost',kind:'bubble',when:'in 11-3 lost',sec:2.4,lines:[
 {who:'GANGWAY',t:'The next guest, please.',face:'proud'}]},
{id:'sc_1103b',kind:'scene',when:'after 11-3',place:'gangway',bg:'gangway',light:'day',music:'calm',lines:[
 {who:'GANGWAY',t:'...',face:'hurt',side:'r',cam:'close',wait:1.2},
 {who:'OTTA',t:'Wait. Ilo, love, give me your handkerchief.',face:'calm',side:'l'},
 {who:'BRISA',t:'Otta, what are you doing?',face:'surprised',side:'l'},
 {who:'OTTA',t:'I polish a door knob. It worked all night when they were wet and cold. When did somebody last say thank you?',face:'calm',side:'l',snd:'polish',wait:1},
 {who:'GANGWAY',t:'...',face:'surprised',side:'r',cam:'close',wait:1.4},
 {who:'GANGWAY',t:'Mrs. Otta Bergan. Soft shoes. Very clean. I ANNOUNCE her.',face:'happy',side:'r',cam:'close',snd:'announce',wait:1},
 {who:'BRISA',t:'And me?',face:'happy',side:'l'},
 {who:'GANGWAY',t:'I have not seen you.',face:'calm',side:'r',wait:1}]},
/* ================================================================= 11-4 Lamp Lane */
{id:'sc_1104a',kind:'scene',when:'before 11-4',place:'lamplane',bg:'lamplane',light:'evening',music:'calm',lines:[
 {who:'ESKO',t:'Tea! Tea! Mind your heads! ... Oh. Guests.',face:'surprised',side:'r',do:'enters'},
 {who:'ESKO',t:'You want to go to the count? Then you must go through Lamp Lane. Good luck. I take the rope.',face:'happy',side:'r'},
 {who:'TEO',t:'He ran away over a washing line. With nine cups.',face:'surprised',side:'l',wait:.8},
 {who:'ILO',t:'There are forty lamps here. And those things sit in the light and grow strong.',face:'calm',side:'r'},
 {who:'BRISA',t:'Then we close some lamps.',face:'calm',side:'l'},
 {who:'ILO',t:'There is somebody at the last window. She is knitting. Not her lamp, please.',face:'sad',side:'r',cam:'place',wait:1}]},
{id:'b_11_4_start',kind:'bubble',when:'in 11-4 too much light',sec:3.2,lines:[
 {who:'ILO',t:'In the light they are stronger. Tap a lamp with shutters. We run there and close it.',face:'calm'}]},
{id:'b_11_4_strict',kind:'bubble',when:'in 11-4 a strict lamp',sec:2.6,lines:[
 {who:'TEO',t:'That lantern makes its friends strong. The lantern first!',face:'surprised'}]},
{id:'b_11_4_one',kind:'bubble',when:'in 11-4 lamp 1',sec:2.2,lines:[
 {who:'ILO',t:'One is dark. Sorry, whoever lives there.',face:'calm'}]},
{id:'b_11_4_dark',kind:'bubble',when:'in 11-4 dark enough',sec:2.4,lines:[
 {who:'BRISA',t:'Dark enough. Quietly now.',face:'proud'}]},
{id:'b_11_4_not',kind:'bubble',when:'in 11-4 not that lamp',sec:2.6,lines:[
 {who:'ILO',t:'Stop! Not that one! Somebody waits beside it!',face:'surprised'}]},
{id:'b_11_4_first',kind:'bubble',when:'in 11-4 close the lamp first',sec:2.4,lines:[
 {who:'BRISA',t:'There is still a lamp here. Close it, then we go on.',face:'calm'}]},
{id:'b_11_4_quiet',kind:'bubble',when:'in 11-4 quiet',sec:3,lines:[
 {who:'OTTA',t:'A table in the street, and the tea is hot. Nobody sits here. Somebody only thought that we could come.',face:'happy'}]},
{id:'b_11_4_lost',kind:'bubble',when:'in 11-4 lost',sec:2.4,lines:[
 {who:'ENID',t:'Sit down for a minute, dears. The lane is not going anywhere.',face:'calm'}]},
{id:'sc_1104b',kind:'scene',when:'after 11-4',place:'lamplane',bg:'lamplane',light:'evening',music:'calm',lines:[
 {who:'ENID',t:'You left mine on. That is kind. Milk or mint?',face:'happy',side:'r'},
 {who:'OTTA',t:'Mint. You knew that we were coming?',face:'surprised',side:'l'},
 {who:'ENID',t:'I put the kettle on at every step that I do not know.',face:'calm',side:'r',wait:.8},
 {who:'ILO',t:'Why must this lamp stay on, Mrs. ...?',face:'calm',side:'l'},
 {who:'ENID',t:'Enid. My Aron took a small boat. He wanted to see if the rest of the world is still there.',face:'calm',side:'r',cam:'close'},
 {who:'ENID',t:'He said that he would be home for supper.',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'TEO',t:'When was that?',face:'sad',side:'l'},
 {who:'ENID',t:'Twelve years ago. All windows look the same in the cloud, you see. So one of them must have a lamp.',face:'calm',side:'r',cam:'close',wait:1.6},
 {who:'ILO',t:'I carry post. If I meet him, I will tell him that the kettle is on.',face:'proud',side:'l',cam:'close',wait:1},
 {who:'ENID',t:'Do that, dear. Now drink. It gets cold.',face:'happy',side:'r',snd:'tea',wait:1}]},
/* ================================================================= 11-5 Esko's Tray */
{id:'sc_1105a',kind:'scene',when:'before 11-5',place:'cupdeck',bg:'cupdeck',light:'evening',music:'calm',lines:[
 {who:'ESKO',t:'...',face:'hurt',side:'r',cam:'close',wait:1},
 {who:'BRISA',t:'Where are your cups?',face:'surprised',side:'l'},
 {who:'ESKO',t:'I have never spilled. Not since I was twelve. I only wanted to show the captain a trick.',face:'sad',side:'r'},
 {who:'ESKO',t:'Now there are eight cups up there on the slope. And the low side has no wall.',face:'hurt',side:'r'},
 {who:'TEO',t:'Why does the low side have no wall?',face:'surprised',side:'l'},
 {who:'ESKO',t:'Because of the view!',face:'surprised',side:'r',wait:.9},
 {who:'ESKO',t:'I bet a free tea that you cannot catch them.',face:'happy',side:'r'},
 {who:'OTTA',t:'With a biscuit?',face:'happy',side:'l'},
 {who:'ESKO',t:'...With a biscuit.',face:'proud',side:'r'}]},
{id:'b_11_5_start',kind:'bubble',when:'in 11-5 cups',sec:3,lines:[
 {who:'ESKO',t:'Tap a cup, then you run in front of it. In front of it! Not behind it!',face:'surprised'}]},
{id:'b_11_5_rolls',kind:'bubble',when:'in 11-5 a cup rolls',sec:2.2,lines:[
 {who:'ESKO',t:'There! There goes one!',face:'surprised'}]},
{id:'b_11_5_one',kind:'bubble',when:'in 11-5 cup 1',sec:2.4,lines:[
 {who:'ESKO',t:'Caught! That was luck. I bet two teas.',face:'happy'}]},
{id:'b_11_5_five',kind:'bubble',when:'in 11-5 cup 5',sec:2.4,lines:[
 {who:'ESKO',t:'Five! I stop betting now.',face:'surprised'}]},
{id:'b_11_5_gone',kind:'bubble',when:'in 11-5 a cup is gone',sec:2.6,lines:[
 {who:'ESKO',t:'Goodbye, cup. ... We tell Moira that it was a bird.',face:'sad'}]},
{id:'b_11_5_wet',kind:'bubble',when:'in 11-5 a puddle',sec:2.8,lines:[
 {who:'BRISA',t:'These little clouds cry when we hit them. Then the deck is wet, and the cups go faster.',face:'surprised'}]},
{id:'b_11_5_quiet',kind:'bubble',when:'in 11-5 quiet',sec:3,lines:[
 {who:'TEO',t:'The kettle hangs on a chain. The whole town swings, and the kettle stands still. That is clever.',face:'happy'}]},
{id:'b_11_5_lost',kind:'bubble',when:'in 11-5 lost',sec:2.4,lines:[
 {who:'ESKO',t:'Do not worry. I have more cups. I borrow them from Moira.',face:'calm'}]},
{id:'sc_1105b',kind:'scene',when:'after 11-5',place:'cupdeck',bg:'cupdeck',light:'evening',music:'calm',lines:[
 {who:'ESKO',t:'One tea. One biscuit. I pay my debts.',face:'proud',side:'r',snd:'cup_down'},
 {who:'OTTA',t:'This tea is mostly saucer.',face:'calm',side:'l',wait:.9},
 {who:'ESKO',t:'Captain. Is it true that there are roads? A floor that does not answer when you step on it?',face:'surprised',side:'r',wait:.6},
 {who:'BRISA',t:'It is true. You put your foot down, and nothing happens.',face:'calm',side:'l'},
 {who:'ESKO',t:'Nothing! And one can just run? For how long?',face:'surprised',side:'r',cam:'close'},
 {who:'BRISA',t:'Until you are tired. Then the road is still there.',face:'happy',side:'l',wait:1},
 {who:'ESKO',t:'...',face:'happy',side:'r',cam:'close',wait:1.4},
 {who:'ESKO',t:'I bet that is not true.',face:'happy',side:'r',cam:'close',wait:.8}]},
/* ================================================================= 11-6 The Sixty-First Ship */
{id:'sc_1106a',kind:'scene',when:'before 11-6',place:'gangway',bg:'gangway',light:'evening',music:'calm',lines:[
 {who:'SUVI',t:'Here the small boats sleep. Do not sit down. Do not sneeze. And never, never look sad.',face:'proud',side:'r'},
 {who:'TEO',t:'What happens when I look sad?',face:'sad',side:'l'},
 {who:'SUVI',t:'Then she comes.',face:'calm',side:'r',wait:1},
 {who:'SPARE',t:'SOMEBODY IS IN DANGER!',face:'happy',side:'r',do:'enters',snd:'boat_horn',wait:.8},
 {who:'BRISA',t:'Nobody is in danger!',face:'surprised',side:'l'},
 {who:'SPARE',t:'That is what they all say! The man at the wedding said it, too!',face:'happy',side:'r',cam:'close'},
 {who:'SUVI',t:'It was his own wedding. He was very wet.',face:'calm',side:'r',mus:'tense',wait:.8}]},
{id:'b_11_6_start',kind:'bubble',when:'in 11-6 the lifeboat',sec:3,lines:[
 {who:'SPARE',t:'Stay calm! I am here! You are all doing very well!',face:'happy'}]},
{id:'b_11_6_sees',kind:'bubble',when:'in 11-6 she sees somebody',sec:2.4,lines:[
 {who:'SPARE',t:'I see you! I have you! Do not move!',face:'happy'}]},
{id:'b_11_6_taken',kind:'bubble',when:'in 11-6 rescued',sec:3,lines:[
 {who:'OTTA',t:'She has put one of us into a corner. Walk there and bring the poor thing back.',face:'surprised'}]},
{id:'b_11_6_back',kind:'bubble',when:'in 11-6 the hero is back',sec:2.4,lines:[
 {who:'OTTA',t:'There you are again. And with a blanket, too.',face:'happy'}]},
{id:'b_11_6_real',kind:'bubble',when:'in 11-6 a real emergency',sec:2.6,lines:[
 {who:'SPARE',t:'This is a REAL EMERGENCY! I have waited forty years for you!',face:'happy'}]},
{id:'b_11_6_bucket',kind:'bubble',when:'in 11-6 a bucket',sec:2.6,lines:[
 {who:'SPARE',t:'Saved! ... You are very quiet. Are you a bucket?',face:'surprised'}]},
{id:'b_11_6_again',kind:'bubble',when:'in 11-6 rescued again',sec:2.4,lines:[
 {who:'SPARE',t:'You again? You must be more careful!',face:'happy'}]},
{id:'b_11_6_quiet',kind:'bubble',when:'in 11-6 quiet',sec:3,lines:[
 {who:'TEO',t:'Lifebelts, all of them new. Nobody has ever used one. She polishes them, look.',face:'sad'}]},
{id:'b_11_6_lost',kind:'bubble',when:'in 11-6 lost',sec:2.4,lines:[
 {who:'SPARE',t:'All saved! What a good day!',face:'happy'}]},
{id:'sc_1106b',kind:'scene',when:'after 11-6',place:'gangway',bg:'gangway',light:'evening',music:'calm',order:1,lines:[
 {who:'SPARE',t:'You do not want to be saved?',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'ILO',t:'There is something on her side, under the red stripe. "Boat of the First Promise". And below it: "Spare".',face:'surprised',side:'l'},
 {who:'ILO',t:'She was the lifeboat. In the storm nobody needed her. They tied up sixty ships, they counted sixty ships, and they went to bed.',face:'sad',side:'l',wait:1},
 {who:'SPARE',t:'I was behind the big one. I said something. It was very windy.',face:'sad',side:'r',cam:'close',wait:1.4},
 {who:'SUVI',t:'Sixty-one.',face:'proud',side:'r',wait:.8},
 {who:'SPARE',t:'...Pardon?',face:'surprised',side:'r',cam:'close',wait:.8},
 {who:'SUVI',t:'I can count. There are sixty-one ships here. I tell Selma.',face:'proud',side:'r',cam:'close',wait:1},
 {who:'SPARE',t:'SIXTY-ONE!',face:'happy',side:'r',cam:'close',snd:'boat_horn',wait:1.2}]},
{id:'sc_1106c',kind:'scene',when:'after 11-6',place:'tiltmarket',bg:'tiltmarket',light:'evening',music:'calm',order:2,lines:[
 {who:'SELMA',t:'EVENING COUNT! LOW DECKS FIRST!',face:'proud',side:'r',do:'enters',snd:'count_bell',wait:.8},
 {who:'BRISA',t:'What are they doing?',face:'surprised',side:'l'},
 {who:'AGDA',t:'Everybody shouts. Then we know who fell.',face:'calm',side:'r',do:'enters',snd:'voices',wait:1.2},
 {who:'TEO',t:'All of them? Every evening?',face:'surprised',side:'l'},
 {who:'AGDA',t:'In the first winter a man fell in the night. Nobody noticed until breakfast. It was her husband.',face:'calm',side:'r',cam:'close',wait:1.4},
 {who:'SELMA',t:'Five hundred and ninety-nine. And the cat.',face:'calm',side:'r',wait:1},
 {who:'SELMA',t:'That is twelve too few.',face:'hurt',side:'r',cam:'close',mus:'off',wait:1.6},
 {who:'SUVI',t:'Grandpa did not shout.',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'BRISA',t:'Did they fall?',face:'sad',side:'l'},
 {who:'AGDA',t:'No. It is the sail. It takes people. It means well.',face:'calm',side:'r',mus:'tense',wait:1}]},
/* ================================================================= 11-7 Agda Goes to Work */
{id:'sc_1107a',kind:'scene',when:'before 11-7',place:'boom',bg:'boom',light:'morning',music:'calm',lines:[
 {who:'AGDA',t:'Twelve of us sewed that sail. Nine nights, one lamp. The others are gone now.',face:'calm',side:'r'},
 {who:'AGDA',t:'Every morning I walk to its corner and tell it the news. Today I tell it to open its hands.',face:'proud',side:'r',wait:.8},
 {who:'BRISA',t:'You walk over THAT? It is a beam. Over a cloud.',face:'surprised',side:'l'},
 {who:'AGDA',t:'It is as wide as a bench.',face:'calm',side:'r',wait:.6},
 {who:'ILO',t:'We can go first and clear the way, Mrs. Selvage. You wait here until...',face:'calm',side:'l'},
 {who:'AGDA',t:'I am eighty-one, boy.',face:'angry',side:'r',cam:'close',wait:.8},
 {who:'AGDA',t:'I do not wait.',face:'proud',side:'r',cam:'close',wait:.8}]},
{id:'b_11_7_start',kind:'bubble',when:'in 11-7 agda goes first',sec:3,lines:[
 {who:'BRISA',t:'She is already walking! Clear the beam in front of her!',face:'surprised'}]},
{id:'b_11_7_needle',kind:'bubble',when:'in 11-7 she has a needle',sec:2.4,lines:[
 {who:'OTTA',t:'She pokes them with the needle! I want to be like her.',face:'happy'}]},
{id:'b_11_7_well',kind:'bubble',when:'in 11-7 well',sec:2.4,lines:[
 {who:'AGDA',t:'Well?',face:'angry'}]},
{id:'b_11_7_well2',kind:'bubble',when:'in 11-7 well again',sec:2.4,lines:[
 {who:'AGDA',t:'My sister was slower. And she had only one leg.',face:'calm'}]},
{id:'b_11_7_to',kind:'bubble',when:'in 11-7 to the corner',sec:2.4,lines:[
 {who:'AGDA',t:'There it is. Walk with me.',face:'calm'}]},
{id:'b_11_7_at',kind:'bubble',when:'in 11-7 at the corner',sec:2.8,lines:[
 {who:'AGDA',t:'Hold this rope. Not that one. Now be quiet. I am talking to it.',face:'calm'}]},
{id:'b_11_7_quiet',kind:'bubble',when:'in 11-7 quiet',sec:3,lines:[
 {who:'OTTA',t:'A thimble with twelve names in it. Eleven of them are nearly rubbed away.',face:'sad'}]},
{id:'b_11_7_lost',kind:'bubble',when:'in 11-7 lost',sec:2.4,lines:[
 {who:'AGDA',t:'Then we go tomorrow. At the same time. You carry the bag.',face:'calm'}]},
{id:'sc_1107b',kind:'scene',when:'after 11-7',place:'boom',bg:'boom',light:'morning',music:'calm',lines:[
 {who:'AGDA',t:'Good morning, you old rag. The soup was thin. Moira has guests. They have terrible shoes.',face:'calm',side:'r',wait:.8},
 {who:'TEO',t:'It moved. The sail moved.',face:'surprised',side:'l',snd:'sail_breath',wait:1.2},
 {who:'AGDA',t:'It listens. Forty years ago a boy slipped from a yard in the dark, and it caught him. Nobody had told it to.',face:'calm',side:'r',cam:'close'},
 {who:'AGDA',t:'We cheered. We patted it for a week. Since that night it listens for everybody who falls.',face:'happy',side:'r',cam:'close',wait:1},
 {who:'BRISA',t:'And here everybody stands near an edge.',face:'calm',side:'l'},
 {who:'AGDA',t:'It can catch. It can hold. There is only one thing that we never taught it.',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'ILO',t:'What?',face:'calm',side:'l',wait:.6},
 {who:'AGDA',t:'To let go.',face:'sad',side:'r',cam:'close',wait:2}]},
/* ================================================================= 11-8 Twelve Too Few */
{id:'sc_1108a',kind:'scene',when:'before 11-8',place:'sailfold',bg:'sailfold',light:'day',music:'calm',lines:[
 {who:'TEO',t:'We are inside a sail. The walls breathe. It is warm. I do not like that I like it.',face:'surprised',side:'l'},
 {who:'ILO',t:'Quiet. Do you hear that?',face:'calm',side:'r',wait:.8},
 {who:'CARDS',t:'...and I have three kings.',face:'happy',side:'r',snd:'cards',wait:1},
 {who:'OTTA',t:'They are playing cards.',face:'surprised',side:'l'},
 {who:'BRISA',t:'Hello? We come to let you out!',face:'calm',side:'l'},
 {who:'CARDS',t:'Is it urgent?',face:'calm',side:'r',wait:1.2}]},
{id:'b_11_8_start',kind:'bubble',when:'in 11-8 the sail breathes',sec:3.2,lines:[
 {who:'ILO',t:'It breathes in, and the folds are tight. It breathes out, and they are loose. Then we pull.',face:'calm'}]},
{id:'b_11_8_out',kind:'bubble',when:'in 11-8 now it breathes out',sec:2.2,lines:[
 {who:'BRISA',t:'Out! Pull now!',face:'proud'}]},
{id:'b_11_8_one',kind:'bubble',when:'in 11-8 fold 1',sec:2.4,lines:[
 {who:'CARDS',t:'Oh. Daylight. Is it still Tuesday?',face:'surprised'}]},
{id:'b_11_8_round',kind:'bubble',when:'in 11-8 after this round',sec:2.6,lines:[
 {who:'CARDS',t:'Please come back after this round! I have a very good hand!',face:'happy'}]},
{id:'b_11_8_again',kind:'bubble',when:'in 11-8 it closes again',sec:2.4,lines:[
 {who:'TEO',t:'Shut again. We must stand there before it breathes out.',face:'calm'}]},
{id:'b_11_8_five',kind:'bubble',when:'in 11-8 fold 5',sec:2.2,lines:[
 {who:'OTTA',t:'One more. Hold the soup, we are coming!',face:'happy'}]},
{id:'b_11_8_quiet',kind:'bubble',when:'in 11-8 quiet',sec:3,lines:[
 {who:'OTTA',t:'A card table on a box. The kings have no faces any more. How often does one play this?',face:'surprised'}]},
{id:'b_11_8_lost',kind:'bubble',when:'in 11-8 lost',sec:2.4,lines:[
 {who:'CARDS',t:'Do you want to sit down? We need a fourth.',face:'happy'}]},
{id:'sc_1108b',kind:'scene',when:'after 11-8',place:'sailfold',bg:'sailfold',light:'day',music:'calm',lines:[
 {who:'SUVI',t:'GRANDPA!',face:'happy',side:'r',do:'enters',wait:.8},
 {who:'LORNE',t:'Suvi. I only wanted to fetch my hat. Then something soft came down.',face:'happy',side:'r',do:'enters'},
 {who:'SUVI',t:'You did not shout. At the count. You did not shout.',face:'hurt',side:'r',cam:'close',wait:1},
 {who:'LORNE',t:'I did shout. In there it sounds like a pillow.',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'ILO',t:'Ten, eleven, twelve. All are here.',face:'proud',side:'l'},
 {who:'LORNE',t:'It put a fold under my back. It knew the bad side. Forty years ago I steered a ship, miss. No crew was ever so careful with me.',face:'calm',side:'r',wait:1},
 {who:'TEO',t:'Something is wrong. The light is going.',face:'surprised',side:'l',snd:'sail_breath',mus:'tense',wait:1},
 {who:'BRISA',t:'It has noticed.',face:'calm',side:'l',cam:'close',wait:.8},
 {who:'LORNE',t:'Twelve of its people stand outside in the wind. It thinks that all of us are falling.',face:'hurt',side:'r',cam:'close',wait:1.2}]},
/* ================================================================= 11-9 The Mainsail */
{id:'sc_1109a',kind:'scene',when:'before 11-9',place:'maindeck',bg:'maindeck',light:'evening',music:'tense',lines:[
 {who:'SELMA',t:'EVERYBODY INSIDE! IT IS CATCHING! IT HAS THE BAKER! IT HAS THE CAT!',face:'surprised',side:'r',snd:'count_bell'},
 {who:'AGDA',t:'It is afraid. When it is afraid, it catches everything.',face:'sad',side:'r'},
 {who:'BRISA',t:'How do we stop it?',face:'calm',side:'l'},
 {who:'AGDA',t:'You do not stop it. You stand firm, so that it sees that you do not fall.',face:'calm',side:'r',cam:'close',wait:1},
 {who:'AGDA',t:'Look at the washing. It blows to the corner where the gust begins. Turn your front to that corner.',face:'calm',side:'r'},
 {who:'OTTA',t:'And if we do not?',face:'surprised',side:'l'},
 {who:'AGDA',t:'Then it is very soft in there. And you can play cards.',face:'calm',side:'r',mus:'boss',wait:1}]},
{id:'b_11_9_start',kind:'bubble',when:'in 11-9 hush',sec:2.8,lines:[
 {who:'AGDA',t:'Hush, hush. Nobody falls. Look, they stand on their own feet.',face:'calm'}]},
{id:'b_11_9_washing',kind:'bubble',when:'in 11-9 the washing blows',sec:2.8,lines:[
 {who:'AGDA',t:'The washing points to the corner! Front to that corner!',face:'surprised'}]},
{id:'b_11_9_firm',kind:'bubble',when:'in 11-9 firm',sec:2.4,lines:[
 {who:'BRISA',t:'We stand! Do you see that? We stand!',face:'proud'}]},
{id:'b_11_9_carried',kind:'bubble',when:'in 11-9 carried',sec:2.6,lines:[
 {who:'OTTA',t:'It carried us like a tray! Front to the wind, loves!',face:'surprised'}]},
{id:'b_11_9_open',kind:'bubble',when:'in 11-9 the stitches are open',sec:2.6,lines:[
 {who:'AGDA',t:'It hangs low. Now you can reach the stitches!',face:'calm'}]},
{id:'b_11_9_fold',kind:'bubble',when:'in 11-9 a fold comes down',sec:2.4,lines:[
 {who:'ILO',t:'A fold comes down! Out from under it!',face:'surprised'}]},
{id:'b_11_9_inside',kind:'bubble',when:'in 11-9 inside the fold',sec:2.8,lines:[
 {who:'TEO',t:'They are inside! Stand at the fold, then we cut the seam!',face:'surprised'}]},
{id:'b_11_9_one',kind:'bubble',when:'in 11-9 one is inside',sec:2.8,lines:[
 {who:'TEO',t:'One of us is inside! Stand at the fold, then we cut the seam!',face:'surprised'}]},
{id:'b_11_9_cut',kind:'bubble',when:'in 11-9 the seam is cut',sec:2.2,lines:[
 {who:'OTTA',t:'Out you come. Did you see the cat?',face:'happy'}]},
{id:'b_11_9_many',kind:'bubble',when:'in 11-9 so many',sec:2.6,lines:[
 {who:'AGDA',t:'So many feet on one deck. It cannot watch all of them. That is why it shakes.',face:'sad'}]},
{id:'b_11_9_wave',kind:'bubble',when:'in 11-9 a wave from the middle',sec:2.6,lines:[
 {who:'BRISA',t:'A wave! Front to the middle, or stand in the middle!',face:'surprised'}]},
{id:'b_11_9_parts',kind:'bubble',when:'in 11-9 the wave parts',sec:2.2,lines:[
 {who:'ILO',t:'Like water at a bow!',face:'happy'}]},
{id:'b_11_9_falling',kind:'bubble',when:'in 11-9 who is falling',sec:2.8,lines:[
 {who:'AGDA',t:'Nobody is falling, you old rag! Nobody! It does not hear me!',face:'hurt'}]},
{id:'b_11_9_all',kind:'bubble',when:'in 11-9 all of you',sec:2.6,lines:[
 {who:'SELMA',t:'IT WANTS ALL OF YOU AT ONCE! RUN TO THE EDGE!',face:'surprised'}]},
{id:'b_11_9_four',kind:'bubble',when:'in 11-9 four gusts',sec:2.4,lines:[
 {who:'BRISA',t:'Four gusts. And we still stand. Look at us!',face:'proud'}]},
{id:'b_11_9_lost',kind:'bubble',when:'in 11-9 lost',sec:2.6,lines:[
 {who:'CARDS',t:'Ah, new people! Do you know "Three Kings"?',face:'happy'}]},
{id:'sc_1109b',kind:'scene',when:'after 11-9',place:'maindeck',bg:'maindeck',light:'evening',music:'sad',order:1,lines:[
 {who:'AGDA',t:'It does not hit any more. It only holds on. It still thinks that somebody falls.',face:'sad',side:'r',wait:1},
 {who:'SELMA',t:'Then we tell it.',face:'calm',side:'r',cam:'close',wait:.8},
 {who:'SELMA',t:'EVENING COUNT!',face:'proud',side:'r',snd:'count_bell',mus:'off',wait:1.4},
 {who:'SUVI',t:'Suvi Oake! Here!',face:'proud',side:'r',wait:.6},
 {who:'LORNE',t:'Lorne Oake. Here.',face:'calm',side:'r',wait:.6},
 {who:'ESKO',t:'Esko Trivet! Here! All cups are here, too!',face:'happy',side:'r',wait:.6},
 {who:'ENID',t:'Enid Lowmoor. Here, dear.',face:'calm',side:'r',wait:.8},
 {who:'ILO',t:'They all call. From every deck. One after the other.',face:'surprised',side:'l',snd:'voices',cam:'place',mus:'calm',wait:2},
 {who:'SELMA',t:'Six hundred and eleven. And the cat.',face:'calm',side:'r',cam:'close',wait:1.2},
 {who:'SELMA',t:'Nobody is missing. Do you hear, up there? Nobody falls.',face:'happy',side:'r',cam:'close',wait:1.6},
 {who:'TEO',t:'The folds. They are opening. All of them.',face:'surprised',side:'l',snd:'sail_breath',wait:1.6},
 {who:'AGDA',t:'There. There, my big one. Now you may sleep.',face:'happy',side:'r',cam:'close',wait:1.8}]},
{id:'sc_1109c',kind:'scene',when:'after 11-9',place:'maindeck',bg:'maindeck',light:'night',music:'sad',order:2,lines:[
 {who:'ILO',t:'I counted the patches in the sail. Sixty different sails.',face:'calm',side:'l',wait:.8},
 {who:'ILO',t:'The sixty ships. You never sank.',face:'surprised',side:'l',cam:'close',wait:1.2},
 {who:'MOIRA',t:'Who says that we sank?',face:'surprised',side:'r'},
 {who:'ILO',t:'A book.',face:'sad',side:'l',cam:'close',wait:1.2},
 {who:'MOIRA',t:'We are late. Forty years late. That is another thing.',face:'calm',side:'r',wait:1},
 {who:'ILO',t:'Then I have a bag here. It is post.',face:'calm',side:'l',cam:'close',wait:.8},
 {who:'ILO',t:'It is all for you.',face:'sad',side:'l',cam:'close',wait:2},
 {who:'MOIRA',t:'...',face:'hurt',side:'r',cam:'close',mus:'off',wait:2.2},
 {who:'LORNE',t:'This one has my name on it. That is the hand of my mother.',face:'hurt',side:'r',cam:'close',snd:'paper',wait:2},
 {who:'OTTA',t:'Sit down, everybody. I put the big pot on. It will be a long night.',face:'calm',side:'l',mus:'calm',wait:1.4}]},
{id:'sc_1109d',kind:'scene',when:'after 11-9',place:'maindeck',bg:'maindeck',light:'night',music:'calm',order:3,lines:[
 {who:'SELMA',t:'Six hundred and eleven. And the cat. And five guests.',face:'happy',side:'r',wait:.8},
 {who:'SUVI',t:'And the sail!',face:'proud',side:'r'},
 {who:'SELMA',t:'And the sail.',face:'happy',side:'r',cam:'close',wait:1},
 {who:'TEO',t:'It clapped. Once. Very softly.',face:'surprised',side:'l',snd:'sail_clap',wait:1.6},
 {who:'BRISA',t:'We are looking for a ship. First Promise.',face:'calm',side:'l'},
 {who:'MOIRA',t:'She lies behind the masts. She gives a dinner every evening.',face:'calm',side:'r',wait:.8},
 {who:'MOIRA',t:'Nobody ever comes back from her hungry.',face:'calm',side:'r',cam:'close',wait:1},
 {who:'ENID',t:'Some do not come back at all, dear. But they are never hungry.',face:'calm',side:'r',cam:'close',mus:'tense',wait:2}]}],
tips:{'11-1':'A skill that hits makes a wave in the cloth. The wave lifts everybody for a moment, and then nobody can hit.',
'11-2':'The beam sinks where most fighters stand. Walk to the high side before it is steep.',
'11-3':'The knob leans to the side that tips next. Walk to the other half of the plank and wait there.',
'11-4':'Tap a lamp with shutters. The team runs there and closes it. The lamp in the last window stays on.',
'11-5':'Tap a cup. The team runs to the place where the cup will be. On wet planks the cups are faster.',
'11-6':'Walk to the rescued hero, and the hero is back at once. If nobody stands in her red line, she saves a bucket.',
'11-7':'Agda never waits. Stay in front of her, and hit the hard hulls with skills.',
'11-8':'Stand at a fold while the sail breathes in. Then you can pull as soon as it breathes out.',
'11-9':'The washing blows to the corner where the gust begins. Turn your front to it, then the stitches are open.'},
home:[
 {who:'BRISA',if:{done:'11-1',not_done:'11-9'},face:'surprised',t:'A child sat on the edge and ate an apple. I have not slept since then.'},
 {who:'BRISA',if:{done:'11-9'},face:'calm',t:'They call every name, every evening. In the book there was only one word behind all of them.'},
 {who:'TEO',if:{done:'11-2'},face:'happy',t:'Suvi has found nine broken things. One of them was a door. It was not broken before.'},
 {who:'TEO',if:{done:'11-6'},face:'happy',t:'I sighed yesterday. Only once. The lifeboat came through the window.'},
 {who:'OTTA',if:{done:'11-3'},face:'proud',t:'I am the only person whom the front door greets. It says "Mrs. Bergan". I go in and out all day.'},
 {who:'OTTA',if:{done:'11-9'},face:'calm',t:'They tie down the pan and let the child run loose. And you know what? The child knows every rope.'},
 {who:'ILO',if:{done:'11-4'},face:'sad',t:'Aron Lowmoor. I have written it on the first page of my list. In ink.'},
 {who:'ILO',if:{done:'11-9'},face:'happy',t:'My bag is empty. I have carried it for five years. My shoulder feels strange.'},
 {who:'NIM',if:{done:'11-1'},face:'hurt',t:'They have sent me a bill for the roof. Sixty stitches. I counted. It is a fair bill.'},
 {who:'PIP',if:{done:'11-9'},face:'happy',t:'I shout my own name in the evening now, too. The harbour master asked if I am ill.'}],
journal:[
 {stage:'11-1',who:'SELMA',t:'Six hundred and eleven. And the cat. And a noise on the roof.'},
 {stage:'11-2',who:'SELMA',t:'Six hundred and eleven. Five guests until Thursday. One of them ate four plates before the vote. We like that one.'},
 {stage:'11-3',who:'SELMA',t:'Six hundred and eleven. The front door has announced somebody. For the first time in forty years. I had to sit down.'},
 {stage:'11-4',who:'SELMA',t:'Six hundred and eleven. Lamp Lane is darker tonight. One lamp is on. It is always the same one.'},
 {stage:'11-5',who:'SELMA',t:'Six hundred and eleven. Moira asks where her cups are. Esko says: a bird.'},
 {stage:'11-6',who:'SELMA',t:'Five hundred and ninety-nine. I counted three times. I stood there until it was dark.'},
 {stage:'11-7',who:'SELMA',t:'Agda went out on the boom. She went with company today. She will never admit that it was nice.'},
 {stage:'11-8',who:'SELMA',t:'Twelve came back through the washing, one after the other, blinking. One asked who won the vote.'},
 {stage:'11-9',who:'SELMA',t:'Six hundred and eleven. The cat. Five guests. Sixty-one ships. The sail. I wait for one breath, Abel, as always. Good night.'}]};
/* all chapters in one book */
(function(){var a=window.CH1,b=window.CH11,k;if(!a||a.with11)return;a.with11=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var T=window.HZAPP&&window.HZAPP.tips,q;if(!T){if(++n>600)clearInterval(t);return}clearInterval(t);for(q in b.tips)if(!T[q])T[q]=b.tips[q]},200)}})();
