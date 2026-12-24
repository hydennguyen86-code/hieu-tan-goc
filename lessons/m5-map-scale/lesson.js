/* m5-map-scale — 1 cm trên bản đồ là bao xa ngoài đường? (Toán 5, CT GDPT 2018: Tỉ lệ bản đồ).
 * Grade 5 rules: Vietnamese decimals use comma (4,5; 3,5), English use dot (4.5; 3.5); no %; no area scaling.
 * Every SVG uses viewBox width 400, VI/number font-size >= 23, bilingual labels via KL.svg.t, and exact scale lengths. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', PURPLE = '#6d28d9', RED = '#b91c1c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  /** a number or unit label, the same in both languages */
  function N(x, y, text, fill, size) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 23) + '" font-weight="800" fill="' + (fill || INK) + '">' + text + '</text>'; }
  function B(size, fill) { return { size: size || 23, weight: 800, fill: fill || INK }; }

  /* ---------- hook: two equal-sized map cards (1 : 2 000 vs 1 : 50 000) with ? ---------- */
  var picHook = card(
    '<rect class="map-card" x="20" y="34" width="156" height="134" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>' +
    T(98, 70, 'Bản đồ A', 'Map A', B(23, BLUE)) +
    '<text x="98" y="144" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">1 : 2 000</text>' +
    '<text x="200" y="110" text-anchor="middle" font-size="30" font-weight="800" fill="' + RED + '">?</text>' +
    '<rect class="map-card" x="224" y="34" width="156" height="134" rx="14" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="3"/>' +
    T(302, 70, 'Bản đồ B', 'Map B', B(23, ORANGE)) +
    '<text x="302" y="144" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">1 : 50 000</text>',
    202
  );

  /* ---------- chain 1: 40 px = 1 cm across all three bars (40, 80, 160 px -> 1, 2, 4 cm) ---------- */
  var picSameUnit = card(
    '<text x="200" y="40" text-anchor="middle" font-size="26" font-weight="800" fill="' + BLUE + '">1 : 1 000</text>' +
    '<rect class="cm-bar-1" x="48" y="66" width="40" height="24" rx="4" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    '<text x="68" y="122" text-anchor="middle" font-size="23" font-weight="800" fill="' + BLUE + '">1 cm</text>' +
    arrow(102, 78, 152, 78, ORANGE, 4.5) +
    '<rect x="162" y="54" width="210" height="50" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<text x="267" y="88" text-anchor="middle" font-size="24" font-weight="800" fill="' + GREEN + '">1 000 cm</text>' +
    '<text x="267" y="134" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">= 10 m</text>' +
    T(200, 174, 'Cùng đơn vị cm', 'Same unit: cm', B(23, MUTED)),
    218
  );

  /* 2 cm at 1 : 4 000 -> 8 000 cm = 80 m */
  var picToReal = card(
    '<text x="200" y="34" text-anchor="middle" font-size="24" font-weight="800" fill="' + BLUE + '">1 : 4 000</text>' +
    '<rect class="cm-bar-2" x="28" y="64" width="80" height="24" rx="4" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    '<text x="68" y="118" text-anchor="middle" font-size="23" font-weight="800" fill="' + BLUE + '">2 cm</text>' +
    arrow(120, 76, 198, 76, ORANGE, 4.5) +
    '<text x="159" y="118" text-anchor="middle" font-size="23" font-weight="800" fill="' + ORANGE + '">× 4 000</text>' +
    '<rect x="210" y="52" width="168" height="48" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<text x="294" y="84" text-anchor="middle" font-size="24" font-weight="800" fill="' + GREEN + '">8 000 cm</text>' +
    '<text x="200" y="162" text-anchor="middle" font-size="26" font-weight="800" fill="' + INK + '">8 000 cm = 80 m</text>',
    190
  );

  /* 280 m = 28 000 cm at 1 : 7 000 -> 4 cm (bar width 160 px = 4 * 40 px; disjoint from all later questions) */
  var picToMap = card(
    N(200, 36, '1 : 7 000', PURPLE, 24) +
    N(200, 76, '280 m = 28 000 cm', INK, 24) +
    T(200, 114, '28 000 : 7 000 = 4 cm', '28 000 ÷ 7 000 = 4 cm', B(24, ORANGE)) +
    '<rect class="cm-bar-4" x="120" y="160" width="160" height="26" rx="4" fill="#f3e8ff" stroke="' + PURPLE + '" stroke-width="3"/>' +
    N(200, 216, '4 cm', PURPLE),
    232
  );

  /* ---------- chain 2: graphic scale bars; every label sits under its own mark, the unit is said once below ---------- */
  function scaleBar(cls, x0, w, labels, color, vi, en) {
    var s = '';
    labels.forEach(function (label, i) {
      if (i) s += '<rect class="' + cls + '" x="' + (x0 + (i - 1) * w) + '" y="54" width="' + w + '" height="24" fill="' + (i % 2 ? color : '#ffffff') + '" stroke="' + color + '" stroke-width="2.5"/>';
    });
    labels.forEach(function (label, i) { s += N(x0 + i * w, 112, label); });
    return card(s + T(200, 154, vi, en, B(23, color)), 198);
  }
  var picScaleBar = scaleBar('sb-seg', 40, 76, ['0', '200', '400', '600', '800'], GREEN, 'Số đo tính bằng mét', 'Lengths in metres');

  /* same 20 m road at 1 : 1 000 (2 cm = 80 px) vs 1 : 2 000 (1 cm = 40 px) */
  var picScaleZoom = card(
    T(200, 32, 'Cùng đoạn đường 20 m', 'Same 20 m road', B(23, INK)) +
    '<text x="96" y="100" text-anchor="middle" font-size="23" font-weight="800" fill="' + BLUE + '">1 : 1 000</text>' +
    '<rect class="zoom-bar-2" x="172" y="80" width="80" height="24" rx="4" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    '<text x="296" y="100" text-anchor="middle" font-size="23" font-weight="800" fill="' + BLUE + '">2 cm</text>' +
    '<text x="96" y="156" text-anchor="middle" font-size="23" font-weight="800" fill="' + ORANGE + '">1 : 2 000</text>' +
    '<rect class="zoom-bar-1" x="172" y="136" width="40" height="24" rx="4" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="3"/>' +
    '<text x="296" y="156" text-anchor="middle" font-size="23" font-weight="800" fill="' + ORANGE + '">1 cm</text>',
    194
  );

  /* check 2 figure: scale bar 1 cm = 350 m (3 equal blocks: 0, 350, 700, 1 050 m; does NOT show 1 400 m) */
  var picScaleBar350 = scaleBar('sb350-seg', 50, 96, ['0', '350', '700', '1 050'], BLUE, 'Mỗi đoạn 1 cm, số là mét', 'Each block 1 cm, in metres');

  /* ---------- summary map: hub-and-spoke cycle around central 1 : n badge (400x500) ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="500" rx="16" fill="#f8fafc"/>';
    // 4 quadrant cards
    s += '<rect class="hub-card" x="8" y="14" width="186" height="182" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += T(101, 50, 'Bản đồ → Thật', 'Map → Real', B(23, BLUE));
    s += N(101, 118, '× n', INK, 28) + N(101, 168, 'cm → m, km', MUTED);

    s += '<rect class="hub-card" x="206" y="14" width="186" height="182" rx="14" fill="#f3e8ff" stroke="' + PURPLE + '" stroke-width="2.5"/>';
    s += T(299, 50, 'Thật → Bản đồ', 'Real → Map', B(23, PURPLE));
    s += T(299, 108, ': n', '÷ n', B(28, INK));
    s += T(299, 164, 'đổi cm trước', 'to cm first', B(23, MUTED));

    s += '<rect class="hub-card" x="8" y="322" width="186" height="164" rx="14" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += T(101, 358, 'n càng lớn', 'Bigger n', B(23, ORANGE));
    s += T(101, 416, 'thu nhỏ mạnh', 'shrinks more', B(23, INK));

    s += '<rect class="hub-card" x="206" y="322" width="186" height="164" rx="14" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += T(299, 358, 'Thước tỉ lệ', 'Scale bar', B(23, GREEN));
    s += T(299, 416, 'đọc ngay mét', 'read metres', B(23, INK));

    // connecting lines to center hub
    s += '<line x1="101" y1="196" x2="170" y2="232" stroke="#94a3b8" stroke-width="3"/>';
    s += '<line x1="299" y1="196" x2="230" y2="232" stroke="#94a3b8" stroke-width="3"/>';
    s += '<line x1="101" y1="322" x2="170" y2="286" stroke="#94a3b8" stroke-width="3"/>';
    s += '<line x1="299" y1="322" x2="230" y2="286" stroke="#94a3b8" stroke-width="3"/>';

    // center 1 : n badge
    s += '<rect x="132" y="226" width="136" height="66" rx="33" fill="' + INK + '"/>';
    s += N(200, 268, '1 : n', '#ffffff', 28);
    return s + '</svg>';
  })();

  /* ---------- p4 connect figure: two routes from Home to Library at exact 40 px = 1 cm ---------- */
  /* Orange route: (70,156)->(70,36) [120px=3cm] + (70,36)->(270,36) [200px=5cm] + (270,36)->(270,76) [40px=1cm] = 360px = 9 cm
   * Blue route: (70,156)->(270,156) [200px=5cm] + (270,156)->(270,76) [80px=2cm] = 280px = 7 cm
   * A white dot at every whole cm lets the child count; the lengths stand in the key below, never beside one side. */
  var picConnectRoutes = (function () {
    function route(cls, color, p) {
      var s = '', dots = '', i, k, a, b, n;
      for (i = 0; i + 1 < p.length; i++) {
        a = p[i]; b = p[i + 1]; n = (Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1])) / 40;
        s += '<line class="' + cls + '" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + color + '" stroke-width="9" stroke-linecap="round"/>';
        for (k = 1; k <= n; k++) if (i + 2 < p.length || k < n) dots += '<circle class="' + cls + '-dot" cx="' + (a[0] + (b[0] - a[0]) * k / n) + '" cy="' + (a[1] + (b[1] - a[1]) * k / n) + '" r="3" fill="#ffffff"/>';
      }
      return s + dots;
    }
    return card(
      route('route-orange', ORANGE, [[70, 156], [70, 36], [270, 36], [270, 76]]) +
      route('route-blue', BLUE, [[70, 156], [270, 156], [270, 76]]) +
      '<circle cx="70" cy="156" r="10" fill="' + GREEN + '"/>' +
      '<circle cx="270" cy="76" r="10" fill="' + RED + '"/>' +
      N(170, 104, '1 : 6 000') +
      T(56, 192, 'Nhà', 'Home', B(23, GREEN)) +
      T(340, 74, 'Thư viện', 'Library', B(23, RED)) +
      '<circle cx="30" cy="258" r="10" fill="' + ORANGE + '"/>' + T(118, 266, 'cam: 9 cm', 'orange: 9 cm', B(23, ORANGE)) +
      '<circle cx="222" cy="258" r="10" fill="' + BLUE + '"/>' + T(310, 266, 'xanh: 7 cm', 'blue: 7 cm', B(23, BLUE)),
      308
    );
  })();

  /* ---------- a1 figure: a walking trail that winds round a pond ---------- */
  var picCurvedTrail = card(
    '<path d="M130,96 Q160,58 214,72 Q286,66 292,108 Q288,150 224,146 Q150,158 130,96 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>' +
    T(212, 106, 'Hồ', 'Pond', B(23, '#075985')) +
    '<path d="M56,120 C70,60 110,34 170,42 C230,50 250,28 300,48 C344,66 330,120 346,138" fill="none" stroke="' + GREEN + '" stroke-width="7" stroke-linecap="round"/>' +
    '<circle cx="56" cy="120" r="8" fill="' + INK + '"/>' +
    '<circle cx="346" cy="138" r="8" fill="' + INK + '"/>' +
    T(56, 160, 'Cổng', 'Gate', B(23, INK)) +
    T(322, 180, 'Đồi thông', 'Pine hill', B(23, INK)),
    222
  );

  KL.registerLesson({
    id: 'm5-map-scale',
    version: 2,
    minutes: 25,
    summary: q(
      'Bản đồ tỉ lệ 1 : 2 000 và 1 : 50 000, bản đồ nào thu nhỏ mạnh hơn? Con sẽ biết đo và tính quãng đường thật từ bản đồ.',
      'Between 1 : 2 000 and 1 : 50 000, which map shrinks the world more? Learn to find real distances from a map scale.'
    ),

    terms: [
      { vi: 'tỉ lệ bản đồ', en: 'map scale', note: q('tỉ số giữa độ dài trên bản đồ và độ dài thật ngoài thực tế', 'the ratio of map length to real-world length') },
      { vi: 'tỉ lệ 1 : n', en: 'scale 1 : n', note: q('1 cm trên bản đồ ứng với n cm ngoài thực tế', '1 cm on the map stands for n cm on the ground') },
      { vi: 'thước tỉ lệ', en: 'scale bar', note: q('thanh chia vạch trên bản đồ giúp đọc ngay độ dài thật', 'a marked bar on a map for reading real distances directly') },
      { vi: 'độ dài thật', en: 'real distance', note: q('quãng đường đo ngoài đường, thường đổi ra m hoặc km', 'the actual distance on the ground, usually in m or km') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-21',
        title: q('Toán Lớp 5 Bài 37 | Tỉ Lệ Bản Đồ Và Ứng Dụng | Trang 8 - 10 | Kết Nối Tri Thức | Tiết 1', 'Grade 5 Maths Lesson 37: Map scale and its uses, Part 1 (Ket noi tri thuc)'),
        url: 'https://www.youtube.com/watch?v=iTj04aaIFZw' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-21',
        title: q('Toán lớp 5 Bài 37: Tỉ lệ bản đồ và ứng dụng - Kết nối tri thức (SGK Mới 2026)', 'Grade 5 Maths Lesson 37: Map scale and its uses (Ket noi tri thuc)'),
        url: 'https://www.youtube.com/watch?v=flhG4f2jWpM' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Cách đọc tỉ lệ bản đồ (tiếng Anh)', 'How to use a map scale for kids'),
        url: search('map scale for kids geography math') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Tính độ dài thật từ tỉ lệ bản đồ (tiếng Anh)', 'Finding real distances using map scales'),
        url: search('calculating real distance from map scale elementary math') }
    ],

    steps: {
      hook: {
        scenario: q(
          'Có hai bản đồ vẽ cùng một khu phố (giả sử): bản đồ A ghi tỉ lệ **1 : 2 000**, còn bản đồ B ghi **1 : 50 000**.',
          'Two maps show the same neighbourhood (assumed): Map A has scale **1 : 2 000**, while Map B has **1 : 50 000**.'
        ),
        figure: {
          svg: picHook,
          alt: q('Hai khung bản đồ ngang nhau: Bản đồ A ghi 1 : 2 000 và Bản đồ B ghi 1 : 50 000, ở giữa có dấu hỏi.', 'Two same-sized map cards: Map A says 1 : 2 000 and Map B says 1 : 50 000, with a question mark between them.')
        },
        prompt: q('Bản đồ nào thu nhỏ khu phố nhiều hơn?', 'Which map shrinks the neighbourhood more?'),
        options: [
          { text: q('Bản đồ B, vì thu nhỏ tới 50 000 lần', 'Map B, because it shrinks 50 000 times') },
          { text: q('Bản đồ A, vì số 2 000 bé hơn nhiều', 'Map A, because 2 000 is much smaller') },
          { text: q('Như nhau, vì đều có chữ số 1 ở đầu', 'The same, since both start with 1') }
        ],
        answer: 0,
        reveal: q(
          '**Bản đồ B** thu nhỏ nhiều hơn. Tỉ lệ **1 : 50 000** nghĩa là mọi độ dài ngoài đường giảm đi **50 000 lần**, còn 1 : 2 000 chỉ giảm 2 000 lần. Số sau càng lớn, bản đồ thu nhỏ càng mạnh để chứa được vùng rộng hơn.',
          '**Map B** shrinks more. Scale **1 : 50 000** divides every ground length by **50 000**, whereas 1 : 2 000 divides by only 2 000. A larger second number shrinks more to cover a wider area.'
        )
      },

      explore: {
        intro: q(
          'Khung giấy bản đồ chỉ rộng **10 cm**. Con chọn **tuyến đường** (giả sử), đoán xem **tỉ lệ** nào vẽ vừa giấy mà lớn nhất, rồi bấm **Vẽ thử**.',
          'The map sheet is only **10 cm** wide. Pick a **route** (assumed), predict which **scale** fits and draws it largest, then press **Draw it**.'
        ),
        widget: 'm5-map-scale/scale-map',
        tasks: [
          { id: 't-fit-stadium', auto: true, text: q('Chọn **Nhà → Sân vận động** (400 m). Tìm tỉ lệ vừa giấy 10 cm mà hình lớn nhất, rồi bấm **Vẽ thử**.', 'Pick **Home → Stadium** (400 m). Find the scale that fits the 10 cm sheet and draws it largest, then press **Draw it**.') },
          { id: 't-fit-museum', auto: true, text: q('Chọn **Nhà → Bảo tàng** (1,5 km). Đoán tỉ lệ vừa giấy mà hình lớn nhất, rồi bấm **Vẽ thử**.', 'Pick **Home → Museum** (1.5 km). Predict the scale that fits and draws it largest, then press **Draw it**.') },
          { id: 't-detail-park', auto: true, text: q('Chọn **Nhà → Công viên** (160 m). Tìm tỉ lệ vẽ đường **dài nhất** mà vẫn vừa giấy, rồi bấm **Vẽ thử**.', 'Pick **Home → Park** (160 m). Find the scale that draws it **longest** and still fits, then press **Draw it**.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Tỉ lệ **1 : n** cho biết 1 cm trên bản đồ ứng với **n cm** ngoài thực tế.', 'Scale **1 : n** means 1 cm on the map represents **n cm** in real life.') },
          { type: 'chain', title: q('Từ bản đồ ra ngoài đường — và ngược lại', 'From map to ground — and back'), items: [
            { svg: picSameUnit,
              alt: q('Tỉ lệ 1 : 1 000: đoạn 1 cm trên bản đồ ứng với 1 000 cm ngoài thực tế, tức 10 m.', 'Scale 1 : 1 000: 1 cm on the map equals 1 000 cm on the ground, or 10 m.'),
              text: q('Hai số trong tỉ lệ luôn cùng đơn vị đo, như cùng là cm.', 'Both numbers in a map scale share the exact same unit, such as cm.') },
            { svg: picToReal,
              alt: q('Trên bản đồ 1 : 4 000, đoạn 2 cm nhân 4 000 được 8 000 cm, đổi ra 80 m.', 'On a 1 : 4 000 map, 2 cm times 4 000 gives 8 000 cm, which is 80 m.'),
              text: q('Tìm độ dài thật: nhân với n rồi đổi ra m hoặc km.', 'For real length: multiply by n, then convert to m or km.') },
            { svg: picToMap,
              alt: q('280 m đổi thành 28 000 cm, chia cho 7 000 được 4 cm trên bản đồ tỉ lệ 1 : 7 000.', '280 m becomes 28 000 cm, divided by 7 000 gives 4 cm on a 1 : 7 000 map.'),
              text: q('Tìm độ dài bản đồ: đổi ra cm trước rồi chia cho n.', 'For map length: convert to cm first, then divide by n.') }
          ] },
          { type: 'check', question: {
            id: 'm5sc-c1', type: 'mcq',
            prompt: q('Trên bản đồ **1 : 50 000**, hai bến xe cách **2 cm** (giả sử). Ngoài đường dài bao xa?', 'On a **1 : 50 000** map, two bus stops are **2 cm** apart (assumed). How far apart are they really?'),
            options: [
              { text: q('1 km ngoài đường thật', '1 km on the ground'), correct: true,
                feedback: q('Chính xác! 2 × 50 000 = 100 000 cm = 1 000 m = 1 km.', 'Exact! 2 × 50 000 = 100 000 cm = 1 000 m = 1 km.') },
              { text: q('100 km ngoài đường thật', '100 km on the ground'),
                feedback: q('2 × 50 000 = 100 000 là số cm. Con đang coi cm như m. Đổi ra m trước, rồi mới đổi ra km.', '2 × 50 000 = 100 000 is in cm. You treated cm as metres. Change to m first, then to km.') },
              { text: q('10 km ngoài đường thật', '10 km on the ground'),
                feedback: q('Từ cm sang km phải bỏ 5 chữ số 0, vì 1 km = 1 000 m = 100 000 cm. Con mới bỏ 4 chữ số.', 'From cm to km you drop 5 zeros, since 1 km = 1 000 m = 100 000 cm. You dropped only 4.') }
            ],
            explain: q('Nhân 2 × 50 000 = 100 000 cm. Đổi 100 000 cm = 1 000 m = 1 km.', 'Multiply 2 × 50 000 = 100 000 cm, which converts to 1 000 m = 1 km.')
          } },
          { type: 'callout', kind: 'myth', text: q(
            '**“Tỉ lệ 1 : 50 000 là 1 cm bằng 50 000 km.”** Sai. Phải cùng đơn vị: 1 cm ứng với 50 000 **cm**, đổi ra 500 m.',
            '**“Scale 1 : 50 000 means 1 cm equals 50 000 km.”** Wrong. Keep one unit: 1 cm stands for 50 000 **cm**, which is 500 m.'
          ) },
          { type: 'chain', title: q('Thước tỉ lệ và mức thu nhỏ', 'Scale bars and shrinking'), items: [
            { svg: picScaleBar,
              alt: q('Thước tỉ lệ chia 4 đoạn bằng nhau ghi 0, 200, 400, 600, 800, mỗi số tính bằng mét.', 'A scale bar divided into four equal blocks marked 0, 200, 400, 600, 800, all in metres.'),
              text: q('Thước tỉ lệ cho đọc ngay độ dài thật mà không cần nhân chia.', 'A scale bar lets you read real distance straight off without multiplying.') },
            { svg: picScaleZoom,
              alt: q('Cùng đoạn đường 20 m: ở tỉ lệ 1 : 1 000 vẽ dài 2 cm, còn ở tỉ lệ 1 : 2 000 vẽ dài 1 cm.', 'Same 20 m road: drawn 2 cm long at 1 : 1 000 and 1 cm long at 1 : 2 000.'),
              text: q('Cùng quãng đường, số n gấp đôi thì nét vẽ ngắn một nửa.', 'For the same road, doubling n cuts the drawn length in half.') }
          ] },
          { type: 'check', question: {
            id: 'm5sc-c2', type: 'numeric',
            figure: {
              svg: picScaleBar350,
              alt: q('Thước tỉ lệ có 3 đoạn 1 cm nối tiếp ghi 0, 350, 700, 1 050, mỗi số tính bằng mét.', 'Scale bar with three 1 cm blocks marked 0, 350, 700, 1 050, all in metres.')
            },
            prompt: q('Thước tỉ lệ ghi **1 cm** là **350 m** (giả sử). Đoạn **4 cm** trên bản đồ dài mấy mét?', 'The scale bar shows **1 cm** equals **350 m** (assumed). How many metres long is a **4 cm** road on this map?'),
            answer: 1400, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 354, feedback: q('354 là cộng 350 + 4. Mỗi 1 cm ứng với 350 m nên 4 cm phải nhân: 350 × 4.', '354 adds 350 + 4. Each 1 cm is 350 m, so multiply 350 × 4.') },
              { value: 1200, feedback: q('Con quên phần 50 m của mỗi đoạn. 350 gồm 300 và 50, phải nhân 4 cả hai phần.', 'You left out the 50 m in each block. 350 is 300 and 50: multiply both parts by 4.') },
              { value: 140, feedback: q('140 m còn chưa tới vạch đầu tiên của thước. Con viết thiếu một chữ số 0.', '140 m does not even reach the first mark on the bar. A zero is missing.') }
            ],
            wrongFeedback: q('Lấy độ dài ứng với 1 cm nhân với số cm: 350 × 4.', 'Multiply the distance for 1 cm by the number of cm: 350 × 4.'),
            explain: q('Mỗi 1 cm ứng với 350 m, nên 4 cm ứng với 350 × 4 = 1 400 m.', 'Each 1 cm stands for 350 m, so 4 cm stands for 350 × 4 = 1 400 m.')
          } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: q('Sơ đồ trung tâm 1 : n nối bốn ô: bản đồ ra thật nhân n, thật ra bản đồ đổi cm chia n, n càng lớn thu nhỏ càng mạnh, thước tỉ lệ đọc ngay mét.', 'Hub diagram around 1 : n with four panels: map to real multiply by n, real to map convert to cm and divide by n, bigger n shrinks more, scale bar reads metres.'),
          caption: q('Mọi quy tắc tỉ lệ bản đồ quanh con số 1 : n.', 'Every map-scale rule around 1 : n.')
        },
        keyPoints: [
          { svg: picSameUnit, alt: q('1 cm ứng với 1 000 cm cùng đơn vị.', '1 cm corresponds to 1 000 cm in the same unit.'), text: q('1 : n luôn cùng đơn vị đo.', '1 : n always shares one unit.') },
          { svg: picToReal, alt: q('2 cm nhân 4 000 ra 8 000 cm bằng 80 m.', '2 cm times 4 000 equals 8 000 cm or 80 m.'), text: q('Bản đồ ra thật: nhân n rồi đổi.', 'Map to real: times n, convert.') },
          { svg: picToMap, alt: q('280 m đổi thành 28 000 cm chia 7 000 ra 4 cm.', '280 m becomes 28 000 cm divided by 7 000 is 4 cm.'), text: q('Thật ra bản đồ: đổi cm, chia n.', 'Real to map: to cm, divide n.') },
          { svg: picHook, alt: q('So sánh hai tỉ lệ 1 : 2 000 và 1 : 50 000.', 'Comparing scales 1 : 2 000 and 1 : 50 000.'), text: q('n càng lớn, thu nhỏ càng mạnh.', 'Bigger n shrinks the map more.') }
        ],
        links: [
          { lesson: 'm5-decimals', note: q('Đổi từ xăng-ti-mét ra mét, ki-lô-mét hoặc chia theo tỉ lệ bản đồ thường cho kết quả là số thập phân.', 'Converting centimetres to metres or kilometres, or dividing by a map scale, often gives decimal numbers.') },
          { lesson: 'm3-km', note: q('Bài trước đổi km, m, cm; bài này dùng ngay bước đổi đơn vị sau khi nhân hoặc chia tỉ lệ.', 'The earlier lesson converted km, m and cm; this one uses those conversions right after scaling.') },
          { lesson: 's3-school-route', note: q('Bài trước chọn đường đi học theo số mét có sẵn; bài này tự đo độ dài thật từ bản đồ có tỉ lệ.', 'The earlier lesson picked routes from given metres; this one finds real lengths from map scales first.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm5sc-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Trên bản đồ **1 : 20 000**, đường tới chợ dài **4 cm** (giả sử). Minh tính độ dài thật: `20 000 : 4 = 5 000 cm`. Vì sao Minh sai?', 'On a **1 : 20 000** map, the market road is **4 cm** (assumed). For the real length Minh gets `20 000 ÷ 4 = 5 000 cm`. Why is it wrong?'),
            options: [
              { text: q('Riêng 1 cm đã là 20 000 cm, nên 4 cm phải dài hơn', '1 cm alone is 20 000 cm, so 4 cm must be longer'), correct: true,
                feedback: q('Đúng rồi! 4 cm là 4 lần 20 000 cm, tức 4 × 20 000 = 80 000 cm = 800 m.', 'Right! 4 cm is 4 times 20 000 cm: 4 × 20 000 = 80 000 cm = 800 m.') },
              { text: q('Đường thật phải đo bằng mét, không được dùng cm', 'A real road needs metres, so cm cannot be used'),
                feedback: q('Tính bằng cm vẫn được, sau đó đổi ra m. Chỗ sai nằm ở phép tính.', 'Working in cm is fine; you can change to m later. The mistake is in the calculation.') },
              { text: q('Phải lấy 20 000 + 4, vì đường thật dài hơn bản đồ', 'It must be 20 000 + 4, as real roads are longer'),
                feedback: q('Đường thật dài hơn là đúng, nhưng mỗi cm lặp lại 20 000 cm nên phải tính 4 lần, không cộng thêm 4.', 'Real roads are longer, yes, but every cm repeats 20 000 cm: take it 4 times instead of adding 4.') }
            ],
            explain: q('Tìm độ dài thật phải nhân độ dài bản đồ với n: 4 × 20 000 = 80 000 cm = 800 m.', 'To find real distance, multiply map length by n: 4 × 20 000 = 80 000 cm = 800 m.')
          },

          {
            id: 'm5sc-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Bản đồ công viên mất góc ghi tỉ lệ (giả sử). Đoạn **3 cm** trên bản đồ ứng với **90 m** ngoài đường. Tỉ lệ bản đồ là bao nhiêu?', 'The scale corner of a park map is torn off (assumed). A **3 cm** map road is **90 m** on the ground. What is the scale?'),
            options: [
              { text: q('Tỉ lệ 1 : 3 000, vì 9 000 cm chia 3 cm', 'Scale 1 : 3 000, from 9 000 cm ÷ 3 cm'), correct: true,
                feedback: q('Chính xác! Đổi 90 m = 9 000 cm, rồi lấy 9 000 : 3 = 3 000, nên tỉ lệ bản đồ là 1 : 3 000.', 'Exact! Convert 90 m = 9 000 cm, then divide 9 000 ÷ 3 = 3 000, giving scale 1 : 3 000.') },
              { text: q('Tỉ lệ 1 : 30, vì lấy thẳng 90 m chia 3 cm', 'Scale 1 : 30, dividing 90 m by 3 cm'),
                feedback: q('Con lấy mét chia cho xăng-ti-mét. Đổi 90 m ra cm trước rồi mới chia.', 'You divided metres by centimetres. Change 90 m to cm first, then divide.') },
              { text: q('Tỉ lệ 1 : 9 000, vì 90 m là 9 000 cm', 'Scale 1 : 9 000, since 90 m is 9 000 cm'),
                feedback: q('9 000 cm ứng với cả đoạn 3 cm. Tỉ lệ phải nói cho riêng 1 cm.', '9 000 cm belongs to the whole 3 cm. The scale must be for just 1 cm.') }
            ],
            explain: q('Đổi cùng đơn vị cm: 90 m = 9 000 cm. Chia cho 3 cm trên bản đồ được 3 000, vậy tỉ lệ là 1 : 3 000.', 'Use one unit: 90 m = 9 000 cm. Dividing by 3 cm gives 3 000, so the scale is 1 : 3 000.')
          },

          {
            id: 'm5sc-p3', type: 'numeric', kind: 'compute',
            prompt: q('Sân trường (giả sử) dài **180 m**. Vẽ sơ đồ theo tỉ lệ **1 : 4 000**, chiều dài sân trên giấy là mấy xăng-ti-mét?', 'A school yard (assumed) is **180 m** long. At scale **1 : 4 000**, how many centimetres long is it on paper?'),
            answer: 4.5, tolerance: 0, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 45, feedback: q('Con chia cho 400 rồi. Mẫu số của tỉ lệ là 4 000, thêm một chữ số 0 nữa.', 'You divided by 400. The scale number is 4 000, with one more zero.') },
              { value: 0.045, feedback: q('Con quên đổi mét ra xăng-ti-mét. 1 m = 100 cm, đổi xong rồi mới chia.', 'You did not change metres to centimetres. 1 m = 100 cm; convert first, then divide.') },
              { value: 4, feedback: q('18 chia 4 còn dư 2. Con chia tiếp phần dư để có phần thập phân.', '18 ÷ 4 leaves 2 over. Keep dividing the remainder to get the decimal part.') }
            ],
            wrongFeedback: q('Đổi 180 m = 18 000 cm rồi lấy 18 000 : 4 000.', 'Convert 180 m = 18 000 cm, then divide 18 000 ÷ 4 000.'),
            explain: q('180 m = 18 000 cm. Chiều dài trên sơ đồ là 18 000 : 4 000 = 4,5 cm.', '180 m = 18 000 cm. Length on the plan is 18 000 ÷ 4 000 = 4.5 cm.')
          },

          {
            id: 'm5sc-p4', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnectRoutes,
              alt: q('Bản đồ tỉ lệ 1 : 6 000 từ Nhà tới Thư viện: đường xanh dài 7 cm và đường cam dài 9 cm, mỗi xăng-ti-mét có một chấm trắng.', 'A 1 : 6 000 map from Home to Library: the blue route is 7 cm and the orange route is 9 cm, with a white dot at each centimetre.')
            },
            prompt: q('Trên bản đồ **1 : 6 000** (giả sử), đường xanh dài **7 cm**, đường cam dài **9 cm**. Chọn đường xanh ngắn hơn ngoài thực tế mấy mét?', 'On a **1 : 6 000** map (assumed), the blue route is **7 cm** and the orange route is **9 cm**. How many metres shorter is the blue route?'),
            options: [
              { text: q('120 m, vì kém 2 cm, mỗi cm là 60 m', '120 m: 2 cm less, each cm is 60 m'), correct: true,
                feedback: q('Đúng! 9 − 7 = 2 cm. Mỗi cm là 6 000 cm = 60 m, nên ngắn hơn 2 × 60 = 120 m.', 'Right! 9 − 7 = 2 cm. Each cm is 6 000 cm = 60 m, so it is 2 × 60 = 120 m shorter.') },
              { text: q('12 m, vì kém 2 cm, mỗi cm là 6 m', '12 m: 2 cm less, each cm is 6 m'),
                feedback: q('Con đổi 6 000 cm ra 6 m. Vì 1 m = 100 cm nên 6 000 cm là 60 m.', 'You changed 6 000 cm into 6 m. Since 1 m = 100 cm, 6 000 cm is 60 m.') },
              { text: q('420 m, vì dài 7 cm, mỗi cm là 60 m', '420 m: 7 cm long, each cm is 60 m'),
                feedback: q('420 m là cả đường xanh. Đề hỏi đường xanh ngắn hơn đường cam bao nhiêu.', '420 m is the whole blue route. The question asks how much shorter it is than the orange one.') }
            ],
            explain: q('Đường xanh ngắn hơn 2 cm. Với 1 cm = 6 000 cm = 60 m thì 2 cm ứng với 120 m.', 'The blue route is 2 cm shorter. At 1 cm = 60 m, 2 cm equals 120 m.')
          }
        ]
      },

      apply: {
        intro: q(
          'Khi đi dã ngoại hay chọn đường đến sân bóng, bản đồ có tỉ lệ giúp con ước tính độ dài và chọn phương tiện hợp lí.',
          'For picnics or heading to a match, map scales help you measure real distances and pick the right way to travel.'
        ),
        questions: [
          {
            id: 'm5sc-a1', type: 'mcq', kind: 'real-world',
            figure: {
              svg: picCurvedTrail,
              alt: q('Đường đi bộ màu xanh lượn quanh hồ từ Cổng tới Đồi thông.', 'A green walking trail winds round a pond from the Gate to Pine hill.')
            },
            prompt: q('Đường quanh hồ uốn cong như hình (giả sử). Muốn đo đúng đường đi trên bản đồ **1 : 5 000**, con làm cách nào?', 'The park trail curves around a pond (assumed). How should you measure the walking trail on this **1 : 5 000** map?'),
            options: [
              { text: q('Đặt sợi chỉ theo đường cong rồi đo sợi chỉ', 'Lay a string along the curve, then measure it'), correct: true,
                feedback: q('Chính xác! Sợi chỉ uốn sát từng khúc cong, kéo thẳng lên thước sẽ cho đúng chiều dài đường đi bộ rồi mới nhân 5 000.', 'Exact! The string follows every bend; straighten it against a ruler to get the true map length before multiplying by 5 000.') },
              { text: q('Đặt thước thẳng nối thẳng Cổng tới Đồi thông', 'Put a straight ruler from Gate to Pine Hill'),
                feedback: q('Nối thẳng đi xuyên qua mặt hồ sẽ ngắn hơn rất nhiều so với con đường đi bộ uốn cong thực tế.', 'A straight ruler cuts across the water and gives a much shorter length than the real curved path.') },
              { text: q('Đo bề ngang mặt hồ rồi nhân đôi kết quả', 'Measure straight across the pond and double it'),
                feedback: q('Mỗi con đường cong một kiểu, không có quy tắc nhân đôi. Con phải đo đúng theo đường đi.', 'Every trail curves differently, so there is no doubling rule. Measure along the trail itself.') }
            ],
            explain: q('Đường cong phải đo bằng sợi chỉ đặt sát theo nét vẽ, sau đó kéo thẳng đo bằng thước rồi mới nhân với mẫu số tỉ lệ.', 'Measure curved paths by tracing with a string, straightening it along a ruler, then scaling up.')
          },

          {
            id: 'm5sc-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Khung giấy A4 dài **26 cm** (giả sử). Vẽ con đường **9 km** (giả sử) theo tỉ lệ **1 : 30 000**, con đường có vừa khung không?', 'An A4 frame is **26 cm** long (assumed). At scale **1 : 30 000**, does a **9 km** road (assumed) fit inside it?'),
            options: [
              { text: q('Không vừa, vì đoạn vẽ dài tới 30 cm', 'Does not fit, as the drawing is 30 cm'), correct: true,
                feedback: q('Chính xác! 9 km = 900 000 cm; 900 000 : 30 000 = 30 cm, dài hơn khung 26 cm mất 4 cm nên không vừa.', 'Exact! 9 km = 900 000 cm; 900 000 ÷ 30 000 = 30 cm, which exceeds the 26 cm frame by 4 cm.') },
              { text: q('Vẽ vừa, vì tính ra chỉ dài 3 cm thôi', 'Fits easily, coming out to only 3 cm long'),
                feedback: q('Con đổi thiếu một chữ số 0. 1 km = 100 000 cm, vậy 9 km là bao nhiêu cm?', 'One zero is missing. 1 km = 100 000 cm, so how many cm are in 9 km?') },
              { text: q('Vẽ vừa, vì 26 cm chứa được 78 km', 'Fits easily, since 26 cm holds 78 km'),
                feedback: q('26 × 30 000 = 780 000 cm chỉ đổi ra 7,8 km (chia 100 000), không phải 78 km, nên vẫn ngắn hơn 9 km.', '26 × 30 000 = 780 000 cm equals only 7.8 km (divide by 100 000), not 78 km, so 9 km still overflows.') }
            ],
            explain: q('Đổi 9 km = 900 000 cm. Trên giấy cần vẽ 900 000 : 30 000 = 30 cm > 26 cm, nên không vừa khung giấy A4.', '9 km = 900 000 cm. On paper it needs 900 000 ÷ 30 000 = 30 cm > 26 cm, so it does not fit on the A4 frame.')
          },

          {
            id: 'm5sc-a3', type: 'classify', kind: 'real-world',
            prompt: q('Xếp mỗi bản đồ (giả sử) vào nhóm tỉ lệ phù hợp nhất để in vừa một trang giấy.', 'Sort each map (assumed) into the best scale group to fit on one sheet of paper.'),
            buckets: [
              { id: 'large', label: q('Số n nhỏ (vùng nhỏ, rõ chi tiết)', 'Small n (small area, more detail)') },
              { id: 'small', label: q('Số n lớn (vùng rộng, ít chi tiết)', 'Large n (wide area, less detail)') }
            ],
            items: [
              { text: q('Sơ đồ phòng học và sân trường', 'Plan of classrooms and school yard'), bucket: 'large', feedback: q('Khuôn viên trường chỉ rộng vài chục đến vài trăm mét nên dùng tỉ lệ lớn để thấy rõ chi tiết.', 'A school ground is only tens to hundreds of metres across, so a large scale shows clear detail.') },
              { text: q('Bản đồ cả một tỉnh', 'Map of an entire province'), bucket: 'small', feedback: q('Cả một tỉnh rộng hàng trăm ki-lô-mét nên cần thu nhỏ rất mạnh (tỉ lệ nhỏ).', 'A province spans hundreds of km, so it needs heavy shrinking (small scale).') },
              { text: q('Sơ đồ vườn rau của trường', 'Plan of the school vegetable garden'), bucket: 'large', feedback: q('Vườn rau diện tích nhỏ, cần tỉ lệ lớn mới nhìn thấy từng luống rau.', 'A small garden needs a large scale so individual beds are visible.') },
              { text: q('Bản đồ đường nối hai thành phố', 'Road map between two cities'), bucket: 'small', feedback: q('Quãng đường giữa hai thành phố dài hàng chục đến hàng trăm ki-lô-mét nên cần tỉ lệ nhỏ.', 'Intercity highways span tens or hundreds of km, requiring a small scale.') }
            ],
            explain: q('Vùng nhỏ cần rõ chi tiết chọn số n nhỏ (tỉ lệ lớn); vùng rộng hàng trăm km chọn số n lớn (tỉ lệ nhỏ).', 'Small areas needing detail use small n (large scale); wide regions use large n (small scale).')
          },

          {
            id: 'm5sc-a4', type: 'mcq', kind: 'real-world',
            prompt: q('Bản đồ **1 : 25 000** ghi đường tới sân bóng dài **8 cm** (giả sử). Con có **15 phút**; đi bộ 1 km hết 15 phút, đạp xe hết 5 phút (giả sử). Chọn cách nào kịp giờ?', 'On a **1 : 25 000** map, the pitch road is **8 cm** (assumed). You have **15 min**; walking 1 km takes 15 min, cycling takes 5 min (assumed). How should you go?'),
            options: [
              { text: q('Đạp xe, vì đường dài 2 km chỉ mất 10 phút', 'Cycle, as the 2 km ride takes 10 minutes'), correct: true,
                feedback: q('Đúng! 8 × 25 000 = 200 000 cm = 2 km. Đạp xe mất 2 × 5 = 10 phút (kịp), còn đi bộ mất 30 phút (muộn).', 'Right! 8 × 25 000 = 200 000 cm = 2 km. Cycling takes 2 × 5 = 10 min (on time); walking takes 30 min (late).') },
              { text: q('Đi bộ cũng kịp, vì đường chỉ dài 200 m', 'Walking works too, as it is only 200 m'),
                feedback: q('Con chia 200 000 cho 1 000 rồi. 1 m = 100 cm, con đổi lại ra mét rồi tính xem đi bộ hết mấy phút.', 'You divided 200 000 by 1 000. Since 1 m = 100 cm, change to metres again, then find the walking time.') },
              { text: q('Đạp xe cũng không kịp, vì đường dài tới 20 km', 'Even cycling is late, as the road is 20 km'),
                feedback: q('Con mới bỏ 4 chữ số 0. 1 km = 100 000 cm, con đổi lại rồi tính xem đạp xe hết mấy phút.', 'You dropped only 4 zeros. Since 1 km = 100 000 cm, change it again, then find the cycling time.') }
            ],
            explain: q('Quãng đường thật là 8 × 25 000 = 200 000 cm = 2 km. Đạp xe mất 10 phút < 15 phút nên kịp giờ.', 'Real distance is 8 × 25 000 = 200 000 cm = 2 km. Cycling takes 10 min < 15 min, so you make it on time.')
          }
        ],
        mission: q(
          'Cùng bố mẹ mở một bản đồ giấy hoặc bản đồ du lịch ở nhà, tìm dòng ghi tỉ lệ hoặc thước tỉ lệ ở góc bản đồ, rồi đo thử khoảng cách giữa hai địa điểm quen thuộc và đổi ra km nhé.',
          'With a parent, open a paper or tourist map at home, find its scale or scale bar, measure between two familiar places and change it to km.'
        )
      },

      review: {
        cards: [
          { id: 'm5sc-r1',
            front: q('Tỉ lệ bản đồ 1 : 1 000 cho biết điều gì?', 'What does a map scale of 1 : 1 000 mean?'),
            back: q('1 cm trên bản đồ ứng với 1 000 cm (tức 10 m) ngoài thực tế.', '1 cm on the map stands for 1 000 cm (10 m) in real life.'),
            figure: { svg: picSameUnit, alt: q('1 cm ứng với 1 000 cm cùng đơn vị.', '1 cm stands for 1 000 cm in the same unit.') } },
          { id: 'm5sc-r2',
            front: q('Muốn tìm độ dài thật từ bản đồ tỉ lệ 1 : n, ta làm những bước nào?', 'What steps find the real distance from a 1 : n map?'),
            back: q('Nhân độ dài đo trên bản đồ với n, rồi đổi từ cm sang m (chia 100) hoặc km (chia 100 000).', 'Multiply the map length by n, then convert cm to m (÷ 100) or km (÷ 100 000).'),
            figure: { svg: picToReal, alt: q('Nhân độ dài bản đồ với n rồi đổi đơn vị.', 'Multiply map length by n then convert units.') } },
          { id: 'm5sc-r3',
            front: q('Muốn tìm độ dài trên bản đồ tỉ lệ 1 : n khi biết độ dài thật, ta làm thế nào?', 'How do you find map length at scale 1 : n from a real distance?'),
            back: q('Đổi độ dài thật sang cm trước, rồi chia cho n.', 'Convert the real distance to cm first, then divide by n.'),
            figure: { svg: picToMap, alt: q('Đổi sang cm trước rồi chia cho n.', 'Convert to cm first then divide by n.') } },
          { id: 'm5sc-r4',
            front: q('Giữa tỉ lệ 1 : 2 000 và 1 : 200 000, bản đồ nào thu nhỏ nhiều hơn?', 'Between 1 : 2 000 and 1 : 200 000, which map shrinks more?'),
            back: q('1 : 200 000 thu nhỏ nhiều hơn (vẽ được vùng rộng hơn nhưng ít chi tiết hơn).', '1 : 200 000 shrinks more (covers a wider area with less detail).') },
          { id: 'm5sc-r5',
            front: q('Thước tỉ lệ trên bản đồ giúp ích gì?', 'How does a scale bar on a map help?'),
            back: q('Cho đọc trực tiếp độ dài thật của từng đoạn 1 cm mà không cần nhân chia số lớn.', 'It lets you read real distances for each cm block directly without big multiplications.'),
            figure: { svg: picScaleBar, alt: q('Thước tỉ lệ chia bốn đoạn đều nhau.', 'A scale bar divided into four equal blocks.') } },
          { id: 'm5sc-r6',
            front: q('Vì sao không dùng thước thẳng nối hai đầu khi đo đường cong trên bản đồ?', 'Why not place a straight ruler between two endpoints to measure a curved road on a map?'),
            back: q('Vì đoạn thẳng luôn ngắn hơn đường cong; phải đặt dây sát đường cong rồi kéo thẳng lên thước.', 'A straight segment is shorter than the curve; trace the curve with a cord, then measure it straight.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
