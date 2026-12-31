/* CHỜ ĐỐI CHIẾU SGK — Chương trình GDPT 2018 (Khoa học 5: Vòng đời của thực vật và động vật).
 * Tự soạn mới 100% nội dung, câu hỏi, đồ hoạ SVG và mô phỏng; không sao chép hay chuyển thể từ nguồn ngoài.
 */
(function (root) {
  'use strict';

  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#0f172a', TEAL = '#0f766e', GREEN = '#15803d', AMBER = '#b45309', BLUE = '#1d4ed8', RED = '#b91c1c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* 1. Hook SVG: Tadpole swimming in pond observed from the bank */
  var figHook = (function () {
    var s = [
      '<rect x="16" y="14" width="368" height="196" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
      '<path d="M16,14 L384,14 L384,60 Q260,78 150,54 Q70,38 16,62 Z" fill="#bbf7d0"/>',
      '<path d="M40,52 Q46,28 54,52 M66,50 Q74,26 80,50 M320,58 Q328,32 336,58" fill="none" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>',
      '<path d="M48,112 Q84,104 120,112 M255,102 Q295,94 335,102" fill="none" stroke="#7dd3fc" stroke-width="2.5" stroke-linecap="round"/>',
      '<path transform="translate(24,-34)" d="M312,130 A28,16 0 1,0 326,144 L310,137 Z" fill="#4ade80" stroke="#15803d" stroke-width="2"/>',
      '<g class="obj-tadpole">',
      '<path d="M188,124 Q226,108 264,130 Q226,144 188,134 Z" fill="#475569" stroke="#0f172a" stroke-width="2"/>',
      '<ellipse cx="166" cy="128" rx="30" ry="20" fill="#334155" stroke="#0f172a" stroke-width="2.5"/>',
      '<circle cx="152" cy="121" r="4.5" fill="#ffffff"/>',
      '<circle cx="151" cy="121" r="2" fill="#0f172a"/>',
      '</g>',
      T(200, 174, 'Đuôi dài, chưa có chân', 'Long tail, no legs yet', { size: 21, weight: 800, fill: INK }),
    ].join('');
    return card(s, 224);
  })();

  /* 2. Chain cards (4 visual cards explaining life cycle loop) */
  var picChain1 = (function () {
    var s = [
      '<rect x="16" y="12" width="368" height="148" rx="12" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>',
      '<ellipse cx="136" cy="64" rx="22" ry="16" fill="#fef08a" stroke="#a16207" stroke-width="2.5"/>',
      '<ellipse cx="264" cy="64" rx="20" ry="14" fill="#b45309" stroke="#78350f" stroke-width="2.5"/>',
      '<path d="M256,60 Q264,66 272,60" fill="none" stroke="#fef3c7" stroke-width="2"/>',
      T(200, 114, 'Ra đời từ trứng hay hạt', 'Begins from egg or seed', { size: 21, weight: 800, fill: AMBER }),
    ].join('');
    return card(s, 172);
  })();

  var picChain2 = (function () {
    var s = [
      '<rect x="16" y="12" width="368" height="148" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>',
      '<circle cx="90" cy="62" r="10" fill="#22c55e" stroke="#14532d" stroke-width="2"/>',
      '<circle cx="106" cy="60" r="10" fill="#4ade80" stroke="#14532d" stroke-width="2"/>',
      '<circle cx="122" cy="62" r="10" fill="#22c55e" stroke="#14532d" stroke-width="2"/>',
      '<path d="M150,62 L192,62" stroke="#15803d" stroke-width="3"/>',
      '<polygon points="198,62 188,56 188,68" fill="#15803d"/>',
      '<ellipse cx="252" cy="54" rx="16" ry="10" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>',
      '<ellipse cx="288" cy="54" rx="16" ry="10" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>',
      '<ellipse cx="256" cy="70" rx="12" ry="8" fill="#fdba74" stroke="#9a3412" stroke-width="2"/>',
      '<ellipse cx="284" cy="70" rx="12" ry="8" fill="#fdba74" stroke="#9a3412" stroke-width="2"/>',
      '<rect x="267" y="46" width="6" height="32" rx="3" fill="#1e293b"/>',
      T(200, 114, 'Lớn lên qua các giai đoạn', 'Grows through stages', { size: 21, weight: 800, fill: GREEN }),
    ].join('');
    return card(s, 172);
  })();

  var picChain3 = (function () {
    var s = [
      '<rect x="16" y="12" width="368" height="148" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      '<ellipse cx="146" cy="66" rx="24" ry="16" fill="#fef08a" stroke="#a16207" stroke-width="2"/>',
      '<circle cx="166" cy="48" r="10" fill="#fef08a" stroke="#a16207" stroke-width="2"/>',
      '<path d="M162,38 Q166,30 171,38" fill="#ef4444"/>',
      '<circle cx="242" cy="68" r="13" fill="#fde047" stroke="#a16207" stroke-width="2"/>',
      '<polygon points="254,66 263,70 254,74" fill="#ea580c"/>',
      T(200, 114, 'Trưởng thành sinh thế hệ mới', 'Adult produces new young', { size: 21, weight: 800, fill: BLUE }),
    ].join('');
    return card(s, 172);
  })();

  var picChain4 = (function () {
    var s = [
      '<rect x="16" y="12" width="368" height="148" rx="12" fill="#f0fdfa" stroke="#0f766e" stroke-width="2"/>',
      '<circle cx="200" cy="56" r="24" fill="none" stroke="#0f766e" stroke-width="4.5" stroke-dasharray="110 40"/>',
      '<polygon points="222,44 230,60 214,58" fill="#0f766e"/>',
      T(200, 114, 'Vòng khép kín lặp lại mãi', 'Closed loop repeats', { size: 21, weight: 800, fill: TEAL }),
    ].join('');
    return card(s, 172);
  })();

  /* 3. Check 1 SVG: Grasshopper 3-stage cycle with missing middle slot */
  var figC1 = (function () {
    var s = [
      '<rect x="12" y="12" width="376" height="202" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>',
      '<rect x="24" y="26" width="96" height="92" rx="10" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>',
      '<ellipse cx="62" cy="68" rx="8" ry="12" fill="#fde047" stroke="#a16207" stroke-width="1.8"/>',
      '<ellipse cx="78" cy="72" rx="8" ry="12" fill="#fde047" stroke="#a16207" stroke-width="1.8"/>',
      '<ellipse cx="70" cy="60" rx="8" ry="12" fill="#fef08a" stroke="#a16207" stroke-width="1.8"/>',
      T(72, 148, 'Trứng', 'Eggs', { size: 20, weight: 800, fill: AMBER }),
      '<path d="M124,72 L146,72" stroke="#0f766e" stroke-width="3"/>',
      '<polygon points="150,72 142,66 142,78" fill="#0f766e"/>',
      '<rect x="152" y="26" width="96" height="92" rx="10" fill="#e2e8f0" stroke="#0f766e" stroke-width="2.5" stroke-dasharray="6,4"/>',
      '<text x="200" y="86" text-anchor="middle" font-size="38" font-weight="800" fill="#0f766e">?</text>',
      T(200, 148, 'Thiếu', 'Missing', { size: 20, weight: 800, fill: TEAL }),
      '<path d="M252,72 L274,72" stroke="#0f766e" stroke-width="3"/>',
      '<polygon points="278,72 270,66 270,78" fill="#0f766e"/>',
      '<rect x="280" y="26" width="96" height="92" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>',
      '<ellipse cx="326" cy="74" rx="24" ry="10" fill="#4ade80" stroke="#15803d" stroke-width="2"/>',
      '<ellipse cx="322" cy="66" rx="18" ry="6" fill="#bbf7d0" stroke="#15803d" stroke-width="1.6"/>',
      '<circle cx="352" cy="70" r="8" fill="#22c55e" stroke="#15803d" stroke-width="1.8"/>',
      '<path d="M356,64 Q366,52 370,56 M322,82 L310,100 L302,94" fill="none" stroke="#15803d" stroke-width="2.5" stroke-linecap="round"/>',
      T(328, 148, 'Châu chấu', 'Adult', { size: 20, weight: 800, fill: GREEN }),
    ].join('');
    return card(s, 226);
  })();

  /* 4. Check 2 SVG: Hen + chick vs Mosquito + wriggler */
  var figC2 = (function () {
    var s = '';
    for (var i = 0; i < 3; i++) s += '<path d="M' + (66 + i * 20) + ',78 l-8,22 M' + (66 + i * 20) + ',62 l-8,-20" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>';
    for (var k = 0; k < 6; k++) s += '<circle cx="' + (48 + k * 17) + '" cy="70" r="' + (k === 5 ? 9 : 14 - Math.abs(k - 2)) + '" fill="#475569" stroke="#1e293b" stroke-width="2"/>' + (k > 0 && k < 5 ? '<circle cx="' + (48 + k * 17) + '" cy="66" r="4" fill="#fb923c"/>' : '');
    s += '<path d="M170,70 H218" stroke="#0f766e" stroke-width="4"/><path d="M226,70 l-11,-8 v16 Z" fill="#0f766e"/>';
    s += '<circle cx="352" cy="70" r="14" fill="#1e293b"/><ellipse cx="308" cy="70" rx="44" ry="36" fill="#ef4444" stroke="#7f1d1d" stroke-width="3"/><path d="M264,70 H352" stroke="#1e293b" stroke-width="3"/>';
    [[288, 52], [288, 88], [312, 48], [312, 92], [332, 58], [332, 82]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#1e293b"/>'; });
    s += T(94, 134, 'Bọ rùa non', 'Young ladybird', { size: 22, weight: 800, fill: INK }) + T(306, 134, 'Bọ rùa lớn', 'Adult ladybird', { size: 22, weight: 800, fill: INK });
    return card(s, 172);
  })();

  /* 5. Summary 4-box illustrated overview (every box has a real icon, NOT text-only) */
  var figSummary = (function () {
    var W = 400, H = 360;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    /* Box 1: Cycle loop */
    s += '<rect x="10" y="12" width="186" height="162" rx="14" fill="#f0fdfa" stroke="' + TEAL + '" stroke-width="2.5"/>';
    s += '<circle cx="103" cy="60" r="22" fill="none" stroke="' + TEAL + '" stroke-width="4" stroke-dasharray="100 38"/>';
    s += '<polygon points="124,50 130,64 116,62" fill="' + TEAL + '"/>';
    s += T(103, 118, '1. Vòng khép kín', '1. Closed cycle', { size: 20, weight: 800, fill: TEAL });

    /* Box 2: Young alike or different */
    s += '<rect x="204" y="12" width="186" height="162" rx="14" fill="#fefce8" stroke="' + AMBER + '" stroke-width="2.5"/>';
    s += '<circle cx="264" cy="60" r="13" fill="#fde047" stroke="#a16207" stroke-width="2"/>';
    s += '<polygon points="276,58 284,62 276,66" fill="#ea580c"/>';
    s += '<ellipse cx="322" cy="56" rx="11" ry="8" fill="#fb923c" stroke="#9a3412" stroke-width="1.6"/>';
    s += '<ellipse cx="344" cy="56" rx="11" ry="8" fill="#fb923c" stroke="#9a3412" stroke-width="1.6"/>';
    s += '<rect x="331" y="48" width="4" height="22" rx="2" fill="#1e293b"/>';
    s += T(297, 118, '2. Giống hay khác', '2. Alike or not', { size: 20, weight: 800, fill: AMBER });

    /* Box 3: Plant cycle */
    s += '<rect x="10" y="186" width="186" height="162" rx="14" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += '<ellipse cx="64" cy="238" rx="10" ry="7" fill="#b45309" stroke="#78350f" stroke-width="1.8"/>';
    s += '<path d="M84,238 L106,238" stroke="#15803d" stroke-width="2.5"/>';
    s += '<polygon points="110,238 103,233 103,243" fill="#15803d"/>';
    s += '<line x1="138" y1="252" x2="138" y2="222" stroke="#15803d" stroke-width="3"/>';
    s += '<circle cx="138" cy="218" r="9" fill="#fde047" stroke="#ca8a04" stroke-width="1.8"/>';
    s += T(103, 292, '3. Hạt → hoa quả', '3. Seed to fruit', { size: 20, weight: 800, fill: GREEN });

    /* Box 4: Smart care & prevention */
    s += '<rect x="204" y="186" width="186" height="162" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<path d="M278,224 C268,234 268,252 280,258 L314,258 C326,252 326,234 316,224 Z" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/>';
    s += '<rect x="272" y="216" width="50" height="9" rx="3" fill="#0f766e"/>';
    s += T(297, 292, '4. Ngăn muỗi', '4. Stop mosquitoes', { size: 20, weight: 800, fill: BLUE });

    return s + '</svg>';
  })();

  /* 6. P1 SVG: Chrysalis hanging on a twig (find-error) */
  var figP1 = (function () {
    var s = [
      '<rect x="16" y="14" width="368" height="196" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>',
      '<line x1="40" y1="54" x2="356" y2="72" stroke="#78350f" stroke-width="8" stroke-linecap="round"/>',
      '<ellipse cx="102" cy="40" rx="28" ry="12" fill="#4ade80" stroke="#15803d" stroke-width="2" transform="rotate(-14 102 40)"/>',
      '<ellipse cx="298" cy="52" rx="28" ry="12" fill="#4ade80" stroke="#15803d" stroke-width="2" transform="rotate(14 298 52)"/>',
      '<line x1="200" y1="64" x2="200" y2="82" stroke="#78350f" stroke-width="3"/>',
      '<path d="M200,82 C226,86 226,132 200,144 C174,132 174,86 200,82 Z" fill="#a3e635" stroke="#3f6212" stroke-width="2.5"/>',
      '<line x1="184" y1="102" x2="216" y2="102" stroke="#3f6212" stroke-width="1.8"/>',
      '<line x1="185" y1="118" x2="215" y2="118" stroke="#3f6212" stroke-width="1.8"/>',
      T(200, 174, 'Nhộng treo dưới cành', 'Chrysalis on a twig', { size: 21, weight: 800, fill: GREEN }),
    ].join('');
    return card(s, 224);
  })();

  /* 7. P2 SVG: Closed pond loses all tadpoles (what-if) */
  var figP2 = (function () {
    var s = '<path d="M16,40 H36 Q50,112 100,112 Q150,112 164,40 H184 V126 H16 Z" fill="#d6b48a"/><path d="M40,54 Q56,108 100,108 Q144,108 160,54 Z" fill="#7dd3fc"/>';
    [[78, 74], [118, 82], [94, 94]].forEach(function (p) { s += '<path d="M' + p[0] + ',' + (p[1] - 3) + ' q14,-5 24,3 q-10,6 -24,3 Z" fill="#475569"/><ellipse cx="' + (p[0] - 3) + '" cy="' + p[1] + '" rx="9" ry="6" fill="#334155"/>'; });
    s += '<path d="M192,80 H214" stroke="#0f766e" stroke-width="4"/><path d="M222,80 l-11,-8 v16 Z" fill="#0f766e"/>';
    s += '<path d="M230,40 H250 Q264,112 308,112 Q352,112 366,40 H386 V126 H230 Z" fill="#d6b48a"/><path d="M276,96 l10,8 l12,-2 l8,8 M318,100 l10,4 l12,-10 M298,102 l4,8" fill="none" stroke="#78350f" stroke-width="2.5"/>';
    s += T(100, 154, 'Còn nòng nọc', 'With tadpoles', { size: 22, weight: 800, fill: INK }) + T(308, 154, 'Ao cạn khô', 'Dried-up pond', { size: 22, weight: 800, fill: INK });
    return card(s, 192);
  })();

  /* 8. P3 SVG: Tomato flower -> fruit -> seeds (connect s5-flowers) */
  var figP3 = (function () {
    var s = '<path d="M34,50 Q74,26 118,50 Q122,58 114,62 Q74,84 34,62 Q26,56 34,50 Z" fill="#a16207" stroke="#713f12" stroke-width="2.5"/>';
    [52, 76, 100].forEach(function (x) { s += '<ellipse cx="' + x + '" cy="56" rx="9" ry="7" fill="#fcd34d" stroke="#713f12" stroke-width="1.5"/>'; });
    s += '<path d="M130,60 H158" stroke="#0f766e" stroke-width="4"/><path d="M166,60 l-11,-8 v16 Z" fill="#0f766e"/>' + '<path d="M234,60 H262" stroke="#0f766e" stroke-width="4"/><path d="M270,60 l-11,-8 v16 Z" fill="#0f766e"/>';
    s += '<circle cx="200" cy="58" r="27" fill="#ffffff" stroke="#0f766e" stroke-width="3" stroke-dasharray="6 4"/><ellipse cx="200" cy="58" rx="15" ry="11" fill="#fcd34d" stroke="#713f12" stroke-width="2.5"/>';
    s += '<path d="M288,88 H372" stroke="#92400e" stroke-width="4"/><path d="M330,88 V48" stroke="#15803d" stroke-width="5"/><ellipse cx="314" cy="42" rx="17" ry="9" fill="#4ade80" stroke="#15803d" stroke-width="2"/><ellipse cx="346" cy="42" rx="17" ry="9" fill="#4ade80" stroke="#15803d" stroke-width="2"/>';
    s += T(74, 120, 'Quả đậu khô', 'Dry pod', { size: 22, weight: 800, fill: INK }) + T(200, 120, 'Hạt', 'Seed', { size: 22, weight: 800, fill: INK }) + T(330, 120, 'Cây mầm', 'Sprout', { size: 22, weight: 800, fill: INK });
    return card(s, 158);
  })();

  /* 9. P4 SVG: Minh's pumpkin plant observation table */
  var figP4 = (function () {
    var s = '<rect x="10" y="10" width="380" height="252" rx="12" fill="#ffffff" stroke="' + GREEN + '" stroke-width="2.5"/><path d="M10,73 H390 M10,136 H390 M10,199 H390" stroke="#cbd5e1" stroke-width="2"/>';
    [[34, 38], [46, 32], [58, 40], [42, 48], [54, 50]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="#fef3c7" stroke="#a16207" stroke-width="1.5"/>'; });
    s += '<path d="M18,112 Q46,86 76,108 Q46,130 18,112 Z" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2"/>';
    for (var i = 0; i < 5; i++) s += '<circle cx="' + (30 + i * 8) + '" cy="' + (98 - (i % 2) * 2) + '" r="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>';
    s += '<ellipse cx="46" cy="168" rx="22" ry="14" fill="#fef9c3" stroke="#ca8a04" stroke-width="2.5"/><path d="M30,162 Q46,170 62,160 M32,174 Q46,166 60,176" fill="none" stroke="#ca8a04" stroke-width="1.5"/>';
    s += '<text x="46" y="242" text-anchor="middle" font-size="34" font-weight="800" fill="' + TEAL + '">?</text>';
    [['Ngày 1: trứng', 'Day 1: eggs'], ['Ngày 10: tằm ăn lá dâu', 'Day 10: silkworms eat leaves'], ['Ngày 36: ở trong kén', 'Day 36: in a cocoon'], ['Khoảng ngày 50: ?', 'About day 50: ?']].forEach(function (r, k) { s += T(238, 36 + k * 63, r[0], r[1], { size: 22, weight: 700, fill: INK }); });
    return card(s, 272);
  })();

  /* 10. A1 SVG: Vegetable garden with cabbage leaves, caterpillar, and white butterfly */
  var figA1 = (function () {
    var s = [
      '<rect x="14" y="14" width="372" height="196" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>',
      '<rect x="14" y="150" width="372" height="60" rx="10" fill="#d6d3d1"/>',
      '<ellipse cx="130" cy="132" rx="54" ry="26" fill="#4ade80" stroke="#15803d" stroke-width="2"/>',
      '<ellipse cx="268" cy="134" rx="52" ry="24" fill="#86efac" stroke="#15803d" stroke-width="2"/>',
      '<circle cx="104" cy="124" r="8" fill="#16a34a" stroke="#14532d" stroke-width="1.8"/>',
      '<circle cx="118" cy="122" r="8" fill="#22c55e" stroke="#14532d" stroke-width="1.8"/>',
      '<circle cx="132" cy="124" r="8" fill="#16a34a" stroke="#14532d" stroke-width="1.8"/>',
      '<circle cx="146" cy="122" r="8" fill="#22c55e" stroke="#14532d" stroke-width="1.8"/>',
      '<ellipse cx="250" cy="60" rx="18" ry="12" fill="#ffffff" stroke="#475569" stroke-width="2"/>',
      '<ellipse cx="286" cy="60" rx="18" ry="12" fill="#ffffff" stroke="#475569" stroke-width="2"/>',
      '<ellipse cx="254" cy="76" rx="12" ry="9" fill="#f1f5f9" stroke="#475569" stroke-width="1.8"/>',
      '<ellipse cx="282" cy="76" rx="12" ry="9" fill="#f1f5f9" stroke="#475569" stroke-width="1.8"/>',
      '<rect x="265" y="52" width="6" height="32" rx="3" fill="#1e293b"/>',
      T(200, 182, 'Luống rau cải', 'Cabbage bed', { size: 22, weight: 800, fill: INK }),
    ].join('');
    return card(s, 224);
  })();

  /* 11. A2 SVG: Yard with covered water jar + saucers & old tin holding rainwater */
  var figA2 = (function () {
    var s = '<path d="M12,132 H388" stroke="#a8a29e" stroke-width="4"/><path d="M50,52 C28,72 30,116 52,130 H100 C122,116 124,72 102,52 Z" fill="#fff7ed" stroke="#92400e" stroke-width="3"/><rect x="42" y="40" width="68" height="13" rx="5" fill="' + TEAL + '"/><rect x="68" y="32" width="16" height="9" rx="3" fill="#134e4a"/>';
    s += '<path d="M176,86 H224 L217,122 H183 Z" fill="#ea580c" stroke="#7c2d12" stroke-width="2.5"/><path d="M200,86 V56 M200,70 q-22,-4 -24,-22 q22,0 24,22 M200,64 q22,-4 24,-22 q-22,0 -24,22" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/><path d="M160,118 H240 L232,131 H168 Z" fill="#78716c" stroke="#44403c" stroke-width="2"/><path d="M164,120 H236 L234,124 H166 Z" fill="#7dd3fc"/>';
    s += '<path d="M282,130 Q268,104 290,94 Q290,68 318,72 Q336,54 352,76 Q378,78 372,102 Q384,122 368,130 Z" fill="#22c55e" stroke="#15803d" stroke-width="3"/>';
    s += T(76, 158, 'Chum', 'Jar', { size: 22, weight: 800, fill: INK }) + T(200, 158, 'Khay chậu', 'Saucer', { size: 22, weight: 800, fill: INK }) + T(326, 158, 'Bụi cây', 'Bush', { size: 22, weight: 800, fill: INK });
    return card(s, 196);
  })();

  KL.registerLesson({
    id: 's5-life-cycles',
    version: 1,
    minutes: 25,
    summary: q('Khám phá vòng đời của bướm, ếch, gà, châu chấu, muỗi và cây có hoa; phân biệt con non giống hay khác con lớn.',
      'Explore life cycles of butterflies, frogs, hens, grasshoppers, mosquitoes, and flowering plants; compare young with adults.'),

    terms: [
      { vi: 'vòng đời', en: 'life cycle', note: q('các giai đoạn lớn lên nối tiếp từ khi sinh ra tới thế hệ mới', 'ordered stages of growth from birth to a new generation') },
      { vi: 'giai đoạn', en: 'stage', note: q('mỗi bước thay đổi rõ rệt về hình dạng trong vòng đời', 'each clear step of shape change during a life cycle') },
      { vi: 'con non', en: 'young animal', note: q('con vật mới nở hay mới sinh, có thể giống hoặc khác hẳn con lớn', 'newly hatched or born animal, alike or different from adults') },
      { vi: 'nhộng', en: 'chrysalis', note: q('giai đoạn nằm yên khi cơ thể đang biến đổi thành con lớn', 'quiet stage while the body changes into an adult') },
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Khoa học 5: Vòng đời của bướm và ếch', 'Grade 5 Science: Butterfly and frog life cycles (Vietnamese)'),
        url: search('vòng đời của bướm và ếch khoa học lớp 5') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Vòng đời cây đậu (tiếng Anh)', 'Bean plant life cycle time lapse (English)'),
        url: search('bean plant life cycle time lapse for kids') },
    ],

    steps: {
      hook: {
        scenario: q('Mai cùng mẹ đứng trên bờ ao nhìn xuống nước, thấy một con nhỏ có đuôi dài, chưa có chân đang bơi.',
          'Mai and Mum look down into a pond and spot a small swimming creature with a long tail and no legs.'),
        figure: { svg: figHook, alt: q('Con vật thân tròn đen có đuôi dài, chưa có chân đang bơi trong ao.', 'A round dark creature with a long tail and no legs swimming in a pond.') },
        prompt: q('Theo con, lớn lên con vật nhỏ này sẽ trở thành con gì?',
          'What will this small creature grow into?'),
        options: [
          { text: q('Cá con bơi theo đàn lớn', 'A small fish swimming in groups') },
          { text: q('Ếch lớn có bốn chân khỏe', 'An adult frog with four legs') },
          { text: q('Rùa nhỏ có mai cứng tròn', 'A tiny turtle with hard shell') },
        ],
        answer: 1,
        reveal: q('Đây là nòng nọc: nó trông khác hẳn ếch lớn nhưng sẽ mọc chân, rụng dần đuôi để thành ếch.',
          'This is a tadpole: it looks nothing like a frog yet grows legs and loses its tail to become one.'),
      },

      explore: {
        intro: q('**Vòng đời:** xếp đủ 4 giai đoạn của ít nhất 2 loài, phân loại 5 thẻ con non rồi thử **Đoán trước** chuyện chum nước.',
          '**Life cycle wheel:** build 4-stage cycles for at least 2 species, sort 5 young animals, then try **Predict**.'),
        widget: 's5-life-cycles/wheel',
        tasks: [
          { id: 't-cycles', auto: true, text: q('Xếp đúng chiều vòng đời của ít nhất **2 loài** (bắt đầu từ ô nào cũng được).', 'Build the right cycle order for at least **2 species** (start from any slot).') },
          { id: 't-young', auto: true, text: q('Vào **Phân loại con non**, xếp đúng cả **5 thẻ** vào hai nhóm.', 'Open **Sort young** and place all **5 cards** into the right groups.') },
          { id: 't-predict', auto: true, text: q('Vào **Đoán trước**, đoán trong chum đậy kín sẽ có gì rồi bấm **Xem hình kết quả**.', 'Open **Predict**, guess what will be in the covered jar, then tap **See result**.') },
        ],
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Vì sao gọi là vòng đời?', 'Why is it called a cycle?'), items: [
            { svg: picChain1, alt: q('Trứng và hạt đậu mở đầu một thế hệ mới.', 'An egg and a bean seed starting a new generation.'),
              text: q('Mỗi loài bắt đầu vòng đời từ trứng, hạt hoặc con non.', 'Every species starts life from an egg, seed, or newborn.') },
            { svg: picChain2, alt: q('Sâu bướm lớn lên biến đổi thành bướm có cánh.', 'A caterpillar growing and changing into a butterfly.'),
              text: q('Cơ thể lớn dần qua các giai đoạn theo đúng thứ tự.', 'The body grows through ordered stages in sequence.') },
            { svg: picChain3, alt: q('Gà trưởng thành và gà con thế hệ mới.', 'An adult hen with a young chick.'),
              text: q('Khi trưởng thành, cây và con vật tạo ra thế hệ sau.', 'Once adult, plants and animals produce the next generation.') },
            { svg: picChain4, alt: q('Mũi tên khép thành vòng tròn lặp lại.', 'Arrows closing into a repeating circle.'),
              text: q('Thế hệ mới lại lớn lên, nối thành vòng khép kín.', 'The new generation grows up, forming a closed loop.') },
          ] },

          { type: 'callout', kind: 'myth', text: q('**“Nòng nọc là một loại cá nhỏ.”** Sai! Nòng nọc là giai đoạn con non của ếch, sau này sẽ mọc chân và lên bờ.',
            '**“A tadpole is a small kind of fish.”** Wrong! A tadpole is the young stage of a frog that later grows legs.') },

          { type: 'callout', kind: 'tip', text: q('**Quan sát an toàn:** con luôn đi cùng người lớn, không chạm sâu lông, không tự lội ao và không bắt hại con vật.',
            '**Safe observing:** always stay with an adult, never touch hairy caterpillars, never wade into ponds alone, and never harm animals.') },

          { type: 'check', question: { id: 's5lc-c1', type: 'mcq',
            prompt: q('Vòng đời châu chấu có 3 giai đoạn như hình. Ô dấu hỏi ở giữa là giai đoạn nào?',
              'A grasshopper life cycle has 3 stages shown. Which stage belongs in the middle box?'),
            figure: { svg: figC1, alt: q('Sơ đồ vòng đời châu chấu: Trứng, ô dấu hỏi ở giữa, châu chấu trưởng thành.', 'Grasshopper cycle diagram: Eggs, a missing middle box, and adult grasshopper.') },
            options: [
              { text: q('Châu chấu non chưa đủ cánh', 'A young grasshopper without full wings'), correct: true, feedback: { vi: 'Đúng rồi. Châu chấu non trông gần giống con lớn, chỉ nhỏ hơn và chưa mọc đủ cánh.', en: 'Right. A young grasshopper looks much like an adult, only smaller without full wings.' } },
              { text: q('Nhộng nằm yên treo dưới cành', 'A chrysalis hanging still on twigs'), feedback: { vi: 'Nhộng thuộc vòng đời của bướm, không có ở châu chấu. Con nhớ lại hình con non châu chấu nhé.', en: 'A chrysalis belongs to butterflies, not grasshoppers. Recall what a young grasshopper looks like.' } },
              { text: q('Sâu mềm bò chậm trên lá', 'A soft caterpillar crawling on leaves'), feedback: { vi: 'Sâu mềm là con non của bướm. Châu chấu mới nở đã có chân nhảy gần giống con lớn.', en: 'Soft caterpillars are young butterflies. Newly hatched grasshoppers already have hopping legs.' } },
            ],
            explain: q('Vòng đời châu chấu gồm 3 bước: trứng → châu chấu non chưa đủ cánh → châu chấu lớn.',
              'A grasshopper life cycle has 3 steps: eggs → young grasshopper without full wings → adult.') } },

          { type: 'check', question: { id: 's5lc-c2', type: 'mcq',
            prompt: q('Con non và con lớn của bọ rùa trông như trong hình. Bọ rùa giống trường hợp nào?', 'The picture shows a young and an adult ladybird. Which case are ladybirds like?'),
            figure: { svg: figC2, alt: q('Bọ rùa non mình dài màu xám và bọ rùa lớn tròn, đỏ, có chấm đen.', 'A long grey young ladybird and a round red adult with black spots.') },
            options: [
              { text: q('Gà con và gà lớn', 'A chick and a hen'), feedback: q('Gà con đã có mỏ, hai chân, dáng như gà lớn. Bọ rùa non có dáng như con lớn không?', 'A chick already has a beak, two legs and the shape of a hen. Does the young ladybird have the adult’s shape?') },
              { text: q('Châu chấu non và châu chấu lớn', 'A young and an adult grasshopper'), feedback: q('Châu chấu non chỉ nhỏ hơn và chưa đủ cánh. Con so lại hình dáng hai con bọ rùa.', 'A young grasshopper is just smaller, without full wings. Compare the shapes of the two ladybirds again.') },
              { text: q('Sâu bướm và bướm', 'A caterpillar and a butterfly'), correct: true, feedback: q('Đúng rồi. Con non khác hẳn con lớn, nhìn qua dễ tưởng là hai loài.', 'Right. The young look nothing like the adult, so it is easy to think they are two species.') }
            ],
            explain: q('Bọ rùa cũng có vòng đời bốn giai đoạn như bướm: trứng, con non khác hẳn, nhộng rồi con lớn.', 'Ladybirds have a four-stage cycle like butterflies: egg, very different young, pupa, then adult.') } },
        ],
      },

      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ 4 ô minh hoạ: 1. Vòng khép kín; 2. Con non giống hay khác; 3. Hạt tới hoa quả; 4. Chăm và ngăn đúng lúc.',
            '4-box illustrated summary: 1. Closed cycle; 2. Young alike or different; 3. Seed to fruit; 4. Care or block at the right stage.'),
          caption: q('Bốn ý chính về vòng đời của cây và con vật.', 'Four key ideas about plant and animal life cycles.') },
        keyPoints: [
          { svg: picChain4, alt: q('Mỗi loài lớn lên thành vòng khép kín.', 'Every species grows in a closed cycle.'),
            text: q('Mỗi loài lớn lên thành vòng khép kín.', 'Every species grows in a closed cycle.') },
          { svg: picChain2, alt: q('Con non có thể giống hoặc khác hẳn.', 'Young may look alike or very different.'),
            text: q('Con non có thể giống hoặc khác hẳn.', 'Young may look alike or very different.') },
          { svg: picChain1, alt: q('Cây có hoa: hạt tới quả rồi hạt.', 'Flowering plants go from seed to fruit.'),
            text: q('Cây đậu lớn từ hạt, lại cho hạt.', 'A bean plant grows from a seed and makes seeds.') },
          { svg: picChain3, alt: q('Gà lớn và gà con.', 'A hen and a chick.'),
            text: q('Con lớn sinh ra lứa con mới.', 'Adults produce new young.') },
        ],
        links: [
          { lesson: 's5-flowers', note: q('Ở bài Sinh sản của thực vật có hoa, con đã học hoa tạo quả chứa hạt.', 'From Flowering plant reproduction, you learned flowers form fruit with seeds.') },
        ],
      },

      practice: {
        questions: [
          { id: 's5lc-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Thấy nhộng bướm nằm yên cả tuần, không ăn gì, Nam bảo nó chết rồi. Nam nhầm ở đâu?', 'A butterfly chrysalis has stayed still for a week without eating. Nam says it is dead. What is Nam’s mistake?'),
            figure: { svg: figP1, alt: q('Nhộng màu xanh treo yên dưới cành cây.', 'A green chrysalis hanging still under a twig.') },
            options: [
              { text: q('Nó đang ngủ, dậy vẫn là sâu', 'It is asleep and will wake as a caterpillar'), feedback: q('Sau giai đoạn nhộng, vòng đời đi tiếp tới giai đoạn nào?', 'Which stage comes after the chrysalis in the cycle?') },
              { text: q('Nó vẫn sống, đang biến thành bướm', 'It is alive and turning into a butterfly'), correct: true, feedback: q('Đúng rồi. Bên ngoài nằm yên, bên trong cơ thể đang thay đổi.', 'Right. It is still on the outside, but the body inside is changing.') },
              { text: q('Nó là trứng nên chưa cần ăn', 'It is an egg, so it does not eat yet'), feedback: q('Trứng bướm nhỏ xíu và có trước sâu. Nhộng có trước hay sau sâu?', 'Butterfly eggs are tiny and come before the caterpillar. Does a chrysalis come before or after it?') }
            ],
            explain: q('Nhộng là một giai đoạn sống trong vòng đời. Lúc này nó không ăn, cơ thể đổi dần từ sâu thành bướm.', 'The chrysalis is a living stage of the cycle. It does not eat, and its body slowly changes from caterpillar to butterfly.') },

          { id: 's5lc-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu ao cạn khô khi ếch con vẫn còn là nòng nọc thì lứa ếch đó sẽ ra sao?', 'What if the pond dries up while the young frogs are still tadpoles? What happens to them?'),
            figure: { svg: figP2, alt: q('Ao đầy nước có nòng nọc; mũi tên chỉ sang ao cạn khô.', 'A full pond with tadpoles; an arrow points to a dried-up pond.') },
            options: [
              { text: q('Chúng không lớn được thành ếch', 'They cannot grow into frogs'), correct: true, feedback: q('Đúng rồi. Nòng nọc sống trong nước. Mất nước thì vòng đời của lứa này dừng lại.', 'Right. Tadpoles live in water. Without it, the cycle stops for this group.') },
              { text: q('Chúng lên bờ sống như ếch lớn', 'They move onto land like adult frogs'), feedback: q('Nòng nọc đã có chân để lên bờ chưa?', 'Do tadpoles have legs to climb onto land yet?') },
              { text: q('Chúng quay về làm trứng chờ mưa', 'They turn back into eggs and wait for rain'), feedback: q('Trong vòng đời, mũi tên có chỉ ngược từ nòng nọc về trứng không?', 'In the cycle, does any arrow point back from tadpole to egg?') }
            ],
            explain: q('Mỗi giai đoạn cần nơi sống phù hợp. Nòng nọc cần nước, nên giữ ao hồ cũng là giữ loài ếch.', 'Each stage needs the right home. Tadpoles need water, so looking after ponds also looks after frogs.') },

          { id: 's5lc-p3', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Sinh sản của thực vật có hoa: hoa đậu kết quả, trong quả có hạt. Hạt là chỗ bắt đầu hay kết thúc của vòng đời?', 'Connecting to Flowering plants: bean flowers make pods with seeds inside. Is the seed the start or the end of the cycle?'),
            figure: { svg: figP3, alt: q('Quả đậu khô có hạt, một hạt được khoanh tròn, rồi tới cây mầm.', 'A dry pod with seeds, one seed circled, then a sprout.') },
            options: [
              { text: q('Chỉ là bắt đầu, vì cây mọc từ hạt', 'Only the start, as plants grow from seeds'), feedback: q('Con nhìn bên trái hạt trong hình: hạt ấy từ đâu mà có?', 'Look to the left of the seed: where did it come from?') },
              { text: q('Chỉ là kết thúc, vì cây già mới có hạt', 'Only the end, as old plants make seeds'), feedback: q('Hạt rơi xuống đất ẩm rồi sao nữa? Con nhìn bên phải hình.', 'What happens after the seed falls on damp soil? Look at the right of the picture.') },
              { text: q('Là cả hai, vì vòng đời nối khép lại', 'Both, as the cycle joins up again'), correct: true, feedback: q('Đúng rồi. Cây cũ tạo ra hạt, hạt lại mở đầu một cây mới.', 'Right. The old plant makes the seed, and the seed starts a new plant.') }
            ],
            explain: q('Vòng đời là một vòng tròn. Hạt vừa là kết quả của cây trước, vừa mở đầu cho cây sau.', 'A life cycle is a circle. The seed comes from one plant and starts the next.') },

          { id: 's5lc-p4', type: 'mcq', kind: 'predict',
            prompt: q('Hoa ghi sổ khi nuôi tằm, vòng đời giống bướm. Theo con, khoảng ngày 50 Hoa sẽ thấy gì?', 'Hoa keeps a diary of silkworms, whose life cycle is like a butterfly’s. What do you think Hoa will see around day 50?'),
            figure: { svg: figP4, alt: q('Sổ nuôi tằm: ngày 1 trứng, ngày 10 tằm ăn lá dâu, ngày 36 ở trong kén, khoảng ngày 50 dấu hỏi.', 'Silkworm diary: day 1 eggs, day 10 silkworms eating leaves, day 36 in a cocoon, about day 50 a question mark.') },
            options: [
              { text: q('Tằm chui ra ăn lá dâu tiếp', 'Silkworms come out and eat leaves again'), feedback: q('Giai đoạn ăn lá đã qua. Sau khi nằm yên trong nhộng, sâu bướm thành gì?', 'The leaf-eating stage is over. What does a caterpillar become after resting as a chrysalis?') },
              { text: q('Con có cánh chui ra khỏi kén', 'Winged adults come out of the cocoons'), correct: true, feedback: q('Đúng rồi. Trong kén là nhộng, nhộng biến thành ngài tằm có cánh.', 'Right. Inside the cocoon is a pupa, which turns into a moth with wings.') },
              { text: q('Trong kén có rất nhiều trứng nhỏ', 'The cocoons are full of tiny eggs'), feedback: q('Trứng do con lớn đẻ ra. Lúc này đã có con lớn chưa?', 'Eggs are laid by adults. Are there any adults yet?') }
            ],
            explain: q('Tằm cũng qua bốn giai đoạn: trứng, tằm, nhộng trong kén, ngài có cánh. Ngài đẻ trứng, vòng đời lại bắt đầu.', 'Silkworms also have four stages: egg, silkworm, pupa in a cocoon, winged moth. The moth lays eggs and the cycle starts again.') },
        ],
      },

      apply: {
        intro: q('Hiểu vòng đời giúp con giải thích điều thấy trong vườn rau và cùng người lớn phòng muỗi đúng cách quanh nhà.',
          'Understanding life cycles explains what you see in a vegetable bed and helps adults block mosquitoes at home.'),
        questions: [
          { id: 's5lc-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Luống rau cải có sâu xanh ăn lá và có bướm trắng bay quanh. Vì sao hay thấy cả hai cùng một chỗ?', 'A cabbage bed has green caterpillars eating leaves and white butterflies flying around. Why are both often seen together?'),
            figure: { svg: figA1, alt: q('Luống rau cải có sâu xanh trên lá và bướm trắng bay phía trên.', 'A cabbage bed with a green caterpillar on a leaf and a white butterfly above.') },
            options: [
              { text: q('Bướm đẻ trứng ở đó, trứng nở ra sâu', 'Butterflies lay eggs there; caterpillars hatch'), correct: true, feedback: q('Đúng rồi. Sâu vừa nở đã có sẵn lá để ăn.', 'Right. The new caterpillars have leaves to eat straight away.') },
              { text: q('Bướm bay tới để ăn sâu xanh', 'Butterflies come to eat the caterpillars'), feedback: q('Bướm hút mật hoa. Con nghĩ xem sâu xanh lớn lên thành gì?', 'Butterflies drink nectar. What do green caterpillars grow into?') },
              { text: q('Bướm và sâu cùng tới ăn lá rau', 'Both come to eat the leaves'), feedback: q('Miệng bướm là ống hút, không cắn được lá. Vậy bướm đậu lên lá rau để làm gì?', 'A butterfly’s mouth is a drinking tube. It cannot bite leaves. So why does it land on them?') }
            ],
            explain: q('Sâu xanh và bướm trắng là hai giai đoạn của cùng một loài. Bướm đẻ trứng trên lá mà sâu ăn được.', 'Green caterpillars and white butterflies are two stages of one species. The butterfly lays eggs on leaves its caterpillars can eat.') },

          { id: 's5lc-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Người lớn đã đổ nước, cọ sạch và đậy kín chum. Hai tuần sau, sân vẫn có thêm muỗi mới. Nên xem lại chỗ nào trước?', 'Adults emptied, scrubbed and covered the water jar. Two weeks later there are still new mosquitoes in the yard. What should they check first?'),
            figure: { svg: figA2, alt: q('Sân có chum đậy kín, chậu cây đặt trên khay và một bụi cây.', 'A yard with a covered jar, a plant pot on a saucer and a bush.') },
            options: [
              { text: q('Chum, vì muỗi chui qua nắp kín', 'The jar, as mosquitoes get through the lid'), feedback: q('Chum đã hết nước và đậy kín. Trong sân còn chỗ nào giữ nước?', 'The jar is empty and shut. What else in the yard holds water?') },
              { text: q('Bụi cây, vì muỗi đẻ trứng trên lá', 'The bush, as mosquitoes lay eggs on leaves'), feedback: q('Muỗi hay đậu ở bụi cây, nhưng bọ gậy lớn lên ở đâu?', 'Mosquitoes rest in bushes, but where do wrigglers grow?') },
              { text: q('Khay chậu, vì có thể còn nước đọng', 'The saucer, as water may stand in it'), correct: true, feedback: q('Đúng rồi. Một ít nước đọng cũng đủ cho muỗi đẻ trứng và bọ gậy lớn lên.', 'Right. Even a little standing water is enough for eggs and wrigglers.') }
            ],
            explain: q('Bọ gậy lớn lên trong nước, nên cần tìm nước đọng trước. Việc đổ nước và cọ rửa là của người lớn.', 'Wrigglers grow in water, so look for standing water first. Emptying and scrubbing are jobs for adults.') },
        ],
        mission: q('**Thử ở nhà cùng người lớn:** đi một vòng quanh sân kiểm tra khay chậu cây và úp gọn lon, chai bỏ không để tránh đọng nước mưa.',
          '**Try at home with an adult:** walk around the yard to check plant saucers and turn empty tins upside down so rainwater cannot pool.'),
      },

      review: {
        cards: [
          { id: 'r-bfly', front: q('Vòng đời của bướm gồm 4 giai đoạn nào theo thứ tự?', 'What are the 4 ordered stages of a butterfly life cycle?'),
            back: q('Trứng → sâu → nhộng → bướm trưởng thành.', 'Egg → caterpillar → chrysalis → adult butterfly.') },
          { id: 'r-frog', front: q('Vòng đời của ếch gồm 4 giai đoạn nào theo thứ tự?', 'What are the 4 ordered stages of a frog life cycle?'),
            back: q('Trứng → nòng nọc → ếch con còn đuôi → ếch trưởng thành.', 'Egg → tadpole → tailed froglet → adult frog.') },
          { id: 'r-young', front: q('Nêu hai loài có con non gần giống con lớn và hai loài khác hẳn.', 'Name two species with similar young and two with very different young.'),
            back: q('Gần giống: gà, châu chấu. Khác hẳn: bướm (sâu), ếch (nòng nọc).', 'Similar: hen, grasshopper. Very different: butterfly (caterpillar), frog (tadpole).') },
          { id: 'r-plant', front: q('Cây có hoa lớn lên qua các giai đoạn nào?', 'What stages does a flowering plant go through?'),
            back: q('Hạt → cây mầm → cây con → cây ra hoa kết quả → hạt mới.', 'Seed → sprout → young plant → flowering and fruiting plant → new seeds.') },
          { id: 'r-mosq', front: q('Vì sao đậy kín chum và đổ nước đọng giúp giảm muỗi?', 'Why do covering jars and emptying standing water reduce mosquitoes?'),
            back: q('Muỗi cần nước để đẻ trứng và bọ gậy cần nước để lớn. Hết nước đọng thì vòng đời bị cắt.', 'Mosquitoes lay eggs in water and wrigglers grow in water. With no standing water, the cycle is broken.') },
        ],
      },
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
