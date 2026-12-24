# Art fixes for Muse: map edges and the quesadilla

**From:** Claude (game code) · **For:** Muse (art) · **Date:** Dec 24, 2026 · **Requested by:** Carlos after playtesting

Same rules as `MUSE_ART_REQUEST.md`: straight-on 3/4 view, the Phase 1 palette and light, PNG/RGBA, **delivered at 2×** the game size listed. Commit them to `art-packet/game-assets/fixes/<key>.png` (or as a base64 JS file like Phase 2), with a manifest.

Screenshots of the problems are in `docs/progress/fixes/`.

---

## 1. Map edges: real building sides, and a new bottom edge

**Problem** (`plaza-left-edge-now.png`, `plaza-right-edge-now.png`): `side_building_left/right` are drawn from directly above, so in the game the roof tiles run vertically and the windows sit on a wall that looks like it's lying on its side. At the street exit on the right, the building simply stops in mid-air. `front_eaves` along the bottom also reads as a strip of roof. Carlos: "the entire edge of the map is wrong; the paneling in the edges doesn't make sense."

**What Carlos wants:** actual building **sides**. The left and right edges should be lined with buildings whose side walls face into the plaza and look like real walls: upright, with doors and windows, and the roof edge along the top.

**How that works in this view:** the camera looks north at about 45°. A wall that runs north–south along the left edge faces east, toward the plaza, so it appears as a **foreshortened, angled wall face**. It's narrower than a front facade and slants with the perspective: its top edge (the roof eave) leans out over the plaza and its base sits on the ground line. The doors and windows on it are squashed horizontally, like the side walls of the buildings in `plaza-map.jpeg`, `level2-strip-map.jpeg` and `house-map.jpeg`. Mirror that for the right edge (facing west). The current pieces show the roof from directly above, which is why they look like buildings lying on their side.

**New edge kit** (La Plaza now; La Plaza de Comida will use it too):

| Key | What | Game size | Deliver | Notes |
|---|---|---|---|---|
| `side_left` | Left-edge building side wall facing into the plaza (east), in 3/4 perspective as described: yellow/peach stucco, a door and windows (foreshortened), a bit of bougainvillea, terracotta roof eave along the top leaning toward the plaza. **Must tile vertically** (seamless top to bottom) | 220×400 | 440×800 | Replaces `side_building_left` |
| `side_left_alt` | Same wall with a different arrangement (a doorway with a lamp, a balcony), so a long run doesn't repeat. Tiles with `side_left` | 220×400 | 440×800 | |
| `side_right` / `side_right_alt` | The right-edge versions facing west, redrawn (not flipped) so the light stays top-left. **Tile vertically** | 220×400 | 440×800 | Replace `side_building_right` |
| `corner_left` / `corner_right` | Top corners where the arcade row meets the side walls: the building turns the corner, front facade on one face and side wall on the other | 260×480 | 520×960 | Bottom at y ≈ 480 |
| `side_end_left` / `side_end_right` | The end of a side building at a street opening: the building's corner seen in 3/4, so the opening shows the building's edge instead of a cut-off | 220×200 | 440×400 | One above and one below each opening |
| `front_wall` | Bottom edge: low stucco wall with planters and flowers, seen from behind and above (we look over it into the plaza). Drawn in front of the characters. **Tiles left-right** | 400×140 | 800×280 | Replaces `front_eaves` on La Plaza and La Plaza de Comida |

How Claude will assemble La Plaza: `corner_left`, arcade row, `corner_right` across the top; `side_left`/`side_left_alt` alternating down the left edge; `side_right`/`side_right_alt` down the right edge, broken by the street opening at y ≈ 600–760 (to La Plaza de Comida) with `side_end_right` pieces on both sides of it; `front_wall` along the bottom. The gameplay area stays the same, and Claude checks it side by side with `plaza-map.jpeg`.

---

## 2. The quesadilla sprites already have the sock in them

**Problem** (`quesadilla-sprites-now.png`): the recipe task is "Give Susana a new recipe": the player drops the calcetín into the open quesadilla. But `openq` already has a whole sock in it, and `quesadilla` has a sock peeking out, so every quesadilla shows a sock before the player does anything.

