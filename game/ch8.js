/* The story of chapter 8, "Terrace Road", the third of world 2 (rain steps, terraces and farms below the Stacks). Same format as ch1.js (all fields: help in ch1.js). Load it AFTER ch1.js to ch7.js: the last lines join it to window.CH1.
   New people: OLWEN (66, the farm behind the waterfall), LUBIN (12, her grandson, story child). Only voices, cut from the figure of the fight: MEASURE, TOLLKEEPER. PIERS comes back twice with an order that is too late.
   Teo is his picture on the phone ("This is a recording. Mostly."). In the last scene it is really him. The word of the chapter is "enough": the gate, the rain glass and the umbrellas all help far too much, because nobody told them that it was enough. Brisa learns that she talks to a recording when nobody listens.
   Planted here for later: Olwen's empty chair and the roof hook without a name (her own quest), Lubin's book with the first zero (chapter 20), Piers who tells a hint by not telling it (chapters 9 to 23), the money box (the road or a doctor's room).
   Nobody says that Isaura could live (rule until 15-9). */
window.CH8={version:1,chapter:'c08',title:'Terrace Road',
names:{OLWEN:'Olwen Purley',LUBIN:'Lubin Purley',MEASURE:'Full Measure',TOLLKEEPER:'The Tollkeeper'},
scenes:[
/* ================================================================= 8-1 Lost Property */
{id:'sc_801a',kind:'scene',when:'before 8-1',place:'rainfoot',bg:'rainfoot',light:'day',music:'calm',order:1,lines:[
 {who:'ILO',t:'Three thousand steps. I have counted them twice. There was a goat, and I had to start again.',face:'calm',side:'r'},
 {who:'TEO',t:'Good news. I am waterproof. Bad news. The phone is not.',face:'happy',side:'l',snd:'phone',wait:.6},
 {who:'OTTA',t:'Under the lid with you.',face:'calm',side:'r'},
 {who:'TEO',t:'It is dark in here. It smells of onions. I give this place five stars.',face:'happy',side:'l'},
 {who:'BRISA',t:'How long, Ilo?',face:'calm',side:'l'},
 {who:'ILO',t:'Two days. One, if nobody talks.',face:'calm',side:'r'},
 {who:'OTTA',t:'Two days, then.',face:'happy',side:'r'},
 {who:'PIERS',t:'Captain Vantar. An order. Sign here, please.',face:'calm',side:'r',do:'enters'},
 {who:'BRISA',t:'What does it say?',face:'calm',side:'l'},
 {who:'PIERS',t:'That you must stop.',face:'calm',side:'r'},
 {who:'BRISA',t:'And if I do not sign?',face:'angry',side:'l'},
 {who:'PIERS',t:'Then I must come back tomorrow. It is a lot of steps.',face:'sad',side:'r'},
 {who:'BRISA',t:'Give me the pen.',face:'calm',side:'l',snd:'pen',wait:.7},
 {who:'PIERS',t:'Thank you. You have now been stopped. Good morning.',face:'proud',side:'r',do:'leaves'},
 {who:'ILO',t:'He is very good at his job.',face:'calm',side:'r'},
 {who:'OTTA',t:'He forgot his umbrella.',face:'surprised',side:'r'}]},
{id:'sc_801b',kind:'scene',when:'before 8-1',place:'rainfoot',bg:'rainfoot',light:'day',music:'tense',order:2,lines:[
 {who:'OTTA',t:'Look there. Hundreds of umbrellas. And nobody under them.',face:'surprised',side:'r'},
 {who:'ILO',t:'Lost property. To get one back, you need a form. So people buy a new one.',face:'calm',side:'r'},
 {who:'ILO',t:'Four thousand of them stood in a cellar and listened to the rain. For sixty years.',face:'sad',side:'r'},
 {who:'ILO',t:'Then they went out to find somebody to keep dry.',face:'calm',side:'r'},
 {who:'BRISA',t:'That sounds kind.',face:'surprised',side:'l'},
 {who:'ILO',t:'It is kind. But they hold on very hard, and they do not ask first.',face:'calm',side:'r'},
 {who:'TEO',t:'One of them sits on the post box. The box cannot open its mouth any more.',face:'happy',side:'l'},
 {who:'BRISA',t:'From the front they are a wall. Then we go round them.',face:'proud',side:'l'}]},
{id:'b_8_1_start',kind:'bubble',when:'in 8-1 start',sec:2.8,lines:[
 {who:'ILO',t:'In front there is cloth. Behind the cloth there are only thin ribs.',face:'calm'}]},
{id:'b_8_1_behind',kind:'bubble',when:'in 8-1 from behind',sec:2,lines:[
 {who:'BRISA',t:'From behind! That hurts it!',face:'proud'}]},
{id:'b_8_1_tings',kind:'bubble',when:'in 8-1 it stops everything',sec:2.4,lines:[
 {who:'OTTA',t:'Nothing goes through that cloth. Walk around it, loves!',face:'surprised'}]},
{id:'b_8_1_shut',kind:'bubble',when:'in 8-1 it stands closed',sec:2.2,lines:[
 {who:'BRISA',t:'It is closed! Now!',face:'proud'}]},
{id:'b_8_1_first',kind:'bubble',when:'in 8-1 first closed',sec:2.2,lines:[
 {who:'TEO',t:'Closed, wet and very surprised.',face:'happy'}]},
{id:'b_8_1_pours',kind:'bubble',when:'in 8-1 it pours',sec:2.6,lines:[
 {who:'OTTA',t:'Now it pours! Look, they all run under the umbrellas!',face:'surprised'}]},
{id:'b_8_1_hide',kind:'bubble',when:'in 8-1 they hide',sec:2.4,lines:[
 {who:'ILO',t:'Under the cloth we do not hit them well. The umbrella first!',face:'calm'}]},
{id:'b_8_1_wet',kind:'bubble',when:'in 8-1 they stand in the rain',sec:2.2,lines:[
 {who:'BRISA',t:'Now they stand in the rain. Go!',face:'proud'}]},
{id:'b_8_1_four',kind:'bubble',when:'in 8-1 four closed',sec:2.4,lines:[
 {who:'OTTA',t:'Four umbrellas. We could open a shop.',face:'happy'}]},
{id:'b_8_1_quiet',kind:'bubble',when:'in 8-1 quiet',sec:3,lines:[
 {who:'OTTA',t:'An umbrella stand. Nearly empty. It looks like a table when the children have moved out.',face:'sad'}]},
{id:'b_8_1_lost',kind:'bubble',when:'in 8-1 lost',sec:2.4,lines:[
 {who:'TEO',t:'We go back. With style. And wet socks.',face:'sad'}]},
{id:'sc_801c',kind:'scene',when:'after 8-1',place:'rainfoot',bg:'rainfoot',light:'day',music:'calm',lines:[
 {who:'OTTA',t:'This one is new. There is a name in it. P. Lovatt. Very small.',face:'surprised',side:'r'},
 {who:'BRISA',t:'It did not fight. It only stood there and waited.',face:'calm',side:'l'},
 {who:'ILO',t:'He has had it for seven years. He says that it has never been late, either.',face:'calm',side:'r'},
 {who:'BRISA',t:'He climbs all these steps with an order that says "stop".',face:'surprised',side:'l'},
 {who:'OTTA',t:'And he always arrives when we are already past. What a strange accident, love.',face:'happy',side:'r'},
 {who:'ILO',t:'Piers does not have accidents.',face:'calm',side:'r',wait:.6},
 {who:'ILO',t:'...',face:'surprised',side:'r',cam:'close',wait:.9},
 {who:'ILO',t:'I will carry it for him. We will see him again.',face:'happy',side:'r'}]},

/* ================================================================= 8-2 Uphill Water */
{id:'sc_802a',kind:'scene',when:'before 8-2',place:'rainsteps',bg:'rainsteps',light:'day',music:'tense',lines:[
 {who:'BRISA',t:'All the rain of this hill takes the stairs.',face:'surprised',side:'l'},
 {who:'ILO',t:'The drain up there is broken. I reported it in spring.',face:'calm',side:'r'},
 {who:'OTTA',t:'And?',face:'calm',side:'r'},
 {who:'ILO',t:'The form got wet.',face:'sad',side:'r',wait:.6},
 {who:'TEO',t:'Step one thousand and six. My feet are only light. They still complain.',face:'sad',side:'l'},
 {who:'BRISA',t:'Listen. It comes in waves.',face:'surprised',side:'l',snd:'water_far',wait:.8},
 {who:'BRISA',t:'My sister taught me that one. Never show a wave your side.',face:'calm',side:'l'},
 {who:'BRISA',t:'You bow to it. Then it goes past you, left and right.',face:'proud',side:'l'},
 {who:'OTTA',t:'You smiled just now.',face:'happy',side:'r'},
 {who:'BRISA',t:'I did not.',face:'angry',side:'l'},
 {who:'TEO',t:'This is a recording. She did.',face:'happy',side:'l'}]},
{id:'b_8_2_start',kind:'bubble',when:'in 8-2 start',sec:2.8,lines:[
 {who:'BRISA',t:'When the water comes, turn the front uphill. Like a ship!',face:'calm'}]},
{id:'b_8_2_comes',kind:'bubble',when:'in 8-2 water comes',sec:2,lines:[
 {who:'ILO',t:'Water! From above!',face:'surprised'}]},
{id:'b_8_2_cut',kind:'bubble',when:'in 8-2 they cut the water',sec:2.4,lines:[
 {who:'BRISA',t:'Left and right! Did you see that? Like a bow!',face:'happy'}]},
{id:'b_8_2_slide',kind:'bubble',when:'in 8-2 they slide',sec:2.4,lines:[
 {who:'OTTA',t:'Ten steps down again! Hold my apron, somebody!',face:'surprised'}]},
{id:'b_8_2_them',kind:'bubble',when:'in 8-2 the water takes them too',sec:2.2,lines:[
 {who:'TEO',t:'It takes them, too. The water has no friends.',face:'happy'}]},
{id:'b_8_2_drinks',kind:'bubble',when:'in 8-2 it drinks it',sec:2.4,lines:[
 {who:'ILO',t:'The pipe has drunk. Now it is dizzy. Quick!',face:'calm'}]},
{id:'b_8_2_jet',kind:'bubble',when:'in 8-2 washed back',sec:2.2,lines:[
 {who:'BRISA',t:'It washed us back! Meet it when the star shines!',face:'angry'}]},
{id:'b_8_2_to',kind:'bubble',when:'in 8-2 to the drain',sec:2.4,lines:[
 {who:'ILO',t:'There is the drain! Up there, on the wall!',face:'surprised'}]},
{id:'b_8_2_drain',kind:'bubble',when:'in 8-2 the drain',sec:2.8,lines:[
 {who:'OTTA',t:'One good kick. Hear that? Now it goes where it should.',face:'proud'}]},
{id:'b_8_2_quiet',kind:'bubble',when:'in 8-2 quiet',sec:3,lines:[
 {who:'ILO',t:'I eat my bread here. Every week. The bench knows me.',face:'calm'}]},
{id:'b_8_2_lost',kind:'bubble',when:'in 8-2 lost',sec:2.4,lines:[
 {who:'TEO',t:'Down is the fast way. We have now tested that.',face:'sad'}]},
{id:'sc_802b',kind:'scene',when:'after 8-2',place:'rainsteps',bg:'rainsteps',light:'day',music:'calm',lines:[
 {who:'OTTA',t:'Good rain. At home we would drink it.',face:'happy',side:'r'},
 {who:'ILO',t:'I carried a door up here once. Nobody told me why.',face:'calm',side:'r'},
 {who:'OTTA',t:'And what did you do with it?',face:'surprised',side:'r'},
 {who:'ILO',t:'I put it down at the top. They said thank you. A week later I carried it down again.',face:'calm',side:'r'},
 {who:'BRISA',t:'That is very funny, Ilo.',face:'happy',side:'l'},
 {who:'ILO',t:'Is it?',face:'surprised',side:'r',wait:.7},
 {who:'BRISA',t:'Teo? Did you hear that? The one with the door?',face:'happy',side:'l'},
 {who:'TEO',t:'You have no new messages.',face:'calm',side:'l',snd:'phone',wait:.9},
 {who:'BRISA',t:'...',face:'sad',side:'l',cam:'close',wait:1},
 {who:'OTTA',t:'Come, love. It is not far now. Only two thousand.',face:'calm',side:'r'}]},

/* ================================================================= 8-3 The Parade */
{id:'sc_803a',kind:'scene',when:'before 8-3',place:'flagterrace',bg:'flagterrace',light:'day',music:'tense',lines:[
 {who:'OTTA',t:'White lines. Holes for flags. Who has a party up here?',face:'surprised',side:'r'},
 {who:'ILO',t:'Nobody. Fifty years ago there was nearly a parade.',face:'calm',side:'r'},
 {who:'ILO',t:'They ordered the largest umbrella of the isle for it. Twelve people can walk under it. With music.',face:'calm',side:'r'},
 {who:'BRISA',t:'And then?',face:'calm',side:'l'},
 {who:'ILO',t:'Then they called it off. Because of rain.',face:'sad',side:'r',wait:.6},
 {who:'TEO',t:'They put an umbrella into a shed. Because of rain.',face:'surprised',side:'l'},
 {who:'ILO',t:'It has thought about that every day since then.',face:'calm',side:'r'},
 {who:'OTTA',t:'Sh. Do you hear it? One, two. One, two, hop.',face:'surprised',side:'r',snd:'canopy_far',wait:1.4},
 {who:'BRISA',t:'It marches. All alone.',face:'sad',side:'l'}]},
{id:'b_8_3_parade',kind:'bubble',when:'in 8-3 parade',sec:2.6,lines:[
 {who:'ILO',t:'It never leaves the white line. Not even to hit you.',face:'calm'}]},
{id:'b_8_3_count',kind:'bubble',when:'in 8-3 count the steps',sec:2.6,lines:[
 {who:'TEO',t:'One, two. One, two, hop. I could dance to this. If I had feet.',face:'happy'}]},
{id:'b_8_3_dry',kind:'bubble',when:'in 8-3 dry under it',sec:2.6,lines:[
 {who:'OTTA',t:'It is dry under here. And warm! Stay close and walk with it!',face:'happy'}]},
{id:'b_8_3_fringe',kind:'bubble',when:'in 8-3 fringe',sec:2.2,lines:[
 {who:'BRISA',t:'The gold fringe spins! Out of the ring!',face:'angry'}]},
{id:'b_8_3_20',kind:'bubble',when:'in 8-3 20 steps',sec:2.2,lines:[
 {who:'ILO',t:'Twenty steps. I count everything. I cannot help it.',face:'calm'}]},
{id:'b_8_3_40',kind:'bubble',when:'in 8-3 40 steps',sec:2.6,lines:[
 {who:'TEO',t:'Forty! From here on, this is officially a parade.',face:'proud'}]},
{id:'b_8_3_bow',kind:'bubble',when:'in 8-3 it bows',sec:2,lines:[
 {who:'BRISA',t:'It bows! That is our moment!',face:'proud'}]},
{id:'b_8_3_waits',kind:'bubble',when:'in 8-3 it waits for applause',sec:2.6,lines:[
 {who:'OTTA',t:'It stays down there. I think that it waits for the clapping.',face:'sad'}]},
{id:'b_8_3_finale',kind:'bubble',when:'in 8-3 finale',sec:2.4,lines:[
 {who:'TEO',t:'It opens up even wider! Every parade needs a big finish!',face:'surprised'}]},
{id:'b_8_3_needles',kind:'bubble',when:'in 8-3 needles',sec:2.2,lines:[
 {who:'ILO',t:'Needles of rain! In the middle it stays dry!',face:'surprised'}]},
{id:'b_8_3_quiet',kind:'bubble',when:'in 8-3 quiet',sec:3,lines:[
 {who:'OTTA',t:'Rows of benches. On each seat there is a small sign. "Reserved."',face:'sad'}]},
{id:'b_8_3_lost',kind:'bubble',when:'in 8-3 lost',sec:2.4,lines:[
 {who:'OTTA',t:'It marches on without us. Head up. We walk faster now.',face:'calm'}]},
{id:'sc_803b',kind:'scene',when:'after 8-3',place:'flagterrace',bg:'flagterrace',light:'day',music:'calm',lines:[
 {who:'OTTA',t:'It bows. Stand up straight, loves. That is for us.',face:'happy',side:'r'},
 {who:'TEO',t:'I have a sound for this. One moment.',face:'proud',side:'l',snd:'phone_cheer',wait:2.2},
 {who:'TEO',t:'That was a boat race. But it does not need to know that.',face:'happy',side:'l'},
 {who:'ILO',t:'It bows again. It does not want to stop.',face:'surprised',side:'r'},
 {who:'BRISA',t:'It had its parade. Twelve people fit under it, and we were four.',face:'happy',side:'l'},
 {who:'OTTA',t:'Four?',face:'calm',side:'r',wait:.6},
 {who:'OTTA',t:'You held the phone under the cloth the whole way. So that he stays dry.',face:'calm',side:'r'},
 {who:'BRISA',t:'...',face:'surprised',side:'l',cam:'close',wait:.9},
 {who:'BRISA',t:'Four. I counted him, too. I did not notice.',face:'sad',side:'l',cam:'close'}]},

/* ================================================================= 8-4 Goats First */
{id:'sc_804a',kind:'scene',when:'before 8-4',place:'beanfield',bg:'beanfield',light:'day',music:'calm',lines:[
 {who:'LUBIN',t:'Stop! Not you. The goats.',face:'surprised',side:'r',do:'enters',snd:'goat_bleat',wait:.7},
 {who:'LUBIN',t:'You may not walk in front of Doris. She does not like that.',face:'calm',side:'r'},
 {who:'BRISA',t:'Which one is Doris?',face:'surprised',side:'l'},
 {who:'LUBIN',t:'The one that stands on your foot.',face:'calm',side:'r'},
 {who:'OTTA',t:'Are you all alone out here, love?',face:'sad',side:'l'},
 {who:'LUBIN',t:'No. I have six goats. And a notebook.',face:'happy',side:'r'},
 {who:'LUBIN',t:'It has rained for nine years. But only on our terraces. I wrote it all down.',face:'calm',side:'r'},
 {who:'ILO',t:'What did the weather office say to that?',face:'calm',side:'l'},
 {who:'LUBIN',t:'That I am a boy with goats.',face:'sad',side:'r',wait:.6},
 {who:'BRISA',t:'That is true. And what else are you?',face:'calm',side:'l'},
 {who:'LUBIN',t:'Wet.',face:'surprised',side:'r',wait:.7},
 {who:'LUBIN',t:'They want to go home. But there is paper on the road now. With legs. It scares them.',face:'sad',side:'r'},
 {who:'TEO',t:'What do goats eat?',face:'calm',side:'l'},
 {who:'LUBIN',t:'Paper.',face:'happy',side:'r'},
 {who:'OTTA',t:'Then I am sorry for the paper, loves.',face:'happy',side:'l'}]},
{id:'b_8_4_start',kind:'bubble',when:'in 8-4 start',sec:3,lines:[
 {who:'LUBIN',t:'They walk where they want. You only keep the road free. That is my trick, too.',face:'calm'}]},
{id:'b_8_4_after',kind:'bubble',when:'in 8-4 after a goat',sec:2.2,lines:[
 {who:'LUBIN',t:'That one wants to hit a goat! Stop it!',face:'surprised'}]},
{id:'b_8_4_hit',kind:'bubble',when:'in 8-4 goat hit',sec:2.2,lines:[
 {who:'LUBIN',t:'Hey! That is Mister Grey!',face:'hurt'}]},
{id:'b_8_4_saved',kind:'bubble',when:'in 8-4 goat saved',sec:2,lines:[
 {who:'BRISA',t:'Not today. And not a goat.',face:'proud'}]},
{id:'b_8_4_l1',kind:'bubble',when:'in 8-4 goat lost 1',sec:2.6,lines:[
 {who:'LUBIN',t:'She ran away! She will hide behind the wall and be angry with me.',face:'sad'}]},
{id:'b_8_4_l2',kind:'bubble',when:'in 8-4 goat lost 2',sec:2.4,lines:[
 {who:'LUBIN',t:'Two! We must not lose one more, or they all run!',face:'hurt'}]},
{id:'b_8_4_l3',kind:'bubble',when:'in 8-4 goat lost 3',sec:2.4,lines:[
 {who:'LUBIN',t:'Now they all run. In six directions. They are good at that.',face:'sad'}]},
{id:'b_8_4_eats',kind:'bubble',when:'in 8-4 it eats paper',sec:2.4,lines:[
 {who:'TEO',t:'The goat eats the enemy. I have never seen that. I like it.',face:'surprised'}]},
{id:'b_8_4_three',kind:'bubble',when:'in 8-4 three eaten',sec:2.4,lines:[
 {who:'OTTA',t:'Three! I want to hire that goat.',face:'happy'}]},
{id:'b_8_4_farm',kind:'bubble',when:'in 8-4 to the farm',sec:2.4,lines:[
 {who:'LUBIN',t:'The gate is open! Home! Everybody home!',face:'happy'}]},
{id:'b_8_4_first',kind:'bubble',when:'in 8-4 first goat home',sec:2.2,lines:[
 {who:'LUBIN',t:'Doris first. Always Doris first.',face:'calm'}]},
{id:'b_8_4_home',kind:'bubble',when:'in 8-4 goats home',sec:2.4,lines:[
 {who:'OTTA',t:'All in. The others will come when they smell the hay.',face:'calm'}]},
{id:'b_8_4_six',kind:'bubble',when:'in 8-4 six goats',sec:2.6,lines:[
 {who:'LUBIN',t:'Six! I count again. Six! That has never happened!',face:'proud'}]},
{id:'b_8_4_quiet',kind:'bubble',when:'in 8-4 quiet',sec:3,lines:[
 {who:'ILO',t:'A cheese on a stone. And a note. "Take one. I see you."',face:'surprised'}]},
{id:'b_8_4_lost',kind:'bubble',when:'in 8-4 lost',sec:2.6,lines:[
 {who:'LUBIN',t:'It is not your fault. Goats decide for themselves. We start again.',face:'sad'}]},
{id:'sc_804b',kind:'scene',when:'after 8-4',place:'beanfield',bg:'beanfield',light:'gold',music:'calm',lines:[
 {who:'LUBIN',t:'Doris. Pearl. Mister Grey. Stairs. The other Doris.',face:'happy',side:'r'},
 {who:'OTTA',t:'And that one? What is she called?',face:'happy',side:'l'},
 {who:'LUBIN',t:'I do not know yet. I wait until I know her better.',face:'calm',side:'r'},
 {who:'TEO',t:'She ate a parcel. With the string. I feel that I know her now.',face:'happy',side:'l'},
 {who:'LUBIN',t:'My grandmother has the lamp on. That means: come in, there is soup.',face:'happy',side:'r'},
 {who:'BRISA',t:'Where is the house? I only see water.',face:'surprised',side:'l'},
 {who:'LUBIN',t:'Behind it. The goats go under. There is a goat hole.',face:'calm',side:'r'},
 {who:'LUBIN',t:'You are too big for the goat hole. Sorry.',face:'sad',side:'r',do:'leaves'}]},

/* ================================================================= 8-5 The Farm Behind the Water */
{id:'sc_805a',kind:'scene',when:'before 8-5',place:'waterfarm',bg:'waterfarm',light:'gold',music:'calm',lines:[
 {who:'OTTA',t:'A lamp behind a waterfall. Somebody up here has a soft heart, loves.',face:'happy',side:'r'},
 {who:'ILO',t:'She hangs it there every evening. So that the road can find itself in the dark.',face:'calm',side:'r'},
 {who:'BRISA',t:'You know her?',face:'surprised',side:'l'},
 {who:'ILO',t:'I put the post on this stone. For seven years. I never saw who takes it.',face:'sad',side:'r'},
 {who:'BRISA',t:'Two water gates. One sends the water to the left. One sends it to the right.',face:'calm',side:'l'},
 {who:'ILO',t:'The cranks are very old. And something in the grass does not want us to turn them.',face:'surprised',side:'r'},
 {who:'TEO',t:'"Moisture detected." My screen is a genius.',face:'happy',side:'l',snd:'phone',wait:.5},
 {who:'BRISA',t:'Six turns. Then we eat.',face:'proud',side:'l'}]},
{id:'b_8_5_two',kind:'bubble',when:'in 8-5 two gates',sec:2.8,lines:[
 {who:'BRISA',t:'Stand still at a crank until it turns. Then the next one!',face:'calm'}]},
{id:'b_8_5_fill',kind:'bubble',when:'in 8-5 it must fill',sec:2.4,lines:[
 {who:'ILO',t:'This one must fill up first. Try the other one!',face:'calm'}]},
{id:'b_8_5_turn',kind:'bubble',when:'in 8-5 turn the cranks',sec:2.6,lines:[
 {who:'OTTA',t:'Nobody left to hit. Then we can work. To the crank!',face:'calm'}]},
{id:'b_8_5_g1',kind:'bubble',when:'in 8-5 gate 1',sec:2.2,lines:[
 {who:'OTTA',t:'There it goes! The whole pond!',face:'surprised'}]},
{id:'b_8_5_wash',kind:'bubble',when:'in 8-5 first one washed',sec:2.4,lines:[
 {who:'TEO',t:'It has washed him off the terrace! Goodbye! Write to us!',face:'happy'}]},
{id:'b_8_5_washed',kind:'bubble',when:'in 8-5 washed',sec:2.2,lines:[
 {who:'BRISA',t:'Stand between the water and them. No. The other way round!',face:'surprised'}]},
{id:'b_8_5_g3',kind:'bubble',when:'in 8-5 gate 3',sec:2.2,lines:[
 {who:'ILO',t:'Half of it. The waterfall gets thinner!',face:'happy'}]},
{id:'b_8_5_g5',kind:'bubble',when:'in 8-5 gate 5',sec:2,lines:[
 {who:'BRISA',t:'One more turn!',face:'proud'}]},
{id:'b_8_5_eight',kind:'bubble',when:'in 8-5 eight washed',sec:2.4,lines:[
 {who:'OTTA',t:'Eight. This is the cleanest terrace of the whole isle.',face:'happy'}]},
{id:'b_8_5_g6',kind:'bubble',when:'in 8-5 gate 6',sec:2.6,lines:[
 {who:'ILO',t:'It opens! Like a curtain!',face:'surprised'}]},
{id:'b_8_5_behind',kind:'bubble',when:'in 8-5 behind the water',sec:2.6,lines:[
 {who:'OTTA',t:'I smell thyme. Somebody can cook in there.',face:'happy'}]},
{id:'b_8_5_lost',kind:'bubble',when:'in 8-5 lost',sec:2.4,lines:[
 {who:'TEO',t:'Washed, but not clean. Once more.',face:'sad'}]},
{id:'sc_805b',kind:'scene',when:'after 8-5',place:'farmkitchen',bg:'farmkitchen',light:'night',music:'calm',order:1,lines:[
 {who:'OLWEN',t:'You look like bad weather. Come in. Not you, Doris.',face:'calm',side:'r',do:'enters',snd:'goat_bleat',wait:.6},
 {who:'OLWEN',t:'Sit. Eat. Names later, if at all.',face:'calm',side:'r'},
 {who:'OTTA',t:'There is thyme in this. And something else.',face:'surprised',side:'l'},
 {who:'OLWEN',t:'There is. And I will not tell you what.',face:'proud',side:'r'},
 {who:'OTTA',t:'I like her.',face:'happy',side:'l',wait:.6},
 {who:'BRISA',t:'The roof drips on that chair. Shall I move it?',face:'calm',side:'l',snd:'drip',wait:.8},
 {who:'OLWEN',t:'No.',face:'angry',side:'r',wait:.9},
 {who:'LUBIN',t:'That is my grandfather’s chair. Nobody moves it.',face:'sad',side:'r'},
 {who:'ILO',t:'You have a new roof hook. I carried that one up here in spring. There was no name on it.',face:'calm',side:'l'},
 {who:'ILO',t:'And one the year before. One each spring.',face:'calm',side:'l'},
 {who:'OLWEN',t:'...',face:'surprised',side:'r',cam:'close',wait:1.1},
 {who:'OLWEN',t:'Eat your soup, boy.',face:'sad',side:'r'}]},
{id:'sc_805c',kind:'scene',when:'after 8-5',place:'farmloft',bg:'farmloft',light:'night',music:'sad',order:2,lines:[
 {who:'BRISA',t:'Teo. Are you awake?',face:'calm',side:'r',snd:'drip',wait:.9},
 {who:'TEO',t:'Hi! This is a recording. Mostly.',face:'happy',side:'l',snd:'phone',wait:.5},
 {who:'BRISA',t:'Your bowl is still on the ship. Nim lets nobody touch it.',face:'calm',side:'r'},
 {who:'TEO',t:'To hear a message again, say "again".',face:'calm',side:'l'},
 {who:'BRISA',t:'I let you walk down those stairs.',face:'sad',side:'r',cam:'close',wait:.9},
 {who:'TEO',t:'Ina? It is me. I am fine. I will be late.',face:'calm',side:'l',snd:'phone',wait:.6},
 {who:'TEO',t:'Do not wait with dinner. Eat something. Please.',face:'sad',side:'l'},
 {who:'BRISA',t:'...',face:'surprised',side:'r',cam:'close',wait:1.1},
 {who:'TEO',t:'Wrong recording. Sorry.',face:'calm',side:'l',wait:.7},
 {who:'BRISA',t:'Again.',face:'sad',side:'r',cam:'close',wait:.8},
 {who:'TEO',t:'Ina? It is me. I am fine. I will be late.',face:'calm',side:'l',wait:1.2}]},
{id:'sc_805d',kind:'scene',when:'after 8-5',place:'farmkitchen',bg:'farmkitchen',light:'morning',music:'calm',order:3,lines:[
 {who:'OTTA',t:'You talked in the night, love.',face:'calm',side:'r'},
 {who:'BRISA',t:'With nobody.',face:'sad',side:'l'},
 {who:'OTTA',t:'I know. I talk to my kettle. It listens better than my husband did.',face:'happy',side:'r'},
 {who:'BRISA',t:'Does it answer?',face:'surprised',side:'l'},
 {who:'OTTA',t:'It whistles. That is more than I ever got from him.',face:'happy',side:'r'},
 {who:'BRISA',t:'He says the same words every time. And I ask for them again. That is stupid.',face:'sad',side:'l',cam:'close'},
 {who:'OTTA',t:'No. You keep a pot warm. That is all.',face:'calm',side:'r',wait:.8},
 {who:'BRISA',t:'...',face:'calm',side:'l',wait:.8},
 {who:'BRISA',t:'Is there more of that soup?',face:'happy',side:'l'}]},

/* ================================================================= 8-6 Forty Fingers of Rain */
{id:'sc_806a',kind:'scene',when:'before 8-6',place:'weatherterrace',bg:'weatherterrace',light:'gold',music:'tense',lines:[
 {who:'LUBIN',t:'Here it rains. Here it does not. Here it rains.',face:'happy',side:'r'},
 {who:'BRISA',t:'There is no cloud at all.',face:'surprised',side:'l'},
 {who:'LUBIN',t:'That is what I wrote. For six years. Nobody read it.',face:'sad',side:'r'},
 {who:'ILO',t:'I read it. Last night. Page forty has a very good picture of a cloud.',face:'proud',side:'l'},
 {who:'LUBIN',t:'That is a goat.',face:'surprised',side:'r',wait:.6},
 {who:'MEASURE',t:'THIRTY-ONE. THIRTY-TWO.',face:'calm',side:'r',cam:'place',wait:.6},
 {who:'LUBIN',t:'The rain glass of the weather office. They told it: a good day has forty fingers of rain.',face:'calm',side:'r'},
 {who:'LUBIN',t:'Then the clerk did not come any more. And some days were dry.',face:'calm',side:'r'},
 {who:'OTTA',t:'And it had nothing to say. Poor thing.',face:'sad',side:'l'},
 {who:'LUBIN',t:'So it learned to make the rain itself.',face:'calm',side:'r'},
 {who:'BRISA',t:'For nine years. Because it was afraid that it is broken.',face:'sad',side:'l'},
 {who:'TEO',t:'Twenty-six percent. I count, too. But nobody calls that a good day.',face:'sad',side:'l'}]},
{id:'b_8_6_measure',kind:'bubble',when:'in 8-6 measure',sec:2.8,lines:[
 {who:'MEASURE',t:'GOOD EVENING. I MEASURE.',face:'calm'},{who:'ILO',t:'Look at the line in the glass. At forty it gets dangerous.',face:'calm'}]},
{id:'b_8_6_30',kind:'bubble',when:'in 8-6 thirty',sec:2.4,lines:[
 {who:'BRISA',t:'Over thirty! Get ready to walk behind it!',face:'surprised'}]},
{id:'b_8_6_kneel',kind:'bubble',when:'in 8-6 it kneels',sec:2.2,lines:[
 {who:'OTTA',t:'It kneels down! Behind it, loves, quickly!',face:'surprised'}]},
{id:'b_8_6_behind',kind:'bubble',when:'in 8-6 behind it',sec:2.4,lines:[
 {who:'TEO',t:'All the water that way. And we are this way. Perfect.',face:'happy'}]},
{id:'b_8_6_again',kind:'bubble',when:'in 8-6 behind it again',sec:2.2,lines:[
 {who:'BRISA',t:'And again! It never looks back.',face:'proud'}]},
{id:'b_8_6_empty',kind:'bubble',when:'in 8-6 it is empty',sec:2.2,lines:[
 {who:'ILO',t:'It is empty! Now!',face:'proud'}]},
{id:'b_8_6_over',kind:'bubble',when:'in 8-6 over the line',sec:2.6,lines:[
 {who:'MEASURE',t:'FORTY-ONE. THAT LINE DOES NOT EXIST.',face:'angry'},{who:'TEO',t:'It is over the line. The glass has no word for that!',face:'surprised'}]},
{id:'b_8_6_freeze',kind:'bubble',when:'in 8-6 it freezes',sec:2.4,lines:[
 {who:'OTTA',t:'Ice! Do not step on it. I am too old for that dance.',face:'surprised'}]},
{id:'b_8_6_quiet',kind:'bubble',when:'in 8-6 quiet',sec:3.4,lines:[
 {who:'ILO',t:'"Monday. Rain. Doris was against it." This is the best book that I have ever read.',face:'happy'}]},
{id:'b_8_6_lost',kind:'bubble',when:'in 8-6 lost',sec:2.4,lines:[
 {who:'MEASURE',t:'FORTY. A GOOD DAY.',face:'happy'}]},
{id:'sc_806b',kind:'scene',when:'after 8-6',place:'weatherterrace',bg:'weatherterrace',light:'gold',music:'calm',lines:[
 {who:'MEASURE',t:'ZERO.',face:'sad',side:'r',cam:'place',wait:.8},
 {who:'MEASURE',t:'IS THAT ... A NUMBER?',face:'sad',side:'r',cam:'place',wait:.6},
 {who:'LUBIN',t:'It is a very good number. Wait. I write it down.',face:'happy',side:'l'},
 {who:'LUBIN',t:'How do you write it? I have never needed it.',face:'surprised',side:'l'},
 {who:'BRISA',t:'Like a ring. With nothing in it.',face:'calm',side:'l'},
 {who:'LUBIN',t:'The nothing is the good part.',face:'proud',side:'l',wait:.6},
 {who:'MEASURE',t:'ZERO. A GOOD DAY.',face:'happy',side:'r',cam:'place'},
 {who:'OTTA',t:'The stones are drying. Smell that!',face:'happy',side:'l'},
 {who:'LUBIN',t:'This is the first dry evening since I can read. I must wake the goats!',face:'happy',side:'l',do:'leaves'}]},

/* ================================================================= 8-7 The Slipping Field */
{id:'sc_807a',kind:'scene',when:'before 8-7',place:'beanfield',bg:'beanfield',light:'morning',music:'tense',lines:[
 {who:'OLWEN',t:'Nine years of rain. One dry evening. And now my field wants to lie down.',face:'angry',side:'r'},
 {who:'BRISA',t:'It moves!',face:'surprised',side:'l'},
 {who:'OLWEN',t:'One hand each minute. Down to the harbour. With all my beans.',face:'calm',side:'r'},
 {who:'ILO',t:'What holds it?',face:'calm',side:'l'},
 {who:'OLWEN',t:'The wall holds the field. Five poles hold the wall. And my cousins hold the poles.',face:'calm',side:'r'},
 {who:'OTTA',t:'How long do you need, love?',face:'calm',side:'l'},
 {who:'OLWEN',t:'As long as it takes to say the names of all my aunts. Seventy seconds.',face:'proud',side:'r'},
 {who:'BRISA',t:'And what comes down from above?',face:'calm',side:'l'},
 {who:'OLWEN',t:'Everything. On a hill, in the end, everything comes down. Stand on the high side, girl.',face:'calm',side:'r'}]},
{id:'b_8_7_slides',kind:'bubble',when:'in 8-7 the field slides',sec:2.8,lines:[
 {who:'OLWEN',t:'It pulls you down to the wall! Always walk back up!',face:'angry'}]},
{id:'b_8_7_rolls',kind:'bubble',when:'in 8-7 it rolls down',sec:2.6,lines:[
 {who:'OLWEN',t:'A log! Stand in its way and turn uphill!',face:'surprised'}]},
{id:'b_8_7_back',kind:'bubble',when:'in 8-7 they throw it back',sec:2.2,lines:[
 {who:'BRISA',t:'Back up with you!',face:'proud'}]},
{id:'b_8_7_another',kind:'bubble',when:'in 8-7 and another one',sec:2.4,lines:[
 {who:'TEO',t:'And another one. You could do this for a living.',face:'happy'}]},
{id:'b_8_7_wrong',kind:'bubble',when:'in 8-7 from the wrong side',sec:2.4,lines:[
 {who:'OTTA',t:'Au! We looked the wrong way. Uphill, loves, uphill!',face:'hurt'}]},
{id:'b_8_7_hit',kind:'bubble',when:'in 8-7 a pole is hit',sec:2.2,lines:[
 {who:'OLWEN',t:'My pole! It holds. One more time it will not.',face:'angry'}]},
{id:'b_8_7_p1',kind:'bubble',when:'in 8-7 pole 1',sec:2.2,lines:[
 {who:'OLWEN',t:'One is broken. Four left.',face:'sad'}]},
{id:'b_8_7_p2',kind:'bubble',when:'in 8-7 pole 2',sec:2.2,lines:[
 {who:'OLWEN',t:'Two! I say the aunts faster!',face:'surprised'}]},
{id:'b_8_7_p3',kind:'bubble',when:'in 8-7 pole 3',sec:2.2,lines:[
 {who:'OLWEN',t:'Three are gone! Watch the logs, not the beans!',face:'angry'}]},
{id:'b_8_7_l1',kind:'bubble',when:'in 8-7 it leans 1',sec:2.2,lines:[
 {who:'ILO',t:'It leans. My bag slides away without me.',face:'surprised'}]},
{id:'b_8_7_half',kind:'bubble',when:'in 8-7 half propped',sec:2.6,lines:[
 {who:'OLWEN',t:'Aunt Bronwen. Aunt Carys. Aunt Dilys. Half of them!',face:'proud'}]},
{id:'b_8_7_l3',kind:'bubble',when:'in 8-7 it leans 3',sec:2.4,lines:[
 {who:'BRISA',t:'Steeper than a deck in a storm! Hold on!',face:'surprised'}]},
{id:'b_8_7_holds',kind:'bubble',when:'in 8-7 the wall holds',sec:2.6,lines:[
 {who:'OLWEN',t:'And Aunt Nell. Done. It holds!',face:'happy'}]},
{id:'b_8_7_falls',kind:'bubble',when:'in 8-7 the wall falls',sec:2.4,lines:[
 {who:'OLWEN',t:'Off the field! Let it go! Beans grow again!',face:'hurt'}]},
{id:'b_8_7_quiet',kind:'bubble',when:'in 8-7 quiet',sec:3,lines:[
 {who:'OTTA',t:'Good black earth. I would marry into this field.',face:'happy'}]},
{id:'b_8_7_lost',kind:'bubble',when:'in 8-7 lost',sec:2.4,lines:[
 {who:'OLWEN',t:'We put the poles up again. I have more aunts.',face:'calm'}]},
{id:'sc_807b',kind:'scene',when:'after 8-7',place:'beanfield',bg:'beanfield',light:'morning',music:'calm',lines:[
 {who:'OTTA',t:'And the beans?',face:'calm',side:'l'},
 {who:'OLWEN',t:'They have walked three steps to the left. They will get over it.',face:'proud',side:'r'},
 {who:'OLWEN',t:'Here. A bag of beans. That is the best pay on this road.',face:'calm',side:'r'},
 {who:'TEO',t:'I have seen our money. It is the best pay anywhere.',face:'happy',side:'l'},
 {who:'OLWEN',t:'Where do you want to go?',face:'calm',side:'r'},
 {who:'BRISA',t:'Through the gate. To the Stacks. There is somebody in there who must come home.',face:'calm',side:'l'},
 {who:'OLWEN',t:'Nobody goes through the gate. It wants four hundred thousand coins.',face:'angry',side:'r'},
 {who:'LUBIN',t:'It was one coin once. It says so on the old stone.',face:'calm',side:'r'},
 {who:'OLWEN',t:'What old stone?',face:'surprised',side:'r',wait:.6},
 {who:'LUBIN',t:'The one where Doris scratches her back. It has our name on it.',face:'calm',side:'r'},
 {who:'OLWEN',t:'...',face:'surprised',side:'r',cam:'close',wait:.9}]},

/* ================================================================= 8-8 Small Change */
{id:'sc_808a',kind:'scene',when:'before 8-8',place:'tollbend',bg:'tollbend',light:'night',music:'tense',lines:[
 {who:'ILO',t:'The toll houses. They have been empty for sixty years.',face:'calm',side:'r'},
 {who:'TEO',t:'The sign says four hundred and five thousand, nine hundred and eight.',face:'surprised',side:'l'},
 {who:'TEO',t:'Nine. Now it says nine.',face:'surprised',side:'l',snd:'coin',wait:.6},
 {who:'BRISA',t:'Who gets all that money?',face:'calm',side:'l'},
 {who:'ILO',t:'I do not know. Couriers walk through for free. I never asked.',face:'sad',side:'r'},
 {who:'ILO',t:'I should make a list of all the things that I never asked.',face:'calm',side:'r'},
 {who:'OTTA',t:'Something comes down the stairs.',face:'surprised',side:'r',snd:'stair_flat',wait:.7},
 {who:'OTTA',t:'No. The stairs come down.',face:'surprised',side:'r'},
 {who:'BRISA',t:'Everything here stops when somebody pays. But I do not want to pay this gate one coin more.',face:'angry',side:'l'}]},
{id:'b_8_8_stairs',kind:'bubble',when:'in 8-8 walking stairs',sec:2.8,lines:[
 {who:'ILO',t:'I know that one. It is the way to the coal cellar.',face:'surprised'}]},
{id:'b_8_8_bend',kind:'bubble',when:'in 8-8 the last bend',sec:2.4,lines:[
 {who:'BRISA',t:'The last bend! Behind it is the gate!',face:'proud'}]},
{id:'b_8_8_tings',kind:'bubble',when:'in 8-8 it stops everything',sec:2.2,lines:[
 {who:'OTTA',t:'The umbrella again. Round it, loves!',face:'calm'}]},
{id:'b_8_8_poor',kind:'bubble',when:'in 8-8 not enough',sec:2.4,lines:[
 {who:'TEO',t:'Not enough points. The slot looks at us. Coldly.',face:'sad'}]},
{id:'b_8_8_paid1',kind:'bubble',when:'in 8-8 paid 1',sec:2.4,lines:[
 {who:'TEO',t:'Paid. And they all stand still! What good manners!',face:'happy'}]},
{id:'b_8_8_paid2',kind:'bubble',when:'in 8-8 paid 2',sec:2.2,lines:[
 {who:'ILO',t:'That was twice as much. The next one is worse.',face:'surprised'}]},
{id:'b_8_8_paid3',kind:'bubble',when:'in 8-8 paid 3',sec:2.2,lines:[
 {who:'OTTA',t:'That was the last slot. Now it is up to our arms.',face:'calm'}]},
{id:'b_8_8_quiet',kind:'bubble',when:'in 8-8 quiet',sec:3.2,lines:[
 {who:'ILO',t:'Names. Hundreds. All the people who turned round here and went home.',face:'sad'}]},
{id:'b_8_8_lost',kind:'bubble',when:'in 8-8 lost',sec:2.4,lines:[
 {who:'BRISA',t:'We do not write our names on that wall. Again!',face:'angry'}]},
{id:'sc_808b',kind:'scene',when:'after 8-8',place:'tollbend',bg:'tollbend',light:'night',music:'calm',lines:[
 {who:'PIERS',t:'Captain Vantar. An order. You may not pass the toll houses.',face:'calm',side:'r',do:'enters'},
 {who:'BRISA',t:'We have passed them.',face:'calm',side:'l'},
 {who:'PIERS',t:'At what time?',face:'surprised',side:'r'},
 {who:'ILO',t:'Two minutes ago.',face:'calm',side:'l'},
 {who:'PIERS',t:'Then the order is late. I am not late. The ORDER is late. That is a difference.',face:'proud',side:'r'},
 {who:'ILO',t:'Here. Your umbrella.',face:'happy',side:'l',wait:.6},
 {who:'PIERS',t:'I did not lose it.',face:'surprised',side:'r'},
 {who:'ILO',t:'No. It waited for you.',face:'calm',side:'l'},
 {who:'PIERS',t:'...',face:'sad',side:'r',cam:'close',wait:.9},
 {who:'OTTA',t:'There is soup at the farm. And a lot of free chairs.',face:'happy',side:'l'},
 {who:'PIERS',t:'I am on duty. I am also not allowed to talk about the gate.',face:'calm',side:'r'},
 {who:'PIERS',t:'So I do not say that it only hits to the front. Or that its doors hang open when you meet the white star.',face:'calm',side:'r'},
 {who:'BRISA',t:'We have not heard anything. Thank you, Piers.',face:'happy',side:'l'},
 {who:'PIERS',t:'How many chairs, exactly?',face:'sad',side:'r',wait:.5}]},

/* ================================================================= 8-9 The Price Has Changed */
{id:'sc_809a',kind:'scene',when:'before 8-9',place:'tollgate',bg:'tollgate',light:'night',music:'tense',lines:[
 {who:'TOLLKEEPER',t:'TOLL. FOUR HUNDRED AND SIX THOUSAND.',face:'angry',side:'r',cam:'place',snd:'toll_talks',wait:.8},
 {who:'TEO',t:'It was four hundred and five when we came round the corner!',face:'surprised',side:'l'},
 {who:'TOLLKEEPER',t:'... PLEASE.',face:'sad',side:'r',cam:'place',wait:.8},
 {who:'OTTA',t:'It said "please".',face:'surprised',side:'l'},
 {who:'BRISA',t:'Who is the money for?',face:'calm',side:'l'},
 {who:'TOLLKEEPER',t:'FOR HER. IT RAINS. SHE IS OLD.',face:'sad',side:'r',cam:'place'},
 {who:'ILO',t:'For seven years I walked under it. And I never asked.',face:'sad',side:'l'},
 {who:'OTTA',t:'Its box is so full that the lid does not close. That is not a greedy gate, loves.',face:'sad',side:'l'},
 {who:'OTTA',t:'That is a worried one.',face:'sad',side:'l',wait:.7},
 {who:'BRISA',t:'We cannot pay that. Nobody can.',face:'calm',side:'l'},
 {who:'TOLLKEEPER',t:'THEN. NOBODY. GOES. THROUGH.',face:'angry',side:'r',cam:'place',snd:'toll_talks',wait:.6}]},
{id:'b_8_9_toll',kind:'bubble',when:'in 8-9 toll',sec:2.6,lines:[
 {who:'TOLLKEEPER',t:'TOLL. ... PLEASE.',face:'calm'}]},
{id:'b_8_9_iron',kind:'bubble',when:'in 8-9 iron doors',sec:2.6,lines:[
 {who:'BRISA',t:'The iron doors stop everything! Get behind it!',face:'angry'}]},
{id:'b_8_9_barrier',kind:'bubble',when:'in 8-9 barrier',sec:2.4,lines:[
 {who:'ILO',t:'The bar comes down! Turn to the white star!',face:'surprised'}]},
{id:'b_8_9_open',kind:'bubble',when:'in 8-9 the doors hang open',sec:2.8,lines:[
 {who:'BRISA',t:'The doors hang open! Tap behind it, then we walk through!',face:'proud'}]},
{id:'b_8_9_through',kind:'bubble',when:'in 8-9 through the doors',sec:2.6,lines:[
 {who:'OTTA',t:'Excuse us, love. We only want to come through.',face:'happy'}]},
{id:'b_8_9_again',kind:'bubble',when:'in 8-9 through again',sec:2.4,lines:[
 {who:'TEO',t:'Through again. Nobody has paid yet. I like this road.',face:'happy'}]},
{id:'b_8_9_change',kind:'bubble',when:'in 8-9 exact change',sec:2.2,lines:[
 {who:'TEO',t:'It throws the change at us! Out of the cone!',face:'surprised'}]},
{id:'b_8_9_turns',kind:'bubble',when:'in 8-9 the number turns',sec:2.6,lines:[
 {who:'ILO',t:'The number goes up! Hit the box, then it must count again!',face:'surprised'}]},
{id:'b_8_9_box',kind:'bubble',when:'in 8-9 the box',sec:2.2,lines:[
 {who:'BRISA',t:'It has lost count! Now!',face:'proud'}]},
{id:'b_8_9_pr1',kind:'bubble',when:'in 8-9 price 1',sec:2.4,lines:[
 {who:'TOLLKEEPER',t:'FOUR HUNDRED AND SEVEN THOUSAND.',face:'angry'}]},
{id:'b_8_9_pr2',kind:'bubble',when:'in 8-9 price 2',sec:2.4,lines:[
 {who:'TOLLKEEPER',t:'FIVE HUNDRED THOUSAND. PLEASE.',face:'angry'}]},
{id:'b_8_9_pr3',kind:'bubble',when:'in 8-9 price 3',sec:2.4,lines:[
 {who:'TEO',t:'The sign has no more room for the number!',face:'surprised'}]},
{id:'b_8_9_p2',kind:'bubble',when:'in 8-9 phase2',sec:2.8,lines:[
 {who:'TOLLKEEPER',t:'THE PRICE HAS GONE UP. SHE NEEDS MORE.',face:'angry'}]},
{id:'b_8_9_both',kind:'bubble',when:'in 8-9 both doors',sec:2.2,lines:[
 {who:'OTTA',t:'Now both doors at once! Meet the star!',face:'surprised'}]},
{id:'b_8_9_tips',kind:'bubble',when:'in 8-9 it tips over',sec:2.4,lines:[
 {who:'ILO',t:'It wants to lie down across the road! In the middle there is a doorway!',face:'surprised'}]},
{id:'b_8_9_across',kind:'bubble',when:'in 8-9 it lies across the road',sec:2.2,lines:[
 {who:'BRISA',t:'It lies there! Hit it before it gets up!',face:'proud'}]},
{id:'b_8_9_door',kind:'bubble',when:'in 8-9 in the doorway',sec:2.4,lines:[
 {who:'TEO',t:'A whole gate fell on us. And we stood in the door. Ha!',face:'happy'}]},
{id:'b_8_9_p3',kind:'bubble',when:'in 8-9 phase3',sec:3,lines:[
 {who:'TOLLKEEPER',t:'SHE IS OLD NOW. SHE MUST BE COLD.',face:'sad'},{who:'OTTA',t:'Oh, love. How long have you been worried?',face:'sad'}]},
{id:'b_8_9_lid',kind:'bubble',when:'in 8-9 the lid flies off',sec:2.4,lines:[
 {who:'TEO',t:'The lid flies off! Two hundred years of coins!',face:'surprised'}]},
{id:'b_8_9_coins',kind:'bubble',when:'in 8-9 coins roll',sec:2.2,lines:[
 {who:'ILO',t:'Do not step on the coins! They roll!',face:'calm'}]},
{id:'b_8_9_lost',kind:'bubble',when:'in 8-9 lost',sec:2.6,lines:[
 {who:'TOLLKEEPER',t:'COME BACK. WITH MORE. ... PLEASE.',face:'sad'}]},
{id:'sc_809b',kind:'scene',when:'after 8-9',place:'tollgate',bg:'tollgate',light:'night',music:'sad',order:1,lines:[
 {who:'OLWEN',t:'Wait! Doris, get off it. Read, Lubin.',face:'angry',side:'l',do:'enters',snd:'goat_bleat',wait:.6},
 {who:'LUBIN',t:'"Philippa Purley. She had enough. She bought a cow."',face:'calm',side:'l'},
 {who:'OLWEN',t:'My grandmother’s great-grandmother. Her husband built this road. He died on this bend.',face:'sad',side:'l'},
 {who:'OLWEN',t:'The others put up a gate. One coin from each traveller. For his widow.',face:'calm',side:'l'},
 {who:'LUBIN',t:'The cow was called Button.',face:'happy',side:'l'},
 {who:'BRISA',t:'Gate. Listen. She was paid. She was warm. She had a cow.',face:'calm',side:'l'},
 {who:'TOLLKEEPER',t:'... PAID?',face:'sad',side:'r',cam:'place',wait:1},
 {who:'BRISA',t:'Paid. A very long time ago. That was you.',face:'calm',side:'l'},
 {who:'TOLLKEEPER',t:'NOBODY SAID.',face:'sad',side:'r',cam:'place',wait:.9},
 {who:'OTTA',t:'No, love. Somebody should have said it. Thank you. It was enough.',face:'sad',side:'l',wait:.6},
 {who:'TOLLKEEPER',t:'THEN. GO THROUGH.',face:'calm',side:'r',cam:'place',snd:'door',wait:1.1},
 {who:'OLWEN',t:'And all that money. That is a lot of cows.',face:'surprised',side:'l'}]},
{id:'sc_809c',kind:'scene',when:'after 8-9',place:'roadtop',bg:'roadtop',light:'night',music:'calm',order:2,lines:[
 {who:'ILO',t:'Three thousand. That was the last step.',face:'calm',side:'r'},
 {who:'OTTA',t:'And it does not rain any more. We have climbed over it, loves.',face:'happy',side:'r'},
 {who:'BRISA',t:'It only wanted to help. And in two hundred years nobody told it that it was enough.',face:'sad',side:'l'},
 {who:'OTTA',t:'That is half of the trouble in this world. And most of my family.',face:'calm',side:'r'},
 {who:'BRISA',t:'Teo. Are you awake?',face:'calm',side:'l',wait:.6},
 {who:'TEO',t:'Hello? Is this on? They gave me soup. It is bad.',face:'surprised',side:'r',snd:'phone',wait:.8},
 {who:'BRISA',t:'That is not a recording.',face:'surprised',side:'l',cam:'close',wait:1.1},
 {who:'TEO',t:'No. You are close now. This one is live.',face:'calm',side:'r',wait:.6},
 {who:'TEO',t:'Hi, Brisa.',face:'happy',side:'r',cam:'close',wait:1},
 {who:'BRISA',t:'...',face:'sad',side:'l',cam:'close',wait:1.4},
 {who:'BRISA',t:'Eat it anyway.',face:'happy',side:'l',cam:'close',wait:1.2}]}],
tips:{'8-1':'In front the cloth stops your hits. Walk behind an umbrella, or hit it while it stands closed.','8-2':'Water comes every few seconds. Drag so that the front points uphill, and it goes past you.','8-3':'Walk with the great umbrella. Under it you stay dry and get a little health back. When it bows, use your strong skills.','8-4':'A red mark over an enemy: it wants to hit a goat. Beat that one first.','8-5':'Stand still at a crank for a moment. The water then washes everything on that side off the terrace.','8-6':'Look at the glass. Before the line reaches forty, walk behind it. After that it is empty and weak.','8-7':'Stand in the way of a log and turn uphill. Then it rolls back and hits the others.','8-8':'Each slot costs skill points and stops all enemies for a moment. For the third star, do not pay.','8-9':'Turn to the white star and its doors hang open. Tap behind the gate, and you walk through. If the number turns, hit the box.'},
home:[
 {who:'BRISA',if:{done:'8-2',not_done:'8-9'},face:'calm',t:'I have cut a wave in half with my nose. My sister would have liked that.'},
 {who:'BRISA',if:{done:'8-5',not_done:'8-9'},face:'sad',t:'I know every word of that recording now. I also know where he breathes in.'},
 {who:'BRISA',if:{done:'8-9'},face:'happy',t:'He is live. He complained about the soup for ten minutes. It was wonderful.'},
 {who:'TEO',if:{done:'8-1',not_done:'8-9'},face:'happy',t:'This is a recording. The weather for today: a pocket with onions, later soup.'},
 {who:'OTTA',if:{done:'8-5'},face:'proud',t:'It was nettle. The other thing in her soup. She has not told me. I have not told her that I know.'},
 {who:'OTTA',if:{done:'8-9'},face:'happy',t:'The boy with the badge came for his umbrella. He ate two bowls. He says that he did not.'},
 {who:'OTTA',if:{done:'8-6'},face:'calm',t:'A day may be empty, love. The glass has learned that. Now you.'},
 {who:'ILO',if:{done:'8-9',hero:'ilo'},face:'proud',t:'I have started the list of things that I never asked. I am on page four.'},
 {who:'ILO',if:{done:'8-7',hero:'ilo'},face:'happy',t:'Lubin wrote about me in the notebook. "Tuesday. Dry. Ilo laughed." I did. At about ten.'}],
journal:[
 {stage:'8-1',who:'NIM',t:'Ship’s log. Forty umbrellas stood on the quay this morning. I said that we are a ship, and that we like to be wet. They were very polite about it.'},
 {stage:'8-2',who:'NIM',t:'The water in the harbour is one finger higher. Mr Ilo writes that he is sorry. It was a drain.'},
 {stage:'8-3',who:'NIM',t:'I heard music from the hill. One, two, hop. I marched along. On deck. Nobody saw it. Now it is in the log.'},
 {stage:'8-4',who:'NIM',t:'A goat has come on board. She ate the page of yesterday. So nothing happened yesterday.'},
 {stage:'8-5',who:'NIM',t:'The bowl is warm. I checked at six, at nine and at midnight. At midnight I did not need to. I did it anyway.'},
 {stage:'8-6',who:'NIM',t:'No rain. I looked up for so long that my neck hurts. There is a lot of sky up there.'},
 {stage:'8-7',who:'NIM',t:'They sent a bag of beans. I counted them. One thousand, two hundred and four. It was a quiet day.'},
 {stage:'8-8',who:'NIM',t:'The one with the silver badge ran past at five. He ran back at seven. He had an umbrella, and he did not open it. He only held it.'},
 {stage:'8-9',who:'NIM',t:'The phone on the ship rang. I said: "Hello?" It said: "Nim? Is my bowl still there?" I had something in my eye.'}]};
/* Teo is only a picture of light from his phone until he is free */
(function(){for(const s of window.CH8.scenes)if(s.kind==='scene')for(const l of s.lines)if(l.who==='TEO')l.phone=1})();
/* all chapters in one book */
(function(){var a=window.CH1,b=window.CH8,k;if(!a||a.with8)return;a.with8=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var T=window.HZAPP&&window.HZAPP.tips,q;if(!T){if(++n>600)clearInterval(t);return}clearInterval(t);for(q in b.tips)if(!T[q])T[q]=b.tips[q]},200)}})();
