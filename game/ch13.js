/* The story of chapter 13, "The Listeners", the third of world 3 (Listeners' Reef: singing stones that float in a ring, a chapel, a stone theatre). Same format as ch1.js (all fields: help in ch1.js). Load it AFTER ch1.js to ch12.js: the last lines join it to window.CH1.
   New people: MARLO (11, a novice of the Listeners who cannot stop talking), ANSELM (41, a Listener, tall and wet, bare feet, he joins the team after 13-9).
   Only voices: LEFTMOUTH and RIGHTMOUTH (the quarrel of two captains, forty years old), LISTENER (the oldest Listener, she says one word in the whole chapter), CHOIR (twenty-four stone singers).
   The word of the chapter is "listen". A choir that sings since forty years because nobody told it that the ships are in (chapter 12 told the Lookout), a man who listens for so long that he comes too late, a boy who hears people. And the storm, which is not angry. It is pulled.
   Paid back here: the one note from the reef (end of chapter 12), the red seal of the Office (chapters 6 and 10): Ilo carried the letter that closed the chapel.
   Planted here for later: the second verse of the old hymn, "and then let go" (chapters 15, 23), sixty ships and one long table (chapter 14), "it is being pulled" (chapter 16 and the great chain). */
window.CH13={version:1,chapter:'c13',title:'The Listeners',
names:{MARLO:'Marlo',ANSELM:'Anselm',LEFTMOUTH:'The left mouth',RIGHTMOUTH:'The right mouth',LISTENER:'The oldest Listener',CHOIR:'The choir'},
scenes:[
/* ================================================================= 13-1 Soft Feet */
{id:'sc_1301a',kind:'scene',when:'before 13-1',place:'reef',bg:'reef',light:'day',music:'calm',lines:[
 {who:'MARLO',t:'Welcome to the Listeners\' Reef. Nobody speaks here. I am Marlo.',face:'happy',side:'r',do:'enters'},
 {who:'TEO',t:'You are speaking.',face:'surprised',side:'l',wait:.7},
 {who:'MARLO',t:'I am eleven. They are waiting for it to pass.',face:'calm',side:'r',wait:.9},
 {who:'BRISA',t:'What is that sound?',face:'surprised',side:'l',snd:'choir_far',cam:'place',wait:1.2},
 {who:'MARLO',t:'Which sound?',face:'surprised',side:'r'},
 {who:'TEO',t:'The one in my teeth.',face:'hurt',side:'l',wait:.8},
 {who:'MARLO',t:'Oh. That is the choir. They started forty years ago.',face:'calm',side:'r'},
 {who:'OTTA',t:'And when do they stop for supper?',face:'surprised',side:'l'},
 {who:'MARLO',t:'Nobody told them when.',face:'calm',side:'r',cam:'close',wait:1.2},
 {who:'BRISA',t:'There is a red seal on the chapel door over there.',face:'calm',side:'l'},
 {who:'ILO',t:'...',face:'sad',side:'l',wait:.9},
 {who:'MARLO',t:'He went red. Why did he go red?',face:'surprised',side:'r',wait:1}]},
{id:'b_13_1_start',kind:'bubble',when:'in 13-1 soft feet',sec:3,lines:[
 {who:'MARLO',t:'Soft feet, please! The stones hear everything. And they tell everything!',face:'calm'}]},
{id:'b_13_1_twice',kind:'bubble',when:'in 13-1 it sounds twice',sec:2.8,lines:[
 {who:'TEO',t:'It sounds twice! The second one lands over there, on the other side!',face:'surprised'}]},
{id:'b_13_1_got',kind:'bubble',when:'in 13-1 an echo got it',sec:2.6,lines:[
 {who:'OTTA',t:'The echo got one! It hits like me. Only later.',face:'happy'}]},
{id:'b_13_1_say',kind:'bubble',when:'in 13-1 say that again',sec:3,lines:[
 {who:'TEO',t:'That trumpet has caught my skill! It wants to say it back!',face:'surprised'}]},
{id:'b_13_1_quiet',kind:'bubble',when:'in 13-1 quiet',sec:3,lines:[
 {who:'OTTA',t:'A sign that says QUIET. With dents. Somebody has shouted at it.',face:'calm'}]},
{id:'b_13_1_lost',kind:'bubble',when:'in 13-1 lost',sec:2.6,lines:[
 {who:'MARLO',t:'You were very loud. But it was a nice loud. Once more?',face:'happy'}]},
{id:'sc_1301b',kind:'scene',when:'after 13-1',place:'reef',bg:'reef',light:'day',music:'calm',lines:[
 {who:'MARLO',t:'Those are old speaking trumpets. They answer. They only forgot the question.',face:'calm',side:'r'},
 {who:'ILO',t:'We have a whole office like that at home.',face:'calm',side:'l',wait:.9},
 {who:'BRISA',t:'Marlo, how long can you be silent?',face:'happy',side:'l'},
 {who:'MARLO',t:'Nine seconds. It is the record of the year.',face:'proud',side:'r',wait:.8},
 {who:'OTTA',t:'Show us, love.',face:'happy',side:'l',wait:.6},
 {who:'MARLO',t:'...',face:'calm',side:'r',wait:.9},
 {who:'MARLO',t:'...',face:'surprised',side:'r',wait:.9},
 {who:'MARLO',t:'Your friend with the lamp is sad, and the big lady is hungry. How long was that?',face:'surprised',side:'r'},
 {who:'TEO',t:'Two.',face:'calm',side:'l',cam:'close',wait:1.1},
 {who:'OTTA',t:'He is right about the hungry one.',face:'surprised',side:'l',wait:1}]},
/* ================================================================= 13-2 A Shelf of Weather */
{id:'sc_1302a',kind:'scene',when:'before 13-2',place:'shelf',bg:'shelf',light:'storm',music:'calm',lines:[
 {who:'MARLO',t:'A hundred weather glasses. Each one is sure of a different tomorrow.',face:'proud',side:'r',cam:'place',wait:.9},
 {who:'TEO',t:'And which one is right?',face:'surprised',side:'l'},
 {who:'MARLO',t:'All of them. On different days.',face:'calm',side:'r',wait:1},
 {who:'BRISA',t:'The air smells of iron. There is a storm behind us.',face:'calm',side:'l',snd:'thunder_far'},
 {who:'MARLO',t:'That is good! Lightning leaves warm glass where it lands. Brother Anselm needs ten pieces.',face:'happy',side:'r'},
 {who:'ILO',t:'Who is Brother Anselm?',face:'surprised',side:'l'},
 {who:'MARLO',t:'He sits in front of the closed door. For twenty years he sat behind it. He says it is the same door.',face:'calm',side:'r'},
 {who:'ILO',t:'...',face:'sad',side:'l',wait:.9},
 {who:'BRISA',t:'Ten warm pieces. Before they go cold. Come.',face:'proud',side:'l'}]},
{id:'b_13_2_start',kind:'bubble',when:'in 13-2 it hums',sec:3,lines:[
 {who:'MARLO',t:'Listen! Warm glass hums. Cold glass only looks at you.',face:'happy'}]},
{id:'b_13_2_cold',kind:'bubble',when:'in 13-2 it went cold',sec:2.6,lines:[
 {who:'TEO',t:'That one has gone cold. It is only a window now. A small one.',face:'sad'}]},
{id:'b_13_2_five',kind:'bubble',when:'in 13-2 five pieces',sec:2.6,lines:[
 {who:'ILO',t:'Five pieces! They hum in my bag. All the same note.',face:'surprised'}]},
{id:'b_13_2_glass',kind:'bubble',when:'in 13-2 nothing in the glass',sec:3,lines:[
 {who:'BRISA',t:'There is a small sun in its glass. It has nothing to say now. Hit it!',face:'proud'}]},
{id:'b_13_2_ten',kind:'bubble',when:'in 13-2 ten pieces',sec:2.6,lines:[
 {who:'OTTA',t:'Ten! And I still have both eyebrows. Nearly.',face:'happy'}]},
{id:'b_13_2_quiet',kind:'bubble',when:'in 13-2 quiet',sec:3,lines:[
 {who:'TEO',t:'This glass says rain. This glass says sun. This glass says that the others are fools.',face:'happy'}]},
{id:'b_13_2_lost',kind:'bubble',when:'in 13-2 lost',sec:2.6,lines:[
 {who:'BRISA',t:'The glass can wait. No, it cannot. Quickly!',face:'calm'}]},
{id:'sc_1302b',kind:'scene',when:'after 13-2',place:'shelf',bg:'shelf',light:'storm',music:'calm',lines:[
 {who:'TEO',t:'It hums the same note as the choir. Exactly the same.',face:'surprised',side:'l',snd:'glass_hums',wait:1},
 {who:'MARLO',t:'The storm learned it. If you hear one song for forty years, you know it too.',face:'calm',side:'r'},
 {who:'BRISA',t:'The storm can listen?',face:'surprised',side:'l',wait:.8},
 {who:'MARLO',t:'Everybody can listen. It is only that nobody has time.',face:'calm',side:'r',cam:'close',wait:1.2},
 {who:'OTTA',t:'Who told you that, love?',face:'calm',side:'l'},
 {who:'MARLO',t:'Nobody. I said it. Just now. Was it good? I will write it down.',face:'happy',side:'r',wait:.9}]},
/* ================================================================= 13-3 The End of Every Argument */
{id:'sc_1303a',kind:'scene',when:'before 13-3',place:'reef',bg:'reef',light:'evening',music:'tense',lines:[
 {who:'MARLO',t:'We have to go past the two chairs. Please do not sit down.',face:'calm',side:'r',cam:'place',wait:.8},
 {who:'BRISA',t:'Why not?',face:'surprised',side:'l'},
 {who:'MARLO',t:'Two captains had a quarrel here. Forty years ago. The echo is perfect, so it is still going on.',face:'calm',side:'r'},
 {who:'OTTA',t:'And the captains?',face:'surprised',side:'l'},
 {who:'MARLO',t:'Oh, they are friends since the next morning. They play cards.',face:'happy',side:'r',wait:.9},
 {who:'LEFTMOUTH',t:'And another thing!',face:'angry',side:'r',snd:'horns_quarrel',wait:.6},
 {who:'RIGHTMOUTH',t:'You always say that!',face:'angry',side:'r',wait:.6},
 {who:'TEO',t:'My sister and I have one like that. It is about a spoon.',face:'calm',side:'l',cam:'close',wait:1}]},
{id:'b_13_3_start',kind:'bubble',when:'in 13-3 they are still at it',sec:3,lines:[
 {who:'LEFTMOUTH',t:'And another thing! You were late in the year of the long winter!',face:'angry'}]},
{id:'b_13_3_no',kind:'bubble',when:'in 13-3 no you',sec:2.4,lines:[
 {who:'RIGHTMOUTH',t:'No, YOU!',face:'angry'}]},
{id:'b_13_3_both',kind:'bubble',when:'in 13-3 both mouths',sec:2.8,lines:[
 {who:'TEO',t:'Two skills at once, and both mouths talk! Now neither of them hears a word!',face:'happy'}]},
{id:'b_13_3_both2',kind:'bubble',when:'in 13-3 both mouths again',sec:2.4,lines:[
 {who:'OTTA',t:'Both at once again. It is like supper at my cousin\'s.',face:'calm'}]},
{id:'b_13_3_wrong',kind:'bubble',when:'in 13-3 it was wrong',sec:2.8,lines:[
 {who:'BRISA',t:'Look at it, and let it answer. Then it is simply wrong.',face:'proud'}]},
{id:'b_13_3_five',kind:'bubble',when:'in 13-3 five times wrong',sec:2.6,lines:[
 {who:'ILO',t:'Five times wrong. I have written it all down. It does not like that.',face:'happy'}]},
{id:'b_13_3_before',kind:'bubble',when:'in 13-3 before the question',sec:3,lines:[
 {who:'LEFTMOUTH',t:'I know what you want to say! No!',face:'angry'}]},
{id:'b_13_3_quiet',kind:'bubble',when:'in 13-3 quiet',sec:2.8,lines:[
 {who:'OTTA',t:'A chair for one. That is what comes out of a quarrel.',face:'calm'}]},
{id:'b_13_3_lost',kind:'bubble',when:'in 13-3 lost',sec:2.6,lines:[
 {who:'TEO',t:'It had the last word. This time.',face:'hurt'}]},
{id:'sc_1303b',kind:'scene',when:'after 13-3',place:'reef',bg:'reef',light:'evening',music:'calm',lines:[
 {who:'LEFTMOUTH',t:'And another...',face:'angry',side:'r',wait:.6},
 {who:'TEO',t:'You are right.',face:'calm',side:'l',cam:'close',wait:1},
 {who:'LEFTMOUTH',t:'...',face:'surprised',side:'r',wait:1.1},
 {who:'RIGHTMOUTH',t:'Oh.',face:'calm',side:'r',wait:1.2},
 {who:'ANSELM',t:'You told it that it was right.',face:'surprised',side:'r',do:'enters'},
 {who:'TEO',t:'It works with my sister.',face:'happy',side:'l'},
 {who:'ANSELM',t:'I listened to that quarrel for nine years. I never thought of it.',face:'calm',side:'r',wait:1},
 {who:'BRISA',t:'You live out here? Who closed the chapel?',face:'surprised',side:'l'},
 {who:'ANSELM',t:'A letter. A young man brought it, in the rain.',face:'calm',side:'r'},
 {who:'ILO',t:'...',face:'sad',side:'l',wait:1},
 {who:'ANSELM',t:'I gave him tea. He looked cold.',face:'calm',side:'r',cam:'close',wait:1.2},
 {who:'BRISA',t:'And the choir? Can anybody stop it?',face:'calm',side:'l'},
 {who:'ANSELM',t:'I have been getting ready to ask them for twenty years.',face:'sad',side:'r',wait:.9},
 {who:'OTTA',t:'And what is still missing, love?',face:'calm',side:'l'},
 {who:'ANSELM',t:'Company, I think.',face:'happy',side:'r',cam:'close',wait:1.3}]},
/* ================================================================= 13-4 The Closed Chapel */
{id:'sc_1304a',kind:'scene',when:'before 13-4',place:'chapel',bg:'chapel',light:'day',music:'calm',lines:[
 {who:'OTTA',t:'There is a man-shaped place in this mat.',face:'surprised',side:'l'},
 {who:'ANSELM',t:'I have sat there since the letter. Behind the door is a book. In the book is the end of the song.',face:'calm',side:'r'},
 {who:'TEO',t:'It is a door. I am good with doors.',face:'happy',side:'l'},
 {who:'ANSELM',t:'It is a polite door. It opens when somebody hears what it says.',face:'calm',side:'r',wait:.9},
 {who:'BRISA',t:'How long do you need?',face:'calm',side:'l'},
 {who:'ANSELM',t:'One minute. I never had one. There is always a trumpet.',face:'sad',side:'r'},
 {who:'MARLO',t:'Or me.',face:'sad',side:'r',wait:.8},
 {who:'ANSELM',t:'Or him.',face:'happy',side:'r',cam:'close',wait:1},
 {who:'ILO',t:'You shall have your minute. I will stand right here.',face:'proud',side:'l'}]},
{id:'b_13_4_start',kind:'bubble',when:'in 13-4 he listens',sec:2.8,lines:[
 {who:'BRISA',t:'He listens. Sixty seconds! Nobody touches him!',face:'proud'}]},
{id:'b_13_4_let',kind:'bubble',when:'in 13-4 let him listen',sec:2.4,lines:[
 {who:'ILO',t:'One of them is right beside him! Tap it!',face:'surprised'}]},
{id:'b_13_4_where',kind:'bubble',when:'in 13-4 where was I',sec:2.8,lines:[
 {who:'ANSELM',t:'Oh. Hello. Where was I?',face:'surprised'}]},
{id:'b_13_4_again',kind:'bubble',when:'in 13-4 again from the start',sec:2.6,lines:[
 {who:'ANSELM',t:'And again, from the start of the sentence.',face:'calm'}]},
{id:'b_13_4_rain',kind:'bubble',when:'in 13-4 his rain',sec:3,lines:[
 {who:'OTTA',t:'This rain is warm! My knee has stopped complaining. Stay under the cloud!',face:'happy'}]},
{id:'b_13_4_hears',kind:'bubble',when:'in 13-4 he hears something',sec:2.6,lines:[
 {who:'ANSELM',t:'I hear it. It says... "under"... Under what?',face:'surprised'}]},
{id:'b_13_4_mat',kind:'bubble',when:'in 13-4 under the mat',sec:3,lines:[
 {who:'ANSELM',t:'Under the mat. The key is under the mat. I have been sitting on it.',face:'surprised'}]},
{id:'b_13_4_quiet',kind:'bubble',when:'in 13-4 quiet',sec:2.8,lines:[
 {who:'TEO',t:'Something hard is under this mat. I am sure that it is nothing.',face:'calm'}]},
{id:'b_13_4_lost',kind:'bubble',when:'in 13-4 lost',sec:2.6,lines:[
 {who:'ANSELM',t:'I have waited for a year. One more minute is not a drama.',face:'calm'}]},
{id:'sc_1304b',kind:'scene',when:'after 13-4',place:'chapel',bg:'chapel',light:'day',music:'sad',lines:[
 {who:'MARLO',t:'You sat on the key! For a year!',face:'happy',side:'r'},
 {who:'ANSELM',t:'It explains the bruise.',face:'calm',side:'r',wait:1.1},
 {who:'ILO',t:'Brother Anselm. The young man in the rain. With the letter.',face:'sad',side:'l',wait:.9},
 {who:'ILO',t:'That was me.',face:'sad',side:'l',cam:'close',wait:1.4},
 {who:'ANSELM',t:'I know.',face:'calm',side:'r',wait:1},
 {who:'ILO',t:'You know?',face:'surprised',side:'l'},
 {who:'ANSELM',t:'You have the same steps. You stopped at the same stone. Then too, you wanted to turn round.',face:'calm',side:'r'},
 {who:'ILO',t:'Why did you say nothing?',face:'hurt',side:'l'},
 {who:'ANSELM',t:'I was waiting for the right moment. I do that. It is not my best habit.',face:'sad',side:'r',wait:1},
 {who:'ILO',t:'I am sorry. I should have read it. I should have thrown it into the sea.',face:'hurt',side:'l'},
 {who:'ANSELM',t:'You came back. Letters never do that.',face:'happy',side:'r',cam:'close',wait:1.4},
 {who:'MARLO',t:'Two sugars. He takes two sugars. I remember it, because I dropped the bowl.',face:'happy',side:'r',wait:.9}]},
/* ================================================================= 13-5 Stones You Can Only See Once */
{id:'sc_1305a',kind:'scene',when:'before 13-5',place:'reef',bg:'reef',light:'night',music:'tense',lines:[
 {who:'ANSELM',t:'The last page of the book is empty. The song ends somewhere else.',face:'surprised',side:'r'},
 {who:'MARLO',t:'On the other side of the gap! The verse in the stone! Everybody knows... nobody knows that.',face:'happy',side:'r',wait:.8},
 {who:'BRISA',t:'I see no bridge.',face:'surprised',side:'l',cam:'place',wait:.8},
 {who:'ANSELM',t:'There are stones. You see them only when the lightning looks.',face:'calm',side:'r',snd:'thunder_far'},
 {who:'TEO',t:'And between the lightning?',face:'surprised',side:'l'},
 {who:'ANSELM',t:'You remember.',face:'calm',side:'r',wait:.9},
 {who:'MARLO',t:'I know the way! I must not tell. I am so proud of this secret. It is hurting me.',face:'hurt',side:'r'},
 {who:'OTTA',t:'Put your hand on your mouth, love. The other one too.',face:'happy',side:'l',wait:.9}]},
{id:'b_13_5_way',kind:'bubble',when:'in 13-5 it shows the way',sec:3,lines:[
 {who:'BRISA',t:'Stand still at the edge. Wait for the flash. And then look, all of you!',face:'calm'}]},
{id:'b_13_5_one',kind:'bubble',when:'in 13-5 one stone',sec:2.6,lines:[
 {who:'ILO',t:'One stone after the other. Always the next one.',face:'calm'}]},
{id:'b_13_5_cloud',kind:'bubble',when:'in 13-5 the cloud',sec:2.6,lines:[
 {who:'TEO',t:'That was not a stone! That was a cloud that lied!',face:'surprised'}]},
{id:'b_13_5_cloud2',kind:'bubble',when:'in 13-5 the cloud again',sec:2.6,lines:[
 {who:'MARLO',t:'Mmmh! MMMH! Mhm mhm!',face:'hurt'}]},
{id:'b_13_5_over',kind:'bubble',when:'in 13-5 over the gap',sec:2.6,lines:[
 {who:'OTTA',t:'I am over. Tell my knees. They are still on the third stone.',face:'happy'}]},
{id:'b_13_5_clean',kind:'bubble',when:'in 13-5 not one wrong step',sec:3,lines:[
 {who:'MARLO',t:'Not one wrong step! And I said nothing! Did you hear how I said nothing?',face:'happy'}]},
{id:'b_13_5_other',kind:'bubble',when:'in 13-5 the other side',sec:2.4,lines:[
 {who:'BRISA',t:'The verse is behind them. Forward!',face:'proud'}]},
{id:'b_13_5_quiet',kind:'bubble',when:'in 13-5 quiet',sec:3,lines:[
 {who:'ILO',t:'Letters in the stone. In the dark I can feel them, but not read them.',face:'calm'}]},
{id:'b_13_5_lost',kind:'bubble',when:'in 13-5 lost',sec:2.6,lines:[
 {who:'ANSELM',t:'The lightning is patient. It comes again.',face:'calm'}]},
{id:'sc_1305b',kind:'scene',when:'after 13-5',place:'reef',bg:'reef',light:'night',music:'sad',lines:[
 {who:'ILO',t:'Now! It flashes! "Hold fast, hold fast, until the last is in."',face:'surprised',side:'l',snd:'flash_shines',cam:'place',wait:1.1},
 {who:'BRISA',t:'That is the first line. My mother sang that to me.',face:'surprised',side:'l'},
 {who:'ANSELM',t:'Everybody knows the first line.',face:'calm',side:'r',wait:.8},
 {who:'TEO',t:'There is a second one. Wait... now! "And then..."',face:'surprised',side:'l',snd:'flash_shines',wait:1},
 {who:'TEO',t:'"And then let go."',face:'calm',side:'l',cam:'close',wait:1.6},
 {who:'OTTA',t:'I never heard that line.',face:'surprised',side:'l'},
 {who:'ANSELM',t:'Nobody did. There was always somebody who sang the first line again.',face:'sad',side:'r',wait:1.2}]},
/* ================================================================= 13-6 Old Tuesday */
{id:'sc_1306a',kind:'scene',when:'before 13-6',place:'shelf',bg:'shelf',light:'inside',music:'calm',lines:[
 {who:'MARLO',t:'This is our workroom. Bottles, corks, a basket for a cat that never came.',face:'calm',side:'r',cam:'place',wait:.8},
 {who:'TEO',t:'It is raining on the top shelf.',face:'surprised',side:'l',snd:'storm_breath'},
 {who:'MARLO',t:'That is Old Tuesday, born in a bottle on a Tuesday. The bottle broke. I was not there. I was quite near.',face:'sad',side:'r'},
 {who:'ANSELM',t:'He is a storm. A small one. He is afraid of thunder.',face:'calm',side:'r'},
 {who:'TEO',t:'He makes the thunder.',face:'surprised',side:'l',wait:.7},
 {who:'ANSELM',t:'Yes. That is the sad part.',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'OTTA',t:'My eldest was the same. Loud, and then under my apron.',face:'happy',side:'l'},
 {who:'ANSELM',t:'When he hides behind you, do not turn round. He must see that nothing happens.',face:'calm',side:'r'}]},
{id:'b_13_6_start',kind:'bubble',when:'in 13-6 the storm on the shelf',sec:2.8,lines:[
 {who:'BRISA',t:'He is as big as a washtub! And he is very angry about it!',face:'surprised'}]},
{id:'b_13_6_breath',kind:'bubble',when:'in 13-6 a deep breath',sec:2.4,lines:[
 {who:'TEO',t:'He takes a deep breath. Out of the red, now!',face:'surprised'}]},
{id:'b_13_6_hides',kind:'bubble',when:'in 13-6 it hides',sec:3,lines:[
 {who:'OTTA',t:'He is behind us. Nobody turns round. Nobody even coughs.',face:'calm'}]},
{id:'b_13_6_hides2',kind:'bubble',when:'in 13-6 it hides again',sec:2.4,lines:[
 {who:'OTTA',t:'There he is again. Stand still, all of you.',face:'calm'}]},
{id:'b_13_6_coat',kind:'bubble',when:'in 13-6 it holds a coat',sec:2.8,lines:[
 {who:'BRISA',t:'Something wet holds my coat. I think that this is good.',face:'happy'}]},
{id:'b_13_6_alone',kind:'bubble',when:'in 13-6 it is not alone',sec:2.8,lines:[
 {who:'ILO',t:'It thundered, and somebody was there. Now he knows.',face:'happy'}]},
{id:'b_13_6_better',kind:'bubble',when:'in 13-6 better',sec:2.2,lines:[
 {who:'OTTA',t:'Better every time.',face:'happy'}]},
{id:'b_13_6_fright',kind:'bubble',when:'in 13-6 it takes fright',sec:2.8,lines:[
 {who:'ILO',t:'Somebody turned round! Now he is frightened. Leave your front where it is!',face:'surprised'}]},
{id:'b_13_6_fright2',kind:'bubble',when:'in 13-6 it takes fright again',sec:2.4,lines:[
 {who:'OTTA',t:'Eyes to the front, all of you. He is shy.',face:'calm'}]},
{id:'b_13_6_more',kind:'bubble',when:'in 13-6 more bottles',sec:2.6,lines:[
 {who:'TEO',t:'He has opened more bottles! I heard three corks!',face:'surprised'}]},
{id:'b_13_6_quiet',kind:'bubble',when:'in 13-6 quiet',sec:3,lines:[
 {who:'OTTA',t:'The basket is still warm. Somebody shakes the pillow every morning, just in case.',face:'calm'}]},
{id:'b_13_6_lost',kind:'bubble',when:'in 13-6 lost',sec:2.6,lines:[
 {who:'MARLO',t:'He says that he is sorry. In hail.',face:'sad'}]},
{id:'sc_1306b',kind:'scene',when:'after 13-6',place:'shelf',bg:'shelf',light:'inside',music:'calm',lines:[
 {who:'MARLO',t:'He is in the cat\'s basket! It rains in there! He is asleep!',face:'happy',side:'r',wait:.9},
 {who:'ANSELM',t:'Listen. He talks in his sleep. He says the same as the great one.',face:'surprised',side:'r'},
 {who:'BRISA',t:'What does the great one say?',face:'calm',side:'l'},
 {who:'ANSELM',t:'I never hear the end. Somebody always interrupts.',face:'sad',side:'r',wait:.8},
 {who:'TEO',t:'Who?',face:'surprised',side:'l',wait:.6},
 {who:'ANSELM',t:'I do. I begin to think about it.',face:'calm',side:'r',cam:'close',wait:1.2},
 {who:'OTTA',t:'Then today we go up there before you have finished thinking.',face:'proud',side:'l',wait:.9}]},
/* ================================================================= 13-7 Marlo Says Nothing */
{id:'sc_1307a',kind:'scene',when:'before 13-7',place:'quietstairs',bg:'quietstairs',light:'evening',music:'calm',lines:[
 {who:'ANSELM',t:'The Quiet Stairs. In these walls sleep the echoes of everything that was ever said here.',face:'calm',side:'r',cam:'place',wait:.9},
 {who:'TEO',t:'They have faces. Small ones.',face:'surprised',side:'l'},
 {who:'MARLO',t:'Most of them are mine. If they wake up, they say it all again.',face:'sad',side:'r',wait:.8},
 {who:'ILO',t:'All of it?',face:'surprised',side:'l'},
 {who:'MARLO',t:'Eleven years. Even the thing about the frog.',face:'hurt',side:'r',wait:.9},
 {who:'BRISA',t:'It is only two flights of stairs. Can you do it?',face:'calm',side:'l'},
 {who:'MARLO',t:'I promise it. I will say nothing at all. I will begin now. Now. This is me, saying nothing.',face:'proud',side:'r',wait:.8},
 {who:'OTTA',t:'If somebody stands close to him, he forgets what he wanted to say. My boys were like that.',face:'calm',side:'l'}]},
{id:'b_13_7_nine',kind:'bubble',when:'in 13-7 nine seconds',sec:2.6,lines:[
 {who:'OTTA',t:'Quietly now. And stay near the boy.',face:'calm'}]},
{id:'b_13_7_wider',kind:'bubble',when:'in 13-7 wider stairs',sec:2.6,lines:[
 {who:'BRISA',t:'Halfway! They sleep. Most of them.',face:'calm'}]},
{id:'b_13_7_thinks',kind:'bubble',when:'in 13-7 he thinks',sec:2.6,lines:[
 {who:'ILO',t:'He is thinking of something! Quick, go to him!',face:'surprised'}]},
{id:'b_13_7_forgets',kind:'bubble',when:'in 13-7 he forgets it',sec:2.4,lines:[
 {who:'MARLO',t:'...',face:'surprised'}]},
{id:'b_13_7_did',kind:'bubble',when:'in 13-7 did you know',sec:3,lines:[
 {who:'MARLO',t:'Did you know that a snail can sleep for three years?',face:'happy'}]},
{id:'b_13_7_also',kind:'bubble',when:'in 13-7 also',sec:3,lines:[
 {who:'MARLO',t:'Also, thunder is only lightning that comes late! Like Brother Anselm!',face:'happy'}]},
{id:'b_13_7_and',kind:'bubble',when:'in 13-7 and another',sec:3,lines:[
 {who:'MARLO',t:'And do you want to hear the thing about the frog?',face:'happy'}]},
{id:'b_13_7_flight',kind:'bubble',when:'in 13-7 one more flight',sec:2.4,lines:[
 {who:'BRISA',t:'One more flight. Then you may talk as much as you like.',face:'happy'}]},
{id:'b_13_7_top',kind:'bubble',when:'in 13-7 at the top',sec:2.6,lines:[
 {who:'MARLO',t:'We are at the top! May I? May I now?',face:'happy'}]},
{id:'b_13_7_word',kind:'bubble',when:'in 13-7 not one word',sec:3,lines:[
 {who:'OTTA',t:'Not one word. The whole way. Somebody must tell the oldest Listener. Loudly.',face:'proud'}]},
{id:'b_13_7_quiet',kind:'bubble',when:'in 13-7 quiet',sec:2.8,lines:[
 {who:'TEO',t:'A pillow in the wall. "For emergencies. M."',face:'happy'}]},
{id:'b_13_7_lost',kind:'bubble',when:'in 13-7 lost',sec:2.6,lines:[
 {who:'MARLO',t:'It was the frog. It was too good.',face:'sad'}]},
{id:'sc_1307b',kind:'scene',when:'after 13-7',place:'quietstairs',bg:'quietstairs',light:'evening',music:'calm',lines:[
 {who:'BRISA',t:'Marlo. What do you hear, when you are quiet?',face:'calm',side:'l',wait:.8},
 {who:'MARLO',t:'...',face:'surprised',side:'r',wait:1.1},
 {who:'MARLO',t:'Nobody ever asked me that.',face:'sad',side:'r',cam:'close',wait:1.3},
 {who:'MARLO',t:'I hear people. The mister with the lamp was sad, and now he is only tired. That is better.',face:'calm',side:'r'},
 {who:'ILO',t:'...',face:'happy',side:'l',wait:.8},
 {who:'MARLO',t:'You listen for somebody who is not here. All the time. Even now.',face:'calm',side:'r',wait:1},
 {who:'BRISA',t:'...',face:'sad',side:'l',wait:1.2},
 {who:'MARLO',t:'And Mister Teo has a birthday today. He has forgotten it.',face:'happy',side:'r'},
 {who:'TEO',t:'I have... what day is it?',face:'surprised',side:'l',wait:.8},
 {who:'TEO',t:'Oh.',face:'surprised',side:'l',cam:'close',wait:1.1},
 {who:'OTTA',t:'There will be cake. I do not know how. But there will be cake.',face:'proud',side:'l',wait:.9}]},
/* ================================================================= 13-8 Third Row, Second from the Left */
{id:'sc_1308a',kind:'scene',when:'before 13-8',place:'theatre',bg:'theatre',light:'evening',music:'sad',lines:[
 {who:'ANSELM',t:'There they stand. Twenty-four. They sang sixty ships home, in the night of the great storm.',face:'calm',side:'r',snd:'choir_far',cam:'place',wait:1.2},
 {who:'BRISA',t:'And then?',face:'calm',side:'l'},
 {who:'ANSELM',t:'The choirmaster held up one hand. That means: hold the note. Then he went to count the ships.',face:'calm',side:'r'},
 {who:'ANSELM',t:'He never came back to take the hand down.',face:'sad',side:'r',cam:'close',wait:1.4},
 {who:'TEO',t:'So they hold it. For forty years. In stone.',face:'sad',side:'l',wait:.9},
 {who:'OTTA',t:'For whom are the flowers?',face:'calm',side:'l'},
 {who:'ANSELM',t:'Third row, second from the left. I was one year old. I know her voice. I do not know her face.',face:'sad',side:'r',wait:1.2},
 {who:'OTTA',t:'Oh, love.',face:'sad',side:'l',wait:1},
 {who:'ANSELM',t:'I came here to ask her to stop. She must be so tired. And then I thought: tomorrow.',face:'sad',side:'r'},
 {who:'BRISA',t:'Not tomorrow. We make the steps free for you.',face:'proud',side:'l',cam:'close',wait:1}]},
{id:'b_13_8_start',kind:'bubble',when:'in 13-8 the air shakes',sec:2.8,lines:[
 {who:'TEO',t:'The air shakes! The dust is dancing!',face:'surprised'}]},
{id:'b_13_8_four',kind:'bubble',when:'in 13-8 twenty-four of them',sec:2.8,lines:[
 {who:'ILO',t:'Twenty-four, and not one of them has breathed since I came here.',face:'surprised'}]},
{id:'b_13_8_swells',kind:'bubble',when:'in 13-8 it swells',sec:2.6,lines:[
 {who:'BRISA',t:'The note swells! Bow to the right! Up the steps!',face:'proud'}]},
{id:'b_13_8_splits',kind:'bubble',when:'in 13-8 the bow splits it',sec:2.6,lines:[
 {who:'OTTA',t:'It goes round us like water. Good. Hold that line!',face:'proud'}]},
{id:'b_13_8_down',kind:'bubble',when:'in 13-8 down the steps',sec:2.6,lines:[
 {who:'TEO',t:'I have been thrown down the stairs by a song!',face:'hurt'}]},
{id:'b_13_8_down2',kind:'bubble',when:'in 13-8 down again',sec:2.4,lines:[
 {who:'OTTA',t:'Down again. I know every step by its name now.',face:'hurt'}]},
{id:'b_13_8_quiet',kind:'bubble',when:'in 13-8 quiet',sec:3,lines:[
 {who:'BRISA',t:'Old flowers. And older ones under them. One bunch for every year.',face:'sad'}]},
{id:'b_13_8_lost',kind:'bubble',when:'in 13-8 lost',sec:2.6,lines:[
 {who:'ANSELM',t:'She did not mean it. She does not see who is standing here.',face:'sad'}]},
{id:'sc_1308b',kind:'scene',when:'after 13-8',place:'theatre',bg:'theatre',light:'evening',music:'sad',lines:[
 {who:'BRISA',t:'The steps are free. Go up.',face:'calm',side:'l'},
 {who:'ANSELM',t:'Yes. In a moment.',face:'sad',side:'r',wait:.9},
 {who:'MARLO',t:'Brother Anselm. Your heart is louder than the choir.',face:'calm',side:'r',wait:.9},
 {who:'ANSELM',t:'What if she does not hear me?',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'OTTA',t:'Then you say it louder. That is all there is to it.',face:'calm',side:'l'},
 {who:'ANSELM',t:'I have never been loud.',face:'surprised',side:'r',wait:.8},
 {who:'TEO',t:'We are. We will go first.',face:'proud',side:'l',cam:'close',wait:1}]},
/* ================================================================= 13-9 The Held Note */
{id:'sc_1309a',kind:'scene',when:'before 13-9',place:'theatre',bg:'theatre',light:'night',music:'tense',lines:[
 {who:'CHOIR',t:'Aaaaaaa...',face:'sad',side:'r',snd:'choir_far',cam:'place',wait:1.2},
 {who:'ANSELM',t:'Do you see the empty step, in the middle? That is where he stood.',face:'calm',side:'r'},
 {who:'ILO',t:'And they will let you walk there?',face:'surprised',side:'l'},
 {who:'ANSELM',t:'They will sing at everybody who comes. They think that the storm is still on.',face:'sad',side:'r'},
 {who:'BRISA',t:'Three rows. One sings, and the others wait. We look the singing row in the eye.',face:'calm',side:'l'},
 {who:'TEO',t:'And when all three are silent?',face:'surprised',side:'l'},
 {who:'ANSELM',t:'Then the stone opens a little, and I can be heard.',face:'proud',side:'r',cam:'close',wait:1},
 {who:'MARLO',t:'I will hold the flowers.',face:'happy',side:'r',wait:.8}]},
{id:'b_13_9_start',kind:'bubble',when:'in 13-9 forty years',sec:3,lines:[
 {who:'CHOIR',t:'AAAAAAA...',face:'sad'}]},
{id:'b_13_9_turn',kind:'bubble',when:'in 13-9 turn to the row',sec:2.8,lines:[
 {who:'BRISA',t:'That row has taken a breath! Turn to it!',face:'proud'}]},
{id:'b_13_9_breaks',kind:'bubble',when:'in 13-9 its note breaks',sec:2.6,lines:[
 {who:'TEO',t:'Its note broke! It sounds like my first violin lesson!',face:'happy'}]},
{id:'b_13_9_opens',kind:'bubble',when:'in 13-9 the stone opens',sec:2.8,lines:[
 {who:'ANSELM',t:'It opens. Now, please. Gently. As gently as you can.',face:'surprised'}]},
{id:'b_13_9_opens2',kind:'bubble',when:'in 13-9 open again',sec:2.2,lines:[
 {who:'BRISA',t:'It is open again! Now!',face:'proud'}]},
{id:'b_13_9_lower',kind:'bubble',when:'in 13-9 a little lower',sec:2.8,lines:[
 {who:'MARLO',t:'They have started again! But lower. They are getting tired!',face:'surprised'}]},
{id:'b_13_9_climbs',kind:'bubble',when:'in 13-9 the note climbs',sec:2.8,lines:[
 {who:'ILO',t:'The note is climbing! Now they sing all together, too!',face:'surprised'}]},
{id:'b_13_9_voice',kind:'bubble',when:'in 13-9 no voice left',sec:3,lines:[
 {who:'ANSELM',t:'The middle row has no voice left. Oh, my dears. It is nearly over.',face:'sad'}]},
{id:'b_13_9_all',kind:'bubble',when:'in 13-9 all of them',sec:2.6,lines:[
 {who:'BRISA',t:'All of them at once! Turn to the great stone!',face:'proud'}]},
{id:'b_13_9_half',kind:'bubble',when:'in 13-9 half a breath',sec:2.6,lines:[
 {who:'TEO',t:'It breathed in, and then it waited. That is not fair!',face:'surprised'}]},
{id:'b_13_9_one',kind:'bubble',when:'in 13-9 one after the other',sec:2.4,lines:[
 {who:'OTTA',t:'One after the other! Keep walking!',face:'surprised'}]},
{id:'b_13_9_splits',kind:'bubble',when:'in 13-9 the bow splits the sound',sec:2.4,lines:[
 {who:'OTTA',t:'Right through the middle! Go on, Anselm!',face:'proud'}]},
{id:'b_13_9_lost',kind:'bubble',when:'in 13-9 lost',sec:2.8,lines:[
 {who:'ANSELM',t:'I was four steps higher than ever before. Let us try it again.',face:'proud'}]},
{id:'sc_1309b',kind:'scene',when:'after 13-9',place:'theatre',bg:'theatre',light:'night',music:'sad',lines:[
 {who:'ANSELM',t:'They are all in.',face:'calm',side:'r',cam:'close',wait:1.1},
 {who:'ANSELM',t:'THEY ARE ALL IN! ALL SIXTY! YOU MAY STOP NOW!',face:'proud',side:'r',wait:1.2},
 {who:'CHOIR',t:'...',face:'calm',side:'r',snd:'note_ends',cam:'place',wait:2},
 {who:'ANSELM',t:'Third row, second from the left. She has my chin.',face:'happy',side:'r',cam:'close',wait:1.6},
 {who:'MARLO',t:'It stopped! Did you hear that? It stopped!',face:'happy',side:'r'},
 {who:'LISTENER',t:'Ha!',face:'happy',side:'r',snd:'listener_laughs',wait:.9},
 {who:'MARLO',t:'She laughed. She can laugh! Did you know that she can laugh?',face:'surprised',side:'r'},
 {who:'ANSELM',t:'Marlo. Please.',face:'calm',side:'r',wait:.8},
 {who:'MARLO',t:'...',face:'calm',side:'r',wait:1},
 {who:'ANSELM',t:'Forty years of singing. Nobody ever heard what was under it.',face:'calm',side:'r',snd:'storm_groans',cam:'place',wait:1.4},
 {who:'BRISA',t:'The storm. It sounds angry.',face:'calm',side:'l'},
 {who:'ANSELM',t:'No. Listen again. It groans when the chains groan.',face:'surprised',side:'r',wait:.9},
 {who:'ANSELM',t:'It is not angry. It is being pulled.',face:'sad',side:'r',cam:'close',wait:1.6},
 {who:'TEO',t:'Does it say anything?',face:'surprised',side:'l'},
 {who:'ANSELM',t:'What anybody would say.',face:'sad',side:'r',wait:.9},
 {who:'ANSELM',t:'Let go.',face:'sad',side:'r',cam:'close',wait:1.8},
 {who:'BRISA',t:'...',face:'surprised',side:'l',wait:1.4}]},
{id:'sc_1309c',kind:'scene',when:'after 13-9',order:2,place:'chapel',bg:'chapel',light:'day',music:'calm',lines:[
 {who:'OTTA',t:'A cake. Out of ship\'s biscuit and good will. Happy birthday, love.',face:'proud',side:'l'},
 {who:'TEO',t:'It is the best cake that I ever had to saw.',face:'happy',side:'l',wait:.9},
 {who:'ANSELM',t:'You are going on. To First Promise.',face:'calm',side:'r'},
 {who:'BRISA',t:'Yes. Tomorrow.',face:'calm',side:'l'},
 {who:'ANSELM',t:'I would like to come with you. I want to say it today, and not in twenty years.',face:'proud',side:'r',cam:'close',wait:1.2},
 {who:'ILO',t:'I will carry your fork.',face:'happy',side:'l',wait:.8},
 {who:'ANSELM',t:'And I will make the tea. Two sugars.',face:'happy',side:'r',wait:1},
 {who:'MARLO',t:'And I get your cell! It has a window! I can talk out of it!',face:'happy',side:'r',wait:.9}]}],
tips:{'13-1':'The echo of a skill lands on the other side of the ring, and it looks for an enemy there. Many small skills make many echoes.',
'13-2':'Walk to the glass first, and fight there. A warm piece stays warm for about eight seconds.',
'13-3':'Use a skill, and then turn your front to Lastword. Two skills at the same moment make both mouths talk, and it is dizzy.',
'13-4':'Stay under the cloud of Anselm. Tap each enemy that walks to him, before it stands beside him.',
'13-5':'Say the path to yourself when it flashes: up, middle, down. You can wait for as many flashes as you like.',
'13-6':'After its thunder, take your finger away from the screen. When it has calmed down behind you, you do much more harm to it.',
'13-7':'Fight near Marlo. When three dots grow above his head, tap him.',
'13-8':'When the light comes from the right, hold and drag to the right. Your bow splits the sound, and it makes the enemies dizzy.',
'13-9':'Turn your front to the row that shines. When all rows are broken, the stone opens: use your best skills then.'},
home:[
 {who:'BRISA',if:{done:'13-5',not_done:'13-9'},face:'calm',t:'My mother sang only the first line. Perhaps nobody ever told her that there is a second one.'},
 {who:'BRISA',if:{done:'13-9'},face:'sad',t:'It says "let go". I hold a rudder all day long. I do not know what to do with that.'},
 {who:'TEO',if:{done:'13-3'},face:'happy',t:'I wrote to my sister. "You are right about the spoon." She will be furious.'},
 {who:'TEO',if:{done:'13-7'},face:'happy',t:'There is a candle in my tool box. Nobody says who put it there. It is the best present.'},
 {who:'OTTA',if:{done:'13-6'},face:'happy',t:'Old Tuesday sleeps in a cat\'s basket. If somebody needs a small storm for the washing, I know one.'},
 {who:'OTTA',if:{done:'13-9'},face:'calm',t:'It is so quiet since the choir stopped. I can hear my own knees. I had hoped for something nicer.'},
 {who:'ILO',if:{done:'13-4'},face:'happy',t:'I told him, and he said "I know". I carried it for a year. It weighed as much as one letter.'},
 {who:'ANSELM',if:{done:'13-9'},face:'happy',t:'I wanted to say good morning. That was this morning. Good evening.'},
 {who:'ANSELM',if:{done:'13-9'},face:'calm',t:'Somebody in this town hums while he works. He stops when I come. Please tell him that he need not stop.'},
 {who:'PIP',if:{done:'13-9'},face:'surprised',t:'A boy from the reef wrote to me. Eleven pages. The last one is about a frog.'}],
journal:[
 {stage:'13-1',who:'MARLO',t:'Today we had guests. I showed them everything, and I was silent for two seconds.'},
 {stage:'13-2',who:'MARLO',t:'They found ten warm pieces. I found one too. It was a button.'},
 {stage:'13-3',who:'MARLO',t:'The quarrel is over! Mister Teo told it that it was right. The two chairs look lonely now. I moved them closer.'},
 {stage:'13-4',who:'MARLO',t:'The key was under the mat. We laughed. Brother Anselm laughed too, three minutes later.'},
 {stage:'13-5',who:'MARLO',t:'I did not tell them the way. I bit my sleeve. This robe has a hole now.'},
 {stage:'13-6',who:'MARLO',t:'Old Tuesday has a basket, and I have a new job. I change his towel.'},
 {stage:'13-7',who:'MARLO',t:'She asked me what I hear. I answered, and nobody said "psst".'},
 {stage:'13-8',who:'MARLO',t:'Brother Anselm stood in front of the steps for a long time. I stood beside him for a long time. That also counts as silence.'},
 {stage:'13-9',who:'MARLO',t:'It is quiet. Now they all hear how much I talk. And the oldest one said: "Go on."'}]};
/* all chapters in one book */
(function(){var a=window.CH1,b=window.CH13,k;if(!a||a.with13)return;a.with13=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var T=window.HZAPP&&window.HZAPP.tips,q;if(!T){if(++n>600)clearInterval(t);return}clearInterval(t);for(q in b.tips)if(!T[q])T[q]=b.tips[q]},200)}})();
