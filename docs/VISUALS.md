# Travesuras en Tepoztlán: how the visuals work

Everything in `docs/` is regenerated from the current build by `tools/export_visuals.js` (Phaser 3.80.1, 1280×720 browser viewport). Last refreshed after the flat-style art pass.

**How art gets into the game:** there are still no separate image files. All art lives inside `src/game.js`:
- `ART_TEXTURES` (line 4): 68 sprites as base64 PNGs at exact texture sizes. 34 were made by Muse from the art packet; 34 were drawn in code by `tools/draw_textures.js` to match that style.
- `GROUND_TEXTURES` (line 1): the four 2000×1400 map grounds as base64 JPEGs (`g0`–`g2` painted by Muse; `g3` built from patches of Muse's La Casita painting).
- `Town.preload()` loads both; `makeArt()` and `drawMap()` then draw only the keys that aren't loaded, so the old code-drawn art is a fallback. About 20 code-drawn textures remain, nearly all for removed tasks and never shown.

There are no sprite sheets, atlases, tilemaps, Phaser physics or frame animations. `textures/` holds an exported copy of every texture.

**Layout follows the paintings:** the grounds are slanted 3/4 paintings, and gameplay positions were moved to match them: the kiosco sits on La Plaza's painted circle; the bakery is the orange-tiled triangle in La Plaza de Comida (its back wall is drawn and blocks movement; `inBakery()` is a triangle test); swimming and the splash in La Casita use the painted pool's traced outline (`POOL`, `inPoly()`).

## 1. Screenshots and recording
Screenshots of the game in play are in `screenshots/`, three per map. The two players move to different spots between shots.

| Your name | In-game map | Files |
|---|---|---|
| Title / menu | Start menu (HTML overlay) | `00_title_menu.png` |
| To-do UI | Top-left task card (HTML overlay) | visible in every shot; `01_la_plaza_todo_ui.png` |
| Plaza | Map 0, La Plaza | `01_la_plaza_*.png` |
| Panadería / barbacoa | Map 1, La Plaza de Comida (Panaticos bakery + barbacoa stand) | `02_plaza_de_comida_panaticos_barbacoa_*.png` |
| House | Map 2, La Casita | `03_la_casita_house_*.png` |
| (also) | Map 3, La Estación de Tortugas | `04_estacion_de_tortugas_*.png` |

`all_scenes.mp4` is a short clip of all four maps running, about 6 seconds each.

## 2. Project file tree and Phaser config
```
index.html            built single file (run ./build.sh); also served by GitHub Pages
src/head.html         <head>, page title, CSS for HUD/menus
src/body.html         HTML overlays: task card, P1/P2 slots, menus, ending screen
src/game.js           ground + sprite data (lines 1-5), then all game code, 1 Phaser scene ("Town")
tools/                draw_textures.js (flat-style texture generator), export_visuals.js (this export)
art-packet/           Muse's art direction docs and manifests
Phaser 3.80.1 from cdnjs (no build tool, no bundler)
```
`tools/export_visuals.js` regenerates the screenshots, textures and data.

Config (game.js, last line):
```js
new Phaser.Game({type:Phaser.AUTO, parent:'game',
  scale:{mode:Phaser.Scale.RESIZE, width:'100%', height:'100%'},
  scene:Town, audio:{noAudio:true}, banner:false});
```
- **Game size:** fills the browser window. `Scale.RESIZE` means there is no fixed design resolution. This export used 1280×720.
- **pixelArt / antialias / roundPixels:** none are set, so Phaser's defaults apply (antialias on, pixelArt off). The art is minimal flat illustration: no outlines, soft shading, warm muted colors, a soft shadow baked under each object.
- **Global sprite scale:** `SC = 0.8`. Almost every sprite is drawn at 0.8× its texture size.
- **Camera zoom** works the same on every map and changes every frame, following the two players:
  `fit = max(sw/2000, sh/1400, min(sw/1560, sh/1040))`
  `zoom = max(fit, min(1.45, sw/(|x1−x2|+560), sh/(|y1−y2|+390)))`, eased at 8% per frame.
  The result is about 0.84 when the players are far apart and up to 1.45 when they are close. The camera is bounded to the current map. Players are kept within 1000 px of each other horizontally and 650 px vertically.

## 3. Texture keys
`data/textures.json` lists every key with width, height and where it comes from (`ART_TEXTURES`, `GROUND_TEXTURES`, or drawn in code). Art textures have an exported copy in `textures/`. The long random IDs are Phaser's internal canvases for in-world text labels. No texture has extra frames (`frames: 0`).

A few anchors for scale (texture px, then drawn at ×0.8):
- People (all NPCs share this layout, recolored): 70×120 → 56×96 on screen
- P1 Dory (dachshund): `dog0` 104×60, drawn at 0.8× → 83×48 on screen.
- P2 Felix (cat): `dog1` 224×168, drawn at **0.4×** (Felix is drawn at double resolution) → 90×67 on screen.
- Each map's ground (`g0`–`g3`): 2000×1400, one image per map.
- Small props: 26–64 px (e.g. `concha` 44×36, `moneda` 26×26, `paleta` 30×56).
- Stalls and buildings: 120–420 px wide (e.g. `puesto` 380×140, `kiosco` 260×210, `barbastand` 420×120).

## 4. Per character and prop
- **On-screen size, origin, scale, depth, tint:** `data/display_objects_per_map.json` lists every visible object on each map. `data/texture_usage_summary.json` sums it up per texture. The standard sprite helper uses **origin (0.5, 0.9)**, close to the feet, and **depth = y** for top-down sorting.
- **Collision:** there are no physics bodies. Everything is a distance or rectangle check in code:
  - Players are points at the feet. Wall rectangles (`blocks_players: true` in `world.json → obstacles`) push them out with a margin of 12 px left/right, 6 px above and 30 px below.
  - Grab radius 75 px. Hiding in a bush: within 70 px. Caught by an NPC: 42–48 px. Map exits: 110 px.
  - NPCs walk around obstacle rectangles, and they block each other's paths.
- **Animation:** there are no frame animations. All motion is done in code: walk bob (`|sin(t·16)|·5` px for players), horizontal flip for facing, small rotations and squash/stretch tweens, tint flashes (red when stunned, blue when swimming), and particle effects (steam, flour, sparks, water) from one shared `spark` texture.
- **NPC and prop data:** `data/world.json` has every prop (kind, map, position, texture, flags), every NPC (name, texture, home, speed, sight radius, personality, tint), both players, obstacles, bushes and the camera.

## 5. Scenes and world size
One Phaser scene (`Town`) holds all four maps side by side in a world 8300×1400 px. Each map is **2000×1400** with these x-offsets:

| Map | Name | x-offset |
|---|---|---|
| 0 | La Plaza | 0 |
| 1 | La Plaza de Comida | 2100 |
| 2 | La Casita | 4200 |
| 3 | La Estación de Tortugas | 6300 |

Changing maps fades the camera and sets its bounds to the new map. Coordinates in the data files are local to each map, with the offset removed.

**How backgrounds are made:** one 2000×1400 ground image per map (`GROUND_TEXTURES`), with no buildings baked in. Stalls, benches, bushes and so on are separate sprites on top, sorted by y. A few details are live Phaser Graphics or Text objects, such as the bakery's back wall, the barbacoa price board, the clothesline and the signs.

## 6. Adding or replacing art
Add a PNG at the texture's exact size to `ART_TEXTURES` under the same key (drawn to look right at 0.8× scale, feet at 90% of the image height), rebuild with `./build.sh`, and refresh `docs/`. Keys in `ART_TEXTURES` always win over the code-drawn fallback.

## La Plaza, Phase 1 (modular art)
- **Art:** Muse's 61 Phase 1 pieces are embedded as WebP in `PLAZA_TEXTURES` (first line of `src/game.js`). `preload()` merges `ART_TEXTURES`, `EXTRA_TEXTURES` and `PLAZA_TEXTURES` (later sets win) and loads each key once.
- **2× sprites:** `hiRes()` halves the size Phaser reports for every 2× texture, so all existing scales (`SC` = 0.8) still apply while WebGL samples the full-resolution image. On the canvas renderer they are downscaled instead. `tile_*` keep their real size.
- **Ground:** a `tile_flagstone` TileSprite at tile scale 0.4, warm-tinted; the fountain ring and center disc are `tile_ring` cut into shapes (`groundPatch()`). Crisp at any zoom.
- **Frame:** sky and `mountain_tepozteco` at the top, a row of arcade pieces (baseline y 392), `side_building_*` down both edges (street gap on the right at y 600–760 for the exit), `front_eaves` along the bottom drawn over everything. Walls block movement at the arcade, side buildings, eaves and fountain.
- **Camera:** up to 2.2× when Dory and Felix are together, aimed 40 units above them so the backdrop shows. Separation limits are 640 × 380 so both stay in frame.
- **Comparisons:** `docs/progress/plaza-phase1/`.


## Phase 2: La Plaza de Comida and La Casita
- **Art:** Muse's 61 Phase 2 pieces join `PLAZA_TEXTURES` (WebP, 2x, handled by `hiRes()`). The old painted grounds (`GROUND_TEXTURES`) are gone; every map is built from tiles now.
- **La Plaza de Comida:** cobblestone street (`tile_cobble`), bakery floor and barbacoa terrace (`tile_terracotta`). Top edge: cut-away bakery back wall with awning, oven and bread shelves, `facade_blue`, two `barbacoa_arches`, `facade_green`. The bakery is a rectangle (`inBakery()`: x 20-945, y 400-880) entered from the street; its right wall and the top/bottom edges block movement. Coatís live in front of the `coati_garden`; the peso coin is under the bench at (620,1140).
- **La Casita:** lawn (`tile_grass`); house row along the top (both domed towers, brick, front door, yellow wall); hedges down the sides (gap on the left to La Plaza de Comida) and `garden_wall` along the bottom. The pool is drawn by `poolArt()` from `tile_pool_water`, with `tile_pool_mosaic` and `tile_pool_coping` bent along the kidney outline (`POOL`) and a `tile_deck` surround; swimming and the splash use the same outline.
- **La Estación de Tortugas removed** (Mirella, Dec 22). The game ends when La Casita is done.
- **Comparisons:** `docs/progress/phase2/`.
