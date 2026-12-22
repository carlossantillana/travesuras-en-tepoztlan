# Prompt to give Claude to reskin the existing (ugly) game

Attach: MASTER_PROMPT.md, PLAZA_MAP.md, and the mockup/scene images
(mockup-1..4, balloon-cart-scene, scene-*, plaza-map.webp).
First, send Claude a screenshot of the current game + this prompt.

---

You already built this Phaser game and the gameplay works. Do NOT rebuild it
or change game logic, tasks, controls, or level layout. This is an art pass
only: make it look like the attached reference images.

Target look (from the references, in priority order):
1. Minimal flat paper-cutout style: solid warm muted colors, no outlines,
   no painterly shading, no texture, tiny dot eyes, soft oval blob shadows
   under every character and movable prop.
2. Close camera at Untitled Goose Game scale: characters and props large in
   frame, people cropped by frame edges, environment fills the frame.
   If the current camera shows the whole plaza at once, zoom in — the world
   stays the same size, the view shows about a quarter of it and follows
   the players.
3. Characters exactly as referenced: Dory = long reddish-brown dachshund,
   teal bandana. Felix = long-haired grey and white cat, white chest ruff
   and paws, long plumed tail, no bow — he is a boy (long-haired, NOT fluffy).
   All human NPCs look Mexican: varied warm brown skin, dark hair, natural
   features, no caricatures. Balloon vendor in a red cap selling to two
   children; Susana slim with short dark hair, apron and calcetín clothesline; the panadero is slim with a dark mustache; paletero in straw
   hat with turquoise-and-cream umbrella cart.
4. Plaza as in PLAZA_MAP.md: fountain center, balloon vendor top-left,
   Susana top-right, paleta cart bottom-right, entry bottom-left, pastel
   stucco + terracotta roofs + portales arches, Tepozteco cliffs behind.
5. Depth: Y-sorting on all characters/props, foreground benches/plants as
   occluders, layered background (cliffs, buildings, pavement, foreground).

How to do it, in order, stopping after each step for my screenshot review:
STEP 1 — Camera, palette, and ground only. Zoom camera to reference scale,
replace ground/building colors with the warm flat palette from the
references, add blob shadows and Y-sorting. No character changes yet.
STEP 2 — Character sprites. Replace placeholder shapes with flat sprites
matching the references, directional (front/back/left/right) with idle,
walk, dash, bark/meow, sit, grab/carry/drop. If you cannot generate image
assets, draw them as layered Phaser Graphics shapes in a dedicated
`src/art/` module with one function per character, so real PNG sprite
sheets can replace them later without touching game logic. List every
asset you still need as a PNG in ASSETS_NEEDED.md with exact pixel size,
frame count, and file name.
STEP 3 — Props and stalls. Balloon bunch + strings, comal + tortillas +
calcetines, paleta cart + umbrella, fountain, benches, crates, plants —
all flat, oversized, readable at gameplay scale.
STEP 4 — UI and juice. Paper to-do list with hand-written-style font,
task check-off tween, dust puffs, squash-and-stretch on dash/grab,
petals drifting, warm color grade. No default Phaser/system fonts,
no neon, no gradients.

Rules: keep every existing mechanic working after each step; tell me how
to run it and what to screenshot; if a step makes it uglier, say so and
revert that step instead of piling on.
