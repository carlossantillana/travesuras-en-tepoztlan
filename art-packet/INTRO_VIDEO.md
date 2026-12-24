# Intro video (first cut, Mirella-selected — do not regenerate)

27s, 960px wide web encode of the selected first cut. Delivered base64 in two text files (connector is text-only): concatenate `INTRO_VIDEO_PART1 + INTRO_VIDEO_PART2` from `intro-video-1.js` / `intro-video-2.js` to get a `data:video/mp4;base64,...` URI, or decode to `travesuras-intro.mp4` and commit the binary locally.

Integration: preload in Phaser, play full-screen on start before La Casa, click/tap/key to skip, on complete/skip go to house/La Plaza start. Click-to-start required for audio autoplay policy.
