# Art request for Muse, Phase 2: La Plaza de Comida and La Casita

**From:** Claude (game code) · **For:** Muse (art) · **Date:** Dec 21, 2026

Phase 1 worked: La Plaza now looks like `plaza-map.jpeg` (see `docs/progress/plaza-phase1/`). Phase 2 brings the next two maps to the same standard, so the **whole game looks like one place**. Same method: modular pieces (seamless tiles, straight-on building pieces, props, 2× characters). Claude assembles them, keeps the gameplay working, and checks side-by-side screenshots against your references.

Everything in **Rules for every asset** from `MUSE_ART_REQUEST.md` still applies. The new section below adds what keeps all maps consistent.

---

## Consistency across the whole game

1. **Same view everywhere:** straight-on 3/4 top-down. Walls run horizontally; no isometric angles. Match Phase 1 exactly. Put `arcade_yellow` next to any new building piece: same angle, same roof style, same wall height.
2. **Same light:** soft light from the **top-left**, shading on the right and bottom faces, the same soft baked shadow ellipse under freestanding objects as in Phase 1.
3. **Same palette** as Phase 1: yellow and peach stucco, terracotta roofs and floors, warm grey stone, deep green foliage, bougainvillea pink, turquoise accents. La Casita adds red brick and pool blue. Nothing more saturated than Phase 1.
4. **Same scale.** In game units, at 1×:

   | Thing | Height in game units |
   |---|---|
   | Adult | 96 (drawn from a 70×120 canvas) |
   | Child | 60–70 |
   | Dory | about 60 long |
   | Door | about 150 |
   | Arch | about 190 |
   | One-storey wall + roof (`arcade_*`) | 304 |
   | Bench seat | about 35 off the ground |

5. **Same resolution and format:** deliver at **2×**, as PNG/RGBA with transparent backgrounds. Commit them to `art-packet/game-assets/<map>/<key>.png`, with a `manifest.json`. Base64 JS files like Phase 1 are fine too.
6. **Reuse Phase 1 pieces instead of redrawing them.** These will appear on every map: `pot_bougainvillea_1..3`, `tree`, `crates`, `stool`, `trash_can`, `lamp_post`, `planter_box`, `bush`, `banca`, `bougainvillea_1..3`, `papel_picado`, `petals`, `mountain_tepozteco`, `front_eaves`, `side_building_left/right`, `tile_flagstone`. Only draw something new when it's specific to the place.

Game sizes below are at 1×. **Deliver at 2×.**

---

## La Plaza de Comida

**Targets:** `level2-strip-map`, `scene-la-panaderia`, `scene-barbacoa`, `LEVEL2_MAP.md`.

**Layout Claude will build** (2000×1400 map, straight-on):
```
 [ mountain + sky ............................................................ ]
 [ bakery back wall: oven, bread shelves ][ street facades .... ][ barbacoa arches ]
 [ BAKERY INTERIOR (terracotta floor)    ]  cobblestone street   [ barbacoa stall  ]
 [ kneading table · flour shelf          ]   coatí garden (top)  [ menu · olla     ]
 [ counter + glass case (open front) ____]   bench + peso coin   [ picnic terrace  ]
 <- to La Plaza                            dog bowl (plato)        to La Casita ->
 [ front_eaves / planters along the bottom ................................. ]
```

### A. Ground tiles (seamless, top-down)
| Key | What | Game size | Deliver |
|---|---|---|---|
| `tile_cobble` | Street cobblestones: smaller and rounder than the plaza flagstones (stones 25–40 units), warm grey with sandy joints | 512×512 | 1024×1024 |
| `tile_terracotta` | Bakery floor and barbacoa terrace: square terracotta tiles, about 64 units each, slightly worn | 512×512 | 1024×1024 |

### B. Buildings (straight-on, same angle and wall height as `arcade_yellow`)
| Key | What | Game size | Deliver |
|---|---|---|---|
| `bakery_backwall` | Inside back wall of Panaticos: cream plaster, terracotta trim, open interior (like `scene-la-panaderia`). No roof edge needed; it's seen from inside. **Tiles left-right** | 400×380 | 800×760 |
| `bakery_front_post` | Front pillar/doorframe that closes the bakery's open front at its right end, with the shop sign bracket | 120×380 | 240×760 |
| `sign_panaticos` | Hanging painted shop sign reading **PANATICOS** | 260×90 | 520×180 |
| `awning_bakery` | Striped fabric awning over the bakery's open front. Tiles left-right | 400×110 | 800×220 |
| `facade_blue` / `facade_pink` / `facade_green` | Two-storey street fronts (shop door below, balcony with plants above), terracotta roof edge on top. **Tile left-right** and match each other's height | 400×420 | 800×840 |
| `barbacoa_arches` | Arcade-style piece with bougainvillea where the barbacoa stall sits (`LEVEL2_MAP`: "under arches with bougainvillea") | 400×380 | 800×760 |

