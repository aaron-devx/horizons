/* The story of chapter 19, "The Great Shears", the fourth of world 4. Same format as ch1.js (all fields: help in ch1.js). Load it AFTER ch1.js to ch18.js: the last lines join it to window.CH1.
   Brisa must stop her sister, and then she must say that her sister is right. Each of them has held one half of the answer for ten years.
   New with a face: REIDUN (34, the left hand of the Loosed, daughter of Roald). ISAURA speaks without a mask (first seen in chapter 15). Only voices: BURNER (cutters with a painted mask) and GRIND (the Thin Wheel; it speaks in big letters until it is small).
   Paid back here: the glove under the throne (chapter 1), the hens, "I will stand" (chapter 18), the second chair at Roald's table, the sword that is a piece of a rudder (chapter 14).
   Planted here for later: nine days (chapter 20: nine hours), "Every isle has a rudder" (chapter 20), forty people who have no place to go (Reidun's quest), the two chairs at the door. */
window.CH19={version:1,chapter:'c19',title:'The Great Shears',
names:{REIDUN:'Reidun Stithe',BURNER:'A Loosed cutter',GRIND:'The Thin Wheel'},
scenes:[
/* ================================================================= 19-1 */
{id:'sc_1901a',kind:'scene',when:'before 19-1',place:'leftstair',bg:'stair19',light:'day',music:'tense',lines:[
 {who:'ILO',t:'Tonight she cuts the ring. It joins all five chains. It is on the second page.',face:'calm',side:'l'},
 {who:'TEO',t:'And the isles that fly too low?',face:'surprised',side:'l'},
 {who:'ILO',t:'They fall. She has a list. She calls them the low ones.',face:'sad',side:'l'},
 {who:'BRISA',t:'Which names are on it?',face:'calm',side:'l',cam:'close'},
 {who:'ILO',t:'No names, Captain. A number.',face:'sad',side:'l',wait:1.6},
 {who:'BRISA',t:'She named our hens. All twelve of them.',face:'sad',side:'l',cam:'close',wait:2.4},
 {who:'ROALD',t:'My girl is up there too. Reidun. She took my hammer with her.',face:'sad',side:'r',do:'enters'},
 {who:'OTTA',t:'Then take the other handle of this pot.',face:'calm',side:'l'},
 {who:'BRISA',t:'Otta. This is not a supper.',face:'angry',side:'l'},
 {who:'OTTA',t:'Not yet.',face:'calm',side:'l',cam:'close',wait:1.6},
 {who:'ANSELM',t:'There are two stairs. The right one is dry, and it has a railing.',face:'calm',side:'l'},
 {who:'BRISA',t:'We take the left one.',face:'calm',side:'l'},
 {who:'ANSELM',t:'May I ask why?',face:'surprised',side:'l'},
 {who:'BRISA',t:'I always do.',face:'calm',side:'l',cam:'close',wait:1.6},
 {who:'BRISA',t:'Teo. If I cannot do it...',face:'sad',side:'l',cam:'close',wait:1.8},
 {who:'TEO',t:'I carry the pot, Captain. That is all that I carry.',face:'calm',side:'l',cam:'close',wait:2.6}]},
{id:'b_19_1_came',kind:'bubble',when:'in 19-1 you came up the stairs',sec:3,lines:[
 {who:'BURNER',t:'Excuse me! This stair is closed. We are saving five isles.',face:'calm'}]},
{id:'b_19_1_more',kind:'bubble',when:'in 19-1 more cutters',sec:3,lines:[
 {who:'BURNER',t:'They have brought a pot. Did anybody tell them to bring a pot?',face:'surprised'}]},
{id:'b_19_1_ice',kind:'bubble',when:'in 19-1 ice from above',sec:2.8,lines:[
 {who:'ANSELM',t:'Look up! The ice cracks before it falls.',face:'surprised'}]},
{id:'b_19_1_wind',kind:'bubble',when:'in 19-1 the wind comes',sec:2.8,lines:[
 {who:'TEO',t:'Wind! Hold on to something that is not me!',face:'surprised'}]},
{id:'b_19_1_rail',kind:'bubble',when:'in 19-1 the wind at the railing',sec:2.8,lines:[
 {who:'ROALD',t:'Stay on the wall side. The railing is older than I am.',face:'calm'}]},
{id:'b_19_1_tips',kind:'bubble',when:'in 19-1 the pot tips',sec:2.6,lines:[
 {who:'ROALD',t:'It tips! That was four bowls.',face:'hurt'}]},
{id:'b_19_1_soup',kind:'bubble',when:'in 19-1 soup on the stair',sec:3,lines:[
 {who:'OTTA',t:'Soup on the step, and it is ice already. Mind your feet.',face:'angry'}]},
{id:'b_19_1_last',kind:'bubble',when:'in 19-1 the last hundred steps',sec:3,lines:[
 {who:'ROALD',t:'One hundred steps to go. My knees have started to pray.',face:'calm'}]},
{id:'b_19_1_up',kind:'bubble',when:'in 19-1 the pot is up',sec:3,lines:[
 {who:'OTTA',t:'The pot is up! Who has the spoons?',face:'happy'}]},
{id:'b_19_1_little',kind:'bubble',when:'in 19-1 a little soup is left',sec:3,lines:[
 {who:'OTTA',t:'A little soup is left. Then we cut the bread thicker.',face:'sad'}]},
{id:'b_19_1_quiet',kind:'bubble',when:'in 19-1 quiet',sec:3.4,lines:[
 {who:'BRISA',t:'A spoon on a hook, half way up. Somebody eats here when the wind drops.',face:'sad'}]},
{id:'b_19_1_lost',kind:'bubble',when:'in 19-1 lost',sec:3,lines:[
 {who:'OTTA',t:'Down again. The soup is still warm, and so are we.',face:'calm'}]},
{id:'sc_1901b',kind:'scene',when:'after 19-1',place:'leftstair',bg:'stair19',light:'gold',music:'calm',lines:[
 {who:'ROALD',t:'Four hundred steps. My knees counted every one of them.',face:'calm',side:'r'},
 {who:'TEO',t:'And it still steams. I want that written down somewhere.',face:'happy',side:'l'},
 {who:'BURNER',t:'Excuse me. We were told to stop you. Is that leek?',face:'surprised',side:'r',do:'enters'},
 {who:'OTTA',t:'Leek and barley. When did you last eat?',face:'calm',side:'l'},
 {who:'BURNER',t:'Which day is it?',face:'calm',side:'r'},
 {who:'OTTA',t:'Sit down. You can stop us afterwards.',face:'calm',side:'l',wait:1.4},
 {who:'ANSELM',t:'From here you can see all five chains. They look like people who lean back.',face:'sad',side:'l'},
 {who:'TEO',t:'And the small isle right at the end? The low one?',face:'calm',side:'l',cam:'close'},
 {who:'BRISA',t:'That is Hawser. The red roof is ours.',face:'sad',side:'l',cam:'close',wait:2.6}]},
/* ================================================================= 19-2 */
{id:'sc_1902a',kind:'scene',when:'before 19-2',place:'platefloor',bg:'plates19',light:'day',music:'tense',lines:[
 {who:'BURNER',t:'Stay there! That floor is not finished. It is not even started.',face:'angry',side:'r',do:'enters'},
 {who:'TEO',t:'It is a floor of iron plates. What is wrong with it?',face:'calm',side:'l'},
 {who:'BURNER',t:'Nothing holds it. Each time the great chain pulls, a few plates fall out.',face:'calm',side:'r'},
 {who:'OTTA',t:'Fall out to where?',face:'surprised',side:'l'},
 {who:'BURNER',t:'Nobody has come back to tell us.',face:'calm',side:'r',wait:1.6},
 {who:'ILO',t:'There are crosses on some of them. Blue chalk.',face:'surprised',side:'l'},
 {who:'BRISA',t:'...',face:'sad',side:'l',cam:'close',wait:2},
 {who:'BRISA',t:'Those hold. Stand on the crosses.',face:'calm',side:'l'},
 {who:'ILO',t:'How do you know?',face:'surprised',side:'l'},
 {who:'BRISA',t:'She stood on every one before she drew it. She did that with ice, when I was six.',face:'sad',side:'l',cam:'close',wait:2.8}]},
{id:'b_19_2_rings',kind:'bubble',when:'in 19-2 the floor rings',sec:3,lines:[
 {who:'ILO',t:'It rings! Once... twice... get off it!',face:'surprised'}]},
{id:'b_19_2_again',kind:'bubble',when:'in 19-2 the plates again',sec:2.6,lines:[
 {who:'OTTA',t:'There it goes again. Count to two and walk.',face:'angry'}]},
{id:'b_19_2_pulls',kind:'bubble',when:'in 19-2 the great chain pulls',sec:3,lines:[
 {who:'ANSELM',t:'The great chain pulls. Listen for the plates.',face:'surprised'}]},
{id:'b_19_2_net',kind:'bubble',when:'in 19-2 the net catches us',sec:3,lines:[
 {who:'TEO',t:'A net! They have hung nets under it. I love these people.',face:'hurt'}]},
{id:'b_19_2_netfoe',kind:'bubble',when:'in 19-2 the net has it',sec:2.6,lines:[
 {who:'OTTA',t:'It is in the net. It can think about that for a while.',face:'calm'}]},
{id:'b_19_2_goes',kind:'bubble',when:'in 19-2 the floor goes',sec:3,lines:[
 {who:'BRISA',t:'The whole floor goes! To the crosses, all of you!',face:'surprised'}]},
{id:'b_19_2_cross',kind:'bubble',when:'in 19-2 from cross to cross',sec:3,lines:[
 {who:'BRISA',t:'Chalk to chalk. Do not stop between them.',face:'calm'}]},
{id:'b_19_2_nocross',kind:'bubble',when:'in 19-2 no cross here',sec:2.6,lines:[
 {who:'BRISA',t:'No cross here! Move!',face:'angry'}]},
{id:'b_19_2_throws',kind:'bubble',when:'in 19-2 a net throws us on',sec:3,lines:[
 {who:'TEO',t:'It throws us back up. Like laundry.',face:'surprised'}]},
{id:'b_19_2_ladder',kind:'bubble',when:'in 19-2 the ladder',sec:3,lines:[
 {who:'ANSELM',t:'The ladder. I have never liked a ladder so much.',face:'happy'}]},
{id:'b_19_2_quiet',kind:'bubble',when:'in 19-2 quiet',sec:3.4,lines:[
 {who:'BRISA',t:'The chalk is worn down to the size of a tooth. She drew a lot of crosses.',face:'sad'}]},
{id:'b_19_2_lost',kind:'bubble',when:'in 19-2 lost',sec:3,lines:[
 {who:'BRISA',t:'Ring once, ring twice, then it falls. And the crosses hold.',face:'calm'}]},
{id:'sc_1902b',kind:'scene',when:'after 19-2',place:'platefloor',bg:'plates19',light:'gold',music:'sad',lines:[
 {who:'TEO',t:'Never again. I will walk around the next floor.',face:'hurt',side:'l'},
 {who:'ANSELM',t:'The crosses go all the way to the ladder. And they are as far apart as...',face:'calm',side:'l'},
 {who:'ANSELM',t:'As one of your steps, Captain. Not one of hers.',face:'surprised',side:'l',cam:'close',wait:2},
 {who:'BRISA',t:'...',face:'surprised',side:'l',cam:'close',wait:2.2},
 {who:'BRISA',t:'She knew that we would come.',face:'sad',side:'l',cam:'close',wait:2},
 {who:'OTTA',t:'She hoped it, love. That is a different thing.',face:'calm',side:'l',cam:'close',wait:2.6}]},
/* ================================================================= 19-3 */
{id:'sc_1903a',kind:'scene',when:'before 19-3',place:'grindhall',bg:'wheel19',light:'dark',music:'tense',lines:[
 {who:'GRIND',t:'STOP! WHO HAS SHARPENED THIS SWORD?',face:'angry',side:'r',cam:'place',snd:'wheel_thin'},
 {who:'BRISA',t:'I have.',face:'surprised',side:'l'},
 {who:'GRIND',t:'WITH WHAT? A STAIRCASE?',face:'angry',side:'r',cam:'place',wait:1.6},
 {who:'TEO',t:'I can see the lamp through it.',face:'surprised',side:'l',cam:'close'},
 {who:'GRIND',t:'I HAVE MADE TEN THOUSAND EDGES. I KNOW ALL OF THEM BY NAME.',face:'proud',side:'r',cam:'place'},
 {who:'OTTA',t:'And each of them took a slice of you.',face:'sad',side:'l'},
 {who:'GRIND',t:'THAT IS THE WORK.',face:'calm',side:'r',cam:'place',wait:1.6},
 {who:'GRIND',t:'TONIGHT THE GREAT BLADES COME. ONE LAST TIME. THEN EVERYTHING IS SHARP.',face:'happy',side:'r',cam:'place'},
 {who:'ILO',t:'And what will you do then?',face:'sad',side:'l'},
 {who:'GRIND',t:'THEN... HOLD STILL, PLEASE. YOUR LEFT SIDE IS A DISGRACE.',face:'surprised',side:'r',cam:'place',wait:2}]},
{id:'b_19_3_sparks',kind:'bubble',when:'in 19-3 sparks everywhere',sec:3,lines:[
 {who:'ANSELM',t:'Sparks! Turn the front to them. They jump off.',face:'surprised'}]},
{id:'b_19_3_corrects',kind:'bubble',when:'in 19-3 it corrects your sword',sec:3,lines:[
 {who:'GRIND',t:'ALLOW ME. THERE. NOW IT CUTS.',face:'calm'}]},
{id:'b_19_3_thin',kind:'bubble',when:'in 19-3 it turns its thin side',sec:3,lines:[
 {who:'TEO',t:'Where did it go? Oh. It has turned its thin side to us!',face:'surprised'}]},
{id:'b_19_3_drinks0',kind:'bubble',when:'in 19-3 it must drink',sec:3,lines:[
 {who:'OTTA',t:'It glows. It must drink. Kick a tub over when it comes!',face:'calm'}]},
{id:'b_19_3_drinks',kind:'bubble',when:'in 19-3 it drinks',sec:2.6,lines:[
 {who:'GRIND',t:'ONE MOMENT. I AM A LITTLE WARM.',face:'calm'}]},
{id:'b_19_3_water',kind:'bubble',when:'in 19-3 water on the floor',sec:2.8,lines:[
 {who:'TEO',t:'Water on this floor is ice. Come on, wheel. Come to me!',face:'happy'}]},
{id:'b_19_3_two',kind:'bubble',when:'in 19-3 two tubs are over',sec:2.8,lines:[
 {who:'ILO',t:'Two tubs! The whole middle of the hall is ice.',face:'happy'}]},
{id:'b_19_3_another',kind:'bubble',when:'in 19-3 another tub',sec:2.4,lines:[
 {who:'OTTA',t:'One more tub. My boots are wet anyway.',face:'calm'}]},
{id:'b_19_3_falls',kind:'bubble',when:'in 19-3 it slides and falls',sec:3,lines:[
 {who:'BRISA',t:'It lies down! Now, all of you!',face:'happy'}]},
{id:'b_19_3_icea',kind:'bubble',when:'in 19-3 it lies on the ice again',sec:2.6,lines:[
 {who:'TEO',t:'Down again! It never looks at the floor.',face:'happy'}]},
{id:'b_19_3_nodrink',kind:'bubble',when:'in 19-3 it does not drink any more',sec:3,lines:[
 {who:'GRIND',t:'NO TIME TO DRINK! THERE IS STILL SO MUCH TO SHARPEN!',face:'happy'}]},
{id:'b_19_3_small',kind:'bubble',when:'in 19-3 small as a plate',sec:3,lines:[
 {who:'OTTA',t:'Look at it. Not bigger than a plate.',face:'sad'}]},
{id:'b_19_3_quiet',kind:'bubble',when:'in 19-3 quiet',sec:3.4,lines:[
 {who:'ILO',t:'A list on the wall. Ten thousand names of knives. The last line is empty.',face:'sad'}]},
{id:'b_19_3_lost',kind:'bubble',when:'in 19-3 lost',sec:3,lines:[
 {who:'OTTA',t:'Wait until it glows. A thirsty wheel runs straight over the ice.',face:'calm'}]},
{id:'sc_1903b',kind:'scene',when:'after 19-3',place:'grindhall',bg:'wheel19',light:'gold',music:'calm',lines:[
 {who:'GRIND',t:'Is everything sharp?',face:'calm',side:'r',cam:'place',wait:2},
 {who:'BRISA',t:'Everything. You can stop now.',face:'calm',side:'l',cam:'close'},
 {who:'GRIND',t:'Oh. Good. I was getting a little thin.',face:'happy',side:'r',cam:'place',wait:2.4},
 {who:'OTTA',t:'Kitchen work. Twice a week. Sundays off.',face:'calm',side:'l'},
 {who:'GRIND',t:'Bread knives?',face:'surprised',side:'r',cam:'place'},
 {who:'OTTA',t:'Bread knives, and one pair of scissors. And a shelf in the sun.',face:'calm',side:'l'},
 {who:'GRIND',t:'I will have to see the scissors first.',face:'proud',side:'r',cam:'place',wait:2},
 {who:'TEO',t:'It gets Sundays off? I never got Sundays off.',face:'surprised',side:'l',wait:1.6}]},
/* ================================================================= 19-4 */
{id:'sc_1904a',kind:'scene',when:'before 19-4',place:'platefloor',bg:'scale19',light:'day',music:'calm',lines:[
 {who:'ILO',t:'The bridge is up, and nobody is here to let it down.',face:'calm',side:'l'},
 {who:'ANSELM',t:'It hangs on that scale. Put enough on the scale, and it comes down.',face:'calm',side:'l'},
 {who:'TEO',t:'How much is enough?',face:'calm',side:'l'},
 {who:'GAUGE',t:'Two tubs! Two tubs is plenty! Off you go!',face:'happy',side:'r',cam:'place',wait:1.4},
 {who:'BRISA',t:'That gauge smiles too much.',face:'calm',side:'l'},
 {who:'OTTA',t:'Ida says: never trust a number that smiles.',face:'calm',side:'l'},
 {who:'TEO',t:'Then we put three on it. And we look at the bridge, not at the needle.',face:'calm',side:'l'},
 {who:'BRISA',t:'You heard the engineer.',face:'happy',side:'l',wait:1.4}]},
{id:'b_19_4_rails',kind:'bubble',when:'in 19-4 tubs on rails',sec:3,lines:[
 {who:'TUB',t:'CLEAR THE RAILS! I HAVE ROOM FOR ONE MORE!',face:'happy'}]},
{id:'b_19_4_scale',kind:'bubble',when:'in 19-4 an empty scale',sec:3,lines:[
 {who:'ANSELM',t:'An empty scale as big as a stage. It waits for somebody heavy.',face:'calm'}]},
{id:'b_19_4_push',kind:'bubble',when:'in 19-4 push it on the scale',sec:3,lines:[
 {who:'TEO',t:'It has tipped over. Tap it, and we push!',face:'calm'}]},
{id:'b_19_4_one',kind:'bubble',when:'in 19-4 one tub on the scale',sec:2.6,lines:[
 {who:'ROALD',t:'One. She creaks, but she holds.',face:'calm'}]},
{id:'b_19_4_two',kind:'bubble',when:'in 19-4 two tubs on the scale',sec:3,lines:[
 {who:'GAUGE',t:'DOWN! IT IS DOWN! WALK, WALK, WALK!',face:'happy'}]},
{id:'b_19_4_three',kind:'bubble',when:'in 19-4 three tubs on the scale',sec:2.8,lines:[
 {who:'TEO',t:'Three! Now look at the bridge.',face:'happy'}]},
{id:'b_19_4_down',kind:'bubble',when:'in 19-4 the bridge is down',sec:3,lines:[
 {who:'BRISA',t:'It is down. That was a real noise.',face:'happy'}]},
{id:'b_19_4_none',kind:'bubble',when:'in 19-4 there is no bridge',sec:3,lines:[
 {who:'TEO',t:'There is no bridge! There is only a gauge with a big smile!',face:'hurt'}]},
{id:'b_19_4_still',kind:'bubble',when:'in 19-4 the bridge is still up',sec:3,lines:[
 {who:'ILO',t:'The bridge is still up. The needle lies.',face:'angry'}]},
{id:'b_19_4_over',kind:'bubble',when:'in 19-4 over the bridge',sec:2.8,lines:[
 {who:'ANSELM',t:'Over it, one after the other. It still hums.',face:'calm'}]},
{id:'b_19_4_quiet',kind:'bubble',when:'in 19-4 quiet',sec:3.4,lines:[
 {who:'ROALD',t:'A weight with a ribbon on it. We gave these to children on pay day.',face:'sad'}]},
{id:'b_19_4_lost',kind:'bubble',when:'in 19-4 lost',sec:3,lines:[
 {who:'TEO',t:'Three tubs. Two is only what the gauge wants.',face:'calm'}]},
{id:'sc_1904b',kind:'scene',when:'after 19-4',place:'platefloor',bg:'scale19',light:'gold',music:'sad',lines:[
 {who:'TEO',t:'I have a new rule. I do not argue with a needle. I look at the bridge.',face:'proud',side:'l'},
 {who:'BRISA',t:'She built it like this.',face:'calm',side:'l'},
 {who:'ANSELM',t:'Who did?',face:'calm',side:'l'},
 {who:'BRISA',t:'My sister. Nobody can cross it by mistake. She wants us late, not in the air.',face:'sad',side:'l',cam:'close',wait:2.4},
 {who:'ANSELM',t:'She makes a very careful villain.',face:'calm',side:'l'},
 {who:'BRISA',t:'She is not a...',face:'angry',side:'l',cam:'close',wait:1.4},
 {who:'BRISA',t:'Keep walking.',face:'sad',side:'l',cam:'close',wait:2}]},
/* ================================================================= 19-5 */
{id:'sc_1905a',kind:'scene',when:'before 19-5',place:'workroom',bg:'work19',light:'gold',music:'sad',lines:[
 {who:'BRISA',t:'This is her room.',face:'sad',side:'l',cam:'close',wait:2},
 {who:'TEO',t:'There is no bed in it.',face:'surprised',side:'l'},
 {who:'ILO',t:'And no paper. Every sum is scratched in tin.',face:'calm',side:'l'},
 {who:'BRISA',t:'You can strike out a line on paper. They did that to her. Nobody strikes out tin.',face:'calm',side:'l',cam:'close',wait:2.6},
 {who:'HOB',t:'SHUT THAT DOOR! SHE HAS ONLY JUST PUT THEM IN ORDER!',face:'angry',side:'r',cam:'place'},
 {who:'TEO',t:'Which door?',face:'surprised',side:'l',snd:'wind_blows19',wait:1.8},
 {who:'ILO',t:'Those were ten years of sums. Now they are all over the sky!',face:'surprised',side:'l'},
 {who:'BRISA',t:'Fourteen plates. Get them. All of them. I want to see if she is wrong.',face:'angry',side:'l'}]},
{id:'b_19_5_room',kind:'bubble',when:'in 19-5 her workroom',sec:3,lines:[
 {who:'BRISA',t:'It smells of chalk and cold tea. It always did.',face:'sad'}]},
{id:'b_19_5_tin',kind:'bubble',when:'in 19-5 numbers in tin',sec:3,lines:[
 {who:'ILO',t:'Take the tin plates! Each of them has one part of the sum.',face:'calm'}]},
{id:'b_19_5_seven',kind:'bubble',when:'in 19-5 seven plates',sec:2.8,lines:[
 {who:'ILO',t:'Seven. That is half of it.',face:'happy'}]},
{id:'b_19_5_all',kind:'bubble',when:'in 19-5 all fourteen',sec:3,lines:[
 {who:'ILO',t:'Fourteen! All of them. In my coat, quickly.',face:'happy'}]},
{id:'b_19_5_wind',kind:'bubble',when:'in 19-5 the wind takes the plates',sec:3,lines:[
 {who:'TEO',t:'The wind takes them! After them!',face:'surprised'}]},
{id:'b_19_5_windgone',kind:'bubble',when:'in 19-5 the wind is gone',sec:2.6,lines:[
 {who:'ANSELM',t:'Now it is still. They lie where they fell.',face:'calm'}]},
{id:'b_19_5_isle',kind:'bubble',when:'in 19-5 a small isle',sec:3,lines:[
 {who:'ANSELM',t:'The small isles swing on their wires. Walk when they are gone.',face:'surprised'}]},
{id:'b_19_5_low',kind:'bubble',when:'in 19-5 the lowest isle',sec:3.2,lines:[
 {who:'TEO',t:'The lowest one has a red roof. Somebody has glued it, twice.',face:'sad'}]},
{id:'b_19_5_sums',kind:'bubble',when:'in 19-5 the sums are complete',sec:3,lines:[
 {who:'ILO',t:'The sums are complete. Not one line is missing.',face:'calm'}]},
{id:'b_19_5_some',kind:'bubble',when:'in 19-5 some plates are missing',sec:3,lines:[
 {who:'ILO',t:'Some plates are missing. The wind has them now.',face:'sad'}]},
{id:'b_19_5_quiet',kind:'bubble',when:'in 19-5 quiet',sec:3.6,lines:[
 {who:'BRISA',t:'A jar of glue and a very small ladder. She repairs our roof up here.',face:'sad'}]},
{id:'b_19_5_lost',kind:'bubble',when:'in 19-5 lost',sec:3,lines:[
 {who:'ILO',t:'The plates wait for us. The wind only plays with them.',face:'calm'}]},
{id:'sc_1905b',kind:'scene',when:'after 19-5',place:'workroom',bg:'work19',light:'night',music:'sad',lines:[
 {who:'BRISA',t:'I cannot find it.',face:'calm',side:'l',cam:'close'},
 {who:'TEO',t:'Find what?',face:'calm',side:'l'},
 {who:'BRISA',t:'The mistake.',face:'sad',side:'l',cam:'close',wait:2},
 {who:'ILO',t:'There is one plate without a sum. Only a number is on it.',face:'calm',side:'l'},
 {who:'TEO',t:'What does it count?',face:'calm',side:'l'},
 {who:'ILO',t:'The people on the low isles.',face:'sad',side:'l',cam:'close',wait:2.4},
 {who:'BRISA',t:'Why is it scratched so often?',face:'calm',side:'l'},
 {who:'ILO',t:'She makes it one bigger when a child is born.',face:'sad',side:'l',cam:'close',wait:3},
 {who:'OTTA',t:'She writes down the babies. And then she goes and sharpens a blade.',face:'sad',side:'l',cam:'close',wait:2.2},
 {who:'BRISA',t:'Keep them warm, Ilo. We take them up to her.',face:'calm',side:'l',wait:2}]},
/* ================================================================= 19-6 */
{id:'sc_1906a',kind:'scene',when:'before 19-6',place:'workroom',bg:'door19',light:'night',music:'calm',lines:[
 {who:'REIDUN',t:'I have swept the step for you. It was icy.',face:'calm',side:'r',do:'enters',wait:1.6},
 {who:'BRISA',t:'Thank you.',face:'surprised',side:'l'},
 {who:'REIDUN',t:'Nobody goes in.',face:'calm',side:'r',cam:'close',wait:1.6},
 {who:'BRISA',t:'I only want to talk to her.',face:'calm',side:'l'},
 {who:'REIDUN',t:'She has not slept for three days. She adds. When she stops, she cuts. Then you can talk.',face:'calm',side:'r'},
 {who:'OTTA',t:'Then there is not much left to talk about, love.',face:'sad',side:'l'},
 {who:'REIDUN',t:'Get your breath back first. It is a long stair.',face:'calm',side:'r',cam:'close',wait:2},
 {who:'REIDUN',t:'Now?',face:'calm',side:'r',wait:1.4},
 {who:'BRISA',t:'Now.',face:'calm',side:'l'},
 {who:'REIDUN',t:'She found me in the snow. She counted me in, and she said: one. So I keep the door.',face:'proud',side:'r',cam:'close',wait:2.6}]},
{id:'b_19_6_four',kind:'bubble',when:'in 19-6 four on the landing',sec:3,lines:[
 {who:'BURNER',t:'Sorry. There are four of us, and it is a small landing. Sorry.',face:'calm'}]},
{id:'b_19_6_nobody',kind:'bubble',when:'in 19-6 nobody goes in',sec:2.8,lines:[
 {who:'REIDUN',t:'Nobody goes in. I say it only once.',face:'calm'}]},
{id:'b_19_6_wedge',kind:'bubble',when:'in 19-6 a steel wedge',sec:3,lines:[
 {who:'ANSELM',t:'She sets a wedge into the floor. Watch where they stand.',face:'calm'}]},
{id:'b_19_6_drives',kind:'bubble',when:'in 19-6 she drives it in',sec:3,lines:[
 {who:'TEO',t:'The crack runs from wedge to wedge! Get out from between them!',face:'surprised'}]},
{id:'b_19_6_empty',kind:'bubble',when:'in 19-6 her belt is empty',sec:3,lines:[
 {who:'OTTA',t:'Her belt is empty! She has to collect them. Now!',face:'happy'}]},
{id:'b_19_6_empty2',kind:'bubble',when:'in 19-6 her belt is empty again',sec:2.6,lines:[
 {who:'BRISA',t:'Empty again. She is slower when she bends down.',face:'calm'}]},
{id:'b_19_6_spoon',kind:'bubble',when:'in 19-6 a spoon against a pot',sec:3,lines:[
 {who:'ROALD',t:'Three taps. That is how I called her in for supper.',face:'calm'}]},
{id:'b_19_6_hears',kind:'bubble',when:'in 19-6 she hears the spoon',sec:3,lines:[
 {who:'REIDUN',t:'...I know that spoon.',face:'surprised'}]},
{id:'b_19_6_six',kind:'bubble',when:'in 19-6 all six at once',sec:2.8,lines:[
 {who:'REIDUN',t:'ALL SIX! Get off my step!',face:'angry'}]},
{id:'b_19_6_open',kind:'bubble',when:'in 19-6 the door was open',sec:3,lines:[
 {who:'ANSELM',t:'The door. It moves in the wind. It was never locked.',face:'surprised'}]},
{id:'b_19_6_quiet',kind:'bubble',when:'in 19-6 quiet',sec:3.4,lines:[
 {who:'TEO',t:'Two chairs at the door. She sits on neither of them.',face:'sad'}]},
{id:'b_19_6_lost',kind:'bubble',when:'in 19-6 lost',sec:3,lines:[
 {who:'OTTA',t:'Look where her wedges stand. Then stand somewhere else.',face:'calm'}]},
{id:'sc_1906b',kind:'scene',when:'after 19-6',place:'workroom',bg:'door19',light:'night',music:'sad',lines:[
 {who:'REIDUN',t:'Is that my father? With a pot?',face:'surprised',side:'r',cam:'close',wait:2.2},
 {who:'ROALD',t:'Four hundred steps, and no spill. Almost no spill. Is that my hammer?',face:'calm',side:'l',do:'enters'},
 {who:'REIDUN',t:'It has a new handle.',face:'calm',side:'r',wait:1.8},
 {who:'ROALD',t:'I made it when you were fifteen. The old one was too thick for your hands.',face:'sad',side:'l',cam:'close',wait:3},
 {who:'REIDUN',t:'...',face:'hurt',side:'r',cam:'close',wait:2.8},
 {who:'REIDUN',t:'Do you want it back?',face:'sad',side:'r',cam:'close',wait:1.8},
 {who:'ROALD',t:'No. You hold it better.',face:'proud',side:'l',cam:'close',wait:3},
 {who:'BRISA',t:'How is she?',face:'calm',side:'l'},
 {who:'REIDUN',t:'She counts us every night. Nobody ever counted us before.',face:'calm',side:'r'},
 {who:'BRISA',t:'I looked for her. One whole year, in every net.',face:'sad',side:'l',cam:'close',wait:1.8},
 {who:'REIDUN',t:'She knows. She took your notice from the harbour wall. It is in her coat.',face:'calm',side:'r',cam:'close',wait:3},
 {who:'BRISA',t:'...',face:'hurt',side:'l',cam:'close',wait:2.6},
 {who:'REIDUN',t:'She said that you would take the left stair.',face:'calm',side:'r'},
 {who:'BRISA',t:'Is the door locked?',face:'calm',side:'l'},
 {who:'REIDUN',t:'It never was. She says that was the wind.',face:'calm',side:'r',cam:'close',wait:2.4}]},
/* ================================================================= 19-7 */
{id:'sc_1907a',kind:'scene',when:'before 19-7',place:'reinhall',bg:'reins19',light:'dark',music:'tense',lines:[
 {who:'TEO',t:'Eight chains, straight up through the roof. Like the reins of a very big horse.',face:'surprised',side:'l'},
 {who:'ANSELM',t:'And the horse is made of two blades.',face:'calm',side:'l'},
 {who:'REIDUN',t:'Four of the chains are rusty. She wanted to change them tomorrow.',face:'calm',side:'r',do:'enters'},
 {who:'OTTA',t:'Tomorrow. I like it that she used that word.',face:'calm',side:'l',cam:'close',wait:2},
 {who:'REIDUN',t:'When a blade moves, this whole floor leans. Hold on to a chain, and do not be proud.',face:'calm',side:'r'},
 {who:'TEO',t:'I have never been proud.',face:'calm',side:'l',wait:1.4},
 {who:'BRISA',t:'We break the four rusty ones. Then the blades are slower, and I have time to think.',face:'calm',side:'l'}]},
{id:'b_19_7_eight',kind:'bubble',when:'in 19-7 eight chains',sec:3,lines:[
 {who:'REIDUN',t:'The rusty ones, with the red. The bright ones only hold you.',face:'calm'}]},
{id:'b_19_7_moves',kind:'bubble',when:'in 19-7 a blade moves above us',sec:3,lines:[
 {who:'ANSELM',t:'Something as long as a ship moves above us.',face:'surprised'}]},
{id:'b_19_7_leans',kind:'bubble',when:'in 19-7 the floor leans',sec:3,lines:[
 {who:'TEO',t:'It leans! It leans! I said that it leans!',face:'surprised'}]},
{id:'b_19_7_hold',kind:'bubble',when:'in 19-7 hold on to the chain',sec:2.6,lines:[
 {who:'BRISA',t:'Hold on! Three breaths, then it is over.',face:'calm'}]},
{id:'b_19_7_one',kind:'bubble',when:'in 19-7 one rein',sec:2.6,lines:[
 {who:'OTTA',t:'One. That was a loud goodbye.',face:'calm'}]},
{id:'b_19_7_two',kind:'bubble',when:'in 19-7 two reins',sec:2.6,lines:[
 {who:'BRISA',t:'Two. Half of them.',face:'calm'}]},
{id:'b_19_7_four',kind:'bubble',when:'in 19-7 four more reins',sec:3,lines:[
 {who:'REIDUN',t:'The next four hang in front. Two of them are bad.',face:'calm'}]},
{id:'b_19_7_three',kind:'bubble',when:'in 19-7 three reins',sec:2.6,lines:[
 {who:'TEO',t:'Three! And I still have all my fingers.',face:'happy'}]},
{id:'b_19_7_last',kind:'bubble',when:'in 19-7 four reins',sec:3,lines:[
 {who:'ANSELM',t:'Four. The blades hang crooked now.',face:'happy'}]},
{id:'b_19_7_quiet',kind:'bubble',when:'in 19-7 quiet',sec:3.4,lines:[
 {who:'BRISA',t:'There is oil on the good ones. She looks after things that hold.',face:'sad'}]},
{id:'b_19_7_lost',kind:'bubble',when:'in 19-7 lost',sec:3,lines:[
 {who:'REIDUN',t:'Stand at a chain before the floor leans. Everybody slides the first time.',face:'calm'}]},
{id:'sc_1907b',kind:'scene',when:'after 19-7',place:'reinhall',bg:'reins19',light:'dark',music:'tense',lines:[
 {who:'ILO',t:'Four are down. The other four hold.',face:'calm',side:'l'},
 {who:'ANSELM',t:'Listen. That is one long note. It comes from above.',face:'surprised',side:'l',cam:'close',snd:'blade_lifts',wait:2.4},
 {who:'BRISA',t:'She tries them out.',face:'calm',side:'l'},
 {who:'REIDUN',t:'She does that every evening. She always stops just before the end.',face:'calm',side:'r',cam:'close'},
 {who:'BRISA',t:'How long before the end?',face:'calm',side:'l'},
 {who:'REIDUN',t:'One hand wide.',face:'calm',side:'r',cam:'close',wait:2.6},
 {who:'OTTA',t:'Then one hand is what we have.',face:'calm',side:'l',wait:2}]},
/* ================================================================= 19-8 */
{id:'sc_1908a',kind:'scene',when:'before 19-8',place:'loosedbeds',bg:'beds19',light:'night',music:'sad',lines:[
 {who:'REIDUN',t:'They sleep in there. Forty of them, after three days. Please.',face:'sad',side:'r',do:'enters'},
 {who:'TEO',t:'We are as quiet as soup.',face:'calm',side:'l'},
 {who:'OTTA',t:'Soup is not quiet.',face:'calm',side:'l',wait:1.2},
 {who:'REIDUN',t:'Switch your Auto skills off, and walk around the beds. Not between them.',face:'calm',side:'r'},
 {who:'ILO',t:'Captain. This bed at the wall is empty.',face:'calm',side:'l'},
 {who:'BRISA',t:'There are notches in the wall.',face:'calm',side:'l',cam:'close',wait:1.8},
 {who:'ILO',t:'Ten of them, with numbers. Eighteen, nineteen, twenty...',face:'calm',side:'l'},
 {who:'TEO',t:'Up to twenty-seven. What did she count?',face:'calm',side:'l',wait:1.6},
 {who:'BRISA',t:'...',face:'hurt',side:'l',cam:'close',wait:2.8},
 {who:'BRISA',t:'My birthdays.',face:'sad',side:'l',cam:'close',wait:3.4}]},
{id:'b_19_8_sleep',kind:'bubble',when:'in 19-8 they sleep here',sec:3,lines:[
 {who:'OTTA',t:'Look at them. Boots on, all of them.',face:'sad'}]},
{id:'b_19_8_quiet1',kind:'bubble',when:'in 19-8 quiet now',sec:2.8,lines:[
 {who:'REIDUN',t:'Two of them turn in their sleep. Wait a little.',face:'calm'}]},
{id:'b_19_8_near',kind:'bubble',when:'in 19-8 not so near',sec:2.6,lines:[
 {who:'ILO',t:'Not so near! That one moves already.',face:'surprised'}]},
{id:'b_19_8_wakes',kind:'bubble',when:'in 19-8 somebody wakes up',sec:3,lines:[
 {who:'BURNER',t:'WHO IS THERE? IS IT TIME?',face:'angry'}]},
{id:'b_19_8_more',kind:'bubble',when:'in 19-8 one more is awake',sec:2.6,lines:[
 {who:'TEO',t:'Another one! I only breathed!',face:'hurt'}]},
{id:'b_19_8_lastb',kind:'bubble',when:'in 19-8 the last beds',sec:3,lines:[
 {who:'REIDUN',t:'The last beds. They sleep lightly here. It is near the stair.',face:'calm'}]},
{id:'b_19_8_stair',kind:'bubble',when:'in 19-8 the last stair',sec:2.8,lines:[
 {who:'BRISA',t:'There is the stair. Slowly.',face:'calm'}]},
{id:'b_19_8_nobody',kind:'bubble',when:'in 19-8 nobody woke up',sec:3,lines:[
 {who:'ANSELM',t:'Nobody woke up. I have played to rooms like that.',face:'happy'}]},
{id:'b_19_8_quiet',kind:'bubble',when:'in 19-8 quiet',sec:3.6,lines:[
 {who:'BRISA',t:'A drawing of a hen, with a name under it. That is my drawing.',face:'sad'}]},
{id:'b_19_8_lost',kind:'bubble',when:'in 19-8 lost',sec:3,lines:[
 {who:'OTTA',t:'They are only tired. Go around them, a wide way.',face:'calm'}]},
{id:'sc_1908b',kind:'scene',when:'after 19-8',place:'loosedbeds',bg:'beds19',light:'night',music:'sad',lines:[
 {who:'TEO',t:'I held my breath for two hundred steps. I would like to have it back.',face:'hurt',side:'l'},
 {who:'OTTA',t:'What is that under your arm?',face:'calm',side:'l'},
 {who:'BRISA',t:'A blanket. A thin blue one. It was ours.',face:'sad',side:'l',cam:'close',wait:2},
 {who:'OTTA',t:'It is very short.',face:'sad',side:'l'},
 {who:'BRISA',t:'We were very short.',face:'calm',side:'l',cam:'close',wait:3},
 {who:'REIDUN',t:'One more stair. I stay here and count them.',face:'calm',side:'r'},
 {who:'BRISA',t:'Thank you. For the step.',face:'calm',side:'l'},
 {who:'REIDUN',t:'Captain. She likes it when somebody checks.',face:'calm',side:'r',cam:'close',wait:2.6}]},
/* ================================================================= 19-9 */
{id:'sc_1909a',kind:'scene',when:'before 19-9',place:'sheartop',bg:'top19',light:'night',music:'tense',lines:[
 {who:'ISAURA',t:'You took the left stair.',face:'calm',side:'r',do:'enters',cam:'close',wait:2.6},
 {who:'BRISA',t:'You drew a cross on every plate that holds.',face:'calm',side:'l',cam:'close',wait:2},
 {who:'ISAURA',t:'Somebody could have been hurt.',face:'calm',side:'r',wait:2},
 {who:'ISAURA',t:'Go home, Bri. I do not want to be right about you.',face:'sad',side:'r',cam:'close',wait:2.6},
 {who:'BRISA',t:'Home is the low one. With the red roof.',face:'angry',side:'l',cam:'close',wait:2},
 {who:'ISAURA',t:'I know which one it is. I have the number.',face:'hurt',side:'r',cam:'close',wait:2},
 {who:'BRISA',t:'Then say it.',face:'angry',side:'l',cam:'close',wait:1.6},
 {who:'ISAURA',t:'...',face:'hurt',side:'r',cam:'close',wait:2.8},
 {who:'ISAURA',t:'The chains feed the storm. If I do not cut, all five fall.',face:'calm',side:'r'},
 {who:'BRISA',t:'And if you cut, some of them fall tonight.',face:'angry',side:'l'},
 {who:'ISAURA',t:'Yes.',face:'sad',side:'r',cam:'close',wait:2.4},
 {who:'ISAURA',t:'I draw a line before every cut. Please do not stand on it.',face:'calm',side:'r'},
 {who:'TEO',t:'She is still careful with us.',face:'sad',side:'l',cam:'close',wait:2.4}]},
{id:'b_19_9_stair',kind:'bubble',when:'in 19-9 you took the left stair',sec:2.8,lines:[
 {who:'ISAURA',t:'You still lead with the left foot.',face:'calm'}]},
{id:'b_19_9_line',kind:'bubble',when:'in 19-9 a line of chalk',sec:3,lines:[
 {who:'TEO',t:'She draws a line. Off it, everybody!',face:'surprised'}]},
{id:'b_19_9_nobody',kind:'bubble',when:'in 19-9 nobody should stand there',sec:3,lines:[
 {who:'ISAURA',t:'Off the line, Bri!',face:'angry'}]},
{id:'b_19_9_again',kind:'bubble',when:'in 19-9 on the line again',sec:2.6,lines:[
 {who:'ISAURA',t:'Off the line! I told you that when you were five!',face:'hurt'}]},
{id:'b_19_9_herside',kind:'bubble',when:'in 19-9 on her side',sec:3,lines:[
 {who:'BRISA',t:'On her side of the blade we can reach her.',face:'calm'}]},
{id:'b_19_9_farside',kind:'bubble',when:'in 19-9 on the far side',sec:3,lines:[
 {who:'ANSELM',t:'On this side the blade keeps her away. Good for tired people.',face:'calm'}]},
{id:'b_19_9_rest',kind:'bubble',when:'in 19-9 rest behind the blade',sec:2.8,lines:[
 {who:'OTTA',t:'Behind the blade! Sit, eat, breathe.',face:'calm'}]},
{id:'b_19_9_wall',kind:'bubble',when:'in 19-9 the blade is a wall',sec:2.8,lines:[
 {who:'ILO',t:'It stands like a wall. She has to go around it.',face:'calm'}]},
{id:'b_19_9_two',kind:'bubble',when:'in 19-9 two cuts the same',sec:3,lines:[
 {who:'ILO',t:'Two cuts, both the same. She measures twice!',face:'surprised'}]},
{id:'b_19_9_both',kind:'bubble',when:'in 19-9 both cuts stopped',sec:2.8,lines:[
 {who:'ISAURA',t:'Both of them? Who taught you that?',face:'surprised'}]},
{id:'b_19_9_plates',kind:'bubble',when:'in 19-9 fourteen plates',sec:3,lines:[
 {who:'ILO',t:'Her tin plates fly! Turn the front to them and read!',face:'surprised'}]},
{id:'b_19_9_reads',kind:'bubble',when:'in 19-9 the bow reads the numbers',sec:2.8,lines:[
 {who:'BRISA',t:'I read them. All of them.',face:'calm'}]},
{id:'b_19_9_show',kind:'bubble',when:'in 19-9 show me the mistake',sec:3.4,lines:[
 {who:'ISAURA',t:'I have checked it nine hundred times. Show me the mistake. Please.',face:'angry'}]},
{id:'b_19_9_lines2',kind:'bubble',when:'in 19-9 two lines of chalk',sec:2.8,lines:[
 {who:'TEO',t:'Two lines at once! Find the gap!',face:'surprised'}]},
{id:'b_19_9_chain',kind:'bubble',when:'in 19-9 she lets a chain go',sec:2.8,lines:[
 {who:'ANSELM',t:'She lets a chain go. Turn to it!',face:'surprised'}]},
{id:'b_19_9_high',kind:'bubble',when:'in 19-9 go to the high side',sec:3,lines:[
 {who:'BRISA',t:'The floor leans. To the high side!',face:'calm'}]},
{id:'b_19_9_nostop',kind:'bubble',when:'in 19-9 it does not stop',sec:3.4,lines:[
 {who:'ISAURA',t:'It does not stop. Brisa, get out from under it!',face:'hurt'}]},
{id:'b_19_9_nobodyd',kind:'bubble',when:'in 19-9 nobody draws the line now',sec:3,lines:[
 {who:'ILO',t:'Nobody draws the line now. Watch the blades themselves!',face:'hurt'}]},
{id:'b_19_9_bolt',kind:'bubble',when:'in 19-9 turn to the great bolt',sec:3.2,lines:[
 {who:'ISAURA',t:'The bolt! Turn to the bolt and hold it!',face:'surprised'}]},
{id:'b_19_9_holds',kind:'bubble',when:'in 19-9 the bow holds them open',sec:2.8,lines:[
 {who:'BRISA',t:'They stand! Hold them!',face:'hurt'}]},
{id:'b_19_9_hold2',kind:'bubble',when:'in 19-9 hold them open again',sec:2.8,lines:[
 {who:'ISAURA',t:'Again, Bri! I have the reins!',face:'hurt'}]},
{id:'b_19_9_open2',kind:'bubble',when:'in 19-9 they are open again',sec:2.6,lines:[
 {who:'OTTA',t:'Open! And not one hand narrower!',face:'happy'}]},
{id:'b_19_9_between',kind:'bubble',when:'in 19-9 stand between the blades',sec:3.2,lines:[
 {who:'BRISA',t:'I stand between them.',face:'calm'}]},
{id:'b_19_9_note',kind:'bubble',when:'in 19-9 one long note',sec:3,lines:[
 {who:'ANSELM',t:'One long note. It comes from her sword.',face:'surprised'}]},
{id:'b_19_9_iron',kind:'bubble',when:'in 19-9 rudder iron',sec:3.2,lines:[
 {who:'ISAURA',t:'That is rudder iron.',face:'surprised'},
 {who:'ISAURA',t:'Who has a rudder?',face:'surprised'}]},
{id:'b_19_9_who',kind:'bubble',when:'in 19-9 who has a rudder',sec:3.2,lines:[
 {who:'BRISA',t:'We all have one.',face:'calm'}]},
{id:'b_19_9_checked',kind:'bubble',when:'in 19-9 you checked',sec:3.4,lines:[
 {who:'ISAURA',t:'You did not hit me. You checked.',face:'sad'}]},
{id:'b_19_9_morning',kind:'bubble',when:'in 19-9 until morning',sec:3.2,lines:[
 {who:'ILO',t:'Fourteen plates, one lamp, two sisters. Until morning.',face:'calm'}]},
{id:'b_19_9_lost',kind:'bubble',when:'in 19-9 lost',sec:3,lines:[
 {who:'ISAURA',t:'Go home, Bri. Please.',face:'sad'},
 {who:'BRISA',t:'No.',face:'calm'}]},
{id:'sc_1909b',kind:'scene',when:'after 19-9',order:1,place:'sheartop',bg:'top19',light:'night',music:'sad',lines:[
 {who:'ISAURA',t:'It does not break.',face:'surprised',side:'r',cam:'close',wait:2.2},
 {who:'BRISA',t:'It was made to turn a whole isle.',face:'calm',side:'l',cam:'close',wait:2.2},
 {who:'ISAURA',t:'Isles cannot turn, Bri. I looked for ten years.',face:'sad',side:'r',cam:'close',wait:2},
 {who:'BRISA',t:'Ilo. The plates. All fourteen.',face:'calm',side:'l'},
 {who:'ILO',t:'Here, Captain. They are still warm.',face:'calm',side:'l'},
 {who:'ISAURA',t:'What are you doing?',face:'surprised',side:'r'},
 {who:'BRISA',t:'I check.',face:'calm',side:'l',cam:'close',wait:3},
 {who:'ISAURA',t:'...',face:'hurt',side:'r',cam:'close',wait:3},
 {who:'OTTA',t:'Somebody hold the lamp for her. This takes a while.',face:'calm',side:'l',wait:2.6}]},
{id:'sc_1909c',kind:'scene',when:'after 19-9',order:2,place:'sheartop',bg:'dawn19',light:'morning',music:'calm',lines:[
 {who:'BRISA',t:'I looked all night for one mistake.',face:'sad',side:'l',cam:'close',wait:2},
 {who:'ISAURA',t:'So did I. Every night.',face:'sad',side:'r',cam:'close',wait:2.4},
 {who:'BRISA',t:'Your numbers are correct. Nine days, and the storm is in Lowbell.',face:'calm',side:'l',cam:'close',wait:2.6},
 {who:'ISAURA',t:'Say the first part again.',face:'sad',side:'r',cam:'close',wait:2.6},
 {who:'BRISA',t:'Your numbers are correct.',face:'calm',side:'l',cam:'close',wait:3.6},
 {who:'OTTA',t:'This ring is flat, so it is a table. One pot, two spoons. Sit.',face:'calm',side:'l',snd:'pot_bowl'},
 {who:'ISAURA',t:'I left that winch running, so that you would have time.',face:'sad',side:'r'},
 {who:'BRISA',t:'It did not know how to stop. Nor did I.',face:'sad',side:'l',cam:'close',wait:2.4},
 {who:'BRISA',t:'This is yours. It lay under the throne.',face:'calm',side:'l',cam:'close',wait:1.8},
 {who:'ISAURA',t:'My glove. It is warm.',face:'surprised',side:'r',cam:'close',wait:2},
 {who:'BRISA',t:'I had it inside my coat. The whole way.',face:'calm',side:'l',cam:'close',wait:3},
 {who:'OTTA',t:'Captain, you have not eaten your carrots.',face:'calm',side:'l',wait:1.4},
 {who:'ISAURA',t:'They are mine. She has done that since she was four.',face:'happy',side:'r',cam:'close',wait:3.2},
 {who:'REIDUN',t:'Forty, and a captain, and a cook, and my father. Nobody is missing.',face:'calm',side:'r',do:'enters',wait:2.2},
 {who:'ISAURA',t:'I was right about the storm. And they will still all fall.',face:'sad',side:'r'},
 {who:'BRISA',t:'You had one half, and I had the other. Read this page. Mind the soup.',face:'calm',side:'l',cam:'close',wait:2.4},
 {who:'ISAURA',t:'"Every isle has a rudder."',face:'surprised',side:'r',cam:'close',wait:3},
 {who:'ISAURA',t:'Ten years, and I never looked under the house.',face:'surprised',side:'r',cam:'close',wait:3}]}
],
/* ================================================================= one line of help after a lost fight */
tips:{
 '19-1':'Tap the pot, and it goes to the other lane. Keep it on the wall side when the wind blows, and never under cracked ice.',
 '19-2':'A plate rings twice, then it drops. Plates with a blue chalk cross never drop.',
 '19-3':'Wait until the wheel glows, then tap a tub near it. On the ice it falls and lies still for five seconds.',
 '19-4':'Turn the front to a tub in time, and it tips over. Tap it and push it on the scale. You need three, not two.',
 '19-5':'Walk over an isle bridge just after the small isle has swung past. The wind takes only plates that lie free.',
 '19-6':'Cracks run only between her wedges. Stand outside of them, and hit her while she collects them.',
 '19-7':'Only the rusty chains break. When the floor warns you, stand at a chain or at the high wall.',
 '19-8':'Switch Auto skills off. A skill close to a bed wakes two cutters. Beat enemies far from the beds.',
 '19-9':'Never stand on chalk when the blade falls. When nobody draws the line any more, turn the front to the great bolt.'},
/* ================================================================= at home, on the ship */
home:[
 {who:'OTTA',if:{done:'19-1',not_done:'19-9'},face:'calm',t:'I have asked Roald for the recipe of nothing. He just carries it. That is a talent too.'},
 {who:'TEO',if:{done:'19-2'},face:'happy',t:'I drew a chalk cross in front of my hammock. It has never felt so safe.'},
 {who:'OTTA',if:{done:'19-3'},face:'calm',t:'The wheel has seen the scissors. It asked for a minute alone with them.'},
 {who:'ANSELM',if:{done:'19-4',not_done:'19-9'},face:'calm',t:'I sang to the scale. It gave me the weight of one song: nothing at all.'},
 {who:'ILO',if:{done:'19-5',not_done:'19-9'},face:'sad',t:'I sleep with fourteen tin plates in my coat. They are cold, and I will not complain.'},
 {who:'ROALD',if:{done:'19-6'},face:'happy',t:'She still holds it right at the end of the handle. I never told her to. She just does.'},
 {who:'REIDUN',if:{done:'19-6',not_done:'19-9'},face:'calm',t:'You came back to eat? ...I can stand. Take the chair.'},
 {who:'BRISA',if:{done:'19-8',not_done:'19-9'},face:'sad',t:'Ten notches. I had no candles in those years. Somebody had them for me.'},
 {who:'ISAURA',if:{done:'19-9'},face:'calm',t:'Your ship has a hole that you did not see. I have drawn a line around it.'},
 {who:'BRISA',if:{done:'19-9'},face:'happy',t:'She counts us at night now. I pretend to sleep, so that she gets the right number.'},
 {who:'REIDUN',if:{done:'19-9'},face:'calm',t:'My father carried a second bed up the stairs. He said it was in the way at his house.'}],
/* ================================================================= the captain's log: one line for every stage. Reidun counts */
journal:[
 {stage:'19-1',who:'REIDUN',t:'Came up the left stair: a captain, a pot, my father.'},
 {stage:'19-2',who:'REIDUN',t:'Plates lost: most. People lost: none. The crosses held.'},
 {stage:'19-3',who:'REIDUN',t:'The wheel has a new place. It is a shelf.'},
 {stage:'19-4',who:'REIDUN',t:'Bridge: down. Nobody crossed too early. She will ask about that.'},
 {stage:'19-5',who:'REIDUN',t:'Plates of tin: fourteen. She knows without looking.'},
 {stage:'19-6',who:'REIDUN',t:'Wedges: six. Spoon: one. I lost.'},
 {stage:'19-7',who:'REIDUN',t:'Reins: four. She has stopped saying tomorrow.'},
 {stage:'19-8',who:'REIDUN',t:'Asleep: forty. Awake: me.'},
 {stage:'19-9',who:'REIDUN',t:'At the table: two sisters. Counted twice.'}]};
/* all chapters in one book */
(function(){var a=window.CH1,b=window.CH19,k;if(!a||a.with19)return;a.with19=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var T=window.HZAPP&&window.HZAPP.tips,q;if(!T){if(++n>600)clearInterval(t);return}clearInterval(t);for(q in b.tips)if(!T[q])T[q]=b.tips[q]},200)}})();
