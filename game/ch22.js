/* The story of chapter 22, "The Old Helm", the second of world 5. Same format as ch1.js (all fields: help in ch1.js). Load it AFTER ch1.js to ch21.js: the last lines join it to window.CH1.
   Three hundred years ago the isles were moored for one winter. In spring the first captain lost the key of the lock and did not say it. Her mate has kept the wheel warm since then. Brisa relieves him; the wheel goes to Isaura: the captain calls, another hand steers.
   New with a face: PASSENGER (the First Passenger, polite, under moss, comes along on the ship; chapter 25 brings him to the sea). Only a voice, in big letters: MATE (the First Mate). JUNIA and JOSPER of Slackwater call from behind.
   Paid back here: the hum (chapter 21), the label on Isaura (chapters 15 and 19), the glove and the counting (chapter 19).
   Planted here for later: three people for every helm (chapter 23), the sea (chapters 24 and 25), the speech with eleven crossed-out lines and the empty key ring (chapter 25), Isaura hums at the wheel. */
window.CH22={version:1,chapter:'c22',title:'The Old Helm',
names:{MATE:'The First Mate',PASSENGER:'The First Passenger'},
scenes:[
/* ================================================================= 22-1 */
{id:'sc_2201a',kind:'scene',when:'before 22-1',order:1,place:'greenstair',bg:'ruin22',light:'morning',music:'calm',lines:[
 {who:'ANSELM',t:'There. Can you hear it? Somebody hums.',face:'calm',side:'l',cam:'close',wait:2},
 {who:'TEO',t:'I hear nothing. I hear my own ears.',face:'calm',side:'l'},
 {who:'NIM',t:'Land ahead! It is green! ALL of it is green!',face:'happy',side:'r',cam:'place',wait:2},
 {who:'ISAURA',t:'The Old Helm. I looked for this place for ten years. It was behind a cloud.',face:'sad',side:'r',cam:'close',wait:2},
 {who:'BRISA',t:'Five days, until the storm is in Lowbell. Who is in there?',face:'calm',side:'l'},
 {who:'ILO',t:'Nobody, Captain. The books say that the builders left three hundred years ago.',face:'calm',side:'l'},
 {who:'ANSELM',t:'Somebody is awake in there. It hums, so that it does not fall asleep.',face:'calm',side:'l',wait:2},
 {who:'OTTA',t:'Three hundred years without a break. I know that type.',face:'calm',side:'l',wait:1.6},
 {who:'BRISA',t:'Why does everyone look at me?',face:'surprised',side:'l',cam:'close',wait:2.4}]},
{id:'sc_2201b',kind:'scene',when:'before 22-1',order:2,place:'greenstair',bg:'note22',light:'morning',music:'calm',lines:[
 {who:'JUNIA',t:'SLACKWATER IS RIGHT BEHIND YOU! WE LEANED! IT WORKED!',face:'happy',side:'r',cam:'place',wait:1.8},
 {who:'ISAURA',t:'They really follow us. A whole town.',face:'happy',side:'r',cam:'close',wait:1.6},
 {who:'TEO',t:'It is a very green ruin.',face:'calm',side:'l',cam:'place',wait:1.6},
 {who:'ILO',t:'There is a note on the door. "Moored for the winter. Back in spring."',face:'calm',side:'l'},
 {who:'BRISA',t:'Which spring?',face:'calm',side:'l'},
 {who:'ILO',t:'It does not say.',face:'sad',side:'l',cam:'close',wait:2.2},
 {who:'ISAURA',t:'Look at the big stones beside the stair. There are marks below the green. Hands.',face:'calm',side:'r'},
 {who:'OTTA',t:'Hands? How many?',face:'calm',side:'l'},
 {who:'ISAURA',t:'Three pairs. And the stones stand far apart.',face:'calm',side:'r',wait:1.6},
 {who:'TEO',t:'Did that stone just say "shh"?',face:'surprised',side:'l',cam:'close',wait:2.2}]},
{id:'b_22_1_start',kind:'bubble',when:'in 22-1 it is very quiet here',sec:3,lines:[
 {who:'TEO',t:'It is so quiet that I can hear my hair.',face:'calm'}]},
{id:'b_22_1_moss',kind:'bubble',when:'in 22-1 the moss swallows every sound',sec:3,lines:[
 {who:'ANSELM',t:'I hear nothing. Not one thing!',face:'surprised'},
 {who:'OTTA',t:'Then use your eyes, love. Watch for the star.',face:'calm'}]},
{id:'b_22_1_sinks',kind:'bubble',when:'in 22-1 hits sink into the moss',sec:2.8,lines:[
 {who:'BRISA',t:'My blade just sinks in! Walk round it!',face:'surprised'}]},
{id:'b_22_1_lies',kind:'bubble',when:'in 22-1 it lies down for a moment',sec:2.8,lines:[
 {who:'OTTA',t:'It lies down! Like a cat after lunch. Now!',face:'happy'}]},
{id:'b_22_1_stones',kind:'bubble',when:'in 22-1 three steering stones',sec:3,lines:[
 {who:'ISAURA',t:'Three stones, under the green! Go close, and rub them clean!',face:'calm'}]},
{id:'b_22_1_one',kind:'bubble',when:'in 22-1 one stone hums',sec:2.8,lines:[
 {who:'ILO',t:'It hums! The stone is awake!',face:'surprised'}]},
{id:'b_22_1_two',kind:'bubble',when:'in 22-1 two stones hum',sec:2.8,lines:[
 {who:'TEO',t:'There come more! They do not like the noise!',face:'surprised'}]},
{id:'b_22_1_open',kind:'bubble',when:'in 22-1 the green door hears them',sec:3.2,lines:[
 {who:'ISAURA',t:'The door! It hears them!',face:'happy'}]},
{id:'b_22_1_quiet',kind:'bubble',when:'in 22-1 quiet',sec:3.4,lines:[
 {who:'ILO',t:'A small note. "Key: on the hook? In my coat? In the tea?"',face:'calm'},
 {who:'TEO',t:'I know that note. I write that note every day.',face:'happy'}]},
{id:'b_22_1_lost',kind:'bubble',when:'in 22-1 lost',sec:3,lines:[
 {who:'OTTA',t:'You cannot hear a warning here. Watch for the star, and get behind the moss.',face:'calm'}]},
{id:'sc_2201c',kind:'scene',when:'after 22-1',place:'greenstair',bg:'hall22',light:'gold',music:'calm',lines:[
 {who:'ISAURA',t:'The lamps still burn. After three hundred years!',face:'happy',side:'r',cam:'place',wait:2},
 {who:'ILO',t:'The stones are too far apart, Captain. One person alone cannot open this door.',face:'calm',side:'l'},
 {who:'BRISA',t:'Then it is a bad door.',face:'calm',side:'l',cam:'close',wait:1.6},
 {who:'ISAURA',t:'No. That is the first lesson.',face:'calm',side:'r',cam:'close',wait:2},
 {who:'BRISA',t:'...',face:'calm',side:'l',wait:1.4},
 {who:'OTTA',t:'Forty coats on forty hooks. And forty pairs of boots. They took their shoes off, before they left!',face:'happy',side:'l'},
 {who:'TEO',t:'Who leaves without shoes?',face:'surprised',side:'l'},
 {who:'OTTA',t:'Somebody who wants to come back soon.',face:'sad',side:'l',cam:'close',wait:2.4}]},
/* ================================================================= 22-2 */
{id:'sc_2202a',kind:'scene',when:'before 22-2',place:'chartroom',bg:'chart22',light:'gold',music:'calm',lines:[
 {who:'ILO',t:'Charts! On the walls! On the ceiling! Captain, on the CEILING!',face:'surprised',side:'l',cam:'place',wait:2},
 {who:'ILO',t:'They have drawn the wind of every single day. This is the third of May. It was a nice day.',face:'happy',side:'l',cam:'close',wait:1.8},
 {who:'TEO',t:'Why is there a needle on the floor that is longer than our ship?',face:'calm',side:'l'},
 {who:'ISAURA',t:'That is the compass. You do not look at it. You stand in it.',face:'calm',side:'r',wait:1.6},
 {who:'BRISA',t:'And the small ones, with the one leg?',face:'calm',side:'l'},
 {who:'OTTA',t:'They have turned their backs to each other. Have they had a fight?',face:'surprised',side:'l'},
 {who:'ANSELM',t:'Each of them knows exactly where north is. And each of them points somewhere else.',face:'calm',side:'l',wait:2},
 {who:'BRISA',t:'I know meetings like that.',face:'calm',side:'l',cam:'close',wait:1.8},
 {who:'ILO',t:'Please, nobody step on the ... oh. The needle moves.',face:'surprised',side:'l',cam:'place',wait:2.2}]},
{id:'b_22_2_start',kind:'bubble',when:'in 22-2 the great needle still turns',sec:3,lines:[
 {who:'TEO',t:'The floor has a hand! Like a clock! And it comes round!',face:'surprised'}]},
{id:'b_22_2_shakes',kind:'bubble',when:'in 22-2 the needle shakes',sec:2.6,lines:[
 {who:'ISAURA',t:'It shakes! Now it will turn back!',face:'surprised'}]},
{id:'b_22_2_swept',kind:'bubble',when:'in 22-2 swept away',sec:2.8,lines:[
 {who:'TEO',t:'It swept me up! Like a crumb!',face:'hurt'}]},
{id:'b_22_2_behind',kind:'bubble',when:'in 22-2 walk behind the needle',sec:2.8,lines:[
 {who:'BRISA',t:'Walk behind it! Never in front of it!',face:'calm'}]},
{id:'b_22_2_them',kind:'bubble',when:'in 22-2 it sweeps them too',sec:3,lines:[
 {who:'OTTA',t:'It sweeps them up, too! It is not choosy.',face:'happy'}]},
{id:'b_22_2_back',kind:'bubble',when:'in 22-2 the needle comes back',sec:2.8,lines:[
 {who:'ILO',t:'It threw its needle, and we sent it back! It is quite shocked.',face:'happy'}]},
{id:'b_22_2_quiet',kind:'bubble',when:'in 22-2 quiet',sec:3.4,lines:[
 {who:'ILO',t:'Forty pencils, all of them sharp. Somebody wanted to start on Monday.',face:'sad'}]},
{id:'b_22_2_lost',kind:'bubble',when:'in 22-2 lost',sec:3,lines:[
 {who:'ILO',t:'The needle goes round like the hand of a clock. Fight behind it, Captain.',face:'calm'}]},
{id:'sc_2202b',kind:'scene',when:'after 22-2',place:'chartroom',bg:'chart22',light:'gold',music:'calm',lines:[
 {who:'ILO',t:'I have it! The chart with the five isles. And here is a line, with an arrow on it!',face:'proud',side:'l',cam:'close',wait:1.8},
 {who:'ISAURA',t:'They did not only plan the harbour. They had drawn the way out, too.',face:'surprised',side:'r',cam:'close',wait:1.8},
 {who:'ILO',t:'"To the sea. We leave in spring. Day 88."',face:'calm',side:'l'},
 {who:'TEO',t:'You have a sea? A wet one?',face:'surprised',side:'l'},
 {who:'ANSELM',t:'That is an old word. My grandmother used it. Nobody alive has ever seen one.',face:'calm',side:'l',wait:2},
 {who:'BRISA',t:'If the way was drawn, then why did they not leave?',face:'calm',side:'l',cam:'close',wait:1.8},
 {who:'ILO',t:'The next chart is empty.',face:'sad',side:'l',wait:2},
 {who:'ILO',t:'And the next one, too.',face:'sad',side:'l',wait:2.4}]},
/* ================================================================= 22-3 */
{id:'sc_2203a',kind:'scene',when:'before 22-3',place:'drawerroom',bg:'drawer22',light:'gold',music:'tense',lines:[
 {who:'TEO',t:'How many drawers does one room need?',face:'surprised',side:'l',cam:'place',wait:1.8},
 {who:'ILO',t:'Ten thousand, two hundred and four. Everything has a place. I could live in here.',face:'happy',side:'l',cam:'close'},
 {who:'ISAURA',t:'All of them are shut. Only that one is not.',face:'calm',side:'r'},
 {who:'OTTA',t:'Something climbs out of it. Something with six legs!',face:'surprised',side:'l',wait:1.6},
 {who:'ILO',t:'There is a label on it. "Out of order."',face:'calm',side:'l',cam:'place',wait:2},
 {who:'BRISA',t:'It points at that corner, and it shakes. Does it want to warn us?',face:'calm',side:'l'},
 {who:'ANSELM',t:'It shakes with joy. A thing that is afraid does not shake like that.',face:'calm',side:'l',wait:2},
 {who:'TEO',t:'So the corner with the danger is the good one? That is how I cross streets, too.',face:'calm',side:'l',cam:'close',wait:2.2}]},
{id:'b_22_3_start',kind:'bubble',when:'in 22-3 ten thousand small drawers',sec:3,lines:[
 {who:'ILO',t:'"Knots, left." "Knots, right." "Knots, sorry."',face:'happy'}]},
{id:'b_22_3_danger',kind:'bubble',when:'in 22-3 it says danger',sec:3,lines:[
 {who:'BRISA',t:'It points, and it shakes. Who of you believes it?',face:'calm'}]},
{id:'b_22_3_that',kind:'bubble',when:'in 22-3 danger that way',sec:2.8,lines:[
 {who:'TEO',t:'Danger, that way! So ... do we go that way?',face:'surprised'}]},
{id:'b_22_3_safe',kind:'bubble',when:'in 22-3 the only safe corner',sec:3,lines:[
 {who:'ISAURA',t:'That was the only safe corner! It lies to us!',face:'happy'}]},
{id:'b_22_3_lies',kind:'bubble',when:'in 22-3 it lies about the corner',sec:3,lines:[
 {who:'OTTA',t:'It lied. The corner with the danger was the good one.',face:'hurt'}]},
{id:'b_22_3_taps',kind:'bubble',when:'in 22-3 it taps its own glass',sec:2.8,lines:[
 {who:'ILO',t:'It taps its own glass. It is very cross with itself.',face:'calm'}]},
{id:'b_22_3_knows',kind:'bubble',when:'in 22-3 it knows that you know',sec:3,lines:[
 {who:'ANSELM',t:'Now it knows that we know. Look, it sulks.',face:'happy'}]},
{id:'b_22_3_stabs',kind:'bubble',when:'in 22-3 three stabs in a row',sec:2.6,lines:[
 {who:'BRISA',t:'Three stabs! Hold the front to it!',face:'surprised'}]},
{id:'b_22_3_flash',kind:'bubble',when:'in 22-3 the dial flashes',sec:2.6,lines:[
 {who:'TEO',t:'It flashes! Which way did I look before?',face:'surprised'}]},
{id:'b_22_3_round',kind:'bubble',when:'in 22-3 two full rounds',sec:2.6,lines:[
 {who:'OTTA',t:'It spins! Twice round! Turn to it!',face:'surprised'}]},
{id:'b_22_3_wrong',kind:'bubble',when:'in 22-3 the bow looks the wrong way',sec:2.8,lines:[
 {who:'BRISA',t:'Who has turned me round?',face:'hurt'}]},
{id:'b_22_3_last',kind:'bubble',when:'in 22-3 only the last one counts',sec:3,lines:[
 {who:'ISAURA',t:'Now it points at all of them! Only the last one counts!',face:'calm'}]},
{id:'b_22_3_bent',kind:'bubble',when:'in 22-3 the needle is bent',sec:2.6,lines:[
 {who:'BRISA',t:'Its needle is bent! Now!',face:'happy'}]},
{id:'b_22_3_label',kind:'bubble',when:'in 22-3 one small tin label',sec:3,lines:[
 {who:'ILO',t:'"Out of order." Somebody has tied it on with a double knot.',face:'sad'}]},
{id:'b_22_3_spring',kind:'bubble',when:'in 22-3 it was spring',sec:3.2,lines:[
 {who:'ISAURA',t:'It was not out of order. It was spring.',face:'sad'}]},
{id:'b_22_3_north',kind:'bubble',when:'in 22-3 true north',sec:3.2,lines:[
 {who:'ANSELM',t:'There. North. The real one.',face:'sad'}]},
{id:'b_22_3_quiet',kind:'bubble',when:'in 22-3 quiet',sec:3.4,lines:[
 {who:'TEO',t:'A drawer with one button in it. "Found. Whose?" And below that, nothing.',face:'sad'}]},
{id:'b_22_3_lost',kind:'bubble',when:'in 22-3 lost',sec:3,lines:[
 {who:'ISAURA',t:'Go to the corner that it warns you about. It only fears that you will find it.',face:'calm'}]},
{id:'sc_2203b',kind:'scene',when:'after 22-3',place:'drawerroom',bg:'label22',light:'gold',music:'sad',lines:[
 {who:'ISAURA',t:'It was right. One time. This lay in its drawer.',face:'calm',side:'r',cam:'close',wait:1.8},
 {who:'ILO',t:'"Day 88. The big compass points out of the harbour and shakes. It says: sail now."',face:'sad',side:'l'},
 {who:'ILO',t:'"The captain says: it is out of order. Write a label."',face:'sad',side:'l',cam:'close',wait:2.4},
 {who:'TEO',t:'But it was NOT out of order?',face:'surprised',side:'l'},
 {who:'ISAURA',t:'No. It was spring.',face:'sad',side:'r',cam:'close',wait:2.6},
 {who:'OTTA',t:'It told the truth once, and they put it in a drawer. I would point the wrong way, too.',face:'sad',side:'l'},
 {who:'ISAURA',t:'I told all of you about the storm. They put a label on me, too.',face:'sad',side:'r',cam:'close',wait:2.2},
 {who:'BRISA',t:'I wrote that label, Isa.',face:'sad',side:'l',cam:'close',wait:2.8},
 {who:'ISAURA',t:'I know. I know your knots.',face:'sad',side:'r',cam:'close',wait:2.4},
 {who:'BRISA',t:'Hold it still, please. This one comes off now.',face:'calm',side:'l',cam:'place',wait:2.6}]},
/* ================================================================= 22-4 */
{id:'sc_2204a',kind:'scene',when:'before 22-4',place:'schooldeck',bg:'school22',light:'day',music:'calm',lines:[
 {who:'TEO',t:'Small chairs! A small wheel! Is this a SCHOOL?',face:'happy',side:'l',cam:'place',wait:1.8},
 {who:'ILO',t:'"Steering. First class. Please bring a hat."',face:'calm',side:'l'},
 {who:'ISAURA',t:'They taught it to children. They taught steering to CHILDREN!',face:'surprised',side:'r',cam:'close',wait:1.8},
 {who:'ILO',t:'And on the board: "Lesson one. Who pushes, falls over. Who leans, steers."',face:'calm',side:'l'},
 {who:'BRISA',t:'I push.',face:'calm',side:'l',cam:'close',wait:1.6},
 {who:'OTTA',t:'We know, love.',face:'happy',side:'l'},
 {who:'ISAURA',t:'The whole deck hangs on one hinge. One at the wheel, and all the others hold on.',face:'calm',side:'r'},
 {who:'BRISA',t:'And who stands at the wheel?',face:'calm',side:'l'},
 {who:'ISAURA',t:'The pupil. Tap left, tap right. Come on, Captain. First class!',face:'happy',side:'r',cam:'close',wait:2.2}]},
{id:'b_22_4_start',kind:'bubble',when:'in 22-4 a small wheel for small hands',sec:3,lines:[
 {who:'ISAURA',t:'A small wheel for small hands! Tap its left side, or its right side!',face:'happy'}]},
{id:'b_22_4_lean',kind:'bubble',when:'in 22-4 the deck leans',sec:2.6,lines:[
 {who:'TEO',t:'The floor leans! Hold on, everybody! In a line!',face:'surprised'}]},
{id:'b_22_4_turn',kind:'bubble',when:'in 22-4 it can only turn left',sec:3,lines:[
 {who:'ILO',t:'It can only turn left! It goes the whole way round!',face:'surprised'}]},
{id:'b_22_4_back',kind:'bubble',when:'in 22-4 hit it in the back',sec:2.6,lines:[
 {who:'BRISA',t:'Now we are behind it! Hit it in the back!',face:'happy'}]},
{id:'b_22_4_first',kind:'bubble',when:'in 22-4 over the first bar',sec:2.8,lines:[
 {who:'OTTA',t:'Over the first bar! It rolls like a very big pea!',face:'happy'}]},
{id:'b_22_4_run',kind:'bubble',when:'in 22-4 the ball needs a longer run',sec:3,lines:[
 {who:'ISAURA',t:'It needs a longer run. Lean the other way first!',face:'calm'}]},
{id:'b_22_4_second',kind:'bubble',when:'in 22-4 over the second bar',sec:2.8,lines:[
 {who:'ISAURA',t:'Over the second one! Well steered, Captain!',face:'happy'}]},
{id:'b_22_4_sorry',kind:'bubble',when:'in 22-4 the ball does not say sorry',sec:3,lines:[
 {who:'TEO',t:'It rolled over them! And it did not even say sorry!',face:'happy'}]},
{id:'b_22_4_way',kind:'bubble',when:'in 22-4 out of the way of the ball',sec:2.6,lines:[
 {who:'TEO',t:'Ow! That ball is made of STONE!',face:'hurt'}]},
{id:'b_22_4_class',kind:'bubble',when:'in 22-4 the second class',sec:3,lines:[
 {who:'ILO',t:'The second class is here. They are much taller than the first class.',face:'calm'}]},
{id:'b_22_4_hollow',kind:'bubble',when:'in 22-4 the hollow is open',sec:3,lines:[
 {who:'ISAURA',t:'The hollow is open! At the right end of the deck!',face:'calm'}]},
{id:'b_22_4_in',kind:'bubble',when:'in 22-4 the ball lies in the hollow',sec:3.2,lines:[
 {who:'BRISA',t:'I only leaned. And it went where I wanted!',face:'surprised'}]},
{id:'b_22_4_quiet',kind:'bubble',when:'in 22-4 quiet',sec:3.4,lines:[
 {who:'OTTA',t:'"Marten has pushed again. Marten stands in the corner."',face:'happy'},
 {who:'BRISA',t:'I like Marten.',face:'calm'}]},
{id:'b_22_4_lost',kind:'bubble',when:'in 22-4 lost',sec:3,lines:[
 {who:'ISAURA',t:'Lean left, then right. The ball rolls over them. You hold the line, so that you do not slide.',face:'calm'}]},
{id:'sc_2204b',kind:'scene',when:'after 22-4',place:'schooldeck',bg:'school22',light:'gold',music:'calm',lines:[
 {who:'ISAURA',t:'The ball is in! First class, with a star!',face:'happy',side:'r',cam:'close',wait:1.6},
 {who:'BRISA',t:'I did not push it. Not once.',face:'calm',side:'l',cam:'close',wait:1.8},
 {who:'ISAURA',t:'That is the whole lesson, Bri.',face:'calm',side:'r',wait:1.8},
 {who:'TEO',t:'There is a song on the board, for the children. "Left hand, right hand, warm the wood."',face:'calm',side:'l'},
 {who:'TEO',t:'"Left hand, right hand, hold her good. One to call, and one to steer ..."',face:'calm',side:'l',wait:1.6},
 {who:'TEO',t:'I cannot sing.',face:'hurt',side:'l',cam:'close',wait:1.4},
 {who:'ANSELM',t:'Once more, please. The first line.',face:'surprised',side:'l',cam:'close',wait:1.6},
 {who:'TEO',t:'"Left hand, right hand, warm the wood."',face:'hurt',side:'l',cam:'close',wait:2},
 {who:'ANSELM',t:'That is it. That is the tune which somebody hums up there.',face:'calm',side:'l',cam:'place',wait:2.8}]},
/* ================================================================= 22-5 */
{id:'sc_2205a',kind:'scene',when:'before 22-5',place:'longgear',bg:'tunnel22',light:'dark',music:'tense',lines:[
 {who:'ISAURA',t:'The shaft of the rudder. It goes straight up to the bridge.',face:'calm',side:'r',cam:'place',wait:1.8},
 {who:'TEO',t:'Why is there always a very big, very round thing in every tunnel?',face:'sad',side:'l',cam:'close',wait:1.8},
 {who:'ILO',t:'It is only a gear, Teo. It has not turned for three hundred years.',face:'calm',side:'l'},
 {who:'OTTA',t:'Then why is there no dust on it?',face:'calm',side:'l',cam:'close',wait:1.8},
 {who:'ISAURA',t:'We turned the small wheel. In the school.',face:'surprised',side:'r',cam:'close',wait:1.6},
 {who:'ILO',t:'And the small wheel turns the shaft.',face:'surprised',side:'l'},
 {who:'ISAURA',t:'And the shaft turns ...',face:'surprised',side:'r',wait:1.2},
 {who:'TEO',t:'I knew it.',face:'hurt',side:'l',cam:'close',wait:1.6},
 {who:'BRISA',t:'Run!',face:'angry',side:'l',cam:'place',wait:1.4}]},
{id:'b_22_5_start',kind:'bubble',when:'in 22-5 something rolls',sec:3,lines:[
 {who:'TEO',t:'Something rolls. Something BIG rolls.',face:'sad'}]},
{id:'b_22_5_ear',kind:'bubble',when:'in 22-5 fight with an ear to the rear',sec:3,lines:[
 {who:'BRISA',t:'Fight fast! And one of you looks to the rear!',face:'calm'}]},
{id:'b_22_5_coming',kind:'bubble',when:'in 22-5 the gear is coming too',sec:2.8,lines:[
 {who:'TEO',t:'It comes, too! Why does it come, too?',face:'surprised'}]},
{id:'b_22_5_stuck',kind:'bubble',when:'in 22-5 something is stuck in the gear',sec:3.2,lines:[
 {who:'OTTA',t:'Somebody is stuck in it! It has stopped!',face:'surprised'}]},
{id:'b_22_5_again',kind:'bubble',when:'in 22-5 stuck again',sec:2.8,lines:[
 {who:'ILO',t:'Stuck again! We have six seconds, Captain!',face:'happy'}]},
{id:'b_22_5_six',kind:'bubble',when:'in 22-5 six seconds',sec:2.6,lines:[
 {who:'TEO',t:'Six seconds! I can do a lot in six seconds!',face:'happy'}]},
{id:'b_22_5_bites',kind:'bubble',when:'in 22-5 the gear bites',sec:2.8,lines:[
 {who:'OTTA',t:'It bites! It has bitten my good apron!',face:'hurt'}]},
{id:'b_22_5_away',kind:'bubble',when:'in 22-5 away from the gear',sec:2.6,lines:[
 {who:'BRISA',t:'Away from the gear!',face:'angry'}]},
{id:'b_22_5_hatch',kind:'bubble',when:'in 22-5 the hatch is open',sec:3,lines:[
 {who:'ISAURA',t:'The hatch! It is open! Go, go, go!',face:'surprised'}]},
{id:'b_22_5_quiet',kind:'bubble',when:'in 22-5 quiet',sec:3.4,lines:[
 {who:'OTTA',t:'A lunch box. Bread, cheese, and a note. "Back in a minute."',face:'sad'}]},
{id:'b_22_5_lost',kind:'bubble',when:'in 22-5 lost',sec:3,lines:[
 {who:'TEO',t:'Leave one of them behind you. When it rolls over somebody, it stops for a while.',face:'calm'}]},
{id:'sc_2205b',kind:'scene',when:'after 22-5',place:'longgear',bg:'hatch22',light:'gold',music:'calm',lines:[
 {who:'TEO',t:'Never again. I say that every week.',face:'hurt',side:'l',cam:'close',wait:1.8},
 {who:'OTTA',t:'Count yourselves. Is anybody flat? No? Good.',face:'calm',side:'l',wait:1.6},
 {who:'ISAURA',t:'It still works, Bri. After three hundred years, everything here still works!',face:'happy',side:'r',cam:'close',wait:1.8},
 {who:'BRISA',t:'Somebody has oiled it.',face:'calm',side:'l',cam:'close',wait:2},
 {who:'ILO',t:'There is fresh oil on the teeth. You are right!',face:'surprised',side:'l'},
 {who:'ILO',t:'And a plate on the hatch. "Thank you for not being in a hurry."',face:'calm',side:'l'},
 {who:'TEO',t:'I WAS in a hurry!',face:'angry',side:'l',wait:1.6},
 {who:'ANSELM',t:'The tune is louder here.',face:'calm',side:'l',cam:'place',wait:2.4}]},
/* ================================================================= 22-6 */
{id:'sc_2206a',kind:'scene',when:'before 22-6',place:'waitingroom',bg:'wait22',light:'night',music:'calm',lines:[
 {who:'TEO',t:'A waiting room. One bench, and a clock without hands. That is honest.',face:'calm',side:'l',cam:'place',wait:2},
 {who:'PASSENGER',t:'Good morning. Excuse me. Are we there yet?',face:'calm',side:'r',do:'enters',wait:2.2},
 {who:'ILO',t:'There is a person in the moss!',face:'surprised',side:'l',cam:'close',wait:1.4},
 {who:'PASSENGER',t:'They told me to take a seat. It would only be a moment.',face:'happy',side:'r',cam:'close',wait:2},
 {who:'ILO',t:'May I see your ticket, sir? "The first journey. The first isle. Seat one."',face:'calm',side:'l'},
 {who:'BRISA',t:'When did you sit down, sir?',face:'sad',side:'l',cam:'close',wait:1.8},
 {who:'PASSENGER',t:'In the autumn. The moss came in the second year. I did not want to complain.',face:'calm',side:'r',cam:'close',wait:2.4},
 {who:'OTTA',t:'Oh, love.',face:'sad',side:'l',wait:1.8},
 {who:'PASSENGER',t:'But I must say that I have begun to ask.',face:'calm',side:'r',cam:'place',wait:2.2}]},
{id:'b_22_6_start',kind:'bubble',when:'in 22-6 please take a seat',sec:3,lines:[
 {who:'ILO',t:'"Please take a seat."',face:'calm'},
 {who:'TEO',t:'I do not want to take a seat here.',face:'sad'}]},
{id:'b_22_6_moment',kind:'bubble',when:'in 22-6 he has been told it would only be a moment',sec:3.2,lines:[
 {who:'PASSENGER',t:'It would only be a moment, they said.',face:'happy'}]},
{id:'b_22_6_yet',kind:'bubble',when:'in 22-6 are we there yet',sec:3,lines:[
 {who:'PASSENGER',t:'Are we there yet?',face:'calm'},
 {who:'OTTA',t:'The light! Stand in it, and look at him!',face:'surprised'}]},
{id:'b_22_6_again',kind:'bubble',when:'in 22-6 he asks again',sec:2.8,lines:[
 {who:'PASSENGER',t:'I do not want to press you. But are we there yet?',face:'calm'}]},
{id:'b_22_6_answer',kind:'bubble',when:'in 22-6 almost there sir',sec:3,lines:[
 {who:'BRISA',t:'Almost there, sir.',face:'calm'},
 {who:'PASSENGER',t:'How nice!',face:'happy'}]},
{id:'b_22_6_that',kind:'bubble',when:'in 22-6 that is an answer',sec:2.8,lines:[
 {who:'ILO',t:'Soon, sir. Very soon.',face:'calm'},
 {who:'PASSENGER',t:'Thank you!',face:'happy'}]},
{id:'b_22_6_none',kind:'bubble',when:'in 22-6 nobody gave him an answer',sec:3,lines:[
 {who:'PASSENGER',t:'Nobody says anything. Nobody ever says anything.',face:'sad'}]},
{id:'b_22_6_case',kind:'bubble',when:'in 22-6 it is packed for every weather',sec:2.8,lines:[
 {who:'TEO',t:'The suitcase! What has he packed? Stones?',face:'surprised'}]},
{id:'b_22_6_window',kind:'bubble',when:'in 22-6 he wants to see the window',sec:2.8,lines:[
 {who:'PASSENGER',t:'Excuse me. I would like to look out of the window.',face:'happy'}]},
{id:'b_22_6_sits',kind:'bubble',when:'in 22-6 he sits down where you stand',sec:2.8,lines:[
 {who:'TEO',t:'He wants to sit down. HERE! Move!',face:'surprised'}]},
{id:'b_22_6_all',kind:'bubble',when:'in 22-6 all of him sits down',sec:2.6,lines:[
 {who:'OTTA',t:'That was all of him! Now!',face:'surprised'}]},
{id:'b_22_6_coat',kind:'bubble',when:'in 22-6 hits sink into his coat',sec:2.8,lines:[
 {who:'BRISA',t:'That coat is a whole garden. He wants an answer first!',face:'calm'}]},
{id:'b_22_6_moss',kind:'bubble',when:'in 22-6 three hundred years of moss',sec:2.8,lines:[
 {who:'TEO',t:'My shoe is stuck in a piece of his coat!',face:'hurt'}]},
{id:'b_22_6_heavy',kind:'bubble',when:'in 22-6 the suitcase is heavy',sec:2.6,lines:[
 {who:'ILO',t:'He cannot lift it any more!',face:'happy'}]},
{id:'b_22_6_open',kind:'bubble',when:'in 22-6 the suitcase falls open',sec:3,lines:[
 {who:'OTTA',t:'It fell open. Socks. All of them folded. All of them green.',face:'sad'}]},
{id:'b_22_6_ticket',kind:'bubble',when:'in 22-6 he shows his ticket',sec:3.2,lines:[
 {who:'PASSENGER',t:'Here is my ticket. I have kept it dry.',face:'calm'}]},
{id:'b_22_6_sea',kind:'bubble',when:'in 22-6 next stop the sea',sec:3.2,lines:[
 {who:'ILO',t:'"Next stop: the sea." It is still good, sir.',face:'sad'}]},
{id:'b_22_6_wait',kind:'bubble',when:'in 22-6 now he can wait',sec:3.2,lines:[
 {who:'PASSENGER',t:'Oh, good. Then I can wait.',face:'happy'}]},
{id:'b_22_6_quiet',kind:'bubble',when:'in 22-6 quiet',sec:3.4,lines:[
 {who:'ILO',t:'"Lost things." One umbrella, one shoe, and one empty key ring.',face:'sad'}]},
{id:'b_22_6_lost',kind:'bubble',when:'in 22-6 lost',sec:3,lines:[
 {who:'OTTA',t:'Go into the light and look at him. He only wants an answer, love.',face:'calm'}]},
{id:'sc_2206b',kind:'scene',when:'after 22-6',order:1,place:'waitingroom',bg:'wait22',light:'night',music:'calm',lines:[
 {who:'PASSENGER',t:'So it is not much longer?',face:'happy',side:'r',cam:'close',wait:1.8},
 {who:'ILO',t:'No, sir. Not much longer. I have stamped your ticket.',face:'calm',side:'l',cam:'close',wait:1.8},
 {who:'PASSENGER',t:'How very kind.',face:'happy',side:'r',wait:2},
 {who:'BRISA',t:'We have a ship, sir. It is not that ship. But it moves.',face:'calm',side:'l',cam:'close',wait:2},
 {who:'PASSENGER',t:'It MOVES?',face:'surprised',side:'r',cam:'close',wait:2},
 {who:'OTTA',t:'He said thank you four times. I put him beside the stove, so that the snail stays warm.',face:'calm',side:'l',wait:2.4}]},
{id:'sc_2206c',kind:'scene',when:'after 22-6',order:2,place:'waitingroom',bg:'logs22',light:'night',music:'sad',lines:[
 {who:'ILO',t:'A shelf of log books. One for each year.',face:'surprised',side:'l',cam:'place',wait:2},
 {who:'ILO',t:'The Mate kept them. "Day 1. Storm ahead. We moor until it has passed."',face:'calm',side:'l',cam:'close',wait:1.6},
 {who:'ILO',t:'"Day 90. Spring. The captain has gone to fetch the key."',face:'calm',side:'l'},
 {who:'ILO',t:'"Day 91. The captain is still fetching the key. I keep the wheel warm."',face:'sad',side:'l',cam:'close',wait:2},
 {who:'TEO',t:'How many days are in there?',face:'calm',side:'l',wait:1.4},
 {who:'ILO',t:'All of them.',face:'sad',side:'l',cam:'close',wait:2.6},
 {who:'BRISA',t:'And it is always the same hand.',face:'sad',side:'l',cam:'close',wait:2},
 {who:'BRISA',t:'Read the last one.',face:'sad',side:'l'},
 {who:'ILO',t:'"The captain will be here in a minute."',face:'sad',side:'l',cam:'close',wait:3.2},
 {who:'OTTA',t:'I will make something hot.',face:'sad',side:'l',wait:2.4}]},
/* ================================================================= 22-7 */
{id:'sc_2207a',kind:'scene',when:'before 22-7',place:'springtable',bg:'table22',light:'day',music:'calm',lines:[
 {who:'OTTA',t:'A table for forty people! And it is laid!',face:'surprised',side:'l',cam:'place',wait:2},
 {who:'ILO',t:'"To spring." It is cut into the wall.',face:'calm',side:'l',cam:'close',wait:1.6},
 {who:'TEO',t:'Forty plates. Did nobody come?',face:'calm',side:'l'},
 {who:'ILO',t:'Day 92, in the log. "The table is laid. We do not begin without the captain."',face:'sad',side:'l',cam:'close',wait:2.4},
 {who:'OTTA',t:'That is no way to treat a dinner!',face:'angry',side:'l',cam:'close',wait:1.6},
 {who:'OTTA',t:'Five cups. It rains enough for five cups. Today somebody drinks that toast.',face:'calm',side:'l'},
 {who:'BRISA',t:'Otta, we have no time for ...',face:'calm',side:'l',cam:'close',wait:1.2},
 {who:'OTTA',t:'Captain.',face:'calm',side:'l',cam:'close',wait:1.8},
 {who:'BRISA',t:'Five cups.',face:'calm',side:'l',wait:1.8}]},
{id:'b_22_7_start',kind:'bubble',when:'in 22-7 five cups of rain',sec:3,lines:[
 {who:'OTTA',t:'Five cups. They stand out in the rain. And I want them full!',face:'calm'}]},
{id:'b_22_7_stern',kind:'bubble',when:'in 22-7 the stern carries the tray',sec:3,lines:[
 {who:'OTTA',t:'The last one of us carries the tray. Walk nicely!',face:'calm'}]},
{id:'b_22_7_more',kind:'bubble',when:'in 22-7 one more cup',sec:2.6,lines:[
 {who:'ILO',t:'One more cup. Please do not run.',face:'calm'}]},
{id:'b_22_7_spill',kind:'bubble',when:'in 22-7 one cup is spilled',sec:2.8,lines:[
 {who:'TEO',t:'I spilled it. Down my sleeve.',face:'hurt'}]},
{id:'b_22_7_keep',kind:'bubble',when:'in 22-7 keep the tray behind the bow',sec:2.8,lines:[
 {who:'BRISA',t:'Keep the tray behind us!',face:'calm'}]},
{id:'b_22_7_fill',kind:'bubble',when:'in 22-7 the rain fills it again',sec:2.8,lines:[
 {who:'OTTA',t:'The rain fills it again. How polite.',face:'happy'}]},
{id:'b_22_7_forty',kind:'bubble',when:'in 22-7 a table for a party of forty',sec:3,lines:[
 {who:'ANSELM',t:'Forty plates. And a little rain on every one.',face:'sad'}]},
{id:'b_22_7_set',kind:'bubble',when:'in 22-7 one place is set',sec:2.8,lines:[
 {who:'OTTA',t:'One place is set.',face:'happy'}]},
{id:'b_22_7_empty',kind:'bubble',when:'in 22-7 one place is empty',sec:3,lines:[
 {who:'ISAURA',t:'One place is still empty. The one at the end.',face:'sad'}]},
{id:'b_22_7_missing',kind:'bubble',when:'in 22-7 one cup is still missing',sec:2.8,lines:[
 {who:'OTTA',t:'One cup is still missing. Who left it out there?',face:'calm'}]},
{id:'b_22_7_toast',kind:'bubble',when:'in 22-7 to spring',sec:3.2,lines:[
 {who:'OTTA',t:'To spring!',face:'happy'},
 {who:'BRISA',t:'To spring.',face:'calm'}]},
{id:'b_22_7_quiet',kind:'bubble',when:'in 22-7 quiet',sec:3.4,lines:[
 {who:'ILO',t:'A speech. "Friends." Then eleven lines, and all of them are crossed out.',face:'sad'}]},
{id:'b_22_7_lost',kind:'bubble',when:'in 22-7 lost',sec:3,lines:[
 {who:'OTTA',t:'Turn the front to them, and the one at the back spills nothing.',face:'calm'}]},
{id:'sc_2207b',kind:'scene',when:'after 22-7',place:'springtable',bg:'table22',light:'gold',music:'sad',lines:[
 {who:'OTTA',t:'Stand up, all of you. Cups up.',face:'calm',side:'l',cam:'place',wait:1.8},
 {who:'ILO',t:'This lay under the captain\'s plate. "Friends. I must tell you something."',face:'sad',side:'l',cam:'close',wait:1.8},
 {who:'ILO',t:'The rest is crossed out. Eleven times.',face:'sad',side:'l',cam:'close',wait:2.2},
 {who:'TEO',t:'What did she want to tell them?',face:'calm',side:'l'},
 {who:'ISAURA',t:'Something that was hard to say.',face:'sad',side:'r',cam:'close',wait:2.4},
 {who:'BRISA',t:'So she said nothing. And they all sat here.',face:'sad',side:'l',cam:'close',wait:2.4},
 {who:'OTTA',t:'To spring.',face:'calm',side:'l',cam:'place',wait:1.8},
 {who:'BRISA',t:'To spring.',face:'calm',side:'l',wait:1.8},
 {who:'TEO',t:'It tastes like a roof.',face:'hurt',side:'l',cam:'close',wait:1.8},
 {who:'OTTA',t:'It is the best rain in three hundred years, love.',face:'happy',side:'l',wait:2.4}]},
/* ================================================================= 22-8 */
{id:'sc_2208a',kind:'scene',when:'before 22-8',place:'oldbridge',bg:'bridge22',light:'day',music:'tense',lines:[
 {who:'ISAURA',t:'The old bridge! This is the second wheel. The great one is right above us.',face:'surprised',side:'r',cam:'place',wait:1.8},
 {who:'ILO',t:'It is stiff. That rust is older than my whole family.',face:'calm',side:'l'},
 {who:'ISAURA',t:'I can wake it. I need seventy seconds, and both hands.',face:'calm',side:'r',cam:'close',wait:1.6},
 {who:'BRISA',t:'I will do it.',face:'calm',side:'l',cam:'close',wait:1.4},
 {who:'ISAURA',t:'Bri. You do not know how.',face:'calm',side:'r',cam:'close',wait:1.8},
 {who:'BRISA',t:'...',face:'hurt',side:'l',wait:1.4},
 {who:'ISAURA',t:'When I call port, she leans to port. Then you run to the other side. Do not ask. Just run.',face:'calm',side:'r'},
 {who:'TEO',t:'Did she just give the captain an order?',face:'surprised',side:'l',cam:'close',wait:1.4},
 {who:'BRISA',t:'And what do I do with my hands?',face:'calm',side:'l'},
 {who:'OTTA',t:'You hold the rail, love.',face:'calm',side:'l',wait:2.2}]},
{id:'b_22_8_start',kind:'bubble',when:'in 22-8 seventy seconds she says',sec:3,lines:[
 {who:'ISAURA',t:'Seventy seconds! Keep them off my back!',face:'calm'}]},
{id:'b_22_8_port',kind:'bubble',when:'in 22-8 port',sec:2.2,lines:[
 {who:'ISAURA',t:'PORT!',face:'surprised'}]},
{id:'b_22_8_star',kind:'bubble',when:'in 22-8 starboard',sec:2.2,lines:[
 {who:'ISAURA',t:'STARBOARD!',face:'surprised'}]},
{id:'b_22_8_rail',kind:'bubble',when:'in 22-8 hold on to the rail',sec:2.8,lines:[
 {who:'TEO',t:'We hold on, and they slide! I like this side!',face:'happy'}]},
{id:'b_22_8_hit',kind:'bubble',when:'in 22-8 isaura is hit',sec:2.8,lines:[
 {who:'ISAURA',t:'Ow! I am fine! Bri, do not look at me like that!',face:'hurt'}]},
{id:'b_22_8_close',kind:'bubble',when:'in 22-8 stay close to isaura',sec:2.8,lines:[
 {who:'BRISA',t:'Nobody gets past me!',face:'angry'}]},
{id:'b_22_8_rust',kind:'bubble',when:'in 22-8 the rust lets go',sec:2.8,lines:[
 {who:'ISAURA',t:'The rust lets go!',face:'surprised'}]},
{id:'b_22_8_half',kind:'bubble',when:'in 22-8 half a turn',sec:2.8,lines:[
 {who:'ISAURA',t:'Half a turn! I can feel the rudder!',face:'happy'}]},
{id:'b_22_8_room',kind:'bubble',when:'in 22-8 the whole room listens',sec:3,lines:[
 {who:'ILO',t:'The lamps! They go on, one after the other!',face:'surprised'}]},
{id:'b_22_8_awake',kind:'bubble',when:'in 22-8 the old helm is awake',sec:3.4,lines:[
 {who:'ISAURA',t:'She is awake! Bri! She is awake!',face:'happy'}]},
{id:'b_22_8_quiet',kind:'bubble',when:'in 22-8 quiet',sec:3.4,lines:[
 {who:'OTTA',t:'A captain\'s cap, on a hook. No dust on it. Somebody brushes it every day.',face:'sad'}]},
{id:'b_22_8_lost',kind:'bubble',when:'in 22-8 lost',sec:3,lines:[
 {who:'ISAURA',t:'When I call port, run to starboard. Trust me, Bri.',face:'calm'}]},
{id:'sc_2208b',kind:'scene',when:'after 22-8',place:'oldbridge',bg:'bridge22',light:'gold',music:'calm',lines:[
 {who:'JUNIA',t:'THE GREEN HOUSE TURNS! EVERYBODY! THE GREEN HOUSE TURNS!',face:'surprised',side:'r',cam:'place',wait:1.8},
 {who:'ISAURA',t:'She moves! The whole ruin moves!',face:'happy',side:'r',cam:'close',wait:1.6},
 {who:'BRISA',t:'I did what you said. The whole time.',face:'calm',side:'l',cam:'close',wait:1.8},
 {who:'ISAURA',t:'Was it very bad?',face:'happy',side:'r'},
 {who:'BRISA',t:'Terrible.',face:'calm',side:'l',cam:'close',wait:2},
 {who:'ILO',t:'There are words under the rust. "First rule. The captain calls ..." And the rest is gone.',face:'calm',side:'l',wait:2},
 {who:'ISAURA',t:'The captain calls. And then?',face:'calm',side:'r',cam:'close',wait:1.8},
 {who:'ANSELM',t:'The humming has stopped.',face:'surprised',side:'l',cam:'close',wait:2},
 {who:'ANSELM',t:'It knows that we are here.',face:'calm',side:'l',cam:'place',wait:2.6}]},
/* ================================================================= 22-9 */
{id:'sc_2209a',kind:'scene',when:'before 22-9',place:'helmtop',bg:'wheel22',light:'gold',music:'tense',lines:[
 {who:'MATE',t:'HANDS OFF THE WHEEL.',face:'calm',side:'r',cam:'place',do:'enters',wait:2.2},
 {who:'MATE',t:'THE CAPTAIN WILL BE HERE IN A MINUTE.',face:'calm',side:'r',cam:'place',wait:2.4},
 {who:'TEO',t:'His hands. They have grown into the wood.',face:'sad',side:'l',cam:'close',wait:1.8},
 {who:'BRISA',t:'How long have you been on watch, sailor?',face:'sad',side:'l',cam:'close',wait:1.8},
 {who:'MATE',t:'SINCE THE WINTER.',face:'calm',side:'r',cam:'place',wait:2.4},
 {who:'OTTA',t:'One of his boots is worn through.',face:'sad',side:'l',cam:'close',wait:1.8},
 {who:'ISAURA',t:'We need this helm. In four days the storm is in Lowbell.',face:'calm',side:'r'},
 {who:'MATE',t:'DO YOU HAVE THE CAPTAIN\'S ORDER?',face:'calm',side:'r',cam:'place',wait:1.8},
 {who:'BRISA',t:'No.',face:'calm',side:'l',cam:'close',wait:1.4},
 {who:'MATE',t:'THEN I KEEP IT WARM.',face:'calm',side:'r',cam:'place',wait:2.2},
 {who:'BRISA',t:'He will not let go. I would not let go, either.',face:'sad',side:'l',cam:'close',wait:2.2},
 {who:'OTTA',t:'Then we make him sit down. Gently.',face:'calm',side:'l',wait:2}]},
{id:'b_22_9_start',kind:'bubble',when:'in 22-9 the captain will be here in a minute',sec:3.2,lines:[
 {who:'MATE',t:'THE CAPTAIN WILL BE HERE IN A MINUTE.',face:'calm'}]},
{id:'b_22_9_high',kind:'bubble',when:'in 22-9 go to the high side',sec:2.6,lines:[
 {who:'ISAURA',t:'He turns the wheel! To the high side!',face:'surprised'}]},
{id:'b_22_9_tips',kind:'bubble',when:'in 22-9 he leans the deck to him',sec:2.8,lines:[
 {who:'TEO',t:'The floor! He tips us over to him, like peas!',face:'surprised'}]},
{id:'b_22_9_spokes',kind:'bubble',when:'in 22-9 one spoke after the other',sec:2.6,lines:[
 {who:'BRISA',t:'One spoke after the other! Turn to all of them!',face:'surprised'}]},
{id:'b_22_9_needle',kind:'bubble',when:'in 22-9 the needle in his face points at you',sec:2.8,lines:[
 {who:'ILO',t:'The needle in his face! It looks at us!',face:'surprised'}]},
{id:'b_22_9_log',kind:'bubble',when:'in 22-9 he writes it into the log',sec:3,lines:[
 {who:'MATE',t:'DAY 109,575. VISITORS.',face:'calm'},
 {who:'OTTA',t:'He writes! Now!',face:'calm'}]},
{id:'b_22_9_wheel',kind:'bubble',when:'in 22-9 he takes the wheel along',sec:3,lines:[
 {who:'ISAURA',t:'He takes the whole wheel with him!',face:'hurt'}]},
{id:'b_22_9_captain',kind:'bubble',when:'in 22-9 are you the captain',sec:3,lines:[
 {who:'MATE',t:'ARE YOU THE CAPTAIN? THEN STAND IN LINE.',face:'calm'}]},
{id:'b_22_9_line',kind:'bubble',when:'in 22-9 a crew that stands in line',sec:3.2,lines:[
 {who:'MATE',t:'A CREW THAT STANDS STILL. A GOOD CREW.',face:'happy'}]},
{id:'b_22_9_wrong',kind:'bubble',when:'in 22-9 wrong answer',sec:2.8,lines:[
 {who:'MATE',t:'THAT IS NO CREW. A CREW STANDS STILL.',face:'angry'}]},
{id:'b_22_9_hands',kind:'bubble',when:'in 22-9 hands off the wheel',sec:2.8,lines:[
 {who:'MATE',t:'HANDS OFF THE WHEEL.',face:'angry'}]},
{id:'b_22_9_flies',kind:'bubble',when:'in 22-9 the wheel comes back',sec:2.8,lines:[
 {who:'TEO',t:'He THROWS it! And it comes BACK!',face:'surprised'}]},
{id:'b_22_9_empty',kind:'bubble',when:'in 22-9 his hands are empty',sec:2.8,lines:[
 {who:'BRISA',t:'His hands are empty. He does not know what to do with them.',face:'sad'}]},
{id:'b_22_9_cold',kind:'bubble',when:'in 22-9 it is getting cold',sec:3.2,lines:[
 {who:'MATE',t:'IT IS GETTING COLD. PLEASE. SHE SAID TO KEEP IT WARM.',face:'sad'}]},
{id:'b_22_9_post',kind:'bubble',when:'in 22-9 the post is cold',sec:3,lines:[
 {who:'MATE',t:'COLD. IT IS COLD.',face:'hurt'}]},
{id:'b_22_9_runs',kind:'bubble',when:'in 22-9 he runs back to the post',sec:2.8,lines:[
 {who:'OTTA',t:'He runs back. He cannot leave it alone.',face:'sad'}]},
{id:'b_22_9_warm',kind:'bubble',when:'in 22-9 somebody keeps it warm',sec:3.2,lines:[
 {who:'MATE',t:'SOMEBODY ELSE KEEPS IT WARM?',face:'surprised'}]},
{id:'b_22_9_long',kind:'bubble',when:'in 22-9 was i long',sec:3.4,lines:[
 {who:'MATE',t:'WAS I LONG?',face:'sad'}]},
{id:'b_22_9_watch',kind:'bubble',when:'in 22-9 i have the watch',sec:3.6,lines:[
 {who:'BRISA',t:'You were right on time. I have the watch. You are relieved.',face:'calm'}]},
{id:'b_22_9_calls',kind:'bubble',when:'in 22-9 the captain calls',sec:3,lines:[
 {who:'MATE',t:'FIRST RULE. THE CAPTAIN CALLS.',face:'calm'}]},
{id:'b_22_9_hand',kind:'bubble',when:'in 22-9 another hand steers',sec:3.4,lines:[
 {who:'MATE',t:'ANOTHER HAND STEERS.',face:'calm'}]},
{id:'b_22_9_relieved',kind:'bubble',when:'in 22-9 relieved',sec:3.6,lines:[
 {who:'MATE',t:'RELIEVED. THAT IS THE WORD.',face:'happy'}]},
{id:'b_22_9_quiet',kind:'bubble',when:'in 22-9 quiet',sec:3.4,lines:[
 {who:'OTTA',t:'New boots, still in the paper. "For spring." He never had a hand free.',face:'sad'}]},
{id:'b_22_9_lost',kind:'bubble',when:'in 22-9 lost',sec:3,lines:[
 {who:'BRISA',t:'When the post gets cold, stand beside it and turn the front once round. Like a wheel.',face:'calm'}]},
{id:'sc_2209b',kind:'scene',when:'after 22-9',order:1,place:'helmtop',bg:'mate22',light:'gold',music:'sad',lines:[
 {who:'ISAURA',t:'Bri. He gave the wheel to me.',face:'sad',side:'r',cam:'close',wait:2.2},
 {who:'BRISA',t:'I saw.',face:'calm',side:'l',cam:'close',wait:2},
 {who:'ISAURA',t:'It is still warm.',face:'sad',side:'r',cam:'close',wait:2.8},
 {who:'MATE',t:'RELIEVED. I HAD FORGOTTEN THE WORD.',face:'sad',side:'r',cam:'place',wait:2.6},
 {who:'OTTA',t:'He sits. It is the first time. And the moss makes him a blanket.',face:'sad',side:'l',cam:'place',wait:2.2},
 {who:'MATE',t:'WAS IT A LONG WINTER?',face:'calm',side:'r',cam:'place',wait:2.2},
 {who:'BRISA',t:'A little. Sleep now.',face:'sad',side:'l',cam:'close',wait:2.4},
 {who:'MATE',t:'GOOD WATCH, CAPTAIN.',face:'happy',side:'r',cam:'place',wait:3.2},
 {who:'TEO',t:'So the whole sky is stuck, because somebody lost a key?',face:'calm',side:'l',cam:'close',wait:1.8},
 {who:'ILO',t:'It looks like that.',face:'calm',side:'l'},
 {who:'TEO',t:'That is the most normal thing that I have heard since I landed.',face:'sad',side:'l',cam:'close',wait:2.6}]},
{id:'sc_2209c',kind:'scene',when:'after 22-9',order:2,place:'helmtop',bg:'logs22',light:'night',music:'calm',lines:[
 {who:'ILO',t:'There is one free line on the last page, Captain.',face:'calm',side:'l',cam:'close',wait:1.8},
 {who:'BRISA',t:'Give me the pen.',face:'calm',side:'l',wait:1.8},
 {who:'BRISA',t:'"Day 109,576. The First Mate is relieved."',face:'calm',side:'l',cam:'close',wait:2.2},
 {who:'BRISA',t:'"He was right on time."',face:'sad',side:'l',cam:'close',wait:3}]},
{id:'sc_2209d',kind:'scene',when:'after 22-9',order:3,place:'helmtop',bg:'dawn22',light:'morning',music:'calm',lines:[
 {who:'ILO',t:'This is the steering book. "One calls. One steers. One holds the lamp." Three people, for every helm.',face:'calm',side:'l',cam:'close',wait:2},
 {who:'OTTA',t:'We have five helms.',face:'calm',side:'l',wait:1.4},
 {who:'TEO',t:'That is fifteen people. We are seven, and one of us is me.',face:'calm',side:'l',cam:'close',wait:1.8},
 {who:'JOSPER',t:'I can decide that. Slackwater can spare ... hm. Three. And me.',face:'calm',side:'r',cam:'place',wait:1.8},
 {who:'ISAURA',t:'Bri. You know what you have to do now.',face:'calm',side:'r',cam:'close',wait:1.8},
 {who:'BRISA',t:'I know.',face:'hurt',side:'l',cam:'close',wait:2.2},
 {who:'BRISA',t:'Not before breakfast.',face:'calm',side:'l',cam:'close',wait:2},
 {who:'ANSELM',t:'Listen. Somebody hums.',face:'surprised',side:'l',cam:'close',wait:2.2},
 {who:'TEO',t:'But he sleeps, Anselm.',face:'calm',side:'l',wait:1.4},
 {who:'ANSELM',t:'Not him.',face:'happy',side:'l',cam:'close',wait:2.4},
 {who:'BRISA',t:'She does not even notice.',face:'happy',side:'l',cam:'place',wait:3.4}]}
],
/* ================================================================= one line of help after a lost fight */
tips:{
 '22-1':'Hits on the face of a Hushmoss do little. Walk round it. Stand close to a mossy stone, and the team rubs it clean.',
 '22-2':'Follow the great needle and fight behind it. It throws the enemies over, and then they cannot hit you.',
 '22-3':'Stand in the corner that it warns you about. In the second half it points at three corners, and only the last one counts.',
 '22-4':'Tap the left half of the wheel, wait, then tap the right half: the ball gets a long run. A team in formation does not slide.',
 '22-5':'Do not wait for the last enemy. One that stays behind you stops the gear for six seconds.',
 '22-6':'When he asks, walk into the light and turn the front to him before the star ends. Then he takes much more damage.',
 '22-7':'The hero at the back carries the cups. Turn the front to the enemies. The rain butt in the middle fills empty cups.',
 '22-8':'The room leans to the side that Isaura calls. Port is left, starboard is right. Wait on the other side.',
 '22-9':'When he asks for the captain, do not move at all. When the post gets cold, stand beside it and turn the front once round.'},
/* ================================================================= at home, on the ship */
home:[
 {who:'OTTA',if:{done:'22-1'},face:'sad',t:'Moss on the chairs. Somebody has waited here for a very long time.'},
 {who:'ILO',if:{done:'22-2',not_done:'22-9'},face:'happy',t:'They have drawn every single wind. I asked the shelf if I may borrow May.'},
 {who:'ISAURA',if:{done:'22-3'},face:'calm',t:'The left lamp means right. The right lamp means tea.'},
 {who:'TEO',if:{done:'22-3'},face:'calm',t:'The old compass stands on our table. It points at Ilo, and it shakes. We have not told him.'},
 {who:'TEO',if:{done:'22-4'},face:'happy',t:'I have a certificate now. Steering, first class. It is written in chalk.'},
 {who:'BRISA',if:{done:'22-4'},face:'calm',t:'Leaning is harder than pushing. My back hurts in new places.'},
 {who:'TEO',if:{done:'22-5'},face:'hurt',t:'I dreamed of a wheel. Do not ask how big.'},
 {who:'PASSENGER',if:{done:'22-6'},face:'happy',t:'What a lovely ship. May I ask something? No, no. I can wait.'},
 {who:'BRISA',if:{done:'22-6'},face:'calm',t:'I would never stand at one post for three hundred years. Stop laughing.'},
 {who:'OTTA',if:{done:'22-7'},face:'calm',t:'I washed all forty plates. They had waited for it.'},
 {who:'ISAURA',if:{done:'22-9'},face:'calm',t:'When I let go, the wheel stays warm for one minute. I counted.'},
 {who:'ANSELM',if:{done:'22-9'},face:'sad',t:'Four days, and no wind. It holds its breath. So do I.'}],
/* ================================================================= the captain's log: one line for every stage. The old log of the First Mate */
journal:[
 {stage:'22-1',who:'MATE',t:'Day 1. Storm ahead. We moor until it has passed.'},
 {stage:'22-2',who:'MATE',t:'Day 12. The charts are dry. The needle turns well.'},
 {stage:'22-3',who:'MATE',t:'Day 88. The big compass says: sail now. We wait for the key.'},
 {stage:'22-4',who:'MATE',t:'Day 90. Spring. The captain has gone to fetch the key. No school today.'},
 {stage:'22-5',who:'MATE',t:'Day 91. The captain is still fetching the key. I oiled the long gear.'},
 {stage:'22-6',who:'MATE',t:'Day 400. The passenger asks. I told him: in a minute.'},
 {stage:'22-7',who:'MATE',t:'Day 455. The table is still laid. Nobody begins without her.'},
 {stage:'22-8',who:'MATE',t:'Day 9,000. The second wheel is stiff. So am I.'},
 {stage:'22-9',who:'MATE',t:'Day 109,576. I am relieved.'}]};
/* all chapters in one book */
(function(){var a=window.CH1,b=window.CH22,k;if(!a||a.with22)return;a.with22=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var T=window.HZAPP&&window.HZAPP.tips,q;if(!T){if(++n>600)clearInterval(t);return}clearInterval(t);for(q in b.tips)if(!T[q])T[q]=b.tips[q]},200)}})();
