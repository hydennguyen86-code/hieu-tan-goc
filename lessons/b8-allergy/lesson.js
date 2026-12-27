/* Lesson: b8-allergy — Dị ứng: hệ miễn dịch báo động nhầm với thứ vô hại; vì sao lần gặp sau mới phát ra; phân biệt với nhiễm bệnh và không dung nạp; tìm thứ gây dị ứng, tránh, nhận ra phản vệ (KHTN 8, Bài 33). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang; trang nào chỉ xem phần trích thì ghi rõ):
 * - Phản vệ là gì, dấu hiệu, bốn mức độ, nằm tại chỗ đầu thấp, nghiêng trái nếu nôn, theo dõi ít nhất 24 giờ, người không phải nhân viên y tế được dùng adrenaline mà người bệnh mang theo khi khẩn cấp:
 *   Bộ Y tế Việt Nam, Thông tư 51/2017/TT-BYT (29/12/2017), Điều 2, 6, Phụ lục I–III, bản sao tại https://thuvienphapluat.vn/van-ban/the-thao-y-te/thong-tu-51-2017-tt-byt-huong-dan-phong-chan-doan-va-xu-tri-phan-ve-320095.aspx (đọc phần đầu tới hết mục IV Phụ lục III).
 * - Dị ứng khác không dung nạp thức ăn, histamin, lượng rất nhỏ cũng gây phản ứng, chất gây dị ứng không dễ hỏng vì nhiệt: Cục Y tế dự phòng, Bộ Y tế (2019-04-11), https://vncdc.gov.vn/cach-du-phong-va-xu-tri-khi-bi-di-ung-thuc-an-nd14930.html (phần trích dài).
 * - Dấu hiệu, gọi cấp cứu, bút adrenaline, nằm kê chân, khó thở thì ngồi, không đứng không đi kể cả khi thấy đỡ: NHS (2023-06-21), https://www.nhs.uk/conditions/anaphylaxis/ . Thử da, thử máu, sổ ghi món ăn, đọc nhãn, đừng tự bỏ món:
 *   NHS (2026-03-05), https://www.nhs.uk/conditions/allergies/ và (2026-08-20) https://www.nhs.uk/conditions/food-allergy/ . Thiếu lactase: NHS (2026-07-08), https://www.nhs.uk/conditions/lactose-intolerance/ .
 *   Giặt chăn ga nước nóng, lau bụi khăn ẩm, giữ nhà khô thoáng: NHS, https://www.nhs.uk/conditions/allergic-rhinitis/ (phần trích).
 * - Tư thế: nằm phẳng, khó thở thì ngồi duỗi chân, bất tỉnh thì nằm nghiêng, đứng hay đi làm huyết áp tụt thêm; phản vệ có thể không có mẩn; viên dị ứng: ASCIA (bản 2026), https://allergy.org.au/hp/anaphylaxis/first-aid-for-anaphylaxis/ ,
 *   https://www.allergy.org.au/hp/anaphylaxis/positioning . Dị ứng thức ăn có thể bắt đầu ở mọi tuổi; thử dương tính chưa chắc là dị ứng; tạm tránh món nghi ngờ trong lúc chờ bác sĩ: ASCIA, https://www.allergy.org.au/patients/food-allergy/faqs và .../ascia-dietary-avoidance-for-food-allergy-faq (phần trích).
 * - Adrenaline là thuốc đầu tiên, tư thế, lợi ích của kê cao chân còn bàn cãi: World Allergy Organization, Anaphylaxis Guidance 2020, https://pmc.ncbi.nlm.nih.gov/articles/PMC7607509/ (phần trích). Thử da phải làm dưới sự giám sát y tế, kết quả phải xem cùng bệnh sử: WAO (2020), https://www.worldallergyorganizationjournal.org/article/S1939-4551(19)31236-0/fulltext (phần trích).
 * - Lần gặp đầu tạo kháng thể, kháng thể gắn lên tế bào, lần sau nhả histamine; khó chịu ở nơi chạm vào: IQWiG (2023-08-08), https://www.ncbi.nlm.nih.gov/books/NBK447112/ ; MedlinePlus, https://medlineplus.gov/ency/article/000812.htm và https://medlineplus.gov/medlineplus-videos/histamine-the-stuff-allergies-are-made-of/ .
 * - Nốt mẩn do huyết tương rò qua khe nhỏ của mạch máu; thuốc kháng histamine không thay được adrenaline; không thử món ăn ở nhà: ACAAI, https://acaai.org/resource/skin-symptoms-itching-hives-etc/ và https://acaai.org/allergies/testing-diagnosis/food-allergy-testing-and-diagnosis/ (phần trích).
 * - Cảm lạnh lây, dị ứng không lây và không gây sốt: NIH News in Health (2022-01), https://newsinhealth.nih.gov/2022/01/it-flu-covid-19-allergies-or-cold .
 * - Bạn dị ứng ở lớp: không đổi hay chia đồ ăn, rửa bằng xà phòng, làm món không có chất gây dị ứng trước, chống trêu chọc: CDC, https://www.cdc.gov/school-health-conditions/media/pdfs/20_316712-A_FA_guide_508tag.pdf (đọc một phần).
 * - Dòng "có thể chứa": người dị ứng nên tránh: FAO/WHO (2024-09-19), https://www.who.int/publications/i/item/B09028 .
 * Thuỷ đậu mọc nốt khoảng 1 đến 3 tuần sau khi lây (câu 4 trong trò Chuyện gì đây): NHS (2025-01-31), https://www.nhs.uk/conditions/chickenpox/ .
 * Khác nhau giữa các nguồn: Bộ Y tế ghi nằm đầu thấp, nôn thì nghiêng trái; NHS và ASCIA ghi nằm phẳng (NHS thêm: có thể kê chân), khó thở thì ngồi. Bài dạy: nằm phẳng kê chân (đầu thấp hơn chân), khó thở thì ngồi duỗi chân, nôn hay lịm thì nằm nghiêng trái, không đứng, không đi.
 * Tên, chuyện, sổ ghi và nhãn trong bài là giả sử. Phần cơ chế nói gọn cho lớp 8 (loại dị ứng qua kháng thể IgE). Bài không thay bác sĩ, không nêu lượng thuốc. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', OCHRE = '#854d0e', PURPLE = '#6d28d9', NB = '\u00a0';
  function nb(s) { return s.replace(/(\d) (phút|giờ|ngày|tuổi|minutes|hours|days)/g, '$1' + NB + '$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function no(x, y, r) { var k = r * 0.7; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#dc2626" stroke-width="6"/>' + path('M' + (x - k) + ',' + (y - k) + ' L' + (x + k) + ',' + (y + k), '#dc2626', 6); }
  function tick(x, y) { return path('M' + (x - 11) + ',' + y + ' l8,9 l15,-19', GREEN, 6); }
  function cross(x, y, k) { return path('M' + x + ',' + (y - 20 * k) + ' V' + (y + 20 * k) + ' M' + (x - 20 * k) + ',' + y + ' H' + (x + 20 * k), RED, 13 * k); }
  function put(x, y, k, rot, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')' + (rot ? ' rotate(' + rot + ')' : '') + '">' + s + '</g>'; }

  /* The molecules: an antibody is a Y whose foot is at (0,0); the allergen is an orange triangle; histamine is a purple dot. */
  function anti(x, y, rot, k) { return '<g class="anti" transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ') scale(' + (k || 1) + ')">' + path('M0,0 V-16 M0,-16 L-11,-29 M0,-16 L11,-29', BLUE, 5) + '</g>'; }
  function tri(x, y, r) { return '<path class="tri" d="M' + x + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r * 0.8) + ' L' + (x - r) + ',' + (y + r * 0.8) + ' Z" fill="#fb923c" stroke="#9a3412" stroke-width="2.5" stroke-linejoin="round"/>'; }
  function hist(x, y) { return dot(x, y, 6, '#a855f7', '#581c87', 'hist'); }
  /* A cell of radius r with antibodies standing on it; n histamine dots inside. */
  var IN = [[0, 0], [-0.45, -0.25], [0.45, -0.25], [-0.3, 0.45], [0.35, 0.42], [0.02, -0.55], [-0.62, 0.2], [0.65, 0.15]];
  function cell(x, y, r, n, angles) {
    var s = '<circle class="cell" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fef3c7" stroke="' + OCHRE + '" stroke-width="3"/>';
    IN.slice(0, n).forEach(function (p) { s += hist(x + p[0] * r * 0.8, y + p[1] * r * 0.8); });
    (angles || []).forEach(function (a) { var g = a * Math.PI / 180; s += anti((x + r * Math.sin(g)).toFixed(1), (y - r * Math.cos(g)).toFixed(1), a); });
    return s;
  }

  function shrimp(x, y, k) { return put(x, y, k, 0, shape('M34,-22 Q0,-40 -26,-14 Q-42,10 -20,30 L-8,20 Q-20,6 -8,-6 Q6,-18 34,-8 Z', '#fdba74', '#9a3412') + path('M-14,-24 L-4,-8 M4,-30 L8,-15 M-32,-2 L-15,2 M34,-20 Q52,-28 48,-44 M34,-16 Q56,-14 60,-30 M4,-13 l4,12 M16,-13 l4,12', '#9a3412', 2.5) + shape('M-20,30 l-16,8 l22,8 l8,-18 Z', '#fdba74', '#9a3412') + dot(24, -19, 2.5, INK, INK)); }
  function mite(x, y, k) { return put(x, y, k, 0, path('M-18,-14 L-32,-28 M-24,0 L-42,-4 M-20,12 L-34,24 M18,-14 L32,-28 M24,0 L42,-4 M20,12 L34,24', LINE, 3.5) + '<ellipse cx="0" cy="0" rx="25" ry="21" fill="#e7e5e4" stroke="' + LINE + '" stroke-width="2.5"/>' + dot(-7, -8, 2.5, INK, INK) + dot(7, -8, 2.5, INK, INK)); }
  function pollen(x, y, k) { var s = '', i; for (i = 0; i < 10; i++) { var a = i * Math.PI / 5; s += path('M' + (24 * Math.cos(a)).toFixed(1) + ',' + (24 * Math.sin(a)).toFixed(1) + ' L' + (34 * Math.cos(a)).toFixed(1) + ',' + (34 * Math.sin(a)).toFixed(1), '#a16207', 5); } return put(x, y, k, 0, s + dot(0, 0, 25, '#fde047', '#a16207') + dot(-7, -6, 4, '#facc15', '#a16207') + dot(9, 5, 5, '#facc15', '#a16207')); }
  function pill(x, y, k) { return put(x, y, k, 0, '<rect x="-34" y="-14" width="68" height="28" rx="14" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + shape('M0,-14 H20 Q34,-14 34,0 Q34,14 20,14 H0 Z', '#38bdf8')); }
  function face(x, y, k, opt) {
    opt = opt || {};
    var mouth = opt.lips ? '<ellipse cx="0" cy="24" rx="13" ry="7" fill="#f87171" stroke="' + RED + '" stroke-width="2.5"/>' : opt.sad ? path('M-9,26 Q0,19 9,26', INK, 3) : path('M-9,22 Q0,30 9,22', INK, 3);
    var spots = opt.spots ? [[-20, 14], [21, 16], [-14, -3], [17, 0]].map(function (p) { return dot(p[0], p[1], 4, '#fb7185', '#e11d48', 'spot'); }).join('') : '';
    return put(x, y, k, 0, shape('M-42,86 Q-42,48 0,48 Q42,48 42,86 Z', opt.shirt || '#bfdbfe') + dot(0, 8, 34, '#f5c9a3') + (opt.long ? shape('M-34,10 Q-46,44 -34,52 L-26,30 Z', '#292524') + shape('M34,10 Q46,44 34,52 L26,30 Z', '#292524') : '') +
      shape('M-34,4 Q-36,-32 0,-32 Q36,-32 34,4 Q0,-14 -34,4 Z', '#292524') + dot(-12, 9, 3, INK, INK) + dot(12, 9, 3, INK, INK) + mouth + spots);
  }
  function virus(x, y, k) { var s = '', i; for (i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += path('M' + (14 * Math.cos(a)).toFixed(1) + ',' + (14 * Math.sin(a)).toFixed(1) + ' L' + (22 * Math.cos(a)).toFixed(1) + ',' + (22 * Math.sin(a)).toFixed(1), '#15803d', 4) + dot((24 * Math.cos(a)).toFixed(1), (24 * Math.sin(a)).toFixed(1), 3, '#15803d', '#15803d'); } return put(x, y, k, 0, s + dot(0, 0, 15, '#86efac', '#15803d')); }

  var plate = '<ellipse cx="92" cy="86" rx="66" ry="24" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>', plate2 = '<ellipse cx="308" cy="86" rx="66" ry="24" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>';
  var figHook = card(plate + shrimp(90, 72, 0.9) + face(92, 146, 0.8, { long: true }) + plate2 + shrimp(306, 72, 0.9) + face(308, 146, 0.8, { long: true, spots: true, sad: true }) + S.arrow(172, 130, 228, 130, LINE) + lab(92, 246, 'tháng trước', 'last month') + lab(308, 246, 'hôm nay', 'today'), 282);
  var figKinds = card(shrimp(76, 62, 1) + mite(196, 62, 1) + pollen(318, 62, 1) + lab(76, 134, 'món ăn', 'food') + lab(196, 134, 'mạt bụi', 'dust mite') + lab(318, 134, 'phấn hoa', 'pollen') + tri(200, 194, 15) + lab(200, 240, 'gọi chung là chất gây dị ứng', 'together: allergens', '#9a3412'), 276);
  var figFirst = card(tri(46, 60, 14) + tri(76, 100, 14) + S.arrow(102, 80, 146, 80, LINE) + dot(200, 80, 38, '#dbeafe', BLUE) + dot(200, 80, 17, '#93c5fd', BLUE) + S.arrow(248, 80, 290, 80, LINE) + anti(322, 74, 0, 1) + anti(356, 98, 0, 1) + anti(322, 124, 0, 1) + lab(60, 160, 'thứ lạ', 'allergen', '#9a3412') + lab(196, 160, 'bạch cầu', 'white cell', BLUE) + lab(326, 160, 'kháng thể', 'antibodies', BLUE), 196);
  var figLoaded = card(put(-34, 0, 1, 0, cell(140, 104, 50, 8, [-90, -45, 0, 45, 90]) + path('M190,60 L232,46', LINE, 2) + path('M166,117 L232,136', LINE, 2)) + lab(206, 52, 'kháng thể', 'antibody', BLUE, 'start') + lab(206, 142, 'túi histamine', 'histamine bags', PURPLE, 'start') + lab(200, 192, 'tế bào ở da, mũi, phổi', 'a cell in skin, nose, lungs', OCHRE), 228);
  var burst = [[92, 146], [120, 164], [148, 172], [180, 166], [206, 150], [230, 132], [74, 122], [234, 168]].map(function (p) { return hist(p[0], p[1]); }).join('');
  var figFire = card(put(-24, 0, 1, 0, cell(150, 98, 46, 0, [-32, 0, 32]) + tri(135, 11 + 14, 12) + tri(166, 11 + 14, 12) + burst + path('M182,26 L200,30', LINE, 2)) + lab(186, 40, 'thứ lạ móc vào', 'allergen hooks on', '#9a3412', 'start') + lab(224, 134, 'histamine ra', 'histamine out', PURPLE, 'start') + lab(126, 212, 'tế bào nhả ra', 'the cell lets go', OCHRE), 248);
  /* Airway cross-sections: outer r equal, the opening shrinks. */
  function ring(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="30" fill="#fda4af" stroke="' + RED + '" stroke-width="3"/><circle class="air" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#e0f2fe" stroke="' + RED + '" stroke-width="2.5"/>'; }
  var skinBump = shape('M20,92 H44 Q72,44 100,92 H124 V122 H20 Z', '#fbcfe8', '#be185d') + path('M20,108 H124', '#dc2626', 5);
  var hand = path('M170,50 l14,12 l-10,12 l16,12 M206,46 l10,14 l-12,10 l14,16 M188,42 v14', '#ea580c', 4) + shape('M156,98 H236 V122 H156 Z', '#f5c9a3');
  var figEffect = card(skinBump + hand + ring(292, 84, 19) + S.arrow(326, 84, 338, 84, LINE, 3) + put(362, 84, 0.62, 0, ring(0, 0, 9)) + lab(72, 160, 'da phồng', 'skin swells', RED) + lab(186, 160, 'ngứa', 'itching', '#9a3412') + lab(314, 160, 'ống thở hẹp', 'airway narrows', RED), 196);
  var nose = shape('M184,46 Q196,66 172,92 Q168,108 186,108 H214 Q232,108 228,92 Q206,66 216,46 Z', '#f5c9a3') + dot(189, 101, 4, INK, INK) + dot(211, 101, 4, INK, INK) + shape('M189,110 q7,12 0,16 q-7,-4 0,-16 Z', '#7dd3fc', '#0369a1', 2) + shape('M211,110 q7,12 0,16 q-7,-4 0,-16 Z', '#7dd3fc', '#0369a1', 2);
  var arm = shape('M20,66 H124 V106 H20 Z', '#f5c9a3') + [[42, 80], [62, 94], [80, 78], [102, 92]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="9" ry="6" fill="#fb7185" stroke="#e11d48" stroke-width="2"/>'; }).join('');
  var lungs = path('M328,40 V68 M328,68 L312,82 M328,68 L344,82', BLUE, 6) + shape('M314,64 Q284,78 288,122 Q306,130 318,118 Z', '#fecdd3', RED) + shape('M342,64 Q372,78 368,122 Q350,130 338,118 Z', '#fecdd3', RED);
  var figPlace = card(arm + nose + lungs + lab(72, 162, 'mẩn, ngứa', 'rash, itch', RED) + lab(200, 162, 'hắt hơi', 'sneezing', BLUE) + lab(328, 162, 'khò khè', 'wheezing', RED), 198);
  var figCold = card(face(56, 40, 0.75, { sad: true }) + virus(116, 48, 0.75) + face(174, 40, 0.75, { sad: true }) + pollen(262, 48, 0.62) + face(330, 40, 0.75, { sad: true, shirt: '#fde68a' }) + path('M220,16 V150', '#94a3b8', 2) + lab(112, 140, 'cảm: có lây', 'a cold: spreads', GREEN) + lab(310, 140, 'không lây', 'not catching', OCHRE), 176);
  var milk = shape('M36,30 H96 L90,112 H42 Z', '#ffffff') + shape('M39,54 H93 L90,112 H42 Z', '#e0f2fe', '#94a3b8', 2);
  var gut = path('M166,44 H230 Q250,44 250,60 Q250,76 230,76 H182 Q164,76 164,92 Q164,108 182,108 H250', '#fda4af', 20) + [[186, 44], [214, 44], [236, 60], [200, 76], [178, 92], [206, 108], [234, 108]].map(function (p, i) { return dot(p[0], p[1], i % 2 ? 6 : 4, '#ffffff', '#0369a1'); }).join('');
  var figMilk = card(milk + S.arrow(108, 74, 140, 74, LINE) + gut + S.arrow(272, 74, 296, 74, LINE) + put(348, 76, 1, 0, dot(0, 0, 32, '#fde68a', OCHRE) + path('M-14,-10 l8,8 M14,-10 l-8,8 M-12,14 Q0,4 12,14', INK, 3.5)) + lab(60, 154, 'sữa', 'milk') + lab(188, 154, 'thiếu enzyme', 'enzyme short', RED) + lab(332, 154, 'đầy bụng', 'bloated', OCHRE), 190);
  var book = '<rect x="24" y="18" width="124" height="112" rx="8" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + path('M44,18 V130', '#ef4444', 2) + path('M56,44 H136 M56,68 H124 M56,92 H136 M56,114 H112', '#94a3b8', 5);
  var clock = dot(196, 44, 24, '#ffffff') + path('M196,44 V28 M196,44 L208,50', INK, 4), bowl = shape('M172,96 H222 Q218,126 204,126 H190 Q176,126 172,96 Z', '#fde68a') + path('M182,84 q-5,-7 0,-14 M197,84 q-5,-7 0,-14 M212,84 q-5,-7 0,-14', '#94a3b8', 3);
  var figDiary = card(book + clock + bowl + S.arrow(240, 74, 282, 74, LINE) + face(334, 44, 0.9, { shirt: '#ffffff' }) + cross(334, 107, 0.4) + lab(86, 162, 'sổ ghi', 'diary') + lab(204, 162, 'giờ, món', 'time, food') + lab(334, 162, 'bác sĩ', 'doctor', BLUE), 198);
  var drops = [[52, 58], [84, 58], [116, 58]].map(function (p, i) { return (i === 1 ? '<ellipse cx="84" cy="80" rx="13" ry="9" fill="#fb7185" stroke="#e11d48" stroke-width="2"/>' : '') + shape('M' + p[0] + ',' + (p[1] - 26) + ' q9,14 0,19 q-9,-5 0,-19 Z', '#38bdf8', BLUE, 2); }).join('');
  var tube = '<rect x="192" y="34" width="26" height="78" rx="12" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + shape('M195,72 H215 V100 Q215,109 205,109 Q195,109 195,100 Z', '#dc2626', '#7f1d1d', 2) + '<rect x="188" y="24" width="34" height="14" rx="4" fill="#7c3aed" stroke="' + LINE + '" stroke-width="2"/>';
  var figTest = card(shape('M18,66 H152 V102 H18 Z', '#f5c9a3') + drops + tube + shrimp(322, 74, 0.8) + no(322, 72, 46) + lab(82, 152, 'thử da', 'skin test') + lab(202, 152, 'thử máu', 'blood') + lab(322, 152, 'tự ăn thử', 'home test', RED), 188);
  var figLabel = card('<rect x="22" y="14" width="356" height="136" rx="10" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + lab(200, 46, 'Thành phần: bột mì, trứng', 'Ingredients: flour, egg') + path('M36,82 H364', '#cbd5e1', 2) + lab(200, 114, 'Có thể chứa: đậu nành', 'May contain: soya', '#9a3412') + lab(200, 184, 'đọc cả hai dòng', 'read both lines', GREEN), 220);
  var bed = shape('M24,74 H140 V104 H24 Z', '#bae6fd') + shape('M24,56 Q48,46 66,58 V76 H24 Z', '#ffffff') + path('M24,40 V122 M140,70 V122', '#92400e', 6);
  var cloth = shape('M170,64 Q196,50 232,60 Q242,84 228,106 Q200,98 172,110 Q162,86 170,64 Z', '#a7f3d0', GREEN) + shape('M242,80 q8,12 0,17 q-8,-5 0,-17 Z', '#38bdf8', BLUE, 2);
  var figMite = card(bed + path('M62,34 q-6,-8 0,-16 M84,34 q-6,-8 0,-16 M106,34 q-6,-8 0,-16', '#ef4444', 3.5) + cloth + mite(330, 80, 0.8) + no(330, 78, 42) + lab(82, 156, 'giặt nóng', 'hot wash') + lab(204, 156, 'khăn ẩm', 'damp cloth') + lab(330, 156, 'mạt bụi', 'dust mites', RED), 192);
  var throat = shape('M168,28 H232 V60 Q214,78 214,96 V126 H186 V96 Q186,78 168,60 Z', '#fecdd3', RED) + path('M200,34 V72 M200,84 V122', BLUE, 5) + path('M192,64 L200,73 208,64', BLUE, 4);
  var dizzy = face(328, 48, 0.8, { sad: true }) + path('M286,34 q-10,-14 4,-22 M370,34 q10,-14 -4,-22', PURPLE, 4);
  var figSigns = card(face(72, 48, 0.8, { lips: true, spots: true }) + throat + dizzy + lab(74, 156, 'lưỡi sưng', 'swelling') + lab(200, 156, 'khó thở', 'breathing', RED) + lab(328, 156, 'choáng', 'dizzy', PURPLE), 192);
  function lying(x, y) { return dot(x, y - 14, 15, '#f5c9a3') + path('M' + (x + 18) + ',' + (y - 9) + ' H' + (x + 74), '#2563eb', 17) + path('M' + (x + 82) + ',' + (y - 9) + ' L' + (x + 126) + ',' + (y - 36), '#475569', 13) + '<rect x="' + (x + 94) + '" y="' + (y - 20) + '" width="44" height="20" rx="5" fill="#fbbf24" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M' + (x - 24) + ',' + (y + 3) + ' H' + (x + 146), '#94a3b8', 4); }
  function sitting(x, y) { return dot(x + 6, y - 70, 15, '#f5c9a3') + path('M' + x + ',' + (y - 46) + ' V' + (y - 13), '#2563eb', 18) + path('M' + (x + 6) + ',' + (y - 9) + ' H' + (x + 72), '#475569', 13) + path('M' + (x - 26) + ',' + (y + 3) + ' H' + (x + 88), '#94a3b8', 4) + path('M' + (x - 17) + ',' + (y - 72) + ' V' + (y - 2), OCHRE, 6); }
  function standing(x, y) { return dot(x, y - 88, 13, '#f5c9a3') + path('M' + x + ',' + (y - 66) + ' V' + (y - 40), '#2563eb', 16) + path('M' + (x - 2) + ',' + (y - 30) + ' L' + (x - 12) + ',' + (y - 4) + ' M' + (x + 2) + ',' + (y - 30) + ' L' + (x + 14) + ',' + (y - 4), '#475569', 9); }
  var figLie = card(lying(42, 110) + tick(100, 40) + sitting(232, 110) + tick(284, 40) + standing(354, 110) + no(354, 64, 38) + lab(104, 150, 'kê cao chân', 'legs up', GREEN) + lab(270, 150, 'nếu khó thở', 'if breathless', GREEN) + lab(248, 206, 'không đứng, không đi', 'no standing, no walking', RED), 242);
  var pen = put(82, 66, 1, 0, '<rect x="-52" y="-14" width="92" height="28" rx="8" fill="#fde047" stroke="' + LINE + '" stroke-width="2.5"/>' + shape('M40,-9 H58 V9 H40 Z', '#fb923c') + '<rect x="-64" y="-9" width="12" height="18" rx="3" fill="#3b82f6" stroke="' + LINE + '" stroke-width="2"/>');
  var van = shape('M206,36 H296 V96 H206 Z', '#ffffff') + shape('M296,54 H324 L342,76 V96 H296 Z', '#e0f2fe') + cross(250, 64, 0.8) + dot(234, 98, 11, '#475569', INK) + dot(314, 98, 11, '#475569', INK) + '<rect x="238" y="26" width="24" height="10" rx="3" fill="#ef4444" stroke="' + LINE + '" stroke-width="2"/>';
  var figPen = card(pen + S.arrow(152, 66, 194, 66, LINE) + van + lab(88, 144, 'bút được kê', 'prescribed pen', OCHRE) + lab(278, 144, 'vẫn tới viện', 'then hospital', RED), 180);
  var figSummary = card(lab(104, 34, 'lần gặp đầu', 'first contact', BLUE) + tri(62, 92, 13) + S.arrow(84, 90, 116, 90, LINE) + anti(142, 104, 0, 1) + lab(300, 34, 'lần sau', 'next time', PURPLE) + cell(270, 122, 24, 0, [0]) + tri(270, 76, 10) + S.arrow(306, 108, 330, 108, LINE) + hist(346, 98) + hist(360, 112) + hist(346, 126) + path('M196,64 V146', '#cbd5e1', 2) + path('M20,166 H380', '#94a3b8', 2) + lab(200, 196, 'tìm đúng thứ, tránh nó', 'find it, then avoid it', GREEN) + path('M20,234 H380', '#94a3b8', 2) + lying(48, 300) + tick(222, 276) + cross(284, 280, 0.9) + S.t(342, 288, '115', '115', { size: 26, weight: 800, fill: RED }) + lab(200, 340, 'phản vệ: gọi, nằm, đừng đi', 'anaphylaxis: call, lie, stay', RED), 376);

  /* p2: skin cut open; the gap in the vessel wall is narrower than a red cell. */
  function rbc(x, y) { return '<ellipse class="rbc" cx="' + x + '" cy="' + y + '" rx="20" ry="13" fill="#f87171" stroke="' + RED + '" stroke-width="3"/>'; }
  var figLeak = card(path('M20,58 H104 Q152,18 200,58 H380', '#be185d', 5) + path('M30,102 H112 M124,102 H176 M188,102 H370 M30,166 H370', RED, 5) + '<rect x="30" y="105" width="340" height="58" fill="#fef9c3" stroke="none" stroke-width="0"/>' + [[62, 134], [134, 140], [206, 130], [278, 138], [344, 132]].map(function (p) { return rbc(p[0], p[1]); }).join('') +
    lab(300, 27, 'mặt da', 'skin surface', '#be185d') + path('M118,98 V84', LINE, 2) + lab(152, 80, '?', '?', RED) + path('M278,152 V182', LINE, 2) + lab(290, 202, 'hồng cầu', 'red cell', RED) + path('M98,152 V182', LINE, 2) + lab(108, 202, 'huyết tương', 'plasma', OCHRE), 238);
  /* p4: five days of a diary. */
  var DAYS = [['Thứ 2', 'Mon', 'trứng, cá', 'egg, fish', 1], ['Thứ 3', 'Tue', 'trứng, sữa', 'egg, milk', 0], ['Thứ 4', 'Wed', 'cá, sữa', 'fish, milk', 1], ['Thứ 5', 'Thu', 'sữa, lạc', 'milk, peanut', 0], ['Thứ 6', 'Fri', 'lạc, cá', 'peanut, fish', 1]];
  var figBook = card('<rect x="10" y="8" width="380" height="346" rx="8" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + lab(24, 36, 'ngày', 'day', BLUE, 'start') + lab(190, 36, 'bữa trưa có', 'lunch had', BLUE) + lab(326, 36, 'da', 'skin', BLUE) +
    DAYS.map(function (d, i) { var y = 92 + i * 56; return path('M14,' + (y - 26) + ' H386', '#cbd5e1', 2) + lab(24, y, d[0], d[1], INK, 'start') + lab(190, y, d[2], d[3]) + lab(326, y, d[4] ? 'nổi mẩn' : 'yên', d[4] ? 'rash' : 'fine', d[4] ? RED : GREEN); }).join(''), 362);

  var altLoaded = q('Một tế bào có các kháng thể hình chữ Y đứng trên mặt, bên trong đầy túi histamine.', 'A cell with Y-shaped antibodies standing on it and full of histamine inside.');
  var altFirst = q('Thứ lạ gặp bạch cầu, bạch cầu làm ra ba kháng thể hình chữ Y.', 'An allergen meets a white cell, which makes three Y-shaped antibodies.');
  var altFire = q('Thứ lạ móc vào kháng thể trên tế bào, histamine tràn ra ngoài.', 'An allergen hooks onto antibodies on a cell and histamine pours out.');
  var altDiary = q('Cuốn sổ, đồng hồ, bát ăn rồi tới bác sĩ.', 'A diary, a clock, a bowl of food, then a doctor.');
  var altLabel = q('Nhãn đồ ăn có dòng thành phần và dòng có thể chứa.', 'A food label with an ingredients line and a may contain line.');
  var altLie = q('Hai tư thế có dấu tích: nằm kê chân cao, ngồi duỗi chân. Tư thế đứng bị gạch chéo.', 'Two positions with a tick: lying with legs raised and sitting with legs out. Standing is crossed out.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-allergy',
    version: 1,
    minutes: 30,
    summary: q('Vì sao cơ thể báo động nhầm với món ăn, mạt bụi, phấn hoa? Tìm thứ gây dị ứng thế nào, và phản vệ thì phải làm gì ngay?', 'Why does the body raise a false alarm at food, dust mites or pollen? How do you find the trigger, and what must be done at once in anaphylaxis?'),
    terms: [q('dị ứng', 'allergy'), q('chất gây dị ứng (dị nguyên)', 'allergen'), q('kháng thể', 'antibody'), q('histamine', 'histamine'), q('nổi mẩn', 'hives, rash'), q('không dung nạp', 'food intolerance'), q('phản vệ', 'anaphylaxis'), q('bút tiêm adrenaline', 'adrenaline pen')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh Viện Đa Khoa Tâm Anh', verified: '2026-12-26', title: q('Dị ứng và cách phòng ngừa hiệu quả', 'Allergy and how to prevent it (Vietnamese)'), url: 'https://www.youtube.com/watch?v=bEVhumyCKH4' },
      { kind: 'video', lang: 'vi', source: 'Báo Sức khỏe & Đời sống', verified: '2026-12-26', title: q('Cẩn trọng với những thực phẩm có thể gây dị ứng', 'Foods that can cause allergy (Vietnamese)'), url: 'https://www.youtube.com/watch?v=3EZ4sIukLOk' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Vì sao có người dị ứng theo mùa? (tiếng Anh)', 'Why do people have seasonal allergies?'), url: 'https://www.youtube.com/watch?v=-q7Fz7NIMWM' }
    ],
    steps: {
      hook: {
        scenario: q('Tháng trước Vy ăn tôm lần đầu, thấy ngon, chẳng sao cả. Hôm nay cả nhà ăn tôm tươi. Mười phút sau, chỉ mình Vy nổi mẩn đỏ và ngứa.', 'Last month Vy tried shrimp for the first time. It was tasty and nothing happened. Today the family eats fresh shrimp. Ten minutes later Vy alone has an itchy red rash.'),
        prompt: q('Con đoán xem, vì sao hôm nay Vy nổi mẩn?', 'What do you think caused the rash today?'),
        figure: { svg: figHook, alt: q('Tháng trước, Vy vui vẻ bên đĩa tôm. Hôm nay, cũng đĩa tôm ấy, mặt Vy có nốt đỏ.', 'Last month Vy is happy with a plate of shrimp. Today, with the same dish, Vy’s face has red spots.') },
        options: [
          { text: q('Tôm hôm nay đã bị ôi', 'Today’s shrimp had gone bad') },
          { text: q('Vy ăn nhiều hơn lần trước', 'Vy ate more than last time') },
          { text: q('Cơ thể Vy coi tôm là kẻ địch', 'Vy’s body fights the shrimp') }
        ],
        answer: 2,
        reveal: q('Tôm tươi, cả nhà ăn đều ổn. Cơ thể Vy lại tưởng tôm là kẻ địch và báo động nhầm. Đó là dị ứng. Vy cần báo bố mẹ, đi khám và chưa ăn lại tôm. Nhưng sao lần đầu lại không thấy gì?', 'The shrimp was fresh and everyone else is fine. Vy’s body mistook it for an enemy and raised a false alarm. That is an allergy. Vy should tell a parent, see a doctor and not eat shrimp again for now. But why did nothing show the first time?')
      },
      explore: {
        intro: q('Chuyện và nhãn dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The stories and labels below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-allergy/alarm-lab',
        tasks: [
          { id: 'b8al-t1', auto: true, text: q('Mở Chuyện gì đây? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is going on? Get 4 cases right on the first guess.') },
          { id: 'b8al-t2', auto: true, text: q('Mở Đọc nhãn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Read the label. Get 4 cases right on the first guess.') },
          { id: 'b8al-t3', auto: false, text: q('Hỏi bố mẹ: trong nhà có ai dị ứng thuốc hay món gì không? Ghi lại rồi đánh dấu.', 'Ask your parents whether anyone at home is allergic to a medicine or a food. Write it down, then tick.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Báo động nhầm diễn ra thế nào', 'How the false alarm works'),
            items: [
              { svg: figKinds, alt: q('Con tôm, con mạt bụi và hạt phấn hoa.', 'A shrimp, a dust mite and a pollen grain.'), text: q('Món ăn, mạt bụi, phấn hoa vốn vô hại. Ở người dị ứng, hệ miễn dịch lại coi chúng là kẻ địch.', 'Food, dust mites and pollen do no harm to most people. In someone with an allergy, the immune system treats them as enemies.') },
              { svg: figFirst, alt: altFirst, text: q('Những lần gặp đầu, bạch cầu lặng lẽ làm ra kháng thể. Mỗi loại kháng thể chỉ khớp với một loại chất.', 'At the first contacts, white cells quietly make antibodies. Each kind of antibody fits only one kind of substance.') },
              { svg: figLoaded, alt: altLoaded, text: q('Kháng thể đứng chờ trên những tế bào ở da, mũi, phổi, ruột. Trong các tế bào này có sẵn nhiều túi histamine.', 'The antibodies wait on cells in the skin, nose, lungs and gut. These cells already hold many little bags of histamine.') },
              { svg: figFire, alt: altFire, text: q('Lần sau gặp lại, thứ ấy móc vào kháng thể. Tế bào nhả histamine ra, thường chỉ sau vài phút.', 'Next time, the substance hooks onto the antibodies. The cells let histamine out, often within minutes.') },
              { svg: figEffect, alt: q('Da phồng lên, da bị ngứa, và một ống thở có lòng ống hẹp lại.', 'Skin swelling, skin itching, and an airway whose opening gets narrower.'), text: q('Histamine làm mạch máu nhỏ hở ra, da ngứa và sưng. Ở phổi, nó làm cơ quanh ống thở siết lại.', 'Histamine makes small blood vessels leaky, so skin itches and swells. In the lungs it makes the muscles around the airways tighten.') },
              { svg: figPlace, alt: q('Cánh tay nổi mẩn, cái mũi chảy nước và hai lá phổi.', 'An arm with a rash, a runny nose and two lungs.'), text: q('Thứ lạ chạm đâu thường khó chịu ở đó: da, mũi, ống thở. Món ăn và thuốc có thể ảnh hưởng cả người.', 'Trouble usually shows where contact happens: skin, nose or airways. Food and medicine can affect the whole body.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Ăn được nhiều năm rồi thì không thể dị ứng nữa? Không phải. Dị ứng có thể bắt đầu ở bất cứ tuổi nào.', 'You have eaten it for years, so you cannot become allergic? Not true. An allergy can start at any age.') },
          { type: 'check', question: mc('b8al-c1', 'explain',
            q('Khoa dị ứng mạt bụi. Giả sử tế bào ở mũi Khoa vẫn mang kháng thể, nhưng bên trong chẳng còn chất gì để nhả ra. Khoa giũ tấm chăn cũ thì sao?', 'Khoa is allergic to dust mites. Suppose the cells in Khoa’s nose still carry antibodies but have nothing left inside to let out. What happens when Khoa shakes an old blanket?'), [
              [q('Vẫn hắt hơi như cũ, vì kháng thể vẫn bám mạt bụi', 'Sneezing as before, as the antibodies still hold on to mites'), q('Kháng thể bám được rồi. Nhưng thứ gì mới làm mũi ngứa và chảy nước?', 'The antibodies do hold on. But what is it that makes a nose itch and run?')],
              [q('Hắt hơi nhiều hơn, vì mạt bụi chui vào tế bào', 'More sneezing, as the mites get inside the cells'), q('Con xem lại hình: thứ lạ móc ở mặt ngoài hay chui vào trong tế bào?', 'Look at the picture again: does the allergen hook on outside or go inside the cell?')],
              [q('Mũi gần như yên, dù kháng thể vẫn nhận ra mạt bụi', 'The nose stays almost calm, though the mites are still recognised'), q('Còi báo có người bấm mà không kêu.', 'Someone presses the alarm, but it makes no sound.'), true],
              [q('Mũi yên, vì mạt bụi không còn khớp với kháng thể', 'The nose stays calm, as the mites no longer fit the antibodies'), q('Đề bài có nói kháng thể bị đổi khác không?', 'Does the story say the antibodies have changed?')]
            ], q('Kháng thể chỉ nhận ra, còn histamine mới gây ngứa, sưng, chảy mũi. Thuốc kháng histamine dựa vào ý này. Nó chặn histamine, chứ không xoá dị ứng.', 'Antibodies only recognise. Histamine does the itching, swelling and dripping. Antihistamine medicines use this idea: they block histamine but do not remove the allergy.')) },
          {
            type: 'chain',
            title: q('Giống dị ứng mà không phải', 'Looks like allergy, but is not'),
            items: [
              { svg: figCold, alt: q('Hai bạn lây virus cho nhau. Một bạn khác hắt hơi vì phấn hoa.', 'Two children pass a virus between them. Another sneezes because of pollen.'), text: q('Cảm lạnh do virus, lây được, có khi sốt. Dị ứng không lây và không gây sốt, hết gặp thứ ấy thì dịu đi.', 'A cold comes from a virus, spreads, and may bring fever. An allergy does not spread or cause fever, and eases when contact ends.') },
              { svg: figMilk, alt: q('Cốc sữa, đoạn ruột có nhiều bọt khí và khuôn mặt khó chịu.', 'A glass of milk, a gut full of gas bubbles and an unhappy face.'), text: q('Không dung nạp là chuyện tiêu hoá, không phải miễn dịch. Người thiếu enzyme lactase uống sữa vào dễ đầy bụng.', 'Intolerance is about digestion, not immunity. People short of the enzyme lactase easily feel bloated after milk.') }
            ]
          },
          {
            type: 'chain',
            title: q('Tìm ra và tránh đi', 'Find it and avoid it'),
            items: [
              { svg: figDiary, alt: altDiary, text: q('Con ghi sổ: mấy giờ, đã ăn hay gặp gì, người thấy thế nào. Bác sĩ đọc sổ để biết nên thử thứ gì.', 'Keep a diary: what time, what you ate or met, how you felt. The doctor reads it to decide what to test.') },
              { svg: figTest, alt: q('Ba giọt thử trên cẳng tay, một chỗ sưng; ống máu; con tôm bị gạch chéo.', 'Three test drops on a forearm, one swollen; a tube of blood; a shrimp crossed out.'), text: q('Bác sĩ thử trên da hoặc thử máu, có sẵn thuốc cấp cứu. Đừng bao giờ tự ăn thử hay cho bạn ăn thử.', 'A doctor tests the skin or blood, with emergency medicine at hand. Never test a food on yourself or on a friend.') },
              { svg: figLabel, alt: altLabel, text: q('Mua đồ gói thì đọc hết thành phần và cả dòng “có thể chứa”. Món không có nhãn thì hỏi người nấu.', 'On packaged food, read all the ingredients and the “may contain” line. If there is no label, ask the cook.') },
              { svg: figMite, alt: q('Chiếc giường, khăn ẩm và con mạt bụi bị gạch chéo.', 'A bed, a damp cloth and a crossed-out dust mite.'), text: q('Dị ứng mạt bụi thì giặt chăn ga bằng nước nóng đều đặn, lau bụi bằng khăn ẩm, giữ phòng khô thoáng.', 'For dust mite allergy, wash bedding hot and often, dust with a damp cloth, and keep the room dry and airy.') }
            ]
          },
          {
            type: 'chain',
            title: q('Khi bị phản vệ', 'In anaphylaxis'),
            items: [
              { svg: figSigns, alt: q('Mặt có môi sưng, cổ họng bị hẹp và một bạn choáng váng.', 'A face with swollen lips, a narrowed throat and a dizzy child.'), text: q('Phản vệ là dị ứng rất nặng, tới rất nhanh. Dấu hiệu: lưỡi hay họng sưng, khàn giọng, khó thở, choáng, ngất.', 'Anaphylaxis is a very severe, very fast allergic reaction. Signs: swollen tongue or throat, hoarse voice, trouble breathing, dizziness, fainting.') },
              { svg: figLie, alt: altLie, text: q('Gọi người lớn và 115. Cho nằm yên, kê cao chân; khó thở thì ngồi duỗi chân. Không đứng, không đi.', 'Call an adult and 115. Lie still, legs raised; if breathing is hard, sit with legs out. No standing, no walking.') },
              { svg: figPen, alt: q('Bút tiêm adrenaline, mũi tên rồi tới xe cứu thương.', 'An adrenaline pen, an arrow, then an ambulance.'), text: q('Ai được bác sĩ kê bút tiêm adrenaline thì dùng ngay, theo hướng dẫn trên bút. Dùng xong vẫn phải tới bệnh viện.', 'Anyone prescribed an adrenaline pen uses it at once, following the instructions on it. A hospital visit is still needed afterwards.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Không nổi mẩn thì không phải phản vệ? Sai. Có người khó thở hay choáng mà da vẫn bình thường.', 'No rash means no anaphylaxis? Wrong. Some people have trouble breathing or feel faint while their skin looks normal.') },
          { type: 'callout', kind: 'warning', text: q('Nghi phản vệ thì gọi 115 ngay, đừng chờ xem. Người bệnh nôn hay lịm đi: đặt nằm nghiêng bên trái. Ngừng thở: người lớn ép tim theo lời 115.', 'If you suspect anaphylaxis, call 115 now; do not wait. Vomiting or passing out: lay the person on the left side. Not breathing: an adult gives chest compressions as 115 directs.') },
          { type: 'check', question: mc('b8al-c2', 'real-world',
            q('Minh bị ong đốt, nổi mẩn, choáng. Cô đã gọi 115, cho Minh nằm kê chân. Lát sau Minh bảo: “Con đỡ rồi, con ra cổng đón xe.” Làm gì đây?', 'After a bee sting Minh has a rash and feels faint. The teacher called 115 and laid Minh down, legs raised. Soon Minh says, “I’m better. I’ll wait at the gate.” What now?'), [
              [q('Bảo Minh nằm yên, chờ nhân viên y tế vào tận nơi', 'Keep Minh lying down until the medics come in'), q('Thấy đỡ chưa có nghĩa là đã qua.', 'Feeling better does not mean it is over.'), true],
              [q('Cho Minh đi, nhưng hai bạn dìu thật chắc hai bên', 'Let Minh go, with two friends holding on tightly'), q('Hai bạn giữ được người khỏi ngã. Còn huyết áp của Minh thì ai giữ?', 'Friends can stop a fall. Can they stop blood pressure from dropping?')],
              [q('Cho Minh ngồi dậy uống cốc nước rồi hẵng đi ra', 'Sit Minh up for a glass of water before going out'), q('Minh đang choáng. Nước vào bụng có kịp đưa máu về tim không?', 'Minh has been faint. Would water in the stomach bring blood back to the heart in time?')],
              [q('Gọi lại 115 báo xe khỏi tới, vì Minh đã đỡ hẳn', 'Tell 115 not to come, as Minh is fine again'), q('Phản ứng có thể nặng lại. Lúc ấy ai có thuốc và oxy?', 'The reaction can get worse again. Who would have medicine and oxygen then?')]
            ], q('Khi phản vệ, huyết áp có thể tụt rất nhanh. Nằm giúp máu về tim. Đứng dậy hay đi làm huyết áp tụt thêm, kể cả khi thấy đỡ. Tới bệnh viện, Minh còn được theo dõi nhiều giờ.', 'In anaphylaxis blood pressure can fall very fast. Lying down helps blood return to the heart. Standing or walking can make it fall further, even when a person feels better. In hospital Minh will be watched for hours.')) },
          { type: 'callout', kind: 'real', text: q('Lớp có bạn dị ứng: rửa tay sau khi ăn, đừng đổi đồ ăn, hỏi bạn chơi và ăn gì được. Đừng trêu, đừng ép.', 'A classmate has an allergy? Wash your hands after eating, do not swap food, ask what is safe. Never tease, never push.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Lần gặp đầu tạo kháng thể, lần sau tế bào nhả histamine. Tìm đúng thứ gây dị ứng rồi tránh. Phản vệ thì gọi 115 và nằm yên.', 'First contact makes antibodies; next time a cell lets histamine out. Find the trigger and avoid it. In anaphylaxis call 115 and lie still.') },
        keyPoints: [
          { svg: figKinds, alt: q('Con tôm, con mạt bụi và hạt phấn hoa.', 'A shrimp, a dust mite and a pollen grain.'), text: q('Dị ứng là hệ miễn dịch báo động nhầm.', 'An allergy is a false alarm of the immune system.') },
          { svg: figFirst, alt: altFirst, text: q('Lần đầu tạo kháng thể, chưa thấy gì.', 'First contact makes antibodies; nothing shows yet.') },
          { svg: figFire, alt: altFire, text: q('Gặp lại, tế bào nhả histamine: ngứa, sưng, khó thở.', 'Next time, histamine comes out: itching, swelling, hard breathing.') },
          { svg: figDiary, alt: altDiary, text: q('Ghi sổ, để bác sĩ thử. Không tự ăn thử.', 'Keep a diary, let a doctor test. No home tests.') },
          { svg: figLabel, alt: altLabel, text: q('Đọc nhãn, cả dòng “có thể chứa”.', 'Read labels, including the “may contain” line.') },
          { svg: figLie, alt: altLie, text: q('Phản vệ: gọi 115, nằm kê chân, không đứng, không đi.', 'Anaphylaxis: call 115, lie with legs raised, no standing or walking.') }
        ],
        links: [
          { lesson: 'b8-circulation', note: q('Máu gồm những gì, và các mạch máu nhỏ nằm ở đâu.', 'What blood is made of, and where the small vessels are.') },
          { lesson: 'b8-herd-immunity', note: q('Khi hệ miễn dịch nhận đúng kẻ địch thì cả cộng đồng được lợi.', 'When the immune system spots the right enemy, the whole community gains.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8al-p1', type: 'order', kind: 'explain',
            prompt: q('Chuyện của Hải và con ong bị xáo trộn. Con xếp lại từ lúc bắt đầu.', 'The story of Hai and the bees is mixed up. Put it in order from the start.'),
            items: [
              { text: q('Năm ngoái Hải bị ong đốt lần đầu, chỗ đốt sưng đau rồi khỏi.', 'Last year Hai is stung for the first time. The spot hurts, then heals.') },
              { text: q('Người Hải làm ra kháng thể khớp với nọc ong mà Hải không hay.', 'Without Hai noticing, the body makes antibodies that fit bee venom.') },
              { text: q('Các kháng thể ấy tìm tới đứng trên tế bào ở da và phổi.', 'Those antibodies settle on cells in the skin and lungs.') },
              { text: q('Hè này Hải lại bị đốt, nọc ong móc vào kháng thể.', 'This summer Hai is stung again and the venom hooks onto the antibodies.') },
              { text: q('Histamine tràn ra, Hải nổi mẩn cả ở chỗ không bị đốt.', 'Histamine pours out and a rash appears even where there was no sting.') }
            ],
            wrongFeedback: q('Kháng thể phải có mặt ở đúng chỗ thì nọc ong mới có cái mà móc vào.', 'The antibodies must be in place before the venom has anything to hook onto.'),
            explain: q('Lần đầu chỉ là lúc chuẩn bị, nên Hải không biết mình đã dị ứng. Nổi mẩn cả ở chỗ không bị đốt thì báo người lớn ngay. Thêm khó thở hay choáng thì gọi 115.', 'The first sting only gets things ready, so Hai does not know about the allergy. A rash away from the sting means tell an adult at once. If breathing is hard or Hai feels faint, call 115.')
          },
          mc('b8al-p2', 'connect',
            q('Nối với bài Máu và hệ tuần hoàn. Histamine làm thành mạch hở ra những khe hẹp như hình. Da phồng lên thành nốt mẩn, nhưng không bầm tím. Thứ rò ra chủ yếu là gì?', 'Link to the lesson on blood. Histamine opens narrow gaps in the vessel wall, as shown. The skin swells into a bump but does not bruise. What mostly leaks out?'), [
              [q('Hồng cầu, vì chúng có nhiều nhất trong các tế bào máu', 'Red cells, as they are the most common blood cells'), q('Hồng cầu tràn ra dưới da thì chỗ ấy có màu gì? Con nhớ lại một vết bầm.', 'What colour is skin when red cells spill under it? Think of a bruise.')],
              [q('Huyết tương, vì chất lỏng lách được qua khe hẹp', 'Plasma, as a liquid can slip through narrow gaps'), q('Con so bề rộng của khe với cỡ hồng cầu trong hình là thấy.', 'Compare the gap with the size of a red cell in the picture.'), true],
              [q('Tiểu cầu, vì chúng phải tới bịt chỗ mạch bị hở', 'Platelets, as they must come and seal the open vessel'), q('Tiểu cầu là những mảnh rất nhỏ. Chúng có đủ làm da phồng lên không?', 'Platelets are tiny pieces. Are there enough of them to raise the skin?')],
              [q('Mồ hôi, vì da đang nóng và ngứa nên toát ra', 'Sweat, as the skin is hot and itchy'), q('Mồ hôi do tuyến riêng tiết ra và chảy lên mặt da. Trong hình có tuyến ấy không?', 'Sweat comes from its own glands and flows onto the skin. Do you see such a gland here?')]
            ], q('Chất lỏng rò ra đọng dưới da nên nốt mẩn phồng lên. Hồng cầu ở lại trong mạch nên không có vết bầm. Mỗi nốt thường lặn sau vài phút tới vài giờ.', 'The liquid collects under the skin and raises a bump. Red cells stay in the vessel, so there is no bruise. Each bump usually fades in minutes to hours.'),
            { svg: figLeak, alt: q('Da cắt dọc, có chỗ phồng. Mạch máu bên dưới có hai khe hẹp trên thành, bên trong là huyết tương và các hồng cầu.', 'Skin cut open with a raised spot. The blood vessel below has two narrow gaps in its wall and holds plasma and red cells.') }),
          mc('b8al-p3', 'find-error',
            q('Mùa hoa nở, Thảo cứ hắt hơi, bác sĩ bảo là dị ứng phấn hoa. Người bán hàng nói: “Do sức đề kháng kém đấy. Uống lọ bổ này cho nó mạnh lên là hết.” Lời ấy sai ở đâu?', 'Thao sneezes when flowers are out; a doctor says it is pollen allergy. A seller says, “Your immunity is weak. This tonic will make it stronger and the sneezing will stop.” What is wrong with that?'), [
              [q('Phải uống đủ ba lọ thì sức đề kháng mới tăng lên', 'It takes three bottles to raise immunity'), q('Con nghĩ lại xem, đề kháng của Thảo có đang yếu không đã.', 'First think: is Thao’s immunity weak at all?')],
              [q('Thuốc bổ phải uống từ trước khi mùa hoa bắt đầu', 'The tonic must be taken before the flower season'), q('Đổi ngày uống thì lí do người bán đưa ra có đúng hơn không?', 'Would a different date make the seller’s reason any truer?')],
              [q('Hắt hơi là do phấn hoa có độc, chẳng do cơ thể', 'The sneezing comes from poison in the pollen, not the body'), q('Bạn ngồi cạnh cũng hít phấn hoa ấy. Vì sao bạn không sao?', 'The child next to Thao breathes in the same pollen. Why is that child fine?')],
              [q('Hệ miễn dịch của Thảo đâu có yếu, nó nhận nhầm', 'Thao’s immune system is not weak; it picked the wrong target'), q('Nó vẫn làm việc hăng hái, chỉ là nhằm vào thứ vô hại.', 'It works hard, but against something harmless.'), true]
            ], q('Dị ứng là phản ứng quá mức với thứ vô hại, không phải vì đề kháng kém. Thảo nên hỏi bác sĩ cách tránh phấn hoa và thuốc nào hợp, đừng uống lọ thuốc không rõ là gì.', 'An allergy is too strong a reaction to something harmless, not a sign of weak defences. Thao should ask the doctor how to avoid pollen and which medicine suits, not take an unknown tonic.')),
          mc('b8al-p4', 'real-world',
            q('Vy hay nổi mẩn sau bữa trưa nên ghi sổ năm ngày như hình (chuyện giả sử). Mai Vy đi khám. Vy nên dùng cuốn sổ thế nào?', 'Vy often gets a rash after lunch and keeps the five-day diary in the picture (made-up story). Vy sees a doctor tomorrow. How should Vy use the diary?'), [
              [q('Tối nay ăn riêng món cá một lần nữa để biết cho chắc', 'Eat only fish once more tonight to be sure'), q('Phản ứng lần sau nhẹ hay nặng, có ai đoán trước được không?', 'Can anyone tell in advance how strong the next reaction will be?')],
              [q('Từ nay bỏ hẳn cả bốn món cá, trứng, sữa và lạc', 'Give up fish, eggs, milk and peanuts for good'), q('Con dò những ngày da yên: hôm ấy Vy đã ăn được món nào?', 'Check the days with calm skin. Which foods were fine then?')],
              [q('Đưa bác sĩ xem, chỉ vào món cá, và chưa ăn lại món ấy', 'Show it to the doctor, point to fish, and not eat fish for now'), q('Món này có mặt đủ ba ngày nổi mẩn, vắng ở hai ngày da yên.', 'It is there on all three rash days and missing on both calm days.'), true],
              [q('Đưa bác sĩ xem, chỉ vào món trứng, và vẫn ăn cá như cũ', 'Show it to the doctor, point to eggs, and keep eating fish'), q('Con xem dòng thứ 3: hôm ấy có trứng, da Vy thế nào?', 'Look at Tuesday: there was egg. How was the skin?')]
            ], q('Cuốn sổ mới cho manh mối, chưa phải kết luận. Bác sĩ sẽ hỏi thêm rồi chọn cách thử an toàn. Trong lúc chờ, Vy tránh món đang nghi, còn những món khác vẫn ăn.', 'The diary gives a clue, not a verdict. The doctor will ask more and choose a safe test. Until then Vy avoids the suspect food and keeps eating the others.'),
            { svg: figBook, alt: q('Sổ của Vy. Thứ 2: trứng, cá, nổi mẩn. Thứ 3: trứng, sữa, yên. Thứ 4: cá, sữa, nổi mẩn. Thứ 5: sữa, lạc, yên. Thứ 6: lạc, cá, nổi mẩn.', 'Vy’s diary. Monday: egg, fish, rash. Tuesday: egg, milk, fine. Wednesday: fish, milk, rash. Thursday: milk, peanut, fine. Friday: peanut, fish, rash.') }),
          mc('b8al-p5', 'find-error',
            q('Vừa ăn miếng bánh lạc, Hân nổi mẩn, giọng khàn dần, thở nghe rít. Nam đưa viên thuốc dị ứng: “Uống đi rồi ngồi chờ, mẩn lặn là ổn.” Nam nhầm ở đâu?', 'After a bite of peanut cake, Han has a rash, a voice getting hoarse and noisy breathing. Nam offers an allergy pill: “Take this and wait. When the rash fades you’re fine.” What is Nam’s mistake?'), [
              [q('Giọng khàn, thở rít là cấp cứu, không ngồi chờ được', 'Hoarse and noisy breathing is an emergency; no waiting'), q('Đường thở đang hẹp dần, còn nốt mẩn chỉ là phần nhìn thấy.', 'The airway is closing. The rash is only the part you can see.'), true],
              [q('Phải uống kèm thật nhiều nước thì mẩn mới mau lặn', 'Han needs lots of water with it so the rash fades faster'), q('Nam và con đều đang nhìn vào nốt mẩn. Còn tiếng rít từ đâu ra?', 'You and Nam are both watching the rash. Where does the noise come from?')],
              [q('Phải chờ đủ một giờ, vì viên thuốc cần thời gian ngấm', 'Han must wait a full hour for the pill to work'), q('Trong một giờ ấy, họng của Hân có thể ra sao?', 'What could happen to Han’s throat during that hour?')],
              [q('Phải nằm ngủ một giấc thì người mới lại sức nhanh', 'Han should have a sleep to recover faster'), q('Ngủ rồi thì ai biết Hân còn thở được hay không?', 'If Han is asleep, who will notice that breathing has stopped?')]
            ], q('Viên thuốc dị ứng không thay được adrenaline khi phản vệ. Gọi người lớn và 115 ngay. Hân có bút bác sĩ kê thì dùng liền, rồi ngồi hoặc nằm yên chờ xe.', 'An allergy pill cannot replace adrenaline in anaphylaxis. Call an adult and 115 at once. If Han has a prescribed pen, it is used right away; then Han sits or lies still until help comes.')),
          mc('b8al-p6', 'what-if',
            q('Huy dị ứng lạc. Ở tiệc lớp, Tú vừa cắt kẹo lạc, lau con dao bằng giấy khô. Nếu Tú lấy luôn dao ấy cắt bánh mì cho Huy thì điều gì có thể xảy ra?', 'Huy is allergic to peanuts. At the class party, Tu cuts peanut candy and wipes the knife with dry paper. What could happen if Tu then cuts bread for Huy with it?'), [
              [q('Không sao, vì bánh mì của Huy đâu có làm từ lạc', 'Nothing, as Huy’s bread is not made with peanuts'), q('Bánh không có lạc, nhưng lưỡi dao vừa đi qua thứ gì?', 'The bread has none. But what has the blade just been through?')],
              [q('Không sao, nếu đem miếng bánh ấy nướng lại cho nóng', 'Nothing, if the bread is toasted again'), q('Sức nóng diệt vi khuẩn. Thứ làm Huy dị ứng có phải vi khuẩn không?', 'Heat kills bacteria. Is Huy’s trigger a bacterium?')],
              [q('Huy chỉ hơi đầy bụng, mà phải ăn hết cả ổ mới bị', 'Huy just feels a bit bloated, and only after a whole loaf'), q('Con đang tả chuyện không dung nạp. Huy thuộc trường hợp nào?', 'That describes an intolerance. Which of the two does Huy have?')],
              [q('Huy có thể bị dị ứng, dù bánh chỉ dính chút xíu', 'Huy may have a reaction, even from a tiny smear'), q('Kháng thể chỉ cần gặp rất ít là đã nhận ra.', 'Antibodies need very little to recognise it.'), true]
            ], q('Lau khô chưa sạch hết. Cách tốt là cắt phần của Huy trước bằng dao và thớt sạch, hoặc rửa dao bằng xà phòng. Rửa tay bằng xà phòng nữa.', 'Wiping does not remove it all. Better to cut Huy’s share first with a clean knife and board, or wash the knife with soap. Wash hands with soap as well.'))
        ]
      },
      apply: {
        intro: q('Ba tình huống ngoài đời đang chờ con quyết định.', 'Three real situations are waiting for your decision.'),
        questions: [
          mc('b8al-a1', 'real-world',
            q('Bác sĩ khám và thử kĩ, kết luận Nam chỉ dị ứng tôm. Bà lo cho cháu, bắt kiêng thêm gà, trứng, thịt bò “cho lành”. Nam nên thưa với bà thế nào?', 'After careful tests the doctor says Nam is allergic to shrimp only. Worried, Grandma also bans chicken, eggs and beef “to be safe”. What should Nam tell her?'), [
              [q('Cháu kiêng hết ạ, đã dị ứng thì món nào cũng dễ bị', 'I’ll avoid them all; an allergy makes every food risky'), q('Kháng thể của Nam khớp với mọi món, hay chỉ với một thứ?', 'Do Nam’s antibodies fit every food, or just one?')],
              [q('Cháu vẫn ăn gà, trứng, bò ạ, cháu chỉ tránh tôm', 'I can eat chicken, eggs and beef; I only avoid shrimp'), q('Kháng thể khớp thứ nào thì tránh thứ ấy.', 'Avoid what the antibodies fit.'), true],
              [q('Cháu kiêng một tháng ạ, rồi cháu ăn thử lại món tôm', 'I’ll avoid them for a month, then try shrimp again'), q('Ai mới được cho Nam ăn thử tôm, và ở đâu thì an toàn?', 'Who may let Nam try shrimp, and where would it be safe?')],
              [q('Cháu ăn được cả tôm ạ, miễn là bà nấu cho thật chín', 'I can even eat shrimp if you cook it well'), q('Nấu chín diệt mầm bệnh. Ở đây có mầm bệnh nào không?', 'Cooking kills germs. Is there a germ in this story?')]
            ], q('Kháng thể của Nam chỉ khớp chất trong tôm. Kiêng thừa món thì dễ thiếu chất. Những món họ hàng với tôm như cua, ghẹ thì hỏi bác sĩ. Nam cảm ơn bà rồi mời bà cùng đọc lời dặn.', 'Nam’s antibodies fit something in shrimp only. Banning extra foods can leave a child short of nutrients. For relatives of shrimp such as crab, ask the doctor. Nam can thank Grandma and read the doctor’s note with her.')),
          mc('b8al-a2', 'real-world',
            q('Na 13 tuổi dị ứng hạt điều, vừa ăn nhầm. Môi sưng, thở khò khè. Mẹ đã dùng bút bác sĩ kê và gọi 115. Mẹ cho Na nằm thẳng thì Na thở càng khó. Đổi tư thế nào?', 'Na, 13 years old, is allergic to cashews and ate some by mistake. Lips swell; breathing is wheezy. Mum has used the prescribed pen and called 115. Lying flat makes breathing harder. Which position now?'), [
              [q('Ngồi tựa lưng, hai chân duỗi thẳng ra phía trước', 'Sitting against something, both legs stretched out'), q('Phổi dễ lấy khí hơn mà Na vẫn không phải đứng.', 'The lungs get air more easily and Na still does not stand.'), true],
              [q('Đứng dậy, vịn vào vai mẹ để phổi được nở rộng', 'Standing, holding Mum’s shoulder so the lungs open'), q('Phổi thì rộng, nhưng máu có kịp về tim khi Na đứng không?', 'The lungs may open, but does blood get back to the heart when Na stands?')],
              [q('Mẹ cõng trên lưng, đi qua đi lại cho dễ thở hơn', 'On Mum’s back, being walked up and down'), q('Lúc này người Na nằm, ngồi hay đang bị dựng đứng?', 'Is Na’s body lying, sitting or upright this way?')],
              [q('Vẫn nằm thẳng, vì phản vệ thì ai cũng phải nằm', 'Still flat, as everyone must lie down in anaphylaxis'), q('Na vừa cho biết điều gì khi nằm? Lời dặn có thêm một trường hợp nữa.', 'What did Na just show when lying flat? The advice has one more case.')]
            ], q('Khó thở thì cho ngồi, nhưng chân vẫn duỗi để máu dễ về tim. Nếu Na nôn hay lịm đi thì đặt nằm nghiêng bên trái. Mẹ báo 115 mọi thay đổi và ở cạnh Na.', 'If breathing is hard, sit up, but keep the legs out so blood returns to the heart. If Na vomits or passes out, lay Na on the left side. Mum tells 115 about any change and stays close.')),
          {
            id: 'b8al-a3', type: 'open', kind: 'explain',
            prompt: q('Nhóm lớp nhắn: “Huy cứ kêu dị ứng lạc, chắc làm quá thôi. Mai liên hoan, tụi mình giấu tí lạc vào bánh của Huy xem có sao không!” Con trả lời thế nào?', 'In the class chat: “Huy keeps going on about a peanut allergy. Probably just fuss. At tomorrow’s party let’s hide a bit of peanut in Huy’s cake and see!” What do you write back?'),
            points: [
              q('Dừng ngay: chút xíu cũng có thể làm Huy ngạt thở, nguy hiểm tính mạng. Báo thầy cô.', 'Stop it at once: a tiny bit could stop Huy breathing and be life-threatening. Tell a teacher.'),
              q('Giải thích Huy không làm quá: hệ miễn dịch báo động nhầm, Huy không tự điều khiển được.', 'Explain that Huy is not fussing: the immune system raises a false alarm that Huy cannot control.'),
              q('Nêu một việc tử tế: hỏi Huy ăn được gì, chọn món cả lớp ăn chung được.', 'Name one kind thing: ask what Huy can eat and choose food everyone can share.')
            ],
            model: q('Đừng làm thế, nguy hiểm thật đấy. Huy dị ứng thì chỉ chút xíu lạc cũng có thể sưng họng, không thở được. Huy có làm quá đâu, cơ thể bạn ấy tự báo động nhầm. Tớ sẽ báo cô để cả lớp cùng giữ an toàn. Mai mình hỏi Huy ăn được món gì rồi mua món đó cho cả lớp nhé.', 'Please don’t. It is really dangerous. With an allergy, even a tiny bit of peanut can make Huy’s throat swell until breathing stops. Huy is not making it up; the body raises a false alarm by itself. I’ll tell our teacher so we can all keep it safe. Tomorrow let’s ask what Huy can eat and buy that for the whole class.'),
            explain: q('Cho người dị ứng ăn thử không bao giờ là trò đùa. Con nói thẳng, không mắng ai, và nhờ thầy cô giúp.', 'Testing someone’s allergy is never a joke. Be clear, do not insult anyone, and get a teacher’s help.')
          }
        ],
        mission: q('Con cùng bố mẹ đọc nhãn ba gói đồ ăn trong bếp: tìm dòng thành phần và dòng “có thể chứa”. Rồi cả nhà viết số 115 và địa chỉ nhà, dán ở chỗ ai cũng thấy.', 'With your parents, read the labels on three packets in the kitchen. Find the ingredients and any “may contain” line. Then write 115 and your address and put them where everyone can see.')
      },
      review: {
        cards: [
          { id: 'b8al-r1', front: q('Dị ứng là gì?', 'What is an allergy?'), back: q('Hệ miễn dịch phản ứng với thứ vô hại như món ăn, mạt bụi, phấn hoa, cứ như gặp kẻ địch.', 'The immune system reacts to something harmless, such as food, dust mites or pollen, as if it were an enemy.') },
          { id: 'b8al-r2', front: q('Vì sao lần gặp đầu thường chưa thấy gì?', 'Why does the first contact often show nothing?'), back: q('Lúc ấy cơ thể mới làm ra kháng thể, đặt lên tế bào. Lần sau gặp lại, tế bào mới nhả histamine.', 'The body is only making antibodies and placing them on cells. At a later contact those cells let histamine out.') },
          { id: 'b8al-r3', front: q('Dị ứng khác cảm lạnh và không dung nạp ở đâu?', 'How does an allergy differ from a cold and from an intolerance?'), back: q('Cảm lạnh do virus và lây. Không dung nạp là chuyện tiêu hoá. Dị ứng là chuyện miễn dịch, không lây.', 'A cold comes from a virus and spreads. An intolerance is about digestion. An allergy is about immunity and does not spread.') },
          { id: 'b8al-r4', front: q('Nghi dị ứng một món thì tìm ra bằng cách nào?', 'If you suspect a food, how do you find out?'), back: q('Ghi sổ giờ ăn, món ăn, dấu hiệu rồi đưa bác sĩ. Bác sĩ thử trên da hay thử máu. Không tự ăn thử.', 'Note the time, the food and the signs, and show a doctor. The doctor tests skin or blood. Never test it at home.') },
          { id: 'b8al-r5', front: q('Gặp người bị phản vệ thì làm gì?', 'What do you do in anaphylaxis?'), back: q('Gọi người lớn và 115, dùng bút adrenaline nếu đã được kê. Nằm kê chân, khó thở thì ngồi. Không đứng, không đi.', 'Call an adult and 115; use the adrenaline pen if prescribed. Lie with legs raised, or sit if breathing is hard. No standing or walking.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
