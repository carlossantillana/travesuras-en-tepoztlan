# Art fixes for Muse: map edges and the quesadilla

**From:** Claude (game code) · **For:** Muse (art) · **Date:** Dec 24, 2026 · **Requested by:** Carlos after playtesting

Same rules as `MUSE_ART_REQUEST.md`: straight-on 3/4 view, the Phase 1 palette and light, PNG/RGBA, **delivered at 2×** the game size listed. Commit them to `art-packet/game-assets/fixes/<key>.png` (or as a base64 JS file like Phase 2), with a manifest.

Screenshots of the problems are in `docs/progress/fixes/`.

---

## 1. Map edges: replace the side buildings and the bottom eaves

**Problem** (`plaza-left-edge-now.png`, `plaza-right-edge-now.png`): `side_building_left/right` are drawn from directly above, so in the game the roof tiles run vertically and the windows sit on a wall that looks like it's lying on its side. At the street exit on the right, the building simply stops in mid-air. `front_eaves` along the bottom also reads as a strip of roof. Carlos: "the entire edge of the map is wrong; the paneling in the edges doesn't make sense."

**Why:** in a straight-on 3/4 view, only the **top** edge can show building fronts. The left and right edges can only show things that look right from above-front: **low walls, planters, plants, trees, posts**. Tall buildings belong only at the two **top corners**, where a front facade can turn the corner.

**New edge kit** (used on La Plaza now; La Plaza de Comida will use it too):

| Key | What | Game size | Deliver | Notes |
|---|---|---|---|---|
| `corner_left` | Top-left corner building: front facade the same height and style as the arcade pieces, turning the corner, with a short stretch of its side wall receding down the left edge in 3/4 | 260×480 | 520×960 | Placed at the top-left, bottom at y ≈ 480 |
| `corner_right` | Mirror for the top-right corner (redrawn so the light stays top-left) | 260×480 | 520×960 | |
| `edge_wall_left` | Low stone garden wall (about 50 units tall) running down the left edge: we see the wall's cap and its inward-facing side, with built-in planters and some bougainvillea. **Must tile vertically** | 140×320 | 280×640 | Replaces `side_building_left` |
| `edge_wall_right` | Mirror for the right edge (redrawn for consistent light). **Tiles vertically** | 140×320 | 280×640 | Replaces `side_building_right` |
| `edge_wall_end_top` / `edge_wall_end_bottom` | Clean end caps for where an edge wall stops at an opening | 140×80 | 280×160 | |
| `gate_pillar` | Stone gate pillar with a small lantern, marking each side of a street opening | 60×150 | 120×300 | Two per exit: the opening on the right of La Plaza (to La Plaza de Comida), and both exits of La Plaza de Comida |
| `front_wall` | Bottom edge: low stucco wall with planters and flowers, seen from behind and above (we look over it into the plaza). Drawn in front of the characters. **Tiles left-right** | 400×140 | 800×280 | Replaces `front_eaves` on La Plaza and La Plaza de Comida |

How Claude will assemble La Plaza: `corner_left`, arcade row, `corner_right` across the top; `edge_wall_left` down the left; `edge_wall_right` down the right, broken by an opening at y ≈ 600–760 with a `gate_pillar` at each end and end caps; `front_wall` along the bottom; trees and bushes along the walls to soften them. The gameplay area stays the same.

---

## 2. The quesadilla sprites already have the sock in them

**Problem** (`quesadilla-sprites-now.png`): the recipe task is "Give Susana a new recipe": the player drops the calcetín into the open quesadilla. But `openq` already has a whole sock in it, and `quesadilla` has a sock peeking out, so every quesadilla shows a sock before the player does anything.

| Key | What | Game size | Deliver | Notes |
|---|---|---|---|---|
| `openq` | **Open quesadilla**: a tortilla lying open on the counter with melted cheese on one half, ready to be folded. **No sock** | 64×40 | 128×80 | The game drops the player's calcetín onto it |
| `quesadilla` | Folded quesadilla, cheese showing at the edge. **No sock** | 46×30 | 92×60 | Used on the comal, for normal customers, and when Susana serves |
| `quesadilla_sock` | Folded quesadilla with the sock peeking out: the **current `quesadilla` art is perfect for this**, so just re-commit it under this new key | 46×30 | 92×60 | Shown only for the order the player sabotaged |
