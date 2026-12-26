/* The story of chapter 16, "The Cold Road", the first of world 4 (the way through the snow to Quench, the town that Otta left thirty years ago). Same format as ch1.js (all fields: help in ch1.js). Load it AFTER ch1.js to ch15.js: the last lines join it to window.CH1.
   New with a face: FENNA (44, sergeant of the pass patrol, nineteen days on a road of nine miles). Only voices: PATROL (the five young ones), STILL (the milestone), SHOULDER (the snow bank), MITTENS, KITCHEN, PLOUGH, WINDOW (somebody in Quench). INA (Teo's sister, on the phone; chapter 4).
   The word of the chapter is "somebody". A signpost says nobody, the Plough counts nobody, the patrol asks for somebody. At the end Otta says it: "Somebody."
   Paid back here: the missed call of Ina (chapter 15), "Why would an isle have a helm?" (chapter 10), the net far below (chapter 15), the lid on which Otta keeps count.
   Planted here for later: "We lost" (chapter 17: they won), the order plate and the hand that wrote it (chapter 18, Roald), the biscuits in the coat of the sergeant (home lines), no joke from Teo (chapter 17, the bus). */
window.CH16={version:1,chapter:'c16',title:'The Cold Road',
names:{FENNA:'Fenna Kross',PATROL:'The patrol',STILL:'The milestone',SHOULDER:'The snow bank',MITTENS:'A mitten',KITCHEN:'The field kitchen',PLOUGH:'The Plough',WINDOW:'A window'},
scenes:[
/* ================================================================= 16-1 Nobody's Footprints */
{id:'sc_1601a',kind:'scene',when:'before 16-1',place:'whiteslope',bg:'slope16',light:'morning',music:'calm',lines:[
 {who:'NIM',t:'The lens is ice. The sail is ice. I am mostly ice.',face:'sad',side:'r',do:'enters',wait:1},
 {who:'BRISA',t:'Where can you land?',face:'calm',side:'l'},
 {who:'NIM',t:'I have landed. That was the noise.',face:'calm',side:'r',wait:1.2},
 {who:'ILO',t:'Page twelve is found, by the way. "An isle can steer, if somebody gives it a helm."',face:'surprised',side:'l'},
 {who:'BRISA',t:'Five isles, five helms. Then nobody ever has to cut a chain again.',face:'calm',side:'l',cam:'close'},
 {who:'ILO',t:'And who can forge a helm for an isle?',face:'calm',side:'l'},
 {who:'OTTA',t:'Quench. They made the chains. It is at the end of this road.',face:'sad',side:'l',cam:'close',wait:1},
 {who:'OTTA',t:'I walked out on this road thirty years ago.',face:'sad',side:'l'},
 {who:'ILO',t:'Did you close the door behind you?',face:'calm',side:'l'},
 {who:'OTTA',t:'They closed it. Quite hard.',face:'calm',side:'l',cam:'close',wait:1.2},
 {who:'BRISA',t:'Teo. Say something.',face:'sad',side:'l'},
 {who:'TEO',t:'It is cold.',face:'sad',side:'l',cam:'close',wait:1.6},
 {who:'OTTA',t:'Four days without a joke. I keep count on the lid.',face:'sad',side:'l'}]},
{id:'b_16_1_boots',kind:'bubble',when:'in 16-1 nobody is in the boots',sec:3,lines:[
 {who:'ILO',t:'A line of boot prints. And nobody is in the boots.',face:'surprised'}]},
{id:'b_16_1_caps',kind:'bubble',when:'in 16-1 six caps',sec:2.8,lines:[
 {who:'OTTA',t:'Six more, with little blue caps. Somebody knitted those.',face:'surprised'}]},
{id:'b_16_1_ice',kind:'bubble',when:'in 16-1 your own ice',sec:3,lines:[
 {who:'BRISA',t:'That was our own step! It is ice now. Take a new way.',face:'angry'}]},
{id:'b_16_1_last',kind:'bubble',when:'in 16-1 your last steps',sec:3,lines:[
 {who:'ANSELM',t:'It walks in our steps. It wants to be led somewhere.',face:'surprised'}]},
{id:'b_16_1_right',kind:'bubble',when:'in 16-1 right into it',sec:2.8,lines:[
 {who:'OTTA',t:'And it follows us right into it. Oh, you poor polite thing.',face:'sad'}]},
{id:'b_16_1_quiet',kind:'bubble',when:'in 16-1 quiet',sec:3.2,lines:[
 {who:'OTTA',t:'A tin cup, frozen in. There is a K on it. Half of the town was a K.',face:'sad'}]},
{id:'b_16_1_lost',kind:'bubble',when:'in 16-1 lost',sec:2.8,lines:[
 {who:'NIM',t:'I saw you slide. All the way back to me. Shall I warm the pot?',face:'sad'}]},
{id:'sc_1601b',kind:'scene',when:'after 16-1',place:'whiteslope',bg:'poles16',light:'morning',music:'calm',lines:[
 {who:'ANSELM',t:'Somebody cleared this snow. One hour ago.',face:'surprised',side:'r'},
 {who:'OTTA',t:'Nobody lives here, love.',face:'calm',side:'l'},
 {who:'BRISA',t:'The edge is straight as a ruler. Not one stone lies on the road.',face:'surprised',side:'l'},
 {who:'ILO',t:'No track either. No wheel, no foot. It is the cleanest road I ever saw.',face:'calm',side:'l'},
 {who:'BRISA',t:'I know this kind of road. Somebody keeps it, and somebody never sleeps.',face:'sad',side:'l',cam:'close',wait:1.2}]},
/* ================================================================= 16-2 Hands in the Snow */
{id:'sc_1602a',kind:'scene',when:'before 16-2',place:'gloveshed',bg:'shed16',light:'dark',music:'calm',lines:[
 {who:'OTTA',t:'Forty pegs. I know this shed.',face:'surprised',side:'l',do:'enters',wait:1},
 {who:'OTTA',t:'We met here in the winter of the strike. Every night, for eleven weeks.',face:'calm',side:'l'},
 {who:'ILO',t:'What did you talk about?',face:'calm',side:'r'},
 {who:'OTTA',t:'About bread. About hours. Mostly about who had to fetch the wood.',face:'happy',side:'l'},
 {who:'BRISA',t:'The stove is cold, and that lamp will not last. Who fetches the wood?',face:'calm',side:'r'},
 {who:'MITTENS',t:'WE VOTE ON THAT.',face:'calm',side:'r',cam:'place',snd:'vote_thumb',wait:1.2},
 {who:'ILO',t:'The gloves are talking. I write that down, and I do not add a remark.',face:'surprised',side:'r'}]},
{id:'b_16_2_forty',kind:'bubble',when:'in 16-2 forty mittens',sec:3,lines:[
 {who:'OTTA',t:'Forty mittens. They heard every speech we made. Loves, the strike is over!',face:'surprised'}]},
{id:'b_16_2_goes',kind:'bubble',when:'in 16-2 the meeting goes on',sec:2.8,lines:[
 {who:'MITTENS',t:'POINT STILL. THE STRANGERS AT THE STOVE.',face:'calm'}]},
{id:'b_16_2_dry',kind:'bubble',when:'in 16-2 dry wood',sec:2.6,lines:[
 {who:'OTTA',t:'Dry wood! Under your arm with it, and to the stove.',face:'happy'}]},
{id:'b_16_2_three',kind:'bubble',when:'in 16-2 three logs',sec:2.6,lines:[
 {who:'BRISA',t:'Three. Three more, then we can feel our hands again.',face:'calm'}]},
{id:'b_16_2_more',kind:'bubble',when:'in 16-2 more wood',sec:2.4,lines:[
 {who:'OTTA',t:'More wood, dears. This stove was always greedy.',face:'happy'}]},
{id:'b_16_2_low',kind:'bubble',when:'in 16-2 the lamp is low',sec:2.8,lines:[
 {who:'ILO',t:'The lamp gets small. We should be quick, and I say that calmly.',face:'surprised'}]},
{id:'b_16_2_out',kind:'bubble',when:'in 16-2 the lamp is out',sec:3,lines:[
 {who:'BRISA',t:'The lamp is out! The cold bites now. Bring the last logs, fast!',face:'hurt'}]},
{id:'b_16_2_two',kind:'bubble',when:'in 16-2 two against two',sec:3,lines:[
 {who:'ILO',t:'Two against two. Now they argue. I know this from the office.',face:'happy'}]},
{id:'b_16_2_twice',kind:'bubble',when:'in 16-2 twice even',sec:2.8,lines:[
 {who:'OTTA',t:'Even again! We lost whole evenings like that.',face:'happy'}]},
{id:'b_16_2_favour',kind:'bubble',when:'in 16-2 all in favour',sec:2.8,lines:[
 {who:'MITTENS',t:'ALL IN FAVOUR?',face:'angry'}]},
{id:'b_16_2_no',kind:'bubble',when:'in 16-2 the vote is no',sec:2.8,lines:[
 {who:'BRISA',t:'I vote no.',face:'proud'}]},
{id:'b_16_2_burns',kind:'bubble',when:'in 16-2 the stove burns',sec:3,lines:[
 {who:'OTTA',t:'There. Do you hear it? That is the best sound in the whole north.',face:'happy'}]},
{id:'b_16_2_quiet',kind:'bubble',when:'in 16-2 quiet',sec:3.2,lines:[
 {who:'OTTA',t:'A list of names on the wall. Twenty families. Mine is the fourth.',face:'sad'}]},
{id:'b_16_2_lost',kind:'bubble',when:'in 16-2 lost',sec:2.8,lines:[
 {who:'MITTENS',t:'CARRIED. WITH ONE VOTE AGAINST.',face:'calm'}]},
{id:'sc_1602b',kind:'scene',when:'after 16-2',place:'gloveshed',bg:'shed16',light:'gold',music:'calm',lines:[
 {who:'OTTA',t:'We ran out in the middle of a vote, you know. The constables stood at the door.',face:'sad',side:'l'},
 {who:'OTTA',t:'Nobody closed the meeting. So they stayed.',face:'sad',side:'l',cam:'close',wait:1.4},
 {who:'BRISA',t:'Then close it.',face:'calm',side:'r',wait:1},
 {who:'OTTA',t:'Dear comrades. It is late. The meeting is closed. Thank you for coming.',face:'calm',side:'l',cam:'close',wait:1.6},
 {who:'MITTENS',t:'AYE.',face:'calm',side:'r',cam:'place',snd:'mittens_home',wait:1.8},
 {who:'ILO',t:'Forty gloves, forty pegs. And one in your pocket, Otta.',face:'surprised',side:'r'},
 {who:'OTTA',t:'That one always voted against. It comes with us.',face:'happy',side:'l',wait:1}]},
/* ================================================================= 16-3 Quench, Nine Miles */
{id:'sc_1603a',kind:'scene',when:'before 16-3',place:'whiteslope',bg:'poles16',light:'gold',music:'calm',lines:[
 {who:'ILO',t:'QUENCH 9. That is the third time that Quench is nine miles away.',face:'surprised',side:'l'},
 {who:'BRISA',t:'And that crooked pole. I have seen it three times too.',face:'angry',side:'l'},
 {who:'ANSELM',t:'The stone breathes. Very softly. Like somebody who hopes that you do not hear it.',face:'calm',side:'r'},
 {who:'TEO',t:'It has legs.',face:'calm',side:'l',cam:'close',wait:1},
 {who:'BRISA',t:'What?',face:'surprised',side:'l'},
 {who:'TEO',t:'The milestone. Two. Short ones.',face:'calm',side:'l',cam:'close',snd:'stone_steps',wait:1.4},
 {who:'OTTA',t:'Any other day he would have made something out of that.',face:'sad',side:'l',wait:1}]},
{id:'b_16_3_nine',kind:'bubble',when:'in 16-3 quench nine',sec:2.8,lines:[
 {who:'STILL',t:'QUENCH. STILL.',face:'calm'}]},
{id:'b_16_3_walks',kind:'bubble',when:'in 16-3 it walks away',sec:3,lines:[
 {who:'ILO',t:'It runs away from us. Then we stand still. Nobody runs from people who stand.',face:'calm'}]},
{id:'b_16_3_only',kind:'bubble',when:'in 16-3 only nine more',sec:2.8,lines:[
 {who:'STILL',t:'ONLY STILL MORE!',face:'angry'}]},
{id:'b_16_3_seat',kind:'bubble',when:'in 16-3 have a seat',sec:3,lines:[
 {who:'STILL',t:'HAVE A SEAT?',face:'happy'}]},
{id:'b_16_3_again',kind:'bubble',when:'in 16-3 sit down again',sec:2.8,lines:[
 {who:'OTTA',t:'It bends its knees again. It really wants us to sit down.',face:'surprised'}]},
{id:'b_16_3_pole',kind:'bubble',when:'in 16-3 the pole breaks',sec:2.8,lines:[
 {who:'BRISA',t:'Right into the pole! It cannot stop when it runs.',face:'proud'}]},
{id:'b_16_3_second',kind:'bubble',when:'in 16-3 the second pole',sec:2.6,lines:[
 {who:'ILO',t:'The second pole. Somebody will send us a bill.',face:'calm'}]},
{id:'b_16_3_more',kind:'bubble',when:'in 16-3 one more pole',sec:2.4,lines:[
 {who:'OTTA',t:'One more. Poor head!',face:'surprised'}]},
{id:'b_16_3_same',kind:'bubble',when:'in 16-3 the same pole',sec:2.8,lines:[
 {who:'ILO',t:'The pole stands again. It is the same one. We really walk in a circle.',face:'surprised'}]},
{id:'b_16_3_nosnow',kind:'bubble',when:'in 16-3 no snow for you',sec:2.6,lines:[
 {who:'BRISA',t:'Keep your snow. We have enough.',face:'proud'}]},
{id:'b_16_3_notyet',kind:'bubble',when:'in 16-3 do not go yet',sec:3,lines:[
 {who:'STILL',t:'DO NOT GO YET. IT IS STILL STILL.',face:'sad'}]},
{id:'b_16_3_quiet',kind:'bubble',when:'in 16-3 quiet',sec:3.2,lines:[
 {who:'OTTA',t:'One small boot, tied with a bean string. Somebody here is walking on one sock.',face:'sad'}]},
{id:'b_16_3_lost',kind:'bubble',when:'in 16-3 lost',sec:2.8,lines:[
 {who:'STILL',t:'YOU ARE SITTING. GOOD. STAY.',face:'happy'}]},
{id:'sc_1603b',kind:'scene',when:'after 16-3',place:'whiteslope',bg:'poles16',light:'gold',music:'calm',lines:[
 {who:'OTTA',t:'Look at the top. It is worn round, like an old chair. Everybody sat here once.',face:'calm',side:'l'},
 {who:'OTTA',t:'Move over, love. My feet hurt too.',face:'happy',side:'l',snd:'sits_down',wait:1.6},
 {who:'STILL',t:'STILL MILES. AND THEN YOU GO.',face:'sad',side:'r',cam:'place',wait:1.2},
 {who:'OTTA',t:'Then we go. But first I take off my boots, and we talk a little.',face:'calm',side:'l',cam:'close',wait:1.4},
 {who:'BRISA',t:'Ask it who else is walking in this circle.',face:'calm',side:'l'},
 {who:'STILL',t:'SIX. THEY SING.',face:'calm',side:'r',cam:'place',wait:1.4},
 {who:'BRISA',t:'How long?',face:'surprised',side:'l',cam:'close'},
 {who:'STILL',t:'NINETEEN.',face:'sad',side:'r',cam:'place',wait:1.4},
 {who:'ILO',t:'Hours?',face:'surprised',side:'l',wait:1.8}]},
/* ================================================================= 16-4 Left, Right, Left */
{id:'sc_1604a',kind:'scene',when:'before 16-4',place:'icewall',bg:'icewall16',light:'morning',music:'calm',lines:[
 {who:'FENNA',t:'Halt! Who is there? Please say somebody.',face:'hurt',side:'r',do:'enters',wait:1.2},
 {who:'BRISA',t:'Somebody. Harbour Guard, Lowbell. Are you the lost patrol?',face:'calm',side:'l'},
 {who:'FENNA',t:'We are not lost. Quench is nine miles that way.',face:'proud',side:'r'},
 {who:'ILO',t:'How long have you walked?',face:'calm',side:'l'},
 {who:'FENNA',t:'Nineteen days.',face:'calm',side:'r',cam:'close',wait:1.4},
 {who:'BRISA',t:'The milestone walks, Sergeant. We have met it.',face:'sad',side:'l'},
 {who:'FENNA',t:'...',face:'surprised',side:'r',cam:'close',wait:2},
 {who:'FENNA',t:'Nobody tells the others.',face:'sad',side:'r',cam:'close',wait:1.4},
 {who:'PATROL',t:'Sergeant! Are they from Quench? Is it far?',face:'happy',side:'r',cam:'place'},
 {who:'FENNA',t:'Not any more. Eyes on the road! Left, right, left!',face:'proud',side:'r'}]},
{id:'b_16_4_ici',kind:'bubble',when:'in 16-4 icicles',sec:3,lines:[
 {who:'ANSELM',t:'Those icicles have ears. Do nothing loud, or walk on at once.',face:'surprised'}]},
{id:'b_16_4_listen',kind:'bubble',when:'in 16-4 the ice listens',sec:2.8,lines:[
 {who:'FENNA',t:'Report: more ice. Morale: whispering.',face:'calm'}]},
{id:'b_16_4_above',kind:'bubble',when:'in 16-4 ice above',sec:2.8,lines:[
 {who:'FENNA',t:'Patrol, halt! Ice above! We wait until it is down.',face:'surprised'}]},
{id:'b_16_4_heard',kind:'bubble',when:'in 16-4 it heard that',sec:2.8,lines:[
 {who:'ILO',t:'It heard that! Out of the red ring!',face:'surprised'}]},
{id:'b_16_4_sticks',kind:'bubble',when:'in 16-4 it sticks',sec:2.8,lines:[
 {who:'BRISA',t:'Now it sticks in the floor. Hit it before it climbs up again!',face:'proud'}]},
{id:'b_16_4_falls',kind:'bubble',when:'in 16-4 one of them falls',sec:3,lines:[
 {who:'FENNA',t:'Man down! No. Man sits. Up you get, my girl. Left, right.',face:'hurt'}]},
{id:'b_16_4_another',kind:'bubble',when:'in 16-4 another one falls',sec:2.6,lines:[
 {who:'PATROL',t:'I am fine, Sergeant! I only lie here to look at the sky!',face:'happy'}]},
{id:'b_16_4_hut',kind:'bubble',when:'in 16-4 the hut',sec:2.8,lines:[
 {who:'PATROL',t:'The hut! Sergeant, that is our hut!',face:'happy'}]},
{id:'b_16_4_home',kind:'bubble',when:'in 16-4 they are home',sec:3,lines:[
 {who:'FENNA',t:'One, two, three, four, five. Again. One, two, three, four, five.',face:'sad'}]},
{id:'b_16_4_quiet',kind:'bubble',when:'in 16-4 quiet',sec:3.2,lines:[
 {who:'ILO',t:'A biscuit, wrapped in a page. "For the sergeant. She says she is not hungry."',face:'sad'}]},
{id:'b_16_4_lost',kind:'bubble',when:'in 16-4 lost',sec:2.8,lines:[
 {who:'FENNA',t:'Report: we start again. We are good at that.',face:'calm'}]},
{id:'sc_1604b',kind:'scene',when:'after 16-4',place:'icewall',bg:'hut16',light:'night',music:'sad',lines:[
 {who:'FENNA',t:'I knew it after the third day. The same crooked pole.',face:'sad',side:'r',cam:'close',wait:1.4},
 {who:'BRISA',t:'You did not tell them.',face:'calm',side:'l'},
 {who:'FENNA',t:'They were singing. You do not stop five people who sing.',face:'sad',side:'r',cam:'close',wait:1.6},
 {who:'TEO',t:'How did you do that? Nineteen days. With a face like everything is fine.',face:'sad',side:'l',cam:'close',wait:1.2},
 {who:'FENNA',t:'One day at a time. And at night I counted them.',face:'calm',side:'r',wait:1.4},
 {who:'TEO',t:'Yes. That is how I do it too.',face:'sad',side:'l',cam:'close',wait:1.8}]},
/* ================================================================= 16-5 Soup for Six */
{id:'sc_1605a',kind:'scene',when:'before 16-5',place:'icewall',bg:'hut16',light:'night',music:'calm',lines:[
 {who:'OTTA',t:'Who is hungry?',face:'happy',side:'l',do:'enters',wait:1.2},
 {who:'FENNA',t:'There is a rule about soup from strangers.',face:'calm',side:'r',wait:1},
 {who:'FENNA',t:'I forget it.',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'OTTA',t:'Barley, one onion, and a lot of nothing. Ninety seconds more, then it is a soup.',face:'calm',side:'l'},
 {who:'PATROL',t:'We do not stare, madam! We only look at the pot!',face:'happy',side:'r',cam:'place'},
 {who:'FENNA',t:'Our own kitchen ran away on day two. Since then it feeds everybody but us.',face:'angry',side:'r'},
 {who:'ILO',t:'I hear wheels. And a lid that claps.',face:'surprised',side:'l',snd:'lid_claps',wait:1.4}]},
{id:'b_16_5_six',kind:'bubble',when:'in 16-5 soup for six',sec:3,lines:[
 {who:'OTTA',t:'Nobody touches that pot! It is for six.',face:'angry'}]},
{id:'b_16_5_w2',kind:'bubble',when:'in 16-5 wave 2',sec:2.4,lines:[
 {who:'BRISA',t:'More of them. They smell the barley.',face:'calm'}]},
{id:'b_16_5_w3',kind:'bubble',when:'in 16-5 wave 3',sec:2.8,lines:[
 {who:'KITCHEN',t:'HUNGRY? YOU LOOK HUNGRY. EVERYBODY LOOKS HUNGRY.',face:'happy'}]},
{id:'b_16_5_w4',kind:'bubble',when:'in 16-5 wave 4',sec:2.4,lines:[
 {who:'FENNA',t:'Report: they come from both sides. Morale: hungry.',face:'calm'}]},
{id:'b_16_5_w5',kind:'bubble',when:'in 16-5 wave 5',sec:2.4,lines:[
 {who:'MITTENS',t:'WE MOVE THAT THE SOUP IS OURS.',face:'calm'}]},
{id:'b_16_5_w6',kind:'bubble',when:'in 16-5 wave 6',sec:2.4,lines:[
 {who:'OTTA',t:'The last of them, loves! It thickens!',face:'happy'}]},
{id:'b_16_5_eat',kind:'bubble',when:'in 16-5 they eat the soup',sec:2.8,lines:[
 {who:'OTTA',t:'They have their caps in my soup! Away from there!',face:'angry'}]},
{id:'b_16_5_third',kind:'bubble',when:'in 16-5 one third is gone',sec:2.6,lines:[
 {who:'FENNA',t:'One third is gone. We have lived on less. Hold.',face:'calm'}]},
{id:'b_16_5_empty',kind:'bubble',when:'in 16-5 almost empty',sec:2.8,lines:[
 {who:'OTTA',t:'I can see the bottom! Get them off my pot!',face:'hurt'}]},
{id:'b_16_5_thirty',kind:'bubble',when:'in 16-5 thirty more',sec:2.6,lines:[
 {who:'OTTA',t:'Thirty more seconds. It smells of soup already.',face:'happy'}]},
{id:'b_16_5_one',kind:'bubble',when:'in 16-5 bowl one',sec:2.8,lines:[
 {who:'KITCHEN',t:'ONE BOWL. BETTER?',face:'happy'}]},
{id:'b_16_5_two',kind:'bubble',when:'in 16-5 bowl two',sec:2.8,lines:[
 {who:'ILO',t:'The second bowl. Now it is strong, and it can hardly walk.',face:'surprised'}]},
{id:'b_16_5_bthree',kind:'bubble',when:'in 16-5 bowl three',sec:2.8,lines:[
 {who:'OTTA',t:'Three bowls, and it sleeps. I could have told you that.',face:'happy'}]},
{id:'b_16_5_ready',kind:'bubble',when:'in 16-5 the soup is ready',sec:3,lines:[
 {who:'OTTA',t:'Spoons out! It is ready!',face:'happy'}]},
{id:'b_16_5_quiet',kind:'bubble',when:'in 16-5 quiet',sec:3.2,lines:[
 {who:'ILO',t:'Marks on the door post. Five heights, five names. The last one grew in here.',face:'calm'}]},
{id:'b_16_5_lost',kind:'bubble',when:'in 16-5 lost',sec:2.8,lines:[
 {who:'FENNA',t:'Report: no soup. Second report: she is already peeling another onion.',face:'sad'}]},
{id:'sc_1605b',kind:'scene',when:'after 16-5',place:'icewall',bg:'hut16',light:'night',music:'calm',lines:[
 {who:'PATROL',t:'Is there more? Sorry. Is there more, please?',face:'happy',side:'r',cam:'place'},
 {who:'OTTA',t:'There is always more, dear. That is what the ladle is for.',face:'happy',side:'l'},
 {who:'FENNA',t:'You are Otta Barrowe. The soup lady.',face:'surprised',side:'r',cam:'close',wait:1.2},
 {who:'OTTA',t:'Who says that?',face:'surprised',side:'l'},
 {who:'FENNA',t:'There is a song. Every child in Quench knows it.',face:'happy',side:'r',wait:1},
 {who:'OTTA',t:'About me? But we lost, love. We lost everything.',face:'sad',side:'l',cam:'close',wait:1.6},
 {who:'FENNA',t:'... I think that you should hear that from somebody in the town.',face:'calm',side:'r',wait:1.6}]},
/* ================================================================= 16-6 Pushed Aside */
{id:'sc_1606a',kind:'scene',when:'before 16-6',place:'snowwalls',bg:'walls16',light:'day',music:'calm',lines:[
 {who:'ILO',t:'Those walls are as high as two houses. Is that all snow?',face:'surprised',side:'l'},
 {who:'FENNA',t:'Thirty winters. The Plough pushes it to the side, every morning before breakfast.',face:'calm',side:'r'},
 {who:'BRISA',t:'What plough?',face:'surprised',side:'l'},
 {who:'FENNA',t:'You will meet it. Stand beside the road when you do.',face:'calm',side:'r',wait:1},
 {who:'ANSELM',t:'One of these walls has turned its back on us. On purpose.',face:'surprised',side:'l',snd:'snow_sigh',wait:1.4}]},
{id:'b_16_6_narrow',kind:'bubble',when:'in 16-6 narrow',sec:2.8,lines:[
 {who:'FENNA',t:'It leans on the road. We get less room every minute.',face:'surprised'}]},
{id:'b_16_6_back',kind:'bubble',when:'in 16-6 it turns its back',sec:3,lines:[
 {who:'SHOULDER',t:'NO, NO. IT IS NOTHING.',face:'sad'}]},
{id:'b_16_6_looks',kind:'bubble',when:'in 16-6 it looks round',sec:2.8,lines:[
 {who:'ILO',t:'It looks round! It wants to know if we are still here. Now!',face:'surprised'}]},
{id:'b_16_6_one',kind:'bubble',when:'in 16-6 caught 1',sec:2.6,lines:[
 {who:'BRISA',t:'Right in the nose. And there is room again.',face:'proud'}]},
{id:'b_16_6_two',kind:'bubble',when:'in 16-6 caught 2',sec:2.6,lines:[
 {who:'OTTA',t:'Again! Do not peep, love, if you are offended.',face:'happy'}]},
{id:'b_16_6_three',kind:'bubble',when:'in 16-6 caught 3',sec:2.6,lines:[
 {who:'ILO',t:'Three times. Now it is really insulted.',face:'happy'}]},
{id:'b_16_6_noroom',kind:'bubble',when:'in 16-6 no room',sec:2.8,lines:[
 {who:'FENNA',t:'Report: no more room! Hit it when it looks round!',face:'hurt'}]},
{id:'b_16_6_turns',kind:'bubble',when:'in 16-6 it turns round',sec:3,lines:[
 {who:'SHOULDER',t:'NOTHING? I WILL TELL YOU WHAT IT IS!',face:'angry'}]},
{id:'b_16_6_another',kind:'bubble',when:'in 16-6 and another thing',sec:2.6,lines:[
 {who:'SHOULDER',t:'AND ANOTHER THING!',face:'angry'}]},
{id:'b_16_6_out',kind:'bubble',when:'in 16-6 out of words',sec:2.8,lines:[
 {who:'OTTA',t:'It is out of words. That happens after thirty years.',face:'calm'}]},
{id:'b_16_6_quiet',kind:'bubble',when:'in 16-6 quiet',sec:3.2,lines:[
 {who:'FENNA',t:'A shovel with two notches. Mine. I lost it before I was a sergeant.',face:'surprised'}]},
{id:'b_16_6_lost',kind:'bubble',when:'in 16-6 lost',sec:2.8,lines:[
 {who:'SHOULDER',t:'I SAID NOTHING. NOBODY ASKED.',face:'sad'}]},
{id:'sc_1606b',kind:'scene',when:'after 16-6',place:'snowwalls',bg:'walls16',light:'day',music:'sad',lines:[
 {who:'OTTA',t:'So. What is wrong?',face:'calm',side:'l',cam:'close',wait:1.4},
 {who:'SHOULDER',t:'NOTHING.',face:'sad',side:'r',cam:'place',wait:1.2},
 {who:'OTTA',t:'Thirty years of nothing. That is a lot.',face:'sad',side:'l',cam:'close',wait:1.4},
 {who:'SHOULDER',t:'... I ONLY WANTED TO LIE DOWN.',face:'sad',side:'r',cam:'place',wait:1.8},
 {who:'OTTA',t:'And every morning somebody pushed you. And nobody said sorry.',face:'sad',side:'l',cam:'close',wait:1.2},
 {who:'OTTA',t:'I am sorry, love. Lie down.',face:'calm',side:'l',cam:'close',snd:'snow_lies_down',wait:2.4},
 {who:'ILO',t:'The road is twice as wide. We should say sorry to more things.',face:'calm',side:'r',wait:1.2}]},
/* ================================================================= 16-7 Whisper Pass */
{id:'sc_1607a',kind:'scene',when:'before 16-7',place:'snowwalls',bg:'shelf16',light:'morning',music:'calm',lines:[
 {who:'ILO',t:'"Please think quietly." Who puts up such a board?',face:'surprised',side:'l'},
 {who:'FENNA',t:'Somebody who lost a house down there. Look up. Slowly.',face:'calm',side:'r',wait:1.4},
 {who:'BRISA',t:'The whole mountain hangs over us.',face:'surprised',side:'l',cam:'close',wait:1.2},
 {who:'FENNA',t:'It sleeps. One loud skill is all right. Five are not.',face:'calm',side:'r'},
 {who:'BRISA',t:'Then Auto stays off. We use a skill only when we must.',face:'calm',side:'l'},
 {who:'ANSELM',t:'Oh, this is my favourite road in the world.',face:'happy',side:'l',cam:'close',wait:1}]},
{id:'b_16_7_please',kind:'bubble',when:'in 16-7 please think quietly',sec:3,lines:[
 {who:'ANSELM',t:'Softly now. Every skill is a shout here.',face:'calm'}]},
{id:'b_16_7_think',kind:'bubble',when:'in 16-7 think quietly',sec:2.8,lines:[
 {who:'FENNA',t:'Report. In a whisper: more of them.',face:'calm'}]},
{id:'b_16_7_loud',kind:'bubble',when:'in 16-7 too loud',sec:2.8,lines:[
 {who:'ILO',t:'Too loud! It moved up there. Wait a little.',face:'surprised'}]},
{id:'b_16_7_shelf',kind:'bubble',when:'in 16-7 the shelf moves',sec:3,lines:[
 {who:'BRISA',t:'It comes down! Out of the white stripes!',face:'hurt'}]},
{id:'b_16_7_again',kind:'bubble',when:'in 16-7 the shelf again',sec:2.8,lines:[
 {who:'FENNA',t:'Again! Whoever that was: think of a pillow!',face:'angry'}]},
{id:'b_16_7_outof',kind:'bubble',when:'in 16-7 out of the pass',sec:2.8,lines:[
 {who:'OTTA',t:'There is the end. On your toes, loves. On your toes.',face:'happy'}]},
{id:'b_16_7_quiet',kind:'bubble',when:'in 16-7 quiet',sec:3.2,lines:[
 {who:'ANSELM',t:'The back of the board says: thank you. In very small letters.',face:'happy'}]},
{id:'b_16_7_lost',kind:'bubble',when:'in 16-7 lost',sec:2.8,lines:[
 {who:'PATROL',t:'We dig you out, sir! Quietly, sir!',face:'happy'}]},
{id:'sc_1607b',kind:'scene',when:'after 16-7',place:'snowwalls',bg:'shelf16',light:'gold',music:'sad',lines:[
 {who:'ILO',t:'Teo. Your phone. It says Ina.',face:'surprised',side:'r',snd:'phone_hums',wait:1.6},
 {who:'TEO',t:'...',face:'hurt',side:'l',cam:'close',wait:1.6},
 {who:'TEO',t:'Hey.',face:'sad',side:'l',cam:'close',wait:1.2},
 {who:'INA',t:'Four days, Teo! Four! Do you eat?',face:'angry',side:'r',cam:'place'},
 {who:'TEO',t:'There is soup.',face:'sad',side:'l',cam:'close',wait:1.2},
 {who:'INA',t:'Good. Now say something stupid. You always say something stupid.',face:'calm',side:'r',cam:'place',wait:1.4},
 {who:'TEO',t:'I ... Somebody trusted me with a very big thing, Ina. And I let it fall.',face:'hurt',side:'l',cam:'close',wait:2},
 {who:'INA',t:'Was somebody under it?',face:'surprised',side:'r',cam:'place',wait:1.6},
 {who:'TEO',t:'No. Nobody. We counted.',face:'sad',side:'l',cam:'close',wait:1.8},
 {who:'INA',t:'Then you held it exactly long enough. Eat your soup.',face:'calm',side:'r',cam:'place',snd:'point',wait:2.4}]},
/* ================================================================= 16-8 Make Way */
{id:'sc_1608a',kind:'scene',when:'before 16-8',place:'lamptunnel',bg:'tunnel16',light:'dark',music:'tense',lines:[
 {who:'FENNA',t:'Last stretch. The snow tunnel. There are holes in the wall, for one reason.',face:'calm',side:'r'},
 {who:'ILO',t:'For which reason?',face:'calm',side:'l'},
 {who:'PLOUGH',t:'ROAD OPEN.',face:'calm',side:'r',cam:'place',snd:'plough_horn',wait:1.6},
 {who:'FENNA',t:'For that one.',face:'calm',side:'r',wait:1},
 {who:'BRISA',t:'One lamp. It comes from behind, and it is fast.',face:'surprised',side:'l'},
 {who:'FENNA',t:'It does not look down. It never does. When the horn sounds: into the wall!',face:'angry',side:'r'}]},
{id:'b_16_8_way',kind:'bubble',when:'in 16-8 they are in the way',sec:2.8,lines:[
 {who:'OTTA',t:'The whole meeting stands in the way. They will be pushed too.',face:'surprised'}]},
{id:'b_16_8_more',kind:'bubble',when:'in 16-8 more in the tunnel',sec:2.6,lines:[
 {who:'KITCHEN',t:'WARM TUNNEL! WHO WANTS SECONDS?',face:'happy'}]},
{id:'b_16_8_open',kind:'bubble',when:'in 16-8 road open',sec:2.8,lines:[
 {who:'PLOUGH',t:'ROAD OPEN. ROAD OPEN.',face:'calm'}]},
{id:'b_16_8_past',kind:'bubble',when:'in 16-8 it drives past',sec:2.8,lines:[
 {who:'ILO',t:'It said good morning to a pole. To us it said nothing.',face:'surprised'}]},
{id:'b_16_8_them',kind:'bubble',when:'in 16-8 it pushes them too',sec:2.8,lines:[
 {who:'BRISA',t:'It takes them all along. Good. Let it work for us.',face:'proud'}]},
{id:'b_16_8_pushed',kind:'bubble',when:'in 16-8 pushed',sec:2.8,lines:[
 {who:'BRISA',t:'That was the plough. Into the holes when you hear the horn!',face:'hurt'}]},
{id:'b_16_8_again',kind:'bubble',when:'in 16-8 pushed again',sec:2.8,lines:[
 {who:'OTTA',t:'Put into a snow bank, politely. Twice!',face:'angry'}]},
{id:'b_16_8_light',kind:'bubble',when:'in 16-8 the light at the end',sec:2.8,lines:[
 {who:'FENNA',t:'Daylight ahead. Report: five, and four guests.',face:'happy'}]},
{id:'b_16_8_quiet',kind:'bubble',when:'in 16-8 quiet',sec:3.2,lines:[
 {who:'TEO',t:'An old lamp, and the glass is cracked. I could ... No. Leave it. It still burns.',face:'sad'}]},
{id:'b_16_8_lost',kind:'bubble',when:'in 16-8 lost',sec:2.8,lines:[
 {who:'PLOUGH',t:'SNOW. MOVED. ROAD OPEN.',face:'calm'}]},
{id:'sc_1608b',kind:'scene',when:'after 16-8',place:'lamptunnel',bg:'tunnel16',light:'day',music:'sad',lines:[
 {who:'ILO',t:'It has a plate on its chest. I could read it when it drove past.',face:'surprised',side:'r'},
 {who:'BRISA',t:'An order?',face:'calm',side:'l'},
 {who:'ILO',t:'"Keep the road open until they come back." No name. The date is thirty years old.',face:'sad',side:'r',cam:'close',wait:2},
 {who:'OTTA',t:'...',face:'surprised',side:'l',cam:'close',wait:2},
 {who:'OTTA',t:'Twenty families walked out that evening. It means us.',face:'hurt',side:'l',cam:'close',wait:1.6},
 {who:'BRISA',t:'Every morning. For thirty years. And nobody told it to stop.',face:'sad',side:'l',wait:1.4},
 {who:'FENNA',t:'When somebody did come, it pushed them off the road. To keep it open. For you.',face:'sad',side:'r',wait:2}]},
/* ================================================================= 16-9 Road Open */
{id:'sc_1609a',kind:'scene',when:'before 16-9',place:'quenchgate',bg:'gate16',light:'night',music:'tense',lines:[
 {who:'FENNA',t:'The gate of Quench. And there it stands, like every evening.',face:'calm',side:'r'},
 {who:'PLOUGH',t:'ROAD OPEN. COUNTING. ... NOBODY.',face:'sad',side:'r',cam:'place',snd:'plough_lamp',wait:2},
 {who:'OTTA',t:'Here! We are here! Look down, love!',face:'hurt',side:'l',wait:1},
 {who:'PLOUGH',t:'SOMETHING ON THE ROAD.',face:'angry',side:'r',cam:'place',snd:'plough_horn',wait:1.2},
 {who:'BRISA',t:'It does not see people. It sees things that lie in the way.',face:'surprised',side:'l'},
 {who:'FENNA',t:'Four chocks hang on that frame. For the wheels. Nobody was ever fast enough.',face:'calm',side:'r'},
 {who:'BRISA',t:'We stop it. We do not break it. Otta?',face:'calm',side:'l',cam:'close',wait:1},
 {who:'OTTA',t:'When it stands still, I go. Alone. I am thirty years late.',face:'sad',side:'l',cam:'close',wait:1.8}]},
{id:'b_16_9_open',kind:'bubble',when:'in 16-9 road open',sec:2.8,lines:[
 {who:'PLOUGH',t:'ROAD OPEN. MAKE WAY.',face:'angry'}]},
{id:'b_16_9_lamp',kind:'bubble',when:'in 16-9 its lamp finds you',sec:3,lines:[
 {who:'BRISA',t:'The lamp! It drives where the lamp shines. Off the road!',face:'surprised'}]},
{id:'b_16_9_past',kind:'bubble',when:'in 16-9 it looks past us',sec:2.8,lines:[
 {who:'ILO',t:'Past us. It never looks to the side. Now is our time!',face:'proud'}]},
{id:'b_16_9_four',kind:'bubble',when:'in 16-9 four chocks',sec:3,lines:[
 {who:'FENNA',t:'You have the chocks! Wait for the blade, and turn your front to it!',face:'happy'}]},
{id:'b_16_9_more',kind:'bubble',when:'in 16-9 four more',sec:2.6,lines:[
 {who:'FENNA',t:'Four more, from the frame! Go!',face:'proud'}]},
{id:'b_16_9_stands',kind:'bubble',when:'in 16-9 it stands',sec:3,lines:[
 {who:'BRISA',t:'All four wheels! It stands!',face:'proud'}]},
{id:'b_16_9_stands2',kind:'bubble',when:'in 16-9 it stands again',sec:2.8,lines:[
 {who:'OTTA',t:'Stand still, you good old thing. Please.',face:'sad'}]},
{id:'b_16_9_remember',kind:'bubble',when:'in 16-9 it remembers them',sec:3,lines:[
 {who:'PLOUGH',t:'TWENTY FAMILIES. LEFT AT DUSK. NOT BACK YET.',face:'sad'}]},
{id:'b_16_9_heart',kind:'bubble',when:'in 16-9 a big heart',sec:3,lines:[
 {who:'PLOUGH',t:'BLADE DULL. LAMP WEAK. ROAD ... OPEN!',face:'hurt'}]},
{id:'b_16_9_turning',kind:'bubble',when:'in 16-9 turning place',sec:2.6,lines:[
 {who:'ILO',t:'It turns on the spot! Away from it!',face:'surprised'}]},
{id:'b_16_9_dizzy',kind:'bubble',when:'in 16-9 it is dizzy',sec:2.6,lines:[
 {who:'OTTA',t:'Round and round. Now it does not know where the road is.',face:'sad'}]},
{id:'b_16_9_morning',kind:'bubble',when:'in 16-9 good morning',sec:2.6,lines:[
 {who:'PLOUGH',t:'GOOD MORNING, POLE STILL.',face:'happy'}]},
{id:'b_16_9_light',kind:'bubble',when:'in 16-9 somebody in the light',sec:3.4,lines:[
 {who:'OTTA',t:'Somebody. Look down, love. I am on your road.',face:'calm'}]},
{id:'b_16_9_one',kind:'bubble',when:'in 16-9 one',sec:3.6,lines:[
 {who:'PLOUGH',t:'YOU ... CAME BACK? ... ONE.',face:'surprised'}]},
{id:'b_16_9_seven',kind:'bubble',when:'in 16-9 seven',sec:3.4,lines:[
 {who:'FENNA',t:'And six more, sir! With blisters!',face:'happy'}]},
{id:'b_16_9_quiet',kind:'bubble',when:'in 16-9 quiet',sec:3.2,lines:[
 {who:'OTTA',t:'A child\'s hat, on a nail beside the gate. It has hung there since that evening.',face:'sad'}]},
{id:'b_16_9_lost',kind:'bubble',when:'in 16-9 lost',sec:3,lines:[
 {who:'PLOUGH',t:'ROAD OPEN. ... NOBODY.',face:'sad'}]},
{id:'sc_1609b',kind:'scene',when:'after 16-9',order:1,place:'quenchgate',bg:'gate16',light:'gold',music:'sad',lines:[
 {who:'OTTA',t:'Thirty years late. I stopped for bread.',face:'sad',side:'l',cam:'close',wait:1.8},
 {who:'PLOUGH',t:'SEVEN. ... ENOUGH.',face:'happy',side:'r',cam:'place',snd:'plough_sighs',wait:2.4},
 {who:'ILO',t:'It parked. Look. It is quite crooked.',face:'surprised',side:'r',wait:1.2},
 {who:'BRISA',t:'Leave it crooked.',face:'calm',side:'l',cam:'close',wait:1.4},
 {who:'BRISA',t:'I would have driven on too. Every morning. Until somebody said: enough.',face:'sad',side:'l',cam:'close',wait:1.8},
 {who:'FENNA',t:'Nineteen days, Captain. I have one report left, and I do not know to whom.',face:'sad',side:'r',wait:1},
 {who:'BRISA',t:'To me.',face:'calm',side:'l',wait:1},
 {who:'FENNA',t:'Weather: snow. Morale: singing. Everybody is here.',face:'happy',side:'r',cam:'close',wait:2}]},
{id:'sc_1609c',kind:'scene',when:'after 16-9',order:2,place:'quenchgate',bg:'quench16',light:'night',music:'calm',lines:[
 {who:'OTTA',t:'There are the chimneys. Nobody talk for a minute.',face:'sad',side:'l',cam:'close',wait:2.8},
 {who:'OTTA',t:'...',face:'hurt',side:'l',cam:'close',wait:2.4},
 {who:'TEO',t:'It smells of bread.',face:'calm',side:'l',cam:'close',wait:1.8},
 {who:'OTTA',t:'Yes, love. It always did.',face:'happy',side:'l',cam:'close',wait:1.6},
 {who:'WINDOW',t:'Who is there, at this hour?',face:'surprised',side:'r',cam:'place',snd:'window_opens',wait:1.4},
 {who:'OTTA',t:'Somebody.',face:'calm',side:'l',cam:'close',wait:3}]}],
/* ================================================================= one line of help after a lost fight */
tips:{
 '16-1':'Your steps turn to ice after a moment. Always take a new way. Lead the heaps of snow over a red floor: they walk right into it.',
 '16-2':'You can carry four logs at once. Fetch them after each fight and bring them to the stove. When the lamp is out, the cold bites.',
 '16-3':'Stand still, and the milestone comes to you and bends its knees. That is the best moment to hit it. It breaks the poles when it charges.',
 '16-4':'Walk past an icicle, then wait. The patrol follows when the ice is down. After a skill, leave the red ring at once.',
 '16-5':'Tap the enemies that stand at the pot. When you hit them, they turn to you and forget the soup.',
 '16-6':'Its back is hard. Save your skills for the moment when the small round face looks over the shoulder.',
 '16-7':'Switch Auto off. The noise bar gets lower by itself, so use one skill, wait a little, and use the next.',
 '16-8':'When you hear the horn, tap the next hole in the wall. Your enemies stay on the road, and the Plough takes them along.',
 '16-9':'Fight beside the road, not on it. Take the four chocks and turn your front to the white star: then the Plough stands for five seconds.'},
/* ================================================================= at home, on the ship */
home:[
 {who:'OTTA',if:{done:'16-1',not_done:'16-9'},face:'sad',t:'This snow owes me a pair of boots.'},
 {who:'ANSELM',if:{done:'16-1',not_done:'16-9'},face:'happy',t:'Snow is the only weather that listens back.'},
 {who:'BRISA',if:{done:'16-1',not_done:'16-9'},face:'calm',t:'Somebody keeps this road. I would like to thank them. Carefully.'},
 {who:'OTTA',if:{done:'16-2'},face:'happy',t:'The mitten sits on the shelf beside the salt. I asked if it wants to stay. It voted against, and stayed.'},
 {who:'ILO',if:{done:'16-4'},face:'calm',t:'Five biscuits are in the lining of the sergeant\'s coat. The patrol asked me not to write that down. So I did not.'},
 {who:'TEO',if:{done:'16-7'},face:'calm',t:'I called Ina again. She did the talking. She is good at it.'},
 {who:'OTTA',if:{done:'16-7',not_done:'16-9'},face:'sad',t:'Six days. The lid is almost full. I have another lid.'},
 {who:'BRISA',if:{done:'16-9'},face:'sad',t:'It counted "nobody" for thirty years, and it still came back the next morning. I am not sure if that is brave. I do it too.'},
 {who:'ILO',if:{done:'16-9'},face:'happy',t:'It parks under the clock now. The baker puts a bun on its step every morning. In the evening the bun is gone.'},
 {who:'NIM',if:{done:'16-9'},face:'happy',t:'They thawed me with forty kettles. I have never been so clean. I squeak.'}],
/* ================================================================= the captain's log: one line for every stage */
journal:[
 {stage:'16-1',who:'FENNA',t:'Day 19. Weather: snow. Prints on the slope that are not ours. I tell nobody.'},
 {stage:'16-2',who:'FENNA',t:'Day 19. Light in the glove shed. Nobody has made a fire there for thirty years.'},
 {stage:'16-3',who:'FENNA',t:'Day 19. The crooked pole is broken. I am almost sad about it.'},
 {stage:'16-4',who:'FENNA',t:'Day 19. Met strangers. One of them told me the truth. Five of five at the hut.'},
 {stage:'16-5',who:'FENNA',t:'Day 19, evening. Soup. This report ends here.'},
 {stage:'16-6',who:'FENNA',t:'Day 20. The road is wider. Somebody said sorry to it.'},
 {stage:'16-7',who:'FENNA',t:'Day 20. (Written quietly.)'},
 {stage:'16-8',who:'FENNA',t:'Day 20. The Plough took no person along today. Only gloves.'},
 {stage:'16-9',who:'FENNA',t:'Day 20. Quench. Distance: none.'}]};
/* all chapters in one book */
(function(){var a=window.CH1,b=window.CH16,k;if(!a||a.with16)return;a.with16=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var T=window.HZAPP&&window.HZAPP.tips,q;if(!T){if(++n>600)clearInterval(t);return}clearInterval(t);for(q in b.tips)if(!T[q])T[q]=b.tips[q]},200)}})();
