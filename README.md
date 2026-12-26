<div align="center">

<p>
  <img src="assets/horizons-banner.webp" alt="Horizons: floating islands on great chains over a violet storm, and a ship with a blue lantern" width="100%" />
</p>

### **Hold the last chain. Call the crew. Learn when to let go.**

**Horizons: an offline party action RPG for Android, iPhone and the browser**

<p>
  <strong>① Walk</strong> your team into place &nbsp;·&nbsp;
  <strong>② Fight</strong> with four heroes at once &nbsp;·&nbsp;
  <strong>③ Call</strong> new ones with the Lantern
</p>

</div>

<p align="center">
  <a href="https://aaron-devx.github.io/horizons/"><img src="https://img.shields.io/badge/World%201-ready%20to%20play-brightgreen?style=flat" alt="World 1 is ready to play"></a>
  <a href="https://github.com/aaron-devx/horizons/actions/workflows/website.yml"><img src="https://github.com/aaron-devx/horizons/actions/workflows/website.yml/badge.svg" alt="Website build"></a>
  <img src="https://img.shields.io/badge/heroes-108-c79f5c?style=flat" alt="108 heroes">
  <img src="https://img.shields.io/badge/runtime-plain%20JavaScript-f7df1e?style=flat&logo=javascript&logoColor=black" alt="Plain JavaScript">
  <img src="https://img.shields.io/badge/offline-PWA-5a0fc8?style=flat&logo=pwa&logoColor=white" alt="Works offline">
  <img src="https://img.shields.io/badge/iPhone-Safari-111111?style=flat&logo=apple&logoColor=white" alt="iPhone, Safari">
  <img src="https://img.shields.io/badge/Android-7%2B-3ddc84?style=flat&logo=android&logoColor=white" alt="Android 7 or newer">
</p>

<p align="center">
  <a href="#play"><strong>Play it</strong></a> ·
  <a href="#how-a-fight-works">Fight</a> ·
  <a href="#story">Story</a> ·
  <a href="#heroes">Heroes</a> ·
  <a href="#lantern-and-net">Summons</a> ·
  <a href="#get-started">Run locally</a> ·
  <a href="#verify">Tests</a> ·
  <a href="#project-layout">Layout</a> ·
  <a href="#where-it-stands">Status</a>
</p>

---

> **Offline by design.** No account, no ads, no tracking, no energy bar, nothing to buy with real money. The Android app has no internet permission at all. Your save stays on your device, and you can copy it as text.

<p align="center"><strong>See it in action:</strong></p>

<p align="center">
  <img src="assets/demo.webp" alt="A fight on Ropewalk Field: Brisa's eyes glow, an island falls on three rope monsters, then a golden train runs through the field" width="844" />
</p>

## Play

