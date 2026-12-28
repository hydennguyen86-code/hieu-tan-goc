/* [Gemini] s2-home-safety · Nhà sạch và phòng tránh ngộ độc (grade 2, Tự nhiên và Xã hội).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), chủ đề "Gia đình" lớp 2.
 * Tên bài, số bài và cách diễn đạt chi tiết chưa đối chiếu với sách giáo khoa TN&XH 2 (Kết nối tri thức).
 * Phạm vi: phòng tránh ngộ độc trong nhà (thuốc, chất tẩy rửa, thuốc diệt côn trùng, thức ăn ôi thiu, nấm lạ),
 * giữ nhà sạch vừa sức; KHÔNG dạy lại cách đọc hạn dùng (đã học ở s2-shopping), KHÔNG ghi số điện thoại khẩn cấp,
 * KHÔNG dạy móc họng gây nôn hay cho uống thêm nước; không vẽ cảnh bệnh nặng hay trẻ uống chất độc; không nhãn hiệu thật.
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var A = KL.widgets['s2-home-safety/sort'].art;
  var INK = '#1e293b', BLUE = '#2563eb', GREEN = '#15803d', ORANGE = '#ea580c', PURPLE = '#7c3aed';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }

  function pill(x, y, cls) {
    var c = cls ? ' class="' + cls + '"' : '';
    return '<g' + c + ' transform="translate(' + x + ' ' + y + ')">' +
      '<rect x="-14" y="-8" width="28" height="16" rx="8" fill="#f9a8d4" stroke="#be185d" stroke-width="2"/>' +
      '<line x1="0" y1="-8" x2="0" y2="8" stroke="#be185d" stroke-width="1.6"/>' +
      '</g>';
  }

  function mushroom(x, y, s, cls) {
    var sc = s || 1;
    var c = cls ? ' class="' + cls + '"' : '';
    return '<g' + c + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-7" y="0" width="14" height="22" rx="4" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>' +
      '<path d="M-24,2 A24,20 0 0,1 24,2 Z" fill="#c084fc" stroke="#6b21a8" stroke-width="2.2"/>' +
      '<circle cx="-8" cy="-8" r="3.2" fill="#faf5ff"/><circle cx="7" cy="-10" r="2.8" fill="#faf5ff"/><circle cx="2" cy="-3" r="2.2" fill="#faf5ff"/>' +
      '</g>';
  }

  function bowl(x, y, covered) {
    var cover = covered
      ? '<path d="M-38,-2 A38,28 0 0,1 38,-2 Z" fill="none" stroke="#0284c7" stroke-width="2.6" stroke-dasharray="5 3"/><circle cx="0" cy="-31" r="4" fill="#0284c7"/>'
      : '';
    return '<g transform="translate(' + x + ' ' + y + ')">' +
      '<path d="M-30,0 Q-28,24 0,24 Q28,24 30,0 Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.4"/>' +
      '<ellipse cx="0" cy="0" rx="30" ry="7" fill="#fef08a" stroke="#0369a1" stroke-width="2"/>' +
      cover + '</g>';
  }

  function padlock(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M-9,-4 V-12 A9,9 0 0,1 9,-12 V-4" fill="none" stroke="#b45309" stroke-width="3.2"/>' +
      '<rect x="-13" y="-4" width="26" height="22" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>' +
      '<circle cx="0" cy="6" r="3" fill="#78350f"/></g>';
  }

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: Medicine box on table with 3 pink pills looking like sweets (neutral colours)
  var figHook = card(
    '<rect x="24" y="136" width="352" height="16" rx="5" fill="#cbd5e1"/>' +
    A.itemArt('medicine', 132, 114, 1.35, { cls: false }) +
    pill(224, 126, 'obj-pill') + pill(264, 126, 'obj-pill') + pill(304, 126, 'obj-pill') +
    T(200, 44, 'Hộp thuốc viên màu hồng', 'Pink tablets on the table', { size: 22, weight: 800, fill: INK }), 176);

  // Why Chain 1: Separate locked cabinet vs food; keep original label
  var chainSeparate = card(
    '<rect x="16" y="18" width="176" height="148" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="2.2"/>' +
    T(104, 42, 'Tủ cao có khoá', 'Locked cabinet', { size: 22, weight: 800, fill: '#9a3412' }) +
    A.itemArt('medicine', 64, 114, 0.95) + A.itemArt('cleaner', 136, 114, 0.95) +
    '<rect x="208" y="18" width="176" height="148" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2.2"/>' +
    T(296, 42, 'Chỗ để đồ ăn', 'Food shelf', { size: 22, weight: 800, fill: '#166534' }) +
    A.itemArt('rice', 260, 114, 0.95) + A.itemArt('apple', 332, 114, 0.95), 184);

  var chainAdult = card(
    A.personArt(110, 114, 1.05, { shirt: '#0d9488', longHair: true }) +
    A.personArt(192, 126, 0.82, { shirt: '#2563eb' }) +
    A.itemArt('medicine', 302, 118, 1.25, { cls: false }) +
    T(200, 38, 'Không rõ thì hỏi người lớn', 'Unsure? Ask a grown-up', { size: 22, weight: 800, fill: BLUE }), 180);

  // Check 1 (w-medicine): Older brother's cough medicine bottle on shelf (neutral)
  var figCheckMed = card(
    '<rect x="34" y="138" width="332" height="14" rx="5" fill="#cbd5e1"/>' +
    A.itemArt('medicine', 200, 108, 1.45, { cls: false }) +
    T(200, 40, 'Hộp thuốc ho của anh trai', 'Older brother\'s cough medicine', { size: 22, weight: 800, fill: INK }), 176);

  // Why Chain 2: Clean kitchen & bathroom reduce germs; Mom and Dad share chores
  var chainClean = card(
    '<rect x="20" y="148" width="360" height="14" rx="5" fill="#cbd5e1"/>' +
    bowl(106, 124, true) +
    '<rect x="214" y="96" width="52" height="52" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>' +
    '<circle cx="240" cy="116" r="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>' +
    '<rect x="292" y="90" width="54" height="58" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="2.2"/>' +
    '<line x1="292" y1="104" x2="346" y2="104" stroke="#15803d" stroke-width="2.4"/>' +
    T(200, 42, 'Đậy đồ ăn, rửa tay, bỏ rác', 'Cover food, wash hands, bin', { size: 22, weight: 800, fill: GREEN }), 184);

  var chainShare = card(
    '<rect x="20" y="160" width="360" height="14" rx="5" fill="#cbd5e1"/>' +
    A.personArt(96, 124, 1.0, { cls: 'obj-person', shirt: '#0d9488', longHair: true }) +
    A.personArt(196, 124, 1.0, { cls: 'obj-person', shirt: '#2563eb' }) +
    A.personArt(296, 134, 0.82, { cls: 'obj-person', shirt: '#ea580c' }) +
    T(200, 38, 'Cả nhà cùng giữ sạch', 'Everyone keeps it clean', { size: 22, weight: 800, fill: INK }), 192);

  // Check 2 (w-clean): Living room / dining table waiting to be cleaned (neutral)
  var figCheckClean = card(
    '<rect x="44" y="114" width="312" height="16" rx="5" fill="#cbd5e1"/>' +
    '<rect x="64" y="130" width="12" height="44" rx="3" fill="#94a3b8"/>' +
    '<rect x="324" y="130" width="12" height="44" rx="3" fill="#94a3b8"/>' +
    A.personArt(200, 122, 0.88, { shirt: '#2563eb' }) +
    T(200, 40, 'Việc dọn nhà vừa sức lớp 2', 'Safe Grade 2 home chore', { size: 22, weight: 800, fill: INK }), 190);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="184" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.4"/>'; };
    var s = b(14, 14) + A.itemArt('cleaner', 76, 86, 0.95, { cls: false }) + padlock(134, 92, 0.95) + T(104, 148, 'Tủ cao có khoá', 'Locked high up', { size: 22, weight: 800, fill: ORANGE });
    s += b(206, 14) + A.itemArt('medicine', 268, 86, 0.95, { cls: false }) + A.personArt(336, 90, 0.72, { shirt: '#0d9488', longHair: true }) + T(296, 148, 'Hỏi người lớn', 'Ask grown-ups', { size: 22, weight: 800, fill: BLUE });
    s += b(14, 210) + bowl(104, 282, true) + T(104, 344, 'Đậy đồ ăn sạch', 'Cover food', { size: 22, weight: 800, fill: GREEN });
    s += b(206, 210) + A.personArt(266, 284, 0.78, { shirt: '#2563eb' }) + A.personArt(328, 294, 0.62, { shirt: '#ea580c' }) + T(296, 344, 'Lo thì gọi ngay', 'Worried? Call', { size: 22, weight: 800, fill: PURPLE });
    return card(s, 412);
  })();

  var kpLock = card(A.itemArt('cleaner', 64, 96, 1.1, { cls: false }) + padlock(132, 102, 1.05) + T(286, 82, 'Thuốc, chất tẩy', 'Keep cleaners', { size: 24, weight: 800, fill: ORANGE }) + T(286, 138, 'cất cao có khoá', 'locked high up', { size: 24, weight: 800, fill: INK }), 196);
  var kpAsk = card(A.personArt(70, 96, 0.9, { shirt: '#0d9488', longHair: true }) + A.personArt(136, 108, 0.72, { shirt: '#2563eb' }) + T(286, 82, 'Không rõ là gì,', 'If unsure,', { size: 24, weight: 800, fill: BLUE }) + T(286, 138, 'không nếm thử', 'never taste it', { size: 24, weight: 800, fill: INK }), 196);
  var kpCall = card(A.itemArt('medicine', 96, 98, 1.25, { cls: false }) + T(286, 82, 'Nuốt phải đồ lạ:', 'Swallowed it?', { size: 24, weight: 800, fill: PURPLE }) + T(286, 138, 'gọi người lớn', 'call an adult', { size: 24, weight: 800, fill: INK }), 196);
  var kpClean = card(bowl(96, 104, true) + T(286, 82, 'Đậy kín đồ ăn:', 'Cover the food:', { size: 24, weight: 800, fill: GREEN }) + T(286, 138, 'ít mầm bệnh hơn', 'fewer germs', { size: 24, weight: 800, fill: INK }), 196);

  // Practice 1 (find-error): Bowl of soup left uncovered on table overnight (neutral)
  var figP1 = card(
    '<rect x="34" y="138" width="332" height="14" rx="5" fill="#cbd5e1"/>' +
    bowl(200, 114, false) +
    T(200, 42, 'Bát canh để cả ngày trên bàn', 'Soup left out all day', { size: 22, weight: 800, fill: INK }), 176);

  // Practice 2 (what-if): 3 wild mushrooms growing in garden corner (countable obj-mushroom)
  var figP2 = card(
    '<rect x="16" y="142" width="368" height="30" rx="6" fill="#dcfce7"/>' +
    mushroom(114, 126, 1.0, 'obj-mushroom') +
    mushroom(200, 118, 1.2, 'obj-mushroom') +
    mushroom(286, 128, 0.95, 'obj-mushroom') +
    T(200, 42, 'Nấm lạ mọc ở góc vườn', 'Wild mushrooms in the garden', { size: 22, weight: 800, fill: INK }), 186);

  // Practice 3 (connect): Floor cleaner bottle with clear original label (neutral)
  var figP3 = card(
    '<rect x="34" y="144" width="332" height="14" rx="5" fill="#cbd5e1"/>' +
    A.itemArt('cleaner', 200, 114, 1.45, { cls: false }) +
    T(200, 40, 'Chai nước lau nhà có nhãn gốc', 'Cleaner in original bottle', { size: 22, weight: 800, fill: INK }), 176);

  // Practice 4 (connect): Tidy living room table with dust specks on top (neutral)
  var figP4 = card(
    '<rect x="44" y="114" width="312" height="16" rx="5" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' +
    '<rect x="64" y="130" width="12" height="44" rx="3" fill="#94a3b8"/>' +
    '<rect x="324" y="130" width="12" height="44" rx="3" fill="#94a3b8"/>' +
    '<circle cx="120" cy="108" r="3" fill="#64748b"/><circle cx="156" cy="106" r="2.5" fill="#64748b"/>' +
    '<circle cx="212" cy="109" r="3" fill="#64748b"/><circle cx="268" cy="107" r="2.5" fill="#64748b"/>' +
    '<circle cx="294" cy="109" r="2.5" fill="#64748b"/>' +
    T(200, 42, 'Đồ xếp gọn nhưng mặt bàn có bụi', 'Tidy room, dusty table top', { size: 22, weight: 800, fill: INK }), 190);

  // Apply 1 (real-world): Empty medicine box on floor, older sibling calling parent (NO sick child, NO drinking)
  var figA1 = card(
    '<rect x="20" y="152" width="360" height="16" rx="5" fill="#e2e8f0"/>' +
    A.itemArt('medicine', 124, 134, 1.15, { cls: false }) +
    A.personArt(256, 122, 0.95, { shirt: '#2563eb' }) +
    T(200, 40, 'Thấy vỏ hộp lạ cạnh em nhỏ', 'Unfamiliar box beside little sibling', { size: 22, weight: 800, fill: INK }), 184);

  // Apply 2 (real-world): Mum and Dad finished cooking in kitchen, food on table (countable obj-person)
  var figA2 = card(
    '<rect x="20" y="152" width="360" height="16" rx="5" fill="#cbd5e1"/>' +
    A.personArt(86, 118, 0.95, { cls: 'obj-person', shirt: '#0d9488', longHair: true }) +
    A.personArt(162, 118, 0.95, { cls: 'obj-person', shirt: '#2563eb' }) +
    bowl(282, 128, false) +
    T(200, 40, 'Bố và mẹ vừa nấu cơm xong', 'Mum and Dad just finished cooking', { size: 22, weight: 800, fill: INK }), 184);

  /* ---------- Option Pictures (160 x 120, matching captions, neutral style) ---------- */
  var optTaste = pic(pill(80, 62));
  var optAskAdult = pic(A.personArt(56, 62, 0.8, { shirt: '#0d9488', longHair: true }) + A.personArt(108, 72, 0.64, { shirt: '#2563eb' }));
  var optSweetBox = pic('<rect x="36" y="34" width="88" height="54" rx="10" fill="#fce7f3" stroke="#be185d" stroke-width="2.4"/>' + pill(80, 62));

  var optAdultMed = pic(A.personArt(52, 62, 0.78, { shirt: '#0d9488', longHair: true }) + A.itemArt('medicine', 108, 66, 0.95, { cls: false }));
  var optHalfMed = pic(A.itemArt('medicine', 56, 64, 0.85, { cls: false }) + T(112, 72, '1/2', '1/2', { size: 28, weight: 800, fill: INK }));
  var optSameMed = pic(A.itemArt('medicine', 80, 64, 1.15, { cls: false }));

  var optMixClean = pic(A.itemArt('cleaner', 54, 66, 0.85, { cls: false }) + A.itemArt('cleaner', 108, 66, 0.85, { cls: false }));
  var optBugSpray = pic(A.itemArt('spray', 80, 66, 1.15, { cls: false }));
  var optWipeBin = pic('<rect x="26" y="72" width="54" height="12" rx="4" fill="#cbd5e1"/><rect x="38" y="54" width="30" height="16" rx="5" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/><rect x="96" y="40" width="38" height="46" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="2.2"/><line x1="96" y1="52" x2="134" y2="52" stroke="#15803d" stroke-width="2"/>');

  var optNoLid = pic(bowl(80, 62, false));
  var optNoSmell = pic(bowl(64, 64, false) + '<path d="M108,52 Q114,44 108,36" fill="none" stroke="#64748b" stroke-width="2.6" stroke-linecap="round"/><path d="M120,56 Q126,48 120,40" fill="none" stroke="#64748b" stroke-width="2.6" stroke-linecap="round"/>');
  var optHeatUp = pic(bowl(80, 56, false) + '<path d="M62,92 Q70,84 78,92 Q86,84 94,92" fill="none" stroke="#ea580c" stroke-width="3" stroke-linecap="round"/>');

  var optTellMush = pic(A.personArt(54, 62, 0.78, { shirt: '#2563eb' }) + mushroom(110, 62, 0.8));
  var optTasteMush = pic(mushroom(80, 58, 1.05));
  var optCookMush = pic('<rect x="42" y="52" width="76" height="36" rx="8" fill="#cbd5e1" stroke="#475569" stroke-width="2.2"/>' + mushroom(80, 44, 0.65));

  var optNeatShelf = pic('<line x1="24" y1="88" x2="136" y2="88" stroke="#64748b" stroke-width="4"/>' + A.itemArt('cleaner', 58, 62, 0.75, { cls: false }) + A.itemArt('cleaner', 102, 62, 0.75, { cls: false }));
  var optScent = pic(A.itemArt('cleaner', 66, 66, 0.95, { cls: false }) + '<path d="M106,50 Q114,42 106,34" fill="none" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round"/>');
  var optLabel = pic(A.itemArt('cleaner', 80, 66, 1.1, { cls: false }) + '<rect x="64" y="58" width="32" height="18" rx="3" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/>');

  var optTidyRoom = pic('<rect x="34" y="40" width="92" height="48" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="2.2"/><rect x="48" y="54" width="24" height="22" rx="4" fill="#bfdbfe"/><rect x="84" y="54" width="28" height="22" rx="4" fill="#fed7aa"/>');
  var optDustTable = pic('<rect x="28" y="64" width="104" height="14" rx="4" fill="#cbd5e1"/><circle cx="54" cy="56" r="4" fill="#64748b"/><circle cx="80" cy="54" r="3.5" fill="#64748b"/><circle cx="106" cy="56" r="4" fill="#64748b"/>');
  var optBroom = pic('<line x1="56" y1="26" x2="94" y2="76" stroke="#92400e" stroke-width="4" stroke-linecap="round"/><polygon points="84,72 110,72 116,96 78,96" fill="#fde68a" stroke="#b45309" stroke-width="2"/>');

  var optCallBox = pic(A.personArt(54, 62, 0.78, { shirt: '#0d9488', longHair: true }) + A.itemArt('medicine', 110, 66, 0.95, { cls: false }));
  var optWaterGlass = pic('<polygon points="56,34 104,34 96,92 64,92" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.4"/><line x1="60" y1="54" x2="100" y2="54" stroke="#0284c7" stroke-width="2"/>');
  var optSelfAct = pic(A.personArt(80, 64, 0.85, { shirt: '#2563eb' }));

  var optBleach = pic(A.itemArt('cleaner', 80, 66, 1.1, { cls: false }));
  var optOpenFood = pic(bowl(80, 64, false));
  var optCoverFood = pic(bowl(80, 66, true));

  var lesson = {
    id: 's2-home-safety',
    version: 1,
    minutes: 15,
    summary: q('Cất thuốc và chất tẩy rửa trên cao có khoá, tách khỏi đồ ăn; không nếm thứ lạ, gọi người lớn ngay khi nghi ngộ độc và giữ nhà sạch.', 'Keep medicines and cleaners locked high away from food; never taste unknown things, call an adult if someone may have swallowed something harmful, and keep home clean.'),
    terms: [
      { vi: 'ngộ độc', en: 'poisoning', note: q('Bị đau bụng hoặc nguy hiểm do ăn, uống nhầm thứ có hại.', 'Becoming ill from eating or drinking something harmful.') },
      { vi: 'nhãn gốc', en: 'original label', note: q('Vỏ chai, vỏ hộp ban đầu ghi rõ tên thứ đựng bên trong.', 'The original bottle or box showing what is really inside.') },
      { vi: 'mầm bệnh', en: 'germs', note: q('Những thứ rất nhỏ, mắt không thấy, hay có ở chỗ bẩn và đồ ăn ôi.', 'Tiny things you cannot see, found in dirty places and spoiled food.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Phòng tránh ngộ độc khi ở nhà TNXH lớp 2', 'Preventing poisoning at home Grade 2 (Vietnamese)'), url: searchUrl('tự nhiên và xã hội lớp 2 phòng tránh ngộ độc khi ở nhà') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('An toàn trong nhà cho trẻ em (tiếng Anh)', 'Poison safety at home for kids grade 2'), url: searchUrl('home poison safety medicine cleaners for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Trên bàn có hộp viên thuốc màu hồng, thơm ngọt giống kẹo.', 'On the table is a box of sweet pink pills that look like sweets.'),
        figure: { svg: figHook, alt: q('Hộp thuốc và ba viên thuốc màu hồng đặt trên bàn.', 'A medicine box and three pink tablets on a table.') },
        prompt: q('Con thấy hộp thuốc màu hồng đó thì nên làm gì?', 'What should you do when you see those pink tablets?'),
        options: [
          { text: q('Ăn thử một viên nhỏ', 'Try one tiny tablet'), svg: optTaste, alt: q('Một viên thuốc màu hồng.', 'One pink tablet.') },
          { text: q('Không ăn, hỏi người lớn', 'Do not eat, ask adults'), svg: optAskAdult, alt: q('Bé hỏi người lớn đứng bên cạnh.', 'Child asking a grown-up beside them.') },
          { text: q('Cất vào hộp kẹo của mình', 'Put them in a sweet box'), svg: optSweetBox, alt: q('Chiếc hộp kẹo màu hồng chứa viên thuốc.', 'A pink sweet box holding a tablet.') }
        ],
        answer: 1,
        reveal: q('Không ăn và hỏi người lớn. Thuốc màu đẹp, vị ngọt vẫn là thuốc, không phải kẹo để tự lấy ăn.', 'Do not eat them; ask an adult. Sweet pink tablets are still medicine, not sweets to take yourself.')
      },
      explore: {
        intro: q('Xếp từng món vào đúng tủ, rồi đoán xem chai cũ đựng gì nhé.', 'Sort each item safely, then predict what is inside the old bottle.'),
        widget: 's2-home-safety/sort',
        tasks: [
          { id: 'sort-home', text: q('Xếp đúng cả 6 món vào Tủ cao có khoá hoặc Chỗ để đồ ăn.', 'Sort all 6 items into Locked cabinet or Food shelf.'), auto: true },
          { id: 'predict-bottle', text: q('Mục Đoán trước: đoán về chai cũ mất nhãn rồi bấm Hỏi bà xem.', 'Predict tab: guess about the unlabelled bottle, then tap Ask Grandma.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cất đồ riêng và giữ nhãn gốc', 'Keep separate with original labels'), items: [
            { text: q('Thuốc, chất tẩy để cao có khoá, tách đồ ăn.', 'Lock medicines and cleaners high away from food.'), svg: chainSeparate, alt: q('Bên trái là tủ cao có khoá đựng hộp thuốc và nước lau nhà, bên phải là kệ gạo và táo.', 'Left: locked high cabinet with medicine and cleaner. Right: rice and apple on food shelf.') },
            { text: q('Không rõ: không nếm, không ngửi, hỏi người lớn.', 'If unsure, never taste or sniff; ask a grown-up.'), svg: chainAdult, alt: q('Bé hỏi người lớn về một hộp thuốc đặt trên bàn.', 'Child asking a grown-up about a medicine box.') }
          ] },
          { type: 'check', question: {
            id: 'w-medicine', type: 'mcq',
            prompt: q('Con bị ho, ở nhà còn thuốc ho của anh trai. Con làm gì?', 'You have a cough and see your brother\'s cough medicine. What do you do?'),
            figure: { svg: figCheckMed, alt: q('Hộp thuốc ho của anh trai đặt trên kệ.', 'Older brother\'s cough medicine box on a shelf.') },
            options: [
              { text: q('Chỉ uống khi người lớn đưa', 'Only take when adults give'), svg: optAdultMed, alt: q('Người lớn đứng cạnh hộp thuốc.', 'Grown-up beside a medicine box.'), correct: true, feedback: q('Đúng rồi. Dù cùng bị ho hay từng uống rồi, con chỉ uống thuốc khi người lớn cho uống.', 'Right. Even for the same cough, only take medicine when an adult gives it to you.') },
              { text: q('Uống ít hơn anh một nửa', 'Take half of brother\'s dose'), svg: optHalfMed, alt: q('Hộp thuốc kèm chữ một phần hai.', 'Medicine box with a half fraction.'), feedback: q('Con có tự biết cơ thể mình hợp thuốc của anh không? Ai mới là người đưa thuốc?', 'Can you tell if your brother\'s medicine suits you? Who must give medicine?') },
              { text: q('Uống ngay vì cùng bị ho', 'Take it for the same cough'), svg: optSameMed, alt: q('Một hộp thuốc đặt một mình.', 'A medicine box on its own.'), feedback: q('Thuốc của mỗi người có thể khác nhau. Con nên hỏi ai trước khi uống thuốc?', 'Medicine differs from person to person. Who should you ask before taking it?') }
            ],
            explain: q('Thuốc chỉ uống khi người lớn cho uống, không tự uống thuốc của người khác hay thuốc cũ.', 'Only take medicine given by a grown-up, never someone else\'s or leftover medicine.')
          } },
          { type: 'callout', kind: 'myth', text: q('Thức ăn nhìn và ngửi bình thường vẫn có thể hỏng. Không nếm thử để kiểm tra; không trộn các chất tẩy rửa.', 'Food that looks and smells fine can still be spoiled. Never taste-test it, and never mix cleaners.') },
          { type: 'chain', title: q('Giữ nhà sạch, ít mầm bệnh', 'Clean home, fewer germs'), items: [
            { text: q('Bếp, nhà vệ sinh sạch giúp giảm mầm bệnh.', 'Clean kitchens and bathrooms have fewer germs.'), svg: chainClean, alt: q('Bát ăn có lồng bàn đậy, chậu rửa tay và thùng rác có nắp.', 'Covered bowl, wash basin and lidded rubbish bin.') },
            { text: q('Cả nhà cùng làm, mỗi người một việc vừa sức.', 'Everyone at home shares safe chores.'), svg: chainShare, alt: q('Hai người lớn và một bé cùng giữ nhà sạch.', 'Two grown-ups and a child keeping home clean together.') }
          ] },
          { type: 'check', question: {
            id: 'w-clean', type: 'mcq',
            prompt: q('Việc giữ nhà sạch nào vừa sức và an toàn với lớp 2?', 'Which home chore is safe and suitable for Grade 2?'),
            figure: { svg: figCheckClean, alt: q('Bé đứng cạnh chiếc bàn ăn trong nhà.', 'Child standing beside a dining table at home.') },
            options: [
              { text: q('Tự pha hai nước tẩy rửa', 'Mix two cleaning liquids'), svg: optMixClean, alt: q('Hai chai nước tẩy rửa đặt cạnh nhau.', 'Two cleaning liquid bottles side by side.'), feedback: q('Trộn chất tẩy rửa có thể tạo khí độc. Học sinh lớp 2 có tự dùng chất tẩy rửa không?', 'Mixing cleaners can make harmful fumes. Should Grade 2 children use cleaners?') },
              { text: q('Tự xịt thuốc diệt côn trùng', 'Spray bug killer yourself'), svg: optBugSpray, alt: q('Một bình xịt côn trùng.', 'A bug spray can.'), feedback: q('Thuốc diệt côn trùng thuộc nhóm dễ gây ngộ độc. Con chọn việc không đụng hoá chất nhé.', 'Bug spray can cause poisoning. Pick a chore that uses no chemicals.') },
              { text: q('Lau bàn ăn và bỏ rác', 'Wipe table and bin rubbish'), svg: optWipeBin, alt: q('Khăn lau mặt bàn và thùng rác có nắp.', 'Cloth wiping a table and a lidded bin.'), correct: true, feedback: q('Đúng rồi. Lau bàn, bỏ rác đúng chỗ, đậy thức ăn là những việc vừa sức và an toàn.', 'Right. Wiping the table, binning rubbish and covering food are safe chores.') }
            ],
            explain: q('Con làm việc vừa sức như lau bàn, bỏ rác, đậy thức ăn; không tự dùng hay trộn chất tẩy rửa.', 'Do safe chores like wiping tables and binning rubbish; never use or mix cleaning chemicals.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: cất thuốc chất tẩy có khoá, hỏi người lớn, đậy thức ăn sạch và gọi người lớn ngay.', 'Four boxes: lock cleaners high, ask adults, cover food, call adults right away.') },
        keyPoints: [
          { text: q('Thuốc, chất tẩy: cất cao, khoá.', 'Lock medicines and cleaners high.'), svg: kpLock, alt: q('Chai nước lau nhà cạnh ổ khoá.', 'Cleaner bottle beside a padlock.') },
          { text: q('Không rõ thì không nếm thử.', 'Never taste unknown things.'), svg: kpAsk, alt: q('Bé hỏi người lớn.', 'Child asking a grown-up.') },
          { text: q('Nghi ngộ độc: gọi người lớn.', 'Swallowed something? Call an adult.'), svg: kpCall, alt: q('Hộp thuốc nhắc gọi người lớn.', 'Medicine box reminder to call adults.') },
          { text: q('Giữ bếp sạch, đậy thức ăn.', 'Keep kitchen clean, cover food.'), svg: kpClean, alt: q('Bát thức ăn có lồng bàn đậy.', 'Covered bowl of food.') }
        ],
        links: [
          { lesson: 's2-seasons', note: q('Trời nóng ẩm thức ăn càng nhanh ôi thiu nên cần đậy kín và giữ bếp sạch.', 'In warm humid weather food spoils faster, so keep it covered and the kitchen clean.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Canh để cả ngày. Bình ngửi không thấy mùi lạ, định ăn. Bình nhầm gì?', 'Soup sat out all day. Binh smells nothing odd and plans to eat it. What is the mistake?'),
            figure: { svg: figP1, alt: q('Bát canh không đậy, để trên bàn cả ngày.', 'An uncovered bowl of soup left on the table all day.') },
            options: [
              { text: q('Nghĩ canh nguội không cần đậy', 'Thinks cool soup needs no lid'), svg: optNoLid, alt: q('Bát canh không đậy.', 'Uncovered soup bowl.'), feedback: q('Đề có nói Bình nghĩ về cái nắp không? Con đọc lại việc Bình vừa làm nhé.', 'Does the story say Binh thought about a lid? Read again what Binh just did.') },
              { text: q('Nghĩ không mùi là chưa hỏng', 'Thinks no smell means safe'), svg: optNoSmell, alt: q('Bát canh và hai nét gợn hơi.', 'Soup bowl with faint air lines.'), correct: true, feedback: q('Đúng rồi. Thức ăn nhìn và ngửi bình thường vẫn có thể đã hỏng và gây đau bụng.', 'Right. Food that looks and smells normal can still be spoiled and make you ill.') },
              { text: q('Nghĩ hâm nóng là ăn được', 'Thinks heating makes it safe'), svg: optHeatUp, alt: q('Bát canh có ngọn lửa nhỏ bên dưới.', 'Soup bowl with a small flame below.'), feedback: q('Bình có định hâm canh không? Con xem Bình dựa vào điều gì để ăn.', 'Did Binh plan to heat the soup? See what made Binh think it was fine.') }
            ],
            explain: q('Không dùng mùi để đoán thức ăn còn tốt; đồ ăn để lâu bên ngoài có thể hỏng dù chưa có mùi.', 'Never rely on smell alone; food left out can spoil even without a bad smell.') },
          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu thấy nấm lạ mọc ở góc vườn, con nên làm gì?', 'If you see wild mushrooms in the garden, what should you do?'),
            figure: { svg: figP2, alt: q('Ba cây nấm lạ màu tím mọc trên nền cỏ góc vườn.', 'Three purple wild mushrooms growing on grass in a garden corner.') },
            options: [
              { text: q('Không hái ăn, báo người lớn', 'Do not eat, tell grown-ups'), svg: optTellMush, alt: q('Bé đứng xa cây nấm lạ để báo người lớn.', 'Child keeping back from a wild mushroom to tell adults.'), correct: true, feedback: q('Đúng rồi. Quả hay nấm lạ có thể chứa chất độc nên tuyệt đối không tự hái ăn.', 'Right. Wild berries and mushrooms can be poisonous, so never pick or eat them.') },
              { text: q('Nếm thử một mẩu rất nhỏ', 'Taste one very tiny piece'), svg: optTasteMush, alt: q('Một cây nấm lạ màu tím.', 'One purple wild mushroom.'), feedback: q('Với nấm lạ, chỉ nếm thử một mẩu nhỏ thôi cũng có thể gây ngộ độc đấy.', 'With wild mushrooms, even one tiny taste can cause poisoning.') },
              { text: q('Rửa thật sạch rồi đem nấu', 'Wash well and cook them'), svg: optCookMush, alt: q('Nấm lạ đặt trên nồi nấu.', 'Wild mushroom above a cooking pot.'), feedback: q('Rửa sạch hay nấu chín có làm hết chất độc của nấm lạ không? Nên làm gì với thứ chưa rõ?', 'Does washing or cooking remove poison from wild mushrooms? What should you do instead?') }
            ],
            explain: q('Không tự hái hay nếm quả, nấm lạ vì có loại rất độc; hãy báo cho người lớn biết.', 'Never pick or taste wild fruit or mushrooms as some are poisonous; tell a grown-up.') },
          { id: 'p-connect-1', type: 'mcq', kind: 'connect',
            prompt: q('Vì sao nên giữ nước lau nhà đúng chai có nhãn gốc?', 'Why keep floor cleaner in its original labelled bottle?'),
            figure: { svg: figP3, alt: q('Chai nước lau nhà màu xanh còn nguyên nhãn gốc trên bàn.', 'Blue floor cleaner bottle with its original label intact.') },
            options: [
              { text: q('Để chai xếp trên kệ đẹp', 'So bottles look neat together'), svg: optNeatShelf, alt: q('Hai chai nước xếp thẳng trên kệ.', 'Two bottles lined up on a shelf.'), feedback: q('Xếp đẹp chỉ là vẻ ngoài. Nếu rót sang chai nước ngọt thì chuyện nguy hiểm gì dễ xảy ra?', 'Looking neat is not the main point. What danger happens if poured into a drink bottle?') },
              { text: q('Để mùi hương không bay mất', 'So the scent stays inside'), svg: optScent, alt: q('Chai nước lau nhà có đường gợn mùi.', 'Cleaner bottle with scent lines.'), feedback: q('Giữ mùi không phải lí do an toàn chính. Nhãn gốc giúp mọi người nhận ra điều gì?', 'Keeping the scent is not the main safety reason. What does the label help people know?') },
              { text: q('Để cả nhà không uống nhầm', 'So nobody drinks by mistake'), svg: optLabel, alt: q('Chai nước lau nhà nổi bật phần nhãn.', 'Cleaner bottle highlighting its label.'), correct: true, feedback: q('Đúng rồi. Giữ đúng chai có nhãn gốc giúp cả nhà nhìn là biết ngay, tránh uống nhầm.', 'Right. The original label lets everyone see what is inside and prevents mix-ups.') }
            ],
            explain: q('Giữ hoá chất trong bao bì có nhãn gốc giúp mọi người nhận biết rõ, tránh rót nhầm hay uống nhầm.', 'Keeping chemicals in their original labelled bottles prevents anyone from mistaking them for drinks.') },
          { id: 'p-connect-2', type: 'mcq', kind: 'connect',
            prompt: q('Phòng khách nhìn gọn gàng nhưng bàn ăn bám bụi. Nhà sạch chưa?', 'The room looks tidy but the dining table is dusty. Is it clean?'),
            figure: { svg: figP4, alt: q('Mặt bàn ăn xếp gọn nhưng có nhiều hạt bụi nhỏ bám trên mặt bàn.', 'Tidy dining table with dust specks resting on the surface.') },
            options: [
              { text: q('Sạch rồi vì đồ đã gọn', 'Clean since items are tidy'), svg: optTidyRoom, alt: q('Căn phòng có đồ đạc xếp gọn.', 'A room with neatly arranged items.'), feedback: q('Đồ đạc gọn mới là ngăn nắp. Trên mặt bàn ăn vẫn còn gì bám vào đấy?', 'Putting things away means tidy. Look closely: what is still on the table top?') },
              { text: q('Chưa sạch vì còn bụi bẩn', 'Not clean while dust remains'), svg: optDustTable, alt: q('Mặt bàn có các hạt bụi nhỏ.', 'Table top showing dust specks.'), correct: true, feedback: q('Đúng rồi. Gọn gàng chưa phải là sạch; cần lau sạch bụi bẩn ở mặt bàn ăn nữa.', 'Right. Tidy is not the same as clean; dust still needs to be wiped off the table.') },
              { text: q('Chỉ cần quét sạch sàn nhà', 'Just sweeping the floor works'), svg: optBroom, alt: q('Một chiếc chổi quét sàn.', 'A floor broom.'), feedback: q('Quét sàn chỉ làm sạch nền nhà. Thế lớp bụi trên mặt bàn ăn thì sao nhỉ?', 'Sweeping only cleans the floor. What about the dust on the dining table?') }
            ],
            explain: q('Nhà nhìn gọn chưa chắc đã sạch; cần lau sạch bụi bẩn ở bàn ăn, nhà bếp và nhà vệ sinh.', 'A tidy home is not always clean; dust and dirt on tables, kitchens and bathrooms must be cleaned.') }
        ]
      },
      apply: {
        intro: q('Vận dụng cách xử lí an toàn và giữ bếp sạch cùng gia đình.', 'Use safe actions and kitchen hygiene with your family.'),
        questions: [
          { id: 'a-swallow', type: 'mcq', kind: 'real-world',
            prompt: q('Nghi em nhỏ vừa nuốt thứ lạ trong phòng, con làm gì ngay?', 'If a little sibling may have swallowed something harmful, what first?'),
            figure: { svg: figA1, alt: q('Vỏ hộp thuốc nằm trên sàn gần bé đang đứng gọi người lớn.', 'A medicine box on the floor near a child calling for a grown-up.') },
            options: [
              { text: q('Gọi người lớn, đưa vỏ hộp', 'Call adults, show the box'), svg: optCallBox, alt: q('Người lớn đứng cùng vỏ hộp thuốc.', 'Grown-up with the medicine box.'), correct: true, feedback: q('Đúng rồi. Gọi người lớn ngay và đưa vỏ hộp để người lớn xử lí đúng cách, không tự chữa.', 'Right. Call a grown-up straight away and show the box so they can help safely.') },
              { text: q('Cho em uống thêm nhiều nước', 'Give the child lots of water'), svg: optWaterGlass, alt: q('Một cốc nước đầy.', 'A full glass of water.'), feedback: q('Không tự cho uống thêm gì khi nghi nuốt phải thứ lạ. Ai mới biết cách xử lí an toàn?', 'Never give extra drinks when poisoning is suspected. Who should you call immediately?') },
              { text: q('Tự tìm cách chữa cho em', 'Try to treat the child yourself'), svg: optSelfAct, alt: q('Bé đứng một mình, không có người lớn.', 'A child alone without a grown-up.'), feedback: q('Con có biết em nuốt thứ gì, chữa ra sao không? Ai giúp được em nhanh nhất?', 'Do you know what was swallowed or how to treat it? Who can help fastest?') }
            ],
            explain: q('Nghi có người nuốt thứ lạ: gọi người lớn ngay và cho xem vỏ hộp; không tự chữa hay cho uống thêm.', 'If someone may have swallowed something harmful, call an adult immediately and show the container; never self-treat.') },
          { id: 'a-kitchen', type: 'mcq', kind: 'real-world',
            prompt: q('Bố và mẹ vừa nấu cơm xong, con giúp giữ bếp sạch thế nào?', 'Mum and Dad just finished cooking. How can you help keep the kitchen clean?'),
            figure: { svg: figA2, alt: q('Bố và mẹ đứng trong bếp bên cạnh bát thức ăn vừa nấu xong.', 'Mum and Dad in the kitchen beside a bowl of freshly cooked food.') },
            options: [
              { text: q('Tự lấy nước tẩy lau bếp', 'Use strong cleaner on stove'), svg: optBleach, alt: q('Chai nước tẩy rửa màu xanh.', 'A blue cleaning liquid bottle.'), feedback: q('Con có nên tự dùng chất tẩy rửa không? Tìm việc không cần tới nó nhé.', 'Should you use cleaners on your own? Find a job that needs none.') },
              { text: q('Để thức ăn hở trên bàn', 'Leave food open on table'), svg: optOpenFood, alt: q('Bát thức ăn không đậy.', 'Uncovered bowl of food.'), feedback: q('Để hở thì ruồi và bụi có đậu vào được không? Con tìm cách che bát thức ăn nhé.', 'Could flies and dust land on open food? Find a way to protect the dish.') },
              { text: q('Đậy lồng bàn, cất đồ gọn', 'Cover food and tidy table'), svg: optCoverFood, alt: q('Bát thức ăn được đậy lồng bàn gọn gàng.', 'Bowl of food neatly covered with a mesh dome.'), correct: true, feedback: q('Đúng rồi. Đậy thức ăn cẩn thận và cất đồ gọn giúp nhà bếp sạch, tránh bụi bẩn.', 'Right. Covering the food and tidying the table keeps the kitchen clean and safe.') }
            ],
            explain: q('Cả nhà cùng giữ bếp sạch; con làm việc vừa sức như đậy thức ăn, lau bàn và rửa tay sạch.', 'The whole family keeps the kitchen clean; children help safely by covering food and tidying up.') }
        ],
        mission: q('Con nhờ người lớn cùng xem thuốc và nước lau nhà đã để riêng trên cao và còn nhãn gốc chưa nhé.', 'With a grown-up, check that medicines and cleaners at home are stored high up with original labels.')
      },
      review: {
        cards: [
          { id: 'c-store', front: q('Thuốc và nước lau nhà nên cất ở đâu trong nhà?', 'Where should medicines and cleaners be stored at home?'), back: q('Để riêng trên cao, có khoá và tách hẳn chỗ để thức ăn.', 'Kept high up, locked, and completely separate from food.'), figure: { svg: kpLock, alt: q('Tủ cao có khoá.', 'Locked high cabinet.') } },
          { id: 'c-unknown', front: q('Gặp chai cũ mất nhãn hoặc nấm lạ thì cần nhớ quy tắc gì?', 'What is the rule for unlabelled bottles or wild mushrooms?'), back: q('Không nếm, không ngửi, luôn hỏi người lớn.', 'Never taste or sniff them; always ask a grown-up.'), figure: { svg: kpAsk, alt: q('Hỏi người lớn.', 'Ask a grown-up.') } },
          { id: 'c-med-rule', front: q('Khi nào con mới được uống thuốc?', 'When is it safe for you to take medicine?'), back: q('Chỉ khi người lớn cho uống, kể cả thuốc ngọt hay thuốc đã từng uống.', 'Only when a grown-up gives it, even sweet or familiar medicine.') },
          { id: 'c-emergency', front: q('Nếu nghi có người nuốt phải thứ lạ, cần nhớ điều gì nhất?', 'What must you do if someone may have swallowed something harmful?'), back: q('Báo người lớn ngay kèm vỏ hộp; không tự chữa, không cho uống thêm gì.', 'Tell an adult at once and show the box; do not treat them or give drinks yourself.'), figure: { svg: kpCall, alt: q('Gọi người lớn ngay.', 'Call adults right away.') } },
          { id: 'c-clean-rule', front: q('Vì sao cần giữ nhà bếp và nhà vệ sinh sạch sẽ?', 'Why should the kitchen and bathroom be kept clean?'), back: q('Để giảm mầm bệnh; thức ăn đậy kín và mặt bàn lau sạch bụi.', 'To reduce germs; keep food covered and wipe dust from tables.'), figure: { svg: kpClean, alt: q('Đậy thức ăn sạch.', 'Cover food cleanly.') } }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