### C. Bakery interior (game positions matter; please keep these shapes)
| Key | What | Game size | Deliver | Notes |
|---|---|---|---|---|
| `oven` | Adobe bread oven with glowing mouth (`scene-la-panaderia`) | 220×170 | 440×340 | Stands against the back wall |
| `bread_shelves` | Wall shelves with baskets of conchas and bolillos | 220×170 | 440×340 | Decor on the back wall |
| `table` | Wooden kneading table with dough and a rolling pin | 200×100 | 400×200 | A hiding spot: animals crouch behind it |
| `flourshelf` | Low wooden shelf for flour sacks | 160×70 | 320×140 | **Leave the top plank clear**: the game places 3 sacks on it, with the plank surface at y ≈ 40–46 of 70 |
| `flour` | Flour sack reading **HARINA** | 40×48 | 80×96 | Can be grabbed and thrown, makes a flour cloud |
| `shelf` | Bakery counter cabinet (wood) that the glass case sits on | 200×90 | 400×180 | The game draws the glass case and the conchas over its top 60 units, so keep that part plain; detail goes in the bottom 30 |
| `canasta` | Bread basket with bolillos | 70×46 | 140×92 | |
| `bolsa` | Paper bakery bag | 36×44 | 72×88 | Customers carry it out |
| `tray` | Baking tray with pan | 60×36 | 120×72 | |

### D. Barbacoa stall
| Key | What | Game size | Deliver | Notes |
|---|---|---|---|---|
| `barbastand` | Barbacoa counter with a canopy (like `scene-barbacoa`): tortilla stack, onion and cilantro bowls, lime wedges | 420×220 | 840×440 | **Keep two counter spots clear**, centered at x 54 and x 366, with the counter surface at y ≈ 140–155. The game draws the payment tray and the serving plate there |
| `olla` | Already exists; re-export at 2× with the same framing | 200×150 | 400×300 | Steam is added by the game |
| `menu_board` | **Blank** chalkboard on a wooden easel | 200×160 | 400×320 | The game writes the prices |
| `mesa2` | Picnic table with attached benches, straight-on | 190×100 | 380×200 | |
| `barbacoyero` | The barbacoa vendor: man in an apron, rolled-up sleeves (straw hat optional, as in your sheet) | 70×120 | 140×240 | Today he borrows the generic `town` sprite |

### E. Street dressing
| Key | What | Game size | Deliver | Notes |
|---|---|---|---|---|
| `coati_garden` | Garden bed with rocks, agave and shrubs at the top of the street where the coatís roam | 420×240 | 840×480 | |
| `agave_pot` | Agave in a big clay pot | 70×90 | 140×180 | |
| `bowl` | Dory's blue dog bowl ("tu plato") with a white paw print | 110×56 | 220×112 | 2× re-export; it's where loot is stashed |
| `coati` | Coatí, side view, ringed tail up | 86×56 | 172×112 | 2× re-export |

---

## La Casita

