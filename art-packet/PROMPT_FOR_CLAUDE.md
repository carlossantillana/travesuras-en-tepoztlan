# Paste this to Claude
The repo carlossantillana/travesuras-en-tepoztlan now has new flat-style art wired in. Please work with it, do not revert it:
- src/game.js starts with ART_TEXTURES (35 sprites, base64 PNG, exact texture sizes) and GROUND_TEXTURES (g0 plaza, g1 comida, g2 casita grounds, base64 JPEG 2000x1400). Town.preload() loads both; makeArt()/drawMap() only fill keys not already loaded, so code-drawn art is the fallback for unmapped textures and g3.
- index.html is rebuilt from src/ (head+body+game.js). Keep rebuilding it after edits (./build.sh equivalent) and syntax-check game.js.
- Art direction: minimal flat, warm muted colors, no outlines, Mexican NPCs, Dory reddish-brown dachshund teal bandana, Felix boy long-haired grey-white cat NO bow. Wedding is NOT at house, no bride/groom. No generated background music. Intro video: use first version only, do not regenerate.
- Reference docs in art-packet/: START_HERE.md, FIT_ANALYSIS.md, INTEGRATION.md, MASTER_PROMPT.md, map specs.
Next tasks in order: 1) playtest/screenshot all 4 maps, fix sprite anchoring/scale/occlusion issues; 2) art for remaining 53 code-drawn textures (list in FIT_ANALYSIS/INTEGRATION) at exact sizes from docs/data/textures.json, add to ART_TEXTURES; 3) g3 turtle station ground + art; 4) add intro video scene (click-to-start, skippable) if video file added; 5) refresh docs/ via tools/export_visuals.js.
Do not change gameplay/logic unless asked. Commit in small steps with screenshots.
