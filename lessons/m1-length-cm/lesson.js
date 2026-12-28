/* [Gemini] m1-length-cm · Dài hơn, ngắn hơn và xăng-ti-mét (grade 1, Toán).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), chủ đề "Độ dài và đo độ dài".
 * Tên bài, số bài và cách diễn đạt chi tiết chưa đối chiếu với sách giáo khoa Toán 1 (Kết nối tri thức).
 * Viết cho học sinh 6–7 tuổi chưa đọc trôi: máy đọc to mọi màn hình, mỗi câu có đúng 2 thẻ đáp án có hình.
 * Trong mỗi hình, 1 cm luôn ứng với đúng 32 đơn vị SVG (vạch 0..10 cách đều); hình thước trên màn hình chỉ là hình vẽ,
 * chưa bằng 1 cm thật ngoài đời. Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var A = KL.widgets['m1-length-cm/ruler'].art;
  var INK = '#1e293b', GREY = '#475569', BLUE = '#2563eb', GREEN = '#15803d', ORANGE = '#ea580c', RED = '#dc2626';
  var STEP = 32, X0 = 40;

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function numCard(label) { return pic(T(80, 72, label, label, { size: 38, weight: 800, fill: INK })); }

  function paperClip(x0, y, lenCm, step) {
    var w = lenCm * step;
    return '<g class="obj-clip" data-x0="' + x0 + '" data-x1="' + (x0 + w) + '" data-cm="' + lenCm + '">' +
      '<rect x="' + x0 + '" y="' + (y - 12) + '" width="' + w + '" height="24" rx="12" fill="none" stroke="#475569" stroke-width="5"/>' +
      '<rect x="' + (x0 + 18) + '" y="' + (y - 6) + '" width="' + (w - 30) + '" height="12" rx="6" fill="none" stroke="#64748b" stroke-width="3.5"/>' +
      '</g>';
  }

  function rubber(x0, y, lenCm, step) {
    var w = lenCm * step;
    return '<g class="obj-rubber" data-x0="' + x0 + '" data-x1="' + (x0 + w) + '" data-cm="' + lenCm + '">' +
      '<rect x="' + x0 + '" y="' + (y - 11) + '" width="' + Math.round(w * 0.65) + '" height="22" rx="4" fill="#f9a8d4" stroke="#9d174d" stroke-width="2.4"/>' +
      '<rect x="' + (x0 + Math.round(w * 0.65) - 3) + '" y="' + (y - 11) + '" width="' + (w - Math.round(w * 0.65) + 3) + '" height="22" rx="4" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.4"/>' +
      '</g>';
  }

  function leaf(x0, y, lenCm, step) {
    var w = lenCm * step;
    var mid = x0 + w / 2;
    return '<g class="obj-leaf" data-x0="' + x0 + '" data-x1="' + (x0 + w) + '" data-cm="' + lenCm + '">' +
      '<path d="M' + x0 + ',' + y + ' Q' + mid + ',' + (y - 24) + ' ' + (x0 + w) + ',' + y + ' Q' + mid + ',' + (y + 24) + ' ' + x0 + ',' + y + ' Z" fill="#4ade80" stroke="#15803d" stroke-width="2.6"/>' +
      '<line x1="' + x0 + '" y1="' + y + '" x2="' + (x0 + w) + '" y2="' + y + '" stroke="#166534" stroke-width="2.2"/>' +
      '</g>';
  }

  function brush(x0, y, lenCm, step) {
    var w = lenCm * step;
    var tip = 34;
    return '<g class="obj-brush" data-x0="' + x0 + '" data-x1="' + (x0 + w) + '" data-cm="' + lenCm + '">' +
      '<rect x="' + x0 + '" y="' + (y - 7) + '" width="' + (w - tip - 12) + '" height="14" rx="5" fill="#f59e0b" stroke="#92400e" stroke-width="2.2"/>' +
      '<rect x="' + (x0 + w - tip - 14) + '" y="' + (y - 8) + '" width="16" height="16" rx="2" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>' +
      '<path d="M' + (x0 + w - tip) + ',' + (y - 8) + ' Q' + (x0 + w - 10) + ',' + (y - 12) + ' ' + (x0 + w) + ',' + y + ' Q' + (x0 + w - 10) + ',' + (y + 12) + ' ' + (x0 + w - tip) + ',' + (y + 8) + ' Z" fill="#1e293b"/>' +
      '</g>';
  }

  function pencilCase(x0, y, lenCm, step) {
    var w = lenCm * step;
    return '<g class="obj-case" data-x0="' + x0 + '" data-x1="' + (x0 + w) + '" data-cm="' + lenCm + '">' +
      '<rect x="' + x0 + '" y="' + (y - 16) + '" width="' + w + '" height="32" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="2.8"/>' +
      '<line x1="' + (x0 + 12) + '" y1="' + (y - 6) + '" x2="' + (x0 + w - 12) + '" y2="' + (y - 6) + '" stroke="#3b82f6" stroke-width="2.4" stroke-dasharray="6 4"/>' +
      '</g>';
  }

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: two staggered pencils (yellow 6 units from 40..232, blue 4 units from 128..256)
  var figHook = card(
    A.pencil(40, 62, 6, STEP, '#eab308', 'obj-yellow-pencil') +
    A.pencil(128, 128, 4, STEP, '#2563eb', 'obj-blue-pencil') +
    T(336, 102, '?', '?', { size: 50, weight: 800, fill: BLUE }), 186);

  // Why Chain 1: align one end + hand spans differ
  var chainAlign = card(
    '<line x1="56" y1="22" x2="56" y2="140" stroke="#2563eb" stroke-width="3" stroke-dasharray="6 4"/>' +
    A.pencil(56, 58, 7, STEP, '#f59e0b', 'obj-top') +
    A.pencil(56, 114, 5, STEP, '#16a34a', 'obj-bot') +
    T(200, 176, 'Đặt bằng một đầu', 'Line up one end', { size: 26, weight: 800, fill: INK }), 212);

  var chainHand = card(
    '<rect x="34" y="96" width="332" height="14" rx="4" fill="#d97706" stroke="#92400e" stroke-width="2"/>' +
    A.handSpan(98, 60, 1.05, '#fcd9b6') + A.handSpan(200, 60, 1.05, '#fcd9b6') + A.handSpan(302, 60, 1.05, '#fcd9b6') +
    A.handSpan(72, 146, 0.72, '#fde68a') + A.handSpan(136, 146, 0.72, '#fde68a') + A.handSpan(200, 146, 0.72, '#fde68a') + A.handSpan(264, 146, 0.72, '#fde68a') + A.handSpan(328, 146, 0.72, '#fde68a') +
    T(200, 194, 'Gang tay mỗi người khác', 'Hand spans differ', { size: 24, weight: 800, fill: INK }), 226);

  // Check 1 (w-align): two paper strips aligned on the left (orange 5 units, green 8 units)
  var figCheckAlign = card(
    '<line x1="48" y1="24" x2="48" y2="156" stroke="#2563eb" stroke-width="3" stroke-dasharray="6 4"/>' +
    '<g class="obj-orange-strip" data-x0="48" data-x1="208" data-cm="5"><rect x="48" y="42" width="160" height="32" rx="6" fill="#fb923c" stroke="#9a3412" stroke-width="2.6"/></g>' +
    '<g class="obj-green-strip" data-x0="48" data-x1="304" data-cm="8"><rect x="48" y="106" width="256" height="32" rx="6" fill="#22c55e" stroke="#14532d" stroke-width="2.6"/></g>' +
    T(354, 98, '?', '?', { size: 46, weight: 800, fill: BLUE }), 180);

  // Why Chain 2: cm ruler + start at 0 (2 cm rubber — 2 cm not used in any question)
  var chainCm = card(
    A.ruler(X0, 96, STEP, 10) +
    '<line x1="' + X0 + '" y1="62" x2="' + (X0 + STEP) + '" y2="62" stroke="#dc2626" stroke-width="4"/>' +
    '<line x1="' + X0 + '" y1="54" x2="' + X0 + '" y2="96" stroke="#dc2626" stroke-width="2.5"/>' +
    '<line x1="' + (X0 + STEP) + '" y1="54" x2="' + (X0 + STEP) + '" y2="96" stroke="#dc2626" stroke-width="2.5"/>' +
    T(200, 44, '1 cm trên thước vẽ', '1 cm on drawn ruler', { size: 26, weight: 800, fill: RED }), 170);

  var chainZero = card(
    '<line x1="' + X0 + '" y1="30" x2="' + X0 + '" y2="96" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5 4"/>' +
    rubber(X0, 68, 2, STEP) +
    A.ruler(X0, 96, STEP, 10) +
    T(236, 56, 'Từ 0 tới 2: 2 cm', '0 to 2: 2 cm', { size: 24, weight: 800, fill: GREEN }), 170);

  // Check 2 (w-read): paper clip from 0 to 6 cm
  var figCheckRead = card(
    paperClip(X0, 70, 6, STEP) +
    A.ruler(X0, 102, STEP, 10) +
    T(324, 68, '?', '?', { size: 48, weight: 800, fill: BLUE }), 176);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = b(14, 14) + '<line x1="36" y1="32" x2="36" y2="104" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="4 3"/>' +
      '<rect x="36" y="42" width="124" height="16" rx="4" fill="#f59e0b"/>' + '<rect x="36" y="74" width="84" height="16" rx="4" fill="#22c55e"/>' +
      T(104, 148, 'Xếp bằng đầu', 'Line up ends', { size: 22, weight: 800, fill: INK });
    s += b(206, 14) + A.handSpan(264, 72, 0.85, '#fcd9b6') + A.handSpan(332, 76, 0.62, '#fde68a') +
      T(296, 148, 'Gang tay khác', 'Hands differ', { size: 22, weight: 800, fill: INK });
    s += b(14, 204) + A.ruler(36, 246, 26, 5, { margin: 10 }) +
      T(104, 340, 'Thước đo cm', 'cm ruler', { size: 22, weight: 800, fill: INK });
    s += b(206, 204) + '<line x1="234" y1="224" x2="234" y2="294" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="4 3"/>' +
      rubber(234, 246, 3, 28) + A.ruler(234, 266, 28, 4, { margin: 10 }) +
      T(296, 340, 'Đặt ở vạch 0', 'Start at 0', { size: 22, weight: 800, fill: RED });
    return card(s, 396);
  })();

  var kpAlign = card('<line x1="38" y1="36" x2="38" y2="146" stroke="#2563eb" stroke-width="3" stroke-dasharray="5 4"/><rect x="38" y="52" width="136" height="22" rx="5" fill="#f59e0b"/><rect x="38" y="100" width="90" height="22" rx="5" fill="#22c55e"/>' + T(292, 92, 'Xếp bằng đầu', 'Line up ends', { size: 24, weight: 800, fill: BLUE }) + T(292, 146, 'để so sánh', 'to compare', { size: 24, weight: 800, fill: INK }), 190);
  var kpHand = card(A.handSpan(78, 96, 0.95, '#fcd9b6') + A.handSpan(154, 102, 0.68, '#fde68a') + T(296, 92, 'Gang tay', 'Hand spans', { size: 24, weight: 800, fill: ORANGE }) + T(296, 146, 'mỗi người khác', 'differ', { size: 24, weight: 800, fill: INK }), 190);
  var kpRuler = card(A.ruler(32, 74, 32, 4, { margin: 12 }) + T(296, 92, 'Thước đo', 'A ruler gives', { size: 24, weight: 800, fill: GREEN }) + T(296, 146, 'ra cùng số', 'same length', { size: 24, weight: 800, fill: INK }), 190);
  var kpZero = card('<line x1="42" y1="36" x2="42" y2="112" stroke="#dc2626" stroke-width="3" stroke-dasharray="5 4"/>' + rubber(42, 74, 3, 34) + A.ruler(42, 102, 34, 4, { margin: 12 }) + T(304, 92, 'Đặt đầu', 'Always start', { size: 24, weight: 800, fill: RED }) + T(304, 146, 'đúng vạch 0', 'at the 0 mark', { size: 24, weight: 800, fill: INK }), 190);

  // Practice 1 (compute): an 8 cm ribbon, 3 cm is cut off
  var figP1 = card(
    A.stick(X0, 72, 8, STEP, '#f472b6', 'obj-stick') +
    A.ruler(X0, 102, STEP, 10) +
    T(344, 68, '?', '?', { size: 46, weight: 800, fill: BLUE }), 176);

  // Practice 2 (find-error): green leaf placed from 1 to 8 cm (no red mark on error)
  var figP2 = card(
    leaf(X0 + STEP, 66, 7, STEP) +
    A.ruler(X0, 102, STEP, 10), 176);

  // Practice 3 (what-if): desk with dad's hand span and An's hand span
  var figP3 = card(
    '<rect x="34" y="96" width="332" height="16" rx="4" fill="#d97706" stroke="#92400e" stroke-width="2.4"/>' +
    A.handSpan(120, 62, 1.15, '#fcd9b6') +
    A.handSpan(240, 68, 0.72, '#fde68a') +
    T(330, 66, '?', '?', { size: 46, weight: 800, fill: BLUE }) +
    T(120, 152, 'Tay bố', 'Dad', { size: 24, weight: 800, fill: INK }) +
    T(240, 152, 'Tay An', 'An', { size: 24, weight: 800, fill: INK }), 186);

  // Practice 4 (connect): crayon 7 cm and rubber 4 cm aligned at 0
  var figP4 = card(
    A.crayon(X0, 48, 7, STEP, '#ef4444', 'obj-crayon') +
    rubber(X0, 88, 4, STEP) +
    A.ruler(X0, 114, STEP, 10), 186);

  // Apply 1 (real-world): pencil case 10 cm and paintbrush 9 cm aligned at 0
  var figA1 = card(
    pencilCase(X0, 50, 10, STEP) +
    brush(X0, 96, 9, STEP) +
    A.ruler(X0, 122, STEP, 10), 192);

  // Apply 2 (real-world): plastic ruler with wide extra margin before 0; two grey arrows (edge vs 0)
  var figA2 = card(
    A.ruler(76, 104, 28, 10, { margin: 48 }) +
    arrow(28, 42, 28, 96, GREY, 5) +
    arrow(76, 42, 76, 96, GREY, 5) +
    T(200, 48, '?', '?', { size: 46, weight: 800, fill: BLUE }), 176);

  /* ---------- Option Pictures (160 x 120) ---------- */
  var optAlignEnds = pic('<line x1="28" y1="22" x2="28" y2="98" stroke="#475569" stroke-width="3" stroke-dasharray="5 4"/><rect x="28" y="34" width="104" height="18" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="2"/><rect x="28" y="68" width="76" height="18" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>');
  var optFarEnd = pic('<rect x="18" y="34" width="90" height="18" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="2"/><rect x="64" y="68" width="72" height="18" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>' + arrow(136, 28, 136, 62, GREY, 4.5));
  var optOrangeStrip = pic('<rect x="24" y="44" width="112" height="32" rx="6" fill="#fb923c" stroke="#9a3412" stroke-width="2.6"/>');
  var optGreenStrip = pic('<rect x="24" y="44" width="112" height="32" rx="6" fill="#22c55e" stroke="#14532d" stroke-width="2.6"/>');
  var optWrongZero = pic(A.ruler(42, 60, 26, 3, { margin: 16 }) + '<path d="M116,22 L138,44 M138,22 L116,44" stroke="#475569" stroke-width="5" stroke-linecap="round"/>');
  var optRightEight = pic(A.ruler(42, 60, 26, 3, { margin: 16 }) + '<path d="M114,34 l8,10 l18,-22" fill="none" stroke="#475569" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>');
  var optBigHand = pic(A.handSpan(80, 62, 1.7, '#fcd9b6'));
  var optSmallHand = pic(A.handSpan(80, 64, 0.95, '#fde68a'));
  var optRubber = pic(rubber(32, 60, 3, 32));
  var optCrayon = pic(A.crayon(24, 60, 3.5, 32, '#ef4444'));
  var optNoFit = pic('<rect x="18" y="42" width="104" height="36" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><rect x="24" y="54" width="122" height="12" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>');
  var optFit = pic('<rect x="18" y="42" width="124" height="36" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><rect x="28" y="54" width="102" height="12" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>');
  var optAtZero = pic(A.ruler(58, 62, 28, 3, { margin: 38 }) + arrow(58, 18, 58, 56, GREY, 4.5));
  var optAtEdge = pic(A.ruler(58, 62, 28, 3, { margin: 38 }) + arrow(20, 18, 20, 56, GREY, 4.5));

  var lesson = {
    id: 'm1-length-cm',
    version: 1,
    minutes: 15,
    summary: q('Xếp bằng đầu để so độ dài và đặt đúng vạch 0 khi đo theo cm.', 'Line up ends to compare lengths and start at 0 to measure in cm.'),
    terms: [
      { vi: 'dài hơn', en: 'longer', note: q('Khi xếp bằng một đầu, vật nhô ra xa hơn là dài hơn.', 'When one end lines up, the object sticking out further is longer.') },
      { vi: 'ngắn hơn', en: 'shorter', note: q('Khi xếp bằng một đầu, vật kết thúc sớm hơn là ngắn hơn.', 'When one end lines up, the object ending sooner is shorter.') },
      { vi: 'xăng-ti-mét', en: 'centimetre', note: q('Đơn vị đo độ dài viết tắt là cm. Thước trên màn hình là thước vẽ minh hoạ.', 'A unit of length written cm. The ruler on screen is a drawing, not real cm.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Dài hơn ngắn hơn và xăng-ti-mét Toán lớp 1', 'Longer, shorter and centimetres Grade 1 (Vietnamese)'), url: searchUrl('toán lớp 1 dài hơn ngắn hơn xăng ti mét') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Đo độ dài bằng thước xăng-ti-mét (tiếng Anh)', 'Measuring length in centimetres for kids'), url: searchUrl('measuring length in centimetres with a ruler grade 1') }
    ],
    steps: {
      hook: {
        scenario: q('Hai cây bút chì đặt lệch đầu nhau ở trên bàn.', 'Two pencils lie on the table with uneven ends.'),
        figure: { svg: figHook, alt: q('Bút chì vàng ở trên, bút chì xanh ở dưới đặt lệch sang phải.', 'A yellow pencil above and a blue pencil below shifted to the right.') },
        prompt: q('Làm sao biết chắc bút chì nào dài hơn?', 'How can you tell for sure which pencil is longer?'),
        options: [
          { text: q('Xếp bằng một đầu', 'Line up one end'), svg: optAlignEnds, alt: q('Hai thanh thẳng xếp bằng nhau ở đầu bên trái.', 'Two straight bars lined up at the left end.') },
          { text: q('Nhìn đầu nhô xa', 'Pick the far end'), svg: optFarEnd, alt: q('Hai thanh lệch đầu với mũi tên chỉ vào đầu nhô sang phải.', 'Two staggered bars with an arrow pointing to the far right end.') }
        ],
        answer: 0,
        reveal: q('Xếp hai bút song song, bằng một đầu rồi nhìn đầu kia mới biết chắc bút nào dài hơn.', 'Line up both pencils at one end first, then check the other end to be sure.')
      },
      explore: {
        intro: q('Thước trên màn hình là thước vẽ minh hoạ. Con tập đặt vạch 0 rồi đo nhé.', 'The ruler on screen is a drawing, not real cm. Practise lining up 0 and measuring.'),
        widget: 'm1-length-cm/ruler',
        tasks: [
          { id: 'align-read', text: q('Đưa đầu bút chì về vạch 0 rồi bấm Đọc số đo.', 'Move the pencil start to 0, then tap Read length.'), auto: true },
          { id: 'predict-longer', text: q('Mục Đoán trước: đoán bút dài hơn rồi bấm Xếp bằng đầu.', 'Predict tab: guess the longer pencil, then tap Line up ends.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('So sánh độ dài và đơn vị đo', 'Comparing length and units'), items: [
            { text: q('Đặt hai vật song song, bằng một đầu.', 'Place both objects side by side, lined up.'), svg: chainAlign, alt: q('Hai bút chì đặt song song có đầu bên trái thẳng hàng nhau.', 'Two pencils lined up evenly at their left ends.') },
            { text: q('Đo gang tay thì mỗi người mỗi khác.', 'Measuring with hand spans gives different numbers.'), svg: chainHand, alt: q('Bàn đo bằng gang tay to ít hơn gang tay nhỏ.', 'A desk measured with large hand spans versus small hand spans.') }
          ] },
          { type: 'check', question: {
            id: 'w-align', type: 'mcq',
            prompt: q('Hai băng giấy đã xếp bằng đầu trái. Băng nào dài hơn?', 'Two paper strips line up on the left. Which is longer?'),
            figure: { svg: figCheckAlign, alt: q('Băng giấy cam ở trên và băng giấy xanh ở dưới đều bắt đầu cùng một đường bên trái.', 'An orange strip above and a green strip below both starting on the same left line.') },
            options: [
              { text: q('Băng giấy màu cam', 'The orange strip'), svg: optOrangeStrip, alt: q('Một băng giấy màu cam.', 'An orange paper strip.'), feedback: q('Con nhìn đầu bên phải của hai băng giấy xem băng nào nhô ra xa hơn nhé.', 'Look at the right ends of both strips to see which reaches further.') },
              { text: q('Băng giấy màu xanh', 'The green strip'), svg: optGreenStrip, alt: q('Một băng giấy màu xanh.', 'A green paper strip.'), correct: true, feedback: q('Đúng rồi. Hai băng đã bằng đầu trái, băng xanh kéo dài xa hơn nên dài hơn.', 'Right. Both start at the same line, and the green strip reaches further.') }
            ],
            explain: q('Khi hai vật bằng một đầu, vật nhô ra xa hơn ở đầu kia là dài hơn.', 'When two objects line up at one end, the one reaching further is longer.')
          } },
          { type: 'callout', kind: 'myth', text: q('Đặt đầu vật vào vạch 1 sẽ đọc sai số đo. Luôn đặt đầu vật đúng vạch số 0.', 'Starting at 1 gives the wrong number. Always line up the start of the object with 0.') },
          { type: 'chain', title: q('Đo bằng thước xăng-ti-mét', 'Measuring with a centimetre ruler'), items: [
            { text: q('Thước vẽ chưa bằng 1 cm ngoài đời.', 'This drawn ruler is a picture, not real cm.'), svg: chainCm, alt: q('Thước vẽ từ 0 đến 10 có đánh dấu khoảng 1 xăng-ti-mét từ 0 đến 1.', 'A drawn 0 to 10 ruler highlighting the 1 centimetre gap from 0 to 1.') },
            { text: q('Đặt đầu đúng vạch 0, đọc đầu kia.', 'Line up with 0, then read the other end.'), svg: chainZero, alt: q('Cục tẩy đặt từ vạch 0 tới vạch 2 trên thước vẽ, dài 2 cm.', 'A rubber placed from 0 to 2 on the drawn ruler, measuring 2 cm.') }
          ] },
          { type: 'check', question: {
            id: 'w-read', type: 'mcq',
            prompt: q('Chiếc kẹp giấy trong hình dài mấy xăng-ti-mét?', 'How many centimetres long is the paper clip?'),
            figure: { svg: figCheckRead, alt: q('Chiếc kẹp giấy đặt dọc theo thước từ vạch 0 tới vạch 6.', 'A paper clip placed along the ruler from 0 to 6.') },
            options: [
              { text: q('6 cm', '6 cm'), svg: numCard('6 cm'), alt: q('Thẻ số 6 cm.', 'Card showing 6 cm.'), correct: true, feedback: q('Đúng rồi. Đầu kẹp giấy ở vạch 0 và đầu kia ở vạch 6 nên dài 6 cm.', 'Right. It starts at 0 and ends at 6, so it is 6 cm long.') },
              { text: q('7 cm', '7 cm'), svg: numCard('7 cm'), alt: q('Thẻ số 7 cm.', 'Card showing 7 cm.'), feedback: q('Con nhìn thẳng từ đầu bên phải kẹp giấy xuống vạch số trên thước nhé.', 'Look straight down from the right end of the paper clip to the ruler mark.') }
            ],
            explain: q('Khi đầu vật ở vạch 0, số ở đầu kia chính là độ dài theo cm.', 'When the start is at 0, the mark at the other end gives the length in cm.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: xếp bằng đầu, gang tay mỗi người khác, thước đo cm, đặt đầu ở vạch 0.', 'Four boxes: line up ends, hand spans differ, centimetre ruler, start at 0.') },
        keyPoints: [
          { text: q('Xếp bằng đầu để so.', 'Line up ends to compare.'), svg: kpAlign, alt: q('Hai thanh xếp bằng đầu bên trái.', 'Two bars lined up on the left.') },
          { text: q('Gang tay mỗi người khác.', 'Hand spans differ by person.'), svg: kpHand, alt: q('Gang tay to và gang tay nhỏ.', 'A big hand span and a small hand span.') },
          { text: q('Thước đo ra cùng số.', 'A ruler gives one number.'), svg: kpRuler, alt: q('Thước có các vạch xăng-ti-mét.', 'A ruler marked in centimetres.') },
          { text: q('Đặt đầu đúng vạch 0.', 'Always start at the 0 mark.'), svg: kpZero, alt: q('Đặt đầu vật ngay vạch 0.', 'Object lined up with 0.') }
        ],
        links: [
          { lesson: 'm1-numbers-10', note: q('Đọc đúng các số từ 0 đến 10 giúp con đọc đúng số đo trên thước.', 'Reading numbers 0 to 10 helps you read lengths on a ruler.') },
          { lesson: 'm1-compare', note: q('Đo được hai số cm rồi thì so sánh hai số để biết vật nào dài hơn.', 'Once you have two lengths in cm, compare the numbers to see which is longer.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-measure', type: 'mcq', kind: 'compute',
            prompt: q('Dải ruy băng 8 cm. Cắt bớt 3 cm. Còn mấy cm?', 'A ribbon is 8 cm. Cut off 3 cm. How many cm are left?'),
            figure: { svg: figP1, alt: q('Dải ruy băng hồng đặt dọc theo thước từ vạch 0 tới vạch 8.', 'A pink ribbon along the ruler from 0 to 8.') },
            options: [
              { text: q('3 cm', '3 cm'), svg: numCard('3 cm'), alt: q('Thẻ số 3 cm.', 'Card showing 3 cm.'), feedback: q('3 cm là đoạn nào: đoạn cắt đi hay đoạn còn lại?', 'Which piece is 3 cm: the one cut off or the one left?') },
              { text: q('5 cm', '5 cm'), svg: numCard('5 cm'), alt: q('Thẻ số 5 cm.', 'Card showing 5 cm.'), correct: true, feedback: q('Đúng rồi. 8 cm bớt 3 cm còn 5 cm.', 'Right. 8 cm take away 3 cm leaves 5 cm.') }
            ],
            explain: q('Từ vạch 8 lùi lại 3 khoảng thì tới vạch 5, nên còn 5 cm.', 'From 8, go back 3 spaces to reach 5, so 5 cm are left.') },
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Lá từ vạch 1 tới 8. Bin đọc 8 cm. Đúng không?', 'The leaf runs from 1 to 8. Bin reads 8 cm. Is Bin right?'),
            figure: { svg: figP2, alt: q('Chiếc lá xanh đặt trên thước, đầu trái ở vạch 1 và đầu phải ở vạch 8.', 'A green leaf on the ruler with its left end at 1 and right end at 8.') },
            options: [
              { text: q('Sai, lá ngắn hơn', 'No, it is shorter'), svg: optWrongZero, alt: q('Thước đo kèm dấu gạch chéo.', 'A ruler with a cross beside it.'), correct: true, feedback: q('Đúng rồi. Đầu lá ở vạch 1 nên lá ngắn hơn 8 cm. Con đặt lại về vạch 0.', 'Right. The leaf starts at 1, so it is shorter than 8 cm. Move it to 0.') },
              { text: q('Đúng 8 cm', 'Yes, 8 cm'), svg: optRightEight, alt: q('Thước đo kèm dấu tích.', 'A ruler with a tick beside it.'), feedback: q('Con nhìn đầu bên trái chiếc lá. Đầu lá đang ở vạch mấy?', 'Look at the left end of the leaf. Which mark is it at?') }
            ],
            explain: q('Chỉ khi đầu lá ở vạch 0 thì số ở đầu kia mới là độ dài.', 'The number at the far end is the length only when the leaf starts at 0.') },
          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Bố và An đo bàn bằng gang tay. Ai đếm nhiều hơn?', 'Dad and An measure a desk with hand spans. Who counts more?'),
            figure: { svg: figP3, alt: q('Mặt bàn với gang tay to của bố bên trái và gang tay nhỏ của An bên phải.', 'A desk with Dad’s big hand span on the left and An’s small hand span on the right.') },
            options: [
              { text: q('Bố, tay to hơn', 'Dad, bigger hand'), svg: optBigHand, alt: q('Một gang tay to.', 'A big hand span.'), feedback: q('Mỗi gang của bố dài hơn. Vậy cần nhiều gang hay ít gang để hết bàn?', 'Each of Dad’s spans is longer. Does the desk need more of them or fewer?') },
              { text: q('An, tay nhỏ hơn', 'An, smaller hand'), svg: optSmallHand, alt: q('Một gang tay nhỏ.', 'A small hand span.'), correct: true, feedback: q('Đúng rồi. Gang tay An ngắn hơn nên An phải đặt nhiều gang hơn.', 'Right. An’s hand span is shorter, so An needs more of them.') }
            ],
            explain: q('Gang tay mỗi người mỗi khác. Đo bằng thước cm thì ai đo cũng ra cùng số.', 'Hand spans differ from person to person. With a cm ruler everyone gets the same number.') },
          { id: 'p-compare', type: 'mcq', kind: 'connect',
            prompt: q('Bút sáp 7 cm, cục tẩy 4 cm. Vật nào ngắn hơn?', 'The crayon is 7 cm, the rubber is 4 cm. Which is shorter?'),
            figure: { svg: figP4, alt: q('Bút sáp đỏ dài từ 0 tới 7 và cục tẩy dài từ 0 tới 4 trên cùng thước vẽ.', 'A red crayon from 0 to 7 and a rubber from 0 to 4 on the same drawn ruler.') },
            options: [
              { text: q('Cục tẩy', 'The rubber'), svg: optRubber, alt: q('Một cục tẩy màu hồng xanh.', 'A pink and blue rubber.'), correct: true, feedback: q('Đúng rồi. 4 bé hơn 7 nên cục tẩy 4 cm ngắn hơn bút sáp 7 cm.', 'Right. 4 is less than 7, so the 4 cm rubber is shorter than the 7 cm crayon.') },
              { text: q('Bút sáp', 'The crayon'), svg: optCrayon, alt: q('Một cây bút sáp màu đỏ.', 'A red crayon.'), feedback: q('Con nhìn xem vật nào kết thúc gần vạch 0 hơn giữa 4 cm và 7 cm nhé.', 'Check which object ends closer to 0 between 4 cm and 7 cm.') }
            ],
            explain: q('Cùng đo bằng cm, số đo bé hơn thì vật ngắn hơn: 4 cm ngắn hơn 7 cm.', 'Measured in cm, the smaller number is shorter: 4 cm is shorter than 7 cm.') }
        ]
      },
      apply: {
        intro: q('Dùng thước cm để giải chuyện hằng ngày quanh con nhé.', 'Use centimetres to solve everyday questions around you.'),
        questions: [
          { id: 'a-box', type: 'mcq', kind: 'real-world',
            prompt: q('Hộp bút dài 10 cm. Cọ 9 cm có bỏ vừa không?', 'The pencil case is 10 cm. Will a 9 cm brush fit inside?'),
            figure: { svg: figA1, alt: q('Hộp bút dài từ 0 tới 10 và cây cọ vẽ dài từ 0 tới 9 trên thước vẽ.', 'A pencil case from 0 to 10 and a paintbrush from 0 to 9 on the drawn ruler.') },
            options: [
              { text: q('Không vừa hộp', 'Will not fit'), svg: optNoFit, alt: q('Cây cọ thò dài ra ngoài hộp bút.', 'A brush sticking out past the pencil case.'), feedback: q('Con so 9 cm với 10 cm xem cây cọ ngắn hơn hay dài hơn hộp bút nhé.', 'Compare 9 cm for the brush with 10 cm for the case to see which is shorter.') },
              { text: q('Bỏ vừa hộp', 'It fits well'), svg: optFit, alt: q('Cây cọ nằm gọn bên trong hộp bút.', 'A brush sitting neatly inside the pencil case.'), correct: true, feedback: q('Đúng rồi. Cây cọ 9 cm ngắn hơn hộp bút 10 cm nên bỏ vừa gọn.', 'Right. The 9 cm brush is shorter than the 10 cm case, so it fits.') }
            ],
            explain: q('9 cm ngắn hơn 10 cm nên cây cọ bỏ vừa vào trong hộp bút.', '9 cm is shorter than 10 cm, so the brush fits inside the pencil case.') },
          { id: 'a-ruler-edge', type: 'mcq', kind: 'real-world',
            prompt: q('Thước có phần thừa trước vạch 0. Con đặt vật ở đâu?', 'A ruler has extra plastic before 0. Where do you start?'),
            figure: { svg: figA2, alt: q('Thước nhựa có phần trống ở mép trái trước vạch 0, hai mũi tên chỉ mép thước và vạch 0.', 'A plastic ruler with a blank edge before 0, two arrows pointing to the edge and to 0.') },
            options: [
              { text: q('Từ vạch số 0', 'At the 0 mark'), svg: optAtZero, alt: q('Mũi tên chỉ đúng vào vạch số 0 trên thước.', 'An arrow pointing right at the 0 mark on the ruler.'), correct: true, feedback: q('Đúng rồi. Dù thước có phần nhựa thừa, con luôn đặt đầu vật đúng vạch 0.', 'Right. Even with extra plastic at the edge, always start at the 0 mark.') },
              { text: q('Từ mép thước', 'At ruler edge'), svg: optAtEdge, alt: q('Mũi tên chỉ vào mép nhựa bên trái ngoài vạch 0.', 'An arrow pointing to the outer left plastic edge.'), feedback: q('Phần nhựa trước vạch 0 không có vạch đo. Con cần đặt đầu vật ở vạch nào?', 'The plastic before 0 has no marks. Which mark should the object start at?') }
            ],
            explain: q('Nhiều thước nhựa có phần thừa trước số 0, nên luôn đặt đầu vật đúng vạch 0.', 'Many rulers have extra plastic before 0, so always line up with the 0 mark.') }
        ],
        mission: q('Con lấy một cây thước thật, đặt đầu cục tẩy ở vạch 0 rồi đọc xem cục tẩy dài mấy cm nhé.', 'Take a real ruler, place a rubber at 0 and read how many cm long it is.')
      },
      review: {
        cards: [
          { id: 'c-align', front: q('Muốn so hai cây bút, con đặt hai bút thế nào?', 'How should you place two pencils to compare them?'), back: q('Đặt song song, một đầu bằng nhau rồi nhìn đầu kia.', 'Place them side by side with one end lined up.'), figure: { svg: kpAlign, alt: q('Xếp bằng đầu để so sánh.', 'Line up ends to compare.') } },
          { id: 'c-hand', front: q('Vì sao đo bằng gang tay mỗi người ra số khác nhau?', 'Why do people get different counts using hand spans?'), back: q('Vì gang tay mỗi người dài ngắn khác nhau.', 'Because each person has a different hand span size.'), figure: { svg: kpHand, alt: q('Gang tay mỗi người khác.', 'Hand spans differ.') } },
          { id: 'c-cm', front: q('Đơn vị đo độ dài trên thước lớp 1 viết tắt là gì?', 'How is centimetre written on a ruler?'), back: q('Viết là cm, đọc là xăng-ti-mét.', 'Written cm, read as centimetres.'), figure: { svg: kpRuler, alt: q('Thước đo xăng-ti-mét.', 'Centimetre ruler.') } },
          { id: 'c-zero', front: q('Khi đo bằng thước, đầu vật phải đặt ở vạch nào?', 'Which mark on the ruler must the object start at?'), back: q('Đặt đúng vạch số 0, không đặt ở mép thước hay vạch 1.', 'Right at the 0 mark, not the edge or 1.'), figure: { svg: kpZero, alt: q('Đặt đầu đúng vạch 0.', 'Start at the 0 mark.') } },
          { id: 'c-compare', front: q('Biết hai độ dài theo cm, làm sao biết vật nào ngắn hơn?', 'Given two lengths in cm, how do you know which is shorter?'), back: q('Vật có số cm bé hơn là vật ngắn hơn.', 'The object with the smaller number of cm is shorter.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
