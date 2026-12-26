/* The story of chapter 21, "Slackwater", the first of world 5. Same format as ch1.js (all fields: help in ch1.js). Load it AFTER ch1.js to ch20.js: the last lines join it to window.CH1.
   Brisa meets a town that was never tied to anything and learns that loose is not the same as lost. The Drover kept 210 isles so close that he crushed them, because one never came back; it came back every noon, and he counted in the evening.
   New with a face: JOSPER (63, decides things, untied shoe), JUNIA (17, street crier, speaks in capital letters), NELL (46, maps in chalk, says the time in every sentence), NONIE (8, owner of the isle Mine), WINIFRED (79, the Drover's daughter), VESTER (60, cook, was bosun of the Lantern Kite; three words at a time), WAT (34, pushes isles apart, long gaps). Only voices, in big letters: ACRE (an isle with a house), DROVER; RUSTLE says only "Mip". SELMA and SUVI come back (chapters 11 and 15).
   Paid back here: the 611 people of Tarpaulin (chapter 15), the quiet of chapter 20, the five helms (chapters 16 to 18).
   Planted here for later: somebody hums (chapter 22), Vester (chapter 23), the town leans = it can steer (chapters 23 and 25), the white spot on Nell's map (her quest). */
window.CH21={version:1,chapter:'c21',title:'Slackwater',
names:{JOSPER:'Josper Tidd',JUNIA:'Junia Rook',NELL:'Nell Chalkley',NONIE:'Nonie Pike',WINIFRED:'Winifred Lea',VESTER:'Vester Crane',WAT:'Wat Sedgley',ACRE:'The Friendly Acre',RUSTLE:'The Big Rustle',DROVER:'The Drover'},
scenes:[
/* ================================================================= 21-1 */
{id:'sc_2101a',kind:'scene',when:'before 21-1',order:1,place:'turnmeadow',bg:'deck21',light:'morning',music:'calm',lines:[
 {who:'ANSELM',t:'No wind. Not one breath, since yesterday evening.',face:'sad',side:'l',cam:'close',wait:2},
 {who:'TEO',t:'Is that not good? Quiet is good. I like quiet.',face:'calm',side:'l'},
 {who:'ANSELM',t:'I have listened to that storm for twenty years. It breathes in before it moves.',face:'calm',side:'l',wait:2},
 {who:'ISAURA',t:'Then it has made up its mind. Six days, and it is at Lowbell.',face:'calm',side:'r',cam:'close',wait:1.6},
 {who:'BRISA',t:'We have five helms in the hold. An isle that can steer can step out of its way.',face:'calm',side:'l'},
 {who:'ILO',t:'Yes. And nobody alive has ever steered an isle.',face:'calm',side:'l'},
 {who:'ISAURA',t:'The first builders could. They learned it in the Old Helm, and it floats somewhere down there.',face:'calm',side:'r'},
 {who:'TEO',t:'Down where? I see only grass. No, wait. The grass has houses on it.',face:'surprised',side:'l',cam:'place',wait:2},
 {who:'OTTA',t:'The Slack Isles, love. Nothing down there was ever tied to anything.',face:'happy',side:'l',wait:2.2}]},
{id:'sc_2101b',kind:'scene',when:'before 21-1',order:2,place:'turnmeadow',bg:'meadow21',light:'morning',music:'calm',lines:[
 {who:'NIM',t:'Fine landing! Where do I tie her up?',face:'happy',side:'r',cam:'place',wait:1.6},
 {who:'JOSPER',t:'You do not. We have no knots here.',face:'calm',side:'r',do:'enters'},
 {who:'BRISA',t:'Then what stops this town from floating away?',face:'surprised',side:'l'},
 {who:'JOSPER',t:'Nothing. We float away. Then we float back.',face:'calm',side:'r'},
 {who:'JUNIA',t:'GOOD MORNING! FISH STREET IS IN THE WEST! THE BAKER IS BELOW US!',face:'happy',side:'r',do:'enters'},
 {who:'TEO',t:'Did she just read out where the streets are?',face:'surprised',side:'l'},
 {who:'ISAURA',t:'Six days. And I like this town.',face:'happy',side:'r',cam:'close',wait:1.8},
 {who:'BRISA',t:'I do not. The ground is moving.',face:'calm',side:'l'},
 {who:'OTTA',t:'So does soup, love. It is still soup.',face:'calm',side:'l',wait:1.4},
 {who:'ILO',t:'Sir, we look for the Old Helm. Do you know where it is?',face:'calm',side:'l'},
 {who:'JOSPER',t:'Oh, yes. It is somewhere.',face:'calm',side:'r',wait:2.4}]},
{id:'b_21_1_knot',kind:'bubble',when:'in 21-1 no post and no ring',sec:3,lines:[
 {who:'NIM',t:'I threw the rope, and nobody caught it. That has never happened to me.',face:'surprised'}]},
{id:'b_21_1_bends',kind:'bubble',when:'in 21-1 the grass bends',sec:2.6,lines:[
 {who:'BRISA',t:'The grass bends down. And there is no wind! Turn to it!',face:'surprised'}]},
{id:'b_21_1_falls',kind:'bubble',when:'in 21-1 the whole group falls over',sec:2.8,lines:[
 {who:'TEO',t:'They all fell over! Like very small, very angry hay!',face:'happy'}]},
{id:'b_21_1_jump',kind:'bubble',when:'in 21-1 they all jump',sec:2.6,lines:[
 {who:'OTTA',t:'They jump together! Cheeky little things!',face:'hurt'}]},
{id:'b_21_1_normal',kind:'bubble',when:'in 21-1 that is not normal grass',sec:3,lines:[
 {who:'ILO',t:'That is only grass. It was always only grass. It has eyes.',face:'calm'}]},
{id:'b_21_1_more',kind:'bubble',when:'in 21-1 one more round meadow',sec:3,lines:[
 {who:'ANSELM',t:'Another meadow, and it turns too. My hat looks north. No, south.',face:'calm'}]},
{id:'b_21_1_wait',kind:'bubble',when:'in 21-1 wait for the gate',sec:3,lines:[
 {who:'JOSPER',t:'The gate? It comes past. Everything comes past, if you wait.',face:'calm'}]},
{id:'b_21_1_gate',kind:'bubble',when:'in 21-1 the gate comes past',sec:2.8,lines:[
 {who:'TEO',t:'A garden gate! It is leaving! Somebody be there!',face:'surprised'}]},
{id:'b_21_1_gone',kind:'bubble',when:'in 21-1 the gate is gone',sec:3,lines:[
 {who:'JOSPER',t:'Gone. No hurry. It will be here again in a moment.',face:'calm'}]},
{id:'b_21_1_in',kind:'bubble',when:'in 21-1 through the gate',sec:2.8,lines:[
 {who:'BRISA',t:'Through! Before the street changes its mind.',face:'calm'}]},
{id:'b_21_1_fish',kind:'bubble',when:'in 21-1 the gate to Fish Street',sec:3,lines:[
 {who:'JUNIA',t:'FISH STREET! MIND THE STEP! THERE WAS NO STEP YESTERDAY!',face:'happy'}]},
{id:'b_21_1_quiet',kind:'bubble',when:'in 21-1 quiet',sec:3.4,lines:[
 {who:'BRISA',t:'My rope. It just lies there. Nobody wants the other end.',face:'sad'}]},
{id:'b_21_1_lost',kind:'bubble',when:'in 21-1 lost',sec:3,lines:[
 {who:'OTTA',t:'The ground turns, so stand where it helps you. And watch for the star, love.',face:'calm'}]},
{id:'sc_2101c',kind:'scene',when:'after 21-1',place:'turnmeadow',bg:'chair21',light:'day',music:'calm',lines:[
 {who:'JOSPER',t:'Please sit down. No! Not there. That is the green chair.',face:'calm',side:'r',cam:'place',wait:1.8},
 {who:'TEO',t:'What happens if I sit in it?',face:'surprised',side:'l'},
 {who:'JOSPER',t:'Then you have to decide things. I sat down once to tie my shoe. That was eleven years ago.',face:'sad',side:'r',cam:'close',wait:2},
 {who:'ILO',t:'Your shoe is open, sir.',face:'calm',side:'l'},
 {who:'JOSPER',t:'Yes.',face:'calm',side:'r',wait:2.2},
 {who:'BRISA',t:'The Old Helm, Mr. Tidd. Who can tell us where it is?',face:'calm',side:'l'},
 {who:'JOSPER',t:'I can decide that. But first tell me what you want me to say.',face:'calm',side:'r'},
 {who:'BRISA',t:'Where it IS!',face:'angry',side:'l',wait:1.4},
 {who:'JOSPER',t:'Nell knows. She draws the maps. And Nell is, hm. Junia?',face:'calm',side:'r'},
 {who:'JUNIA',t:'NELL IS NORTH OF THE BAKER! UNTIL LUNCH!',face:'happy',side:'r',wait:1.4},
 {who:'NIM',t:'Excuse me. Where is my ship?',face:'surprised',side:'r'},
 {who:'JUNIA',t:'BEHIND THE SCHOOL! SHE LIKES IT THERE!',face:'happy',side:'r'},
 {who:'ISAURA',t:'I really like this town.',face:'happy',side:'r',cam:'close',wait:2.2}]},
/* ================================================================= 21-2 */
{id:'sc_2102a',kind:'scene',when:'before 21-2',place:'fishstreet',bg:'fish21',light:'day',music:'calm',lines:[
 {who:'JUNIA',t:'I SHOUT THE STREETS! THREE CORNERS! THEN I TAKE YOU TO NELL!',face:'happy',side:'r'},
 {who:'OTTA',t:'You do not have to shout, love. We stand right here.',face:'calm',side:'l'},
 {who:'JUNIA',t:'I AM NOT SHOUTING!',face:'surprised',side:'r',cam:'close',wait:1.4},
 {who:'JUNIA',t:'That was not shouting. THIS IS SHOUTING!',face:'calm',side:'r'},
 {who:'TEO',t:'My left ear has just closed for the day.',face:'hurt',side:'l'},
 {who:'JUNIA',t:'It is harder since the spring. The Shoos are everywhere. They push everybody into one heap.',face:'sad',side:'r'},
 {who:'ISAURA',t:'What is a Shoo?',face:'calm',side:'r'},
 {who:'JUNIA',t:'A small wind with a blue ribbon. It cannot stand it when somebody stands alone.',face:'calm',side:'r',wait:1.6},
 {who:'JUNIA',t:'And I stand on a stool.',face:'sad',side:'r',cam:'close',wait:1.8},
 {who:'BRISA',t:'Then we stand beside the stool.',face:'calm',side:'l'},
 {who:'JUNIA',t:'KEEP UP! I DO NOT WAIT! THE STREET DOES NOT WAIT EITHER!',face:'happy',side:'r'}]},
{id:'b_21_2_never',kind:'bubble',when:'in 21-2 she never waits',sec:3,lines:[
 {who:'TEO',t:'She does not wait! Does she know that there is a hole there?',face:'hurt'}]},
{id:'b_21_2_part',kind:'bubble',when:'in 21-2 the streets part',sec:2.8,lines:[
 {who:'BRISA',t:'The streets part! Back from the edge!',face:'surprised'}]},
{id:'b_21_2_touch',kind:'bubble',when:'in 21-2 wait until the streets touch',sec:3,lines:[
 {who:'ILO',t:'Wait. It comes back. It came back for the baker, too.',face:'calm'}]},
{id:'b_21_2_fish',kind:'bubble',when:'in 21-2 Fish Street is in the west',sec:3,lines:[
 {who:'JUNIA',t:'FISH STREET IS IN THE WEST! THE FISH IS FROM YESTERDAY!',face:'happy'}]},
{id:'b_21_2_lamp',kind:'bubble',when:'in 21-2 Lamp Street is upside down',sec:3.2,lines:[
 {who:'JUNIA',t:'LAMP STREET IS UPSIDE DOWN UNTIL TWO! HOLD YOUR SOUP!',face:'happy'}]},
{id:'b_21_2_low',kind:'bubble',when:'in 21-2 Low Street is above you',sec:3.2,lines:[
 {who:'JUNIA',t:'LOW STREET IS ABOVE YOU! GOOD MORNING, LOW STREET!',face:'happy'}]},
{id:'b_21_2_heap',kind:'bubble',when:'in 21-2 pushed into one heap',sec:3,lines:[
 {who:'TEO',t:'It pushed me into Anselm!',face:'surprised'},
 {who:'ANSELM',t:'Good day.',face:'calm'}]},
{id:'b_21_2_hear',kind:'bubble',when:'in 21-2 everybody hears her',sec:2.8,lines:[
 {who:'ILO',t:'Everybody hears her. Our enemies, too.',face:'calm'}]},
{id:'b_21_2_hit',kind:'bubble',when:'in 21-2 Junia is hit',sec:2.8,lines:[
 {who:'JUNIA',t:'OW! THAT WAS RUDE! RUDE STREET IS IN THE WEST, TOO!',face:'angry'}]},
{id:'b_21_2_stay',kind:'bubble',when:'in 21-2 stay close to her',sec:2.8,lines:[
 {who:'BRISA',t:'Closer to her! Nobody gets to that stool!',face:'calm'}]},
{id:'b_21_2_corner',kind:'bubble',when:'in 21-2 one corner is left',sec:3,lines:[
 {who:'OTTA',t:'One corner is left. I can smell coffee.',face:'calm'}]},
{id:'b_21_2_quiet',kind:'bubble',when:'in 21-2 quiet',sec:3.4,lines:[
 {who:'OTTA',t:'A cat on a chimney pot. He looks at us like a landlord.',face:'happy'}]},
{id:'b_21_2_lost',kind:'bubble',when:'in 21-2 lost',sec:3,lines:[
 {who:'JUNIA',t:'I HAD IT UNDER CONTROL! Nearly. Stay beside my stool next time.',face:'calm'}]},
{id:'sc_2102b',kind:'scene',when:'after 21-2',place:'fishstreet',bg:'low21',light:'gold',music:'calm',lines:[
 {who:'SELMA',t:'Forty in this street. And the cat. I write to the others every evening.',face:'calm',side:'r',cam:'place',do:'enters',wait:1.8},
 {who:'TEO',t:'Selma!',face:'surprised',side:'l',cam:'close',wait:1.2},
 {who:'SUVI',t:'Mister Teo! Our house was over there this morning! Now it is here!',face:'happy',side:'r',do:'enters'},
 {who:'TEO',t:'Suvi. Is that all right for you? After everything?',face:'sad',side:'l'},
 {who:'SUVI',t:'This one goes away and comes back. The other one only went away.',face:'calm',side:'r',cam:'close',wait:2.6},
 {who:'OTTA',t:'...',face:'sad',side:'l',wait:1.6},
 {who:'SELMA',t:'People ask me how we can live on something that moves. I tell them that we lived on something that fell.',face:'calm',side:'r'},
 {who:'ISAURA',t:'I cut that chain.',face:'sad',side:'r',cam:'close',wait:2.2},
 {who:'SELMA',t:'I know who you are. You counted with me, that day. Come in. There is soup.',face:'calm',side:'r',wait:2.4},
 {who:'ISAURA',t:'...',face:'hurt',side:'r',cam:'close',wait:1.8},
 {who:'SUVI',t:'You may have my spoon.',face:'calm',side:'r',wait:2},
 {who:'JUNIA',t:'Captain? Low Street is safe. I can say it quietly, if you like.',face:'calm',side:'r',cam:'close',wait:2.2}]},
/* ================================================================= 21-3 */
{id:'sc_2103a',kind:'scene',when:'before 21-3',place:'marketisle',bg:'market21',light:'day',music:'tense',lines:[
 {who:'JOSPER',t:'Everybody, hold your plates! It is back!',face:'surprised',side:'r',do:'enters'},
 {who:'TEO',t:'What is back?',face:'surprised',side:'l'},
 {who:'JOSPER',t:'That isle. It comes every day, and each time it breaks nine windows.',face:'sad',side:'r'},
 {who:'ACRE',t:'HELLO?',face:'happy',side:'r',cam:'place',wait:1.8},
 {who:'ISAURA',t:'It talks. The house talks.',face:'surprised',side:'r',cam:'close',wait:1.4},
 {who:'ACRE',t:'HELLO! HELLO! HELLO!',face:'happy',side:'r',cam:'place',wait:1.4},
 {who:'BRISA',t:'It comes closer. It does not stop!',face:'calm',side:'l'},
 {who:'JOSPER',t:'It never stops. I think that nobody has ever told it how.',face:'sad',side:'r'},
 {who:'OTTA',t:'Has anybody ever said hello back?',face:'calm',side:'l'},
 {who:'JOSPER',t:'Madam, we were holding the plates!',face:'surprised',side:'r',wait:2.2}]},
{id:'b_21_3_closer',kind:'bubble',when:'in 21-3 that isle comes closer',sec:3,lines:[
 {who:'TEO',t:'Is it me, or does that house get bigger?',face:'surprised'}]},
{id:'b_21_3_hello',kind:'bubble',when:'in 21-3 it only wants to say hello',sec:3,lines:[
 {who:'ACRE',t:'HELLO! HELLO! I LIVE HERE NOW!',face:'happy'}]},
{id:'b_21_3_want',kind:'bubble',when:'in 21-3 it wants to say hello',sec:2.8,lines:[
 {who:'BRISA',t:'Away from that edge! It takes a run!',face:'calm'}]},
{id:'b_21_3_hay',kind:'bubble',when:'in 21-3 soft like a bed',sec:3,lines:[
 {who:'OTTA',t:'Into the hay! That is how you stop an isle with manners.',face:'happy'}]},
{id:'b_21_3_door',kind:'bubble',when:'in 21-3 the red door is open',sec:2.8,lines:[
 {who:'ILO',t:'The door is open! Knock. Firmly.',face:'calm'}]},
{id:'b_21_3_nervous',kind:'bubble',when:'in 21-3 it is nervous',sec:2.8,lines:[
 {who:'ANSELM',t:'It coughs. It is nervous. So am I.',face:'calm'}]},
{id:'b_21_3_hug',kind:'bubble',when:'in 21-3 a very strong hug',sec:2.8,lines:[
 {who:'TEO',t:'It hugs us! Not the ribs!',face:'hurt'}]},
{id:'b_21_3_runup',kind:'bubble',when:'in 21-3 it takes a longer run',sec:3,lines:[
 {who:'ACRE',t:'YOU ARE STILL HERE? NOBODY IS EVER STILL HERE! HELLO!',face:'surprised'}]},
{id:'b_21_3_step',kind:'bubble',when:'in 21-3 one step away',sec:3.4,lines:[
 {who:'JUNIA',t:'STOP THERE! ONE STEP AWAY! THAT IS HOW NEIGHBOURS DO IT!',face:'happy'}]},
{id:'b_21_3_number',kind:'bubble',when:'in 21-3 Friendly Acre, number one',sec:3.6,lines:[
 {who:'ACRE',t:'I... HAVE A NUMBER?',face:'sad'}]},
{id:'b_21_3_quiet',kind:'bubble',when:'in 21-3 quiet',sec:3.4,lines:[
 {who:'OTTA',t:'A picnic for two. One of the plates has never been used.',face:'sad'}]},
{id:'b_21_3_lost',kind:'bubble',when:'in 21-3 lost',sec:3,lines:[
 {who:'OTTA',t:'It does not want to hurt you, love. It only does. Step aside and let it land.',face:'calm'}]},
{id:'sc_2103b',kind:'scene',when:'after 21-3',place:'marketisle',bg:'market21',light:'gold',music:'calm',lines:[
 {who:'JOSPER',t:'I can decide that. It stays. One step away, at the end of the street.',face:'calm',side:'r',wait:1.6},
 {who:'JUNIA',t:'FRIENDLY ACRE, NUMBER ONE!',face:'happy',side:'r',wait:1.4},
 {who:'ACRE',t:'SIXTY YEARS.',face:'sad',side:'r',cam:'place',wait:2},
 {who:'ACRE',t:'GOOD DAY, NEIGHBOUR.',face:'happy',side:'r',cam:'place',wait:2},
 {who:'OTTA',t:'Good day, neighbour.',face:'happy',side:'l',cam:'close',wait:2},
 {who:'BRISA',t:'It nearly crushed a whole market, because it was alone.',face:'calm',side:'l',cam:'close',wait:1.8},
 {who:'ISAURA',t:'I know somebody like that. She tied everything to everything.',face:'calm',side:'r'},
 {who:'BRISA',t:'I never crushed a market!',face:'angry',side:'l'},
 {who:'ISAURA',t:'Not a whole one.',face:'happy',side:'r',cam:'close',wait:2},
 {who:'JOSPER',t:'My chair! I stood up. I have not stood up for eleven years! Where is my chair?',face:'surprised',side:'r'},
 {who:'TEO',t:'Behind you. It drifted off a little.',face:'calm',side:'l'},
 {who:'JOSPER',t:'Oh. Good.',face:'sad',side:'r',wait:2.6}]},
/* ================================================================= 21-4 */
{id:'sc_2104a',kind:'scene',when:'before 21-4',place:'driftgrass',bg:'raft21',light:'day',music:'calm',lines:[
 {who:'NELL',t:'Ten past nine! Everything that I say is good until ten. Quick!',face:'calm',side:'r',do:'enters'},
 {who:'BRISA',t:'We look for the Old Helm.',face:'calm',side:'l'},
 {who:'NELL',t:'I had it on the map at eight. I wiped it off at nine. It is somewhere else now.',face:'calm',side:'r'},
 {who:'TEO',t:'You wipe your own maps off?',face:'surprised',side:'l'},
 {who:'NELL',t:'Forty a day. A wrong map is worse than no map. I know that.',face:'calm',side:'r',cam:'close',wait:2},
 {who:'ILO',t:'May we have the one from eight?',face:'calm',side:'l'},
 {who:'NELL',t:'That is history! And I have no chalk for a new one. My last piece was the school.',face:'angry',side:'r'},
 {who:'NELL',t:'The good chalk lies out there, in Driftgrass. Five stones. White, between the stalks.',face:'calm',side:'r'},
 {who:'OTTA',t:'In there? That grass is taller than my kitchen.',face:'surprised',side:'l'},
 {who:'ISAURA',t:'Then we make a path.',face:'calm',side:'r',wait:1.4},
 {who:'NELL',t:'Make your own. All the old ones are wrong.',face:'calm',side:'r',wait:2.2}]},
{id:'b_21_4_heads',kind:'bubble',when:'in 21-4 you see only heads',sec:3,lines:[
 {who:'TEO',t:'I can see Otta\'s hair. I cannot see Otta.',face:'surprised'}]},
{id:'b_21_4_stays',kind:'bubble',when:'in 21-4 the path stays',sec:3,lines:[
 {who:'ANSELM',t:'What we cut stays cut. A path! The first thing here that stays.',face:'calm'}]},
{id:'b_21_4_white',kind:'bubble',when:'in 21-4 white chalk',sec:2.8,lines:[
 {who:'ILO',t:'White chalk! It shines like a good idea.',face:'happy'}]},
{id:'b_21_4_apart',kind:'bubble',when:'in 21-4 it falls apart',sec:2.8,lines:[
 {who:'TEO',t:'It fell apart. It was only wood. It was only... oh, no.',face:'calm'}]},
{id:'b_21_4_again',kind:'bubble',when:'in 21-4 it stands up again',sec:3,lines:[
 {who:'OTTA',t:'It stands up again! With a leg where the arm was!',face:'surprised'}]},
{id:'b_21_4_more',kind:'bubble',when:'in 21-4 more white between the stalks',sec:3,lines:[
 {who:'ISAURA',t:'There is more white over there. Three pieces!',face:'calm'}]},
{id:'b_21_4_look',kind:'bubble',when:'in 21-4 look for the chalk',sec:2.8,lines:[
 {who:'NELL',t:'Further left! No, the other left! It is twenty past!',face:'surprised'}]},
{id:'b_21_4_all',kind:'bubble',when:'in 21-4 all five stones',sec:3,lines:[
 {who:'BRISA',t:'All five! Now to Nell, before she is history, too.',face:'happy'}]},
{id:'b_21_4_map',kind:'bubble',when:'in 21-4 the map of today',sec:3,lines:[
 {who:'NELL',t:'The map of today. Do not breathe on it.',face:'proud'}]},
{id:'b_21_4_quiet',kind:'bubble',when:'in 21-4 quiet',sec:3.4,lines:[
 {who:'ANSELM',t:'A pocket watch in the grass. It is exactly right, twice a day.',face:'sad'}]},
{id:'b_21_4_lost',kind:'bubble',when:'in 21-4 lost',sec:3,lines:[
 {who:'NELL',t:'They hide where it is tall. Cut the grass first, and fight then.',face:'calm'}]},
{id:'sc_2104b',kind:'scene',when:'after 21-4',place:'driftgrass',bg:'raft21',light:'day',music:'sad',lines:[
 {who:'NELL',t:'Here. Good until eleven.',face:'calm',side:'r',cam:'place',wait:1.6},
 {who:'ILO',t:'Everything on it is close together. All of it is on one side.',face:'surprised',side:'l'},
 {who:'NELL',t:'Yes. That is new. That is bad.',face:'sad',side:'r',cam:'close',wait:1.8},
 {who:'TEO',t:'You write the time on everything. Even on your sleeve.',face:'calm',side:'l'},
 {who:'NELL',t:'I drew in ink once. Beautiful maps. My brother Jarvis took one into Driftgrass.',face:'calm',side:'r'},
 {who:'NELL',t:'It was one day old. He came back after nine days. He has not spoken to me since.',face:'sad',side:'r',cam:'close',wait:2.6},
 {who:'ILO',t:'A true page, on the wrong day.',face:'sad',side:'l',wait:1.8},
 {who:'NELL',t:'So I burned the pens. Chalk does not promise anything.',face:'calm',side:'r'},
 {who:'ISAURA',t:'Why does everything drift together, Nell?',face:'calm',side:'r'},
 {who:'NELL',t:'Go there and look. I draw. I do not explain.',face:'calm',side:'r',wait:1.4},
 {who:'NELL',t:'And run on the way! It is five to eleven!',face:'surprised',side:'r',wait:2}]},
/* ================================================================= 21-5 */
{id:'sc_2105a',kind:'scene',when:'before 21-5',place:'isleline',bg:'line21',light:'day',music:'tense',lines:[
 {who:'WAT',t:'That one is Little Harriet. She bumps.',face:'calm',side:'r',do:'enters',wait:2},
 {who:'WAT',t:'That one is The Aunt. She pushes. And you are the... captain.',face:'calm',side:'r',wait:2},
 {who:'BRISA',t:'You hold them apart? With a pole?',face:'calm',side:'l'},
 {who:'WAT',t:'Somebody has to stand between them.',face:'calm',side:'r',wait:2.2},
 {who:'WAT',t:'It was enough, until this spring. Now something pushes them. From behind. All of them.',face:'sad',side:'r',cam:'close',wait:2.2},
 {who:'ISAURA',t:'Listen. That cracking!',face:'surprised',side:'r',wait:1.4},
 {who:'WAT',t:'That was Old Tom. He is... flat now.',face:'sad',side:'r',wait:2},
 {who:'BRISA',t:'How far is it to the other side?',face:'calm',side:'l'},
 {who:'WAT',t:'Nine isles. Do not... stop.',face:'calm',side:'r',wait:2.2}]},
{id:'b_21_5_crash',kind:'bubble',when:'in 21-5 the isles crash behind you',sec:3,lines:[
 {who:'TEO',t:'The isle behind us is gone! It was a nice isle!',face:'hurt'}]},
{id:'b_21_5_shakes',kind:'bubble',when:'in 21-5 this isle shakes',sec:2.6,lines:[
 {who:'BRISA',t:'This one shakes! On to the next!',face:'surprised'}]},
{id:'b_21_5_rain',kind:'bubble',when:'in 21-5 the rain comes along',sec:3,lines:[
 {who:'OTTA',t:'Why does it rain only on me? There is no cloud!',face:'surprised'}]},
{id:'b_21_5_personal',kind:'bubble',when:'in 21-5 personal rain',sec:3,lines:[
 {who:'ANSELM',t:'A shower that lost its cloud. It thinks that we are one.',face:'calm'}]},
{id:'b_21_5_squeeze',kind:'bubble',when:'in 21-5 the isles squeeze you',sec:2.6,lines:[
 {who:'ILO',t:'Too close! I felt that in my hat!',face:'hurt'}]},
{id:'b_21_5_way',kind:'bubble',when:'in 21-5 more rain on the way',sec:3,lines:[
 {who:'ISAURA',t:'Two more of them. They look so sad. Do not hug them!',face:'calm'}]},
{id:'b_21_5_run',kind:'bubble',when:'in 21-5 run over the last isles',sec:3,lines:[
 {who:'BRISA',t:'Run! Do not look back, it does not help!',face:'angry'}]},
{id:'b_21_5_still',kind:'bubble',when:'in 21-5 grass that stands still',sec:3,lines:[
 {who:'TEO',t:'Grass. It stands still. I have never loved grass so much.',face:'calm'}]},
{id:'b_21_5_quiet',kind:'bubble',when:'in 21-5 quiet',sec:3.4,lines:[
 {who:'TEO',t:'A sign. It says HERE. It is upside down, and it is not here any more.',face:'surprised'}]},
{id:'b_21_5_lost',kind:'bubble',when:'in 21-5 lost',sec:3,lines:[
 {who:'WAT',t:'You... stopped. Nobody stops on Old Tom.',face:'calm'}]},
{id:'sc_2105b',kind:'scene',when:'after 21-5',place:'isleline',bg:'stove21',light:'gold',music:'sad',lines:[
 {who:'VESTER',t:'Sit. Eat. Hot.',face:'calm',side:'r',do:'enters',wait:1.6},
 {who:'TEO',t:'I like this man.',face:'happy',side:'l'},
 {who:'OTTA',t:'Vester?',face:'surprised',side:'l',cam:'close',wait:2},
 {who:'VESTER',t:'...',face:'surprised',side:'r',cam:'close',wait:2},
 {who:'VESTER',t:'Otta. You are late.',face:'calm',side:'r',cam:'close',wait:2},
 {who:'OTTA',t:'Nine years! You left before breakfast!',face:'angry',side:'l',wait:1.6},
 {who:'VESTER',t:'I cannot do goodbyes.',face:'sad',side:'r',cam:'close',wait:2.2},
 {who:'ILO',t:'Who is he?',face:'calm',side:'l'},
 {who:'OTTA',t:'The bosun of the Lantern Kite. He pulled up every hero who rode our chain, for fourteen years.',face:'calm',side:'l'},
 {who:'OTTA',t:'We all thought that somebody else would go after you.',face:'sad',side:'l',cam:'close',wait:2.4},
 {who:'VESTER',t:'All of you thought that?',face:'sad',side:'r',wait:2},
 {who:'OTTA',t:'All of us.',face:'sad',side:'l',cam:'close',wait:2.4},
 {who:'VESTER',t:'... Too much salt?',face:'calm',side:'r',wait:2},
 {who:'OTTA',t:'No, love. It is exactly right.',face:'sad',side:'l',cam:'close',wait:2.6},
 {who:'VESTER',t:'Next isle. Big thing in the grass. Do not go.',face:'calm',side:'r',wait:1.8},
 {who:'BRISA',t:'We have to.',face:'calm',side:'l'},
 {who:'VESTER',t:'Then eat first.',face:'calm',side:'r',wait:2.2}]},
/* ================================================================= 21-6 */
{id:'sc_2106a',kind:'scene',when:'before 21-6',place:'rustlehollow',bg:'hollow21',light:'dark',music:'tense',lines:[
 {who:'ILO',t:'There is a sign. BEWARE. With five drawings on it.',face:'calm',side:'l',cam:'place',wait:1.8},
 {who:'TEO',t:'Six legs. Wings. A hat. Is that all the same animal?',face:'surprised',side:'l'},
 {who:'OTTA',t:'Six legs or none, something in there is as big as a barn!',face:'surprised',side:'l'},
 {who:'NONIE',t:'Stop! Nobody goes in there with shoes on!',face:'angry',side:'r',do:'enters'},
 {who:'OTTA',t:'Child! What do you do out here, all alone?',face:'surprised',side:'l'},
 {who:'NONIE',t:'I am not alone. This is my border. My isle is Mine. That is its name.',face:'proud',side:'r'},
 {who:'BRISA',t:'There is something very big in that grass.',face:'calm',side:'l'},
 {who:'NONIE',t:'It is not big! Everybody says that it is big, and then it has to be big!',face:'angry',side:'r',cam:'close',wait:2.2},
 {who:'NONIE',t:'It hears every word, you know.',face:'sad',side:'r',cam:'close',wait:2},
 {who:'ISAURA',t:'What is it really?',face:'calm',side:'r'},
 {who:'NONIE',t:'That is a secret. It asked me not to tell.',face:'calm',side:'r',wait:2.2}]},
{id:'b_21_6_beware',kind:'bubble',when:'in 21-6 beware of the grass',sec:3,lines:[
 {who:'TEO',t:'Five drawings on one sign. I do not like any of them.',face:'surprised'}]},
{id:'b_21_6_big',kind:'bubble',when:'in 21-6 something very big',sec:3,lines:[
 {who:'OTTA',t:'As big as a barn! With lamps for eyes!',face:'surprised'}]},
{id:'b_21_6_runs',kind:'bubble',when:'in 21-6 something runs',sec:2.6,lines:[
 {who:'BRISA',t:'It runs! Watch the grass, not the noise!',face:'surprised'}]},
{id:'b_21_6_jumps',kind:'bubble',when:'in 21-6 something jumps',sec:2.6,lines:[
 {who:'ANSELM',t:'It jumps! Out of its shadow!',face:'surprised'}]},
{id:'b_21_6_cut',kind:'bubble',when:'in 21-6 it is smaller now',sec:3,lines:[
 {who:'ISAURA',t:'It is smaller! Cut more grass!',face:'surprised'}]},
{id:'b_21_6_half',kind:'bubble',when:'in 21-6 half as big',sec:3,lines:[
 {who:'TEO',t:'Half as big. I am half as afraid. That is fair.',face:'calm'}]},
{id:'b_21_6_found',kind:'bubble',when:'in 21-6 found it',sec:2.8,lines:[
 {who:'ILO',t:'It was in that bush! I think that it said sorry!',face:'happy'}]},
{id:'b_21_6_roar',kind:'bubble',when:'in 21-6 a terrible roar',sec:3,lines:[
 {who:'ANSELM',t:'A terrible roar. And now it listens, if we are offended.',face:'calm'}]},
{id:'b_21_6_flat',kind:'bubble',when:'in 21-6 all the grass lies flat',sec:3,lines:[
 {who:'BRISA',t:'All the grass lies flat. There! Look how small it is!',face:'surprised'}]},
{id:'b_21_6_feet',kind:'bubble',when:'in 21-6 it runs between your feet',sec:2.8,lines:[
 {who:'TEO',t:'It runs between my feet! It is very soft!',face:'hurt'}]},
{id:'b_21_6_look',kind:'bubble',when:'in 21-6 everyone is looking',sec:3,lines:[
 {who:'RUSTLE',t:'... Mip.',face:'hurt'}]},
{id:'b_21_6_none',kind:'bubble',when:'in 21-6 no grass is left',sec:3,lines:[
 {who:'OTTA',t:'Not one blade is left. The poor thing has no place to hide.',face:'sad'}]},
{id:'b_21_6_ears',kind:'bubble',when:'in 21-6 two ears over the eyes',sec:3.4,lines:[
 {who:'NONIE',t:'STOP! Do you not see that it is crying?',face:'angry'}]},
{id:'b_21_6_little',kind:'bubble',when:'in 21-6 it is only little',sec:3.6,lines:[
 {who:'NONIE',t:'It is only little. It was always only little.',face:'calm'}]},
{id:'b_21_6_quiet',kind:'bubble',when:'in 21-6 quiet',sec:3.4,lines:[
 {who:'ISAURA',t:'A warning, drawn by five people. Each of them drew their own fear.',face:'calm'}]},
{id:'b_21_6_lost',kind:'bubble',when:'in 21-6 lost',sec:3,lines:[
 {who:'NONIE',t:'You ran away from a story. That happens to grown-ups all the time.',face:'calm'}]},
{id:'sc_2106b',kind:'scene',when:'after 21-6',order:1,place:'rustlehollow',bg:'hollow21',light:'gold',music:'calm',lines:[
 {who:'NONIE',t:'It hides in what people say about it. The stories were too big, and it could not get out.',face:'calm',side:'r',cam:'close',wait:2.4},
 {who:'OTTA',t:'I said that it is as big as a barn. I am sorry, little one.',face:'sad',side:'l',cam:'close',wait:2},
 {who:'RUSTLE',t:'Mip.',face:'sad',side:'r',cam:'close',wait:1.8},
 {who:'NONIE',t:'It accepts.',face:'calm',side:'r',wait:1.6},
 {who:'ANSELM',t:'And the people over there? They are still afraid.',face:'calm',side:'l'},
 {who:'NONIE',t:'Then I make law number four. Nobody tells stories about someone who can hear it.',face:'proud',side:'r',wait:1.8},
 {who:'ILO',t:'Shall I write that down for you?',face:'happy',side:'l'},
 {who:'NONIE',t:'You may. With your shoes off.',face:'calm',side:'r',wait:2.2}]},
{id:'sc_2106c',kind:'scene',when:'after 21-6',order:2,place:'rustlehollow',bg:'raft21',light:'night',music:'sad',lines:[
 {who:'NELL',t:'My map is right. It was right at six.',face:'calm',side:'r',cam:'place',wait:1.6},
 {who:'BRISA',t:'It is half past six.',face:'calm',side:'l'},
 {who:'NELL',t:'Then it is history. That is why I draw in chalk.',face:'calm',side:'r',wait:1.6},
 {who:'ISAURA',t:'These isles should lie far apart. Something pushes them together.',face:'calm',side:'r'},
 {who:'NELL',t:'The Drover. He counts them, every evening. And he is always one short.',face:'calm',side:'r',cam:'close',wait:2},
 {who:'BRISA',t:'Which one is missing?',face:'calm',side:'l'},
 {who:'NELL',t:'Nobody asked. We were busy running away.',face:'sad',side:'r',cam:'close',wait:2.4},
 {who:'NELL',t:'The Old Helm is inside that flock. If you want it, talk to the herder.',face:'calm',side:'r'},
 {who:'TEO',t:'Talk. To somebody who is three times as tall as a house door.',face:'surprised',side:'l'},
 {who:'NELL',t:'There is a place where he counts. Everybody walks round it.',face:'calm',side:'r',wait:1.6},
 {who:'BRISA',t:'Then we go there.',face:'calm',side:'l',wait:2}]},
/* ================================================================= 21-7 */
{id:'sc_2107a',kind:'scene',when:'before 21-7',place:'countplace',bg:'sticks21',light:'dark',music:'sad',lines:[
 {who:'ILO',t:'Two hundred and nine. Two hundred and ten. Two hundred and eleven.',face:'calm',side:'l',cam:'place',wait:2},
 {who:'TEO',t:'Sticks. He has planted two hundred and eleven sticks.',face:'surprised',side:'l'},
 {who:'ANSELM',t:'One for each isle. This one says Harriet. The name is cut into the wood.',face:'calm',side:'l',wait:1.8},
 {who:'ILO',t:'And this one is worn thin. By a thumb.',face:'sad',side:'l',cam:'close',wait:2.4},
 {who:'ILO',t:'It says Winnie.',face:'sad',side:'l',cam:'close',wait:2.4},
 {who:'ISAURA',t:'He does not steal the isles. He keeps them.',face:'sad',side:'r',wait:2},
 {who:'BRISA',t:'He squeezes them flat. Because one of them went away.',face:'sad',side:'l',cam:'close',wait:2.4},
 {who:'ISAURA',t:'Yes, Bri.',face:'calm',side:'r',cam:'close',wait:2.2},
 {who:'TEO',t:'Those three signs point anywhere. Should they not point at the gap?',face:'calm',side:'l'},
 {who:'BRISA',t:'They will.',face:'calm',side:'l',wait:1.8}]},
{id:'b_21_7_sticks',kind:'bubble',when:'in 21-7 two hundred and eleven sticks',sec:3,lines:[
 {who:'OTTA',t:'Two hundred and eleven. And he walks past all of them, every evening.',face:'sad'}]},
{id:'b_21_7_empty',kind:'bubble',when:'in 21-7 one place is empty',sec:3,lines:[
 {who:'ISAURA',t:'Up there. Between all those isles, one place is empty.',face:'calm'}]},
{id:'b_21_7_drag',kind:'bubble',when:'in 21-7 drag, and the sign turns',sec:3,lines:[
 {who:'TEO',t:'It turns with us! Which way is the gap? That way!',face:'calm'}]},
{id:'b_21_7_bow',kind:'bubble',when:'in 21-7 the sign follows the bow',sec:2.8,lines:[
 {who:'BRISA',t:'It follows the bow. A sign with good sense!',face:'happy'}]},
{id:'b_21_7_holds',kind:'bubble',when:'in 21-7 the team holds the sign',sec:2.8,lines:[
 {who:'OTTA',t:'I lean on it. No wind turns a post that I lean on.',face:'happy'}]},
{id:'b_21_7_gust',kind:'bubble',when:'in 21-7 a gust turns a sign',sec:2.8,lines:[
 {who:'ILO',t:'The gust turned it again! That is not fair play!',face:'surprised'}]},
{id:'b_21_7_one',kind:'bubble',when:'in 21-7 one sign points to the gap',sec:2.8,lines:[
 {who:'ANSELM',t:'One sign is right. That is one more than this morning.',face:'calm'}]},
{id:'b_21_7_two',kind:'bubble',when:'in 21-7 two signs point to the gap',sec:2.8,lines:[
 {who:'ISAURA',t:'Two! One more, Bri!',face:'calm'}]},
{id:'b_21_7_turn',kind:'bubble',when:'in 21-7 turn the signs to the gap',sec:3,lines:[
 {who:'BRISA',t:'All the signs must point to the empty place.',face:'calm'}]},
{id:'b_21_7_all',kind:'bubble',when:'in 21-7 all three point to the gap',sec:3.4,lines:[
 {who:'ANSELM',t:'There. Now the whole wind knows where she is missing.',face:'sad'}]},
{id:'b_21_7_quiet',kind:'bubble',when:'in 21-7 quiet',sec:3.4,lines:[
 {who:'ILO',t:'A stick with notches. One for each evening. I stopped at two thousand.',face:'sad'}]},
{id:'b_21_7_lost',kind:'bubble',when:'in 21-7 lost',sec:3,lines:[
 {who:'ISAURA',t:'Stand beside a sign, and the wind cannot turn it.',face:'calm'}]},
{id:'sc_2107b',kind:'scene',when:'after 21-7',place:'countplace',bg:'sticks21',light:'night',music:'sad',lines:[
 {who:'BRISA',t:'He ties them together, so that nobody gets lost.',face:'sad',side:'l',cam:'close',wait:1.8},
 {who:'BRISA',t:'I did that. With a wheel, and a rope, and you.',face:'sad',side:'l',cam:'close',wait:2.4},
 {who:'ISAURA',t:'Mr. Quenby did it with a book. The King did it with his hand. I did it with a pair of shears.',face:'sad',side:'r',wait:2.2},
 {who:'TEO',t:'Is there anybody in this sky who does not hold something too hard?',face:'calm',side:'l'},
 {who:'OTTA',t:'This town.',face:'calm',side:'l',wait:2.2},
 {who:'ANSELM',t:'Listen. He has counted for today. And now he pushes.',face:'surprised',side:'l',wait:1.6},
 {who:'ILO',t:'The isles! All of them! They come this way!',face:'surprised',side:'l'},
 {who:'BRISA',t:'We need Nell. We need a map that is good for longer than an hour.',face:'calm',side:'l',wait:2.2}]},
/* ================================================================= 21-8 */
{id:'sc_2108a',kind:'scene',when:'before 21-8',place:'chalkraft',bg:'raft21',light:'dark',music:'tense',lines:[
 {who:'TEO',t:'It is ten in the morning. Why is it so dark?',face:'surprised',side:'l',cam:'place',wait:1.8},
 {who:'WAT',t:'He holds them so close that no light... comes in.',face:'sad',side:'r',wait:2},
 {who:'NELL',t:'I can see the way to him from here. But I need sixty seconds in which nobody bumps me.',face:'calm',side:'r',wait:1.6},
 {who:'WAT',t:'I hold the left one. She is... Big Harriet.',face:'calm',side:'r',wait:1.8},
 {who:'OTTA',t:'And the right one?',face:'calm',side:'l'},
 {who:'WAT',t:'The right one is... heavy.',face:'sad',side:'r',wait:2},
 {who:'NELL',t:'If rain gets on it, it is gone. If I stop, it is wrong.',face:'sad',side:'r',cam:'close',wait:2},
 {who:'BRISA',t:'Then you do not stop, and we keep you dry. Draw, Nell.',face:'calm',side:'l'},
 {who:'NELL',t:'Four minutes past ten. NOW!',face:'surprised',side:'r',wait:1.6}]},
{id:'b_21_8_sixty',kind:'bubble',when:'in 21-8 sixty seconds of chalk',sec:3,lines:[
 {who:'NELL',t:'Sixty seconds. Do not talk to me. Talk to them.',face:'calm'}]},
{id:'b_21_8_line',kind:'bubble',when:'in 21-8 the first line of chalk',sec:2.8,lines:[
 {who:'NELL',t:'The first line! Past the school, left of Harriet!',face:'calm'}]},
{id:'b_21_8_press',kind:'bubble',when:'in 21-8 the isles press in',sec:3,lines:[
 {who:'WAT',t:'They press. I... push back. A little.',face:'hurt'}]},
{id:'b_21_8_half',kind:'bubble',when:'in 21-8 half past the map',sec:3,lines:[
 {who:'NELL',t:'Half of it! It is still true! Quick, quick!',face:'surprised'}]},
{id:'b_21_8_oneleft',kind:'bubble',when:'in 21-8 one line is missing',sec:3,lines:[
 {who:'NELL',t:'One line! Nobody breathe!',face:'surprised'}]},
{id:'b_21_8_wet',kind:'bubble',when:'in 21-8 rain on the map',sec:2.8,lines:[
 {who:'NELL',t:'Rain! It eats my road! Get it away from me!',face:'angry'}]},
{id:'b_21_8_away',kind:'bubble',when:'in 21-8 keep the rain away from her',sec:3,lines:[
 {who:'TEO',t:'Hey, rain! Follow me! I look like a cloud!',face:'calm'}]},
{id:'b_21_8_stop',kind:'bubble',when:'in 21-8 she cannot draw',sec:2.8,lines:[
 {who:'NELL',t:'Somebody stands on my left road!',face:'hurt'}]},
{id:'b_21_8_again',kind:'bubble',when:'in 21-8 she stops again',sec:2.8,lines:[
 {who:'NELL',t:'I cannot draw with an elbow in my face!',face:'angry'}]},
{id:'b_21_8_done',kind:'bubble',when:'in 21-8 good until two o clock',sec:3.4,lines:[
 {who:'NELL',t:'Done! Good until two o\'clock. Take it, and run!',face:'proud'}]},
{id:'b_21_8_quiet',kind:'bubble',when:'in 21-8 quiet',sec:3.4,lines:[
 {who:'OTTA',t:'A coat with forty pockets. Chalk in every one. And one very old biscuit.',face:'happy'}]},
{id:'b_21_8_lost',kind:'bubble',when:'in 21-8 lost',sec:3,lines:[
 {who:'NELL',t:'Wiped. That happens. I draw it again. That is my whole life.',face:'sad'}]},
{id:'sc_2108b',kind:'scene',when:'after 21-8',place:'chalkraft',bg:'raft21',light:'day',music:'calm',lines:[
 {who:'ILO',t:'There is a white spot. In the middle of the map.',face:'surprised',side:'l',cam:'close',wait:1.6},
 {who:'NELL',t:'I always leave it out.',face:'calm',side:'r'},
 {who:'ISAURA',t:'What is there?',face:'calm',side:'r'},
 {who:'NELL',t:'An isle. One house, one goat. The old lady asked me not to draw her.',face:'sad',side:'r',cam:'close',wait:2.4},
 {who:'NELL',t:'She comes past every day, at noon. At five past, she is gone again.',face:'calm',side:'r'},
 {who:'BRISA',t:'Every day?',face:'surprised',side:'l',cam:'close',wait:1.8},
 {who:'ANSELM',t:'And he counts in the evening.',face:'sad',side:'l',cam:'close',wait:2.8},
 {who:'OTTA',t:'Oh, no.',face:'surprised',side:'l',wait:1.8},
 {who:'BRISA',t:'What time is it?',face:'calm',side:'l'},
 {who:'NELL',t:'A quarter past eleven!',face:'surprised',side:'r'},
 {who:'BRISA',t:'Then we keep a very tall man busy for forty-five minutes. Run!',face:'angry',side:'l',wait:2}]},
/* ================================================================= 21-9 */
{id:'sc_2109a',kind:'scene',when:'before 21-9',place:'flockheart',bg:'flock21',light:'night',music:'tense',lines:[
 {who:'DROVER',t:'TWO HUNDRED AND TEN.',face:'calm',side:'r',cam:'place',do:'enters',wait:2},
 {who:'DROVER',t:'ONE IS MISSING.',face:'sad',side:'r',cam:'place',wait:2.4},
 {who:'TEO',t:'He is tall. He is very, very tall.',face:'hurt',side:'l'},
 {who:'ANSELM',t:'Good morning, sir! May we talk about your isles?',face:'calm',side:'l'},
 {who:'DROVER',t:'YOU STAND ALONE. THAT IS DANGEROUS. COME CLOSER.',face:'calm',side:'r',cam:'place',wait:2},
 {who:'BRISA',t:'He means it well.',face:'sad',side:'l',cam:'close',wait:1.6},
 {who:'ISAURA',t:'They all do.',face:'calm',side:'r',cam:'close',wait:1.8},
 {who:'DROVER',t:'ONE. TWO. THREE. FOUR.',face:'calm',side:'r',cam:'place',wait:1.8},
 {who:'OTTA',t:'He counts us!',face:'surprised',side:'l'},
 {who:'BRISA',t:'Turn the bow to the gap, again and again. He must look there until noon!',face:'calm',side:'l',wait:2}]},
{id:'b_21_9_start',kind:'bubble',when:'in 21-9 two hundred and ten',sec:3.2,lines:[
 {who:'DROVER',t:'TWO HUNDRED AND TEN. ONE IS MISSING.',face:'calm'}]},
{id:'b_21_9_crook',kind:'bubble',when:'in 21-9 the crook comes down',sec:2.6,lines:[
 {who:'BRISA',t:'The crook! Turn to it!',face:'surprised'}]},
{id:'b_21_9_count',kind:'bubble',when:'in 21-9 he counts the team',sec:3,lines:[
 {who:'DROVER',t:'ONE. TWO. THREE. STAND STILL, LITTLE ONES.',face:'calm'}]},
{id:'b_21_9_four',kind:'bubble',when:'in 21-9 all four are here',sec:3,lines:[
 {who:'DROVER',t:'FOUR. GOOD. ALL HERE. GOOD.',face:'happy'}]},
{id:'b_21_9_mow',kind:'bubble',when:'in 21-9 he mows the grass',sec:2.6,lines:[
 {who:'TEO',t:'He mows! We stand in the grass!',face:'surprised'}]},
{id:'b_21_9_isle',kind:'bubble',when:'in 21-9 a whole isle comes',sec:2.6,lines:[
 {who:'OTTA',t:'He pushes an ISLE at us! With a tree on it!',face:'surprised'}]},
{id:'b_21_9_dogs',kind:'bubble',when:'in 21-9 he whistles for his dogs',sec:3,lines:[
 {who:'ANSELM',t:'He whistles. And the winds come, like good dogs.',face:'calm'}]},
{id:'b_21_9_gap',kind:'bubble',when:'in 21-9 he looks for the missing isle',sec:3.2,lines:[
 {who:'DROVER',t:'THERE. THERE SHE WAS. THIS MORNING.',face:'sad'}]},
{id:'b_21_9_again',kind:'bubble',when:'in 21-9 he looks again',sec:3,lines:[
 {who:'ISAURA',t:'He looks again. He cannot help it.',face:'sad'}]},
{id:'b_21_9_forgets',kind:'bubble',when:'in 21-9 he forgets to count',sec:3.2,lines:[
 {who:'DROVER',t:'HOW MANY WAS I AT?',face:'sad'}]},
{id:'b_21_9_closer',kind:'bubble',when:'in 21-9 closer then nobody gets lost',sec:3.4,lines:[
 {who:'DROVER',t:'CLOSER. CLOSER. THEN NOBODY GETS LOST.',face:'angry'}]},
{id:'b_21_9_see',kind:'bubble',when:'in 21-9 let me see you',sec:3,lines:[
 {who:'DROVER',t:'LET ME SEE YOU. ARE YOU WINNIE?',face:'calm'}]},
{id:'b_21_9_hat',kind:'bubble',when:'in 21-9 his hat hangs low',sec:3,lines:[
 {who:'BRISA',t:'He bends down. The hat hangs low. Now!',face:'calm'}]},
{id:'b_21_9_hard',kind:'bubble',when:'in 21-9 he puts you down too hard',sec:2.8,lines:[
 {who:'TEO',t:'He put me down gently! For a mountain!',face:'hurt'}]},
{id:'b_21_9_dark',kind:'bubble',when:'in 21-9 winnie it is getting dark',sec:3.6,lines:[
 {who:'DROVER',t:'WINNIE? IT IS GETTING DARK.',face:'sad'}]},
{id:'b_21_9_noon',kind:'bubble',when:'in 21-9 it is noon',sec:3.4,lines:[
 {who:'ILO',t:'The light! It is noon!',face:'surprised'},
 {who:'ANSELM',t:'Look up, sir. Look up!',face:'surprised'}]},
{id:'b_21_9_papa',kind:'bubble',when:'in 21-9 good day papa',sec:3.6,lines:[
 {who:'WINIFRED',t:'Good day, Papa.',face:'calm'}]},
{id:'b_21_9_eleven',kind:'bubble',when:'in 21-9 two hundred and eleven',sec:3.8,lines:[
 {who:'DROVER',t:'TWO HUNDRED... AND ELEVEN.',face:'sad'}]},
{id:'b_21_9_rests',kind:'bubble',when:'in 21-9 the grass lies down',sec:3.6,lines:[
 {who:'ANSELM',t:'The grass lies down. He is not holding it up any more.',face:'sad'}]},
{id:'b_21_9_quiet',kind:'bubble',when:'in 21-9 quiet',sec:3.4,lines:[
 {who:'ILO',t:'A slate with lines, for counting. A small hand has drawn a goat beside them.',face:'sad'}]},
{id:'b_21_9_lost',kind:'bubble',when:'in 21-9 lost',sec:3,lines:[
 {who:'ISAURA',t:'He knows only one way to keep somebody. Show him the gap, Bri.',face:'calm'}]},
{id:'sc_2109b',kind:'scene',when:'after 21-9',order:1,place:'flockheart',bg:'noon21',light:'gold',music:'sad',lines:[
 {who:'WINIFRED',t:'Good day, Papa.',face:'calm',side:'r',cam:'place',do:'enters',wait:2},
 {who:'DROVER',t:'TWO HUNDRED AND ELEVEN.',face:'sad',side:'r',cam:'place',wait:2.4},
 {who:'WINIFRED',t:'I said that I would be back by noon. I was. You had gone out to look for me.',face:'calm',side:'r',cam:'close',wait:2.4},
 {who:'DROVER',t:'EVERY NOON?',face:'sad',side:'r',cam:'place',wait:2.2},
 {who:'WINIFRED',t:'Every noon. You only ever counted in the evening.',face:'sad',side:'r',cam:'close',wait:3},
 {who:'DROVER',t:'YOU HAVE GROWN.',face:'sad',side:'r',cam:'place',wait:2.2},
 {who:'WINIFRED',t:'I am seventy-nine, Papa.',face:'happy',side:'r',cam:'close',wait:2.4},
 {who:'DROVER',t:'IS THAT MONDAY?',face:'calm',side:'r',cam:'place',wait:1.8},
 {who:'WINIFRED',t:'The ninth Monday. It is a very good goat.',face:'happy',side:'r',cam:'close',wait:2.2},
 {who:'DROVER',t:'GOOD. THEN ALL ARE HERE.',face:'happy',side:'r',cam:'place',wait:3.2}]},
{id:'sc_2109c',kind:'scene',when:'after 21-9',order:2,place:'flockheart',bg:'crook21',light:'gold',music:'calm',lines:[
 {who:'BRISA',t:'Nobody held that isle. And it came back.',face:'sad',side:'l',cam:'close',wait:2.4},
 {who:'ISAURA',t:'Some things do.',face:'calm',side:'r',cam:'close',wait:2.6},
 {who:'WAT',t:'They drift apart again. Look. Harriet... waves.',face:'calm',side:'r',cam:'place',wait:2},
 {who:'NELL',t:'The Old Helm is north of here. Until two o\'clock.',face:'calm',side:'r'},
 {who:'BRISA',t:'Then why are we standing still?',face:'surprised',side:'l'},
 {who:'NELL',t:'Nobody here is standing still, Captain.',face:'happy',side:'r',wait:2.4}]},
{id:'sc_2109d',kind:'scene',when:'after 21-9',order:3,place:'flockheart',bg:'chair21',light:'gold',music:'calm',lines:[
 {who:'ILO',t:'One question, Mr. Tidd. How does this town come back, every day, without a rope?',face:'calm',side:'l'},
 {who:'JOSPER',t:'We lean.',face:'calm',side:'r',wait:1.8},
 {who:'TEO',t:'You what?',face:'surprised',side:'l'},
 {who:'JOSPER',t:'When we want to go left, everybody walks to the left side of the street. Junia tells us when.',face:'calm',side:'r'},
 {who:'JUNIA',t:'TOMORROW WE LEAN AT SEVEN!',face:'happy',side:'r',wait:1.4},
 {who:'ISAURA',t:'Bri. They steer. They have always steered.',face:'surprised',side:'r',cam:'close',wait:2.2},
 {who:'JOSPER',t:'Is that steering? Nobody ever told us.',face:'surprised',side:'r',wait:2},
 {who:'BRISA',t:'Mr. Tidd. We have five helms, and nobody who can hold one.',face:'calm',side:'l',cam:'close',wait:2},
 {who:'JOSPER',t:'I can decide that.',face:'proud',side:'r',wait:1.8},
 {who:'JOSPER',t:'We come.',face:'happy',side:'r',cam:'close',wait:2.2},
 {who:'JUNIA',t:'I COME, TOO! I SAID IT FIRST!',face:'happy',side:'r',wait:1.6},
 {who:'ANSELM',t:'Wait. Listen, all of you. North of here.',face:'surprised',side:'l',cam:'close',wait:2},
 {who:'ANSELM',t:'Somebody hums.',face:'calm',side:'l',wait:2.8}]}
],
/* ================================================================= one line of help after a lost fight */
tips:{
 '21-1':'The white gate comes past every 20 seconds. Tap it when it is there. At the back the meadow carries you left, at the front it carries you right.',
 '21-2':'Stay beside Junia while she shouts. Walk over a gap when its lines are green.',
 '21-3':'The Acre bumps the side where you stand. Wait on the side with the hay, then step away in time. After the bump, hit its open door.',
 '21-4':'What hides in tall grass takes less damage. Cut a path to it first. Beat the pile of wood before it stands up again.',
 '21-5':'Do not fight on an isle that shakes. Take the rain with you into the enemies: it makes them slow, too.',
 '21-6':'Cut the bushes. Each bush makes the thing smaller and weaker. The bush that moves is the one where it hides.',
 '21-7':'Stand beside a sign, hold and drag towards the gap. A sign beside you cannot be turned by the wind.',
 '21-8':'Beat the Mizzles first. When a shower comes, walk away from Nell and take it with you.',
 '21-9':'Turn the front of the team to the gap in the grass, and he looks there. Then he does not guard himself.'},
/* ================================================================= at home, on the ship */
home:[
 {who:'BRISA',if:{done:'21-1'},face:'calm',t:'I tied my bed to a tree. The tree left.'},
 {who:'NIM',if:{done:'21-1',not_done:'21-9'},face:'happy',t:'This morning my ship was behind the school. Now she is in front of it. I love it here.'},
 {who:'TEO',if:{done:'21-2'},face:'calm',t:'I asked for the toilet. She said: on Tuesdays it is on the left.'},
 {who:'ILO',if:{done:'21-2'},face:'sad',t:'You cannot deliver a letter here. You can only throw it and hope.'},
 {who:'OTTA',if:{done:'21-3'},face:'happy',t:'The Acre waves at everybody with its hedges. It broke only one cup today. We are all very proud.'},
 {who:'ANSELM',if:{done:'21-4',not_done:'21-9'},face:'calm',t:'What Nell says at nine is wrong at ten. I know weather like that.'},
 {who:'OTTA',if:{done:'21-5'},face:'sad',t:'He still cuts the onions too thick. I have told him nothing. Not yet.'},
 {who:'TEO',if:{done:'21-6'},face:'happy',t:'The Rustle fell asleep on my foot. I did not move for two hours.'},
 {who:'ISAURA',if:{done:'21-7'},face:'sad',t:'His thumb made that stick thin. I looked at my own hands for a long time.'},
 {who:'JUNIA',if:{done:'21-9'},face:'calm',t:'At night I sing, very quietly. PLEASE TELL NOBODY!'},
 {who:'WINIFRED',if:{done:'21-9'},face:'calm',t:'The crook lies in the grass. Leave it there for a while, dear. It has earned a rest.'},
 {who:'ISAURA',if:{done:'21-9'},face:'calm',t:'Five days. And still not one breath of wind.'}],
/* ================================================================= the captain's log: one line for every stage. Nell writes it, with the time */
journal:[
 {stage:'21-1',who:'NELL',t:'8:05. One ship, tied to nothing. Good.'},
 {stage:'21-2',who:'NELL',t:'8:40. Three corners shouted. One crier, still loud.'},
 {stage:'21-3',who:'NELL',t:'9:00. New on the map: Friendly Acre, number one.'},
 {stage:'21-4',who:'NELL',t:'10:20. Five stones. One path that stays. I drew it twice.'},
 {stage:'21-5',who:'NELL',t:'12:10. Nine isles, all flat. The captain: not flat.'},
 {stage:'21-6',who:'NELL',t:'18:30. The Big Rustle: very small. Map corrected.'},
 {stage:'21-7',who:'NELL',t:'20:15. Three signs, all of them right. That is new.'},
 {stage:'21-8',who:'NELL',t:'11:10. One map. Dry. Good until two.'},
 {stage:'21-9',who:'NELL',t:'12:00. One isle more. I leave a white spot, as always.'}]};
/* all chapters in one book */
(function(){var a=window.CH1,b=window.CH21,k;if(!a||a.with21)return;a.with21=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var T=window.HZAPP&&window.HZAPP.tips,q;if(!T){if(++n>600)clearInterval(t);return}clearInterval(t);for(q in b.tips)if(!T[q])T[q]=b.tips[q]},200)}})();
