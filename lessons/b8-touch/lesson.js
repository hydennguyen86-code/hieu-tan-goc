/* Lesson: b8-touch — Ngón tay đọc chữ nổi bằng cách nào: các loại đầu dây thần kinh ở da, vì sao đầu ngón tay tinh; đo độ tinh của da cho công bằng, dùng xúc giác an toàn, giúp người khiếm thị (KHTN 8, Bài 37). */
/* Nguồn đọc ngày 2026-12-26 (qua công cụ đọc trang):
 * - Các loại đầu dây ở da: chạm nhẹ và lay động, ép, rung (nằm sâu), căng da; đầu dây tự do báo đau, nóng lạnh; loại báo nhanh rồi im khi kích thích giữ nguyên và loại báo suốt:
 *   McGovern Medical School (UTHealth), Neuroscience Online, phần 2 chương 2, https://nba.uth.tmc.edu/neuroscience/s2/chapter02.html .
 * - Vùng não nhận tin chạm: bàn tay và mặt chiếm phần rất lớn; đầu ngón tay, môi, lưỡi có vùng nhận nhỏ nhất, vai, lưng, chân có vùng nhận lớn nhất: như trên, chương 5, https://nba.uth.tmc.edu/neuroscience/m/s2/chapter05.html .
 * - Đầu dây quấn quanh chân lông: University of Washington (Chudler), https://faculty.washington.edu/chudler/receptor.html .
 * - Đầu ngón tay có số đầu dây chạm trên mỗi xentimét vuông gấp khoảng 100 lần ở lưng, ngón tay chiếm nhiều vỏ não hơn: https://faculty.washington.edu/chudler/twopt.html .
 * - Khoảng cách hai điểm (Kenshalo 1968, làm tròn): ngón tay 2–3 mm, lòng bàn tay 10, bàn chân 20, cẳng tay 35, lưng 39, bắp chân 45; chạm nhẹ, hai đầu cùng lúc, người thử không nhìn, xen lượt chạm một điểm:
 *   https://faculty.washington.edu/chudler/chtouch.html . Số ở sách khác hơi khác (ngón trỏ 2, lòng bàn tay 13, trán 18, bắp tay 47): Introduction to Biological Psychology (Sussex), bản LibreTexts, mục 4.1, https://socialsci.libretexts.org/ .
 * - Nhắm mắt suốt buổi, hai đầu bút chạm cùng lúc và đều tay, xen lượt một điểm; coi là nhận ra khi đúng khoảng 7 trong 10 lượt (bài p6 giả sử lớp chọn mức 8): Villanova University, Touch Lab, https://homepage.villanova.edu/diego.fernandezduque/ .
 * - Quen với quần áo trên da: David Darling Encyclopedia, https://www.daviddarling.info/encyclopedia/T/touch.html .
 * - Học chữ nổi thì vùng não của ngón đọc rộng ra; chỉ ấn xuống mà không đưa ngón sang ngang thì người đọc chữ nổi không đọc được: Mašić và cs., Neuroplasticity and Braille reading, Acta Clin Croat 2020, 59(1):147–153, https://pmc.ncbi.nlm.nih.gov/articles/PMC7382890 .
 * - Người khiếm thị thạo chữ nổi có ngón đọc tinh hơn, đọc càng nhiều càng tinh; môi thì ngang người sáng mắt (28 người khiếm thị, 55 người sáng mắt): Wong, Gnanakumaran, Goldreich, J Neurosci 2011, 31(19):7028–7037, https://pmc.ncbi.nlm.nih.gov/articles/PMC6703211 .
 * - Chữ nổi có mặt ở Việt Nam từ cuối thế kỉ 19, Hội Người mù Việt Nam lập năm 1969 mở lớp khắp nước: VOV, https://vov.vn/xa-hoi/chu-braille-dem-lai-nhieu-co-hoi-cho-nguoi-mu-101870.vov .
 *   Ô chữ nổi cao ba chấm, rộng hai chấm, hai chấm cạnh nhau cách khoảng 2,3–2,5 mm: Braille Authority of North America, https://www.brailleauthority.org/node/63 .
 * - Có người bẩm sinh không biết đau nên không hay mình bị thương, gãy xương, bỏng: MedlinePlus Genetics (2023-05-18), https://medlineplus.gov/genetics/condition/congenital-insensitivity-to-pain .
 * - Bàn chân tê: xem chân mỗi ngày, xem và sờ trong giày trước khi đi, không đi chân đất, không ngâm nước nóng: NIDDK (2017-01), https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/foot-problems ;
 *   CDC (2024-05-15), https://www.cdc.gov/diabetes/diabetes-complications/diabetes-and-your-feet.html . Tay chân tê thì đi khám sớm: Vinmec, https://www.vinmec.com/vie/bai-viet/te-bi-tay-chan-canh-giac-bien-chung-tieu-duong-vi .
 * - Da không có đầu dây riêng cho “ướt”; não đoán từ tin lạnh và tin cọ xát; vò vải hoặc làm ấm một chỗ nhỏ thì dễ biết hơn: Poole và Aplin, UNSW Sydney (2026-12-16),
 *   https://www.unsw.edu.au/student/student-life/news/2026/12/is-the-laundry-damp-or-cold-why-skin-cant-tell-difference .
 * - Phần tóc nhìn thấy là tế bào đã chết, tóc không có dây thần kinh nên cắt không đau; đầu dây thần kinh và nang tóc nằm ở lớp bì: Nemours KidsHealth (2025-10), https://www.nemours.org/kidshealth/parents/articles/skin-hair-nails.html .
 * - Dẫn người khiếm thị: hỏi trước, để họ vịn ngay trên khuỷu tay, đi trước nửa bước, dừng ở bậc đầu và nói bậc lên hay xuống, nói “dừng lại” thay vì “cẩn thận”, cửa mở hẳn hoặc đóng hẳn, báo khi dời đồ:
 *   Vision Australia, bản tiếng Việt (2025-05), https://www.visionaustralia.org/sites/default/files/2025-05/ .
 * - Chó dẫn đường đang đeo đai: không vuốt, không gọi, không cho ăn, không nắm đai, không kéo chủ của nó: CNIB (Canada), https://www.cnib.ca/en/node/284 .
 * Tên, chuyện và số lần thử trong bài là giả sử. Hình vẽ để hiểu, không theo tỉ lệ thật; mỗi ô da một đầu dây là mô hình vẽ gọn, thật ra các vùng nhận chồng lên nhau. Bài không thay bác sĩ, không chẩn đoán. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-touch/touch-lab'].model.draw;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', TOUCH = '#7e22ce', WARM = '#c2410c', COLD = '#0369a1', BRAIN = '#be185d', SKIN = '#f5d0b0', NB = '\u00a0', ROUND = ' stroke-linecap="round" stroke-linejoin="round"';
  function nb(s) { return s.replace(/(\d) (mm|lượt|phút|rounds|minutes)(?![a-zà-ỹ])/g, '$1' + NB + '$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK, anchor: anchor }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function box(x, y, w, h, fill, stroke, r, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2.5"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  function arrow(x1, x2, y, col) { var s = x2 > x1 ? 1 : -1; return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 12 * s) + ',' + (y - 11) + ' L' + x2 + ',' + y + ' ' + (x2 - 12 * s) + ',' + (y + 11), col || LINE, 5, ROUND); }
  function rule(x, y1, y2) { return path('M' + x + ',' + y1 + ' V' + y2, '#cbd5e1', 2); }
  function cross(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), '#dc2626', 7, ROUND); }
  function bolt(x, y) { return shape('M' + (x + 4) + ',' + (y - 16) + ' l-13,18 h9 l-4,15 14,-19 h-9 Z', '#facc15', '#854d0e', 2); }

  /** One braille cell: n lists the raised dots, 1-2-3 down the left, 4-5-6 down the right. */
  function cell(x, y, g, n) { return [1, 2, 3, 4, 5, 6].map(function (i) { var up = n.indexOf(i) >= 0; return dot(x + (i > 3 ? g : 0), y + ((i - 1) % 3) * g, up ? 5.5 : 2, up ? '#1e293b' : '#cbd5e1', up ? '#0f172a' : '#cbd5e1', up ? 'raised' : 'flat'); }).join(''); }
  var TAY = [[2, 3, 4, 5], [1], [1, 3, 4, 5, 6]];   // t, a, y
  function word(x, y, g, step) { return TAY.map(function (n, i) { return cell(x + i * step, y, g, n); }).join(''); }
  /** A finger seen from above, its tip at 0,0, coming in from the lower right. */
  function finger(x, y, k) { return put(x, y, k, '<g transform="rotate(-38)">' + shape('M-20,4 Q-20,-22 0,-22 Q20,-22 20,4 L24,120 H-24 Z', SKIN, '#92400e') + shape('M-12,-4 Q-12,-17 0,-17 Q12,-17 12,-4 V10 Q0,15 -12,10 Z', '#fde8dc', '#b45309', 2) + path('M-14,48 q14,6 28,0 M-14,55 q14,6 28,0', '#b45309', 2) + '</g>'); }
  function face(x, y, k, shut, shirt) {
    return put(x, y, k, shape('M-46,92 Q-46,42 0,42 Q46,42 46,92 Z', shirt || '#bfdbfe') + dot(0, 4, 34, SKIN) + '<path d="M-34,0 Q-36,-36 0,-36 Q36,-36 34,0 Q0,-18 -34,0 Z" fill="#292524"/>' +
      (shut ? path('M-19,4 q7,6 14,0 M5,4 q7,6 14,0', INK, 3, ROUND + ' class="shut"') : dot(-12, 5, 3, INK, INK) + dot(12, 5, 3, INK, INK)) + path('M-8,20 Q0,26 8,20', INK, 3, ROUND));
  }
  /** Square patches of skin, one ending to a patch. */
  function patches(x, y, n, size, cls) { var s = '', i, j; for (i = 0; i < n; i++) for (j = 0; j < n; j++) { s += '<rect class="' + cls + '" x="' + (x + i * size) + '" y="' + (y + j * size) + '" width="' + size + '" height="' + size + '" fill="#fee2d5" stroke="#9a6b4f" stroke-width="2"/>'; } return s; }
  function ends(x, y, n, size) { var s = '', i, j; for (i = 0; i < n; i++) for (j = 0; j < n; j++) s += dot(x + (i + 0.5) * size, y + (j + 0.5) * size, 4.5, '#c084fc', '#581c87', 'end' + n); return s; }
  function foot(x, y, k, hurt) { return put(x, y, k, shape('M-22,58 Q-30,20 -28,-10 Q-32,-44 -8,-46 Q22,-46 24,-14 Q22,14 20,56 Q0,78 -22,58 Z', SKIN, '#92400e') + [[-22, -56, 9], [-5, -61, 7], [8, -58, 6.5], [19, -52, 6], [27, -43, 5.5]].map(function (t) { return dot(t[0], t[1], t[2], SKIN, '#92400e'); }).join('') + (hurt ? path('M-10,-18 L8,-6', '#dc2626', 6, ROUND) + dot(6, 6, 4, '#ef4444', RED) : '')); }
  function eye(x, y, k) { return put(x, y, k, shape('M-30,0 Q0,-26 30,0 Q0,26 -30,0 Z', '#ffffff') + dot(0, 0, 11, '#0ea5e9') + dot(0, 0, 4, INK, INK)); }
  /** A standing person, feet at y = 0, looking right. */
  function stand(x, y, shirt, more) { return put(x, y, 1, path('M-7,-46 L-12,0 M7,-46 L12,0', '#1e3a8a', 10, ROUND) + box(-17, -100, 34, 58, shirt, LINE, 12) + dot(0, -120, 18, SKIN) + '<path d="M-18,-120 Q-19,-141 0,-141 Q19,-141 18,-124 Q4,-132 -18,-120 Z" fill="#292524"/>' + (more || '')); }
  function dog(x, y) { return put(x, y, 1, shape('M-46,-34 Q-46,-50 -30,-50 H18 L30,-70 L40,-60 Q56,-58 56,-48 Q54,-42 40,-42 L34,-26 V0 H24 V-22 H-26 V0 H-36 V-24 Q-46,-26 -46,-34 Z', '#fcd34d', '#92400e') + dot(41, -54, 2, INK, INK) + path('M-46,-40 q-14,-6 -12,-20', '#92400e', 6, ROUND) + path('M10,-50 V-24 M-14,-50 L-28,-88 M10,-50 L-28,-88', '#1d4ed8', 5, ROUND)); }

  var figHook = card(box(20, 20, 250, 132, '#fefce8', '#a16207', 8) + word(56, 58, 24, 76) + finger(232, 116, 1) + face(338, 62, 0.8, true, '#bbf7d0') + lab(120, 184, 'trang chữ nổi', 'a braille page') + lab(338, 184, 'Vy', 'Vy'), 216);
  var AT = [36, 128, 212, 284, 356];
  var figKinds = card(put(12, 24, 1, D.slab(376) + D.END.touch(AT[0] - 12) + D.END.press(AT[1] - 12) + D.END.warm(AT[2] - 12) + D.END.cold(AT[3] - 12) + D.END.pain(AT[4] - 12)) + lab(AT[0], 164, 'chạm', 'touch', TOUCH) + lab(AT[1], 164, 'ép, rung', 'press', TOUCH) + lab(AT[2], 164, 'ấm', 'warm', WARM) + lab(AT[3], 164, 'lạnh', 'cold', COLD) + lab(AT[4], 164, 'đau', 'pain', RED), 196);
  function brainArt(x, y, k) { return put(x, y, k, shape('M-52,8 Q-62,-28 -24,-40 Q14,-54 42,-32 Q64,-10 48,16 Q34,34 4,28 L-8,44 -20,40 -18,26 Q-46,30 -52,8 Z', '#fbcfe8', BRAIN) + path('M-34,-10 q12,-12 24,0 q12,-14 26,-2 q12,-12 24,2 M-28,12 q14,-10 28,0 q14,-10 30,0', BRAIN, 2.5, ROUND)); }
  var figSignal = card(box(20, 78, 200, 64, '#fee2d5', '#9a6b4f') + shape('M20,78 H84 Q104,78 110,94 Q120,106 130,94 Q136,78 156,78 H220 V92 H160 Q146,92 138,104 Q120,122 102,104 Q94,92 80,92 H20 Z', '#f5c9a3', '#9a6b4f', 2) + dot(120, 74, 24, '#93c5fd', BLUE) + '<ellipse cx="120" cy="126" rx="11" ry="8" fill="#e9d5ff" stroke="' + TOUCH + '" stroke-width="3"/>' + path('M131,126 H262', TOUCH, 5, ROUND) + bolt(238, 104) + brainArt(320, 100, 0.95) + lab(92, 176, 'da lõm', 'skin dips') + lab(320, 176, 'não', 'brain', BRAIN), 208);
  var figDense = card(patches(46, 16, 6, 20, 'fine') + ends(46, 16, 6, 20) + rule(200, 14, 176) + patches(240, 16, 2, 60, 'wide') + ends(240, 16, 2, 60) + lab(106, 166, 'đầu ngón tay', 'fingertip') + lab(300, 166, 'lưng', 'back'), 198);
  function pair(x, y, one) { return (one ? box(x - 14, y - 15, 68, 30, '#fde68a', '#92400e', 15) : '') + dot(x, y, 8, one ? '#d6a35c' : BLUE, one ? '#92400e' : '#1e3a8a', 'tip') + dot(x + 40, y, 8, one ? '#d6a35c' : BLUE, one ? '#92400e' : '#1e3a8a', 'tip'); }
  var figTwo = card(patches(46, 16, 6, 20, 'fine') + pair(96, 66) + rule(200, 14, 176) + patches(210, 16, 1, 120, 'wide') + pair(250, 76, true) + lab(106, 166, 'ngón: hai', 'finger: two', BLUE) + lab(300, 166, 'lưng: một', 'back: one', '#92400e'), 198);
  var figBrain = card(box(16, 18, 36, 66, '#fce7f3', BRAIN, 0, 'share') + box(52, 18, 196, 66, '#fbcfe8', BRAIN, 0, 'share') + box(248, 18, 136, 66, '#f9a8d4', BRAIN, 0, 'share') + lab(150, 46, 'ngón, bàn tay', 'fingers, hand') + lab(316, 46, 'môi, mặt', 'lips, face') + path('M34,86 V104', BRAIN, 3) + lab(40, 130, 'lưng', 'back') + brainArt(216, 138, 0.9) + path('M206,98 L180,86 M222,98 L262,86', BRAIN, 3), 188);
  function shirt(x, y) { return put(x, y, 1, shape('M-22,-44 L-56,-26 -46,2 -32,-6 V48 H32 V-6 L46,2 56,-26 22,-44 Q0,-28 -22,-44 Z', '#a7f3d0', '#047857')); }
  var figClothes = card(shirt(92, 70) + bolt(44, 104) + bolt(92, 84) + bolt(140, 104) + rule(200, 14, 176) + shirt(300, 70) + bolt(300, 84) + lab(92, 160, 'vừa mặc', 'just put on') + lab(300, 160, 'lát sau', 'a while later'), 192);
  var figSlide = card(box(20, 76, 300, 22, '#fefce8', '#a16207', 4) + [60, 92, 156, 188, 252, 284].map(function (x) { return '<path class="bump" d="M' + (x - 9) + ',76 q9,-16 18,0 Z" fill="#1e293b"/>'; }).join('') + shape('M116,66 Q108,40 136,28 L330,-6 V34 L172,70 Q132,76 116,66 Z', SKIN, '#92400e') + arrow(226, 300, 122, BLUE) + bolt(112, 126) + bolt(142, 126) + bolt(172, 126) + lab(200, 168, 'lướt nhẹ, tin tới liên tục', 'glide: news keeps coming', BLUE), 200);
  var figPractice = card(brainArt(98, 72, 1.25) + '<ellipse class="area" cx="96" cy="50" rx="11" ry="9" fill="#facc15" stroke="#854d0e" stroke-width="3"/>' + arrow(178, 222, 72) + brainArt(302, 72, 1.25) + '<ellipse class="area" cx="300" cy="50" rx="26" ry="17" fill="#facc15" stroke="#854d0e" stroke-width="3"/>' + lab(98, 158, 'mới học', 'beginner') + lab(302, 158, 'đọc nhiều năm', 'years of reading'), 190);
  var figPain = card(foot(92, 86, 0.95, true) + shape('M120,140 L150,118 168,140 Z', '#bae6fd', COLD) + arrow(182, 226, 84) + put(306, 80, 1, shape('M-36,26 Q-26,16 -26,-8 Q-26,-38 0,-38 Q26,-38 26,-8 Q26,16 36,26 Z', '#fde047', '#a16207') + dot(0, 34, 8, '#fde047', '#a16207') + path('M-44,-30 q-10,16 0,34 M44,-30 q10,16 0,34', RED, 5, ROUND)) + lab(98, 176, 'mảnh chai', 'sharp chip') + lab(306, 176, 'chuông báo', 'an alarm', RED), 208);
  var figNumb = card(foot(92, 86, 0.95, true) + path('M128,44 h36 M128,62 h36', '#94a3b8', 4, ' stroke-dasharray="6 7"') + cross(200, 53, 14) + eye(310, 72, 1.3) + path('M270,88 L128,98', COLD, 4, ' stroke-dasharray="8 6"') + lab(100, 176, 'không báo đau', 'no pain signal', RED) + lab(310, 176, 'dùng mắt', 'use your eyes', COLD), 208);
  var figTest = card(face(80, 62, 1, true) + shape('M150,112 Q150,92 176,92 H330 Q350,92 350,112 Q350,130 330,130 H176 Q150,130 150,112 Z', SKIN, '#92400e') + D.bud(226, 80) + D.bud(270, 80) + lab(80, 186, 'nhắm mắt', 'eyes closed') + lab(266, 186, 'đầu tù, chạm nhẹ', 'blunt, light touch', BLUE), 218);
  function slip(x, y, n) { return box(x - 26, y - 30, 52, 60, '#ffffff', LINE, 6, 'slip') + (n === 2 ? dot(x - 10, y, 7, BLUE, '#1e3a8a') + dot(x + 10, y, 7, BLUE, '#1e3a8a') : dot(x, y, 7, BLUE, '#1e3a8a')); }
  var figTrials = card([2, 1, 1, 2, 1, 2].map(function (n, i) { return slip(45 + i * 62, 60, n); }).join('') + lab(200, 134, 'bốc thăm: một hay hai điểm', 'draw lots: one point or two', BLUE), 168);
  var figGuide = card(stand(128, 158, '#fde68a', path('M14,-86 L44,-74 L68,-76', '#92400e', 8, ROUND) + path('M-14,-84 L-26,-58 L-34,-56', '#92400e', 8, ROUND) + path('M-34,-60 L-58,-2', '#ffffff', 5, ROUND) + path('M-34,-60 L-58,-2', LINE, 2) + box(-12, -127, 26, 8, INK, INK, 3)) + stand(208, 158, '#bfdbfe', path('M-12,-88 L-18,-68 L6,-58', '#92400e', 8, ROUND)) + shape('M250,16 H382 Q392,16 392,26 V72 Q392,82 382,82 H274 L244,96 254,82 H250 Q240,82 240,72 V26 Q240,16 250,16 Z', '#ffffff', BLUE, 3) + lab(316, 46, 'giúp nhé?', 'may I help?', BLUE) + lab(168, 190, 'vịn khuỷu tay', 'holding the elbow'), 222);

  /* p1: distances out of order, drawn at 2.4 units to a millimetre. */
  var SPOTS = [['bắp chân', 'calf', 45], ['ngón tay', 'fingertip', 3], ['cẳng tay', 'forearm', 35], ['lòng bàn tay', 'palm', 10], ['bàn chân', 'foot', 20]];
  var figSpots = card(SPOTS.map(function (s, i) { var y = 78 + i * 50; return lab(16, y, s[0], s[1], INK, 'start') + '<g class="spot" data-mm="' + s[2] + '">' + dot(200, y - 6, 3.4, BLUE, '#1e3a8a') + dot(+(200 + s[2] * 2.4).toFixed(1), y - 6, 3.4, BLUE, '#1e3a8a') + '</g>' + same(372, y, String(s[2]), INK, 22, 'end'); }).join('') + lab(384, 30, 'cách nhau (mm)', 'gap (mm)', BLUE, 'end'), 310);
  /* p2: scissors at the hair, and a hand pulling one hair. The skin is not drawn. */
  function hairs(x) { return [-30, -18, -6, 6, 18, 30].map(function (d) { return path('M' + (x + d) + ',118 Q' + (x + d - 6) + ',70 ' + (x + d + 4) + ',26', '#292524', 4, ROUND); }).join(''); }
  var figHair = card(hairs(92) + put(92, 60, 1, path('M-62,-14 L40,12 M-62,14 L40,-12', '#64748b', 6, ROUND) + dot(52, 17, 11, '#fca5a5') + dot(52, -17, 11, '#fca5a5')) + rule(200, 14, 160) + hairs(300) + path('M330,118 Q336,70 366,34', '#292524', 4, ROUND) + put(366, 34, 1, shape('M-14,-8 Q-2,-18 14,-12 V14 Q-4,16 -14,6 Z', SKIN, '#92400e')) + lab(92, 148, 'cắt', 'cut') + lab(300, 148, 'giật một sợi', 'pull one hair'), 180);
  /* p6: right answers out of ten at five distances. */
  var HITS = [[5, 5], [10, 6], [15, 9], [20, 10], [25, 10]];
  var figHits = card(lab(16, 30, 'số lượt đúng trong 10 lượt', 'right answers in 10 rounds', INK, 'start') + HITS.map(function (p, i) { var x = 64 + i * 68, s = '', j; for (j = 0; j < 10; j++) s += '<rect class="' + (j < p[1] ? 'hit' : 'miss') + '" x="' + (x - 16) + '" y="' + (190 - j * 11) + '" width="32" height="9" rx="2" fill="' + (j < p[1] ? '#60a5fa' : '#ffffff') + '" stroke="#64748b" stroke-width="1.5"/>'; return '<g class="bar" data-mm="' + p[0] + '">' + s + '</g>' + same(x, 82, String(p[1]), BLUE) + (i === 0 || i === 4 ? same(x, 226, String(p[0]), INK) : ''); }).join('') + lab(200, 256, 'khoảng cách: +5' + NB + 'mm mỗi cột', 'gap: +5' + NB + 'mm each column'), 288);
  var figSummary = card(put(12, 18, 1, D.slab(376) + D.END.touch(AT[0] - 12) + D.END.press(AT[1] - 12) + D.END.warm(AT[2] - 12) + D.END.cold(AT[3] - 12) + D.END.pain(AT[4] - 12)) + lab(82, 156, 'chạm, ép', 'touch', TOUCH) + lab(248, 156, 'ấm, lạnh', 'heat, cold', WARM) + lab(AT[4], 156, 'đau', 'pain', RED) + path('M20,192 H380', '#94a3b8', 2) +
    patches(48, 206, 4, 18, 'fine') + ends(48, 206, 4, 18) + patches(164, 206, 1, 72, 'wide') + ends(164, 206, 1, 72) + face(326, 232, 0.72, true) + lab(84, 306, 'ngón tay', 'fingertip', BLUE) + lab(200, 306, 'lưng', 'back') + lab(326, 318, 'thử', 'fair test', GREEN), 352);

  var altKinds = q('Miếng da cắt dọc với năm loại đầu dây thần kinh: chạm, ép và rung, ấm, lạnh, đau.', 'A slice of skin with five kinds of nerve ending: touch, pressure and vibration, warm, cold, pain.');
  var altDense = q('Đầu ngón tay có 36 ô nhỏ, mỗi ô một đầu dây. Miếng da lưng cùng cỡ chỉ có 4 ô to.', 'The fingertip has 36 small patches with one ending each. A piece of back skin of the same size has only 4 big patches.');
  var altBrain = q('Dải não nhận tin chạm chia ba phần. Phần cho ngón tay, bàn tay dài nhất, phần cho lưng rất ngắn.', 'The strip of brain that receives touch, in three parts. The part for fingers and hand is longest; the part for the back is very short.');
  var altSlide = q('Ngón tay lướt ngang trên những chấm nổi, nhiều tín hiệu nối nhau.', 'A finger glides across raised dots and signals follow one another.');
  var altNumb = q('Bàn chân có vết đứt nhưng không gửi tin đau. Một con mắt nhìn vào vết đứt.', 'A foot has a cut but sends no pain signal. An eye looks at the cut.');
  var altTrials = q('Sáu tờ thăm xếp lộn xộn, ba tờ vẽ một chấm, ba tờ vẽ hai chấm.', 'Six slips in mixed order, three with one dot and three with two dots.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-touch',
    version: 1,
    minutes: 30,
    summary: q('Da con nhận ra những tin gì, và mọi chỗ da có tinh như nhau không? Con đo điều đó thế nào cho công bằng, và dùng xúc giác thế nào cho an toàn?', 'What news can your skin pick up, and is all skin equally sharp? How can you measure that fairly and use your sense of touch safely?'),
    terms: [q('xúc giác', 'sense of touch'), q('đầu dây thần kinh', 'nerve ending'), q('chữ nổi (chữ Braille)', 'braille'), q('người khiếm thị', 'blind person'), q('phép thử hai điểm', 'two-point test'), q('vùng não nhận tin chạm', 'touch area of the brain'), q('tê (giảm cảm giác)', 'numb')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hoạt Hình Khám Phá Khoa Học Cùng Dr.Binocs', verified: '2026-12-26', title: q('Chữ nổi Braille, ngôn ngữ của người khiếm thị', 'Braille, the language of blind people (Vietnamese)'), url: 'https://www.youtube.com/watch?v=CgN9-OeYM04' },
      { kind: 'video', lang: 'vi', source: 'Miền Tây THĐT2', verified: '2026-12-26', title: q('Chữ nổi Braille, cánh cửa tri thức của người khiếm thị', 'Braille, a door to knowledge for blind people (Vietnamese)'), url: 'https://www.youtube.com/watch?v=blgNhQ9RL9U' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Người đàn ông mất xúc giác (tiếng Anh)', 'The man who lost his sense of touch - Antonio Cataldo'), url: 'https://www.youtube.com/watch?v=X7xOEez75B0' }
    ],
    steps: {
      hook: {
        scenario: q('Nhi khiếm thị, đọc chữ nổi rất nhanh. Vy tò mò, nhắm mắt, đặt yên đầu ngón tay lên một chữ. Vy thấy lấm tấm nhưng chịu, không biết có mấy chấm.', 'Nhi is blind and reads braille very fast. Curious, Vy closes both eyes and rests a fingertip on one letter. It feels bumpy, but Vy cannot tell how many dots there are.'),
        prompt: q('Con đoán xem, Vy nên thử làm gì trước để thấy các chấm rõ hơn?', 'What should Vy try first to feel the dots more clearly?'),
        figure: { svg: figHook, alt: q('Vy đặt đầu ngón tay lên một trang giấy có những chấm nổi.', 'Vy rests a fingertip on a page with raised dots.') },
        options: [
          { text: q('Ấn ngón tay xuống thật mạnh', 'Press the finger down hard') },
          { text: q('Đặt cả bàn tay lên cho rộng', 'Put the whole hand on it') },
          { text: q('Đưa nhẹ ngón tay sang ngang', 'Slide it lightly sideways') },
          { text: q('Giữ yên lâu hơn cho quen', 'Keep still for longer') }
        ],
        answer: 2,
        reveal: q('Vy nên đưa nhẹ ngón tay sang ngang, như Nhi vẫn làm khi đọc. Các nhà nghiên cứu kể rằng nếu chỉ được ấn thẳng xuống, người thạo chữ nổi cũng không đọc nổi. Ngón tay có lướt thì các chấm mới lần lượt chạy qua da, và đầu dây mới có tin mới để báo.', 'Vy should move the finger lightly sideways, as Nhi does when reading. Researchers report that if they may only press straight down, even skilled readers cannot read braille. When the finger glides, dots pass under the skin one after another and the endings have fresh news to report.')
      },
      explore: {
        intro: q('Các chuyện và số dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The stories and numbers below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-touch/touch-lab',
        tasks: [
          { id: 'b8tu-t1', auto: true, text: q('Mở Dây nào báo tin? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which endings report? Get 4 cases right on the first guess.') },
          { id: 'b8tu-t2', auto: true, text: q('Mở Một hay hai điểm? Đoán đúng ngay lần đầu ở 4 câu.', 'Open One point or two? Get 4 cases right on the first guess.') },
          { id: 'b8tu-t3', auto: false, text: q('Nhắm mắt, đặt yên đầu ngón tay lên khăn mặt khô. Rồi lướt nhẹ. Lúc nào con thấy rõ các sợi vải hơn? Làm xong thì đánh dấu.', 'Close your eyes and rest a fingertip on a dry towel. Then glide it lightly. When do you feel the threads more clearly? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ da lên não', 'From skin to brain'),
            items: [
              { svg: figKinds, alt: altKinds, text: q('Trong da có nhiều loại đầu dây thần kinh. Mỗi loại lo một tin: chạm nhẹ, ép và rung, ấm, lạnh, đau.', 'Skin has many kinds of nerve ending. Each looks after one kind of news: light touch, pressure and vibration, warm, cold, pain.') },
              { svg: figSignal, alt: q('Quả bóng nhỏ ép da lõm xuống, đầu dây bên dưới gửi tín hiệu theo dây thần kinh lên não.', 'A small ball makes the skin dip; the ending below sends a signal along a nerve to the brain.'), text: q('Vật chạm vào làm da lõm xuống một chút. Đầu dây ở đó phát tín hiệu, tín hiệu chạy về não.', 'An object makes the skin dip a little. The ending there fires a signal, which runs to the brain.') },
              { svg: figDense, alt: altDense, text: q('Ở đầu ngón tay, đầu dây chạm nằm sát nhau, mỗi đầu dây lo một ô nhỏ. Ở lưng thì thưa, ô rộng.', 'In a fingertip, touch endings sit close together and each looks after a small patch. On the back they are sparse and patches are wide.') },
              { svg: figTwo, alt: q('Hai điểm chạm cách nhau như nhau. Ở ngón tay chúng nằm ở hai ô khác nhau, ở lưng chúng nằm chung một ô.', 'Two touches the same distance apart. On the fingertip they are in different patches; on the back they share one patch.'), text: q('Hai điểm gần nhau rơi vào hai ô ở ngón tay, con thấy hai. Ở lưng, chúng chung một ô nên thấy một.', 'Two close points land in two patches on a fingertip: you feel two. On the back they share one patch: you feel one.') },
              { svg: figBrain, alt: altBrain, text: q('Não dành phần rất lớn cho ngón tay và môi, phần rất nhỏ cho lưng. Vì vậy tin từ ngón tay tỉ mỉ hơn.', 'The brain also gives a very large share to fingers and lips and very little to the back. So news from the fingers is finer.') }
            ]
          },
          { type: 'check', question: mc('b8tu-c1', 'explain',
            q('Vy lấy ngón tay viết số lên lưng bố. Số to bằng quyển vở thì bố đoán trúng. Số nhỏ bằng hạt lạc thì bố chỉ thấy như một cái chấm. Vì sao?', 'Vy writes numbers on Dad’s back with a finger. Dad guesses a number as big as a notebook. A number the size of a peanut feels like one dot. Why?'), [
              [q('Viết nhỏ thì ngón tay chạm nhẹ quá, da không lõm', 'Small writing touches too lightly to make the skin dip'), q('Bố vẫn thấy một cái chấm đấy thôi. Vậy da có nhận tin không?', 'Dad still feels a dot. So did the skin pick up any news?')],
              [q('Lưng dày hơn nên không có đầu dây báo chạm nào', 'The back is thicker, so it has no touch endings at all'), q('Nếu không có đầu dây nào thì số to bố đoán bằng cách gì?', 'With no endings at all, how did Dad guess the big number?')],
              [q('Cả số ấy nằm lọt trong một ô, không ra hình gì', 'The whole number fits in one patch and gives no shape'), q('Muốn ra hình thì nét chữ phải đi qua nhiều ô.', 'To make a shape, the strokes must cross several patches.'), true],
              [q('Não bận nghĩ việc khác nên bỏ qua những số nhỏ', 'The brain is busy and ignores small numbers'), q('Thử viết số nhỏ ấy vào đầu ngón tay bố xem. Não có bỏ qua không?', 'Try that small number on Dad’s fingertip. Does the brain still ignore it?')]
            ], q('Con viết số nhỏ ấy lên đầu ngón tay bố, bố dễ đoán trúng hơn nhiều. Vẫn là một bộ não, chỉ khác chỗ da.', 'Write that small number on Dad’s fingertip and it is much easier to guess. It is the same brain, only a different patch of skin.')) },
          {
            type: 'chain',
            title: q('Vì sao ngón tay phải lướt', 'Why the finger has to glide'),
            items: [
              { svg: figClothes, alt: q('Áo vừa mặc có ba tia tín hiệu, áo mặc một lúc chỉ còn một tia.', 'A shirt just put on has three signal flashes; the same shirt a while later has only one.'), text: q('Mặc áo vào, con thấy vải chạm da. Lát sau quên luôn. Nhiều đầu dây chỉ báo mạnh lúc có thay đổi.', 'Put on a shirt and you feel the cloth. Soon you forget it. Many endings report strongly only when something changes.') },
              { svg: figSlide, alt: altSlide, text: q('Lướt ngón tay thì các chấm lần lượt chạy qua da. Đầu dây có tin mới liên tục, não nhận ra hình chấm.', 'As the finger glides, dots pass under the skin one after another. Fresh news keeps coming and the brain works out the pattern.') },
              { svg: figPractice, alt: q('Hai bộ não. Vùng lo ngón đọc ở người đọc nhiều năm rộng hơn ở người mới học.', 'Two brains. The area for the reading finger is larger after years of reading than in a beginner.'), text: q('Luyện chữ nổi nhiều năm, vùng não lo ngón tay ấy rộng ra. Đọc càng nhiều, ngón ấy thường càng tinh.', 'After years of braille practice, the brain area for that finger grows. The more people read, the sharper that finger tends to be.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Người khiếm thị có làn da đặc biệt”? Không phải. Trong một nghiên cứu, môi của họ chỉ tinh ngang môi người sáng mắt.', '“Blind people have special skin”? No. In one study their lips were only as sharp as the lips of sighted people.') },
          {
            type: 'chain',
            title: q('Dùng xúc giác cho khéo', 'Using touch well'),
            items: [
              { svg: figPain, alt: q('Bàn chân bị mảnh chai cứa, chuông báo reo.', 'A foot cut by a sharp chip; an alarm bell rings.'), text: q('Đau thì khó chịu, nhưng đó là chuông báo. Nhờ đau, con rụt chân lại và biết mà xem vết thương.', 'Pain is unpleasant, but it is an alarm. It makes you pull your foot away and look at the wound.') },
              { svg: figNumb, alt: altNumb, text: q('Có người sinh ra đã không biết đau, có người bàn chân bị tê. Họ phải lấy mắt tìm vết thương mỗi ngày.', 'Some people are born unable to feel pain; others have numb feet. They must look for wounds with their eyes every day.') },
              { svg: figTest, alt: q('Người được thử nhắm mắt. Hai đầu tăm bông chạm vào cẳng tay.', 'The person being tested has closed eyes. Two cotton bud tips touch the forearm.'), text: q('Muốn đo độ tinh của da, người được thử nhắm mắt. Con dùng hai đầu tù, chạm nhẹ, không ấn.', 'To measure how sharp skin is, the person closes their eyes. Use two blunt tips and touch lightly, without pressing.') },
              { svg: figTrials, alt: altTrials, text: q('Bốc thăm xem lượt này chạm một hay hai điểm. Mỗi khoảng cách thử nhiều lượt rồi mới kết luận.', 'Draw lots to decide whether each round uses one point or two. Do many rounds at each distance before you conclude.') },
              { svg: figGuide, alt: q('Người khiếm thị cầm gậy, vịn vào khuỷu tay người dẫn đi phía trước.', 'A blind person with a cane holds the elbow of a guide, who walks in front.'), text: q('Gặp người khiếm thị, con hỏi trước khi giúp. Người ấy đồng ý thì con đưa khuỷu tay cho họ vịn.', 'When you meet a blind person, ask before you help. If they say yes, offer your elbow for them to hold.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Không đau là không sao”? Chưa chắc. Chỗ da bị tê có thể đang chảy máu hay bị bỏng mà không gửi tin nào.', '“No pain, no problem”? Not always. Numb skin may be bleeding or burnt without sending any news.') },
          { type: 'callout', kind: 'warning', text: q('Đừng thử da bằng kim, compa nhọn, dao hay nước nóng. Tay chân hay bị tê thì nói với bố mẹ để đi khám.', 'Never test skin with needles, sharp compasses, knives or hot water. If your hands or feet often go numb, tell your parents and see a doctor.') },
          { type: 'callout', kind: 'real', text: q('Chó dẫn đường đang đeo đai là đang làm việc. Con đừng vuốt, đừng gọi, đừng cho ăn. Cũng đừng kéo tay chủ của nó.', 'A guide dog in its harness is at work. Do not pet it, call it or feed it. Do not pull its owner along either.') },
          { type: 'check', question: mc('b8tu-c2', 'real-world',
            q('Hà nhắm mắt. Bảo chạm đầu tăm bông này vào lưng Hà, đếm “một, hai” rồi chạm đầu kia ngay cạnh. Hà đáp “hai điểm”, lượt nào cũng trúng. Cần sửa gì nhất?', 'Ha’s eyes are closed. Bao touches one bud to Ha’s back, counts “one, two”, then touches the other right beside it. Ha always says “two points”, correctly. What most needs fixing?'), [
              [q('Cho hai đầu chạm xuống cùng một lúc', 'Let both tips touch down at the same time'), q('Chạm lệch nhịp thì chỉ cần đếm số lần là biết.', 'With a delay, Ha only has to count the touches.'), true],
              [q('Ấn mạnh hơn để Hà thấy cho thật rõ', 'Press harder so that Ha feels it clearly'), q('Hà đã thấy rõ cả rồi. Vấn đề là Hà biết nhờ đâu.', 'Ha feels it clearly already. The point is what tells Ha.')],
              [q('Đổi người khác, vì lưng Hà tinh quá', 'Choose someone else, as Ha’s back is too sharp'), q('Người khác có đếm được hai lần chạm như Hà không?', 'Could anyone else count two touches just as Ha does?')],
              [q('Bịt thêm khăn vì nhắm mắt chưa đủ kín', 'Add a scarf, as closed eyes are not enough'), q('Bảo chạm sau lưng Hà. Mắt có giúp gì được ở đó không?', 'Bao is touching Ha’s back. Could eyes help there?')]
            ], q('Chạm lệch nhịp là đang đo trí đếm, không đo độ tinh của da. Con dán hai que tăm bông lên một miếng bìa thì hai đầu xuống cùng lúc, khoảng cách cũng không đổi.', 'With a delay you test counting, not skin. Tape both buds to a piece of card: the tips land together and the gap stays the same.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Trên: miếng da với các loại đầu dây chạm, ấm lạnh, đau. Dưới: ngón tay có nhiều ô nhỏ, lưng có ô to, và người nhắm mắt làm phép thử.', 'Top: a slice of skin with touch, heat, cold and pain endings. Below: a finger has many small patches, the back a big one, and a person with closed eyes does the test.') },
        keyPoints: [
          { svg: figKinds, alt: altKinds, text: q('Mỗi loại đầu dây ở da lo một loại tin.', 'Each kind of nerve ending handles one kind of news.') },
          { svg: figDense, alt: altDense, text: q('Đầu ngón tay: đầu dây sát nhau, ô nhỏ, tin tỉ mỉ.', 'Fingertips: endings close together, small patches, fine news.') },
          { svg: figBrain, alt: altBrain, text: q('Não dành phần lớn cho ngón tay và môi.', 'The brain gives fingers and lips a large share.') },
          { svg: figSlide, alt: altSlide, text: q('Lướt ngón tay thì đầu dây có tin mới liên tục.', 'A gliding finger keeps giving the endings fresh news.') },
          { svg: figNumb, alt: altNumb, text: q('Chỗ da tê không báo đau, phải dùng mắt xem.', 'Numb skin gives no alarm, so check it by eye.') },
          { svg: figTrials, alt: altTrials, text: q('Thử hai điểm: nhắm mắt, đầu tù, bốc thăm, nhiều lượt.', 'Two-point test: eyes closed, blunt tips, drawn lots, many rounds.') }
        ],
        links: [
          { lesson: 'b8-nerves-senses', note: q('Xem dây thần kinh đưa tin về não theo cách nào.', 'See how nerves carry news to the brain.') },
          { lesson: 'b8-skin-temperature', note: q('Da còn giữ cho thân nhiệt ổn định.', 'Skin also helps keep body temperature steady.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8tu-p1', type: 'order', kind: 'explain',
            prompt: q('Hình ghi khoảng cách nhỏ nhất mà người ta còn thấy hai điểm ở năm chỗ da (số làm tròn). Con xếp từ chỗ da tinh nhất tới chỗ kém tinh nhất.', 'The picture shows the smallest gap at which people still feel two points at five places (rounded). Order the places from the sharpest skin to the least sharp.'),
            figure: { svg: figSpots, alt: q('Bắp chân 45 mm, ngón tay 3 mm, cẳng tay 35 mm, lòng bàn tay 10 mm, bàn chân 20 mm.', 'Calf 45 mm, fingertip 3 mm, forearm 35 mm, palm 10 mm, foot 20 mm.') },
            items: [
              { text: q('Ngón tay', 'Fingertip') },
              { text: q('Lòng bàn tay', 'Palm') },
              { text: q('Bàn chân', 'Foot') },
              { text: q('Cẳng tay', 'Forearm') },
              { text: q('Bắp chân', 'Calf') }
            ],
            wrongFeedback: q('Con tưởng tượng hai đầu tăm bông sát vào nhau dần. Chỗ da nào còn thấy hai điểm lâu nhất?', 'Imagine the two tips moving closer and closer. Which skin goes on feeling two points the longest?'),
            explain: q('Ở đây số càng nhỏ thì da càng tinh. Số lớn nghĩa là hai đầu phải cách thật xa thì mới tách ra được.', 'Here a smaller number means sharper skin. A large number means the tips must be far apart before they feel separate.')
          },
          mc('b8tu-p2', 'connect',
            q('Nối với bài Da và điều hoà thân nhiệt. Cắt cả mái tóc, Nam chẳng thấy gì. Em giật đúng một sợi, Nam kêu đau. Vì sao khác nhau thế?', 'Link to the lesson on skin and body temperature. Nam feels nothing during a whole haircut. Then a little sister pulls just one hair and Nam yells. Why the difference?'), [
              [q('Kéo cắt rất nhanh nên đầu dây chưa kịp báo tin', 'Scissors are so quick that the endings have no time to report'), q('Cắt thật chậm thì tóc có đau không? Con thử nhớ lại xem.', 'If you cut very slowly, does the hair hurt? Think back.')],
              [q('Chân tóc ở trong da có đầu dây, phần tóc ở ngoài thì không', 'The root in the skin has nerve endings; the hair outside has none'), q('Giật tóc là kéo cả chân tóc trong da.', 'A pull on the hair tugs at the root inside the skin.'), true],
              [q('Da đầu quen với kéo cắt nên thôi không báo nữa', 'The scalp got used to the scissors and stopped reporting'), q('Nhát kéo đầu tiên đã không đau. Lúc ấy da đầu kịp quen chưa?', 'Even the first snip did not hurt. Had the scalp had time to get used to it?')],
              [q('Một sợi tóc chịu hết lực, còn cả mái thì chia đều ra', 'One hair takes all the force, while a head of hair shares it'), q('Lúc cắt, lưỡi kéo có kéo căng da đầu không?', 'When scissors cut, do they tug at the scalp at all?')]
            ], q('Phần tóc con nhìn thấy là những tế bào đã chết. Đầu dây thần kinh quấn quanh chân tóc, nên gió thổi lay tóc con cũng biết. Móng tay cũng vậy: cắt phần thò ra thì không đau.', 'The hair you see is made of dead cells. Nerve endings wrap round the root, so you notice even wind moving your hair. Nails are alike: trimming the free end does not hurt.'),
            { svg: figHair, alt: q('Bên trái, kéo cắt một chùm tóc. Bên phải, một bàn tay giật một sợi tóc.', 'Left, scissors cut a bunch of hair. Right, a hand pulls one hair.') }),
          mc('b8tu-p3', 'find-error',
            q('Sáng ra Khoa đeo đồng hồ, nửa giờ sau không còn thấy nó trên tay. Khoa nói: “Da cổ tay mình bị tê, mất cảm giác rồi.” Khoa nhầm ở đâu?', 'Khoa puts on a watch in the morning and half an hour later no longer feels it. “My wrist has gone numb and lost its feeling,” Khoa says. What is the mistake?'), [
              [q('Đồng hồ quá nhẹ nên da chưa từng nhận ra nó', 'The watch is too light, so the skin never felt it at all'), q('Lúc mới đeo vào, Khoa có thấy nó không?', 'Did Khoa feel it when it first went on?')],
              [q('Cổ tay không có đầu dây báo chạm, chỉ ngón tay có', 'The wrist has no touch endings; only fingers have them'), q('Muỗi đậu lên cổ tay thì con biết nhờ đâu?', 'When a mosquito lands on your wrist, how do you know?')],
              [q('Tin vẫn báo mạnh như cũ, chỉ là đồng hồ đã ấm lên', 'The news is as strong as before; the watch has just warmed up'), q('Ấm lên thì chỉ tin lạnh bớt đi. Còn tin ép vào da thì sao?', 'Warming up only removes the cold news. What about the pressure on the skin?')],
              [q('Da vẫn tốt, đầu dây chỉ bớt báo vì đồng hồ nằm yên', 'The skin is fine; endings report less as the watch keeps still'), q('Khoa xoay nhẹ đồng hồ là thấy lại ngay.', 'Turn the watch a little and Khoa will feel it at once.'), true]
            ], q('Da tê thì chạm mới vào cũng khó thấy. Da quen thì khác: có gì thay đổi là báo liền. Nhờ bớt báo chuyện cũ, con dễ nhận ra chuyện mới, như con kiến vừa bò lên tay.', 'Numb skin hardly notices even a new touch. Skin that is used to something still reports any change. With old news turned down, new news stands out, like an ant that has just climbed on your arm.')),
          mc('b8tu-p4', 'real-world',
            q('Bác Tư bị tê cả hai bàn chân vì đái tháo đường. Sáng nay bác sắp xỏ giày đi chợ. Con khuyên bác làm gì trước?', 'Uncle Tu has numb feet because of diabetes. This morning he is about to put on his shoes and go to the market. What should he do first?'), [
              [q('Dốc ngược giày rồi lấy tay sờ khắp bên trong', 'Tip the shoes out, then feel all round inside by hand'), q('Tay còn cảm giác thì tìm giúp chân viên sỏi, cái đinh.', 'A hand that still feels can find a stone or a nail for the foot.'), true],
              [q('Xỏ vào đi vài bước, thấy cộm thì mới cởi ra xem', 'Put them on, walk a little, and check if something feels wrong'), q('Ai sẽ báo cho bác là giày bị cộm?', 'Who would tell him that something is wrong in there?')],
              [q('Ngâm chân nước thật nóng một lúc cho hết tê', 'Soak the feet in very hot water to wake them up'), q('Nước nóng quá thì chân bác có kịp báo không?', 'If the water is too hot, will his feet warn him in time?')],
              [q('Đi chân đất ra chợ cho bàn chân quen dần', 'Walk barefoot to the market so the feet get used to it'), q('Trên đường có mảnh chai thì sao? Tê vì bệnh có hết nhờ quen không?', 'What about broken glass on the road? Does getting used to it cure numbness from illness?')]
            ], q('Tối về, bác xem kĩ cả hai bàn chân, cả kẽ ngón. Khó nhìn gan bàn chân thì dùng gương hoặc nhờ người nhà. Vết thương vài ngày chưa lành thì đi khám ngay.', 'In the evening he should look over both feet, between the toes too. If the soles are hard to see, he can use a mirror or ask his family. A wound that is not healing after a few days needs a doctor at once.')),
          mc('b8tu-p5', 'what-if',
            q('Để đo cho nhanh, Bảo bỏ hết những lượt chạm một điểm. Lượt nào Bảo cũng chạm hai điểm, và Hà biết điều đó. Khi ấy kết quả sẽ ra sao?', 'To save time, Bao drops every one-point round. Each round now uses two points, and Ha knows it. What happens to the results?'), [
              [q('Da của Hà sẽ tinh hơn vì được chạm nhiều hơn', 'Ha’s skin will get sharper from being touched more'), q('Vài phút chạm có đổi được số đầu dây trong da không?', 'Can a few minutes of touching change the number of endings in the skin?')],
              [q('Kết quả vẫn đáng tin, lại đỡ mất nhiều thời gian', 'The results are just as reliable and take less time'), q('Con đóng vai Hà, da không thấy gì cả. Con sẽ đáp thế nào?', 'Play Ha’s part and feel nothing at all. What would you answer?')],
              [q('Hà cứ đáp “hai” là trúng, dù da chẳng tách được', 'Ha can say “two” and be right without feeling two'), q('Lượt nào cũng trúng mà chẳng biết gì về da của Hà.', 'Every answer is right, yet it says nothing about Ha’s skin.'), true],
              [q('Hà sẽ đáp sai nhiều hơn vì không có gì để so', 'Ha will make more mistakes with nothing to compare'), q('Đã biết trước lượt nào cũng hai điểm thì sai bằng cách nào?', 'Knowing that every round has two points, how could Ha go wrong?')]
            ], q('Những lượt một điểm giống như câu gài. Hà đáp “hai” ở lượt ấy là Bảo biết Hà đang đoán, không phải đang thấy.', 'One-point rounds work like trick questions. If Ha says “two” in one of them, Bao knows that Ha is guessing, not feeling.')),
          {
            id: 'b8tu-p6', type: 'numeric', kind: 'compute',
            prompt: q('Lớp con thử trên trán cô Hạnh, xen lẫn lượt một điểm và hai điểm (số giả sử). Cả lớp hẹn: đúng ít nhất 8 trong 10 lượt mới tính là nhận ra. Khoảng cách nhỏ nhất cô nhận ra là bao nhiêu?', 'Your class tests Ms Hanh’s forehead, mixing one-point and two-point rounds (made-up numbers). You agree that at least 8 right in 10 rounds counts as noticing. What is the smallest gap she notices?'),
            figure: { svg: figHits, alt: q('Năm cột, khoảng cách tăng đều 5 mm một, từ 5 mm tới 25 mm. Số lượt đúng trong 10 lượt lần lượt là 5, 6, 9, 10, 10.', 'Five columns; the gap grows by 5 mm each time, from 5 mm to 25 mm. Right answers in 10 rounds are 5, 6, 9, 10, 10 in turn.') },
            answer: 15, tolerance: 0, unit: { vi: 'mm', en: 'mm' },
            commonErrors: [
              { value: 5, feedback: q('Đó là khoảng nhỏ nhất đã thử. Ở khoảng ấy cô đúng mấy lượt?', 'That is the smallest gap tested. How many rounds were right there?') },
              { value: 10, feedback: q('Hơn một nửa rồi, nhưng đã đạt mức cả lớp hẹn chưa?', 'More than half, but does it reach the level you agreed on?') },
              { value: 20, feedback: q('Ở đó cô đúng hết. Cả lớp có đòi phải đúng hết không?', 'She was always right there. Did the class ask for a perfect score?') },
              { value: 9, feedback: q('Đó là số lượt đúng. Đề hỏi khoảng cách, con đếm từ cột đầu tiên.', 'That is a number of right answers. The question asks for a gap, so count on from the first column.') }
            ],
            wrongFeedback: q('Con xem từng cột từ trái sang phải. Cột nào vượt qua mức cả lớp đã hẹn trước tiên?', 'Go through the columns from left to right. Which one is the first to pass the level you agreed on?'),
            explain: q('Ở khoảng 5 mm, cô đúng 5 trên 10 lượt. Chỉ có hai câu trả lời nên đoán bừa cũng được chừng ấy. Vì vậy phải hẹn mức cao hơn hẳn một nửa, và hẹn trước khi thử.', 'At 5 mm she got 5 of 10 rounds right. With only two possible answers, blind guessing does as well as that. So set a level well above half, and set it before you start.')
          }
        ]
      },
      apply: {
        intro: q('Ba việc thật đang chờ con quyết định.', 'Three real tasks are waiting for your decision.'),
        questions: [
          mc('b8tu-a1', 'real-world',
            q('Trời rét, con rút áo trên dây. Sờ thấy lạnh, con không biết áo còn ẩm hay chỉ lạnh thôi. Da không có đầu dây nào chuyên báo “ướt”. Cách nào giúp con biết chắc hơn?', 'On a cold day you take a shirt off the line. It feels cold, but is it damp or only cold? Skin has no special endings for “wet”. Which way helps you find out?'), [
              [q('Áp áo lên má, vì má tinh hơn bàn tay', 'Hold it to your cheek, as cheeks are sharper than hands'), q('Má cũng báo “lạnh”. Tin ấy có giúp tách hai trường hợp không?', 'The cheek says “cold” too. Does that news separate the two cases?')],
              [q('Ủ ấm một góc áo rồi sờ lại góc ấy', 'Warm up one corner, then feel that corner again'), q('Hết lạnh rồi mà vẫn dinh dính, rin rít thì là ẩm.', 'If the cold has gone but it still clings, it is damp.'), true],
              [q('Nắm chặt áo, ngồi yên thật lâu cho tay quen', 'Grip it and sit still for a long time to get used to it'), q('Càng yên thì đầu dây báo nhiều lên hay ít đi?', 'When nothing moves, do endings report more or less?')],
              [q('Chạm nhanh một cái thôi, vì tin đầu tiên luôn đúng', 'Touch it once, quickly, as the first news is always right'), q('Tin đầu tiên con nhận được là gì? Nó có đủ để biết ẩm không?', 'What was your first news? Is it enough to tell damp?')]
            ], q('Não đoán “ướt” từ tin lạnh ghép với cảm giác cọ xát. Trời rét thì cái gì cũng lạnh nên não dễ nhầm. Con vò nhẹ hai lớp vải vào nhau cũng thêm được một manh mối.', 'The brain works out “wet” from cold news plus the feel of rubbing. On a cold day everything is cold, so it is easily fooled. Gently rubbing two layers of the cloth together gives one more clue.')),
          mc('b8tu-a2', 'real-world',
            q('Bác Lâm khiếm thị nhờ con dẫn vào thư viện. Bác đang vịn khuỷu tay con thì hai bác cháu tới chân cầu thang. Con làm gì?', 'Mr Lam, who is blind, asks you to guide him into the library. He is holding your elbow when you reach the foot of the stairs. What do you do?'), [
              [q('Nói to “Cẩn thận bác ơi!” rồi bước tiếp cho đều', 'Call out “Careful!” and keep walking at the same pace'), q('Nghe câu ấy, bác Lâm biết phải làm gì chưa: dừng, bước lên hay né sang bên?', 'From that word, would Mr Lam know whether to stop, step up or move aside?')],
              [q('Vòng ra sau, đỡ lưng bác và đẩy nhẹ lên từng bậc', 'Go behind him, support his back and push him gently up'), q('Bác đang biết đường nhờ khuỷu tay con. Con ra sau thì bác dựa vào đâu?', 'Your elbow is showing him the way. What does he follow if you go behind?')],
              [q('Im lặng bước lên, vì bác vịn tay là tự biết hết rồi', 'Walk up in silence, as he can tell everything from your arm'), q('Bác thấy tay con nhấc lên thì chân bác có thể đã vấp rồi.', 'By the time he feels your arm rise, his foot may have hit the step.')],
              [q('Dừng lại, báo có bậc đi lên, đợi bác sẵn sàng rồi đi', 'Stop, say that steps go up, and go on when he is ready'), q('Bác biết sắp có gì và tự quyết lúc nào bước.', 'He knows what is coming and decides when to step.'), true]
            ], q('Con đi trước bác một bậc. Có tay vịn thì con đổi bên cho bác nắm. Hết cầu thang con dừng và nói cho bác biết. Lúc nguy hiểm, con nói “Dừng lại!”, rõ hơn “Cẩn thận!”.', 'Stay one step ahead. If there is a handrail, change sides so that he can hold it. At the end of the stairs, stop and tell him. In danger say “Stop!”, which is clearer than “Careful!”.')),
          {
            id: 'b8tu-a3', type: 'open', kind: 'explain',
            prompt: q('Tuần sau Khang, một bạn khiếm thị, vào lớp con. Tùng định nắm tay kéo Khang đi khắp trường. Mai bảo: “Da ngón tay Khang chắc khác người.” Con nói gì với hai bạn, và chuẩn bị gì cho lớp?', 'Next week Khang, who is blind, joins your class. Tung plans to pull Khang round the school by the hand. “Khang’s fingers must have different skin,” says Mai. What do you tell them, and what do you prepare?'),
            points: [
              q('Với Tùng: hỏi Khang có cần giúp không, cần thì giúp kiểu gì. Không tự nắm tay kéo đi.', 'To Tung: ask Khang whether help is wanted, and what kind. Do not grab and pull.'),
              q('Với Mai: giải thích vì sao ngón tay Khang đọc giỏi, không gọi đó là phép lạ.', 'To Mai: explain why Khang’s fingers read so well, without calling it magic.'),
              q('Nêu ít nhất một việc cụ thể làm cho lớp dễ đi, dễ tìm hơn với người không nhìn thấy.', 'Name at least one real thing that makes the classroom easier for someone who cannot see.')
            ],
            model: q('Tùng ơi, mình hỏi Khang trước đã. Khang muốn thì mình đưa khuỷu tay cho Khang vịn. Mai à, da Khang cũng như da mình thôi. Khang đọc chữ nổi nhiều nên não quen đọc tin từ ngón tay. Lớp mình đẩy ghế vào gầm bàn, cửa mở hẳn hoặc đóng hẳn, dời đồ thì báo Khang.', 'Tung, let’s ask Khang first. If Khang wants, we offer an elbow to hold. Mai, Khang’s skin is just like ours. Khang reads a lot of braille, so the brain is good at reading news from those fingers. Let’s push the chairs in, keep doors fully open or fully shut, and tell Khang when we move the desks.'),
            explain: q('Mỗi người khiếm thị quen một cách khác nhau, có người còn nhìn được một chút. Vì vậy hỏi thẳng Khang vẫn là cách tốt nhất.', 'Every blind person has their own habits, and some can still see a little. So asking Khang directly is still the best way.')
          }
        ],
        mission: q('Dán hai que tăm bông lên miếng bìa, hai đầu cách nhau 1 cm. Người nhà nhắm mắt, con chạm nhẹ vào đầu ngón tay rồi cẳng tay. Tung đồng xu để chọn một hay hai điểm. Mỗi chỗ 10 lượt, ghi số lượt đúng. Không chạm gần mắt.', 'Tape two cotton buds to a card with the tips 1 cm apart. A family member closes their eyes while you lightly touch a fingertip, then the forearm. Toss a coin to choose one point or two. Do 10 rounds at each place and write down the right answers. Keep away from the eyes.')
      },
      review: {
        cards: [
          { id: 'b8tu-r1', front: q('Da nhận ra những loại tin nào?', 'What kinds of news can skin pick up?'), back: q('Chạm nhẹ, ép và rung, ấm, lạnh, đau. Mỗi loại tin có đầu dây thần kinh riêng.', 'Light touch, pressure and vibration, warm, cold, pain. Each has its own nerve endings.') },
          { id: 'b8tu-r2', front: q('Vì sao đầu ngón tay tinh hơn lưng?', 'Why is a fingertip sharper than the back?'), back: q('Đầu dây chạm ở đó nằm sát nhau, mỗi đầu dây lo một ô nhỏ. Não cũng dành phần lớn cho ngón tay.', 'Its touch endings sit close together, each with a small patch. The brain also gives the fingers a large share.') },
          { id: 'b8tu-r3', front: q('Vì sao phải lướt ngón tay khi đọc chữ nổi?', 'Why must the finger glide when reading braille?'), back: q('Nhiều đầu dây chỉ báo mạnh khi có thay đổi. Ngón tay lướt thì tin mới tới liên tục.', 'Many endings report strongly only when something changes. A gliding finger brings fresh news all the time.') },
          { id: 'b8tu-r4', front: q('Bàn chân bị tê thì cần làm gì mỗi ngày?', 'What do numb feet need every day?'), back: q('Lấy mắt xem kĩ cả hai bàn chân. Trước khi đi giày thì xem và sờ bên trong giày. Không đi chân đất.', 'Look both feet over carefully. Check inside the shoes by eye and hand before putting them on. Never go barefoot.') },
          { id: 'b8tu-r5', front: q('Phép thử hai điểm thế nào là công bằng?', 'What makes a two-point test fair?'), back: q('Nhắm mắt, hai đầu tù chạm nhẹ cùng lúc. Bốc thăm một hay hai điểm. Thử nhiều lượt, hẹn trước mức đạt.', 'Eyes closed, two blunt tips touching lightly at the same time. Draw lots for one point or two. Many rounds, with the pass level set beforehand.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
