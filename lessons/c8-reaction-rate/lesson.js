/* [Gemini] Lô LO-4 — KHTN 8 KNTT, Chương I Bài 7 (Tốc độ phản ứng và chất xúc tác). Tự soạn 100%. */
/* Bản 3 (26/12/2026): trò đoán trước, phần Vì sao tách từng ý có lí do, mở bài mới. Nguồn, đọc ngày 26/12/2026:
 * - Que phát sáng trong nước ấm sáng nhất nhưng hết sớm nhất, trong nước đá mờ nhất và lâu hết nhất; không dùng nước sôi vì vỏ nhựa chảy:
 *   University of Akron, Light Stick Chemistry, https://uakron.edu/polymer/agpa-k12outreach/professional-development-modules/light-stick-chemistry
 * - Tốc độ tỉ lệ với số lần va chạm; đặc hơn thì nhiều hạt hơn trong một đơn vị thể tích; nóng hơn thì hạt có động năng lớn hơn:
 *   OpenStax Chemistry 2e, 12.5 Collision Theory, https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory
 * - Bột sắt phản ứng với acid nhanh hơn đinh sắt vì diện tích chạm acid lớn hơn; nhiệt độ, nồng độ, chất xúc tác:
 *   OpenStax Chemistry 2e, 12.2, https://openstax.org/books/chemistry-2e/pages/12-2-factors-affecting-reaction-rates
 * - Sợi thép (loại không mạ, giữ ướt) gỉ rất nhanh, cục sắt chỉ gỉ ở mặt ngoài: University of Illinois, Physics Van, https://van.physics.illinois.edu/ask/listing/879
 * - Bê tông đông cứng nhanh hơn khi nhiệt độ cao: NRMCA, CIP 12 Hot Weather Concreting, https://www.nrmca.org/wp-content/uploads/2021/01/12pr.pdf
 * - Chất xúc tác không bị tiêu hao; bộ xúc tác platinum-rhodium ở ống xả biến CO thành CO₂; enzyme là chất xúc tác:
 *   OpenStax Chemistry 2e, 12.7 Catalysis, https://openstax.org/books/chemistry-2e/pages/12-7-catalysis
 * - Khoai tây có enzyme catalase phân huỷ H₂O₂; mẫu khoai đun sôi dùng làm đối chứng vì enzyme hỏng khi đun:
 *   Cornell Institute for Biology Teachers, Catalase, https://prod.cibt.cornell.edu/labs_and_activities/images/Catalase.pdf */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /** Open test tube with a round bottom: cx = middle, y = rim, h = height, level = height of the liquid. */
  function tube(cx, y, h, level, fill) {
    var l = cx - 26, r = cx + 26, d = y + h;
    return '<path d="M' + l + ' ' + (d - level) + ' V' + (d - 26) + ' Q' + l + ' ' + d + ' ' + cx + ' ' + d + ' Q' + r + ' ' + d + ' ' + r + ' ' + (d - 26) + ' V' + (d - level) + ' Z" fill="' + fill + '"/>' +
      '<path d="M' + (l - 6) + ' ' + y + ' H' + l + ' V' + (d - 26) + ' Q' + l + ' ' + d + ' ' + cx + ' ' + d + ' Q' + r + ' ' + d + ' ' + r + ' ' + (d - 26) + ' V' + y + ' H' + (r + 6) + '" fill="none" stroke="#475569" stroke-width="3"/>';
  }
  function dots(list, cls) {
    return list.map(function (p) { return '<circle class="' + cls + '" cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>'; }).join('');
  }
  function nail(cx) {
    return '<g data-nail="1"><rect x="' + (cx - 3) + '" y="132" width="6" height="52" fill="#64748b"/><rect x="' + (cx - 9) + '" y="127" width="18" height="6" rx="2" fill="#475569"/><polygon points="' + (cx - 3) + ',184 ' + (cx + 3) + ',184 ' + cx + ',193" fill="#64748b"/></g>';
  }

  /* 1. Hook figure: two identical glow sticks, one in warm water, one in ice water; drawn equally bright, before the result */
  function glowCup(cx, fill) {
    return '<rect x="' + (cx - 58) + '" y="72" width="116" height="96" fill="' + fill + '"/><path d="M' + (cx - 60) + ' 44 V170 H' + (cx + 60) + ' V44" fill="none" stroke="#475569" stroke-width="3"/>' +
      '<g transform="translate(' + cx + ' 96) rotate(20)"><rect x="-13" y="-68" width="26" height="136" rx="13" fill="#bbf7d0"/><rect class="stick" x="-8" y="-62" width="16" height="124" rx="8" fill="#4ade80" stroke="#15803d" stroke-width="2"/></g>';
  }
  function ice(x, y) { return '<rect x="' + x + '" y="' + y + '" width="24" height="24" rx="5" fill="#ffffff" stroke="#38bdf8" stroke-width="2.5"/>'; }
  var picHook = card(
    glowCup(105, '#ffedd5') + '<path d="M50,34 q-8,-8 0,-16 M66,34 q-8,-8 0,-16" fill="none" stroke="#fb923c" stroke-width="3" stroke-linecap="round"/>' +
    glowCup(295, '#dbeafe') + ice(240, 76) + ice(324, 82) + ice(240, 112) +
    T(105, 202, 'Nước ấm', 'Warm water', { size: 23, weight: 700, fill: '#c2410c' }) + T(295, 202, 'Nước đá', 'Ice water', { size: 23, weight: 700, fill: '#0369a1' }),
    240
  );

  /* 1b. Why chain 2: the same iron nail in 0.2 M HCl (3 bubbles) and 2 M HCl (9 bubbles) */
  var picNails = card(
    tube(106, 22, 180, 106, '#dbeafe') + nail(106) + dots([[92, 168], [120, 148], [94, 122]], 'bubble-low') +
    tube(294, 22, 180, 106, '#dbeafe') + nail(294) + dots([[280, 178], [308, 170], [279, 158], [308, 150], [281, 138], [307, 130], [280, 118], [308, 111], [294, 107]], 'bubble-high') +
    T(106, 230, 'HCl 0,2 M', '0.2 M HCl', { size: 23, weight: 700, fill: '#0369a1' }) +
    T(294, 230, 'HCl 2 M', '2 M HCl', { size: 23, weight: 700, fill: '#0369a1' }),
    268
  );

  /* 2. Why chain 1: Fast (alcohol burner) vs Slow (rusty iron nail) */
  var picFastSlow = card(
    '<rect x="14" y="14" width="178" height="196" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    /* Alcohol lamp */
    '<path d="M84,124 H122 L130,144 H76 Z" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
    '<rect x="96" y="114" width="14" height="10" fill="#94a3b8"/>' +
    '<path d="M103 42 C118 64, 126 84, 114 106 C108 115, 98 115, 92 106 C80 84, 88 64, 103 42 Z" fill="#f97316"/>' +
    '<path d="M103 66 C110 78, 114 90, 108 100 C105 105, 101 105, 98 100 C92 90, 96 78, 103 66 Z" fill="#fde047"/>' +
    T(103, 172, 'Cháy: nhanh', 'Burning: fast', { size: 22, weight: 700, fill: '#c2410c' }) +
    '<rect x="208" y="14" width="178" height="196" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    '<rect x="256" y="84" width="82" height="20" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="2"/>' +
    '<circle cx="278" cy="94" r="7" fill="#b45309" opacity="0.85"/>' +
    '<circle cx="310" cy="94" r="8" fill="#b45309" opacity="0.85"/>' +
    T(297, 172, 'Sắt gỉ: chậm', 'Rust: slow', { size: 22, weight: 700, fill: '#475569' }),
    224
  );

  /* 3. Key point 2: Concentration & Temperature */
  var picConcTemp = card(
    '<rect x="14" y="14" width="178" height="196" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    '<path d="M62,48 V126 H144 V48" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>' +
    '<circle cx="84" cy="76" r="7" fill="#2563eb"/><circle cx="116" cy="68" r="7" fill="#2563eb"/>' +
    '<circle cx="128" cy="96" r="7" fill="#2563eb"/><circle cx="92" cy="108" r="7" fill="#2563eb"/>' +
    '<circle cx="112" cy="106" r="7" fill="#2563eb"/>' +
    T(103, 168, '↑ Nồng độ', '↑ Conc.', { size: 23, weight: 700, fill: '#1d4ed8' }) +
    '<rect x="208" y="14" width="178" height="196" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>' +
    '<circle cx="264" cy="76" r="9" fill="#ef4444"/><line x1="274" y1="76" x2="314" y2="76" stroke="#dc2626" stroke-width="3"/>' +
    '<polygon points="314,70 326,76 314,82" fill="#dc2626"/>' +
    '<circle cx="322" cy="108" r="9" fill="#ef4444"/><line x1="312" y1="108" x2="272" y2="108" stroke="#dc2626" stroke-width="3"/>' +
    '<polygon points="272,102 260,108 272,114" fill="#dc2626"/>' +
    T(297, 168, '↑ Nhiệt độ', '↑ Temp.', { size: 23, weight: 700, fill: '#b91c1c' }),
    224
  );

  /* 4. Key point 3: Surface area — 1 whole lump vs 4 crushed pieces of 1 g CaCO3; 56 x 56 = 4 x (28 x 28) */
  var picSurface = card(
    '<rect x="14" y="14" width="178" height="196" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    '<rect class="piece-whole" x="75" y="52" width="56" height="56" rx="6" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/>' +
    T(103, 162, 'Viên 1 g', '1 g lump', { size: 23, weight: 700, fill: '#334155' }) +
    '<rect x="208" y="14" width="178" height="196" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    '<rect class="piece-crushed" x="260" y="46" width="28" height="28" rx="4" fill="#94a3b8" stroke="#15803d" stroke-width="2"/>' +
    '<rect class="piece-crushed" x="302" y="46" width="28" height="28" rx="4" fill="#94a3b8" stroke="#15803d" stroke-width="2"/>' +
    '<rect class="piece-crushed" x="260" y="84" width="28" height="28" rx="4" fill="#94a3b8" stroke="#15803d" stroke-width="2"/>' +
    '<rect class="piece-crushed" x="302" y="84" width="28" height="28" rx="4" fill="#94a3b8" stroke="#15803d" stroke-width="2"/>' +
    T(297, 162, 'Nghiền 1 g', '1 g crushed', { size: 23, weight: 700, fill: '#15803d' }),
    224
  );

  /* 5. Why chain 5: Lab balance, 2.0 g of black MnO2 before and after the H2O2 reaction (no verbatim answer leak) */
  function scale(cx, vi, en) {
    return '<path data-mno2="1" d="M' + (cx - 26) + ' 62 Q' + cx + ' 34 ' + (cx + 26) + ' 62 Z" fill="#1f2937"/><rect x="' + (cx - 44) + '" y="62" width="88" height="8" rx="3" fill="#94a3b8"/>' +
      '<rect x="' + (cx - 60) + '" y="74" width="120" height="62" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
      T(cx, 102, '2,0 g', '2.0 g', { size: 23, weight: 700, fill: '#0f172a' }) + T(cx, 164, vi, en, { size: 23, weight: 700, fill: '#334155' });
  }
  var picCatalyst = card(
    scale(76, 'Trước', 'Before') + scale(324, 'Sau', 'After') +
    tube(200, 16, 124, 70, '#e0f2fe') + '<path data-mno2="1" d="M181 130 Q200 116 219 130 Q212 139 200 139 Q188 139 181 130 Z" fill="#1f2937"/>' +
    dots([[188, 110], [204, 102], [214, 112], [192, 90], [208, 84]], 'bubble-o2') +
    T(200, 166, 'H₂O₂', 'H₂O₂', { size: 23, weight: 700, fill: '#0369a1' }) +
    T(200, 218, 'Lọc, sấy rồi cân lại', 'Filter, dry, weigh again', { size: 23, weight: 700, fill: '#0f766e' }),
    254
  );

  /* 3b. Why chain 3: slow and fast particles (arrow length = speed) above concrete that sets slowly or fast */
  function mover(x, y, len, color) { return '<circle cx="' + x + '" cy="' + y + '" r="8" fill="' + color + '"/><path class="speed" data-len="' + len + '" d="M' + (x + 11) + ',' + y + ' h' + len + ' m-7,-6 l7,6 l-7,6" fill="none" stroke="' + color + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function weather(x, fill, edge, color, len, top, vi, en) {
    return '<rect x="' + x + '" y="14" width="178" height="214" rx="10" fill="' + fill + '" stroke="' + edge + '" stroke-width="2"/>' +
      '<rect x="' + (x + 15) + '" y="28" width="12" height="78" rx="6" fill="#ffffff" stroke="#475569" stroke-width="2"/><rect x="' + (x + 19) + '" y="' + top + '" width="4" height="' + (112 - top) + '" fill="#dc2626"/><circle cx="' + (x + 21) + '" cy="114" r="10" fill="#dc2626"/>' +
      mover(x + 56, 42, len, color) + mover(x + 82, 72, len, color) + mover(x + 52, 102, len, color) +
      '<path d="M' + (x + 14) + ',136 H' + (x + 164) + ' V164 H' + (x + 14) + ' Z" fill="#94a3b8" stroke="#475569" stroke-width="2"/><g fill="#64748b"><circle cx="' + (x + 38) + '" cy="150" r="4"/><circle cx="' + (x + 72) + '" cy="145" r="3"/><circle cx="' + (x + 104) + '" cy="154" r="4"/><circle cx="' + (x + 140) + '" cy="147" r="3"/></g>' +
      T(x + 89, 192, vi, en, { size: 23, weight: 700, fill: color });
  }
  var picHeat = card(weather(14, '#eff6ff', '#2563eb', '#1d4ed8', 16, 84, 'Lâu cứng', 'Sets slowly') + weather(208, '#fef2f2', '#dc2626', '#b91c1c', 56, 44, 'Mau cứng', 'Sets fast'), 242);

  /* 4b. Why chain 4: a 2 cm cube (6 × 4 = 24 cm²) cut into eight 1 cm cubes (8 × 6 = 48 cm²); 30 px = 1 cm */
  function cube(x, y, a, cls) {
    var k = a * 0.4;
    return '<g class="' + cls + '"><rect x="' + x + '" y="' + y + '" width="' + a + '" height="' + a + '" fill="#94a3b8" stroke="#334155" stroke-width="2"/>' +
      '<path d="M' + x + ',' + y + ' L' + (x + k) + ',' + (y - k) + ' H' + (x + a + k) + ' L' + (x + a) + ',' + y + ' Z" fill="#cbd5e1" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M' + (x + a) + ',' + y + ' L' + (x + a + k) + ',' + (y - k) + ' V' + (y + a - k) + ' L' + (x + a) + ',' + (y + a) + ' Z" fill="#64748b" stroke="#334155" stroke-width="2" stroke-linejoin="round"/></g>';
  }
  var small = [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return cube(196 + (i % 4) * 48, i < 4 ? 50 : 104, 30, 'cube-small'); }).join('');
  var picCubes = card(
    cube(46, 68, 60, 'cube-big') + '<path d="M146,92 H176 m-10,-8 l10,8 l-10,8" fill="none" stroke="#64748b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + small +
    T(88, 170, '1 khối 2 cm', '1 cube, 2 cm', { size: 23, weight: 700, fill: '#334155' }) + T(288, 170, '8 khối 1 cm', '8 cubes, 1 cm', { size: 23, weight: 700, fill: '#334155' }) +
    T(88, 228, '24 cm²', '24 cm²', { size: 25, weight: 800, fill: '#b45309' }) + T(288, 228, '48 cm²', '48 cm²', { size: 25, weight: 800, fill: '#15803d' }),
    246
  );

  /* 5b. Why chain 6: exhaust pipe with a catalyst box: CO goes in, CO₂ comes out */
  function cell(x, y) { return '<path d="M' + x + ',' + y + ' h20 v20 h-20 Z"/>'; }
  var picExhaust = card(
    '<rect x="10" y="84" width="118" height="28" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><rect x="272" y="84" width="118" height="28" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>' +
    '<rect x="128" y="48" width="144" height="100" rx="18" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>' +
    '<g fill="#ffffff" stroke="#b45309" stroke-width="2">' + [150, 170, 190, 210, 230].map(function (x) { return cell(x, 68) + cell(x, 88) + cell(x, 108); }).join('') + '</g>' +
    '<path d="M36,98 H96 m-10,-8 l10,8 l-10,8" fill="none" stroke="#b91c1c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M300,98 H360 m-10,-8 l10,8 l-10,8" fill="none" stroke="#15803d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    T(68, 64, 'CO', 'CO', { size: 25, weight: 800, fill: '#b91c1c' }) + T(332, 64, 'CO₂', 'CO₂', { size: 25, weight: 800, fill: '#15803d' }) +
    T(200, 182, 'Hộp chất xúc tác', 'Catalyst box', { size: 23, weight: 700, fill: '#92400e' }),
    222
  );

  /* 5c. Why chain 6: the same small heap of catalyst serves one tube after another */
  function mini(cx) { return tube(cx, 20, 120, 76, '#e0f2fe') + '<path data-mno2="1" d="M' + (cx - 15) + ' 134 Q' + cx + ' 122 ' + (cx + 15) + ' 134 Q' + cx + ' 142 ' + (cx - 15) + ' 134 Z" fill="#1f2937"/>' + dots([[cx - 10, 112], [cx + 8, 104], [cx - 6, 90], [cx + 11, 82]], 'bubble-o2'); }
  function next(x) { return '<path d="M' + x + ',92 h40 m-10,-8 l10,8 l-10,8" fill="none" stroke="#64748b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'; }
  var picReuse = card(mini(70) + next(114) + mini(200) + next(244) + mini(330) +
    T(200, 176, 'Vẫn chút bột đen ấy', 'The same black powder', { size: 23, weight: 700, fill: '#334155' }), 218);

  /* 6. Summary map */
  var picSummary = card(
    '<rect x="12" y="12" width="376" height="62" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 38, '4 yếu tố tốc độ phản ứng', '4 reaction rate factors', { size: 23, weight: 800, fill: '#1d4ed8' }) +
    '<rect x="12" y="86" width="182" height="184" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    T(103, 114, '↑ Nồng độ', '↑ Concentration', { size: 23, weight: 700, fill: '#1d4ed8' }) +
    T(103, 172, '↑ Nhiệt độ', '↑ Temperature', { size: 23, weight: 700, fill: '#b91c1c' }) +
    T(103, 230, '↑ Diện tích', '↑ Surface area', { size: 23, weight: 700, fill: '#334155' }) +
    '<rect x="206" y="86" width="182" height="184" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    '<path data-mno2="1" d="M264 142 Q297 104 330 142 Z" fill="#1f2937"/>' +
    T(297, 172, 'Chất xúc tác', 'Catalyst', { size: 22, weight: 700, fill: '#92400e' }) +
    T(297, 230, 'Không hao', 'Not used up', { size: 23, weight: 700, fill: '#334155' }),
    284
  );

  /* 7. Connect figure linking p8-thermal-energy: same tablets, cold and hot water; no moving particles, they are the answer */
  function cup(cx, fill, top) {
    return '<rect x="' + (cx - 58) + '" y="76" width="116" height="86" fill="' + fill + '"/><path d="M' + (cx - 60) + ' 40 V164 H' + (cx + 60) + ' V40" fill="none" stroke="#475569" stroke-width="3"/>' +
      '<rect x="' + (cx + 31) + '" y="52" width="10" height="82" rx="5" fill="#ffffff" stroke="#475569" stroke-width="2"/><circle cx="' + (cx + 36) + '" cy="140" r="9" fill="#dc2626"/><rect class="thermo-level" x="' + (cx + 34) + '" y="' + top + '" width="4" height="' + (140 - top) + '" fill="#dc2626"/>' +
      '<rect class="tablet" x="' + (cx - 34) + '" y="144" width="38" height="14" rx="5" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>';
  }
  var picConnect = card(
    cup(100, '#dbeafe', 112) + cup(300, '#fee2e2', 66) +
    T(100, 194, 'Nước lạnh', 'Cold water', { size: 23, weight: 700, fill: '#1d4ed8' }) + T(300, 194, 'Nước nóng', 'Hot water', { size: 23, weight: 700, fill: '#b91c1c' }),
    232
  );

  root.KL.registerLesson({
    id: 'c8-reaction-rate',
    version: 3,
    minutes: 30,
    summary: {
      vi: 'Vì sao viên C sủi tan nhanh hơn trong nước nóng, còn củi chẻ nhỏ lại dễ bén lửa hơn khúc gỗ to?',
      en: 'Why does an effervescent tablet dissolve faster in hot water, and split wood catch fire faster than a whole log?'
    },
    terms: [
      { vi: 'tốc độ phản ứng', en: 'reaction rate' },
      { vi: 'diện tích bề mặt tiếp xúc', en: 'contact surface area' },
      { vi: 'chất xúc tác', en: 'catalyst' },
      { vi: 'enzyme xúc tác sinh học', en: 'biological enzyme catalyst' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Yếu tố ảnh hưởng tốc độ phản ứng', en: 'What changes reaction rate' }, url: 'https://www.youtube.com/watch?v=kWnZU-MY6h0' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-17', title: { vi: 'Bài giảng tốc độ phản ứng và xúc tác', en: 'Lesson on reaction rate and catalysts' }, url: 'https://www.youtube.com/watch?v=TU3cBB3146g' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Chất xúc tác trong đời sống', en: 'Catalysts in everyday life' }, url: 'https://www.youtube.com/watch?v=jMckAJDra7Q' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tốc độ phản ứng hoá học và bốn yếu tố ảnh hưởng', en: 'Rates of reaction concentration temperature surface area catalyst' },
        url: 'https://www.youtube.com/results?search_query=rates+of+reaction+concentration+temperature+surface+area+catalyst+middle+school'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Chất xúc tác hoạt động như thế nào', en: 'How catalysts speed up chemical reactions explained' },
        url: 'https://www.youtube.com/results?search_query=how+catalysts+speed+up+chemical+reactions+explained'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Hai que phát sáng giống hệt nhau được bẻ cho sáng cùng lúc. Một que thả vào cốc nước ấm, một que thả vào cốc nước đá.',
          en: 'Two identical glow sticks are snapped at the same moment. One goes into a cup of warm water, the other into a cup of ice water.'
        },
        prompt: {
          vi: 'Que nào hết sáng trước?',
          en: 'Which stick stops glowing first?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Hai que phát sáng giống nhau vừa được thả vào hai cốc: một cốc nước ấm, một cốc nước đá.',
            en: 'Two identical glow sticks just placed in two cups: one of warm water, one of ice water.'
          }
        },
        options: [
          { text: { vi: 'Que trong nước ấm', en: 'The one in warm water' } },
          { text: { vi: 'Que trong nước đá', en: 'The one in ice water' } },
          { text: { vi: 'Hai que tắt cùng lúc', en: 'Both at the same time' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Que trong nước ấm sáng hơn nhưng tắt trước. Ánh sáng đến từ một phản ứng hoá học trong que. Ở chỗ ấm, phản ứng chạy nhanh hơn nên các chất trong que hết sớm hơn.',
          en: 'The stick in warm water is brighter but goes out first. The light comes from a chemical reaction inside. In the warm, the reaction runs faster, so the chemicals run out sooner.'
        }
      },
      explore: {
        intro: {
          vi: 'Mỗi câu có hai cốc A và B, giống nhau mọi thứ trừ điều ghi trong câu. Con đoán cốc nào sủi bọt nhanh hơn, rồi bọt khí mới hiện ra.',
          en: 'Each case has two cups, A and B, alike in everything except what the case says. Guess which one fizzes faster; only then do the bubbles appear.'
        },
        widget: 'c8-reaction-rate/rate-lab',
        tasks: [
          { id: 't-conc', text: { vi: 'Trò Đặc, loãng, nóng, lạnh: con đoán đúng ngay lần đầu 4 câu.', en: 'Strong, weak, hot, cold: get 4 cases right on the first guess.' }, auto: true },
          { id: 't-surface', text: { vi: 'Trò Chia nhỏ: con đoán đúng ngay lần đầu 4 câu.', en: 'Cut it up: get 4 cases right on the first guess.' }, auto: true },
          { id: 't-cat', text: { vi: 'Trò Chất xúc tác: con đoán đúng ngay lần đầu 4 câu.', en: 'Catalyst: get 4 cases right on the first guess.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Tốc độ phản ứng cho biết phản ứng nhanh hay chậm. Con so lượng khí hay kết tủa hiện ra trong cùng một phút.', en: 'Reaction rate tells how fast or slow a reaction is. Compare how much gas or precipitate appears in the same minute.' },
                alt: { vi: 'Ô trái: đèn cồn đang cháy, ghi nhanh. Ô phải: thanh sắt có vết gỉ, ghi chậm.', en: 'Left panel: a burning alcohol lamp, labelled fast. Right panel: an iron bar with rust spots, labelled slow.' },
                svg: picFastSlow
              },
              {
                text: { vi: 'Acid đặc hơn có nhiều hạt hơn trong cùng thể tích, nên chạm vào đinh sắt nhiều lần hơn và phản ứng nhanh hơn.', en: 'A more concentrated acid has more particles in the same volume, so they hit the iron nail more often and react faster.' },
                alt: { vi: 'Hai ống nghiệm hở miệng, mỗi ống có một đinh sắt như nhau: ống HCl 0,2 M có 3 bọt khí, ống HCl 2 M có 9 bọt khí.', en: 'Two open test tubes, each with the same kind of iron nail: the 0.2 M HCl tube has 3 bubbles, the 2 M HCl tube has 9 bubbles.' },
                svg: picNails
              },
              {
                text: { vi: 'Nóng lên thì các hạt chuyển động nhanh hơn, nên phản ứng nhanh hơn. Vì thế trời nóng, bê tông mau đông cứng hơn.', en: 'When it is hotter, particles move faster, so reactions run faster. That is why concrete sets sooner on a hot day.' },
                alt: { vi: 'Bên mát: các hạt có mũi tên ngắn, bê tông lâu cứng. Bên nóng: các hạt có mũi tên dài, bê tông mau cứng.', en: 'Cool side: particles with short arrows, concrete sets slowly. Hot side: particles with long arrows, concrete sets fast.' },
                svg: picHeat
              },
              {
                text: { vi: 'Chia nhỏ chất rắn làm tăng diện tích bề mặt tiếp xúc nên phản ứng nhanh hơn. Sợi thép ướt gỉ nhanh hơn đinh.', en: 'Cutting a solid up increases its contact surface area, so it reacts faster. Wet steel wool rusts faster than a nail.' },
                alt: { vi: 'Một khối cạnh 2 cm có 24 cm² bề mặt; cắt thành 8 khối cạnh 1 cm thì có 48 cm².', en: 'A 2 cm cube has 24 cm² of surface; cut into 8 cubes of 1 cm it has 48 cm².' },
                svg: picCubes
              },
              {
                text: { vi: 'Chất xúc tác làm phản ứng nhanh hơn. Thầy cô cho 2,0 g MnO₂ vào H₂O₂, khí thoát nhanh, cân lại vẫn 2,0 g.', en: 'A catalyst makes a reaction faster. A teacher adds 2.0 g of MnO₂ to H₂O₂: gas comes fast, and it still weighs 2.0 g.' },
                alt: { vi: 'Hai cân đều chỉ 2,0 g bột MnO₂ màu đen, trước và sau thí nghiệm với H₂O₂.', en: 'Two scales both show 2.0 g of black MnO₂ powder, before and after the experiment with H₂O₂.' },
                svg: picCatalyst
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**"Chất xúc tác tự tạo ra sản phẩm."** Sai. MnO₂ để một mình không sinh ra khí oxygen. Nó chỉ giúp H₂O₂ phân huỷ nhanh hơn.',
              en: '**"A catalyst makes the product itself."** Wrong. MnO₂ on its own gives no oxygen. It only helps H₂O₂ break down faster.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn:** Đèn cồn, đốt than trong oxygen, H₂O₂ với MnO₂, acid HCl chỉ thầy cô làm. Con không bao giờ tự đun hay tự trộn hoá chất.',
              en: '**Safety:** Alcohol lamps, burning charcoal in oxygen, H₂O₂ with MnO₂, and HCl are for the teacher only. Never heat or mix chemicals on your own.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'c8rr-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Thầy cô lọc lấy bột MnO₂ sau thí nghiệm phân huỷ H₂O₂, sấy khô rồi cho vào ống H₂O₂ mới thì khí vẫn thoát ra rất nhanh. Điều này chứng tỏ điều gì về MnO₂?',
                en: 'The teacher filters and dries MnO₂ after an H₂O₂ lab, adds it to fresh H₂O₂, and it fizzes fast again. What does this prove about MnO₂?'
              },
              explain: {
                vi: 'MnO₂ là chất xúc tác: nó làm tăng tốc độ phản ứng nhưng không bị biến đổi thành chất khác nên có thể dùng lại.',
                en: 'MnO₂ is a catalyst: it speeds up the reaction without turning into another substance, so it can be reused.'
              },
              options: [
                {
                  text: { vi: 'Không biến đổi thành chất khác sau phản ứng', en: 'Does not turn into another substance afterward' },
                  feedback: { vi: 'Chất xúc tác giữ nguyên tính chất hoá học nên vẫn xúc tác tiếp được.', en: 'A catalyst keeps its chemical properties, so it can catalyse again.' },
                  correct: true
                },
                {
                  text: { vi: 'Chuyển hoá hết thành khí O₂ và nước', en: 'Turns completely into oxygen gas and water' },
                  feedback: { vi: 'Nếu MnO₂ thành khí và nước hết thì thầy cô còn lọc được bột nào để dùng tiếp?', en: 'If MnO₂ had all become gas and water, what powder could the teacher filter out and use again?' }
                },
                {
                  text: { vi: 'Chỉ có tác dụng đúng một lần rồi mất hẳn tính chất', en: 'Works only a single time and loses all activity' },
                  feedback: { vi: 'Con đọc lại đề: ở lần dùng thứ hai, khí thoát ra nhanh hay chậm?', en: 'Read the question again: the second time it was used, did the gas come fast or slowly?' }
                }
              ]
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Vì không bị dùng hết, một ít chất xúc tác có thể dùng đi dùng lại cho rất nhiều chất phản ứng.', en: 'Because it is not used up, a little catalyst can be used again and again for a lot of reactant.' },
                alt: { vi: 'Ba ống nghiệm nối tiếp nhau, ống nào cũng sủi bọt nhờ cùng một chút bột đen.', en: 'Three test tubes one after another, each fizzing with the same small heap of black powder.' },
                svg: picReuse
              },
              {
                text: { vi: 'Ống xả ô tô có hộp chứa platinum làm chất xúc tác, giúp khí CO độc biến thành CO₂ nhanh hơn.', en: 'A car exhaust has a box with platinum as a catalyst, which helps poisonous CO turn into CO₂ faster.' },
                alt: { vi: 'Ống xả có hộp chất xúc tác ở giữa: khí CO đi vào, khí CO₂ đi ra.', en: 'An exhaust pipe with a catalyst box in the middle: CO goes in, CO₂ comes out.' },
                svg: picExhaust
              }
            ]
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: {
            vi: 'Sơ đồ 4 yếu tố làm tăng tốc độ phản ứng: nồng độ, nhiệt độ, diện tích tiếp xúc và chất xúc tác.',
            en: 'Summary map of the 4 factors increasing reaction rate: concentration, temperature, surface area, and catalyst.'
          }
        },
        keyPoints: [
          { text: { vi: 'Tốc độ phản ứng đặc trưng cho sự nhanh hay chậm của phản ứng.', en: 'Reaction rate describes how fast or slow a reaction occurs.' }, svg: picFastSlow, alt: { vi: 'Đốt cồn nhanh và sắt gỉ chậm.', en: 'Fast alcohol burning vs slow iron rusting.' } },
          { text: { vi: 'Tăng nồng độ hoặc tăng nhiệt độ làm phản ứng nhanh hơn.', en: 'Higher concentration or temperature makes reactions faster.' }, svg: picConcTemp, alt: { vi: 'Tăng nồng độ và tăng nhiệt độ.', en: 'Higher concentration and higher temperature.' } },
          { text: { vi: 'Nghiền nhỏ chất rắn làm tăng diện tích bề mặt tiếp xúc.', en: 'Crushing a solid increases its contact surface area.' }, svg: picSurface, alt: { vi: '1 g viên lớn và 1 g nghiền thành 4 mảnh nhỏ.', en: '1 g lump vs 1 g crushed into 4 pieces.' } },
          { text: { vi: 'Chất xúc tác tăng tốc độ và giữ nguyên khối lượng, tính chất.', en: 'A catalyst speeds reactions while keeping its mass and properties.' }, svg: picCatalyst, alt: { vi: 'Hai cân đều chỉ 2,0 g bột MnO₂ màu đen, trước và sau thí nghiệm với H₂O₂.', en: 'Two scales both show 2.0 g of black MnO₂ powder, before and after the experiment with H₂O₂.' } }
        ],
        links: [
          {
            lesson: 'c8-reactions',
            note: {
              vi: 'Bài Phản ứng hoá học giúp con nhận ra khi nào có chất mới. Bài này xem phản ứng đó xảy ra nhanh hay chậm.',
              en: 'Chemical Reactions helps you spot when a new substance forms. This lesson looks at how fast that happens.'
            }
          },
          {
            lesson: 'p8-thermal-energy',
            note: {
              vi: 'Bài Nhiệt năng (Vật lí 8) cho biết các hạt chuyển động thế nào khi nhiệt độ đổi. Dùng ý đó cho câu viên C sủi.',
              en: 'Thermal Energy (Physics 8) shows how particles move when temperature changes. Use that idea in the tablet question.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c8rr-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với bài Nhiệt năng: cô thả hai viên C sủi giống nhau vào cốc nước lạnh và cốc nước nóng. Viên trong nước nóng tan hết trước. Trong cốc nóng có gì khác?',
              en: 'Link to Thermal Energy: a teacher drops identical effervescent tablets into cold and hot water. The one in hot water finishes first. What is different in the hot cup?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Hai viên C sủi giống nhau trong cốc nước lạnh và cốc nước nóng, mỗi cốc có nhiệt kế.',
                en: 'Two identical effervescent tablets in cold water and hot water, each cup with a thermometer.'
              }
            },
            explain: {
              vi: 'Nhiệt độ cao làm các hạt chuyển động nhanh, va chạm mạnh và nhiều lần hơn nên phản ứng nhanh hơn. Viên C sủi là thuốc bổ, chỉ dùng khi người lớn đưa.',
              en: 'Higher temperature makes particles move faster and collide harder and more often, so the reaction is faster. Effervescent tablets are a supplement: only take one an adult gives you.'
            },
            options: [
              {
                text: { vi: 'Các hạt va chạm mạnh và nhiều lần hơn', en: 'Particles collide harder and more often' },
                correct: true,
                feedback: { vi: 'Nước nóng có các hạt chuyển động nhanh hơn, nên chất trong viên gặp nhau phản ứng nhanh hơn.', en: 'Particles move faster in hot water, so the substances in the tablet meet and react sooner.' }
              },
              {
                text: { vi: 'Nước nóng trở thành một chất xúc tác', en: 'Hot water has turned into a catalyst' },
                feedback: { vi: 'Cốc lạnh cũng là nước như thế. Cái khác nhau là nhiệt độ, không phải thêm chất mới.', en: 'The cold cup holds the same water. What differs is the temperature, not a new substance.' }
              },
              {
                text: { vi: 'Viên C có nhiều chất để phản ứng hơn', en: 'The tablet holds more stuff to react' },
                feedback: { vi: 'Hai viên giống nhau nên lượng chất bằng nhau; chỉ thời gian phản ứng khác nhau.', en: 'The tablets are identical, so the amounts are equal; only the time taken differs.' }
              }
            ]
          },
          {
            id: 'c8rr-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Thầy cô cho 2 g bột và 2 g viên CaCO₃ vào hai cốc HCl dư. Sau 1 phút, cốc bột thu 200 mL khí, cốc viên thu 100 mL. Lan nói bột cho tổng lượng khí gấp đôi. Lan sai ở đâu?',
              en: 'A teacher puts 2 g of powdered and 2 g of lump CaCO₃ into excess HCl. After 1 minute the powder has given 200 mL of gas, the lumps 100 mL. Lan says powder makes twice the total gas. What is her mistake?'
            },
            explain: {
              vi: 'Bột có diện tích tiếp xúc lớn hơn nên lúc 1 phút nhiều khí hơn. Nhưng cả hai đều có 2 g CaCO₃ và HCl dư, nên khi phản ứng xong tổng lượng khí bằng nhau.',
              en: 'Powder has more contact area, so it is ahead at 1 minute. But both start with 2 g of CaCO₃ and excess HCl, so the total gas is the same in the end.'
            },
            options: [
              {
                text: { vi: 'Lấy lượng khí lúc 1 phút làm tổng lượng khí', en: 'Taking the gas at 1 minute as the total' },
                correct: true,
                feedback: { vi: 'Lúc 1 phút, cốc viên vẫn đang sủi. Khi cả hai phản ứng hết, lượng khí bằng nhau.', en: 'At 1 minute the lumps are still fizzing. Once both have finished, the gas is equal.' }
              },
              {
                text: { vi: 'Quên rằng dạng viên mới sủi bọt nhanh hơn', en: 'Forgetting that lumps fizz faster than powder' },
                feedback: { vi: 'Số đo cho thấy ngược lại: sau 1 phút cốc bột có nhiều khí hơn, tức là nhanh hơn.', en: 'The readings show the opposite: powder made more gas in 1 minute, so it is faster.' }
              },
              {
                text: { vi: 'Đo sai, vì hai cốc lúc nào cũng nhiều khí như nhau', en: 'Misreading, as both always hold equal gas' },
                feedback: { vi: 'Con nhìn lại hai số đo: 200 mL và 100 mL. Lúc đó hai cốc có nhiều khí như nhau không?', en: 'Look at the two readings again: 200 mL and 100 mL. Did both cups hold equal gas then?' }
              }
            ]
          },
          {
            id: 'c8rr-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Trong thí nghiệm do thầy cô thực hiện, đưa que than đang cháy dở vào bình khí oxygen tinh khiết thì than bùng sáng hơn ngoài không khí là do yếu tố nào?',
              en: 'In a teacher-led demo, a glowing charcoal piece burns brighter and faster in a jar of pure oxygen than in air because of which factor?'
            },
            explain: {
              vi: 'Trong bình oxygen, nồng độ khí oxygen cao hơn nhiều so với ngoài không khí nên tốc độ phản ứng cháy tăng mạnh.',
              en: 'Oxygen concentration inside the jar is much higher than in air, making combustion much faster.'
            },
            options: [
              {
                text: { vi: 'Nồng độ khí oxygen trong bình cao hơn nhiều', en: 'Oxygen concentration in the jar is much higher' },
                correct: true,
                feedback: { vi: 'Oxygen là chất phản ứng. Tăng nồng độ chất phản ứng làm tăng tốc độ phản ứng.', en: 'Oxygen is a reactant. A higher reactant concentration increases the reaction rate.' }
              },
              {
                text: { vi: 'Khí oxygen đóng vai trò là chất xúc tác', en: 'Oxygen gas is acting as a catalyst here' },
                feedback: { vi: 'Oxygen là chất phản ứng: nó bị dùng để tạo CO₂. Chất xúc tác thì không bị dùng đi.', en: 'Oxygen is a reactant: it is used up to make CO₂. A catalyst is not used up.' }
              },
              {
                text: { vi: 'Nhiệt độ trong bình kín cao sẵn hơn ngoài không khí', en: 'The closed jar starts much warmer than outside air' },
                feedback: { vi: 'Bình để trong phòng nên lúc đầu không nóng hơn không khí xung quanh.', en: 'The jar stands in the room, so at first it is no warmer than the air around it.' }
              }
            ]
          },
          {
            id: 'c8rr-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: {
              vi: 'Hai phần H₂O₂ như nhau. Phần 1 để rất lâu mới phân huỷ hết, sinh 0,5 g oxygen. Thầy cô thêm 0,2 g MnO₂ vào phần 2, vài phút là phân huỷ hết. Phần 2 sinh bao nhiêu gam oxygen?',
              en: 'Two portions of H₂O₂ are identical. Portion 1 takes ages to break down fully, giving 0.5 g of oxygen. A teacher adds 0.2 g of MnO₂ to portion 2, which finishes in minutes. How many grams of oxygen does portion 2 give?'
            },
            answer: 0.5,
            unit: { vi: 'g', en: 'g' },
            commonErrors: [
              { value: 0.7, feedback: { vi: 'Con cộng thêm 0,2 g MnO₂. MnO₂ không biến thành khí oxygen.', en: 'You added the 0.2 g of MnO₂. MnO₂ does not turn into oxygen gas.' } },
              { value: 0.3, feedback: { vi: 'Con trừ đi 0,2 g MnO₂. MnO₂ không lấy bớt oxygen.', en: 'You took away the 0.2 g of MnO₂. MnO₂ does not use up any oxygen.' } },
              { value: 1, feedback: { vi: 'Nhanh hơn không có nghĩa là nhiều hơn. Lượng H₂O₂ ban đầu có thay đổi không?', en: 'Faster does not mean more. Did the starting amount of H₂O₂ change?' } }
            ],
            wrongFeedback: {
              vi: 'Khí oxygen sinh ra từ chất nào? Con so lượng chất đó ở hai phần.',
              en: 'Which substance does the oxygen come from? Compare its amount in the two portions.'
            },
            explain: {
              vi: 'Oxygen sinh ra từ H₂O₂. Hai phần có cùng lượng H₂O₂ và đều phân huỷ hết nên cùng cho 0,5 g. MnO₂ chỉ làm phản ứng xong sớm hơn.',
              en: 'The oxygen comes from H₂O₂. Both portions hold the same amount and break down fully, so both give 0.5 g. MnO₂ only makes it finish sooner.'
            }
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng 4 yếu tố tốc độ phản ứng vào nấu nướng, bảo quản thực phẩm, nung vôi và sinh học.',
          en: 'Apply the 4 reaction-rate factors to cooking, food storage, lime kilns, and biology.'
        },
        questions: [
          {
            id: 'c8rr-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Việc làm nào sau đây áp dụng đúng cách TĂNG diện tích bề mặt tiếp xúc để phản ứng xảy ra nhanh hơn?',
              en: 'Which everyday practice correctly INCREASES contact surface area to speed up a reaction?'
            },
            explain: {
              vi: 'Đập nhỏ đá vôi trước khi nung và chẻ nhỏ củi đều tăng diện tích tiếp xúc; hai việc còn lại cũng đúng thực tế nhưng thuộc yếu tố nhiệt độ và chất xúc tác.',
              en: 'Crushing limestone and splitting firewood increase surface area; the other two are also valid practices but involve temperature and a catalyst.'
            },
            options: [
              {
                text: { vi: 'Đập nhỏ đá vôi trước khi nung và chẻ nhỏ củi', en: 'Crushing limestone and splitting firewood' },
                feedback: { vi: 'Đá vôi và củi được chia nhỏ nên có thêm nhiều mặt tiếp xúc.', en: 'Limestone and wood in smaller pieces have more surface in contact.' },
                correct: true
              },
              {
                text: { vi: 'Cất thịt cá tươi vào ngăn mát tủ lạnh ngay', en: 'Storing fresh meat and fish in the cold fridge' },
                feedback: { vi: 'Đây là việc làm đúng thực tế, nhưng thuộc yếu tố hạ nhiệt độ để làm chậm sự ôi thiu chứ không phải diện tích bề mặt.', en: 'This is a valid practice, but it lowers temperature to slow spoilage rather than changing surface area.' }
              },
              {
                text: { vi: 'Thầy cô thêm MnO₂ vào ống chứa dung dịch H₂O₂', en: 'Teacher adding MnO₂ to H₂O₂ solution' },
                feedback: { vi: 'Đây là thao tác đúng trong phòng thí nghiệm, nhưng thuộc yếu tố chất xúc tác chứ không phải diện tích bề mặt.', en: 'This is a valid lab practice, but it uses a catalyst rather than increasing surface area.' }
              }
            ]
          },
          {
            id: 'c8rr-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khi nhai cơm trong miệng, enzyme amylase có trong nước bọt đóng vai trò gì trong quá trình chuyển tinh bột thành đường?',
              en: 'When chewing rice, what role does the enzyme amylase in saliva play in converting starch into sugar?'
            },
            explain: {
              vi: 'Enzyme amylase là chất xúc tác sinh học đẩy nhanh quá trình chuyển hoá tinh bột thành đường mà không bị tiêu hao.',
              en: 'Amylase is a biological catalyst that speeds up converting starch into sugar without being consumed.'
            },
            options: [
              {
                text: { vi: 'Chất xúc tác sinh học đẩy nhanh phản ứng', en: 'Biological catalyst speeding the reaction' },
                feedback: { vi: 'Enzyme trong cơ thể giúp các phản ứng xảy ra nhanh hơn.', en: 'Enzymes in the body help reactions happen faster.' },
                correct: true
              },
              {
                text: { vi: 'Chất tự biến đổi thành đường ngọt', en: 'Reactant turning completely into sugar' },
                feedback: { vi: 'Chất biến thành đường là tinh bột trong cơm, không phải amylase.', en: 'What turns into sugar is the starch in the rice, not the amylase.' }
              },
              {
                text: { vi: 'Chất làm tăng nồng độ tinh bột trong khoang miệng', en: 'Agent raising starch concentration in mouth' },
                feedback: { vi: 'Tinh bột đến từ miếng cơm. Nước bọt không cho thêm tinh bột.', en: 'The starch comes from the rice. Saliva adds no more of it.' }
              }
            ]
          },
          {
            id: 'c8rr-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Giải thích ngắn gọn: (1) Vì sao để thức ăn trong tủ lạnh lâu hỏng hơn, nhưng để quá lâu vẫn ôi thiu? (2) Vì sao khi ủ bột làm bánh mì người ta cho men và để ở nơi ấm?',
              en: 'Explain briefly: (1) Why does food keep longer in a fridge yet still spoil eventually? (2) Why do bakers add yeast and let bread dough rise in a warm spot?'
            },
            explain: {
              vi: 'Tủ lạnh hạ nhiệt độ nên chỉ làm chậm chứ không dừng hẳn phản ứng ôi thiu; còn ủ bột kết hợp men (chất xúc tác sinh học) và nơi ấm (tăng nhiệt độ) để đẩy nhanh sự lên men.',
              en: 'A fridge lowers temperature to slow rather than stop spoilage; rising dough combines yeast (biological catalyst) and warmth (higher temperature) to speed fermentation.'
            },
            model: {
              vi: '(1) Tủ lạnh hạ nhiệt độ nên làm chậm tốc độ các phản ứng gây ôi thiu, nhưng không làm tốc độ bằng 0 nên để quá lâu thức ăn vẫn hỏng. (2) Men cung cấp chất xúc tác sinh học và nơi ấm tăng nhiệt độ, cả hai yếu tố đều đẩy nhanh quá trình lên men giúp bột nở nhanh.',
              en: '(1) A fridge lowers temperature to slow spoilage reactions, but the rate is not zero so food still spoils eventually. (2) Yeast supplies biological catalysts and warmth raises temperature; both speed up fermentation so dough rises faster.'
            },
            points: [
              { vi: 'Tủ lạnh hạ nhiệt độ làm chậm phản ứng ôi thiu nhưng không dừng hẳn', en: 'Fridge lowers temperature to slow spoilage without stopping it' },
              { vi: 'Men (chất xúc tác) và nơi ấm (nhiệt độ cao) cùng đẩy nhanh quá trình lên men', en: 'Yeast (catalyst) and warmth (temperature) both speed up fermentation' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'c8rr-r1',
            front: { vi: 'Tốc độ phản ứng hoá học cho biết điều gì?', en: 'What does chemical reaction rate tell us?' },
            back: { vi: 'Cho biết phản ứng hoá học xảy ra nhanh hay chậm (nhận biết qua lượng khí thoát ra, kết tủa, độ đổi màu...).', en: 'How fast or slow a chemical reaction occurs (observed via gas bubbles, precipitate, or colour change).' }
          },
          {
            id: 'c8rr-r2',
            front: { vi: 'Kể tên 4 yếu tố chính ảnh hưởng đến tốc độ phản ứng trong KHTN 8.', en: 'Name the 4 main factors affecting reaction rate in Grade 8 Science.' },
            back: { vi: 'Nồng độ, nhiệt độ, diện tích bề mặt tiếp xúc và chất xúc tác.', en: 'Concentration, temperature, contact surface area, and catalysts.' }
          },
          {
            id: 'c8rr-r3',
            front: { vi: 'Nghiền nhỏ 1 g đá vôi có làm tăng tổng lượng khí CO₂ sinh ra không?', en: 'Does crushing 1 g of limestone increase the total amount of CO₂ gas produced?' },
            back: { vi: 'Không. Chỉ làm tăng diện tích tiếp xúc nên phản ứng nhanh hơn, còn tổng lượng khí vẫn như nhau.', en: 'No. It only increases surface area for a faster rate; total gas produced stays the same.' }
          },
          {
            id: 'c8rr-r4',
            front: { vi: 'Nêu hai đặc điểm nhận diện chất xúc tác.', en: 'State two defining features of a catalyst.' },
            back: { vi: 'Làm tăng tốc độ phản ứng và giữ nguyên khối lượng, tính chất hoá học sau khi phản ứng kết thúc.', en: 'Increases reaction rate and keeps its own mass and chemical properties unchanged afterward.' }
          },
          {
            id: 'c8rr-r5',
            front: { vi: 'Vì sao bảo quản thức ăn trong tủ lạnh giữ tươi lâu hơn nhưng để quá lâu vẫn hỏng?', en: 'Why does refrigeration keep food fresh longer yet not forever?' },
            back: { vi: 'Nhiệt độ thấp chỉ làm chậm tốc độ các phản ứng ôi thiu chứ không làm tốc độ giảm về 0.', en: 'Low temperature slows spoilage reactions but does not reduce their rate to zero.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
