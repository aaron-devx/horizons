/* The story of chapter 6, "A Form for Everything", the first of world 2 (Inkstair). Same format as ch1.js (all fields: help in ch1.js) and ch5.js. Load it AFTER ch1.js to ch5.js: the last lines join it to window.CH1.
   New people: QUENBY, PERPETUA, OONA, POSY. Only voices, with cam:'place': VOICE, NAY, NINE, QUEUE.
   The word of the chapter is "wait". Planted here for later: Quenby puts one letter into his pocket (chapter 10), the line through every seven in the attic window (chapter 9), red ink only lies on top (chapter 10), Perpetua's red hand (chapter 10), Oona has not told the coat something (her own quest), Teo's bowl that nobody moves (chapter 8), nine hundred steps "and one" (6-6).
   Nobody says that Isaura could live (rule until 15-9). At the end Teo goes into the vault by his own choice. */
window.CH6={version:1,chapter:'c06',title:'A Form for Everything',
names:{QUENBY:'Osric Quenby',PERPETUA:'Perpetua Crail',OONA:'Oona',POSY:'Posy Umber',VOICE:'A voice',NAY:'A Nayblock',NINE:'Window Nine',QUEUE:'The Queue'},
scenes:[
/* ================================================================= 6-1 Please Wait Here */
{id:'sc_601a',kind:'scene',when:'before 6-1',place:'inkquay',bg:'inkquay',light:'day',music:'calm',order:1,lines:[
 {who:'NIM',t:'Inkstair! Nine hundred steps. Some people say nine hundred and one.',face:'happy',side:'r',do:'enters'},
 {who:'TEO',t:'Is there a lift?',face:'surprised',side:'r'},
 {who:'NIM',t:'There is a form for a lift.',face:'calm',side:'r'},
 {who:'OTTA',t:'And you, Nim? Do you come up with us?',face:'calm',side:'l'},
 {who:'NIM',t:'I guard the ship. From down here. Sitting.',face:'proud',side:'r'},
 {who:'BRISA',t:'If somebody touches the rope...',face:'calm',side:'l'},
 {who:'NIM',t:'I will sit on the rope, Captain.',face:'proud',side:'r'},
 {who:'BRISA',t:'I have never asked an office for help.',face:'sad',side:'l',cam:'close',wait:.7},
 {who:'OTTA',t:'It is like soup, love. You stand there with a bowl and you say please.',face:'happy',side:'r'}]},
{id:'sc_601b',kind:'scene',when:'before 6-1',place:'inkoffice',bg:'inkoffice',light:'day',music:'calm',order:2,lines:[
 {who:'QUENBY',t:'Captain Vantar. You must be tired. Everybody is, after the stairs.',face:'calm',side:'r',do:'enters'},
 {who:'QUENBY',t:'I am Osric Quenby. I am sorry about your arm. Please, sit.',face:'sad',side:'r'},
 {who:'BRISA',t:'I will stand. I want my levels back. And the page of Isaura Vantar.',face:'proud',side:'l'},
 {who:'QUENBY',t:'Form nine for the levels. And for the page...',face:'calm',side:'r',wait:.9},
 {who:'QUENBY',t:'Excuse me. The tea is too hot. Form forty.',face:'hurt',side:'r',snd:'cup',wait:.7},
 {who:'TEO',t:'And a way home?',face:'calm',side:'l'},
 {who:'QUENBY',t:'That is new. I shall have to draw the form myself.',face:'surprised',side:'r'},
 {who:'OTTA',t:'Is there a form for lunch?',face:'happy',side:'l'},
 {who:'QUENBY',t:'Form three. In forty years I have refused nobody.',face:'proud',side:'r'},
 {who:'QUENBY',t:'Mr. Ramos. That small lamp in your pocket. Does it ever go out?',face:'surprised',side:'r',cam:'close',wait:.6},
 {who:'TEO',t:'Only when I need it.',face:'calm',side:'l'},
 {who:'QUENBY',t:'Behind the yellow line, please. The house is a little nervous today.',face:'sad',side:'r'}]},
{id:'b_6_1_start',kind:'bubble',when:'in 6-1 start',sec:2.8,lines:[
 {who:'TEO',t:'A yellow line. I know this one. You stand behind it and look sad.',face:'calm'}]},
{id:'b_6_1_next',kind:'bubble',when:'in 6-1 next please',sec:2,lines:[
 {who:'VOICE',t:'Next, please.',face:'calm'}]},
{id:'b_6_1_polite',kind:'bubble',when:'in 6-1 they are polite',sec:2.6,lines:[
 {who:'OTTA',t:'Look at them! You waited, and now they do not know what to say.',face:'happy'}]},
{id:'b_6_1_crossed',kind:'bubble',when:'in 6-1 crossed',sec:2.4,lines:[
 {who:'NAY',t:'NO.',face:'angry'},
 {who:'TEO',t:'We crossed the line. They saw it.',face:'surprised'}]},
{id:'b_6_1_no',kind:'bubble',when:'in 6-1 first no',sec:2.4,lines:[
 {who:'OTTA',t:'It stamped the floor! It says NO!',face:'surprised'}]},
{id:'b_6_1_word',kind:'bubble',when:'in 6-1 on the word',sec:2.4,lines:[
 {who:'TEO',t:'My feet have been refused.',face:'sad'}]},
{id:'b_6_1_copies',kind:'bubble',when:'in 6-1 copies lost',sec:2.8,lines:[
 {who:'TEO',t:'The white one is down. The other two have no idea what to do.',face:'happy'}]},
{id:'b_6_1_quiet',kind:'bubble',when:'in 6-1 quiet',sec:3.2,lines:[
 {who:'BRISA',t:'Badges that nobody came back for. "Visitor, one hour."',face:'sad'}]},
{id:'b_6_1_lost',kind:'bubble',when:'in 6-1 lost',sec:2.6,lines:[
 {who:'OTTA',t:'Refused. We sit down, we eat something, and we ask again.',face:'calm'}]},
{id:'sc_601c',kind:'scene',when:'after 6-1',place:'inkhall',bg:'inkhall',light:'day',music:'calm',lines:[
 {who:'TEO',t:'I have a badge now. It says "Tea Rams, visitor".',face:'happy',side:'r'},
 {who:'OTTA',t:'Mine says "Oven, one piece".',face:'happy',side:'r'},
 {who:'BRISA',t:'"Brizza van Tar."',face:'calm',side:'l',wait:.6},
 {who:'TEO',t:'It has a certain sound.',face:'calm',side:'r'},
 {who:'BRISA',t:'They have written us down for three hundred years. And they cannot spell us.',face:'angry',side:'l'},
 {who:'OTTA',t:'What do we need, love?',face:'calm',side:'r'},
 {who:'TEO',t:'Form nine. White, pink and yellow. All three, or it does not count.',face:'calm',side:'r'},
 {who:'BRISA',t:'Where do we find it?',face:'calm',side:'l'},
 {who:'OTTA',t:'Where the noise is.',face:'surprised',side:'r',snd:'press_prints',wait:.6}]},

/* ================================================================= 6-2 White, Pink, Yellow */
{id:'sc_602a',kind:'scene',when:'before 6-2',place:'copyroom',bg:'copyroom',light:'night',music:'tense',lines:[
 {who:'TEO',t:'A press that prints by itself. It looks very proud of it.',face:'surprised',side:'r',snd:'press_prints'},
 {who:'OTTA',t:'And the paper gets up and walks away.',face:'surprised',side:'r'},
 {who:'BRISA',t:'One form, three colours.',face:'calm',side:'l'},
 {who:'TEO',t:'The white one has the ideas. The other two copy it. I went to school with them.',face:'calm',side:'r'},
 {who:'OTTA',t:'Which one do we need first?',face:'calm',side:'r'},
 {who:'TEO',t:'There is a list on the wall. Of course there is a list.',face:'happy',side:'r',wait:.5}]},
{id:'b_6_2_three',kind:'bubble',when:'in 6-2 three colours',sec:2.8,lines:[
 {who:'TEO',t:'It wants them in the right order. The next one shines.',face:'calm'}]},
{id:'b_6_2_s1',kind:'bubble',when:'in 6-2 sheet 1',sec:1.8,lines:[
 {who:'BRISA',t:'One.',face:'proud'}]},
{id:'b_6_2_s2',kind:'bubble',when:'in 6-2 sheet 2',sec:1.8,lines:[
 {who:'BRISA',t:'Two. One more!',face:'proud'}]},
{id:'b_6_2_all',kind:'bubble',when:'in 6-2 three sheets',sec:2.6,lines:[
 {who:'TEO',t:'It is complete! I was never so proud of paper.',face:'happy'}]},
{id:'b_6_2_wrong',kind:'bubble',when:'in 6-2 wrong colour',sec:2.4,lines:[
 {who:'OTTA',t:'Not that one, love. Look at the list.',face:'calm'}]},
{id:'b_6_2_prints',kind:'bubble',when:'in 6-2 it prints',sec:2.2,lines:[
 {who:'TEO',t:'It makes more of them!',face:'surprised'}]},
{id:'b_6_2_quiet',kind:'bubble',when:'in 6-2 quiet',sec:3,lines:[
 {who:'OTTA',t:'They hang there like washing. I would like to fold them.',face:'happy'}]},
{id:'b_6_2_lost',kind:'bubble',when:'in 6-2 lost',sec:2.4,lines:[
 {who:'TEO',t:'Paper cuts. A hundred of them. Do not laugh.',face:'hurt'}]},
{id:'sc_602b',kind:'scene',when:'after 6-2',place:'copyroom',bg:'copyroom',light:'night',music:'calm',lines:[
 {who:'BRISA',t:'White, pink, yellow. Where do I give it in?',face:'proud',side:'l'},
 {who:'TEO',t:'At window nine.',face:'calm',side:'r'},
 {who:'BRISA',t:'There are eight windows.',face:'surprised',side:'l'},
 {who:'TEO',t:'I know. I counted them, too.',face:'calm',side:'r',wait:.6},
 {who:'OTTA',t:'Then we look for the one that nobody looks for.',face:'happy',side:'r'}]},

/* ================================================================= 6-3 Back in Five Minutes */
{id:'sc_603a',kind:'scene',when:'before 6-3',place:'inkhall',bg:'inkhall',light:'gold',music:'calm',lines:[
 {who:'OONA',t:'Do you need a place in the line? One coin an hour.',face:'calm',side:'r',do:'enters'},
 {who:'TEO',t:'You stand in line for a living?',face:'surprised',side:'l'},
 {who:'OONA',t:'I sit. Standing is two coins.',face:'proud',side:'r'},
 {who:'BRISA',t:'But there is nobody else here.',face:'calm',side:'l'},
 {who:'OONA',t:'So you are second. I am first. Since Tuesday.',face:'calm',side:'r'},
 {who:'OTTA',t:'What does that sign say, love?',face:'calm',side:'l'},
 {who:'OONA',t:'"Back in five minutes."',face:'calm',side:'r'},
 {who:'BRISA',t:'How long has it hung there?',face:'calm',side:'l'},
 {who:'OONA',t:'Thirty years. My mother says that they are long minutes.',face:'calm',side:'r',wait:.6},
 {who:'TEO',t:'There is a light behind the shutter. Somebody is in there.',face:'surprised',side:'l'},
 {who:'OONA',t:'Nobody ever went in. And nobody ever came out. I would know it.',face:'surprised',side:'r',mus:'off',wait:.8},
 {who:'NINE',t:'CLOSED.',face:'angry',side:'r',cam:'place',snd:'shutter_down',wait:1}]},
{id:'b_6_3_up',kind:'bubble',when:'in 6-3 shutter up',sec:3,lines:[
 {who:'TEO',t:'It looks out after it has hit! Keep your skills for the lamp inside!',face:'surprised'}]},
{id:'b_6_3_stays',kind:'bubble',when:'in 6-3 it stays open',sec:2.4,lines:[
 {who:'BRISA',t:'The shutter is stuck! Now, all of you!',face:'proud'}]},
{id:'b_6_3_three',kind:'bubble',when:'in 6-3 three skills',sec:2.4,lines:[
 {who:'OTTA',t:'Now THAT is a complaint.',face:'happy'}]},
{id:'b_6_3_seat',kind:'bubble',when:'in 6-3 take a seat',sec:2,lines:[
 {who:'NINE',t:'TAKE A SEAT.',face:'angry'}]},
{id:'b_6_3_hinge',kind:'bubble',when:'in 6-3 one hinge',sec:2.6,lines:[
 {who:'TEO',t:'It hangs on one hinge. I know that feeling.',face:'calm'}]},
{id:'b_6_3_quiet',kind:'bubble',when:'in 6-3 quiet',sec:3,lines:[
 {who:'OTTA',t:'Umbrellas. Nobody came back for them. In a town where it rains every day!',face:'surprised'}]},
{id:'b_6_3_lost',kind:'bubble',when:'in 6-3 lost',sec:2.6,lines:[
 {who:'OONA',t:'You lost your place. I kept it for you. One coin, please.',face:'calm'}]},
{id:'sc_603b',kind:'scene',when:'after 6-3',place:'inkhall',bg:'inkhall',light:'gold',music:'calm',lines:[
 {who:'OTTA',t:'A lamp, a chair and a cup. And the tea is still warm.',face:'surprised',side:'r',wait:.8},
 {who:'TEO',t:'After thirty years?',face:'surprised',side:'r'},
 {who:'OONA',t:'Long minutes.',face:'calm',side:'r'},
 {who:'BRISA',t:'And a stamp. It moves.',face:'surprised',side:'l',snd:'no_stamp',wait:.9},
 {who:'TEO',t:'"APPROVED." It stamped it by itself! I want to frame this.',face:'happy',side:'r'},
 {who:'BRISA',t:'What do I owe you, Oona?',face:'calm',side:'l'},
 {who:'OONA',t:'Two coins. You stood.',face:'proud',side:'r'},
 {who:'OONA',t:'Now you must go to the permits. I would not do it. But I am nine.',face:'calm',side:'r',wait:.5}]},

/* ================================================================= 6-4 Cut Here */
{id:'sc_604a',kind:'scene',when:'before 6-4',place:'permits',bg:'permits',light:'gold',music:'tense',lines:[
 {who:'TEO',t:'Twelve doors. All tied shut. With bows.',face:'surprised',side:'r'},
 {who:'OTTA',t:'They are very good bows.',face:'happy',side:'r'},
 {who:'BRISA',t:'Somebody wrote "Cut here". And somebody crossed it out.',face:'calm',side:'l'},
 {who:'TEO',t:'Levels, the page of a person, a way home. So three doors.',face:'calm',side:'r'},
 {who:'BRISA',t:'Then we cut six. To be sure.',face:'proud',side:'l',wait:.4},
 {who:'OTTA',t:'Loves? That reel of ribbon has an eye.',face:'surprised',side:'r',wait:.5}]},
{id:'b_6_4_loose',kind:'bubble',when:'in 6-4 loose end',sec:2.6,lines:[
 {who:'TEO',t:'That bow has a loose end. It WANTS to be cut.',face:'happy'}]},
{id:'b_6_4_bow',kind:'bubble',when:'in 6-4 bow',sec:2.6,lines:[
 {who:'TEO',t:'It tied my shoes together. And then it tied them to Otta.',face:'hurt'}]},
{id:'b_6_4_fall',kind:'bubble',when:'in 6-4 ribbons fall',sec:2.4,lines:[
 {who:'OTTA',t:'It is gone, and all its ribbons give up.',face:'happy'}]},
{id:'b_6_4_c2',kind:'bubble',when:'in 6-4 cut 2',sec:2.2,lines:[
 {who:'TEO',t:'This door says "Weather, old".',face:'calm'}]},
{id:'b_6_4_open',kind:'bubble',when:'in 6-4 doors open',sec:2.6,lines:[
 {who:'TEO',t:'"Weather", "Fish", and "Other fish".',face:'surprised'}]},
{id:'b_6_4_rest',kind:'bubble',when:'in 6-4 cut the rest',sec:2.4,lines:[
 {who:'OTTA',t:'The doors are still tied, love. Look for the loose end.',face:'calm'}]},
{id:'b_6_4_open2',kind:'bubble',when:'in 6-4 doors open 2',sec:2.6,lines:[
 {who:'BRISA',t:'"Levels." "Lost ships." And this one says "Persons".',face:'surprised'}]},
{id:'b_6_4_quiet',kind:'bubble',when:'in 6-4 quiet',sec:3.4,lines:[
 {who:'TEO',t:'Stamps. "Maybe." "Later." "Ask Osric." The last one is quite worn out.',face:'calm'}]},
{id:'b_6_4_lost',kind:'bubble',when:'in 6-4 lost',sec:2.6,lines:[
 {who:'OTTA',t:'We were tied up. I mean it. Can somebody open this bow?',face:'calm'}]},
{id:'sc_604b',kind:'scene',when:'after 6-4',place:'permits',bg:'permits',light:'gold',music:'tense',lines:[
 {who:'PERPETUA',t:'You are four minutes early. That is also not on time.',face:'angry',side:'r',do:'enters'},
 {who:'BRISA',t:'I have an approved form.',face:'proud',side:'l'},
 {who:'PERPETUA',t:'Form nine is for levels. You stand in front of "Persons". Two steps to the left.',face:'calm',side:'r'},
 {who:'BRISA',t:'I want the page of Isaura Vantar.',face:'calm',side:'l',cam:'close'},
 {who:'PERPETUA',t:'That page is struck. A struck page is not there.',face:'calm',side:'r',wait:.9},
 {who:'TEO',t:'Then why do you have a door for it?',face:'calm',side:'l',wait:.5},
 {who:'PERPETUA',t:'Crail. Examiner. I ask. I do not answer.',face:'angry',side:'r'},
 {who:'OTTA',t:'Your hand is all red, dear. Did you hurt yourself?',face:'sad',side:'l'},
 {who:'PERPETUA',t:'It is ink.',face:'hurt',side:'r',cam:'close',wait:1},
 {who:'PERPETUA',t:'You may wait. Waiting costs nothing.',face:'calm',side:'r',do:'leaves'},
 {who:'TEO',t:'She looked at my pocket. And she wrote something down.',face:'surprised',side:'l',wait:.6}]},

/* ================================================================= 6-5 The Ink Cellar */
{id:'sc_605a',kind:'scene',when:'before 6-5',place:'inkcellar',bg:'inkcellar',light:'night',music:'tense',lines:[
 {who:'POSY',t:'Stop! That is violet. Violet is for names. Do you want to walk in names?',face:'angry',side:'r',do:'enters'},
 {who:'OTTA',t:'Where does it all come from, love?',face:'surprised',side:'l'},
 {who:'POSY',t:'From five taps. They opened by themselves. I shut them. They opened again.',face:'angry',side:'r'},
 {who:'TEO',t:'You shut them alone?',face:'surprised',side:'l'},
 {who:'POSY',t:'With these.',face:'proud',side:'r'},
 {who:'POSY',t:'And with one ear. It was a long night.',face:'calm',side:'r',wait:.6},
 {who:'BRISA',t:'You take the taps. We take the rest.',face:'proud',side:'l'},
 {who:'POSY',t:'The glass ones come for the ink. The others come for me. I do not know why. I am very nice.',face:'surprised',side:'r'}]},
{id:'b_6_5_starts',kind:'bubble',when:'in 6-5 posy starts',sec:2.8,lines:[
 {who:'POSY',t:'First tap! Stay near me. I am faster when somebody watches my back.',face:'proud'}]},
{id:'b_6_5_dry',kind:'bubble',when:'in 6-5 dry',sec:3,lines:[
 {who:'POSY',t:'That one is empty! It must drink first. Do not let it!',face:'surprised'}]},
{id:'b_6_5_at',kind:'bubble',when:'in 6-5 at posy',sec:2.2,lines:[
 {who:'BRISA',t:'That one runs at Posy!',face:'angry'}]},
{id:'b_6_5_stopped',kind:'bubble',when:'in 6-5 stopped him',sec:2.4,lines:[
 {who:'POSY',t:'Thank you! It wanted to stamp my ear!',face:'happy'}]},
{id:'b_6_5_hit',kind:'bubble',when:'in 6-5 posy hit',sec:2.2,lines:[
 {who:'POSY',t:'Ow! I am WORKING here!',face:'hurt'}]},
{id:'b_6_5_up',kind:'bubble',when:'in 6-5 posy up',sec:2.2,lines:[
 {who:'POSY',t:'I am up. I am fine. I am very angry.',face:'angry'}]},
{id:'b_6_5_feet',kind:'bubble',when:'in 6-5 wet feet',sec:2.6,lines:[
 {who:'TEO',t:'My shoes are violet now. They were brown. They were my only ones.',face:'sad'}]},
{id:'b_6_5_t1',kind:'bubble',when:'in 6-5 tap 1',sec:1.8,lines:[
 {who:'POSY',t:'One! Look, the floor gets dry.',face:'happy'}]},
{id:'b_6_5_t3',kind:'bubble',when:'in 6-5 tap 3',sec:1.8,lines:[
 {who:'POSY',t:'Three. Who BUILT this?',face:'angry'}]},
{id:'b_6_5_t4',kind:'bubble',when:'in 6-5 tap 4',sec:1.8,lines:[
 {who:'POSY',t:'Four! One more!',face:'proud'}]},
{id:'b_6_5_all',kind:'bubble',when:'in 6-5 all taps',sec:2.6,lines:[
 {who:'POSY',t:'All five! Do you hear that? Nothing! It is beautiful!',face:'happy'}]},
{id:'b_6_5_lost',kind:'bubble',when:'in 6-5 lost',sec:2.4,lines:[
 {who:'POSY',t:'Up the ladder! All of you! We try again when it is lower.',face:'surprised'}]},
{id:'sc_605b',kind:'scene',when:'after 6-5',place:'inkcellar',bg:'inkcellar',light:'night',music:'calm',lines:[
 {who:'POSY',t:'Mm. Iron. Very fine iron, from the chains. Forty years old.',face:'calm',side:'r'},
 {who:'TEO',t:'Did you just taste it?',face:'surprised',side:'l'},
 {who:'POSY',t:'That is why a name holds in it. The ink keeps a little of what somebody did.',face:'proud',side:'r'},
 {who:'POSY',t:'I told my master. He told me to stir.',face:'angry',side:'r',wait:.5},
 {who:'BRISA',t:'And the red ink? For the names that they strike?',face:'calm',side:'l',cam:'close',wait:.6},
 {who:'POSY',t:'Red only lies on top. That is all that it can do.',face:'calm',side:'r'},
 {who:'POSY',t:'What is under it stays.',face:'calm',side:'r',wait:.8},
 {who:'BRISA',t:'...',face:'sad',side:'l',cam:'close',wait:1.4},
 {who:'OTTA',t:'Eat something, child. And wash your ear.',face:'happy',side:'r'},
 {who:'POSY',t:'I did. It stays. And if you go up tonight, count the steps!',face:'happy',side:'r'}]},

/* ================================================================= 6-6 One Step More */
{id:'sc_606a',kind:'scene',when:'before 6-6',place:'greatstair',bg:'greatstair',light:'night',music:'calm',lines:[
 {who:'TEO',t:'Thirty-eight. Thirty-nine. Forty.',face:'calm',side:'r',wait:.5},
 {who:'TEO',t:'OW!',face:'hurt',side:'r',snd:'step_jumps',wait:.6},
 {who:'BRISA',t:'There are forty steps.',face:'calm',side:'l'},
 {who:'TEO',t:'Then what did I fall over just now?',face:'surprised',side:'r'},
 {who:'OTTA',t:'Look at the people. At the top they all lift their feet. The whole town walks like that.',face:'surprised',side:'r'},
 {who:'TEO',t:'So there is one step more. In the dark. I love this town.',face:'calm',side:'r'},
 {who:'BRISA',t:'Stand still. Listen.',face:'calm',side:'l',mus:'off',wait:1},
 {who:'BRISA',t:'It laughs.',face:'surprised',side:'l',cam:'close',snd:'step_laughs',wait:1}]},
{id:'b_6_6_hides',kind:'bubble',when:'in 6-6 it hides',sec:2.6,lines:[
 {who:'TEO',t:'Where is it? They are ALL steps!',face:'surprised'}]},
{id:'b_6_6_only',kind:'bubble',when:'in 6-6 only a step',sec:2.2,lines:[
 {who:'OTTA',t:'That one is only a step, love.',face:'calm'}]},
{id:'b_6_6_found',kind:'bubble',when:'in 6-6 found it',sec:2,lines:[
 {who:'BRISA',t:'There you are!',face:'proud'}]},
{id:'b_6_6_jumps',kind:'bubble',when:'in 6-6 it jumps up',sec:2.4,lines:[
 {who:'TEO',t:'It was behind me! It was behind me all the time!',face:'surprised'}]},
{id:'b_6_6_ow',kind:'bubble',when:'in 6-6 stumbled',sec:2,lines:[
 {who:'TEO',t:'Ow. Now the other foot.',face:'hurt'}]},
{id:'b_6_6_laughs',kind:'bubble',when:'in 6-6 it laughs',sec:2.4,lines:[
 {who:'OTTA',t:'It laughs so much that it cannot get up. Quick!',face:'happy'}]},
{id:'b_6_6_lamp',kind:'bubble',when:'in 6-6 a lamp goes out',sec:2,lines:[
 {who:'OTTA',t:'There goes a lamp.',face:'surprised'}]},
{id:'b_6_6_dark',kind:'bubble',when:'in 6-6 dark',sec:2.8,lines:[
 {who:'TEO',t:'Look at the floor! It leaves footprints, and they shine!',face:'surprised'}]},
{id:'b_6_6_quiet',kind:'bubble',when:'in 6-6 quiet',sec:3,lines:[
 {who:'OTTA',t:'Shoes that came off here. The owners hopped home.',face:'happy'}]},
{id:'b_6_6_lost',kind:'bubble',when:'in 6-6 lost',sec:2.4,lines:[
 {who:'TEO',t:'We lost. Against a stair.',face:'hurt'}]},
{id:'sc_606b',kind:'scene',when:'after 6-6',place:'greatstair',bg:'greatstair',light:'night',music:'calm',lines:[
 {who:'BRISA',t:'It is one step too many. Nobody has a place for it.',face:'sad',side:'l'},
 {who:'TEO',t:'I think that it only wanted to be noticed.',face:'calm',side:'r',wait:.7},
 {who:'OTTA',t:'Up there is a gap. Look. Just as wide.',face:'surprised',side:'r'},
 {who:'BRISA',t:'Everybody, lift!',face:'proud',side:'l',snd:'stair_flat',wait:1},
 {who:'TEO',t:'Forty-one steps. It fits.',face:'happy',side:'r'},
 {who:'BRISA',t:'And now nobody will fall any more.',face:'proud',side:'l',wait:.8},
 {who:'VOICE',t:'Ow!',face:'hurt',side:'r',cam:'place',snd:'step_jumps',wait:.7},
 {who:'OTTA',t:'They still lift their feet, love. Give them a year.',face:'happy',side:'r'}]},

/* ================================================================= 6-7 Paper Slide */
{id:'sc_607a',kind:'scene',when:'before 6-7',place:'whitestair',bg:'whitestair',light:'day',music:'calm',lines:[
 {who:'OTTA',t:'That attic door up there. It bends. Should a door bend?',face:'surprised',side:'r'},
 {who:'TEO',t:'It says "Complaints. Full."',face:'calm',side:'r'},
 {who:'BRISA',t:'How many are in there?',face:'calm',side:'l'},
 {who:'TEO',t:'Three hundred years of them.',face:'surprised',side:'r',wait:.6},
 {who:'BRISA',t:'Nobody touches that door.',face:'angry',side:'l'},
 {who:'TEO',t:'I only looked at it!',face:'surprised',side:'r',snd:'paper_rumbles',mus:'tense',wait:.9},
 {who:'OTTA',t:'Up the stairs! And when it comes, into a doorway!',face:'surprised',side:'r'}]},
{id:'b_6_7_comes',kind:'bubble',when:'in 6-7 paper comes',sec:2.2,lines:[
 {who:'TEO',t:'It comes down! All of it!',face:'surprised'}]},
{id:'b_6_7_door',kind:'bubble',when:'in 6-7 in the doorway',sec:2.2,lines:[
 {who:'OTTA',t:'In here, loves. Bellies in.',face:'calm'}]},
{id:'b_6_7_past',kind:'bubble',when:'in 6-7 it goes past',sec:2.8,lines:[
 {who:'TEO',t:'"Dear sirs, for the ninth time" ... It went by too fast.',face:'calm'}]},
{id:'b_6_7_buried',kind:'bubble',when:'in 6-7 buried',sec:2.4,lines:[
 {who:'TEO',t:'I am somewhere under the letter K. Send soup.',face:'hurt'}]},
{id:'b_6_7_foes',kind:'bubble',when:'in 6-7 they are buried',sec:2,lines:[
 {who:'TEO',t:'Ha! They are filed!',face:'happy'}]},
{id:'b_6_7_flat',kind:'bubble',when:'in 6-7 lies down',sec:2.8,lines:[
 {who:'BRISA',t:'It lies flat! Behind it the paper cannot reach us.',face:'proud'}]},
{id:'b_6_7_top',kind:'bubble',when:'in 6-7 top step',sec:2.4,lines:[
 {who:'OTTA',t:'From up here you hit much harder. And it has a nice view.',face:'happy'}]},
{id:'b_6_7_half',kind:'bubble',when:'in 6-7 half way',sec:2.2,lines:[
 {who:'BRISA',t:'Three landings. Three more.',face:'proud'}]},
{id:'b_6_7_quiet',kind:'bubble',when:'in 6-7 quiet',sec:3.8,lines:[
 {who:'BRISA',t:'A window seat. Somebody cut numbers into the wood, with a line through every seven.',face:'sad'},
 {who:'BRISA',t:'My sister wrote them like that. Many people do.',face:'sad'}]},
{id:'b_6_7_lost',kind:'bubble',when:'in 6-7 lost',sec:2.4,lines:[
 {who:'OTTA',t:'I have pulled everybody out. Once more, and faster.',face:'calm'}]},
{id:'sc_607b',kind:'scene',when:'after 6-7',place:'whitestair',bg:'whitestair',light:'day',music:'calm',lines:[
 {who:'QUENBY',t:'I am sorry. I really am. That door should have held until I am dead.',face:'hurt',side:'r',do:'enters'},
 {who:'TEO',t:'You did not spill your tea.',face:'surprised',side:'l'},
 {who:'QUENBY',t:'Practice.',face:'proud',side:'r',wait:.5},
 {who:'BRISA',t:'What is all this?',face:'calm',side:'l'},
 {who:'QUENBY',t:'Complaints. I have answered every one of them. By hand.',face:'calm',side:'r'},
 {who:'BRISA',t:'And did you send the answers?',face:'calm',side:'l',wait:.6},
 {who:'QUENBY',t:'No. They were true. True answers make people unhappy.',face:'sad',side:'r',cam:'close',wait:.8},
 {who:'OTTA',t:'And no answer makes them happy?',face:'sad',side:'l'},
 {who:'QUENBY',t:'It makes them wait, madam. Waiting is quiet.',face:'sad',side:'r',wait:.8},
 {who:'QUENBY',t:'Your form is approved, Captain. I only have to count the book. Until closing time, please.',face:'calm',side:'r'},
 {who:'TEO',t:'He picked up one letter. Only one. He put it into his pocket.',face:'surprised',side:'l',cam:'close',wait:.7}]},

/* ================================================================= 6-8 A Sandwich for a Coat */
{id:'sc_608a',kind:'scene',when:'before 6-8',place:'longlanding',bg:'longlanding',light:'gold',music:'calm',lines:[
 {who:'BRISA',t:'Whose coats are these?',face:'surprised',side:'l'},
 {who:'OONA',t:'People left them to keep their place. Then they went home for supper.',face:'calm',side:'r',do:'enters'},
 {who:'OTTA',t:'When was that, love?',face:'calm',side:'l'},
 {who:'OONA',t:'Before I was born.',face:'calm',side:'r',wait:.6},
 {who:'OTTA',t:'Is one of them yours?',face:'sad',side:'l'},
 {who:'OONA',t:'Grandad’s. The green one. I bring it half a sandwich every day.',face:'proud',side:'r'},
 {who:'TEO',t:'What was he waiting for?',face:'calm',side:'l'},
 {who:'OONA',t:'He never told us. He only said that he was nearly at the front.',face:'sad',side:'r',wait:.7},
 {who:'BRISA',t:'We walk with you.',face:'calm',side:'l'},
 {who:'OONA',t:'I stop at every line on the floor. So do not pull me. A place in a line is a promise.',face:'proud',side:'r'}]},
{id:'b_6_8_stops',kind:'bubble',when:'in 6-8 she stops',sec:2.8,lines:[
 {who:'OONA',t:'Here is a line. I wait. Please stand beside me.',face:'calm'}]},
{id:'b_6_8_l1',kind:'bubble',when:'in 6-8 line 1',sec:2,lines:[
 {who:'OONA',t:'Thank you. Now we may.',face:'happy'}]},
{id:'b_6_8_l3',kind:'bubble',when:'in 6-8 line 3',sec:2.8,lines:[
 {who:'TEO',t:'Nobody looks. We could just walk over it.',face:'calm'},
 {who:'OONA',t:'I look.',face:'angry'}]},
{id:'b_6_8_l5',kind:'bubble',when:'in 6-8 line 5',sec:2.6,lines:[
 {who:'TEO',t:'I start to like it. You stand there, and nobody wants anything from you.',face:'happy'}]},
{id:'b_6_8_squash',kind:'bubble',when:'in 6-8 squashed',sec:2,lines:[
 {who:'OONA',t:'Mind the sandwich!',face:'angry'}]},
{id:'b_6_8_to',kind:'bubble',when:'in 6-8 to the green coat',sec:2.4,lines:[
 {who:'OONA',t:'He stands at the very end. Come!',face:'happy'}]},
{id:'b_6_8_coat',kind:'bubble',when:'in 6-8 green coat',sec:3,lines:[
 {who:'OONA',t:'Good evening, Grandad. It is egg today.',face:'happy'}]},
{id:'b_6_8_quiet',kind:'bubble',when:'in 6-8 quiet',sec:3,lines:[
 {who:'OTTA',t:'Folding stools with names on them. "Reserved for later."',face:'sad'}]},
{id:'b_6_8_lost',kind:'bubble',when:'in 6-8 lost',sec:2.4,lines:[
 {who:'OONA',t:'Nothing is lost. We stand in line again.',face:'calm'}]},
{id:'sc_608b',kind:'scene',when:'after 6-8',place:'longlanding',bg:'longlanding',light:'gold',music:'calm',lines:[
 {who:'OONA',t:'The news, Grandad. Window nine has opened. A stair has one step more. And I have friends who walk slowly.',face:'happy',side:'r'},
 {who:'OTTA',t:'Does it ever answer, love?',face:'sad',side:'l',wait:.6},
 {who:'OONA',t:'It is a coat.',face:'calm',side:'r',wait:.8},
 {who:'OONA',t:'There is one thing that I have not told it yet.',face:'sad',side:'r',cam:'close',wait:1},
 {who:'OTTA',t:'...',face:'sad',side:'l',wait:.8},
 {who:'VOICE',t:'Closing time.',face:'calm',side:'r',cam:'place',bells:1,mus:'off',do:'dark',wait:1.2},
 {who:'OONA',t:'Captain? The coats have turned round. They never did that.',face:'surprised',side:'r',mus:'tense',wait:.6}]},

/* ================================================================= 6-9 The Queue */
{id:'sc_609a',kind:'scene',when:'before 6-9',place:'longlanding',bg:'longlanding',light:'night',music:'tense',lines:[
 {who:'QUEUE',t:'THERE IS A LINE.',face:'angry',side:'r',cam:'place',snd:'queue_turns',wait:.8},
 {who:'OONA',t:'They think that you want to push in.',face:'surprised',side:'r'},
 {who:'BRISA',t:'I only want to go past!',face:'angry',side:'l'},
 {who:'OONA',t:'Everybody who pushes in says that.',face:'calm',side:'r'},
 {who:'TEO',t:'Forty coats. Nobody is in them. And they are all cross with us.',face:'surprised',side:'l'},
 {who:'OONA',t:'Go round the end. ALWAYS round the end. And if a place gets free, take it!',face:'proud',side:'r'}]},
{id:'b_6_9_p1',kind:'bubble',when:'in 6-9 pushing in 1',sec:2.4,lines:[
 {who:'QUEUE',t:'THE END IS AT THE BACK.',face:'angry'}]},
{id:'b_6_9_p2',kind:'bubble',when:'in 6-9 pushing in 2',sec:2.4,lines:[
 {who:'QUEUE',t:'WE WERE HERE FIRST.',face:'angry'}]},
{id:'b_6_9_p3',kind:'bubble',when:'in 6-9 pushing in 3',sec:2.4,lines:[
 {who:'QUEUE',t:'YOUNG LADY!',face:'angry'},
 {who:'OTTA',t:'I think that they mean me.',face:'happy'}]},
{id:'b_6_9_free',kind:'bubble',when:'in 6-9 a free place',sec:2.4,lines:[
 {who:'OONA',t:'There! A free place at the end! Stand in it!',face:'happy'}]},
{id:'b_6_9_inline',kind:'bubble',when:'in 6-9 in line',sec:3,lines:[
 {who:'OTTA',t:'Good evening. Cold tonight, is it not?',face:'happy'},
 {who:'QUEUE',t:'YES. VERY.',face:'calm'}]},
{id:'b_6_9_bump',kind:'bubble',when:'in 6-9 they bump',sec:2.4,lines:[
 {who:'TEO',t:'They bumped into each other! All forty!',face:'happy'}]},
{id:'b_6_9_ph2',kind:'bubble',when:'in 6-9 phase2',sec:2.4,lines:[
 {who:'QUEUE',t:'TWO LINES, PLEASE.',face:'angry'}]},
{id:'b_6_9_close',kind:'bubble',when:'in 6-9 closing time',sec:2.6,lines:[
 {who:'BRISA',t:'They close the gap! Get out behind them!',face:'angry'}]},
{id:'b_6_9_num',kind:'bubble',when:'in 6-9 take a number',sec:2.8,lines:[
 {who:'QUEUE',t:'TAKE A NUMBER.',face:'angry'},
 {who:'TEO',t:'One, two, three, four. Turn to each of them!',face:'surprised'}]},
{id:'b_6_9_numok',kind:'bubble',when:'in 6-9 all numbers',sec:2.2,lines:[
 {who:'TEO',t:'All of them! What have we won?',face:'happy'}]},
{id:'b_6_9_ph3',kind:'bubble',when:'in 6-9 phase3',sec:2.4,lines:[
 {who:'QUEUE',t:'THE WINDOW IS BEHIND US.',face:'angry'}]},
{id:'b_6_9_turn',kind:'bubble',when:'in 6-9 turn around',sec:2.6,lines:[
 {who:'OTTA',t:'They swing round like a gate! Get close to the first one!',face:'surprised'}]},
{id:'b_6_9_lost',kind:'bubble',when:'in 6-9 lost',sec:2.4,lines:[
 {who:'QUEUE',t:'NEXT.',face:'calm'}]},
{id:'sc_609b',kind:'scene',when:'after 6-9',place:'longlanding',bg:'longlanding',light:'night',music:'calm',order:1,lines:[
 {who:'QUEUE',t:'IS IT ... OUR TURN?',face:'sad',side:'r',cam:'place',wait:1.2},
 {who:'BRISA',t:'Yes. It is your turn. All of you.',face:'calm',side:'l',cam:'close',wait:.8},
 {who:'OTTA',t:'So. Who is first? What can I do for you, dear?',face:'happy',side:'r'},
 {who:'TEO',t:'He wants a permit for a balcony. Approved! I love this stamp.',face:'happy',side:'r',snd:'no_stamp',wait:.5},
 {who:'OTTA',t:'She asks for her umbrella. We know where that is!',face:'happy',side:'r'},
 {who:'TEO',t:'Approved. Approved. This one only wanted to say good morning. Approved.',face:'calm',side:'r',snd:'no_stamp',wait:.7},
 {who:'OONA',t:'And the green one?',face:'calm',side:'r',wait:.8},
 {who:'BRISA',t:'He is next, Oona. There is nobody in front of him.',face:'calm',side:'l',cam:'close',wait:1},
 {who:'OONA',t:'Then he was right. He was nearly at the front.',face:'happy',side:'r',cam:'close',mus:'sad',wait:1.6}]},
{id:'sc_609c',kind:'scene',when:'after 6-9',place:'inkoffice',bg:'inkoffice',light:'night',music:'tense',order:2,lines:[
 {who:'QUENBY',t:'You served forty coats in one evening. Thank you. I mean that.',face:'sad',side:'r'},
 {who:'QUENBY',t:'But I have counted the book. It is 4,112 levels short.',face:'hurt',side:'r',wait:.7},
 {who:'QUENBY',t:'Mr. Ramos carries them. I must call him stolen property.',face:'sad',side:'r'},
 {who:'BRISA',t:'He is a man. He came by bus.',face:'angry',side:'l'},
 {who:'QUENBY',t:'Those levels belong to other people, Captain. What would you call it?',face:'hurt',side:'r',wait:.6},
 {who:'PERPETUA',t:'Ramos, Teo. One piece. Stolen. Sign here, please.',face:'calm',side:'r',do:'enters'},
 {who:'BRISA',t:'Stand behind me, Teo.',face:'angry',side:'l',cam:'close',wait:.6},
 {who:'TEO',t:'Look at the kids on the stairs. Their pikes are shaking.',face:'sad',side:'l',wait:.7},
 {who:'OTTA',t:'They are fifteen. If that.',face:'sad',side:'r'},
 {who:'TEO',t:'Nobody fights tonight. I will wait in your vault. I am good at waiting. I used to take the bus.',face:'calm',side:'l'},
 {who:'BRISA',t:'No.',face:'hurt',side:'l',cam:'close',wait:.8},
 {who:'TEO',t:'Hold my phone. Do not drop it. Everybody drops it.',face:'happy',side:'l',mus:'off',wait:1},
 {who:'PERPETUA',t:'He signed it himself.',face:'surprised',side:'r',cam:'close',wait:1},
 {who:'PERPETUA',t:'Nobody ever does that.',face:'hurt',side:'r',wait:.8}]},
{id:'sc_609d',kind:'scene',when:'after 6-9',place:'inkquay',bg:'inkquay',light:'night',music:'off',order:3,lines:[
 {who:'NIM',t:'Captain! The rope is dry! I sat on it for...',face:'happy',side:'r',do:'enters'},
 {who:'NIM',t:'Where is Teo?',face:'surprised',side:'r',wait:1},
 {who:'OTTA',t:'There is soup. For all of us.',face:'sad',side:'r'},
 {who:'OTTA',t:'That one is his bowl. Nobody moves it.',face:'sad',side:'r',wait:.9},
 {who:'BRISA',t:'I could have stopped them. All of them.',face:'angry',side:'l',cam:'close',wait:.7},
 {who:'OTTA',t:'I know, love. He knew it, too.',face:'sad',side:'r',wait:1},
 {who:'BRISA',t:'...',face:'sad',side:'l',cam:'close',snd:'phone',wait:1.4},
 {who:'TEO',t:'Hi! This is a recording. Mostly.',face:'happy',side:'r',cam:'close',mus:'sad',wait:2}]}
],
/* one line on the screen "Not today" (HZAPP.tips) */
tips:{'6-1':'Stand still at the yellow line until it is green. Then they are surprised, and the first hits are yours.','6-2':'Beat the colour that shines. If you beat the white one too early, its copies run about without a plan.','6-3':'The wood takes nearly no damage. Turn to the white star: then the shutter stays open for a long time.','6-4':'The ribbon with the loose end first. A cut ribbon hits the nearest enemy, too.','6-5':'Stand near Posy, and tap the enemy that runs at her. An inkwell without ink is weak.','6-6':'Look for the step without a shadow. It also shakes a little, because it laughs.','6-7':'Stay near the wall. When the paper comes, the next doorway is only a few steps away.','6-8':'In a fight Oona hides behind you. Turn away from the red floor, so that she does not stand in it.','6-9':'Walk round the end of the line. And when a gold place shines there, stop fighting and stand in it.'},
home:[
 {who:'BRISA',if:{done:'6-1',not_done:'6-9'},face:'angry',t:'I waited behind a yellow line today. It was the hardest fight of the week.'},
 {who:'BRISA',if:{done:'6-5'},face:'calm',t:'Red only lies on top. What is under it stays. ... I think about that a lot.'},
 {who:'BRISA',if:{done:'6-6'},face:'happy',t:'Forty-one steps. It holds very still now, when I walk over it.'},
 {who:'BRISA',if:{done:'6-9'},face:'sad',t:'I hold his phone with both hands. I have not dropped it.'},
 {who:'TEO',if:{done:'6-2'},face:'happy',t:'White, pink, yellow. At home we have a thing for that. It also never works.'},
 {who:'TEO',if:{done:'6-3',not_done:'6-9'},face:'calm',t:'Window nine is open now. Behind it sits nobody. The service has become much better.'},
 {who:'OTTA',if:{done:'6-4'},face:'calm',t:'That Mrs Crail does not eat with the others. I looked. She carries a covered plate away at nine.'},
 {who:'OTTA',if:{done:'6-8'},face:'happy',t:'Half a sandwich every day. I make her two halves now. One is for her.'},
 {who:'OTTA',if:{done:'6-9'},face:'sad',t:'His bowl stays where it is, love. I fill it every evening. Just so that it is not empty.'}],
journal:[
 {stage:'6-1',who:'NIM',t:'Ship’s log. Guarded the ship. Nobody wanted it. Counted steps from below: nine hundred, or nine hundred and one.'},
 {stage:'6-2',who:'NIM',t:'A pink sheet flew by. It looked lost. I gave it a biscuit.'},
 {stage:'6-3',who:'NIM',t:'Heard that window nine is open. An old man on the quay cried. He has waited since he was forty.'},
 {stage:'6-4',who:'NIM',t:'Mr Teo came down for his other shoes. They were tied together, too.'},
 {stage:'6-5',who:'NIM',t:'The water under the pier was violet for an hour. All the fish have names now.'},
 {stage:'6-6',who:'NIM',t:'It is nine hundred and one! I KNEW it!'},
 {stage:'6-7',who:'NIM',t:'It snowed paper. One sheet was a complaint about a ship that was guarded too loudly. I was nine then.'},
 {stage:'6-8',who:'NIM',t:'A small girl asked me if I need a place in a line. I said that I have a ship. She said that this is no answer.'},
 {stage:'6-9',who:'NIM',t:'Crew on board: one less. The rope is dry. The Captain sits beside it and holds a small lamp. I did not ask.'}]};
/* all chapters in one book */
(function(){var a=window.CH1,b=window.CH6,k;if(!a||a.with6)return;a.with6=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var T=window.HZAPP&&window.HZAPP.tips,q;if(!T){if(++n>600)clearInterval(t);return}clearInterval(t);for(q in b.tips)if(!T[q])T[q]=b.tips[q]},200)}})();
