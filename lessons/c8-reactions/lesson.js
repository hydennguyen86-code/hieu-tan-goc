/* c8-reactions - Biến đổi vật lí, biến đổi hoá học, phản ứng hoá học (Science 8, Chapter I).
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
  /* Labels: Vietnamese and shared text at least 21, English at least 18 (KL.svg.t draws English at 0.8, so a two-language label is 23). */
  function lab(x, y, vi, en, color, size) { return T(x, y, vi, en, { size: size || 23, weight: 700, fill: color || INK }); }
  /** Text that is the same in both languages. */
  function one(x, y, s, color, size) { return T(x, y, s, s, { size: size || 21, weight: 800, fill: color || INK }); }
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

  /** Gas delivery tube of bent glass, its end under the liquid. */
  function gasTube(cx) {
    var d = 'M' + (cx - 78) + ',28 L' + (cx - 14) + ',28 Q' + cx + ',28 ' + cx + ',42 L' + cx + ',150';
    return '<path d="' + d + '" fill="none" stroke="#475569" stroke-width="11" stroke-linecap="butt"/><path d="' + d + '" fill="none" stroke="#f1f5f9" stroke-width="6" stroke-linecap="butt"/>';
  }

  /* ---------------- hook ---------------- */
  var picHook = pic(
    icon('sugar-dissolve', 4, 14, 0.48) + icon('sugar-caramel', 200, 14, 0.48) +
    '<line x1="200" y1="16" x2="200" y2="216" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="6 6"/>' +
    lab(100, 148, 'Đường + nước', 'Sugar + water') + lab(300, 148, 'Đường đun nóng', 'Heated sugar') +
    one(100, 212, '?', PURPLE, 32) + one(300, 212, '?', PURPLE, 32), 228);

  /* ---------------- why: chain 1 (physical or chemical?) ---------------- */
  var picIce = pic(
    icon('ice-melt', 80, 0, 0.6) +
    mol('H2O', 60, 150) + mol('H2O', 140, 150) + mol('H2O', 60, 202) + mol('H2O', 140, 202) +
    mol('H2O', 246, 148) + mol('H2O', 338, 142) + mol('H2O', 276, 206) + mol('H2O', 354, 200) +
    '<line x1="200" y1="128" x2="200" y2="230" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 5"/>' +
    lab(200, 262, 'Hai bên đều là phân tử H₂O', 'Both sides: H₂O molecules', TEAL), 298);

  var picSalt = pic(
    icon('salt-dissolve', 0, 4, 0.62) + arrow(248, 66, 272, 66) +
    '<ellipse cx="324" cy="96" rx="50" ry="14" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
    D.grains([[306, 92, 0], [318, 96, 20], [332, 90, 40], [342, 97, 10], [314, 100, 30], [328, 101, 0]]) +
    D.steam(310, 70) + D.steam(338, 70) +
    lab(124, 144, 'nước mặn', 'salty water') + lab(312, 144, 'khô: còn muối', 'dry: salt is left') +
    lab(200, 204, 'Muối vẫn là muối', 'Salt is still salt', TEAL), 240);

  var picPaper = pic(
    icon('cut-paper', 0, 10, 0.5) + icon('burn-paper', 0, 134, 0.5) +
    '<line x1="14" y1="126" x2="386" y2="126" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 5"/>' +
    lab(300, 32, 'vẫn là giấy', 'still paper') + lab(300, 86, 'vật lí', 'physical', TEAL) +
    lab(300, 158, 'tro và khói', 'ash and smoke') + lab(300, 212, 'hoá học', 'chemical', ORANGE), 248);

  var picNail = pic(
    icon('iron-rust', 50, 0, 0.75) +
    lab(104, 158, 'sắt: xám, cứng', 'iron: grey, hard') + lab(294, 158, 'gỉ: nâu, xốp', 'rust: brown, crumbly', ORANGE) +
    lab(200, 218, 'Gỉ sắt là chất mới', 'Rust is a new substance', ORANGE), 254);

  var picTwoCols = pic(
    box(8, 8, 188, 372, TEAL) + box(204, 8, 188, 372, ORANGE) +
    lab(102, 38, 'Vật lí', 'Physical change', TEAL) + lab(298, 38, 'Hoá học', 'Chemical change', ORANGE) +
    icon('ice-melt', 22, 74, 0.4) + icon('cut-paper', 22, 156, 0.4) + icon('salt-dissolve', 22, 238, 0.4) +
    icon('burn-paper', 218, 74, 0.4) + icon('iron-rust', 218, 156, 0.4) + icon('egg-cook', 218, 238, 0.4) +
    lab(102, 344, 'chất cũ', 'same substance', TEAL) + lab(298, 344, 'chất mới', 'new substance', ORANGE), 388);

  /* ---------------- why: chain 2 (inside a reaction): 2 H2 + O2 -> 2 H2O, 4 H and 2 O on each side ---------------- */
  var picReact = pic(
    box(14, 24, 196, 106, '#cbd5e1') + box(252, 24, 134, 106, '#cbd5e1') +
    mol('H2', 70, 77) + mol('H2', 154, 77) + one(231, 87, '+', MUTED, 30) + mol('O2', 319, 77) +
    lab(112, 162, '2 phân tử H₂', '2 H₂ molecules') + lab(314, 162, '1 phân tử O₂', '1 O₂ molecule') +
    lab(200, 220, 'Chất phản ứng', 'Reactants', TEAL), 256);

  var picBreak = pic(
    ball(58, 40, 'H') + ball(122, 40, 'H') + crack(90, 40) +
    ball(58, 100, 'H') + ball(122, 100, 'H') + crack(90, 100) +
    ball(250, 70, 'O') + ball(330, 70, 'O') + crack(290, 70) +
    lab(90, 150, '4 nguyên tử H', '4 H atoms') + lab(290, 150, '2 nguyên tử O', '2 O atoms') +
    lab(200, 208, 'Liên kết cũ bị phá vỡ', 'The old bonds break', RED), 244);

  var picJoin = pic(
    box(40, 24, 140, 106, '#86efac') + box(220, 24, 140, 106, '#86efac') +
    mol('H2O', 110, 77) + mol('H2O', 290, 77) +
    lab(200, 162, '2 phân tử H₂O', '2 H₂O molecules') +
    lab(200, 220, 'Liên kết mới: sản phẩm', 'New bonds: the product', GREEN), 256);

  var picCount = pic(
    one(200, 30, '2H₂ + O₂ → 2H₂O', INK, 23) +
    box(8, 46, 172, 140, '#cbd5e1') + box(220, 46, 172, 140, '#86efac') +
    mol('H2', 55, 86) + mol('H2', 133, 86) + mol('O2', 94, 148) +
    arrow(186, 116, 214, 116) +
    mol('H2O', 266, 118) + mol('H2O', 346, 118) +
    one(94, 214, '4 H · 2 O', TEAL, 23) + one(306, 214, '4 H · 2 O', TEAL, 23) +
    lab(200, 254, 'Số nguyên tử không đổi', 'Atom counts: unchanged'), 290);

  var picWordEq = pic(
    box(8, 16, 178, 126, TEAL, '#f0fdfa') + box(226, 16, 166, 126, GREEN, '#f0fdf4') +
    lab(97, 46, 'khí hydrogen', 'hydrogen') + lab(97, 102, '+ khí oxygen', '+ oxygen') +
    arrow(190, 79, 220, 79) + lab(309, 78, 'nước', 'water', INK, 26) +
    lab(97, 174, 'chất phản ứng', 'reactants', TEAL) + lab(309, 174, 'sản phẩm', 'product', GREEN), 210);

  /* ---------------- why: chain 3 (signs) ---------------- */
  var picEgg = pic(icon('egg-cook', 40, 0, 0.8) + lab(200, 180, 'Đổi màu: trong → trắng đục', 'Colour change: clear → white', ORANGE), 216);
  var picGas = pic(icon('vinegar-soda', 40, 0, 0.8) + lab(200, 180, 'Sinh ra chất khí', 'A gas forms', ORANGE), 216);
  var picPrecip = pic(
    glass(100, 50, 170, 80, '#e0f2fe') + gasTube(100) +
    D.bubbles([[88, 158, 4], [116, 146, 6], [84, 132, 5], [118, 120, 5], [86, 104, 4]]) +
    arrow(165, 110, 235, 110) + cloudyGlass(300) +
    lab(200, 204, 'Kết tủa: nước vẩn đục', 'A precipitate: cloudy water', ORANGE), 240);
  var picFire = pic(
    candle(110, 176) + rays(110, 80, 34, 48) + campfire(290, 172) + rays(290, 104, 50, 64) +
    lab(200, 210, 'Toả nhiệt và phát sáng', 'Gives out heat and light', ORANGE), 246);
  var picBoil = pic(icon('boil-water', 40, 0, 0.8) +
    lab(200, 184, 'Bọt là hơi nước: vẫn là nước', 'Bubbles of steam: still water', BLUE), 220);

  /* ---------------- why: chain 4 (energy) ---------------- */
  var picExo = pic(
    '<rect x="140" y="58" width="120" height="58" rx="8" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/><rect x="146" y="70" width="108" height="40" rx="5" fill="#bfdbfe"/>' +
    '<path d="M140,66 L122,66 M260,66 L278,66" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>' +
    flame(170, 152, 28, '#60a5fa') + flame(200, 152, 32, '#60a5fa') + flame(230, 152, 28, '#60a5fa') +
    '<rect x="150" y="152" width="100" height="12" rx="4" fill="#475569"/>' +
    arrow(150, 134, 80, 120, RED, 4) + arrow(250, 134, 320, 120, RED, 4) + arrow(160, 150, 90, 168, RED, 4) + arrow(240, 150, 310, 168, RED, 4) +
    lab(60, 60, 'nhiệt', 'heat', RED) + lab(340, 60, 'nhiệt', 'heat', RED) +
    lab(200, 206, 'Toả nhiệt: nhiệt đi ra', 'Exothermic: heat goes out', RED), 242);
  var picEndo = pic(
    kiln(200, 144) + heatIn(200, 144) +
    lab(60, 38, 'nhiệt', 'heat', RED) + lab(340, 38, 'nhiệt', 'heat', RED) +
    lab(200, 212, 'Thu nhiệt: nhiệt đi vào', 'Endothermic: heat goes in', BLUE), 248);
  function coal(cx, cy) {
    return '<path d="M' + (cx - 34) + ',' + (cy + 14) + ' L' + (cx - 26) + ',' + (cy - 6) + ' L' + (cx - 8) + ',' + (cy - 12) + ' L' + (cx + 6) + ',' + (cy - 2) + ' L' + (cx + 22) + ',' + (cy - 10) + ' L' + (cx + 34) + ',' + (cy + 14) + ' Z" fill="#1f2937" stroke="#000" stroke-width="2"/>';
  }
  var picFuels = pic(
    coal(70, 88) + flame(70, 76, 40) +
    '<rect x="172" y="40" width="56" height="64" rx="8" fill="' + RED + '" stroke="' + INK + '" stroke-width="2.5"/><rect x="186" y="28" width="18" height="12" fill="' + INK + '"/><path d="M178,56 L222,56" stroke="#fff" stroke-width="3"/>' +
    '<rect x="296" y="36" width="68" height="72" rx="20" fill="#93c5fd" stroke="' + INK + '" stroke-width="2.5"/><rect x="318" y="24" width="24" height="14" rx="3" fill="' + INK + '"/>' +
    lab(70, 140, 'than', 'coal') + lab(200, 140, 'xăng, dầu', 'petrol, oil') + lab(330, 140, 'gas', 'cooking gas') +
    lab(200, 200, 'Nấu ăn, chạy xe, phát điện', 'Cooking, engines, power', RED), 236);

  /* ---------------- summary ---------------- */
  var picSigns = pic(
    icon('egg-cook', 6, 6, 0.46) + icon('vinegar-soda', 206, 6, 0.46) +
    '<g transform="translate(6 142) scale(0.46)">' + glass(100, 50, 170, 80, '#e0f2fe') + arrow(165, 110, 235, 110) + cloudyGlass(300) + '</g>' +
    '<g transform="translate(240 140) scale(0.6)">' + candle(100, 160) + rays(100, 64, 34, 48) + '</g>' +
    lab(100, 116, 'đổi màu', 'colour change', ORANGE) + lab(300, 116, 'sinh khí', 'gas forms', ORANGE) +
    lab(100, 264, 'kết tủa', 'precipitate', ORANGE) + lab(300, 264, 'nóng, sáng', 'heat, light', ORANGE) +
    '<line x1="200" y1="10" x2="200" y2="290" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 5"/>', 300);

  var picHeat = pic(
    '<g transform="translate(0 2)">' + candle(100, 170) + heatOut(100, 96) + '</g>' +
    '<g transform="translate(238 46) scale(0.62)">' + kiln(100, 160) + heatIn(100, 160) + '</g>' +
    '<line x1="200" y1="10" x2="200" y2="228" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 5"/>' +
    lab(100, 204, 'toả nhiệt', 'exothermic', RED) + lab(300, 204, 'thu nhiệt', 'endothermic', BLUE), 240);

  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 736" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="736" rx="16" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4"><path d="M102,206 L130,228 M298,206 L270,228 M130,292 L102,314 M270,292 L298,314 M200,292 L200,552"/></g>';
    s += box(8, 8, 188, 198, TEAL) + lab(102, 36, 'Vật lí', 'Physical', TEAL) + icon('ice-melt', 22, 72, 0.4) + lab(102, 172, 'chất cũ', 'same substance', TEAL);
    s += box(204, 8, 188, 198, ORANGE) + lab(298, 36, 'Hoá học', 'Chemical', ORANGE) + icon('burn-paper', 218, 72, 0.4) + lab(298, 172, 'chất mới', 'new substance', ORANGE);
    s += '<rect x="50" y="228" width="300" height="64" rx="18" fill="#ccfbf1" stroke="' + TEAL + '" stroke-width="4"/>' +
      T(200, 254, 'PHẢN ỨNG HOÁ HỌC', 'CHEMICAL REACTION', { size: 23, weight: 800, fill: '#134e4a' });
    /* middle-left: 2 H2 + O2 -> 2 H2O with small balls, no letters: 4 H and 2 O on each side */
    var y = 408, bl = ball(22, y - 14, 'H', false, 7) + ball(35, y - 14, 'H', false, 7) + ball(22, y + 14, 'H', false, 7) + ball(35, y + 14, 'H', false, 7) +
      ball(58, y, 'O', false, 9) + ball(73, y, 'O', false, 9) + arrow(86, y, 100, y, MUTED, 3);
    [122, 166].forEach(function (x) {
      var a = D.polar(x, y, 13, 217.75), b = D.polar(x, y, 13, 322.25);
      bl += ball(a.x, a.y, 'H', false, 7) + ball(b.x, b.y, 'H', false, 7) + ball(x, y, 'O', false, 9);
    });
    s += box(8, 314, 188, 224, PURPLE) + lab(102, 344, 'Đủ nguyên tử', 'Atoms all stay', PURPLE) + bl +
      one(102, 458, '4 H · 2 O', PURPLE, 23) + lab(102, 490, 'mỗi bên', 'each side', PURPLE);
    s += box(204, 314, 188, 224, ORANGE) + lab(298, 344, 'Dấu hiệu', 'Signs', ORANGE) +
      icon('vinegar-soda', 206, 378, 0.26) + '<g transform="translate(300 374) scale(0.3)">' + cloudyGlass(100) + '</g>' +
      lab(298, 446, 'màu, khí', 'colour, gas', ORANGE) + lab(298, 500, 'kết tủa', 'precipitate', ORANGE);
    s += box(8, 552, 384, 176, RED) +
      '<g transform="translate(45 558) scale(0.55)">' + candle(100, 170) + heatOut(100, 96) + '</g>' +
      '<g transform="translate(250 556) scale(0.5)">' + kiln(100, 160) + heatIn(100, 160) + '</g>' +
      lab(100, 688, 'Toả nhiệt', 'Exothermic', RED) + lab(300, 688, 'Thu nhiệt', 'Endothermic', BLUE);
    return s + '</svg>';
  })();

  /* ---------------- apply: methane burning, CH4 + 2 O2 -> CO2 + 2 H2O (1 C, 4 H, 4 O on each side) ---------------- */
  var picMethane = pic(
    one(200, 30, 'CH₄ + 2O₂ → CO₂ + 2H₂O', INK, 22) +
    box(8, 46, 172, 150, '#cbd5e1') + box(220, 46, 172, 150, '#86efac') +
    mol('CH4', 54, 121) + mol('O2', 132, 86) + mol('O2', 132, 156) +
    arrow(186, 121, 214, 121) +
    mol('CO2', 306, 80) + mol('H2O', 264, 150) + mol('H2O', 348, 150) +
    lab(200, 228, 'Khí methane cháy', 'Methane burning', ORANGE), 264);
  /* a-methane: the reactants only (one molecule of each kind), the products are the question */
  /* H2S, bent like water; S is drawn here because the lab has no sulfur */
  function molH2S(cx, cy) {
    var a = D.polar(cx, cy - 6, 29, 224), b = D.polar(cx, cy - 6, 29, 316);
    return ball(a.x, a.y, 'H') + ball(b.x, b.y, 'H') +
      '<circle class="atom atom-S" cx="' + cx + '" cy="' + (cy - 6) + '" r="18" fill="#fde68a" stroke="#a16207" stroke-width="2.5"/>' + one(cx, cy + 1.5, 'S', '#a16207');
  }
  var picH2S = pic(
    one(200, 32, 'H₂S + O₂ → ?', INK, 23) +
    box(8, 48, 172, 116, '#cbd5e1') + box(220, 48, 172, 116, '#86efac') +
    molH2S(54, 106) + mol('O2', 134, 106) + arrow(186, 106, 214, 106) + one(306, 122, '?', PURPLE, 46) +
    lab(200, 196, 'Khí H₂S cháy', 'H₂S gas burning', ORANGE), 232);

  /* Added 12/12/2026 (idea only from OpenSciEd Middle School Science v2.0, CC BY-NC 4.0; words and pictures our own) */
  /* What-if after p-bubbles: vinegar + baking soda fizzes (left); the same spoon of baking soda over plain water (right)
   * is drawn before it is tipped in, with only a "?": no bubbles and no dissolved look, so the answer is not shown. */
  var picWaterSodaQ = pic(
    lab(200, 30, 'Đổi giấm → nước', 'Vinegar → water', PURPLE) +
    '<g transform="translate(0 16)">' + glass(96, 60, 170, 92, '#fef9c3') +
    D.bubbles([[80, 150, 6], [98, 132, 8], [114, 152, 5], [106, 110, 6], [84, 116, 5]], '#a16207') +
    D.bubbles([[78, 84, 8], [96, 76, 10], [114, 82, 8]], '#a16207') +
    arrow(168, 115, 232, 115, MUTED, 4) +
    glass(304, 60, 170, 92, '#e0f2fe') + D.spoon(316, 46, -8) + D.grains([[310, 44, 0], [320, 42, 20], [326, 48, 40], [314, 50, 10]]) +
    one(304, 142, '?', ORANGE, 30) + '</g>' +
    lab(96, 218, 'Giấm + muối nở', 'Vinegar + soda') + lab(304, 218, 'Nước + muối nở', 'Water + soda', ORANGE), 254);

  KL.registerLesson({
    id: 'c8-reactions',
    version: 7,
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
          { text: { vi: 'Cả hai trường hợp', en: 'In both' } },
          { text: { vi: 'Chỉ trong cốc nước', en: 'Only in the water' } },
          { text: { vi: 'Chỉ trên chảo nóng', en: 'Only in the hot pan' } },
          { text: { vi: 'Không trường hợp nào', en: 'In neither' } }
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
            prompt: { vi: 'Áo ướt phơi nắng thì khô. An nói: "Nước trên áo đã thành chất khác." Điều nào cho thấy An sai?', en: 'Wet shirts dry in the sun. An says: "The water on them has become another substance." What shows An is wrong?' },
            options: [
              { text: { vi: 'Hơi từ áo gặp lạnh lại đọng thành nước', en: 'Vapour from the shirts condenses back to water' }, correct: true,
                feedback: { vi: 'Làm lạnh mà lại được nước thì hơi đó vẫn là nước: biến đổi vật lí.', en: 'Cool it and you get water again, so the vapour was still water: a physical change.' } },
              { text: { vi: 'Áo khô nhẹ hơn lúc áo còn ướt sũng', en: 'The dry shirts are lighter than the wet ones' },
                feedback: { vi: 'Áo nhẹ đi cho biết nước đã rời áo, chưa cho biết nước có thành chất khác không.', en: 'Lighter shirts tell you the water left, not whether it became something else.' } },
              { text: { vi: 'Trời càng nắng to thì áo càng mau khô', en: 'The stronger the sun, the faster the shirts dry' },
                feedback: { vi: 'Nắng làm nước bay hơi nhanh hơn. Điều đó chưa nói gì về chất.', en: 'Sunshine speeds up evaporation. That says nothing about which substance it is.' } }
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
            prompt: { vi: 'Khí propane (trong gas nấu ăn) cháy theo phương trình C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Vế phải có tất cả bao nhiêu nguyên tử O?', en: 'Propane (in cooking gas) burns as C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. How many O atoms are on the right side altogether?' },
            options: [
              { text: { vi: '10, gồm sáu trong 3CO₂ và bốn trong 4H₂O', en: '10: six in 3CO₂ and four in 4H₂O' }, correct: true,
                feedback: { vi: 'Hệ số nhân cho cả phân tử: 3CO₂ có 3 × 2 nguyên tử O, 4H₂O có 4 × 1. Cộng lại là 10, đúng bằng vế trái (5O₂ có 10).', en: 'The number in front multiplies the whole molecule: 3CO₂ has 3 × 2 O atoms and 4H₂O has 4 × 1. That makes 10, the same as the left side (5O₂ has 10).' } },
              { text: { vi: '7, gồm sáu trong 3CO₂ và một trong 4H₂O', en: '7: six in 3CO₂ and one in 4H₂O' },
                feedback: { vi: 'Con quên mất hệ số 4 rồi. Mỗi phân tử H₂O có 1 O, có 4 phân tử thì thành 4 O.', en: 'You forgot the 4 in front. Each H₂O has 1 O, and there are 4 molecules, so 4 O.' } },
              { text: { vi: '5, bằng số phân tử O₂ ở vế trái', en: '5: the number of O₂ molecules on the left' },
                feedback: { vi: '5 là số phân tử O₂, nhưng mỗi phân tử lại có 2 nguyên tử O. Con nhớ đếm nguyên tử, đừng đếm phân tử.', en: '5 is the number of O₂ molecules, but each has 2 O atoms. Count atoms, not molecules.' } }
            ],
            explain: { vi: 'Số đứng trước công thức (hệ số) nhân cả phân tử, chỉ số nhỏ chỉ đi với kí hiệu ngay trước nó. Đếm đúng thì hai vế luôn có số nguyên tử mỗi loại bằng nhau.', en: 'The number in front (the coefficient) multiplies the whole molecule; a subscript belongs only to the symbol before it. Counted correctly, both sides always have the same atoms of each kind.' } } },
          { type: 'chain', title: { vi: 'Nhận ra có chất mới bằng dấu hiệu nào?', en: 'Which signs show a new substance?' }, items: [
            { svg: picEgg, alt: { vi: 'Trứng sống có lòng trắng trong suốt; trứng luộc chín có lòng trắng màu trắng đục.', en: 'A raw egg has a clear white; a boiled egg has a solid white.' },
              text: { vi: '**Đổi màu**: lòng trắng trứng từ trong suốt hoá trắng đục khi chín.', en: '**Colour change**: egg white turns from clear to solid white when cooked.' } },
            { svg: picGas, alt: { vi: 'Cốc giấm có muối nở, bọt khí sủi trào lên miệng cốc. Bên cạnh là chai giấm và thìa bột trắng.', en: 'A glass of vinegar with baking soda, bubbles foaming up to the rim. Beside it, a vinegar bottle and a spoon of white powder.' },
              text: { vi: '**Sinh ra chất khí**: giấm gặp muối nở sủi bọt khí carbon dioxide, dù không hề đun nóng.', en: '**A gas forms**: vinegar on baking soda fizzes with carbon dioxide, without any heating.' } },
            { svg: picPrecip, alt: { vi: 'Ống thuỷ tinh dẫn khí vào cốc nước vôi trong; sau đó nước trong cốc vẩn đục, có chất rắn trắng lắng xuống đáy.', en: 'A glass tube leads gas into clear limewater; afterwards the water is cloudy, with a white solid settling at the bottom.' },
              text: { vi: '**Có kết tủa**: thầy cô dẫn khí carbon dioxide vào nước vôi trong, nước vẩn đục vì sinh ra chất rắn không tan.', en: '**A precipitate forms**: a teacher passes carbon dioxide into limewater and it turns cloudy, as a solid that does not dissolve appears.' } },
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
              { text: { vi: 'Phản ứng này thu nhiệt', en: 'This reaction is endothermic' }, correct: true,
                feedback: { vi: 'Phản ứng chỉ xảy ra khi còn nhận nhiệt từ lò, hết nhiệt là dừng. Đó chính là dấu hiệu của phản ứng thu nhiệt.', en: 'It only runs while the oven keeps giving it heat, and stops without it: the mark of an endothermic reaction.' } },
              { text: { vi: 'Phản ứng này toả nhiệt', en: 'This reaction is exothermic' },
                feedback: { vi: 'Lò nóng là do nguồn nhiệt của lò, không phải do phản ứng toả ra. Phản ứng này lấy nhiệt từ lò.', en: 'The oven is hot because of its heater, not because the reaction gives out heat. This reaction takes heat from the oven.' } },
              { text: { vi: 'Đây không phải phản ứng hoá học', en: 'This is not a chemical reaction' },
                feedback: { vi: 'Khí carbon dioxide là chất mới, trước đó không có trong bột. Có chất mới thì là phản ứng hoá học.', en: 'Carbon dioxide is a new substance that was not in the dough. A new substance means a chemical reaction.' } }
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
          { svg: picSigns, alt: { vi: 'Bốn dấu hiệu gợi ý: đổi màu, sinh khí, kết tủa, toả nhiệt và phát sáng.', en: 'Four hint signs: colour change, a gas, a precipitate, heat and light.' },
            text: { vi: 'Dấu hiệu gợi ý: đổi màu, sinh khí, kết tủa, toả nhiệt, phát sáng.', en: 'Hints of a reaction: colour, gas, precipitate, heat, light.' } },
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
              { text: { vi: 'Đốt than trong bếp', en: 'Burning charcoal in a stove' }, bucket: 'chem', feedback: { vi: 'Than cháy với oxygen tạo khí carbon dioxide, toả nhiệt và phát sáng. Không đốt than trong phòng kín: khí CO độc có thể làm chết người.', en: 'Charcoal burns with oxygen to make carbon dioxide, giving out heat and light. Never burn it in a closed room: toxic CO gas can kill.' } },
              { text: { vi: 'Ủ sữa thành sữa chua', en: 'Milk is turned into yoghurt' }, bucket: 'chem', feedback: { vi: 'Vi khuẩn biến đường trong sữa thành chất mới có vị chua, làm sữa đặc lại.', en: 'Bacteria turn the sugar in milk into a new, sour substance that thickens the milk.' } },
              { text: { vi: 'Nung chảy đồng rồi rót vào khuôn', en: 'Copper is melted and poured into a mould' }, bucket: 'phys', feedback: { vi: 'Đồng chỉ đổi từ thể rắn sang lỏng rồi đông lại, vẫn là kim loại đồng.', en: 'Copper only goes from solid to liquid and back; it is still copper.' } },
              { text: { vi: 'Giã nhỏ hạt tiêu khô thành bột mịn', en: 'Grinding dried peppercorns into fine powder' }, bucket: 'phys', feedback: { vi: 'Hạt tiêu chỉ nhỏ đi về kích thước, mùi vị và chất bên trong vẫn giữ nguyên.', en: 'The peppercorns only shrink in size; the substance and flavour stay the same.' } }
            ],
            explain: { vi: 'Con chỉ cần hỏi xem sau đó có chất mới không. Đổi thể, đổi hình dạng, hoà tan là biến đổi vật lí; còn cháy, gỉ, thiu, lên men là biến đổi hoá học.', en: 'Ask one question: is there a new substance afterwards? Changes of state, shape and dissolving are physical. Burning, rusting, spoiling and fermenting are chemical.' } },

          { id: 'p-ash-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Hoa đốt một tờ giấy 5 g, chỉ còn chút tro rất nhẹ, rồi nói: "Lửa đã đốt mất nguyên tử của giấy." Thầy cô làm phép thử nào thì thấy Hoa sai?', en: 'Hoa burns a 5 g sheet of paper and only a little light ash is left. She says: "The fire destroyed the paper\'s atoms." Which test, done by a teacher, shows she is wrong?' },
            options: [
              { text: { vi: 'Đốt giấy trong bình kín, cân cả bình trước và sau', en: 'Burn it in a sealed jar and weigh the jar before and after' }, correct: true,
                feedback: { vi: 'Bình kín giữ lại cả khói và khí. Số cân của cả bình không đổi, nên nguyên tử vẫn còn đủ.', en: 'The sealed jar keeps the smoke and gases in. The whole jar weighs the same, so all the atoms are still there.' } },
              { text: { vi: 'Cân lại chỗ tro đó bằng một chiếc cân chính xác hơn', en: 'Weigh the same leftover ash again on a far more accurate scale' },
                feedback: { vi: 'Cân tốt hơn vẫn chỉ cân phần tro. Phần đã bay vào không khí vẫn chưa được tính.', en: 'A better scale still weighs only the ash. What went into the air is still not counted.' } },
              { text: { vi: 'Đốt một tờ giấy to gấp đôi rồi cân phần tro còn lại', en: 'Burn a sheet twice as big and weigh the ash that is left' },
                feedback: { vi: 'Giấy to hơn thì tro nhiều hơn, nhưng khí vẫn bay mất nên chưa trả lời được câu hỏi.', en: 'A bigger sheet gives more ash, but the gases still escape, so the question stays open.' } },
              { text: { vi: 'Cân tờ giấy trước khi đốt, cân tro sau khi đốt xong', en: 'Weigh the paper before burning and only the ash afterwards' },
                feedback: { vi: 'Hoa đã so đúng hai số này rồi. Phép so còn thiếu phần khí bay đi và khí oxygen đã tham gia.', en: 'Those are the two numbers Hoa already compared. The gases that left and the oxygen that joined in are missing.' } }
            ],
            explain: { vi: 'Muốn biết nguyên tử có mất hay không, phải giữ lại mọi chất, kể cả chất khí. Bình kín làm được điều đó. Đốt trong bình kín có thể làm vỡ bình, nên chỉ thầy cô làm với dụng cụ phù hợp.', en: 'To find out whether atoms are lost, every substance must be kept, gases too. A sealed jar does that. Burning in a sealed jar can break it, so only a teacher does this, with suitable equipment.' } },

          { id: 'p-steps', type: 'order', kind: 'explain',
            prompt: { vi: 'Sét làm không khí nóng dữ dội, khiến khí nitrogen và khí oxygen phản ứng thành khí NO. Xếp các bước theo đúng thứ tự.', en: 'Lightning makes the air extremely hot, so nitrogen and oxygen react to form NO gas. Put the steps in the right order.' },
            items: [
              { text: { vi: 'Các phân tử N₂ và O₂ rất nóng va chạm mạnh', en: 'Very hot N₂ and O₂ molecules collide hard' } },
              { text: { vi: 'Liên kết trong phân tử N₂ và O₂ bị phá vỡ', en: 'The bonds in the N₂ and O₂ molecules break' } },
              { text: { vi: 'Mỗi nguyên tử N liên kết với một nguyên tử O', en: 'Each N atom bonds with one O atom' } },
              { text: { vi: 'Có các phân tử NO trong không khí', en: 'There are NO molecules in the air' } }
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
            prompt: { vi: '1 phân tử N₂ phản ứng vừa hết với 3 phân tử H₂, chỉ tạo ra khí ammonia. Các phân tử ammonia đó có tất cả bao nhiêu nguyên tử H?', en: '1 N₂ molecule reacts completely with 3 H₂ molecules and makes only ammonia gas. How many H atoms are in all those ammonia molecules together?' },
            answer: 6, tolerance: 0, unit: { vi: 'nguyên tử', en: 'atoms' },
            commonErrors: [
              { value: 3, feedback: { vi: '3 là số phân tử H₂. Mỗi phân tử H₂ có 2 nguyên tử H.', en: '3 is the number of H₂ molecules. Each H₂ molecule has 2 H atoms.' } },
              { value: 2, feedback: { vi: '2 là số nguyên tử H của một phân tử H₂ thôi. Con xem lại có mấy phân tử H₂.', en: '2 is the H atoms in just one H₂ molecule. Check how many H₂ molecules there are.' } },
              { value: 8, feedback: { vi: 'Con đếm cả nguyên tử N rồi. Câu này chỉ hỏi nguyên tử H.', en: 'You counted the N atoms as well. The question asks only for H atoms.' } }
            ],
            wrongFeedback: { vi: 'Con đếm số nguyên tử H trước phản ứng, rồi nghĩ xem chúng đi đâu.', en: 'Count the H atoms before the reaction, then think where they go.' },
            explain: { vi: 'Nguyên tử H không mất đi và không sinh thêm. Trước phản ứng có 3 × 2 = 6 nguyên tử H, nên trong ammonia cũng có 6: N₂ + 3H₂ → 2NH₃.', en: 'H atoms are neither lost nor made. Before the reaction there are 3 × 2 = 6 H atoms, so the ammonia also holds 6: N₂ + 3H₂ → 2NH₃.' } },

          { id: 'p-signs', type: 'multi', kind: 'predict',
            prompt: { vi: 'Thấy những dấu hiệu nào thì con nên nghĩ là có thể đã có chất mới?', en: 'Which signs should make you think a new substance may have formed?' },
            options: [
              { text: { vi: 'Xuất hiện màu mới mà trước đó không có', en: 'A new colour appears that was not there before' }, correct: true,
                feedback: { vi: 'Màu mới thường là của chất mới, như gỉ nâu trên sắt xám.', en: 'A new colour usually belongs to a new substance, like brown rust on grey iron.' } },
              { text: { vi: 'Có chất khí thoát ra dù không đun sôi', en: 'A gas comes off without any boiling' }, correct: true,
                feedback: { vi: 'Đây là một gợi ý tốt, như giấm gặp muối nở. Vẫn phải kiểm tra, vì nước ngọt vừa mở nắp cũng thoát khí mà không có chất mới.', en: 'A good hint, like vinegar on baking soda. Still check: a freshly opened fizzy drink also gives off gas with no new substance.' } },
              { text: { vi: 'Xuất hiện chất rắn không tan làm vẩn đục', en: 'A solid that does not dissolve makes it cloudy' }, correct: true,
                feedback: { vi: 'Chất rắn này có thể là kết tủa mới sinh ra. Con vẫn nên kiểm tra đó là chất gì.', en: 'This solid may be a newly formed precipitate. Still check what it is.' } },
              { text: { vi: 'Chất bị bẻ gãy thành nhiều mảnh nhỏ', en: 'The substance is broken into small pieces' },
                feedback: { vi: 'Bẻ gãy chỉ đổi hình dạng, kích thước. Mảnh nhỏ vẫn là chất cũ.', en: 'Breaking only changes shape and size. The pieces are the same substance.' } },
              { text: { vi: 'Chất rắn chảy lỏng khi đun nóng', en: 'A solid melts when it is heated' },
                feedback: { vi: 'Nóng chảy chỉ là đổi thể, như nước đá tan. Không có chất mới.', en: 'Melting is only a change of state, like ice melting. No new substance.' } }
            ],
            explain: { vi: 'Đổi màu, sinh khí, kết tủa, toả nhiệt hay phát sáng đều là gợi ý, còn đổi hình dạng hay đổi thể thì không. Muốn chắc chắn, con phải kiểm tra xem có chất mới hay không.', en: 'A colour change, a gas, a precipitate, heat or light are hints; a change of shape or state is not. To be sure, check whether there is a new substance.' } },

          { id: 'p-bubbles', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Thầy cô thử: khí từ cốc viên sủi làm đục nước vôi trong, còn hơi từ nồi nước sôi gặp kính lạnh thì đọng thành giọt nước. Kết luận nào đúng?', en: 'A teacher tests both: gas from a fizzing tablet turns limewater cloudy, while vapour from boiling water forms water drops on cold glass. Which conclusion is right?' },
            options: [
              { text: { vi: 'Khí của viên sủi không phải hơi nước', en: 'The tablet\'s gas is not water vapour' }, correct: true,
                feedback: { vi: 'Hơi nước không làm đục nước vôi trong. Khí làm đục được là chất khác, ở đây là carbon dioxide.', en: 'Water vapour does not turn limewater cloudy. The gas that does is something else: here, carbon dioxide.' } },
              { text: { vi: 'Bọt trong nồi nước sôi cũng là khí mới', en: 'The pot\'s bubbles are a new gas too' },
                feedback: { vi: 'Hơi đó gặp lạnh lại thành nước, nên nó vẫn là nước.', en: 'That vapour turns back into water when cooled, so it is still water.' } },
              { text: { vi: 'Cả hai loại bọt đều chỉ là hơi nước', en: 'Both kinds of bubble are only steam' },
                feedback: { vi: 'Nếu cả hai là hơi nước thì nước vôi trong đã không vẩn đục.', en: 'If both were steam, the limewater would not have gone cloudy.' } },
              { text: { vi: 'Cứ thấy sủi bọt là đã có phản ứng', en: 'Any bubbling means there is a reaction' },
                feedback: { vi: 'Nồi nước sôi cũng sủi bọt mà chất trong bọt vẫn là nước.', en: 'The boiling pot bubbles too, yet its bubbles are still water.' } }
            ],
            explain: { vi: 'Nhìn bọt thì hai cốc giống nhau. Phải thử xem chất trong bọt là chất gì mới biết có chất mới hay không.', en: 'The bubbles look alike. Only a test of what is inside them tells you whether there is a new substance.' } },

          /* Added 12/12/2026 (idea only from OpenSciEd Middle School Science v2.0, CC BY-NC 4.0; words and pictures our own) */
          { id: 'c8-rx-whatif-water-soda', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Đổ giấm ăn vào muối nở thì sủi bọt khí mạnh (phản ứng hoá học). Nếu thay giấm ăn bằng nước lọc nguội đổ vào muối nở, hiện tượng nào xảy ra?', en: 'Pouring vinegar onto baking soda fizzes strongly (chemical reaction). If you use cool plain water instead of vinegar, what happens?' },
            figure: { svg: picWaterSodaQ, alt: { vi: 'Cốc giấm trộn muối nở sủi bọt bên trái, mũi tên đổi sang cốc nước lọc trộn muối nở có dấu hỏi bên phải.', en: 'Left cup shows vinegar and baking soda fizzing; arrow points to a cup of water and baking soda with a question mark.' } },
            options: [
              { text: { vi: 'Muối nở tan dần vào nước, không sủi bọt khí', en: 'Baking soda dissolves in water without fizzing' }, correct: true,
                feedback: { vi: 'Nước lọc không có acid như giấm nên không sinh ra khí carbon dioxide. Muối nở chỉ tan vào nước.', en: 'Plain water has no acid, unlike vinegar, so no carbon dioxide forms. The baking soda just dissolves.' } },
              { text: { vi: 'Vẫn sủi bọt khí mạnh giống hệt khi đổ giấm ăn', en: 'It fizzes just as strongly as it does with vinegar' },
                feedback: { vi: 'Bọt khí carbon dioxide chỉ sinh ra khi muối nở phản ứng với acid trong giấm, không xảy ra với nước lọc nguội.', en: 'Carbon dioxide bubbles form when baking soda reacts with vinegar\'s acid, not with plain cool water.' } },
              { text: { vi: 'Muối nở biến mất hẳn nên đã thành chất mới', en: 'Baking soda vanishes into a brand-new substance' },
                feedback: { vi: 'Muối nở vẫn còn trong nước. Để nước bay hơi ở nhiệt độ thường, con lại thấy bột trắng muối nở.', en: 'The baking soda is still in the water. Let the water evaporate at room temperature and the white powder is back.' } }
            ],
            explain: { vi: 'Muốn có khí carbon dioxide, muối nở phải gặp acid. Với nước lọc nguội, muối nở chỉ hoà tan, là biến đổi vật lí.', en: 'Baking soda needs an acid to give off carbon dioxide. In cool plain water it only dissolves, a physical change.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Biến đổi hoá học diễn ra quanh con mỗi ngày, từ trong bếp, ngoài sân cho đến trong động cơ xe máy.', en: 'Chemical changes happen around you every day: in the kitchen, in the yard, inside a motorbike engine.' },
        figure: { svg: picMethane, alt: { vi: 'Mô hình quả cầu: một phân tử CH₄ và hai phân tử O₂ biến thành một phân tử CO₂ và hai phân tử H₂O.', en: 'Ball model: one CH₄ molecule and two O₂ molecules become one CO₂ molecule and two H₂O molecules.' } },
        questions: [
          { id: 'a-methane', type: 'mcq', kind: 'connect',
            figure: { svg: picH2S, alt: { vi: 'Mô hình phân tử H₂S và O₂ ở bên trái mũi tên, dấu hỏi ở bên phải.', en: 'Ball models of H₂S and O₂ left of the arrow, a question mark on the right.' } },
            prompt: { vi: 'Biogas còn lẫn một ít khí độc H₂S. Khi H₂S cháy hết trong khí oxygen (O₂), các sản phẩm có thể là gì?', en: 'Biogas also contains a little toxic H₂S gas. When H₂S burns completely in oxygen (O₂), what can the products be?' },
            options: [
              { text: { vi: 'SO₂ và H₂O', en: 'SO₂ and H₂O' }, correct: true,
                feedback: { vi: 'Nguyên tử S và H của H₂S đều có mặt trong sản phẩm, cùng với O từ khí oxygen.', en: 'The S and H atoms of H₂S both appear in the products, together with O from the oxygen.' } },
              { text: { vi: 'CO₂ và H₂O', en: 'CO₂ and H₂O' },
                feedback: { vi: 'Đó là sản phẩm khi methane cháy. H₂S và O₂ không có nguyên tử C nào để tạo CO₂.', en: 'Those are the products of burning methane. H₂S and O₂ have no C atoms to make CO₂.' } },
              { text: { vi: 'Chỉ có H₂O', en: 'Only H₂O' },
                feedback: { vi: 'Vậy các nguyên tử S đi đâu? Nguyên tử không mất đi khi cháy.', en: 'Then where did the S atoms go? Atoms are not lost in burning.' } },
              { text: { vi: 'SO₂ và CO₂', en: 'SO₂ and CO₂' },
                feedback: { vi: 'Chất phản ứng không có C, còn nguyên tử H thì chưa thấy trong sản phẩm.', en: 'The reactants contain no C, and the H atoms are missing from the products.' } }
            ],
            explain: { vi: 'Phản ứng chỉ xếp lại nguyên tử có sẵn: 2H₂S + 3O₂ → 2SO₂ + 2H₂O. H₂S và SO₂ đều độc, nên hầm biogas phải để người lớn có chuyên môn lắp và kiểm tra.', en: 'A reaction only rearranges the atoms already there: 2H₂S + 3O₂ → 2SO₂ + 2H₂O. H₂S and SO₂ are both toxic, so trained adults must fit and check a biogas tank.' } },

          { id: 'a-rust', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Vì sao người ta sơn cánh cổng sắt để chống gỉ?', en: 'Why do people paint an iron gate to stop it rusting?' },
            options: [
              { text: { vi: 'Sơn ngăn sắt tiếp xúc với nước và oxygen', en: 'Paint keeps water and oxygen away from the iron' }, correct: true,
                feedback: { vi: 'Sắt chỉ gỉ khi gặp cả nước và oxygen. Lớp sơn ngăn sắt tiếp xúc với nước và oxygen nên phản ứng không xảy ra.', en: 'Iron rusts only when it meets both water and oxygen. The paint blocks them, so the reaction cannot happen.' } },
              { text: { vi: 'Sơn làm sắt cứng hơn nên không gỉ được', en: 'Paint makes the iron harder so it cannot rust' },
                feedback: { vi: 'Độ cứng không quyết định sắt có gỉ hay không. Gỉ là phản ứng của sắt với nước và oxygen.', en: 'Hardness does not decide rusting. Rust is a reaction of iron with water and oxygen.' } },
              { text: { vi: 'Sơn biến sắt thành một chất khác không bao giờ gỉ', en: 'Paint turns the iron into a substance that never rusts' },
                feedback: { vi: 'Sơn chỉ phủ bên ngoài, sắt bên dưới vẫn là sắt. Cạo sơn đi, chỗ đó lại gỉ.', en: 'Paint only coats the outside; the iron under it is still iron. Scrape the paint off and that spot rusts again.' } },
              { text: { vi: 'Sơn phản ứng với gỉ cũ và làm gỉ biến mất', en: 'Paint reacts with old rust and makes it vanish' },
                feedback: { vi: 'Sơn thường chỉ phủ lên trên. Gỉ cũ vẫn còn bên dưới, nên thợ phải cạo sạch gỉ trước khi sơn.', en: 'Ordinary paint only covers the surface. Old rust stays underneath, so painters scrape it off first.' } }
            ],
            explain: { vi: 'Muốn ngăn một phản ứng, ta chỉ cần giữ cho các chất phản ứng không gặp nhau. Sơn phủ, bôi dầu mỡ hay giữ khô ráo đều có tác dụng đó.', en: 'To stop a reaction, keep the reactants apart. Paint, grease and keeping things dry all do this.' } },

          { id: 'a-kiln', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Trong lò nung vôi thủ công, người ta xếp than xen kẽ với đá vôi chứ không chỉ đốt than ở đáy lò. Làm vậy để làm gì?', en: 'In a traditional lime kiln, workers stack coal and limestone in alternating layers instead of burning coal only at the bottom. What is that for?' },
            options: [
              { text: { vi: 'Để lớp đá nào cũng nhận được nhiệt', en: 'So every layer of stone gets heat' }, correct: true,
                feedback: { vi: 'Nung đá vôi là phản ứng thu nhiệt. Than cháy ngay cạnh thì đá ở mọi lớp đều được cấp nhiệt.', en: 'Turning limestone into quicklime is endothermic. With coal burning beside it, stone in every layer gets heat.' } },
              { text: { vi: 'Để than góp chất tạo thành vôi sống', en: 'So the coal becomes part of the lime' },
                feedback: { vi: 'Vôi sống CaO sinh ra từ đá vôi CaCO₃. Than chỉ là nguồn nhiệt.', en: 'Quicklime, CaO, comes from the limestone, CaCO₃. The coal is only the heat source.' } },
              { text: { vi: 'Để đá vôi toả nhiệt giữ than cháy', en: 'So the stone\'s heat keeps coal lit' },
                feedback: { vi: 'Ngược lại: than cháy toả nhiệt, còn đá vôi nhận nhiệt.', en: 'The other way round: burning coal gives out heat and limestone takes it in.' } }
            ],
            explain: { vi: 'Phản ứng toả nhiệt (than cháy) cấp nhiệt cho phản ứng thu nhiệt (nung đá vôi). Lò nung vôi rất nóng, có khí CO độc, và vôi sống ăn da: chỉ người lớn làm việc ở đó.', en: 'An exothermic reaction (burning coal) feeds an endothermic one (heating limestone). A lime kiln is very hot, gives off toxic CO gas, and quicklime burns skin: only adults work there.' } },

          { id: 'a-egg-lard', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Trứng luộc để nguội vẫn chín, không sống lại. Mỡ lợn để nguội thì đông trắng, đun lên lại chảy. Biến đổi nào là hoá học?', en: 'A boiled egg stays cooked when it cools; it never turns raw again. Pork fat sets white when cool and melts again when heated. Which is a chemical change?' },
            options: [
              { text: { vi: 'Trứng chín là hoá học; mỡ đông là vật lí', en: 'Egg cooking is chemical; fat setting is physical' }, correct: true, feedback: { vi: 'Trứng chín tạo chất mới nên không trở lại như cũ được. Mỡ chỉ đổi qua lại giữa thể lỏng và thể rắn, vẫn là mỡ.', en: 'Cooking the egg makes new substances and cannot be undone. The fat only goes between liquid and solid; it is still fat.' } },
              { text: { vi: 'Cả hai đều là hoá học, vì đều đổi sang màu trắng', en: 'Both are chemical changes because both turn solid white' }, feedback: { vi: 'Mỡ đông trắng chỉ là đổi thể, đun lại thì chảy trong như cũ. Đổi màu chỉ là gợi ý, không tự chứng minh có chất mới.', en: 'The fat turning white is only a change of state: heat it and it is clear again. Colour is only a hint, not proof.' } },
              { text: { vi: 'Cả hai đều là vật lí, vì đều do nhiệt', en: 'Both are physical because both depend on heat' }, feedback: { vi: 'Nhiệt gây ra cả hai loại biến đổi. Trứng chín không trở lại thành trứng sống được vì đã có chất mới.', en: 'Heat causes both kinds of change. A cooked egg cannot become raw again: new substances formed.' } },
              { text: { vi: 'Mỡ đông là hoá học; trứng chín là vật lí', en: 'Fat setting is chemical; egg cooking is physical' }, feedback: { vi: 'Con nhầm ngược rồi. Mỡ đông rồi đun lên lại chảy như cũ, còn trứng chín thì không quay lại được.', en: 'The other way round. The fat sets and melts back again; the cooked egg cannot go back.' } }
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
          { id: 'water-count', front: { vi: 'Trong công thức 2H₂O, số 2 đứng trước và chỉ số 2 nhỏ cho biết điều gì?', en: 'In the formula 2H₂O, what do the coefficient 2 and subscript 2 tell you?' },
            back: { vi: 'Số 2 đứng trước là 2 phân tử nước; chỉ số 2 là 2 nguyên tử H mỗi phân tử (tổng 4 H và 2 O).', en: 'The coefficient 2 means 2 water molecules; subscript 2 means 2 H per molecule (4 H and 2 O total).' } },
          { id: 'signs', front: { vi: 'Kể bốn dấu hiệu gợi ý có thể đã xảy ra phản ứng hoá học.', en: 'Name four hint signs that a chemical reaction may have happened.' },
            back: { vi: 'Đổi màu, sinh chất khí, có kết tủa, toả nhiệt hoặc phát sáng — đây chỉ là gợi ý, không tự chứng minh có chất mới.', en: 'Colour change, gas forming, precipitate, heat or light — these are only hints, not proof of a new substance by themselves.' } },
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
   "vi": "Ba chiếc áo phông kẹp trên dây phơi.",
   "en": "Three T-shirts pegged on a clothesline."
  }
 },
 {
  "q": "c-baking",
  "img": "baked-sponge-cake",
  "h": 225,
  "alt": {
   "vi": "Một chiếc bánh bông lan mới nướng nở vàng đặt trong khuôn kim loại tròn cạnh bát sứ nhỏ đựng bột muối nở trên bàn bếp.",
   "en": "A fluffy golden freshly baked sponge cake in a round metal pan beside a small ceramic bowl of white baking soda on a kitchen counter."
  }
 },
 {
  "q": "p-bubbles",
  "img": "bubbling-beaker-and-pot",
  "h": 225,
  "alt": {
   "vi": "Một cốc thuỷ tinh đựng nước có vài bọt khí nhỏ, bên cạnh là một chiếc nồi nhỏ có tay cầm.",
   "en": "A glass beaker of water with a few small bubbles, beside a small pot with a handle."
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
   "vi": "Một lò nung vôi truyền thống xây bằng gạch đỏ, gần chân lò có các đống đá vôi màu xám nhạt xếp gọn.",
   "en": "A traditional red brick lime kiln with piles of pale gray limestone rocks stacked nearby."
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
