/* [dot9] b7-water-nutrients · Vai trò của nước và chất dinh dưỡng đối với sinh vật
 * Nguồn: KHTN 7 Bài 29 (k7 123-127, sách in tr.122-126). Không có tiền đề trong manifest. Liên hệ: b7-photosynthesis, b7-plant-transport.
 * Ngoài SGK (ghi rõ trong bài là mở rộng): góc liên kết 104,5°; mililít trong widget là số minh hoạ.
 * Hình vẽ tính toạ độ thật, nhãn Việt cỡ 22 trở lên trong khung 400 (SPEC §21 + quy định cỡ chữ đợt 9).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function pic(inner, h) { return S.card(inner, h); }

  var INK = '#1e293b', MUTED = '#64748b', LINE = '#cbd5e1';
  var BLUE = '#2563eb', AQUA = '#93c5fd', LEAF = '#22c55e', LEAF_D = '#15803d', RED = '#dc2626';
  var ORANGE = '#ea580c', PURPLE = '#7c3aed', TEAL = '#0d9488', AMBER = '#f59e0b', YELLOW = '#eab308';
  var SOIL = '#d6a76c', SOIL_D = '#92400e', GLASS = '#0284c7';

  function T(x, y, vi, en, o) { return S.t(x, y, vi, en, Object.assign({ size: 22, weight: 700, fill: INK }, o || {})); }
  function rect(x, y, w, h, fill, stroke, rx, sw) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + (rx ? ' rx="' + rx + '"' : '') +
      ' fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2.5) + '"' : '') + '/>';
  }
  function circ(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2.5) + '"' : '') + '/>';
  }
  function ell(cx, cy, rx, ry, fill, stroke, rot, sw) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (rot ? ' transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"' : '') + '/>';
  }
  function line(x1, y1, x2, y2, stroke, sw, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function path(d, fill, stroke, sw) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + '/>';
  }
  function arr(x1, y1, x2, y2, color, w) { return S.arrow(x1, y1, x2, y2, color || MUTED, w || 4); }
  function chev(x, y, dir, color) { return path('M' + (x - 7 * dir) + ',' + (y - 8) + ' L' + (x + 7 * dir) + ',' + y + ' L' + (x - 7 * dir) + ',' + (y + 8), null, color, 3.5); }
  /** A water molecule: O at (ox,oy), the two bonds 104,5 apart (52,25 each side of straight down), rotated by phi degrees. */
  function mol(ox, oy, k, phi, charges) {
    var base = 52.25 * Math.PI / 180, rot = (phi || 0) * Math.PI / 180, L = 66 * k, s = '';
    var ux = [Math.sin(base + rot), Math.cos(base + rot)], vx = [Math.sin(-base + rot), Math.cos(-base + rot)];
    var h1 = [+(ox + L * ux[0]).toFixed(1), +(oy + L * ux[1]).toFixed(1)], h2 = [+(ox + L * vx[0]).toFixed(1), +(oy + L * vx[1]).toFixed(1)];
    s += line(ox, oy, h1[0], h1[1], '#94a3b8', 9 * k) + line(ox, oy, h2[0], h2[1], '#94a3b8', 9 * k);
    s += circ(h1[0], h1[1], 12 * k, '#ffffff', '#475569', 2) + circ(h2[0], h2[1], 12 * k, '#ffffff', '#475569', 2);
    s += circ(ox, oy, 22 * k, RED, '#7f1d1d', 2.5);
    if (k > 0.8) s += T(ox, oy + 9 * k, 'O', 'O', { size: Math.round(30 * k), weight: 800, fill: '#fff' });
    if (charges) {
      s += T(ox, oy - 30 * k, '\u2212', '\u2212', { size: Math.round(30 * k), weight: 800, fill: BLUE });
      s += T(h1[0] + 22 * k, h1[1] - 8, '+', '+', { size: Math.round(30 * k), weight: 800, fill: ORANGE, anchor: 'start' });
      s += T(h2[0] - 22 * k, h2[1] - 8, '+', '+', { size: Math.round(30 * k), weight: 800, fill: ORANGE, anchor: 'end' });
    }
    return s;
  }

  /* ---------------------------------------------------------------- 1. hook: two glasses of water */
  function glass(x, ok) {
    var s = rect(x, 150, 100, 120, '#e0f2fe', GLASS, 8, 3);
    s += line(x, 176, x + 100, 176, GLASS, 2.5);
    if (ok) [0, 1, 2, 3, 4].forEach(function (i) { s += circ(x + 18 + i * 17, 200 + (i % 3) * 18, 4, LEAF, null, 0); });
    return s;
  }
  function sprig(cx, top, ok) {
    var s = line(cx, 176, cx, top, ok ? LEAF_D : '#a3a34a', ok ? 5 : 4);
    if (ok) {
      s += ell(cx - 20, top + 26, 19, 9, LEAF, LEAF_D, -22) + ell(cx + 20, top + 16, 19, 9, LEAF, LEAF_D, 22) + ell(cx, top + 2, 13, 8, LEAF, LEAF_D, 0);
    } else {
      s += ell(cx - 15, top + 18, 13, 6, YELLOW, '#a16207', -24) + ell(cx + 15, top + 26, 13, 6, '#fde68a', '#a16207', 24);
    }
    return s;
  }
  var figHook = pic(
    T(200, 34, 'Sau một tuần', 'After one week', { weight: 800 }) +
    glass(46, false) + sprig(96, 104, false) +
    glass(254, true) + sprig(304, 84, true) +
    T(96, 300, 'Cốc A: nước sạch', 'Glass A: plain water', { weight: 800 }) +
    T(304, 300, 'Cốc B: có khoáng', 'B: with minerals', { weight: 800 }), 340);

  /* ---------------------------------------------------------------- 2. the water molecule */
  var figMolecule = (function () {
    var ox = 200, oy = 112, k = 1, phi = 0;
    var a = 52.25 * Math.PI / 180, L = 66, R = 58;
    var h1x = +(ox + L * Math.sin(a)).toFixed(1), hy = +(oy + L * Math.cos(a)).toFixed(1), h2x = +(ox - L * Math.sin(a)).toFixed(1);
    var s = mol(ox, oy, k, phi, true);
    s += path('M' + +(ox + R * Math.sin(a)).toFixed(1) + ',' + +(oy + R * Math.cos(a)).toFixed(1) + ' A' + R + ',' + R + ' 0 0 1 ' + +(ox - R * Math.sin(a)).toFixed(1) + ',' + +(oy + R * Math.cos(a)).toFixed(1), null, TEAL, 3);
    s += T(ox, 210, '104,5° (mở rộng)', '104.5° (extra)', { weight: 800, fill: TEAL });
    s += T(ox, 268, 'Hai đầu nhiễm điện trái dấu', 'Two ends, opposite charges', { weight: 800 });
    return pic(s + '', 300);
  })();

  /* ---------------------------------------------------------------- 3. chain: why water dissolves things */
  /* rot 90: both H atoms sit to the right of O. Molecule 1's H (+) ends face molecule 2's O (−) end. */
  var DIP = (function () {
    var k = 0.85, L = 66 * k, a = 52.25 * Math.PI / 180, dx = +(L * Math.cos(a)).toFixed(1), dy = +(L * Math.sin(a)).toFixed(1);
    return { k: k, dx: dx, dy: dy, o1: [84, 104], o2: [250, 104] };
  })();
  var figDipole = pic((function () {
    var s = mol(DIP.o1[0], DIP.o1[1], DIP.k, 90, false) + mol(DIP.o2[0], DIP.o2[1], DIP.k, 90, false);
    var hx = DIP.o1[0] + DIP.dx, oR = 22 * DIP.k;
    s += line(hx + 10, DIP.o1[1] - DIP.dy + 4, DIP.o2[0] - oR - 2, DIP.o2[1] - 6, BLUE, 3, '7 6') +
      line(hx + 10, DIP.o1[1] + DIP.dy - 4, DIP.o2[0] - oR - 2, DIP.o2[1] + 6, BLUE, 3, '7 6');
    [DIP.o1, DIP.o2].forEach(function (o) {
      s += T(o[0], o[1] - oR - 8, '\u2212', '\u2212', { size: 30, weight: 800, fill: BLUE });
      s += T(o[0] + DIP.dx, o[1] - DIP.dy - 16, '+', '+', { size: 30, weight: 800, fill: ORANGE });
      s += T(o[0] + DIP.dx, o[1] + DIP.dy + 38, '+', '+', { size: 30, weight: 800, fill: ORANGE });
    });
    return s + T(200, 218, 'Đầu dương hút đầu âm', 'Opposite ends pull together', { weight: 800 });
  })(), 250);

  var figSalt = pic(
    rect(28, 46, 150, 120, '#e0f2fe', GLASS, 6, 3) + line(28, 66, 178, 66, GLASS, 2.5) +
    rect(48, 128, 40, 30, '#e2e8f0', '#64748b', 4, 2) +
    [0, 1, 2, 3, 4, 5].map(function (i) { return circ(96 + i * 15, 120 - i * 12, 6, i % 2 ? RED : BLUE, null, 0); }).join('') +
    arr(186, 106, 226, 106, MUTED, 4) +
    circ(286, 74, 26, '#fecaca', RED, 2.5) + circ(352, 128, 26, '#bfdbfe', BLUE, 2.5) +
    T(286, 82, 'Na', 'Na', { size: 24, weight: 800, fill: '#7f1d1d' }) + T(352, 136, 'Cl', 'Cl', { size: 24, weight: 800, fill: '#1e3a8a' }) +
    circ(252, 62, 9, AQUA, BLUE, 1.5) + circ(262, 108, 9, AQUA, BLUE, 1.5) + circ(322, 116, 9, AQUA, BLUE, 1.5) + circ(382, 148, 9, AQUA, BLUE, 1.5) +
    T(200, 196, 'Muối tách ra, tan đều trong nước', 'Salt spreads out in the water', { weight: 800 }), 226);

  var figSpread = pic(
    T(200, 40, 'Ống dẫn trong cơ thể', 'A vessel inside the body', { weight: 800 }) +
    rect(24, 78, 352, 56, '#dbeafe', BLUE, 28, 3) +
    [0, 1, 2, 3, 4, 5, 6].map(function (i) { return circ(52 + i * 48, 100 + (i % 3) * 9 - 9, 8, [RED, AMBER, PURPLE][i % 3], '#fff', 1.5); }).join('') +
    chev(124, 106, 1, BLUE) + chev(220, 106, 1, BLUE) + chev(316, 106, 1, BLUE) +
    T(200, 170, 'Chất đã hoà tan đi theo dòng nước', 'Dissolved things ride the water', { weight: 800 }), 204);

  /* ---------------------------------------------------------------- 4. four roles of water */
  function roleIcon(kind, x, y) {
    if (kind === 'cell') return circ(x, y, 19, '#dcfce7', LEAF_D, 2.5) + circ(x, y, 7, LEAF_D, null, 0);
    if (kind === 'dissolve') return rect(x - 16, y - 18, 32, 36, '#e0f2fe', GLASS, 4, 2.5) + circ(x - 6, y + 6, 4, BLUE, null, 0) + circ(x + 6, y - 4, 4, BLUE, null, 0) + circ(x + 2, y + 12, 3, BLUE, null, 0);
    if (kind === 'carry') return rect(x - 20, y - 10, 40, 20, '#dbeafe', BLUE, 10, 2.5) + circ(x - 8, y, 4, PURPLE, null, 0) + circ(x + 4, y, 4, RED, null, 0) + chev(x + 16, y, 1, BLUE);
    if (kind === 'leaf') return ell(x, y, 20, 11, LEAF, LEAF_D, -30) + line(x - 14, y + 8, x + 14, y - 8, LEAF_D, 2);
    return rect(x - 5, y - 20, 10, 30, '#f8fafc', RED, 5, 2.5) + circ(x, y + 15, 10, RED, null, 0) + line(x - 10, y - 12, x - 6, y - 12, RED, 2) + line(x - 10, y - 4, x - 6, y - 4, RED, 2);
  }
  var ROLE_ROWS = [
    { k: 'cell', vi: 'Tạo nên tế bào', en: 'Builds up cells' },
    { k: 'dissolve', vi: 'Hoà tan chất', en: 'Dissolves substances' },
    { k: 'carry', vi: 'Chở chất đi khắp', en: 'Carries them around' },
    { k: 'leaf', vi: 'Nguyên liệu quang hợp', en: 'Raw material of photosynthesis' },
    { k: 'heat', vi: 'Điều hoà nhiệt độ', en: 'Keeps temperature steady' }
  ];
  var figRoles = pic(ROLE_ROWS.map(function (r, i) {
    var y = 76 + i * 70;
    return roleIcon(r.k, 52, y - 8) + T(92, y, r.vi, r.en, { anchor: 'start', weight: 800 }) + line(28, y + 26, 372, y + 26, '#e2e8f0', 2);
  }).join(''), 390);

  /* ---------------------------------------------------------------- 5. how much water: bars drawn to scale */
  var PCT = [
    { vi: 'Sứa biển', en: 'Jellyfish', p: 95, label: '≈ 95%', color: '#60a5fa' },
    { vi: 'Vài loài sống dưới nước', en: 'Some water species', p: 90, label: '> 90%', color: BLUE },
    { vi: 'Người', en: 'Humans', p: 70, label: '≈ 70%', color: TEAL }
  ];
  var figPercent = (function () {
    var s = T(200, 34, 'Phần nước trong cơ thể', 'Share of water in the body', { weight: 800 });
    PCT.forEach(function (r, i) {
      var y = 88 + i * 108, w = Math.round(360 * r.p / 100);
      s += T(20, y, r.vi, r.en, { anchor: 'start', weight: 800 });
      s += rect(20, y + 30, 360, 36, '#e2e8f0', null, 12, 0) + rect(20, y + 30, w, 36, r.color, null, 12, 0);
      s += T(20 + w - 10, y + 56, r.label, r.label, { anchor: 'end', size: 26, weight: 800, fill: '#fff' });
    });
    return pic(s, 400);
  })();

  /* ---------------------------------------------------------------- 6. the five food groups */
  var FOOD_ROWS = [
    { vi: 'Chất đạm', en: 'Protein', ex: 'thịt, cá, trứng', exEn: 'meat, fish, egg', color: RED },
    { vi: 'Chất bột đường', en: 'Carbohydrates', ex: 'cơm, khoai', exEn: 'rice, potato', color: AMBER },
    { vi: 'Chất béo', en: 'Fats', ex: 'dầu, mỡ', exEn: 'oil, lard', color: PURPLE },
    { vi: 'Vitamin', en: 'Vitamins', ex: 'rau, quả chín', exEn: 'veg, ripe fruit', color: TEAL },
    { vi: 'Chất khoáng', en: 'Minerals', ex: 'sữa, rau', exEn: 'milk, greens', color: BLUE }
  ];
  var figFoods = pic(
    T(200, 38, 'Năm nhóm chất dinh dưỡng', 'The five nutrient groups', { weight: 800 }) +
    FOOD_ROWS.map(function (r, i) {
      var y = 116 + i * 72;
      return circ(44, y - 8, 14, r.color, null, 0) + T(72, y, r.vi, r.en, { anchor: 'start', weight: 800 }) + T(384, y, r.ex, r.exEn, { anchor: 'end' });
    }).join(''), 442);

  /* ---------------------------------------------------------------- 7. minerals for a plant */
  var figMinerals = pic(
    rect(8, 92, 184, 2, LINE, null, 0, 0) +
    line(100, 150, 100, 60, LEAF_D, 5) + ell(78, 78, 22, 10, LEAF, LEAF_D, -25) + ell(122, 66, 22, 10, LEAF, LEAF_D, 25) +
    path('M100,150 L74,186 M100,150 L100,190 M100,150 L126,186', null, SOIL_D, 4) +
    rect(30, 150, 140, 46, SOIL, SOIL_D, 6, 2) +
    circ(56, 172, 15, RED, null, 0) + circ(100, 178, 15, AMBER, null, 0) + circ(144, 172, 15, BLUE, null, 0) +
    T(56, 179, 'N', 'N', { size: 22, weight: 800, fill: '#fff' }) + T(100, 185, 'P', 'P', { size: 22, weight: 800, fill: '#fff' }) + T(144, 179, 'K', 'K', { size: 22, weight: 800, fill: '#fff' }) +
    arr(60, 156, 88, 128, BLUE, 3.5) + arr(104, 162, 102, 138, BLUE, 3.5) + arr(142, 156, 116, 130, BLUE, 3.5) +
    T(286, 52, 'Rễ hút khoáng', 'Roots take minerals', { weight: 800 }) +
    line(200, 96, 200, 300, LINE, 2) +
    ell(100, 232, 58, 26, LEAF, LEAF_D, -8) + path('M48,244 L152,222', null, LEAF_D, 2) + ell(128, 228, 26, 15, '#fde047', '#a16207', -8) +
    T(296, 216, 'Thiếu khoáng', 'Too few minerals', { weight: 800 }) +
    T(296, 274, 'Chậm lớn', 'Stunted', { weight: 800 }) +
    line(200, 300, 200, 412, LINE, 2) +
    path('M40,350 L150,350', null, SOIL_D, 6) + circ(62, 336, 11, '#a3e635', SOIL_D, 2) + circ(92, 366, 11, '#a3e635', SOIL_D, 2) + circ(126, 340, 11, '#a3e635', SOIL_D, 2) +
    T(286, 340, 'Nốt sần rễ đậu', 'Bean root nodules', { weight: 800 }) +
    T(298, 392, 'Thêm đạm cho đất', 'Add nitrogen to soil', { weight: 800 }), 430);

  /* ---------------------------------------------------------------- 8. summary map (block diagram, computed) */
  var SUM_ROWS = [
    { vi: 'Nước, thức ăn bên ngoài', en: 'Water and food outside', color: MUTED },
    { vi: 'Cây và động vật lấy vào', en: 'Plants and animals take it in', color: TEAL },
    { vi: 'Nước chở chất tới tế bào', en: 'Water carries it to the cells', color: BLUE },
    { vi: 'Tế bào hoạt động, lớn lên', en: 'Cells work and grow', color: LEAF_D },
    { vi: 'Trả chất thải ra ngoài', en: 'Waste goes back out', color: ORANGE }
  ];
  var figSummary = (function () {
    var s = '<svg viewBox="0 0 400 528" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="528" rx="16" fill="#f8fafc"/>';
    SUM_ROWS.forEach(function (r, i) {
      var y = 60 + i * 96;
      s += rect(16, y, 344, 64, '#ffffff', r.color, 16, 3) + circ(46, y + 32, 13, r.color, null, 0) + T(74, y + 30, r.vi, r.en, { anchor: 'start', weight: 800 });
      if (i < SUM_ROWS.length - 1) s += arr(200, y + 68, 200, y + 92, r.color, 4);
    });
    /* the return path: waste goes back to the environment, drawn outside the boxes */
    s += line(364, 468, 388, 468, MUTED, 3, '8 6') + line(388, 468, 388, 84, MUTED, 3, '8 6') + arr(388, 84, 366, 84, MUTED, 4);
    return s + '</svg>';
  })();

  /* ---------------------------------------------------------------- practice figures */
  var PLATES = [
    { id: 'A', items: [AMBER, AMBER, AMBER], note: 'một nhóm', noteEn: 'one group' },
    { id: 'B', items: [AMBER, RED, LEAF, PURPLE], note: 'đủ nhóm', noteEn: 'all groups' },
    { id: 'C', items: [RED, PURPLE, PURPLE], note: 'đạm, béo', noteEn: 'protein, fat' }
  ];
  var figPlates = pic(PLATES.map(function (p, i) {
    var cx = 72 + i * 128;
    var s = circ(cx, 92, 54, '#ffffff', '#94a3b8', 3);
    /* one food = one dot, in a row across the plate */
    p.items.forEach(function (col, k) {
      s += circ(cx - (p.items.length - 1) * 12 + k * 24, 92, 11, col, '#ffffff', 1.5);
    });
    s += T(cx, 30, p.id, p.id, { size: 26, weight: 800, fill: INK });
    return s + T(cx, 172, p.note, p.noteEn, { weight: 800 });
  }).join(''), 210);

  var figPots = pic(
    rect(18, 40, 160, 150, '#e0f2fe', GLASS, 10, 3) + rect(222, 40, 160, 150, '#e0f2fe', GLASS, 10, 3) +
    line(18, 70, 178, 70, GLASS, 2.5) + line(222, 70, 382, 70, GLASS, 2.5) +
    line(98, 150, 98, 84, LEAF_D, 5) + ell(78, 100, 20, 9, LEAF, LEAF_D, -22) + ell(118, 92, 20, 9, LEAF, LEAF_D, 22) +
    line(302, 150, 302, 116, LEAF_D, 4) + ell(286, 128, 14, 6, LEAF, LEAF_D, -24) + ell(318, 124, 14, 6, LEAF, LEAF_D, 24) +
    T(98, 224, 'Đủ khoáng', 'All minerals', { weight: 800 }) + T(302, 224, 'Thiếu kali', 'Too little K', { weight: 800 }), 266);

  var figApply = (function () {
    var s = T(200, 34, 'Một ngày uống nước', 'A day of drinking water', { weight: 800 }) + line(28, 200, 372, 200, MUTED, 2.5);
    [[70, 'Sáng', 'Morning', 2], [200, 'Trưa', 'Noon', 2], [330, 'Chiều', 'Evening', 2]].forEach(function (c) {
      for (var i = 0; i < c[3]; i++) {
        var x = c[0] - 18 + i * 34;
        s += path('M' + (x - 13) + ',' + (142 - i * 4) + ' L' + (x + 13) + ',' + (142 - i * 4) + ' L' + (x + 10) + ',' + 198 + ' L' + (x - 10) + ',' + 198 + ' Z', '#dbeafe', GLASS, 2.5);
        s += rect(x - 10, 168 - i * 4, 20, 30 + i * 4, AQUA, null, 3, 0);
      }
      s += T(c[0], 232, c[1], c[2], { weight: 800 });
    });
    return pic(s, 274);
  })();

  /* Added 11/12/2026 (Tự soạn theo nội dung bài; words and pictures our own) */
  /* practice: same 40 kg, a person and a jellyfish. Each gauge is 100 px tall and filled to its water share (70 px, 95 px). No kg of water shown. */
  function waterGauge(x, p) {
    return rect(x, 40, 26, 100, '#e2e8f0', MUTED, 6, 2) +
      '<rect class="water-gauge" data-p="' + p + '" x="' + x + '" y="' + (140 - p) + '" width="26" height="' + p + '" rx="6" fill="' + AQUA + '"/>';
  }
  var figJellyfish = pic(
    line(200, 24, 200, 312, LINE, 2, '6 6') +
    waterGauge(26, 70) + circ(118, 56, 16, '#fde68a', '#b45309', 2.5) +
    path('M118,74 L118,118 M118,84 L96,104 M118,84 L140,104 M118,118 L104,148 M118,118 L132,148', null, TEAL, 7) +
    waterGauge(214, 95) + path('M262,100 Q300,26 338,100 Q300,92 262,100 Z', '#bfdbfe', BLUE, 2.5) +
    [272, 288, 304, 320, 334].map(function (x) { return path('M' + x + ',100 q-6,12 0,24 q6,12 0,24', null, '#60a5fa', 3); }).join('') +
    T(102, 186, 'Người: 40 kg', 'Human: 40 kg', { weight: 800 }) + T(102, 240, '70 % nước', '70 % water', { weight: 800, fill: TEAL }) +
    T(298, 186, 'Sứa: 40 kg', 'Jellyfish: 40 kg', { weight: 800 }) + T(298, 240, '95 % nước', '95 % water', { weight: 800, fill: BLUE }) +
    T(298, 296, '? kg nước', '? kg of water', { weight: 800, fill: RED }), 332);

  /* Added 11/12/2026 (Tự soạn theo nội dung bài; words and pictures our own) */
  /* apply: season 1 soybeans (plain roots, no nodules drawn: that is the answer), arrow, season 2 rice with "?" */
  function soyPlant(x) {
    return line(x, 140, x, 84, LEAF_D, 4) + ell(x - 13, 84, 12, 7, LEAF, LEAF_D, -30) + ell(x + 13, 84, 12, 7, LEAF, LEAF_D, 30) + ell(x, 72, 8, 12, LEAF, LEAF_D, 0) +
      ell(x - 11, 110, 10, 6, LEAF, LEAF_D, -30) + ell(x + 11, 106, 10, 6, LEAF, LEAF_D, 30) +
      line(x, 140, x, 164, SOIL_D, 2.5) + line(x, 148, x - 12, 162, SOIL_D, 2) + line(x, 150, x + 12, 164, SOIL_D, 2);
  }
  function riceTuft(x) {
    return [-12, -6, 0, 6, 12].map(function (d) { return path('M' + x + ',132 Q' + (x + d * 0.5) + ',100 ' + (x + d * 1.6) + ',' + (68 + Math.abs(d)), null, LEAF_D, 3); }).join('');
  }
  var figNodules = pic(
    rect(14, 140, 172, 34, SOIL, null, 6) + soyPlant(52) + soyPlant(100) + soyPlant(148) +
    arr(190, 110, 212, 110, MUTED, 4) +
    rect(216, 128, 170, 46, SOIL, null, 6) + rect(216, 126, 170, 10, AQUA, null, 4) + [240, 274, 308, 342].map(riceTuft).join('') +
    T(374, 56, '?', '?', { size: 30, weight: 800, fill: RED }) +
    T(100, 214, 'Vụ 1: đậu tương', 'Season 1: soybeans', { weight: 800, fill: LEAF_D }) +
    T(300, 214, 'Vụ 2: trồng lúa', 'Season 2: rice', { weight: 800, fill: LEAF_D }), 252);

  KL.registerLesson({
    id: 'b7-water-nutrients',
    version: 6,
    owner: 'Qoder-dot9',
    minutes: 40,
    summary: q('Cành rau trong cốc nước sạch vẫn vàng dù đủ nắng. Nước làm được gì cho cơ thể, và chất dinh dưỡng góp phần nào?',
      'The water-spinach stick in plain water still turned yellow, with plenty of light. What does water do for a living body, and what do nutrients add?'),

    terms: [
      { vi: 'nước', en: 'water', note: q('thành phần chủ yếu của tế bào và cơ thể', 'the main part of cells and of the body') },
      { vi: 'phân cực', en: 'polar', note: q('một đầu nhiễm điện âm, một đầu nhiễm điện dương', 'one end charged negative, the other positive') },
      { vi: 'liên kết cộng hoá trị', en: 'covalent bond', note: q('hai nguyên tử góp chung cặp electron để gắn nhau', 'two atoms share a pair of electrons to stay joined') },
      { vi: 'dung môi', en: 'solvent', note: q('chất hoà tan chất khác, ở đây là nước', 'the substance that dissolves another one; here, water') },
      { vi: 'chất dinh dưỡng', en: 'nutrient', note: q('chất trong thức ăn cung cấp nguyên liệu và năng lượng', 'what food supplies as material and energy') },
      { vi: 'chất đạm', en: 'protein', note: q('nguyên liệu cấu tạo tế bào, giúp trao đổi chất thuận lợi', 'builds cells and helps the chemistry of life run') },
      { vi: 'chất bột đường', en: 'carbohydrate', note: q('nguồn cung cấp năng lượng chủ yếu', 'the main energy supply') },
      { vi: 'chất béo', en: 'lipid', note: q('dự trữ năng lượng, chống mất nhiệt, hoà tan một số vitamin', 'stores energy, resists heat loss, dissolves some vitamins') },
      { vi: 'chất khoáng', en: 'mineral', note: q('như N, P, K; cây hút từ đất khi tan trong nước', 'such as N, P, K; a plant takes them from soil dissolved in water') },
      { vi: 'nốt sần', en: 'root nodule', note: q('u trên rễ cây họ Đậu, có vi khuẩn biến khí nitrogen thành dạng cây hấp thụ được', 'a lump on bean roots whose bacteria turn nitrogen gas into a form the plant can absorb') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn ', verified: '2026-12-16',
        title: { vi: 'Vì sao cây và người cần nước, chất dinh dưỡng', en: 'Why plants and people need water and nutrients' },
        url: 'https://www.youtube.com/watch?v=ld3xbONr2t4' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Rễ hút nước và chất khoáng đưa lên lá', en: 'Roots take up water and minerals to the leaves' },
        url: 'https://www.youtube.com/watch?v=Tbqrfg4ujX0' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Động vật thu nhận, tiêu hoá và vận chuyển chất', en: 'How animals take in, digest and move nutrients' },
        url: 'https://www.youtube.com/watch?v=gpOEGVWKAj8' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Phân tử nước và tính phân cực', 'The water molecule and polarity (English)'),
        url: search('water molecule polarity explained for students') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Các nhóm chất dinh dưỡng trong bữa ăn', 'The nutrient groups in a meal (English)'),
        url: search('nutrients in food protein carbohydrate fat vitamins minerals') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Con cắm hai cành rau muống giống nhau vào hai cốc. Cốc A chỉ có nước sạch, cốc B có nước pha thêm chất khoáng. Hai cốc để cạnh nhau, cùng chỗ có nắng.',
          'You put two identical water-spinach sticks into two glasses. Glass A holds plain water, glass B water with added minerals. Both stand in the same light.'),
        figure: { svg: figHook,
          alt: q('Hai cốc nước có cành rau muống cắm trong đó. Cốc A bên trái lá vàng, nhỏ. Cốc B bên phải lá xanh, cao hơn, trong nước có chấm xanh của khoáng.',
            'Two glasses with a spinach stick each. The left glass A has a small yellowing stick. The right glass B has a taller green stick, with green dots of minerals in the water.') },
        prompt: q('Sau một tuần, cành nào lớn tốt hơn?', 'After one week, which stick grows better?'),
        options: [
          { text: q('Cành ở cốc A, vì nước sạch tinh khiết tốt hơn', 'The one in glass A, pure water is better') },
          { text: q('Cành ở cốc B vì có thêm chất khoáng', 'The one in glass B, it gets minerals too') },
          { text: q('Hai cành lớn như nhau vì cùng có nước', 'Both the same, since both have water') }
        ],
        answer: 1,
        reveal: q('Cành B xanh và nhú lá non, cành A vàng đi. Nước vẫn cần cho cả hai cốc, nhưng chỉ nước thì chưa đủ: cây cần chất khoáng hoà tan trong nước. Vì thế người ta trồng được rau trong cốc nước, miễn là nước pha đủ khoáng.',
          'Stick B stays green and starts a new leaf, while stick A yellows. Both glasses needed water, but water alone is not enough: a plant needs minerals dissolved in it. That is why vegetables can grow in water, as long as the water holds the right minerals.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Widget có hai chế độ. Chế độ Đĩa ăn xếp món con chọn vào khay và đếm điểm của năm nhóm chất. Chế độ Nước trong ngày cho con thêm bớt lượng nước vào và ra.',
          'The widget has two modes. "My plate" puts the foods you choose on a tray and counts the five nutrient groups. "Water in a day" lets you add and remove water in and out.'),
        widget: 'b7-water-nutrients/nutrient-lab',
        tasks: [
          { id: 'plate-full', auto: true, text: q('Xếp món vào khay cho đủ cả năm nhóm chất.', 'Fill the tray so all five nutrient groups have points.') },
          { id: 'fat-role', auto: true, text: q('Chọn một món giàu chất béo và đọc vai trò của chất béo.', 'Choose a fatty food and read what fat is for.') },
          { id: 'water-even', auto: true, text: q('Chỉnh để lượng nước vào đúng bằng lượng nước ra.', 'Set the water so that intake equals loss.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Nước là thành phần chủ yếu của tế bào và cơ thể. Thiếu nước, các quá trình sống bị rối loạn, dù con có ăn đủ.',
            'Water is the main part of every cell and body. Short of water, life processes go wrong, even if you eat well.') },
          { type: 'figure', svg: figMolecule,
            alt: q('Mô hình phân tử nước: quả cầu oxygen đỏ ở giữa, hai quả cầu hydrogen trắng nối xuống dưới tạo góc 104,5 độ (số mở rộng, SGK không nêu). Đầu oxygen ghi dấu âm, hai đầu hydrogen ghi dấu dương.',
              'A water molecule: the red oxygen ball in the middle, two white hydrogen balls joined below it at an angle of 104.5 degrees (an extra fact, not in the book). The oxygen end is marked negative, the hydrogen ends positive.'),
            caption: q('1 oxygen, 2 hydrogen, nối bằng liên kết cộng hoá trị. Đầu oxygen âm, đầu hydrogen dương. Góc 104,5° là kiến thức mở rộng.', '1 oxygen, 2 hydrogen, joined by covalent bonds. Oxygen end negative, hydrogen ends positive. The 104.5° angle is extra, beyond the book.') },
          { type: 'chain', title: q('Vì sao nước hoà tan được nhiều chất', 'Why water dissolves so many things'), items: [
            { svg: figDipole,
              alt: q('Hai phân tử nước cạnh nhau. Các mũi tên nét đứt xanh nối đầu dương của phân tử này với đầu âm của phân tử kia.',
                'Two water molecules side by side. Blue dashed lines join the positive end of one to the negative end of the other.'),
              text: q('Hai đầu phân tử nước nhiễm điện trái dấu, nên phân tử này hút phân tử kia.',
                'A water molecule is charged at opposite ends, so one molecule pulls on the next.') },
            { svg: figSalt,
              alt: q('Cốc nước có khối muối dưới đáy, các chấm đỏ và xanh tách ra đi lên. Vòng bên phải phóng to hai hạt muối đã tách rời.',
                'A glass with a salt block at the bottom; red and blue dots drift upward away from it. The right panel zooms in on two salt particles that have split apart.'),
              text: q('Nước vây quanh các hạt muối và kéo chúng tách ra, tan đều trong cốc.',
                'Water crowds around the salt particles and pulls them apart until they spread through the glass.') },
            { svg: figSpread,
              alt: q('Ống nằm ngang màu xanh, bên trong các chấm màu đỏ, cam, tím nằm rải rác, ba mũi tên chỉ sang phải.',
                'A horizontal blue tube. Inside, red, orange and purple dots sit scattered, with three arrows pointing right.'),
              text: q('Chất đã tan nằm đều trong nước và được dòng nước chở đi khắp cơ thể.',
                'The dissolved stuff is spread evenly in the water and carried around the body by the stream.') }
          ] },
          { type: 'check', question: { id: 'c-solvent', type: 'mcq',
            prompt: q('Vì sao nước hoà tan được nhiều chất dinh dưỡng?', 'Why does water dissolve so many nutrients?'),
            options: [
              { text: q('Vì nước nặng hơn các chất đó', 'Because water is heavier than they are'),
                feedback: q('Nặng hay nhẹ không quyết định. Đường vẫn tan dù nhẹ hay nặng.', 'Weight decides nothing here. Sugar dissolves whatever it weighs.') },
              { text: q('Vì phân tử nước bị phân cực', 'Because a water molecule is polar'), correct: true,
                feedback: q('Đúng. Hai đầu trái dấu của nước hút các phân tử chất tan và kéo chúng tách ra.', 'Right. The two opposite ends of water pull at the solute particles and separate them.') },
              { text: q('Vì nước lúc nào cũng ấm', 'Because water is always warm'),
                feedback: q('Nước lạnh vẫn pha được đường. Nhiệt độ chỉ làm tan nhanh hơn thôi.', 'Cold water still dissolves sugar. Warmth only makes it faster.') }
            ],
            explain: q('Nhờ tính phân cực, nước hút và tách nhiều chất ra khỏi nhau, nên được gọi là dung môi.', 'Because it is polar, water pulls many substances apart, so we call it a solvent.') } },
          { type: 'figure', svg: figRoles,
            alt: q('Năm hàng, mỗi hàng một biểu tượng và một dòng chữ: tạo nên tế bào, hoà tan chất, chở chất đi khắp, nguyên liệu quang hợp, điều hoà nhiệt độ.',
              'Five rows, each with an icon and a line of text: builds cells, dissolves substances, carries them around, raw material of photosynthesis, keeps the temperature steady.'),
            caption: q('Năm việc chính của nước (SGK tr.123).', 'The five main jobs of water.') },
          { type: 'callout', kind: 'myth', text: q('**“Chỉ khát mới cần uống nước.”** Sai. Cơ thể mất nước liên tục qua hơi thở, mồ hôi và nước tiểu. Cảm giác khát đến muộn, lúc ấy cơ thể đã thiếu nước rồi.',
            '"You only need to drink when you are thirsty." Wrong. The body loses water all the time through breathing, sweat and urine. Thirst arrives late, when water is already short.') },
          { type: 'figure', svg: figPercent,
            alt: q('Ba thanh nằm ngang cùng thang: sứa biển khoảng 95 phần trăm, vài loài sống dưới nước hơn 90 phần trăm, người khoảng 70 phần trăm. Thanh dài nhất là sứa biển.',
              'Three horizontal bars on one scale: jellyfish about 95 per cent, some water species over 90 per cent, humans about 70 per cent. The longest bar is the jellyfish.'),
            caption: q('Số theo SGK tr.123. Thanh giữa vẽ ở mốc 90 %, thật ra là hơn 90 %.', 'Numbers from the book. The middle bar is drawn at 90 per cent; the book says over 90.') },
          { type: 'text', text: q('Ngoài nước, cơ thể còn cần chất dinh dưỡng. Có năm nhóm lớn: chất đạm, chất bột đường, chất béo, vitamin và chất khoáng.',
            'Besides water, a body needs nutrients. There are five large groups: protein, carbohydrate, lipid, vitamins and minerals.') },
          { type: 'figure', svg: figFoods,
            alt: q('Năm hàng: chất đạm kèm thịt cá trứng, chất bột đường kèm cơm khoai, chất béo kèm dầu mỡ, vitamin kèm rau quả chín, chất khoáng kèm sữa rau.',
              'Five rows: protein with meat, fish, egg; starches with rice and potato; fats with oil and lard; vitamins with vegetables and ripe fruit; minerals with milk and greens.'),
            caption: q('Mỗi nhóm có việc riêng.', 'Each group has its own job.') },
          { type: 'callout', kind: 'myth', text: q('**“Chất béo chỉ có hại.”** Sai. Chất béo dự trữ năng lượng, chống mất nhiệt và hoà tan một số vitamin. Chỉ khi ăn thừa quá mức mới gây béo phì.',
            '"Fat is only harmful." Wrong. Fat stores energy, slows heat loss and dissolves some vitamins. Trouble starts only when there is far too much of it.') },
          { type: 'callout', kind: 'myth', text: q('**“Uống nhiều vitamin là có năng lượng.”** Sai. Vitamin không cung cấp năng lượng; nó tham gia các hoạt động trao đổi chất. Thiếu hay thừa đều làm cơ thể bất thường.',
            '"Lots of vitamins give you energy." Wrong. Vitamins supply no energy; they take part in the chemistry of the body. Too little or too much both disturb growth.') },
          { type: 'figure', svg: figMinerals,
            alt: q('Bảng ba ô. Trên: cây non trong đất, ba viên N, P, K cạnh rễ với mũi tên chỉ lên rễ. Giữa: chiếc lá vàng một nửa kèm chữ thiếu khoáng lá vàng. Dưới: đoạn rễ có các u nhỏ, ghi nốt sần rễ đậu.',
              'A three-panel board. Top: a young plant in soil with three pellets N, P, K beside its roots and arrows pointing into them. Middle: a half-yellow leaf, "few minerals: yellow leaf". Bottom: a root with small lumps, labelled bean root nodules.'),
            caption: q('Cây cần khoáng, kể cả loại chỉ cần rất ít.', 'Plants need minerals, even the ones needed only in tiny amounts.') },
          { type: 'callout', kind: 'model', text: q('Hình và điểm nhóm chất trong bài là mô hình đơn giản. SGK ghi tỉ lệ nước “khoảng” 70 %, còn mililít trong widget là số minh hoạ.',
            'The pictures and the group points are simplified models. The book says water is "about" 70 per cent, and the millilitres in the widget are sample numbers.') },
          { type: 'callout', kind: 'warning', text: q('Thử trồng rau trong nước có khoáng thì làm cùng bố mẹ hoặc thầy cô: phân bón do người lớn pha, con không nếm, không uống nước đó. Rửa tay sau khi làm.',
            'Growing a plant in mineral water is done with a parent or teacher: an adult mixes the fertiliser, you never taste or drink that water. Wash your hands afterwards.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ khối năm ô nối nhau bằng mũi tên xuống: môi trường cung cấp nước và thức ăn; cây và động vật lấy vào; nước chở chất tới tế bào; tế bào hoạt động và lớn lên; chất thải trả ra ngoài. Một mũi tên nét đứt vòng bên phải từ ô cuối về ô đầu.',
            'A block diagram of five boxes joined by downward arrows: the environment gives water and food; plants and animals take it in; water carries it to the cells; the cells work and grow; waste goes back out. A dashed arrow on the right returns from the last box to the first.') },
        keyPoints: [
          { svg: figMolecule, alt: q('Phân tử nước với hai đầu trái dấu.', 'A water molecule with two opposite ends.'),
            text: q('Phân tử nước phân cực nên hoà tan được nhiều chất.', 'A polar water molecule dissolves many substances.') },
          { svg: figRoles, alt: q('Năm việc của nước.', 'The five jobs of water.'),
            text: q('Nước tạo tế bào, hoà tan, chở chất, điều hoà nhiệt.', 'Water builds cells, dissolves, carries, steadies heat.') },
          { svg: figPercent, alt: q('Thanh nước ở sứa biển dài hơn ở người.', 'The jellyfish water bar is longer than the human one.'),
            text: q('Nước chiếm khoảng 70 % khối lượng cơ thể người.', 'Water is about 70 per cent of human body mass.') },
          { svg: figFoods, alt: q('Năm nhóm chất dinh dưỡng.', 'The five nutrient groups.'),
            text: q('Năm nhóm: đạm, chất bột đường, béo, vitamin, khoáng.', 'Five groups: protein, starch, fat, vitamins, minerals.') },
          { svg: figMinerals, alt: q('Cây thiếu khoáng vàng lá, nốt sần thêm đạm cho đất.', 'A mineral-short plant yellows; nodules add nitrogen to the soil.'),
            text: q('Thiếu hay thừa chất, cây và con đều lớn lệch.', 'Too little or too much, growth goes crooked.') }
        ],
        links: [
          { lesson: 'b7-photosynthesis', note: q('Bài Quang hợp cho thấy nước và carbon dioxide là nguyên liệu để lá tạo chất hữu cơ. Đó chính là vai trò "nguyên liệu" của nước trong bài này.',
            'The photosynthesis lesson shows water and carbon dioxide as the raw materials a leaf turns into organic matter. That is the "raw material" job of water in this lesson.') },
          { lesson: 'b7-plant-transport', note: q('Bài Vận chuyển ở cây cho biết nước và chất khoáng theo mạch gỗ từ rễ lên lá, còn hơi nước thoát ra qua khí khổng.',
            'The plant transport lesson shows water and minerals climbing from root to leaf in the xylem, and vapour leaving through the stomata.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-sweat', type: 'mcq', kind: 'explain',
            prompt: q('Giờ thể dục xong, áo con ướt đẫm mồ hôi. Nước trong mồ hôi bay hơi mang theo thứ gì?',
              'After PE your shirt is soaked with sweat. When that water evaporates, what does it take with it?'),
            options: [
              { text: q('Nhiệt thừa của cơ thể', 'Surplus body heat'), correct: true,
                feedback: q('Đúng. Nước bay hơi mang nhiệt đi nên da mát dần.', 'Right. Evaporating water carries heat off the skin.') },
              { text: q('Chất béo dưới da', 'Fat under the skin'),
                feedback: q('Mồ hôi là nước và một ít muối, không mang chất béo đi.', 'Sweat is water with a little salt; it does not remove fat.') },
              { text: q('Khí oxygen vừa hít vào', 'The oxygen just breathed in'),
                feedback: q('Oxygen vào phổi, còn mồ hôi ra qua tuyến mồ hôi trên da.', 'Oxygen goes into the lungs; sweat leaves through glands in the skin.') },
              { text: q('Chất đạm trong cơ', 'The protein in muscle'),
                feedback: q('Cơ thể không mất chất đạm qua mồ hôi. Đạm bị mất khi thương tổn hoặc bệnh.', 'Muscle protein is not lost in sweat.') }
            ],
            explain: q('Bay hơi nước là cách cơ thể thải nhiệt, nên ngày nắng con cần uống bù nhiều hơn.', 'Evaporating water is how the body dumps heat, so on hot days you must drink more.') },

          { id: 'p-plate', type: 'mcq', kind: 'real-world',
            figure: { svg: figPlates,
              alt: q('Ba chiếc đĩa gắn nhãn A, B, C. Đĩa A ba chấm màu cam. Đĩa B bốn chấm đỏ, cam, xanh lá, tím. Đĩa C một chấm đỏ và hai chấm tím.',
                'Three plates labelled A, B and C. Plate A has three orange dots. Plate B has red, orange, green and purple dots. Plate C has one red and two purple dots.') },
            prompt: q('Bữa nào trong ba bữa dưới đây đủ cả năm nhóm chất nhất?', 'Which of the three meals covers all five nutrient groups best?'),
            options: [
              { text: q('Bữa A: cơm, khoai, bánh mì', 'Meal A: rice, potato, bread'),
                feedback: q('Cả ba món đều thuộc nhóm chất bột đường, bữa A thiếu đạm, béo, vitamin, khoáng.', 'All three are starches: meal A lacks protein, fat, vitamins and minerals.') },
              { text: q('Bữa B: cơm, cá, rau, dầu', 'Meal B: rice, fish, greens, oil'), correct: true,
                feedback: q('Đúng. Cơm cho chất bột đường, cá cho đạm, rau cho vitamin và khoáng, dầu cho chất béo.', 'Right. Rice gives starch, fish protein, greens vitamins and minerals, oil the fat.') },
              { text: q('Bữa C: thịt, bơ, phô mai', 'Meal C: meat, butter, cheese'),
                feedback: q('Bữa C giàu đạm và béo nhưng không có cơm, rau: thiếu chất bột đường và vitamin. Thiếu nhóm thì chưa cân đối.', 'Meal C is rich in protein and fat but has no rice or greens: it lacks carbohydrate and vitamins.') }
            ],
            explain: q('Bữa ăn cân đối là bữa có mặt cả năm nhóm chất, không nhất thiết nhóm nào cũng nhiều.', 'A balanced meal contains all five groups; no group has to dominate.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn Ngân nói: “Không khát thì cơ thể không mất nước, khỏi uống.” Ngân sai ở đâu?',
              'Ngan said: "If I am not thirsty my body loses no water, so I need not drink." Where is Ngan wrong?'),
            options: [
              { text: q('Vẫn mất nước khi thở và toát mồ hôi', 'Breathing and sweat take water out'), correct: true,
                feedback: q('Đúng. Ngay khi ngồi yên, hơi thở và da vẫn làm mất nước.', 'Right. Even sitting still, breathing and skin keep losing water.') },
              { text: q('Không khát tức là thật sự chưa mất nước', 'No thirst really means no water has been lost'),
                feedback: q('Nhầm. Khát là tín hiệu muộn, xuất hiện khi cơ thể đã thiếu nước.', 'No. Thirst is a late signal that arrives after water is already short.') },
              { text: q('Chỉ khi chạy hoặc trời nắng mới mất nước', 'Only running or hot sun loses water'),
                feedback: q('Chạy và nắng làm mất nhiều hơn, nhưng mất nước xảy ra suốt ngày.', 'Running and sun lose more, but water leaves the body all day long.') }
            ],
            explain: q('Cơ thể mất nước liên tục, nên cần uống đều chứ không đợi khát.', 'The body loses water constantly, so drink regularly instead of waiting for thirst.') },

          { id: 'p-lowfat', type: 'mcq', kind: 'what-if',
            prompt: q('Một bạn cắt bỏ hoàn toàn chất béo khỏi bữa ăn suốt nhiều tháng. Chuyện gì có thể xảy ra?',
              'A student removes all fat from meals for months. What is likely to happen?'),
            options: [
              { text: q('Hấp thụ một số vitamin kém đi', 'Some vitamins are absorbed poorly'), correct: true,
                feedback: q('Đúng. Vitamin tan trong chất béo cần chút dầu mỡ để đi vào cơ thể.', 'Right. Fat-soluble vitamins need some fat to be taken up.') },
              { text: q('Không sao vì chất béo chẳng có vai trò gì', 'Nothing, since fat has no job at all'),
                feedback: q('Chất béo dự trữ năng lượng và chống mất nhiệt, bỏ hết sẽ thiếu cả hai.', 'Fat stores energy and slows heat loss; cutting it removes both.') },
              { text: q('Xương chắc hơn vì ít mỡ', 'Bones get stronger with less fat'),
                feedback: q('Xương cần chất khoáng và vitamin, không phải do bỏ béo mà chắc hơn.', 'Bones need minerals and vitamins; dropping fat does not strengthen them.') }
            ],
            explain: q('Ăn quá ít chất béo làm mất năng lượng dự trữ, giảm giữ nhiệt và hạn chế hấp thụ một số vitamin.', 'Very little fat costs stored energy, warmth and the uptake of some vitamins.') },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            figure: {
              svg: '<svg viewBox="0 0 400 356" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="356" rx="16" fill="#f8fafc"/>' +
                '<rect x="14" y="14" width="372" height="68" rx="14" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' +
                KL.svg.t(200, 45, 'Nước (H₂O) từ rễ lên lá', 'Water (H₂O): root to leaf', { size: 22, weight: 700, fill: '#0369a1' }) +
                KL.svg.arrow(200, 86, 200, 108, '#15803d', 4) +
                '<rect x="14" y="112" width="372" height="68" rx="14" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>' +
                KL.svg.t(200, 143, 'Quang hợp: + CO₂, ánh sáng', 'Photosynthesis: + CO₂, light', { size: 22, weight: 700, fill: '#15803d' }) +
                KL.svg.arrow(200, 184, 200, 206, '#b45309', 4) +
                '<rect x="14" y="210" width="372" height="68" rx="14" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' +
                KL.svg.t(200, 241, 'Tạo chất hữu cơ và O₂', 'Makes organic matter and O₂', { size: 22, weight: 700, fill: '#b45309' }) +
                KL.svg.t(200, 316, 'Nước đi vào quá trình quang hợp', 'Water goes into photosynthesis', { size: 22, weight: 700, fill: '#1e293b' }) +
                '</svg>',
              alt: q('Sơ đồ nối bài Quang hợp: nước từ rễ lên lá kết hợp với CO2 và ánh sáng làm nguyên liệu tạo chất hữu cơ và oxygen.', 'Bridge diagram to Photosynthesis: water moves from roots to leaves as a raw material with CO2 and light to make organic matter and oxygen.')
            },
            prompt: q('Bài Quang hợp: lá dùng nước và carbon dioxide để tạo chất hữu cơ. Ở đó nước đóng vai trò nào?',
              'In the photosynthesis lesson a leaf uses water and carbon dioxide to make organic matter. Which job does water do there?'),
            options: [
              { text: q('Là nguyên liệu của quá trình sống', 'A raw material of a life process'), correct: true,
                feedback: q('Đúng. SGK nêu nước là nguyên liệu của quang hợp ở thực vật.', 'Right. The book names water as a raw material of photosynthesis.') },
              { text: q('Là chất thải của lá thải ra', 'A waste product the leaf gets rid of'),
                feedback: q('Trong quang hợp, nước được lá lấy vào để dùng, không phải thứ lá thải ra.', 'In photosynthesis the leaf takes water in and uses it; it is not what the leaf throws out.') },
              { text: q('Chỉ để làm mát cho lá', 'Only to cool the leaf down'),
                feedback: q('Điều hoà nhiệt độ là một vai trò khác của nước. Câu hỏi này nói về nước bị dùng để tạo chất.', 'Cooling is a different job of water. This question is about water used up to make matter.') }
            ],
            explain: q('Nước vừa là nguyên liệu, vừa là môi trường của nhiều quá trình sống: quang hợp ở cây, tiêu hoá và hấp thụ ở động vật.', 'Water is both a raw material and the setting of many life processes: photosynthesis in plants, digestion and absorption in animals.') },

          { id: 'p-bodywater', type: 'numeric', kind: 'compute',
            prompt: q('Một bạn nặng 40 kg, nước chiếm khoảng 70 % khối lượng cơ thể. Bạn đó có bao nhiêu ki-lô-gam nước?',
              'A student weighs 40 kg and water is about 70 per cent of body mass. How many kilograms of water is that?'),
            answer: 28, tolerance: 1, unit: q('kg', 'kg'),
            wrongFeedback: q('Lấy 70 % của 40 kg, tức 40 nhân với 0,7.', 'Take 70 per cent of 40 kg, that is 40 times 0.7.'),
            commonErrors: [
              { value: 40, feedback: q('40 kg là cả cơ thể, còn nước chỉ chiếm khoảng 70 % thôi.', '40 kg is the whole body; water is only about 70 per cent of it.') },
              { value: 2800, feedback: q('Con nhân 70 với 40 mà quên 70 % tức là 0,7.', 'You multiplied by 70 instead of by 0.7.') },
              { value: 12, feedback: q('Đó là 30 % của 40 kg, tức phần còn lại gần đúng của cơ thể.', 'That is 30 per cent of 40 kg, the non-water part.') }
            ],
            explain: q('40 × 0,7 = 28 kg nước. Vì vậy cơ thể mất vài lít nước là đã ảnh hưởng rõ rệt.', '40 × 0.7 = 28 kg of water, so losing a few litres is already serious.') },

          /* Added 11/12/2026 (Tự soạn theo nội dung bài; words and pictures our own) */
          { id: 'b7-wn-whatif-jellyfish', type: 'mcq', kind: 'what-if',
            figure: { svg: figJellyfish, alt: q('So sánh cùng khối lượng 40 kg giữa người có 70 phần trăm nước và sứa biển có 95 phần trăm nước kèm dấu hỏi số ki-lô-gam nước.', 'Comparison at 40 kg mass between a human at 70% water and a jellyfish at 95% water with a question mark for kilograms of water.') },
            prompt: q('Ở câu tính nước, bạn 40 kg có khoảng 70 % là nước. Nếu thay bằng một con sứa biển 40 kg (khoảng 95 % nước), sứa có bao nhiêu ki-lô-gam nước?', 'In the water problem, a 40 kg student is about 70% water. If replaced by a 40 kg jellyfish (about 95% water), how many kilograms of water does it contain?'),
            options: [
              { text: q('38 kg', '38 kg'), correct: true,
                feedback: q('Đúng. 95 % của 40 kg là 40 × 0,95 = 38 kg nước; cơ thể sứa biển gần như toàn là nước, chỉ còn khoảng 2 kg là chất khác.', 'Right. 95% of 40 kg is 40 × 0.95 = 38 kg of water; a jellyfish is mostly water, with only about 2 kg of other matter.') },
              { text: q('28 kg', '28 kg'),
                feedback: q('28 kg là 70 % của 40 kg (tỉ lệ nước ở người). Con sứa biển có tỉ lệ nước tới 95 % nên cần tính 40 × 0,95 = 38 kg.', '28 kg is 70% of 40 kg (the human figure). A jellyfish is about 95% water, so calculate 40 × 0.95 = 38 kg.') },
              { text: q('2 kg', '2 kg'),
                feedback: q('2 kg là phần không phải nước (5 % của 40 kg). Đề hỏi lượng nước (95 %), tức là 40 − 2 = 38 kg.', '2 kg is the non-water part (5% of 40 kg). The question asks for water (95%), which is 40 − 2 = 38 kg.') }
            ],
            explain: q('Cùng khối lượng 40 kg nhưng tỉ lệ nước ở sứa biển là khoảng 95 %, nên lượng nước là 40 × 0,95 = 38 kg, lớn hơn nhiều so với ở người (28 kg).', 'At the same 40 kg mass, a jellyfish\'s 95% water share equals 40 × 0.95 = 38 kg, much more than a human\'s 28 kg.') },

          { id: 'p-hydro', type: 'mcq', kind: 'predict',
            figure: { svg: figPots,
              alt: q('Hai hộp nước trong suốt có cây cắm xuống. Hộp bên trái cây cao, lá xanh. Hộp bên phải thiếu kali, cây nhỏ hơn hẳn (như hình thuỷ canh trong SGK).',
                'Two clear tanks with a plant in each. The left tank plant is tall with green leaves. The right tank lacks potassium and its plant is much smaller (as in the book, Fig. 29.4).') },
            prompt: q('Chậu B trong thí nghiệm thủy canh không được cung cấp kali. Sau vài tuần, chậu B thế nào?',
              'Tank B in the hydroponic experiment gets no potassium. After a few weeks, how does it look?'),
            options: [
              { text: q('Cây nhỏ, chậm lớn hơn chậu A', 'Smaller, slower than tank A'), correct: true,
                feedback: q('Đúng. Thiếu một chất khoáng thôi cũng làm cây rối loạn, dù nước vẫn đủ.', 'Right. One missing mineral is enough to trouble a plant, even with plenty of water.') },
              { text: q('Lớn nhanh hơn chậu A', 'Grows faster than tank A'),
                feedback: q('Thiếu khoáng thì cây không thể tốt hơn chậu đủ khoáng.', 'Short of a mineral it cannot beat the complete tank.') },
              { text: q('Không đổi vì đã đủ nước', 'No change, it has enough water'),
                feedback: q('Nước chỉ là dung môi và thành phần. Cây cần cả chất khoáng hoà tan trong nước.', 'Water is the solvent and the material. A plant also needs minerals dissolved in it.') }
            ],
            explain: q('Dung dịch thủy canh phải đủ khoáng; thiếu một nguyên tố, cây vẫn héo vàng dù ngập nước.', 'Hydroponic solution must contain minerals; without one element a plant yellows even while soaked.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Hôm nay con để ý bữa ăn và cốc nước của cả nhà. Mỗi lần thấy một nhóm chất, hoặc một chỗ cơ thể đang mất nước, con ghi lại.',
          'Today watch the family meals and the water glasses. Each time you spot a nutrient group, or a place where the body is losing water, write it down.'),
        figure: { svg: figApply,
          alt: q('Trục thời gian với ba nhóm cốc: sáng hai cốc, trưa hai cốc, chiều hai cốc. Mỗi cốc có mực nước xanh.',
            'A timeline with three groups of glasses: two in the morning, two at noon, two in the evening. Each glass holds a blue water level.') },
        questions: [
          { id: 'a-thirst', type: 'mcq', kind: 'real-world',
            prompt: q('Em con mải chơi cả buổi chiều, tối mới chịu uống nước. Cách nào hợp lí nhất?',
              'Your little brother plays all afternoon and only drinks at night. What is the best plan?'),
            options: [
              { text: q('Nhắc em uống vài ngụm suốt buổi chơi', 'A few sips during play each time'), correct: true,
                feedback: q('Đúng. Uống rải ra trong ngày bù dần lượng mất liên tục.', 'Right. Sipping through the day replaces what is lost all the time.') },
              { text: q('Đợi em khát rồi cho uống thật no một lúc', 'Wait until he is thirsty, then a big drink'),
                feedback: q('Khát đến muộn và uống một lúc quá nhiều làm bụng khó chịu.', 'Thirst is late, and one very big drink upsets the stomach.') },
              { text: q('Cho em uống nước ngọt thay nước lọc', 'Give fizzy drink instead of water'),
                feedback: q('Nước ngọt nhiều đường, thừa năng lượng và dễ sâu răng.', 'Fizzy drinks carry lots of sugar, extra energy and tooth decay.') }
            ],
            explain: q('Uống đều trong ngày giúp nước vào bù lượng mất qua thở, mồ hôi và nước tiểu.', 'Drinking through the day replaces what breathing, sweat and urine take out.') },

          { id: 'a-group', type: 'classify', kind: 'explain',
            prompt: q('Mỗi món dưới đây thuộc nhóm chất dinh dưỡng nào?', 'Which nutrient group does each food belong to?'),
            buckets: [
              { id: 'dam', label: q('Chất đạm', 'Protein') },
              { id: 'duong', label: q('Chất bột đường', 'Carbohydrates') },
              { id: 'beo', label: q('Chất béo', 'Fats') },
              { id: 'vitamin', label: q('Vitamin, khoáng', 'Vitamins, minerals') }
            ],
            items: [
              { text: q('Con cá', 'A fish'), bucket: 'dam', feedback: q('Thịt cá giàu đạm, dùng để xây tế bào và cơ.', 'Fish flesh is rich in protein, used to build cells and muscle.') },
              { text: q('Củ khoai lang', 'A sweet potato'), bucket: 'duong', feedback: q('Khoai chứa nhiều tinh bột, tức nhóm chất bột đường.', 'Potato is mostly starch: the carbohydrate group.') },
              { text: q('Thìa dầu ăn', 'A spoon of cooking oil'), bucket: 'beo', feedback: q('Dầu là chất béo, dự trữ năng lượng và hoà tan một số vitamin.', 'Oil is lipid: it stores energy and dissolves some vitamins.') },
              { text: q('Bó rau cải', 'A bunch of greens'), bucket: 'vitamin', feedback: q('Rau xanh thuộc nhóm thức ăn giàu vitamin và chất khoáng.', 'Green vegetables belong to the vitamin and mineral group.') },
              { text: q('Quả cà chua', 'A tomato'), bucket: 'vitamin', feedback: q('Cà chua giàu vitamin và khoáng, ít đạm và béo.', 'Tomatoes give vitamins and minerals, little protein or fat.') },
              { text: q('Miếng thịt nạc', 'A piece of lean meat'), bucket: 'dam', feedback: q('Thịt nạc giàu chất đạm (protein), ít mỡ.', 'Lean meat is rich in protein and low in fat.') }
            ],
            explain: q('Mỗi món thường có vài nhóm, nhưng luôn có một nhóm nổi bật nhất.', 'Foods usually mix groups, but one group dominates.') },

          { id: 'a-breakfast', type: 'mcq', kind: 'what-if',
            prompt: q('Bữa sáng của con chỉ có một ổ bánh mì. Thêm thứ nào hợp lí nhất để bữa ăn đủ nhóm?',
              'Breakfast is one loaf of bread only. What best completes it?'),
            options: [
              { text: q('Thêm hai ổ bánh mì nữa cho thật no', 'Two more loaves to feel full'),
                feedback: q('Chỉ thêm chất bột đường, bữa ăn vẫn thiếu đạm, béo, vitamin và khoáng.', 'That only adds starch; protein, fat, vitamins and minerals are still missing.') },
              { text: q('Một ít trứng và vài lát chuối', 'Some egg and banana slices'), correct: true,
                feedback: q('Đúng. Trứng bù đạm, chuối bù vitamin và khoáng, lòng đỏ trứng có chút chất béo.', 'Right. Egg brings protein, banana vitamins and minerals, and the egg yolk a little fat.') },
              { text: q('Kẹo và một cốc nước ngọt', 'Sweets and a fizzy drink'),
                feedback: q('Kẹo và nước ngọt chỉ thêm đường, thừa năng lượng mà vẫn thiếu chất.', 'Sweets and soda add only sugar: extra energy, still short of nutrients.') }
            ],
            explain: q('Bữa ăn đủ nhóm cần thêm món thuộc nhóm đang thiếu, không phải thêm cùng loại cho no.', 'A balanced meal adds the missing groups, not more of the same to feel full.') },

          /* Added 11/12/2026 (Tự soạn theo nội dung bài; words and pictures our own) */
          { id: 'b7-wn-apply-nodules', type: 'mcq', kind: 'real-world',
            figure: { svg: figNodules, alt: q('Vụ 1 trồng ruộng đậu tương bên trái, nối mũi tên sang vụ 2 trồng ruộng lúa xanh tốt kèm dấu hỏi bên phải.', 'Season 1 soybean field on the left, arrow leading to season 2 thriving rice field with a question mark on the right.') },
            prompt: q('Ruộng trồng đậu tương một vụ, vụ sau trồng lúa thì lúa tốt hơn dù bón ít phân đạm. Vì sao?', 'After a field grows soybeans for one season, the next rice crop grows better even with less nitrogen fertiliser. Why?'),
            options: [
              { text: q('Nốt sần ở rễ đậu có vi khuẩn làm đất thêm đạm', 'Root nodules on soybeans house bacteria that add nitrogen to the soil'), correct: true,
                feedback: q('Đúng. Nốt sần trên rễ cây họ đậu chứa vi khuẩn làm đất thêm đạm, nên vụ lúa kế tiếp có thêm chất khoáng đạm để phát triển tốt.', 'Right. Nodules on legume roots contain bacteria that add nitrogen to the soil, giving the next rice crop more mineral nitrogen to grow well.') },
              { text: q('Rễ đậu hút hết chất độc trong đất trước khi trồng lúa', 'Soybean roots suck all poisons out of the soil before rice is planted'),
                feedback: q('Nguyên nhân chính không phải hút chất độc, mà là nốt sần ở rễ đậu giúp bổ sung thêm chất khoáng đạm vào đất cho vụ sau.', 'The main reason is not removing poisons, but root nodules on soybeans adding nitrogen minerals to the soil for the next crop.') },
              { text: q('Lá đậu rụng xuống tự biến thành phân lân cho lúa', 'Fallen soybean leaves turn directly into phosphorus fertiliser for rice'),
                feedback: q('Đề đang nói tới việc bón ít phân đạm hơn; nguồn đạm tăng thêm trong đất chủ yếu nhờ vi khuẩn trong nốt sần ở rễ cây đậu tương.', 'The question highlights needing less nitrogen fertiliser; the extra soil nitrogen comes mainly from bacteria in soybean root nodules.') }
            ],
            explain: q('Vi khuẩn trong nốt sần rễ cây họ đậu làm tăng lượng đạm cho đất, giúp vụ lúa tiếp theo phát triển tốt dù giảm lượng phân đạm bón thêm.', 'Bacteria in legume root nodules enrich soil nitrogen, helping the next rice crop thrive with less added nitrogen fertiliser.') }
        ],
        mission: q('Trong ba ngày, con đếm số cốc nước mình uống và ghi theo buổi: sáng, trưa, chiều, tối. Ngày nào buổi nào cũng có uống thì đánh dấu một sao. Cùng bố mẹ xem lại bữa ăn xem hôm nào thiếu nhóm chất nào. Chỉ uống nước đun sôi để nguội, không uống nước ở bình lạ hoặc ngoài ao hồ.',
          'For three days count the glasses of water you drink, by morning, noon, afternoon and night, and mark a star on every day with water at every part of the day. With a parent, check which nutrient group was missing from each meal. Drink only boiled, cooled water, never water from an unknown container or from a pond.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'molecule', front: q('Một phân tử nước gồm những gì?', 'What is one water molecule made of?'),
            back: q('Một nguyên tử oxygen và hai nguyên tử hydrogen nối nhau bằng liên kết cộng hoá trị. (Mở rộng, SGK không nêu: góc giữa hai liên kết khoảng 104,5°.)',
              'One oxygen atom and two hydrogen atoms joined by covalent bonds, (Extra, not in the book: about 104.5 degrees between the bonds.)') },
          { id: 'polar', front: q('Vì sao nói nước có tính phân cực?', 'Why do we say water is polar?'),
            back: q('Vì cặp electron chung lệch về phía oxygen: đầu oxygen nhiễm điện âm, hai đầu hydrogen nhiễm điện dương.',
              'The shared electrons sit nearer the oxygen, so the oxygen end is negative and the hydrogen ends positive.') },
          { id: 'solvent', front: q('Tính phân cực đem lại ích lợi gì cho cơ thể?', 'What does polarity do for a living body?'),
            back: q('Các phân tử nước hút nhau và hút nhiều chất khác, nên nước hoà tan và vận chuyển được chất dinh dưỡng, chất thải.',
              'Water molecules attract each other and many other substances, so water dissolves and moves nutrients and waste.') },
          { id: 'roles', front: q('Bốn vai trò chính của nước?', 'The four main jobs of water?'),
            back: q('Là thành phần chủ yếu của tế bào và cơ thể; là dung môi; là môi trường và nguyên liệu cho các quá trình sống; giúp điều hoà nhiệt độ.',
              'Main part of cells and body; a solvent; medium and raw material of life processes; it helps control temperature.') },
          { id: 'percent', front: q('Nước chiếm bao nhiêu phần trăm khối lượng cơ thể người?', 'What share of human body mass is water?'),
            back: q('Khoảng 70 %. Nhiều sinh vật dưới nước còn cao hơn: sứa biển khoảng 95 %.',
              'About 70 per cent. Many water creatures are higher: jellyfish about 95 per cent.') },
          { id: 'groups', front: q('Năm nhóm chất dinh dưỡng chính?', 'The five nutrient groups?'),
            back: q('Chất đạm, chất bột đường, chất béo, vitamin và chất khoáng. Thiếu hoặc thừa đều làm cơ thể sinh trưởng bất thường.',
              'Protein, carbohydrate, lipid, vitamins and minerals. Too little or too much both disturb growth.') },
          { id: 'energy', front: q('Nhóm nào cung cấp năng lượng chủ yếu?', 'Which group is the main energy supply?'),
            back: q('Chất bột đường. Chất béo dự trữ năng lượng, còn vitamin và chất khoáng tham gia cấu tạo enzyme, xương, răng và các hoạt động trao đổi chất.',
              'Carbohydrate. Fat stores energy, while vitamins and minerals help build enzymes, bones and teeth and take part in the chemistry of the body.') },
          { id: 'fat', front: q('Vì sao không nên cắt hết chất béo?', 'Why not cut out all fat?'),
            back: q('Vì chất béo dự trữ năng lượng, chống mất nhiệt và hoà tan một số vitamin. Ăn thừa mới gây béo phì.',
              'Fat stores energy, slows heat loss and dissolves some vitamins. Only eating too much causes obesity.') },
          { id: 'minerals', front: q('Cây lấy chất dinh dưỡng từ đâu?', 'Where does a plant get its nutrients?'),
            back: q('Từ đất: các chất khoáng như N, P, K, S, B, Mo tan trong nước và vào rễ. Thiếu khoáng, cây chậm lớn và lá vàng.',
              'From the soil: minerals such as N, P, K, S, B and Mo dissolve in water and enter the roots. Short of them a plant grows slowly and yellows.') },
          { id: 'nodules', front: q('Nốt sần ở rễ cây họ Đậu có gì hay?', 'What is special about bean root nodules?'),
            back: q('Trong nốt sần có vi khuẩn biến đổi đạm trong không khí thành chất cây hút được, nên đất giàu đạm hơn.',
              'Their bacteria turn airborne nitrogen into a form roots can absorb, so the soil gains nitrogen.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("b7-water-nutrients", {
 "figures": {
  "p-sweat": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"108\" cy=\"76\" r=\"30\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2.5\"/><rect x=\"74\" y=\"110\" width=\"68\" height=\"72\" rx=\"16\" fill=\"#3b82f6\"/><circle cx=\"152\" cy=\"60\" r=\"5\" fill=\"#38bdf8\"/><circle cx=\"162\" cy=\"78\" r=\"5\" fill=\"#38bdf8\"/><line x1=\"168\" y1=\"66\" x2=\"212\" y2=\"48\" stroke=\"#0284c7\" stroke-width=\"3\"/><polygon points=\"220,45 213,52 210,45\" fill=\"#0284c7\"/><line x1=\"172\" y1=\"86\" x2=\"218\" y2=\"86\" stroke=\"#0284c7\" stroke-width=\"3\"/><polygon points=\"226,86 218,90 218,82\" fill=\"#0284c7\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"296\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">Mồ hôi</text><text class=\"en\" x=\"296\" y=\"68\" text-anchor=\"middle\" font-size=\"16\" fill=\"#0369a1\">Sweat</text></g><circle cx=\"296\" cy=\"112\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"296\" y=\"120\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"296\" y=\"176\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#c2410c\">Mất nước?</text><text class=\"en\" x=\"296\" y=\"196\" text-anchor=\"middle\" font-size=\"16\" fill=\"#c2410c\">Water loss?</text></g></svg>",
   "alt": {
    "vi": "Bạn học sinh sau giờ thể dục có giọt mồ hôi bốc hơi ra ngoài kèm dấu hỏi.",
    "en": "Student after PE with sweat drops evaporating outward and a question mark."
   }
  },
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"18\" width=\"372\" height=\"74\" rx=\"12\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#9a3412\">Không khát = không mất nước?</text><text class=\"en\" x=\"200\" y=\"72\" text-anchor=\"middle\" font-size=\"16\" fill=\"#9a3412\">No thirst = no water loss?</text></g><rect x=\"22\" y=\"112\" width=\"166\" height=\"86\" rx=\"12\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"105\" y=\"150\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">Hơi thở</text><text class=\"en\" x=\"105\" y=\"174\" text-anchor=\"middle\" font-size=\"16\" fill=\"#0369a1\">Breath</text></g><rect x=\"212\" y=\"112\" width=\"166\" height=\"86\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"295\" y=\"150\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">Mồ hôi</text><text class=\"en\" x=\"295\" y=\"174\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e40af\">Sweat</text></g></svg>",
   "alt": {
    "vi": "Bảng lời Ngân hỏi không khát có mất nước không, bên cạnh thẻ hơi thở và mồ hôi.",
    "en": "Board with Ngan asking if no thirst means no water loss beside breath and sweat cards."
   }
  },
  "a-thirst": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"22\" y=\"64\" width=\"42\" height=\"56\" rx=\"6\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><line x1=\"18\" y1=\"60\" x2=\"68\" y2=\"124\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><rect x=\"100\" y=\"64\" width=\"42\" height=\"56\" rx=\"6\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><line x1=\"96\" y1=\"60\" x2=\"146\" y2=\"124\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><rect x=\"178\" y=\"64\" width=\"42\" height=\"56\" rx=\"6\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><line x1=\"174\" y1=\"60\" x2=\"224\" y2=\"124\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><rect x=\"276\" y=\"34\" width=\"64\" height=\"104\" rx=\"12\" fill=\"#38bdf8\" stroke=\"#0369a1\" stroke-width=\"2.5\"/><text x=\"366\" y=\"92\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#dc2626\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"128\" y=\"176\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">Sáng – Trưa – Chiều</text><text class=\"en\" x=\"128\" y=\"198\" text-anchor=\"middle\" font-size=\"16\" fill=\"#dc2626\">Daytime skipped</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"322\" y=\"176\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">Tối uống bù</text><text class=\"en\" x=\"322\" y=\"198\" text-anchor=\"middle\" font-size=\"16\" fill=\"#0369a1\">Night</text></g></svg>",
   "alt": {
    "vi": "Sáng, trưa, chiều đều gạch chéo cốc nước, đến tối mới uống bình lớn kèm dấu hỏi.",
    "en": "Morning, noon, and afternoon cups crossed out, followed by a huge bottle at night with ?."
   }
  },
  "a-breakfast": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"18\" width=\"360\" height=\"184\" rx=\"16\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"2.5\"/><ellipse cx=\"122\" cy=\"84\" rx=\"54\" ry=\"26\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"122\" y=\"152\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#92400e\">Chỉ có bánh mì</text><text class=\"en\" x=\"122\" y=\"174\" text-anchor=\"middle\" font-size=\"16\" fill=\"#92400e\">Bread only</text></g><rect x=\"230\" y=\"28\" width=\"132\" height=\"36\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><rect x=\"230\" y=\"72\" width=\"132\" height=\"36\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><rect x=\"230\" y=\"116\" width=\"132\" height=\"36\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"296\" y=\"54\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><text x=\"296\" y=\"98\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><text x=\"296\" y=\"142\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"296\" y=\"176\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#c2410c\">Thiếu chất?</text><text class=\"en\" x=\"296\" y=\"196\" text-anchor=\"middle\" font-size=\"16\" fill=\"#c2410c\">Missing food?</text></g></svg>",
   "alt": {
    "vi": "Khay ăn sáng chỉ có một ổ bánh mì ở giữa và 3 ô trống gắn dấu hỏi xung quanh.",
    "en": "Breakfast tray with only a bread loaf in the middle and three empty question-mark slots."
   }
  }
 },
 "cards": {
  "roles": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M200,66 Q230,112 200,144 Q170,112 200,66 Z\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><line x1=\"174\" y1=\"88\" x2=\"133\" y2=\"61.3\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><polygon points=\"128,58 134.5,59 131.6,63.5\" fill=\"#0284c7\"/><line x1=\"226\" y1=\"88\" x2=\"267\" y2=\"61.3\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><polygon points=\"272,58 268.4,63.5 265.5,59\" fill=\"#0284c7\"/><line x1=\"174\" y1=\"126\" x2=\"132.9\" y2=\"154.6\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><polygon points=\"128,158 131.4,152.4 134.5,156.8\" fill=\"#0284c7\"/><line x1=\"226\" y1=\"126\" x2=\"267.1\" y2=\"154.6\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><polygon points=\"272,158 265.5,156.8 268.6,152.4\" fill=\"#0284c7\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"76\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Hoà tan chất</text><text class=\"en\" x=\"76\" y=\"65\" text-anchor=\"middle\" font-size=\"14\" fill=\"#0369a1\">Dissolves</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"322\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Vận chuyển</text><text class=\"en\" x=\"322\" y=\"65\" text-anchor=\"middle\" font-size=\"14\" fill=\"#0369a1\">Transports</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"78\" y=\"178\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Điều hoà nhiệt</text><text class=\"en\" x=\"78\" y=\"197\" text-anchor=\"middle\" font-size=\"14\" fill=\"#0369a1\">Cools body</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"322\" y=\"178\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Môi trường</text><text class=\"en\" x=\"322\" y=\"197\" text-anchor=\"middle\" font-size=\"14\" fill=\"#0369a1\">Medium</text></g></svg>",
   "alt": {
    "vi": "Giọt nước lớn ở giữa nối 4 vai trò: hoà tan, vận chuyển, điều hoà nhiệt, môi trường.",
    "en": "Central water drop linked to four roles: dissolving, transport, temperature control, reaction medium."
   }
  },
  "percent": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"136\" y=\"34\" width=\"76\" height=\"156\" rx=\"22\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2.5\"/><rect x=\"136\" y=\"80\" width=\"76\" height=\"110\" rx=\"14\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"174\" y=\"146\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ffffff\">70%</text><text x=\"174\" y=\"64\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#475569\">30%</text><g class=\"bi-svg\"><text class=\"vi\" x=\"304\" y=\"134\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#0369a1\">Khoảng 70% nước</text><text class=\"en\" x=\"304\" y=\"155\" text-anchor=\"middle\" font-size=\"16\" fill=\"#0369a1\">About 70% water</text></g></svg>",
   "alt": {
    "vi": "Hình cơ thể người tô xanh dương phần nước chiếm khoảng 70%, phần còn lại 30%.",
    "en": "Human body silhouette shaded 70% blue for water and 30% light grey."
   }
  },
  "groups": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"24\" width=\"174\" height=\"80\" rx=\"12\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><rect x=\"208\" y=\"24\" width=\"174\" height=\"80\" rx=\"12\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><rect x=\"18\" y=\"116\" width=\"174\" height=\"80\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><rect x=\"208\" y=\"116\" width=\"174\" height=\"80\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"105\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">Chất bột đường</text><text class=\"en\" x=\"105\" y=\"77\" text-anchor=\"middle\" font-size=\"14\" fill=\"#92400e\">Carbohydrates</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"295\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#991b1b\">Chất đạm</text><text class=\"en\" x=\"295\" y=\"77\" text-anchor=\"middle\" font-size=\"14\" fill=\"#991b1b\">Proteins</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"105\" y=\"150\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">Chất béo</text><text class=\"en\" x=\"105\" y=\"169\" text-anchor=\"middle\" font-size=\"14\" fill=\"#9a3412\">Fats &amp; lipids</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"295\" y=\"150\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Vitamin &amp; khoáng</text><text class=\"en\" x=\"295\" y=\"169\" text-anchor=\"middle\" font-size=\"14\" fill=\"#166534\">Vitamins &amp; minerals</text></g></svg>",
   "alt": {
    "vi": "Đĩa thức ăn cân đối chia 4 phần: bột đường, đạm, béo và vitamin chất khoáng.",
    "en": "Balanced food plate divided into four groups: carbs, protein, fats, vitamins and minerals."
   }
  },
  "fat": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M72,56 Q100,104 72,134 Q44,104 72,56 Z\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><ellipse cx=\"72\" cy=\"168\" rx=\"22\" ry=\"16\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"2\"/><circle cx=\"72\" cy=\"168\" r=\"8\" fill=\"#92400e\"/><rect x=\"142\" y=\"26\" width=\"238\" height=\"48\" rx=\"10\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2\"/><rect x=\"142\" y=\"86\" width=\"238\" height=\"48\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><rect x=\"142\" y=\"146\" width=\"238\" height=\"48\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"261\" y=\"48\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#854d0e\">Dự trữ năng lượng</text><text class=\"en\" x=\"261\" y=\"67\" text-anchor=\"middle\" font-size=\"14\" fill=\"#854d0e\">Stores energy</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"261\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Cấu tạo tế bào</text><text class=\"en\" x=\"261\" y=\"127\" text-anchor=\"middle\" font-size=\"14\" fill=\"#166534\">Builds cells</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"261\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Hấp thu vitamin A, D, E, K</text><text class=\"en\" x=\"261\" y=\"187\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Absorbs vit. A, D, E, K</text></g></svg>",
   "alt": {
    "vi": "Dầu thực vật và quả bơ kèm 3 vai trò năng lượng, cấu tạo, hấp thu vitamin.",
    "en": "Vegetable oil drop and avocado with three roles: energy storage, cell structure, vitamin uptake."
   }
  }
 },
 "games": [
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-meal-balance-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp mỗi thực phẩm quen thuộc vào đúng vai trò chính của nhóm chất dinh dưỡng trong cơ thể.",
     "en": "Sort each everyday food under the main role of its nutrient group in the body."
    },
    "explain": {
     "vi": "Một bữa ăn đủ chất cần phối hợp chất bột đường (năng lượng), chất đạm (xây dựng cơ thể), chất béo và vitamin – khoáng chất (bảo vệ cơ thể).",
     "en": "A balanced meal combines carbohydrates (energy), proteins (body building), fats, and vitamins and minerals (protection)."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Nguồn năng lượng chính",
       "en": "Main energy source"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Xây dựng cơ bắp",
       "en": "Muscle building"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Tăng sức đề kháng",
       "en": "Immunity support"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Cơm trắng và khoai lang",
       "en": "White rice and sweet potatoes"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><path d=\"M26,74 Q58,116 90,74 Z\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"2.2\"/><path d=\"M30,74 Q58,42 86,74 Z\" fill=\"#f1f5f9\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><circle cx=\"48\" cy=\"64\" r=\"2\" fill=\"#cbd5e1\"/><circle cx=\"62\" cy=\"58\" r=\"2\" fill=\"#cbd5e1\"/><circle cx=\"70\" cy=\"67\" r=\"2\" fill=\"#cbd5e1\"/><line x1=\"46\" y1=\"96\" x2=\"70\" y2=\"96\" stroke=\"#334155\" stroke-width=\"2.5\"/><path d=\"M112,84 C122,52 158,44 176,66 C168,94 134,102 112,84 Z\" fill=\"#c2410c\" stroke=\"#7c2d12\" stroke-width=\"2\"/><ellipse cx=\"144\" cy=\"74\" rx=\"14\" ry=\"10\" fill=\"#fde047\" stroke=\"#d97706\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"118\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">Cơm, khoai</text><text class=\"en\" x=\"100\" y=\"133\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Rice, yam</text></g></svg>",
      "alt": {
       "vi": "Bát cơm trắng và củ khoai lang vàng.",
       "en": "Bowl of white rice and a sweet potato."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Cơm và khoai giàu chất bột đường, là nguồn cung cấp năng lượng chính cho cơ thể hoạt động.",
       "en": "Rice and sweet potatoes are rich in carbohydrates, the body's main energy source."
      }
     },
     {
      "text": {
       "vi": "Cá, trứng và đậu phụ",
       "en": "Fish, eggs, and tofu"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><path d=\"M20,66 Q48,40 82,66 Q48,92 20,66 Z\" fill=\"#93c5fd\" stroke=\"#1e40af\" stroke-width=\"2\"/><polygon points=\"80,66 96,52 96,80\" fill=\"#60a5fa\" stroke=\"#1e40af\" stroke-width=\"2\"/><circle cx=\"34\" cy=\"62\" r=\"3\" fill=\"#1e293b\"/><path d=\"M48,56 Q52,66 48,76\" fill=\"none\" stroke=\"#1e40af\" stroke-width=\"1.5\"/><ellipse cx=\"122\" cy=\"68\" rx=\"14\" ry=\"18\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"148\" y=\"54\" width=\"32\" height=\"28\" rx=\"4\" fill=\"#fffbeb\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"156\" y1=\"68\" x2=\"172\" y2=\"68\" stroke=\"#fcd34d\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"118\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">Cá, trứng, đậu</text><text class=\"en\" x=\"100\" y=\"133\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Fish, egg, tofu</text></g></svg>",
      "alt": {
       "vi": "Miếng cá, quả trứng và bìa đậu phụ.",
       "en": "Fish fillet, an egg, and a tofu block."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Cá, trứng và đậu phụ giàu chất đạm, giúp xây dựng và sửa chữa tế bào, cơ bắp.",
       "en": "Fish, eggs, and tofu are rich in protein, which builds and repairs body tissues."
      }
     },
     {
      "text": {
       "vi": "Rau cải xanh và cam",
       "en": "Green cabbage and oranges"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><path d=\"M44,90 Q36,68 46,42 Q60,30 74,42 Q84,68 74,90 Z\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\"/><path d=\"M52,90 Q59,66 59,42\" fill=\"none\" stroke=\"#dcfce7\" stroke-width=\"3\"/><path d=\"M66,90 Q59,66 59,46\" fill=\"none\" stroke=\"#dcfce7\" stroke-width=\"2\"/><circle cx=\"136\" cy=\"68\" r=\"24\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"2\"/><path d=\"M136,44 Q146,32 154,38 Q148,46 136,44 Z\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><circle cx=\"128\" cy=\"62\" r=\"2\" fill=\"#fed7aa\"/><circle cx=\"144\" cy=\"74\" r=\"2\" fill=\"#fed7aa\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"118\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">Rau cải, cam</text><text class=\"en\" x=\"100\" y=\"133\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Greens, orange</text></g></svg>",
      "alt": {
       "vi": "Bó rau cải xanh và quả cam tươi.",
       "en": "Bunch of green leafy greens and a fresh orange."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Rau xanh và trái cây giàu vitamin và chất khoáng, giúp điều hoà hoạt động và tăng sức đề kháng.",
       "en": "Vegetables and fruit supply vitamins and minerals that support immunity and regulation."
      }
     },
     {
      "text": {
       "vi": "Bánh mì và ngô luộc",
       "en": "Bread and boiled corn"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><path d=\"M22,78 C22,50 94,50 94,78 C94,90 22,90 22,78 Z\" fill=\"#f59e0b\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"40\" y1=\"58\" x2=\"48\" y2=\"70\" stroke=\"#fef3c7\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"58\" y1=\"56\" x2=\"66\" y2=\"68\" stroke=\"#fef3c7\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"74\" y1=\"58\" x2=\"80\" y2=\"70\" stroke=\"#fef3c7\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><ellipse cx=\"144\" cy=\"64\" rx=\"16\" ry=\"26\" fill=\"#fde047\" stroke=\"#ca8a04\" stroke-width=\"2\"/><path d=\"M128,74 Q124,94 144,94 Q164,94 160,74 Q152,86 144,88 Q136,86 128,74 Z\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><line x1=\"136\" y1=\"48\" x2=\"152\" y2=\"48\" stroke=\"#ca8a04\" stroke-width=\"1\"/><line x1=\"132\" y1=\"60\" x2=\"156\" y2=\"60\" stroke=\"#ca8a04\" stroke-width=\"1\"/><line x1=\"132\" y1=\"72\" x2=\"156\" y2=\"72\" stroke=\"#ca8a04\" stroke-width=\"1\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"118\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">Bánh mì, ngô</text><text class=\"en\" x=\"100\" y=\"133\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Bread, corn</text></g></svg>",
      "alt": {
       "vi": "Ổ bánh mì vàng và bắp ngô ngọt.",
       "en": "Golden bread loaf and an ear of yellow corn."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Bánh mì và ngô chứa nhiều tinh bột (chất bột đường), cung cấp năng lượng nhanh.",
       "en": "Bread and corn are rich in starch (carbohydrates), providing primary energy."
      }
     },
     {
      "text": {
       "vi": "Thịt nạc và sữa tươi",
       "en": "Lean meat and fresh milk"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><path d=\"M24,66 C24,46 66,42 86,58 C96,68 88,88 64,90 C38,92 24,82 24,66 Z\" fill=\"#f87171\" stroke=\"#991b1b\" stroke-width=\"2\"/><circle cx=\"48\" cy=\"68\" r=\"7\" fill=\"#fef2f2\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><polygon points=\"124,42 164,42 158,92 130,92\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"126,54 162,54 157,90 131,90\" fill=\"#e0f2fe\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"118\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">Thịt, sữa</text><text class=\"en\" x=\"100\" y=\"133\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Meat, milk</text></g></svg>",
      "alt": {
       "vi": "Miếng thịt nạc hồng và ly sữa tươi trắng.",
       "en": "Lean meat cut and a glass of fresh milk."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Thịt nạc và sữa giàu chất đạm (protein), cần cho sự lớn lên của cơ thể tuổi dậy thì.",
       "en": "Lean meat and milk are high in protein, essential for adolescent growth."
      }
     },
     {
      "text": {
       "vi": "Cà rốt và quả ổi",
       "en": "Carrots and guava fruit"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><polygon points=\"34,54 78,44 68,94\" fill=\"#f97316\" stroke=\"#c2410c\" stroke-width=\"2\"/><path d=\"M56,48 L48,30 M56,48 L58,28 M56,48 L68,32\" stroke=\"#16a34a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"48\" y1=\"62\" x2=\"62\" y2=\"59\" stroke=\"#fed7aa\" stroke-width=\"1.5\"/><line x1=\"56\" y1=\"74\" x2=\"67\" y2=\"71\" stroke=\"#fed7aa\" stroke-width=\"1.5\"/><circle cx=\"136\" cy=\"68\" r=\"23\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"2\"/><path d=\"M136,45 Q148,34 156,40 Q146,48 136,45 Z\" fill=\"#16a34a\" stroke=\"#15803d\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"118\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">Cà rốt, ổi</text><text class=\"en\" x=\"100\" y=\"133\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Carrot, guava</text></g></svg>",
      "alt": {
       "vi": "Củ cà rốt cam và quả ổi xanh.",
       "en": "Orange carrot and a green guava."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Cà rốt giàu tiền vitamin A và ổi giàu vitamin C, giúp bảo vệ mắt và tăng sức đề kháng.",
       "en": "Carrots provide vitamin A and guava provides vitamin C to protect eyes and immunity."
      }
     }
    ]
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "what-if",
  "prompt": {
   "vi": "Trong ngày hè nóng bức, một bạn chỉ uống nước ngọt có ga thay cho nước lọc và đợi đến lúc thật khát mới uống. Thói quen này có hai điểm chưa hợp lí nào?",
   "en": "On a hot summer day, a student drinks only fizzy soda instead of plain water and waits until feeling very thirsty. What two things are unhealthy about this habit?"
  },
  "points": [
   {
    "vi": "Đợi thật khát mới uống nghĩa là cơ thể đã bắt đầu thiếu nước; nên uống rải đều trong ngày.",
    "en": "Waiting until very thirsty means the body is already dehydrated; drink regularly all day."
   },
   {
    "vi": "Nước ngọt có ga chứa nhiều đường, không thay thế tốt cho nước lọc và dễ gây thừa cân.",
    "en": "Fizzy soda is high in sugar, cannot replace plain water well, and risks weight gain."
   }
  ],
  "model": {
   "vi": "Thứ nhất, khi thấy thật khát thì cơ thể đã thiếu nước rồi, nên cần uống từng ngụm đều đặn cả ngày. Thứ hai, nước ngọt có ga chứa nhiều đường, uống thay nước lọc không tốt cho sức khoẻ và dễ gây béo phì, sâu răng.",
   "en": "First, feeling very thirsty means the body is already short of water, so we should sip water steadily all day. Second, soda contains lots of sugar, making it a poor replacement for plain water and raising obesity and tooth-decay risks."
  },
  "explain": {
   "vi": "Cơ thể mất nước liên tục qua hơi thở, mồ hôi và nước tiểu nên cần bổ sung nước lọc đều đặn.",
   "en": "The body loses water steadily via breath, sweat, and urine, so plain water must be replenished regularly."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"88\" cy=\"60\" r=\"22\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"64\" y=\"86\" width=\"48\" height=\"70\" rx=\"12\" fill=\"#3b82f6\"/><rect x=\"172\" y=\"64\" width=\"38\" height=\"84\" rx=\"8\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"191\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">Nước ngọt</text><text class=\"en\" x=\"191\" y=\"202\" text-anchor=\"middle\" font-size=\"16\" fill=\"#dc2626\">Soda</text></g><rect x=\"296\" y=\"86\" width=\"46\" height=\"62\" rx=\"6\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"319\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">Nước lọc</text><text class=\"en\" x=\"319\" y=\"202\" text-anchor=\"middle\" font-size=\"16\" fill=\"#0369a1\">Plain water</text></g></svg>",
   "alt": {
    "vi": "Bạn nhỏ mồ hôi nhễ nhại cầm chai nước ngọt có ga, đẩy ly nước lọc sang một bên.",
    "en": "Sweaty child holding a fizzy soda bottle while pushing a glass of plain water aside."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b7-water-nutrients", [
 {
  "q": "p-sweat",
  "img": "sweaty-student-after-pe",
  "h": 225,
  "alt": {
   "vi": "Một bạn học sinh mặc áo thể dục hơi ướt mồ hôi đứng nghỉ bên đường chạy sân trường sau giờ thể dục.",
   "en": "A Vietnamese middle school student in a damp white gym shirt resting beside a sunny schoolyard track with sweat on the face."
  }
 },
 {
  "q": "p-error",
  "img": "student-studying-water-bottle",
  "h": 225,
  "alt": {
   "vi": "Một bạn nữ ngồi học bài yên tĩnh bên bàn gỗ, cạnh cuốn vở mở là một bình nước cá nhân màu xanh.",
   "en": "A Vietnamese middle school girl sitting calmly at a wooden study desk with an open notebook and a blue water bottle nearby."
  }
 },
 {
  "q": "p-lowfat",
  "img": "rice-and-boiled-greens",
  "h": 225,
  "alt": {
   "vi": "Một bữa ăn đơn giản trên bàn gỗ gồm một bát cơm trắng và một đĩa rau xanh luộc.",
   "en": "A simple meal on a wooden table with one white bowl of steamed rice and one plate of plain boiled green vegetables."
  }
 },
 {
  "q": "p-bodywater",
  "img": "smiling-teen-glass-water",
  "h": 225,
  "alt": {
   "vi": "Một bạn học sinh Việt Nam khoẻ mạnh mỉm cười cầm cốc nước lọc trong suốt giữa sân trường nắng sáng.",
   "en": "A healthy smiling Vietnamese teenager holding a clear glass of drinking water in a sunlit school courtyard."
  }
 },
 {
  "q": "a-thirst",
  "img": "child-playing-shuttlecock-afternoon",
  "h": 225,
  "alt": {
   "vi": "Một em nhỏ Việt Nam vui vẻ mải mê chơi đá cầu ngoài sân xóm trong buổi chiều nắng ấm.",
   "en": "A cheerful young Vietnamese child absorbed in playing shuttlecock kicking on a sunny courtyard in late afternoon."
  }
 },
 {
  "q": "a-breakfast",
  "img": "plain-baguette-breakfast",
  "h": 225,
  "alt": {
   "vi": "Một ổ bánh mì vàng giòn đặt riêng lẻ trên chiếc đĩa sứ trắng trên bàn ăn sáng đầy nắng.",
   "en": "One single crispy golden Vietnamese baguette resting alone on a white ceramic plate on a wooden breakfast table."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
