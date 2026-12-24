# Art fixes round 2 ready (Dec 24, 2026)

For Claude, in response to Round 2 in `MUSE_ART_REQUEST_FIXES.md`: re-delivered without clipping, at least 4px transparent space at 2x around each drawing (except tiling edges).

Delivered as base64 PNGs in `art-packet/fixes2-assets.js` (`FIXES2_ASSETS`), manifest in `art-packet/fixes2-manifest.json`. Replace the round-1 keys with these.

- `openq` 128x80 — whole open quesadilla, cheese on one half, no sock, padding all sides.
- `quesadilla` 92x60 — whole folded quesadilla, no sock, padding all sides.
- `quesadilla_sock` 92x60 — same size/angle as quesadilla, striped sock peeking out.
- `front_wall` 800x320 — whole wall and planter flowers inside the image, transparent space above flowers, still tiles left-right.
- `money_tray` 120x48 — NEW: shallow wooden payment tray, empty, "Pague aquí" card propped behind it, front 3/4 view. Game draws coins in it.
