/* [Gemini] s1-road-safety · Đi bộ an toàn trên đường (grade 1, Tự nhiên và Xã hội).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), chủ đề "Cộng đồng địa phương".
 * Tên bài, số bài và thuật ngữ chi tiết chưa đối chiếu với sách giáo khoa Tự nhiên và Xã hội 1 (Kết nối tri thức).
 * Viết cho học sinh 6–7 tuổi chưa đọc trôi: máy đọc to mọi màn hình, mỗi câu có đúng 2 thẻ đáp án có hình.
 * An toàn bắt buộc: không câu nào cho bé tự qua đường một mình kể cả khi đèn xanh; mọi việc qua đường đều cùng người lớn;
 * giọng bình tĩnh, không vẽ tai nạn, không ghi số điện thoại khẩn cấp hay mức phạt; phân biệt rõ đèn người đi bộ với đèn xe;
 * xe đi bên phải theo quy tắc Việt Nam, không đè lên vạch kẻ.
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var A = KL.widgets['s1-road-safety/crossing'].art;
  var INK = '#1e293b', GREY = '#475569', SKIN = '#fcd9b6', LINE = '#9a3412';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function helmet(x, y, s, buckled) {
    var sc = s || 1;
    var strap = buckled
      ? '<path d="M-24,8 Q0,38 24,8" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/><rect x="-7" y="18" width="14" height="10" rx="3" fill="#2563eb"/>'
      : '<path d="M-24,8 L-30,36 M24,8 L30,36" fill="none" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M-36,8 Q-36,-34 0,-34 Q36,-34 36,8 Z" fill="#f59e0b" stroke="#92400e" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M-38,8 H42" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M-18,-22 Q0,-28 18,-22" fill="none" stroke="#fef3c7" stroke-width="4" stroke-linecap="round"/>' +
      strap + '</g>';
  }
  function ball(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>' +
      '<path d="M' + (x - r) + ',' + y + ' Q' + x + ',' + (y - r * 0.6) + ' ' + (x + r) + ',' + y + '" stroke="#fff" stroke-width="3" fill="none"/>';
  }

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: green pedestrian light, car still approaching from left, adult + child waiting on pavement with '?'
  var figHook = card(
    '<rect width="400" height="48" fill="#cbd5e1"/>' +
    '<rect y="48" width="400" height="114" fill="#334155"/>' +
    '<rect y="162" width="400" height="58" fill="#cbd5e1"/>' +
    '<line x1="12" y1="105" x2="146" y2="105" stroke="#fde047" stroke-width="3" stroke-dasharray="14 10"/>' +
    '<line x1="254" y1="105" x2="388" y2="105" stroke="#fde047" stroke-width="3" stroke-dasharray="14 10"/>' +
    '<rect x="160" y="56" width="80" height="10" rx="2" fill="#f8fafc"/>' +
    '<rect x="160" y="74" width="80" height="10" rx="2" fill="#f8fafc"/>' +
    '<rect x="160" y="92" width="80" height="10" rx="2" fill="#f8fafc"/>' +
    '<rect x="160" y="110" width="80" height="10" rx="2" fill="#f8fafc"/>' +
    '<rect x="160" y="128" width="80" height="10" rx="2" fill="#f8fafc"/>' +
    '<rect x="160" y="146" width="80" height="10" rx="2" fill="#f8fafc"/>' +
    A.pedSignal(286, 30, 'green', 0.78) +
    A.carTop(74, 134, 1, '#2563eb') +
    arrow(112, 134, 144, 134, '#fde047', 4) +
    A.pairHoldHands(200, 198, 0.92) +
    T(334, 124, '?', '?', { size: 46, weight: 800, fill: '#fde68a' }), 220);

  // Chain 1: where to walk
  var chainPavement = card(
    '<rect width="400" height="82" fill="#cbd5e1"/>' +
    '<rect y="82" width="400" height="76" fill="#334155"/>' +
    '<line x1="0" y1="82" x2="400" y2="82" stroke="#94a3b8" stroke-width="3"/>' +
    A.pairHoldHands(130, 62, 1.05) +
    A.carTop(296, 120, 1, '#2563eb') +
    T(200, 188, 'Vỉa hè', 'Pavement', { size: 26, weight: 800, fill: INK }), 222);

  var chainEdge = card(
    '<rect width="400" height="48" fill="#86efac"/>' +
    '<rect y="48" width="400" height="110" fill="#475569"/>' +
    '<line x1="16" y1="103" x2="384" y2="103" stroke="#fde047" stroke-width="3" stroke-dasharray="14 10"/>' +
    A.pairHoldHands(110, 66, 0.92) +
    A.carTop(290, 130, 1, '#ea580c') +
    T(200, 188, 'Sát mép đường', 'Road edge', { size: 26, weight: 800, fill: INK }), 222);

  var chainZebra = card(
    '<rect width="400" height="44" fill="#cbd5e1"/>' +
    '<rect y="44" width="400" height="114" fill="#334155"/>' +
    '<rect x="160" y="54" width="80" height="10" rx="2" fill="#f8fafc"/>' +
    '<rect x="160" y="72" width="80" height="10" rx="2" fill="#f8fafc"/>' +
    '<rect x="160" y="90" width="80" height="10" rx="2" fill="#f8fafc"/>' +
    '<rect x="160" y="108" width="80" height="10" rx="2" fill="#f8fafc"/>' +
    '<rect x="160" y="126" width="80" height="10" rx="2" fill="#f8fafc"/>' +
    '<rect x="160" y="144" width="80" height="10" rx="2" fill="#f8fafc"/>' +
    A.pairHoldHands(200, 108, 1.0) +
    T(200, 188, 'Vạch kẻ đường', 'Zebra crossing', { size: 26, weight: 800, fill: INK }), 222);

  // Check 1 (w-sidewalk): wide pavement + road with cars, '?' (no person walking yet)
  var figCheckSidewalk = card(
    '<rect width="400" height="74" fill="#cbd5e1"/>' +
    '<rect y="74" width="400" height="136" fill="#334155"/>' +
    '<line x1="0" y1="74" x2="400" y2="74" stroke="#94a3b8" stroke-width="3"/>' +
    '<line x1="14" y1="142" x2="386" y2="142" stroke="#fde047" stroke-width="3" stroke-dasharray="14 10"/>' +
    A.carTop(110, 174, 1, '#2563eb') +
    A.carTop(300, 108, -1, '#ea580c') +
    T(200, 50, '?', '?', { size: 42, weight: 800, fill: '#1e3a8a' }), 210);

  // Chain 2: pedestrian signal, look both ways, helmet
  var chainPedLight = card(
    A.pedSignal(112, 86, 'red', 1.45) +
    A.pedSignal(288, 86, 'green', 1.45) +
    T(200, 188, 'Đèn người đi bộ', 'Pedestrian light', { size: 26, weight: 800, fill: INK }), 222);

  var chainLookBoth = card(
    A.pedSignal(76, 86, 'green', 1.2) +
    arrow(196, 82, 134, 82, '#2563eb', 5) +
    arrow(256, 82, 318, 82, '#2563eb', 5) +
    A.pairHoldHands(226, 106, 1.1) +
    T(200, 188, 'Nhìn hai bên', 'Look both ways', { size: 26, weight: 800, fill: INK }), 222);

  var chainHelmet = card(
    helmet(200, 86, 1.5, true) +
    T(200, 188, 'Cài quai mũ', 'Fasten strap', { size: 26, weight: 800, fill: INK }), 222);

  // Check 2 (w-ped-light): red pedestrian signal beside crossing with '?'
  var figCheckRed = card(
    '<rect width="400" height="210" fill="#e0f2fe"/>' +
    '<rect y="140" width="400" height="70" fill="#cbd5e1"/>' +
    A.pedSignal(150, 96, 'red', 1.6) +
    T(290, 110, '?', '?', { size: 54, weight: 800, fill: '#1e3a8a' }), 210);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = '';
    s += b(14, 14) + '<rect x="24" y="24" width="160" height="78" rx="8" fill="#cbd5e1"/>' + A.pairHoldHands(104, 82, 0.85) + T(104, 142, 'Trên vỉa hè', 'On pavement', { size: 22, weight: 800, fill: INK });
    s += b(206, 14) + '<rect x="216" y="24" width="160" height="78" rx="8" fill="#334155"/><rect x="266" y="34" width="60" height="8" rx="2" fill="#fff"/><rect x="266" y="50" width="60" height="8" rx="2" fill="#fff"/><rect x="266" y="66" width="60" height="8" rx="2" fill="#fff"/><rect x="266" y="82" width="60" height="8" rx="2" fill="#fff"/>' + T(296, 142, 'Vạch kẻ', 'Zebra stripes', { size: 22, weight: 800, fill: INK });
    s += b(14, 204) + A.pedSignal(104, 256, 'green', 0.9) + T(104, 336, 'Nhìn hai bên', 'Look both ways', { size: 22, weight: 800, fill: INK });
    s += b(206, 204) + helmet(296, 260, 0.95, true) + T(296, 336, 'Mũ cài quai', 'Fasten strap', { size: 22, weight: 800, fill: INK });
    return card(s, 396);
  })();

  var kpPavement = card('<rect x="20" y="20" width="360" height="90" rx="12" fill="#cbd5e1"/>' + A.pairHoldHands(200, 88, 1.1) + T(200, 152, 'Trên vỉa hè', 'On pavement', { size: 26, weight: 800, fill: INK }), 190);
  var kpAdult = card('<rect x="20" y="20" width="360" height="90" rx="12" fill="#e0f2fe"/>' + A.pairHoldHands(200, 88, 1.15) + T(200, 152, 'Cùng người lớn', 'With a grown-up', { size: 26, weight: 800, fill: INK }), 190);
  var kpLight = card(A.pedSignal(124, 74, 'green', 1.1) + arrow(218, 72, 174, 72, '#2563eb', 5) + arrow(246, 72, 290, 72, '#2563eb', 5) + T(200, 152, 'Nhìn hai bên', 'Look both ways', { size: 26, weight: 800, fill: INK }), 190);
  var kpHelmet = card(helmet(200, 72, 1.15, true) + T(200, 152, 'Cài quai mũ', 'Fasten strap', { size: 26, weight: 800, fill: INK }), 190);

  // Practice 1 (find-error): child alone by empty-looking road saying "Đường vắng!"
  var figEmptyRoad = card(
    '<rect width="400" height="44" fill="#cbd5e1"/>' +
    '<rect y="44" width="400" height="100" fill="#334155"/>' +
    '<rect y="144" width="400" height="68" fill="#cbd5e1"/>' +
    '<line x1="16" y1="94" x2="384" y2="94" stroke="#fde047" stroke-width="3" stroke-dasharray="14 10"/>' +
    A.personStand(96, 186, 1.0, '#f59e0b') +
    '<rect x="148" y="148" width="224" height="54" rx="12" fill="#ffffff" stroke="#64748b" stroke-width="2.5"/>' +
    T(260, 170, 'Đường vắng!', 'No cars!', { size: 24, weight: 800, fill: GREY }), 212);

  // Practice 2 (what-if): ball rolled into the middle of the road, child on pavement, '?'
  var figBall = card(
    '<rect width="400" height="132" fill="#334155"/>' +
    '<rect y="132" width="400" height="80" fill="#cbd5e1"/>' +
    '<line x1="16" y1="66" x2="384" y2="66" stroke="#fde047" stroke-width="3" stroke-dasharray="14 10"/>' +
    ball(200, 82, 18) +
    A.personStand(110, 184, 1.05, '#f59e0b') +
    T(300, 184, '?', '?', { size: 46, weight: 800, fill: '#1e3a8a' }), 212);

  // Practice 3 (explain): village road with no pavement, '?'
  var figVillage = card(
    '<rect width="400" height="46" fill="#86efac"/>' +
    '<rect y="46" width="400" height="120" fill="#475569"/>' +
    '<rect y="166" width="400" height="44" fill="#86efac"/>' +
    '<line x1="16" y1="106" x2="384" y2="106" stroke="#fde047" stroke-width="3" stroke-dasharray="14 10"/>' +
    A.carTop(312, 134, 1, '#2563eb') +
    T(120, 120, '?', '?', { size: 46, weight: 800, fill: '#fde68a' }), 210);

  // Practice 4 (connect): helmet with unclipped straps, '?'
  var figHelmetLoose = card(
    helmet(156, 102, 1.55, false) +
    T(304, 114, '?', '?', { size: 54, weight: 800, fill: '#1e3a8a' }), 210);

  // Apply 1 (real-world): school road with zebra crossing on left and plain road on right, '?'
  var figSchoolRoad = card(
    '<rect width="400" height="48" fill="#cbd5e1"/>' +
    '<rect y="48" width="400" height="114" fill="#334155"/>' +
    '<rect y="162" width="400" height="48" fill="#cbd5e1"/>' +
    '<rect x="76" y="56" width="76" height="10" rx="2" fill="#f8fafc"/>' +
    '<rect x="76" y="74" width="76" height="10" rx="2" fill="#f8fafc"/>' +
    '<rect x="76" y="92" width="76" height="10" rx="2" fill="#f8fafc"/>' +
    '<rect x="76" y="110" width="76" height="10" rx="2" fill="#f8fafc"/>' +
    '<rect x="76" y="128" width="76" height="10" rx="2" fill="#f8fafc"/>' +
    '<rect x="76" y="146" width="76" height="10" rx="2" fill="#f8fafc"/>' +
    '<line x1="176" y1="105" x2="386" y2="105" stroke="#fde047" stroke-width="3" stroke-dasharray="14 10"/>' +
    A.pairHoldHands(216, 192, 0.9) +
    T(310, 116, '?', '?', { size: 46, weight: 800, fill: '#fde68a' }), 210);

  // Apply 2 (real-world): moving car with motion lines and '?'
  var figMovingCar = card(
    '<rect width="400" height="210" fill="#334155"/>' +
    '<line x1="16" y1="105" x2="384" y2="105" stroke="#fde047" stroke-width="3" stroke-dasharray="14 10"/>' +
    '<line x1="24" y1="138" x2="64" y2="138" stroke="#93c5fd" stroke-width="4" stroke-linecap="round"/>' +
    '<line x1="34" y1="154" x2="64" y2="154" stroke="#93c5fd" stroke-width="4" stroke-linecap="round"/>' +
    A.carTop(120, 146, 1, '#2563eb') +
    arrow(164, 146, 250, 146, '#fde047', 5) +
    T(316, 160, '?', '?', { size: 52, weight: 800, fill: '#fde68a' }), 210);

  /* ---------- Option Pictures (160 x 120) ---------- */
  var optWaitPair = pic('<rect y="62" width="160" height="58" fill="#cbd5e1"/><rect width="160" height="62" fill="#334155"/>' + A.pairHoldHands(80, 96, 1.0));
  var optRush = pic('<rect width="160" height="120" fill="#334155"/><rect x="52" y="18" width="56" height="10" rx="2" fill="#fff"/><rect x="52" y="38" width="56" height="10" rx="2" fill="#fff"/><rect x="52" y="58" width="56" height="10" rx="2" fill="#fff"/><rect x="52" y="78" width="56" height="10" rx="2" fill="#fff"/>' + arrow(80, 108, 80, 26, '#fde047', 6));
  var optPavement = pic('<rect width="160" height="64" fill="#cbd5e1"/><rect y="64" width="160" height="56" fill="#334155"/>' + A.pairHoldHands(80, 48, 0.92));
  var optRoad = pic('<rect width="160" height="120" fill="#334155"/><line x1="12" y1="60" x2="148" y2="60" stroke="#fde047" stroke-width="3" stroke-dasharray="10 8"/>' + A.carTop(110, 88, 1, '#2563eb') + A.personStand(44, 62, 0.78, '#f59e0b'));
  var optAloneRoad = pic('<rect width="160" height="72" fill="#334155"/><rect y="72" width="160" height="48" fill="#cbd5e1"/>' + A.personStand(80, 76, 0.85, '#f59e0b') + arrow(80, 52, 80, 18, '#fde047', 5));
  var optCallAdult = pic('<rect width="160" height="120" fill="#e0f2fe"/>' + A.pairHoldHands(80, 82, 1.15));
  var optRunBall = pic('<rect width="160" height="120" fill="#334155"/>' + ball(114, 58, 14) + A.personStand(42, 74, 0.82, '#f59e0b') + arrow(58, 60, 92, 60, '#fde047', 5));
  var optMiddle = pic('<rect width="160" height="22" fill="#86efac"/><rect y="22" width="160" height="76" fill="#475569"/><rect y="98" width="160" height="22" fill="#86efac"/>' + A.pairHoldHands(80, 68, 0.8));
  var optEdge = pic('<rect width="160" height="22" fill="#86efac"/><rect y="22" width="160" height="76" fill="#475569"/><rect y="98" width="160" height="22" fill="#86efac"/>' + A.pairHoldHands(80, 38, 0.78));
  var optHelmetOn = pic(helmet(80, 60, 1.15, true));
  var optHelmetLoose = pic(helmet(80, 60, 1.15, false));
  var optZebra = pic('<rect width="160" height="120" fill="#334155"/><rect x="44" y="18" width="72" height="12" rx="2" fill="#fff"/><rect x="44" y="42" width="72" height="12" rx="2" fill="#fff"/><rect x="44" y="66" width="72" height="12" rx="2" fill="#fff"/><rect x="44" y="90" width="72" height="12" rx="2" fill="#fff"/>');
  var optPlainRoad = pic('<rect width="160" height="120" fill="#334155"/><line x1="12" y1="60" x2="148" y2="60" stroke="#fde047" stroke-width="3" stroke-dasharray="10 8"/>');
  var optStopInstant = pic('<rect width="160" height="120" fill="#334155"/>' + A.carTop(68, 62, 1, '#2563eb') + '<line x1="108" y1="30" x2="108" y2="94" stroke="#f8fafc" stroke-width="5" stroke-linecap="round"/>');
  var optStopSpace = pic('<rect width="160" height="120" fill="#334155"/>' + A.carTop(48, 62, 1, '#2563eb') + arrow(88, 62, 140, 62, '#fde047', 5));

  var lesson = {
    id: 's1-road-safety',
    version: 1,
    minutes: 15,
    summary: q('Đi bộ trên vỉa hè, qua đường cùng người lớn và cài quai mũ bảo hiểm.', 'Walk on the pavement, cross with a grown-up and fasten your helmet strap.'),
    terms: [
      { vi: 'vỉa hè', en: 'pavement', note: q('Phần đường dành riêng cho người đi bộ.', 'The path beside the road for people walking.') },
      { vi: 'vạch kẻ đường', en: 'zebra crossing', note: q('Các vạch trắng song song dành cho người qua đường.', 'White stripes painted on the road for crossing.') },
      { vi: 'đèn người đi bộ', en: 'pedestrian light', note: q('Đèn có hình người màu đỏ hoặc xanh.', 'A light showing a red or green person.') },
      { vi: 'mũ bảo hiểm', en: 'helmet', note: q('Mũ đội khi ngồi xe máy, luôn phải cài quai.', 'A hard hat for motorbikes, always with a fastened strap.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Đi bộ an toàn trên đường lớp 1', 'Road safety for kids Grade 1 (Vietnamese)'), url: searchUrl('tự nhiên xã hội lớp 1 đi bộ an toàn trên đường') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Qua đường an toàn cho bé (tiếng Anh)', 'Crossing the road safely for kids'), url: searchUrl('road safety crossing the street for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Đèn người đi bộ bật xanh, nhưng xe còn đang chạy tới.', 'The pedestrian light turns green, yet a car is still coming.'),
        figure: { svg: figHook, alt: q('Vạch kẻ đường có đèn người đi bộ màu xanh, một ô tô đang tới và mẹ con đứng trên vỉa hè.', 'A zebra crossing with a green pedestrian light, a car approaching, and Mum and child on the pavement.') },
        prompt: q('Con và mẹ nên làm gì lúc này?', 'What should you and Mum do right now?'),
        options: [
          { text: q('Đứng chờ xe', 'Wait first'), svg: optWaitPair, alt: q('Người lớn và bạn nhỏ đứng chờ trên vỉa hè.', 'Grown-up and child waiting on the pavement.') },
          { text: q('Đi qua ngay', 'Cross now'), svg: optRush, alt: q('Mũi tên đi ngay lên vạch kẻ đường.', 'Arrow heading straight onto the crossing.') }
        ],
        answer: 0,
        reveal: q('Đứng chờ. Dù đèn xanh, vẫn phải nhìn hai bên và chờ xe dừng hẳn mới qua.', 'Wait. Even on a green light, look both ways and wait until cars stop before crossing.')
      },
      explore: {
        intro: q('Con xem đèn, nhìn hai bên rồi tập qua đường cùng người lớn.', 'Check the light and look both ways, then practise crossing with a grown-up.'),
        widget: 's1-road-safety/crossing',
        tasks: [
          { id: 'safe-cross', text: q('Mục Qua đường: chọn lúc an toàn rồi qua đường.', 'Cross tab: pick a safe time and cross.'), auto: true },
          { id: 'predict-car', text: q('Mục Đoán trước: đoán rồi bấm Xem kết quả.', 'Guess tab: guess first, then tap Check.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đi bộ đúng chỗ', 'Where to walk safely'), items: [
            { text: q('Đi bộ trên vỉa hè cùng người lớn.', 'Walk on the pavement with a grown-up.'), svg: chainPavement, alt: q('Người lớn nắm tay bạn nhỏ đi trên vỉa hè, ô tô chạy dưới lòng đường.', 'Adult holding a child’s hand on the pavement while a car drives on the road.') },
            { text: q('Không có vỉa hè, đi sát mép đường.', 'With no pavement, walk close to the edge.'), svg: chainEdge, alt: q('Đường không có vỉa hè, người lớn và bạn nhỏ đi sát mép đường.', 'Road without pavement; adult and child walking right along the edge.') },
            { text: q('Qua đường ở vạch kẻ với người lớn.', 'Cross at the zebra stripes with a grown-up.'), svg: chainZebra, alt: q('Người lớn nắm tay bạn nhỏ đi trên các vạch trắng song song.', 'Adult holding a child’s hand crossing on parallel white stripes.') }
          ] },
          { type: 'check', question: {
            id: 'w-sidewalk', type: 'mcq',
            prompt: q('Đường có vỉa hè rộng. Con đi bộ ở đâu?', 'This road has a wide pavement. Where do you walk?'),
            figure: { svg: figCheckSidewalk, alt: q('Con đường có vỉa hè rộng phía trên, hai ô tô chạy ở lòng đường và dấu hỏi.', 'A road with a wide pavement at the top, two cars on the road and a question mark.') },
            options: [
              { text: q('Lòng đường', 'On the road'), svg: optRoad, alt: q('Đi dưới lòng đường cạnh ô tô.', 'Walking on the road beside a car.'), feedback: q('Con nhìn xem ô tô đang chạy ở đâu? Đi phần nào để tách khỏi xe?', 'Look where the cars are driving. Which part keeps you away from traffic?') },
              { text: q('Trên vỉa hè', 'On pavement'), svg: optPavement, alt: q('Người lớn nắm tay bạn nhỏ trên vỉa hè.', 'Grown-up and child on the pavement.'), correct: true, feedback: q('Đúng rồi. Vỉa hè dành riêng cho người đi bộ nên an toàn hơn.', 'Right. The pavement is for people walking, away from moving cars.') }
            ],
            explain: q('Khi đường có vỉa hè, con luôn đi bộ trên vỉa hè cùng người lớn.', 'When there is a pavement, always walk on it with a grown-up.')
          } },
          { type: 'callout', kind: 'myth', text: q('Đường vắng nhưng xe tới rất nhanh. Con luôn nắm tay người lớn mới qua đường.', 'Cars can arrive fast on an empty road. Always hold a grown-up’s hand to cross.') },
          { type: 'chain', title: q('Nhìn đèn và đội mũ', 'Watch lights and wear a helmet'), items: [
            { text: q('Đèn người đi bộ có hình người.', 'Pedestrian lights show a little person.'), svg: chainPedLight, alt: q('Hai đèn người đi bộ: đèn đỏ hình người đứng, đèn xanh hình người bước đi.', 'Two pedestrian lights: red standing person and green walking person.') },
            { text: q('Đèn đỏ chờ; đèn xanh nhìn hai bên.', 'Red means wait; green means look both ways.'), svg: chainLookBoth, alt: q('Đèn xanh hình người và mũi tên nhìn sang trái, sang phải.', 'Green pedestrian light with arrows looking left and right.') },
            { text: q('Ngồi xe máy phải đội mũ, cài quai.', 'On a motorbike, wear a helmet with the strap done.'), svg: chainHelmet, alt: q('Mũ bảo hiểm màu vàng đã cài quai chắc chắn.', 'Yellow helmet with chin strap fastened.') }
          ] },
          { type: 'check', question: {
            id: 'w-ped-light', type: 'mcq',
            prompt: q('Đèn hình người đang màu đỏ. Con làm gì?', 'The pedestrian light shows a red person. What do you do?'),
            figure: { svg: figCheckRed, alt: q('Cột đèn người đi bộ sáng hình người màu đỏ và dấu hỏi.', 'A pedestrian signal glowing with a red standing person and a question mark.') },
            options: [
              { text: q('Đứng chờ', 'Wait here'), svg: optWaitPair, alt: q('Người lớn và bạn nhỏ đứng chờ trên vỉa hè.', 'Grown-up and child waiting on the pavement.'), correct: true, feedback: q('Đúng rồi. Đèn người đi bộ màu đỏ thì đứng yên trên vỉa hè chờ.', 'Right. A red pedestrian light means stand still on the pavement and wait.') },
              { text: q('Chạy qua', 'Run across'), svg: optRush, alt: q('Mũi tên chạy băng qua vạch kẻ đường.', 'Arrow rushing across the stripes.'), feedback: q('Con nhìn lại màu đèn hình người nhé. Màu đỏ báo dừng lại hay đi tiếp?', 'Look at the red person light again. Does red mean stop or go?') }
            ],
            explain: q('Đèn người đi bộ màu đỏ báo hiệu phải đứng chờ trên vỉa hè.', 'A red pedestrian light tells walkers to stop and wait on the pavement.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: đi trên vỉa hè, qua ở vạch kẻ, đèn xanh vẫn nhìn hai bên, đội mũ cài quai.', 'Four boxes: walk on pavement, cross on stripes, look both ways on green, fasten helmet strap.') },
        keyPoints: [
          { text: q('Đi bộ trên vỉa hè.', 'Walk on the pavement.'), svg: kpPavement, alt: q('Đi trên vỉa hè.', 'Walking on pavement.') },
          { text: q('Qua đường cùng người lớn.', 'Cross with a grown-up.'), svg: kpAdult, alt: q('Người lớn nắm tay bạn nhỏ.', 'Grown-up holding child’s hand.') },
          { text: q('Đèn xanh, nhìn hai bên.', 'Green light, look both ways.'), svg: kpLight, alt: q('Đèn xanh hình người và mũi tên nhìn hai bên.', 'Green pedestrian light and look arrows.') },
          { text: q('Đội mũ và cài quai.', 'Wear helmet, fasten strap.'), svg: kpHelmet, alt: q('Mũ bảo hiểm cài quai.', 'Helmet with fastened strap.') }
        ],
        links: [
          { lesson: 's1-senses', note: q('Mắt nhìn hai bên và tai nghe tiếng xe giúp con đi đường an toàn.', 'Eyes looking both ways and ears listening for cars keep you safe.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-empty-road', type: 'mcq', kind: 'find-error',
            prompt: q('Nam thấy đường vắng nên định tự qua. Đúng không?', 'Nam sees an empty road and plans to cross alone. Right?'),
            figure: { svg: figEmptyRoad, alt: q('Bạn nhỏ đứng một mình bên lề đường vắng, cạnh khung chữ Đường vắng.', 'A child standing alone beside an empty road next to a box saying No cars.') },
            options: [
              { text: q('Đúng, đi luôn', 'Yes, cross now'), svg: optAloneRoad, alt: q('Bạn nhỏ bước một mình xuống đường.', 'Child stepping alone onto the road.'), feedback: q('Đường đang vắng nhưng xe có thể tới rất nhanh. Con có nên qua một mình không?', 'A car can arrive fast on an empty road. Should you cross alone?') },
              { text: q('Sai, chờ mẹ', 'No, wait for Mum'), svg: optWaitPair, alt: q('Người lớn nắm tay bạn nhỏ trên vỉa hè.', 'Grown-up holding a child’s hand on the pavement.'), correct: true, feedback: q('Đúng rồi. Dù đường vắng, con vẫn luôn nắm tay người lớn mới qua đường.', 'Right. Even when a road looks empty, always hold a grown-up’s hand to cross.') }
            ],
            explain: q('Không tự qua đường một mình kể cả khi thấy đường vắng.', 'Never cross a road alone, even when it looks empty.') },
          { id: 'p-ball', type: 'mcq', kind: 'what-if',
            prompt: q('Quả bóng lăn ra giữa lòng đường. Con làm gì?', 'Your ball rolls into the road. What do you do?'),
            figure: { svg: figBall, alt: q('Quả bóng đỏ nằm giữa lòng đường, bạn nhỏ đứng trên vỉa hè và dấu hỏi.', 'A red ball in the middle of the road, a child on the pavement and a question mark.') },
            options: [
              { text: q('Gọi người lớn', 'Call a grown-up'), svg: optCallAdult, alt: q('Bạn nhỏ đứng trên vỉa hè cùng người lớn.', 'Child staying on the pavement with a grown-up.'), correct: true, feedback: q('Đúng rồi. Con đứng yên trên vỉa hè và gọi người lớn giúp lấy bóng.', 'Right. Stay on the pavement and ask a grown-up to get the ball.') },
              { text: q('Chạy ra nhặt', 'Run to grab it'), svg: optRunBall, alt: q('Mũi tên chạy theo quả bóng dưới lòng đường.', 'Arrow running toward the ball in the road.'), feedback: q('Nếu chạy vội xuống lòng đường, xe đang tới có kịp dừng không? Con nên gọi ai?', 'If you rush into the road, can an approaching car stop in time? Who should you call?') }
            ],
            explain: q('Khi đồ chơi lăn ra đường, đứng yên trên vỉa hè và gọi người lớn.', 'If a toy rolls onto the road, stay on the pavement and call a grown-up.') },
          { id: 'p-no-pavement', type: 'mcq', kind: 'explain',
            prompt: q('Đường làng không có vỉa hè. Mẹ con đi chỗ nào?', 'This lane has no pavement. Where do you and Mum walk?'),
            figure: { svg: figVillage, alt: q('Đường làng có cỏ hai bên, không có vỉa hè, một ô tô chạy và dấu hỏi.', 'A village road with grass edges, no pavement, a car and a question mark.') },
            options: [
              { text: q('Giữa lòng đường', 'In the middle'), svg: optMiddle, alt: q('Đi ở giữa lòng đường.', 'Walking in the middle of the road.'), feedback: q('Giữa đường là chỗ xe chạy qua lại. Đi sát đâu để nhường chỗ cho xe?', 'The middle is where vehicles drive. Where should you walk to stay clear of traffic?') },
              { text: q('Sát mép đường', 'By the edge'), svg: optEdge, alt: q('Người lớn và bạn nhỏ đi sát mép đường.', 'Grown-up and child walking right along the road edge.'), correct: true, feedback: q('Đúng rồi. Không có vỉa hè thì đi sát mép đường cùng người lớn.', 'Right. With no pavement, walk close to the road edge with a grown-up.') }
            ],
            explain: q('Khi không có vỉa hè, đi bộ sát mép đường cùng người lớn.', 'When there is no pavement, walk close to the edge with a grown-up.') },
          { id: 'p-helmet', type: 'mcq', kind: 'connect',
            prompt: q('Bi đội mũ nhưng chưa cài quai. An toàn chưa?', 'Bi wears a helmet with no strap done. Safe?'),
            figure: { svg: figHelmetLoose, alt: q('Chiếc mũ bảo hiểm màu vàng có hai dây quai buông lỏng và dấu hỏi.', 'A yellow helmet with loose unfastened straps and a question mark.') },
            options: [
              { text: q('Chưa, cài quai', 'No, fasten it'), svg: optHelmetOn, alt: q('Mũ bảo hiểm đã cài quai chắc chắn.', 'Helmet with fastened strap.'), correct: true, feedback: q('Đúng rồi. Phải cài quai chắc chắn thì mũ mới giữ yên trên đầu.', 'Right. Fastening the strap keeps the helmet firmly on your head.') },
              { text: q('Rồi, đội là đủ', 'Yes, good now'), svg: optHelmetLoose, alt: q('Mũ bảo hiểm chưa cài quai.', 'Helmet with loose straps.'), feedback: q('Không cài quai thì mũ dễ bị tuột khi xe chạy. Cần làm thêm bước nào?', 'Without the strap done, the helmet can slip off. What step is missing?') }
            ],
            explain: q('Ngồi xe máy phải đội mũ bảo hiểm và cài quai chắc chắn.', 'On a motorbike, always wear a helmet and fasten the strap snugly.') }
        ]
      },
      apply: {
        intro: q('Chọn cách đi đường an toàn mỗi ngày.', 'Choose safe habits on the road every day.'),
        questions: [
          { id: 'a-crossing-place', type: 'mcq', kind: 'real-world',
            prompt: q('Cùng bố qua đường trước cổng trường. Đi chỗ nào?', 'Crossing by school with Dad. Where should you cross?'),
            figure: { svg: figSchoolRoad, alt: q('Đường trước cổng trường có vạch kẻ bên trái và mặt đường trơn bên phải, bố con đứng chờ.', 'Road outside school with zebra stripes on the left and plain road on the right, Dad and child waiting.') },
            options: [
              { text: q('Ở vạch kẻ', 'On stripes'), svg: optZebra, alt: q('Các vạch kẻ trắng song song trên mặt đường.', 'Parallel white stripes on the road.'), correct: true, feedback: q('Đúng rồi. Qua đường ở vạch kẻ giúp người lái xe dễ thấy bố con.', 'Right. Crossing on the zebra stripes helps drivers spot you easily.') },
              { text: q('Chỗ bất kì', 'Any spot'), svg: optPlainRoad, alt: q('Mặt đường không có vạch kẻ cho người đi bộ.', 'Plain road with no zebra stripes.'), feedback: q('Chỗ nào có vạch trắng kẻ sẵn để xe chú ý nhường người đi bộ?', 'Which part has white stripes so drivers know to watch for walkers?') }
            ],
            explain: q('Luôn qua đường cùng người lớn tại nơi có vạch kẻ cho người đi bộ.', 'Always cross with a grown-up at the zebra crossing.') },
          { id: 'a-car-stop', type: 'mcq', kind: 'real-world',
            prompt: q('Ô tô đang chạy tới. Xe có dừng ngay được không?', 'A car is moving fast. Can it stop at once?'),
            figure: { svg: figMovingCar, alt: q('Một ô tô đang chạy trên đường có vạch chuyển động, mũi tên phía trước và dấu hỏi.', 'A moving car with motion lines, an arrow ahead and a question mark.') },
            options: [
              { text: q('Dừng ngay được', 'Yes, it stops at once'), svg: optStopInstant, alt: q('Ô tô dừng sát ngay vạch trước mặt.', 'Car stopping abruptly against a line.'), feedback: q('Xe đang chạy có đà nên cần một đoạn đường mới dừng hẳn. Con nghĩ lại nhé.', 'A moving car has momentum and needs space to come to a full stop. Try again.') },
              { text: q('Không dừng ngay được', 'No, it needs space'), svg: optStopSpace, alt: q('Ô tô có mũi tên thể hiện cần một đoạn đường để dừng.', 'Car with an arrow showing space needed to stop.'), correct: true, feedback: q('Đúng rồi. Xe đang chạy cần một đoạn mới dừng hẳn, nên không chạy ngang trước xe.', 'Right. A moving car needs space to stop, so never step out in front of it.') }
            ],
            explain: q('Xe đang chạy không dừng ngay lập tức được, nên phải chờ xe dừng hẳn.', 'A moving car cannot stop instantly, so wait until it has stopped.') }
        ],
        mission: q('Lần tới đi cùng bố mẹ, con chỉ tay tìm vỉa hè và đèn người đi bộ nhé.', 'Next time you walk with your parents, point out the pavement and pedestrian light.')
      },
      review: {
        cards: [
          { id: 'c-pavement', front: q('Đường có vỉa hè thì con đi bộ ở đâu?', 'Where do you walk when there is a pavement?'), back: q('Đi trên vỉa hè.', 'On the pavement.'), figure: { svg: kpPavement, alt: q('Đi trên vỉa hè.', 'Walking on the pavement.') } },
          { id: 'c-cross', front: q('Khi qua đường, con luôn đi cùng ai?', 'Who must you always cross the road with?'), back: q('Luôn nắm tay người lớn.', 'Always hold a grown-up’s hand.'), figure: { svg: kpAdult, alt: q('Người lớn nắm tay bạn nhỏ.', 'Grown-up holding a child’s hand.') } },
          { id: 'c-green', front: q('Đèn người đi bộ màu xanh, con làm gì trước khi đi?', 'On a green pedestrian light, what do you do first?'), back: q('Nhìn hai bên, chờ xe dừng.', 'Look both ways, wait for cars to stop.'), figure: { svg: kpLight, alt: q('Đèn xanh và nhìn hai bên.', 'Green light and looking both ways.') } },
          { id: 'c-ball', front: q('Bóng lăn ra đường, con có chạy theo nhặt không?', 'If a ball rolls into the road, do you chase it?'), back: q('Không. Đứng trên vỉa hè gọi người lớn.', 'No. Stay on the pavement and call a grown-up.') },
          { id: 'c-helmet', front: q('Ngồi xe máy cần làm gì với mũ bảo hiểm?', 'What must you do with a helmet on a motorbike?'), back: q('Đội mũ và cài quai chắc.', 'Wear it and fasten the strap.'), figure: { svg: kpHelmet, alt: q('Mũ bảo hiểm cài quai.', 'Helmet with fastened strap.') } }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
