# Layered backgrounds — how to stack in Phaser
1. Background plate (house/plaza/level2-background-plate.webp) at depth 0:
   ground, buildings, fountain/pool/oven baked in, no characters or stalls.
2. Props and stalls from assets/transparent/ as individual sprites,
   Y-sorted with characters (depth = y).
3. Characters from assets/transparent/, Y-sorted.
4. Foreground occluders (foreground-occluders-sheet.webp, cut out like the
   other sheets): benches, hedges, trees, awnings, arches, pergola pillar,
   clothesline. Place at their map positions, Y-sorted so Dory/Felix pass
   behind them when above their base line and in front when below.
Collision: fountain, pool, buildings, counters, hedges as static bodies;
keep the loop paths from PLAZA_MAP.md / HOUSE_MAP.md / LEVEL2_MAP.md clear.
