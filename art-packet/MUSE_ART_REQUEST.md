# Art request for Muse: what Claude needs to make the game look like the references

**From:** Claude (game code) · **For:** Muse (art) · **Date:** Dec 21, 2026

Mirella is right that the current build looks nothing like the references. The cause is the art format, not just the camera:

1. **Each map's ground is one 2000×1400 painting.** At the new close camera it is stretched about 3×, so it blurs and the cobblestones look like boulders.
2. **The grounds are slanted (isometric) paintings**, while the characters and the game's layout are straight-on. Nothing lines up.
3. **There are no buildings, walls or set dressing.** The references are framed by arcades, roofs, the Tepozteco and bougainvillea, and packed with plants, crates and benches. The game shows bare floor.
4. **Sprites are at 1× resolution**, so at 2–3× zoom even the characters go soft.

So, instead of whole-map paintings, please make **modular pieces**: seamless ground tiles, building pieces and props. Claude assembles them in the game and places them around the gameplay. Start with **La Plaza** (Phase 1). Do the other maps (Phase 2) once La Plaza is approved.

---

## Rules for every asset

- **View: straight-on 3/4 top-down**, like `mockup-1-balloon` and `mockup-3-paletero`: we look down at about 45°, and walls run **horizontally** across the image. **No isometric or diagonal angles.** Things must line up with the map's horizontal and vertical edges.
- **Style:** the minimal flat look of `plaza-map.jpeg` and the mockups: no outlines, soft simple shading, warm palette (yellow and peach stucco, terracotta, warm grey stone, deep green foliage, bougainvillea pink).
- **Resolution: deliver at 2× the "game size" listed below.** Example: a person is 70×120 in game units, so deliver 140×240. Claude draws everything at half scale, so it stays crisp when the camera zooms in.
- **Format:** PNG, RGBA, transparent background, trimmed to the sizes given. Keep each file under 1 MB.
- **Anchor:** freestanding objects (people, props, stalls) stand on the **bottom center**, with the ground-contact point at **90% of the image height**. Bake a soft shadow ellipse under each object, as in the current sprites.
- **Ground tiles** must be **perfectly seamless** on all four edges, flat top-down, with no lighting gradient or vignette (they repeat hundreds of times).
- **Nothing baked into tiles:** no buildings, stalls, shadows of buildings or paths. Those are separate pieces.
- **No text** in images, except the shop signs listed below.
- Character rules still apply: everyone looks Mexican (varied warm brown skin, dark hair, no caricatures); Felix is a boy, long-haired grey and white, **no bow**; Dory is a reddish-brown dachshund with a teal bandana.

**Where to put them:** commit the real PNG files (not base64) to `art-packet/game-assets/<map>/<key>.png`, using the exact keys below. Add a `manifest.json` in each folder listing `key`, `width`, `height` (delivered pixels), and a one-line note if anything differs from this spec. Claude converts and embeds them.

---

## Phase 1: La Plaza (the target is `plaza-map.jpeg`)

Game sizes are in game units (1 unit = 1 px at camera zoom 1). Deliver at **2×**.

### A. Ground tiles (seamless, top-down)

| Key | What | Game size | Deliver |
|---|---|---|---|
| `tile_flagstone` | Plaza paving like `plaza-map`: irregular warm-grey flagstones, **each stone 40–70 units across**, sandy grout lines | 512×512 | 1024×1024 |
| `tile_flagstone_worn` | Same stones, slightly lighter and more worn, to break up repetition (must tile with `tile_flagstone`) | 512×512 | 1024×1024 |
| `tile_ring` | The lighter paving band that circles the fountain in `plaza-map` (sandy, smaller stones). Claude cuts it into a ring | 256×256 | 512×512 |

### B. Buildings and backdrop (straight-on, transparent)

The plaza is framed on three sides like `plaza-map`: an arcade along the top, buildings down the left and right edges, and planters/roof eaves along the bottom in the foreground.