| Key | What | Game size | Deliver | Notes |
|---|---|---|---|---|
| `openq` | **Open quesadilla**: a tortilla lying open on the counter with melted cheese on one half, ready to be folded. **No sock** | 64×40 | 128×80 | The game drops the player's calcetín onto it |
| `quesadilla` | Folded quesadilla, cheese showing at the edge. **No sock** | 46×30 | 92×60 | Used on the comal, for normal customers, and when Susana serves |
| `quesadilla_sock` | Folded quesadilla with the sock peeking out: the **current `quesadilla` art is perfect for this**, so just re-commit it under this new key | 46×30 | 92×60 | Shown only for the order the player sabotaged |

---

## 3. Round 2 (Dec 24, after Carlos played with the new pieces)

The edge kit is in the game and looks great. Three of the new images are **cut off at the edge of the image** (`docs/progress/fixes/cut-off-at-image-edge.png`; the red line is the image border), and one prop needs drawing for the first time.

| Key | Fix | Game size | Deliver |
|---|---|---|---|
| `openq` | The tortilla touches the top, left and bottom edges, so the circle is clipped. Redraw the whole open quesadilla with transparent space on every side (no sock) | 64×40 | 128×80 |
| `quesadilla` | Clipped at the bottom and the top-left. Redraw the whole folded quesadilla with space on every side (no sock). Check `quesadilla_sock` matches it in size and angle | 46×30 | 92×60 |
| `front_wall` | The flowers in the planters are cut off along the top edge. Keep the whole wall and all the flowers inside the image, with transparent space above them. Still tiles left-right | 400×140 | 800×280 (taller is fine, e.g. 800×320) |
| `money_tray` | **New.** The payment tray on El barbacoyero's counter, where you drop the coin. Right now it's a plain brown oval. Carlos: "needs to look more like a money tray": a small shallow wooden or tin tray, maybe with a little coin dish or a hand-written "Pague aquí" card, seen from the front at 3/4 like the rest of the counter. Empty (the game draws the coins in it) | 60×24 | 120×48 |

Rule for everything: leave at least 4 px (at 2×) of transparent space around the drawing, except for pieces that are meant to tile (the side walls tile top to bottom, `front_wall` left to right).

---

## 4. Round 3 (Dec 24): Syd is a woman

Carlos: **Syd is female and should wear a rust / orange dress.** In the game she's the one grilling at the asador in La Casita (the hose task: "Put out Syd's asador"). Right now she uses the `beto` sprite, a man in an apron, so she needs her own sprite.

| Key | What | Game size | Deliver |
|---|---|---|---|
| `syd` | Syd standing at her grill: a woman in a **rust / burnt-orange dress** (an apron over it is fine), holding grill tongs, facing right in the same 3/4 view and proportions as the other townsfolk (Vicky, Don Francisco, Susana). Friendly, same dot-eye detail level. Padding on all sides | 56×96 | 112×192 |
| `syd_wet` (optional) | The same pose, startled and dripping after the hose hits the grill | 56×96 | 112×192 |

Claude will swap `beto` for `syd` in La Casita once it's in the repo.

---

## 5. Round 4 (Dec 24): final-level touch-ups

The final-level sprites are in the game (thank you!). Two small things:

| Key | Fix |
|---|---|
| `dining_table` | **The background wasn't fully removed**: there's an opaque white area under and around the table (18k fully opaque white pixels between the legs and below the cloth), and the tablecloth edges look cut. Carlos: "there are cut off images and white space at the bottom". Please re-cut it with a fully transparent background, the whole tablecloth inside the image with padding, and at most a soft dark translucent shadow. A slightly longer table (room for 4 chairs on each long side and 1 at each end) would be ideal. |
| `chair` | Same problem: an opaque white patch under the chair. Re-cut with a transparent background. |
| `chair_back`, `chair_left`, `chair_right` (new) | So the chairs can go **all the way around the table**: `chair_back` = a chair seen from behind (for the near side of the table), `chair_left` / `chair_right` = chairs seen from the side for each end. Same wood and size as `chair`. |
| `npc_eating_back` (optional) | A generic family member seen from behind, seated and eating, for the near side of the table. Otherwise Claude seats everyone on the far side. |
| (labels) | In `casita-final-assets.js` two keys are swapped: `hammock_swinging` is the tío falling out with the hammock, and `tio_tumbling` is the loose rope. The game uses them as they are, so no need to resend. Just keep the names if you redo them. |

---

## 6. Round 5 (Dec 24): Vicky's relaxed walk

The pool splash fix is in. Vicky only has the arms-out balancing sprite in his swimsuit, so while he simply walks around the pool he still looks a bit like he's balancing. Please add:

