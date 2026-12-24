/* [Opus] b8-ecosystem - Ecosystems and food chains (Science 8, Chapter VIII: living things and the environment).
 * All words, questions and pictures are original (no textbook text or figures). Written without the grade 8 textbook at hand:
 * terms follow the KHTN 8 (Ket noi tri thuc) programme as far as known; doubts are listed in the hand-off report.
 * Organism icons and the food web come from the widget's drawing kit (KL.widgets['b8-ecosystem/food-web'].model.draw):
 * every organism is a <g class="org org-<id>">, so tests can count them. Every food-chain arrow points from the organism
 * that is EATEN to the one that EATS it.
 * Flower strips on rice bunds feed parasitic wasps and shelter spiders; early sprays kill these enemies and pests rebound:
 * IRRI, https://ricetoday.irri.org/managing-pests-with-nature/ (read 24/12/2026).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var M = KL.widgets['b8-ecosystem/food-web'].model, D = M.draw;
  var icon = D.icon, sun = D.sun, drop = D.drop, arrow = D.arrow, link = D.link;
  var INK = '#1e293b', MUTED = '#64748b', TEAL = '#0f766e', GREEN = '#15803d', RED = '#dc2626', ORANGE = '#c2410c', BROWN = '#92400e', PURPLE = '#7c3aed', BLUE = '#1d4ed8';

  function pic(inner, h) {
    h = h || 240;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 23, weight: 700, fill: color || INK, anchor: anchor }); }
  function rect(x, y, w, h, stroke, fill, dash) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function cross(x, y, r) {
    return '<path d="M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r) + '" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/>';
  }
  function person(cx, cy, s) {
    return '<g class="person" transform="translate(' + cx + ' ' + cy + ') scale(' + (s || 1) + ')">' +
      '<path d="M-14,10 L-24,30 M14,10 L24,30" stroke="#fcd5b4" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="-14" y="4" width="28" height="34" rx="8" fill="#3b82f6" stroke="#1e40af" stroke-width="2"/>' +
      '<circle cx="0" cy="-6" r="11" fill="#fcd5b4" stroke="#b45309" stroke-width="1.5"/>' +
      '<circle cx="-4" cy="-6" r="1.6" fill="' + INK + '"/><circle cx="4" cy="-6" r="1.6" fill="' + INK + '"/>' +
      '<path d="M-26,-12 L0,-34 L26,-12 Z" fill="#fde68a" stroke="#a16207" stroke-width="2" stroke-linejoin="round"/></g>';
  }
  function soil(x, y, w, h) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#d6a76c" stroke="#92400e" stroke-width="2"/>';
    for (var i = 0; i < Math.floor(w / 14); i++) s += '<circle cx="' + (x + 8 + i * 14) + '" cy="' + (y + 6 + (i % 3) * (h - 12) / 2) + '" r="2.2" fill="#92400e" opacity="0.6"/>';
    return s;
  }
  function leaf(cx, cy, a, c) {
    return '<path transform="translate(' + cx + ' ' + cy + ') rotate(' + a + ')" d="M-16,0 Q0,-11 16,0 Q0,11 -16,0 Z M-16,0 L16,0" fill="' + c + '" stroke="#78350f" stroke-width="1.5"/>';
  }

  /* Extra physical icons for non-widget ecosystems (fox, rabbit, maize, owl, squirrel, wolf, songbird) */
  function foxIcon(cx, cy, s) {
    return '<g class="extra-fox" transform="translate(' + cx + ' ' + cy + ') scale(' + (s || 1) + ')">' +
      '<path d="M-28,12 C-42,6 -42,-12 -28,-16 C-22,-16 -18,-6 -20,8 Z" fill="#ea580c" stroke="#9a3412" stroke-width="2"/>' +
      '<ellipse cx="-4" cy="10" rx="24" ry="14" fill="#f97316" stroke="#9a3412" stroke-width="2"/>' +
      '<polygon points="10,-12 16,-28 24,-10" fill="#ea580c" stroke="#9a3412" stroke-width="2"/>' +
      '<polygon points="24,-10 32,-28 36,-10" fill="#ea580c" stroke="#9a3412" stroke-width="2"/>' +
      '<ellipse cx="22" cy="-2" rx="14" ry="11" fill="#f97316" stroke="#9a3412" stroke-width="2"/>' +
      '<polygon points="18,4 36,2 28,10" fill="#fff7ed"/>' +
      '<circle cx="24" cy="-4" r="2.3" fill="' + INK + '"/><circle cx="35" cy="1" r="2.8" fill="' + INK + '"/></g>';
  }
  function rabbitIcon(cx, cy, s) {
    return '<g class="extra-rabbit" transform="translate(' + cx + ' ' + cy + ') scale(' + (s || 1) + ')">' +
      '<circle cx="-24" cy="12" r="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>' +
      '<ellipse cx="-4" cy="12" rx="22" ry="14" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
      '<ellipse cx="14" cy="-16" rx="4.5" ry="14" transform="rotate(-12 14 -16)" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
      '<ellipse cx="22" cy="-16" rx="4.5" ry="14" transform="rotate(8 22 -16)" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
      '<circle cx="18" cy="2" r="11" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>' +
      '<circle cx="22" cy="0" r="2.2" fill="' + INK + '"/><circle cx="29" cy="4" r="2.4" fill="#f472b6"/></g>';
  }
  function maizeIcon(cx, cy, s) {
    return '<g class="extra-maize" transform="translate(' + cx + ' ' + cy + ') scale(' + (s || 1) + ')">' +
      '<rect x="-4" y="-26" width="8" height="58" rx="3" fill="#16a34a" stroke="#14532d" stroke-width="1.5"/>' +
      '<path d="M-4,8 Q-24,-2 -28,12 M4,2 Q24,-8 28,6" stroke="#16a34a" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="10" cy="-6" rx="7" ry="14" transform="rotate(18 10 -6)" fill="#facc15" stroke="#b45309" stroke-width="1.8"/></g>';
  }
  function owlIcon(cx, cy, s) {
    return '<g class="extra-owl" transform="translate(' + cx + ' ' + cy + ') scale(' + (s || 1) + ')">' +
      '<ellipse cx="0" cy="8" rx="18" ry="22" fill="#92400e" stroke="#451a03" stroke-width="2"/>' +
      '<ellipse cx="0" cy="14" rx="10" ry="12" fill="#fef3c7"/>' +
      '<circle cx="-7" cy="-6" r="6" fill="#fde047" stroke="#451a03" stroke-width="1.5"/>' +
      '<circle cx="7" cy="-6" r="6" fill="#fde047" stroke="#451a03" stroke-width="1.5"/>' +
      '<circle cx="-7" cy="-6" r="2.4" fill="' + INK + '"/><circle cx="7" cy="-6" r="2.4" fill="' + INK + '"/>' +
      '<polygon points="-3,-1 3,-1 0,5" fill="#f59e0b"/></g>';
  }
  function squirrelIcon(cx, cy, s) {
    return '<g class="extra-squirrel" transform="translate(' + cx + ' ' + cy + ') scale(' + (s || 1) + ')">' +
      '<path d="M-14,12 C-34,10 -34,-22 -12,-24 C-4,-24 -6,-6 -10,4" fill="#b45309" stroke="#78350f" stroke-width="2"/>' +
      '<ellipse cx="2" cy="10" rx="14" ry="12" fill="#d97706" stroke="#78350f" stroke-width="2"/>' +
      '<circle cx="14" cy="-4" r="9" fill="#d97706" stroke="#78350f" stroke-width="2"/>' +
      '<circle cx="17" cy="-6" r="2" fill="' + INK + '"/></g>';
  }
  function wolfIcon(cx, cy, s) {
    return '<g class="extra-wolf" transform="translate(' + cx + ' ' + cy + ') scale(' + (s || 1) + ')">' +
      '<ellipse cx="-4" cy="10" rx="22" ry="13" fill="#64748b" stroke="#334155" stroke-width="2"/>' +
      '<polygon points="10,-12 16,-26 22,-10" fill="#64748b" stroke="#334155" stroke-width="2"/>' +
      '<polygon points="22,-10 28,-26 32,-10" fill="#64748b" stroke="#334155" stroke-width="2"/>' +
      '<ellipse cx="20" cy="-2" rx="13" ry="10" fill="#94a3b8" stroke="#334155" stroke-width="2"/>' +
      '<circle cx="22" cy="-4" r="2.2" fill="' + INK + '"/><circle cx="32" cy="0" r="2.6" fill="' + INK + '"/></g>';
  }
  function birdIcon(cx, cy, s) {
    return '<g class="extra-bird" transform="translate(' + cx + ' ' + cy + ') scale(' + (s || 1) + ')">' +
      '<ellipse cx="0" cy="6" rx="18" ry="12" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
      '<circle cx="14" cy="-4" r="9" fill="#0ea5e9" stroke="#0369a1" stroke-width="2"/>' +
      '<polygon points="22,-4 32,-1 22,2" fill="#f59e0b"/>' +
      '<circle cx="16" cy="-6" r="2" fill="' + INK + '"/></g>';
  }

  /* 4-link chain row used in why (no snake at order 3, avoiding p-level leak) */
  var WHY_CHAIN = ['co', 'chau-chau', 'ech', 'dai-bang'];
  function chainRow(ids, y, s, roles, x0, step) {
    var out = '';
    ids.forEach(function (id, i) {
      var x = x0 + i * step;
      if (i) out += arrow(x - step + 28, y, x - 28, y, ORANGE, 4);
      out += icon(id, x, y, s);
      out += lab(x, y + 52, M.name(id, 'vi'), M.name(id, 'en'), INK, 23);
      if (roles && !i) out += lab(x, y + 104, 'Sản xuất', 'Producer', GREEN, 23);
    });
    if (roles) out += lab(x0 + (ids.length) / 2 * step, y + 104, 'Sinh vật tiêu thụ', 'Consumers', ORANGE, 23);
    return out;
  }

  /* ---------------- hook: grassland foxes hunted; what happens to the grass? ---------------- */
  var picHook = pic(
    foxIcon(100, 92, 1.05) + cross(100, 92, 40) +
    lab(100, 180, 'săn hết cáo', 'all foxes hunted', RED, 23) +
    '<line x1="200" y1="16" x2="200" y2="230" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="6 6"/>' +
    icon('co', 246, 114, 0.65) + icon('co', 300, 114, 0.65) + icon('co', 354, 114, 0.65) + rabbitIcon(300, 156, 0.68) +
    T(300, 48, '?', '?', { size: 34, weight: 800, fill: PURPLE }) +
    lab(300, 206, 'cỏ ra sao?', 'what of grass?', INK, 23), 248);

  /* ---------------- why: chain 1, from surroundings to ecosystem ---------------- */
  var picFactors = pic(
    rect(8, 8, 188, 276, '#f59e0b', '#fffbeb') + rect(204, 8, 188, 276, GREEN, '#f0fdf4') +
    lab(102, 36, 'Vô sinh', 'Abiotic', '#b45309', 23) + lab(298, 36, 'Hữu sinh', 'Biotic', GREEN, 23) +
    sun(46, 95, 14) + drop(148, 98, 0.95) + soil(36, 184, 132, 30) +
    lab(50, 146, 'nắng', 'sun', INK, 23) + lab(146, 146, 'nước', 'water', INK, 23) + lab(102, 240, 'đất', 'soil', INK, 23) +
    icon('ech', 250, 92, 0.58) + icon('sau', 346, 92, 0.58) + lab(298, 142, 'sinh vật', 'organisms', INK, 23) +
    person(298, 196, 0.78) + lab(298, 248, 'con người', 'people', INK, 23), 292);

  var picPopulation = pic(
    '<rect x="14" y="14" width="372" height="160" rx="16" fill="#dcfce7" stroke="#86efac" stroke-width="2"/>' +
    icon('ech', 70, 66, 0.62) + icon('ech', 180, 52, 0.62) + icon('ech', 300, 68, 0.62) + icon('ech', 125, 130, 0.62) + icon('ech', 250, 128, 0.62) +
    lab(200, 200, '1 loài: quần thể', '1 species: population', TEAL, 23), 242);

  var picCommunity = pic(
    '<rect x="14" y="14" width="372" height="166" rx="16" fill="#dcfce7" stroke="#86efac" stroke-width="2"/>' +
    icon('lua', 52, 62, 0.62) + icon('lua', 100, 62, 0.62) + icon('sau', 176, 58, 0.55) + icon('chau-chau', 262, 56, 0.55) + icon('ech', 340, 62, 0.55) +
    icon('chuot', 72, 138, 0.55) + icon('ran', 176, 136, 0.6) + icon('ech', 262, 140, 0.55) + icon('lua', 344, 136, 0.62) +
    lab(200, 206, 'Nhiều loài: quần xã', 'Many species: community', TEAL, 23), 248);

  var picEcosystem = pic(
    rect(10, 10, 380, 216, TEAL, '#f0fdfa', '8 6') +
    sun(350, 50, 15) + lab(24, 42, 'Sinh cảnh vô sinh', 'Abiotic habitat', '#b45309', 23, 'start') +
    '<rect x="22" y="156" width="356" height="24" rx="6" fill="#bfdbfe" stroke="#60a5fa" stroke-width="2"/>' + soil(22, 180, 356, 34) +
    icon('lua', 58, 116, 0.62) + icon('lua', 104, 116, 0.62) + icon('sau', 168, 118, 0.5) + icon('ech', 232, 118, 0.52) + icon('chuot', 296, 120, 0.5) + icon('ran', 352, 118, 0.5) +
    lab(200, 254, 'Tất cả: một hệ sinh thái', 'All together: an ecosystem', TEAL, 23), 296);

  /* ---------------- why: chain 2, who eats whom ---------------- */
  var picProducer = pic(
    sun(62, 62, 24) +
    '<path d="M98,72 L158,92 M94,90 L154,110" stroke="#f59e0b" stroke-width="3.5" stroke-dasharray="7 6" stroke-linecap="round"/>' +
    icon('lua', 196, 104, 1.2) +
    arrow(240, 84, 372, 84, GREEN, 5) +
    lab(312, 118, 'chất hữu cơ', 'organic matter', GREEN, 23) +
    lab(62, 134, 'ánh sáng', 'light', '#b45309', 23) +
    lab(200, 196, 'Lúa: sinh vật sản xuất', 'Rice: a producer', GREEN, 23), 238);

  var picArrow = pic(
    icon('lua', 82, 118, 1.05) + icon('sau', 318, 118, 1.05) +
    arrow(140, 118, 252, 118, ORANGE, 7) +
    lab(200, 34, 'thức ăn, năng lượng', 'food, energy', ORANGE, 23) +
    lab(82, 188, 'bị ăn', 'eaten', MUTED, 23) + lab(318, 188, 'ăn', 'eats', MUTED, 23), 232);

  var picChain = pic(chainRow(WHY_CHAIN, 68, 0.56, true, 54, 96) +
    lab(200, 224, 'Chuỗi thức ăn chăn thả', 'Grazing food chain', ORANGE, 23), 266);

  var picDecomposer = pic(
    leaf(36, 98, -20, '#fbbf24') + leaf(62, 108, 15, '#d97706') + leaf(48, 120, -5, '#a16207') + '<path d="M30,132 Q50,124 72,132" stroke="#78350f" stroke-width="3" fill="none"/>' +
    arrow(82, 108, 110, 108, MUTED, 4) +
    icon('nam', 146, 76, 0.55) + icon('vi-khuan', 146, 132, 0.55) +
    arrow(186, 108, 218, 108, MUTED, 4) +
    soil(228, 92, 64, 34) +
    '<circle cx="242" cy="104" r="4" fill="#2563eb"/><circle cx="260" cy="114" r="4" fill="#16a34a"/><circle cx="276" cy="102" r="4" fill="#7c3aed"/>' +
    arrow(298, 108, 322, 108, MUTED, 4) +
    icon('lua', 360, 96, 0.8) +
    lab(56, 176, 'lá rụng', 'leaves', INK, 23) + lab(148, 226, 'nấm, vi khuẩn', 'fungi, bacteria', BROWN, 23) +
    lab(260, 176, 'vô cơ', 'minerals', BLUE, 23) + lab(360, 176, 'lúa', 'rice', GREEN, 23), 266);

  /* ---------------- why: chain 3, the web ---------------- */
  var picWeb = pic(D.web({}), D.H);
  var noSnake = M.removeEffect('ran'), noSnakeMarks = {};
  Object.keys(noSnake).forEach(function (k) { if (noSnake[k] !== 'same') noSnakeMarks[k] = noSnake[k]; });
  var picNoSnake = pic(D.web({ removed: 'ran', effects: noSnakeMarks }), D.H);

  var picRats = pic(
    rect(8, 8, 188, 214, GREEN, '#f0fdf4') + rect(204, 8, 188, 214, RED, '#fef2f2') +
    lab(102, 34, 'còn rắn', 'with snakes', GREEN, 23) + lab(298, 34, 'hết rắn', 'no snakes', RED, 23) +
    icon('lua', 40, 96, 0.55) + icon('lua', 80, 96, 0.55) + icon('lua', 124, 96, 0.55) + icon('lua', 164, 96, 0.55) +
    icon('chuot', 64, 160, 0.48) + icon('chuot', 140, 160, 0.48) +
    icon('lua', 260, 96, 0.55) + icon('lua', 336, 96, 0.55) +
    icon('chuot', 236, 146, 0.42) + icon('chuot', 298, 146, 0.42) + icon('chuot', 360, 146, 0.42) + icon('chuot', 266, 190, 0.42) + icon('chuot', 330, 190, 0.42), 230);

  var picBalance = (function () {
    var d = 'M50,120', x;
    for (x = 52; x <= 232; x += 2) d += ' L' + x + ',' + (120 - 18 * Math.sin((x - 50) / 30 * Math.PI)).toFixed(1);
    d += ' C270,120 300,80 360,46';
    return pic(
      '<path d="M50,26 L50,190 L376,190" stroke="' + INK + '" stroke-width="2.5" fill="none"/>' +
      arrow(50, 40, 50, 24, INK, 2.5) + arrow(360, 190, 378, 190, INK, 2.5) +
      '<line x1="50" y1="120" x2="232" y2="120" stroke="' + GREEN + '" stroke-width="2.5" stroke-dasharray="7 6"/>' +
      '<line x1="232" y1="40" x2="232" y2="190" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="5 5"/>' +
      '<path d="' + d + '" stroke="#475569" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      lab(60, 30, 'số chuột', 'rats', INK, 23, 'start') + lab(136, 160, 'cân bằng', 'balance', GREEN, 23) +
      lab(210, 214, 'hết rắn', 'no snakes', RED, 23) + lab(334, 214, 'thời gian', 'time', MUTED, 23) +
      lab(334, 122, 'minh hoạ', 'demo', MUTED, 23), 258);
  })();

  /* ---------------- summary ---------------- */
  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 412" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="412" rx="16" fill="#f8fafc"/>' + rect(8, 8, 384, 396, TEAL, '#f0fdfa');
    s += sun(48, 48, 13) + drop(104, 50, 0.85) + soil(136, 38, 48, 24) + lab(284, 46, 'Vô sinh', 'Abiotic', '#b45309');
    /* the chain (eaten -> eater), producer and the bracket over the consumers */
    s += icon('lua', 58, 132, 0.52) + arrow(84, 132, 112, 132, ORANGE, 4) + icon('chuot', 148, 132, 0.52) + arrow(178, 132, 206, 132, ORANGE, 4) +
      icon('ran', 242, 132, 0.52) + arrow(274, 132, 302, 132, ORANGE, 4) + icon('dai-bang', 346, 132, 0.52);
    s += lab(68, 190, 'Sản xuất', 'Producer', GREEN) + '<path d="M124,172 L124,180 L380,180 L380,172" stroke="' + ORANGE + '" stroke-width="2.5" fill="none"/>' +
      lab(252, 206, 'Tiêu thụ', 'Consumers', ORANGE);
    /* remains of plants AND animals go down to the decomposers ... */
    s += arrow(84, 226, 138, 300, BROWN, 4) + arrow(250, 242, 250, 296, BROWN, 4) + lab(264, 262, 'xác, thải', 'remains', BROWN, 23, 'start');
    s += icon('nam', 178, 326, 0.55) + icon('vi-khuan', 238, 328, 0.55) + lab(216, 372, 'Phân giải', 'Decomposers', BROWN);
    /* ... and minerals go back up to the producer */
    s += '<path d="M146,334 H34 V244" stroke="' + BLUE + '" stroke-width="3.5" fill="none" stroke-dasharray="7 5"/>' + arrow(34, 252, 34, 230, BLUE, 3.5) + lab(76, 366, 'khoáng', 'minerals', BLUE);
    return s + '</svg>';
  })();

  var picLevels = pic(
    rect(8, 8, 384, 228, TEAL, '#f0fdfa') + sun(360, 40, 12) +
    lab(22, 34, 'Hệ sinh thái', 'Ecosystem', TEAL, 23, 'start') +
    rect(20, 68, 340, 156, '#0ea5e9', '#f0f9ff') + lab(34, 90, 'Quần xã (nhiều loài)', 'Community (many)', '#0369a1', 23, 'start') +
    rect(32, 126, 152, 92, GREEN, '#f0fdf4') + lab(108, 148, 'Quần thể', 'Population', GREEN, 23) +
    icon('ech', 62, 198, 0.4) + icon('ech', 108, 198, 0.4) + icon('ech', 154, 198, 0.4) +
    icon('lua', 232, 162, 0.6) + icon('chuot', 306, 168, 0.55), 248);

  var picGroups = pic(
    icon('lua', 70, 78, 0.85) + icon('ech', 200, 82, 0.85) + icon('nam', 330, 80, 0.85) +
    lab(70, 150, 'sản xuất', 'producer', GREEN, 23) + lab(200, 150, 'tiêu thụ', 'consumer', ORANGE, 23) + lab(330, 150, 'phân giải', 'decomposer', BROWN, 23), 198);

  var webAlt = { vi: 'Lưới thức ăn ruộng lúa có 7 loài và 9 mũi tên: lúa sang sâu, châu chấu, chuột; sâu và châu chấu sang ếch; ếch và chuột sang rắn; rắn và chuột sang đại bàng.',
    en: 'Rice-field food web with 7 species and 9 arrows: rice to caterpillar, grasshopper and rat; caterpillar and grasshopper to frog; frog and rat to snake; snake and rat to eagle.' };

  /* Fresh forest web for p-no-frogs (distinct from the rice-field widget web!); every arrow from the eaten to the eater */
  var picForestWeb = (function () {
    var FP = {
      soi: { x: 134, y: 42 }, cao: { x: 134, y: 136 }, chim: { x: 324, y: 136 },
      tho: { x: 64, y: 248 }, soc: { x: 200, y: 248 }, sau: { x: 354, y: 262 },
      co: { x: 200, y: 370 }
    };
    var FL = [['co', 'tho'], ['co', 'soc'], ['co', 'sau'], ['tho', 'cao'], ['soc', 'cao'], ['sau', 'chim'], ['cao', 'soi']];
    var s = '';
    FL.forEach(function (e) { s += '<g class="forest forest-' + e[0] + '-' + e[1] + '">' + link(FP[e[0]].x, FP[e[0]].y, 33, FP[e[1]].x, FP[e[1]].y, 34, '#475569', 3.5) + '</g>'; });
    Object.keys(FP).forEach(function (k) { s += '<circle cx="' + FP[k].x + '" cy="' + FP[k].y + '" r="31" fill="#fff" stroke="#94a3b8" stroke-width="2.5"/>'; });
    s += wolfIcon(132, 40, 0.68) + foxIcon(136, 138, 0.62) + birdIcon(320, 134, 0.8) +
      rabbitIcon(65, 252, 0.72) + squirrelIcon(203, 254, 0.8) + icon('sau', 356, 260, 0.6) + icon('co', 200, 366, 0.62);
    s += lab(178, 38, 'sói', 'wolf', INK, 23, 'start') +
      lab(90, 132, 'cáo', 'fox', INK, 23, 'end') +
      lab(324, 68, 'chim sâu', 'songbird', INK, 23) +
      lab(56, 304, 'thỏ', 'rabbit', INK, 23) +
      lab(243, 236, 'sóc', 'squirrel', INK, 23, 'start') +
      lab(354, 320, 'sâu', 'insect', INK, 23) +
      lab(246, 368, 'cỏ', 'grass', GREEN, 23, 'start');
    return pic(s, 412);
  })();

  /* p-ecosystem: only the pond, no nested frames (they would show the answer) */
  var picPond = (function () {
    function fish(x, y) {
      return '<path d="M' + (x + 18) + ',' + y + ' L' + (x + 32) + ',' + (y - 10) + ' L' + (x + 32) + ',' + (y + 10) + ' Z" fill="#ca8a04" stroke="#713f12" stroke-width="1.5"/>' +
        '<ellipse cx="' + x + '" cy="' + y + '" rx="21" ry="11" fill="#ca8a04" stroke="#713f12" stroke-width="1.5"/><circle cx="' + (x - 12) + '" cy="' + (y - 3) + '" r="2.4" fill="#fff"/>';
    }
    function shrimp(x, y) { return '<path transform="translate(' + x + ' ' + y + ')" d="M-12,0 Q0,-12 12,-2 L18,-8 M12,-2 L18,4 M-4,2 L-4,8 M2,1 L2,7" fill="none" stroke="#ea580c" stroke-width="4" stroke-linecap="round"/>'; }
    return pic(sun(346, 42, 15) + '<path d="M10,84 H390 V200 H10 Z" fill="#7dd3fc"/><path d="M10,84 Q60,76 110,84 Q160,92 210,84 Q260,76 310,84 Q350,90 390,84" fill="none" stroke="#0369a1" stroke-width="3"/>' +
      '<path d="M10,186 Q110,170 200,184 Q300,196 390,180 V214 H10 Z" fill="#a16207"/>' + fish(110, 122) + fish(196, 142) + shrimp(262, 152) + shrimp(292, 164) +
      [[60, 84], [84, 87], [236, 82]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="12" ry="4.5" fill="#4ade80" stroke="#15803d" stroke-width="2"/>'; }).join('') +
      '<path d="M334,186 Q326,160 336,140 M344,186 Q352,164 344,146 M354,186 Q350,168 360,152" fill="none" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>' +
      lab(150, 32, 'Ao nhà bác Ba', 'Uncle Ba’s pond', INK), 222);
  })();

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.5 "Ecosystem Dynamics", CC BY-NC 4.0; words and pictures our own) */
  /* Fresh chain for drought what-if: maize -> field mouse -> owl (distinct from p-level!) */
  function cracked(x, y, w) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="22" rx="6" fill="#e7c9a0" stroke="' + BROWN + '" stroke-width="2"/>';
    for (var i = 0; i < 3; i++) { var cx = x + 18 + i * (w - 36) / 2; s += '<path d="M' + cx + ',' + (y + 2) + ' l-5,7 l7,5 l-4,8" stroke="' + BROWN + '" stroke-width="2" fill="none"/>'; }
    return s;
  }
  var picDrought = pic(
    rect(12, 62, 110, 158, '#b45309', '#fffbeb') + rect(140, 62, 120, 158, ORANGE, '#fff') + rect(278, 62, 110, 158, ORANGE, '#fff') +
    sun(42, 32, 11) + lab(218, 30, 'Hạn kéo dài (minh hoạ)', 'Long drought (demo)', '#b45309', 23) +
    maizeIcon(67, 102, 0.72) + cracked(22, 130, 90) +
    arrow(122, 108, 140, 108, ORANGE, 4) + icon('chuot', 200, 108, 0.58) +
    arrow(260, 108, 278, 108, ORANGE, 4) + owlIcon(333, 106, 0.78) +
    lab(67, 186, 'ngô còi', 'stunted', GREEN, 23) + lab(200, 186, 'chuột: ?', 'mice: ?', PURPLE, 23) + lab(333, 186, 'cú: ?', 'owls: ?', PURPLE, 23), 240);

  function mcFull(id, kind, prompt, figure, options, explain) {
    return { id: id, type: 'mcq', kind: kind, prompt: prompt, figure: figure, explain: explain,
      options: options.map(function (o, i) { return i === 0 ? { text: o[0], correct: true, feedback: o[1] } : { text: o[0], feedback: o[1] }; }) };
  }
  function q(vi, en) { return { vi: vi, en: en }; }

  KL.registerLesson({
    id: 'b8-ecosystem',
    version: 7,
    minutes: 35,
    summary: { vi: 'Cáo không ăn cỏ, rắn không ăn lúa. Vì sao mất một loài săn mồi lại có thể làm cây cối bị ăn hại nhiều hơn?', en: 'Foxes do not eat grass and snakes do not eat rice. Why can losing a predator lead to more plants being eaten?' },

    terms: [
      { vi: 'nhân tố sinh thái', en: 'ecological factor', note: { vi: 'mọi thứ xung quanh ảnh hưởng tới sinh vật', en: 'anything around a living thing that affects it' } },
      { vi: 'nhân tố vô sinh', en: 'abiotic factor', note: { vi: 'ánh sáng, nhiệt độ, nước, đất…', en: 'light, temperature, water, soil…' } },
      { vi: 'nhân tố hữu sinh', en: 'biotic factor', note: { vi: 'các sinh vật khác, kể cả con người', en: 'other living things, people included' } },
      { vi: 'quần thể sinh vật', en: 'population' },
      { vi: 'quần xã sinh vật', en: 'community' },
      { vi: 'hệ sinh thái', en: 'ecosystem' },
      { vi: 'sinh vật sản xuất', en: 'producer' },
      { vi: 'sinh vật tiêu thụ', en: 'consumer' },
      { vi: 'sinh vật phân giải', en: 'decomposer' },
      { vi: 'chuỗi thức ăn', en: 'food chain' },
      { vi: 'lưới thức ăn', en: 'food web' },
      { vi: 'cân bằng tự nhiên', en: 'balance of nature' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Chuỗi, lưới thức ăn và bảo vệ hệ sinh thái Việt Nam', en: 'Food chains, webs, and protecting Vietnam ecosystems' },
        url: 'https://www.youtube.com/watch?v=wmSmWhKTmLk' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Khái niệm hệ sinh thái và thành phần vô sinh, hữu sinh', en: 'Ecosystem concepts and biotic vs. abiotic factors' },
        url: 'https://www.youtube.com/watch?v=FI3UAMTHYmU' },
      { kind: 'video', lang: 'vi', source: 'vninfographic', verified: '2026-12-16',
        title: { vi: 'Đồ họa tóm tắt chuỗi thức ăn, tháp và bảo vệ sinh thái', en: 'Infographic on food webs, pyramids, and conservation' },
        url: 'https://www.youtube.com/watch?v=6VmDR2Lw8kc' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Chuỗi và lưới thức ăn (tiếng Anh)', en: 'Food chains and food webs explained' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('food chains and food webs explained for students') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Ở một vùng đồng cỏ có cỏ, thỏ rừng và cáo, người ta săn bắt gần hết loài cáo. Cáo không hề ăn cỏ, nên nhiều người nghĩ đồng cỏ sẽ chẳng bị ảnh hưởng gì.', en: 'On a grassland with grass, wild rabbits and foxes, people hunt almost all the foxes. Foxes never eat grass, so many think the grass will not be affected.' },
        figure: { svg: picHook, alt: { vi: 'Bên trái là con cáo bị gạch chéo do bị săn bắt hết. Bên phải là ba bụi cỏ và một con thỏ rừng kèm dấu hỏi.', en: 'Left: a fox crossed out after being hunted. Right: three clumps of grass and a rabbit with a question mark above.' } },
        prompt: { vi: 'Khi gần như hết cáo, lúc đầu thảm cỏ trên đồng có thể thay đổi ra sao?', en: 'With almost all the foxes gone, how may the grassland change at first?' },
        options: [
          { text: { vi: 'Cỏ mọc dày hơn nhiều, vì đồng cỏ bớt được một loài thú ăn thịt', en: 'Grass grows much thicker because there is one predator fewer' } },
          { text: { vi: 'Cỏ giữ nguyên hoàn toàn, vì loài cáo vốn không ăn cỏ', en: 'Grass stays completely unchanged because foxes never eat grass' } },
          { text: { vi: 'Cỏ có thể bị ăn nhiều hơn, vì thỏ bớt kẻ săn mồi nên tăng nhanh', en: 'More grass may be eaten because rabbits have fewer predators and grow' } }
        ],
        answer: 2,
        reveal: { vi: 'Cáo săn thỏ. Khi mất cáo, lúc đầu thỏ rừng bớt kẻ săn mồi nên có thể tăng nhanh và ăn nhiều cỏ hơn. Cáo không ăn cỏ, nhưng cáo, thỏ và cỏ gắn với nhau trong **lưới thức ăn**.', en: 'Foxes hunt rabbits. Without foxes, rabbits have fewer predators at first, so they may multiply and eat more grass. Foxes never eat grass, yet foxes, rabbits and grass share one **food web**.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Máy thí nghiệm có hai trò. Ở trò **Lưới thức ăn**, con chọn một loài, chọn bắt hết hay thả thêm, rồi **dự đoán trước** khi thấy kết quả. Ở trò **Phân loại sinh vật**, con xếp mỗi sinh vật vào nhóm sản xuất, tiêu thụ hoặc phân giải.', en: 'The lab has two games. In **Food web**, pick a species, choose to remove it or add more, then **predict first** before you see the result. In **Sort the organisms**, sort each into producer, consumer or decomposer.' },
        widget: 'b8-ecosystem/food-web',
        tasks: [
          { id: 'snake', auto: true, text: { vi: 'Con chọn **Rắn**, bấm **Bắt hết loài này** và dự đoán đúng: thức ăn của rắn lúc đầu có thể thay đổi thế nào?', en: 'Pick **Snake**, press **Remove this species** and predict correctly: how may the food of snakes change at first?' } },
          { id: 'pest', auto: true, text: { vi: 'Con bắt hết **Sâu**, dự đoán đúng loài ăn sâu sẽ ra sao, rồi bấm **Xem vòng sau**. Lúa có chắc chắn tốt hơn không?', en: 'Remove the **Caterpillar**, predict correctly what happens to its eater, then press **See the next ring**. Is the rice sure to do better?' } },
          { id: 'chains', auto: true, text: { vi: 'Con bấm **Xem chuỗi tiếp theo** cho tới khi thấy hết các chuỗi thức ăn trong lưới. Có mấy chuỗi?', en: 'Press **Show the next chain** until you have seen every food chain in the web. How many are there?' } },
          { id: 'sort', auto: true, text: { vi: 'Trong trò **Phân loại sinh vật**, con xếp đúng cả 10 thẻ nhé.', en: 'In **Sort the organisms**, sort all 10 cards correctly.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Ở máy thí nghiệm, rắn không ăn lúa mà bắt hết rắn vẫn có thể làm lúa giảm. Muốn hiểu vì sao, ta bắt đầu từ nơi các sinh vật sống.', en: 'In the lab, snakes never eat rice, yet removing them can still harm the rice. To see why, start from where living things live.' } },
          { type: 'chain', title: { vi: 'Từ môi trường tới hệ sinh thái', en: 'From surroundings to ecosystem' }, items: [
            { svg: picFactors, alt: { vi: 'Hai ô. Nhân tố vô sinh: mặt trời, giọt nước, đất. Nhân tố hữu sinh: con ếch, con sâu và một người nông dân đội nón.', en: 'Two boxes. Abiotic factors: the sun, a water drop, soil. Biotic factors: a frog, a caterpillar and a farmer in a conical hat.' },
              text: { vi: 'Nắng, nước, đất là **nhân tố vô sinh**. Các sinh vật khác và con người là **nhân tố hữu sinh**.', en: 'Sunlight, water and soil are **abiotic factors**. Other living things and people are **biotic factors**.' } },
            { svg: picPopulation, alt: { vi: 'Năm con ếch đồng cùng loài trên một cánh đồng.', en: 'Five frogs of the same species in one field.' },
              text: { vi: 'Các con ếch đồng cùng loài, sống chung một cánh đồng và sinh sản với nhau tạo thành một **quần thể**.', en: 'Frogs of one species living in the same field and breeding together form a **population**.' } },
            { svg: picCommunity, alt: { vi: 'Trên cánh đồng có lúa, sâu, châu chấu, ếch, chuột và rắn sống chung.', en: 'Rice, caterpillars, grasshoppers, frogs, rats and a snake living together in a field.' },
              text: { vi: 'Nhiều quần thể khác loài như lúa, sâu, ếch, chuột, rắn cùng sống ở ruộng, gắn bó với nhau tạo thành một **quần xã**.', en: 'Populations of many species, such as rice, caterpillars, frogs, rats and snakes, living together in the field form a **community**.' } },
            { svg: picEcosystem, alt: { vi: 'Khung nét đứt bao quanh các sinh vật trong ruộng cùng mặt trời, nước và đất, cho thấy quần xã cộng sinh cảnh bằng hệ sinh thái.', en: 'A dashed frame round the organisms of the field together with the sun, the water and the soil: community plus habitat equals ecosystem.' },
              text: { vi: 'Quần xã cùng **sinh cảnh** của nó (nắng, nước, đất) tạo thành **hệ sinh thái** ruộng lúa.', en: 'The community together with its **habitat** (sun, water, soil) forms the rice-field **ecosystem**.' } }
          ] },
          { type: 'callout', kind: 'real', text: { vi: 'Rừng, biển, hồ là hệ sinh thái tự nhiên. Ruộng lúa, ao cá, vườn cây do con người tạo ra và chăm sóc là hệ sinh thái nhân tạo.', en: 'Forests, seas and lakes are natural ecosystems. Rice fields, fish ponds and orchards, made and tended by people, are artificial ecosystems.' } },
          { type: 'chain', title: { vi: 'Ai ăn ai trong chuỗi thức ăn?', en: 'Who eats whom: the food chain' }, items: [
            { svg: picProducer, alt: { vi: 'Ánh sáng mặt trời chiếu vào cây lúa. Mũi tên từ cây lúa chỉ ra chất hữu cơ.', en: 'Sunlight shines on a rice plant. An arrow leads from the plant to organic matter.' },
              text: { vi: 'Lúa có diệp lục, dùng ánh sáng để tự tạo chất hữu cơ. Lúa là **sinh vật sản xuất**.', en: 'Rice has chlorophyll and uses light to make its own organic matter. Rice is a **producer**.' } },
            { svg: picArrow, alt: { vi: 'Mũi tên lớn đi từ cây lúa (bị ăn) sang con sâu (ăn). Trên mũi tên ghi thức ăn, năng lượng.', en: 'A big arrow goes from the rice plant (eaten) to the caterpillar (eater), labelled food, energy.' },
              text: { vi: 'Sâu ăn lá lúa. Mũi tên vẽ từ lúa sang sâu, tức là từ sinh vật bị ăn tới sinh vật ăn.', en: 'Caterpillars eat rice leaves. The arrow goes from rice to caterpillar: from the eaten to the eater.' } },
            { svg: picChain, alt: { vi: 'Chuỗi thức ăn chăn thả gồm cỏ, châu chấu, ếch, đại bàng với mũi tên từ trái sang phải. Cỏ là sinh vật sản xuất, ba loài sau là sinh vật tiêu thụ.', en: 'Grazing food chain: grass, grasshopper, frog, eagle with arrows from left to right. Grass is the producer; the other three are consumers.' },
              text: { vi: 'Mỗi loài là một mắt xích của **chuỗi thức ăn**; loài ăn cây xanh là tiêu thụ bậc 1, rồi bậc 2, bậc 3…', en: 'Each species is a link in the **food chain**: plant-eaters are first-order consumers, then second-, third-order…' } },
            { svg: picDecomposer, alt: { vi: 'Lá rụng đi tới nấm, vi khuẩn; nấm, vi khuẩn tạo ra chất vô cơ trong đất; chất vô cơ đi tới cây lúa.', en: 'Dead leaves go to fungi and bacteria; these make minerals in the soil; the minerals go to the rice plant.' },
              text: { vi: 'Nấm, vi khuẩn phân giải xác và chất thải thành chất vô cơ trả lại đất cho cây. Đó là **sinh vật phân giải**.', en: 'Fungi and bacteria break down remains and waste into minerals that go back to the soil for plants. They are **decomposers**.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Mũi tên chỉ từ con ăn sang con bị ăn."** Ngược rồi. Mũi tên chỉ đường đi của thức ăn, từ lúa sang sâu, từ sâu sang ếch. Đầu mũi tên luôn chỉ vào con ăn.', en: '**"The arrow points from the eater to the eaten."** The other way round. The arrow shows where the food goes: rice to caterpillar, caterpillar to frog. The head always points at the eater.' } },
          { type: 'check', question: { id: 'c-arrow', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Bạn Hoa vẽ: cỏ → châu chấu → ếch. Bạn muốn thêm con rắn ăn ếch. Hoa phải vẽ thêm thế nào?', en: 'Hoa draws: grass → grasshopper → frog. She wants to add a snake that eats the frog. What should she draw?' },
            options: [
              { text: { vi: 'Mũi tên từ ếch sang rắn, vì ếch là thức ăn của rắn', en: 'An arrow from frog to snake, since the frog is its food' }, correct: true, feedback: { vi: 'Đúng. Thức ăn và năng lượng đi từ ếch sang rắn.', en: 'Right. Food and energy go from the frog to the snake.' } },
              { text: { vi: 'Mũi tên từ rắn sang ếch, vì rắn là con đi săn ếch', en: 'An arrow from snake to frog, since the snake hunts it' }, feedback: { vi: 'Mũi tên không chỉ con đi săn. Nó chỉ nơi thức ăn đi tới.', en: 'The arrow does not show who hunts. It shows where the food goes.' } },
              { text: { vi: 'Mũi tên từ rắn sang cỏ, để chuỗi nối thành một vòng', en: 'An arrow from snake to grass, so the chain is a loop' }, feedback: { vi: 'Cỏ không ăn rắn, nên không có mũi tên này trong chuỗi.', en: 'Grass does not eat snakes, so this arrow is not in the chain.' } }
            ],
            explain: { vi: 'Chuỗi mới là cỏ → châu chấu → ếch → rắn. Mỗi mũi tên đi từ sinh vật bị ăn tới sinh vật ăn nó.', en: 'The new chain is grass → grasshopper → frog → snake. Each arrow goes from the eaten to the eater.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Nấm, vi khuẩn chẳng có ích gì."** Nhiều loài nấm và vi khuẩn phân giải xác, lá rụng và chất thải. Nhờ vậy cây có thứ để dùng lại.', en: '**"Fungi and bacteria are useless."** Many fungi and bacteria break down remains, dead leaves and waste, so plants can reuse what is in them.' } },
          { type: 'chain', title: { vi: 'Lưới thức ăn và cân bằng tự nhiên', en: 'Food webs and the balance of nature' }, items: [
            { svg: picWeb, alt: webAlt,
              text: { vi: 'Các chuỗi thức ăn có mắt xích chung như ếch, chuột, rắn đan vào nhau thành **lưới thức ăn**.', en: 'Food chains that share links, such as frogs, rats and snakes, weave into a **food web**.' } },
            { svg: picNoSnake, alt: { vi: 'Lưới thức ăn khi gạch bỏ rắn cho thấy chuột và ếch có dấu tăng, đại bàng có dấu giảm, còn các loài khác giữ nguyên.', en: 'The web with the snake crossed out: rat and frog marked up, eagle marked down, the rest unchanged.' },
              text: { vi: 'Khi bắt hết rắn, lúc đầu chuột và ếch bớt kẻ săn mồi nên dễ tăng, còn đại bàng thiếu mồi dễ giảm.', en: 'Without snakes, rats and frogs have fewer predators and may rise at first, while eagles lose prey and may fall.' } },
            { svg: picRats, alt: { vi: 'Khi còn rắn có 4 khóm lúa và 2 con chuột. Khi hết rắn có 5 con chuột và chỉ còn 2 khóm lúa.', en: 'With snakes: 4 rice plants and 2 rats. No snakes: 5 rats and only 2 rice plants left.' },
              text: { vi: 'Chuột tăng thì lúa có thể bị ăn nhiều hơn. Rắn không ăn lúa, nhưng mất rắn vẫn có thể làm hại lúa.', en: 'More rats can mean more rice eaten. Snakes never eat rice, yet losing them can still harm the rice.' } },
            { svg: picBalance, alt: { vi: 'Đồ thị minh hoạ cho thấy số chuột lên xuống quanh mức cân bằng, rồi tăng vọt sau khi bắt hết rắn.', en: 'Illustrative graph: the number of rats swings around the balance line, then shoots up after the snakes are caught.' },
              text: { vi: 'Số lượng mỗi loài dao động quanh một mức gọi là **cân bằng tự nhiên**. Mất rắn, cân bằng ấy dễ vỡ.', en: 'Each species swings around one level: the **balance of nature**. Lose the snakes and that balance can break.' } }
          ] },
          { type: 'callout', kind: 'model', text: { vi: 'Lưới ở đây chỉ có 7 loài cho dễ nhìn. Ruộng thật có hàng trăm loài như chim, cá, nhện, ốc nên ta chỉ dự đoán chiều thay đổi **lúc đầu** và nói **có thể**, không đoán chắc số con.', en: 'This web has only 7 species so it is easy to read. Real fields have hundreds of species, so we only predict the **initial** direction as what **may** happen, never exact counts.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Diệt hết sâu thì lúa luôn tốt hơn."** Chưa chắc. Trong lưới này, hết sâu thì ếch bớt mồi, rắn cũng bớt mồi, chuột có thể tăng.', en: '**"Killing every pest always helps the rice."** Not always. In this web, without caterpillars frogs lose food, then snakes do, and rats may rise.' } },
          { type: 'check', question: { id: 'c-spray', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nhện ăn rầy nâu, rầy nâu hút nhựa lúa. Sau khi người lớn phun thuốc, nhện chết gần hết, rầy còn sót một ít. Vài tuần sau, rầy có thể ra sao?', en: 'Spiders eat planthoppers, which suck rice sap. After adults spray, almost all spiders die and a few planthoppers survive. What may happen to the planthoppers weeks later?' },
            options: [
              { text: { vi: 'Rầy có thể tăng mạnh, vì còn rất ít nhện ăn chúng', en: 'They may surge, because few spiders are left to eat them' }, correct: true, feedback: { vi: 'Đúng. Rầy sinh sản nhanh mà nhện còn ít, nên rầy có thể bùng lên.', en: 'Right. Planthoppers breed fast and few spiders are left, so they may surge.' } },
              { text: { vi: 'Rầy sẽ giảm dần, vì không còn nhện để làm thức ăn', en: 'They will fall, because there are no spiders to feed on' }, feedback: { vi: 'Rầy hút nhựa lúa. Nhện ăn rầy, không phải ngược lại.', en: 'Planthoppers suck rice sap. Spiders eat them, not the other way round.' } },
              { text: { vi: 'Rầy sẽ giữ nguyên, vì nhện và rầy đều bị phun thuốc', en: 'They stay the same, because both kinds were sprayed' }, feedback: { vi: 'Nhện mất gần hết nên rầy bớt kẻ ăn. Hai loài không thay đổi như nhau.', en: 'Spiders are nearly gone, so planthoppers have fewer enemies. The two do not change alike.' } }
            ],
            explain: { vi: 'Mất con ăn rầy thì số rầy còn sót có thể tăng nhanh. Thuốc trừ sâu chỉ do người lớn dùng, đúng hướng dẫn.', en: 'When their predators are gone, the surviving planthoppers may multiply fast. Only adults use pesticides, following the instructions.' } } },
          { type: 'callout', kind: 'real', text: { vi: 'Nhiều loài cùng sống tạo nên **đa dạng sinh học**. Để giữ cân bằng tự nhiên, ta không săn bắt rắn, ếch, chim ngoài đồng và cùng bảo vệ rừng.', en: 'Many species living together make up **biodiversity**. To keep the balance of nature, do not hunt snakes, frogs or birds in fields, and protect forests.' } },
          { type: 'callout', kind: 'warning', text: { vi: 'Ra đồng quan sát cùng bố mẹ: chỉ nhìn, không chạm rắn, ong, sâu róm, nấm lạ hay chai thuốc trừ sâu (chỉ người lớn dùng). Về nhà rửa tay xà phòng.', en: 'Observe fields with a parent: only look, never touch snakes, bees, caterpillars, wild mushrooms, or pesticide bottles (adults only). Wash hands with soap afterwards.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: { vi: 'Bản đồ hệ sinh thái ruộng lúa. Trên: phần vô sinh (nắng, nước, đất). Giữa: chuỗi lúa, chuột, rắn, đại bàng; lúa là sinh vật sản xuất, ba loài sau là sinh vật tiêu thụ. Xác, chất thải của cả cây và con vật đi xuống nấm và vi khuẩn; chất khoáng quay về cây lúa.', en: 'Map of the rice-field ecosystem. Top: the abiotic part (sun, water, soil). Middle: rice, rat, snake, eagle; rice is the producer, the other three are consumers. Remains and waste of plants and animals go down to fungi and bacteria; minerals return to the rice.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picLevels, alt: { vi: 'Ba khung lồng nhau cho thấy quần thể ếch nằm trong quần xã, còn quần xã nằm trong hệ sinh thái có mặt trời.', en: 'Three nested frames: a population of frogs inside a community, inside an ecosystem with the sun.' },
            text: { vi: 'Một loài: quần thể; nhiều loài: quần xã; thêm sinh cảnh: hệ sinh thái.', en: 'One species: a population. Many species: a community. Add the habitat: an ecosystem.' } },
          { svg: picFactors, alt: { vi: 'Nhân tố vô sinh: nắng, nước, đất. Nhân tố hữu sinh: sinh vật khác, con người.', en: 'Abiotic: sun, water, soil. Biotic: other living things, people.' },
            text: { vi: 'Nhân tố sinh thái gồm nhân tố vô sinh và nhân tố hữu sinh.', en: 'Ecological factors are abiotic or biotic.' } },
          { svg: picGroups, alt: { vi: 'Lúa: sinh vật sản xuất. Ếch: sinh vật tiêu thụ. Nấm: sinh vật phân giải.', en: 'Rice: producer. Frog: consumer. Mushroom: decomposer.' },
            text: { vi: 'Hệ sinh thái có sinh vật sản xuất, tiêu thụ và phân giải.', en: 'An ecosystem has producers, consumers and decomposers.' } },
          { svg: picArrow, alt: { vi: 'Mũi tên từ lúa (bị ăn) sang sâu (ăn).', en: 'An arrow from rice (eaten) to caterpillar (eater).' },
            text: { vi: 'Mũi tên chỉ từ sinh vật bị ăn tới sinh vật ăn nó.', en: 'Arrows point from the eaten to the eater.' } },
          { svg: picWeb, alt: webAlt,
            text: { vi: 'Các chuỗi thức ăn có mắt xích chung tạo thành lưới thức ăn.', en: 'Food chains that share links make a food web.' } },
          { svg: picBalance, alt: { vi: 'Số chuột dao động quanh mức cân bằng rồi tăng vọt khi mất rắn.', en: 'Rat numbers swing around a balance level, then shoot up when the snakes are gone.' },
            text: { vi: 'Mất một loài, cả lưới dễ đổi; cần giữ cân bằng tự nhiên.', en: 'Lose one species and the web shifts: keep nature balanced.' } }
        ],
        links: [
          { lesson: 'b7-photosynthesis', note: { vi: 'Ôn lại bài quang hợp lớp 7 để hiểu cây xanh lấy thức ăn từ đâu.', en: 'Review grade 7 photosynthesis to see where green plants get their food.' } },
          { lesson: 'b8-populations-communities', note: { vi: 'Muốn phân tích sâu hơn về quần thể, mật độ và độ đa dạng loài của quần xã, con xem lại bài Quần thể và quần xã sinh vật.', en: 'For deeper traits of populations and species diversity in communities, review Populations and communities.' } },
          { lesson: 'b8-environment', note: { vi: 'Khi con người làm đổi sinh cảnh hoặc săn bắt quá mức, cân bằng tự nhiên bị phá vỡ. Xem tiếp bài Cân bằng tự nhiên và bảo vệ môi trường.', en: 'When people alter habitats or overhunt, natural balance breaks. Continue with Natural balance and protecting the environment.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-roles', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi sinh vật vào đúng nhóm trong hệ sinh thái.', en: 'Put each organism in its group in the ecosystem.' },
            buckets: [ { id: 'prod', label: { vi: 'Sinh vật sản xuất', en: 'Producer' } }, { id: 'cons', label: { vi: 'Sinh vật tiêu thụ', en: 'Consumer' } }, { id: 'deco', label: { vi: 'Sinh vật phân giải', en: 'Decomposer' } } ],
            items: [
              { text: { vi: 'Cây ngô', en: 'A maize plant' }, bucket: 'prod', feedback: { vi: 'Cây ngô có diệp lục, tự quang hợp tạo chất hữu cơ.', en: 'Maize has chlorophyll and makes its own organic matter by photosynthesis.' } },
              { text: { vi: 'Tảo trong ao', en: 'Algae in a pond' }, bucket: 'prod', feedback: { vi: 'Tảo có diệp lục và quang hợp, nên đứng đầu chuỗi thức ăn dưới nước.', en: 'Algae have chlorophyll and photosynthesise, so they start the food chains in water.' } },
              { text: { vi: 'Con bò ăn cỏ', en: 'A cow eating grass' }, bucket: 'cons', feedback: { vi: 'Bò không tự tạo được chất hữu cơ mà phải ăn cỏ, nên là sinh vật tiêu thụ bậc 1.', en: 'A cow cannot make organic matter; it eats grass: a first-order consumer.' } },
              { text: { vi: 'Con cá rô', en: 'A climbing perch' }, bucket: 'cons', feedback: { vi: 'Cá rô ăn tép, ấu trùng, nên là sinh vật tiêu thụ.', en: 'The perch eats shrimps and larvae, so it is a consumer.' } },
              { text: { vi: 'Con đại bàng', en: 'An eagle' }, bucket: 'cons', feedback: { vi: 'Đại bàng đứng cuối chuỗi nhưng vẫn ăn sinh vật khác, nên là sinh vật tiêu thụ.', en: 'The eagle is at the end of the chain but still eats other animals, so it is a consumer.' } },
              { text: { vi: 'Nấm mọc trên gỗ mục', en: 'Fungi on rotting wood' }, bucket: 'deco', feedback: { vi: 'Nấm không có diệp lục, sống nhờ phân giải gỗ mục thành chất vô cơ.', en: 'Fungi have no chlorophyll; they live by breaking rotting wood down into minerals.' } },
              { text: { vi: 'Vi khuẩn làm lá rụng mục ra', en: 'Bacteria rotting fallen leaves' }, bucket: 'deco', feedback: { vi: 'Những vi khuẩn này phân giải xác lá thành chất vô cơ trả lại đất.', en: 'These bacteria break dead leaves into minerals that go back to the soil.' } }
            ],
            explain: { vi: 'Tự tạo chất hữu cơ nhờ ánh sáng là sinh vật sản xuất. Ăn sinh vật khác là sinh vật tiêu thụ. Phân giải xác, chất thải thành chất vô cơ là sinh vật phân giải.', en: 'Makes its own organic matter with light: producer. Eats other living things: consumer. Breaks remains and waste into minerals: decomposer.' } },

          { id: 'p-arrow-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam vẽ một chuỗi thức ăn đầy đủ ở vườn rau: sâu → chim sâu → diều hâu. Chuỗi này sai ở đâu?', en: 'Nam draws what he calls a complete garden food chain: caterpillar → songbird → hawk. What is wrong with it?' },
            options: [
              { text: { vi: 'Thiếu sinh vật sản xuất, chẳng hạn cây cải, ở đầu chuỗi', en: 'It lacks a producer, such as a cabbage, at the start' }, correct: true, feedback: { vi: 'Đúng. Sâu không tự tạo chất hữu cơ. Trước nó phải có cây mà nó ăn.', en: 'Right. Caterpillars cannot make organic matter. The plant they eat must come first.' } },
              { text: { vi: 'Mũi tên phải đổi chiều, đi từ diều hâu về phía con sâu', en: 'The arrows must be reversed, from hawk to caterpillar' }, feedback: { vi: 'Chiều mũi tên của Nam đúng: từ con bị ăn tới con ăn.', en: 'Nam’s arrows are right: from the eaten to the eater.' } },
              { text: { vi: 'Diều hâu phải đứng đầu chuỗi vì nó săn được chim sâu', en: 'The hawk must come first because it hunts songbirds' }, feedback: { vi: 'Con ăn sau cùng đứng ở cuối chuỗi, không phải ở đầu.', en: 'The last eater stands at the end of the chain, not at the start.' } },
              { text: { vi: 'Phải thêm nấm vào giữa con sâu và chim sâu thì mới đủ', en: 'Fungi must be added between caterpillar and songbird' }, feedback: { vi: 'Nấm phân giải xác và chất thải, không đứng giữa sâu và chim sâu.', en: 'Fungi break down remains and waste; they do not stand between caterpillar and bird.' } }
            ],
            explain: { vi: 'Sâu ăn lá cây, nên chuỗi phải bắt đầu từ cây: rau cải → sâu → chim sâu → diều hâu.', en: 'Caterpillars eat leaves, so the chain must start with a plant: cabbage → caterpillar → songbird → hawk.' } },

          { id: 'p-ecosystem', type: 'mcq', kind: 'explain',
            figure: { svg: picPond, alt: { vi: 'Một cái ao có cá, tép, bèo, rong, bùn và ánh nắng.', en: 'A pond with fish, shrimps, duckweed, water plants, mud and sunlight.' } },
            prompt: { vi: 'Ao nhà bác Ba có cá rô, tép, tảo, bèo, cùng bùn, nước và ánh sáng. Tập hợp nào là một hệ sinh thái?', en: 'Uncle Ba\'s pond has perch, shrimps, algae, duckweed, plus mud, water and light. Which set is an ecosystem?' },
            options: [
              { text: { vi: 'Tất cả các sinh vật cùng với bùn, nước và ánh sáng', en: 'All living things together with mud, water and light' }, correct: true, feedback: { vi: 'Hệ sinh thái gồm quần xã sinh vật cùng sinh cảnh, ở đây là bùn, nước và ánh sáng.', en: 'An ecosystem is the community plus its habitat, here the mud, water and light.' } },
              { text: { vi: 'Chỉ tập hợp cá rô, tép, tảo và bèo trong ao', en: 'Only the perch, shrimps, algae and duckweed' }, feedback: { vi: 'Đó mới là quần xã. Còn thiếu sinh cảnh là bùn, nước, ánh sáng.', en: 'That is only the community. The habitat, mud, water and light, is missing.' } },
              { text: { vi: 'Chỉ riêng đàn cá rô cùng loài trong cái ao', en: 'Only the single group of perch in the pond' }, feedback: { vi: 'Đàn cá rô cùng loài là một quần thể, chưa phải hệ sinh thái.', en: 'Perch of one species form a population, not an ecosystem.' } },
              { text: { vi: 'Chỉ lớp bùn đáy, nước ao và ánh sáng trời', en: 'Only the bottom mud, pond water and sunlight' }, feedback: { vi: 'Đó là sinh cảnh, phần vô sinh. Thiếu sinh vật thì chưa thành hệ sinh thái.', en: 'That is the habitat, the non-living part. Without living things it is not an ecosystem.' } }
            ],
            explain: { vi: 'Quần thể là một loài, quần xã là nhiều loài, còn hệ sinh thái là quần xã cộng sinh cảnh.', en: 'Population: one species. Community: many species. Ecosystem: community plus habitat.' } },

          { id: 'p-pond-order', type: 'order', kind: 'explain',
            prompt: { vi: 'Xếp các sinh vật trong ao thành một chuỗi thức ăn, bắt đầu từ sinh vật sản xuất.', en: 'Arrange the pond organisms into a food chain, starting with the producer.' },
            items: [
              { text: { vi: 'Tảo', en: 'Algae' } },
              { text: { vi: 'Tép', en: 'Shrimp' } },
              { text: { vi: 'Cá rô', en: 'Perch' } },
              { text: { vi: 'Cò', en: 'Egret' } }
            ],
            wrongFeedback: { vi: 'Con tìm sinh vật tự tạo được chất hữu cơ để đặt đầu tiên, rồi hỏi tiếp "loài nào ăn loài này?".', en: 'Find the organism that makes its own organic matter and put it first, then keep asking "who eats it?".' },
            explain: { vi: 'Tảo quang hợp nên đứng đầu. Tép ăn tảo, cá rô ăn tép, cò bắt cá rô, thành chuỗi tảo → tép → cá rô → cò.', en: 'Algae photosynthesise, so they come first. Shrimps eat algae, perch eat shrimps, egrets catch perch: algae → shrimp → perch → egret.' } },

          { id: 'p-level', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Trong chuỗi lúa → sâu → ếch → rắn → đại bàng, rắn là sinh vật tiêu thụ bậc mấy?', en: 'In the chain rice → caterpillar → frog → snake → eagle, what order of consumer is the snake?' },
            answer: 3, tolerance: 0,
            commonErrors: [
              { value: 4, feedback: { vi: 'Con đã đếm cả lúa. Lúa là sinh vật sản xuất, không phải sinh vật tiêu thụ.', en: 'You counted the rice too. Rice is a producer, not a consumer.' } },
              { value: 2, feedback: { vi: 'Con thử đếm lại từ đầu chuỗi, theo chiều mũi tên, và đừng bỏ sót loài nào.', en: 'Count again from the start of the chain, along the arrows, without missing a species.' } }
            ],
            wrongFeedback: { vi: 'Bậc 1 là loài ăn sinh vật sản xuất. Con tìm loài đó rồi đếm theo chiều mũi tên.', en: 'First-order means the species that eats the producer. Find it, then count along the arrows.' },
            explain: { vi: 'Rắn là sinh vật tiêu thụ bậc 3 (sâu bậc 1, ếch bậc 2, rắn bậc 3).', en: 'The snake is a third-order consumer (caterpillar 1st, frog 2nd, snake 3rd).' } },

          mcFull('b8-eco-whatif-drought-rice', 'what-if', q('Xét chuỗi ngô → chuột đồng → cú mèo. Nếu hạn hán kéo dài làm ruộng ngô còi cọc (minh hoạ), số chuột đồng và cú mèo lúc đầu có thể đổi thế nào?', 'In the chain maize → field mouse → owl, if a long drought stunts the maize (illustrative), how may field mouse and owl numbers change at first?'),
            { svg: picDrought, alt: q('Ba khung chuỗi thức ăn: ruộng ngô còi cọc do hạn (minh hoạ) nối mũi tên sang chuột đồng có dấu hỏi và cú mèo có dấu hỏi.', 'Three-box chain: drought-stunted maize (illustrative) pointing to field mouse marked ? and owl marked ?.') }, [
              [q('Chuột đồng có thể giảm vì thiếu ngô, kéo theo cú mèo giảm', 'Field mice may fall from less maize, and owls may fall too'), q('Đúng. Ngô là sinh vật sản xuất mở đầu chuỗi; khi ngô còi cọc do hạn, lúc đầu chuột đồng thiếu thức ăn có thể giảm, rồi cú mèo cũng có thể giảm theo.', 'Right. Maize is the producer starting the chain; when drought stunts maize, field mice may fall at first from food shortage, and owls may then fall too.')],
              [q('Chuột đồng tăng mạnh vì trời khô nóng, còn cú mèo vẫn giữ nguyên', 'Field mice surge in hot dry weather while owl numbers never shift'), q('Khi nguồn thức ăn chính là ngô còi cọc và ít đi, chuột đồng khó tăng mạnh mà thường giảm trước, kéo theo cú mèo thiếu mồi.', 'When their main food (maize) becomes scarce, field mice cannot surge; both mice and owls may decline.')],
              [q('Chỉ có cây ngô giảm, còn chuột đồng và cú mèo giữ nguyên', 'Only maize decreases while field mice and owls stay same'), q('Các mắt xích phụ thuộc nguồn thức ăn của mắt xích đứng trước; sinh vật sản xuất giảm có thể kéo các bậc tiêu thụ giảm theo.', 'Each link relies on the one before it for food; fewer producers can reduce the consumers above them.')]
            ], q('Nhân tố vô sinh (hạn kéo dài) làm giảm sinh vật sản xuất (ngô), nên lúc đầu các mắt xích tiêu thụ đứng sau (chuột đồng, rồi cú mèo) có thể giảm vì thiếu thức ăn.', 'Prolonged drought reduces the producer (maize), so consumers above it (field mice, then owls) may decline at first from food shortage.')),

          { id: 'p-no-frogs', type: 'multi', kind: 'what-if',
            figure: { svg: picForestWeb, alt: { vi: 'Lưới thức ăn khu rừng: cỏ nối sang thỏ, sóc và sâu; thỏ và sóc nối sang cáo; sâu nối sang chim sâu; cáo nối sang sói.', en: 'Forest food web: grass to rabbit, squirrel and insect; rabbit and squirrel to fox; insect to songbird; fox to wolf.' } },
            prompt: { vi: 'Nhìn lưới thức ăn khu rừng. Nếu số **cáo** giảm mạnh, những thay đổi **trực tiếp** nào có thể xảy ra lúc đầu?', en: 'Look at the forest food web. If **fox** numbers drop sharply, which **direct** changes may happen at first?' },
            options: [
              { text: { vi: 'Thỏ có thể tăng vì bớt kẻ săn mồi', en: 'Rabbits may rise with fewer predators' }, correct: true, feedback: { vi: 'Mũi tên thỏ → cáo cho biết cáo săn thỏ. Ít cáo thì lúc đầu thỏ có thể tăng.', en: 'The arrow rabbit → fox shows foxes hunt rabbits. Fewer foxes means rabbits may rise at first.' } },
              { text: { vi: 'Sóc có thể tăng vì bớt kẻ săn mồi', en: 'Squirrels may rise with fewer predators' }, correct: true, feedback: { vi: 'Cáo cũng săn sóc, nên lúc đầu sóc có thể tăng.', en: 'Foxes hunt squirrels too, so squirrels may also rise at first.' } },
              { text: { vi: 'Sói có thể giảm vì mất nguồn thức ăn', en: 'Wolves may fall from losing food' }, correct: true, feedback: { vi: 'Mũi tên cáo → sói cho thấy sói ăn cáo. Ít cáo thì lúc đầu sói có thể thiếu mồi và giảm.', en: 'The arrow fox → wolf shows wolves hunt foxes. Fewer foxes means wolves may decline at first.' } },
              { text: { vi: 'Sâu có thể giảm vì trong rừng bớt cáo', en: 'Insects may fall with fewer foxes' }, feedback: { vi: 'Trong lưới này không có mũi tên nối sâu với cáo, nên đây không phải thay đổi trực tiếp.', en: 'In this web no arrow joins insects and foxes, so this is not a direct change.' } },
              { text: { vi: 'Chim sâu có thể tăng vì bớt cáo', en: 'Songbirds may rise with fewer foxes' }, feedback: { vi: 'Trong lưới này cáo không ăn chim sâu, nên đây không phải thay đổi trực tiếp.', en: 'In this web foxes do not eat songbirds, so this is not a direct change.' } }
            ],
            explain: { vi: 'Ảnh hưởng trực tiếp lúc đầu đi theo các mũi tên nối với cáo: con mồi của cáo (thỏ, sóc) có thể tăng, còn loài ăn cáo (sói) có thể giảm.', en: 'Direct initial effects follow arrows touching the fox: its prey (rabbits, squirrels) may rise, while its predator (wolves) may fall.' } },

          { id: 'p-no-decomposers', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Giả sử đất rừng không còn nấm và vi khuẩn phân giải. Lá rụng rất dày, vậy vì sao cây vẫn dần thiếu chất khoáng?', en: 'Suppose forest soil has no decomposing fungi or bacteria left. Fallen leaves lie thick, so why do trees slowly run short of minerals?' },
            options: [
              { text: { vi: 'Vì chất khoáng còn nằm trong lá chưa bị phân giải', en: 'Because the minerals stay locked in leaves that do not rot' }, correct: true, feedback: { vi: 'Đúng. Rễ không hút được chất khoáng khi nó còn nằm trong xác lá.', en: 'Right. Roots cannot take up minerals that are still locked in dead leaves.' } },
              { text: { vi: 'Vì lớp lá rụng dày hút hết chất khoáng trong đất', en: 'Because thick leaf litter soaks up all the soil minerals' }, feedback: { vi: 'Lá đã rụng không hút chất khoáng từ đất nữa.', en: 'Fallen leaves no longer take minerals from the soil.' } },
              { text: { vi: 'Vì rễ cây phải ăn nấm thì mới có được chất khoáng', en: 'Because roots must eat fungi in order to get minerals' }, feedback: { vi: 'Rễ hút chất khoáng tan trong nước, không ăn nấm.', en: 'Roots take in minerals dissolved in water; they do not eat fungi.' } }
            ],
            explain: { vi: 'Nấm và vi khuẩn phân giải lá rụng, trả chất khoáng về đất. Năng lượng thì không quay vòng như vậy, nó luôn phải lấy thêm từ ánh sáng.', en: 'Fungi and bacteria break down leaves and return minerals to the soil. Energy is not recycled like this; it must keep coming from sunlight.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Hiểu lưới thức ăn giúp bà con trồng lúa đỡ tốn thuốc, đỡ hại môi trường mà vẫn được mùa.', en: 'Understanding food webs helps farmers use less pesticide, harm the environment less and still get a good harvest.' },
        questions: [
          { id: 'a-photosynthesis', type: 'mcq', kind: 'connect',
            prompt: { vi: 'Vì sao các chuỗi thức ăn chăn thả trên cạn thường bắt đầu từ cây xanh, chứ không phải từ động vật?', en: 'Why do grazing food chains on land usually start with green plants rather than animals?' },
            options: [
              { text: { vi: 'Cây xanh quang hợp tự tạo chất hữu cơ cho chuỗi', en: 'Plants make organic matter through photosynthesis' }, correct: true, feedback: { vi: 'Như bài quang hợp lớp 7, cây dùng ánh sáng, nước và carbon dioxide để tạo chất hữu cơ, mở đầu chuỗi thức ăn chăn thả.', en: 'As in grade 7 photosynthesis, plants use light, water and carbon dioxide to make organic matter for the chain.' } },
              { text: { vi: 'Cây xanh đứng yên nên bị động vật ăn trước tiên', en: 'Green plants stay still, so animals eat them first' }, feedback: { vi: 'Đứng yên không quyết định thứ tự. Cây xanh đứng đầu vì tự tạo chất hữu cơ.', en: 'Staying still does not decide it. Plants come first because they make organic matter.' } },
              { text: { vi: 'Cây xanh hút sẵn toàn bộ chất hữu cơ từ đất', en: 'Green plants absorb ready-made food from soil' }, feedback: { vi: 'Đất chỉ cho cây nước và chất khoáng. Chất hữu cơ do lá tự tạo nhờ quang hợp.', en: 'Soil only gives water and minerals. Organic matter is made in leaves by photosynthesis.' } }
            ],
            explain: { vi: 'Cây xanh dùng năng lượng ánh sáng để tạo chất hữu cơ từ nước và carbon dioxide. Vì vậy chuỗi thức ăn chăn thả trên cạn thường bắt đầu từ cây xanh.', en: 'Green plants use light energy to make organic matter from water and carbon dioxide. That is why grazing food chains on land usually start with green plants.' } },

          { id: 'a-natural-enemy', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Người trồng lúa muốn nhện và ong kí sinh ở lại ruộng để ăn bớt sâu, rầy. Việc nào có ích nhất?', en: 'Rice growers want spiders and parasitic wasps to stay and keep pests down. Which action helps most?' },
            options: [
              { text: { vi: 'Trồng hoa ven bờ ruộng để chúng có chỗ ở và mật hoa', en: 'Grow flowers along the banks as shelter and nectar' }, correct: true, feedback: { vi: 'Đúng. Có chỗ trú và mật hoa thì thiên địch dễ ở lại gần ruộng.', en: 'Right. With shelter and nectar, natural enemies are more likely to stay near the field.' } },
              { text: { vi: 'Dọn sạch mọi cây cỏ ven bờ để chúng dễ tìm thấy sâu', en: 'Clear all plants from the banks so they find pests easily' }, feedback: { vi: 'Mất cây cỏ ven bờ thì thiên địch mất chỗ trú.', en: 'Without plants on the banks, natural enemies lose their shelter.' } },
              { text: { vi: 'Diệt sạch sâu từ đầu vụ để chúng khỏi mất công săn', en: 'Wipe out all pests early so they need not hunt at all' }, feedback: { vi: 'Không còn mồi thì thiên địch cũng bỏ đi.', en: 'With no prey left, natural enemies leave as well.' } }
            ],
            explain: { vi: 'Thiên địch cần chỗ ở và thức ăn. Chúng giữ sâu, rầy ở mức thấp, không ăn hết sạch.', en: 'Natural enemies need shelter and food. They keep pests low; they do not wipe them out.' } },

          { id: 'a-compost', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Mẹ ủ vỏ rau, lá khô trong thùng có nắp. Vài tháng sau được phân bón cho cây. Nhóm sinh vật nào làm việc này?', en: 'Mum puts vegetable peel and dry leaves in a lidded bin. A few months later she has compost for the plants. Which group of organisms did the work?' },
            options: [
              { text: { vi: 'Sinh vật phân giải như nấm và vi khuẩn đất', en: 'Decomposers such as soil fungi and bacteria' }, correct: true, feedback: { vi: 'Nấm và vi khuẩn phân giải vỏ rau, lá thành chất vô cơ, cây lại dùng được.', en: 'Fungi and bacteria break the peel and leaves into minerals that plants can use again.' } },
              { text: { vi: 'Sinh vật sản xuất như cây xanh, rong và tảo', en: 'Producers such as green plants and pond algae' }, feedback: { vi: 'Cây xanh tạo ra chất hữu cơ chứ không phân huỷ rác. Trong thùng ủ tối, cây cũng không quang hợp được.', en: 'Plants make organic matter; they do not break it down. In a dark compost bin there is no photosynthesis.' } },
              { text: { vi: 'Sinh vật tiêu thụ bậc cao như rắn, diều hâu', en: 'Top consumers such as snakes, hawks and owls' }, feedback: { vi: 'Động vật ăn thịt săn con mồi sống, không phân giải vỏ rau thành phân.', en: 'Predators eat live prey, not vegetable peel.' } }
            ],
            explain: { vi: 'Ủ phân là nhờ sinh vật phân giải trả chất vô cơ về đất, giúp khép kín vòng chất trong hệ sinh thái.', en: 'Composting uses decomposers to return minerals to the soil, closing the loop of matter in the ecosystem.' } },

          { id: 'a-diverse', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Một khu rừng có hàng trăm loài, còn một ruộng chỉ có vài loài. Mất một loài thì nơi nào ít bị xáo trộn hơn?', en: 'A forest has hundreds of species; a field has only a few. If one species is lost, which is less upset?' },
            options: [
              { text: { vi: 'Khu rừng, vì loài ăn nó còn mồi khác', en: 'The forest: its predators have other prey' }, correct: true, feedback: { vi: 'Lưới thức ăn nhiều loài có nhiều đường đi. Mất một mồi, con ăn nó vẫn còn mồi khác để sống.', en: 'A web with many species has many paths. Lose one prey and its predators still have others.' } },
              { text: { vi: 'Ruộng, vì có ít loài nên ít bị ảnh hưởng', en: 'The field: fewer species, so fewer are affected' }, feedback: { vi: 'Ít loài nghĩa là mỗi loài chỉ có ít mồi. Mất một mồi là con ăn nó dễ đói ngay.', en: 'Few species means each one has little choice of food. Lose one prey and its predators go hungry fast.' } },
              { text: { vi: 'Như nhau, vì mất một loài thì nơi nào cũng vậy', en: 'The same: losing a species is the same anywhere' }, feedback: { vi: 'Không như nhau. Lưới càng nhiều mắt xích chung thì thay đổi càng nhẹ bớt đi.', en: 'Not the same. The more shared links a web has, the more the shock is spread out.' } }
            ],
            explain: { vi: 'Đa dạng sinh học thường giúp hệ sinh thái ổn định hơn. Vì thế ta cần bảo vệ nhiều loài, không chỉ những loài có ích trước mắt.', en: 'Biodiversity usually makes ecosystems more stable. That is why we protect many species, not only the obviously useful ones.' } },

          { id: 'a-levels-link', type: 'mcq', kind: 'connect',
            figure: { svg: picLevels, alt: { vi: 'Ba khung lồng nhau: quần thể ếch trong quần xã ruộng lúa, và cả hai nằm trong hệ sinh thái cùng mặt trời, đất, nước.', en: 'Three nested frames: a frog population inside a rice-field community, and both inside an ecosystem with sun, soil and water.' } },
            prompt: { vi: 'Nhìn sơ đồ ba cấp tổ chức. Nếu nước ruộng bị ô nhiễm nặng, vì sao cả hệ sinh thái đều bị ảnh hưởng?', en: 'Look at the three-level diagram. If the field water is heavily polluted, why is the whole ecosystem affected?' },
            options: [
              { text: { vi: 'Sinh cảnh thay đổi làm nhiều quần thể suy giảm', en: 'A changed habitat affects many populations' }, correct: true, feedback: { vi: 'Nước là phần của sinh cảnh. Nước ô nhiễm làm ếch, lúa và nhiều loài trong quần xã cùng suy giảm, kéo lệch cả hệ sinh thái.', en: 'Water is part of the habitat. Polluted water harms frogs, rice and other species in the community, upsetting the ecosystem.' } },
              { text: { vi: 'Chỉ quần thể ếch bị ảnh hưởng, các loài khác vẫn giữ nguyên', en: 'Only the frog population is affected while others stay fine' }, feedback: { vi: 'Lúa, sâu và chuột đều sống chung trong một sinh cảnh và gắn với nhau qua lưới thức ăn nên không thể tách rời.', en: 'Rice, caterpillars and rats share the same habitat and food web, so they cannot stay unaffected.' } },
              { text: { vi: 'Nước là yếu tố vô sinh nên không hại quần xã', en: 'Water is abiotic so it cannot harm life' }, feedback: { vi: 'Nhân tố vô sinh như nước, đất, ánh sáng tác động trực tiếp tới sự sống của mọi quần thể trong quần xã.', en: 'Abiotic factors like water, soil and light directly affect every population in the community.' } }
            ],
            explain: { vi: 'Quần thể nằm trong quần xã, quần xã gắn chặt với sinh cảnh. Giữ sạch sinh cảnh chính là bảo vệ cả hệ sinh thái.', en: 'Populations live inside a community, tied closely to its habitat. Protecting the habitat protects the whole ecosystem.' } }
        ],
        mission: { vi: 'Con đi cùng bố mẹ ra vườn, công viên hoặc bờ ruộng gần nhà khoảng 15 phút. Ghi lại 5 sinh vật con thấy, xếp mỗi loài vào nhóm sản xuất, tiêu thụ hoặc phân giải. Rồi vẽ một chuỗi thức ăn có mũi tên đúng chiều. Chỉ nhìn, không bắt hay chạm.', en: 'With a parent, spend about 15 minutes in a garden, park or field edge near home. Note 5 living things you see and put each in the producer, consumer or decomposer group. Then draw one food chain with the arrows the right way. Only look; do not catch or touch.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'eco-levels', front: { vi: 'Quần thể, quần xã và hệ sinh thái khác nhau thế nào? Cho ví dụ ở ruộng lúa.', en: 'How do a population, a community and an ecosystem differ? Give rice-field examples.' },
            back: { vi: 'Quần thể là các con ếch đồng cùng loài. Quần xã là lúa, sâu, ếch, rắn… cùng sống. Hệ sinh thái là quần xã cùng đất, nước, ánh sáng.', en: 'Population: the frogs of one species. Community: rice, caterpillars, frogs, snakes… living together. Ecosystem: that community plus soil, water and light.' } },
          { id: 'eco-factors', front: { vi: 'Cho hai ví dụ nhân tố vô sinh và hai ví dụ nhân tố hữu sinh.', en: 'Give two abiotic and two biotic factors.' },
            back: { vi: 'Vô sinh: ánh sáng, nhiệt độ (cả nước, đất). Hữu sinh: con mồi, kẻ săn mồi, con người.', en: 'Abiotic: light, temperature (also water, soil). Biotic: prey, predators, people.' } },
          { id: 'eco-arrow', front: { vi: 'Trong chuỗi thức ăn, mũi tên chỉ theo chiều nào? Vì sao?', en: 'Which way do food-chain arrows point, and why?' },
            back: { vi: 'Mũi tên chỉ từ sinh vật bị ăn tới sinh vật ăn nó, vì đó là chiều thức ăn và năng lượng đi.', en: 'From the eaten to the eater, because that is the way food and energy flow.' },
            figure: { svg: picArrow, alt: { vi: 'Mũi tên từ lúa sang sâu.', en: 'An arrow from rice to caterpillar.' } } },
          { id: 'eco-groups', front: { vi: 'Ba nhóm sinh vật trong hệ sinh thái là gì? Mỗi nhóm cho một ví dụ.', en: 'What are the three groups of organisms in an ecosystem? One example each.' },
            back: { vi: 'Sinh vật sản xuất (lúa), sinh vật tiêu thụ (ếch), sinh vật phân giải (nấm, vi khuẩn).', en: 'Producers (rice), consumers (frogs), decomposers (fungi, bacteria).' } },
          { id: 'eco-decomposer-myth', front: { vi: 'Vì sao nói nấm và vi khuẩn phân giải không phải là vô ích?', en: 'Why are decomposing fungi and bacteria not useless?' },
            back: { vi: 'Nấm và vi khuẩn biến xác, chất thải thành chất vô cơ trả lại đất. Thiếu chúng, cây sẽ thiếu chất khoáng.', en: 'They turn remains and waste into minerals for the soil. Without them, plants run short of minerals.' } },
          { id: 'eco-snake', front: { vi: 'Rắn không ăn lúa. Vì sao bắt hết rắn có thể làm hại lúa?', en: 'Snakes do not eat rice. Why can catching them all harm the rice?' },
            back: { vi: 'Rắn ăn chuột. Mất rắn, lúc đầu chuột có thể tăng nhanh và ăn nhiều lúa hơn.', en: 'Snakes eat rats. Without snakes, rats may multiply at first and eat more rice.' } },
          { id: 'eco-web', front: { vi: 'Lưới thức ăn khác chuỗi thức ăn ở điểm nào?', en: 'How is a food web different from a food chain?' },
            back: { vi: 'Lưới gồm nhiều chuỗi thức ăn có mắt xích chung đan vào nhau. Một loài có thể ăn nhiều loài và làm mồi cho nhiều loài khác.', en: 'A web is many food chains that share links. One species can eat, and be eaten by, several others.' } },
          { id: 'eco-pest-myth', front: { vi: 'Diệt hết sâu bằng thuốc có làm lúa luôn tốt hơn không?', en: 'Does killing every pest with spray always help the rice?' },
            back: { vi: 'Chưa chắc. Thuốc có thể diệt cả thiên địch như nhện, ong kí sinh, nên sâu, rầy còn sót có thể tăng lại.', en: 'Not always. Spray can also kill natural enemies such as spiders and parasitic wasps, so surviving pests may rise again.' } },
          { id: 'eco-to-photosynthesis', front: { vi: 'Bài quang hợp lớp 7 giải thích vì sao chuỗi thức ăn chăn thả trên cạn thường bắt đầu từ cây xanh?', en: 'How does grade 7 photosynthesis explain why grazing food chains on land usually start with green plants?' },
            back: { vi: 'Cây xanh quang hợp, dùng ánh sáng tạo chất hữu cơ từ nước và carbon dioxide. Các sinh vật tiêu thụ đều sống nhờ nguồn chất hữu cơ ấy.', en: 'Plants photosynthesise, using light to make organic matter from water and carbon dioxide. Consumers depend on that organic matter.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b8-ecosystem", [
 {
  "q": "c-arrow",
  "img": "grasshopper-and-frog",
  "h": 225,
  "alt": {
   "vi": "Một con châu chấu xanh đậu trên ngọn cỏ cao, ngay gần đó có một con ếch xanh nhỏ ngồi trên bờ ruộng ẩm.",
   "en": "A green grasshopper perched on a blade of grass with a small green frog sitting nearby on a damp paddy bank."
  }
 },
 {
  "q": "c-spray",
  "img": "vietnam-rice-paddy",
  "h": 225,
  "alt": {
   "vi": "Một cánh đồng lúa xanh mướt rộng lớn ở Việt Nam với các bờ đất nhỏ và mặt nước ruộng phản chiếu trời xanh.",
   "en": "A wide lush green Vietnamese rice paddy field with narrow dirt embankments and shallow water under a bright sky."
  }
 },
 {
  "q": "p-pond-order",
  "img": "village-pond-ecosystem",
  "h": 225,
  "alt": {
   "vi": "Một cái ao làng yên bình ở Việt Nam có rong tảo xanh, cá nhỏ bơi gần mặt nước và một con cò trắng đứng bên bờ cỏ.",
   "en": "A peaceful Vietnamese village pond with green water plants, small fish near the surface, and a white egret standing at the grassy edge."
  }
 },
 {
  "q": "p-no-decomposers",
  "img": "forest-floor-leaves",
  "h": 225,
  "alt": {
   "vi": "Lá vàng và nâu rụng trên mặt đất tối màu, xung quanh là những gốc cây rừng.",
   "en": "Fallen yellow and brown leaves on dark forest soil, with tree trunks around."
  }
 },
 {
  "q": "a-compost",
  "img": "backyard-compost-bin",
  "h": 225,
  "alt": {
   "vi": "Một thùng ủ màu xanh lá đang mở nắp, bên trong có vỏ rau và lá khô.",
   "en": "A green compost bin with its lid open, holding vegetable peel and dry leaves."
  }
 },
 {
  "q": "a-diverse",
  "img": "forest-and-rice-field",
  "h": 225,
  "alt": {
   "vi": "Một khu rừng rậm có nhiều loại cây cao thấp, phía trước là một thửa ruộng xanh bằng phẳng.",
   "en": "A dense forest with many kinds of tall and short plants, and a flat green field in front of it."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
