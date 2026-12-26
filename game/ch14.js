/* The story of chapter 14, "First Promise", the fourth of world 3 (the flagship First Promise: clean, warm, lit, and nobody aboard for forty years). Same format as ch1.js (all fields: help in ch1.js). Load it AFTER ch1.js to ch13.js: the last lines join it to window.CH1.
   Nobody new with a face: SILAS (54) came in chapter 12, SELMA, SUVI, MOIRA and ESKO in chapter 11.
   Only voices, cut from the figure of the fight: COVERS (the plates of the welcome committee), COURSES (a trolley with eleven dishes), DAME (the wooden lady of the bow), TABLE (the table of sixty). LOGBOOK is the voice of the first captain in a dome of green storm glass.
   The word of the chapter is "sit down". A ship waits, because a boy of fourteen said "I will be right back". Everybody here has a chair that stays free: Teo for Ina, Selma for Abel, Brisa for somebody whose name she does not say.
   Paid back here: "They are very good chairs" and the sixty plates (chapter 12), the Luck (chapter 12), Page after page: page twelve, the bite out of Hawser's rudder (chapter 1), the cup that is washed and put away upside down (chapter 4).
   Planted here for later: the letter "Leave by noon. Children first." and the hand that wrote it (chapter 15), what the anchor caught (chapters 15 and 23), every isle was built to sail (world 5). */
