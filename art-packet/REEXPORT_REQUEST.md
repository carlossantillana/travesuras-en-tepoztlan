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

---

## Round 2 (after `5835dce`): edges fixed, but the white parts are see-through

Thank you, the edges are fixed: nothing touches the border now, Don Francisco's hat is complete and the cart's umbrella is whole. But on a dark background (`docs/progress/reexport/reexport-on-dark.jpg`, `see-through-aprons.jpg`) a different problem shows, in **both** the first and the second export:

**The white and cream parts of the characters were deleted together with the background.** Don Francisco's apron and chef's hat, the paletero's apron, Susana's apron and the cream stripes of the cart's umbrella are full of holes, so in the game you see the ground through them. It looks like the background was removed by deleting near-white colours ("magic wand" / colour key), which also hits white clothing.

Please re-export with **real transparency** (the figure's own mask from the source layer, or a cutout that keeps everything inside the outline), not by removing white:
- Aprons, the chef's hat, white shirts, umbrella stripes and highlights must be **solid** (fully opaque).
- Only the area *outside* the character's outline is transparent.
- Check on a **dark** background before sending: there should be no dark spots inside the figure.

Also still to fix: `don_basket` still has the waving hand from `don_wave` at its right edge; `paletero_right` contains the paleta hand and part of the next figure; `paletero_offer` shows only half the figure; `paletero_run` contains part of the cart and umbrella; `susana_serving` has a fragment at the right edge.

---

## Round 3 (after `ae6577a`): Susana and the cart are fixed; Don Francisco and the paletero still have see-through aprons

**In the game now:** all six Susana sprites and the paleta cart from round 2 (solid aprons, whole umbrella). Thank you!

**Still see-through** (`docs/progress/reexport/round2-on-dark.jpg`, dark background):
- **Don Francisco** (all six): big holes in the apron, and **most of the chef's hat is missing** (only scraps of its outline are left).
- **The paletero** (front, left, right, offer, run): the **whole lower half of the apron** is transparent.

The edge flood-fill leaks into the apron and the hat wherever their outline has a gap, so those white areas count as "outside". Claude tried filling the holes automatically (`auto-fill-attempt.jpg`), but the missing areas are too big to restore without redrawing, so those sprites are not in the game.

**How to fix:** export from the original layer's own transparency (alpha) instead of removing the background afterwards. If the source has a white background baked in, mask each figure by hand, or close the outline gaps before flood-filling, so the apron, the chef's hat and the shirt stay solid. Then check each PNG on a **dark** background: no dark spots anywhere inside the figure.

**Also still to fix in these sets:** `don_basket` and `don_wave` still carry the waving hand / neighbour bits at the edge; `paletero_right`, `paletero_offer` and `paletero_run` still contain pieces of the next drawing (paleta hand, cart, umbrella); `paletero_offer` is half a figure.

**And the pool poses in `reexport2-assets.js`:** `primo_walk_1`, `primo_walk_2`, `primo_swim` and `primo_climb` are empty images, and `primo_balance_1/2` and `primo_fall_1/2` each hold a whole row of figures. One figure per key, please.

---

## Round 3 delivered (`2fae01e`): in the game now

- **Don Francisco** (front/back/side, basket walk, hands-on-hips when fetching, wave when shooing) and **the paletero** (front/back/side, offer, run): solid aprons and hat. The side views are mirrored for the other direction.
- **Alex's hammock** with the rope and grab loop: asleep, swaying, rocking hard, tipping out. The loop on the grass is where the animals grab it now.
- **Pool Carlos v2**: walk, balance, fall, swim, climb, all at one size.
- **Table**: the baked-in bell was erased from the game copy of `cf_dining_table` (BELL_FIX); only the portable bell remains.
- Paleta cart: Carlos prefers the **old** cart (`paletero`), so that stays.

**One more piece, please:** an **empty hammock** in the new style (same curved wooden stand and rope/loop as `alex_hammock_rope_sheet`, nobody in it), same size, one figure, 16px padding. After Alex falls out, the game still shows the older post-style `hamaca`.
