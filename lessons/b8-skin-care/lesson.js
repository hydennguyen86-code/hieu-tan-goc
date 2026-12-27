/* Lesson: b8-skin-care — Vì sao tuổi dậy thì hay nổi mụn, chăm sóc da, bệnh da lây và lời quảng cáo (KHTN 8, Bài 39). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (chỗ nào chỉ đọc trích đoạn tìm kiếm thì ghi rõ):
 * - Nang lông bị dầu và tế bào chết bít, vi khuẩn sinh sôi, viêm và mủ; rửa nhẹ ngày hai lần, không chà, không nặn vì dễ để lại sẹo; đi khám khi mụn nhiều, sâu, đau hay làm mình buồn:
 *   NHS, Acne (2026-09-22), https://www.nhs.uk/conditions/acne/ .
 * - Hormone androgen làm tuyến nhờn to ra và tiết nhiều dầu ở tuổi dậy thì; gần như ai cũng có vài nốt lúc thiếu niên: American Academy of Dermatology (AAD, đọc 2026-12-26, trang không ghi ngày),
 *   https://www.aad.org/public/diseases/acne/causes/acne-causes . Hai giới đều có androgen; tuyến nhờn đổ vào nang lông; lòng bàn tay, bàn chân không có tuyến nhờn:
 *   DermNet, Sebum (2014-06), https://dermnetnz.org/topics/sebum .
 * - Tuyến nhờn ít hoạt động lúc nhỏ, dầu giữ da mềm; tuyến mồ hôi làm mát có ống mở thẳng ra mặt da: OpenStax, Anatomy and Physiology 2e, 5.2,
 *   https://openstax.org/books/anatomy-and-physiology-2e/pages/5-2-accessory-structures-of-the-skin ; mặt và lưng nhiều tuyến nhờn, dầu gặp không khí thì sẫm màu: 5.4,
 *   https://openstax.org/books/anatomy-and-physiology-2e/pages/5-4-diseases-disorders-and-injuries-of-the-integumentary-system .
 * - Rửa bằng đầu ngón tay, ngày tối đa hai lần và sau khi đổ mồ hôi; đổi sản phẩm liên tục làm rát da; chờ vài tuần tới vài tháng: AAD (2022-11-16), https://www.aad.org/public/diseases/acne/skin-care/tips .
 *   Nặn đẩy thứ bên trong vào sâu, viêm thêm, tay đưa vi khuẩn vào; chườm đá khi đau; 4–6 tuần không đỡ thì đi khám: AAD (2023-10-17), https://www.aad.org/public/diseases/acne/skin-care/popping .
 *   Sáp, gel vuốt tóc có dầu làm nổi hạt dọc chân tóc, trán; ngưng thì thường 4–6 tuần mới bớt: AAD, https://www.aad.org/public/diseases/acne/causes/hair-products .
 * - Đồ ăn và mụn: nghiên cứu nhỏ, chưa thống nhất: AAD, https://www.aad.org/public/diseases/acne/causes/diet ; MedlinePlus, NIH (2024-10-12), https://medlineplus.gov/acne.html .
 *   Một nốt thường tự lặn trong chưa tới hai tuần: DermNet (2014, bổ sung 2021), https://dermnetnz.org/topics/acne-vulgaris .
 * - Nấm da (hắc lào): do nấm, lây qua da, con vật, khăn, lược, quần áo; thuốc bôi tới 4 tuần, đủ ngày dù đã mờ; bắt đầu chữa thì đi học được, báo cho cô: NHS, Ringworm (2023-08-03),
 *   https://www.nhs.uk/conditions/ringworm/ ; WHO (2025-06-19), https://www.who.int/news-room/fact-sheets/detail/ringworm-(tinea) ; CDC, lây (2026-10-20), https://www.cdc.gov/ringworm/causes/index.html .
 *   Không bôi kem corticoid lên nấm da: CDC (2026-10-21), https://www.cdc.gov/ringworm/treatment/index.html .
 * - Ghẻ: lần đầu 4–6 tuần sau mới ngứa mà đã lây được, chữa cả nhà cùng lúc, giặt nước nóng: WHO, Scabies (2023-05-31), https://www.who.int/news-room/fact-sheets/detail/scabies .
 *   Không do vệ sinh kém, dưới 2 tuổi phải khám bác sĩ: NHS (2023-11-21), https://www.nhs.uk/conditions/scabies/ . (WHO: ghẻ thường ít lây qua chăn, quần áo; NHS vẫn khuyên không dùng chung.)
 * - Kem không rõ nguồn gốc, kem trộn thường pha corticoid: hết ngứa, bớt đỏ nhanh nhưng nấm vẫn sống, da teo mỏng; ngừng bôi, chụp nhãn, đi khám: bác sĩ Bệnh viện Da liễu Trung ương, Báo Văn Hoá (2026-04-13),
 *   https://baovanhoa.vn/doi-song/tham-hoa-boi-thuoc-tri-benh-nam-da-khong-ro-nguon-goc-219000.html ; Bệnh viện Da liễu TP.HCM, VTC News (2026-05-02),
 *   https://vtcnews.vn/hiem-hoa-khi-tu-y-lam-dung-thuoc-my-pham-chua-corticoid-ar1015817.html . Ngưng thì da có thể bùng lại, mang theo sản phẩm khi khám: Báo Đầu tư (2025-12-24), https://baodautu.vn/hong-da-vi-my-pham-chua-corticoid-d468754.html .
 * - Nhãn mỹ phẩm phải ghi thành phần, nơi chịu trách nhiệm, số lô, hạn dùng: Thông tư 06/2011/TT-BYT, Điều 18 (chưa đối chiếu bản hợp nhất mới nhất),
 *   https://hethongphapluat.com/thong-tu-06-2011-tt-byt-quy-dinh-ve-quan-ly-my-pham-do-bo-y-te-ban-hanh/dieu-18 .
 * - Da đau, nóng, sưng thì khám gấp; kèm sốt cao, thở nhanh, lơ mơ thì cấp cứu; có thể ở quanh mắt: NHS, Cellulitis (2024-04-18), https://www.nhs.uk/conditions/cellulitis/ .
 * Số liệu gel X, tên và chuyện các bạn trong bài là giả sử. Hình da vẽ để hiểu, không theo tỉ lệ thật. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', OILY = '#854d0e';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }

  function germ(x, y, r) { return '<rect class="germ" x="' + (x - 7) + '" y="' + (y - 3.5) + '" width="14" height="7" rx="3.5" transform="rotate(' + (r || 0) + ' ' + x + ' ' + y + ')" fill="#4ade80" stroke="' + GREEN + '" stroke-width="1.5"/>'; }
  function cell(x, y) { return dot(x, y, 9, '#ffffff', '#4338ca', 'white') + dot(x - 1, y, 3.5, '#818cf8', '#4338ca'); }
  /* A slice of skin in a 190 x 190 box: surface at y = 44, one hair pore and its oil gland.
   * o.big: large gland; o.plug: 'white' | 'black'; o.germs: how many bacteria; o.sore: red, swollen, white blood cells. */
  function skin(o) {
    o = o || {};
    var r = o.big ? 17 : 9, top = o.sore ? 'M0,44 H40 Q80,14 122,44 H190' : 'M0,44 H190', s = '';
    s += '<path d="' + top + ' V190 H0 Z" fill="#fde2cf" stroke="' + LINE + '" stroke-width="2"/>';
    if (o.sore) s += '<ellipse class="sore" cx="82" cy="92" rx="62" ry="50" fill="#fca5a5"/>';
    s += '<path d="' + (o.sore ? 'M2,60 H40 Q80,32 122,60 H188' : 'M2,62 H188') + '" fill="none" stroke="#c08457" stroke-width="2" stroke-dasharray="5 4"/>';
    s += '<g class="gland" data-r="' + r + '"><path d="M90,104 H116" stroke="#a16207" stroke-width="' + (o.big ? 14 : 8) + '"/>' + dot(122, 104 - r * 0.7, r, '#fde047', '#a16207') + dot(122, 104 + r * 0.7, r, '#fde047', '#a16207') + dot(122 + r, 104, r, '#fde047', '#a16207') + '</g>';
    s += '<path d="M70,' + (o.sore ? 32 : 44) + ' V160 Q81,176 92,160 V' + (o.sore ? 32 : 44) + '" fill="' + (o.big ? '#fef08a' : '#fffbeb') + '" stroke="' + LINE + '" stroke-width="2.5"/>';
    s += path('M81,166 ' + (o.plug ? 'V84' : 'L83,6'), '#44403c', 4);
    if (o.plug) s += '<path class="plug" data-kind="' + o.plug + '" d="M70,' + (o.sore ? 32 : 42) + ' Q81,' + (o.sore ? 22 : 33) + ' 92,' + (o.sore ? 32 : 42) + ' V72 Q81,82 70,72 Z" fill="' + (o.plug === 'black' ? '#57534e' : '#fffbeb') + '" stroke="#78350f" stroke-width="2.5"/>';
    var at = [[78, 92, 30], [85, 108, -20], [77, 124, 80], [86, 138, 15], [78, 150, -40], [87, 88, 70]];
    for (var i = 0; i < (o.germs || 0); i++) s += germ(at[i][0], at[i][1], at[i][2]);
    if (o.sore) s += cell(52, 82) + cell(46, 112) + cell(58, 134) + cell(112, 66);
    return s;
  }
  /* A plain child's face; the same drawing for everybody. */
  function face(x, y, more) {
    return '<path d="M' + (x - 40) + ',' + (y - 8) + ' Q' + (x - 44) + ',' + (y - 58) + ' ' + x + ',' + (y - 58) + ' Q' + (x + 44) + ',' + (y - 58) + ' ' + (x + 40) + ',' + (y - 8) + ' Z" fill="#292524"/><circle cx="' + x + '" cy="' + y + '" r="40" fill="#f5c9a3" stroke="' + LINE + '" stroke-width="2.5"/>' +
      dot(x - 14, y - 2, 3.5, INK) + dot(x + 14, y - 2, 3.5, INK) + path('M' + (x - 12) + ',' + (y + 18) + ' Q' + x + ',' + (y + 26) + ' ' + (x + 12) + ',' + (y + 18), INK, 3) + (more || '');
  }
  function spot(x, y) { return '<circle class="spot" cx="' + x + '" cy="' + y + '" r="4" fill="#ef4444" stroke="' + RED + '" stroke-width="1.5"/>'; }
  function mud(x, y) { return '<ellipse class="mud" cx="' + x + '" cy="' + y + '" rx="9" ry="6" fill="#92400e"/>'; }

  var figHook = card(face(104, 92, mud(80, 108) + mud(124, 74) + mud(128, 104) + mud(98, 66)) + '<path d="M48,176 Q104,132 160,176 Z" fill="#d6a56b" stroke="#92400e" stroke-width="2.5"/>' + face(296, 92, spot(276, 70) + spot(292, 64) + spot(318, 104) + spot(272, 108) + spot(312, 72)) + '<path d="M244,146 H348 Q340,178 296,178 Q252,178 244,146 Z" fill="#bae6fd" stroke="#0369a1" stroke-width="2.5"/>' + lab(104, 208, 'Bin, 7 tuổi', 'Bin, age 7') + lab(296, 208, 'Minh, 13 tuổi', 'Minh, age 13'), 244);

  function side(o, lines, h) { return card(put(14, 14, 1.04, skin(o)) + lines, h || 230); }
  var figPore = side({}, path('M102,42 H218', LINE, 2) + lab(226, 38, 'sợi lông', 'hair', INK, 'start') + path('M112,96 L218,92', LINE, 2) + lab(226, 98, 'lỗ chân lông', 'pore', BLUE, 'start') + path('M156,122 L218,156', LINE, 2) + lab(226, 162, 'tuyến nhờn', 'oil gland', OILY, 'start'));
  var figBig = card(put(16, 14, 0.8, skin({})) + S.arrow(180, 92, 222, 92, OILY) + put(236, 14, 0.8, skin({ big: true })) + lab(92, 192, 'hồi nhỏ', 'as a child', INK) + lab(306, 192, 'dậy thì', 'puberty', OILY), 230);
  var figPlug = card(put(16, 14, 0.8, skin({ big: true, plug: 'white' })) + put(232, 14, 0.8, skin({ big: true, plug: 'black' })) + lab(92, 192, 'đầu trắng', 'whitehead', INK) + lab(308, 192, 'đầu đen', 'blackhead', INK), 230);
  var figGerm = side({ big: true, plug: 'white', germs: 6 }, path('M104,146 L218,100', LINE, 2) + lab(226, 98, 'vi khuẩn', 'bacteria', GREEN, 'start') + path('M112,72 L218,42', LINE, 2) + lab(226, 40, 'cái nút', 'the plug', OILY, 'start'));
  var figSore = side({ big: true, plug: 'white', germs: 6, sore: true }, path('M142,82 L218,70', LINE, 2) + lab(226, 66, 'bạch cầu', 'white cells', '#4338ca', 'start') + lab(226, 142, 'đỏ, sưng,', 'red, swollen,', RED, 'start') + lab(226, 194, 'đau', 'sore', RED, 'start'));

  function sun(x, y) { var s = dot(x, y, 15, '#fde047', '#ca8a04'); for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += path('M' + (x + 20 * Math.cos(a)).toFixed(1) + ',' + (y + 20 * Math.sin(a)).toFixed(1) + ' L' + (x + 27 * Math.cos(a)).toFixed(1) + ',' + (y + 27 * Math.sin(a)).toFixed(1), '#ca8a04', 3); } return s; }
  function drop(x, y, k) { return '<path d="M' + x + ',' + (y - 13 * k) + ' q' + 14 * k + ',' + 19 * k + ' 0,' + 26 * k + ' q' + -14 * k + ',' + -7 * k + ' 0,' + -26 * k + ' Z" fill="#7dd3fc" stroke="#0369a1" stroke-width="2.5"/>'; }
  var figWash = card(face(200, 108, drop(168, 60, 0.8) + drop(234, 64, 0.8) + drop(228, 118, 0.7) + drop(172, 122, 0.7)) + sun(62, 78) + '<path d="M352,56 A28,28 0 1 0 352,106 A22,22 0 1 1 352,56 Z" fill="#c7d2fe" stroke="#4338ca" stroke-width="2.5"/>' + lab(62, 146, 'sáng', 'morning') + lab(340, 146, 'tối', 'evening') + lab(200, 194, 'rửa nhẹ, không chà', 'gently, no scrubbing', BLUE), 230);
  var weeks = ''; for (var w = 0; w < 6; w++) weeks += '<rect x="' + (22 + 61 * w) + '" y="40" width="51" height="66" rx="6" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><rect x="' + (22 + 61 * w) + '" y="40" width="51" height="14" rx="4" fill="#f87171"/>' + same(47.5 + 61 * w, 90, String(w + 1));
  var figWeeks = card(weeks + S.arrow(30, 130, 368, 130, BLUE) + lab(200, 170, 'chờ vài tuần mới biết', 'wait some weeks to tell', BLUE), 208);
  function ring(x, y, k) { return '<circle class="ring" cx="' + x + '" cy="' + y + '" r="' + 24 * k + '" fill="none" stroke="#dc2626" stroke-width="' + 9 * k + '" stroke-dasharray="' + 7 * k + ' ' + 2.5 * k + '"/>'; }
  var towel = '<path d="M250,30 H330 V112 H250 Z" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="2.5"/>' + path('M250,50 H330 M250,94 H330', BLUE, 3) + path('M236,30 H346', LINE, 5);
  var cat = '<path d="M262,142 l4,-18 14,10 h20 l14,-10 4,18 Q320,184 290,184 Q260,184 262,142 Z" fill="#fdba74" stroke="#9a3412" stroke-width="2.5"/>' + dot(279, 152, 3, INK) + dot(301, 152, 3, INK) + path('M286,166 H294', INK, 3);
  var figRing = card('<path d="M16,66 H206 V146 H16 Z" fill="#f5c9a3" stroke="' + LINE + '" stroke-width="2.5"/>' + ring(108, 106, 1) + S.arrow(244, 72, 214, 88, RED) + S.arrow(254, 152, 214, 128, RED) + towel + cat + lab(110, 180, 'nấm trên da', 'fungus on skin', RED), 222);
  function mite(x, y) { return '<g class="mite">' + path('M' + (x - 11) + ',' + (y - 9) + ' l-7,-8 M' + (x - 11) + ',' + (y + 9) + ' l-7,8 M' + (x + 9) + ',' + (y - 11) + ' l6,-8 M' + (x + 9) + ',' + (y + 11) + ' l6,8', '#7c2d12', 3) + '<ellipse cx="' + x + '" cy="' + y + '" rx="17" ry="13" fill="#e7d3b0" stroke="#7c2d12" stroke-width="2.5"/></g>'; }
  var figMite = card('<rect x="20" y="66" width="360" height="110" fill="#fde2cf" stroke="' + LINE + '" stroke-width="2.5"/><path d="M52,66 Q74,122 128,110 Q190,94 240,112 Q276,126 306,112 Q322,130 300,146 Q250,152 206,140 Q150,132 110,142 Q56,140 36,66 Z" fill="#a8765a" stroke="#7c2d12" stroke-width="2"/>' + mite(278, 130) + dot(140, 126, 6, '#fffbeb', '#7c2d12', 'egg') + dot(172, 121, 6, '#fffbeb', '#7c2d12', 'egg') + dot(204, 125, 6, '#fffbeb', '#7c2d12', 'egg') + lab(200, 31, 'cái ghẻ đào hang', 'a mite in its burrow', '#7c2d12') + lab(200, 206, 'trứng nằm lại trong hang', 'eggs stay in the burrow'), 244);
  var jar = '<rect x="50" y="42" width="104" height="26" rx="6" fill="#f9a8d4" stroke="#9d174d" stroke-width="2.5"/><path d="M58,68 H146 V136 Q146,148 134,148 H70 Q58,148 58,136 Z" fill="#fdf2f8" stroke="#9d174d" stroke-width="2.5"/>' + S.t(102, 124, '?', '?', { size: 44, weight: 800, fill: '#9d174d' });
  var figJar = card(jar + S.arrow(172, 96, 216, 96, RED) + '<rect x="232" y="54" width="140" height="84" fill="#fecaca" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M250,72 q18,14 34,0 q16,-12 34,4 q18,14 38,-2 M252,104 q20,-14 38,2 q14,12 30,-4 q16,-12 34,6 M296,76 V104', '#dc2626', 3) + lab(102, 182, 'không nhãn', 'no label', '#9d174d') + lab(302, 182, 'da đỏ rát', 'red, sore skin', RED), 224);

  /* Summary: from hormone to a sore spot; below, what helps and what passes on. */
  function mini(x, o) { return put(x, 74, 0.5, skin(o)); }
  var figSummary = card(lab(200, 32, 'androgen tăng, dầu nhiều hơn', 'more androgen, more oil', OILY) + mini(12, { big: true }) + S.arrow(112, 122, 142, 122) + mini(150, { big: true, plug: 'white' }) + S.arrow(250, 122, 280, 122) + mini(288, { big: true, plug: 'white', germs: 6, sore: true }) +
    lab(70, 200, 'nhiều dầu', 'more oil', OILY) + lab(198, 200, 'bị bít', 'blocked', INK) + lab(336, 200, 'viêm', 'sore', RED) +
    path('M20,236 H380', '#94a3b8', 2) + ring(62, 284, 0.9) + lab(62, 344, 'nấm', 'fungus', RED) + mite(200, 284) + lab(200, 344, 'cái ghẻ', 'mite', '#7c2d12') + path('M320,262 V306 M298,284 H342', BLUE, 12) + lab(320, 344, 'đi khám', 'see a doctor', BLUE), 380);

  /* p2: one plugged pore and, beside it, a sweat gland with its own tube. */
  var figTwo = card('<rect x="14" y="62" width="372" height="134" fill="#fde2cf" stroke="' + LINE + '" stroke-width="2.5"/>' + put(20, 18, 1, '<g class="gland"><path d="M90,104 H116" stroke="#a16207" stroke-width="14"/>' + dot(122, 92, 17, '#fde047', '#a16207') + dot(122, 116, 17, '#fde047', '#a16207') + dot(139, 104, 17, '#fde047', '#a16207') + '</g><path d="M70,44 V160 Q81,176 92,160 V44" fill="#fef08a" stroke="' + LINE + '" stroke-width="2.5"/><path class="plug" d="M70,42 Q81,33 92,42 V72 Q81,82 70,72 Z" fill="#fffbeb" stroke="#78350f" stroke-width="2.5"/>') +
    '<path class="duct" d="M290,62 V84 Q302,94 290,104 Q278,114 290,124 V136" fill="none" stroke="#0369a1" stroke-width="6"/>' + path('M290,136 q-30,4 -22,18 q8,12 26,2 q22,-10 24,4 q2,18 -26,18 q-26,0 -28,-12', '#0369a1', 6) + lab(118, 226, 'tuyến nhờn', 'oil gland', OILY) + lab(290, 226, 'tuyến mồ hôi', 'sweat gland', '#0369a1') + path('M112,50 L138,36', LINE, 2) + lab(218, 30, 'lỗ bị bít', 'blocked pore', INK), 264);
  /* a1: Huy's hair and where the bumps are. */
  var bumps = ''; [[160, 86], [174, 78], [190, 74], [206, 73], [222, 76], [238, 84], [182, 88], [214, 87]].forEach(function (p) { bumps += '<circle class="spot" cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#fbbf9a" stroke="' + RED + '" stroke-width="2"/>'; });
  var figHair = card('<path d="M138,102 Q130,60 150,54 L152,22 170,46 180,12 196,44 210,10 220,44 240,18 244,52 Q270,60 262,102 Q250,68 200,66 Q150,68 138,102 Z" fill="#292524"/><circle cx="200" cy="124" r="60" fill="#f5c9a3" stroke="' + LINE + '" stroke-width="2.5"/><path d="M142,108 Q138,58 152,50 L154,20 172,46 182,12 196,44 210,10 220,44 240,18 246,50 Q262,58 258,108 Q248,66 200,64 Q152,66 142,108 Z" fill="#292524"/>' + dot(180, 122, 5, INK) + dot(220, 122, 5, INK) + path('M184,152 Q200,162 216,152', INK, 3.5) + bumps, 204);
  /* a2: the two groups, 100 people each. */
  function bar(y, n, name, fill) { return name + '<rect x="24" y="' + (y + 24) + '" width="300" height="30" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><rect class="bar" data-n="' + n + '" x="24" y="' + (y + 24) + '" width="' + 3 * n + '" height="30" fill="' + fill + '" stroke="' + LINE + '" stroke-width="2.5"/>' + same(356, y + 47, String(n)); }
  var figAd = card(bar(40, 63, lab(24, 30, 'Gel X, có hoạt chất', 'Gel X, with the active ingredient', INK, 'start'), '#f9a8d4') + bar(136, 45, lab(24, 126, 'Gel không hoạt chất', 'Gel without the active ingredient', INK, 'start'), '#cbd5e1'), 206);

  var altBig = q('Hai lát cắt da. Hồi nhỏ tuyến nhờn bé. Tuổi dậy thì tuyến nhờn to hẳn, trong lỗ đầy dầu.', 'Two slices of skin. In childhood the oil gland is small. In puberty it is much bigger and the pore is full of oil.');
  var altPlug = q('Hai lỗ chân lông có nút bịt ở miệng. Một nút màu trắng, một nút màu sẫm.', 'Two pores with a plug in the opening. One plug is white, the other is dark.');
  var altSore = q('Lỗ bị bít có nhiều vi khuẩn. Da quanh đó đỏ, phồng lên, có bạch cầu kéo tới.', 'A blocked pore full of bacteria. The skin around it is red and raised, with white blood cells arriving.');
  var altWash = q('Một bạn rửa mặt bằng nước. Bên trái là mặt trời, bên phải là mặt trăng.', 'A child washes the face with water. A sun is on the left and a moon on the right.');
  var altRing = q('Một vòng đỏ trên da. Mũi tên đi từ khăn và con mèo tới vùng da ấy.', 'A red ring on skin. Arrows lead to it from a towel and a cat.');
  var altJar = q('Hũ kem không có nhãn, chỉ có dấu hỏi. Bên cạnh là mảng da đỏ, nổi mạch máu nhỏ.', 'A cream jar with no label, only a question mark. Beside it is a patch of red skin with small blood vessels.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-skin-care',
    version: 1,
    minutes: 30,
    summary: q('Dầu, tế bào chết và vi khuẩn làm nổi mụn ra sao, chăm da thế nào, và lúc nào cần đi khám?', 'How do oil, dead cells and bacteria make a spot, how do you look after skin, and when do you need a doctor?'),
    terms: [q('tuyến nhờn', 'oil gland'), q('lỗ chân lông', 'pore'), q('androgen', 'androgen (a hormone)'), q('mụn đầu đen', 'blackhead'), q('hắc lào (nấm da)', 'ringworm'), q('bệnh ghẻ', 'scabies'), q('corticoid', 'corticosteroid'), q('kem trộn', 'home-mixed cream')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh viện Da liễu Trung ương', verified: '2026-12-26', title: q('Chăm sóc da mụn trứng cá trẻ em và vị thành niên', 'Caring for acne in children and teenagers (Vietnamese)'), url: 'https://www.youtube.com/watch?v=G9mZ-naHQ8k' },
      { kind: 'video', lang: 'vi', source: 'Bệnh viện Da liễu Trung ương', verified: '2026-12-26', title: q('Những điều cần biết về bệnh ghẻ', 'What to know about scabies (Vietnamese)'), url: 'https://www.youtube.com/watch?v=aydDsYbQAmU' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Căng thẳng có gây mụn không? (tiếng Anh)', 'Does stress cause pimples?'), url: 'https://www.youtube.com/watch?v=qz1FKi6z4Fc' }
    ],
    steps: {
      hook: {
        scenario: q('Bin 7 tuổi nghịch đất cả ngày, mặt lấm lem mà chẳng có nốt mụn nào. Anh Minh 13 tuổi rửa mặt sáng tối đều đặn. Vậy mà mấy tháng nay trán và má Minh cứ nổi mụn.', 'Bin, 7, plays in the dirt all day. His face is muddy, yet he has no spots. His brother Minh, 13, washes his face every morning and evening. Even so, spots have been coming up on his forehead and cheeks for months.'),
        prompt: q('Theo con, vì sao Minh nổi mụn còn Bin thì không?', 'Why do you think Minh gets spots and Bin does not?'),
        figure: { svg: figHook, alt: q('Bin mặt dính đất, ngồi sau đống đất. Minh mặt sạch, có vài nốt đỏ, trước mặt là chậu nước.', 'Bin has mud on his face and sits behind a pile of earth. Minh has a clean face with a few red spots and a bowl of water in front.') },
        options: [
          { text: q('Minh rửa mặt chưa đủ sạch', 'Minh does not wash well enough') },
          { text: q('Da Minh nay tiết nhiều dầu hơn', 'Minh’s skin now makes more oil') },
          { text: q('Minh ăn nhiều đồ chiên hơn Bin', 'Minh eats more fried food than Bin') }
        ],
        answer: 1,
        reveal: q('Vì dầu. Vào tuổi dậy thì, da tiết nhiều dầu hơn hẳn, còn Bin thì chưa tới tuổi ấy. Minh chẳng làm gì sai cả. Gần như ai lớn lên cũng có lúc nổi vài nốt. Dầu vốn giữ cho da mềm, vậy sao lại thành nốt đỏ?', 'It is the oil. In puberty skin makes much more of it, and Bin is not there yet. Minh has done nothing wrong. Nearly everyone gets a few spots while growing up. Oil normally keeps skin soft, so how does it end up as a red spot?')
      },
      explore: {
        intro: q('Con chọn một câu, đoán trước, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'Pick a case, guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-skin-care/skin-lab',
        tasks: [
          { id: 'b8sc-t1', auto: true, text: q('Mở Lỗ này ra sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How is this pore? Get 4 cases right on the first guess.') },
          { id: 'b8sc-t2', auto: true, text: q('Mở Do đâu mà ra? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is behind it? Get 4 cases right on the first guess.') },
          { id: 'b8sc-t3', auto: false, text: q('Nhìn thật gần cẳng tay con. Mỗi sợi lông mọc ra từ một lỗ nhỏ. Thấy lỗ rồi thì đánh dấu.', 'Look closely at your forearm. Each hair grows out of a tiny hole. Tick when you have seen one.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ một lỗ thông tới một nốt mụn', 'From an open pore to a spot'),
            items: [
              { svg: figPore, alt: q('Lát cắt da có một sợi lông mọc trong lỗ chân lông. Tuyến nhờn nhỏ nằm cạnh, thông vào lỗ.', 'A slice of skin with a hair growing in a pore. A small oil gland sits beside it and opens into the pore.'), text: q('Lông mọc trong một lỗ nhỏ. Tuyến nhờn nằm cạnh đổ dầu vào lỗ. Dầu chảy ra ngoài, giữ cho da mềm.', 'Hair grows in a tiny pore. An oil gland beside it empties into the pore. The oil flows out and keeps skin soft.') },
              { svg: figBig, alt: altBig, text: q('Tuổi dậy thì, hormone androgen tăng ở cả bạn trai lẫn bạn gái. Tuyến nhờn to ra, tiết nhiều dầu hơn.', 'In puberty the hormone androgen rises in both boys and girls. The oil glands grow and make more oil.') },
              { svg: figPlug, alt: altPlug, text: q('Dầu dính với tế bào da chết thành cái nút. Nút hở ra không khí thì sẫm lại, không phải đất bẩn.', 'Oil and dead skin cells form a plug. If it is open to the air, it darkens. That black is not dirt.') },
              { svg: figGerm, alt: q('Lỗ bị nút bịt kín, bên trong có sáu vi khuẩn.', 'A pore closed by a plug, with six bacteria inside.'), text: q('Lỗ bị bịt, dầu dồn lại bên trong. Vi khuẩn sinh sôi trong đó.', 'The pore is closed and oil builds up inside. Bacteria multiply in there.') },
              { svg: figSore, alt: altSore, text: q('Cơ thể đưa bạch cầu tới chống lại. Chỗ ấy đỏ, sưng, đau, có khi có mủ.', 'The body sends white blood cells to fight back. The place turns red, swollen and sore, sometimes with pus.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Ăn sô-cô-la là nổi mụn? Bằng chứng về đồ ăn còn ít và chưa thống nhất. Đừng tự kiêng khem chỉ vì vài nốt mụn.', 'Does chocolate give you spots? Evidence about food is still limited and mixed. Do not cut out foods on your own just because of a few spots.') },
          { type: 'check', question: mc('b8sc-c1', 'explain',
            q('Mụn hay mọc ở mặt, lưng, ngực. Lòng bàn tay chạm đủ thứ mà chẳng bao giờ có mụn trứng cá. Vì sao?', 'Spots often grow on the face, back and chest. The palm touches everything, yet it never gets acne. Why?'), [
              [q('Da lòng bàn tay dày nên bụi bẩn không lọt vào được', 'The skin of the palm is thick, so dirt cannot get in'), q('Da ở đó dày thật. Nhưng cái nút trong lỗ chân lông làm bằng gì, có phải bụi không?', 'The skin there is thick. But what is the plug in a pore made of? Is it dust?')],
              [q('Tay được rửa nhiều lần nên vi khuẩn chết hết rồi', 'Hands are washed so often that all bacteria are dead'), q('Rửa tay xong, trên da vẫn còn vi khuẩn. Cái nút còn cần thứ gì nữa?', 'Some bacteria are still on the skin after washing. What else does a plug need?')],
              [q('Ở đó không có tuyến nhờn để đổ dầu vào lỗ nào cả', 'It has no oil glands to pour oil into any pore'), q('Không có dầu thì cái nút không thành.', 'Without oil, no plug can form.'), true],
              [q('Hormone theo máu không đi tới được lòng bàn tay', 'Hormones in the blood cannot reach the palm'), q('Lòng bàn tay hồng lên là nhờ có gì chảy bên dưới?', 'What flows under the palm and makes it pink?')]
            ], q('Lòng bàn tay và lòng bàn chân không có tuyến nhờn. Mặt và lưng thì có rất nhiều, nên mụn hay mọc ở đó.', 'Palms and soles have no oil glands. The face and back have a great many, so that is where spots tend to grow.')) },
          {
            type: 'chain',
            title: q('Chăm sóc da và vài bệnh da hay gặp', 'Caring for skin, and some common skin diseases'),
            items: [
              { svg: figWash, alt: altWash, text: q('Rửa mặt nhẹ bằng đầu ngón tay, ngày hai lần. Đổ nhiều mồ hôi thì rửa thêm.', 'Wash your face gently with your fingertips twice a day. Wash again after heavy sweating.') },
              { svg: figWeeks, alt: q('Sáu tờ lịch, mỗi tờ là một tuần, có mũi tên chạy dài bên dưới.', 'Six calendar sheets, one for each week, with a long arrow below.'), text: q('Da thay đổi chậm. Chăm đúng cách cũng phải vài tuần mới thấy khác. Đổi kem liên tục thì da dễ rát.', 'Skin changes slowly. Even good care takes some weeks to show. Switching products all the time can irritate skin.') },
              { svg: figRing, alt: altRing, text: q('Hắc lào do nấm trên da, hay thành vòng đỏ ngứa. Nấm lây khi chạm da, chạm con vật bệnh, qua đồ dùng.', 'Ringworm is a fungus living on skin, often as an itchy red ring. It passes by touching skin, a sick animal or shared things.') },
              { svg: figMite, alt: q('Lát cắt da có một đường hang. Trong hang có một con ve nhỏ và ba quả trứng.', 'A slice of skin with a burrow. In it are one tiny mite and three eggs.'), text: q('Ghẻ do con ve rất nhỏ đào hang trong da, ngứa nhiều về đêm. Lần đầu bị, nhiều tuần sau mới ngứa.', 'Scabies comes from a tiny mite digging into skin. It itches most at night. The first time, the itch starts only after several weeks.') },
              { svg: figJar, alt: altJar, text: q('Corticoid là thuốc chống viêm, chỉ dùng theo đơn. Kem trộn không nhãn hay pha chất này. Da dịu nhanh rồi mỏng, đỏ rát.', 'Corticosteroids fight inflammation and need a doctor’s advice. Unlabelled mixed creams often contain them. Skin calms fast, then turns thin, red and sore.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bị ghẻ là do ở bẩn? Không phải. Ai cũng có thể mắc ghẻ hay hắc lào, và cả hai bệnh đều chữa được. Con báo người lớn để đi khám.', 'Is scabies caused by being dirty? No. Anyone can get scabies or ringworm, and both can be treated. Tell an adult so you can be seen.') },
          { type: 'callout', kind: 'real', text: q('Nổi mụn không phải lỗi của ai. Nếu chuyện da làm con buồn hay ngại đến lớp, con hãy kể với một người lớn mà con tin.', 'Spots are nobody’s fault. If your skin makes you sad or shy about school, tell an adult you trust.') },
          { type: 'callout', kind: 'warning', text: q('Da nóng, đỏ, sưng đau và lan ra thì đi khám ngay hôm đó. Nếu còn sốt cao, thở gấp hay lơ mơ thì gọi 115.', 'If skin is hot, red, swollen, painful and spreading, see a doctor that day. With a high fever, fast breathing or confusion, call 115.') },
          { type: 'check', question: mc('b8sc-c2', 'explain',
            q('Sơn bị hắc lào, bôi nhờ kem corticoid của hàng xóm. Hai ngày sau hết ngứa. Hai tuần sau, vòng đỏ rộng gấp đôi. Vì sao?', 'Son has ringworm and borrows a neighbour’s corticosteroid cream. The itch stops in two days. Two weeks later the ring is twice as wide. Why?'), [
              [q('Kem chỉ dập ngứa và đỏ, còn nấm vẫn sống và lan', 'The cream calms itch and redness, but the fungus lives on'), q('Dịu đi chưa có nghĩa là thứ gây bệnh đã chết.', 'Calmer skin does not mean the cause is dead.'), true],
              [q('Sơn bôi còn ít, cứ bôi dày gấp đôi là nấm sẽ chết', 'He used too little; twice as much would kill the fungus'), q('Chất trong kem ấy làm dịu da. Nó có nhắm vào thứ gây bệnh không?', 'That cream calms skin. Does it target what causes the disease?')],
              [q('Kem đã chữa khỏi nấm, vòng mới là do dị ứng nước', 'The fungus is cured; the new ring is a water allergy'), q('Vòng đỏ rộng ra từ đúng chỗ cũ. Hết ngứa đã chắc là khỏi bệnh chưa?', 'The ring grew from the same place. Does no itch always mean no disease?')],
              [q('Hắc lào nào cũng tự rộng ra, bôi thuốc gì cũng vậy', 'All ringworm spreads like this, whatever you put on it'), q('Có những thuốc diệt được nấm. Kem của Sơn có thuộc loại ấy không?', 'Some medicines do kill fungus. Is Son’s cream one of them?')]
            ], q('Corticoid còn làm da chống nấm kém đi. Sơn nên thôi bôi, đi khám và mang theo tuýp kem. Thuốc trị nấm phải bôi đủ ngày được dặn, dù vòng đỏ đã mờ.', 'Corticosteroids also weaken the skin’s defence against fungus. Son should stop, see a doctor and bring the tube. Antifungal medicine must be used for all the days advised, even after the ring fades.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Androgen tăng làm da nhiều dầu, rồi lỗ chân lông bị bít, rồi viêm. Bên dưới là vòng nấm da, cái ghẻ và dấu cộng y tế.', 'More androgen makes more oil, then the pore is blocked, then it gets sore. Below are a fungus ring, a mite and a medical cross.') },
        keyPoints: [
          { svg: figBig, alt: altBig, text: q('Dậy thì, androgen tăng, tuyến nhờn tiết nhiều dầu hơn.', 'In puberty androgen rises and oil glands make more oil.') },
          { svg: figPlug, alt: altPlug, text: q('Dầu và tế bào chết bịt miệng lỗ chân lông.', 'Oil and dead cells block the opening of a pore.') },
          { svg: figSore, alt: altSore, text: q('Vi khuẩn sinh sôi bên trong, chỗ ấy viêm đỏ.', 'Bacteria multiply inside and the place gets red and sore.') },
          { svg: figWash, alt: altWash, text: q('Rửa nhẹ ngày hai lần, kiên nhẫn chờ vài tuần.', 'Wash gently twice a day and give it some weeks.') },
          { svg: figRing, alt: altRing, text: q('Hắc lào do nấm, ghẻ do con ve, đều chữa được.', 'Ringworm is a fungus, scabies a mite; both can be treated.') },
          { svg: figJar, alt: altJar, text: q('Tránh kem không nhãn, có thể đã pha corticoid.', 'Avoid unlabelled creams; they may contain corticosteroids.') }
        ],
        links: [
          { lesson: 'b8-hormones', note: q('Androgen là hormone, theo máu tới tuyến nhờn.', 'Androgen is a hormone and travels in the blood to the oil glands.') },
          { lesson: 'b8-skin-temperature', note: q('Tuyến nhờn và lỗ chân lông nằm ở lớp bì, lớp giữa của da.', 'Oil glands and pores lie in the dermis, the middle layer of skin.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8sc-p1', type: 'order', kind: 'explain',
            prompt: q('Đây là chuyện của một lỗ chân lông trên trán Hà, nhưng mấy mẩu giấy đã bị xáo. Con xếp lại từ lúc bắt đầu.', 'This is the story of one pore on Ha’s forehead, but the notes are mixed up. Put them in order from the start.'),
            items: [
              { text: q('Hà bắt đầu dậy thì, androgen trong máu tăng dần.', 'Ha starts puberty and androgen in her blood slowly rises.') },
              { text: q('Tuyến nhờn lớn lên, trán Hà bóng hơn hồi lớp 4.', 'The oil gland grows; her forehead is shinier than in grade 4.') },
              { text: q('Miệng lỗ kín lại. Sờ thấy một hạt nhỏ, chưa đỏ.', 'The opening closes. Ha feels a tiny bump, not red yet.') },
              { text: q('Trong lỗ kín, vi khuẩn đông lên từng ngày.', 'Inside the closed pore, bacteria grow in number each day.') },
              { text: q('Bạch cầu kéo tới. Hạt nhỏ thành nốt đỏ và đau.', 'White blood cells arrive. The bump turns red and sore.') }
            ],
            wrongFeedback: q('Với mỗi mẩu giấy, con hỏi: việc này cần điều gì xảy ra trước đã?', 'For each note, ask what had to happen before it.'),
            explain: q('Hormone, dầu, nút bịt, vi khuẩn, rồi mới tới viêm. Nốt đỏ là đoạn cuối, trước đó đã có mấy bước con không nhìn thấy.', 'Hormone, oil, plug, bacteria, and only then a sore spot. The red spot is the last part; several steps came before it that you could not see.')
          },
          mc('b8sc-p2', 'connect',
            q('Con nhớ lại bài Da và điều hoà thân nhiệt. Hình là một mảnh da cắt dọc, lỗ chân lông đã bị bít kín. Trời nóng 36\u00a0°C thì mồ hôi có ra được ở mảnh da này không?', 'Think back to the lesson on skin and body temperature. The picture is a slice of skin with a fully blocked pore. On a hot day, 36\u00a0°C, can sweat still come out here?'), [
              [q('Không, vì thứ gì ra khỏi da cũng phải qua lỗ chân lông', 'No, as everything leaving skin must go through that pore'), q('Con lấy tay lần theo từng ống trong hình, xem ống nào mở ra đâu.', 'Trace each tube with your finger and see where it opens.')],
              [q('Có, vì tuyến mồ hôi có ống riêng dẫn thẳng ra mặt da', 'Yes, as the sweat gland has its own tube to the surface'), q('Hai loại tuyến, hai lối ra khác nhau.', 'Two kinds of gland, two different ways out.'), true],
              [q('Có, vì mồ hôi đẩy bật được cái nút dầu ra khỏi lỗ', 'Yes, as sweat pushes the oil plug out of the pore'), q('Trong hình, ống của tuyến mồ hôi có chạm vào cái nút không?', 'In the picture, does the sweat tube touch the plug?')],
              [q('Không, vì tuyến nhờn to ra làm tuyến mồ hôi ngừng lại', 'No, as the big oil gland makes the sweat gland stop'), q('Hai tuyến nằm cạnh nhau. Trong hình có gì nối tuyến này với tuyến kia không?', 'The glands lie side by side. Does anything in the picture join one to the other?')]
            ], q('Tuyến mồ hôi làm mát cơ thể mở thẳng ra mặt da, nên lỗ chân lông bít không cản được mồ hôi. Chơi thể thao xong, con rửa mặt nhẹ là được.', 'Cooling sweat glands open straight onto the surface, so a blocked pore does not stop sweat. After sport, a gentle wash is enough.'),
            { svg: figTwo, alt: q('Lát cắt da. Bên trái là lỗ chân lông có nút bịt, nối với tuyến nhờn. Bên phải là tuyến mồ hôi cuộn tròn với một ống đi lên.', 'A slice of skin. On the left is a plugged pore joined to an oil gland. On the right is a coiled sweat gland with a tube going up.') }),
          mc('b8sc-p3', 'what-if',
            q('Trên má Hà có một nốt đỏ, sưng, chưa thấy đầu trắng. Nếu Hà lấy hai ngón tay ấn mạnh hai bên nốt ấy thì điều gì dễ xảy ra nhất?', 'Ha has a red, swollen spot on her cheek with no white head. What is most likely if she presses hard on both sides with two fingers?'), [
              [q('Nút bật hết ra ngoài nên hôm sau chỗ ấy phẳng như cũ', 'The plug pops right out and the skin is flat next day'), q('Miệng lỗ đang bịt kín. Bị ép từ hai bên, thứ bên trong còn lối nào để đi?', 'The opening is closed. Squeezed from both sides, where can the contents go?')],
              [q('Vi khuẩn bị ép chết nên nốt ấy hết sưng nhanh hơn', 'The bacteria are crushed, so the swelling goes sooner'), q('Vi khuẩn bé hơn đầu ngón tay cả nghìn lần, ép không chết. Trên ngón tay còn có gì nữa?', 'Bacteria are thousands of times smaller than a fingertip, so pressing does not kill them. What else is on the fingers?')],
              [q('Không đổi gì, vì ngón tay không chạm tới lỗ bên trong', 'Nothing changes, as fingers cannot reach inside the pore'), q('Con ấn thử lên cẳng tay lành. Phần bên dưới có bị dồn đi không?', 'Press on healthy skin of your forearm. Does what lies below get pushed aside?')],
              [q('Dầu và vi khuẩn bị đẩy sâu thêm, nốt sưng đau hơn', 'Oil and bacteria are pushed deeper, so it swells more'), q('Bên trên bị bịt nên chúng bị ép vào trong da.', 'The top is closed, so they are forced into the skin.'), true]
            ], q('Nặn còn đưa vi khuẩn từ tay vào và dễ để lại sẹo. Nốt đang đau thì con bọc đá trong khăn sạch, chườm một lát. Nốt to, sâu và đau thì nhờ bác sĩ.', 'Squeezing also brings in bacteria from your hands and can leave a scar. For a sore spot, hold ice wrapped in a clean cloth on it for a short while. For a large, deep, painful one, ask a doctor.')),
          mc('b8sc-p4', 'find-error',
            q('Mi ngứa khắp người về đêm, bác sĩ bảo là ghẻ. Mi vẫn ngủ chung với em. Bà nói: “Cả nhà có ai ngứa đâu, lấy thuốc cho mình Mi thôi.” Bà nhầm ở đâu?', 'Mi itches all over at night, and the doctor says it is scabies. She shares a bed with her little brother. Grandma says, “Nobody else itches, so get medicine just for Mi.” What is her mistake?'), [
              [q('Ghẻ tự hết sau vài đêm nên Mi cũng chẳng cần thuốc', 'Scabies goes in a few nights, so Mi needs no medicine'), q('Cái ghẻ đẻ trứng ngay trong da. Vài đêm sau thì trứng nở ra gì?', 'The mite lays eggs in the skin. What hatches a few nights later?')],
              [q('Người nhà có thể đã lây mà chưa tới lúc thấy ngứa', 'The others may have caught it but not itch yet'), q('Chưa ngứa chưa chắc là chưa có cái ghẻ trong da.', 'No itch does not prove there are no mites in the skin.'), true],
              [q('Cả nhà chỉ cần tắm thật kĩ là cái ghẻ trôi đi hết', 'The family only needs a good wash to rinse the mites off'), q('Cái ghẻ nằm trong hang. Nước tắm có chảy vào tới đó không?', 'The mite sits in a burrow. Does bath water reach it?')],
              [q('Phải đợi Mi khỏi hẳn rồi mới tới lượt em bôi thuốc', 'Her brother should wait until Mi is cured, then be treated'), q('Trong lúc chờ, hai chị em vẫn ngủ chung. Cái ghẻ còn chỗ nào để sang?', 'While waiting, they still share a bed. Where can the mites go?')]
            ], q('Lần đầu bị ghẻ, thường 4 đến 6 tuần sau mới ngứa mà vẫn lây được. Cả nhà cần chữa cùng một lúc theo lời nhân viên y tế, giặt chăn, quần áo bằng nước nóng. Bé dưới 2 tuổi phải hỏi bác sĩ.', 'With a first infection the itch usually starts after 4 to 6 weeks, yet it can already spread. The whole family is treated at the same time, as a health worker advises, and bedding and clothes are washed in hot water. For a child under 2, ask a doctor.')),
          mc('b8sc-p5', 'real-world',
            q('Tuấn bị hắc lào ở cẳng tay, đã bôi thuốc theo lời bác sĩ và vẫn đi học. Có bạn đòi đổi chỗ, không cho Tuấn chơi cờ cùng. Con nói gì với lớp?', 'Tuan has ringworm on his forearm. He is using the medicine his doctor advised and still comes to school. Someone wants to change seats and will not let him join the chess game. What do you tell the class?'), [
              [q('Cứ ngồi và chơi với Tuấn, chỉ đừng dùng chung khăn, áo', 'Sit and play with Tuan, just do not share towels or clothes'), q('Chặn đúng đường lây thì không ai phải chịu thiệt.', 'Block the real way it spreads and nobody loses out.'), true],
              [q('Tuấn nên nghỉ ở nhà tới khi vết đỏ mờ hẳn mới đi học', 'Tuan should stay home until the mark has fully gone'), q('Có khi phải bôi thuốc cả tháng. Đã chữa rồi thì có cần nghỉ lâu như vậy không?', 'Treatment can take up to a month. Once it has begun, is such a long break needed?')],
              [q('Cả lớp bôi thuốc của Tuấn trước cho khỏi ai bị lây', 'Everyone should use Tuan’s medicine first, to be safe'), q('Da không có nấm mà bôi thuốc thì thuốc chữa cái gì?', 'If there is no fungus on your skin, what would the medicine treat?')],
              [q('Đừng nói chuyện gần Tuấn vì nấm bay theo hơi thở', 'Do not talk near Tuan, as the fungus travels in his breath'), q('Con xem lại hình vòng đỏ. Nấm da đi tới da người khác từ những đâu?', 'Look at the red ring picture again. Where does the fungus reach skin from?')]
            ], q('Hắc lào lây khi chạm vào chỗ da bệnh hay đồ dùng dính nấm. Tuấn đã bắt đầu chữa, báo cô giáo biết là đi học được. Mắc bệnh không phải lỗi của Tuấn.', 'Ringworm passes by touching the sick skin or things with the fungus on them. Tuan has started treatment, so he can come to school once the teacher knows. Being ill is not his fault.')),
          mc('b8sc-p6', 'real-world',
            q('Bốn bạn kể chuyện da của mình. Con cần nhờ người lớn đưa bạn nào đi khám ngay hôm nay?', 'Four friends tell you about their skin. Who needs an adult to take them to a doctor today?'), [
              [q('An có nhiều đầu đen ở mũi, không đau, đã ba tháng nay', 'An has had many blackheads on the nose for three months; no pain'), q('Đã ba tháng mà không đau. Có dấu hiệu nào đang xấu đi nhanh không?', 'Three months and no pain. Is anything getting worse quickly?')],
              [q('Bình bôi gel trị mụn đã một tuần mà chưa thấy bớt gì', 'Binh has used a spot gel for a week and sees no change'), q('Da cần bao lâu mới thay đổi? Con xem lại hình tờ lịch.', 'How long does skin take to change? Look at the calendar picture again.')],
              [q('Chi có vòng đỏ hơi ngứa ở tay, đã hẹn khám ngày mai', 'Chi has a slightly itchy red ring on her arm; visit booked tomorrow'), q('Chi cần khám và đã có hẹn. Trong bốn bạn, có ai không chờ được tới mai?', 'Chi does need a visit and has one. Is there anyone who cannot wait until tomorrow?')],
              [q('Duy có nốt ở má sưng nóng, lan gần tới mắt, đang sốt', 'Duy has a hot, swollen spot on the cheek, spreading near the eye; fever'), q('Nóng, lan ra và sốt là lúc nhiễm trùng không còn nằm yên trong một nốt.', 'Heat, spreading and fever mean the infection is no longer held in one spot.'), true]
            ], q('Duy có thể bị nhiễm trùng da, chữa sớm thì đỡ nặng. Nếu Duy thở gấp hay lơ mơ thì gọi 115. Ba bạn kia vẫn cần theo dõi, sau vài tuần không đỡ thì đi khám.', 'Duy may have a skin infection, and early treatment stops it getting worse. If Duy breathes fast or is confused, call 115. The other three still need watching, and a visit if nothing improves after some weeks.'))
        ]
      },
      apply: {
        intro: q('Bây giờ con làm thám tử tìm nguyên nhân, rồi xét hai lời quảng cáo.', 'Now play detective to find a cause, then examine two adverts.'),
        questions: [
          mc('b8sc-a1', 'real-world',
            q('Hai tháng nay, sáng nào Huy cũng vuốt sáp cho tóc dựng lên. Nhiều hạt nhỏ mọc dọc chân tóc và trên trán như hình, còn má và cằm thì không. Huy nên thử đổi điều gì trước?', 'For two months Huy has used hair wax every morning to make his hair stand up. Many tiny bumps have come up along his hairline and forehead, as in the picture, but not on his cheeks or chin. What should he try changing first?'), [
              [q('Lau trán bằng cồn mỗi tối cho da khô hết dầu', 'Wipe the forehead with alcohol each night to dry the oil'), q('Cồn làm da khô rát. Con tìm xem thứ gì nằm sát ngay những hạt ấy.', 'Alcohol dries and irritates skin. Look for what sits right next to the bumps.')],
              [q('Nhịn trứng và sữa vì đồ ăn làm trán nổi hạt', 'Give up eggs and milk, as food causes forehead bumps'), q('Đồ ăn đi khắp người theo máu. Vì sao chỉ dọc chân tóc mới có hạt?', 'Food travels all over the body in the blood. Why are there bumps only near the hair?')],
              [q('Ngưng dùng sáp vài tuần rồi xem trán có bớt không', 'Stop the wax for some weeks and see if it improves'), q('Chỗ nổi hạt trùng với chỗ sáp chạm tới, và Huy chỉ đổi một thứ để thử.', 'The bumps are where the wax reaches, and Huy tests just one change.'), true],
              [q('Để mái dài phủ kín trán cho bụi khỏi bám vào', 'Grow a long fringe over the forehead to keep dust off'), q('Tóc đang có sáp mà phủ xuống thì chạm vào đâu?', 'If waxed hair hangs down, what does it touch?')]
            ], q('Sáp vuốt tóc thường có dầu, dính xuống trán thì dễ bít lỗ chân lông. Huy cũng nên giặt vỏ gối, mũ. Thường 4 đến 6 tuần mới bớt. Lâu hơn mà chưa bớt thì đi khám.', 'Hair wax often contains oil, and on the forehead it can block pores. Huy should also wash his pillowcase and caps. It usually takes 4 to 6 weeks to clear. If it takes longer, he should see a doctor.'),
            { svg: figHair, alt: q('Mặt một bạn tóc vuốt dựng. Tám hạt nhỏ nằm dọc chân tóc và trên trán, má và cằm không có hạt.', 'A face with spiked hair. Eight tiny bumps lie along the hairline and forehead, none on the cheeks or chin.') }),
          {
            id: 'b8sc-a2', type: 'numeric', kind: 'compute',
            prompt: q('Quảng cáo gel X: “63 trong 100 bạn bớt mụn!” Cũng nghiên cứu ấy (số giả sử), 100 bạn khác bôi gel thiếu hoạt chất, 45 bạn vẫn bớt. Vậy cứ 100 bạn bôi gel X, chừng mấy bạn bớt nhờ hoạt chất?', 'An advert for gel X: “63 of 100 teens had fewer spots!” In the same study (made-up numbers), 100 others used the gel without its active ingredient; 45 still improved. Of 100 gel X users, about how many improved because of that ingredient?'),
            figure: { svg: figAd, alt: q('Hai thanh, mỗi thanh là 100 bạn. Gel X tô tới 63. Gel không hoạt chất tô tới 45.', 'Two bars of 100 people each. Gel X is filled to 63. The gel with no active ingredient is filled to 45.') },
            answer: 18, tolerance: 0, unit: q('bạn', 'people'),
            commonErrors: [
              { value: 63, feedback: q('Không có hoạt chất thì có bạn nào bớt mụn không?', 'Did anyone improve without the active ingredient?') },
              { value: 45, feedback: q('Đây là số bạn bớt dù không có hoạt chất. Con so hai nhóm với nhau xem.', 'These people improved without the active ingredient. Compare the two groups.') },
              { value: 108, feedback: q('Hai nhóm là những người khác nhau. Con muốn biết phần hơn, có cần cộng không?', 'The groups are different people. You want the extra part, so do you need to add?') }
            ],
            wrongFeedback: q('Con nhìn hai thanh và tìm phần gel X hơn nhóm kia.', 'Look at the two bars and find the extra part for gel X.'),
            explain: q('63 − 45 = 18 bạn. Nhiều nốt mụn tự lặn theo thời gian, nên bôi gì cũng có người bớt. Gặp quảng cáo chỉ đưa một con số, con hỏi ngay: so với nhóm nào?', '63 − 45 = 18 people. Many spots fade by themselves with time, so some people improve whatever they use. When an advert gives just one number, ask: compared with whom?')
          },
          {
            id: 'b8sc-a3', type: 'open', kind: 'explain',
            prompt: q('Chị họ mua trên mạng hũ “kem nhà làm, 3 ngày sạch mụn”, không ghi thành phần. Tuần đầu da dịu hẳn. Nay quên bôi một hôm là mặt đỏ rát, chị định mua thêm. Con khuyên chị thế nào, vì sao?', 'Your cousin bought “home-made cream, no spots in 3 days” online. No ingredients are listed. At first her skin calmed right down. Now her face burns if she misses a day, and she plans to buy more. What do you advise, and why?'),
            points: [
              q('Đừng mua thêm, thôi bôi hũ kem không rõ là gì.', 'Do not buy more, and stop using a cream when you do not know what is in it.'),
              q('Dịu rất nhanh rồi đỏ rát khi quên bôi: kem có thể đã pha corticoid.', 'Calming very fast, then red and sore when missed: it may contain a corticosteroid.'),
              q('Nhờ bố mẹ đưa đi khám da liễu sớm, mang theo hũ kem.', 'Ask her parents to take her to a skin doctor soon, with the jar.')
            ],
            model: q('Chị ơi, chị đừng mua thêm nhé. Hũ không ghi thành phần nên mình không biết đang bôi gì. Da dịu nhanh rồi quên một hôm là đỏ rát, em sợ kem có pha corticoid. Chị thôi bôi, nhờ hai bác đưa đi khám da liễu sớm và mang theo hũ kem. Nổi mụn không phải lỗi của chị đâu.', 'Please do not buy another one. The jar does not list what is in it, so we do not know what you are putting on. Skin that calms so fast and then burns when you miss a day makes me worry it contains a corticosteroid. Stop using it, tell your parents, see a skin doctor soon and take the jar along. Having spots is not your fault.'),
            explain: q('Mới ngưng, da có thể đỏ bùng lên một thời gian, nên chị cần bác sĩ theo dõi chứ đừng tự xoay xở. Mỹ phẩm bán ở Việt Nam phải ghi thành phần, nơi chịu trách nhiệm, số lô và hạn dùng.', 'After stopping, the skin may flare up for a while, so she needs a doctor to follow it rather than coping alone. Cosmetics sold in Vietnam must state the ingredients, who is responsible, the batch number and the use-by date.')
          }
        ],
        mission: q('Con chọn một thứ cả nhà bôi lên da hay tóc, ví dụ dầu gội hoặc kem chống nắng. Tìm trên nhãn bốn mục: thành phần, nơi chịu trách nhiệm, số lô, hạn dùng. Thiếu mục nào thì con hỏi người lớn.', 'Pick one thing your family puts on skin or hair, such as shampoo or sunscreen. Find four things on the label: ingredients, who is responsible, batch number and use-by date. If one is missing, ask an adult.')
      },
      review: {
        cards: [
          { id: 'b8sc-r1', front: q('Một nốt mụn hình thành thế nào?', 'How does a spot form?'), back: q('Androgen tăng, tuyến nhờn tiết nhiều dầu. Dầu và tế bào chết bịt lỗ chân lông. Vi khuẩn sinh sôi bên trong, chỗ ấy viêm đỏ.', 'Androgen rises and oil glands make more oil. Oil and dead cells block the pore. Bacteria multiply inside and it gets red and sore.') },
          { id: 'b8sc-r2', front: q('Da đang nổi mụn thì chăm thế nào?', 'How do you care for skin with spots?'), back: q('Rửa nhẹ ngày hai lần, không chà, không nặn. Chờ vài tuần mới biết có đỡ không. Mụn nhiều, sâu, đau hay làm con buồn thì đi khám.', 'Wash gently twice a day, no scrubbing, no squeezing. Wait some weeks before judging. See a doctor if spots are many, deep, sore or make you sad.') },
          { id: 'b8sc-r3', front: q('Hắc lào và ghẻ khác nhau ở đâu?', 'How do ringworm and scabies differ?'), back: q('Hắc lào do nấm, hay thành vòng đỏ ngứa. Ghẻ do con ve đào hang, ngứa nhiều về đêm, cả nhà chữa cùng lúc. Cả hai cần nhân viên y tế và đều chữa được.', 'Ringworm is a fungus, often an itchy red ring. Scabies is a burrowing mite, itchiest at night, and the whole family is treated together. Both need a health worker and can be treated.') },
          { id: 'b8sc-r4', front: q('Vì sao tránh kem trộn không nhãn?', 'Why avoid unlabelled mixed creams?'), back: q('Kem có thể đã pha corticoid. Da dịu nhanh nhưng về sau mỏng, đỏ rát, nấm thì vẫn lan. Đang dùng thì thôi bôi và mang hũ đi khám.', 'They may contain a corticosteroid. Skin calms fast but later turns thin, red and sore, while a fungus keeps spreading. If you use one, stop and take the jar to a doctor.') },
          { id: 'b8sc-r5', front: q('Dấu hiệu nào ở da cần khám ngay hôm đó?', 'Which skin signs need a doctor that same day?'), back: q('Da nóng, đỏ, sưng đau, lan ra, nhất là gần mắt hoặc kèm sốt. Thở gấp hay lơ mơ thì gọi 115.', 'Skin that is hot, red, swollen, sore and spreading, above all near the eye or with fever. For fast breathing or confusion, call 115.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
