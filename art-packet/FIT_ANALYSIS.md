# How the new art fits the actual game (read from repo docs/VISUALS.md)
- Game loads NO image files: all art drawn in code (Canvas 2D), Phaser 3.80.1, Scale.RESIZE, no pixelArt (antialias on). Pixelated look = code-drawn shapes at small sizes, not config.
- Global scale SC=0.8, origin (0.5,0.9) feet, depth=y. Camera zoom 0.84-1.45 following both players. Maps 2000x1400 each, 4 maps (Plaza, Plaza de Comida, La Casita, Estacion de Tortugas).
- Texture sizes to match: people 70x120, Dory 104x60, Felix 224x168 drawn 0.4x, props 26-64px, stalls 120-420px, ground 2000x1400.
- No frame animations: walk bob, horizontal flip, squash/stretch in code. So directional/walk-cycle sheets are NOT needed as-is; single side pose per character (flipped for direction) fits. Walk frames optional upgrade requiring code change.
- Fit plan: downscale transparent cutouts to exact texture sizes above, feet at 90% height, replace art(key,...) drawing with loaded PNGs per key (117 keys, 91 art). Background plates must be split: ground 2000x1400 + buildings/stalls as separate y-sorted sprites.
- Style note: current art has 3px dark-brown outlines; new flat art has none - decide keep outline pass or go outline-free everywhere.
