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