| Key | What | Game size | Deliver |
|---|---|---|---|
| `arcade_yellow` | Yellow stucco portico, **2 arches**, terracotta tile roof on top, shaded walkway inside the arches. **Must tile left-right seamlessly** | 400×380 | 800×760 |
| `arcade_peach` | Same piece in peach, with bougainvillea over one arch | 400×380 | 800×760 |
| `arcade_turquoise` | Same piece in muted turquoise (the corner building in `plaza-map`) | 400×380 | 800×760 |
| `arcade_end_left` / `arcade_end_right` | End caps that close a run of arcade pieces | 120×380 | 240×760 |
| `shopfront_door` | Arcade-width piece with a wooden double door and a window instead of arches (map entrance/exit) | 400×380 | 800×760 |
| `side_building_left` | A building along the **left** map edge seen from above: mostly terracotta roof, its right-facing stucco wall visible. **Must tile vertically** | 260×400 | 520×800 |
| `side_building_right` | Mirror of the above for the right edge (draw it, don't just flip, so the light stays consistent) | 260×400 | 520×800 |
| `front_eaves` | Foreground strip for the bottom edge: terracotta roof eaves plus a low wall with planters. Drawn **in front of** characters. Tiles left-right | 400×160 | 800×320 |
| `mountain_tepozteco` | The Tepozteco cliffs with the small white chapel on top, and trees, as in `plaza-map`. Sits behind the top arcade | 2000×360 | 4000×720 |
| `bougainvillea_1..3` | Bougainvillea vines that hang over walls and arches, 3 variants | 260×140 | 520×280 |
| `papel_picado` | String of papel picado flags hung across the plaza. Tiles left-right | 600×90 | 1200×180 |

### C. Centerpiece, stalls and gameplay pieces

| Key | What | Game size | Deliver | Notes |
|---|---|---|---|---|
| `fountain` | Round stone fountain with water, as in `plaza-map` | 300×220 | 600×440 | Goes in the center of the plaza ring. (The UFO kiosco currently sits there; by default the fountain takes the center as in the reference, and the kiosco moves to a corner.) |
| `puesto` | Susana's quesadilla stand, straight-on like `scene-susana-quesadilla`: wooden counter, canopy, hanging utensils | 380×200 | 760×400 | **Keep the counter top clear** at x 20–100 and x 290–370, with the counter surface at about y 110–125 (game units, measured from the top of the 380×200 image): the game draws the comal, quesadillas and the open quesadilla there |
| `frutas` | Fruit and vegetable stall with a striped awning, crates of produce | 170×140 | 340×280 | 2 are used |
| `clothesline` | Two wooden posts with a line between them, no socks | 200×120 | 400×240 | The calcetín is a separate prop that hangs on it |
| `pesa` | Wooden balloon weight (the "anchor" in the references) | 50×50 | 100×100 | Replaces the crate Muse put under `caja`. `caja` is Vicky's cash register in the game |
| `banca` | Wooden bench, **straight-on** (seat runs horizontally) | 180×70 | 360×140 | Replaces the current diagonal bench. Benches block movement, so they must read as horizontal |
| `bush` | Big round flowering shrub (bougainvillea or hibiscus) the animals can hide in | 150×110 | 300×220 | Replaces the current diagonal hedge. Must look like something a dachshund could disappear into |
| `paletero` | Vicky's paleta cart, straight-on: **turquoise and cream umbrella**, bell, freezer box | 230×190 | 460×380 | The game also uses this art at a smaller size under the key `cart` |

### D. Set dressing (the busy-but-uncluttered look)

| Key | What | Game size | Deliver |
|---|---|---|---|
| `pot_bougainvillea_1..3` | Terracotta pot with a flowering plant, 3 variants (pink, red, white) | 60×80 | 120×160 |
| `tree` | Shade tree (round canopy, trunk visible) as in `plaza-map` | 200×240 | 400×480 |
| `planter_box` | Long stone planter with flowers | 140×70 | 280×140 |
| `crates` | Stack of 2–3 wooden produce crates | 90×80 | 180×160 |
| `stool` | Wooden stool (Susana's customers) | 32×42 | 64×84 |
| `trash_can` | Green municipal trash can | 40×60 | 80×120 |
| `lamp_post` | Colonial-style black lamp post | 40×200 | 80×400 |
| `petals` | Scattered bougainvillea petals on the ground, transparent decal | 160×80 | 320×160 |

### E. Characters and props at 2×

Re-export the existing sprites at **2× resolution with exactly the same framing** (same proportions, feet at 90%), so they stay sharp at the close camera:

`dog0` (Dory) · `dog1` (Felix: deliver 448×336) · `cook` (Susana) · `globero` · `vendor` · `kid` · `town` · `baker` · `prima` · `host` · `concha` · `paleta` · `nieve` · `calcetin` · `quesadilla` · `openq` · `comal` · `globo0..2` · `globocart` · `moneda` · `tacos` · `olla` · `alien` · `kiosco`

**Vicky is a man** (confirmed by Carlos). He appears twice: as the paletero in La Plaza (key `vendor`; the current man in the straw hat is right, just re-export it at 2×) and lounging on the camastro at La Casita (key `prima`). **Redraw `prima` as Vicky**, the same man as the paletero, in relaxed poolside clothes (no apron). The current `prima` art is a woman, which is wrong. Game size 70×120, deliver 140×240. The game rotates this sprite to lie on the lounger, so draw him standing like the other characters.

---

## Phase 2: the other maps (after La Plaza is approved)

Same rules. Claude will send exact sizes when Phase 1 is in; the list, so you can plan:

- **La Plaza de Comida** (target `level2-strip-map`, `scene-la-panaderia`, `scene-barbacoa`): Panaticos bakery as a straight-on building with its interior visible (oven, bread shelves with baskets, counter with glass case); barbacoa stall with canopy; picnic tables straight-on; street facades for the edges; tiles: cobbles, terracotta floor.
- **La Casita** (target `house-map`, `scene-la-casa`, `HOUSE_MAP.md`): the house (brick towers, red and pale domes) as straight-on building pieces; pool as a **top-down seamless water tile plus a coping-edge tile strip** (Claude builds the pool shape to match gameplay); lounger, umbrella, hammock between trees, grill, trees; tiles: terracotta deck, grass, pebble path.
- **La Estación de Tortugas:** tileable wooden fence segments, a turtle shelter, pond edge pieces, garden bed, UFO souvenir stand; tiles: grass, dirt.

---

## What Claude does once the files are in

1. Builds each map's ground from the tiles (crisp at any zoom) and adds the ring and decals.
2. Places the buildings around the edges and the stalls, fountain and props around the gameplay, following `plaza-map.jpeg`, without changing how the tasks play.
3. Sets the camera so characters are about 2–2.5× their old size but the surroundings stay in view (about zoom 2.2; 3.2 shows only the two animals).
4. Commits side-by-side screenshots (game vs. `plaza-map` and the mockups at 1280×720) and only calls it done when they match in scale and composition.
