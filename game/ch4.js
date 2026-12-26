/* The story of chapter 4, "The Old Ropemill". Same format as ch1.js (all fields: help in ch1.js) and ch2.js (bg = the picture of the scene). Load it AFTER ch1.js, ch2.js and ch3.js: the last lines join it to window.CH1.
   One new field in a line: as = another name on the name tag ("In Edda's voice"). It needs one word in talk.js (story/ch4_patch.py). Without it the tag shows the normal name.
   New people: GETHIN CORIN GENERAL (full_<name>.webp), EULALIA (exists). Only voices, always with cam:'place': SNARL WIND PHONE INA V_BRI V_BARNABY.
   The word of the chapter is a name. Brisa has not said it for ten years. She says it once, in 4-5, and it is taken from her. From then on she must not say "Isaura" (until 5-9): others say it for her. In the chapters before 4-5 she says "my sister". Nobody says that Isaura could live. */
window.CH4={version:1,chapter:'c04',title:'The Old Ropemill',
names:{GETHIN:'Gethin',CORIN:'Corin',GENERAL:'General Nuisance',EULALIA:'Lady with bells',SNARL:'The Great Snarl',WIND:'The wind',PHONE:'Out of the phone',INA:'Ina',V_BRI:'A girl\'s voice',V_BARNABY:'Barnaby\'s voice',JORY:'Jory',BARNABY:'Barnaby',NIM:'Nim',WHEEL:'The Fifth Wheel'},
scenes:[
/* ================================================================= 4-1 The Long Walk */
{id:'sc_401a',kind:'scene',when:'before 4-1',place:'mill',bg:'mill',light:'morning',music:'calm',lines:[
 {who:'GETHIN',t:'The door sticks. Lift it a little.',face:'calm',side:'r',do:'enters'},
 {who:'GETHIN',t:'No. The other little.',face:'calm',side:'r',wait:.6},
 {who:'TEO',t:'You have buttons on your shoes.',face:'surprised',side:'l'},
 {who:'GETHIN',t:'I do not wear knots any more.',face:'sad',side:'r'},
 {who:'BRISA',t:'We need a rope, Gethin. Four miles. In one piece. Please.',face:'proud',side:'l'},
 {who:'GETHIN',t:'There is one. I could not sell it. And I could not cut it.',face:'sad',side:'r'},
 {who:'WIND',t:'Sorry. Where was I?',face:'sad',side:'r',cam:'place',snd:'rope_creak',mus:'off',wait:1.1},
 {who:'GETHIN',t:'That is the wind.',face:'calm',side:'r',mus:'calm'},
 {who:'TEO',t:'The wind said sorry.',face:'surprised',side:'l'},
 {who:'GETHIN',t:'It is a polite wind.',face:'calm',side:'r',wait:.4},
 {who:'OTTA',t:'And it cooks. I smell beans. Burned ones, poor souls.',face:'sad',side:'l'},
 {who:'TEO',t:'Captain. That is your house over there.',face:'calm',side:'r'},
 {who:'BRISA',t:'First the rope.',face:'calm',side:'l',cam:'close',wait:1}]},
{id:'b_4_1_start',kind:'bubble',when:'in 4-1 start',sec:2.6,lines:[
 {who:'TEO',t:'This is one long room. Did they forget the others?',face:'surprised'},
 {who:'GETHIN',t:'A rope needs no others.',face:'calm'}]},
{id:'b_4_1_line',kind:'bubble',when:'in 4-1 first line',sec:3,lines:[
 {who:'SIGN',t:'A thread: stand behind it. Let them run into it.',face:'calm'}]},
{id:'b_4_1_trip',kind:'bubble',when:'in 4-1 first trip',sec:2.4,lines:[
 {who:'TEO',t:'It even tied a bow. That is a kind trap.',face:'happy'}]},
{id:'b_4_1_row',kind:'bubble',when:'in 4-1 row falls',sec:2.4,lines:[
 {who:'OTTA',t:'Three in a row. Like washing.',face:'happy'}]},
{id:'b_4_1_team',kind:'bubble',when:'in 4-1 team trips',sec:2.4,lines:[
 {who:'TEO',t:'I found the thread. With my face.',face:'hurt'}]},
{id:'b_4_1_quiet',kind:'bubble',when:'in 4-1 quiet',sec:2.6,lines:[
 {who:'OTTA',t:'Forty names, and one coat. He sent the others home first.',face:'sad'}]},
{id:'b_4_1_lost',kind:'bubble',when:'in 4-1 lost',sec:2.6,lines:[
 {who:'GETHIN',t:'It is a long walk. I also turned round, some days.',face:'calm'}]},
{id:'sc_401b',kind:'scene',when:'after 4-1',place:'ropehall',bg:'ropehall',light:'day',music:'calm',lines:[
 {who:'GETHIN',t:'Forty people walked here, every day. Backwards.',face:'happy',side:'r'},
 {who:'TEO',t:'Backwards? Do not tell Leander.',face:'happy',side:'l'},
 {who:'GETHIN',t:'You see all that you made. You never see where you go.',face:'calm',side:'r'},
 {who:'OTTA',t:'I know a captain who walks like that.',face:'calm',side:'l',wait:.5},
 {who:'BRISA',t:'These lines are cut. Smooth ends. Like the chain.',face:'angry',side:'l'},
 {who:'GETHIN',t:'Somebody was in a hurry. Cut a knot, and you have two short ropes.',face:'sad',side:'r'},
 {who:'GETHIN',t:'Open it, and you still have one.',face:'calm',side:'r'},
 {who:'BRISA',t:'And if it does not open?',face:'calm',side:'l'},
 {who:'GETHIN',t:'Then you have not found the end yet.',face:'calm',side:'r',cam:'close',wait:.9},
 {who:'OTTA',t:'I have found the beans. And five tents around them.',face:'surprised',side:'l'}]},

/* ================================================================= 4-2 Beans and Shears */
{id:'b_4_2_start',kind:'bubble',when:'in 4-2 start',sec:2.4,lines:[
 {who:'TEO',t:'Is that a camp?',face:'calm'},
 {who:'OTTA',t:'That is a crime. Look at that pot.',face:'angry'}]},
{id:'b_4_2_hidden',kind:'bubble',when:'in 4-2 hidden',sec:3,lines:[
 {who:'SIGN',t:'Stand still in the high grass. They lose you.',face:'calm'}]},
{id:'b_4_2_look',kind:'bubble',when:'in 4-2 they look',sec:2.8,lines:[
 {who:'TEO',t:'They look everywhere. Only not down.',face:'happy'},
 {who:'SIGN',t:'Tap one of them. The team jumps out.',face:'calm'}]},
{id:'b_4_2_jump',kind:'bubble',when:'in 4-2 jump out',sec:2.2,lines:[
 {who:'TEO',t:'Boo!',face:'proud'}]},
{id:'b_4_2_crate',kind:'bubble',when:'in 4-2 crate breaks',sec:2.6,lines:[
 {who:'BRISA',t:'A box full of shears. And not one sheep on this isle.',face:'angry'}]},
{id:'b_4_2_gone',kind:'bubble',when:'in 4-2 crate gone',sec:2.4,lines:[
 {who:'TEO',t:'There goes a box. It said sorry.',face:'surprised'}]},
{id:'b_4_2_gives',kind:'bubble',when:'in 4-2 gives up',sec:2.4,lines:[
 {who:'OTTA',t:'Let that one run. That is only hunger with shears.',face:'sad'}]},
{id:'b_4_2_pot',kind:'bubble',when:'in 4-2 pot falls',sec:2.4,lines:[
 {who:'OTTA',t:'The beans are on the ground. It is better so.',face:'calm'}]},
{id:'b_4_2_quiet',kind:'bubble',when:'in 4-2 quiet',sec:2.6,lines:[
 {who:'TEO',t:'Five beds. Somebody brought a wooden sheep.',face:'sad'}]},
{id:'b_4_2_last',kind:'bubble',when:'in 4-2 last shears',sec:2.4,lines:[
 {who:'BRISA',t:'This one does not run.',face:'surprised'},
 {who:'CORIN',t:'Sorry. May I stop now?',face:'hurt'}]},
{id:'b_4_2_lost',kind:'bubble',when:'in 4-2 lost',sec:2.6,lines:[
 {who:'TEO',t:'They beat us, and they said sorry. All of them.',face:'hurt'}]},
{id:'sc_402b',kind:'scene',when:'after 4-2',place:'loosecamp',bg:'tents',light:'gold',music:'calm',lines:[
 {who:'CORIN',t:'I give up. Sorry about your coat.',face:'hurt',side:'r',do:'enters'},
 {who:'BRISA',t:'Name, trade and ship!',face:'angry',side:'l'},
 {who:'CORIN',t:'Corin Hobday. I cut things.',face:'calm',side:'r'},
 {who:'CORIN',t:'My ship was an island.',face:'sad',side:'r',wait:.6},
 {who:'TEO',t:'Was?',face:'surprised',side:'l'},
 {who:'CORIN',t:'Little Hob. Twelve houses. Its own chain pulled it in two.',face:'sad',side:'r',cam:'close',wait:.7},
 {who:'CORIN',t:'We are the Loosed. Now we cut the chains first.',face:'calm',side:'r'},
 {who:'BRISA',t:'You cut my chain!',face:'angry',side:'l'},
 {who:'CORIN',t:'Not me! I only do string.',face:'surprised',side:'r'},
 {who:'BRISA',t:'String?',face:'calm',side:'l',cam:'close',wait:.8},
 {who:'CORIN',t:'Washing lines. Sorry. Chains are for the Chainwright.',face:'hurt',side:'r'},
 {who:'TEO',t:'Who is that?',face:'calm',side:'l'},
 {who:'CORIN',t:'Nobody knows. There is a mask. It stays on, even for soup.',face:'calm',side:'r'},
 {who:'TEO',t:'How do you eat soup in a mask?',face:'surprised',side:'l'},
 {who:'CORIN',t:'Slowly.',face:'calm',side:'r',wait:.4},
 {who:'BRISA',t:'And where is this Nobody?',face:'angry',side:'l'},
 {who:'CORIN',t:'Not here. At night there is a lamp in that house. The one with the swing.',face:'calm',side:'r'},
 {who:'OTTA',t:'Oh, love.',face:'sad',side:'l',cam:'close',mus:'off',wait:1},
 {who:'BRISA',t:'First the rope.',face:'sad',side:'l',cam:'close',wait:1.1}]},

/* ================================================================= 4-3 The Spare */
{id:'b_4_3_start',kind:'bubble',when:'in 4-3 start',sec:2.4,lines:[
 {who:'TEO',t:'Something big is rolling. It sounds happy.',face:'surprised'}]},
{id:'b_4_3_mini_start',kind:'bubble',when:'in 4-3 mini start',sec:3,lines:[
 {who:'OTTA',t:'It wants to help. I know that kind. I am that kind.',face:'calm'},
 {who:'SIGN',t:'It rolls through you, into the wall. Choose the wall. Then walk out.',face:'calm'}]},
{id:'b_4_3_roll',kind:'bubble',when:'in 4-3 first roll',sec:2.4,lines:[
 {who:'TEO',t:'It looked at me first. To see if I am pleased.',face:'surprised'}]},
{id:'b_4_3_wall',kind:'bubble',when:'in 4-3 wall 1',sec:3,lines:[
 {who:'SIGN',t:'The plate is lit. Each wall works once.',face:'calm'}]},
{id:'b_4_3_same',kind:'bubble',when:'in 4-3 same wall',sec:2.4,lines:[
 {who:'BRISA',t:'That wall is done. Another one!',face:'angry'}]},
{id:'b_4_3_hums',kind:'bubble',when:'in 4-3 mill hums',sec:2.4,lines:[
 {who:'OTTA',t:'All four! The whole mill hums. Now!',face:'proud'}]},
{id:'b_4_3_50',kind:'bubble',when:'in 4-3 mini 50%',sec:2.6,lines:[
 {who:'TEO',t:'It helps faster! Please stop helping!',face:'hurt'}]},
{id:'b_4_3_quiet',kind:'bubble',when:'in 4-3 quiet',sec:2.6,lines:[
 {who:'TEO',t:'Number five has a cushion. It never had a job.',face:'sad'}]},
{id:'b_4_3_end',kind:'bubble',when:'in 4-3 end',sec:2.6,lines:[
 {who:'TEO',t:'It lies there and looks at us. It wants to know if it helped.',face:'sad'}]},
{id:'b_4_3_lost',kind:'bubble',when:'in 4-3 lost',sec:2.6,lines:[
 {who:'OTTA',t:'It rolled each of us to the door. Very gently. One by one.',face:'calm'}]},
{id:'sc_403b',kind:'scene',when:'after 4-3',place:'millroom',bg:'wheelhouse',light:'gold',music:'calm',lines:[
 {who:'TEO',t:'There is a paper on it. "Number five. Spare."',face:'calm',side:'l'},
 {who:'GETHIN',t:'Four to work, one to wait. It has waited for two hundred years.',face:'sad',side:'r'},
 {who:'TEO',t:'The third wheel is broken. And this one fits.',face:'surprised',side:'l'},
 {who:'OTTA',t:'Look at it. It smiles, and it has no face.',face:'happy',side:'r',snd:'rope_creak',wait:.6},
 {who:'TEO',t:'It makes power! One percent. Two percent! I could cry.',face:'proud',side:'l'},
 {who:'INA',t:'Teo? You are still at work. Eat something. Bye. Eat.',face:'calm',side:'r',cam:'place',snd:'point',mus:'off',wait:1},
 {who:'OTTA',t:'Was that your sister?',face:'surprised',side:'r'},
 {who:'TEO',t:'Ina. It is old. I play it when nobody looks.',face:'sad',side:'l',cam:'close',wait:.7},
 {who:'OTTA',t:'Here. Bread.',face:'calm',side:'r'},
 {who:'TEO',t:'I am not hungry.',face:'calm',side:'l'},
 {who:'OTTA',t:'You heard her.',face:'happy',side:'r',mus:'calm'},
 {who:'BRISA',t:'You can hear her? Whenever you want?',face:'sad',side:'l',cam:'close',wait:.8},
 {who:'TEO',t:'As long as there is power.',face:'calm',side:'r'},
 {who:'BRISA',t:'I have a glove.',face:'sad',side:'l',cam:'close',wait:1},
 {who:'OTTA',t:'It gets dark, Captain. And over there the lamp is on again.',face:'calm',side:'r'},
 {who:'BRISA',t:'In a min...',face:'calm',side:'l'},
 {who:'BRISA',t:'No. Now.',face:'sad',side:'l',cam:'close',wait:1.1}]},

/* ================================================================= 4-4 The Empty House */
{id:'sc_404a',kind:'scene',when:'before 4-4',place:'house',bg:'house_hall',light:'night',music:'calm',lines:[
 {who:'BRISA',t:'Third step creaks. The kitchen door hits the wall. Mind the cat.',face:'calm',side:'l'},
 {who:'OTTA',t:'The cat is not here any more, love.',face:'sad',side:'r'},
 {who:'TEO',t:'Captain? You are still outside.',face:'calm',side:'r'},
 {who:'BRISA',t:'I know.',face:'calm',side:'l',wait:.8},
 {who:'OTTA',t:'Look, two lines in the door frame. You stood on your toes.',face:'happy',side:'r'},
 {who:'BRISA',t:'So did she.',face:'happy',side:'l',wait:.5},
 {who:'TEO',t:'Dust on every chair. And none on the stairs.',face:'surprised',side:'r'},
 {who:'V_BRI',t:'Bri?',face:'calm',side:'r',cam:'place',mus:'off',wait:1.5},
 {who:'TEO',t:'Who is Bri?',face:'surprised',side:'r'},
 {who:'OTTA',t:'Nobody has said that for ten years.',face:'surprised',side:'r',cam:'close',wait:.7},
 {who:'BRISA',t:'Stay here. I go up.',face:'angry',side:'l'},
 {who:'BRISA',t:'No. Come with me. Please.',face:'sad',side:'l',cam:'close',wait:1.1},
 {who:'TEO',t:'Third step. Sorry.',face:'hurt',side:'r',snd:'rope_creak',wait:.6},
 {who:'V_BRI',t:'Bri?',face:'calm',side:'r',cam:'place',wait:1.2}]},
{id:'b_4_4_start',kind:'bubble',when:'in 4-4 start',sec:2.4,lines:[
 {who:'BRISA',t:'Wipe your feet.',face:'calm'},
 {who:'TEO',t:'Captain, they have shears!',face:'surprised'},
 {who:'BRISA',t:'Wipe your feet.',face:'angry'}]},
{id:'b_4_4_hums',kind:'bubble',when:'in 4-4 hums',sec:3,lines:[
 {who:'OTTA',t:'My supper tune. You two came down these stairs like a cart.',face:'happy'},
 {who:'SIGN',t:'Watch the cords. Then ring them in the same order.',face:'calm'}]},
{id:'b_4_4_tune1',kind:'bubble',when:'in 4-4 tune 1',sec:2.4,lines:[
 {who:'BRISA',t:'It still works. The whole house is hungry.',face:'happy'}]},
{id:'b_4_4_wrong',kind:'bubble',when:'in 4-4 wrong note 1',sec:2.4,lines:[
 {who:'TEO',t:'That was not the tune. That was me.',face:'hurt'}]},
{id:'b_4_4_wardrobe',kind:'bubble',when:'in 4-4 wardrobe',sec:2.4,lines:[
 {who:'TEO',t:'Captain, there are people in your wardrobe!',face:'surprised'}]},
{id:'b_4_4_second',kind:'bubble',when:'in 4-4 second tune',sec:2.6,lines:[
 {who:'OTTA',t:'Four notes now. I always get the last one wrong.',face:'calm'}]},
{id:'b_4_4_last',kind:'bubble',when:'in 4-4 last note',sec:3,lines:[
 {who:'BRISA',t:'She always told you, Otta. It ends where it begins.',face:'sad'},
 {who:'SIGN',t:'The last note is the same as the first.',face:'calm'}]},
{id:'b_4_4_tune2',kind:'bubble',when:'in 4-4 tune 2',sec:2.4,lines:[
 {who:'BRISA',t:'It opens. I was never allowed in.',face:'surprised'}]},
{id:'b_4_4_quiet',kind:'bubble',when:'in 4-4 quiet',sec:2.8,lines:[
 {who:'BRISA',t:'Both lines stop in the same year. I grew after that. Nobody measured.',face:'sad'}]},
{id:'b_4_4_lost',kind:'bubble',when:'in 4-4 lost',sec:2.6,lines:[
 {who:'OTTA',t:'Out, all of you. Wash your hands. Then again.',face:'calm'}]},
{id:'sc_404b',kind:'scene',when:'after 4-4',place:'house',bg:'workshop',light:'night',music:'calm',lines:[
 {who:'BRISA',t:'Nobody is here.',face:'surprised',side:'l'},
 {who:'TEO',t:'The lamp is. And it is warm.',face:'calm',side:'r'},
 {who:'BRISA',t:'This was her bench. I was not allowed to touch it.',face:'sad',side:'l',wait:.5},
 {who:'TEO',t:'I can say something stupid, if that helps.',face:'calm',side:'r'},
 {who:'BRISA',t:'Not yet.',face:'sad',side:'l',cam:'close',wait:.9},
 {who:'OTTA',t:'One cup. Washed, and put away upside down.',face:'calm',side:'r'},
 {who:'BRISA',t:'Thieves do not wash up.',face:'calm',side:'l'},
 {who:'OTTA',t:'No, love. They do not.',face:'sad',side:'r',cam:'close',wait:.8},
 {who:'TEO',t:'Look, a clean place in the dust. It has five fingers.',face:'surprised',side:'r'},
 {who:'BRISA',t:'The glove from the cave. It fits.',face:'hurt',side:'l',do:'glove'},
 {who:'TEO',t:'And drawings. Your north chain. On one link stands: "Here."',face:'calm',side:'r'},
 {who:'BRISA',t:'So whoever cut my chain sat on this chair.',face:'angry',side:'l'},
 {who:'BRISA',t:'Now, Teo. Say it.',face:'sad',side:'l',cam:'close',wait:1},
 {who:'TEO',t:'Your thieves are very tidy.',face:'calm',side:'r'},
 {who:'TEO',t:'And beside the winch: "Leave it on. It gives her time."',face:'calm',side:'r',mus:'off',wait:.8},
 {who:'BRISA',t:'Gives whom?',face:'surprised',side:'l',wait:.6},
 {who:'TEO',t:'Do you know the writing?',face:'calm',side:'r'},
 {who:'BRISA',t:'No.',face:'sad',side:'l',cam:'close',wait:1.6}]},

/* ================================================================= 4-5 The Warm Lamp */
{id:'b_4_5_start',kind:'bubble',when:'in 4-5 start',sec:3,lines:[
 {who:'TEO',t:'Forty drawings. My phone needs light, and a little peace.',face:'calm'},
 {who:'SIGN',t:'It only sees in the light. Keep the four lamps on.',face:'calm'}]},
{id:'b_4_5_cut',kind:'bubble',when:'in 4-5 first cut',sec:2.8,lines:[
 {who:'SIGN',t:'Tap a dark lamp. The team runs there and lights it.',face:'calm'}]},
{id:'b_4_5_again',kind:'bubble',when:'in 4-5 light again',sec:2.2,lines:[
 {who:'OTTA',t:'There. One can see the dust again.',face:'happy'}]},
{id:'b_4_5_dark',kind:'bubble',when:'in 4-5 all dark',sec:2.4,lines:[
 {who:'V_BRI',t:'Bri?',face:'calm'},
 {who:'TEO',t:'Light! Any light! Now!',face:'hurt'}]},
{id:'b_4_5_20',kind:'bubble',when:'in 4-5 twenty pictures',sec:2.6,lines:[
 {who:'TEO',t:'Twenty. One of them is my thumb.',face:'happy'}]},
{id:'b_4_5_30',kind:'bubble',when:'in 4-5 thirty pictures',sec:2.6,lines:[
 {who:'BRISA',t:'These are all the chains. Of all five isles.',face:'surprised'}]},
{id:'b_4_5_phone',kind:'bubble',when:'in 4-5 the phone',sec:2.6,lines:[
 {who:'TEO',t:'Not the phone! My sister is in there!',face:'angry'}]},
{id:'b_4_5_scratch',kind:'bubble',when:'in 4-5 scratch',sec:2.4,lines:[
 {who:'TEO',t:'A scratch. I felt that in my own face.',face:'hurt'}]},
{id:'b_4_5_all',kind:'bubble',when:'in 4-5 all pictures',sec:2.4,lines:[
 {who:'TEO',t:'Forty! Now it may get dark.',face:'proud'}]},
{id:'b_4_5_quiet',kind:'bubble',when:'in 4-5 quiet',sec:2.6,lines:[
 {who:'OTTA',t:'A cup, upside down. And it is still wet.',face:'surprised'}]},
{id:'b_4_5_lost',kind:'bubble',when:'in 4-5 lost',sec:2.6,lines:[
 {who:'TEO',t:'It took one picture. It is very black.',face:'hurt'}]},
{id:'sc_405b',kind:'scene',when:'after 4-5',place:'house',bg:'workshop',light:'night',music:'tense',lines:[
 {who:'TEO',t:'Thirty-nine drawings and one thumb. We can go.',face:'happy',side:'r'},
 {who:'V_BRI',t:'Bri?',face:'calm',side:'r',cam:'place',mus:'off',wait:1.5},
 {who:'BRISA',t:'I am here!',face:'surprised',side:'l'},
 {who:'V_BRI',t:'Bri?',face:'calm',side:'r',cam:'place',wait:1.2},
 {who:'TEO',t:'It is the same one. Exactly the same. Like my message.',face:'surprised',side:'r'},
 {who:'V_BARNABY',t:'Good evening, Captain! Fresh bread! Quite crooked!',face:'happy',side:'r',cam:'place',wait:1},
 {who:'OTTA',t:'Barnaby? At midnight?',face:'surprised',side:'l'},
 {who:'EULALIA',as:'In Barnaby\'s voice',t:'Good evening.',face:'calm',side:'r',do:'enters',snd:'bell',wait:1},
 {who:'TEO',t:'Her lips do not move. And there is an iron hand at her neck.',face:'hurt',side:'l'},
 {who:'OTTA',t:'Eulalia Knell. You tuned my dinner bell. Where have you been, love?',face:'sad',side:'l'},
 {who:'EULALIA',as:'In Edda\'s voice',t:'I collect. No last word shall be lost.',face:'calm',side:'r'},
 {who:'BRISA',t:'That was my sister\'s voice.',face:'hurt',side:'l'},
 {who:'EULALIA',as:'In Brisa\'s voice',t:'"I would wait ten years for one word."',face:'calm',side:'r',wait:.9},
 {who:'BRISA',t:'I said that. In the cistern.',face:'surprised',side:'l'},
 {who:'EULALIA',as:'In a child\'s voice',t:'Here it is. It hung in the air on the night when she fell.',face:'calm',side:'r'},
 {who:'EULALIA',as:'In a child\'s voice',t:'Only one word. She had no time for two.',face:'calm',side:'r',cam:'close',wait:.8},
 {who:'BRISA',t:'Give it to me. Please.',face:'sad',side:'l',cam:'close',wait:.8},
 {who:'EULALIA',as:'In Edda\'s voice',t:'One word for one word. You have not said her name for ten years.',face:'calm',side:'r'},
 {who:'OTTA',t:'Do not, love.',face:'hurt',side:'l'},
 {who:'BRISA',t:'Isaura.',face:'sad',side:'l',cam:'close',wait:1.8},
 {who:'EULALIA',as:'In Brisa\'s voice',t:'Isaura.',face:'calm',side:'r',do:'word_taken',snd:'bell',wait:2.7},
 {who:'EULALIA',as:'In Brisa\'s voice',t:'Thank you, Captain. I will keep that one.',face:'calm',side:'r',cam:'close'},
 {who:'BRISA',t:'I can say cup. I can say chain. I cannot say ...',face:'hurt',side:'l',cam:'close',wait:1.4},
 {who:'EULALIA',as:'In Pip\'s voice',t:'You have had yours. I let you hear it twice.',face:'calm',side:'r'},
 {who:'EULALIA',as:'Quietly, to Teo',t:'Strange. The bells of the dead hang still. This one swings.',face:'surprised',side:'r',cam:'close',do:'leaves',wait:1.2}]},

/* ================================================================= 4-6 Attention! */
{id:'sc_406a',kind:'scene',when:'before 4-6',place:'swingyard',bg:'swing',light:'morning',music:'sad',lines:[
 {who:'PIP',t:'Captain, Barnaby has lost his voice. He wrote it in flour. Then he sneezed.',face:'surprised',side:'r',do:'enters'},
 {who:'PIP',t:'So I looked in my log. Sixty-two people here never say a word.',face:'sad',side:'r'},
 {who:'PIP',t:'I always thought that they were polite.',face:'sad',side:'r',cam:'close',wait:.9},
 {who:'BRISA',t:'I greeted them every morning.',face:'hurt',side:'l',wait:.5},
 {who:'OTTA',t:'And what did she take from you, love?',face:'calm',side:'r'},
 {who:'BRISA',t:'One word. I look for it, and there is a hole.',face:'sad',side:'l',cam:'close',wait:.7},
 {who:'OTTA',t:'Then I say it for you until you have it back. Isaura.',face:'calm',side:'r'},
 {who:'BRISA',t:'Again. Please.',face:'sad',side:'l',cam:'close',wait:1},
 {who:'OTTA',t:'Isaura!',face:'proud',side:'r'},
 {who:'GENERAL',t:'HALT! Who calls the cadet?',face:'angry',side:'r',cam:'place',mus:'field',wait:.5},
 {who:'BRISA',t:'General Nuisance! We hit him with sticks when we were small. He had one arm.',face:'surprised',side:'l'},
 {who:'BRISA',t:'Now he has two.',face:'calm',side:'l',cam:'close',wait:.8}]},
{id:'b_4_6_start',kind:'bubble',when:'in 4-6 start',sec:2.6,lines:[
 {who:'BRISA',t:'This ring in the grass is ours. We made it with our feet.',face:'happy'}]},
{id:'b_4_6_mini_start',kind:'bubble',when:'in 4-6 mini start',sec:2.4,lines:[
 {who:'GENERAL',t:'Cadets! Lesson one! Backs straight!',face:'angry'}]},
{id:'b_4_6_bows',kind:'bubble',when:'in 4-6 bows',sec:3.2,lines:[
 {who:'SIGN',t:'Hand: stand still. Shield: front to him. Feet: walk there.',face:'calm'}]},
{id:'b_4_6_lesson1',kind:'bubble',when:'in 4-6 lesson 1',sec:2.4,lines:[
 {who:'GENERAL',t:'Good! Who taught you that? I did!',face:'proud'}]},
{id:'b_4_6_missed',kind:'bubble',when:'in 4-6 lesson missed',sec:2.4,lines:[
 {who:'GENERAL',t:'No, no, no. Again! And no giggling!',face:'angry'}]},
{id:'b_4_6_50',kind:'bubble',when:'in 4-6 mini 50%',sec:2.4,lines:[
 {who:'GENERAL',t:'Now the way of the other cadet!',face:'proud'}]},
{id:'b_4_6_trick',kind:'bubble',when:'in 4-6 isaura\'s trick',sec:2.6,lines:[
 {who:'BRISA',t:'That is her trick! I never got out of that one!',face:'surprised'}]},
{id:'b_4_6_quiet',kind:'bubble',when:'in 4-6 quiet',sec:2.6,lines:[
 {who:'BRISA',t:'Two names. Hers is deeper. She pressed too hard at everything.',face:'sad'}]},
{id:'b_4_6_end',kind:'bubble',when:'in 4-6 end',sec:2.6,lines:[
 {who:'GENERAL',t:'Well done ... cadet.',face:'proud'}]},
{id:'b_4_6_lost',kind:'bubble',when:'in 4-6 lost',sec:2.6,lines:[
 {who:'GENERAL',t:'Not bad! Tomorrow at six!',face:'proud'}]},
{id:'sc_406b',kind:'scene',when:'after 4-6',place:'swingyard',bg:'swing',light:'day',music:'calm',lines:[
 {who:'GENERAL',t:'Roll call! Vantar, Brisa!',face:'proud',side:'r',do:'enters'},
 {who:'BRISA',t:'Here!',face:'proud',side:'l'},
 {who:'GENERAL',t:'Ten years late. Vantar, Isaura!',face:'angry',side:'r'},
 {who:'BRISA',t:'...',face:'hurt',side:'l',cam:'close',mus:'off',wait:1.4},
 {who:'GENERAL',t:'Excused.',face:'calm',side:'r',wait:.8},
 {who:'TEO',t:'Excused by whom?',face:'surprised',side:'l'},
 {who:'GENERAL',t:'That is a secret. I gave my word.',face:'proud',side:'r'},
 {who:'OTTA',t:'His new arm. Look at the knot.',face:'surprised',side:'l'},
 {who:'BRISA',t:'She made that one up. Nobody else can tie it.',face:'sad',side:'l',cam:'close',wait:.8},
 {who:'TEO',t:'Nobody has your key. Nobody cut your chain. This Nobody is very busy.',face:'calm',side:'r'},
 {who:'BRISA',t:'Do not say it, Otta.',face:'hurt',side:'l',wait:.6},
 {who:'OTTA',t:'I wanted to say: breakfast.',face:'calm',side:'r',wait:.5},
 {who:'BRISA',t:'You did not.',face:'sad',side:'l',cam:'close',wait:.7},
 {who:'OTTA',t:'No.',face:'sad',side:'r',cam:'close',wait:.9},
 {who:'BRISA',t:'General. At ease.',face:'proud',side:'l',mus:'calm',wait:.6},
 {who:'GENERAL',t:'And who guards the swing?',face:'surprised',side:'r',wait:.8},
 {who:'BRISA',t:'Nobody guards a swing. One sits on it. That is an order.',face:'happy',side:'l'},
 {who:'GENERAL',t:'The thing under the mill calls each night, miss. It asks for you.',face:'sad',side:'r',cam:'close',wait:1}]},

/* ================================================================= 4-7 Loose Ends */
{id:'sc_407a',kind:'scene',when:'before 4-7',place:'millroom',bg:'ropestore',light:'night',music:'tense',lines:[
 {who:'CORIN',t:'Sorry. I can hold the lamp. I am good at holding.',face:'calm',side:'r',do:'enters'},
 {who:'BRISA',t:'You said: I only do string.',face:'calm',side:'l'},
 {who:'CORIN',t:'Washing lines.',face:'surprised',side:'r'},
 {who:'BRISA',t:'Show me your hands. Please.',face:'calm',side:'l',cam:'close',wait:.7},
 {who:'CORIN',t:'Forty. It was my first order. It took me all night.',face:'hurt',side:'r',mus:'sad',wait:1},
 {who:'CORIN',t:'They had faces. They all looked at me.',face:'sad',side:'r',cam:'close'},
 {who:'BRISA',t:'You made a small knot before each cut. Why?',face:'angry',side:'l'},
 {who:'CORIN',t:'So that it does not fray. If somebody wants to mend it.',face:'sad',side:'r'},
 {who:'BRISA',t:'I wanted to find this hand. I thought that it was bigger.',face:'sad',side:'l',cam:'close',wait:1.1}],
 choice:[
  {t:'They fly again. I was there.',lines:[
   {who:'CORIN',t:'All forty?',face:'surprised',side:'r'},
   {who:'BRISA',t:'All forty. They still look worried.',face:'happy',side:'l'},
   {who:'CORIN',t:'So do I. Captain? The pile is breathing.',face:'surprised',side:'r',snd:'rope_creak',wait:.6}]},
  {t:'You will tell Dorcas yourself.',lines:[
   {who:'CORIN',t:'Is she very angry?',face:'hurt',side:'r'},
   {who:'TEO',t:'She is ninety-one. She has had practice.',face:'calm',side:'l'},
   {who:'CORIN',t:'Then I will go. Captain? The pile is breathing.',face:'surprised',side:'r',snd:'rope_creak',wait:.6}]}]},
{id:'b_4_7_start',kind:'bubble',when:'in 4-7 start',sec:2.4,lines:[
 {who:'TEO',t:'Coils as big as houses. One of them just turned over.',face:'surprised'}]},
{id:'b_4_7_taken',kind:'bubble',when:'in 4-7 end taken',sec:3.2,lines:[
 {who:'SIGN',t:'The rope lies where you walk. Go round them, and cross your own rope.',face:'calm'}]},
{id:'b_4_7_loop',kind:'bubble',when:'in 4-7 loop',sec:2.4,lines:[
 {who:'TEO',t:'A parcel! It bites, but it is a parcel!',face:'proud'}]},
{id:'b_4_7_empty',kind:'bubble',when:'in 4-7 empty loop',sec:2.4,lines:[
 {who:'OTTA',t:'Very tidy, dear. And nobody in it.',face:'calm'}]},
{id:'b_4_7_three',kind:'bubble',when:'in 4-7 three in a loop',sec:2.4,lines:[
 {who:'CORIN',t:'Three! And you did not cut anything!',face:'happy'}]},
{id:'b_4_7_quiet',kind:'bubble',when:'in 4-7 quiet',sec:2.6,lines:[
 {who:'OTTA',t:'The bell of my old goat. So it kept that, too.',face:'surprised'}]},
{id:'b_4_7_lost',kind:'bubble',when:'in 4-7 lost',sec:2.6,lines:[
 {who:'TEO',t:'It tied us up and put us outside. With a bow.',face:'hurt'}]},
{id:'sc_407b',kind:'scene',when:'after 4-7',place:'millroom',bg:'ropestore',light:'night',music:'calm',lines:[
 {who:'GETHIN',t:'This end was a ship. This one was a swing. I know them all.',face:'sad',side:'r',do:'enters'},
 {who:'TEO',t:'If I pull this one, that one moves. It is one rope!',face:'surprised',side:'l'},
 {who:'GETHIN',t:'I never threw an end away. I put them all into one dark room.',face:'sad',side:'r'},
 {who:'WIND',t:'She said that she would come for me.',face:'sad',side:'r',cam:'place',snd:'rope_creak',mus:'off',wait:1.3},
 {who:'GETHIN',t:'That is the wind.',face:'calm',side:'r'},
 {who:'BRISA',t:'There is no wind, Gethin.',face:'sad',side:'l',cam:'close',wait:.9},
 {who:'GETHIN',t:'No.',face:'hurt',side:'r',cam:'close',wait:1.1},
 {who:'GETHIN',t:'Three years I walked round this mill each morning. On the outside.',face:'sad',side:'r'},
 {who:'OTTA',t:'You did not want to know who is crying in there.',face:'sad',side:'l'},
 {who:'BRISA',t:'Who said that she would come?',face:'calm',side:'l'},
 {who:'GETHIN',t:'Do not ask me, Captain. Ask my order book. It lies beside the gate.',face:'sad',side:'r',cam:'close',wait:.9}]},

/* ================================================================= 4-8 The Floor Walks */
{id:'b_4_8_start',kind:'bubble',when:'in 4-8 start',sec:2.6,lines:[
 {who:'TEO',t:'The floor walks! At home we have that too. It goes to the shoes.',face:'happy'}]},
{id:'b_4_8_walks',kind:'bubble',when:'in 4-8 floor walks',sec:3.2,lines:[
 {who:'SIGN',t:'Back half: to the gate. Front half: away from it. The dizzy ones ride in.',face:'calm'}]},
{id:'b_4_8_spool',kind:'bubble',when:'in 4-8 spool',sec:2.4,lines:[
 {who:'TEO',t:'It made a spool of him. With a bow!',face:'surprised'}]},
{id:'b_4_8_three',kind:'bubble',when:'in 4-8 three spools',sec:2.4,lines:[
 {who:'OTTA',t:'Three. That is nearly a sock.',face:'happy'}]},
{id:'b_4_8_thick',kind:'bubble',when:'in 4-8 too thick',sec:2.4,lines:[
 {who:'BRISA',t:'Too thick. It spits him out. Once more!',face:'angry'}]},
{id:'b_4_8_bites',kind:'bubble',when:'in 4-8 gate bites',sec:2.4,lines:[
 {who:'TEO',t:'It tried to comb me!',face:'hurt'}]},
{id:'b_4_8_turns',kind:'bubble',when:'in 4-8 something turns',sec:2.8,lines:[
 {who:'TEO',t:'The wall behind the gate just moved.',face:'surprised'},
 {who:'BRISA',t:'That is not a wall.',face:'calm'}]},
{id:'b_4_8_quiet',kind:'bubble',when:'in 4-8 quiet',sec:2.6,lines:[
 {who:'TEO',t:'An order book. The last line is not paid. Captain, wait a moment.',face:'calm'}]},
{id:'b_4_8_lost',kind:'bubble',when:'in 4-8 lost',sec:2.6,lines:[
 {who:'OTTA',t:'Well. Our hair has never looked better.',face:'calm'}]},
{id:'sc_408b',kind:'scene',when:'after 4-8',place:'millnight',bg:'gate',light:'night',music:'sad',lines:[
 {who:'TEO',t:'"One rope. As long as you can make it. For the harbour guard."',face:'calm',side:'r'},
 {who:'TEO',t:'Captain, here stands your name. With a very round B.',face:'surprised',side:'r'},
 {who:'BRISA',t:'I was seventeen.',face:'hurt',side:'l',cam:'close',mus:'off',wait:1.3},
 {who:'GETHIN',t:'You had wet shoes. You said: she is down there. I go and get her.',face:'sad',side:'r',do:'enters'},
 {who:'OTTA',t:'You never told me.',face:'hurt',side:'l'},
 {who:'BRISA',t:'You would have come with me.',face:'sad',side:'l',mus:'sad'},
 {who:'OTTA',t:'Of course. With soup.',face:'sad',side:'r',wait:.6},
 {who:'GETHIN',t:'Four years I made it. When the hemp was gone, I took every short end I had.',face:'sad',side:'r'},
 {who:'BRISA',t:'They gave me a paper to sign. A letter to say goodbye.',face:'sad',side:'l'},
 {who:'BRISA',t:'After that I could not come here. I always walked round, too.',face:'hurt',side:'l',cam:'close',wait:1},
 {who:'TEO',t:'So the thing behind the gate ...',face:'surprised',side:'r'},
 {who:'BRISA',t:'... is my order.',face:'sad',side:'l',cam:'close',wait:1.1},
 {who:'SNARL',t:'ARE YOU STILL THERE?',face:'sad',side:'r',cam:'place',snd:'rope_creak',mus:'off',wait:1.5}]},

/* ================================================================= 4-9 The Great Snarl */
{id:'sc_409',kind:'scene',when:'before 4-9',place:'millnight',bg:'spinhall',light:'night',music:'tense',lines:[
 {who:'SNARL',t:'SORRY. I HAD IT. IT WAS HERE.',face:'sad',side:'r',cam:'place',snd:'rope_creak',wait:.7},
 {who:'TEO',t:'It looks for its own end. My charging cable does that every night.',face:'surprised',side:'r'},
 {who:'CORIN',t:'I have my shears with me. Sorry. It would be quick.',face:'hurt',side:'r'},
 {who:'GETHIN',t:'And then you have a thousand short ropes.',face:'sad',side:'r'},
 {who:'BRISA',t:'Nobody cuts. And nobody holds it down. We find both ends.',face:'proud',side:'l'},
 {who:'OTTA',t:'That is new, love.',face:'happy',side:'r'},
 {who:'BRISA',t:'Hello! I am Brisa Vantar! I come for my order!',face:'angry',side:'l'},
 {who:'SNARL',t:'VANTAR? THAT WAS TEN YEARS AGO.',face:'surprised',side:'r',cam:'place',wait:1},
 {who:'BRISA',t:'I know. I am late.',face:'sad',side:'l',cam:'close',wait:.9},
 {who:'SNARL',t:'DO NOT PULL ME. SORRY. PULL ME.',face:'hurt',side:'r',cam:'place',snd:'hooks',wait:.6}]},
{id:'b_4_9_start',kind:'bubble',when:'in 4-9 start',sec:3.2,lines:[
 {who:'SNARL',t:'I HAD AN END. IT WAS HERE. IT WAS HERE.',face:'sad'},
 {who:'SIGN',t:'Two ends glow. Take one, and walk round the knot to the other.',face:'calm'}]},
{id:'b_4_9_taken',kind:'bubble',when:'in 4-9 end taken',sec:2.4,lines:[
 {who:'BRISA',t:'All hands on the rope! Walk!',face:'proud'}]},
{id:'b_4_9_meet1',kind:'bubble',when:'in 4-9 ends meet 1',sec:2.4,lines:[
 {who:'SNARL',t:'OH. WHO IS THAT?',face:'surprised'}]},
{id:'b_4_9_meet2',kind:'bubble',when:'in 4-9 ends meet 2',sec:2.4,lines:[
 {who:'SNARL',t:'I KNOW THAT ONE. WE WERE ONE ROPE.',face:'sad'}]},
{id:'b_4_9_meet3',kind:'bubble',when:'in 4-9 ends meet 3',sec:2.6,lines:[
 {who:'GETHIN',t:'It gets lighter. I can see the roof!',face:'happy'}]},
{id:'b_4_9_dropped',kind:'bubble',when:'in 4-9 rope lost',sec:2.8,lines:[
 {who:'SIGN',t:'White star: front to it, or you lose the rope.',face:'calm'}]},
{id:'b_4_9_65',kind:'bubble',when:'in 4-9 65%',sec:2.8,lines:[
 {who:'SNARL',t:'PULL ME. NO. DO NOT PULL ME. SORRY. PULL ME.',face:'hurt'}]},
{id:'b_4_9_tighter',kind:'bubble',when:'in 4-9 tighter',sec:2.4,lines:[
 {who:'TEO',t:'Threads again! Look for the gap!',face:'surprised'}]},
{id:'b_4_9_30',kind:'bubble',when:'in 4-9 30%',sec:2.8,lines:[
 {who:'SNARL',t:'IF I LET GO, WHO HOLDS THE REST?',face:'hurt'},
 {who:'BRISA',t:'I know that question.',face:'sad'}]},
{id:'b_4_9_creeps',kind:'bubble',when:'in 4-9 creeps',sec:2.4,lines:[
 {who:'TEO',t:'The end is running away! It is shy!',face:'surprised'}]},
{id:'b_4_9_10',kind:'bubble',when:'in 4-9 10%',sec:2.6,lines:[
 {who:'GETHIN',t:'Easy, old friend. You are nearly straight.',face:'sad'}]},
{id:'b_4_9_end',kind:'bubble',when:'in 4-9 end',sec:2.8,lines:[
 {who:'SNARL',t:'WHERE ... WAS I?',face:'sad'}]},
{id:'b_4_9_lost',kind:'bubble',when:'in 4-9 lost',sec:2.6,lines:[
 {who:'SNARL',t:'SORRY. WAS THAT YOU? SORRY.',face:'sad'}]},
{id:'sc_409a',kind:'scene',when:'after 4-9',place:'millnight',bg:'spinhall',light:'morning',music:'sad',order:1,lines:[
 {who:'SNARL',t:'IF I OPEN, EVERYTHING FALLS.',face:'sad',side:'r',cam:'place',mus:'off',wait:1.1},
 {who:'BRISA',t:'What do you hold?',face:'calm',side:'l'},
 {who:'SNARL',t:'A SHIP. A SWING. A BELL. A GOAT.',face:'sad',side:'r',cam:'place'},
 {who:'TEO',t:'The goat is fine. It ate my bus ticket.',face:'calm',side:'r'},
 {who:'SNARL',t:'THERE SHOULD BE SOMEBODY ON MY OTHER END.',face:'sad',side:'r',cam:'place',wait:1},
 {who:'BRISA',t:'There is. Me.',face:'sad',side:'l',cam:'close',wait:1.4},
 {who:'BRISA',t:'Teo, take that end. And now we walk apart. Slowly.',face:'calm',side:'l',mus:'sad'},
 {who:'TEO',t:'Loop after loop. And nothing falls.',face:'surprised',side:'r',cam:'place',do:'rope_light',snd:'rope_creak',wait:2.4},
 {who:'TEO',t:'Well. One boot.',face:'calm',side:'r',snd:'mat_wood',wait:1},
 {who:'SNARL',t:'OH. THERE I AM.',face:'happy',side:'r',cam:'place',mus:'off',wait:1.6},
 {who:'GETHIN',t:'Four miles. One piece. Look at it. It is straight.',face:'happy',side:'r',mus:'calm',wait:.8},
 {who:'BRISA',t:'It was for one.',face:'sad',side:'l',cam:'close',wait:.9},
 {who:'OTTA',t:'Now it holds all of us, love.',face:'happy',side:'r'},
 {who:'GETHIN',t:'Has anybody got a shoelace?',face:'calm',side:'r',wait:.9},
 {who:'TEO',t:'You have buttons.',face:'surprised',side:'l'},
 {who:'GETHIN',t:'I had buttons.',face:'proud',side:'r',cam:'close',wait:.6}]},
{id:'sc_409b',kind:'scene',when:'after 4-9',place:'quay',bg:'quay_gold',light:'gold',music:'calm',order:2,lines:[
 {who:'JORY',t:'It lies beside the crack, and it holds. Weeks. Perhaps good weeks.',face:'calm',side:'r',do:'enters'},
 {who:'NIM',t:'Good weeks! Captain, the wind is good, too!',face:'happy',side:'r',do:'enters'},
 {who:'BRISA',t:'Tomorrow, Nim. And this time I mean the morning.',face:'proud',side:'l'},
 {who:'TEO',t:'Captain. The last of my forty pictures is a film. My thumb made it.',face:'calm',side:'r'},
 {who:'PHONE',t:'Isaura.',face:'calm',side:'r',cam:'place',snd:'point',mus:'off',wait:1.6},
 {who:'BRISA',t:'That is my voice.',face:'surprised',side:'l',cam:'close',wait:1.2},
 {who:'TEO',t:'She took the word. She forgot the copy.',face:'happy',side:'r'},
 {who:'BRISA',t:'Again. Please.',face:'sad',side:'l',cam:'close',wait:1},
 {who:'PIP',t:'Captain! Lamps on the cliffs! I counted nineteen!',face:'surprised',side:'r',do:'enters',mus:'tense',wait:.6},
 {who:'BRISA',t:'Did you run?',face:'calm',side:'l'},
 {who:'PIP',t:'I walked. Very, very fast.',face:'proud',side:'r'},
 {who:'BRISA',t:'Next time, run.',face:'calm',side:'l',wait:.5},
 {who:'CORIN',t:'Nineteen. That is all of them. They come for the last chain. Sorry.',face:'hurt',side:'r'},
 {who:'NIM',t:'So ... not tomorrow?',face:'sad',side:'r',wait:.7},
 {who:'BRISA',t:'Ask me again tomorrow, Nim.',face:'sad',side:'l',cam:'close',wait:1.3}]}
],
/* one line on the screen "Not today" (HZAPP.tips) */
tips:{'4-1':'Stand so that the thread is between you and them. Then wait.','4-2':'Hide in the high grass, wait until they stand together, then tap one.','4-3':'Look which plate is dark. Stand in front of it, and walk out late.','4-4':'Say the colours aloud. And remember: the tune ends where it begins.','4-5':'Four lamps are faster than one. Light first, then fight.','4-6':'Do each order until its ring is closed. Then he puts his sword down.','4-7':'Walk a wide circle round them, and cross your own rope.','4-8':'Fight on the front half. Who is dizzy on the back half rides into the gate.','4-9':'Take an end, turn the front to each white star, and walk round the knot.'},
home:[
 {who:'BRISA',if:{done:'4-1',not_done:'4-4'},face:'calm',t:'I counted the windows of the mill twice. There may be a house beside it. I did not look.'},
 {who:'BRISA',if:{done:'4-2',not_done:'4-7'},face:'calm',t:'"I only do string." I have a drawer in my head for such sentences.'},
 {who:'BRISA',if:{done:'4-4'},face:'sad',t:'I was at home. It is smaller than I remember. The third step is not.'},
 {who:'BRISA',if:{done:'4-5',not_done:'4-9'},face:'hurt',t:'My sister\'s name is ... Never mind. Ask Otta.'},
 {who:'BRISA',if:{done:'4-6'},face:'happy',t:'The General sits on the swing. He reports to me how high.'},
 {who:'BRISA',if:{done:'4-9'},face:'sad',t:'Teo lets me hear it once a day. He looks at the sea, so that he does not look at me.'},
 {who:'TEO',if:{done:'4-3'},face:'happy',t:'The Fifth Wheel charges my phone. It is so proud that it does it twice.'},
 {who:'TEO',if:{done:'4-5'},face:'sad',t:'The lady with the bells said something to me. I will tell the Captain when I understand it.'},
 {who:'TEO',if:{done:'4-9'},face:'proud',t:'My thumb made the best film of its life.'},
 {who:'OTTA',if:{done:'4-2'},face:'angry',t:'Those beans were burned on both sides. I sent them a recipe. And a pot. And beans.'},
 {who:'OTTA',if:{done:'4-5'},face:'sad',t:'Eulalia had a small voice, a bit rough. I liked it. I wonder who told her that it was not good.'},
 {who:'OTTA',if:{done:'4-6'},face:'calm',t:'Isaura. There, Captain. That is for today.'},
 {who:'LEANDER',if:{hero:'leander',done:'4-2'},face:'happy',t:'Five people in green coats stood in the fog. They had no home. So I took them to Otta. I walked last.'},
 {who:'LEANDER',if:{hero:'leander',done:'4-5'},face:'sad',t:'If you hear me, and you do not see me: it is not me. Eulalia does me very well.'},
 {who:'MARIT',if:{hero:'marit',done:'4-5'},face:'surprised',t:'A lady with bells asked me to sing. I had a cold. Otta says that it was the best cold of my life.'}],
journal:[
 {stage:'4-1',who:'PIP',t:'The rope hall is 1,212 steps long. I walked back backwards. I cannot recommend the last step.'},
 {stage:'4-2',who:'PIP',t:'Five tents, five beds, one wooden sheep. I wrote "enemy" beside the sheep. Then I rubbed it out.'},
 {stage:'4-3',who:'PIP',t:'The mill turns again. Edda heard it in her office and dropped a stamp. She says that it was the stamp\'s fault.'},
 {stage:'4-4',who:'PIP',t:'The Captain went into a house. It is her own. That is why I write it down.'},
 {stage:'4-5',who:'PIP',t:'One warm lamp. One wet cup. Voices heard: five. Mouths seen: one, and it was shut.'},
 {stage:'4-6',who:'PIP',t:'The General asked for my rank. I said cadet. He said that he had two better ones. Then he gave me his hat.'},
 {stage:'4-7',who:'PIP',t:'Mr Hobday told Mrs Pennyfold about the forty strings. She hit him with a brush. Now he is painting a face.'},
 {stage:'4-8',who:'PIP',t:'I found eleven spools of yarn with bows. Each of them moved a little. I put them back.'},
 {stage:'4-9',who:'PIP',t:'Rope: four miles, no knot. Boots: one. Lamps on the cliffs: nineteen. I did not run. I will practise.'}]};
