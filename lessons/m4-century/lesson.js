/* m4-century — Năm này thuộc thế kỉ nào? (Chương trình GDPT 2018 lớp 4: đơn vị đo thời gian thế kỉ).
 * Every figure uses viewBox width 400, font-size >= 22 (EN >= 18), local Rule 91 bilingual T(), and proportional bars. */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', PURPLE = '#7c3aed', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function B(size, fill) { return { size: size || 22, weight: 800, fill: fill || INK }; }
  function f1(v) { return +(+v).toFixed(1); }
  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var fs = opts.size || 22;
    var anchor = opts.anchor || 'middle';
    var weight = opts.weight || 800;
    var fill = opts.fill || INK;
    if (String(vi) === String(en)) {
      return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + KL.svg.esc(String(vi)) + '</text>';
    }
    var enFs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + KL.svg.esc(String(vi)) + '</text>' +
      '<text class="en" x="' + f1(x) + '" y="' + f1(y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" font-weight="600" fill="' + fill + '" opacity="0.82">' + KL.svg.esc(String(en)) + '</text>' +
      '</g>';
  }

  /* ---------- hook: two equal glass cases XIX and XX with shelves; the wooden board 1900 still stands outside ---------- */
  function glassCase(x, vi, en) {
    var w = 156, s = '<rect x="' + (x + 14) + '" y="188" width="10" height="16" fill="#92400e"/><rect x="' + (x + w - 24) + '" y="188" width="10" height="16" fill="#92400e"/>';
    s += '<rect class="cabinet" x="' + x + '" y="16" width="' + w + '" height="174" rx="8" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>';
    s += '<rect x="' + (x + 10) + '" y="80" width="' + (w - 20) + '" height="100" fill="#e0f2fe" stroke="#92400e" stroke-width="2.5"/>';
    s += '<line class="shelf" x1="' + (x + 10) + '" y1="130" x2="' + (x + w - 10) + '" y2="130" stroke="#92400e" stroke-width="4"/>';
    s += '<path d="M' + (x + 34) + ',128 Q' + (x + 22) + ',112 ' + (x + 34) + ',102 L' + (x + 34) + ',94 L' + (x + 46) + ',94 L' + (x + 46) + ',102 Q' + (x + 58) + ',112 ' + (x + 46) + ',128 Z" fill="#c2410c"/>';
    s += '<path d="M' + (x + 90) + ',112 L' + (x + 126) + ',112 Q' + (x + 124) + ',128 ' + (x + 108) + ',128 Q' + (x + 92) + ',128 ' + (x + 90) + ',112 Z" fill="#64748b"/>';
    s += '<rect x="' + (x + 28) + '" y="152" width="34" height="26" rx="3" fill="#a16207"/><circle cx="' + (x + 108) + '" cy="163" r="14" fill="#facc15" stroke="#a16207" stroke-width="3"/>';
    s += '<path d="M' + (x + w / 2) + ',82 L' + (x + w / 2) + ',178" stroke="#92400e" stroke-width="2.5" fill="none"/>';
    s += '<path d="M' + (x + 66) + ',90 L' + (x + 56) + ',122 M' + (x + 142) + ',90 L' + (x + 134) + ',106" stroke="#ffffff" stroke-width="3" stroke-linecap="round" fill="none"/>';
    return s + T(x + w / 2, 42, vi, en, B(22, INK));
  }
  var picHook = card(
    glassCase(20, 'Tủ XIX', 'Case XIX') + glassCase(224, 'Tủ XX', 'Case XX') +
    '<rect class="plaque" x="138" y="232" width="124" height="52" rx="6" fill="#d9a066" stroke="#78350f" stroke-width="3"/>' +
    '<path d="M150,242 Q180,238 206,242 M196,277 Q224,273 250,277" fill="none" stroke="#b45309" stroke-width="2"/>' +
    '<text x="200" y="267" text-anchor="middle" font-size="26" font-weight="800" fill="#431407">1900</text>' +
    arrow(146, 228, 116, 210, MUTED, 3.5) + arrow(254, 228, 284, 210, MUTED, 3.5) +
    '<text x="200" y="222" text-anchor="middle" font-size="28" font-weight="800" fill="' + RED + '">?</text>',
    298
  );

  /* ---------- chain 1: 1 century = 100 years (bars drawn strictly proportional: 300 px = 100 yrs, 150 px = 50 yrs) ---------- */
  var picOneCentury = card(
    '<rect class="bar-100" x="50" y="22" width="300" height="68" rx="8" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    T(200, 50, '100 năm', '100 years', B(22, BLUE)) +
    '<rect class="bar-50" x="50" y="114" width="150" height="68" rx="8" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="3"/>' +
    T(125, 142, '50 năm', '50 years', B(22, ORANGE)) +
    T(296, 142, 'Nửa thế kỉ', 'Half century', B(22, ORANGE)),
    206
  );

  /* first two centuries: 1–100 (I) and 101–200 (II), equal widths 160 px each */
  var picFirstTwo = card(
    '<rect class="band" x="34" y="34" width="160" height="86" rx="10" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>' +
    T(114, 68, 'Thế kỉ I', 'Century I', B(22, '#0369a1')) +
    '<rect class="band" x="206" y="34" width="160" height="86" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
    T(286, 68, 'Thế kỉ II', 'Century II', B(22, GREEN)) +
    '<text x="114" y="164" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">1 – 100</text>' +
    '<text x="286" y="164" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">101 – 200</text>',
    200
  );

  /* rule on non-round year 1868 -> cover 68 -> 18 + 1 = 19 -> XIX */
  var picRule = card(
    '<rect x="44" y="30" width="110" height="58" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    '<text x="99" y="68" text-anchor="middle" font-size="30" font-weight="800" fill="' + BLUE + '">18</text>' +
    '<rect x="158" y="30" width="90" height="58" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>' +
    '<text x="203" y="68" text-anchor="middle" font-size="30" font-weight="800" fill="' + MUTED + '">68</text>' +
    arrow(258, 59, 294, 59, ORANGE, 4) +
    '<rect x="302" y="30" width="76" height="58" rx="10" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="3"/>' +
    '<text x="340" y="68" text-anchor="middle" font-size="28" font-weight="800" fill="' + ORANGE + '">XIX</text>' +
    '<text x="200" y="138" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">18 + 1 = 19 → XIX</text>' +
    T(200, 178, 'Bỏ 68, cộng 1', 'Drop 68, add 1', B(22, MUTED)),
    226
  );

  /* ---------- chain 2: elapsed years between two years ---------- */
  var picSpan = card(
    '<line x1="60" y1="84" x2="340" y2="84" stroke="#cbd5e1" stroke-width="6" stroke-linecap="round"/>' +
    '<rect class="span-bar" x="80" y="72" width="240" height="24" rx="6" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="3"/>' +
    '<circle cx="80" cy="84" r="8" fill="' + GREEN + '"/>' +
    '<circle cx="320" cy="84" r="8" fill="' + GREEN + '"/>' +
    '<text x="80" y="54" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">1910</text>' +
    '<text x="320" y="54" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">1960</text>' +
    '<text x="200" y="142" text-anchor="middle" font-size="24" font-weight="800" fill="' + GREEN + '">1960 − 1910 = 50</text>' +
    T(200, 180, '50 năm', '50 years', B(22, GREEN)),
    226
  );

  /* border trap: 1999 to 2001 crosses XX -> XXI, only 2 years apart */
  var picBorderTrap = card(
    '<rect x="24" y="36" width="176" height="60" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<text x="90" y="74" text-anchor="middle" font-size="24" font-weight="800" fill="' + GREEN + '">XX</text>' +
    '<rect x="200" y="36" width="176" height="60" rx="8" fill="#f3e8ff" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
    '<text x="310" y="74" text-anchor="middle" font-size="24" font-weight="800" fill="' + PURPLE + '">XXI</text>' +
    '<line x1="200" y1="24" x2="200" y2="116" stroke="' + RED + '" stroke-width="3.5" stroke-dasharray="6 4"/>' +
    '<circle cx="176" cy="114" r="7" fill="' + INK + '"/>' +
    '<circle cx="224" cy="114" r="7" fill="' + INK + '"/>' +
    '<line x1="176" y1="114" x2="224" y2="114" stroke="' + RED + '" stroke-width="5"/>' +
    '<text x="148" y="146" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">1999</text>' +
    '<text x="252" y="146" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">2001</text>' +
    T(200, 186, 'Chỉ cách 2 năm', 'Only 2 years apart', B(22, RED)),
    236
  );

  /* ---------- summary map: horizontal staircase of centuries + two rule boxes (400x492) ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 492" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="492" rx="16" fill="#f8fafc"/>';
    s += '<rect x="34" y="14" width="332" height="68" rx="31" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>';
    s += T(200, 42, '1 THẾ KỈ = 100 NĂM', '1 CENTURY = 100 YEARS', B(22, BLUE));
    var rows = [
      { y: 96,  rom: 'I',   range: '1 – 100',     fill: '#e0f2fe', stroke: '#0369a1' },
      { y: 158, rom: 'XIX', range: '1801 – 1900', fill: '#fef3c7', stroke: '#b45309' },
      { y: 220, rom: 'XX',  range: '1901 – 2000', fill: '#dcfce7', stroke: '#15803d' },
      { y: 282, rom: 'XXI', range: '2001 – 2100', fill: '#f3e8ff', stroke: '#7c3aed' }
    ];
    rows.forEach(function (r) {
      s += '<rect class="map-band" x="20" y="' + r.y + '" width="360" height="48" rx="10" fill="' + r.fill + '" stroke="' + r.stroke + '" stroke-width="2.5"/>';
      s += '<text x="74" y="' + (r.y + 32) + '" text-anchor="middle" font-size="24" font-weight="800" fill="' + r.stroke + '">' + r.rom + '</text>';
      s += '<text x="242" y="' + (r.y + 32) + '" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">' + r.range + '</text>';
    });
    s += '<rect class="map-rule" x="20" y="342" width="360" height="66" rx="12" fill="#ffffff" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += T(200, 370, 'Tròn trăm: không cộng', 'Ends in 00: add nothing', B(22, ORANGE));
    s += '<rect class="map-rule" x="20" y="416" width="360" height="66" rx="12" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += T(200, 444, 'Không tròn trăm: + 1', 'Other years: + 1', B(22, BLUE));
    return s + '</svg>';
  })();

  /* ---------- connect figure for m4ct-p5: three equal stone slabs XIV, XVI, XIX (same size, same colour) ---------- */
  var picConnectRoman = (function () {
    var s = '<rect x="14" y="138" width="372" height="14" rx="5" fill="#bbf7d0"/>';
    ['XIV', 'XVI', 'XIX'].forEach(function (r, i) {
      var x = 78 + i * 122;
      s += '<rect x="' + (x - 48) + '" y="128" width="96" height="14" rx="3" fill="#d9b67a" stroke="#92400e" stroke-width="2.5"/>' +
        '<path class="slab" d="M' + (x - 38) + ',128 L' + (x - 38) + ',34 L' + (x - 28) + ',22 L' + (x + 28) + ',22 L' + (x + 38) + ',34 L' + (x + 38) + ',128 Z" fill="#f3dfb8" stroke="#92400e" stroke-width="3"/>' +
        '<path d="M' + (x - 30) + ',122 L' + (x - 30) + ',38 L' + (x + 30) + ',38 L' + (x + 30) + ',122 Z" fill="#fbf0d9" stroke="#d6b37a" stroke-width="2"/>' +
        '<path d="M' + (x - 22) + ',52 L' + (x + 22) + ',52 M' + (x - 22) + ',98 L' + (x + 22) + ',98 M' + (x - 22) + ',110 L' + (x + 22) + ',110" stroke="#d6b37a" stroke-width="3" fill="none"/>' +
        '<text x="' + x + '" y="82" text-anchor="middle" font-size="26" font-weight="800" fill="' + INK + '">' + r + '</text>';
    });
    s += '<rect x="24" y="166" width="352" height="50" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
      '<text x="200" y="199" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">I = 1 · V = 5 · X = 10</text>';
    return card(s, 230);
  })();

  /* ---------- a3 figure: proportional 3-milestone timeline (1250->XIII ok, 1520->XV wrong, 1740->XVIII ok) ---------- */
  /* Axis from year 1200 (x=40) to year 1800 (x=360) => scale 320/600 px/year */
  var picTimelineErr = (function () {
    function tx(yr) { return +(40 + ((yr - 1200) / 600) * 320).toFixed(1); }
    var x1 = tx(1250), x2 = tx(1520), x3 = tx(1740);
    return card(
      '<line x1="40" y1="126" x2="360" y2="126" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>' +
      '<rect class="tl-card" x="14" y="18" width="110" height="76" rx="10" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' +
      '<text x="69" y="50" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">1250</text>' +
      '<text x="69" y="80" text-anchor="middle" font-size="22" font-weight="800" fill="#0369a1">XIII</text>' +
      '<line x1="69" y1="94" x2="' + x1 + '" y2="126" stroke="#0369a1" stroke-width="2.5"/>' +
      '<circle class="tl-dot" data-year="1250" cx="' + x1 + '" cy="126" r="7" fill="#0369a1"/>' +
      '<rect class="tl-card" x="145" y="18" width="110" height="76" rx="10" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' +
      '<text x="200" y="50" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">1520</text>' +
      '<text x="200" y="80" text-anchor="middle" font-size="22" font-weight="800" fill="#0369a1">XV</text>' +
      '<line x1="200" y1="94" x2="' + x2 + '" y2="126" stroke="#0369a1" stroke-width="2.5"/>' +
      '<circle class="tl-dot" data-year="1520" cx="' + x2 + '" cy="126" r="7" fill="#0369a1"/>' +
      '<rect class="tl-card" x="276" y="18" width="110" height="76" rx="10" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' +
      '<text x="331" y="50" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">1740</text>' +
      '<text x="331" y="80" text-anchor="middle" font-size="22" font-weight="800" fill="#0369a1">XVIII</text>' +
      '<line x1="331" y1="94" x2="' + x3 + '" y2="126" stroke="#0369a1" stroke-width="2.5"/>' +
      '<circle class="tl-dot" data-year="1740" cx="' + x3 + '" cy="126" r="7" fill="#0369a1"/>' +
      T(200, 166, 'Dòng thời gian (giả sử)', 'Timeline (assumed)', B(22, MUTED)),
      216
    );
  })();

  KL.registerLesson({
    id: 'm4-century',
    version: 2,
    minutes: 25,
    summary: q(
      'Năm 1900 thuộc thế kỉ XIX hay XX? Con sẽ biết cách tìm thế kỉ của mọi năm và viết bằng số La Mã.',
      'Is the year 1900 in Century XIX or XX? Learn how to find the century of any year and write it in Roman numerals.'
    ),

    terms: [
      { vi: 'thế kỉ', en: 'century', note: q('đơn vị đo thời gian dài, bằng đúng 100 năm', 'a long unit of time equal to 100 years') },
      { vi: 'nửa thế kỉ', en: 'half a century', note: q('bằng 50 năm', 'equal to 50 years') },
      { vi: 'năm tròn trăm', en: 'round-hundred year', note: q('năm tận cùng bằng 00, là năm cuối của một thế kỉ', 'a year ending in 00, the final year of a century') },
      { vi: 'số La Mã', en: 'Roman numeral', note: q('dùng để ghi tên thế kỉ, ví dụ I, XV, XIX, XX, XXI', 'used to name centuries, such as I, XV, XIX, XX, XXI') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY KIỆT', verified: '2026-12-21',
        title: q('Toán Lớp 4 Bài 19 | Giây Thế Kỉ | Tiết 1 | Trang 66 – 67 | Sách Dùng Chung', 'Grade 4 Maths Lesson 19: Seconds and centuries, Part 1'),
        url: 'https://www.youtube.com/watch?v=Dvrh1PfiYV8' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-21',
        title: q('Toán lớp 4 Bài 19: Giây, thế kỉ - Kết nối tri thức (SGk Mới 2026)', 'Grade 4 Maths Lesson 19: Seconds and centuries'),
        url: 'https://www.youtube.com/watch?v=64REATXj0jM' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-21',
        title: q('Toán lớp 4 Bài 35: Thế kỉ - Trang 78, 79 - Chân trời sáng tạo (HAY NHẤT)', 'Grade 4 Maths Lesson 35: Centuries'),
        url: 'https://www.youtube.com/watch?v=Qr4aV_T_JNc' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Hiểu về thế kỉ và năm (tiếng Anh)', 'Understanding centuries and years for kids'),
        url: search('how centuries work 1900s 20th century for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Đơn vị đo thời gian: năm và thế kỉ (tiếng Anh)', 'Units of time: years and centuries for kids'),
        url: search('decades and centuries math for kids') }
    ],

    steps: {
      hook: {
        scenario: q(
          'Bảo tàng trường (giả sử) có một tấm bảng gỗ khắc năm **1900**. Hai chiếc tủ kính trước mặt dùng để xếp hiện vật theo từng thế kỉ.',
          'A school museum (assumed) has a wooden plaque carved with **1900**. Two glass cases stand ready to sort artifacts by century.'
        ),
        figure: {
          svg: picHook,
          alt: q('Hai tủ kính có kệ ghi Tủ XIX và Tủ XX, tấm bảng gỗ khắc năm 1900 đặt bên ngoài kèm dấu hỏi.', 'Two glass cases with shelves, labelled Case XIX and Case XX; a wooden 1900 board stands outside with a question mark.')
        },
        prompt: q('Tấm bảng năm 1900 nên xếp vào tủ nào?', 'Which display case should the 1900 plaque go into?'),
        options: [
          { text: q('Tủ thế kỉ XX', 'Case XX') },
          { text: q('Tủ thế kỉ XIX', 'Case XIX') },
          { text: q('Đặt giữa hai tủ', 'Between cases') }
        ],
        answer: 1,
        reveal: q(
          'Đặt vào **tủ thế kỉ XIX**. Thế kỉ I chạy từ năm 1 đến hết năm 100, nên năm tròn trăm **1900** là năm cuối của thế kỉ XIX. Thế kỉ XX bắt đầu từ năm 1901.',
          'Put it in **Case XIX**. Century I runs from year 1 through year 100, so the round-hundred year **1900** ends Century XIX. Century XX starts in 1901.'
        )
      },

      explore: {
        intro: q(
          'Con bấm các nút **−100**, **−1**, **+1**, **+100** trên thước thế kỉ để di chuyển mốc năm từ 1798 và xem dải thế kỉ đổi màu nhé.',
          'Press **−100**, **−1**, **+1**, **+100** on the century ruler to move the marker from 1798 and watch the highlighted century.'
        ),
        widget: 'm4-century/century-ruler',
        tasks: [
          { id: 't-round', auto: true, text: q('Bấm **+1** để đưa mốc từ 1798 tới năm tròn trăm **1800**. Xem năm 1800 vẫn ở dải màu nào.', 'Press **+1** to move from 1798 to **1800**. Notice which coloured band holds 1800.') },
          { id: 't-cross', auto: true, text: q('Bấm **+1** thêm một lần nữa sang năm **1801**. Quan sát tên thế kỉ đổi sang số La Mã nào.', 'Press **+1** once more to **1801**. Watch which Roman numeral lights up now.') },
          { id: 't-jump', auto: true, text: q('Bấm **+100** từ năm 1801 để nhảy đúng 1 thế kỉ sang năm **1901**.', 'Press **+100** from 1801 to jump one full century to **1901**.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Thế kỉ dùng để đo khoảng thời gian rất dài. Mỗi **thế kỉ** gồm đúng **100 năm**.', 'Centuries measure long spans of time. Each **century** has exactly **100 years**.') },
          { type: 'chain', title: q('1 thế kỉ có 100 năm', '1 century has 100 years'), items: [
            { svg: picOneCentury,
              alt: q('Thanh 100 năm dài gấp đôi thanh 50 năm (nửa thế kỉ).', 'A 100-year bar twice as long as a 50-year half-century bar.'),
              text: q('1 **thế kỉ** bằng **100 năm**, nửa thế kỉ bằng **50 năm**.', '1 **century** is **100 years**, and half a century is **50 years**.') },
            { svg: picFirstTwo,
              alt: q('Ô Thế kỉ I ghi 1 đến 100 và ô Thế kỉ II ghi 101 đến 200.', 'Band Century I showing 1 to 100 and band Century II showing 101 to 200.'),
              text: q('Thế kỉ I từ năm 1 đến 100; thế kỉ II từ 101.', 'Century I runs from 1 to 100; Century II starts at 101.') },
            { svg: picRule,
              alt: q('Năm 1868 tách thành 18 và 68, lấy 18 cộng 1 bằng 19 nên thuộc thế kỉ XIX.', 'Year 1868 splits into 18 and 68; 18 plus 1 is 19, so Century XIX.'),
              text: q('Năm không tròn trăm: che hai chữ số cuối rồi cộng 1.', 'Non-round year: hide the last two digits and add 1.') }
          ] },
          { type: 'check', question: {
            id: 'm4ct-c1', type: 'mcq',
            prompt: q('Năm **1010**, vua Lý Công Uẩn ban Chiếu dời đô về Thăng Long. Năm 1010 thuộc thế kỉ nào?', 'In **1010**, King Ly Cong Uan moved the capital to Thang Long. Which century is 1010 in?'),
            options: [
              { text: q('Thế kỉ X', 'Century X'),
                feedback: q('Năm 1000 mới khép lại thế kỉ X. Đến năm 1010 đã bước sang thế kỉ mới nên phải cộng thêm 1.', 'Year 1000 ended Century X. By 1010 a new century has begun, so add 1.') },
              { text: q('Thế kỉ XI', 'Century XI'), correct: true,
                feedback: q('Chuẩn rồi! 1010 không phải năm tròn trăm: che 10 cuối, lấy 10 + 1 = 11, viết là thế kỉ XI.', 'Spot on! 1010 is not a round hundred: drop the last two digits, 10 + 1 = 11, written XI.') },
              { text: q('Thế kỉ IX', 'Century IX'),
                feedback: q('Đặt chữ I bên trái X thì trừ đi: IX là 10 − 1 = 9. Con xem lại cách viết số 11 bằng số La Mã nhé.', 'Putting I to the left of X subtracts: IX is 10 − 1 = 9. Check how to write 11 in Roman numerals.') }
            ],
            explain: q('Từ năm 1001 đến 1100 là thế kỉ XI, nên năm 1010 thuộc thế kỉ XI.', 'Years 1001 to 1100 form Century XI, so 1010 belongs to Century XI.')
          } },
          { type: 'callout', kind: 'myth', text: q(
            '**“Năm có số 19 ở đầu đều thuộc thế kỉ XIX.”** Sai. Từ 1901 trở đi đã sang thế kỉ **XX**. Chỉ năm tròn trăm 1900 mới kết thúc thế kỉ XIX.',
            '**“Every year starting with 19 is in Century XIX.”** Wrong. From 1901 onward is Century **XX**. Only the round hundred 1900 ends Century XIX.'
          ) },
          { type: 'chain', title: q('Tính khoảng cách giữa hai năm', 'Finding years between two dates'), items: [
            { svg: picSpan,
              alt: q('Đoạn thời gian từ năm 1910 đến năm 1960 có hiệu 1960 trừ 1910 bằng 50 năm.', 'Timeline from 1910 to 1960 showing 1960 minus 1910 equals 50 years.'),
              text: q('Lấy năm sau trừ năm trước để tìm số năm đã trôi qua.', 'Subtract the earlier year from the later year to find elapsed years.') },
            { svg: picBorderTrap,
              alt: q('Năm 1999 thuộc thế kỉ XX và năm 2001 thuộc thế kỉ XXI nhưng chỉ cách nhau 2 năm.', '1999 in Century XX and 2001 in Century XXI are only 2 years apart.'),
              text: q('Bước qua ranh giới hai thế kỉ có thể chỉ cách vài năm.', 'Crossing a century border can still be just a few years apart.') }
          ] },
          { type: 'check', question: {
            id: 'm4ct-c2', type: 'mcq',
            prompt: q('Thư viện trường mở cửa năm **1965** (giả sử). Đến năm **2025**, thư viện đã đủ 1 thế kỉ chưa?', 'A school library opened in **1965** (assumed). By **2025**, has it reached 1 full century?'),
            options: [
              { text: q('Chưa đủ, mới được 60 năm', 'Not yet, only 60 years'), correct: true,
                feedback: q('Đúng rồi. 2025 − 1965 = 60 năm, ít hơn 100 năm.', 'Right. 2025 − 1965 = 60 years, less than 100.') },
              { text: q('Đã đủ, vừa tròn 100 năm', 'Yes, exactly 100 years'),
                feedback: q('1965 + 100 = 2065, chưa tới năm đó.', '1965 + 100 = 2065, which is still to come.') },
              { text: q('Chưa đủ, mới được 50 năm', 'Not yet, only 50 years'),
                feedback: q('Con trừ lại: 2025 − 1965.', 'Subtract again: 2025 − 1965.') }
            ],
            explain: q('2025 − 1965 = 60 năm. Vì 60 < 100 nên chưa đủ 1 thế kỉ.', '2025 − 1965 = 60 years. Since 60 < 100, it is under 1 century.')
          } },
          { type: 'callout', kind: 'tip', text: q(
            'Năm **không** tròn trăm: bỏ hai chữ số cuối rồi cộng 1. Năm **tròn trăm**: bỏ hai chữ số 0 là ra ngay thế kỉ, không cộng thêm 1.',
            'Non-round year: drop the last two digits and add 1. Round-hundred year: drop the two zeros for the century directly, without adding 1.'
          ) }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: q('Sơ đồ 1 thế kỉ bằng 100 năm, bốn dải thế kỉ I, XIX, XX, XXI và hai thẻ quy tắc: năm tròn trăm thì không cộng, năm khác thì cộng 1.', 'Map showing 1 century = 100 years, four century bands I, XIX, XX, XXI, and two rule boxes: round hundreds add nothing, other years add 1.'),
          caption: q('Cả bài gói gọn trong thước thế kỉ.', 'The whole lesson in one century chart.')
        },
        keyPoints: [
          { svg: picOneCentury, alt: q('Thanh 100 năm và thanh 50 năm.', '100-year bar and 50-year bar.'), text: q('1 thế kỉ bằng đúng 100 năm.', '1 century equals 100 years.') },
          { svg: picFirstTwo, alt: q('Thế kỉ I từ 1 đến 100, thế kỉ II từ 101 đến 200.', 'Century I from 1 to 100, Century II from 101 to 200.'), text: q('Năm tròn trăm khép lại thế kỉ.', 'Round hundreds end a century.') },
          { svg: picRule, alt: q('Năm 1868 bỏ 68 rồi lấy 18 cộng 1 bằng 19.', 'Year 1868 drops 68, then 18 plus 1 is 19.'), text: q('Không tròn trăm: bỏ 2 số, cộng 1.', 'Non-round: drop last two, add 1.') },
          { svg: picBorderTrap, alt: q('1999 đến 2001 chỉ cách 2 năm.', '1999 to 2001 is only 2 years.'), text: q('Qua ranh giới chưa chắc đủ 100 năm.', 'Crossing a border is not 100 years.') }
        ],
        links: [
          { lesson: 'm4-big-numbers', note: q('Đọc và so sánh số lớn giúp con xếp các năm theo thứ tự, tìm khoảng cách năm và xác định thế kỉ.', 'Reading and comparing large numbers helps you order years, find time spans and identify centuries.') },
          { lesson: 'm3-roman', note: q('Dùng số La Mã từ bài trước để viết tên các thế kỉ từ I đến XXI.', 'Use Roman numerals from the earlier lesson to write centuries I to XXI.') },
          { lesson: 'm3-clock', note: q('Bài trước đo giờ, ngày, tháng; bài này mở rộng lên đơn vị 100 năm.', 'The earlier lesson measured hours, days and months; this one expands to 100-year spans.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm4ct-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Bản đồ vẽ năm **1428** (giả sử). Lan nói: “Nó được vẽ vào nửa sau thế kỉ XV.” Phải sửa thế nào?', 'A map was drawn in **1428** (assumed). Lan says: “It is from the second half of Century XV.” How should this be fixed?'),
            options: [
              { text: q('Nửa đầu thế kỉ XV', 'First half of Century XV'), correct: true,
                feedback: q('Đúng rồi. Nửa đầu thế kỉ XV từ năm 1401 đến hết năm 1450.', 'Right. The first half of Century XV runs from 1401 through 1450.') },
              { text: q('Nửa sau thế kỉ XIV', 'Second half of Century XIV'),
                feedback: q('Thế kỉ XIV hết ở năm 1400, bản đồ vẽ sau đó.', 'Century XIV ends in 1400. The map came later.') },
              { text: q('Nửa đầu thế kỉ XVI', 'First half of Century XVI'),
                feedback: q('“Nửa đầu” thì đúng, nhưng Lan đã nói đúng tên thế kỉ rồi.', '“First half” is right, but Lan already named the right century.') }
            ],
            explain: q('1428 nằm giữa 1401 và 1450 nên thuộc nửa đầu thế kỉ XV.', '1428 lies between 1401 and 1450, so it is in the first half of Century XV.')
          },

          {
            id: 'm4ct-p2', type: 'classify', kind: 'explain',
            prompt: q('Bảo tàng trường cần xếp 6 hiện vật (năm giả sử) vào đúng ba tủ thế kỉ. Con ghép từng món vào tủ nhé.', 'The school museum needs to sort 6 items (assumed years) into three century cases. Match each item.'),
            buckets: [
              { id: 'c15', label: q('Thế kỉ XV', 'Century XV') },
              { id: 'c17', label: q('Thế kỉ XVII', 'Century XVII') },
              { id: 'c18', label: q('Thế kỉ XVIII', 'Century XVIII') }
            ],
            items: [
              { text: q('Bát gốm năm 1499', 'Clay bowl, 1499'), bucket: 'c15', feedback: q('1499 chưa tròn trăm: 14 + 1 = 15, vào tủ XV.', '1499 is not a round hundred: 14 + 1 = 15, Case XV.') },
              { text: q('Chuông đồng năm 1500', 'Bronze bell, 1500'), bucket: 'c15', feedback: q('1500 là năm tròn trăm, khép lại thế kỉ XV.', '1500 is a round hundred, ending Century XV.') },
              { text: q('Tranh giấy năm 1605', 'Paper painting, 1605'), bucket: 'c17', feedback: q('1605 thuộc 1601–1700: 16 + 1 = 17, vào tủ XVII.', '1605 is in 1601–1700: 16 + 1 = 17, Case XVII.') },
              { text: q('Ấm trà năm 1700', 'Teapot, 1700'), bucket: 'c17', feedback: q('1700 là năm tròn trăm, là năm cuối của thế kỉ XVII.', '1700 is a round hundred, the last year of Century XVII.') },
              { text: q('Đồng hồ cổ năm 1725', 'Old clock, 1725'), bucket: 'c18', feedback: q('1725 không tròn trăm: 17 + 1 = 18, vào tủ XVIII.', '1725 is not round: 17 + 1 = 18, Case XVIII.') },
              { text: q('Bản đồ gỗ năm 1784', 'Wood map, 1784'), bucket: 'c18', feedback: q('1784 thuộc 1701–1800: 17 + 1 = 18, vào tủ XVIII.', '1784 is in 1701–1800: 17 + 1 = 18, Case XVIII.') }
            ],
            explain: q('Mỗi thế kỉ gồm 100 năm từ xx01 đến năm tròn trăm kế tiếp.', 'Each century holds 100 years from xx01 through the next round hundred.')
          },

          {
            id: 'm4ct-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu tủ có thêm ngăn **thế kỉ XII** (giả sử), ngăn này chứa đồ của những năm nào?', 'If the case gets a shelf for **Century XII** (assumed), which years does the shelf hold?'),
            options: [
              { text: q('1101 đến 1200', '1101 to 1200'), correct: true,
                feedback: q('Đúng rồi. Thế kỉ XII kết thúc ở năm tròn trăm 1200.', 'Right. Century XII ends with the round hundred 1200.') },
              { text: q('1201 đến 1300', '1201 to 1300'),
                feedback: q('Đó là thế kỉ XIII, vì 12 + 1 = 13.', 'That is Century XIII, since 12 + 1 = 13.') },
              { text: q('1100 đến 1199', '1100 to 1199'),
                feedback: q('Năm 1100 còn thuộc thế kỉ XI, năm 1200 mới hết thế kỉ XII.', '1100 is still Century XI, and Century XII ends in 1200.') }
            ],
            explain: q('Thế kỉ XII gồm 100 năm, từ 1101 đến hết 1200.', 'Century XII has 100 years, from 1101 through 1200.')
          },

          {
            id: 'm4ct-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một ngôi trường (giả sử) thành lập năm **1954**. Lễ kỉ niệm đúng **1 thế kỉ** diễn ra vào năm nào?', 'A school (assumed) was founded in **1954**. In which year will its **1-century** celebration happen?'),
            answer: 2054, tolerance: 0,
            commonErrors: [
              { value: 1964, feedback: q('1964 mới thêm có 10 năm. Nhớ rằng 1 thế kỉ bằng 100 năm, không phải 10 năm.', '1964 adds only 10 years. Remember 1 century is 100 years, not 10.') },
              { value: 2004, feedback: q('2004 là thêm 50 năm (nửa thế kỉ). Đề hỏi đúng 1 thế kỉ, nên phải cộng 100 năm.', '2004 adds 50 years (half a century). A full century adds 100 years.') },
              { value: 2954, feedback: q('2954 là cộng thêm 1 000 năm (10 thế kỉ). 1 thế kỉ chỉ cộng 100 năm.', '2954 adds 1 000 years (10 centuries). One century adds 100 years.') }
            ],
            wrongFeedback: q('Đổi 1 thế kỉ = 100 năm, rồi lấy 1954 + 100.', 'Convert 1 century = 100 years, then compute 1954 + 100.'),
            explain: q('1 thế kỉ = 100 năm, nên năm kỉ niệm là 1954 + 100 = 2054.', '1 century = 100 years, so the anniversary year is 1954 + 100 = 2054.')
          },

          {
            id: 'm4ct-p5', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnectRoman,
              alt: q('Ba bia đá to bằng nhau khắc XIV, XVI, XIX, bên dưới nhắc I bằng 1, V bằng 5, X bằng 10.', 'Three stone slabs of the same size carved XIV, XVI and XIX, with the reminder I = 1, V = 5, X = 10 below.')
            },
            prompt: q('Nhớ lại bài Số La Mã: ba bia đá (giả sử) ghi thế kỉ XIV, XVI, XIX. Bia nào được làm sớm nhất?', 'Think back to Roman Numerals: three stone slabs (assumed) are marked Century XIV, XVI and XIX. Which was made first?'),
            options: [
              { text: q('Thế kỉ XIV', 'Century XIV'), correct: true,
                feedback: q('Đúng rồi. XIV = 14, bé hơn 16 và 19.', 'Right. XIV = 14, less than 16 and 19.') },
              { text: q('Thế kỉ XVI', 'Century XVI'),
                feedback: q('XVI = 16. Chữ I đứng sau V thì cộng thêm.', 'XVI = 16. An I after V adds.') },
              { text: q('Thế kỉ XIX', 'Century XIX'),
                feedback: q('XIX = 19, là bia muộn nhất.', 'XIX = 19, the latest slab.') }
            ],
            explain: q('XIV = 14, XVI = 16, XIX = 19. Số thế kỉ bé hơn thì sớm hơn.', 'XIV = 14, XVI = 16, XIX = 19. The smaller century number comes first.')
          }
        ]
      },

      apply: {
        intro: q(
          'Ngoài đời, người ta dùng thế kỉ khi quy đổi tuổi công trình, lên lịch kỉ niệm và rà soát dòng thời gian.',
          'In real life, people use centuries to convert durations, plan anniversaries and check timelines.'
        ),
        questions: [
          {
            id: 'm4ct-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Ba cây ở làng (giả sử): cây đa 1 thế kỉ 25 năm tuổi, cây gạo 120 năm, cây me 98 năm. Cây nào già nhất?', 'Three village trees (assumed): a banyan aged 1 century 25 years, a kapok 120 years, a tamarind 98 years. Which is the oldest?'),
            options: [
              { text: q('Cây đa', 'The banyan'), correct: true,
                feedback: q('Đúng rồi. 1 thế kỉ 25 năm = 125 năm, hơn 120 và 98.', 'Right. 1 century 25 years = 125 years, more than 120 and 98.') },
              { text: q('Cây gạo', 'The kapok'),
                feedback: q('Con đổi tuổi cây đa ra năm rồi so với 120.', 'Change the banyan’s age to years, then compare with 120.') },
              { text: q('Cây me', 'The tamarind'),
                feedback: q('98 năm còn chưa đủ 1 thế kỉ.', '98 years is less than 1 century.') }
            ],
            explain: q('1 thế kỉ = 100 năm, cây đa 100 + 25 = 125 năm. 125 > 120 > 98.', '1 century = 100 years, so the banyan is 100 + 25 = 125. 125 > 120 > 98.')
          },

          {
            id: 'm4ct-a2', type: 'numeric', kind: 'real-world',
            prompt: q('Một dự án trồng rừng (giả sử) sẽ tròn **nửa thế kỉ** vào năm **2082**. Hỏi dự án đó bắt đầu vào năm nào?', 'A forest project (assumed) will mark its **half-century** in **2082**. In which year does the project begin?'),
            answer: 2032, tolerance: 0,
            commonErrors: [
              { value: 2077, feedback: q('2077 là trừ 5 năm. Nửa thế kỉ là nửa của 100 năm, tức 50 năm, không phải 5 năm.', '2077 subtracts 5 years. Half a century is half of 100 years: 50 years, not 5.') },
              { value: 1982, feedback: q('1982 là trừ cả 1 thế kỉ (100 năm). Đề cho nửa thế kỉ, nên chỉ trừ 50 năm.', '1982 subtracts a full century (100 years). Half a century subtracts only 50 years.') },
              { value: 2132, feedback: q('Muốn tìm năm bắt đầu trước năm 2082 thì phải trừ đi 50 năm, không cộng thêm.', 'To find the earlier starting year before 2082, subtract 50 years instead of adding.') }
            ],
            wrongFeedback: q('Đổi nửa thế kỉ = 50 năm, rồi lấy 2082 − 50.', 'Convert half a century = 50 years, then compute 2082 − 50.'),
            explain: q('Nửa thế kỉ bằng 50 năm, nên dự án bắt đầu vào năm 2082 − 50 = 2032.', 'Half a century is 50 years, so the project begins in 2082 − 50 = 2032.')
          },

          {
            id: 'm4ct-a3', type: 'mcq', kind: 'real-world',
            figure: {
              svg: picTimelineErr,
              alt: q('Dòng thời gian giả sử vẽ đúng tỉ lệ gồm ba mốc: 1250 ghi thế kỉ XIII, 1520 ghi thế kỉ XV và 1740 ghi thế kỉ XVIII.', 'A proportional assumed timeline with three labels: 1250 as XIII, 1520 as XV, and 1740 as XVIII.')
            },
            prompt: q('Nhóm con làm dòng thời gian khu phố (giả sử) gồm ba mốc như hình. Trước khi dán lên bảng lớp, con cần sửa mốc nào?', 'Your group made a neighbourhood timeline (assumed) with three labels as shown. Before posting it, which label must be fixed?'),
            options: [
              { text: q('Sửa mốc 1520 thành thế kỉ XVI', 'Change 1520 to Century XVI'), correct: true,
                feedback: q('Chuẩn rồi! Năm 1520 không tròn trăm: che 20, lấy 15 + 1 = 16, nên phải ghi thế kỉ XVI chứ không phải XV.', 'Spot on! 1520 is not a round hundred: drop 20, 15 + 1 = 16, so it must be Century XVI, not XV.') },
              { text: q('Sửa mốc 1740 thành thế kỉ XVII', 'Change 1740 to Century XVII'),
                feedback: q('Mốc 1740 đã ghi đúng! 1740 nằm sau 1700 nên thuộc thế kỉ 17 + 1 = 18 (XVIII).', 'The 1740 label is already right! 1740 comes after 1700, so it is Century 17 + 1 = 18 (XVIII).') },
              { text: q('Sửa mốc 1250 thành thế kỉ XII', 'Change 1250 to Century XII'),
                feedback: q('Mốc 1250 đã ghi đúng! 1250 nằm sau 1200 nên thuộc thế kỉ 12 + 1 = 13 (XIII), không phải XII.', 'The 1250 label is already right! 1250 comes after 1200, so it is Century 12 + 1 = 13 (XIII).') }
            ],
            explain: q('Kiểm từng mốc: 1250 → XIII (đúng), 1520 → 15 + 1 = 16 → XVI (sai, cần sửa), 1740 → 17 + 1 = 18 → XVIII (đúng).', 'Check each label: 1250 → XIII (right), 1520 → 15 + 1 = 16 → XVI (wrong, fix it), 1740 → 17 + 1 = 18 → XVIII (right).')
          }
        ],
        mission: q(
          'Cùng bố mẹ lập một dòng thời gian ngắn của gia đình (năm sinh của ông bà, bố mẹ và con), rồi ghi xem mỗi mốc thuộc thế kỉ nào bằng số La Mã nhé.',
          'With a parent, make a short timeline of birth years in your family and label each year with its century in Roman numerals.'
        )
      },

      review: {
        cards: [
          { id: 'm4ct-r1',
            front: q('1 thế kỉ bằng bao nhiêu năm? Nửa thế kỉ bằng bao nhiêu năm?', 'How many years in 1 century? How many in half a century?'),
            back: q('1 thế kỉ = 100 năm; nửa thế kỉ = 50 năm.', '1 century = 100 years; half a century = 50 years.'),
            figure: { svg: picOneCentury, alt: q('Thanh 100 năm và thanh 50 năm.', '100-year bar and 50-year bar.') } },
          { id: 'm4ct-r2',
            front: q('Thế kỉ I và thế kỉ XXI gồm những năm nào?', 'Which years belong to Century I and Century XXI?'),
            back: q('Thế kỉ I từ năm 1 đến năm 100. Thế kỉ XXI từ năm 2001 đến năm 2100.', 'Century I runs from 1 to 100. Century XXI runs from 2001 to 2100.') },
          { id: 'm4ct-r3',
            front: q('Năm tròn trăm 1200 thuộc thế kỉ nào? Vì sao?', 'Which century is the round-hundred year 1200 in? Why?'),
            back: q('Thế kỉ XII, vì năm tròn trăm luôn là năm cuối của một thế kỉ, không cộng thêm 1.', 'Century XII, because a round-hundred year is always the final year of its century; do not add 1.') },
          { id: 'm4ct-r4',
            front: q('Cách tìm nhanh thế kỉ của năm 1450?', 'What is the quick way to find the century of 1450?'),
            back: q('Bỏ hai chữ số cuối (50), lấy 14 + 1 = 15, viết là thế kỉ XV.', 'Drop the last two digits (50), add 1 to 14 to get 15: Century XV.'),
            figure: { svg: picRule, alt: q('Năm 1868: bỏ 68, lấy 18 cộng 1 bằng 19, là thế kỉ XIX.', 'Year 1868: drop 68, 18 plus 1 is 19, Century XIX.') } },
          { id: 'm4ct-r5',
            front: q('Từ năm 1995 đến năm 2005 đi qua ranh giới hai thế kỉ. Có phải đã qua 100 năm không?', '1995 to 2005 crosses a century boundary. Have 100 years passed?'),
            back: q('Không, chỉ qua 2005 − 1995 = 10 năm. Phải trừ hai năm chứ không đếm số thế kỉ.', 'No, only 2005 − 1995 = 10 years. Always subtract the years rather than counting centuries.'),
            figure: { svg: picBorderTrap, alt: q('1999 đến 2001 chỉ cách 2 năm.', '1999 to 2001 is only 2 years.') } },
          { id: 'm4ct-r6',
            front: q('Thế kỉ XVIII gồm những năm nào? Năm 1745 và năm 1800 có cùng thuộc thế kỉ XVIII không?', 'Which years make up Century XVIII? Do both 1745 and 1800 belong to Century XVIII?'),
            back: q('Thế kỉ XVIII gồm 100 năm từ 1701 đến hết 1800, nên cả năm 1745 và năm 1800 đều thuộc thế kỉ XVIII.', 'Century XVIII runs from 1701 through 1800, so both 1745 and 1800 belong to Century XVIII.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
