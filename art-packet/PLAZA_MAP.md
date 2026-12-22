# La Plaza map layout (Level 1)

Reference image: `plaza-map.webp` (whole-map overview; in game the camera is
zoomed in close, Goose-game scale, and follows Dory/Felix, so players only
see part of the plaza at a time and explore by walking).

World size: ~2560x1440. Camera view: 1280x720. Fixed three-quarter view,
Y-sorted sprites, buildings/arches as perimeter collision.

## Zones
- Bottom-left: La Casa door — spawn point after the opening cutscene.
- Top-left (northwest, under portales): balloon vendor in red cap, balloon
  anchor/weight, two children buying in a loop. Market stall + crates nearby
  as obstacles/hiding spots.
- Top-right (northeast): Susana's quesadilla stall, comal table, clothesline
  with colorful calcetines along the wall, stools, crates.
- Center: round fountain (collision ring, can hide behind it / circle it to
  break a chase), benches and potted plants around it, loop path around.
- Bottom-right (southeast): paleta cart (turquoise-and-cream umbrella),
  paletero, bench with the child who wants a paleta, tree, trash bin.
- Right edge: street exit toward Level 2 (La Panadería), opens when plaza
  tasks are done.
- Background north: pastel stucco, terracotta roofs, Tepozteco cliffs.

## Exploration design
- One loop path around the fountain connects all three vendor zones; no
  dead ends except Susana's clothesline corner (risk/reward: grab a
  calcetín, one way out past her).
- Each vendor zone is a corner "stage" with its own props; the fountain
  center is neutral ground for regrouping, dropping items, and losing chasers.
- Benches/plants/crates in the foreground act as occluders and hiding spots.
- NPC loops cross the center (children, customers) so tasks collide and
  create comedy; vendors mostly stay at their stalls, chase into the plaza,
  then return.
- Co-op: camera keeps both players in frame, gently zooms out if they split
  up, soft boundary pulls a lagging player back.

## Note
The map mockup drew the balloon anchor as a literal ship's anchor; in game
it should be a simple wooden weight/block the strings tie to.
