/* Lesson: b8-taste-smell — Nghẹt mũi, sao ăn gì cũng nhạt: lưỡi nhận vị, mũi nhận mùi, não ghép lại; dùng mũi lưỡi an toàn; thử nếm công bằng (KHTN 8, Bài 37). */
/* Nguồn đọc ngày 2026-12-26 (qua công cụ đọc trang; chỗ ghi “phần trích” là chỉ đọc đoạn trích tìm kiếm, chưa mở trang):
 * - Năm vị ngọt, mặn, chua, đắng, umami; tế bào vị giác rải khắp lưỡi; mùi thức ăn đi qua lối nối họng với mũi, cảm lạnh làm tắc lối ấy; bạc hà mát, ớt rát là do đầu dây thần kinh ở mắt, mũi, miệng, họng:
 *   NIDCD (NIH), Taste Disorders (cập nhật 2023-07-31), https://www.nidcd.nih.gov/health/taste-disorders .
 * - Tế bào nhận mùi; hai lối cho mùi (lỗ mũi và lối từ họng); nghẹt mũi thì đồ ăn nhạt; mũi báo khói, gas, đồ hỏng: NIDCD, Smell Disorders (2023-07-31), https://www.nidcd.nih.gov/health/smell-disorders .
 * - Bản đồ vị trên lưỡi là chuyện sai: MedlinePlus Magazine (2024-07-05), https://magazine.medlineplus.gov/article/how-do-we-tasteand-why-does-it-go-wrong ;
 *   chỗ nào cũng nhận đủ các vị, có chỗ nhạy hơn chút ít: McGill University OSS (2025-11-21), https://www.mcgill.ca/oss/node/11820 .
 * - Bịt mũi ăn sô-cô-la chỉ thấy ngọt, thả ra thì đủ hương vị; mùi lên mũi từ phía sau lúc thở ra; não ghép các tín hiệu: Meissner-Bernard và Fleischmann, Frontiers for Young Minds 2024, 12:1347445,
 *   https://kids.frontiersin.org/articles/10.3389/frym.2024.1347445 . Bịt mũi, bịt mắt, uống nước giữa các mẫu: Scientific American, https://www.scientificamerican.com/article/bring-science-home-jelly-bean-taste-smell/ .
 * - Nước bọt hoà tan chất rồi đưa tới nơi nhận vị; mũi giảm đáp ứng khi mùi kéo dài: McGovern Medical School, Neuroscience Online ch. 9 (2020-10-07), https://nba.uth.tmc.edu/neuroscience/s2/chapter09.html .
 * - Khô miệng làm kém vị; não ghép vị, mùi với độ giòn mềm và nóng lạnh: Cẩm nang MSD tiếng Việt, Tổng quan các bất thường về khứu giác và vị giác.
 *   Mất mùi vẫn nhận mặn, ngọt, chua, đắng; chấn thương đầu, mất mùi đột ngột là dấu hiệu cần chú ý; lắp báo cháy, cẩn thận với đồ ăn để lâu và gas: MSD tiếng Việt, Mất khứu giác (2025-03), https://www.msdmanuals.com/vi/ .
 * - Nghẹt mũi, viêm xoang làm mất mùi, khám Tai Mũi Họng: Vinmec (2024-07-22), https://www.vinmec.com/vie/bai-viet/nghet-mui-viem-xoang-vi-sao-gay-mat-khuu-giac-vi .
 * - Vài tuần chưa ngửi lại được thì đi khám; cẩn thận với gas, cháy, đồ ăn hỏng: NHS (2023-12-01), https://www.nhs.uk/conditions/lost-or-changed-sense-smell/ .
 * - Mùi pha vào gas: chừng hai phút thì khoảng một nửa số người không nhận ra nữa (ước tính): Matsubasa và cs. 2012, https://www.jstage.jst.go.jp/article/jao/43/1/43_45/_article . Mùi quen dần trong vài phút: Oxford University Press, Wolfe,
 *   https://learninglink.oup.com/public/files/cdn/wolfe4e/wa14.02.html .
 * - Có mùi gas: không châm lửa, không bật tắt điện, báo mọi người, mở cửa, khoá van, ra ngoài, gọi nơi bán gas hoặc 114: Bộ Công an qua Báo Pháp luật Việt Nam (2018-08-02),
 *   https://baophapluat.vn/bo-cong-an-huong-dan-cach-phong-chong-chay-no-khi-dung-bep-gas-post282596.html .
 * - Mùi vị không cho biết đồ ăn có an toàn không: Tufts University (2012-02-24), https://now.tufts.edu/articles/food-bacteria-smell-taste-bad-illness .
 * - Không ngửi để đoán hoá chất: UC San Diego, https://blink.ucsd.edu/safety/research-lab/chemical/general/index.html . Phẩy hơi, để lọ xa mặt, hít nông một lần, không làm với chất lạ: Lab Manager,
 *   https://www.labmanager.com/smelling-a-chemical-the-wafting-technique-19098 .
 * - Ớt vào mắt: xối nhiều nước 15 phút, không đưa tay lên mặt: Poison Control (Mỹ), https://www.poison.org/articles/capsaicin-when-the-chili-is-too-hot .
 * - Người thử và người đưa mẫu đều không biết nhóm nào là nhóm nào: Penn State STAT 200 (đọc phần trích), https://online.stat.psu.edu/stat200/book/export/html/480 . Xáo thứ tự mẫu: Pressbooks Sensory Science (đọc phần trích).
 * Khác nhau giữa các nơi: trang nước ngoài dặn rời nhà ngay khi có mùi gas, Bộ Công an nêu thêm mở cửa, khoá van. Bài dạy trẻ ra ngoài, việc mở cửa và khoá van để người lớn.
 * Tên, chuyện và số lần thử trong bài là giả sử. Hình vẽ để hiểu, không theo tỉ lệ thật. Bài không thay bác sĩ, không chẩn đoán. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-taste-smell/taste-lab'].model.draw, head = D.head;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', OCHRE = '#854d0e', TASTE = '#be123c', SMELL = '#7e22ce', HEAT = '#c2410c', NB = '\u00a0', ROUND = ' stroke-linecap="round" stroke-linejoin="round"';
  function nb(s) { return s.replace(/(\d) (phút|lượt|lần|minutes|rounds|times)(?![a-zà-ỹ])/g, '$1' + NB + '$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  function arrow(x1, x2, y, col) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 12) + ',' + (y - 11) + ' L' + x2 + ',' + y + ' ' + (x2 - 12) + ',' + (y + 11), col || LINE, 5, ROUND); }
  function rule(x, y1, y2) { return path('M' + x + ',' + y1 + ' V' + y2, '#cbd5e1', 2); }

  function person(shirt, nose) { return shape('M-46,86 Q-46,38 0,38 Q46,38 46,86 Z', shirt) + dot(0, 4, 32, '#f5d0b0') + '<path d="M-32,0 Q-34,-34 0,-34 Q34,-34 32,0 Q0,-16 -32,0 Z" fill="#292524"/>' + dot(-11, 5, 3, INK, INK) + dot(11, 5, 3, INK, INK) + (nose ? dot(0, 13, 5.5, '#f87171', RED) + path('M-7,26 Q0,21 7,26', INK, 3, ROUND) : path('M-8,20 Q0,26 8,20', INK, 3, ROUND)); }
  function steam(x, y, k) { return put(x, y, k, path('M-16,0 q-7,-9 0,-17 q7,-8 0,-16 M0,-4 q-7,-9 0,-17 q7,-8 0,-16 M16,0 q-7,-9 0,-17 q7,-8 0,-16', '#94a3b8', 4, ROUND)); }
  function bowl(x, y, k) { return put(x, y, k, shape('M-58,0 H58 Q52,46 22,50 H-22 Q-52,46 -58,0 Z', '#e0f2fe') + shape('M-52,0 Q0,-14 52,0 Q0,12 -52,0 Z', '#fbbf24', '#b45309', 2) + path('M-34,0 q8,-5 16,0 q8,5 16,0 q8,-5 16,0', '#fffbeb', 4, ROUND) + dot(26, -2, 5, '#4ade80', GREEN) + dot(-16, -4, 5, '#4ade80', GREEN)); }
  function cube(x, y, k) { return put(x, y, k || 1, '<rect class="sugar" x="-13" y="-13" width="26" height="26" rx="4" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>'); }
  function shaker(x, y) { return put(x, y, 1, shape('M-13,-8 H13 L17,24 H-17 Z', '#e2e8f0') + shape('M-13,-8 Q0,-28 13,-8 Z', '#94a3b8') + dot(-4, -14, 1, INK, INK) + dot(4, -14, 1, INK, INK)); }
  function lemon(x, y, k) { return put(x, y, k || 1, shape('M-26,0 Q-20,-18 0,-18 Q20,-18 26,0 Q20,18 0,18 Q-20,18 -26,0 Z', '#fde047', '#a16207')); }
  function gourd(x, y) { return put(x, y, 1, shape('M-28,4 Q-14,-16 28,-10 Q22,14 -8,14 Q-20,14 -28,4 Z', '#4ade80', GREEN) + path('M-16,4 Q0,-6 20,-5 M-6,9 Q4,4 18,2', GREEN, 2.5)); }
  function soup(x, y) { return put(x, y, 1, shape('M-26,-4 H26 Q22,20 0,20 Q-22,20 -26,-4 Z', '#fef3c7', OCHRE) + path('M-8,-12 q-5,-6 0,-12 M8,-12 q-5,-6 0,-12', '#94a3b8', 3, ROUND)); }
  function chilli(x, y, k) { return put(x, y, k, shape('M-30,-12 Q-6,-20 6,-6 Q16,10 36,12 Q14,24 -8,12 Q-24,4 -30,-12 Z', '#ef4444', '#991b1b') + path('M-28,-10 Q-36,-16 -34,-26', GREEN, 5, ROUND)); }
  function mint(x, y, k) { return put(x, y, k, shape('M-30,14 Q-30,-22 26,-24 Q30,18 -30,14 Z', '#4ade80', GREEN) + path('M-36,20 L12,-14 M-12,4 L-10,-12 M2,-6 L6,-20', GREEN, 3, ROUND)); }
  function tongue(x, y, k) { return put(x, y, k, shape('M-46,-40 H46 Q52,20 34,42 Q0,66 -34,42 Q-52,20 -46,-40 Z', '#fb7185', '#9f1239', 3) + path('M0,-34 V30', '#be123c', 3, ROUND) + [[-30, -22], [-14, -26], [14, -26], [30, -22], [-34, 0], [-16, -4], [16, -4], [34, 0], [-26, 24], [-12, 38], [12, 38], [26, 24]].map(function (p) { return dot(p[0], p[1], 4, '#ffe4e6', '#9f1239', 'bud'); }).join('')); }
  function noseArt(x, y, k) { return put(x, y, k, shape('M-6,-40 Q-8,-6 -28,14 Q-32,30 -14,30 Q0,38 14,30 Q32,30 28,14 Q8,-6 6,-40', '#f5d0b0', LINE, 3) + dot(-11, 22, 4, '#7c2d12', '#7c2d12') + dot(11, 22, 4, '#7c2d12', '#7c2d12')); }
  function smellDots(x, y, cls) { return [[-34, -10], [-20, 8], [-6, -14], [8, 4], [22, -12], [34, 8], [-30, 24], [2, 24], [28, 26]].map(function (p) { return dot(x + p[0], y + p[1], 5, '#c084fc', '#581c87', cls); }).join(''); }
  function waves(x, y, n) { var s = '', i; for (i = 0; i < n; i++) s += path('M' + (x + i * 13) + ',' + (y - 10 - 5 * i) + ' q' + (8 + 3 * i) + ',' + (10 + 5 * i) + ' 0,' + (20 + 10 * i), SMELL, 4, ROUND + ' class="signal"'); return s; }
  function jar(x, y, body, mark) {   // the question mark stands above the lid
     return put(x, y, 1, '<rect x="-24" y="-24" width="48" height="58" rx="7" fill="#e0f2fe" stroke="' + LINE + '" stroke-width="3"/><rect x="-18" y="-38" width="36" height="14" rx="3" fill="#94a3b8" stroke="' + LINE + '" stroke-width="2"/>' + '<path d="M-22,4 H22 V26 Q22,32 16,32 H-16 Q-22,32 -22,26 Z" fill="' + body + '"/>') + (mark ? same(x, y - 46, mark, RED, 26) : ''); }
  function cross(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), '#dc2626', 7, ROUND); }
  function tick(x, y) { return path('M' + (x - 14) + ',' + y + ' L' + (x - 3) + ',' + (y + 13) + ' L' + (x + 17) + ',' + (y - 14), '#15803d', 7, ROUND); }
  function water(x, y) { return put(x, y, 1, shape('M-18,-28 H18 L14,28 H-14 Z', '#ffffff') + '<path d="M-16,-10 H16 L13,26 H-13 Z" fill="#7dd3fc"/>'); }
  function candy(x, y, fill, cls) { return put(x, y, 1, shape('M-20,0 L-36,-12 V12 Z M20,0 L36,-12 V12 Z', fill) + dot(0, 0, 20, fill, LINE, cls)); }

  var figHook = card(put(92, 72, 1.05, person('#bfdbfe', true)) + shape('M140,110 L160,92 172,108 188,98 184,126 150,130 Z', '#ffffff', '#94a3b8', 2) + bowl(288, 104, 1.15) + steam(288, 82, 1) + lab(98, 192, 'An nghẹt mũi', 'blocked nose') + lab(288, 192, 'phở mẹ nấu', 'Mum’s pho', OCHRE), 224);
  var figTastes = card(tongue(200, 60, 0.9) + cube(40, 152) + shaker(114, 150) + lemon(188, 154) + gourd(264, 156) + soup(350, 152) + lab(40, 204, 'ngọt', 'sweet') + lab(114, 204, 'mặn', 'salty') + lab(188, 204, 'chua', 'sour') + lab(264, 204, 'đắng', 'bitter') + lab(350, 204, 'umami', 'savoury'), 234);
  var figDissolve = card(cube(74, 70, 1.5) + arrow(104, 134, 70) + shape('M186,24 Q232,74 224,96 A40,40 0 0 1 148,96 Q140,74 186,24 Z', '#bae6fd', '#0369a1', 3) + [[172, 84], [198, 78], [186, 104], [206, 102], [168, 106], [188, 62]].map(function (p) { return '<rect class="grain" x="' + (p[0] - 4) + '" y="' + (p[1] - 4) + '" width="8" height="8" rx="2" fill="#ffffff" stroke="' + LINE + '" stroke-width="2"/>'; }).join('') + arrow(236, 268, 84) +
    shape('M284,48 Q296,42 306,50 Q320,62 334,50 Q344,42 356,48 V108 Q320,142 284,108 Z', '#fb7185', '#9f1239', 3) + path('M304,112 Q302,82 316,64 M320,118 V64 M336,112 Q338,82 324,64', '#ffe4e6', 5, ROUND) + lab(74, 164, 'đường', 'sugar') + lab(191, 164, 'nước bọt', 'saliva', BLUE) + lab(324, 164, 'nụ vị giác', 'taste bud', TASTE), 196);
  function flower(x, y, k) { return put(x, y, k, path('M0,12 V52', GREEN, 6, ROUND) + [0, 72, 144, 216, 288].map(function (a) { var r = a * Math.PI / 180; return dot(+(17 * Math.sin(r)).toFixed(1), +(-17 * Math.cos(r)).toFixed(1), 11, '#f9a8d4', '#9d174d'); }).join('') + dot(0, 0, 9, '#fde047', '#a16207')); }
  var figFront = card(put(150, 8, 1, head() + D.FRONT) + flower(126, 128, 0.9) + lab(78, 46, 'lối trước', 'front way', SMELL) + lab(68, 160, 'hoa', 'flower'), 218);
  var figBack = card(put(100, 8, 1, head() + D.FOOD + D.BACK) + path('M174,140 L92,150', OCHRE, 2) + lab(46, 158, 'đồ ăn', 'food', OCHRE) + path('M228,122 H284', SMELL, 2) + lab(344, 130, 'lối sau', 'back way', SMELL), 218);
  var figBrain = card(put(100, 8, 1, head() + D.FOOD + D.BACK + D.NERVE_S + D.NERVE_T) + path('M276,50 H304', '#be185d', 2) + lab(344, 58, 'não', 'brain', '#be185d') + path('M182,86 L86,66', SMELL, 2) + lab(46, 70, 'mùi', 'smell', SMELL) + path('M238,158 L304,150', TASTE, 2) + lab(344, 158, 'vị', 'taste', TASTE), 218);
  var figBlocked = card(put(100, 8, 1, head({ stuffed: true }) + D.FOOD + D.NERVE_T) + put(100, 8, 1, path('M92,130 Q114,134 116,124', SMELL, 5, ROUND + ' stroke-dasharray="2 9"')) + path('M160,108 L112,82', '#4d5d1c', 2) + lab(56, 66, 'mũi tắc', 'blocked', '#4d5d1c') + path('M238,158 L304,150', TASTE, 2) + lab(344, 158, 'vị', 'taste', TASTE), 218);
  var figHeat = card(chilli(62, 60, 1.05) + D.flame(142, 60, 1.2) + rule(200, 14, 146) + mint(258, 60, 1.05) + D.flake(340, 60, 1.15) + lab(100, 134, 'báo nóng, đau', 'heat, pain', HEAT) + lab(300, 134, 'báo lạnh', 'cold', '#0369a1'), 166);
  var figAdapt = card(smellDots(54, 58, 'air1') + noseArt(130, 70, 0.95) + waves(166, 78, 2) + rule(200, 14, 170) + smellDots(254, 58, 'air2') + noseArt(330, 70, 0.95) + lab(100, 158, 'mới vào', 'just came in') + lab(300, 158, 'một lúc sau', 'a while later'), 190);
  var figUnknown = card(jar(74, 84, '#ffffff', '?') + jar(150, 84, '#bae6fd', '?') + rule(200, 14, 176) + tongue(258, 70, 0.72) + noseArt(342, 66, 0.9) + cross(258, 66, 32) + cross(342, 66, 32) + lab(112, 158, 'chất lạ', 'unknown') + lab(300, 158, 'không thử', 'do not try', RED), 188);
  var figWarn = card(put(66, 70, 1, path('M-26,24 q-14,-14 0,-26 q-10,-20 12,-24 q10,-18 26,-4 q20,0 16,20 q12,14 -4,26 q-22,14 -50,8 Z', '#64748b', 5, ' fill-opacity="0"') + D.flame(0, 14, 0.7)) + put(200, 66, 1, '<rect x="-24" y="-22" width="48" height="58" rx="14" fill="#93c5fd" stroke="' + LINE + '" stroke-width="3"/>' + path('M-10,-24 V-36 H10 V-24', LINE, 5)) + smellDots(250, 34, 'gas').split('<circle').slice(0, 5).join('<circle') + put(334, 70, 1, shape('M-40,2 H40 Q36,34 14,36 H-14 Q-36,34 -40,2 Z', '#ffffff') + shape('M-32,2 Q-16,-22 0,-10 Q18,-24 32,2 Z', '#a3b86c', '#4d5d1c')) + lab(66, 144, 'khói', 'smoke') + lab(200, 144, 'gas', 'LPG gas') + lab(334, 144, 'đồ thiu', 'bad food'), 178);
  function cups(x1, x2, y) { return D.cup(x1, y, '#fcd34d', 'sample') + D.cup(x2, y, '#fcd34d', 'sample'); }
  var figBlind = card(put(104, 74, 1.15, D.face('cover')) + cups(236, 318, 82) + lab(104, 158, 'bịt mắt', 'blindfold', BLUE) + lab(277, 158, 'cốc giống nhau', 'same cups'), 190);
  var figRinse = card(D.cup(56, 62, '#fcd34d') + arrow(92, 122, 62) + water(158, 62) + arrow(192, 222, 62) + D.cup(258, 62, '#fcd34d') + path('M312,40 Q352,40 368,84 M368,40 Q328,40 312,84 M300,40 H316 M364,84 L370,86 372,72 M312,84 L308,72', SMELL, 5, ROUND) + lab(158, 134, 'súc miệng', 'rinse', BLUE) + lab(316, 134, 'xáo thứ tự', 'mix order', SMELL), 166);
  var figAllergy = card(put(88, 70, 1, person('#fde68a')) + shape('M150,26 H266 Q278,26 278,38 V82 Q278,94 266,94 H172 L146,112 154,90 Q142,88 142,76 V38 Q142,26 150,26 Z', '#ffffff', BLUE, 3) + put(208, 60, 1, shape('M-34,0 Q-34,-16 -18,-16 Q-6,-16 0,-9 Q8,-17 20,-15 Q35,-12 34,2 Q32,17 17,16 Q6,15 0,9 Q-8,17 -20,15 Q-34,13 -34,0 Z', '#d6a35c', OCHRE) + path('M-20,-8 V8 M-10,-6 V6 M12,-7 V8 M22,-8 V8', OCHRE, 2)) + put(336, 70, 1, person('#bbf7d0')) + lab(200, 188, 'hỏi trước khi mời', 'ask before you offer', BLUE), 220);
  /* p2: a hand with chilli at the eye. */
  var figEye = card(put(110, 78, 1.35, D.face('open').replace('M-9,24 Q0,30 9,24', 'M-9,28 Q0,20 9,28')) + shape('M196,190 L172,118 Q160,104 148,88 Q142,78 150,76 Q160,78 170,92 L176,86 Q182,80 190,88 L204,112 L236,186 Z', '#f5d0b0') + dot(150, 80, 4, '#ef4444', '#991b1b') + chilli(318, 78, 1.15) + lab(312, 146, 'ớt vừa thái', 'cut chilli', RED), 200);
  /* p6: three gummies that look alike. */
  var figThree = card(candy(80, 54, '#fda4af', 'sweet') + candy(200, 54, '#fda4af', 'sweet') + candy(320, 54, '#fda4af', 'sweet') + lab(80, 110, 'dâu', 'strawberry') + lab(200, 110, 'cam', 'orange') + lab(320, 110, 'nho', 'grape'), 142);
  var figSummary = card(put(100, 4, 0.94, head() + D.FOOD + D.BACK + D.NERVE_S + D.NERVE_T) + path('M178,82 L88,60', SMELL, 2) + lab(46, 58, 'mùi', 'smell', SMELL) + path('M232,146 L300,132', TASTE, 2) + lab(334, 140, 'vị', 'taste', TASTE) + lab(336, 32, 'não ghép', 'joined', '#be185d') +
    path('M20,206 H380', '#94a3b8', 2) + noseArt(62, 246, 0.72) + jar(98, 250, '#ffffff').replace('<g transform="translate(98 250) scale(1)">', '<g transform="translate(114 246) scale(0.72)">') + cross(114, 246, 20) + lab(88, 308, 'đừng thử', 'do not try', RED) + put(236, 246, 0.6, D.face('cover')) + put(300, 246, 0.72, D.cup(0, 0, '#fcd34d')) + put(346, 246, 0.72, D.cup(0, 0, '#fcd34d')) + lab(296, 308, 'thử công bằng', 'fair test', BLUE), 338);

  var altTastes = q('Cái lưỡi có nhiều nụ vị giác. Bên dưới là viên đường, lọ muối, quả chanh, quả mướp đắng và bát nước dùng.', 'A tongue with many taste buds. Below: sugar, a salt shaker, a lemon, a bitter gourd and a bowl of broth.');
  var altBack = q('Đầu cắt đôi. Mùi từ miếng thức ăn trong miệng vòng qua phía sau họng rồi lên mũi.', 'A head cut in half. The smell of food in the mouth goes round the back of the throat and up into the nose.');
  var altBrain = q('Hai đường tín hiệu, một từ mũi, một từ lưỡi, cùng chạy lên não.', 'Two signal lines, one from the nose and one from the tongue, both run to the brain.');
  var altHeat = q('Quả ớt bên ngọn lửa, lá bạc hà bên bông tuyết.', 'A chilli next to a flame, a mint leaf next to a snowflake.');
  var altWarn = q('Khói từ ngọn lửa, bình gas và bát đồ ăn thiu.', 'Smoke from a flame, a gas cylinder and a bowl of spoiled food.');
  var altRinse = q('Nếm một cốc, súc miệng bằng nước, rồi mới nếm cốc kia. Hai mũi tên đan chéo cho biết thứ tự được xáo.', 'Taste one cup, rinse with water, then taste the other. Crossed arrows show that the order is mixed.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-taste-smell',
    version: 1,
    minutes: 30,
    summary: q('Khi con ăn, lưỡi làm gì, mũi làm gì, não làm gì? Con dùng mũi và lưỡi thế nào cho an toàn, và thử nếm thế nào cho công bằng?', 'When you eat, what do the tongue, the nose and the brain each do? How can you use nose and tongue safely, and run a fair tasting test?'),
    terms: [q('vị giác', 'sense of taste'), q('khứu giác', 'sense of smell'), q('nụ vị giác', 'taste bud'), q('tế bào nhận mùi', 'smell cell'), q('umami (vị ngọt thịt)', 'umami (savoury taste)'), q('hương vị', 'flavour'), q('đầu dây thần kinh', 'nerve ending'), q('phép thử công bằng', 'fair test')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh viện ĐKQT Vinmec', verified: '2026-12-26', title: q('Nghẹt mũi, viêm xoang vì sao gây mất khứu giác?', 'Why a blocked nose or sinusitis takes away smell (Vietnamese)'), url: 'https://www.youtube.com/watch?v=EkcMmhiJFak' },
      { kind: 'video', lang: 'vi', source: 'Bệnh viện Đại học Y dược TP.HCM', verified: '2026-12-26', title: q('Mất khứu giác là bệnh gì?', 'What does losing your sense of smell mean? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=MTmjY0uXcEc' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Chúng ta ngửi bằng cách nào? (tiếng Anh)', 'How do we smell? - Rose Eveleth'), url: 'https://www.youtube.com/watch?v=snJnO6OpjCs' }
    ],
    steps: {
      hook: {
        scenario: q('An bị cảm, hai lỗ mũi nghẹt đặc. Mẹ nấu món phở An thích nhất, nêm y như mọi hôm. Húp một thìa, An kêu: “Sao hôm nay phở nhạt thế ạ?”', 'An has a cold and both nostrils are blocked. Mum makes An’s favourite pho, seasoned just as usual. After one spoonful An says, “Why is the pho so bland today?”'),
        prompt: q('Con đoán xem, lưỡi của An lúc này thế nào?', 'What do you think An’s tongue is doing right now?'),
        figure: { svg: figHook, alt: q('An mũi đỏ, cầm khăn giấy, ngồi trước bát phở đang bốc hơi.', 'An, with a red nose and a tissue, in front of a steaming bowl of pho.') },
        options: [
          { text: q('Lưỡi cũng bị cảm nên không còn nhận ra vị nào', 'The tongue has the cold too and detects no taste') },
          { text: q('Lưỡi vẫn nhận ra vị mặn, vị ngọt của nước phở', 'The tongue still detects the salty and sweet broth') },
          { text: q('Lưỡi chỉ còn nhận ra vị mặn, các vị kia thì mất', 'The tongue detects only salty; the rest are gone') }
        ],
        answer: 1,
        reveal: q('Lưỡi An vẫn làm việc. Để ý kĩ, An vẫn thấy nước phở mặn và hơi ngọt. Thứ biến mất là mùi quế, hồi, hành. Nhiều thứ mình quen gọi là “vị” thật ra là mùi. Lạ nhỉ, phở ở trong miệng rồi, sao mùi còn tới được mũi?', 'An’s tongue is still working. With care, An can still tell that the broth is salty and a little sweet. What has gone is the smell of cinnamon, star anise and onion. Much of what we call taste is really smell. But how does smell get from the mouth to the nose?')
      },
      explore: {
        intro: q('Các chuyện dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The stories below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-taste-smell/taste-lab',
        tasks: [
          { id: 'b8ts-t1', auto: true, text: q('Mở Ai báo tin? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who reports it? Get 4 cases right on the first guess.') },
          { id: 'b8ts-t2', auto: true, text: q('Mở Tin được không? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Can we trust it? Get 4 cases right on the first guess.') },
          { id: 'b8ts-t3', auto: false, text: q('Ở trong phòng ngủ một lúc rồi hít nhẹ. Ra ngoài chừng 10 phút, quay lại hít nhẹ lần nữa. Lần nào thấy mùi phòng rõ hơn? Làm xong thì đánh dấu.', 'Stay in your bedroom for a while, then sniff gently. Go out for about 10 minutes, come back and sniff again. When is the room’s smell clearer? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Lưỡi nhận vị, mũi nhận mùi', 'The tongue takes taste, the nose takes smell'),
            items: [
              { svg: figTastes, alt: altTastes, text: q('Lưỡi chỉ nhận ra vài vị: ngọt, mặn, chua, đắng và umami, tức vị ngọt thịt của nước dùng.', 'The tongue detects only a few tastes: sweet, salty, sour, bitter and umami, the savoury taste of broth.') },
              { svg: figDissolve, alt: q('Hạt đường tan vào nước bọt thành nhiều hạt nhỏ rồi mới lọt vào nụ vị giác.', 'Sugar breaks up in saliva into tiny bits, which then enter a taste bud.'), text: q('Nụ vị giác chỉ bắt được chất đã tan. Nước bọt lo việc hoà tan ấy.', 'Taste buds can only catch what has dissolved. Saliva does the dissolving.') },
              { svg: figFront, alt: q('Đầu cắt đôi, mùi hoa bay qua lỗ mũi tới các tế bào nhận mùi trên cao.', 'A head cut in half; the scent of a flower enters the nostril and reaches smell cells high up.'), text: q('Ngửi bông hoa, phân tử mùi theo không khí vào lỗ mũi, tới các tế bào nhận mùi ở tít trên cao.', 'When you smell a flower, scent molecules ride the air into your nostrils up to smell cells high inside.') },
              { svg: figBack, alt: altBack, text: q('Khi nhai, mùi đi lối thứ hai. Nó vòng qua phía sau miệng rồi lên mũi.', 'When you chew, smell takes a second way: round the back of the mouth and up into the nose.') },
              { svg: figBrain, alt: altBrain, text: q('Tín hiệu vị và tín hiệu mùi chạy theo dây thần kinh riêng. Não ghép chúng lại thành hương vị.', 'Taste signals and smell signals travel along separate nerves. The brain joins them into one flavour.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Đầu lưỡi chỉ nếm ngọt, cuối lưỡi chỉ nếm đắng”? Không. Vùng nào có nụ vị giác cũng nhận đủ các vị, có chỗ nhạy hơn chút ít.', '“The tip tastes only sweet, the back only bitter”? No. Every area with taste buds detects all the tastes; some are just slightly keener.') },
          { type: 'check', question: mc('b8ts-c1', 'explain',
            q('Con dùng khăn giấy sạch thấm khô đầu lưỡi. Một lần con đặt lên một hạt đường khô, lần khác đặt một giọt nước đường. Lần nào con thấy ngọt sớm hơn?', 'You dab the tip of your tongue dry with a clean tissue. Once you put a dry grain of sugar on it, another time a drop of sugar water. Which feels sweet sooner?'), [
              [q('Hạt đường, vì trong hạt có nhiều đường hơn', 'The grain, as it holds more sugar'), q('Nhiều đường thật. Nhưng lưỡi đang khô, đường ấy có vào được nụ vị giác không?', 'More sugar, yes. But on a dry tongue, can it get into a taste bud?')],
              [q('Giọt nước đường, vì đường đã tan sẵn trong nước', 'The drop, as its sugar is dissolved already'), q('Hạt đường khô còn phải chờ nước bọt tiết ra.', 'The dry grain still has to wait for saliva.'), true],
              [q('Hai lần như nhau, vì cùng là một chất', 'Both the same, as it is one substance'), q('Cùng một chất, nhưng một bên là hạt rắn. Hai dạng ấy khác nhau chỗ nào với nụ vị giác?', 'It is one substance, but one is a solid grain. What does that change for a taste bud?')],
              [q('Không lần nào, vì phải ngửi thấy đường trước', 'Neither, as you must smell the sugar first'), q('Đường để trong lọ có bay lên mũi con không? Ngọt là việc của ai?', 'Does sugar in a jar float up to your nose? Whose job is sweet?')]
            ], q('Khi miệng khô, ăn gì cũng kém ngon, một phần vì thiếu nước bọt. Nhai kĩ thì nước bọt tiết ra nhiều, vị cũng rõ hơn.', 'Food is less tasty when your mouth is dry, partly because saliva is short. Chew well: more saliva flows and tastes become clearer.')) },
          {
            type: 'chain',
            title: q('Những lúc mũi và miệng đánh lừa con', 'When nose and mouth fool you'),
            items: [
              { svg: figBlocked, alt: q('Đầu cắt đôi, khoang mũi sưng và đầy dịch. Mùi không lên được, tín hiệu vị vẫn chạy lên não.', 'A head cut in half with a swollen, clogged nose. Smell cannot get up, but the taste signal still runs to the brain.'), text: q('Bị cảm, lớp lót trong mũi sưng lên và có dịch. Cả hai lối đều tắc, mùi không tới được tế bào nhận mùi.', 'In a cold, the lining of the nose swells and fills with mucus. Both ways are blocked and smell cannot reach its cells.') },
              { svg: figHeat, alt: altHeat, text: q('Miệng còn có đầu dây thần kinh. Ớt đánh thức dây báo nóng, báo đau. Bạc hà đánh thức dây báo lạnh.', 'The mouth also has nerve endings for heat, cold and pain. Chilli wakes up the heat and pain ones, mint the cold ones.') },
              { svg: figAdapt, alt: q('Hai cái mũi trong hai đám mùi dày như nhau. Mũi mới vào báo tín hiệu, mũi ở lâu thì im.', 'Two noses in equally thick clouds of smell. The one that just came in sends signals; the one that stayed is silent.'), text: q('Ở lâu trong một mùi, mũi quen dần rồi thôi báo. Mùi trong không khí thì vẫn y nguyên.', 'Stay in one smell and your nose gets used to it and stops reporting. The smell in the air has not changed.') }
            ]
          },
          {
            type: 'chain',
            title: q('Dùng mũi và lưỡi cho khéo', 'Using nose and tongue well'),
            items: [
              { svg: figUnknown, alt: q('Hai lọ không nhãn đựng bột trắng và chất lỏng. Lưỡi và mũi bị gạch chéo.', 'Two unlabelled jars, one with white powder, one with liquid. A tongue and a nose are crossed out.'), text: q('Bột trắng hay nước trong không rõ là gì thì con đừng nếm, đừng ngửi thử. Hỏi người lớn.', 'Never taste or sniff a white powder or clear liquid you do not know. Ask an adult.') },
              { svg: figWarn, alt: altWarn, text: q('Mũi hay báo sớm khi có khói, gas, đồ thiu. Nhưng mũi im lặng thì chưa chắc đã an toàn.', 'Your nose often gives early warning of smoke, gas or spoiled food. But a silent nose does not prove that you are safe.') },
              { svg: figBlind, alt: q('Người bịt mắt ngồi trước hai cốc nước giống hệt nhau.', 'A blindfolded person in front of two cups that look the same.'), text: q('Muốn thử nếm công bằng, chỉ để hai mẫu khác nhau đúng một điều. Bịt mắt người nếm, vì nhìn màu là đoán được.', 'For a fair tasting test, let the samples differ in one thing only. Blindfold the taster, as colour gives answers away.') },
              { svg: figRinse, alt: altRinse, text: q('Súc miệng bằng nước giữa hai mẫu cho hết vị cũ. Bốc thăm thứ tự, thử nhiều lượt.', 'Rinse with water between samples to clear the old taste. Draw lots for the order and repeat many times.') },
              { svg: figAllergy, alt: q('Một bạn hỏi bạn kia về hạt lạc trước khi mời ăn.', 'One child asks another about peanuts before offering food.'), text: q('Trước khi mời ai nếm, con hỏi người ấy có dị ứng món nào không.', 'Before you offer anyone a taste, ask whether they are allergic to any food.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Ngửi vẫn thơm là ăn được”? Chưa chắc. Nhiều vi khuẩn gây bệnh không làm đổi mùi hay vị món ăn. Đừng nếm thử để kiểm tra.', '“It smells fine, so it is safe”? Not always. Many harmful germs do not change how food smells or tastes. Never taste it to check.') },
          { type: 'callout', kind: 'warning', text: q('Ngửi thấy mùi gas: không châm lửa, không bật hay tắt điện. Báo mọi người, ra chỗ thoáng. Người lớn mở cửa, khoá van, gọi 114.', 'Smell gas? No flames, no electric switches on or off. Warn everyone and go outside. Adults open doors, close the valve and call 114.') },
          { type: 'callout', kind: 'real', text: q('Tự nhiên mất mùi thì kể với bố mẹ. Vài tuần chưa ngửi lại được thì đi khám. Mất mùi sau khi ngã đập đầu thì khám ngay.', 'If smell suddenly goes, tell your parents. Not back in a few weeks? See a doctor. Lost after a blow to the head? Go at once.') },
          { type: 'check', question: mc('b8ts-c2', 'real-world',
            q('Bạn bị bịt mắt, bịt mũi, cắn từng miếng táo hoặc chuối và gọi đúng cả 10 lần. Nam kết luận lưỡi phân biệt được hai vị. Cần sửa gì nhất?', 'Blindfolded, nose held shut, a friend bites pieces of apple or banana and names all 10 correctly. Nam concludes that the tongue can tell them apart. What most needs fixing?'), [
              [q('Cho bạn cắn thêm 10 lần nữa để kết quả chắc hơn', 'Let the friend bite 10 more times to be surer'), q('Manh mối vẫn còn đó thì 10 lần sau bạn lại gọi đúng thôi.', 'If the clue is still there, the next 10 will be right as well.')],
              [q('Mời một bạn khác, vì bạn này có cái lưỡi quá tinh', 'Invite someone else, as this friend’s tongue is too good'), q('Người khác cắn miếng táo rồi miếng chuối thì có thấy gì khác không?', 'Would anyone else notice a difference on biting apple, then banana?')],
              [q('Cắt miếng to hơn, để bạn nếm được vị cho thật rõ', 'Cut bigger pieces so that the taste is really clear'), q('Miếng to hơn thì manh mối kia bớt đi hay rõ thêm?', 'Would bigger pieces hide the clue or make it plainer?')],
              [q('Xay nhuyễn cả hai, vì răng đã mách cho bạn biết', 'Blend both, as the teeth are giving it away'), q('Táo giòn, chuối mềm. Cắn một cái là biết.', 'Apple is crisp, banana is soft. One bite tells.'), true]
            ], q('Xay rồi, táo và chuối vẫn hơi khác nhau về vị chua ngọt và độ sánh. Muốn kĩ hơn nữa, Nam chọn hai thứ nước ép rồi chỉnh cho ngọt, chua như nhau.', 'Even blended, apple and banana still differ a little in sweetness, sourness and thickness. For a stricter test, Nam could use two juices made equally sweet and sour.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Mùi từ mũi và vị từ lưỡi cùng lên não, não ghép lại. Bên dưới: không thử chất lạ, và một phép thử nếm có bịt mắt với hai cốc giống nhau.', 'Smell from the nose and taste from the tongue go to the brain, which joins them. Below: do not try unknown substances, and a tasting test with a blindfold and two matching cups.') },
        keyPoints: [
          { svg: figTastes, alt: altTastes, text: q('Lưỡi nhận ngọt, mặn, chua, đắng, umami từ chất đã tan.', 'The tongue detects sweet, salty, sour, bitter and umami from dissolved substances.') },
          { svg: figBack, alt: altBack, text: q('Khi nhai, mùi lên mũi từ phía sau miệng.', 'When you chew, smell reaches the nose from behind the mouth.') },
          { svg: figBrain, alt: altBrain, text: q('Não ghép vị và mùi thành hương vị.', 'The brain joins taste and smell into flavour.') },
          { svg: figHeat, alt: altHeat, text: q('Ớt và bạc hà đánh thức đầu dây thần kinh.', 'Chilli and mint wake up nerve endings.') },
          { svg: figWarn, alt: altWarn, text: q('Mũi báo sớm, nhưng mũi im chưa chắc an toàn.', 'The nose warns early, but a silent nose is no proof of safety.') },
          { svg: figRinse, alt: altRinse, text: q('Thử nếm: bịt mắt, súc miệng, xáo thứ tự.', 'Tasting test: blindfold, rinse, mix the order.') }
        ],
        links: [
          { lesson: 'b8-nerves-senses', note: q('Xem mắt và tai đưa tín hiệu lên não theo cách nào.', 'See how the eyes and ears send their signals to the brain.') },
          { lesson: 'b8-skin-temperature', note: q('Da cũng có đầu dây thần kinh báo nóng, lạnh.', 'Skin has nerve endings for heat and cold as well.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8ts-p1', type: 'order', kind: 'explain',
            prompt: q('Con đang nhai múi cam, môi ngậm kín. Con xếp các việc xảy ra cho tới lúc con nhận ra vị cam.', 'You are chewing a piece of orange with your lips closed. Put the events in order until you know it is orange.'),
            items: [
              { text: q('Răng cắn vỡ tép cam, hơi thơm toả ra trong miệng.', 'Teeth burst the orange and scent spreads inside the mouth.') },
              { text: q('Hơi thơm vòng qua phía sau họng.', 'The scent goes round the back of the throat.') },
              { text: q('Phân tử mùi chạm vào tế bào nhận mùi trong mũi.', 'Scent molecules touch the smell cells in the nose.') },
              { text: q('Dây thần kinh đưa tín hiệu mùi lên não.', 'Nerves carry the smell signal to the brain.') },
              { text: q('Não ghép mùi ấy với vị chua ngọt do lưỡi báo.', 'The brain joins that smell with the sweet and sour from the tongue.') }
            ],
            wrongFeedback: q('Môi đang ngậm kín. Con lần theo hơi thơm từ chỗ cắn vỡ, xem nó ra lối nào.', 'The lips are closed. Follow the scent from the bite and see which way it can leave.'),
            explain: q('Mùi cam không cần ra khỏi miệng mới tới mũi. Lúc con thở ra, không khí từ họng đẩy mùi lên. Vì vậy ăn chậm, vừa nhai vừa thở đều, con thấy món ăn thơm hơn.', 'The orange scent need not leave the mouth to reach the nose. As you breathe out, air from the throat carries it up. So eat slowly, breathe calmly as you chew, and food seems richer.')
          },
          mc('b8ts-p2', 'connect',
            q('Nối với bài Da và điều hoà thân nhiệt. Dũng vừa thái ớt xong thì đưa tay dụi mắt như hình. Mắt không có nụ vị giác nào. Vậy vì sao mắt rát dữ dội?', 'Link to the lesson on skin and body temperature. Dung cuts chilli, then rubs an eye, as shown. Eyes have no taste buds. So why does the eye burn so badly?'), [
              [q('Mắt cũng nếm được, chỉ là yếu hơn lưỡi nhiều', 'Eyes can taste too, only far more weakly than a tongue'), q('Nếu mắt nếm được, nhỏ nước muối sinh lí vào mắt con có thấy mặn không?', 'If eyes could taste, would salty eye drops taste salty in your eye?')],
              [q('Mùi ớt bay lên mũi, rồi mũi báo rát sang mắt', 'The smell reaches the nose, which passes the burn to the eye'), q('Tay Dũng chạm vào đâu? Ớt có cần đi đường vòng qua mũi không?', 'What did Dung’s hand touch? Does the chilli need a detour through the nose?')],
              [q('Nước mắt hoà tan ớt thành một vị mới rất gắt', 'Tears dissolve the chilli into a harsh new taste'), q('Tan rồi thì vẫn phải có nụ vị giác mới thành vị. Con đọc lại đề xem.', 'Even once dissolved, it takes a taste bud to make a taste. Read the question again.')],
              [q('Trong mắt cũng có loại dây báo rát như ở miệng', 'Eyes have the same burn-sensing nerves as the mouth'), q('Chất trong ớt gặp loại dây ấy ở đâu thì rát ở đó.', 'Wherever the chilli substance meets such nerves, it burns.'), true]
            ], q('Cay là cảm giác nóng rát, không phải một vị. Thái ớt xong, con rửa tay thật kĩ và đừng chạm lên mặt. Lỡ dây vào mắt thì đừng dụi, xối nhiều nước sạch chừng 15 phút và báo người lớn. Vẫn đau hay nhìn mờ thì đi khám.', 'Hotness is a burning feeling, not a taste. After cutting chilli, wash your hands well and keep them off your face. If some gets in an eye, do not rub; rinse with plenty of clean water for about 15 minutes and tell an adult. If it still hurts or sight is blurry, see a doctor.'),
            { svg: figEye, alt: q('Dũng đưa ngón tay có dính ớt lên sát mắt. Bên cạnh là quả ớt vừa thái.', 'Dung lifts a finger with chilli on it to one eye. A cut chilli lies beside.') }),
          mc('b8ts-p3', 'find-error',
            q('Lan bịt mũi, ngậm một viên kẹo dâu, chỉ thấy ngọt. Thả mũi ra, môi vẫn mím, Lan thấy ngay vị dâu. Lan nói: “Mùi dâu vừa bay từ ngoài vào lỗ mũi mình.” Lan nhầm ở đâu?', 'Lan holds the nose shut and sucks a strawberry sweet: only sweet. Lan lets go, lips still closed, and strawberry appears at once. “The scent just flew into my nostrils from outside,” Lan says. What is the mistake?'), [
              [q('Viên kẹo ở trong miệng, mùi của nó lên từ phía sau', 'The sweet is in the mouth, so its scent comes up from behind'), q('Môi mím thì trước mặt Lan làm gì có mùi dâu.', 'With closed lips there is no strawberry scent in front of Lan’s face.'), true],
              [q('Mùi dâu do lưỡi nhận ra, còn mũi chỉ dùng để thở', 'The tongue picks up the scent; the nose is only for breathing'), q('Lúc bịt mũi, lưỡi vẫn chạm viên kẹo. Sao khi ấy Lan chưa thấy dâu?', 'With the nose shut, the tongue still touched the sweet. Why no strawberry then?')],
              [q('Vị dâu tan chậm, thả mũi ra lúc ấy chỉ là trùng hợp', 'Strawberry dissolves slowly; letting go then was a coincidence'), q('Nếu Lan bịt lại lần nữa thì vị dâu còn hay mất? Nghĩ xem nó đi theo cái gì.', 'If Lan shut the nose again, would strawberry stay or go? What does it follow?')],
              [q('Bịt mũi làm lưỡi tê đi, thả ra thì lưỡi mới hết tê', 'Holding the nose numbs the tongue; letting go wakes it up'), q('Lưỡi tê thì Lan có thấy ngọt được không?', 'Could a numb tongue have noticed sweet?')]
            ], q('Bịt mũi thì không khí ở họng khó đẩy mùi lên. Thả ra, mùi dâu theo hơi thở ra mà tới tế bào nhận mùi. Muốn thử ở nhà, con dùng sữa chua trái cây và ngồi yên một chỗ, đừng dùng kẹo cứng vì dễ hóc.', 'With the nose shut, air from the throat can hardly carry scent up. Let go, and the strawberry scent rides the outgoing breath to the smell cells. To try it at home, use fruit yoghurt and sit still. Avoid hard sweets, which can choke you.')),
          mc('b8ts-p4', 'real-world',
            q('Vào bếp, Hoa ngửi thấy mùi gas. Hoa đứng đó mấy phút tìm xem mùi từ đâu ra. Rồi Hoa không ngửi thấy gì nữa. Con khuyên Hoa thế nào?', 'In the kitchen Hoa smells gas and stands there for a few minutes looking for the source. Then Hoa cannot smell anything any more. What is your advice?'), [
              [q('Cứ ở lại nấu cơm, vì gas đã tự bay hết ra ngoài', 'Stay and cook, as the gas has drifted out by itself'), q('Chưa ai mở cửa hay khoá van. Vậy gas đi đâu được?', 'Nobody opened a door or closed the valve. Where could the gas have gone?')],
              [q('Bật quạt máy thổi thêm cho chắc rồi hãy nấu cơm', 'Turn on the electric fan to be safe, then cook'), q('Công tắc điện có thể bắn ra tia lửa nhỏ. Quanh đó đang có gì?', 'An electric switch can make a tiny spark. What may be in the air around it?')],
              [q('Vẫn ra ngoài và báo người lớn, vì mũi có thể đã quen', 'Still go out and tell an adult, as the nose may be used to it'), q('Mũi thôi báo, còn gas trong bếp có thể vẫn y nguyên.', 'The nose has stopped reporting, but the gas may still be there.'), true],
              [q('Cúi sát bếp hít thật sâu, xem còn chút mùi nào không', 'Bend over the stove and breathe in deeply to check for a trace'), q('Cái mũi ấy vừa ngửi suốt mấy phút. Giờ hỏi lại nó thì có đáng tin không?', 'That nose has been smelling it for minutes. Can you trust it now?')]
            ], q('Trong một nghiên cứu ở Nhật, ước chừng một nửa số người thôi nhận ra mùi gas sau khoảng hai phút. Mùi biến mất chưa phải là hết gas. Người lớn mở cửa, khoá van, gọi nơi bán gas hoặc 114.', 'A Japanese study estimated that about half of people stop noticing the smell of gas after roughly two minutes. A smell that vanishes does not mean the gas is gone. Adults open doors, close the valve and call the gas supplier or 114.')),
          mc('b8ts-p5', 'what-if',
            q('Nhóm con so trà sữa đắt với trà sữa rẻ. Cốc giống nhau, người nếm bịt mắt. Tú bưng cốc và biết cốc nào đắt. Nếu nhờ một bạn không biết gì bưng thay Tú thì được lợi gì?', 'Your group compares expensive and cheap milk tea in matching cups with blindfolded tasters. Tu serves and knows which cup is expensive. What do you gain if someone who does not know serves instead?'), [
              [q('Người nếm sẽ nhận ra đúng vị của từng loại trà', 'Tasters will name each tea correctly'), q('Đổi người bưng thì lưỡi và mũi của người nếm có khác đi không?', 'Does a new server change the taster’s tongue or nose?')],
              [q('Không ai lỡ để lộ cốc đắt qua giọng nói', 'Nobody can give away the expensive cup by voice'), q('Bịt mắt rồi, tai vẫn nghe được cả tiếng cười.', 'Even blindfolded, a taster can hear a smile in a voice.'), true],
              [q('Người nếm khỏi phải súc miệng giữa hai cốc', 'Tasters no longer need to rinse between cups'), q('Vị cốc trước còn đọng ở đâu? Người bưng có làm nó mất đi được không?', 'Where does the last taste linger? Can a server remove it?')],
              [q('Mỗi người chỉ cần nếm một lượt là kết luận được', 'One round each is enough to reach a conclusion'), q('Đoán bừa một lượt có khi nào vẫn trúng không?', 'Can a blind guess be right in a single round?')]
            ], q('Tú chỉ cần nói “cốc này nè!” vui hơn một chút là người nếm đã nghiêng theo. Một bạn ghi số dưới đáy cốc, giữ kín danh sách, nếm xong hết mới mở ra.', 'If Tu says “here’s this one!” a bit more brightly, the taster may lean that way. Let one person number the cups underneath, keep the list secret and open it only when all the tasting is done.')),
          {
            id: 'b8ts-p6', type: 'numeric', kind: 'compute',
            prompt: q('Ba loại kẹo dẻo trông y hệt nhau như hình. Mỗi lượt, Bình bốc ngẫu nhiên một viên rồi trả lời dâu, cam hay nho. Bình bịt mắt, bịt mũi và chỉ đoán bừa. Sau 24 lượt, trung bình Bình đúng khoảng mấy lượt?', 'Three kinds of gummy look exactly alike, as shown. Each round Binh picks one at random and says strawberry, orange or grape. Blindfolded, nose shut, Binh only guesses. In 24 rounds, about how many are right on average?'),
            figure: { svg: figThree, alt: q('Ba viên kẹo dẻo cùng màu, bên dưới ghi dâu, cam, nho.', 'Three gummies of the same colour, labelled strawberry, orange and grape.') },
            answer: 8, tolerance: 0, unit: { vi: 'lượt', en: 'rounds' },
            commonErrors: [
              { value: 12, feedback: q('Con đang tính như thể chỉ có hai loại để chọn. Hình có mấy loại?', 'That would fit only two choices. How many kinds are in the picture?') },
              { value: 0, feedback: q('Đoán bừa thì vẫn có lúc trúng. Con nghĩ xem trung bình mấy lượt mới trúng một.', 'A blind guess is sometimes right. How many rounds does one hit take on average?') },
              { value: 3, feedback: q('Đó là số loại kẹo. Đề hỏi số lượt trúng trong cả buổi thử.', 'That is the number of kinds. The question asks for hits in the whole test.') }
            ],
            wrongFeedback: q('Mỗi lượt có mấy câu trả lời để chọn, và mấy câu là trúng?', 'In each round, how many answers are there to choose from, and how many are right?'),
            explain: q('Cứ ba lượt thì may rủi cho trúng chừng một lượt, 24\u00a0:\u00a03\u00a0=\u00a08. Vì vậy đúng được chừng ấy chưa chứng tỏ Bình nhận ra vị. Phải đúng nhiều hơn hẳn mức may rủi thì mới đáng tin.', 'Luck gives about one hit in every three rounds, 24\u00a0÷\u00a03\u00a0=\u00a08. So a score like that does not show that Binh can tell the flavours. Only a score far above luck is convincing.')
          }
        ]
      },
      apply: {
        intro: q('Ba việc thật đang chờ con quyết định.', 'Three real tasks are waiting for your decision.'),
        questions: [
          mc('b8ts-a1', 'real-world',
            q('Quán cô Hạnh có bác khách quen đã mất khứu giác từ lâu, ăn gì cũng thấy chán. Cô muốn đổi món gỏi để bác ăn thấy thích hơn. Cách nào hợp nhất?', 'A regular at Hanh’s diner lost the sense of smell long ago and finds all food dull. Hanh wants to change the salad so that this guest enjoys it more. Which way fits best?'), [
              [q('Rắc thêm húng quế và ngò gai thái thật nhỏ lên trên', 'Sprinkle on extra basil and coriander, finely chopped'), q('Rau thơm góp cho món gỏi điều gì? Bác khách có nhận được điều ấy không?', 'What do herbs mainly add to a salad? Can this guest receive it?')],
              [q('Rưới thêm dầu mè vừa rang nóng, thơm khắp quán', 'Drizzle on fresh sesame oil that scents the whole diner'), q('Cả quán thấy thơm. Còn bác khách thì sao?', 'The whole diner enjoys it. What about this guest?')],
              [q('Vắt thêm chanh, rắc bánh đa giòn và chút ớt', 'Add lime, crunchy rice cracker and a little chilli'), q('Lưỡi, răng và đầu dây thần kinh của bác vẫn làm việc.', 'This guest’s tongue, teeth and nerve endings all still work.'), true],
              [q('Đổ thêm nhiều nước mắm cho món gỏi thật đậm', 'Pour in lots more fish sauce for a really strong salad'), q('Bác vẫn nhận ra mặn đấy. Nhưng ngày nào cũng ăn mặn thì có tốt cho bác không?', 'This guest can still taste salt. But is very salty food every day good for anyone?')]
            ], q('Chua là vị, giòn là cảm giác khi cắn, cay là cảm giác nóng. Cả ba không cần tới mũi. Cô Hạnh nhớ hỏi trước xem bác có dị ứng hay đang phải kiêng món nào.', 'Sour is a taste, crunch is felt while biting and chilli is a hot feeling. None of them needs the nose. Hanh should first ask about allergies or foods the guest must avoid.')),
          mc('b8ts-a2', 'real-world',
            q('Giờ thực hành, cô đưa một lọ giấm loãng có dán nhãn và cho phép cả lớp nhận biết mùi. Con làm cách nào?', 'In a practical lesson the teacher gives out a labelled bottle of weak vinegar and allows the class to notice its smell. How do you do it?'), [
              [q('Để lọ xa mặt, lấy tay phẩy nhẹ chút hơi về phía mũi', 'Hold it away from your face and wave a little vapour to your nose'), q('Chỉ một chút hơi loãng tới mũi, vậy là đủ nhận ra.', 'Only a little thin vapour arrives, and that is enough.'), true],
              [q('Ghé mũi sát miệng lọ, hít một hơi thật nhanh rồi thôi', 'Put your nose to the bottle, take one very quick sniff and stop'), q('Nhanh, nhưng hơi ở sát miệng lọ đặc tới đâu? Gặp chất mạnh hơn thì sao?', 'Quick, but how strong is the vapour right at the opening? What if it were a harsher liquid?')],
              [q('Nhỏ vài giọt ra lòng bàn tay rồi đưa lên gần mũi ngửi', 'Put a few drops on your palm and lift it near your nose'), q('Vậy là da cũng chạm vào chất trong lọ. Có cần không?', 'Now your skin touches the liquid too. Is that needed?')],
              [q('Để lọ xa mặt, rồi hít vào thật sâu và thật lâu cho rõ', 'Hold it away from your face, then breathe in deep and long'), q('Để xa là khéo rồi. Còn hít sâu thì hơi ấy đi tới tận đâu?', 'Keeping it away is wise. But how far in does a deep breath take the vapour?')]
            ], q('Con hít nông một lần thôi. Chưa nhận ra thì hỏi cô, đừng hít đi hít lại. Lọ mất nhãn hay chất lạ thì không phẩy, không ngửi, báo cô ngay.', 'Take one shallow sniff only. If you cannot tell, ask the teacher; do not keep sniffing. With an unlabelled bottle or unknown substance, do not wave or smell at all. Tell the teacher at once.')),
          {
            id: 'b8ts-a3', type: 'open', kind: 'explain',
            prompt: q('Sau trận cúm hai tháng trước, ông nội không còn ngửi thấy gì. Ông sống một mình, nấu bếp gas, cơm nguội “không thấy mùi gì” là ông ăn. Ông bảo: “Già rồi, ai chẳng thế.” Con nói gì và giúp ông thế nào?', 'Since having flu two months ago, Grandpa cannot smell anything. He lives alone, cooks on gas and eats leftovers if they “don’t smell”. “Everyone gets like this with age,” he says. What do you say, and how do you help?'),
            points: [
              q('Khuyên ông đi khám, vì đã lâu mà chưa trở lại. Con không tự đoán ông mắc bệnh gì.', 'Advise him to see a doctor, as it has lasted a long time. Do not guess an illness yourself.'),
              q('Chỉ ra những việc cái mũi không còn báo cho ông được nữa.', 'Point out what his nose can no longer warn him about.'),
              q('Nghĩ ra ít nhất một cách khác để báo thay cho mũi, và tự nhận làm một việc.', 'Think of at least one other way to give those warnings, and offer to do one thing yourself.')
            ],
            model: q('Ông ơi, hai tháng rồi, ông để bố chở đi khám nhé. Bây giờ gas rò hay cơm thiu, mũi ông không báo được đâu. Nhà mình lắp máy báo khói, báo gas cho ông. Con dán ngày lên từng hộp đồ ăn, quá ngày thì ông bỏ. Nấu xong ông khoá van, tối nào con cũng gọi điện nhắc.', 'Grandpa, it has been two months, so please let Dad take you to a doctor. Right now your nose can’t warn you about leaking gas or spoiled rice. Let’s fit a smoke alarm and a gas alarm. I’ll put dates on your food boxes, and you throw out anything past its date. Close the gas valve after cooking; I’ll ring every evening to remind you.'),
            explain: q('Người lớn tuổi có thể ngửi kém dần, nhưng mất hẳn sau một trận ốm thì vẫn nên để bác sĩ xem. Khứu giác có khi trở lại sau vài tuần hoặc vài tháng, có khi không.', 'Smell may fade slowly with age, but losing it completely after an illness still deserves a doctor’s check. Smell sometimes returns in weeks or months, and sometimes does not.')
          }
        ],
        mission: q('Hỏi cả nhà xem có ai dị ứng món gì. Rồi mời một người ngồi yên, nhắm mắt, bịt mũi, nếm một thìa sữa chua trái cây và đoán loại. Thả mũi ra, đoán lại. Ghi hai câu trả lời.', 'Ask your family about food allergies. Then invite someone to sit still, close their eyes, hold their nose, taste a spoonful of fruit yoghurt and guess the kind. Let go of the nose and guess again. Write down both answers.')
      },
      review: {
        cards: [
          { id: 'b8ts-r1', front: q('Lưỡi nhận ra những vị nào?', 'Which tastes can the tongue detect?'), back: q('Ngọt, mặn, chua, đắng, umami. Chất phải tan trong nước bọt trước. Vùng nào có nụ vị giác cũng nhận đủ các vị.', 'Sweet, salty, sour, bitter and umami. The substance must dissolve in saliva first. Every area with taste buds detects them all.') },
          { id: 'b8ts-r2', front: q('Vì sao nghẹt mũi thì ăn thấy nhạt?', 'Why does food seem bland with a blocked nose?'), back: q('Mùi thức ăn không lên được mũi từ phía sau miệng. Lưỡi vẫn nhận vị, nhưng não thiếu phần mùi để ghép.', 'The smell of food cannot get up into the nose from behind the mouth. The tongue still detects tastes, but the brain misses the smell part.') },
          { id: 'b8ts-r3', front: q('Cay và mát the có phải là vị không?', 'Are chilli heat and minty coolness tastes?'), back: q('Không. Ớt đánh thức đầu dây thần kinh báo nóng và đau, bạc hà đánh thức đầu dây báo lạnh.', 'No. Chilli wakes up nerve endings for heat and pain, mint wakes up those for cold.') },
          { id: 'b8ts-r4', front: q('Mùi gas tự nhiên “hết” thì có yên tâm được không?', 'If the smell of gas just “goes away”, can you relax?'), back: q('Không. Mũi có thể đã quen mùi. Ra ngoài, báo người lớn, không bật tắt điện, không châm lửa.', 'No. The nose may be used to it. Go outside, tell an adult, touch no switches and light no flame.') },
          { id: 'b8ts-r5', front: q('Một phép thử nếm công bằng cần những gì?', 'What does a fair tasting test need?'), back: q('Hỏi dị ứng trước. Bịt mắt, hai mẫu chỉ khác một điều, cả độ giòn mềm cũng giống. Súc miệng, xáo thứ tự, thử nhiều lượt.', 'Ask about allergies first. Blindfold; samples differ in one thing only, with the same texture. Rinse, mix the order, repeat many times.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
