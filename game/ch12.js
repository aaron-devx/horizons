/* The story of chapter 12, "The Mast Forest", the second of world 3 (the way up, from mast to mast, above and behind Tarpaulin). Same format as ch1.js (all fields: help in ch1.js). Load it AFTER ch1.js to ch11.js: the last lines join it to window.CH1.
   New people: MAUD and EZRA (44, twins, two captains of one ship with two wheels), SILAS (54, washes the cups of the tea house; once the mess boy of First Promise, mourned for forty years).
   Only voices, cut from the figure of the fight: LOOKOUT (sixty coats that still look for sixty ships), HALFMAST (a black mast that mourns), CUTTER (one of the Loosed in a grey hood).
   Back: ESKO, SELMA, MOIRA, SUVI.
   The word of the chapter is "tell". A wheel that nobody told what it did wrong, a mast that nobody told that the boy lives, a lookout that nobody told that the ships are in. And Brisa, whom somebody at last tells to go to bed.
   Paid back here: "Teo, are you awake?" (chapters 7 and 8), Corin of the Loosed (chapter 4), the name of the ship First Promise (chapter 11).
   Planted here for later: the chairs and the sixty plates of First Promise (chapter 14), number forty-one on the great chain (chapter 15), the twins who steer without a word (chapter 15), the one note from the reef (chapter 13). */
