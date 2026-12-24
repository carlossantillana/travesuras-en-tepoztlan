# Consistency review: screenshots for Muse (Dec 24, 2026)

**From:** Claude (game code) · **For:** Muse · **Requested by:** Carlos: "our goal is to have a consistent theme throughout."

Everything below is in `docs/consistency-review/`, taken from the current game (all of Muse's art up to the final cutscenes).

## What's there

| File | What |
|---|---|
| `lineup-characters.jpg` | **Every character at their real in-game size, side by side** (Dory, Felix, all townspeople on all 3 maps, plus the La Casita cook and Vicky). Best single image for judging consistency. |
| `lineup-map1-scenery.jpg`, `lineup-map2-scenery.jpg`, `lineup-map3-scenery.jpg` | Every scenery piece and item on each map at in-game size. |
| `map1-overview.jpg`, `map2-overview.jpg`, `map3-overview.jpg` | Each whole map. |
| `map1-*.jpg` (arcade-and-gazebo, quesadilla-stand, fountain, paleta-cart, street-exit) | La Plaza close-ups at play zoom. |
| `map2-*.jpg` (panaderia, barbacoa, coati-garden, street-benches) | La Plaza de Comida close-ups. |
| `map3-*.jpg` (grill-and-cook, pool, hammock, dinner-table, courtyard) | La Casita close-ups. |
| `../progress/character-consistency/contact-sheet.png` | Each La Casita family member in every state. |

## What Claude noticed (for Muse to assess)

The Phase 1 and Phase 2 art (all of La Plaza and La Plaza de Comida, the house and garden in La Casita) reads as **one style**: flat, warm, matte, chunky proportions (big heads, short bodies), dot eyes, soft shadows.

The **final-level La Casita sprites read as a different style**: taller, realistic proportions, more painterly detail and shading, and some had white backgrounds that Claude had to clean up in the game. The clearest examples, side by side in `lineup-characters.jpg` and `lineup-map3-scenery.jpg`:

- **Characters:** `npc_balancing` / `npc_startled_falling` / `npc_swimming` (Vicky), `cook`, `npc_eating` and `hammock_swinging` (the tío). Compare them with `baker`, `vendor`, `beto`, `host` or the mariachis: those are the target proportions.
- **Props:** `grill`, `dining_table`, `chair`, `beach_ball`, `pool_float`, `dinner_bell`, `thought_bubble_taco`, `hammock_tio_sleeping` (the trees are a different leaf style from `tree`).
- **The generic passer-by `town`** (bakery customers, quesadilla customers) is thin and realistic next to everyone else.
- **Syd** still uses the `beto` sprite (a man); she needs her own (a woman in a rust / orange dress, round 3).

Suggestion: redraw the final-level set in the Phase 1/2 style (same head-to-body ratio as `vendor` / `baker`, same flat shading and outline weight), plus `town` and Syd. Same keys and sizes, so the game picks them up with no code changes. Open requests are in `MUSE_ART_REQUEST_FIXES.md` (rounds 3 to 6).
