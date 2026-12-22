# Travesuras en Tepoztlán — Claude packet

Everything needed to have Claude (or any coding agent) reskin the
already-built game — art pass only, gameplay untouched — with the
superseded mockups left out.

## How to use it

1. Attach all the images in this folder:
   - `plaza-map.webp` — whole Level 1 plaza layout
   - `level2-strip-map.webp` — whole Level 2 street strip: panadería left,
     bench with peso coin middle, barbacoa stall right (see LEVEL2_MAP.md)
   - `house-map.webp` — the house they stayed at: kidney pool center,
     fountain courtyard bottom-left, hammock terrace bottom-right,
     brick towers with red/pale domes (see HOUSE_MAP.md)
   - `scene-la-casa.webp` — opening cutscene
   - `scene-susana-quesadilla.webp` — Susana + calcetín task
   - `scene-la-panaderia.webp` — Level 2 bakery
   - `scene-barbacoa.webp` — barbacoa vendor + peso coin
   - `mockup-1-balloon.webp` — balloon task, close-camera framing
   - `mockup-3-paletero.webp` — paleta task, close-camera framing
   - `mockup-4-sprites.webp` — character/prop sprite reference
   - `assets/*.webp` — directional sheets (front/back/left/right +
     action poses) for Dory, Felix, balloon vendor, Susana, paletero,
     panadero, barbacoa vendor, the two children, and the family
     getting ready at the house, plus the props sheet
2. For the actual Phaser sprites, use `assets/transparent/`:
   transparent PNG versions of all seven sheets, plus
   `assets/transparent/sprites/<sheet>/NN.png` — 105 individual
   cut-out frames, uniform canvas size per sheet, bottom-aligned,
   with frame sizes and source boxes in
   `assets/transparent/sprites/manifest.json`. The blob shadow under
   each character is baked into its frame.
   Walk cycles are in `assets/transparent/walk-cycles/`: transparent
   Dory and Felix sheets plus 32 individual frames
   (`<dory|felix>/<front|back|left|right>/<direction>-1..4.png`),
   uniform frame size per character, rows top-to-bottom
   front/back/left/right, suggested 8 fps loop — see its
   `manifest.json`. Backgrounds are in `assets/backgrounds/`:
   empty house/plaza/Level 2 plates, the foreground occluder sheet,
   transparent occluder cutouts under
   `assets/backgrounds/transparent/sprites/`, and `LAYERING_GUIDE.md`
   for the Phaser stack order. Also read `PHASER_RENDERING.md` —
   `pixelArt` off, antialiasing on — so the smooth art does not
   render boxy/pixelated.
3. Paste the contents of `MASTER_PROMPT.md`, then `PLAZA_MAP.md`,
   `LEVEL2_MAP.md`, and `HOUSE_MAP.md`.
4. Paste the contents of `CLAUDE_RESKIN_PROMPT.md` plus a screenshot of
   the current game. Let it do Step 1 (camera, palette, ground) only,
   then screenshot-review before Step 2.

## Corrections that override the images

The text wins where an image disagrees:

- Felix is a boy: long-haired grey and white, NOT fluffy, and wears
  **no bow** (all ten images in this packet show him with
  no bow).
- Susana is slim with short dark hair (chin-length bob, no ponytail);
  the panadero is slim with a dark mustache.
- The balloon vendor wears a **red baseball cap** and sells to **two
  children** (mockup-1 shows a straw hat; the plaza map shows one child
  with a woman).
- The paleta umbrella is **turquoise and cream** (mockup-3 shows pink
  and white).
- The balloon anchor in the plaza map is a **wooden weight**, not a
  ship's anchor.
- There is **no recipe-chart chef task** — that mockup was dropped; the
  chef-hat character is the Level 2 baker.
- Style is the **minimal flat** look of the plaza mockups, not the more
  detailed storybook rendering.
- Everyone human looks Mexican: varied warm brown skin, dark hair,
  natural features, no caricatures.
- The wedding is NOT at the house — no bride/groom there. The family
  is getting ready to go to the wedding elsewhere; Dory and Felix
  sneak off during the opening and return after the bell at the end,
  leaving with everyone as if nothing happened (see HOUSE_MAP.md).
- Known sheet flaw: the paletero's face is blank under his hat in
  `assets/npc-paletero-panadero-sheet.webp` (and its transparent
  cutouts); the barbacoa vendor wears a straw hat that was not in
  the master prompt.

## Intro video
travesuras-intro.mp4 is the opening cutscene (27s, flat 2D throughout,
matching the game art — no 3D). Story: clock at 1:40, the slim woman
shouts "¡La boda es a las dos! ¡Todos a arreglarse, rápido!", and the
family stays half-ready and scrambling the whole time — nobody finishes
dressing or leaves; Dory and Felix escape while no one is watching.
In Phaser: show a simple click-to-start title screen first (browsers
block video with sound from autoplaying), then preload and play the MP4
full-screen before La Casa, allow click/tap/key to skip, and start the
house scene on complete or skip. Keep the MP4 as-is (H.264); do not
re-encode to a lower resolution.

## Music
There is deliberately NO background music in this packet — generated
tracks were tried and rejected by Mirella (Dec 21, 2026), so do not add
or generate BGM. The intro video keeps its own music. Sound effects
(bark, meow, bell, balloon pop, ambience) are still to come.
