/* The story of chapter 15, "One Hour", the last of world 3 (the Loosed cut the chain of Tarpaulin; Teo holds the town with both hands while six hundred and eleven people walk out). Same format as ch1.js (all fields: help in ch1.js). Load it AFTER ch1.js to ch14.js: the last lines join it to window.CH1.
   New with a face: MIKKEL (24, of the Loosed, wrote the letter and drew a star on it), EMERIC (41, inspector of nets, afraid of heights). ISAURA has her hero painting. Only voices, cut from the figure of the fight: HEDRA (the First Cut), SHOUT (Save Yourselves), MASK (the Chainwright before she takes the mask off). LOOSED and TOWN are a voice from the crowd.
   Back: MOIRA, SELMA, ESKO, SUVI, AGDA, ENID, LORNE (chapter 11), SILAS (chapter 12 and 14).
   The word of the chapter is "count". Selma counts names, Hedra counts minutes, the mask counts the boats, Emeric counts steps, Teo counts nothing: he only asks "Everyone?".
   Paid back here: the letter "Leave by noon. Children first." (chapter 14), the hand Brisa knows (chapters 2, 10 and 14), the evening count (chapter 11), the lamp of Enid, the boat Not a Toy, the Mainsail that never learned to let go, the page that Brisa signed at seventeen (chapter 10).
   Planted here for later: a net opens far below (chapters 16 and 21), the call of Ina that nobody took (chapter 16), "When will you put it back?" (the whole of world 4).
   After the last line there is no music and no fanfare, only wind. */
