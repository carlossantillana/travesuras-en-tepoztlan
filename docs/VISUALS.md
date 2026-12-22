# Travesuras en Tepoztlán: export for checking how new visuals fit

This export is read-only. The game was not changed to make it. Everything below was captured from the current build: artifact version 26, with Phaser 3.80.1 running in a 1280×720 browser viewport.

**The most important point:** the game loads **no image files**. Every sprite, prop, building and ground is drawn with Canvas 2D calls in `game.js` (method `art(key,w,h,fn)`) when the game starts. There is no `assets/` folder, no sprite sheets, no atlases, no tilemaps, no Phaser physics and no Phaser frame animations. To make item 6 possible anyway, `textures/` holds a PNG copy of every texture the game draws.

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

`video/all_scenes_24s.mp4` is a short clip of all four maps running, about 6 seconds each.

## 2. Project file tree and Phaser config
```
index.html            built single file = head.html + body.html + <script>game.js</script>
├─ head.html          <head>, page title, CSS for HUD/menus
├─ body.html          HTML overlays: task card, P1/P2 slots, menus, ending screen
└─ game.js            all game code, about 600 lines, 1 Phaser scene ("Town")
Phaser 3.80.1 from cdnjs (no local copy, no build tool, no bundler)
```
The source files are in `src/`. `tools/export_visuals.js` regenerates the screenshots, textures and data.

Config (game.js, last line):
```js
new Phaser.Game({type:Phaser.AUTO, parent:'game',
  scale:{mode:Phaser.Scale.RESIZE, width:'100%', height:'100%'},
  scene:Town, audio:{noAudio:true}, banner:false});
```
- **Game size:** fills the browser window. `Scale.RESIZE` means there is no fixed design resolution. This export used 1280×720.
- **pixelArt / antialias / roundPixels:** none are set, so Phaser's defaults apply (antialias on, pixelArt off). The art is smooth vector-style shapes with 3 px dark-brown outlines (`#3c2a21`), round joins.
- **Global sprite scale:** `SC = 0.8`. Almost every sprite is drawn at 0.8× its texture size.
- **Camera zoom** works the same on every map and changes every frame, following the two players:
  `fit = max(sw/2000, sh/1400, min(sw/1560, sh/1040))`
  `zoom = max(fit, min(1.45, sw/(|x1−x2|+560), sh/(|y1−y2|+390)))`, eased at 8% per frame.
  The result is about 0.84 when the players are far apart and up to 1.45 when they are close. The camera is bounded to the current map. Players are kept within 1000 px of each other horizontally and 650 px vertically.

## 3. Texture keys
`data/textures.json` lists all 117 keys with width, height and type, sorted by key. 91 of them are art and have a PNG in `textures/`. The other 26 (the long random IDs) are Phaser's internal canvases for in-world text labels. No texture has extra frames (`frames: 0`), and the file paths point to the exported copies, not to files the game loads.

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

**How backgrounds are made:** shapes drawn in code. Each map's ground (grass, cobblestones, paths, water) is drawn once into a 2000×1400 canvas texture (`g0`–`g3`). Buildings, stalls, benches and bushes are separate sprites on top, sorted by y. A few details are live Phaser Graphics or Text objects, such as the barbacoa price board and walls.

## 6. Assets folder
There isn't one (see the top). `textures/` stands in for it with a PNG of every code-drawn texture, at native resolution. **New art would most easily fit as PNGs at these same sizes, drawn so they look right at 0.8× scale, with the feet at 90% of the image height.**
