# Palabritas — notes for Claude

A Pokémon Gold/Silver-style game for learning **Latin American Spanish**. Palabritas level up by learning
words: every attack, defense and catch is a Spanish challenge (tap, write, listen, speak). TypeScript +
Canvas + Vite, no framework. Played mostly on an Android phone; live at
https://erikssonjoakim12.github.io/palabritas/ (GitHub Pages deploys on every push to `main`).

The user is a Spanish beginner (Duolingo) who loves Gold/Silver. They play and give feedback; they
decide the big things and trust you with the rest.

**Read first:** [ROADMAP.md](ROADMAP.md) (where the game is going, and how a region is built) ·
[plans/](plans/README.md) (what to build next, in detail) · [LEARNING_PLAN.md](LEARNING_PLAN.md) (how levels map
to Spanish) · [BIOMES.md](BIOMES.md) (animals per region) · [GAME_DESIGN.md](GAME_DESIGN.md) (how it plays).
Plans for finished work are removed once built: the code is the truth.

## Commands

| | |
|---|---|
| `npm run dev` | dev server (the user runs their own for the phone: never stop it) |
| `npm run art` | the art review page (`/art.html`): every sprite, tile and map. Every dev page has a bar of links to the others (`src/dev/page.ts`) |
| `npm run world` | the world map (`/mundo.html`): every town and route stitched together, to zoom and scroll |
| `npm run wild` | the wild Palabritas (`/salvajes.html`): where each one lives, at which levels and how often, on a small world map |
| `npm run music` | the music page (`/musica.html`): every song and jingle, with voices to mute |
| `npm run words` | the dictionary (`/palabras.html`): every word and phrase, its lists and levels, who learns it |
| `npm run battles` | the battles page (`/batallas.html`): every trainer in battle order (`BATTLE_ORDER` in trainers.ts) with a chart of the level curve, and every Palabrita's base stats and moves |
| `?demo=niebla` | the fog demo (region 6, plans/cadejos.md): starts in the fog's story with your name, saves nothing (`G.demo`) |
| `npm run typecheck` / `npm run build` | |
| `npm test` | every browser test; `npm test -- cave maps` runs some. Uses a dev server on **port 5181**, starting and stopping its own if none is there |

## Rules

- **Tests are always silent.** Start browsers only through `tools/browser.mjs` (muted, speech stubbed).
  The user once heard the game speak Spanish from the PC speakers during a test.
- **Only stop servers you started**, and only on port 5181. Never touch other ports.
- **Commit and push** finished, tested work (the user is used to that), with the attribution line the system
  gives you. Never commit the user's notes in `art-src/*.txt` unless asked.
- **Never break saves.** Changing ids, maps or flags needs a migration in `migrate()` (src/game/state.ts).
- **Spanish:** Latin American, natural, beginner-friendly at low levels. Every line has English for the EN
  button. `{o/a}` adapts to the player's gender (`list{o/a}` → lista/listo). Accept natural variants
  (`|` in content lines). When unsure of a regionalism, choose the neutral Latin American form.
- **Swedish:** the player can learn through Swedish instead of English (TRADUCCIÓN in AJUSTES). Swedish lives in
  `src/data/sv/`, keyed by the Spanish it translates (src/lang/gloss.ts says how other text is keyed); a line built
  while playing carries its own (`sv:`, or a third element in `[es, en, sv]`). Every line has its Swedish: give new
  lines theirs too. `node tools/sv.mjs` shows what's missing, `npm test -- swedish` checks nothing is left behind.
  Place names stay Spanish; a medal is «Brisa-medaljen».
- **Look:** strict Gold/Silver style with original art. Every color lives in `src/style/colors.ts`; tile,
  people and Palabrita art are rows of characters in `src/style/`. Keep new art in those palettes.
- **Code:** match the surrounding style. Clean, reusable, no copy-paste: if two places need it, make a
  helper. Comments explain *why*. Names (towns, people, Palabritas) live in one place in the data so they're
  easy to change.
- **New Palabritas** only as planned in `plans/palabritas.md`, or when the user asks. The user designs the
  real art; use placeholder drawings until then.
- Write numbers the user proposes down, but **double-check the arithmetic**: they've said theirs can be off.

## Where things are

