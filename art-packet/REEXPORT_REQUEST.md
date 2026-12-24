# Re-export request: images cut off when sliced from a sheet (Dec 24, 2026)

**For:** Muse · **From:** Claude (game code) · **Requested by:** Carlos

Several of today's sprites were cut out of a sprite sheet along the wrong lines, so parts of the character are missing (or belong to the neighbouring drawing). Picture of every problem: `docs/progress/reexport/cut-off-images.jpg` (the red line is the edge of the image as delivered).

The drawings themselves are approved; **please don't redraw anything, just re-export these as whole figures.**

## Export rules (please follow for every image from now on)

1. **One figure per PNG file.** Don't slice a sheet; export each pose from its own layer or artboard.
2. **Nothing touches the edge.** Leave at least **16 px of transparent space on every side** (top of the hat, tips of the fingers, bottom of the floor shadow).
3. **Nothing from neighbours.** No stray hands, legs or umbrella pieces from the next drawing.
4. Transparent background (no white), PNG, same size and style as now.
5. Check each file by opening it on a dark background before sending.

## What to re-export

| Key | What's wrong now | In the game until fixed |
|---|---|---|
| `don_front`, `don_back`, `don_left`, `don_right` | **Don Francisco's chef's hat is cut off at the top** in all four | His old sprite |
| `don_basket` | Hat cut off, plus the waving hand from `don_wave` is stuck to its right edge | Old sprite + separate basket |
| `don_wave` | His waving hand is missing (it ended up in `don_basket`) | Not used |
| `paleta_cart` | **The right half of the umbrella is cut off** | The old cart |
| `paletero_right` | The slice is mostly the offering arm and paleta from the next drawing; the right-facing figure is cut off | His left-facing sprite, mirrored |
| `paletero_offer` | Cut in half (the arm with the paleta is in `paletero_right`) | Not used |
| `paletero_run` | Cut in half (left part missing) | Not used |
| `susana_*`, `paletero_front/back/left` (minor) | Touch the top/bottom edge (tip of hair or hat, bottom of the floor shadow). They look OK in the game, but please re-export with padding too | In the game |

**No need to resend:** `primo_walk_1/2` and `primo_balance_1/2` were also shifted on the sheet, but the game rejoins them, so they're fixed.

## What happens when they arrive

The game picks them up under the same keys:
- Don Francisco faces the way he walks, carries his basket on the walk to the bakery, and waves when he shoos you out of the bakery.
- The paletero faces right properly, runs when he chases you, and holds out a paleta when selling.
- The new paleta cart replaces the old one.
