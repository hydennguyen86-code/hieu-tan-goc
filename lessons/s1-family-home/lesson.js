/* [Gemini] s1-family-home · Gia đình và ngôi nhà của em (grade 1, Tự nhiên và Xã hội).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), chủ đề "Gia đình".
 * Tên bài, số bài và cách diễn đạt chi tiết chưa đối chiếu với sách giáo khoa Tự nhiên và Xã hội 1 (Kết nối tri thức).
 * Viết cho học sinh 6–7 tuổi chưa đọc trôi: máy đọc to mọi màn hình, mỗi câu có đúng 2 thẻ đáp án có hình.
 * Tôn trọng mọi gia đình và kiểu nhà: không gán việc nhà cho riêng ai, dùng "thường" khi nói về các phòng;
 * an toàn bằng giọng bình tĩnh, không vẽ tai nạn, không số điện thoại khẩn cấp.
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var A = KL.widgets['s1-family-home/tidy'].art;
  var INK = '#1e293b', GREY = '#475569', BLUE = '#2563eb', GREEN = '#15803d', ORANGE = '#ea580c', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }

  function tableScene(x, y, w, h) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="14" rx="4" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>' +
      '<rect x="' + (x + 10) + '" y="' + (y + 14) + '" width="10" height="' + h + '" fill="#b45309"/>' +
      '<rect x="' + (x + w - 20) + '" y="' + (y + 14) + '" width="10" height="' + h + '" fill="#b45309"/>';
  }
  function clothArt(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-24" y="-14" width="48" height="28" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>' +
      '<path d="M-14,-4 Q0,-10 14,-4 M-14,6 Q0,0 14,6" fill="none" stroke="#0369a1" stroke-width="2" stroke-linecap="round"/>' +
      '</g>';
  }
  function toyBoxArt(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-32" y="-12" width="64" height="36" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="2.8"/>' +
      '<rect x="-20" y="-26" width="16" height="16" rx="2" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>' +
      '<rect x="2" y="-24" width="16" height="14" rx="2" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2"/>' +
      '</g>';
  }
  function greensArt(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<ellipse cx="0" cy="10" rx="28" ry="14" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' +
      '<ellipse cx="-10" cy="-2" rx="12" ry="8" fill="#22c55e" stroke="#15803d" stroke-width="2"/>' +
      '<ellipse cx="8" cy="-4" rx="13" ry="8" fill="#4ade80" stroke="#15803d" stroke-width="2"/>' +
      '<ellipse cx="0" cy="4" rx="11" ry="7" fill="#16a34a" stroke="#14532d" stroke-width="2"/>' +
      '</g>';
  }
  function blocksArt(x, y, s) {
    return '<g class="obj-blocks" transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<rect x="-34" y="-8" width="18" height="18" rx="2" transform="rotate(-14 -25 1)" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>' +
      '<rect x="-8" y="-4" width="18" height="18" rx="2" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2"/>' +
      '<rect x="18" y="-8" width="18" height="18" rx="2" transform="rotate(18 27 1)" fill="#facc15" stroke="#a16207" stroke-width="2"/></g>';
  }
  function ballArt(x, y, r) {
    return '<g class="obj-ball"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#f97316" stroke="#9a3412" stroke-width="2.5"/>' +
      '<path d="M' + (x - r) + ',' + y + ' H' + (x + r) + ' M' + x + ',' + (y - r) + ' V' + (y + r) + '" stroke="#9a3412" stroke-width="2"/></g>';
  }
  function dropsArt(x, y) {
    return [-20, 0, 20].map(function (d) { return '<path d="M' + (x + d) + ',' + y + ' q-7,11 0,15 q7,-4 0,-15 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8"/>'; }).join('');
  }
  function shardsArt(x, y) {
    return '<g class="obj-shards">' +
      '<polygon points="' + (x - 28) + ',' + (y + 10) + ' ' + (x - 12) + ',' + (y - 10) + ' ' + (x - 2) + ',' + (y + 12) + '" fill="#bae6fd" stroke="#0284c7" stroke-width="2.2"/>' +
      '<polygon points="' + (x + 4) + ',' + (y + 12) + ' ' + (x + 18) + ',' + (y - 8) + ' ' + (x + 28) + ',' + (y + 8) + '" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>' +
      '<polygon points="' + (x - 10) + ',' + (y + 20) + ' ' + (x + 6) + ',' + (y + 8) + ' ' + (x + 14) + ',' + (y + 22) + '" fill="#7dd3fc" stroke="#0369a1" stroke-width="2"/>' +
      '</g>';
  }

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: dining table with crumbs + cloth on left, hot pan on right, '?'
  var figHook = card(
    tableScene(40, 118, 176, 62) +
    '<circle cx="96" cy="112" r="3" fill="#92400e"/><circle cx="116" cy="110" r="3" fill="#92400e"/><circle cx="136" cy="113" r="3" fill="#92400e"/>' +
    '<rect x="252" y="132" width="116" height="48" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/>' +
    A.hotPot(310, 106, 1.05) +
    T(200, 48, '?', '?', { size: 42, weight: 800, fill: BLUE }), 204);

  // Why Chain 1: family helps each other + child does age-appropriate chores
  var chainCare = card(
    A.person(96, 106, 1.05, { shirt: '#2563eb' }) +
    A.person(186, 118, 0.85, { shirt: '#f59e0b' }) +
    A.person(282, 106, 1.05, { shirt: '#16a34a', bun: true, hair: '#64748b' }) +
    T(200, 182, 'Cả nhà giúp nhau', 'All help out', { size: 26, weight: 800, fill: INK }), 224);

  var chainChore = card(
    A.towel(96, 86, 1.15) +
    A.slippers(200, 86, 1.15) +
    toyBoxArt(304, 90, 1.05) +
    T(200, 176, 'Việc vừa sức bé', 'Jobs for children', { size: 26, weight: 800, fill: INK }), 212);

  // Check 1 (w-help): Grandma and Bin in home with folded clothes and broom, '?'
  var figCheckHelp = card(
    A.person(110, 112, 1.08, { shirt: '#16a34a', bun: true, hair: '#64748b' }) +
    A.person(204, 124, 0.85, { shirt: '#f59e0b' }) +
    A.towel(312, 118, 1.1) +
    T(312, 56, '?', '?', { size: 44, weight: 800, fill: BLUE }), 196);

  // Why Chain 2: rooms, tidying up, safety
  var chainRooms = card(
    '<rect x="18" y="20" width="112" height="130" rx="12" fill="#fff7ed" stroke="#fdba74" stroke-width="2.5"/>' +
    A.bowl(74, 72, 0.95) + T(74, 118, 'Bếp', 'Kitchen', { size: 22, weight: 800, fill: ORANGE }) +
    '<rect x="144" y="20" width="112" height="130" rx="12" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="2.5"/>' +
    A.pillow(200, 70, 0.88) + T(200, 118, 'Ngủ', 'Sleep', { size: 22, weight: 800, fill: '#7c3aed' }) +
    '<rect x="270" y="20" width="112" height="130" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
    A.notebook(326, 68, 0.82) + T(326, 118, 'Học', 'Study', { size: 22, weight: 800, fill: GREEN }), 176);

  var chainTidy = card(
    toyBoxArt(126, 98, 1.25) +
    arrow(188, 92, 246, 92, GREEN, 5) +
    A.person(304, 108, 0.95, { shirt: '#3b82f6' }) +
    T(200, 180, 'Cất về chỗ cũ', 'Put back in place', { size: 26, weight: 800, fill: INK }), 222);

  var chainSafe = card(
    A.hotPot(94, 92, 1.05) +
    A.knife(200, 96, 1.1) +
    A.socket(308, 92, 1.05) +
    T(200, 178, 'Gọi người lớn', 'Call a grown-up', { size: 26, weight: 800, fill: RED }), 222);

  // Check 2 (w-socket): a ball stops right under a wall socket + '?'
  var figCheckSocket = card(
    '<rect x="30" y="22" width="230" height="132" rx="6" fill="#fef9c3" stroke="#cbd5e1" stroke-width="2.5"/>' +
    '<rect x="16" y="154" width="368" height="26" rx="6" fill="#e2e8f0"/>' +
    A.socket(146, 80, 1.15) + ballArt(146, 136, 18) +
    T(322, 110, '?', '?', { size: 54, weight: 800, fill: BLUE }), 204);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = b(14, 14) + A.person(76, 72, 0.72, { shirt: '#2563eb' }) + A.person(132, 82, 0.6, { shirt: '#f59e0b' }) +
      T(104, 148, 'Giúp nhau', 'Help out', { size: 22, weight: 800, fill: INK });
    s += b(206, 14) + A.bowl(262, 72, 0.75) + A.pillow(332, 72, 0.65) +
      T(296, 148, 'Đúng phòng', 'Right room', { size: 22, weight: 800, fill: INK });
    s += b(14, 204) + toyBoxArt(104, 266, 0.95) +
      T(104, 340, 'Cất gọn gàng', 'Keep tidy', { size: 22, weight: 800, fill: INK });
    s += b(206, 204) + A.hotPot(262, 268, 0.75) + A.socket(332, 268, 0.75) +
      T(296, 340, 'Gọi người lớn', 'Call grown-up', { size: 22, weight: 800, fill: RED });
    return card(s, 396);
  })();

  var kpHelp = card(A.person(96, 98, 0.9, { shirt: '#2563eb' }) + A.person(168, 108, 0.74, { shirt: '#f59e0b' }) + T(304, 96, 'Cả nhà', 'Everyone', { size: 26, weight: 800, fill: BLUE }) + T(304, 150, 'giúp nhau', 'helps out', { size: 26, weight: 800, fill: INK }), 194);
  var kpRoom = card(A.bowl(80, 92, 0.9) + A.notebook(162, 92, 0.85) + T(304, 96, 'Đồ dùng', 'Each item', { size: 26, weight: 800, fill: ORANGE }) + T(304, 150, 'đúng chỗ', 'has a spot', { size: 26, weight: 800, fill: INK }), 194);
  var kpTidy = card(toyBoxArt(112, 102, 1.15) + T(296, 96, 'Cất gọn', 'Tidy up', { size: 26, weight: 800, fill: GREEN }) + T(296, 150, 'dễ tìm', 'easy to find', { size: 26, weight: 800, fill: INK }), 194);
  var kpSafe = card(A.hotPot(84, 102, 0.92) + A.socket(164, 100, 0.92) + T(304, 96, 'Đồ nóng, điện', 'Hot, electric', { size: 24, weight: 800, fill: RED }) + T(304, 150, 'gọi người lớn', 'call grown-up', { size: 24, weight: 800, fill: INK }), 194);

  // Practice 1 (explain): wet face towel + '?'
  var figP1 = card(
    A.towel(136, 82, 1.7) + dropsArt(136, 130) +
    T(294, 114, '?', '?', { size: 54, weight: 800, fill: BLUE }), 204);

  // Practice 2 (find-error): pot just off stove, still steaming
  var figP2 = card(
    '<rect x="52" y="128" width="160" height="44" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/>' +
    A.hotPot(132, 98, 1.3) +
    '<rect x="234" y="42" width="144" height="122" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="2.5"/>' +
    T(306, 78, 'Vừa tắt bếp', 'Stove off', { size: 22, weight: 700, fill: GREY }) +
    T(306, 144, '?', '?', { size: 38, weight: 800, fill: BLUE }), 204);

  // Practice 3 (what-if): toy blocks lying in the doorway path
  var figP3 = card(
    '<rect x="16" y="138" width="368" height="44" rx="8" fill="#e2e8f0"/>' +
    '<rect x="34" y="26" width="84" height="112" rx="4" fill="#fef3c7" stroke="#92400e" stroke-width="4"/><circle cx="106" cy="86" r="4" fill="#92400e"/>' +
    blocksArt(196, 146, 1.3) +
    T(320, 100, '?', '?', { size: 54, weight: 800, fill: BLUE }), 204);

  // Practice 4 (connect): dad preparing dinner, basket of greens + knife on counter
  var figP4 = card(
    A.person(86, 108, 1.0, { shirt: '#2563eb' }) +
    tableScene(146, 122, 224, 52) +
    greensArt(206, 102, 0.95) +
    A.knife(314, 108, 1.05) +
    T(258, 48, '?', '?', { size: 42, weight: 800, fill: BLUE }), 200);

  // Apply 1 (real-world): one shared table, bowl still on it
  var figA1 = card(
    tableScene(64, 118, 272, 56) +
    A.bowl(150, 98, 0.95) + '<circle cx="226" cy="112" r="3.5" fill="#92400e"/><circle cx="250" cy="110" r="3.5" fill="#92400e"/>' +
    T(200, 46, '?', '?', { size: 42, weight: 800, fill: BLUE }), 200);

  // Apply 2 (real-world): broken glass shards on floor, child standing back
  var figA2 = card(
    '<rect x="16" y="138" width="368" height="44" rx="8" fill="#e2e8f0"/>' +
    A.person(96, 110, 0.96, { shirt: '#f59e0b' }) +
    shardsArt(246, 146) +
    T(334, 86, '?', '?', { size: 48, weight: 800, fill: BLUE }), 202);

  /* ---------- Option Pictures (160 x 120) ---------- */
  var optWipe = pic(tableScene(24, 72, 112, 30) + clothArt(80, 56, 0.95));
  var optHotPan = pic(A.hotPot(80, 68, 1.15));
  var optOnePerson = pic(A.person(80, 62, 0.95, { shirt: '#16a34a', bun: true, hair: '#64748b' }));
  var optBothHelp = pic(A.person(52, 62, 0.86, { shirt: '#16a34a', bun: true, hair: '#64748b' }) + A.person(110, 70, 0.72, { shirt: '#f59e0b' }));
  var optStayAway = pic(A.person(54, 62, 0.92, { shirt: '#2563eb' }) + A.person(110, 70, 0.74, { shirt: '#f59e0b' }));
  var optTouchSocket = pic(A.socket(104, 40, 0.72) + ballArt(104, 88, 13) + A.person(54, 68, 0.78, { shirt: '#f59e0b' }));
  var optCupboard = pic('<rect x="34" y="16" width="92" height="88" rx="6" fill="#fde68a" stroke="#92400e" stroke-width="3"/><line x1="34" y1="60" x2="126" y2="60" stroke="#92400e" stroke-width="3"/><circle cx="116" cy="52" r="3" fill="#92400e"/>' + A.towel(76, 82, 0.8));
  var optTowelRail = pic('<line x1="30" y1="34" x2="130" y2="34" stroke="#64748b" stroke-width="5" stroke-linecap="round"/><line x1="36" y1="34" x2="36" y2="104" stroke="#64748b" stroke-width="4"/><line x1="124" y1="34" x2="124" y2="104" stroke="#64748b" stroke-width="4"/>' + A.towel(80, 50, 1.05));
  var optHot = pic(A.hotPot(80, 70, 1.1));
  var optCool = pic('<rect x="52" y="50" width="56" height="32" rx="6" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/><path d="M48,50 H112" stroke="#334155" stroke-width="4" stroke-linecap="round"/><rect x="72" y="42" width="16" height="8" rx="3" fill="#475569"/>');
  var optClearFloor = pic('<rect x="16" y="98" width="128" height="8" rx="3" fill="#cbd5e1"/>' + A.person(80, 58, 0.92, { shirt: '#16a34a' }));
  var optTrip = pic('<rect x="16" y="98" width="128" height="8" rx="3" fill="#cbd5e1"/>' + A.person(54, 58, 0.92, { shirt: '#16a34a' }) + blocksArt(112, 88, 0.8));
  var optGreens = pic(greensArt(80, 62, 1.15));
  var optKnife = pic(A.knife(80, 62, 1.35));
  var optMessyTable = pic(tableScene(20, 76, 120, 26) + A.notebook(58, 56, 0.62) + A.bowl(104, 64, 0.68));
  var optCleanTable = pic(tableScene(20, 76, 120, 26) + clothArt(80, 58, 0.72));
  var optCallAdult = pic(A.person(56, 62, 0.92, { shirt: '#2563eb' }) + A.person(110, 70, 0.74, { shirt: '#f59e0b' }));
  var optPickShards = pic(shardsArt(80, 68) + arrow(80, 22, 80, 50, GREY, 4));

  var lesson = {
    id: 's1-family-home',
    version: 1,
    minutes: 15,
    summary: q('Người trong nhà quan tâm, giúp nhau, giữ nhà gọn và tránh đồ nguy hiểm.', 'Family members help one another, keep home tidy and stay safe.'),
    terms: [
      { vi: 'gia đình', en: 'family', note: q('Những người thân yêu thương, chăm sóc và giúp đỡ nhau.', 'People who love, care for and help one another.') },
      { vi: 'việc vừa sức', en: 'child-friendly chore', note: q('Việc nhẹ mà bé lớp 1 làm an toàn như gấp khăn, xếp dép.', 'A light, safe job a child can do, like folding a towel.') },
      { vi: 'an toàn trong nhà', en: 'safety at home', note: q('Không chạm vào đồ nóng, đồ sắc hay ổ điện; luôn gọi người lớn.', 'Do not touch hot or sharp things or sockets; call a grown-up.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Gia đình và ngôi nhà của em lớp 1', 'My family and home Grade 1 (Vietnamese)'), url: searchUrl('tự nhiên xã hội lớp 1 gia đình và ngôi nhà của em') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Giúp việc nhà và an toàn ở nhà (tiếng Anh)', 'Helping at home and home safety for kids'), url: searchUrl('home safety and helping family for kids grade 1') }
    ],
    steps: {
      hook: {
        scenario: q('Sau bữa cơm, bàn có vụn cơm và bếp có nồi nóng.', 'After dinner, there are crumbs on the table and a hot pot on the stove.'),
        figure: { svg: figHook, alt: q('Bàn ăn có vụn cơm bên trái, bếp có nồi nóng bốc hơi bên phải.', 'Dining table with crumbs on the left; steaming hot pot on the stove on the right.') },
        prompt: q('Con nên giúp việc nào vừa sức và an toàn?', 'Which safe job can you help with?'),
        options: [
          { text: q('Lau mặt bàn ăn', 'Wipe the table'), svg: optWipe, alt: q('Chiếc khăn lau sạch mặt bàn ăn.', 'A cloth wiping the dining table.') },
          { text: q('Bưng nồi nóng', 'Move a hot pot'), svg: optHotPan, alt: q('Chiếc nồi đang nóng bốc hơi.', 'A steaming hot pot.') }
        ],
        answer: 0,
        reveal: q('Lau mặt bàn là việc vừa sức. Nồi nóng rất dễ gây bỏng nên để người lớn làm.', 'Wiping the table is safe for you. Hot pots can burn, so let a grown-up move them.')
      },
      explore: {
        intro: q('Con tập cất đồ đúng chỗ và tránh đồ sắc trong nhà nhé.', 'Practise putting items in the right place and staying safe with sharp things.'),
        widget: 's1-family-home/tidy',
        tasks: [
          { id: 'tidy-two', text: q('Cất đúng chỗ 2 đồ dùng an toàn trên khay.', 'Put 2 safe items into their right places.'), auto: true },
          { id: 'call-adult', text: q('Chọn Con dao rồi bấm Gọi người lớn.', 'Pick the Knife, then tap Call grown-up.'), auto: true },
          { id: 'predict-find', text: q('Mục Đoán trước: đoán rồi bấm Xem thử.', 'Predict tab: make a guess, then tap Show.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cả nhà quan tâm, giúp nhau', 'Everyone in the family helps'), items: [
            { text: q('Người trong nhà quan tâm, giúp nhau.', 'People in a family care for and help one another.'), svg: chainCare, alt: q('Ba người thân trong gia đình đứng cạnh nhau vui vẻ.', 'Three family members standing happily together.') },
            { text: q('Bé giúp việc nhẹ: gấp khăn, xếp dép.', 'Children do light jobs: folding towels, lining up slippers.'), svg: chainChore, alt: q('Khăn mặt, đôi dép và hộp đồ chơi.', 'A face towel, slippers and a toy box.') }
          ] },
          { type: 'check', question: {
            id: 'w-help', type: 'mcq',
            prompt: q('Nhà Bin có hai bà cháu. Ai làm việc nhà?', 'Bin and Grandma live together. Who does the chores?'),
            figure: { svg: figCheckHelp, alt: q('Bà và Bin ở nhà bên cạnh khăn gấp và dấu hỏi.', 'Grandma and Bin at home beside a folded towel and a question mark.') },
            options: [
              { text: q('Chỉ một mình bà', 'Grandma alone'), svg: optOnePerson, alt: q('Chỉ có một mình bà làm việc.', 'Grandma working all alone.'), feedback: q('Bin đã học lớp 1 rồi, có thể làm những việc nhẹ cùng bà không?', 'Bin is in Year 1 now. Can Bin do light jobs with Grandma too?') },
              { text: q('Cả hai cùng làm', 'Both of them'), svg: optBothHelp, alt: q('Bà và Bin cùng làm việc nhà.', 'Grandma and Bin helping together.'), correct: true, feedback: q('Đúng rồi. Người lớn làm việc nặng, còn bé làm việc vừa sức để cùng giúp nhau.', 'Right. Grown-ups do heavy jobs while children help with light, safe chores.') }
            ],
            explain: q('Gia đình ít hay đông người đều cùng chia sẻ việc nhà theo sức mình.', 'In any family, large or small, everyone helps according to what they can do.')
          } },
          { type: 'callout', kind: 'myth', text: q('Có bạn nghĩ ổ điện không cắm dây thì chạm được. Trong ổ vẫn có điện, con đừng chạm.', 'Some think an empty socket is safe to touch. There is still electricity inside, so never touch it.') },
          { type: 'chain', title: q('Nhà gọn gàng và an toàn', 'A tidy and safe home'), items: [
            { text: q('Mỗi nơi thường có việc và đồ hợp.', 'Each area usually has its own job.'), svg: chainRooms, alt: q('Ba ô: bếp có bát, chỗ ngủ có gối, góc học có vở.', 'Three areas: kitchen with bowl, sleep area with pillow, study corner with notebook.') },
            { text: q('Dùng xong cất về chỗ cũ dễ tìm.', 'Put things back so they are easy to find.'), svg: chainTidy, alt: q('Hộp đồ chơi xếp gọn gàng giúp bé dễ tìm lần sau.', 'A neat toy box makes toys easy to find next time.') },
            { text: q('Đồ nóng, sắc, ổ điện: tránh xa.', 'Hot, sharp or electric: keep away.'), svg: chainSafe, alt: q('Nồi nóng, con dao và ổ điện cần tránh xa, gọi người lớn.', 'Hot pot, knife and electrical socket: call a grown-up.') }
          ] },
          { type: 'check', question: {
            id: 'w-socket', type: 'mcq',
            prompt: q('Quả bóng lăn tới sát ổ điện. Con làm gì?', 'A ball rolls right up to a socket. What do you do?'),
            figure: { svg: figCheckSocket, alt: q('Quả bóng nằm dưới đất, ngay dưới ổ điện trên tường, và dấu hỏi.', 'A ball on the floor right under a wall socket, and a question mark.') },
            options: [
              { text: q('Nhờ người lớn lấy', 'Ask a grown-up'), svg: optStayAway, alt: q('Người lớn và bạn nhỏ đứng cạnh nhau.', 'A grown-up and a child side by side.'), correct: true, feedback: q('Đúng rồi. Trong ổ vẫn có điện, con đứng xa và nhờ người lớn lấy bóng.', 'Right. There is electricity in the socket, so stand back and ask a grown-up.') },
              { text: q('Tự với tay lấy', 'Reach for it'), svg: optTouchSocket, alt: q('Bạn nhỏ đứng sát ổ điện và quả bóng.', 'A child right next to the socket and the ball.'), feedback: q('Tay con sẽ ở rất gần ổ điện. Ai có thể giúp con?', 'Your hand would be very close to the socket. Who can help you?') }
            ],
            explain: q('Đồ rơi gần ổ điện thì con để yên đó và nhờ người lớn.', 'If something lands near a socket, leave it there and ask a grown-up.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: cả nhà giúp nhau, đồ dùng đúng phòng, cất đồ gọn gàng, gặp đồ nóng điện gọi người lớn.', 'Four boxes: help one another, right room, keep tidy, call a grown-up for hot or electric items.') },
        keyPoints: [
          { text: q('Cả nhà cùng giúp nhau.', 'Everyone helps at home.'), svg: kpHelp, alt: q('Người lớn và bé cùng giúp nhau.', 'Grown-up and child helping together.') },
          { text: q('Đồ dùng để đúng chỗ.', 'Items belong in their place.'), svg: kpRoom, alt: q('Bát ở bếp, vở ở góc học.', 'Bowl in kitchen, notebook at study corner.') },
          { text: q('Cất gọn để dễ tìm.', 'Tidy up to find easily.'), svg: kpTidy, alt: q('Hộp đồ chơi gọn gàng.', 'A neat toy box.') },
          { text: q('Tránh đồ nóng, sắc, điện.', 'Avoid hot, sharp, electric.'), svg: kpSafe, alt: q('Nồi nóng và ổ điện cần gọi người lớn.', 'Hot pot and socket: call a grown-up.') }
        ],
        links: [
          { lesson: 's1-senses', note: q('Nhìn kĩ đồ vật quanh nhà và không chạm thử vào đồ nóng hay sắc.', 'Look carefully at things at home and never test hot or sharp objects by touch.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-room', type: 'mcq', kind: 'explain',
            prompt: q('Khăn mặt còn ướt. Con để khăn ở đâu?', 'Your face towel is still wet. Where does it go?'),
            figure: { svg: figP1, alt: q('Chiếc khăn mặt còn nhỏ nước và dấu hỏi.', 'A dripping face towel and a question mark.') },
            options: [
              { text: q('Gấp vào tủ', 'In the cupboard'), svg: optCupboard, alt: q('Chiếc khăn nằm trong tủ.', 'The towel inside a cupboard.'), feedback: q('Trong tủ kín, khăn ướt có mau khô không?', 'Will a wet towel dry quickly in a closed cupboard?') },
              { text: q('Treo lên giá', 'On the rail'), svg: optTowelRail, alt: q('Chiếc khăn treo trên giá.', 'The towel hanging on a rail.'), correct: true, feedback: q('Đúng rồi. Treo chỗ thoáng thì khăn mau khô, sạch sẽ.', 'Right. Hanging in fresh air, the towel dries quickly and stays clean.') }
            ],
            explain: q('Mỗi đồ dùng có chỗ hợp với nó: khăn ướt cần treo chỗ thoáng.', 'Each thing has a place that suits it: a wet towel needs to hang in fresh air.') },
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bếp vừa tắt. Na nói nồi canh nguội rồi. Đúng không?', 'The stove was just turned off. Na says the pot is cool now. Is that right?'),
            figure: { svg: figP2, alt: q('Nồi canh trên bếp vừa tắt vẫn có hơi nóng bay lên và khung chữ Vừa tắt bếp.', 'Soup pot on a switched-off stove still steaming beside a label Stove off.') },
            options: [
              { text: q('Không, còn nóng', 'No, still hot'), svg: optHot, alt: q('Nồi vẫn có làn hơi nóng bay lên.', 'Pot with heat lines still rising.'), correct: true, feedback: q('Đúng rồi. Nồi vừa tắt bếp vẫn còn rất nóng, con không chạm tay vào.', 'Right. A pot just off the heat stays hot for a while, so do not touch it.') },
              { text: q('Đúng, nguội rồi', 'Yes, it is cool'), svg: optCool, alt: q('Nồi không có hơi nóng.', 'Pot with no steam lines.'), feedback: q('Con nhìn những làn hơi phía trên nắp nồi xem nồi đã nguội chưa nhé.', 'Look at the steam rising above the lid. Is the pot cool yet?') }
            ],
            explain: q('Nồi vừa tắt bếp vẫn giữ nhiệt rất lâu, chạm vào sẽ bị bỏng.', 'A pot stays very hot even after the stove is off, so keep hands away.') },
          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu để đồ chơi giữa lối đi, điều gì dễ xảy ra?', 'If toys are left where people walk, what can easily happen?'),
            figure: { svg: figP3, alt: q('Ba khối xếp hình nằm trên sàn, trước cửa ra vào, và dấu hỏi.', 'Three toy blocks on the floor in front of a door, and a question mark.') },
            options: [
              { text: q('Đi lại dễ hơn', 'Walking is easier'), svg: optClearFloor, alt: q('Một người đi trên sàn trống.', 'A person walking on a clear floor.'), feedback: q('Con nhìn sàn nhà trước cửa trong tranh. Chân mình sẽ gặp gì?', 'Look at the floor by the door. What would your feet meet?') },
              { text: q('Có người vấp', 'Someone trips'), svg: optTrip, alt: q('Một người đứng ngay cạnh các khối xếp hình trên sàn.', 'A person right beside toy blocks on the floor.'), correct: true, feedback: q('Đúng rồi. Đồ chơi trên lối đi làm người ta dễ vấp.', 'Right. Toys where people walk make it easy to trip.') }
            ],
            explain: q('Chơi xong cất gọn thì lối đi trống, cả nhà đi lại an toàn.', 'Tidy up after play and the way stays clear, so everyone walks safely.') },
          { id: 'p-chore', type: 'mcq', kind: 'connect',
            prompt: q('Bố đang nấu cơm tối. Con giúp bố việc nào?', 'Dad is cooking dinner. Which job can you help him with?'),
            figure: { svg: figP4, alt: q('Bố đứng cạnh bàn bếp có rổ rau xanh và con dao sắc.', 'Dad by the kitchen counter with a basket of greens and a sharp knife.') },
            options: [
              { text: q('Nhặt rau giúp bố', 'Pick the greens'), svg: optGreens, alt: q('Rổ rau xanh để nhặt lá.', 'A basket of green vegetables.'), correct: true, feedback: q('Đúng rồi. Nhặt rau là việc vừa sức và an toàn cho bé lớp 1.', 'Right. Picking leafy greens is a safe, helpful job for you.') },
              { text: q('Cầm dao thái rau', 'Chop with knife'), svg: optKnife, alt: q('Con dao bếp sắc.', 'A sharp kitchen knife.'), feedback: q('Con dao rất sắc dễ làm đứt tay. Con chọn việc nào không dùng dao nhé.', 'A kitchen knife is sharp and can cut fingers. Pick the job without a knife.') }
            ],
            explain: q('Bé giúp người lớn những việc vừa sức như nhặt rau, không tự cầm dao sắc.', 'Help grown-ups with safe jobs like picking greens, and leave sharp knives to them.') }
        ]
      },
      apply: {
        intro: q('Giữ ngôi nhà luôn gọn gàng và an toàn mỗi ngày.', 'Keep your home tidy and safe every day.'),
        questions: [
          { id: 'a-home-size', type: 'mcq', kind: 'real-world',
            prompt: q('Nhà An ăn và học chung một bàn. Ăn xong, làm gì?', 'An’s home has one table for meals and study. What should An do after eating?'),
            figure: { svg: figA1, alt: q('Một chiếc bàn còn bát ăn và vụn cơm, và dấu hỏi.', 'A table with a bowl and crumbs still on it, and a question mark.') },
            options: [
              { text: q('Đặt vở cạnh bát', 'Put books by it'), svg: optMessyTable, alt: q('Quyển vở và cái bát cùng nằm trên bàn.', 'A notebook and a bowl together on the table.'), feedback: q('Vở nằm cạnh bát ăn có dễ bị ướt, bị bẩn không?', 'Could a notebook next to a used bowl get wet or dirty?') },
              { text: q('Cất bát, lau bàn', 'Clear and wipe'), svg: optCleanTable, alt: q('Chiếc bàn trống và cái khăn lau.', 'An empty table and a cloth.'), correct: true, feedback: q('Đúng rồi. Bàn sạch rồi thì An lấy vở ra học được ngay.', 'Right. Once the table is clean, An can study there.') }
            ],
            explain: q('Nhà rộng hay nhỏ, dùng xong dọn gọn thì ai dùng tiếp cũng tiện.', 'Big home or small, clearing up makes it easy for the next person.') },
          { id: 'a-glass', type: 'mcq', kind: 'real-world',
            prompt: q('Cốc thuỷ tinh vỡ trên sàn nhà. Con làm gì ngay?', 'A glass cup breaks on the floor. What do you do first?'),
            figure: { svg: figA2, alt: q('Bạn nhỏ đứng lùi lại nhìn các mảnh thuỷ tinh vỡ trên sàn nhà.', 'A child standing back from broken glass pieces on the floor.') },
            options: [
              { text: q('Gọi người lớn', 'Call a grown-up'), svg: optCallAdult, alt: q('Bạn nhỏ đi báo cho người lớn biết.', 'A child going to tell a grown-up.'), correct: true, feedback: q('Đúng rồi. Mảnh thuỷ tinh rất sắc, con đứng tránh xa và gọi người lớn quét dọn.', 'Right. Broken glass is sharp, so stay back and ask a grown-up to sweep it up.') },
              { text: q('Tự tay nhặt mảnh', 'Pick up pieces'), svg: optPickShards, alt: q('Mũi tên đưa xuống các mảnh thuỷ tinh vỡ.', 'An arrow reaching towards broken glass.'), feedback: q('Mảnh thuỷ tinh vỡ rất sắc nhọn, nhặt bằng tay dễ bị đứt. Con nên gọi ai giúp?', 'Broken glass is very sharp and can cut hands. Who should you call?') }
            ],
            explain: q('Khi có mảnh vỡ sắc nhọn trên sàn, đứng xa và gọi người lớn xử lí.', 'When sharp glass breaks on the floor, stand clear and call a grown-up.') }
        ],
        mission: q('Tối nay con chọn một việc vừa sức như xếp dép hay gấp khăn giúp gia đình nhé.', 'Tonight, pick one safe job like lining up slippers or folding a towel to help at home.')
      },
      review: {
        cards: [
          { id: 'c-help', front: q('Trong gia đình, ai là người làm việc nhà?', 'In a family, who helps with chores?'), back: q('Cả nhà cùng chia sẻ, bé làm việc vừa sức.', 'Everyone shares; children do light, safe jobs.'), figure: { svg: kpHelp, alt: q('Cả nhà giúp nhau.', 'Everyone helps.') } },
          { id: 'c-room', front: q('Vì sao nên để đồ dùng đúng chỗ của nó?', 'Why keep each item in its own place?'), back: q('Để nhà gọn gàng và lần sau tìm thấy ngay.', 'To keep home tidy and find things quickly.'), figure: { svg: kpRoom, alt: q('Đồ dùng đúng chỗ.', 'Items in their place.') } },
          { id: 'c-socket', front: q('Ổ điện không có dây cắm có chạm được không?', 'Can you touch a socket with nothing plugged in?'), back: q('Không, trong ổ vẫn có điện nên đừng chạm.', 'No, there is still electricity inside, so stay away.'), figure: { svg: kpSafe, alt: q('Ổ điện và nồi nóng cần gọi người lớn.', 'Stay away from sockets and hot pots.') } },
          { id: 'c-pot', front: q('Nồi vừa tắt bếp có nguội ngay không?', 'Is a pot cool right after the stove turns off?'), back: q('Không, nồi vẫn còn rất nóng.', 'No, it stays very hot for a while.') },
          { id: 'c-tidy', front: q('Chơi xong đồ chơi, con nên làm gì?', 'What should you do when you finish playing?'), back: q('Cất gọn đồ chơi về đúng hộp.', 'Put the toys back neatly in their box.'), figure: { svg: kpTidy, alt: q('Cất gọn đồ chơi.', 'Tidy up toys.') } }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
