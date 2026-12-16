/* [Opus] b8-ecosystem - Ecosystems and food chains (Science 8, Chapter VIII: living things and the environment).
 * All words, questions and pictures are original (no textbook text or figures). Written without the grade 8 textbook at hand:
 * terms follow the KHTN 8 (Ket noi tri thuc) programme as far as known; doubts are listed in the hand-off report.
 * Organism icons and the food web come from the widget's drawing kit (KL.widgets['b8-ecosystem/food-web'].model.draw):
 * every organism is a <g class="org org-<id>">, so tests can count them. Every food-chain arrow points from the organism
 * that is EATEN to the one that EATS it.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var M = KL.widgets['b8-ecosystem/food-web'].model, D = M.draw;
  var icon = D.icon, sun = D.sun, drop = D.drop, arrow = D.arrow;
  var INK = '#1e293b', MUTED = '#64748b', TEAL = '#0f766e', GREEN = '#15803d', RED = '#dc2626', ORANGE = '#c2410c', BROWN = '#92400e', PURPLE = '#7c3aed', BLUE = '#1d4ed8';

  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK, anchor: anchor }); }
  function rect(x, y, w, h, stroke, fill, dash) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function cross(x, y, r) {
    return '<path d="M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r) + '" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/>';
  }
  /* a farmer in a conical hat (people are a biotic factor too) */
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
  /* the five-link chain in one row; roles under the names */
  var CHAIN = ['lua', 'sau', 'ech', 'ran', 'dai-bang'];
  function chainRow(y, s, roles, x0, step) {
    var out = '';
    x0 = x0 || 40; step = step || 80;
    CHAIN.forEach(function (id, i) {
      var x = x0 + i * step;
      if (i) out += arrow(x - step + 26, y, x - 26, y, ORANGE, 4);
      out += icon(id, x, y, s);
      out += lab(x, y + 50, M.name(id, 'vi'), M.name(id, 'en'), INK, 18);
      if (roles) {
        if (!i) out += lab(x, y + 89, 'Sản xuất', 'Producer', GREEN, 18);
        else out += lab(x, y + 132, String(i), String(i), ORANGE, 20);
      }
    });
    /* one shared label over the four consumers, so the words do not crowd */
    if (roles) out += lab(x0 + 2.5 * step, y + 89, 'Sinh vật tiêu thụ', 'Consumers', ORANGE, 18);
    return out;
  }

  /* ---------------- hook: the snakes are caught; what happens to the rice? ---------------- */
  var picHook = pic(
    icon('ran', 100, 92, 1.15) + cross(100, 92, 40) +
    lab(100, 180, 'bắt hết rắn', 'all snakes caught', RED, 18) +
    '<line x1="200" y1="16" x2="200" y2="224" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="6 6"/>' +
    icon('lua', 250, 112, 0.7) + icon('lua', 300, 112, 0.7) + icon('lua', 350, 112, 0.7) + icon('chuot', 300, 160, 0.62) +
    T(300, 50, '?', '?', { size: 34, weight: 800, fill: PURPLE }) +
    lab(300, 206, 'lúa sẽ ra sao?', 'what about the rice?', INK, 18), 240);

  /* ---------------- why: chain 1, from surroundings to ecosystem ---------------- */
  var picFactors = pic(
    rect(8, 8, 188, 268, '#f59e0b', '#fffbeb') + rect(204, 8, 188, 268, GREEN, '#f0fdf4') +
    lab(102, 36, 'Nhân tố vô sinh', 'Abiotic factors', '#b45309', 18) + lab(298, 36, 'Nhân tố hữu sinh', 'Biotic factors', GREEN, 18) +
    sun(56, 98, 16) + drop(146, 100, 1) + soil(36, 184, 132, 30) +
    lab(56, 146, 'nắng', 'sunlight', INK, 18) + lab(146, 146, 'nước', 'water', INK, 18) + lab(102, 240, 'đất', 'soil', INK, 18) +
    icon('ech', 250, 92, 0.6) + icon('sau', 346, 92, 0.6) + lab(298, 140, 'sinh vật khác', 'other living things', INK, 18) +
    person(298, 196, 0.8) + lab(298, 248, 'con người', 'people', INK, 18, null), 284);

  var picPopulation = pic(
    '<rect x="14" y="14" width="372" height="160" rx="16" fill="#dcfce7" stroke="#86efac" stroke-width="2"/>' +
    icon('ech', 70, 66, 0.62) + icon('ech', 180, 52, 0.62) + icon('ech', 300, 68, 0.62) + icon('ech', 125, 130, 0.62) + icon('ech', 250, 128, 0.62) +
    lab(200, 200, 'cùng một loài: quần thể', 'one species: a population', TEAL, 18), 230);

  var picCommunity = pic(
    '<rect x="14" y="14" width="372" height="166" rx="16" fill="#dcfce7" stroke="#86efac" stroke-width="2"/>' +
    icon('lua', 52, 62, 0.62) + icon('lua', 100, 62, 0.62) + icon('sau', 176, 58, 0.55) + icon('chau-chau', 262, 56, 0.55) + icon('ech', 340, 62, 0.55) +
    icon('chuot', 72, 138, 0.55) + icon('ran', 176, 136, 0.6) + icon('ech', 262, 140, 0.55) + icon('lua', 344, 136, 0.62) +
    lab(200, 206, 'nhiều loài sống chung: quần xã', 'many species together: a community', TEAL, 18), 236);

  var picEcosystem = pic(
    rect(10, 10, 380, 216, TEAL, '#f0fdfa', '8 6') +
    sun(350, 50, 15) + lab(24, 42, 'sinh cảnh: nắng, nước, đất', 'habitat: sun, water, soil', '#b45309', 18, 'start') +
    '<rect x="22" y="156" width="356" height="24" rx="6" fill="#bfdbfe" stroke="#60a5fa" stroke-width="2"/>' + soil(22, 180, 356, 34) +
    icon('lua', 58, 116, 0.62) + icon('lua', 104, 116, 0.62) + icon('sau', 168, 118, 0.5) + icon('ech', 232, 118, 0.52) + icon('chuot', 296, 120, 0.5) + icon('ran', 352, 118, 0.5) +
    lab(200, 254, 'quần xã + sinh cảnh = hệ sinh thái', 'community + habitat = ecosystem', TEAL, 18), 284);

  /* ---------------- why: chain 2, who eats whom ---------------- */
  var picProducer = pic(
    sun(62, 62, 24) +
    '<path d="M96,80 L160,108 M92,98 L156,124" stroke="#f59e0b" stroke-width="3.5" stroke-dasharray="7 6" stroke-linecap="round"/>' +
    icon('lua', 205, 104, 1.25) +
    arrow(250, 104, 276, 104, GREEN, 5) +
    lab(334, 110, 'chất hữu cơ', 'organic matter', GREEN, 18) +
    lab(62, 122, 'ánh sáng', 'light', '#b45309', 18) +
    lab(200, 196, 'lúa: sinh vật sản xuất', 'rice: a producer', GREEN, 18), 226);

  var picArrow = pic(
    icon('lua', 82, 104, 1.1) + icon('sau', 318, 104, 1.1) +
    arrow(140, 104, 252, 104, ORANGE, 7) +
    lab(196, 62, 'thức ăn, năng lượng', 'food, energy', ORANGE, 18) +
    lab(82, 172, 'bị ăn', 'is eaten', MUTED, 18) + lab(318, 172, 'ăn', 'eats', MUTED, 18), 210);

  var picChain = pic(chainRow(66, 0.55, true, 44, 78) +
    lab(200, 229, 'Các số chỉ bậc tiêu thụ', 'Numbers show consumer orders', ORANGE, 18), 260);

  var picDecomposer = pic(
    leaf(36, 98, -20, '#fbbf24') + leaf(62, 108, 15, '#d97706') + leaf(48, 120, -5, '#a16207') + '<path d="M30,132 Q50,124 72,132" stroke="#78350f" stroke-width="3" fill="none"/>' +
    arrow(82, 108, 110, 108, MUTED, 4) +
    icon('nam', 146, 76, 0.55) + icon('vi-khuan', 146, 132, 0.55) +
    arrow(186, 108, 218, 108, MUTED, 4) +
    soil(228, 92, 64, 34) +
    '<circle cx="242" cy="104" r="4" fill="#2563eb"/><circle cx="260" cy="114" r="4" fill="#16a34a"/><circle cx="276" cy="102" r="4" fill="#7c3aed"/>' +
    arrow(298, 108, 322, 108, MUTED, 4) +
    icon('lua', 360, 96, 0.8) +
    lab(46, 176, 'lá rụng', 'dead leaves', INK, 18) + lab(146, 176, 'nấm, vi khuẩn', 'fungi, bacteria', BROWN, 18) +
    lab(262, 176, 'chất vô cơ', 'minerals', BLUE, 18) + lab(360, 176, 'lúa', 'rice', GREEN, 18), 214);

  /* ---------------- why: chain 3, the web ---------------- */
  var picWeb = pic(D.web({}), 380);
  var noSnake = M.removeEffect('ran'), noSnakeMarks = {};
  Object.keys(noSnake).forEach(function (k) { if (noSnake[k] !== 'same') noSnakeMarks[k] = noSnake[k]; });   // only the species that change
  var picNoSnake = pic(D.web({ removed: 'ran', effects: noSnakeMarks }), 380);

  /* rats and rice before (2 rats, 4 rice plants) and after the snakes are caught (5 rats, 2 rice plants) */
  var picRats = pic(
    rect(8, 8, 188, 214, GREEN, '#f0fdf4') + rect(204, 8, 188, 214, RED, '#fef2f2') +
    lab(102, 34, 'còn rắn', 'with snakes', GREEN, 18) + lab(298, 34, 'hết rắn', 'no snakes', RED, 18) +
    icon('lua', 40, 96, 0.55) + icon('lua', 80, 96, 0.55) + icon('lua', 124, 96, 0.55) + icon('lua', 164, 96, 0.55) +
    icon('chuot', 64, 160, 0.48) + icon('chuot', 140, 160, 0.48) +
    icon('lua', 260, 96, 0.55) + icon('lua', 336, 96, 0.55) +
    icon('chuot', 236, 146, 0.42) + icon('chuot', 298, 146, 0.42) + icon('chuot', 360, 146, 0.42) + icon('chuot', 266, 190, 0.42) + icon('chuot', 330, 190, 0.42), 230);

  /* qualitative: rat numbers swing around a level, then climb after the snakes are caught (illustration, no data) */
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
      lab(60, 30, 'số chuột', 'number of rats', INK, 18, 'start') + lab(140, 160, 'mức cân bằng', 'balance level', GREEN, 18) +
      lab(232, 212, 'bắt hết rắn', 'snakes caught', RED, 18) + lab(340, 212, 'thời gian', 'time', MUTED, 18) +
      lab(340, 122, 'minh hoạ', 'illustration', MUTED, 18), 236);
  })();

  /* ---------------- summary ---------------- */
  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 470" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="470" rx="16" fill="#f8fafc"/>' +
      rect(8, 8, 384, 454, TEAL, '#f0fdfa', '8 6') +
      T(200, 38, 'HỆ SINH THÁI', 'ECOSYSTEM', { size: 21, weight: 800, fill: '#134e4a' });
    /* abiotic factors; light goes down to the rice */
    s += sun(48, 98, 14) + drop(98, 100, 0.85) + soil(124, 90, 50, 22) +
      lab(192, 98, 'nhân tố vô sinh', 'abiotic factors', '#b45309', 18, 'start');
    s += '<path d="M44,126 L40,156" stroke="#f59e0b" stroke-width="3.5" stroke-dasharray="6 5" stroke-linecap="round"/>';
    /* the chain (eaten -> eater), producer and the bracket over the consumers */
    s += chainRow(190, 0.5, false, 48, 76);
    s += lab(48, 286, 'sản xuất', 'producer', GREEN, 18) +
      '<path d="M100,270 L100,278 L378,278 L378,270" stroke="' + ORANGE + '" stroke-width="2.5" fill="none"/>' +
      lab(240, 300, 'tiêu thụ', 'consumers', ORANGE, 18);
    /* remains go down to the decomposers ... */
    s += arrow(240, 320, 240, 350, BROWN, 4) + lab(254, 334, 'xác, chất thải', 'remains, waste', BROWN, 18, 'start');
    s += rect(130, 356, 230, 72, BROWN, '#fff7ed') + icon('nam', 168, 392, 0.48) + icon('vi-khuan', 222, 394, 0.48) +
      lab(304, 390, 'phân giải', 'decomposers', BROWN, 18);
    /* ... and minerals go back up to the producer */
    s += '<path d="M130,398 H50 Q30,398 30,378 V330" stroke="' + BLUE + '" stroke-width="3.5" fill="none" stroke-dasharray="7 5"/>' +
      arrow(30, 334, 30, 316, BLUE, 3.5) + lab(80, 424, 'chất vô cơ', 'minerals', BLUE, 18);
    return s + '</svg>';
  })();

  var picLevels = pic(
    rect(8, 8, 384, 224, TEAL, '#f0fdfa') + sun(360, 40, 12) +
    lab(22, 34, 'hệ sinh thái (+ sinh cảnh)', 'ecosystem (+ habitat)', TEAL, 18, 'start') +
    rect(20, 66, 340, 156, '#0ea5e9', '#f0f9ff') + lab(34, 90, 'quần xã (nhiều loài)', 'community (many species)', '#0369a1', 18, 'start') +
    rect(32, 114, 148, 98, GREEN, '#f0fdf4') + lab(106, 136, 'quần thể', 'population', GREEN, 18) +
    icon('ech', 62, 186, 0.42) + icon('ech', 106, 186, 0.42) + icon('ech', 150, 186, 0.42) +
    icon('lua', 228, 160, 0.6) + icon('chuot', 304, 166, 0.55), 240);

  var picGroups = pic(
    icon('lua', 70, 78, 0.85) + icon('ech', 200, 82, 0.85) + icon('nam', 330, 80, 0.85) +
    lab(70, 148, 'sản xuất', 'producer', GREEN, 18) + lab(200, 148, 'tiêu thụ', 'consumer', ORANGE, 18) + lab(330, 148, 'phân giải', 'decomposer', BROWN, 18), 186);

  var webAlt = { vi: 'Lưới thức ăn ruộng lúa có 7 loài và 9 mũi tên: lúa sang sâu, châu chấu, chuột; sâu và châu chấu sang ếch; ếch và chuột sang rắn; rắn và chuột sang đại bàng.',
    en: 'Rice-field food web with 7 species and 9 arrows: rice to caterpillar, grasshopper and rat; caterpillar and grasshopper to frog; frog and rat to snake; snake and rat to eagle.' };

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.5 "Ecosystem Dynamics", CC BY-NC 4.0; words and pictures our own) */
  /* drought (an abiotic factor) stunts the rice: what happens next along the chain? Only "?" on the consumers. */
  function cracked(x, y, w) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="22" rx="6" fill="#e7c9a0" stroke="' + BROWN + '" stroke-width="2"/>';
    for (var i = 0; i < 3; i++) { var cx = x + 18 + i * (w - 36) / 2; s += '<path d="M' + cx + ',' + (y + 2) + ' l-5,7 l7,5 l-4,8" stroke="' + BROWN + '" stroke-width="2" fill="none"/>'; }
    return s;
  }
  var picDrought = pic(
    rect(12, 62, 110, 156, '#b45309', '#fffbeb') + rect(140, 62, 120, 156, ORANGE, '#fff') + rect(278, 62, 110, 156, ORANGE, '#fff') +
    sun(42, 32, 11) + lab(212, 30, 'hạn kéo dài (minh hoạ)', 'long drought (illustration)', '#b45309', 18) +
    icon('lua', 67, 104, 0.5, ' opacity="0.75"') + cracked(22, 128, 90) +
    arrow(122, 108, 140, 108, ORANGE, 4) + icon('sau', 200, 108, 0.6) +
    arrow(260, 108, 278, 108, ORANGE, 4) + icon('ech', 333, 108, 0.6) +
    lab(67, 184, 'lúa còi', 'stunted rice', GREEN, 18) + lab(200, 184, 'sâu: ?', 'caterpillars: ?', PURPLE, 18) + lab(333, 184, 'ếch: ?', 'frogs: ?', PURPLE, 18), 230);
  function mcFull(id, kind, prompt, figure, options, explain) {
    return { id: id, type: 'mcq', kind: kind, prompt: prompt, figure: figure, explain: explain,
      options: options.map(function (o, i) { return i === 0 ? { text: o[0], correct: true, feedback: o[1] } : { text: o[0], feedback: o[1] }; }) };
  }
  function q(vi, en) { return { vi: vi, en: en }; }

  KL.registerLesson({
    id: 'b8-ecosystem',
    version: 6,
    minutes: 35,
    summary: { vi: 'Rắn không ăn lúa. Vậy vì sao bắt hết rắn ngoài đồng thì vài vụ sau lúa lại bị phá nhiều hơn?', en: 'Snakes do not eat rice. So why does catching all the snakes in the fields mean more rice gets ruined a few seasons later?' },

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
        scenario: { vi: 'Ở một vùng quê, nhiều người bắt rắn ngoài đồng đem bán. Rắn không hề ăn lúa, nên ai cũng nghĩ ruộng lúa chẳng mất gì.', en: 'In a farming village, many people catch the snakes in the fields to sell. Snakes never eat rice, so everyone thinks the rice fields lose nothing.' },
        figure: { svg: picHook, alt: { vi: 'Bên trái là con rắn có dấu gạch chéo, nghĩa là đã bị bắt hết. Bên phải là ba khóm lúa và một con chuột, phía trên có dấu hỏi.', en: 'Left: a snake crossed out, meaning all snakes are caught. Right: three rice plants and a rat, with a question mark above.' } },
        prompt: { vi: 'Bắt gần hết rắn thì vài vụ sau, ruộng lúa sẽ ra sao?', en: 'With almost all the snakes caught, what happens to the rice a few seasons later?' },
        options: [
          { text: { vi: 'Lúa tốt hơn, vì ruộng bớt được một loài vật', en: 'The rice does better, because there is one animal fewer' } },
          { text: { vi: 'Lúa không đổi, vì rắn không ăn lúa', en: 'Nothing changes, because snakes do not eat rice' } },
          { text: { vi: 'Lúa bị phá nhiều hơn, vì không còn rắn ăn chuột', en: 'More rice is ruined, because fewer rats get eaten' } }
        ],
        answer: 2,
        reveal: { vi: 'Rắn ăn chuột. Bắt hết rắn thì chuột không còn bị rắn ăn, sinh sôi rất nhanh rồi kéo ra phá lúa. Rắn không ăn lúa, nhưng rắn, chuột và lúa nằm trong cùng một **lưới thức ăn**. Một mắt xích mất đi kéo theo cả lưới thay đổi.', en: 'Snakes eat rats. With the snakes gone, the rats are no longer eaten, multiply fast and then attack the rice. Snakes do not eat rice, but snakes, rats and rice sit in the same **food web**. Lose one link and the whole web changes.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Máy thí nghiệm có hai trò. Ở trò **Lưới thức ăn**, con chọn một loài rồi bắt hết hoặc thả thêm, xem các loài khác tăng hay giảm. Ở trò **Phân loại sinh vật**, con xếp mỗi sinh vật vào nhóm sản xuất, tiêu thụ hoặc phân giải.', en: 'The lab has two games. In **Food web**, pick a species, remove it or add more, and see which other species go up or down. In **Sort the organisms**, put each one in the producer, consumer or decomposer group.' },
        widget: 'b8-ecosystem/food-web',
        tasks: [
          { id: 'snake', auto: true, text: { vi: 'Con chọn **Rắn** rồi bấm **Bắt hết loài này**. Loài nào tăng, loài nào giảm?', en: 'Pick **Snake** and press **Remove this species**. Which species go up and which go down?' } },
          { id: 'pest', auto: true, text: { vi: 'Con bắt hết **Sâu**, rồi bấm **Xem vòng sau**. Lúa có chắc chắn tốt hơn không?', en: 'Remove the **Caterpillar**, then press **See the next ring**. Is the rice sure to do better?' } },
          { id: 'chains', auto: true, text: { vi: 'Con bấm **Xem chuỗi tiếp theo** cho tới khi thấy hết các chuỗi thức ăn trong lưới. Có mấy chuỗi?', en: 'Press **Show the next chain** until you have seen every food chain in the web. How many are there?' } },
          { id: 'sort', auto: true, text: { vi: 'Trong trò **Phân loại sinh vật**, con xếp đúng cả 10 thẻ nhé.', en: 'In **Sort the organisms**, sort all 10 cards correctly.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Ở máy thí nghiệm, rắn không ăn lúa mà bắt hết rắn vẫn làm lúa giảm. Muốn hiểu vì sao, ta bắt đầu từ nơi các sinh vật sống.', en: 'In the lab, snakes never eat rice, yet removing them still made the rice go down. To see why, start from where living things live.' } },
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
            { svg: picProducer, alt: { vi: 'Ánh sáng mặt trời chiếu vào cây lúa. Mũi tên từ cây lúa chỉ ra chữ chất hữu cơ.', en: 'Sunlight shines on a rice plant. An arrow leads from the plant to the words organic matter.' },
              text: { vi: 'Lúa có diệp lục, dùng ánh sáng để tự tạo chất hữu cơ. Lúa là **sinh vật sản xuất**.', en: 'Rice has chlorophyll and uses light to make its own organic matter. Rice is a **producer**.' } },
            { svg: picArrow, alt: { vi: 'Mũi tên lớn đi từ cây lúa (bị ăn) sang con sâu (ăn). Trên mũi tên ghi thức ăn, năng lượng.', en: 'A big arrow goes from the rice plant (eaten) to the caterpillar (eater), labelled food, energy.' },
              text: { vi: 'Sâu ăn lá lúa. Mũi tên vẽ từ lúa sang sâu, tức là từ sinh vật bị ăn tới sinh vật ăn.', en: 'Caterpillars eat rice leaves. The arrow goes from rice to caterpillar: from the eaten to the eater.' } },
            { svg: picChain, alt: { vi: 'Chuỗi gồm lúa, sâu, ếch, rắn, đại bàng với mũi tên từ trái sang phải. Lúa là sinh vật sản xuất, còn sâu bậc 1, ếch bậc 2, rắn bậc 3, đại bàng bậc 4.', en: 'Chain: rice, caterpillar, frog, snake, eagle, arrows from left to right. Rice is the producer; the caterpillar, frog, snake and eagle are first- through fourth-order consumers.' },
              text: { vi: 'Mỗi loài là một mắt xích của **chuỗi thức ăn**, vừa ăn loài đứng trước, vừa làm thức ăn cho loài đứng sau.', en: 'Each species is a link in the **food chain**: it eats the link before it and is eaten by the link after it.' } },
            { svg: picDecomposer, alt: { vi: 'Lá rụng đi tới nấm, vi khuẩn; nấm, vi khuẩn tạo ra chất vô cơ trong đất; chất vô cơ đi tới cây lúa.', en: 'Dead leaves go to fungi and bacteria; these make minerals in the soil; the minerals go to the rice plant.' },
              text: { vi: 'Nấm, vi khuẩn phân giải xác và chất thải thành chất vô cơ trả lại đất cho lúa. Đó là **sinh vật phân giải**.', en: 'Fungi and bacteria break down remains and waste into minerals that go back to the soil for the rice. They are **decomposers**.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Mũi tên chỉ từ con ăn sang con bị ăn."** Ngược rồi. Mũi tên chỉ đường đi của thức ăn, từ lúa sang sâu, từ sâu sang ếch. Đầu mũi tên luôn chỉ vào con ăn.', en: '**"The arrow points from the eater to the eaten."** The other way round. The arrow shows where the food goes: rice to caterpillar, caterpillar to frog. The head always points at the eater.' } },
          { type: 'check', question: { id: 'c-arrow', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Trong chuỗi cỏ → châu chấu → ếch, mũi tên từ châu chấu sang ếch nghĩa là gì?', en: 'In the chain grass → grasshopper → frog, what does the arrow from grasshopper to frog mean?' },
            options: [
              { text: { vi: 'Ếch ăn châu chấu', en: 'The frog eats the grasshopper' }, correct: true, feedback: { vi: 'Thức ăn đi từ châu chấu vào ếch, nên đầu mũi tên chỉ vào ếch, con ăn.', en: 'Food goes from the grasshopper into the frog, so the arrow head points at the frog, the eater.' } },
              { text: { vi: 'Châu chấu ăn ếch', en: 'The grasshopper eats the frog' }, feedback: { vi: 'Con đọc mũi tên thành chữ "ăn" nên bị ngược. Mũi tên chỉ đường đi của thức ăn, nên chỉ vào con ăn.', en: 'You read the arrow as "eats", which flips it. The arrow shows where the food goes, so it points at the eater.' } },
              { text: { vi: 'Ếch to hơn châu chấu', en: 'The frog is bigger than the grasshopper' }, feedback: { vi: 'Mũi tên không so kích thước. Cỏ cao hơn châu chấu mà vẫn đứng đầu chuỗi.', en: 'Arrows do not compare size. Grass can be taller than a grasshopper and still starts the chain.' } }
            ],
            explain: { vi: 'Đọc mũi tên là "bị ... ăn": châu chấu bị ếch ăn. Thức ăn và năng lượng đi theo chiều mũi tên.', en: 'Read the arrow as "is eaten by": the grasshopper is eaten by the frog. Food and energy flow along the arrow.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Nấm, vi khuẩn chẳng có ích gì."** Thiếu nấm và vi khuẩn, xác và lá rụng sẽ chất đống, đất cạn dần chất khoáng cho cây. Sinh vật phân giải trả chất vô cơ về cho sinh vật sản xuất dùng lại.', en: '**"Fungi and bacteria are useless."** Without them, remains and dead leaves would pile up and the soil would run out of minerals for plants. Decomposers return minerals for producers to use again.' } },
          { type: 'chain', title: { vi: 'Lưới thức ăn và cân bằng tự nhiên', en: 'Food webs and the balance of nature' }, items: [
            { svg: picWeb, alt: webAlt,
              text: { vi: 'Các chuỗi thức ăn có mắt xích chung như ếch, chuột, rắn đan vào nhau thành **lưới thức ăn**.', en: 'Food chains that share links, such as frogs, rats and snakes, weave into a **food web**.' } },
            { svg: picNoSnake, alt: { vi: 'Lưới thức ăn khi gạch bỏ rắn cho thấy chuột và ếch có dấu tăng, đại bàng có dấu giảm, còn các loài khác giữ nguyên.', en: 'The web with the snake crossed out: rat and frog marked up, eagle marked down, the rest unchanged.' },
              text: { vi: 'Khi bắt hết rắn, chuột và ếch bớt kẻ săn mồi nên tăng, còn đại bàng thiếu mồi nên giảm.', en: 'All snakes caught: rats and frogs have fewer enemies and go up; eagles lose food and go down.' } },
            { svg: picRats, alt: { vi: 'Khi còn rắn có 4 khóm lúa và 2 con chuột. Khi hết rắn có 5 con chuột và chỉ còn 2 khóm lúa.', en: 'With snakes: 4 rice plants and 2 rats. No snakes: 5 rats and only 2 rice plants left.' },
              text: { vi: 'Chuột tăng thì lúa bị ăn nhiều hơn. Rắn không ăn lúa, nhưng mất rắn vẫn làm hại lúa.', en: 'More rats means more rice eaten. Snakes never eat rice, yet losing them still harms the rice.' } },
            { svg: picBalance, alt: { vi: 'Đồ thị minh hoạ cho thấy số chuột lên xuống quanh mức cân bằng, rồi tăng vọt sau khi bắt hết rắn.', en: 'Illustrative graph: the number of rats swings around the balance line, then shoots up after the snakes are caught.' },
              text: { vi: 'Bình thường, số lượng mỗi loài dao động quanh một mức, đó là **cân bằng tự nhiên**. Mất rắn, cân bằng ấy bị phá.', en: 'Normally each species only swings around one level: the **balance of nature**. Lose the snakes and the balance breaks.' } }
          ] },
          { type: 'callout', kind: 'model', text: { vi: 'Lưới ở đây chỉ có 7 loài cho dễ nhìn. Ruộng thật có hàng trăm loài như chim, cá, nhện, ốc. Dấu tăng, giảm chỉ cho biết chiều thay đổi, không cho biết bao nhiêu con.', en: 'This web has only 7 species so it is easy to read. A real field has hundreds: birds, fish, spiders, snails. The up and down marks show the direction of change, not how many animals.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Diệt hết sâu thì lúa luôn tốt hơn."** Chưa chắc. Ếch thiếu mồi sẽ giảm, kéo theo rắn giảm, nên châu chấu, chuột lại tăng và phá lúa. Thuốc diệt sâu còn giết cả ếch và chim ăn sâu.', en: '**"Killing every caterpillar always helps the rice."** Not always. Frogs lose food and drop, so snakes drop, so grasshoppers and rats rise and eat the rice. Pesticide also kills frogs and insect-eating birds.' } },
          { type: 'check', question: { id: 'c-spray', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Người ta phun thuốc diệt hết sâu và châu chấu trong ruộng. Trong lưới thức ăn, loài nào bị ảnh hưởng trực tiếp ngay sau đó?', en: 'Someone sprays a field and kills all the caterpillars and grasshoppers. In the food web, which species is hit directly next?' },
            options: [
              { text: { vi: 'Ếch giảm, vì mất nguồn thức ăn', en: 'Frogs drop, because they lose their food' }, correct: true, feedback: { vi: 'Ếch ăn sâu và châu chấu. Mất cả hai con mồi thì ếch thiếu thức ăn và giảm.', en: 'Frogs eat caterpillars and grasshoppers. With both gone, frogs go hungry and decline.' } },
              { text: { vi: 'Đại bàng tăng, vì ruộng sạch sâu', en: 'Eagles rise, because the field is free of pests' }, feedback: { vi: 'Đại bàng không ăn sâu hay châu chấu nên không được lợi trực tiếp. Về sau, ếch và rắn giảm còn làm đại bàng thiếu mồi.', en: 'Eagles do not eat caterpillars or grasshoppers, so they gain nothing directly. Later, fewer frogs and snakes mean less food for eagles.' } },
              { text: { vi: 'Không loài nào, vì sâu chỉ hại lúa', en: 'None, because pests only harm the rice' }, feedback: { vi: 'Sâu hại lúa nhưng cũng là thức ăn của ếch. Mất một mắt xích luôn ảnh hưởng tới loài ăn nó.', en: 'Pests harm rice but they are also food for frogs. Losing a link always affects whatever eats it.' } }
            ],
            explain: { vi: 'Khi một loài mất đi, loài ăn nó bị ảnh hưởng đầu tiên vì thiếu thức ăn, rồi thay đổi lan dần ra cả lưới.', en: 'When a species disappears, whatever eats it is hit first, by losing food. Then the change spreads through the web.' } } },
          { type: 'callout', kind: 'real', text: { vi: 'Nhiều loài cùng sống tạo nên **đa dạng sinh học**. Để giữ cân bằng tự nhiên, ta không săn bắt rắn, ếch, chim ngoài đồng, dùng thiên địch thay cho phun nhiều thuốc, và bảo vệ rừng.', en: 'Many species living together make up **biodiversity**. To keep the balance of nature, do not hunt snakes, frogs or birds in the fields, use natural enemies instead of heavy spraying, and protect forests.' } },
          { type: 'callout', kind: 'warning', text: { vi: 'Khi ra vườn, ra đồng quan sát, con đi cùng bố mẹ. Chỉ nhìn, không bắt hay chạm vào rắn, ong, sâu róm, nấm lạ. Về nhà con rửa tay bằng xà phòng.', en: 'When you go out to watch living things in a garden or field, go with a parent. Only look: do not catch or touch snakes, bees, hairy caterpillars or unknown mushrooms. Wash your hands with soap afterwards.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: { vi: 'Bản đồ hệ sinh thái ruộng lúa. Trên: nhân tố vô sinh (nắng, nước, đất). Giữa: chuỗi lúa, sâu, ếch, rắn, đại bàng; lúa là sinh vật sản xuất, bốn loài sau là sinh vật tiêu thụ. Dưới: xác, chất thải đi tới nấm và vi khuẩn (sinh vật phân giải); chất vô cơ quay về cây lúa.', en: 'Map of the rice-field ecosystem. Top: abiotic factors (sun, water, soil). Middle: the chain rice, caterpillar, frog, snake, eagle; rice is the producer, the other four are consumers. Bottom: remains and waste go to fungi and bacteria (decomposers); minerals go back to the rice.' },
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
            text: { vi: 'Mất một loài, cả lưới thay đổi; cần giữ cân bằng tự nhiên.', en: 'Lose one species and the whole web changes: keep the balance of nature.' } }
        ],
        links: [
          { lesson: 'b7-photosynthesis', note: { vi: 'Lớp 7 con đã học quang hợp. Nhờ quang hợp, cây xanh tạo ra chất hữu cơ, nên mọi chuỗi thức ăn trên cạn đều bắt đầu từ cây xanh.', en: 'In grade 7 you learned photosynthesis. It lets green plants make organic matter, so every food chain on land starts with a green plant.' } },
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
            prompt: { vi: 'Nam vẽ chuỗi thức ăn: đại bàng → rắn → ếch → sâu → lúa, và giải thích "mũi tên nghĩa là ăn". Nam sai ở đâu?', en: 'Nam draws a food chain: eagle → snake → frog → caterpillar → rice, and says "the arrow means eats". Where is Nam wrong?' },
            options: [
              { text: { vi: 'Mũi tên bị ngược, phải đi từ lúa sang sâu', en: 'The arrows are reversed: they go from rice to caterpillar' }, correct: true, feedback: { vi: 'Mũi tên chỉ đường đi của thức ăn, từ con bị ăn tới con ăn, nên chuỗi phải bắt đầu từ lúa.', en: 'Arrows show where the food goes, from the eaten to the eater, so the chain starts with the rice.' } },
              { text: { vi: 'Thứ tự sai, rắn phải đứng trước đại bàng', en: 'Wrong order: the snake should come before the eagle' }, feedback: { vi: 'Thứ tự các loài của Nam đúng, chỉ có chiều mũi tên bị lật ngược.', en: 'Nam has the species in the right order; only the arrow direction is flipped.' } },
              { text: { vi: 'Thiếu nấm, vì chuỗi nào cũng phải có nấm', en: 'Fungi are missing: every chain must include them' }, feedback: { vi: 'Chuỗi thức ăn có thể vẽ không kèm sinh vật phân giải. Lỗi của Nam là chiều mũi tên.', en: 'A food chain can be drawn without decomposers. Nam\'s mistake is the arrow direction.' } },
              { text: { vi: 'Nam đúng, mũi tên chỉ con ăn sang con bị ăn', en: 'Nam is right: arrows go from eater to eaten' }, feedback: { vi: 'Đây chính là lỗi hay gặp. Quy ước là mũi tên chỉ vào con ăn, theo chiều thức ăn đi.', en: 'That is the common slip. The rule is that the arrow points at the eater, the way the food moves.' } }
            ],
            explain: { vi: 'Chuỗi thức ăn luôn bắt đầu từ sinh vật sản xuất, và mũi tên chỉ theo chiều thức ăn, năng lượng đi.', en: 'A food chain always starts with a producer, and the arrows follow the flow of food and energy.' } },

          { id: 'p-ecosystem', type: 'mcq', kind: 'explain',
            figure: { svg: picLevels, alt: { vi: 'Ba khung lồng nhau: quần thể ếch nằm trong quần xã nhiều loài, quần xã nằm trong hệ sinh thái có thêm sinh cảnh.', en: 'Three nested frames: a frog population inside a multi-species community, inside an ecosystem with habitat.' } },
            prompt: { vi: 'Ao nhà bác Ba có cá rô, tép, tảo, bèo, cùng bùn, nước và ánh sáng. Tập hợp nào là một hệ sinh thái?', en: 'Uncle Ba\'s pond has perch, shrimps, algae, duckweed, plus mud, water and light. Which set is an ecosystem?' },
            options: [
              { text: { vi: 'Tất cả sinh vật cùng bùn, nước, ánh sáng', en: 'All the living things with the mud, water and light' }, correct: true, feedback: { vi: 'Hệ sinh thái gồm quần xã sinh vật cùng sinh cảnh, ở đây là bùn, nước và ánh sáng.', en: 'An ecosystem is the community plus its habitat, here the mud, water and light.' } },
              { text: { vi: 'Chỉ cá rô, tép, tảo và bèo trong ao', en: 'Only the perch, shrimps, algae and duckweed' }, feedback: { vi: 'Đó mới là quần xã. Còn thiếu sinh cảnh là bùn, nước, ánh sáng.', en: 'That is only the community. The habitat, mud, water and light, is missing.' } },
              { text: { vi: 'Chỉ đàn cá rô sống trong cái ao', en: 'Only the group of perch in the pond' }, feedback: { vi: 'Đàn cá rô cùng loài là một quần thể, chưa phải hệ sinh thái.', en: 'Perch of one species form a population, not an ecosystem.' } },
              { text: { vi: 'Chỉ bùn, nước và ánh sáng của ao', en: 'Only the mud, water and light of the pond' }, feedback: { vi: 'Đó là sinh cảnh, phần vô sinh. Thiếu sinh vật thì chưa thành hệ sinh thái.', en: 'That is the habitat, the non-living part. Without living things it is not an ecosystem.' } }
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
              { value: 4, feedback: { vi: 'Con đã đếm cả lúa. Lúa là sinh vật sản xuất, chưa phải sinh vật tiêu thụ, nên bậc 1 là sâu.', en: 'You counted the rice. Rice is the producer, not a consumer, so the caterpillar is the first-order consumer.' } },
              { value: 2, feedback: { vi: 'Con đếm từ đại bàng xuống rồi. Phải đếm từ sinh vật sản xuất lên, sâu bậc 1 rồi ếch bậc 2.', en: 'You counted down from the eagle. Count up from the producer: caterpillar 1, frog 2.' } }
            ],
            wrongFeedback: { vi: 'Bắt đầu từ loài ăn sinh vật sản xuất, sâu là bậc 1, rồi con đếm tiếp theo mũi tên.', en: 'Start with what eats the producer: the caterpillar is the first-order consumer, then count along the arrows.' },
            explain: { vi: 'Rắn là sinh vật tiêu thụ bậc 3. Nếu đếm bậc dinh dưỡng thì lúa ở bậc 1, nên rắn ở bậc 4.', en: 'The snake is a third-order consumer. Rice is at the first trophic level, so the snake is at the fourth trophic level.' } },

          mcFull('b8-eco-whatif-drought-rice', 'what-if', q('Xét chuỗi lúa → sâu → ếch → rắn → đại bàng. Nếu ruộng bị hạn kéo dài làm lúa còi cọc (minh hoạ), số sâu và ếch lúc đầu đổi thế nào?', 'In the chain rice → caterpillar → frog → snake → eagle, if prolonged drought stunts the rice crop (illustrative), how do caterpillar and frog numbers change at first?'),
            { svg: picDrought, alt: q('Ba khung chuỗi thức ăn: ruộng lúa còi cọc do hạn (minh hoạ) nối mũi tên sang sâu có dấu hỏi và ếch có dấu hỏi.', 'Three-box chain: drought-stunted rice (illustrative) pointing to caterpillar marked ? and frog marked ?.') }, [
              [q('Sâu giảm vì thiếu lúa ăn, kéo theo ếch cũng giảm theo', 'Caterpillars decline from less rice to eat, and frogs then decline too'), q('Đúng. Lúa là sinh vật sản xuất mở đầu chuỗi; khi lúa còi cọc do hạn, sâu mất nguồn thức ăn nên giảm trước, rồi ếch thiếu sâu ăn cũng giảm theo.', 'Right. Rice is the producer starting the chain; when drought stunts rice, caterpillars drop first from food shortage, and frogs then decline too.')],
              [q('Sâu tăng mạnh vì trời nắng nóng, còn ếch giữ nguyên', 'Caterpillars surge in hot weather while frog numbers stay unchanged'), q('Dù trời nóng, khi cây lúa còi cọc và ít hẳn thì sâu mất nguồn thức ăn chính nên khó tăng mạnh; ếch ăn sâu cũng sẽ giảm theo.', 'Even in warm weather, stunted scarce rice starves caterpillars of their main food, so both caterpillars and frogs decline.')],
              [q('Chỉ lúa giảm, còn sâu và ếch không bị ảnh hưởng', 'Only rice decreases while caterpillars and frogs stay unaffected'), q('Các mắt xích trong chuỗi thức ăn phụ thuộc nguồn thức ăn của mắt xích đứng trước; sinh vật sản xuất giảm kéo theo các bậc tiêu thụ giảm.', 'Links in a food chain depend on the link before them for food; fewer producers reduce the consumers above them.')]
            ], q('Nhân tố vô sinh (hạn kéo dài) làm giảm sinh vật sản xuất (lúa), kéo theo mắt xích tiêu thụ đứng sau (sâu, rồi ếch) đều giảm dần vì thiếu thức ăn.', 'Prolonged drought reduces the producer (rice), which lowers caterpillar numbers and then frog numbers due to food shortage.')),

          { id: 'p-no-frogs', type: 'multi', kind: 'what-if',
            figure: { svg: picWeb, alt: webAlt },
            prompt: { vi: 'Nhìn lưới thức ăn. Nếu bắt hết ếch, những thay đổi nào xảy ra **trực tiếp**?', en: 'Look at the food web. If all the frogs are caught, which changes happen **directly**?' },
            options: [
              { text: { vi: 'Sâu tăng, vì không còn bị ếch ăn', en: 'Caterpillars rise: frogs no longer eat them' }, correct: true, feedback: { vi: 'Mũi tên sâu → ếch cho biết ếch ăn sâu. Mất ếch thì sâu bớt kẻ ăn.', en: 'The arrow caterpillar → frog shows frogs eat caterpillars. No frogs, fewer enemies.' } },
              { text: { vi: 'Châu chấu tăng, vì không còn bị ếch ăn', en: 'Grasshoppers rise: frogs no longer eat them' }, correct: true, feedback: { vi: 'Châu chấu cũng là mồi của ếch, nên cũng tăng.', en: 'Grasshoppers are frog food too, so they rise as well.' } },
              { text: { vi: 'Rắn giảm, vì mất một nguồn thức ăn', en: 'Snakes fall: they lose one source of food' }, correct: true, feedback: { vi: 'Rắn ăn ếch. Mất ếch, rắn chỉ còn chuột để ăn nên giảm.', en: 'Snakes eat frogs. Without frogs only rats are left to eat, so snakes fall.' } },
              { text: { vi: 'Chuột giảm, vì chuột ăn ếch', en: 'Rats fall, because rats eat frogs' }, feedback: { vi: 'Trong lưới không có mũi tên nào nối ếch với chuột. Chuột ăn lúa, không ăn ếch.', en: 'No arrow joins frog and rat in the web. Rats eat rice, not frogs.' } },
              { text: { vi: 'Đại bàng tăng, vì có thêm mồi', en: 'Eagles rise, because they get more prey' }, feedback: { vi: 'Đại bàng không ăn ếch. Rắn giảm còn làm đại bàng thiếu mồi.', en: 'Eagles do not eat frogs. Fewer snakes even means less food for eagles.' } }
            ],
            explain: { vi: 'Ảnh hưởng trực tiếp đi theo các mũi tên nối với loài bị mất, con mồi tăng lên còn kẻ săn mồi giảm đi.', en: 'Direct effects follow the arrows touching the lost species: its prey go up, its predators go down.' } },

          { id: 'p-no-decomposers', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu trong đất của một khu rừng không còn nấm và vi khuẩn phân giải, điều gì sẽ xảy ra?', en: 'If the soil of a forest had no decomposing fungi or bacteria left, what would happen?' },
            options: [
              { text: { vi: 'Lá rụng, xác chất đống; cây thiếu chất khoáng', en: 'Leaves and remains pile up; trees lack minerals' }, correct: true, feedback: { vi: 'Không còn ai phân giải, chất vô cơ không trở về đất, nên cây thiếu chất khoáng dần.', en: 'With nothing to break them down, minerals never return to the soil, so the trees slowly run short.' } },
              { text: { vi: 'Rừng sạch sẽ hơn, vì không còn vi khuẩn gây hại', en: 'The forest is cleaner, with no harmful bacteria' }, feedback: { vi: 'Phần lớn vi khuẩn đất đều có ích. Thiếu vi khuẩn, xác và lá rụng không mục đi mà chất đống.', en: 'Most soil bacteria are useful. Without them, remains and leaves do not rot away; they pile up.' } },
              { text: { vi: 'Không có gì đổi, vì chẳng con vật nào ăn nấm', en: 'Nothing changes, because no animal eats fungi' }, feedback: { vi: 'Nấm có vai trò trả chất vô cơ về đất, dù không đứng trong chuỗi ăn.', en: 'Fungi return minerals to the soil, even when they are not part of who eats whom.' } }
            ],
            explain: { vi: 'Sinh vật phân giải khép kín vòng tuần hoàn chất, biến xác và chất thải thành chất vô cơ cho sinh vật sản xuất.', en: 'Decomposers close the loop: remains and waste become minerals for producers again.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Hiểu lưới thức ăn giúp bà con trồng lúa đỡ tốn thuốc, đỡ hại môi trường mà vẫn được mùa.', en: 'Understanding food webs helps farmers use less pesticide, harm the environment less and still get a good harvest.' },
        questions: [
          { id: 'a-photosynthesis', type: 'mcq', kind: 'connect',
            prompt: { vi: 'Vì sao chuỗi thức ăn trên cạn nào cũng bắt đầu từ cây xanh, chứ không phải từ động vật?', en: 'Why does every food chain on land start with a green plant, not an animal?' },
            options: [
              { text: { vi: 'Cây xanh quang hợp tạo ra chất hữu cơ', en: 'Green plants make organic matter by photosynthesis' }, correct: true, feedback: { vi: 'Như bài quang hợp lớp 7, cây dùng ánh sáng, nước và carbon dioxide để tạo chất hữu cơ, là nguồn thức ăn cho cả chuỗi.', en: 'As in the grade 7 photosynthesis lesson, plants use light, water and carbon dioxide to make organic matter that feeds the whole chain.' } },
              { text: { vi: 'Cây xanh nhỏ nên dễ bị ăn trước nhất', en: 'Plants are small, so they get eaten first' }, feedback: { vi: 'Kích thước không quyết định. Cây xanh đứng đầu vì tự tạo được chất hữu cơ.', en: 'Size does not decide it. Plants come first because they make their own organic matter.' } },
              { text: { vi: 'Cây xanh hút sẵn thức ăn từ trong đất', en: 'Plants take ready-made food from the soil' }, feedback: { vi: 'Đất chỉ cho cây nước và chất khoáng. Chất hữu cơ do lá tự tạo nhờ quang hợp.', en: 'Soil only gives water and minerals. The organic matter is made in the leaves by photosynthesis.' } }
            ],
            explain: { vi: 'Sinh vật sản xuất biến năng lượng ánh sáng thành năng lượng trong chất hữu cơ. Mọi sinh vật tiêu thụ đều dựa vào nguồn đó.', en: 'Producers turn light energy into energy stored in organic matter. Every consumer depends on that.' } },

          { id: 'a-natural-enemy', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Vì sao dùng thiên địch như ếch, chim, nhện để trừ sâu thường tốt hơn phun thật nhiều thuốc?', en: 'Why is using natural enemies such as frogs, birds and spiders against pests often better than heavy spraying?' },
            options: [
              { text: { vi: 'Thiên địch giữ sâu ở mức thấp, không phá cân bằng', en: 'They keep pests low without breaking the balance' }, correct: true, feedback: { vi: 'Thiên địch ăn bớt sâu, còn thuốc diệt luôn cả ếch, chim. Mất thiên địch, sâu dễ bùng phát trở lại.', en: 'Natural enemies eat some pests, while spraying also kills frogs and birds. Without them, pests can bounce back.' } },
              { text: { vi: 'Thiên địch ăn sạch sâu, không để sót con nào', en: 'They eat every last pest' }, feedback: { vi: 'Thiên địch không ăn sạch, chỉ giữ sâu ở mức thấp. Còn sâu thì thiên địch mới có thức ăn để sống.', en: 'They never eat every one; they keep pests low. Some pests must remain or the enemies starve.' } },
              { text: { vi: 'Thuốc trừ sâu không giết được sâu', en: 'Pesticide cannot kill pests' }, feedback: { vi: 'Thuốc giết được sâu, nhưng giết cả loài có ích và làm ô nhiễm đất, nước.', en: 'Pesticide does kill pests, but it also kills useful species and pollutes soil and water.' } }
            ],
            explain: { vi: 'Dùng sinh vật này để khống chế sinh vật kia là giữ cân bằng tự nhiên, đỡ tốn thuốc và đỡ ô nhiễm.', en: 'Using one species to keep another in check keeps the balance of nature, costs less and pollutes less.' } },

          { id: 'a-compost', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Mẹ ủ vỏ rau, lá khô trong thùng có nắp. Vài tháng sau được phân bón cho cây. Nhóm sinh vật nào làm việc này?', en: 'Mum puts vegetable peel and dry leaves in a lidded bin. A few months later she has compost for the plants. Which group of organisms did the work?' },
            options: [
              { text: { vi: 'Sinh vật phân giải như nấm, vi khuẩn', en: 'Decomposers such as fungi and bacteria' }, correct: true, feedback: { vi: 'Nấm và vi khuẩn phân giải vỏ rau, lá thành chất vô cơ, cây lại dùng được.', en: 'Fungi and bacteria break the peel and leaves into minerals that plants can use again.' } },
              { text: { vi: 'Sinh vật sản xuất như cây xanh, rong, tảo', en: 'Producers such as green plants, waterweed and algae' }, feedback: { vi: 'Cây xanh tạo ra chất hữu cơ chứ không phân huỷ rác. Trong thùng ủ tối, cây cũng không quang hợp được.', en: 'Plants make organic matter; they do not break it down. In a dark compost bin there is no photosynthesis.' } },
              { text: { vi: 'Sinh vật tiêu thụ bậc cao như rắn', en: 'Top consumers such as snakes' }, feedback: { vi: 'Rắn ăn con mồi sống, không ăn vỏ rau. Việc biến rác thành phân là của sinh vật phân giải.', en: 'Snakes eat live prey, not vegetable peel. Turning waste into compost is the decomposers\' job.' } }
            ],
            explain: { vi: 'Ủ phân là nhờ sinh vật phân giải trả chất vô cơ về đất, giúp khép kín vòng chất trong hệ sinh thái.', en: 'Composting uses decomposers to return minerals to the soil, closing the loop of matter in the ecosystem.' } },

          { id: 'a-diverse', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Một khu rừng có hàng trăm loài, còn một ruộng chỉ có vài loài. Mất một loài thì nơi nào ít bị xáo trộn hơn?', en: 'A forest has hundreds of species; a field has only a few. If one species is lost, which is less upset?' },
            options: [
              { text: { vi: 'Khu rừng, vì loài ăn nó còn mồi khác', en: 'The forest: its predators have other prey' }, correct: true, feedback: { vi: 'Lưới thức ăn nhiều loài có nhiều đường đi. Mất một mồi, con ăn nó vẫn còn mồi khác để sống.', en: 'A web with many species has many paths. Lose one prey and its predators still have others.' } },
              { text: { vi: 'Ruộng, vì có ít loài nên ít bị ảnh hưởng', en: 'The field: fewer species, so fewer are affected' }, feedback: { vi: 'Ít loài nghĩa là mỗi loài chỉ có ít mồi. Mất một mồi là con ăn nó dễ đói ngay.', en: 'Few species means each one has little choice of food. Lose one prey and its predators go hungry fast.' } },
              { text: { vi: 'Như nhau, vì mất một loài thì nơi nào cũng vậy', en: 'The same: losing a species is the same anywhere' }, feedback: { vi: 'Không như nhau. Lưới càng nhiều mắt xích chung thì thay đổi càng nhẹ bớt đi.', en: 'Not the same. The more shared links a web has, the more the shock is spread out.' } }
            ],
            explain: { vi: 'Đa dạng sinh học giúp hệ sinh thái ổn định. Vì thế ta cần bảo vệ nhiều loài, không chỉ những loài có ích trước mắt.', en: 'Biodiversity keeps ecosystems stable. That is why we protect many species, not only the obviously useful ones.' } },

          { id: 'a-levels-link', type: 'mcq', kind: 'connect',
            figure: { svg: picLevels, alt: { vi: 'Ba khung lồng nhau: quần thể ếch trong quần xã ruộng lúa, và cả hai nằm trong hệ sinh thái cùng mặt trời, đất, nước.', en: 'Three nested frames: a frog population inside a rice-field community, and both inside an ecosystem with sun, soil and water.' } },
            prompt: { vi: 'Nhìn sơ đồ ba cấp tổ chức. Nếu nước ruộng bị ô nhiễm nặng, vì sao cả hệ sinh thái đều bị ảnh hưởng?', en: 'Look at the three-level diagram. If the field water is heavily polluted, why is the whole ecosystem affected?' },
            options: [
              { text: { vi: 'Sinh cảnh đổi làm nhiều quần thể trong quần xã giảm theo', en: 'A changed habitat hits many populations in the community' }, correct: true, feedback: { vi: 'Nước là phần của sinh cảnh. Nước ô nhiễm làm ếch, lúa và nhiều loài trong quần xã cùng suy giảm, kéo lệch cả hệ sinh thái.', en: 'Water is part of the habitat. Polluted water harms frogs, rice and other species in the community, upsetting the ecosystem.' } },
              { text: { vi: 'Chỉ quần thể ếch bị ảnh hưởng, các loài khác vẫn giữ nguyên', en: 'Only the frog population is affected; others stay unchanged' }, feedback: { vi: 'Lúa, sâu và chuột đều sống chung trong một sinh cảnh và gắn với nhau qua lưới thức ăn nên không thể tách rời.', en: 'Rice, caterpillars and rats share the same habitat and food web, so they cannot stay unaffected.' } },
              { text: { vi: 'Nước chỉ là yếu tố vô sinh nên không tác động tới quần xã', en: 'Water is abiotic, so it cannot affect the living community' }, feedback: { vi: 'Nhân tố vô sinh như nước, đất, ánh sáng tác động trực tiếp tới sự sống của mọi quần thể trong quần xã.', en: 'Abiotic factors like water, soil and light directly affect every population in the community.' } }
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
          { id: 'eco-snake', front: { vi: 'Rắn không ăn lúa. Vì sao bắt hết rắn lại làm hại lúa?', en: 'Snakes do not eat rice. Why does catching them all harm the rice?' },
            back: { vi: 'Rắn ăn chuột. Mất rắn, chuột tăng nhanh và ăn nhiều lúa hơn.', en: 'Snakes eat rats. Without snakes, rats multiply and eat more rice.' } },
          { id: 'eco-web', front: { vi: 'Lưới thức ăn khác chuỗi thức ăn ở điểm nào?', en: 'How is a food web different from a food chain?' },
            back: { vi: 'Lưới gồm nhiều chuỗi thức ăn có mắt xích chung đan vào nhau. Một loài có thể ăn nhiều loài và làm mồi cho nhiều loài khác.', en: 'A web is many food chains that share links. One species can eat, and be eaten by, several others.' } },
          { id: 'eco-pest-myth', front: { vi: 'Diệt hết sâu bằng thuốc có làm lúa luôn tốt hơn không?', en: 'Does killing every pest with spray always help the rice?' },
            back: { vi: 'Không. Thuốc giết cả thiên địch như ếch, chim; lưới mất cân bằng, loài khác có thể bùng phát và phá lúa.', en: 'No. Spray kills natural enemies such as frogs and birds; the web loses its balance and other pests can boom.' } },
          { id: 'eco-to-photosynthesis', front: { vi: 'Bài quang hợp lớp 7 giải thích vì sao cây xanh đứng đầu chuỗi thức ăn như thế nào?', en: 'How does the grade 7 photosynthesis lesson explain why green plants start food chains?' },
            back: { vi: 'Cây xanh quang hợp, dùng ánh sáng tạo chất hữu cơ từ nước và carbon dioxide. Mọi sinh vật tiêu thụ đều sống nhờ chất hữu cơ ấy.', en: 'Plants photosynthesise, using light to make organic matter from water and carbon dioxide. All consumers live on that matter.' } }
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
   "vi": "Một lớp lá rụng khô màu nâu và vàng phủ dày trên mặt đất ẩm tối màu dưới những gốc cây rừng xanh cao.",
   "en": "A thick layer of fallen brown and yellow leaves covering damp forest floor soil beneath tall green tree trunks."
  }
 },
 {
  "q": "a-compost",
  "img": "backyard-compost-bin",
  "h": 225,
  "alt": {
   "vi": "Một thùng ủ phân hữu cơ bằng nhựa màu xanh lá mở hé nắp, bên trong có vỏ rau tươi và lá khô đặt ở góc sân vườn.",
   "en": "A green plastic backyard compost bin with its lid lifted slightly, showing vegetable peels and dry leaves inside on a garden patio."
  }
 },
 {
  "q": "a-diverse",
  "img": "forest-and-rice-field",
  "h": 225,
  "alt": {
   "vi": "Một khu rừng nhiệt đới rậm rạp nhiều tầng cây xanh nằm ngay cạnh một cánh đồng lúa phẳng rộng dưới ánh nắng.",
   "en": "A dense tropical forest full of layered green trees and ferns right beside a wide open flat green rice field in sunlight."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
