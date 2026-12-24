# Pool splash clarity fix (Mirella playtest, Dec 24, 2026)

Problems: (1) not clear NPC walks around pool and only sometimes unbalances — bark/meow window unreadable. (2) When he falls in, water blue differs, doesn't look like he's swimming in the pool.

Fixes:
- Walking phase: normal walk loop around pool edge, relaxed arms, steady pace.
- Balancing window (only time bark/meow works): unmistakable telegraph — stops at edge, arms windmill, body wobbles/tilts side to side, one foot slips, sweat/motion marks, maybe "!" — lasts ~2s, clearly different from walking. Bark/meow outside window: no fall, maybe he glances.
- Fall: startled pose, arc into pool, big splash particles/ripples in pool blue/white.
- Swimming: SAME turquoise blue as pool surface (sample pool color, no darker/different blue patch or rectangle around him), head/shoulders/arms above waterline, ripples around body, swim to ladder, climb out dripping, resume walk.
- Reference sheet `pool-assets.js` (pool_splash_sheet): walk / balancing windmill / falling splash / swimming, identical pool blue, flat style matching sent visuals.
