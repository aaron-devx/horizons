/* The story of chapter 9, "Stolen Property", the fourth of world 2 (the Stacks, the archive under the Registry). Same format as ch1.js (all fields: help in ch1.js). Load it AFTER ch1.js to ch8.js: the last lines join it to window.CH1.
   New people: HUGO (45, keeper of the vault, cannot read, and nobody says it out loud), PHOEBE (34, loan clerk, whispers; the reader who left ninety years ago was her great-grandfather, she does not say it). Only voices, cut from the figure of the fight: HUSHLAMP, INDEX.
   Until 9-6 Teo is his picture on the phone. It is live now, and the battery gets empty: 19, 16, 11, 7, 4, 1 percent, dark. From the end of 9-6 on he is really there (no phone:1).
   The word of the chapter is "missing": the reader, the other half of the dog, the one card. The Index is the only one in the Registry that never agreed to forget Isaura.
   Planted here for later: the clean, empty shelf with the letter V (chapter 10, the Examiner keeps the hard ones upstairs), "When it is finished, you read it first" (chapter 10: Brisa signed without reading), Ilo's key, Hugo learns to read from two to three.
   Nobody says that Isaura could live (rule until 15-9). */
window.CH9={version:1,chapter:'c09',title:'Stolen Property',
names:{HUGO:'Hugo Lintel',PHOEBE:'Phoebe Tallow',HUSHLAMP:'The Hushlamp',INDEX:'The Index'},
scenes:[
/* ================================================================= 9-1 Two to Three */
{id:'sc_901a',kind:'scene',when:'before 9-1',place:'vault',bg:'vault',light:'night',music:'calm',lines:[
 {who:'HUGO',t:'I close my eyes from two to three. I am not tired. I only say it.',face:'calm',side:'r'},
 {who:'BRISA',t:'Why do you say it?',face:'surprised',side:'l'},
 {who:'HUGO',t:'I owe your friend four hundred coins. I cannot pay a book.',face:'sad',side:'r'},
 {who:'BRISA',t:'What book?',face:'calm',side:'l'},
 {who:'HUGO',t:'This came today. What do you think of it, courier?',face:'calm',side:'r',snd:'paper',wait:.6},
 {who:'ILO',t:'They write Mr. Ramos into the book tomorrow. All of him. Then he stays on the shelf.',face:'hurt',side:'l'},
 {who:'HUGO',t:'Yes. That is what I thought, too.',face:'sad',side:'r',wait:.7},
 {who:'TEO',t:'Is that Hugo? Be nice to him. He is the worst card player that I ever met.',face:'happy',side:'l',snd:'phone',wait:.5},
 {who:'TEO',t:'Nineteen percent. That is also my mood.',face:'calm',side:'l'},
 {who:'OTTA',t:'Shoes off, loves. We walk quietly.',face:'calm',side:'l'},
 {who:'HUGO',t:'I do not see you. I want to say that clearly.',face:'calm',side:'r'},
 {who:'HUGO',t:'Good evening, Captain.',face:'happy',side:'r',wait:.6}]},
{id:'b_9_1_start',kind:'bubble',when:'in 9-1 start',sec:3,lines:[
 {who:'ILO',t:'Some drawers in the walls listen. Walk along the other side, then they sleep.',face:'calm'}]},
{id:'b_9_1_peek',kind:'bubble',when:'in 9-1 hugo peeks',sec:2.8,lines:[
 {who:'HUGO',t:'I am asleep. Very deeply. The first three are on the back wall.',face:'calm'}]},
{id:'b_9_1_shake',kind:'bubble',when:'in 9-1 it shakes',sec:2.2,lines:[
 {who:'OTTA',t:'That one shakes! Away from the wall, loves!',face:'surprised'}]},
{id:'b_9_1_wake',kind:'bubble',when:'in 9-1 a drawer wakes',sec:2.4,lines:[
 {who:'TEO',t:'Good morning! No. Sorry. Go back to sleep!',face:'surprised'}]},
{id:'b_9_1_friend',kind:'bubble',when:'in 9-1 it brought a friend',sec:2.4,lines:[
 {who:'BRISA',t:'The drawer that we woke! It has told the others!',face:'angry'}]},
{id:'b_9_1_stuck',kind:'bubble',when:'in 9-1 the jaw is stuck',sec:2,lines:[
 {who:'BRISA',t:'Its mouth is stuck open! Now!',face:'proud'}]},
{id:'b_9_1_to',kind:'bubble',when:'in 9-1 to the ladder',sec:2.4,lines:[
 {who:'ILO',t:'The ladder is at the end. On your toes, please.',face:'calm'}]},
{id:'b_9_1_ladder',kind:'bubble',when:'in 9-1 the ladder',sec:2.4,lines:[
 {who:'HUGO',t:'Three o’clock. I slept very well.',face:'happy'}]},
{id:'b_9_1_quiet',kind:'bubble',when:'in 9-1 quiet',sec:3,lines:[
 {who:'OTTA',t:'Tea. Four cups, and still hot. And this man says that he is asleep.',face:'happy'}]},
{id:'b_9_1_lost',kind:'bubble',when:'in 9-1 lost',sec:2.6,lines:[
 {who:'HUGO',t:'Two o’clock. Again. How the time goes.',face:'calm'}]},
{id:'sc_901b',kind:'scene',when:'after 9-1',place:'loandesk',bg:'loandesk',light:'lamps',music:'calm',lines:[
 {who:'PHOEBE',t:'Quiet, please. What are you looking for?',face:'calm',side:'r',do:'enters'},
 {who:'BRISA',t:'A man. Twenty-nine. Tired. Makes jokes.',face:'calm',side:'l'},
 {who:'PHOEBE',t:'Then not the serious shelves.',face:'calm',side:'r',wait:.6},
 {who:'PHOEBE',t:'Row nine, all the way down. We keep him under S.',face:'calm',side:'r'},
 {who:'OTTA',t:'Under S?',face:'surprised',side:'l'},
 {who:'PHOEBE',t:'Stolen property. The form has no word for a guest.',face:'sad',side:'r'},
 {who:'ILO',t:'I brought orders to this door for five years. I never saw what is behind it.',face:'sad',side:'l'},
 {who:'PHOEBE',t:'I know. You knock three times. Then you say sorry to the door.',face:'happy',side:'r'},
 {who:'ILO',t:'I thought that nobody could hear it.',face:'surprised',side:'l'},
 {who:'PHOEBE',t:'It is very quiet in here. I hear everything.',face:'calm',side:'r',wait:.6},
 {who:'TEO',t:'Hi, Phoebe! Did you tell them the one about the soup and the stamp?',face:'happy',side:'l',snd:'phone',wait:.4},
 {who:'PHOEBE',t:'He told it through the wall. On the first night. I laughed.',face:'calm',side:'r'},
 {who:'PHOEBE',t:'Loudly. I had to give myself a fine.',face:'proud',side:'r',wait:.7},
 {who:'PHOEBE',t:'Take care. The shelves move at night. Nobody asked them to.',face:'calm',side:'r'}]},

/* ================================================================= 9-2 Shelf Mark */
{id:'sc_902a',kind:'scene',when:'before 9-2',place:'stacks',bg:'stacks',light:'lamps',music:'tense',lines:[
 {who:'BRISA',t:'There is the way out. Behind a shelf.',face:'angry',side:'l'},
 {who:'OTTA',t:'Who puts a door behind a shelf?',face:'surprised',side:'r'},
 {who:'ILO',t:'Nobody. The shelves came to the door. A little every night.',face:'calm',side:'r'},
 {who:'ILO',t:'Nobody comes to the books any more. So the books come to the people.',face:'sad',side:'r',wait:.7},
 {who:'TEO',t:'Sixteen percent. I make myself darker. Now I am a very romantic light.',face:'happy',side:'l',snd:'phone',wait:.4},
 {who:'BRISA',t:'Four shelves. Three cranks. How does it work?',face:'calm',side:'l'},
 {who:'ILO',t:'One crank moves two shelves. It was meant to save time.',face:'calm',side:'r'},
 {who:'TEO',t:'A puzzle! I love puzzles. I love them even more when I am not in the box.',face:'happy',side:'l'},
 {who:'BRISA',t:'We push all four back into the wall. Then we get you out of the box.',face:'proud',side:'l'}]},
{id:'b_9_2_start',kind:'bubble',when:'in 9-2 four shelves',sec:3,lines:[
 {who:'ILO',t:'Stand still at a crank until it turns. It moves the shelf on its left and the one on its right.',face:'calm'}]},
{id:'b_9_2_hits',kind:'bubble',when:'in 9-2 the shelf hits',sec:2.4,lines:[
 {who:'OTTA',t:'It pushes them out of the way! What a useful shelf!',face:'happy'}]},
{id:'b_9_2_turn',kind:'bubble',when:'in 9-2 turn the cranks',sec:2.2,lines:[
 {who:'BRISA',t:'Nobody left to fight. To the cranks!',face:'calm'}]},
{id:'b_9_2_c1',kind:'bubble',when:'in 9-2 crank 1',sec:2.4,lines:[
 {who:'ILO',t:'Two at once. One goes in, and one comes out.',face:'calm'}]},
{id:'b_9_2_c2',kind:'bubble',when:'in 9-2 crank 2',sec:2.2,lines:[
 {who:'TEO',t:'In, out, out, in. I dance like this, too.',face:'happy'}]},
{id:'b_9_2_c5',kind:'bubble',when:'in 9-2 crank 5',sec:2.6,lines:[
 {who:'ILO',t:'Five turns. A clerk needs nine. I do not want to hurry you.',face:'calm'}]},
{id:'b_9_2_c6',kind:'bubble',when:'in 9-2 crank 6',sec:2.4,lines:[
 {who:'OTTA',t:'Slowly, loves. The door does not run away. Only the shelves do.',face:'happy'}]},
{id:'b_9_2_exit',kind:'bubble',when:'in 9-2 through the exit',sec:2.4,lines:[
 {who:'BRISA',t:'It is open! Go, before they change their minds!',face:'proud'}]},
{id:'b_9_2_stuck',kind:'bubble',when:'in 9-2 the jaw is stuck',sec:2,lines:[
 {who:'OTTA',t:'Now it cannot close its mouth. Like my cousin.',face:'happy'}]},
{id:'b_9_2_quiet',kind:'bubble',when:'in 9-2 quiet',sec:3,lines:[
 {who:'OTTA',t:'A little trolley with a blanket in it. The tired books ride home in that.',face:'happy'}]},
{id:'b_9_2_lost',kind:'bubble',when:'in 9-2 lost',sec:2.4,lines:[
 {who:'TEO',t:'Filed under L. For "later". Once more.',face:'sad'}]},
{id:'sc_902b',kind:'scene',when:'after 9-2',place:'stacks',bg:'stacks',light:'lamps',music:'calm',lines:[
 {who:'PHOEBE',t:'All four in the wall. They have not stood straight since my grandmother.',face:'surprised',side:'r'},
 {who:'BRISA',t:'There is a gap here. One book wide. And no dust in it.',face:'calm',side:'l'},
 {who:'PHOEBE',t:'"The Weather of Small Isles." It is on loan.',face:'calm',side:'r'},
 {who:'OTTA',t:'Since when, love?',face:'calm',side:'l'},
 {who:'PHOEBE',t:'Ninety years.',face:'sad',side:'r',wait:.9},
 {who:'TEO',t:'What is the fine for ninety years?',face:'surprised',side:'l',snd:'phone',wait:.3},
 {who:'PHOEBE',t:'I worked it out once. It is about this house.',face:'calm',side:'r'},
 {who:'ILO',t:'Who took it?',face:'calm',side:'l'},
 {who:'PHOEBE',t:'A reader. He had a long coat.',face:'sad',side:'r',cam:'close',wait:.9},
 {who:'PHOEBE',t:'I dust the gap every morning. A gap must be clean when somebody comes home.',face:'calm',side:'r',wait:.8},
 {who:'BRISA',t:'...',face:'sad',side:'l',cam:'close',wait:.9}]},

/* ================================================================= 9-3 Quiet, Please */
{id:'sc_903a',kind:'scene',when:'before 9-3',place:'reading',bg:'reading',light:'green',music:'tense',lines:[
 {who:'PHOEBE',t:'The Great Reading Room. Two hundred chairs. Good evening, lamp.',face:'calm',side:'r'},
 {who:'OTTA',t:'Good eve',face:'happy',side:'l'},
 {who:'HUSHLAMP',t:'Quiet, please.',face:'calm',side:'r',cam:'place',snd:'lamp_talks',wait:1},
 {who:'PHOEBE',t:'There were two hundred readers a day. It asked them to be quiet. It did that very well.',face:'calm',side:'r'},
 {who:'PHOEBE',t:'First they did not talk any more. Then they did not cough any more.',face:'calm',side:'r'},
 {who:'PHOEBE',t:'Then they did not come any more.',face:'sad',side:'r',wait:.9},
 {who:'BRISA',t:'And what does it do now?',face:'sad',side:'l'},
 {who:'PHOEBE',t:'It keeps the room quiet. For the last one. If he comes back.',face:'sad',side:'r',wait:.8},
 {who:'ILO',t:'It hears every skill. A big one is three times as loud as a small one.',face:'calm',side:'l'},
 {who:'TEO',t:'Then switch off the auto skills. Eleven percent, and I still cannot whisper.',face:'happy',side:'l',snd:'phone',wait:.4},
 {who:'BRISA',t:'So we hit it quietly.',face:'proud',side:'l'}]},
{id:'b_9_3_start',kind:'bubble',when:'in 9-3 quiet please',sec:2.2,lines:[
 {who:'HUSHLAMP',t:'Quiet, please.',face:'calm'}]},
{id:'b_9_3_fills',kind:'bubble',when:'in 9-3 the ear fills',sec:2.4,lines:[
 {who:'ILO',t:'The ear is nearly full! No skills for a moment!',face:'surprised'}]},
{id:'b_9_3_full',kind:'bubble',when:'in 9-3 the ear is full',sec:2,lines:[
 {who:'HUSHLAMP',t:'QUIET!',face:'angry'}]},
{id:'b_9_3_hush',kind:'bubble',when:'in 9-3 it is quiet itself',sec:2.6,lines:[
 {who:'TEO',t:'That was loud. It has a finger on its own mouth! Now we may be loud, too!',face:'happy'}]},
{id:'b_9_3_dark',kind:'bubble',when:'in 9-3 the lamp goes dark',sec:3,lines:[
 {who:'BRISA',t:'Now it only hears what stands in its light. Fight from the dark!',face:'surprised'}]},
{id:'b_9_3_nothing',kind:'bubble',when:'in 9-3 it hears nothing',sec:2.4,lines:[
 {who:'OTTA',t:'Out here it hears nothing. Sing if you want to, loves!',face:'happy'}]},
{id:'b_9_3_quiet',kind:'bubble',when:'in 9-3 quiet',sec:3,lines:[
 {who:'OTTA',t:'Two hundred chairs, and one of them is warm. I know who sits here at night.',face:'happy'}]},
{id:'b_9_3_lost',kind:'bubble',when:'in 9-3 lost',sec:2.4,lines:[
 {who:'HUSHLAMP',t:'Thank you.',face:'calm'}]},
{id:'sc_903b',kind:'scene',when:'after 9-3',place:'reading',bg:'reading',light:'green',music:'calm',lines:[
 {who:'OTTA',t:'My feet hurt. I only sit down for a moment. May I?',face:'calm',side:'l'},
 {who:'HUSHLAMP',t:'...',face:'surprised',side:'r',cam:'place',wait:1},
 {who:'OTTA',t:'And this one just lies here. Somebody should read it.',face:'happy',side:'l',snd:'page',wait:1.4},
 {who:'ILO',t:'She turned a page.',face:'surprised',side:'l',wait:.7},
 {who:'BRISA',t:'Look. It bends over her shoulder. So that she can see better.',face:'surprised',side:'l',cam:'place',wait:1},
 {who:'PHOEBE',t:'That is one.',face:'sad',side:'r',cam:'close',wait:.9},
 {who:'BRISA',t:'One what?',face:'calm',side:'l'},
 {who:'PHOEBE',t:'One reader.',face:'happy',side:'r',cam:'close',wait:1.2},
 {who:'TEO',t:'What does she read?',face:'calm',side:'l',snd:'phone',wait:.3},
 {who:'OTTA',t:'A book about fish soup. It is all wrong. I must write something into it.',face:'angry',side:'l'},
 {who:'PHOEBE',t:'Please do not.',face:'surprised',side:'r',wait:.5}]},

/* ================================================================= 9-4 Hot Wax */
{id:'sc_904a',kind:'scene',when:'before 9-4',place:'vault',bg:'vault',light:'wax',music:'tense',lines:[
 {who:'BRISA',t:'Four doors. And on each one a seal as big as a table.',face:'surprised',side:'l'},
 {who:'ILO',t:'I carried the wax for these. Forty boxes. I asked if it was for letters.',face:'sad',side:'r'},
 {who:'OTTA',t:'And what did they say?',face:'calm',side:'r'},
 {who:'ILO',t:'They said yes.',face:'sad',side:'r',wait:.8},
 {who:'TEO',t:'Cold wax is like a stone. Hot wax is like cheese. I know a lot about cheese.',face:'happy',side:'l',snd:'phone',wait:.4},
 {who:'OTTA',t:'Then we need somebody who drips.',face:'calm',side:'r'},
 {who:'BRISA',t:'The little candles. They want to close everything. Even their friends.',face:'calm',side:'l'},
 {who:'BRISA',t:'We stand at the seal. They drip on it. We are gone. Then we hit it.',face:'proud',side:'l'},
 {who:'TEO',t:'"We are gone" is the important part.',face:'happy',side:'l',wait:.5}]},
{id:'b_9_4_start',kind:'bubble',when:'in 9-4 four seals',sec:3.2,lines:[
 {who:'ILO',t:'Stand at a seal. When the floor turns red, walk out. Then go back and tap the wax while it glows.',face:'calm'}]},
{id:'b_9_4_glows',kind:'bubble',when:'in 9-4 the seal glows',sec:2,lines:[
 {who:'BRISA',t:'It glows! Back to it, quick!',face:'proud'}]},
{id:'b_9_4_cold',kind:'bubble',when:'in 9-4 cold wax is hard',sec:2.4,lines:[
 {who:'OTTA',t:'Au! That one is cold. Now my ladle has a dent!',face:'hurt'}]},
{id:'b_9_4_candle',kind:'bubble',when:'in 9-4 one more candle',sec:2.2,lines:[
 {who:'TEO',t:'One more candle! Somebody up there likes us.',face:'happy'}]},
{id:'b_9_4_seals',kind:'bubble',when:'in 9-4 it seals a friend',sec:2.6,lines:[
 {who:'ILO',t:'It has sealed its friend! Hit it three times, or use one skill!',face:'surprised'}]},
{id:'b_9_4_skill',kind:'bubble',when:'in 9-4 a skill breaks it',sec:2,lines:[
 {who:'BRISA',t:'One skill, and the wax flies off!',face:'proud'}]},
{id:'b_9_4_melts',kind:'bubble',when:'in 9-4 the wax melts',sec:2.2,lines:[
 {who:'OTTA',t:'The candle is out. And all its seals melt.',face:'calm'}]},
{id:'b_9_4_feet',kind:'bubble',when:'in 9-4 its own feet',sec:2.4,lines:[
 {who:'TEO',t:'It has sealed its own feet to the floor! I know Mondays like that.',face:'happy'}]},
{id:'b_9_4_s1',kind:'bubble',when:'in 9-4 seal 1',sec:2.2,lines:[
 {who:'ILO',t:'One. Something behind the door went "click".',face:'surprised'}]},
{id:'b_9_4_s2',kind:'bubble',when:'in 9-4 seal 2',sec:2.2,lines:[
 {who:'OTTA',t:'Two! It smells like a birthday in here.',face:'happy'}]},
{id:'b_9_4_s3',kind:'bubble',when:'in 9-4 seal 3',sec:2,lines:[
 {who:'BRISA',t:'Three! One more door!',face:'proud'}]},
{id:'b_9_4_s4',kind:'bubble',when:'in 9-4 seal 4',sec:3,lines:[
 {who:'TEO',t:'I heard that! Not on the phone. Through the wall!',face:'surprised'}]},
{id:'b_9_4_quiet',kind:'bubble',when:'in 9-4 quiet',sec:3,lines:[
 {who:'ILO',t:'A stamp. "STAYS SHUT." They used it so often that it is flat.',face:'sad'}]},
{id:'b_9_4_lost',kind:'bubble',when:'in 9-4 lost',sec:2.4,lines:[
 {who:'OTTA',t:'Stuck like flies on honey. Wash your hands, loves. Again.',face:'calm'}]},
{id:'sc_904b',kind:'scene',when:'after 9-4',place:'sealedroom',bg:'sealedroom',light:'lamps',music:'calm',lines:[
 {who:'OTTA',t:'Hats. Shoes. A kettle. A small red kite.',face:'surprised',side:'r'},
 {who:'ILO',t:'These belong to people who were struck. First they took the name.',face:'sad',side:'r'},
 {who:'ILO',t:'Then they did not know any more whose things these are.',face:'sad',side:'r',wait:.8},
 {who:'TEO',t:'Look for a green bag. With a fish on it. The fish has glasses.',face:'calm',side:'l',snd:'phone',wait:.4},
 {who:'OTTA',t:'Here. There is a list on it.',face:'happy',side:'r'},
 {who:'ILO',t:'"One bag. Nine tools. One man. Soup: refused. Jokes: forty-one."',face:'calm',side:'r'},
 {who:'TEO',t:'They count my jokes?',face:'surprised',side:'l'},
 {who:'ILO',t:'"Good ones: two."',face:'calm',side:'r',wait:.8},
 {who:'TEO',t:'Which two?',face:'surprised',side:'l',wait:.6},
 {who:'ILO',t:'It does not say.',face:'calm',side:'r'},
 {who:'TEO',t:'Now I will think about that all night.',face:'sad',side:'l',wait:.6},
 {who:'BRISA',t:'Ilo. Is there a shelf with V?',face:'calm',side:'l',cam:'close',wait:.7},
 {who:'ILO',t:'Yes. It is empty. And somebody has cleaned it.',face:'surprised',side:'r',wait:1},
 {who:'BRISA',t:'...',face:'sad',side:'l',cam:'close',wait:1}]},

/* ================================================================= 9-5 Row Nine */
{id:'sc_905a',kind:'scene',when:'before 9-5',place:'stacks',bg:'stacks',light:'dark',music:'tense',lines:[
 {who:'OTTA',t:'There is a sign. "NO RUNNING."',face:'calm',side:'r'},
 {who:'BRISA',t:'Listen.',face:'surprised',side:'l',snd:'shelves_far',wait:1.4},
 {who:'ILO',t:'The shelves behind us close. They do that every night. It saves room.',face:'calm',side:'r'},
 {who:'BRISA',t:'How fast?',face:'calm',side:'l'},
 {who:'ILO',t:'So fast that they need a sign.',face:'surprised',side:'r',wait:.7},
 {who:'OTTA',t:'A stair that lies down is as good as a doorstop, loves. I only say it.',face:'happy',side:'r'},
 {who:'TEO',t:'Four percent. If I go dark, it is only the phone. Please do not worry.',face:'calm',side:'l',snd:'phone',wait:.5},
 {who:'BRISA',t:'Do not go dark.',face:'sad',side:'l',cam:'close',wait:.9},
 {who:'TEO',t:'Then run.',face:'happy',side:'l',wait:.8}]},
{id:'b_9_5_close',kind:'bubble',when:'in 9-5 the shelves close',sec:2.4,lines:[
 {who:'BRISA',t:'They close behind us! Run!',face:'surprised'}]},
{id:'b_9_5_holds',kind:'bubble',when:'in 9-5 it holds them',sec:2.6,lines:[
 {who:'OTTA',t:'The stair lies between them! It holds them open! Go on!',face:'happy'}]},
{id:'b_9_5_them',kind:'bubble',when:'in 9-5 it bites them too',sec:2.2,lines:[
 {who:'TEO',t:'They bite their own people, too!',face:'surprised'}]},
{id:'b_9_5_bite',kind:'bubble',when:'in 9-5 the shelves bite',sec:2.4,lines:[
 {who:'ILO',t:'Au! My bag! Go on! Do not wait for the bag!',face:'hurt'}]},
{id:'b_9_5_to',kind:'bubble',when:'in 9-5 to the vault',sec:2.2,lines:[
 {who:'ILO',t:'There is the big door! At the end!',face:'surprised'}]},
{id:'b_9_5_vault',kind:'bubble',when:'in 9-5 the vault',sec:2.2,lines:[
 {who:'BRISA',t:'In! In! Everybody in!',face:'proud'}]},
{id:'b_9_5_lost',kind:'bubble',when:'in 9-5 lost',sec:2.4,lines:[
 {who:'TEO',t:'Flat. Like a bookmark. Once more, please.',face:'sad'}]},
{id:'sc_905b',kind:'scene',when:'after 9-5',place:'stacks',bg:'stacks',light:'dark',music:'calm',lines:[
 {who:'OTTA',t:'Is everybody still as thick as before?',face:'happy',side:'r'},
 {who:'ILO',t:'I ran. In the Registry.',face:'surprised',side:'r',wait:.7},
 {who:'ILO',t:'I would like to do that again.',face:'happy',side:'r'},
 {who:'TEO',t:'One percent.',face:'calm',side:'l',snd:'phone',wait:.8},
 {who:'BRISA',t:'We are nearly there. Talk to me.',face:'surprised',side:'l'},
 {who:'TEO',t:'What about?',face:'calm',side:'l'},
 {who:'BRISA',t:'Anything. But not the soup.',face:'sad',side:'l'},
 {who:'TEO',t:'Do you know what I miss? The bus. It was always late. But it always ca',face:'happy',side:'l',mus:'off',snd:'phone_off',wait:1.6},
 {who:'BRISA',t:'Teo?',face:'surprised',side:'l',cam:'close',wait:1.2},
 {who:'BRISA',t:'...',face:'sad',side:'l',cam:'close',wait:1.1},
 {who:'OTTA',t:'It is only the phone, love. He told us so.',face:'calm',side:'r',wait:.8}]},

/* ================================================================= 9-6 Two Halves of a Good Dog */
{id:'sc_906a',kind:'scene',when:'before 9-6',place:'longshelf',bg:'longshelf',light:'lamps',music:'tense',lines:[
 {who:'ILO',t:'The longest shelf in the Stacks. Forty metres. The vault is behind it.',face:'calm',side:'r'},
 {who:'OTTA',t:'A dog sits in front of it. Half a dog.',face:'surprised',side:'r'},
 {who:'ILO',t:'The other half sits at the other end. A mason cut him through the middle.',face:'calm',side:'r'},
 {who:'OTTA',t:'Why would anybody do that?',face:'angry',side:'r'},
 {who:'ILO',t:'The order said: "Two bookends."',face:'sad',side:'r',wait:.7},
 {who:'BRISA',t:'They push. Look, the books in the middle bend.',face:'surprised',side:'l'},
 {who:'OTTA',t:'They do not push the books, love.',face:'sad',side:'r'},
 {who:'OTTA',t:'They only want to get to each other.',face:'sad',side:'r',cam:'close',wait:1},
 {who:'BRISA',t:'Forty metres. For two hundred years.',face:'sad',side:'l',wait:.6},
 {who:'BRISA',t:'Then we take the books out.',face:'proud',side:'l'}]},
{id:'b_9_6_two',kind:'bubble',when:'in 9-6 two halves',sec:2.8,lines:[
 {who:'BRISA',t:'Two halves, and one health for both! Fight the end that you like!',face:'calm'}]},
{id:'b_9_6_apart',kind:'bubble',when:'in 9-6 they walk apart',sec:2.2,lines:[
 {who:'ILO',t:'They walk apart! That means that they will push!',face:'surprised'}]},
{id:'b_9_6_between',kind:'bubble',when:'in 9-6 between them',sec:2.2,lines:[
 {who:'BRISA',t:'Out of the middle! Or up on the books!',face:'angry'}]},
{id:'b_9_6_up',kind:'bubble',when:'in 9-6 up on the books',sec:2.4,lines:[
 {who:'OTTA',t:'High and dry! I always said that reading helps!',face:'happy'}]},
{id:'b_9_6_fall',kind:'bubble',when:'in 9-6 books fall out',sec:2.6,lines:[
 {who:'ILO',t:'Books fall out. We can stand on them. I am sorry, books.',face:'calm'}]},
{id:'b_9_6_growl',kind:'bubble',when:'in 9-6 a good dog growls',sec:2.6,lines:[
 {who:'OTTA',t:'Now they can hear each other! Look how that tail goes!',face:'surprised'}]},
{id:'b_9_6_quiet',kind:'bubble',when:'in 9-6 quiet',sec:3,lines:[
 {who:'OTTA',t:'A bone made of marble. So somebody did think of him.',face:'happy'}]},
{id:'b_9_6_lost',kind:'bubble',when:'in 9-6 lost',sec:2.4,lines:[
 {who:'OTTA',t:'Half a dog is still a lot of dog. Again, loves.',face:'calm'}]},
{id:'sc_906b',kind:'scene',when:'after 9-6',place:'longshelf',bg:'longshelf',light:'lamps',music:'calm',order:1,lines:[
 {who:'OTTA',t:'Take out the last book, Ilo. The thin one.',face:'calm',side:'r'},
 {who:'ILO',t:'"How to Keep a Dog."',face:'surprised',side:'r',snd:'stone_click',wait:1.4},
 {who:'BRISA',t:'The gold line has closed.',face:'surprised',side:'l',cam:'place',wait:.8},
 {who:'OTTA',t:'He turns round. And again. He has found his tail!',face:'happy',side:'r'},
 {who:'OTTA',t:'Two hundred years, and he did not know that he had one.',face:'sad',side:'r',cam:'close',wait:.8},
 {who:'BRISA',t:'Now he lies down on it. So that nobody can take it away.',face:'happy',side:'l',wait:.9},
 {who:'TEO',t:'Hello? Is that the dog? What did you do to him?',face:'surprised',side:'r',cam:'place',mus:'off',wait:1.1},
 {who:'BRISA',t:'The phone is dark.',face:'surprised',side:'l',cam:'close',wait:1.2},
 {who:'TEO',t:'I hear him every night. Both ends. Then he is quiet, and I cannot sleep.',face:'calm',side:'r',cam:'place'},
 {who:'TEO',t:'The door is on your left. You must pull it. Everybody pushes.',face:'happy',side:'r',cam:'place',wait:1}]},
{id:'sc_906c',kind:'scene',when:'after 9-6',place:'vaultroom',bg:'vaultroom',light:'lamps',music:'calm',order:2,lines:[
 {who:'TEO',t:'You took your time. I can play cards now. Badly.',face:'happy',side:'r'},
 {who:'BRISA',t:'Stand up.',face:'sad',side:'l',cam:'close',wait:.9},
 {who:'TEO',t:'Is something wrong with the chair?',face:'surprised',side:'r',wait:.5},
 {who:'BRISA',t:'...',face:'sad',side:'l',cam:'close',snd:'coat',wait:1.6},
 {who:'OTTA',t:'Let him breathe, love.',face:'happy',side:'l',wait:.8},
 {who:'TEO',t:'Is my phone dry?',face:'calm',side:'r'},
 {who:'BRISA',t:'It talked to your sister.',face:'sad',side:'l',wait:.7},
 {who:'TEO',t:'...',face:'surprised',side:'r',cam:'close',wait:1.2},
 {who:'TEO',t:'It does that when it is low.',face:'sad',side:'r',cam:'close',wait:1},
 {who:'ILO',t:'I carried the order that put you here.',face:'hurt',side:'l',cam:'close',wait:.7},
 {who:'TEO',t:'Did you read it?',face:'calm',side:'r'},
 {who:'ILO',t:'No. I read them now.',face:'sad',side:'l'},
 {who:'TEO',t:'Good. How is the spelling?',face:'happy',side:'r'},
 {who:'ILO',t:'Bad.',face:'happy',side:'l',wait:.9}]},
{id:'sc_906d',kind:'scene',when:'after 9-6',place:'vaultroom',bg:'vaultroom',light:'lamps',music:'calm',order:3,lines:[
 {who:'HUGO',t:'It is three. I have woken up.',face:'calm',side:'r',do:'enters'},
 {who:'HUGO',t:'I see an open door. I see a prisoner with friends. I must report that.',face:'calm',side:'r'},
 {who:'HUGO',t:'I walk very slowly when I report.',face:'happy',side:'r',wait:.6},
 {who:'TEO',t:'You owe me nothing, Hugo. You gave me your blanket.',face:'calm',side:'l'},
 {who:'HUGO',t:'...',face:'sad',side:'r',cam:'close',wait:1},
 {who:'PHOEBE',t:'He cannot just walk out. The Index would miss him. It misses everybody.',face:'calm',side:'r',do:'enters'},
 {who:'BRISA',t:'Then what do we do?',face:'angry',side:'l'},
 {who:'PHOEBE',t:'What you do with everything in this house.',face:'calm',side:'r',wait:.6},
 {who:'PHOEBE',t:'You borrow him.',face:'happy',side:'r',cam:'close',wait:.9},
 {who:'TEO',t:'For how long?',face:'surprised',side:'l'},
 {who:'PHOEBE',t:'Two weeks. After that there is a fine.',face:'calm',side:'r'}]},

/* ================================================================= 9-7 Due Back in Two Weeks */
{id:'sc_907a',kind:'scene',when:'before 9-7',place:'loandesk',bg:'loandesk',light:'day',music:'calm',lines:[
 {who:'PHOEBE',t:'A loan card has seven lines. Please do not push the desk.',face:'calm',side:'r'},
 {who:'PHOEBE',t:'Line one. Title.',face:'calm',side:'r'},
 {who:'TEO',t:'Teo.',face:'happy',side:'l'},
 {who:'PHOEBE',t:'Is there a second part?',face:'calm',side:'r'},
 {who:'TEO',t:'I hope so.',face:'calm',side:'l',wait:.8},
 {who:'PHOEBE',t:'Condition?',face:'calm',side:'r'},
 {who:'OTTA',t:'Thin.',face:'angry',side:'l'},
 {who:'BRISA',t:'Good. Very good.',face:'calm',side:'l',cam:'close',wait:.6},
 {who:'PHOEBE',t:'Which one do I write?',face:'surprised',side:'r'},
 {who:'TEO',t:'Write "used".',face:'happy',side:'l',wait:.6},
 {who:'HUGO',t:'Something comes up from the cellar. With ink. I do not think that it wants a card.',face:'surprised',side:'r'},
 {who:'PHOEBE',t:'Not one drop on the paper, please. Or I must begin the line again.',face:'calm',side:'r'}]},
{id:'b_9_7_start',kind:'bubble',when:'in 9-7 she writes',sec:3,lines:[
 {who:'PHOEBE',t:'Stay at the desk. When ink flies, turn your front to it. Thank you.',face:'calm'}]},
{id:'b_9_7_ink',kind:'bubble',when:'in 9-7 ink for the desk',sec:2,lines:[
 {who:'HUGO',t:'Ink! It flies to the desk!',face:'surprised'}]},
{id:'b_9_7_front',kind:'bubble',when:'in 9-7 the front stops the ink',sec:2,lines:[
 {who:'BRISA',t:'Not on this card!',face:'proud'}]},
{id:'b_9_7_blot',kind:'bubble',when:'in 9-7 a blot',sec:2.8,lines:[
 {who:'PHOEBE',t:'A blot. I begin the line again. I am not angry. I am only very quiet.',face:'sad'}]},
{id:'b_9_7_no',kind:'bubble',when:'in 9-7 no on the card',sec:2.6,lines:[
 {who:'PHOEBE',t:'It has stamped NO across my line. That was rude.',face:'angry'}]},
{id:'b_9_7_four',kind:'bubble',when:'in 9-7 four lines',sec:2.6,lines:[
 {who:'TEO',t:'Line four. "Does it bite?" Do I answer that honestly?',face:'happy'}]},
{id:'b_9_7_done',kind:'bubble',when:'in 9-7 the card is finished',sec:2.2,lines:[
 {who:'PHOEBE',t:'Finished. And now the stamp.',face:'proud'}]},
{id:'b_9_7_quiet',kind:'bubble',when:'in 9-7 quiet',sec:3,lines:[
 {who:'OTTA',t:'Hugo’s kettle. Two cups beside it. That is not how you treat a prisoner.',face:'happy'}]},
{id:'b_9_7_lost',kind:'bubble',when:'in 9-7 lost',sec:2.4,lines:[
 {who:'PHOEBE',t:'I take a clean card. I have four thousand.',face:'calm'}]},
{id:'sc_907b',kind:'scene',when:'after 9-7',place:'loandesk',bg:'loandesk',light:'day',music:'calm',lines:[
 {who:'PHOEBE',t:'Due back in two weeks.',face:'calm',side:'r',snd:'no_stamp',wait:.8},
 {who:'ILO',t:'I cannot read the date.',face:'surprised',side:'l'},
 {who:'PHOEBE',t:'No.',face:'calm',side:'r',wait:.8},
 {who:'PHOEBE',t:'I have the neatest hand in the Registry. This is the first date that nobody can read.',face:'proud',side:'r',cam:'close'},
 {who:'PHOEBE',t:'It can be two weeks. It can be two hundred years.',face:'happy',side:'r',cam:'close',wait:.9},
 {who:'BRISA',t:'Thank you, Phoebe.',face:'happy',side:'l'},
 {who:'TEO',t:'Do you make cards for wardens, too?',face:'calm',side:'l'},
 {who:'PHOEBE',t:'For everybody.',face:'calm',side:'r'},
 {who:'TEO',t:'Then make one for Hugo. Something with big letters. He has tired eyes.',face:'calm',side:'l',wait:.6},
 {who:'HUGO',t:'...',face:'surprised',side:'r',cam:'close',wait:1.2},
 {who:'HUGO',t:'Yes. Very tired eyes.',face:'sad',side:'r',cam:'close',wait:.9},
 {who:'PHOEBE',t:'I have time from two to three. Every day. I close the door.',face:'calm',side:'r',wait:.7},
 {who:'HUGO',t:'I am asleep from two to three.',face:'calm',side:'r',wait:.6},
 {who:'PHOEBE',t:'I know. Bring your chair.',face:'happy',side:'r',wait:1}]},

/* ================================================================= 9-8 Crossed Sevens */
{id:'sc_908a',kind:'scene',when:'before 9-8',place:'lowstack',bg:'lowstack',light:'deep',music:'tense',lines:[
 {who:'PHOEBE',t:'Before you go. Pages fall down here. Every night, from the ceiling.',face:'calm',side:'r'},
 {who:'ILO',t:'The storm office was up there. They closed it ten years ago.',face:'surprised',side:'l'},
 {who:'BRISA',t:'Ten years.',face:'surprised',side:'l',cam:'close',wait:.8},
 {who:'PHOEBE',t:'Most of them are copies. But some are written by hand.',face:'calm',side:'r'},
 {who:'TEO',t:'Numbers. Only numbers. It looks like my phone bill.',face:'happy',side:'l'},
 {who:'BRISA',t:'Give me that one.',face:'surprised',side:'l',snd:'page',wait:1},
 {who:'BRISA',t:'There is a line through the seven.',face:'sad',side:'l',cam:'close',wait:1},
 {who:'OTTA',t:'What is it, love?',face:'calm',side:'r'},
 {who:'BRISA',t:'Nobody here writes a seven like that. My sister did. So that nobody takes it for a one.',face:'sad',side:'l',cam:'close',wait:.8},
 {who:'TEO',t:'Then these are hers.',face:'calm',side:'l',wait:.6},
 {who:'BRISA',t:'I want all of them.',face:'proud',side:'l'}]},
{id:'b_9_8_look',kind:'bubble',when:'in 9-8 look at the sevens',sec:3,lines:[
 {who:'BRISA',t:'Only the pages with a line through the seven! Tap them!',face:'calm'}]},
{id:'b_9_8_wrong',kind:'bubble',when:'in 9-8 a wrong page',sec:2.6,lines:[
 {who:'TEO',t:'That one was a recipe for glue. And its drawer wants it back!',face:'surprised'}]},
{id:'b_9_8_moth',kind:'bubble',when:'in 9-8 a moth eats it',sec:2.2,lines:[
 {who:'ILO',t:'The moth has eaten a page! Stop the moths first!',face:'hurt'}]},
{id:'b_9_8_p1',kind:'bubble',when:'in 9-8 page 1',sec:2.4,lines:[
 {who:'BRISA',t:'This is her hand. This is really her hand.',face:'sad'}]},
{id:'b_9_8_p3',kind:'bubble',when:'in 9-8 page 3',sec:2.6,lines:[
 {who:'ILO',t:'There is a date on each one. Every evening. A whole winter.',face:'surprised'}]},
{id:'b_9_8_p5',kind:'bubble',when:'in 9-8 page 5',sec:2.4,lines:[
 {who:'TEO',t:'One more! I hold them like a baby. A baby with numbers.',face:'happy'}]},
{id:'b_9_8_six',kind:'bubble',when:'in 9-8 six pages',sec:2.4,lines:[
 {who:'BRISA',t:'Six. I have them. They are all dry.',face:'proud'}]},
{id:'b_9_8_quiet',kind:'bubble',when:'in 9-8 quiet',sec:3,lines:[
 {who:'TEO',t:'A lamp and a cushion. Somebody comes down here at night to read. In felt shoes.',face:'happy'}]},
{id:'b_9_8_lost',kind:'bubble',when:'in 9-8 lost',sec:2.4,lines:[
 {who:'OTTA',t:'The pages still fall, love. And we are still here.',face:'calm'}]},
{id:'sc_908b',kind:'scene',when:'after 9-8',place:'lowstack',bg:'lowstack',light:'deep',music:'sad',lines:[
 {who:'ILO',t:'There is a number on the left. There is a number on the right. On every page.',face:'calm',side:'r'},
 {who:'TEO',t:'It is a table. What stands at the top?',face:'calm',side:'l'},
 {who:'ILO',t:'Nothing. Somebody has cut off the top.',face:'surprised',side:'r',wait:.7},
 {who:'BRISA',t:'She sat at the window every evening, for two winters. I thought that she wrote letters.',face:'sad',side:'l'},
 {who:'OTTA',t:'Did you ask her?',face:'calm',side:'r'},
 {who:'BRISA',t:'She said: "When it is finished, you read it first."',face:'sad',side:'l',cam:'close',wait:1.4},
 {who:'TEO',t:'Then we finish it.',face:'calm',side:'l',cam:'close',wait:.9},
 {who:'PHOEBE',t:'The rest is with the Index. In the lowest drawer. It never opened for me.',face:'calm',side:'r'},
 {who:'HUGO',t:'And the only way out goes past it.',face:'sad',side:'r'},
 {who:'TEO',t:'Of course it does.',face:'happy',side:'l',wait:.5}]},

/* ================================================================= 9-9 Everything in Its Place */
{id:'sc_909a',kind:'scene',when:'before 9-9',place:'heart',bg:'heart',light:'lamps',music:'tense',lines:[
 {who:'INDEX',t:'FOUR THOUSAND AND SIX. FOUR THOUSAND AND SEVEN.',face:'calm',side:'r',cam:'place',snd:'index_talks',wait:.8},
 {who:'TEO',t:'What does it count?',face:'surprised',side:'l'},
 {who:'PHOEBE',t:'Us. There is one card for each person in the book. It counts them every night.',face:'calm',side:'r'},
 {who:'PHOEBE',t:'Ten years ago somebody took one card out. In a hurry. They told it: there was never such a person.',face:'sad',side:'r'},
 {who:'BRISA',t:'And what did it say?',face:'calm',side:'l',cam:'close',wait:.6},
 {who:'INDEX',t:'ONE IS MISSING.',face:'sad',side:'r',cam:'place',snd:'index_talks',wait:1},
 {who:'PHOEBE',t:'That. For three thousand, six hundred and fifty nights. Nobody came.',face:'sad',side:'r',wait:.9},
 {who:'OTTA',t:'So it went to look for itself.',face:'sad',side:'l'},
 {who:'INDEX',t:'IT MAY BE YOU. PLEASE HOLD STILL.',face:'angry',side:'r',cam:'place',snd:'index_talks',wait:.7},
 {who:'ILO',t:'It says that like other people say "please help me".',face:'sad',side:'l',wait:.6}]},
{id:'b_9_9_start',kind:'bubble',when:'in 9-9 it counts',sec:2.8,lines:[
 {who:'ILO',t:'It wants to put us into drawers! Out of the red circle!',face:'surprised'}]},
{id:'b_9_9_filed',kind:'bubble',when:'in 9-9 filed',sec:3.2,lines:[
 {who:'INDEX',t:'ONE PERSON. WARM. TALKS.',face:'calm'},{who:'BRISA',t:'Go to the drawer that shakes! Quick!',face:'surprised'}]},
{id:'b_9_9_out',kind:'bubble',when:'in 9-9 out of the drawer',sec:2.4,lines:[
 {who:'OTTA',t:'There you are, love! Was it warm in there?',face:'happy'}]},
{id:'b_9_9_spits',kind:'bubble',when:'in 9-9 the drawer spits',sec:2.4,lines:[
 {who:'ILO',t:'It gives them back. But that took far too long!',face:'hurt'}]},
{id:'b_9_9_p2',kind:'bubble',when:'in 9-9 cross reference',sec:2.6,lines:[
 {who:'INDEX',t:'YOU ARE OUT OF ORDER. ALL OF YOU.',face:'angry'}]},
{id:'b_9_9_lines',kind:'bubble',when:'in 9-9 two lines',sec:2.4,lines:[
 {who:'TEO',t:'"SEE ALSO." Two lines! Stand between them!',face:'surprised'}]},
{id:'b_9_9_p3',kind:'bubble',when:'in 9-9 full turn',sec:2.8,lines:[
 {who:'INDEX',t:'COUNT AGAIN. ONE SHORT. COUNT AGAIN.',face:'sad'}]},
{id:'b_9_9_counts',kind:'bubble',when:'in 9-9 it counts us',sec:2.8,lines:[
 {who:'ILO',t:'Now it counts us! If one is missing, it cannot go on!',face:'surprised'}]},
{id:'b_9_9_short',kind:'bubble',when:'in 9-9 one short',sec:3,lines:[
 {who:'INDEX',t:'ONE SHORT.',face:'sad'},{who:'BRISA',t:'It looks at the empty place. It does not move. Now!',face:'calm'}]},
{id:'b_9_9_all',kind:'bubble',when:'in 9-9 all here',sec:2.4,lines:[
 {who:'BRISA',t:'We are all here! Turn to the star!',face:'proud'}]},
{id:'b_9_9_turns',kind:'bubble',when:'in 9-9 it turns',sec:2.4,lines:[
 {who:'OTTA',t:'It spins with all its drawers open! Turn to it!',face:'surprised'}]},
{id:'b_9_9_lost',kind:'bubble',when:'in 9-9 lost',sec:2.8,lines:[
 {who:'INDEX',t:'ALL FILED. ... ONE IS MISSING.',face:'sad'}]},
{id:'sc_909b',kind:'scene',when:'after 9-9',place:'heart',bg:'heart',light:'lamps',music:'sad',order:1,lines:[
 {who:'INDEX',t:'ONE. SHORT.',face:'sad',side:'r',cam:'place',snd:'index_talks',wait:1.2},
 {who:'BRISA',t:'Phoebe. Do you have an empty card?',face:'calm',side:'l',cam:'close'},
 {who:'PHOEBE',t:'Always.',face:'surprised',side:'r',wait:.6},
 {who:'BRISA',t:'"Vantar, Isaura."',face:'sad',side:'l',cam:'close',snd:'pen',wait:1.6},
 {who:'ILO',t:'Behind yours. There is the gap.',face:'sad',side:'l',snd:'page',wait:1},
 {who:'INDEX',t:'ONE. TWO. THREE. FOUR.',face:'calm',side:'r',cam:'place',snd:'index_counts',wait:1.4},
 {who:'TEO',t:'This takes a while. I sit down. I know queues.',face:'calm',side:'l',wait:1.4},
 {who:'INDEX',t:'VANTAR, BRISA.',face:'calm',side:'r',cam:'place',snd:'index_talks',wait:1.1},
 {who:'INDEX',t:'VANTAR, ISAURA.',face:'calm',side:'r',cam:'place',mus:'off',wait:1.8},
 {who:'INDEX',t:'COUNT CORRECT.',face:'happy',side:'r',cam:'place',mus:'calm',snd:'drawers_close',wait:2},
 {who:'INDEX',t:'GOOD NIGHT.',face:'happy',side:'r',cam:'place',wait:1.4},
 {who:'BRISA',t:'In this whole house there was one who did not agree to forget her.',face:'sad',side:'l',cam:'close',wait:1.4}]},
{id:'sc_909c',kind:'scene',when:'after 9-9',place:'heart',bg:'heart',light:'lamps',music:'tense',order:2,lines:[
 {who:'ILO',t:'The lowest drawer is open. Numbers. Two winters of them.',face:'surprised',side:'r'},
 {who:'BRISA',t:'And here is the top of the page.',face:'calm',side:'l',wait:.6},
 {who:'ILO',t:'"Load on the chains." That is the left side. "Height of the storm." That is the right side.',face:'calm',side:'r'},
 {who:'TEO',t:'They go up together. Look. Every time.',face:'surprised',side:'l',wait:.8},
 {who:'TEO',t:'First the chain. Two days later the storm.',face:'hurt',side:'l',wait:.8},
 {who:'OTTA',t:'Say it in small words, love.',face:'calm',side:'r'},
 {who:'ILO',t:'The chains do not hold the storm away.',face:'hurt',side:'r',cam:'close',wait:1.2},
 {who:'ILO',t:'They feed it.',face:'hurt',side:'r',cam:'close',mus:'off',wait:1.8},
 {who:'OTTA',t:'...',face:'surprised',side:'r',cam:'close',wait:1.1},
 {who:'BRISA',t:'And for this they took her name.',face:'angry',side:'l',cam:'close',wait:1.2},
 {who:'ILO',t:'The struck pages are in a room upstairs. I have a key.',face:'sad',side:'r'},
 {who:'ILO',t:'I never asked what it opens.',face:'sad',side:'r',wait:.9},
 {who:'BRISA',t:'Then we ask it now.',face:'proud',side:'l',wait:.9}]},
{id:'sc_909d',kind:'scene',when:'after 9-9',place:'inkquay',bg:'inkquay',light:'night',music:'calm',order:3,lines:[
 {who:'NIM',t:'Mr. Teo. Your bowl.',face:'calm',side:'r',wait:.6},
 {who:'TEO',t:'It is warm.',face:'surprised',side:'l',wait:.8},
 {who:'NIM',t:'I looked at it. From time to time.',face:'calm',side:'r'},
 {who:'OTTA',t:'Every two hours. With a lamp. He thinks that I do not know.',face:'happy',side:'r'},
 {who:'TEO',t:'...',face:'sad',side:'l',cam:'close',wait:1.2},
 {who:'TEO',t:'There is something in this. Is it thyme?',face:'calm',side:'l',cam:'close',wait:.6},
 {who:'OTTA',t:'And nettle. I walked three thousand steps for that nettle.',face:'proud',side:'r'},
 {who:'TEO',t:'It is the best soup of my life. Please do not tell Hugo.',face:'happy',side:'l'},
 {who:'BRISA',t:'Eat slowly. Tonight we stay here. All of us.',face:'happy',side:'l',cam:'close',wait:1},
 {who:'NIM',t:'Then I write: "All on board."',face:'happy',side:'r',snd:'pen',wait:1.4}]}],
tips:{'9-1':'A drawer in the wall hears you when you walk close to it. Walk along the other side, and it sleeps on.',
'9-2':'Each crank moves two shelves. Look which ones stand out, then turn a crank that touches one of them.',
'9-3':'Every skill fills the ear of the lamp, big skills most. Wait a moment, and it empties. After its shout it is quiet for some seconds.',
'9-4':'Stand at a seal, let a candle drip there, and walk out of the red. Then tap the seal while it glows.',
'9-5':'Do not stay long in a fight here. A walking stair that lies flat holds the shelves open for some seconds.',
'9-6':'Both halves share one health. When they walk apart, leave the middle, or stand on a pile of books.',
'9-7':'Stay close to the desk. When ink flies, drag so that your front points to it.',
'9-8':'Pick up only the pages with a line through the seven. Defeat the paper moths first.',
'9-9':'When the Index files a hero, run to the drawer that shakes. When it counts and somebody is missing, it stops: hit it then.'},
home:[
 {who:'BRISA',if:{done:'9-3',not_done:'9-6'},face:'sad',t:'Eleven percent. I told him to be quiet and save it. He told me a joke instead.'},
 {who:'BRISA',if:{done:'9-6'},face:'happy',t:'He hums when he repairs things. I had forgotten that. I will not tell him.'},
 {who:'BRISA',if:{done:'9-9'},face:'calm',t:'I wrote her name on a card. It was the first time in ten years. My hand did not shake.'},
 {who:'TEO',if:{done:'9-6'},face:'happy',t:'I am back. In colour. With feet. You may touch the phone, but wash your hands first.'},
 {who:'TEO',if:{done:'9-7'},face:'happy',t:'I am due back in two weeks, or in two hundred years. I put both into my calendar.'},
 {who:'OTTA',if:{done:'9-3'},face:'proud',t:'I read a whole book, love. It was wrong from the first page to the last. I enjoyed it very much.'},
 {who:'OTTA',if:{done:'9-6'},face:'happy',t:'That dog has followed us to the stairs. He is made of stone. The stairs did not enjoy it.'},
 {who:'ILO',if:{done:'9-4',hero:'ilo'},face:'sad',t:'Forty boxes of wax. I was so proud that I never dropped one.'},
 {who:'ILO',if:{done:'9-9',hero:'ilo'},face:'calm',t:'I looked at the key again. There is a small number on it. The seven has no line.'}],
journal:[
 {stage:'9-1',who:'NIM',t:'Ship’s log. They went into the Stacks without shoes. Four pairs stand on deck. I have turned them so that they point to the land.'},
 {stage:'9-2',who:'NIM',t:'A shelf stood on the quay this morning. I said good morning to it. In the evening it stood one step closer.'},
 {stage:'9-3',who:'NIM',t:'It was so quiet today that I heard my moustache. I do not know how to write that sound.'},
 {stage:'9-4',who:'NIM',t:'I sealed the soup pot so that nobody eats from it. Then I was hungry. The seal is broken. I will find out who did it.'},
 {stage:'9-5',who:'NIM',t:'The phone rang at nine. Nobody spoke. I said: "The bowl is warm." I hope that it was the right number.'},
 {stage:'9-6',who:'NIM',t:'They have him. A boy came running with the news. I gave him all my coins. It was two coins.'},
 {stage:'9-7',who:'NIM',t:'Mr. Teo is a book now. He is on loan. I looked for the rules about books on ships. They must be kept dry. I can do that.'},
 {stage:'9-8',who:'NIM',t:'The captain sent six pages. I put them into the driest box that we have. I took my hats out of it. Hats are only hats.'},
 {stage:'9-9',who:'NIM',t:'All on board. I counted twice. All on board.'}]};
/* Teo is only a picture of light from his phone until the door of the vault is open */
(function(){for(const s of window.CH9.scenes)if(s.kind==='scene'&&/^sc_90[1-5]/.test(s.id))for(const l of s.lines)if(l.who==='TEO')l.phone=1})();
/* all chapters in one book */
(function(){var a=window.CH1,b=window.CH9,k;if(!a||a.with9)return;a.with9=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var T=window.HZAPP&&window.HZAPP.tips,q;if(!T){if(++n>600)clearInterval(t);return}clearInterval(t);for(q in b.tips)if(!T[q])T[q]=b.tips[q]},200)}})();
