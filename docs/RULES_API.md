# core.js: the rules outside the fight

```html
<script src="engine.js"></script><script src="gear.js"></script><script src="core.js"></script><script src="data.js"></script>
```
```js
const C = HZCORE.init({ ...HZDATA, HZ, HZGear, ready: ['brisa', 'teo', 'otta', 'marit'], lastStage: '1-9', stages: {} });
let S = saved ? C.load(saved).S : C.newGame(Date.now());      // S is plain data, format: ARCHITECTURE.md
localStorage.x = C.save(S);                                   // after every call that changes S
```
- `data.js` holds `window.HZDATA` (heroes, villains, gear, chapters, shop, farm).
- `ready` = ids of heroes with a finished picture (nothing = all). `C.setReady(list)` later. `lastStage` = last stage that is built. `stages` = `{'1-1': stage for the engine}`. Without it, `fightSetup` builds a simple one from `chapters.json` (groups only, no ground shape).
- Start table (who joins, what opens when, gifts): `START` at the top of `core.js`. Other numbers: `TUNE`.
- **Every function that changes S** returns `{ok:true, ...}` or `{ok:false, why}`. `why`: `coins wicks floats glass scrap material` (missing), `locked` (not yet open), `soon` (not built yet), `max`, `owned` (you have it, or for heroes: you do not have him), `unknown`, `sold`, `needs`, `breakthrough`, `level`, `family`, `slot`, `double`, `best` (nothing better), `empty`, `stars`, `step`, `copy`, `kept`, `two`, `party`, `place`, `number`, `result`.
- More fields in S than in ARCHITECTURE.md: `got, choose, looks, crates, pending`, `lantern.sure`, `lantern.wait`, `isNew` of a hero. `mats` in prices and gifts use ids: `tarred_hemp`. `C.giveText(giveOrPrice)` → `[{what,n,text:'5 tarred hemp'}]`.

## Game
| Function | Result |
|---|---|
| `newGame(seed)` · `save(S)` | S · text |
| `load(text)` | `{ok, S, fresh, fixed:[what was repaired]}`. Broken text: `ok:false` and a new game in S |
| `isOpen(S, part)` | true or false. part: `bag shop farm lantern net partySkill forge` |
| `hints(S)` | `{open:{part:bool}, map, heroes, bag, party, lantern, net, forge, shop, farm}`: 0 = no light, else how many |
| `nextStep(S)` | `{text, go:'map|lantern|net|party|bag|heroes|farm', id}` |
| `markSeen(S, what, id)` | what: `hero`, `item` (uid), `items`, `shop`, `scene` |

## Heroes
| Function | Result |
|---|---|
| `heroList(S)` | short cards of all heroes, own ones first: `{id,name,tier,force,role,own,ready,lv,aw,isNew,place,power}`. Locked villains are not in it |
| `villainList(S)` | locked villains: `{n,tier,force,role,hint,near}`, no name |
| `heroInfo(S, id)` | `{own,name,tier,force,role,family,about,lv,xp,need,aw,awaken:{step,glass,can,text},stats:{attack,health,defence,crit,critDamage,more:{skill_power..}},power,gear:{weapon,armour,acc1,acc2},trait,ult:{name,text,open,at},skills:[{i,name,kind,points,wait,text,at,open,slot}]}`. slot 0 or 1 = in use, -1 = not. Locked villain: `{locked:true,hint,tier,force}` |
| `setSkills(S, id, [i, j])` | numbers or names of two skills |
| `awaken(S, id)` | `{aw, glass, text, before, after}` |
| `buyWithGlass(S, id)` | a missing hero for 10, 40 or 120 lamp glass |
| `addXp(S, ids, amount, stageLevel)` | `{heroes:[{id,gain,from:{lv,xp,need},to,up,opens:[names]}], ship:[same], lifted:[ids]}` |

## Party (place 0 bow, 1 port, 2 star, 3 stern)
| Function | Result |
|---|---|
| `setPlace(S, place, idOrNull)` | `{party, lead}`. A hero who stands elsewhere changes places |
| `setParty(S, [4 ids], lead)` · `setLead(S, id)` | same |
| `partySkills(S)` · `setPartySkill(S, id)` | `[{id,name,open,after,on}]` |
| `partyCheck(S, stage)` | `{ok, party (who really goes), story (true: the story chose), level, partyLevel, low, power, noGuard}` |
| `bestParty(S, stage)` | a proposal `{party, lead, same}`. It changes nothing |

