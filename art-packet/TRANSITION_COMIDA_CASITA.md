# Transition: La Plaza de Comida -> La Casita (Mirella spec, Dec 24, 2026)

Problem: completing all Comida tasks does not trigger transition to next map. Short in-game sequence, no separate cutscene, no explicit instructions.

Once all Comida tasks complete:
1. Church bell rings, signaling 1 o'clock. SFX delivered: `church_bell` in `transition-assets.js` (3 tolls, WAV base64).
2. Dory and Felix stop, perk ears, look at each other (mirror opening cutscene reaction). Use alert pose: freeze movement ~1.5s, slight scale/ear perk, face each other.
3. Thought bubble above them with La Casita illustration. Sprite delivered: `casita_thought_bubble` (transparent PNG base64, flat style matching sent visuals).
4. Camera pans briefly toward exit, revealing path to La Casita now open (remove blocker/open gate, clear pathway dressing).
5. Camera returns to Dory/Felix, normal gameplay resumes.
6. Both players walk through exit -> seamless transition into La Casita.

Requirements: smooth camera, clear newly accessible pathway, visual/audio cues only, short and intuitive.
