# Travesuras en Tepoztlán

<p align="center">
  <a href="https://carlossantillana.github.io/travesuras-en-tepoztlan/"><img src="docs/gameplay.gif" alt="Dory and Felix causing mischief in Tepoztlán" width="560"></a>
</p>

<p align="center">
  <a href="https://carlossantillana.github.io/travesuras-en-tepoztlan/"><img src="https://img.shields.io/badge/%E2%96%B6%20Jugar%20%2F%20Play-in%20your%20browser-e8478f?style=for-the-badge" alt="Jugar / Play in your browser"></a>
</p>

A 2-player couch co-op mischief game starring Dory (a dachshund, P1) and Felix (a cat, P2), set in Tepoztlán, Mexico. It's built with Phaser 3.80.1, plays in the browser, and works with Xbox controllers or a keyboard.

## Play
Play online at https://carlossantillana.github.io/travesuras-en-tepoztlan/, or open `index.html` in a browser. It's a single file and loads Phaser from cdnjs. Two players can share one keyboard or use two Xbox controllers.

## Layout
```
index.html               built game (single file); do not edit by hand
build.sh                 rebuilds index.html from src/
src/game.js              art data (ART_TEXTURES, GROUND_TEXTURES) + all game code (one Phaser scene, 3 maps)
src/head.html            <head> and CSS for the HUD and menus
src/body.html            HTML overlays: task card, player slots, menus, ending
tools/export_visuals.js  Playwright script that regenerates docs/ (screenshots, textures, data)
tools/draw_textures.js   draws the flat-style textures that weren't in the art packet
art-packet/              Muse's art direction docs and manifests
docs/VISUALS.md          how the visuals work: config, sizes, anchors, collision, maps
docs/screenshots/        current screenshots of every map and the title menu
docs/textures/           exported copy of every texture (the art itself is embedded in src/game.js)
docs/data/               texture list, per-map object layout, props/NPCs/obstacles
docs/all_scenes.mp4  short clip of all four maps
```

## Editing
Edit `src/`, then run `./build.sh`. After visual changes, run `node tools/export_visuals.js` (needs Playwright) to refresh `docs/`.

## Vibecoded with love.
