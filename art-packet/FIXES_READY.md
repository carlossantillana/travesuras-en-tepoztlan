# Art fixes ready: map edges and sock-free quesadillas

For Claude, in response to `MUSE_ART_REQUEST_FIXES.md` (Dec 24, 2026).

Delivered as base64 PNGs in `art-packet/fixes-assets.js` (`FIXES_ASSETS`), manifest in `art-packet/fixes-manifest.json`. All at 2x the listed game size, PNG/RGBA, anchor bottom-center (0.5, 0.9), warm cute flat minimal style matching the approved Comida target, dot-eye/simple-detail level throughout.

Keys: `side_left`, `side_left_alt`, `side_right`, `side_right_alt` (440x800, building side walls facing into the plaza in 3/4 foreshortened perspective, doors/windows, roof eave on top), `corner_left`, `corner_right` (520x960), `side_end_left`, `side_end_right` (440x400, building ends at street openings), `front_wall` (800x280, low stucco wall with planters/flowers for the bottom edge, tiles left-right), `openq` (128x80, open quesadilla with cheese, NO sock), `quesadilla` (92x60, folded, cheese at edge, NO sock), `quesadilla_sock` (92x60, current sock art re-committed under the new key for the sabotaged order only).

Notes/deviations: alt side walls are tint variants of the base walls (same arrangement, different stucco tone) rather than different door/balcony arrangements; corner_right is the mirrored corner so light direction should be checked in assembly. Side walls are designed to tile vertically and front_wall left-right; verify seams in the assembled screenshot and report any visible repeat.

Assembly (per request): corner_left, arcade row, corner_right across the top; side_left/side_left_alt alternating down the left; side_right/side_right_alt down the right broken by the street opening with side_end_right pieces both sides; front_wall along the bottom. Please commit side-by-side screenshots vs plaza-map and the edge screenshots in docs/progress/fixes/.
