# Travesuras en Tepoztlán — master prompt (shared by Mirella, Dec 20, 2026)

## Reconciliation with earlier corrections
- Style level: Mirella chose the minimal flat style of the plaza mockups over the more detailed storybook rendering (Dec 20, 2026). Flat solid shapes, no painterly shading or texture, few props, dot eyes.
- Felix is long-haired grey and white, NOT fluffy/cloud-like (Mirella's correction + reference image). White chest/paws, large plumed/bushy tail.
- Felix is a boy and wears NO bow (Mirella's correction Dec 21, 2026, superseding the master prompt's red bow and earlier pink bow mockups).
- Everyone human looks Mexican: varied warm brown skin, dark hair, natural features, no caricatures.
- Balloon vendor wears a red baseball cap (master prompt) — earlier mockups used a straw hat.
- Balloon buyers are two children (master prompt) — the balloon-cart scene mockup used an adult woman customer.
- Paleta cart umbrella is turquoise and cream (master prompt) — earlier mockups used pink and white.
- The earlier "give the chef a new recipe chart" task is not in the master prompt; the chef-hat character is the Level 2 baker.

---

Create a cohesive set of 2D game assets for a family-friendly cooperative puzzle game set in Tepoztlán, Mexico, built using Phaser.

## Art direction
Use the attached character reference as the master design. Preserve the exact appearance of Dory and Felix.
- Minimalist storybook illustration aesthetic.
- Solid, warm, muted colors with very subtle shading.
- No heavy outlines, realistic textures, or intricate details.
- Large, recognizable objects and expressive character animations.
- Fixed three-quarter overhead perspective.
- Simple, uncluttered environments with Mexican architectural elements.
- Consistent perspective, proportions, and lighting across all assets.

## Playable characters
### Dory — Dachshund
Long reddish-brown body, short legs, floppy ears, teal bandana, small black eyes and nose, playful/curious.
Animations: idle, walking, dashing, barking, sitting, picking up, carrying, dropping objects.

### Felix — Cat
Grey fur, white chest and paws, large bushy tail, no bow or accessories, small black eyes, curious/mischievous.
Animations: idle, walking, dashing, meowing, sitting, picking up, carrying, dropping objects.

## Opening cutscene: La Casa
Simple family home: wooden dining table, chairs, wedding clothes, shoes, mirror, open front door. Family members getting ready at the house to go to a wedding elsewhere (the wedding is NOT at the house; no bride/groom here) while Dory and Felix quietly escape. The house is a playable bookend level: opening escape/tutorial, and at the end a bell rings and they sneak back in as everyone is leaving, departing together as if nothing happened. See HOUSE_MAP.md. Begins with: "¡La boda es a las dos! ¡Todos a arreglarse!"

## Level 1: La Plaza
Small sunny Mexican plaza: warm stone paving, pastel stucco buildings, terracotta roofs, central fountain, Tepozteco mountains in background. Simplify into the illustration style.

### Balloon vendor
Red baseball cap, simple shirt and trousers, holds a bunch of colorful balloons, friendly but easily startled. Two children periodically purchase balloons.
Props: individual red/yellow/pink/turquoise balloons, strings, balloon display or wooden anchor, bench.
Animations: accepting payment, untying a balloon, handing it to a child, getting startled, watching a balloon float away.

### Susana — Quesadilla vendor
Friendly slim woman, simple apron, short dark hair (chin-length bob, no ponytail), warm-colored shirt, expressive when annoyed/confused.
Props: wooden prep table, comal, stack of tortillas, open tortilla with cheese, bowls of ingredients, finished quesadillas, finished quesadilla with a calcetín visibly sticking out, nearby clothesline, colorful calcetín, serving plate.
Animations: preparing/folding/cooking/serving quesadillas; retrieving the calcetín and hanging it back up; reacting to a dissatisfied customer.

### Paleta vendor
Straw hat with red ribbon, light blue shirt, white apron with pink paleta illustration, dark blue trousers.
Props: cream ice cream cart, turquoise and cream umbrella, freezer compartment, small serving counter, flavor menu, collectible paletas, payment tray.
Animations: retrieving paletas, serving customers, collecting payment, chasing the animals, retrieving stolen merchandise.

### Plaza customers
Two children purchasing balloons; a child on a bench who wants a paleta; quesadilla customers; paleta customers. Visually distinct but simple: different clothing colors, hairstyles, proportions.

## Level 2: La Panadería
Small cozy bakery: cream walls, terracotta flooring, wooden counters, shelves of pan dulce, traditional oven.

### Baker / shopkeeper
Slim panadero with a dark mustache, white chef's hat, white shirt, red neckerchief, dark trousers, protective of merchandise.
Props: pink/vanilla/chocolate conchas, bolillos and pan dulce, bread baskets, baking trays, wooden shelves, serving counter, traditional oven, flour sacks, open/closed door, Abierto/Cerrado signs.
Animations: arranging bread, checking oven, serving customers, shooing animals, retrieving misplaced merchandise.

### Barbacoa vendor
Simple apron, rolled-up sleeves, friendly, distinct clothing colors.
Props: large steaming barbacoa pot, stack of tortillas, bowls of onion and cilantro, lime wedges, individual taco de barbacoa, serving plate, illustrated menu, payment tray, collectible peso coin, nearby bench where the coin can be found.
Animations: collecting payment, preparing tacos, serving customers, reacting with surprise when Dory or Felix places a coin in the payment tray.

## Asset production requirements
- Separate transparent PNG sprites for characters and interactive props.
- Directional sprites: front, back, left, right.
- Individual animation frames or sprite sheets, consistent dimensions.
- Movable objects separate from static backgrounds.
- Separate ground shadows.
- Consistent character scale and perspective across maps.
- Interactive items slightly oversized.
- No baked text, menus, or gameplay indicators in background artwork.
- Prioritize simplicity and consistency over detail.
