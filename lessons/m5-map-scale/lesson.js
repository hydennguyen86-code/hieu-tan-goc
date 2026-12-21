/* m5-map-scale — 1 cm trên bản đồ là bao xa ngoài đường? (Toán 5, CT GDPT 2018: Tỉ lệ bản đồ).
 * Grade 5 rules: Vietnamese decimals use comma (4,5; 3,5), English use dot (4.5; 3.5); no %; no area scaling.
 * Every SVG uses viewBox width 400, VI/number font-size >= 22, bilingual labels via KL.svg.t, and exact scale lengths. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#ea580c', PURPLE = '#7c3aed', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function B(size, fill) { return { size: size || 22, weight: 800, fill: fill || INK }; }

  /* ---------- hook: two equal-sized map cards (1 : 2 000 vs 1 : 50 000) with ? ---------- */
  var picHook = card(
    '<rect class="map-card" x="20" y="34" width="156" height="134" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>' +
    T(98, 70, 'Bản đồ A', 'Map A', B(22, BLUE)) +
    '<text x="98" y="144" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">1 : 2 000</text>' +
    '<text x="200" y="110" text-anchor="middle" font-size="30" font-weight="800" fill="' + RED + '">?</text>' +
    '<rect class="map-card" x="224" y="34" width="156" height="134" rx="14" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="3"/>' +
    T(302, 70, 'Bản đồ B', 'Map B', B(22, ORANGE)) +
    '<text x="302" y="144" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">1 : 50 000</text>',
    202
  );

  /* ---------- chain 1: 40 px = 1 cm across all three bars (40, 80, 160 px -> 1, 2, 4 cm) ---------- */
  var picSameUnit = card(
    '<text x="200" y="40" text-anchor="middle" font-size="26" font-weight="800" fill="' + BLUE + '">1 : 1 000</text>' +
    '<rect class="cm-bar-1" x="48" y="66" width="40" height="24" rx="4" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    '<text x="68" y="122" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">1 cm</text>' +
    arrow(102, 78, 152, 78, ORANGE, 4.5) +
    '<rect x="162" y="54" width="210" height="50" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<text x="267" y="88" text-anchor="middle" font-size="24" font-weight="800" fill="' + GREEN + '">1 000 cm</text>' +
    '<text x="267" y="134" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">= 10 m</text>' +
    T(200, 174, 'Cùng đơn vị cm', 'Same unit: cm', B(22, MUTED)),
    218
  );

  /* 2 cm at 1 : 4 000 -> 8 000 cm = 80 m */
  var picToReal = card(
    '<text x="200" y="34" text-anchor="middle" font-size="24" font-weight="800" fill="' + BLUE + '">1 : 4 000</text>' +
    '<rect class="cm-bar-2" x="28" y="64" width="80" height="24" rx="4" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    '<text x="68" y="118" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">2 cm</text>' +
    arrow(120, 76, 198, 76, ORANGE, 4.5) +
    '<text x="159" y="118" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">× 4 000</text>' +
    '<rect x="210" y="52" width="168" height="48" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<text x="294" y="84" text-anchor="middle" font-size="24" font-weight="800" fill="' + GREEN + '">8 000 cm</text>' +
    '<text x="200" y="162" text-anchor="middle" font-size="26" font-weight="800" fill="' + INK + '">8 000 cm = 80 m</text>',
    190
  );

  /* 280 m = 28 000 cm at 1 : 7 000 -> 4 cm (bar width 160 px = 4 * 40 px; disjoint from all later questions) */
  var picToMap = card(
    '<text x="200" y="38" text-anchor="middle" font-size="24" font-weight="800" fill="' + PURPLE + '">1 : 7 000</text>' +
    '<text x="200" y="76" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">280 m = 28 000 cm</text>' +
    '<text x="200" y="114" text-anchor="middle" font-size="24" font-weight="800" fill="' + ORANGE + '">28 000 : 7 000 = 4 cm</text>' +
    '<rect class="cm-bar-4" x="120" y="136" width="160" height="26" rx="4" fill="#f3e8ff" stroke="' + PURPLE + '" stroke-width="3"/>' +
    '<text x="200" y="192" text-anchor="middle" font-size="22" font-weight="800" fill="' + PURPLE + '">4 cm</text>',
    210
  );

  /* ---------- chain 2: graphic scale bar & curved road ---------- */
  var picScaleBar = (function () {
    var s = '', i, x0 = 56, w = 72;
    for (i = 0; i < 4; i++) {
      s += '<rect class="sb-seg" x="' + (x0 + i * w) + '" y="70" width="' + w + '" height="22" fill="' + (i % 2 === 0 ? INK : '#ffffff') + '" stroke="' + INK + '" stroke-width="2.5"/>';
    }
    var labels = ['0', '200', '400', '600', '800 m'];
    for (i = 0; i < labels.length; i++) {
      var anc = i === 0 ? 'start' : i === 4 ? 'end' : 'middle';
      s += '<text x="' + (x0 + i * w) + '" y="124" text-anchor="' + anc + '" font-size="22" font-weight="800" fill="' + INK + '">' + labels[i] + '</text>';
    }
    s += T(200, 166, 'Thước tỉ lệ: 1 đoạn = 200 m', 'Scale bar: 1 block = 200 m', B(22, BLUE));
    return card(s, 214);
  })();

  /* same 20 m road at 1 : 1 000 (2 cm = 80 px) vs 1 : 2 000 (1 cm = 40 px) */
  var picScaleZoom = card(
    T(200, 32, 'Cùng đoạn đường 20 m', 'Same 20 m road', B(22, INK)) +
    '<text x="96" y="100" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">1 : 1 000</text>' +
    '<rect class="zoom-bar-2" x="172" y="80" width="80" height="24" rx="4" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    '<text x="296" y="100" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">2 cm</text>' +
    '<text x="96" y="156" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">1 : 2 000</text>' +
    '<rect class="zoom-bar-1" x="172" y="136" width="40" height="24" rx="4" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="3"/>' +
    '<text x="296" y="156" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">1 cm</text>',
    194
  );

  /* check 2 figure: scale bar 1 cm = 350 m (3 equal 90 px segments: 0, 350, 700, 1 050 m; does NOT show 1 400 m) */
  var picScaleBar350 = (function () {
    var s = '', i, x0 = 65, w = 90;
    for (i = 0; i < 3; i++) {
      s += '<rect class="sb350-seg" x="' + (x0 + i * w) + '" y="56" width="' + w + '" height="24" fill="' + (i % 2 === 0 ? BLUE : '#ffffff') + '" stroke="' + BLUE + '" stroke-width="2.5"/>';
    }
    var ticks = ['0', '350', '700', '1 050 m'];
    for (i = 0; i < ticks.length; i++) {
      var anc = i === 0 ? 'start' : i === 3 ? 'end' : 'middle';
      s += '<text x="' + (x0 + i * w) + '" y="114" text-anchor="' + anc + '" font-size="22" font-weight="800" fill="' + INK + '">' + ticks[i] + '</text>';
    }
    s += T(200, 154, 'Mỗi đoạn dài 1 cm', 'Each block is 1 cm', B(22, MUTED));
    return card(s, 198);
  })();

  /* ---------- summary map: hub-and-spoke cycle around central 1 : n badge (400x480) ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 480" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="480" rx="16" fill="#f8fafc"/>';
    // 4 quadrant cards
    s += '<rect class="hub-card" x="12" y="14" width="180" height="162" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += T(102, 50, 'Bản đồ → Thật', 'Map → Real', B(22, BLUE));
    s += '<text x="102" y="114" text-anchor="middle" font-size="28" font-weight="800" fill="' + INK + '">× n</text>';
    s += '<text x="102" y="156" text-anchor="middle" font-size="22" font-weight="700" fill="' + MUTED + '">cm → m, km</text>';

    s += '<rect class="hub-card" x="208" y="14" width="180" height="162" rx="14" fill="#f3e8ff" stroke="' + PURPLE + '" stroke-width="2.5"/>';
    s += T(298, 50, 'Thật → Bản đồ', 'Real → Map', B(22, PURPLE));
    s += '<text x="298" y="114" text-anchor="middle" font-size="28" font-weight="800" fill="' + INK + '">: n</text>';
    s += T(298, 146, 'đổi cm trước', 'to cm first', B(22, MUTED));

    s += '<rect class="hub-card" x="12" y="302" width="180" height="164" rx="14" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += T(102, 338, 'n càng lớn', 'Bigger n', B(22, ORANGE));
    s += T(102, 396, 'thu nhỏ mạnh', 'shrinks more', B(22, INK));

    s += '<rect class="hub-card" x="208" y="302" width="180" height="164" rx="14" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += T(298, 338, 'Thước tỉ lệ', 'Scale bar', B(22, GREEN));
    s += T(298, 396, 'đọc ngay mét', 'read metres', B(22, INK));

    // connecting lines to center hub
    s += '<line x1="102" y1="176" x2="170" y2="212" stroke="#94a3b8" stroke-width="3"/>';
    s += '<line x1="298" y1="176" x2="230" y2="212" stroke="#94a3b8" stroke-width="3"/>';
    s += '<line x1="102" y1="302" x2="170" y2="266" stroke="#94a3b8" stroke-width="3"/>';
    s += '<line x1="298" y1="302" x2="230" y2="266" stroke="#94a3b8" stroke-width="3"/>';

    // center 1 : n badge
    s += '<rect x="132" y="206" width="136" height="66" rx="33" fill="' + INK + '"/>';
    s += '<text x="200" y="248" text-anchor="middle" font-size="28" font-weight="800" fill="#ffffff">1 : n</text>';
    return s + '</svg>';
  })();

  /* ---------- p4 connect figure: two routes from Home to Library at exact 40 px = 1 cm ---------- */
  /* Blue route: (70,160)->(270,160) [200px=5cm] + (270,160)->(270,80) [80px=2cm] = 280px = 7 cm
   * Orange route: (70,160)->(70,40) [120px=3cm] + (70,40)->(270,40) [200px=5cm] + (270,40)->(270,80) [40px=1cm] = 360px = 9 cm */
  var picConnectRoutes = card(
    '<line class="route-orange" x1="70" y1="160" x2="70" y2="40" stroke="' + ORANGE + '" stroke-width="6" stroke-linecap="round"/>' +
    '<line class="route-orange" x1="70" y1="40" x2="270" y2="40" stroke="' + ORANGE + '" stroke-width="6" stroke-linecap="round"/>' +
    '<line class="route-orange" x1="270" y1="40" x2="270" y2="80" stroke="' + ORANGE + '" stroke-width="6" stroke-linecap="round"/>' +
    '<line class="route-blue" x1="70" y1="160" x2="270" y2="160" stroke="' + BLUE + '" stroke-width="6" stroke-linecap="round"/>' +
    '<line class="route-blue" x1="270" y1="160" x2="270" y2="80" stroke="' + BLUE + '" stroke-width="6" stroke-linecap="round"/>' +
    '<circle cx="70" cy="160" r="8" fill="' + GREEN + '"/>' +
    '<circle cx="270" cy="80" r="8" fill="' + RED + '"/>' +
    T(64, 194, 'Nhà', 'Home', B(22, GREEN)) +
    T(334, 82, 'Thư viện', 'Library', B(22, RED)) +
    '<text x="170" y="30" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">9 cm</text>' +
    '<text x="170" y="148" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">7 cm</text>' +
    '<text x="278" y="212" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">1 : 6 000</text>',
    236
  );

  /* ---------- a1 figure: curved walking trail around a pond vs straight 4 cm dashed line ---------- */
  var picCurvedTrail = card(
    '<ellipse cx="200" cy="134" rx="86" ry="38" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>' +
    '<path d="M56,134 Q200,16 344,134" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round"/>' +
    '<line x1="56" y1="134" x2="344" y2="134" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="8 6"/>' +
    '<circle cx="56" cy="134" r="7" fill="' + INK + '"/>' +
    '<circle cx="344" cy="134" r="7" fill="' + INK + '"/>' +
    T(56, 174, 'Cổng', 'Gate', B(22, INK)) +
    T(324, 174, 'Đồi thông', 'Pine hill', B(22, INK)) +
    '<text x="200" y="128" text-anchor="middle" font-size="22" font-weight="800" fill="' + MUTED + '">4 cm</text>',
    220
  );

  KL.registerLesson({
    id: 'm5-map-scale',
    version: 1,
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
          'Khung giấy bản đồ chỉ rộng **10 cm**. Con bấm đổi **tỉ lệ** và chọn **tuyến đường** (giả sử) để xem khi nào đoạn đường vừa khung giấy nhé.',
          'The map sheet is **10 cm** wide. Tap different **scales** and **routes** (assumed) to see when a route fits on the paper.'
        ),
        widget: 'm5-map-scale/scale-map',
        tasks: [
          { id: 't-fit-stadium', auto: true, text: q('Đoạn **Nhà → Sân vận động** (400 m) đang tràn giấy 10 cm. Đổi sang tỉ lệ vừa khung mà hình vẫn lớn nhất.', 'The **Home → Stadium** route (400 m) overflows the 10 cm sheet. Switch to the scale that fits while staying largest.') },
          { id: 't-fit-museum', auto: true, text: q('Chọn **Nhà → Bảo tàng** (1,5 km) rồi chọn tỉ lệ để vẽ gọn trong giấy 10 cm.', 'Pick **Home → Museum** (1.5 km) and choose the scale that fits inside 10 cm.') },
          { id: 't-detail-park', auto: true, text: q('Chọn **Nhà → Công viên** (160 m) và chọn tỉ lệ làm đoạn đường hiện **dài nhất** mà vẫn vừa giấy.', 'Pick **Home → Park** (160 m) and choose the scale giving the **longest** drawing that still fits.') }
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
              { text: q('1 km ngoài đường thật', '1 km in real life'), correct: true,
                feedback: q('Chính xác! 2 × 50 000 = 100 000 cm = 1 000 m = 1 km.', 'Exact! 2 × 50 000 = 100 000 cm = 1 000 m = 1 km.') },
              { text: q('100 km ngoài đường thật', '100 km in real life'),
                feedback: q('2 × 50 000 = 100 000 là **cm**, không phải mét. Phải chia cho 100 000 mới ra km: 1 km.', '2 × 50 000 = 100 000 is in **cm**, not metres. Divide by 100 000 to get km: 1 km.') },
              { text: q('10 km ngoài đường thật', '10 km in real life'),
                feedback: q('Vì 1 km = 1 000 m = 100 000 cm, đổi từ cm sang km cần bỏ 5 chữ số 0, được 1 km.', 'Since 1 km = 1 000 m = 100 000 cm, drop 5 zeros to convert cm to km: 1 km.') }
            ],
            explain: q('Nhân 2 × 50 000 = 100 000 cm. Đổi 100 000 cm = 1 000 m = 1 km.', 'Multiply 2 × 50 000 = 100 000 cm, which converts to 1 000 m = 1 km.')
          } },
          { type: 'callout', kind: 'myth', text: q(
            '**“Tỉ lệ 1 : 50 000 là 1 cm bằng 50 000 km.”** Sai. Phải cùng đơn vị: 1 cm ứng với 50 000 **cm**, đổi ra 500 m.',
            '**“Scale 1 : 50 000 means 1 cm equals 50 000 km.”** Wrong. Keep one unit: 1 cm stands for 50 000 **cm**, which is 500 m.'
          ) },
          { type: 'chain', title: q('Thước tỉ lệ và mức thu nhỏ', 'Scale bars and shrinking'), items: [
            { svg: picScaleBar,
              alt: q('Thước tỉ lệ chia 4 đoạn bằng nhau ghi 0, 200, 400, 600, 800 m.', 'A scale bar divided into four equal blocks marked 0, 200, 400, 600, 800 m.'),
              text: q('Thước tỉ lệ cho đọc ngay độ dài thật mà không cần nhân chia.', 'A scale bar lets you read real distance straight off without multiplying.') },
            { svg: picScaleZoom,
              alt: q('Cùng đoạn đường 20 m: ở tỉ lệ 1 : 1 000 vẽ dài 2 cm, còn ở tỉ lệ 1 : 2 000 vẽ dài 1 cm.', 'Same 20 m road: drawn 2 cm long at 1 : 1 000 and 1 cm long at 1 : 2 000.'),
              text: q('Cùng quãng đường, số n gấp đôi thì nét vẽ ngắn một nửa.', 'For the same road, doubling n cuts the drawn length in half.') }
          ] },
          { type: 'check', question: {
            id: 'm5sc-c2', type: 'numeric',
            figure: {
              svg: picScaleBar350,
              alt: q('Thước tỉ lệ có 3 đoạn 1 cm nối tiếp ghi 0, 350, 700, 1 050 m.', 'Scale bar with three 1 cm blocks marked 0, 350, 700, 1 050 m.')
            },
            prompt: q('Thước tỉ lệ ghi **1 cm** là **350 m** (giả sử). Đoạn **4 cm** trên bản đồ dài mấy mét?', 'The scale bar shows **1 cm** equals **350 m** (assumed). How many metres long is a **4 cm** road on this map?'),
            answer: 1400, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 354, feedback: q('354 là cộng 350 + 4. Mỗi 1 cm ứng với 350 m nên 4 cm phải nhân: 350 × 4.', '354 adds 350 + 4. Each 1 cm is 350 m, so multiply 350 × 4.') },
              { value: 1200, feedback: q('Con quên nhân phần 50 m: 4 × 300 = 1 200 và 4 × 50 = 200, cộng lại là 1 400 m.', 'Do not forget the 50 m part: 4 × 300 = 1 200 and 4 × 50 = 200, total 1 400 m.') },
              { value: 140, feedback: q('140 bị thiếu một chữ số 0 cuối. 350 × 4 = 1 400 m.', '140 is missing a trailing zero. 350 × 4 = 1 400 m.') }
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
            prompt: q('Trên bản đồ tỉ lệ **1 : 20 000**, đường từ nhà tới chợ dài **4 cm** (giả sử). Minh tính độ dài thật bằng `20 000 : 4 = 5 000 cm`. Minh sai ở đâu?', 'On a **1 : 20 000** map, the road to the market is **4 cm** (assumed). Minh divides `20 000 ÷ 4 = 5 000 cm` for the real length. What is wrong?'),
            options: [
              { text: q('Phải nhân 4 với 20 000 để ra độ dài thật', 'Multiply 4 by 20 000 for the real length'), correct: true,
                feedback: q('Đúng rồi! Đi từ bản đồ nhỏ ra đường thật lớn hơn phải làm phép nhân: 4 × 20 000 = 80 000 cm = 800 m.', 'Right! Going from a small map to the larger real road requires multiplying: 4 × 20 000 = 80 000 cm = 800 m.') },
              { text: q('Minh làm đúng phép chia nhưng đổi sai sang mét', 'Division is right, only the metre step failed'),
                feedback: q('Nếu chia thì đường 4 cm lại ngắn hơn cả 1 cm (20 000 cm), vô lí. Từ bản đồ ra thực tế phải nhân.', 'Dividing would make 4 cm shorter on the ground than 1 cm (20 000 cm)! Always multiply going from map to real.') },
              { text: q('Phải cộng 4 với 20 000 vì đi từ nhỏ ra lớn', 'Add 4 and 20 000 to go from map to ground'),
                feedback: q('Mỗi 1 cm lặp lại 20 000 cm, nên 4 cm là 4 lần 20 000 cm (phép nhân), không phải phép cộng.', 'Each 1 cm repeats 20 000 cm, so 4 cm is 4 times 20 000 cm (multiplication), not addition.') }
            ],
            explain: q('Tìm độ dài thật phải nhân độ dài bản đồ với n: 4 × 20 000 = 80 000 cm = 800 m.', 'To find real distance, multiply map length by n: 4 × 20 000 = 80 000 cm = 800 m.')
          },

          {
            id: 'm5sc-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Một tấm bản đồ công viên bị rách mất góc ghi tỉ lệ (giả sử). Con đo đoạn đường dài **3 cm** trên bản đồ và biết ngoài đường dài **90 m**. Tỉ lệ của tấm bản đồ là bao nhiêu?', 'The scale corner of a park map is torn off (assumed). A **3 cm** road on the map measures **90 m** on the ground. What is the map’s scale?'),
            options: [
              { text: q('Tỉ lệ 1 : 3 000, vì 9 000 cm chia 3 cm', 'Scale 1 : 3 000, from 9 000 cm ÷ 3 cm'), correct: true,
                feedback: q('Chính xác! Đổi 90 m = 9 000 cm, rồi lấy 9 000 : 3 = 3 000, nên tỉ lệ bản đồ là 1 : 3 000.', 'Exact! Convert 90 m = 9 000 cm, then divide 9 000 ÷ 3 = 3 000, giving scale 1 : 3 000.') },
              { text: q('Tỉ lệ 1 : 30, vì lấy thẳng 90 m chia 3 cm', 'Scale 1 : 30, dividing 90 m by 3 cm directly'),
                feedback: q('Con quên đổi 90 m ra cùng đơn vị cm trước khi chia. 90 m = 9 000 cm, chia 3 phải ra 3 000.', 'Convert 90 m to centimetres before dividing: 90 m = 9 000 cm, divided by 3 gives 3 000.') },
              { text: q('Tỉ lệ 1 : 9 000, vì đổi 90 m bằng 9 000 cm', 'Scale 1 : 9 000, since 90 m equals 9 000 cm'),
                feedback: q('9 000 cm là độ dài thật của cả 3 cm trên bản đồ. Tỉ lệ 1 : n tính cho 1 cm nên cần chia cho 3: 1 : 3 000.', '9 000 cm corresponds to all 3 cm on the map. Scale 1 : n is for 1 cm, so divide by 3: 1 : 3 000.') }
            ],
            explain: q('Đổi cùng đơn vị cm: 90 m = 9 000 cm. Chia cho 3 cm trên bản đồ được 3 000, vậy tỉ lệ là 1 : 3 000.', 'Use one unit: 90 m = 9 000 cm. Dividing by 3 cm gives 3 000, so the scale is 1 : 3 000.')
          },

          {
            id: 'm5sc-p3', type: 'numeric', kind: 'compute',
            prompt: q('Một sân trường (giả sử) dài **180 m**. Khi vẽ sơ đồ sân theo tỉ lệ **1 : 4 000**, chiều dài sân trên giấy là bao nhiêu xăng-ti-mét?', 'A school yard (assumed) is **180 m** long. Drawn on a plan at scale **1 : 4 000**, how many centimetres long is it on paper?'),
            answer: 4.5, tolerance: 0, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 45, feedback: q('45 cm là chia cho 400 thay vì 4 000. Đổi 180 m = 18 000 cm, rồi 18 000 : 4 000 = 4,5 cm.', '45 cm divides by 400 instead of 4 000. 180 m = 18 000 cm, and 18 000 ÷ 4 000 = 4.5 cm.') },
              { value: 0.045, feedback: q('Con quên đổi 180 m ra cm trước khi chia. 180 m = 18 000 cm, chia 4 000 được 4,5 cm.', 'Convert 180 m to 18 000 cm before dividing by 4 000 to get 4.5 cm.') },
              { value: 4, feedback: q('18 : 4 = 4 dư 2, tức 4,5 cm (4 cm rưỡi), không bỏ phần thập phân 0,5.', '18 ÷ 4 = 4.5 cm—do not drop the 0.5 decimal part.') }
            ],
            wrongFeedback: q('Đổi 180 m = 18 000 cm rồi lấy 18 000 : 4 000.', 'Convert 180 m = 18 000 cm, then divide 18 000 ÷ 4 000.'),
            explain: q('180 m = 18 000 cm. Chiều dài trên sơ đồ là 18 000 : 4 000 = 4,5 cm.', '180 m = 18 000 cm. Length on the plan is 18 000 ÷ 4 000 = 4.5 cm.')
          },

          {
            id: 'm5sc-p4', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnectRoutes,
              alt: q('Bản đồ tỉ lệ 1 : 6 000 từ Nhà tới Thư viện: đường xanh dài 7 cm và đường cam dài 9 cm.', 'A 1 : 6 000 map from Home to Library: blue route is 7 cm and orange route is 9 cm.')
            },
            prompt: q('Nối bài Sơ đồ đường đi và Ki-lô-mét: trên bản đồ tỉ lệ **1 : 6 000** (giả sử), đường xanh dài **7 cm**, đường cam dài **9 cm**. Chọn đường xanh sẽ ngắn hơn ngoài thực tế mấy mét?', 'Connecting to School Routes and Kilometres: on a **1 : 6 000** map (assumed), the blue route is **7 cm** and the orange route is **9 cm**. How many metres shorter is the blue route in real life?'),
            options: [
              { text: q('120 m, vì ngắn hơn 2 cm trên bản đồ', '120 m, being 2 cm shorter on the map'), correct: true,
                feedback: q('Đúng! Đường xanh ngắn hơn 9 − 7 = 2 cm; 2 × 6 000 = 12 000 cm = 120 m.', 'Right! Blue is 9 − 7 = 2 cm shorter; 2 × 6 000 = 12 000 cm = 120 m.') },
              { text: q('12 m, vì lấy 2 × 6 000 rồi chia 1 000', '12 m, dividing 12 000 cm by 1 000 instead'),
                feedback: q('1 m = 100 cm, không phải 1 000 cm. Đổi 12 000 cm sang mét là chia 100, được 120 m.', '1 m = 100 cm, not 1 000 cm. Divide 12 000 cm by 100 to get 120 m.') },
              { text: q('60 m, vì chỉ nhân 1 cm với 6 000 cm', '60 m, scaling only 1 cm instead of 2'),
                feedback: q('Hai đường chênh nhau 9 − 7 = 2 cm (chứ không phải 1 cm), nên ngoài thực tế chênh 60 × 2 = 120 m.', 'The routes differ by 9 − 7 = 2 cm (not 1 cm), so the real difference is 60 × 2 = 120 m.') }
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
              alt: q('Con đường màu xanh uốn cong vòng quanh mặt hồ từ Cổng tới Đồi thông; đoạn nối thẳng nét đứt dài 4 cm.', 'A curved green trail winding around a pond from Gate to Pine hill, with a dashed 4 cm straight line across the pond.')
            },
            prompt: q('Đường đi bộ quanh hồ trong công viên uốn cong như hình (giả sử). Muốn đo đúng độ dài đường đi trên bản đồ tỉ lệ **1 : 5 000**, con làm cách nào?', 'The park trail curves around a pond as shown (assumed). How should you measure the walking trail accurately on this **1 : 5 000** map?'),
            options: [
              { text: q('Đặt sợi chỉ theo đường cong rồi đo sợi chỉ', 'Lay a string along the curve, then measure it'), correct: true,
                feedback: q('Chính xác! Sợi chỉ uốn sát từng khúc cong, kéo thẳng lên thước sẽ cho đúng chiều dài đường đi bộ rồi mới nhân 5 000.', 'Exact! The string follows every bend; straighten it against a ruler to get the true map length before multiplying by 5 000.') },
              { text: q('Đặt thước thẳng nối thẳng Cổng tới Đồi thông', 'Place a straight ruler from Gate to Pine Hill'),
                feedback: q('Nối thẳng đi xuyên qua mặt hồ sẽ ngắn hơn rất nhiều so với con đường đi bộ uốn cong thực tế.', 'A straight ruler cuts across the water and gives a much shorter length than the real curved path.') },
              { text: q('Đo bề ngang mặt hồ rồi nhân đôi cho đường đi', 'Measure across the pond and double the length'),
                feedback: q('Mỗi con đường uốn cong khác nhau, không có quy tắc nhân đôi bề ngang hồ. Phải đo trực tiếp theo đường đi.', 'Every trail curves differently—doubling pond width is a guess, not a measurement.') }
            ],
            explain: q('Đường cong phải đo bằng sợi chỉ đặt sát theo nét vẽ, sau đó kéo thẳng đo bằng thước rồi mới nhân với mẫu số tỉ lệ.', 'Measure curved paths by tracing with a string, straightening it along a ruler, then scaling up.')
          },

          {
            id: 'm5sc-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Khung vẽ trên một tờ giấy A4 dài **26 cm** (giả sử). Nếu vẽ con đường dài **9 km** (giả sử) theo tỉ lệ **1 : 30 000**, con đường có vẽ vừa trong khung A4 không?', 'The drawing frame on an A4 sheet is **26 cm** long (assumed). At scale **1 : 30 000**, does a **9 km** road (assumed) fit inside this A4 frame?'),
            options: [
              { text: q('Không vừa, vì đoạn vẽ dài tới 30 cm', 'Does not fit, as the drawing is 30 cm'), correct: true,
                feedback: q('Chính xác! 9 km = 900 000 cm; 900 000 : 30 000 = 30 cm, dài hơn khung 26 cm mất 4 cm nên không vừa.', 'Exact! 9 km = 900 000 cm; 900 000 ÷ 30 000 = 30 cm, which exceeds the 26 cm frame by 4 cm.') },
              { text: q('Vẽ vừa gọn, vì tính ra chỉ dài 3 cm thôi', 'Fits easily, coming out to only 3 cm long'),
                feedback: q('Con đổi thiếu một chữ số 0: 1 km = 100 000 cm nên 9 km = 900 000 cm (không phải 90 000 cm), chia 30 000 được 30 cm.', 'You dropped a zero converting km to cm: 9 km = 900 000 cm (not 90 000 cm), divided by 30 000 gives 30 cm.') },
              { text: q('Vẽ vừa, vì 26 cm chứa được tận 78 km', 'Fits easily, as 26 cm holds up to 78 km'),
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
            prompt: q('Trên bản đồ tỉ lệ **1 : 25 000**, đường từ nhà tới sân bóng dài **8 cm** (giả sử). Con có **15 phút** trước giờ đá bóng. Đi bộ 1 km hết 15 phút, đạp xe 1 km hết 5 phút (giả sử). Con chọn cách nào để kịp giờ?', 'On a **1 : 25 000** map, the road to the pitch is **8 cm** (assumed). You have **15 minutes**. Walking 1 km takes 15 min; cycling 1 km takes 5 min (assumed). How should you go to arrive on time?'),
            options: [
              { text: q('Đạp xe, vì đường dài 2 km chỉ mất 10 phút', 'Cycle, as the 2 km ride takes 10 minutes'), correct: true,
                feedback: q('Đúng! 8 × 25 000 = 200 000 cm = 2 km. Đạp xe mất 2 × 5 = 10 phút (kịp), còn đi bộ mất 30 phút (muộn).', 'Right! 8 × 25 000 = 200 000 cm = 2 km. Cycling takes 2 × 5 = 10 min (on time); walking takes 30 min (late).') },
              { text: q('Đi bộ cũng kịp, vì đổi ra đường dài 200 m', 'Walk, as 200 000 cm gives only 200 m'),
                feedback: q('200 000 cm chia 100 là **2 000 m** (= 2 km), không phải 200 m. Đi bộ 2 km mất 30 phút sẽ bị muộn.', '200 000 cm divided by 100 is **2 000 m** (2 km), not 200 m. Walking 2 km takes 30 minutes.') },
              { text: q('Đạp xe cũng không kịp, vì đường dài tới 20 km', 'Even cycling is late, since the road is 20 km'),
                feedback: q('200 000 cm chia 100 000 là **2 km** (không phải 20 km). Đạp xe 2 km chỉ hết 10 phút nên vẫn kịp giờ.', '200 000 cm divided by 100 000 is **2 km** (not 20 km). Cycling 2 km takes just 10 minutes.') }
            ],
            explain: q('Quãng đường thật là 8 × 25 000 = 200 000 cm = 2 km. Đạp xe mất 10 phút < 15 phút nên kịp giờ.', 'Real distance is 8 × 25 000 = 200 000 cm = 2 km. Cycling takes 10 min < 15 min, so you make it on time.')
          }
        ],
        mission: q(
          'Cùng bố mẹ mở một bản đồ giấy hoặc bản đồ du lịch ở nhà, tìm dòng ghi tỉ lệ hoặc thước tỉ lệ ở góc bản đồ, rồi đo thử khoảng cách giữa hai địa điểm quen thuộc và đổi ra km nhé.',
          'With a parent, open a printed map at home, spot its scale or scale bar in the corner, and measure the real distance between two familiar places.'
        )
      },

      review: {
        cards: [
          { id: 'm5sc-r1',
            front: q('Tỉ lệ bản đồ 1 : 5 000 cho biết điều gì?', 'What does a map scale of 1 : 5 000 mean?'),
            back: q('1 cm trên bản đồ ứng với 5 000 cm (tức 50 m) ngoài thực tế.', '1 cm on the map stands for 5 000 cm (50 m) in real life.'),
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
