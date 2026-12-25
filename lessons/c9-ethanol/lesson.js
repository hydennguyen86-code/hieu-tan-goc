/* Lesson: c9-ethanol, v2. Sources read 2026-12-25:
 * - Law 44/2019/QH14 (harm of alcohol), Art. 2.4 (alcohol degree at 20 °C), Art. 5.2 (nobody under 18 may drink), Art. 5.6 (no driving with any
 *   alcohol in blood or breath): Công báo 559+560/2019, https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2019/6/29251/27285-1-2019559-56044-2019-qh14.pdf
 * - Law 36/2024/QH15 (road traffic order and safety), Art. 9.2, same driving ban: https://xaydungchinhsach.chinhphu.vn/toan-van-luat-trat-tu-an-toan-giao-thong-duong-bo-119240909105718285.htm
 * - Circular 50/2025/TT-BCT, Art. 4: E10 nationwide from 1 June 2026, E5RON92 until 31 Dec 2030: https://congbao.chinhphu.vn/van-ban/thong-tu-so-50-2025-tt-bct-46622/59830.htm
 * - WHO, Alcohol fact sheet (28 June 2024), no risk-free drinking: https://www.who.int/news-room/fact-sheets/detail/alcohol
 * - WHO, Methanol poisoning outbreaks, information note (July 2014): https://methanol.org/uploads/publications/who-methanol-poisoning-outbreaks-information-note.pdf
 * - Bạch Mai Hospital, Poison Control Center, methanol looks like ethanol, fake antiseptic, absorbed through skin:
 *   https://chanthuongvacotsong.bachmai.gov.vn/methanol-nguy-co-nhiem-doc-ngo-doc-va-cach-phong-tranh/ and .../canh-bao-tinh-trang-ngo-doc-do-ruou-chua-con-cong-nghiep-methanol/
 * - CDC, Chemical Disinfectants, 60–90% works best, absolute ethanol is weaker because proteins denature faster with water:
 *   https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/chemical-disinfectants.html (the 60–85% of the lesson lies inside this range)
 * - WHO, Alcohol-based handrub risks and hazards (23 Apr 2025), flammable, keep from flames: https://www.who.int/news-room/questions-and-answers/item/alcohol-based-handrub-risks-hazards
 * - Alcohol fires, pale blue flame, never refill a burning stove (National Burn Hospital doctors): https://tuoitre.vn/nguy-co-bong-nang-vi-nuong-muc-ca-bang-con-20240616222913061.htm
 *   and https://giadinh.suckhoedoisong.vn/tranh-nguy-hiem-khi-su-dung-bep-con-172201309230306935.htm
 * - U.S. EIA, Biofuels and the environment (CO₂ taken up by the crops; the net effect depends on production): https://www.eia.gov/energyexplained/biofuels/ethanol-and-the-environment.php
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', VIOLET = '#5b21b6', AMBER = '#92400e';
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lab(x, y, vi, en, fill, size, anchor) { return S.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return lab(x, y, s, s, fill, size, anchor); }
  function box(x, y, w, h, fill, line, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>'; }

  /* A molecule drawn atom by atom: list = [symbol, x, y, new?], bonds = [from, to, double?]. A thick ring marks what the text is about. */
  function molecule(list, bonds) {
    return bonds.map(function (b) {
      var p = list[b[0]], z = list[b[1]], l = Math.hypot(z[1] - p[1], z[2] - p[2]), ux = (z[1] - p[1]) / l, uy = (z[2] - p[2]) / l;
      return (b[2] ? [-5, 5] : [0]).map(function (o) {
        return '<line class="bond" x1="' + (p[1] + 18 * ux - o * uy).toFixed(1) + '" y1="' + (p[2] + 18 * uy + o * ux).toFixed(1) + '" x2="' + (z[1] - 18 * ux - o * uy).toFixed(1) + '" y2="' + (z[2] - 18 * uy + o * ux).toFixed(1) + '" stroke="#334155" stroke-width="3"/>';
      }).join('');
    }).join('') + list.map(function (a) {
      return '<circle class="atom ' + a[0] + '" cx="' + a[1] + '" cy="' + a[2] + '" r="18" fill="' + { C: '#e2e8f0', H: '#ffffff', O: '#fecaca' }[a[0]] + '" stroke="' + (a[3] ? '#b91c1c' : '#334155') + '" stroke-width="' + (a[3] ? 4 : 2) + '"/>' + same(a[1], a[2] + 8, a[0]);
    }).join('');
  }
  function ethanol(x, y, step, on) {   // x, y: the first C; on: the H put on that C (its left one) is marked too
    return molecule([['C', x, y], ['C', x + step, y], ['O', x + 2 * step, y, 1], ['H', x + 3 * step, y, 1], ['H', x - step, y, on], ['H', x, y - 48], ['H', x, y + 48], ['H', x + step, y - 48], ['H', x + step, y + 48]],
      [[0, 1], [1, 2], [2, 3], [0, 4], [0, 5], [0, 6], [1, 7], [1, 8]]);
  }

  function bottle(x, y, w, h, fill, level) {
    return '<rect x="' + (x + w / 2 - 14) + '" y="' + (y - 26) + '" width="28" height="20" rx="4" fill="#475569"/><rect x="' + x + '" y="' + (y - 6) + '" width="' + w + '" height="' + (h + 6) + '" rx="12" fill="#ffffff" stroke="#334155" stroke-width="3"/>' +
      '<rect x="' + (x + 4) + '" y="' + (y + h - level - 4) + '" width="' + (w - 8) + '" height="' + level + '" rx="8" fill="' + fill + '"/>';
  }
  var picHook = card(bottle(50, 50, 110, 150, '#c4b5fd', 120) + box(62, 106, 86, 50, '#ffffff', '#5b21b6') + same(105, 139, '70°', VIOLET) +
    S.arrow(180, 130, 232, 130, '#64748b') + bottle(262, 120, 76, 80, '#c4b5fd', 60) + box(272, 144, 56, 40, '#ffffff', '#5b21b6') + same(300, 172, '?', VIOLET), 220);

  var picFormula = card(ethanol(130, 90, 62) + box(100, 170, 200, 42, '#ffffff', '#64748b') + same(200, 199, 'CH₃–CH₂–OH', BLUE), 224);

  /* Bars to scale: 1 px for 1 °C, 100 px for 1 g. */
  function bar(x, v, fill) { return '<rect class="bar" x="' + (x - 28) + '" y="' + (200 - v) + '" width="56" height="' + v + '" fill="' + fill + '" stroke="#334155" stroke-width="2"/>'; }
  var picPhysical = card(lab(106, 28, 'Nhiệt độ sôi', 'Boiling point') + lab(300, 28, '1 mL nặng', '1 mL weighs') + bar(58, 78.3, '#c4b5fd') + bar(158, 100, '#bae6fd') + bar(255, 78.9, '#c4b5fd') + bar(346, 100, '#bae6fd') +
    lab(58, 90, '78,3 °C', '78.3 °C', VIOLET) + same(158, 91, '100 °C', BLUE) + lab(255, 90, '0,789 g', '0.789 g', VIOLET) + same(346, 91, '1 g', BLUE) +
    lab(58, 226, 'Cồn', 'Ethanol', VIOLET) + lab(158, 226, 'Nước', 'Water', BLUE) + lab(255, 226, 'Cồn', 'Ethanol', VIOLET) + lab(346, 226, 'Nước', 'Water', BLUE), 260);

  /* 100 squares for 100 mL of solution, 45 of them ethanol, spread evenly. */
  var cells = '';
  for (var i = 0; i < 100; i++) cells += '<rect class="' + ((i * 37) % 100 < 45 ? 'eth' : 'rest') + '" x="' + (24 + 17 * (i % 10)) + '" y="' + (22 + 17 * Math.floor(i / 10)) + '" width="17" height="17" fill="' + ((i * 37) % 100 < 45 ? '#8b5cf6' : '#e0f2fe') + '" stroke="#ffffff" stroke-width="1.5"/>';
  var picDegree = card(cells + lab(294, 50, 'Có 100 ô', '100 squares', BLUE) + lab(294, 110, '45 ô cồn', '45 are ethanol', VIOLET) + same(294, 176, '45°', RED, 26), 214);

  function germ(x, dead) {
    var s = '<rect x="' + x + '" y="46" width="140" height="86" rx="42" fill="' + (dead ? '#f1f5f9' : '#dcfce7') + '" stroke="' + (dead ? '#64748b' : '#15803d') + '" stroke-width="4"' + (dead ? ' stroke-dasharray="14 9"' : '') + '/>';
    [[30, 76], [78, 74], [52, 106]].forEach(function (p) {
      s += dead ? '<circle cx="' + (x + p[0] + 14) + '" cy="' + p[1] + '" r="11" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><path d="M' + (x + p[0] + 7) + ',' + (p[1] - 4) + ' l14,8 m-14,0 l14,-8" fill="none" stroke="#475569" stroke-width="2"/>'
        : '<path d="M' + (x + p[0]) + ',' + p[1] + ' q5,-14 10,0 q5,14 10,0 q5,-14 10,0" fill="none" stroke="#15803d" stroke-width="3"/>';
    });
    return s;
  }
  var picGerm = card(germ(24) + S.arrow(178, 89, 222, 89, '#64748b') + germ(236, true) + lab(100, 164, 'Vi khuẩn sống', 'Living bacterium', GREEN) + lab(306, 164, 'Protein vón', 'Clumped protein'), 200);

  var picBurn = card('<path d="M200,18 C224,52 226,72 200,84 C174,72 176,52 200,18 Z" fill="#bfdbfe" stroke="#60a5fa" stroke-width="3"/><rect x="194" y="82" width="12" height="16" fill="#e7e5e4" stroke="#78716c" stroke-width="2"/><rect x="180" y="98" width="40" height="14" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="2"/>' +
    '<path d="M182,112 L150,166 H250 L218,112 Z" fill="#ffffff" stroke="#334155" stroke-width="3"/><path d="M166,142 L153,164 H247 L234,142 Z" fill="#c4b5fd"/>' + same(200, 200, 'C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O', AMBER), 216);

  var picSodium = card('<path d="M60,24 V150 A30,30 0 0 0 120,150 V24" fill="#ffffff" stroke="#334155" stroke-width="3"/><path d="M62,72 V150 A28,28 0 0 0 118,150 V72 Z" fill="#ddd6fe"/>' +
    '<rect x="76" y="146" width="28" height="22" rx="4" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>' + [[84, 132, 5], [97, 116, 6], [82, 98, 7], [98, 80, 8], [84, 54, 9]].map(function (b) { return '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="#ffffff" stroke="#0369a1" stroke-width="2"/>'; }).join('') +
    same(150, 60, 'H₂↑', '#0369a1', 22, 'start') + same(150, 118, 'C₂H₅OH', VIOLET, 22, 'start') + same(150, 164, 'Na', AMBER, 22, 'start') + same(200, 214, '2C₂H₅OH + 2Na →', INK) + same(200, 244, '2C₂H₅ONa + H₂', INK), 260);

  var grains = '';
  [[34, 62], [52, 54], [70, 62], [42, 80], [62, 80], [82, 78], [52, 98], [72, 98]].forEach(function (p) { grains += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="9" ry="5" fill="#fef9c3" stroke="#a16207" stroke-width="2"/>'; });
  function hexagon(cx, cy) { var p = []; for (var k = 0; k < 6; k++) p.push((cx + 26 * Math.cos(k * Math.PI / 3)).toFixed(1) + ',' + (cy + 26 * Math.sin(k * Math.PI / 3)).toFixed(1)); return '<polygon points="' + p.join(' ') + '" fill="#fed7aa" stroke="#c2410c" stroke-width="3"/>'; }
  var picFerment = card(grains + S.arrow(108, 78, 150, 78, '#64748b') + hexagon(192, 78) + S.arrow(234, 78, 276, 78, '#64748b') +
    '<path d="M322,34 V58 L296,112 H374 L348,58 V34" fill="#ffffff" stroke="#334155" stroke-width="3"/><path d="M310,84 L298,110 H372 L360,84 Z" fill="#c4b5fd"/><circle cx="328" cy="74" r="5" fill="#ffffff" stroke="#0369a1" stroke-width="2"/><circle cx="341" cy="58" r="6" fill="#ffffff" stroke="#0369a1" stroke-width="2"/><circle cx="334" cy="24" r="8" fill="#ffffff" stroke="#0369a1" stroke-width="2"/>' +
    lab(64, 142, 'Tinh bột', 'Starch', AMBER) + same(192, 142, 'C₆H₁₂O₆', '#c2410c') + lab(319, 142, 'Cồn + CO₂', 'Ethanol + CO₂', VIOLET) + same(200, 204, '(C₆H₁₀O₅)n + nH₂O → nC₆H₁₂O₆', INK, 21) + same(200, 238, 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂', INK), 254);

  var picEthylene = card(molecule([['C', 70, 76], ['C', 124, 76], ['H', 32, 38], ['H', 32, 114], ['H', 162, 38], ['H', 162, 114]], [[0, 1, 1], [0, 2], [0, 3], [1, 4], [1, 5]]) + same(204, 84, '+') +
    molecule([['H', 248, 76, 1], ['O', 302, 76, 1], ['H', 356, 76, 1]], [[0, 1], [1, 2]]) + S.arrow(200, 126, 200, 172, '#64748b') + same(222, 158, 't°, H⁺', RED, 22, 'start') + ethanol(172, 250, 54, 1), 326);

  function fuel(y, name, n, share) {
    var s = same(44, y + 28, name, BLUE);
    for (var k = 0; k < 20; k++) s += '<rect class="' + (k < n ? 'eth' : 'petrol') + '" x="' + (84 + 12 * k) + '" y="' + y + '" width="12" height="40" fill="' + (k < n ? '#8b5cf6' : '#fde68a') + '" stroke="#ffffff" stroke-width="1.5"/>';
    return s + same(360, y + 28, share, VIOLET);
  }
  var picFuel = card(fuel(24, 'E5', 1, '5%') + fuel(84, 'E10', 2, '10%') + '<rect x="24" y="146" width="22" height="22" fill="#8b5cf6"/>' + lab(56, 165, 'Cồn', 'Ethanol', VIOLET, 22, 'start') + '<rect x="210" y="146" width="22" height="22" fill="#fde68a" stroke="#a16207" stroke-width="1.5"/>' + lab(242, 165, 'Xăng', 'Petrol', AMBER, 22, 'start'), 204);

  var picUnder18 = card('<path d="M134,82 h16 a14,14 0 0 1 14,14 v24 a14,14 0 0 1 -14,14 h-16" fill="none" stroke="#a16207" stroke-width="7"/><rect x="72" y="62" width="62" height="92" rx="8" fill="#fbbf24" stroke="#a16207" stroke-width="3"/><path d="M88,84 V138 M103,84 V138 M118,84 V138" stroke="#d97706" stroke-width="4"/>' + [[78, 60, 12], [94, 52, 14], [112, 52, 14], [128, 60, 12]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#ffffff" stroke="#a16207" stroke-width="2"/>'; }).join('') +
    '<rect x="74" y="60" width="58" height="14" fill="#ffffff"/><circle cx="106" cy="106" r="82" fill="none" stroke="#dc2626" stroke-width="8"/><path d="M48,48 L164,164" stroke="#dc2626" stroke-width="8"/>' +
    lab(296, 84, 'Dưới 18 tuổi', 'Under 18', RED) + lab(296, 144, 'Khi lái xe', 'When driving', RED), 212);

  /* p3: sodium kept under kerosene. */
  var picJar = card('<rect x="130" y="16" width="140" height="22" rx="6" fill="#475569"/><path d="M140,38 V170 H260 V38" fill="#ffffff" stroke="#334155" stroke-width="3"/><rect x="142" y="70" width="116" height="98" fill="#fef3c7"/><rect x="164" y="136" width="30" height="26" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/><rect x="204" y="140" width="34" height="22" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>' +
    lab(284, 96, 'Dầu hoả', 'Kerosene', AMBER, 22, 'start') + same(284, 160, 'Na', INK, 22, 'start'), 188);

  /* Summary: how it is made (top), what it is (middle), what it does (bottom). */
  var picSummary = card(box(8, 12, 222, 60, '#ffedd5', '#c2410c') + lab(119, 38, 'Tinh bột, đường', 'Starch, sugar', AMBER) + box(242, 12, 150, 60, '#dcfce7', '#15803d') + same(317, 50, 'CH₂=CH₂', GREEN) +
    S.arrow(124, 76, 160, 144, '#64748b') + S.arrow(299, 76, 250, 144, '#64748b') + lab(16, 112, 'lên men', 'ferment', AMBER, 22, 'start') + lab(300, 112, '+ nước', '+ water', GREEN, 22, 'start') +
    box(90, 150, 220, 52, '#ede9fe', '#6d28d9') + same(200, 184, 'CH₃–CH₂–OH', VIOLET) +
    S.arrow(130, 206, 80, 268, '#64748b') + S.arrow(200, 206, 200, 268, '#64748b') + S.arrow(270, 206, 306, 268, '#64748b') +
    same(52, 236, '+ O₂', RED) + same(236, 246, '+ Na', RED) + lab(348, 228, '+ nước', '+ water', BLUE) +
    box(8, 274, 122, 86, '#ffffff', '#c2410c') + lab(69, 302, 'Cháy ra', 'Burns to', AMBER) + same(69, 350, 'CO₂, H₂O', AMBER, 21) +
    box(138, 274, 118, 86, '#ffffff', '#0369a1') + lab(197, 302, 'Khí', 'Gas', '#0369a1') + same(197, 350, 'H₂', '#0369a1') +
    box(264, 274, 128, 86, '#ffffff', '#1e3a8a') + lab(328, 302, 'Cồn y tế', 'Antiseptic', BLUE) + same(328, 350, '60–85°', BLUE), 372);

  KL.registerLesson({
    id: 'c9-ethanol',
    version: 2,
    minutes: 30,
    summary: q('Con số 70° trên chai cồn nói gì? Vì sao một nhóm –OH nhỏ làm cồn gặp natri thì sủi bọt khí? Và vì sao châm thêm cồn vào bếp đang cháy lại rất nguy hiểm?', 'What does 70° on a bottle of alcohol say? Why does one small –OH group make ethanol fizz with sodium? And why is it so dangerous to refill a burning alcohol stove?'),
    terms: [
      { vi: 'ethylic alcohol (ethanol)', en: 'ethylic alcohol (ethanol)' },
      { vi: 'nhóm –OH', en: 'hydroxyl group (–OH)' },
      { vi: 'độ cồn', en: 'alcohol degree (% vol)' },
      { vi: 'xăng sinh học E5, E10', en: 'E5 and E10 bio-petrol' },
      { vi: 'lên men', en: 'fermentation' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Ethylic alcohol', en: 'Ethanol' }, url: 'https://www.youtube.com/watch?v=OQRVerxJ6l0' },
      { kind: 'video', lang: 'vi', source: 'BÀI GIẢNG KHOA HỌC TỰ NHIÊN', verified: '2026-12-17', title: { vi: 'Độ cồn, tính chất', en: 'Alcohol content and properties' }, url: 'https://www.youtube.com/watch?v=DY8FNteVaeo' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Điều chế, ứng dụng', en: 'Making and using ethanol' }, url: 'https://www.youtube.com/watch?v=Fs0QcK80E3s' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Ethanol: cấu tạo, phản ứng và lên men (tiếng Anh)', 'Ethanol structure, reactions, fermentation (English)'), url: search('ethanol combustion sodium fermentation chemistry') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Nhiên liệu sinh học ethanol (tiếng Anh)', 'Bioethanol fuel and fermentation (English)'), url: search('bioethanol fuel fermentation starch ethylene hydration') }
    ],
    steps: {
      hook: {
        scenario: q('Nhà con có một chai cồn sát khuẩn to, nhãn ghi 70°. Mẹ rót một nửa sang chai nhỏ để mang đi xa và nhờ con viết nhãn cho chai nhỏ.', 'There is a big bottle of antiseptic alcohol at home, labelled 70°. Mum pours half of it into a small travel bottle and asks you to write its label.'),
        figure: { svg: picHook, alt: q('Chai to có nhãn 70° được rót sang chai nhỏ, nhãn chai nhỏ còn để dấu hỏi.', 'A big bottle labelled 70° is poured into a small bottle whose label shows a question mark.') },
        prompt: q('Con ghi độ cồn của chai nhỏ thế nào?', 'What alcohol degree do you write on the small bottle?'),
        options: [
          { text: q('Vẫn ghi 70°', 'Still 70°') },
          { text: q('Ghi 35°, bằng một nửa', '35°, half as much') },
          { text: q('Đo bằng nhiệt kế rồi ghi', 'Whatever a thermometer reads') }
        ],
        answer: 0,
        reveal: q('Chai nhỏ vẫn là cồn 70°. Độ cồn không phải nhiệt độ, cũng không phải lượng cồn trong chai. Con số ấy cho biết cứ 100 mL dung dịch ở 20 °C thì có 70 mL cồn nguyên chất. Rót bớt đi, tỉ lệ này không đổi.', 'The small bottle still holds 70° alcohol. The degree is not a temperature, and not the amount in the bottle. It says that every 100 mL of solution at 20 °C holds 70 mL of pure ethanol. Pouring some out does not change that ratio.')
      },
      explore: {
        intro: q('**Pha cồn:** đoán độ cồn rồi mới pha. **Gặp natri:** đoán xem natri thay được mấy nguyên tử H. Mỗi câu chỉ tính lần đoán đầu. Đây là phòng thí nghiệm trên máy, con không làm thật ở nhà.', '**Dilute alcohol:** guess the degree, then mix. **Meet sodium:** guess how many H atoms sodium replaces. Only the first guess of each case counts. This is a lab on screen, not something to try at home.'),
        widget: 'c9-ethanol/alcohol-degree',
        tasks: [
          { id: 'c9et-t1', auto: true, text: q('Mở Pha cồn. Đoán đúng ngay lần đầu ở 3 câu khác nhau.', 'Open Dilute alcohol. Guess right the first time in 3 different cases.') },
          { id: 'c9et-t2', auto: true, text: q('Mở Gặp natri. Đoán đúng ngay lần đầu ở 4 chất khác nhau.', 'Open Meet sodium. Guess right the first time for 4 different substances.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cồn là chất thế nào?', 'What kind of substance is ethanol?'),
            items: [
              { svg: picFormula, alt: q('Phân tử ethylic alcohol: hai nguyên tử C, năm H gắn với C, một nhóm –OH viền đậm.', 'An ethanol molecule: two C atoms, five H atoms on carbon, and one –OH group with a thick outline.'),
                text: q('Ethylic alcohol (ethanol) có công thức C₂H₆O. Phân tử có nhóm –OH gắn với một nguyên tử C.', 'Ethylic alcohol (ethanol) is C₂H₆O. Its molecule has an –OH group bonded to a carbon atom.') },
              { svg: picPhysical, alt: q('Cồn sôi ở 78,3 °C, nước ở 100 °C. 1 mL cồn nặng 0,789 g, 1 mL nước nặng 1 g.', 'Ethanol boils at 78.3 °C, water at 100 °C. 1 mL of ethanol weighs 0.789 g, 1 mL of water 1 g.'),
                text: q('Cồn là chất lỏng không màu, nhẹ hơn nước. Nước cũng có nhóm –OH nên cồn tan trong nước theo mọi tỉ lệ.', 'Ethanol is a colourless liquid, lighter than water. Water has –OH too, so the two mix in any proportion.') },
              { svg: picDegree, alt: q('Một trăm ô vuông là 100 mL dung dịch, 45 ô tím là cồn: cồn 45°.', 'One hundred squares stand for 100 mL of solution, 45 purple ones are ethanol: 45° alcohol.'),
                text: q('Độ cồn là số mL ethanol nguyên chất có trong 100 mL dung dịch ở 20 °C. Trên nhãn hay ghi là % vol.', 'The alcohol degree is the mL of pure ethanol in 100 mL of solution at 20 °C. Labels often say % vol.') },
              { svg: picGerm, alt: q('Vi khuẩn sống có các sợi protein; gặp cồn thì protein vón lại, vỏ vi khuẩn rách.', 'A living bacterium with protein strands; with alcohol the protein clumps and the cell breaks.'),
                text: q('Cồn 60–85° làm protein của vi khuẩn đông tụ (vón lại), giống lòng trắng trứng khi luộc. Vi khuẩn chết.', 'Alcohol of 60–85° makes the protein of bacteria clump, like egg white when boiled. The bacteria die.') }
            ]
          },
          {
            type: 'chain',
            title: q('Cồn phản ứng ra sao, làm từ đâu, dùng vào việc gì?', 'How does ethanol react, where does it come from, what is it for?'),
            items: [
              { svg: picBurn, alt: q('Đèn cồn cháy với ngọn lửa xanh nhạt. C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O.', 'An alcohol lamp with a pale blue flame. C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O.'),
                text: q('Cồn dễ bay hơi, dễ cháy và toả nhiều nhiệt. Ngọn lửa xanh nhạt nên khó nhìn thấy.', 'Ethanol evaporates easily, catches fire easily and gives off much heat. Its pale blue flame is hard to see.') },
              { svg: picSodium, alt: q('Mẩu natri nằm dưới đáy ống nghiệm đựng cồn, bọt khí H₂ bay lên. 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂.', 'A piece of sodium at the bottom of a tube of ethanol, with H₂ bubbles rising. 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂.'),
                text: q('Natri thay nguyên tử H của nhóm –OH. Hai nguyên tử H tách ra ghép thành một phân tử khí H₂.', 'Sodium replaces the H atom of the –OH group. Two H atoms set free join into one H₂ molecule.') },
              { svg: picFerment, alt: q('Hạt gạo chứa tinh bột thành glucose, rồi thành cồn và khí CO₂.', 'Starch in rice grains turns into glucose, then into ethanol and CO₂ gas.'),
                text: q('Nhờ enzyme, tinh bột trong gạo, ngô, sắn thành glucose. Nấm men biến glucose thành cồn và khí CO₂.', 'With enzymes, starch in rice, corn or cassava becomes glucose. Yeast turns glucose into ethanol and CO₂ gas.') },
              { svg: picEthylene, alt: q('CH₂=CH₂ cộng nước H–OH, đun nóng có acid, thành CH₃–CH₂–OH. Phần thêm vào có viền đậm.', 'CH₂=CH₂ plus water H–OH, heated with acid, gives CH₃–CH₂–OH. The added part has a thick outline.'),
                text: q('Nhà máy còn cộng nước vào ethylene. Liên kết đôi mở ra, một C nhận H, C kia nhận –OH.', 'Factories also add water to ethylene. The double bond opens: one C takes H, the other takes –OH.') },
              { svg: picFuel, alt: q('Xăng E5 có 1 phần 20 là ethanol, xăng E10 có 2 phần 20.', 'E5 petrol is 1 part in 20 ethanol, E10 is 2 parts in 20.'),
                text: q('Cồn làm dung môi cho sơn, nước hoa, thuốc và làm nhiên liệu. Xăng E10 có khoảng 10% ethanol.', 'Ethanol is a solvent for paint, perfume and medicine, and a fuel. E10 petrol holds about 10% ethanol.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Hơi cồn bắt lửa rất nhanh. Con không tự đốt cồn, không để chai cồn gần bếp. Natri chỉ dùng trong phòng thí nghiệm có thầy cô.', 'Alcohol vapour catches fire very fast. Never burn alcohol yourself or keep it near a stove. Sodium is only for a school lab with a teacher.') },
          { type: 'callout', kind: 'myth', text: q('“Cồn càng đặc càng diệt khuẩn tốt.” Chưa đúng. Cồn gần như nguyên chất lại kém hơn, vì protein cần có nước mới đông tụ nhanh.', '“The stronger the alcohol, the better it kills germs.” Not so. Almost pure ethanol works less well, because protein clumps fast only when water is there.') },
          { type: 'callout', kind: 'myth', text: q('“Cồn nào cũng là ethanol.” Sai. Methanol CH₃OH trông rất giống nhưng độc, ngấm được qua da, uống vào có thể mù hoặc chết.', '“All alcohol is ethanol.” Wrong. Methanol CH₃OH looks much the same but is poisonous. It passes through skin, and drinking it can blind or kill.') },
          { type: 'text', text: q('Rượu bia hại gan, dạ dày, tim mạch, thần kinh và gây tai nạn. Uống ít vẫn có nguy cơ. Luật cấm người chưa đủ 18 tuổi uống rượu bia.', 'Alcoholic drinks harm the liver, stomach, heart and nerves, and cause accidents. Even a little carries risk. In Vietnam, nobody under 18 may drink them.') },
          {
            type: 'check',
            question: {
              id: 'c9et-c1', type: 'mcq',
              prompt: q('Kali (K) phản ứng giống natri. Cho K vào methanol CH₃–OH thì thu được khí H₂ và chất nào?', 'Potassium (K) reacts like sodium. Put K into methanol CH₃–OH: you get H₂ gas and which substance?'),
              options: [
                { text: q('CH₃–OK', 'CH₃–OK'), correct: true, feedback: q('Đúng. K vào đúng chỗ của nguyên tử H gắn với O.', 'Right. K takes the place of the H atom bonded to O.') },
                { text: q('CH₂K–OH', 'CH₂K–OH'), feedback: q('Ở đây K thay một H gắn với C. Con nhớ lại ethane CH₃–CH₃ gặp natri thì sao?', 'Here K replaces an H bonded to C. What happened when ethane CH₃–CH₃ met sodium?') },
                { text: q('CH₃–K', 'CH₃–K'), feedback: q('Chất này mất luôn nguyên tử O. Con đếm xem O đã đi đâu.', 'The O atom has vanished here. Where did it go?') },
                { text: q('CK₃–OH', 'CK₃–OH'), feedback: q('Con đã thay cả ba H gắn với C. Các H ấy có phản ứng với kim loại này không?', 'You replaced all three H atoms on C. Do those H atoms react with this metal?') }
              ],
              explain: q('Chỉ nguyên tử H của nhóm –OH bị thay: 2CH₃OH + 2K → 2CH₃OK + H₂.', 'Only the H atom of the –OH group is replaced: 2CH₃OH + 2K → 2CH₃OK + H₂.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: q('Tinh bột, đường lên men hoặc ethylene cộng nước đều cho CH₃–CH₂–OH. Chất này cháy với O₂ ra CO₂ và H₂O, gặp Na cho khí H₂, pha với nước thành cồn y tế 60–85°.', 'Starch and sugar by fermentation, or ethylene plus water, give CH₃–CH₂–OH. It burns with O₂ to CO₂ and H₂O, gives H₂ gas with Na, and mixed with water makes 60–85° antiseptic alcohol.'),
          caption: q('Đọc từ trên xuống: làm ra cồn từ đâu, rồi cồn gặp chất nào thì thành gì.', 'Read from the top: what ethanol is made from, then what it turns into with each substance.')
        },
        keyPoints: [
          { svg: picFormula, alt: q('Phân tử CH₃–CH₂–OH.', 'The molecule CH₃–CH₂–OH.'), text: q('Nhóm –OH quyết định tính chất riêng của ethylic alcohol.', 'The –OH group gives ethylic alcohol its special properties.') },
          { svg: picDegree, alt: q('45 ô cồn trong 100 ô dung dịch.', '45 squares of ethanol in 100 of solution.'), text: q('Độ cồn: số mL ethanol trong 100 mL dung dịch, ở 20 °C.', 'Alcohol degree: mL of ethanol in 100 mL of solution, at 20 °C.') },
          { svg: picBurn, alt: q('Đèn cồn đang cháy.', 'A burning alcohol lamp.'), text: q('Cồn cháy thành CO₂ và hơi nước, toả nhiều nhiệt.', 'Ethanol burns to CO₂ and water vapour, with much heat.') },
          { svg: picSodium, alt: q('Natri trong cồn sủi bọt khí.', 'Sodium fizzing in ethanol.'), text: q('Natri chỉ thay nguyên tử H của nhóm –OH, sinh khí H₂.', 'Sodium replaces only the H of –OH and gives H₂ gas.') },
          { svg: picFerment, alt: q('Từ tinh bột đến cồn.', 'From starch to ethanol.'), text: q('Điều chế: lên men tinh bột, hoặc cộng nước vào ethylene.', 'Two ways to make it: ferment starch, or add water to ethylene.') },
          { svg: picUnder18, alt: q('Cốc bia bị gạch chéo: dưới 18 tuổi và khi lái xe.', 'A crossed-out glass of beer: under 18 and when driving.'), text: q('Dưới 18 tuổi không uống rượu bia. Đã uống thì không lái xe.', 'Under 18, no alcohol. After a drink, no driving.') }
        ],
        links: [
          { lesson: 'c9-organic-alkanes', note: q('Thay một nguyên tử H của ethane CH₃–CH₃ bằng nhóm –OH thì được ethylic alcohol. Ethane không phản ứng với natri, còn ethylic alcohol thì có.', 'Swap one H atom of ethane CH₃–CH₃ for an –OH group and you get ethylic alcohol. Ethane does not react with sodium, ethylic alcohol does.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c9et-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Chai cồn sát khuẩn ghi “500 mL, 70% vol”. Tuấn đọc nhãn rồi nói: “Trong cả chai có 70 mL cồn nguyên chất.” Câu nào sửa đúng lời Tuấn?', 'A bottle of antiseptic says “500 mL, 70% vol”. Tuan reads it and says: “The whole bottle holds 70 mL of pure ethanol.” Which sentence corrects Tuan?'),
            options: [
              { text: q('Cả chai có 350 mL cồn nguyên chất', 'The bottle holds 350 mL of pure ethanol'), correct: true, feedback: q('Đúng. Chai có 5 lần 100 mL.', 'Right. The bottle holds 5 times 100 mL.') },
              { text: q('Cả chai có 430 mL cồn nguyên chất', 'The bottle holds 430 mL of pure ethanol'), feedback: q('Con lấy 500 trừ 70. Số 70 trên nhãn tính cho bao nhiêu mL dung dịch?', 'You took 70 away from 500. How many mL of solution does the 70 on the label refer to?') },
              { text: q('Cả chai có 70 gam cồn, không phải 70 mL', 'The bottle holds 70 grams of ethanol, not 70 mL'), feedback: q('Chữ “vol” trên nhãn nói về thể tích hay khối lượng?', 'Is “vol” on the label about volume or mass?') },
              { text: q('Không biết được, vì nhãn thiếu nhiệt độ của chai', 'Nobody can tell, as the label gives no temperature'), feedback: q('Độ cồn đã quy ước đo ở 20 °C, nhãn không cần ghi thêm. Con dùng hai số trên nhãn xem.', 'The degree is agreed at 20 °C, so the label need not say it. Try using the two numbers on the label.') }
            ],
            explain: q('70% vol là 70 mL cồn trong mỗi 100 mL dung dịch. Chai 500 mL có 5 · 70 = 350 mL cồn nguyên chất.', '70% vol means 70 mL of ethanol in every 100 mL of solution. A 500 mL bottle holds 5 · 70 = 350 mL of pure ethanol.')
          },
          {
            id: 'c9et-p2', type: 'numeric', kind: 'compute',
            prompt: q('Trong phòng thí nghiệm, cô lấy 75 mL cồn 80°, thêm nước cho đủ 200 mL dung dịch (ở 20 °C). Dung dịch mới là cồn bao nhiêu độ?', 'In the lab, a teacher takes 75 mL of 80° alcohol and adds water up to 200 mL of solution (at 20 °C). What is the degree of the new solution?'),
            answer: 30,
            unit: q('độ (°)', '°'),
            wrongFeedback: q('Con làm hai bước. Trước hết tính số mL cồn nguyên chất trong 75 mL cồn 80°. Sau đó so số ấy với 200 mL dung dịch.', 'Take two steps. First find the mL of pure ethanol in 75 mL of 80° alcohol. Then compare it with the 200 mL of solution.'),
            explain: q('Cồn nguyên chất: 75 · 80 : 100 = 60 mL. Thêm nước thì 60 mL này không đổi. Độ cồn mới: 60 : 200 · 100 = 30°.', 'Pure ethanol: 75 · 80 : 100 = 60 mL. Water does not change these 60 mL. New degree: 60 : 200 · 100 = 30°.')
          },
          {
            id: 'c9et-p3', type: 'mcq', kind: 'connect',
            figure: { svg: picJar, alt: q('Lọ thuỷ tinh có hai mẩu natri chìm trong dầu hoả.', 'A glass jar with two pieces of sodium under kerosene.') },
            prompt: q('Phòng thí nghiệm cất natri trong dầu hoả, gồm chủ yếu các hydrocarbon như C₁₂H₂₆. Vì sao không cất natri trong cồn?', 'Labs keep sodium under kerosene, which is mostly hydrocarbons such as C₁₂H₂₆. Why not keep it in ethanol?'),
            options: [
              { text: q('Cồn có nhóm –OH, dầu hoả thì không', 'Ethanol has –OH groups, kerosene has none'), correct: true, feedback: q('Đúng. Natri chỉ yên ổn khi chất lỏng không có H nào để nó thay.', 'Right. Sodium stays quiet only when the liquid has no H it can replace.') },
              { text: q('Cồn có nguyên tử H, dầu hoả thì không', 'Ethanol has H atoms, kerosene has none'), feedback: q('Con đếm lại số H trong công thức C₁₂H₂₆.', 'Count the H atoms in the formula C₁₂H₂₆ again.') },
              { text: q('Cồn cháy được, dầu hoả thì không', 'Ethanol can burn, kerosene cannot'), feedback: q('Ngày trước nhà nào cũng thắp đèn dầu. Dầu hoả có cháy không?', 'People used to light their homes with oil lamps. Does kerosene burn?') },
              { text: q('Cồn làm natri nổi lên, dầu hoả thì không', 'Sodium floats on ethanol but not on kerosene'), feedback: q('1 mL natri nặng khoảng 0,97 g, còn 1 mL cồn nặng 0,789 g. Natri nổi hay chìm?', '1 mL of sodium weighs about 0.97 g, and 1 mL of ethanol 0.789 g. Does sodium float or sink?') }
            ],
            explain: q('Natri thay nguyên tử H của nhóm –OH trong cồn và giải phóng khí H₂. Trong dầu hoả, H chỉ gắn với C nên natri không phản ứng, giống như với ethane.', 'Sodium replaces the H of the –OH group in ethanol and sets H₂ free. In kerosene H is bonded only to C, so sodium does not react, just as with ethane.')
          },
          {
            id: 'c9et-p4', type: 'mcq', kind: 'what-if',
            prompt: q('Một chai nhựa đựng nước nho tươi được vặn kín rồi bỏ quên mấy ngày trời nóng. Nấm men có sẵn trên vỏ nho làm đường glucose lên men. Chai sẽ thế nào?', 'A plastic bottle of fresh grape juice is closed tightly and forgotten for some hot days. Yeast from the grape skins ferments the glucose. What happens to the bottle?'),
            options: [
              { text: q('Căng phồng lên, có thể bật nắp', 'It swells and may pop its cap'), correct: true, feedback: q('Đúng. Khí sinh ra mà không thoát được thì áp suất trong chai tăng.', 'Right. Gas forms and cannot leave, so the pressure rises.') },
              { text: q('Móp vào, vì đường đã mất đi', 'It caves in, because the sugar is gone'), feedback: q('Đường không biến mất, nó thành chất khác. Trong hai chất tạo thành, chất nào ở thể khí?', 'Sugar does not vanish, it turns into other substances. Which of the two is a gas?') },
              { text: q('Không đổi, vì nắp đã vặn kín', 'No change, because the cap is tight'), feedback: q('Nắp kín chỉ giữ mọi thứ ở trong chai. Nấm men trong đó có ngừng làm việc không?', 'A tight cap only keeps everything inside. Does the yeast in there stop working?') },
              { text: q('Nặng thêm, vì có cồn sinh ra', 'It gets heavier, because ethanol forms'), feedback: q('Chai kín thì không có gì vào thêm. Cồn sinh ra từ chất đã có sẵn trong chai.', 'Nothing enters a closed bottle. The ethanol comes from what was already inside.') }
            ],
            explain: q('C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. Khí CO₂ dồn lại làm chai căng. Nước quả để lâu như vậy thì bỏ đi, con không uống.', 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. The CO₂ gas builds up and stretches the bottle. Throw such old juice away, do not drink it.')
          },
          {
            id: 'c9et-p5', type: 'numeric', kind: 'compute',
            prompt: q('Trong một thiết bị kín của nhà máy, 184 g ethylic alcohol nguyên chất (M = 46 g/mol) phản ứng hết với natri. Thu được bao nhiêu mol khí H₂?', 'In closed factory equipment, 184 g of pure ethylic alcohol (M = 46 g/mol) reacts completely with sodium. How many moles of H₂ gas form?'),
            answer: 2,
            unit: q('mol', 'mol'),
            wrongFeedback: q('Con đổi 184 g ra số mol cồn trước. Rồi viết phương trình đã cân bằng, xem mấy phân tử cồn mới góp đủ H cho một phân tử H₂.', 'First turn 184 g into moles of ethanol. Then write the balanced equation: how many ethanol molecules give enough H for one H₂?'),
            explain: q('Số mol cồn: 184 : 46 = 4. Theo 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂, cứ hai cồn cho một H₂, nên được 4 : 2 = 2 mol H₂.', 'Moles of ethanol: 184 : 46 = 4. By 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂, two ethanol give one H₂, so 4 : 2 = 2 mol of H₂.')
          },
          {
            id: 'c9et-p6', type: 'mcq', kind: 'explain',
            prompt: q('Có hai lọ ethylic alcohol tinh khiết. Lọ thứ nhất làm từ sắn lên men, lọ thứ hai làm từ ethylene và nước. Tính chất hoá học của hai lọ thế nào?', 'There are two jars of pure ethylic alcohol. The first was made by fermenting cassava, the second from ethylene and water. How do their chemical properties compare?'),
            options: [
              { text: q('Giống nhau, vì cùng một loại phân tử', 'The same, because the molecules are the same'), correct: true, feedback: q('Đúng. Tính chất do phân tử quyết định, không do nơi nó sinh ra.', 'Right. Properties come from the molecule, not from its origin.') },
              { text: q('Giống nhau, vì đều phải đun nóng khi làm', 'The same, because both are heated when made'), feedback: q('Nước và muối đều đun nóng được, chúng có giống nhau không? Lí do phải nằm ở chỗ khác.', 'Water and salt can both be heated. Are they alike? The reason must lie elsewhere.') },
              { text: q('Khác nhau, vì lọ từ sắn là chất tự nhiên', 'Different, because the cassava one is natural'), feedback: q('Con vẽ công thức cấu tạo của chất trong từng lọ. Hai hình có khác nhau không?', 'Draw the structure of the substance in each jar. Do the two drawings differ?') },
              { text: q('Khác nhau, vì lọ từ ethylene còn liên kết đôi', 'Different, because the ethylene one keeps a double bond'), feedback: q('Khi ethylene cộng nước, liên kết đôi còn hay mở ra? Con xem lại hình phân tử.', 'When ethylene adds water, does the double bond stay or open? Look at the molecules again.') }
            ],
            explain: q('Cả hai lọ đều chứa CH₃–CH₂–OH. Đã tinh khiết thì chúng cháy như nhau, phản ứng với natri như nhau.', 'Both jars hold CH₃–CH₂–OH. When pure, they burn alike and react with sodium alike.')
          }
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để chọn, kiểm tra và ra quyết định trong đời thật.', 'Use what you have learned to choose, check and decide in real life.'),
        questions: [
          {
            id: 'c9et-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Con cần chọn một chai để sát khuẩn tay trước khi thay băng vết xước. Bốn chai có nhãn ghi rõ thành phần, phần còn lại là nước. Con chọn chai nào?', 'You need one bottle to disinfect your hands before changing a plaster. Four bottles state their contents; the rest is water. Which one do you choose?'),
            options: [
              { text: q('Ethanol 80% vol', 'Ethanol 80% vol'), correct: true, feedback: q('Đúng. Con đã xem cả tên chất lẫn độ cồn.', 'Right. You checked both the substance and the degree.') },
              { text: q('Ethanol 40% vol', 'Ethanol 40% vol'), feedback: q('Đúng chất rồi. Con so độ cồn này với khoảng làm protein đông tụ tốt.', 'The substance is fine. Compare this degree with the range that clumps protein well.') },
              { text: q('Methanol 80% vol', 'Methanol 80% vol'), feedback: q('Con đọc kĩ tên chất. Chất này có ngấm qua da được không?', 'Read the name of the substance again. Can this one pass through skin?') },
              { text: q('Methanol 40% vol', 'Methanol 40% vol'), feedback: q('Pha loãng ra thì chất này có hết độc không? Con đọc kĩ cả tên chất lẫn độ cồn.', 'Does diluting this substance make it harmless? Read both the name and the degree.') }
            ],
            explain: q('Cần đúng chất là ethanol và đúng khoảng 60–85°. Methanol độc và ngấm qua da nên không dùng, dù pha loãng hay đặc.', 'You need the right substance, ethanol, and the right range, 60–85°. Methanol is poisonous and passes through skin, so it is never used, strong or weak.')
          },
          {
            id: 'c9et-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Từ năm 2026, xăng E10 được bán trên cả nước. Ethanol trong xăng làm từ ngô, sắn, khi cháy vẫn sinh ra CO₂. Vậy vì sao nó vẫn được coi là đỡ làm tăng CO₂ hơn xăng dầu mỏ?', 'Since 2026, E10 petrol has been sold across Vietnam. Its ethanol comes from corn or cassava and still makes CO₂ when it burns. Why is it still said to add less CO₂ than fossil petrol?'),
            options: [
              { text: q('Cây ngô, cây sắn đã hút CO₂ từ không khí khi lớn', 'Corn and cassava took CO₂ from the air as they grew'), correct: true, feedback: q('Đúng. Một phần CO₂ thải ra vốn vừa được cây lấy từ không khí.', 'Right. Part of the CO₂ given off was only just taken from the air.') },
              { text: q('CO₂ từ ethanol nhẹ hơn nên bay hết ra ngoài vũ trụ', 'CO₂ from ethanol is lighter and escapes into space'), feedback: q('CO₂ từ nguồn nào cũng là cùng một phân tử. Nó có nhẹ hơn không khí không?', 'CO₂ is the same molecule whatever its source. Is it lighter than air?') },
              { text: q('Ethanol cháy trong động cơ mà không cần khí oxygen', 'Ethanol burns in the engine without any oxygen'), feedback: q('Con xem lại phương trình cháy. Vế trái có những chất nào?', 'Look at the burning equation again. What stands on the left?') },
              { text: q('Ethanol làm CO₂ của xăng biến thành khí O₂', 'Ethanol turns the CO₂ from petrol into O₂ gas'), feedback: q('Trong phản ứng cháy, O₂ là chất tạo thành hay chất bị dùng đi?', 'In burning, is O₂ made or used up?') }
            ],
            explain: q('Cây quang hợp đã lấy CO₂ từ không khí, còn dầu mỏ thải ra carbon chôn dưới đất từ rất lâu. Lợi ích thật còn tuỳ cách trồng, chưng cất và vận chuyển vì các khâu này cũng tốn nhiên liệu.', 'Growing plants took CO₂ from the air, while oil releases carbon buried long ago. The real gain depends on farming, distilling and transport, which use fuel too.')
          },
          {
            id: 'c9et-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Tan tiệc, chú của con đã uống một lon bia. Chú bảo: “Có một lon, chú tỉnh lắm, lên xe máy chú chở về.” Con làm gì?', 'After a party, your uncle has had one can of beer. He says: “Only one can, I am wide awake. Hop on, I will take you home by motorbike.” What do you do?'),
            options: [
              { text: q('Không lên xe, nhờ người chưa uống chở giúp', 'Stay off and ask someone sober for a ride'), correct: true, feedback: q('Đúng. Con giữ an toàn cho mình. Con nhắc chú cũng đừng lái nhé.', 'Right. You keep yourself safe. Ask your uncle not to ride either.') },
              { text: q('Lên xe, nhắc chú chạy thật chậm và đi sát lề đường', 'Hop on, but tell him to ride slowly close to the kerb'), feedback: q('Chạy chậm có làm cồn trong máu chú mất đi không? Phản xạ của chú lúc này thế nào?', 'Does riding slowly remove the alcohol from his blood? How are his reflexes now?') },
              { text: q('Bảo chú uống cà phê, rửa mặt rồi hai chú cháu đi', 'Have him drink coffee and wash his face, then go'), feedback: q('Cà phê làm chú thấy tỉnh hơn. Còn cồn trong máu có giảm đi ngay không?', 'Coffee makes him feel awake. Does the alcohol in his blood drop at once?') },
              { text: q('Lên xe nếu nhà gần và đường vắng', 'Hop on if home is near and the road is empty'), feedback: q('Tai nạn có chờ đến đường đông mới xảy ra không? Luật có trừ quãng đường ngắn không?', 'Do accidents wait for busy roads? Does the law make an exception for short trips?') }
            ],
            explain: q('Cồn làm phản xạ chậm và dễ xử lí sai, dù người uống thấy mình tỉnh. Luật cấm lái xe khi trong máu hoặc hơi thở có nồng độ cồn, dù ít.', 'Alcohol slows reactions and spoils judgement even when the drinker feels fine. Vietnamese law bans driving with any alcohol in the blood or breath.')
          },
          {
            id: 'c9et-a4', type: 'open', kind: 'explain',
            prompt: q('Bác hàng xóm nướng mực bằng cồn. Bác không thấy lửa nữa nên cầm chai cồn định rót thêm. Con nói gì với bác? Dùng tính chất của cồn để giải thích.', 'A neighbour is grilling squid over burning alcohol. Seeing no flame, they pick up the bottle to pour in more. What do you say? Explain with the properties of ethanol.'),
            points: [
              q('Bảo bác dừng lại, đậy chai và để chai ra xa', 'Tell them to stop, close the bottle and move it away'),
              q('Lửa cồn xanh nhạt, khó thấy, có thể vẫn đang cháy', 'An alcohol flame is pale blue, hard to see, and may still be burning'),
              q('Cồn dễ bay hơi, dễ cháy nên lửa bén theo dòng cồn vào chai và bùng lên', 'Ethanol evaporates and ignites easily, so fire can follow the stream into the bottle and flare up')
            ],
            model: q('“Bác ơi, dừng lại, đừng rót!” Lửa cồn xanh nhạt nên nhìn tưởng tắt mà vẫn cháy. Cồn dễ bay hơi và rất dễ bắt lửa, rót vào là lửa bén ngược lên chai rồi bùng ra, gây bỏng nặng. Bác nên đậy chai, để ra xa và nướng bằng bếp điện hay bếp gas. Con thì đứng xa ra.', '“Please stop, do not pour!” An alcohol flame is pale blue, so it can look out while still burning. Ethanol evaporates and ignites easily: pour it in, and fire runs back up to the bottle and flares, causing bad burns. Close the bottle, move it away, and grill on an electric or gas stove. I also keep my distance.'),
            explain: q('Bác sĩ khoa bỏng khuyên không dùng cồn để nướng thức ăn. Nhiều ca bỏng nặng xảy ra đúng lúc rót thêm cồn khi lửa chưa tắt hẳn.', 'Burn doctors advise against grilling with alcohol. Many bad burns happen just when someone adds alcohol before the fire is fully out.')
          }
        ],
        mission: q('Cùng bố mẹ đọc nhãn một chai cồn hoặc nước rửa tay ở nhà. Con tìm tên chất (ethanol hay chất khác) và số % vol, rồi kiểm tra chai đã đậy kín, xa bếp và xa tầm tay em nhỏ chưa. Con chỉ đọc nhãn, không mở, không đốt, không nếm.', 'With a parent, read the label of a bottle of antiseptic or hand sanitiser at home. Find the substance (ethanol or another) and the % vol. Then check that it is closed, far from the stove and out of small children’s reach. Only read: do not open, burn or taste it.')
      },
      review: {
        cards: [
          { id: 'c9et-r1', front: q('Công thức phân tử và công thức cấu tạo của ethylic alcohol?', 'Molecular and structural formulas of ethylic alcohol?'), back: q('CTPT: C₂H₆O; CTCT thu gọn: CH₃–CH₂–OH (hay C₂H₅OH), có nhóm –OH đặc trưng.', 'Molecular: C₂H₆O; Structural: CH₃–CH₂–OH (C₂H₅OH), featuring the –OH group.') },
          { id: 'c9et-r2', front: q('Tính chất vật lí nổi bật của ethylic alcohol?', 'Key physical properties of ethylic alcohol?'), back: q('Chất lỏng không màu, mùi đặc trưng, vị cay, sôi 78,3 °C, D = 0,789 g/mL (20 °C), tan vô hạn trong nước.', 'Colorless liquid, distinct smell, b.p. 78.3 °C, D = 0.789 g/mL (20 °C), miscible in water.') },
          { id: 'c9et-r3', front: q('Độ cồn là gì? Cồn sát khuẩn thường có độ cồn bao nhiêu?', 'What is alcohol degree? What range is antiseptic?'), back: q('Số mL ethylic alcohol nguyên chất trong 100 mL dung dịch ở 20 °C. Cồn sát khuẩn: 60%–85% vol.', 'mL pure ethanol per 100 mL solution at 20 °C. Antiseptic range: 60%–85% vol.') },
          { id: 'c9et-r4', front: q('Viết phương trình cháy và phản ứng với Na của ethylic alcohol.', 'Write ethanol\'s combustion and sodium reaction equations.'), back: q('C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O (t°); 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂.', 'C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O; 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂.') },
          { id: 'c9et-r5', front: q('Hai cách điều chế ethylic alcohol?', 'Two ways to make ethylic alcohol?'), back: q('Lên men nguyên liệu chứa tinh bột (tinh bột → glucose → ethylic alcohol) và cộng nước vào ethylene (t°, H⁺).', 'Fermenting starch (starch → glucose → ethanol) and hydrating ethylene (heat, H⁺).') },
          { id: 'c9et-r6', front: q('Nêu các ứng dụng chính và tác hại của lạm dụng rượu bia.', 'Main uses of ethanol and harms of alcohol abuse?'), back: q('Ứng dụng: dung môi, sát khuẩn, xăng sinh học E5 và E10, điều chế acetic acid. Lạm dụng gây bệnh gan, dạ dày, thần kinh và tai nạn.', 'Uses: solvent, antiseptic, E5 and E10 fuel, making acetic acid. Abuse causes liver, stomach, nerve harm and accidents.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
