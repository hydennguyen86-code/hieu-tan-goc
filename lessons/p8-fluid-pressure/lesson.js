/* Lesson: p8-fluid-pressure — Áp suất chất lỏng. Áp suất khí quyển (KHTN 8 KNTT · Bài 16).
   Note: KHTN 8 KNTT teaches liquid pressure qualitatively by depth (no p = d·h formula),
   Pascal's principle (p1 = p2 => F2 = F1 * S2/S1), and atmospheric pressure & applications.
   Version 3: hook asks for a guess, explore is three guess-first games, the why step has one idea a line.
   Sources, read 2026-12-26:
   - OpenStax, College Physics 11.4 "Variation of Pressure with Depth in a Fluid" (weight of the water above; a lake's width and length do not
     matter; dams are thicker lower down): https://openstax.org/books/college-physics/pages/11-4-variation-of-pressure-with-depth-in-a-fluid
   - OpenStax, College Physics 11.5 "Pascal's Principle" (enclosed fluid; more force but not more work, the larger piston moves less; same height,
     no friction): https://openstax.org/books/college-physics/pages/11-5-pascals-principle
   - MedlinePlus (US National Library of Medicine), "Ear barotrauma" (swallowing or yawning opens the Eustachian tube; divers go down and come up
     slowly; diving while congested is dangerous): https://medlineplus.gov/ency/article/001064.htm
   - Divers Alert Network, "Ear Equalization Guidelines for Scuba Divers" (injury possible at 1-3 m; discomfort: ascend and try again; do not force):
     https://dan.org/safety-prevention/diver-safety/divers-blog/ear-equalization-guidelines-for-scuba-divers/ */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  /* Arrow from (x1, y1) to its tip (x2, y2); the length counts the head, so force arrows can be compared by eye. */
  function arr(x1, y1, x2, y2, color, cls) {
    var a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a), bx = x2 - 12 * c, by = y2 - 12 * s;
    return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + x1 + '" y1="' + y1 + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="' + color + '" stroke-width="4"/>' +
      '<polygon points="' + x2 + ',' + y2 + ' ' + (bx - 7 * s).toFixed(1) + ',' + (by + 7 * c).toFixed(1) + ' ' + (bx + 7 * s).toFixed(1) + ',' + (by - 7 * c).toFixed(1) + '" fill="' + color + '"/>';
  }
  function num(x, y, text, fill) {   // numbers and symbols, the same in both languages
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + fill + '">' + text + '</text>';
  }
  function word(x, y, vi, en, fill) { return T(x, y, vi, en, { size: 23, weight: 700, fill: fill }); }

  /* Hook figure: open bottle on an 18 cm block, 5 px = 1 cm across and down. Floor y = 236, water surface y = 64.3.
     A hole h cm deep is at y = 64.3 + 5h; its jet lands 2 * sqrt(h * fall) cm away (24.2, 31.2, 34.1 cm).
     Each jet is the exact parabola: the control point is level with the hole, half way to the landing point. */
  function jet(h) {
    var y = 64.3 + 5 * h, reach = 5 * 2 * Math.sqrt(h * (236 - y) / 5);
    return '<circle class="jet-hole" cx="170" cy="' + y.toFixed(1) + '" r="4" fill="#0f172a"/>' +
      '<path class="water-jet" data-h="' + h + '" d="M 170 ' + y.toFixed(1) + ' Q ' + (170 + reach / 2).toFixed(1) + ' ' + y.toFixed(1) + ' ' + (170 + reach).toFixed(1) + ' 236" fill="none" stroke="#0284c7" stroke-width="3.5"/>';
  }
  var BOTTLE = [
    '<rect class="block" x="24" y="146" width="152" height="90" rx="4" fill="#92400e" stroke="#451a03" stroke-width="2.5"/>',
    num(100, 199, '18 cm', '#ffffff'),
    '<rect x="32" y="64.3" width="136" height="80.2" fill="#bae6fd"/>',
    '<line class="surface" x1="30" y1="64.3" x2="170" y2="64.3" stroke="#0284c7" stroke-width="2.5"/>',
    '<path d="M 30 40 L 30 146 L 170 146 L 170 40" fill="none" stroke="#334155" stroke-width="3"/>',
    '<line class="floor" x1="20" y1="236" x2="390" y2="236" stroke="#475569" stroke-width="3"/>',
    num(100, 89, 'C: 5 cm', '#0c4a6e'), num(100, 112, 'B: 10 cm', '#0c4a6e'), num(100, 135, 'A: 15 cm', '#0c4a6e')
  ].join('');
  /* Hook: the holes are still taped. The jets appear in the why step. */
  var picHook = card(BOTTLE + [5, 10, 15].map(function (h) {
    return '<rect class="tape" x="167" y="' + (59.3 + 5 * h).toFixed(1) + '" width="10" height="12" fill="#dc2626"/>';
  }).join('') + '<text x="280" y="130" text-anchor="middle" font-size="40" font-weight="800" fill="#dc2626">?</text>', 252);
  var picJets = card(BOTTLE + jet(5) + jet(10) + jet(15), 252);

  /* Why 1: columns of equal blocks of water above a shallow and a deep point; the push is 11 px for each block (2 and 5 blocks). */
  function column(x, n) {
    var out = '';
    for (var i = 0; i < n; i++) out += '<rect class="block-' + n + '" x="' + (x - 22) + '" y="' + (84 + 24 * i) + '" width="44" height="24" fill="#7dd3fc" stroke="#0369a1" stroke-width="2"/>';
    return out + arr(x, 84 + 24 * n, x, 84 + 35 * n, '#dc2626', 'load-' + n);
  }
  var picColumn = card([
    '<rect x="40" y="84" width="320" height="196" fill="#e0f2fe"/>',
    '<path d="M 40 64 L 40 280 L 360 280 L 360 64" fill="none" stroke="#334155" stroke-width="3"/>',
    '<line class="surface" x1="40" y1="84" x2="360" y2="84" stroke="#0284c7" stroke-width="2.5"/>',
    word(120, 32, 'Nông', 'Shallow', '#0f172a'), word(280, 32, 'Sâu', 'Deep', '#0f172a'), column(120, 2), column(280, 5)
  ].join(''), 294);

  /* Why 2: a wide lake and a narrow well, surface y = 80, both points 72 px (3 m) deep, eight equal arrows. */
  function around(x, y, len) {
    return arr(x - 8 - len, y, x - 8, y, '#dc2626', 'same') + arr(x + 8 + len, y, x + 8, y, '#dc2626', 'same') +
      arr(x, y - 8 - len, x, y - 8, '#dc2626', 'same') + arr(x, y + 8 + len, x, y + 8, '#dc2626', 'same') + '<circle class="point" cx="' + x + '" cy="' + y + '" r="6" fill="#0f172a"/>';
  }
  var picSame = card([
    '<rect x="8" y="80" width="384" height="152" fill="#d6b98c"/>',
    '<path class="lake" d="M 20 80 L 50 212 L 220 212 L 254 80 Z" fill="#bae6fd"/>', '<rect class="well" x="292" y="80" width="64" height="132" fill="#bae6fd"/>',
    word(136, 32, 'Hồ rộng', 'Wide lake', '#0f172a'), word(316, 32, 'Giếng hẹp', 'Narrow well', '#0f172a'),
    around(94, 152, 18), around(324, 152, 18),
    '<line x1="128" y1="152" x2="292" y2="152" stroke="#0369a1" stroke-width="2" stroke-dasharray="6 5"/>',
    '<line class="depth" x1="160" y1="80" x2="160" y2="152" stroke="#0369a1" stroke-width="3"/>', num(196, 126, '3 m', '#0c4a6e')
  ].join(''), 240);

  /* Why 3: a boat with a hole in its bottom. Water level y = 130; arrows 0.6 px for each px of depth; the jet stays below the outside level. */
  function side(dir) {   // the middle of the wet part of a sloping side, y = 155, pushed at a right angle
    var x = 200 - dir * (130 - 40 * 65 / 90), n = Math.hypot(90, 40), ux = dir * 90 / n, uy = -40 / n;
    return arr(+(x - 15 * ux).toFixed(1), +(155 - 15 * uy).toFixed(1), +x.toFixed(1), 155, '#dc2626', 'hull-side');
  }
  var picBoat = card([
    '<rect x="8" y="130" width="384" height="104" fill="#bae6fd"/>', '<line class="surface" x1="8" y1="130" x2="392" y2="130" stroke="#0284c7" stroke-width="2.5"/>',
    '<path d="M 70 90 L 110 180 L 290 180 L 330 90 Z" fill="#fef3c7"/>',
    '<path d="M 70 90 L 110 180 L 190 180" fill="none" stroke="#92400e" stroke-width="7"/>', '<path d="M 330 90 L 290 180 L 210 180" fill="none" stroke="#92400e" stroke-width="7"/>',
    '<path class="leak" d="M 200 182 L 200 146" fill="none" stroke="#0284c7" stroke-width="8"/>',
    '<path class="leak" d="M 200 150 Q 184 140 176 172" fill="none" stroke="#0284c7" stroke-width="4"/>', '<path class="leak" d="M 200 150 Q 216 140 224 172" fill="none" stroke="#0284c7" stroke-width="4"/>',
    arr(145, 214, 145, 184, '#dc2626', 'hull-bottom'), arr(255, 214, 255, 184, '#dc2626', 'hull-bottom'), side(1), side(-1),
    word(200, 36, 'Nước phun lên', 'Water spurts up', '#0369a1')
  ].join(''), 242);

  /* Key point 1: a box under water, surface y = 44. Every arrow is 0.42 px long per px of depth of the face it presses:
     top 50 -> 21, sides 84 -> 35.3, bottom 118 -> 49.6. */
  var picAllDir = card([
    '<rect x="30" y="20" width="340" height="204" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
    '<line class="surface" x1="30" y1="44" x2="370" y2="44" stroke="#0284c7" stroke-width="2"/>',
    '<rect x="112" y="94" width="176" height="68" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>',
    arr(200, 73, 200, 94, '#dc2626', 'press-top'),
    arr(76.7, 128, 112, 128, '#dc2626', 'press-left'),
    arr(323.3, 128, 288, 128, '#dc2626', 'press-right'),
    arr(200, 211.6, 200, 162, '#dc2626', 'press-bottom'),
    word(200, 124, 'Mọi phương', 'All directions', '#0f172a')
  ].join(''), 240);

  /* Why 4: hydraulic press, all 1 : 4. Piston widths 26 and 104 px (S = 20 and 80 cm²),
     force arrows 22 and 88 px with their heads (F = 100 and 400 N). */
  var picPascal = card([
    '<path d="M 58 136 L 58 226 L 340 226 L 340 162 L 236 162 L 236 194 L 84 194 L 84 136 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>',
    '<rect class="piston-small" x="58" y="122" width="26" height="14" fill="#475569"/>',
    '<rect class="piston-large" x="236" y="148" width="104" height="14" fill="#1e293b"/>',
    arr(71, 100, 71, 122, '#0284c7', 'force-f1'), arr(288, 148, 288, 60, '#dc2626', 'force-f2'),
    num(78, 88, 'F₁ = 100 N', '#0369a1'), num(288, 46, 'F₂ = 400 N', '#dc2626'),
    num(84, 254, 'S₁ = 20 cm²', '#0f172a'), num(288, 254, 'S₂ = 80 cm²', '#0f172a'), num(160, 217, 'p₁ = p₂', '#0369a1')
  ].join(''), 268);

  /* Why 5: the same press after a push. 7 px = 1 cm: the small piston went down 8 cm, the large one up 2 cm, so 26 x 56 = 104 x 14. */
  var picTravel = card([
    '<path class="water" d="M 70 200 L 70 234 L 344 234 L 344 130 L 240 130 L 240 206 L 96 206 L 96 200 Z" fill="#bae6fd"/>',
    '<path d="M 70 118 L 70 234 L 344 234 L 344 108" fill="none" stroke="#0284c7" stroke-width="2.5"/>', '<path d="M 96 118 L 96 206 L 240 206 L 240 108" fill="none" stroke="#0284c7" stroke-width="2.5"/>',
    '<rect class="travel-small" x="70" y="186" width="26" height="14" fill="#475569"/>', '<rect class="travel-large" x="240" y="116" width="104" height="14" fill="#1e293b"/>',
    '<line class="start" x1="50" y1="130" x2="116" y2="130" stroke="#334155" stroke-width="2" stroke-dasharray="5 4"/>', '<line class="start" x1="224" y1="130" x2="378" y2="130" stroke="#334155" stroke-width="2" stroke-dasharray="5 4"/>',
    arr(83, 130, 83, 186, '#0369a1', 'travel-down'), arr(364, 130, 364, 116, '#dc2626', 'travel-up'),
    num(83, 104, '8 cm', '#0369a1'), num(292, 96, '2 cm', '#dc2626'),
    word(83, 40, 'Xuống', 'Down', '#0369a1'), word(292, 40, 'Lên', 'Up', '#dc2626')
  ].join(''), 250);

  /* Why 6: air presses up on the cover of an upside-down cup, and from outside on a suction cup. Names only. */
  var picAtm = card([
    '<rect x="44" y="30" width="104" height="106" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>',
    '<rect x="34" y="136" width="124" height="10" rx="3" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>',
    arr(66, 190, 66, 148, '#dc2626'), arr(96, 190, 96, 148, '#dc2626'), arr(126, 190, 126, 148, '#dc2626'),
    word(98, 220, 'Cốc úp ngược', 'Upside-down cup', '#0f172a'),
    '<rect x="232" y="20" width="14" height="164" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>',
    '<path d="M 246 60 Q 286 60 286 100 Q 286 140 246 140 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>',
    arr(328, 80, 286, 80, '#dc2626'), arr(328, 120, 286, 120, '#dc2626'),
    word(296, 220, 'Giác mút', 'Suction cup', '#0f172a')
  ].join(''), 260);

  /* Summary figure */
  function panel(y, fill, stroke) { return '<rect x="10" y="' + y + '" width="380" height="96" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'; }
  var picSummary = card([
    panel(10, '#e0f2fe', '#0284c7'), word(200, 53, 'Càng sâu, p càng lớn', 'The deeper, the bigger p', '#0369a1'),
    panel(114, '#fef3c7', '#d97706'), num(200, 146, 'F₁ / S₁ = F₂ / S₂', '#b45309'), word(200, 176, 'Áp suất truyền nguyên vẹn', 'Pressure passes on unchanged', '#0f172a'),
    panel(218, '#dcfce7', '#16a34a'), word(200, 261, 'Khí quyển ép mọi phương', 'Air presses in all directions', '#15803d')
  ].join(''), 324);

  /* Connect practice figure: p = F/S on a press drawn 1 : 5 (S₁ = 10 cm² is 18 px wide, S₂ = 50 cm² is 90 px). */
  var picConnect = card([
    '<path d="M 60 96 L 60 188 L 336 188 L 336 122 L 246 122 L 246 154 L 78 154 L 78 96 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>',
    '<rect class="connect-s1" x="60" y="84" width="18" height="12" fill="#475569"/>',
    '<rect class="connect-s2" x="246" y="110" width="90" height="12" fill="#1e293b"/>',
    num(76, 66, 'F₁ = 60 N', '#1d4ed8'), num(291, 92, 'F₂ = ? N', '#dc2626'),
    num(84, 218, 'S₁ = 10 cm²', '#0f172a'), num(291, 218, 'S₂ = 50 cm²', '#0f172a'), num(162, 178, 'p = F / S', '#1e40af')
  ].join(''), 236);

  KL.registerLesson({
    id: 'p8-fluid-pressure',
    version: 3,
    minutes: 30,
    summary: {
      vi: 'Vì sao lặn xuống nhanh thì ù tai, và máy nén thuỷ lực dùng lực nhỏ nâng được cả ô tô?',
      en: 'Why do ears hurt when you dive down fast, and how does a small push lift a whole car?'
    },
    terms: [
      { vi: 'áp suất chất lỏng', en: 'liquid pressure' },
      { vi: 'nguyên lí Pascal', en: 'Pascal’s principle' },
      { vi: 'áp suất khí quyển', en: 'atmospheric pressure' },
      { vi: 'vòi tai', en: 'Eustachian tube' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tự học khoa học tự nhiên', verified: '2026-12-17', title: { vi: 'Thí nghiệm áp suất chất lỏng', en: 'Liquid pressure experiments' }, url: 'https://www.youtube.com/watch?v=NYFNhKcZvWw' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Áp suất chất lỏng và khí quyển', en: 'Liquid and atmospheric pressure' }, url: 'https://www.youtube.com/watch?v=Cc6pN3lPMGo' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài giảng áp suất chất lỏng', en: 'Lesson on liquid pressure' }, url: 'https://www.youtube.com/watch?v=362--Aoq2Hk' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: {
          vi: 'Fluid Pressure and Pascal’s Principle explained',
          en: 'Fluid Pressure and Pascal’s Principle explained'
        },
        url: 'https://www.youtube.com/results?search_query=fluid+pressure+pascal+principle+middle+school+physics'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: {
          vi: 'Atmospheric Pressure and Why Ears Pop',
          en: 'Atmospheric Pressure and Why Ears Pop'
        },
        url: 'https://www.youtube.com/results?search_query=atmospheric+pressure+why+ears+pop+physics'
      }
    ],
    steps: {
      hook: {
        scenario: { vi: 'Giả sử người lớn khoét ba lỗ nhỏ giống nhau A, B, C trên thành một chai nước mở nắp, rồi dán băng dính bịt lại. Ba lỗ sâu 15 cm, 10 cm, 5 cm tính từ mặt nước. Bây giờ bóc cả ba miếng băng cùng lúc.', en: 'Suppose an adult makes three identical small holes A, B and C in the side of an open bottle of water and tapes them shut. The holes are 15 cm, 10 cm and 5 cm below the surface. Now all three tapes come off at once.' },
        prompt: { vi: 'Con đoán xem tia nước nào phun ra mạnh nhất?', en: 'Which jet of water do you think comes out most strongly?' },
        figure: {
          svg: picHook,
          alt: { vi: 'Chai nước trên bệ cao 18 cm có ba lỗ A, B, C ở độ sâu 15, 10, 5 cm, lỗ nào cũng đang dán băng đỏ', en: 'A bottle on an 18 cm block with three holes A, B, C at depths of 15, 10 and 5 cm, each still covered with red tape' }
        },
        options: [
          { text: { vi: 'Tia ở lỗ A', en: 'The jet from hole A' } },
          { text: { vi: 'Tia ở lỗ B', en: 'The jet from hole B' } },
          { text: { vi: 'Tia ở lỗ C', en: 'The jet from hole C' } },
          { text: { vi: 'Ba tia mạnh như nhau', en: 'All three are equally strong' } }
        ],
        answer: 0,
        reveal: { vi: 'Tia ở lỗ A phun mạnh nhất. Cùng một chai nước, nhưng nước ở lỗ A bị ép mạnh hơn nước ở gần mặt thoáng.', en: 'The jet from hole A is the strongest. It is the same bottle of water, but the water at hole A is pressed harder than the water near the surface.' }
      },
      explore: {
        intro: {
          vi: 'Có ba trò. Con đoán trước, rồi hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu tiên. Đoán sai thì con đoán đúng một câu mới rồi quay lại.',
          en: 'There are three games. Guess first, then the picture shows the result. Only your first guess of each case counts. After a wrong guess, get a new one right, then come back.'
        },
        widget: 'p8-fluid-pressure/diver-depth',
        tasks: [
          {
            id: 'deep',
            text: { vi: 'Trò **Nước ép ở đâu mạnh hơn**: con so hai chỗ A, B và đoán đúng 3 câu.', en: 'Game **Where does water press harder**: compare places A and B and guess 3 cases right.' },
            auto: true
          },
          {
            id: 'ear',
            text: { vi: 'Trò **Màng nhĩ**: con đoán màng nhĩ bị đẩy về phía nào và đoán đúng 3 câu.', en: 'Game **Eardrum**: guess which way the eardrum is pushed and get 3 cases right.' },
            auto: true
          },
          {
            id: 'pascal',
            text: { vi: 'Trò **Hai pit-tông**: con đoán pit-tông bên phải nhận gì và đoán đúng 3 câu.', en: 'Game **Two pistons**: guess what the right piston gets and get 3 cases right.' },
            auto: true
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'figure',
            svg: picJets,
            alt: { vi: 'Ba lỗ đã bóc băng, tia nước từ lỗ A ở sâu nhất văng xa nhất', en: 'The three tapes are off; the jet from A, the deepest hole, lands farthest' },
            caption: { vi: 'Bóc băng ra, lỗ càng sâu thì tia nước càng mạnh.', en: 'With the tape off, the deeper the hole, the stronger the jet.' }
          },
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Nước ở dưới phải đỡ phần nước nặng phía trên. Càng sâu, phần ấy càng nhiều nên áp suất càng lớn.', en: 'Water lower down holds up the heavy water above it. The deeper you go, the more there is, so the pressure is greater.' },
                svg: picColumn,
                alt: { vi: 'Chỗ nông có 2 khối nước đè lên, chỗ sâu có 5 khối nước đè lên nên mũi tên ép dài hơn', en: '2 blocks of water rest above the shallow place and 5 above the deep one, so its arrow is longer' }
              },
              {
                text: { vi: 'Cùng ở trong nước ngọt sâu 3 m, giữa hồ rộng hay trong giếng hẹp, thợ lặn đều bị nước ép như nhau.', en: 'At 3 m in fresh water, in a wide lake or a narrow well, water presses on a diver just as hard.' },
                svg: picSame,
                alt: { vi: 'Hồ rộng và giếng hẹp, hai điểm cùng sâu 3 m có các mũi tên áp suất dài bằng nhau', en: 'A wide lake and a narrow well; two points 3 m deep have pressure arrows of equal length' }
              },
              {
                text: { vi: 'Chất lỏng ép theo mọi phương, cả từ dưới lên. Vì vậy đáy thuyền bị thủng thì nước phun ngược lên trong thuyền.', en: 'A liquid presses in all directions, even upward. That is why water spurts up through a hole in the bottom of a boat.' },
                svg: picBoat,
                alt: { vi: 'Thuyền thủng đáy, mũi tên nước ép vào hai bên và từ dưới lên, nước phun lên qua lỗ', en: 'A boat with a hole in its bottom; arrows press on both sides and from below, and water spurts up through the hole' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: 'Nhiều bạn tưởng nước chỉ ép xuống đáy bình. Thật ra bịt lỗ ở thành bình bằng màng cao su, con sẽ thấy màng phồng ra ngoài.',
              en: 'Many think water presses only on the bottom. In fact, cover a hole in the side wall with a rubber sheet and the sheet bulges outward.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8fp-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: { vi: 'Trong nước đứng yên có hai màng cao su giống hệt nhau, một đặt nghiêng, một đặt thẳng đứng, tâm hai màng ở cùng độ sâu. Hai màng lõm thế nào?', en: 'Two identical rubber membranes sit in still water, one tilted and one vertical, with their centres at the same depth. How do they bend?' },
              explain: {
                vi: 'Tại cùng độ sâu tính tới tâm màng trong nước đứng yên, áp suất theo mọi phương đều như nhau nên hai màng giống hệt nhau biến dạng như nhau.',
                en: 'At the same depth to the center in still water, pressure is equal in all directions, so identical membranes bend equally.'
              },
              options: [
                {
                  text: { vi: 'Hai màng lõm như nhau', en: 'Both of them bend equally' },
                  correct: true,
                  feedback: { vi: 'Áp suất trong nước đứng yên ở cùng độ sâu bằng nhau theo mọi phương.', en: 'Pressure in still water at equal depth is the same in all directions.' }
                },
                {
                  text: { vi: 'Màng thẳng đứng lõm nhiều hơn', en: 'The vertical one bends more' },
                  feedback: { vi: 'Con so độ sâu của tâm hai màng xem. Hướng đặt có làm độ sâu ấy đổi không?', en: 'Compare how deep the two centres are. Does the way a membrane faces change that depth?' }
                },
                {
                  text: { vi: 'Màng nghiêng không lõm', en: 'The tilted one does not bend' },
                  feedback: { vi: 'Nước chạm vào cả hai màng. Con nhớ lại nước ép lên thành bình và đáy thuyền.', en: 'Water touches both membranes. Remember how it presses on side walls and on the bottom of a boat.' }
                }
              ]
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Ấn lên chất lỏng trong bình kín, áp suất truyền nguyên vẹn đi mọi hướng. Pit-tông rộng gấp 4 thì nhận lực gấp 4.', en: 'Push on a liquid in a closed vessel and the pressure passes on unchanged everywhere. Four times the area gets four times the force.' },
                svg: picPascal,
                alt: { vi: 'Máy nén thuỷ lực vẽ tỉ lệ 1:4 với 100 N trên 20 cm² tạo ra 400 N trên 80 cm²', en: 'Hydraulic press scaled 1:4 showing 100 N on 20 cm² producing 400 N on 80 cm²' }
              },
              {
                text: { vi: 'Đổi lại, pit-tông nhỏ phải đi dài hơn. Vì vậy thợ bơm kích thuỷ lực nhiều nhịp, xe mới lên cao một chút.', en: 'In return, the small piston must travel farther. So a mechanic pumps a hydraulic jack many times to raise the car a little.' },
                svg: picTravel,
                alt: { vi: 'Pit-tông nhỏ đi xuống 8 cm, pit-tông có diện tích gấp 4 chỉ đi lên 2 cm', en: 'The small piston goes down 8 cm; the piston with 4 times the area rises only 2 cm' }
              },
              {
                text: { vi: 'Lớp không khí quanh Trái Đất cũng ép theo mọi phương. Nó đỡ được tấm nylon dưới cốc nước úp ngược.', en: 'The air around Earth also presses in all directions. It can hold up the plastic sheet under an upside-down cup of water.' },
                svg: picAtm,
                alt: { vi: 'Cốc nước úp ngược có mũi tên từ dưới lên, giác mút trên kính có mũi tên từ ngoài vào', en: 'An upside-down cup of water with arrows pointing up, and a suction cup on glass with arrows pointing in' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'real',
            text: {
              vi: 'Vòi tai nối tai giữa với họng. Khi con nuốt hay ngáp, vòi tai mở cho khí ra vào, hai bên màng nhĩ lại bị ép như nhau.',
              en: 'The Eustachian tube links the middle ear to the throat. When you swallow or yawn, it opens and lets air through, so both sides of the eardrum are pressed equally again.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Lặn phải có người hướng dẫn. Tai khó chịu thì ngoi lên từ từ, đừng cố thổi mạnh. Nghẹt mũi thì không lặn. Đau tai thì báo người lớn.',
              en: 'Dive only with an instructor. If your ears feel bad, come up slowly and do not blow hard. Never dive with a blocked nose. Tell an adult about ear pain.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8fp-chk2',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Khi hút nước bằng ống hút, vì sao nước lại dâng lên theo ống vào miệng?',
                en: 'When you sip through a drinking straw, why does liquid rise up the straw?'
              },
              explain: {
                vi: 'Hút bớt không khí làm áp suất trong ống nhỏ hơn áp suất khí quyển ép lên mặt thoáng trong cốc, nên khí quyển đẩy nước dâng lên.',
                en: 'Drawing air out lowers pressure inside the straw below outside atmospheric pressure on the cup surface, pushing liquid up.'
              },
              options: [
                {
                  text: { vi: 'Khí quyển bên ngoài đẩy nước lên', en: 'The outside air pushes the water up' },
                  correct: true,
                  feedback: { vi: 'Áp suất khí quyển bên ngoài ép xuống mặt thoáng và đẩy nước lên trong ống.', en: 'Outside atmospheric pressure presses the liquid surface and pushes liquid up the straw.' }
                },
                {
                  text: { vi: 'Ống hút tự kéo nước lên', en: 'The straw itself pulls the water up' },
                  feedback: { vi: 'Cắm ống hút vào cốc mà không hút thì nước có tự lên tới miệng con không?', en: 'If you put a straw in a cup and do not sip, does water climb to your mouth by itself?' }
                },
                {
                  text: { vi: 'Chân không trong ống hút nước lên', en: 'The vacuum in the straw pulls the water up' },
                  feedback: { vi: 'Chỗ trống không có gì để kéo nước. Con tìm xem cái gì đang ép lên mặt nước trong cốc.', en: 'An empty space has nothing to pull with. What is pressing on the water in the cup?' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Ba khung tóm tắt: áp suất chất lỏng, nguyên lí Pascal và áp suất khí quyển', en: 'Three summary panels: liquid pressure, Pascal’s principle, and atmospheric pressure' }
        },
        keyPoints: [
          {
            text: { vi: 'Chất lỏng đứng yên gây áp suất mọi phương, càng sâu càng lớn.', en: 'Still liquids press in all directions, increasing with depth.' },
            svg: picAllDir,
            alt: { vi: 'Mũi tên áp suất chất lỏng theo mọi phương', en: 'All-direction liquid pressure arrows' }
          },
          {
            text: { vi: 'Nguyên lí Pascal: chất lỏng kín truyền áp suất nguyên vẹn mọi hướng.', en: 'Pascal’s principle: an enclosed liquid passes pressure on unchanged in all directions.' },
            svg: picPascal,
            alt: { vi: 'Máy nén thuỷ lực vẽ theo tỉ lệ 1:4', en: 'Pascal hydraulic press scaled 1:4' }
          },
          {
            text: { vi: 'Khí quyển gây áp suất mọi phương lên mọi vật.', en: 'The atmosphere presses in all directions on everything.' },
            svg: picAtm,
            alt: { vi: 'Thí nghiệm áp suất khí quyển và giác mút', en: 'Atmospheric pressure examples' }
          }
        ],
        links: [
          {
            lesson: 'p8-pressure',
            note: {
              vi: 'Áp suất p = F/S từ bài trước giúp tính lực nâng ở máy nén thuỷ lực khi p₁ = p₂.',
              en: 'The formula p = F/S lets you compute hydraulic lift force when p₁ = p₂.'
            }
          },
          {
            lesson: 'p8-density',
            note: {
              vi: 'Khối lượng riêng của chất lỏng quyết định mức độ nặng của cột chất lỏng phía trên.',
              en: 'A liquid’s density determines how heavy the liquid column above a point is.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8fp-p1',
            type: 'numeric',
            kind: 'connect',
            prompt: {
              vi: 'Liên hệ công thức p = F/S: máy nén thuỷ lực có S₁ = 10 cm², S₂ = 50 cm². Tác dụng F₁ = 60 N lên pit-tông nhỏ thì lực nâng F₂ bằng bao nhiêu N?',
              en: 'Connecting p = F/S: a hydraulic press has S₁ = 10 cm² and S₂ = 50 cm². Pushing with F₁ = 60 N gives what output force F₂ (in N)?'
            },
            figure: {
              svg: picConnect,
              alt: { vi: 'Máy nén thuỷ lực tỉ lệ 1:5 với S1 = 10 cm², S2 = 50 cm² và F1 = 60 N', en: 'Hydraulic press drawn to 1:5 scale with S1 = 10 cm², S2 = 50 cm², F1 = 60 N' }
            },
            answer: 300,
            tolerance: 0,
            unit: { vi: 'N', en: 'N' },
            explain: {
              vi: 'Áp suất truyền nguyên vẹn (bỏ qua ma sát và chênh lệch độ cao): p₁ = p₂ ⇒ F₂ = F₁ × (S₂ / S₁) = 60 × (50 / 10) = 300 N.',
              en: 'Equal pressure (ignoring friction and height difference) gives F₂ = F₁ × (S₂ / S₁) = 60 × (50 / 10) = 300 N.'
            },
            wrongFeedback: {
              vi: 'Áp suất ở hai pit-tông bằng nhau: F₁/S₁ = F₂/S₂. Con xem S₂ gấp mấy lần S₁ trước.',
              en: 'The pressure is equal at both pistons: F₁/S₁ = F₂/S₂. First find how many times S₁ goes into S₂.'
            }
          },
          {
            id: 'p8fp-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: { vi: 'Nam nói: “Giác mút dính kính vì chân không bên trong hút. Vậy đặt kính và giác mút vào bình đã rút hết không khí, nó càng dính chặt.” Vì sao Nam sai?', en: 'Nam says: “A suction cup sticks to glass because the vacuum inside pulls. So in a jar with all the air pumped out, it will stick even tighter.” Why is Nam wrong?' },
            explain: { vi: 'Áp suất khí quyển bên ngoài lớn hơn áp suất bên trong nên ép giác mút vào kính. Rút hết không khí bên ngoài thì giác mút rời ra.', en: 'Outside air pressure is greater than the pressure inside, so it presses the cup onto the glass. Pump the outside air away and the cup comes off.' },
            options: [
              {
                text: { vi: 'Trong bình không còn khí quyển để ép giác mút', en: 'No atmosphere is left in the jar to press the cup' },
                correct: true,
                feedback: { vi: 'Giác mút bám được là nhờ không khí bên ngoài ép vào. Hết không khí thì hết lực ép ấy.', en: 'The cup holds because outside air presses on it. With no air, that push is gone.' }
              },
              {
                text: { vi: 'Chân không trong bình hút yếu hơn trong giác mút', en: 'The vacuum in the jar pulls less than the one in the cup' },
                feedback: { vi: 'Khoảng trống nào cũng không kéo được vật. Giác mút phải bị ép từ phía khác.', en: 'No empty space can pull on things. The cup must be pressed from another side.' }
              },
              {
                text: { vi: 'Cao su mất hết độ dính khi không có không khí', en: 'Rubber loses its stickiness when there is no air' },
                feedback: { vi: 'Chạm nhẹ giác mút vào kính mà không ấn thì nó rơi ngay. Vậy có phải nhờ cao su dính không?', en: 'Touch the cup to the glass without pressing and it falls off. So is sticky rubber the reason?' }
              },
              {
                text: { vi: 'Kính rắn nên chân không không hút được', en: 'Glass is a solid, so a vacuum cannot pull on it' },
                feedback: { vi: 'Kính rắn hay không thì chân không cũng không hút. Hãy nghĩ xem cái gì ép giác mút.', en: 'Solid or not, a vacuum does not pull. Think about what presses on the cup.' }
              }
            ]
          },
          {
            id: 'p8fp-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: { vi: 'Bình lọc nước đang mở vòi thì lỗ thông khí trên nắp bị bịt kín. Giả sử không khí cũng không lọt ngược qua vòi. Nước chảy thế nào?', en: 'A water dispenser tap is open when the air vent on the lid gets sealed. Suppose no air can bubble back in through the tap. How does the water flow?' },
            explain: {
              vi: 'Khi một ít nước chảy ra, áp suất khí phía trên mặt nước giảm nhỏ hơn áp suất khí quyển ở đầu vòi, nên nước chảy chậm dần rồi ngừng.',
              en: 'As a little water leaves, air pressure above the water drops below outside air pressure at the tap, so flow slows and stops.'
            },
            options: [
              {
                text: { vi: 'Nước chảy chậm dần rồi ngừng', en: 'It slows down and then stops' },
                correct: true,
                feedback: { vi: 'Không khí không vào được nên áp suất trên mặt nước giảm thấp hơn khí quyển ngoài.', en: 'Without air entering, pressure above the water drops below outside air pressure.' }
              },
              {
                text: { vi: 'Nước phun mạnh hơn trước', en: 'It shoots out faster than before' },
                feedback: { vi: 'Nước ra bớt thì phần khí trong bình có chỗ rộng hơn. Khí ấy ép mạnh lên hay yếu đi?', en: 'As water leaves, the air inside gets more room. Does it press harder or more weakly?' }
              },
              {
                text: { vi: 'Nước vẫn chảy đều như trước', en: 'It keeps flowing just as before' },
                feedback: { vi: 'Lúc trước, khí mới vào qua lỗ để thế chỗ nước. Bây giờ lỗ bị bịt thì khí trong bình thay đổi thế nào?', en: 'Before, new air came in through the vent to replace the water. With the vent sealed, what happens to the air inside?' }
              },
              {
                text: { vi: 'Nước bị hút ngược lên nắp', en: 'It is sucked back up to the lid' },
                feedback: { vi: 'Nước vẫn nặng và vẫn bị kéo xuống. Trong bình cũng còn khí ép lên mặt nước.', en: 'The water is still heavy and pulled down. There is also still air in the container pressing on it.' }
              }
            ]
          },
          {
            id: 'p8fp-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: { vi: 'Hai hồ nước ngọt đứng yên, đều có đập chắn. Hồ A rộng 5 km, sâu 10 m. Hồ B rộng 300 m, sâu 30 m. Áp suất nước ở chân đập nào lớn hơn?', en: 'Two still freshwater lakes each have a dam. Lake A is 5 km wide and 10 m deep. Lake B is 300 m wide and 30 m deep. At the foot of which dam is the water pressure greater?' },
            explain: { vi: 'Trong cùng một chất lỏng đứng yên, áp suất tăng theo độ sâu, không phụ thuộc bề rộng của hồ. Vì vậy chân đập được xây dày hơn đỉnh đập.', en: 'In the same still liquid, pressure grows with depth and does not depend on how wide the lake is. That is why dams are built thicker at the foot than at the top.' },
            options: [
              {
                text: { vi: 'Chân đập hồ B', en: 'The foot of dam B' },
                correct: true,
                feedback: { vi: 'Cùng là nước ngọt đứng yên thì chỉ so độ sâu: 30 m sâu hơn 10 m.', en: 'In the same still water only depth matters: 30 m is deeper than 10 m.' }
              },
              {
                text: { vi: 'Chân đập hồ A', en: 'The foot of dam A' },
                feedback: { vi: 'Hồ A có thể chứa nhiều nước hơn. Nhưng ngay trên chân đập, lớp nước dày bao nhiêu mét?', en: 'Lake A may hold more water. But how many metres of water lie above the foot of the dam?' }
              },
              {
                text: { vi: 'Hai nơi bằng nhau', en: 'The same at both' },
                feedback: { vi: 'Cùng chất lỏng nhưng hai chân đập ở độ sâu khác nhau.', en: 'The liquid is the same, but the two feet are at different depths.' }
              }
            ]
          },
          {
            id: 'p8fp-p5',
            type: 'numeric',
            kind: 'compute',
            prompt: { vi: 'Kích thuỷ lực có pit-tông nhỏ 5 cm², chịu được lực tối đa 100 N (bỏ qua ma sát). Trong năm pit-tông lớn 20, 40, 60, 80, 100 cm², bao nhiêu cái đỡ được vật nặng 1 200 N?', en: 'A hydraulic jack has a 5 cm² small piston that takes at most 100 N (ignore friction). Of five large pistons of 20, 40, 60, 80 and 100 cm², how many can hold up a 1,200 N load?' },
            answer: 3,
            tolerance: 0,
            unit: { vi: 'pit-tông', en: 'pistons' },
            explain: { vi: '100 : 5 = 20 N trên mỗi cm². Cần S₂ ít nhất 1 200 : 20 = 60 cm², nên 60, 80 và 100 cm² dùng được: 3 cái.', en: '100 / 5 = 20 N on each cm². S₂ must be at least 1,200 / 20 = 60 cm², so 60, 80 and 100 cm² work: 3 pistons.' },
            wrongFeedback: { vi: 'Mỗi cm² của pit-tông nhỏ chịu nhiều nhất bao nhiêu niutơn? Áp suất ấy truyền nguyên vẹn sang pit-tông lớn.', en: 'How many newtons at most does each cm² of the small piston take? That pressure is passed on unchanged to the large piston.' }
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng áp suất chất lỏng và áp suất khí quyển để giải thích các thiết bị quen thuộc.',
          en: 'Apply liquid and atmospheric pressure to explain everyday devices.'
        },
        questions: [
          {
            id: 'p8fp-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Bình xịt tưới cây có bơm tay đưa không khí vào bình. Bơm một lúc, buông tay rồi mở van, vì sao nước phun mạnh ra khỏi vòi?',
              en: 'A garden sprayer has a hand pump that pushes air into the bottle. You pump for a while, let go and open the valve. Why does water spray out hard?'
            },
            explain: {
              vi: 'Bơm nén thêm không khí vào bình làm áp suất khí trên mặt nước lớn hơn áp suất khí quyển bên ngoài, đẩy nước lên ống và phun ra vòi.',
              en: 'Pumping compresses air above the water so inside pressure exceeds outside atmospheric pressure, forcing water up the tube.'
            },
            options: [
              {
                text: { vi: 'Khí nén trong bình đẩy nước lên', en: 'Compressed air in the bottle pushes the water up' },
                correct: true,
                feedback: { vi: 'Chênh lệch áp suất khí đẩy nước chạy qua vòi phun.', en: 'The air pressure difference drives water out.' }
              },
              {
                text: { vi: 'Vòi xịt hút nước từ bình lên', en: 'The nozzle sucks the water up out of the bottle' },
                feedback: { vi: 'Vòi chỉ là lỗ cho nước ra. Nếu vòi tự hút được thì cần gì phải bơm trước?', en: 'The nozzle is only an opening. If it could suck, why would you need to pump first?' }
              },
              {
                text: { vi: 'Cần bơm đẩy thẳng vào nước trong bình', en: 'The pump handle pushes directly on the water' },
                feedback: { vi: 'Bơm xong, buông tay ra rồi mở van, nước vẫn phun. Lúc ấy cần bơm có đẩy gì không?', en: 'After pumping, let go and open the valve: water still sprays. Is the handle pushing anything then?' }
              }
            ]
          },
          {
            id: 'p8fp-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Tại sao tàu đệm khí (hovercraft) có thể chạy êm trên cả mặt nước lẫn bãi cát bằng phẳng?',
              en: 'Why can a hovercraft glide smoothly over both water and flat sand?'
            },
            explain: {
              vi: 'Quạt bơm không khí xuống gầm tạo lớp đệm khí có áp suất nhỉnh hơn áp suất khí quyển một chút; vì diện tích gầm tàu rất rộng nên tổng lực nâng đủ lớn để nhấc thân tàu lên, giảm ma sát.',
              en: 'Fans pump air underneath to form an air cushion slightly above atmospheric pressure; spread over the wide hull, it creates enough lift to raise the craft and cut friction.'
            },
            options: [
              {
                text: { vi: 'Đệm khí nâng tàu lên, giảm ma sát', en: 'An air cushion lifts it and cuts friction' },
                correct: true,
                feedback: { vi: 'Áp suất dưới gầm chỉ cần nhỉnh hơn khí quyển một chút nhưng trải trên gầm rộng nên đủ nâng tàu.', en: 'Even a modest pressure excess spread over a wide hull produces enough lift.' }
              },
              {
                text: { vi: 'Đáy tàu rất trơn nên hầu như không ma sát', en: 'Its smooth bottom leaves hardly any friction' },
                feedback: { vi: 'Đáy trơn đặt trên cát vẫn cọ vào cát. Con thử nghĩ cách để đáy tàu không chạm cát.', en: 'A smooth bottom lying on sand still rubs on it. How could the bottom avoid touching the sand?' }
              },
              {
                text: { vi: 'Cánh quạt phía sau nâng thân tàu lên', en: 'The rear propeller lifts the hull' },
                feedback: { vi: 'Cánh quạt phía sau thổi khí ra sau nên đẩy tàu đi tới, không đẩy lên.', en: 'The rear propeller blows air backward, so it pushes the craft forward, not up.' }
              }
            ]
          },
          {
            id: 'p8fp-a3',
            type: 'open',
            kind: 'explain',
            prompt: {
              vi: 'Khi đi cáp treo lên đỉnh núi cao, con bị ù tai. Hãy giải thích nguyên nhân và nêu một cách đơn giản giúp hết ù tai.',
              en: 'Your ears pop while riding a cable car up a tall mountain. Explain why and name one simple way to relieve it.'
            },
            explain: {
              vi: 'Lên cao nhanh làm áp suất không khí ngoài giảm nhanh hơn trong tai giữa, đẩy màng nhĩ phồng ra; nuốt nước bọt hoặc ngáp giúp mở vòi tai để cân bằng áp suất.',
              en: 'Rising quickly drops outside air pressure below middle-ear pressure, bulging the eardrum; swallowing or yawning opens the Eustachian tube.'
            },
            model: {
              vi: 'Khi lên núi cao nhanh, áp suất khí quyển bên ngoài giảm xuống nhỏ hơn áp suất khí trong tai giữa vì vòi tai chưa kịp cân bằng. Màng nhĩ bị đẩy ra ngoài gây ù tai. Nuốt nước bọt hoặc ngáp thì vòi tai mở, áp suất hai bên cân bằng lại.',
              en: 'Going up quickly lowers outside air pressure below middle-ear pressure before the Eustachian tube adjusts, pushing the eardrum outward. Swallowing or yawning opens the tube so pressure equalizes.'
            },
            points: [
              { vi: 'Lên cao làm áp suất khí quyển bên ngoài giảm nhanh.', en: 'Higher altitude lowers outside atmospheric pressure rapidly.' },
              { vi: 'Vòi tai chưa kịp cân bằng nên màng nhĩ bị chênh lệch áp suất đẩy.', en: 'Unbalanced pressure across the eardrum causes ear popping.' },
              { vi: 'Nuốt nước bọt hoặc ngáp để mở vòi tai cân bằng áp suất.', en: 'Swallow or yawn to open the Eustachian tube and equalize.' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8fp-r1',
            front: { vi: 'Phương tác dụng của áp suất chất lỏng?', en: 'In which direction does liquid pressure act?' },
            back: { vi: 'Chất lỏng đứng yên gây áp suất theo mọi phương lên đáy bình, thành bình và các vật ở trong lòng nó.', en: 'A still liquid exerts pressure in all directions on the base, walls, and submerged objects.' }
          },
          {
            id: 'p8fp-r2',
            front: { vi: 'Áp suất chất lỏng phụ thuộc độ sâu thế nào?', en: 'How does liquid pressure depend on depth?' },
            back: { vi: 'Trong cùng chất lỏng đứng yên, vật càng ở sâu thì chịu áp suất chất lỏng càng lớn.', en: 'In the same still liquid, the deeper an object is, the greater the liquid pressure.' }
          },
          {
            id: 'p8fp-r3',
            front: { vi: 'Phát biểu nguyên lí Pascal?', en: 'State Pascal’s principle.' },
            back: { vi: 'Áp suất tác dụng vào chất lỏng được chất lỏng truyền đi nguyên vẹn theo mọi hướng.', en: 'Pressure applied to a liquid is transmitted undiminished in all directions.' }
          },
          {
            id: 'p8fp-r4',
            front: { vi: 'Công thức lực ở máy nén thuỷ lực?', en: 'Hydraulic press force relation?' },
            back: { vi: 'p₁ = p₂ ⇒ F₁/S₁ = F₂/S₂ ⇒ F₂ = F₁ × (S₂/S₁).', en: 'p₁ = p₂ ⇒ F₁/S₁ = F₂/S₂ ⇒ F₂ = F₁ × (S₂/S₁).' }
          },
          {
            id: 'p8fp-r5',
            front: { vi: 'Vì sao cốc đầy nước đậy tấm nylon úp ngược không đổ?', en: 'Why doesn’t an inverted full cup with a flat cover spill?' },
            back: { vi: 'Áp suất khí quyển tác dụng từ dưới lên đẩy giữ tấm nylon lại.', en: 'Upward atmospheric pressure holds the cover in place.' }
          },
          {
            id: 'p8fp-r6',
            front: { vi: 'Vai trò của vòi tai đối với màng nhĩ?', en: 'What does the Eustachian tube do for the eardrum?' },
            back: { vi: 'Cân bằng áp suất không khí hai bên màng nhĩ; nuốt hoặc ngáp giúp mở vòi tai.', en: 'Equalizes air pressure across the eardrum; swallowing or yawning opens it.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
