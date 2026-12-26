# Architecture

Plain JavaScript, no framework, no network. Each file is a classic script with one global. The page is drawn on one canvas for the fight and with HTML for everything else.

```text
data.js, stages*.js, foes*.js        rules*.js             ch*.js
 (heroes, gear, stages, enemies)      (one idea per stage)  (story)
          │                                │                   │
          ▼                                ▼                   ▼
core.js ──► fightSetup ──► engine.js ──► battle.js ──► view.js      talk.js
 (levels, gear, summons,    (the fight,   (buttons,     (canvas:     (scenes and
  shop, rewards)             no drawing)   touch, hints) figures, places) speech bubbles)
          ▲                                │
          └──────────── finish ────────────┘         app.js joins everything, save.js keeps it
```

`engine.js`, `core.js`, `rules*.js`, `stages*.js` and `foes*.js` know nothing about drawing. The same files run in Node, so the balance tools play thousands of fights without a browser.

## Files in `game/`

| File | Global | Role |
|------|--------|------|
| `index.html` | | Loads every file in order, with the picture of the start |
| `app.js` | `HZAPP` | Flow of the game: story, party, fight, result, what opens when |
| `page.js`, `kit.css` | `HZP` | Screens, buttons, portraits, touch, size of the page |
| `core.js` | `HZCORE` | Rules outside the fight. All functions: [RULES_API.md](RULES_API.md) |
| `duties.js` | `HZDUTY` | Pip's list: five jobs a day and long goals |
| `data.js` | `HZDATA` | Heroes, gear, chapters, shop and material stages |
| `gear.js`, `traits*.js` | `HZGear` | Values, effects and traits of gear and heroes |
| `engine.js` | `HZ` | The fight: 60 steps a second |
| `stages*.js`, `foes*.js` | `HZSTAGES`, `HZFOES` | Stages and enemies of each chapter |
| `rules*.js`, `farmrules.js` | `HZRULES` | The small rule that makes each stage different |
| `battle.js`, `battle.css` | `HZBattle` | Panels, touch, hints, ultimate pictures, pause |
| `view.js`, `fx2.js`, `ult*.js` | `HZV` | Canvas: places in five layers, figures, effects, ultimates |
| `things*.js` | `HZTHINGS` | Things that stand or lie in a stage |
| `call.js`, `haul.js` | `HZCall`, `HZHaul` | The two summon scenes: Lantern for heroes, Net for gear |
| `talk.js`, `ch*.js` | `HZTalk`, `CH1` | Story scenes and their texts |
| `sfx2.js`, `sfx_map.js`, `voice.js` | `SFX` | Sounds, music, spoken lines |
| `save.js` | `HZSAVE` | The saved game and its copy as text |
| `screens/` | | One script and one style for each screen |
| `a/` | | Pictures and fonts |

A chapter `N` consists of `chN.js`, `stagesN.js`, `foesN.js`, `rulesN.js`, `thingsN.js`, `sfx_chN.mp3` and its music. The last chapter that players can reach is set in `app.js` (`'2-9':'5-9'`). The build leaves everything of later chapters out.

## Size

- **540 units are the height of the screen**, the width is 900 to 1260 units. A tablet is 900 x 675. An upright phone gets the page turned.
- Smallest text 15 units, touch areas 48 units or more.
- For cheap phones: no blur behind panels, no moving shadows or filters, only `transform` and `opacity` move. Lists show at most 60 pictures at once.

## The fight

```js
const C = HZCORE.init({ ...HZDATA, HZ, HZGear }), g = HZ.fight(C.fightSetup(save, '1-3').options);
g.order({ type: 'go', x, y });      // the finger
g.step();                           // one sixtieth of a second
for (const e of g.events) …         // what happened, for the picture and the sound
g.events.length = 0;
```

| Order | Effect |
|-------|--------|
| `go {x,y}`, `next` | The team walks there, or on to the next fight |
| `focus {enemy}` | Everybody attacks this one |
| `aim {on}`, `hull {x,y,dir}` | Hold and drag: the team takes its formation in this direction |
| `skill {hero,slot}`, `ult {hero}`, `party` | Skills |
| `auto {on}` | Auto skills. It never walks and never uses an ultimate |

An order gives `{ok:true}` or `{ok:false, why}`.

**Places.** A tile is 40 pixels wide, 26.4 deep and 32 high. People walk in a band of 7.6 tiles. Five layers move at their own speed: `sky` 0.1, `far` 0.25, `mid` 0.6, `ground` 1, `front` 1.25. The ground is made of five pieces that fit in every order.

**Levels.** Chapter `c` starts at level `2c-1`. Stages 1 to 4 have that level, 5 to 8 one more, 9 two more. An enemy of level `L` has health `270 + 61(L-1)`, attack `35 + 6.6(L-1)` and defence `10 + 1.5(L-1)`, each times its own value.

**The rule of a stage** is an object with hooks:

```js
HZRULES['1-4'] = { attach(g) { return {
  spawn(group, i) {}, wake(group, i) {}, more(i) {}, hold() { return false; }, clear(i) {}, step(dt) {}, die(e) {},
  damage(h, e, n, src, crit) { return n; }, hurt(h, e, n, how) { return n; }, skill(h, slot, c) {}, star(e, attack) {}, turned(e, attack) {}, red(q, hit) {},
  end(won) { return [1, 0, 1]; }          // the three stars
}; } };
```

`hold()` gives true while a fight place is not finished yet. Things of a stage go into `g.things` as `{kind, x, y, state, t}`; `things*.js` draws them.

## The website

`web/build.js` takes the finished page and adds icons, a description, `web.js` and `sw.js`. The game itself does not know about them. It has three small places where they join in: `index.html` waits for `HZ_BEFORE`, `page.js` sends `hz:screen`, the settings show `HZWEB.line()`.

| File | Role |
|------|------|
| `web.js` | In the browser of a phone: how to get the icon. From the icon: brings every file, shows how far it is, goes on after a cut |
| `sw.js` | Answers from the phone. Each file lies there under its name and check sum |
| `test.js` | Plays all of this with a pretended iPhone and a pretended bad connection |
| `iphone/` | The same steps on a simulated iPhone (`iphone.yml`): `Steps.swift` is the finger, `play.js` says what it does and checks the result, `serve.js` is the website, `robot.js` the player that fights. `online.js` compares the website online with its list of files. `live.js` plays the address that is online instead (workflow input `address`): the pictures show the result |

- `web/build.js` writes a list of all files with their check sums into both scripts. A file with other content is never kept, for example the login page of a hotel Wi‑Fi.
- A new version fetches only what has changed, completely, before it takes over. A running fight is never interrupted.
- An iPhone can start a game from the icon with a height that leaves out the bar of the clock. `HZGLASS` in `index.html` takes the height of the glass then, so no dark strip stays at the bottom.
- Safari draws every layer of the page in its full size before `transform: scale()` makes it smaller. On an iPhone every layer had twice the dots that the glass can show, and the main screen needed 710 MB of graphics memory. `page.js` therefore uses CSS `zoom` in Safari (`P.scaled`, `P.zoom()`), and `scale()` in all other browsers. Soft lights are drawn small and stretched. The main screen needs 300 MB now. `?zoom=1` shows Safari's way in Chrome, `?zoom=0` switches it off. Ask for the place of an element with `HZP.rect(element)`: older versions of Safari answer in other units. An iPhone does not make the words smaller together with their part, because the page switches its own text sizes off (`text-size-adjust: none`). There `page.js` gives the size of the words in per cent (`P.letters()`). `web/iphone/letters.js` compares every word on every screen with the right size.
- An iPhone without a home button keeps a strip at the lower edge of the glass for its own bar. `page.js` makes the unit a little smaller there, so that the 540 units of a screen end above the strip. `--lo` is the height of the strip: pictures and ropes that must reach the edge of the glass add it. To see it in Chrome, give the element `.probe` a padding like `0px 62px 20px`, or start the robot with `safe=0,62,20,62`.
- Safari keeps the memory of a canvas for long after the canvas is gone. `HZP.free(element)` empties every canvas below an element. Screens and fights do this when they close, and all main screens share one WebGL canvas.
- All websites of one GitHub account share one storage. So the name of the box begins with `horizons-`, and only this box is touched.

## The saved game

One plain object: heroes with level, awakening, two skills and four places for gear; the bag; the party; stars and best times of each stage; what is seen; Lantern and Net with their counters; shop, duties, settings. `core.js` makes it (`newGame`), repairs it (`load`) and writes it as text (`save`). `save.js` keeps it on the device, with an older copy beside it. In the settings the player can copy it as text and paste it on another device.

## Sound

`sound/tools` and `game/tools/music` calculate every sound and every piece of music from numbers and notes, with numpy and scipy. There are no recordings in it. `SFX.play(name)` takes a sound from one of the packed files, `SFX.music(name)` changes the piece with a cross-fade.

## Tools

| Command | What it does |
|---------|--------------|
| `npm run build` | One script, one style, packed pictures → `dist/www` |
| `npm run check` | Every stage has ground, enemies and sounds |
| `node game/tools/robot.js from=1-1 to=1-3 fast=1` | A robot plays the real page and takes pictures |
| `node android/phone.js dist/Horizons.apk phone` | The app on an Android emulator (`android.yml` starts three): the first stage by touch, every screen, a hero call, away and back, closed and started again with the same save |
| `node game/tools/camp3.js` | Weak, normal, good and idle players go through chapter 3: tries, seconds, stars |
| `node game/tools/farm_test.js` | The same for the material stages |
| `node game/sim.js heroes` | Every hero in calculated fights |
| `node game/tools/see.js name 's=bag&save=rich'` | A picture of one screen |