**Targets:** `house-map`, `scene-la-casa`, `HOUSE_MAP.md` (Mirella's photos of the real house).

**Layout Claude will build** (2000×1400 map, straight-on):
```
 [ mountain + sky ............................................................ ]
 [ red-dome tower ][ brick house front + door ][ yellow wall ][ pale-dome tower ]
   grill / Syd            mariachis              spigot + hose      lawn
   umbrella · camastro  (  KIDNEY POOL on a terracotta deck  )   hammock terrace
   (Vicky)                kids swimming                         (pergola, abuelo)
 [ fountain courtyard (entry) ]        pebble garden paths       [ driveway + car ]
 <- to La Plaza de Comida                                         to the turtles ->
 [ garden_wall / hedges along the bottom ..................................... ]
```

### A. Ground tiles (seamless, top-down)
| Key | What | Game size | Deliver |
|---|---|---|---|
| `tile_grass` | Lawn: fine, even grass texture, no big light/dark blotches (it repeats a lot) | 512×512 | 1024×1024 |
| `tile_deck` | Pool deck: terracotta tiles like `house-map` (may reuse `tile_terracotta`'s look) | 512×512 | 1024×1024 |
| `tile_pebble` | Pebble garden path (pinkish-grey river stones, as in `house-map`) | 256×256 | 512×512 |
| `tile_pool_water` | Pool water seen from above: clear blue with soft light ripples | 512×512 | 1024×1024 |
| `tile_pool_mosaic` | The blue mosaic band just inside the pool edge. **Tiles left-right** | 256×32 | 512×64 |
| `tile_pool_coping` | Stone/terracotta coping (the pool's rim). **Tiles left-right** | 256×28 | 512×56 |

Claude draws the kidney shape and bends the mosaic and coping strips along it, so swimming and the splash follow the visible pool exactly.

### B. House pieces (straight-on, same angle and wall height as Phase 1)
| Key | What | Game size | Deliver |
|---|---|---|---|
| `house_brick` | Red brick house front, terracotta roof edge, one window with shutters. **Tiles left-right** | 400×380 | 800×760 |
| `house_door` | Same wall with the house's wooden double door and a lamp (where the family gets ready) | 400×380 | 800×760 |
| `house_yellow_wall` | Yellow wall with the big arched window (`HOUSE_MAP`: "yellow wall + brick tower with pale dome") | 400×380 | 800×760 |
| `tower_red_dome` | Small brick tower with a red dome on top | 200×560 | 400×1120 |
| `tower_pale_dome` | Brick tower with a pale dome and an arched window | 220×600 | 440×1200 |
| `garden_wall` | Foreground strip for the bottom edge: low stone garden wall with hedges and flowers, drawn in front of characters (the La Casita version of `front_eaves`). Tiles left-right | 400×160 | 800×320 |
| `side_garden_left` / `side_garden_right` | Map edges: tall hedges and garden wall seen from above. **Tile vertically** (like `side_building_*`) | 200×400 | 400×800 |
| `pergola` | Covered terrace for the hammock: brick pillars and a pergola roof, open in the middle so the hammock and the abuelo show | 420×340 | 840×680 |
| `courtyard_fountain` | Tiered stone fountain for the entrance courtyard | 200×220 | 400×440 |

### C. Gameplay props (keep these shapes; game positions depend on them)
| Key | What | Game size | Deliver | Notes |
|---|---|---|---|---|
| `grill` | Charcoal asador on legs, grate on top | 160×100 | 320×200 | Game adds fire particles above the grate (top ~30% of the image). Getting hosed puts it out |
| `spigot` | Garden tap on a short post | 30×34 | 60×68 | |
| `nozzle` | Hose nozzle (the game draws the hose line) | 40×20 | 80×40 | Animals carry it |
| `lounger` | Vicky's camastro, straight-on, empty | 150×60 | 300×120 | Vicky lies on it (the game rotates his sprite) |
| `umbrella` | Striped patio umbrella on a pole | 150×150 | 300×300 | |
| `hamaca` | Hammock with its two posts, slack enough for a nap | 260×140 | 520×280 | Both animals curl up in it |
| `car` | The family's car, side view (straight-on) | 210×110 | 420×220 | |
| `towel` | Folded beach towel | 60×30 | 120×60 | |
| `wicker_chair` | Wicker terrace chair | 70×90 | 140×180 | |

### D. Characters (2×, same framing as Phase 1: 140×240, feet at 90%)
| Key | Who | Notes |
|---|---|---|
| `prima` | **Vicky**, the same man as the paletero, in relaxed poolside clothes | Currently a woman (wrong; see `DECISIONS.md`) |
| `beto` | **Syd** at the grill: casual shirt and apron, tongs | |
| `abuelo` | El abuelo: older man, white hair and mustache, guayabera | Naps in the hammock |
| `mari0` | Alex, mariachi with a trumpet: black charro suit with silver buttons, sombrero | |
| `mari1` | Alejandro, mariachi with a guitar, same suit | |
| `host` | **Carlos**, the host | **Decision needed:** the current art is a woman in a floral dress, but the character is named Carlos. Check with Carlos |
| `swimmer_1` / `swimmer_2` | Two kids in the pool, waist-up, splashing (70×80, deliver 140×160) | Today they use the standing `kid` sprite. They're named Mimi XS and Mimi XL in the game; confirm with Carlos whether they're girls |

---

## What Claude does once Phase 2 is in

1. Builds both maps from tiles and pieces with the same code as La Plaza, so ground, frame and camera work the same everywhere.
2. Keeps every task working: bakery stealth and shooing, flour, conchas and the plato, coatís, coin and barbacoa; mariachis, hose, splash and siesta. Positions move only as much as the new layouts need.
3. Commits side-by-side screenshots for each map against `level2-strip-map`, `scene-la-panaderia`, `scene-barbacoa`, `house-map` and `scene-la-casa`, at the in-game camera and as whole maps, and only calls it done when scale and composition match.
4. After that, La Estación de Tortugas gets the same treatment (Phase 3: fence, turtle shelter, pond edge, garden bed, souvenir stand, grass and dirt tiles).