/* two pictures of the story. do:'word_taken' = the letters of the name fly out of Brisa's mouth into a small bell without a tongue, and it closes. do:'rope_light' = the knot opens, the rope lies straight down the hall, a pale light runs along it and goes out. el = the box of the scene */
window.CH4.fx=(function(){
  function layer(el,t,deep){var d=deep&&el.querySelector('.hzt-dark'),r=d?d.parentNode:el.querySelector('.hzt-fx')||el,c=document.createElement('canvas'),k=Math.min(1,1100/(el.clientWidth||1100));c.width=Math.round(el.clientWidth*k);c.height=Math.round(el.clientHeight*k);c.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;transition:opacity .7s';r.insertBefore(c,d?d.nextSibling:r.firstChild);
    setTimeout(function(){c.style.opacity=0;setTimeout(function(){if(c.parentNode)c.parentNode.removeChild(c)},800)},t);return c}
  function E(t){return t<0?0:t>1?1:t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
  function C(t){return t<0?0:t>1?1:t}
  /* the clock of a picture: it runs with the player. Who taps on to the next line sees the rest faster, so that the picture never stays behind the words. now.k = how many lines the player is ahead */
  function clock(fast){var T=0,o=0,L=window.HZTalk&&HZTalk.line?HZTalk.line():0,f=function(t){var d=o?Math.min(.1,(t-o)/1000):0,k=window.HZTalk&&HZTalk.line?HZTalk.line()-L:0;o=t;f.k=k;T+=d*(k<=0?1:k<2?fast:fast*2);return T};return f}
  function away(c){if(c.gone)return;c.gone=1;c.style.opacity=0;setTimeout(function(){if(c.parentNode)c.parentNode.removeChild(c)},700)}
  function word_taken(el){
    var c=layer(el,9000),g=c.getContext('2d'),W=c.width,H=c.height,u=H/540,now=clock(3),N='Isaura',x0=W*.36,y0=H*.44,bx=W*.5,by=H*.27;
    function bell(s,open,swing,glow){g.save();g.translate(bx,by-46*u);g.rotate(swing);g.scale(s*u,s*u);
      if(glow>0){var q=g.createRadialGradient(0,50,4,0,50,150);q.addColorStop(0,'rgba(120,240,205,'+.7*glow+')');q.addColorStop(1,'rgba(60,190,150,0)');g.fillStyle=q;g.fillRect(-150,-100,300,300)}
      g.lineJoin='round';g.lineWidth=3.4;g.strokeStyle='#2a1a1c';var b=g.createLinearGradient(-40,0,44,0);b.addColorStop(0,'#d9a45a');b.addColorStop(.35,'#a8743a');b.addColorStop(.72,'#4f7f6a');b.addColorStop(1,'#2d4a42');
      g.beginPath();g.arc(0,-6,9,0,7);g.stroke();g.beginPath();g.moveTo(-14,2);g.bezierCurveTo(-34,14,-30,56,-52,86);g.quadraticCurveTo(0,100,52,86);g.bezierCurveTo(30,56,34,14,14,2);g.closePath();g.fillStyle=b;g.fill();g.stroke();
      g.strokeStyle='rgba(20,16,24,.45)';g.lineWidth=2;g.beginPath();g.moveTo(-41,68);g.quadraticCurveTo(0,80,41,68);g.moveTo(-37,60);g.quadraticCurveTo(0,71,37,60);g.moveTo(-24,24);g.quadraticCurveTo(0,30,24,24);g.stroke();g.strokeStyle='rgba(255,236,190,.8)';g.lineWidth=3;g.beginPath();g.moveTo(-17,14);g.bezierCurveTo(-26,30,-24,48,-32,62);g.stroke();
      g.save();g.translate(0,88);g.scale(1,.24);g.beginPath();g.arc(0,0,50,0,7);g.fillStyle='#0c0a12';g.fill();if(open>0){g.globalAlpha=open;g.fillStyle='#8ff0cf';g.beginPath();g.arc(0,0,42*open,0,7);g.fill()}g.restore();g.restore()}
    function go(t){if(!c.isConnected)return;var T=now(t),i;g.clearRect(0,0,W,H);
      /* the room gets dark for a moment, so that the word is the only light */
      g.globalAlpha=.5*C(T*2.4)*C((4.6-T)/.8);g.fillStyle='#0a0814';g.fillRect(0,0,W,H);g.globalAlpha=1;
      var shut=C((T-2.55)/.25),sw=T>2.6?Math.sin((T-2.6)*7)*.20*Math.exp(-(T-2.6)*.55):Math.sin(T*1.6)*.02;g.globalAlpha=C(T*2.2);bell(1.12+.1*Math.sin(shut*Math.PI),1-shut,sw,T<2.6?.25+.75*C((T-1.1)/1.4):Math.max(.18,1-(T-2.6)*.55));g.globalAlpha=1;
      g.font='800 '+Math.round(54*u)+'px ASC,AS,serif';g.textAlign='center';g.textBaseline='middle';
      var w=0,ws=[];for(i=0;i<N.length;i++){ws[i]=g.measureText(N[i]).width+4*u;w+=ws[i]}
      for(i=0,w=x0-w/2;i<N.length;i++){var X=w+ws[i]/2;w+=ws[i];var a=C((T-.10-i*.07)/.4),p=E((T-1.0-(N.length-1-i)*.16)/.95);if(a<=0||p>=1)continue;
        var tx=bx+(i-2.5)*2*u*(1-p),ty=by+46*u,px=X+(tx-X)*p,py=y0+(ty-y0)*p+Math.sin(p*Math.PI)*70*u+Math.sin(T*3+i)*3*u*(1-p),s=(1-.72*p)*(.7+.3*a);
        g.save();g.globalAlpha=a*(1-p*p*.35);g.translate(px,py);g.rotate((i-2.5)*.05*(1-p)+p*(i%2?1:-1)*1.1);g.scale(s,s);g.shadowColor=p>.35?'#7df0c8':'#ffd77a';g.shadowBlur=22*u;g.fillStyle=p>.35?'#d9fff0':'#fff3cf';g.fillText(N[i],0,0);g.restore()}
      /* after it: rings that run inward, not outward */
      for(i=0;i<3;i++){var r=C((T-2.6-i*.32)/1.3);if(r<=0||r>=1)continue;g.globalAlpha=.55*r*(1-r)*2;g.strokeStyle='#8ff0cf';g.lineWidth=2.5*u;g.beginPath();g.arc(bx,by,(1-r)*330*u+34*u,0,7);g.stroke()}
      g.globalAlpha=1;if(T<5.2)requestAnimationFrame(go);else away(c)}
    requestAnimationFrame(go);return c}
  function rope_light(el){
    var c=layer(el,90000,1),g=c.getContext('2d'),W=c.width,H=c.height,u=H/540,now=clock(2.2),n=440,M=8,A=[],i;
    /* the knot: a long line that crosses itself many times. The straight rope: from the front of the picture to the far end of the hall */
    for(i=0;i<=n;i++){var q=i/n,a=q*Math.PI*17,r=(.60+.36*Math.sin(q*Math.PI*11+1))*156*u;A.push([W*.5+Math.cos(a)*r*1.3+Math.sin(q*40)*14*u,H*.39+Math.sin(a*1.13+q*3)*r*.84])}
    function far(q){return 1-Math.pow(1-q,2.1)}
    function go(t){if(!c.isConnected)return;var T=now(t),P=[],i,q,f,k,x,y;g.clearRect(0,0,W,H);
      g.globalAlpha=.42*C(T*1.6)*C((8-T)/1.2);g.fillStyle='#0a0814';g.fillRect(0,0,W,H);g.globalAlpha=C(T*1.8);
      for(i=0;i<=n;i++){q=i/n;f=far(q);k=E((T-.5-Math.min(q,1-q)*3.0)/1.5);x=-W*.04+f*W*.66;y=H*.86-f*H*.47+Math.sin(q*9+T)*2*u*(1-f);P.push([A[i][0]+(x-A[i][0])*k+Math.sin(T*1.7+i*.06)*2.5*u*(1-k),A[i][1]+(y-A[i][1])*k+Math.sin(k*Math.PI)*46*u,(17+(1-f)*11*k-f*13.5*k)*u])}
      /* a rope that lies over itself keeps its dark edge: draw it in short pieces, far ones first. The light part of a piece goes a little over the piece before, so that no joint shows */
      function way(a,b,dy){g.beginPath();for(var j=a;j<=b;j++){var Q=P[j];j===a?g.moveTo(Q[0],Q[1]+dy*Q[2]):g.lineTo(Q[0],Q[1]+dy*Q[2])}g.stroke()}
      g.lineJoin='round';for(var s=n;s>0;s-=M){var a=Math.max(0,s-M),b=Math.min(n,s+2),wd=P[(a+s)>>1][2],up=1-.30*(s/n)*(1-E((T-1.6)/1.6)),j,d,h;
        g.lineCap='butt';g.strokeStyle='#1a1220';g.lineWidth=wd*1.36;way(a,s,0);g.strokeStyle='rgb('+Math.round(158*up)+','+Math.round(116*up)+','+Math.round(72*up)+')';g.lineWidth=Math.max(1,wd);way(a,b,0);g.strokeStyle='rgba(236,204,142,'+.72*up+')';g.lineWidth=Math.max(.8,wd*.36);way(a,b,-.2);
        g.strokeStyle='rgba(66,40,24,.72)';g.lineWidth=Math.max(.7,wd*.10);g.beginPath();for(j=a;j<s;j+=wd>9*u?2:3){d=Math.atan2(P[j+1][1]-P[j][1],P[j+1][0]-P[j][0])+.95;h=P[j][2]*.5;g.moveTo(P[j][0]-Math.cos(d)*h,P[j][1]-Math.sin(d)*h);g.lineTo(P[j][0]+Math.cos(d)*h,P[j][1]+Math.sin(d)*h)}g.stroke()}
      /* the light: it wanders in the knot, then it runs down the rope, finds that it is one thing, and goes out */
      var L=T<3.9?.5+.42*Math.sin(T*2.3)*(1-C((T-2.6)/1.2))-.5*E((T-2.6)/1.2):E((T-3.9)/2.6),z=P[Math.max(0,Math.min(n,Math.round(L*n)))],o=C(T*1.4)*(1-E((T-6.9)/1.1)),R=(120-62*(T>3.9?L:0))*u;
      g.globalCompositeOperation='lighter';if(T>3.9)for(i=0;i<=n;i+=2){q=i/n;if(q>L)break;var e=.34*o*Math.exp(-(L-q)*5);g.fillStyle='rgba(196,170,255,'+e+')';g.beginPath();g.arc(P[i][0],P[i][1],P[i][2]*.8,0,7);g.fill()}
      if(o>0){var G=g.createRadialGradient(z[0],z[1],0,z[0],z[1],R);G.addColorStop(0,'rgba(236,224,255,'+.95*o+')');G.addColorStop(.18,'rgba(190,160,255,'+.55*o+')');G.addColorStop(1,'rgba(150,110,240,0)');g.fillStyle=G;g.fillRect(z[0]-R,z[1]-R,R*2,R*2)}
      g.globalCompositeOperation='source-over';g.globalAlpha=1;
      /* the straight rope stays there until Gethin has looked at it (four lines later) */
      if(now.k>=4||now.k<0||(T>1&&window.HZTalk&&HZTalk.playing&&!HZTalk.playing()))away(c);else if(T<9)requestAnimationFrame(go);else setTimeout(function(){requestAnimationFrame(go)},120)}
    requestAnimationFrame(go);return c}
  return{word_taken:word_taken,rope_light:rope_light}})();
/* all chapters in one book, and the pictures in the list of app.js */
(function(){var a=window.CH1,b=window.CH4,k;if(!a||a.with4)return;a.with4=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var F=window.HZAPP&&window.HZAPP.fxList,x=b.fx;if(!F){if(++n>600)clearInterval(t);return}clearInterval(t);var T=window.HZAPP.tips,q;if(T)for(q in b.tips)if(!T[q])T[q]=b.tips[q];['word_taken','rope_light'].forEach(function(d){if(!F[d])F[d]=function(l,el){x[d](el)}})},200)}})();
