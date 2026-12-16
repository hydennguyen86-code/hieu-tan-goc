/* [Opus] c8-reactions - Physical changes and chemical reactions (Science 8, Chapter I).
 * All words, questions and pictures are original (no textbook text or figures).
 * Ball models reuse the drawing kit of the widget (KL.widgets['c8-reactions/change-lab'].model.draw):
 * every atom is a <circle class="atom atom-X">, so tests can count the atoms of each element in each figure.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var D = KL.widgets['c8-reactions/change-lab'].model.draw;
  var mol = D.mol, ball = D.ball, arrow = D.arrow, icon = D.icon, glass = D.glass, flame = D.flame;
  var INK = '#1e293b', MUTED = '#64748b', TEAL = '#0f766e', GREEN = '#15803d', RED = '#dc2626', ORANGE = '#c2410c', BLUE = '#2563eb', PURPLE = '#7c3aed';

  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size) { return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK }); }
  function box(x, y, w, h, stroke, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  /* a red zigzag = a broken bond */
  function crack(x, y) {
    return '<path d="M' + (x - 4) + ',' + (y - 14) + ' L' + (x + 4) + ',' + (y - 5) + ' L' + (x - 4) + ',' + (y + 4) + ' L' + (x + 4) + ',' + (y + 13) + '" fill="none" stroke="' + RED + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function cloudyGlass(cx) {
    var s = glass(cx, 50, 170, 80, '#cbd5e1');
    [[-18, 96], [6, 104], [20, 120], [-8, 126], [12, 140], [-22, 142], [2, 150], [-14, 112], [24, 98], [-4, 90], [14, 88], [-26, 124], [26, 146], [-10, 156], [8, 122]].forEach(function (p) {
      s += '<circle cx="' + (cx + p[0]) + '" cy="' + p[1] + '" r="3.5" fill="#fff"/>';
    });
    return s + '<path d="M' + (cx - 26) + ',164 Q' + cx + ',156 ' + (cx + 26) + ',164 Z" fill="#fff" stroke="#94a3b8" stroke-width="1.5"/>';
  }
  function candle(cx, base) {
    return '<rect x="' + (cx - 16) + '" y="' + (base - 70) + '" width="32" height="70" rx="4" fill="#fef3c7" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M' + cx + ',' + (base - 70) + ' L' + cx + ',' + (base - 78) + '" stroke="' + INK + '" stroke-width="2.5"/>' + flame(cx, base - 74, 44);
  }
  function campfire(cx, base) {
    return '<path d="M' + (cx - 46) + ',' + base + ' L' + (cx + 40) + ',' + (base - 22) + ' M' + (cx + 46) + ',' + base + ' L' + (cx - 40) + ',' + (base - 22) + '" stroke="#92400e" stroke-width="14" stroke-linecap="round"/>' +
      flame(cx - 18, base - 14, 46) + flame(cx + 18, base - 14, 40) + flame(cx, base - 12, 64);
  }
  function rays(cx, cy, r1, r2) {
    var s = '';
    [30, 60, 90, 120, 150].forEach(function (d) {
      var a = D.polar(cx, cy, r1, d), b = D.polar(cx, cy, r2, d);
      s += '<path d="M' + a.x.toFixed(1) + ',' + a.y.toFixed(1) + ' L' + b.x.toFixed(1) + ',' + b.y.toFixed(1) + '" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>';
    });
    return s;
  }
  function heatOut(cx, cy) {
    return arrow(cx - 30, cy, cx - 70, cy - 20, RED, 4) + arrow(cx + 30, cy, cx + 70, cy - 20, RED, 4) + arrow(cx, cy - 48, cx, cy - 82, RED, 4);
  }
  function kiln(cx, base) {
    var s = '<path d="M' + (cx - 70) + ',' + base + ' L' + (cx - 54) + ',' + (base - 120) + ' L' + (cx + 54) + ',' + (base - 120) + ' L' + (cx + 70) + ',' + base + ' Z" fill="#fed7aa" stroke="#9a3412" stroke-width="3"/>';
    [[-30, -96], [0, -100], [28, -94], [-16, -74], [14, -76], [-34, -54], [34, -56]].forEach(function (p) {
      s += '<rect x="' + (cx + p[0] - 11) + '" y="' + (base + p[1] - 9) + '" width="22" height="18" rx="5" fill="#e2e8f0" stroke="' + MUTED + '" stroke-width="2"/>';
    });
    s += '<rect x="' + (cx - 30) + '" y="' + (base - 38) + '" width="60" height="38" rx="6" fill="#7c2d12"/>' + flame(cx - 12, base - 4, 26) + flame(cx + 12, base - 4, 30);
    return s;
  }
  function heatIn(cx, base) {
    return arrow(cx - 120, base - 60, cx - 78, base - 60, RED, 4) + arrow(cx + 120, base - 60, cx + 78, base - 60, RED, 4) + arrow(cx, base + 34, cx, base + 6, RED, 4);
  }

  /* ---------------- hook ---------------- */
  var picHook = pic(
    icon('sugar-dissolve', 4, 14, 0.48) + icon('sugar-caramel', 200, 14, 0.48) +
    '<line x1="200" y1="16" x2="200" y2="196" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="6 6"/>' +
    lab(100, 150, 'Đường + nước', 'Sugar + water', INK, 19) +
    lab(300, 150, 'Đường + chảo nóng', 'Sugar + hot pan', INK, 19) +
    T(100, 196, '?', '?', { size: 28, weight: 800, fill: PURPLE }) + T(300, 196, '?', '?', { size: 28, weight: 800, fill: PURPLE }), 212);

  /* ---------------- why: chain 1 (physical or chemical?) ---------------- */
  var picIce = pic(
    icon('ice-melt', 80, 0, 0.6) +
    mol('H2O', 60, 150) + mol('H2O', 140, 150) + mol('H2O', 60, 200) + mol('H2O', 140, 200) +
    mol('H2O', 246, 148) + mol('H2O', 338, 142) + mol('H2O', 282, 204) + mol('H2O', 364, 200) +
    '<line x1="200" y1="128" x2="200" y2="224" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 5"/>' +
    lab(200, 252, 'Hai bên đều là phân tử H₂O', 'Both sides: H₂O molecules', TEAL, 18), 280);

  var picSalt = pic(
    icon('salt-dissolve', 0, 4, 0.62) + arrow(248, 66, 272, 66) +
    '<ellipse cx="324" cy="96" rx="50" ry="14" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
    D.grains([[306, 92, 0], [318, 96, 20], [332, 90, 40], [342, 97, 10], [314, 100, 30], [328, 101, 0]]) +
    D.steam(310, 70) + D.steam(338, 70) +
    lab(124, 162, 'hoà tan: nước mặn', 'dissolved: salty water', INK, 18) +
    lab(312, 162, 'phơi khô: còn muối', 'dried: salt is left', INK, 18) +
    lab(200, 206, 'Muối vẫn là muối', 'Salt is still salt', TEAL, 19), 232);

  var picPaper = pic(
    icon('cut-paper', 0, 6, 0.5) + icon('burn-paper', 0, 118, 0.5) +
    '<line x1="14" y1="116" x2="386" y2="116" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 5"/>' +
    lab(300, 46, 'Cắt: vẫn là giấy', 'Cut: still paper', INK, 18) + lab(300, 88, 'vật lí', 'physical', TEAL, 18) +
    lab(300, 160, 'Đốt: tro và khói', 'Burnt: ash and smoke', INK, 18) + lab(300, 202, 'hoá học', 'chemical', ORANGE, 18), 232);

  var picNail = pic(
    icon('iron-rust', 50, 0, 0.75) +
    lab(116, 176, 'sắt: xám, cứng', 'iron: grey, hard', INK, 18) +
    lab(296, 176, 'gỉ: nâu, xốp', 'rust: brown, crumbly', ORANGE, 18) +
    lab(200, 222, 'Gỉ sắt là chất mới', 'Rust is a new substance', ORANGE, 19), 248);

  var picTwoCols = pic(
    box(8, 8, 188, 336, TEAL) + box(204, 8, 188, 336, ORANGE) +
    lab(102, 34, 'Biến đổi vật lí', 'Physical change', TEAL, 18) + lab(298, 34, 'Biến đổi hoá học', 'Chemical change', ORANGE, 18) +
    icon('ice-melt', 22, 58, 0.4) + icon('cut-paper', 22, 136, 0.4) + icon('salt-dissolve', 22, 214, 0.4) +
    icon('burn-paper', 218, 58, 0.4) + icon('iron-rust', 218, 136, 0.4) + icon('egg-cook', 218, 214, 0.4) +
    lab(102, 314, 'chất giữ nguyên', 'same substance', TEAL, 18) + lab(298, 314, 'có chất mới', 'new substance', ORANGE, 18), 352);

  /* ---------------- why: chain 2 (inside a reaction): 2 H2 + O2 -> 2 H2O, 4 H and 2 O on each side ---------------- */
  var picReact = pic(
    box(14, 30, 196, 112, '#cbd5e1') + box(252, 30, 134, 112, '#cbd5e1') +
    mol('H2', 70, 86) + mol('H2', 154, 86) + T(231, 96, '+', '+', { size: 30, weight: 800, fill: MUTED }) + mol('O2', 319, 86) +
    lab(112, 170, '2 phân tử H₂', '2 H₂ molecules', INK, 18) + lab(319, 170, '1 phân tử O₂', '1 O₂ molecule', INK, 18) +
    lab(200, 222, 'Chất phản ứng', 'Reactants', TEAL, 20), 250);

  var picBreak = pic(
    ball(54, 66, 'H') + ball(104, 66, 'H') + crack(79, 66) +
    ball(54, 130, 'H') + ball(104, 130, 'H') + crack(79, 130) +
    ball(250, 98, 'O') + ball(330, 98, 'O') + crack(290, 98) +
    lab(79, 176, '4 nguyên tử H', '4 H atoms', INK, 18) + lab(290, 176, '2 nguyên tử O', '2 O atoms', INK, 18) +
    lab(200, 224, 'Liên kết cũ bị phá vỡ', 'The old bonds break', RED, 20), 252);

  var picJoin = pic(
    box(40, 30, 140, 112, '#86efac') + box(220, 30, 140, 112, '#86efac') +
    mol('H2O', 110, 92) + mol('H2O', 290, 92) +
    lab(200, 170, '2 phân tử H₂O', '2 H₂O molecules', INK, 18) +
    lab(200, 222, 'Liên kết mới: sản phẩm', 'New bonds: the product', GREEN, 20), 250);

  var picCount = pic(
    T(200, 30, '2H₂ + O₂ → 2H₂O', '2H₂ + O₂ → 2H₂O', { size: 22, weight: 800, fill: INK }) +
    box(8, 46, 172, 140, '#cbd5e1') + box(220, 46, 172, 140, '#86efac') +
    mol('H2', 55, 86) + mol('H2', 133, 86) + mol('O2', 94, 148) +
    arrow(186, 116, 214, 116) +
    mol('H2O', 268, 122) + mol('H2O', 344, 122) +
    T(94, 216, '4 H · 2 O', '4 H · 2 O', { size: 22, weight: 800, fill: TEAL }) + T(306, 216, '4 H · 2 O', '4 H · 2 O', { size: 22, weight: 800, fill: TEAL }) +
    lab(200, 254, 'Số nguyên tử mỗi loại không đổi', 'Atoms of each kind: unchanged', INK, 18), 282);

  var picWordEq = pic(
    box(8, 28, 178, 106, TEAL, '#f0fdfa') + box(226, 28, 166, 106, GREEN, '#f0fdf4') +
    lab(97, 62, 'khí hydrogen', 'hydrogen', INK, 19) + lab(97, 108, '+ khí oxygen', '+ oxygen', INK, 19) +
    arrow(190, 81, 220, 81) + lab(309, 86, 'nước', 'water', INK, 24) +
    lab(97, 166, 'chất phản ứng', 'reactants', TEAL, 18) + lab(309, 166, 'sản phẩm', 'product', GREEN, 18), 204);

  /* ---------------- why: chain 3 (signs) ---------------- */
  var picEgg = pic(icon('egg-cook', 40, 0, 0.8) + lab(200, 190, 'Đổi màu: trong → trắng đục', 'Colour change: clear → white', ORANGE, 18), 222);
  var picGas = pic(icon('vinegar-soda', 40, 0, 0.8) + lab(200, 190, 'Sinh ra chất khí', 'A gas forms', ORANGE, 19), 222);
  var picPrecip = pic(
    glass(100, 50, 170, 80, '#e0f2fe') + '<path d="M114,20 L104,160" stroke="#ec4899" stroke-width="6" stroke-linecap="round"/>' +
    D.bubbles([[96, 150, 5], [112, 132, 6], [92, 118, 4], [110, 104, 5]]) +
    arrow(165, 110, 235, 110) + cloudyGlass(300) +
    lab(200, 204, 'Kết tủa: nước vẩn đục', 'A precipitate: cloudy water', ORANGE, 19), 232);
  var picFire = pic(
    candle(110, 176) + rays(110, 80, 34, 48) + campfire(290, 172) + rays(290, 104, 50, 64) +
    lab(200, 204, 'Toả nhiệt và phát sáng', 'Gives out heat and light', ORANGE, 19), 232);
  var picBoil = pic(icon('boil-water', 40, 0, 0.8) +
    lab(200, 188, 'Bọt là hơi nước: vẫn là nước', 'Bubbles of steam: still water', BLUE, 18), 222);

  /* ---------------- why: chain 4 (energy) ---------------- */
  var picExo = pic(
    '<rect x="140" y="58" width="120" height="58" rx="8" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/><rect x="146" y="70" width="108" height="40" rx="5" fill="#bfdbfe"/>' +
    '<path d="M140,66 L122,66 M260,66 L278,66" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>' +
    flame(170, 152, 28, '#60a5fa') + flame(200, 152, 32, '#60a5fa') + flame(230, 152, 28, '#60a5fa') +
    '<rect x="150" y="152" width="100" height="12" rx="4" fill="#475569"/>' +
    arrow(150, 134, 80, 120, RED, 4) + arrow(250, 134, 320, 120, RED, 4) + arrow(160, 150, 90, 168, RED, 4) + arrow(240, 150, 310, 168, RED, 4) +
    lab(64, 66, 'nhiệt', 'heat', RED, 18) + lab(336, 66, 'nhiệt', 'heat', RED, 18) +
    lab(200, 206, 'Toả nhiệt: nhiệt thoát ra', 'Exothermic: heat goes out', RED, 19), 232);
  var picEndo = pic(
    kiln(200, 160) + heatIn(200, 160) +
    lab(64, 72, 'nhiệt', 'heat', RED, 18) + lab(336, 72, 'nhiệt', 'heat', RED, 18) +
    lab(200, 222, 'Thu nhiệt: phải cấp nhiệt liên tục', 'Endothermic: needs heat all the time', BLUE, 18), 250);
  function coal(cx, cy) {
    return '<path d="M' + (cx - 34) + ',' + (cy + 14) + ' L' + (cx - 26) + ',' + (cy - 6) + ' L' + (cx - 8) + ',' + (cy - 12) + ' L' + (cx + 6) + ',' + (cy - 2) + ' L' + (cx + 22) + ',' + (cy - 10) + ' L' + (cx + 34) + ',' + (cy + 14) + ' Z" fill="#1f2937" stroke="#000" stroke-width="2"/>';
  }
  var picFuels = pic(
    coal(70, 108) + flame(70, 96, 40) +
    '<rect x="172" y="60" width="56" height="64" rx="8" fill="' + RED + '" stroke="' + INK + '" stroke-width="2.5"/><rect x="186" y="48" width="18" height="12" fill="' + INK + '"/><path d="M178,76 L222,76" stroke="#fff" stroke-width="3"/>' +
    '<rect x="296" y="56" width="68" height="72" rx="20" fill="#93c5fd" stroke="' + INK + '" stroke-width="2.5"/><rect x="318" y="44" width="24" height="14" rx="3" fill="' + INK + '"/>' +
    lab(70, 156, 'than', 'coal', INK, 18) + lab(200, 156, 'xăng, dầu', 'petrol, oil', INK, 18) + lab(330, 156, 'gas', 'cooking gas', INK, 18) +
    lab(200, 206, 'Cháy: nấu ăn, chạy xe, phát điện', 'Burning: cooking, engines, power', RED, 18), 232);

  /* ---------------- summary ---------------- */
  var picSigns = pic(
    icon('egg-cook', 6, 4, 0.46) + icon('vinegar-soda', 206, 4, 0.46) +
    '<g transform="translate(6 132) scale(0.46)">' + glass(100, 50, 170, 80, '#e0f2fe') + arrow(165, 110, 235, 110) + cloudyGlass(300) + '</g>' +
    '<g transform="translate(240 128) scale(0.6)">' + candle(100, 170) + rays(100, 70, 34, 48) + '</g>' +
    lab(100, 112, 'đổi màu', 'colour change', ORANGE, 18) + lab(300, 112, 'sinh khí', 'gas forms', ORANGE, 18) +
    lab(100, 252, 'kết tủa', 'precipitate', ORANGE, 18) + lab(300, 252, 'nhiệt, ánh sáng', 'heat, light', ORANGE, 18) +
    '<line x1="200" y1="10" x2="200" y2="268" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 5"/>', 280);

  var picHeat = pic(
    '<g transform="translate(0 2)">' + candle(100, 170) + heatOut(100, 96) + '</g>' +
    '<g transform="translate(240 40) scale(0.62)">' + kiln(100, 160) + heatIn(100, 160) + '</g>' +
    '<line x1="200" y1="10" x2="200" y2="196" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 5"/>' +
    lab(100, 196, 'toả nhiệt', 'exothermic', RED, 19) + lab(300, 196, 'thu nhiệt', 'endothermic', BLUE, 19), 226);

  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="600" rx="16" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4"><path d="M102,158 L130,180 M298,158 L270,180 M130,236 L102,258 M270,236 L298,258 M200,236 L200,430"/></g>';
    s += box(8, 8, 188, 150, TEAL) + icon('ice-melt', 22, 18, 0.4) + lab(102, 124, 'Vật lí: chất giữ nguyên', 'Physical: same substance', TEAL, 18);
    s += box(204, 8, 188, 150, ORANGE) + icon('burn-paper', 218, 18, 0.4) + lab(298, 124, 'Hoá học: có chất mới', 'Chemical: new substance', ORANGE, 18);
    s += '<rect x="50" y="180" width="300" height="56" rx="18" fill="#ccfbf1" stroke="' + TEAL + '" stroke-width="4"/>' +
      T(200, 205, 'PHẢN ỨNG HOÁ HỌC', 'CHEMICAL REACTION', { size: 21, weight: 800, fill: '#134e4a' });
    /* middle-left: 2 H2 + O2 -> 2 H2O with small balls, no letters: 4 H and 2 O on each side */
    var bl = ball(22, 322, 'H', false, 7) + ball(35, 322, 'H', false, 7) + ball(22, 350, 'H', false, 7) + ball(35, 350, 'H', false, 7) +
      ball(58, 336, 'O', false, 9) + ball(73, 336, 'O', false, 9) + arrow(86, 336, 100, 336, MUTED, 3);
    [122, 166].forEach(function (x) {
      var a = D.polar(x, 336, 13, 217.75), b = D.polar(x, 336, 13, 322.25);
      bl += ball(a.x, a.y, 'H', false, 7) + ball(b.x, b.y, 'H', false, 7) + ball(x, 336, 'O', false, 9);
    });
    s += box(8, 258, 188, 160, PURPLE) + lab(102, 284, 'Nguyên tử giữ nguyên', 'Atoms stay the same', PURPLE, 18) + bl +
      T(50, 394, '4 H · 2 O', '4 H · 2 O', { size: 18, weight: 800, fill: PURPLE }) + T(144, 394, '4 H · 2 O', '4 H · 2 O', { size: 18, weight: 800, fill: PURPLE });
    s += box(204, 258, 188, 160, ORANGE) + lab(298, 284, 'Dấu hiệu', 'Signs', ORANGE, 18) +
      icon('vinegar-soda', 206, 310, 0.26) + '<g transform="translate(300 310) scale(0.3)">' + cloudyGlass(100) + '</g>' +
      lab(298, 392, 'màu · khí · kết tủa', 'colour · gas · solid', ORANGE, 18);
    s += box(8, 430, 384, 160, RED) +
      '<g transform="translate(45 428) scale(0.55)">' + candle(100, 170) + heatOut(100, 96) + '</g>' +
      '<g transform="translate(250 420) scale(0.5)">' + kiln(100, 160) + heatIn(100, 160) + '</g>' +
      lab(100, 556, 'Toả nhiệt', 'Exothermic', RED, 18) + lab(300, 556, 'Thu nhiệt', 'Endothermic', BLUE, 18);
    return s + '</svg>';
  })();

  /* ---------------- apply: methane burning, CH4 + 2 O2 -> CO2 + 2 H2O (1 C, 4 H, 4 O on each side) ---------------- */
  var picMethane = pic(
    T(200, 30, 'CH₄ + 2O₂ → CO₂ + 2H₂O', 'CH₄ + 2O₂ → CO₂ + 2H₂O', { size: 20, weight: 800, fill: INK }) +
    box(8, 46, 172, 150, '#cbd5e1') + box(220, 46, 172, 150, '#86efac') +
    mol('CH4', 54, 121) + mol('O2', 132, 86) + mol('O2', 132, 156) +
    arrow(186, 121, 214, 121) +
    mol('CO2', 306, 86) + mol('H2O', 262, 154) + mol('H2O', 350, 154) +
    lab(200, 226, 'Khí methane cháy', 'Methane burning', ORANGE, 18), 250);


  /* Added 12/12/2026 (idea only from OpenSciEd Middle School Science v2.0, CC BY-NC 4.0; words and pictures our own) */
  /* What-if after p-bubbles: vinegar + baking soda fizzes (left); the same spoon of baking soda over plain water (right)
   * is drawn before it is tipped in, with only a "?": no bubbles and no dissolved look, so the answer is not shown. */
  var picWaterSodaQ = pic(
    lab(200, 32, 'Đổi giấm → nước', 'Vinegar → water', PURPLE, 18) +
    glass(96, 60, 170, 92, '#fef9c3') +
    D.bubbles([[80, 150, 6], [98, 132, 8], [114, 152, 5], [106, 110, 6], [84, 116, 5]], '#a16207') +
    D.bubbles([[78, 84, 8], [96, 76, 10], [114, 82, 8]], '#a16207') +
    arrow(168, 115, 232, 115, MUTED, 4) +
    glass(304, 60, 170, 92, '#e0f2fe') + D.spoon(316, 46, -8) + D.grains([[310, 44, 0], [320, 42, 20], [326, 48, 40], [314, 50, 10]]) +
    T(304, 142, '?', '?', { size: 30, weight: 800, fill: ORANGE }) +
    lab(96, 200, 'Giấm + muối nở', 'Vinegar + soda', INK, 18) +
    lab(304, 200, 'Nước + muối nở: ?', 'Water + soda: ?', ORANGE, 18), 236);

  KL.registerLesson({
    id: 'c8-reactions',
    version: 6,
    minutes: 35,
    summary: { vi: 'Đường khuấy vào nước thì biến mất, đường đun trên chảo thì hoá nâu. Lần nào đường thật sự biến thành chất khác?', en: 'Sugar stirred into water vanishes; sugar heated in a pan turns brown. Which time does it really become something else?' },

    terms: [
      { vi: 'biến đổi vật lí', en: 'physical change' },
      { vi: 'biến đổi hoá học', en: 'chemical change' },
      { vi: 'phản ứng hoá học', en: 'chemical reaction' },
      { vi: 'chất phản ứng (chất tham gia)', en: 'reactant', note: { vi: 'còn gọi là chất đầu', en: 'the substance you start with' } },
      { vi: 'sản phẩm', en: 'product' },
      { vi: 'phương trình dạng chữ', en: 'word equation', note: { vi: 'tên chất phản ứng → tên sản phẩm', en: 'names of reactants → names of products' } },
      { vi: 'liên kết hoá học', en: 'chemical bond' },
      { vi: 'kết tủa', en: 'precipitate', note: { vi: 'chất rắn không tan sinh ra trong dung dịch', en: 'a solid that forms in a liquid and does not dissolve' } },
      { vi: 'phản ứng toả nhiệt', en: 'exothermic reaction' },
      { vi: 'phản ứng thu nhiệt', en: 'endothermic reaction' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Dấu hiệu phản ứng hóa học và ứng dụng phản ứng tỏa nhiệt', en: 'Signs of chemical reactions and exothermic uses' },
        url: 'https://www.youtube.com/watch?v=QqPZPriJWhs' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm phân biệt biến đổi vật lí và hóa học', en: 'Experiments comparing physical and chemical changes' },
        url: 'https://www.youtube.com/watch?v=bt1Zflvf2uE' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn ', verified: '2026-12-16',
        title: { vi: 'Diễn biến liên kết nguyên tử và năng lượng phản ứng', en: 'Bond breaking, atom rearrangement, and reaction heat' },
        url: 'https://www.youtube.com/watch?v=4uIUmVHR1mY' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Biến đổi vật lí và hoá học (tiếng Anh)', en: 'Physical and chemical changes explained' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('physical and chemical changes explained for students') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Con khuấy một thìa đường vào cốc nước, lát sau không còn thấy hạt đường nào. Mẹ đun một thìa đường khác trên chảo nóng. Đường chảy ra, ngả màu nâu và bốc mùi thơm khét.', en: 'You stir a spoon of sugar into a glass of water, and soon no grain is left to see. Mum heats another spoon of sugar in a hot pan: it melts, turns brown and smells toasty.' },
        figure: { svg: picHook, alt: { vi: 'Bên trái: đường khuấy vào cốc nước, cốc nước trong. Bên phải: đường đun trên chảo nóng thành chất lỏng màu nâu.', en: 'Left: sugar stirred into a glass of water, the water stays clear. Right: sugar heated in a hot pan becomes a brown liquid.' } },
        prompt: { vi: 'Trường hợp nào đường đã biến thành chất khác?', en: 'In which case has the sugar turned into a different substance?' },
        options: [
          { text: { vi: 'Cả hai, vì đường đều không còn như lúc đầu', en: 'Both, because the sugar no longer looks as it did' } },
          { text: { vi: 'Chỉ trong cốc nước, vì đường biến mất hẳn', en: 'Only in the water, because the sugar vanished completely' } },
          { text: { vi: 'Chỉ trên chảo, vì đường hoá nâu và có mùi lạ', en: 'Only in the pan, because it turned brown and smells different' } },
          { text: { vi: 'Không trường hợp nào, đường vẫn là đường', en: 'Neither: sugar is still sugar' } }
        ],
        answer: 2,
        reveal: { vi: 'Nước trong cốc vẫn ngọt, nghĩa là đường vẫn còn. Các phân tử đường chỉ tách rời nhau, xen vào giữa các phân tử nước. Để nước bay hơi hết, con thu lại được đường. Đó là **biến đổi vật lí**. Trên chảo, đường hoá nâu, có vị đắng và mùi khét. Không cách nào lấy lại đường trắng, vì đã có chất mới. Đó là **biến đổi hoá học**.', en: 'The water still tastes sweet, so the sugar is still there: its molecules have just spread out between the water molecules. Let the water evaporate and you get the sugar back. That is a **physical change**. In the pan the sugar turns brown, bitter and toasty, and there is no way to get the white sugar back, because new substances have formed. That is a **chemical change**.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Máy thí nghiệm có hai trò. Ở trò **Phân loại biến đổi**, con xem hình rồi chọn vật lí hay hoá học, nhớ tự hỏi "có chất mới không?". Ở trò **Tháo và lắp phân tử**, con tách các phân tử chất phản ứng rồi ghép lại thành sản phẩm, vừa làm vừa để ý bộ đếm nguyên tử.', en: 'The lab has two games. **Sort the changes**: look at the picture and choose physical or chemical; always ask "is there a new substance?". **Take apart and rebuild**: split the reactant molecules and join the atoms into products, watching the atom counter.' },
        widget: 'c8-reactions/change-lab',
        tasks: [
          { id: 'sort', auto: true, text: { vi: 'Trong trò **Phân loại biến đổi**, con xếp đúng cả 10 thẻ nhé.', en: 'In **Sort the changes**, sort all 10 cards correctly.' } },
          { id: 'bubbles', auto: true, text: { vi: 'Có hai thẻ sủi bọt là nước sôi và giấm đổ vào muối nở. Hai biến đổi đó có cùng loại không?', en: 'Two cards show bubbles: boiling water, and vinegar on baking soda. Are they the same kind of change?' } },
          { id: 'water', auto: true, text: { vi: 'Trong trò **Tháo và lắp phân tử**, con thử tạo nước từ 2H₂ + O₂. Bộ đếm nguyên tử có lúc nào thay đổi không?', en: 'In **Take apart and rebuild**, make water from 2H₂ + O₂. Does the atom counter ever change?' } },
          { id: 'more', auto: true, text: { vi: 'Con làm thêm một phản ứng khác, ví dụ khí methane cháy (CH₄ + 2O₂). Mỗi nguyên tử đi về đâu?', en: 'Do another reaction, for example methane burning (CH₄ + 2O₂). Where does each atom go?' } }
        ],
        phet: {
          sim: 'balancing-chemical-equations', locale: 'vi',
          title: { vi: 'Cân bằng phương trình phản ứng hoá học', en: 'Balancing Chemical Equations' },
          task: { vi: 'Ở màn đầu tiên, con chọn một phản ứng có nước (H₂O), rồi bấm tăng hoặc giảm các số đứng trước công thức cho tới khi số nguyên tử mỗi loại ở hai bên bằng nhau. Bài sau con sẽ học kĩ phần này.', en: 'On the first screen, pick a reaction with water (H₂O). Raise or lower the numbers in front of the formulas until each kind of atom has the same count on both sides. You will study this properly in a later lesson.' }
        }
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Trong máy thí nghiệm, con luôn phải hỏi xem sau biến đổi có **chất mới** không. Ta cùng xem lại từng trường hợp, rồi nhìn vào bên trong các phân tử.', en: 'In the lab the question was always: after the change, is there a **new substance**? Let us look at each case again, then look inside the molecules.' } },
          { type: 'chain', title: { vi: 'Chất cũ hay chất mới?', en: 'Same substance or a new one?' }, items: [
            { svg: picIce, alt: { vi: 'Viên nước đá tan thành nước trong cốc. Bên dưới: nước đá có 4 phân tử H₂O xếp ngay hàng, nước lỏng có 4 phân tử H₂O nằm lộn xộn.', en: 'An ice cube melts into water in a glass. Below: ice has 4 H₂O molecules in neat rows, liquid water has 4 H₂O molecules scattered.' },
              text: { vi: 'Nước đá tan thành nước lỏng. Các phân tử vẫn là H₂O, chỉ xếp lộn xộn hơn. Không có chất mới.', en: 'Ice melts into liquid water. The molecules are still H₂O, only less ordered. No new substance.' } },
            { svg: picSalt, alt: { vi: 'Cho muối vào cốc nước và muối tan hết. Phơi khô nước muối trên đĩa thì còn lại các hạt muối.', en: 'Salt is put into a glass of water and dissolves. Drying the salt water on a plate leaves grains of salt.' },
              text: { vi: 'Muối tan trong nước nhưng nước vẫn mặn. Phơi khô, ta lại thu được muối. Muối vẫn là muối.', en: 'Salt dissolves, but the water tastes salty. Dry it and you get the salt back. Salt is still salt.' } },
            { svg: picPaper, alt: { vi: 'Trên: tờ giấy bị cắt thành mảnh nhỏ, vẫn là giấy. Dưới: tờ giấy bị đốt, còn lại tro đen và khói.', en: 'Top: a sheet of paper cut into small pieces, still paper. Bottom: a sheet of paper burnt, leaving black ash and smoke.' },
              text: { vi: 'Cắt giấy chỉ đổi kích thước, mảnh nhỏ vẫn là giấy. Đốt giấy thì còn tro và khói, đó là chất mới.', en: 'Cutting paper only changes its size: the pieces are still paper. Burning it leaves ash and smoke: new substances.' } },
            { svg: picNail, alt: { vi: 'Đinh sắt màu xám, sau nhiều ngày ở chỗ ẩm thành đinh phủ gỉ màu nâu cam.', en: 'A grey iron nail, after many days in a damp place, is covered in orange-brown rust.' },
              text: { vi: 'Đinh sắt để chỗ ẩm bị gỉ. Gỉ màu nâu, xốp, dễ bong, khác hẳn sắt. Đó là một chất mới.', en: 'An iron nail rusts in a damp place. Rust is brown, crumbly and flaky, quite unlike iron: a new substance.' } },
            { svg: picTwoCols, alt: { vi: 'Hai cột. Biến đổi vật lí (chất giữ nguyên): nước đá tan, cắt giấy, hoà tan muối. Biến đổi hoá học (có chất mới): đốt giấy, sắt gỉ, trứng chín.', en: 'Two columns. Physical change (same substance): ice melting, cutting paper, dissolving salt. Chemical change (new substance): burning paper, iron rusting, an egg cooking.' },
              text: { vi: 'Chất vẫn giữ nguyên là **biến đổi vật lí**. Có chất mới tạo thành là **biến đổi hoá học**.', en: 'The substance stays the same: a **physical change**. A new substance forms: a **chemical change**.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Đường tan trong nước là phản ứng, vì đường biến mất."** Đường không mất đâu, vì nước vẫn ngọt và cô cạn lại thu được đường. Các phân tử đường chỉ xen vào giữa các phân tử nước thôi.', en: '**"Sugar dissolving in water is a reaction, because the sugar disappears."** It does not disappear: the water tastes sweet, and boiling it dry gives the sugar back. The sugar molecules just spread out among the water molecules.' } },
          { type: 'check', question: { id: 'c-dry', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Quần áo ướt phơi nắng một lúc thì khô. Nước trên áo đã trải qua biến đổi gì?', en: 'Wet clothes in the sun dry after a while. What kind of change did the water on them go through?' },
            options: [
              { text: { vi: 'Biến đổi vật lí, vì hơi nước vẫn là nước', en: 'Physical, because water vapour is still water' }, correct: true, feedback: { vi: 'Nước chỉ chuyển từ thể lỏng sang thể khí. Hơi nước gặp lạnh lại ngưng tụ thành nước, như giọt nước trên nắp nồi.', en: 'Water only went from liquid to gas. Water vapour meeting something cold condenses back into water, like drops on a pot lid.' } },
              { text: { vi: 'Biến đổi hoá học, vì nước đã biến mất khỏi áo', en: 'Chemical, because the water has vanished from the clothes' }, feedback: { vi: 'Không nhìn thấy không có nghĩa là nước đã mất. Hơi nước vẫn ở trong không khí và vẫn là nước.', en: 'Not being able to see it does not mean it is gone. The vapour is in the air, and it is still water.' } },
              { text: { vi: 'Biến đổi hoá học, vì nắng nóng làm nước đổi chất', en: 'Chemical, because the hot sun turns the water into something else' }, feedback: { vi: 'Nhiệt có thể gây ra cả biến đổi vật lí lẫn hoá học. Nước đá tan cũng nhờ nhiệt mà vẫn là biến đổi vật lí. Quan trọng là có chất mới không.', en: 'Heat causes both physical and chemical changes: ice melts thanks to heat, yet that is physical. Ask: is there a new substance?' } }
            ],
            explain: { vi: 'Nóng chảy, đông đặc, bay hơi, ngưng tụ, hoà tan chỉ đổi thể hoặc đổi chỗ của chất, không tạo chất mới. Đó đều là biến đổi vật lí.', en: 'Melting, freezing, evaporating, condensing and dissolving only change the state or the place of a substance, not the substance itself: all physical changes.' } } },
          { type: 'chain', title: { vi: 'Bên trong một phản ứng hoá học', en: 'Inside a chemical reaction' }, items: [
            { svg: picReact, alt: { vi: 'Hai phân tử hydrogen, mỗi phân tử gồm 2 nguyên tử H, cộng một phân tử oxygen gồm 2 nguyên tử O.', en: 'Two hydrogen molecules, each made of 2 H atoms, plus one oxygen molecule made of 2 O atoms.' },
              text: { vi: 'Khí hydrogen gặp khí oxygen. Ta vẽ 2 phân tử H₂ và 1 phân tử O₂, đó là các **chất phản ứng**.', en: 'Hydrogen meets oxygen. We draw 2 H₂ molecules and 1 O₂ molecule: these are the **reactants**.' } },
            { svg: picBreak, alt: { vi: 'Các liên kết bị phá vỡ: 4 nguyên tử H và 2 nguyên tử O đứng rời nhau, vết nứt đỏ ở chỗ liên kết cũ.', en: 'The bonds break: 4 H atoms and 2 O atoms stand apart, with red cracks where the old bonds were.' },
              text: { vi: 'Liên kết giữa các nguyên tử trong H₂ và O₂ bị phá vỡ. Các nguyên tử H và O rời nhau ra.', en: 'The bonds between the atoms in H₂ and O₂ break. The H and O atoms come apart.' } },
            { svg: picJoin, alt: { vi: 'Hai phân tử nước, mỗi phân tử có 1 nguyên tử O nối với 2 nguyên tử H.', en: 'Two water molecules, each with 1 O atom joined to 2 H atoms.' },
              text: { vi: 'Các nguyên tử liên kết lại theo cách mới, mỗi O nối với 2 H. Ta được 2 phân tử nước, là **sản phẩm**.', en: 'The atoms bond again in a new way: each O joins 2 H. We get 2 water molecules: the **product**.' } },
            { svg: picCount, alt: { vi: 'Phương trình 2H₂ + O₂ → 2H₂O bằng mô hình quả cầu. Vế trái có 4 H và 2 O, vế phải cũng có 4 H và 2 O.', en: 'The equation 2H₂ + O₂ → 2H₂O as a ball model. The left side has 4 H and 2 O; the right side also has 4 H and 2 O.' },
              text: { vi: 'Trước có 4 H, 2 O, sau vẫn 4 H, 2 O. Chỉ liên kết thay đổi, còn nguyên tử vẫn giữ nguyên.', en: 'Count again: before, 4 H and 2 O; after, still 4 H and 2 O. Only the bonds change; the atoms stay.' } },
            { svg: picWordEq, alt: { vi: 'Phương trình dạng chữ: khí hydrogen + khí oxygen → nước. Bên trái là chất phản ứng, bên phải là sản phẩm.', en: 'Word equation: hydrogen + oxygen → water. Reactants on the left, product on the right.' },
              text: { vi: 'Phương trình dạng chữ: khí hydrogen + khí oxygen → nước. Trước mũi tên là chất phản ứng, sau mũi tên là sản phẩm.', en: 'Word equation: hydrogen + oxygen → water. Before the arrow: reactants; after the arrow: products.' } }
          ] },
          { type: 'callout', kind: 'model', text: { vi: 'Quả cầu chỉ là **mô hình**, nguyên tử thật nhỏ hơn rất nhiều và không có màu. Một giọt nước có hơn một nghìn tỉ tỉ phân tử. Hỗn hợp hydrogen và oxygen gặp lửa sẽ nổ mạnh, nên chỉ xem trên hình.', en: 'The balls are only a **model**: real atoms are far smaller and have no colour. One drop of water holds more than a thousand billion billion molecules. A hydrogen and oxygen mixture explodes when lit, so only look at it in pictures.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Trong phản ứng, nguyên tử bị mất đi."** Đốt giấy, tro nhẹ hơn tờ giấy, nhưng nguyên tử không mất. Rất nhiều nguyên tử C, H, O đã bay đi trong khí carbon dioxide và hơi nước.', en: '**"Atoms are lost in a reaction."** Burnt paper leaves ash lighter than the sheet, but no atoms are lost: many C, H and O atoms have flown off in carbon dioxide gas and water vapour.' } },
          { type: 'check', question: { id: 'c-methane', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Khí methane cháy theo phương trình CH₄ + 2O₂ → CO₂ + 2H₂O. Vế phải có tất cả bao nhiêu nguyên tử O?', en: 'Methane burns as CH₄ + 2O₂ → CO₂ + 2H₂O. How many O atoms are on the right side altogether?' },
            options: [
              { text: { vi: '4, gồm hai trong CO₂ và hai trong 2H₂O', en: '4: two in CO₂ and two in 2H₂O' }, correct: true, feedback: { vi: 'Hệ số 2 nhân cho cả phân tử, nên 2H₂O có 2 nguyên tử O. Cộng thêm 2 trong CO₂ là 4, đúng bằng vế trái (2O₂ có 4).', en: 'The 2 in front multiplies the whole molecule: 2H₂O has 2 O atoms. Add the 2 in CO₂: 4, the same as the left side (2O₂ has 4).' } },
              { text: { vi: '3, gồm hai trong CO₂ và một trong 2H₂O', en: '3: two in CO₂ and one in 2H₂O' }, feedback: { vi: 'Con quên mất hệ số 2 rồi. Mỗi phân tử H₂O có 1 O, có 2 phân tử thì thành 2 O.', en: 'You forgot the 2 in front. Each H₂O has 1 O, and there are 2 molecules, so 2 O.' } },
              { text: { vi: '2, bằng số phân tử O₂ ở vế trái', en: '2: the number of O₂ molecules on the left' }, feedback: { vi: '2 là số phân tử O₂, nhưng mỗi phân tử lại có 2 nguyên tử O. Con nhớ đếm nguyên tử, đừng đếm phân tử.', en: '2 is the number of O₂ molecules, but each has 2 O atoms. Count atoms, not molecules.' } }
            ],
            explain: { vi: 'Số đứng trước công thức (hệ số) nhân cả phân tử, chỉ số nhỏ chỉ đi với kí hiệu ngay trước nó. Đếm đúng thì hai vế luôn có số nguyên tử mỗi loại bằng nhau.', en: 'The number in front (the coefficient) multiplies the whole molecule; a subscript belongs only to the symbol before it. Counted correctly, both sides always have the same atoms of each kind.' } } },
          { type: 'chain', title: { vi: 'Nhận ra có chất mới bằng dấu hiệu nào?', en: 'Which signs show a new substance?' }, items: [
            { svg: picEgg, alt: { vi: 'Trứng sống có lòng trắng trong suốt; trứng luộc chín có lòng trắng màu trắng đục.', en: 'A raw egg has a clear white; a boiled egg has a solid white.' },
              text: { vi: '**Đổi màu**: lòng trắng trứng từ trong suốt hoá trắng đục khi chín.', en: '**Colour change**: egg white turns from clear to solid white when cooked.' } },
            { svg: picGas, alt: { vi: 'Cốc giấm có muối nở, bọt khí sủi trào lên miệng cốc. Bên cạnh là chai giấm và thìa bột trắng.', en: 'A glass of vinegar with baking soda, bubbles foaming up to the rim. Beside it, a vinegar bottle and a spoon of white powder.' },
              text: { vi: '**Sinh ra chất khí**: giấm gặp muối nở sủi bọt khí carbon dioxide, dù không hề đun nóng.', en: '**A gas forms**: vinegar on baking soda fizzes with carbon dioxide, without any heating.' } },
            { svg: picPrecip, alt: { vi: 'Thổi qua ống hút vào cốc nước vôi trong; sau đó nước trong cốc vẩn đục, có chất rắn trắng lắng xuống đáy.', en: 'Blowing through a straw into clear limewater; afterwards the water is cloudy, with a white solid settling at the bottom.' },
              text: { vi: '**Có kết tủa**: thổi hơi thở vào nước vôi trong, nước vẩn đục vì sinh ra chất rắn không tan.', en: '**A precipitate forms**: breathe into clear limewater and it turns cloudy, as a solid that does not dissolve appears.' } },
            { svg: picFire, alt: { vi: 'Ngọn nến đang cháy toả ánh sáng, và một đống lửa củi đang cháy.', en: 'A burning candle giving out light, and a burning wood fire.' },
              text: { vi: '**Toả nhiệt, phát sáng**: nến, củi, than, gas cháy đều nóng và sáng.', en: '**Heat and light**: burning candles, wood, charcoal and gas all give out heat and light.' } },
            { svg: picBoil, alt: { vi: 'Nồi nước sôi trên bếp, nước sủi bọt và bốc hơi.', en: 'A pot of boiling water on a stove, bubbling and steaming.' },
              text: { vi: 'Dấu hiệu chỉ là gợi ý. Nước sôi cũng sủi bọt, nhưng bọt là hơi nước, không có chất mới.', en: 'Signs are only hints. Boiling water bubbles too, but the bubbles are steam: no new substance.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Có sủi bọt là chắc chắn có phản ứng."** Chưa chắc đâu. Nước sôi hay chai nước ngọt vừa mở nắp đều sủi bọt mà không có chất mới. Con cần hỏi xem chất khí ấy là chất cũ hay chất mới.', en: '**"Bubbles always mean a reaction."** Not always. Boiling water and a freshly opened bottle of fizzy drink both bubble with no new substance. Always ask: is that gas an old substance or a new one?' } },
          { type: 'chain', title: { vi: 'Năng lượng của phản ứng', en: 'Energy in reactions' }, items: [
            { svg: picExo, alt: { vi: 'Bếp gas cháy dưới nồi nước, các mũi tên đỏ chỉ nhiệt toả ra xung quanh.', en: 'A gas flame under a pot of water, with red arrows showing heat spreading out.' },
              text: { vi: '**Phản ứng toả nhiệt** giải phóng nhiệt ra xung quanh. Đốt gas, than, xăng, dầu là ví dụ.', en: 'An **exothermic reaction** gives out heat to its surroundings. Burning gas, coal, petrol or oil are examples.' } },
            { svg: picEndo, alt: { vi: 'Lò nung vôi: đá vôi trong lò, lửa đốt bên dưới, mũi tên đỏ chỉ nhiệt đi vào lò.', en: 'A lime kiln: limestone inside, a fire below, red arrows showing heat going into the kiln.' },
              text: { vi: '**Phản ứng thu nhiệt** phải nhận nhiệt suốt quá trình. Khi nung đá vôi thành vôi sống, tắt lửa là phản ứng dừng.', en: 'An **endothermic reaction** must take in heat the whole time. Heating limestone into quicklime: put out the fire and it stops.' } },
            { svg: picFuels, alt: { vi: 'Than đang cháy, can xăng và bình gas: các nhiên liệu dùng để nấu ăn, chạy xe, phát điện.', en: 'Burning coal, a petrol can and a gas cylinder: fuels for cooking, engines and power.' },
              text: { vi: 'Người ta dùng phản ứng toả nhiệt của nhiên liệu để nấu ăn, chạy xe và sản xuất điện.', en: 'People use the heat from burning fuels to cook, run engines and make electricity.' } }
          ] },
          { type: 'check', question: { id: 'c-baking', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Khi nướng bánh, muối nở bị nóng sẽ phân huỷ, sinh khí carbon dioxide làm bánh nở. Lấy bánh khỏi lò thì phản ứng ngừng. Đó là phản ứng gì?', en: 'When baking, heated baking soda breaks down and gives off carbon dioxide that makes the cake rise. Take the cake out and the reaction stops. What kind of reaction is it?' },
            options: [
              { text: { vi: 'Thu nhiệt, vì phải cấp nhiệt liên tục', en: 'Endothermic, because it needs heat all the time' }, correct: true, feedback: { vi: 'Phản ứng chỉ xảy ra khi còn nhận nhiệt từ lò, hết nhiệt là dừng. Đó chính là dấu hiệu của phản ứng thu nhiệt.', en: 'It only runs while the oven keeps giving it heat, and stops without it: the mark of an endothermic reaction.' } },
              { text: { vi: 'Toả nhiệt, vì trong lò nướng rất nóng', en: 'Exothermic, because the oven is very hot' }, feedback: { vi: 'Lò nóng là do nguồn nhiệt của lò, không phải do phản ứng toả ra. Phản ứng này lấy nhiệt từ lò.', en: 'The oven is hot because of its heater, not because the reaction gives out heat. This reaction takes heat from the oven.' } },
              { text: { vi: 'Không phải phản ứng, chỉ là hơi bay ra', en: 'Not a reaction, just vapour coming out' }, feedback: { vi: 'Khí carbon dioxide là chất mới, trước đó không có trong bột. Có chất mới thì là phản ứng hoá học.', en: 'Carbon dioxide is a new substance that was not in the dough. A new substance means a chemical reaction.' } }
            ],
            explain: { vi: 'Phản ứng toả nhiệt tự giải phóng nhiệt ra ngoài. Phản ứng thu nhiệt phải nhận nhiệt suốt quá trình, ngừng cấp nhiệt là dừng.', en: 'An exothermic reaction gives out heat by itself. An endothermic one needs heat all the way through and stops when the heat stops.' } } },
          { type: 'callout', kind: 'warning', text: { vi: 'Đốt cháy, đun nóng hay trộn hoá chất chỉ làm khi có thầy cô hoặc bố mẹ bên cạnh. Không nếm, không ghé mũi ngửi trực tiếp hoá chất.', en: 'Only burn, heat or mix chemicals with a teacher or parent beside you. Never taste a chemical or sniff it directly.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: { vi: 'Bản đồ: ở giữa là phản ứng hoá học. Trên: biến đổi vật lí (nước đá tan, chất giữ nguyên) và biến đổi hoá học (đốt giấy, có chất mới). Dưới trái: 2H₂ + O₂ → 2H₂O, mỗi bên 4 H và 2 O, liên kết đổi, nguyên tử giữ nguyên. Dưới phải: dấu hiệu màu, khí, kết tủa. Đáy: phản ứng toả nhiệt (nến cháy) và thu nhiệt (lò nung vôi).', en: 'Map: chemical reaction in the centre. Top: physical change (ice melting, same substance) and chemical change (burning paper, new substance). Bottom left: 2H₂ + O₂ → 2H₂O, 4 H and 2 O on each side, bonds change, atoms stay. Bottom right: signs, colour, gas, precipitate. Bottom: exothermic (a burning candle) and endothermic (a lime kiln).' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picTwoCols, alt: { vi: 'Hai cột: biến đổi vật lí và biến đổi hoá học.', en: 'Two columns: physical change and chemical change.' },
            text: { vi: 'Vật lí: chất giữ nguyên. Hoá học: có chất mới tạo thành.', en: 'Physical: same substance. Chemical: a new substance forms.' } },
          { svg: picCount, alt: { vi: '2H₂ + O₂ → 2H₂O, mỗi vế 4 H và 2 O.', en: '2H₂ + O₂ → 2H₂O, 4 H and 2 O on each side.' },
            text: { vi: 'Trong phản ứng, liên kết thay đổi; số nguyên tử mỗi loại giữ nguyên.', en: 'In a reaction the bonds change; the atoms of each kind stay the same.' } },
          { svg: picWordEq, alt: { vi: 'khí hydrogen + khí oxygen → nước.', en: 'hydrogen + oxygen → water.' },
            text: { vi: 'Phương trình dạng chữ: chất phản ứng → sản phẩm.', en: 'Word equation: reactants → products.' } },
          { svg: picSigns, alt: { vi: 'Bốn dấu hiệu: đổi màu, sinh khí, kết tủa, toả nhiệt và phát sáng.', en: 'Four signs: colour change, a gas, a precipitate, heat and light.' },
            text: { vi: 'Dấu hiệu: đổi màu, sinh khí, kết tủa, toả nhiệt, phát sáng.', en: 'Signs: colour change, a gas, a precipitate, heat, light.' } },
          { svg: picHeat, alt: { vi: 'Nến cháy toả nhiệt ra ngoài; lò nung vôi nhận nhiệt từ lửa.', en: 'A candle gives heat out; a lime kiln takes heat in from the fire.' },
            text: { vi: 'Toả nhiệt: giải phóng nhiệt. Thu nhiệt: phải nhận nhiệt liên tục.', en: 'Exothermic: gives out heat. Endothermic: must keep taking heat in.' } }
        ],
        links: [
          { lesson: 'c7-molecules', note: { vi: 'Lớp 7 con đã học liên kết giữ các nguyên tử trong phân tử. Phản ứng là phá liên kết cũ, tạo liên kết mới.', en: 'In grade 7 you learned that bonds hold atoms in molecules. A reaction breaks old bonds and makes new ones.' } },
          { lesson: 'c7-atom', note: { vi: 'Phản ứng không đụng tới hạt nhân nên số proton giữ nguyên, vì thế nguyên tố cũng giữ nguyên.', en: 'A reaction never touches the nucleus: the protons stay, so the elements stay.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi hiện tượng vào đúng nhóm.', en: 'Put each event in the right group.' },
            buckets: [ { id: 'phys', label: { vi: 'Biến đổi vật lí', en: 'Physical change' } }, { id: 'chem', label: { vi: 'Biến đổi hoá học', en: 'Chemical change' } } ],
            items: [
              { text: { vi: 'Viên băng phiến trong tủ áo nhỏ dần', en: 'A mothball in the wardrobe slowly shrinks' }, bucket: 'phys', feedback: { vi: 'Băng phiến chuyển thẳng từ thể rắn sang thể hơi, vẫn là băng phiến. Mùi trong tủ chính là chất đó.', en: 'The mothball goes straight from solid to vapour and is still the same substance: the smell in the wardrobe is that substance.' } },
              { text: { vi: 'Cơm để lâu bị thiu, có mùi chua', en: 'Old cooked rice goes off and smells sour' }, bucket: 'chem', feedback: { vi: 'Vi khuẩn biến các chất trong cơm thành chất mới có mùi chua. Cơm thiu không thể trở lại thành cơm ngon được.', en: 'Bacteria turn substances in the rice into new, sour-smelling ones. Spoiled rice never turns back into good rice.' } },
              { text: { vi: 'Uốn cong một thanh sắt', en: 'Bending an iron bar' }, bucket: 'phys', feedback: { vi: 'Thanh sắt chỉ đổi hình dạng, vẫn là sắt.', en: 'The bar only changes shape; it is still iron.' } },
              { text: { vi: 'Đốt than trong bếp', en: 'Burning charcoal in a stove' }, bucket: 'chem', feedback: { vi: 'Than cháy với oxygen tạo khí carbon dioxide, toả nhiệt và phát sáng.', en: 'Charcoal burns with oxygen to make carbon dioxide, giving out heat and light.' } },
              { text: { vi: 'Ủ sữa thành sữa chua', en: 'Milk is turned into yoghurt' }, bucket: 'chem', feedback: { vi: 'Vi khuẩn biến đường trong sữa thành chất mới có vị chua, làm sữa đặc lại.', en: 'Bacteria turn the sugar in milk into a new, sour substance that thickens the milk.' } },
              { text: { vi: 'Nước trong khay đông thành đá', en: 'Water in a tray freezes into ice' }, bucket: 'phys', feedback: { vi: 'Nước chỉ đổi từ thể lỏng sang thể rắn. Đá tan ra lại thành nước.', en: 'Only liquid to solid. The ice melts back into water.' } },
              { text: { vi: 'Muối tan trong nồi canh', en: 'Salt dissolves in a pot of soup' }, bucket: 'phys', feedback: { vi: 'Canh mặn vì muối vẫn còn trong đó. Hoà tan là biến đổi vật lí.', en: 'The soup tastes salty because the salt is still there. Dissolving is a physical change.' } }
            ],
            explain: { vi: 'Con chỉ cần hỏi xem sau đó có chất mới không. Đổi thể, đổi hình dạng, hoà tan là biến đổi vật lí; còn cháy, gỉ, thiu, lên men là biến đổi hoá học.', en: 'Ask one question: is there a new substance afterwards? Changes of state, shape and dissolving are physical. Burning, rusting, spoiling and fermenting are chemical.' } },

          { id: 'p-ash-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Hoa đốt một tờ giấy nặng 5 g, chỉ còn chút tro rất nhẹ. Hoa kết luận: "Phần lớn nguyên tử của tờ giấy đã bị lửa đốt mất." Hoa sai ở đâu?', en: 'Hoa burns a 5 g sheet of paper and only a little light ash is left. She concludes: "Most of the paper\'s atoms were destroyed by the fire." Where is she wrong?' },
            options: [
              { text: { vi: 'Nguyên tử không mất mà bay vào khói và hơi nước', en: 'The atoms are not lost: they went off in the smoke and vapour' }, correct: true, feedback: { vi: 'Các nguyên tử C, H, O của giấy liên kết với oxygen, tạo khí carbon dioxide và hơi nước bay vào không khí.', en: 'The C, H and O atoms of the paper bond with oxygen, making carbon dioxide and water vapour that go into the air.' } },
              { text: { vi: 'Hoa đúng, lửa rất nóng nên phá huỷ được nguyên tử', en: 'Hoa is right: fire is so hot it destroys atoms' }, feedback: { vi: 'Lửa chỉ phá liên kết giữa các nguyên tử, không phá được chính nguyên tử. Bộ đếm nguyên tử ở máy thí nghiệm không bao giờ đổi.', en: 'Fire only breaks the bonds between atoms, not the atoms themselves. The atom counter in the lab never changed.' } },
              { text: { vi: 'Hoa sai vì đốt giấy chỉ là biến đổi vật lí', en: 'Hoa is wrong because burning paper is only a physical change' }, feedback: { vi: 'Đốt giấy tạo tro, khí carbon dioxide và hơi nước, đều là chất mới, nên là biến đổi hoá học. Lỗi của Hoa nằm ở chỗ khác.', en: 'Burning paper makes ash, carbon dioxide and water vapour, all new substances: a chemical change. Hoa\'s mistake is elsewhere.' } },
              { text: { vi: 'Hoa sai vì tro thật ra nặng đúng 5 g như giấy', en: 'Hoa is wrong because the ash really weighs 5 g, like the paper' }, feedback: { vi: 'Đúng là tro nhẹ hơn tờ giấy thật. Phần còn lại không nằm trong tro mà đã bay vào không khí.', en: 'The ash really is lighter. The rest is not in the ash; it went into the air.' } }
            ],
            explain: { vi: 'Trong phản ứng, nguyên tử chỉ đổi cách liên kết với nhau. Muốn cân cho đủ, ta phải giữ lại cả các khí sinh ra. Con sẽ học kĩ điều này ở bài sau.', en: 'In a reaction, atoms only change bonding partners. To weigh everything you must also catch the gases formed, which you will study in a later lesson.' } },

          { id: 'p-steps', type: 'order', kind: 'explain',
            prompt: { vi: 'Xếp các bước của phản ứng giữa khí hydrogen và khí oxygen theo đúng thứ tự.', en: 'Put the steps of the reaction between hydrogen and oxygen in the right order.' },
            items: [
              { text: { vi: 'Các phân tử H₂ và O₂ va chạm vào nhau', en: 'H₂ and O₂ molecules collide' } },
              { text: { vi: 'Liên kết trong phân tử H₂ và O₂ bị phá vỡ', en: 'The bonds in the H₂ and O₂ molecules break' } },
              { text: { vi: 'Các nguyên tử H và O liên kết lại theo cách mới', en: 'The H and O atoms bond again in a new way' } },
              { text: { vi: 'Tạo thành các phân tử nước H₂O', en: 'Water molecules, H₂O, are formed' } }
            ],
            wrongFeedback: { vi: 'Nguyên tử phải tách khỏi phân tử cũ rồi mới ghép thành phân tử mới được. Con nhớ lại thứ tự tách rồi ghép ở máy thí nghiệm nhé.', en: 'Atoms must leave the old molecules before they can join into new ones. Remember the order in the lab: take apart, then join.' },
            explain: { vi: 'Liên kết cũ bị phá vỡ, liên kết mới hình thành, nhờ đó phân tử chất phản ứng biến thành phân tử sản phẩm.', en: 'Old bonds break and new bonds form: reactant molecules turn into product molecules.' } },

          { id: 'p-excess', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu có 3 phân tử H₂ nhưng chỉ có 1 phân tử O₂ (2H₂ + O₂ → 2H₂O) thì sau phản ứng sẽ có gì?', en: 'If there are 3 H₂ molecules and only 1 O₂ molecule (2H₂ + O₂ → 2H₂O), what is there after the reaction?' },
            options: [
              { text: { vi: '2 phân tử H₂O và 1 phân tử H₂ còn dư', en: '2 H₂O molecules and 1 H₂ molecule left over' }, correct: true, feedback: { vi: '1 phân tử O₂ chỉ có 2 nguyên tử O, đủ cho 2 phân tử nước. Phân tử H₂ thứ ba không có O để ghép nên còn nguyên.', en: '1 O₂ molecule has only 2 O atoms, enough for 2 water molecules. The third H₂ has no O to join, so it stays as it is.' } },
              { text: { vi: '3 phân tử H₂O, vì có 3 phân tử H₂', en: '3 H₂O molecules, because there are 3 H₂' }, feedback: { vi: '3 phân tử H₂O cần 3 nguyên tử O, nhưng chỉ có 2. Phản ứng không tạo thêm được nguyên tử O.', en: '3 H₂O would need 3 O atoms, but there are only 2. A reaction cannot make extra O atoms.' } },
              { text: { vi: '2 phân tử H₂O, phân tử H₂ thừa biến mất', en: '2 H₂O molecules; the extra H₂ disappears' }, feedback: { vi: 'Nguyên tử không biến mất. Phân tử H₂ không phản ứng vẫn còn đó, chỉ là thừa ra.', en: 'Atoms do not vanish. The H₂ molecule that did not react is still there, just left over.' } },
              { text: { vi: 'Không phản ứng, vì số phân tử không khớp', en: 'No reaction, because the numbers do not match' }, feedback: { vi: 'Các chất vẫn phản ứng với nhau cho tới khi một chất hết. Ở đây O₂ hết trước.', en: 'The substances still react until one of them runs out. Here O₂ runs out first.' } }
            ],
            explain: { vi: 'Phản ứng dừng khi một chất phản ứng đã hết. Chất còn thừa vẫn nằm đó, không biến mất.', en: 'A reaction stops when one reactant is used up. The leftover substance is still there; it does not vanish.' } },

          { id: 'p-count', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Trong phản ứng 2H₂ + O₂ → 2H₂O, vế phải có tất cả bao nhiêu nguyên tử (tính cả H và O)?', en: 'In 2H₂ + O₂ → 2H₂O, how many atoms are on the right side altogether (H and O)?' },
            answer: 6, tolerance: 0, unit: { vi: 'nguyên tử', en: 'atoms' },
            commonErrors: [
              { value: 3, feedback: { vi: 'Con mới đếm một phân tử H₂O (3 nguyên tử). Số 2 phía trước nghĩa là có 2 phân tử.', en: 'You counted just one H₂O (3 atoms). The 2 in front means 2 molecules.' } },
              { value: 2, feedback: { vi: '2 là số phân tử H₂O. Mỗi phân tử có 3 nguyên tử, nên con phải nhân lên.', en: '2 is the number of H₂O molecules. Each has 3 atoms, so multiply.' } },
              { value: 4, feedback: { vi: 'Con mới đếm nguyên tử H thôi, vẫn còn 2 nguyên tử O nữa.', en: 'You counted only the H atoms. There are 2 O atoms as well.' } }
            ],
            wrongFeedback: { vi: 'Con đếm số nguyên tử trong một phân tử H₂O, rồi nhân với số phân tử.', en: 'Count the atoms in one H₂O, then multiply by the number of molecules.' },
            explain: { vi: '2H₂O gồm 2 phân tử, mỗi phân tử có 3 nguyên tử, nên có 2 × 3 = 6. Vế trái 2H₂ + O₂ cũng có 4 + 2 = 6.', en: '2H₂O is 2 molecules of 3 atoms each: 2 × 3 = 6. The left side, 2H₂ + O₂, also has 4 + 2 = 6.' } },

          { id: 'p-signs', type: 'multi', kind: 'predict',
            prompt: { vi: 'Thấy những dấu hiệu nào thì con nên nghĩ là có thể đã có chất mới?', en: 'Which signs should make you think a new substance may have formed?' },
            options: [
              { text: { vi: 'Xuất hiện màu mới mà trước đó không có', en: 'A new colour appears that was not there before' }, correct: true, feedback: { vi: 'Màu mới thường là của chất mới, như gỉ nâu trên sắt xám.', en: 'A new colour usually belongs to a new substance, like brown rust on grey iron.' } },
              { text: { vi: 'Có chất khí thoát ra dù không đun sôi', en: 'A gas comes off without any boiling' }, correct: true, feedback: { vi: 'Khí sinh ra khi không sôi thường là chất mới, như khí carbon dioxide từ giấm và muối nở.', en: 'A gas that appears without boiling is often new, like carbon dioxide from vinegar and baking soda.' } },
              { text: { vi: 'Xuất hiện chất rắn không tan làm vẩn đục', en: 'A solid that does not dissolve makes it cloudy' }, correct: true, feedback: { vi: 'Đó là kết tủa, một chất mới sinh ra trong dung dịch.', en: 'That is a precipitate, a new substance formed in the liquid.' } },
              { text: { vi: 'Chất bị bẻ gãy thành nhiều mảnh nhỏ', en: 'The substance is broken into small pieces' }, feedback: { vi: 'Bẻ gãy chỉ đổi hình dạng, kích thước. Mảnh nhỏ vẫn là chất cũ.', en: 'Breaking only changes shape and size. The pieces are the same substance.' } },
              { text: { vi: 'Chất rắn chảy lỏng khi đun nóng', en: 'A solid melts when it is heated' }, feedback: { vi: 'Nóng chảy chỉ là đổi thể, như nước đá tan. Không có chất mới.', en: 'Melting is only a change of state, like ice melting. No new substance.' } }
            ],
            explain: { vi: 'Đổi màu, sinh khí, kết tủa, toả nhiệt hay phát sáng đều là gợi ý, còn đổi hình dạng hay đổi thể thì không. Muốn chắc chắn, con phải kiểm tra xem có chất mới hay không.', en: 'A colour change, a gas, a precipitate, heat or light are hints; a change of shape or state is not. To be sure, check whether there is a new substance.' } },

          { id: 'p-bubbles', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Nước sôi sủi bọt, còn giấm đổ vào muối nở cũng sủi bọt. Hai trường hợp này khác nhau ở đâu?', en: 'Boiling water bubbles. Vinegar poured on baking soda bubbles too. How are the two cases different?' },
            options: [
              { text: { vi: 'Bọt nước sôi là hơi nước; bọt kia là khí mới', en: 'Boiling bubbles are steam; the others are a new gas' }, correct: true, feedback: { vi: 'Hơi nước vẫn là nước, còn khí carbon dioxide là chất mới. Cùng là bọt nhưng một bên vật lí, một bên hoá học.', en: 'Steam is still water; carbon dioxide is a new substance. Both are bubbles, but one is physical and one is chemical.' } },
              { text: { vi: 'Không khác nhau, cứ có bọt là cả hai đều là phản ứng', en: 'No difference: both bubble, so both are reactions' }, feedback: { vi: 'Sủi bọt chỉ là gợi ý. Bọt nước sôi là hơi nước, không có chất mới.', en: 'Bubbles are only a hint. The bubbles in boiling water are steam: no new substance.' } },
              { text: { vi: 'Không khác nhau, bọt nào cũng chỉ là biến đổi vật lí', en: 'No difference: bubbles are always just a physical change' }, feedback: { vi: 'Bọt trong cốc giấm là khí carbon dioxide mới sinh ra, không phải hơi giấm. Đó là biến đổi hoá học.', en: 'The bubbles in the vinegar are newly made carbon dioxide, not vinegar vapour: a chemical change.' } },
              { text: { vi: 'Giấm sôi ở nhiệt độ thấp nên dễ sủi bọt hơn', en: 'Vinegar boils at a low temperature, so it bubbles more easily' }, feedback: { vi: 'Giấm ở nhiệt độ phòng không sôi. Bọt sinh ra vì giấm phản ứng với muối nở.', en: 'Vinegar at room temperature is not boiling. The bubbles come from vinegar reacting with baking soda.' } }
            ],
            explain: { vi: 'Cùng một dấu hiệu có thể đến từ biến đổi vật lí hoặc hoá học. Điều quyết định luôn là sau đó có chất mới hay không.', en: 'The same sign can come from a physical or a chemical change. The deciding question is always: is there a new substance?' } },

          /* Added 12/12/2026 (idea only from OpenSciEd Middle School Science v2.0, CC BY-NC 4.0; words and pictures our own) */
          { id: 'c8-rx-whatif-water-soda', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Đổ giấm ăn vào muối nở thì sủi bọt khí mạnh (phản ứng hoá học). Nếu thay giấm ăn bằng nước lọc nguội đổ vào muối nở, hiện tượng nào xảy ra?', en: 'Pouring vinegar onto baking soda fizzes strongly (chemical reaction). If you use cool plain water instead of vinegar, what happens?' },
            figure: { svg: picWaterSodaQ, alt: { vi: 'Cốc giấm trộn muối nở sủi bọt bên trái, mũi tên đổi sang cốc nước lọc trộn muối nở có dấu hỏi bên phải.', en: 'Left cup shows vinegar and baking soda fizzing; arrow points to a cup of water and baking soda with a question mark.' } },
            options: [
              { text: { vi: 'Muối nở tan dần, không sủi khí (biến đổi vật lí)', en: 'Baking soda dissolves gradually without fizzing (physical change)' }, correct: true, feedback: { vi: 'Đúng! Không có giấm (acid) nên không xảy ra phản ứng sinh khí mới; muối nở chỉ tan dần vào nước, là biến đổi vật lí.', en: 'Right! Without vinegar (acid), no new gas forms; baking soda simply dissolves in water, a physical change.' } },
              { text: { vi: 'Vẫn sủi bọt khí mạnh giống hệt khi đổ giấm', en: 'It fizzes just as strongly as with vinegar' }, feedback: { vi: 'Bọt khí carbon dioxide chỉ sinh ra khi muối nở phản ứng với acid trong giấm, không xảy ra với nước lọc nguội.', en: 'Carbon dioxide bubbles form when baking soda reacts with vinegar\'s acid, not with plain cool water.' } },
              { text: { vi: 'Muối nở biến mất nên đã thành chất mới', en: 'Baking soda disappears, so it became a new substance' }, feedback: { vi: 'Muối nở chỉ tan, các hạt xen vào giữa nước. Không có khí mới nên không có chất mới.', en: 'Baking soda only dissolves, with its particles mixing into the water. No new gas forms, so there is no new substance.' } }
            ],
            explain: { vi: 'Thay giấm bằng nước lọc nguội thì không có phản ứng tạo khí mới; quá trình hoà tan là biến đổi vật lí.', en: 'Replacing vinegar with cool water produces no new gas; dissolving is a physical change.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Biến đổi hoá học diễn ra quanh con mỗi ngày, từ trong bếp, ngoài sân cho đến trong động cơ xe máy.', en: 'Chemical changes happen around you every day: in the kitchen, in the yard, inside a motorbike engine.' },
        figure: { svg: picMethane, alt: { vi: 'Mô hình quả cầu: một phân tử CH₄ và hai phân tử O₂ biến thành một phân tử CO₂ và hai phân tử H₂O.', en: 'Ball model: one CH₄ molecule and two O₂ molecules become one CO₂ molecule and two H₂O molecules.' } },
        questions: [
          { id: 'a-methane', type: 'mcq', kind: 'connect',
            figure: { svg: picMethane, alt: { vi: 'Mô hình quả cầu nối cấu tạo phân tử (Hoá 7) với phản ứng cháy methane: CH₄ + 2O₂ → CO₂ + 2H₂O, hai vế đều có 1 C, 4 H, 4 O.', en: 'Ball model linking Grade 7 molecules to methane burning: CH₄ + 2O₂ → CO₂ + 2H₂O, both sides have 1 C, 4 H, 4 O.' } },
            prompt: { vi: 'Hình trên là khí methane (có trong biogas) đang cháy: CH₄ + 2O₂ → CO₂ + 2H₂O. Vế trái có 1 C, 4 H, 4 O. Vế phải có những gì?', en: 'The picture shows methane (found in biogas) burning: CH₄ + 2O₂ → CO₂ + 2H₂O. The left side has 1 C, 4 H, 4 O. What is on the right?' },
            options: [
              { text: { vi: 'Vẫn 1 C, 4 H, 4 O như vế trái', en: 'Still 1 C, 4 H, 4 O, like the left' }, correct: true, feedback: { vi: 'CO₂ có 1 C và 2 O; 2H₂O có 4 H và 2 O. Tổng là 1 C, 4 H, 4 O.', en: 'CO₂ has 1 C and 2 O; 2H₂O has 4 H and 2 O. Total: 1 C, 4 H, 4 O.' } },
              { text: { vi: '1 C, 2 H, 3 O, đếm theo CO₂ và H₂O', en: '1 C, 2 H, 3 O, counting CO₂ and H₂O' }, feedback: { vi: 'Con quên mất hệ số 2 trước H₂O rồi. Có 2 phân tử nước nên phải là 4 H và 2 O.', en: 'You forgot the 2 in front of H₂O. There are 2 water molecules: 4 H and 2 O.' } },
              { text: { vi: 'Ít hơn, vì một phần nguyên tử đã cháy hết', en: 'Fewer, because some atoms burned away' }, feedback: { vi: 'Cháy là phá liên kết cũ rồi tạo liên kết mới, chứ nguyên tử không bị cháy mất.', en: 'Burning breaks bonds and makes new ones. Atoms do not burn away.' } },
              { text: { vi: 'Nhiều hơn, vì có thêm oxygen từ không khí', en: 'More, because extra oxygen comes from the air' }, feedback: { vi: 'Oxygen từ không khí chính là 2O₂ đã tính ở vế trái rồi.', en: 'The oxygen from the air is the 2O₂ already counted on the left.' } }
            ],
            explain: { vi: 'Con nhớ đếm theo cả hệ số lẫn chỉ số, giống cách tính khối lượng phân tử ở lớp 7. Hai vế luôn có số nguyên tử mỗi loại bằng nhau.', en: 'Count with both coefficients and subscripts, as when you worked out molecular masses in grade 7. Both sides always have the same atoms of each kind.' } },

          { id: 'a-rust', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Vì sao người ta sơn cánh cổng sắt để chống gỉ?', en: 'Why do people paint an iron gate to stop it rusting?' },
            options: [
              { text: { vi: 'Sơn ngăn sắt tiếp xúc với nước và oxygen', en: 'Paint keeps water and oxygen away from the iron' }, correct: true, feedback: { vi: 'Sắt chỉ gỉ khi gặp cả nước và oxygen. Lớp sơn ngăn sắt tiếp xúc với nước và oxygen nên phản ứng không xảy ra.', en: 'Iron rusts only when it meets both water and oxygen. The paint blocks them, so the reaction cannot happen.' } },
              { text: { vi: 'Sơn làm sắt cứng hơn nên không gỉ được', en: 'Paint makes the iron harder so it cannot rust' }, feedback: { vi: 'Độ cứng không quyết định sắt có gỉ hay không. Gỉ là phản ứng của sắt với nước và oxygen.', en: 'Hardness does not decide rusting. Rust is a reaction of iron with water and oxygen.' } },
              { text: { vi: 'Sơn biến sắt thành một chất khác không bao giờ gỉ', en: 'Paint turns the iron into a substance that never rusts' }, feedback: { vi: 'Sơn chỉ phủ bên ngoài, sắt bên dưới vẫn là sắt. Cạo sơn đi, chỗ đó lại gỉ.', en: 'Paint only coats the outside; the iron under it is still iron. Scrape the paint off and that spot rusts again.' } },
              { text: { vi: 'Sơn giữ cho sắt luôn ấm, nên không gỉ', en: 'Paint keeps the iron warm, so it does not rust' }, feedback: { vi: 'Sơn không giúp giữ ấm, mà chỉ chắn nước và không khí khỏi bề mặt sắt.', en: 'Paint does not keep anything warm. What it does is block water and air.' } }
            ],
            explain: { vi: 'Muốn ngăn một phản ứng, ta chỉ cần giữ cho các chất phản ứng không gặp nhau. Sơn phủ, bôi dầu mỡ hay giữ khô ráo đều có tác dụng đó.', en: 'To stop a reaction, keep the reactants apart. Paint, grease and keeping things dry all do this.' } },

          { id: 'a-kiln', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Lò nung vôi phải đốt than liên tục nhiều ngày. Nếu tắt lửa giữa chừng, việc nung đá vôi sẽ ra sao?', en: 'A lime kiln must burn coal for days without stopping. If the fire goes out halfway, what happens to the limestone?' },
            options: [
              { text: { vi: 'Dừng lại, vì phản ứng này cần nhận nhiệt', en: 'It stops, because this reaction needs heat' }, correct: true, feedback: { vi: 'Nung đá vôi là phản ứng thu nhiệt nên chỉ xảy ra khi có nhiệt cung cấp liên tục.', en: 'Heating limestone is endothermic: it only goes on while heat keeps coming in.' } },
              { text: { vi: 'Vẫn tiếp tục, vì phản ứng đã bắt đầu rồi', en: 'It carries on, because it has already started' }, feedback: { vi: 'Phản ứng thu nhiệt không tự duy trì được. Ngừng cấp nhiệt là phản ứng dừng ngay, dù đã bắt đầu.', en: 'An endothermic reaction does not keep itself going. No more heat, and it stops, even after starting.' } },
              { text: { vi: 'Nhanh hơn, vì đá vôi tự toả nhiệt khi nung', en: 'It speeds up, because limestone gives out heat' }, feedback: { vi: 'Khi nung, đá vôi không toả nhiệt mà cần nhận nhiệt. Vì thế người ta mới phải đốt than liên tục.', en: 'Limestone takes heat in when heated; it does not give heat out. That is why the coal must keep burning.' } }
            ],
            explain: { vi: 'Phản ứng thu nhiệt cần nguồn nhiệt suốt quá trình. Phản ứng toả nhiệt (như than cháy) lại tự toả nhiệt ra, nên người ta dùng làm nguồn nhiệt.', en: 'An endothermic reaction needs a heat source the whole time. An exothermic one (like coal burning) gives out heat itself, so it is used as the heat source.' } },

          { id: 'a-egg-lard', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Trứng luộc để nguội vẫn chín, không sống lại. Mỡ lợn để nguội thì đông trắng, đun lên lại chảy. Biến đổi nào là hoá học?', en: 'A boiled egg stays cooked when it cools; it never turns raw again. Pork fat sets white when cool and melts again when heated. Which is a chemical change?' },
            options: [
              { text: { vi: 'Trứng chín là hoá học; mỡ đông là vật lí', en: 'The egg cooking is chemical; the fat setting is physical' }, correct: true, feedback: { vi: 'Trứng chín tạo chất mới nên không trở lại như cũ được. Mỡ chỉ đổi qua lại giữa thể lỏng và thể rắn, vẫn là mỡ.', en: 'Cooking the egg makes new substances and cannot be undone. The fat only goes between liquid and solid; it is still fat.' } },
              { text: { vi: 'Cả hai đều là hoá học, vì đều đổi màu', en: 'Both are chemical, because both change colour' }, feedback: { vi: 'Mỡ đông trắng chỉ là đổi thể, đun lại thì chảy trong như cũ. Đổi màu chỉ là gợi ý.', en: 'The fat turning white is only a change of state: heat it and it is clear again. Colour is only a hint.' } },
              { text: { vi: 'Cả hai đều là vật lí, vì đều do nhiệt độ', en: 'Both are physical, because both depend on temperature' }, feedback: { vi: 'Nhiệt gây ra cả hai loại biến đổi. Trứng chín không trở lại thành trứng sống được vì đã có chất mới.', en: 'Heat causes both kinds of change. A cooked egg cannot become raw again: new substances formed.' } },
              { text: { vi: 'Mỡ đông là hoá học; trứng chín là vật lí', en: 'The fat setting is chemical; the egg cooking is physical' }, feedback: { vi: 'Con nhầm ngược rồi. Mỡ đông rồi đun lên lại chảy như cũ, còn trứng chín thì không quay lại được.', en: 'The other way round. The fat sets and melts back again; the cooked egg cannot go back.' } }
            ],
            explain: { vi: 'Có một mẹo nhỏ là biến đổi vật lí thường dễ trở lại như cũ (đông rồi chảy, tan rồi cô cạn), còn biến đổi hoá học thì thường không.', en: 'A tip: physical changes are usually easy to reverse (set then melt, dissolve then dry). Chemical changes usually are not.' } }
        ],
        mission: { vi: 'Con làm cùng bố mẹ nhé: cho một thìa muối nở (baking soda) vào cốc, rồi rót từ từ vài thìa giấm ăn. Quan sát bọt khí và sờ nhẹ vào thành cốc. Con thấy dấu hiệu nào? Bọt ấy là chất cũ hay chất mới? Nhớ đừng nếm hỗn hợp.', en: 'With a parent: put a spoon of baking soda in a glass, then slowly pour in a few spoons of vinegar. Watch the bubbles and gently touch the side of the glass. Which signs do you notice? Are the bubbles an old substance or a new one? Do not taste the mixture.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'phys-chem', front: { vi: 'Làm sao phân biệt biến đổi vật lí và biến đổi hoá học?', en: 'How do you tell a physical change from a chemical change?' },
            back: { vi: 'Con hãy hỏi xem sau đó có chất mới không. Không có là biến đổi vật lí (đổi thể, hình dạng, hoà tan), còn có là biến đổi hoá học (cháy, gỉ, chín).', en: 'Ask: is there a new substance afterwards? No: physical (state, shape, dissolving). Yes: chemical (burning, rusting, cooking).' } },
          { id: 'sugar-myth', front: { vi: 'Đường tan trong nước có phải là phản ứng hoá học không? Vì sao?', en: 'Is sugar dissolving in water a chemical reaction? Why?' },
            back: { vi: 'Không. Nước vẫn ngọt, cô cạn lại thu được đường. Đường không biến thành chất khác.', en: 'No. The water tastes sweet and drying it gives the sugar back. The sugar has not become anything else.' } },
          { id: 'inside', front: { vi: 'Trong phản ứng hoá học, điều gì thay đổi và điều gì giữ nguyên?', en: 'In a chemical reaction, what changes and what stays the same?' },
            back: { vi: 'Liên kết giữa các nguyên tử thay đổi, nên có phân tử mới. Số nguyên tử mỗi loại giữ nguyên.', en: 'The bonds between atoms change, so new molecules form. The number of atoms of each kind stays the same.' },
            figure: { svg: picCount, alt: { vi: '2H₂ + O₂ → 2H₂O: mỗi vế 4 H và 2 O.', en: '2H₂ + O₂ → 2H₂O: 4 H and 2 O on each side.' } } },
          { id: 'water-count', front: { vi: 'Trong 2H₂ + O₂ → 2H₂O, mỗi vế có bao nhiêu nguyên tử H và O?', en: 'In 2H₂ + O₂ → 2H₂O, how many H and O atoms are on each side?' },
            back: { vi: 'Mỗi vế có 4 nguyên tử H và 2 nguyên tử O.', en: 'Each side has 4 H atoms and 2 O atoms.' } },
          { id: 'signs', front: { vi: 'Kể bốn dấu hiệu cho thấy có thể đã có phản ứng hoá học.', en: 'Name four signs that a chemical reaction may have happened.' },
            back: { vi: 'Đổi màu, sinh ra chất khí, có kết tủa, toả nhiệt hoặc phát sáng.', en: 'A colour change, a gas forming, a precipitate, heat or light given out.' } },
          { id: 'bubbles-myth', front: { vi: 'Vì sao không thể chỉ thấy sủi bọt là kết luận có phản ứng?', en: 'Why can you not decide there is a reaction just because you see bubbles?' },
            back: { vi: 'Nước sôi cũng sủi bọt, nhưng bọt đó là hơi nước. Con phải xem chất khí đó có phải chất mới không.', en: 'Boiling water bubbles too, but the bubbles are steam. You must ask whether the gas is a new substance.' } },
          { id: 'exo-endo', front: { vi: 'Phản ứng toả nhiệt và thu nhiệt khác nhau thế nào? Cho mỗi loại một ví dụ.', en: 'How do exothermic and endothermic reactions differ? Give an example of each.' },
            back: { vi: 'Phản ứng toả nhiệt giải phóng nhiệt ra ngoài, như than cháy. Phản ứng thu nhiệt phải nhận nhiệt suốt quá trình, như nung đá vôi.', en: 'Exothermic gives out heat, like burning coal. Endothermic must take in heat all the way, like heating limestone.' } },
          { id: 'to-bonds', front: { vi: 'Bài liên kết hoá học ở lớp 7 giúp con hiểu phản ứng như thế nào?', en: 'How does the grade 7 lesson on chemical bonds help you understand reactions?' },
            back: { vi: 'Liên kết là lực giữ các nguyên tử với nhau. Phản ứng là phá liên kết cũ và tạo liên kết mới.', en: 'Bonds are what hold atoms together. A reaction breaks old bonds and makes new ones.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("c8-reactions", [
 {
  "q": "c-dry",
  "img": "clothes-drying-sun",
  "h": 225,
  "alt": {
   "vi": "Ba chiếc áo sơ mi vải bông mới giặt còn ướt được phơi trên móc dọc dây phơi ngoài sân nhà đầy nắng ở Việt Nam.",
   "en": "Three freshly washed damp cotton shirts hanging on an outdoor clothesline in a bright sunny Vietnamese courtyard."
  }
 },
 {
  "q": "c-baking",
  "img": "baked-sponge-cake",
  "h": 225,
  "alt": {
   "vi": "Một chiếc bánh bông lan mới nướng nở vàng đặt trong khuôn kim loại tròn cạnh bát sứ nhỏ đựng bột muối nở trên bàn bếp.",
   "en": "A fluffy golden freshly baked sponge cake in a round metal pan beside a small ceramic bowl of white baking powder on a kitchen counter."
  }
 },
 {
  "q": "p-bubbles",
  "img": "bubbling-beaker-and-pot",
  "h": 225,
  "alt": {
   "vi": "Một cốc thuỷ tinh chứa chất lỏng đang sủi bọt trắng đặt cạnh một chiếc nồi nhỏ đựng nước trong đang sôi lăn tăn trên bàn thí nghiệm.",
   "en": "A clear glass beaker of liquid fizzing with tiny white bubbles beside a small pot of simmering clear water on a lab bench."
  }
 },
 {
  "q": "a-rust",
  "img": "painted-iron-gate",
  "h": 225,
  "alt": {
   "vi": "Một cánh cổng sắt uốn vừa được sơn phủ lớp sơn xanh đậm đứng khép dọc bức tường sân nhà ở Việt Nam.",
   "en": "A freshly painted dark green wrought-iron courtyard gate standing closed along a sunny wall at a Vietnamese family home."
  }
 },
 {
  "q": "a-kiln",
  "img": "brick-lime-kiln",
  "h": 225,
  "alt": {
   "vi": "Một lò nung vôi xây bằng gạch đỏ truyền thống ở vùng quê Việt Nam, gần chân lò có các đống đá vôi màu xám nhạt xếp gọn.",
   "en": "A traditional red brick lime kiln outdoors in the Vietnamese countryside with piles of pale gray limestone rocks stacked nearby."
  }
 },
 {
  "q": "a-egg-lard",
  "img": "boiled-egg-and-lard",
  "h": 225,
  "alt": {
   "vi": "Một quả trứng gà luộc chín bóc vỏ bổ đôi đặt trên đĩa sứ trắng, bên cạnh là bát sứ nhỏ đựng mỡ lợn đã đông trắng trên bàn bếp.",
   "en": "A peeled boiled chicken egg cut in half on a white plate beside a small bowl of solid white pork lard on a kitchen table."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
