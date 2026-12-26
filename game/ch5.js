/* The story of chapter 5, "Leave the Post", the end of world 1. Same format as ch1.js (all fields: help in ch1.js) and ch4.js (as = another name on the name tag). Load it AFTER ch1.js to ch4.js: the last lines join it to window.CH1.
   New people: KEECH, DOT, GIL, TIBB, CASSIA, MASK. Only voices, with cam:'place': DORA SCOUT.
   The word of the chapter is "we". What was planted before and comes back here: "Let them sleep. I am the watch." (1-1), the fourth ring (1-1, 1-9, 2-4), "Nobody", the clean cut, the glove, "in a minute" and Pip's open line (3-5), "Next time, run" (4-9), "tomorrow" for Nim, Leander who walks last (3-4), the letter that Brisa signed (4-8), the name that only Teo's phone has (4-9).
   Nobody says that Isaura could live (rule until 15-9). Two people come very near to it: Keech in 5-9, and the last scene. */
window.CH5={version:1,chapter:'c05',title:'Leave the Post',
names:{KEECH:'Sorrel Keech',DOT:'Dot Crosscut',GIL:'Gil Crosscut',DORA:'Sour Dora',SCOUT:'A scout',TIBB:'Mother Tibb',CASSIA:'Cassia',MASK:'The Chainwright',EVERYBODY:'Everybody'},
scenes:[
/* ================================================================= 5-1 Sandbag Weather */
{id:'sc_501a',kind:'scene',when:'before 5-1',place:'office',bg:'office_night',light:'night',music:'tense',lines:[
 {who:'PIP',t:'Nineteen lamps. Then eighteen. One of them dropped his.',face:'calm',side:'r',do:'enters'},
 {who:'EDDA',t:'They want the last chain. They will come from the tower side.',face:'calm',side:'r'},
 {who:'BRISA',t:'I will hold the cliff.',face:'proud',side:'l'},
 {who:'OTTA',t:'We.',face:'calm',side:'r',wait:.7},
 {who:'BRISA',t:'We will hold the cliff.',face:'calm',side:'l',wait:.5},
 {who:'CORIN',t:'They have harpoons. And sandbags. And Captain Keech.',face:'hurt',side:'r'},
 {who:'BRISA',t:'What is she like?',face:'calm',side:'l'},
 {who:'CORIN',t:'She lands last. First she counts us. Every evening. Twice.',face:'calm',side:'r'},
 {who:'TEO',t:'I know somebody like that.',face:'calm',side:'l',wait:.5},
 {who:'PIP',t:'Where do I stand, Captain?',face:'proud',side:'r'},
 {who:'BRISA',t:'The gate.',face:'calm',side:'l'},
 {who:'PIP',t:'Nothing happens at the gate.',face:'sad',side:'r'},
 {who:'EDDA',t:'Write that down. We may need a laugh later.',face:'calm',side:'r'},
 {who:'NIM',t:'And I? I could fly today!',face:'happy',side:'r'},
 {who:'BRISA',t:'Tomorrow, Nim.',face:'calm',side:'l'},
 {who:'NIM',t:'So that is how it feels.',face:'sad',side:'r',cam:'close',wait:.9}]},
{id:'b_5_1_start',kind:'bubble',when:'in 5-1 start',sec:2.8,lines:[
 {who:'TEO',t:'They fly on laundry and string. I respect it. I hate it.',face:'surprised'}]},
{id:'b_5_1_bag',kind:'bubble',when:'in 5-1 first bag',sec:3,lines:[
 {who:'SIGN',t:'Sand falls on the red circle. Walk out, and leave it to them.',face:'calm'}]},
{id:'b_5_1_friend',kind:'bubble',when:'in 5-1 bag on a friend',sec:2.4,lines:[
 {who:'SCOUT',t:'Look down BEFORE you throw, Perkin!',face:'angry'}]},
{id:'b_5_1_post',kind:'bubble',when:'in 5-1 post takes it',sec:2.6,lines:[
 {who:'OTTA',t:'Thank you, post. Three hundred years old, and still polite.',face:'happy'}]},
{id:'b_5_1_light',kind:'bubble',when:'in 5-1 too light',sec:2.4,lines:[
 {who:'SCOUT',t:'That was my last bag. Oh. Oh no.',face:'surprised'}]},
{id:'b_5_1_floats',kind:'bubble',when:'in 5-1 floats away',sec:2.8,lines:[
 {who:'SCOUT',t:'Tell the others ... I am fiiiine ...',face:'sad'},
 {who:'TEO',t:'Somebody write him a letter.',face:'calm'}]},
{id:'b_5_1_thief',kind:'bubble',when:'in 5-1 thief',sec:2.4,lines:[
 {who:'TEO',t:'That gull has my best move in its beak!',face:'surprised'}]},
{id:'b_5_1_quiet',kind:'bubble',when:'in 5-1 quiet',sec:3.4,lines:[
 {who:'BRISA',t:'From here I can see every roof. I never looked at them for this long.',face:'sad'}]},
{id:'b_5_1_lost',kind:'bubble',when:'in 5-1 lost',sec:2.6,lines:[
 {who:'OTTA',t:'Sand in the soup. Now I am angry.',face:'angry'}]},
{id:'sc_501b',kind:'scene',when:'after 5-1',place:'cliffs',bg:'cliffs',light:'gold',music:'calm',lines:[
 {who:'OTTA',t:'I counted the soup bowls. We are eleven people short of an army.',face:'calm',side:'r'},
 {who:'TEO',t:'This harpoon has a little sign on it. It says "Here."',face:'surprised',side:'r'},
 {who:'BRISA',t:'So did the drawing of my chain.',face:'angry',side:'l'},
 {who:'TEO',t:'The same writing. Very neat. She even oils her harpoons.',face:'calm',side:'r'},
 {who:'BRISA',t:'She?',face:'surprised',side:'l',wait:.6},
 {who:'TEO',t:'Corin says she. "She" and "the mask". Nothing more.',face:'calm',side:'r'},
 {who:'OTTA',t:'You have smelled at that oil for a while now, love.',face:'sad',side:'r',wait:.7},
 {who:'BRISA',t:'It is good oil.',face:'sad',side:'l',cam:'close',wait:.9}]},

/* ================================================================= 5-2 Low, Middle, High */
{id:'sc_502a',kind:'scene',when:'before 5-2',place:'cliffs',bg:'cliffs',light:'gold',music:'calm',lines:[
 {who:'OTTA',t:'The storm bells. When I was small, they called the ships home.',face:'happy',side:'r'},
 {who:'BRISA',t:'Low, middle, high. My sister could ring them with her feet.',face:'calm',side:'l'},
 {who:'TEO',t:'What happens when somebody rings them?',face:'calm',side:'r'},
 {who:'BRISA',t:'The wind comes. It thinks that it is late.',face:'calm',side:'l'},
 {who:'TEO',t:'And in the wrong order?',face:'surprised',side:'r'},
 {who:'OTTA',t:'Then the gulls think that it is supper.',face:'calm',side:'r',wait:.5},
 {who:'TEO',t:'And who is the supper?',face:'surprised',side:'l',wait:.6}]},
{id:'b_5_2_gust',kind:'bubble',when:'in 5-2 gust',sec:2.4,lines:[
 {who:'TEO',t:'And down they come. Like bad kites.',face:'happy'}]},
{id:'b_5_2_nothing',kind:'bubble',when:'in 5-2 gust for nothing',sec:2.4,lines:[
 {who:'OTTA',t:'Lovely wind. Pity that nobody was up there.',face:'calm'}]},
{id:'b_5_2_three',kind:'bubble',when:'in 5-2 three down',sec:2.4,lines:[
 {who:'BRISA',t:'Three with one gust! Isa-',face:'happy'},
 {who:'BRISA',t:'My sister would have liked that.',face:'sad'}]},
{id:'b_5_2_grass',kind:'bubble',when:'in 5-2 the grass bends',sec:2,lines:[
 {who:'BRISA',t:'The grass bends. Hold on!',face:'proud'}]},
{id:'b_5_2_supper',kind:'bubble',when:'in 5-2 supper',sec:2.6,lines:[
 {who:'TEO',t:'Wrong bell! They brought napkins!',face:'surprised'},
 {who:'SIGN',t:'The big bell first. Then the middle one. Then the small one.',face:'calm'}]},
{id:'b_5_2_quiet',kind:'bubble',when:'in 5-2 quiet',sec:3.2,lines:[
 {who:'OTTA',t:'A hook with no bell. The first one, Dora. They said that she rang wrong.',face:'sad'}]},
{id:'b_5_2_lost',kind:'bubble',when:'in 5-2 lost',sec:2.4,lines:[
 {who:'TEO',t:'Next time I ring. I have a phone. I know about ringing.',face:'calm'}]},

/* ================================================================= 5-3 Nearly Through */
{id:'sc_503a',kind:'scene',when:'before 5-3',place:'cliffs',bg:'cliffs',light:'gold',music:'calm',lines:[
 {who:'DOT',t:'You are pushing.',face:'angry',side:'r',cam:'place',snd:'saw_pull',wait:.8},
 {who:'GIL',t:'I am waiting for you to pull.',face:'calm',side:'l',cam:'place',snd:'saw_push'},
 {who:'DOT',t:'I pulled in the spring.',face:'angry',side:'r',cam:'place'},
 {who:'BRISA',t:'Step away from that chain post!',face:'angry',side:'l'},
 {who:'GIL',t:'In a moment, miss. We are nearly through.',face:'happy',side:'r',do:'enters'},
 {who:'TEO',t:'Is that a picnic?',face:'surprised',side:'l'},
 {who:'DOT',t:'We wanted to finish something before lunch. For once.',face:'sad',side:'r',do:'enters',wait:.6}]},
{id:'b_5_3_start',kind:'bubble',when:'in 5-3 mini start',sec:3,lines:[
 {who:'SIGN',t:'White star on him, then on her. Turn to each of them.',face:'calm'}]},
{id:'b_5_3_pull',kind:'bubble',when:'in 5-3 pull',sec:2.2,lines:[
 {who:'GIL',t:'Pull!',face:'calm'},
 {who:'DOT',t:'I AM pulling!',face:'angry'}]},
{id:'b_5_3_sing',kind:'bubble',when:'in 5-3 they sing',sec:2.6,lines:[
 {who:'GIL',t:'Our song, Dot. One, two, three, four.',face:'happy'},
 {who:'DOT',t:'It has three beats, Gil.',face:'calm'}]},
{id:'b_5_3_s1',kind:'bubble',when:'in 5-3 stuck 1',sec:2.4,lines:[
 {who:'DOT',t:'It sticks. That was you.',face:'angry'}]},
{id:'b_5_3_s2',kind:'bubble',when:'in 5-3 stuck 2',sec:2.4,lines:[
 {who:'GIL',t:'Forty-six years. And it is always me.',face:'sad'}]},
{id:'b_5_3_s3',kind:'bubble',when:'in 5-3 stuck 3',sec:2.4,lines:[
 {who:'DOT',t:'Perhaps it does not want to be cut, Gil.',face:'sad'}]},
{id:'b_5_3_near',kind:'bubble',when:'in 5-3 nearly through',sec:2.4,lines:[
 {who:'BRISA',t:'The post! Turn to them, both of them!',face:'angry'}]},
{id:'b_5_3_timber',kind:'bubble',when:'in 5-3 timber',sec:2,lines:[
 {who:'GIL',t:'Timber!',face:'happy'}]},
{id:'b_5_3_quiet',kind:'bubble',when:'in 5-3 quiet',sec:3,lines:[
 {who:'OTTA',t:'Egg and cress. Somebody cut off the crust with a saw.',face:'happy'}]},
{id:'b_5_3_lost',kind:'bubble',when:'in 5-3 lost',sec:2.6,lines:[
 {who:'DOT',t:'Sit down, dear. You look worse than Gil.',face:'calm'}]},
{id:'sc_503b',kind:'scene',when:'after 5-3',place:'cliffs',bg:'cliffs',light:'gold',music:'sad',lines:[
 {who:'DOT',t:'No teeth left. The saw, I mean. Sit. Half a sandwich for everybody.',face:'calm',side:'r'},
 {who:'BRISA',t:'You wanted to drop my town.',face:'angry',side:'l'},
 {who:'GIL',t:'We are foresters, miss. From Little Hob. One wood, twelve houses.',face:'sad',side:'r'},
 {who:'GIL',t:'Its chain pulled it in two, on a quiet afternoon. The washing was out.',face:'sad',side:'r',wait:.6},
 {who:'DOT',t:'We saved one saw and one door. Here is the key of the door.',face:'sad',side:'r'},
 {who:'TEO',t:'And where is the door?',face:'calm',side:'l'},
 {who:'DOT',t:'We carry it. It is heavy, but one never knows.',face:'calm',side:'r',wait:.6},
 {who:'BRISA',t:'That knot in your strap. Who tied it?',face:'surprised',side:'l',cam:'close'},
 {who:'DOT',t:'The mask. "So that nothing falls down," she said. Nobody else can do it.',face:'happy',side:'r'},
 {who:'BRISA',t:'...',face:'hurt',side:'l',cam:'close',mus:'off',wait:1.5},
 {who:'OTTA',t:'Captain. Eat your sandwich.',face:'sad',side:'r',wait:.6},
 {who:'GIL',t:'We hang the key on your post, miss. Then there is a door again, somewhere.',face:'calm',side:'r',mus:'calm'},
 {who:'DOT',t:'And you pushed.',face:'happy',side:'r',do:'leaves',wait:.7}]},

/* ================================================================= 5-4 Under the Lamps */
{id:'b_5_4_start',kind:'bubble',when:'in 5-4 start',sec:3.4,lines:[
 {who:'TEO',t:'They look for us with lamps. I could wave. I will not wave.',face:'surprised'},
 {who:'SIGN',t:'Stay out of the light. The shadow of a post hides you.',face:'calm'}]},
{id:'b_5_4_passes',kind:'bubble',when:'in 5-4 passes',sec:2.4,lines:[
 {who:'TEO',t:'It looked right at me. It thought that I was a post.',face:'proud'}]},
{id:'b_5_4_seen',kind:'bubble',when:'in 5-4 seen',sec:2.4,lines:[
 {who:'SCOUT',t:'There! Something with a phone!',face:'surprised'}]},
{id:'b_5_4_not',kind:'bubble',when:'in 5-4 not seen',sec:2.4,lines:[
 {who:'OTTA',t:'Good evening, dears. Did we wake you?',face:'happy'}]},
{id:'b_5_4_not2',kind:'bubble',when:'in 5-4 not seen 2',sec:2.6,lines:[
 {who:'SCOUT',t:'Where do they come from? Every time?',face:'surprised'}]},
{id:'b_5_4_fight',kind:'bubble',when:'in 5-4 seen fight',sec:2.6,lines:[
 {who:'BRISA',t:'They know that we are here. Good. I do not like tiptoes.',face:'proud'}]},
{id:'b_5_4_finds',kind:'bubble',when:'in 5-4 the light finds us',sec:2.8,lines:[
 {who:'SIGN',t:'Who stands in the light is hit harder. They too.',face:'calm'}]},
{id:'b_5_4_quiet',kind:'bubble',when:'in 5-4 quiet',sec:3.2,lines:[
 {who:'BRISA',t:'Under this rail she fell. I never came to this side again.',face:'sad'},
 {who:'OTTA',t:'Now you did, love.',face:'calm'}]},
{id:'b_5_4_lost',kind:'bubble',when:'in 5-4 lost',sec:2.4,lines:[
 {who:'TEO',t:'My jacket is yellow. I say it only once.',face:'calm'}]},

/* ================================================================= 5-5 Nothing Happens at the Gate */
{id:'sc_505a',kind:'scene',when:'before 5-5',place:'gate',bg:'cgate',light:'night',music:'off',lines:[
 {who:'PIP',t:'"Ten at night. Nothing. Eleven. Nothing."',face:'sad',side:'l',cam:'close',wait:.9},
 {who:'LUCASTA',t:'What a beautiful page, Mr Tansey.',face:'calm',side:'r',do:'enters',snd:'key',wait:1.1},
 {who:'PIP',t:'Madam! That gate is locked!',face:'surprised',side:'l'},
 {who:'LUCASTA',t:'Yes. I have a key for it.',face:'calm',side:'r'},
 {who:'PIP',t:'You still have a line open in my book. That was 8,633 minutes ago.',face:'proud',side:'l'},
 {who:'LUCASTA',t:'You are the only one who counts them.',face:'surprised',side:'r',cam:'close',wait:.8},
 {who:'LUCASTA',t:'Nothing happens at your gate. I can make that true. For ever.',face:'calm',side:'r'},
 {who:'LUCASTA',t:'No storm. No bell. Nobody goes away. You only have to stand still.',face:'happy',side:'r'},
 {who:'PIP',t:'And the Captain?',face:'calm',side:'l',wait:.6},
 {who:'LUCASTA',t:'Would always be here.',face:'calm',side:'r'},
 {who:'PIP',t:'She IS always here, madam. That is what is wrong.',face:'sad',side:'l',cam:'close',wait:1.4},
 {who:'LUCASTA',t:'...',face:'surprised',side:'r',cam:'close',wait:1.4},
 {who:'LUCASTA',t:'That one I will write down. May I have your pencil?',face:'sad',side:'r'},
 {who:'PIP',t:'If you give it back.',face:'calm',side:'l'},
 {who:'LUCASTA',t:'In a minute.',face:'happy',side:'r',wait:.6},
 {who:'BRISA',t:'Step away from my cadet!',face:'angry',side:'l',do:'enters',mus:'tense'},
 {who:'LUCASTA',t:'Good evening, Captain. Tonight we want the same thing. That this chain holds.',face:'calm',side:'r'},
 {who:'BRISA',t:'Keech wants to cut everything. You want to hold everything. For ever.',face:'angry',side:'l'},
 {who:'TEO',t:'Is there a third thing?',face:'calm',side:'l'},
 {who:'OTTA',t:'We stand in front of it, dear. It is called a gate. It goes both ways.',face:'calm',side:'r',wait:1},
 {who:'LUCASTA',t:'They come from both sides. Good night, Mr Tansey. It is locked again.',face:'sad',side:'r',do:'leaves',snd:'key',wait:.8}]},
{id:'b_5_5_start',kind:'bubble',when:'in 5-5 start',sec:3.2,lines:[
 {who:'PIP',t:'I have a shield, Captain. It was a lid. Otta said: it knows how.',face:'proud'},
 {who:'SIGN',t:'Pip turns where you turn. Stand near him.',face:'calm'}]},
{id:'b_5_5_side',kind:'bubble',when:'in 5-5 side by side',sec:2.4,lines:[
 {who:'OTTA',t:'Side by side, dear. Lid beside lid.',face:'happy'}]},
{id:'b_5_5_captain',kind:'bubble',when:'in 5-5 captain',sec:2,lines:[
 {who:'PIP',t:'Captain?',face:'sad'}]},
{id:'b_5_5_forpip',kind:'bubble',when:'in 5-5 for pip',sec:2.6,lines:[
 {who:'SIGN',t:'A white star for Pip. Turn to it, and he blocks.',face:'calm'}]},
{id:'b_5_5_blocks',kind:'bubble',when:'in 5-5 pip blocks',sec:2.2,lines:[
 {who:'PIP',t:'It worked! It really knows how!',face:'surprised'}]},
{id:'b_5_5_stands',kind:'bubble',when:'in 5-5 pip stands',sec:2.6,lines:[
 {who:'PIP',t:'He was four times as big as me! May I write "five"?',face:'proud'}]},
{id:'b_5_5_hit',kind:'bubble',when:'in 5-5 pip hit',sec:2,lines:[
 {who:'BRISA',t:'Pip!',face:'hurt'}]},
{id:'b_5_5_up',kind:'bubble',when:'in 5-5 pip up',sec:2.4,lines:[
 {who:'PIP',t:'I am only sitting, Captain. Because of the floor.',face:'hurt'}]},
{id:'b_5_5_w2',kind:'bubble',when:'in 5-5 wave 2',sec:2.2,lines:[
 {who:'PIP',t:'More visitors. I should have put out two chairs.',face:'surprised'}]},
{id:'b_5_5_w3',kind:'bubble',when:'in 5-5 wave 3',sec:2.2,lines:[
 {who:'BRISA',t:'The last ones! Pip, stay with me!',face:'proud'}]},
{id:'b_5_5_lost',kind:'bubble',when:'in 5-5 lost',sec:2.6,lines:[
 {who:'PIP',t:'I write: "The gate is still there." The rest is nobody\'s business.',face:'hurt'}]},
{id:'sc_505b',kind:'scene',when:'after 5-5',place:'gate',bg:'cgate',light:'night',music:'calm',lines:[
 {who:'EDDA',t:'I heard a noise. What happened at the gate?',face:'surprised',side:'r',do:'enters'},
 {who:'PIP',t:'Nothing, madam.',face:'proud',side:'l',wait:.9},
 {who:'PIP',t:'Four pages of it.',face:'proud',side:'l',wait:.6},
 {who:'EDDA',t:'Ha!',face:'happy',side:'r',cam:'close',wait:.7},
 {who:'TEO',t:'Did she just laugh?',face:'surprised',side:'l'},
 {who:'EDDA',t:'I said that we would need one.',face:'calm',side:'r',wait:.5},
 {who:'PIP',t:'Captain? There was a noise before that, too. From the nettles.',face:'calm',side:'l',snd:'dora_toll',wait:1.2}]},

/* ================================================================= 5-6 The Bell That Rings Wrong */
{id:'sc_506a',kind:'scene',when:'before 5-6',place:'hollow',bg:'hollow',light:'night',music:'tense',lines:[
 {who:'DORA',t:'I TOLD YOU.',face:'angry',side:'r',cam:'place',snd:'dora_toll',wait:1.3},
 {who:'TEO',t:'That bell can talk.',face:'surprised',side:'l'},
 {who:'OTTA',t:'She has one sentence, dear. For ninety years now.',face:'sad',side:'r'},
 {who:'EDDA',t:'She rang in a calm night. The whole town ran out in socks. There was nothing.',face:'calm',side:'r'},
 {who:'EDDA',t:'So they rolled her down the cliff.',face:'calm',side:'r'},
 {who:'BRISA',t:'And then?',face:'calm',side:'l'},
 {who:'EDDA',t:'One hour later the storm came.',face:'sad',side:'r',cam:'close',wait:1.1},
 {who:'DORA',t:'I TOLD YOU.',face:'angry',side:'r',cam:'place',snd:'dora_toll',wait:.8}]},
{id:'b_5_6_rings',kind:'bubble',when:'in 5-6 three rings',sec:3.2,lines:[
 {who:'SIGN',t:'Turn to her. Stand still. Three rings come.',face:'calm'}]},
{id:'b_5_6_turn',kind:'bubble',when:'in 5-6 turn to her',sec:2.4,lines:[
 {who:'DORA',t:'NOBODY LISTENS.',face:'angry'}]},
{id:'b_5_6_still',kind:'bubble',when:'in 5-6 stand still',sec:2.4,lines:[
 {who:'OTTA',t:'Do not walk away while she speaks, love.',face:'calm'}]},
{id:'b_5_6_near',kind:'bubble',when:'in 5-6 near is quiet',sec:2.6,lines:[
 {who:'TEO',t:'Right beside her it is quiet. She only shouts at far people.',face:'surprised'}]},
{id:'b_5_6_rolls',kind:'bubble',when:'in 5-6 she rolls',sec:2.4,lines:[
 {who:'DORA',t:'THEN I COME TO YOU.',face:'angry'}]},
{id:'b_5_6_h1',kind:'bubble',when:'in 5-6 heard 1',sec:2.4,lines:[
 {who:'DORA',t:'... YOU HEARD THAT?',face:'surprised'}]},
{id:'b_5_6_h2',kind:'bubble',when:'in 5-6 heard 2',sec:2.4,lines:[
 {who:'DORA',t:'LAMPS. NINETEEN.',face:'sad'},
 {who:'PIP',t:'That is right! I had nineteen, too!',face:'happy'}]},
{id:'b_5_6_h3',kind:'bubble',when:'in 5-6 heard 3',sec:2.4,lines:[
 {who:'DORA',t:'I ... TOLD SOMEBODY.',face:'happy'}]},
{id:'b_5_6_quiet',kind:'bubble',when:'in 5-6 quiet',sec:3,lines:[
 {who:'TEO',t:'Nettles as high as my head. Who waters nettles?',face:'surprised'},
 {who:'OTTA',t:'Somebody who wants to be left alone.',face:'sad'}]},
{id:'b_5_6_lost',kind:'bubble',when:'in 5-6 lost',sec:2.4,lines:[
 {who:'DORA',t:'I TOLD YOU.',face:'sad'}]},
{id:'sc_506b',kind:'scene',when:'after 5-6',place:'hollow',bg:'hollow',light:'night',music:'sad',lines:[
 {who:'PIP',t:'Dora rang at two in the night. I heard her. I wrote it down.',face:'calm',side:'r'},
 {who:'BRISA',t:'Who read it?',face:'calm',side:'l'},
 {who:'PIP',t:'...',face:'sad',side:'r',wait:1},
 {who:'BRISA',t:'Who read it, Pip?',face:'calm',side:'l'},
 {who:'PIP',t:'Nobody. I am a cadet.',face:'sad',side:'r',cam:'close',wait:.9},
 {who:'BRISA',t:'Give me the book.',face:'sad',side:'l',wait:.6},
 {who:'BRISA',t:'"The bell was right. Heard by P. Tansy." There. I signed it.',face:'proud',side:'l',snd:'page'},
 {who:'PIP',t:'You spelled Tansey wrong, Captain.',face:'surprised',side:'r'},
 {who:'BRISA',t:'Then correct it. It is your report.',face:'calm',side:'l',cam:'close',wait:.8},
 {who:'PIP',t:'Dora? "The bell was right." It is in the book now. With ink.',face:'happy',side:'r'},
 {who:'DORA',t:'...',face:'happy',side:'r',cam:'place',mus:'off',wait:1.3},
 {who:'DORA',t:'GOOD NIGHT.',face:'happy',side:'r',cam:'place',snd:'dora_heard',wait:1.1},
 {who:'OTTA',t:'A second sentence. After ninety years.',face:'happy',side:'r',mus:'calm'},
 {who:'EDDA',t:'She comes to the gate. And whoever hears her runs. In socks, if necessary.',face:'calm',side:'r'}]},

/* ================================================================= 5-7 Harpoons in the Links */
{id:'sc_507a',kind:'scene',when:'before 5-7',place:'chainwalk',bg:'chainwalk',light:'morning',music:'tense',lines:[
 {who:'JORY',t:'Six harpoons, Captain. Six gliders pull at the links. They saw with the wind.',face:'angry',side:'r',do:'enters'},
 {who:'TEO',t:'We stand on it? On the chain? With nothing below?',face:'surprised',side:'l'},
 {who:'JORY',t:'There is a cloud below.',face:'calm',side:'r'},
 {who:'TEO',t:'That is not a floor, Jory.',face:'surprised',side:'l'},
 {who:'GETHIN',t:'My rope lies beside the iron. It hums. Listen.',face:'proud',side:'r',wait:.7},
 {who:'BRISA',t:'It was for one.',face:'sad',side:'l'},
 {who:'GETHIN',t:'It has got used to more.',face:'happy',side:'r',cam:'close',wait:.6}]},
{id:'b_5_7_start',kind:'bubble',when:'in 5-7 start',sec:3,lines:[
 {who:'SIGN',t:'Stand at a harpoon until its line is cut.',face:'calm'}]},
{id:'b_5_7_swings',kind:'bubble',when:'in 5-7 it swings',sec:2.8,lines:[
 {who:'JORY',t:'She swings! Go to the high side!',face:'surprised'}]},
{id:'b_5_7_hold',kind:'bubble',when:'in 5-7 hold on',sec:2.2,lines:[
 {who:'TEO',t:'I was at the edge. I have seen the edge. I am back.',face:'hurt'}]},
{id:'b_5_7_fall',kind:'bubble',when:'in 5-7 they fall',sec:2.6,lines:[
 {who:'OTTA',t:'Down there hangs Mother Tibb\'s net. They will be cross, not dead.',face:'calm'}]},
{id:'b_5_7_l1',kind:'bubble',when:'in 5-7 line 1',sec:2.2,lines:[
 {who:'CORIN',t:'I may cut this one? Really? Thank you!',face:'happy'}]},
{id:'b_5_7_l3',kind:'bubble',when:'in 5-7 line 3',sec:2.2,lines:[
 {who:'CORIN',t:'Three. I make a small knot at each end. Sorry. Habit.',face:'calm'}]},
{id:'b_5_7_l6',kind:'bubble',when:'in 5-7 line 6',sec:2.6,lines:[
 {who:'JORY',t:'That was the last one! She hangs free!',face:'happy'}]},
{id:'b_5_7_quiet',kind:'bubble',when:'in 5-7 quiet',sec:3.2,lines:[
 {who:'BRISA',t:'New rope, old iron. They lie there like two people who know each other.',face:'calm'}]},
{id:'b_5_7_lost',kind:'bubble',when:'in 5-7 lost',sec:2.4,lines:[
 {who:'TEO',t:'It is a very soft net. I recommend it.',face:'hurt'}]},
{id:'sc_507b',kind:'scene',when:'after 5-7',place:'quay',bg:'quay_dark',light:'night',music:'tense',lines:[
 {who:'PIP',t:'Captain! Captain! I RAN!',face:'surprised',side:'r',do:'enters',wait:.5},
 {who:'BRISA',t:'I saw it. What is it?',face:'surprised',side:'l'},
 {who:'PIP',t:'The quay is dark. All seven lamps. They land there now!',face:'surprised',side:'r'},
 {who:'BRISA',t:'So the chain was only to keep us busy.',face:'angry',side:'l',wait:.6},
 {who:'PIP',t:'It is like the first night, Captain. Two chains, you said, count again.',face:'sad',side:'r'},
 {who:'PIP',t:'Shall I wake the others?',face:'calm',side:'r',cam:'close',mus:'off',wait:1.2},
 {who:'BRISA',t:'...',face:'sad',side:'l',cam:'close',wait:1.4},
 {who:'BRISA',t:'Yes. Wake them. All of them.',face:'calm',side:'l',wait:.6},
 {who:'BRISA',t:'And say please.',face:'happy',side:'l',mus:'calm'},
 {who:'LEANDER',t:'They will come in slippers, and the wrong way round. I walk last.',face:'happy',side:'r',do:'enters',bells:3,wait:.8}]},

/* ================================================================= 5-8 Lamps from the Far End */
{id:'b_5_8_start',kind:'bubble',when:'in 5-8 start',sec:3.2,lines:[
 {who:'TEO',t:'The same quay. The same dark. Last time I came in through the roof.',face:'calm'},
 {who:'SIGN',t:'Stand at a lamp until it burns.',face:'calm'}]},
{id:'b_5_8_0',kind:'bubble',when:'in 5-8 nb 0',sec:2.8,lines:[
 {who:'TIBB',t:'My net is one arm longer now, Captain. Each year one arm.',face:'proud'}]},
{id:'b_5_8_1',kind:'bubble',when:'in 5-8 nb 1',sec:2.6,lines:[
 {who:'OTTA',t:'Barnaby still has no voice. But he throws well.',face:'happy'}]},
{id:'b_5_8_2',kind:'bubble',when:'in 5-8 nb 2',sec:2.6,lines:[
 {who:'CASSIA',t:'I can fly by night! Well. I can throw apples by night!',face:'proud'}]},
{id:'b_5_8_3',kind:'bubble',when:'in 5-8 nb 3',sec:2.6,lines:[
 {who:'CONSTANCE',t:'I waited forty years. This time I came at once.',face:'proud'}]},
{id:'b_5_8_4',kind:'bubble',when:'in 5-8 nb 4',sec:2.6,lines:[
 {who:'BRONAGH',t:'I brought a gull. She is called Captain. She does not listen either.',face:'calm'}]},
{id:'b_5_8_5',kind:'bubble',when:'in 5-8 nb 5',sec:2.6,lines:[
 {who:'JORY',t:'Hammer in the left hand, trousers in the right. Good evening!',face:'surprised'}]},
{id:'b_5_8_6',kind:'bubble',when:'in 5-8 nb 6',sec:3,lines:[
 {who:'EDDA',t:'Seven lamps. In my book that is called a town.',face:'proud'}]},
{id:'b_5_8_dark',kind:'bubble',when:'in 5-8 too dark',sec:2.6,lines:[
 {who:'SIGN',t:'In the dark they hit harder. Light the lamp first.',face:'calm'}]},
{id:'b_5_8_door',kind:'bubble',when:'in 5-8 to the door',sec:2.6,lines:[
 {who:'EDDA',t:'My door is open! Bring the last light!',face:'proud'}]},
{id:'b_5_8_lost',kind:'bubble',when:'in 5-8 lost',sec:2.6,lines:[
 {who:'OTTA',t:'The far lamp first, love. And then the next. Not all at once.',face:'calm'}]},
{id:'sc_508b',kind:'scene',when:'after 5-8',place:'kitchen',bg:'kitchen_night',light:'night',music:'calm',lines:[
 {who:'OTTA',t:'Soup for everybody who has no shoes on. So, for everybody.',face:'happy',side:'r'},
 {who:'TIBB',t:'I knit when I cannot sleep, Captain.',face:'sad',side:'r',do:'enters'},
 {who:'TIBB',t:'Ten years ago my net was one arm too short. Since then it has grown ten.',face:'sad',side:'r',cam:'close',wait:.9},
 {who:'BRISA',t:'I did not know that you do not sleep, either.',face:'sad',side:'l'},
 {who:'TIBB',t:'You never asked, dear. You always stood outside.',face:'calm',side:'r',wait:.6},
 {who:'BRISA',t:'They gave me a letter. "She is not coming back." And a line for my name.',face:'sad',side:'l',wait:.8},
 {who:'BRISA',t:'I signed it. I wanted one night without looking down.',face:'hurt',side:'l',cam:'close',wait:1.1},
 {who:'OTTA',t:'You were seventeen.',face:'sad',side:'r',wait:.6},
 {who:'TEO',t:'Where is that letter now?',face:'calm',side:'r'},
 {who:'EDDA',t:'In the great book. In Inkstair. She has a page there.',face:'calm',side:'r'},
 {who:'TEO',t:'Then we go and read it. And I ask for a way home. One trip, two forms.',face:'happy',side:'r'},
 {who:'BRISA',t:'I cannot leave my ... Is there more soup?',face:'surprised',side:'l',wait:.8},
 {who:'OTTA',t:'She sits. She eats. She even asked for more. Pip, write that down.',face:'surprised',side:'r'},
 {who:'PIP',t:'She is asleep, Otta. With the spoon.',face:'calm',side:'r',cam:'place',mus:'off',wait:1.4},
 {who:'TEO',t:'For how long?',face:'calm',side:'l',cam:'place'},
 {who:'OTTA',t:'Nine minutes. Nobody move. Nobody breathe. And somebody watch the sky for her.',face:'happy',side:'r',wait:.7},
 {who:'EVERYBODY',t:'We do.',face:'calm',side:'r',cam:'place',wait:1.2}]},

/* ================================================================= 5-9 Captain Keech */
{id:'sc_509',kind:'scene',when:'before 5-9',place:'cliffhead',bg:'cliffhead',light:'morning',music:'tense',lines:[
 {who:'KEECH',t:'Captain Vantar. She said that you would not move.',face:'calm',side:'r',do:'enters',snd:'glider_up',wait:1},
 {who:'KEECH',t:'She said it as if it hurt.',face:'calm',side:'r',cam:'close',wait:.8},
 {who:'BRISA',t:'Who said it?',face:'surprised',side:'l'},
 {who:'KEECH',t:'I do not lie, Captain. I only stop talking.',face:'calm',side:'r'},
 {who:'TEO',t:'That is a good rule. I should try it.',face:'calm',side:'l'},
 {who:'KEECH',t:'My isle had a chain like this one. It held and held. Until there were two isles.',face:'sad',side:'r'},
 {who:'KEECH',t:'What is not tied cannot be torn.',face:'proud',side:'r',wait:.7},
 {who:'OTTA',t:'Do you believe that, dear?',face:'sad',side:'r'},
 {who:'KEECH',t:'I say it every evening. Until I can sleep.',face:'sad',side:'r',cam:'close',wait:1},
 {who:'BRISA',t:'How many are up there?',face:'calm',side:'l'},
 {who:'KEECH',t:'Eighteen. I count them when they land.',face:'calm',side:'r'},
 {who:'BRISA',t:'I count, too. Four thousand and twelve. They live on this chain.',face:'proud',side:'l',wait:.6},
 {who:'KEECH',t:'Then we both know why the other one does not go home.',face:'calm',side:'r',wait:.8},
 {who:'BRISA',t:'I do not hold it alone today. Shields up!',face:'proud',side:'l',mus:'boss'}]},
{id:'b_5_9_start',kind:'bubble',when:'in 5-9 start',sec:3.4,lines:[
 {who:'KEECH',t:'Stand still, Captain. You are good at that.',face:'calm'},
 {who:'SIGN',t:'White star: turn to her. The harpoon sticks in the old post.',face:'calm'}]},
{id:'b_5_9_post',kind:'bubble',when:'in 5-9 in the post',sec:2.6,lines:[
 {who:'SIGN',t:'Tap the rope! All four pull!',face:'calm'}]},
{id:'b_5_9_c1',kind:'bubble',when:'in 5-9 caught 1',sec:2.6,lines:[
 {who:'KEECH',t:'Four on one line? That is not fair.',face:'surprised'},
 {who:'OTTA',t:'No, dear. It is nice.',face:'happy'}]},
{id:'b_5_9_c2',kind:'bubble',when:'in 5-9 caught 2',sec:2.4,lines:[
 {who:'TEO',t:'My sports teacher should see this. She would cry.',face:'proud'}]},
{id:'b_5_9_c3',kind:'bubble',when:'in 5-9 caught 3',sec:2.4,lines:[
 {who:'KEECH',t:'You do not let go. Not one of you.',face:'surprised'}]},
{id:'b_5_9_cut',kind:'bubble',when:'in 5-9 line cut',sec:2.4,lines:[
 {who:'KEECH',t:'Always cut it before it pulls you.',face:'calm'}]},
{id:'b_5_9_low',kind:'bubble',when:'in 5-9 come in low',sec:2.4,lines:[
 {who:'TEO',t:'She comes in low! Out of the red!',face:'surprised'}]},
{id:'b_5_9_knot',kind:'bubble',when:'in 5-9 double knot',sec:2,lines:[
 {who:'KEECH',t:'Double knot.',face:'proud'}]},
{id:'b_5_9_holds',kind:'bubble',when:'in 5-9 knot holds',sec:2.4,lines:[
 {who:'OTTA',t:'Now she sits in her own washing.',face:'calm'}]},
{id:'b_5_9_p2',kind:'bubble',when:'in 5-9 phase2',sec:3,lines:[
 {who:'KEECH',t:'Eighteen. All down safe. Now you and I.',face:'proud'}]},
{id:'b_5_9_p3',kind:'bubble',when:'in 5-9 phase3',sec:3,lines:[
 {who:'KEECH',t:'Do not catch me. Nobody can hold that long.',face:'hurt'}]},
{id:'b_5_9_breaks',kind:'bubble',when:'in 5-9 glider breaks',sec:2.4,lines:[
 {who:'TEO',t:'Her glider! She goes over the edge!',face:'surprised'}]},
{id:'b_5_9_hold',kind:'bubble',when:'in 5-9 hold',sec:2.8,lines:[
 {who:'KEECH',t:'Let go. It takes you, too.',face:'sad'},
 {who:'BRISA',t:'I do not let go!',face:'angry'}]},
{id:'b_5_9_h1',kind:'bubble',when:'in 5-9 hold 1',sec:1.9,lines:[
 {who:'OTTA',t:'I have you, love.',face:'proud'}]},
{id:'b_5_9_h2',kind:'bubble',when:'in 5-9 hold 2',sec:1.9,lines:[
 {who:'TEO',t:'I have Otta!',face:'hurt'}]},
{id:'b_5_9_h3',kind:'bubble',when:'in 5-9 hold 3',sec:1.9,lines:[
 {who:'PIP',t:'I have Teo! I ran!',face:'proud'}]},
{id:'b_5_9_lost',kind:'bubble',when:'in 5-9 lost',sec:2.8,lines:[
 {who:'KEECH',t:'Rest. I was alone, too, the first time.',face:'sad'}]},
{id:'sc_509a',kind:'scene',when:'after 5-9',place:'cliffhead',bg:'cliffhead',light:'morning',music:'off',order:1,lines:[
 {who:'KEECH',t:'Four of you.',face:'surprised',side:'r',cam:'close',wait:1.6},
 {who:'KEECH',t:'On one rope.',face:'sad',side:'r',cam:'close',wait:1.3},
 {who:'KEECH',t:'... I see.',face:'sad',side:'r',cam:'close',wait:1.5},
 {who:'BRISA',t:'You held somebody. And there was nobody behind you.',face:'sad',side:'l',mus:'sad',wait:.8},
 {who:'KEECH',t:'I have never told that to anybody.',face:'surprised',side:'r'},
 {who:'BRISA',t:'You did not tell it now, either.',face:'calm',side:'l',wait:.6},
 {who:'KEECH',t:'No.',face:'calm',side:'r',wait:.8},
 {who:'KEECH',t:'Four metres of old rope. For your post. It does not have to be on me.',face:'sad',side:'r',snd:'rope_creak',wait:1.1},
 {who:'OTTA',t:'There is soup. For nineteen.',face:'happy',side:'r'},
 {who:'KEECH',t:'First I count them.',face:'calm',side:'r'},
 {who:'TEO',t:'Everybody here does that. You would fit in.',face:'happy',side:'l'},
 {who:'BRISA',t:'Who cut the other chain?',face:'calm',side:'l',cam:'close',wait:.7},
 {who:'KEECH',t:'...',face:'sad',side:'r',cam:'close',mus:'off',wait:1.6},
 {who:'TEO',t:'She stopped talking.',face:'calm',side:'l'},
 {who:'KEECH',t:'Her hands are always cold. She says that she has lost her gloves at work.',face:'sad',side:'r',do:'leaves',wait:1.2},
 {who:'BRISA',t:'...',face:'hurt',side:'l',cam:'close',wait:2},
 {who:'OTTA',t:'Love. The kettle is on.',face:'sad',side:'r',mus:'sad',wait:.8}]},
{id:'sc_509b',kind:'scene',when:'after 5-9',place:'quay',bg:'quay_gold',light:'gold',music:'calm',order:2,lines:[
 {who:'EDDA',t:'The lamps, the bell, the chain. I checked all three today.',face:'calm',side:'r'},
 {who:'BRISA',t:'Pip. Stand straight.',face:'proud',side:'l'},
 {who:'PIP',t:'I am straight, Captain.',face:'calm',side:'r'},
 {who:'BRISA',t:'Then this is yours. The watch, until I come back.',face:'calm',side:'l',cam:'close',wait:.9},
 {who:'PIP',t:'What if the bell rope moves, and nobody touched it?',face:'surprised',side:'r'},
 {who:'BRISA',t:'Then ring it, Pip. Ring it hard. And wake them all.',face:'calm',side:'l'},
 {who:'PIP',t:'I am not crying. It is the wind.',face:'sad',side:'r',cam:'close',wait:.7},
 {who:'BRISA',t:'There is no wind.',face:'sad',side:'l',wait:.6},
 {who:'PIP',t:'Then I will write that down.',face:'sad',side:'r',wait:.6},
 {who:'NIM',t:'Captain? Is it tomorrow?',face:'surprised',side:'r',do:'enters',wait:.7},
 {who:'BRISA',t:'It is tomorrow, Nim.',face:'happy',side:'l',wait:.6},
 {who:'NIM',t:'Then we can go. Only ... you still hold the mooring rope.',face:'happy',side:'r',wait:.6},
 {who:'BRISA',t:'I know.',face:'sad',side:'l',cam:'close',mus:'off',wait:1.6},
 {who:'BRISA',t:'...',face:'sad',side:'l',cam:'close',wait:2.2},
 {who:'OTTA',t:'She let go. Look at that. She let go.',face:'happy',side:'r',cam:'place',snd:'rope_creak',mus:'sad',wait:1.4}]},
{id:'sc_509c',kind:'scene',when:'after 5-9',place:'ship',bg:'ship',light:'gold',music:'calm',order:3,lines:[
 {who:'TEO',t:'It is so small. The whole town fits under my thumb.',face:'surprised',side:'r'},
 {who:'NIM',t:'I fly! I really fly! In the log it will say NINE hours!',face:'happy',side:'r'},
 {who:'BRISA',t:'Quiet, please. Listen.',face:'surprised',side:'l',mus:'off',wait:.8},
 {who:'OTTA',t:'One. Two. Three.',face:'calm',side:'r',cam:'place',bells:3,wait:1.4},
 {who:'BRISA',t:'...',face:'sad',side:'l',cam:'close',wait:1.6},
 {who:'TEO',t:'Four.',face:'calm',side:'r',cam:'place',bells:1,wait:1.6},
 {who:'BRISA',t:'That one is for when I am not here.',face:'happy',side:'l',cam:'close',mus:'sad',wait:1.4},
 {who:'OTTA',t:'He rings it loud.',face:'happy',side:'r',wait:.8}]},
{id:'sc_509d',kind:'scene',when:'after 5-9',place:'maskroom',bg:'maskroom',light:'night',music:'off',order:4,lines:[
 {who:'MASK',t:'How many?',face:'calm',side:'r',black:1,wait:1.6},
 {who:'KEECH',t:'Nineteen. All down safe.',face:'calm',side:'l',do:'enters',wait:.6},
 {who:'MASK',t:'And the chain?',face:'calm',side:'r'},
 {who:'KEECH',t:'It holds. They laid a rope beside it. One piece. Four miles.',face:'calm',side:'l'},
 {who:'MASK',t:'Four miles. For whom did they make such a thing?',face:'surprised',side:'r',wait:.8},
 {who:'KEECH',t:'I stopped asking.',face:'sad',side:'l'},
 {who:'MASK',t:'And she? She stands on her quay, and she does not move.',face:'sad',side:'r',cam:'close',wait:1},
 {who:'KEECH',t:'She moved.',face:'proud',side:'l',cam:'close',wait:1.6},
 {who:'MASK',t:'Say that again.',face:'surprised',side:'r',cam:'close',wait:1.2},
 {who:'KEECH',t:'She gave a child the watch. She sails, with a cook and a tired man. She says please now.',face:'calm',side:'l'},
 {who:'MASK',t:'...',face:'sad',side:'r',cam:'place',snd:'cup',wait:2},
 {who:'MASK',t:'Where to?',face:'calm',side:'r',wait:.6},
 {who:'KEECH',t:'Inkstair.',face:'calm',side:'l',wait:.5},
 {who:'MASK',t:'Then she will read it.',face:'hurt',side:'r',cam:'close',do:'dark',mus:'tense',wait:1.8}]}
],
/* one line on the screen "Not today" (HZAPP.tips) */
tips:{'5-1':'Let the sand fall on them: lead them into the red circle, and walk out late.','5-2':'Count the gliders. Ring the last bell when many of them are in the air.','5-3':'Turn to the first star, and at once to the other one. Then hit them while the saw sticks.','5-4':'Fight outside of the light, and let them stand in it.','5-5':'Stay beside Pip. When a white star runs to him, turn there.','5-6':'Go near to her. There her rings are weak. And stand still for all three.','5-7':'Stand in the middle. From there it is one step to each high side.','5-8':'The lamp first, then the fight. In the light they hit less hard.','5-9':'Turn to the star, tap the rope, and use your ultimates while she sits on the ground.'},
home:[
 {who:'BRISA',if:{done:'5-1',not_done:'5-9'},face:'calm',t:'Two hundred and six roofs. Six need new tiles. I know now which ones.'},
 {who:'BRISA',if:{done:'5-3'},face:'sad',t:'A key hangs on the old chain post. For a door that is not there. Nobody may take it off.'},
 {who:'BRISA',if:{done:'5-5'},face:'proud',t:'Pip held the gate. I held my breath.'},
 {who:'BRISA',if:{done:'5-6'},face:'happy',t:'T-A-N-S-E-Y. I practise it.'},
 {who:'BRISA',if:{done:'5-8'},face:'surprised',t:'I slept for nine minutes. Nothing fell down. I will look into it.'},
 {who:'BRISA',if:{done:'5-9'},face:'happy',t:'My hands are empty. It feels strange. It does not feel bad.'},
 {who:'BRISA',if:{done:'5-9'},face:'sad',t:'I have two gloves now. Somewhere there are two cold hands. ... I said nothing.'},
 {who:'TEO',if:{done:'5-2'},face:'calm',t:'I now know what a gull thinks when a bell rings. It is the same thing that I think.'},
 {who:'TEO',if:{done:'5-7'},face:'hurt',t:'I walked on a chain above a cloud. My sister will not believe it. She is still typing.'},
 {who:'TEO',if:{done:'5-9'},face:'happy',t:'Inkstair has a form for everything. I will ask for the one with "Home" on it.'},
 {who:'OTTA',if:{done:'5-3'},face:'happy',t:'Dot gave me her recipe for egg and cress. Gil gave me another one. They are not speaking.'},
 {who:'OTTA',if:{done:'5-8'},face:'calm',t:'A hundred and eleven people in socks in my kitchen. The best evening for ten years.'},
 {who:'OTTA',if:{done:'5-9'},face:'sad',t:'"Lost her gloves at work." I heard it, love. I put a second cup out. Just so.'},
 {who:'LEANDER',if:{hero:'leander',done:'5-8'},face:'proud',t:'I walked last, and nobody got lost. Except me. But they came back for me!'},
 {who:'LEANDER',if:{hero:'leander',done:'5-5'},face:'sad',t:'Lucasta kept a pencil. She never keeps small things. Something is wrong with her.'}],
journal:[
 {stage:'5-1',who:'PIP',t:'One scout floated away at half past four. He waved. I waved, too. I hope that this was allowed.'},
 {stage:'5-2',who:'PIP',t:'Bell puzzle: low, middle, high. Bells in the wrong order: once. Gulls: all of them.'},
 {stage:'5-3',who:'PIP',t:'Mr and Mrs Crosscut have moved into the tower house. They brought their own door. It does not fit. They are very happy.'},
 {stage:'5-4',who:'PIP',t:'The Captain went along the ledge below the rail. I looked away, so that she could look down.'},
 {stage:'5-5',who:'PIP',t:'Visitors at the gate: about forty. One of them had a key and my pencil. I will need a new pencil. The line stays open.'},
 {stage:'5-6',who:'PIP',t:'Two in the night: Dora rang. Heard by P. Tansey, with e. Signed by the Captain, with a blot.'},
 {stage:'5-7',who:'PIP',t:'I ran. It is much faster.'},
 {stage:'5-8',who:'PIP',t:'Lamps: seven. Neighbours awake: all. Slippers found afterwards: thirty-one, all of them left ones.'},
 {stage:'5-9',who:'PIP',t:'I held Mr Teo by the belt. He says that he will never complain about belts again.'},
 {stage:'5-9',who:'PIP',t:'Watch of Lowbell. Captain away. Bell rope: quiet. Rings today: four. Everything is in order. I looked every hour. Signed, Pip Tansey, the watch.'}]};
/* all chapters in one book */
(function(){var a=window.CH1,b=window.CH5,k;if(!a||a.with5)return;a.with5=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var T=window.HZAPP&&window.HZAPP.tips,q;if(!T){if(++n>600)clearInterval(t);return}clearInterval(t);for(q in b.tips)if(!T[q])T[q]=b.tips[q]},200)}})();
