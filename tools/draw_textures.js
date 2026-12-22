// Flat-style textures for Travesuras en Tepoztlán, matching Muse's art:
// no outlines, soft shading, warm muted colors, baked soft shadow under each object.
// Runs in a browser page; returns {key: dataURL} at exact texture sizes.
window.drawAll = function () {
  const SIZES = {painter:[70,120],chinelo:[110,140],tortuga:[64,44],chancla:[44,22],beto:[70,120],abuelo:[70,120],ufo:[220,110],kiosco:[260,210],alien:[60,96],grill:[160,100],umbrella:[150,150],car:[210,110],mari0:[70,120],mari1:[70,120],antenas:[44,40],turista:[70,120],nozzle:[40,20],spigot:[30,34],lechuga:[40,36],verdu:[140,110],shelf:[200,90],table:[200,100],oven:[220,170],flourshelf:[160,70],flour:[40,48],puesto:[380,140],frutas:[170,100],scent:[40,40],mesa2:[190,90],bowl:[110,56],bolsa:[36,44],barbastand:[420,120],coati:[86,56],caja:[70,70]};
  const K = 4, out = {};
  const shade = (hex, f) => { // f<0 darker, f>0 lighter
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255;
    const t = f < 0 ? 0 : 255, p = Math.abs(f);
    r = Math.round(r + (t - r) * p); g = Math.round(g + (t - g) * p); b = Math.round(b + (t - b) * p);
    return `rgb(${r},${g},${b})`;
  };
  for (const [key, [W, H]] of Object.entries(SIZES)) {
    const cv = document.createElement('canvas'); cv.width = W * K; cv.height = H * K;
    const c = cv.getContext('2d'); c.scale(K, K); c.lineCap = c.lineJoin = 'round';
    // --- helpers (all in target-pixel units) ---
    const E = (x, y, rx, ry, f, a = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), a, 0, 7); c.fill(); };
    const R = (x, y, w, h, f, rad = 2) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, rad); c.fill(); };
    const P = (f, ...v) => { c.fillStyle = f; c.beginPath(); c.moveTo(v[0], v[1]); for (let i = 2; i < v.length; i += 2) c.lineTo(v[i], v[i + 1]); c.closePath(); c.fill(); };
    const L = (f, w, ...v) => { c.strokeStyle = f; c.lineWidth = w; c.beginPath(); c.moveTo(v[0], v[1]); for (let i = 2; i < v.length; i += 2) c.lineTo(v[i], v[i + 1]); c.stroke(); };
    const Q = (f, w, x0, y0, cx, cy, x1, y1) => { c.strokeStyle = f; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(cx, cy, x1, y1); c.stroke(); };
    const shadow = (x, y, rx, ry) => E(x, y, rx, ry, 'rgba(150,110,70,0.28)');
    // shaded rounded box: base + darker right/bottom band + light top edge
    const BOX = (x, y, w, h, col, rad = 2) => { R(x, y, w, h, col, rad); c.save(); c.beginPath(); c.roundRect(x, y, w, h, rad); c.clip(); R(x + w * .72, y, w * .3, h, 'rgba(0,0,0,0.10)', 0); R(x, y + h - Math.min(4, h * .2), w, 6, 'rgba(0,0,0,0.10)', 0); R(x, y, w, Math.min(2, h * .15), 'rgba(255,255,255,0.18)', 0); c.restore(); };
    const BALL = (x, y, r, col) => { E(x, y, r, r, col); E(x + r * .25, y + r * .25, r * .75, r * .75, 'rgba(0,0,0,0.12)'); E(x - r * .3, y - r * .35, r * .35, r * .3, 'rgba(255,255,255,0.35)'); };
    const skins = ['#b97a50', '#a86b43', '#c68b5e', '#8f5a37', '#d19a6e'];
    // ---- a person, Muse proportions: head centre (35,12), feet ~104, shadow ~106 ----
    const person = o => {
      const sk = o.skin || skins[0], hair = o.hair || '#2a1d17', top = o.top || '#e8e2d3', bot = o.bottom || '#2e3a4f', shoe = o.shoe || '#4a2f22';
      shadow(35, 106, 17, 3.6);
      if (o.dress) { P(o.dress, 25, 58, 45, 58, 50, 92, 20, 92); P('rgba(0,0,0,0.10)', 38, 58, 45, 58, 50, 92, 40, 92); R(27, 92, 5, 11, sk, 2); R(38, 92, 5, 11, sk, 2); }
      else if (o.shorts) { R(25, 58, 20, 18, bot, 3); R(25.5, 75, 8, 27, sk, 3); R(36.5, 75, 8, 27, sk, 3); R(36.5, 58, 8, 18, 'rgba(0,0,0,0.12)', 3); }
      else { R(25, 58, 9.5, 45, bot, 3); R(35.5, 58, 9.5, 45, bot, 3); R(39, 58, 6, 45, 'rgba(0,0,0,0.13)', 3); }
      R(23.5, 101, 11, 5, shoe, 2.5); R(35.5, 101, 11, 5, shoe, 2.5);
      // torso
      P(top, 22, 26, 48, 26, 46, 60, 24, 60); R(22, 24, 26, 10, top, 6);
      P('rgba(0,0,0,0.10)', 39, 26, 48, 26, 46, 60, 40, 60);
      if (o.belt) R(24, 56, 22, 3.5, o.belt, 1);
      if (o.apron) { P(o.apron, 27, 34, 43, 34, 45, 82, 25, 82); R(29, 27, 12, 8, o.apron, 2); L('rgba(0,0,0,0.12)', .8, 27, 34, 43, 34); }
      if (o.vest) { P(o.vest, 22, 27, 31, 27, 30, 60, 24, 60); P(o.vest, 39, 27, 48, 27, 46, 60, 40, 60); R(25, 40, 5, 5, shade(o.vest, -.15), 1); R(40, 40, 5, 5, shade(o.vest, -.15), 1); }
      if (o.buttons) for (let y = 30; y < 58; y += 6) { E(30, y, 1.1, 1.1, o.buttons); E(40, y, 1.1, 1.1, o.buttons); }
      if (o.tie) P(o.tie, 33, 27, 37, 27, 38, 32, 35, 36, 32, 32);
      // arms
      const arm = o.arm || top;
      if (!o.armL) { R(15.5, 27, 7.5, 30, arm, 3.5); E(19.3, 60, 3.6, 3.8, sk); }
      if (!o.armR) { R(47, 27, 7.5, 30, arm, 3.5); R(47, 27, 7.5, 30, 'rgba(0,0,0,0.10)', 3.5); E(50.7, 60, 3.6, 3.8, sk); }
      if (o.short) { R(15.5, 38, 7.5, 18, sk, 3.5); R(47, 38, 7.5, 18, sk, 3.5); E(19.3, 59, 3.6, 3.8, sk); E(50.7, 59, 3.6, 3.8, sk); }
      // neck + head
      R(32, 18, 6, 8, shade(sk, -.08), 2);
      if (o.hairBack) o.hairBack();
      E(35, 12.5, 7.2, 8.2, sk); E(38.5, 13, 3.8, 7, 'rgba(0,0,0,0.07)');
      // hair
      c.save(); c.beginPath(); c.ellipse(35, 12.5, 7.6, 8.6, 0, 0, 7); c.clip();
      R(26, 2, 18, o.bald ? 0 : 6.5, hair, 3); if (o.hairSide) { R(26, 2, 3, 14, hair, 1); R(41, 2, 3, 14, hair, 1); }
      c.restore(); if (!o.bald) E(35, 5.5, 7.6, 3.6, hair);
      E(32.4, 12.6, .9, 1.1, '#1d1410'); E(37.6, 12.6, .9, 1.1, '#1d1410');
      if (o.mustache) R(31.5, 16, 7, 1.8, o.mustache, 1); else Q('rgba(80,40,30,0.55)', .7, 33, 17, 35, 18.2, 37, 17);
      if (o.glasses) { L(o.glasses, .7, 30.5, 12.5, 34, 12.5); L(o.glasses, .7, 36, 12.5, 39.5, 12.5); }
      if (o.extra) o.extra();
    };
    const sombrero = (col, band) => { E(35, 6.5, 29, 4.8, col); E(35, 7.5, 29, 3.2, 'rgba(0,0,0,0.12)'); P(col, 27, 6, 43, 6, 41, -2, 29, -2); E(35, -2, 6, 2, shade(col, .1)); R(27.5, 3, 15, 2.6, band, 1); };
    const D = {
      painter: () => person({skin: skins[2], top: '#5aa6a0', vest: '#b49a6a', bottom: '#8a7a5a', shoe: '#5a4030', hairBack: () => E(35, 9, 9.5, 8, '#2a1d17'), extra: () => { E(41.5, 6, 3, 3, '#2a1d17'); R(46, 38, 9, 12, '#e9dfc8', 1); R(47, 40, 7, 1, '#9a8d74', 0); R(47, 43, 7, 1, '#9a8d74', 0); R(47, 46, 5, 1, '#9a8d74', 0); }}),
      beto: () => person({skin: skins[1], top: '#c4483f', apron: '#f2ece0', bottom: '#3a3f4a', short: true, extra: () => { R(53, 52, 2, 14, '#8a8f96', 1); E(54, 50, 3, 2, '#8a8f96'); }}),
      turista: () => person({skin: skins[1], top: '#e9b949', bottom: '#b8a37a', shorts: true, short: true, extra: () => { L('#3c3c3c', .9, 30, 24, 35, 40, 40, 24); R(30, 37, 11, 8, '#3a3a3a', 2); E(35.5, 41, 2.6, 2.6, '#6c7a86'); E(35.5, 41, 1.3, 1.3, '#1d2a33'); E(35, 4, 11, 2.4, '#e8dcbc'); R(28.5, -1, 13, 5, '#e8dcbc', 2); }}),
      abuelo: () => person({skin: skins[3], hair: '#d9d6cf', top: '#f1ece0', bottom: '#6a5442', mustache: '#d9d6cf', glasses: '#3a2c24', extra: () => { for (let y = 32; y < 56; y += 6) { L('rgba(0,0,0,0.08)', .6, 28, y, 28, y + 3); L('rgba(0,0,0,0.08)', .6, 42, y, 42, y + 3); } L('#7a5536', 2, 55, 60, 57, 104); Q('#7a5536', 2, 55, 60, 54, 55, 51, 58); }}),
      mari0: () => person({skin: skins[0], top: '#1f2433', bottom: '#1f2433', buttons: '#d9d9d9', tie: '#b0302c', shoe: '#1a1a1a', extra: () => { sombrero('#22263a', '#cfcfcf'); for (let y = 62; y < 100; y += 6) { E(25, y, .9, .9, '#d9d9d9'); E(45, y, .9, .9, '#d9d9d9'); } R(46, 42, 14, 3.4, '#e2b84a', 1.5); P('#e2b84a', 58, 40, 64, 37, 64, 49, 58, 46); R(48, 38, 3, 4, '#e2b84a', 1); }}),
      mari1: () => person({skin: skins[2], top: '#1f2433', bottom: '#1f2433', buttons: '#d9d9d9', tie: '#b0302c', shoe: '#1a1a1a', extra: () => { sombrero('#22263a', '#cfcfcf'); for (let y = 62; y < 100; y += 6) { E(25, y, .9, .9, '#d9d9d9'); E(45, y, .9, .9, '#d9d9d9'); } E(43, 50, 10, 8.5, '#c08a4e', -.5); E(37, 42, 7.5, 6.5, '#c08a4e', -.5); E(41, 47, 2.6, 2.6, '#3a2616'); L('#6b4426', 2.2, 36, 41, 22, 28); }}),
      chinelo: () => { // a dancing Chinelo: tall flared hat with feathers, beard mask, beaded velvet robe
        shadow(55, 133, 26, 5);
        P('#1f3f8f', 36, 58, 74, 58, 86, 130, 24, 130); P('rgba(0,0,0,0.14)', 56, 58, 74, 58, 86, 130, 62, 130);
        for (let y = 66; y < 128; y += 8) for (let x = 30 + (y % 16 ? 4 : 0); x < 82; x += 8) if (x > 26 + (y - 58) * -.15 + 4 && x < 84 - (60 - y) * -.15 - 4) E(x, y, 1.3, 1.3, (x + y) % 3 ? '#f2d36b' : '#e8e8e8');
        R(36, 56, 38, 4, '#f2d36b', 1);
        R(24, 60, 12, 34, '#1f3f8f', 5); R(74, 60, 12, 34, '#1f3f8f', 5); E(30, 96, 4, 4, '#f6efe4'); E(80, 96, 4, 4, '#f6efe4');
        E(55, 44, 10, 11, '#f6efe4'); E(51, 42, 1.4, 1.6, '#1d1410'); E(59, 42, 1.4, 1.6, '#1d1410'); E(51, 40, 2.6, 1, '#1d1410'); E(59, 40, 2.6, 1, '#1d1410');
        P('#1d1410', 46, 49, 64, 49, 70, 40, 66, 58, 55, 64, 44, 58, 40, 40); // upturned beard
        P('#f2d36b', 42, 34, 68, 34, 78, 6, 32, 6); P('#d9573f', 44, 30, 66, 30, 72, 12, 38, 12); R(42, 32, 26, 4, '#3a7a5a', 1);
        for (let i = 0; i < 9; i++) { const x = 32 + i * 5.8, col = ['#e8478f', '#3fb2a8', '#f2d36b', '#7a5ec8', '#e8e8e8'][i % 5]; Q(col, 3.2, x + 2, 8, x - 3 + i * .6, -4, x - 6 + i * 1.4, 2); }
      },
      alien: () => { shadow(30, 92, 22, 4); BOX(12, 72, 36, 20, '#a9a298', 2); R(10, 70, 40, 5, '#bdb6ab', 2);
        R(24, 46, 12, 26, '#6fbf7f', 5); R(31, 46, 5, 26, 'rgba(0,0,0,0.10)', 4); R(17, 50, 7, 16, '#6fbf7f', 3); R(36, 50, 7, 16, '#5aaa6b', 3);
        E(30, 27, 15, 19, '#79c98a'); E(34, 30, 9, 15, 'rgba(0,0,0,0.08)'); E(23.5, 28, 5.5, 8, '#1c2a24', .5); E(36.5, 28, 5.5, 8, '#1c2a24', -.5); E(22, 25, 1.6, 2, 'rgba(255,255,255,0.6)'); E(35, 25, 1.6, 2, 'rgba(255,255,255,0.6)');
        L('#5aaa6b', 1.4, 25, 10, 22, 3); L('#5aaa6b', 1.4, 35, 10, 38, 3); E(22, 3, 2.2, 2.2, '#5aaa6b'); E(38, 3, 2.2, 2.2, '#5aaa6b'); },
      ufo: () => { E(110, 104, 70, 5, 'rgba(150,110,70,0.18)'); E(110, 40, 40, 30, '#bfe3ef'); E(118, 44, 26, 22, 'rgba(255,255,255,0.25)'); E(98, 30, 12, 8, 'rgba(255,255,255,0.45)');
        E(110, 62, 100, 22, '#a9b3bd'); E(110, 68, 100, 16, '#8d97a1'); E(110, 58, 98, 12, '#c4ccd3'); for (let i = 0; i < 9; i++) E(30 + i * 20, 70 + Math.sin(i / 8 * Math.PI) * 6, 4.5, 4, i % 2 ? '#f2d36b' : '#7fe0a0'); },
      kiosco: () => { shadow(130, 200, 118, 9); E(130, 190, 118, 16, '#b9a58c'); E(130, 186, 116, 13, '#d3c2a6'); E(130, 184, 104, 9, '#e2d4bb');
        for (const x of [42, 86, 130, 174, 218]) { R(x - 5, 86, 10, 98, '#efe6d5', 3); R(x + 1, 86, 4, 98, 'rgba(0,0,0,0.08)', 2); R(x - 7, 180, 14, 6, '#cbbca3', 2); }
        L('#9a7a5a', 2.5, 20, 160, 240, 160); for (let x = 26; x < 236; x += 12) L('#9a7a5a', 1.6, x, 160, x, 182);
        E(130, 52, 52, 40, '#bfe3ef'); E(142, 56, 34, 30, 'rgba(255,255,255,0.22)'); E(112, 38, 14, 10, 'rgba(255,255,255,0.5)');
        E(130, 82, 128, 24, '#a9b3bd'); E(130, 88, 128, 16, '#8d97a1'); E(130, 76, 124, 14, '#c4ccd3');
        for (let i = 0; i < 11; i++) E(18 + i * 22.4, 92 + Math.sin(i / 10 * Math.PI) * 6, 4.5, 4, i % 2 ? '#f2d36b' : '#7fe0a0'); },
      antenas: () => { R(6, 30, 32, 6, '#7fc98d', 3); Q('#5aaa6b', 1.6, 14, 31, 8, 18, 12, 8); Q('#5aaa6b', 1.6, 30, 31, 36, 18, 32, 8); BALL(12, 7, 5, '#8be09a'); BALL(32, 7, 5, '#8be09a'); },
      tortuga: () => { shadow(32, 39, 26, 4.5); E(53, 28, 7, 6, '#8a9b5a'); E(55, 26, 1.1, 1.1, '#1d1410'); for (const x of [16, 44]) { E(x, 35, 5, 4, '#8a9b5a'); }
        E(30, 24, 22, 15, '#5f7a3c'); E(30, 21, 19, 12, '#7d9a4c'); for (const [x, y] of [[30, 18], [20, 22], [40, 22], [25, 13], [35, 13]]) P('#6b8a42', x - 4, y, x, y - 3.5, x + 4, y, x + 2.5, y + 4, x - 2.5, y + 4); E(24, 14, 6, 3, 'rgba(255,255,255,0.18)'); E(10, 28, 4, 2.5, '#8a9b5a'); },
      lechuga: () => { shadow(20, 32, 15, 3); for (const [x, y, r, col] of [[12, 22, 9, '#5f9a44'], [28, 22, 9, '#5f9a44'], [20, 26, 10, '#6aa84d'], [20, 16, 11, '#7fbf5c'], [14, 14, 7, '#8fcb6a'], [26, 13, 7, '#8fcb6a'], [20, 12, 6, '#a6d982']]) E(x, y, r, r * .85, col); L('rgba(255,255,255,0.35)', .8, 20, 22, 20, 8); },
      verdu: () => { shadow(70, 104, 62, 5); // UFO souvenir stand (sign "RECUERDOS OVNI" is drawn by the game)
        for (const x of [12, 124]) R(x, 14, 4, 40, '#8a5a32', 1.5);
        BOX(8, 56, 124, 44, '#b98a55', 3); R(8, 70, 124, 2, 'rgba(0,0,0,0.12)', 0); R(8, 84, 124, 2, 'rgba(0,0,0,0.12)', 0); R(6, 52, 128, 7, '#d2a46c', 2);
        for (let i = 0; i < 8; i++) R(4 + i * 16.5, 6, 16.5, 14, i % 2 ? '#f1e6cc' : '#4fae7a', 1); for (let i = 0; i < 8; i++) E(12.2 + i * 16.5, 20, 8.2, 3.6, i % 2 ? '#f1e6cc' : '#4fae7a');
        for (const x of [28, 62, 96]) { E(x, 50, 6, 3, 'rgba(0,0,0,0.15)'); R(x - 3.5, 40, 7, 10, '#79c98a', 3); E(x, 35, 7, 8, '#86d396'); E(x - 2.7, 35, 2.2, 3.2, '#1c2a24', .4); E(x + 2.7, 35, 2.2, 3.2, '#1c2a24', -.4); }
        for (const x of [45, 79, 113]) { E(x, 44, 5, 4, '#bfe3ef'); E(x, 48, 11, 3.6, '#a9b3bd'); E(x, 47, 10, 2.2, '#c4ccd3'); for (let k = -1; k <= 1; k++) E(x + k * 5, 49.5, 1, 1, '#f2d36b'); } },
      chancla: () => { shadow(22, 18, 18, 3); E(22, 12, 19, 8, '#3f7fc2'); E(22, 13, 17, 6, '#5596d6'); E(24, 11, 13, 4, 'rgba(255,255,255,0.15)'); Q('#f2d36b', 2, 12, 7, 18, 14, 26, 6); },
      grill: () => { shadow(80, 95, 66, 5); for (const x of [26, 130]) { R(x, 50, 5, 44, '#3a3a3a', 2); } R(78, 50, 5, 44, '#3a3a3a', 2);
        BOX(14, 30, 132, 26, '#3c3f44', 4); R(14, 30, 132, 6, '#55595f', 3); R(18, 25, 124, 8, '#1f1f22', 3);
        for (let x = 22; x < 140; x += 8) L('#8a8f96', 1, x, 26, x, 32); for (const x of [40, 64, 92, 116]) { E(x, 26, 8, 3.2, '#8a4a2e'); E(x - 2, 25, 4, 1.4, '#b56a44'); }
        for (let i = 0; i < 12; i++) E(24 + i * 10, 33, 3, 1.6, i % 3 ? '#e8823a' : '#f2c14e'); },
      umbrella: () => { shadow(75, 144, 30, 5); E(75, 140, 18, 6, '#8a7a6a'); R(73, 50, 4, 92, '#9a8d7d', 2);
        c.save(); c.beginPath(); c.ellipse(75, 64, 72, 46, 0, Math.PI, 0); c.closePath(); c.clip();
        const n = 10; for (let i = 0; i < n; i++) { const a0 = Math.PI + i * Math.PI / n, a1 = a0 + Math.PI / n; c.fillStyle = i % 2 ? '#f1e6cc' : '#d9774f'; c.beginPath(); c.moveTo(75, 64); c.lineTo(75 + Math.cos(a0) * 90, 64 + Math.sin(a0) * 60); c.lineTo(75 + Math.cos(a1) * 90, 64 + Math.sin(a1) * 60); c.closePath(); c.fill(); }
        E(98, 50, 40, 40, 'rgba(0,0,0,0.08)'); E(55, 34, 22, 10, 'rgba(255,255,255,0.14)'); c.restore();
        E(75, 64, 72, 6, '#c9673f'); for (let i = 0; i < 10; i++) { const x = 9 + i * 14.7; c.fillStyle = i % 2 ? '#f1e6cc' : '#d9774f'; c.beginPath(); c.arc(x, 66, 7.4, 0, Math.PI); c.fill(); } E(75, 18, 3, 3, '#9a8d7d'); },
      car: () => { shadow(105, 103, 92, 6); P('#5a8fb0', 22, 60, 50, 60, 70, 32, 138, 32, 160, 60, 196, 64, 200, 88, 12, 88, 10, 70);
        P('rgba(0,0,0,0.12)', 10, 78, 200, 78, 200, 88, 12, 88); P('#cfe7f2', 76, 38, 104, 38, 104, 58, 58, 58); P('#cfe7f2', 110, 38, 134, 38, 152, 58, 110, 58); R(104, 36, 6, 24, '#5a8fb0', 0);
        R(12, 68, 10, 6, '#f2d36b', 2); R(190, 68, 8, 6, '#d8473b', 2); for (const x of [52, 160]) { E(x, 88, 15, 15, '#2b2b2e'); E(x, 88, 7, 7, '#a9b3bd'); } R(96, 64, 12, 2, 'rgba(0,0,0,0.25)', 1); },
      nozzle: () => { R(2, 7, 18, 7, '#3fae6a', 3); R(18, 6, 14, 9, '#f2c14e', 2); R(31, 8, 7, 5, '#d9a53a', 1.5); R(4, 9, 14, 2, 'rgba(255,255,255,0.3)', 1); },
      spigot: () => { shadow(15, 31, 10, 2.5); R(10, 6, 10, 26, '#9a9a96', 2); R(16, 6, 4, 26, 'rgba(0,0,0,0.12)', 1); R(17, 10, 10, 5, '#b9b9b4', 2); R(25, 10, 4, 9, '#b9b9b4', 1.5); E(15, 6, 6, 3, '#d8473b'); E(15, 5, 3, 1.4, '#ef7a6a'); },
      shelf: () => { shadow(100, 86, 92, 4); BOX(6, 20, 188, 62, '#a8743f', 3); R(6, 16, 188, 8, '#c58c52', 3); for (const x of [14, 76, 138]) { R(x, 30, 48, 40, '#94652f', 2); R(x + 2, 32, 44, 3, 'rgba(255,255,255,0.12)', 1); } },
      table: () => { shadow(100, 95, 90, 5); for (const x of [18, 176]) R(x, 40, 7, 52, '#7a5232', 2); BOX(8, 30, 184, 16, '#b98a55', 3); R(8, 28, 184, 6, '#d2a46c', 3);
        E(70, 26, 26, 9, '#efe3c8'); E(66, 23, 14, 4, 'rgba(255,255,255,0.4)'); R(110, 20, 50, 7, '#cfa06a', 3.5); R(104, 22, 8, 3, '#8a5a32', 1.5); R(158, 22, 8, 3, '#8a5a32', 1.5); for (let i = 0; i < 6; i++) E(30 + i * 28 + (i % 2) * 6, 34, 1.5, .8, 'rgba(255,255,255,0.6)'); },
      oven: () => { shadow(110, 158, 96, 8); P('#c96d4a', 14, 150, 206, 150, 206, 80, 14, 80); c.beginPath(); c.fillStyle = '#c96d4a'; c.ellipse(110, 82, 96, 66, 0, Math.PI, 0); c.fill();
        c.save(); c.beginPath(); c.ellipse(110, 82, 96, 66, 0, Math.PI, 0); c.rect(14, 80, 192, 70); c.clip(); for (let y = 30; y < 150; y += 12) for (let x = 14 + (y % 24 ? 0 : 10); x < 206; x += 20) R(x, y, 18, 10, (x + y) % 3 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)', 1.5); R(150, 10, 60, 140, 'rgba(0,0,0,0.10)', 0); c.restore();
        c.beginPath(); c.fillStyle = '#2b1a14'; c.ellipse(110, 118, 42, 34, 0, Math.PI, 0); c.lineTo(152, 140); c.lineTo(68, 140); c.closePath(); c.fill();
        for (let i = 0; i < 7; i++) E(80 + i * 10, 134, 4.5, 3, i % 2 ? '#e8823a' : '#f2c14e'); E(110, 124, 30, 10, 'rgba(242,193,78,0.25)'); R(60, 140, 100, 8, '#a95a3c', 2); },
      flourshelf: () => { shadow(80, 66, 72, 3.5); for (const x of [16, 140]) R(x, 44, 5, 20, '#7a5232', 1.5); BOX(8, 38, 144, 9, '#b98a55', 2); R(8, 37, 144, 3, '#d2a46c', 1.5); },
      flour: () => { shadow(20, 45, 15, 3); P('#efe7d6', 6, 14, 34, 14, 36, 44, 4, 44); P('rgba(0,0,0,0.08)', 24, 14, 34, 14, 36, 44, 26, 44); P('#e2d8c2', 8, 14, 32, 14, 28, 6, 12, 6); L('#b98a55', 1.4, 12, 10, 28, 10);
        R(9, 24, 22, 10, '#d9774f', 1.5); c.fillStyle = '#fff6e8'; c.font = 'bold 5.4px sans-serif'; c.textAlign = 'center'; c.fillText('HARINA', 20, 31); },
      puesto: () => { shadow(190, 134, 178, 6); // Susana's quesadilla stand: counter with comal at left, workspace at right
        BOX(8, 60, 364, 70, '#3fa59c', 3); for (let x = 8; x < 372; x += 26) R(x, 60, 13, 70, 'rgba(255,255,255,0.08)', 0); R(8, 124, 364, 6, 'rgba(0,0,0,0.12)', 0);
        R(4, 50, 372, 14, '#c9a06a', 3); R(4, 50, 372, 4, '#ddb985', 2);
        E(56, 56, 44, 12, '#2a2a2d'); E(56, 54, 40, 9, '#3d3d42'); E(48, 52, 14, 3, 'rgba(255,255,255,0.12)');
        for (const [x, col] of [[130, '#c43c32'], [160, '#ece6d6'], [190, '#e8a13a']]) { E(x, 54, 12, 5.5, '#efe7d6'); E(x, 52.5, 9.5, 3.5, col); }
        for (let i = 0; i < 5; i++) E(240, 55 - i * 2.2, 15, 4.5, i % 2 ? '#ecd9a6' : '#e2cc92');
        E(334, 56, 34, 8, '#e9dfcc'); for (const x of [26, 354]) R(x, 128, 6, 6, '#6b4426', 1); },
      frutas: () => { shadow(85, 96, 78, 4.5); BOX(14, 52, 142, 42, '#b98a55', 3); R(14, 64, 142, 2, 'rgba(0,0,0,0.12)', 0); R(14, 78, 142, 2, 'rgba(0,0,0,0.12)', 0);
        for (const x of [16, 150]) R(x, 6, 4, 50, '#8a5a32', 1.5); for (let i = 0; i < 9; i++) R(10 + i * 17, 2, 17, 16, i % 2 ? '#f1e6cc' : '#d9573f', 1); for (let i = 0; i < 9; i++) E(18.5 + i * 17, 18, 8.5, 4, i % 2 ? '#f1e6cc' : '#d9573f');
        const fr = [['#f2b33d', 6], ['#7fbf5c', 4.5], ['#e8823a', 6.5], ['#d8473b', 5], ['#f2d36b', 5.5]]; for (let i = 0; i < 11; i++) { const [col, r] = fr[i % 5]; BALL(24 + i * 12.4, 48 - (i % 2) * 3, r, col); } },
      scent: () => { for (const [x, y, r, a] of [[14, 26, 6, .55], [24, 18, 7, .5], [20, 10, 5, .4], [30, 28, 4.5, .45]]) E(x, y, r, r * .8, `rgba(242,193,78,${a})`); Q('rgba(232,163,58,0.7)', 1.6, 10, 34, 18, 24, 12, 16); Q('rgba(232,163,58,0.6)', 1.4, 24, 34, 32, 22, 26, 8); },
      mesa2: () => { shadow(95, 85, 88, 5); for (const y of [64]) BOX(6, y, 178, 9, '#a8743f', 2); for (const x of [18, 166]) R(x, 70, 6, 14, '#7a5232', 1.5);
        for (const x of [38, 146]) P('#7a5232', x - 3, 40, x + 3, 40, x + 12, 82, x + 6, 82); for (const x of [44, 152]) P('#7a5232', x - 3, 40, x + 3, 40, x - 6, 82, x - 12, 82);
        BOX(14, 30, 162, 14, '#b98a55', 3); R(14, 28, 162, 5, '#d2a46c', 3); for (let x = 30; x < 170; x += 32) R(x, 30, 1.2, 12, 'rgba(0,0,0,0.12)', 0); },
      bowl: () => { shadow(55, 50, 48, 5); P('#3f7fc2', 10, 22, 100, 22, 90, 46, 20, 46); E(55, 46, 35, 6, '#3570ad'); E(55, 22, 45, 10, '#5596d6'); E(55, 23, 36, 6.5, '#2f5f92'); E(55, 24, 30, 4, 'rgba(0,0,0,0.15)');
        E(55, 35, 4, 3.4, '#f1ece0'); for (const [x, y] of [[49, 30], [53, 28.5], [57, 28.5], [61, 30]]) E(x, y, 1.6, 1.6, '#f1ece0'); },
      bolsa: () => { shadow(18, 41, 13, 2.6); P('#d9b98a', 6, 10, 30, 10, 32, 40, 4, 40); P('rgba(0,0,0,0.10)', 22, 10, 30, 10, 32, 40, 24, 40); for (let x = 6; x < 31; x += 4) P('#d9b98a', x, 10, x + 2, 6, x + 4, 10); c.fillStyle = '#9a6a3a'; c.font = 'bold 4.6px sans-serif'; c.textAlign = 'center'; c.fillText('PAN', 18, 27); },
      barbastand: () => { shadow(210, 114, 200, 6); // counter: tortillas, onion, cilantro, limes; tray (x~54) and plate (x~366) are drawn by the game
        BOX(6, 42, 408, 72, '#8a5a36', 4); for (let x = 6; x < 414; x += 34) R(x + 2, 52, 30, 54, 'rgba(255,255,255,0.05)', 2); R(6, 106, 408, 8, 'rgba(0,0,0,0.12)', 0);
        R(2, 32, 416, 14, '#c9a06a', 3); R(2, 32, 416, 4, '#ddb985', 2);
        for (let i = 0; i < 6; i++) E(124, 38 - i * 2.6, 22, 6, i % 2 ? '#ecd9a6' : '#e2cc92');
        E(184, 37, 17, 7, '#efe7d6'); for (let i = 0; i < 10; i++) E(176 + (i * 7) % 17, 34 + (i * 3) % 5, 2.4, 1.8, '#fbf6ea');
        E(234, 37, 17, 7, '#efe7d6'); for (let i = 0; i < 10; i++) E(226 + (i * 7) % 17, 34 + (i * 3) % 5, 2.4, 1.8, '#4e9a46');
        for (const x of [276, 294, 312]) { c.fillStyle = '#7fbf5c'; c.beginPath(); c.arc(x, 38, 7.5, Math.PI, 0); c.closePath(); c.fill(); E(x, 38, 5.5, 1.6, '#c6e6a8'); } },
      coati: () => { shadow(42, 52, 32, 4); Q('#7a5232', 6, 16, 34, 2, 22, 8, 4); for (const t of [.25, .5, .75]) { const x = 16 + (8 - 16) * t - 8 * t * (1 - t) * 2, y = 34 + (4 - 34) * t; E(x, y, 3.6, 2, '#3a2616'); }
        E(42, 34, 22, 13, '#8a5e3a'); E(42, 30, 18, 8, '#9c6c44'); for (const x of [28, 36, 50, 58]) R(x - 2, 40, 5, 11, '#5e3e26', 2);
        E(64, 30, 10, 8, '#9c6c44'); P('#9c6c44', 68, 25, 84, 32, 70, 36); E(84, 32, 2.4, 2, '#2a1d17'); E(66, 27, 4, 2.2, '#e9dfc8'); E(66.5, 26.5, 1.2, 1.2, '#1d1410'); E(60, 22, 3, 3, '#7a5232'); },
      caja: () => { shadow(35, 66, 30, 3.5); // Vicky's cash register (bottom-anchored)
        BOX(6, 48, 58, 16, '#7d848c', 3); R(30, 55, 10, 3, '#d9d9d9', 1);
        BOX(10, 22, 50, 28, '#a3aab2', 4); for (let i = 0; i < 9; i++) R(16 + (i % 3) * 9, 26 + Math.floor(i / 3) * 7, 7, 5, i === 8 ? '#e8a13a' : '#eef0f2', 1.5);
        R(46, 27, 9, 19, '#8d949c', 2); BOX(16, 4, 30, 16, '#3c4047', 3); R(19, 7, 24, 10, '#2a2f2a', 1.5);
        c.fillStyle = '#7dff8a'; c.font = 'bold 8px monospace'; c.textAlign = 'center'; c.fillText('$25', 31, 15); }
    };
    D[key]();
    const o = document.createElement('canvas'); o.width = W; o.height = H; const oc = o.getContext('2d'); oc.imageSmoothingEnabled = true; oc.imageSmoothingQuality = 'high';
    // two-step downscale for smoother edges
    const mid = document.createElement('canvas'); mid.width = W * 2; mid.height = H * 2; const mc = mid.getContext('2d'); mc.imageSmoothingQuality = 'high'; mc.drawImage(cv, 0, 0, W * 2, H * 2);
    oc.drawImage(mid, 0, 0, W, H); out[key] = o.toDataURL('image/png');
  }
  return out;
};
