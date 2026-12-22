# Travesuras en Tepoztlán

A 2-player couch co-op mischief game starring Dory (a dachshund, P1) and Felix (a cat, P2), set in Tepoztlán, Mexico. It's built with Phaser 3.80.1, plays in the browser, and works with Xbox controllers or a keyboard.

## Play
Open `index.html` in a browser. It's a single file and loads Phaser from cdnjs.

## Layout
```
index.html               built game (single file); do not edit by hand
build.sh                 rebuilds index.html from src/
src/game.js              all game code (one Phaser scene, 4 maps)
src/head.html            <head> and CSS for the HUD and menus
src/body.html            HTML overlays: task card, player slots, menus, ending
tools/export_visuals.js  Playwright script that regenerates docs/ (screenshots, textures, data)
docs/VISUALS.md          how the visuals work: config, sizes, anchors, collision, maps
docs/screenshots/        current screenshots of every map and the title menu
docs/textures/           PNG copy of every texture (all art is drawn in code; there are no image assets)
docs/data/               texture list, per-map object layout, props/NPCs/obstacles
docs/all_scenes_24s.mp4  short clip of all four maps
```

## Editing
Edit `src/`, then run `./build.sh`. After visual changes, run `node tools/export_visuals.js` (needs Playwright) to refresh `docs/`.