| Key | What | Deliver |
|---|---|---|
| `vicky_walk_1`, `vicky_walk_2` | Vicky in the same swimsuit (turquoise trunks, chanclas), relaxed arms, two walking frames, same size and view as `npc_balancing`. Transparent background with padding | about 290×381 like `npc_balancing` |

Note: the game uses `npc_swimming` with its own water patch removed (so the real pool water shows around him, per your fix). If you redo it, just him from the shoulders up at the waterline, no water, works best.

---

## 7. Round 6 (Dec 24): the tío in every state (character consistency)

Fixed in the game: the tío no longer turns into the old "abuelo" sprite when he goes to the table. He stays Muse's tío the whole time (sleeping → tumbling → a puff of dust → seated eating). Everyone else already keeps one sprite in every state; see `docs/progress/character-consistency/contact-sheet.png`.

To let him actually get up and walk over (instead of the dust-puff), please draw him in the same flat style, same sombrero / white shirt / blue shorts as `npc_eating`:

| Key | What |
|---|---|
| `tio_tumble` | Falling out of the hammock, flat style like the siesta reference sheet (the current `hammock_swinging` reads more detailed than the rest) |
| `tio_confused` | Sitting on the grass, dazed, hat askew, swirl above his head |
| `tio_walk_1`, `tio_walk_2` | Standing / walking, two frames |

Transparent backgrounds with padding, about 290×381 (like `npc_balancing`).

---

## 8. Round 7 (Dec 24): the tío's hammock siesta, as real sprites (family_1)

Carlos: "no one is sleeping in the hammock and there is no hammock animation." Right now the game lays the **standing** `family_1` sprite sideways on the empty stand hammock (`hamaca`), eyes open, and swings the fabric in code. It needs proper art. Same man as `family_1` (bald, glasses, beard, light-blue shirt, khaki trousers, sandals), same flat style as `family_0..4`, transparent backgrounds with padding, PNG at 2×.

The hammock is the existing **`hamaca`** (wooden stand, turquoise/cream fabric, 520×280 at 2×). Draw the tío to fit it exactly, so the game can lay him over the fabric (or send the hammock+tío combined, see the second table).

### A. Tío poses (overlaid on the `hamaca` fabric by the game)

| Key | What | Deliver (2×) |
|---|---|---|
| `tio_sleep_1`, `tio_sleep_2` | Lying in the hammock asleep: on his back, head on the left, hands on his belly, eyes closed, mouth slightly open. Frame 2: chest raised a little (breathing). Drawn at the angle and curve of the `hamaca` fabric, length about 300 px so he fits it | about 330×150 |
| `tio_rocking` | Same pose, but he's sliding / clutching the edge as it swings hard: eyes open, alarmed, one arm out | about 330×170 |
| `tio_tumble` | Mid-air, falling out sideways: arms and legs flailing, glasses askew, one sandal flying | about 300×300 |
| `tio_grass` | Landed on his back on the grass, dazed, small swirl above his head | about 330×160 |
| `tio_sitting_up` | Sitting on the grass rubbing his head, confused | about 220×260 |
| `tio_walk_1`, `tio_walk_2` | Walking (to the table), two frames, side view facing right | like `family_1`, about 380×1040 |
| `tio_seated` | Seated at the table, eating a taco, seen from the front (the table hides his legs) | about 380×700 |

### B. Optional: hammock pieces so the swing looks right

| Key | What | Deliver (2×) |
|---|---|---|
| `hamaca_stand` | Just the wooden stand (both posts, feet, rope ends at the top of each post), no fabric | 520×280, same framing as `hamaca` |
| `hamaca_fabric` | Just the fabric hanging between the two rope ends, empty | same framing, so it lines up with `hamaca_stand` |
| `hamaca_fabric_swing_l`, `hamaca_fabric_swing_r` | The fabric swung to the left / right at full swing (empty) | same framing |

### How the game will use them

Asleep: `tio_sleep_1/2` alternating every ~1 s over the fabric, gentle sway, "z z z" floating up. Pulling the rope: the fabric swings harder (or switches to the swing frames), the tío switches to `tio_rocking`. At full stretch: `tio_tumble` arcs onto the grass, then `tio_grass`, then `tio_sitting_up`, with "¿¡Qué pasó!?". Called by the bell: `tio_walk_1/2` to the table, then `tio_seated`.

The same would help for the other family members if Mirella wants real motion instead of the code's bob, tilt and crop: a two-frame walk for each, plus for `family_3` balancing (arms windmilling), falling, and swimming (shoulders up, no water drawn).