window.CH14={version:1,chapter:'c14',title:'First Promise',
names:{COVERS:'The welcome committee',COURSES:'Eleven Courses',DAME:'Dame Promise',TABLE:'The table',LOGBOOK:'The log'},
scenes:[
/* ================================================================= 14-1 Wipe Your Feet */
{id:'sc_1401a',kind:'scene',when:'before 14-1',place:'welcome',bg:'welcome',light:'evening',music:'calm',lines:[
 {who:'NIM',t:'She looks as if somebody cleaned her this morning.',face:'surprised',side:'r',cam:'place'},
 {who:'ILO',t:'The lamps are lit. All of them.',face:'surprised',side:'l'},
 {who:'BRISA',t:'This ship has had no crew for forty years.',face:'calm',side:'l',wait:.7},
 {who:'OTTA',t:'Then who is making leek soup?',face:'surprised',side:'l',wait:.9},
 {who:'TEO',t:'I vote that we never find out.',face:'hurt',side:'l'},
 {who:'ANSELM',t:'I hear knives. Somebody is putting them in the right order.',face:'calm',side:'l',snd:'knives_sort',cam:'close',wait:1.2},
 {who:'SILAS',t:'Small ones outside. Large ones inside.',face:'calm',side:'r',do:'enters',wait:.8},
 {who:'BRISA',t:'You came.',face:'happy',side:'l'},
 {who:'SILAS',t:'I am only here for the view.',face:'hurt',side:'r'},
 {who:'OTTA',t:'There is fog on both sides, love.',face:'happy',side:'l',wait:.8},
 {who:'SILAS',t:'...',face:'sad',side:'r',cam:'close',wait:1.1},
 {who:'SILAS',t:'Please wipe your feet. It was always the first thing.',face:'calm',side:'r',wait:.9}]},
{id:'b_14_1_shoes',kind:'bubble',when:'in 14-1 clean shoes',sec:2.8,lines:[
 {who:'SILAS',t:'Clean shoes. Thank you. The ship notices such things.',face:'happy'}]},
{id:'b_14_1_evening',kind:'bubble',when:'in 14-1 good evening',sec:3,lines:[
 {who:'COVERS',t:'Good evening. A table for four? Please stand straight.',face:'calm'}]},
{id:'b_14_1_committee',kind:'bubble',when:'in 14-1 the committee',sec:3,lines:[
 {who:'COVERS',t:'The welcome committee is not finished with your elbows.',face:'calm'}]},
{id:'b_14_1_manners',kind:'bubble',when:'in 14-1 good manners',sec:3,lines:[
 {who:'OTTA',t:'It bows, I bow. That is all it wanted. And now its guard is down!',face:'happy'}]},
{id:'b_14_1_quiet',kind:'bubble',when:'in 14-1 quiet',sec:3,lines:[
 {who:'TEO',t:'A napkin, folded like a swan. It has a better neck than I have.',face:'surprised'}]},
{id:'b_14_1_lost',kind:'bubble',when:'in 14-1 lost',sec:2.8,lines:[
 {who:'SILAS',t:'I am so sorry. I should have said that they are strict. Once more?',face:'sad'}]},
{id:'sc_1401b',kind:'scene',when:'after 14-1',place:'welcome',bg:'welcome',light:'evening',music:'calm',lines:[
 {who:'OTTA',t:'They did not want to hurt us. They wanted us to sit straight.',face:'calm',side:'l'},
 {who:'TEO',t:'My back agrees with them.',face:'hurt',side:'l',wait:.7},
 {who:'ILO',t:'Here is a guest book. The last line is forty years old. "Table for sixty. Eight o\'clock."',face:'surprised',side:'l',cam:'place'},
 {who:'SILAS',t:'That is my handwriting.',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'BRISA',t:'And what time is it now?',face:'calm',side:'l'},
 {who:'TEO',t:'My phone says ten past four. The clock on the wall says two minutes to eight.',face:'surprised',side:'l',snd:'clock_ticks'},
 {who:'SILAS',t:'It said that when I ran.',face:'hurt',side:'r',cam:'close',wait:1.4},
 {who:'OTTA',t:'Two minutes to eight. Then we are not late, love.',face:'happy',side:'l',wait:1.2}]},
/* ================================================================= 14-2 The Soup Is Cold */
{id:'sc_1402a',kind:'scene',when:'before 14-2',place:'galley',bg:'galley',light:'moon',music:'calm',lines:[
 {who:'OTTA',t:'Look at this galley! Copper pots. Sixty spoons on hooks. Teo, I am moving in.',face:'happy',side:'l',cam:'place'},
 {who:'SILAS',t:'Be careful with the third hook. It is loose.',face:'calm',side:'r'},
 {who:'TEO',t:'It is not loose.',face:'calm',side:'l',wait:.7},
 {who:'SILAS',t:'It was loose for four years. Somebody has mended it.',face:'surprised',side:'r',wait:.9},
 {who:'BRISA',t:'Who looks after this ship, Silas?',face:'calm',side:'l'},
 {who:'SILAS',t:'She does it herself, I think. Somebody told her to be ready.',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'OTTA',t:'Leek. Good bones. A little nutmeg. And cold for forty years!',face:'sad',side:'l',snd:'spoon_taste'},
 {who:'TEO',t:'You ate it?',face:'hurt',side:'l',wait:.7},
 {who:'OTTA',t:'That is no way to treat a soup. Three stoves. All of them. Now.',face:'angry',side:'l'}]},
{id:'b_14_2_galley',kind:'bubble',when:'in 14-2 the galley',sec:3.2,lines:[
 {who:'OTTA',t:'Stand beside a stove until it burns. And lead the fat one past it. It carries the soup!',face:'calm'}]},
{id:'b_14_2_stove1',kind:'bubble',when:'in 14-2 stove 1',sec:2.6,lines:[
 {who:'OTTA',t:'One! Do you smell that? That is a kitchen that wakes up.',face:'happy'}]},
{id:'b_14_2_stove2',kind:'bubble',when:'in 14-2 stove 2',sec:2.4,lines:[
 {who:'TEO',t:'Two! I still have both eyebrows. Thank you for asking.',face:'happy'}]},
{id:'b_14_2_stove3',kind:'bubble',when:'in 14-2 stove 3',sec:2.4,lines:[
 {who:'OTTA',t:'Three! Now it is a galley again.',face:'proud'}]},
{id:'b_14_2_cold',kind:'bubble',when:'in 14-2 cold soup',sec:2.8,lines:[
 {who:'TEO',t:'Cold soup in both shoes! I cannot run in soup!',face:'hurt'}]},
{id:'b_14_2_warmed',kind:'bubble',when:'in 14-2 the soup is warm',sec:2.8,lines:[
 {who:'ILO',t:'It walked past the stove. Look at its eyes! It is not ashamed any more.',face:'happy'}]},
{id:'b_14_2_warm',kind:'bubble',when:'in 14-2 warm soup',sec:2.6,lines:[
 {who:'OTTA',t:'Warm soup! Go and stand in it. Nobody has to like it.',face:'happy'}]},
{id:'b_14_2_again',kind:'bubble',when:'in 14-2 warm again',sec:2.4,lines:[
 {who:'OTTA',t:'Another warm one. My mother would cry. Quietly, and into the pot.',face:'proud'}]},
{id:'b_14_2_soup1',kind:'bubble',when:'in 14-2 soup 1',sec:2.4,lines:[
 {who:'COVERS',t:'Excuse us. We heard the word soup.',face:'calm'}]},
{id:'b_14_2_quiet',kind:'bubble',when:'in 14-2 quiet',sec:3,lines:[
 {who:'ILO',t:'An apron, in a very small size. There is a name in it: "Silas. Do not lose this one."',face:'sad'}]},
{id:'b_14_2_lost',kind:'bubble',when:'in 14-2 lost',sec:2.6,lines:[
 {who:'OTTA',t:'Beaten by a starter! Up, all of you. That stays in this kitchen.',face:'angry'}]},
{id:'sc_1402b',kind:'scene',when:'after 14-2',place:'galley',bg:'galley',light:'fire',music:'calm',lines:[
 {who:'OTTA',t:'Six bowls. Sit down. No, not on a chair. On the flour box.',face:'calm',side:'l'},
 {who:'TEO',t:'It is good. Why is it good? It is older than my mother.',face:'surprised',side:'l',snd:'spoon_taste',wait:.8},
 {who:'ANSELM',t:'The big pots still breathe.',face:'calm',side:'l',wait:.8},
 {who:'SILAS',t:'It was carried round for forty years, so it never burned. It was ashamed. So was I.',face:'sad',side:'r',cam:'close',wait:1.3},
 {who:'ILO',t:'You have not touched your bowl, Mister Pannikin.',face:'calm',side:'l'},
 {who:'SILAS',t:'The mess boy eats last. After all the others.',face:'calm',side:'r'},
 {who:'OTTA',t:'All the others have eaten, love.',face:'calm',side:'l',cam:'close',wait:1},
 {who:'SILAS',t:'...',face:'surprised',side:'r',wait:1},
 {who:'SILAS',t:'It needs salt.',face:'happy',side:'r',cam:'close',wait:1.2}]},
/* ================================================================= 14-3 No Thank You */
{id:'sc_1403a',kind:'scene',when:'before 14-3',place:'corridor',bg:'corridor',light:'evening',music:'tense',lines:[
 {who:'COURSES',t:'Good evening! Tonight there are eleven courses.',face:'happy',side:'r',snd:'trolley_goes',cam:'place'},
 {who:'TEO',t:'Thank you. We have just had soup.',face:'calm',side:'l'},
 {who:'COURSES',t:'Then there are ten left. How well this evening goes!',face:'happy',side:'r',wait:.8},
 {who:'BRISA',t:'We would like to walk past you.',face:'calm',side:'l'},
 {who:'COURSES',t:'Past? Past the fish?',face:'surprised',side:'r',wait:.9},
 {who:'SILAS',t:'It practised for a month. Then everybody ran after the first course.',face:'sad',side:'r'},
 {who:'COURSES',t:'The last guest was very happy. A gentleman with lamp oil. He stayed for four days.',face:'proud',side:'r',wait:.9},
 {who:'ILO',t:'Did he want to stay for four days?',face:'surprised',side:'l',cam:'close',wait:.9},
 {who:'COURSES',t:'He waved from the window. All the time.',face:'happy',side:'r',wait:1.2}]},
{id:'b_14_3_dinner',kind:'bubble',when:'in 14-3 dinner',sec:3,lines:[
 {who:'COURSES',t:'Dinner is served! Please do not get up.',face:'happy'}]},
{id:'b_14_3_first',kind:'bubble',when:'in 14-3 the first course',sec:2.6,lines:[
 {who:'COURSES',t:'The first course. A small one. For the appetite.',face:'happy'}]},
{id:'b_14_3_full',kind:'bubble',when:'in 14-3 too full',sec:3,lines:[
 {who:'TEO',t:'I am full. I cannot run. I am a cushion with a wrench.',face:'hurt'}]},
{id:'b_14_3_settles',kind:'bubble',when:'in 14-3 it settles',sec:2.6,lines:[
 {who:'OTTA',t:'A little walk after dinner. It always helps. Up and down!',face:'happy'}]},
{id:'b_14_3_through',kind:'bubble',when:'in 14-3 coming through',sec:2.6,lines:[
 {who:'COURSES',t:'Hot plates! Coming through! Mind your backs!',face:'surprised'}]},
{id:'b_14_3_sixth',kind:'bubble',when:'in 14-3 the sixth',sec:2.6,lines:[
 {who:'COURSES',t:'Number six already. You are such good guests.',face:'proud'}]},
{id:'b_14_3_once',kind:'bubble',when:'in 14-3 all at once',sec:3,lines:[
 {who:'COURSES',t:'You still look hungry. Then all at once!',face:'happy'}]},
{id:'b_14_3_eleven',kind:'bubble',when:'in 14-3 all eleven',sec:3,lines:[
 {who:'BRISA',t:'All the lids are open. It has nothing left in its hands. Now!',face:'proud'}]},
{id:'b_14_3_plate',kind:'bubble',when:'in 14-3 from the first plate',sec:2.6,lines:[
 {who:'COURSES',t:'And now we begin again. With the little one.',face:'happy'}]},
{id:'b_14_3_quiet',kind:'bubble',when:'in 14-3 quiet',sec:3.2,lines:[
 {who:'ILO',t:'The menu. "One to eleven." And below: "If somebody says no, say it again, but warmer."',face:'surprised'}]},
{id:'b_14_3_lost',kind:'bubble',when:'in 14-3 lost',sec:2.6,lines:[
 {who:'COURSES',t:'They sleep. Then I may keep the pudding warm.',face:'happy'}]},
{id:'sc_1403b',kind:'scene',when:'after 14-3',place:'corridor',bg:'corridor',light:'evening',music:'calm',lines:[
 {who:'COURSES',t:'Eleven. Somebody has had all eleven.',face:'surprised',side:'r',cam:'close',wait:1.2},
 {who:'OTTA',t:'It was very good. The fish was dry.',face:'calm',side:'l',wait:.7},
 {who:'COURSES',t:'THANK YOU. Nobody ever tells me!',face:'happy',side:'r',snd:'lids_shut'},
 {who:'TEO',t:'I will never eat again. What was number nine?',face:'hurt',side:'l'},
 {who:'COURSES',t:'Pudding with a small hat.',face:'proud',side:'r',wait:.8},
 {who:'TEO',t:'...',face:'calm',side:'l',wait:.8},
 {who:'TEO',t:'Is there any more of number nine?',face:'happy',side:'l',cam:'close',wait:1.2}]},
/* ================================================================= 14-4 Sixty Doors */
{id:'sc_1404a',kind:'scene',when:'before 14-4',place:'corridor',bg:'corridor',light:'night',music:'calm',lines:[
 {who:'ILO',t:'Sixty doors. Behind every door somebody snores.',face:'surprised',side:'l',snd:'snores',cam:'place'},
 {who:'ANSELM',t:'There is nobody in there.',face:'calm',side:'l',wait:.9},
 {who:'TEO',t:'You could say that a little more slowly. Or not at all.',face:'hurt',side:'l'},
 {who:'ANSELM',t:'They are echoes. They slept here one night before the storm. It was a good night.',face:'calm',side:'l',cam:'close',wait:1},
 {who:'SILAS',t:'I put a hot bottle into each bed. Sixty hot bottles.',face:'calm',side:'r'},
 {who:'BRISA',t:'And if we wake one?',face:'calm',side:'l'},
 {who:'SILAS',t:'Captain Birdwhistle in number seven threw a boot.',face:'hurt',side:'r',wait:.8},
 {who:'OTTA',t:'Then we walk on the carpet. And nobody hits anything. I mean my own hands, too.',face:'calm',side:'l',wait:1}]},
{id:'b_14_4_creak',kind:'bubble',when:'in 14-4 the boards creak',sec:2.6,lines:[
 {who:'ILO',t:'The boards creak! Back to the carpet!',face:'surprised'}]},
{id:'b_14_4_loud',kind:'bubble',when:'in 14-4 skills are loud',sec:3,lines:[
 {who:'SILAS',t:'Please, not so loud! Turn the Auto skills off. They have had a long day.',face:'hurt'}]},
{id:'b_14_4_opens',kind:'bubble',when:'in 14-4 a door opens',sec:2.8,lines:[
 {who:'TEO',t:'A door! That one has not had its coffee!',face:'surprised'}]},
{id:'b_14_4_another',kind:'bubble',when:'in 14-4 another door',sec:2.6,lines:[
 {who:'SILAS',t:'Another door. Good evening, sir. Go back to sleep, sir.',face:'hurt'}]},
{id:'b_14_4_land1',kind:'bubble',when:'in 14-4 the first landing',sec:2.8,lines:[
 {who:'BRISA',t:'These ones walk in their sleep. Here we may be loud. A little.',face:'calm'}]},
{id:'b_14_4_land2',kind:'bubble',when:'in 14-4 the second landing',sec:2.6,lines:[
 {who:'OTTA',t:'Night watch. They never sleep, and it does not suit them.',face:'calm'}]},
{id:'b_14_4_last',kind:'bubble',when:'in 14-4 the last doors',sec:2.6,lines:[
 {who:'TEO',t:'Ten more doors. I am holding my breath. I mean my stomach.',face:'hurt'}]},
{id:'b_14_4_end',kind:'bubble',when:'in 14-4 at the end',sec:2.6,lines:[
 {who:'BRISA',t:'The end of the corridor. Most of them still sleep.',face:'calm'}]},
{id:'b_14_4_nobody',kind:'bubble',when:'in 14-4 nobody woke up',sec:2.8,lines:[
 {who:'SILAS',t:'Sixty doors, and nobody woke up. That has never happened!',face:'happy'}]},
{id:'b_14_4_quiet',kind:'bubble',when:'in 14-4 quiet',sec:3,lines:[
 {who:'TEO',t:'The bed was turned down. There was a mint. It is an old mint. It was a good mint.',face:'happy'}]},
{id:'b_14_4_lost',kind:'bubble',when:'in 14-4 lost',sec:2.6,lines:[
 {who:'SILAS',t:'Now they are all awake. I will make tea. Sixty times.',face:'hurt'}]},
{id:'sc_1404b',kind:'scene',when:'after 14-4',place:'corridor',bg:'corridor',light:'night',music:'calm',lines:[
 {who:'ANSELM',t:'This ship is not empty. It is only polite.',face:'calm',side:'l',cam:'place',wait:1},
 {who:'BRISA',t:'Silas. Why did you run?',face:'calm',side:'l',wait:.8},
 {who:'SILAS',t:'The windows broke. All the chairs moved back at the same time. You never hear a sound like that again.',face:'sad',side:'r',cam:'close',wait:1.1},
 {who:'SILAS',t:'Sixty captains ran to their ships. And I ran where they ran. I was fourteen.',face:'sad',side:'r',wait:1},
 {who:'OTTA',t:'At fourteen you are allowed to run, love.',face:'calm',side:'l',wait:.8},
 {who:'SILAS',t:'I said something to the table. Before I went.',face:'hurt',side:'r',cam:'close',wait:1},
 {who:'TEO',t:'You talked to a table?',face:'surprised',side:'l'},
 {who:'SILAS',t:'It was a very good table.',face:'sad',side:'r',wait:1.3}]},
/* ================================================================= 14-5 A Spoon for Every Ship */
{id:'sc_1405a',kind:'scene',when:'before 14-5',place:'galley',bg:'silverroom',light:'moon',music:'calm',lines:[
 {who:'ILO',t:'The silver room. There is moonlight in here. And there is no window.',face:'surprised',side:'l',cam:'place',wait:.8},
 {who:'SILAS',t:'One spoon for every ship. With her name on it. I polished them on Fridays.',face:'calm',side:'r'},
 {who:'TEO',t:'"Little Patience." "Fair Share." "Not My Idea." Who calls a ship "Not My Idea"?',face:'happy',side:'l'},
 {who:'SILAS',t:'Captain Birdwhistle. His wife bought it.',face:'calm',side:'r',wait:.8},
 {who:'BRISA',t:'Twelve drawers are empty.',face:'calm',side:'l'},
 {who:'SILAS',t:'She rolls in her sleep. Then they run about on the floor. The families would be glad to have them.',face:'sad',side:'r'},
 {who:'ILO',t:'Twelve families. Then I have twelve deliveries.',face:'proud',side:'l',cam:'close',wait:1}]},
{id:'b_14_5_room',kind:'bubble',when:'in 14-5 the silver room',sec:3,lines:[
 {who:'ILO',t:'Tap a spoon and fetch it. Twelve! And please do not step on one.',face:'calm'}]},
{id:'b_14_5_rolls',kind:'bubble',when:'in 14-5 she rolls',sec:2.8,lines:[
 {who:'ANSELM',t:'The ship turns over in bed. Everything slides.',face:'calm'}]},
{id:'b_14_5_drawer',kind:'bubble',when:'in 14-5 a drawer rattles',sec:2.6,lines:[
 {who:'TEO',t:'That drawer rattles. Something in there wants to be a spoon outside.',face:'surprised'}]},
{id:'b_14_5_two',kind:'bubble',when:'in 14-5 two handles',sec:3,lines:[
 {who:'TEO',t:'A spoon with two handles! Who eats like that?',face:'surprised'}]},
{id:'b_14_5_share',kind:'bubble',when:'in 14-5 the fair share',sec:3.2,lines:[
 {who:'OTTA',t:'"The Fair Share". The ship of the twins! Two people, one spoon. Of course.',face:'happy'}]},
{id:'b_14_5_six',kind:'bubble',when:'in 14-5 six spoons',sec:2.4,lines:[
 {who:'ILO',t:'Six! My bag sings when I walk.',face:'happy'}]},
{id:'b_14_5_twelve',kind:'bubble',when:'in 14-5 twelve spoons',sec:2.6,lines:[
 {who:'ILO',t:'Twelve! Nobody on my list is missing.',face:'proud'}]},
{id:'b_14_5_thirteen',kind:'bubble',when:'in 14-5 thirteen',sec:2.8,lines:[
 {who:'ILO',t:'Thirteen? There are twelve on my list. This one has no name on it.',face:'surprised'}]},
{id:'b_14_5_quiet',kind:'bubble',when:'in 14-5 quiet',sec:3,lines:[
 {who:'OTTA',t:'Whoever polished this spoon was sorry about something.',face:'sad'}]},
{id:'b_14_5_lost',kind:'bubble',when:'in 14-5 lost',sec:2.6,lines:[
 {who:'TEO',t:'I slipped on "Not My Idea". It was not my idea.',face:'hurt'}]},
{id:'sc_1405b',kind:'scene',when:'after 14-5',place:'galley',bg:'galley',light:'fire',music:'calm',lines:[
 {who:'OTTA',t:'One question, while the pot is warm. If one chair were free. Who would you put there?',face:'calm',side:'l',cam:'place',wait:.8},
 {who:'TEO',t:'Ina. My sister. She would say that the chairs are wrong.',face:'happy',side:'l'},
 {who:'ILO',t:'Are they wrong?',face:'surprised',side:'l'},
 {who:'TEO',t:'She would be right. She is always right. I miss that.',face:'sad',side:'l',cam:'close',wait:1.2},
 {who:'ANSELM',t:'Somebody who hums.',face:'calm',side:'l',wait:1},
 {who:'ILO',t:'I do not know who. May I say that?',face:'sad',side:'l'},
 {who:'OTTA',t:'You may. Brisa?',face:'calm',side:'l',wait:.7},
 {who:'BRISA',t:'I am not hungry.',face:'calm',side:'l'},
 {who:'OTTA',t:'That is not what I asked.',face:'sad',side:'l',wait:.8},
 {who:'BRISA',t:'...',face:'sad',side:'l',cam:'close',mus:'off',wait:1.6},
 {who:'OTTA',t:'I will put a plate there anyway.',face:'calm',side:'l',snd:'plate_down',mus:'calm',wait:1.3}]},
/* ================================================================= 14-6 Her Face to the Wind */
{id:'sc_1406a',kind:'scene',when:'before 14-6',place:'prow',bg:'prow',light:'evening',music:'sad',lines:[
 {who:'BRISA',t:'The place under the bow is empty. And there are wet footprints on the deck.',face:'surprised',side:'l',cam:'place'},
 {who:'TEO',t:'Very large ones. Very wooden ones.',face:'hurt',side:'l',wait:.7},
 {who:'DAME',t:'Good evening. You must be cold.',face:'calm',side:'r',do:'enters',wait:1},
 {who:'SILAS',t:'Dame Promise. She stood at the front. The captain patted her hand every morning.',face:'surprised',side:'r'},
 {who:'DAME',t:'"We will get everybody there." He said it each day. So I promised it, too.',face:'calm',side:'r',cam:'close',wait:1},
 {who:'DAME',t:'For forty years I have looked into the fog. We do not move. I climbed down to ask somebody why.',face:'sad',side:'r'},
 {who:'BRISA',t:'And who was there?',face:'calm',side:'l'},
 {who:'DAME',t:'Nobody. Only the wind. I do not turn my back on the wind, child. And I let nobody go out into it.',face:'calm',side:'r',mus:'tense',wait:1.2}]},
{id:'b_14_6_lady',kind:'bubble',when:'in 14-6 the lady',sec:3,lines:[
 {who:'DAME',t:'Stay inside. It is warm inside. I will hold the door.',face:'calm'}]},
{id:'b_14_6_turns',kind:'bubble',when:'in 14-6 the wind turns',sec:3,lines:[
 {who:'BRISA',t:'The pennant! The wind turns, and she turns with it. Go to the other side!',face:'surprised'}]},
{id:'b_14_6_behind',kind:'bubble',when:'in 14-6 behind her',sec:2.6,lines:[
 {who:'BRISA',t:'Now we are behind her. Her back is only wood!',face:'proud'}]},
{id:'b_14_6_five',kind:'bubble',when:'in 14-6 five times',sec:2.6,lines:[
 {who:'TEO',t:'Behind her again! We are better at wind than the wind.',face:'happy'}]},
{id:'b_14_6_good',kind:'bubble',when:'in 14-6 she says good',sec:2.6,lines:[
 {who:'DAME',t:'Good. You looked at the pennant. He never did.',face:'happy'}]},
{id:'b_14_6_fog',kind:'bubble',when:'in 14-6 fog at the bow',sec:3,lines:[
 {who:'ANSELM',t:'Fog. She cannot see the wind now. So she listens to it. I listen, too.',face:'calm'}]},
{id:'b_14_6_beams',kind:'bubble',when:'in 14-6 two beams',sec:2.6,lines:[
 {who:'TEO',t:'Light out of both eyes! Between them, not in them!',face:'surprised'}]},
{id:'b_14_6_water',kind:'bubble',when:'in 14-6 like water',sec:2.6,lines:[
 {who:'BRISA',t:'She cuts the deck like water. Out of her way!',face:'surprised'}]},
{id:'b_14_6_quiet',kind:'bubble',when:'in 14-6 quiet',sec:3,lines:[
 {who:'TEO',t:'A telescope. I can see fog. And behind it: larger fog.',face:'calm'}]},
{id:'b_14_6_lost',kind:'bubble',when:'in 14-6 lost',sec:2.6,lines:[
 {who:'DAME',t:'Lie down and rest. I only wanted you to be warm.',face:'calm'}]},
{id:'sc_1406b',kind:'scene',when:'after 14-6',place:'prow',bg:'prow',light:'evening',music:'sad',order:1,lines:[
 {who:'DAME',t:'You do not need a door that is held shut. I see it now.',face:'calm',side:'r'},
 {who:'BRISA',t:'Everybody arrived. All sixty ships. They live over there, behind the fog. With washing lines.',face:'calm',side:'l',wait:1},
 {who:'DAME',t:'Everybody?',face:'surprised',side:'r',cam:'close',wait:1.2},
 {who:'ILO',t:'Six hundred and eleven. And a cat. Somebody counts them every evening.',face:'happy',side:'l',wait:1},
 {who:'DAME',t:'Then we did not stand still. Then we were there.',face:'happy',side:'r',cam:'close',mus:'calm',wait:1.8}]},
{id:'sc_1406c',kind:'scene',when:'after 14-6',place:'prow',bg:'prow',light:'evening',music:'sad',order:2,lines:[
 {who:'DAME',t:'You may ask one thing, child. I am made of oak. I cannot lie.',face:'calm',side:'r'},
 {who:'BRISA',t:'Has anybody been on this ship before us?',face:'calm',side:'l'},
 {who:'DAME',t:'One. In the spring. A woman with a grey hood. She walked like you.',face:'calm',side:'r',wait:.9},
 {who:'BRISA',t:'...',face:'hurt',side:'l',cam:'close',mus:'off',wait:1.6},
 {who:'DAME',t:'She asked if a promise can be too heavy for the one who gave it.',face:'calm',side:'r',mus:'sad'},
 {who:'BRISA',t:'And what did you say?',face:'sad',side:'l'},
 {who:'DAME',t:'Yes. Then she washed her cup, and she left.',face:'sad',side:'r',cam:'close',wait:1.8}]},
/* ================================================================= 14-7 The Log Has a Voice */
{id:'sc_1407a',kind:'scene',when:'before 14-7',place:'corridor',bg:'cabin14',light:'cabin',music:'calm',lines:[
 {who:'TEO',t:'The captain\'s cabin. A bowl of storm glass on the desk. It is warm.',face:'surprised',side:'l',cam:'place'},
 {who:'LOGBOOK',t:'Log of the First Promise. The evening of the storm. We are...',face:'calm',side:'r',snd:'log_part',wait:1},
 {who:'TEO',t:'It talks! It is a voice message! Forty years old!',face:'happy',side:'l'},
 {who:'LOGBOOK',t:'Log of the First Promise. The evening of the storm. We are...',face:'calm',side:'r',snd:'log_stops',wait:.9},
 {who:'ILO',t:'It always stops at the same place.',face:'sad',side:'l'},
 {who:'TEO',t:'The lamp beside it is almost out. Storm glass needs light to speak. If the flame dies, it begins again.',face:'calm',side:'l'},
 {who:'SILAS',t:'That is him. That is the captain. He read the weather to us every evening, like a bedtime story.',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'BRISA',t:'He has waited for forty years to finish one sentence. We give him one minute.',face:'proud',side:'l',wait:1}]},
{id:'b_14_7_one',kind:'bubble',when:'in 14-7 log one',sec:3.2,lines:[
 {who:'LOGBOOK',t:'The evening of the storm. We are sixty ships. The wind takes us like hats.',face:'calm'}]},
{id:'b_14_7_two',kind:'bubble',when:'in 14-7 log two',sec:3.2,lines:[
 {who:'LOGBOOK',t:'I have thrown the anchor. There is no ground here. I threw it all the same.',face:'calm'}]},
{id:'b_14_7_three',kind:'bubble',when:'in 14-7 log three',sec:3.2,lines:[
 {who:'LOGBOOK',t:'Our anchor has caught something. I do not know what it is. It is very big. It holds.',face:'calm'}]},
{id:'b_14_7_four',kind:'bubble',when:'in 14-7 log four',sec:3.2,lines:[
 {who:'LOGBOOK',t:'One after the other, they tie up beside us. I count the lamps. Fifty-eight. Fifty-nine.',face:'calm'}]},
{id:'b_14_7_five',kind:'bubble',when:'in 14-7 log five',sec:3,lines:[
 {who:'LOGBOOK',t:'Sixty.',face:'happy'}]},
{id:'b_14_7_window',kind:'bubble',when:'in 14-7 the window',sec:2.6,lines:[
 {who:'TEO',t:'The window! Stand between the wind and the lamp!',face:'surprised'}]},
{id:'b_14_7_stand',kind:'bubble',when:'in 14-7 you stand in the wind',sec:2.4,lines:[
 {who:'BRISA',t:'I have stood in worse. Talk, Captain!',face:'proud'}]},
{id:'b_14_7_small',kind:'bubble',when:'in 14-7 the flame is small',sec:2.6,lines:[
 {who:'ILO',t:'The flame is small! Everybody to the lamp!',face:'surprised'}]},
{id:'b_14_7_out',kind:'bubble',when:'in 14-7 the lamp is out',sec:2.6,lines:[
 {who:'LOGBOOK',t:'Log of the First Promise. The evening of the...',face:'calm'}]},
{id:'b_14_7_dark',kind:'bubble',when:'in 14-7 dark again',sec:2.4,lines:[
 {who:'TEO',t:'Dark again. He is very patient. I am not!',face:'hurt'}]},
{id:'b_14_7_luck',kind:'bubble',when:'in 14-7 call it luck',sec:3.4,lines:[
 {who:'LOGBOOK',t:'It holds. All of us. Call it luck.',face:'happy'}]},
{id:'b_14_7_quiet',kind:'bubble',when:'in 14-7 quiet',sec:3,lines:[
 {who:'OTTA',t:'His boots. Polished. With a hole in the left one. A good man.',face:'happy'}]},
{id:'b_14_7_lost',kind:'bubble',when:'in 14-7 lost',sec:2.6,lines:[
 {who:'TEO',t:'He begins again. So do we.',face:'calm'}]},
{id:'sc_1407b',kind:'scene',when:'after 14-7',place:'corridor',bg:'cabin14',light:'cabin',music:'sad',lines:[
 {who:'LOGBOOK',t:'Our anchor caught something. Call it luck. We stay here, and we tie the ships together.',face:'calm',side:'r',snd:'log_done'},
 {who:'ILO',t:'The Luck. That is where the name comes from.',face:'surprised',side:'l',cam:'close',wait:1},
 {who:'BRISA',t:'He never looked what it caught.',face:'calm',side:'l',wait:.9},
 {who:'LOGBOOK',t:'One more thing. The boy is not at his place. If somebody finds him: he is not in trouble.',face:'calm',side:'r',mus:'off',wait:1.3},
 {who:'SILAS',t:'...',face:'surprised',side:'r',cam:'close',wait:1.4},
 {who:'LOGBOOK',t:'Tell him that I ran, too. Tell him that supper stays warm.',face:'happy',side:'r',mus:'calm',wait:1.6},
 {who:'SILAS',t:'I was in the wrong line. They called for me. I was in the next line, and I said nothing.',face:'hurt',side:'r',cam:'close',wait:1.6},
 {who:'OTTA',t:'Come, love. It is only one floor up.',face:'calm',side:'l',wait:1.2}]},
/* ================================================================= 14-8 Silas Is Nearly There */
{id:'sc_1408a',kind:'scene',when:'before 14-8',place:'welcome',bg:'stairs14',light:'night',music:'calm',lines:[
 {who:'SILAS',t:'Forty steps. I know every one of them. The ninth one squeaks.',face:'calm',side:'r',cam:'place'},
 {who:'TEO',t:'We can go without you. You can wait here.',face:'calm',side:'l',wait:.8},
 {who:'SILAS',t:'I have waited here for forty years. In a tea house, with a towel. It was also here.',face:'sad',side:'r',cam:'close',wait:1.3},
 {who:'BRISA',t:'Does it help if somebody talks?',face:'calm',side:'l'},
 {who:'SILAS',t:'No.',face:'calm',side:'r',wait:.8},
 {who:'BRISA',t:'Does it help if somebody walks beside you?',face:'calm',side:'l'},
 {who:'SILAS',t:'...',face:'hurt',side:'r',wait:.9},
 {who:'SILAS',t:'Yes, please.',face:'sad',side:'r',cam:'close',wait:1.5}]},
{id:'b_14_8_talk',kind:'bubble',when:'in 14-8 nobody has to talk',sec:2.8,lines:[
 {who:'OTTA',t:'Nobody has to talk. We only walk. Slowly.',face:'calm'}]},
{id:'b_14_8_one',kind:'bubble',when:'in 14-8 silas 1',sec:2.8,lines:[
 {who:'SILAS',t:'I carried the plates in towers of ten. Six times up. Six times down.',face:'calm'}]},
{id:'b_14_8_two',kind:'bubble',when:'in 14-8 silas 2',sec:3,lines:[
 {who:'SILAS',t:'I tell everybody that I like small rooms. I only like rooms without a table.',face:'sad'}]},
{id:'b_14_8_three',kind:'bubble',when:'in 14-8 silas 3',sec:2.8,lines:[
 {who:'SILAS',t:'I can hear the candles from here.',face:'surprised'}]},
{id:'b_14_8_sits',kind:'bubble',when:'in 14-8 he sits down',sec:2.8,lines:[
 {who:'SILAS',t:'I will just sit on this step until you are finished. I am good at that.',face:'hurt'}]},
{id:'b_14_8_rail',kind:'bubble',when:'in 14-8 he polishes the rail',sec:2.8,lines:[
 {who:'TEO',t:'He polishes the rail. In the middle of a fight. I respect that.',face:'surprised'}]},
{id:'b_14_8_forty',kind:'bubble',when:'in 14-8 forty steps',sec:2.6,lines:[
 {who:'SILAS',t:'Forty. They were steeper then.',face:'calm'}]},
{id:'b_14_8_stops',kind:'bubble',when:'in 14-8 he stops',sec:2.8,lines:[
 {who:'OTTA',t:'He stops. Go back to him. Nobody goes up there alone.',face:'calm'}]},
{id:'b_14_8_alone',kind:'bubble',when:'in 14-8 alone',sec:2.6,lines:[
 {who:'SILAS',t:'Hello? ... I believe that I have left something downstairs.',face:'hurt'}]},
{id:'b_14_8_alone2',kind:'bubble',when:'in 14-8 alone again',sec:2.6,lines:[
 {who:'SILAS',t:'It is quite all right. I can also turn round.',face:'sad'}]},
{id:'b_14_8_door',kind:'bubble',when:'in 14-8 at the door',sec:2.8,lines:[
 {who:'SILAS',t:'The door. It was much bigger.',face:'surprised'}]},
{id:'b_14_8_together',kind:'bubble',when:'in 14-8 at the door together',sec:3,lines:[
 {who:'SILAS',t:'The door. And I was not alone on one single step.',face:'happy'}]},
{id:'b_14_8_quiet',kind:'bubble',when:'in 14-8 quiet',sec:3,lines:[
 {who:'SILAS',t:'There is one dull spot on this rail. One. Excuse me for a moment.',face:'calm'}]},
{id:'b_14_8_lost',kind:'bubble',when:'in 14-8 lost',sec:2.6,lines:[
 {who:'SILAS',t:'It was not your fault. Shall we take the first step again?',face:'sad'}]},
{id:'sc_1408b',kind:'scene',when:'after 14-8',place:'welcome',bg:'stairs14',light:'night',music:'calm',lines:[
 {who:'SILAS',t:'There is light under the door.',face:'surprised',side:'r',cam:'place',wait:1.1},
 {who:'ANSELM',t:'Sixty candles. And one very old piece of wood. It holds its breath.',face:'calm',side:'l',wait:1},
 {who:'SILAS',t:'I cannot. I have my hand on the handle, and I cannot.',face:'hurt',side:'r',cam:'close',wait:1.3},
 {who:'BRISA',t:'Then we go in first. And you come when you come.',face:'calm',side:'l'},
 {who:'SILAS',t:'What do I say to it? After forty years?',face:'sad',side:'r'},
 {who:'OTTA',t:'What did you say to it when you went?',face:'calm',side:'l',cam:'close',wait:1.2},
 {who:'SILAS',t:'...',face:'surprised',side:'r',wait:1.5}]},
/* ================================================================= 14-9 The Table of Sixty */
{id:'sc_1409a',kind:'scene',when:'before 14-9',place:'dining',bg:'dining14',light:'candles',music:'tense',lines:[
 {who:'TABLE',t:'GOOD EVENING. YOU ARE THE FIRST. PLEASE SIT.',face:'calm',side:'r',snd:'table_kneels',cam:'place',wait:1.2},
 {who:'TEO',t:'The door is shut. It did that very politely.',face:'surprised',side:'l',snd:'door_polite',wait:.7},
 {who:'BRISA',t:'We are not your guests. The storm was forty years ago.',face:'calm',side:'l'},
 {who:'TABLE',t:'THE BOY PUT HIS HAND ON ME. HE SAID: NOBODY LEAVES BEFORE EVERYBODY SITS.',face:'calm',side:'r',cam:'close',wait:1.2},
 {who:'ILO',t:'Sixty chairs. And we are five.',face:'surprised',side:'l'},
 {who:'OTTA',t:'We have already eaten, thank you.',face:'calm',side:'l',wait:.8},
 {who:'TABLE',t:'...',face:'sad',side:'r',mus:'off',wait:1.2},
 {who:'TEO',t:'Otta. I think that was the wrong thing to say.',face:'hurt',side:'l',mus:'tense',wait:1}]},
{id:'b_14_9_first',kind:'bubble',when:'in 14-9 you are the first',sec:2.8,lines:[
 {who:'TABLE',t:'YOU ARE THE FIRST. SIXTY ARE EXPECTED.',face:'calm'}]},
{id:'b_14_9_sit',kind:'bubble',when:'in 14-9 please sit',sec:3.2,lines:[
 {who:'BRISA',t:'A star over one row of chairs! Turn to it, all of you, and they sit down!',face:'surprised'}]},
{id:'b_14_9_ten',kind:'bubble',when:'in 14-9 ten chairs',sec:2.6,lines:[
 {who:'TEO',t:'Ten chairs sit! Chairs can sit. I have to tell Ina.',face:'happy'}]},
{id:'b_14_9_brings',kind:'bubble',when:'in 14-9 it brings you a chair',sec:2.6,lines:[
 {who:'TEO',t:'It brings us chairs! Very fast ones!',face:'hurt'}]},
{id:'b_14_9_soup',kind:'bubble',when:'in 14-9 soup is served',sec:2.4,lines:[
 {who:'TABLE',t:'THE SOUP. PLEASE BEGIN.',face:'calm'}]},
{id:'b_14_9_forks',kind:'bubble',when:'in 14-9 forks first',sec:2.4,lines:[
 {who:'ANSELM',t:'Forks. From above. In the right order.',face:'surprised'}]},
{id:'b_14_9_sixty',kind:'bubble',when:'in 14-9 sixty',sec:3,lines:[
 {who:'BRISA',t:'All sixty sit! It kneels down to count them. Now!',face:'proud'}]},
{id:'b_14_9_sixty2',kind:'bubble',when:'in 14-9 sixty again',sec:2.6,lines:[
 {who:'OTTA',t:'Sixty again! It wants to believe it so much.',face:'sad'}]},
{id:'b_14_9_nobody',kind:'bubble',when:'in 14-9 nobody sits there',sec:3,lines:[
 {who:'TABLE',t:'NOBODY SITS THERE. NOBODY HAS EVER SAT THERE.',face:'sad'}]},
{id:'b_14_9_more',kind:'bubble',when:'in 14-9 there is more',sec:2.8,lines:[
 {who:'TABLE',t:'THERE IS MORE. THERE IS ALWAYS MORE.',face:'angry'}]},
{id:'b_14_9_cloth',kind:'bubble',when:'in 14-9 the cloth',sec:3,lines:[
 {who:'ILO',t:'It pulls the cloth! It comes with everything on it! To the other side!',face:'surprised'}]},
{id:'b_14_9_respect',kind:'bubble',when:'in 14-9 with great respect',sec:2.4,lines:[
 {who:'TABLE',t:'WITH GREAT RESPECT: SIT.',face:'angry'}]},
{id:'b_14_9_bow',kind:'bubble',when:'in 14-9 the bow holds the knife',sec:2.6,lines:[
 {who:'OTTA',t:'I have the knife! It is as long as Teo!',face:'proud'}]},
{id:'b_14_9_back',kind:'bubble',when:'in 14-9 right back',sec:3.2,lines:[
 {who:'TABLE',t:'HE SAID THAT HE WOULD BE RIGHT BACK.',face:'sad'}]},
{id:'b_14_9_candles',kind:'bubble',when:'in 14-9 the candles flare',sec:2.8,lines:[
 {who:'BRISA',t:'The candles! Into the ring, everybody, close together!',face:'surprised'}]},
{id:'b_14_9_breath',kind:'bubble',when:'in 14-9 out of breath',sec:2.6,lines:[
 {who:'TEO',t:'It is out of breath. Can a table be tired? This one can.',face:'surprised'}]},
{id:'b_14_9_quiet',kind:'bubble',when:'in 14-9 quiet',sec:3,lines:[
 {who:'ILO',t:'One plate is smaller than the others. It stands next to the kitchen door.',face:'sad'}]},
{id:'b_14_9_lost',kind:'bubble',when:'in 14-9 lost',sec:2.8,lines:[
 {who:'TABLE',t:'THEY SIT. BUT THEY DO NOT EAT.',face:'sad'}]},
{id:'sc_1409b',kind:'scene',when:'after 14-9',place:'dining',bg:'dining14',light:'candles',music:'sad',order:1,lines:[
 {who:'TABLE',t:'FIFTY-NINE. FIFTY-NINE. WHERE IS HE?',face:'sad',side:'r',cam:'place',wait:1.2},
 {who:'SILAS',t:'Excuse me. Sorry. Excuse me.',face:'hurt',side:'r',do:'enters',snd:'door_polite',wait:1},
 {who:'SILAS',t:'I said that I would be right back.',face:'hurt',side:'r',cam:'close',mus:'off',wait:1.8},
 {who:'TABLE',t:'...',face:'surprised',side:'r',wait:1.6},
 {who:'SILAS',t:'It took a little longer.',face:'sad',side:'r',cam:'close',wait:1.8},
 {who:'TABLE',t:'SIXTY. THE SOUP IS STILL WARM.',face:'happy',side:'r',snd:'chairs_sit',mus:'calm',wait:1.8},
 {who:'OTTA',t:'There, love. Sit down. Then you wash, and I dry.',face:'happy',side:'l',wait:1.2}]},
{id:'sc_1409c',kind:'scene',when:'after 14-9',place:'dining',bg:'dining14',light:'candles',music:'calm',order:2,lines:[
 {who:'ILO',t:'Page twelve! It was under the captain\'s plate. It has gravy on it.',face:'happy',side:'l',snd:'page_turn'},
 {who:'TEO',t:'Wheels. Rudders. Every isle has one. They were built to sail.',face:'surprised',side:'l',cam:'place',wait:1},
 {who:'TEO',t:'Look, that is Hawser. And its rudder has a bite out of it. Brisa, lend me your sword.',face:'surprised',side:'l',wait:.8},
 {who:'BRISA',t:'...',face:'surprised',side:'l',cam:'close',wait:1},
 {who:'BRISA',t:'It fits.',face:'surprised',side:'l',cam:'close',mus:'off',wait:1.6},
 {who:'TEO',t:'You have been carrying a piece of an island. On your back. Up stairs.',face:'surprised',side:'l',mus:'calm',wait:.9},
 {who:'OTTA',t:'And I told you that it was a big one.',face:'happy',side:'l',wait:1}]},
{id:'sc_1409d',kind:'scene',when:'after 14-9',place:'dining',bg:'feast14',light:'candles',music:'calm',order:3,lines:[
 {who:'SELMA',t:'Sixty families at one table! Tolland! Here! I count while I eat!',face:'happy',side:'r',cam:'place',snd:'feast_hall',do:'enters'},
 {who:'ESKO',t:'Moira, I have found eleven of your cups. They were always here. It was a bird.',face:'happy',side:'r',do:'enters'},
 {who:'SELMA',t:'This chair stays free. That one is for Abel.',face:'calm',side:'r',cam:'close',wait:1.4},
 {who:'SILAS',t:'I have already laid his place.',face:'calm',side:'r',cam:'close',wait:1.4},
 {who:'SELMA',t:'Six hundred and eleven. And Silas Pannikin. Six hundred and twelve!',face:'proud',side:'r',wait:1},
 {who:'SILAS',t:'Here.',face:'happy',side:'r',cam:'close',wait:1.8},
 {who:'OTTA',t:'Brisa. There is one cup too many. It is washed. And put away upside down.',face:'surprised',side:'l',mus:'off',wait:1.6}]},
{id:'sc_1409e',kind:'scene',when:'after 14-9',place:'dining',bg:'feast14',light:'candles',music:'sad',order:4,lines:[
 {who:'BRISA',t:'...',face:'hurt',side:'l',cam:'close',wait:1.8},
 {who:'SUVI',t:'There is a letter under it. I can read. "Leave by noon. Children first."',face:'proud',side:'r',do:'enters',wait:1},
 {who:'MOIRA',t:'Leave? We have not had pudding.',face:'happy',side:'r',do:'enters',snd:'feast_laughs',wait:1},
 {who:'SUVI',t:'She laughs. Why does your friend not laugh?',face:'calm',side:'r',cam:'close',wait:1.4},
 {who:'OTTA',t:'She is not hungry, love.',face:'sad',side:'l',cam:'close',wait:2}]}],
/* ================================================================= help on the stage page */
tips:{'14-1':'The plates bow before they attack: a white star shines. Turn your front to it in time, and the plate stands open for three seconds.',
'14-2':'Tap a stove and stay beside it until it burns. A tureen that walks past a burning stove brings warm soup. Warm soup heals everybody who stands in it.',
'14-3':'A full hero is slow. Walk a few steps up and down, and the dinner settles. When the trolley rolls through the corridor, stand above or below it.',
'14-4':'Turn the Auto skills off before you walk. Tap along the red carpet. On the bare boards the doors begin to rattle.',
'14-5':'Tap a spoon, and the team fetches it. When the ship rolls, all spoons slide to one side. Wait for them there.',
'14-6':'The pennant shows the wind. She looks into it. Walk to the green side, there her back is open.',
'14-7':'The flame grows while the team stands beside the lamp. When the window opens, stand between the window and the lamp.',
'14-8':'Silas walks only while somebody is near him. Stay beside him. During a fight he sits on a step and waits.',
'14-9':'The star walks clockwise from one row of chairs to the next. Turn your front to it, and ten chairs sit down. When all sixty sit, the table kneels: use your best skills then.'},
/* ================================================================= said in the harbour */
home:[
 {who:'BRISA',if:{done:'14-6',not_done:'14-9'},face:'sad',t:'"She walked like you." Many people walk. It means nothing.'},
 {who:'BRISA',if:{done:'14-9'},face:'sad',t:'I washed that cup again. I put it away the right way up. Then I turned it round.'},
 {who:'TEO',if:{done:'14-3'},face:'happy',t:'Eleven courses. I can still feel number seven. It was the one with the hat. No, that was nine.'},
 {who:'TEO',if:{done:'14-9'},face:'surprised',t:'Every isle has a wheel and a rudder. So somebody could steer Hawser. Like a bus. A very big bus with a bakery on it.'},
 {who:'OTTA',if:{done:'14-2'},face:'proud',t:'Leek, bones, a little nutmeg. And carry it round for forty years. I will leave out the last step.'},
 {who:'OTTA',if:{done:'14-9'},face:'calm',t:'Silas dries the way other people pray. I let him have the big plates.'},
 {who:'ILO',if:{done:'14-5'},face:'happy',t:'Twelve families have their spoon back. One old captain kissed it. Then he ate jam with it at once.'},
 {who:'ILO',if:{done:'14-9'},face:'calm',t:'I read the letter again. "Children first." Whoever wrote that is not a bad person. I would like to tell Brisa that. I do not know how.'},
 {who:'ANSELM',if:{done:'14-4'},face:'calm',t:'Sixty people who are not there snore in sixty different keys. Together it is almost a song.'},
 {who:'PIP',if:{done:'14-9'},face:'surprised',t:'You ate with a TABLE? I mean: not at it. With it. Did it have good manners?'}],
/* ================================================================= the guest book, written by Silas */
journal:[
 {stage:'14-1',who:'SILAS',t:'Four guests, and all of them wiped their feet. I only watched. I came for the view.'},
 {stage:'14-2',who:'SILAS',t:'The three stoves burn. I had soup. I was the last one, as always. It was correct.'},
 {stage:'14-3',who:'SILAS',t:'All eleven courses were eaten. The trolley cried a little into the pudding. The young man asked for more.'},
 {stage:'14-4',who:'SILAS',t:'Nobody woke up. I would like to write that again. Nobody woke up.'},
 {stage:'14-5',who:'SILAS',t:'Twelve spoons went home. The thirteenth has no name on it. I know whose it is. I will say it tomorrow.'},
 {stage:'14-6',who:'SILAS',t:'The lady is back at the front of the ship. I patted her hand. Somebody should do that every day.'},
 {stage:'14-7',who:'SILAS',t:'"He is not in trouble." I heard it myself. I write it down here, in case I do not believe it later.'},
 {stage:'14-8',who:'SILAS',t:'Forty steps. Nobody said anything, the whole way. I have never been told anything so kind.'},
 {stage:'14-9',who:'SILAS',t:'I went back. It said that the soup is still warm. Table for sixty: finished. Signed, Silas Pannikin, mess boy.'}]};
/* all chapters in one book */
(function(){var a=window.CH1,b=window.CH14,k;if(!a||a.with14)return;a.with14=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var T=window.HZAPP&&window.HZAPP.tips,q;if(!T){if(++n>600)clearInterval(t);return}clearInterval(t);for(q in b.tips)if(!T[q])T[q]=b.tips[q]},200)}})();
