/* Lesson: b8-diabetes — Đái tháo đường: vì sao đường trong máu cao, típ 1 khác típ 2 thế nào, giúp bạn khi hạ đường huyết ra sao (KHTN 8, Bài 38). */
/* Nguồn đã mở ngày 2026-12-26 (qua công cụ đọc trang, công cụ tóm tắt lại nội dung; quyết định của Bộ Y tế đọc thẳng các đoạn trong tệp PDF):
 * - Đái tháo đường là gì; típ 1 cần insulin mỗi ngày, chưa biết nguyên nhân, chưa phòng được; típ 2 liên quan thừa cân, ít vận động, gene; khát, tiểu nhiều; hại mắt, thận, tim, thần kinh, loét chân; thử máu; vận động, bớt đường: WHO (2026-11-11),
 *   https://www.who.int/news-room/fact-sheets/detail/diabetes .
 * - Típ 1 do hệ miễn dịch phá tế bào làm insulin, ăn uống không gây ra típ 1: CDC (xem lại 2026-09-11), https://www.cdc.gov/diabetes/about/about-type-1-diabetes.html ; NHS (2024-10-31), https://www.nhs.uk/conditions/type-1-diabetes/about-type-1-diabetes/what-is-type-1-diabetes/ .
 * - Insulin như chìa khoá; típ 2: tế bào đáp ứng kém, tuỵ làm thêm insulin rồi không theo kịp; tuổi, gia đình, cân nặng, ít vận động: CDC (2024-05-15), https://www.cdc.gov/diabetes/about/about-type-2-diabetes.html .
 * - Glucose ra nước tiểu khi đường huyết vượt khoảng 8,9–10,0 mmol/L, kéo nước theo, gây tiểu nhiều và khát; đường cao lâu ngày hại mạch máu, chân: MSD Manual (2025-12, cập nhật 2026-07),
 *   https://www.msdmanuals.com/home/hormonal-and-metabolic-disorders/diabetes-mellitus-dm-and-disorders-of-blood-sugar-metabolism/diabetes-mellitus-dm . Mắt, thận, bàn chân: MedlinePlus (2025-01-10), https://medlineplus.gov/ency/article/001214.htm .
 * - Khi đường huyết xuống, gan nhả glucose vào máu: MSD Manual (2025-12), .../hypoglycemia .
 * - Chẩn đoán bằng xét nghiệm máu, thường thử lần hai, máy đo ở nhà không dùng để chẩn đoán: NIDDK, NIH (2022-07), https://www.niddk.nih.gov/health-information/diabetes/overview/tests-diagnosis .
 * - Bộ Y tế, Quyết định 3280/QĐ-BYT (2011-09-09), phần hạ glucose máu và nhiễm toan ceton: run, vã mồ hôi, đói; không dùng sô cô la và kem vì mỡ làm chậm hấp thu đường; đợi 10–15 phút; mất ý thức thì không cho uống vì dễ sặc;
 *   không bao giờ tự giảm liều hay bỏ insulin kể cả khi mắc thêm bệnh khác; buồn nôn, đau bụng thì liên hệ thầy thuốc ngay: https://kcb.vn/upload/2005611/20210723/8e4a6b72bc14089e7c9028042a34193f3280_Q-BYT.pdf . (Phần chẩn đoán, điều trị típ 2 của văn bản này đã có bản mới hơn.)
 * - Hạ đường huyết: đồ có đường ngấm nhanh, đo lại sau 10–15 phút, ổn rồi ăn thêm; không đáp như thường thì không cho gì vào miệng, đặt nằm nghiêng, gọi cấp cứu: NHS (2023-08-03), https://www.nhs.uk/conditions/low-blood-sugar-hypoglycaemia/ .
 *   Chờ 15 phút, tránh đồ nhiều mỡ, nhiều xơ: CDC (2024-05-15), https://www.cdc.gov/diabetes/treatment/treatment-low-blood-sugar-hypoglycemia.html . Đồ uống không đường thì không giúp được: British Red Cross, https://www.redcross.org.uk/first-aid/learn-first-aid/diabetic-emergency .
 * - Đường cao nguy hiểm: nôn, đau bụng, thở sâu nhanh, buồn ngủ: tới viện ngay; có thể là dấu hiệu đầu tiên của típ 1 ở trẻ em: NHS (2026-12-04), https://www.nhs.uk/conditions/diabetic-ketoacidosis/ . Trẻ đái dầm trở lại: CDC (2024-05-15), https://www.cdc.gov/diabetes/signs-symptoms/index.html .
 * - Ở lớp: không lây, báo trước khi có tiệc, có thể cần ăn thêm khi vận động: AboutKidsHealth, SickKids (2017-09-25), https://www.aboutkidshealth.ca/diabetes-in-the-classroom ; đồ ngọt vừa phải như các bạn, vẫn chơi thể thao: Diabetes UK, trang Complications cho trường học; Nemours (2023-10), diabetes-sports-factsheet.
 * - Nước ép vẫn nhiều đường tự do, nên hạn chế; ngũ cốc nguyên hạt, rau, quả, đậu: WHO (2026-01-26), https://www.who.int/news-room/fact-sheets/detail/healthy-diet .
 * - Thuốc nam trộn phenformin (chất bị cấm) gây ngộ độc: Báo Nhân Dân (2023-02-07), https://nhandan.vn/ngo-doc-thuoc-nam-tron-thuoc-chua-dai-thao-duong-da-bi-cam-su-dung-post737685.html .
 * Trang của IDF chặn công cụ đọc nên không dùng. Tên, chuyện và số đo trong bài là giả sử. Bài không nêu liều insulin, không nêu thực đơn, không thay bác sĩ. Chưa nói tới đái tháo đường thai kì. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', OCHRE = '#854d0e', PURPLE = '#6d28d9', NB = '\u00a0';
  function nb(s) { return s.replace(/(\d) (mmol\/L|ml|phút|giờ|năm|tuổi|minutes|hours|years)/g, '$1' + NB + '$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK, anchor: anchor }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function rect(x, y, w, h, r, fill, stroke, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2.5) + '"/>'; }
  function cross(x, y, k) { return path('M' + x + ',' + (y - 20 * k) + ' V' + (y + 20 * k) + ' M' + (x - 20 * k) + ',' + y + ' H' + (x + 20 * k), BLUE, 13 * k); }

  /* Glucose = yellow hexagon. */
  function glu(x, y, r) {
    var p = [], i; r = r || 9;
    for (i = 0; i < 6; i++) p.push((x + r * Math.cos(i * Math.PI / 3)).toFixed(1) + ',' + (y + r * Math.sin(i * Math.PI / 3)).toFixed(1));
    return '<polygon class="glu" points="' + p.join(' ') + '" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>';
  }
  function glus(a) { return a.map(function (p) { return glu(p[0], p[1]); }).join(''); }
  function vessel(x, y, w, h) { return rect(x, y, w, h, 14, '#fff1f2', '#fb7185', 3); }
  /* Insulin = purple key, 44 wide, head on the left. */
  function key(x, y) { return '<g class="key">' + '<circle cx="' + (x + 9) + '" cy="' + y + '" r="8" fill="#ffffff" stroke="' + PURPLE + '" stroke-width="5"/>' + path('M' + (x + 18) + ',' + y + ' H' + (x + 42) + ' M' + (x + 32) + ',' + y + ' v9 M' + (x + 40) + ',' + y + ' v9', PURPLE, 5) + '</g>'; }
  /* Body cell with a door in its left wall; gap = how far the door is open. */
  function cell(x, y, gap) { return rect(x, y, 104, 96, 22, '#dcfce7', GREEN, 4) + '<rect class="door" data-gap="' + gap + '" x="' + (x - 6) + '" y="' + (y + 48 - gap / 2) + '" width="12" height="' + gap + '" fill="#ffffff"/>' + path('M' + (x - 6) + ',' + (y + 48 - gap / 2) + ' h12 M' + (x - 6) + ',' + (y + 48 + gap / 2) + ' h12', GREEN, 4); }
  function pancreas(x, y) { return shape('M' + x + ',' + (y + 14) + ' Q' + (x + 4) + ',' + (y - 16) + ' ' + (x + 34) + ',' + (y - 8) + ' Q' + (x + 62) + ',' + (y - 2) + ' ' + (x + 96) + ',' + (y - 14) + ' Q' + (x + 112) + ',' + (y - 6) + ' ' + (x + 92) + ',' + (y + 10) + ' Q' + (x + 58) + ',' + (y + 20) + ' ' + (x + 30) + ',' + (y + 28) + ' Q' + (x + 6) + ',' + (y + 34) + ' ' + x + ',' + (y + 14) + ' Z', '#fdba74', '#9a3412', 3); }
  function sweat(x, y) { return '<path d="M' + x + ',' + (y - 9) + ' Q' + (x + 7) + ',' + (y + 3) + ' ' + x + ',' + (y + 7) + ' Q' + (x - 7) + ',' + (y + 3) + ' ' + x + ',' + (y - 9) + ' Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>'; }
  function face(x, y, k, long, mouth) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + shape('M-46,96 Q-46,48 0,48 Q46,48 46,96 Z', long ? '#a7f3d0' : '#bfdbfe') + (long ? shape('M-38,-2 Q-44,46 -30,50 H30 Q44,46 38,-2 Z', '#292524', '#292524') : '') +
      '<circle cx="0" cy="8" r="34" fill="#f5c9a3" stroke="' + LINE + '" stroke-width="2.5"/><path d="M-34,4 Q-36,-32 0,-32 Q36,-32 34,4 Q0,-14 -34,4 Z" fill="#292524"/>' + dot(-12, 10, 3, INK, INK) + dot(12, 10, 3, INK, INK) + path(mouth === 'low' ? 'M-9,27 Q0,20 9,27' : 'M-10,22 Q0,31 10,22', INK, 3) + '</g>';
  }
  function ball(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + shape('M' + x + ',' + (y - r * 0.42) + ' l' + r * 0.4 + ',' + r * 0.3 + ' l' + -r * 0.15 + ',' + r * 0.46 + ' h' + -r * 0.5 + ' l' + -r * 0.15 + ',' + -r * 0.46 + ' Z', INK, INK, 1); }
  function glass(x, y, fill) { return shape('M' + (x - 24) + ',' + (y - 34) + ' H' + (x + 24) + ' L' + (x + 17) + ',' + (y + 34) + ' H' + (x - 17) + ' Z', '#ffffff', LINE, 3) + shape('M' + (x - 21) + ',' + (y - 12) + ' H' + (x + 21) + ' L' + (x + 16) + ',' + (y + 31) + ' H' + (x - 16) + ' Z', fill, fill, 1); }
  function cube(x, y) { return shape('M' + x + ',' + y + ' l24,-9 l24,9 l-24,9 Z', '#ffffff') + shape('M' + x + ',' + y + ' l24,9 v26 l-24,-9 Z', '#f1f5f9') + shape('M' + (x + 48) + ',' + y + ' l-24,9 v26 l24,-9 Z', '#e2e8f0'); }
  function bowl(x, y) { return shape('M' + (x - 40) + ',' + y + ' H' + (x + 40) + ' Q' + (x + 36) + ',' + (y + 36) + ' ' + (x + 14) + ',' + (y + 40) + ' H' + (x - 14) + ' Q' + (x - 36) + ',' + (y + 36) + ' ' + (x - 40) + ',' + y + ' Z', '#ffffff') + shape('M' + (x - 34) + ',' + y + ' Q' + (x - 28) + ',' + (y - 28) + ' ' + x + ',' + (y - 28) + ' Q' + (x + 28) + ',' + (y - 28) + ' ' + (x + 34) + ',' + y + ' Z', '#f8fafc'); }
  function tube(x, y) { return rect(x - 14, y - 34, 28, 78, 13, '#ffffff', LINE, 3) + '<path d="M' + (x - 11) + ',' + (y - 2) + ' H' + (x + 11) + ' V' + (y + 30) + ' Q' + (x + 11) + ',' + (y + 41) + ' ' + x + ',' + (y + 41) + ' Q' + (x - 11) + ',' + (y + 41) + ' ' + (x - 11) + ',' + (y + 30) + ' Z" fill="#dc2626"/>' + rect(x - 18, y - 44, 36, 15, 4, '#7c3aed', LINE, 2); }
  function kidney(x, y) { return shape('M' + (x + 8) + ',' + (y - 44) + ' Q' + (x - 42) + ',' + (y - 52) + ' ' + (x - 42) + ',' + y + ' Q' + (x - 42) + ',' + (y + 52) + ' ' + (x + 8) + ',' + (y + 44) + ' Q' + (x + 32) + ',' + (y + 34) + ' ' + (x + 12) + ',' + (y + 12) + ' Q' + (x + 2) + ',' + y + ' ' + (x + 12) + ',' + (y - 12) + ' Q' + (x + 32) + ',' + (y - 34) + ' ' + (x + 8) + ',' + (y - 44) + ' Z', '#f0a8a0', '#7f1d1d', 3); }
  function phone(x, y, col) { return rect(x - 22, y - 38, 44, 76, 9, '#1e293b', LINE, 2.5) + rect(x - 17, y - 28, 34, 54, 3, col || '#e0f2fe', '#e0f2fe', 1); }

  var figHook = card(face(110, 52, 1.05, false, 'low') + sweat(66, 40) + sweat(156, 36) + sweat(160, 66) + ball(44, 132, 18) + S.arrow(292, 90, 214, 90, LINE) + glass(328, 88, '#fde68a') + lab(110, 188, 'bạn Khoa', 'Khoa') + lab(310, 156, 'nước đường', 'sugar water', OCHRE), 224);
  var SPREAD = [[172, 42], [206, 68], [238, 40], [272, 66], [304, 42], [338, 66], [364, 42]];
  var figMeal = card(bowl(74, 56) + S.arrow(120, 56, 150, 56, LINE) + vessel(156, 22, 228, 66) + glus(SPREAD) + lab(74, 126, 'cơm', 'rice') + lab(270, 126, 'glucose vào máu', 'glucose in blood', OCHRE), 156);
  var figKey = card('<g transform="translate(0 18)">' + vessel(14, 34, 150, 96) + glus([[40, 58], [74, 100], [46, 104], [92, 62], [132, 106]]) + key(184, 58) + S.arrow(172, 88, 240, 88, OCHRE) + cell(262, 34, 44) + glus([[300, 66], [334, 88], [302, 106]]) + lab(89, 166, 'máu', 'blood', RED) + lab(316, 166, 'tế bào', 'cell', GREEN) + '</g>' + lab(196, 26, 'insulin mở cửa', 'insulin key', PURPLE), 222);
  var CROWD = [[36, 58], [66, 48], [98, 60], [134, 50], [46, 86], [80, 78], [116, 86], [144, 80], [38, 112], [70, 108], [104, 114], [138, 108]];
  var figType1 = card(pancreas(28, 40) + path('M52,18 L108,70 M108,18 L52,70', '#dc2626', 7) + lab(154, 52, 'hầu như hết', 'almost none', PURPLE, 'start') + '<g transform="translate(0 60)">' + vessel(14, 34, 150, 96) + glus(CROWD) + cell(262, 34, 4) + '</g>' + lab(89, 226, 'máu', 'blood', RED) + lab(316, 226, 'tế bào', 'cell', GREEN), 264);
  var figType2 = card('<g transform="translate(0 18)">' + vessel(14, 34, 150, 96) + glus(CROWD.slice(0, 9)) + key(176, 50) + key(200, 76) + key(176, 102) + cell(262, 34, 16) + glus([[318, 82]]) + lab(89, 166, 'máu', 'blood', RED) + lab(316, 166, 'cửa hé ít', 'door ajar', GREEN) + '</g>' + lab(206, 26, 'nhiều insulin', 'much insulin', PURPLE), 222);
  var figKidney = card(vessel(14, 42, 122, 72) + glus([[34, 62], [62, 58], [92, 66], [118, 60], [44, 88], [76, 94], [108, 92]]) + S.arrow(142, 78, 166, 78, LINE) + kidney(216, 78) + S.arrow(246, 78, 288, 78, LINE) + '<path d="M326,28 Q370,86 364,104 Q354,136 326,136 Q298,136 288,104 Q282,86 326,28 Z" fill="#fef9c3" stroke="#a16207" stroke-width="3"/>' + glus([[318, 88], [342, 104], [314, 116]]) + lab(75, 168, 'máu', 'blood', RED) + lab(206, 168, 'thận', 'kidney') + lab(322, 168, 'nước tiểu', 'urine', OCHRE), 206);
  var toilet = rect(46, 24, 34, 52, 6, '#f8fafc', LINE, 3) + shape('M76,70 H138 Q136,104 108,108 V124 H76 Z', '#ffffff', LINE, 3) + path('M72,68 H142', LINE, 6);
  var figThirst = card(toilet + S.arrow(170, 78, 236, 78, LINE) + glass(306, 78, '#7dd3fc') + lab(100, 160, 'đi tiểu nhiều', 'more urine') + lab(306, 160, 'khát nhiều', 'very thirsty', BLUE), 198);
  var eye = shape('M20,72 Q70,22 120,72 Q70,122 20,72 Z', '#ffffff', LINE, 3) + dot(70, 72, 21, '#93c5fd') + dot(70, 72, 9, INK);
  var foot = shape('M292,30 H330 V74 Q334,86 356,92 Q374,98 372,112 H296 Q284,100 292,74 Z', '#f5c9a3', LINE, 3) + dot(312, 100, 7, '#ef4444', '#7f1d1d') + path('M336,98 v12 M350,98 v12', LINE, 2.5);
  var figHarm = card(eye + kidney(206, 72) + foot + lab(70, 152, 'mắt', 'eyes') + lab(200, 152, 'thận', 'kidneys') + lab(328, 152, 'bàn chân', 'feet'), 182);
  var sheet = rect(150, 22, 110, 98, 6, '#ffffff', LINE, 3) + path('M166,46 H214 M166,70 H244 M166,94 H230', '#94a3b8', 6) + glu(236, 44, 9);
  var figTest = card(tube(72, 72) + S.arrow(102, 72, 140, 72, LINE) + sheet + S.arrow(270, 72, 306, 72, LINE) + cross(346, 72, 1.2) + lab(72, 150, 'lấy máu', 'blood test') + lab(205, 150, 'phiếu', 'results') + lab(346, 150, 'bác sĩ', 'doctor', BLUE), 180);
  var meter = rect(44, 24, 56, 88, 14, '#cbd5e1', LINE, 3) + rect(52, 36, 40, 30, 4, '#ecfeff', LINE, 2) + path('M57,56 l8,-9 l8,6 l12,-9', BLUE, 3) + dot(72, 86, 8, '#ffffff');
  var pen = '<g transform="rotate(35 200 68)">' + rect(186, 22, 28, 70, 8, '#c4b5fd', LINE, 3) + rect(191, 92, 18, 14, 3, '#ffffff', LINE, 2.5) + path('M200,106 V120', LINE, 3) + rect(192, 12, 16, 10, 3, PURPLE, LINE, 2) + '</g>';
  var figPlan = card(meter + pen + ball(328, 68, 38) + lab(72, 150, 'đo', 'check') + lab(200, 150, 'bút insulin', 'insulin pen', PURPLE) + lab(328, 150, 'ra sân', 'play', GREEN), 180);
  var hand = shape('M268,118 Q262,92 272,78 L272,46 Q279,38 286,46 V40 Q294,32 301,40 V44 Q308,36 315,44 V52 Q322,46 328,54 V96 Q326,118 314,126 H280 Z', '#f5c9a3', LINE, 3) + path('M286,46 V74 M301,44 V74 M315,52 V76', LINE, 2.5) + path('M254,52 q-9,12 0,24 q9,12 0,24 M344,52 q9,12 0,24 q-9,12 0,24', RED, 4);
  var figLow = card(face(100, 46, 0.95, false, 'low') + sweat(58, 36) + sweat(144, 32) + sweat(148, 60) + hand + lab(100, 168, 'vã mồ hôi', 'sweating') + lab(300, 168, 'run tay', 'shaky hands', RED), 198);
  var figSugar = card(cube(46, 76) + cube(98, 76) + cube(72, 40) + path('M166,72 H190 M178,60 V84', LINE, 5) + face(296, 44, 0.9, true) + lab(98, 160, 'đường nhanh', 'fast sugar', OCHRE) + lab(296, 160, 'gọi người lớn', 'call an adult', BLUE), 190);
  var shoe = shape('M26,56 Q40,66 58,56 L84,80 Q112,84 114,104 H26 Z', '#93c5fd', LINE, 3) + path('M22,108 H118', LINE, 7) + path('M62,64 l-10,10 M72,72 l-10,10', '#ffffff', 4);
  var leaf = shape('M326,118 Q288,100 296,62 Q306,34 326,28 Q346,34 356,62 Q364,100 326,118 Z', '#4ade80', GREEN, 3) + path('M326,128 V44 M326,96 l-17,-15 M326,96 l17,-15 M326,72 l-13,-12 M326,72 l13,-12', GREEN, 3);
  var figRisk = card(shoe + glass(200, 76, '#7dd3fc') + leaf + lab(70, 156, 'vận động', 'move') + lab(200, 156, 'nước lọc', 'water', BLUE) + lab(326, 156, 'rau, đậu', 'plants', GREEN), 186);
  var figSummary = card(lab(102, 34, 'típ 1', 'type 1', PURPLE) + lab(298, 34, 'típ 2', 'type 2', PURPLE) + '<g transform="translate(0 28)">' + pancreas(50, 66) + path('M74,46 L130,94 M130,46 L74,94', '#dc2626', 6) + key(276, 56) + key(276, 82) + '</g>' + lab(102, 156, 'hết insulin', 'no insulin') + lab(298, 156, 'đáp ứng kém', 'weak response') + '<g transform="translate(0 44)">' + S.arrow(102, 142, 102, 168, LINE) + S.arrow(298, 142, 298, 168, LINE) +
    vessel(30, 174, 340, 62) + glus([[54, 194], [84, 214], [114, 192], [146, 212], [178, 194], [210, 214], [240, 192], [272, 212], [304, 194], [334, 214]]) + lab(200, 268, 'đường huyết cao', 'high blood sugar', RED) + path('M20,298 H380', '#94a3b8', 2) +
    lab(200, 328, 'khi đường huyết tụt', 'when it drops too low', BLUE) + cube(78, 374) + phone(298, 392, '#fecaca') + lab(102, 456, 'tỉnh: đường', 'awake: sugar', GREEN) + lab(298, 456, 'lơ mơ: 115', 'drowsy: 115', RED) + '</g>', 532);

  /* Question figure: blood glucose of one morning. The curve goes through the grid points listed in GRAPH. */
  var GRAPH = [[6, 8], [8, 10], [9, 14], [11, 10], [13, 8]];
  function gx(h) { return 62 + (h - 6) * 44; }
  function gy(v) { return 242 - (v - 6) * 21; }
  var grid = '', k;
  for (k = 6; k <= 13; k++) grid += path('M' + gx(k) + ',' + gy(14) + ' V' + gy(6), '#cbd5e1', 1.5) + same(gx(k), 280, String(k), INK, 21);
  for (k = 6; k <= 14; k += 2) grid += path('M' + gx(6) + ',' + gy(k) + ' H' + gx(13), k === 6 ? LINE : '#cbd5e1', k === 6 ? 3 : 1.5) + same(50, gy(k) + 7, String(k), INK, 21, 'end');
  var figGraph = card(lab(20, 32, 'đường huyết (mmol/L)', 'blood glucose (mmol/L)', RED, 'start') + grid + '<polyline class="curve" points="' + GRAPH.map(function (p) { return gx(p[0]) + ',' + gy(p[1]); }).join(' ') + '" fill="none" stroke="#b91c1c" stroke-width="5" stroke-linejoin="round"/>' + lab(216, 312, 'giờ trong buổi sáng', 'hour of the morning'), 342);

  var altKey = q('Máu có các hạt glucose, chìa khoá insulin, cửa tế bào mở rộng và glucose đi vào.', 'Blood with glucose, an insulin key, and a cell with its door wide open taking glucose in.');
  var altType1 = q('Tuyến tuỵ bị gạch chéo. Máu đầy glucose, cửa tế bào đóng, bên trong không có glucose.', 'A crossed-out pancreas. The blood is full of glucose; the cell door is shut and no glucose is inside.');
  var altType2 = q('Nhiều chìa khoá insulin nhưng cửa tế bào chỉ hé, máu còn nhiều glucose.', 'Many insulin keys, but the cell door is only ajar and much glucose stays in the blood.');
  var altTest = q('Ống máu, tờ phiếu kết quả rồi tới bác sĩ.', 'A tube of blood, a result sheet, then a doctor.');
  var altSugar = q('Ba viên đường và một người lớn.', 'Three sugar cubes and an adult.');
  var altRisk = q('Đôi giày, cốc nước lọc và lá rau.', 'A shoe, a glass of water and a green leaf.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-diabetes',
    version: 1,
    minutes: 30,
    summary: q('Vì sao đường ứ lại trong máu, típ 1 khác típ 2 ở đâu, và con làm gì khi bạn mình bị hạ đường huyết?', 'Why does sugar pile up in the blood, how do type 1 and type 2 differ, and what do you do when a friend’s blood sugar drops?'),
    terms: [q('đường huyết', 'blood sugar'), q('đái tháo đường (tiểu đường)', 'diabetes'), q('insulin', 'insulin'), q('tuyến tuỵ', 'pancreas'), q('típ 1', 'type 1'), q('típ 2', 'type 2'), q('hạ đường huyết', 'low blood sugar')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Báo Sức khỏe & Đời sống', verified: '2026-12-26', title: q('Sự khác nhau giữa đái tháo đường típ 1 và típ 2 là gì?', 'How type 1 and type 2 diabetes differ (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Ct1uwOhbPMo' },
      { kind: 'video', lang: 'vi', source: 'Bệnh viện Đại học Y dược TP.HCM', verified: '2026-12-26', title: q('Nhận biết và xử trí khi bị hạ đường huyết', 'Spotting and treating low blood sugar (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Eg8qonDYvy4' },
      { kind: 'video', lang: 'en', source: 'Perth Children\'s Hospital', verified: '2026-12-26', title: q('Đái tháo đường là gì? Dành cho trẻ em (tiếng Anh)', 'For kids: What is diabetes?'), url: 'https://www.youtube.com/watch?v=m98Stibb-LM' }
    ],
    steps: {
      hook: {
        scenario: q('Khoa bị đái tháo đường, căn bệnh làm đường trong máu tăng cao. Đang đá bóng, Khoa bỗng run tay, vã mồ hôi. Cô y tế đưa ngay cho Khoa một cốc nước đường.', 'Khoa has diabetes, an illness that makes blood sugar go high. In the middle of a football game, Khoa starts to shake and sweat. The school nurse hands over a glass of sugar water at once.'),
        prompt: q('Bệnh “đường cao” mà sao cô lại cho uống đường?', 'It is a “high sugar” illness. So why give sugar?'),
        figure: { svg: figHook, alt: q('Khoa vã mồ hôi bên quả bóng, có người đưa cho một cốc nước đường.', 'Khoa is sweating beside a ball and is being handed a glass of sugar water.') },
        options: [
          { text: q('Cô nhầm, uống vào là bệnh nặng thêm', 'The nurse is wrong; it will make things worse') },
          { text: q('Khoa khát nước, uống nước gì cũng được', 'Khoa is thirsty, so any drink would do') },
          { text: q('Lúc này đường trong máu Khoa đang quá thấp', 'Right now Khoa’s blood sugar is too low') }
        ],
        answer: 2,
        reveal: q('Khoa dùng insulin để kéo đường huyết xuống. Hôm nay Khoa chạy nhiều, cơ lấy thêm đường, nên đường huyết xuống quá thấp. Vậy bình thường cơ thể giữ đường huyết thế nào, và ở người bệnh thì hỏng chỗ nào?', 'Khoa takes insulin to bring blood sugar down. Today the running used up extra sugar, so it fell too low. So how does the body normally keep blood sugar in check, and what goes wrong in this illness?')
      },
      explore: {
        intro: q('Các ca dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The cases below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-diabetes/sugar-lab',
        tasks: [
          { id: 'b8db-t1', auto: true, text: q('Mở Đường huyết đi đâu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does it go? Get 4 cases right on the first guess.') },
          { id: 'b8db-t2', auto: true, text: q('Mở Con làm gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What do you do? Get 4 cases right on the first guess.') },
          { id: 'b8db-t3', auto: false, text: q('Hỏi bố mẹ: trong nhà có ai cần đo đường huyết không? Con giữ kín chuyện ấy, rồi đánh dấu.', 'Ask your parents whether anyone at home needs blood sugar checks. Keep it private, then tick.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao đường ứ lại trong máu', 'Why sugar piles up in the blood'),
            items: [
              { svg: figMeal, alt: q('Bát cơm, mũi tên tới mạch máu có nhiều hạt glucose.', 'A bowl of rice and an arrow to a blood vessel with many grains of glucose.'), text: q('Tinh bột và đường trong bữa ăn thành glucose rồi ngấm vào máu. Sau bữa ăn, đường huyết của ai cũng tăng.', 'Starch and sugar in a meal become glucose, which passes into the blood. Everyone’s blood sugar rises after eating.') },
              { svg: figKey, alt: altKey, text: q('Tuỵ liền tiết insulin. Insulin giống chiếc chìa khoá, giúp tế bào nhận glucose. Gan cất phần dư.', 'The pancreas then releases insulin. Like a key, insulin helps cells let glucose in. The liver stores what is left over.') },
              { svg: figType1, alt: altType1, text: q('Típ 1: hệ miễn dịch phá nhầm những tế bào làm insulin ở tuỵ. Người bệnh phải dùng insulin suốt đời.', 'Type 1: the immune system destroys the cells that make insulin by mistake. The person needs insulin for life.') },
              { svg: figType2, alt: altType2, text: q('Típ 2: tế bào đáp ứng kém với insulin. Tuỵ làm thêm để bù, lâu dần không theo kịp, đường huyết tăng.', 'Type 2: cells respond poorly to insulin. The pancreas makes more, but in time it cannot keep up and blood sugar rises.') },
              { svg: figKidney, alt: q('Máu nhiều glucose đi vào thận, vài hạt glucose lọt ra giọt nước tiểu.', 'Blood rich in glucose enters the kidney; some glucose slips out into a drop of urine.'), text: q('Thận trả glucose về máu, nhưng sức có hạn. Đường huyết cao quá mức ấy thì glucose lọt ra nước tiểu.', 'Kidneys return glucose to the blood, but only up to a limit. Above it, glucose slips into the urine.') },
              { svg: figThirst, alt: q('Bồn cầu, mũi tên tới một cốc nước.', 'A toilet and an arrow to a glass of water.'), text: q('Glucose ra ngoài kéo nước theo. Vì vậy người bệnh đi tiểu nhiều, rồi khát nhiều. Có người còn sụt cân.', 'Glucose leaving the body pulls water with it. So the person passes a lot of urine and gets very thirsty. Some also lose weight.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Típ 1 là do ăn nhiều kẹo? Không phải. Chưa ai biết rõ vì sao miễn dịch nhầm. Bệnh không lây và không phải lỗi của ai.', 'Does eating sweets cause type 1? No. Nobody knows exactly why the immune system makes this mistake. You cannot catch it, and it is no one’s fault.') },
          { type: 'check', question: mc('b8db-c1', 'explain',
            q('Bác Lâm vừa ăn xong. Thử máu thấy glucose rất cao, insulin cũng cao hơn hẳn người khoẻ. Chỗ trục trặc nằm ở đâu?', 'Lam has just eaten. A blood test shows very high glucose, and more insulin than in a healthy person. Where is the problem?'), [
              [q('Tuỵ của bác đã ngừng làm ra insulin', 'Lam’s pancreas has stopped making insulin'), q('Vậy lượng insulin đang có nhiều trong máu bác từ đâu ra?', 'Then where does all that insulin in the blood come from?')],
              [q('Insulin tới nơi mà tế bào vẫn ít mở cửa', 'Insulin arrives, but cells barely open up'), q('Chìa khoá thì nhiều, ổ khoá lại khó xoay.', 'There are plenty of keys, but the locks are stiff.'), true],
              [q('Ruột của bác không ngấm được glucose', 'Lam’s gut cannot take glucose in'), q('Nếu thế thì glucose trong máu sẽ cao hay thấp?', 'If so, would blood glucose be high or low?')],
              [q('Insulin nhiều quá nên biến thành glucose', 'Too much insulin turns into glucose'), q('Insulin là chất báo tin. Con nhớ xem glucose vào máu từ đâu.', 'Insulin is a messenger. Think where the glucose in the blood came from.')]
            ], q('Đo glucose cho biết đường huyết cao. Muốn hiểu vì sao cao, bác sĩ phải hỏi thêm chuyện và có khi thử thêm máu. Người nhà không tự đoán típ được.', 'Measuring glucose shows that blood sugar is high. To learn why, a doctor asks more questions and may order more tests. A family cannot work out the type by itself.')) },
          { type: 'callout', kind: 'myth', text: q('Típ 2 là do lười? Nói vậy không công bằng. Tuổi, gene, cân nặng, ít vận động đều góp phần. Đừng trách người bệnh.', 'Is type 2 just laziness? That is unfair. Age, genes, weight and little exercise all play a part. Do not blame the person.') },
          {
            type: 'chain',
            title: q('Sống khoẻ và giúp nhau', 'Living well and helping each other'),
            items: [
              { svg: figHarm, alt: q('Con mắt, quả thận và bàn chân có vết loét.', 'An eye, a kidney and a foot with a sore.'), text: q('Đường huyết cao nhiều năm làm hại mạch máu và dây thần kinh: mắt mờ, thận yếu, chân dễ loét.', 'Years of high blood sugar harm blood vessels and nerves: poor eyesight, weak kidneys, sores on the feet.') },
              { svg: figTest, alt: altTest, text: q('Muốn biết có bệnh không thì phải lấy máu xét nghiệm. Bác sĩ đọc kết quả, thường cho thử thêm lần nữa.', 'Only a laboratory blood test can tell. A doctor reads the result and often asks for a second test.') },
              { svg: figPlan, alt: q('Máy đo đường huyết, bút insulin và quả bóng.', 'A blood sugar meter, an insulin pen and a ball.'), text: q('Bạn mắc típ 1 đo đường huyết, dùng insulin và ăn theo kế hoạch với bác sĩ. Bạn vẫn học, vẫn chơi thể thao.', 'A friend with type 1 checks blood sugar, takes insulin and follows a plan made with a doctor. They still study and play sport.') },
              { svg: figLow, alt: q('Một bạn vã mồ hôi và một bàn tay đang run.', 'A child sweating and a shaking hand.'), text: q('Có lúc đường huyết xuống quá thấp, gọi là hạ đường huyết: run tay, vã mồ hôi, đói, chóng mặt, lú lẫn.', 'Sometimes blood sugar falls too low: shaky hands, sweating, hunger, dizziness, confusion.') },
              { svg: figSugar, alt: altSugar, text: q('Bạn còn tỉnh, nuốt được: cho bạn ăn hoặc uống ngay thứ có đường ngấm nhanh, gọi người lớn và ở bên bạn.', 'Awake and able to swallow? Give fast sugar right away, call an adult and stay with your friend.') },
              { svg: figRisk, alt: altRisk, text: q('Típ 2 giảm được nguy cơ: vận động mỗi ngày, bớt đồ uống ngọt, ăn nhiều rau, đậu và ngũ cốc nguyên hạt.', 'The risk of type 2 can be lowered: move every day, cut sugary drinks, eat more vegetables, beans and whole grains.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Lơ mơ, gọi không đáp: gọi 115, không cho gì vào miệng. Nôn, thở sâu và nhanh, rất buồn ngủ: có thể do đường quá cao, tới viện ngay.', 'Drowsy or not answering: call 115 and put nothing in the mouth. Vomiting, deep fast breathing, very sleepy: sugar may be far too high, so go to hospital now.') },
          { type: 'callout', kind: 'real', text: q('Chưa có lá cây hay viên thuốc nào chữa khỏi đái tháo đường. Có “thuốc nam” còn bị trộn chất cấm. Đừng ai tự bỏ thuốc bác sĩ kê.', 'No leaf or pill cures diabetes. Some “herbal” pills have even been mixed with a banned drug. No one should stop prescribed medicine on their own.') },
          { type: 'check', question: mc('b8db-c2', 'real-world',
            q('Trên sân, Vy bị hạ đường huyết. Vy còn tỉnh, nuốt được. Trong túi có bốn thứ. Đưa cho Vy thứ nào trước?', 'On the pitch, Vy’s blood sugar has dropped. Vy is awake and can swallow. There are four things in the bag. Which one goes to Vy first?'), [
              [q('Thanh sô cô la sữa', 'A bar of milk chocolate'), q('Có đường thật, nhưng sô cô la còn nhiều mỡ. Mỡ làm đường ngấm nhanh hay chậm?', 'It has sugar, but plenty of fat too. Does fat speed sugar up or slow it down?')],
              [q('Lon nước ngọt loại không đường', 'A can of sugar-free soft drink'), q('Uống vào thấy ngọt, nhưng có glucose nào vào máu không?', 'It tastes sweet, but does any glucose reach the blood?')],
              [q('Ổ bánh mì kẹp trứng rán', 'A fried egg sandwich'), q('Bánh mì phải tiêu hoá rồi mới thành glucose. Vy có chờ được không?', 'Bread must be digested before it becomes glucose. Can Vy wait?')],
              [q('Hộp nước cam ép ngọt', 'A carton of sweet orange juice'), q('Đường đã tan sẵn, lại không vướng mỡ.', 'The sugar is already dissolved, with no fat in the way.'), true]
            ], q('Chờ khoảng 15 phút rồi đo lại. Đường huyết về mức ổn thì Vy ăn thêm bữa nhẹ, lúc ấy ổ bánh mì mới có ích. Trẻ nhỏ cần ít đường hơn, nên người lớn hỏi trước bác sĩ.', 'Wait about 15 minutes and check again. Once blood sugar is back to a safe level, Vy has a snack; that is when the sandwich helps. Small children need less sugar, so adults should ask the doctor in advance.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Típ 1 hết insulin, típ 2 đáp ứng kém, cả hai dẫn tới máu nhiều glucose. Khi đường huyết tụt: tỉnh thì cho đường, lơ mơ thì gọi 115.', 'Type 1 has no insulin, type 2 responds poorly; both lead to blood full of glucose. When it drops: sugar if awake, 115 if drowsy.') },
        keyPoints: [
          { svg: figKey, alt: altKey, text: q('Insulin giúp tế bào nhận glucose từ máu.', 'Insulin helps cells take glucose from the blood.') },
          { svg: figType1, alt: altType1, text: q('Típ 1: tuỵ hầu như không còn làm insulin.', 'Type 1: the pancreas makes almost no insulin.') },
          { svg: figType2, alt: altType2, text: q('Típ 2: tế bào đáp ứng kém với insulin.', 'Type 2: cells respond poorly to insulin.') },
          { svg: figTest, alt: altTest, text: q('Chỉ xét nghiệm máu, có bác sĩ đọc, mới biết bệnh.', 'Only a blood test read by a doctor can tell.') },
          { svg: figSugar, alt: altSugar, text: q('Hạ đường huyết mà còn tỉnh: cho đường, gọi người lớn.', 'Low sugar but awake: give sugar, call an adult.') },
          { svg: figRisk, alt: altRisk, text: q('Vận động, bớt đồ uống ngọt: giảm nguy cơ típ 2.', 'Moving more and fewer sugary drinks lower type 2 risk.') }
        ],
        links: [
          { lesson: 'b8-hormones', note: q('Tuỵ và các tuyến khác gửi hormone theo máu đi điều khiển cơ thể.', 'How the pancreas and other glands send hormones through the blood.') },
          { lesson: 'b8-excretion', note: q('Thận lọc máu rồi trả những chất còn dùng được về máu thế nào.', 'How kidneys filter blood and send useful substances back.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8db-p1', type: 'numeric', kind: 'connect',
            prompt: q('Nối với bài Hệ bài tiết: thận trả glucose về máu. Giả sử thận bác Hải trả về hết khi đường huyết không quá 10 mmol/L. Theo hình, glucose lọt ra nước tiểu trong mấy giờ?', 'Link to the lesson on excretion: kidneys return glucose to the blood. Suppose Hai’s kidneys return all of it up to 10 mmol/L. In the picture, for how many hours does glucose slip into the urine?'),
            figure: { svg: figGraph, alt: q('Đường huyết từ 6 tới 13 giờ: 8 lúc 6 giờ, 10 lúc 8 giờ, 14 lúc 9 giờ, 10 lúc 11 giờ, 8 lúc 13 giờ.', 'Blood glucose from hour 6 to hour 13: 8 at 6, 10 at 8, 14 at 9, 10 at 11, 8 at 13.') },
            answer: 3, tolerance: 0, unit: { vi: 'giờ', en: 'hours' },
            commonErrors: [
              { value: 2, feedback: q('Con mới tính từ lúc cao nhất. Trước đó đường huyết đã vượt mức của thận chưa?', 'You started at the peak. Had blood sugar passed the kidney limit before that?') },
              { value: 7, feedback: q('Đó là cả buổi đo. Con chỉ lấy phần đường nằm cao hơn mức thận trả hết.', 'That is the whole morning. Take only the part of the line above the kidney limit.') }
            ],
            wrongFeedback: q('Con đặt thước ngang ở mức 10. Đường huyết vượt lên lúc mấy giờ, xuống lại lúc mấy giờ?', 'Lay a ruler across at 10. When does the line go above it, and when does it come back down?'),
            explain: q('Từ 8 giờ tới 11 giờ là 3 giờ. Trong lúc ấy glucose ra ngoài kéo nước theo, nên bác Hải đi tiểu nhiều và khát. Trẻ em khát nhiều, tiểu nhiều hay bỗng đái dầm lại thì nên đi khám ngay.', 'From 8 to 11 is 3 hours. During that time glucose pulls water out, so Hai passes more urine and feels thirsty. A child who is very thirsty, passes a lot of urine or starts wetting the bed again should see a doctor right away.')
          },
          mc('b8db-p2', 'find-error',
            q('Nam mắc típ 1. Dũng bảo: “Cậu cứ bỏ hết bánh kẹo, nước ngọt là khỏi cần insulin nữa.” Dũng quên mất điều gì?', 'Nam has type 1. Dung says, “Just give up all sweets and soft drinks and you will not need insulin any more.” What has Dung forgotten?'), [
              [q('Cơm, bún, khoai cũng làm đường huyết tăng', 'Rice, noodles and potatoes raise blood sugar too'), q('Không ăn kẹo thì máu Nam vẫn nhận glucose mỗi ngày.', 'Even without sweets, glucose enters Nam’s blood every day.'), true],
              [q('Phải bỏ cả rau và nước lọc thì mới đủ', 'Vegetables and water must go as well'), q('Nước lọc có cho glucose không? Con xem lại glucose tới từ món nào.', 'Does water give any glucose? Think which foods it comes from.')],
              [q('Bỏ kẹo một năm thì tuỵ mới làm lại insulin', 'It takes a year without sweets to restart the pancreas'), q('Ở típ 1, cái gì đã hỏng? Kẹo có phải là thứ làm hỏng nó không?', 'What was damaged in type 1? Was it sweets that damaged it?')],
              [q('Bánh kẹo không làm đường huyết thay đổi', 'Sweets do not change blood sugar at all'), q('Con nhớ cốc nước đường ở đầu bài. Uống xong thì đường huyết thế nào?', 'Remember the sugar water at the start. What did it do to blood sugar?')]
            ], q('Tuỵ của Nam hầu như không còn làm insulin nên ngày nào Nam cũng cần insulin, ăn gì cũng vậy. Thiếu insulin có thể gây nguy hiểm trong thời gian ngắn.', 'Nam’s pancreas makes almost no insulin, so Nam needs it every day, whatever is on the plate. Going without can become dangerous in a short time.')),
          mc('b8db-p3', 'explain',
            q('Ông Sáu nói: “Chỗ tôi đi tiểu chẳng có con kiến nào. Vậy là tôi không bị đái tháo đường, khỏi thử máu.” Vì sao chưa thể yên tâm?', 'Sau says, “There are no ants where I pass urine. So I do not have diabetes and need no blood test.” Why is that not good enough?'), [
              [q('Kiến chỉ tìm tới nước tiểu của trẻ em', 'Ants only come to children’s urine'), q('Kiến chọn theo tuổi, hay theo thứ có trong nước tiểu?', 'Do ants go by age, or by what is in the urine?')],
              [q('Glucose chỉ lọt ra nước tiểu vào ban đêm', 'Glucose only slips into urine at night'), q('Thận lọc máu cả ngày lẫn đêm. Điều gì mới làm glucose lọt ra?', 'Kidneys filter day and night. What really lets glucose through?')],
              [q('Đường huyết có thể đã cao mà thận còn giữ được', 'It may be high while the kidneys still cope'), q('Chưa vượt sức của thận thì nước tiểu chưa có gì lạ.', 'Below the kidney limit, the urine looks normal.'), true],
              [q('Người bị bệnh thì nước tiểu luôn có màu đỏ', 'Diabetes always turns urine red'), q('Glucose tan trong nước có màu gì? Nước tiểu đỏ là chuyện khác, cần đi khám.', 'What colour is dissolved glucose? Red urine is a different problem that needs a doctor.')]
            ], q('Típ 2 có thể âm thầm nhiều năm mà người bệnh không thấy gì. Đừng dựa vào kiến, cũng đừng nếm thử. Máy đo ở nhà giúp người bệnh theo dõi, còn muốn biết có bệnh không thì tới cơ sở y tế.', 'Type 2 can stay silent for years. Do not rely on ants, and never taste urine. A home meter helps people who already know they have diabetes; finding out takes a test at a clinic.')),
          mc('b8db-p4', 'real-world',
            q('Mai mắc típ 1. Chiều thứ sáu lớp tổ chức sinh nhật, có bánh kem. Lớp nên làm thế nào?', 'Mai has type 1. On Friday afternoon the class is having a birthday party with cream cake. What should the class do?'), [
              [q('Không mời Mai, kẻo Mai nhìn thấy lại thèm', 'Leave Mai out so the cake is no temptation'), q('Thử đặt mình vào chỗ Mai khi biết cả lớp có tiệc mà giấu mình.', 'Imagine being Mai and finding out about the party later.')],
              [q('Báo trước giờ ăn để Mai và bố mẹ tính liệu', 'Tell Mai the time so the family can plan'), q('Biết trước thì Mai chuẩn bị insulin cho phần bánh ấy.', 'With notice, Mai can match insulin to the cake.'), true],
              [q('Đợi Mai ăn xong rồi mới nói bánh có đường', 'Tell Mai about the sugar after the cake is eaten'), q('Lúc ấy Mai còn kịp chuẩn bị gì cho đường huyết không?', 'Would Mai still have time to prepare?')],
              [q('Cho Mai ăn thoải mái, hôm sau nhịn cơm bù', 'Let Mai eat freely and skip meals the next day'), q('Đường của miếng bánh vào máu lúc nào? Nhịn ăn khi dùng insulin có an toàn không?', 'When does the sugar in the cake reach the blood? Is skipping meals safe with insulin?')]
            ], q('Mai ăn bánh được như các bạn, miễn là có kế hoạch. Tính thế nào là việc của Mai, bố mẹ và bác sĩ. Lớp chỉ cần báo sớm và để Mai tự chọn.', 'Mai can have cake like everyone else, as long as there is a plan. Working it out is for Mai, the parents and the doctor. The class just gives notice and lets Mai choose.')),
          mc('b8db-p5', 'what-if',
            q('Khoa hạ đường huyết khi đang đá bóng, uống nước ngọt xong thì 3 phút sau hết run. Khoa định vào sân chạy luôn, không đo lại, không ăn gì. Điều gì dễ xảy ra?', 'Khoa’s blood sugar dropped during a game. 3 minutes after a sweet drink the shaking stops. Khoa wants to run back on without checking or eating. What may well happen?'), [
              [q('Đường huyết sẽ cao mãi vì đã uống nước ngọt', 'Blood sugar will stay high because of the drink'), q('Khoa đang có insulin trong người và sắp chạy tiếp. Hai thứ ấy kéo đường huyết về phía nào?', 'Khoa has insulin on board and is about to run. Which way do both push blood sugar?')],
              [q('Khoa chạy khoẻ hơn hẳn lúc đầu trận đấu', 'Khoa will run far better than at the start'), q('Hết run mới chỉ là đỡ. Con nghĩ tới lượng glucose cơ sắp dùng.', 'No longer shaking only means better. Think of the glucose the muscles will use.')],
              [q('Không có gì, vì mỗi trận chỉ bị một lần', 'Nothing, as it happens only once per game'), q('Điều gì đã làm đường huyết xuống? Điều ấy đã hết chưa?', 'What pushed blood sugar down? Has that stopped?')],
              [q('Đường huyết tụt lần nữa ngay trên sân', 'Blood sugar drops again on the pitch'), q('Cơ vẫn lấy glucose, insulin vẫn còn làm việc.', 'Muscles keep taking glucose and the insulin is still working.'), true]
            ], q('Khoa ngồi nghỉ, chờ khoảng 15 phút rồi đo lại. Đường huyết ổn rồi thì ăn thêm bữa nhẹ, có người lớn đồng ý mới vào sân. Lần sau Khoa có thể ăn nhẹ trước trận theo lời bác sĩ.', 'Khoa should rest, wait about 15 minutes and check again. Once it is fine, have a snack and go back only when an adult agrees. Next time a snack before the game may help, as the doctor advises.')),
          mc('b8db-p6', 'find-error',
            q('Hân mắc típ 1, hôm nay bị cúm, buồn nôn, chẳng ăn được gì. Anh trai nói: “Không ăn thì đường đâu mà cao. Hôm nay nghỉ insulin đi.” Anh nhầm ở đâu?', 'Han has type 1. Today Han has the flu, feels sick and cannot eat. The older brother says, “No food, no sugar. Skip the insulin today.” What is his mistake?'), [
              [q('Lúc ốm, không ăn, cơ thể vẫn cần insulin', 'A sick body needs insulin even without food'), q('Gan vẫn đưa glucose vào máu cả khi Hân không ăn.', 'The liver still sends glucose into the blood when Han does not eat.'), true],
              [q('Hân phải tự tăng gấp đôi insulin cho chắc', 'Han should double the insulin to be safe'), q('Tự tăng thì đường huyết có thể xuống tới đâu? Ai mới được đổi lượng thuốc?', 'How low could blood sugar then go? Who may change the amount?')],
              [q('Hân chỉ cần uống thuốc cảm thay cho insulin', 'Han can take flu medicine in place of insulin'), q('Thuốc cảm có giúp tế bào nhận glucose không?', 'Does flu medicine help cells take in glucose?')],
              [q('Hân nên cố ăn thật nhiều kẹo cho mau khoẻ', 'Han should eat plenty of sweets to get well'), q('Hân đang buồn nôn, và đường huyết hiện ra sao thì chưa ai đo.', 'Han feels sick, and nobody has checked the blood sugar yet.')]
            ], q('Bộ Y tế dặn: không bao giờ tự giảm hay bỏ insulin, kể cả khi mắc thêm bệnh khác. Nhà Hân đo đường huyết và gọi bác sĩ ngay. Hân nôn, thở sâu và nhanh hay buồn ngủ lạ thì đi viện liền.', 'Vietnam’s Ministry of Health says never to cut or stop insulin yourself, even with another illness. The family should check blood sugar and call the doctor now. Vomiting, deep fast breathing or unusual sleepiness means hospital at once.'))
        ]
      },
      apply: {
        intro: q('Ba tình huống ngoài đời đang chờ con quyết định.', 'Three real situations are waiting for your decision.'),
        questions: [
          mc('b8db-a1', 'real-world',
            q('Bác Ba mắc típ 2 đã 12 năm, uống thuốc đều. Nay bác sĩ dặn dùng thêm insulin. Bác buồn: “Chắc bệnh đã hoá sang típ 1.” Con giải thích thế nào?', 'Ba has had type 2 for 12 years and always takes the tablets. Now the doctor adds insulin. “It must have turned into type 1,” Ba says sadly. How do you explain it?'), [
              [q('Đúng là típ 1, vì chỉ típ 1 mới dùng insulin', 'It is type 1, as only type 1 needs insulin'), q('Típ được gọi theo nguyên nhân, hay theo thứ thuốc đang dùng?', 'Is the type named after the cause or after the medicine?')],
              [q('Do bác ăn uống không kĩ nên bị phạt tiêm', 'Ba was careless with food, so now come injections'), q('Bác sĩ kê thuốc để giúp hay để phạt? Con nhớ các yếu tố góp phần gây típ 2.', 'Is medicine there to help or to punish? Recall what plays a part in type 2.')],
              [q('Vẫn là típ 2, nhưng tuỵ nay làm ra ít insulin đi', 'Still type 2, but the pancreas now makes less'), q('Làm bù suốt nhiều năm, tuỵ yếu dần.', 'After years of making extra, the pancreas weakens.'), true],
              [q('Bệnh đã khỏi, insulin chỉ là thuốc bổ thêm', 'Ba is cured; insulin is just a tonic'), q('Nếu đường huyết đã ổn hẳn thì bác sĩ có cần thêm thuốc không?', 'If blood sugar were fine, would more medicine be needed?')]
            ], q('Ở típ 1, hệ miễn dịch phá tế bào làm insulin. Bác Ba thì khác. Cần thêm insulin không có nghĩa là bác làm sai điều gì. Con có thể nhắc bác xem bàn chân mỗi tối và đi khám mắt đúng hẹn.', 'In type 1 the immune system destroys the insulin-making cells. That is not what happened here. Needing insulin does not mean Ba did anything wrong. You can remind Ba to look at both feet every evening and keep eye appointments.')),
          mc('b8db-a2', 'real-world',
            q('Bố và bà của Lan mắc típ 2. Để cả nhà giảm nguy cơ, mẹ thay nước ngọt bằng nước táo ép 100%, bữa nào cũng uống. Con góp ý thế nào?', 'Lan’s father and grandmother have type 2. To lower the family’s risk, Lan’s mother swaps soft drinks for 100% apple juice at every meal. What do you suggest?'), [
              [q('Giữ nước táo ép, vì đường của quả không tính', 'Keep the juice, as sugar from fruit does not count'), q('Vào tới máu, glucose từ quả có khác glucose từ kẹo không?', 'Once in the blood, is glucose from fruit any different?')],
              [q('Uống nước lọc, còn táo thì ăn cả miếng', 'Drink water, and eat the apples whole'), q('Cả miếng táo còn chất xơ, nước lọc thì không có đường.', 'Whole apple keeps its fibre, and water has no sugar.'), true],
              [q('Quay lại uống nước ngọt, vì nhà có gene rồi', 'Go back to soft drinks, as it is in the genes'), q('Gene là một phần. Con nhớ còn những phần nào nhà Lan đổi được?', 'Genes are one part. Which other parts can the family change?')],
              [q('Cho cả nhà uống chung thuốc của bố để phòng', 'Share the father’s tablets to prevent it'), q('Người đang khoẻ uống thuốc hạ đường huyết thì chuyện gì có thể xảy ra?', 'What could happen if a healthy person took medicine that lowers blood sugar?')]
            ], q('WHO xếp đường trong nước ép vào loại nên hạn chế, dù không pha thêm. Nhà có người mắc típ 2 thì nguy cơ cao hơn, nhưng không phải ai cũng mắc. Lan rủ cả nhà đi bộ sau bữa tối nữa thì càng tốt.', 'WHO counts the sugar in juice among those to limit, even with none added. Having relatives with type 2 raises the risk, but not everyone gets it. A family walk after dinner would help too.')),
          {
            id: 'b8db-a3', type: 'open', kind: 'explain',
            prompt: q('Thầy dạy thay không cho Khoa ăn kẹo trong giờ. Khoa mắc típ 1, tay đang run. Bạn phía sau thì thầm: “Ăn kẹo cho lắm nên mới bị, coi chừng lây.” Con nói gì, làm gì?', 'A substitute teacher will not let Khoa eat a sweet in class. Khoa has type 1 and is shaking. Someone whispers, “Too many sweets did it. Careful, it spreads.” What do you say and do?'),
            points: [
              q('Nói ngay với thầy: bạn có thể đang hạ đường huyết, cần ăn đường liền, không chờ hết giờ.', 'Tell the teacher at once: Khoa’s blood sugar may be low and sugar cannot wait until the break.'),
              q('Nhờ gọi cô y tế, ở cạnh Khoa. Khoa lơ mơ thì gọi 115 và không cho gì vào miệng.', 'Ask for the school nurse and stay with Khoa. If Khoa becomes drowsy, call 115 and give nothing by mouth.'),
              q('Nói lại cho bạn kia: típ 1 không do ăn kẹo và không lây.', 'Set the other pupil right: sweets do not cause type 1, and it does not spread.')
            ],
            model: q('Con đứng lên: “Thưa thầy, bạn Khoa bị đái tháo đường, tay bạn đang run. Bạn cần ăn đường ngay ạ. Thầy cho em đi gọi cô y tế nhé.” Con nhờ một bạn ngồi cạnh Khoa. Lúc Khoa ổn rồi, con nói nhỏ với bạn phía sau: “Bệnh này không phải do ăn kẹo, cũng không lây đâu.”', 'You stand up: “Excuse me, Khoa has diabetes and is shaking. Khoa needs sugar right now. May I get the nurse?” You ask a classmate to sit with Khoa. Once Khoa is fine, you quietly tell the pupil behind, “Sweets do not cause it, and you cannot catch it.”'),
            explain: q('Việc gấp làm trước, chuyện hiểu lầm nói sau. Lúc bình thường, con hỏi Khoa muốn được giúp thế nào và muốn cho ai biết, vì đó là chuyện riêng của Khoa.', 'Do the urgent thing first and clear up the rumour later. On a calm day, ask Khoa what help is welcome and who may know, because it is Khoa’s private matter.')
          }
        ],
        mission: q('Trong ba ngày, con ghi mọi thứ mình uống. Lấy một chai nước ngọt, đọc nhãn xem 100 ml có bao nhiêu gam đường rồi tính cho cả chai. Con cùng bố mẹ chọn một thứ để thay bằng nước lọc.', 'For three days, note everything you drink. Take a bottle of soft drink, read on the label how many grams of sugar are in 100 ml, and work it out for the whole bottle. With your parents, pick one drink to swap for water.')
      },
      review: {
        cards: [
          { id: 'b8db-r1', front: q('Insulin làm việc gì sau bữa ăn?', 'What does insulin do after a meal?'), back: q('Giúp tế bào nhận glucose từ máu và gan cất phần dư, nên đường huyết hạ xuống.', 'It helps cells take glucose from the blood and the liver store the rest, so blood sugar comes down.') },
          { id: 'b8db-r2', front: q('Típ 1 và típ 2 khác nhau ở đâu?', 'How do type 1 and type 2 differ?'), back: q('Típ 1: tuỵ hầu như không còn làm insulin, phải dùng insulin suốt đời. Típ 2: tế bào đáp ứng kém, lâu dần tuỵ không làm đủ insulin.', 'Type 1: the pancreas makes almost no insulin, so insulin is needed for life. Type 2: cells respond poorly, and in time the pancreas cannot make enough.') },
          { id: 'b8db-r3', front: q('Vì sao người có đường huyết cao đi tiểu nhiều và khát?', 'Why does high blood sugar cause frequent urination and thirst?'), back: q('Thận không trả hết glucose về máu. Glucose ra nước tiểu kéo nước theo, cơ thể thiếu nước nên khát.', 'The kidneys cannot return all the glucose. Glucose in the urine pulls water out, and the body gets thirsty.') },
          { id: 'b8db-r4', front: q('Bạn mắc típ 1 run tay, vã mồ hôi, còn tỉnh. Con làm gì?', 'A friend with type 1 is shaking and sweating but awake. What do you do?'), back: q('Cho ngay thứ có đường ngấm nhanh, gọi người lớn, ở bên bạn. Bạn lơ mơ thì không cho gì vào miệng, gọi 115.', 'Give fast sugar, call an adult, stay. If your friend is drowsy, give nothing by mouth and call 115.') },
          { id: 'b8db-r5', front: q('Làm sao biết một người có bị đái tháo đường không?', 'How can we know whether someone has diabetes?'), back: q('Thử máu ở cơ sở y tế và để bác sĩ đọc kết quả. Không đoán qua một lần đo ở nhà hay qua kiến.', 'A blood test at a clinic, read by a doctor. Never from one home reading or from ants.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
