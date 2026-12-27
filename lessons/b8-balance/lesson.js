/* Lesson: b8-balance — Vì sao có người say xe: tai trong, mắt, da và cơ báo gì cho não; bớt say, giữ thăng bằng, phòng ngã (KHTN 8, Bài 37). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang; hai tệp PDF của NASA đọc phần chữ):
 * - Ba ống vòng chứa chất lỏng nhận ra đầu xoay; hai túi có hạt nhỏ nhận ra đầu nghiêng và hướng chuyển động; mắt, cơ, cảm giác ở chân cùng báo về não; chóng mặt thì hỏi bác sĩ; lan can, đi giày thấp, tránh đi trong tối:
 *   NIDCD (NIH), Balance Disorders (cập nhật 2018-03-06), https://www.nidcd.nih.gov/health/balance-disorders .
 * - Chất lỏng tụt lại khi bắt đầu xoay, xoay đều một lúc thì chạy kịp và cảm giác xoay hết, dừng lại thì chất lỏng còn chạy nên thấy như xoay ngược lại; túi nhỏ chủ yếu nhận ra gia tốc thẳng; cảnh ngoài trôi đi làm ta tưởng mình đi;
 *   khi thử ghế xoay phải ngồi tới lúc tỉnh hẳn, dọn chỗ xung quanh: NASA, STEMonstration: The Vestibular System, https://nasa.gov/wp-content/uploads/2023/03/edu-stemonstration-vestibular-system-508.pdf ;
 *   mô hình lông trong nước, xoay đều thì lông thẳng lại: NASA, https://www.nasa.gov/pdf/544717main_Visualizing_Vestibular_System.pdf . Ống vòng chỉ báo lúc tốc độ xoay thay đổi, tin tắt dần khi xoay đều: https://pmc.ncbi.nlm.nih.gov/articles/PMC6520623/ (đọc một phần).
 * - Cách giải thích được chấp nhận nhiều nhất là các tin không khớp nhau; trẻ dưới 2 tuổi ít say, say nhiều nhất khoảng 7 đến 12 tuổi rồi giảm; đi nhiều thì quen; nhìn chân trời, tránh đọc, chọn chỗ ít lắc;
 *   thuốc cho trẻ phải thận trọng, có loại làm trẻ ngủ li bì hay hoảng loạn: CDC Yellow Book, Motion Sickness (2025-04-23), https://www.cdc.gov/yellow-book/hcp/travel-air-sea/motion-sickness.html .
 * - Ngồi đầu xe hay giữa tàu, nhìn điểm cố định ở xa, gió mát, thở chậm, nghỉ giữa đường, không đọc và không xem màn hình, hỏi dược sĩ: NHS (2023-06-19), https://www.nhs.uk/conditions/motion-sickness/ .
 *   Đọc điện thoại trên xe buýt làm mắt và tai báo khác nhau; ai cũng có thể say: MedlinePlus (2024-09-23), https://medlineplus.gov/motionsickness.html . Không cho trẻ nhỏ uống thuốc say xe khi chưa có bác sĩ theo dõi: MSD Manual (2025-03),
 *   https://www.msdmanuals.com/home/injuries-and-poisoning/motion-sickness/motion-sickness . Người lái ít say vì nhìn xa và biết trước xe sắp làm gì: Bệnh viện Vinmec, https://www.vinmec.com/vie/bai-viet/vi-sao-bi-say-xe-ai-de-say-tau-xe-vi .
 * - Chỗ ngồi của trẻ: trẻ dưới 10 tuổi và cao dưới 1,35 m không ngồi cùng hàng ghế với người lái (trừ xe chỉ có một hàng ghế), phải có thiết bị an toàn phù hợp, từ 2026-07-01: khoản 3 Điều 10 Luật 36/2024/QH15, sửa bởi Luật 118/2025/QH15,
 *   đọc qua VOH (2026-06-04), https://voh.com.vn/xe/tu-172026-cho-tre-nho-tren-o-to-phai-dung-thiet-bi-an-toan-656307.html . CDC Mỹ khuyên trẻ dưới 13 tuổi ngồi hàng sau (2026-04-23), https://www.cdc.gov/child-passenger-safety/prevention/index.html .
 * - Người cao tuổi dễ ngã vì thăng bằng, sức chân, mắt kém dần; tập thăng bằng và sức chân giúp giảm ngã: WHO, Falls (2026-10-21), https://www.who.int/news-room/fact-sheets/detail/falls . Đèn trên lối ra nhà tắm, tay vịn cạnh bồn cầu và chỗ tắm,
 *   bỏ thảm rời, dép vừa chân đế bám: MedlinePlus (2026-04-09), https://medlineplus.gov/ency/patientinstructions/000052.htm ; CDC (2026-01-27), https://www.cdc.gov/falls/prevention/index.html .
 * - Chóng mặt: ngồi xuống ngay, đứng dậy chậm, bật đèn khi dậy đêm; cấp cứu khi kèm nhìn đôi, nói khó, yếu tay chân: NHS, Vertigo (2023-05-02), https://www.nhs.uk/conditions/vertigo/ ;
 *   cấp cứu khi va đầu, co giật, đau ngực, ngất, yếu tay chân, đổi thị lực hay giọng nói; hoa mắt khi đứng dậy thì đứng lên từ từ: MedlinePlus (2025-04-01), https://medlineplus.gov/ency/article/003093.htm .
 * Khác nhau giữa các nguồn: miếng dán chống say ở Anh dùng cho trẻ trên 10 tuổi, CDC Mỹ khuyên tránh cho trẻ em. Bài không nêu tên hay liều thuốc nào, chỉ dạy hỏi bác sĩ hoặc dược sĩ. NHS nói ngồi ghế trước ô tô; với trẻ nhỏ bài theo luật Việt Nam.
 * Tên và chuyện trong bài là giả sử. Hình vẽ để hiểu, không theo tỉ lệ thật. Bài không thay bác sĩ. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-balance/report-lab'].model.draw, SC = D.SCENE;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', OCHRE = '#854d0e', SKIN = '#f5d0b0', NB = '\u00a0';
  function nb(s) { return s.replace(/(\d) (m|km\/h|giây|phút|giờ|tuổi|seconds|minutes)(?![a-zà-ỹ])/g, '$1' + NB + '$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function box(x, y, w, h, r, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2.5"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  function turn(deg, art) { return '<g transform="rotate(' + deg + ')">' + art + '</g>'; }
  function no(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), '#dc2626', 7); }

  /** One loop cut open, centre 0,0. bend: which way the hair leans (px at its tip); ring: the loop turns; fluid: the fluid runs. */
  function loop(bend, ring, fluid) {
    var i, a, s = '<circle cx="0" cy="0" r="56" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/><circle cx="0" cy="0" r="26" fill="#ffffff" stroke="' + BLUE + '" stroke-width="4"/>';
    for (i = 0; i < 9; i++) { a = (-60 + i * 37) * Math.PI / 180; if (Math.abs(Math.sin(a) - 1) > 0.12) s += '<circle cx="' + (41 * Math.cos(a)).toFixed(1) + '" cy="' + (41 * Math.sin(a)).toFixed(1) + '" r="3.5" fill="#60a5fa" stroke="#2563eb" stroke-width="1"/>'; }
    s += '<path class="hair" data-bend="' + bend + '" d="M-5,55 Q-4,42 ' + (bend - 5) + ',31 M5,55 Q6,42 ' + (bend + 5) + ',31" fill="none" stroke="#b45309" stroke-width="5" stroke-linecap="round"/>';
    if (ring) s += path('M-46,-54 Q0,-88 46,-54 M30,-58 L48,-52 L46,-72', INK, 5);
    if (fluid) s += path('M-24,-33 Q0,-50 24,-33 M10,-34 L26,-31 L24,-47', '#0369a1', 5);
    return s;
  }
  /** One small sac: hairs from the floor, a layer with grains on top; the layer slides to the low side when tilted. */
  function sac(slide) {
    var i, s = shape('M-52,30 Q-60,-34 0,-36 Q60,-34 52,30 Z', '#fef3c7', '#d97706', 4);
    for (i = -2; i <= 2; i++) s += path('M' + i * 18 + ',29 Q' + (i * 18) + ',16 ' + (i * 18 + slide) + ',8', '#b45309', 4);
    s += '<path class="grains" data-slide="' + slide + '" d="M' + (slide - 44) + ',8 H' + (slide + 44) + ' V-3 H' + (slide - 44) + ' Z" fill="#fcd34d" stroke="#b45309" stroke-width="2"/>';
    for (i = -3; i <= 3; i++) s += dot(i * 12 + slide, -8, 4.5, '#ffffff', '#57534e');
    return s;
  }
  function brain() { return shape('M-40,16 Q-56,0 -42,-16 Q-38,-36 -14,-34 Q2,-44 18,-34 Q42,-32 42,-10 Q54,6 38,20 Q20,30 4,24 Q-18,34 -40,16 Z', '#fbcfe8', '#be185d', 3) + path('M-24,-20 Q-10,-28 -4,-14 Q2,0 14,-16 M-30,2 Q-14,-8 -4,6 Q6,20 24,0', '#be185d', 3); }
  function foot() { return shape('M-12,-30 H10 V4 Q30,10 36,22 H-14 Z', SKIN) + path('M-24,30 H44', '#94a3b8', 5); }
  function elder(x, y) { return dot(x, y - 50, 18, SKIN) + path('M' + (x - 17) + ',' + (y - 54) + ' Q' + x + ',' + (y - 78) + ' ' + (x + 17) + ',' + (y - 54), '#cbd5e1', 9) + shape('M' + (x - 17) + ',' + (y - 30) + ' H' + (x + 15) + ' L' + (x + 20) + ',' + (y + 26) + ' H' + (x - 20) + ' Z', '#c4b5fd') + path('M' + (x - 8) + ',' + (y + 28) + ' V' + (y + 58) + ' M' + (x + 8) + ',' + (y + 28) + ' V' + (y + 58), LINE, 9); }
  function lamp() { return box(-17, -24, 34, 40, 9, '#fde68a', '#b45309') + path('M-7,16 V28 M7,16 V28', LINE, 4) + path('M-30,-28 L-40,-36 M0,-36 V-48 M30,-28 L40,-36 M-34,0 H-46 M34,0 H46', '#d97706', 4); }
  function phone() { return box(-18, -32, 36, 64, 6, '#1e293b') + box(-13, -24, 26, 44, 2, '#7dd3fc'); }

  /* Hook: a car on a mountain pass, two children behind the windows. */
  var figHook = card(shape('M0,120 L70,40 L130,96 L210,24 L300,104 L350,60 L400,110 V214 H0 Z', '#bbf7d0', '#86efac') + path('M0,196 H400', '#94a3b8', 26) +
    shape('M34,176 V116 Q36,100 54,96 L92,46 Q98,38 110,38 H292 Q306,38 312,48 L336,98 Q366,102 368,126 V176 Z', '#fca5a5') + shape('M104,54 H196 V104 H74 Z', '#e0f2fe') + shape('M210,54 H288 L312,104 H210 Z', '#e0f2fe') +
    put(148, 84, 0.52, D.face(path('M-18,2 h12 M6,2 h12 M-9,24 Q0,16 9,24', INK, 3))) + shape('M126,104 L147,96 L168,104 V122 L147,114 L126,122 Z', '#ffffff') + put(254, 80, 0.52, D.face(D.OPEN)) + dot(98, 178, 22, '#475569', INK) + dot(304, 178, 22, '#475569', INK) + dot(98, 178, 8, '#cbd5e1') + dot(304, 178, 8, '#cbd5e1') + same(148, 138, 'Na') + lab(256, 138, 'Tí', 'Ti'), 214);
  var figEar = card(put(78, 98, 1.5, D.face(D.OPEN)) + dot(121, 104, 10, '#ffffff', INK) + path('M129,96 L196,42 M129,112 L196,150', '#94a3b8', 2.5) + put(244, 118, 1, D.ear()) + path('M284,66 L300,56', LINE, 2) + lab(316, 26, 'ba ống vòng', 'three loops', BLUE) + lab(252, 198, 'hai túi nhỏ', 'two small sacs', OCHRE) + path('M262,154 L258,172', LINE, 2), 236);
  var figLoop = card(put(100, 98, 1, loop(0)) + put(300, 98, 1, loop(17, true)) + lab(100, 190, 'đầu yên', 'head still') + lab(300, 190, 'vừa xoay', 'just turned', BLUE), 226);
  var figSac = card(put(100, 76, 1.05, sac(0)) + put(300, 76, 1.05, turn(26, sac(13))) + lab(100, 160, 'đầu thẳng', 'head upright') + lab(300, 160, 'đầu nghiêng', 'head tilted', OCHRE), 196);
  var figThree = card(put(64, 48, 0.95, D.eye()) + put(64, 128, 0.8, D.earOut()) + put(62, 214, 0.85, foot()) + lab(110, 56, 'mắt', 'eyes', BLUE, 'start') + lab(110, 136, 'tai trong', 'inner ear', OCHRE, 'start') + lab(110, 214, 'da, cơ, khớp', 'skin, muscles', GREEN, 'start') +
    S.arrow(166, 54, 270, 100, BLUE) + S.arrow(243, 128, 272, 128, OCHRE) + S.arrow(250, 190, 280, 162, GREEN) + put(326, 124, 1.05, brain()) + lab(326, 192, 'não', 'brain', '#9d174d'), 250);
  var figClash = card(put(56, 52, 0.95, D.eye()) + put(122, 52, 0.95, D.report(false)) + put(56, 138, 0.9, D.earOut()) + put(126, 138, 0.95, D.report(true)) + S.arrow(172, 58, 232, 84, LINE) + S.arrow(172, 134, 232, 112, LINE) + put(300, 98, 1.25, brain()) + path('M296,18 L284,40 H304 L292,62', '#dc2626', 6) + lab(130, 214, 'hai tin khác nhau', 'two stories', RED) + lab(300, 168, 'nôn nao', 'feeling sick', RED), 246);
  var figAfter = card(put(98, 100, 1.05, loop(-17, false, true)) + '<g fill="none">' + put(296, 92, 1, shape('M-56,-44 H56 V48 H-56 Z', '#f1f5f9') + shape('M-34,-26 H-4 V6 H-34 Z', '#bae6fd') + shape('M14,-20 H40 V48 H14 Z', '#fcd34d') + path('M-76,-26 Q-88,4 -72,34 M-84,22 L-71,36 L-64,18 M76,34 Q88,4 72,-26 M84,-14 L71,-28 L64,-10', '#7c3aed', 5)) + '</g>' + lab(97, 192, 'dịch còn chạy', 'fluid runs on', BLUE) + lab(296, 192, 'phòng như xoay', 'seems to turn', '#6d28d9'), 228);
  var figSeat = card(shape('M196,150 L270,86 L318,124 L364,74 L400,104 V170 H196 Z', '#bbf7d0', '#86efac') + path('M0,170 H400', '#94a3b8', 6) + shape('M8,146 V34 Q8,24 18,24 H176 Q190,24 194,44 L200,104 V146 Z', '#fde68a') + [20, 66].map(function (x) { return box(x, 40, 36, 46, 4, '#e0f2fe'); }).join('') + shape('M112,40 H176 L186,92 H112 Z', '#e0f2fe') + put(140, 68, 0.5, D.face(D.OPEN)) + dot(48, 148, 18, '#475569', INK) + dot(158, 148, 18, '#475569', INK) + path('M192,66 H336', BLUE, 4, ' stroke-dasharray="4 10"') + path('M326,56 L340,66 L326,76', BLUE, 4) + lab(100, 200, 'hàng ghế đầu', 'front row', GREEN) + lab(300, 200, 'nhìn thật xa', 'look far away', BLUE), 234);
  var figStow = card(put(46, 72, 0.95, phone()) + put(98, 78, 0.8, shape('M-34,-20 L0,-30 L34,-20 V24 L0,14 L-34,24 Z', '#ffffff') + path('M0,-30 V14', LINE, 3)) + no(70, 74, 34) + path('M154,56 H214 Q232,56 230,42 Q222,30 212,42 M154,76 H240 M154,96 H210 Q228,96 226,110 Q218,120 210,110', '#0284c7', 6) + put(328, 76, 1, dot(0, 0, 36, '#ffffff', INK) + path('M0,-22 V0 H16', INK, 5)) + lab(70, 152, 'cất đi', 'put away', RED) + lab(198, 152, 'gió mát', 'fresh air', BLUE) + lab(328, 152, 'nghỉ', 'rest', GREEN), 186);
  function standing(x, y, k, shirt) { return put(x, y, k, dot(0, -54, 19, '#e8b98d') + dot(-6, -56, 1.5, INK, INK) + dot(6, -56, 1.5, INK, INK) + path('M-6,-46 Q0,-42 6,-46', INK, 2.5) + shape('M-17,-33 H17 V22 H-17 Z', shirt) + path('M-8,24 V62 M8,24 V62', LINE, 11)); }
  var figMed = card(standing(76, 84, 1, '#fde68a') + box(140, 56, 74, 50, 6, '#ffffff') + [156, 177, 198].map(function (x) { return dot(x, 70, 6, '#f9a8d4', '#be185d') + dot(x, 92, 6, '#f9a8d4', '#be185d'); }).join('') + S.arrow(108, 80, 134, 80, LINE) + S.arrow(222, 80, 262, 80, LINE) + standing(318, 84, 1, '#ffffff') + path('M318,56 V80 M306,68 H330', GREEN, 6) + lab(90, 184, 'người lớn', 'an adult') + lab(290, 184, 'bác sĩ, dược sĩ', 'doctor, pharmacist', GREEN), 220);
  function fade(x, y, art) { return put(x, y, 0.72, art) + path('M' + (x + 34) + ',' + (y - 14) + ' V' + (y + 14) + ' M' + (x + 24) + ',' + (y + 5) + ' L' + (x + 34) + ',' + (y + 16) + ' L' + (x + 44) + ',' + (y + 5), '#dc2626', 5); }
  var figOlder = card(elder(92, 88) + path('M118,72 L130,146', '#a16207', 6) + fade(196, 44, D.eye()) + fade(290, 46, D.earOut()) + fade(236, 122, foot()) + lab(92, 184, 'ông bà', 'grandparents') + lab(262, 184, 'kém dần', 'getting weaker', RED), 220);
  var figHome = card(put(70, 74, 1, lamp()) + path('M156,40 V112 M156,52 H176 M156,100 H176', '#64748b', 8) + path('M178,46 V106', '#0369a1', 11) + shape('M206,96 H244 V84 H256 V96 Q256,122 238,122 H222 Q206,120 206,96 Z', '#ffffff') + shape('M290,96 Q296,62 330,70 Q372,82 374,100 Q374,112 360,112 H300 Q290,110 290,96 Z', '#fda4af') + path('M314,74 Q330,94 350,80', '#be185d', 6) + lab(70, 152, 'đèn ngủ', 'night light', OCHRE) + lab(202, 152, 'tay vịn', 'grab bar', BLUE) + lab(332, 152, 'dép vừa', 'good fit', '#9d174d'), 188);
  var figSit = card(put(120, 80, 1.05, D.sit(D.face(D.SHUT))) + path('M208,64 Q230,40 250,62 Q270,84 292,62 M208,92 Q230,68 250,90 Q270,112 292,90', '#7c3aed', 5) + path('M340,40 V124 M322,106 L340,126 L358,106', GREEN, 7) + lab(120, 170, 'ngồi xuống ngay', 'sit down at once', GREEN), 204);
  var figSummary = card(put(66, 56, 0.9, D.eye()) + put(66, 124, 0.7, D.earOut()) + put(64, 190, 0.7, foot()) + S.arrow(108, 60, 196, 104, BLUE) + S.arrow(108, 126, 190, 126, OCHRE) + S.arrow(108, 188, 196, 150, GREEN) + put(252, 126, 1.15, brain()) + lab(270, 32, 'não ghép các tin', 'the brain compares', '#9d174d') + lab(262, 198, 'tin chọi nhau: say', 'clash: sickness', RED) +
    path('M20,226 H380', '#94a3b8', 2) + put(84, 284, 0.72, SC.road) + put(214, 294, 0.8, phone()) + no(214, 294, 30) + put(330, 290, 0.9, lamp()) + lab(84, 372, 'nhìn xa', 'look far', BLUE) + lab(214, 372, 'cất máy', 'no phone', RED) + lab(330, 372, 'đủ sáng', 'good light', OCHRE), 404);

  /* p1: speed of a bus on a straight road (made up). 6 px a second, 3 px a km/h. */
  var RIDE = [[0, 0], [10, 40], [25, 40], [30, 20], [45, 20], [50, 0]];
  function gx(t) { return 66 + 6 * t; }
  function gy(v) { return 190 - 3.4 * v; }
  var figRide = card(path('M66,30 V190 H384', INK, 3) + [20, 40].map(function (v) { return path('M60,' + gy(v) + ' H66', INK, 3) + same(38, gy(v) + 8, String(v)); }).join('') + [5, 10, 15, 20, 25, 30, 35, 40, 45, 50].map(function (t) { return path('M' + gx(t) + ',190 V' + (t % 10 ? 195 : 199), INK, 3) + (t % 10 ? '' : same(gx(t), 222, String(t))); }).join('') +
    [10, 25, 30, 45].map(function (t) { return path('M' + gx(t) + ',184 V' + (gy(RIDE.filter(function (p) { return p[0] === t; })[0][1]) + 8), '#94a3b8', 2, ' stroke-dasharray="4 7"'); }).join('') +
    '<path class="ride" d="M' + RIDE.map(function (p) { return gx(p[0]) + ',' + gy(p[1]); }).join(' L') + '" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-linejoin="round"/>' + lab(150, 24, 'tốc độ (km/h)', 'speed (km/h)') + lab(230, 250, 'thời gian (giây)', 'time (seconds)'), 284);
  /* p2: cockpit in cloud, turn dial leaning left. */
  var figCloud = card(shape('M20,14 H380 V104 H20 Z', '#e2e8f0') + ['M30,60 Q60,30 90,56 Q124,28 150,62 Q180,40 204,66', 'M196,46 Q226,22 254,48 Q288,26 312,52 Q340,36 368,58', 'M60,90 Q100,70 140,90 Q180,110 230,88 Q280,66 330,92'].map(function (d) { return path(d, '#ffffff', 12); }).join('') + path('M200,14 V104', LINE, 6) + shape('M8,108 H392 V222 H8 Z', '#475569') + '<circle cx="112" cy="160" r="42" fill="#0f172a" stroke="#cbd5e1" stroke-width="4"/>' +
    '<g transform="translate(112 160)">' + turn(-22, path('M-28,0 H28 M0,0 V-14', '#fde047', 6)) + '</g>' + path('M80,176 L74,180 M144,176 L150,180', '#cbd5e1', 4) + box(172, 116, 208, 98, 8, '#ffffff', '#cbd5e1') + S.t(276, 144, 'đồng hồ báo', 'the dial says', { size: 22, weight: 700, fill: INK }) + S.t(276, 188, 'rẽ trái', 'left turn', { size: 22, weight: 700, fill: BLUE }), 236);
  /* p4: a boat from the side; four places. */
  var figBoat = card(shape('M22,104 H366 L330,176 H58 Z', '#fca5a5') + shape('M96,52 H270 V104 H96 Z', '#ffffff') + [112, 158, 204].map(function (x) { return box(x, 64, 34, 22, 3, '#bae6fd'); }).join('') + path('M8,186 Q28,172 48,186 Q68,200 88,186 Q108,172 128,186 Q148,200 168,186 Q188,172 208,186 Q228,200 248,186 Q268,172 288,186 Q308,200 328,186 Q348,172 368,186 Q388,200 392,184', '#0284c7', 7) +
    [['A', 338, 82], ['B', 183, 30], ['C', 48, 82], ['D', 292, 140]].map(function (p) { return '<circle cx="' + p[1] + '" cy="' + p[2] + '" r="19" fill="#ffffff" stroke="' + INK + '" stroke-width="2.5"/>' + same(p[1], p[2] + 8, p[0], INK, 24); }).join('') + lab(340, 30, 'mũi', 'bow') + lab(48, 30, 'đuôi', 'stern'), 204);

  var altEar = q('Đầu một bạn, phần sâu trong tai được phóng to: ba ống vòng màu xanh và hai túi nhỏ màu vàng.', 'A child’s head with the deep part of the ear enlarged: three blue loops and two small yellow sacs.');
  var altThree = q('Mắt, tai trong và bàn chân cùng gửi mũi tên tới não.', 'The eyes, the inner ear and a foot all send arrows to the brain.');
  var altClash = q('Mắt báo đứng yên, tai báo đang động. Hai mũi tên tới não, trên não có tia chớp đỏ.', 'The eyes say still, the ear says moving. Two arrows reach the brain, with a red flash above it.');
  var altAfter = q('Ống vòng đã đứng yên, chất lỏng bên trong còn chạy và đẩy sợi lông ngả đi. Bên cạnh, căn phòng như đang xoay.', 'The loop has stopped, the fluid inside still runs and bends the hairs. Beside it the room seems to turn.');
  var altSeat = q('Xe khách nhìn từ bên hông. Một bạn ngồi hàng đầu, nhìn ra dãy núi xa.', 'A coach from the side. A child in the front row looks out at far mountains.');
  var altStow = q('Điện thoại và quyển sách bị gạch chéo, luồng gió, chiếc đồng hồ.', 'A phone and a book crossed out, a breeze, a clock.');
  var altHome = q('Một đèn ngủ, một thanh tay vịn cạnh bồn cầu, một chiếc dép ôm chân.', 'A night light, a grab bar beside a toilet, a well-fitting slipper.');
  var altMed = q('Một người lớn cầm vỉ thuốc hỏi người mặc áo trắng có dấu cộng xanh.', 'An adult with a pack of tablets asks a person in white with a green cross.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-balance',
    version: 1,
    minutes: 30,
    summary: q('Nhắm mắt lại, con vẫn biết mình đang nghiêng. Tin ấy từ đâu tới não, và biết rồi thì đi xe, đi đêm dễ chịu hơn thế nào?', 'With your eyes shut you still know you are leaning. Where does that news come from, and how can it make travel and night walks easier?'),
    terms: [q('tiền đình (phần giữ thăng bằng trong tai)', 'vestibular system (the balance part of the ear)'), q('ống vòng', 'balance loop'), q('chóng mặt', 'dizziness')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh viện ĐKQT Vinmec', verified: '2026-12-26', title: q('Vì sao bị say xe? Ai dễ say tàu xe?', 'Why do people get travel sick, and who gets it most? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=dYuF67ol4WA' },
      { kind: 'video', lang: 'vi', source: 'Cục Dân số, Bộ Y tế', verified: '2026-12-26', title: q('Phòng ngừa té ngã ở người cao tuổi', 'Preventing falls in older people (Vietnamese)'), url: 'https://www.youtube.com/watch?v=2AN6gn5Vw0k' },
      { kind: 'video', lang: 'en', source: 'Visible Body', verified: '2026-12-26', title: q('Tai giúp con giữ thăng bằng thế nào (tiếng Anh)', 'How Your Ears Help You Keep Your Balance'), url: 'https://www.youtube.com/watch?v=P0LmIcblG5Y' }
    ],
    steps: {
      hook: {
        scenario: q('Ô tô đang qua đèo, cua nối cua. Na ngồi sau đọc truyện tranh, được nửa quyển thì mặt tái, vã mồ hôi, buồn nôn. Anh Tí ngồi cạnh, sáng nay cũng ăn bánh mì như Na, vẫn vừa ngắm núi vừa hát.', 'The car is crossing a mountain pass, bend after bend. In the back, Na reads a comic. Halfway through, Na turns pale, sweaty and sick. Na’s brother Ti, who had the same bread for breakfast, is looking at the mountains and singing.'),
        prompt: q('Theo con, cơn nôn nao của Na bắt đầu từ đâu?', 'Where do you think Na’s sick feeling starts?'),
        figure: { svg: figHook, alt: q('Ô tô trên đường đèo. Na cúi đọc truyện, mặt mệt. Tí nhìn ra ngoài, tươi tỉnh.', 'A car on a mountain road. Na looks down at a comic, unwell. Ti looks out, cheerful.') },
        options: [
          { text: q('Từ bụng, vì xe xóc làm bánh mì nhào lên', 'In the stomach, as the bumps shake the bread about') },
          { text: q('Từ mũi, vì trong xe nồng mùi máy lạnh', 'In the nose, because of the air-conditioner smell') },
          { text: q('Từ não, vì não nhận tin lạ về chuyển động', 'In the brain, as it gets odd news about moving') }
        ],
        answer: 2,
        reveal: q('Các nhà khoa học cho rằng cơn say bắt đầu từ não. Bụng no quá hay mùi khó chịu có thể làm mệt thêm, nhưng tin lạ về chuyển động mới là chuyện chính. Tin ấy do ai gửi, và lạ ở chỗ nào?', 'Scientists think travel sickness starts in the brain. A very full stomach or a bad smell can make it worse, but odd news about moving is the main thing. Who sends that news, and what is odd about it?')
      },
      explore: {
        intro: q('Các chuyện dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The stories below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-balance/report-lab',
        tasks: [
          { id: 'b8bl-t1', auto: true, text: q('Mở Phần nào báo tin? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which part reports? Get 4 cases right on the first guess.') },
          { id: 'b8bl-t2', auto: true, text: q('Mở Mắt và tai có khớp không? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Do eyes and ear agree? Get 4 cases right on the first guess.') },
          { id: 'b8bl-t3', auto: false, text: q('Ngồi trên ghế, nhắm mắt, ngả đầu thật chậm về một vai. Không nhìn mà con có biết đầu đang nghiêng không? Thử xong thì đánh dấu.', 'Sit on a chair, shut your eyes and slowly tip your head to one shoulder. Can you tell it is tilted without looking? Tick when you have tried.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ai báo tin cho não?', 'Who reports to the brain?'),
            items: [
              { svg: figEar, alt: altEar, text: q('Sâu trong tai có phần lo giữ thăng bằng, gọi là tiền đình. Phần này gồm ba ống vòng và hai túi nhỏ.', 'Deep in the ear is a part that looks after balance, the vestibular system. It has three loops and two small sacs.') },
              { svg: figLoop, alt: q('Hai ống vòng. Lúc đầu yên, sợi lông đứng thẳng. Lúc vừa xoay, chất lỏng tụt lại làm sợi lông ngả.', 'Two loops. With the head still the hairs stand straight. When it has just turned, the fluid lags and the hairs lean.'), text: q('Ống vòng chứa chất lỏng. Đầu vừa xoay thì ống xoay theo, chất lỏng tụt lại, làm các sợi lông nhỏ ngả đi.', 'The loops hold fluid. When the head starts to turn, the loop goes too, the fluid lags behind and tiny hairs lean over.') },
              { svg: figSac, alt: q('Hai túi nhỏ có sợi lông đội một lớp hạt. Đầu nghiêng thì lớp hạt trượt về phía thấp.', 'Two small sacs with hairs under a layer of grains. When the head tilts, the layer slides to the low side.'), text: q('Trong túi nhỏ có một lớp hạt nằm trên các sợi lông. Đầu nghiêng, xe nhanh lên hay chậm lại thì lớp hạt trượt.', 'In the sacs a layer of grains lies on hairs. It slides when the head tilts, or when a car speeds up or slows down.') },
              { svg: figThree, alt: altThree, text: q('Mắt cũng gửi tin về não. Da, cơ, khớp cũng vậy. Não ghép các tin để biết con đang nghiêng hay đang đi.', 'The eyes send news too, and so do skin, muscles and joints. The brain puts it together to know if you lean or move.') },
              { svg: figClash, alt: altClash, text: q('Đọc truyện trên xe, mắt thấy trang sách nằm yên, tai trong báo xe đang lắc. Tin chọi nhau, nhiều người nôn nao.', 'Read in a car and your eyes see a still page while the inner ear reports swaying. The news clashes, and many people feel sick.') },
              { svg: figAfter, alt: altAfter, text: q('Đang xoay mà dừng thì ống đứng yên ngay, chất lỏng còn chạy thêm. Vì vậy căn phòng như đang xoay.', 'Stop after spinning and the loop halts at once, but the fluid runs on. That is why the room seems to turn.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Tin chọi nhau là cách giải thích say xe được nhiều nhà khoa học theo nhất. Hay say nhất là trẻ khoảng 7 đến 12 tuổi.', 'Clashing news is the explanation of travel sickness most scientists accept. Children of about 7 to 12 get it most.') },
          { type: 'callout', kind: 'myth', text: q('Say xe là do yếu đuối, làm nũng? Không. Người khoẻ mạnh cũng say được. Đừng trêu, hãy giúp bạn dễ chịu hơn.', 'Is travel sickness a sign of weakness or fuss? No. Healthy people get it too. Do not tease; help your friend feel better.') },
          { type: 'check', question: mc('b8bl-c1', 'explain',
            q('An nhắm mắt đi thang máy lên tầng 20. Thang nhanh dần, rồi lên đều, rồi chậm dần tới lúc dừng. Lúc nào An khó biết mình đang đi lên nhất?', 'An rides a lift up to floor 20 with both eyes shut. It speeds up, rises steadily, then slows to a stop. When is it hardest for An to tell that the lift is going up?'), [
              [q('Lúc thang vừa rời tầng dưới, đang nhanh dần', 'Just after leaving, as it speeds up'), q('Nhớ lại lúc thang vừa chạy, con có thấy người nặng hơn không?', 'Think of a lift that has just started. Did you feel heavier?')],
              [q('Lúc thang sắp tới nơi, đang chậm dần', 'Just before arriving, as it slows down'), q('Thang chậm lại thì lớp hạt trong túi nhỏ có nằm yên không?', 'When the lift slows, does the layer of grains stay still?')],
              [q('Lúc ở giữa, khi thang lên đều', 'In the middle, as it rises steadily'), q('Nhanh chậm không đổi thì lớp hạt không trượt.', 'With no change of speed, the grains do not slide.'), true],
              [q('Lúc nào cũng khó như nhau', 'It is equally hard all the way'), q('Con so từng đoạn xem đoạn nào có gì thay đổi.', 'Compare the parts. In which one does something change?')]
            ], q('Tai trong chỉ báo khi có thay đổi. Ngồi trên xe chạy êm, thẳng, đều cũng thế, nhắm mắt lại con thấy như đang ngồi ở nhà.', 'The inner ear reports changes only. A smooth, straight, steady car ride is the same: with your eyes shut it feels like sitting at home.')) },
          {
            type: 'chain',
            title: q('Bớt say, khó ngã', 'Less sickness, fewer falls'),
            items: [
              { svg: figSeat, alt: altSeat, text: q('Con chọn chỗ ít lắc, thấy rõ đường, như hàng ghế đầu xe khách. Cài dây rồi nhìn thật xa về phía trước.', 'Pick a seat that sways little and shows the road, like the front row of a coach. Buckle up and look far ahead.') },
              { svg: figStow, alt: altStow, text: q('Cất truyện, cất điện thoại. Cho gió mát vào xe, thở chậm. Đường dài thì xin dừng nghỉ giữa chừng.', 'Put away comics and phones. Let in fresh air and breathe slowly. On a long trip, ask for a break.') },
              { svg: figMed, alt: altMed, text: q('Muốn dùng thuốc say xe thì người lớn hỏi bác sĩ hoặc dược sĩ trước. Con không tự mua, tự uống.', 'If you need travel sickness medicine, an adult asks a doctor or pharmacist first. Never buy or take it yourself.') },
              { svg: figOlder, alt: q('Một cụ già chống gậy. Bên cạnh là mắt, tai và bàn chân, cái nào cũng có mũi tên đi xuống.', 'An old person with a stick. Beside are an eye, an ear and a foot, each with an arrow pointing down.'), text: q('Càng lớn tuổi, mắt, tai trong và sức chân càng kém dần. Vì vậy ông bà dễ ngã và dễ bị thương nặng.', 'With age, eyes, inner ears and leg strength get weaker. So grandparents fall more easily, and a fall can hurt them badly.') },
              { svg: figHome, alt: altHome, text: q('Đèn ngủ, tay vịn trong nhà tắm, dép vừa chân giúp ông bà khó ngã hơn. Tập chân và tập thăng bằng cũng tốt.', 'Night lights, grab bars in the bathroom and slippers that fit help prevent falls. Leg and balance exercises help too.') },
              { svg: figSit, alt: q('Một bạn nhắm mắt ngồi yên trên ghế.', 'A child sits still on a sofa with eyes shut.'), text: q('Thấy chóng mặt thì con ngồi xuống ngay cho khỏi ngã. Hết hẳn rồi mới đứng lên, thật chậm.', 'If you feel dizzy, sit down at once so you do not fall. Stand up only when it has passed, and slowly.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Chóng mặt mà nói khó, nhìn mờ, yếu tay chân, ngất, hay sau cú va đầu: gọi 115 ngay. Hay bị lại thì phải đi khám.', 'Dizzy with trouble speaking, blurred sight, weak limbs, fainting, or after a head knock: call 115 now. If it keeps coming back, see a doctor.') },
          { type: 'callout', kind: 'myth', text: q('Đã say xe là say suốt đời? Không hẳn. Nhiều người lớn lên thì bớt say, đi xe nhiều cũng có thể quen dần.', 'Once travel sick, always travel sick? Not really. Many people grow out of it, and frequent trips can help you get used to it.') },
          { type: 'check', question: mc('b8bl-c2', 'real-world',
            q('Nhà Bi đi qua đèo. Bi 6 tuổi, cao 1,15 m, hay say xe. Luật cấm trẻ dưới 10 tuổi và thấp hơn 1,35 m ngồi cạnh người lái. Xếp thế nào?', 'Bi is 6, 1.15 m tall and often car sick. The law bans children under 10 and shorter than 1.35 m from the seat beside the driver. The family crosses a pass today. What is best?'), [
              [q('Bi ngồi cạnh người lái đúng đoạn đèo thôi', 'Bi sits beside the driver just for the pass'), q('Đoạn đèo nhiều cua có an toàn hơn đoạn khác không?', 'Is a pass full of bends safer than other roads?')],
              [q('Bi ngồi ghế trẻ em ở hàng sau, nhìn ra đường phía trước', 'Bi sits in a child seat in the back, watching the road ahead'), q('Vừa đúng luật, vừa cho mắt thấy đường cong.', 'It obeys the law and lets the eyes see the bends.'), true],
              [q('Bi nằm dài ở hàng sau, tháo dây cho đỡ tức bụng', 'Bi lies along the back seat, unbuckled to ease the tummy'), q('Nếu xe phanh gấp thì cái gì giữ Bi lại?', 'If the car brakes hard, what holds Bi in place?')],
              [q('Bi ngồi hàng sau, xem phim hoạt hình cho quên say', 'Bi sits in the back, watching cartoons to forget about it'), q('Mắt Bi nhìn màn hình thì báo gì, còn tai trong báo gì?', 'What do Bi’s eyes report from a screen, and what does the inner ear report?')]
            ], q('Con chọn chỗ giữa hàng sau nếu lắp được ghế trẻ em ở đó, vì Bi dễ nhìn qua kính trước. Cả nhà có thể hát, kể chuyện cho Bi vui.', 'The middle of the back row is good if the child seat fits there, as Bi can see through the windscreen. Singing and telling stories can cheer Bi up.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Mắt, tai trong và chân gửi tin về não. Tin chọi nhau thì say. Bên dưới: nhìn xa, cất điện thoại, đủ ánh sáng.', 'Eyes, inner ear and feet send news to the brain. Clashing news makes you sick. Below: look far, phone away, enough light.') },
        keyPoints: [
          { svg: figLoop, alt: q('Sợi lông trong ống vòng ngả đi khi đầu vừa xoay.', 'Hairs in the loop lean when the head has just turned.'), text: q('Ba ống vòng nhận ra lúc đầu xoay.', 'Three loops notice the head turning.') },
          { svg: figSac, alt: q('Lớp hạt trượt về phía thấp khi đầu nghiêng.', 'The grains slide to the low side when the head tilts.'), text: q('Hai túi nhỏ nhận ra nghiêng, nhanh lên, chậm lại.', 'Two sacs notice tilting, speeding up and slowing down.') },
          { svg: figClash, alt: altClash, text: q('Mắt và tai báo khác nhau thì dễ say.', 'When eyes and ear disagree, people easily feel sick.') },
          { svg: figSeat, alt: altSeat, text: q('Ngồi chỗ ít lắc, nhìn xa, cất sách và điện thoại.', 'Sit where it sways least, look far, put books and phones away.') },
          { svg: figMed, alt: altMed, text: q('Thuốc say xe phải hỏi bác sĩ hoặc dược sĩ.', 'Ask a doctor or pharmacist about travel sickness medicine.') },
          { svg: figHome, alt: altHome, text: q('Đủ sáng, có chỗ bám thì ông bà khó ngã.', 'Good light and something to hold help prevent falls.') }
        ],
        links: [
          { lesson: 'b8-nerves-senses', note: q('Tin từ mắt và tai chạy theo dây thần kinh nào để về tới não.', 'Which nerves carry news from the eyes and ears to the brain.') },
          { lesson: 'p7-speed', note: q('Đọc đồ thị xem xe đang chạy đều, đang nhanh lên hay đứng yên.', 'Read a graph to see if a car is steady, speeding up or standing still.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8bl-p1', type: 'numeric', kind: 'compute',
            prompt: q('Đồ thị cho biết tốc độ một xe buýt chạy trên đường thẳng, phẳng (số liệu giả sử). Trong 50 giây ấy, hai túi nhỏ trong tai hành khách báo xe nhanh lên hay chậm lại tổng cộng mấy giây?', 'The graph shows the speed of a bus on a straight, flat road (made-up data). During these 50 seconds, for how many seconds in total do the two small sacs report speeding up or slowing down?'),
            figure: { svg: figRide, alt: q('Đồ thị tốc độ. Từ 0 tới 10 giây đường đi lên, tới 25 giây nằm ngang, tới 30 giây đi xuống, tới 45 giây nằm ngang, tới 50 giây xuống tới 0.', 'Speed graph. From 0 to 10 seconds the line rises, to 25 it is flat, to 30 it falls, to 45 it is flat, to 50 it falls to zero.') },
            answer: 20, tolerance: 0, unit: { vi: 'giây', en: 'seconds' },
            commonErrors: [
              { value: 50, feedback: q('Đó là cả chuyến đi. Có đoạn nào xe chạy đều không?', 'That is the whole trip. Is the bus steady in some parts?') },
              { value: 30, feedback: q('Đó là các đoạn nằm ngang. Lúc ấy tốc độ có thay đổi không?', 'Those are the flat parts. Does the speed change there?') },
              { value: 10, feedback: q('Con mới tính một đoạn. Xe chậm lại thì túi nhỏ có báo không?', 'You counted only one part. Do the sacs report slowing down too?') }
            ],
            wrongFeedback: q('Con tìm những đoạn dốc của đồ thị, rồi cộng số giây của các đoạn ấy.', 'Find the sloping parts of the graph and add up their seconds.'),
            explain: q('Xe nhanh lên trong 10 giây đầu, chậm lại từ giây 25 tới 30 và từ giây 45 tới 50. Vậy 10 + 5 + 5 = 20 giây. Đường thật có ổ gà, có khúc cua nên tai trong bận hơn nhiều.', 'The bus speeds up for the first 10 seconds and slows from 25 to 30 and from 45 to 50. So 10 + 5 + 5 = 20 seconds. A real road has bumps and bends, so the ear is much busier.')
          },
          mc('b8bl-p2', 'connect',
            q('Ở bài Hệ thần kinh, con biết não dựa vào tin từ giác quan. Máy bay rẽ trái đều đã hơn một phút, ngoài cửa toàn mây. Phi công thấy như đang bay thẳng. Chuyện gì xảy ra trong ống vòng?', 'In the nervous system lesson you saw that the brain relies on the senses. A plane has turned left steadily for over a minute, inside thick cloud. It feels like flying straight. What has happened in the loops?'), [
              [q('Chất lỏng đang chạy ngược nên báo rẽ phải', 'The fluid is running backwards and reports a right turn'), q('Nếu tai báo rẽ phải thì phi công phải thấy như rẽ phải chứ?', 'If the ear reported a right turn, would it feel like flying straight?')],
              [q('Chất lỏng bị mây lạnh làm cho đông lại', 'The fluid has been frozen solid by the cold cloud'), q('Ống vòng nằm sâu trong đầu, ở đó ấm hay lạnh?', 'The loops lie deep inside the head. Is it warm or cold there?')],
              [q('Chất lỏng đứng yên từ lúc bắt đầu rẽ tới giờ', 'The fluid has stayed still since the turn began'), q('Nếu thế thì sợi lông vẫn ngả, và tai vẫn báo rẽ.', 'Then the hairs would still lean and the ear would still report a turn.')],
              [q('Chất lỏng đã chạy kịp theo ống nên lông đứng thẳng', 'The fluid has caught up, so the hairs stand straight'), q('Cả hai cùng quay đều thì không còn gì đẩy sợi lông.', 'When both turn together, nothing pushes the hairs.'), true]
            ], q('Lúc mới rẽ, tai có báo. Rẽ đều một lúc thì tin ấy tắt dần, mà ngoài cửa chẳng có gì để nhìn. Vì vậy phi công được dạy tin vào đồng hồ, không tin vào cảm giác.', 'The ear did report the start of the turn. In a long steady turn that news fades, and there is nothing to see outside. So pilots are trained to trust the dials, not their feelings.'),
            { svg: figCloud, alt: q('Buồng lái, ngoài kính toàn mây trắng. Đồng hồ báo máy bay đang rẽ trái.', 'A cockpit with only white cloud outside. A dial shows that the plane is turning left.') }),
          mc('b8bl-p3', 'find-error',
            q('Nam ngồi trên tàu hoả đang đỗ. Đoàn tàu sát bên từ từ trôi về phía sau. Nam reo: “Tàu mình chạy rồi!” Lát sau, Nam thấy sân ga vẫn ở nguyên chỗ cũ. Vì sao Nam nhầm?', 'Nam sits on a train standing at a station. The train alongside slowly slides backwards. Nam cries, “We’re off!” A moment later Nam sees the platform has not moved. Why the mistake?'), [
              [q('Mắt thấy cảnh bên cạnh trôi đi nên não tưởng mình đang đi', 'The eyes saw the scene slide past, so the brain thought Nam was moving'), q('Khi cảnh lớn trước mắt trôi đi, não dễ đoán nhầm.', 'When a large scene slides past, the brain easily guesses wrong.'), true],
              [q('Hai túi nhỏ báo nhầm là tàu của Nam đang nhanh dần lên', 'The two small sacs wrongly reported that Nam’s train was speeding up'), q('Tàu của Nam đứng yên. Có gì làm lớp hạt trượt đi không?', 'Nam’s train stood still. Would anything make the grains slide?')],
              [q('Chất lỏng trong ống vòng vẫn còn chạy từ lúc Nam lên tàu', 'The fluid in the loops was still running from when Nam got on'), q('Chất lỏng còn chạy thì thấy xoay hay thấy đi thẳng?', 'Does running fluid feel like turning or like going straight?')],
              [q('Tàu bên cạnh kéo gió làm toa của Nam lùi lại một đoạn', 'The other train’s wind pushed Nam’s carriage back a little'), q('Con đọc lại xem sân ga có dịch chỗ không.', 'Read again: did the platform shift?')]
            ], q('Lúc ấy tai trong im lặng, nhưng tàu chạy đều thì tai cũng im lặng, nên não tin theo mắt. Muốn chắc, con nhìn một vật gắn chặt xuống đất như cột sân ga.', 'The inner ear was silent, but it is silent on a steady train too, so the brain went with the eyes. To be sure, look at something fixed to the ground, such as a platform post.')),
          mc('b8bl-p4', 'real-world',
            q('Tàu ra đảo gặp sóng, mũi tàu nhấp nhô lên xuống như một đầu bập bênh. Khoa hay say sóng. Khoa nên ngồi chỗ nào trong hình?', 'A boat to an island meets waves. Its bow goes up and down like one end of a seesaw. Khoa often gets seasick. Which place in the picture should Khoa choose?'), [
              [q('Chỗ A, trên sàn ở mũi tàu', 'Place A, on deck at the bow'), q('Trên bập bênh, ngồi ở đầu hay ngồi ở giữa thì lên xuống nhiều hơn?', 'On a seesaw, who goes up and down more, someone at the end or in the middle?')],
              [q('Chỗ B, cạnh cửa sổ ở giữa tàu', 'Place B, by a window amidships'), q('Ít nhấp nhô, mà còn nhìn được ra xa.', 'It moves least, and there is a far view.'), true],
              [q('Chỗ C, trên sàn ở đuôi tàu', 'Place C, on deck at the stern'), q('Bập bênh có hai đầu. Đầu bên kia có đứng yên không?', 'A seesaw has two ends. Does the other one stay still?')],
              [q('Chỗ D, trong khoang kín dưới mũi', 'Place D, in the closed hold under the bow'), q('Trong khoang kín, mắt Khoa báo gì cho não?', 'In a closed hold, what do Khoa’s eyes report to the brain?')]
            ], q('Trên máy bay cũng vậy, chỗ ngang cánh thường ít lắc hơn hai đầu. Khoa nhìn ra đường chân trời, đừng nhìn những con sóng gần.', 'It is the same on a plane: seats by the wings usually move less than those at the ends. Khoa should look at the horizon, not at the waves close by.'),
            { svg: figBoat, alt: q('Con tàu nhìn từ bên hông. A ở mũi, B ở giữa cạnh cửa sổ, C ở đuôi, D trong khoang dưới gần mũi.', 'A boat from the side. A is at the bow, B in the middle by the windows, C at the stern, D in the hold near the bow.') }),
          mc('b8bl-p5', 'what-if',
            q('Bà Sáu bị bệnh nên hai bàn chân tê, ít cảm giác. Ban ngày bà đi vẫn vững. Nếu nửa đêm bà dậy đi vệ sinh mà không bật đèn thì sao?', 'Because of an illness, both of Mrs Sau’s feet are numb. By day she still walks steadily. What if she gets up at midnight to use the toilet without turning on a light?'), [
              [q('Bà vẫn đi vững, vì bà đã quen từng góc nhà mình', 'She still walks steadily, as she knows every corner of the house'), q('Quen nhà giúp bà nhớ đường. Còn lúc loạng choạng, tin nào giúp bà đứng lại cho vững?', 'Knowing the house helps her find the way. But if she wobbles, what news helps her steady herself?')],
              [q('Bà đi vững hơn, vì mắt nghỉ thì tai trong nhạy hơn', 'She walks more steadily, as the ear gets sharper when the eyes rest'), q('Con đếm xem ban ngày bà có mấy nguồn tin tốt, ban đêm còn mấy.', 'Count her good sources of news by day, then by night.')],
              [q('Bà dễ ngã hơn, vì gần như chỉ còn tai trong báo tin', 'She falls more easily, as almost only the inner ear still reports'), q('Ban ngày mắt đã làm thay phần việc của bàn chân.', 'By day the eyes make up for the numb feet.'), true],
              [q('Bà dễ ngã hơn, vì trong bóng tối tai trong ngừng làm việc', 'She falls more easily, as the inner ear stops working in the dark'), q('Tai trong có cần ánh sáng để biết đầu nghiêng không?', 'Does the inner ear need light to sense a tilt?')]
            ], q('Một chiếc đèn ngủ cắm dọc lối đi trả lại cho bà nguồn tin từ mắt. Bà cũng nên ngồi ở mép giường một lát rồi mới đứng dậy, và kể với bác sĩ chuyện chân tê.', 'A night light along the way gives her eyes their news back. She should also sit on the edge of the bed for a moment before standing, and tell the doctor about the numb feet.')),
          {
            id: 'b8bl-p6', type: 'classify', kind: 'real-world',
            prompt: q('Năm người đều bảo mình chóng mặt. Con chọn việc nên làm cho từng người.', 'Five people all say they feel dizzy. Choose what to do for each one.'),
            buckets: [
              { id: 'call', label: q('Gọi 115 ngay', 'Call 115 now') },
              { id: 'doctor', label: q('Hẹn đi khám', 'Book a check-up') },
              { id: 'rest', label: q('Ngồi nghỉ, theo dõi', 'Sit, rest and watch') }
            ],
            items: [
              { text: q('Bà Lý bỗng chóng mặt, nhìn một thành hai, chân trái không nhấc nổi', 'Mrs Ly is suddenly dizzy, sees double and cannot lift her left leg'), bucket: 'call', feedback: q('Con xem ngoài chóng mặt, bà còn những dấu hiệu nào. Chúng tới từ từ hay đột ngột?', 'Look at the other signs besides dizziness. Did they come slowly or suddenly?') },
              { text: q('Tuấn vừa ngã xe đạp, đầu đập xuống đường, giờ choáng váng và nôn', 'Tuan has just fallen off a bike and hit the road head first, and now feels dizzy and is vomiting'), bucket: 'call', feedback: q('Con để ý chuyện xảy ra ngay trước lúc Tuấn choáng.', 'Notice what happened just before the dizziness.') },
              { text: q('Cô Mai vẫn khoẻ, nhưng ba tháng nay tuần nào cũng có lúc thấy nhà cửa xoay', 'Ms Mai feels well, but for three months the room has seemed to spin at some point every week'), bucket: 'doctor', feedback: q('Con để ý chuyện này đã xảy ra bao nhiêu lần.', 'Notice how many times this has happened.') },
              { text: q('Vy vừa xuống ngựa gỗ quay, loạng choạng một chút rồi hết', 'Vy has just got off a merry-go-round and wobbled a little; now it has passed'), bucket: 'rest', feedback: q('Con nhớ lại chất lỏng trong ống vòng lúc vừa dừng xoay.', 'Remember the fluid in the loops just after the spinning stops.') },
              { text: q('Khoa ngồi đọc sách lâu, đứng bật dậy nên hoa mắt vài giây, trước giờ chưa bị', 'Khoa read for a long time, jumped up and saw stars for a few seconds; it has never happened before'), bucket: 'rest', feedback: q('Khoa đứng lên nhanh hay chậm, và bị trong bao lâu?', 'Did Khoa stand up fast or slowly, and how long did it last?') }
            ],
            explain: q('Bà Lý có dấu hiệu nặng tới đột ngột, Tuấn vừa va đầu, nên phải gọi 115. Cô Mai bị lặp lại nhiều lần thì cần bác sĩ tìm nguyên nhân. Vy và Khoa ngồi nghỉ, kể với bố mẹ, nếu bị lại thì đi khám.', 'Mrs Ly has sudden severe signs and Tuan has hit the head, so call 115. Ms Mai’s keeps coming back, so a doctor should look for the cause. Vy and Khoa can rest and tell a parent; if it returns, see a doctor.')
          }
        ]
      },
      apply: {
        intro: q('Ba việc thật đang chờ con quyết định.', 'Three real tasks are waiting for your decision.'),
        questions: [
          mc('b8bl-a1', 'real-world',
            q('Nhóm của Vy làm trò chơi thực tế ảo, người chơi đeo kính đi dạo trong rừng. Vy muốn ít người bị nôn nao nhất. Nhóm nên cho cảnh trong kính chạy thế nào?', 'Vy’s team is making a virtual reality game: a walk through a forest, wearing a headset. Vy wants as few players as possible to feel sick. How should the scene move?'), [
              [q('Người chơi ngồi yên trên ghế, cảnh tự lướt qua thật êm', 'The player sits still and the scene glides past smoothly'), q('Cảnh lướt êm thì mắt báo gì? Người ngồi yên thì tai báo gì?', 'What do the eyes report from a gliding scene? And the ear of someone sitting still?')],
              [q('Người chơi quay đầu xong, nửa giây sau cảnh mới quay theo', 'The player turns the head and the scene follows half a second later'), q('Trong nửa giây ấy, ống vòng đã báo xoay. Còn mắt thì sao?', 'In that half second the loops have already reported a turn. What about the eyes?')],
              [q('Người chơi đứng yên, cảnh nhún lên xuống cho giống đang đi', 'The player stands still and the scene bobs up and down like walking'), q('Cảnh nhún mà cái đầu có nhún không?', 'The scene bobs. Does the head bob too?')],
              [q('Người chơi bước tới đâu, cảnh dịch theo ngay đúng tới đó', 'The player really walks, and the scene shifts exactly in step'), q('Mắt, tai trong và chân kể cùng một chuyện.', 'Eyes, inner ear and legs all tell the same story.'), true]
            ], q('Cách này cần một chỗ trống, không có bàn ghế, và một người đứng trông vì người chơi không thấy xung quanh. Ai thấy nôn nao thì tháo kính ra nghỉ ngay.', 'This needs an empty space with no furniture, and someone to watch, because the player cannot see the room. Anyone who feels sick should take off the headset and rest at once.')),
          mc('b8bl-a2', 'find-error',
            q('Bin 4 tuổi hay say xe. Sắp đi chơi xa, chú Tư lấy vỉ thuốc say xe của mình ra: “Chú uống một viên, Bin nhỏ thì bẻ nửa viên là vừa.” Chú nhầm ở đâu?', 'Bin, aged 4, is often car sick. Before a long trip Uncle Tu takes out his own tablets: “I take one, Bin is small, so half will do.” What is wrong?'), [
              [q('Thuốc của người lớn, bẻ nhỏ ra vẫn có thể hại trẻ nhỏ', 'Medicine for adults can still harm a small child when split'), q('Có loại không dành cho trẻ nhỏ, dù chỉ uống một ít.', 'Some kinds are not for small children, even in small amounts.'), true],
              [q('Nửa viên còn ít quá, Bin hay say nên phải uống cả viên', 'Half is too little; Bin gets sick a lot, so it must be a whole one'), q('Hay say hơn thì cơ thể Bin có lớn hơn không?', 'Does getting sick more often make Bin’s body any bigger?')],
              [q('Phải chờ Bin nôn rồi mới cho uống thì mới biết là cần', 'Wait until Bin vomits, so you know the medicine is needed'), q('Đang nôn thì viên thuốc có ở lại trong bụng không?', 'Would a tablet stay down while Bin is vomiting?')],
              [q('Bin sợ thuốc đắng, chú nên trộn vào sữa cho dễ uống', 'Bin hates bitter tablets, so the uncle should mix it with milk'), q('Dễ uống hơn thì thuốc có hợp với Bin hơn không?', 'Does easier to swallow mean right for Bin?')]
            ], q('Có thuốc say xe làm trẻ nhỏ ngủ li bì hoặc bứt rứt, hoảng loạn. Bố mẹ Bin hỏi bác sĩ hay dược sĩ, nói rõ Bin mấy tuổi, nặng bao nhiêu. Trước hết cứ thử nhìn xa, hé cửa kính cho thoáng, dừng nghỉ.', 'Some travel sickness medicines make small children dangerously sleepy, or restless and panicky. Bin’s parents should ask a doctor or pharmacist and give Bin’s age and weight. First try looking far away, fresh air and breaks.')),
          {
            id: 'b8bl-a3', type: 'open', kind: 'explain',
            prompt: q('Bà ngoại 76 tuổi lên ở với nhà con. Tối bà đi vệ sinh không bật đèn vì “tốn điện”, chân mang đôi dép rộng. Bố định lắp tay vịn, bà gạt đi: “Bà còn khoẻ!” Con nói gì với bà?', 'Your grandmother, 76, has moved in. At night she goes to the toilet without a light “to save power”, in loose slippers. Dad wants to fit a grab bar, but she says, “I’m still strong!” What do you tell her?'),
            points: [
              q('Trong tối, mắt không báo tin cho não được, nên lỡ loạng choạng thì khó đứng vững lại.', 'In the dark the eyes cannot report to the brain, so a wobble is harder to correct.'),
              q('Nêu ít nhất hai việc cụ thể, như cắm đèn ngủ, đổi dép vừa chân, lắp tay vịn, dọn lối đi.', 'Name at least two real steps, such as a night light, slippers that fit, a grab bar, a clear path.'),
              q('Nói lễ phép, để bà được chọn, không làm bà thấy mình yếu.', 'Be polite, let her choose, and do not make her feel weak.')
            ],
            model: q('Bà ơi, cháu biết bà còn khoẻ. Nhưng trong tối, mắt không giúp được, lỡ hụt chân thì ai cũng khó đứng vững. Cháu cắm một chiếc đèn ngủ nhỏ nhé, tốn rất ít điện. Mai bà cháu mình đi chọn đôi dép vừa chân nhé. Còn tay vịn thì cả nhà cùng bám bà ạ, hôm nọ cháu cũng suýt trượt.', 'Grandma, I know you are strong. But in the dark our eyes can’t help, and anyone who misses a step finds it hard to stay up. Let me plug in a small night light; it uses very little power. Tomorrow I’ll go with you to choose slippers that fit. And the grab bar is for all of us. I nearly slipped the other day too.'),
            explain: q('Người lớn tuổi hay ngại bị coi là yếu. Khi cả nhà cùng dùng và bà được tự chọn, bà dễ đồng ý hơn. Nếu bà từng ngã hoặc hay chóng mặt, con nhắc bố mẹ đưa bà đi khám.', 'Older people often dislike being seen as weak. When everyone uses it and she can choose, she may agree more easily. If she has fallen before or is often dizzy, remind your parents to take her to a doctor.')
          }
        ],
        mission: q('Con đổ nước nửa cốc nhựa trong, thả vài lá trà vụn, đặt lên bàn. Hai tay xoay cốc đều một lúc rồi giữ yên lại. Nhìn xem lá trà làm gì lúc mới xoay và lúc vừa dừng, rồi kể cho bố mẹ phần nào trong tai giống chiếc cốc.', 'Half fill a clear plastic cup with water, add a few bits of tea leaf and put it on a table. Turn the cup steadily with both hands for a while, then hold it still. Watch the leaves at the start and just after the stop, and tell your parents which part of the ear is like the cup.')
      },
      review: {
        cards: [
          { id: 'b8bl-r1', front: q('Tiền đình nằm ở đâu và gồm những gì?', 'Where is the vestibular system and what is in it?'), back: q('Sâu trong tai. Ba ống vòng nhận ra lúc đầu xoay, hai túi nhỏ nhận ra nghiêng, nhanh lên, chậm lại.', 'Deep in the ear. Three loops notice turning; two small sacs notice tilting, speeding up and slowing down.') },
          { id: 'b8bl-r2', front: q('Vì sao đọc sách trên xe dễ bị say?', 'Why does reading in a car often make people sick?'), back: q('Mắt thấy trang sách đứng yên, tai trong báo xe đang lắc. Tin chọi nhau, đó là cách giải thích được nhiều người theo nhất.', 'The eyes see a still page, the inner ear reports swaying. This clash of news is the most accepted explanation.') },
          { id: 'b8bl-r3', front: q('Đang xoay mà dừng lại, sao thấy căn phòng như xoay?', 'Why does the room seem to turn after you stop spinning?'), back: q('Ống vòng đã dừng mà chất lỏng bên trong còn chạy, nên tai vẫn báo là đang xoay.', 'The loops have stopped but the fluid inside runs on, so the ear still reports turning.') },
          { id: 'b8bl-r4', front: q('Làm gì để đỡ say xe?', 'How can you ease travel sickness?'), back: q('Ngồi chỗ ít lắc, nhìn thật xa, cất sách và điện thoại, cho gió mát vào, dừng nghỉ. Thuốc thì để người lớn hỏi bác sĩ hoặc dược sĩ.', 'Sit where it sways least, look far away, put books and phones away, get fresh air, take breaks. For medicine, an adult asks a doctor or pharmacist.') },
          { id: 'b8bl-r5', front: q('Chóng mặt kèm dấu hiệu nào thì phải gọi 115?', 'Which signs with dizziness mean calling 115?'), back: q('Nói khó, nhìn mờ hay nhìn đôi, yếu tay chân, ngất, hoặc vừa bị va đầu. Chóng mặt hay lặp lại thì đi khám.', 'Trouble speaking, blurred or double sight, weak limbs, fainting, or a recent head knock. If dizziness keeps coming back, see a doctor.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
