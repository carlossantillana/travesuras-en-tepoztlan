# Character consistency bug (Mirella playtest, Dec 24, 2026)

Bug: hammock tío turns into a different person when he falls; visuals look off-style after falling. Generally: NPCs stay same person when seated/eating tacos, but every time they MOVE they become a different sprite/person.

Fix required:
- One canonical sprite/identity per NPC across ALL states: idle, walking (all directions/frames), balancing, falling, swimming, sleeping, tumbling, waking, cooking, bell reaction, walking to table, sitting, eating. Same face, hair, skin, clothes, proportions, flat style.
- Audit texture keys: movement code must not swap to a generic/different-person texture (likely walk frames or fallback code-drawn art with different design). Replace any mismatched walk/fall frames with frames derived from the canonical seated/eating sprite for that person.
- Tío specifically: sleeping in hammock, swinging, tumbling, on grass confused, getting up, walking, seated eating = same man (same shirt/shorts/sombrero), flat style matching sent visuals, no detailed/weird fall sprite.
- Same audit for pool NPC, cook, and every family member recruited by bell.
- Verify with a contact sheet: each NPC in every state side by side, screenshot in game walking + falling + eating.