| Area | Files |
|---|---|
| Start-up, dev hooks (`window.__game` for tests) | `src/main.ts`, `src/title.ts` |
| Game state, saves, migrations, flags | `src/game/state.ts` (`flag()`, `setFlag()`, `G.save`) |
| Learning: mastery, reviews, picking questions | `src/game/learning.ts`, `src/game/curriculum.ts` |
| Spanish content | `src/data/content/` (core list, one file per theme, practice topics) |
| Translation (English or Swedish) | `src/lang/gloss.ts` (`gloss`, `meaning`, `native`...), `src/data/sv/` (the Swedish), `tools/sv.mjs` (what's missing) |
| Palabritas, moves, types | `src/data/species.ts`, `src/data/types.ts` |
| Trainers, items | `src/data/trainers.ts`, `src/data/items.ts`, `src/game/bag.ts` |
| Maps (every town, route, interior) | `src/world/maps/`: one file per region (`region1.ts`...), `kit.ts` (tile legend, types, shared rooms), `index.ts` |
| Scripts (every NPC, quest, trainer talk) | `src/world/region1.ts`...`region4.ts`, `region6.ts` (Villa Bruma and the fog), `region7.ts` (Ruta 11, Puerto Rayo), `region8.ts` (Ciudad Ceniza) (one file per region), `src/world/scripts.ts` (what every town shares: the Palacentro, shop and box, gates, items on the ground, Surf, Fly, Cut, fishing; and the registry) |
| Script building blocks (talking, trainers, gym leaders, Lucas, gifts, questions) | `src/world/flows.ts` |
| Overworld engine: walking, ledges, doors, gates, encounters, drawing | `src/world/world.ts`, `src/world/layout.ts`, `src/world/ambient.ts` (the small movements: footprints, ripples, splashes, landing dust, birds, chimney smoke, waves) |
| Battles | `src/battle/battle.ts` (the battle: turns, answers, damage, catching), `stage.ts` (what's drawn and how it moves), `hud.ts` (the name and PS boxes) |
| Music | `src/audio/music.ts` (the player), `src/data/music.ts` (the songs, which plays where), `src/audio/bgm.ts` (the game's music: maps, battles, jingles, quieter for Spanish) |
| Dialog, menus, challenges | `src/ui/textbox.ts` (`say`, `info`), `src/ui/menu.ts` (`menu`, `ask`), `src/ui/challenge.ts` |
| Start menu, town map | `src/ui/startmenu.ts`, `src/ui/townmap.ts` (START → MAPA: the outdoor world, one pixel per tile) |
| Tile logic (solid, kinds, auto-edges) / tile art | `src/art/tiles.ts` / `src/style/tiles.ts` |
| People and objects | `src/style/people.ts` (heads, bodies, `LOOKS`, `OBJECTS_ART`), `src/art/portraits.ts` (battle portraits) |
| Palabrita art | `src/style/palabritas.ts` (the user's art), `src/art/creatures.ts` (placeholder drawings) |
| Dev pages (art, world map, wild Palabritas, battles, words, music) | `src/dev/` (`page.ts`: what they share; a new page goes in its `PAGES` and in vite.config.ts) |
| Browser tests / tools | `tests/` (see below), `tools/` |

## Recipes

**Route numbers:** the routes after the Cueva del Eco were renumbered (the user): map ids `ruta5`…`ruta11` are shown
as Ruta 4…10 (the cave is `ruta4`, shown as Cueva del Eco). Ids stay as they are, for saves.

**A map** (in its region's file in src/world/maps/; a new region gets a new file, added in `index.ts`). Each row
is a string of tiles (legend at the top of `kit.ts`).
- **Outdoor** maps join seamlessly through `connections: { left: { to, offset } }`. The other map must
  connect back with the opposite direction and `-offset`. Put walkable tiles on both sides of the seam.
  `border` sets the tile drawn around the map (default: trees). The game draws every map within a few tiles
  of the current one in the world, connected or not. A `scenery: true` connection only places a map in
  the world (a mountain beside a route), and nobody walks across it. The maps form one loop: shortening a map
  on it moves everything past it, so another map on the loop must make up the rows (`npm test -- maps` checks
  the loop closes and nothing overlaps).
- **Holes:** maps are rectangles, but outdoors a space (`' '`) is a hole: not part of the map, solid, and
  whatever map lies there in the world shows through (Ruta 3's south-west corner is the river). Two maps may
  overlap only where one of them has holes.
- **Interiors** have `outdoor: false`, an exit mat `m` on the bottom row and `exit: { to, x, y }`. Reuse
  `casa(id, name, exit, npcs, { rows: HOUSES.cocina })` (give neighbors different `HOUSES` layouts), `tienda()` and
  `centro(id, exit, extraNpcs)`.
- **Doors:** `doors: [{ x, y, to, tx, ty, dir? }]`. You arrive at (tx, ty) facing `dir` (default up).
- **Caves:** `encounters.everywhere: true` makes every step count as tall grass.
- **Check your work:** `npm test -- maps` checks every map (connections both ways, doors, NPCs, gates, and
  that every way out is reachable). Then look at the map on the art page (Maps) and the world map page.

**A trainer:**
1. Add `TRAINERS[id]` (name with its kind, e.g. 'Exploradora Daniela'; `defenseMode`; team).
2. Add an NPC: `{ id, x, y, look, dir, script: id, sight }`. Sight is how many tiles ahead it sees you, so
   put it where the path can't avoid its line of sight.
3. Add a script: `id: fight(id, intro, defeated, after)`. Each line is `[es, en]`.

A beaten trainer sets `beat:<id>`. Add it to `BATTLE_ORDER` (trainers.ts) where you meet it: the battles page shows the curve.

**A gate guard** (blocks a road until something happens): a `gates` entry on the map, with `opens()`, the
guard's spot, where they wait once the road is open, the road tiles, where you're sent back, and their lines.
No script needed.

**Fog** (region 6): a `fog: 'patch'` map with `fogPatch` is a grid of patches; while the fog lasts, src/world/region6.ts
decides where stepping into the next patch leads (`fogView`: how far you see; the fog is drawn in src/art/fog.ts); `fog: 'edge'` rolls in at a map's top.
**A dark room:** `dark: () => radius` on a map (the temple's third floor: more light with every torch, 0 = lit).
**Someone following you** (Tomás): `setFollower({ look, script })` (kept in the save). **Animals** that walk about
(the Cadejos): `ANIMALS` in style/people.ts, used as a `look`. NPCs can wake when you come `near` and `glow` through
the fog. A map's `wakeUp` script can wake you somewhere else after fainting; `encounterZones` give part of a map its
own wild Palabritas.

**Field moves** (Surf, Cut, Fly, Strength): who can and how many medals in `FIELD_MOVES` (src/data/species.ts); Fly's towns
(`src/world/fly.ts`: every town with a Palacentro, once you've been there, `G.save.visited`); a water map's
wild Palabritas while swimming in `surf`. **Boulders** (Strength, 7 medals): `boulder(id, x, y)` in a map's NPCs; with Strength on (A on a boulder, or FUERZA), walking into one pushes it, and `G.save.boulders` keeps where it is until you leave the map (then they all go back, like Gold/Silver). **A storm** over a map: `storm: true` (rain and soft lightning, src/art/storm.ts); `storm: 'night'` with `night: true` is a very dark night the lightning lights for a moment (the lighthouse's lake; `night` can be a function: dark only while the light is out), and `lampOut` puts out a lighthouse's lamp. Walking or swimming off an edge with no connection (or into a hole) goes
into whatever map is there in the world.

**An item on the ground:** `itemBall(id, x, y, itemId)` in the map's NPCs. It's picked up once (flag
`item:<id>`).

**A wild Palabrita table:** `encounters: { rate, table: [{ sp, min, max, w }] }` (w = weight).

**A Palabrita:**
1. Add it to `SPECIES` (src/data/species.ts): types, `theme`, base stats, 4 moves (choose/type/listen/speak),
   catchRate, dex in Spanish and English.
   Move levels (the user's guide): weaker Palabritas learn more moves earlier, stronger ones later. The default is
   listen at 6 and speak at 10; the starters learn theirs at 10 and 16 (`STARTER_MOVES`: the 4th only once evolved).
2. Evolved forms use `evolution(from, level, {...})`: they keep the family's theme, moves and words.
3. Art: a placeholder drawing in `DRAW` (src/art/creatures.ts) until the user's art arrives.
4. Add it to `DEX_ORDER` (src/data/species.ts), next to its family.
5. `npm test -- data` checks it.

**The user's art** (PNG front + back, any size):
1. If it's upscaled, shrink it first: `node tools/unscale.mjs in.png out.png <cell size>`.
2. Then `K=16 node tools/exact.mjs <id> front.png back.png` prints an entry for `src/style/palabritas.ts`,
   with the colors matched to the master palette.
3. Check it on the art page. `tools/depixel.mjs` and `tools/fit.cjs` handle messy AI "pixel art".

**A theme** (a family's vocabulary):
1. Write one file in `src/data/content/` with one list, easiest first: 27 words (levels 2–10), then 40 short
   phrases (11–20), then sentences (3 per level from 21). 157 lines reach level 50 (every theme has that now).
2. Lines look like `'el perro | el can = the dog'` (the first form is shown; the others are accepted too).
3. Import it in `index.ts` and add it to the `LATER` list (new lists never move words existing Palabritas have).
4. The same Spanish in two lists must have the same English (`npm test -- data` checks it).

The same Spanish in two lists is one shared item, which is fine and intended.

**A tile:**
1. Add an entry to `TILES` (src/art/tiles.ts): solid?, kind, ledge, look text.
2. Add a case in `render()`.
3. Add its art in `ART` (src/style/tiles.ts). Its palette goes in colors.ts.
4. Add its name in `TILE_NAMES` (src/dev/art.ts) and in the legend in maps/kit.ts.

Edges that join up with their neighbors (roofs, rock) are computed in art/tiles.ts.

**A person's look:** `LOOKS` in src/style/people.ts, as a head + body + clothing color. A new head needs
rows for down/up/side, a case in `src/art/portraits.ts` (`hairFront`/`hairBack`), and `isMaleLook` if it's
male. **An object:** `OBJECTS_ART` (people.ts) + `OBJECT_PALS` (colors.ts). An object without a `script` is
decoration: facing it reads the sign on its spot (museum pieces: `exhibit()` in maps/kit.ts).

**A script or quest:**
- Add a function in its region's file (src/world/region1.ts...) and list it in the region's record (`REGION1`...).
- The building blocks are in flows.ts; use them rather than writing the steps again:
  - talking: `lines()`, `as(look, ...)` (someone else speaks), `talk(...)` (the same lines each time),
    `sayOrMime(line, mime)` (on a muted map: «…» and what they act out),
    `cutTo(line, map, x, y, dir)` («Esa noche...»);
  - Spanish: `practice(spec)` (a challenge that counts toward mastery), `practiceUntilRight(spec, retry)`,
    `question()` and `untilRight()` (multiple choice, optionally read aloud), `crossOut()` (multiple choice where each
    wrong pick is explained and crossed out: always solved in the end);
  - rewards: `gift(id, n, es, en)`, `pay(n)`, `receiveMon(sp, level)`;
  - battles: `fight()`, `gymLeader(id, {...})`, `rivalBattle(id, outro, gloat)` (Lucas), `blackout()`.
- Plus `say()`, `info()`, `ask()`, `menu()`, `chooseText()`, `warp()`, `scriptedStep()`, `setFlag()`,
  `addItem()`. Content items: `wordItem(es, en)` (the real item when there is one).
- Name flags after what happened (`michiFound`, `medalBrisa`) and keep them in one script where possible.
- Quest challenges should use real items from the core or themes where possible, so answering counts toward
  mastery.

## Tests

`tests/*.test.mjs`, one per feature, on the helpers in `tests/lib.mjs`:

```js
const t = await start('cave');                            // a silent, phone-sized tab
await t.fromSave({ map: 'ruta4', x: 5, y: 30, party: [['gotita', 15]], flags: { medalBrisa: true } });
await t.walk('up', 3);                                     // stops early when someone talks
const r = await t.play();                                  // reads dialog, answers, fights... until done
t.check('Raúl battles', r.said.some((x) => x.includes('Raúl')));
await t.end();                                             // ✓/✗ per check, exit code
```

- `t.play({ choose, right, answers, choices, until })` drives anything; `t.talk(map, x, y, dir, opts)` stands
  somewhere, presses A and plays it out. Other helpers: `t.wild(sp, level)`,
  `t.warp()`, `t.nextText()`, `t.ui()`, `t.quitChallenge()` (a study drill's ✕), `t.save()`, `t.pos()`, `t.shot(name)` (screenshots go to
  `tests/out/`, which isn't committed), `t.game(fn)` (runs in the page; `window.__game` is the game).
- In the page, use `window.__game` for game modules. A fresh `import('/src/...')` can be a second copy after
  hot reloads (only `fromSave` uses imports, before the game starts).
- Add or extend a test with every feature (only what's really needed: the user doesn't want tests that just cost time).
- Before committing, run the tests for the area you changed (`npm test -- maps quests2`). Run them all (`npm test`,
  ~40 min) only for changes to the engine, saves, menus or start-up, which every test goes through, and before a
  playtest. Don't edit code while a run is going: the dev server reloads mid-test.

## Tools (`tools/`, all silent)

| | |
|---|---|
| Screenshots | `artclip.mjs` (one art-page section), `artpage.mjs`, `maps.mjs` (the game at given spots), `battleshot.mjs`, `widths.mjs`, `landscape.mjs`, `zoom.mjs`, `view.mjs`, `crop.mjs` |
| Art conversion (PNGs read and written through `browser.mjs`'s `readPng`/`writePng`) | `unscale.mjs`, `exact.mjs`, `depixel.mjs`, `fit.cjs`, `measure.mjs`, `palette.mjs`, `icons.mjs` |
| Pace and performance | `sim.mjs` (answers needed per level, with the real learning code), `perf.mjs`, `evenness.mjs`, `sprites.mjs` |
