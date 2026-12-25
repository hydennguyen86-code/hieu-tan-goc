/* Lesson: c9-nonmetals — Phi kim, so với kim loại (Khoa học tự nhiên 9, phần Hoá học).
 * Sources, read 2026-12-25:
 * - RSC Periodic Table, periodic-table.rsc.org/element/N/name: sulfur (m.p. 115.21 °C; most of it goes into sulfuric acid; vulcanisation, fungicide; SO₂ is toxic),
 *   copper (1084.6 °C), iron (1538 °C), iodine (113.7 °C, black shiny solid), bromine (liquid), chlorine (yellow-green poisonous gas, disinfects water, PVC),
 *   carbon (graphite: pencils, motor brushes; diamond: drilling, electrical insulator; activated charcoal: purification).
 * - CDC, About Water Disinfection with Chlorine and Chloramine: up to 4 mg/L is considered safe in drinking water. https://www.cdc.gov/drinking-water/about/about-water-disinfection-with-chlorine-and-chloramine.html
 * - CDC, Chlorine chemical fact sheet: toxic gas; do not mix household cleaners. https://www.cdc.gov/chemical-emergencies/chemical-fact-sheets/chlorine.html
 * - New Jersey Department of Health, Hazard Alert – Mixing Cleaners: bleach with vinegar, lemon juice or toilet bowl cleaners gives off toxic gas. https://www.nj.gov/health/workplacehealthandsafety/occupational-health-surveillance/Hazard_Alert-Mixing-Cleaners.pdf
 * - ATSDR, Medical Management Guidelines for Sulfur Dioxide: severe irritant of the airways. https://wwwn.cdc.gov/TSP/MMG/MMGDetails.aspx?mmgid=249&toxid=46
 * - University of Nebraska–Lincoln Extension G1489, Activated Carbon Filtration: adsorption on the pore surface; does not remove bacteria or viruses; filters fill up. https://extensionpubs.unl.edu/publication/g1489/na/html/view
 * - Wikipedia: Gallium (metal, m.p. 29.76 °C, melts in the hand), Mercury (liquid metal), Ebonite (hard rubber, 25% sulfur or more, once used for battery cases), Graphite (layers slide). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, T = S.t, card = S.card;
  var INK = '#0f172a', BLUE = '#1e3a8a', AMBER = '#92400e', GREEN = '#166534', GREY = '#334155';
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lab(x, y, vi, en, fill, anchor) { return T(x, y, vi, en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function dot(x, y, cls, color, r) { return '<circle class="' + cls + '" cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + (r || 5) + '" fill="' + color + '"/>'; }
  function line(d, color, w) { return '<path d="' + d + '" fill="none" stroke="' + (color || GREY) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }

  /* outer electrons: one on each side first, the side facing the other atom first, then pairs */
  function electrons(x, y, r, n, face) {
    var second = [180, 90, 270, 0], s = '';
    [0, 180, 90, 270].forEach(function (side, i) {
      if (i >= n) return;
      (second.indexOf(side) < n - 4 ? [-13, 13] : [0]).forEach(function (d) { var a = (face + side + d) * Math.PI / 180; s += dot(x + r * Math.cos(a), y + r * Math.sin(a), 'e', '#1d4ed8'); });
    });
    return s;
  }
  function atom(x, y, el, n, face, metal) {
    return '<circle cx="' + x + '" cy="' + y + '" r="44" fill="#ffffff" stroke="' + (metal ? '#1d4ed8' : '#b45309') + '" stroke-width="3"/>' + electrons(x, y, 44, n, face) + same(x, y + 8, el);
  }
  function lamp(x, y, on) {
    var s = '<circle cx="' + x + '" cy="' + y + '" r="22" fill="' + (on ? '#fde047' : '#e2e8f0') + '" stroke="#334155" stroke-width="3"/>' + line('M' + (x - 9) + ',' + (y + 6) + ' l5,-13 l4,13 l4,-13 l5,13', GREY, 2.5);
    for (var i = 0; on && i < 8; i++) { var a = i * Math.PI / 4; s += line('M' + r1(x + 29 * Math.cos(a)) + ',' + r1(y + 29 * Math.sin(a)) + ' L' + r1(x + 40 * Math.cos(a)) + ',' + r1(y + 40 * Math.sin(a)), '#ca8a04', 3.5); }
    return s;
  }

  /* hook: battery, lamp (not lit yet) and a pencil sharpened at both ends, its lead closing the circuit */
  var picHook = card(line('M60,98 V60 H174 M226,60 H340 V178 H318 M82,178 H60 V138') + line('M36,102 H84 M48,134 H72 M60,102 V98 M60,134 V138', GREY, 5) + line('M96,94 h12 M102,88 v12', '#b91c1c', 3) +
    '<circle cx="200" cy="60" r="26" fill="#ffffff" stroke="#334155" stroke-width="3"/>' + same(200, 68, '?') +
    '<rect x="124" y="164" width="152" height="28" fill="#fbbf24" stroke="#92400e" stroke-width="3"/><polygon points="124,164 124,192 90,178" fill="#fde68a" stroke="#92400e" stroke-width="3"/><polygon points="276,164 276,192 310,178" fill="#fde68a" stroke="#92400e" stroke-width="3"/>' +
    '<polygon points="98,175 98,181 82,178" fill="#0f172a" stroke="#0f172a" stroke-width="5"/><polygon points="302,175 302,181 318,178" fill="#0f172a" stroke="#0f172a" stroke-width="5"/>', 220);

  var picForms = card(
    '<rect x="28" y="66" width="62" height="24" fill="#fbbf24" stroke="#92400e" stroke-width="3"/><polygon points="90,66 90,90 116,78" fill="#fde68a" stroke="#92400e" stroke-width="3"/><polygon points="108,75 108,81 118,78" fill="#0f172a" stroke="#0f172a" stroke-width="4"/>' + line('M40,112 q14,-12 28,0 q14,12 28,0', '#475569', 4) +
    '<polygon points="152,68 176,44 224,44 248,68 200,122" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>' + line('M152,68 H248 M184,68 L200,122 L216,68 L200,44 Z', '#0369a1', 2) +
    '<polygon points="288,118 296,86 326,82 336,100 330,120" fill="#334155" stroke="#0f172a" stroke-width="3"/><polygon points="318,84 326,56 356,58 372,88 344,98" fill="#475569" stroke="#0f172a" stroke-width="3"/><polygon points="338,120 346,98 374,92 380,118" fill="#334155" stroke="#0f172a" stroke-width="3"/>' +
    lab(70, 160, 'Than chì', 'Graphite') + lab(200, 160, 'Kim cương', 'Diamond') + lab(330, 160, 'Than gỗ', 'Charcoal'), 200);

  /* one grain of activated carbon: dye molecules (diamonds in the water, dots on the wall) sit on the walls of its pores */
  var PORES = [[92, 76, 22], [150, 62, 17], [146, 118, 24], [84, 134, 18], [196, 96, 18], [196, 148, 17]];
  var picAdsorb = card('<rect x="14" y="14" width="372" height="172" rx="14" fill="#e0f2fe"/><polygon points="50,72 84,34 164,28 222,56 234,120 214,174 128,178 62,164 42,120" fill="#334155" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>' +
    PORES.map(function (p) { return '<circle class="pore" cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#e0f2fe"/>' + [20, 110, 200, 290].map(function (d) { var a = (d + p[0]) * Math.PI / 180; return dot(p[0] + (p[2] - 5) * Math.cos(a), p[1] + (p[2] - 5) * Math.sin(a), 'stuck', '#be185d'); }).join(''); }).join('') +
    [[270, 48], [318, 40], [356, 66], [290, 142], [344, 150]].map(function (p) { return dot(p[0], p[1], 'free', '#be185d'); }).join('') + S.arrow(306, 102, 250, 102, '#be185d', 4) +
    lab(128, 214, 'Hạt than', 'Carbon grain') + lab(306, 214, 'Chất màu', 'Dye', '#9d174d'), 250);

  function chainLine(y) { var d = 'M20,' + y; for (var x = 40; x <= 380; x += 20) d += ' L' + x + ',' + (y + ((x / 20) % 2 ? 0 : 14)); return line(d, '#0f766e', 5); }
  var picSulfur = card(chainLine(36) + chainLine(172) + [80, 200, 320].map(function (x) {
    return line('M' + x + ',50 V61 M' + x + ',101 V109 M' + x + ',149 V186', '#a16207', 5) + [81, 129].map(function (y) { return '<circle class="s" cx="' + x + '" cy="' + y + '" r="20" fill="#fde047" stroke="#a16207" stroke-width="3"/>' + same(x, y + 8, 'S'); }).join('');
  }).join('') + lab(200, 222, 'Cầu nối lưu huỳnh', 'Sulfur bridges'), 256);

  var picChlorine = card(
    '<path d="M22,62 H110 Q134,62 134,86 V100 H106 V90 H22 Z" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>' + line('M66,62 V42 M44,40 H88', '#475569', 6) + '<path d="M120,112 C112,126 108,132 108,139 A12,12 0 0 0 132,139 C132,132 128,126 120,112 Z" fill="#7dd3fc" stroke="#0369a1" stroke-width="3"/>' +
    '<path d="M262,150 V84 Q262,70 276,68 V46 H314 V68 Q328,70 328,84 V150 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/><rect x="272" y="28" width="46" height="18" rx="4" fill="#1d4ed8"/>' + line('M278,98 H312 M278,114 H312 M278,130 H300', '#1d4ed8', 4) +
    lab(104, 184, 'Nước máy', 'Tap water') + lab(296, 184, 'Nước Javel', 'Bleach'), 218);

  /* melting points, 0.125 px for 1 °C */
  var MELT = [['Fe', 1538, '#1d4ed8', '1 538 °C'], ['Cu', 1085, '#1d4ed8', '1 085 °C'], ['S', 115, '#d97706', '115 °C'], ['I₂', 114, '#d97706', '114 °C']];
  var picMelt = card(MELT.map(function (m, i) { var y = 22 + i * 40; return same(38, y + 21, m[0]) + '<rect class="melt" x="68" y="' + y + '" width="' + r1(m[1] * 0.125) + '" height="28" fill="' + m[2] + '"/>' + same(68 + r1(m[1] * 0.125) + 10, y + 21, m[3], INK, 'start'); }).join('') +
    lab(200, 206, 'Nhiệt độ nóng chảy', 'Melting point'), 240);

  function jar(x, inside) { return inside + '<path d="M' + (x - 44) + ',34 V126 Q' + (x - 44) + ',140 ' + (x - 30) + ',140 H' + (x + 30) + ' Q' + (x + 44) + ',140 ' + (x + 44) + ',126 V34" fill="none" stroke="#475569" stroke-width="4"/>'; }
  var picStates = card(
    jar(74, '<rect x="32" y="36" width="84" height="100" fill="#ecfccb"/>' + [[50, 54], [92, 62], [66, 86], [100, 104], [48, 118]].map(function (p) { return dot(p[0], p[1], 'gas', '#65a30d', 6); }).join('')) +
    jar(200, '<rect x="158" y="92" width="84" height="45" fill="#b45309"/>') +
    jar(326, '<polygon points="288,136 300,104 322,98 342,106 364,136" fill="#fde047" stroke="#a16207" stroke-width="3"/>') +
    lab(74, 172, 'Khí Cl₂', 'Cl₂ gas') + lab(200, 172, 'Br₂ lỏng', 'Br₂ liquid') + lab(326, 172, 'S rắn', 'S solid'), 206);

  var picIons = card(atom(90, 70, 'Na', 1, 0, true) + atom(310, 70, 'Cl', 7, 180, false) + S.arrow(152, 70, 246, 70, '#1d4ed8') + line('M90,126 V150 M310,126 V150', '#64748b', 4) + line('M82,142 L90,151 L98,142 M302,142 L310,151 L318,142', '#64748b', 4) + same(90, 182, 'Na⁺', BLUE) + same(310, 182, 'Cl⁻', AMBER) + same(200, 52, '1e'), 204);

  function flame(x, c1, c2) { return '<path d="M' + x + ',44 C' + (x + 34) + ',78 ' + (x + 30) + ',112 ' + x + ',114 C' + (x - 30) + ',112 ' + (x - 34) + ',78 ' + x + ',44 Z" fill="' + c1 + '"/><path d="M' + x + ',74 C' + (x + 16) + ',92 ' + (x + 14) + ',110 ' + x + ',112 C' + (x - 14) + ',110 ' + (x - 16) + ',92 ' + x + ',74 Z" fill="' + c2 + '"/>'; }
  function burn(x, inner) { return '<rect x="' + (x - 64) + '" y="24" width="128" height="112" rx="14" fill="#1e293b" stroke="#64748b" stroke-width="4"/>' + inner; }
  var picOxides = card(burn(104, flame(104, '#fef9c3', '#ffffff') + line('M60,52 l12,9 M148,52 l-12,9 M54,86 h14 M154,86 h-14', '#fef9c3', 4)) + burn(296, flame(296, '#3b82f6', '#bfdbfe')) +
    same(104, 168, 'MgO') + same(296, 168, 'SO₂') + lab(104, 198, 'Oxide base', 'Basic oxide', BLUE) + lab(296, 198, 'Oxide acid', 'Acidic oxide', AMBER), 232);

  var picSummary = card('<rect x="12" y="12" width="182" height="236" rx="14" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/><rect x="206" y="12" width="182" height="236" rx="14" fill="#fffbeb" stroke="#b45309" stroke-width="3"/>' +
    lab(103, 42, 'Kim loại', 'Metal', BLUE) + lab(297, 42, 'Phi kim', 'Non-metal', AMBER) + lamp(103, 114, true) + lamp(297, 114, false) +
    same(103, 192, 'Na⁺', BLUE) + same(297, 192, 'Cl⁻', AMBER) + same(103, 230, 'MgO', BLUE) + same(297, 230, 'SO₂', AMBER), 260);

  var picMgCl = card(atom(100, 80, 'Mg', 2, 0, true) + atom(300, 80, 'Cl', 7, 180, false) + same(200, 88, '?'), 160);

  KL.registerLesson({
    id: 'c9-nonmetals',
    version: 2,
    minutes: 25,
    summary: q(
      'Vì sao than hoạt tính lọc được mùi, lưu huỳnh làm lốp xe bền hơn, và phi kim khác kim loại ở điểm nào?',
      'Why does activated carbon filter out smells, why does sulfur make tyres last, and how do non-metals differ from metals?'
    ),
    terms: [
      { vi: 'phi kim', en: 'non-metal' },
      { vi: 'tính hấp phụ', en: 'adsorption' },
      { vi: 'than hoạt tính', en: 'activated carbon' },
      { vi: 'ion dương / ion âm', en: 'cation / anion' },
      { vi: 'oxide acid / oxide base', en: 'acidic / basic oxide' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'vninfographic', verified: '2026-12-17', title: { vi: 'Phi kim và kim loại', en: 'Non-metals and metals' }, url: 'https://www.youtube.com/watch?v=tGmWACy1zw0' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'So sánh tính chất', en: 'Comparing properties' }, url: 'https://www.youtube.com/watch?v=gE4NM5EODII' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Ứng dụng phi kim', en: 'Uses of non-metals' }, url: 'https://www.youtube.com/watch?v=72zMq5ogOXU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('So sánh kim loại và phi kim (tiếng Anh)', 'Metals vs non-metals properties (English)'), url: search('metals vs nonmetals physical chemical properties oxides') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cơ chế hấp phụ của than hoạt tính (tiếng Anh)', 'How activated carbon adsorption works (English)'), url: search('how activated carbon filters water adsorption chemistry') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Con vót nhọn hai đầu một cây bút chì rồi nối nó vào mạch pin 3 V có đèn LED nhỏ. Ruột bút chì là than chì trộn đất sét. Than chì là một dạng của carbon, mà carbon là phi kim. Chỉ làm với pin nhỏ, không bao giờ với ổ điện.',
          'You sharpen a pencil at both ends and connect it into a 3 V battery circuit with a small LED. The lead is graphite mixed with clay. Graphite is a form of carbon, and carbon is a non-metal. Use small batteries only, never a mains socket.'
        ),
        figure: { svg: picHook, alt: q('Mạch điện gồm pin, đèn và cây bút chì vót hai đầu; đèn chưa biết sáng hay tắt.', 'A circuit with a battery, a lamp and a pencil sharpened at both ends; we do not know yet if the lamp lights.') },
        prompt: q('So với khi nối bằng dây đồng, đèn sẽ thế nào?', 'Compared with using a copper wire, what will the lamp do?'),
        options: [
          { text: q('Đèn sáng, nhưng yếu hơn', 'It lights, but less brightly') },
          { text: q('Đèn không sáng chút nào', 'It does not light at all') },
          { text: q('Đèn sáng y như dây đồng', 'It lights just as brightly') }
        ],
        answer: 0,
        reveal: q(
          'Than chì dẫn điện được nên đèn sáng, nhưng ruột bút chì cản dòng điện nhiều hơn dây đồng. Nhiều phi kim khác thì không dẫn điện. Vậy phi kim khác kim loại ở nhiều điểm, nhưng điểm nào cũng có vài ngoại lệ.',
          'Graphite conducts, so the lamp lights, but the pencil lead resists the current more than copper. Many other non-metals do not conduct. So non-metals differ from metals in many ways, but each rule has a few exceptions.'
        )
      },
      explore: {
        intro: q(
          'Có hai trò. **Đèn có sáng không?** lắp từng mẫu vào mạch điện. **Electron đi đâu?** cho hai nguyên tử gặp nhau. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'There are two games. **Does the lamp light?** puts samples in a circuit. **Where do electrons go?** lets two atoms meet. Pick a case, guess, then see the result. Only the first guess of each case counts.'
        ),
        widget: 'c9-nonmetals/element-sorter',
        tasks: [
          { id: 'c9nm-t1', auto: true, text: q('Đèn có sáng không? Đoán đúng ngay lần đầu 5 mẫu, trong đó có cả kim loại và phi kim.', 'Does the lamp light? Guess 5 samples right the first time, with both metals and non-metals among them.') },
          { id: 'c9nm-t2', auto: true, text: q('Electron đi đâu? Đoán đúng ngay lần đầu 4 cặp nguyên tử.', 'Where do electrons go? Guess 4 pairs of atoms right the first time.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Phi kim dùng làm gì?', 'What are non-metals used for?'),
            items: [
              { svg: picForms, alt: q('Bút chì có ruột than chì, viên kim cương và mấy cục than gỗ.', 'A pencil with a graphite lead, a diamond and some lumps of charcoal.'),
                text: q('Than chì và kim cương chỉ gồm nguyên tử carbon, một phi kim. Than gỗ cũng gần như toàn carbon.', 'Graphite and diamond are made only of carbon, a non-metal. Charcoal is mostly carbon too.') },
              { svg: picAdsorb, alt: q('Hạt than hoạt tính có nhiều lỗ; phân tử chất màu bám trên thành các lỗ.', 'A grain of activated carbon with many pores; dye molecules stick to the pore walls.'),
                text: q('Than hoạt tính đầy lỗ nhỏ. Chất màu, chất mùi bám lên thành lỗ. Đó là tính hấp phụ.', 'Activated carbon is full of tiny pores. Dyes and smells stick to the pore walls. This is adsorption.') },
              { svg: picSulfur, alt: q('Hai mạch cao su nối với nhau bằng những cầu nguyên tử lưu huỳnh.', 'Two rubber chains joined by bridges of sulfur atoms.'),
                text: q('Phần lớn lưu huỳnh dùng làm sulfuric acid. Trong lốp xe, lưu huỳnh nối các mạch cao su lại: lưu hoá.', 'Most sulfur is made into sulfuric acid. In tyres it links the rubber chains: vulcanisation.') },
              { svg: picChlorine, alt: q('Vòi nước máy đang nhỏ giọt và một chai nước Javel.', 'A dripping water tap and a bottle of bleach.'),
                text: q('Chlorine dùng để khử trùng nước, làm nước Javel, tẩy trắng giấy vải và sản xuất nhựa.', 'Chlorine is used to disinfect water, make bleach, whiten paper and cloth, and produce plastics.') }
            ]
          },
          {
            type: 'chain',
            title: q('Phi kim khác kim loại ở đâu?', 'How do non-metals differ from metals?'),
            items: [
              { svg: picMelt, alt: q('Bốn thanh ngang: sắt 1 538 °C, đồng 1 085 °C, lưu huỳnh 115 °C, iodine 114 °C.', 'Four bars: iron 1 538 °C, copper 1 085 °C, sulfur 115 °C, iodine 114 °C.'),
                text: q('Phần lớn phi kim nóng chảy, sôi ở nhiệt độ thấp hơn và có khối lượng riêng nhỏ hơn kim loại.', 'Most non-metals melt and boil at lower temperatures and are less dense than metals.') },
              { svg: picStates, alt: q('Ba lọ: khí chlorine vàng lục, bromine lỏng nâu đỏ, lưu huỳnh rắn màu vàng.', 'Three jars: yellow-green chlorine gas, red-brown liquid bromine, solid yellow sulfur.'),
                text: q('Vì thế ở nhiệt độ phòng, phi kim có cả khí, lỏng, rắn. Kim loại hầu hết là chất rắn.', 'So at room temperature non-metals can be gases, liquids or solids. Most metals are solids.') },
              { svg: picIons, alt: q('Nguyên tử Na có 1 electron ngoài cùng chuyển sang nguyên tử Cl có 7, tạo ion Na⁺ và Cl⁻.', 'A Na atom with 1 outer electron passes it to a Cl atom with 7, giving Na⁺ and Cl⁻ ions.'),
                text: q('Kim loại có ít electron ngoài cùng nên dễ nhường, thành ion dương. Phi kim dễ nhận thêm, thành ion âm.', 'Metals have few outer electrons and give them away, forming positive ions. Non-metals take electrons, forming negative ions.') },
              { svg: picOxides, alt: q('Magnesium cháy sáng trắng tạo MgO; lưu huỳnh cháy lửa xanh tạo SO₂.', 'Magnesium burns with a white light to give MgO; sulfur burns with a blue flame to give SO₂.'),
                text: q('Với oxygen, kim loại thường tạo oxide base (2Mg + O₂ → 2MgO), phi kim thường tạo oxide acid (S + O₂ → SO₂).', 'With oxygen, metals usually form basic oxides (2Mg + O₂ → 2MgO) and non-metals usually form acidic oxides (S + O₂ → SO₂).') }
            ]
          },
          { type: 'callout', kind: 'myth',
            text: q('Phi kim nào cũng cách điện? Không. Than chì dẫn điện, dù kém kim loại. Silicon tinh khiết là chất bán dẫn, dùng làm chip.', 'Are all non-metals insulators? No. Graphite conducts, though less well than metals. Pure silicon is a semiconductor, used in chips.') },
          { type: 'callout', kind: 'myth',
            text: q('Trong SO₂ có ion âm không? Không. S và O đều là phi kim nên góp chung electron. Phi kim chỉ thành ion âm khi nhận electron.', 'Are there negative ions in SO₂? No. S and O are both non-metals, so they share electrons. A non-metal becomes a negative ion only when it takes electrons.') },
          { type: 'callout', kind: 'warning',
            text: q('Khí chlorine và SO₂ đều độc. Không trộn nước Javel với chất tẩy bồn cầu hay bất cứ acid nào. Không đốt lưu huỳnh hay hoá chất ở nhà.', 'Chlorine gas and SO₂ are both toxic. Never mix bleach with toilet cleaner or any acid. Never burn sulfur or other chemicals at home.') },
          {
            type: 'check',
            question: {
              id: 'c9nm-c1', type: 'mcq',
              prompt: q('Bỏ 10 g than chì nguyên cục vào cốc nước màu A, 10 g than hoạt tính vào cốc B giống hệt. Cốc nào nhạt màu nhanh hơn, vì sao?', 'Put a 10 g lump of graphite in a cup of coloured water A, and 10 g of activated carbon in an identical cup B. Which fades faster, and why?'),
              options: [
                { text: q('Cốc B, vì ở đó chất màu có nhiều chỗ bám hơn', 'Cup B, because the dye has more places to stick'), correct: true, feedback: q('Đúng. Cùng khối lượng nhưng bề mặt rộng hẹp rất khác nhau.', 'Right. The mass is the same, but the surfaces are very different.') },
                { text: q('Cốc A, vì cục than đặc chứa được nhiều màu hơn', 'Cup A, because a solid lump can hold more dye'), feedback: q('Con xem lại hình hạt than: chất màu nằm ở đâu, trong ruột phần than đặc hay chỗ khác?', 'Look at the picture of the grain again: is the dye inside the solid part, or somewhere else?') },
                { text: q('Hai cốc như nhau, vì đều là 10 g carbon', 'Both the same, because each has 10 g of carbon'), feedback: q('Một tờ giấy vo tròn và tờ giấy mở phẳng nặng như nhau. Rắc bột lên, tờ nào dính nhiều hơn?', 'A sheet of paper weighs the same crumpled or flat. If you sprinkle powder on it, which holds more?') },
                { text: q('Cốc B, vì than tan vào nước rồi phá huỷ chất màu', 'Cup B, because the carbon dissolves and destroys the dye'), feedback: q('Than không tan trong nước. Lọc đi thì than vẫn còn nguyên trên giấy lọc.', 'Carbon does not dissolve in water. Filter it and the carbon is still there on the paper.') }
              ],
              explain: q('Hấp phụ là bám trên bề mặt. Than hoạt tính có vô số lỗ nhỏ nên bề mặt rộng hơn cục than chì đặc rất nhiều, dù khối lượng bằng nhau.', 'Adsorption happens on a surface. Activated carbon has countless pores, so its surface is far larger than that of a solid graphite lump of the same mass.')
            }
          }
        ]
      },
      summary: {
        figure: { svg: picSummary, alt: q('Hai cột: kim loại có đèn sáng, Na⁺, MgO; phi kim có đèn tắt, Cl⁻, SO₂.', 'Two columns: metal with a lit lamp, Na⁺, MgO; non-metal with an unlit lamp, Cl⁻, SO₂.'),
          caption: q('Từ trên xuống: tính dẫn điện thường gặp, loại ion, oxide.', 'From top to bottom: usual conductivity, type of ion, oxide.') },
        keyPoints: [
          { svg: picAdsorb, alt: q('Chất màu bám trên thành lỗ của hạt than', 'Dye stuck to the pore walls of a carbon grain'), text: q('Than hoạt tính giữ màu, mùi trên bề mặt: tính hấp phụ.', 'Activated carbon holds dyes and smells on its surface: adsorption.') },
          { svg: picSulfur, alt: q('Cầu nối lưu huỳnh giữa hai mạch cao su', 'Sulfur bridges between two rubber chains'), text: q('Lưu huỳnh làm sulfuric acid, lưu hoá cao su. Chlorine khử trùng nước.', 'Sulfur: sulfuric acid, vulcanised rubber. Chlorine: disinfecting water.') },
          { svg: picMelt, alt: q('Sắt, đồng nóng chảy cao hơn lưu huỳnh, iodine nhiều', 'Iron and copper melt far higher than sulfur and iodine'), text: q('Phi kim thường không dẫn điện, nóng chảy thấp, khối lượng riêng nhỏ.', 'Non-metals usually do not conduct, melt low and have low density.') },
          { svg: picIons, alt: q('Na nhường 1 electron cho Cl', 'Na gives 1 electron to Cl'), text: q('Kim loại nhường electron cho phi kim: ion dương và ion âm.', 'Metals give electrons to non-metals: positive and negative ions.') },
          { svg: picOxides, alt: q('Mg cháy tạo MgO, S cháy tạo SO₂', 'Mg burns to MgO, S burns to SO₂'), text: q('Kim loại thường tạo oxide base, phi kim thường tạo oxide acid.', 'Metals usually form basic oxides, non-metals usually form acidic oxides.') }
        ],
        links: [
          { lesson: 'c9-metals', note: q('Kim loại dẫn điện tốt, dễ nhường electron. Con so từng tính chất với phi kim ở bài này.', 'Metals conduct well and give electrons easily. Compare each property with the non-metals here.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c9nm-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Gallium nóng chảy ở khoảng 30 °C, để trong lòng bàn tay là chảy, và dẫn điện tốt. Minh nói: “Nóng chảy thấp như vậy thì gallium là phi kim.” Minh sai ở đâu?', 'Gallium melts at about 30 °C, so it melts in your palm, and it conducts electricity well. Minh says: “It melts so low that it must be a non-metal.” Where is the mistake?'),
            options: [
              { text: q('Chỉ nhìn nhiệt độ nóng chảy, bỏ qua tính dẫn điện', 'He looks only at the melting point, not at conductivity'), correct: true, feedback: q('Đúng. Phải xem nhiều tính chất cùng lúc.', 'Right. Look at several properties together.') },
              { text: q('Nhớ ngược, phi kim phải nóng chảy cao hơn kim loại', 'He has it backwards: non-metals should melt higher'), feedback: q('Con xem lại hình bốn thanh nhiệt độ: hai thanh ngắn là của chất nào?', 'Look at the four bars again: which substances have the short ones?') },
              { text: q('Tin số đo sai, vì nóng chảy thấp thì không dẫn điện tốt', 'He trusts a wrong reading: low-melting things cannot conduct well'), feedback: q('Con nhớ lại thuỷ ngân trong trò đèn sáng: thể lỏng ở nhiệt độ phòng, còn đèn thì sao?', 'Remember mercury in the lamp game: it is a liquid at room temperature, and what did the lamp do?') },
              { text: q('Quên rằng chất nóng chảy trong tay phải là chất bán dẫn', 'He forgets that anything melting in the hand is a semiconductor'), feedback: q('Bơ cũng chảy trong tay. Nhiệt độ nóng chảy có cho biết chất đó dẫn điện ra sao không?', 'Butter melts in the hand too. Does a melting point tell you how something conducts?') }
            ],
            explain: q('Kim loại **thường** nóng chảy cao, nhưng có ngoại lệ. Gallium dẫn điện tốt và là kim loại. Một tính chất thôi thì chưa đủ để kết luận.', 'Metals **usually** melt at high temperatures, but there are exceptions. Gallium conducts well and is a metal. One property alone is not enough to decide.')
          },
          {
            id: 'c9nm-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Trong phòng thí nghiệm, cô giáo cho calcium oxide CaO vào cốc nước A, phosphorus pentoxide P₂O₅ vào cốc nước B. Nhúng quỳ tím vào từng cốc thì giấy có màu gì?', 'In the school lab, the teacher adds calcium oxide CaO to water in cup A and phosphorus pentoxide P₂O₅ to water in cup B. What colour does litmus paper turn in each cup?'),
            options: [
              { text: q('Cốc A xanh, cốc B đỏ', 'Cup A blue, cup B red'), correct: true, feedback: q('Đúng. Con đã xét nguyên tố đi cùng oxygen.', 'Right. You looked at the element that joins with oxygen.') },
              { text: q('Cốc A đỏ, cốc B xanh', 'Cup A red, cup B blue'), feedback: q('Con xem Ca và P, chất nào là kim loại, rồi nhớ lại acid làm quỳ tím đổi sang màu gì.', 'Which of Ca and P is a metal? Then recall the colour that acids give to litmus.') },
              { text: q('Cả hai cốc đều đỏ', 'Both cups turn red'), feedback: q('Hai oxide này đều có oxygen, nhưng nguyên tố còn lại có cùng loại không?', 'Both oxides contain oxygen, but is the other element of the same kind?') },
              { text: q('Cả hai cốc vẫn tím', 'Both cups stay purple'), feedback: q('Giấy chỉ giữ màu tím khi nước trung tính. Hai oxide này đều phản ứng với nước.', 'The paper stays purple only in neutral water. Both of these oxides react with water.') }
            ],
            explain: q('Ca là kim loại, CaO là oxide base: CaO + H₂O → Ca(OH)₂, dung dịch base. P là phi kim, P₂O₅ là oxide acid: P₂O₅ + 3H₂O → 2H₃PO₄, dung dịch acid.', 'Ca is a metal and CaO is a basic oxide: CaO + H₂O → Ca(OH)₂, a base. P is a non-metal and P₂O₅ is an acidic oxide: P₂O₅ + 3H₂O → 2H₃PO₄, an acid.')
          },
          {
            id: 'c9nm-p3', type: 'mcq', kind: 'connect',
            figure: { svg: picMgCl, alt: q('Nguyên tử Mg có 2 electron ngoài cùng, nguyên tử Cl có 7 electron ngoài cùng.', 'A Mg atom with 2 outer electrons and a Cl atom with 7 outer electrons.') },
            prompt: q('Nguyên tử Mg có 2 electron lớp ngoài cùng, nguyên tử Cl có 7. Khi Mg cháy trong khí chlorine, electron đi thế nào?', 'A Mg atom has 2 outer electrons and a Cl atom has 7. When Mg burns in chlorine gas, how do the electrons move?'),
            options: [
              { text: q('Mỗi Mg nhường 2 electron, chia cho hai Cl', 'Each Mg gives 2 electrons, one to each of two Cl'), correct: true, feedback: q('Đúng. Cả ba nguyên tử đều có lớp ngoài cùng bền.', 'Right. All three atoms end with a stable outer shell.') },
              { text: q('Mỗi Mg nhường 1 electron cho đúng một Cl', 'Each Mg gives 1 electron to just one Cl atom'), feedback: q('Lúc đó lớp ngoài cùng của Mg còn mấy electron? Mg đã bền chưa?', 'How many outer electrons would Mg still have? Is it stable yet?') },
              { text: q('Mỗi Cl nhường 7 electron cho một Mg', 'Each Cl gives all 7 electrons to one Mg atom'), feedback: q('Cl cần có 8 electron ngoài cùng. Nhường đi 7 hay thêm vào thì nhanh hơn?', 'Cl needs 8 outer electrons. Which is quicker: losing 7 or adding some?') },
              { text: q('Mg và Cl góp chung electron, không có ion', 'Mg and Cl share electrons, so there are no ions'), feedback: q('Cách đó gặp ở hai phi kim với nhau. Ở đây có một nguyên tố là kim loại.', 'That happens between two non-metals. Here one of the elements is a metal.') }
            ],
            explain: q('Mg → Mg²⁺ + 2e. Mỗi Cl chỉ thiếu 1 electron: Cl + 1e → Cl⁻. Vậy một Mg cần hai Cl: Mg + Cl₂ → MgCl₂.', 'Mg → Mg²⁺ + 2e. Each Cl lacks just 1 electron: Cl + 1e → Cl⁻. So one Mg needs two Cl: Mg + Cl₂ → MgCl₂.')
          },
          {
            id: 'c9nm-p4', type: 'mcq', kind: 'explain',
            prompt: q('Dây chun mềm và vỏ bình ắc quy kiểu cũ rất cứng đều làm được từ cao su thiên nhiên. Loại cứng được trộn nhiều lưu huỳnh hơn hẳn. Vì sao nó cứng?', 'Soft rubber bands and the very hard cases of old car batteries can both be made from natural rubber. The hard kind is mixed with much more sulfur. Why is it hard?'),
            options: [
              { text: q('Các mạch cao su bị giữ chặt với nhau, khó trượt', 'The rubber chains are held tightly and can hardly slide'), correct: true, feedback: q('Đúng. Càng nhiều chỗ nối thì mạng càng khó biến dạng.', 'Right. The more links there are, the harder the network is to bend.') },
              { text: q('Lưu huỳnh lấp kín lỗ khí nên cao su đặc như đá', 'Sulfur fills the air holes, so the rubber is solid like stone'), feedback: q('Con xem lại hình lưu hoá: nguyên tử S nằm trong lỗ khí hay gắn vào đâu?', 'Look at the vulcanisation picture: are the S atoms in air holes, or attached to something?') },
              { text: q('Lưu huỳnh cắt mạch cao su thành nhiều mẩu ngắn, cứng', 'Sulfur cuts the rubber chains into many short, hard pieces'), feedback: q('Dây xích bị cắt vụn thì chắc hơn hay rời ra?', 'If a chain is cut into bits, does it get stronger or fall apart?') },
              { text: q('Lưu huỳnh biến thành sulfuric acid, làm khô cao su', 'Sulfur turns into sulfuric acid, which dries out the rubber'), feedback: q('Muốn có sulfuric acid, nhà máy phải qua nhiều phản ứng với oxygen và nước. Khi trộn cao su không có các bước đó.', 'Making sulfuric acid takes several reactions with oxygen and water. Mixing rubber has none of those steps.') }
            ],
            explain: q('Ít cầu nối S thì mạch cao su còn duỗi ra, co lại được: mềm và đàn hồi. Rất nhiều cầu nối thì các mạch gần như không nhúc nhích, cao su thành cứng.', 'With few S bridges the chains can still stretch and spring back: soft and elastic. With very many bridges the chains can hardly move and the rubber becomes hard.')
          },
          {
            id: 'c9nm-p5', type: 'mcq', kind: 'explain',
            prompt: q('Than chì mềm, chỉ cần miết nhẹ là để lại vết trên giấy. Kim cương thì cắt được kính. Cả hai đều là carbon. Vì sao chúng khác nhau đến vậy?', 'Graphite is so soft that a light rub leaves a mark on paper. Diamond can cut glass. Both are carbon. Why are they so different?'),
            options: [
              { text: q('Các nguyên tử carbon sắp xếp theo cách khác nhau', 'Their carbon atoms are arranged in different ways'), correct: true, feedback: q('Đúng. Cùng loại nguyên tử, khác cách xếp thì khác tính chất.', 'Right. Same atoms, different arrangement, different properties.') },
              { text: q('Nguyên tử carbon trong kim cương to và nặng hơn', 'The carbon atoms in diamond are bigger and heavier'), feedback: q('Nguyên tử carbon thường nào cũng có 6 proton. Vậy cỡ của chúng có đổi theo viên đá không?', 'Every carbon atom has 6 protons. Would its size change from one stone to another?') },
              { text: q('Kim cương có lẫn một ít kim loại rất cứng', 'Diamond contains a little of some very hard metal'), feedback: q('Kim cương trong suốt gần như chỉ có carbon mà vẫn cứng nhất.', 'A clear diamond is almost pure carbon and is still the hardest.') },
              { text: q('Than chì bị ẩm nên mềm, sấy khô thì cứng lại', 'Graphite is damp; it would turn hard if you dried it'), feedback: q('Ruột bút chì để trong ngăn bàn khô cả năm thì có cắt được kính không?', 'After a year in a dry drawer, can a pencil lead cut glass?') }
            ],
            explain: q('Trong than chì, nguyên tử xếp thành từng lớp, các lớp dễ trượt lên nhau. Trong kim cương, mỗi nguyên tử nối chắc với 4 nguyên tử khác theo mọi phía.', 'In graphite the atoms form layers that slide over each other easily. In diamond each atom is firmly bonded to 4 others in all directions.')
          },
          {
            id: 'c9nm-p6', type: 'mcq', kind: 'explain',
            prompt: q('Khí chlorine rất độc. Vậy mà nước máy khử trùng bằng chlorine, nếu đạt chuẩn, vẫn an toàn để dùng. Vì sao?', 'Chlorine gas is very toxic. Yet tap water disinfected with chlorine, if it meets the standard, is safe to use. Why?'),
            options: [
              { text: q('Lượng chlorine trong nước được giữ ở mức rất thấp', 'The amount of chlorine in the water is kept very low'), correct: true, feedback: q('Đúng. Độc hay không còn tuỳ vào lượng.', 'Right. Whether something is toxic also depends on the amount.') },
              { text: q('Chlorine chỉ độc ở thể khí, tan vào nước là hết độc', 'Chlorine is toxic only as a gas; in water it is harmless'), feedback: q('Nước Javel đậm đặc cũng là chất lỏng. Uống vào có sao không?', 'Concentrated bleach is a liquid too. Would it be fine to drink?') },
              { text: q('Chlorine gặp nước thì biến hết thành muối ăn', 'Chlorine turns completely into table salt in water'), feedback: q('Muối ăn NaCl cần có Na. Trong khí chlorine và nước tinh khiết có Na không?', 'Table salt, NaCl, needs Na. Is there any Na in chlorine gas or pure water?') },
              { text: q('Vi khuẩn đã hút hết chlorine trước khi nước tới nhà', 'Germs soak up all the chlorine before the water arrives'), feedback: q('Nước máy đôi khi thoảng mùi chlorine. Điều đó cho biết gì?', 'Tap water sometimes smells slightly of chlorine. What does that tell you?') }
            ],
            explain: q('Nhà máy nước chỉ cho một lượng rất nhỏ, đủ diệt vi khuẩn mà chưa hại người. Còn khí chlorine đậm đặc thì làm tổn thương mắt và phổi.', 'Water plants add only a tiny amount, enough to kill germs without harming people. Concentrated chlorine gas damages the eyes and lungs.')
          }
        ]
      },
      apply: {
        intro: q('Con dùng tính chất của phi kim để chọn vật liệu, xử lí nước và lau nhà an toàn.', 'Use the properties of non-metals to choose a material, treat water and clean safely.'),
        questions: [
          {
            id: 'c9nm-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Nước giếng nhà bác Ba trong, không mùi, nhưng phiếu xét nghiệm ghi có vi khuẩn. Bác lắp một cốc lọc chỉ có than hoạt tính. Đã uống ngay được chưa?', 'Uncle Ba’s well water is clear and has no smell, but a lab test found bacteria. He fits a filter that contains only activated carbon. Is the water ready to drink?'),
            options: [
              { text: q('Chưa, than không diệt vi khuẩn, vẫn phải đun sôi', 'No, carbon does not kill bacteria, so boil it first'), correct: true, feedback: q('Đúng. Mỗi cách xử lí nước chỉ lo được một số thứ.', 'Right. Each treatment deals with only some things.') },
              { text: q('Được, than hoạt tính giữ lại mọi thứ lẫn trong nước', 'Yes, activated carbon catches everything in the water'), feedback: q('Than giữ tốt chất màu, chất mùi. Phiếu xét nghiệm đang báo thứ gì?', 'Carbon is good at catching dyes and smells. What did the lab test find?') },
              { text: q('Được, nước trong và không mùi nghĩa là đã sạch', 'Yes, clear water with no smell is already clean'), feedback: q('Vi khuẩn nhỏ đến mức phải nhìn qua kính hiển vi. Mắt con có thấy được trong cốc nước không?', 'Bacteria are so small that you need a microscope. Could you see them in a glass of water?') },
              { text: q('Chưa, phải chờ than tan hết vào nước rồi mới uống', 'No, wait until the carbon has dissolved, then drink'), feedback: q('Than không tan trong nước, chờ bao lâu cũng vậy.', 'Carbon does not dissolve in water, however long you wait.') }
            ],
            explain: q('Than hoạt tính giữ chất màu, chất mùi trên bề mặt nhưng không loại được vi khuẩn. Nước có vi khuẩn cần khử trùng, chẳng hạn đun sôi. Lõi than dùng lâu còn bị bám kín, phải thay đúng hạn.', 'Activated carbon holds dyes and smells on its surface but does not remove bacteria. Water with bacteria needs disinfecting, for example by boiling. The carbon also fills up with time and must be replaced on schedule.')
          },
          {
            id: 'c9nm-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Trong máy khoan có một miếng nhỏ luôn tì vào trục đang quay để đưa dòng điện vào. Miếng này phải dẫn điện, trơn và chịu nóng tốt. Nên làm bằng chất nào?', 'Inside an electric drill, a small block presses on the spinning shaft to bring in the current. It must conduct, be slippery and stand heat. Which substance fits?'),
            options: [
              { text: q('Than chì (C)', 'Graphite (C)'), correct: true, feedback: q('Đúng. Chất này đạt cả ba yêu cầu.', 'Right. It meets all three needs.') },
              { text: q('Kim cương (C)', 'Diamond (C)'), feedback: q('Trong trò đèn sáng, lắp kim cương vào mạch thì đèn ra sao?', 'In the lamp game, what did the lamp do with diamond in the circuit?') },
              { text: q('Lưu huỳnh (S)', 'Sulfur (S)'), feedback: q('Con kiểm tra lại hai điều: tính dẫn điện và nhiệt độ nóng chảy trong hình bốn thanh.', 'Check two things: whether it conducts, and its melting point in the picture with four bars.') },
              { text: q('Sodium (Na)', 'Sodium (Na)'), feedback: q('Sodium dẫn điện, nhưng chảy ở khoảng 98 °C và phản ứng mạnh với hơi ẩm.', 'Sodium conducts, but it melts at about 98 °C and reacts strongly with moisture.') }
            ],
            explain: q('Than chì là phi kim dẫn điện, các lớp nguyên tử trượt lên nhau nên trơn, lại chịu được nhiệt độ cao. Thợ sửa máy gọi miếng này là chổi than.', 'Graphite is a non-metal that conducts, its layers of atoms slide so it is slippery, and it stands high temperatures. Repairers call this part a carbon brush.')
          },
          {
            id: 'c9nm-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Bình lau sàn bằng nước Javel pha loãng. Thấy còn mùi, Bình định đổ thêm giấm ăn vào xô để khử mùi. Con khuyên Bình thế nào?', 'Binh is mopping the floor with diluted bleach. It still smells, so Binh plans to pour vinegar into the bucket to remove the smell. What do you advise?'),
            options: [
              { text: q('Đừng đổ, hai thứ này gặp nhau có thể sinh khí độc', 'Don’t: the two together can give off a toxic gas'), correct: true, feedback: q('Đúng. Con đã nhận ra giấm thuộc loại chất nào.', 'Right. You spotted what kind of substance vinegar is.') },
              { text: q('Cứ đổ, giấm ăn được nên pha với gì cũng an toàn', 'Go ahead: vinegar is food, so it is safe with anything'), feedback: q('Giấm có vị chua. Vị đó cho biết trong giấm có loại chất nào?', 'Vinegar tastes sour. What kind of substance does that point to?') },
              { text: q('Cứ đổ, miễn là đeo khẩu trang vải khi lau nhà', 'Go ahead, as long as a cloth mask is worn while mopping'), feedback: q('Khẩu trang vải cản bụi. Phân tử khí nhỏ hơn hạt bụi rất nhiều.', 'A cloth mask stops dust. Gas molecules are far smaller than dust grains.') },
              { text: q('Đừng đổ, giấm làm sàn ố vàng, ngoài ra không sao', 'Don’t: vinegar stains the floor, but nothing else happens'), feedback: q('Con lo cho sàn nhà rồi. Còn người đang đứng cạnh xô thì sao?', 'You thought about the floor. What about the person standing by the bucket?') }
            ],
            explain: q('Giấm có acetic acid. Acid làm nước Javel giải phóng khí chlorine độc, kích ứng mắt và phổi. Muốn hết mùi thì mở cửa cho thoáng và lau lại bằng nước sạch. Lỡ trộn và ngửi thấy mùi hắc, ra chỗ thoáng ngay và báo người lớn.', 'Vinegar contains acetic acid. Acids make bleach release toxic chlorine gas, which irritates the eyes and lungs. To clear the smell, open the windows and mop with clean water. If they were mixed and you smell sharp fumes, go to fresh air at once and tell an adult.')
          },
          {
            id: 'c9nm-a4', type: 'open', kind: 'explain',
            prompt: q('Phòng thí nghiệm có hai mẫu rắn mất nhãn, một là kim loại, một là phi kim. Nêu hai tính chất vật lí để phân biệt, và hai điểm khác nhau khi chúng tham gia phản ứng hoá học.', 'A lab has two solid samples without labels: one metal, one non-metal. Give two physical properties to tell them apart, and two ways they differ in chemical reactions.'),
            points: [
              q('Vật lí: thử dẫn điện; so nhiệt độ nóng chảy hoặc khối lượng riêng', 'Physical: test conductivity; compare melting point or density'),
              q('Hoá học: kim loại nhường electron thành ion dương, phi kim nhận electron thành ion âm', 'Chemical: metals give electrons and form positive ions, non-metals take electrons and form negative ions'),
              q('Oxide: kim loại thường cho oxide base, phi kim thường cho oxide acid', 'Oxides: metals usually give basic oxides, non-metals usually give acidic oxides')
            ],
            model: q(
              'Lắp vào mạch pin và đèn: kim loại dẫn điện tốt, phi kim thường không dẫn. Phi kim thường có khối lượng riêng nhỏ hơn. Kim loại nhường electron thành ion dương, phi kim nhận thành ion âm. Với oxygen, kim loại thường tạo oxide base, phi kim thường tạo oxide acid.',
              'In a circuit with a lamp, a metal conducts well and a non-metal usually does not. Non-metals are usually less dense. Metals give electrons (positive ions), non-metals take them (negative ions). With oxygen, metals usually form basic oxides, non-metals acidic oxides.'
            ),
            explain: q('Một phép thử có thể gặp ngoại lệ. Kết hợp vài tính chất thì kết luận mới chắc.', 'One test may meet an exception. Combining several properties makes the conclusion safer.')
          }
        ],
        mission: q('Tìm ở nhà một thứ có than hoạt tính, như lõi lọc nước, khẩu trang hoặc túi khử mùi. Đọc trên nhãn xem bao lâu phải thay, rồi giải thích cho cả nhà vì sao dùng lâu thì than hết tác dụng.', 'Find something at home with activated carbon, such as a water filter, a mask or an odour bag. Read the label to see how often to replace it, then explain to your family why the carbon stops working after a while.')
      },
      review: {
        cards: [
          { id: 'c9nm-r1', front: q('Tính hấp phụ của than hoạt tính là gì và ứng dụng ở đâu?', 'What is activated carbon adsorption and where is it used?'), back: q('Khả năng giữ phân tử khí và chất tan trên bề mặt; dùng trong mặt nạ phòng độc, khử màu, khử mùi, lọc nước.', 'Trapping gas and solute molecules on its surface; used in gas masks, deodorizers, and water filters.') },
          { id: 'c9nm-r2', front: q('Nêu ứng dụng chính của lưu huỳnh (S) và chlorine (Cl₂)?', 'Main applications of sulfur (S) and chlorine (Cl₂)?'), back: q('S: sản xuất H₂SO₄, lưu hoá cao su, thuốc diệt nấm. Cl₂: khử trùng nước, nước Javel, tẩy trắng, sản xuất nhựa, HCl.', 'S: H₂SO₄, rubber vulcanization, fungicides. Cl₂: water disinfection, Javel bleach, plastics, HCl.') },
          { id: 'c9nm-r3', front: q('Phi kim có dẫn điện không? Ngoại lệ nào cần nhớ?', 'Do non-metals conduct electricity? Which exceptions matter?'), back: q('Phần lớn không dẫn điện. Ngoại lệ: Si tinh khiết là bán dẫn; than chì dẫn điện nhưng yếu hơn kim loại.', 'Most do not. Exceptions: pure Si is a semiconductor; graphite conducts weakly.') },
          { id: 'c9nm-r4', front: q('Ở nhiệt độ thường, phi kim tồn tại ở những thể nào?', 'What states do non-metals have at room temperature?'), back: q('Cả ba thể: khí (H₂, N₂, O₂, F₂, Cl₂), lỏng (Br₂) và rắn (C, Si, P, S).', 'All three: gases (H₂, N₂, O₂, F₂, Cl₂), liquid (Br₂), and solids (C, Si, P, S).') },
          { id: 'c9nm-r5', front: q('Trong phản ứng kim loại – phi kim, bên nào nhường e, bên nào nhận e?', 'In metal–non-metal reactions, which loses and which gains electrons?'), back: q('Kim loại nhường e tạo ion dương (Na⁺); phi kim nhận e tạo ion âm (Cl⁻). VD: 2Na + Cl₂ → 2NaCl.', 'Metals lose e⁻ for cations (Na⁺); non-metals gain e⁻ for anions (Cl⁻). Ex: 2Na + Cl₂ → 2NaCl.') },
          { id: 'c9nm-r6', front: q('Sản phẩm khi kim loại và phi kim tác dụng với oxygen khác nhau thế nào?', 'How do metal oxides and non-metal oxides differ?'), back: q('Kim loại thường tạo oxide base (MgO); phi kim thường tạo oxide acid (SO₂).', 'Metals usually form basic oxides (MgO); non-metals usually form acidic oxides (SO₂).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
