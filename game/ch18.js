/* The story of chapter 18, "The Long Shift", the third of world 4 (the works of Quench: three hundred people have not been home since Monday). Same format as ch1.js (all fields: help in ch1.js). Load it AFTER ch1.js to ch17.js: the last lines join it to window.CH1.
   New with a face: IDA (9, reads gauges, says true things), KARSTEN (29, time clerk, says sorry to doors) and ROALD (63, foreman, the first man who went back through the gate thirty years ago). Only voices: BRICK, HOB (the stove), TONGS, STAMP (the clock), SOW, BACKPAY (the safe), OVERTIME, WORKERS and FINA (Ida's mother).
   The word of the chapter is "sit". A whole hall sits down and wins. Brisa is the only one who stays on her feet.
   Paid back here: the works whistle that only calls people in (chapter 17), eleven verses about the lady with the ladle, the strike pot that was never washed, who told the plough to wait (chapter 16).
   Planted here for later: Quenby's red wax and the one turn tighter (chapter 20), four letters that were never sent, the second chair at Roald's table and the hammer beside his door (chapter 19), "I will stand" (chapter 19). */
window.CH18={version:1,chapter:'c18',title:'The Long Shift',
names:{IDA:'Ida Rask',KARSTEN:'Karsten Duly',ROALD:'Roald Stithe',BRICK:'A hot brick',HOB:'A Hobmother',TONGS:'A pair of tongs',STAMP:'A Clockstamp',SOW:'The Sow',BACKPAY:'Back Pay',OVERTIME:'Overtime',WORKERS:'Three hundred people',FINA:'Fina Rask'},
scenes:[
/* ================================================================= 18-1 Forty Empty Beds */
{id:'sc_1801a',kind:'scene',when:'before 18-1',place:'sleephall',bg:'steps18',light:'morning',music:'calm',lines:[
 {who:'IDA',t:'My mum went to work on Monday.',face:'calm',side:'r',do:'enters',wait:1},
 {who:'TEO',t:'It is Friday.',face:'surprised',side:'l'},
 {who:'IDA',t:'Not in there. In there it is still Monday.',face:'calm',side:'r',cam:'close',snd:'forge_far',wait:1.8},
 {who:'KARSTEN',t:'Sorry. By order of Osric Quenby. Every chain one turn tighter. Sorry.',face:'sad',side:'r',do:'enters'},
 {who:'KARSTEN',t:'The shift ends when the work ends.',face:'calm',side:'r'},
 {who:'OTTA',t:'And when does the work end, love?',face:'calm',side:'l'},
 {who:'KARSTEN',t:'It... does not say.',face:'surprised',side:'r',cam:'close',wait:1.4},
 {who:'BRISA',t:'Tight chains feed the storm. We can prove it.',face:'angry',side:'l'},
 {who:'KARSTEN',t:'Please write to Inkstair. They answer in six weeks.',face:'sad',side:'r'},
 {who:'ILO',t:'That order has his best red wax. I still know the smell.',face:'sad',side:'l',cam:'close',wait:1.4},
 {who:'IDA',t:'Are you the soup lady from the song?',face:'surprised',side:'r'},
 {who:'OTTA',t:'There is a song?',face:'surprised',side:'l'},
 {who:'IDA',t:'Eleven verses. You die in the last one.',face:'calm',side:'r',cam:'close',wait:1.8},
 {who:'OTTA',t:'With the ladle in my hand, I hope.',face:'calm',side:'l'},
 {who:'IDA',t:'Of course with the ladle.',face:'happy',side:'r',wait:1.2}]},
{id:'b_18_1_cold',kind:'bubble',when:'in 18-1 all the beds are cold',sec:3,lines:[
 {who:'OTTA',t:'Forty beds, all made. And not one foot in them.',face:'sad'}]},
{id:'b_18_1_white',kind:'bubble',when:'in 18-1 a brick is white hot',sec:2.6,lines:[
 {who:'BRICK',t:'COLD FEET? WHERE ARE THE COLD FEET?',face:'calm'}]},
{id:'b_18_1_one',kind:'bubble',when:'in 18-1 one warm bed',sec:3,lines:[
 {who:'TEO',t:'It fell asleep. And the bed is warm! Come and stand beside it, all of you.',face:'happy'}]},
{id:'b_18_1_warm',kind:'bubble',when:'in 18-1 the bed is warm',sec:2.4,lines:[
 {who:'ANSELM',t:'Oh. That is very good for old knees.',face:'happy'}]},
{id:'b_18_1_hole',kind:'bubble',when:'in 18-1 too hot for a bed',sec:3,lines:[
 {who:'OTTA',t:'Too hot! Now the blanket has a hole. Cool it with a skill first.',face:'surprised'}]},
{id:'b_18_1_hole2',kind:'bubble',when:'in 18-1 one more burnt bed',sec:2.8,lines:[
 {who:'IDA',t:'That is Big Arne\'s bed. He will say a word about that.',face:'surprised'}]},
{id:'b_18_1_more',kind:'bubble',when:'in 18-1 more bricks',sec:3,lines:[
 {who:'BRICK',t:'NOBODY CAME ON MONDAY. NOBODY CAME ON TUESDAY.',face:'sad'}]},
{id:'b_18_1_six',kind:'bubble',when:'in 18-1 six warm beds',sec:3,lines:[
 {who:'OTTA',t:'Six warm beds. If somebody comes home tonight, we are ready.',face:'happy'}]},
{id:'b_18_1_quiet',kind:'bubble',when:'in 18-1 quiet',sec:3.2,lines:[
 {who:'BRISA',t:'A blanket with half a name sewn on. The needle is still in it.',face:'sad'}]},
{id:'b_18_1_lost',kind:'bubble',when:'in 18-1 lost',sec:2.8,lines:[
 {who:'OTTA',t:'Lie down for a minute. There are forty beds.',face:'calm'}]},
{id:'sc_1801b',kind:'scene',when:'after 18-1',place:'sleephall',bg:'beds18',light:'day',music:'calm',lines:[
 {who:'IDA',t:'Number seventeen is my mum. By the window.',face:'calm',side:'r',snd:'bread_down',wait:1},
 {who:'OTTA',t:'It is warm now, love.',face:'happy',side:'l'},
 {who:'IDA',t:'Good. Then we both wait.',face:'calm',side:'r',cam:'close',wait:1.8},
 {who:'BRISA',t:'How do you know that she is all right in there?',face:'calm',side:'l'},
 {who:'IDA',t:'They sing when the hammers change. I sit at the gate and count the voices.',face:'calm',side:'r'},
 {who:'TEO',t:'And?',face:'calm',side:'l'},
 {who:'IDA',t:'On Monday they sang all of it. Now they only sing the easy part.',face:'sad',side:'r',cam:'close',snd:'forge_far',wait:2.4},
 {who:'BRISA',t:'Which way is the chain hall?',face:'angry',side:'l'},
 {who:'IDA',t:'I drew a map. It is correct.',face:'proud',side:'r',wait:1.2}]},
/* ================================================================= 18-2 Shut That Door */
{id:'sc_1802a',kind:'scene',when:'before 18-2',place:'doorway',bg:'doors18',light:'day',music:'calm',lines:[
 {who:'TEO',t:'Fire on this side. Snow on that side. Who builds a corridor like this?',face:'surprised',side:'l',do:'enters',wait:1},
 {who:'KARSTEN',t:'The windows broke on Wednesday. I wrote a form. The form is also frozen.',face:'sad',side:'r'},
 {who:'HOB',t:'SHUT THAT DOOR! WERE YOU BORN IN A BARN?',face:'angry',side:'r',cam:'place',snd:'snow_door',wait:1.6},
 {who:'OTTA',t:'At last. Somebody who says it before I do.',face:'happy',side:'l'},
 {who:'IDA',t:'The families stand behind the gate. They bring supper every day. Nobody opens.',face:'sad',side:'r'},
 {who:'KARSTEN',t:'There are three locks. For safety.',face:'calm',side:'r'},
 {who:'BRISA',t:'Whose?',face:'angry',side:'l',cam:'close',wait:1},
 {who:'KARSTEN',t:'...',face:'hurt',side:'r',cam:'close',wait:2.4}]},
{id:'b_18_2_fire',kind:'bubble',when:'in 18-2 a furnace door',sec:2.6,lines:[
 {who:'TEO',t:'A door shakes! Do not stand in front of it!',face:'surprised'}]},
{id:'b_18_2_shut',kind:'bubble',when:'in 18-2 shut that door',sec:2.6,lines:[
 {who:'HOB',t:'THERE IS A DRAUGHT! SHUT THAT DOOR!',face:'angry'}]},
{id:'b_18_2_in',kind:'bubble',when:'in 18-2 come in dear',sec:2.8,lines:[
 {who:'HOB',t:'YOU ARE FREEZING, DEAR. COME IN. COME IN.',face:'happy'}]},
{id:'b_18_2_hot',kind:'bubble',when:'in 18-2 the guest is warm',sec:3,lines:[
 {who:'BRISA',t:'It comes out hotter than before! Next time, two skills on the stove.',face:'angry'}]},
{id:'b_18_2_sleep',kind:'bubble',when:'in 18-2 the guest sleeps',sec:2.6,lines:[
 {who:'OTTA',t:'It sleeps like a baby. A very heavy baby.',face:'happy'}]},
{id:'b_18_2_two',kind:'bubble',when:'in 18-2 two stoves',sec:2.6,lines:[
 {who:'HOB',t:'WHO HAS NOT EATEN? HANDS UP.',face:'calm'}]},
{id:'b_18_2_gate',kind:'bubble',when:'in 18-2 the gate',sec:3,lines:[
 {who:'IDA',t:'There! That is the gate. I can hear a goat on the other side.',face:'happy'}]},
{id:'b_18_2_one',kind:'bubble',when:'in 18-2 one lock',sec:3,lines:[
 {who:'KARSTEN',t:'That was... that belongs to the Registry. Sorry. Please go on.',face:'surprised'}]},
{id:'b_18_2_locks',kind:'bubble',when:'in 18-2 two locks',sec:3,lines:[
 {who:'KARSTEN',t:'I could write that it was open. Could I? I think I could.',face:'calm'}]},
{id:'b_18_2_open',kind:'bubble',when:'in 18-2 the gate is open',sec:2.8,lines:[
 {who:'OTTA',t:'In with you, all of you! And shut that door!',face:'happy'}]},
{id:'b_18_2_quiet',kind:'bubble',when:'in 18-2 quiet',sec:3.2,lines:[
 {who:'TEO',t:'A flask on the window sill. "For Papa." It is from Tuesday.',face:'sad'}]},
{id:'b_18_2_lost',kind:'bubble',when:'in 18-2 lost',sec:2.8,lines:[
 {who:'HOB',t:'SIT. EAT. THEN YOU MAY FIGHT ME AGAIN.',face:'calm'}]},
{id:'sc_1802b',kind:'scene',when:'after 18-2',place:'doorway',bg:'doors18',light:'gold',music:'calm',lines:[
 {who:'KIRSA',t:'Make way! History is coming through!',face:'happy',side:'r',do:'enters',snd:'ladle_taps',wait:1.2},
 {who:'OTTA',t:'You carried the strike pot up here? The whole road?',face:'surprised',side:'l'},
 {who:'KIRSA',t:'It knows the way, love.',face:'proud',side:'r',cam:'close',wait:1.6},
 {who:'IDA',t:'Thirty-one people with baskets, nine dogs and one goat. I counted.',face:'calm',side:'r'},
 {who:'KARSTEN',t:'I am afraid that I have to write a report about this.',face:'sad',side:'r'},
 {who:'OTTA',t:'Of course you do. Do you take salt?',face:'calm',side:'l',wait:1},
 {who:'KARSTEN',t:'...A little. Thank you. Sorry.',face:'happy',side:'r',cam:'close',wait:2}]},
/* ================================================================= 18-3 The Sow of Bed Four */
{id:'sc_1803a',kind:'scene',when:'before 18-3',place:'casthall',bg:'sand18',light:'dark',music:'calm',lines:[
 {who:'BRISA',t:'That mould has six legs.',face:'surprised',side:'l',do:'enters',wait:1},
 {who:'KARSTEN',t:'Bed number four. It was poured full every day for forty years. On Tuesday it got up.',face:'calm',side:'r'},
 {who:'SOW',t:'HANDS OFF.',face:'angry',side:'r',cam:'place',snd:'roof_groans',wait:1.4},
 {who:'OTTA',t:'Look at her. Twelve bars, six on each side. Like a mother with her little ones.',face:'sad',side:'l'},
 {who:'KARSTEN',t:'We do call it a sow. And the bars are pigs. It is a technical word. Sorry.',face:'calm',side:'r'},
 {who:'ILO',t:'We need twelve good bars for the helms.',face:'calm',side:'l'},
 {who:'BRISA',t:'She will not give them to us.',face:'calm',side:'l'},
 {who:'OTTA',t:'No. They always took them out while they were still warm.',face:'sad',side:'l',cam:'close',wait:2}]},
{id:'b_18_3_chan',kind:'bubble',when:'in 18-3 the big channel',sec:2.8,lines:[
 {who:'BRISA',t:'The big channel glows! Into a small mould, quickly!',face:'angry'}]},
{id:'b_18_3_into',kind:'bubble',when:'in 18-3 into a small mould',sec:2.8,lines:[
 {who:'TEO',t:'It is made for a bar of iron. We are thinner. Most of us.',face:'calm'}]},
{id:'b_18_3_safe',kind:'bubble',when:'in 18-3 safe in the small mould',sec:2.6,lines:[
 {who:'ANSELM',t:'It runs past us. It is rather cosy down here.',face:'happy'}]},
{id:'b_18_3_one',kind:'bubble',when:'in 18-3 one bar',sec:2.4,lines:[
 {who:'SOW',t:'THAT IS MINE. PUT IT BACK.',face:'hurt'}]},
{id:'b_18_3_sand',kind:'bubble',when:'in 18-3 they come out of the sand',sec:2.8,lines:[
 {who:'ILO',t:'Bricks! They come out of the sand like potatoes!',face:'surprised'}]},
{id:'b_18_3_counts',kind:'bubble',when:'in 18-3 she counts her bars',sec:3,lines:[
 {who:'SOW',t:'ONE. TWO. THREE. ... WHERE IS FOUR?',face:'sad'}]},
{id:'b_18_3_twelve',kind:'bubble',when:'in 18-3 she counts to twelve',sec:3,lines:[
 {who:'SOW',t:'THERE WERE TWELVE. THERE WERE ALWAYS TWELVE.',face:'hurt'}]},
{id:'b_18_3_bare',kind:'bubble',when:'in 18-3 this side is bare',sec:2.8,lines:[
 {who:'BRISA',t:'This side is bare! She has nothing left to hide behind.',face:'proud'}]},
{id:'b_18_3_light',kind:'bubble',when:'in 18-3 she is lighter now',sec:2.6,lines:[
 {who:'TEO',t:'She is lighter now. That means faster. Careful!',face:'surprised'}]},
{id:'b_18_3_all',kind:'bubble',when:'in 18-3 all twelve',sec:3.2,lines:[
 {who:'OTTA',t:'All twelve, old girl. They are cold now. They are ready to go.',face:'sad'}]},
{id:'b_18_3_quiet',kind:'bubble',when:'in 18-3 quiet',sec:3.2,lines:[
 {who:'OTTA',t:'A spoon, cast in sand. Somebody made it in their lunch break. So there was one once.',face:'happy'}]},
{id:'b_18_3_lost',kind:'bubble',when:'in 18-3 lost',sec:2.8,lines:[
 {who:'SOW',t:'LIE DOWN NOW. ALL IN A ROW. GOOD.',face:'calm'}]},
{id:'sc_1803b',kind:'scene',when:'after 18-3',place:'casthall',bg:'sand18',light:'gold',music:'calm',lines:[
 {who:'KARSTEN',t:'Iron that leaves the works must be written down. How many bars was that?',face:'calm',side:'r',do:'enters'},
 {who:'ILO',t:'Twelve.',face:'calm',side:'l'},
 {who:'KARSTEN',t:'I see... none. My glasses are wet. Sorry.',face:'calm',side:'r',cam:'close',snd:'pencil_nail',wait:2},
 {who:'OTTA',t:'Karsten, love. When did you last sleep?',face:'sad',side:'l'},
 {who:'KARSTEN',t:'I am quite all right, thank you.',face:'happy',side:'r'},
 {who:'IDA',t:'That is not true. You said it very nicely.',face:'calm',side:'r',cam:'close',wait:2},
 {who:'KARSTEN',t:'...',face:'surprised',side:'r',cam:'close',wait:1.8},
 {who:'KARSTEN',t:'On Monday. The real one.',face:'sad',side:'r',cam:'close',wait:2.2}]},
/* ================================================================= 18-4 Catch */
{id:'sc_1804a',kind:'scene',when:'before 18-4',place:'rivets',bg:'rivet18',light:'day',music:'calm',lines:[
 {who:'ILO',t:'The bridge hangs in the middle. We need the one half that is over there.',face:'calm',side:'l',do:'enters'},
 {who:'KARSTEN',t:'Three stoves drive it. They are cold. Nobody may leave their place to light them.',face:'sad',side:'r'},
 {who:'TONGS',t:'HEADS UP!',face:'angry',side:'r',cam:'place',snd:'safe_clicks',wait:1.2},
 {who:'TEO',t:'That was a red hot rivet. It went past my ear.',face:'surprised',side:'l',wait:1},
 {who:'OTTA',t:'One throws, one catches. That was always two people, and they were always friends.',face:'calm',side:'l'},
 {who:'BRISA',t:'And who catches now?',face:'calm',side:'l'},
 {who:'KARSTEN',t:'It is... not in the budget.',face:'sad',side:'r',cam:'close',wait:1.6},
 {who:'TEO',t:'Then we catch. Turn the front to it, stand beside a stove, and hope.',face:'happy',side:'l',wait:1}]},
{id:'b_18_4_cold',kind:'bubble',when:'in 18-4 three cold stoves',sec:3,lines:[
 {who:'ILO',t:'Three cold stoves. Stand beside one, and let them throw at us.',face:'calm'}]},
{id:'b_18_4_star',kind:'bubble',when:'in 18-4 wait for the star',sec:2.6,lines:[
 {who:'BRISA',t:'Wait for the white star. Then turn the front to it!',face:'calm'}]},
{id:'b_18_4_own',kind:'bubble',when:'in 18-4 it catches its own rivet',sec:2.6,lines:[
 {who:'TONGS',t:'HEADS... OH. THAT ONE IS MINE.',face:'surprised'}]},
{id:'b_18_4_you',kind:'bubble',when:'in 18-4 they throw to you',sec:2.8,lines:[
 {who:'TONGS',t:'YOU THERE! CATCH! SOMEBODY CATCH!',face:'happy'}]},
{id:'b_18_4_one',kind:'bubble',when:'in 18-4 one stove',sec:2.8,lines:[
 {who:'TEO',t:'It went in! Did everybody see that? It went right in!',face:'happy'}]},
{id:'b_18_4_two',kind:'bubble',when:'in 18-4 two stoves lit',sec:2.6,lines:[
 {who:'OTTA',t:'Two are warm. One more, and the big hook wakes up.',face:'calm'}]},
{id:'b_18_4_moves',kind:'bubble',when:'in 18-4 the bridge moves',sec:2.8,lines:[
 {who:'ILO',t:'The bridge moves! All of you on it. Slowly. Slower than that.',face:'happy'}]},
{id:'b_18_4_quiet',kind:'bubble',when:'in 18-4 quiet',sec:3.2,lines:[
 {who:'ANSELM',t:'One thick glove. The hole in it has been sewn. Then it was sewn again.',face:'sad'}]},
{id:'b_18_4_lost',kind:'bubble',when:'in 18-4 lost',sec:2.8,lines:[
 {who:'TONGS',t:'PICK UP THE PIECES. THEN WE THROW AGAIN.',face:'calm'}]},
{id:'sc_1804b',kind:'scene',when:'after 18-4',place:'rivets',bg:'rivet18',light:'dark',music:'sad',lines:[
 {who:'BRISA',t:'There they are. Three hundred people. And nobody looks up.',face:'sad',side:'l',snd:'forge_far',wait:1.8},
 {who:'IDA',t:'That one. With the blue scarf. That is my mum.',face:'happy',side:'r',cam:'close',wait:1.6},
 {who:'IDA',t:'She is thinner than on Monday.',face:'sad',side:'r',cam:'close',wait:2},
 {who:'OTTA',t:'I stood on that barrel. I was twenty-two. It was a taller barrel.',face:'calm',side:'l',wait:1},
 {who:'ILO',t:'What did you say to them?',face:'calm',side:'l'},
 {who:'OTTA',t:'That soup gets cold. It was not a good speech. It was good soup.',face:'happy',side:'l'},
 {who:'TEO',t:'A man with a white beard has looked up. Once.',face:'calm',side:'l',wait:1},
 {who:'OTTA',t:'...',face:'surprised',side:'l',cam:'close',wait:2.2},
 {who:'OTTA',t:'Roald Stithe.',face:'sad',side:'l',cam:'close',wait:2.4}]},
/* ================================================================= 18-5 Still Monday */
{id:'sc_1805a',kind:'scene',when:'before 18-5',place:'timehall',bg:'clock18',light:'night',music:'calm',lines:[
 {who:'IDA',t:'That clock lies.',face:'angry',side:'r',do:'enters',wait:1},
 {who:'KARSTEN',t:'Yes.',face:'sad',side:'r',cam:'close',wait:1.8},
 {who:'TEO',t:'I know this kind of clock. It eats lunch breaks.',face:'calm',side:'l'},
 {who:'KARSTEN',t:'The order says that it must go back to Monday every night. I have the key. I did it five times.',face:'hurt',side:'r'},
 {who:'KARSTEN',t:'I wrote down every hour that I took, with name and minute. Wrong things must at least be exact.',face:'sad',side:'r',cam:'close',wait:1.8},
 {who:'IDA',t:'May I set it right?',face:'calm',side:'r'},
 {who:'KARSTEN',t:'That is forbidden.',face:'calm',side:'r',wait:2},
 {who:'KARSTEN',t:'I will hold the ladder.',face:'proud',side:'r',cam:'close',wait:2}]},
{id:'b_18_5_hands',kind:'bubble',when:'in 18-5 a clock without hands',sec:2.8,lines:[
 {who:'STAMP',t:'NAME? NUMBER? YOU ARE LATE.',face:'angry'}]},
{id:'b_18_5_whistle',kind:'bubble',when:'in 18-5 it whistles',sec:2.8,lines:[
 {who:'BRISA',t:'It whistles! Now all of them know where we are!',face:'surprised'}]},
{id:'b_18_5_still',kind:'bubble',when:'in 18-5 do not stand still',sec:3.2,lines:[
 {who:'IDA',t:'Do not stand still beside them. They think that you have stopped working.',face:'calm'}]},
{id:'b_18_5_ida',kind:'bubble',when:'in 18-5 somebody is at ida',sec:2.4,lines:[
 {who:'IDA',t:'Excuse me! I am nine!',face:'angry'}]},
{id:'b_18_5_great',kind:'bubble',when:'in 18-5 the great clock',sec:3,lines:[
 {who:'KARSTEN',t:'Here is the ladder. The third step is loose. I always say sorry to it.',face:'calm'}]},
{id:'b_18_5_turn',kind:'bubble',when:'in 18-5 she turns the clock',sec:3,lines:[
 {who:'IDA',t:'Tuesday. Wednesday. This one is stiff. Thursday...',face:'calm'}]},
{id:'b_18_5_friday',kind:'bubble',when:'in 18-5 it is friday',sec:2.6,lines:[
 {who:'IDA',t:'IT IS FRIDAY!',face:'proud'}]},
{id:'b_18_5_quiet',kind:'bubble',when:'in 18-5 quiet',sec:3.2,lines:[
 {who:'OTTA',t:'Two tickets for the steam bath. For last Tuesday. Pinned to one card.',face:'sad'}]},
{id:'b_18_5_lost',kind:'bubble',when:'in 18-5 lost',sec:2.6,lines:[
 {who:'STAMP',t:'LATE AGAIN. WE START FROM MONDAY.',face:'angry'}]},
{id:'sc_1805b',kind:'scene',when:'after 18-5',place:'timehall',bg:'clock18',light:'gold',music:'calm',lines:[
 {who:'IDA',t:'Friday. Twenty past four.',face:'proud',side:'r',snd:'friday_rings',wait:2},
 {who:'KARSTEN',t:'It is true. It really is twenty past four. How nice that is to say.',face:'happy',side:'r'},
 {who:'KARSTEN',t:'Five nights. Three hundred people. All their hours are in this book.',face:'sad',side:'r'},
 {who:'OTTA',t:'Then give them back, love.',face:'calm',side:'l'},
 {who:'KARSTEN',t:'How does one do that?',face:'surprised',side:'r'},
 {who:'OTTA',t:'One at a time. Like soup.',face:'happy',side:'l',cam:'close',wait:1.8},
 {who:'TEO',t:'What do you want to do first with your Friday?',face:'calm',side:'l'},
 {who:'KARSTEN',t:'I think... I would like to sit down.',face:'calm',side:'r',cam:'close',wait:2},
 {who:'OTTA',t:'There it is. That is the whole plan.',face:'surprised',side:'l',cam:'close',wait:2.2}]},
/* ================================================================= 18-6 All Must Sign */
{id:'sc_1806a',kind:'scene',when:'before 18-6',place:'timehall',bg:'pay18',light:'day',music:'calm',lines:[
 {who:'KARSTEN',t:'The pay office. In that safe are the wages of the great strike. They were counted. Then nobody signed.',face:'calm',side:'r',do:'enters'},
 {who:'OTTA',t:'For thirty years?',face:'surprised',side:'l'},
 {who:'KARSTEN',t:'Is your name Barrowe? There is an envelope. There was always an envelope.',face:'calm',side:'r'},
 {who:'OTTA',t:'...',face:'surprised',side:'l',cam:'close',wait:2.2},
 {who:'BACKPAY',t:'CLOSED FOR LUNCH.',face:'angry',side:'r',cam:'place',snd:'safe_clicks',wait:1.4},
 {who:'ILO',t:'It has been at lunch for thirty years.',face:'calm',side:'l'},
 {who:'OTTA',t:'Then it must be full by now.',face:'angry',side:'l',wait:1}]},
{id:'b_18_6_name',kind:'bubble',when:'in 18-6 name please',sec:2.6,lines:[
 {who:'STAMP',t:'NAME, PLEASE. IN BIG LETTERS.',face:'calm'}]},
{id:'b_18_6_sign',kind:'bubble',when:'in 18-6 all must sign',sec:2.8,lines:[
 {who:'BACKPAY',t:'ALL MUST SIGN. THREE TIMES. IN RED.',face:'angry'}]},
{id:'b_18_6_carry',kind:'bubble',when:'in 18-6 we carry it now',sec:3,lines:[
 {who:'BRISA',t:'We have an envelope. Now it runs after us. To the counter with it!',face:'calm'}]},
{id:'b_18_6_want',kind:'bubble',when:'in 18-6 it wants the envelope',sec:2.4,lines:[
 {who:'BACKPAY',t:'THAT IS NOT YOURS.',face:'angry'}]},
{id:'b_18_6_wall',kind:'bubble',when:'in 18-6 it runs into the wall',sec:2.6,lines:[
 {who:'TEO',t:'It hit the wall. Four lion feet and no brakes.',face:'happy'}]},
{id:'b_18_6_open',kind:'bubble',when:'in 18-6 the door is open',sec:2.8,lines:[
 {who:'KARSTEN',t:'The door is open! It has never been open. Please hit it. Sorry!',face:'surprised'}]},
{id:'b_18_6_eats',kind:'bubble',when:'in 18-6 it puts the money away',sec:2.8,lines:[
 {who:'ILO',t:'It ate an envelope! And it feels better for it!',face:'angry'}]},
{id:'b_18_6_int',kind:'bubble',when:'in 18-6 interest',sec:2.4,lines:[
 {who:'BACKPAY',t:'PLUS INTEREST.',face:'happy'}]},
{id:'b_18_6_over',kind:'bubble',when:'in 18-6 it comes over the counter',sec:2.6,lines:[
 {who:'BRISA',t:'It comes over the counter! Make room!',face:'surprised'}]},
{id:'b_18_6_otta',kind:'bubble',when:'in 18-6 otta signs',sec:3.2,lines:[
 {who:'OTTA',t:'Otta Barrowe. With an E at the end. There. Now pay.',face:'proud'}]},
{id:'b_18_6_quiet',kind:'bubble',when:'in 18-6 quiet',sec:3.2,lines:[
 {who:'OTTA',t:'A button under the queue rail. I have been looking for that one since I was twenty-two.',face:'surprised'}]},
{id:'b_18_6_lost',kind:'bubble',when:'in 18-6 lost',sec:2.6,lines:[
 {who:'BACKPAY',t:'COME BACK TOMORROW. WE ARE CLOSED TOMORROW.',face:'calm'}]},
{id:'sc_1806b',kind:'scene',when:'after 18-6',place:'timehall',bg:'pay18',light:'gold',music:'sad',lines:[
 {who:'OTTA',t:'"Barrowe, O. Kitchen." It is very light.',face:'calm',side:'l',snd:'otta_signs',wait:1.4},
 {who:'TEO',t:'How much is it?',face:'calm',side:'l'},
 {who:'OTTA',t:'Eleven coins.',face:'calm',side:'l',cam:'close',wait:1.4},
 {who:'OTTA',t:'I came here to be angry. I had a speech for this.',face:'sad',side:'l',cam:'close',wait:2.2},
 {who:'KARSTEN',t:'There are two hundred and ninety-nine more. With names. I could carry them out.',face:'proud',side:'r'},
 {who:'ILO',t:'Is that allowed?',face:'calm',side:'l'},
 {who:'KARSTEN',t:'I have looked at every rule since Monday. Nobody ever forbade it. They only forgot.',face:'happy',side:'r',wait:1.4},
 {who:'OTTA',t:'Come. The pot is hot, and I know where I want to put it.',face:'proud',side:'l',wait:1.2}]},
/* ================================================================= 18-7 Sit Down */
{id:'sc_1807a',kind:'scene',when:'before 18-7',place:'casthall',bg:'pot18',light:'dark',music:'sad',lines:[
 {who:'ROALD',t:'You came up the road.',face:'calm',side:'r',do:'enters',wait:1.6},
 {who:'OTTA',t:'It was open. Somebody told a plough to wait for us.',face:'calm',side:'l'},
 {who:'ROALD',t:'Machines say all kinds of things.',face:'calm',side:'r',wait:1.4},
 {who:'OTTA',t:'You went back in, Roald. First man through the gate.',face:'sad',side:'l',cam:'close',wait:2},
 {who:'ROALD',t:'My girl had the fever. You sent soup.',face:'sad',side:'r',cam:'close',wait:1.4},
 {who:'OTTA',t:'I sent soup to every house.',face:'calm',side:'l'},
 {who:'ROALD',t:'You sent ours twice.',face:'sad',side:'r',cam:'close',wait:2.4},
 {who:'OTTA',t:'If you sit down, will the others sit down?',face:'calm',side:'l'},
 {who:'ROALD',t:'My knees will. The rest of me is thinking.',face:'calm',side:'r'},
 {who:'OTTA',t:'Think with a spoon in your hand.',face:'happy',side:'l',wait:1},
 {who:'ROALD',t:'...',face:'surprised',side:'r',cam:'close',wait:2.4},
 {who:'ROALD',t:'Is there bread?',face:'calm',side:'r',cam:'close',snd:'bread_down',wait:2}]},
{id:'b_18_7_works',kind:'bubble',when:'in 18-7 who works sits down',sec:3,lines:[
 {who:'OTTA',t:'Twelve bowls, twelve people. Keep the machines away from the pot!',face:'calm'}]},
{id:'b_18_7_soup',kind:'bubble',when:'in 18-7 there is soup',sec:3,lines:[
 {who:'KIRSA',t:'There is soup! Sit on your helmet, love. That is what it is for.',face:'happy'}]},
{id:'b_18_7_spill',kind:'bubble',when:'in 18-7 they spill a bowl',sec:2.6,lines:[
 {who:'OTTA',t:'My soup! Now I am angry. NOW I am angry!',face:'angry'}]},
{id:'b_18_7_spill2',kind:'bubble',when:'in 18-7 one more bowl',sec:2.6,lines:[
 {who:'KIRSA',t:'There is more. There is always more. But it is a pity.',face:'sad'}]},
{id:'b_18_7_m1',kind:'bubble',when:'in 18-7 one machine is quiet',sec:3,lines:[
 {who:'ROALD',t:'That hammer is quiet. I have never heard this hall without it.',face:'surprised'}]},
{id:'b_18_7_m2',kind:'bubble',when:'in 18-7 two machines are quiet',sec:2.8,lines:[
 {who:'ANSELM',t:'Two. Now I can hear them chew. What a lovely sound.',face:'happy'}]},
{id:'b_18_7_m3',kind:'bubble',when:'in 18-7 three machines are quiet',sec:2.8,lines:[
 {who:'IDA',t:'Nine people are full. Three are not. I am keeping a list.',face:'calm'}]},
{id:'b_18_7_all',kind:'bubble',when:'in 18-7 all twelve have eaten',sec:3,lines:[
 {who:'OTTA',t:'All twelve. And look behind them. The next ones are sitting down.',face:'happy'}]},
{id:'b_18_7_quiet',kind:'bubble',when:'in 18-7 quiet',sec:3.2,lines:[
 {who:'TEO',t:'A helmet with a pillow in it. Somebody has thought about this for a long time.',face:'happy'}]},
{id:'b_18_7_lost',kind:'bubble',when:'in 18-7 lost',sec:2.8,lines:[
 {who:'KIRSA',t:'Up, all of you. The pot is still warm. So are we.',face:'calm'}]},
{id:'sc_1807b',kind:'scene',when:'after 18-7',place:'casthall',bg:'pot18',light:'gold',music:'calm',lines:[
 {who:'ROALD',t:'I was the first man who went back in. I thought that I might be the first who sits.',face:'calm',side:'r',wait:1.6},
 {who:'OTTA',t:'You were the third. But it was a very good third.',face:'happy',side:'l',wait:1},
 {who:'ILO',t:'The whole hall sits. Nobody hit anybody. Nobody even shouted.',face:'surprised',side:'l'},
 {who:'KIRSA',t:'It is hard to order people about who are eating.',face:'proud',side:'r'},
 {who:'OTTA',t:'Brisa. There is a place beside me.',face:'calm',side:'l',cam:'close',wait:1},
 {who:'BRISA',t:'I am fine. I can see the door better from here.',face:'calm',side:'l',cam:'close',wait:1.6},
 {who:'IDA',t:'That is not true either.',face:'calm',side:'r',cam:'close',wait:1.8},
 {who:'BRISA',t:'...',face:'surprised',side:'l',cam:'close',wait:2.2}]},
/* ================================================================= 18-8 Down Tools */
{id:'sc_1808a',kind:'scene',when:'before 18-8',place:'rivets',bg:'belts18',light:'dark',music:'calm',lines:[
 {who:'ILO',t:'The belts still run. There is nobody left at them.',face:'surprised',side:'l',do:'enters'},
 {who:'ROALD',t:'They have been told to run. They were never told that they may stop.',face:'calm',side:'r'},
 {who:'TEO',t:'I had a boss like that.',face:'calm',side:'l',wait:1},
 {who:'KARSTEN',t:'I have found it! Page nine. "The works whistle ends the shift." So we only need to blow the whistle!',face:'happy',side:'r'},
 {who:'IDA',t:'It blew on Monday. And on Wednesday. And today.',face:'calm',side:'r'},
 {who:'ROALD',t:'That was the small one. It calls people in. The big one says that you may go.',face:'sad',side:'r'},
 {who:'BRISA',t:'Who has the big one?',face:'calm',side:'l'},
 {who:'ROALD',t:'He holds it in his hand. Behind that door.',face:'sad',side:'r',cam:'close',snd:'forge_far',wait:2.4}]},
{id:'b_18_8_nobody',kind:'bubble',when:'in 18-8 nobody stands here now',sec:3,lines:[
 {who:'BRISA',t:'Do not stand still on a belt. It takes you where the links go.',face:'calm'}]},
{id:'b_18_8_carries',kind:'bubble',when:'in 18-8 the belt carries you',sec:2.6,lines:[
 {who:'TEO',t:'I am not walking. Why am I moving? Oh. The belt.',face:'surprised'}]},
{id:'b_18_8_takes',kind:'bubble',when:'in 18-8 the belt takes it out',sec:2.6,lines:[
 {who:'ILO',t:'It forgot to walk! The belt takes it to the hatch!',face:'happy'}]},
{id:'b_18_8_out',kind:'bubble',when:'in 18-8 out into the snow',sec:3,lines:[
 {who:'HOB',t:'WHO LEFT THIS DOOR OPEN? OH, IT IS LOVELY OUT HERE.',face:'surprised'}]},
{id:'b_18_8_out2',kind:'bubble',when:'in 18-8 another one in the snow',sec:2.8,lines:[
 {who:'OTTA',t:'Another one. The snow will not know what to do with them.',face:'happy'}]},
{id:'b_18_8_again',kind:'bubble',when:'in 18-8 two belts again',sec:2.8,lines:[
 {who:'ANSELM',t:'Two more belts. One hums up, and one hums down.',face:'calm'}]},
{id:'b_18_8_quiet',kind:'bubble',when:'in 18-8 quiet',sec:3.2,lines:[
 {who:'TEO',t:'A birthday card on the belt. It goes round and round. All of them have signed it.',face:'sad'}]},
{id:'b_18_8_lost',kind:'bubble',when:'in 18-8 lost',sec:2.8,lines:[
 {who:'ILO',t:'That hatch goes out into the snow. Now I know. Once more.',face:'hurt'}]},
{id:'sc_1808b',kind:'scene',when:'after 18-8',place:'rivets',bg:'belts18',light:'night',music:'sad',lines:[
 {who:'ANSELM',t:'Listen.',face:'calm',side:'l',wait:2.6},
 {who:'TEO',t:'I hear nothing.',face:'calm',side:'l'},
 {who:'ANSELM',t:'Yes. When did this house last hear nothing?',face:'happy',side:'l',cam:'close',wait:2},
 {who:'ROALD',t:'Forty-five years ago. The night after we built him.',face:'sad',side:'r'},
 {who:'BRISA',t:'Built whom?',face:'calm',side:'l'},
 {who:'ROALD',t:'We call him Overtime. He worked beside us for one whole day. We gave him a lunch box. It was a joke.',face:'calm',side:'r'},
 {who:'ROALD',t:'Then the whistle blew, and we all went home.',face:'sad',side:'r',cam:'close',wait:2.2},
 {who:'OTTA',t:'And he?',face:'sad',side:'l',cam:'close',wait:1.4},
 {who:'ROALD',t:'...',face:'hurt',side:'r',cam:'close',wait:2.6}]},
/* ================================================================= 18-9 Overtime */
{id:'sc_1809a',kind:'scene',when:'before 18-9',place:'mainforge',bg:'forge18',light:'dark',music:'tense',lines:[
 {who:'IDA',t:'Mum?',face:'calm',side:'r',do:'enters',wait:1.2},
 {who:'FINA',t:'Ida! You must not be here. It is... what day is it?',face:'hurt',side:'r',cam:'close',wait:1.4},
 {who:'IDA',t:'It is Friday. I wrote down all the days for you.',face:'happy',side:'r',cam:'close',wait:2},
 {who:'OVERTIME',t:'WELCOME! TAKE A HAMMER! THERE IS SO MUCH TO DO!',face:'happy',side:'r',cam:'place',snd:'works_whistle',wait:1.8},
 {who:'OVERTIME',t:'GOOD WORK, FINA! GOOD WORK, ARNE! GOOD WORK, SMALL ONE!',face:'happy',side:'r',cam:'place',wait:1.2},
 {who:'TEO',t:'He is so happy.',face:'sad',side:'l',cam:'close',wait:1.6},
 {who:'BRISA',t:'He has the whistle in his fist. And he does not let go.',face:'calm',side:'l'},
 {who:'ROALD',t:'They all look at you, Captain. If you stand when the hammer comes, they will put theirs down.',face:'calm',side:'r'},
 {who:'BRISA',t:'Standing is what I do.',face:'proud',side:'l',wait:1}]},
{id:'b_18_9_welcome',kind:'bubble',when:'in 18-9 welcome',sec:2.8,lines:[
 {who:'OVERTIME',t:'NEW PEOPLE! WHAT A GOOD DAY! COME, I SHOW YOU HOW!',face:'happy'}]},
{id:'b_18_9_hammer',kind:'bubble',when:'in 18-9 the hammer',sec:2.6,lines:[
 {who:'BRISA',t:'The hammer! To an anvil, and turn the front to it!',face:'angry'}]},
{id:'b_18_9_hold',kind:'bubble',when:'in 18-9 hold this please',sec:2.6,lines:[
 {who:'OVERTIME',t:'HOLD THIS, PLEASE. JUST FOR A MINUTE.',face:'happy'}]},
{id:'b_18_9_side',kind:'bubble',when:'in 18-9 now to the side',sec:2.6,lines:[
 {who:'TEO',t:'The tongs come! To the side, and they get the door!',face:'surprised'}]},
{id:'b_18_9_good',kind:'bubble',when:'in 18-9 good work everybody',sec:2.4,lines:[
 {who:'OVERTIME',t:'GOOD WORK, EVERYBODY! DO NOT STOP!',face:'happy'}]},
{id:'b_18_9_four',kind:'bubble',when:'in 18-9 four anvils are quiet',sec:3,lines:[
 {who:'ROALD',t:'Hammers down! Sit! You have never had a better reason!',face:'proud'}]},
{id:'b_18_9_eight',kind:'bubble',when:'in 18-9 eight anvils are quiet',sec:2.8,lines:[
 {who:'IDA',t:'Eight are quiet! Mum, sit down! That is an order!',face:'happy'}]},
{id:'b_18_9_own',kind:'bubble',when:'in 18-9 only its own hammer',sec:3.2,lines:[
 {who:'ANSELM',t:'All twelve. Now there is only his own hammer. He can hear it, too.',face:'sad'}]},
{id:'b_18_9_monday',kind:'bubble',when:'in 18-9 it is still monday',sec:3,lines:[
 {who:'OVERTIME',t:'TIRED? NO, NO. LOOK. IT IS STILL MONDAY.',face:'surprised'}]},
{id:'b_18_9_chairs',kind:'bubble',when:'in 18-9 no chairs',sec:2.6,lines:[
 {who:'BRISA',t:'He heats the floor where people could rest! Out of the circles!',face:'angry'}]},
{id:'b_18_9_even',kind:'bubble',when:'in 18-9 it looks at the evening',sec:3.2,lines:[
 {who:'OVERTIME',t:'IT IS DARK OUTSIDE. WHY IS IT DARK OUTSIDE?',face:'sad'}]},
{id:'b_18_9_door',kind:'bubble',when:'in 18-9 the door again',sec:2.6,lines:[
 {who:'TEO',t:'The door is nearly open. Somebody out there has a lamp.',face:'happy'}]},
{id:'b_18_9_parts',kind:'bubble',when:'in 18-9 it does all the parts',sec:3.2,lines:[
 {who:'OVERTIME',t:'I CAN DO YOUR PART. STAY. I WILL DO ALL THE PARTS.',face:'hurt'}]},
{id:'b_18_9_left',kind:'bubble',when:'in 18-9 left right left',sec:2.6,lines:[
 {who:'BRISA',t:'Three blows! Turn, turn, and turn again!',face:'angry'}]},
{id:'b_18_9_breath',kind:'bubble',when:'in 18-9 it is out of breath',sec:2.8,lines:[
 {who:'OTTA',t:'He is out of breath. Three hundred people\'s work. Of course he is.',face:'sad'}]},
{id:'b_18_9_holds',kind:'bubble',when:'in 18-9 it holds the whistle',sec:2.6,lines:[
 {who:'OVERTIME',t:'NO WHISTLE. NOT YET. NOT YET.',face:'hurt'}]},
{id:'b_18_9_after',kind:'bubble',when:'in 18-9 what comes after the shift',sec:3.4,lines:[
 {who:'OVERTIME',t:'AND THEN? WHAT COMES AFTER THE SHIFT?',face:'sad'}]},
{id:'b_18_9_tomorrow',kind:'bubble',when:'in 18-9 see you tomorrow',sec:3.4,lines:[
 {who:'IDA',t:'The next shift comes! Good night! See you tomorrow!',face:'happy'}]},
{id:'b_18_9_blows',kind:'bubble',when:'in 18-9 the whistle blows',sec:3.4,lines:[
 {who:'OVERTIME',t:'TO... MORROW?',face:'surprised'}]},
{id:'b_18_9_quiet',kind:'bubble',when:'in 18-9 quiet',sec:3.2,lines:[
 {who:'OTTA',t:'A tin lunch box. It is polished like silver. There has never been anything in it.',face:'sad'}]},
{id:'b_18_9_lost',kind:'bubble',when:'in 18-9 lost',sec:2.8,lines:[
 {who:'OVERTIME',t:'A SHORT BREAK! VERY GOOD! NOW BACK TO WORK!',face:'happy'}]},
{id:'sc_1809b',kind:'scene',when:'after 18-9',order:1,place:'mainforge',bg:'forge18',light:'gold',music:'sad',lines:[
 {who:'KIRSA',t:'That is it. That is the other one. You may all go home.',face:'sad',side:'r',do:'enters',cam:'close',snd:'end_whistle',wait:3},
 {who:'WORKERS',t:'SEE YOU TOMORROW! SEE YOU TOMORROW, OVERTIME!',face:'happy',side:'l',cam:'place',snd:'boots_home',wait:2.8},
 {who:'OVERTIME',t:'THEY SAID TOMORROW. THE LAST TIME, NOBODY SAID TOMORROW.',face:'surprised',side:'r',cam:'place',wait:2.2},
 {who:'ROALD',t:'I was the youngest. I put out the lamp. We left him standing in the dark.',face:'hurt',side:'r',cam:'close',wait:2.2},
 {who:'OTTA',t:'And nobody said good night?',face:'sad',side:'l',cam:'close',wait:1.2},
 {who:'ROALD',t:'To a machine?',face:'surprised',side:'r',cam:'close',wait:2.2},
 {who:'ROALD',t:'...',face:'hurt',side:'r',cam:'close',wait:2.2},
 {who:'ROALD',t:'Good night, old friend. See you tomorrow.',face:'sad',side:'r',cam:'close',wait:2.4},
 {who:'OVERTIME',t:'SHIFT OVER, ROALD. SLEEP WELL.',face:'calm',side:'r',cam:'place',wait:3}]},
{id:'sc_1809c',kind:'scene',when:'after 18-9',order:2,place:'mainforge',bg:'lamp18',light:'night',music:'calm',lines:[
 {who:'FINA',t:'You are cold. Have you been at that gate every day?',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'IDA',t:'Only until it got dark. That is a lie. Later too.',face:'calm',side:'r',cam:'close',wait:2.4},
 {who:'KARSTEN',t:'Mind the step. Good evening. Sorry. Mind the step. It is six o\'clock. It is truly six o\'clock!',face:'happy',side:'r',do:'enters',wait:1.4},
 {who:'ROALD',t:'There is bread in the lunch box now.',face:'calm',side:'r',wait:1.6},
 {who:'OTTA',t:'Come and eat with us, Roald. There is a chair.',face:'calm',side:'l'},
 {who:'ROALD',t:'At my table there are two. One has been empty for a long time.',face:'sad',side:'r',cam:'close',wait:2.2},
 {who:'TEO',t:'Leave one lamp on. I will sit with him.',face:'calm',side:'l',wait:1.6},
 {who:'OTTA',t:'We won, Brisa. In one afternoon. And this time I know it.',face:'happy',side:'l'},
 {who:'OTTA',t:'Will you sit down now?',face:'calm',side:'l',cam:'close',wait:1.6},
 {who:'BRISA',t:'I will stand.',face:'calm',side:'l',cam:'close',wait:3},
 {who:'ILO',t:'Captain. The order has a second page. All five chains run through one place.',face:'surprised',side:'l'},
 {who:'ROALD',t:'The Great Shears, up on the tower. There have been grey hoods up there for a week.',face:'calm',side:'r'},
 {who:'ROALD',t:'My Reidun is one of them. She left when she was sixteen.',face:'sad',side:'r',cam:'close',wait:1.8},
 {who:'BRISA',t:'Who leads them?',face:'calm',side:'l',cam:'close',wait:1.2},
 {who:'ROALD',t:'A woman who counts them all every night, so that nobody gets lost.',face:'sad',side:'r',cam:'close',wait:2.2},
 {who:'BRISA',t:'...',face:'hurt',side:'l',cam:'close',wait:2.6},
 {who:'BRISA',t:'Yes. She does that.',face:'sad',side:'l',cam:'close',wait:3}]}],
/* ================================================================= one line of help after a lost fight */
tips:{
 '18-1':'A brick that is still orange warms a bed. A white one burns it. One skill cools a white brick, then beat it beside a bed.',
 '18-2':'Fight on the snow side: bricks get cold and slow there. Two skills on a stove, and her guest comes out asleep.',
 '18-3':'The small moulds are safe. Go into one as soon as the big channel glows, and break her bars off from the side.',
 '18-4':'Stand close to a cold stove and wait for the white star. Turn the front to the tongs, and the rivet flies into the stove.',
 '18-5':'Keep walking near a Clockstamp. After two seconds of standing still it whistles, and all of them run at you.',
 '18-6':'Carry an envelope to the counter and lead the safe into a wall on the way. The door only opens when it is paid.',
 '18-7':'Stay near the pot. Take the enemies that walk to a sitting person first.',
 '18-8':'Keep moving on the belts. Lead a Hobmother onto a belt and leave her there. The hatch does the rest.',
 '18-9':'Beside an anvil, turn the front to the hammer in time. Step to the side when the tongs come, and they pull the big door open.'},
/* ================================================================= at home, on the ship */
home:[
 {who:'OTTA',if:{done:'18-1',not_done:'18-9'},face:'surprised',t:'Eleven verses. I have asked for all of them. I fall off a cliff in the seventh.'},
 {who:'ILO',if:{done:'18-1',not_done:'18-9'},face:'sad',t:'For seven years I carried letters with that red wax. I never once asked what was in them.'},
 {who:'BRISA',if:{done:'18-2'},face:'calm',t:'"Shut that door." Otta says it, the stove says it. I have started to say it.'},
 {who:'OTTA',if:{done:'18-3'},face:'sad',t:'The old Sow lies in her bed again. I put a blanket on her. Do not tell anybody.'},
 {who:'TEO',if:{done:'18-4'},face:'happy',t:'I caught a red hot rivet and it went into the stove. I will mention this from time to time.'},
 {who:'ILO',if:{done:'18-5'},face:'happy',t:'Karsten wrote us a card. One stamp on it: WENT HOME.'},
 {who:'OTTA',if:{done:'18-6'},face:'happy',t:'Eleven coins and a button. The button fits. After thirty years, the button still fits.'},
 {who:'ANSELM',if:{done:'18-7'},face:'calm',t:'Nobody shouted. They just ate, very slowly. I have never heard a stronger noise.'},
 {who:'TEO',if:{done:'18-9'},face:'calm',t:'He sleeps with one lamp on. I told him that my little sister does the same. He asked if she is also a forge.'},
 {who:'OTTA',if:{done:'18-9'},face:'sad',t:'They all sat down, Brisa. Three hundred people. You were on your feet the whole time. I noticed.'},
 {who:'BRISA',if:{done:'18-9'},face:'sad',t:'My sister counts them every night, so that nobody gets lost. I did not know that. I should have known that.'},
 {who:'NIM',if:{done:'18-9'},face:'happy',t:'Every evening at six there is a long low whistle now. Then I say good night to it. That is polite, Ida says.'}],
/* ================================================================= the captain's log: one line for every stage */
journal:[
 {stage:'18-1',who:'IDA',t:'Warm beds: six. Empty beds: forty. I have checked twice.'},
 {stage:'18-2',who:'IDA',t:'The sign says SAFE. There were three locks. I have written down the truth.'},
 {stage:'18-3',who:'IDA',t:'Bars: twelve. Karsten wrote down none. He knows better.'},
 {stage:'18-4',who:'IDA',t:'Bridge: moves. My mum: seen, from above. Blue scarf.'},
 {stage:'18-5',who:'IDA',t:'It is Friday. I did that.'},
 {stage:'18-6',who:'IDA',t:'Paid: 300 envelopes. Late by: thirty years. That is the most of anybody.'},
 {stage:'18-7',who:'IDA',t:'Sitting: all. Standing: one.'},
 {stage:'18-8',who:'IDA',t:'Noise in the hall: zero. The needle moved for the first time.'},
 {stage:'18-9',who:'IDA',t:'Mum home at: ten past six. That is a true number.'}]};
/* all chapters in one book */
(function(){var a=window.CH1,b=window.CH18,k;if(!a||a.with18)return;a.with18=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var T=window.HZAPP&&window.HZAPP.tips,q;if(!T){if(++n>600)clearInterval(t);return}clearInterval(t);for(q in b.tips)if(!T[q])T[q]=b.tips[q]},200)}})();
