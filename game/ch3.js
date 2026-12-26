/* The story of chapter 3, "The Low Side". Same format as ch1.js (all fields: help in ch1.js). Load it AFTER ch1.js and ch2.js: the last lines join it into window.CH1, so that app.js, lobby.js and journal.js find everything.
   One new field in a line: as = the name on the tag (the lady with the keys has a name since 2-7).
   The word of the chapter is "please": Brisa orders, and nobody moves. At the end she asks. The villain offers her the opposite.
   New people: DORCAS CONSTANCE CUTHBERT JORY (full_<name>.webp). Only voices (cam:'place', they are in the picture of the place): BARNABY FATHER WEDDING_CASK MAKEFAST BALLAST. The stone can only say what people have carved into it.
   The red threads: the hand that cut the kites was sorry, the hand that cut the chain was not. "Nobody" has the second key. The iron hand. Bettany's twelfth floor. Pip counts, and then he knocks.
   Pip's count of the families: 4 after 3-1, 46 after 3-4, 54 after 3-5, 61 after 3-6, 60 before 3-8, 61 before 3-9. */
window.CH3={version:1,chapter:'c03',title:'The Low Side',
names:{DORCAS:'Dorcas',CONSTANCE:'Constance',CUTHBERT:'Cuthbert',JORY:'Jory',BARNABY:'Barnaby, the baker',FATHER:'Bettany\'s father',WEDDING_CASK:'The Wedding Cask',MAKEFAST:'Makefast',BALLAST:'The level stone'},
scenes:[
/* ================================================================= 3-1 Everything Rolls */
{id:'sc_301a',kind:'scene',when:'before 3-1',place:'office',bg:'office_morning',light:'morning',music:'calm',lines:[
 {who:'BETTANY',t:'Eleven floors. I have tested them all. All of them are wrong.',face:'calm',side:'r',do:'enters'},
 {who:'BETTANY',t:'The bakery is wrong, and also sticky.',face:'calm',side:'r'},
 {who:'TEO',t:'The chain gave two fingers. Is that a lot?',face:'calm',side:'l',do:'enters'},
 {who:'BARNABY',t:'My oven stands straight! For the first time in thirty years!',face:'happy',side:'r',cam:'place',wait:.4},
 {who:'EDDA',t:'That much.',face:'calm',side:'r',do:'enters'},
 {who:'BRISA',t:'Who lives on the low side?',face:'calm',side:'l',do:'enters'},
 {who:'EDDA',t:'Sixty-one families and one goat. They say that they are coming.',face:'calm',side:'r'},
 {who:'BRISA',t:'When?',face:'calm',side:'l'},
 {who:'EDDA',t:'In a minute.',face:'sad',side:'r',cam:'close',mus:'off',wait:1.1},
 {who:'EDDA',t:'All sixty-one. The same three words.',face:'calm',side:'r'},
 {who:'BRISA',t:'They move today.',face:'angry',side:'l',mus:'calm'},
 {who:'OTTA',t:'Say please, love.',face:'calm',side:'r',do:'enters'},
 {who:'BRISA',t:'They move today. Please.',face:'angry',side:'l'},
 {who:'OTTA',t:'We will work on that.',face:'happy',side:'r'},
 {who:'TEO',t:'Bettany? Line twelve on your list is empty.',face:'calm',side:'l'},
 {who:'BETTANY',t:'That is our floor. I know what it says.',face:'sad',side:'r',cam:'close',wait:.9}]},
{id:'b_3_1_start',kind:'bubble',when:'in 3-1 start',sec:2.6,lines:[
 {who:'BRISA',t:'I know every step in this street. They all moved.',face:'surprised'},
 {who:'TEO',t:'I put my cup down, and it walked away from me.',face:'calm'}]},
{id:'b_3_1_fall',kind:'bubble',when:'in 3-1 first fall',sec:3,lines:[
 {who:'SIGN',t:'Something falls: stand in the gold ring and catch it.',face:'calm'}]},
{id:'b_3_1_caught',kind:'bubble',when:'in 3-1 caught',sec:3,lines:[
 {who:'TEO',t:'I have it! What is it?',face:'surprised'},
 {who:'SIGN',t:'Tap an enemy to throw it.',face:'calm'}]},
{id:'b_3_1_thrown',kind:'bubble',when:'in 3-1 thrown',sec:2.4,lines:[
 {who:'OTTA',t:'Good throw. You bring that back later, dear.',face:'happy'}]},
{id:'b_3_1_missed',kind:'bubble',when:'in 3-1 missed',sec:2.4,lines:[
 {who:'TEO',t:'Sorry! I was not ready for a kitchen.',face:'hurt'}]},
{id:'b_3_1_chalk',kind:'bubble',when:'in 3-1 chalk',sec:2.4,lines:[
 {who:'BRISA',t:'The one with the chalk cross leads them. That one first!',face:'angry'}]},
{id:'b_3_1_cat',kind:'bubble',when:'in 3-1 cat',sec:2.4,lines:[
 {who:'TEO',t:'We do not throw the cat.',face:'surprised'},
 {who:'OTTA',t:'No, dear. We do not throw the cat.',face:'calm'}]},
{id:'b_3_1_bath',kind:'bubble',when:'in 3-1 bath',sec:2.4,lines:[
 {who:'TEO',t:'Is that a bath?',face:'surprised'},
 {who:'BRISA',t:'All four of us! Hold it!',face:'angry'}]},
{id:'b_3_1_bath_thrown',kind:'bubble',when:'in 3-1 bath thrown',sec:2.4,lines:[
 {who:'TEO',t:'I think that somebody was singing in there.',face:'surprised'}]},
{id:'b_3_1_quiet',kind:'bubble',when:'in 3-1 quiet',sec:2.8,lines:[
 {who:'OTTA',t:'His first straight loaf. He does not sell it. He says good night to it.',face:'happy'}]},
{id:'b_3_1_lost',kind:'bubble',when:'in 3-1 lost',sec:2.6,lines:[
 {who:'TEO',t:'Beaten by a kitchen. It is not the first time.',face:'hurt'}]},
{id:'sc_301b',kind:'scene',when:'after 3-1',place:'steps',bg:'steps',light:'day',music:'tense',lines:[
 {who:'BRISA',t:'Sixty-one doors. I knocked at every one of them.',face:'hurt',side:'l'},
 {who:'PIP',t:'Four families came, Captain. I have a box for each.',face:'calm',side:'r',do:'enters'},
 {who:'PIP',t:'Could I knock, too? I have two hands.',face:'happy',side:'r'},
 {who:'BRISA',t:'You write. I knock.',face:'calm',side:'l'},
 {who:'TEO',t:'Captain, I looked through a window. They sit in the kitchen.',face:'surprised',side:'r'},
 {who:'TEO',t:'The bags are packed. They have their coats on. They only do not get up.',face:'surprised',side:'r',cam:'close',wait:.6},
 {who:'BRISA',t:'Who told them to wait?',face:'angry',side:'l'},
 {who:'PIP',t:'The lady from the harbour. She was at every door before you.',face:'calm',side:'r'},
 {who:'PIP',t:'She said: stay where you are. Somebody will come for you.',face:'calm',side:'r'},
 {who:'EDDA',t:'I sent no lady.',face:'surprised',side:'r',do:'enters',mus:'off',wait:.9},
 {who:'PIP',t:'They say that she was very polite. And very tall.',face:'sad',side:'r'},
 {who:'PIP',t:'And she had so many keys.',face:'sad',side:'r',cam:'close',snd:'mat_iron',wait:1.2}]},

/* ================================================================= 3-2 The Chair Stays */
{id:'b_3_2_start',kind:'bubble',when:'in 3-2 start',sec:2.6,lines:[
 {who:'DORCAS',t:'I do not move house at ninety-one. I sit.',face:'proud'},
 {who:'DORCAS',t:'Where the chair goes is not my business.',face:'calm'}]},
{id:'b_3_2_chair',kind:'bubble',when:'in 3-2 chair start',sec:3,lines:[
 {who:'SIGN',t:'Stand behind the chair. Tap it when the white ring is closed.',face:'calm'}]},
{id:'b_3_2_heave',kind:'bubble',when:'in 3-2 heave',sec:2.4,lines:[
 {who:'DORCAS',t:'My husband built this chair. He also pushed it better.',face:'calm'}]},
{id:'b_3_2_three',kind:'bubble',when:'in 3-2 three heaves',sec:2.4,lines:[
 {who:'DORCAS',t:'There! Now you push like somebody who eats.',face:'happy'}]},
{id:'b_3_2_back',kind:'bubble',when:'in 3-2 rolls back',sec:2.4,lines:[
 {who:'DORCAS',t:'I can see my own door again. Hello, door.',face:'calm'}]},
{id:'b_3_2_tea',kind:'bubble',when:'in 3-2 tea',sec:2.4,lines:[
 {who:'DORCAS',t:'That was my tea. Now I am wet and awake.',face:'angry'}]},
{id:'b_3_2_friends',kind:'bubble',when:'in 3-2 own friends',sec:2.4,lines:[
 {who:'OTTA',t:'It rolls over its own friends. We only step aside.',face:'happy'}]},
{id:'b_3_2_half',kind:'bubble',when:'in 3-2 halfway',sec:2.4,lines:[
 {who:'TEO',t:'You never walk? Your shoes are worn through.',face:'surprised'},
 {who:'DORCAS',t:'Look at the hill, young man.',face:'calm'}]},
{id:'b_3_2_top',kind:'bubble',when:'in 3-2 chair top',sec:2.4,lines:[
 {who:'DORCAS',t:'A better view. I always knew that it would come to me.',face:'proud'}]},
{id:'b_3_2_quiet',kind:'bubble',when:'in 3-2 quiet',sec:2.6,lines:[
 {who:'TEO',t:'Forty paper faces. And one hook is still free.',face:'calm'}]},
{id:'b_3_2_lost',kind:'bubble',when:'in 3-2 lost',sec:2.6,lines:[
 {who:'DORCAS',t:'My husband fell down here, too. He got up faster.',face:'calm'}]},
{id:'sc_302b',kind:'scene',when:'after 3-2',place:'steps',bg:'steps',light:'day',music:'calm',lines:[
 {who:'DORCAS',t:'Stop. Here. This is where I live now.',face:'proud',side:'r',do:'enters'},
 {who:'BRISA',t:'In the middle of the street?',face:'surprised',side:'l'},
 {who:'DORCAS',t:'Then I can see everybody who carries badly.',face:'calm',side:'r'},
 {who:'DORCAS',t:'The tall one with the keys said: sit still, somebody will come.',face:'calm',side:'r'},
 {who:'DORCAS',t:'I am ninety-one. I know who comes.',face:'calm',side:'r',cam:'close',wait:.9},
 {who:'DORCAS',t:'I told her to shut the door from the outside.',face:'happy',side:'r'},
 {who:'TEO',t:'Nim has sent you something. It looks worried.',face:'calm',side:'l'},
 {who:'DORCAS',t:'My gold kite! I made all forty of them. Who cut you, little fool?',face:'sad',side:'r'},
 {who:'BRISA',t:'We do not know. Forty strings, all cut in one night.',face:'calm',side:'l'},
 {who:'DORCAS',t:'Look at this end. A small knot, so that it does not fray.',face:'surprised',side:'r'},
 {who:'TEO',t:'Who is careful with a thing that he breaks?',face:'calm',side:'l'},
 {who:'DORCAS',t:'Somebody who is sorry.',face:'sad',side:'r',cam:'close',mus:'off',wait:1},
 {who:'BRISA',t:'There was no knot in my chain.',face:'angry',side:'l',cam:'close',wait:.9}]},

/* ================================================================= 3-3 Forty Years in the Cellar */
{id:'sc_303a',kind:'scene',when:'before 3-3',place:'cellar',bg:'wedding',light:'gold',music:'calm',lines:[
 {who:'CONSTANCE',t:'Mind your head on the beam.',face:'calm',side:'r',do:'enters'},
 {who:'TEO',t:'Ow.',face:'hurt',side:'l'},
 {who:'CONSTANCE',t:'Everybody minds it. After the first time.',face:'happy',side:'r'},
 {who:'BRISA',t:'The water is coming in. That cask must go up.',face:'calm',side:'l'},
 {who:'CONSTANCE',t:'That is the cider for my wedding.',face:'calm',side:'r'},
 {who:'CONSTANCE',t:'He said: I will be back before it is ready.',face:'calm',side:'r'},
 {who:'CONSTANCE',t:'Then he sailed with the sixty ships.',face:'sad',side:'r'},
 {who:'TEO',t:'How long does cider take?',face:'calm',side:'l'},
 {who:'CONSTANCE',t:'One winter.',face:'calm',side:'r',wait:.4},
 {who:'CONSTANCE',t:'That was forty winters ago.',face:'sad',side:'r',cam:'close',wait:1},
 {who:'BRISA',t:'There are two glasses on the shelf. One is full of dust.',face:'calm',side:'l'},
 {who:'CONSTANCE',t:'That one is his.',face:'sad',side:'r'},
 {who:'BRISA',t:'And who drinks from the other one?',face:'surprised',side:'l',cam:'close',wait:.8}]},
{id:'b_3_3_start',kind:'bubble',when:'in 3-3 start',sec:2.6,lines:[
 {who:'CONSTANCE',t:'It lets nobody near it. It waits for the music.',face:'calm'}]},
{id:'b_3_3_mini_start',kind:'bubble',when:'in 3-3 mini start',sec:2.6,lines:[
 {who:'WEDDING_CASK',t:'Nobody drinks before the music.',face:'proud'}]},
{id:'b_3_3_cork',kind:'bubble',when:'in 3-3 cork out',sec:3,lines:[
 {who:'SIGN',t:'The cork is out! Run through it, toward the cask.',face:'calm'}]},
{id:'b_3_3_kick',kind:'bubble',when:'in 3-3 cork kicked',sec:2.2,lines:[
 {who:'TEO',t:'A cork! At last a ball of my size.',face:'happy'}]},
{id:'b_3_3_deep',kind:'bubble',when:'in 3-3 too deep 1',sec:2.4,lines:[
 {who:'OTTA',t:'Too deep! It holds its breath. Now!',face:'happy'}]},
{id:'b_3_3_deep3',kind:'bubble',when:'in 3-3 too deep 3',sec:2.4,lines:[
 {who:'WEDDING_CASK',t:'One does not... kick... a guest of honour.',face:'hurt'}]},
{id:'b_3_3_back',kind:'bubble',when:'in 3-3 cork back',sec:2.4,lines:[
 {who:'WEDDING_CASK',t:'Dressed again. Thank you for waiting.',face:'proud'}]},
{id:'b_3_3_50',kind:'bubble',when:'in 3-3 mini 50%',sec:2.4,lines:[
 {who:'WEDDING_CASK',t:'Somebody has shaken me!',face:'angry'}]},
{id:'b_3_3_foam',kind:'bubble',when:'in 3-3 foam',sec:2.4,lines:[
 {who:'OTTA',t:'Do not drink the floor, Teo.',face:'calm'},
 {who:'TEO',t:'I only looked at it.',face:'hurt'}]},
{id:'b_3_3_quiet',kind:'bubble',when:'in 3-3 quiet',sec:2.8,lines:[
 {who:'OTTA',t:'One paper flower for each guest. Forty years, and not one is dusty.',face:'sad'}]},
{id:'b_3_3_end',kind:'bubble',when:'in 3-3 end',sec:2.6,lines:[
 {who:'WEDDING_CASK',t:'Is it... time?',face:'sad'}]},
{id:'b_3_3_lost',kind:'bubble',when:'in 3-3 lost',sec:2.6,lines:[
 {who:'WEDDING_CASK',t:'You are not on the list.',face:'proud'}]},
{id:'sc_303b',kind:'scene',when:'after 3-3',place:'cellar',bg:'wedding',light:'gold',music:'sad',lines:[
 {who:'CONSTANCE',t:'I untie the ribbon myself. I know the knot.',face:'sad',side:'r',snd:'rope_creak'},
 {who:'CONSTANCE',t:'But there is no music.',face:'sad',side:'r',cam:'close',mus:'off',wait:1.1},
 {who:'TEO',t:'I have music. My sister made the list.',face:'calm',side:'l'},
 {who:'TEO',t:'It is called "Cleaning". She sings on it. Badly, on purpose.',face:'happy',side:'l'},
 {who:'CONSTANCE',t:'Louder, please.',face:'happy',side:'r',mus:'lobby',wait:1.3},
 {who:'OTTA',t:'Forty small glasses. To whom do we drink?',face:'happy',side:'r'},
 {who:'CONSTANCE',t:'To somebody who is late.',face:'calm',side:'r',cam:'close',wait:.8},
 {who:'TEO',t:'I can drink to that. I came by bus.',face:'calm',side:'l'},
 {who:'BRISA',t:'The other glass is frozen. Down to the bottom.',face:'surprised',side:'l',mus:'off',snd:'mat_iron',wait:.9},
 {who:'CONSTANCE',t:'Then she was here tonight. A tall lady. She sits with me.',face:'calm',side:'r'},
 {who:'CONSTANCE',t:'Every winter she says: he will be here in a minute.',face:'calm',side:'r'},
 {who:'OTTA',t:'And you believed her?',face:'sad',side:'r'},
 {who:'CONSTANCE',t:'For ten winters. After that I only liked the company.',face:'sad',side:'r',cam:'close',wait:.8},
 {who:'BRISA',t:'When does she come?',face:'angry',side:'l'},
 {who:'CONSTANCE',t:'When somebody waits.',face:'calm',side:'r'},
 {who:'BRISA',t:'Tonight a whole street waits.',face:'hurt',side:'l',cam:'close',wait:1.1}]},

/* ================================================================= 3-4 Soup for the Low Side */
{id:'sc_304a',kind:'scene',when:'before 3-4',place:'kitchen',bg:'kitchen_gold',light:'gold',music:'calm',lines:[
 {who:'OTTA',t:'They come up for the soup. Then they go down to sleep.',face:'calm',side:'r',do:'enters'},
 {who:'BRISA',t:'I ordered them to stay up here.',face:'angry',side:'l',do:'enters'},
 {who:'OTTA',t:'That is why they go, love.',face:'calm',side:'r'},
 {who:'LEANDER',t:'Mind the step! Grandmother coming through!',face:'happy',side:'r',do:'enters'},
 {who:'LEANDER',t:'I carry people up. Since this morning. Eleven already!',face:'proud',side:'r'},
 {who:'PIP',t:'All eleven are at home again, sir. Down there.',face:'calm',side:'r'},
 {who:'LEANDER',t:'I turn left at the well. And there is the same door.',face:'hurt',side:'r'},
 {who:'TEO',t:'The Captain knows the way, and nobody follows her.',face:'calm',side:'l'},
 {who:'TEO',t:'You get lost, and everybody follows you. So walk last.',face:'calm',side:'l'},
 {who:'LEANDER',t:'Last? But from the back I cannot...',face:'surprised',side:'r'},
 {who:'LEANDER',t:'From the back I can see all of them.',face:'surprised',side:'r',cam:'close',wait:1},
 {who:'LEANDER',t:'Why did nobody ever tell me?',face:'sad',side:'r'},
 {who:'OTTA',t:'You were always in front, dear.',face:'happy',side:'r'},
 {who:'BRISA',t:'So I walk first. And what do I say to them?',face:'calm',side:'l',cam:'close',wait:.7}],
 choice:[
  {t:'Everybody up. Now.',lines:[
   {who:'OTTA',t:'Eat something, and then say it again.',face:'calm',side:'r'},
   {who:'BRISA',t:'I am going up. Does anybody want to come along?',face:'hurt',side:'l',cam:'close',wait:.8},
   {who:'OTTA',t:'There. That did not even bleed.',face:'happy',side:'r'}]},
  {t:'I am going up. Who comes with me?',lines:[
   {who:'OTTA',t:'That was nearly a please.',face:'happy',side:'r'},
   {who:'BRISA',t:'Do not tell Pip.',face:'hurt',side:'l',cam:'close',wait:.5},
   {who:'PIP',t:'I have already written it down.',face:'proud',side:'r'}]}]},
{id:'b_3_4_start',kind:'bubble',when:'in 3-4 start',sec:2.6,lines:[
 {who:'OTTA',t:'My kitchen stands on a crack. Today the floor is a scale.',face:'calm'}]},
{id:'b_3_4_tips',kind:'bubble',when:'in 3-4 room tips',sec:3,lines:[
 {who:'SIGN',t:'The pot rolls to the low side. Stand on the other side.',face:'calm'}]},
{id:'b_3_4_level',kind:'bubble',when:'in 3-4 level',sec:2.4,lines:[
 {who:'TEO',t:'I help by being heavy. That is a new feeling.',face:'happy'}]},
{id:'b_3_4_spilled',kind:'bubble',when:'in 3-4 spilled',sec:2.4,lines:[
 {who:'OTTA',t:'A whole bowl! I saw who that was!',face:'angry'}]},
{id:'b_3_4_supper',kind:'bubble',when:'in 3-4 supper',sec:2.6,lines:[
 {who:'BRISA',t:'It calls them to supper. Turn the front to the bell!',face:'angry'}]},
{id:'b_3_4_note',kind:'bubble',when:'in 3-4 wrong note',sec:2.4,lines:[
 {who:'TEO',t:'It rings with a spoon. It has no tongue.',face:'surprised'},
 {who:'OTTA',t:'Not one of them has a tongue. Who needs so many?',face:'sad'}]},
{id:'b_3_4_half',kind:'bubble',when:'in 3-4 half time',sec:2.4,lines:[
 {who:'OTTA',t:'Half of them have eaten. The other half looks at you.',face:'calm'}]},
{id:'b_3_4_last',kind:'bubble',when:'in 3-4 last bowls',sec:2.4,lines:[
 {who:'OTTA',t:'Last bowls! Stand still, floor!',face:'proud'}]},
{id:'b_3_4_done',kind:'bubble',when:'in 3-4 soup done',sec:2.4,lines:[
 {who:'OTTA',t:'Empty. That is the nicest sound that a pot can make.',face:'happy'}]},
{id:'b_3_4_quiet',kind:'bubble',when:'in 3-4 quiet',sec:2.6,lines:[
 {who:'TEO',t:'The cat from the window. It sleeps in a soup bowl.',face:'happy'}]},
{id:'b_3_4_lost',kind:'bubble',when:'in 3-4 lost',sec:2.6,lines:[
 {who:'OTTA',t:'The floor has eaten. You have not. Once more.',face:'calm'}]},
{id:'sc_304b',kind:'scene',when:'after 3-4',place:'kitchen',bg:'kitchen_gold',light:'night',music:'calm',lines:[
 {who:'PIP',t:'Forty-six, Captain! They walked behind you, all the way up!',face:'proud',side:'r',do:'enters'},
 {who:'LEANDER',t:'And nobody was behind me. I looked. It is very peaceful there.',face:'happy',side:'r'},
 {who:'OTTA',t:'Sit. I crack you some nuts. Where is my iron hand?',face:'calm',side:'r'},
 {who:'TEO',t:'Here is a real nutcracker. Brass. Quite new.',face:'surprised',side:'l'},
 {who:'LEANDER',t:'There is a note. "Thank you for the loan."',face:'surprised',side:'r'},
 {who:'LEANDER',t:'That is her writing.',face:'hurt',side:'r',cam:'close',mus:'off',wait:1},
 {who:'BRISA',t:'She was in this room?',face:'angry',side:'l'},
 {who:'OTTA',t:'A tall lady asked for half a bowl. I gave her a whole one.',face:'calm',side:'r'},
 {who:'TEO',t:'You fed her?',face:'surprised',side:'l'},
 {who:'OTTA',t:'I feed everybody.',face:'calm',side:'r'},
 {who:'OTTA',t:'She did not eat. She held the bowl until it was ice.',face:'sad',side:'r',cam:'close',wait:.9},
 {who:'BRISA',t:'What does she want with that iron hand?',face:'calm',side:'l'},
 {who:'LEANDER',t:'My place is free. She looks for somebody who never lets go.',face:'sad',side:'r'},
 {who:'BRISA',t:'Why does everybody look at me?',face:'surprised',side:'l',cam:'close',wait:1.1}]},

/* ================================================================= 3-5 Seven Doors */
{id:'b_3_5_start',kind:'bubble',when:'in 3-5 start',sec:2.6,lines:[
 {who:'BRISA',t:'Seven doors, and the water is faster than I am.',face:'calm'}]},
{id:'b_3_5_door',kind:'bubble',when:'in 3-5 first door',sec:3,lines:[
 {who:'SIGN',t:'They walk behind you. Lead them to the stairs on the left.',face:'calm'}]},
{id:'b_3_5_queue',kind:'bubble',when:'in 3-5 queue',sec:2.4,lines:[
 {who:'OTTA',t:'Hold the coat in front of you. No, not mine.',face:'calm'}]},
{id:'b_3_5_stairs',kind:'bubble',when:'in 3-5 first stairs',sec:2.4,lines:[
 {who:'LEANDER',t:'Good evening. Mind the step. I walk behind you.',face:'happy'}]},
{id:'b_3_5_back',kind:'bubble',when:'in 3-5 ran back',sec:2.6,lines:[
 {who:'BRISA',t:'They run home! Keep everything away from the queue!',face:'surprised'}]},
{id:'b_3_5_water1',kind:'bubble',when:'in 3-5 water 1',sec:2.4,lines:[
 {who:'TEO',t:'The water took a house. It did not even knock.',face:'surprised'}]},
{id:'b_3_5_water3',kind:'bubble',when:'in 3-5 water 3',sec:2.4,lines:[
 {who:'BRISA',t:'Quick. But do not run. When we run, they run.',face:'calm'}]},
{id:'b_3_5_goat',kind:'bubble',when:'in 3-5 goat',sec:3,lines:[
 {who:'TEO',t:'Why does it look at me like that?',face:'surprised'},
 {who:'SIGN',t:'The goat runs away from you. Go to its other side.',face:'calm'}]},
{id:'b_3_5_goat_home',kind:'bubble',when:'in 3-5 goat home',sec:2.4,lines:[
 {who:'OTTA',t:'It likes you, dear.',face:'happy'},
 {who:'TEO',t:'It is eating my coat.',face:'hurt'}]},
{id:'b_3_5_quiet',kind:'bubble',when:'in 3-5 quiet',sec:2.6,lines:[
 {who:'OTTA',t:'A table for five. It swam out with the candle still lit.',face:'sad'}]},
{id:'b_3_5_lost',kind:'bubble',when:'in 3-5 lost',sec:2.6,lines:[
 {who:'TEO',t:'Wet and cold. And a goat saw everything.',face:'hurt'}]},
{id:'sc_305b',kind:'scene',when:'after 3-5',place:'flood',bg:'flood',light:'night',music:'tense',lines:[
 {who:'PIP',t:'Seven doors, seven families. That was the street, Captain.',face:'proud',side:'l',do:'enters'},
 {who:'BETTANY',t:'Eight. The dark one is ours.',face:'calm',side:'r',do:'enters',cam:'close',wait:.7},
 {who:'BRISA',t:'Harbour Guard! Open, please!',face:'calm',side:'l',snd:'door',wait:.6},
 {who:'LUCASTA',as:'A voice',t:'In a minute.',face:'calm',side:'r',cam:'place',black:1,mus:'off',snd:'mat_iron',wait:1.4},
 {who:'BETTANY',t:'That is not Mama.',face:'surprised',side:'r',cam:'close',black:1,wait:1},
 {who:'FATHER',t:'Come in, Captain! We are ready. We are only waiting for somebody.',face:'happy',side:'r',cam:'place',do:'rime',wait:.5},
 {who:'TEO',t:'The water is up to their knees. And they smile.',face:'surprised',side:'l'},
 {who:'BRISA',t:'Get up! All of you!',face:'angry',side:'l'},
 {who:'LUCASTA',as:'Lucasta',t:'Do not get up. Nothing moves in here. That is the good part.',face:'calm',side:'r',snd:'mat_iron',wait:.6},
 {who:'LUCASTA',as:'Lucasta',t:'Tonight they are not afraid. When did you last give them that, Captain?',face:'calm',side:'r',cam:'close'},
 {who:'BRISA',t:'My feet. I cannot...',face:'hurt',side:'l',wait:.6},
 {who:'BETTANY',t:'Quiet, please. I am testing.',face:'calm',side:'r',cam:'close',wait:.9},
 {who:'BETTANY',t:'Twelve. This floor is wrong, too.',face:'sad',side:'r',cam:'place',do:'marble',wait:1.6},
 {who:'FATHER',t:'Careful! Your marble!',face:'surprised',side:'r',cam:'place',snd:'coin',wait:.3},
 {who:'BETTANY',t:'Papa always catches it.',face:'happy',side:'r',cam:'close',wait:.7},
 {who:'TEO',t:'Sir? You are standing.',face:'surprised',side:'l',do:'melt',mus:'cave'},
 {who:'LUCASTA',as:'Lucasta',t:'A marble. I must write that down.',face:'surprised',side:'r',wait:.7},
 {who:'PIP',t:'Madam? You have something open in my book.',face:'hurt',side:'l',cam:'close',wait:.5},
 {who:'PIP',t:'One question. One answer: in a minute. That was 4,312 minutes ago.',face:'calm',side:'l'},
 {who:'LUCASTA',as:'Lucasta',t:'You counted. Nobody has ever counted.',face:'surprised',side:'r',cam:'close',mus:'off',wait:1.3},
 {who:'BRISA',t:'So answer. Who cut my chain?',face:'angry',side:'l'},
 {who:'LUCASTA',as:'Lucasta',t:'Your cave was opened with a key. Who has the second one?',face:'calm',side:'r'},
 {who:'BRISA',t:'Nobody. For ten years.',face:'sad',side:'l',wait:.6},
 {who:'LUCASTA',as:'Lucasta',t:'Then you have your answer, Captain. Nobody cut your chain.',face:'calm',side:'r',cam:'close',wait:1.4},
 {who:'LUCASTA',as:'Lucasta',t:'Good night, Mr Tansey. You keep a very good book.',face:'calm',side:'r',do:'leaves',snd:'mat_iron'},
 {who:'PIP',t:'I did not tell her my name.',face:'surprised',side:'l',cam:'close',wait:1}]},

/* ================================================================= 3-6 Seven Ships */
{id:'b_3_6_start',kind:'bubble',when:'in 3-6 start',sec:2.8,lines:[
 {who:'TEO',t:'Who ties a house to a post?',face:'surprised'},
 {who:'OTTA',t:'Harbour people, dear. When they are afraid, they make a knot.',face:'calm'}]},
{id:'b_3_6_mini_start',kind:'bubble',when:'in 3-6 mini start',sec:3,lines:[
 {who:'MAKEFAST',t:'Rosie. Tilly. Old Fred. All seven in. Nobody sails today.',face:'calm'},
 {who:'SIGN',t:'Walk against a rope and stay there. It throws the team.',face:'calm'}]},
{id:'b_3_6_sling',kind:'bubble',when:'in 3-6 first sling',sec:2.4,lines:[
 {who:'TEO',t:'I fly! Do not tell Nim!',face:'surprised'}]},
{id:'b_3_6_door1',kind:'bubble',when:'in 3-6 door 1',sec:2.4,lines:[
 {who:'MAKEFAST',t:'Rosie! Rosie has come loose!',face:'surprised'}]},
{id:'b_3_6_door4',kind:'bubble',when:'in 3-6 door 4',sec:2.4,lines:[
 {who:'MAKEFAST',t:'Three. I had seven. Stay with me, Fred.',face:'sad'}]},
{id:'b_3_6_loop',kind:'bubble',when:'in 3-6 loop back',sec:2.4,lines:[
 {who:'MAKEFAST',t:'That is a good knot. Who made this?',face:'proud'}]},
{id:'b_3_6_50',kind:'bubble',when:'in 3-6 mini 50%',sec:2.6,lines:[
 {who:'MAKEFAST',t:'Then you! Four small ships! Come in, come in!',face:'angry'}]},
{id:'b_3_6_quiet',kind:'bubble',when:'in 3-6 quiet',sec:2.8,lines:[
 {who:'BRISA',t:'Sixty rings for sixty ships. Somebody still polishes one of them.',face:'sad'}]},
{id:'b_3_6_end',kind:'bubble',when:'in 3-6 end',sec:2.6,lines:[
 {who:'MAKEFAST',t:'None. None in.',face:'sad'}]},
{id:'b_3_6_lost',kind:'bubble',when:'in 3-6 lost',sec:2.6,lines:[
 {who:'MAKEFAST',t:'Tied up. Dry. Good night, little ships.',face:'happy'}]},
{id:'sc_306b',kind:'scene',when:'after 3-6',place:'yard',bg:'anchoryard',light:'day',music:'calm',lines:[
 {who:'MAKEFAST',t:'None in. My harbour is empty.',face:'sad',side:'r',cam:'place',wait:.6},
 {who:'CONSTANCE',t:'They are up the hill, old friend. All of them. All in.',face:'calm',side:'r',do:'enters'},
 {who:'MAKEFAST',t:'All safe in harbour?',face:'surprised',side:'r',cam:'place',wait:.7},
 {who:'CONSTANCE',t:'All safe in harbour.',face:'sad',side:'r',cam:'close',snd:'rope_creak',wait:1},
 {who:'PIP',t:'Sixty-one, Captain! The page is full!',face:'proud',side:'r',do:'enters'},
 {who:'BRISA',t:'Count ag... No. I believe you, Pip.',face:'happy',side:'l',wait:.5},
 {who:'CUTHBERT',t:'Captain? I must report a theft. I am so sorry.',face:'hurt',side:'r',do:'enters'},
 {who:'CUTHBERT',t:'Somebody has stolen the level stone.',face:'sad',side:'r'},
 {who:'OTTA',t:'It is as high as a house, dear.',face:'surprised',side:'r'},
 {who:'CUTHBERT',t:'I know. I only have the form for small thefts.',face:'sad',side:'r'},
 {who:'TEO',t:'There is a groove in the street. It goes down.',face:'calm',side:'l'},
 {who:'BRISA',t:'Nobody stole it. It left.',face:'surprised',side:'l',cam:'close',wait:.8},
 {who:'CUTHBERT',t:'Stolen by: nobody. Shall I write that?',face:'calm',side:'r'},
 {who:'BRISA',t:'Not that word. Not today.',face:'angry',side:'l'},
 {who:'DORCAS',t:'It is heavy, it is stubborn, and it wants to help. My husband was the same.',face:'calm',side:'r'},
 {who:'BRISA',t:'The water is down there. Now the stone, too. Then we tip over.',face:'hurt',side:'l',cam:'close',wait:.9}]},

/* ================================================================= 3-7 The Old Cistern */
{id:'b_3_7_start',kind:'bubble',when:'in 3-7 start',sec:2.8,lines:[
 {who:'TEO',t:'There is a lake under your town. Did you know?',face:'surprised'},
 {who:'OTTA',t:'We knew. We preferred to call it damp.',face:'calm'}]},
{id:'b_3_7_wave1',kind:'bubble',when:'in 3-7 wave 1',sec:3.2,lines:[
 {who:'SIGN',t:'Lead them into the channel. Step out, then tap the wheel.',face:'calm'}]},
{id:'b_3_7_wheel1',kind:'bubble',when:'in 3-7 wheel 1',sec:2.4,lines:[
 {who:'TEO',t:'Eighty years, and it turns. My printer lasted two.',face:'happy'}]},
{id:'b_3_7_washed',kind:'bubble',when:'in 3-7 washed',sec:2.4,lines:[
 {who:'OTTA',t:'There they go. They needed a wash.',face:'happy'}]},
{id:'b_3_7_team',kind:'bubble',when:'in 3-7 washed team',sec:2.4,lines:[
 {who:'TEO',t:'That was us. We did that to us.',face:'hurt'}]},
{id:'b_3_7_rollick',kind:'bubble',when:'in 3-7 rollick back',sec:2.4,lines:[
 {who:'BRISA',t:'Return it to the cellar.',face:'proud'}]},
{id:'b_3_7_high',kind:'bubble',when:'in 3-7 high water',sec:2.6,lines:[
 {who:'BRISA',t:'It runs to the high side. Listen.',face:'calm'}]},
{id:'b_3_7_quiet',kind:'bubble',when:'in 3-7 quiet',sec:2.6,lines:[
 {who:'OTTA',t:'A paper boat. Leave it, dear. Soon it gets its wave.',face:'happy'}]},
{id:'b_3_7_lost',kind:'bubble',when:'in 3-7 lost',sec:2.6,lines:[
 {who:'TEO',t:'I drank some of it. It is older than my grandmother.',face:'hurt'}]},
{id:'sc_307b',kind:'scene',when:'after 3-7',place:'cistern',bg:'cistern',light:'night',music:'calm',lines:[
 {who:'TEO',t:'The goat has eaten my bus ticket.',face:'calm',side:'r'},
 {who:'BRISA',t:'Was it important?',face:'calm',side:'l'},
 {who:'TEO',t:'It was a return.',face:'sad',side:'r',cam:'close',wait:1.1},
 {who:'TEO',t:'But look here, on my phone. "Ina is typing."',face:'calm',side:'r'},
 {who:'BRISA',t:'Who is Ina?',face:'calm',side:'l'},
 {who:'TEO',t:'My sister. She has been typing for nine days.',face:'happy',side:'r'},
 {who:'TEO',t:'So it is a very long letter. Or she fell asleep on it.',face:'happy',side:'r'},
 {who:'BRISA',t:'Let her type. I would wait ten years for one word.',face:'sad',side:'l',cam:'close',mus:'off',wait:1.3},
 {who:'NIM',t:'Captain! This hall has ribs. Who builds a cellar with ribs?',face:'surprised',side:'r',do:'enters',mus:'calm'},
 {who:'NIM',t:'And a wheel that moves the water. On a ship we call that trim.',face:'calm',side:'r'},
 {who:'BRISA',t:'This is not a ship, Nim.',face:'calm',side:'l'},
 {who:'NIM',t:'No. A pity. She would be a beauty.',face:'calm',side:'r',wait:.9},
 {who:'PIP',t:'Captain. Sixty.',face:'hurt',side:'r',do:'enters',mus:'off',wait:.8},
 {who:'BRISA',t:'It was sixty-one.',face:'surprised',side:'l'},
 {who:'PIP',t:'Bettany\'s father went back down. For nine suitcases.',face:'sad',side:'r'},
 {who:'PIP',t:'And she went to fetch him. She gave me her list.',face:'sad',side:'r',cam:'close',wait:.7},
 {who:'BRISA',t:'And where is the stone?',face:'angry',side:'l'},
 {who:'PIP',t:'On the same stair.',face:'hurt',side:'r',cam:'close',snd:'stone_break',wait:1}]},

/* ================================================================= 3-8 The Stone Comes Down */
{id:'sc_308a',kind:'scene',when:'before 3-8',place:'stair',bg:'longstair',light:'gold',music:'tense',lines:[
 {who:'BALLAST',t:'MIND THE STEP.',face:'calm',side:'r',cam:'place',do:'ground_jumps',snd:'stone_break',wait:.6},
 {who:'LEANDER',t:'That is what I always say!',face:'surprised',side:'r'},
 {who:'DORCAS',t:'It stood on the stone before you were born, boy.',face:'calm',side:'r',do:'enters'},
 {who:'TEO',t:'The stone can talk?',face:'surprised',side:'l'},
 {who:'DORCAS',t:'It can read. It says what people have carved into it.',face:'calm',side:'r'},
 {who:'BRISA',t:'I go down alone. I need doors. Somewhere to step aside.',face:'calm',side:'l'},
 {who:'PIP',t:'There is somebody behind every door, Captain. They went back to open for you.',face:'proud',side:'r',do:'enters'},
 {who:'BRISA',t:'Who gave that order?',face:'surprised',side:'l'},
 {who:'PIP',t:'No order. I knocked. I did not write it down first.',face:'calm',side:'r'},
 {who:'PIP',t:'I said please.',face:'happy',side:'r',cam:'close',wait:.7},
 {who:'BRISA',t:'And that works?',face:'surprised',side:'l',cam:'close',wait:.9},
 {who:'PIP',t:'At sixty doors, Captain.',face:'proud',side:'r'}]},
{id:'b_3_8_start',kind:'bubble',when:'in 3-8 start',sec:2.4,lines:[
 {who:'BRISA',t:'Bettany is down there. All of us. Run!',face:'angry'}]},
{id:'b_3_8_comes',kind:'bubble',when:'in 3-8 stone comes',sec:3,lines:[
 {who:'SIGN',t:'The stone comes! Tap a door early. It needs a moment to open.',face:'calm'}]},
{id:'b_3_8_door',kind:'bubble',when:'in 3-8 door opens',sec:2.4,lines:[
 {who:'BARNABY',t:'In with you! Mind the dough!',face:'happy'}]},
{id:'b_3_8_sorry1',kind:'bubble',when:'in 3-8 sorry 1',sec:2.6,lines:[
 {who:'BALLAST',t:'SORRY, ANNA.',face:'sad'},
 {who:'TEO',t:'Who is Anna?',face:'surprised'}]},
{id:'b_3_8_sorry3',kind:'bubble',when:'in 3-8 sorry 3',sec:2.8,lines:[
 {who:'BALLAST',t:'SORRY, ANNA.',face:'sad'},
 {who:'OTTA',t:'I knew Anna. She married the other one.',face:'calm'}]},
{id:'b_3_8_touched',kind:'bubble',when:'in 3-8 touched',sec:2.4,lines:[
 {who:'TEO',t:'It pushed me down the hill. Very gently. With a house.',face:'hurt'}]},
{id:'b_3_8_flat',kind:'bubble',when:'in 3-8 rolled flat',sec:2.4,lines:[
 {who:'OTTA',t:'That one is a carpet now.',face:'happy'}]},
{id:'b_3_8_quiet',kind:'bubble',when:'in 3-8 quiet',sec:2.8,lines:[
 {who:'TEO',t:'It scratches the names off. It is losing its words.',face:'sad'}]},
{id:'b_3_8_house',kind:'bubble',when:'in 3-8 last house',sec:2.6,lines:[
 {who:'BETTANY',t:'Here they are. Here are the suitcases. They never listen.',face:'calm'}]},
{id:'b_3_8_lost',kind:'bubble',when:'in 3-8 lost',sec:2.6,lines:[
 {who:'TEO',t:'It said sorry. I believe it.',face:'hurt'}]},

/* ================================================================= 3-9 Ballast */
{id:'sc_309',kind:'scene',when:'before 3-9',place:'lowsquare',bg:'lowsquare',light:'night',music:'tense',lines:[
 {who:'PIP',t:'Sixty-one, Captain. And nine suitcases. One was empty.',face:'happy',side:'r',do:'enters'},
 {who:'BETTANY',t:'He carried it anyway.',face:'calm',side:'r',do:'enters'},
 {who:'BALLAST',t:'EVERYBODY HOME BY DARK.',face:'calm',side:'r',cam:'place',snd:'stone_break',wait:.6},
 {who:'TEO',t:'It lies down below the houses. It wants to catch them.',face:'surprised',side:'l'},
 {who:'OTTA',t:'And it pulls the whole town after it.',face:'sad',side:'r'},
 {who:'BRISA',t:'There is an iron hand in my pocket. And my bread is gone.',face:'surprised',side:'l',cam:'close',mus:'off',snd:'mat_iron',wait:1.2},
 {who:'LUCASTA',as:'Lucasta',t:'Your thirty levels, Captain. They are in there. One click.',face:'calm',side:'r',cam:'place',do:'rime',wait:1},
 {who:'LUCASTA',as:'Lucasta',t:'You could hold the stone. And every door. With one hand.',face:'calm',side:'r',cam:'place'},
 {who:'BRISA',t:'What does it cost?',face:'hurt',side:'l',cam:'close',wait:.8},
 {who:'LUCASTA',as:'Lucasta',t:'One word. You hardly use it.',face:'calm',side:'r',cam:'place',snd:'mat_iron',wait:.6},
 {who:'BRISA',t:'Which word?',face:'calm',side:'l',cam:'close'},
 {who:'LUCASTA',as:'Lucasta',t:'Please.',face:'calm',side:'r',cam:'place',wait:1.6},
 {who:'TEO',t:'Captain? Who are you talking to?',face:'surprised',side:'r',do:'melt',mus:'cave',wait:.8},
 {who:'BRISA',t:'Nobody.',face:'hurt',side:'l',cam:'close',wait:1.2}]},
{id:'b_3_9_start',kind:'bubble',when:'in 3-9 boss start',sec:3,lines:[
 {who:'BALLAST',t:'MIND THE STEP.',face:'calm'},
 {who:'SIGN',t:'It always rolls below you. Stand so that a gutter is there.',face:'calm'}]},
{id:'b_3_9_below',kind:'bubble',when:'in 3-9 below you',sec:2.4,lines:[
 {who:'TEO',t:'It wants to catch me. I am not falling!',face:'surprised'}]},
{id:'b_3_9_gutter',kind:'bubble',when:'in 3-9 gutter',sec:2.8,lines:[
 {who:'SIGN',t:'It sits in the gutter. Tap the wedge!',face:'calm'}]},
{id:'b_3_9_wedge1',kind:'bubble',when:'in 3-9 wedge 1',sec:2.4,lines:[
 {who:'OTTA',t:'It sits! Now, all of you!',face:'happy'}]},
{id:'b_3_9_wedge2',kind:'bubble',when:'in 3-9 wedge 2',sec:2.4,lines:[
 {who:'BRISA',t:'It takes four of us for one wedge.',face:'hurt'}]},
{id:'b_3_9_creaks',kind:'bubble',when:'in 3-9 creaks',sec:2.6,lines:[
 {who:'BRISA',t:'The houses! It is too heavy down there. Go up the slope!',face:'angry'}]},
{id:'b_3_9_house',kind:'bubble',when:'in 3-9 house breaks',sec:2.6,lines:[
 {who:'BALLAST',t:'SORRY, ANNA.',face:'sad'}]},
{id:'b_3_9_65',kind:'bubble',when:'in 3-9 65%',sec:2.6,lines:[
 {who:'BALLAST',t:'EVERYBODY HOME. EVERYBODY HOME.',face:'calm'}]},
{id:'b_3_9_nets',kind:'bubble',when:'in 3-9 nets',sec:2.6,lines:[
 {who:'TEO',t:'It puts a shawl around us. That is kind. I cannot breathe.',face:'hurt'}]},
{id:'b_3_9_30',kind:'bubble',when:'in 3-9 30%',sec:2.6,lines:[
 {who:'BALLAST',t:'NO PLAYING AT THE EDGE.',face:'angry'}]},
{id:'b_3_9_railing',kind:'bubble',when:'in 3-9 railing',sec:2.4,lines:[
 {who:'TEO',t:'The railing is gone. Hello, nothing.',face:'surprised'}]},
{id:'b_3_9_held',kind:'bubble',when:'in 3-9 held',sec:2.8,lines:[
 {who:'BALLAST',t:'DO NOT LEAN ON THE STONE.',face:'calm'},
 {who:'OTTA',t:'You are leaning on us, dear.',face:'calm'}]},
{id:'b_3_9_10',kind:'bubble',when:'in 3-9 10%',sec:2.8,lines:[
 {who:'LUCASTA',as:'Lucasta',t:'One click, Captain.',face:'calm'},
 {who:'BRISA',t:'Not now!',face:'hurt'}]},
{id:'b_3_9_end',kind:'bubble',when:'in 3-9 end',sec:2.8,lines:[
 {who:'BALLAST',t:'I... WAS... HERE...',face:'sad'}]},
{id:'b_3_9_lost',kind:'bubble',when:'in 3-9 lost',sec:2.6,lines:[
 {who:'BALLAST',t:'COME BACK SOON.',face:'happy'}]},
{id:'sc_309a',kind:'scene',when:'after 3-9',place:'lowsquare',bg:'lowsquare',light:'night',music:'sad',order:1,lines:[
 {who:'TEO',t:'It lies quiet. But the town still leans.',face:'calm',side:'r'},
 {who:'BRISA',t:'It must go up the hill. Step back, all of you.',face:'hurt',side:'l'},
 {who:'OTTA',t:'Love. That is my nutcracker.',face:'surprised',side:'r',mus:'off',snd:'mat_iron',wait:1},
 {who:'BRISA',t:'My thirty levels are in it. I can carry the stone alone.',face:'sad',side:'l',cam:'close'},
 {who:'BRISA',t:'And I never need to ask anybody again.',face:'hurt',side:'l',cam:'close',wait:1.1},
 {who:'BETTANY',t:'That is sad.',face:'calm',side:'r',cam:'close',wait:.9},
 {who:'BRISA',t:'Yes.',face:'sad',side:'l',cam:'close',wait:1.2},
 {who:'BRISA',t:'I do not want to do this alone.',face:'sad',side:'l',cam:'close',wait:.9},
 {who:'BRISA',t:'Please.',face:'sad',side:'l',cam:'close',wait:1.5},
 {who:'PIP',t:'Captain! Lamps on the stair! They are all coming down!',face:'surprised',side:'r',cam:'place',do:'lamps',mus:'lobby',wait:1.6},
 {who:'DORCAS',t:'She said it! Push me to the front. I want to see who pulls badly.',face:'happy',side:'r',do:'enters'},
 {who:'BALLAST',t:'TOGETHER. T AND ANNA.',face:'happy',side:'r',cam:'place',do:'ground_jumps',snd:'rope_creak',wait:.8},
 {who:'TEO',t:'It goes up! And the floor comes up with it!',face:'happy',side:'r'},
 {who:'TEO',t:'In the bowl! Quick, a wedge! Something that never lets go!',face:'surprised',side:'r'},
 {who:'BRISA',t:'I have something like that.',face:'happy',side:'l',cam:'close',wait:1.1}]},
{id:'sc_309b',kind:'scene',when:'after 3-9',place:'levelsquare',bg:'levelsquare',light:'night',music:'calm',order:2,lines:[
 {who:'OTTA',t:'At last it holds somebody who wants to be held.',face:'happy',side:'r',do:'enters',snd:'gear_up'},
 {who:'BALLAST',t:'I WAS HERE.',face:'calm',side:'r',cam:'place',do:'carved',mus:'off',wait:2.4},
 {who:'PIP',t:'There is more of it, quite low. "Edda, age 6."',face:'surprised',side:'r',cam:'place',do:'carved_low',wait:.8},
 {who:'EDDA',t:'That is a common name.',face:'calm',side:'r',do:'enters',mus:'calm'},
 {who:'TEO',t:'There is a sign. It says that nobody may write on the stone.',face:'calm',side:'l'},
 {who:'EDDA',t:'I put it up.',face:'proud',side:'r'},
 {who:'OTTA',t:'When was that, dear?',face:'happy',side:'r'},
 {who:'EDDA',t:'When I was seven.',face:'calm',side:'r',cam:'close',wait:.8},
 {who:'BETTANY',t:'Quiet, please. I am testing.',face:'calm',side:'r',do:'enters',mus:'off',wait:.8},
 {who:'BETTANY',t:'It stays.',face:'happy',side:'r',cam:'close',do:'carved_off',wait:1.8},
 {who:'BARNABY',t:'My oven is crooked again!',face:'sad',side:'r',cam:'place',mus:'calm',wait:.4},
 {who:'JORY',t:'The isle is level. The chain is not well.',face:'calm',side:'r',do:'enters'},
 {who:'JORY',t:'That cracked link needs a rope beside it. A long one.',face:'calm',side:'r'},
 {who:'BRISA',t:'Only the old mill made such a rope. It has been shut for six years.',face:'calm',side:'l'},
 {who:'JORY',t:'Then who had a lamp in there last night?',face:'calm',side:'r',cam:'close',wait:.8},
 {who:'JORY',t:'And there was one in your old house.',face:'calm',side:'r',do:'far_lamp',mus:'off',wait:1.2},
 {who:'BRISA',t:'Nobody lives there.',face:'surprised',side:'l'},
 {who:'TEO',t:'Nobody. Again.',face:'sad',side:'r',cam:'close',wait:1},
 {who:'CONSTANCE',t:'Somebody buys the oil for that lamp. At my window, at night.',face:'calm',side:'r',do:'enters'},
 {who:'CONSTANCE',t:'I never asked. I thought that it was you, Captain.',face:'surprised',side:'r'},
 {who:'BRISA',t:'I have not been in that house for ten years.',face:'hurt',side:'l',cam:'close',wait:1.4}]}
],
/* one line on the screen "Not today" (HZAPP.tips) */
tips:{'3-1':'Stand in the gold ring until it closes. Then throw. The one with the chalk cross goes first.','3-2':'Tap the chair when the ring is closed. Three good ones, and you are half way up.','3-3':'Run through the cork, straight at the cask. With the cork too deep inside it cannot move.','3-4':'Look at the pot, not at the enemies. Fight on the high side of the room.','3-5':'Two families at once are enough. Keep the enemies away from the end of the queue.','3-6':'Go to the same height as the post, lean into the rope, and wait.','3-7':'Stand behind the channel. They come through it. Then tap the wheel.','3-8':'Knock when the lamps shake, not when you see the stone.','3-9':'The stone is always just below you. So stand above a gutter, and tap the wedge.'},
home:[
 {who:'BRISA',if:{done:'3-1',not_done:'3-4'},face:'hurt',t:'I knocked at sixty-one doors. My hand says that it was more.'},
 {who:'BRISA',if:{done:'3-2'},face:'calm',t:'Dorcas says that I stand like a coat rack. She means it kindly. I think.'},
 {who:'BRISA',if:{done:'3-4',not_done:'3-9'},face:'surprised',t:'They walked behind me. I did not order it. I looked round four times.'},
 {who:'BRISA',if:{done:'3-5',not_done:'3-9'},face:'sad',t:'Nobody has the second key. I have said that for ten years. Now I hear it.'},
 {who:'BRISA',if:{done:'3-9'},face:'happy',t:'Please pass the salt. You see? I practise.'},
 {who:'BRISA',if:{done:'3-9'},face:'sad',t:'You can see our old house from the tower. I never look. I looked.'},
 {who:'TEO',if:{done:'3-5'},face:'calm',t:'The goat has no name. It answers to "no" and to "my shoe".'},
 {who:'TEO',if:{done:'3-7'},face:'happy',t:'Ina is typing. Still. She has never thought about anything for so long.'},
 {who:'TEO',if:{done:'3-9'},face:'proud',t:'I pulled a house-high stone up a hill. With sixty-one families. And a goat, against us.'},
 {who:'OTTA',if:{done:'3-3'},face:'happy',t:'Constance took the paper flowers down. The wall behind them is lovely.'},
 {who:'OTTA',if:{done:'3-4'},face:'calm',t:'I washed that frozen bowl three times. It is still cold. I keep it for ice.'},
 {who:'OTTA',if:{done:'3-9'},face:'happy',t:'She said please to me this morning. I dropped the pan.'},
 {who:'LEANDER',if:{hero:'leander',done:'3-4'},face:'happy',t:'I walk last now. You would not believe how many people have a back.'},
 {who:'LEANDER',if:{hero:'leander',done:'3-9'},face:'sad',t:'My iron hand lies under that stone. I said good night to it. It did not let go.'},
 {who:'MARIT',if:{hero:'marit',done:'3-9'},face:'proud',t:'I sang while they pulled. The stone knew the song. Somebody had carved it.'}],
journal:[
 {stage:'3-1',who:'PIP',t:'Caught: onions, one chair, one cat. Returned: one chair, one cat. We had onion soup.'},
 {stage:'3-2',who:'PIP',t:'Mrs Pennyfold gave me a mark for my cap. Four out of ten. Her husband had six.'},
 {stage:'3-3',who:'PIP',t:'Mr Teo owns a box with his sister in it. She sings. I saluted the box.'},
 {stage:'3-4',who:'PIP',t:'The Captain asked. I wrote down the time, the place and the weather.'},
 {stage:'3-5',who:'PIP',t:'Question to the lady, still open. Minutes: 4,312. I have started a second page.'},
 {stage:'3-6',who:'PIP',t:'The post stands at the top of the hill now and holds the hand rope. It counts everybody. So do I. We agree.'},
 {stage:'3-7',who:'PIP',t:'The paper boat sailed at ten to four. I waved. It was a report on my own time.'},
 {stage:'3-8',who:'PIP',t:'I knocked at sixty doors first, and I wrote it down afterwards. This is afterwards. My hand hurts. It is a good hand.'},
 {stage:'3-9',who:'PIP',t:'All pulled: sixty-one families, four guards, one goat (the wrong way). There is no box for "please". I drew a big one.'}]};
