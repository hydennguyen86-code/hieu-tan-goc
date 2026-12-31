/* CHỜ ĐỐI CHIẾU SGK
 * s5-environment — Ta lấy gì từ môi trường, trả lại gì? (Khoa học 5 · Con người và môi trường).
 * Nội dung và hình vẽ tự biên soạn mới 100% theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Không sao chép SGK, không dùng lại hình hay câu hỏi bên ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309', RED = '#b91c1c', SLATE = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- Static SVG figures (viewBox 400, VI font >= 22) ---------- */
  var figHook = (function () {
    var s = '';
    s += '<rect x="26" y="132" width="348" height="22" rx="8" fill="#d97706"/>';
    s += '<rect x="46" y="154" width="16" height="44" fill="#b45309"/>';
    s += '<rect x="338" y="154" width="16" height="44" fill="#b45309"/>';
    s += '<rect x="40" y="22" width="90" height="72" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>';
    s += '<path d="M56,54 Q80,44 112,54 M56,72 Q84,62 114,72" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>';
    s += '<g class="obj-bowl"><path d="M160,114 Q160,134 200,134 Q240,134 240,114 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>';
    s += '<ellipse cx="200" cy="114" rx="40" ry="10" fill="#ffffff" stroke="#d97706" stroke-width="2"/></g>';
    s += '<g class="obj-spoon"><line x1="230" y1="110" x2="262" y2="84" stroke="#92400e" stroke-width="6" stroke-linecap="round"/></g>';
    s += '<g class="obj-glass"><rect x="292" y="86" width="38" height="44" rx="5" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>';
    s += '<rect x="295" y="100" width="32" height="27" rx="3" fill="#38bdf8"/></g>';
    s += T(200, 184, 'Bữa sáng quen thuộc', 'An everyday breakfast', { size: 22, weight: 800, fill: INK });
    return card(s, 224);
  })();

  var picChain1 = (function () {
    var s = '';
    s += '<path d="M24,116 Q110,44 210,116 L210,124 L24,124 Z" fill="#d6d3d1"/>';
    s += '<g class="obj-stump"><circle cx="76" cy="96" r="10" fill="#92400e"/></g>';
    s += '<g class="obj-stump"><circle cx="122" cy="84" r="10" fill="#92400e"/></g>';
    s += '<g class="obj-stump"><circle cx="164" cy="100" r="10" fill="#92400e"/></g>';
    s += T(292, 66, 'Đồi trọc', 'Bare slope', { size: 22, weight: 800, fill: AMBER });
    return card(s, 142);
  })();

  var picChain2 = (function () {
    var s = '';
    s += '<path d="M24,112 Q120,48 220,112 L220,122 L24,122 Z" fill="#b45309"/>';
    s += '<line x1="88" y1="22" x2="78" y2="48" stroke="#0284c7" stroke-width="3.5" stroke-linecap="round"/>';
    s += '<line x1="138" y1="20" x2="128" y2="46" stroke="#0284c7" stroke-width="3.5" stroke-linecap="round"/>';
    s += arrow(150, 74, 240, 108, '#92400e', 5);
    s += T(306, 66, 'Đất trôi', 'Soil is lost', { size: 22, weight: 800, fill: RED });
    return card(s, 142);
  })();

  var picChain3 = (function () {
    var s = '';
    s += '<rect x="24" y="42" width="180" height="68" rx="12" fill="#b45309"/>';
    s += '<path d="M46,68 Q78,56 110,68 T176,68" fill="none" stroke="#fde68a" stroke-width="3.5" stroke-linecap="round"/>';
    s += T(298, 66, 'Suối đục', 'Muddy stream', { size: 22, weight: 800, fill: AMBER });
    return card(s, 142);
  })();

  /** Small drawings reused in the figures; (x, y) is the middle. */
  function icon(kind, x, y, k) {
    var g = '<g class="ic-' + kind + '" transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')">';
    if (kind === 'air') g += '<path d="M-24,-8 H8 Q20,-8 15,-18 M-24,3 H20 M-24,14 H4 Q16,14 11,24" fill="none" stroke="#0f766e" stroke-width="4" stroke-linecap="round"/>';
    if (kind === 'water') g += '<path d="M0,-22 Q18,2 0,18 Q-18,2 0,-22 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.5"/>';
    if (kind === 'tree') g += '<rect x="-5" y="4" width="10" height="20" fill="#92400e"/><circle cy="-6" r="17" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>';
    if (kind === 'smoke') g += '<rect x="-12" y="2" width="16" height="22" fill="#64748b"/><circle cx="-2" cy="-6" r="7" fill="#94a3b8"/><circle cx="8" cy="-14" r="9" fill="#94a3b8"/><circle cx="20" cy="-20" r="6" fill="#cbd5e1"/>';
    if (kind === 'drain') g += '<rect x="-26" y="-14" width="26" height="14" fill="#64748b"/><path d="M0,-10 Q16,-8 16,22 H4 Q6,0 0,-2 Z" fill="#a16207"/>';
    if (kind === 'bag') g += '<path d="M-16,22 Q-24,-4 -5,-10 L-10,-20 H10 L5,-10 Q24,-4 16,22 Z" fill="#475569" stroke="#1e293b" stroke-width="2.5"/>';
    if (kind === 'box') g += '<path d="M-26,-2 H26 L20,18 H-20 Z" fill="#86efac" stroke="#15803d" stroke-width="2.5"/><path d="M-28,-4 Q0,-16 28,-4 Z" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>';
    if (kind === 'loop') g += '<path d="M-14,8 A17,17 0 1 1 12,12" fill="none" stroke="#1d4ed8" stroke-width="4.5" stroke-linecap="round"/><path d="M20,2 L11,14 L4,2 Z" fill="#1d4ed8"/>';
    return g + '</g>';
  }
  var figTwoWay = (function () {
    var s = '<rect x="12" y="18" width="138" height="196" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/><rect x="250" y="18" width="138" height="196" rx="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>';
    s += T(81, 46, 'Lấy vào', 'We take', { size: 22, weight: 800, fill: GREEN }) + T(319, 46, 'Thải ra', 'We release', { size: 22, weight: 800, fill: RED });
    s += icon('air', 48, 104, 0.95) + icon('water', 114, 104) + icon('tree', 81, 174) + icon('smoke', 284, 104) + icon('drain', 354, 104) + icon('bag', 319, 174);
    s += arrow(153, 112, 178, 112, '#16a34a', 5) + arrow(222, 112, 247, 112, '#dc2626', 5);
    s += '<g class="obj-person"><circle cx="200" cy="84" r="13" fill="#fde68a" stroke="' + INK + '" stroke-width="2.5"/><path d="M184,142 V118 Q184,102 200,102 Q216,102 216,118 V142 Z" fill="' + BLUE + '"/><path d="M193,142 V172 M207,142 V172" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/></g>';
    return card(s, 232);
  })();

  var figCoast = (function () {
    var s = '';
    s += '<rect x="16" y="22" width="174" height="128" rx="12" fill="#38bdf8"/>';
    s += '<path d="M36,68 Q62,56 88,68 T140,68 T182,68 M36,106 Q62,94 88,106 T140,106 T182,106" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>';
    s += '<rect x="190" y="22" width="194" height="128" rx="12" fill="#fde68a"/>';
    s += '<g class="obj-stump"><circle cx="228" cy="64" r="10" fill="#92400e"/></g>';
    s += '<g class="obj-stump"><circle cx="242" cy="110" r="10" fill="#92400e"/></g>';
    s += '<g class="obj-stump"><circle cx="288" cy="86" r="10" fill="#92400e"/></g>';
    s += arrow(144, 86, 208, 86, BLUE, 5);
    s += T(200, 182, 'Bờ cát mất dải cây chắn sóng', 'The trees by the shore are gone', { size: 22, weight: 800, fill: INK });
    return card(s, 222);
  })();

  var figClearWater = (function () {
    var s = '';
    s += '<rect x="34" y="30" width="134" height="92" rx="10" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>';
    s += '<rect x="52" y="52" width="44" height="70" rx="4" fill="#64748b"/>';
    s += '<circle cx="132" cy="94" r="16" fill="#334155"/><circle cx="132" cy="94" r="7" fill="#cbd5e1"/>';
    s += '<ellipse cx="294" cy="106" rx="76" ry="30" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>';
    s += '<path d="M262,102 Q294,94 326,102" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>';
    s += T(200, 170, 'Vũng nước trong gần tiệm sửa xe', 'Clear puddle near a garage', { size: 22, weight: 800, fill: INK });
    return card(s, 210);
  })();

  var figSummary = (function () {
    var W = 400, H = 416;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    var boxes = [
      { x: 10, y: 12, col: GREEN, bg: '#dcfce7', vi: '1. Môi trường', en: '1. Nature gives', v2: 'Khí, nước, đất', e2: 'Air, water, soil', pic: icon('air', 48, 104, 0.9) + icon('water', 103, 104) + icon('tree', 156, 104) },
      { x: 204, y: 12, col: RED, bg: '#fee2e2', vi: '2. Chất thải', en: '2. Waste', v2: 'Gây ô nhiễm', e2: 'Causes pollution', pic: icon('smoke', 240, 104) + icon('drain', 300, 104) + icon('bag', 354, 104) },
      { x: 10, y: 214, col: AMBER, bg: '#fef3c7', vi: '3. Kéo theo', en: '3. Chain effects', v2: 'nhiều hậu quả', e2: 'One act links on', pic: '<path d="M22,320 L62,284 V320 Z" fill="#d6d3d1" stroke="#78716c" stroke-width="2"/><circle cx="50" cy="290" r="6" fill="#92400e"/>' + arrow(70, 306, 92, 306, SLATE, 4) + '<path d="M98,312 q8,-14 18,0 z M112,320 q8,-14 18,0 z" fill="#92400e"/>' + arrow(134, 306, 154, 306, SLATE, 4) + '<path d="M160,298 q8,-7 14,0 t12,0 M160,310 q8,-7 14,0 t12,0" fill="none" stroke="#a16207" stroke-width="4"/>' },
      { x: 204, y: 214, col: BLUE, bg: '#dbeafe', vi: '4. Giảm hại', en: '4. Reduce harm', v2: 'Dùng ít, dùng lại', e2: 'Use less, reuse', pic: icon('box', 262, 306, 1.1) + icon('loop', 338, 304, 1.1) }
    ];
    boxes.forEach(function (b) {
      s += '<rect class="sum-box" x="' + b.x + '" y="' + b.y + '" width="186" height="190" rx="14" fill="' + b.bg + '" stroke="' + b.col + '" stroke-width="2.5"/>';
      s += T(b.x + 93, b.y + 32, b.vi, b.en, { size: 20, weight: 800, fill: b.col });
      s += T(b.x + 93, b.y + 158, b.v2, b.e2, { size: 20, weight: 700, fill: INK });
      s += b.pic;
    });
    return s + '</svg>';
  })();

  var figNamPlan = (function () {
    var s = '';
    s += '<rect x="20" y="14" width="360" height="58" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>';
    s += T(200, 38, '1. Nhờ người lớn đi cùng', '1. Ask an adult to join', { size: 21, weight: 700, fill: INK });
    s += '<rect x="20" y="84" width="360" height="58" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>';
    s += T(200, 108, '2. Gom chai nhựa rồi đốt', '2. Pile plastic and burn', { size: 21, weight: 700, fill: INK });
    s += '<rect x="20" y="154" width="360" height="58" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>';
    s += T(200, 178, '3. Đeo găng tay dày gom rác', '3. Wear thick gloves', { size: 21, weight: 700, fill: INK });
    return card(s, 228);
  })();

  var figFilterPond = (function () {
    var s = '';
    s += '<rect x="16" y="48" width="88" height="72" rx="8" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>';
    s += T(60, 82, 'Xưởng', 'Works', { size: 21, weight: 800, fill: INK });
    s += '<rect x="138" y="52" width="92" height="64" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>';
    s += T(184, 82, 'Bể lọc', 'Filter', { size: 21, weight: 800, fill: BLUE });
    s += '<ellipse cx="324" cy="84" rx="58" ry="38" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>';
    s += T(324, 82, 'Ao vịt', 'Pond', { size: 21, weight: 800, fill: '#0369a1' });
    s += arrow(106, 84, 134, 84, SLATE, 4);
    s += arrow(232, 84, 262, 84, BLUE, 4);
    s += T(200, 162, 'Lắp bể lọc trước khi ra ao', 'Adding a filter before the pond', { size: 22, weight: 800, fill: INK });
    return card(s, 204);
  })();

  var figRainDump = (function () {
    var s = '';
    s += '<ellipse cx="200" cy="36" rx="68" ry="20" fill="#94a3b8"/>';
    s += '<line x1="164" y1="62" x2="158" y2="80" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>';
    s += '<line x1="200" y1="62" x2="194" y2="80" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>';
    s += '<line x1="236" y1="62" x2="230" y2="80" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>';
    s += '<path d="M124,132 Q160,88 200,94 Q242,86 276,132 Z" fill="#a8a29e" stroke="#57534e" stroke-width="2.5"/>';
    s += '<rect x="20" y="132" width="360" height="58" rx="8" fill="#92400e"/>';
    s += '<rect x="150" y="112" width="20" height="12" fill="#ef4444"/><circle cx="196" cy="112" r="8" fill="#facc15"/><rect x="222" y="108" width="12" height="20" fill="#60a5fa"/>';
    s += T(200, 158, 'Lớp đất bên dưới', 'Soil layer below', { size: 22, weight: 800, fill: '#ffffff' });
    return card(s, 206);
  })();

  var figLunchBoxes = (function () {
    var s = '';
    [[18, '#fee2e2', RED, 'Hộp xốp', 'Foam box'], [212, '#dcfce7', GREEN, 'Hộp rửa lại', 'Washable box']].forEach(function (b, i) {
      s += '<rect x="' + b[0] + '" y="18" width="170" height="130" rx="12" fill="' + b[1] + '" stroke="' + b[2] + '" stroke-width="2.5"/>' + T(b[0] + 85, 46, b[3], b[4], { size: 22, weight: 800, fill: b[2] });
      s += i ? icon('box', b[0] + 85, 112, 1.2) : '<g class="obj-box"><path d="M' + (b[0] + 57) + ',112 H' + (b[0] + 113) + ' L' + (b[0] + 106) + ',134 H' + (b[0] + 64) + ' Z M' + (b[0] + 57) + ',108 L' + (b[0] + 66) + ',88 H' + (b[0] + 104) + ' L' + (b[0] + 113) + ',108 Z" fill="#ffffff" stroke="' + RED + '" stroke-width="2.5"/></g>';
    });
    return card(s + T(200, 178, '30 bạn, 4 tuần, mỗi tuần 5 ngày', '30 pupils, 4 weeks, 5 days a week', { size: 22, weight: 800, fill: INK }), 214);
  })();
  var picReduce = card(icon('box', 120, 62, 1.7) + icon('loop', 274, 60, 1.8) + T(200, 132, 'Rửa sạch, dùng lại', 'Wash it, use it again', { size: 22, weight: 800, fill: GREEN }), 168);

  var figParty = (function () {
    var s = '<rect x="30" y="126" width="340" height="20" rx="8" fill="#f59e0b"/>';
    s += '<g class="obj-cake"><rect x="80" y="82" width="84" height="44" rx="6" fill="#fbcfe8" stroke="#db2777" stroke-width="2.5"/><path d="M80,98 q10,12 21,0 t21,0 t21,0 t21,0" fill="none" stroke="#db2777" stroke-width="2.5"/>';
    s += '<line x1="122" y1="62" x2="122" y2="82" stroke="#2563eb" stroke-width="5"/><path d="M122,46 Q129,56 122,61 Q115,56 122,46 Z" fill="#f97316"/></g>';
    [232, 296].forEach(function (x) { s += '<path d="M' + x + ',84 H' + (x + 38) + ' L' + (x + 32) + ',126 H' + (x + 6) + ' Z" fill="#ffffff" stroke="' + SLATE + '" stroke-width="2.5" stroke-dasharray="6 4"/><text x="' + (x + 19) + '" y="113" text-anchor="middle" font-size="24" font-weight="800" fill="' + SLATE + '">?</text>'; });
    return card(s + T(200, 176, 'Rót nước vào li nào?', 'Which cups for the drinks?', { size: 22, weight: 800, fill: INK }), 212);
  })();

  var figBatteries = (function () {
    var s = '';
    s += '<g class="obj-battery"><rect x="108" y="46" width="46" height="82" rx="6" fill="#475569" stroke="#1e293b" stroke-width="2.5"/>';
    s += '<rect x="122" y="36" width="18" height="10" rx="2" fill="#94a3b8"/>';
    s += '<rect x="108" y="78" width="46" height="22" fill="#f59e0b"/></g>';
    s += '<g class="obj-battery"><rect x="246" y="46" width="46" height="82" rx="6" fill="#475569" stroke="#1e293b" stroke-width="2.5"/>';
    s += '<rect x="260" y="36" width="18" height="10" rx="2" fill="#94a3b8"/>';
    s += '<rect x="246" y="78" width="46" height="22" fill="#f59e0b"/></g>';
    s += T(200, 166, 'Pin cũ đã hết điện', 'Used flat batteries', { size: 22, weight: 800, fill: INK });
    return card(s, 206);
  })();

  KL.registerLesson({
    id: 's5-environment',
    version: 1,
    minutes: 25,
    summary: q('Nhận biết con người lấy gì từ môi trường, thải gì ra, chuỗi hậu quả và cách giảm rác.',
      'See what people take from the environment, what we release, chain effects, and how to cut waste.'),

    terms: [
      { vi: 'môi trường', en: 'environment', note: q('tất cả không khí, nước, đất, cây cối và vật xung quanh ta', 'all the air, water, soil, plants, and things around us') },
      { vi: 'ô nhiễm', en: 'pollution', note: q('đất, nước hay không khí bị bẩn do quá nhiều rác hoặc chất thải', 'soil, water, or air made dirty by too much waste') },
      { vi: 'dùng lại', en: 'reuse', note: q('rửa sạch và dùng một đồ vật nhiều lần thay vì vứt ngay', 'washing and using an item many times instead of binning it') },
      { vi: 'tái chế', en: 'recycle', note: q('thu gom vật liệu cũ để chế tạo thành đồ vật mới', 'collecting old materials to turn them into new items') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Khoa học 5: Con người và môi trường', 'Grade 5 Science: People and the environment (Vietnamese)'),
        url: search('Khoa học lớp 5 con người và môi trường') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Bảo vệ môi trường và giảm rác thải (tiếng Anh)', 'Protecting the environment and reducing waste (English)'),
        url: search('human impact on environment reduce reuse recycle primary science') }
    ],

    steps: {
      /* 1. HOOK */
      hook: {
        scenario: q('Buổi sáng, con mở cửa sổ đón gió mát, ăn bát cơm nóng bằng thìa gỗ và uống một li nước lọc.',
          'In the morning, you open the window for fresh air, eat warm rice with a wooden spoon, and drink a glass of water.'),
        figure: { svg: figHook, alt: q('Bàn ăn sáng có cửa sổ gió mát, bát cơm, thìa gỗ và li nước.', 'A breakfast table with an open window, rice bowl, wooden spoon, and glass of water.') },
        prompt: q('Trong buổi sáng ấy, những gì lấy từ môi trường?',
          'Which of these come from the environment?'),
        options: [
          { text: q('Gió mát và nước uống', 'The breeze and the water') },
          { text: q('Cả gió, nước, cơm và thìa', 'Breeze, water, rice and spoon') },
          { text: q('Gió, nước và cơm nóng', 'The breeze, water and rice') }
        ],
        answer: 1,
        reveal: q('Tất cả. Cơm nấu từ lúa mọc trên đất, thìa làm từ gỗ của cây.',
          'All of them. Rice grows in soil, and the spoon is made of wood from a tree.')
      },

      /* 2. EXPLORE */
      explore: {
        intro: q('**Thung lũng nhỏ (mô hình đơn giản):** đổi từng mục rồi bấm **Cho mưa một tuần** để xem nước suối, đất và cá đổi thế nào.',
          '**Small valley (simple model):** change the choices and tap **Rain for a week** to watch stream water, soil, and fish change.'),
        widget: 's5-environment/valley',
        tasks: [
          { id: 't-rain', auto: true, text: q('Ở **Thử thung lũng**, cho mưa với **2 cách chọn khác nhau** rồi so kết quả.', 'In **Test valley**, make it rain with **2 different choices** and compare.') },
          { id: 't-detective', auto: true, text: q('Vào **Tìm nguyên nhân**, đổi đúng một chỗ để suối hết đục bùn.', 'Open **Find cause** and change just one thing to stop the mud.') },
          { id: 't-predict', auto: true, text: q('Vào **Đoán trước**, đoán nơi rác trôi tới sau một tuần mưa rồi xem kết quả.', 'Open **Predict**, guess where upstream litter goes after rain, then view.') }
        ]
      },

      /* 3. WHY */
      why: {
        blocks: [
          { type: 'chain', title: q('Một việc kéo theo nhiều hậu quả', 'One act leads to many others'), items: [
            { svg: picChain1, alt: q('Sườn đồi bị chặt trụi chỉ còn gốc cây.', 'A hillside cleared down to tree stumps.'),
              text: q('Chặt trụi rừng cây trên sườn dốc.', 'Clear the trees on a hillside.') },
            { svg: picChain2, alt: q('Mưa rơi cuốn lớp đất mặt chảy xuống dốc.', 'Rain washing topsoil down the bare slope.'),
              text: q('Mất rễ cây, mưa cuốn trôi lớp đất mặt.', 'Without roots, rain washes topsoil away.') },
            { svg: picChain3, alt: q('Dòng suối đục màu bùn nâu.', 'A stream turned muddy brown.'),
              text: q('Suối đục bùn, vùng dưới dễ lũ quét hơn.', 'Stream turns muddy and flash floods grow likelier.') }
          ] },

          { type: 'callout', kind: 'model', text: q('Trò thung lũng là mô hình đơn giản; ngoài đời còn có gió, nắng và nhiều yếu tố khác.',
            'The valley game is a simple model; real life also has wind, sun, and many other factors.') },

          { type: 'figure', svg: figTwoWay, alt: q('Sơ đồ hai chiều: con người lấy khí, nước, đất, gỗ từ môi trường và thải ra khí thải, nước thải, rác.', 'Two-way diagram: people take air, water, soil, wood and release exhaust, wastewater, rubbish.'),
            caption: q('Khi chất thải vượt quá mức, đất, nước và không khí bị ô nhiễm.', 'When waste builds up too much, soil, water, and air become polluted.') },

          { type: 'check', question: { id: 's5en-c1', type: 'mcq',
            prompt: q('Bờ biển mất dải cây chắn sóng thì điều gì dễ xảy ra?',
              'A sandy coast loses the trees that break the waves. What is likely to happen?'),
            figure: { svg: figCoast, alt: q('Sóng biển đánh mạnh vào bờ cát chỉ còn gốc cây.', 'Sea waves hitting a sandy shore with only tree stumps left.') },
            options: [
              { text: q('Sóng vào bờ yếu đi vì hết vật cản', 'Waves get weaker with nothing in the way'), feedback: { vi: 'Con nghĩ xem: hàng cây làm sóng mạnh thêm hay yếu đi?', en: 'Think: did the trees make the waves stronger or weaker?' } },
              { text: q('Bãi cát tự bồi cao thêm mỗi năm', 'The sandy beach builds higher each year'), feedback: { vi: 'Không còn rễ cây giữ cát, sóng mạnh tác động thế nào lên bờ?', en: 'Without tree roots holding sand, what do strong waves do to the shore?' } },
              { text: q('Sóng đánh mạnh cuốn trôi đất cát bờ', 'Strong waves wash away the coastal sand'), correct: true, feedback: { vi: 'Đúng rồi. Mất cây chắn sóng, bờ cát dễ bị sóng cuốn trôi.', en: 'Right. Without trees to break waves, coastal sand washes away easily.' } }
            ],
            explain: q('Rễ và thân cây giúp giảm sức sóng và giữ cát; khi mất dải cây, sóng dễ cuốn trôi đất cát ven bờ.',
              'Roots and trunks slow waves and hold sand; without them, waves wash the coast away.') } },

          { type: 'check', question: { id: 's5en-c2', type: 'mcq',
            prompt: q('Vũng nước trông rất trong gần tiệm sửa xe có chắc uống được không?',
              'Is a clear-looking puddle near a repair garage definitely safe to drink?'),
            figure: { svg: figClearWater, alt: q('Vũng nước trông trong suốt nằm cạnh tiệm sửa xe.', 'A clear-looking puddle right beside a repair garage.') },
            options: [
              { text: q('Chưa chắc, vì chất độc có thể trong suốt', 'Not sure, as poisons can be clear'), correct: true, feedback: { vi: 'Đúng rồi. Nhiều hoá chất tan trong nước, còn vi khuẩn thì quá nhỏ, mắt không thấy được.', en: 'Right. Many chemicals dissolve in water, and germs are too small to see.' } },
              { text: q('Chắc chắn sạch vì không thấy hạt bùn', 'Definitely clean because no mud is visible'), feedback: { vi: 'Có chất bẩn nào hoà tan hết vào nước mà mắt không thấy không?', en: 'Can harmful substances dissolve in water so your eyes cannot see them?' } },
              { text: q('Uống được ngay nếu đổ qua vải mỏng', 'Safe right away if poured through thin cloth'), feedback: { vi: 'Vải mỏng chỉ chặn cặn to, không chặn được chất độc hoà tan.', en: 'Thin cloth only catches big bits, not dissolved harmful substances.' } }
            ],
            explain: q('Mắt không thấy được hoá chất đã tan hay vi khuẩn. Đừng uống hay nếm nước lạ, dù trông rất trong.',
              'Our eyes cannot see dissolved chemicals or germs. Never drink or taste unknown water, however clear it looks.') } },

          { type: 'callout', kind: 'myth', text: q('**“Chặt rừng rồi trồng lại là xong.”** Chưa đúng! Cây con cần nhiều năm mới lớn như rừng cũ, nên phải giữ rừng đang có.',
            '**“Cut the forest, plant new trees, done.”** Not so! Young trees need many years to grow, so we must keep the forests we have.') }
        ]
      },

      /* 4. SUMMARY */
      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ 4 ô: 1. Môi trường cho khí, nước, đất; 2. Quá nhiều chất thải gây ô nhiễm; 3. Chuỗi hậu quả; 4. Dùng ít và dùng lại.',
            '4-box summary: 1. Nature gives air, water, soil; 2. Too much waste causes pollution; 3. Chain effects; 4. Use less and reuse.'),
          caption: q('Bốn ý chính về mối liên hệ giữa con người và môi trường.', 'Four key ideas about people and the environment.') },
        keyPoints: [
          { svg: figTwoWay, alt: q('Môi trường cung cấp khí, nước, đất, thức ăn.', 'Environment gives air, water, soil, food.'),
            text: q('Môi trường cho khí, nước, đất, thức ăn.', 'Nature gives air, water, soil, food.') },
          { svg: figRainDump, alt: q('Mưa rơi xuống đống rác hở trên lớp đất.', 'Rain falling on an open rubbish heap above the soil.'),
            text: q('Quá nhiều chất thải gây ô nhiễm.', 'Too much waste causes pollution.') },
          { svg: picChain2, alt: q('Một hành động kéo theo chuỗi hậu quả.', 'One action triggers chain effects.'),
            text: q('Một việc có thể gây chuỗi hậu quả.', 'One action can trigger chain effects.') },
          { svg: picReduce, alt: q('Hộp cơm rửa lại cạnh mũi tên vòng.', 'A washable lunch box beside a loop arrow.'),
            text: q('Dùng ít và dùng lại giảm nhiều rác.', 'Using less and reusing cuts waste.') }
        ],
        links: [
          { lesson: 's5-soil', note: q('Giữ cây xanh và xử lí rác đúng cách cũng giúp bảo vệ lớp đất màu mỡ như con đã học ở bài Đất.', 'Keeping trees and managing waste properly also protects fertile soil from the Soil lesson.') }
        ]
      },

      /* 5. PRACTICE (4 MCQ questions) */
      practice: {
        questions: [
          { id: 's5en-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Nam lập kế hoạch dọn rác sân nhà. Bước nào trong bảng cần bỏ ngay?',
              'Nam made a yard clean-up plan. Which step on the board should be removed?'),
            figure: { svg: figNamPlan, alt: q('Bảng kế hoạch 3 bước: 1. Nhờ người lớn đi cùng; 2. Gom chai nhựa rồi đốt; 3. Đeo găng tay dày gom rác.', '3-step plan: 1. Ask an adult; 2. Pile plastic and burn; 3. Wear thick gloves.') },
            options: [
              { text: q('Nhờ người lớn đi cùng trông chừng', 'Asking an adult to come along'), feedback: { vi: 'Người lớn giúp con tránh mảnh vỡ, vật nhọn. Bước này nên giữ.', en: 'An adult helps you avoid broken and sharp things. Keep this step.' } },
              { text: q('Gom chai nhựa rồi tự đốt cháy', 'Piling plastic bottles to burn them'), correct: true, feedback: { vi: 'Đúng rồi. Đốt nhựa sinh khói độc hại phổi và dễ gây cháy, không làm rác biến mất.', en: 'Right. Burning plastic releases toxic smoke and fire risk; rubbish does not vanish.' } },
              { text: q('Đeo găng tay dày khi gom rác', 'Wearing thick gloves to gather litter'), feedback: { vi: 'Đeo găng tay và rửa tay sau đó là việc đúng để bảo vệ tay.', en: 'Wearing gloves and washing hands afterwards is the right safety step.' } }
            ],
            explain: q('Không tự đốt rác nhựa vì khói rất độc; chỉ dọn rác an toàn cùng người lớn, có găng tay và rửa tay sạch.',
              'Never burn plastic because the smoke is toxic; clean up safely with adults, gloves, and hand-washing.') },

          { id: 's5en-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Xưởng nhuộm vải lắp thêm bể lọc trước ống xả ra ao. Điều gì đổi trước tiên?',
              'A dye workshop adds a filter tank before its pond pipe. What changes first?'),
            figure: { svg: figFilterPond, alt: q('Sơ đồ xưởng nhuộm nối qua bể lọc rồi mới chảy ra ao vịt.', 'Diagram of a dye workshop linked through a filter tank before the duck pond.') },
            options: [
              { text: q('Nước ao sạch lại ngay trong ngày', 'The pond is clean again that day'), feedback: { vi: 'Thuốc nhuộm đã vào ao từ trước thì bể lọc có lấy ra được không?', en: 'Can the filter take out the dye that is already in the pond?' } },
              { text: q('Xưởng không còn chất thải nào nữa', 'The workshop has no waste at all'), feedback: { vi: 'Thứ mà bể lọc giữ lại thì nằm ở đâu? Có cần xử lí không?', en: 'Where is the stuff that the filter caught? Does it need dealing with?' } },
              { text: q('Thuốc nhuộm chảy vào ao ít đi', 'Less dye flows into the pond'), correct: true, feedback: { vi: 'Đúng rồi. Bể lọc giữ bớt chất bẩn nên nước vào ao đỡ ô nhiễm hơn.', en: 'Right. The filter traps waste so the water entering the pond is cleaner.' } }
            ],
            explain: q('Bể lọc giữ bớt thuốc nhuộm nên ít chất bẩn vào ao hơn. Chất bẩn cũ trong ao và cặn trong bể vẫn phải xử lí.',
              'The filter holds back some dye, so less dirt enters the pond. The old dirt in the pond and the sludge in the filter still need treating.') },

          { id: 's5en-p3', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Vòng tuần hoàn của nước: mưa rơi xuống bãi rác hở thì sao?',
              'Link to Water Cycle: what happens when rain falls on an open rubbish dump?'),
            figure: { svg: figRainDump, alt: q('Mây mưa rơi xuống đống rác hở nằm ngay trên lớp đất.', 'Rain falling from a cloud onto an open rubbish heap above a soil layer.') },
            options: [
              { text: q('Nước mưa kéo chất bẩn ngấm vào đất', 'Rain carries dirty substances into the ground'), correct: true, feedback: { vi: 'Đúng rồi. Nước mưa thấm xuống đất có thể mang chất bẩn vào nguồn nước ngầm.', en: 'Right. Rain soaking into soil can carry dirty substances into groundwater.' } },
              { text: q('Mưa rửa sạch rác nên đất cũng sạch', 'Rain washes the rubbish, so soil stays clean'), feedback: { vi: 'Chất bẩn bị rửa trôi khỏi rác thì đi đâu? Con nhìn lớp đất bên dưới.', en: 'Where does the washed-off dirt go? Look at the soil below.' } },
              { text: q('Nước mưa nằm lại hết trong đống rác', 'All the rain stays inside the rubbish heap'), feedback: { vi: 'Bãi rác hở có nhiều khe hở nên nước mưa vẫn thấm xuyên qua được.', en: 'An open rubbish heap has gaps, so rainwater still seeps right through.' } }
            ],
            explain: q('Nước trong vòng tuần hoàn chảy qua đâu sẽ cuốn theo chất ở đó, nên cần che chắn và xử lí rác đúng cách.',
              'Water in the cycle carries substances it passes through, so rubbish must be covered and treated properly.') },

          { id: 's5en-p4', type: 'mcq', kind: 'compute',
            prompt: q('Ví dụ: lớp 30 bạn, mỗi bạn dùng 1 hộp xốp mỗi ngày học. Đổi sang hộp rửa lại, sau 4 tuần bớt được mấy hộp xốp?', 'Example: 30 pupils each use 1 foam box every school day. If they switch to washable boxes, how many foam boxes are saved in 4 weeks?'),
            figure: { svg: figLunchBoxes, alt: q('Hộp xốp và hộp rửa lại; 30 bạn, 4 tuần, mỗi tuần 5 ngày.', 'A foam box and a washable box; 30 pupils, 4 weeks, 5 days a week.') },
            options: [
              { text: q('120 hộp', '120 boxes'), feedback: q('Con mới tính mỗi tuần một ngày. Mỗi tuần học mấy ngày?', 'That counts one day a week. How many school days are in a week?') },
              { text: q('600 hộp', '600 boxes'), correct: true, feedback: q('Đúng rồi. 4 tuần có 20 ngày học, 30 × 20 = 600 hộp.', 'Right. 4 weeks have 20 school days, and 30 × 20 = 600 boxes.') },
              { text: q('150 hộp', '150 boxes'), feedback: q('Đó là số hộp của một tuần. Đề hỏi mấy tuần?', 'That is the number for one week. How many weeks are asked about?') }
            ],
            explain: q('Mỗi ngày lớp dùng 30 hộp. Bốn tuần có 4 × 5 = 20 ngày học, nên bớt được 30 × 20 = 600 hộp xốp.', 'The class uses 30 boxes a day. Four weeks have 4 × 5 = 20 school days, so 30 × 20 = 600 foam boxes are saved.') }
        ]
      },

      /* 6. APPLY (2 real-world MCQ questions) */
      apply: {
        intro: q('Mỗi lựa chọn nhỏ ở lớp hay ở nhà đều góp phần giảm rác và bảo vệ đất, nước xung quanh mình.',
          'Small choices at school or at home help cut waste and keep local soil and water cleaner.'),
        questions: [
          { id: 's5en-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Lớp làm tiệc sinh nhật, cần li uống nước. Cách nào tạo ra ít rác nhất?',
              'Your class needs cups for a birthday party. Which choice makes the least rubbish?'),
            figure: { svg: figParty, alt: q('Bàn tiệc có bánh sinh nhật và hai chỗ để li còn trống.', 'A party table with a birthday cake and two empty places for cups.') },
            options: [
              { text: q('Mua li giấy, vì giấy không gây rác', 'Buy paper cups, as paper is not waste'), feedback: { vi: 'Tiệc xong, li giấy đi đâu? Muốn có li giấy thì cần lấy gì từ rừng?', en: 'Where do the paper cups go after the party? What do we take from forests to make them?' } },
              { text: q('Mua li nhựa mỏng rồi đem tái chế', 'Buy thin plastic cups and recycle them'), feedback: { vi: 'Tái chế cũng tốn điện, tốn nước. Có cách nào không phải bỏ li đi không?', en: 'Recycling also uses power and water. Is there a way with no cups to throw away?' } },
              { text: q('Mang li hoặc bình từ nhà đi', 'Bring cups or bottles from home'), correct: true, feedback: { vi: 'Đúng rồi. Mang bình và dùng đồ rửa lại hầu như không tạo thêm rác.', en: 'Right. Bringing bottles and washable mugs creates almost no extra rubbish.' } }
            ],
            explain: q('Ưu tiên dùng ít đi và dùng lại nhiều lần thường giảm rác tốt hơn mua đồ dùng một lần.',
              'Using less and reusing many times usually cuts waste better than buying single-use items.') },

          { id: 's5en-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Điều khiển ti vi hết pin cũ. Con nên xử lí mấy viên pin này thế nào?',
              'The TV remote has flat old batteries. What should you do with them?'),
            figure: { svg: figBatteries, alt: q('Hai viên pin cũ đã hết điện đặt trên nền sáng.', 'Two flat used batteries resting on a light surface.') },
            options: [
              { text: q('Gom riêng, nhờ người lớn đem thu gom', 'Keep separate for an adult collection point'), correct: true, feedback: { vi: 'Đúng rồi. Pin cũ có chất độc nên cần gom riêng và nhờ người lớn đem tới điểm thu gom.', en: 'Right. Old batteries hold harmful chemicals, so store them apart for an adult to take to a collection point.' } },
              { text: q('Bỏ chung ngay vào túi rác nhà bếp', 'Put them in the kitchen rubbish bag'), feedback: { vi: 'Rác nhà bếp rồi sẽ đi đâu? Vỏ pin hỏng thì chất bên trong ra sao?', en: 'Where does kitchen rubbish end up? What happens to the stuff inside when the case breaks?' } },
              { text: q('Chôn sâu xuống chậu cây ngoài ban công', 'Bury deep inside a balcony plant pot'), feedback: { vi: 'Vỏ pin rỉ dần trong đất ẩm. Khi ấy đất và cây sẽ thế nào?', en: 'The case rusts in damp soil. What happens to the soil and the plant then?' } }
            ],
            explain: q('Gom pin cũ vào hộp riêng, đặt xa tầm tay em nhỏ và nhờ người lớn đưa tới điểm thu gom pin.',
              'Store old batteries in a separate box and ask an adult to take them to a battery collection point.') }
        ],
        mission: q('**Thử ở nhà:** cùng người lớn chuẩn bị một hộp nhỏ gom riêng pin cũ trong nhà, để xa em nhỏ, rồi nhờ người lớn mang đi nộp khi đầy.',
          '**Try at home:** with an adult, set aside a small box for flat batteries out of young children’s reach for an adult to drop off.')
      },

      /* 7. REVIEW (5 cards) */
      review: {
        cards: [
          { id: 'r-take', front: q('Môi trường cho con người những gì?', 'What does the environment give people?'),
            back: q('Không khí, nước, đất, thức ăn, vật liệu và chỗ ở.', 'Air, water, soil, food, materials, and shelter.') },
          { id: 'r-pollute', front: q('Khi nào đất, nước, không khí bị ô nhiễm?', 'When do soil, water, and air become polluted?'),
            back: q('Khi con người thải quá nhiều khí thải, nước thải và rác.', 'When people release too much exhaust, wastewater, and rubbish.') },
          { id: 'r-chain', front: q('Vì sao chặt rừng trên dốc làm suối dưới chân đồi đục?', 'Why does clearing hillside trees make the stream muddy?'),
            back: q('Không còn rễ giữ đất nên mưa cuốn đất trôi xuống suối.', 'Without roots holding soil, rain washes soil into the stream.') },
          { id: 'r-clear', front: q('Nước trông trong suốt có chắc là nước sạch không?', 'Is clear-looking water always clean and safe?'),
            back: q('Không chắc. Mắt không thấy được chất độc đã tan và vi khuẩn.', 'Not always. We cannot see dissolved poisons or germs.') },
          { id: 'r-reduce', front: q('Muốn giảm rác, nên nghĩ tới việc gì trước?', 'What should we try first to cut waste?'),
            back: q('Dùng ít đi và dùng lại nhiều lần trước khi nghĩ tới tái chế.', 'Use less and reuse many times before relying on recycling.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
