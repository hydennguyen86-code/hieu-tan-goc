/* Lesson: b8-asthma — Bệnh hen: trong cơn hen đường dẫn khí hẹp lại thế nào, vì sao thở ra khó hơn, thứ gì gợi cơn, giúp bạn thế nào (KHTN 8, Bài 34). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang; bản GINA đọc phần chữ của tệp PDF, chỉ các mục nêu dưới đây):
 * - Ba thay đổi làm ống hẹp (cơ co thắt, thành ống dày lên do viêm, chất nhầy), dòng khí thở ra bị giảm; thứ khởi phát (nhiễm virus, bụi nhà, lông thú, phấn hoa, nấm mốc, khói thuốc lá và thuốc lá điện tử, gắng sức, căng thẳng);
 *   cần thuốc cắt cơn hơn 2 lần mỗi tuần hay thức giấc ban đêm là dấu hiệu chưa kiểm soát tốt; đa số người bệnh còn viêm cả khi ít triệu chứng; có lọ vừa duy trì vừa cắt cơn (ICS-formoterol); kế hoạch hành động viết cho từng người;
 *   kiểm soát tốt thì vẫn tập thể thao: GINA, Hướng dẫn tóm tắt 2025, bản tiếng Việt, https://ginasthma.org/wp-content/uploads/2025/11/GINA-2025-Summary-Guide-Vietnamese-WMS.pdf .
 * - Viêm và cơ siết quanh ống; cảm, thời tiết, bụi, khói, phấn hoa, lông thú; bệnh không lây; chưa chữa dứt được nhưng kiểm soát được, sống năng động: WHO, Asthma (2026-04-28), https://www.who.int/news-room/fact-sheets/detail/asthma .
 * - Ống hẹp làm khí khó ra khi thở ra: NHLBI, NIH, https://www.nhlbi.nih.gov/health/asthma . Đường dẫn khí hẹp bớt khi thể tích phổi giảm nên khò khè hay nghe lúc thở ra: MSD Manual, Wheezing (2026-09),
 *   https://www.msdmanuals.com/professional/pulmonary-disorders/symptoms-of-pulmonary-disorders/wheezing . Ống trong ngực rộng ra khi hít vào, nhỏ lại khi thở ra: Loyola University,
 *   https://www.lumen.luc.edu/lumen/meded/medicine/pulmonar/apd/partial_airway_obstruction.htm . Bẫy khí, phổi căng phồng, thì thở ra kéo dài; FEV1/FVC giảm khi ống hẹp, mức bình thường 85% ở tuổi 8–19; khí lạnh, gắng sức:
 *   MSD Manual tiếng Việt, Hen (2025-04), https://www.msdmanuals.com/vi/professional/rối-loạn-chức-năng-hô-hấp/hen-phế-quản-và-các-rối-loạn-liên-quan/hen .
 * - Lên cơn: ngồi thẳng, giữ bình tĩnh; gọi cấp cứu khi nặng lên, khi dùng thuốc không đỡ hoặc KHÔNG có thuốc bên mình; đỡ rồi vẫn gặp bác sĩ trong 2 ngày; nên vận động: NHS (2025-04-07), https://www.nhs.uk/conditions/asthma/ .
 *   Trấn an, giúp ngồi dậy, giúp dùng thuốc cắt cơn: Asthma + Lung UK (2024-06-05), https://www.asthmaandlung.org.uk/conditions/asthma/asthma-attacks . Không để người bệnh một mình, không có thuốc thì gọi ngay, chỉ nói được một hai từ, lơ mơ, môi tím:
 *   Better Health Channel, bang Victoria (2025-11-12), https://www.betterhealth.vic.gov.au/health/conditionsandtreatments/asthma-emergency-first-aid .
 * - Thuốc kiểm soát dùng cả khi thấy khoẻ, thuốc cắt cơn dùng khi có triệu chứng: MedlinePlus (2025-01-01), https://medlineplus.gov/ency/article/000141.htm .
 * - Lau bằng khăn ẩm, người bị hen nên ra khỏi chỗ đang dọn bụi: EPA (2024-04-15), https://content.govdelivery.com/accounts/USEPAIAQ/bulletins/391e50d .
 * - Ba ô xanh, vàng, đỏ của kế hoạch; khói nhang là thứ gợi cơn; ô xanh cần đủ mọi điều, ô vàng chỉ cần một: DC Health, Kế hoạch hành động ứng phó hen suyễn (tiếng Việt, PDF).
 * Việt Nam và nước ngoài: Bộ Y tế, Quyết định 5850/QĐ-BYT (2021-12-24, đọc trích trên https://luatvietnam.vn/y-te/quyet-dinh-5850-qd-byt-214645-d1.html ) dành cho cơ sở y tế và người từ 12 tuổi, cũng dặn có kế hoạch riêng, hẹn gặp y tế sau cơn trong 1–2 tuần;
 *   NHS hẹn trong 2 ngày. Số nhát thuốc và thời gian chờ mỗi nước mỗi khác, nên bài không nêu số nào, chỉ dạy làm theo kế hoạch của chính người bệnh, gọi 115 sớm, và kể với bố mẹ ngay để đi khám sớm.
 * Tên, chuyện và số đo của các bạn trong bài là giả sử. Hình vẽ để hiểu, không theo tỉ lệ thật. Bài không thay bác sĩ, không nêu liều hay tên thuốc. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-asthma/airway-lab'].model.draw, ring = D.ring, ICON = D.ICON;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', OCHRE = '#854d0e', PINK = '#9d174d', AIR = '#0369a1', NB = '\u00a0';
  function nb(s) { return s.replace(/(\d) (mL|mm|L|nhịp|lần|ngày|breaths|times|days)(?![a-zà-ỹ])/g, '$1' + NB + '$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  function cross(x, y, k) { return path('M' + x + ',' + (y - 20 * k) + ' V' + (y + 20 * k) + ' M' + (x - 20 * k) + ',' + y + ' H' + (x + 20 * k), BLUE, 13 * k); }

  /* Two lungs with branching tubes, centre 0,0, about 150 wide. k > 1 on x = fuller chest. */
  function lungs(fill) {
    return shape('M-12,-28 Q-46,-54 -62,-8 Q-74,34 -62,54 Q-36,50 -12,36 Z', fill || '#fecdd3', '#e11d48', 3) + shape('M12,-28 Q46,-54 62,-8 Q74,34 62,54 Q36,50 12,36 Z', fill || '#fecdd3', '#e11d48', 3) +
      path('M0,-66 V-22 L-32,4 M0,-22 L32,4', AIR, 9) + path('M-32,4 L-50,8 M-32,4 L-36,30 M32,4 L50,8 M32,4 L36,30', AIR, 5);
  }
  function body(skin, shirt, mouth, lips) {   // head and shoulders, centre of the head 0,0
    return shape('M-52,96 Q-52,42 0,42 Q52,42 52,96 Z', shirt) + '<circle cx="0" cy="4" r="34" fill="' + skin + '" stroke="' + LINE + '" stroke-width="2.5"/><path d="M-34,0 Q-36,-36 0,-36 Q36,-36 34,0 Q0,-18 -34,0 Z" fill="#292524"/>' +
      dot(-12, 6, 3, INK, INK) + dot(12, 6, 3, INK, INK) + (mouth === 'open' ? '<ellipse cx="0" cy="21" rx="7" ry="6" fill="' + (lips || '#7f1d1d') + '" stroke="' + (lips ? '#475569' : LINE) + '" stroke-width="2.5"/>' : path('M-9,19 Q0,26 9,19', INK, 3));
  }
  function inhaler(col) { return shape('M-14,-34 H14 V-12 H-14 Z', '#e2e8f0') + shape('M-17,-14 H17 V20 H40 V40 H-17 Z', col); }
  function sheet(x, y) { return '<rect x="' + (x - 40) + '" y="' + (y - 46) + '" width="80" height="92" rx="6" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + ['#86efac', '#fde047', '#fca5a5'].map(function (c, i) { return '<rect x="' + (x - 30) + '" y="' + (y - 36 + 26 * i) + '" width="60" height="18" rx="4" fill="' + c + '" stroke="' + LINE + '" stroke-width="1.5"/>'; }).join(''); }

  var figHook = card(shape('M20,150 H380 V166 H20 Z', '#d6d3d1', '#78716c') + put(118, 58, 1, body('#f5d0b0', '#bfdbfe', 'open')) + path('M54,60 q-12,10 0,20 M42,54 q-16,16 0,32 M182,60 q12,10 0,20 M194,54 q16,16 0,32', '#94a3b8', 4) + put(302, 62, 0.92, body('#e8b98d', '#bbf7d0', 'open')) + path('M268,122 L206,108', '#e8b98d', 13, ' stroke-linecap="round"') + lab(118, 192, 'Hải', 'Hai') + lab(302, 192, 'Tú', 'Tu'), 226);
  var figTube = card(put(92, 86, 1, lungs()) + '<circle cx="128" cy="116" r="11" fill="none" stroke="' + INK + '" stroke-width="3"/>' + path('M137,108 L182,60 M137,124 L182,130', '#94a3b8', 2.5) + put(222, 96, 0.95, ring(27, false)) +
    path('M270,68 L286,56', LINE, 2) + lab(298, 60, 'cơ', 'muscle', RED, 'start') + path('M257,104 L288,117', LINE, 2) + lab(296, 122, 'lớp lót', 'lining', PINK, 'start') + lab(222, 186, 'lối đi của khí', 'way for air', AIR), 222);
  var figSensitive = card(put(200, 62, 1.15, ICON.smoke) + S.arrow(172, 74, 158, 82, '#64748b') + S.arrow(236, 74, 270, 88, '#64748b') + put(100, 90, 0.95, ring(24, false)) + put(320, 90, 0.95, ring(13, true)) + lab(100, 172, 'không bị hen', 'no asthma', GREEN) + lab(320, 172, 'bị hen', 'asthma', RED), 208);
  var figAttack = card(put(92, 84, 1.15, ring(26, false)) + S.arrow(166, 84, 226, 84, LINE) + put(306, 84, 1.15, ring(9, true)) + lab(92, 178, 'lúc thường', 'most days', GREEN) + lab(306, 178, 'lên cơn', 'attack', RED), 214);
  /* The same lung breathing in (big) and out (small); the airway beside it is wider when the lung is big. */
  var figInOut = card(put(70, 90, 0.88, lungs()) + put(262, 96, 0.62, lungs()) + put(160, 98, 0.5, ring(36, false)) + put(344, 98, 0.5, ring(18, false)) + S.arrow(98, 14, 98, 44, AIR) + S.arrow(286, 48, 286, 18, AIR) + path('M200,14 V206', '#cbd5e1', 2) + lab(100, 184, 'hít vào', 'breathe in', AIR) + lab(296, 184, 'thở ra', 'breathe out', AIR), 220);
  function sac(x, y, r, n) { var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffe4e6" stroke="#e11d48" stroke-width="3"/>', i; for (i = 0; i < n; i++) { var a = i * 2.4, d = r * 0.8 * Math.sqrt((i + 0.5) / n); s += dot((x + d * Math.cos(a)).toFixed(1), (y + d * Math.sin(a)).toFixed(1), 4.5, '#7dd3fc', AIR, 'old'); } return s; }
  function pinch(x, y, w) { return shape('M' + (x - 60) + ',' + (y - 16) + ' Q' + x + ',' + (y - w) + ' ' + (x + 60) + ',' + (y - 16) + ' V' + (y + 16) + ' Q' + x + ',' + (y + w) + ' ' + (x - 60) + ',' + (y + 16) + ' Z', '#e0f2fe', '#be185d', 4); }
  var figTrap = card(pinch(196, 62, -2) + sac(302, 62, 48, 16) + S.arrow(66, 50, 128, 50, AIR, 9) + S.arrow(128, 80, 82, 80, OCHRE, 3) + lab(34, 46, 'vào', 'in', AIR) + lab(76, 112, 'ra ít', 'little out', OCHRE) + lab(290, 146, 'khí cũ ở lại', 'old air stays', RED), 182);
  var figTight = card(put(102, 84, 1.1, lungs('#fda4af')) + [[-44, 0], [-52, 28], [-26, 26], [-30, -18], [-44, 42], [44, 0], [52, 28], [26, 26], [30, -18], [44, 42]].map(function (p) { return dot(102 + 1.1 * p[0], 84 + 1.1 * p[1], 4.5, '#7dd3fc', AIR, 'old'); }).join('') + path('M12,56 q-6,28 0,56 M192,56 q6,28 0,56', RED, 5) + pinch(296, 84, 4) + path('M218,62 q-9,10 0,20 M208,54 q-14,18 0,36', LINE, 4) + lab(102, 184, 'ngực căng', 'tight chest', RED) + lab(296, 184, 'khò khè', 'wheeze', LINE), 220);
  var figTriggers = card([['germ', 'cảm', 'a cold', 72, 50], ['smoke', 'khói', 'smoke', 200, 50], ['dust', 'bụi nhà', 'dust', 328, 50], ['cat', 'lông thú', 'animal fur', 72, 176], ['pollen', 'phấn hoa', 'pollen', 200, 176], ['cold', 'khí lạnh', 'cold air', 328, 176]].map(function (a) { return put(a[3], a[4], 0.95, ICON[a[0]]) + lab(a[3], a[4] + 62, a[1], a[2]); }).join(''), 270);
  var figMeds = card(put(62, 62, 1, inhaler('#fdba74')) + S.arrow(112, 66, 138, 66, LINE) + put(62, 184, 1, inhaler('#93c5fd')) + S.arrow(112, 188, 138, 188, LINE) + put(186, 66, 0.62, ring(18, false)) + put(186, 188, 0.62, ring(27, false)) + lab(236, 58, 'phòng cơn', 'controller', PINK, 'start') + lab(236, 180, 'cắt cơn', 'reliever', RED, 'start'), 246);
  var figPlan = card(cross(72, 66, 1.4) + S.arrow(114, 66, 150, 66, LINE) + sheet(204, 66) + S.arrow(256, 66, 290, 66, LINE) + put(332, 66, 1, inhaler('#93c5fd')) + lab(72, 146, 'bác sĩ', 'doctor', BLUE) + lab(204, 146, 'kế hoạch', 'plan') + lab(332, 146, 'thuốc', 'medicine'), 182);
  /* Sitting upright on a chair, back straight; a friend beside, an adult coming. */
  function sitter(x, y) { return path('M' + (x - 24) + ',' + (y - 40) + ' V' + (y + 64) + ' M' + (x - 24) + ',' + (y + 28) + ' H' + (x + 30) + ' V' + (y + 64), '#a16207', 6) + dot(x, y - 52, 19, '#f5d0b0') + shape('M' + (x - 15) + ',' + (y - 32) + ' H' + (x + 15) + ' V' + (y + 24) + ' H' + (x - 15) + ' Z', '#bfdbfe') + path('M' + (x - 4) + ',' + (y + 18) + ' H' + (x + 42) + ' V' + (y + 62), '#1e3a8a', 13, ' stroke-linejoin="round"') + path('M' + (x + 4) + ',' + (y - 20) + ' L' + (x + 30) + ',' + (y + 6), '#f5d0b0', 9, ' stroke-linecap="round"'); }
  function stander(x, y, k, shirt) { return put(x, y, k, dot(0, -54, 19, '#e8b98d') + shape('M-17,-33 H17 V22 H-17 Z', shirt) + path('M-8,24 V66 M8,24 V66', LINE, 11)); }
  var figHelp = card(sitter(104, 92) + stander(192, 90, 1, '#bbf7d0') + path('M178,64 L150,76', '#e8b98d', 9, ' stroke-linecap="round"') + stander(318, 94, 1.08, '#fde68a') + S.arrow(284, 60, 236, 60, LINE) + lab(104, 188, 'ngồi thẳng', 'sit upright', GREEN) + lab(318, 188, 'người lớn', 'an adult', BLUE), 224);
  var figOwn = card(sitter(92, 86) + S.arrow(196, 78, 146, 78, LINE) + put(236, 84, 1.15, inhaler('#93c5fd')) + sheet(334, 78) + lab(92, 182, 'bạn tự dùng', 'uses it') + lab(222, 182, 'của bạn', 'their own', BLUE) + lab(334, 182, 'kế hoạch', 'plan'), 218);
  var figDanger = card(put(92, 60, 1, body('#e2e8f0', '#bfdbfe', 'open', '#94a3b8')) + '<rect x="152" y="24" width="96" height="48" rx="14" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M166,48 H180 M192,48 H206 M218,48 H232', LINE, 6) + '<rect x="286" y="14" width="78" height="126" rx="12" fill="#1e293b"/><rect x="293" y="26" width="64" height="98" rx="4" fill="#fee2e2" stroke="#fee2e2" stroke-width="1"/>' + same(325, 84, '115', RED, 26) + lab(110, 184, 'dấu hiệu nặng', 'danger signs', RED) + lab(325, 184, 'gọi ngay', 'call now', RED), 220);
  var figSport = card(dot(112, 34, 18, '#f5d0b0') + path('M112,54 L104,100 M104,100 L136,122 L124,156 M104,100 L84,128 L50,124 M110,66 L142,84 L160,66 M110,66 L82,84 L72,64', '#1e3a8a', 11, ' stroke-linecap="round" stroke-linejoin="round"') + dot(208, 142, 16, '#ffffff', INK) + shape('M208,134 l8,6 l-3,9 h-10 l-3,-9 Z', INK, INK, 1) + put(310, 82, 1.1, inhaler('#93c5fd')) + path('M20,164 H380', '#4ade80', 6), 180);
  var figSummary = card(put(90, 54, 0.95, ICON.smoke) + lab(90, 112, 'thứ gợi cơn', 'a trigger', OCHRE) + S.arrow(142, 54, 186, 54, LINE) + put(258, 60, 0.95, ring(9, true)) + lab(258, 142, 'ống hẹp lại', 'airway narrows', RED) + S.arrow(258, 172, 258, 204, LINE) + pinch(166, 256, -2) + sac(268, 256, 42, 14) + lab(200, 326, 'thở ra khó, khí kẹt lại', 'hard to breathe out, trapped air', RED) +
    path('M20,362 H380', '#94a3b8', 2) + put(76, 414, 0.9, inhaler('#93c5fd')) + S.arrow(130, 414, 176, 414, GREEN) + put(228, 414, 0.8, ring(26, false)) + same(334, 424, '115', RED, 34) + lab(150, 486, 'theo kế hoạch', 'follow the plan', GREEN) + lab(334, 486, 'khi nặng', 'if severe', RED), 520);

  /* p2: litres blown out against seconds. Both breaths reach 3 L; P leaves with time constant 0.4 s, Q with 1.7 s. */
  function litres(t, tau) { return 3 * (1 - Math.exp(-t / tau)) / (1 - Math.exp(-6 / tau)); }
  function blow(tau, col, cls, dash) { var d = '', i; for (i = 0; i <= 60; i++) { var t = i / 10; d += (i ? ' L' : 'M') + (60 + 50 * t).toFixed(1) + ',' + (210 - 50 * litres(t, tau)).toFixed(1); } return '<path class="' + cls + '" d="' + d + '" fill="none" stroke="' + col + '" stroke-width="5"' + (dash ? ' stroke-dasharray="12 7"' : '') + '/>'; }
  var figCurves = card(path('M60,30 V210 H372', INK, 3) + [1, 2, 3].map(function (n) { return path('M54,' + (210 - 50 * n) + ' H60', INK, 3) + same(36, 218 - 50 * n, String(n)); }).join('') + [2, 4, 6].map(function (n) { return path('M' + (60 + 50 * n) + ',210 V217', INK, 3) + same(60 + 50 * n, 240, String(n)); }).join('') +
    blow(0.4, BLUE, 'curveP') + blow(1.7, RED, 'curveQ', true) + same(106, 44, 'P', BLUE, 26) + same(188, 146, 'Q', RED, 26) + lab(222, 30, 'khí đã ra (L)', 'air out (L)') + lab(260, 268, 'thời gian (s)', 'time (s)'), 302);
  /* a2: a made-up plan with three boxes. */
  var figBoxes = card([['#dcfce7', 'xanh', 'green', 'ngủ ngon, chơi khoẻ', 'sleeps and plays well', GREEN], ['#fef9c3', 'vàng', 'yellow', 'khò khè, ho đêm', 'wheeze, night cough', OCHRE], ['#fee2e2', 'đỏ', 'red', 'nói đứt hơi, môi tái', 'gasps, grey lips', RED]].map(function (r, i) {
    var y = 12 + 72 * i; return '<rect x="12" y="' + y + '" width="376" height="64" rx="10" fill="' + r[0] + '" stroke="' + r[5] + '" stroke-width="2.5"/>' + lab(24, y + 28, r[1], r[2], r[5], 'start') + lab(102, y + 28, r[3], r[4], INK, 'start');
  }).join(''), 232);

  var altAttack = q('Ống lúc thường có lối đi rộng. Ống lúc lên cơn có vòng cơ siết dày, lớp lót sưng, có chất nhầy, lối đi rất nhỏ.', 'On most days the way through is wide. In an attack the muscle ring is thick, the lining is swollen, there is mucus and the way is tiny.');
  var altTrap = q('Mũi tên khí vào to, mũi tên khí ra nhỏ. Phía sau chỗ hẹp còn đầy khí.', 'A thick arrow of air going in, a thin one coming out. Behind the narrow part it is full of air.');
  var altTriggers = q('Sáu hình: mầm cảm, khói nhang, chăn có bụi, con mèo, bông hoa và bông tuyết.', 'Six pictures: a cold germ, incense smoke, a dusty quilt, a cat, a flower and a snowflake.');
  var altHelp = q('Một bạn ngồi thẳng lưng trên ghế, bạn khác đứng cạnh, một người lớn đang tới.', 'One child sits upright on a chair, a friend stands close and an adult is coming.');
  var altDanger = q('Một bạn mặt nhợt, môi xám, nói đứt quãng. Bên cạnh là điện thoại hiện số 115.', 'A pale child with grey lips speaks in broken pieces. Beside is a phone showing 115.');
  var altMeds = q('Hai lọ thuốc hít. Lọ phòng cơn tác động vào lớp lót, lọ cắt cơn tác động vào vòng cơ.', 'Two inhalers. The controller works on the lining, the reliever on the ring of muscle.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-asthma',
    version: 1,
    minutes: 30,
    summary: q('Trong cơn hen, phổi có gì thay đổi? Thứ gì gợi cơn, và khi bạn lên cơn thì con giúp thế nào?', 'What changes in the lungs during an asthma attack? What sets it off, and how can you help a friend who has one?'),
    terms: [q('bệnh hen (hen suyễn)', 'asthma'), q('đường dẫn khí', 'airway'), q('lớp lót', 'airway lining'), q('chất nhầy', 'mucus'), q('thứ gợi cơn (tác nhân)', 'trigger'), q('khò khè', 'wheeze'), q('thuốc phòng cơn', 'controller medicine'), q('thuốc cắt cơn', 'reliever medicine')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh viện Nhi đồng 2', verified: '2026-12-26', title: q('Trẻ bị hen chơi thể thao cần chú ý gì?', 'Sport for children with asthma: what to look out for (Vietnamese)'), url: 'https://www.youtube.com/watch?v=sN1VQGbrwgY' },
      { kind: 'video', lang: 'vi', source: 'BV Hoan My Saigon', verified: '2026-12-26', title: q('Hen phế quản ở trẻ em, điều trị và phòng ngừa', 'Asthma in children: treatment and prevention (Vietnamese)'), url: 'https://www.youtube.com/watch?v=_rjBtRimBAA' },
      { kind: 'video', lang: 'en', source: 'NHLBI', verified: '2026-12-26', title: q('Hen ảnh hưởng tới hơi thở thế nào (tiếng Anh)', 'How Asthma Affects Breathing'), url: 'https://www.youtube.com/watch?v=8XGL6N2PJLc' }
    ],
    steps: {
      hook: {
        scenario: q('Dọn kho cũ của lớp, bụi bay mù. Hải bỗng ngồi thụp xuống, thở khò khè, miệng há ra. Tú cuống lên: “Hít vào đi, hít thật nhiều vào!” Hải lắc đầu, chỉ vào ngực mình.', 'The class is clearing an old storeroom and dust is flying. Hai suddenly sits down, wheezing, mouth open. Tu panics: “Breathe in! Take in lots of air!” Hai shakes their head and points to their chest.'),
        prompt: q('Lúc này khí trong phổi Hải thế nào?', 'What is the air in Hai’s lungs doing right now?'),
        figure: { svg: figHook, alt: q('Hải há miệng thở. Tú lo lắng đưa tay về phía bạn.', 'Hai breathes with an open mouth. Tu reaches out, worried.') },
        options: [
          { text: q('Gần cạn hết, nên Hải phải há miệng để hít', 'Almost gone, so Hai opens the mouth to take some in') },
          { text: q('Vẫn còn nhiều, nhưng đi ra rất khó', 'Plenty is still there, but it can hardly get out') },
          { text: q('Vẫn vào ra như thường, Hải chỉ hoảng thôi', 'It moves as usual; Hai is just scared') }
        ],
        answer: 1,
        reveal: q('Phổi Hải đang còn nhiều khí. Hải lên cơn hen, các ống dẫn khí nhỏ hẹp lại, khí vào đã khó mà ra còn khó hơn. Cùng một cái ống, sao chiều ra lại khổ hơn chiều vào?', 'Hai’s lungs still hold a lot of air. This is an asthma attack: the small airways have narrowed. Getting air in is hard, and getting it out is harder. It is the same tube, so why is the way out worse?')
      },
      explore: {
        intro: q('Các chuyện dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The stories below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-asthma/airway-lab',
        tasks: [
          { id: 'b8as-t1', auto: true, text: q('Mở Ống rộng hay hẹp? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Wider or narrower? Get 4 cases right on the first guess.') },
          { id: 'b8as-t2', auto: true, text: q('Mở Thứ gì gợi cơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What set it off? Get 4 cases right on the first guess.') },
          { id: 'b8as-t3', auto: false, text: q('Đặt hai tay lên hai bên sườn, thở chậm ba nhịp. Con thấy lúc nào ngực nhỏ lại? Thấy rồi thì đánh dấu.', 'Put your hands on your ribs and take three slow breaths. When does your chest get smaller? Tick when you have felt it.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Trong một cơn hen', 'Inside an asthma attack'),
            items: [
              { svg: figTube, alt: q('Hai lá phổi, một ống dẫn khí nhỏ được phóng to: ngoài là vòng cơ, trong là lớp lót, giữa là lối đi của khí.', 'Two lungs with one small airway enlarged: a ring of muscle outside, a lining inside, the way for air in the middle.'), text: q('Khí vào phổi qua rất nhiều ống nhỏ. Bên trong ống có lớp lót mềm, bên ngoài có cơ quấn quanh.', 'Air enters the lungs through a great many small tubes. Each has a soft lining inside and muscle wrapped around it.') },
              { svg: figSensitive, alt: q('Khói bay tới hai ống. Ống của người không bị hen vẫn rộng, ống của người bị hen hẹp lại.', 'Smoke reaches two airways. The one without asthma stays open; the one with asthma narrows.'), text: q('Ở người bị hen, lớp lót hay bị viêm nên rất nhạy. Gặp khói hay bụi, ống phản ứng quá mạnh.', 'In asthma the lining is often inflamed, so it is very sensitive. When it meets smoke or dust, the airway overreacts.') },
              { svg: figAttack, alt: altAttack, text: q('Lên cơn thì cơ siết lại, lớp lót sưng dày, chất nhầy tiết thêm. Lối đi của khí hẹp hẳn.', 'In an attack the muscle tightens, the lining swells and more mucus appears. The way for air becomes very narrow.') },
              { svg: figInOut, alt: q('Bên trái, phổi nở to khi hít vào, ống rộng. Bên phải, phổi nhỏ lại khi thở ra, ống hẹp hơn.', 'Left: the lungs are large when breathing in and the airway is wide. Right: they are smaller when breathing out and the airway is narrower.'), text: q('Ai cũng vậy, hít vào thì phổi nở, kéo ống rộng thêm. Thở ra thì phổi nhỏ lại, ống cũng hẹp bớt.', 'In everyone, breathing in expands the lungs and pulls the tubes wider. Breathing out shrinks the lungs, and the tubes narrow.') },
              { svg: figTrap, alt: altTrap, text: q('Trong cơn hen, ống vốn đã hẹp, lúc thở ra lại hẹp nữa. Khí cũ chưa kịp ra hết thì đã tới nhịp sau.', 'In an attack the tube is already narrow, and breathing out narrows it more. The next breath starts before the old air is out.') },
              { svg: figTight, alt: q('Phổi đầy khí, ngực căng. Khí lách qua chỗ hẹp phát ra tiếng.', 'Lungs full of air and a tight chest. Air squeezing through the narrow part makes a sound.'), text: q('Khí cũ dồn lại nên ngực căng và mỏi. Khí lách qua chỗ hẹp kêu khò khè, thường nghe rõ lúc thở ra.', 'Old air builds up, so the chest feels tight and tired. Air squeezing through wheezes, mostly on the way out.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Hen là do lười vận động, hay lây từ bạn? Không phải. Hen không lây, và chẳng phải lỗi của ai.', 'Does asthma come from being lazy, or from a friend? No. You cannot catch it, and it is nobody’s fault.') },
          { type: 'check', question: mc('b8as-c1', 'explain',
            q('Giả sử có hai ống dẫn khí, một ống rộng 12 mm, một ống rộng 2 mm. Cả hai cùng sưng, lối đi hẹp mất 1 mm. Ống nào bị cản nhiều hơn?', 'Suppose one airway is 12 mm wide and another is 2 mm wide. Both swell, and each way through loses 1 mm. Which one is blocked more?'), [
              [q('Ống 12 mm, vì nó phải cho nhiều khí đi qua', 'The 12 mm one, as more air has to pass through it'), q('Con thử tính: 12 mm bớt đi 1 mm thì còn mấy phần?', 'Try it: how much of 12 mm is left after losing 1 mm?')],
              [q('Hai ống như nhau, vì cùng hẹp mất 1 mm', 'Both the same, as each one loses 1 mm'), q('Mất 1 nghìn khi có 12 nghìn và khi chỉ có 2 nghìn, có giống nhau không?', 'Is losing 1 coin the same when you have 12 as when you have only 2?')],
              [q('Ống 2 mm, vì lối đi chỉ còn một nửa', 'The 2 mm one, as only half the width is left'), q('Phải so chỗ bị mất với bề rộng ban đầu.', 'Compare what is lost with the width at the start.'), true],
              [q('Không ống nào, vì 1 mm là quá ít', 'Neither, as 1 mm is far too little to matter'), q('Ít hay nhiều còn tuỳ ống rộng bao nhiêu. Con nhìn lại hai con số đầu.', 'Little or much depends on the width. Look at the first two numbers again.')]
            ], q('Ống 12 mm còn 11 mm, khí vẫn đi thoải mái. Ống 2 mm chỉ còn 1 mm. Vì vậy trong cơn hen, những ống nhỏ mới là chỗ làm người ta khó thở.', 'The 12 mm tube still has 11 mm, plenty for air. The 2 mm tube has just 1 mm. So in an attack it is the small tubes that make breathing hard.')) },
          {
            type: 'chain',
            title: q('Phòng cơn và giúp bạn', 'Prevent attacks, help a friend'),
            items: [
              { svg: figTriggers, alt: altTriggers, text: q('Thứ gợi cơn mỗi người một khác. Hay gặp là cảm, khói, bụi nhà, lông thú, phấn hoa, vận động lúc trời lạnh.', 'Triggers differ from person to person. Common ones are colds, smoke, house dust, animal fur, pollen and exercise in cold air.') },
              { svg: figMeds, alt: altMeds, text: q('Thuốc phòng cơn làm lớp lót bớt viêm dần, dùng đều cả khi khoẻ. Thuốc cắt cơn làm cơ dãn ra nhanh.', 'Controller medicine slowly calms the lining and is taken regularly, even on good days. Reliever medicine quickly relaxes the muscle.') },
              { svg: figPlan, alt: q('Bác sĩ, tờ kế hoạch ba màu và lọ thuốc hít.', 'A doctor, a plan in three colours and an inhaler.'), text: q('Bác sĩ chọn thuốc và viết kế hoạch riêng cho từng người. Con đừng tự đổi, tự thêm hay tự bỏ thuốc.', 'The doctor picks the medicine and writes a plan for each person. Never change, add or stop medicine on your own.') },
              { svg: figHelp, alt: altHelp, text: q('Bạn lên cơn thì con giữ bình tĩnh, giúp bạn ngồi thẳng, gọi người lớn. Đừng để bạn ở một mình.', 'If a friend has an attack, stay calm, help them sit upright and get an adult. Do not leave them alone.') },
              { svg: figOwn, alt: q('Bạn ngồi thẳng, được đưa lọ thuốc của chính mình cùng tờ kế hoạch.', 'The child sits upright and is handed their own inhaler with the plan.'), text: q('Con lấy giúp bạn lọ cắt cơn của chính bạn ấy. Bạn dùng đúng như kế hoạch đã ghi.', 'Fetch your friend’s own reliever. They use it just as their plan says.') },
              { svg: figDanger, alt: altDanger, text: q('Nói đứt từng tiếng, môi tái xám, lơ mơ, hay dùng thuốc rồi mà không đỡ là dấu hiệu nặng.', 'Speaking only a word at a time, grey lips, drowsiness, or no relief after the medicine are danger signs.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Thấy một dấu hiệu nặng thì gọi 115 ngay. Nói rõ bạn bị hen, đang ở đâu, rồi ở cạnh bạn tới khi có người tới giúp.', 'If you see one danger sign, call 115 at once. Say it is asthma and where you are, then stay with your friend until help comes.') },
          { type: 'callout', kind: 'myth', text: q('Bị hen là phải bỏ thể thao? Không. Hen được kiểm soát tốt thì vẫn chạy, vẫn đá bóng. Bác sĩ sẽ dặn cách tập an toàn.', 'Must people with asthma give up sport? No. When it is well controlled they can run and play football. A doctor explains how to do it safely.') },
          { type: 'check', question: mc('b8as-c2', 'real-world',
            q('Giờ ra chơi, Hà lên cơn hen. Lọ thuốc của Hà lại để quên ở nhà. Hà vẫn nói được câu ngắn. Con làm gì?', 'At break Ha has an asthma attack. Ha’s inhaler was left at home. Ha can still say short sentences. What do you do?'), [
              [q('Dìu Hà đi bộ về nhà cho kịp lấy thuốc', 'Help Ha walk home to get the inhaler in time'), q('Hà đang khó thở mà phải đi bộ. Nặng lên giữa đường thì ai giúp?', 'Ha is short of breath already. Who would help if it got worse on the way?')],
              [q('Chờ thêm mười phút xem Hà có tự đỡ không', 'Wait ten minutes to see if Ha gets better'), q('Trong mười phút ấy, có gì làm cơ quanh ống của Hà dãn ra?', 'In those ten minutes, what would relax the muscle around Ha’s airways?')],
              [q('Lấy đại lọ thuốc của một bạn khác cho Hà', 'Grab another pupil’s inhaler and give it to Ha'), q('Lọ ấy bác sĩ kê cho ai? Chuyện này phải để người lớn và nhân viên y tế quyết định.', 'Who was that one prescribed for? Adults and health workers must decide this.')],
              [q('Nhờ thầy cô gọi 115 ngay, ngồi cạnh Hà', 'Ask a teacher to call 115 now and sit with Ha'), q('Không có thuốc bên mình thì không nên chờ xem sao.', 'With no medicine at hand, waiting is not wise.'), true]
            ], q('Lên cơn mà không có thuốc cắt cơn thì phải gọi cấp cứu ngay, dù trông chưa nặng. Nhân viên 115 sẽ dặn thầy cô làm gì trong lúc chờ. Vì thế người bị hen nên luôn mang thuốc theo.', 'An attack with no reliever at hand means calling for help at once, even if it does not look severe. The 115 staff will tell the teacher what to do. That is why people with asthma should always carry their medicine.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Thứ gợi cơn làm ống hẹp lại, thở ra khó, khí kẹt lại trong phổi. Bên dưới: thuốc theo kế hoạch làm ống rộng ra, khi nặng gọi 115.', 'A trigger narrows the airway, breathing out gets hard and air is trapped. Below: medicine as planned opens the airway; if severe, call 115.') },
        keyPoints: [
          { svg: figAttack, alt: altAttack, text: q('Lên cơn: cơ siết, lớp lót sưng, thêm chất nhầy.', 'An attack: tight muscle, swollen lining, more mucus.') },
          { svg: figTrap, alt: altTrap, text: q('Thở ra làm ống hẹp thêm nên khí kẹt lại.', 'Breathing out narrows the tube more, so air is trapped.') },
          { svg: figTriggers, alt: altTriggers, text: q('Biết thứ gợi cơn của mình để tránh.', 'Know your own triggers and avoid them.') },
          { svg: figMeds, alt: altMeds, text: q('Phòng cơn dùng đều, cắt cơn luôn mang theo.', 'Take the controller regularly; always carry the reliever.') },
          { svg: figHelp, alt: altHelp, text: q('Giúp bạn: bình tĩnh, ngồi thẳng, gọi người lớn.', 'Help a friend: stay calm, sit upright, get an adult.') },
          { svg: figSport, alt: q('Một bạn chạy theo quả bóng, bên cạnh có lọ thuốc hít.', 'A child runs after a ball, with an inhaler close by.'), text: q('Hen kiểm soát được, vẫn chơi thể thao được.', 'Asthma can be controlled, and sport is still possible.') }
        ],
        links: [
          { lesson: 'b8-breathing', note: q('Phổi nở ra, nhỏ lại thế nào mỗi khi con hít vào, thở ra.', 'How the lungs expand and shrink each time you breathe.') },
          { lesson: 'b8-air-quality', note: q('Xem hôm nào không khí nhiều bụi để người bị hen tránh ra ngoài lâu.', 'Check which days have dusty air, so people with asthma can avoid long hours outdoors.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8as-p1', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử lúc mới lên cơn hen, mỗi nhịp An hít vào 420 mL mà chỉ kịp thở ra 390 mL. Sau 8 nhịp như thế, trong phổi An có thêm bao nhiêu mL khí kẹt lại?', 'Suppose that early in an attack An breathes in 420 mL each time but manages to breathe out only 390 mL. After 8 breaths like that, how many more mL of air are stuck in An’s lungs?'),
            answer: 240, tolerance: 0, unit: { vi: 'mL', en: 'mL' },
            commonErrors: [
              { value: 30, feedback: q('Đó mới là phần kẹt lại sau một nhịp.', 'That is what stays behind after just one breath.') },
              { value: 3120, feedback: q('Đó là lượng khí đã ra được. Câu hỏi hỏi phần còn ở lại.', 'That is the air that got out. The question asks what stayed in.') }
            ],
            wrongFeedback: q('Con tìm xem mỗi nhịp có bao nhiêu khí không ra được, rồi tính cho cả 8 nhịp.', 'Find how much air fails to get out in one breath, then work it out for all 8 breaths.'),
            explain: q('Mỗi nhịp kẹt lại 420 − 390 = 30 mL, sau 8 nhịp là 240 mL. Mỗi lần một ít mà ngực đã căng. Khi phổi đã căng, An hít vào cũng ít đi, nên khí không dồn lên mãi.', 'Each breath leaves 420 − 390 = 30 mL, so 8 breaths leave 240 mL. A little each time makes the chest tight. Once the lungs are stretched, An also breathes in less, so the air does not pile up for ever.')
          },
          mc('b8as-p2', 'connect',
            q('Nối với bài Hô hấp: phổi nhỏ lại thì khí bị đẩy ra. Hai bạn hít thật đầy rồi thổi ra hết sức, máy vẽ hai đường P và Q (số liệu giả sử). Đường nào gợi ý ống dẫn khí đang hẹp?', 'Link to the breathing lesson: as the lungs shrink, air is pushed out. Two pupils breathe in fully and blow out as hard as they can. A machine draws lines P and Q (made-up data). Which line suggests narrowed airways?'), [
              [q('Đường P, vì khí ra ào một lúc rồi hết', 'Line P, as the air rushes out and then stops'), q('Khí ra ào được thì lối đi đang rộng hay hẹp?', 'If air can rush out, is the way wide or narrow?')],
              [q('Đường Q, vì chừng ấy khí mà ra lâu hơn', 'Line Q, as the same amount takes longer to leave'), q('Lượng khí như nhau thì phải so xem mất bao lâu.', 'When the amounts match, compare the time taken.'), true],
              [q('Cả hai, vì đường nào cũng dừng ở 3 L', 'Both lines, as each of them stops at 3 L'), q('Số 3 L cho biết tổng lượng khí. Con xem sau 1 giây mỗi bạn đã thổi được bao nhiêu.', '3 L is the total. See how much each pupil has blown out after 1 second.')],
              [q('Chưa đường nào, vì phải đo lúc hít vào', 'Neither, as it must be measured breathing in'), q('Con nhớ lại xem trong một nhịp thở, lúc nào ống hẹp hơn.', 'Remember when in a breath the tubes are narrower.')]
            ], q('Sau 1 giây, P đã ra gần hết còn Q chưa được một nửa. Bác sĩ dùng phép thổi này để giúp tìm bệnh hen, nhưng còn phải hỏi chuyện, khám và đo lại, không kết luận từ một đường.', 'After 1 second P is almost empty while Q has not reached half. Doctors use this blowing test to help find asthma, but they also ask questions, examine and measure again. One line is not enough.'),
            { svg: figCurves, alt: q('Đồ thị khí đã ra theo thời gian. Đường P lên rất nhanh tới 3 L. Đường Q nét đứt lên từ từ, tới 3 L ở giây thứ sáu.', 'Graph of air blown out against time. Line P climbs very fast to 3 L. Dashed line Q climbs slowly and reaches 3 L at six seconds.') }),
          mc('b8as-p3', 'find-error',
            q('Bình lên cơn, dùng thuốc cắt cơn của mình rồi hết khò khè. Bình khoe: “Giờ ống trong phổi tớ y như người chưa từng bị hen.” Bình nhầm ở đâu?', 'Binh has an attack, uses the reliever and stops wheezing. Binh says, “Now my airways are just like those of someone who never had asthma.” What is the mistake?'), [
              [q('Cơ đã dãn ra, còn lớp lót có thể vẫn viêm', 'The muscle has relaxed, but the lining may still be inflamed'), q('Thuốc cắt cơn chỉ lo phần gấp nhất.', 'The reliever deals only with the most urgent part.'), true],
              [q('Thuốc chỉ làm dịu cổ họng, ống chưa hề đổi', 'The medicine only soothes the throat; the tubes are the same'), q('Nếu ống chưa đổi thì tiếng khò khè đi đâu mất?', 'If the tubes had not changed, where did the wheeze go?')],
              [q('Hết khò khè là do ngồi nghỉ, không nhờ thuốc', 'Resting stopped the wheeze, not the medicine'), q('Nghỉ thì đỡ mệt thật. Con nhớ lại thuốc này làm gì với cơ quanh ống.', 'Rest does help. But recall what this medicine does to the muscle.')],
              [q('Phải khò khè lại một lần nữa thì mới khỏi hẳn', 'It takes one more wheeze to be cured for good'), q('Thêm một cơn nữa thì ống được lợi gì?', 'What good would another attack do to the tubes?')]
            ], q('Lớp lót hay viêm âm ỉ cả lúc thấy khoẻ, nên ống vẫn nhạy. Vì vậy nhiều người phải dùng thêm thuốc phòng cơn. Có lọ làm được cả hai việc, dùng loại nào là do bác sĩ chọn.', 'The lining is often a little inflamed even on good days, so the tubes stay sensitive. That is why many people also need a controller. Some inhalers do both jobs; the doctor chooses.')),
          mc('b8as-p4', 'real-world',
            q('Khoa bị hen, gặp bụi là khò khè. Chiều nay nhà Khoa dọn giá sách lâu ngày chưa lau. Cách nào hợp với Khoa nhất?', 'Khoa has asthma and dust makes Khoa wheeze. This afternoon the family is cleaning a bookcase that has not been wiped for ages. Which way suits Khoa best?'), [
              [q('Khoa phẩy bằng chổi lông, vừa phẩy vừa nín thở', 'Khoa uses a feather duster while holding the breath'), q('Khoa nín được bao lâu? Bụi bay lên rồi ở lại trong phòng bao lâu?', 'How long can Khoa hold on? And how long does dust stay in the air?')],
              [q('Bố quét khô thật nhanh rồi thắp nhang cho thơm', 'Dad sweeps it dry quickly, then burns incense'), q('Con đếm xem cách này đưa vào phòng mấy thứ dễ gợi cơn.', 'Count how many triggers this puts into the room.')],
              [q('Bố lau bằng khăn ẩm, Khoa sang phòng khác', 'Dad wipes with a damp cloth, Khoa stays in another room'), q('Bụi ít bay lên, mà Khoa cũng không ở đó để hít.', 'Less dust gets into the air, and Khoa is not there to breathe it.'), true],
              [q('Khoa bật quạt thật mạnh để thổi bụi ra cửa', 'Khoa turns the fan up high to blow the dust out'), q('Trước khi ra tới cửa, bụi bay qua chỗ nào?', 'Before it reaches the door, where does the dust go?')]
            ], q('Tránh thứ gợi cơn không có nghĩa là Khoa khỏi làm việc nhà. Khoa có thể nhận việc khác như rửa rau, gấp quần áo sạch.', 'Avoiding a trigger does not mean skipping housework. Khoa can take another job, such as washing vegetables or folding clean clothes.')),
          mc('b8as-p5', 'what-if',
            q('Tối qua ngủ nhà bạn, Dũng lên cơn hen. Dùng thuốc theo kế hoạch thì đỡ hẳn. Nếu Dũng giấu, không kể với bố mẹ thì điều gì dễ xảy ra?', 'Last night at a friend’s house Dung had an asthma attack. The medicine worked, just as planned. What is likely if Dung hides it from the parents?'), [
              [q('Không sao, cơn đã qua thì hen cũng hết', 'Nothing; once the attack is over, so is the asthma'), q('Con nhớ lại xem lúc không lên cơn, ống của người bị hen có gì khác.', 'Recall how the airways differ even between attacks.')],
              [q('Bác sĩ không biết để xem lại, dễ có cơn nữa', 'The doctor cannot review it, and another may come'), q('Một cơn hen là tin quan trọng cho người chữa bệnh.', 'An attack is important news for the person treating it.'), true],
              [q('Bạn của Dũng dễ mắc hen sau vài hôm ở cùng', 'The friend may well get asthma a few days later'), q('Ở cùng nhau thì có truyền hen cho nhau được không?', 'Can people pass on asthma by staying together?')],
              [q('Lọ thuốc đã dùng một lần thì hết tác dụng', 'After one use the inhaler stops working'), q('Một lọ thuốc hít thường dùng được nhiều lần. Con nghĩ tới người, đừng nghĩ tới lọ thuốc.', 'An inhaler usually lasts many times. Think about the person, not the inhaler.')]
            ], q('Lên cơn nghĩa là hen có thể chưa được kiểm soát tốt. Đỡ rồi vẫn nên đi khám sớm. Cơ quan y tế nước Anh khuyên gặp bác sĩ trong vòng 2 ngày. Bác sĩ sẽ xem lại thuốc và kế hoạch.', 'An attack means the asthma may not be well controlled. Even after recovery, see a doctor soon. The health service in England advises within 2 days. The doctor reviews the medicine and the plan.')),
          mc('b8as-p6', 'find-error',
            q('Tháng này, tuần nào Vy cũng phải dùng thuốc cắt cơn bốn, năm lần. Lần nào cũng đỡ. Tú bảo: “Thuốc tốt thế thì lo gì, hết lọ lại mua.” Tú nhầm ở đâu?', 'This month Vy has needed the reliever four or five times every week. It works every time. Tu says, “Great medicine, so why worry? Just buy more.” What is the mistake?'), [
              [q('Vy nên nhịn thuốc vài tuần cho khỏi quen', 'Vy should go without for some weeks to avoid getting used to it'), q('Đang lên cơn mà nhịn thuốc thì ống dẫn khí sẽ ra sao?', 'What happens to the airways if Vy goes without during an attack?')],
              [q('Vy nên dùng thật nhiều một lúc cho đỡ phải lặp', 'Vy should take a lot at once so it lasts longer'), q('Dùng bao nhiêu đã có ai ghi sẵn cho Vy rồi?', 'Who has already written down how much Vy should use?')],
              [q('Vy nên đổi lọ với bạn nào thấy mau đỡ hơn', 'Vy should swap with a friend whose inhaler works faster'), q('Mỗi lọ được kê cho một người. Lọ của Vy có phải đang hỏng đâu?', 'Each one is prescribed for one person. Is anything wrong with Vy’s?')],
              [q('Hay phải cắt cơn là dấu hiệu hen chưa ổn', 'Needing it so often is a sign the asthma is not under control'), q('Thuốc vẫn tốt, nhưng cơn tới quá dày.', 'The medicine is fine, but the attacks come too often.'), true]
            ], q('Thường thì phải dùng thuốc cắt cơn hơn 2 lần một tuần là nên đi khám lại. Trong lúc chờ khám, hễ lên cơn Vy vẫn dùng thuốc đúng như kế hoạch.', 'As a rule, needing a reliever more than 2 times a week calls for another check-up. While waiting for it, Vy still uses the medicine as planned whenever an attack comes.'))
        ]
      },
      apply: {
        intro: q('Ba việc thật đang chờ con quyết định.', 'Three real tasks are waiting for your decision.'),
        questions: [
          mc('b8as-a1', 'real-world',
            q('Vy lấy bóng bay làm phổi, gắn vào một đoạn ống mềm làm đường dẫn khí. Vy muốn cho cả lớp thấy phổi lúc lên cơn hen. Vy nên làm thế nào?', 'Vy uses a balloon as a lung, fixed to a piece of soft tube as the airway. Vy wants to show the class a lung during an asthma attack. What should Vy do?'), [
              [q('Thổi căng bóng, kẹp cho ống bẹp bớt rồi thả khí', 'Blow it up, half flatten the tube, let air out'), q('Khí vẫn ra, nhưng chậm và có tiếng rít.', 'Air still gets out, but slowly and with a hiss.'), true],
              [q('Thổi căng bóng rồi châm một lỗ kim ở vỏ bóng', 'Blow it up, then prick a tiny hole in the skin'), q('Trong cơn hen, chỗ gặp chuyện là ống hay là vỏ phổi?', 'In an attack, is the trouble in the tube or in the skin of the lung?')],
              [q('Đổ nước tới nửa quả bóng rồi thổi thêm khí', 'Fill it halfway with water, then add some air'), q('Con nhớ ba thay đổi trong cơn hen. Có thay đổi nào làm phổi ngập nước không?', 'Recall the three changes in an attack. Does any of them fill the lung with water?')],
              [q('Thổi căng bóng rồi buộc chặt đầu ống lại', 'Blow it up, then tie the end of the tube shut'), q('Buộc kín thì có hơi nào ra được không? Người lên cơn vẫn khò khè thở ra được.', 'Can any air leave a tied tube? A person in an attack still wheezes air out.')]
            ], q('Mô hình này còn thiếu một điều. Kẹp thì giữ nguyên, còn ống thật lại hẹp thêm mỗi lúc phổi nhỏ lại. Vy nên nói rõ chỗ khác ấy với lớp.', 'The model misses one thing. The clamp stays the same, while a real airway narrows further whenever the lung shrinks. Vy should point out that difference to the class.')),
          mc('b8as-a2', 'real-world',
            q('Hình là kế hoạch bác sĩ viết cho Hân (giả sử). Hôm nay Hân vẫn chơi khoẻ, nói trọn câu. Nhưng đêm qua Hân ho, tỉnh giấc hai lần. Hân nên làm gì?', 'The picture shows a doctor’s plan for Han (made up). Today Han plays well and speaks in full sentences. But last night Han coughed and woke up twice. What should Han do?'), [
              [q('Theo ô xanh, vì ban ngày Hân vẫn chơi khoẻ', 'Follow the green box, as Han plays well by day'), q('Ô xanh có hai điều. Hân có đủ cả hai chưa?', 'The green box lists two things. Does Han have both?')],
              [q('Theo ô vàng, và kể với bố mẹ chuyện đêm qua', 'Follow the yellow box and tell the parents about last night'), q('Chỉ một dấu hiệu của ô ấy cũng đủ để làm theo.', 'One sign from that box is enough to act on it.'), true],
              [q('Theo ô đỏ, vì mất ngủ là chuyện phải gọi 115', 'Follow the red box, as lost sleep means calling 115'), q('Con dò từng dấu hiệu trong ô đỏ xem Hân có không.', 'Check each sign in the red box. Does Han have any?')],
              [q('Chưa theo ô nào, đợi vài đêm nữa cho chắc', 'Follow none yet; wait a few more nights to be sure'), q('Kế hoạch viết ra để làm sớm hay để làm muộn?', 'Is a plan written for acting early or late?')]
            ], q('Ho đêm hay bị bỏ qua vì sáng ra lại khoẻ. Làm sớm từ lúc này thì có thể tránh được một cơn nặng. Mỗi người có kế hoạch riêng, con đừng lấy kế hoạch của Hân cho bạn khác.', 'Night coughs are easy to ignore because the morning feels fine. Acting now may prevent a bad attack. Every plan is personal, so do not use Han’s for someone else.'),
            { svg: figBoxes, alt: q('Kế hoạch ba ô. Xanh: ngủ ngon, chơi khoẻ. Vàng: khò khè, ho đêm. Đỏ: nói đứt hơi, môi tái.', 'A plan with three boxes. Green: sleeps and plays well. Yellow: wheeze, night cough. Red: gasps when speaking, grey lips.') }),
          {
            id: 'b8as-a3', type: 'open', kind: 'explain',
            prompt: q('Minh nhắn riêng cho con: “Hôm qua tớ lại lên cơn hen giữa tiết. Sợ cả lớp nhìn nên tớ trốn vào nhà vệ sinh, chờ hết mới ra. Đừng kể ai nhé.” Con trả lời Minh thế nào?', 'Minh sends you a private message: “I had another asthma attack in class yesterday. I didn’t want everyone staring, so I hid in the toilet until it passed. Don’t tell anyone.” What do you write back?'),
            points: [
              q('Nói rõ vì sao trốn một mình là nguy hiểm: cơn có thể nặng lên mà không ai biết để giúp.', 'Say why hiding alone is dangerous: the attack may get worse and no one would know to help.'),
              q('Khuyên Minh mang thuốc cắt cơn bên mình, kể với bố mẹ và thầy cô, đi khám lại.', 'Tell Minh to carry the reliever, talk to the parents and a teacher, and see the doctor again.'),
              q('An ủi Minh, và nghĩ ra một việc cụ thể con sẽ làm nếu Minh lên cơn lần nữa.', 'Comfort Minh and name one real thing you will do if it happens again.')
            ],
            model: q('Tớ hiểu, bị nhìn thì ngại thật. Nhưng cậu ở trong đó một mình, lỡ nặng lên thì ai biết mà giúp? Hen có phải lỗi của cậu đâu. Lần sau cậu ra hiệu, tớ đi cùng cậu tới chỗ thầy cô, lấy thuốc cho cậu. Tối nay cậu kể với bố mẹ để đi khám lại nhé. Tớ không giấu được, vì tớ lo cho cậu.', 'I get it, being stared at feels awful. But if you are alone in there and it gets worse, who will know? Asthma is not your fault. Next time give me a sign, and I will go to the teacher with you and fetch your inhaler. Tell your parents tonight so you can see the doctor again. I can’t keep this secret, because I’m worried about you.'),
            explain: q('Giữ bí mật là tốt, trừ khi bí mật ấy làm bạn gặp nguy hiểm. Nếu Minh vẫn không chịu kể, con nên nói với một người lớn mà con tin.', 'Keeping a secret is kind, unless it puts a friend in danger. If Minh still will not tell, talk to an adult you trust.')
          }
        ],
        mission: q('Con làm một tấm thẻ nhỏ để trong cặp, ghi bốn việc cần làm khi bạn lên cơn hen và số 115. Nhờ bố mẹ đọc lại. Nếu nhà có người bị hen, con hỏi xem thuốc và kế hoạch để ở đâu.', 'Make a small card for your bag with four things to do when a friend has an asthma attack, plus the number 115. Ask a parent to check it. If someone at home has asthma, ask where the medicine and the plan are kept.')
      },
      review: {
        cards: [
          { id: 'b8as-r1', front: q('Trong cơn hen, ba điều gì làm ống dẫn khí hẹp lại?', 'Which three things narrow the airways in an asthma attack?'), back: q('Cơ quanh ống siết lại, lớp lót sưng dày, chất nhầy tiết ra nhiều hơn.', 'The muscle around them tightens, the lining swells, and more mucus is made.') },
          { id: 'b8as-r2', front: q('Vì sao lên cơn hen thì thở ra khó hơn hít vào?', 'Why is breathing out harder than breathing in during an attack?'), back: q('Thở ra thì phổi nhỏ lại, ống đang hẹp càng hẹp thêm. Khí cũ ra không kịp nên kẹt lại.', 'As the lungs shrink, the narrow tubes narrow even more. Old air cannot get out in time and is trapped.') },
          { id: 'b8as-r3', front: q('Thuốc phòng cơn và thuốc cắt cơn khác nhau ở đâu?', 'How do controller and reliever medicines differ?'), back: q('Phòng cơn làm lớp lót bớt viêm dần, dùng đều. Cắt cơn làm cơ dãn ra nhanh, dùng khi lên cơn. Đều theo lời bác sĩ.', 'The controller slowly calms the lining and is taken regularly. The reliever relaxes the muscle quickly in an attack. Both as the doctor says.') },
          { id: 'b8as-r4', front: q('Bạn lên cơn hen, con làm gì?', 'A friend has an asthma attack. What do you do?'), back: q('Bình tĩnh, giúp bạn ngồi thẳng, gọi người lớn, lấy thuốc của chính bạn để bạn dùng theo kế hoạch. Ở lại cạnh bạn.', 'Stay calm, help them sit upright, get an adult, and fetch their own reliever to use as planned. Stay with them.') },
          { id: 'b8as-r5', front: q('Khi nào phải gọi 115 cho người lên cơn hen?', 'When must you call 115 for someone with an asthma attack?'), back: q('Nói đứt từng tiếng, môi tái xám, lơ mơ, dùng thuốc không đỡ, hoặc không có thuốc bên mình. Gọi ngay, đừng chờ.', 'Speaking a word at a time, grey lips, drowsy, no relief from the medicine, or no medicine at hand. Call at once; do not wait.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