/* pictures of the story. do: 'marble' = a green marble rolls over the table and falls; 'melt' = the frost of 'rime' goes away; 'lamps' = lamps come down the stair; 'carved' = the carved words fill with blue light, 'carved_low' = the line below them, 'carved_off' = both go dark; 'far_lamp' = one small warm window far away. el = the box of the scene. 'rime' and 'leaves' come from ch2.js */
window.CH3.fx=(function(){
  /* the canvas is a child of the picture of the place: it moves with it, and the people stand in front of it */
  function layer(el){var r=el.querySelector('.hzt-back')||el.querySelector('.hzt-fx')||el,W=r.clientWidth||1100,H=r.clientHeight||540,c=document.createElement('canvas'),k=Math.min(1,1100/W);c.width=Math.round(W*k);c.height=Math.round(H*k);c.className='c3-fx';c.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;transition:opacity 1.2s';r.appendChild(c);return c}
  function run(c,sec,draw,hold){var g=c.getContext('2d'),t0=0,u=c.height/540;function go(t){if(!c.isConnected)return;if(!t0)t0=t;var T=(t-t0)/1000;g.clearRect(0,0,c.width,c.height);g.save();g.scale(u,u);draw(g,Math.min(T,sec),c.width/u,T);g.restore();if(T<sec||hold&&T<90)requestAnimationFrame(go);else{c.style.opacity=0;setTimeout(function(){if(c.parentNode)c.parentNode.removeChild(c)},1300)}}requestAnimationFrame(go);return c}
  function glow(g,x,y,r,a,col){var q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+col+','+a+')');q.addColorStop(.35,'rgba('+col+','+a*.35+')');q.addColorStop(1,'rgba('+col+',0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
  function marble(el){return run(layer(el),3.1,function(g,T,W){
    /* rolls slowly, gets faster (the floor is crooked), leaves the table at x 60%, a hand of light catches it */
    var p=Math.min(1,T/2.35),x=W*(.30+.32*p*p),y=352+10*p,f=Math.max(0,T-2.35);if(f){x+=f*W*.16;y+=f*f*420}
    if(y>470){return}
    g.fillStyle='rgba(10,8,24,.45)';if(!f){g.beginPath();g.ellipse(x+5,y+17,19,5,0,0,7);g.fill()}
    glow(g,x,y,58,.42,'120,255,170');g.save();g.translate(x,y);var b=g.createRadialGradient(-6,-7,2,0,0,17);b.addColorStop(0,'#e9fff0');b.addColorStop(.25,'#7be8a2');b.addColorStop(.75,'#1f8f56');b.addColorStop(1,'#0c4a30');g.fillStyle=b;g.beginPath();g.arc(0,0,17,0,7);g.fill();
    g.rotate((x-W*.3)/17);g.strokeStyle='rgba(235,255,220,.75)';g.lineWidth=3;g.beginPath();g.arc(-3,2,9,.3,2.5);g.stroke();g.strokeStyle='rgba(20,60,50,.6)';g.lineWidth=2.4;g.beginPath();g.arc(4,-2,9,3.4,5.4);g.stroke();g.restore();g.strokeStyle='#1c1626';g.lineWidth=2;g.beginPath();g.arc(x,y,17,0,7);g.stroke()})}
  function lamps(el){var L=[],q=7;function R(){q=(q*16807)%2147483647;return q/2147483647}
    /* sixty-one lamps come down the stair (upper left) and spread over the square: every lamp has its own start and its own place */
    for(var i=0;i<61;i++){var row=i%4;L.push({t:i*.085+R()*.35,x:.05+.60*((i*.618)%1),y:352-row*17+R()*8,k:1.05-row*.16,o:R()*30-15,p:R()*6})}
    L.sort(function(a,b){return a.y-b.y});
    var c=run(layer(el),9,function(g,T,W,t){g.globalCompositeOperation='lighter';for(var i=0;i<L.length;i++){var l=L[i],a=(t-l.t)/3.4;if(a<=0)continue;a=Math.min(1,a);
      var sx=W*(.17+.055*Math.sin(a*9)),sy=84+a*300,e=a<.55?0:(a-.55)/.45;e=e*e*(3-2*e);var x=sx+(l.x*W-sx)*e+l.o*(.25+a*.5)*(1-e),y=sy+(l.y-sy)*e,k=(.3+.7*a)*l.k,f=Math.min(1,a*7)*(.86+.14*Math.sin(t*5+l.p));
      if(a<1)y+=Math.sin(t*9+l.p)*1.5;glow(g,x,y,40*k,.62*f,'255,172,78');g.fillStyle='rgba(255,238,190,'+f*.95+')';g.beginPath();g.ellipse(x,y,3.7*k,5*k,0,0,7);g.fill()}},1);c.className+=' c3-lamps';return c}
  function word(g,W,T,t,tx,y,z,t1,st){var i,n,x,w=0,ws=[];g.textBaseline='middle';g.font='800 '+z+'px "Alegreya Sans SC",ASC,"Alegreya Sans",AS,sans-serif';for(i=0;i<tx.length;i++){n=g.measureText(tx[i]).width+z*.07;ws.push(n);w+=n}x=W/2-w/2;for(i=0;i<tx.length;i++){var o=Math.sin(i*5.3+z)*z*.045,l=Math.max(0,Math.min(1,(T-t1-i*st)/.45));g.fillStyle='rgba(12,14,34,.55)';g.fillText(tx[i],x+2,y+o+3);g.fillStyle='rgba(150,160,190,'+(.28+.1*l)+')';g.fillText(tx[i],x,y+o);if(l){g.shadowColor='rgba(110,190,255,.95)';g.shadowBlur=18*l;g.fillStyle='rgba(208,236,255,'+l*(.9+.1*Math.sin(t*3+i))+')';g.fillText(tx[i],x,y+o);g.shadowBlur=0}x+=ws[i]}}
  function dim(el){[].forEach.call(el.querySelectorAll('.c3-lamps'),function(c){c.style.opacity=.4})}
  function carved(el){dim(el);var c=run(layer(el),60,function(g,T,W,t){g.globalAlpha=Math.min(1,t/.5);glow(g,W/2,212,240,.34,'90,170,255');word(g,W,T,t,'I WAS HERE.',212,74,.5,.13)});c.className+=' c3-carved';return c}
  /* the second line, lower and smaller: a child wrote it */
  function carved_low(el){var c=run(layer(el),60,function(g,T,W,t){glow(g,W/2,300,150,.26*Math.min(1,t),'90,170,255');word(g,W,T,t,'EDDA, AGE 6',300,38,.3,.11)});c.className+=' c3-carved';return c}
  function carved_off(el){[].forEach.call(el.querySelectorAll('.c3-carved'),function(o){o.style.opacity=0;setTimeout(function(){if(o.parentNode)o.parentNode.removeChild(o)},1300)})}
  function far_lamp(el){carved_off(el);return run(layer(el),2.2,function(g,T,W,t){var a=Math.min(1,T/1.6),f=.88+.12*Math.sin(t*2.3)*Math.sin(t*5.1),x=W*.68,y=104;/* the place of the house in bg_levelsquare */g.fillStyle='rgba(8,8,26,'+.38*a+')';g.fillRect(0,0,W,540);g.globalCompositeOperation='lighter';glow(g,x,y,120,.34*a*f,'255,170,80');glow(g,x,y,34,.8*a*f,'255,196,110');g.globalCompositeOperation='source-over';g.fillStyle='rgba(255,226,150,'+a+')';g.fillRect(x-4.5,y-7,9,14);g.fillStyle='rgba(60,30,14,'+a+')';g.fillRect(x-.7,y-7,1.4,14);g.fillRect(x-4.5,y-.7,9,1.4)},1)}
  function clear(el){[].forEach.call(el.querySelectorAll('.c3-fx'),function(c){if(c.parentNode)c.parentNode.removeChild(c)})}
  return{marble:marble,lamps:lamps,carved:carved,carved_low:carved_low,carved_off:carved_off,far_lamp:far_lamp,melt:function(el){if(window.CH2&&window.CH2.fx)window.CH2.fx.melt(el)},clear:clear}})();
/* all chapters in one book, and the pictures in the list of app.js */
(function(){var a=window.CH1,b=window.CH3,k;if(!a||a.with3)return;a.with3=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var F=window.HZAPP&&window.HZAPP.fxList,x=b.fx;if(!F){if(++n>600)clearInterval(t);return}clearInterval(t);var T=window.HZAPP.tips,q;if(T)for(q in b.tips)if(!T[q])T[q]=b.tips[q];['marble','lamps','carved','carved_low','carved_off','far_lamp','melt'].forEach(function(k){if(!F[k])F[k]=function(l,el){x[k](el)}})},200)}})();
