/* Lesson: b8-snakebite — Bị rắn cắn, làm gì trong những phút đầu: nọc đi theo bạch huyết và máu, vì sao phải nằm yên, việc nên làm và nên tránh, phòng rắn quanh nhà.
 * Bài MỞ RỘNG của KHTN 8, Chương VII (hệ tuần hoàn, môi trường trong); sách không có bài riêng về rắn cắn. */
/* Nguồn đã mở và đọc ngày 2026-12-26:
 * - WHO, văn phòng Đông Nam Á, Guidelines for the management of snakebites, 2nd edition (2016), bản PDF từ https://medbox.org/index.php/dl/5e148832db60a2044c2d1c04 (ISBN 978-92-9022-530-0):
 *   cơ co, kể cả thay đồ hay đi lại, ép tĩnh mạch và mạch bạch huyết làm nọc lan nhanh; trấn an làm tim đập chậm lại và nọc bớt lan; cho nằm yên cả người, nẹp chỗ bị cắn; đừng đụng tới vết cắn (rạch, chà, xoa, đắp lá, hoá chất);
 *   không garô động mạch; dây chặt đã lỡ buộc thì chỉ tháo khi đã ở bệnh viện; đá rắn, chườm đá, hút nọc vô ích hay có hại; không đuổi, không giết rắn, đầu rắn đứt vẫn cắn được; "dry bite" 5–80%, trung bình khoảng 50%;
 *   rắn cạp nia cắn có thể gần như không đau, không sưng, người đang ngủ có khi không thức; bác sĩ có thể đoán loài qua lời kể và dấu hiệu;
 *   phòng tránh (mục 2.1): đèn, giày hay ủng, màn giắt kín và giường cao, dọn đống rác, gạch, bụi rậm, cất đồ ăn trong thùng chuột không vào được, không nuôi gà trong nhà, rắn tránh người, đừng dồn hay tấn công rắn.
 * - WHO, Snakebite envenoming: Treatment (đọc 2026-12-26; trang không ghi ngày), https://www.who.int/teams/control-of-neglected-tropical-diseases/snakebite-envenoming/treatment : rời chỗ có rắn, tháo đồ chật, nẹp, dùng cáng, nằm nghiêng bên trái khi nôn, tránh rạch, hút, "black stone".
 * - WHO, Snakebite envenoming (2026-09-17), https://www.who.int/news-room/fact-sheets/detail/snakebite-envenoming : liệt cơ thở, rối loạn chảy máu, hỏng mô; trẻ em có thể nặng và nhanh hơn người lớn.
 * - Bộ Y tế, Quyết định 5152/QĐ-BYT ngày 12/12/2014, rắn lục xanh đuôi đỏ cắn, https://kcb.vn (tệp PDF): trấn an, tháo trang sức, không để tự đi, nẹp, không chích rạch, chuyển viện ngay, huyết thanh kháng nọc càng sớm càng tốt; phát quang bụi rậm, giày cao cổ.
 * - Bệnh viện Bạch Mai, Trung tâm Chống độc (TS Nguyễn Kim Sơn, ThS Nguyễn Trung Nguyên, 2015-11-18), https://chanthuongvacotsong.bachmai.gov.vn/nhung-dieu-can-biet-khi-xu-tri-ran-doc-can/ và https://chanthuongvacotsong.bachmai.gov.vn/phong-va-so-cuu-ran-can/ (2009-09-18, chỉ đọc bản trích của công cụ tìm kiếm):
 *   không tự đi lại, không đợi ở nhà chờ dấu hiệu, không garô, rạch, hút, chườm đá, "hòn đá chữa rắn cắn". Bạch Mai qua báo Nhân Dân (2026-07-07), https://nhandan.vn/lien-tiep-cap-cuu-benh-nhan-ran-doc-can-bac-si-canh-bao-mat-thoi-gian-vang-vi-tin-meo-dan-gian-post974097.html .
 * - CDC/NIOSH, Venomous Snakes at Work (2026-09-23), https://www.cdc.gov/niosh/outdoor-workers/about/venomous-snakes.html : không chờ có dấu hiệu, không tự lái xe, không chườm đá, không uống rượu, chụp ảnh từ khoảng cách an toàn. NHS, Snake bites (2026-07-17), https://www.nhs.uk/conditions/snake-bites/ .
 * - NaTHNaC, Snake bites and avoidance (2024-12-03), https://travelhealthpro.org.uk/factsheet/71/snake-bites-and-avoidance : nọc hại thần kinh (sụp mí, liệt cơ thở), nọc hại máu, sưng; giũ giày trước khi đi; không thò tay vào hang, khe.
 * - Mạch bạch huyết mù một đầu, không có tim bơm riêng, van một chiều, cơ co và nhịp động mạch đẩy bạch huyết, nọc rắn hổ ở Úc vào chủ yếu theo mạch bạch huyết: K. Brandis, Lymph, Medicine LibreTexts (2020-08-14), https://med.libretexts.org/Bookshelves/Anatomy_and_Physiology/Fluid_Physiology_(Brandis)/03%3A_Water_Balance/3.04%3A_Lymph .
 *   Tiếng Việt, cùng ý, "1 phần rất nhỏ có thể vào đường tĩnh mạch": Vinmec (2024-07-08, bản trích), https://www.vinmec.com/vie/bai-viet/cac-buoc-so-cuu-khi-bi-ran-can-dieu-nen-va-khong-nen-vi . Nhiều loài có nọc trộn, chia nhóm chỉ là gần đúng: MSD Manual tiếng Việt, Rắn cắn (2025-01).
 * Chỗ các nguồn khác nhau: băng ép (WHO: miếng ép hay băng ép khi có đồ và tay nghề; Bạch Mai: chỉ với một số rắn hổ, không với rắn lục; NaTHNaC: tránh), tư thế chi (Bạch Mai: ngang hoặc thấp hơn tim; CDC: tư thế thoải mái; WHO không nêu),
 *   rửa vết cắn (Bộ Y tế, CDC: rửa; WHO: không rửa mạnh). QĐ 5152 còn nhắc nặn, hút máu ngay sau khi bị cắn và garô tĩnh mạch; WHO, CDC và Bạch Mai không khuyên. Bài không dạy các việc ấy cho trẻ.
 * Tên, chuyện và số đo trong bài là giả sử. Hình vẽ để hiểu, không theo tỉ lệ thật. Bài không thay bác sĩ. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-snakebite/venom-lab'].model.draw;
  var path = D.path, shape = D.shape, dot = D.dot, box = D.box, oval = D.oval, put = D.put, venom = D.venom, person = D.person, standing = D.standing, lying = D.lying;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', OCHRE = '#854d0e', PURPLE = '#5b21b6', NB = '\u00a0';
  function nb(s) { return s.replace(/(\d) (cm|m|km|phút|tiếng|tuổi|minutes|hours)(?![a-zà-ỹ])/g, '$1' + NB + '$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK }); }
  function cell(x, y) { return box(x - 25, y - 17, 50, 34, '#fde3cc', '#c2410c', 11, 'cell') + dot(x, y, 5, '#fdba74', '#c2410c'); }
  function cells(x0, y0, cols, rows) { var s = '', i, j; for (j = 0; j < rows; j++) for (i = 0; i < cols; i++) s += cell(x0 + 64 * i, y0 + 48 * j); return s; }
  function bricks(x, y) { var s = '', r, i; for (r = 0; r < 3; r++) for (i = 0; i < 3 - r; i++) s += box(x + 34 * i + 17 * r, y - 18 * r, 32, 16, '#f97316', '#9a3412', 2); return s; }
  function tube(x, y, w, h) { return box(x, y - h / 2, w, h, '#dcfce7', '#15803d', 5, 'lymph'); }
  function muscle(x, y, rx, ry) { return oval(x, y, rx, ry, '#f87171', '#991b1b'); }
  function face(x, y, k, droop) {
    return put(x, y, k, dot(0, 0, 44, '#f5d0b0', LINE) + path('M-42,-12 A44,44 0 0 1 42,-12', '#1f2937', 9) +
      [-17, 17].map(function (e) { return oval(e, -4, 10, 8, '#ffffff', LINE) + dot(e, -2, 4, INK, INK) + (droop ? shape('M' + (e - 11) + ',-2 Q' + e + ',-20 ' + (e + 11) + ',-2 Z', '#e8b48f', LINE, 2, 'lid') : ''); }).join('') + path(droop ? 'M-12,22 Q0,18 12,22' : 'M-12,18 Q0,26 12,18', '#7f1d1d', 3));
  }
  function foot(x, y, k, swell) {
    var w = swell ? 15 : 0;
    return put(x, y, k, shape('M' + (-14 - w) + ',-52 Q' + (-18 - w) + ',0 -20,22 Q-22,' + (34 + w / 2) + ' 0,34 H44 Q58,32 48,' + (20 - w / 2) + ' Q' + (24 + w / 2) + ',' + (12 - w) + ' ' + (14 + w) + ',-8 L' + (14 + w) + ',-52 Z', '#f5d0b0'));
  }
  function light(d) { return '<path d="' + d + '" fill="#fef08a" stroke="#fde047" stroke-width="1.5"/>'; }
  function boot(x, y, k) { return put(x, y, k, shape('M-16,-40 H14 V4 Q36,6 38,24 H-16 Z', '#166534', '#052e16')); }
  function tick(x, y, k) { return path('M' + (x - 14 * k) + ',' + y + ' l' + 10 * k + ',' + 12 * k + ' l' + 20 * k + ',' + -26 * k, '#15803d', 7); }

  var SIT = { head: [0, -52], body: [[0, -26], [-4, 6]], arms: [[[2, -24], [18, -6], [34, 4]]], legs: [[[0, 10], [36, 2], [44, 36]], [[-2, 12], [30, 16], [62, 34]]] };
  var figHook = card(bricks(20, 124) + put(150, 104, 1, person(SIT)) + put(272, 128, 0.6, D.snake()) + path('M340,140 V66', '#7c4a12', 6) + box(312, 34, 58, 44, '#ffffff', LINE, 4) + path('M341,42 V70 M327,56 H355', '#dc2626', 8) + path('M14,142 H386', '#a16207', 4) + lab(74, 172, 'đống gạch', 'brick pile') + lab(306, 172, 'trạm y tế', 'health station'), 210);
  var figGap = card(cells(48, 74, 6, 2) + shape('M190,8 Q214,30 201,96 Q192,40 172,16 Z', '#ffffff', LINE) + [[208, 98], [202, 116], [188, 98], [176, 98], [208, 128], [226, 98], [168, 98]].map(function (p) { return venom(p[0] + 0, p[1]); }).join('') + box(14, 156, 372, 20, '#fecaca', RED, 6) + lab(96, 30, 'răng nanh', 'the fang') + lab(200, 206, 'nọc ở khe giữa các tế bào', 'venom between the cells', PURPLE), 242);
  var figEnter = card(cells(26, 40, 3, 1) + cells(26, 140, 3, 1) + shape('M90,80 Q74,80 74,90 Q74,100 90,100 H386 V80 Z', '#dcfce7', '#15803d', 2.5, 'lymph') + [[64, 58], [64, 122], [128, 58], [128, 122]].map(function (p) { return venom(p[0], p[1]); }).join('') + S.arrow(96, 54, 96, 76, BLUE, 4) + S.arrow(96, 126, 96, 104, BLUE, 4) + [[170, 88], [206, 93], [246, 88]].map(function (p) { return venom(p[0], p[1]); }).join('') + S.arrow(272, 90, 336, 90, '#15803d', 4) + lab(290, 40, 'mạch bạch huyết', 'lymph vessel', GREEN) + lab(292, 140, 'nước mô vào', 'fluid flows in', BLUE), 182);
  var figPump = card(muscle(150, 30, 108, 11) + tube(30, 58, 240, 26) + muscle(150, 86, 108, 11) + [[60, 54], [92, 62], [122, 55]].map(function (p) { return venom(p[0], p[1]); }).join('') + lab(334, 62, 'cơ nghỉ', 'at rest') +
    muscle(150, 146, 100, 25) + tube(30, 178, 240, 12) + muscle(150, 210, 100, 25) + [[190, 178], [218, 178], [246, 178]].map(function (p) { return venom(p[0], p[1]); }).join('') + S.arrow(280, 178, 332, 178, RED, 5) + lab(334, 212, 'cơ co', 'squeezing', RED), 246);
  var figValve = card(tube(20, 60, 360, 40) + [100, 200, 300].map(function (x) { return path('M' + (x - 12) + ',42 L' + (x + 8) + ',60 L' + (x - 12) + ',78', '#14532d', 4, ' class="valve"'); }).join('') + [[232, 54], [256, 66], [276, 56], [330, 62]].map(function (p) { return venom(p[0], p[1]); }).join('') + S.arrow(36, 60, 76, 60, '#15803d', 5) + S.arrow(180, 112, 230, 112, '#15803d', 5) + lab(122, 119, 'đi tới', 'forward', GREEN) + lab(312, 119, 'không lùi', 'no way back', RED), 158);
  var figRoute = card(put(118, 130, 1.12, shape('M-22,-70 Q0,-80 22,-70 L38,-10 L28,-6 L20,-34 V96 H4 V22 H-4 V96 H-20 V-34 L-28,-6 L-38,-10 Z', '#fbe3cf', '#b45309') + dot(0, -92, 17, '#fbe3cf', '#b45309')) + path('M131,228 V156 Q131,138 124,124 V84', '#15803d', 6, ' class="lymph"') + dot(131, 154, 8, '#86efac', '#14532d', 'node') + dot(128, 142, 7, '#86efac', '#14532d', 'node') +
    shape('M118,82 Q104,66 112,58 Q120,54 122,62 Q128,52 136,58 Q142,68 118,82 Z', '#ef4444', '#7f1d1d') + [[131, 224], [131, 202], [131, 178], [124, 106]].map(function (p) { return venom(p[0], p[1]); }).join('') +
    path('M146,70 H200 M146,152 H200 M146,226 H200', LINE, 2) + lab(212, 72, 'tĩnh mạch lớn', 'large vein', RED, 'start') + lab(212, 154, 'hạch ở bẹn', 'groin nodes', GREEN, 'start') + lab(212, 226, 'chỗ bị cắn', 'the bite', PURPLE, 'start'), 262);
  var figHarm = card(face(96, 66, 1.05, true) + path('M200,16 V176', '#cbd5e1', 2) + foot(236, 78, 0.95, false) + foot(330, 78, 0.95, true) + lab(98, 148, 'hại thần kinh', 'harms nerves', PURPLE) + lab(302, 148, 'sưng, ra máu', 'swells, bleeds', RED), 186);
  var figAway = card(put(56, 84, 0.72, D.snake()) + S.arrow(118, 84, 172, 84, GREEN, 6) + put(216, 80, 1.05, standing({ shirt: '#f59e0b' })) + put(326, 76, 1.1, D.phone()) + lab(130, 172, 'lùi ra xa', 'move away', GREEN) + same(326, 164, '115', RED), 208);
  var figStill = card(path('M14,130 H386', '#a16207', 4) + put(36, 104, 1.35, lying({ splint: true })) + put(318, 90, 0.9, person({ head: [0, -52], body: [[-4, -26], [6, 6]], arms: [[[-6, -24], [-30, 0], [-52, 10]]], legs: [[[8, 10], [-14, 26], [12, 38]], [[8, 10], [28, 38]]], shirt: '#475569' })) + lab(136, 164, 'nằm yên', 'lie still', GREEN) + lab(306, 164, 'nẹp', 'a splint', OCHRE), 200);
  var figRing = card(D.hand(110, 80) + path('M100,24 H118', '#eab308', 8) + S.arrow(150, 58, 150, 22, GREEN, 5) + box(268, 48, 22, 72, '#64748b', LINE, 4) + dot(279, 84, 26, '#e0f2fe', LINE) + path('M279,84 V68 M279,84 L290,90', INK, 3) + S.arrow(330, 110, 330, 62, GREEN, 5) + lab(110, 152, 'nhẫn', 'ring') + lab(280, 152, 'đồng hồ', 'watch'), 190);
  var figNote = card(dot(84, 72, 40, '#ffffff', LINE) + path('M84,72 V44 M84,72 L104,84', INK, 5) + box(170, 24, 200, 96, '#1e293b', INK, 12) + box(182, 34, 176, 76, '#dcfce7', '#dcfce7', 4) + put(270, 74, 0.62, D.snake()) + lab(84, 146, 'mấy giờ', 'what time') + lab(270, 152, 'rắn trông ra sao', 'what it looked like'), 188);
  var figCarry = card(put(200, 84, 1, D.carry()) + path('M20,146 H380', '#a16207', 4) + lab(200, 180, 'người khác khiêng', 'others do the walking', GREEN), 216);
  var figHosp = card(box(26, 44, 128, 92, '#ffffff', LINE, 4) + shape('M16,46 L90,12 L164,46 Z', '#bfdbfe', LINE) + path('M90,62 V106 M68,84 H112', '#dc2626', 11) + path('M276,14 V136 M252,136 H300 M276,18 H316', LINE, 5) + box(300, 26, 38, 56, '#fef9c3', OCHRE, 7) + path('M319,82 V126 Q319,136 340,134', OCHRE, 3) + lab(90, 170, 'bệnh viện', 'hospital') + lab(286, 170, 'kháng nọc', 'antivenom', OCHRE), 206);
  var figTorch = card(box(2, 2, 396, 166, '#1e3a5f', '#1e3a5f', 14) + light('M150,80 L330,104 L330,146 L150,92 Z') + put(100, 86, 1, standing({ arms: [[[4, -28], [26, -4], [44, 0]]], shirt: '#f59e0b' })) + box(136, 78, 20, 13, '#94a3b8', LINE, 3) + boot(90, 138, 0.5) + boot(112, 138, 0.5) + put(296, 128, 0.55, D.snake()) + lab(110, 198, 'giày hoặc ủng', 'shoes or boots') + lab(306, 198, 'soi đèn', 'a light', OCHRE), 234);
  var figShoe = card('<g transform="translate(120 70) rotate(160)">' + shape('M-46,-30 H0 Q10,-6 44,0 Q58,4 54,20 H-46 Z', '#60a5fa', '#1e3a8a') + path('M-46,20 H54', '#ffffff', 6) + '</g>' + path('M52,34 q-14,12 0,24 M36,30 q-18,16 0,32 M190,34 q14,12 0,24 M206,30 q18,16 0,32', LINE, 4) + dot(318, 74, 36, '#475569', '#1e293b') + dot(318, 74, 20, '#0f172a', '#0f172a') + path('M284,40 L352,108', '#dc2626', 7) + lab(118, 150, 'giũ giày', 'shake it') + lab(318, 150, 'tránh hang', 'avoid holes', RED), 186);
  var figClear = card(bricks(24, 88) + path('M24,106 Q30,78 38,106 Q44,70 54,106 Q62,76 70,106 Q80,72 88,106 Q98,78 106,106 Q114,74 124,106', '#15803d', 5) + S.arrow(150, 74, 196, 74, LINE, 5) + shape('M230,62 L292,22 L354,62 V108 H230 Z', '#fde68a', OCHRE) + box(280, 74, 26, 34, '#92400e', '#451a03') + path('M210,110 H386', '#a16207', 4) + tick(364, 80, 0.8) + lab(76, 142, 'chỗ nấp', 'hiding place', RED) + lab(296, 142, 'sân gọn', 'tidy yard', GREEN), 178);
  var figNet = card(box(70, 104, 260, 16, '#d6a35c', '#7c4a12', 3) + path('M84,120 V150 M316,120 V150', '#7c4a12', 9) + put(96, 84, 1.3, lying({ shirt: '#a78bfa' })) + '<path d="M84,110 L112,18 H288 L316,110 Z" fill="none" stroke="#0891b2" stroke-width="3"/>' + path('M112,18 L132,110 M156,18 L166,110 M200,18 V110 M244,18 L234,110 M288,18 L268,110 M102,50 H298 M92,82 H308', '#67e8f9', 1.5) + lab(200, 182, 'giường, màn giắt kín', 'a bed, net tucked in'), 218);
  var figRat = card(put(104, 76, 1.1, D.snake()) + S.arrow(188, 76, 232, 76, LINE, 5) + put(300, 78, 1, shape('M-36,14 Q-36,-18 0,-18 Q24,-18 40,8 Q36,16 -36,14 Z', '#a8a29e', '#44403c') + dot(10, -18, 9, '#d6d3d1', '#44403c') + dot(26, -2, 2.5, INK, INK) + path('M-36,10 Q-60,16 -56,-4', '#78716c', 4)) + path('M20,102 H380', '#a16207', 4) + lab(200, 138, 'rắn ăn chuột', 'snakes eat rats', GREEN), 174);
  var figSum = card(lab(200, 32, 'mỗi lần cơ co, nọc đi thêm', 'each squeeze moves venom on', RED) + muscle(200, 82, 130, 16) + tube(30, 112, 340, 22) + muscle(200, 142, 130, 16) + [[50, 110], [86, 115], [124, 109], [164, 114]].map(function (p) { return venom(p[0], p[1]); }).join('') + S.arrow(300, 112, 356, 112, '#15803d', 5) + path('M20,180 H380', '#94a3b8', 2) +
    put(70, 222, 1.05, lying({ splint: true })) + put(286, 236, 0.75, D.phone()) + lab(140, 284, 'nằm yên', 'lie still', GREEN) + same(286, 298, '115', RED) + path('M20,328 H380', '#94a3b8', 2) + put(200, 410, 0.92, D.carry()) + lab(200, 492, 'khiêng tới bệnh viện', 'carry to hospital', BLUE), 528);

  /* p2: two tracer runs on one ruler, 3.7 px = 1 cm, 0 at x = 32. */
  var RUN = [[10, 30], [10, 90]];
  function X(c) { return +(32 + 3.7 * c).toFixed(1); }
  var figRuler = card(RUN.map(function (r, i) { var y = 74 + 86 * i; return '<rect class="run" x="' + X(r[0]) + '" y="' + (y - 11) + '" width="' + +(X(r[1]) - X(r[0])).toFixed(1) + '" height="22" fill="' + (i ? '#fdba74' : '#93c5fd') + '" stroke="' + LINE + '" stroke-width="2.5"/>'; }).join('') + lab(36, 26, 'nằm yên', 'lying still', BLUE, 'start') + lab(156, 112, 'đi bộ', 'walking', OCHRE, 'start') +
    path('M32,200 H376', INK, 3) + [0, 10, 20, 30, 40, 50, 60, 70, 80, 90].map(function (n) { return path('M' + X(n) + ',192 V208', INK, 2.5, ' class="tick"') + same(X(n), 234, String(n)); }).join('') + [10, 30, 90].map(function (n) { return path('M' + X(n) + ',' + (n === 90 ? 174 : 88) + ' V190', '#94a3b8', 1.5, ' stroke-dasharray="4 4"'); }).join('') + lab(200, 264, 'cm tính từ mắt cá chân', 'cm from the ankle'), 300);

  var altPump = q('Trên: cơ nghỉ, ống bạch huyết rộng, chấm tím đứng ở đầu ống. Dưới: cơ phồng lên ép ống hẹp lại, chấm tím bị đẩy đi.', 'Top: resting muscle, wide lymph tube, purple dots near the start. Bottom: bulging muscle squeezes the tube and pushes the dots along.');
  var altHarm = q('Trái: khuôn mặt có hai mí mắt sụp xuống. Phải: bàn chân thường và bàn chân sưng to.', 'Left: a face with drooping eyelids. Right: a normal foot and a swollen one.');
  var altStill = q('Một người nằm yên, chân được nẹp. Một người lớn quỳ bên cạnh.', 'A person lying still with a splinted leg. An adult kneels beside them.');
  var altCarry = q('Hai người khiêng cáng, người bị cắn nằm trên cáng, chân đã nẹp.', 'Two people carry a stretcher; the bitten person lies on it with a splinted leg.');
  var altTorch = q('Buổi tối, một bạn đi ủng, chiếu đèn xuống đường và thấy con rắn từ xa.', 'At night a child in boots shines a light on the path and sees a snake from afar.');

  function mc(id, kind, prompt, options, explain) {   // options: [text, feedback, true for the right one]
    return { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
  }

  KL.registerLesson({
    id: 'b8-snakebite',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng của phần hệ tuần hoàn. Nọc rắn đi trong người bằng đường nào? Vài phút đầu, việc nào giúp và việc nào hại?', 'An extension of the circulatory system. Which way does snake venom travel in the body? In the first minutes, what helps and what harms?'),
    terms: [q('nọc rắn', 'snake venom'), q('nước mô', 'tissue fluid'), q('mạch bạch huyết', 'lymph vessel'), q('hạch bạch huyết', 'lymph node'), q('nẹp', 'splint'), q('huyết thanh kháng nọc', 'antivenom')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Báo Sức khỏe & Đời sống', verified: '2026-12-26', title: q('Nhận biết và sơ cứu khi bị rắn độc cắn', 'First aid for a venomous snakebite (Vietnamese)'), url: 'https://www.youtube.com/watch?v=_4_Vddh68xA' },
      { kind: 'video', lang: 'vi', source: 'Bệnh viện Hữu Nghị Việt Tiệp', verified: '2026-12-26', title: q('Sơ cứu người bệnh bị rắn độc cắn', 'Helping a person bitten by a venomous snake (Vietnamese)'), url: 'https://www.youtube.com/watch?v=rpSmVfA4rvg' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Chất độc và nọc độc khác nhau thế nào (tiếng Anh)', 'Poison vs. venom: what is the difference?'), url: 'https://www.youtube.com/watch?v=KnJ4_xRfxpA' }
    ],
    steps: {
      hook: {
        scenario: q('Bác Tư dọn đống gạch sau vườn thì bị rắn cắn vào bàn chân. Con rắn bò đi mất. Bác thấy vẫn khoẻ. Giả sử trạm y tế cách nhà 500 m.', 'Tu is clearing a pile of bricks in the garden when a snake bites one foot. The snake slides away. Tu still feels fine. Suppose the health station is 500 m from the house.'),
        prompt: q('Con khuyên bác Tư làm gì lúc này?', 'What do you tell Tu to do now?'),
        figure: { svg: figHook, alt: q('Một người ngồi cạnh đống gạch, con rắn đang bò đi. Xa xa là biển trạm y tế.', 'A person sits beside a pile of bricks while a snake slides away. A health station sign stands further off.') },
        options: [
          { text: q('Chạy thật nhanh tới trạm, càng sớm càng tốt', 'Run to the station as fast as possible') },
          { text: q('Ngồi yên đó, chờ người tới đưa đi', 'Sit still there and wait to be taken') },
          { text: q('Vào nhà nghỉ, chân có sưng thì mới đi', 'Rest indoors and go only if the foot swells') }
        ],
        answer: 1,
        reveal: q('Ngồi yên và để người khác đưa đi. Nghe hơi lạ, vì chạy thì tới sớm hơn mấy phút. Nhưng đôi chân đang chạy lại giúp nọc đi nhanh hơn. Trong chân có thứ gì chở nọc, và vì sao nó cần cơ bắp?', 'Sit still and let others take you. It sounds odd, since running would save a few minutes. But running legs help the venom move faster. What carries the venom inside the leg, and why does it need muscles?')
      },
      explore: {
        intro: q('Các chuyện và quãng đường dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The stories and distances below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-snakebite/venom-lab',
        tasks: [
          { id: 'b8sb-t1', auto: true, text: q('Mở Nọc đi được bao xa? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How far does it get? Get 4 cases right on the first guess.') },
          { id: 'b8sb-t2', auto: true, text: q('Mở Việc này của ai? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Whose job is it? Get 4 cases right on the first guess.') },
          { id: 'b8sb-t3', auto: false, text: q('Đặt tay lên bắp chân rồi nhón gót. Con thấy bắp chân cứng lên hay mềm đi? Thử xong thì đánh dấu.', 'Put a hand on your calf and rise onto your toes. Does the calf get harder or softer? Tick when you have tried it.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nọc đi bằng đường nào', 'The way venom travels'),
            items: [
              { svg: figGap, alt: q('Răng nanh cắm qua da, các chấm nọc nằm ở khe giữa các tế bào. Mạch máu nằm bên dưới.', 'A fang goes through the skin; venom dots sit in the gaps between cells. A blood vessel lies below.'), text: q('Răng nanh đưa nọc vào dưới da. Nhiều nọc còn nằm ở khe giữa các tế bào, chưa vào máu ngay.', 'The fang puts venom under the skin. Much of it sits in the gaps between cells and does not enter the blood at once.') },
              { svg: figEnter, alt: q('Một ống xanh kín một đầu nằm giữa các tế bào. Nước mô và nọc chảy vào ống.', 'A green tube, closed at one end, lies among cells. Tissue fluid and venom flow into it.'), text: q('Ở khe ấy có nước mô. Nước mô cuốn nọc vào những ống nhỏ gọi là mạch bạch huyết.', 'The gaps hold tissue fluid. It carries venom into small tubes called lymph vessels.') },
              { svg: figPump, alt: altPump, text: q('Mạch bạch huyết không có tim bơm riêng. Mỗi lần cơ co, cơ ép vào mạch và đẩy bạch huyết đi.', 'Lymph vessels have no heart of their own. Each time a muscle tightens, it squeezes the vessel and pushes the lymph along.') },
              { svg: figValve, alt: q('Ống bạch huyết có ba van hình mũi tên, chỉ cho các chấm đi một chiều.', 'A lymph tube with three arrow-shaped valves that let dots pass one way only.'), text: q('Van một chiều không cho bạch huyết chảy lùi. Cơ co càng nhiều, nọc càng đi nhanh.', 'One-way valves stop lymph from flowing back. The more the muscles work, the faster the venom travels.') },
              { svg: figRoute, alt: q('Đường màu xanh đi từ bàn chân, qua hạch ở bẹn, lên tĩnh mạch gần tim.', 'A green line runs from the foot, through nodes in the groin, up to a vein near the heart.'), text: q('Bạch huyết đi qua các hạch rồi đổ vào tĩnh mạch lớn gần tim. Lúc đó nọc đã vào máu.', 'Lymph passes through nodes, then drains into a large vein near the heart. Now the venom is in the blood.') },
              { svg: figHarm, alt: altHarm, text: q('Máu đưa nọc đi khắp người. Có loại hại thần kinh, làm sụp mí, khó thở. Có loại gây sưng, chảy máu.', 'Blood takes venom all over the body. Some kinds harm nerves: eyelids droop, breathing is hard. Others cause swelling and bleeding.') }
            ]
          },
          { type: 'check', question: mc('b8sb-c1', 'explain',
            q('Cô Hạnh bị rắn cắn, chân đã nẹp chắc. Nhưng cô sợ quá, thở gấp, tim đập thình thịch. Vì sao vẫn cần có người ngồi cạnh trấn an cô?', 'A snake has bitten Hanh, and the leg is firmly splinted. But Hanh is terrified, breathing fast, heart pounding. Why does someone still need to sit there and calm Hanh?'), [
              [q('Vì hết sợ thì nọc trong chân tự mất độc', 'Because venom loses its poison once fear is gone'), q('Nọc là chất. Tâm trạng của cô có làm chất ấy biến đi không?', 'Venom is a substance. Can a mood make it vanish?')],
              [q('Vì hết sợ thì cô tự bước ra xe được', 'Because a calm person can walk to the car'), q('Lúc cô bước đi, bắp chân sẽ làm gì với mạch bạch huyết?', 'When Hanh walks, what does the calf do to the lymph vessels?')],
              [q('Vì tim đập chậm lại thì nọc lan chậm hơn', 'Because a slower heart spreads venom more slowly'), q('Con đã nghĩ tới cả chặng nọc đi trong máu.', 'You thought of the part of the trip that is made in the blood.'), true],
              [q('Vì hết sợ thì cô khỏi cần tới bệnh viện', 'Because a calm person no longer needs a hospital'), q('Lời trấn an có lấy được nọc ra khỏi người không?', 'Do kind words take venom out of the body?')]
            ], q('Nẹp chân làm chậm chặng bạch huyết. Bình tĩnh làm tim đập chậm lại, nên phần nọc đã vào máu cũng lan chậm hơn. Con có thể nói với cô rằng xe đang tới và bác sĩ có cách chữa.', 'The splint slows the lymph part of the trip. Being calm slows the heart, so venom already in the blood spreads more slowly too. You can tell Hanh that help is coming and doctors can treat this.')) },
          { type: 'callout', kind: 'tip', text: q('Nhiều loài rắn có nọc trộn cả hai kiểu. Vết cắn trông nhẹ lúc đầu vẫn có thể nặng về sau, nên vết nào cũng cần tới bệnh viện.', 'Many snakes have a mix of both kinds. A bite that looks mild at first can still get serious, so every bite needs a hospital.') },
          {
            type: 'chain',
            title: q('Những phút đầu', 'The first minutes'),
            items: [
              { svg: figAway, alt: q('Một bạn lùi xa con rắn. Bên cạnh là điện thoại và số 115.', 'A child moves away from a snake. Beside them a phone and the number 115.'), text: q('Rời xa con rắn. Gọi người lớn, gọi 115, nói rõ đang ở đâu.', 'Get away from the snake. Call an adult, call 115 and say clearly where you are.') },
              { svg: figStill, alt: altStill, text: q('Người bị cắn nằm hoặc ngồi yên, thở chậm. Người lớn nẹp chỗ bị cắn để nó không cử động.', 'The bitten person lies or sits still and breathes slowly. An adult splints the bitten part so that it cannot move.') },
              { svg: figRing, alt: q('Bàn tay đang tháo nhẫn, bên cạnh là chiếc đồng hồ đã tháo.', 'A ring coming off a hand, with a watch taken off beside it.'), text: q('Tháo nhẫn, vòng, đồng hồ, nới giày và đồ chật. Chỗ bị cắn có thể sưng to lên.', 'Take off rings, bracelets and watches; loosen shoes and tight clothes. The bitten part may swell.') },
              { svg: figNote, alt: q('Đồng hồ chỉ giờ và màn hình điện thoại có hình con rắn chụp từ xa.', 'A clock and a phone screen with a snake photographed from far away.'), text: q('Nhớ giờ bị cắn, màu và hình dáng con rắn. Chỉ chụp ảnh khi đang đứng xa và an toàn.', 'Remember the time of the bite and the snake’s colour and shape. Take a photo only from a safe distance.') },
              { svg: figCarry, alt: altCarry, text: q('Đi viện bằng cáng, bằng xe do người khác lái. Người bị cắn không tự đi, không tự lái.', 'Go to hospital on a stretcher or in a vehicle someone else drives. The bitten person does not walk or drive.') },
              { svg: figHosp, alt: q('Bệnh viện và chai huyết thanh kháng nọc treo trên giá.', 'A hospital, and a bottle of antivenom on a stand.'), text: q('Bác sĩ theo dõi, khi cần thì truyền huyết thanh kháng nọc. Thuốc này truyền sớm thì tốt hơn.', 'Doctors watch the patient and give antivenom when it is needed. It works better when given early.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Khó thở, sụp mí, nói khó hay chảy máu không ngừng thì báo 115 ngay. Đừng ở nhà chờ xem có sưng không.', 'Trouble breathing, drooping eyelids, slurred speech or bleeding that does not stop: tell 115 at once. Do not stay home to see if it swells.') },
          { type: 'callout', kind: 'myth', text: q('Rạch, hút nọc, đắp lá, áp “hòn đá chữa rắn cắn”? Đừng. Những cách ấy không có ích, dễ gây hại thêm và làm mất thời gian.', 'Cutting, sucking, leaves, a “snake stone”? Don’t. These do not help, may do more harm, and waste time.') },
          { type: 'callout', kind: 'myth', text: q('Buộc thật chặt, chườm đá, uống rượu? Đều đừng. Buộc quá chặt làm máu không tới nuôi được bàn tay, bàn chân.', 'Tie it very tight, put ice on it, drink alcohol? No to all. A very tight band stops blood from feeding the hand or foot.') },
          { type: 'callout', kind: 'tip', text: q('Con có thể nghe nói tới “băng ép”. Việc đó tuỳ loài rắn và cần người đã tập, nên con đừng tự làm.', 'You may hear of “pressure bandaging”. It depends on the snake and needs a trained person, so do not try it yourself.') },
          { type: 'check', question: mc('b8sb-c2', 'real-world',
            q('Con rắn đã chui vào bụi. Chú Nam định vạch bụi tìm bắt, vì “bác sĩ phải biết rắn gì mới chữa được”. Con nói gì?', 'The snake has gone into a bush. Nam wants to search for it and catch it: “The doctor must know which snake it was.” What do you say?'), [
              [q('Đi viện luôn, mình kể lại điều đã thấy', 'Go to hospital now and tell them what we saw'), q('Lời kể và dấu hiệu trên người đã giúp bác sĩ đoán được nhiều.', 'What you saw and the signs on the body already tell the doctor a lot.'), true],
              [q('Tìm chừng mười phút thôi, có rắn mới yên tâm', 'Search for ten minutes, just to be sure'), q('Trong mười phút ấy, ai có thể bị cắn tiếp?', 'Who else could get bitten in those ten minutes?')],
              [q('Lấy gậy đập chết rồi hẵng nhặt cho an toàn', 'Kill it with a stick first, then pick it up safely'), q('Con thử tra xem đầu một con rắn vừa chết còn cắn được không.', 'Look up whether the head of a dead snake can still bite.')],
              [q('Rải bẫy quanh bụi, sáng mai mang rắn lên sau', 'Set traps and bring the snake in tomorrow'), q('Trong lúc chờ bẫy, bác sĩ biết thêm được gì?', 'What does the doctor learn while you wait for the trap?')]
            ], q('Bác sĩ còn dựa vào nơi bị cắn, giờ bị cắn, dấu hiệu và xét nghiệm. Đi tìm rắn vừa mất thời gian vừa dễ có thêm người bị cắn. Rắn chết, kể cả chỉ còn cái đầu, vẫn có thể cắn.', 'Doctors also use the place and time of the bite, the signs and blood tests. Hunting the snake wastes time and may get someone else bitten. Even a dead snake, or just its head, can still bite.')) },
          {
            type: 'chain',
            title: q('Để người và rắn ít gặp nhau', 'Keeping people and snakes apart'),
            items: [
              { svg: figTorch, alt: altTorch, text: q('Tối ra ngoài thì soi đèn, đi giày hoặc ủng. Nhiều người bị cắn vì giẫm phải rắn trong bóng tối.', 'At night use a light and wear shoes or boots. Many people are bitten after stepping on a snake in the dark.') },
              { svg: figShoe, alt: q('Chiếc giày bị dốc ngược và lắc. Bên cạnh là cái hang có gạch chéo.', 'A shoe turned upside down and shaken. Beside it a hole, crossed out.'), text: q('Giũ giày trước khi xỏ chân. Đừng thò tay vào hang, khe đá hay đống củi.', 'Shake out shoes before you put them on. Keep hands out of holes, gaps in rocks and wood piles.') },
              { svg: figClear, alt: q('Trái: đống gạch có cỏ mọc um tùm. Phải: ngôi nhà với khoảng sân gọn gàng.', 'Left: a brick pile overgrown with grass. Right: a house with a tidy yard.'), text: q('Người lớn dọn đống gạch, rác và bụi rậm quanh nhà. Rắn sẽ bớt chỗ nấp.', 'Adults clear bricks, rubbish and thick bushes near the house. Snakes then have fewer places to hide.') },
              { svg: figNet, alt: q('Một người ngủ trên giường, màn buông kín giắt dưới chiếu.', 'A person asleep on a bed under a net that is tucked in.'), text: q('Ngủ trên giường, giắt màn cho kín. Có loài rắn vào nhà ban đêm, cắn mà người ngủ không hay.', 'Sleep on a bed with the net tucked in. Some snakes enter houses at night and may bite without waking the sleeper.') },
              { svg: figRat, alt: q('Một con rắn trên ruộng đang hướng về phía con chuột.', 'A snake in a field facing a rat.'), text: q('Nhiều loài rắn ăn chuột. Rắn thường tránh người, hay cắn khi bị giẫm phải hoặc bị dồn vào góc.', 'Many snakes eat rats. Snakes usually avoid people, and often bite when stepped on or cornered.') }
            ]
          }
        ]
      },
      summary: {
        figure: { svg: figSum, alt: q('Trên: cơ ép ống bạch huyết đẩy nọc đi. Giữa: người nằm yên, chân nẹp, và số 115. Dưới: hai người khiêng cáng.', 'Top: muscles squeeze a lymph tube and push venom along. Middle: a person lies still with a splint, and 115. Bottom: two people carry a stretcher.') },
        keyPoints: [
          { svg: figPump, alt: altPump, text: q('Cơ co thì ép mạch bạch huyết, đẩy nọc đi nhanh hơn.', 'Working muscles squeeze lymph vessels and push venom along faster.') },
          { svg: figHarm, alt: altHarm, text: q('Nọc vào máu rồi có thể hại thần kinh, máu và thịt.', 'Once in the blood, venom can harm nerves, blood and flesh.') },
          { svg: figStill, alt: altStill, text: q('Gọi 115, tháo đồ chật, nằm yên, nẹp chỗ bị cắn.', 'Call 115, take off tight things, lie still, splint the part.') },
          { svg: figCarry, alt: altCarry, text: q('Để người khác đưa tới bệnh viện, dù chưa thấy sưng.', 'Let others take you to hospital, even with no swelling.') },
          { svg: figTorch, alt: altTorch, text: q('Soi đèn, đi ủng, dọn chỗ nấp, để rắn được yên.', 'Use a light, wear boots, clear hiding places, leave snakes alone.') }
        ],
        links: [
          { lesson: 'b8-circulation', note: q('Ở bài ấy con đã theo máu đi khắp người. Bài này thêm mạch bạch huyết, con đường đổ vào máu.', 'There you followed blood around the body. This lesson adds lymph vessels, a path that drains into the blood.') },
          { lesson: 'b8-nerves-senses', note: q('Cơ thở và mí mắt nghe lệnh từ dây thần kinh, nên nọc hại thần kinh rất nguy hiểm.', 'Nerves give orders to eyelids and breathing muscles, so venom that harms nerves is very dangerous.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8sb-p1', type: 'order', kind: 'explain',
            prompt: q('Hái quả trên cây, chị Mơ bị rắn lục cắn vào ngón tay. Mấy tiếng sau, chân răng chị rỉ máu. Con xếp đường đi của phần nọc theo mạch bạch huyết tới đó.', 'While picking fruit, Mo is bitten on a finger by a green pit viper. Some hours later Mo’s gums ooze blood. Put in order the way that venom took through the lymph vessels to get there.'),
            items: [
              { text: q('Khe giữa các tế bào ở ngón tay', 'Gaps between cells in the finger') },
              { text: q('Mạch bạch huyết dọc cánh tay', 'Lymph vessels along the arm') },
              { text: q('Hạch bạch huyết ở nách', 'Lymph nodes in the armpit') },
              { text: q('Tĩnh mạch lớn rồi vào tim', 'A large vein, then the heart') },
              { text: q('Động mạch lên đầu, tới chân răng', 'Arteries up to the head and the gums') }
            ],
            wrongFeedback: q('Con lần theo từng chặng. Muốn vào được tim thì trước đó nọc phải đang ở đâu?', 'Follow it stage by stage. To enter the heart, where must the venom be just before?'),
            explain: q('Cắn ở tay thì hạch ở nách nằm trên đường đi, giống hạch ở bẹn khi cắn ở chân. Tới tim rồi, nọc theo máu qua phổi, về tim, rồi đi khắp nơi. Nọc rắn lục có thể làm máu khó đông, nên chân răng rỉ máu.', 'For a bite on the hand the nodes on the way are in the armpit, like those in the groin for a bite on the foot. From the heart the venom goes with the blood through the lungs, back to the heart and everywhere. Pit viper venom can stop blood from clotting well, so gums may bleed.')
          },
          {
            id: 'b8sb-p2', type: 'numeric', kind: 'connect',
            prompt: q('Nối với bài tốc độ (lớp 7). Một chất màu vô hại đi trong mạch bạch huyết ở chân. Hình ghi đoạn nó đi được trong cùng 30 phút (số giả sử). Lúc đi bộ, nó đi nhanh gấp mấy lần lúc nằm yên?', 'Link to speed (grade 7). A harmless dye is followed in a lymph vessel of the leg. The picture shows the stretch it covered in the same 30 minutes (made-up data). How many times faster did the dye move during walking than when lying still?'),
            figure: { svg: figRuler, alt: q('Hai thanh trên thước cm. Nằm yên: từ vạch 10 tới vạch 30. Đi bộ: từ vạch 10 tới vạch 90.', 'Two bars on a cm scale. Lying still: from 10 to 30. Walking: from 10 to 90.') },
            answer: 4, tolerance: 0, unit: { vi: 'lần', en: 'times' },
            commonErrors: [
              { value: 3, feedback: q('Con lấy vạch cuối chia cho nhau. Chất màu có bắt đầu từ vạch 0 không?', 'You divided the end marks. Did the dye start at 0?') },
              { value: 60, feedback: q('Đó là phần đi xa hơn, tính bằng cm. Câu hỏi muốn biết gấp mấy lần.', 'That is how much further it went, in cm. The question asks how many times faster.') },
              { value: 4.5, feedback: q('Hai thanh cần tính theo cùng một cách. Con xem lại chỗ bắt đầu của thanh đi bộ.', 'Work out both bars in the same way. Check where the walking bar starts.') }
            ],
            wrongFeedback: q('Con tính mỗi lần chất màu đi được bao nhiêu cm, từ vạch đầu tới vạch cuối.', 'Work out how many cm the dye covered each time, from the first mark to the last.'),
            explain: q('Nằm yên đi được 30 − 10 = 20 cm. Đi bộ đi được 90 − 10 = 80 cm. Cùng thời gian nên tốc độ gấp 80 : 20 = 4 lần. Ở người thật, con số này thay đổi tuỳ người và tuỳ cách vận động.', 'Lying still: 30 − 10 = 20 cm. Walking: 90 − 10 = 80 cm. The time is the same, so the speed is 80 ÷ 20 = 4 times as great. In real people the number varies with the person and the movement.')
          },
          mc('b8sb-p3', 'what-if',
            q('Anh Lâm bị rắn cắn ở cẳng tay. Tay đã nẹp và treo trước ngực. Nếu anh tự đi bộ 1 km ra đường lớn đón xe thì sao?', 'A snake bites Lam on the forearm. The arm is splinted and in a sling. What if Lam then walks 1 km to the main road to meet a car?'), [
              [q('Không sao cả, vì vết cắn đâu có ở chân', 'No harm at all, as the bite is not on a leg'), q('Lúc đi bộ, chỉ có chân làm việc thôi sao? Con để ý vai, tay và nhịp tim xem.', 'Do only the legs work when you walk? Think of the shoulders, the arms and the heartbeat.')],
              [q('Tốt hơn, vì đi bộ làm nọc dồn xuống chân', 'It helps, as walking pulls venom down to the legs'), q('Bạch huyết ở cánh tay đổ về phía nào?', 'Which way does lymph in the arm drain?')],
              [q('Nọc hết đường đi, vì nẹp đã bịt kín mạch', 'The venom is stuck, as the splint seals the vessels'), q('Nẹp giữ cho tay khỏi cử động. Nó có bịt được mạch nào không?', 'A splint keeps the arm from moving. Does it close any vessel?')],
              [q('Nọc vẫn lan nhanh hơn, vì cả người vận động', 'Venom still spreads faster, as the whole body is working'), q('Tay đã nẹp vẫn lắc theo từng bước, tim cũng đập nhanh hơn.', 'Even a splinted arm sways with each step, and the heart beats faster.'), true]
            ], q('WHO dặn giữ yên cả người, không chỉ chỗ bị cắn. Nẹp là để giảm cử động, không phải để chặn máu hay bạch huyết. Anh Lâm nên ngồi chờ và gọi cho xe tới càng gần càng tốt.', 'WHO says to keep the whole body still, not only the bitten part. A splint reduces movement; it does not block blood or lymph. Lam should sit and wait, and ask the car to come as close as it can.')),
          mc('b8sb-p4', 'find-error',
            q('Chị Vân bị rắn cắn, đọc thấy: “Tính trung bình, chừng một nửa số lần rắn độc cắn là không bơm nọc.” Chị bảo: “Thế thì cứ chờ ở nhà 2 tiếng xem sao.” Chị nhầm ở đâu?', 'After a snakebite, Van reads: “On average, in about half of bites, venomous snakes inject no venom.” Van says, “Then I’ll wait at home for 2 hours and see.” What is the mistake?'), [
              [q('Con số ấy sai, rắn độc lần nào cũng bơm nọc', 'The figure is wrong; they inject venom every time'), q('Con số ấy có trong tài liệu của WHO. Chỗ nhầm nằm ở cách dùng nó.', 'The figure is in a WHO guideline. The slip lies in how it is used.')],
              [q('Chị không biết lần này mình thuộc nửa nào', 'Van cannot know which half this bite is in'), q('Con số nói về rất nhiều vết cắn, không nói về riêng vết của chị.', 'The figure is about a great many bites, not about this one.'), true],
              [q('Phải chờ đủ một ngày thì mới biết chắc được', 'Van has to wait a whole day to be really sure'), q('Nếu có nọc thật, trong một ngày ấy nó sẽ làm gì?', 'If there is venom, what will it do during that day?')],
              [q('Nên nặn máu ra trước, rồi hẵng ngồi chờ', 'Van should squeeze out blood first, then wait'), q('Bóp nặn quanh vết cắn thì mạch bạch huyết ở đó bị gì?', 'What happens to the lymph vessels there when you squeeze around the bite?')]
            ], q('Lúc đầu, vết có nọc và vết không có nọc có thể trông giống nhau. Chờ ở nhà mà lỡ có nọc thì mất lúc chữa tốt nhất. Đi viện mà không có nọc thì chỉ mất một buổi được theo dõi.', 'At first, a bite with venom and one without can look the same. Wait at home with venom inside and you lose the best time for treatment. Go to hospital without venom and all you lose is some hours under observation.')),
          mc('b8sb-p5', 'real-world',
            q('Con tới nơi thì hàng xóm đã buộc một sợi dây thật chặt trên cổ chân ông Bảy. Con biết không nên buộc như thế. Giờ con làm gì?', 'When you arrive, a neighbour has already tied a cord very tightly above Bay’s ankle. You know that should not be done. What do you do now?'), [
              [q('Tháo phăng dây ra cho máu xuống chân ngay', 'Pull the cord off so blood reaches the foot now'), q('Nọc đang bị dồn dưới sợi dây. Dây bung ra đột ngột thì nó đi đâu?', 'Venom has built up below the cord. Where does it go if the cord suddenly comes off?')],
              [q('Buộc thêm một dây nữa phía trên cho chắc', 'Tie a second cord higher up to be safe'), q('Một dây chặt đã làm bàn chân thiếu máu. Hai dây thì sao?', 'One tight cord already starves the foot of blood. What would two do?')],
              [q('Báo 115 là có dây buộc, làm theo lời họ dặn', 'Tell 115 about the cord and do as they say'), q('Đây là lúc cần người có chuyên môn quyết định.', 'This is a decision for trained people.'), true],
              [q('Kệ sợi dây, tới viện cũng chẳng cần kể ra', 'Ignore the cord; no need to mention it at hospital'), q('Bác sĩ cần biết bàn chân đã thiếu máu bao lâu. Ai sẽ kể cho họ?', 'The doctor needs to know how long the foot has had little blood. Who will tell them?')]
            ], q('WHO dặn rằng dây chặt đã lỡ buộc thì chỉ tháo khi có bác sĩ và thuốc sẵn sàng, vì nọc có thể tràn lên cùng lúc. Con nói rõ giờ buộc dây và giục đưa ông đi viện thật nhanh.', 'WHO says a tight band already in place should come off only when doctors and medicine are ready, because venom may rush up all at once. Give the time it was tied and get Bay to hospital fast.')),
          mc('b8sb-p6', 'real-world',
            q('Sân nhà Hà đã sạch cỏ, không còn gạch vụn. Vậy mà rắn vẫn vào bếp hai lần. Đêm nào Hà cũng nghe tiếng sột soạt ở mấy bao thóc để hở cạnh bếp. Nhà Hà nên làm gì trước?', 'Ha’s yard has no weeds or loose bricks left. Yet a snake has come into the kitchen twice. Every night Ha hears rustling in the open rice sacks beside the kitchen. What should the family do first?'), [
              [q('Nhốt đàn gà vào bếp để gà đuổi rắn đi', 'Keep the hens in the kitchen to scare it off'), q('Với một con rắn lớn, gà con và trứng là gì?', 'To a big snake, what are chicks and eggs?')],
              [q('Cất thóc vào thùng kín, chuyển ra xa bếp', 'Put the rice in sealed bins, away from the kitchen'), q('Con đã tìm ra lí do rắn tới, không chỉ đuổi rắn.', 'You found the reason the snake comes, not just a way to chase it.'), true],
              [q('Đặt bẫy ở cửa bếp để bắt hết rắn quanh nhà', 'Trap every snake around at the kitchen door'), q('Bắt được con này, thứ đang gọi rắn tới có còn trong bếp không?', 'Catch this one, and is the thing that draws snakes still in the kitchen?')],
              [q('Trải chiếu ngủ trong bếp để canh cho kĩ', 'Sleep on a mat in the kitchen to keep watch'), q('Nằm sát nền nhà lúc nửa đêm thì ai dễ gặp rắn nhất?', 'Who is most likely to meet the snake, lying on the floor at midnight?')]
            ], q('Thóc để hở gọi chuột, chuột gọi rắn. Cất kín thức ăn thì chuột bớt tới, rắn cũng ít có lí do vào nhà. Cùng một chuỗi thức ăn ấy, ngoài đồng rắn lại giúp bớt chuột phá lúa.', 'Open sacks draw rats, and rats draw snakes. With the food sealed, fewer rats come and snakes have less reason to enter. Out in the fields, the same food chain means snakes help to keep rats off the rice.'))
        ]
      },
      apply: {
        intro: q('Ba việc thật đang chờ con quyết định.', 'Three real tasks are waiting for your decision.'),
        questions: [
          mc('b8sb-a1', 'real-world',
            q('Trạm y tế nhận hai cuộc gọi về rắn cắn ở bàn chân (chuyện giả sử). Người A: chân không sưng, nhưng mí mắt sụp và nói khó. Người B: chân sưng to, chân răng rỉ máu. Con nhận xét thế nào?', 'A health station gets two calls about snakebites on the foot (a made-up story). Person A: no swelling, but drooping eyelids and slurred speech. Person B: a badly swollen foot and oozing gums. What do you conclude?'), [
              [q('Chỉ người B có nọc, vì chân A không sưng', 'Only B has venom, as A’s foot is not swollen'), q('Vậy điều gì làm mí mắt người A sụp xuống?', 'Then what is making A’s eyelids droop?')],
              [q('Người A nhẹ hơn nhiều, vì A không chảy máu', 'A is much better off, as A is not bleeding'), q('Dây thần kinh điều khiển mí mắt còn điều khiển những cơ nào nữa?', 'Nerves control the eyelids. Which other muscles do they control?')],
              [q('Nọc của B còn nằm ở chân, vì chỉ chân sưng', 'B’s venom is still in the foot, the only swollen part'), q('Con đọc lại dấu hiệu thứ hai của người B.', 'Read B’s second sign again.')],
              [q('Ở cả hai người, nọc đã tới nơi xa chỗ cắn', 'In both people venom has got far from the bite'), q('Con đã so chỗ có dấu hiệu với chỗ bị cắn.', 'You compared where the signs are with where the bite is.'), true]
            ], q('Mí mắt và chân răng đều ở rất xa bàn chân, nên nọc đã theo máu tới đó. Cả hai cần cấp cứu ngay. Người A có thể sắp khó thở, dù bàn chân nhìn như không có gì.', 'Eyelids and gums are both far from the foot, so the blood has taken venom there. Both need emergency care at once. A may soon have trouble breathing, even though the foot looks fine.')),
          mc('b8sb-a2', 'real-world',
            q('Con và em Na, 4 tuổi, ra sân thì thấy một con rắn nằm im sát chân tường, cách vài mét. Con làm gì?', 'You and Na, aged 4, step into the yard and see a snake lying still at the foot of the wall, a few metres away. What do you do?'), [
              [q('Dắt Na lùi vào nhà, gọi người lớn', 'Lead Na back inside and call an adult'), q('Con chừa cho rắn một lối đi, và giữ em an toàn.', 'You leave the snake a way out and keep Na safe.'), true],
              [q('Lấy chổi dài lùa rắn ra khỏi cổng', 'Take a long broom and drive it out of the gate'), q('Sau lưng con rắn là bức tường. Bị lùa tới, nó còn lối nào?', 'There is a wall behind the snake. If you push at it, which way can it go?')],
              [q('Úp cái chậu lên rắn rồi đứng canh', 'Put a basin over it and stand guard'), q('Muốn úp được chậu thì tay con phải tới gần chỗ nào?', 'To put the basin down, how close must your hands get?')],
              [q('Bảo Na đứng đó, con tới gần chụp ảnh', 'Tell Na to stay and go closer for a photo'), q('Chưa ai bị cắn cả. Tấm ảnh ấy có đáng để con tới gần không?', 'Nobody has been bitten. Is the photo worth going closer?')]
            ], q('Rắn bị dồn vào góc thì dễ cắn. Có lối thoát, nó thường tự bò đi. Con đóng cửa, chỉ cho người lớn chỗ con rắn nằm. Người lớn cũng đừng tự bắt, mà nên nhờ người có nghề.', 'A cornered snake is more likely to bite. With a way out, it usually leaves by itself. Close the door and tell an adult where it is. Adults should not catch it themselves either, but ask someone trained.')),
          {
            id: 'b8sb-a3', type: 'open', kind: 'explain',
            prompt: q('Ông ngoại nhổ cỏ thì bị rắn cắn vào mu bàn tay. Ở nhà chỉ có con. Ông định rạch vết cắn rồi tự lái xe máy đi viện. Con nói gì với ông, với 115, và làm gì trong lúc chờ?', 'A snake bites Grandpa on the back of the hand while he pulls weeds. Only you are home. He wants to cut the bite, then ride to hospital. What do you tell him and 115, and what do you do while waiting?'),
            points: [
              q('Nói lí do với ông: rạch không có ích, còn chảy máu; tự lái xe dễ choáng giữa đường.', 'Give Grandpa reasons: cutting does not help and causes bleeding; he may feel faint while riding.'),
              q('Báo 115: địa chỉ, ông bị cắn ở đâu, lúc mấy giờ, rắn trông thế nào, ông ra sao.', 'Tell 115: the address, where he was bitten, at what time, what the snake looked like, how he is now.'),
              q('Lúc chờ: gọi hàng xóm, tháo nhẫn, đồng hồ, giữ ông ngồi yên, tay yên, con ở cạnh.', 'While waiting: call a neighbour, take off his ring and watch, keep him and his hand still, and stay with him.')
            ],
            model: q('Ông ơi, bỏ dao xuống nhé, rạch chỉ chảy máu thêm thôi. Ông ngồi yên, đừng chạy xe, cháu gọi 115. “Cháu ở số 12, xóm Đình. Ông cháu bị rắn cắn tay phải lúc 6 giờ kém 10, rắn màu xanh, ông vẫn tỉnh.” Cháu tháo nhẫn cho ông rồi gọi bác Hoà sang. Ông thở chậm thôi, cháu ở đây rồi.', 'Grandpa, please put the knife down. Cutting only makes it bleed more. Sit still and don’t ride; I’m calling 115. “I’m at number 12, Dinh hamlet. A snake bit my grandpa on the right hand at ten to six. It was green. He is awake.” Let me take your ring off, then I’ll call Hoa over. Breathe slowly. I’m staying right here with you.'),
            explain: q('Con không phải tự chữa cho ông. Ba việc của con là giữ ông ngồi yên, gọi đúng người và kể đúng điều đã thấy. Nếu ông khó thở hay lơ mơ, con báo lại 115 ngay.', 'You do not have to treat Grandpa. Your three jobs are to keep him still, call the right people and report what you saw. If he has trouble breathing or gets drowsy, tell 115 at once.')
          }
        ],
        mission: q('Cùng bố mẹ viết địa chỉ nhà thật rõ, thêm số 115 và số một người hàng xóm, dán chỗ dễ thấy. Hỏi xem bệnh viện nào gần nhà có cấp cứu rắn cắn. Rồi ban ngày, cả nhà nhìn quanh sân tìm chỗ rắn có thể nấp, chỉ nhìn, đừng thò tay.', 'With a parent, write your home address clearly, add 115 and a neighbour’s number, and put it where everyone can see. Ask which nearby hospital treats snakebites. Then, in daylight, look around the yard together for places a snake could hide. Only look; keep your hands out.')
      },
      review: {
        cards: [
          { id: 'b8sb-r1', front: q('Vì sao người bị rắn cắn không nên đi bộ hay chạy?', 'Why should a person with a snakebite not walk or run?'), back: q('Cơ co sẽ ép mạch bạch huyết và tĩnh mạch, đẩy nọc đi nhanh hơn.', 'Working muscles squeeze lymph vessels and veins and push the venom along faster.') },
          { id: 'b8sb-r2', front: q('Nọc từ bàn chân vào máu bằng đường nào?', 'How does venom get from the foot into the blood?'), back: q('Nhiều nọc đi từ khe giữa các tế bào vào mạch bạch huyết, qua hạch, rồi đổ vào tĩnh mạch lớn gần tim.', 'Much of the venom goes from the gaps between cells into lymph vessels, through nodes, then into a large vein near the heart.') },
          { id: 'b8sb-r3', front: q('Vài phút đầu sau khi bị rắn cắn, làm gì?', 'What do you do in the first minutes after a snakebite?'), back: q('Rời xa rắn, gọi người lớn và 115, tháo đồ chật, nằm yên, người lớn nẹp chỗ bị cắn, nhớ giờ và hình dáng rắn, để người khác đưa đi viện.', 'Get away from the snake, call an adult and 115, take off tight things, lie still, have an adult splint the part, note the time and the look of the snake, and be taken to hospital.') },
          { id: 'b8sb-r4', front: q('Những việc nào không làm với vết rắn cắn?', 'What must you not do to a snakebite?'), back: q('Không rạch, hút, buộc thật chặt, chườm đá, đắp lá, áp đá, uống rượu. Không đuổi bắt hay giết rắn.', 'No cutting, sucking, very tight cords, ice, leaves, snake stones or alcohol. Do not chase, catch or kill the snake.') },
          { id: 'b8sb-r5', front: q('Vết rắn cắn không sưng, có cần đi viện không?', 'A snakebite is not swollen. Is a hospital still needed?'), back: q('Có. Có loại nọc hại thần kinh mà chỗ cắn gần như không sưng, không đau. Bác sĩ cần theo dõi.', 'Yes. Some venom harms nerves with almost no swelling or pain at the bite. Doctors need to watch the person.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
