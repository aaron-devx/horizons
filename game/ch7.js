/* The story of chapter 7, "Undelivered", the second of world 2 (Paperbark Wood by night). Same format as ch1.js (all fields: help in ch1.js) and ch6.js. Load it AFTER ch1.js to ch6.js: the last lines join it to window.CH1.
   New people: PIERS, TAM (the youngest warden, 14), LINNET. Only voices, with cam:'place' or cut from the figure of the fight: DEAREST, POSTBOX, STAG.
   Teo sits in the vault. What speaks here is his picture on the phone ("This is a recording. Mostly."): the last lines give all his lines phone:1, talk.js then draws him as a picture of blue light.
   The word of the chapter is "read". Ilo has carried letters since he was twelve and has never read one, never asked, never been asked. Planted here for later: the tune that Tam hums is for ships that come home (chapter 15), the letter with Ilo's own name (his own quest), Linnet's thin trees (her side stage), Piers is always correct and always a moment too late (chapters 8 to 10).
   Nobody says that Isaura could live (rule until 15-9). */
window.CH7={version:1,chapter:'c07',title:'Undelivered',
names:{ILO:'Ilo Fenn',PIERS:'Piers Lovatt',TAM:'Tam, a young warden',LINNET:'Linnet Harrow',DEAREST:'My Dearest',POSTBOX:'Old Highpost',STAG:'The Dead Letter'},
scenes:[
/* ================================================================= 7-1 The Wrong Door */
{id:'sc_701a',kind:'scene',when:'before 7-1',place:'inkquay',bg:'inkquay',light:'night',music:'calm',order:1,lines:[
 {who:'ILO',t:'Registry courier. An order for you, Captain. Sign here, please.',face:'calm',side:'r',do:'enters'},
 {who:'BRISA',t:'It says that I must leave the isle. Tonight.',face:'angry',side:'l'},
 {who:'ILO',t:'I never look. I carried the one for your friend, too. It was thin.',face:'sad',side:'r'},
 {who:'ILO',t:'One sheet. For a whole person. I keep thinking about that.',face:'sad',side:'r',cam:'close',wait:.8},
 {who:'TEO',t:'Hi! This is a recording. Mostly. Hi, kid with the kite.',face:'happy',side:'l',snd:'phone',wait:.6},
 {who:'ILO',t:'Is he in there?',face:'surprised',side:'r'},
 {who:'BRISA',t:'No. He is in the vault, behind the Stacks.',face:'sad',side:'l'},
 {who:'ILO',t:'The stairs are watched. But there is a path through the wood.',face:'calm',side:'r'},
 {who:'BRISA',t:'Why do you tell me that?',face:'surprised',side:'l'},
 {who:'ILO',t:'I do not know. I have never told anyone anything.',face:'surprised',side:'r',wait:.7},
 {who:'OTTA',t:'Have you eaten?',face:'calm',side:'l'},
 {who:'ILO',t:'I am on duty.',face:'calm',side:'r'},
 {who:'OTTA',t:'That was not the question, love.',face:'happy',side:'l'}]},
{id:'sc_701b',kind:'scene',when:'before 7-1',place:'inkback',bg:'inkback',light:'night',music:'tense',order:2,lines:[
 {who:'ILO',t:'The back steps. Three wardens, three lamps. They swing slowly, and always the same.',face:'calm',side:'r'},
 {who:'BRISA',t:'You have done this before.',face:'surprised',side:'l'},
 {who:'ILO',t:'Every week for seven years. They never looked for me.',face:'calm',side:'r'},
 {who:'OTTA',t:'One of them hums.',face:'calm',side:'l',snd:'tam_hums',wait:1.4},
 {who:'ILO',t:'That is Tam. Tam hums when it is dark. So Tam hums a lot.',face:'happy',side:'r'},
 {who:'TEO',t:'I switch my screen to dark. I am very good at being dark.',face:'proud',side:'l'},
 {who:'BRISA',t:'From shade to shade. I go when you go, Ilo.',face:'calm',side:'l'},
 {who:'ILO',t:'When I go?',face:'surprised',side:'r',wait:.6},
 {who:'ILO',t:'Nobody ever goes when I go.',face:'calm',side:'r',cam:'close',wait:.7}]},
{id:'b_7_1_start',kind:'bubble',when:'in 7-1 start',sec:2.8,lines:[
 {who:'ILO',t:'Look at the light, not at the warden. When it swings away, we walk.',face:'calm'}]},
{id:'b_7_1_dark',kind:'bubble',when:'in 7-1 in the dark',sec:2.4,lines:[
 {who:'TEO',t:'The light went right over us. It saw a pile of wood with eight feet.',face:'happy'}]},
{id:'b_7_1_past',kind:'bubble',when:'in 7-1 past a lamp',sec:2,lines:[
 {who:'BRISA',t:'One lamp behind us.',face:'proud'}]},
{id:'b_7_1_three',kind:'bubble',when:'in 7-1 three lamps',sec:2.2,lines:[
 {who:'OTTA',t:'All three! My knees did not make a sound.',face:'proud'}]},
{id:'b_7_1_ns',kind:'bubble',when:'in 7-1 not seen',sec:2.4,lines:[
 {who:'TEO',t:'They sleep on their feet! We are the surprise!',face:'happy'}]},
{id:'b_7_1_ns2',kind:'bubble',when:'in 7-1 not seen 2',sec:2.2,lines:[
 {who:'BRISA',t:'They still do not know that we are here.',face:'proud'}]},
{id:'b_7_1_seen',kind:'bubble',when:'in 7-1 seen',sec:2.2,lines:[
 {who:'VOICE',t:'HALT! IN THE NAME OF THE STAMP!',face:'angry'}]},
{id:'b_7_1_sf',kind:'bubble',when:'in 7-1 seen fight',sec:2.4,lines:[
 {who:'OTTA',t:'They are awake, and they have brought a friend.',face:'surprised'}]},
{id:'b_7_1_sf2',kind:'bubble',when:'in 7-1 seen fight 2',sec:2.2,lines:[
 {who:'ILO',t:'They blew the whistle again. That is a second form.',face:'sad'}]},
{id:'b_7_1_hum',kind:'bubble',when:'in 7-1 he hums',sec:2.8,lines:[
 {who:'OTTA',t:'Listen. That one is out of tune, and it is lovely.',face:'happy'}]},
{id:'b_7_1_to',kind:'bubble',when:'in 7-1 to the gate',sec:2.2,lines:[
 {who:'ILO',t:'There is the gate. It is never locked. Nobody ever asked.',face:'calm'}]},
{id:'b_7_1_quiet',kind:'bubble',when:'in 7-1 quiet',sec:3,lines:[
 {who:'OTTA',t:'A bench, a cup, half a cake. Somebody shares his night here.',face:'happy'}]},
{id:'b_7_1_lost',kind:'bubble',when:'in 7-1 lost',sec:2.4,lines:[
 {who:'ILO',t:'They write us down. Then they lose the paper. We can go again.',face:'calm'}]},
{id:'sc_701c',kind:'scene',when:'after 7-1',place:'woodgate',bg:'woodgate',light:'night',music:'calm',lines:[
 {who:'TAM',t:'Halt! Who... Ilo?',face:'surprised',side:'r',do:'enters'},
 {who:'ILO',t:'Good evening, Tam.',face:'calm',side:'l'},
 {who:'TAM',t:'You are not on my list.',face:'surprised',side:'r'},
 {who:'ILO',t:'I am never on a list. I only carry them.',face:'calm',side:'l'},
 {who:'TAM',t:'Is that the Captain? The one whose friend signed himself in?',face:'sad',side:'r',wait:.5},
 {who:'BRISA',t:'Yes.',face:'calm',side:'l'},
 {who:'TAM',t:'I held a pike that night. It shook. I think that he saw it.',face:'sad',side:'r',cam:'close',wait:.7},
 {who:'TEO',t:'He saw it. He thinks that you held it very well.',face:'happy',side:'l'},
 {who:'TAM',t:'...',face:'surprised',side:'r',wait:.8},
 {who:'TAM',t:'I look at my shoes now. I look at them for a long time. The gate is open.',face:'proud',side:'r'},
 {who:'OTTA',t:'What is it that you hum, love?',face:'happy',side:'l'},
 {who:'TAM',t:'It is from my gran. You hum it when a ship comes home. She did it every evening. Just in case.',face:'calm',side:'r',snd:'tam_hums',wait:1.6}]},

/* ================================================================= 7-2 White Trees */
{id:'sc_702a',kind:'scene',when:'before 7-2',place:'paperwood',bg:'paperwood',light:'night',music:'calm',lines:[
 {who:'OTTA',t:'White trees. They look like rolled paper.',face:'surprised',side:'r'},
 {who:'ILO',t:'Paperbark. The forms are made of it. The letters, too.',face:'calm',side:'r'},
 {who:'BRISA',t:'They whisper.',face:'surprised',side:'l',wait:.8},
 {who:'ILO',t:'It is only the bark. I told myself that when I was twelve.',face:'calm',side:'r'},
 {who:'TEO',t:'Weak signal here. I have one bar. The bar is a moth.',face:'sad',side:'l'},
 {who:'ILO',t:'I painted marks on the trunks. But the bark has got up and walked away with them.',face:'surprised',side:'r'},
 {who:'BRISA',t:'Then we follow what is left. You go first.',face:'calm',side:'l'}]},
{id:'b_7_2_t1',kind:'bubble',when:'in 7-2 first tree',sec:2.6,lines:[
 {who:'TEO',t:'It sticks to the tree, and it is open! Hit it before it rolls up!',face:'happy'}]},
{id:'b_7_2_t3',kind:'bubble',when:'in 7-2 third tree',sec:2.4,lines:[
 {who:'OTTA',t:'They fit on the trees like a lid on a pot.',face:'happy'}]},
{id:'b_7_2_t4',kind:'bubble',when:'in 7-2 four trees',sec:2.4,lines:[
 {who:'ILO',t:'Four. The marks are back where I painted them.',face:'happy'}]},
{id:'b_7_2_back',kind:'bubble',when:'in 7-2 it rolls back',sec:2,lines:[
 {who:'BRISA',t:'Wrong address!',face:'proud'}]},
{id:'b_7_2_bowl',kind:'bubble',when:'in 7-2 bowling',sec:2.2,lines:[
 {who:'TEO',t:'Bowling! I had shoes for that once.',face:'happy'}]},
{id:'b_7_2_quiet',kind:'bubble',when:'in 7-2 quiet',sec:3.4,lines:[
 {who:'OTTA',t:'Three marks. Why is the red one so low?',face:'calm'},
 {who:'ILO',t:'I was smaller then.',face:'calm'}]},
{id:'b_7_2_lost',kind:'bubble',when:'in 7-2 lost',sec:2.4,lines:[
 {who:'TEO',t:'We were rolled over by stationery. Again!',face:'hurt'}]},
{id:'sc_702b',kind:'scene',when:'after 7-2',place:'paperwood',bg:'paperwood',light:'night',music:'calm',lines:[
 {who:'BRISA',t:'Who needs a path here? There is nothing behind this wood.',face:'surprised',side:'l'},
 {who:'ILO',t:'I need it. Once a week. In with a full bag, out with an empty bag.',face:'calm',side:'r'},
 {who:'OTTA',t:'And what do you do with the letters, love?',face:'calm',side:'l'},
 {who:'ILO',t:'I hang them up.',face:'calm',side:'r',wait:.8},
 {who:'BRISA',t:'You hang them up.',face:'surprised',side:'l'},
 {who:'ILO',t:'You will see it. When you see it, please do not say anything for a moment.',face:'sad',side:'r',cam:'close',wait:.8}]},

/* ================================================================= 7-3 Nine Hundred Love Letters */
{id:'sc_703a',kind:'scene',when:'before 7-3',place:'postglade',bg:'postglade',light:'night',music:'tense',lines:[
 {who:'OTTA',t:'The ground is white. Is that snow?',face:'surprised',side:'l'},
 {who:'ILO',t:'Wing dust.',face:'calm',side:'r',wait:.6},
 {who:'DEAREST',t:'My dearest.',face:'happy',side:'r',cam:'place',snd:'letter_voice',wait:1},
 {who:'TEO',t:'She means me. I am sure that she means me.',face:'happy',side:'l'},
 {who:'ILO',t:'Twenty-two summers ago the post cart lost its way. All the love letters of that summer lay here.',face:'calm',side:'r'},
 {who:'ILO',t:'She was a small moth. She ate one.',face:'calm',side:'r'},
 {who:'OTTA',t:'Only one?',face:'calm',side:'l'},
 {who:'ILO',t:'And then the other eight hundred and ninety-nine.',face:'surprised',side:'r'},
 {who:'DEAREST',t:'I am well. Are you well? I count the days.',face:'happy',side:'r',cam:'place',snd:'letter_voice',wait:.8},
 {who:'BRISA',t:'She can only say what was in the letters.',face:'sad',side:'l'},
 {who:'ILO',t:'But she means it. Every word. That makes it worse.',face:'sad',side:'r'}]},
{id:'b_7_3_ps',kind:'bubble',when:'in 7-3 ps',sec:2.4,lines:[
 {who:'TEO',t:'There is always a P.S.! Out of the way!',face:'surprised'}]},
{id:'b_7_3_reads',kind:'bubble',when:'in 7-3 she reads',sec:2.6,lines:[
 {who:'OTTA',t:'She sits down and reads her own wing. Now, loves!',face:'happy'}]},
{id:'b_7_3_hit',kind:'bubble',when:'in 7-3 ps hits',sec:2.6,lines:[
 {who:'TEO',t:'It says "I kept your hat". Why does that hurt so much?',face:'hurt'}]},
{id:'b_7_3_lamp',kind:'bubble',when:'in 7-3 she covers the lamp',sec:2.8,lines:[
 {who:'DEAREST',t:'IT IS NOT YOUR FAULT.',face:'sad'},
 {who:'BRISA',t:'It is dark! Look for the writing on her wings!',face:'angry'}]},
{id:'b_7_3_blank',kind:'bubble',when:'in 7-3 blank',sec:2.6,lines:[
 {who:'TEO',t:'That moth ate a word! It was the name of a skill! Get it back!',face:'surprised'}]},
{id:'b_7_3_back',kind:'bubble',when:'in 7-3 word back',sec:2.2,lines:[
 {who:'OTTA',t:'There is the word again. It is only a little wet.',face:'happy'}]},
{id:'b_7_3_quiet',kind:'bubble',when:'in 7-3 quiet',sec:3.2,lines:[
 {who:'ILO',t:'That is my first cap. I looked for it for a week. Now it has eggs in it.',face:'happy'}]},
{id:'b_7_3_lost',kind:'bubble',when:'in 7-3 lost',sec:2.4,lines:[
 {who:'DEAREST',t:'WRITE SOON.',face:'happy'}]},
{id:'sc_703b',kind:'scene',when:'after 7-3',place:'postglade',bg:'postglade',light:'night',music:'calm',lines:[
 {who:'DEAREST',t:'Please ... write ... soon.',face:'sad',side:'r',cam:'place',snd:'letter_voice',wait:1},
 {who:'OTTA',t:'She is only tired. Nobody ever answered her.',face:'sad',side:'l'},
 {who:'BRISA',t:'What do you answer to nine hundred letters?',face:'sad',side:'l'},
 {who:'TEO',t:'I would start with "Dear".',face:'calm',side:'r',wait:.8},
 {who:'BRISA',t:'Dear you. We have read your wings. All of it. It was very beautiful.',face:'calm',side:'l',cam:'close',wait:1},
 {who:'DEAREST',t:'...',face:'happy',side:'r',cam:'place',wait:1},
 {who:'DEAREST',t:'Yours. Always.',face:'happy',side:'r',cam:'place',snd:'letter_voice',mus:'sad',wait:1.2},
 {who:'ILO',t:'There is an address on the left wing. Paper Lane, number four. He is eighty now. He still asks me if there is post.',face:'surprised',side:'r'},
 {who:'OTTA',t:'What does the line say?',face:'calm',side:'l'},
 {who:'ILO',t:'"Yes. I will. Ask me again when you are home."',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'BRISA',t:'You can deliver that one, Ilo.',face:'calm',side:'l'},
 {who:'ILO',t:'It is not on paper any more. I would have to say it.',face:'surprised',side:'r',wait:.7}]},

/* ================================================================= 7-4 This Side Up */
{id:'sc_704a',kind:'scene',when:'before 7-4',place:'paperwood',bg:'paperwood',light:'night',music:'calm',lines:[
 {who:'ILO',t:'The cart fell over here. A parcel without an address waits seven years on a shelf. Then it belongs to nobody.',face:'calm',side:'r'},
 {who:'TEO',t:'And then it grows legs.',face:'surprised',side:'l'},
 {who:'ILO',t:'Some of them did not agree.',face:'calm',side:'r'},
 {who:'OTTA',t:'That one wipes its label. It wants to ask me something.',face:'happy',side:'l'},
 {who:'TEO',t:'It asks "Is it you?"',face:'calm',side:'r',wait:.6},
 {who:'OTTA',t:'Oh, love. No. I am sorry.',face:'sad',side:'l',cam:'close',wait:.7},
 {who:'ILO',t:'They will run to the town and knock on doors. Every night. Nobody opens, because it is night.',face:'sad',side:'r'},
 {who:'BRISA',t:'Then we open them. All that we can catch!',face:'proud',side:'l'}]},
{id:'b_7_4_first',kind:'bubble',when:'in 7-4 first parcel',sec:2.6,lines:[
 {who:'OTTA',t:'It is open! It was for somebody. It looks so happy!',face:'happy'}]},
{id:'b_7_4_wants',kind:'bubble',when:'in 7-4 wants to go',sec:2.2,lines:[
 {who:'BRISA',t:'That one looks for the next door. Quick!',face:'surprised'}]},
{id:'b_7_4_off',kind:'bubble',when:'in 7-4 runs off',sec:2.8,lines:[
 {who:'TEO',t:'Gone. Somebody will hear a knock tonight. At three.',face:'sad'}]},
{id:'b_7_4_five',kind:'bubble',when:'in 7-4 five parcels',sec:2.6,lines:[
 {who:'ILO',t:'Five! I needed a month for my first five.',face:'happy'}]},
{id:'b_7_4_ten',kind:'bubble',when:'in 7-4 ten parcels',sec:2.4,lines:[
 {who:'OTTA',t:'Ten of them! It is like a birthday for nobody.',face:'happy'}]},
{id:'b_7_4_one',kind:'bubble',when:'in 7-4 one more parcel',sec:2.2,lines:[
 {who:'BRISA',t:'There comes one more. It has heard of us.',face:'happy'}]},
{id:'b_7_4_blank',kind:'bubble',when:'in 7-4 blank',sec:2.2,lines:[
 {who:'TEO',t:'My sentence! It ate the middle of it!',face:'surprised'}]},
{id:'b_7_4_quiet',kind:'bubble',when:'in 7-4 quiet',sec:3,lines:[
 {who:'OTTA',t:'Four knitted socks on a line. All four are left ones.',face:'happy'}]},
{id:'b_7_4_lost',kind:'bubble',when:'in 7-4 lost',sec:2.4,lines:[
 {who:'TEO',t:'Return to sender. We are the sender.',face:'hurt'}]},
{id:'sc_704b',kind:'scene',when:'after 7-4',place:'paperwood',bg:'paperwood',light:'night',music:'calm',lines:[
 {who:'OTTA',t:'A toy boat. A kite. A cap for a small head. That head is forty years old now.',face:'sad',side:'l'},
 {who:'TEO',t:'You can still bring it. "Sorry that we are late. Here is your boat."',face:'happy',side:'r'},
 {who:'BRISA',t:'Did anybody know that they lay here?',face:'calm',side:'l'},
 {who:'ILO',t:'I knew.',face:'calm',side:'r',wait:.7},
 {who:'BRISA',t:'And you never said it?',face:'angry',side:'l'},
 {who:'ILO',t:'Nobody asked. I thought that this means: nobody wants to know.',face:'sad',side:'r',cam:'close',wait:1},
 {who:'OTTA',t:'It never means that, love.',face:'sad',side:'l',wait:.6}]},

/* ================================================================= 7-5 Follow the Thread */
{id:'sc_705a',kind:'scene',when:'before 7-5',place:'paperwood',bg:'paperwood',light:'night',music:'tense',lines:[
 {who:'ILO',t:'The path ends here. I tie a thread to the last tree. So I always find the way back.',face:'calm',side:'r'},
 {who:'OTTA',t:'Who taught you that?',face:'calm',side:'l'},
 {who:'ILO',t:'Nobody. I got lost once. For two days.',face:'calm',side:'r'},
 {who:'BRISA',t:'And then?',face:'surprised',side:'l'},
 {who:'ILO',t:'Then I was late. I said that I am sorry.',face:'calm',side:'r',cam:'close',wait:1},
 {who:'BRISA',t:'You walk in front. We walk behind you.',face:'calm',side:'l',wait:.5},
 {who:'ILO',t:'The moths like my lamp. If they come, tap me. Then I cover it with my hand.',face:'calm',side:'r'},
 {who:'TEO',t:'And then we see nothing.',face:'surprised',side:'l'},
 {who:'ILO',t:'Yes. But they do not see us, either.',face:'happy',side:'r'}]},
{id:'b_7_5_eat',kind:'bubble',when:'in 7-5 they eat the light',sec:2.4,lines:[
 {who:'ILO',t:'They eat my light! They start with the warm part!',face:'surprised'}]},
{id:'b_7_5_tap',kind:'bubble',when:'in 7-5 tap ilo',sec:2,lines:[
 {who:'BRISA',t:'Ilo! Cover the lamp!',face:'angry'}]},
{id:'b_7_5_cover',kind:'bubble',when:'in 7-5 he covers it',sec:2.4,lines:[
 {who:'ILO',t:'Dark. Stand still and breathe. That is all that you have to do.',face:'calm'}]},
{id:'b_7_5_nobody',kind:'bubble',when:'in 7-5 nobody can see',sec:2.6,lines:[
 {who:'TEO',t:'Can we have the lamp back? I have just walked through a tree. As a picture I can do that.',face:'calm'}]},
{id:'b_7_5_out',kind:'bubble',when:'in 7-5 the lamp goes out',sec:2.4,lines:[
 {who:'OTTA',t:'The lamp is out! Stay together, loves!',face:'surprised'}]},
{id:'b_7_5_again',kind:'bubble',when:'in 7-5 it burns again',sec:2.6,lines:[
 {who:'ILO',t:'It burns again. It always does. I forget that every time.',face:'happy'}]},
{id:'b_7_5_to',kind:'bubble',when:'in 7-5 to the big tree',sec:2.2,lines:[
 {who:'ILO',t:'I see it. The big tree! This way.',face:'happy'}]},
{id:'b_7_5_big',kind:'bubble',when:'in 7-5 the big tree',sec:2.4,lines:[
 {who:'BRISA',t:'You brought us here. All of us.',face:'proud'}]},
{id:'b_7_5_quiet',kind:'bubble',when:'in 7-5 quiet',sec:3.6,lines:[
 {who:'ILO',t:'My old kite. I let it fly up there, so that somebody sees it.',face:'calm'},
 {who:'OTTA',t:'I see it, love.',face:'happy'}]},
{id:'b_7_5_lost',kind:'bubble',when:'in 7-5 lost',sec:2.4,lines:[
 {who:'ILO',t:'The thread still holds. We go back along it, and then we start again.',face:'calm'}]},
{id:'sc_705b',kind:'scene',when:'after 7-5',place:'paperwood',bg:'paperwood',light:'night',music:'calm',lines:[
 {who:'OTTA',t:'Sit down, all of you. We eat something.',face:'happy',side:'l'},
 {who:'ILO',t:'I am on duty.',face:'calm',side:'r'},
 {who:'OTTA',t:'Your duty has a hole in its left shoe.',face:'calm',side:'l',wait:.5},
 {who:'TEO',t:'This is a recording. Take the bread, kid. In the end everybody takes the bread.',face:'happy',side:'l'},
 {who:'ILO',t:'...',face:'surprised',side:'r',wait:.9},
 {who:'ILO',t:'It is good bread.',face:'happy',side:'r'},
 {who:'BRISA',t:'What do I hear there? Behind the tree?',face:'surprised',side:'l',snd:'letters_rustle',wait:1.2},
 {who:'ILO',t:'Paper. A lot of it. I have never been here with somebody.',face:'sad',side:'r',cam:'close',wait:.8}]},

/* ================================================================= 7-6 Ten Metres Up */
{id:'sc_706a',kind:'scene',when:'before 7-6',place:'postglade',bg:'postglade',light:'night',music:'tense',lines:[
 {who:'TEO',t:'A post box. On a tree. On legs.',face:'surprised',side:'l'},
 {who:'ILO',t:'Old Highpost. It was the last box before the wood. A seed fell beside it.',face:'calm',side:'r'},
 {who:'ILO',t:'The tree grew under it and lifted it up. One hand every year.',face:'calm',side:'r'},
 {who:'OTTA',t:'And nobody took it down?',face:'surprised',side:'l'},
 {who:'ILO',t:'There was a form.',face:'calm',side:'r',wait:.5},
 {who:'ILO',t:'For seventy years it sees people with letters in their hands, and it cannot reach them.',face:'sad',side:'r'},
 {who:'POSTBOX',t:'Clunk.',face:'calm',side:'r',cam:'place',snd:'box_clunk',wait:1},
 {who:'TEO',t:'It has just swallowed a stone. It looks grateful.',face:'surprised',side:'l'},
 {who:'BRISA',t:'Nobody gets posted today.',face:'angry',side:'l'}]},
{id:'b_7_6_sw',kind:'bubble',when:'in 7-6 swallowed',sec:2.8,lines:[
 {who:'ILO',t:'It has posted one of you! Three skills, then it must spit!',face:'surprised'}]},
{id:'b_7_6_eight',kind:'bubble',when:'in 7-6 eight seconds',sec:2.2,lines:[
 {who:'VOICE',t:'It is dry in here. And very boring.',face:'calm'}]},
{id:'b_7_6_three',kind:'bubble',when:'in 7-6 three skills',sec:2,lines:[
 {who:'ILO',t:'That was three. Now it does not feel well.',face:'happy'}]},
{id:'b_7_6_spit',kind:'bubble',when:'in 7-6 spits',sec:2.2,lines:[
 {who:'OTTA',t:'And back again. With a stamp on the forehead.',face:'happy'}]},
{id:'b_7_6_coll',kind:'bubble',when:'in 7-6 collection',sec:2.4,lines:[
 {who:'ILO',t:'A branch! Turn to it, then it takes nobody.',face:'surprised'}]},
{id:'b_7_6_swing',kind:'bubble',when:'in 7-6 box swing',sec:2,lines:[
 {who:'BRISA',t:'Here comes the box! Step aside!',face:'angry'}]},
{id:'b_7_6_lies',kind:'bubble',when:'in 7-6 the box lies',sec:2.2,lines:[
 {who:'BRISA',t:'It lies on the ground. Now!',face:'proud'}]},
{id:'b_7_6_knees',kind:'bubble',when:'in 7-6 on its knees',sec:2.6,lines:[
 {who:'POSTBOX',t:'CLUNK. CLUNK.',face:'angry'},
 {who:'OTTA',t:'The tree is on its knees. Now we reach it!',face:'happy'}]},
{id:'b_7_6_quiet',kind:'bubble',when:'in 7-6 quiet',sec:3,lines:[
 {who:'OTTA',t:'Four birds on one branch. I think that they wait for the post, too.',face:'happy'}]},
{id:'b_7_6_lost',kind:'bubble',when:'in 7-6 lost',sec:2.4,lines:[
 {who:'TEO',t:'Four people in one box. Please, somebody post us home.',face:'hurt'}]},
{id:'sc_706b',kind:'scene',when:'after 7-6',place:'postglade',bg:'postglade',light:'night',music:'calm',lines:[
 {who:'POSTBOX',t:'Clunk.',face:'happy',side:'r',cam:'place',snd:'box_clunk',wait:1},
 {who:'OTTA',t:'It is full, and it is happy. Look at it.',face:'happy',side:'l'},
 {who:'TEO',t:'There is a small door at the back. "Collection every day at six."',face:'surprised',side:'l'},
 {who:'BRISA',t:'Stones. A shoe. And seventy years of letters.',face:'surprised',side:'l'},
 {who:'ILO',t:'I will take them with me. They have addresses. All of them have...',face:'happy',side:'r',wait:.8},
 {who:'ILO',t:'This one has my name on it.',face:'surprised',side:'r',cam:'close',wait:1.2},
 {who:'OTTA',t:'Who sent it, love?',face:'calm',side:'l'},
 {who:'ILO',t:'I do not know the hand.',face:'sad',side:'r'},
 {who:'BRISA',t:'Will you open it?',face:'calm',side:'l'},
 {who:'ILO',t:'A courier does not open letters.',face:'calm',side:'r'},
 {who:'TEO',t:'But it is yours.',face:'calm',side:'l',wait:.5},
 {who:'ILO',t:'I know. That is the difficult part.',face:'sad',side:'r',cam:'close',wait:1}]},

/* ================================================================= 7-7 The Letter Tree */
{id:'sc_707a',kind:'scene',when:'before 7-7',place:'lettertree',bg:'lettertree',light:'night',music:'sad',lines:[
 {who:'BRISA',t:'...',face:'surprised',side:'l',snd:'letters_rustle',wait:1.6},
 {who:'BRISA',t:'This tree is full of letters.',face:'sad',side:'l',cam:'close',wait:.6},
 {who:'ILO',t:'They are for the sixty ships. People still write to them.',face:'calm',side:'r'},
 {who:'BRISA',t:'The ships never came back.',face:'sad',side:'l'},
 {who:'ILO',t:'No. So there is no address. I was told to hang them in the wood.',face:'calm',side:'r'},
 {who:'OTTA',t:'How old were you?',face:'sad',side:'l'},
 {who:'ILO',t:'Twelve. I thought that somebody else picked them up at night.',face:'sad',side:'r',cam:'close',wait:.9},
 {who:'BRISA',t:'Did you ask?',face:'calm',side:'l'},
 {who:'ILO',t:'...',face:'sad',side:'r',wait:1.2},
 {who:'TEO',t:'Your message could not be sent. Try again?',face:'calm',side:'l',snd:'phone',wait:.8},
 {who:'TEO',t:'Sorry. That one is automatic.',face:'sad',side:'l'},
 {who:'ILO',t:'I tied the knots. So I can open them. I go up.',face:'proud',side:'r',wait:.6},
 {who:'OTTA',t:'Lamp up, loves. Something in that tree has just looked at us.',face:'surprised',side:'l',mus:'tense'}]},
{id:'b_7_7_climbs',kind:'bubble',when:'in 7-7 ilo climbs',sec:2.6,lines:[
 {who:'ILO',t:'I need a little time! Please keep them off the tree!',face:'surprised'}]},
{id:'b_7_7_falls',kind:'bubble',when:'in 7-7 a letter falls',sec:2.4,lines:[
 {who:'ILO',t:'Careful, they fall! Pick them up before the moths come!',face:'surprised'}]},
{id:'b_7_7_saved',kind:'bubble',when:'in 7-7 a letter is saved',sec:2.2,lines:[
 {who:'OTTA',t:'I have one. "To my brother." It is safe with me.',face:'happy'}]},
{id:'b_7_7_eaten',kind:'bubble',when:'in 7-7 a letter is eaten',sec:2.4,lines:[
 {who:'TEO',t:'It ate a whole letter! Now it is big, and it knows somebody’s secrets!',face:'surprised'}]},
{id:'b_7_7_shake',kind:'bubble',when:'in 7-7 they shake the tree',sec:2.2,lines:[
 {who:'ILO',t:'It shakes! I cannot untie anything!',face:'hurt'}]},
{id:'b_7_7_half',kind:'bubble',when:'in 7-7 half way up',sec:2.2,lines:[
 {who:'ILO',t:'I am half way. You can see the sea from here!',face:'happy'}]},
{id:'b_7_7_done',kind:'bubble',when:'in 7-7 ilo is done',sec:2.4,lines:[
 {who:'ILO',t:'The bag is full! I come down!',face:'happy'}]},
{id:'b_7_7_quiet',kind:'bubble',when:'in 7-7 quiet',sec:3.2,lines:[
 {who:'BRISA',t:'A ladder. The lowest step is worn down. By very small shoes.',face:'sad'}]},
{id:'b_7_7_lost',kind:'bubble',when:'in 7-7 lost',sec:2.4,lines:[
 {who:'ILO',t:'I am still up here. I have not let go. Try again!',face:'calm'}]},
{id:'sc_707b',kind:'scene',when:'after 7-7',place:'lettertree',bg:'lettertree',light:'night',music:'calm',lines:[
 {who:'OTTA',t:'One full bag. And the tree does not look any emptier.',face:'sad',side:'l'},
 {who:'ILO',t:'There are thousands. I only got the lowest branches.',face:'sad',side:'r'},
 {who:'BRISA',t:'Then we come back for the others.',face:'calm',side:'l'},
 {who:'ILO',t:'People say that.',face:'calm',side:'r',wait:.6},
 {who:'BRISA',t:'I know. I say it, too. And I come back.',face:'proud',side:'l',cam:'close',wait:.7},
 {who:'TEO',t:'Kid. The top branch is empty. Did you clear that one?',face:'surprised',side:'l'},
 {who:'ILO',t:'No. Those are gone since spring. I thought that the wind took them.',face:'surprised',side:'r'},
 {who:'OTTA',t:'The wind does not leave hoof marks.',face:'surprised',side:'l',mus:'tense',wait:.9}]},

/* ================================================================= 7-8 The Folded Bridge */
{id:'sc_708a',kind:'scene',when:'before 7-8',place:'foldgap',bg:'foldgap',light:'night',music:'tense',lines:[
 {who:'OTTA',t:'And here the ground is finished.',face:'surprised',side:'l'},
 {who:'ILO',t:'There is a bridge. It lies folded on the other side.',face:'calm',side:'r'},
 {who:'TEO',t:'Who folds a bridge?',face:'surprised',side:'l'},
 {who:'ILO',t:'The Registry. Fans, forms, bridges. They fold everything.',face:'calm',side:'r'},
 {who:'BRISA',t:'But the crank is here.',face:'calm',side:'l'},
 {who:'ILO',t:'Three turns. Nobody else may touch it. It folds back very easily.',face:'calm',side:'r'},
 {who:'TEO',t:'I hear something behind us. It is many, and it is made of paper.',face:'surprised',side:'l',snd:'letters_rustle',wait:.9}]},
{id:'b_7_8_at',kind:'bubble',when:'in 7-8 at the crank',sec:2.4,lines:[
 {who:'ILO',t:'One of them runs for the crank! Turn to it!',face:'surprised'}]},
{id:'b_7_8_off',kind:'bubble',when:'in 7-8 kept off',sec:2,lines:[
 {who:'OTTA',t:'Hands off, dear.',face:'proud'}]},
{id:'b_7_8_p1',kind:'bubble',when:'in 7-8 part 1',sec:2,lines:[
 {who:'BRISA',t:'One! It opens!',face:'proud'}]},
{id:'b_7_8_p2',kind:'bubble',when:'in 7-8 part 2',sec:2,lines:[
 {who:'BRISA',t:'Two! One more turn!',face:'proud'}]},
{id:'b_7_8_back',kind:'bubble',when:'in 7-8 it folds back',sec:2.4,lines:[
 {who:'TEO',t:'It folds back! I hate paper! I am sorry, paper.',face:'hurt'}]},
{id:'b_7_8_turn',kind:'bubble',when:'in 7-8 turn the crank',sec:2.4,lines:[
 {who:'OTTA',t:'It is quiet now. Quickly, stand at the crank.',face:'calm'}]},
{id:'b_7_8_open',kind:'bubble',when:'in 7-8 the bridge is open',sec:2.4,lines:[
 {who:'ILO',t:'It is open! It has not been open for years!',face:'happy'}]},
{id:'b_7_8_on',kind:'bubble',when:'in 7-8 on the bridge',sec:2.6,lines:[
 {who:'TEO',t:'It has creases. Do not step on the creases. I do not know why.',face:'surprised'}]},
{id:'b_7_8_quiet',kind:'bubble',when:'in 7-8 quiet',sec:3.2,lines:[
 {who:'OTTA',t:'A well. The bucket is full of buttons. One for each tree, I think.',face:'happy'}]},
{id:'b_7_8_lost',kind:'bubble',when:'in 7-8 lost',sec:2.4,lines:[
 {who:'ILO',t:'It has folded itself up again. We start with the first turn.',face:'calm'}]},
{id:'sc_708b',kind:'scene',when:'after 7-8',place:'barkhut',bg:'barkhut',light:'night',music:'calm',lines:[
 {who:'LINNET',t:'Mind the roots. They were first.',face:'calm',side:'r',do:'enters'},
 {who:'BRISA',t:'You live out here?',face:'surprised',side:'l'},
 {who:'LINNET',t:'Somebody must.',face:'calm',side:'r'},
 {who:'OTTA',t:'There is a lamp in your window. Who do you wait for?',face:'happy',side:'l'},
 {who:'LINNET',t:'It comes at ten.',face:'calm',side:'r',wait:.6},
 {who:'ILO',t:'What comes at ten?',face:'surprised',side:'l'},
 {who:'LINNET',t:'Paper. On four legs. It runs to every light. It looks at the name on the door. It is always the wrong one.',face:'sad',side:'r'},
 {who:'LINNET',t:'So I told it: here is right. Here you may stop.',face:'sad',side:'r',cam:'close',wait:1},
 {who:'BRISA',t:'And was it right?',face:'calm',side:'l'},
 {who:'LINNET',t:'No. But it stood still for a while.',face:'sad',side:'r',wait:.9},
 {who:'LINNET',t:'It gets thin. The wind takes a page every night. Tonight it did not come.',face:'sad',side:'r'},
 {who:'ILO',t:'Where is it?',face:'surprised',side:'l'},
 {who:'LINNET',t:'On the hill. It looks at all those windows.',face:'calm',side:'r',mus:'tense',wait:.7}]},

/* ================================================================= 7-9 I Hope This Finds You */
{id:'sc_709a',kind:'scene',when:'before 7-9',place:'windhill',bg:'windhill',light:'night',music:'tense',lines:[
 {who:'TEO',t:'You can see every window from here.',face:'surprised',side:'l'},
 {who:'STAG',t:'To the Captain. To the storm. To Papa.',face:'sad',side:'r',cam:'place',snd:'letter_voice',wait:1.1},
 {who:'ILO',t:'They are mine. I hung them up. All of them.',face:'hurt',side:'r',cam:'close',wait:.9},
 {who:'OTTA',t:'It bows its head. It wants to read our faces.',face:'sad',side:'l'},
 {who:'STAG',t:'Is it ... you?',face:'sad',side:'r',cam:'place',snd:'letter_voice',wait:1.2},
 {who:'BRISA',t:'No. I am sorry. We are not the right door.',face:'sad',side:'l',cam:'close',wait:.9},
 {who:'TEO',t:'The wind gets stronger! It loses pages!',face:'surprised',side:'l',snd:'wind_turns',wait:.6},
 {who:'ILO',t:'It always runs with the wind. If nobody stops it, there is nothing left of it tomorrow.',face:'surprised',side:'r'},
 {who:'BRISA',t:'Then we stop it. Gently.',face:'proud',side:'l'},
 {who:'OTTA',t:'As gently as you can with something that has horns, love.',face:'calm',side:'l'}]},
{id:'b_7_9_wind',kind:'bubble',when:'in 7-9 with the wind',sec:2.6,lines:[
 {who:'ILO',t:'Look at the loose sheets! They show where it will run!',face:'surprised'}]},
{id:'b_7_9_stops',kind:'bubble',when:'in 7-9 it stops',sec:2.4,lines:[
 {who:'BRISA',t:'It stopped! Right in front of me!',face:'proud'}]},
{id:'b_7_9_crease',kind:'bubble',when:'in 7-9 sharp crease',sec:2,lines:[
 {who:'TEO',t:'It folds itself sharp!',face:'surprised'}]},
{id:'b_7_9_rain',kind:'bubble',when:'in 7-9 rain of paper',sec:2.4,lines:[
 {who:'OTTA',t:'Letters from above! Do not walk through the heaps!',face:'surprised'}]},
{id:'b_7_9_turns',kind:'bubble',when:'in 7-9 the wind turns',sec:2.2,lines:[
 {who:'ILO',t:'The wind turns! Now it comes from the other side!',face:'surprised'}]},
{id:'b_7_9_e1',kind:'bubble',when:'in 7-9 edge 1',sec:2.4,lines:[
 {who:'BRISA',t:'It nearly went over the edge! Stand in its way!',face:'angry'}]},
{id:'b_7_9_e2',kind:'bubble',when:'in 7-9 edge 2',sec:2.4,lines:[
 {who:'STAG',t:'I MUST ARRIVE.',face:'angry'}]},
{id:'b_7_9_e3',kind:'bubble',when:'in 7-9 edge 3',sec:2.4,lines:[
 {who:'OTTA',t:'It has lost so many pages already.',face:'sad'}]},
{id:'b_7_9_p2',kind:'bubble',when:'in 7-9 phase2',sec:2.8,lines:[
 {who:'STAG',t:'TO EVERYBODY.',face:'angry'},
 {who:'TEO',t:'Four of them! Which one is the real one?',face:'surprised'}]},
{id:'b_7_9_four',kind:'bubble',when:'in 7-9 four at once',sec:2.8,lines:[
 {who:'ILO',t:'A letter is only real with its seal. Look for the blue one!',face:'proud'}]},
{id:'b_7_9_seal',kind:'bubble',when:'in 7-9 the seal',sec:2.2,lines:[
 {who:'BRISA',t:'That is the one! Now!',face:'proud'}]},
{id:'b_7_9_ret',kind:'bubble',when:'in 7-9 return to sender',sec:2.4,lines:[
 {who:'STAG',t:'NOT KNOWN AT THIS ADDRESS.',face:'angry'}]},
{id:'b_7_9_p3',kind:'bubble',when:'in 7-9 phase3',sec:2.6,lines:[
 {who:'STAG',t:'READ ME.',face:'angry'}]},
{id:'b_7_9_unf',kind:'bubble',when:'in 7-9 it unfolds',sec:2.6,lines:[
 {who:'TEO',t:'It opens itself! Half of the hill! Run to the other half!',face:'surprised'}]},
{id:'b_7_9_flat',kind:'bubble',when:'in 7-9 it lies open',sec:2.4,lines:[
 {who:'OTTA',t:'It lies there, wide open. Now, loves!',face:'happy'}]},
{id:'b_7_9_lost',kind:'bubble',when:'in 7-9 lost',sec:2.4,lines:[
 {who:'STAG',t:'WRONG DOOR.',face:'sad'}]},
{id:'sc_709b',kind:'scene',when:'after 7-9',place:'windhill',bg:'windhill',light:'night',music:'sad',order:1,lines:[
 {who:'ILO',t:'It is still breathing. Paper should not breathe.',face:'surprised',side:'r',wait:.8},
 {who:'OTTA',t:'It wants something, that is all. Read it one.',face:'sad',side:'l'},
 {who:'ILO',t:'They are sealed.',face:'surprised',side:'r'},
 {who:'BRISA',t:'I know.',face:'calm',side:'l',cam:'close',wait:1.2},
 {who:'ILO',t:'...',face:'sad',side:'r',cam:'close',snd:'seal_breaks',wait:1.6},
 {who:'ILO',t:'"Dear Papa. The roof is mended. You can come home now."',face:'sad',side:'r',cam:'close',wait:1.4},
 {who:'ILO',t:'It is thirty-nine years old. She drew the roof.',face:'hurt',side:'r',wait:1},
 {who:'STAG',t:'Yes.',face:'calm',side:'r',cam:'place',snd:'letter_voice',wait:1.2},
 {who:'STAG',t:'That was what I wanted to say.',face:'calm',side:'r',cam:'place',snd:'letters_rustle',wait:1.6},
 {who:'OTTA',t:'It puts its head on his boots.',face:'sad',side:'l',wait:.9},
 {who:'BRISA',t:'Read the next one.',face:'calm',side:'l',cam:'close',wait:.8},
 {who:'ILO',t:'"Dear Captain Marsh. Your cat is fat and well. She sleeps on your side of the bed."',face:'happy',side:'r',wait:1.2}]},
{id:'sc_709c',kind:'scene',when:'after 7-9',place:'windhill',bg:'windhill',light:'night',music:'calm',order:2,lines:[
 {who:'PIERS',t:'Courier Fenn! You are forty minutes late. You have never been late.',face:'angry',side:'r',do:'enters'},
 {who:'ILO',t:'I know. Tell them that I am on a long round.',face:'calm',side:'l'},
 {who:'PIERS',t:'Is there a form for that?',face:'surprised',side:'r',wait:.5},
 {who:'OTTA',t:'There is a crew book. And there is soup. Sit down, both of you.',face:'happy',side:'l'},
 {who:'PIERS',t:'I am on duty. I must hereby stop you, Captain.',face:'proud',side:'r'},
 {who:'PIERS',t:'What kind of soup?',face:'surprised',side:'r',wait:.7},
 {who:'ILO',t:'I would like to sign the book, please.',face:'proud',side:'l',cam:'close',wait:.8},
 {who:'BRISA',t:'With your name. Not with a number.',face:'happy',side:'l'},
 {who:'ILO',t:'Ilo Fenn. It looks strange. I have only ever written it under other people’s things.',face:'happy',side:'r',snd:'pen',wait:1},
 {who:'TEO',t:'Welcome on board, kid. This is a recording. The clapping is real.',face:'happy',side:'l'},
 {who:'PIERS',t:'I write in my report that I saw nothing. At nine forty. Exactly.',face:'calm',side:'r'},
 {who:'PIERS',t:'The soup smelled good. That is not in the report.',face:'sad',side:'r',cam:'close',do:'leaves',wait:.8}]},
{id:'sc_709d',kind:'scene',when:'after 7-9',place:'inkquay',bg:'inkquay',light:'night',music:'calm',order:3,lines:[
 {who:'NIM',t:'Ship’s rule one: everybody eats. Rule two: nobody touches that bowl.',face:'proud',side:'r'},
 {who:'ILO',t:'Whose bowl is it?',face:'calm',side:'l'},
 {who:'NIM',t:'Mr Teo’s. It is still warm. I check it.',face:'sad',side:'r',wait:.8},
 {who:'ILO',t:'I carried the order that took him in. One sheet.',face:'sad',side:'l',cam:'close',wait:.8},
 {who:'ILO',t:'I would like to help you carry him out.',face:'proud',side:'l',wait:.7},
 {who:'BRISA',t:'Where do we start?',face:'calm',side:'r'},
 {who:'ILO',t:'Terrace Road. Three thousand steps. It rains on all of them.',face:'calm',side:'l'},
 {who:'BRISA',t:'Teo? Are you awake?',face:'sad',side:'r',cam:'close',snd:'phone',wait:1},
 {who:'TEO',t:'Hi! This is a recording. To hear it again, say "again".',face:'happy',side:'l',wait:.8},
 {who:'BRISA',t:'Again.',face:'sad',side:'r',cam:'close',mus:'sad',wait:2}]}
],
/* one line on the screen "Not today" (HZAPP.tips) */
tips:{'7-1':'Tap a pile of wood or a trunk. In its shade no lamp finds you. If nobody sees you, the guards are dizzy at the start of the fight.','7-2':'A white star over the bark? Turn to it, and it rolls back. With a tree behind it, it sticks there, open.','7-3':'After each big attack she writes a P.S. Go out of it. Then she sits down and reads, and you hit much harder.','7-4':'Tap the parcel that wants to go first. A timer over its head shows how long it stays.','7-5':'When the moths sit on Ilo’s lamp, tap him. Beat them in the dark, then tap him again.','7-6':'If somebody is in the box, use three cheap skills at once. When the box lies on the ground, use the strong ones.','7-7':'Walk over the letters while the others fight. And keep the foot of the tree free, or Ilo cannot work.','7-8':'Stand still at the crank. If one of them runs to it, turn to him.','7-9':'The sheets in the air show the wind. The stag runs with it, so wait for the white star and turn to him. Of the four, only the one with the blue seal counts.'},
home:[
 {who:'BRISA',if:{done:'7-1',not_done:'7-9'},face:'calm',t:'I walked behind somebody all night. I am not used to that. It was good.'},
 {who:'BRISA',if:{done:'7-3'},face:'happy',t:'An old man in Paper Lane has got an answer. After twenty-two years. He put on his good coat.'},
 {who:'BRISA',if:{done:'7-9'},face:'calm',t:'Ilo reads one letter aloud every evening. The whole ship is quiet then. Even Nim.'},
 {who:'TEO',if:{done:'7-4'},face:'happy',t:'This is a recording. If a parcel knocks, please open. It has come a long way.'},
 {who:'OTTA',if:{done:'7-5'},face:'happy',t:'He took the bread. He asked for a second piece. ASKED, love! Aloud!'},
 {who:'OTTA',if:{done:'7-7'},face:'sad',t:'"To my brother." I read it only once. Then I sat down for a while.'},
 {who:'ILO',if:{done:'7-9',hero:'ilo'},face:'calm',t:'Good evening. Do you have a minute? I have learned that you can just ask that.'},
 {who:'ILO',if:{done:'7-9',hero:'ilo'},face:'happy',t:'My name stands in the crew book. I looked again this morning. It is still there.'},
 {who:'ILO',if:{done:'7-6',hero:'ilo'},face:'sad',t:'The letter with my name is in my bag. I know how heavy it is. Eleven grams.'}],
journal:[
 {stage:'7-1',who:'NIM',t:'Ship’s log. A courier came with an order. The order said "go away". The courier went with us. I like him.'},
 {stage:'7-2',who:'NIM',t:'A piece of bark rolled down to the quay. It showed me its white side. I drew a fish on it. It was very proud.'},
 {stage:'7-3',who:'NIM',t:'A big moth flew over the ship at midnight. On its wing I read: "You were always my favourite." I did not sleep.'},
 {stage:'7-4',who:'NIM',t:'Something knocked at the hatch at three. It was a parcel. I said: "Yes, it is me." I now own a toy boat.'},
 {stage:'7-5',who:'NIM',t:'Mr Ilo left a thread from the gate to the wood. I hold the other end. Nobody told me to.'},
 {stage:'7-6',who:'NIM',t:'They brought seventy years of post. I sort it. So far: mostly aunts.'},
 {stage:'7-7',who:'NIM',t:'Thousands of letters hang in that tree. I asked if there is one for my father. Mr Ilo said that he will look.'},
 {stage:'7-8',who:'NIM',t:'The bridge in the wood is open again. The bark cutter sent a button. I sewed it on.'},
 {stage:'7-9',who:'NIM',t:'Crew on board: one more. That makes the same number as before. It does not feel like the same number.'}]};
/* Teo is only a picture of light from his phone until he is free (chapter 10) */
(function(){for(const s of window.CH7.scenes)if(s.kind==='scene')for(const l of s.lines)if(l.who==='TEO')l.phone=1})();
/* all chapters in one book */
(function(){var a=window.CH1,b=window.CH7,k;if(!a||a.with7)return;a.with7=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var T=window.HZAPP&&window.HZAPP.tips,q;if(!T){if(++n>600)clearInterval(t);return}clearInterval(t);for(q in b.tips)if(!T[q])T[q]=b.tips[q]},200)}})();
