/* [Opus] p8-pressure - Áp suất trên một bề mặt / Pressure on a surface (KHTN 8, Chương III).
 * Content only; graph data lives in lessons/manifest.js. All text and figures are original.
 * Numbers: brick 20 cm x 10 cm x 5 cm, 3 kg, weight F = 30 N (g ≈ 10 N/kg). Faces on the sand:
 *   big 20 x 10 = 200 cm2 = 0,02 m2 -> 1500 Pa; mid 20 x 5 = 100 cm2 = 0,01 m2 -> 3000 Pa; small 10 x 5 = 50 cm2 = 0,005 m2 -> 6000 Pa.
 * Drawing rules (so the pictures are true to the numbers):
 *   - a brick's front face is drawn to scale (s px per cm), its depth oblique (0,35 x depth, up and right);
 *     every front face is <rect class="brick brick-<face>" data-w data-h> (cm);
 *   - sink depth = 0,006 px per Pa (same as the widget model sinkDepth), drawn as <line class="sink" data-p data-depth>;
 *   - faces seen from below are <rect class="footprint" data-cm2> drawn to scale.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#2563eb', NAVY = '#1e3a8a', GREEN = '#15803d', RED = '#dc2626', PURPLE = '#7c3aed', EDGE = '#334155';
  var BR_FRONT = '#d9653b', BR_TOP = '#f2a27e', BR_SIDE = '#b44a26', BR_EDGE = '#7c2d12';
  var SAND_FRONT = '#fcd34d', SAND_TOP = '#fef3c7', SAND_SIDE = '#f2c230', SAND_EDGE = '#b45309';
  var WOOD = '#b7791f', SKIN = '#fcd9bd', SNOW = '#f1f5f9';
  var OBL = 0.35;

  /* the brick standing three ways: w x d is the face on the sand (cm), h the height (cm) */
  var FACE = {
    big:   { id: 'big',   w: 20, d: 10, h: 5 },
    mid:   { id: 'mid',   w: 20, d: 5,  h: 10 },
    small: { id: 'small', w: 10, d: 5,  h: 20 }
  };
  function pa(F, cm2) { return Math.round(F * 10000 / cm2); }          // p in Pa from F in N and S in cm2
  function sinkPx(p) { return +(p * 0.006).toFixed(3); }               // = KL.widgets['p8-pressure/sand'].model.sinkDepth

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- picture kit ---------- */
  function pic(inner, h) { return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function rect(x, y, w, h, fill, stroke, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + (extra || '') + '/>';
  }
  function line(x1, y1, x2, y2, color, w, dash, extra) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"' + (extra || '') + '/>';
  }
  function poly(pts, fill, stroke, w) {
    return '<polygon points="' + pts.map(function (p) { return (+p[0].toFixed(2)) + ',' + (+p[1].toFixed(2)); }).join(' ') + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '" stroke-linejoin="round"' : '') + '/>';
  }
  /* straight arrow with a filled head ending at (x2, y2) */
  function arr(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 14, hw = 8, bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a), px = -Math.sin(a) * hw, py = Math.cos(a) * hw;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="' + color + '" stroke-width="' + (w || 5) + '" stroke-linecap="round"/>' +
      '<path d="M' + x2 + ',' + y2 + ' L' + (bx + px).toFixed(1) + ',' + (by + py).toFixed(1) + ' L' + (bx - px).toFixed(1) + ',' + (by - py).toFixed(1) + ' Z" fill="' + color + '"/>';
  }
  /* a stack of n bricks standing on face f, s px per cm; x0 = left of the front face, yb = bottom of the front face */
  function bricks(x0, yb, f, s, n, label) {
    var w = f.w * s, hh = f.h * s, o = f.d * s * OBL, out = '';
    for (var k = 0; k < n; k++) {
      var b = yb - k * hh, yt = b - hh;
      out += poly([[x0 + w, b], [x0 + w + o, b - o], [x0 + w + o, yt - o], [x0 + w, yt]], BR_SIDE, BR_EDGE);
      if (k === n - 1) out += poly([[x0, yt], [x0 + w, yt], [x0 + w + o, yt - o], [x0 + o, yt - o]], BR_TOP, BR_EDGE);
      out += '<rect class="brick brick-' + f.id + '" data-w="' + f.w + '" data-h="' + f.h + '" x="' + x0 + '" y="' + yt + '" width="' + w + '" height="' + hh +
        '" fill="' + BR_FRONT + '" stroke="' + BR_EDGE + '" stroke-width="2"/>';
      if (label && k === n - 1) out += '<text x="' + (x0 + w / 2) + '" y="' + (yt + Math.min(hh / 2, 26) + 7) + '" text-anchor="middle" font-size="21" font-weight="800" fill="#fff">' + label + '</text>';
    }
    return out;
  }
  /* a glass tray of sand: front face x1..x2, sand surface ySand, bottom yBot, top band `band` deep (oblique) */
  function tray(x1, x2, ySand, yBot, band) {
    var s = poly([[x1, ySand], [x2, ySand], [x2 + band, ySand - band], [x1 + band, ySand - band]], SAND_TOP, SAND_EDGE) +
      poly([[x2, ySand], [x2 + band, ySand - band], [x2 + band, yBot - band], [x2, yBot]], SAND_SIDE, SAND_EDGE) +
      rect(x1, ySand, x2 - x1, yBot - ySand, SAND_FRONT, SAND_EDGE, 0);
    for (var i = 0; i < Math.round((x2 - x1) / 16); i++) {
      s += '<circle cx="' + (x1 + 8 + ((i * 53) % (x2 - x1 - 16))) + '" cy="' + (ySand + 8 + ((i * 29) % Math.max(4, yBot - ySand - 14))) + '" r="1.8" fill="#d97706" opacity="0.55"/>';
    }
    return s;
  }
  /* n bricks on face f sunk into the sand of a tray (front faces against the glass). p decides the depth. */
  function sunk(x0, ySand, f, s, n, p, label) {
    var dep = sinkPx(p), yb = ySand + dep, w = f.w * s, o = f.d * s * OBL, xR = x0 + w;
    return bricks(x0, yb, f, s, n, label) + rect(x0, ySand, w, dep, SAND_FRONT, null, 0, ' opacity="0.4"') +
      poly([[xR, ySand], [xR + o, ySand - o], [xR + o, ySand]], SAND_TOP) + rect(xR + 1, ySand, o, dep + 1, SAND_FRONT, null, 0) +
      line(x0 - 4, ySand, xR + 4, ySand, SAND_EDGE, 2.5, '6 4') +
      line(x0 - 10, ySand, x0 - 10, yb, RED, 4, null, ' class="sink" data-face="' + f.id + '" data-n="' + n + '" data-p="' + p + '" data-depth="' + dep + '"') +
      line(x0 - 15, ySand, x0 - 5, ySand, RED, 3) + line(x0 - 15, yb, x0 - 5, yb, RED, 3);
  }
  /* a face seen from below, to scale (s px per cm), with a grid of 5 cm x 5 cm squares (25 cm2 each) */
  function footprint(x, y, f, s, grid) {
    var w = f.w * s, hh = f.d * s, out = '<rect class="footprint" data-cm2="' + (f.w * f.d) + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" fill="' + BR_TOP + '" stroke="' + BR_EDGE + '" stroke-width="2.5"/>';
    if (grid) {
      for (var gx = 5; gx < f.w; gx += 5) out += line(x + gx * s, y, x + gx * s, y + hh, BR_EDGE, 1.5);
      for (var gy = 5; gy < f.d; gy += 5) out += line(x, y + gy * s, x + w, y + gy * s, BR_EDGE, 1.5);
    }
    return out;
  }

  /* ---------- figures ---------- */
  /* Sizes: a two-language label is 23 (Vietnamese) + 18 (English); a label shared by both languages is at least 21. */
  var L23 = { size: 23, weight: 800, fill: INK };
  function opt(o) { return Object.assign({}, L23, o); }
  function sym(x, y, s, o) { return T(x, y, s, s, Object.assign({ size: 21, weight: 800, fill: INK }, o)); }   // numbers, units and formulas: one label for both languages
  var S5 = 5;   // 5 px per cm in the three-brick pictures
  var X_BIG = 36, X_MID = 176, X_SMALL = 307;   // left edges of the front faces (100, 100, 50 px wide)
  var C_BIG = X_BIG + 50, C_MID = X_MID + 50, C_SMALL = X_SMALL + 25;

  /* Hook: the same 3 kg brick held over the sand three ways */
  var figHook = pic(
    T(200, 30, 'Cùng một viên gạch 3 kg', 'The same 3 kg brick', L23) +
    tray(14, 372, 226, 266, 14) +
    bricks(X_BIG, 178, FACE.big, S5, 1, '3 kg') + bricks(X_MID, 178, FACE.mid, S5, 1, '3 kg') + bricks(X_SMALL, 178, FACE.small, S5, 1, '3 kg') +
    arr(C_BIG, 184, C_BIG, 220, MUTED, 4) + arr(C_MID, 184, C_MID, 220, MUTED, 4) + arr(C_SMALL, 184, C_SMALL, 220, MUTED, 4) +
    sym(C_BIG + 24, 204, '?', { size: 22, fill: RED }) + sym(C_MID + 24, 204, '?', { size: 22, fill: RED }) + sym(C_SMALL + 24, 204, '?', { size: 22, fill: RED }), 280);

  /* Chain A1: a brick lying on a table presses down with 30 N, at right angles to the table top */
  var picPressDown = pic(
    T(200, 30, 'Viên gạch nằm trên mặt bàn', 'A brick lying on a table', L23) +
    rect(40, 140, 320, 16, WOOD, '#78350f', 3) + rect(46, 156, 14, 92, WOOD, '#78350f', 2) + rect(340, 156, 14, 92, WOOD, '#78350f', 2) +
    bricks(120, 140, FACE.big, 7, 1) + sym(152, 130, '3 kg', { fill: '#fff' }) +
    arr(190, 141, 190, 236, RED, 6) +
    '<circle cx="190" cy="140" r="7" fill="' + RED + '" stroke="#fff" stroke-width="3" data-role="point"/>' +
    T(122, 200, 'điểm đặt', 'acts here', opt({ fill: RED })) + arr(150, 177, 184, 149, RED, 3) +
    '<path d="M203,140 L203,153 L190,153" fill="none" stroke="#fff" stroke-width="2.5"/>' +
    T(200, 184, 'áp lực', 'pressing force', opt({ fill: RED, anchor: 'start' })) +
    sym(204, 236, 'F = 30 N', { fill: RED, anchor: 'start' }), 260);

  /* Chain A2: a thumb pushes a drawing pin into a wall: the force is horizontal, at right angles to the wall */
  var picThumb = pic(
    T(200, 30, 'Ấn đinh ghim vào tường', 'Pushing a drawing pin into a wall', L23) +
    rect(300, 66, 44, 160, '#e2e8f0', '#94a3b8', 0) + line(300, 104, 344, 104, '#cbd5e1', 2) + line(300, 144, 344, 144, '#cbd5e1', 2) + line(300, 184, 344, 184, '#cbd5e1', 2) +
    rect(70, 86, 150, 48, SKIN, '#c2410c', 24) + rect(186, 92, 26, 34, '#fde7d6', '#c2410c', 9) +
    rect(220, 80, 12, 60, BLUE, NAVY, 4) + line(232, 110, 300, 110, MUTED, 4) + poly([[300, 106], [316, 110], [300, 114]], MUTED) +
    arr(301, 178, 392, 178, RED, 6) +
    '<circle cx="300" cy="178" r="7" fill="' + RED + '" stroke="#fff" stroke-width="3" data-role="point"/>' +
    '<path d="M300,165 L313,165 L313,178" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' +
    T(152, 184, 'áp lực lên tường', 'pressing force on the wall', opt({ fill: RED })), 244);

  /* Chain A3: pulling a box along the floor: the pull is parallel to the floor, only the downward press is a pressing force */
  var picPull = pic(
    T(200, 30, 'Lực nào ép lên sàn?', 'Which force presses on the floor?', L23) +
    rect(20, 170, 360, 14, '#d6d3d1', EDGE, 2) +
    rect(40, 100, 110, 70, '#fdba74', '#9a3412', 6) + line(40, 135, 150, 135, '#9a3412', 2) +
    arr(150, 142, 330, 142, GREEN, 6) +
    T(276, 105, 'kéo song song sàn', 'pull along the floor', opt({ fill: GREEN })) +
    arr(95, 171, 95, 242, RED, 6) +
    '<circle cx="95" cy="170" r="7" fill="' + RED + '" stroke="#fff" stroke-width="3" data-role="point"/>' +
    T(112, 212, 'áp lực lên sàn', 'pressing force on the floor', opt({ fill: RED, anchor: 'start' })), 256);

  /* Chain B1: the brick sunk into sand three ways, same F = 30 N; depths 9, 18, 36 px (1500, 3000, 6000 Pa) */
  var picSink3 = pic(
    T(200, 30, 'Cùng 30 N, ba mặt khác nhau', 'The same 30 N, three different faces', L23) +
    tray(14, 372, 176, 230, 14) +
    sunk(X_BIG, 176, FACE.big, S5, 1, pa(30, 200)) + sunk(X_MID, 176, FACE.mid, S5, 1, pa(30, 100)) + sunk(X_SMALL, 176, FACE.small, S5, 1, pa(30, 50)) +
    sym(C_BIG, 258, '200 cm²') + sym(C_MID, 258, '100 cm²') + sym(C_SMALL, 258, '50 cm²'), 276);

  /* Chain B2: the three faces from below, 6 px per cm, grid of 25 cm2 squares: 8, 4, 2 squares; 30 N shared: 3,75 N, 7,5 N, 15 N each */
  var picFootprint = pic(
    T(200, 30, 'Mỗi ô vuông rộng 25 cm²', 'Each square is 25 cm²', L23) +
    footprint(25, 74, FACE.big, 6, true) + footprint(170, 74, FACE.mid, 6, true) + footprint(315, 74, FACE.small, 6, true) +
    sym(85, 162, '200 cm²') + sym(230, 162, '100 cm²') + sym(345, 162, '50 cm²') +
    T(200, 200, 'Lực lên mỗi ô:', 'Force on each square:', opt({ fill: RED })) +
    T(85, 250, '3,75 N', '3.75 N', opt({ fill: RED })) + T(230, 250, '7,5 N', '7.5 N', opt({ fill: RED })) + sym(345, 250, '15 N', { size: 23, fill: RED }) +
    T(200, 304, 'Mặt nhỏ, mỗi ô chịu lực lớn', 'Small face: more force per square', L23), 344);

  /* Chain B3: the formula */
  var picFormula = pic(
    rect(90, 14, 220, 90, '#dbeafe', BLUE, 16) +
    T(200, 76, 'p = F/S', 'p = F/S', { size: 44, weight: 800, fill: NAVY }) +
    T(48, 140, 'p: áp suất (Pa)', 'p: pressure (Pa)', opt({ anchor: 'start' })) +
    T(48, 188, 'F: áp lực (N)', 'F: pressing force (N)', opt({ anchor: 'start' })) +
    T(48, 236, 'S: diện tích bị ép (m²)', 'S: area pressed (m²)', opt({ anchor: 'start' })) +
    sym(200, 298, '1 Pa = 1 N/m²', { size: 24, fill: GREEN }), 316);

  /* Chain C1: 1 m2 = 100 cm x 100 cm, drawn 180 px (1,8 px per cm), grid of 10 cm squares (100 cm2 each);
   * the big face 20 x 10 cm = 36 x 18 px = 2 of the 100 squares = 0,02 m2 */
  var picM2 = (function () {
    var s = '', i;
    s += rect(20, 24, 180, 180, '#eff6ff', null, 0);
    for (i = 1; i < 10; i++) s += line(20 + i * 18, 24, 20 + i * 18, 204, '#93c5fd', 1.5) + line(20, 24 + i * 18, 200, 24 + i * 18, '#93c5fd', 1.5);
    s += '<rect class="footprint" data-cm2="200" x="20" y="24" width="36" height="18" fill="' + BR_FRONT + '" stroke="' + BR_EDGE + '" stroke-width="2"/>';
    s += rect(20, 24, 180, 180, 'none', BLUE, 0);
    s += sym(110, 230, '100 cm');
    s += T(110, 264, 'mỗi ô 100 cm²', 'each square: 100 cm²', opt({ weight: 700, fill: MUTED }));
    s += sym(302, 56, '1 m²', { size: 26, fill: BLUE });
    s += sym(302, 92, '100 cm × 100 cm');
    s += sym(302, 126, '= 10 000 cm²', { fill: BLUE });
    s += '<rect class="footprint" data-cm2="200" x="226" y="164" width="36" height="18" fill="' + BR_FRONT + '" stroke="' + BR_EDGE + '" stroke-width="2"/>';
    s += sym(272, 181, '200 cm²', { anchor: 'start' });
    s += T(312, 222, '= 0,02 m²', '= 0.02 m²', opt({ fill: GREEN }));
    return pic(s, 306);
  })();

  /* Chain C2: the three results, F = 30 N; face swatches to scale at 2 px per cm */
  function calcRow(y, f, Svi, Sen, p) {
    var hh = f.d * 2;
    return footprint(26, y - 6 - hh / 2, f, 2, false) +
      T(126, y, Svi + ' m²', Sen + ' m²', L23) + T(236, y, '30/' + Svi, '30/' + Sen, L23) + sym(347, y, p + ' Pa', { fill: GREEN });
  }
  var picCalc = pic(
    T(200, 30, 'p = F/S với F = 30 N', 'p = F/S with F = 30 N', L23) +
    sym(126, 82, 'S', { fill: MUTED }) + sym(236, 82, 'F/S', { fill: MUTED }) + sym(347, 82, 'p', { fill: MUTED }) + line(16, 94, 384, 94, '#cbd5e1', 2) +
    calcRow(124, FACE.big, '0,02', '0.02', pa(30, 200)) + calcRow(186, FACE.mid, '0,01', '0.01', pa(30, 100)) + calcRow(248, FACE.small, '0,005', '0.005', pa(30, 50)), 288);

  /* Myth figure: 2 bricks lying flat (60 N on 200 cm2 = 3000 Pa) sink less than 1 brick on its end (30 N on 50 cm2 = 6000 Pa) */
  var figStack = pic(
    T(200, 30, 'Lực lớn hơn thì lún sâu hơn?', 'A bigger force, a deeper dent?', L23) +
    tray(14, 372, 182, 236, 14) +
    sunk(50, 182, FACE.big, S5, 2, pa(60, 200), '2 × 3 kg') + sunk(250, 182, FACE.small, S5, 1, pa(30, 50), '3 kg') +
    sym(100, 264, 'F = 60 N') + sym(275, 264, 'F = 30 N') +
    sym(100, 294, 'p = 3000 Pa', { fill: GREEN }) + sym(275, 294, 'p = 6000 Pa', { fill: GREEN }), 310);

  /* Chain D1: the same push on a blunt and a sharp blade; the sharp edge cuts far deeper into a block of butter */
  var picKnife = pic(
    T(200, 30, 'Cùng lực ấn, hai lưỡi dao', 'The same push on two blades', L23) +
    rect(20, 154, 360, 64, '#fde68a', SAND_EDGE, 6) +
    poly([[80, 96], [140, 96], [125, 162], [95, 162]], '#cbd5e1', EDGE, 2.5) +
    poly([[260, 96], [320, 96], [291, 196], [289, 196]], '#cbd5e1', EDGE, 2.5) +
    arr(110, 62, 110, 92, RED, 5) + arr(290, 62, 290, 92, RED, 5) +
    sym(122, 84, 'F', { fill: RED, anchor: 'start' }) + sym(302, 84, 'F', { fill: RED, anchor: 'start' }) +
    T(110, 246, 'lưỡi cùn', 'blunt blade', L23) + T(290, 246, 'lưỡi sắc', 'sharp blade', L23) +
    T(110, 296, 'S lớn → p nhỏ', 'big S → small p', L23) + T(290, 296, 'S nhỏ → p lớn', 'small S → big p', opt({ fill: RED })), 336);

  /* Chain D2: boots sink deep into snow, skis stay on top */
  function person(cx, legEnd, legSpread) {
    return '<circle cx="' + cx + '" cy="78" r="14" fill="' + SKIN + '" stroke="#c2410c" stroke-width="2"/>' +
      line(cx, 94, cx, 138, BLUE, 10) + line(cx, 102, cx - 22, 128, BLUE, 6) + line(cx, 102, cx + 22, 128, BLUE, 6) +
      line(cx, 136, cx - legSpread, legEnd, NAVY, 8) + line(cx, 136, cx + legSpread, legEnd, NAVY, 8);
  }
  var picSnow = pic(
    T(200, 30, 'Đi trên tuyết', 'Walking on snow', L23) +
    rect(14, 170, 372, 96, SNOW, '#94a3b8', 4) +
    '<ellipse cx="100" cy="172" rx="26" ry="6" fill="#cbd5e1"/>' + '<g transform="translate(0,26)">' + person(100, 174, 9) + '</g>' +
    rect(15.5, 175, 369, 89.5, SNOW, null, 0) +
    person(290, 166, 9) + rect(214, 164, 152, 7, BLUE, NAVY, 3) +
    T(104, 222, 'giày: lún sâu', 'boots: sink deep', opt({ fill: RED })) +
    T(290, 222, 'ván: ít lún', 'skis: hardly sink', opt({ fill: GREEN })), 280);

  /* Chain D3: how to raise or lower p */
  var picRules = pic(
    sym(200, 34, 'p = F/S', { size: 24, fill: NAVY }) +
    rect(14, 50, 180, 222, '#fee2e2', RED, 16) + rect(206, 50, 180, 222, '#dcfce7', GREEN, 16) +
    T(104, 84, 'Tăng áp suất', 'Raise pressure', opt({ fill: RED })) +
    T(104, 136, 'tăng F', 'bigger F', L23) +
    T(104, 184, 'hoặc giảm S', 'or smaller S', L23) +
    T(104, 236, 'dao sắc', 'sharp knife', opt({ weight: 700, fill: MUTED })) +
    T(296, 84, 'Giảm áp suất', 'Lower pressure', opt({ fill: GREEN })) +
    T(296, 136, 'giảm F', 'smaller F', L23) +
    T(296, 184, 'hoặc tăng S', 'or bigger S', L23) +
    T(296, 236, 'ván trượt', 'skis', opt({ weight: 700, fill: MUTED })), 286);

  /* Practice p-friction: the brick on its end, then laid flat; the two quantities asked about have question marks */
  var figFriction = pic(
    T(200, 34, 'Cùng một viên gạch', 'The same brick', L23) +
    line(20, 190, 380, 190, EDGE, 3) +
    bricks(40, 190, FACE.small, S5, 1) + bricks(240, 190, FACE.big, S5, 1) +
    arr(140, 150, 216, 150, MUTED, 4) +
    T(75, 222, 'dựng đứng', 'upright', opt({ weight: 700 })) + T(300, 222, 'nằm', 'lying flat', opt({ weight: 700 })) +
    T(200, 290, 'Áp suất: ?', 'Pressure: ?', opt({ fill: RED })) + T(200, 346, 'Lực kéo: ?', 'Pull: ?', opt({ fill: BLUE })), 386);

  /* Summary map (400 wide so labels stay readable on a phone) */
  var figMap = (function () {
    function cell(x, y, w, h, inner, vi, en, stroke) {
      return rect(x, y, w, h, '#fff', stroke, 16) + inner + T(x + w / 2, y + h - 34, vi, en, L23);
    }
    var s = '<svg viewBox="0 0 400 678" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="678" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4" fill="none"><path d="M200,112 L100,130"/><path d="M200,112 L300,130"/><path d="M200,112 L200,326"/><path d="M200,430 L100,446"/><path d="M200,430 L300,446"/></g>';
    /* 1: pressing force at right angles (brick on a table, 4 px per cm) */
    s += cell(8, 130, 184, 180, rect(26, 200, 148, 10, WOOD, '#78350f', 2) + bricks(50, 200, FACE.big, 4, 1) + arr(90, 202, 90, 248, RED, 5) +
        '<circle cx="90" cy="200" r="5" fill="' + RED + '" stroke="#fff" stroke-width="2" data-role="point"/>',
      'Ép vuông góc', 'At right angles', RED);
    /* 2: small S, deeper dent (3 px per cm; depths 9 and 36 px for 1500 and 6000 Pa) */
    s += cell(208, 130, 184, 180, tray(222, 362, 196, 248, 8) + sunk(238, 196, FACE.big, 3, 1, pa(30, 200)) + sunk(322, 196, FACE.small, 3, 1, pa(30, 50)),
      'S nhỏ: lún sâu', 'Small S: deep dent', BLUE);
    /* 3: units */
    s += cell(8, 326, 384, 104, sym(98, 364, '1 Pa = 1 N/m²', { fill: PURPLE }) + sym(284, 364, '1 m² = 10 000 cm²', { fill: PURPLE }), 'Đơn vị: pascal (Pa)', 'Unit: pascal (Pa)', PURPLE);
    /* 4: raise p: a sharp blade */
    s += cell(8, 446, 184, 224, rect(32, 556, 136, 40, '#fde68a', SAND_EDGE, 4) + poly([[70, 470], [130, 470], [101, 584], [99, 584]], '#cbd5e1', EDGE, 2.5),
      'Dao sắc: p lớn', 'Sharp edge: big p', RED);
    /* 5: lower p: skis and tank tracks */
    var ski = '<circle cx="300" cy="464" r="10" fill="' + SKIN + '" stroke="#c2410c" stroke-width="2"/>' + line(300, 476, 300, 502, BLUE, 8) +
      line(300, 500, 292, 520, NAVY, 6) + line(300, 500, 308, 520, NAVY, 6) + rect(240, 518, 120, 5, BLUE, NAVY, 2);
    var tank = rect(250, 556, 100, 24, '#65a30d', '#3f6212', 4) + rect(280, 540, 40, 18, '#65a30d', '#3f6212', 4) + line(318, 548, 358, 544, '#3f6212', 5) +
      rect(240, 578, 120, 24, '#475569', '#1e293b', 12);
    [254, 277, 300, 323, 346].forEach(function (x) { tank += '<circle cx="' + x + '" cy="590" r="7" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>'; });
    s += cell(208, 446, 184, 224, rect(228, 524, 144, 8, SNOW, '#94a3b8', 2) + ski + tank, 'S lớn: p nhỏ', 'Big S: small p', GREEN);
    s += rect(70, 12, 260, 100, '#dbeafe', BLUE, 18) +
      T(200, 44, 'ÁP SUẤT', 'PRESSURE', opt({ fill: NAVY })) +
      sym(200, 100, 'p = F/S', { size: 24, fill: NAVY });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'p8-pressure',
    version: 6,
    minutes: 35,
    summary: q('Cùng một viên gạch, sao đặt kiểu này lún sâu, kiểu kia lún nông? Vì sao dao sắc dễ cắt, còn ván trượt lại giúp đi trên tuyết không bị lún?',
      'The same brick sinks deep one way and only a little another way. Why? Why does a sharp knife cut easily, and why do skis keep you on top of snow?'),

    terms: [
      { vi: 'áp lực', en: 'pressing force', note: q('lực ép có phương vuông góc với mặt bị ép', 'a force that presses at right angles to a surface') },
      { vi: 'áp suất', en: 'pressure', note: q('độ lớn áp lực trên một đơn vị diện tích bị ép', 'the size of the pressing force on each unit of area') },
      { vi: 'diện tích bị ép', en: 'area pressed', note: q('phần mặt chịu lực ép, kí hiệu S', 'the part of the surface being pressed, written S') },
      { vi: 'pascal (Pa)', en: 'pascal (Pa)', note: q('1 Pa = 1 N/m²', '1 Pa = 1 N/m²') },
      { vi: 'niutơn trên mét vuông (N/m²)', en: 'newtons per square metre (N/m²)' },
      { vi: 'trọng lượng', en: 'weight', note: q('vật 1 kg có trọng lượng khoảng 10 N (g ≈ 10 N/kg)', 'a 1 kg object has a weight of about 10 N (g ≈ 10 N/kg)') },
      { vi: 'mét vuông (m²)', en: 'square metre (m²)', note: q('1 m² = 10 000 cm²', '1 m² = 10 000 cm²') },
      { vi: 'vuông góc', en: 'at right angles (perpendicular)' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Vì sao đầu đinh nhọn dễ đóng hơn và đơn vị Pascal', en: 'Why sharp nails pierce easily and the Pascal unit' },
        url: 'https://www.youtube.com/watch?v=DLN6lmyjxhw' },
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm lon bẹp và hiện tượng áp suất khí quyển', en: 'Crushed-can experiment and atmospheric pressure' },
        url: 'https://www.youtube.com/watch?v=R32NFl1JJ_0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Áp lực, công thức áp suất và cách tăng giảm áp suất', en: 'Normal force, pressure formula, and changing pressure' },
        url: 'https://www.youtube.com/watch?v=nuRjplm0Cz4' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Áp suất, lực và diện tích (tiếng Anh)', 'Pressure, force and area (English)'),
        url: search('pressure force and area explained for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Vì sao giày đi tuyết giúp không bị lún (tiếng Anh)', 'Why snowshoes stop you sinking (English)'),
        url: search('why snowshoes work pressure area') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Giả sử con có một viên gạch đặc 20 cm × 10 cm × 5 cm nặng 3 kg và một khay cát mịn. Có ba cách đặt gạch xuống cát: nằm, nghiêng và dựng đứng.',
          'Suppose you have a solid brick 20 cm × 10 cm × 5 cm with a mass of 3 kg, and a tray of fine sand. The brick can go on the sand three ways: lying flat, on its side, or standing on its end.'),
        figure: { svg: figHook,
          alt: q('Cùng một viên gạch 3 kg ở ba tư thế phía trên khay cát: nằm, nghiêng và dựng đứng. Mũi tên chỉ xuống cát, dưới mỗi viên có dấu hỏi.',
            'The same 3 kg brick held above a tray of sand three ways: lying flat, on its side and standing on its end. Arrows point down to the sand, with a question mark under each.') },
        prompt: q('Đặt cách nào thì gạch lún xuống cát sâu nhất?', 'Which way makes the brick sink deepest into the sand?'),
        options: [
          { text: q('Đặt nằm ngang', 'Lying flat') },
          { text: q('Ba cách như nhau', 'All three the same') },
          { text: q('Đặt dựng đứng', 'Standing upright') }
        ],
        answer: 2,
        reveal: q('Đặt dựng đứng thì gạch lún sâu nhất. Đặt cách nào gạch cũng ép xuống cát cùng một lực 30 N (lấy g ≈ 10 N/kg), nhưng khi dựng đứng, lực ấy dồn vào mặt nhỏ nhất (50 cm²) nên mỗi phần cát chịu lực lớn nhất. Lực ép trên mỗi đơn vị diện tích gọi là **áp suất**.',
          'Standing on its end sinks deepest. Every way, the brick presses on the sand with the same 30 N (taking g ≈ 10 N/kg). But on its end, that force is packed onto the smallest face (50 cm²), so each bit of sand takes the most force. The force on each unit of area is called **pressure**.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Giả sử viên gạch nặng 3 kg, đặt trong một khay kính đựng cát. Con chọn **mặt đặt xuống cát** và **số viên chồng lên nhau**, rồi xem gạch lún sâu bao nhiêu. Dưới hình ghi lực ép F, diện tích bị ép S và áp suất p.',
          'Suppose a brick with a mass of 3 kg stands in a glass tray of sand. Choose **the face on the sand** and **how many bricks are stacked**, then see how deep it sinks. Under the picture you can read the pressing force F, the area pressed S and the pressure p.'),
        widget: 'p8-pressure/sand',
        tasks: [
          { id: 'faces', auto: true, text: q('Thử đủ ba mặt với 1 viên gạch. Mặt nào làm gạch lún sâu nhất?', 'Try all three faces with 1 brick. Which face makes it sink deepest?') },
          { id: 'explain', auto: true, text: q('Đoán trước mặt nào lún sâu nhất, xoay gạch kiểm tra, rồi chọn lời giải thích đúng.', 'Guess which face sinks deepest, turn the brick to check, then pick the right reason.') },
          { id: 'stack', auto: true, text: q('Chồng thêm gạch nhưng giữ nguyên mặt đặt. Lực ép và vết lún thay đổi thế nào?', 'Stack more bricks but keep the same face down. How do the force and the dent change?') },
          { id: 'same-p', auto: true, text: q('Tìm hai cách đặt khác nhau mà gạch lún sâu bằng nhau. Vì sao lại bằng nhau?', 'Find two different setups that sink just as deep. Why are they equal?') },
          { id: 'deepest', auto: true, text: q('Tìm cách làm gạch lún sâu nhất trong khay.', 'Find the setup that sinks deepest in the tray.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Ở bước 2, cùng một viên gạch mà vết lún lúc sâu lúc nông. Trước hết ta xem lực nào làm gạch lún, rồi tìm con số cho biết lún sâu hay nông.',
            'In step 2 the same brick made deep dents and shallow ones. First let us see which force makes it sink, then find the number that tells how deep.') },
          { type: 'chain', title: q('Áp lực là gì?', 'What is a pressing force?'), items: [
            { svg: picPressDown,
              alt: q('Viên gạch 3 kg nằm trên mặt bàn. Mũi tên đỏ chỉ thẳng xuống, vuông góc với mặt bàn: áp lực F = 30 N. Chấm đỏ trên mặt bàn là điểm đặt của lực.', 'A 3 kg brick lies on a table. A red arrow points straight down, at right angles to the table top: pressing force F = 30 N. A red dot on the table top marks where the force acts.'),
              text: q('Viên gạch ép lên mặt bàn một lực 30 N vuông góc với mặt bàn. Lực ép như thế gọi là **áp lực**.', 'The brick presses on the table with 30 N, at right angles to the table top. Such a force is called a **pressing force**.') },
            { svg: picThumb,
              alt: q('Ngón tay ấn đinh ghim vào bức tường đứng. Mũi tên đỏ áp lực có gốc ở mặt tường, nằm ngang, vuông góc với mặt tường.', 'A thumb pushes a drawing pin into an upright wall. The red pressing-force arrow starts on the wall surface and points sideways, at right angles to the wall.'),
              text: q('Áp lực không phải lúc nào cũng hướng xuống. Ngón tay ấn đinh ghim thì lực ép vuông góc với mặt tường.', 'A pressing force does not always point down. When a thumb pushes a pin, the force is at right angles to the wall.') },
            { svg: picPull,
              alt: q('Kéo thùng hàng bằng dây. Mũi tên xanh lá nằm ngang là lực kéo, song song với sàn. Mũi tên đỏ chỉ xuống là áp lực lên sàn.', 'Pulling a box with a rope. A green arrow along the floor is the pull, parallel to the floor. A red arrow pointing down is the pressing force on the floor.'),
              text: q('Lực kéo song song với sàn nên không ép lên sàn. Lực thùng ép thẳng xuống sàn ngang mới là áp lực.', 'The pull is parallel to the floor, so it does not press on it. On a level floor, the box\'s straight-down push is the pressing force.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Mọi lực đều là áp lực.”** Sai. Áp lực phải là lực ép **vuông góc** với mặt bị ép. Lực kéo song song với mặt sàn không ép lên sàn.',
            '**"Every force is a pressing force."** Wrong. A pressing force must push **at right angles** to the surface. A pull parallel to the floor does not press on the floor.') },
          { type: 'chain', title: q('Từ vết lún đến áp suất', 'From dents to pressure'), items: [
            { svg: picSink3,
              alt: q('Ba viên gạch giống nhau lún trong cát. Mặt chạm cát 200 cm² lún nông nhất, 50 cm² lún sâu nhất.', 'Three identical bricks sunk in sand. The 200 cm² face sinks least, the 50 cm² face sinks deepest.'),
              text: q('Cùng áp lực 30 N, mặt chạm cát càng nhỏ thì gạch lún càng sâu.', 'With the same 30 N, the smaller the face on the sand, the deeper the brick sinks.') },
            { svg: picFootprint,
              alt: q('Ba mặt của viên gạch vẽ đúng tỉ lệ, chia ô 25 cm². Mặt 200 cm² có 8 ô, mỗi ô chịu 3,75 N. Mặt 100 cm² có 4 ô, mỗi ô chịu 7,5 N. Mặt 50 cm² có 2 ô, mỗi ô chịu 15 N.',
                'The three faces of the brick drawn to scale, split into 25 cm² squares. The 200 cm² face has 8 squares, 3.75 N each. The 100 cm² face has 4 squares, 7.5 N each. The 50 cm² face has 2 squares, 15 N each.'),
              text: q('Chia mặt ép thành ô 25 cm². Mặt lớn 8 ô, mỗi ô chịu 3,75 N. Mặt nhỏ 2 ô, mỗi ô 15 N.', 'Split each face into 25 cm² squares. The big face has 8, so each takes 3.75 N. The small face has 2, so each takes 15 N.') },
            { svg: picFormula,
              alt: q('Công thức p = F/S. p là áp suất (Pa), F là áp lực (N), S là diện tích bị ép (m²). 1 Pa = 1 N/m².', 'The formula p = F/S. p is pressure (Pa), F is the pressing force (N), S is the area pressed (m²). 1 Pa = 1 N/m².'),
              text: q('**Áp suất** là độ lớn áp lực trên một đơn vị diện tích bị ép, **p = F/S**, đo bằng pascal (Pa).',
                '**Pressure** is the size of the pressing force on each unit of area pressed: **p = F/S**, measured in pascals (Pa).') }
          ] },
          { type: 'check', question: { id: 'c-double', type: 'mcq',
            prompt: q('A ấn 40 N lên miếng gỗ rộng 200 cm². B ấn 15 N lên miếng gỗ rộng 50 cm². Áp suất dưới miếng gỗ của ai lớn hơn?', 'A presses with 40 N on a 200 cm² wooden block. B presses with 15 N on a 50 cm² block. Under whose block is the pressure bigger?'),
            options: [
              { text: q('Của B lớn hơn', 'B\'s is bigger'), correct: true,
                feedback: q('Đúng rồi. Mỗi cm² của A chịu 40 : 200 = 0,2 N, còn của B chịu 15 : 50 = 0,3 N.', 'Right. Each cm² under A takes 40 / 200 = 0.2 N; under B it takes 15 / 50 = 0.3 N.') },
              { text: q('Của A lớn hơn', 'A\'s is bigger'),
                feedback: q('Con mới nhìn lực. A ấn mạnh hơn nhưng lực trải trên diện tích rộng hơn nhiều.', 'You looked only at the force. A presses harder, but over a much larger area.') },
              { text: q('Hai bên bằng nhau', 'They are equal'),
                feedback: q('B có cả F và S nhỏ hơn, nhưng hai số không giảm cùng số lần. Con chia F cho S để so.', 'B has a smaller F and a smaller S, but not by the same factor. Divide F by S to compare.') }
            ],
            explain: q('Muốn so áp suất thì tính F : S cho từng bên, không chỉ so lực hay chỉ so diện tích.', 'To compare pressures, work out F / S for each side; do not compare only forces or only areas.') } },
          { type: 'chain', title: q('Đổi cm² ra m² rồi tính p', 'Change cm² to m², then work out p'), items: [
            { svg: picM2,
              alt: q('Hình vuông 1 m², cạnh 100 cm, chia 100 ô, mỗi ô 100 cm². Mặt lớn của gạch 200 cm² tô màu, chiếm 2 ô, bằng 0,02 m².', 'A 1 m² square, 100 cm on each side, split into 100 squares of 100 cm². The big face of the brick, 200 cm², is coloured: 2 squares, which is 0.02 m².'),
              text: q('1 m² = 100 cm × 100 cm = 10 000 cm². Mặt lớn 200 cm² chiếm 2 trong 100 ô, tức 0,02 m².', '1 m² = 100 cm × 100 cm = 10 000 cm². The 200 cm² face fills 2 of the 100 squares: 0.02 m².') },
            { svg: picCalc,
              alt: q('Bảng tính với F = 30 N: S = 0,02 m² cho p = 1500 Pa; S = 0,01 m² cho p = 3000 Pa; S = 0,005 m² cho p = 6000 Pa.', 'Working with F = 30 N: S = 0.02 m² gives p = 1500 Pa; S = 0.01 m² gives p = 3000 Pa; S = 0.005 m² gives p = 6000 Pa.'),
              text: q('Đổi S ra m² rồi lấy 30 N chia cho S, ta được áp suất của từng mặt.', 'Change S into m², then divide 30 N by S to get the pressure of each face.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“40 cm² = 0,4 m².”** Sai. Đổi cm² ra m² phải **chia 10 000**, vì 1 m² = 100 cm × 100 cm. Vậy 40 cm² = 0,004 m².',
            '**"40 cm² = 0.4 m²."** Wrong. To change cm² into m² you **divide by 10 000**, because 1 m² = 100 cm × 100 cm. So 40 cm² = 0.004 m².') },
          { type: 'check', question: { id: 'c-convert', type: 'mcq',
            prompt: q('Một chồng sách có mặt đáy rộng 300 cm². Diện tích đó bằng bao nhiêu mét vuông?', 'A pile of books has a base of 300 cm². How many square metres is that?'),
            options: [
              { text: q('3 m²', '3 m²'),
                feedback: q('Con vừa chia cho 100 rồi, nhưng 1 m² = 10 000 cm² nên phải chia cho 10 000.', 'You divided by 100. But 1 m² = 10 000 cm², so you must divide by 10 000.') },
              { text: q('0,03 m²', '0.03 m²'), correct: true,
                feedback: q('Chính xác, 300 : 10 000 = 0,03. Một chồng sách chỉ chiếm một phần nhỏ của 1 m².', 'Correct: 300 / 10 000 = 0.03. A pile of books covers only a small part of 1 m².') },
              { text: q('0,3 m²', '0.3 m²'),
                feedback: q('Con vừa chia cho 1000. Cạnh 1 m dài 100 cm, nên 1 m² = 100 × 100 = 10 000 cm².', 'You divided by 1000. A 1 m side is 100 cm long, so 1 m² = 100 × 100 = 10 000 cm².') }
            ],
            explain: q('Đổi cm² ra m² thì chia cho 10 000.', 'To change cm² into m², divide by 10 000.') } },
          { type: 'callout', kind: 'myth', text: q('**“Lực ép lớn hơn thì áp suất chắc chắn lớn hơn.”** Sai. Hai viên gạch nằm ép 60 N nhưng chỉ tạo ra 3000 Pa, còn một viên dựng đứng ép 30 N lại tạo ra 6000 Pa vì S nhỏ hơn.',
            '**"A bigger force always means a bigger pressure."** Wrong. Two bricks lying flat press with 60 N but give only 3000 Pa. One brick on its end presses with 30 N yet gives 6000 Pa, because its S is smaller.') },
          { type: 'figure', svg: figStack,
            alt: q('Bên trái, hai viên gạch chồng nằm trên cát: F = 60 N, p = 3000 Pa, lún nông. Bên phải, một viên dựng đứng: F = 30 N, p = 6000 Pa, lún sâu hơn.',
              'Left: two bricks stacked flat on the sand, F = 60 N, p = 3000 Pa, a shallow dent. Right: one brick on its end, F = 30 N, p = 6000 Pa, a deeper dent.') },
          { type: 'chain', title: q('Tăng và giảm áp suất', 'Raising and lowering pressure'), items: [
            { svg: picKnife,
              alt: q('Cùng lực F ấn hai lưỡi dao vào khối bơ. Lưỡi cùn có S lớn, chỉ lún nông. Lưỡi sắc có S rất nhỏ, cắt sâu.', 'The same force F pushes two blades into a block of butter. The blunt blade has a big S and barely goes in. The sharp blade has a tiny S and cuts deep.'),
              text: q('Lưỡi dao sắc, mũi đinh nhọn có S rất nhỏ, nên chỉ cần ấn nhẹ là áp suất đã rất lớn.', 'A sharp blade or a pointed nail has a tiny S, so even a light push makes a very big pressure.') },
            { svg: picSnow,
              alt: q('Người đi giày lún sâu xuống tuyết. Người đi ván trượt đứng trên mặt tuyết, gần như không lún.', 'A person in boots sinks deep into the snow. A person on skis stays on top of the snow and hardly sinks.'),
              text: q('Ván trượt tuyết làm S lớn hơn nhiều, nên áp suất lên tuyết nhỏ và người không bị lún.', 'Skis make S much bigger, so the pressure on the snow is small and the skier does not sink.') },
            { svg: picRules,
              alt: q('Hai ô. Tăng áp suất: tăng F hoặc giảm S, như dao sắc. Giảm áp suất: giảm F hoặc tăng S, như ván trượt.', 'Two boxes. Raise the pressure: bigger F or smaller S, like a sharp knife. Lower the pressure: smaller F or bigger S, like skis.'),
              text: q('Muốn tăng p thì tăng F hoặc giảm S. Muốn giảm p thì làm ngược lại, như xe tăng dùng bánh xích.', 'To raise p, increase F or reduce S. To lower p, do the opposite, as a tank does with its tracks.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài này giả sử gạch nặng 3 kg và lấy g ≈ 10 N/kg, nên gạch ép xuống 30 N. Hình phóng đại vết lún tỉ lệ với áp suất.',
            'Here we assume a 3 kg brick and take g ≈ 10 N/kg, so it presses with 30 N. Dents are exaggerated in proportion to pressure.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: ÁP SUẤT, p = F/S ở trên cùng. Năm ô: áp lực vuông góc với mặt bị ép (gạch trên bàn); S nhỏ thì lún sâu hơn (hai viên gạch trong cát); đơn vị 1 Pa = 1 N/m² và 1 m² = 10 000 cm²; dao sắc có S nhỏ, p lớn; ván trượt và bánh xích có S lớn, p nhỏ.',
            'Diagram: PRESSURE, p = F/S at the top. Five boxes: a pressing force is at right angles to the surface (brick on a table); small S, deeper dent (two bricks in sand); units 1 Pa = 1 N/m² and 1 m² = 10 000 cm²; a sharp blade has small S, big p; skis and tank tracks have big S, small p.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picFormula, alt: q('p = F/S.', 'p = F/S.'), text: q('Áp suất p = F/S, đơn vị N/m², còn gọi là pascal (Pa).', 'Pressure p = F/S, in N/m², also called pascals (Pa).') },
          { svg: picPressDown, alt: q('Gạch ép lên bàn một lực vuông góc với mặt bàn.', 'A brick presses on a table at right angles to it.'), text: q('Áp lực là lực ép vuông góc với mặt bị ép.', 'A pressing force pushes at right angles to the surface.') },
          { svg: picSink3, alt: q('Cùng 30 N, mặt 50 cm² lún sâu nhất.', 'With the same 30 N, the 50 cm² face sinks deepest.'), text: q('Cùng áp lực, diện tích bị ép càng nhỏ thì áp suất càng lớn.', 'The same force on a smaller area gives a bigger pressure.') },
          { svg: picM2, alt: q('1 m² = 10 000 cm²; 200 cm² = 0,02 m².', '1 m² = 10 000 cm²; 200 cm² = 0.02 m².'), text: q('1 m² = 10 000 cm², nên 200 cm² = 0,02 m².', '1 m² = 10 000 cm², so 200 cm² = 0.02 m².') },
          { svg: picRules, alt: q('Tăng p: tăng F hoặc giảm S. Giảm p: giảm F hoặc tăng S.', 'Raise p: bigger F or smaller S. Lower p: smaller F or bigger S.'), text: q('Tăng F hoặc giảm S thì p tăng. Làm ngược lại thì p giảm.', 'Bigger F or smaller S raises p. The opposite lowers it.') }
        ],
        links: [
          { lesson: 'p8-density', note: q('Ở bài Khối lượng riêng, D = m/V là khối lượng trên một đơn vị thể tích. Áp suất p = F/S là lực ép trên một đơn vị diện tích. Cả hai đều chia để đưa về “một đơn vị” rồi mới so sánh.',
            'In the Density lesson, D = m/V is the mass in one unit of volume. Pressure p = F/S is the pressing force on one unit of area. Both divide to bring things to "one unit" before comparing.') },
          { lesson: 'p7-friction', note: q('Ở bài Lực ma sát, con đã xét viên gạch trượt trên sàn. Bài này xét thêm nó ép lên sàn mạnh hay nhẹ trên mỗi đơn vị diện tích.',
            'In the Friction lesson you studied a brick sliding on the floor. This lesson looks at how hard it presses on each unit of area.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-meaning', type: 'mcq', kind: 'explain',
            prompt: q('Nói “áp suất của thùng hàng lên sàn là 8000 Pa” nghĩa là gì?', 'What does "the crate\'s pressure on the floor is 8000 Pa" mean?'),
            options: [
              { text: q('Tính trên mỗi 1 m² bị ép, áp lực là 8000 N', 'For each 1 m² pressed, the force is 8000 N'), correct: true,
                feedback: q('Đúng. 1 Pa = 1 N/m², nên 8000 Pa là 8000 N tính trên mỗi mét vuông.', 'Right. 1 Pa = 1 N/m², so 8000 Pa is 8000 N for each square metre.') },
              { text: q('Thùng hàng ép lên sàn một lực đúng 8000 N', 'The crate presses on the floor with 8000 N in all'),
                feedback: q('Con nhầm áp suất với áp lực rồi. Muốn biết áp lực còn phải nhân với diện tích bị ép.', 'You mixed up pressure and pressing force. To get the force you must multiply by the area pressed.') },
              { text: q('Tính trên mỗi 1 cm² bị ép, áp lực là 8000 N', 'For each 1 cm² pressed, the force is 8000 N'),
                feedback: q('Pa là niutơn trên mét vuông. Trên mỗi cm², áp lực chỉ là 8000 : 10 000 = 0,8 N.', 'Pa means newtons per square metre. On each cm² the force is only 8000 / 10 000 = 0.8 N.') }
            ],
            explain: q('Áp suất cho biết lực ép trên mỗi đơn vị diện tích. Đơn vị Pa đọc là “niutơn trên mét vuông”.', 'Pressure tells the pressing force on each unit of area. Read Pa as "newtons per square metre".') },

          { id: 'p-stack', type: 'mcq', kind: 'what-if',
            prompt: q('Một viên gạch nằm trên cát bằng mặt lớn. Đặt thêm một viên giống hệt, cũng nằm như thế, ngay bên cạnh (không chồng lên). Áp suất lên phần cát dưới gạch thay đổi thế nào?', 'A brick lies on sand on its big face. You put an identical brick beside it, lying the same way (not on top). How does the pressure on the sand under the bricks change?'),
            options: [
              { text: q('Không đổi', 'It does not change'), correct: true,
                feedback: q('Chính xác. Áp lực tăng 2 lần, diện tích bị ép cũng tăng 2 lần, nên F : S không đổi.', 'Exactly. The force is 2 times as big and so is the area pressed, so F / S does not change.') },
              { text: q('Tăng lên', 'It becomes bigger'),
                feedback: q('Có thêm gạch nên lực lớn hơn, đúng. Nhưng viên mới cũng ép lên phần cát mới, nên S cũng lớn hơn.', 'More brick does mean more force. But the new brick presses on new sand, so S is bigger too.') },
              { text: q('Giảm xuống', 'It becomes smaller'),
                feedback: q('S lớn hơn, đúng. Nhưng F cũng lớn hơn đúng bấy nhiêu lần.', 'S is bigger, true. But F is bigger by exactly the same factor.') }
            ],
            explain: q('F và S tăng cùng số lần thì p = F/S giữ nguyên. Chồng gạch lên nhau thì khác, vì khi đó S không đổi.', 'When F and S grow by the same factor, p = F/S stays the same. Stacking is different, because then S does not change.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Khối gỗ 1,8 kg đứng yên trên sàn ngang, mặt đáy 100 cm² = 0,01 m². Bình tính: p = 1,8 : 0,01 = 180 Pa. Bình sai ở đâu? (Lấy g ≈ 10 N/kg.)', 'A 1.8 kg wooden block rests on a level floor on a base of 100 cm² = 0.01 m². Binh writes: p = 1.8 / 0.01 = 180 Pa. Where is Binh wrong? (Take g ≈ 10 N/kg.)'),
            options: [
              { text: q('Lấy khối lượng (kg) thay cho áp lực (N)', 'Used the mass (kg) instead of the force (N)'), correct: true,
                feedback: q('Đúng vậy. F bằng trọng lượng: 1,8 × 10 = 18 N, nên p = 18 : 0,01 = 1800 Pa.', 'Yes. F equals the weight: 1.8 × 10 = 18 N, so p = 18 / 0.01 = 1800 Pa.') },
              { text: q('Đổi sai, 100 cm² phải bằng 1 m²', 'Wrong conversion: 100 cm² should be 1 m²'),
                feedback: q('Bình đổi đúng: 100 : 10 000 = 0,01 m². Con xem lại số 1,8.', 'Binh converted correctly: 100 / 10 000 = 0.01 m². Look again at the 1.8.') },
              { text: q('Phải lấy 1,8 nhân 0,01 chứ không chia', 'Should multiply 1.8 by 0.01, not divide'),
                feedback: q('p = F/S là phép chia. Bình chia đúng, chỉ lấy nhầm số bị chia.', 'p = F/S is a division. Binh divides correctly but starts from the wrong number.') }
            ],
            explain: q('Trong p = F/S, F là áp lực, đo bằng niutơn. Đề cho kg thì phải tính trọng lượng trước.', 'In p = F/S, F is the pressing force in newtons. If you are given kilograms, find the weight first.') },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: q('Mỗi cách làm sau đây làm tăng hay giảm áp suất?', 'Does each of these raise or lower the pressure?'),
            buckets: [
              { id: 'up', label: q('Tăng áp suất', 'Raises the pressure') },
              { id: 'down', label: q('Giảm áp suất', 'Lowers the pressure') }
            ],
            items: [
              { text: q('Cắt vát nhọn đầu ống hút để chọc hộp sữa', 'Cutting a straw to a sharp tip to pierce a carton'), bucket: 'up', feedback: q('Đầu nhọn có S rất nhỏ, nên tay ấn nhẹ cũng đủ chọc thủng.', 'A sharp tip has a tiny S, so a light push is enough to go through.') },
              { text: q('Đổi giày đế bằng sang giày gót nhọn', 'Changing flat shoes for stiletto heels'), bucket: 'up', feedback: q('Người vẫn nặng như thế, nhưng phần gót chạm sàn rất nhỏ nên áp suất tăng.', 'The person weighs the same, but the heel touching the floor is tiny, so the pressure rises.') },
              { text: q('Ấn mạnh tay hơn khi cắt bánh', 'Pressing harder when cutting cake'), bucket: 'up', feedback: q('Ấn mạnh hơn là tăng F, còn S giữ nguyên, nên áp suất tăng.', 'Pressing harder raises F while S stays the same, so the pressure goes up.') },
              { text: q('Lót tấm ván rộng dưới chân tủ', 'Putting a wide board under the cupboard legs'), bucket: 'down', feedback: q('Lực trải ra cả tấm ván, S lớn hơn nên sàn đỡ bị lõm.', 'The force spreads over the whole board; S is bigger, so the floor dents less.') },
              { text: q('Lắp bánh rộng hơn cho máy cày', 'Fitting wider wheels to a tractor'), bucket: 'down', feedback: q('Bánh rộng chạm đất nhiều hơn. Trọng lượng máy tăng rất ít, còn S tăng nhiều, nên máy đỡ lún.', 'Wider wheels touch more ground. The tractor gets only slightly heavier while S grows a lot, so it sinks less.') },
              { text: q('Làm quai ba lô bản rộng', 'Making backpack straps wide'), bucket: 'down', feedback: q('Quai rộng làm S trên vai lớn hơn, áp suất nhỏ nên vai đỡ đau.', 'Wide straps give a bigger S on the shoulders, so the pressure is small and it hurts less.') },
              { text: q('Xây móng nhà rộng hơn tường', 'Building a foundation wider than the wall'), bucket: 'down', feedback: q('Móng rộng làm tăng diện tích ép lên đất, giảm áp suất nên nhà ít bị lún.', 'A wide foundation presses on more ground, so the pressure is lower and the house sinks less.') },
              { text: q('Bỏ bớt sách ra khỏi ba lô', 'Taking some books out of a backpack'), bucket: 'down', feedback: q('Bớt sách thì lực ép lên vai giảm, S giữ nguyên nên áp suất giảm.', 'Fewer books means a smaller force on the shoulders; S stays, so the pressure drops.') }
            ],
            explain: q('Tăng áp suất thì tăng F hoặc giảm S. Giảm áp suất thì giảm F hoặc tăng S.', 'To raise pressure, increase F or reduce S. To lower it, reduce F or increase S.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Bốn vật đứng yên trên sàn ngang. Xếp theo áp suất lên sàn, từ nhỏ đến lớn. (Số giả sử.)', 'Four objects rest on a level floor. Put them in order of pressure on the floor, from smallest to biggest. (Assumed numbers.)'),
            items: [
              { text: q('Tấm nệm: 120 N trên 1,5 m²', 'Mattress: 120 N on 1.5 m²') },
              { text: q('Chậu cây: 100 N trên 0,05 m²', 'Plant pot: 100 N on 0.05 m²') },
              { text: q('Tủ sách: 600 N trên 0,12 m²', 'Bookcase: 600 N on 0.12 m²') },
              { text: q('Ghế đẩu: 40 N trên 0,002 m²', 'Stool: 40 N on 0.002 m²') }
            ],
            wrongFeedback: q('Con tính p = F : S cho từng vật. Đừng xếp theo lực, cũng đừng xếp theo diện tích.', 'Work out p = F / S for each object. Do not sort by force alone or by area alone.'),
            explain: q('80 Pa < 2000 Pa < 5000 Pa < 20 000 Pa. Ghế đẩu ép nhẹ nhất mà áp suất lớn nhất, vì bốn chân ghế rất nhỏ.', '80 Pa < 2000 Pa < 5000 Pa < 20 000 Pa. The stool presses with the smallest force but gives the biggest pressure, because its four legs are tiny.') },

          { id: 'p-box', type: 'numeric', kind: 'compute',
            prompt: q('Một thùng hàng nặng 60 N đặt trên sàn. Mặt đáy thùng là hình chữ nhật 30 cm × 20 cm. Áp suất thùng gây lên sàn là bao nhiêu pascal?',
              'A box weighing 60 N stands on the floor. Its base is a 30 cm × 20 cm rectangle. What pressure does it put on the floor, in pascals?'),
            answer: 1000, tolerance: 1, unit: q('Pa', 'Pa'),
            commonErrors: [
              { value: 0.1, feedback: q('Con lấy 60 chia 600 mà chưa đổi cm² ra m². Kết quả đó là N trên cm², chưa phải pascal.', 'You divided 60 by 600 without changing cm² into m². That is newtons per cm², not pascals.') },
              { value: 10, feedback: q('Con đổi 600 cm² thành 6 m² (chia 100) rồi. 1 m² = 10 000 cm², nên 600 cm² = 0,06 m².', 'You turned 600 cm² into 6 m² (dividing by 100). 1 m² = 10 000 cm², so 600 cm² = 0.06 m².') },
              { value: 36000, feedback: q('Con nhân F với S rồi. Áp suất là lực chia cho diện tích.', 'You multiplied F by S. Pressure is force divided by area.') },
              { value: 3.6, feedback: q('Con nhân 60 với 0,06 rồi. Phải lấy 60 chia cho 0,06.', 'You multiplied 60 by 0.06. Divide 60 by 0.06 instead.') }
            ],
            wrongFeedback: q('Con tính S = 30 × 20 theo cm², đổi ra m² (chia 10 000), rồi lấy F chia cho S.', 'Work out S = 30 × 20 in cm², change it into m² (divide by 10 000), then divide F by S.'),
            explain: q('S = 30 × 20 = 600 cm² = 0,06 m². p = 60 : 0,06 = 1000 Pa.', 'S = 30 × 20 = 600 cm² = 0.06 m². p = 60 / 0.06 = 1000 Pa.') },

          { id: 'p-foot', type: 'mcq', kind: 'predict',
            prompt: q('Con đứng yên trên cát bằng hai chân, rồi co một chân và lại đứng yên. Giả sử hai bàn chân chạm cát rộng như nhau. Áp suất lên cát thay đổi thế nào?', 'You stand still on sand on both feet, then lift one foot and stand still again. Assume both feet touch the same area. How does the pressure on the sand change?'),
            options: [
              { text: q('Tăng gấp đôi', 'It doubles'), correct: true,
                feedback: q('Đúng. Con đứng yên nên lực ép vẫn bằng trọng lượng, còn diện tích bị ép giảm đúng một nửa, nên áp suất gấp đôi.', 'Right. You stand still, so the force is still your weight, while the area is exactly halved, so the pressure doubles.') },
              { text: q('Giữ nguyên, vì cân nặng không đổi', 'It stays the same: your weight has not changed'),
                feedback: q('Lực ép đúng là không đổi, nhưng S chỉ còn một bàn chân. Áp suất còn phụ thuộc vào S.', 'The force is indeed the same, but S is now just one foot. Pressure depends on S as well.') },
              { text: q('Giảm một nửa, vì chỉ còn một chân', 'It halves: only one foot is down'),
                feedback: q('Một chân chạm cát thì S nhỏ đi, mà S nhỏ thì p lớn lên chứ không nhỏ đi.', 'With one foot down S gets smaller, and a smaller S makes p bigger, not smaller.') }
            ],
            explain: q('Cùng F, S giảm đúng một nửa thì p tăng gấp đôi. Nếu chỉ nhón gót, S giảm khác đi thì p không còn đúng gấp đôi.', 'Same F, exactly half the S: p doubles. On tiptoe S shrinks by a different amount, so p is no longer exactly double.') },

          { id: 'p-friction', type: 'mcq', kind: 'connect',
            figure: { svg: figFriction,
              alt: q('Cùng một viên gạch đang dựng đứng rồi được lật cho nằm xuống sàn. Áp suất và lực kéo có dấu hỏi.', 'The same brick standing on its end, then laid flat on the floor. Pressure and pull have question marks.') },
            prompt: q('Nhớ lại bài Lực ma sát. An kéo trượt một viên gạch dựng đứng trên sàn ngang. An lật cho gạch nằm xuống rồi kéo tiếp. Điều gì thay đổi?', 'Think back to the Friction lesson. An drags a brick standing on its end across a level floor. An then lays it flat and goes on pulling. What changes?'),
            options: [
              { text: q('Áp suất giảm, lực kéo gần như cũ', 'Pressure drops, the pull stays about the same'), correct: true,
                feedback: q('Chính xác. Gạch nằm thì S lớn hơn nên p nhỏ hơn. Ma sát trượt gần như không phụ thuộc diện tích tiếp xúc.', 'Exactly. Lying flat gives a bigger S, so p is smaller. Sliding friction hardly depends on the contact area.') },
              { text: q('Áp suất và lực kéo đều giảm', 'Both the pressure and the pull drop'),
                feedback: q('Áp suất giảm thì đúng. Nhưng áp lực lên sàn vẫn thế và mặt gạch vẫn thế, nên ma sát gần như không đổi.', 'The pressure does drop. But the pressing force and the surfaces are the same, so friction hardly changes.') },
              { text: q('Áp suất gần như cũ, lực kéo tăng', 'Pressure stays about the same, the pull rises'),
                feedback: q('Con đổi chỗ hai đại lượng rồi. Áp suất phụ thuộc S, còn ma sát trượt thì gần như không.', 'You swapped the two. Pressure depends on S; sliding friction hardly does.') }
            ],
            explain: q('Lật gạch nằm xuống không đổi áp lực nhưng làm S lớn hơn: áp suất giảm, ma sát trượt gần như giữ nguyên.', 'Laying the brick flat keeps the pressing force but makes S bigger: the pressure drops while sliding friction stays about the same.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Áp suất có ở khắp nơi quanh con: con dao, đôi giày, cái ba lô, bánh xe. Con dùng p = F/S để trả lời nhé.',
          'Pressure is all around you: knives, shoes, backpacks, wheels. Use p = F/S to answer.'),
        questions: [
          { id: 'a-feet', type: 'numeric', kind: 'compute',
            prompt: q('Bạn Minh nặng 50 kg (trọng lượng 500 N), đứng trên sàn bằng hai chân. Hai bàn chân chạm sàn tổng cộng 400 cm². Áp suất Minh gây lên sàn là bao nhiêu pascal?',
              'Minh has a mass of 50 kg (weight 500 N) and stands on both feet. His two feet touch the floor over 400 cm² in total. What pressure does he put on the floor, in pascals?'),
            answer: 12500, tolerance: 1, unit: q('Pa', 'Pa'),
            commonErrors: [
              { value: 1.25, feedback: q('Con lấy 500 chia 400 mà chưa đổi cm² ra m². Đó là N trên cm², chưa phải pascal.', 'You divided 500 by 400 without changing cm² into m². That is newtons per cm², not pascals.') },
              { value: 125, feedback: q('Con đổi 400 cm² thành 4 m² (chia 100) rồi. Phải chia 10 000 mới đúng, 400 cm² = 0,04 m².', 'You turned 400 cm² into 4 m² (dividing by 100). Divide by 10 000: 400 cm² = 0.04 m².') },
              { value: 1250, feedback: q('Con đổi 400 cm² thành 0,4 m² (chia 1000) rồi. Phải chia 10 000 mới đúng, 400 cm² = 0,04 m².', 'You turned 400 cm² into 0.4 m² (dividing by 1000). Divide by 10 000: 400 cm² = 0.04 m².') },
              { value: 200000, feedback: q('Con nhân 500 với 400 rồi. Áp suất là lực chia cho diện tích.', 'You multiplied 500 by 400. Pressure is force divided by area.') },
              { value: 25000, feedback: q('Đó là áp suất khi Minh đứng một chân. Đề cho 400 cm² là của cả hai bàn chân rồi.', 'That is the pressure on one foot. The 400 cm² in the question is already both feet together.') }
            ],
            wrongFeedback: q('Con đổi 400 cm² ra m² trước (chia 10 000), rồi lấy 500 N chia cho S.', 'First change 400 cm² into m² (divide by 10 000), then divide 500 N by S.'),
            explain: q('S = 400 cm² = 0,04 m². p = 500 : 0,04 = 12 500 Pa.', 'S = 400 cm² = 0.04 m². p = 500 / 0.04 = 12 500 Pa.') },

          { id: 'a-ski', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử lớp tuyết chỉ chịu được áp suất tới 3000 Pa. Minh cùng đồ trượt nặng 600 N, đứng yên trên cả hai ván. Đôi ván nào giữ Minh không lún?', 'Suppose the snow can only take a pressure of up to 3000 Pa. Minh and the ski gear weigh 600 N and stand still on both skis. Which pair keeps Minh from sinking?'),
            options: [
              { text: q('Đôi có tổng diện tích 0,25 m²', 'The pair with a total area of 0.25 m²'), correct: true,
                feedback: q('Đúng rồi. 600 : 0,25 = 2400 Pa, chưa tới 3000 Pa.', 'Right. 600 / 0.25 = 2400 Pa, below 3000 Pa.') },
              { text: q('Đôi có tổng diện tích 0,15 m²', 'The pair with a total area of 0.15 m²'),
                feedback: q('600 : 0,15 = 4000 Pa, vượt mức tuyết chịu được.', '600 / 0.15 = 4000 Pa, more than the snow can take.') },
              { text: q('Đôi có tổng diện tích 0,1 m²', 'The pair with a total area of 0.1 m²'),
                feedback: q('600 : 0,1 = 6000 Pa. Ván nhỏ hơn thì áp suất lớn hơn, càng dễ lún.', '600 / 0.1 = 6000 Pa. A smaller ski gives a bigger pressure and sinks more easily.') }
            ],
            explain: q('Cần S ít nhất là 600 : 3000 = 0,2 m². Chỉ đôi 0,25 m² đủ rộng.', 'You need S to be at least 600 / 3000 = 0.2 m². Only the 0.25 m² pair is wide enough.') },

          { id: 'a-pin', type: 'mcq', kind: 'real-world',
            prompt: q('Đinh ghim có mũ to và mũi nhọn. Khi con ấn đinh vào bảng gỗ, điều nào sau đây đúng?', 'A drawing pin has a wide head and a sharp point. When you push it into a wooden board, which is true?'),
            options: [
              { text: q('Lực như nhau, mũi nhọn chịu áp suất lớn hơn', 'Same force, but higher pressure at the point'), correct: true,
                feedback: q('Chính xác. Lực ngón tay truyền tới mũi đinh. Mũ to làm S lớn nên tay không đau, mũi nhọn làm S rất nhỏ nên áp suất đủ lớn để đâm vào gỗ.', 'Exactly. The force of your thumb reaches the point. The wide head gives a big S, so your thumb does not hurt; the point gives a tiny S, so the pressure is big enough to go into wood.') },
              { text: q('Lực ở mũi nhọn lớn hơn lực của ngón tay', 'The force at the point is bigger than the thumb\'s'),
                feedback: q('Đinh không làm lực lớn thêm. Lực ở mũ và ở mũi như nhau, chỉ diện tích khác nhau nên áp suất khác nhau.', 'The pin does not make the force bigger. The force at the head and at the point is the same; only the areas differ, so the pressures differ.') },
              { text: q('Lực như nhau nên áp suất cũng như nhau', 'Same force, so the pressure is the same too'),
                feedback: q('Cùng lực nhưng S khác nhau thì áp suất khác nhau. Mũ to có S lớn nên p nhỏ, mũi nhọn có S nhỏ nên p lớn.', 'The same force on different areas gives different pressures. The head has a big S and small p; the point has a small S and big p.') }
            ],
            explain: q('Cùng một lực, chỗ nào diện tích nhỏ thì áp suất lớn. Đinh ghim dùng cả hai: mũ to để bảo vệ tay, mũi nhọn để đâm vào gỗ.', 'The same force gives a big pressure where the area is small. A drawing pin uses both: a wide head to protect your thumb, a sharp point to go into wood.') },

          { id: 'a-density', type: 'mcq', kind: 'connect',
            prompt: q('Giả sử một khối đá đặc 20 cm × 10 cm × 5 cm nặng 2 kg. Dùng công thức ở bài Khối lượng riêng, khối lượng riêng của loại đá này là bao nhiêu?',
              'Suppose a solid stone block 20 cm × 10 cm × 5 cm has a mass of 2 kg. Using the formula from the Density lesson, what is the density of this stone?'),
            options: [
              { text: q('2 kg/m³', '2 kg/m³'),
                feedback: q('Con tính ra 2 g/cm³ rồi nhưng quên nhân 1000 để đổi sang kg/m³.', 'You got 2 g/cm³ but forgot to multiply by 1000 to get kg/m³.') },
              { text: q('2000 kg/m³', '2000 kg/m³'), correct: true,
                feedback: q('Đúng. V = 20 × 10 × 5 = 1000 cm³, D = 2000 g : 1000 cm³ = 2 g/cm³ = 2000 kg/m³.', 'Right. V = 20 × 10 × 5 = 1000 cm³, D = 2000 g / 1000 cm³ = 2 g/cm³ = 2000 kg/m³.') },
              { text: q('0,5 kg/m³', '0.5 kg/m³'),
                feedback: q('Con lấy thể tích chia cho khối lượng rồi. Khối lượng riêng là m chia V.', 'You divided the volume by the mass. Density is m divided by V.') }
            ],
            explain: q('D = m/V cho biết khối lượng trên một đơn vị thể tích, còn p = F/S cho biết lực ép trên một đơn vị diện tích.', 'D = m/V gives the mass in one unit of volume; p = F/S gives the pressing force on one unit of area.') }
        ],
        mission: q('Con làm cùng bố mẹ nhé. Đổ đầy nước vào một chai nhựa rồi vặn chặt nắp. Trải bột mì hoặc cát dày khoảng 3 cm vào khay, gạt phẳng. Đặt chai đứng bằng đáy rồi nhấc ra. Sang chỗ khác, úp ngược chai đứng trên nắp (giữ nhẹ cho khỏi đổ) rồi nhấc ra. Vết nào sâu hơn? Con giải thích bằng p = F/S.',
          'Do this with a parent. Fill a plastic bottle with water and close the cap tightly. Spread flour or sand about 3 cm deep in a tray and smooth it. Stand the bottle on its base, then lift it off. In another spot, stand it upside down on its cap (hold it gently so it does not fall), then lift it off. Which dent is deeper? Explain with p = F/S.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'force', front: q('Áp lực là gì? Cho một ví dụ.', 'What is a pressing force? Give an example.'),
            back: q('Áp lực là lực ép có phương vuông góc với mặt bị ép. Ví dụ viên gạch đứng yên trên mặt bàn nằm ngang ép lên bàn một lực bằng trọng lượng của gạch.', 'A pressing force pushes at right angles to a surface. For example, a brick at rest on a level table presses on it with a force equal to its weight.') },
          { id: 'pressure', front: q('Áp suất là gì? Công thức và đơn vị là gì?', 'What is pressure? Formula and unit?'),
            back: q('Áp suất là độ lớn áp lực trên một đơn vị diện tích bị ép, p = F/S. Đơn vị N/m², còn gọi là pascal (Pa).', 'Pressure is the size of the pressing force on one unit of area pressed: p = F/S. The unit is N/m², also called the pascal (Pa).') },
          { id: 'units', front: q('Đổi 200 cm² ra m² thế nào?', 'How do you change 200 cm² into m²?'),
            back: q('Chia cho 10 000, vì 1 m² = 100 cm × 100 cm = 10 000 cm². Vậy 200 cm² = 0,02 m².', 'Divide by 10 000, because 1 m² = 100 cm × 100 cm = 10 000 cm². So 200 cm² = 0.02 m².') },
          { id: 'brick', front: q('Giả sử viên gạch 20 × 10 × 5 cm nặng 3 kg, đặt lần lượt ba mặt lên cát. Áp suất mỗi cách là bao nhiêu?', 'Suppose a 20 × 10 × 5 cm brick has a mass of 3 kg and is put on sand on each of its three faces. What is the pressure each time?'),
            back: q('F = 30 N (lấy g ≈ 10 N/kg). Mặt 200 cm² cho 1500 Pa, mặt 100 cm² cho 3000 Pa, mặt 50 cm² cho 6000 Pa. Mặt càng nhỏ, áp suất càng lớn.', 'F = 30 N (taking g ≈ 10 N/kg). The 200 cm² face gives 1500 Pa, the 100 cm² face 3000 Pa, the 50 cm² face 6000 Pa. The smaller the face, the bigger the pressure.'),
            figure: { svg: picSink3, alt: q('Ba viên gạch lún trong cát, mặt 50 cm² lún sâu nhất.', 'Three bricks sunk in sand; the 50 cm² face sinks deepest.') } },
          { id: 'myth-force', front: q('Lực ép lớn hơn thì áp suất có chắc chắn lớn hơn không?', 'Does a bigger force always give a bigger pressure?'),
            back: q('Không chắc, còn phải xem S. Hai viên gạch nằm (60 N) chỉ tạo ra 3000 Pa, còn một viên dựng đứng (30 N) lại tạo ra 6000 Pa.', 'Not always; S matters too. Two bricks lying flat (60 N) give only 3000 Pa, while one brick on its end (30 N) gives 6000 Pa.') },
          { id: 'raise', front: q('Muốn tăng áp suất thì làm thế nào? Cho ví dụ.', 'How can you raise the pressure? Give examples.'),
            back: q('Tăng F hoặc giảm S. Ví dụ mài dao cho sắc, làm mũi đinh nhọn.', 'Increase F or reduce S. For example, sharpen a knife or give a nail a sharp point.') },
          { id: 'lower', front: q('Muốn giảm áp suất thì làm thế nào? Cho ví dụ.', 'How can you lower the pressure? Give examples.'),
            back: q('Giảm F hoặc tăng S. Ví dụ ván trượt tuyết, bánh xích xe tăng, quai ba lô bản rộng, móng nhà rộng.', 'Reduce F or increase S. For example skis, tank tracks, wide backpack straps and wide house foundations.') },
          { id: 'one-foot', front: q('Đứng một chân hay hai chân trên cát thì lún sâu hơn? Vì sao?', 'Do you sink deeper into sand on one foot or on two? Why?'),
            back: q('Đứng yên một chân lún sâu hơn. Lực ép như nhau, S chỉ còn khoảng một nửa, nên áp suất tăng khoảng gấp đôi.', 'Standing still on one foot. The force is the same but S is about half, so the pressure about doubles.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p8-pressure", [
 {
  "q": "c-convert",
  "img": "stack-of-textbooks",
  "h": 225,
  "alt": {
   "vi": "Một chồng bốn quyển sách bìa cứng nằm phẳng trên bàn gỗ.",
   "en": "A stack of four hardcover books lying flat on a wooden desk."
  }
 },
 {
  "q": "p-box",
  "img": "cardboard-box-floor",
  "h": 225,
  "alt": {
   "vi": "Một thùng hàng bìa các-tông hình hộp chữ nhật màu nâu đóng kín đặt phẳng trên nền gạch xám sạch.",
   "en": "A sturdy closed brown rectangular cardboard shipping box resting squarely on a clean gray tiled floor."
  }
 },
 {
  "q": "p-foot",
  "img": "student-standing-sand",
  "h": 225,
  "alt": {
   "vi": "Một học sinh THCS Việt Nam đứng chân trần bằng cả hai bàn chân trên bãi cát biển mịn màu vàng nhạt dưới nắng.",
   "en": "A Vietnamese middle school student standing barefoot on both feet on smooth golden beach sand in daylight."
  }
 },
 {
  "q": "a-ski",
  "img": "skier-on-snow",
  "h": 225,
  "alt": {
   "vi": "Một người mặc áo ấm xanh đứng yên trên ván trượt tuyết.",
   "en": "A person in a blue winter jacket standing still on skis."
  }
 },
 {
  "q": "a-pin",
  "img": "brass-thumbtack-board",
  "h": 400,
  "alt": {
   "vi": "Một chiếc đinh ghim bằng đồng, mũ tròn to, cắm trên tấm gỗ.",
   "en": "A brass drawing pin with a wide round head stuck in a wooden board."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
