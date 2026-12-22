# Asset checklist — what the zip has vs what the game still needs

## In the zip now
Reference art:
- 3 map mockups: plaza-map, level2-strip-map, house-map
- 4 scene mockups: La Casa, Susana, panadería, barbacoa
- 2 close-camera task mockups: balloon, paleta
- 1 sprite reference sheet: Dory/Felix side poses, balloon vendor, panadero,
  paletero, balloon, paleta, bell, crate (side view only, cream background)
- Text: master prompt, map specs, reskin prompt, START_HERE corrections

Directional sheets (Dec 21, 2026), front / back / left / right + action
poses, cream background:
- assets/dory-directional-sheet.webp, felix-directional-sheet.webp
- assets/props-sheet.webp
- assets/npc-balloon-vendor-susana-sheet.webp
- assets/npc-paletero-panadero-sheet.webp (paletero face blank under hat)
- assets/npc-barbacoa-children-sheet.webp (barbacoa vendor got a straw hat)
- assets/npc-family-sheet.webp (family getting ready; no bride/groom)

Transparent cutouts (Dec 21, 2026):
- assets/transparent/*.png — transparent versions of all seven sheets
- assets/transparent/sprites/<sheet>/NN.png — 105 individual frames,
  uniform canvas per sheet, bottom-aligned; blob shadow baked into
  each character frame; sizes/source boxes in sprites/manifest.json
- assets/transparent/walk-cycles/ — transparent Dory + Felix walk
  sheets and 32 individual frames (4 per direction: front/back/
  left/right), uniform per character, 8 fps loop; see manifest.json
- assets/backgrounds/ — empty house/plaza/Level 2 plates, foreground
  occluder sheet + 14 transparent occluder cutouts, LAYERING_GUIDE.md
- PHASER_RENDERING.md — pixelArt off / antialiasing on, so the smooth
  art does not render boxy/pixelated in the existing game
- travesuras-intro.mp4 — 27s flat-2D opening cutscene (1:40 clock,
  family half-ready and scrambling, nobody finishes dressing, duo
  escapes); click-to-start title screen needed for audio autoplay

## Still needed for the actual Phaser reskin
- NPC walk cycles (Dory and Felix have theirs; NPCs are single poses
  per direction — bob/tween or generate cycles if they roam)
- Fix the paletero's blank face; decide whether the barbacoa vendor
  keeps the straw hat
- Sound effects (bark, meow, bell, balloon pop, plaza ambience) and a
  UI font for the to-do list — not made yet. Background music: generated
  tracks were rejected by Mirella Dec 21, 2026 and removed from the
  packet — do not re-add; intro keeps its own music
- Any prop state variants not on the props sheet (e.g. balloon tied
  vs floating, coin on ground vs in tray) as gameplay requires

Props mostly need ONE fixed three-quarter view — the camera never
rotates, so objects do not need all angles like a 3D game.
