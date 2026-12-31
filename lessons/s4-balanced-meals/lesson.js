/* CHỜ ĐỐI CHIẾU SGK — Chương trình GDPT 2018 (Khoa học 4: Bữa ăn cân đối, phối hợp nhiều món).
 * Tự soạn mới 100% nội dung, câu hỏi, đồ hoạ SVG và mô phỏng; không sao chép hay chuyển thể từ nguồn ngoài.
 */
(function (root) {
  'use strict';

  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309', RED = '#b91c1c', TEAL = '#0f766e';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* 1. Hook SVG: Khay chỉ có gà rán và xôi trắng */
  var figHook = (function () {
    var s = [
      '<rect x="14" y="12" width="372" height="196" rx="14" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>',
      '<g class="obj-tray"><rect x="34" y="28" width="332" height="130" rx="16" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/></g>',
      '<g class="obj-chicken">',
      '<ellipse cx="122" cy="96" rx="44" ry="28" fill="#d97706" stroke="#92400e" stroke-width="2"/>',
      '<ellipse cx="116" cy="90" rx="16" ry="9" fill="#f59e0b" opacity="0.65"/>',
      '<line x1="160" y1="110" x2="184" y2="122" stroke="#fef3c7" stroke-width="8" stroke-linecap="round"/>',
      '<circle cx="186" cy="123" r="5.5" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>',
      '</g>',
      '<g class="obj-sticky-rice">',
      '<path d="M224 114 Q284 150 344 114 Z" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>',
      '<path d="M234 114 Q284 62 334 114 Z" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>',
      '<circle cx="272" cy="94" r="3" fill="#eab308"/><circle cx="294" cy="100" r="3" fill="#eab308"/>',
      '<circle cx="282" cy="84" r="3" fill="#eab308"/>',
      '</g>',
      T(122, 178, 'Gà rán', 'Fried chicken', { size: 21, weight: 800, fill: INK }),
      T(284, 178, 'Xôi trắng', 'Sticky rice', { size: 21, weight: 800, fill: INK }),
    ].join('');
    return card(s, 224);
  })();

  /* 2. Chain cards (4 visual cards) */
  var picChain1 = (function () {
    var s = [
      '<rect x="14" y="12" width="372" height="148" rx="12" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>',
      '<g class="obj-bowl-rice">',
      '<path d="M96 76 Q142 108 188 76 Z" fill="#0284c7"/>',
      '<path d="M104 76 Q142 40 180 76 Z" fill="#fefce8" stroke="#d97706" stroke-width="2"/>',
      '</g>',
      '<g class="obj-sweet-potato">',
      '<ellipse cx="268" cy="68" rx="44" ry="18" transform="rotate(-14 268 68)" fill="#c2410c" stroke="#7c2d12" stroke-width="2"/>',
      '<ellipse cx="276" cy="64" rx="16" ry="7" transform="rotate(-14 276 64)" fill="#fde047"/>',
      '</g>',
      T(200, 118, '1. Cơm, khoai: bột đường', '1. Rice, sweet potato: carbs', { size: 21, weight: 800, fill: AMBER }),
    ].join('');
    return card(s, 172);
  })();

  var picChain2 = (function () {
    var s = [
      '<rect x="14" y="12" width="372" height="148" rx="12" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>',
      '<g class="obj-fish">',
      '<ellipse cx="122" cy="64" rx="34" ry="18" fill="#ea580c" stroke="#9a3412" stroke-width="2"/>',
      '<polygon points="154,64 176,48 176,80" fill="#ea580c"/>',
      '<circle cx="106" cy="60" r="3" fill="#ffffff"/>',
      '</g>',
      '<g class="obj-tofu">',
      '<rect x="230" y="44" width="38" height="38" rx="5" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>',
      '<rect x="260" y="54" width="38" height="38" rx="5" fill="#fde68a" stroke="#b45309" stroke-width="2"/>',
      '</g>',
      T(200, 118, '2. Cá và đậu: đạm hai nguồn', '2. Fish & tofu: two proteins', { size: 21, weight: 800, fill: RED }),
    ].join('');
    return card(s, 172);
  })();

  var picChain3 = (function () {
    var s = [
      '<rect x="14" y="12" width="372" height="148" rx="12" fill="#faf5ff" stroke="#9333ea" stroke-width="2"/>',
      '<g class="obj-oil-drop">',
      '<path d="M142 32 Q168 68 142 88 Q116 68 142 32 Z" fill="#facc15" stroke="#a16207" stroke-width="2"/>',
      '</g>',
      '<g class="obj-peanuts">',
      '<ellipse cx="242" cy="66" rx="22" ry="14" fill="#d97706" stroke="#78350f" stroke-width="2"/>',
      '<ellipse cx="274" cy="58" rx="20" ry="13" fill="#b45309" stroke="#78350f" stroke-width="2"/>',
      '</g>',
      T(200, 118, '3. Dầu, lạc: chất béo', '3. Oil, peanuts: fat', { size: 21, weight: 800, fill: '#7e22ce' }),
    ].join('');
    return card(s, 172);
  })();

  var picChain4 = (function () {
    var s = [
      '<rect x="14" y="12" width="372" height="148" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>',
      '<g class="obj-greens">',
      '<circle cx="136" cy="64" r="24" fill="#4ade80" stroke="#15803d" stroke-width="2"/>',
      '<path d="M122 72 Q136 52 150 60" fill="none" stroke="#15803d" stroke-width="2.2"/>',
      '</g>',
      '<g class="obj-guava">',
      '<circle cx="258" cy="66" r="24" fill="#bef264" stroke="#4d7c0f" stroke-width="2"/>',
      '<ellipse cx="274" cy="42" rx="11" ry="5" transform="rotate(-24 274 42)" fill="#22c55e"/>',
      '</g>',
      T(200, 118, '4. Rau, ổi: vi-ta-min, khoáng', '4. Greens, guava: vitamins', { size: 21, weight: 800, fill: GREEN }),
    ].join('');
    return card(s, 172);
  })();

  /* Small foods drawn around (0, 0) */
  function food(kind, x, y, k) {
    var d = {
      shrimp: '<path d="M-24 6 Q-22 -20 4 -20 Q26 -18 24 6 Q22 20 8 20 Q18 8 12 0 Q4 -8 -8 0 Q-14 6 -12 14 Z" fill="#fb923c" stroke="#c2410c" stroke-width="2"/><path d="M-6 -18 L-4 -4 M8 -19 L6 -5 M19 -10 L12 -1" stroke="#c2410c" stroke-width="1.6"/><path d="M8 20 L2 28 M8 20 L14 28" stroke="#c2410c" stroke-width="4"/><circle cx="-18" cy="0" r="2" fill="#0f172a"/>',
      sesame: '<ellipse cx="0" cy="8" rx="40" ry="17" fill="#e2e8f0" stroke="#475569" stroke-width="2"/><ellipse cx="0" cy="1" rx="30" ry="12" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/><g fill="#92400e"><ellipse cx="-14" cy="0" rx="4" ry="2.2"/><ellipse cx="0" cy="-4" rx="4" ry="2.2"/><ellipse cx="14" cy="0" rx="4" ry="2.2"/><ellipse cx="-6" cy="5" rx="4" ry="2.2"/><ellipse cx="8" cy="6" rx="4" ry="2.2"/></g>',
      oil: '<rect x="-7" y="-40" width="14" height="12" rx="2" fill="#dc2626"/><path d="M-6 -28 H6 V-18 Q18 -12 18 0 V28 Q18 34 12 34 H-12 Q-18 34 -18 28 V0 Q-18 -12 -6 -18 Z" fill="#fde047" stroke="#a16207" stroke-width="2"/><rect x="-18" y="4" width="36" height="18" fill="#fef9c3" stroke="#a16207" stroke-width="1.4"/>',
      peanut: '<path d="M-24 0 Q-24 -14 -10 -13 Q0 -8 10 -13 Q24 -14 24 0 Q24 14 10 13 Q0 8 -10 13 Q-24 14 -24 0 Z" fill="#d6a55b" stroke="#78350f" stroke-width="2"/><path d="M-14 -5 V5 M-6 -5 V5 M8 -5 V5 M16 -5 V5" stroke="#92400e" stroke-width="1.4"/>',
      pork: '<rect x="-24" y="-16" width="48" height="32" rx="7" fill="#fda4af" stroke="#9f1239" stroke-width="2"/><rect x="-24" y="-7" width="48" height="8" fill="#fff1f2"/><rect x="-24" y="-16" width="48" height="6" rx="3" fill="#92400e"/>',
      bread: '<ellipse cx="0" cy="0" rx="26" ry="13" fill="#f59e0b" stroke="#92400e" stroke-width="2"/><path d="M-12 -6 L-6 5 M0 -7 L6 5 M12 -6 L17 3" stroke="#fef3c7" stroke-width="2.5"/>',
      egg: '<ellipse cx="0" cy="0" rx="20" ry="15" fill="#ffffff" stroke="#a16207" stroke-width="2"/><circle cx="0" cy="0" r="7.5" fill="#f59e0b"/>',
      cucumber: '<circle r="14" fill="#bbf7d0" stroke="#15803d" stroke-width="3.5"/><g fill="#4d7c0f"><circle cx="-5" cy="0" r="1.6"/><circle cx="5" cy="0" r="1.6"/><circle cx="0" cy="-5" r="1.6"/><circle cx="0" cy="5" r="1.6"/></g>',
      apple: '<circle cx="0" cy="2" r="14" fill="#ef4444" stroke="#991b1b" stroke-width="2"/><path d="M0 -12 L2 -20" stroke="#78350f" stroke-width="2.5"/><ellipse cx="8" cy="-17" rx="6" ry="3" fill="#22c55e"/>',
      potato: '<ellipse cx="0" cy="0" rx="25" ry="12" transform="rotate(-14)" fill="#c2410c" stroke="#7c2d12" stroke-width="2"/>',
      grapes: '<g fill="#7e22ce" stroke="#581c87" stroke-width="1"><circle cx="-8" cy="-6" r="7"/><circle cx="6" cy="-6" r="7"/><circle cx="-1" cy="5" r="7"/><circle cx="12" cy="4" r="7"/><circle cx="5" cy="15" r="7"/></g>',
      rice: '<path d="M0 -20 L22 16 Q22 20 18 20 H-18 Q-22 20 -22 16 Z" fill="#ffffff" stroke="#64748b" stroke-width="2" stroke-linejoin="round"/><rect x="-9" y="6" width="18" height="14" fill="#14532d"/>'
    }[kind];
    return '<g class="obj-food" transform="translate(' + x + ',' + y + ') scale(' + (k || 1) + ')">' + d + '</g>';
  }

  /* 3. Check 1 SVG: Mì sợi, Hạt vừng, Quả lê */
  var figTwoGroups = (function () {
    var s = food('shrimp', 74, 62, 1.4) + food('oil', 200, 62, 1.15) + food('sesame', 326, 66, 1.1);
    s += T(74, 134, 'Tôm hấp', 'Shrimp', { size: 22, weight: 800, fill: INK }) + T(200, 134, 'Dầu ăn', 'Cooking oil', { size: 22, weight: 800, fill: INK }) + T(326, 134, 'Vừng rang', 'Sesame', { size: 22, weight: 800, fill: INK });
    return card(s, 172);
  })();

  /* 4. Check 2 SVG: Bảng thực đơn 2 ngày (dữ liệu chỉ nằm trong bảng) */
  var figTwoDaysTable = (function () {
    var s = [
      '<rect x="12" y="10" width="376" height="248" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>',
      '<rect x="12" y="10" width="376" height="58" rx="12" fill="#e0f2fe"/>',
      '<line x1="12" y1="68" x2="388" y2="68" stroke="#94a3b8" stroke-width="1.6"/>',
      '<line x1="200" y1="10" x2="200" y2="258" stroke="#94a3b8" stroke-width="1.6"/>',
      T(106, 36, 'Thứ Năm', 'Thursday', { size: 21, weight: 800, fill: '#0c4a6e' }),
      T(294, 36, 'Thứ Sáu', 'Friday', { size: 21, weight: 800, fill: '#0c4a6e' }),
      T(106, 102, 'Bún trắng', 'White noodles', { size: 20, weight: 700, fill: INK }),
      T(106, 158, 'Chả lụa', 'Pork roll', { size: 20, weight: 700, fill: INK }),
      T(106, 214, 'Xôi đỗ', 'Bean sticky rice', { size: 20, weight: 700, fill: INK }),
      T(294, 102, 'Cơm, dầu mè', 'Rice, sesame oil', { size: 20, weight: 700, fill: INK }),
      T(294, 158, 'Đậu sốt cà', 'Tofu in tomato', { size: 20, weight: 700, fill: INK }),
      T(294, 214, 'Rau dền', 'Amaranth greens', { size: 20, weight: 700, fill: INK }),
    ].join('');
    return card(s, 270);
  })();

  function keyCard(inner, vi, en, col, bg) {
    return card('<rect x="14" y="12" width="372" height="148" rx="12" fill="' + bg + '" stroke="' + col + '" stroke-width="2"/>' + inner + T(200, 122, vi, en, { size: 21, weight: 800, fill: col }), 172);
  }
  var picKey1 = keyCard(food('rice', 76, 62) + food('pork', 160, 62) + food('oil', 238, 60, 0.95) + food('apple', 318, 64, 1.2), '1. Mỗi ngày đủ bốn nhóm', '1. All four groups each day', AMBER, '#fefce8');
  var picKey2 = keyCard(food('egg', 200, 60, 1.7), '2. Trứng: có đạm, có béo', '2. Egg: protein and fat', RED, '#fef2f2');
  var picKey3 = picChain2.replace('2. Cá và đậu: đạm hai nguồn', '3. Đạm từ con vật và từ cây').replace(/2\. Fish (&amp;|&) tofu: two proteins/, '3. Protein: animal and plant');
  var picKey4 = keyCard('<g fill="none" stroke="#475569" stroke-width="5" stroke-linecap="round"><path d="M154 66 H196"/><path d="M286 66 H328"/></g><ellipse cx="134" cy="66" rx="25" ry="14" fill="#e2e8f0" stroke="#475569" stroke-width="2"/><ellipse cx="266" cy="66" rx="25" ry="14" fill="#e2e8f0" stroke="#475569" stroke-width="2"/><path d="M122 64 Q134 54 146 64 Z M254 64 Q266 54 278 64 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>', '4. Đường, muối: chỉ một chút', '4. Sugar, salt: just a little', BLUE, '#eff6ff');

  /* 5. Summary 4-box illustrated overview (real icons in every box) */
  var figSummary = (function () {
    var W = 400, H = 360;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    /* Box 1: 4-group plate */
    s += '<rect x="10" y="12" width="186" height="162" rx="14" fill="#fefce8" stroke="#ca8a04" stroke-width="2.5"/>';
    s += '<g class="obj-sum-plate"><circle cx="103" cy="64" r="34" fill="#ffffff" stroke="#64748b" stroke-width="2"/>';
    s += '<line x1="69" y1="64" x2="137" y2="64" stroke="#cbd5e1" stroke-width="1.4"/><line x1="103" y1="30" x2="103" y2="98" stroke="#cbd5e1" stroke-width="1.4"/>';
    s += '<circle cx="87" cy="50" r="8" fill="#fde047"/><ellipse cx="119" cy="50" rx="9" ry="5.5" fill="#ef4444"/>';
    s += '<path d="M87 72 Q93 82 87 86 Q81 82 87 72 Z" fill="#a855f7"/><circle cx="119" cy="78" r="8" fill="#22c55e"/></g>';
    s += T(103, 126, '1. Đủ bốn nhóm', '1. Four groups', { size: 20, weight: 800, fill: AMBER });

    /* Box 2: Egg with 2 nutrient dots */
    s += '<rect x="204" y="12" width="186" height="162" rx="14" fill="#fff7ed" stroke="#ea580c" stroke-width="2.5"/>';
    s += '<g class="obj-sum-egg"><ellipse cx="282" cy="64" rx="32" ry="22" fill="#ffffff" stroke="#d97706" stroke-width="2"/><circle cx="282" cy="64" r="11" fill="#f59e0b"/>';
    s += '<circle cx="342" cy="52" r="8.5" fill="#ef4444"/><circle cx="342" cy="76" r="8.5" fill="#a855f7"/></g>';
    s += T(297, 126, '2. 1 món 2 nhóm', '2. Multi-nutrient', { size: 20, weight: 800, fill: '#c2410c' });

    /* Box 3: Fish + Tofu */
    s += '<rect x="10" y="186" width="186" height="162" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="2.5"/>';
    s += '<g class="obj-sum-pair"><ellipse cx="64" cy="238" rx="22" ry="12" fill="#ea580c" stroke="#9a3412" stroke-width="1.6"/><polygon points="84,238 98,228 98,248" fill="#ea580c"/>';
    s += '<rect x="118" y="224" width="24" height="24" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/><rect x="134" y="232" width="24" height="24" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/></g>';
    s += T(103, 300, '3. Đạm vật, cây', '3. Animal & plant', { size: 20, weight: 800, fill: GREEN });

    /* Box 4: Rice bowl + tiny spoon */
    s += '<rect x="204" y="186" width="186" height="162" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>';
    s += '<g class="obj-sum-portion"><path d="M236 244 Q272 272 308 244 Z" fill="#0284c7"/><path d="M244 244 Q272 212 300 244 Z" fill="#fefce8" stroke="#d97706" stroke-width="1.6"/>';
    s += '<ellipse cx="346" cy="246" rx="12" ry="6" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/><line x1="358" y1="246" x2="376" y2="238" stroke="#475569" stroke-width="3" stroke-linecap="round"/></g>';
    s += T(297, 300, '4. Ít đường, muối', '4. Low sugar, salt', { size: 20, weight: 800, fill: BLUE });

    return s + '</svg>';
  })();

  /* 6. P1 SVG: Khay chỉ có rau và quả */
  var figOnlyVeg = (function () {
    var s = food('oil', 80, 58, 1.05) + food('pork', 200, 62, 1.4) + food('peanut', 320, 62, 1.4);
    s += T(80, 126, 'Dầu ăn', 'Cooking oil', { size: 22, weight: 800, fill: INK }) + T(200, 126, 'Mỡ', 'Animal fat', { size: 22, weight: 800, fill: INK }) + T(320, 126, 'Lạc', 'Peanuts', { size: 22, weight: 800, fill: INK });
    return card(s, 164);
  })();

  /* 7. P2 SVG: Đổi đậu phụ lấy thêm bánh mì */
  var figSwapTofu = (function () {
    var s = [
      '<rect x="14" y="12" width="372" height="196" rx="14" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>',
      '<g class="obj-bread1"><ellipse cx="76" cy="84" rx="40" ry="20" fill="#fde68a" stroke="#b45309" stroke-width="2"/><line x1="60" y1="74" x2="72" y2="90" stroke="#b45309" stroke-width="2"/><line x1="82" y1="74" x2="94" y2="90" stroke="#b45309" stroke-width="2"/></g>',
      '<g class="obj-tofu-out"><rect x="142" y="64" width="36" height="36" rx="5" fill="#fef3c7" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/><line x1="142" y1="64" x2="178" y2="100" stroke="#dc2626" stroke-width="2.5"/></g>',
      '<path d="M188 82 L214 82" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/><polygon points="214,76 224,82 214,88" fill="#0f172a"/>',
      '<g class="obj-bread2"><ellipse cx="268" cy="84" rx="34" ry="18" fill="#fde68a" stroke="#b45309" stroke-width="2"/></g>',
      '<g class="obj-oil-veg"><path d="M348 44 Q362 66 348 80 Q334 66 348 44 Z" fill="#facc15" stroke="#a16207" stroke-width="1.8"/><circle cx="348" cy="112" r="16" fill="#16a34a" stroke="#14532d" stroke-width="1.8"/><rect x="343" y="126" width="10" height="14" rx="3" fill="#86efac"/></g>',
      T(186, 162, 'Bỏ đậu phụ, thêm bánh mì', 'Remove tofu, add bread', { size: 21, weight: 800, fill: INK }),
    ].join('');
    return card(s, 220);
  })();

  /* 8. P3 SVG: Dải lịch 4 ngày */
  var figWeekStrip = (function () {
    var s = [
      '<rect x="14" y="12" width="372" height="206" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>',
      '<rect x="24" y="24" width="80" height="114" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
      '<rect x="114" y="24" width="80" height="114" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>',
      '<rect x="204" y="24" width="80" height="114" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
      '<rect x="294" y="24" width="80" height="114" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
      '<g class="obj-d1"><circle cx="64" cy="106" r="18" fill="#ffffff" stroke="#16a34a" stroke-width="2"/><circle cx="58" cy="102" r="4.5" fill="#eab308"/><circle cx="70" cy="102" r="4.5" fill="#ef4444"/><circle cx="64" cy="112" r="4.5" fill="#22c55e"/></g>',
      '<g class="obj-d2"><circle cx="154" cy="106" r="18" fill="#ffffff" stroke="#d97706" stroke-width="2"/><circle cx="148" cy="106" r="5.5" fill="#fde047"/><circle cx="160" cy="106" r="5.5" fill="#f59e0b"/></g>',
      '<g class="obj-d3"><circle cx="244" cy="106" r="18" fill="#ffffff" stroke="#16a34a" stroke-width="2"/><circle cx="238" cy="102" r="4.5" fill="#eab308"/><circle cx="250" cy="102" r="4.5" fill="#ef4444"/><circle cx="244" cy="112" r="4.5" fill="#22c55e"/></g>',
      '<g class="obj-d4"><circle cx="334" cy="106" r="18" fill="#ffffff" stroke="#16a34a" stroke-width="2"/><circle cx="328" cy="102" r="4.5" fill="#eab308"/><circle cx="340" cy="102" r="4.5" fill="#ef4444"/><circle cx="334" cy="112" r="4.5" fill="#22c55e"/></g>',
      T(64, 52, 'T2', 'Mon', { size: 20, weight: 800, fill: '#14532d' }),
      T(154, 52, 'T3', 'Tue', { size: 20, weight: 800, fill: '#92400e' }),
      T(244, 52, 'T4', 'Wed', { size: 20, weight: 800, fill: '#14532d' }),
      T(334, 52, 'T5', 'Thu', { size: 20, weight: 800, fill: '#14532d' }),
      T(200, 174, 'Bữa tối của nhà Lan', 'Dinners at Lan’s home', { size: 21, weight: 800, fill: INK }),
    ].join('');
    return card(s, 232);
  })();

  /* 9. P4 SVG: Bảng đường và muối ẩn (dữ liệu chỉ nằm trong bảng) */
  var figSugarSaltTable = (function () {
    var s = [
      '<rect x="10" y="10" width="380" height="248" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>',
      '<rect x="10" y="10" width="380" height="58" rx="12" fill="#f1f5f9"/>',
      '<line x1="10" y1="68" x2="390" y2="68" stroke="#94a3b8" stroke-width="1.6"/>',
      '<line x1="10" y1="130" x2="390" y2="130" stroke="#e2e8f0" stroke-width="1.4"/>',
      '<line x1="10" y1="194" x2="390" y2="194" stroke="#e2e8f0" stroke-width="1.4"/>',
      '<line x1="194" y1="10" x2="194" y2="258" stroke="#cbd5e1" stroke-width="1.4"/>',
      '<line x1="292" y1="10" x2="292" y2="258" stroke="#cbd5e1" stroke-width="1.4"/>',
      T(102, 36, 'Món ăn xế', 'Snack', { size: 20, weight: 800, fill: INK }),
      T(243, 36, 'Đường', 'Sugar', { size: 20, weight: 800, fill: INK }),
      T(341, 36, 'Muối', 'Salt', { size: 20, weight: 800, fill: INK }),
      T(102, 94, 'Trà sữa', 'Bubble tea', { size: 20, weight: 700, fill: INK }),
      T(243, 94, 'Nhiều', 'High', { size: 20, weight: 800, fill: RED }),
      T(341, 94, 'Ít', 'Low', { size: 20, weight: 800, fill: GREEN }),
      T(102, 158, 'Khoai chiên gói', 'Packet crisps', { size: 20, weight: 700, fill: INK }),
      T(243, 158, 'Ít', 'Low', { size: 20, weight: 800, fill: GREEN }),
      T(341, 158, 'Nhiều', 'High', { size: 20, weight: 800, fill: RED }),
      T(102, 220, 'Sữa, bánh quy', 'Milk, biscuits', { size: 20, weight: 700, fill: INK }),
      T(243, 220, 'Ít', 'Low', { size: 20, weight: 800, fill: GREEN }),
      T(341, 220, 'Ít', 'Low', { size: 20, weight: 800, fill: GREEN }),
    ].join('');
    return card(s, 270);
  })();

  /* 10. A1 SVG: Tiệc sinh nhật, gỏi cuốn + dị ứng lạc */
  var figPartyAllergy = (function () {
    var s = '';
    [[40, 34], [54, 74]].forEach(function (p) {
      s += '<rect x="' + p[0] + '" y="' + p[1] + '" width="96" height="32" rx="15" fill="#fefce8" stroke="#94a3b8" stroke-width="2"/><circle cx="' + (p[0] + 32) + '" cy="' + (p[1] + 16) + '" r="8" fill="#22c55e"/><circle cx="' + (p[0] + 62) + '" cy="' + (p[1] + 16) + '" r="8" fill="#fb923c"/>';
    });
    s += '<path d="M236 66 Q290 128 344 66 Z" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><ellipse cx="290" cy="66" rx="54" ry="15" fill="#d97706" stroke="#92400e" stroke-width="2"/>' + food('peanut', 270, 65, 0.42) + food('peanut', 306, 68, 0.42) + food('peanut', 290, 59, 0.42);
    s += T(95, 142, 'Gỏi cuốn', 'Spring rolls', { size: 22, weight: 800, fill: INK }) + T(290, 142, 'Nước chấm có lạc', 'Peanut dip', { size: 22, weight: 800, fill: INK });
    return card(s, 180);
  })();

  /* 11. A2 SVG: Ba hộp đồ ăn đi dã ngoại */
  var figPicnicBoxes = (function () {
    var s = '';
    [['potato', 'grapes', 'cucumber'], ['bread', 'egg', 'cucumber', 'apple'], ['rice', 'pork', 'peanut']].forEach(function (f, i) {
      var x = 12 + i * 130;
      s += '<rect x="' + x + '" y="12" width="116" height="116" rx="12" fill="#f8fafc" stroke="#475569" stroke-width="2"/>';
      f.forEach(function (k, j) { s += food(k, x + (f.length === 3 && j === 2 ? 58 : 32 + (j % 2) * 54), 44 + (j > 1 ? 54 : 0), 0.95); });
      s += T(x + 58, 156, 'Hộp ' + (i + 1), 'Box ' + (i + 1), { size: 22, weight: 800, fill: INK });
    });
    return card(s, 194);
  })();

  KL.registerLesson({
    id: 's4-balanced-meals',
    version: 1,
    minutes: 25,
    summary: q('Phối hợp nhiều món đủ bốn nhóm chất, đổi món trong tuần, ăn ít đường muối và biết đổi món an toàn.',
      'Combine dishes across four nutrient groups, vary weekly meals, keep sugar and salt low, and make safe swaps.'),

    terms: [
      { vi: 'bữa ăn cân đối', en: 'balanced meal', note: q('phối hợp nhiều món đủ bột đường, đạm, béo, vi-ta-min và chất khoáng', 'combining dishes for carbs, protein, fats, vitamins and minerals') },
      { vi: 'đạm thực vật', en: 'plant protein', note: q('chất đạm có trong các loại đậu, đậu phụ, lạc và hạt vừng', 'protein found in beans, tofu, peanuts and sesame seeds') },
      { vi: 'đường và muối ẩn', en: 'hidden sugar and salt', note: q('đường hoặc muối có sẵn trong nước ngọt, nước chấm và đồ đóng gói', 'sugar or salt already inside sweet drinks, sauces and packaged snacks') },
      { vi: 'đổi món cùng nhóm', en: 'same-group swap', note: q('thay món không ăn được bằng món khác giàu cùng nhóm chất', 'replacing a food you cannot eat with another in the same group') },
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Khoa học 4: Chế độ ăn uống cân bằng', 'Grade 4 Science: Balanced diet (Vietnamese)'),
        url: search('Khoa học lớp 4 chế độ ăn uống cân bằng') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Bốn nhóm chất dinh dưỡng cho học sinh (tiếng Anh)', 'Four food groups and balanced meals for kids (English)'),
        url: search('balanced diet food groups for kids primary science') },
    ],

    steps: {
      hook: {
        scenario: q('Minh rất thích gà rán và xôi trắng nên bữa nào cũng chỉ muốn ăn hai món đó.',
          'Minh loves fried chicken and sticky rice and wants only those two dishes at every meal.'),
        figure: { svg: figHook, alt: q('Khay ăn chỉ có một miếng gà rán và một bát xôi trắng, không có rau hay quả.', 'A tray holding only fried chicken and sticky rice, with no vegetables or fruit.') },
        prompt: q('Theo con, bữa nào cũng chỉ ăn hai món Minh thích như vậy có đủ chất không?',
          'Does eating only Minh’s two favourite dishes at every meal give every nutrient?'),
        options: [
          { text: q('Đủ rồi, vì ăn xong thấy rất no', 'Yes, because he feels full afterwards') },
          { text: q('Chưa đủ, vì còn thiếu nhóm rau quả', 'Not yet, as fruit and veg are missing') },
          { text: q('Đủ rồi, vì gà rán có nhiều chất đạm', 'Yes, as fried chicken has lots of protein') },
        ],
        answer: 1,
        reveal: q('Hai món này cho bột đường, đạm và béo, nhưng gần như không có rau quả. No bụng chưa chắc đã đủ chất.',
          'These two dishes give carbs, protein and fat, but almost no fruit or vegetables. Feeling full does not mean you have every nutrient.'),
      },

      explore: {
        intro: q('**Thực đơn 3 ngày:** xếp bữa trưa từ 14 món quen thuộc, bật **Soi chất** để xem nhóm chất rồi thử **Đoán trước**.',
          '**3-day menu:** build lunches from 14 familiar dishes, tap **Inspect food** to see nutrient groups, then try **Predict**.'),
        widget: 's4-balanced-meals/week',
        tasks: [
          { id: 't-meal', auto: true, text: q('Xếp **1 bữa trưa** đủ cả **4 nhóm chất** với tối đa 4 món.', 'Build **1 lunch** covering all **4 nutrient groups** in at most 4 dishes.') },
          { id: 't-week', auto: true, text: q('Xếp đủ **3 ngày**: bữa nào cũng đủ nhóm, không món nào quá 2 ngày, có cả đạm vật và đạm cây.', 'Fill all **3 days**: every day complete, no dish over 2 days, both animal and plant protein.') },
          { id: 't-predict', auto: true, text: q('Vào **Đoán trước**, chọn món bù cho Nam bị dị ứng cá rồi bấm **Xem kết quả**.', 'Open **Predict**, pick a swap for Nam’s fish allergy, then tap **Reveal result**.') },
        ],
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Bốn nhóm chất trong bữa cơm hằng ngày', 'Four nutrient groups in daily meals'), items: [
            { svg: picChain1, alt: q('Bát cơm và củ khoai lang thuộc nhóm bột đường.', 'Bowl of rice and sweet potato for carbohydrates.'),
              text: q('Cơm, khoai cung cấp chất bột đường cho hoạt động.', 'Rice and sweet potatoes supply carbs for daily activity.') },
            { svg: picChain2, alt: q('Con cá và miếng đậu phụ minh hoạ hai nguồn chất đạm.', 'Fish and tofu showing animal and plant protein.'),
              text: q('Cá và đậu ghép đạm từ con vật với đạm từ cây.', 'Fish and tofu pair animal protein with plant protein.') },
            { svg: picChain3, alt: q('Giọt dầu lạc và hạt lạc cung cấp chất béo thực vật.', 'Drop of oil and peanuts providing plant fat.'),
              text: q('Dầu ăn, lạc, vừng có nhiều chất béo.', 'Cooking oil, peanuts and sesame are rich in fat.') },
            { svg: picChain4, alt: q('Rau xanh và quả ổi giàu vi-ta-min và chất khoáng.', 'Green leaves and guava rich in vitamins and minerals.'),
              text: q('Rau xanh, quả chín thêm vi-ta-min và chất khoáng.', 'Greens and fruit add vitamins and minerals.') },
          ] },

          { type: 'callout', kind: 'myth', text: q('**“Uống nước ép thay được ăn rau.”** Không phải. Nước ép mất nhiều chất xơ và hay có thêm đường. Ăn cả rau, cả quả tốt hơn.',
            '**“Juice can take the place of vegetables.”** Not so. Juice loses most of the fibre and often has added sugar. Whole vegetables and fruit are better.') },

          { type: 'check', question: { id: 's4bm-c1', type: 'mcq',
            prompt: q('Món nào trong hình có nhiều cả chất đạm lẫn chất béo?', 'Which food in the picture is rich in both protein and fat?'),
            figure: { svg: figTwoGroups, alt: q('Đĩa tôm hấp, chai dầu ăn và đĩa vừng rang.', 'Steamed shrimp, a bottle of cooking oil and a plate of roasted sesame seeds.') },
            options: [
              { text: q('Tôm hấp', 'Steamed shrimp'), feedback: q('Tôm có nhiều đạm. Nhưng tôm hấp có nhiều chất béo không?', 'Shrimp has lots of protein. But is steamed shrimp rich in fat?') },
              { text: q('Dầu ăn', 'Cooking oil'), feedback: q('Dầu ăn gần như chỉ có chất béo. Con tìm món có thêm chất đạm.', 'Cooking oil is almost all fat. Look for a food with protein as well.') },
              { text: q('Vừng rang', 'Roasted sesame'), correct: true, feedback: q('Đúng rồi. Hạt vừng ép ra dầu được, lại có nhiều đạm từ cây.', 'Right. Sesame seeds can be pressed for oil and also have plenty of plant protein.') }
            ],
            explain: q('Một món có thể có nhiều hai nhóm chất. Vừng rang có nhiều cả đạm lẫn béo, đều từ cây.', 'One food can be rich in two groups. Roasted sesame has plenty of both protein and fat, all from a plant.') } },

          { type: 'check', question: { id: 's4bm-c2', type: 'mcq',
            prompt: q('Đọc thực đơn hai bữa trưa. Bữa nào có đủ bốn nhóm chất?', 'Read the two lunch menus. Which lunch has all four nutrient groups?'),
            figure: { svg: figTwoDaysTable, alt: q('Bảng thực đơn: Thứ Năm có bún, chả lụa, xôi đỗ; Thứ Sáu có cơm, dầu mè, đậu sốt cà, rau dền.', 'Menu table: Thursday has noodles, pork roll and bean sticky rice; Friday has rice, sesame oil, tofu in tomato and amaranth greens.') },
            options: [
              { text: q('Thứ Sáu', 'Friday'), correct: true, feedback: q('Đúng rồi. Cơm cho bột đường, đậu cho đạm, dầu mè cho béo, rau dền cho vi-ta-min.', 'Right. Rice gives carbs, tofu gives protein, sesame oil gives fat and the greens give vitamins.') },
              { text: q('Thứ Năm', 'Thursday'), feedback: q('Con tìm trong cột Thứ Năm xem có món rau hay quả nào không.', 'Look down the Thursday column. Is there any vegetable or fruit?') },
              { text: q('Cả hai ngày', 'Both days'), feedback: q('Cả hai ngày đều có đạm và bột đường. Con xem tiếp nhóm vi-ta-min.', 'Both days have protein and carbs. Now check the vitamin group.') }
            ],
            explain: q('Bữa Thứ Năm có hai món bột đường và một món thịt nhưng không có rau quả. Bữa Thứ Sáu đủ bốn nhóm.', 'Thursday has two starchy dishes and some meat, but no vegetables or fruit. Friday has all four groups.') } },
        ],
      },

      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ 4 ô minh hoạ: 1. Đĩa bốn nhóm chất; 2. Quả trứng giàu hai nhóm chất; 3. Cá cùng đậu phụ; 4. Bát cơm với thìa đường muối nhỏ.',
            '4-box illustrated summary: 1. Four-group plate; 2. Egg with two nutrients; 3. Fish and tofu; 4. Rice bowl with tiny sugar/salt spoon.'),
          caption: q('Bốn nguyên tắc phối hợp bữa ăn cân đối.', 'Four principles for balanced meals.') },
        keyPoints: [
          { svg: picKey1, alt: q('Cơm nắm, thịt, dầu ăn và quả táo.', 'A rice ball, meat, oil and an apple.'),
            text: q('Phối hợp đủ bốn nhóm chất mỗi ngày.', 'Combine all four nutrient groups each day.') },
          { svg: picKey2, alt: q('Quả trứng rán.', 'A fried egg.'),
            text: q('Một món có thể giàu hai nhóm chất.', 'One dish can supply two nutrient groups.') },
          { svg: picKey3, alt: q('Con cá và miếng đậu phụ.', 'A fish and tofu.'),
            text: q('Đổi món và ghép đạm vật, đạm cây.', 'Vary dishes and pair animal, plant protein.') },
          { svg: picKey4, alt: q('Một thìa nhỏ đường và một thìa nhỏ muối.', 'A small spoon of sugar and a small spoon of salt.'),
            text: q('Ăn đủ nhóm chính, ít đường và muối.', 'Eat enough staples, little sugar and salt.') },
        ],
        links: [
          { lesson: 's4-nutrition-diseases', note: q('Ở bài Ăn thiếu chất, ăn thừa chất, con đã biết cơ thể cần cân đối lâu dài.', 'From Nutrient imbalance, you already know our bodies need steady balance over time.') },
        ],
      },

      practice: {
        questions: [
          { id: 's4bm-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Hoa nói: “Chất béo không tốt, nên mình bỏ hẳn dầu, mỡ và lạc.” Hoa nên sửa thế nào?', 'Hoa says: “Fat is bad for us, so I have stopped eating oil, animal fat and peanuts.” How should she fix this idea?'),
            figure: { svg: figOnlyVeg, alt: q('Chai dầu ăn, miếng thịt mỡ và hạt lạc.', 'A bottle of oil, a piece of fatty pork and a peanut.') },
            options: [
              { text: q('Bỏ được, nếu ăn thêm cơm', 'She can, if she eats more rice'), feedback: q('Cơm cho nhóm chất nào? Có phải chất béo không?', 'Which group does rice give? Is it fat?') },
              { text: q('Không bỏ hẳn, ăn vừa phải thôi', 'Keep some, in small amounts'), correct: true, feedback: q('Đúng rồi. Cơ thể cần chất béo, chỉ không nên ăn quá nhiều.', 'Right. The body needs fat, just not too much of it.') },
              { text: q('Bỏ được, nếu ăn thêm rau quả', 'She can, if she eats more veg'), feedback: q('Rau quả rất tốt, nhưng rau quả có nhiều chất béo không?', 'Vegetables and fruit are great, but are they rich in fat?') }
            ],
            explain: q('Chất béo cho năng lượng và giúp cơ thể dùng được một số vi-ta-min. Vì vậy chỉ ăn vừa phải, không bỏ hẳn.', 'Fat gives energy and helps the body use some vitamins. So eat it in small amounts, but do not cut it out.') },

          { id: 's4bm-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Khay tối có bánh mì, đậu phụ, dầu ô-liu và súp lơ. Nếu đổi đậu phụ lấy thêm bánh mì thì khay thiếu nhóm nào?', 'A dinner tray has bread, tofu, olive oil and broccoli. If the tofu is swapped for more bread, which group is missing?'),
            figure: { svg: figSwapTofu, alt: q('Khay tối có bánh mì, dầu ô-liu, súp lơ; đậu phụ bị gạch bỏ và thay bằng bánh mì.', 'A dinner tray with bread, olive oil and broccoli; the tofu is crossed out and replaced by bread.') },
            options: [
              { text: q('Bột đường', 'The carb group'), feedback: q('Khay có tới hai phần bánh mì. Bánh mì cho nhóm nào?', 'The tray now has two portions of bread. Which group does bread give?') },
              { text: q('Vi-ta-min', 'The vitamin group'), feedback: q('Súp lơ vẫn còn trên khay. Con xem món nào vừa bị lấy đi.', 'The broccoli is still there. Check which dish was taken away.') },
              { text: q('Chất đạm', 'The protein group'), correct: true, feedback: q('Đúng rồi. Trên khay chỉ có đậu phụ là món nhiều đạm.', 'Right. Tofu was the only dish on the tray rich in protein.') }
            ],
            explain: q('Đậu phụ cho chất đạm. Đổi lấy bánh mì thì khay no hơn nhưng không còn món nào nhiều đạm.', 'Tofu gives protein. With bread in its place, the tray is filling but has no protein-rich dish.') },

          { id: 's4bm-p3', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Ăn thiếu chất: bệnh do thiếu chất đến từ việc ăn thiếu lâu ngày. Tối thứ Ba nhà Lan chỉ kịp ăn cháo trứng, không có rau. Nên làm gì?', 'Connecting to Too little or too much: illness comes from missing nutrients for a long time. On Tuesday, Lan’s family only had time for egg porridge, with no vegetables. What should they do?'),
            figure: { svg: figWeekStrip, alt: q('Bốn ngày từ thứ Hai tới thứ Năm: thứ Ba chỉ có cháo và trứng, các ngày khác đủ món.', 'Four days from Monday to Thursday: Tuesday has only porridge and egg; the other days have varied dishes.') },
            options: [
              { text: q('Ăn thêm rau quả ở các bữa sau', 'Eat more fruit and veg at later meals'), correct: true, feedback: q('Đúng rồi. Một bữa thiếu thì bù ở bữa sau. Ta nhìn cả ngày, cả tuần.', 'Right. If one meal lacks something, make up for it later. Look at the whole day and week.') },
              { text: q('Hôm sau bỏ cơm, chỉ ăn rau', 'Skip rice next day, eat only veg'), feedback: q('Làm vậy thì hôm sau lại thiếu nhóm nào?', 'Then which groups would be missing the next day?') },
              { text: q('Đi khám ngay vì đã thiếu chất', 'See a doctor now for poor nutrition'), feedback: q('Lan chỉ thiếu rau một bữa. Con nhìn các ngày khác trong hình xem.', 'Lan missed vegetables at just one meal. Look at the other days in the picture.') }
            ],
            explain: q('Một bữa đơn giản chưa làm ai ốm. Quan trọng là cả tuần ăn đủ nhóm và đổi món.', 'One simple meal does not make anyone ill. What matters is having all the groups and changing dishes through the week.') },

          { id: 's4bm-p4', type: 'mcq', kind: 'explain',
            prompt: q('Đọc bảng ba món ăn xế. Món nào hợp để ăn thường xuyên hơn?', 'Read the table of three snacks. Which one is better to have often?'),
            figure: { svg: figSugarSaltTable, alt: q('Bảng đường và muối của trà sữa, khoai chiên gói, sữa không đường với bánh quy nhạt.', 'Sugar and salt table for bubble tea, packet crisps, and plain milk with biscuits.') },
            options: [
              { text: q('Trà sữa, vì có ít muối', 'Bubble tea, as it is low in salt'), feedback: q('Con đọc cả hai cột. Cột Đường của trà sữa ghi gì?', 'Read both columns. What does the Sugar column say for bubble tea?') },
              { text: q('Sữa và bánh quy, vì ít cả hai', 'Milk and biscuits, as both are low'), correct: true, feedback: q('Đúng rồi. Phải xem cả đường lẫn muối, không chỉ một cột.', 'Right. Check both sugar and salt, not just one column.') },
              { text: q('Khoai chiên gói, vì có ít đường', 'Packet crisps, as they are low in sugar'), feedback: q('Khoai ít đường thật. Còn cột Muối thì sao?', 'It is true they are low in sugar. What about the Salt column?') }
            ],
            explain: q('Vị ngọt hay mặn chưa nói hết. Bảng cho thấy chỉ sữa và bánh quy có ít cả đường lẫn muối.', 'Taste does not tell you everything. The table shows that only the milk and biscuits are low in both sugar and salt.') },
        ],
      },

      apply: {
        intro: q('Khi dự tiệc hay đi dã ngoại, ta vẫn áp dụng phối hợp đủ nhóm chất và tôn trọng nhu cầu ăn uống của bạn.',
          'At parties or on picnics, we still combine nutrient groups and respect each friend’s dietary needs.'),
        questions: [
          { id: 's4bm-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Tiệc sinh nhật có gỏi cuốn chấm nước có lạc. Mai bị dị ứng lạc. Các bạn nên làm gì?', 'A birthday party has spring rolls with a peanut dip. Mai is allergic to peanuts. What should her friends do?'),
            figure: { svg: figPartyAllergy, alt: q('Hai chiếc gỏi cuốn và bát nước chấm có lạc.', 'Two spring rolls and a bowl of peanut dip.') },
            options: [
              { text: q('Nhờ người lớn pha bát riêng, không lạc', 'Ask an adult for a separate peanut-free dip'), correct: true, feedback: q('Đúng rồi. Bát, thìa để riêng và hỏi Mai cùng người lớn xem còn phải tránh món nào.', 'Right. Keep the bowl and spoon separate, and ask Mai and an adult what else she must avoid.') },
              { text: q('Vớt hết hạt lạc ra rồi mời Mai chấm', 'Take out the peanuts, then share the dip'), feedback: q('Vớt hạt ra rồi thì trong nước chấm còn vụn lạc, dầu lạc không?', 'With the nuts gone, are there still peanut bits and oil in the dip?') },
              { text: q('Mời Mai chấm thử một chút xem sao', 'Let Mai try just a little and see'), feedback: q('Không được thử. Với người dị ứng, một chút lạc cũng có thể rất nguy hiểm.', 'Never test it. For someone with an allergy, even a little peanut can be very dangerous.') }
            ],
            explain: q('Lạc trong nước chấm không lấy ra hết được. Pha bát riêng thì Mai được ăn cùng các bạn mà vẫn an toàn.', 'You cannot take all the peanut out of a dip. With a separate bowl, Mai can eat with her friends and stay safe.') },

          { id: 's4bm-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Lớp con đi dã ngoại buổi sáng. Hộp đồ ăn nào trong hình có đủ bốn nhóm chất?', 'Your class is going on a morning picnic. Which lunch box in the picture has all four nutrient groups?'),
            figure: { svg: figPicnicBoxes, alt: q('Hộp 1: khoai lang, nho, dưa chuột. Hộp 2: bánh mì, trứng, dưa chuột, táo. Hộp 3: cơm nắm, thịt, lạc.', 'Box 1: sweet potato, grapes, cucumber. Box 2: bread, egg, cucumber, apple. Box 3: rice ball, pork, peanuts.') },
            options: [
              { text: q('Hộp 1', 'Box 1'), feedback: q('Hộp 1 có bột đường và rau quả. Con tìm xem có món nào nhiều đạm không.', 'Box 1 has carbs, fruit and veg. Can you find anything rich in protein?') },
              { text: q('Hộp 3', 'Box 3'), feedback: q('Hộp 3 có cơm, thịt, lạc. Con tìm xem có rau hay quả không.', 'Box 3 has rice, pork and peanuts. Can you find any vegetables or fruit?') },
              { text: q('Hộp 2', 'Box 2'), correct: true, feedback: q('Đúng rồi. Trứng có cả đạm lẫn béo nên bốn món là đủ.', 'Right. Egg has both protein and fat, so four foods are enough.') }
            ],
            explain: q('Bánh mì cho bột đường, trứng cho đạm và béo, dưa chuột và táo cho vi-ta-min, chất khoáng.', 'Bread gives carbs, egg gives protein and fat, and cucumber and apple give vitamins and minerals.') },
        ],
        mission: q('**Thử ở nhà:** tối nay con thử kể tên các món trên mâm cơm nhà mình và xem mâm cơm đã có đủ bốn nhóm chất chưa nhé.',
          '**Try at home:** at dinner tonight, name each dish on your family table and check whether all four nutrient groups are present.'),
      },

      review: {
        cards: [
          { id: 'r-why', front: q('Vì sao không thể chỉ ăn mãi một món con thích?', 'Why can we not eat only one favourite food?'),
            back: q('Vì không món nào chứa đủ cả bốn nhóm: bột đường, đạm, béo, vi-ta-min và chất khoáng.', 'No single dish contains all four groups: carbs, protein, fats, vitamins and minerals.') },
          { id: 'r-multi', front: q('Mỗi món ăn có chỉ thuộc đúng một nhóm chất không?', 'Does every food belong to only one group?'),
            back: q('Không. Nhiều món giàu hai nhóm cùng lúc, như trứng, cá, lạc, vừng hay khoai lang.', 'No. Many foods provide two groups at once, such as eggs, fish, peanuts, sesame or sweet potatoes.') },
          { id: 'r-protein', front: q('Nên chọn nguồn chất đạm thế nào trong tuần?', 'How should we choose protein sources across the week?'),
            back: q('Kết hợp đạm từ con vật (cá, trứng, thịt) với đạm từ cây (đậu phụ, lạc, vừng) và đổi món.', 'Pair animal protein (fish, eggs, meat) with plant protein (tofu, peanuts, sesame) and vary dishes.') },
          { id: 'r-hidden', front: q('Cần chú ý gì về đường và muối trong bữa ăn?', 'What should we watch for with sugar and salt?'),
            back: q('Ăn ít đường và muối, kể cả đường, muối ẩn trong nước ngọt, bánh mặn và đồ đóng gói.', 'Keep sugar and salt low, including hidden amounts in sweet drinks, salty snacks and packaged foods.') },
          { id: 'r-swap', front: q('Nếu bạn bị dị ứng hoặc ăn chay thì xử lí bữa ăn ra sao?', 'How do we adapt a meal for allergies or vegetarian diets?'),
            back: q('Tôn trọng bạn và thay bằng một món khác giàu cùng nhóm chất dinh dưỡng.', 'Respect their needs and swap in another food from the same nutrient group.') },
        ],
      },
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
