/* m4-century — Năm này thuộc thế kỉ nào? (Toán 4, CT GDPT 2018: đơn vị đo thời gian thế kỉ).
 * Every figure uses viewBox width 400, font-size >= 22, bilingual labels via KL.svg.t, and proportional bars. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', PURPLE = '#7c3aed', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function B(size, fill) { return { size: size || 22, weight: 800, fill: fill || INK }; }

  /* ---------- hook: museum cabinets XIX and XX, wooden plaque 1900 with ? (does not reveal answer) ---------- */
  var picHook = card(
    '<rect class="cabinet" x="24" y="24" width="156" height="92" rx="12" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>' +
    T(102, 58, 'Tủ XIX', 'Case XIX', B(22, '#0369a1')) +
    '<rect class="cabinet" x="220" y="24" width="156" height="92" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="3"/>' +
    T(298, 58, 'Tủ XX', 'Case XX', B(22, '#15803d')) +
    '<rect class="plaque" x="130" y="142" width="140" height="58" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>' +
    '<text x="200" y="180" text-anchor="middle" font-size="28" font-weight="800" fill="#92400e">1900</text>' +
    arrow(160, 142, 118, 120, MUTED, 3.5) +
    arrow(240, 142, 282, 120, MUTED, 3.5) +
    '<text x="200" y="136" text-anchor="middle" font-size="26" font-weight="800" fill="' + RED + '">?</text>',
    220
  );

  /* ---------- chain 1: 1 century = 100 years (bars drawn strictly proportional: 300 px = 100 yrs, 150 px = 50 yrs) ---------- */
  var picOneCentury = card(
    '<rect class="bar-100" x="50" y="24" width="300" height="64" rx="8" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    T(200, 52, '100 năm', '100 years', B(22, BLUE)) +
    '<rect class="bar-50" x="50" y="112" width="150" height="64" rx="8" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="3"/>' +
    T(125, 140, '50 năm', '50 years', B(22, ORANGE)) +
    T(296, 138, 'Nửa thế kỉ', 'Half century', B(22, ORANGE)),
    206
  );

  /* first two centuries: 1–100 (I) and 101–200 (II), equal widths 160 px each */
  var picFirstTwo = card(
    '<rect class="band" x="34" y="42" width="160" height="84" rx="10" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>' +
    T(114, 74, 'Thế kỉ I', 'Century I', B(22, '#0369a1')) +
    '<rect class="band" x="206" y="42" width="160" height="84" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
    T(286, 74, 'Thế kỉ II', 'Century II', B(22, GREEN)) +
    '<text x="114" y="164" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">1 – 100</text>' +
    '<text x="286" y="164" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">101 – 200</text>',
    200
  );

  /* rule on non-round year 1435 -> cover 35 -> 14 + 1 = 15 -> XV (disjoint from all later questions) */
  var picRule = card(
    '<rect x="44" y="34" width="110" height="58" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    '<text x="99" y="72" text-anchor="middle" font-size="30" font-weight="800" fill="' + BLUE + '">14</text>' +
    '<rect x="158" y="34" width="90" height="58" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>' +
    '<text x="203" y="72" text-anchor="middle" font-size="30" font-weight="800" fill="' + MUTED + '">35</text>' +
    arrow(258, 63, 294, 63, ORANGE, 4) +
    '<rect x="302" y="34" width="76" height="58" rx="10" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="3"/>' +
    '<text x="340" y="72" text-anchor="middle" font-size="28" font-weight="800" fill="' + ORANGE + '">XV</text>' +
    '<text x="200" y="144" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">14 + 1 = 15 → XV</text>' +
    T(200, 178, 'Bỏ 35, cộng 1', 'Drop 35, add 1', B(22, MUTED)),
    226
  );

  /* ---------- chain 2: elapsed years between two years ---------- */
  /* span 1910 to 1960 = 50 years (bar width 240 px = 50 yrs, marked clearly) */
  var picSpan = card(
    '<line x1="60" y1="86" x2="340" y2="86" stroke="#cbd5e1" stroke-width="6" stroke-linecap="round"/>' +
    '<rect class="span-bar" x="80" y="74" width="240" height="24" rx="6" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="3"/>' +
    '<circle cx="80" cy="86" r="8" fill="' + GREEN + '"/>' +
    '<circle cx="320" cy="86" r="8" fill="' + GREEN + '"/>' +
    '<text x="80" y="54" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">1910</text>' +
    '<text x="320" y="54" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">1960</text>' +
    '<text x="200" y="146" text-anchor="middle" font-size="24" font-weight="800" fill="' + GREEN + '">1960 − 1910 = 50</text>' +
    T(200, 180, '50 năm', '50 years', B(22, GREEN)),
    226
  );

  /* border trap: 1999 to 2001 crosses XX -> XXI, only 2 years apart */
  var picBorderTrap = card(
    '<rect x="24" y="42" width="176" height="62" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<text x="90" y="82" text-anchor="middle" font-size="24" font-weight="800" fill="' + GREEN + '">XX</text>' +
    '<rect x="200" y="42" width="176" height="62" rx="8" fill="#f3e8ff" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
    '<text x="310" y="82" text-anchor="middle" font-size="24" font-weight="800" fill="' + PURPLE + '">XXI</text>' +
    '<line x1="200" y1="30" x2="200" y2="122" stroke="' + RED + '" stroke-width="3.5" stroke-dasharray="6 4"/>' +
    '<circle cx="176" cy="118" r="7" fill="' + INK + '"/>' +
    '<circle cx="224" cy="118" r="7" fill="' + INK + '"/>' +
    '<line x1="176" y1="118" x2="224" y2="118" stroke="' + RED + '" stroke-width="5"/>' +
    '<text x="148" y="150" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">1999</text>' +
    '<text x="252" y="150" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">2001</text>' +
    T(200, 184, 'Chỉ cách 2 năm', 'Only 2 years apart', B(22, RED)),
    232
  );

  /* ---------- summary map: horizontal staircase of centuries + two rule pills (400x440) ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 440" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="440" rx="16" fill="#f8fafc"/>';
    s += '<rect x="34" y="14" width="332" height="62" rx="31" fill="' + BLUE + '"/>';
    s += T(200, 40, '1 THẾ KỈ = 100 NĂM', '1 CENTURY = 100 YEARS', B(22, '#ffffff'));
    var rows = [
      { y: 90,  rom: 'I',   range: '1 – 100',     fill: '#e0f2fe', stroke: '#0369a1' },
      { y: 152, rom: 'XIX', range: '1801 – 1900', fill: '#fef3c7', stroke: '#b45309' },
      { y: 214, rom: 'XX',  range: '1901 – 2000', fill: '#dcfce7', stroke: '#15803d' },
      { y: 276, rom: 'XXI', range: '2001 – 2100', fill: '#f3e8ff', stroke: '#7c3aed' }
    ];
    rows.forEach(function (r) {
      s += '<rect class="map-band" x="20" y="' + r.y + '" width="360" height="48" rx="10" fill="' + r.fill + '" stroke="' + r.stroke + '" stroke-width="2.5"/>';
      s += '<text x="74" y="' + (r.y + 32) + '" text-anchor="middle" font-size="24" font-weight="800" fill="' + r.stroke + '">' + r.rom + '</text>';
      s += '<text x="242" y="' + (r.y + 32) + '" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">' + r.range + '</text>';
    });
    s += '<rect x="20" y="342" width="174" height="82" rx="12" fill="#ffffff" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += T(107, 374, 'Tròn trăm', 'Ends in 00', B(22, ORANGE));
    s += '<rect x="206" y="342" width="174" height="82" rx="12" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += T(293, 374, 'Năm lẻ: + 1', 'Other: + 1', B(22, BLUE));
    return s + '</svg>';
  })();

  /* ---------- connect figure for m4ct-p5 (links m3-roman, does NOT show answer XIV or 14) ---------- */
  var picConnectRoman = card(
    '<rect x="14" y="20" width="162" height="106" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>' +
    T(95, 50, 'Năm xây cầu', 'Bridge year', B(22, BLUE)) +
    '<text x="95" y="110" text-anchor="middle" font-size="26" font-weight="800" fill="' + INK + '">1325</text>' +
    arrow(182, 73, 218, 73, ORANGE, 4.5) +
    '<rect x="224" y="20" width="162" height="106" rx="12" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="3"/>' +
    T(305, 68, 'Thế kỉ ?', 'Century ?', B(22, ORANGE)) +
    '<rect x="24" y="146" width="352" height="54" rx="12" fill="#f3e8ff" stroke="' + PURPLE + '" stroke-width="2"/>' +
    '<text x="200" y="182" text-anchor="middle" font-size="24" font-weight="800" fill="' + PURPLE + '">I = 1 · V = 5 · X = 10</text>',
    220
  );

  /* ---------- a3 figure: 3-milestone assumed timeline (1250->XIII ok, 1520->XV wrong, 1800->XVIII ok) ---------- */
  var picTimelineErr = card(
    '<line x1="36" y1="116" x2="364" y2="116" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>' +
    '<rect class="tl-card" x="16" y="20" width="112" height="76" rx="10" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' +
    '<text x="72" y="52" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">1250</text>' +
    '<text x="72" y="82" text-anchor="middle" font-size="22" font-weight="800" fill="#0369a1">XIII</text>' +
    '<circle cx="72" cy="116" r="7" fill="#0369a1"/>' +
    '<rect class="tl-card" x="144" y="20" width="112" height="76" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' +
    '<text x="200" y="52" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">1520</text>' +
    '<text x="200" y="82" text-anchor="middle" font-size="22" font-weight="800" fill="#b45309">XV</text>' +
    '<circle cx="200" cy="116" r="7" fill="#b45309"/>' +
    '<rect class="tl-card" x="272" y="20" width="112" height="76" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<text x="328" y="52" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">1800</text>' +
    '<text x="328" y="82" text-anchor="middle" font-size="22" font-weight="800" fill="' + GREEN + '">XVIII</text>' +
    '<circle cx="328" cy="116" r="7" fill="' + GREEN + '"/>' +
    T(200, 154, 'Dòng thời gian (giả sử)', 'Timeline (assumed)', B(22, MUTED)),
    202
  );

  KL.registerLesson({
    id: 'm4-century',
    version: 1,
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
        title: q('Toán Lớp 4 Bài 19 | Giây Thế Kỉ | Tiết 1 | Trang 66 – 67 | Sách Dùng Chung', 'Grade 4 Maths Lesson 19: Seconds and centuries, Part 1 (Ket noi tri thuc)'),
        url: 'https://www.youtube.com/watch?v=Dvrh1PfiYV8' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-21',
        title: q('Toán lớp 4 Bài 19: Giây, thế kỉ - Kết nối tri thức (SGk Mới 2026)', 'Grade 4 Maths Lesson 19: Seconds and centuries (Ket noi tri thuc)'),
        url: 'https://www.youtube.com/watch?v=64REATXj0jM' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-21',
        title: q('Toán lớp 4 Bài 35: Thế kỉ - Trang 78, 79 - Chân trời sáng tạo (HAY NHẤT)', 'Grade 4 Maths Lesson 35: Centuries (Chan troi sang tao)'),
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
          'Bảo tàng trường (giả sử) có một tấm bảng gỗ khắc năm **1900**. Có hai tủ trưng bày: tủ thế kỉ XIX và tủ thế kỉ XX.',
          'A school museum (assumed) has a wooden plaque carved with **1900**. There are two cases: Century XIX and Century XX.'
        ),
        figure: {
          svg: picHook,
          alt: q('Hai tủ trưng bày ghi Tủ XIX và Tủ XX, phía dưới có tấm bảng khắc năm 1900 kèm dấu hỏi.', 'Two display cases labelled Case XIX and Case XX, with a 1900 plaque and a question mark below.')
        },
        prompt: q('Tấm bảng năm 1900 nên xếp vào tủ nào?', 'Which display case should the 1900 plaque go into?'),
        options: [
          { text: q('Tủ thế kỉ XX, vì thấy số 19 đứng đầu', 'Case XX, because 19 is at the front') },
          { text: q('Tủ thế kỉ XIX, vì 1900 là năm cuối', 'Case XIX, because 1900 is its final year') },
          { text: q('Đặt giữa hai tủ vì nằm đúng vạch chia', 'Put it between cases right on the line') }
        ],
        answer: 1,
        reveal: q(
          'Đặt vào **tủ thế kỉ XIX**. Thế kỉ I chạy từ năm 1 đến hết năm 100, nên năm tròn trăm **1900** là năm cuối của thế kỉ XIX. Thế kỉ XX bắt đầu từ năm 1901.',
          'Put it in **Case XIX**. Century I runs from year 1 through year 100, so the round-hundred year **1900** ends Century XIX. Century XX starts in 1901.'
        )
      },

      explore: {
        intro: q(
          'Con bấm các nút **−100**, **−1**, **+1**, **+100** trên thước thế kỉ để di chuyển mốc năm từ 1898 và xem dải thế kỉ đổi màu nhé.',
          'Press **−100**, **−1**, **+1**, **+100** on the century ruler to move the marker from 1898 and watch the highlighted century.'
        ),
        widget: 'm4-century/century-ruler',
        tasks: [
          { id: 't-round', auto: true, text: q('Bấm **+1** để đưa mốc từ 1898 tới năm tròn trăm **1900**. Xem năm 1900 vẫn ở dải màu nào.', 'Press **+1** to move from 1898 to **1900**. Notice which coloured band holds 1900.') },
          { id: 't-cross', auto: true, text: q('Bấm **+1** thêm một lần nữa sang năm **1901**. Quan sát tên thế kỉ đổi sang số La Mã nào.', 'Press **+1** once more to **1901**. Watch which Roman numeral lights up now.') },
          { id: 't-jump', auto: true, text: q('Bấm **+100** từ năm 1901 để nhảy đúng 1 thế kỉ sang năm **2001**.', 'Press **+100** from 1901 to jump one full century to **2001**.') }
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
              alt: q('Năm 1435 tách phần 14 và 35, lấy 14 cộng 1 bằng 15 nên thuộc thế kỉ XV.', 'Year 1435 splits into 14 and 35; 14 plus 1 equals 15, so Century XV.'),
              text: q('Năm lẻ: che hai chữ số cuối rồi cộng 1 ra thế kỉ.', 'Non-round year: hide the last two digits and add 1.') }
          ] },
          { type: 'check', question: {
            id: 'm4ct-c1', type: 'mcq',
            prompt: q('Năm **1010**, vua Lý Công Uẩn ban Chiếu dời đô về Thăng Long. Năm 1010 thuộc thế kỉ nào?', 'In **1010**, King Ly Cong Uan moved the capital to Thang Long. Which century is 1010 in?'),
            options: [
              { text: q('Thế kỉ X, lấy luôn hai chữ số đầu', 'Century X, using the first two digits'),
                feedback: q('Năm 1000 mới khép lại thế kỉ X. Đến năm 1010 đã bước sang thế kỉ mới nên phải cộng thêm 1.', 'Year 1000 ended Century X. By 1010 a new century has begun, so add 1.') },
              { text: q('Thế kỉ XI, vì 10 cộng 1 bằng 11', 'Century XI, since 10 plus 1 is 11'), correct: true,
                feedback: q('Chuẩn rồi! 1010 không phải năm tròn trăm: che 10 cuối, lấy 10 + 1 = 11, viết là thế kỉ XI.', 'Spot on! 1010 is not a round hundred: drop the last two digits, 10 + 1 = 11, written XI.') },
              { text: q('Thế kỉ IX, vì viết 11 thành IX', 'Century IX, writing eleven as IX'),
                feedback: q('Đặt chữ I sang bên trái X thì trừ đi: IX là 10 − 1 = 9. Còn 11 phải đặt I bên phải X: XI.', 'Putting I before X subtracts: IX is 10 − 1 = 9. For 11, put I after X: XI.') }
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
              { text: q('Chưa đủ, mới được 60 năm', 'Not yet, only 60 years old'), correct: true,
                feedback: q('Chính xác! 2025 − 1965 = 60 năm, vẫn ít hơn 100 năm nên chưa đủ 1 thế kỉ.', 'Right! 2025 − 1965 = 60 years, which is less than 100 years.') },
              { text: q('Đã đủ, vì đi qua hai thế kỉ', 'Yes, it spans two centuries'),
                feedback: q('1965 thuộc thế kỉ XX còn 2025 thuộc thế kỉ XXI, nhưng đi qua vạch chia không tự tạo ra 100 năm.', '1965 is in XX and 2025 is in XXI, but crossing the border does not make 100 years.') },
              { text: q('Chưa đủ, mới được 50 năm', 'Not yet, only 50 years old'),
                feedback: q('Con kiểm lại phép trừ có nhớ: 2025 − 1965 = 60 năm, không phải 50 năm.', 'Check the subtraction carefully: 2025 − 1965 = 60 years, not 50.') }
            ],
            explain: q('Tính hiệu 2025 − 1965 = 60 năm. Vì 60 < 100 nên chưa đủ 1 thế kỉ.', 'Subtract: 2025 − 1965 = 60 years. Since 60 < 100, it is under 1 century.')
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
          alt: q('Sơ đồ 1 thế kỉ bằng 100 năm, bốn dải thế kỉ I, XIX, XX, XXI và hai thẻ quy tắc năm tròn trăm với năm lẻ.', 'Map showing 1 century = 100 years, four century bands I, XIX, XX, XXI, and two rule boxes.'),
          caption: q('Cả bài gói gọn trong thước thế kỉ.', 'The whole lesson in one century chart.')
        },
        keyPoints: [
          { svg: picOneCentury, alt: q('Thanh 100 năm và thanh 50 năm.', '100-year bar and 50-year bar.'), text: q('1 thế kỉ bằng đúng 100 năm.', '1 century equals 100 years.') },
          { svg: picFirstTwo, alt: q('Thế kỉ I từ 1 đến 100, thế kỉ II từ 101 đến 200.', 'Century I from 1 to 100, Century II from 101 to 200.'), text: q('Năm tròn trăm khép lại thế kỉ.', 'Round hundreds end a century.') },
          { svg: picRule, alt: q('Năm 1435 bỏ 35 rồi lấy 14 cộng 1 bằng 15.', 'Year 1435 drops 35, then 14 plus 1 is 15.'), text: q('Năm lẻ: bỏ 2 số cuối, cộng 1.', 'Non-round: drop last two, add 1.') },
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
            prompt: q('Lan xếp đồng xu khắc năm **1600** (giả sử) vào tủ thế kỉ XVII vì lấy 16 cộng 1. Lan sai ở đâu?', 'Lan places a coin dated **1600** (assumed) in Case XVII by adding 1 to 16. What is her mistake?'),
            options: [
              { text: q('1600 là năm tròn trăm, thuộc thế kỉ XVI', '1600 is a round hundred, so Century XVI'), correct: true,
                feedback: q('Đúng! Năm tròn trăm không cộng thêm 1: 1600 khép lại thế kỉ XVI, còn 1601 mới mở đầu thế kỉ XVII.', 'Right! Do not add 1 to a round hundred: 1600 ends Century XVI, and 1601 begins Century XVII.') },
              { text: q('1600 thuộc thế kỉ XV, vì lấy 16 trừ 1', '1600 is in Century XV, taking 16 minus 1'),
                feedback: q('Năm tròn trăm giữ nguyên hai chữ số đầu, không trừ 1 và không cộng 1: 1600 khép lại thế kỉ XVI.', 'A round hundred keeps its first two digits without subtracting or adding 1: 1600 ends Century XVI.') },
              { text: q('Lan làm đúng vì cứ có số 16 là cộng thêm 1', 'Lan is right: always add 1 to the 16'),
                feedback: q('Quy tắc cộng 1 chỉ dùng cho năm không tròn trăm (như 1601 đến 1699). Năm 1600 là năm cuối của thế kỉ XVI.', 'Adding 1 only works for non-round years (1601 to 1699). Year 1600 is the final year of Century XVI.') }
            ],
            explain: q('Năm 1600 kết thúc bằng 00 nên là năm cuối của thế kỉ XVI, không cộng 1.', '1600 ends in 00, so it is the last year of Century XVI; do not add 1.')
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
              { text: q('Bát gốm năm 1420', 'Clay bowl, 1420'), bucket: 'c15', feedback: q('1420 không tròn trăm: 14 + 1 = 15, vào tủ XV.', '1420 is not round: 14 + 1 = 15, Case XV.') },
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
            prompt: q('Nếu phòng triển lãm mở thêm ngăn cho **thế kỉ XII** (giả sử), ngăn này gồm khoảng năm nào và có xếp được chiếc bình năm **1148** vào đó không?', 'If a gallery opens a shelf for **Century XII** (assumed), which years belong in it and does a vase from **1148** fit there?'),
            options: [
              { text: q('Từ 1101 đến 1200, xếp được năm 1148', 'From 1101 to 1200; year 1148 fits'), correct: true,
                feedback: q('Chính xác! Thế kỉ XII gồm 100 năm từ 1101 đến hết 1200, nên năm 1148 nằm gọn trong ngăn này.', 'Exact! Century XII spans 1101 through 1200, so year 1148 fits right inside.') },
              { text: q('Từ 1201 đến 1300, không xếp năm 1148', 'From 1201 to 1300; 1148 does not fit'),
                feedback: q('1201 đến 1300 là thế kỉ XIII (vì 12 + 1 = 13). Thế kỉ XII lùi một khoảng, chạy từ 1101 đến 1200.', '1201 to 1300 is Century XIII (12 + 1 = 13). Century XII runs from 1101 to 1200.') },
              { text: q('Từ 1001 đến 1100, không xếp năm 1148', 'From 1001 to 1100; 1148 does not fit'),
                feedback: q('1001 đến 1100 là thế kỉ XI (10 + 1 = 11). Thế kỉ XII bắt đầu từ năm 1101 đến hết năm 1200.', '1001 to 1100 is Century XI (10 + 1 = 11). Century XII starts in 1101 and ends in 1200.') }
            ],
            explain: q('Thế kỉ XII gồm đúng 100 năm từ 1101 đến 1200, nên xếp được năm 1148 vào ngăn này.', 'Century XII holds 100 years from 1101 to 1200, so 1148 fits in this shelf.')
          },

          {
            id: 'm4ct-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một ngôi trường (giả sử) thành lập năm **1954**. Nhà trường định làm lễ kỉ niệm đúng **1 thế kỉ**. Hỏi lễ kỉ niệm diễn ra vào năm nào?', 'A school (assumed) was founded in **1954**. It plans a **1-century** celebration. In which year will that celebration happen?'),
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
              alt: q('Thẻ Năm xây cầu 1325 nối mũi tên sang thẻ Thế kỉ hỏi chấm, bên dưới nhắc I bằng 1, V bằng 5, X bằng 10.', 'Card Bridge year 1325 pointing to Century ?, with reminder I = 1, V = 5, X = 10 below.')
            },
            prompt: q('Nối bài Số La Mã: bia đá ghi năm xây cầu là **1325** (giả sử). Thợ khắc cần chọn tấm biển thế kỉ nào?', 'Connecting to Roman Numerals: a stone plaque gives bridge year **1325** (assumed). Which century sign fits?'),
            options: [
              { text: q('Thế kỉ XIV (10 cộng 4 bằng 14)', 'Century XIV (10 plus 4 is 14)'), correct: true,
                feedback: q('Chính xác! 13 + 1 = 14, và theo bài Số La Mã thì 14 viết là XIV (X = 10, IV = 4).', 'Exact! 13 + 1 = 14, and in Roman numerals 14 is XIV (X = 10, IV = 4).') },
              { text: q('Thế kỉ XIII (giữ số 13 đầu)', 'Century XIII (keeping the 13)'),
                feedback: q('1325 không tròn trăm nên phải lấy 13 + 1 = 14 (XIV), không giữ nguyên 13.', '1325 is not a round hundred, so take 13 + 1 = 14 (XIV) instead of 13.') },
              { text: q('Thế kỉ XVI, viết 14 là XVI', 'Century XVI, writing 14 as XVI'),
                feedback: q('XVI là 16 vì I đứng sau V thì cộng. Để viết 14, dấu I đứng trước V: XIV.', 'XVI is 16 because I after V adds. For 14, I goes before V: XIV.') }
            ],
            explain: q('Năm 1325 thuộc thế kỉ thứ 13 + 1 = 14, viết bằng số La Mã là thế kỉ XIV.', 'Year 1325 is in the 13 + 1 = 14th century, written Century XIV.')
          }
        ]
      },

      apply: {
        intro: q(
          'Ngoài đời, người ta dùng thế kỉ khi xếp hiện vật, xét tuổi cây cổ thụ và lên kế hoạch kỉ niệm. Con giải quyết ba tình huống sau nhé.',
          'In real life, people use centuries for museum labels, heritage trees and anniversaries. Solve these three cases.'
        ),
        questions: [
          {
            id: 'm4ct-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Mốc trong bài (giả sử): cây trồng muốn gắn biển cây cổ thụ cần tuổi **trên 100 năm**. Một cây bàng (giả sử) trồng năm **1928**, đến năm **2026** đã đủ điều kiện tuổi chưa?', 'Rule for this problem (assumed): a planted tree needs to be **over 100 years** old for a heritage plaque. Has a tree planted in **1928** (assumed) met the rule by **2026**?'),
            options: [
              { text: q('Chưa đủ, cây mới được 98 năm tuổi', 'Not yet, the tree is 98 years old'), correct: true,
                feedback: q('Đúng rồi! 2026 − 1928 = 98 năm, chưa vượt qua mốc 100 năm nên chưa đủ điều kiện tuổi.', 'Right! 2026 − 1928 = 98 years, not yet over 100 years, so it does not qualify yet.') },
              { text: q('Đã đủ, vì cây sống qua hai thế kỉ', 'Yes, it lived across two centuries'),
                feedback: q('Sống từ thế kỉ XX sang thế kỉ XXI chưa chắc đã hơn 100 năm. Phải trừ thẳng hai năm: 2026 − 1928 = 98 năm.', 'Living across XX and XXI does not guarantee over 100 years. Subtract: 2026 − 1928 = 98 years.') },
              { text: q('Đã đủ, vì tính ra đúng 102 năm tuổi', 'Yes, it comes out to 102 years old'),
                feedback: q('Con trừ ngược phần chục-đơn vị (28 − 26 = 2) rồi cộng vào 100. Từ 1928 đến 2028 mới tròn 100 năm, năm 2026 còn thiếu 2 năm nên mới 98 tuổi.', 'You subtracted 28 − 26 backwards. 1928 to 2028 is 100 years, so 2026 is 2 years short: 98 years.') }
            ],
            explain: q('Tuổi cây năm 2026 là 2026 − 1928 = 98 năm. Vì 98 chưa lớn hơn 100 nên cây chưa đủ điều kiện tuổi.', 'Tree age in 2026 is 2026 − 1928 = 98 years, which is not over 100 yet.')
          },

          {
            id: 'm4ct-a2', type: 'numeric', kind: 'real-world',
            prompt: q('Câu lạc bộ đọc sách của xã (giả sử) thành lập năm **1982**. Ban tổ chức muốn làm lễ kỉ niệm **nửa thế kỉ**. Hỏi lễ đó sẽ diễn ra vào năm nào?', 'A local reading club (assumed) started in **1982**. Organisers plan a **half-century** celebration. In which year will it take place?'),
            answer: 2032, tolerance: 0,
            commonErrors: [
              { value: 1987, feedback: q('1987 là cộng 5 năm. Nửa thế kỉ là nửa của 100 năm, tức 50 năm, không phải 5 năm.', '1987 adds 5 years. Half a century is half of 100 years: 50 years, not 5.') },
              { value: 2082, feedback: q('2082 là cộng cả 1 thế kỉ (100 năm). Đề hỏi nửa thế kỉ, nên chỉ cộng 50 năm.', '2082 adds a full century (100 years). Half a century adds only 50 years.') },
              { value: 2022, feedback: q('Kiểm lại phép cộng có nhớ: 1982 + 50 = 2032 (80 + 50 = 130), không phải 2022.', 'Check the carry: 1982 + 50 = 2032 (80 + 50 = 130), not 2022.') }
            ],
            wrongFeedback: q('Đổi nửa thế kỉ = 50 năm, rồi tính 1982 + 50.', 'Convert half a century = 50 years, then compute 1982 + 50.'),
            explain: q('Nửa thế kỉ bằng 50 năm, nên lễ kỉ niệm diễn ra vào năm 1982 + 50 = 2032.', 'Half a century is 50 years, so the celebration is in 1982 + 50 = 2032.')
          },

          {
            id: 'm4ct-a3', type: 'mcq', kind: 'real-world',
            figure: {
              svg: picTimelineErr,
              alt: q('Dòng thời gian giả sử gồm ba mốc: 1250 ghi thế kỉ XIII, 1520 ghi thế kỉ XV và 1800 ghi thế kỉ XVIII.', 'An assumed timeline with three labels: 1250 as XIII, 1520 as XV, and 1800 as XVIII.')
            },
            prompt: q('Nhóm con làm dòng thời gian khu phố (giả sử) gồm ba mốc như hình. Trước khi dán lên bảng lớp, con cần sửa mốc nào?', 'Your group made a neighbourhood timeline (assumed) with three labels as shown. Before posting it, which label must be fixed?'),
            options: [
              { text: q('Sửa mốc 1520 thành thế kỉ XVI', 'Change 1520 to Century XVI'), correct: true,
                feedback: q('Chuẩn rồi! Năm 1520 không tròn trăm: che 20, lấy 15 + 1 = 16, nên phải ghi thế kỉ XVI chứ không phải XV.', 'Spot on! 1520 is not a round hundred: drop 20, 15 + 1 = 16, so it must be Century XVI, not XV.') },
              { text: q('Sửa mốc 1800 thành thế kỉ XIX', 'Change 1800 to Century XIX'),
                feedback: q('Mốc 1800 đã ghi đúng! 1800 là năm tròn trăm nên khép lại thế kỉ XVIII, không cộng thêm 1.', 'The 1800 label is already right! As a round hundred, 1800 ends Century XVIII without adding 1.') },
              { text: q('Sửa mốc 1250 thành thế kỉ XII', 'Change 1250 to Century XII'),
                feedback: q('Mốc 1250 đã ghi đúng! 1250 nằm sau 1200 nên thuộc thế kỉ 12 + 1 = 13 (XIII), không phải XII.', 'The 1250 label is already right! 1250 comes after 1200, so it is Century 12 + 1 = 13 (XIII).') }
            ],
            explain: q('Kiểm từng mốc: 1250 → XIII (đúng), 1520 → 15 + 1 = 16 → XVI (sai, cần sửa), 1800 tròn trăm → XVIII (đúng).', 'Check each label: 1250 → XIII (right), 1520 → 15 + 1 = 16 → XVI (wrong, fix it), 1800 round → XVIII (right).')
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
            figure: { svg: picRule, alt: q('Minh hoạ bỏ hai chữ số cuối rồi cộng 1.', 'Illustration of dropping last two digits and adding 1.') } },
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