window.CH12={version:1,chapter:'c12',title:'The Mast Forest',
names:{MAUD:'Maud',EZRA:'Ezra',SILAS:'Silas',LOOKOUT:'The Last Lookout',HALFMAST:'Half-Mast',CUTTER:'A grey hood'},
scenes:[
/* ================================================================= 12-1 The Easy Masts */
{id:'sc_1201a',kind:'scene',when:'before 12-1',place:'mastway',bg:'mastway',light:'morning',music:'calm',lines:[
 {who:'ESKO',t:'Here I stop. I have tea to carry. And I like my legs.',face:'calm',side:'r'},
 {who:'BRISA',t:'Is this the way to First Promise?',face:'calm',side:'l'},
 {who:'ESKO',t:'There are two ways. Through the fog, or over the masts.',face:'calm',side:'r'},
 {who:'ESKO',t:'From the fog nobody comes back.',face:'sad',side:'r',wait:.7},
 {who:'TEO',t:'And from the masts?',face:'surprised',side:'l'},
 {who:'ESKO',t:'From the masts they come back very fast.',face:'happy',side:'r',wait:.9},
 {who:'ILO',t:'There is a sign. EASY WAY.',face:'happy',side:'l'},
 {who:'TEO',t:'There is a question mark behind it.',face:'calm',side:'l',wait:.8},
 {who:'OTTA',t:'My knees have just filed a complaint. Ilo, you know about complaints.',face:'calm',side:'l'},
 {who:'ILO',t:'In writing, please. With two copies.',face:'happy',side:'l',wait:.8},
 {who:'BRISA',t:'These are good knots. Whoever tied them wanted to see somebody again.',face:'calm',side:'l',cam:'close',wait:1}]},
{id:'b_12_1_start',kind:'bubble',when:'in 12-1 the easy way',sec:3,lines:[
 {who:'TEO',t:'Do not look down. I looked down. There is no down.',face:'surprised'}]},
{id:'b_12_1_tall',kind:'bubble',when:'in 12-1 too tall',sec:3,lines:[
 {who:'OTTA',t:'I only hit its ankles! Somebody must ask it to come down here.',face:'surprised'}]},
{id:'b_12_1_bends',kind:'bubble',when:'in 12-1 it bends down',sec:2.6,lines:[
 {who:'BRISA',t:'It bends down to throw. Now! Tap the basket!',face:'proud'}]},
{id:'b_12_1_higher',kind:'bubble',when:'in 12-1 higher',sec:3,lines:[
 {who:'ILO',t:'I can see the whole town. It looks like a blanket with lamps in it.',face:'happy'}]},
{id:'b_12_1_quiet',kind:'bubble',when:'in 12-1 quiet',sec:3,lines:[
 {who:'ILO',t:'Somebody painted that question mark with great care. I respect that.',face:'calm'}]},
{id:'b_12_1_lost',kind:'bubble',when:'in 12-1 lost',sec:2.6,lines:[
 {who:'BRISA',t:'Down we went. Now up again. That is what a ladder is for.',face:'calm'}]},
{id:'sc_1201b',kind:'scene',when:'after 12-1',place:'fairshare',bg:'fairshare',light:'morning',music:'calm',lines:[
 {who:'ILO',t:'A ship. Between the trees. I mean, between the masts.',face:'surprised',side:'l',snd:'ship_passes',cam:'place',wait:1.2},
 {who:'MAUD',t:'Left.',face:'calm',side:'r',do:'enters',wait:.7},
 {who:'EZRA',t:'Left is my side.',face:'calm',side:'r',do:'enters',wait:.8},
 {who:'BRISA',t:'Ahoy! Which of you is the captain?',face:'surprised',side:'l'},
 {who:'MAUD',t:'I am.',face:'proud',side:'r',wait:.5},
 {who:'EZRA',t:'I am.',face:'proud',side:'r',wait:.8},
 {who:'TEO',t:'Two wheels. One rudder. I think I have found the fault.',face:'calm',side:'l',wait:.8},
 {who:'BRISA',t:'We want to go to First Promise.',face:'calm',side:'l'},
 {who:'MAUD',t:'Up is slow.',face:'calm',side:'r',wait:.5},
 {who:'EZRA',t:'Down is quick.',face:'calm',side:'r',wait:.8},
 {who:'BRISA',t:'Up.',face:'proud',side:'l',wait:.8},
 {who:'MAUD',t:'I like her.',face:'happy',side:'r',wait:.5},
 {who:'EZRA',t:'I liked her first.',face:'proud',side:'r',wait:1}]},
/* ================================================================= 12-2 One Wheel Too Many */
{id:'sc_1202a',kind:'scene',when:'before 12-2',place:'fairshare',bg:'fairshare',light:'day',music:'calm',lines:[
 {who:'MAUD',t:'Our mother left us one ship.',face:'calm',side:'r'},
 {who:'EZRA',t:'And a letter. It had one word in it.',face:'calm',side:'r'},
 {who:'OTTA',t:'"Love"?',face:'happy',side:'l',wait:.8},
 {who:'MAUD',t:'"Share".',face:'calm',side:'r',cam:'close',wait:1.2},
 {who:'EZRA',t:'She laughed a lot, near the end.',face:'calm',side:'r',wait:1},
 {who:'TEO',t:'So you put a wheel at each end.',face:'surprised',side:'l'},
 {who:'MAUD',t:'I steer.',face:'proud',side:'r',wait:.4},
 {who:'EZRA',t:'I correct.',face:'proud',side:'r',wait:.4},
 {who:'MAUD',t:'He disturbs.',face:'angry',side:'r',wait:.8},
 {who:'ILO',t:'And where does the ship go?',face:'surprised',side:'l'},
 {who:'EZRA',t:'To the place that neither of us wanted.',face:'calm',side:'r',wait:.8},
 {who:'MAUD',t:'It is often a nice place.',face:'calm',side:'r',cam:'close',wait:1.2},
 {who:'BRISA',t:'We need the highest mast.',face:'calm',side:'l'},
 {who:'EZRA',t:'Then we two must agree. That takes a moment. Hold the wheels, guests.',face:'calm',side:'r'}]},
{id:'b_12_2_start',kind:'bubble',when:'in 12-2 two wheels',sec:3.4,lines:[
 {who:'EZRA',t:'When one wheel slips, run there and hold it. Never both at once. They take turns. Unlike some people.',face:'calm'}]},
{id:'b_12_2_slips',kind:'bubble',when:'in 12-2 a wheel slips',sec:2.2,lines:[
 {who:'TEO',t:'A wheel slips! Over there!',face:'surprised'}]},
{id:'b_12_2_turns',kind:'bubble',when:'in 12-2 the ship turns',sec:2.4,lines:[
 {who:'MAUD',t:'We are turning! Whose side was that?',face:'angry'}]},
{id:'b_12_2_again',kind:'bubble',when:'in 12-2 the ship turns again',sec:2.4,lines:[
 {who:'EZRA',t:'Again! That was your side, Maud. I have a witness. I am the witness.',face:'angry'}]},
{id:'b_12_2_boom',kind:'bubble',when:'in 12-2 the boom hits a friend',sec:2.8,lines:[
 {who:'TEO',t:'It has hit its own friend! And now it nods. I think that means sorry.',face:'surprised'}]},
{id:'b_12_2_half',kind:'bubble',when:'in 12-2 half an argument',sec:2.8,lines:[
 {who:'MAUD',t:'I have agreed with half a sentence. Do not tell him.',face:'calm'}]},
{id:'b_12_2_agree',kind:'bubble',when:'in 12-2 they agree',sec:2.6,lines:[
 {who:'EZRA',t:'We agree! Do we agree? We agree!',face:'surprised'}]},
{id:'b_12_2_quiet',kind:'bubble',when:'in 12-2 quiet',sec:3,lines:[
 {who:'ILO',t:'The letter hangs here in a frame. One word. The frame is bigger than the letter.',face:'calm'}]},
{id:'b_12_2_lost',kind:'bubble',when:'in 12-2 lost',sec:2.6,lines:[
 {who:'MAUD',t:'We are back where we began. That also happens to us alone.',face:'calm'}]},
{id:'sc_1202b',kind:'scene',when:'after 12-2',place:'fairshare',bg:'fairshare',light:'evening',music:'calm',lines:[
 {who:'BRISA',t:'And? On what did you agree?',face:'calm',side:'l'},
 {who:'MAUD',t:'That you should get off.',face:'calm',side:'r',wait:.5},
 {who:'EZRA',t:'Here.',face:'calm',side:'r',wait:.4},
 {who:'MAUD',t:'Now.',face:'calm',side:'r',wait:.8},
 {who:'TEO',t:'That is a good start.',face:'happy',side:'l'},
 {who:'ILO',t:'There is a worn line on the yards down there. Something heavy rolls on it. Every day.',face:'surprised',side:'l',snd:'wheel_far',wait:1},
 {who:'MAUD',t:'...',face:'sad',side:'r',cam:'close',wait:1},
 {who:'EZRA',t:'...',face:'sad',side:'r',cam:'close',wait:1},
 {who:'OTTA',t:'What is it, loves?',face:'sad',side:'l',wait:.8},
 {who:'EZRA',t:'That is Mother\'s wheel. In the beginning there was only one.',face:'sad',side:'r',cam:'close',wait:1},
 {who:'MAUD',t:'We were nine. We both wanted it. So she took it down and rolled it into the forest.',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'EZRA',t:'It was the best wheel in the Fleet.',face:'sad',side:'r',cam:'close',wait:1.8}]},
/* ================================================================= 12-3 Nobody at the Helm */
{id:'sc_1203a',kind:'scene',when:'before 12-3',place:'mastway',bg:'mastway',light:'evening',music:'tense',lines:[
 {who:'BRISA',t:'Listen. It counts.',face:'surprised',side:'l',snd:'wheel_counts',wait:1.4},
 {who:'TEO',t:'Up to eight, and then from one again. Eight spokes. It rolls up, it turns, it rolls back.',face:'calm',side:'l'},
 {who:'ILO',t:'For thirty-five years.',face:'sad',side:'l',wait:1},
 {who:'OTTA',t:'It gets slower when it sees us. Look.',face:'surprised',side:'l',wait:.8},
 {who:'OTTA',t:'It looks for a hand.',face:'sad',side:'l',cam:'close',wait:1.4},
 {who:'BRISA',t:'It is as high as a house. First we stop it. Then it gets a hand.',face:'proud',side:'l'}]},
{id:'b_12_3_start',kind:'bubble',when:'in 12-3 nobody steers',sec:2.6,lines:[
 {who:'TEO',t:'Nobody steers it! And it comes this way!',face:'surprised'}]},
{id:'b_12_3_line',kind:'bubble',when:'in 12-3 it follows the line',sec:3.2,lines:[
 {who:'BRISA',t:'It rolls only along the line. Wait at the end wall, and walk away late!',face:'proud'}]},
{id:'b_12_3_wall',kind:'bubble',when:'in 12-3 into the wall',sec:2.6,lines:[
 {who:'OTTA',t:'Into the wall! Now it is dizzy, the poor thing. Now!',face:'surprised'}]},
{id:'b_12_3_wall2',kind:'bubble',when:'in 12-3 into the wall again',sec:2.8,lines:[
 {who:'TEO',t:'Twice! It does not learn. I know people like that. I am people like that.',face:'happy'}]},
{id:'b_12_3_three',kind:'bubble',when:'in 12-3 three walls',sec:2.6,lines:[
 {who:'ILO',t:'Three times. I would like to apologise to the wall.',face:'happy'}]},
{id:'b_12_3_wrong',kind:'bubble',when:'in 12-3 what did it do wrong',sec:3,lines:[
 {who:'ILO',t:'It asks something. It asks what it did wrong.',face:'sad'}]},
{id:'b_12_3_jumps',kind:'bubble',when:'in 12-3 it jumps across',sec:2.4,lines:[
 {who:'BRISA',t:'It jumps to the other line! Look at the floor!',face:'surprised'}]},
{id:'b_12_3_flat',kind:'bubble',when:'in 12-3 it lies flat',sec:3,lines:[
 {who:'TEO',t:'Flat like a coin. It needs a long time to get up. Nobody ever helped it.',face:'sad'}]},
{id:'b_12_3_quiet',kind:'bubble',when:'in 12-3 quiet',sec:3.2,lines:[
 {who:'OTTA',t:'Old spokes, in a tidy row. The handles are worn. By small hands. By four small hands.',face:'sad'}]},
{id:'b_12_3_lost',kind:'bubble',when:'in 12-3 lost',sec:2.6,lines:[
 {who:'OTTA',t:'It waited until we could stand again. That wheel has manners.',face:'calm'}]},
{id:'sc_1203b',kind:'scene',when:'after 12-3',place:'mastway',bg:'mastway',light:'evening',music:'sad',lines:[
 {who:'TEO',t:'It does not roll any more. It only stands there and looks at its handles.',face:'sad',side:'l',wait:1},
 {who:'MAUD',t:'Hello, old one.',face:'sad',side:'r',do:'enters',wait:.9},
 {who:'EZRA',t:'We have brought our hands.',face:'sad',side:'r',do:'enters',wait:1},
 {who:'OTTA',t:'One on each side. Good. And now?',face:'calm',side:'l',wait:.8},
 {who:'MAUD',t:'Left.',face:'calm',side:'r',cam:'close',wait:1.2},
 {who:'EZRA',t:'Left.',face:'calm',side:'r',cam:'close',snd:'wheel_turns',wait:1.6},
 {who:'TEO',t:'They have both said "left".',face:'surprised',side:'l',cam:'close',wait:1},
 {who:'MAUD',t:'It was never the wheel\'s fault.',face:'sad',side:'r',cam:'close',wait:1.4},
 {who:'EZRA',t:'No.',face:'sad',side:'r',cam:'close',wait:1.8},
 {who:'ILO',t:'It has stopped counting.',face:'happy',side:'l',cam:'place',mus:'calm',wait:1.4}]},
/* ================================================================= 12-4 Always in Front */
{id:'sc_1204a',kind:'scene',when:'before 12-4',place:'longlog',bg:'longlog',light:'day',music:'calm',lines:[
 {who:'ILO',t:'On the map this is a bridge. "The Bridge of the Tall Tree."',face:'proud',side:'l'},
 {who:'TEO',t:'On the map it does not roll.',face:'calm',side:'l',snd:'log_groans',wait:1},
 {who:'BRISA',t:'It lies on two props. One of them has gone home.',face:'calm',side:'l',wait:.8},
 {who:'OTTA',t:'Then we walk as on a barrel. Small steps, always up, never stop.',face:'proud',side:'l'},
 {who:'TEO',t:'You danced on a barrel?',face:'surprised',side:'l'},
 {who:'OTTA',t:'For money.',face:'calm',side:'l',cam:'close',wait:1.2},
 {who:'ILO',t:'There are three rams behind us. With gold horns. They look at us as if this is a race.',face:'surprised',side:'l'},
 {who:'BRISA',t:'Then it is a race.',face:'proud',side:'l',wait:.8}]},
{id:'b_12_4_start',kind:'bubble',when:'in 12-4 it turns',sec:2.6,lines:[
 {who:'BRISA',t:'The mast turns! Up to the high side!',face:'surprised'}]},
{id:'b_12_4_high',kind:'bubble',when:'in 12-4 to the high side',sec:2.2,lines:[
 {who:'OTTA',t:'Small steps! Up, up, up!',face:'happy'}]},
{id:'b_12_4_slips',kind:'bubble',when:'in 12-4 slips',sec:2.4,lines:[
 {who:'TEO',t:'I slipped! I slipped on a tree!',face:'hurt'}]},
{id:'b_12_4_slips2',kind:'bubble',when:'in 12-4 slips again',sec:2.4,lines:[
 {who:'TEO',t:'Again. This tree does not like me.',face:'hurt'}]},
{id:'b_12_4_friends',kind:'bubble',when:'in 12-4 it runs into its friends',sec:2.8,lines:[
 {who:'ILO',t:'It ran over its own friends. It did not even look back.',face:'surprised'}]},
{id:'b_12_4_end',kind:'bubble',when:'in 12-4 to the end',sec:2.4,lines:[
 {who:'BRISA',t:'The way is free. Run to the flag!',face:'proud'}]},
{id:'b_12_4_run',kind:'bubble',when:'in 12-4 they run',sec:2.4,lines:[
 {who:'ILO',t:'They run! All three! They want to be first!',face:'surprised'}]},
{id:'b_12_4_waits',kind:'bubble',when:'in 12-4 it waits for you',sec:2.8,lines:[
 {who:'TEO',t:'It has stopped. It waits for us. It wants us to see how fast it is.',face:'surprised'}]},
{id:'b_12_4_first',kind:'bubble',when:'in 12-4 first',sec:2.6,lines:[
 {who:'TEO',t:'First! I was never first at anything! Who has the medal?',face:'proud'}]},
{id:'b_12_4_second',kind:'bubble',when:'in 12-4 second',sec:2.6,lines:[
 {who:'OTTA',t:'Second. That is a fine place. There is more shade.',face:'calm'}]},
{id:'b_12_4_quiet',kind:'bubble',when:'in 12-4 quiet',sec:3,lines:[
 {who:'OTTA',t:'A box full of wooden horns. Each of them was the first in some harbour.',face:'calm'}]},
{id:'b_12_4_lost',kind:'bubble',when:'in 12-4 lost',sec:2.4,lines:[
 {who:'TEO',t:'The tree has won. Again, please. Slowly.',face:'hurt'}]},
{id:'sc_1204b',kind:'scene',when:'after 12-4',place:'longlog',bg:'longlog',light:'evening',music:'calm',lines:[
 {who:'ILO',t:'They sit down. All three. They look at us.',face:'surprised',side:'l',wait:.8},
 {who:'OTTA',t:'What is it, big one? You look as if somebody has taken your harbour away.',face:'sad',side:'l'},
 {who:'TEO',t:'All their life they have led a ship. Now there is no ship behind them.',face:'sad',side:'l',cam:'close',wait:1.2},
 {who:'BRISA',t:'We are on the way to First Promise. We need somebody who walks in front.',face:'calm',side:'l',cam:'close',wait:1.2},
 {who:'ILO',t:'Its ears went up. They are made of wood, and they went up!',face:'surprised',side:'l',snd:'ram_happy',wait:.8},
 {who:'BRISA',t:'But not too fast.',face:'calm',side:'l',wait:.8},
 {who:'TEO',t:'It is already at the next mast.',face:'happy',side:'l',wait:.8},
 {who:'OTTA',t:'And it waits. Look at it. It has so much patience with us.',face:'happy',side:'l',wait:1}]},
/* ================================================================= 12-5 The Cabin Up There */
{id:'sc_1205a',kind:'scene',when:'before 12-5',place:'mastway',bg:'mastway',light:'day',music:'calm',lines:[
 {who:'TEO',t:'There is a house up there. On one single mast. It has curtains.',face:'surprised',side:'l'},
 {who:'OTTA',t:'Curtains! Then somebody up there had taste.',face:'happy',side:'l'},
 {who:'ILO',t:'And no ladder. Only that rope bridge.',face:'calm',side:'l',snd:'bridge_throws',wait:1},
 {who:'BRISA',t:'The wind throws it from one side to the other.',face:'calm',side:'l'},
 {who:'TEO',t:'Three little sails hold it. When you turn one, it pulls the next one with it.',face:'proud',side:'l'},
 {who:'OTTA',t:'And how many turns is that?',face:'calm',side:'l'},
 {who:'TEO',t:'Three. If I do it.',face:'proud',side:'l',wait:.8},
 {who:'ILO',t:'And if we do it?',face:'surprised',side:'l'},
 {who:'TEO',t:'We will see.',face:'calm',side:'l',cam:'close',wait:1}]},
{id:'b_12_5_start',kind:'bubble',when:'in 12-5 a cabin',sec:3,lines:[
 {who:'BRISA',t:'They guard an empty house. Since when does an empty house need guards?',face:'surprised'}]},
{id:'b_12_5_curtains',kind:'bubble',when:'in 12-5 the curtains',sec:3,lines:[
 {who:'OTTA',t:'I can see the curtains now. Little anchors. Somebody sewed them by hand.',face:'happy'}]},
{id:'b_12_5_sails',kind:'bubble',when:'in 12-5 three sails',sec:3.2,lines:[
 {who:'TEO',t:'Here are the sails. Begin with the first one that points the wrong way.',face:'proud'}]},
{id:'b_12_5_pulls',kind:'bubble',when:'in 12-5 it pulls the next one',sec:2.4,lines:[
 {who:'ILO',t:'The next one turned, too! They are like the twins.',face:'surprised'}]},
{id:'b_12_5_swings',kind:'bubble',when:'in 12-5 the bridge swings',sec:2.4,lines:[
 {who:'BRISA',t:'Not yet! It throws us off! First the sails!',face:'hurt'}]},
{id:'b_12_5_still',kind:'bubble',when:'in 12-5 the bridge lies still',sec:2.8,lines:[
 {who:'TEO',t:'It lies still. Quick, before the wind has another idea.',face:'proud'}]},
{id:'b_12_5_last',kind:'bubble',when:'in 12-5 at last',sec:2.6,lines:[
 {who:'OTTA',t:'At last. I have knitted half a sock in that time.',face:'happy'}]},
{id:'b_12_5_bed',kind:'bubble',when:'in 12-5 a captain bed',sec:2.6,lines:[
 {who:'OTTA',t:'A bed. A real bed! With a cover!',face:'surprised'}]},
{id:'b_12_5_lost',kind:'bubble',when:'in 12-5 lost',sec:2.6,lines:[
 {who:'ILO',t:'We begin below again. The curtains will not run away.',face:'calm'}]},
{id:'sc_1205b',kind:'scene',when:'after 12-5',place:'upcabin',bg:'upcabin',light:'lamp',music:'calm',lines:[
 {who:'OTTA',t:'Somebody made this bed forty years ago. And nobody has ever slept in it.',face:'sad',side:'l'},
 {who:'ILO',t:'There is a book on the table. The book of the watch.',face:'surprised',side:'l',snd:'paper',wait:.8},
 {who:'ILO',t:'"Ship one: in. Ship two: in." It goes on like that. "Ship sixty: in."',face:'calm',side:'l',cam:'close',wait:1},
 {who:'TEO',t:'Then they were all home. In one night.',face:'happy',side:'l',wait:.8},
 {who:'ILO',t:'There is one more line. "Tell the lookout."',face:'surprised',side:'l',cam:'close',wait:1.2},
 {who:'BRISA',t:'And? Did they?',face:'calm',side:'l',wait:.8},
 {who:'ILO',t:'Behind it somebody has written: "Tomorrow."',face:'sad',side:'l',cam:'close',mus:'off',wait:2},
 {who:'OTTA',t:'Brisa. The bed is free. One hour.',face:'calm',side:'l',wait:.8},
 {who:'BRISA',t:'I am not tired.',face:'calm',side:'l',wait:.8},
 {who:'OTTA',t:'You are leaning on a curtain, love.',face:'sad',side:'l',cam:'close',wait:1.2},
 {who:'BRISA',t:'It is a strong curtain. We go on.',face:'proud',side:'l',wait:1.2}]},
/* ================================================================= 12-6 A Minute of Silence */
{id:'sc_1206a',kind:'scene',when:'before 12-6',place:'blackdeck',bg:'blackdeck',light:'evening',music:'sad',lines:[
 {who:'ILO',t:'Flowers. Under them more flowers. Forty years of flowers.',face:'surprised',side:'l'},
 {who:'TEO',t:'Who brings them?',face:'calm',side:'l'},
 {who:'ILO',t:'There is a card on each of them. It says: "From nobody."',face:'sad',side:'l',cam:'close',wait:1.2},
 {who:'HALFMAST',t:'We are gathered here today.',face:'sad',side:'r',snd:'mast_sighs',cam:'place',wait:1.2},
 {who:'HALFMAST',t:'He was a good boy. He was fourteen. He carried sixty plates, and he never dropped one.',face:'sad',side:'r'},
 {who:'OTTA',t:'Who, love?',face:'sad',side:'l',wait:.8},
 {who:'HALFMAST',t:'Silas Pannikin. Mess boy of First Promise.',face:'sad',side:'r',wait:1.2},
 {who:'BRISA',t:'We are sorry. We only want to pass.',face:'calm',side:'l'},
 {who:'HALFMAST',t:'Nobody passes a funeral.',face:'angry',side:'r',mus:'tense',wait:1.2}]},
{id:'b_12_6_start',kind:'bubble',when:'in 12-6 he was a good boy',sec:3,lines:[
 {who:'HALFMAST',t:'He was a good boy. He never forgot the salt.',face:'sad'}]},
{id:'b_12_6_bows',kind:'bubble',when:'in 12-6 it bows',sec:3.2,lines:[
 {who:'OTTA',t:'It bows its head. Turn to it, all of you. And then: hands still!',face:'calm'}]},
{id:'b_12_6_minute',kind:'bubble',when:'in 12-6 one minute please',sec:2.2,lines:[
 {who:'HALFMAST',t:'One minute. Please.',face:'sad'}]},
{id:'b_12_6_wipes',kind:'bubble',when:'in 12-6 it wipes its lamps',sec:2.6,lines:[
 {who:'ILO',t:'It wipes its lamps. It cannot see us. Now!',face:'surprised'}]},
{id:'b_12_6_thanks',kind:'bubble',when:'in 12-6 thank you',sec:2.4,lines:[
 {who:'HALFMAST',t:'Thank you. That was very quiet.',face:'calm'}]},
{id:'b_12_6_rude',kind:'bubble',when:'in 12-6 rude',sec:2.2,lines:[
 {who:'HALFMAST',t:'Somebody tapped!',face:'angry'}]},
{id:'b_12_6_rude2',kind:'bubble',when:'in 12-6 rude again',sec:2.4,lines:[
 {who:'HALFMAST',t:'Again! At a funeral!',face:'angry'}]},
{id:'b_12_6_words',kind:'bubble',when:'in 12-6 no more words',sec:2.8,lines:[
 {who:'OTTA',t:'It cannot speak any more. It only bows. Watch its head!',face:'sad'}]},
{id:'b_12_6_quiet',kind:'bubble',when:'in 12-6 quiet',sec:3,lines:[
 {who:'OTTA',t:'Dry flowers. Forty years old. And somebody has watered them this morning.',face:'surprised'}]},
{id:'b_12_6_lost',kind:'bubble',when:'in 12-6 lost',sec:2.6,lines:[
 {who:'HALFMAST',t:'Do not leave. It was such a nice funeral.',face:'sad'}]},
{id:'sc_1206b',kind:'scene',when:'after 12-6',place:'blackdeck',bg:'blackdeck',light:'evening',music:'sad',order:1,lines:[
 {who:'HALFMAST',t:'And so we say goodbye to Silas Pannikin.',face:'sad',side:'r',wait:1},
 {who:'SILAS',t:'Excuse me. Sorry. Excuse me.',face:'hurt',side:'r',do:'enters',wait:.9},
 {who:'SILAS',t:'Good evening. I believe that I am the deceased.',face:'calm',side:'r',cam:'close',wait:1.8},
 {who:'TEO',t:'Pardon?',face:'surprised',side:'l',wait:.8},
 {who:'BRISA',t:'It has mourned you for forty years.',face:'surprised',side:'l'},
 {who:'SILAS',t:'Forty years. And I never sent a word.',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'OTTA',t:'Why did you tell nobody, love?',face:'sad',side:'l',wait:.8},
 {who:'SILAS',t:'The storm came, and I ran. In the dark I stood in the wrong line and gave a wrong name.',face:'sad',side:'r'},
 {who:'SILAS',t:'The next day it was too late to explain. So I have washed cups. Very quietly.',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'HALFMAST',t:'He was fourteen.',face:'sad',side:'r',wait:1.2},
 {who:'SILAS',t:'I am fifty-four, sir. Silas Pannikin. Here.',face:'proud',side:'r',cam:'close',mus:'off',wait:2},
 {who:'ILO',t:'The pennant! It goes up. All the way up!',face:'happy',side:'l',snd:'pennant_up',cam:'place',mus:'calm',wait:2}]},
{id:'sc_1206c',kind:'scene',when:'after 12-6',place:'blackdeck',bg:'blackdeck',light:'night',music:'calm',order:2,lines:[
 {who:'SILAS',t:'You go to First Promise? Then please do not sit down.',face:'calm',side:'r'},
 {who:'BRISA',t:'Why not?',face:'surprised',side:'l'},
 {who:'SILAS',t:'They are very good chairs.',face:'hurt',side:'r',cam:'close',mus:'tense',wait:1.6},
 {who:'SILAS',t:'And I left some dishes there.',face:'sad',side:'r',mus:'calm',wait:.8},
 {who:'TEO',t:'How many is some?',face:'calm',side:'l'},
 {who:'SILAS',t:'...',face:'hurt',side:'r',cam:'close',wait:1},
 {who:'SILAS',t:'Sixty.',face:'hurt',side:'r',cam:'close',wait:1.2},
 {who:'OTTA',t:'Love. After forty years you do not wash a plate. You bury it.',face:'calm',side:'l',wait:1},
 {who:'SILAS',t:'No more funerals, please.',face:'happy',side:'r',wait:1.2}]},
/* ================================================================= 12-7 Three Strangers */
{id:'sc_1207a',kind:'scene',when:'before 12-7',place:'theluck',bg:'theluck',light:'morning',music:'calm',lines:[
 {who:'TEO',t:'That is one chain. One link of it is bigger than my shop.',face:'surprised',side:'l'},
 {who:'ILO',t:'The town calls it the Luck. All the ships hang on it.',face:'calm',side:'l',wait:.7},
 {who:'BRISA',t:'Three people kneel on it. With a measuring stick.',face:'surprised',side:'l',snd:'chalk',mus:'tense',wait:1},
 {who:'CUTTER',t:'Forty-one. Write it down.',face:'calm',side:'r',wait:.8},
 {who:'BRISA',t:'What do you count there?',face:'angry',side:'l'},
 {who:'CUTTER',t:'How many cuts it needs.',face:'calm',side:'r',cam:'close',wait:1.2},
 {who:'OTTA',t:'There are children down there!',face:'angry',side:'l'},
 {who:'CUTTER',t:'I had a house on a chain. The storm pulled the chain, and the chain pulled the house.',face:'sad',side:'r',cam:'close',wait:1},
 {who:'CUTTER',t:'A loose ship can run.',face:'calm',side:'r',wait:.8},
 {who:'BRISA',t:'And a tied ship is not alone.',face:'proud',side:'l',cam:'close',wait:1.2}]},
{id:'b_12_7_start',kind:'bubble',when:'in 12-7 three strangers',sec:3,lines:[
 {who:'BRISA',t:'They fight in pairs. When one of a pair falls, take the other one quickly!',face:'proud'}]},
{id:'b_12_7_back',kind:'bubble',when:'in 12-7 back to back',sec:2.6,lines:[
 {who:'TEO',t:'Back to back, like a walnut. Push them apart!',face:'calm'}]},
{id:'b_12_7_pair',kind:'bubble',when:'in 12-7 a pair',sec:2.2,lines:[
 {who:'OTTA',t:'Both of them! In one go!',face:'happy'}]},
{id:'b_12_7_three',kind:'bubble',when:'in 12-7 three pairs',sec:2.4,lines:[
 {who:'TEO',t:'Three pairs! That is a whole drawer of socks!',face:'happy'}]},
{id:'b_12_7_net',kind:'bubble',when:'in 12-7 into the net',sec:3,lines:[
 {who:'ILO',t:'He jumped over the edge! Oh. There is a net. He waves.',face:'surprised'}]},
{id:'b_12_7_spares',kind:'bubble',when:'in 12-7 he does not cut',sec:3,lines:[
 {who:'OTTA',t:'He lowers the shears. He does not cut near somebody who is down.',face:'surprised'}]},
{id:'b_12_7_more',kind:'bubble',when:'in 12-7 more of them',sec:2.6,lines:[
 {who:'BRISA',t:'More of them. They have been here for weeks.',face:'angry'}]},
{id:'b_12_7_quiet',kind:'bubble',when:'in 12-7 quiet',sec:3,lines:[
 {who:'ILO',t:'Their stick and their chalk. The numbers go down. The last one is forty-one.',face:'sad'}]},
{id:'b_12_7_lost',kind:'bubble',when:'in 12-7 lost',sec:2.6,lines:[
 {who:'CUTTER',t:'Put a blanket on them. We are not animals.',face:'calm'}]},
{id:'sc_1207b',kind:'scene',when:'after 12-7',place:'theluck',bg:'theluck',light:'day',music:'sad',lines:[
 {who:'BRISA',t:'Who sent you to this chain?',face:'angry',side:'l'},
 {who:'CUTTER',t:'Nobody sends us. We listen to the storm. It comes closer every night.',face:'calm',side:'r',wait:1},
 {who:'CUTTER',t:'You are the one with the rudder. Corin told us about you.',face:'surprised',side:'r',cam:'close'},
 {who:'BRISA',t:'How is he?',face:'calm',side:'l',wait:.8},
 {who:'CUTTER',t:'He sleeps badly. We all sleep badly.',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'CUTTER',t:'You, too. I can see it.',face:'sad',side:'r',cam:'close',wait:1.4},
 {who:'BRISA',t:'...',face:'hurt',side:'l',cam:'close',wait:1.4},
 {who:'CUTTER',t:'We will not cut today. Your cook gave my friend a bowl of soup.',face:'calm',side:'r',wait:.8},
 {who:'OTTA',t:'He looked thin.',face:'proud',side:'l',wait:.8},
 {who:'ILO',t:'Your numbers go down. What comes after one?',face:'sad',side:'l',cam:'close',wait:.8},
 {who:'CUTTER',t:'Quiet.',face:'calm',side:'r',cam:'close',mus:'tense',wait:2}]},
/* ================================================================= 12-8 Above the Weather */
{id:'sc_1208a',kind:'scene',when:'before 12-8',place:'topstars',bg:'topstars',light:'night',music:'calm',lines:[
 {who:'TEO',t:'We are above the clouds. Those are real stars.',face:'surprised',side:'l',wait:1},
 {who:'OTTA',t:'I have never seen them so clean.',face:'happy',side:'l',wait:1},
 {who:'ILO',t:'There is a light. It walks from mast to mast. And there is a voice.',face:'surprised',side:'l'},
 {who:'LOOKOUT',t:'FIFTY-EIGHT. FIFTY-NINE. SIXTY. SIXTY LIGHTS IN TROUBLE.',face:'calm',side:'r',snd:'lookout_far',cam:'place',mus:'tense',wait:1.6},
 {who:'BRISA',t:'It searches for somebody.',face:'calm',side:'l'},
 {who:'ILO',t:'When it finds somebody, it calls everybody to help. They have hooks.',face:'hurt',side:'l'},
 {who:'BRISA',t:'Then it must not find us. We go from shadow to shadow.',face:'proud',side:'l'}]},
{id:'b_12_8_mast',kind:'bubble',when:'in 12-8 behind the mast',sec:2.6,lines:[
 {who:'ILO',t:'Here, in the shadow. It walks past. It does not see us.',face:'calm'}]},
{id:'b_12_8_planks',kind:'bubble',when:'in 12-8 under the planks',sec:3,lines:[
 {who:'BRISA',t:'Here are planks above us. The light cannot see us now. Quick!',face:'calm'}]},
{id:'b_12_8_planks2',kind:'bubble',when:'in 12-8 under the planks again',sec:2.8,lines:[
 {who:'TEO',t:'One more dark corner. And it is full of horns.',face:'hurt'}]},
{id:'b_12_8_numbers',kind:'bubble',when:'in 12-8 he reads numbers',sec:3.2,lines:[
 {who:'TEO',t:'It counts the lamps of the town. Every night. Always the same sixty.',face:'sad'}]},
{id:'b_12_8_ahoy',kind:'bubble',when:'in 12-8 ship ahoy',sec:2.8,lines:[
 {who:'LOOKOUT',t:'SHIP AHOY! HOLD ON! HELP IS ON THE WAY!',face:'surprised'}]},
{id:'b_12_8_ahoy2',kind:'bubble',when:'in 12-8 ship ahoy again',sec:2.6,lines:[
 {who:'LOOKOUT',t:'SHIP AHOY! DO NOT LET GO!',face:'surprised'}]},
{id:'b_12_8_last',kind:'bubble',when:'in 12-8 the highest mast',sec:2.6,lines:[
 {who:'ILO',t:'That is the highest mast. After it there are only stars.',face:'surprised'}]},
{id:'b_12_8_stars',kind:'bubble',when:'in 12-8 real stars',sec:3,lines:[
 {who:'OTTA',t:'Look up once, all of you. It costs nothing.',face:'happy'}]},
{id:'b_12_8_quiet',kind:'bubble',when:'in 12-8 quiet',sec:3,lines:[
 {who:'TEO',t:'A little telescope. One end shows the stars. The other end shows my nose.',face:'happy'}]},
{id:'b_12_8_lost',kind:'bubble',when:'in 12-8 lost',sec:2.8,lines:[
 {who:'LOOKOUT',t:'ONE MORE SHIP LOST! NO. I SEE HER. COME BACK!',face:'surprised'}]},
{id:'sc_1208b',kind:'scene',when:'after 12-8',place:'topstars',bg:'topstars',light:'night',music:'sad',lines:[
 {who:'OTTA',t:'Coats. All these coats.',face:'surprised',side:'l',cam:'place',wait:1.2},
 {who:'ILO',t:'There are names in the collars. "Two Brothers." "Good Morning." "Long Patience." Those are ships.',face:'surprised',side:'l'},
 {who:'BRISA',t:'One man from each ship. They stood here in the storm and looked for the others.',face:'calm',side:'l',cam:'close',wait:1.2},
 {who:'OTTA',t:'And when your ship was in, you hung up your coat. So that the next one was warm.',face:'sad',side:'l',cam:'close',wait:1.4},
 {who:'ILO',t:'Sixty coats. Then the last man went to bed.',face:'calm',side:'l',wait:1},
 {who:'TEO',t:'"Tell the lookout."',face:'surprised',side:'l',cam:'close',mus:'off',wait:1.4},
 {who:'BRISA',t:'Nobody told the coats.',face:'sad',side:'l',cam:'close',wait:2.2}]},
/* ================================================================= 12-9 The Last Lookout */
{id:'sc_1209a',kind:'scene',when:'before 12-9',place:'topstars',bg:'topstars',light:'night',music:'tense',lines:[
 {who:'LOOKOUT',t:'LIGHTS IN THE DARK! SIXTY OF THEM! HOLD ON DOWN THERE!',face:'surprised',side:'r',snd:'lookout_calls',cam:'place',wait:1.6},
 {who:'BRISA',t:'Lookout! They are in! All of them are in!',face:'proud',side:'l'},
 {who:'LOOKOUT',t:'A SHIP! FOUR PEOPLE ON DECK! YOU ARE OFF YOUR COURSE!',face:'surprised',side:'r'},
 {who:'TEO',t:'Does it mean us? Are we a ship?',face:'surprised',side:'l'},
 {who:'ILO',t:'From up there we look like one. One in front, three behind.',face:'calm',side:'l'},
 {who:'OTTA',t:'It can see for forty miles. And it does not see its own feet.',face:'sad',side:'l',wait:.8},
 {who:'BRISA',t:'Then we do what a ship does. We follow its lamps, until it bends down to us.',face:'proud',side:'l',mus:'boss',wait:.8}]},
{id:'b_12_9_start',kind:'bubble',when:'in 12-9 a ship',sec:2.8,lines:[
 {who:'LOOKOUT',t:'LITTLE SHIP! FOLLOW MY LAMPS!',face:'surprised'}]},
{id:'b_12_9_lamp',kind:'bubble',when:'in 12-9 a lamp with a star',sec:2.4,lines:[
 {who:'ILO',t:'A lamp with a star! Turn to it!',face:'surprised'}]},
{id:'b_12_9_way',kind:'bubble',when:'in 12-9 this way',sec:2.2,lines:[
 {who:'LOOKOUT',t:'GOOD SHIP! THIS WAY! THIS WAY!',face:'happy'}]},
{id:'b_12_9_bends',kind:'bubble',when:'in 12-9 it bends to you',sec:2.2,lines:[
 {who:'BRISA',t:'It bends down to us. Now!',face:'proud'}]},
{id:'b_12_9_light',kind:'bubble',when:'in 12-9 the light looks for you',sec:2.4,lines:[
 {who:'TEO',t:'Its light looks for us. Out of the white!',face:'surprised'}]},
{id:'b_12_9_hands',kind:'bubble',when:'in 12-9 all hands aloft',sec:2.6,lines:[
 {who:'LOOKOUT',t:'ALL HANDS! THEY COME TOO FAST!',face:'hurt'}]},
{id:'b_12_9_coats',kind:'bubble',when:'in 12-9 coats come down',sec:2.8,lines:[
 {who:'OTTA',t:'The coats climb down! And there is nobody in them!',face:'surprised'}]},
{id:'b_12_9_more',kind:'bubble',when:'in 12-9 more coats',sec:2.6,lines:[
 {who:'OTTA',t:'More coats! I have never seen such angry washing.',face:'surprised'}]},
{id:'b_12_9_sway',kind:'bubble',when:'in 12-9 the masts sway',sec:2.4,lines:[
 {who:'BRISA',t:'The masts sway! Walk against it!',face:'surprised'}]},
{id:'b_12_9_sixty',kind:'bubble',when:'in 12-9 sixty lights',sec:3,lines:[
 {who:'LOOKOUT',t:'ANSWER ME! WHY DOES NOBODY EVER ANSWER?',face:'hurt'}]},
{id:'b_12_9_throws',kind:'bubble',when:'in 12-9 it throws its lamps',sec:3,lines:[
 {who:'ILO',t:'It throws its own lamps to them! It wants to show them the way!',face:'sad'}]},
{id:'b_12_9_five',kind:'bubble',when:'in 12-9 five lamps',sec:2.6,lines:[
 {who:'LOOKOUT',t:'WHAT A GOOD LITTLE SHIP! SHE LISTENS!',face:'happy'}]},
{id:'b_12_9_wrong',kind:'bubble',when:'in 12-9 wrong course',sec:2.2,lines:[
 {who:'LOOKOUT',t:'WRONG COURSE! ROCKS! ROCKS!',face:'hurt'}]},
{id:'b_12_9_wrong2',kind:'bubble',when:'in 12-9 wrong course again',sec:2.4,lines:[
 {who:'LOOKOUT',t:'DO YOU WANT TO SINK? THIS WAY!',face:'angry'}]},
{id:'b_12_9_lost',kind:'bubble',when:'in 12-9 lost',sec:2.8,lines:[
 {who:'LOOKOUT',t:'I HAVE LOST HER! LITTLE SHIP! COME BACK!',face:'hurt'}]},
{id:'sc_1209b',kind:'scene',when:'after 12-9',place:'topstars',bg:'topstars',light:'night',music:'sad',order:1,lines:[
 {who:'LOOKOUT',t:'Sixty lights. Every night. And they never answer.',face:'sad',side:'r',mus:'off',wait:1.6},
 {who:'BRISA',t:'Give me your longest glass.',face:'calm',side:'l',cam:'close',wait:1},
 {who:'BRISA',t:'Now we turn it around. Not far. Near. Look.',face:'calm',side:'l',cam:'close',snd:'spyglass',mus:'sad',wait:1.4},
 {who:'LOOKOUT',t:'I see a table. A lamp. A pot.',face:'surprised',side:'r',wait:1.4},
 {who:'LOOKOUT',t:'A small person. It jumps on a bed. It does not want to sleep.',face:'surprised',side:'r',wait:1.2},
 {who:'OTTA',t:'That is Suvi.',face:'happy',side:'l',cam:'close',wait:1.2},
 {who:'BRISA',t:'They are in. All sixty.',face:'calm',side:'l',cam:'close',wait:1.6},
 {who:'LOOKOUT',t:'They are... in? Since when?',face:'hurt',side:'r',wait:1.4},
 {who:'BRISA',t:'Since the first night. Somebody forgot to tell you.',face:'sad',side:'l',cam:'close',wait:2.2},
 {who:'LOOKOUT',t:'Then my watch is over.',face:'calm',side:'r',wait:1.4},
 {who:'BRISA',t:'Thank you for the watch. Go to bed.',face:'calm',side:'l',cam:'close',wait:1.8},
 {who:'ILO',t:'It sits down. One coat after the other.',face:'surprised',side:'l',cam:'place',snd:'coats_fold',wait:2.2},
 {who:'ILO',t:'The lamp in its chest goes out. Like the last light in a house.',face:'sad',side:'l',cam:'close',wait:2.4}]},
{id:'sc_1209c',kind:'scene',when:'after 12-9',place:'maindeck',bg:'maindeck',light:'night',music:'calm',order:2,lines:[
 {who:'MOIRA',t:'Did you hear that?',face:'surprised',side:'r'},
 {who:'SELMA',t:'I hear nothing.',face:'calm',side:'r',wait:.8},
 {who:'MOIRA',t:'Yes. That. The noise up there has stopped.',face:'surprised',side:'r',cam:'close',wait:1.4},
 {who:'SELMA',t:'For forty years I thought that it was the weather.',face:'sad',side:'r',cam:'close',wait:1.6},
 {who:'SUVI',t:'Somebody up there waved at me. With a hundred and twenty sleeves.',face:'happy',side:'r',do:'enters',wait:.8},
 {who:'SELMA',t:'Then wave back, child. And then: bed.',face:'happy',side:'r',wait:1.2},
 {who:'SUVI',t:'I am not tired.',face:'proud',side:'r',wait:1.2}]},
{id:'sc_1209d',kind:'scene',when:'after 12-9',place:'topstars',bg:'topstars',light:'morning',music:'calm',order:3,lines:[
 {who:'OTTA',t:'You told him to go to bed. And he went.',face:'calm',side:'l'},
 {who:'BRISA',t:'He was tired. He only did not know it.',face:'calm',side:'l',wait:1},
 {who:'OTTA',t:'When did you last sleep, love?',face:'sad',side:'l',cam:'close',wait:1},
 {who:'BRISA',t:'...',face:'sad',side:'l',cam:'close',wait:1.4},
 {who:'OTTA',t:'I will look at the fog for you. I can do that. It is only fog.',face:'calm',side:'l',cam:'close',wait:1},
 {who:'BRISA',t:'You are a cook.',face:'calm',side:'l',wait:.8},
 {who:'OTTA',t:'And you are asleep. You said that with your eyes closed.',face:'happy',side:'l',cam:'close',wait:1.6},
 {who:'TEO',t:'She snores. Captain Vantar snores!',face:'happy',side:'l',wait:1},
 {who:'ILO',t:'That is not her. Listen.',face:'surprised',side:'l',cam:'close',mus:'off',wait:1.2},
 {who:'ILO',t:'It comes from the reef. One note. It does not stop.',face:'surprised',side:'l',cam:'place',snd:'one_note',wait:2.4},
 {who:'OTTA',t:'Then it can wait until she wakes up.',face:'calm',side:'l',cam:'close',wait:2.4}]}],
tips:{'12-1':'A topman is too tall for near attacks. It bends down when it throws. Tap it at that moment.',
'12-2':'Between two slips, go back to the middle of the ship. Then no wheel is far away.',
'12-3':'The wheel must hit the wall behind you. Stand in the ring at the end of its line, and walk to the side late.',
'12-4':'The green arrows show the high side. Stay there, and run the last part without a stop.',
'12-5':'A sail turns the next sail with it. Begin with the first sail that points the wrong way.',
'12-6':'Turn your front to the mast when it bows. Then take your finger away until its lamps are back.',
'12-7':'A thin line shows who belongs to whom. When one of a pair falls, tap the other one at once.',
'12-8':'The shadow of a mast hides you. Wait there until the white beam has passed.',
'12-9':'Turn your front to the lamp with the star. The Lookout bends down, and then your attacks are strong.'},
home:[
 {who:'BRISA',if:{done:'12-3',not_done:'12-9'},face:'surprised',t:'They both said "left". I was there. I have witnesses.'},
 {who:'BRISA',if:{done:'12-9'},face:'surprised',t:'I slept for eleven hours. Nothing fell down. I find that almost rude.'},
 {who:'TEO',if:{done:'12-2'},face:'happy',t:'Two wheels, one rudder. I have drawn it. Otta put the drawing on the wall. As a warning.'},
 {who:'TEO',if:{done:'12-5'},face:'proud',t:'Three turns. I only want to mention it once a day.'},
 {who:'OTTA',if:{done:'12-6'},face:'happy',t:'Silas was here. He washed everything. Also the clean things. Also my hat.'},
 {who:'OTTA',if:{done:'12-9'},face:'calm',t:'I looked at the fog for a whole night. It did nothing. I did nothing. We understood each other.'},
 {who:'ILO',if:{done:'12-4'},face:'happy',t:'A wooden ram walks in front of me when I carry letters. Now I am early. Everywhere.'},
 {who:'ILO',if:{done:'12-7'},face:'sad',t:'I still have their chalk. I do not like the number forty-one any more.'},
 {who:'NIM',if:{done:'12-8'},face:'surprised',t:'Real stars! And you went there on foot! Without me!'},
 {who:'PIP',if:{done:'12-9'},face:'surprised',t:'Somebody waved at the harbour last night. It had a lot of arms.'}],
journal:[
 {stage:'12-1',who:'EZRA',t:'Seen from my end: four guests on the Easy Masts. One of them complained about her knees. In writing.'},
 {stage:'12-2',who:'MAUD',t:'Seen from my end: the guests held both wheels. Mine was straighter.'},
 {stage:'12-3',who:'EZRA',t:'Today we went left. Both of us.'},
 {stage:'12-4',who:'MAUD',t:'A ram overtook us. It waited. Then it overtook us again. Ezra waved.'},
 {stage:'12-5',who:'EZRA',t:'There is a light in the cabin up there. Maud says that it is the moon. The moon has no curtains.'},
 {stage:'12-6',who:'MAUD',t:'The funeral is over. The dead man came himself. He brought clean cups.'},
 {stage:'12-7',who:'EZRA',t:'Somebody wrote a number on the Luck. We washed it off. Together. We did not talk about it.'},
 {stage:'12-8',who:'MAUD',t:'The weather above us is very loud tonight. It says "ship ahoy".'},
 {stage:'12-9',who:'EZRA',t:'It is quiet up there. Now neither of us can sleep. We sit at the table, and we listen.'}]};
/* all chapters in one book */
(function(){var a=window.CH1,b=window.CH12,k;if(!a||a.with12)return;a.with12=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var T=window.HZAPP&&window.HZAPP.tips,q;if(!T){if(++n>600)clearInterval(t);return}clearInterval(t);for(q in b.tips)if(!T[q])T[q]=b.tips[q]},200)}})();
