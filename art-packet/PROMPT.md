# Travesuras en Tepoztlán — mockups + reusable prompt

> Updated Dec 20, 2026 to match the master prompt. The earlier
> "give the chef a new recipe chart" task is NOT in the game (the chef-hat
> character is the Level 2 baker), and Felix is a boy and wears no bow.
> For building the game, use `CLAUDE_BUILD_PROMPT.md` + `MASTER_PROMPT.md`
> + `PLAZA_MAP.md`, or the ready-to-send bundle in `claude-packet/`.

Reference images to attach:
- `plaza-map.webp` — whole Level 1 plaza layout (in game the camera is
  zoomed in close and follows Dory/Felix; the balloon "anchor" is a wooden
  weight, not a ship's anchor)
- `scene-la-casa.webp` — opening cutscene
- `scene-susana-quesadilla.webp` — Susana + calcetín task
- `scene-la-panaderia.webp` — Level 2 bakery
- `scene-barbacoa.webp` — barbacoa vendor + peso coin
- `mockup-1-balloon.webp` — balloon task framing (but vendor wears a red
  baseball cap and sells to two children, not a straw hat)
- `mockup-3-paletero.webp` — paleta task framing (but umbrella is turquoise
  and cream, not pink and white)
- `mockup-4-sprites.webp` — character/prop sprite reference

Superseded, do not attach: `mockup-2-chef-recipe.webp`,
`balloon-cart-scene.webp`, `balloon-cart-sprites.webp`.

## Image-generation prompt (paste with the mockups attached)

Use the attached mockups as the exact style, scale, and character-design
reference. Create a matching Phaser 2D game mockup, 16:9, for
"Travesuras en Tepoztlán": a family-friendly cooperative mischief game where
Dory the dachshund and Felix the cat are menaces in Tepoztlán, Mexico,
riffing on Untitled Goose Game.

Style: minimal flat matte solid-color paper-cutout 2D sprites, no outlines,
no texture, no painterly shading, tiny dot eyes, soft oval blob shadows.
Close camera at Untitled Goose Game scale: characters and props large in
frame, people cropped by the frame edges, background fills the whole frame,
no vast empty plaza. (The plaza-map overview is the one exception — it shows
the whole level layout, which players never see at once in game.)

Characters, always identical: Dory, a long flat reddish-brown dachshund with
short legs, floppy ears, and a teal bandana; Felix, a long-haired grey and
white cat (grey body, white chest ruff and paws, long plumed tail, sleek
long hair — not fluffy or cloud-like) with no bow or accessories.
Humans are simple flat Mexican townspeople about twice the dachshund's
height: varied warm brown skin tones, dark hair, natural features, everyday
clothes and aprons/hats for their jobs, no caricatures or stereotypes.

Scene: [DESCRIBE THE TASK HERE — e.g. "the balloon vendor in a red baseball
cap hands a balloon to one of two children while Dory bites a string and
Felix paws the bunch, and a red balloon floats away"]

Every element must be a clean sprite silhouette that could be cut out and
animated in Phaser. No text, no HUD, no thought bubbles, no watermark, no
3D shading, no cartoon line art, no pixel art, no photorealism.