| Device | How |
|--------|-----|
| iPhone, iPad | Open **[aaron-devx.github.io/horizons](https://aaron-devx.github.io/horizons/)** in Safari → **Share** → **Add to Home Screen** → **Add**. Start it from the new icon while you are online, best on Wi‑Fi: it saves the whole game on the phone (about 100 MB) and says when it is done. From then on it plays without internet |
| Android | Download **[Horizons.apk](https://github.com/aaron-devx/horizons/raw/main/download/Horizons.apk)** (102 MB, version 0.7.2) and open it. Android asks once if it may install apps from this source |
| Computer | Open the website, or clone the project, see [Get started](#get-started) |

On iPhone, add the icon **before** you start to play. The icon and the browser each keep their own progress. In iOS 26 and 27, **Share** is behind the button beside the address.

| Action | Finger or mouse |
|--------|-----------------|
| Walk | Tap the ground |
| Attack one enemy | Tap it |
| Turn the formation | Hold and drag: the team lines up in that direction, with the guard in front |
| Skill | Tap one of the two circles beside a hero |
| Ultimate | The ring is full and says **TAP**: tap the hero |
| Party skill | Tap the wheel in the middle |
| Auto skills, double speed | The circles **AUTO** and **x1** at the top right. Auto uses skills, but never walks for you |

## How a fight works

1. Four heroes walk and hit by themselves. You decide where they stand, which way they face and who does what.
2. A **white star** over an enemy is a question. Turn the front to it in time, and the guard blocks and makes it stumble.
3. A **red floor** is not a question. Walk out.
4. Skills cost **skill points**, which all four share. Every hit fills the ring for the ultimate.
5. An **ultimate** stops the fight for a moment: the eyes glow, then it lands. Only one at a time. The next one waits its turn.

```text
walk  →  hit  →  answer the star  →  spend skill points  →  ring full  →  ultimate
  ↑                                                                          │
  └──────────────────────── 15% health back after each group ────────────────┘
```

Every stage has one idea of its own: gather loose kites, hide from the lamps, tie your enemies up with a rope end, ring three bells from low to high to call the wind.

## Story

Captain Brisa Vantar guards the last chain of a floating island, and she is good at not letting go. Then a phone repairer from our world falls out of the sky and into the fish nets.

| World 1, Hawser Isle | Boss |
|----------------------|------|
| 1. The Cut Chain | The Winch King. He pulls because nobody told him how to stop |
| 2. Lift Oil | Mother Updraft, a gull as big as a barn |
| 3. The Low Side | Ballast, the stone that wants to help and crushes what it wants to save |
| 4. The Old Ropemill | The Great Snarl, a knot that has forgotten where its ends are |
| 5. Leave the Post | Captain Keech, who once let go of a rope |

Each chapter has nine stages, two mini-bosses and one boss. The whole plan with all 25 chapters is in **[docs/STORY.md](docs/STORY.md)** (spoilers).

| Main screen | Map |
|:--:|:--:|
| <img src="assets/main-screen.webp" alt="The main screen: Brisa on the quay at night, her team behind her, and the doors to party, heroes, bag, forge, shop and journal" width="420" /> | <img src="assets/map.webp" alt="The map of chapter 2 with the first stages on a rope" width="420" /> |

## Heroes

<p align="center">
  <img src="assets/heroes.webp" alt="The faces of all 108 heroes: 18 SSR in gold, 35 SR in violet, 55 S in green" width="100%" />
</p>

| Tier | Heroes | Has |
|------|--------|-----|
| SSR | 18 | Four skills, a trait, an ultimate. The five story heroes have eight skills |
| SR | 35 | Three or four skills, a trait, an ultimate |
| S | 55 | Three skills and a trait |

Six roles (Striker, Guard, Shooter, Caller, Binder, Healer), seven Forces (Wind, Storm, Ember, Frost, Iron, Echo, Ink), 367 skills and 53 ultimates. Five steps of awakening make a hero stronger. Eleven of the heroes are villains of the story: you can call them after you have met them.

All heroes: **[docs/HEROES.md](docs/HEROES.md)**. All 108 pieces of gear: **[docs/GEAR.md](docs/GEAR.md)**.

| Hero | Bag |
|:--:|:--:|
| <img src="assets/hero.webp" alt="Brisa Vantar's page with her painting, values and gear" width="420" /> | <img src="assets/bag.webp" alt="The bag with weapons, and the trait of an SSR anchor" width="420" /> |

## Lantern and Net

The **Lantern** calls heroes, the **Net** pulls up gear. Tickets come from playing. The odds are written on the screen.

| Tier | Chance | Certain |
|------|--------|---------|
| SSR | 3%, rises from the 31st call | Within 40 |
| SR | 17% | Within 10 |
| S | 80% | |

You can wish for one hero: half of the calls of that tier follow the wish, and after a miss the next one surely does. A hero whom you already have becomes lamp glass, and glass wakes heroes or buys a missing one.

<p align="center">
  <img src="assets/lantern.webp" alt="The Lantern with Marit Ringrose, the wish and the odds" width="720" />
</p>

## Get started

```bash
git clone https://github.com/aaron-devx/horizons.git
cd horizons
npm start
```

Then open http://localhost:5500. `npm start` is only a small web server (it needs Python 3). The game itself needs no `npm install` and no build step.

## Build

```bash
# dist/www is the finished page: one script, one style, packed pictures
npm ci && npm run build

# dist/site is the website: the same page and the parts that keep it on a phone
npm run site

# dist/Horizons.apk, signed with your own key
KEY=my.jks KEY_PASS=password.txt ANDROID_JAR=android-all.jar android/build.sh 0.7.2
```

Every push to `main` puts the website online. The Android build needs no Gradle. [`android/build.sh`](android/build.sh) names the four Ubuntu packages and the one file that it uses.

## Verify

```bash
# every stage has its ground, its enemies and their sounds
npm run check

npm install --no-save playwright

# a robot plays the real page from a new game and takes a picture of every step
node game/tools/robot.js from=1-1 to=1-3 fast=1

# weak, normal and good players go through chapter 3 again and again: tries, seconds, stars
node game/tools/camp3.js

# the website as an iPhone uses it: first visit, icon, no internet, a cut-off download, a new version
node web/test.js

# the files inside the finished app, with the internet gone
node android/try.js dist/Horizons.apk
```

[`iphone.yml`](.github/workflows/iphone.yml) (Actions → iPhone → Run workflow) starts simulated iPhones with iOS 18, 26 and 27 and does what a player does: Safari, Share, Add to Home Screen, the first stage with a finger, a tap on every screen, then the internet goes away, then a new version comes.

[`android.yml`](.github/workflows/android.yml) (Actions → Android → Run workflow) installs the app on simulated phones with Android 12, 14 and 16. The one with Android 12 is as weak as a cheap phone: 2 GB of memory, 720 x 1600 dots.

## How it works

```text
data, stages, enemies  →  core.js  →  engine.js  →  battle.js  →  view.js
 (plain tables)            (levels,    (the fight,    (buttons,     (one canvas:
                            gear,       60 steps a     touch,        places, figures,
                            summons)    second)        hints)        effects)
```

- The rules know nothing about drawing or sound, so whole campaigns also run in Node. That is how the balance is checked.
- Music and sounds are calculated by programs in [`sound/tools`](sound/tools) and [`game/tools/music`](game/tools/music).
- The build packs small pictures together and leaves out everything of chapters that are not open yet.

More in **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)**.

## Tech stack

| Layer | Technology |
|-------|------------|
| Fight, rules, saves | Plain JavaScript without a DOM |
| Picture | Canvas 2D for the fight, HTML and CSS for the menus |
| Sound and music | Web Audio, files made with numpy and scipy |
| iPhone | Website with a service worker that keeps every file |
| Android | One WebView activity in Java, no permissions |
| Hosting | GitHub Pages |
| Build | esbuild |
| Tests | Node, Playwright with Chrome, simulated iPhones and Android phones |

## Project layout

| Path | Role |
|------|------|
| `game/` | The game: page, scripts, styles, music and sounds |
| `game/a/` | Pictures and fonts |
| `game/screens/` | Menus: heroes, bag, forge, shop, map, Lantern, Net … |
| `game/tools/` | Build, checks, robot, balance, music |
| `design/` | Tables of all five worlds: chapters, enemies, bosses, people, skills |
| `sound/tools/` | Programs that make the sounds |
| `web/` | The website: icons, first page for iPhone and Android, offline part |
| `android/` | The Android app |
| `docs/` | Architecture, rules, story, heroes, gear |
| `assets/` | Pictures of this page |
| `download/` | The Android app, ready to install |

## Where it stands

| Part | State |
|------|-------|
| World 1, chapters 1 to 5 (45 stages) | Ready to play |
| Heroes, gear, summons, bag, forge, shop, material stages | Ready |
| Chapters 6 to 22 | Rules, texts, music and sounds are written. The pictures are missing, so the build leaves them out |
| Chapters 23 to 25 | Planned |
| Spoken lines | A trial voice for Brisa in English. More voices and Japanese are planned |

## Credits

- Alegreya Sans and Alegreya Sans SC, SIL Open Font License ([`game/a/OFL.txt`](game/a/OFL.txt))
- [esbuild](https://esbuild.github.io), MIT, only for the build

## License

No LICENSE file yet. Do not treat this as MIT.

---

<p align="center">
  <a href="https://aaron-devx.github.io/horizons/">Play</a> ·
  <a href="https://github.com/aaron-devx/horizons/raw/main/download/Horizons.apk">Download</a> ·
  <a href="https://github.com/aaron-devx/horizons/issues">Issues</a> ·
  <a href="docs/ARCHITECTURE.md">Architecture</a>
</p>

<p align="center"><sub>© Aaron Mecate</sub></p>
