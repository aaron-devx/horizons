/* The story of chapter 17, "Coldlink Mine", the second of world 4 (the mine under Quench, shut for twelve years because its alarm never ended). Same format as ch1.js (all fields: help in ch1.js). Load it AFTER ch1.js to ch16.js: the last lines join it to window.CH1.
   New with a face: KIRSA (66, keeper of the canteen The Low Flame) and ISAK (74, last deputy of the mine, carver of the song wall). Only voices: PICK, TUB, TRIP (the ore train), GAUGE, STULL (the pit prop), CANARY (the iron bird).
   The word of the chapter is "count". Isak counts people, the gauges count wrong, the bird counts to forty-one. The one who counts everybody has forgotten to count herself.
   Paid back here: "We lost" (chapter 16: they won), the lid on which Otta keeps count, no joke from Teo since chapter 15 (the bus), "Why would an isle have a helm?" (chapter 10: the first iron for it).
   Planted here for later: the works whistle that calls people in, never out (chapter 18), eleven verses about the lady with the ladle (chapter 18), the name that is spelled wrong on the wall (home lines). */
window.CH17={version:1,chapter:'c17',title:'Coldlink Mine',
names:{KIRSA:'Kirsa Brask',ISAK:'Isak Hald',PICK:'A pick',TUB:'A tub',TRIP:'The Round Trip',GAUGE:'A gauge',STULL:'Old Stull',CANARY:'The Iron Canary'},
scenes:[
/* ================================================================= 17-1 Going Down */
{id:'sc_1701a',kind:'scene',when:'before 17-1',place:'lifthouse',bg:'canteen17',light:'gold',music:'calm',lines:[
 {who:'KIRSA',t:'Otta Barrowe. You still owe me a ladle.',face:'calm',side:'r',do:'enters',snd:'ladle_taps',wait:1.4},
 {who:'OTTA',t:'Kirsa Brask. You kept the strike pot?',face:'surprised',side:'l'},
 {who:'KIRSA',t:'Never washed it. It is history.',face:'proud',side:'r'},
 {who:'OTTA',t:'It was a good strike. A pity that we lost.',face:'sad',side:'l',cam:'close',wait:1},
 {who:'KIRSA',t:'We won, love. One year later.',face:'calm',side:'r',cam:'close',wait:1.8},
 {who:'KIRSA',t:'Nobody had your address.',face:'sad',side:'r',cam:'close',wait:1.6},
 {who:'OTTA',t:'...',face:'hurt',side:'l',cam:'close',wait:2.6},
 {who:'KIRSA',t:'Sit. Eat. Not that chair. We shout at each other tomorrow.',face:'happy',side:'r',wait:1},
 {who:'BRISA',t:'We need iron for five helms. From the first seam in Coldlink.',face:'calm',side:'l'},
 {who:'ISAK',t:'The mine is shut. For twelve years. The bird is still singing.',face:'sad',side:'r',do:'enters',wait:1.2},
 {who:'TEO',t:'Is there gas?',face:'calm',side:'l'},
 {who:'ISAK',t:'There was. One afternoon.',face:'sad',side:'r',cam:'close',wait:1.6},
 {who:'ISAK',t:'The bird never stopped. When it sings, the roof listens.',face:'calm',side:'r'},
 {who:'ANSELM',t:'I would like to hear it.',face:'calm',side:'l',wait:1.4}]},
{id:'b_17_1_three',kind:'bubble',when:'in 17-1 one two three',sec:2.8,lines:[
 {who:'PICK',t:'ONE. TWO. AND THREE.',face:'calm'}]},
{id:'b_17_1_sticks',kind:'bubble',when:'in 17-1 the third one sticks',sec:2.8,lines:[
 {who:'BRISA',t:'The third blow goes deep. Now it sticks in the floor. Hit it!',face:'proud'}]},
{id:'b_17_1_crank',kind:'bubble',when:'in 17-1 the crank',sec:3,lines:[
 {who:'OTTA',t:'There is the crank. Three turns, and the lift comes up. All hands on it!',face:'calm'}]},
{id:'b_17_1_one',kind:'bubble',when:'in 17-1 one turn',sec:2.6,lines:[
 {who:'ILO',t:'One turn. Something heavy wakes up down there.',face:'surprised'}]},
{id:'b_17_1_two',kind:'bubble',when:'in 17-1 two turns',sec:2.8,lines:[
 {who:'ISAK',t:'Two. Do not let go now. It remembers the way down.',face:'calm'}]},
{id:'b_17_1_turns',kind:'bubble',when:'in 17-1 it turns back',sec:2.6,lines:[
 {who:'BRISA',t:'It turns back! Somebody has to stay at the crank.',face:'angry'}]},
{id:'b_17_1_back',kind:'bubble',when:'in 17-1 it turned back',sec:3,lines:[
 {who:'OTTA',t:'All the way down again. My shoulder says a word that I do not repeat.',face:'hurt'}]},
{id:'b_17_1_up',kind:'bubble',when:'in 17-1 the lift is up',sec:3,lines:[
 {who:'ISAK',t:'There she is. With the bench. I put that in for tired knees.',face:'happy'}]},
{id:'b_17_1_quiet',kind:'bubble',when:'in 17-1 quiet',sec:3.2,lines:[
 {who:'OTTA',t:'A lunch tin. Somebody left it for "just a minute". Twelve years ago.',face:'sad'}]},
{id:'b_17_1_lost',kind:'bubble',when:'in 17-1 lost',sec:2.8,lines:[
 {who:'ISAK',t:'I counted you in. I count you out. Everybody breathes. Again.',face:'calm'}]},
{id:'sc_1701b',kind:'scene',when:'after 17-1',place:'lifthouse',bg:'lift17',light:'day',music:'calm',lines:[
 {who:'ISAK',t:'One, two, three, four, five. Five go down. I write it on the board.',face:'calm',side:'r',snd:'lift_bell',wait:1},
 {who:'BRISA',t:'Do you always count?',face:'calm',side:'l'},
 {who:'ISAK',t:'In the morning, and in the evening. For thirty years it was the same number.',face:'calm',side:'r'},
 {who:'ILO',t:'And then?',face:'calm',side:'l'},
 {who:'ISAK',t:'Then it was not.',face:'sad',side:'r',cam:'close',wait:2},
 {who:'OTTA',t:'My father worked here. He said that the dark was fine. It was the lunch.',face:'happy',side:'l',wait:1},
 {who:'ANSELM',t:'The rock hums. I think it knows only one song.',face:'calm',side:'l',cam:'close',snd:'mine_breathes',wait:2}]},
/* ================================================================= 17-2 Tubs on the Loose */
{id:'sc_1702a',kind:'scene',when:'before 17-2',place:'tubyard',bg:'yard17',light:'dark',music:'calm',lines:[
 {who:'ILO',t:'A board. "0 DAYS SINCE SOMEBODY WAS RUN OVER."',face:'surprised',side:'l',do:'enters',wait:1},
 {who:'BRISA',t:'How long has it said zero?',face:'calm',side:'l'},
 {who:'ISAK',t:'Since the tubs drive without us. Twelve years of zero.',face:'sad',side:'r'},
 {who:'OTTA',t:'And who tells them where to go?',face:'calm',side:'l'},
 {who:'TUB',t:'MIND YOUR BACK.',face:'angry',side:'r',cam:'place',snd:'rail_sings',wait:1.4},
 {who:'ISAK',t:'Nobody. But the rail shines before one comes. That was always a good rule.',face:'calm',side:'r'},
 {who:'BRISA',t:'So we step off the rail. And who does not step off?',face:'calm',side:'l'},
 {who:'ISAK',t:'Their friends, mostly.',face:'calm',side:'r',cam:'close',wait:1.4}]},
{id:'b_17_2_zero',kind:'bubble',when:'in 17-2 zero days',sec:3,lines:[
 {who:'ILO',t:'Zero days. I would like not to be the reason why it stays zero.',face:'surprised'}]},
{id:'b_17_2_shines',kind:'bubble',when:'in 17-2 a rail shines',sec:2.6,lines:[
 {who:'ISAK',t:'The rail shines! Off it, all of you!',face:'surprised'}]},
{id:'b_17_2_friends',kind:'bubble',when:'in 17-2 it hits its friends',sec:2.8,lines:[
 {who:'OTTA',t:'It ran over its own friends. I should not laugh.',face:'happy'}]},
{id:'b_17_2_along',kind:'bubble',when:'in 17-2 it takes us along',sec:2.6,lines:[
 {who:'BRISA',t:'It takes us along! Up, and off that rail!',face:'hurt'}]},
{id:'b_17_2_tips',kind:'bubble',when:'in 17-2 it tips over',sec:2.8,lines:[
 {who:'BRISA',t:'Front to the tub, and over it goes!',face:'proud'}]},
{id:'b_17_2_another',kind:'bubble',when:'in 17-2 another tub',sec:2.6,lines:[
 {who:'ILO',t:'Another one on its back. The wheels still turn. It looks offended.',face:'calm'}]},
{id:'b_17_2_threet',kind:'bubble',when:'in 17-2 three tubs',sec:2.6,lines:[
 {who:'OTTA',t:'Three! Like beetles, the poor things.',face:'happy'}]},
{id:'b_17_2_more',kind:'bubble',when:'in 17-2 more tubs',sec:2.6,lines:[
 {who:'TUB',t:'MIND YOUR BACK. MIND YOUR OTHER BACK.',face:'angry'}]},
{id:'b_17_2_quiet',kind:'bubble',when:'in 17-2 quiet',sec:3.2,lines:[
 {who:'ILO',t:'A piece of chalk, almost new. Nobody ever had a reason to write a one.',face:'sad'}]},
{id:'b_17_2_lost',kind:'bubble',when:'in 17-2 lost',sec:2.6,lines:[
 {who:'TUB',t:'ZERO DAYS.',face:'calm'}]},
{id:'sc_1702b',kind:'scene',when:'after 17-2',place:'tubyard',bg:'yard17',light:'day',music:'calm',lines:[
 {who:'ILO',t:'May I?',face:'calm',side:'l',wait:1},
 {who:'ISAK',t:'You are the clerk.',face:'calm',side:'r'},
 {who:'ILO',t:'It is not correct before tomorrow morning. So I write the one very thin.',face:'calm',side:'l',cam:'close',snd:'chalk_writes',wait:2},
 {who:'OTTA',t:'Twelve years, Isak. And you never wiped off that zero?',face:'calm',side:'l'},
 {who:'ISAK',t:'You do not wipe off a number, madam. You wait until it is wrong.',face:'sad',side:'r',cam:'close',wait:2}]},
/* ================================================================= 17-3 Round Trip */
{id:'sc_1703a',kind:'scene',when:'before 17-3',place:'tubyard',bg:'hall17',light:'dark',music:'calm',lines:[
 {who:'TRIP',t:'NEXT STOP: OUT. NEXT STOP: OUT.',face:'happy',side:'r',cam:'place',snd:'tub_runs',wait:1.4},
 {who:'BRISA',t:'That train drives in a circle.',face:'surprised',side:'l'},
 {who:'ISAK',t:'Seven tubs. That afternoon somebody coupled the first one to the last one. In the hurry.',face:'sad',side:'r'},
 {who:'ILO',t:'So it follows itself. And it thinks that it is nearly there.',face:'surprised',side:'l'},
 {who:'OTTA',t:'Look at the floor. It has worn a ditch.',face:'sad',side:'l'},
 {who:'TEO',t:'It works all day, and it does not get anywhere.',face:'sad',side:'l',cam:'close',wait:1.8},
 {who:'BRISA',t:'There is a red pin between its nose and its tail. We pull it.',face:'calm',side:'l'}]},
{id:'b_17_3_mind',kind:'bubble',when:'in 17-3 mind the rails',sec:2.8,lines:[
 {who:'BRISA',t:'First the loose ones. Mind the rails!',face:'calm'}]},
{id:'b_17_3_nearly',kind:'bubble',when:'in 17-3 nearly there',sec:2.8,lines:[
 {who:'TRIP',t:'NEARLY THERE! NEARLY THERE!',face:'happy'}]},
{id:'b_17_3_pin',kind:'bubble',when:'in 17-3 the pin',sec:2.6,lines:[
 {who:'ILO',t:'That was the pin! It moved. Skills on the red pin!',face:'surprised'}]},
{id:'b_17_3_mid',kind:'bubble',when:'in 17-3 to the middle',sec:2.6,lines:[
 {who:'BRISA',t:'The ring gets smaller! To the middle!',face:'surprised'}]},
{id:'b_17_3_opens',kind:'bubble',when:'in 17-3 the pin holds and opens',sec:2.8,lines:[
 {who:'OTTA',t:'It brakes, and the ring is wide again! Now, loves!',face:'happy'}]},
{id:'b_17_3_faster',kind:'bubble',when:'in 17-3 faster',sec:2.8,lines:[
 {who:'TRIP',t:'WE ARE LATE. WE ARE A LITTLE LATE.',face:'angry'}]},
{id:'b_17_3_again',kind:'bubble',when:'in 17-3 the ring opens again',sec:2.6,lines:[
 {who:'BRISA',t:'Open again! Keep at that pin.',face:'proud'}]},
{id:'b_17_3_small',kind:'bubble',when:'in 17-3 the ring is small',sec:2.8,lines:[
 {who:'OTTA',t:'It is like a kitchen in here! Get that pin, quick!',face:'hurt'}]},
{id:'b_17_3_quiet',kind:'bubble',when:'in 17-3 quiet',sec:3.2,lines:[
 {who:'ILO',t:'A delivery note. "Seven tubs. To the lift, please. Urgent."',face:'sad'}]},
{id:'b_17_3_lost',kind:'bubble',when:'in 17-3 lost',sec:2.8,lines:[
 {who:'TRIP',t:'PLEASE STAY ON THE TRAIN. NEARLY THERE.',face:'happy'}]},
{id:'sc_1703b',kind:'scene',when:'after 17-3',place:'tubyard',bg:'hall17',light:'gold',music:'calm',lines:[
 {who:'TRIP',t:'NEXT STOP... STRAIGHT ON?',face:'surprised',side:'r',cam:'place',snd:'rail_sings',wait:1.8},
 {who:'ISAK',t:'Straight on. To the lift. You know the way.',face:'calm',side:'r',wait:1.2},
 {who:'ISAK',t:'Seven tubs of ore. Twelve years late. I sign for it.',face:'happy',side:'r',cam:'close',wait:1.6},
 {who:'ILO',t:'You are not angry that it is late?',face:'calm',side:'l'},
 {who:'ISAK',t:'It never stopped trying, my friend. I only never saw where it was stuck.',face:'sad',side:'r',wait:1.8}]},
/* ================================================================= 17-4 Twelve Dry Gauges */
{id:'sc_1704a',kind:'scene',when:'before 17-4',place:'pumproom',bg:'pump17',light:'day',music:'calm',lines:[
 {who:'ILO',t:'Twelve gauges. All twelve say DRY.',face:'calm',side:'l',do:'enters'},
 {who:'BRISA',t:'I stand in water up to the knee.',face:'angry',side:'l'},
 {who:'GAUGE',t:'ALL IS WELL HERE.',face:'happy',side:'r',cam:'place',snd:'good_news',wait:1.4},
 {who:'ILO',t:'My socks have another opinion.',face:'calm',side:'l',wait:1.2},
 {who:'ISAK',t:'The works paid extra for good numbers. So the numbers got better. The pumps did not.',face:'sad',side:'r'},
 {who:'ILO',t:'The needles are painted on.',face:'surprised',side:'l',cam:'close',wait:1.6},
 {who:'ILO',t:'I know an office like that. I sat in it for six years.',face:'sad',side:'l',cam:'close',wait:1.4},
 {who:'ANSELM',t:'When one of them smiles at you, you look healthy. You are not. Beat it first.',face:'calm',side:'l'}]},
{id:'b_17_4_dry',kind:'bubble',when:'in 17-4 every needle says dry',sec:2.8,lines:[
 {who:'GAUGE',t:'DRY. DRY. DRY. WHAT A LOVELY DRY DAY.',face:'happy'}]},
{id:'b_17_4_well',kind:'bubble',when:'in 17-4 all is well here',sec:2.8,lines:[
 {who:'BRISA',t:'My health bar is full. My knees say no. It lies!',face:'angry'}]},
{id:'b_17_4_first',kind:'bubble',when:'in 17-4 gauge first',sec:2.8,lines:[
 {who:'BRISA',t:'The liar is down. Now the rest.',face:'proud'}]},
{id:'b_17_4_late',kind:'bubble',when:'in 17-4 late',sec:2.8,lines:[
 {who:'OTTA',t:'That took us long. I had begun to believe it.',face:'sad'}]},
{id:'b_17_4_true',kind:'bubble',when:'in 17-4 the bars are true again',sec:3,lines:[
 {who:'ILO',t:'The numbers are right again. They are worse. I like them better.',face:'calm'}]},
{id:'b_17_4_paint',kind:'bubble',when:'in 17-4 the paint cracks',sec:3,lines:[
 {who:'OTTA',t:'The paint cracks! There was real water behind it. In a hurry.',face:'surprised'}]},
{id:'b_17_4_another',kind:'bubble',when:'in 17-4 another pipe',sec:2.4,lines:[
 {who:'BRISA',t:'Another one! The floor gets lighter.',face:'calm'}]},
{id:'b_17_4_two',kind:'bubble',when:'in 17-4 two of them',sec:2.8,lines:[
 {who:'GAUGE',t:'WE BOTH AGREE. ALL IS WELL.',face:'happy'}]},
{id:'b_17_4_pumps',kind:'bubble',when:'in 17-4 the pumps run',sec:3.2,lines:[
 {who:'ISAK',t:'Do you hear them? Thump. Thump. That is an honest noise.',face:'happy'}]},
{id:'b_17_4_quiet',kind:'bubble',when:'in 17-4 quiet',sec:3.2,lines:[
 {who:'OTTA',t:'Rubber boots in a row, with names in them. They ran out in their socks.',face:'sad'}]},
{id:'b_17_4_lost',kind:'bubble',when:'in 17-4 lost',sec:2.8,lines:[
 {who:'GAUGE',t:'ALL IS WELL. YOU ARE ONLY LYING DOWN.',face:'happy'}]},
{id:'sc_1704b',kind:'scene',when:'after 17-4',place:'pumproom',bg:'pump17',light:'morning',music:'sad',lines:[
 {who:'ILO',t:'What did the gauges say on that afternoon?',face:'calm',side:'l'},
 {who:'ISAK',t:'Air: good.',face:'sad',side:'r',cam:'close',wait:2.2},
 {who:'BRISA',t:'Then who warned you?',face:'surprised',side:'l'},
 {who:'ISAK',t:'The bird. She cannot read. She sang.',face:'calm',side:'r',cam:'close',wait:1.8},
 {who:'ISAK',t:'In the evening forty-one people sat in the snow and were cross about the noise.',face:'happy',side:'r',wait:1.2},
 {who:'OTTA',t:'And alive.',face:'calm',side:'l',cam:'close',wait:2}]},
/* ================================================================= 17-5 The Song Wall */
{id:'sc_1705a',kind:'scene',when:'before 17-5',place:'songwall',bg:'wall17',light:'night',music:'calm',lines:[
 {who:'TEO',t:'Forty-two lamps at the mine gate. All of them are clean. Somebody still does that.',face:'calm',side:'l',do:'enters',wait:1},
 {who:'ISAK',t:'Every night. A lamp gets dull when nobody waits for it.',face:'calm',side:'r',wait:1.4},
 {who:'BRISA',t:'For twelve years?',face:'surprised',side:'l'},
 {who:'ISAK',t:'Rags are cheap.',face:'calm',side:'r',cam:'close',wait:1.6},
 {who:'ILO',t:'There are words in this rock. As deep as a thumb.',face:'surprised',side:'l'},
 {who:'ISAK',t:'One line for each of them. I stop at every name. It would be rude to walk past.',face:'calm',side:'r'},
 {who:'ISAK',t:'Stay in my light, please. The dark in here has points.',face:'calm',side:'r',wait:1}]},
{id:'b_17_5_l1',kind:'bubble',when:'in 17-5 line 1',sec:3,lines:[
 {who:'ISAK',t:'"BERIT MOSS. ALWAYS FIRST DOWN. ALWAYS WET HAIR."',face:'calm'}]},
{id:'b_17_5_l2',kind:'bubble',when:'in 17-5 line 2',sec:3,lines:[
 {who:'ISAK',t:'"THE TWO SANDS. ONE BOOT SIZE. ONE GOOD PAIR."',face:'happy'}]},
{id:'b_17_5_l3',kind:'bubble',when:'in 17-5 line 3',sec:3,lines:[
 {who:'ISAK',t:'"OLD PELLE. CAN SLEEP ON HIS FEET. DOES."',face:'happy'}]},
{id:'b_17_5_l4',kind:'bubble',when:'in 17-5 line 4',sec:3.2,lines:[
 {who:'ISAK',t:'"JORUN VIK. HER LUNCH WAS BETTER THAN MINE. SHE KNEW IT."',face:'calm'}]},
{id:'b_17_5_l5',kind:'bubble',when:'in 17-5 line 5',sec:3.2,lines:[
 {who:'ILO',t:'This one says ISAC, with a C. Was that not...',face:'surprised'},
 {who:'ISAK',t:'There is a lamp in front of it for a reason, young friend.',face:'surprised'}]},
{id:'b_17_5_l6',kind:'bubble',when:'in 17-5 line 6',sec:3.2,lines:[
 {who:'ISAK',t:'"SOLVEIG LUND. NUMBER FORTY-ONE. SHE HELD THE DOOR."',face:'sad'}]},
{id:'b_17_5_eyes',kind:'bubble',when:'in 17-5 only the eyes',sec:2.8,lines:[
 {who:'TEO',t:'There are eyes. Outside the light. Quite a lot of them.',face:'surprised'}]},
{id:'b_17_5_peck',kind:'bubble',when:'in 17-5 they peck his lamp',sec:3,lines:[
 {who:'BRISA',t:'They think his lamp is ore! Get them away from him!',face:'angry'}]},
{id:'b_17_5_again',kind:'bubble',when:'in 17-5 his lamp again',sec:2.6,lines:[
 {who:'ISAK',t:'Shoo. This is not a vein. This is a lamp.',face:'hurt'}]},
{id:'b_17_5_wait',kind:'bubble',when:'in 17-5 wait for isak',sec:2.6,lines:[
 {who:'OTTA',t:'Slowly, loves. He is still reading.',face:'calm'}]},
{id:'b_17_5_dark',kind:'bubble',when:'in 17-5 eyes in the dark',sec:2.8,lines:[
 {who:'ANSELM',t:'More of them. One hums good news in the dark. I do not like it.',face:'surprised'}]},
{id:'b_17_5_end',kind:'bubble',when:'in 17-5 the end of the wall',sec:2.6,lines:[
 {who:'ISAK',t:'A few steps more. Then the wall is smooth.',face:'calm'}]},
{id:'b_17_5_forty',kind:'bubble',when:'in 17-5 forty-one lines',sec:3,lines:[
 {who:'ILO',t:'Forty-one. And then nothing. Just rock.',face:'sad'}]},
{id:'b_17_5_quiet',kind:'bubble',when:'in 17-5 quiet',sec:3.2,lines:[
 {who:'OTTA',t:'A candle end in a hole in the wall. And beside it nineteen others, all burnt down.',face:'sad'}]},
{id:'b_17_5_lost',kind:'bubble',when:'in 17-5 lost',sec:2.8,lines:[
 {who:'ISAK',t:'We begin again at the first name. She will not mind.',face:'calm'}]},
{id:'sc_1705b',kind:'scene',when:'after 17-5',place:'songwall',bg:'wall17',light:'night',music:'sad',lines:[
 {who:'ILO',t:'Each miner has a line in this wall. Forty-one lines. Then a gap.',face:'calm',side:'l'},
 {who:'ISAK',t:'Forty-two tags went down. I counted forty-one people out.',face:'sad',side:'r',cam:'close',wait:2},
 {who:'BRISA',t:'Who is missing?',face:'surprised',side:'l'},
 {who:'ISAK',t:'No name on the tag. I knocked at every door in town.',face:'sad',side:'r',snd:'three_knocks',wait:1.8},
 {who:'ISAK',t:'So I never called the all clear. One is still down there.',face:'sad',side:'r',cam:'close',wait:1.6},
 {who:'ANSELM',t:'And the bird never heard an all clear.',face:'sad',side:'l',wait:1.2},
 {who:'TEO',t:'So you both wait for the same person.',face:'calm',side:'l',cam:'close',wait:1.4},
 {who:'ISAK',t:'...',face:'surprised',side:'r',cam:'close',wait:2.4},
 {who:'BRISA',t:'Where is the last tag?',face:'calm',side:'l'},
 {who:'ISAK',t:'Where the bird is. I am not brave twice, Captain.',face:'sad',side:'r',cam:'close',wait:2}]},
/* ================================================================= 17-6 He Holds the Roof */
{id:'sc_1706a',kind:'scene',when:'before 17-6',place:'songwall',bg:'low17',light:'dark',music:'calm',lines:[
 {who:'BRISA',t:'The roof hangs down like a wet sheet.',face:'surprised',side:'l',do:'enters'},
 {who:'STULL',t:'SORRY. WHO WAS THAT? WHAT TIME IS IT?',face:'surprised',side:'r',cam:'place',snd:'roof_groans',wait:1.6},
 {who:'ISAK',t:'That is Stull. An old pit prop. When the roof came, he stepped under it and said: you go.',face:'sad',side:'r'},
 {who:'OTTA',t:'And then?',face:'calm',side:'l'},
 {who:'ISAK',t:'Then we went.',face:'sad',side:'r',cam:'close',wait:2.2},
 {who:'TEO',t:'And nobody came back to tell him.',face:'sad',side:'l',cam:'close',wait:1.6},
 {who:'ILO',t:'There are three jacks at the wall. They were here the whole time?',face:'surprised',side:'l'},
 {who:'ISAK',t:'You cannot ask for help when you have both hands full.',face:'sad',side:'r',wait:1.6},
 {who:'BRISA',t:'Then we do not ask him either. Three jacks, and he can let go.',face:'proud',side:'l'}]},
{id:'b_17_6_three',kind:'bubble',when:'in 17-6 one two three',sec:2.6,lines:[
 {who:'OTTA',t:'Those picks again. One, two, and step aside!',face:'calm'}]},
{id:'b_17_6_time',kind:'bubble',when:'in 17-6 what time is it',sec:3,lines:[
 {who:'STULL',t:'I CANNOT LOOK DOWN. IS THAT YOU, ISAK?',face:'surprised'}]},
{id:'b_17_6_sorry',kind:'bubble',when:'in 17-6 sorry who was that',sec:2.8,lines:[
 {who:'STULL',t:'OH. SORRY. DID I STEP ON SOMEBODY?',face:'sad'}]},
{id:'b_17_6_feet',kind:'bubble',when:'in 17-6 he moves his feet',sec:2.8,lines:[
 {who:'BRISA',t:'He moves his feet, and the roof comes with him! Out of the circles!',face:'surprised'}]},
{id:'b_17_6_both',kind:'bubble',when:'in 17-6 he needs both hands',sec:2.8,lines:[
 {who:'OTTA',t:'Now he needs both hands for the roof. Quick, loves!',face:'calm'}]},
{id:'b_17_6_jack',kind:'bubble',when:'in 17-6 a jack',sec:2.6,lines:[
 {who:'ILO',t:'I have a jack. It looks heavy. It is worse.',face:'hurt'}]},
{id:'b_17_6_j1',kind:'bubble',when:'in 17-6 one jack',sec:2.4,lines:[
 {who:'BRISA',t:'One jack stands. Two more.',face:'proud'}]},
{id:'b_17_6_j2',kind:'bubble',when:'in 17-6 two jacks',sec:2.8,lines:[
 {who:'STULL',t:'SOMETHING IS... LIGHTER. WHO DOES THAT?',face:'surprised'}]},
{id:'b_17_6_j3',kind:'bubble',when:'in 17-6 three jacks',sec:2.8,lines:[
 {who:'OTTA',t:'Three! You can let go, love. Do you hear? Let go!',face:'happy'}]},
{id:'b_17_6_knees',kind:'bubble',when:'in 17-6 my knees',sec:2.6,lines:[
 {who:'STULL',t:'MY KNEES. OH, MY POOR KNEES.',face:'hurt'}]},
{id:'b_17_6_quiet',kind:'bubble',when:'in 17-6 quiet',sec:3.2,lines:[
 {who:'TEO',t:'A small oak stool. Somebody has carved in it: "For Stull. Later."',face:'sad'}]},
{id:'b_17_6_lost',kind:'bubble',when:'in 17-6 lost',sec:2.8,lines:[
 {who:'STULL',t:'GO. GO. I HOLD IT. IT IS FINE.',face:'sad'}]},
{id:'sc_1706b',kind:'scene',when:'after 17-6',place:'songwall',bg:'low17',light:'gold',music:'sad',lines:[
 {who:'STULL',t:'IT HOLDS. WITHOUT ME.',face:'surprised',side:'r',cam:'place',wait:2.4},
 {who:'OTTA',t:'It holds. Here is a stool, love. Sit down.',face:'calm',side:'l',wait:1.2},
 {who:'STULL',t:'I SIT. ... OH.',face:'happy',side:'r',cam:'place',snd:'prop_sits',wait:2.8},
 {who:'TEO',t:'Both hands, the whole time. And nobody asked if he can.',face:'sad',side:'l',cam:'close',wait:1.6},
 {who:'BRISA',t:'What would he have said?',face:'calm',side:'l'},
 {who:'TEO',t:'"It is fine." That is what you say. And then it is twelve years.',face:'sad',side:'l',cam:'close',wait:2.2},
 {who:'OTTA',t:'Teo, love. Is it fine?',face:'calm',side:'r',wait:1.8},
 {who:'TEO',t:'Not every day.',face:'calm',side:'l',cam:'close',wait:2.4},
 {who:'OTTA',t:'Good. With that I can cook.',face:'happy',side:'r',wait:1.4}]},
/* ================================================================= 17-7 First Seam */
{id:'sc_1707a',kind:'scene',when:'before 17-7',place:'firstseam',bg:'seam17',light:'night',music:'calm',lines:[
 {who:'ILO',t:'A sign. "THE FIRST CHAIN BEGAN HERE."',face:'surprised',side:'l',do:'enters',snd:'mine_breathes',wait:1.4},
 {who:'ANSELM',t:'The iron hums when you speak to it. Say something kind.',face:'happy',side:'l'},
 {who:'BRISA',t:'We need eight lumps of you. Please.',face:'calm',side:'l',cam:'close',snd:'iron_taken',wait:2},
 {who:'ANSELM',t:'It says yes. Quite high.',face:'happy',side:'l',wait:1},
 {who:'ISAK',t:'The first smiths asked as well. The later ones only asked how much.',face:'sad',side:'r',wait:1.4},
 {who:'BRISA',t:'The chains came out of this rock. Now the helms will.',face:'proud',side:'l',cam:'close',wait:1.4},
 {who:'OTTA',t:'And who carries it?',face:'calm',side:'l'},
 {who:'ISAK',t:'You, to the cart. Or stand beside the rail when a tub comes. Tubs like to help. They only cannot stop.',face:'happy',side:'r'}]},
{id:'b_17_7_hums',kind:'bubble',when:'in 17-7 it hums',sec:2.8,lines:[
 {who:'ANSELM',t:'Do you hear it? The small lumps hum higher.',face:'happy'}]},
{id:'b_17_7_heavy',kind:'bubble',when:'in 17-7 it is heavy',sec:2.8,lines:[
 {who:'OTTA',t:'Oof. For something so small it has a lot of opinions.',face:'hurt'}]},
{id:'b_17_7_tub',kind:'bubble',when:'in 17-7 a tub comes',sec:2.6,lines:[
 {who:'ISAK',t:'A tub! Stand beside the rail with your iron!',face:'surprised'}]},
{id:'b_17_7_takes',kind:'bubble',when:'in 17-7 the tub takes it',sec:3,lines:[
 {who:'ILO',t:'It took the lump along! Twelve years of accidents, and now it helps.',face:'happy'}]},
{id:'b_17_7_onetub',kind:'bubble',when:'in 17-7 one more by tub',sec:2.4,lines:[
 {who:'OTTA',t:'Another one by tub. My back says thank you.',face:'happy'}]},
{id:'b_17_7_cart',kind:'bubble',when:'in 17-7 into the cart',sec:2.4,lines:[
 {who:'BRISA',t:'Into the cart with it. Gently.',face:'calm'}]},
{id:'b_17_7_more',kind:'bubble',when:'in 17-7 more iron',sec:2.4,lines:[
 {who:'ILO',t:'I count along. We need eight.',face:'calm'}]},
{id:'b_17_7_too',kind:'bubble',when:'in 17-7 down here too',sec:2.8,lines:[
 {who:'BRISA',t:'They are down here too. And one of the liars is with them.',face:'angry'}]},
{id:'b_17_7_eight',kind:'bubble',when:'in 17-7 eight lumps',sec:2.8,lines:[
 {who:'ILO',t:'Eight! That is one helm. For one whole isle.',face:'proud'}]},
{id:'b_17_7_quiet',kind:'bubble',when:'in 17-7 quiet',sec:3.2,lines:[
 {who:'ANSELM',t:'A very old candle, and a very old thank-you, scratched into the rock.',face:'calm'}]},
{id:'b_17_7_lost',kind:'bubble',when:'in 17-7 lost',sec:2.8,lines:[
 {who:'ISAK',t:'Put it down. Breathe. Iron has time.',face:'calm'}]},
{id:'sc_1707b',kind:'scene',when:'after 17-7',place:'firstseam',bg:'seam17',light:'night',music:'sad',lines:[
 {who:'ISAK',t:'One helm. And the seam is long enough for the other four.',face:'happy',side:'r'},
 {who:'OTTA',t:'Then why do you look like that, Isak?',face:'calm',side:'l',wait:1},
 {who:'ISAK',t:'Listen.',face:'sad',side:'r',cam:'close',snd:'two_notes',wait:3},
 {who:'ANSELM',t:'Two notes. Like somebody who calls a child in, in the evening.',face:'surprised',side:'l',cam:'close',wait:2},
 {who:'ISAK',t:'And now the roof.',face:'calm',side:'r',snd:'roof_groans',wait:2},
 {who:'BRISA',t:'Is that the way to the bird?',face:'calm',side:'l'},
 {who:'ISAK',t:'The main gallery. It gets lower after every song. I walk into it once a year.',face:'sad',side:'r',wait:1.2},
 {who:'ISAK',t:'Never to the end.',face:'sad',side:'r',cam:'close',wait:2}]},
/* ================================================================= 17-8 The Roof Listens */
{id:'sc_1708a',kind:'scene',when:'before 17-8',place:'firstseam',bg:'gallery17',light:'dark',music:'tense',lines:[
 {who:'ISAK',t:'Here I stop, Captain.',face:'sad',side:'r',wait:1},
 {who:'BRISA',t:'Then do what you do best. Count us in.',face:'calm',side:'l',wait:1},
 {who:'ISAK',t:'One. Two. Three. Four. Five. Five go in.',face:'calm',side:'r',cam:'close',wait:1.6},
 {who:'BRISA',t:'And you count us out again.',face:'calm',side:'l'},
 {who:'ISAK',t:'I never leave before the number is right. That is my whole trouble.',face:'sad',side:'r',cam:'close',wait:2},
 {who:'ANSELM',t:'First two notes, then the stones. It is a polite song. It warns you.',face:'calm',side:'l'}]},
{id:'b_17_8_sings',kind:'bubble',when:'in 17-8 something sings',sec:2.8,lines:[
 {who:'ANSELM',t:'There it is. Two notes. Now look at the floor!',face:'surprised'}]},
{id:'b_17_8_notes',kind:'bubble',when:'in 17-8 two notes',sec:2.2,lines:[
 {who:'BRISA',t:'Two notes! Out of the stripes!',face:'angry'}]},
{id:'b_17_8_stone',kind:'bubble',when:'in 17-8 a stone',sec:2.6,lines:[
 {who:'OTTA',t:'Ow! That was a piece of mountain.',face:'hurt'}]},
{id:'b_17_8_mores',kind:'bubble',when:'in 17-8 more stones',sec:2.6,lines:[
 {who:'ILO',t:'More stones. I would like to stop counting at four.',face:'hurt'}]},
{id:'b_17_8_them',kind:'bubble',when:'in 17-8 stones for them too',sec:2.8,lines:[
 {who:'BRISA',t:'The roof does not take sides. Lead them under it!',face:'proud'}]},
{id:'b_17_8_low',kind:'bubble',when:'in 17-8 the roof is low',sec:2.8,lines:[
 {who:'TEO',t:'I can touch the roof now. I could not do that before.',face:'surprised'}]},
{id:'b_17_8_closes',kind:'bubble',when:'in 17-8 it closes',sec:2.4,lines:[
 {who:'OTTA',t:'It closes behind us! Walk, loves, walk!',face:'surprised'}]},
{id:'b_17_8_chamber',kind:'bubble',when:'in 17-8 the bird chamber',sec:2.6,lines:[
 {who:'ILO',t:'Light in front of us. That must be the bird chamber!',face:'happy'}]},
{id:'b_17_8_out',kind:'bubble',when:'in 17-8 out of the gallery',sec:2.8,lines:[
 {who:'BRISA',t:'Through! Who is here? One, two, three, four, five. Now I do it too.',face:'happy'}]},
{id:'b_17_8_quiet',kind:'bubble',when:'in 17-8 quiet',sec:3.2,lines:[
 {who:'ILO',t:'An iron helmet with twelve dents. A name is in it: I. HALD.',face:'surprised'}]},
{id:'b_17_8_lost',kind:'bubble',when:'in 17-8 lost',sec:2.8,lines:[
 {who:'ISAK',t:'Five went in. I still wait here. Take your time, but come.',face:'sad'}]},
{id:'sc_1708b',kind:'scene',when:'after 17-8',place:'birdchamber',bg:'bird17',light:'night',music:'sad',lines:[
 {who:'ILO',t:'There was a helmet, near the end. Twelve dents. His name is in it.',face:'sad',side:'l',wait:1},
 {who:'BRISA',t:'Once a year. He came as far as that, and the roof said no.',face:'sad',side:'l',cam:'close',wait:1.8},
 {who:'OTTA',t:'And that man tells us he is not brave.',face:'sad',side:'l',wait:1.8},
 {who:'TEO',t:'Forty-two hooks for lamps. All empty. And the lift stands open.',face:'calm',side:'l'},
 {who:'CANARY',t:'EVERYBODY OUT. EVERYBODY OUT.',face:'sad',side:'r',cam:'place',snd:'two_notes',wait:2.4},
 {who:'ANSELM',t:'That is not a song. It calls somebody.',face:'surprised',side:'l',cam:'close',wait:2}]},
/* ================================================================= 17-9 Everybody Out */
{id:'sc_1709a',kind:'scene',when:'before 17-9',place:'birdchamber',bg:'bird17',light:'night',music:'tense',lines:[
 {who:'CANARY',t:'MOVE ALONG. TO THE LIFT. MIND THE STEP.',face:'angry',side:'r',cam:'place',snd:'bird_lands',wait:1.4},
 {who:'BRISA',t:'It does not hunt us. It sends us home.',face:'surprised',side:'l'},
 {who:'OTTA',t:'For twelve years. The poor thing is hoarse.',face:'sad',side:'l',wait:1},
 {who:'ANSELM',t:'Then somebody should do what it asks. All of us, into the lift.',face:'calm',side:'l'},
 {who:'TEO',t:'And then?',face:'calm',side:'l'},
 {who:'ANSELM',t:'Then it counts. If you call people home, you count them at the door.',face:'calm',side:'l',cam:'close',wait:1.8},
 {who:'BRISA',t:'Good. We let it count until the number is right.',face:'proud',side:'l'}]},
{id:'b_17_9_out',kind:'bubble',when:'in 17-9 everybody out',sec:2.6,lines:[
 {who:'CANARY',t:'EVERYBODY OUT!',face:'angry'}]},
{id:'b_17_9_foryou',kind:'bubble',when:'in 17-9 two notes for you',sec:3,lines:[
 {who:'ANSELM',t:'Two notes, for us. Turn to the bird. And then turn to the echo!',face:'surprised'}]},
{id:'b_17_9_echo',kind:'bubble',when:'in 17-9 the echo',sec:2.2,lines:[
 {who:'CANARY',t:'...EVERYBODY?',face:'sad'}]},
{id:'b_17_9_listens',kind:'bubble',when:'in 17-9 it listens',sec:2.8,lines:[
 {who:'ANSELM',t:'It heard an answer! It stands still and listens. Now!',face:'happy'}]},
{id:'b_17_9_roof',kind:'bubble',when:'in 17-9 the roof hears it',sec:2.6,lines:[
 {who:'BRISA',t:'The roof heard that too! Out of the circles!',face:'angry'}]},
{id:'b_17_9_wing',kind:'bubble',when:'in 17-9 under its wing',sec:2.8,lines:[
 {who:'OTTA',t:'It wants us under its wing! It means well. It weighs as much as a house!',face:'surprised'}]},
{id:'b_17_9_shines',kind:'bubble',when:'in 17-9 something shines',sec:2.6,lines:[
 {who:'TEO',t:'Something shines on its leg.',face:'surprised'}]},
{id:'b_17_9_under',kind:'bubble',when:'in 17-9 it looks under every stone',sec:3,lines:[
 {who:'ILO',t:'It looks under every stone. It does not fight. It searches.',face:'sad'}]},
{id:'b_17_9_blows',kind:'bubble',when:'in 17-9 it blows us to the lift',sec:2.6,lines:[
 {who:'OTTA',t:'It blows us to the lift! Well. That was where we wanted to go.',face:'hurt'}]},
{id:'b_17_9_inside',kind:'bubble',when:'in 17-9 all inside',sec:2.6,lines:[
 {who:'BRISA',t:'All in! Stand still, and let it count.',face:'calm'}]},
{id:'b_17_9_c1',kind:'bubble',when:'in 17-9 forty forty-one',sec:3,lines:[
 {who:'CANARY',t:'...THIRTY-NINE. FORTY. FORTY-ONE.',face:'calm'}]},
{id:'b_17_9_c2',kind:'bubble',when:'in 17-9 it counts again',sec:3,lines:[
 {who:'CANARY',t:'AGAIN. ONE. TWO. THREE. ... FORTY-ONE.',face:'sad'}]},
{id:'b_17_9_c3',kind:'bubble',when:'in 17-9 the third count',sec:3,lines:[
 {who:'CANARY',t:'FORTY-ONE. IT IS ALWAYS FORTY-ONE.',face:'hurt'}]},
{id:'b_17_9_missing',kind:'bubble',when:'in 17-9 one is missing',sec:2.6,lines:[
 {who:'CANARY',t:'ONE IS MISSING. EVERYBODY OUT AGAIN.',face:'angry'}]},
{id:'b_17_9_onein',kind:'bubble',when:'in 17-9 one in',sec:3,lines:[
 {who:'CANARY',t:'FORTY-ONE OUT. ONE IN.',face:'sad'}]},
{id:'b_17_9_late',kind:'bubble',when:'in 17-9 who is late',sec:3,lines:[
 {who:'CANARY',t:'WHO IS LATE? WHO IS LATE?',face:'hurt'}]},
{id:'b_17_9_leg',kind:'bubble',when:'in 17-9 something on its leg',sec:3,lines:[
 {who:'BRISA',t:'Stop! Everybody stop. Teo, what is on its leg?',face:'surprised'}]},
{id:'b_17_9_tag',kind:'bubble',when:'in 17-9 number forty-two',sec:3.4,lines:[
 {who:'TEO',t:'A tag. Number forty-two.',face:'surprised'}]},
{id:'b_17_9_42',kind:'bubble',when:'in 17-9 forty-two out',sec:3.2,lines:[
 {who:'CANARY',t:'...FORTY-TWO?',face:'surprised'}]},
{id:'b_17_9_quiet',kind:'bubble',when:'in 17-9 quiet',sec:3.2,lines:[
 {who:'ILO',t:'A board with forty-two nails for the tags. The last nail is empty.',face:'sad'}]},
{id:'b_17_9_lost',kind:'bubble',when:'in 17-9 lost',sec:2.8,lines:[
 {who:'CANARY',t:'EVERYBODY OUT. GOOD. ... AND ONE MORE.',face:'sad'}]},
{id:'sc_1709b',kind:'scene',when:'after 17-9',order:1,place:'birdchamber',bg:'bird17',light:'gold',music:'sad',lines:[
 {who:'ISAK',t:'Who is it? Please. Tell me a name.',face:'hurt',side:'r',do:'enters',snd:'lift_bell',wait:1.8},
 {who:'OTTA',t:'You came down. That makes twice, Isak.',face:'surprised',side:'l',wait:1},
 {who:'ISAK',t:'Do not count it.',face:'sad',side:'r',cam:'close',wait:1.6},
 {who:'TEO',t:'It is nobody from the town. The tag hangs on the bird.',face:'calm',side:'l',cam:'close',wait:1.8},
 {who:'ISAK',t:'...',face:'surprised',side:'r',cam:'close',wait:2.8},
 {who:'ISAK',t:'Oh, you daft old bird. It was you.',face:'happy',side:'r',cam:'close',wait:2.4},
 {who:'ANSELM',t:'It counted all the others out. It forgot to count itself.',face:'sad',side:'l',wait:1.6},
 {who:'BRISA',t:'The one who calls everybody home is always the last one down here.',face:'sad',side:'l',cam:'close',wait:2.2},
 {who:'BRISA',t:'Bring a cart. Nobody stays down here.',face:'proud',side:'l',snd:'lift_goes_up',wait:1.6}]},
{id:'sc_1709c',kind:'scene',when:'after 17-9',order:2,place:'birdchamber',bg:'snow17',light:'gold',music:'calm',lines:[
 {who:'CANARY',t:'WHITE. WHAT IS WHITE?',face:'surprised',side:'r',cam:'place',wait:1.8},
 {who:'ISAK',t:'Snow. That is the outside, love.',face:'happy',side:'r',cam:'close',wait:1.6},
 {who:'ISAK',t:'Forty-two tags. Forty-two out.',face:'calm',side:'r',cam:'close',wait:1.8},
 {who:'ISAK',t:'ALL CLEAR!',face:'proud',side:'r',cam:'close',snd:'forty_two',wait:3.6},
 {who:'ILO',t:'He has waited twelve years to shout that.',face:'sad',side:'l',wait:1.6},
 {who:'TEO',t:'I once pushed a bus up a hill. It sang less.',face:'calm',side:'l',cam:'close',wait:2.2},
 {who:'OTTA',t:'...',face:'surprised',side:'l',cam:'close',wait:1.8},
 {who:'OTTA',t:'That was a joke. Did everybody hear? Eight days. Wipe the lid!',face:'happy',side:'l',wait:1.8},
 {who:'KIRSA',t:'Soup for forty-two! Who is counting?',face:'happy',side:'r',do:'enters',snd:'ladle_taps',wait:1.6},
 {who:'ISAK',t:'Not me. Not today.',face:'happy',side:'r',cam:'close',wait:2},
 {who:'BRISA',t:'What was that? A whistle?',face:'surprised',side:'l',snd:'works_whistle',wait:1.6},
 {who:'OTTA',t:'The works. End of the shift.',face:'calm',side:'l',wait:1},
 {who:'KIRSA',t:'No, love. That one calls them in. It is the third time since Monday.',face:'sad',side:'r',cam:'close',wait:1.4},
 {who:'KIRSA',t:'I have not heard the other one yet.',face:'sad',side:'r',cam:'close',wait:3}]}],
/* ================================================================= one line of help after a lost fight */
tips:{
 '17-1':'Stay at the crank and turn the front to the enemies. When the third blow of a pick comes, step aside: its point sticks in the floor.',
 '17-2':'Look at the rails. A shining rail means that a tub comes. Walk off it, and it runs over its own friends.',
 '17-3':'Save three skills for the red pin. When it breaks loose, the ring opens and the train stands still.',
 '17-4':'Tap the Fibgauge first. As long as it stands, every health bar is a lie. Heal before the bars look low.',
 '17-5':'Stay near the lamp. Tap the picks that run to Isak, they turn to you when you hit them.',
 '17-6':'After the stones he needs both hands for the roof. That is the moment to hit him, or to carry a jack to a cross.',
 '17-7':'Carry two lumps at a time, and only between the fights. Stand beside the rail with them when a tub comes.',
 '17-8':'Two notes, then two seconds. Stand between the stripes. Your enemies do not know that song.',
 '17-9':'Walk into the lift with all four heroes. The bird stops and counts, and then your hits count double.'},
/* ================================================================= at home, on the ship */
home:[
 {who:'OTTA',if:{done:'17-1',not_done:'17-9'},face:'sad',t:'We won. I was angry for twenty-nine years about a thing that we won.'},
 {who:'ANSELM',if:{done:'17-1',not_done:'17-9'},face:'calm',t:'At night I hear two notes, very far down. I hum them back. It is only polite.'},
 {who:'ILO',if:{done:'17-2'},face:'happy',t:'I went back in the morning and made the one thicker. Isak watched. He brought a chair.'},
 {who:'BRISA',if:{done:'17-4'},face:'calm',t:'I asked Nim how the ship is. Nim said: all is well. Then I went and looked.'},
 {who:'ILO',if:{done:'17-5'},face:'happy',t:'He really spelled his own name wrong. In stone. I have never liked anybody so quickly.'},
 {who:'TEO',if:{done:'17-6'},face:'calm',t:'Stull has sent us a letter. It says: "I sit."'},
 {who:'OTTA',if:{done:'17-7',not_done:'17-9'},face:'sad',t:'Seven days. I have started to write on the bottom of the pot.'},
 {who:'OTTA',if:{done:'17-9'},face:'happy',t:'I wiped the lid. It was the best washing-up of my life.'},
 {who:'TEO',if:{done:'17-9'},face:'happy',t:'The bus was real, by the way. Route nine. Ina steered. She was eleven.'},
 {who:'BRISA',if:{done:'17-9'},face:'sad',t:'Nobody fetched the bird, because the bird is the one who calls. I think about that more than I would like.'},
 {who:'ILO',if:{done:'17-9'},face:'calm',t:'The bird sits on the lamp room now. Isak reads it the newspaper. It likes the weather page.'},
 {who:'NIM',if:{done:'17-9'},face:'happy',t:'Isak counted us when we came aboard. "Five, and one Nim." Nobody ever counted me before.'}],
/* ================================================================= the captain's log: one line for every stage */
journal:[
 {stage:'17-1',who:'ISAK',t:'Down: five. Up: none yet. It is early.'},
 {stage:'17-2',who:'ISAK',t:'Yard clear. Days since somebody was run over: nearly one.'},
 {stage:'17-3',who:'ISAK',t:'Received: seven tubs of ore. Twelve years late. Signed, with thanks.'},
 {stage:'17-4',who:'ISAK',t:'Pumps: on. Water: less. Needles: nonsense, as always.'},
 {stage:'17-5',who:'ISAK',t:'Read all forty-one lines aloud, to people. That was new.'},
 {stage:'17-6',who:'ISAK',t:'Stull: sitting.'},
 {stage:'17-7',who:'ISAK',t:'Blue iron: eight lumps. It was asked first.'},
 {stage:'17-8',who:'ISAK',t:'In: five. I wait at the door. I have practice.'},
 {stage:'17-9',who:'ISAK',t:'Down: forty-two. Up: forty-two. Good. Now we may eat.'}]};
/* all chapters in one book */
(function(){var a=window.CH1,b=window.CH17,k;if(!a||a.with17)return;a.with17=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var T=window.HZAPP&&window.HZAPP.tips,q;if(!T){if(++n>600)clearInterval(t);return}clearInterval(t);for(q in b.tips)if(!T[q])T[q]=b.tips[q]},200)}})();
