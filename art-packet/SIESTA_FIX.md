# Rock the siesta fix (Mirella playtest, Dec 24, 2026)

Problem: no transition between grabbing the rope and pulling it; very jumpy.

Required flow, smooth and physical:
1. Player grabs loose hammock rope IN MOUTH (rope attaches to mouth, carried-item style; show rope line from hammock to animal's mouth, taut).
2. Player WALKS AWAY from hammock while holding rope; hammock swing amplitude increases continuously with distance/pull, rope stays taut, tío rocks progressively higher. Walking back toward hammock slackens rope / swing decays.
3. Repeated pull-release or sustained walk-away builds momentum over several pulls; each pull visibly increases swing, no jump cuts / instant state changes. Interpolate swing angle smoothly (pendulum physics or eased sine with growing amplitude).
4. At max amplitude, tío tumbles onto grass, wakes confused; rope releases/drops.
5. Both animals can pull (co-op: second pull adds momentum faster).

Reference sheet: `siesta-assets.js` (`siesta_rope_pull_sheet`) — mouth-grab walk-away, small swing, high swing, tumble, flat style matching sent visuals.