## Gear
| Function | Result |
|---|---|
| `gearList(S, {slot, hero, free})` | short cards, best first: `{uid,id,name,tier,slot,lv,temper,lock,isNew,by,main,second,worth}` |
| `gearInfo(S, uid)` | `{name,tier,slot,lv,temper,lines:[{stat,name,says,now,next,text}],effect:{text},trait:{name,text,max,tip},text,look,story,by,price:{coins,tarred_hemp},can,why,breakNext,temperNext:{copy,scrap,can,last},scrap}`. **breakNext true: show "breakthrough"** |
| `itemInfo(id, level, temper)` | the same card for an item that is not in the bag |
| `levelUp(S, uid, steps)` | `{from,to,steps,paid,why,before,after}`. Stops at 10, 20 ... or when something is missing |
| `breakthrough(S, uid)` | `{from,to,paid,before,after,opensTo}` |
| `temper(S, uid, 'copy'|'scrap'|nothing)` | `{temper,paid,last}`. A higher level of the copy is kept |
| `handOver(S, uidA, uidB)` | the levels change places |
| `wear(S, hero, uid, slot)` | `{slot,off,from,before,after}`. slot may be left out |
| `takeOff(S, hero|'ship', slot)` · `lock(S, uid, on)` | `{off:[uids]}` · `{lock}` |
| `tryOn(S, hero, uid, slot)` | `{before, after}` for the comparison. It changes nothing |
| `wearBest(S, hero)` | `{changed:[{slot,on,off}],before,after}` |
| `spareList(S)` · `scrap(S, uids)` | uids that nobody needs · `{scrap,gone,kept}` |
| `scrapList(S)` · `buyWithScrap(S, itemId)` | Jory's Corner: missing items `{id,name,tier,scrap,can}` · `{scrap,item}` |
| `forgeList(S)` · `forge(S, itemId)` | `{id,name,price,own,can,why}` · `{paid,item:{uid,id}}` |

## Fight
| Function | Result |
|---|---|
| `mapList(S)` · `stageInfo(S, id)` | chapters with stages `{id,name,kind,level,open,soon,cleared,stars,best,now}` · goal, star texts, enemies, `give` |
| `fightSetup(S, id)` | `{options, party, heroes:[{id,place,lv,skills,ult,stats}], partySkill, first, stars, had}`. **`HZ.fight(C.fightSetup(S,id).options)`**. `partySkill` null = hide that button. The own level and the awakening of each hero are already in his values. `options.places` = bow, port, star, stern as the player set them (not in 1-1 to 1-4 the first time: the story places them) |
| `finish(S, id, {won, sec, stars:[1,0,1]})` | stars may be the engine's `result.stars`. `{won,first,stars:{got,fresh,all,record,best},coins,wicks,floats,glass,scrap,mats,xp,heroes:[{id,gain,from,to,up,opens,before,after}],ship,items:[{uid,id,tier,name,scrap}],joined,opened:[{id,text}],partySkills,villain,choose,chapterStars,next,before,after}`. Lost: `won:false`, nothing changes. **Call it once for each fight** |
| `chooseList(world, S)` · `chooseGift(S, itemId)` | when `S.choose` is not empty: `S.choose[0]` is the world (0 = any) |

## Lantern and Net
| Function | Result |
|---|---|
| `lanternPool(S)` · `netPool(S)` | `{open,SSR:[ids],SR,S,names (who can be chosen),odds,ssrNow,srIn,ssrIn,named,sure,tickets,wait}` |
| `setNamed(S, 'lantern'|'net', idOrNull)` | the chosen name |
| `callLantern(S, 1..10)` | `{list:[{id,name,tier,isNew,glass,villain,named,summon,lv}],best,glass,left}`. **Save, then play the animation.** `S.pending` holds the result until `pullSeen(S)`, also after a restart |
| `pullNet(S, 1..10)` | `{list:[{uid,id,name,tier,isNew,scrap,named}],best,scrap,left}` |
| `history(S, box)` | the last 100, newest first |

## Shop and material stages
| Function | Result |
|---|---|
| `shopList(S)` | `{keeper,open,shelves:[{id,name,items:[{id,name,text,give,price,or,left,renewText,can,why,crate:[{percent,left,give}],count}]}]}` |
| `buy(S, itemId, {hero, or})` | like a gift: `{paid,left,coins,...,items,looks,heroXp,step,before,after}`. `hero` reads a book. `or:true` pays the second price |
| `farmList(S)` | `[{id,name,text,place,rule,open,after,stars,steps:[{n,level,give,first,open,why,stars,best,again}]}]` |
| `farmSetup(S, id, step)` · `farmFinish(S, id, step, result)` | like `fightSetup` and `finish`. The rule is in `options.stage.rule` |
| `farmAgain(S, id, step)` | the reward without a fight, with three stars, 3 times for each stage until the next chapter boss (`why: 'again'` when none is left; `farmList()[i].againLeft`). It does not count for new stock |
