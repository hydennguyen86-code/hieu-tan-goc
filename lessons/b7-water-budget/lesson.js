/* Lesson: b7-water-budget — Vì sao nước trong chậu giảm dù đất được che?
 * Liên môn: KHTN 7 (Trao đổi nước ở thực vật — KNTT Bài 30/32) × Toán 7 (Hiệu số, tỉ số phần trăm).
 * Chủ đề: Hành trình một giọt nước — cân cả hệ hai chậu đối chứng giả định; tách thoát hơi lá với bay hơi đất; không đồng nhất nước hút với nước thoát; giới hạn suy luận.
 * Nguồn: Britannica Transpiration (cập nhật 22/11/2026), CID Bio-Science (07/10/2021), SGK KHTN 7 KNTT Bài 30 & 32.
 * Luật 91: mọi SVG dùng viewBox rộng 400, chữ VI 21, EN 18, cách nhau >= 25 px. Hình vẽ chậu, cây, cân thật; phần tử chung ở đầu tệp.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function T(x, y, vi, en, o) {
    var opts = o || {}, fs = opts.size || 21, gap = opts.gap || 25;
    var common = ' text-anchor="' + (opts.anchor || 'middle') + '" fill="' + (opts.fill || '#0f172a') + '" font-weight="' + (opts.weight || '700') + '"';
    if (vi === en) return '<text x="' + x + '" y="' + y + '" font-size="' + fs + '"' + common + '>' + esc(vi) + '</text>';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" font-size="' + fs + '"' + common + '>' + esc(vi) + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" font-size="18"' + common + '>' + esc(en) + '</text></g>';
  }

  /* ---- drawing parts: every length is k times the full-size pot (84 wide, 50 high) ---- */
  function r1(v) { return Math.round(v * 10) / 10; }
  function pts(list) { return list.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' '); }
  function frame(h, fill, stroke, body) {
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="4" y="4" width="392" height="' + (h - 8) + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.5"/>' + body.join('') + '</svg>';
  }
  function leaf(x, y, dx, dy, w) {
    var len = Math.sqrt(dx * dx + dy * dy), nx = -dy / len * w, ny = dx / len * w, mx = x + dx / 2, my = y + dy / 2;
    return '<path d="M' + r1(x) + ' ' + r1(y) + ' Q' + r1(mx + nx) + ' ' + r1(my + ny) + ' ' + r1(x + dx) + ' ' + r1(y + dy) +
      ' Q' + r1(mx - nx) + ' ' + r1(my - ny) + ' ' + r1(x) + ' ' + r1(y) + ' Z" fill="#4ade80" stroke="#15803d" stroke-width="1.5"/>';
  }
  function plant(cx, soilY, k) {
    var s = '<line x1="' + cx + '" y1="' + r1(soilY) + '" x2="' + cx + '" y2="' + r1(soilY - 62 * k) + '" stroke="#15803d" stroke-width="' + r1(5 * k) + '" stroke-linecap="round"/>';
    [24, 42, 58].forEach(function (h) {
      s += leaf(cx, soilY - h * k, -34 * k, -12 * k, 11 * k) + leaf(cx, soilY - h * k, 34 * k, -12 * k, 11 * k);
    });
    return s + leaf(cx, soilY - 62 * k, 0, -24 * k, 10 * k);
  }
  function cactus(cx, soilY, k) {
    var g = ' fill="none" stroke="#15803d" stroke-linecap="round" stroke-width="';
    return '<path d="M' + cx + ' ' + r1(soilY) + ' L' + cx + ' ' + r1(soilY - 60 * k) + '"' + g + r1(20 * k) + '"/>' +
      '<path d="M' + cx + ' ' + r1(soilY - 22 * k) + ' L' + r1(cx + 24 * k) + ' ' + r1(soilY - 22 * k) + ' L' + r1(cx + 24 * k) + ' ' + r1(soilY - 42 * k) + '"' + g + r1(10 * k) + '"/>';
  }
  /** o: { k, plant, cactus, wrap, tag } — wrap = clear film over the soil, tied round the stem; no wrap = open wet soil. */
  function pot(cx, top, o) {
    var k = o.k || 1, s = '';
    s += '<polygon data-role="pot" points="' + pts([[cx - 38 * k, top + 8 * k], [cx + 38 * k, top + 8 * k], [cx + 28 * k, top + 50 * k], [cx - 28 * k, top + 50 * k]]) + '" fill="#fdba74" stroke="#9a3412" stroke-width="1.5"/>';
    s += '<rect x="' + r1(cx - 42 * k) + '" y="' + r1(top) + '" width="' + r1(84 * k) + '" height="' + r1(10 * k) + '" fill="#fb923c" stroke="#9a3412" stroke-width="1.5"/>';
    s += '<ellipse data-role="soil" cx="' + cx + '" cy="' + r1(top) + '" rx="' + r1(37 * k) + '" ry="' + r1(7 * k) + '" fill="#78350f"/>';
    if (o.plant) s += plant(cx, top, k);
    if (o.cactus) s += cactus(cx, top, k);
    if (o.wrap) {
      s += '<path data-role="film" d="M' + r1(cx - 44 * k) + ' ' + r1(top + 14 * k) + ' L' + r1(cx - 44 * k) + ' ' + r1(top - 3 * k) + ' Q' + r1(cx - 24 * k) + ' ' + r1(top - 15 * k) + ' ' + r1(cx - 4 * k) + ' ' + r1(top - 16 * k) +
        ' L' + r1(cx + 4 * k) + ' ' + r1(top - 16 * k) + ' Q' + r1(cx + 24 * k) + ' ' + r1(top - 15 * k) + ' ' + r1(cx + 44 * k) + ' ' + r1(top - 3 * k) + ' L' + r1(cx + 44 * k) + ' ' + r1(top + 14 * k) + ' Z" fill="#dbeafe" fill-opacity="0.82" stroke="#2563eb" stroke-width="1.8"/>' +
        '<line x1="' + r1(cx - 7 * k) + '" y1="' + r1(top - 15 * k) + '" x2="' + r1(cx + 7 * k) + '" y2="' + r1(top - 15 * k) + '" stroke="#dc2626" stroke-width="' + r1(4 * k) + '"/>';
    }
    if (o.tag) s += '<circle cx="' + cx + '" cy="' + r1(top + 29 * k) + '" r="16" fill="#ffffff" stroke="#9a3412" stroke-width="1.5"/>' + T(cx, r1(top + 29 * k + 7.5), o.tag, o.tag, { fill: '#7c2d12' });
    return s;
  }
  function scale(cx, y, txt, k) {
    k = k || 1;
    var s = '<rect x="' + r1(cx - 50 * k) + '" y="' + r1(y) + '" width="' + r1(100 * k) + '" height="' + r1(6 * k) + '" fill="#64748b"/>' +
      '<rect x="' + r1(cx - 54 * k) + '" y="' + r1(y + 6 * k) + '" width="' + r1(108 * k) + '" height="' + r1(46 * k) + '" rx="6" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>' +
      '<rect x="' + r1(cx - 46 * k) + '" y="' + r1(y + 12 * k) + '" width="' + r1(92 * k) + '" height="' + r1(34 * k) + '" rx="4" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>';
    return txt ? s + T(cx, y + 36, txt, txt) : s;
  }
  function drops(list) {
    return list.map(function (p) {
      var x = p[0], y = p[1];
      return '<path data-role="drop" d="M' + x + ' ' + (y - 9) + ' Q' + (x + 8) + ' ' + (y + 3) + ' ' + x + ' ' + (y + 6) + ' Q' + (x - 8) + ' ' + (y + 3) + ' ' + x + ' ' + (y - 9) + ' Z" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.3"/>';
    }).join('');
  }
  function arrow(x1, y1, x2, y2, color) {
    var len = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)), ux = (x2 - x1) / len, uy = (y2 - y1) / len, bx = x2 - ux * 10, by = y2 - uy * 10;
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(bx) + '" y2="' + r1(by) + '" stroke="' + color + '" stroke-width="3"/>' +
      '<polygon points="' + pts([[x2, y2], [bx - uy * 6, by + ux * 6], [bx + uy * 6, by - ux * 6]]) + '" fill="' + color + '"/>';
  }
  /** Water vapour going up: one short arrow for each [x, y of the tail]. */
  function vapour(list) { return list.map(function (p) { return arrow(p[0], p[1], p[0], p[1] - 24, '#38bdf8'); }).join(''); }
  function sun(cx, cy, r) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#facc15" stroke="#ca8a04" stroke-width="1.5"/>';
    for (var i = 0; i < 8; i++) {
      var c = Math.cos(i * Math.PI / 4), d = Math.sin(i * Math.PI / 4);
      s += '<line x1="' + r1(cx + c * (r + 3)) + '" y1="' + r1(cy + d * (r + 3)) + '" x2="' + r1(cx + c * (r + 9)) + '" y2="' + r1(cy + d * (r + 9)) + '" stroke="#ca8a04" stroke-width="2.5"/>';
    }
    return s;
  }
  function wind(x, y) {
    return [0, 12, 24].map(function (d, i) {
      return '<path d="M' + x + ' ' + (y + d) + ' Q' + (x + 11) + ' ' + (y + d - 8) + ' ' + (x + 22) + ' ' + (y + d) + ' Q' + (x + 32) + ' ' + (y + d + 7) + ' ' + (x + 40 - i * 4) + ' ' + (y + d) + '" fill="none" stroke="#0369a1" stroke-width="3" stroke-linecap="round"/>';
    }).join('');
  }
  /** Roots below (cx, y): one main root and three pairs, reach = half width. */
  function roots(cx, y, reach, depth) {
    var g = '" fill="none" stroke="#a16207" stroke-width="3" stroke-linecap="round"/>', s = '<path d="M' + cx + ' ' + y + ' L' + cx + ' ' + r1(y + depth) + g;
    [0.15, 0.4, 0.65].forEach(function (f) {
      [-1, 1].forEach(function (d) {
        s += '<path d="M' + cx + ' ' + r1(y + depth * f) + ' Q' + r1(cx + d * reach * 0.6) + ' ' + r1(y + depth * (f + 0.08)) + ' ' + r1(cx + d * reach) + ' ' + r1(y + depth * (f + 0.32)) + g;
      });
    });
    return s;
  }
  var BLUE = '#0369a1', GREEN = '#14532d';

  function hookSvg() {
    return frame(290, '#ecfdf5', '#86efac', [
      T(200, 32, 'Cân sau 6 giờ (giả sử)', 'Weighed after 6 h (assumed)', { fill: GREEN }),
      sun(200, 104, 15),
      pot(110, 172, { plant: true, wrap: true, tag: 'A' }), scale(110, 222, '−45 g'),
      pot(290, 172, { tag: 'B' }), scale(290, 222, '−15 g')
    ]);
  }

  function whyCard1Svg() {
    return frame(290, '#f8fafc', '#cbd5e1', [
      T(200, 32, '1. Hai đường mất nước', '1. Two ways to lose water'),
      pot(104, 172, { plant: true, wrap: true }), pot(296, 172, {}),
      vapour([[56, 112], [80, 98], [128, 98], [152, 112]]), vapour([[270, 158], [296, 154], [322, 158]]),
      T(104, 248, 'Chỉ qua lá', 'Leaves only', { fill: GREEN }),
      T(296, 248, 'Chỉ từ mặt đất', 'Soil surface only', { fill: '#854d0e' })
    ]);
  }

  function whyCard2Svg() {
    return frame(304, '#f8fafc', '#cbd5e1', [
      T(200, 32, '2. Nước hút ≠ nước thoát', '2. Uptake ≠ transpiration'),
      '<rect x="112" y="204" width="176" height="84" rx="8" fill="#e7d3b1" stroke="#92400e" stroke-width="1.5"/>',
      roots(200, 204, 44, 66),
      leaf(194, 140, -46, -16, 14), leaf(206, 140, 46, -16, 14), leaf(194, 176, -46, -14, 14), leaf(206, 176, 46, -14, 14), leaf(200, 112, 0, -30, 12),
      '<rect x="192" y="108" width="16" height="96" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>',
      drops([[200, 130], [200, 158], [200, 186]]),
      arrow(120, 230, 152, 236, '#0284c7'), arrow(120, 270, 152, 262, '#0284c7'), arrow(280, 230, 248, 236, '#0284c7'), arrow(280, 270, 248, 262, '#0284c7'),
      arrow(150, 118, 140, 88, '#7dd3fc'), arrow(168, 122, 166, 84, '#7dd3fc'), arrow(232, 122, 234, 84, '#7dd3fc'), arrow(250, 118, 260, 88, '#7dd3fc'),
      T(70, 104, 'Lá thoát', 'Leaves lose', { fill: BLUE }),
      T(56, 244, 'Rễ hút', 'Uptake', { fill: BLUE }),
      '<line x1="212" y1="184" x2="242" y2="184" stroke="#15803d" stroke-width="2"/>',
      T(318, 172, 'Giữ lại ít', 'A little stays', { fill: GREEN })
    ]);
  }

  function whyCard3Svg() {
    return frame(290, '#f8fafc', '#cbd5e1', [
      T(200, 32, '3. Đổi điều kiện, số đo đổi', '3. New conditions, new readings'),
      sun(28, 88, 9), pot(84, 176, { plant: true, wrap: true }), vapour([[60, 104], [106, 104], [126, 114]]),
      wind(140, 78), pot(214, 176, { plant: true, wrap: true }), vapour([[196, 96], [232, 96], [250, 104], [262, 122]]),
      pot(328, 176, { cactus: true, wrap: true }), vapour([[328, 104]]),
      T(84, 250, 'Nắng', 'Sun', { fill: '#92400e' }), T(214, 250, 'Gió', 'Wind', { fill: BLUE }), T(328, 250, 'Loài khác', 'Other plant', { fill: GREEN })
    ]);
  }

  function connectP2Svg() {
    return frame(290, '#f8fafc', '#cbd5e1', [
      T(200, 32, 'Cân sau 6 giờ (giả sử)', 'Weighed after 6 h (assumed)'),
      pot(96, 172, { plant: true, tag: 'M' }), scale(96, 222, '−80 g'),
      pot(300, 172, { tag: 'N' }), scale(300, 222, '−20 g'),
      vapour([[46, 116], [68, 102], [122, 98], [44, 166], [148, 166]]), vapour([[276, 158], [324, 158]]),
      arrow(136, 116, 158, 104, '#15803d'),
      T(216, 100, 'Lá: ? %', 'Leaves: ? %', { fill: GREEN })
    ]);
  }

  function summarySvg() {
    return frame(334, '#ecfdf5', '#86efac', [
      T(200, 32, 'Nước đi qua chậu cây', 'Water through a potted plant', { fill: GREEN }),
      '<polygon points="148,158 252,158 238,222 162,222" fill="#e7d3b1" stroke="#9a3412" stroke-width="2"/>',
      roots(200, 158, 34, 50), plant(200, 158, 1), scale(200, 222, ''),
      arrow(136, 184, 166, 190, '#0284c7'), arrow(264, 184, 234, 190, '#0284c7'),
      vapour([[172, 98], [228, 98]]),
      T(86, 96, 'Lá thoát hơi', 'Leaf vapour out', { fill: BLUE }),
      T(318, 96, 'Thân giữ ít', 'Kept in stem', { fill: GREEN }),
      '<line x1="206" y1="146" x2="272" y2="128" stroke="#15803d" stroke-width="2"/>',
      T(70, 186, 'Rễ hút', 'Root uptake', { fill: BLUE }),
      T(200, 296, 'Cân cho biết nước đã rời chậu', 'The scale shows water that left', { fill: GREEN })
    ]);
  }

  function kpSvg(i) {
    var art = [
      pot(72, 78, { k: 0.72, plant: true, wrap: true }) + scale(72, 78 + 36, '', 0.5) + vapour([[30, 56], [50, 42], [94, 42], [114, 56]]),
      '<rect x="24" y="86" width="96" height="48" rx="6" fill="#e7d3b1" stroke="#92400e" stroke-width="1.5"/>' + roots(72, 86, 24, 38) + plant(72, 86, 0.8) +
        arrow(28, 100, 48, 104, '#0284c7') + arrow(116, 100, 96, 104, '#0284c7') + arrow(38, 48, 28, 24, '#7dd3fc') + arrow(106, 48, 116, 24, '#7dd3fc'),
      sun(38, 42, 11) + wind(78, 30) + leaf(20, 118, 40, -24, 20) + pot(106, 104, { k: 0.5, cactus: true })
    ][i];
    var t = [['Cân: nước rời chậu', 'Scale: water that left'], ['Nước hút ≠ nước thoát', 'Uptake ≠ transpiration'], ['Nắng, gió, lá, loài', 'Sun, wind, leaf, species']][i];
    var c = [['#ecfdf5', '#15803d'], ['#e0f2fe', '#0284c7'], ['#fef3c7', '#d97706']][i];
    return frame(148, c[0], c[1], [art, T(266, 70, t[0], t[1])]);
  }

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function opt(vi, en, correct, feedback) {
    return { text: { vi: vi, en: en }, correct: !!correct, feedback: feedback };
  }

  KL.registerLesson({
    id: 'b7-water-budget',
    version: 2,
    minutes: 25,
    grade: 7,
    subject: 'biology',
    summary: q(
      'Cân cả hệ hai chậu đối chứng giả định để tách thoát hơi lá với bay hơi đất, phân biệt nước hút với nước thoát và nêu giới hạn suy luận.',
      'Use a hypothetical whole-pot control weighing trial to separate leaf transpiration from soil evaporation, distinguish root uptake from transpiration, and state inference limits.'
    ),
    terms: [
      { vi: 'thoát hơi nước', en: 'transpiration', note: q('quá trình hơi nước từ cây thoát ra không khí, chủ yếu qua khí khổng ở lá', 'release of water vapour from plants into the air, mainly through leaf stomata') },
      { vi: 'bay hơi ở đất', en: 'soil evaporation', note: q('nước lỏng trên mặt đất chuyển trực tiếp thành hơi nước bay vào không khí', 'liquid water turning into vapour directly from the soil surface') },
      { vi: 'chậu đối chứng', en: 'control pot', note: q('mẫu đặt trong cùng thời gian và điều kiện để tách riêng tác động của một yếu tố', 'a matching pot kept under identical time and weather to isolate one factor') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-20', title: q('Thầy Sơn giảng: Trao đổi nước và chất dinh dưỡng ở thực vật', 'Water and nutrient exchange in plants (Vietnamese)'), url: 'https://www.youtube.com/watch?v=MRBzhqMFKsI' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Plant transpiration versus soil evaporation control experiment (tiếng Anh)', 'Plant transpiration versus soil evaporation control experiment (English)'), url: search('plant transpiration soil evaporation control pot weighing experiment') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Số liệu giả sử: đặt hai chậu giống nhau cạnh nhau ngoài nắng trong 6 giờ. Chậu A có cây xanh và mặt đất bọc kín bằng màng bọc; Chậu B chỉ có đất ẩm để hở (không cây). Cân cả hệ thấy Chậu A giảm 45 g, Chậu B giảm 15 g.',
          'Hypothetical data: two identical pots sit side by side in sunlight for 6 hours. Pot A holds a leafy plant with its soil sealed in plastic wrap; Pot B holds bare moist soil only. Whole-pot weighing shows Pot A lost 45 g and Pot B lost 15 g.'
        ),
        prompt: q(
          'Vì sao Chậu A vẫn giảm khối lượng mạnh dù mặt đất đã được che kín?',
          'Why did Pot A still lose so much mass even though its soil was sealed?'
        ),
        figure: {
          svg: hookSvg(),
          alt: q('Hai chậu trên hai cân sau 6 giờ: Chậu A có cây, đất bọc kín, giảm 45 g; Chậu B chỉ có đất ẩm để hở, giảm 15 g.', 'Two pots on two scales after 6 hours: Pot A (plant, wrapped soil) lost 45 g; Pot B (bare moist soil) lost 15 g.')
        },
        options: [
          opt('Đất trong chậu tự mất chất khoáng bay lên không khí', 'Minerals in the soil evaporated straight into the air', false, q('Muối khoáng hòa tan không bay hơi ở nhiệt độ thường như nước.', 'Dissolved minerals do not evaporate at room temperature like water.')),
          opt('Màng bọc nhựa đã hút toàn bộ nước trong chậu ra ngoài', 'The plastic wrap absorbed all the water out of the pot', false, q('Màng bọc kín ngăn nước bay hơi từ mặt đất, không hút nước ra không khí.', 'Plastic wrap blocks soil evaporation rather than pumping water out.')),
          opt('Rễ hút nước từ đất rồi lá thoát hơi nước ra không khí', 'Roots absorbed soil water and leaves transpired vapour out', true, q('Chính xác! Nước đi từ đất vào rễ, theo mạch gỗ lên lá rồi thoát hơi qua khí khổng ra không khí.', 'Right! Water moves from soil to roots, up xylem to leaves, and escapes as vapour through stomata.')),
          opt('Cây dùng hết toàn bộ nước để tạo thân nên cân nhẹ đi', 'The plant turned all the water into stem so mass dropped', false, q('Nếu nước chỉ chuyển thành mô thân cây thì khối lượng vẫn nằm trên đĩa cân.', 'Water kept inside the stem stays on the scale, so total mass would not drop.'))
        ],
        answer: 2,
        reveal: q(
          'Che kín mặt đất chỉ chặn bay hơi trực tiếp từ đất. Rễ cây vẫn hút nước và phần lớn lượng nước đó thoát ra không khí dạng hơi qua khí khổng ở lá, làm tổng khối lượng chậu giảm đi.',
          'Covering the soil blocks direct soil evaporation, but roots still absorb water and leaves release most of it as vapour through stomata, lowering whole-pot mass.'
        )
      },

      explore: {
        intro: q(
          'Thực hiện đủ 4 chặng với số liệu giả sử: Dự đoán → Thử nghiệm cả hai điều kiện thời tiết → Giải thích → Chọn cặp chậu đối chứng.',
          'Complete all 4 stages with hypothetical data: Predict → Test both weather conditions → Explain → Pick the fair control pair.'
        ),
        widget: 'b7-water-budget/pot-balance',
        tasks: [
          { id: 'predict', auto: true, text: q('Ghi nhận dự đoán trước khi cân rồi đối chiếu với số liệu giả sử ở Bước 2.', 'Record your hypothesis before weighing, then compare with hypothetical data in Step 2.') },
          { id: 'test', auto: true, text: q('Thử cân cả hai điều kiện: nắng nhẹ và nắng gắt + gió.', 'Weigh under both mild sun and strong sun + wind.') },
          { id: 'explain', auto: true, text: q('Giải thích vì sao Chậu 3 giảm khối lượng nhiều nhất.', 'Explain why Pot 3 loses the most mass.') },
          { id: 'solve', auto: true, text: q('Chọn cặp chậu đối chứng đúng để tách thoát hơi nước ở lá.', 'Choose the fair control pair to isolate leaf transpiration.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ba điều cần nhớ khi cân chậu cây', 'Three things to remember when weighing pots'),
            items: [
              {
                svg: whyCard1Svg(),
                alt: q('Chậu có cây, đất bọc kín: mũi tên hơi nước đi lên từ lá. Chậu chỉ có đất ẩm để hở: mũi tên đi lên từ mặt đất.', 'Pot with a plant and sealed soil: vapour arrows rise from the leaves. Pot with open moist soil only: arrows rise from the soil surface.'),
                text: q('Cân hai chậu cùng thời gian, nắng, gió giúp tách thoát hơi lá với bay hơi đất.', 'Keeping time and weather identical separates leaf transpiration from soil evaporation.')
              },
              {
                svg: whyCard2Svg(),
                alt: q('Một cây có mũi tên nước đi vào rễ, mũi tên nước đi ra từ lá và vài giọt nước ở trong thân.', 'A plant with water arrows going into the roots, water arrows leaving the leaves and a few drops inside the stem.'),
                text: q('Phần lớn nước rễ hút thoát qua lá, phần nhỏ giữ lại. Trong từng giờ, nước hút và nước thoát có thể khác nhau.', 'Most water taken up leaves through the leaves and a little stays. In any one hour, uptake and loss can differ.')
              },
              {
                svg: whyCard3Svg(),
                alt: q('Ba chậu bọc kín đất: một chậu ngoài nắng, một chậu trước gió, một chậu trồng xương rồng; số mũi tên hơi nước khác nhau.', 'Three pots with sealed soil: one in the sun, one in the wind, one with a cactus; different numbers of vapour arrows rise from them.'),
                text: q('Giới hạn suy luận: tốc độ đổi theo nắng, gió, độ ẩm, diện tích lá và loài cây.', 'Inference limit: rates shift with sun, wind, humidity, leaf area, and species.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Nguồn tham khảo: Britannica (22/11/2026), CID Bio-Science (07/10/2021), KHTN 7 KNTT Bài 30 và 32. Khối lượng chậu đều giả sử.',
              'Sources: Britannica (Nov 22, 2026), CID Bio-Science (Oct 7, 2021), Science 7 KNTT. All pot masses are hypothetical.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b7wb-w1',
              type: 'mcq',
              prompt: q('Trong 1 giờ nắng trưa (giả sử), rễ hút 35 g nước còn lá thoát 52 g. Lượng nước trong cây thay đổi thế nào?',
                'In one hour of midday sun (assumed), roots take in 35 g of water while leaves lose 52 g. How does the water inside the plant change?'),
              options: [
                opt('Tăng 17 g, vì rễ vẫn đang hút nước vào', 'It rises by 17 g, as roots still take water in', false, q('Rễ có hút vào, nhưng hãy so với lượng thoát ra trong cùng giờ đó.', 'Roots do take water in, but compare that with the loss in the same hour.')),
                opt('Giảm 17 g, vì lá thoát nhiều hơn rễ hút', 'It falls by 17 g, as loss exceeds root uptake', true, q('Đúng! Phần thiếu lấy từ nước trữ trong thân lá, nên trưa nắng lá có thể rũ xuống.', 'Right! The gap comes from water stored in stem and leaves, so leaves may droop at midday.')),
                opt('Không đổi, vì nước hút bù nước thoát ra', 'No change, as uptake makes up for the loss', false, q('So hai con số: lượng vào có đủ bù lượng ra không?', 'Compare the two numbers: is the intake enough to cover the loss?')),
                opt('Giảm 52 g, vì nước thoát đi là mất luôn', 'It falls by 52 g, as lost water never returns', false, q('Con số này mới tính nước ra, chưa tính nước rễ vừa hút vào.', 'That counts only water going out, not the water roots just took in.'))
              ],
              explain: q('Nước trong cây thay đổi bằng nước hút trừ nước thoát: 35 − 52 = −17 g. Nước hút và nước thoát không nhất thiết bằng nhau.',
                'The change equals uptake minus loss: 35 − 52 = −17 g. Uptake and loss need not be equal.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b7wb-w2',
              type: 'mcq',
              prompt: q(
                'Minh cân chậu cây bọc kín đất ngoài nắng nhưng tưới thêm 30 g nước giữa buổi mà quên ghi lại. Độ giảm trên cân sẽ lệch thế nào?',
                'Minh weighs a wrapped-soil pot in sun but adds 30 g of water midway without recording it. How will the scale drop be biased?'
              ),
              options: [
                opt('Nhỏ hơn lượng thoát hơi thật đi đúng 30 g', 'Smaller than true transpiration by exactly 30 g', true, q('Đúng! 30 g nước thêm vào làm cân nặng lên, che bớt 30 g nước đã thoát hơi.', 'Right! The unrecorded 30 g adds mass back, hiding 30 g of real transpiration.')),
                opt('Lớn hơn lượng thoát hơi thật đi đúng 30 g', 'Larger than true transpiration by exactly 30 g', false, q('Tưới thêm nước làm khối lượng sau cân tăng lên, nên độ giảm đo được nhỏ đi.', 'Adding water raises the final mass, making the measured drop smaller.')),
                opt('Không bị lệch vì nước tưới thấm ngay vào đất', 'Unbiased because added water soaks into the soil', false, q('Nước thấm trong đất vẫn nằm trên đĩa cân nên làm sai lệch hiệu khối lượng.', 'Water inside the soil still sits on the scale and biases the mass difference.')),
                opt('Bằng đúng 30 g bất kể cây thoát hơi bao nhiêu', 'Equals exactly 30 g regardless of plant water loss', false, q('Độ giảm phụ thuộc vào cả lượng thoát hơi thật lẫn 30 g đã tưới thêm.', 'The measured drop depends on both actual transpiration and the 30 g added.'))
              ],
              explain: q('Khi cân cả hệ, mọi lượng nước tưới thêm giữa chừng đều phải trừ ra; quên ghi 30 g nước tưới làm độ giảm trên cân nhỏ hơn thực tế đúng 30 g.', 'In whole-pot weighing, any water added midway must be accounted for; omitting 30 g reduces the apparent mass drop by 30 g.')
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: summarySvg(),
          alt: q('Chậu cây trên cân: nước từ đất vào rễ, thân giữ một phần nhỏ, lá thoát hơi ra không khí; cân cho biết nước đã rời chậu.', 'Potted plant on a scale: water goes from soil into roots, the stem keeps a small part, leaves release vapour; the scale shows water that left.')
        },
        keyPoints: [
          {
            svg: kpSvg(0),
            alt: q('Chậu cây bọc kín đất đặt trên cân, mũi tên hơi nước đi lên từ lá.', 'A potted plant with sealed soil on a scale, vapour arrows rising from the leaves.'),
            text: q('Cân cả hệ chỉ đo phần nước rời khỏi chậu.', 'Whole-pot weighing tracks only water leaving the pot.')
          },
          {
            svg: kpSvg(1),
            alt: q('Một cây có mũi tên nước vào rễ và mũi tên nước ra từ lá.', 'A plant with water arrows into the roots and out of the leaves.'),
            text: q('Nước rễ hút và nước lá thoát không nhất thiết bằng nhau.', 'Root uptake and leaf water loss need not be equal.')
          },
          {
            svg: kpSvg(2),
            alt: q('Mặt trời, gió, một chiếc lá rộng và một chậu xương rồng.', 'The sun, wind, a broad leaf and a potted cactus.'),
            text: q('Tốc độ đổi theo nắng, gió, độ ẩm, diện tích lá và loài cây.', 'Rates shift with sun, wind, humidity, leaf area, and species.')
          }
        ],
        links: [
          { lesson: 'b7-plant-transport', note: q('Ôn con đường nước đi qua mạch gỗ trong thân cây.', 'Review water transport through stem xylem.') },
          { lesson: 'b7-leaf-water', note: q('So sánh với thí nghiệm bọc túi ở cành lá.', 'Compare with bagged-branch transpiration trials.') },
          { lesson: 'm7-rational', note: q('Ôn tính hiệu số và tỉ số phần trăm.', 'Review differences and percentage ratios.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b7wb-p1',
            kind: 'compute',
            type: 'numeric',
            skills: ['compute', 'reason'],
            prompt: q(
              'Số liệu giả sử: trong 8 giờ, Chậu A (có cây, đất bọc kín) giảm từ 1 250 g xuống 1 190 g. Trung bình mỗi giờ Chậu A mất bao nhiêu gam?',
              'Hypothetical data: over 8 h, Pot A (plant, wrapped soil) drops from 1,250 g to 1,190 g. On average, how many grams per hour did Pot A lose?'
            ),
            answer: 7.5,
            unit: q('g', 'g'),
            tolerance: 0.1,
            wrongFeedback: q('Hai số cân cho biết cả buổi. Đề đang hỏi cho bao lâu?', 'The two weights cover the whole trial. How long does the question ask about?'),
            explain: q('Chậu A giảm 1 250 − 1 190 = 60 g; 60 : 8 = 7,5 g mỗi giờ.', 'Pot A lost 1,250 − 1,190 = 60 g; 60 ÷ 8 = 7.5 g per hour.')
          },
          {
            id: 'b7wb-p2',
            kind: 'connect',
            type: 'mcq',
            skills: ['visual', 'compute'],
            figure: {
              svg: connectP2Svg(),
              alt: q('Hai chậu trên cân sau 6 giờ: Chậu M có cây, đất hở, giảm 80 g; Chậu N chỉ có đất hở, giảm 20 g. Phần qua lá ghi dấu hỏi.', 'Two pots on scales after 6 hours: Pot M (plant, open soil) lost 80 g; Pot N (open soil only) lost 20 g. The leaves’ share shows a question mark.')
            },
            prompt: q(
              'Sau 6 giờ (giả sử): Chậu M (cây, đất hở) giảm 80 g; Chậu N (đất hở) giảm 20 g. Giả định đất dưới tán bay hơi như N, lá chiếm mấy phần trăm?',
              'After 6 h (sample): Pot M (plant, bare soil) lost 80 g; Pot N (bare soil) lost 20 g. Assuming canopy soil evaporates like N, what percent came from leaves?'
            ),
            options: [
              opt('Chiếm 25% tổng lượng nước mất của Chậu M', 'Accounts for 25% of Pot M’s total loss', false, q('Đây là phần của đất. Đề hỏi phần qua lá.', 'This is the soil’s share. The question asks for the leaves’ share.')),
              opt('Chiếm 75% tổng lượng nước mất của Chậu M', 'Accounts for 75% of Pot M’s total loss', true, q('Chính xác! Phần qua lá ước tính là 80 − 20 = 60 g; 60 / 80 = 75% (theo giả định đất dưới tán bay hơi như Chậu N).', 'Right! Leaf loss is estimated at 80 − 20 = 60 g; 60 / 80 = 75% (assuming canopy-shaded soil evaporates like Pot N).')),
              opt('Chiếm 60% tổng lượng nước mất của Chậu M', 'Accounts for 60% of Pot M’s total loss', false, q('60 là số gam, không phải số phần trăm. Hãy so với tổng lượng mất.', '60 is a number of grams, not a percentage. Compare it with the total loss.')),
              opt('Chiếm 80% tổng lượng nước mất của Chậu M', 'Accounts for 80% of Pot M’s total loss', false, q('80 là số gam mất của cả đất lẫn lá. Hãy tách riêng phần của lá.', '80 is the grams lost from soil and leaves together. Separate the leaves’ part.'))
            ],
            explain: q('Phép trừ 80 − 20 = 60 g (60/80 = 75%) dựa trên giả định đơn giản đất dưới tán bay hơi gần bằng chậu đất hở N; thực tế tán lá che nắng gió nên bay hơi đất dưới tán có thể khác.', 'Subtracting 80 − 20 = 60 g (75%) uses the simplifying assumption that soil under the canopy evaporates like bare Pot N; in reality canopy shade and shelter can alter soil evaporation.'),
            variants: [
              {
                prompt: q(
                  'Sau 6 giờ (giả sử): Chậu M (cây, đất hở) giảm 100 g; Chậu N (đất hở) giảm 20 g. Giả định đất dưới tán bay hơi như N, lá chiếm mấy phần trăm?',
                  'After 6 h (sample): Pot M (plant, bare soil) lost 100 g; Pot N (bare soil) lost 20 g. Assuming canopy soil evaporates like N, what percent came from leaves?'
                ),
                options: [
                  opt('Chiếm 20% tổng lượng nước mất của Chậu M', 'Accounts for 20% of Pot M’s total loss', false, q('20% là phần bay hơi từ mặt đất.', '20% is direct soil evaporation.')),
                  opt('Chiếm 80% tổng lượng nước mất của Chậu M', 'Accounts for 80% of Pot M’s total loss', true, q('Đúng! (100 − 20) / 100 = 80% (theo giả định đất dưới tán bay hơi gần bằng Chậu N).', 'Right! (100 − 20) / 100 = 80% (assuming shaded soil evaporates like Pot N).')),
                  opt('Chiếm 75% tổng lượng nước mất của Chậu M', 'Accounts for 75% of Pot M’s total loss', false, q('Xem lại: phần qua lá chiếm bao nhiêu trong tổng của Chậu M?', 'Check again: how much of Pot M’s total went through the leaves?')),
                  opt('Chiếm 100% tổng lượng nước mất của Chậu M', 'Accounts for 100% of Pot M’s total loss', false, q('Chậu M để hở đất nên vẫn có phần bay hơi từ đất.', 'Pot M has bare soil, so soil evaporation still occurs.'))
                ],
                explain: q('Phần qua lá ước tính là 100 − 20 = 80 g (80%) với giả định đất dưới tán bay hơi gần bằng Chậu N; thực tế đất dưới tán có thể bay hơi khác do được che bớt nắng gió.', 'Estimated leaf loss is 100 − 20 = 80 g (80%) assuming canopy soil evaporates like Pot N; in reality canopy shade can change soil evaporation.')
              }
            ]
          },
          {
            id: 'b7wb-p3',
            kind: 'find-error',
            type: 'mcq',
            skills: ['reason', 'concept'],
              prompt: q('Nam tưới 90 g nước, bọc kín đất chậu cây rồi cân. Sau 5 giờ, cân giảm 63 g. Nam kết luận: “Cây đã giữ 27 g nước trong thân lá.” Nam sai ở đâu?',
                'Nam adds 90 g of water, seals the soil of a potted plant and weighs it. After 5 hours the scale drops 63 g. Nam says: “The plant kept 27 g in its stem and leaves.” What is wrong?'),
              options: [
                opt('Nam chưa xét phần nước còn nằm lại trong đất', 'Nam ignored the water still lying in the soil', true, q('Đúng! Cân cả chậu không cho biết nước còn lại nằm ở đất hay ở cây.', 'Right! Weighing the whole pot cannot tell whether the remaining water is in soil or plant.')),
                opt('Nam chưa xét phần nước lọt qua lớp bọc đất', 'Nam ignored the water that leaked past the wrap', false, q('Nước đã lọt ra ngoài thì nằm trong 63 g cân giảm, không nằm trong phần còn lại.', 'Water that leaked out is part of the 63 g drop, not part of what remains.')),
                opt('Nam trừ sai, nước còn lại phải là 153 g', 'Nam subtracted wrongly: 153 g must remain', false, q('Phép trừ không sai. Hãy nghĩ xem nước còn lại đang ở chỗ nào.', 'The subtraction is fine. Think about where the remaining water is.')),
                opt('Nam quên rằng rễ chỉ hút được 63 g nước', 'Nam forgot that roots took up only 63 g', false, q('Độ giảm cho biết nước đã rời chậu, không cho biết rễ hút bao nhiêu.', 'The drop shows water that left the pot, not how much the roots took up.'))
              ],
              explain: q('Cân đo cả hệ. Còn lại 27 g trong chậu, nhưng cân không tách được phần ở đất với phần ở trong cây.',
                'The scale weighs the whole system. 27 g stays in the pot, but the scale cannot split soil water from plant water.'),
            variants: [
              {
              prompt: q('Lan tưới 70 g nước, bọc kín đất chậu cây rồi cân. Sau 4 giờ, cân giảm 41 g. Lan ghi: “Rễ đã hút hết 70 g.” Lan sai ở đâu?',
                'Lan adds 70 g of water, seals the soil of a potted plant and weighs it. After 4 hours the scale drops 41 g. Lan writes: “The roots took up all 70 g.” What is wrong?'),
              options: [
                opt('Số cân không cho biết rễ đã hút bao nhiêu', 'The scale does not show how much roots took up', true, q('Đúng! Phần nước còn lại có thể vẫn nằm trong đất, chưa vào rễ.', 'Right! The remaining water may still be in the soil, not yet in the roots.')),
                opt('Nước tưới đã bay hơi hết qua lớp bọc đất', 'All the added water escaped through the wrap', false, q('Nếu vậy cân phải giảm đủ 70 g.', 'Then the scale would have dropped the full 70 g.')),
                opt('Phép trừ sai, nước còn lại phải là 111 g', 'The subtraction is off: 111 g must remain', false, q('Nước còn lại không thể nhiều hơn nước đã tưới.', 'What remains cannot exceed what was added.')),
                opt('Cân giảm 41 g là do nước đọng ngoài chậu', 'The 41 g drop is water stuck outside the pot', false, q('Nước đọng trên chậu vẫn được cân, không làm cân giảm.', 'Water stuck on the pot is still weighed, so it causes no drop.'))
              ],
              explain: q('Còn 70 − 41 = 29 g ở trong chậu, có thể ở đất, ở rễ hoặc ở thân lá.',
                '70 − 41 = 29 g stays in the pot, in soil, roots, stem or leaves.')
              }
            ]
          },
          {
            id: 'b7wb-p4',
            kind: 'what-if',
            type: 'mcq',
            skills: ['reason', 'apply'],
              prompt: q('Chậu A (có cây) bọc kín đất, chậu B (không cây) để hở đất ẩm. Đổi cả hai sang chậu miệng rộng gấp đôi, cây và đất như cũ. Độ giảm cân đổi thế nào?',
                'Pot A (plant) has sealed soil; Pot B (no plant) has open moist soil. Both move to pots with twice the opening; plant and soil stay the same. How do the losses change?'),
              options: [
                opt('Chậu B giảm nhiều hơn, chậu A gần như cũ', 'Pot B loses more; Pot A hardly changes', true, q('Đúng! Mặt đất hở rộng hơn chỉ làm chậu B bay hơi nhiều hơn; chậu A đã bọc kín.', 'Right! A wider open surface only speeds up Pot B; Pot A is sealed.')),
                opt('Chậu A giảm nhiều hơn, chậu B gần như cũ', 'Pot A loses more; Pot B hardly changes', false, q('Chậu A bọc kín đất. Vậy mặt đất rộng hơn có tác dụng gì với chậu A không?', 'Pot A’s soil is sealed. Would a wider soil surface matter to it?')),
                opt('Cả hai chậu đều giảm nhiều gấp đôi trước', 'Both pots lose twice as much as before', false, q('Cây ở chậu A vẫn chừng ấy lá. Xem lại nước chậu A đi ra bằng đường nào.', 'Pot A’s plant has the same leaves. Check which way its water leaves.')),
                opt('Cả hai chậu vẫn giữ nguyên độ giảm cũ', 'Both pots keep the same loss as before', false, q('Chậu B mất nước qua mặt đất hở, mà mặt đất ấy vừa rộng thêm.', 'Pot B loses water through its open soil, and that surface just got wider.'))
              ],
              explain: q('Mỗi chậu mất nước theo một đường: A qua lá, B qua mặt đất hở. Miệng chậu rộng chỉ tác động tới B.',
                'Each pot loses water one way: A through leaves, B through open soil. A wider opening affects only B.')
          },
          {
            id: 'b7wb-p5',
            kind: 'explain',
            type: 'mcq',
            skills: ['reason', 'concept'],
            prompt: q(
              'Nếu màng bọc đất ở Chậu A (có cây) bị rách lỗ lớn khi thí nghiệm, ước lượng nước thoát qua lá từ độ giảm cân sẽ lệch hướng nào?',
              'If Pot A’s soil wrap tears wide open during the trial, how will that bias the leaf transpiration estimate from Pot A’s scale drop?'
            ),
            options: [
              opt('Cao hơn thực tế do cộng thêm bay hơi đất', 'Overestimates leaf loss by adding soil evaporation', true, q('Đúng! Nước bay hơi qua chỗ rách làm cân giảm thêm, khiến phần gán cho lá bị thổi phồng.', 'Right! Extra soil evaporation escapes through the tear, inflating the loss attributed to leaves.')),
              opt('Thấp hơn thực tế vì đất hút thêm không khí', 'Underestimates leaf loss as soil pulls in extra air', false, q('Chỗ rách khiến hơi nước thoát thêm ra ngoài chứ không làm chậu nặng thêm.', 'A tear lets extra water vapour escape rather than adding mass.')),
              opt('Không đổi vì đất có cây không bao giờ bay hơi', 'Unchanged because soil with a plant never evaporates', false, q('Mặt đất ẩm vẫn bay hơi trực tiếp nếu không được che kín.', 'Moist soil still evaporates directly whenever exposed.')),
              opt('Giảm về 0 g vì rễ cây ngừng hút nước ngay', 'Drops to 0 g because roots stop absorbing at once', false, q('Màng bọc rách không làm rễ cây ngừng hút nước.', 'A torn wrap does not stop roots from absorbing water.'))
            ],
            explain: q('Độ kín của màng bọc là điều kiện quan trọng: nếu hở, độ giảm khối lượng gồm cả bay hơi đất nên ước lượng thoát hơi ở lá sẽ cao hơn thực tế.', 'An intact wrap is critical: any opening adds soil evaporation to the scale drop, overestimating leaf transpiration.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng kiến thức về đối chứng, tách thoát hơi nước và giới hạn suy luận vào chăm sóc cây trồng thực tế.', 'Apply control design, water-loss partitioning, and inference limits to real-world plant care.'),
        questions: [
          {
            id: 'b7wb-a1',
            kind: 'real-world',
            type: 'mcq',
            skills: ['reason', 'apply'],
              prompt: q('Chậu cà chua bọc kín đất giảm 48 g trong 4 giờ trưa (giả sử). Muốn biết cây mất bao nhiêu nước trong cả ngày đêm, nên làm gì?',
                'A tomato pot with sealed soil loses 48 g over 4 midday hours (assumed). To find the plant’s water loss over a full day and night, what should you do?'),
              options: [
                opt('Lấy 12 g mỗi giờ rồi nhân với 24 giờ', 'Take 12 g per hour and multiply by 24 hours', false, q('Cách này coi ban đêm cũng nắng nóng như buổi trưa.', 'This treats the night as if it were as hot and sunny as midday.')),
                opt('Cân tiếp cả sáng, chiều, đêm rồi cộng lại', 'Weigh morning, evening and night too, then add', true, q('Đúng! Mỗi buổi cây mất nước một mức khác nhau, nên phải đo từng buổi.', 'Right! The loss differs through the day, so measure each part.')),
                opt('Cân lại 4 giờ trưa hôm sau rồi nhân với 6', 'Weigh 4 midday hours again, then multiply by 6', false, q('Đo lại buổi trưa vẫn chưa cho biết gì về ban đêm.', 'Repeating midday still says nothing about the night.')),
                opt('Cân thêm một cây khác loài vào giờ trưa', 'Weigh a different species at midday as well', false, q('Cây khác loài không cho biết ban đêm cây cà chua này mất bao nhiêu.', 'Another species does not show what this tomato loses at night.'))
              ],
              explain: q('Số đo chỉ đúng cho lúc đo. Muốn biết cả ngày đêm thì phải cân đủ các buổi của chính cây đó.',
                'A reading only holds for the time it was taken. For a full day, weigh that same plant through every part of it.')
          },
          {
            id: 'b7wb-a2',
            kind: 'real-world',
            type: 'mcq',
            skills: ['apply', 'concept'],
            prompt: q(
              'Lan muốn kiểm tra xem đặt cây trước quạt gió có làm cây thoát hơi nhanh hơn không. Cặp chậu nào (đều bọc kín đất) cho phép so sánh công bằng?',
              'Lan wants to test whether placing a plant in front of a fan speeds up transpiration. Which pair of wrapped-soil pots makes a fair test?'
            ),
            options: [
              opt('Hai cây cùng loài, cùng cỡ: một trước quạt, một lặng gió', 'Two matching plants: one by the fan, one in still air', true, q('Đúng! Chỉ thay đổi yếu tố gió và giữ giống nhau loài, cỡ cây, nắng và thời gian.', 'Right! Only wind changes while species, plant size, light, and duration stay equal.')),
              opt('Một cây lớn trước quạt và một cây nhỏ trong phòng kín', 'One large plant by the fan and one small plant indoors', false, q('Khác cả cỡ cây lẫn môi trường nên không biết chênh lệch do gió hay do diện tích lá.', 'Both plant size and room conditions differ, confounding the effect of wind.')),
              opt('Một cây trước quạt ngoài nắng và một cây trong bóng râm', 'One plant by the fan in sun and one in deep shade', false, q('Ánh sáng khác nhau cũng làm đổi tốc độ thoát hơi nên không tách riêng được tác dụng của gió.', 'Different light levels also change transpiration, so wind cannot be isolated.')),
              opt('Một cây trước quạt suốt 4 giờ và một cây cân trong 2 giờ', 'One plant by the fan for 4 hours and one weighed for 2 h', false, q('Thời gian đo khác nhau làm tổng lượng nước mất không so trực tiếp được.', 'Different durations prevent a direct comparison of total water loss.'))
            ],
            explain: q('Muốn kiểm tra tác động của gió, chỉ thay đổi yếu tố gió và giữ cố định loài cây, cỡ tán lá, ánh sáng, nhiệt độ và thời gian đo.', 'To test wind alone, change only airflow while keeping species, leaf area, light, temperature, and duration identical.')
          },
          {
            id: 'b7wb-a3',
            kind: 'explain',
            type: 'open',
            skills: ['apply', 'reason'],
            prompt: q(
              'Em cân hai chậu cây để xem phủ rơm khô có làm đất bớt bay hơi không. Em giữ giống nhau những gì? Kết quả chưa cho phép kết luận điều gì?',
              'You weigh two plant pots to see whether dry straw makes soil lose less water. What do you keep the same? What can the result not tell you?'
            ),
            points: [
              q('Giữ cố định loài cây, cỡ chậu, lượng nước tưới, thời gian và điều kiện nắng gió.', 'Hold species, pot size, watering, duration, and sun/wind constant.'),
              q('Nêu giới hạn: chỉ đúng cho điều kiện đã thử; độ giảm cân không phải tổng nước rễ hút.', 'State the limits: only for the tested conditions; mass loss is not total root uptake.')
            ],
            model: q(
              'Em dùng hai chậu cùng cỡ, cùng loài cây có tán lá tương đương, tưới cùng lượng nước, đặt cạnh nhau cùng nắng gió và cân cùng khoảng thời gian (một chậu phủ rơm, một chậu để hở). Kết luận chỉ áp dụng cho điều kiện đã thử và không đồng nhất độ giảm cân với tổng nước rễ hút.',
              'I would use two identical pots with matching plants, equal watering, side-by-side placement, and the same weighing time (one mulched, one bare), noting that results apply only to those conditions and mass loss is not total root uptake.'
            ),
            explain: q('Thiết kế đối chứng công bằng đòi hỏi chỉ thay đổi lớp phủ đất và giữ nguyên mọi biến còn lại.', 'A fair control trial changes only the soil mulch while holding all other variables constant.')
          }
        ],
        mission: q(
          'Nhiệm vụ thực tế: Quan sát một luống rau hoặc chậu cây có phủ rơm hoặc sỏi và một chậu để đất trần ở nhà hay sân trường sau một buổi nắng, so sánh độ ẩm lớp đất mặt và ghi lại sự khác biệt.',
          'Field mission: Compare surface soil moisture after a sunny afternoon in a mulched pot or garden bed versus an uncovered one at home or school, and note the difference.'
        )
      },

      review: {
        cards: [
          { id: 'b7wb-r1', front: q('Vì sao chậu cây vẫn giảm khối lượng khi mặt đất đã bọc kín?', 'Why does a plant pot still lose mass when soil is sealed?'), back: q('Vì rễ vẫn hút nước trong đất, mạch gỗ đưa lên lá và hơi nước thoát ra không khí qua khí khổng.', 'Roots still absorb soil water, xylem carries it to leaves, and vapour escapes via stomata.') },
          { id: 'b7wb-r2', front: q('Vai trò của chậu đối chứng chỉ có đất ẩm để hở là gì?', 'What is the role of the bare-soil control pot?'), back: q('Đo riêng phần nước bay hơi trực tiếp từ đất trong cùng thời gian và điều kiện để tách khỏi thoát hơi ở lá.', 'It measures direct soil evaporation under the same time and weather to separate it from leaf transpiration.') },
          { id: 'b7wb-r3', front: q('Cân cả hệ đo được lượng nước nào?', 'Which water flow does whole-pot weighing measure?'), back: q('Đo gần đúng lượng nước thoát ra không khí (nếu không rơi vãi); không đo trực tiếp phần nước giữ lại bên trong cây.', 'It approximates water escaping into the air (with no spills), not the water retained inside the plant.') },
          { id: 'b7wb-r4', front: q('Vì sao không đồng nhất nước rễ hút với nước thoát hơi?', 'Why not equate root water uptake with transpiration?'), back: q('Phần lớn nước rễ hút thoát qua lá, một phần nhỏ giữ lại cho quang hợp và sinh trưởng. Có lúc trưa nắng, lá thoát nhiều hơn rễ hút.', 'Most absorbed water transpires and a small share stays for photosynthesis and growth. At hot midday, leaves may lose more than roots take up.') },
          { id: 'b7wb-r5', front: q('Giới hạn suy luận của một lần cân chậu là gì?', 'What are the inference limits of a single pot trial?'), back: q('Kết quả thay đổi theo ánh sáng, nhiệt độ, độ ẩm, gió, diện tích lá, loài cây và độ kín màng bọc nên không suy rộng tùy tiện.', 'Results depend on light, heat, humidity, wind, leaf area, species, and wrap seal, so avoid broad extrapolation.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
