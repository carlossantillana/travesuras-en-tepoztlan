# Integration: art textures into the game
`textures-data.js` holds 35 PNGs as base64 data URIs at the EXACT texture sizes from docs/data/textures.json (verified). Characters: feet/base at 90% height to match origin (0.5,0.9), scale 0.8 (Felix dog1 0.4) unchanged.
## Phaser preload
```js
// in Town scene preload(), before create() draws code art:
for (const [key, uri] of Object.entries(ART_TEXTURES)) this.load.image(key, uri);
```
Then in create(), only call art(key,...) code-drawing for keys NOT in ART_TEXTURES (fallback keeps unmapped textures working). Load textures-data.js before game.js (or paste const into src).
## Mapped (35)
dog0 Dory side, dog1 Felix side, cook Susana, globero balloon vendor, vendor barbacoa vendor, baker panadero, kid boy, town/host/prima family, globo0 red / globo1 teal recolor / globo2 yellow recolor, globocart balloon bunch, caja wooden weight, comal, quesadilla (sock cropped out), openq quesadilla+calcetin, calcetin, paletero+cart paleta cart (same art, two sizes), paleta, nieve blue recolor, concha, canasta bolillo basket, olla barbacoa pot, tacos, moneda, tray, hamaca, lounger, banca, crate, bush hedge, hat straw hat crop.
## Grounds (separate, NOT in JS)
g0 plaza / g1 level2 / g2 house background plates resized 2000x1400 exist as PNGs locally (3-4.6MB each, too big for base64 text push). WARNING: plates include buildings/stalls, so using as ground will double with existing building sprites - needs ground-only repaint or removing building sprites. g3 turtle station: no art.
## Unmapped (code-drawn fallback)
painter chinelo itacate mesa elote tortuga tank chancla gate beto abuelo ufo kiosco alien fgate grill umbrella car camita keys carne dona cubeta lever mari0 mari1 mari2 palette brush antenas turista nozzle spigot helio lechuga verdu shelf counter table oven flourshelf flour puesto frutas scent mesa2 silla bowl bolsa barbastand coati chorizo g3
