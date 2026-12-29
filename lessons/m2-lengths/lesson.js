/* [Gemini] m2-lengths · Đề-xi-mét, mét, ki-lô-mét (grade 2, Toán 2).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), mạch Hình học và Đo lường lớp 2.
 * Tên bài, số bài và thuật ngữ chi tiết chưa đối chiếu với sách giáo khoa Toán 2 (Kết nối tri thức với cuộc sống).
 * Học sinh 7–8 tuổi mới đọc trôi: máy đọc to mọi màn hình, mỗi câu có đúng 3 thẻ đáp án có hình.
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309', RED = '#b91c1c';

  function q(vi, en, sayVi) { return sayVi ? { vi: vi, en: en, say: { vi: sayVi } } : { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function badge(vi, en, fill) {
    return pic('<rect x="14" y="20" width="132" height="80" rx="14" fill="#ffffff" stroke="' + (fill || '#64748b') + '" stroke-width="3"/>' +
      T(80, 68, vi, en || vi, { size: 28, weight: 800, fill: INK }));
  }

  /* Proportional ruler helper: 0..maxCm inside width 400 */
  function drawRuler(maxCm, objStart, objEnd, objColor, yTop) {
    var x0 = 26, step = 348 / maxCm, yR = yTop || 114;
    var s = '<rect x="8" y="' + yR + '" width="384" height="54" rx="8" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>';
    for (var i = 0; i <= maxCm; i++) {
      var tx = x0 + i * step;
      var big = maxCm > 10 ? i % 2 === 0 : i % 5 === 0;
      s += '<line x1="' + tx.toFixed(1) + '" y1="' + yR + '" x2="' + tx.toFixed(1) + '" y2="' + (yR + (big ? 22 : 12)) + '" stroke="#78350f" stroke-width="' + (big ? 2.5 : 1.5) + '"/>';
      if (maxCm <= 10 || i % 2 === 0) {
        s += '<text x="' + tx.toFixed(1) + '" y="' + (yR + 46) + '" text-anchor="middle" font-size="' + (maxCm > 10 ? 24 : 22) + '" font-weight="800" fill="' + INK + '">' + i + '</text>';
      }
    }
    if (objStart !== null && objEnd !== null) {
      var ox = x0 + objStart * step;
      var ow = (objEnd - objStart) * step;
      s += '<g class="obj-bar" data-start="' + objStart + '" data-end="' + objEnd + '" data-x="' + ox.toFixed(1) + '" data-w="' + ow.toFixed(1) + '">';
      s += '<rect x="' + ox.toFixed(1) + '" y="' + (yR - 44) + '" width="' + ow.toFixed(1) + '" height="28" rx="6" fill="' + (objColor || '#f59e0b') + '" stroke="#78350f" stroke-width="2.5"/>';
      s += '</g>';
      s += '<line x1="' + ox.toFixed(1) + '" y1="' + (yR - 16) + '" x2="' + ox.toFixed(1) + '" y2="' + yR + '" stroke="' + BLUE + '" stroke-width="2" stroke-dasharray="4 3"/>';
      s += '<line x1="' + (ox + ow).toFixed(1) + '" y1="' + (yR - 16) + '" x2="' + (ox + ow).toFixed(1) + '" y2="' + yR + '" stroke="' + BLUE + '" stroke-width="2" stroke-dasharray="4 3"/>';
    }
    return s;
  }

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: pencil from 2 cm to 11 cm on 0..12 cm ruler (length 9 cm)
  var figHook = card(
    '<rect width="400" height="200" fill="#f8fafc"/>' +
    drawRuler(12, 2, 11, '#f59e0b', 112) +
    T(200, 30, 'Đơn vị: cm', 'Unit: cm', { size: 22, weight: 800, fill: INK }), 200);

  // Chain 1: 1 dm = 10 cm (exact 10 cm bar on 0..10 cm ruler)
  var figChainDm = card(
    '<rect width="400" height="206" fill="#f8fafc"/>' +
    drawRuler(10, 0, 10, '#38bdf8', 114) +
    T(200, 44, '1 dm = 10 cm', '1 dm = 10 cm', { size: 28, weight: 800, fill: BLUE }), 206);

  // Chain 1 item 2: 1 m = 10 dm = 100 cm
  var figChainM = (function () {
    var x0 = 25, seg = 35, s = '<rect width="400" height="206" fill="#f8fafc"/>';
    s += '<rect x="25" y="42" width="350" height="34" rx="6" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<text x="200" y="67" text-anchor="middle" font-size="24" font-weight="800" fill="#1e3a8a">1 m</text>';
    for (var i = 0; i < 10; i++) {
      s += '<g class="obj-dm"><rect x="' + (x0 + i * seg) + '" y="96" width="' + (seg - 2) + '" height="34" rx="4" fill="#fde68a" stroke="' + AMBER + '" stroke-width="2"/></g>';
    }
    s += T(200, 174, '1 m = 10 dm = 100 cm', '1 m = 10 dm = 100 cm', { size: 24, weight: 800, fill: INK });
    return card(s, 206);
  })();

  // Chain 1 item 3: 1 km = 1 000 m
  var figChainKm = card(
    '<rect width="400" height="206" fill="#e0f2fe"/>' +
    '<rect y="128" width="400" height="78" fill="#cbd5e1"/>' +
    '<line x1="24" y1="166" x2="376" y2="166" stroke="#ffffff" stroke-width="4" stroke-dasharray="16 12"/>' +
    '<rect x="76" y="40" width="248" height="62" rx="12" fill="#ffffff" stroke="' + GREEN + '" stroke-width="3"/>' +
    T(200, 68, '1 km = 1 000 m', '1 km = 1,000 m', { size: 26, weight: 800, fill: GREEN }), 206);

  // Check 1 (w-unit-pick): classroom door with height arrow '?'
  var figDoor = card(
    '<rect width="400" height="214" fill="#f8fafc"/>' +
    '<rect x="118" y="26" width="104" height="168" rx="6" fill="#fed7aa" stroke="#9a3412" stroke-width="3"/>' +
    '<circle cx="204" cy="112" r="6" fill="#78350f"/>' +
    '<line x1="256" y1="30" x2="256" y2="190" stroke="' + BLUE + '" stroke-width="3.5"/>' +
    '<polygon points="256,24 248,38 264,38" fill="' + BLUE + '"/><polygon points="256,196 248,182 264,182" fill="' + BLUE + '"/>' +
    T(312, 118, '?', '?', { size: 44, weight: 800, fill: BLUE }), 214);

  // Chain 2: align at 0, match units, convert before compare
  var figChainZero = card(
    '<rect width="400" height="200" fill="#f8fafc"/>' +
    drawRuler(10, 0, 6, '#22c55e', 112) +
    T(200, 30, 'Đặt đúng vạch 0', 'Start at mark 0', { size: 26, weight: 800, fill: GREEN }), 200);

  var figChainUnits = card(
    '<rect width="400" height="206" fill="#f8fafc"/>' +
    '<rect x="20" y="34" width="110" height="136" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    T(75, 92, 'cm', 'cm', { size: 34, weight: 800, fill: BLUE }) +
    T(75, 138, 'Bút chì', 'Pencil', { size: 22, weight: 700, fill: INK }) +
    '<rect x="145" y="34" width="110" height="136" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    T(200, 92, 'dm', 'dm', { size: 34, weight: 800, fill: AMBER }) +
    T(200, 138, 'Bàn học', 'Desk', { size: 22, weight: 700, fill: INK }) +
    '<rect x="270" y="34" width="110" height="136" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    T(325, 92, 'm', 'm', { size: 34, weight: 800, fill: GREEN }) +
    T(325, 138, 'Cửa lớp', 'Door', { size: 22, weight: 700, fill: INK }), 206);

  var figChainSame = card(
    '<rect width="400" height="196" fill="#f8fafc"/>' +
    '<rect x="34" y="48" width="332" height="96" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    T(200, 102, 'Đổi về cùng đơn vị', 'Use the same unit', { size: 26, weight: 800, fill: BLUE }), 196);

  // Check 2 (w-dm-cm): 3 equal 1 dm strips side by side
  var figThreeDm = (function () {
    var s = '<rect width="400" height="200" fill="#f8fafc"/>';
    for (var i = 0; i < 3; i++) {
      var sx = 35 + i * 110;
      s += '<g class="obj-strip"><rect x="' + sx + '" y="68" width="106" height="46" rx="6" fill="#fde68a" stroke="' + AMBER + '" stroke-width="2.5"/>' +
        '<text x="' + (sx + 53) + '" y="99" text-anchor="middle" font-size="24" font-weight="800" fill="#78350f">1 dm</text></g>';
    }
    s += T(200, 162, '? cm', '? cm', { size: 34, weight: 800, fill: BLUE });
    return card(s, 200);
  })();

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="148" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = b(14, 14) + T(104, 72, '1 dm = 10 cm', '1 dm = 10 cm', { size: 22, weight: 800, fill: BLUE }) + T(104, 118, 'Đề-xi-mét', 'Decimetre', { size: 22, weight: 700, fill: INK });
    s += b(206, 14) + T(296, 72, '1 m = 100 cm', '1 m = 100 cm', { size: 22, weight: 800, fill: GREEN }) + T(296, 118, '10 dm', '10 dm', { size: 22, weight: 700, fill: INK });
    s += b(14, 174) + T(104, 232, '1 km', '1 km', { size: 26, weight: 800, fill: AMBER }) + T(104, 278, '1 000 m', '1,000 m', { size: 22, weight: 700, fill: INK });
    s += b(206, 174) + T(296, 216, 'Vạch 0', 'Mark 0', { size: 26, weight: 800, fill: RED }) + T(296, 274, 'Cùng đơn vị', 'Same unit', { size: 22, weight: 700, fill: INK });
    return card(s, 336);
  })();

  var kpDm = card(T(200, 96, '1 dm = 10 cm', '1 dm = 10 cm', { size: 34, weight: 800, fill: BLUE }), 160);
  var kpM = card(T(200, 96, '1 m = 10 dm', '1 m = 10 dm', { size: 34, weight: 800, fill: GREEN }), 160);
  var kpKm = card(T(200, 96, '1 km = 1 000 m', '1 km = 1,000 m', { size: 32, weight: 800, fill: AMBER }), 160);
  var kpZero = card(drawRuler(10, 0, 5, '#22c55e', 92), 166);

  // Practice 1 (find-error): two label cards 40 cm and 1 m (no misleading visual scale!)
  var figCompareErr = card(
    '<rect width="400" height="196" fill="#f8fafc"/>' +
    '<rect x="28" y="54" width="154" height="88" rx="14" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="3"/>' +
    T(105, 108, '40 cm', '40 cm', { size: 34, weight: 800, fill: INK }) +
    '<rect x="218" y="54" width="154" height="88" rx="14" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    T(295, 108, '1 m', '1 m', { size: 34, weight: 800, fill: INK }), 196);

  // Practice 2 (what-if): 4 cm eraser on 0..10 cm ruler at 0..4, arrow +2 cm
  var figShift = card(
    '<rect width="400" height="204" fill="#f8fafc"/>' +
    drawRuler(10, 0, 4, '#f472b6', 114) +
    '<path d="M174,48 H238" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>' +
    '<polygon points="246,48 232,40 232,56" fill="' + BLUE + '"/>' +
    T(298, 56, '+ 2 cm', '+ 2 cm', { size: 24, weight: 800, fill: BLUE }), 204);

  // Practice 3 (compute): 28 dm + 15 dm proportional bars (scale: 1 dm = 7 px -> 196 px and 105 px)
  var figRopeAdd = card(
    '<rect width="400" height="196" fill="#f8fafc"/>' +
    '<g class="obj-seg" data-val="28"><rect x="34" y="56" width="196" height="36" rx="6" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>' +
    '<text x="132" y="82" text-anchor="middle" font-size="22" font-weight="800" fill="#0c4a6e">28 dm</text></g>' +
    '<g class="obj-seg" data-val="15"><rect x="234" y="56" width="105" height="36" rx="6" fill="#fde047" stroke="' + AMBER + '" stroke-width="2.5"/>' +
    '<text x="286" y="82" text-anchor="middle" font-size="22" font-weight="800" fill="#78350f">15 dm</text></g>' +
    T(200, 148, '? dm', '? dm', { size: 34, weight: 800, fill: BLUE }), 196);

  // Practice 4 (connect): 500 m road, 200 m walked, ? m left (exact 2:3 proportion -> 136 px and 204 px)
  var figRoadSub = card(
    '<rect width="400" height="206" fill="#f8fafc"/>' +
    '<rect x="30" y="86" width="136" height="30" rx="6" fill="#86efac" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<text x="98" y="109" text-anchor="middle" font-size="24" font-weight="800" fill="#14532d">200 m</text>' +
    '<rect x="166" y="86" width="204" height="30" rx="6" fill="#e2e8f0" stroke="#475569" stroke-width="2.5" stroke-dasharray="6 4"/>' +
    '<text x="268" y="109" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">? m</text>' +
    '<path d="M30,136 V148 H370 V136" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' +
    T(200, 178, '500 m', '500 m', { size: 26, weight: 800, fill: INK }), 206);

  // Apply 1 (real-world): school desk height 6 ?
  var figDesk = card(
    '<rect width="400" height="206" fill="#f8fafc"/>' +
    '<rect x="78" y="72" width="154" height="18" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>' +
    '<rect x="92" y="90" width="14" height="90" fill="#b45309" stroke="#78350f" stroke-width="2"/>' +
    '<rect x="204" y="90" width="14" height="90" fill="#b45309" stroke="#78350f" stroke-width="2"/>' +
    '<line x1="262" y1="74" x2="262" y2="178" stroke="' + BLUE + '" stroke-width="3.5"/>' +
    '<polygon points="262,68 254,82 270,82" fill="' + BLUE + '"/><polygon points="262,184 254,170 270,170" fill="' + BLUE + '"/>' +
    T(318, 134, '6 ?', '6 ?', { size: 36, weight: 800, fill: BLUE }), 206);

  // Apply 2 (real-world): village A to village B road 4 ?
  var figTowns = card(
    '<rect width="400" height="200" fill="#e0f2fe"/>' +
    '<rect y="124" width="400" height="76" fill="#cbd5e1"/>' +
    '<line x1="68" y1="158" x2="332" y2="158" stroke="#ffffff" stroke-width="4" stroke-dasharray="14 10"/>' +
    '<rect x="28" y="64" width="76" height="54" rx="8" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>' +
    T(66, 88, 'Xã A', 'Town A', { size: 22, weight: 800, fill: INK }) +
    '<rect x="296" y="64" width="76" height="54" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    T(334, 88, 'Xã B', 'Town B', { size: 22, weight: 800, fill: INK }) +
    T(200, 96, '4 ?', '4 ?', { size: 36, weight: 800, fill: BLUE }), 200);

  var lesson = {
    id: 'm2-lengths',
    version: 1,
    minutes: 15,
    summary: q('Làm quen đề-xi-mét, mét, ki-lô-mét, chọn đơn vị và đo đúng vạch 0.', 'Meet decimetres, metres and kilometres, pick units and measure from zero.'),
    terms: [
      { vi: 'đề-xi-mét', en: 'decimetre', note: q('Đơn vị đo độ dài, viết tắt là dm; 1 dm bằng 10 cm.', 'A unit of length, written dm; 1 dm equals 10 cm.') },
      { vi: 'mét', en: 'metre', note: q('Đơn vị đo độ dài, viết tắt là m; 1 m bằng 10 dm và bằng 100 cm.', 'A unit of length, written m; 1 m equals 10 dm or 100 cm.') },
      { vi: 'ki-lô-mét', en: 'kilometre', note: q('Đơn vị đo quãng đường dài, viết tắt là km; 1 km bằng 1 000 m.', 'A unit for long distances, written km; 1 km equals 1,000 m.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Đề-xi-mét, mét, ki-lô-mét toán lớp 2', 'Decimetre, metre and kilometre Grade 2 (Vietnamese)'), url: searchUrl('toán lớp 2 đề xi mét mét ki lô mét') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Đơn vị đo độ dài cho học sinh (tiếng Anh)', 'Centimetres, metres and kilometres for kids'), url: searchUrl('centimetres metres kilometres grade 2 kids') }
    ],
    steps: {
      hook: {
        scenario: q('Cây bút chì đặt từ vạch 2 tới vạch 11 trên thước.', 'A pencil lies from mark 2 to mark 11 on the ruler.'),
        figure: { svg: figHook, alt: q('Thước chia xăng-ti-mét từ 0 đến 12, cây bút chì nằm từ vạch 2 đến vạch 11.', 'Centimetre ruler from 0 to 12 with a pencil from mark 2 to mark 11.') },
        prompt: q('Cây bút chì này dài bao nhiêu xăng-ti-mét?', 'How many centimetres long is this pencil?'),
        options: [
          { text: q('11 cm', '11 cm'), svg: badge('11 cm'), alt: q('Thẻ ghi 11 cm.', 'Card showing 11 cm.') },
          { text: q('9 cm', '9 cm'), svg: badge('9 cm'), alt: q('Thẻ ghi 9 cm.', 'Card showing 9 cm.') },
          { text: q('13 cm', '13 cm'), svg: badge('13 cm'), alt: q('Thẻ ghi 13 cm.', 'Card showing 13 cm.') }
        ],
        answer: 1,
        reveal: q('Đặt từ vạch 2 tới vạch 11 thì chiều dài là 11 trừ 2 bằng 9 cm.', 'From mark 2 to mark 11, the length is 11 minus 2, which is 9 cm.')
      },
      explore: {
        intro: q('Con dịch bút sáp về vạch 0 để đo, rồi đoán xem mấy đoạn 1 dm ghép thành 1 m.', 'Slide the crayon to 0 to measure it, then guess how many 1 dm strips make 1 m.'),
        widget: 'm2-lengths/ruler',
        tasks: [
          { id: 'align-zero', text: q('Mục Đo thước: dịch bút sáp về vạch 0 rồi bấm Đọc số đo.', 'Ruler tab: move the crayon to 0, then tap Read length.'), auto: true },
          { id: 'build-meter', text: q('Mục Ghép 1 m: chọn số đoạn 1 dm rồi bấm Xem kết quả.', 'Build 1 m tab: pick a guess, then tap Check.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ba đơn vị đo độ dài mới', 'Three new units of length'), items: [
            { text: q('Mười xăng-ti-mét ghép thành 1 dm.', 'Ten centimetres make 1 dm.'), svg: figChainDm, alt: q('Thanh 1 dm dài vừa đúng 10 vạch xăng-ti-mét từ 0 đến 10.', 'A 1 dm bar matching 10 centimetres from 0 to 10.') },
            { text: q('Mười đề-xi-mét ghép thành 1 m (100 cm).', 'Ten decimetres make 1 m (100 cm).'), svg: figChainM, alt: q('Thanh 1 m bằng đúng 10 đoạn 1 dm ghép liền nhau.', 'A 1 m bar equal to 10 strips of 1 dm.') },
            { text: q('Đường xa giữa hai xã đo bằng ki-lô-mét.', 'Roads between towns use kilometres.'), svg: figChainKm, alt: q('Biển chỉ đường ghi 1 km bằng 1 000 m.', 'Road sign showing 1 km equals 1,000 m.') }
          ] },
          { type: 'check', question: {
            id: 'w-unit-pick', type: 'mcq',
            prompt: q('Đo chiều cao cánh cửa lớp học, chọn đơn vị nào hợp nhất?', 'Which unit best fits the height of a classroom door?'),
            figure: { svg: figDoor, alt: q('Cánh cửa lớp học có mũi tên đo chiều cao và dấu hỏi.', 'Classroom door with a height arrow and a question mark.') },
            options: [
              { text: q('Xăng-ti-mét', 'Centimetre'), svg: badge('cm', 'cm', BLUE), alt: q('Thẻ đơn vị cm.', 'Unit card cm.'), feedback: q('Cửa lớp cao gấp rất nhiều lần cây bút chì. Có đơn vị nào lớn hơn cm không?', 'A door is much taller than a pencil. Is there a bigger unit than cm?') },
              { text: q('Mét', 'Metre'), svg: badge('m', 'm', GREEN), alt: q('Thẻ đơn vị m.', 'Unit card m.'), correct: true, feedback: q('Đúng rồi. Cửa lớp thường cao khoảng 2 m nên đo bằng mét là hợp nhất.', 'Right. A classroom door is about 2 m tall, so metres fit best.') },
              { text: q('Ki-lô-mét', 'Kilometre'), svg: badge('km', 'km', AMBER), alt: q('Thẻ đơn vị km.', 'Unit card km.'), feedback: q('Ki-lô-mét dùng đo đường dài giữa hai xã. Cửa lớp có dài như đường đi không?', 'Kilometres measure long roads between towns. Is a door that long?') }
            ],
            explain: q('Cánh cửa lớp cao khoảng 2 m, nên đo bằng mét là hợp lí nhất.', 'A classroom door is about 2 m high, so metres are the best unit.')
          } },
          { type: 'callout', kind: 'myth', text: q('Số lớn hơn chưa chắc dài hơn nếu khác đơn vị. Phải đổi về cùng một đơn vị rồi mới so sánh.', 'A bigger number is not always longer in a different unit. Convert to the same unit before comparing.') },
          { type: 'chain', title: q('Cách đo và so sánh độ dài', 'How to measure and compare'), items: [
            { text: q('Đặt một đầu vật đúng vạch 0 của thước.', 'Line one end up with mark 0.'), svg: figChainZero, alt: q('Thanh xanh đặt từ vạch 0 tới vạch 6 trên thước.', 'Green bar placed from 0 to 6 on a ruler.') },
            { text: q('Bút dùng cm, bàn dùng dm, cửa dùng m.', 'Pencils use cm, desks dm, doors m.'), svg: figChainUnits, alt: q('Ba thẻ ghép đôi: cm với bút chì, dm với bàn học, m với cửa lớp.', 'Three cards pairing cm with pencil, dm with desk, m with door.') },
            { text: q('Đổi về cùng đơn vị rồi mới so sánh.', 'Use the same unit before comparing.'), svg: figChainSame, alt: q('Khung chữ nhắc đổi về cùng đơn vị.', 'Box reminding to use the same unit.') }
          ] },
          { type: 'check', question: {
            id: 'w-dm-cm', type: 'mcq',
            prompt: q('Băng giấy gồm 3 đoạn, mỗi đoạn 1 dm. Đổi ra cm là bao nhiêu?', 'A paper strip has three 1 dm pieces. How many cm is that?'),
            figure: { svg: figThreeDm, alt: q('Ba đoạn bằng nhau, mỗi đoạn ghi 1 dm, bên dưới ghi dấu hỏi cm.', 'Three equal 1 dm strips with a question mark in cm below.') },
            options: [
              { text: q('13 cm', '13 cm'), svg: badge('13 cm'), alt: q('Thẻ ghi 13 cm.', 'Card showing 13 cm.'), feedback: q('Mỗi đoạn 1 dm dài 10 cm. Con đếm thêm 10 cho từng đoạn trong hình nhé.', 'Each 1 dm piece is 10 cm. Count in tens for each piece in the picture.') },
              { text: q('30 cm', '30 cm'), svg: badge('30 cm'), alt: q('Thẻ ghi 30 cm.', 'Card showing 30 cm.'), correct: true, feedback: q('Đúng rồi. Ba đoạn 10 cm ghép lại dài 30 cm.', 'Right. Three strips of 10 cm make 30 cm.') },
              { text: q('300 cm', '300 cm'), svg: badge('300 cm'), alt: q('Thẻ ghi 300 cm.', 'Card showing 300 cm.'), feedback: q('1 m mới bằng 100 cm, còn 1 dm chỉ bằng 10 cm. Con đếm lại ba đoạn nhé.', '1 m is 100 cm, while 1 dm is 10 cm. Count the three strips again.') }
            ],
            explain: q('1 dm bằng 10 cm, nên 3 dm là 10 cộng 10 cộng 10 bằng 30 cm.', '1 dm is 10 cm, so 3 dm is 10 plus 10 plus 10, which makes 30 cm.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô tóm tắt: 1 dm bằng 10 cm, 1 m bằng 10 dm bằng 100 cm, 1 km bằng 1 000 m, đo từ vạch 0.', 'Four summary boxes: 1 dm = 10 cm, 1 m = 10 dm = 100 cm, 1 km = 1,000 m, start at 0.') },
        keyPoints: [
          { text: q('1 dm bằng 10 cm.', '1 dm equals 10 cm.'), svg: kpDm, alt: q('1 dm bằng 10 cm.', '1 dm equals 10 cm.') },
          { text: q('1 m bằng 10 dm.', '1 m equals 10 dm.'), svg: kpM, alt: q('1 m bằng 10 dm.', '1 m equals 10 dm.') },
          { text: q('1 km bằng 1 000 m.', '1 km equals 1,000 m.'), svg: kpKm, alt: q('1 km bằng 1 000 m.', '1 km equals 1,000 m.') },
          { text: q('Đo từ vạch 0.', 'Measure from mark 0.'), svg: kpZero, alt: q('Vật đặt từ vạch 0 trên thước.', 'Object lined up with 0 on a ruler.') }
        ],
        links: [
          { lesson: 'm2-add-sub-100', note: q('Dùng phép cộng, trừ trong phạm vi 100 để tính tổng hoặc hiệu hai độ dài cùng đơn vị.', 'Use adding and subtracting up to 100 for lengths in the same unit.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-compare-err', type: 'mcq', kind: 'find-error',
            prompt: q('Bi nói băng 40 cm dài hơn dây 1 m. Bi nói đúng không?', 'Bi says a 40 cm ribbon is longer than a 1 m rope. Is Bi right?'),
            figure: { svg: figCompareErr, alt: q('Hai thẻ ghi độ dài: thẻ trái 40 cm, thẻ phải 1 m.', 'Two length cards: 40 cm on the left and 1 m on the right.') },
            options: [
              { text: q('Đúng, 40 lớn hơn', 'Yes, 40 is bigger'), svg: badge('40 cm', '40 cm', AMBER), alt: q('Thẻ 40 cm.', 'Card 40 cm.'), feedback: q('Hai số đang khác đơn vị. Con đổi 1 m ra cm trước rồi so với 40 cm nhé.', 'The units are different. Convert 1 m into cm first, then compare with 40 cm.') },
              { text: q('Sai, 1 m dài hơn', 'No, 1 m is longer'), svg: badge('1 m', '1 m', BLUE), alt: q('Thẻ 1 m.', 'Card 1 m.'), correct: true, feedback: q('Đúng rồi. 1 m bằng 100 cm, dài hơn 40 cm nên Bi nói sai.', 'Right. 1 m equals 100 cm, which is longer than 40 cm, so Bi is wrong.') },
              { text: q('Hai đoạn bằng nhau', 'Both are equal'), svg: badge('40 = 1', '40 = 1', '#64748b'), alt: q('Thẻ hai đoạn bằng nhau.', 'Card showing equal lengths.'), feedback: q('1 m bằng bao nhiêu cm nhỉ? Con so số đó với 40 cm xem có bằng nhau không.', 'How many cm make 1 m? Compare that number with 40 cm.') }
            ],
            explain: q('Đổi cùng đơn vị: 1 m bằng 100 cm, lớn hơn 40 cm nên dây 1 m dài hơn.', 'In the same unit, 1 m is 100 cm, which is more than 40 cm, so 1 m is longer.') },
          { id: 'p-shift-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Tẩy ở vạch 0 tới 4. Dịch phải 2 cm, đầu phải ở đâu?', 'An eraser sits from 0 to 4 cm. Slide it right 2 cm; where is its right end?'),
            figure: { svg: figShift, alt: q('Thước 0 đến 10 cm, cục tẩy nằm từ vạch 0 đến 4, có mũi tên dịch sang phải 2 cm.', 'Ruler 0 to 10 cm, eraser from 0 to 4, arrow sliding right by 2 cm.') },
            options: [
              { text: q('Vạch 4 cm', 'Mark 4 cm'), svg: badge('4 cm'), alt: q('Thẻ 4 cm.', 'Card 4 cm.'), feedback: q('Cả cục tẩy đều trượt sang phải 2 cm. Đầu phải có đứng yên ở vạch 4 không?', 'The whole eraser slides right by 2 cm. Does the right end stay at 4?') },
              { text: q('Vạch 2 cm', 'Mark 2 cm'), svg: badge('2 cm'), alt: q('Thẻ 2 cm.', 'Card 2 cm.'), feedback: q('Đầu trái mới trượt tới vạch 2. Con đếm tiếp độ dài tẩy để tìm đầu phải nhé.', 'The left end moves to 2. Count on the eraser length to find the right end.') },
              { text: q('Vạch 6 cm', 'Mark 6 cm'), svg: badge('6 cm'), alt: q('Thẻ 6 cm.', 'Card 6 cm.'), correct: true, feedback: q('Đúng rồi. Đầu phải trượt từ vạch 4 thêm 2 cm tới vạch 6 cm.', 'Right. The right end moves from 4 plus 2 cm to mark 6 cm.') }
            ],
            explain: q('Dịch sang phải 2 cm thì đầu phải từ vạch 4 tới vạch 4 cộng 2 bằng 6 cm.', 'Sliding right by 2 cm moves the right end from 4 to 4 plus 2, or 6 cm.') },
          { id: 'p-rope-add', type: 'mcq', kind: 'compute',
            prompt: q('Dây xanh 28 dm, dây vàng 15 dm. Cả hai dây dài bao nhiêu?', 'A blue rope is 28 dm and a yellow rope is 15 dm. What is their total?'),
            figure: { svg: figRopeAdd, alt: q('Đoạn xanh 28 dm nối tiếp đoạn vàng 15 dm, bên dưới ghi dấu hỏi dm.', 'Blue 28 dm bar joined to yellow 15 dm bar, with question mark dm below.') },
            options: [
              { text: q('43 dm', '43 dm'), svg: badge('43 dm'), alt: q('Thẻ 43 dm.', 'Card 43 dm.'), correct: true, feedback: q('Đúng rồi. 28 cộng 15 bằng 43 dm.', 'Right. 28 plus 15 equals 43 dm.') },
              { text: q('33 dm', '33 dm'), svg: badge('33 dm'), alt: q('Thẻ 33 dm.', 'Card 33 dm.'), feedback: q('8 cộng 5 bằng 13, nhớ 1 sang hàng chục. Con cộng lại hàng chục nhé.', '8 plus 5 is 13, so carry 1 to the tens. Add the tens again.') },
              { text: q('13 dm', '13 dm'), svg: badge('13 dm'), alt: q('Thẻ 13 dm.', 'Card 13 dm.'), feedback: q('Đề hỏi tổng độ dài cả hai dây nối lại. Con dùng phép cộng hay trừ nhỉ?', 'The question asks for both ropes together. Should you add or subtract?') }
            ],
            explain: q('Hai dây cùng đơn vị dm nên tổng độ dài là 28 cộng 15 bằng 43 dm.', 'Both are in dm, so the total length is 28 plus 15, which is 43 dm.') },
          { id: 'p-road-sub', type: 'mcq', kind: 'connect',
            prompt: q('Đường tới nhà ngoại dài 500 m. Đã đi 200 m, còn lại bao nhiêu?', 'The road to Grandma is 500 m. After walking 200 m, how much is left?'),
            figure: { svg: figRoadSub, alt: q('Đoạn đường 500 m chia hai phần: đã đi 200 m và phần còn lại ghi dấu hỏi m.', 'A 500 m path split into 200 m walked and question mark m left.') },
            options: [
              { text: q('700 m', '700 m'), svg: badge('700 m'), alt: q('Thẻ 700 m.', 'Card 700 m.'), feedback: q('Đi được một đoạn rồi thì quãng còn lại phải ngắn hơn 500 m chứ nhỉ?', 'After walking part of the way, the remaining distance must be less than 500 m.') },
              { text: q('300 m', '300 m'), svg: badge('300 m'), alt: q('Thẻ 300 m.', 'Card 300 m.'), correct: true, feedback: q('Đúng rồi. 500 trừ 200 bằng 300 m.', 'Right. 500 minus 200 equals 300 m.') },
              { text: q('200 m', '200 m'), svg: badge('200 m'), alt: q('Thẻ 200 m.', 'Card 200 m.'), feedback: q('200 m là đoạn đã đi rồi. Con lấy cả đoạn đường trừ đi phần đã đi nhé.', '200 m is the part already walked. Subtract that from the whole path.') }
            ],
            explain: q('Quãng đường còn lại là 500 trừ 200 bằng 300 m.', 'The distance left is 500 minus 200, which is 300 m.') }
        ]
      },
      apply: {
        intro: q('Chọn đơn vị đo hợp lí cho đồ vật và quãng đường quanh con.', 'Pick sensible units for objects and roads around you.'),
        questions: [
          { id: 'a-desk-unit', type: 'mcq', kind: 'real-world',
            prompt: q('Bàn học lớp 2 cao khoảng 6 đơn vị nào thì hợp lí?', 'How tall is a Grade 2 desk: 6 of which unit?'),
            figure: { svg: figDesk, alt: q('Chiếc bàn học sinh có mũi tên đo chiều cao ghi 6 và dấu hỏi.', 'School desk with a height arrow labelled 6 and a question mark.') },
            options: [
              { text: q('6 cm', '6 cm'), svg: badge('6 cm'), alt: q('Thẻ 6 cm.', 'Card 6 cm.'), feedback: q('6 cm còn ngắn hơn cả cây bút chì. Bàn học có thấp như vậy không?', '6 cm is shorter than a pencil. Could a school desk be that tiny?') },
              { text: q('6 dm', '6 dm'), svg: badge('6 dm'), alt: q('Thẻ 6 dm.', 'Card 6 dm.'), correct: true, feedback: q('Đúng rồi. 6 dm bằng 60 cm, đúng tầm cao bàn học của học sinh lớp 2.', 'Right. 6 dm is 60 cm, just the right height for a Grade 2 desk.') },
              { text: q('6 m', '6 m'), svg: badge('6 m'), alt: q('Thẻ 6 m.', 'Card 6 m.'), feedback: q('6 m cao hơn cả bức tường lớp học. Con chọn đơn vị vừa hơn nhé.', '6 m is taller than a classroom wall. Pick a more fitting unit.') }
            ],
            explain: q('Bàn học lớp 2 cao khoảng 6 dm (tức 60 cm).', 'A Grade 2 desk is about 6 dm (60 cm) tall.') },
          { id: 'a-town-km', type: 'mcq', kind: 'real-world',
            prompt: q('Đường từ xã A sang xã B dài 4 đơn vị nào thì hợp lí?', 'How long is the road between the towns: 4 of which unit?'),
            figure: { svg: figTowns, alt: q('Con đường nối xã A và xã B, ở giữa ghi 4 và dấu hỏi.', 'Road connecting Town A and Town B labelled 4 and a question mark.') },
            options: [
              { text: q('4 dm', '4 dm'), svg: badge('4 dm'), alt: q('Thẻ 4 dm.', 'Card 4 dm.'), feedback: q('4 dm chỉ bằng chiều rộng mặt bàn học. Hai xã có gần như vậy không?', '4 dm is only as wide as a desk. Are two towns that close?') },
              { text: q('4 m', '4 m'), svg: badge('4 m'), alt: q('Thẻ 4 m.', 'Card 4 m.'), feedback: q('4 m chỉ bằng bề ngang một căn phòng. Đường nối hai xã dài hơn nhiều.', '4 m is just across one room. A road between towns is much longer.') },
              { text: q('4 km', '4 km'), svg: badge('4 km'), alt: q('Thẻ 4 km.', 'Card 4 km.'), correct: true, feedback: q('Đúng rồi. Quãng đường giữa hai xã thường đo bằng ki-lô-mét: 4 km.', 'Right. Roads between towns are measured in kilometres: 4 km.') }
            ],
            explain: q('Quãng đường dài giữa hai xã được đo bằng ki-lô-mét, nên là 4 km.', 'Long roads between towns are measured in kilometres, so 4 km fits.') }
        ],
        mission: q('Con dùng thước đặt đúng vạch 0 đo chiều dài quyển vở của mình nhé.', 'Line your ruler up at 0 and measure the length of your notebook.')
      },
      review: {
        cards: [
          { id: 'c-dm', front: q('1 dm bằng bao nhiêu cm?', 'How many cm make 1 dm?'), back: q('1 dm bằng 10 cm.', '1 dm equals 10 cm.'), figure: { svg: kpDm, alt: q('1 dm bằng 10 cm.', '1 dm equals 10 cm.') } },
          { id: 'c-m', front: q('1 m bằng mấy dm và mấy cm?', 'How many dm and cm make 1 m?'), back: q('1 m bằng 10 dm và bằng 100 cm.', '1 m equals 10 dm and 100 cm.'), figure: { svg: kpM, alt: q('1 m bằng 10 dm.', '1 m equals 10 dm.') } },
          { id: 'c-km', front: q('1 km bằng bao nhiêu m?', 'How many m make 1 km?'), back: q('1 km bằng 1 000 m.', '1 km equals 1,000 m.'), figure: { svg: kpKm, alt: q('1 km bằng 1 000 m.', '1 km equals 1,000 m.') } },
          { id: 'c-zero', front: q('Khi dùng thước đo, đặt đầu vật ở vạch nào?', 'Which mark should one end touch when measuring?'), back: q('Đặt một đầu vật trùng vạch 0 của thước.', 'Line one end up with mark 0 on the ruler.'), figure: { svg: kpZero, alt: q('Vật đặt từ vạch 0 trên thước.', 'Object lined up at 0 on a ruler.') } },
          { id: 'c-compare', front: q('Muốn so hai độ dài khác đơn vị, làm gì trước?', 'What do you do first to compare two different units?'), back: q('Đổi cả hai về cùng một đơn vị rồi mới so.', 'Convert both to the same unit before comparing.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
