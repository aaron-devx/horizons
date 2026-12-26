/* The story of chapter 20, "Read It Aloud", the fifth and last of world 4. Same format as ch1.js (all fields: help in ch1.js). Load it AFTER ch1.js to ch19.js: the last lines join it to window.CH1.
   Ilo stops being a courier and becomes a witness. Brisa gives the Winch Queen the answer that she once gave the Winch King.
   New with a face: IRMA (91, oiler of the great drums; everybody under ninety is a girl or a boy). QUENBY comes back (chapters 6 and 10), KARSTEN too (chapter 18). Only voices, in big letters: MUFFLER (the wool), FINE (the master gauge), QUEEN (the first drum), TOWNS (five towns at once). HORN = old messages out of the horn.
   Paid back here: the sixty ships of Quenby (chapters 10, 11, 14), the wool, the order that closed Anselm's chapel, the four letters of Karsten (chapter 18), the struck name, the beans (chapter 10), the Winch King of chapter 1.
   Planted here for later: it is very quiet (chapter 21, the eye of the storm), the wheels in the cellars (chapter 24), "one of us answers" (Irma's quest). */
window.CH20={version:1,chapter:'c20',title:'Read It Aloud',
names:{IRMA:'Irma Tallow',MUFFLER:'The Great Muffler',FINE:'All Is Well',QUEEN:'The Winch Queen',HORN:'An old voice',TOWNS:'Five towns'},
scenes:[
/* ================================================================= 20-1 */
{id:'sc_2001a',kind:'scene',when:'before 20-1',place:'sheartop',bg:'dawn19',light:'morning',music:'tense',lines:[
 {who:'ISAURA',t:'The table shakes. That is not the wind.',face:'surprised',side:'r',cam:'close',wait:1.6},
 {who:'ISAURA',t:'The drums are turning. All five chains at once. That is not me.',face:'calm',side:'r'},
 {who:'KARSTEN',t:'Sorry. Good morning. Sorry. It is Mr. Quenby. He came himself, and he has the red key.',face:'sad',side:'r',do:'enters'},
 {who:'BRISA',t:'He is here?',face:'surprised',side:'l'},
 {who:'KARSTEN',t:'He said good morning to every one of us. Then he said: one turn tighter, until they are safe.',face:'sad',side:'r'},
 {who:'ISAURA',t:'At that speed, nine days are nine hours.',face:'calm',side:'r',cam:'close',wait:2.2},
 {who:'TEO',t:'Nine hours? I have had naps that were longer.',face:'surprised',side:'l'},
 {who:'BRISA',t:'Then we stop the drums.',face:'calm',side:'l'},
 {who:'ISAURA',t:'And tomorrow he starts them again. Somebody has to tell him, Bri.',face:'sad',side:'r'},
 {who:'ILO',t:'I carried his letters for seven years. I can carry this page.',face:'calm',side:'l',cam:'close',wait:2},
 {who:'ANSELM',t:'Where to?',face:'calm',side:'l',wait:1.4},
 {who:'IRMA',t:'There is a horn under the drums. It talks to every town.',face:'calm',side:'r',do:'enters'},
 {who:'OTTA',t:'Irma! Did you climb four hundred steps?',face:'surprised',side:'l'},
 {who:'IRMA',t:'I came to oil them. The third one squeaks.',face:'calm',side:'r'},
 {who:'OTTA',t:'That horn is full of wool. Somebody stuffed it when I was twelve.',face:'sad',side:'l'},
 {who:'IRMA',t:'A young man from the Registry. Alone, all night. Take it out, girl.',face:'calm',side:'r'},
 {who:'OTTA',t:'I am fifty-two.',face:'calm',side:'l'},
 {who:'IRMA',t:'Yes, girl.',face:'calm',side:'r',cam:'close',wait:2.6}]},
{id:'b_20_1_up',kind:'bubble',when:'in 20-1 the belt wants to go up',sec:3,lines:[
 {who:'TEO',t:'The floor is going the wrong way! No, wait. We are.',face:'surprised'}]},
{id:'b_20_1_more',kind:'bubble',when:'in 20-1 the belt brings more',sec:3,lines:[
 {who:'OTTA',t:'More of them! They come up with the ore, like bad potatoes.',face:'calm'}]},
{id:'b_20_1_ore',kind:'bubble',when:'in 20-1 ore on the belt',sec:2.8,lines:[
 {who:'ILO',t:'Ore! Step over to the side!',face:'surprised'}]},
{id:'b_20_1_rib',kind:'bubble',when:'in 20-1 hold on to the rib',sec:3,lines:[
 {who:'IRMA',t:'Hold on to an iron rib, boy. The ribs do not move.',face:'calm'}]},
{id:'b_20_1_away',kind:'bubble',when:'in 20-1 the belt takes it away',sec:2.8,lines:[
 {who:'TEO',t:'The belt took that one away! Thank you, belt!',face:'happy'}]},
{id:'b_20_1_heap',kind:'bubble',when:'in 20-1 a heap of ore',sec:2.6,lines:[
 {who:'ANSELM',t:'A heap of ore. It walks faster than we do.',face:'calm'}]},
{id:'b_20_1_top',kind:'bubble',when:'in 20-1 back at the top',sec:3,lines:[
 {who:'TEO',t:'We are back at the top. I have already seen this rib.',face:'hurt'}]},
{id:'b_20_1_run',kind:'bubble',when:'in 20-1 run for the bottom',sec:3,lines:[
 {who:'BRISA',t:'Now it gets fast. Run, and do not stop!',face:'calm'}]},
{id:'b_20_1_full',kind:'bubble',when:'in 20-1 full speed',sec:2.8,lines:[
 {who:'ILO',t:'Full speed! It carries everything up!',face:'hurt'}]},
{id:'b_20_1_bottom',kind:'bubble',when:'in 20-1 the bottom of the belt',sec:3,lines:[
 {who:'OTTA',t:'Solid ground! I will never say a bad word about floors again.',face:'happy'}]},
{id:'b_20_1_quiet',kind:'bubble',when:'in 20-1 quiet',sec:3.4,lines:[
 {who:'OTTA',t:'A lunch tin with a name on it. The bread is stone. The name is still clear.',face:'sad'}]},
{id:'b_20_1_lost',kind:'bubble',when:'in 20-1 lost',sec:3,lines:[
 {who:'IRMA',t:'You ran against it, boy. Walk from rib to rib, like everybody.',face:'calm'}]},
{id:'sc_2001b',kind:'scene',when:'after 20-1',place:'orebelt',bg:'belt20',light:'dark',music:'calm',lines:[
 {who:'TEO',t:'We are down. My legs think that they are still running.',face:'hurt',side:'l'},
 {who:'IRMA',t:'You took the belt?',face:'calm',side:'r',do:'enters'},
 {who:'TEO',t:'How are you here before us?',face:'surprised',side:'l'},
 {who:'IRMA',t:'There is a ladder.',face:'calm',side:'r',wait:1.4},
 {who:'ANSELM',t:'May I ask why nobody told us?',face:'calm',side:'l'},
 {who:'IRMA',t:'Nobody asked.',face:'calm',side:'r',wait:2},
 {who:'IRMA',t:'Hear that? Drum two is dry. It says so all night long, and nobody listens.',face:'calm',side:'r'},
 {who:'ILO',t:'You hear that through the wall?',face:'surprised',side:'l'},
 {who:'IRMA',t:'Through three of them. Machines do not break, boy. They get tired of being talked about.',face:'calm',side:'r'},
 {who:'OTTA',t:'Which way is the horn?',face:'calm',side:'l'},
 {who:'IRMA',t:'Behind you, girl. It is the only quiet thing in this house.',face:'calm',side:'r',cam:'close',wait:2.4}]},
/* ================================================================= 20-2 */
{id:'sc_2002a',kind:'scene',when:'before 20-2',place:'hornhall',bg:'horn20',light:'dark',music:'calm',lines:[
 {who:'TEO',t:'That is not a horn. That is a house with a horn on it.',face:'surprised',side:'l'},
 {who:'OTTA',t:'The yellow blanket, there at the top. That is from my aunt.',face:'surprised',side:'l',cam:'close',wait:1.8},
 {who:'OTTA',t:'He went from door to door that evening. He said that he was cold. The whole street gave him something.',face:'sad',side:'l'},
 {who:'IRMA',t:'He was cold, girl. Only not that way.',face:'calm',side:'r',cam:'close',wait:2.2},
 {who:'BRISA',t:'What did the horn do, before the wool?',face:'calm',side:'l'},
 {who:'IRMA',t:'It talked to every town. And it listened. The sky used to come down it all day long.',face:'calm',side:'r'},
 {who:'ANSELM',t:'And since then?',face:'sad',side:'l'},
 {who:'IRMA',t:'Forty winters. Not one word.',face:'calm',side:'r',cam:'close',wait:2},
 {who:'TEO',t:'Then we pull. Six bales. I hope that nothing in there is still wearing its socks.',face:'calm',side:'l'},
 {who:'IRMA',t:'In there you hear nothing. No bell, no whistle. Use your eyes, all of you.',face:'calm',side:'r'}]},
{id:'b_20_2_none',kind:'bubble',when:'in 20-2 no sound at all',sec:3.4,lines:[
 {who:'TEO',t:'...',face:'surprised'},
 {who:'ILO',t:'Teo is talking. I can see it.',face:'calm'}]},
{id:'b_20_2_more',kind:'bubble',when:'in 20-2 three more bales',sec:3,lines:[
 {who:'OTTA',t:'Three more! I can smell forty years of soap.',face:'calm'}]},
{id:'b_20_2_pull',kind:'bubble',when:'in 20-2 the team pulls',sec:2.8,lines:[
 {who:'BRISA',t:'Stand close and pull. All together!',face:'calm'}]},
{id:'b_20_2_hole',kind:'bubble',when:'in 20-2 sound comes through the hole',sec:3,lines:[
 {who:'ANSELM',t:'There! For a moment I could hear my own feet.',face:'happy'}]},
{id:'b_20_2_one',kind:'bubble',when:'in 20-2 one more bale',sec:2.8,lines:[
 {who:'ILO',t:'One more. It moves already!',face:'calm'}]},
{id:'b_20_2_open',kind:'bubble',when:'in 20-2 the horn is open',sec:3,lines:[
 {who:'OTTA',t:'It is open! Breathe in, you old thing!',face:'happy'}]},
{id:'b_20_2_loose',kind:'bubble',when:'in 20-2 the blow loosens the wool',sec:3,lines:[
 {who:'BRISA',t:'Turn a blow in time, and the wool jumps loose.',face:'calm'}]},
{id:'b_20_2_quiet',kind:'bubble',when:'in 20-2 quiet',sec:3.4,lines:[
 {who:'OTTA',t:'One sock. As long as Teo. Somebody had a very cold leg.',face:'happy'}]},
{id:'b_20_2_lost',kind:'bubble',when:'in 20-2 lost',sec:3,lines:[
 {who:'OTTA',t:'It is only wool. It takes the whole team, and it takes a moment.',face:'calm'}]},
{id:'sc_2002b',kind:'scene',when:'after 20-2',place:'hornhall',bg:'horn20',light:'day',music:'calm',lines:[
 {who:'OTTA',t:'Listen! I can hear my own apron.',face:'happy',side:'l'},
 {who:'TEO',t:'Say something into it, Anselm. Say anything!',face:'happy',side:'l'},
 {who:'ANSELM',t:'Anything.',face:'calm',side:'l',wait:2},
 {who:'ILO',t:'It said it back. And then it said something else.',face:'surprised',side:'l',cam:'close',wait:1.8},
 {who:'BRISA',t:'What?',face:'calm',side:'l'},
 {who:'ILO',t:'I do not know. It was very small. It was under all that wool.',face:'sad',side:'l',cam:'close',wait:1.6},
 {who:'IRMA',t:'The horn never stopped listening. Every word that fell down it in forty years is still in there.',face:'calm',side:'r'},
 {who:'OTTA',t:'All of them?',face:'surprised',side:'l'},
 {who:'IRMA',t:'Go in and ask. The wool has just turned round.',face:'calm',side:'r',cam:'close',wait:2.4}]},
/* ================================================================= 20-3 */
{id:'sc_2003a',kind:'scene',when:'before 20-3',place:'hornhall',bg:'throat20',light:'dark',music:'tense',lines:[
 {who:'TEO',t:'It has eyes. Why does it have eyes?',face:'surprised',side:'l'},
 {who:'OTTA',t:'They are coat buttons. The big one is from my father.',face:'sad',side:'l',cam:'close',wait:1.6},
 {who:'MUFFLER',t:'SHH. COME IN. IT IS COLD OUT THERE.',face:'calm',side:'r',cam:'place',do:'enters',wait:1.8},
 {who:'TEO',t:'It wants to put a scarf on me.',face:'calm',side:'l'},
 {who:'ANSELM',t:'It means well. That is the difficult part.',face:'calm',side:'l'},
 {who:'MUFFLER',t:'WORDS CAN HURT PEOPLE. IN HERE THEY ARE SOFT.',face:'calm',side:'r',cam:'place',wait:2},
 {who:'BRISA',t:'Some of them were for somebody.',face:'calm',side:'l',cam:'close',wait:2.2},
 {who:'MUFFLER',t:'SHH.',face:'sad',side:'r',cam:'place',wait:2.4}]},
{id:'b_20_3_warm',kind:'bubble',when:'in 20-3 warm and silent',sec:3,lines:[
 {who:'ILO',t:'It is warm in here. And so quiet that I can hear my hat.',face:'calm'}]},
{id:'b_20_3_turns',kind:'bubble',when:'in 20-3 the wool turns round',sec:3,lines:[
 {who:'MUFFLER',t:'MMMH. YOU ARE NOT WEARING A SCARF.',face:'calm'}]},
{id:'b_20_3_scarf',kind:'bubble',when:'in 20-3 a long scarf',sec:2.8,lines:[
 {who:'TEO',t:'Scarf! Turn to it! I never thought that I would say that.',face:'surprised'}]},
{id:'b_20_3_floor',kind:'bubble',when:'in 20-3 wool on the floor',sec:2.8,lines:[
 {who:'OTTA',t:'It closes round our feet! Out of it!',face:'surprised'}]},
{id:'b_20_3_goat',kind:'bubble',when:'in 20-3 a lost goat',sec:4,lines:[
 {who:'HORN',t:'Has anybody seen a goat? She is white. She answers to Duchess.',face:'surprised'}]},
{id:'b_20_3_supper',kind:'bubble',when:'in 20-3 supper is ready',sec:4,lines:[
 {who:'HORN',t:'Supper is ready! Tell Papa that it is the good soup!',face:'happy'}]},
{id:'b_20_3_loose',kind:'bubble',when:'in 20-3 it comes loose',sec:3,lines:[
 {who:'BRISA',t:'It comes loose from the pipe. Now it can roll!',face:'calm'}]},
{id:'b_20_3_rolls',kind:'bubble',when:'in 20-3 it rolls',sec:2.6,lines:[
 {who:'TEO',t:'It rolls! A very soft wall!',face:'hurt'}]},
{id:'b_20_3_third',kind:'bubble',when:'in 20-3 the third old voice',sec:4.4,lines:[
 {who:'HORN',t:'This is Inkstair. Can anybody hear us? ...We will try again tomorrow.',face:'sad'}]},
{id:'b_20_3_sixty',kind:'bubble',when:'in 20-3 all sixty here',sec:4.4,lines:[
 {who:'HORN',t:'First Promise to all towns! All sixty here! Nobody lost!',face:'proud'}]},
{id:'b_20_3_osric',kind:'bubble',when:'in 20-3 Osric was right',sec:4,lines:[
 {who:'HORN',t:'Tell Osric that he was right! Somebody please tell him!',face:'happy'}]},
{id:'b_20_3_quiet',kind:'bubble',when:'in 20-3 quiet',sec:3.4,lines:[
 {who:'ANSELM',t:'A small bell for a goat. It has been waiting for Duchess.',face:'calm'}]},
{id:'b_20_3_lost',kind:'bubble',when:'in 20-3 lost',sec:3,lines:[
 {who:'OTTA',t:'It only wants to wrap you up. Do not let it.',face:'calm'}]},
{id:'sc_2003b',kind:'scene',when:'after 20-3',place:'hornhall',bg:'throat20',light:'gold',music:'sad',lines:[
 {who:'ILO',t:'That was forty years in there.',face:'hurt',side:'l',cam:'close',wait:2},
 {who:'ANSELM',t:'They called the same night. To say thank you.',face:'sad',side:'l',cam:'close',wait:2.2},
 {who:'OTTA',t:'And he sat here and stuffed it, because he did not want to hear them go under.',face:'sad',side:'l',cam:'close',wait:2.4},
 {who:'BRISA',t:'...',face:'sad',side:'l',cam:'close',wait:2},
 {who:'ILO',t:'It has a name on it. "Tell Osric." I am a courier.',face:'calm',side:'l',cam:'close',wait:2},
 {who:'TEO',t:'I have it on my phone. The whole voice. Four percent left, so nobody breathe on it.',face:'calm',side:'l'},
 {who:'MUFFLER',t:'WAS IT GOOD NEWS?',face:'sad',side:'r',cam:'place',wait:2.2},
 {who:'OTTA',t:'Yes, love. The best. And you kept it warm.',face:'calm',side:'l',cam:'close',wait:2.4},
 {who:'MUFFLER',t:'MMMH.',face:'happy',side:'r',cam:'place',wait:2.6}]},
/* ================================================================= 20-4 */
{id:'sc_2004a',kind:'scene',when:'before 20-4',place:'pipegallery',bg:'pipes20',light:'day',music:'tense',lines:[
 {who:'TEO',t:'We need the small end of the horn. It is behind the pipes, and the pipes are angry.',face:'calm',side:'l'},
 {who:'IRMA',t:'He pulls too hard, and nobody lets the steam out. Three valves, boy.',face:'calm',side:'r'},
 {who:'ILO',t:'Every valve has three gauges. They all say something else.',face:'surprised',side:'l'},
 {who:'IRMA',t:'Two of them lie. They were told to.',face:'calm',side:'r'},
 {who:'BRISA',t:'Which two?',face:'calm',side:'l'},
 {who:'IRMA',t:'A liar stands quite still. The honest one always shakes a little.',face:'calm',side:'r',cam:'close',wait:2},
 {who:'ILO',t:'I know how it feels.',face:'sad',side:'l',cam:'close',wait:2},
 {who:'TEO',t:'At last. A job for nervous people.',face:'happy',side:'l'}]},
{id:'b_20_4_steam',kind:'bubble',when:'in 20-4 steam from every joint',sec:2.8,lines:[
 {who:'TEO',t:'Steam from every joint! Mind your eyebrows!',face:'surprised'}]},
{id:'b_20_4_three',kind:'bubble',when:'in 20-4 three gauges',sec:3,lines:[
 {who:'IRMA',t:'Look for the needle that shakes. Then walk to its valve.',face:'calm'}]},
{id:'b_20_4_tick',kind:'bubble',when:'in 20-4 a false green tick',sec:3,lines:[
 {who:'ILO',t:'A Fibgauge draws ticks on the liars. Beat it, and they go away.',face:'calm'}]},
{id:'b_20_4_honest',kind:'bubble',when:'in 20-4 the honest one',sec:2.8,lines:[
 {who:'ILO',t:'That one was telling the truth!',face:'happy'}]},
{id:'b_20_4_lied',kind:'bubble',when:'in 20-4 that one lied',sec:2.8,lines:[
 {who:'TEO',t:'Hot! That one lied, and it did not even blink!',face:'hurt'}]},
{id:'b_20_4_again',kind:'bubble',when:'in 20-4 three gauges again',sec:2.8,lines:[
 {who:'IRMA',t:'New valve, new liars. Look again.',face:'calm'}]},
{id:'b_20_4_out',kind:'bubble',when:'in 20-4 the steam is out',sec:3,lines:[
 {who:'IRMA',t:'Hear that? The pipes sigh. Good.',face:'calm'}]},
{id:'b_20_4_quiet',kind:'bubble',when:'in 20-4 quiet',sec:3.4,lines:[
 {who:'IRMA',t:'My second oil can. I lost it in the year of the big snow. Hello, you.',face:'calm'}]},
{id:'b_20_4_lost',kind:'bubble',when:'in 20-4 lost',sec:3,lines:[
 {who:'IRMA',t:'Wait until a needle shakes. A liar has all the time in the world.',face:'calm'}]},
{id:'sc_2004b',kind:'scene',when:'after 20-4',place:'pipegallery',bg:'pipes20',light:'gold',music:'sad',lines:[
 {who:'ILO',t:'Anselm. The order that closed your chapel. I brought it.',face:'sad',side:'l',cam:'close',wait:2},
 {who:'ANSELM',t:'I know. You had a red kite and a cold.',face:'calm',side:'l',cam:'close',wait:2.2},
 {who:'ILO',t:'I never read it. I never asked.',face:'hurt',side:'l',cam:'close',wait:2},
 {who:'ANSELM',t:'And this page?',face:'calm',side:'l',cam:'close',wait:1.6},
 {who:'ILO',t:'Twice. My hands are shaking.',face:'sad',side:'l',cam:'close',wait:2.2},
 {who:'ANSELM',t:'Good. Then they are awake.',face:'calm',side:'l',cam:'close',wait:3}]},
/* ================================================================= 20-5 */
{id:'sc_2005a',kind:'scene',when:'before 20-5',place:'crewroom',bg:'crew20',light:'night',music:'calm',lines:[
 {who:'OTTA',t:'Five chairs, five cups, cold tea. And one slice of cake is gone.',face:'calm',side:'l'},
 {who:'IRMA',t:'That was me. The night crew went up to the bread and the singing. I sent them.',face:'calm',side:'r'},
 {who:'TEO',t:'And who works here now?',face:'calm',side:'l'},
 {who:'IRMA',t:'Nobody. But nobody told the machines.',face:'calm',side:'r',wait:1.6},
 {who:'BRISA',t:'Something moves in that wall.',face:'calm',side:'l'},
 {who:'IRMA',t:'The great chain. Every tenth link has a hook. It takes whatever it gets, and it does not say sorry.',face:'calm',side:'r'},
 {who:'KARSTEN',t:'Sorry.',face:'calm',side:'r',do:'enters',wait:1.6},
 {who:'IRMA',t:'You see? He is better than a chain.',face:'calm',side:'r',wait:2}]},
{id:'b_20_5_crew',kind:'bubble',when:'in 20-5 the crew has gone up',sec:3,lines:[
 {who:'OTTA',t:'The people have gone up. The night shift has teeth.',face:'calm'}]},
{id:'b_20_5_hook',kind:'bubble',when:'in 20-5 the hook comes',sec:2.6,lines:[
 {who:'BRISA',t:'The chain! Off the red floor!',face:'calm'}]},
{id:'b_20_5_one',kind:'bubble',when:'in 20-5 the hook takes one',sec:2.8,lines:[
 {who:'TEO',t:'It took one away! I like this chain.',face:'happy'}]},
{id:'b_20_5_two',kind:'bubble',when:'in 20-5 two enemies on the hook',sec:3,lines:[
 {who:'ILO',t:'Two on one hook! Somebody write that down!',face:'happy'}]},
{id:'b_20_5_back',kind:'bubble',when:'in 20-5 the chain runs back',sec:2.6,lines:[
 {who:'IRMA',t:'Now it comes back the other way.',face:'calm'}]},
{id:'b_20_5_quiet',kind:'bubble',when:'in 20-5 quiet',sec:3.4,lines:[
 {who:'OTTA',t:'One cup is still warm. Almost. Somebody will come back for it.',face:'calm'}]},
{id:'b_20_5_lost',kind:'bubble',when:'in 20-5 lost',sec:3,lines:[
 {who:'KARSTEN',t:'Sorry. The hook always comes from where the chain clanks first.',face:'sad'}]},
{id:'sc_2005b',kind:'scene',when:'after 20-5',place:'crewroom',bg:'crew20',light:'night',music:'sad',lines:[
 {who:'OTTA',t:'Irma. Who is behind this wall? The cups shake every time she turns.',face:'calm',side:'l'},
 {who:'IRMA',t:'The first drum. The Winch Queen. I have said good evening to her for seventy-one years.',face:'calm',side:'r'},
 {who:'IRMA',t:'She has a wire. Each evening she pulls it twice. That means: is it tight?',face:'sad',side:'r',cam:'close',wait:1.8},
 {who:'IRMA',t:'And each evening he pulled it once. It is tight. Three hundred years.',face:'sad',side:'r',cam:'close',wait:2.2},
 {who:'BRISA',t:'Who is he?',face:'calm',side:'l',cam:'close',wait:1.4},
 {who:'IRMA',t:'The smiths made him in the same week. Then they sent him away, to hold a small isle.',face:'calm',side:'r',cam:'close',wait:1.8},
 {who:'TEO',t:'A small isle. With a red roof.',face:'surprised',side:'l',cam:'close',wait:1.6},
 {who:'BRISA',t:'...',face:'hurt',side:'l',cam:'close',wait:2.6},
 {who:'BRISA',t:'We put him to sleep.',face:'sad',side:'l',cam:'close',wait:2.4},
 {who:'IRMA',t:'I know, girl. I hear that he sleeps. She only hears that he does not answer.',face:'calm',side:'r',cam:'close',wait:3}]},
/* ================================================================= 20-6 */
{id:'sc_2006a',kind:'scene',when:'before 20-6',place:'gaugehall',bg:'gauge20',light:'day',music:'tense',lines:[
 {who:'FINE',t:'GOOD MORNING! EVERYTHING IS NORMAL!',face:'happy',side:'r',cam:'place',do:'enters',wait:1.6},
 {who:'ILO',t:'The needle does not move. Not even a little.',face:'surprised',side:'l'},
 {who:'TEO',t:'It cannot. Somebody has nailed it down. To the word FINE.',face:'surprised',side:'l',cam:'close',wait:1.8},
 {who:'IRMA',t:'A manager, twenty years ago. It said red, and it was right. He was afraid of a panic.',face:'calm',side:'r'},
 {who:'OTTA',t:'And did the red go away?',face:'angry',side:'l'},
 {who:'IRMA',t:'No. The nail went in.',face:'calm',side:'r',wait:2},
 {who:'FINE',t:'PERFECTLY SAFE! PLEASE GO HOME!',face:'happy',side:'r',cam:'place',wait:1.6},
 {who:'ANSELM',t:'It smiles. But there is something wet behind the glass.',face:'sad',side:'l',cam:'close',wait:2.2},
 {who:'BRISA',t:'Teo. Can you pull that nail?',face:'calm',side:'l'},
 {who:'TEO',t:'Captain, I repair phones. All day long people tell me: it is fine, it only fell once.',face:'calm',side:'l',cam:'close',wait:2}]},
{id:'b_20_6_normal',kind:'bubble',when:'in 20-6 everything is normal',sec:3,lines:[
 {who:'FINE',t:'EVERYTHING IS NORMAL! DO NOT LOOK AT THE FLOOR!',face:'happy'}]},
{id:'b_20_6_needle',kind:'bubble',when:'in 20-6 the needle does not move',sec:3,lines:[
 {who:'TEO',t:'The nail bends when it strains. Wait for that!',face:'calm'}]},
{id:'b_20_6_lamp',kind:'bubble',when:'in 20-6 a green lamp',sec:3,lines:[
 {who:'IRMA',t:'Its lamps lie. The red floor never lies.',face:'calm'}]},
{id:'b_20_6_fine',kind:'bubble',when:'in 20-6 it says FINE',sec:2.8,lines:[
 {who:'TEO',t:'Now! Tap the nail!',face:'surprised'}]},
{id:'b_20_6_moves',kind:'bubble',when:'in 20-6 the nail moves',sec:2.8,lines:[
 {who:'TEO',t:'It moved! Did you see? It moved!',face:'happy'}]},
{id:'b_20_6_cracks',kind:'bubble',when:'in 20-6 the smile cracks',sec:3.2,lines:[
 {who:'FINE',t:'EVERYTHING IS... IT IS NOT... EVERYTHING IS NORMAL!',face:'sad'}]},
{id:'b_20_6_nearly',kind:'bubble',when:'in 20-6 nearly out',sec:2.8,lines:[
 {who:'ILO',t:'Nearly! It holds on with its last bit!',face:'surprised'}]},
{id:'b_20_6_out',kind:'bubble',when:'in 20-6 the nail is out',sec:3.2,lines:[
 {who:'FINE',t:'RED! RED! IT IS RED!',face:'hurt'}]},
{id:'b_20_6_true',kind:'bubble',when:'in 20-6 this time it is true',sec:3.4,lines:[
 {who:'FINE',t:'GREEN. ON THE LEFT. THIS TIME IT IS TRUE.',face:'calm'}]},
{id:'b_20_6_quiet',kind:'bubble',when:'in 20-6 quiet',sec:3.4,lines:[
 {who:'ANSELM',t:'A tin of white paint and a small brush. Somebody has painted that smile again and again.',face:'sad'}]},
{id:'b_20_6_lost',kind:'bubble',when:'in 20-6 lost',sec:3,lines:[
 {who:'FINE',t:'THAT WENT WELL! ...I AM SO SORRY.',face:'happy'}]},
{id:'sc_2006b',kind:'scene',when:'after 20-6',place:'gaugehall',bg:'gauge20',light:'gold',music:'sad',lines:[
 {who:'FINE',t:'IT HURT. EVERY DAY.',face:'sad',side:'r',cam:'place',wait:2.2},
 {who:'TEO',t:'I know. It is out now. Look, here it is.',face:'calm',side:'l',cam:'close',wait:1.8},
 {who:'FINE',t:'WHAT DO I SAY NOW?',face:'surprised',side:'r',cam:'place',wait:1.8},
 {who:'TEO',t:'Whatever is there.',face:'calm',side:'l',cam:'close',wait:2.2},
 {who:'FINE',t:'SIX HOURS. THEN IT IS TOO MUCH FOR ALL OF US.',face:'calm',side:'r',cam:'place',wait:2},
 {who:'FINE',t:'OH. THAT FEELS GOOD.',face:'happy',side:'r',cam:'place',wait:2.2},
 {who:'ILO',t:'Mr. Quenby looked at this dial this morning. It said FINE. So he was calm.',face:'sad',side:'l',cam:'close',wait:1.8},
 {who:'BRISA',t:'Then nobody has told him the truth for twenty years.',face:'calm',side:'l'},
 {who:'ILO',t:'Somebody will, Captain. It is one page.',face:'calm',side:'l',cam:'close',wait:2.4}]},
/* ================================================================= 20-7 */
{id:'sc_2007a',kind:'scene',when:'before 20-7',place:'smallend',bg:'page20',light:'dark',music:'calm',lines:[
 {who:'ISAURA',t:'Read the numbers slowly. They belong to everybody.',face:'calm',side:'r',do:'enters'},
 {who:'ILO',t:'And if I have to cough?',face:'sad',side:'l'},
 {who:'BRISA',t:'Then five towns hear you cough.',face:'calm',side:'l',wait:1.8},
 {who:'TEO',t:'The horn is open. Talk into the big end. No. The other big end.',face:'calm',side:'l'},
 {who:'ANSELM',t:'Stand on this box. A voice likes to look out over people.',face:'calm',side:'l'},
 {who:'ILO',t:'...',face:'calm',side:'l',cam:'close',wait:2.4},
 {who:'ILO',t:'This is Ilo Fenn. I carried the sealed letters.',face:'calm',side:'l',cam:'close',wait:2.2},
 {who:'ILO',t:'I never asked what was in them.',face:'sad',side:'l',cam:'close',wait:2.2},
 {who:'ILO',t:'Now I have read one. I will read it to you.',face:'calm',side:'l',cam:'close',wait:3}]},
{id:'b_20_7_page',kind:'bubble',when:'in 20-7 one page',sec:3,lines:[
 {who:'ILO',t:'Page one. There is only one.',face:'calm'}]},
{id:'b_20_7_first',kind:'bubble',when:'in 20-7 the first line',sec:3.6,lines:[
 {who:'ILO',t:'"The chains feed the storm. It was measured, and it is true."',face:'calm'}]},
{id:'b_20_7_second',kind:'bubble',when:'in 20-7 the second line',sec:3.6,lines:[
 {who:'ILO',t:'"If we cut them all at once, the low isles fall."',face:'calm'}]},
{id:'b_20_7_third',kind:'bubble',when:'in 20-7 the third line',sec:3.6,lines:[
 {who:'ILO',t:'"The Registry has known this for ten years."',face:'calm'}]},
{id:'b_20_7_fourth',kind:'bubble',when:'in 20-7 the fourth line',sec:3.6,lines:[
 {who:'ILO',t:'"The isles were not always tied. They were built to sail."',face:'calm'}]},
{id:'b_20_7_last',kind:'bubble',when:'in 20-7 the last line',sec:3.8,lines:[
 {who:'ILO',t:'"Every isle has a rudder. Please look under your house."',face:'proud'}]},
{id:'b_20_7_stop',kind:'bubble',when:'in 20-7 he has to stop',sec:2.8,lines:[
 {who:'ILO',t:'Excuse me. There is a brick on my page.',face:'hurt'}]},
{id:'b_20_7_quiet',kind:'bubble',when:'in 20-7 quiet',sec:3.4,lines:[
 {who:'ILO',t:'My old letter bag. Empty. It has never been so heavy.',face:'sad'}]},
{id:'b_20_7_lost',kind:'bubble',when:'in 20-7 lost',sec:3,lines:[
 {who:'ILO',t:'I lost the line. I will start again. I have time. I have an hour less of it.',face:'sad'}]},
{id:'sc_2007b',kind:'scene',when:'after 20-7',place:'smallend',bg:'page20',light:'gold',music:'sad',lines:[
 {who:'ILO',t:'That was all of it. ...Is anybody there?',face:'sad',side:'l',cam:'close',wait:2.4},
 {who:'TOWNS',t:'WHAT IS A RUDDER?',face:'surprised',side:'r',cam:'place',wait:1.8},
 {who:'TOWNS',t:'WHO KNEW THIS?',face:'angry',side:'r',cam:'place',wait:2.2},
 {who:'QUENBY',t:'I did.',face:'sad',side:'r',do:'enters',cam:'close',wait:2.8},
 {who:'QUENBY',t:'Mr. Fenn, I am sorry, I really am. Do you know what you have done? Now they will run.',face:'hurt',side:'r',cam:'close',wait:1.8},
 {who:'ILO',t:'No, sir. Listen. They are asking questions.',face:'calm',side:'l',cam:'close',wait:2.4},
 {who:'TOWNS',t:'OUR HOUSE HAS A WHEEL IN THE CELLAR! IS THAT ONE?',face:'surprised',side:'r',cam:'place',wait:2},
 {who:'QUENBY',t:'...',face:'sad',side:'r',cam:'close',wait:2.6},
 {who:'BRISA',t:'You have the red key, Mr. Quenby. Walk to the last winch with us.',face:'calm',side:'l'},
 {who:'QUENBY',t:'There are five orders on that wall. All of them carry my name.',face:'sad',side:'r',cam:'close',wait:2.2},
 {who:'BRISA',t:'Then read them. I keep the path free.',face:'calm',side:'l',cam:'close',wait:2}]},
/* ================================================================= 20-8 */
{id:'sc_2008a',kind:'scene',when:'before 20-8',place:'orderwalk',bg:'walk20',light:'morning',music:'calm',lines:[
 {who:'QUENBY',t:'I am slow, Captain. I read everything twice. It is a habit.',face:'calm',side:'r'},
 {who:'OTTA',t:'Take your time. We have five hours, and I have a sandwich.',face:'calm',side:'l'},
 {who:'KARSTEN',t:'Sir. Sorry. I wrote you four letters. I never sent them.',face:'sad',side:'r',do:'enters'},
 {who:'QUENBY',t:'What did you ask me, Mr. Duly?',face:'sad',side:'r',cam:'close',wait:1.6},
 {who:'KARSTEN',t:'If the order was a mistake.',face:'hurt',side:'r',cam:'close',wait:2.2},
 {who:'QUENBY',t:'Yes.',face:'sad',side:'r',cam:'close',wait:3},
 {who:'KARSTEN',t:'Thank you, sir. ...I was so afraid of that word.',face:'sad',side:'r',cam:'close',wait:2.4},
 {who:'BRISA',t:'Stay behind my sword, Mr. Quenby.',face:'calm',side:'l'},
 {who:'QUENBY',t:'I usually stand behind a desk. This is much better.',face:'calm',side:'r'}]},
{id:'b_20_8_off',kind:'bubble',when:'in 20-8 keep them off him',sec:3,lines:[
 {who:'BRISA',t:'They want him. Front to them, and stay close to him!',face:'calm'}]},
{id:'b_20_8_plates',kind:'bubble',when:'in 20-8 they come for the plates',sec:3,lines:[
 {who:'KARSTEN',t:'They want the plates back! Sorry! No!',face:'surprised'}]},
{id:'b_20_8_first',kind:'bubble',when:'in 20-8 the first plate',sec:3.6,lines:[
 {who:'QUENBY',t:'"Every chain one turn tighter." Signed, Osric Quenby.',face:'sad'}]},
{id:'b_20_8_second',kind:'bubble',when:'in 20-8 the second plate',sec:3.6,lines:[
 {who:'QUENBY',t:'"The clock goes back each night." Signed... yes. Me.',face:'sad'}]},
{id:'b_20_8_third',kind:'bubble',when:'in 20-8 the third plate',sec:3.6,lines:[
 {who:'QUENBY',t:'"No report without my stamp." Also me.',face:'sad'}]},
{id:'b_20_8_fourth',kind:'bubble',when:'in 20-8 the fourth plate',sec:3.8,lines:[
 {who:'QUENBY',t:'"The name Isaura Vantar is struck." ...I had a very good pen.',face:'hurt'}]},
{id:'b_20_8_fifth',kind:'bubble',when:'in 20-8 the fifth plate',sec:3.8,lines:[
 {who:'QUENBY',t:'"The horn stays closed." That one is the oldest.',face:'sad'}]},
{id:'b_20_8_hit',kind:'bubble',when:'in 20-8 Quenby is hit',sec:2.8,lines:[
 {who:'QUENBY',t:'It is nothing. It is less than I expected.',face:'hurt'}]},
{id:'b_20_8_one',kind:'bubble',when:'in 20-8 one plate is left',sec:2.8,lines:[
 {who:'ILO',t:'One more, sir. Then the wall is empty.',face:'calm'}]},
{id:'b_20_8_quiet',kind:'bubble',when:'in 20-8 quiet',sec:3.4,lines:[
 {who:'KARSTEN',t:'One white cuff. He took it off here. He has never done that before.',face:'calm'}]},
{id:'b_20_8_lost',kind:'bubble',when:'in 20-8 lost',sec:3,lines:[
 {who:'QUENBY',t:'Please, once more. I had not finished reading.',face:'sad'}]},
{id:'sc_2008b',kind:'scene',when:'after 20-8',place:'orderwalk',bg:'walk20',light:'gold',music:'sad',lines:[
 {who:'QUENBY',t:'Five. The wall looks better without them.',face:'calm',side:'r',wait:1.8},
 {who:'ISAURA',t:'You struck my name.',face:'calm',side:'r',cam:'close',wait:2},
 {who:'QUENBY',t:'You proved it to me, on a bench. I thanked you. And then I struck your name.',face:'hurt',side:'r',cam:'close',wait:2.4},
 {who:'ISAURA',t:'They were good beans.',face:'calm',side:'r',cam:'close',wait:2.8},
 {who:'QUENBY',t:'Thank you, Miss Vantar.',face:'sad',side:'r',cam:'close',wait:2.4},
 {who:'IRMA',t:'Quiet now. Do you hear it? She pulls. Twice.',face:'calm',side:'r',do:'enters',cam:'close',wait:2.2},
 {who:'IRMA',t:'It is evening for her. It is always evening, until he answers.',face:'sad',side:'r',cam:'close',wait:2.4},
 {who:'BRISA',t:'Open the door, Irma.',face:'calm',side:'l',cam:'close',wait:2}]},
/* ================================================================= 20-9 */
{id:'sc_2009a',kind:'scene',when:'before 20-9',place:'drumhall',bg:'drums20',light:'night',music:'tense',lines:[
 {who:'QUEEN',t:'TWO PULLS. IS IT TIGHT, MY KING?',face:'calm',side:'r',cam:'place',do:'enters',wait:2.8},
 {who:'QUEEN',t:'...',face:'sad',side:'r',cam:'place',wait:2.4},
 {who:'IRMA',t:'Good evening, Your Majesty. It is only Irma.',face:'calm',side:'r',cam:'close',wait:1.8},
 {who:'QUEEN',t:'GOOD EVENING, IRMA. HE IS LATE.',face:'calm',side:'r',cam:'place',wait:2.4},
 {who:'QUEEN',t:'SO I PULL HARDER. THEN HE FEELS IT.',face:'angry',side:'r',cam:'place',wait:2},
 {who:'BRISA',t:'It was me, Irma. I stopped him.',face:'sad',side:'l',cam:'close',wait:2.2},
 {who:'IRMA',t:'Then you know best that he rests.',face:'calm',side:'r',cam:'close',wait:2.4},
 {who:'IRMA',t:'Two pulls are a question. One pull means: it is tight. Stand on the wire, girl, and be the answer.',face:'calm',side:'r',cam:'close',wait:2.8},
 {who:'QUENBY',t:'And the drums?',face:'sad',side:'r',do:'enters'},
 {who:'TEO',t:'Four of them stop when she listens. The fifth is yours, Mr. Quenby. It has your lock on it.',face:'calm',side:'l'}]},
{id:'b_20_9_tight',kind:'bubble',when:'in 20-9 is it tight',sec:3,lines:[
 {who:'QUEEN',t:'TWO PULLS. IS IT TIGHT, MY KING?',face:'calm'}]},
{id:'b_20_9_two',kind:'bubble',when:'in 20-9 two pulls',sec:3,lines:[
 {who:'IRMA',t:'She asks! Stand on the wire and turn to her!',face:'calm'}]},
{id:'b_20_9_listen',kind:'bubble',when:'in 20-9 she stops to listen',sec:3,lines:[
 {who:'QUEEN',t:'WAS THAT YOU?',face:'surprised'}]},
{id:'b_20_9_nobody',kind:'bubble',when:'in 20-9 nobody answers',sec:3,lines:[
 {who:'QUEEN',t:'NOTHING. THEN HARDER.',face:'sad'}]},
{id:'b_20_9_answer',kind:'bubble',when:'in 20-9 answer me',sec:3.2,lines:[
 {who:'QUEEN',t:'YOU ALWAYS ANSWER. IT IS EVENING. ANSWER ME.',face:'angry'}]},
{id:'b_20_9_four',kind:'bubble',when:'in 20-9 four drums are quiet',sec:3,lines:[
 {who:'ILO',t:'Four drums are quiet! She believes us!',face:'happy'}]},
{id:'b_20_9_until',kind:'bubble',when:'in 20-9 then I pull until you wake up',sec:3.4,lines:[
 {who:'QUEEN',t:'THEN I PULL UNTIL YOU WAKE UP.',face:'hurt'}]},
{id:'b_20_9_fifth',kind:'bubble',when:'in 20-9 the fifth drum',sec:3,lines:[
 {who:'TEO',t:'The fifth drum runs on! It does not listen to anybody!',face:'surprised'}]},
{id:'b_20_9_hands',kind:'bubble',when:'in 20-9 both hands on the winch',sec:3.2,lines:[
 {who:'QUENBY',t:'That one is mine.',face:'hurt'}]},
{id:'b_20_9_five',kind:'bubble',when:'in 20-9 five drums stand still',sec:3.2,lines:[
 {who:'ANSELM',t:'Five drums. And no sound at all.',face:'surprised'}]},
{id:'b_20_9_once',kind:'bubble',when:'in 20-9 pull the wire once',sec:3.4,lines:[
 {who:'IRMA',t:'Now, girl. Once. Not hard.',face:'calm'}]},
{id:'b_20_9_pull',kind:'bubble',when:'in 20-9 one pull',sec:3,lines:[
 {who:'QUEEN',t:'...',face:'surprised'}]},
{id:'b_20_9_istight',kind:'bubble',when:'in 20-9 it is tight',sec:3.4,lines:[
 {who:'BRISA',t:'It is tight.',face:'calm'}]},
{id:'b_20_9_quiet',kind:'bubble',when:'in 20-9 quiet',sec:3.4,lines:[
 {who:'IRMA',t:'My oil needle! She has kept it for me. Eleven years.',face:'calm'}]},
{id:'b_20_9_lost',kind:'bubble',when:'in 20-9 lost',sec:3,lines:[
 {who:'QUEEN',t:'HE DOES NOT ANSWER. HE DOES NOT ANSWER.',face:'sad'}]},
{id:'sc_2009b',kind:'scene',when:'after 20-9',order:1,place:'drumhall',bg:'drums20',light:'night',music:'sad',lines:[
 {who:'QUEEN',t:'THAT WAS NOT HIS HAND.',face:'surprised',side:'r',cam:'place',wait:3},
 {who:'BRISA',t:'No.',face:'calm',side:'l',cam:'close',wait:2.2},
 {who:'BRISA',t:'The line is tight. He is resting. You can rest.',face:'calm',side:'l',cam:'close',wait:3},
 {who:'QUEEN',t:'RESTING. GOOD. HE WAS ALWAYS SO TIRED.',face:'calm',side:'r',cam:'place',wait:3.2},
 {who:'QUEEN',t:'WHO ASKS HIM TOMORROW?',face:'calm',side:'r',cam:'place',wait:2.4},
 {who:'BRISA',t:'You do. And one of us answers.',face:'calm',side:'l',cam:'close',wait:2.8},
 {who:'IRMA',t:'Good night, Your Majesty.',face:'sad',side:'r',cam:'close',wait:3.2}]},
{id:'sc_2009c',kind:'scene',when:'after 20-9',order:2,place:'drumhall',bg:'still20',light:'gold',music:'calm',lines:[
 {who:'QUENBY',t:'The last true page that I wrote sank sixty ships.',face:'sad',side:'r',cam:'close',wait:2.2},
 {who:'ILO',t:'There was an answer, sir. It was stuck in the wool.',face:'calm',side:'l',cam:'close',wait:2},
 {who:'TEO',t:'One percent. Now, or never.',face:'calm',side:'l',wait:1.4},
 {who:'HORN',t:'First Promise to all towns! All sixty here! Nobody lost! Tell Osric that he was right!',face:'proud',side:'r',cam:'place',wait:3},
 {who:'QUENBY',t:'...',face:'hurt',side:'r',cam:'close',wait:3.4},
 {who:'QUENBY',t:'I filled that horn myself. The same night.',face:'sad',side:'r',cam:'close',wait:2.6},
 {who:'ILO',t:'Sign here, sir. For the delivery.',face:'calm',side:'l',cam:'close',wait:2.4},
 {who:'QUENBY',t:'What can I do now?',face:'sad',side:'r',cam:'close',wait:2},
 {who:'OTTA',t:'Three hundred bowls to wash. Start there.',face:'calm',side:'l'},
 {who:'QUENBY',t:'With soap?',face:'calm',side:'r',wait:1.4},
 {who:'OTTA',t:'With soap, Osric.',face:'happy',side:'l',wait:2.4}]},
{id:'sc_2009d',kind:'scene',when:'after 20-9',order:3,place:'smallend',bg:'lamps20',light:'gold',music:'calm',lines:[
 {who:'PIP',t:'Hello? Captain? This is Lowbell! We heard all of it!',face:'happy',side:'r',cam:'place'},
 {who:'BRISA',t:'Pip. Is everybody at home?',face:'happy',side:'l'},
 {who:'PIP',t:'Everybody! Mama has found the wheel. It was under the potatoes!',face:'happy',side:'r',cam:'place'},
 {who:'BRISA',t:'What is the wind doing, Pip?',face:'calm',side:'l'},
 {who:'PIP',t:'Nothing, Captain.',face:'calm',side:'r',cam:'place',wait:1.8},
 {who:'PIP',t:'It is very quiet. Is that good?',face:'surprised',side:'r',cam:'place',wait:2.6},
 {who:'ISAURA',t:'Quiet?',face:'surprised',side:'r',cam:'close',wait:2.4},
 {who:'BRISA',t:'...',face:'hurt',side:'l',cam:'close',wait:3.4}]}
],
/* ================================================================= one line of help after a lost fight */
tips:{
 '20-1':'Tap an iron rib to rest there, because the ribs do not move. Enemies that you leave on the belt ride away by themselves.',
 '20-2':'Stand beside a bale, and the team pulls it out. A blow that you turn in time loosens the wool. You hear nothing in there, so watch for the white star.',
 '20-3':'While an old voice sounds, the wool stands still. Go to the brass horn and listen to the end: it heals you.',
 '20-4':'Liars stand still. Tap the gauge with the needle that shakes a little. Beat the Fibgauge first, because its ticks are false.',
 '20-5':'Stay out of the lane of the chain when it clanks. Lead your enemies into it, and the hook takes them away.',
 '20-6':'Do not trust its lamps, trust the red floor. When it says FINE, tap the nail.',
 '20-7':'Take the enemies that walk to Ilo first. One hero beside him is enough, and he reads on.',
 '20-8':'When a line points at Quenby, stand near it and turn the front to the enemy.',
 '20-9':'Two pulls: stand on the wire and turn the front to her in time. When her dress opens, walk in, not away.'},
/* ================================================================= at home, on the ship */
home:[
 {who:'OTTA',if:{done:'20-2'},face:'calm',t:'My aunt\'s blanket is on your bed, Captain. It smells of horn. It is forty years late, and very warm.'},
 {who:'IRMA',if:{done:'20-1',not_done:'20-9'},face:'calm',t:'Your third hinge squeaks. It told me everything about you.'},
 {who:'TEO',if:{done:'20-3',not_done:'20-9'},face:'calm',t:'Four percent. I have switched off the light, the music and my own pictures. Only the voice is on.'},
 {who:'ANSELM',if:{done:'20-4',not_done:'20-9'},face:'calm',t:'Ilo practises. He read the label of the flour to me. I was moved.'},
 {who:'TEO',if:{done:'20-6'},face:'calm',t:'I kept the nail. When somebody asks me how I am, I look at it first.'},
 {who:'ILO',if:{done:'20-7'},face:'happy',t:'Five towns heard me cough. One of them has sent honey.'},
 {who:'KARSTEN',if:{done:'20-8'},face:'happy',t:'He has read all four letters. Then he said sorry. He said it before I could.'},
 {who:'QUENBY',if:{done:'20-9'},face:'calm',t:'One hundred and forty bowls. I am sorry, I really am. I never knew that soup sticks.'},
 {who:'BRISA',if:{done:'20-9'},face:'calm',t:'At dusk I pulled the wire once. Then she pulled once, too. That is new, says Irma.'},
 {who:'ISAURA',if:{done:'20-9'},face:'sad',t:'Quiet is a number, too. I do not like that number.'},
 {who:'OTTA',if:{done:'20-9'},face:'happy',t:'Osric folded the towel before he used it. We all start somewhere.'}],
/* ================================================================= the captain's log: one line for every stage. Irma writes it */
journal:[
 {stage:'20-1',who:'IRMA',t:'Belt: runs. Visitors: came down on the side that goes up.'},
 {stage:'20-2',who:'IRMA',t:'Horn: six bales lighter. One sock too many.'},
 {stage:'20-3',who:'IRMA',t:'Heard: a goat, a supper, a town, sixty ships. All good people.'},
 {stage:'20-4',who:'IRMA',t:'Steam: out. The honest gauges have a drop of oil from me.'},
 {stage:'20-5',who:'IRMA',t:'Chain: took what it got. Tea: cold. Cake: good.'},
 {stage:'20-6',who:'IRMA',t:'Nail: out. It cried a little. So did I.'},
 {stage:'20-7',who:'IRMA',t:'The boy coughed twice. Every town heard it. Every town stayed.'},
 {stage:'20-8',who:'IRMA',t:'Orders on the wall: none. Dust on the wall: a lot.'},
 {stage:'20-9',who:'IRMA',t:'Two pulls. One pull. Good night.'}]};
/* all chapters in one book */
(function(){var a=window.CH1,b=window.CH20,k;if(!a||a.with20)return;a.with20=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var T=window.HZAPP&&window.HZAPP.tips,q;if(!T){if(++n>600)clearInterval(t);return}clearInterval(t);for(q in b.tips)if(!T[q])T[q]=b.tips[q]},200)}})();