### C. The young man at the pool (family_3), so the splash reads

Carlos: "the person around the pool is just holding a jacket in their arms, they don't look like they are off balance." `family_3` is a standing pose holding a jacket and shoes; the game can only tilt it. Same man (glasses, short black hair, green T-shirt, jeans, white sneakers; **no jacket, nothing in his hands** in any pose), same flat style, transparent with padding, about 380×1060 at 2× unless noted:

| Key | What |
|---|---|
| `primo_walk_1`, `primo_walk_2` | Strolling along the pool edge, relaxed, arms swinging, side view facing right. **Not holding a jacket or shoes** (Carlos): nothing in his hands at all, sneakers on his feet |
| `primo_balance_1`, `primo_balance_2` | **Clearly off balance at the edge**: arms windmilling, leaning back over the water, one foot slipping off the edge, eyes wide, sweat drops. Two frames with the arms in different positions so the game can alternate them fast |
| `primo_fall_1`, `primo_fall_2` | Falling backwards into the pool with **arms flailing** (Carlos): arms whirling above his head, legs kicking up, mouth open, glasses flying off. Two frames with the arms in clearly different positions so the game can alternate them fast during the fall for a flailing animation. No jacket or shoes in his hands |
| `primo_swim` | In the water from the shoulders up, hair wet and flat, glasses crooked, spitting water. **No water drawn** (the game shows the pool's own water and ripples around him) | 
| `primo_climb` | Climbing out, dripping, grumpy |
| `primo_seated` | Seated at the table, front view (the table hides his legs), still a bit wet |

How the game will use them: `primo_walk` while he strolls; `primo_balance_1/2` alternating during the ~2 s window when a bark works (with the yellow ring and "!"); a bark then plays `primo_fall_1/2` alternating (arms flailing) as he arcs into the pool, `primo_swim` with ripples to the edge, `primo_climb`, then back to walking.

---

## 9. Likeness sprites: four were sliced wrong (Dec 24)

The likeness set is in the game (Susana: all six; Don Francisco: front/back/left/right/basket; the paletero: front/back/left, right = left mirrored; the paleta cart). Characters now face the way they walk, Susana gets angry when she chases you and shows the serving pose when she hands over a quesadilla, and Don Francisco carries his basket on the walk. Four images were cut from the sheet at the wrong place, so they show part of the neighbouring drawing and miss part of their own. Please re-export them individually (whole figure, padding, nothing from the neighbours):

| Key | What's wrong now |
|---|---|
| `paletero_right` | Mostly the offering arm/paleta from the next drawing; the right-facing figure is cut off |
| `paletero_offer` | The figure is cut in half (the arm holding the paleta ended up in `paletero_right`) |
| `paletero_run` | Cut in half (the left part is missing) |
| `don_wave` | His waving hand was cut off (it ended up at the edge of `don_basket`) |
| `paleta_cart` | The right half of the umbrella is cut off at the edge of the slice. The game is using the old cart until this comes back |
| `don_front`, `don_back`, `don_left`, `don_right`, `don_basket` (all Don Francisco) | **His chef's hat is cut off at the top** in every slice. The game is back on the old baker until these come back whole |
| `susana_*`, `paletero_*` (minor) | These are in the game and look fine, but they also touch the top and bottom edges of their slices (tip of the hair/hat, bottom of the floor shadow). When re-exporting, leave a little padding on every side |

When they arrive: the paletero runs when he chases you and offers the paleta when selling; Don Francisco waves when he shoos you out of the bakery.

### Pool poses: two pairs were sliced wrong too

From `primo-assets.js`, these are in the game: `primo_fall_1/2` (alternating fast during the fall: flailing), `primo_swim` and `primo_climb`; `primo_fall_2` also stands in for the balancing window. Broken slices:

| Key | What's wrong |
|---|---|
| `primo_balance_1`, `primo_balance_2` | Only his feet and a stray hand; the rest of the figure is in the neighbouring slice |
| `primo_walk_1`, `primo_walk_2` | Cut off at the thighs, and each contains part of another drawing (two figures side by side) |

**Fixed in the game (no need to resend):** the sheet was shifted, so `primo_walk_1` + `primo_balance_1` stacked together are the two walking frames, and `primo_walk_2` + `primo_balance_2` stacked together are the two off-balance frames. The game rejoins them. Still, separate files per pose would avoid this next time. **Please export every pose as its own image file** (one figure per PNG, whole, with padding) rather than slicing a sheet. That's what keeps cutting characters in half.