window.CH15={version:1,chapter:'c15',title:'One Hour',
names:{HEDRA:'The First Cut',SHOUT:'The shout',MASK:'The Chainwright',LOOSED:'A grey hood',TOWN:'Somebody at a door',MIKKEL:'Mikkel',EMERIC:'Emeric',ISAURA:'Isaura'},
scenes:[
/* ================================================================= 15-1 Ten to Noon */
{id:'sc_1501a',kind:'scene',when:'before 15-1',place:'tiltmarket',bg:'tilt15',light:'morning',music:'calm',lines:[
 {who:'MOIRA',t:'"Leave by noon." No name, no please. So we took a vote.',face:'proud',side:'r',cam:'place'},
 {who:'BRISA',t:'And?',face:'calm',side:'l'},
 {who:'MOIRA',t:'Three hundred and ninety for staying. The others were asleep.',face:'happy',side:'r',wait:.8},
 {who:'BRISA',t:'Show me the letter.',face:'calm',side:'l'},
 {who:'OTTA',t:'You know that hand.',face:'surprised',side:'l',cam:'close',wait:.9},
 {who:'BRISA',t:'It cannot be hers. She fell. I signed for it.',face:'hurt',side:'l',cam:'close',wait:1.3},
 {who:'OTTA',t:'...',face:'sad',side:'l',wait:.9},
 {who:'ILO',t:'There are strangers on the Low Decks. They are carrying children.',face:'surprised',side:'l',do:'enters',mus:'tense'},
 {who:'BRISA',t:'Taking them?',face:'angry',side:'l'},
 {who:'ILO',t:'No. Up. To the high side. They are being very careful.',face:'surprised',side:'l',wait:.9},
 {who:'TEO',t:'What time is it?',face:'calm',side:'l'},
 {who:'SELMA',t:'Ten to noon.',face:'calm',side:'r',snd:'clock_ticks',wait:1}]},
{id:'b_15_1_who',kind:'bubble',when:'in 15-1 who are you',sec:2.8,lines:[
 {who:'BRISA',t:'Put the child down, and step away!',face:'angry'}]},
{id:'b_15_1_lifts',kind:'bubble',when:'in 15-1 he lifts a child',sec:3,lines:[
 {who:'LOOSED',t:'One moment, please. Hold your sword. She has only one shoe on.',face:'calm'}]},
{id:'b_15_1_back',kind:'bubble',when:'in 15-1 he comes back',sec:2.8,lines:[
 {who:'LOOSED',t:'Thank you for waiting. Where were we?',face:'calm'}]},
{id:'b_15_1_yours',kind:'bubble',when:'in 15-1 you lift one',sec:3,lines:[
 {who:'TEO',t:'Look at them. They all stopped. Nobody hits a man with a child on his arm.',face:'surprised'}]},
{id:'b_15_1_carried',kind:'bubble',when:'in 15-1 you carried one',sec:2.8,lines:[
 {who:'OTTA',t:'There, love. High and dry. Hold the bench, not my beard. I have no beard.',face:'happy'}]},
{id:'b_15_1_more',kind:'bubble',when:'in 15-1 more of them',sec:2.8,lines:[
 {who:'ILO',t:'More hoods. And they all look at the clock tower.',face:'surprised'}]},
{id:'b_15_1_six',kind:'bubble',when:'in 15-1 all six sit',sec:3,lines:[
 {who:'SELMA',t:'Six! All six on the high side. Whoever you are, you count well.',face:'surprised'}]},
{id:'b_15_1_quiet',kind:'bubble',when:'in 15-1 quiet',sec:3.2,lines:[
 {who:'OTTA',t:'A chair from the feast, with a sock on it. Somebody left in a hurry. Somebody with one cold foot.',face:'calm'}]},
{id:'b_15_1_lost',kind:'bubble',when:'in 15-1 lost',sec:2.8,lines:[
 {who:'LOOSED',t:'Sit down for a moment. We do not want you. We want you to leave.',face:'calm'}]},
{id:'sc_1501b',kind:'scene',when:'after 15-1',place:'tiltmarket',bg:'tilt15',light:'morning',music:'tense',lines:[
 {who:'OTTA',t:'They could have hit me six times. They moved the children out of the way first.',face:'surprised',side:'l'},
 {who:'SUVI',t:'He gave me his hood. It smells of sheep.',face:'happy',side:'r',wait:.8},
 {who:'BRISA',t:'What did he say to you?',face:'calm',side:'l'},
 {who:'SUVI',t:'That I am heavy, for a small one. And that I must not go home for my boat.',face:'calm',side:'r',wait:1},
 {who:'ANSELM',t:'Listen. Below us. Iron on iron.',face:'hurt',side:'l',snd:'shears_far',cam:'close',wait:1.4},
 {who:'MOIRA',t:'There is nothing below us. Only the Luck.',face:'surprised',side:'r',wait:.9},
 {who:'BRISA',t:'The chain. They are at the chain!',face:'angry',side:'l'},
 {who:'SELMA',t:'Noon.',face:'sad',side:'r',snd:'bell_noon',cam:'close',wait:1.4}]},
/* ================================================================= 15-2 Noon */
{id:'sc_1502a',kind:'scene',when:'before 15-2',place:'longladder',bg:'ladder15',light:'noon',music:'tense',lines:[
 {who:'ESKO',t:'The Long Ladder. Two hundred and twelve rungs. I counted them once, on the way down. Quickly.',face:'proud',side:'r',cam:'place'},
 {who:'TEO',t:'You climbed it?',face:'surprised',side:'l'},
 {who:'ESKO',t:'I fell down it.',face:'happy',side:'r',wait:.8},
 {who:'ILO',t:'The top rung is shaking.',face:'surprised',side:'l',snd:'rung_rings'},
 {who:'OTTA',t:'That is only me, dear.',face:'calm',side:'l',wait:.7},
 {who:'ILO',t:'You are not on it yet.',face:'hurt',side:'l',cam:'close',wait:1.1},
 {who:'BRISA',t:'Down. Nobody stops, and nobody looks back.',face:'calm',side:'l'}]},
{id:'b_15_2_below',kind:'bubble',when:'in 15-2 they are below',sec:2.8,lines:[
 {who:'BRISA',t:'Hoods on the ladder! Through them, quickly!',face:'angry'}]},
{id:'b_15_2_rung',kind:'bubble',when:'in 15-2 a rung falls',sec:3,lines:[
 {who:'TEO',t:'Did a piece of the ladder just leave? Do not stand on the red ones!',face:'hurt'}]},
{id:'b_15_2_under',kind:'bubble',when:'in 15-2 under your feet',sec:2.8,lines:[
 {who:'OTTA',t:'Jump! I said jump! ... Thank you. Next time a little earlier.',face:'hurt'}]},
{id:'b_15_2_again',kind:'bubble',when:'in 15-2 again a rung',sec:2.6,lines:[
 {who:'ILO',t:'Again! I can see the cloud through my boots!',face:'hurt'}]},
{id:'b_15_2_net',kind:'bubble',when:'in 15-2 into his own net',sec:3,lines:[
 {who:'LOOSED',t:'Do not worry! We have nets! We always have neeets ...',face:'calm'}]},
{id:'b_15_2_ram',kind:'bubble',when:'in 15-2 the ram falls too',sec:2.8,lines:[
 {who:'TEO',t:'Even the ram fell through it. It looks very offended.',face:'happy'}]},
{id:'b_15_2_iron',kind:'bubble',when:'in 15-2 iron on iron',sec:2.8,lines:[
 {who:'ANSELM',t:'The shears are close now. They cut in time, like a slow song.',face:'hurt'}]},
{id:'b_15_2_chain',kind:'bubble',when:'in 15-2 the chain',sec:2.8,lines:[
 {who:'BRISA',t:'There. The Luck. Run!',face:'angry'}]},
{id:'b_15_2_at',kind:'bubble',when:'in 15-2 at the chain',sec:2.8,lines:[
 {who:'OTTA',t:'My knees are at rung ninety. The rest of me is here.',face:'hurt'}]},
{id:'b_15_2_held',kind:'bubble',when:'in 15-2 every rung held',sec:2.8,lines:[
 {who:'TEO',t:'Not one of us stood on a bad one. Ina will never believe it.',face:'proud'}]},
{id:'b_15_2_quiet',kind:'bubble',when:'in 15-2 quiet',sec:3.2,lines:[
 {who:'ILO',t:'A small lamp on the outside of the ship. Somebody lights it every night, for nobody. No. For everybody.',face:'calm'}]},
{id:'b_15_2_lost',kind:'bubble',when:'in 15-2 lost',sec:2.8,lines:[
 {who:'ESKO',t:'Hold my hand! I have never spilled anybody. Once more!',face:'surprised'}]},
{id:'sc_1502b',kind:'scene',when:'after 15-2',place:'luck',bg:'luck15',light:'noon',music:'tense',lines:[
 {who:'TEO',t:'Each of these links is bigger than my flat.',face:'surprised',side:'l',cam:'place'},
 {who:'ILO',t:'That one shines. It is quite thin in the middle.',face:'hurt',side:'l',snd:'shears_far'},
 {who:'OTTA',t:'And the ladder behind us is gone. So we are staying for a while.',face:'calm',side:'l',wait:.9},
 {who:'HEDRA',t:'You are quick. That is a pity.',face:'calm',side:'r',do:'enters',wait:.9},
 {who:'BRISA',t:'Take the shears off that chain. There are six hundred people up there.',face:'angry',side:'l'},
 {who:'HEDRA',t:'Six hundred and eleven. We wrote to every one of them.',face:'calm',side:'r',cam:'close',wait:1.2}]},
/* ================================================================= 15-3 Four Minutes */
{id:'sc_1503a',kind:'scene',when:'before 15-3',place:'luck',bg:'luck15',light:'noon',music:'tense',lines:[
 {who:'HEDRA',t:'I was the cook of a school. Our isle had one chain. One night the chain pulled the wall of the school in two.',face:'calm',side:'r',cam:'close'},
 {who:'HEDRA',t:'The children were in bed. That was luck. I do not like luck. So I took a saw.',face:'calm',side:'r',wait:1.1},
 {who:'OTTA',t:'And the isle?',face:'calm',side:'l'},
 {who:'HEDRA',t:'It rose. We danced for a whole day.',face:'happy',side:'r',wait:.9},
 {who:'OTTA',t:'And the day after?',face:'sad',side:'l',cam:'close',wait:1.2},
 {who:'HEDRA',t:'... Now there is a letter first. And somebody who looks at the watch.',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'BRISA',t:'They did not believe the letter!',face:'angry',side:'l'},
 {who:'HEDRA',t:'No. Nobody ever does. I need four minutes, Captain. You may shout at me while you wait.',face:'calm',side:'r'}]},
{id:'b_15_3_looks',kind:'bubble',when:'in 15-3 she looks at her watch',sec:3,lines:[
 {who:'TEO',t:'She keeps looking at that watch. When she looks at it, she does not look at us!',face:'surprised'}]},
{id:'b_15_3_four',kind:'bubble',when:'in 15-3 four',sec:2.2,lines:[
 {who:'HEDRA',t:'Four.',face:'calm'}]},
{id:'b_15_3_three',kind:'bubble',when:'in 15-3 three',sec:2.2,lines:[
 {who:'HEDRA',t:'Three.',face:'calm'}]},
{id:'b_15_3_two',kind:'bubble',when:'in 15-3 two',sec:2.2,lines:[
 {who:'HEDRA',t:'Two. You are very good. Please go home.',face:'calm'}]},
{id:'b_15_3_one',kind:'bubble',when:'in 15-3 one',sec:2.2,lines:[
 {who:'HEDRA',t:'One.',face:'calm'}]},
{id:'b_15_3_down',kind:'bubble',when:'in 15-3 her guard is down',sec:2.6,lines:[
 {who:'ILO',t:'Now! She is counting!',face:'happy'}]},
{id:'b_15_3_caught',kind:'bubble',when:'in 15-3 three times',sec:2.8,lines:[
 {who:'OTTA',t:'Three times, dear. Buy a clock that you can hear.',face:'proud'}]},
{id:'b_15_3_step',kind:'bubble',when:'in 15-3 one step back',sec:2.8,lines:[
 {who:'BRISA',t:'She does not fight. She steps back. She only wants to be slow!',face:'angry'}]},
{id:'b_15_3_edge',kind:'bubble',when:'in 15-3 no step back',sec:2.6,lines:[
 {who:'TEO',t:'No more floor behind you, lady. I am sorry. I really am.',face:'hurt'}]},
{id:'b_15_3_lines',kind:'bubble',when:'in 15-3 two lines',sec:2.8,lines:[
 {who:'ANSELM',t:'Chalk on iron. Do not stand where the two lines meet.',face:'hurt'}]},
{id:'b_15_3_silent',kind:'bubble',when:'in 15-3 she stops talking',sec:2.8,lines:[
 {who:'OTTA',t:'Now she says nothing. That is worse.',face:'sad'}]},
{id:'b_15_3_quiet',kind:'bubble',when:'in 15-3 quiet',sec:3.2,lines:[
 {who:'BRISA',t:'A letter that nobody opened. There is a small star on it, so that it looks friendly.',face:'sad'}]},
{id:'b_15_3_lost',kind:'bubble',when:'in 15-3 lost',sec:2.8,lines:[
 {who:'HEDRA',t:'Stay down. It is not a shame. I have two minutes left.',face:'calm'}]},
{id:'sc_1503b',kind:'scene',when:'after 15-3',order:1,place:'luck',bg:'luck15',light:'noon',music:'tense',lines:[
 {who:'BRISA',t:'It is over. Call them back.',face:'proud',side:'l'},
 {who:'HEDRA',t:'Thank you. I needed four minutes.',face:'calm',side:'r',cam:'close',wait:1.4},
 {who:'ILO',t:'The bright link ... it is open.',face:'hurt',side:'l',snd:'link_breaks',cam:'place',wait:1.6},
 {who:'HEDRA',t:'You have as long as it takes to fall. Go. Get them out. That is all we ever wanted.',face:'sad',side:'r',wait:1.1}]},
{id:'sc_1503c',kind:'scene',when:'after 15-3',order:2,place:'stump',bg:'stump15',light:'hour',music:'sad',lines:[
 {who:'MOIRA',t:'The floor leans the wrong way.',face:'surprised',side:'r',cam:'place'},
 {who:'ANSELM',t:'The Luck is cut.',face:'sad',side:'l',wait:1},
 {who:'TEO',t:'Not yet, it is not.',face:'hurt',side:'l',do:'enters',snd:'chain_caught',wait:.9},
 {who:'BRISA',t:'Teo. No.',face:'hurt',side:'l',cam:'close',wait:1.2},
 {who:'TEO',t:'Both hands on it. Okay. I have it. I have all of it.',face:'hurt',side:'l',cam:'close',wait:1.4},
 {who:'OTTA',t:'How long, love?',face:'sad',side:'l'},
 {who:'TEO',t:'The phone says one hour.',face:'calm',side:'l',wait:1.1},
 {who:'BRISA',t:'Everybody out! Through the Cloud Hold! Walk, do not run!',face:'angry',side:'l',mus:'tense'},
 {who:'MOIRA',t:'You heard the captain. Shoes, children, cat.',face:'proud',side:'r',wait:.8},
 {who:'SUVI',t:'Your arms are shining.',face:'surprised',side:'r'},
 {who:'TEO',t:'That is so that people can find the door.',face:'happy',side:'l',cam:'close',wait:1.3},
 {who:'AGDA',t:'I will go and tell the sail.',face:'calm',side:'r'},
 {who:'TEO',t:'Go on. I always stand like this.',face:'happy',side:'l',wait:1.2}]},
/* ================================================================= 15-4 Fifty-Eight Minutes */
{id:'sc_1504a',kind:'scene',when:'before 15-4',place:'lowdecks',bg:'lowdecks15',light:'day',music:'tense',lines:[
 {who:'ESKO',t:'I take the rope! I knock on every door from the bottom up! Who opens, walks!',face:'proud',side:'r',cam:'place'},
 {who:'SELMA',t:'IN PAIRS! TAKE A HAND! NOT THAT ONE, HARRIET, THAT ONE IS THE BANISTER!',face:'angry',side:'r',wait:.8},
 {who:'ENID',t:'I have my knitting, the good pot and the child from next door. Should I take a coat?',face:'calm',side:'r'},
 {who:'OTTA',t:'Take the coat, love. Take mine.',face:'happy',side:'l',wait:.9},
 {who:'ILO',t:'We are one too few.',face:'sad',side:'l'},
 {who:'BRISA',t:'He is not gone. He is holding the floor.',face:'calm',side:'l',cam:'close',wait:1.2},
 {who:'BRISA',t:'Somebody walks for him now. Until he has his hands free.',face:'calm',side:'l',cam:'close',wait:1.2}]},
{id:'b_15_4_d1',kind:'bubble',when:'in 15-4 door 1',sec:3,lines:[
 {who:'TOWN',t:'We are ready. Grandmother has been ready since breakfast.',face:'calm'}]},
{id:'b_15_4_d2',kind:'bubble',when:'in 15-4 door 2',sec:3,lines:[
 {who:'OTTA',t:'Take the spoon, love. Leave the pot. No. Give me the pot.',face:'happy'}]},
{id:'b_15_4_d3',kind:'bubble',when:'in 15-4 door 3',sec:3,lines:[
 {who:'ILO',t:'Somebody gave me a baby to carry. She did not ask me to sign for him.',face:'surprised'}]},
{id:'b_15_4_d4',kind:'bubble',when:'in 15-4 door 4',sec:3,lines:[
 {who:'TOWN',t:'Is it far? I have the cat in my hat, and he does not know it yet.',face:'calm'}]},
{id:'b_15_4_d5',kind:'bubble',when:'in 15-4 door 5',sec:2.8,lines:[
 {who:'BRISA',t:'That was the last door of this street. To the hold! In pairs!',face:'proud'}]},
{id:'b_15_4_coat',kind:'bubble',when:'in 15-4 on your coat',sec:3,lines:[
 {who:'OTTA',t:'A luffling, and it shakes like a jelly. Hold on to the coat, small one. We are slow. That is all right.',face:'happy'}]},
{id:'b_15_4_three',kind:'bubble',when:'in 15-4 three on the coats',sec:2.8,lines:[
 {who:'ILO',t:'Three of them. I am wearing more cloud than coat.',face:'happy'}]},
{id:'b_15_4_off',kind:'bubble',when:'in 15-4 one falls off',sec:2.6,lines:[
 {who:'ANSELM',t:'One of them fell off. I can hear it hiccup. Wait for it.',face:'sad'}]},
{id:'b_15_4_rams',kind:'bubble',when:'in 15-4 rams in the street',sec:2.8,lines:[
 {who:'BRISA',t:'Rams, and they are frightened too! Keep them away from the people!',face:'angry'}]},
{id:'b_15_4_boom',kind:'bubble',when:'in 15-4 the boom',sec:2.8,lines:[
 {who:'SELMA',t:'MIND YOUR HEADS! That thing has no owner today!',face:'surprised'}]},
{id:'b_15_4_door',kind:'bubble',when:'in 15-4 two hundred and fourteen',sec:3,lines:[
 {who:'SELMA',t:'Two hundred and fourteen. Inside. Do not stop at the door!',face:'calm'}]},
{id:'b_15_4_door3',kind:'bubble',when:'in 15-4 three on the coats at the door',sec:3,lines:[
 {who:'SELMA',t:'Two hundred and fourteen. And three small clouds. I count what comes in.',face:'happy'}]},
{id:'b_15_4_quiet',kind:'bubble',when:'in 15-4 quiet',sec:3.2,lines:[
 {who:'OTTA',t:'A kettle on a doorstep, still warm. Somebody put it out for us. For US.',face:'sad'}]},
{id:'b_15_4_lost',kind:'bubble',when:'in 15-4 lost',sec:2.8,lines:[
 {who:'ENID',t:'Up you get, dears. We will all wait until you can stand.',face:'calm'}]},
{id:'sc_1504b',kind:'scene',when:'after 15-4',place:'cloudhold',bg:'hold15',light:'dark',music:'tense',lines:[
 {who:'SELMA',t:'I write it on the wall. Two hundred and fourteen of six hundred and eleven.',face:'calm',side:'r',snd:'chalk_line',cam:'place'},
 {who:'ILO',t:'The town leans more than before.',face:'hurt',side:'l'},
 {who:'MOIRA',t:'I have read that pointer for twenty years. It was never this far down.',face:'sad',side:'r',cam:'close',wait:1.1},
 {who:'ESKO',t:'Bad news! Six people went back into the lanes!',face:'surprised',side:'r',do:'enters'},
 {who:'BRISA',t:'Back? For what?',face:'angry',side:'l'},
 {who:'ESKO',t:'For something.',face:'sad',side:'r',wait:1.2}]},
/* ================================================================= 15-5 Forty-Four Minutes */
{id:'sc_1505a',kind:'scene',when:'before 15-5',place:'lowdecks',bg:'lanes15',light:'empty',music:'sad',lines:[
 {who:'OTTA',t:'Listen. A kettle.',face:'calm',side:'l',snd:'kettle_boils',cam:'place',wait:1.1},
 {who:'ILO',t:'There is nobody in there.',face:'calm',side:'l'},
 {who:'OTTA',t:'I know. I only take it off the fire. Nobody should come home to a burnt kettle.',face:'calm',side:'l',wait:1},
 {who:'ILO',t:'Otta. Nobody comes home.',face:'sad',side:'l',cam:'close',wait:1.3},
 {who:'OTTA',t:'... No.',face:'sad',side:'l',cam:'close',wait:1.1},
 {who:'BRISA',t:'Six people, and each of them wants one thing. We cannot make them drop it.',face:'calm',side:'l'},
 {who:'ANSELM',t:'Then we carry it.',face:'calm',side:'l',wait:.9}]},
{id:'b_15_5_doors',kind:'bubble',when:'in 15-5 the doors stand open',sec:3,lines:[
 {who:'BRISA',t:'Eight doors. Listen for the ones that knock. The cart waits over there!',face:'calm'}]},
{id:'b_15_5_moves',kind:'bubble',when:'in 15-5 somebody moves',sec:2.6,lines:[
 {who:'ILO',t:'Somebody is in that house!',face:'surprised'}]},
{id:'b_15_5_hat',kind:'bubble',when:'in 15-5 thing hat',sec:3,lines:[
 {who:'TOWN',t:'It is a wedding hat. I have not worn it yet. I am only nineteen.',face:'calm'}]},
{id:'b_15_5_clock',kind:'bubble',when:'in 15-5 thing clock',sec:3,lines:[
 {who:'TOWN',t:'It is always eleven minutes late. So was my father. I cannot leave it here.',face:'calm'}]},
{id:'b_15_5_jar',kind:'bubble',when:'in 15-5 thing jar',sec:3,lines:[
 {who:'TOWN',t:'Two hundred and six buttons. One from every coat I ever sewed. Do not shake it.',face:'calm'}]},
{id:'b_15_5_bird',kind:'bubble',when:'in 15-5 thing bird',sec:3,lines:[
 {who:'TOWN',t:'He cannot fly. Neither can I. So we go together.',face:'calm'}]},
{id:'b_15_5_chair',kind:'bubble',when:'in 15-5 thing chair',sec:3,lines:[
 {who:'TOWN',t:'She sat in it when she told me yes. You take the legs, I take the back.',face:'calm'}]},
{id:'b_15_5_boots',kind:'bubble',when:'in 15-5 thing boots',sec:3,lines:[
 {who:'TOWN',t:'They are too small for everybody now. I know that. Please.',face:'calm'}]},
{id:'b_15_5_cloud',kind:'bubble',when:'in 15-5 only a cloud',sec:2.6,lines:[
 {who:'OTTA',t:'Nobody here but a cloud, and it is in a bad mood.',face:'surprised'}]},
{id:'b_15_5_first',kind:'bubble',when:'in 15-5 the first thing',sec:2.8,lines:[
 {who:'ESKO',t:'On the cart! I tie it down. I have never spilled a thing. Except once.',face:'proud'}]},
{id:'b_15_5_falls',kind:'bubble',when:'in 15-5 it falls',sec:2.6,lines:[
 {who:'ILO',t:'It fell! Pick it up, pick it up! It is still whole!',face:'hurt'}]},
{id:'b_15_5_six',kind:'bubble',when:'in 15-5 all six',sec:2.8,lines:[
 {who:'BRISA',t:'Six people, six things. A few scratches. Now go!',face:'calm'}]},
{id:'b_15_5_six2',kind:'bubble',when:'in 15-5 all six and nothing broken',sec:2.8,lines:[
 {who:'OTTA',t:'Six things, and not one scratch. That is how you move a house, dears.',face:'proud'}]},
{id:'b_15_5_quiet',kind:'bubble',when:'in 15-5 quiet',sec:3.2,lines:[
 {who:'ILO',t:'A blue button on the step. I will give it to the lady with the jar. Then it is two hundred and seven.',face:'happy'}]},
{id:'b_15_5_lost',kind:'bubble',when:'in 15-5 lost',sec:2.8,lines:[
 {who:'TOWN',t:'Oh no, not because of my hat! Are you all right? Here, take my arm.',face:'calm'}]},
{id:'sc_1505b',kind:'scene',when:'after 15-5',place:'lowdecks',bg:'lanes15',light:'empty',music:'sad',lines:[
 {who:'ESKO',t:'That was the last house. I have knocked on every door in the Low Decks.',face:'sad',side:'r',cam:'place'},
 {who:'ESKO',t:'Do you know what is funny? I never knew who lives behind the green one. Now I do. She has buttons.',face:'sad',side:'r',cam:'close',wait:1.4},
 {who:'OTTA',t:'Drink something, dear. You have run for half an hour.',face:'calm',side:'l'},
 {who:'ESKO',t:'I still have the tray. I do not know why I still have the tray.',face:'hurt',side:'r',cam:'close',wait:1.3},
 {who:'BRISA',t:'Then carry it to the other side. They will want tea.',face:'calm',side:'l',wait:1}]},
/* ================================================================= 15-6 Thirty Minutes */
{id:'sc_1506a',kind:'scene',when:'before 15-6',place:'cloudhold',bg:'hold15',light:'dark',music:'tense',lines:[
 {who:'SELMA',t:'Four hundred people on one plank. They hold hands, and they walk. I am very proud of them.',face:'proud',side:'r',cam:'place'},
 {who:'ANSELM',t:'They tell each other jokes. I can hear their hearts. They tell them very well.',face:'calm',side:'l',wait:1},
 {who:'SILAS',t:'It was in here. That night. All sixty crews ran through this hold.',face:'hurt',side:'r',do:'enters'},
 {who:'SILAS',t:'A man stood on that ladder and shouted two words. He meant it well.',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'BRISA',t:'Which words?',face:'calm',side:'l'},
 {who:'SHOUT',t:'SAVE YOURSELVES!',face:'calm',side:'r',snd:'shout_save',mus:'tense',cam:'place',wait:1.4},
 {who:'SILAS',t:'Those.',face:'hurt',side:'r',cam:'close',wait:1.1},
 {who:'OTTA',t:'It is still here? After forty years?',face:'surprised',side:'l'},
 {who:'SILAS',t:'It never found the door.',face:'sad',side:'r',wait:1.1}]},
{id:'b_15_6_two',kind:'bubble',when:'in 15-6 two words',sec:2.8,lines:[
 {who:'BRISA',t:'Between it and the people! Whatever it shouts, they must not run!',face:'angry'}]},
{id:'b_15_6_way',kind:'bubble',when:'in 15-6 stand in its way',sec:3,lines:[
 {who:'SILAS',t:'It takes a breath! Stand in front of them, and look it in the mouth!',face:'surprised'}]},
{id:'b_15_6_draught',kind:'bubble',when:'in 15-6 only a draught',sec:2.8,lines:[
 {who:'OTTA',t:'Only a draught, dears! Keep walking! Tell her the one with the goose!',face:'happy'}]},
{id:'b_15_6_run',kind:'bubble',when:'in 15-6 they run',sec:2.6,lines:[
 {who:'SELMA',t:'WALK! WALK, I SAID! Take her hand! Good. Good.',face:'angry'}]},
{id:'b_15_6_run2',kind:'bubble',when:'in 15-6 they run again',sec:2.6,lines:[
 {who:'SILAS',t:'Somebody fell. Somebody else picked her up. That is new.',face:'surprised'}]},
{id:'b_15_6_steps',kind:'bubble',when:'in 15-6 footsteps',sec:2.8,lines:[
 {who:'ANSELM',t:'Footsteps. Hundreds. They have no feet in them. Do not stand where they fall!',face:'hurt'}]},
{id:'b_15_6_all',kind:'bubble',when:'in 15-6 everybody at once',sec:2.8,lines:[
 {who:'ILO',t:'It shouts with everybody\'s voice! Blocks up!',face:'hurt'}]},
{id:'b_15_6_breath',kind:'bubble',when:'in 15-6 out of breath',sec:2.6,lines:[
 {who:'BRISA',t:'It is out of breath. Now!',face:'angry'}]},
{id:'b_15_6_pause',kind:'bubble',when:'in 15-6 no pause',sec:2.8,lines:[
 {who:'OTTA',t:'No pause any more? Then I sing. I know eleven verses, and they are all terrible.',face:'proud'}]},
{id:'b_15_6_quiet',kind:'bubble',when:'in 15-6 quiet',sec:3.2,lines:[
 {who:'ILO',t:'A joke, on a piece of paper. "Pass it on." It has been passed on eleven times. It is not good. It is very good.',face:'happy'}]},
{id:'b_15_6_lost',kind:'bubble',when:'in 15-6 lost',sec:2.8,lines:[
 {who:'SELMA',t:'They are still walking. You taught them that. Stand up and look!',face:'proud'}]},
{id:'sc_1506b',kind:'scene',when:'after 15-6',place:'cloudhold',bg:'hold15',light:'dark',music:'calm',lines:[
 {who:'SHOUT',t:'... is ...',face:'calm',side:'r',cam:'place',wait:1.1},
 {who:'SHOUT',t:'... is everybody ... all right?',face:'calm',side:'r',wait:1.5},
 {who:'SILAS',t:'...',face:'hurt',side:'r',cam:'close',wait:1.2},
 {who:'SILAS',t:'Getting there, Mister Corrigan. Getting there.',face:'happy',side:'r',cam:'close',wait:1.5},
 {who:'ANSELM',t:'It is quiet now. It went out with a family of five.',face:'happy',side:'l',wait:1},
 {who:'SELMA',t:'Four hundred and thirty-one. Nobody ran. Not one of them ran.',face:'proud',side:'r',snd:'chalk_line'},
 {who:'ILO',t:'Captain! The bridge!',face:'surprised',side:'l',do:'enters',mus:'tense',snd:'bridge_sways',wait:.9}]},
/* ================================================================= 15-7 Nineteen Minutes */
{id:'sc_1507a',kind:'scene',when:'before 15-7',place:'cloudhold',bg:'bridge15',light:'bridge',music:'tense',lines:[
 {who:'MIKKEL',t:'Do not come closer! It is only me on this end!',face:'hurt',side:'r',cam:'place',snd:'rope_slips'},
 {who:'BRISA',t:'You wear a grey hood.',face:'angry',side:'l'},
 {who:'MIKKEL',t:'Yes. I put the letter under your cup. I drew a star on it.',face:'hurt',side:'r',wait:1},
 {who:'BRISA',t:'You cut their chain, and now you hold their bridge?',face:'angry',side:'l'},
 {who:'MIKKEL',t:'They were supposed to be gone by noon! There is always a letter!',face:'hurt',side:'r',cam:'close',wait:1.2},
 {who:'EMERIC',t:'Excuse me. Is it stable?',face:'surprised',side:'r',do:'enters',wait:.8},
 {who:'MIKKEL',t:'No. But I am.',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'OTTA',t:'What is your name, love?',face:'calm',side:'l'},
 {who:'MIKKEL',t:'Mikkel.',face:'calm',side:'r',wait:.7},
 {who:'OTTA',t:'Hold it, Mikkel. We hold everything else.',face:'proud',side:'l',wait:1.1}]},
{id:'b_15_7_mikkel',kind:'bubble',when:'in 15-7 mikkel',sec:2.8,lines:[
 {who:'MIKKEL',t:'The rams want to be first on the bridge! Please! I have no hand free!',face:'hurt'}]},
{id:'b_15_7_sways',kind:'bubble',when:'in 15-7 the bridge sways',sec:2.6,lines:[
 {who:'MIKKEL',t:'Hold on! Everybody hold on! ... It is all right. Go on. Go on.',face:'hurt'}]},
{id:'b_15_7_again',kind:'bubble',when:'in 15-7 again at the bridge',sec:2.6,lines:[
 {who:'SELMA',t:'STAND STILL UNTIL IT IS STILL! Now walk.',face:'angry'}]},
{id:'b_15_7_four',kind:'bubble',when:'in 15-7 four hands',sec:2.8,lines:[
 {who:'OTTA',t:'Move over, dear. I have pulled bigger bread out of smaller ovens.',face:'happy'}]},
{id:'b_15_7_tired',kind:'bubble',when:'in 15-7 he gets tired',sec:2.8,lines:[
 {who:'MIKKEL',t:'My hands ... I cannot feel my hands ...',face:'hurt'}]},
{id:'b_15_7_half',kind:'bubble',when:'in 15-7 half of them',sec:3,lines:[
 {who:'ENID',t:'Thank you, young man. You are doing very well. Would you like a biscuit?',face:'happy'}]},
{id:'b_15_7_all',kind:'bubble',when:'in 15-7 six hundred and ten',sec:2.8,lines:[
 {who:'SELMA',t:'SIX HUNDRED AND TEN!',face:'proud'}]},
{id:'b_15_7_quiet',kind:'bubble',when:'in 15-7 quiet',sec:3.2,lines:[
 {who:'ANSELM',t:'A reel of red thread. Enid tied one end to her door. She has walked with the other end the whole way.',face:'sad'}]},
{id:'b_15_7_lost',kind:'bubble',when:'in 15-7 lost',sec:2.8,lines:[
 {who:'MIKKEL',t:'I still have it! I still have it! Take a breath, and come back!',face:'hurt'}]},
{id:'sc_1507b',kind:'scene',when:'after 15-7',place:'cloudhold',bg:'bridge15',light:'bridge',music:'calm',lines:[
 {who:'EMERIC',t:'I am the last one. I have done this walk for nineteen years, with my eyes shut.',face:'hurt',side:'r',cam:'place'},
 {who:'ILO',t:'Why with your eyes shut?',face:'surprised',side:'l'},
 {who:'EMERIC',t:'I am afraid of heights. I am the inspector of nets. Nobody knows it.',face:'sad',side:'r',cam:'close',wait:1.2},
 {who:'EMERIC',t:'But somebody has to look back, to see if anybody is left. So. Eyes open.',face:'proud',side:'r',wait:1.2},
 {who:'SELMA',t:'Six hundred and ten.',face:'happy',side:'r',snd:'chalk_line',wait:1},
 {who:'SELMA',t:'... Ten.',face:'surprised',side:'r',cam:'close',wait:1.4},
 {who:'LORNE',t:'There is one pair of small shoes too few.',face:'hurt',side:'r',do:'enters',mus:'sad',wait:1.2},
 {who:'LORNE',t:'Suvi! SUVI!',face:'hurt',side:'r',cam:'close',wait:1.1},
 {who:'BRISA',t:'Her boat. She went home for her boat.',face:'hurt',side:'l',cam:'close',wait:1.2}]},
/* ================================================================= 15-8 Nine Minutes */
{id:'sc_1508a',kind:'scene',when:'before 15-8',place:'lowdecks',bg:'plank15',light:'cloud',music:'sad',lines:[
 {who:'SUVI',t:'She slipped through. She is flying now.',face:'calm',side:'r',cam:'place'},
 {who:'BRISA',t:'Suvi. Do not move.',face:'hurt',side:'l',cam:'close'},
 {who:'SUVI',t:'I am not moving. The floor is moving.',face:'calm',side:'r',wait:1},
 {who:'BRISA',t:'Not a Toy is a good ship. She only went ahead. Come. Get on my back.',face:'happy',side:'l',wait:1},
 {who:'SUVI',t:'You are stepping on the wrong planks.',face:'surprised',side:'r'},
 {who:'BRISA',t:'Which ones are the right planks?',face:'calm',side:'l'},
 {who:'SUVI',t:'I live here. I show you.',face:'proud',side:'r',wait:.9}]},
{id:'b_15_8_said',kind:'bubble',when:'in 15-8 mister teo said',sec:3,lines:[
 {who:'SUVI',t:'Mister Teo said that he puts everything back. So we only have to carry me.',face:'calm'}]},
{id:'b_15_8_there',kind:'bubble',when:'in 15-8 there',sec:2.6,lines:[
 {who:'SUVI',t:'There! The one that does not smile.',face:'happy'}]},
{id:'b_15_8_points',kind:'bubble',when:'in 15-8 where she points',sec:2.8,lines:[
 {who:'SUVI',t:'No, not far. One plank. The one I point at.',face:'calm'}]},
{id:'b_15_8_good',kind:'bubble',when:'in 15-8 good planks',sec:2.6,lines:[
 {who:'SUVI',t:'You walk well, for somebody from outside.',face:'proud'}]},
{id:'b_15_8_sail',kind:'bubble',when:'in 15-8 the sail',sec:2.8,lines:[
 {who:'OTTA',t:'The sail! It caught us! Good girl. Good, big, wet girl.',face:'happy'}]},
{id:'b_15_8_sail2',kind:'bubble',when:'in 15-8 the sail again',sec:2.8,lines:[
 {who:'ILO',t:'It caught us again. It is counting too.',face:'surprised'}]},
{id:'b_15_8_lifts',kind:'bubble',when:'in 15-8 the sail lifts you',sec:3,lines:[
 {who:'ANSELM',t:'It lifts us up. And it lets go. It has never let go of anybody before.',face:'sad'}]},
{id:'b_15_8_tight',kind:'bubble',when:'in 15-8 hold tight',sec:2.8,lines:[
 {who:'BRISA',t:'Hold on to my collar, Suvi. This will be loud.',face:'calm'}]},
{id:'b_15_8_eyes',kind:'bubble',when:'in 15-8 close your eyes',sec:2.8,lines:[
 {who:'SUVI',t:'I do not close my eyes. I tell you when it comes from the left.',face:'proud'}]},
{id:'b_15_8_bridge',kind:'bubble',when:'in 15-8 at the bridge',sec:2.8,lines:[
 {who:'LORNE',t:'Suvi! Captain! This way, this way!',face:'happy'}]},
{id:'b_15_8_only',kind:'bubble',when:'in 15-8 only good planks',sec:3,lines:[
 {who:'SUVI',t:'Not one wrong plank. You can live here, if you like.',face:'happy'}]},
{id:'b_15_8_quiet',kind:'bubble',when:'in 15-8 quiet',sec:3.2,lines:[
 {who:'BRISA',t:'A paper boat, folded out of a letter. I can read one word. "Children".',face:'sad'}]},
{id:'b_15_8_lost',kind:'bubble',when:'in 15-8 lost',sec:2.8,lines:[
 {who:'SUVI',t:'You fell. I fall all the time. You just do it again.',face:'calm'}]},
{id:'sc_1508b',kind:'scene',when:'after 15-8',order:1,place:'cloudhold',bg:'bridge15',light:'bridge',music:'calm',lines:[
 {who:'LORNE',t:'Do not ever ... You must never ...',face:'hurt',side:'r'},
 {who:'SUVI',t:'She flew, Grandfather. She did not sink at all.',face:'happy',side:'r',cam:'close',wait:1.2},
 {who:'LORNE',t:'... Did she?',face:'happy',side:'r',cam:'close',wait:1.4},
 {who:'BRISA',t:'Into the boats. All of you. How is he?',face:'calm',side:'l'},
 {who:'MOIRA',t:'He made a joke about elevators. I did not understand it. He is grey, Captain.',face:'sad',side:'r',cam:'close',wait:1.3}]},
{id:'sc_1508c',kind:'scene',when:'after 15-8',order:2,place:'lowdecks',bg:'sail15',light:'cloud',music:'sad',lines:[
 {who:'AGDA',t:'Good morning, old girl. It is past noon, I know. I am late with the news.',face:'calm',side:'r',cam:'place'},
 {who:'AGDA',t:'The baker is out. The cat is out. The small one is out.',face:'calm',side:'r',wait:1.1},
 {who:'AGDA',t:'You cannot keep both halves. Let go of the low one.',face:'sad',side:'r',cam:'close',wait:1.6},
 {who:'AGDA',t:'I know. Nobody ever taught you that. Nobody ever taught me.',face:'sad',side:'r',cam:'close',wait:1.6},
 {who:'AGDA',t:'I stay here until you have done it.',face:'calm',side:'r',snd:'sail_breathes',wait:1.8}]},
/* ================================================================= 15-9 One Hour */
{id:'sc_1509a',kind:'scene',when:'before 15-9',place:'stump',bg:'stump15',light:'hour',music:'tense',lines:[
 {who:'TEO',t:'Hello. Did you bring lunch?',face:'happy',side:'l',cam:'place'},
 {who:'OTTA',t:'Three boats, love. Then you may sit down.',face:'happy',side:'l',wait:.8},
 {who:'TEO',t:'Good. My nose has been itching since a quarter past.',face:'hurt',side:'l',cam:'close',wait:1},
 {who:'ANSELM',t:'Somebody walks on the chain. Light steps. Not in a hurry.',face:'hurt',side:'l',mus:'tense',snd:'steps_iron',wait:1.2},
 {who:'MASK',t:'Good afternoon. He may let go now.',face:'calm',side:'r',do:'enters',wait:1},
 {who:'BRISA',t:'There are people on the ladder to the boats.',face:'angry',side:'l'},
 {who:'MASK',t:'I can see them. I count them. But the storm is on its way up this chain, and it does not count.',face:'calm',side:'r',cam:'close',wait:1.2},
 {who:'BRISA',t:'Then you will wait.',face:'angry',side:'l'},
 {who:'MASK',t:'Step aside, Captain. I have cut bigger things than you.',face:'calm',side:'r',cam:'close',wait:1.2}]},
{id:'b_15_9_aside',kind:'bubble',when:'in 15-9 step aside',sec:2.8,lines:[
 {who:'MASK',t:'I do not want you. I want the chain.',face:'calm'}]},
{id:'b_15_9_lines',kind:'bubble',when:'in 15-9 two lines on the deck',sec:3,lines:[
 {who:'ILO',t:'Her lines run through us and on! Never stand between her and the boats!',face:'surprised'}]},
{id:'b_15_9_boats',kind:'bubble',when:'in 15-9 the line reaches the boats',sec:2.8,lines:[
 {who:'SELMA',t:'STOP! NOBODY CLIMBS! The deck is open!',face:'surprised'}]},
{id:'b_15_9_boats2',kind:'bubble',when:'in 15-9 again at the boats',sec:2.6,lines:[
 {who:'MASK',t:'No. Not there. That was not for them.',face:'calm'}]},
{id:'b_15_9_b1',kind:'bubble',when:'in 15-9 boat 1',sec:2.8,lines:[
 {who:'MOIRA',t:'The Early is full! Push her off! The next one!',face:'proud'}]},
{id:'b_15_9_b2',kind:'bubble',when:'in 15-9 boat 2',sec:2.8,lines:[
 {who:'MOIRA',t:'The Late is full! Now the Spare! Sit on your neighbour!',face:'proud'}]},
{id:'b_15_9_b3',kind:'bubble',when:'in 15-9 boat 3',sec:3,lines:[
 {who:'TEO',t:'How many still? Do not tell me. Tell me.',face:'hurt'}]},
{id:'b_15_9_stance',kind:'bubble',when:'in 15-9 the same stance',sec:3,lines:[
 {who:'MASK',t:'You still drop your left shoulder.',face:'calm'}]},
{id:'b_15_9_stroke',kind:'bubble',when:'in 15-9 the same stroke',sec:3,lines:[
 {who:'OTTA',t:'Brisa. That is YOUR stroke. She does it with the other hand.',face:'surprised'}]},
{id:'b_15_9_note',kind:'bubble',when:'in 15-9 the same note',sec:3,lines:[
 {who:'ANSELM',t:'Two swords, one note. I have heard that only with twins. And with sisters.',face:'sad'}]},
{id:'b_15_9_waits',kind:'bubble',when:'in 15-9 she waits',sec:2.8,lines:[
 {who:'BRISA',t:'Hold your skills! She waits for us to start. She always did.',face:'hurt'}]},
{id:'b_15_9_answers',kind:'bubble',when:'in 15-9 she answers',sec:2.4,lines:[
 {who:'MASK',t:'Too early.',face:'calm'}]},
{id:'b_15_9_moves',kind:'bubble',when:'in 15-9 she moves first',sec:2.6,lines:[
 {who:'ILO',t:'She moved first! She is open!',face:'happy'}]},
{id:'b_15_9_rings',kind:'bubble',when:'in 15-9 it rings',sec:3.2,lines:[
 {who:'TEO',t:'That is Ina. That is my phone. I cannot ... I have both hands full.',face:'hurt'}]},
{id:'b_15_9_deck',kind:'bubble',when:'in 15-9 the whole deck',sec:2.6,lines:[
 {who:'OTTA',t:'The whole deck! Blocks up, all of you!',face:'hurt'}]},
{id:'b_15_9_609',kind:'bubble',when:'in 15-9 six hundred and nine',sec:3.4,lines:[
 {who:'MASK',t:'Hit me, then. You were always the strong one.',face:'calm'}]},
{id:'b_15_9_runs',kind:'bubble',when:'in 15-9 the team runs',sec:2.8,lines:[
 {who:'OTTA',t:'Stop. All of you. Let her go alone.',face:'sad'}]},
{id:'b_15_9_alone',kind:'bubble',when:'in 15-9 she goes alone',sec:2.8,lines:[
 {who:'BRISA',t:'Stay here. Please.',face:'sad'}]},
{id:'b_15_9_three',kind:'bubble',when:'in 15-9 three steps',sec:3.4,lines:[
 {who:'MASK',t:'Six hundred and ten. Six hundred and eleven.',face:'calm'}]},
{id:'b_15_9_quiet',kind:'bubble',when:'in 15-9 quiet',sec:3.2,lines:[
 {who:'BRISA',t:'A knot on the rail. Twice round, and back under. Our father tied it like that. Nobody else does.',face:'hurt'}]},
{id:'b_15_9_lost',kind:'bubble',when:'in 15-9 lost',sec:3,lines:[
 {who:'TEO',t:'I still have it! Get up, get up! I can do this all ... no. I can not. Get up!',face:'hurt'}]},
{id:'sc_1509b',kind:'scene',when:'after 15-9',order:1,place:'stump',bg:'stump15',light:'hour',music:'sad',lines:[
 {who:'ISAURA',t:'Hello, Bri.',face:'sad',side:'r',do:'enters',cam:'close',wait:1.8},
 {who:'BRISA',t:'You fell.',face:'hurt',side:'l',cam:'close',wait:1.6},
 {who:'ISAURA',t:'And you signed for it.',face:'calm',side:'r',cam:'close',wait:1.6},
 {who:'BRISA',t:'They said it was a letter to you.',face:'hurt',side:'l',cam:'close',wait:1.8},
 {who:'ISAURA',t:'...',face:'surprised',side:'r',cam:'close',wait:1.8},
 {who:'ISAURA',t:'That was the last of them. I counted too. He can let go now.',face:'sad',side:'r',wait:1.4},
 {who:'BRISA',t:'Isa. Do not. Stay. Isa!',face:'hurt',side:'l',cam:'close',wait:1.1},
 {who:'ISAURA',t:'Lift your shoulder, Bri.',face:'happy',side:'r',cam:'close',snd:'net_opens',wait:2}]},
{id:'sc_1509c',kind:'scene',when:'after 15-9',order:2,place:'stump',bg:'half15',light:'hour',music:'sad',lines:[
 {who:'TEO',t:'Everyone?',face:'hurt',side:'l',cam:'close',wait:1.4},
 {who:'OTTA',t:'Everyone, love.',face:'sad',side:'l',cam:'close',wait:1.6},
 {who:'TEO',t:'Okay. Okay. Then I open my hands now.',face:'hurt',side:'l',cam:'close',snd:'half_falls',wait:2.4},
 {who:'ENID',t:'I left the lamp on.',face:'sad',side:'r',cam:'place',wait:2},
 {who:'SELMA',t:'EVENING COUNT.',face:'hurt',side:'r',wait:1.2},
 {who:'SELMA',t:'Six hundred and eleven. And the cat. And ...',face:'sad',side:'r',cam:'close',wait:2},
 {who:'ILO',t:'Your phone says: Ina. One missed call.',face:'sad',side:'l',wait:1.4},
 {who:'TEO',t:'I call her back. When my hands stop.',face:'sad',side:'l',cam:'close',wait:1.8},
 {who:'SUVI',t:'Mister Teo? When will you put it back?',face:'calm',side:'r',cam:'close',wait:2.2},
 {who:'TEO',t:'...',face:'sad',side:'l',cam:'close',snd:'only_wind',wait:3}]}],
/* ================================================================= one line of help after a lost fight */
tips:{
 '15-1':'Tap a child that sits on the ground, stand beside it for a moment, then walk to the bench on the high side. While you carry a child, nobody hits you.',
 '15-2':'A rung turns red before it falls. Walk on to the right at once. A hood that stands on a falling rung falls into his net.',
 '15-3':'She blocks almost everything. Save your skills for the moment when she looks at her watch, or push her to the edge.',
 '15-4':'Tap each door that knocks. The people walk behind you by themselves. Turn your front to a white star, or the lufflings fall off your coats.',
 '15-5':'Doors that shake have somebody behind them. Carry each thing to the cart. A red floor makes you drop it, but you can pick it up again.',
 '15-6':'When the shout begins, walk into its lane and turn your front to the mouth. After "Everybody at Once" it is out of breath: use your skills then.',
 '15-7':'Stay close to Mikkel. He gets his strength back, and the rams stop at your team before they reach him.',
 '15-8':'Stand still for a moment. Suvi points at the good plank, and it shines gold. Tap that one.',
 '15-9':'Two chalk lines follow you before they open. Stand on the front side of her, away from the boats. When she waits, do not use a skill.'},
/* ================================================================= at home, on the ship */
home:[
 {who:'BRISA',if:{done:'15-3',not_done:'15-9'},face:'hurt',t:'He says that he always stands like this. He is lying, and he is smiling.'},
 {who:'BRISA',if:{done:'15-9'},face:'sad',t:'I was seventeen. They gave me a pen and said: sign here, then we can send her your letter.'},
 {who:'TEO',if:{done:'15-9'},face:'sad',t:'I fix screens. You put them back, and they work again. I did not know that a thing can be too big for that.'},
 {who:'TEO',if:{done:'15-9'},face:'calm',t:'My hands are fine. Look. Almost.'},
 {who:'OTTA',if:{done:'15-4'},face:'proud',t:'People put their best cup on the table before they left. So that the house would look nice.'},
 {who:'OTTA',if:{done:'15-9'},face:'sad',t:'Six hundred and eleven for supper. I will need a bigger pot. No jokes today, dear. Only soup.'},
 {who:'ILO',if:{done:'15-5'},face:'calm',t:'Two hundred and seven buttons. She sewed the blue one on my sleeve. She said that I look like somebody who loses buttons.'},
 {who:'ILO',if:{done:'15-9'},face:'sad',t:'I wrote the report. "Lives lost: none." Then I sat there for a long time. It does not say what was lost.'},
 {who:'ANSELM',if:{done:'15-9'},face:'sad',t:'When the low half went down, it made no sound at all. I have listened my whole life. I did not know that there is such a silence.'},
 {who:'PIP',if:{done:'15-9'},face:'sad',t:'Is it true that you counted everybody? Everybody, everybody? ... Good. That is the main thing. Is it not?'}],
/* ================================================================= the wall of the Cloud Hold, written by Selma with chalk */
journal:[
 {stage:'15-1',who:'SELMA',t:'Ten to noon. Six children on the high side. I do not know who carried them. I say thank you all the same.'},
 {stage:'15-2',who:'SELMA',t:'Noon. The captain went down the Long Ladder. There is no Long Ladder now.'},
 {stage:'15-3',who:'SELMA',t:'Four past noon. The Luck is cut. A young man has it in his hands.'},
 {stage:'15-4',who:'SELMA',t:'214 of 611. And three small clouds.'},
 {stage:'15-5',who:'SELMA',t:'A hat, a clock, a jar, a bird, a chair, a pair of small boots. I do not count things. Today I count things.'},
 {stage:'15-6',who:'SELMA',t:'431. Nobody ran.'},
 {stage:'15-7',who:'SELMA',t:'610.'},
 {stage:'15-8',who:'SELMA',t:'Suvi Oake. Here.'},
 {stage:'15-9',who:'SELMA',t:'611 of 611, and the cat. This wall fell at one o\'clock. I write it down again here, from memory.'}]};
/* all chapters in one book */
(function(){var a=window.CH1,b=window.CH15,k;if(!a||a.with15)return;a.with15=1;for(k in b.names)if(!a.names[k])a.names[k]=b.names[k];a.scenes=a.scenes.concat(b.scenes);a.home=(a.home||[]).concat(b.home);a.journal=(a.journal||[]).concat(b.journal);
if(typeof document!=='undefined'){var n=0,t=setInterval(function(){var T=window.HZAPP&&window.HZAPP.tips,q;if(!T){if(++n>600)clearInterval(t);return}clearInterval(t);for(q in b.tips)if(!T[q])T[q]=b.tips[q]},200)}})();
