# Level 2 map layout — La Panadería + barbacoa street strip

Reference image: `level2-strip-map.webp` (whole-map overview; in game the
camera is zoomed in close and follows Dory/Felix, so players see part of
the strip at a time and explore by walking left–right).

This is a different place from La Plaza: one long cobblestone street strip.
World size: ~2560x1080. Camera view: 1280x720. Fixed three-quarter view,
Y-sorted sprites, buildings along the top as perimeter collision,
Tepozteco cliffs behind the rooftops.

## Zones, left to right
- Far left: street entrance from La Plaza — spawn point for Level 2.
- Left half: La Panadería, open-front bakery interior: cream walls,
  terracotta floor, oven, shelves of conchas/bolillos, flour sacks, long
  wooden counter. Slim panadero with dark mustache, chef hat, red
  neckerchief; he shoos the animals and retrieves stolen bread. Counter is
  a barrier with a gap at one end so Dory/Felix can sneak behind it.
- Middle: cobblestone street, bench with the shiny peso coin beside it,
  crates, potted plants, tree — obstacles, hiding spots, neutral ground
  between the two vendors.
- Right half: barbacoa stall under arches with bougainvillea: steaming
  pot, tortilla stack, onion/cilantro bowls, lime wedges, payment tray on
  the counter, bench and stool nearby. Barbacoa vendor in apron, rolled-up
  sleeves. Task: carry the peso coin from the middle bench and place it in
  his payment tray to earn a taco.
- Far right: street continues out past a pastel building — exit/next level.

## Exploration design
- One main path along the strip connects entrance, bakery, bench, and
  barbacoa stall; the bakery interior and the archway by the barbacoa
  bench are the two pockets to sneak into.
- The coin sits mid-strip so the task forces a trip across the whole map,
  past the panadero's territory.
- Tree, crates, and benches in the foreground act as occluders and hiding
  spots for breaking a chase.
- Co-op: camera keeps both players in frame, gently zooms out if they
  split up (one distracts the panadero, one grabs the coin).
