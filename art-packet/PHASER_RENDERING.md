# Fixing boxy / pixelated visuals in Phaser
This art is smooth flat illustration, NOT pixel art. If it looks boxy or
pixelated in game, it is a rendering setting, not the images:
- Do NOT set render.pixelArt: true (that forces nearest-neighbor scaling).
  Use antialias: true and linear texture filtering.
- Do not upscale sprites beyond their source size. Ship frames at 2x the
  on-screen size and scale down in game.
- Match canvas resolution to devicePixelRatio (Scale Manager autoRound off,
  zoom handling) so retina screens do not blur/stretch the canvas.
- Avoid roundPixels on the camera for smooth following; it causes jitter
  and stepped movement that reads as pixelation.
- Use PNG (transparent cutouts), not heavily compressed WebP, for sprites.
Walk cycles: dory/felix-walk-cycle-sheet.webp, 4 frames per direction
(front/back/left/right rows), loop at ~8-10 fps, flip left/right if needed.
