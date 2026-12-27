/* Lesson: b8-liver — Lá gan làm gì cả ngày: máu từ ruột qua gan trước, gan cất và trả glucose, làm mật, xử lí chất độc; giữ gan khoẻ, phòng viêm gan (KHTN 8, Bài 32). */
/* Nguồn đọc ngày 2026-12-26 (qua công cụ đọc trang; chỗ ghi “phần trích” là chỉ đọc đoạn trích, chưa mở cả trang):
 * - Gan ở bụng trên bên phải, dưới cơ hoành, chừng 1,4 kg ở người lớn; máu từ cơ quan tiêu hoá theo tĩnh mạch cửa tới gan, mang chất dinh dưỡng, thuốc, chất độc; cất đường thành glycogen, đường huyết thấp thì trả ra;
 *   làm mật; đổi ammonia thành urea; bỏ rượu và chất sinh ra từ thuốc khỏi máu; cất sắt, đồng, vitamin: InformedHealth/IQWiG, NCBI Bookshelf (2023-02-28), https://www.ncbi.nlm.nih.gov/books/NBK279393/ .
 * - Túi mật giữ mật giữa các bữa, tới bữa bóp mật xuống ruột non: NIDDK (2026-11-10), https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works .
 * - Glycogen ở gan giữ đường huyết khi đói và lúc vận động; glycogen ở cơ không trả glucose ra máu: StatPearls (2026-03-21), https://www.ncbi.nlm.nih.gov/books/NBK539802/ .
 * - Thuốc nuốt qua gan trước, có thuốc bị gan xử lí gần hết; nitroglycerin ngậm dưới lưỡi tránh được chặng ấy: StatPearls, First-Pass Effect (2023-11-03), https://www.ncbi.nlm.nih.gov/books/NBK551679/ .
 * - Paracetamol: gan biến một phần nhỏ thành chất độc rồi trung hoà, vượt sức gan thì hại tế bào gan; nhiều tên thuốc cùng chứa chất này: Cổng thông tin Bộ Y tế (2014-09-16, đọc phần trích),
 *   https://moh.gov.vn/tin-tong-hop/-/asset_publisher/k206Q9qkZOqn/content/thuoc-paracetamol-khong-vo-hai-nhu-ta-nghi . Chỉ cần nghi quá liều là đưa đi viện, tổn thương gan rõ dần sau 24–48 giờ, người bệnh gan phải hỏi bác sĩ:
 *   Bệnh viện Nhi Trung ương (2019-08-16, đọc phần trích), https://benhviennhitrunguong.gov.vn/tu-truong-hop-tre-suy-gan-tinh-mang-nguy-kich-do-ngo-doc-paracetamol-khi-nao-nen-uong-dung-bao-nhieu-la-du.html .
 *   Dấu hiệu có thể tới 12 giờ sau mới có, mang theo vỏ thuốc, chữa sớm thì dễ hồi phục: MedlinePlus (2025-01-08), https://medlineplus.gov/ency/article/002598.htm .
 * - “Thải độc gan” không được khuyên dùng, chưa có bằng chứng tốt, có sản phẩm làm hại gan: Johns Hopkins Medicine (2026-04-22, đọc phần trích), https://www.hopkinsmedicine.org/health/expert-qa/detoxing-your-liver-fact-versus-fiction ;
 *   một người tổn thương gan sau một tháng uống trà thảo mộc thải độc gan: Case Rep Gastroenterol 2022;16:612, https://karger.com/crg/article/16/3/612/822648 .
 * - Viêm gan A, E theo thức ăn, nước uống nhiễm bẩn; B, C qua máu, B hay truyền từ mẹ sang con lúc sinh; vaccine A và B, B trong 24 giờ sau sinh; chưa có vaccine C; vaccine E chỉ có ở vài nước:
 *   WHO, Hepatitis A, C, E (2026-07-28) và Hepatitis B (2026-12-11), https://www.who.int/news-room/fact-sheets/detail/hepatitis-a (… -b, -c, -e). Bản tiếng Việt: WHO Việt Nam, Viêm gan vi rút: Những điều bạn cần biết (2020),
 *   https://iris.who.int/server/api/core/bitstreams/830f562b-f49d-4601-b3e7-4fff2537126d/content .
 * - Viêm gan B không lây qua ăn uống, dùng chung bát đũa, ôm, ho; có thể lây qua máu, vết thương hở, bàn chải đánh răng, dao cạo dính máu: CDC (2026-11-10), https://www.cdc.gov/hepatitis-b/prevention/index.html ;
 *   Viện Pasteur TP.HCM (2024-04-05, đọc phần trích), http://www.pasteurhcm.gov.vn/news/benh-viem-gan-virut-b-va-vac-xin-phong-ngua-4039.html . Bệnh viện Nhi Trung ương (2023-05-11, phần trích) cũng dặn tránh chạm vào máu.
 * - Gan nhiễm mỡ ở trẻ em: ít dấu hiệu, có phần do gene; bớt đồ uống thêm đường, vận động nhiều hơn; hỏi bác sĩ trước khi dùng thảo mộc: NIDDK (2025-10-03), https://www.niddk.nih.gov/health-information/liver-disease/nafld-nash-children/all-content .
 * - Vàng mắt, vàng da, nước tiểu sẫm: cần khám gấp; vàng da ở trẻ mới sinh hay gặp và thường không hại: NHS (2024-01-22), https://www.nhs.uk/conditions/jaundice/ .
 * Việt Nam và nước ngoài: liều paracetamol ghi trong các trang khác nhau, nên bài không nêu liều nào, chỉ dạy theo lời dặn của bác sĩ, dược sĩ. WHO nêu nước bọt có thể có virus viêm gan B, còn CDC, Viện Pasteur nói rõ không lây qua dùng chung bát đũa.
 * Tên, chuyện và số đo của các bạn trong bài là giả sử. Hình vẽ để hiểu, không theo tỉ lệ thật. Bài không thay bác sĩ, không chẩn đoán. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-liver/liver-lab'].model.draw, liver = D.liver, sugar = D.sugar, toxin = D.toxin, harmless = D.harmless, virus = D.virus, ROUTE = D.ROUTE;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', OCHRE = '#854d0e', BROWN = '#7c2d12', BILE = '#65a30d', NB = '\u00a0';
  function nb(s) { return s.replace(/(\d) (kg|g|giờ|ngày|hours|days)(?![a-zà-ỹ])/g, '$1' + NB + '$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK }); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  function arrow(x1, x2, y, col) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 12) + ',' + (y - 11) + ' L' + x2 + ',' + y + ' ' + (x2 - 12) + ',' + (y + 11), col || LINE, 5); }

  function person(shirt, skin) { return shape('M-46,86 Q-46,38 0,38 Q46,38 46,86 Z', shirt) + dot(0, 4, 32, skin || '#f5d0b0') + '<path d="M-32,0 Q-34,-34 0,-34 Q34,-34 32,0 Q0,-16 -32,0 Z" fill="#292524"/>' + dot(-11, 7, 3, INK, INK) + dot(11, 7, 3, INK, INK) + path('M-8,19 Q0,25 8,19', INK, 3); }
  function gall(x, y, k) { return put(x, y, k, shape('M0,-16 Q15,-10 13,8 A13,13 0 0 1 -13,8 Q-15,-10 0,-16 Z', BILE, '#3f6212', 3)); }
  function pill(x, y, k) { return put(x, y, k, '<rect x="-24" y="-11" width="48" height="22" rx="11" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + shape('M0,-11 H13 A11,11 0 0 1 13,11 H0 Z', '#fb7185')); }
  function leaf(x, y, k) { return put(x, y, k, shape('M-30,16 Q-26,-26 30,-26 Q28,26 -30,16 Z', '#4ade80', GREEN, 3) + path('M-38,24 L16,-14', GREEN, 3)); }
  function mug(x, y, k) { return put(x, y, k, path('M24,-10 Q46,-10 44,8 Q42,22 24,20', LINE, 6) + shape('M-26,-22 H26 L22,32 H-22 Z', '#f8fafc') + shape('M-24,-14 H24 L23,-4 H-23 Z', '#a3a34a', '#65651f') + path('M-10,-30 q-7,-8 0,-14 q6,-6 0,-12 M8,-30 q-7,-8 0,-14 q6,-6 0,-12', '#94a3b8', 4)); }
  function gut(x, y, k) { return put(x, y, k, path('M-34,-26 H26 Q42,-26 42,-13 Q42,0 26,0 H-24 Q-40,0 -40,13 Q-40,26 -24,26 H36', '#be185d', 20, ' stroke-linecap="round"') + path('M-34,-26 H26 Q42,-26 42,-13 Q42,0 26,0 H-24 Q-40,0 -40,13 Q-40,26 -24,26 H36', '#fbcfe8', 14, ' stroke-linecap="round"')); }
  function heart(x, y, k) { return put(x, y, k, shape('M0,36 Q-44,4 -38,-16 Q-32,-34 -14,-30 Q-4,-28 0,-16 Q4,-28 14,-30 Q32,-34 38,-16 Q44,4 0,36 Z', '#f43f5e', '#881337', 3)); }
  function syringe(x, y, k) { return put(x, y, k, '<rect x="-30" y="-10" width="52" height="20" rx="3" fill="#e0f2fe" stroke="' + LINE + '" stroke-width="3"/>' + path('M22,0 H50 M-30,0 H-48 M-48,-12 V12', LINE, 4) + '<rect x="-6" y="-7" width="26" height="14" fill="#7dd3fc" stroke="#0369a1" stroke-width="1.5"/>'); }
  function baby(x, y, k) { return put(x, y, k, shape('M-50,30 Q-58,-18 -18,-24 H20 Q52,-16 50,30 Z', '#fef9c3') + dot(-26, -10, 20, '#f5d0b0') + path('M-36,-11 q4,5 8,0 M-22,-11 q4,5 8,0 M-30,0 q5,4 9,0', INK, 2.5)); }
  function drops(x, y) { return [[0, 0], [-24, -8], [22, -14], [-12, 20], [14, 18], [36, 10], [-38, 14], [-4, -24], [40, -28], [-32, -30]].map(function (p) { return dot(x + p[0], y + p[1], 8.5, '#fde047', '#a16207', 'fat'); }).join(''); }
  function fatty(x, y, k) { return put(x, y, k, liver('#e0a458') + [[-48, -14], [-30, -24], [-12, -10], [-46, 12], [-26, 4], [0, -28], [26, -26], [28, -8], [46, -18], [-38, 28]].map(function (p) { return dot(p[0], p[1], 6, '#fef08a', '#a16207', 'fat'); }).join('')); }

  var figHook = card(put(82, 62, 0.95, person('#ddd6fe')) + mug(196, 96, 1.05) + '<rect x="266" y="22" width="106" height="120" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' + leaf(319, 62, 0.9) + put(319, 110, 0.42, liver()) + lab(82, 178, 'chị Hà', 'Ha') + lab(296, 178, 'trà “mát gan”', '“liver tea”', GREEN), 210);
  var figBody = card(shape('M120,14 Q86,30 82,100 L92,216 H268 L278,100 Q274,30 240,14 Z', '#fef3c7', '#d6a35c', 3) + path('M90,78 Q180,38 270,78', OCHRE, 5) + shape('M196,96 Q246,80 250,112 Q250,152 204,154 Q190,150 200,134 Q214,122 196,96 Z', '#fecdd3', '#e11d48', 2.5) + put(160, 112, 0.88, liver()) + gall(152, 148, 0.8) + lab(282, 44, 'cơ hoành', 'diaphragm', OCHRE, 'start') + path('M104,112 L74,112', LINE, 2) + lab(64, 120, 'gan', 'liver', BROWN, 'end') + path('M153,162 L166,224', LINE, 2) + lab(172, 250, 'túi mật', 'gallbladder', GREEN), 280);
  var figPath = card(gut(66, 70, 0.95) + arrow(116, 142, 70, RED) + put(210, 70, 0.84, liver()) + arrow(274, 300, 70, RED) + heart(346, 70, 0.95) + lab(66, 146, 'ruột', 'gut') + lab(210, 146, 'gan', 'liver', BROWN) + lab(346, 146, 'tim', 'heart', RED), 178);
  function flow(kind, vi, en) { return card(D.vessels() + D.FLOW[kind]() + lab(200, 180, vi, en, BROWN), 212); }
  var figStore = flow('keep', 'sau bữa ăn: cất bớt', 'after a meal: store some'), figReturn = flow('give', 'giữa hai bữa: trả ra', 'between meals: give back');
  var figBile = card(put(110, 66, 1.05, liver()) + path('M118,100 Q136,150 208,148', BILE, 7) + gall(114, 118, 1.1) + shape('M208,120 H388 V176 H208 Z', '#fbcfe8', '#be185d', 3) + [230, 262, 294, 326].map(function (x, i) { return dot(x, 142 + 12 * (i % 2), 6, BILE, '#3f6212'); }).join('') + lab(74, 170, 'túi mật', 'gallbladder', GREEN) + lab(298, 92, 'ruột non', 'small intestine', '#9d174d'), 200);
  function enzyme(x, y) { return put(x, y, 0.8, shape('M-13,-9 A15,15 0 1 1 -13,9 L0,0 Z', '#60a5fa', '#1e3a8a', 2.5)); }
  var figDrops = card(dot(88, 74, 44, '#fde047', '#a16207', 'fat') + enzyme(28, 74) + enzyme(146, 74) + arrow(172, 214, 74, BILE) + drops(300, 74) + [[250, 56], [350, 112], [282, 122], [318, 40], [366, 62], [262, 112]].map(function (p) { return enzyme(p[0], p[1]); }).join('') + lab(88, 156, 'một giọt to', 'one big drop') + lab(292, 156, 'nhiều giọt nhỏ', 'many small drops', GREEN), 188);
  var figDetox = card(put(34, 50, 0.72, shape('M-24,-34 H24 L18,34 H-18 Z', '#fef9c3') + shape('M-22,-14 H22 L18,34 H-18 Z', '#fbbf24', '#b45309')) + pill(34, 98, 0.9) + toxin(34, 138) + arrow(64, 90, 92) + put(158, 92, 0.86, liver()) + arrow(216, 242, 62, GREEN) + arrow(216, 242, 122, GREEN) + harmless(230, 38) + harmless(230, 146) + lab(254, 70, 'nước tiểu', 'urine', OCHRE, 'start') + lab(254, 130, 'xuống ruột', 'the gut', GREEN, 'start'), 184);
  function dose(x, n, sick) { var s = put(x, 78, 1, liver(sick)), i; for (i = 0; i < n; i++) s += toxin(x - 48 + 17 * (i % 6), 58 + 18 * Math.floor(i / 6), 'load'); return s; }
  var figLimit = card(dose(102, 3) + dose(300, 14, '#78716c') + path('M200,14 V166', '#cbd5e1', 2) + lab(102, 158, 'đúng liều', 'right dose', GREEN) + lab(300, 158, 'quá sức gan', 'too much', RED), 190);
  var figHerb = card(leaf(66, 46, 0.95) + pill(66, 104, 1.05) + arrow(118, 160, 76) + put(236, 76, 0.98, liver()) + path('M340,40 L372,98 H308 Z', RED, 5, ' stroke-linejoin="round"') + path('M340,60 V78', RED, 6) + dot(340, 88, 2.5, RED, RED) + lab(92, 158, 'lá, thuốc bổ', 'herbs, pills', GREEN) + lab(286, 158, 'có loại hại', 'some do harm', RED), 190);
  var hands = shape('M-52,16 Q-30,-10 4,-8 L40,-4 Q50,2 40,10 L6,14 Q-20,34 -52,34 Z', '#f5d0b0') + dot(6, -20, 7, '#e0f2fe', '#0369a1') + dot(-12, -26, 10, '#e0f2fe', '#0369a1') + dot(24, -26, 9, '#e0f2fe', '#0369a1');
  var figAE = card(put(84, 72, 1.15, ROUTE.food) + virus(84, 94, 0.5) + path('M190,14 V150', '#cbd5e1', 2) + put(296, 74, 1.3, hands) + lab(94, 154, 'đồ ăn, nước', 'food, water', RED) + lab(296, 154, 'rửa tay', 'wash hands', GREEN), 186);
  var figBC = card(put(62, 66, 1, ROUTE.blood) + syringe(188, 66, 0.95) + baby(322, 74, 1) + lab(62, 146, 'máu', 'blood', RED) + lab(182, 146, 'kim tiêm', 'needle') + lab(322, 146, 'lúc sinh', 'at birth', OCHRE), 178);
  function vial(x, name) { return '<rect x="' + (x - 26) + '" y="38" width="52" height="72" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/><rect x="' + (x - 18) + '" y="22" width="36" height="16" rx="3" fill="#94a3b8" stroke="' + LINE + '" stroke-width="2"/>' + same(x, 86, name, BLUE, 32); }
  var figVaccine = card(vial(56, 'A') + vial(134, 'B') + syringe(222, 74, 0.8) + baby(326, 78, 1) + lab(92, 146, 'có vaccine', 'vaccines exist', BLUE) + lab(300, 146, 'B: 24 giờ đầu', 'B: within 24 h', OCHRE), 178);
  var figFat = card(put(102, 74, 1.1, liver()) + fatty(298, 74, 1.1) + lab(102, 156, 'gan khoẻ', 'healthy', GREEN) + lab(298, 156, 'gan nhiễm mỡ', 'fatty liver', OCHRE), 188);
  var figFriends = card(put(120, 60, 0.85, person('#bfdbfe')) + put(284, 60, 0.85, person('#bbf7d0', '#e8b98d')) + shape('M20,138 H384 V152 H20 Z', '#d6a35c', OCHRE) + put(200, 104, 0.8, ROUTE.food) + lab(202, 186, 'vẫn ăn cùng nhau', 'still eat together', GREEN), 218);
  var figSummary = card(gut(62, 62, 0.8) + arrow(108, 136, 62, RED) + put(206, 62, 0.88, liver()) + arrow(272, 300, 62, RED) + heart(346, 62, 0.8) + lab(200, 122, 'máu từ ruột qua gan trước', 'gut blood visits the liver first', BROWN) +
    path('M20,158 H380', '#94a3b8', 2) + [0, 1, 2, 3, 4, 5].map(function (i) { return sugar(48 + 16 * (i % 3), 180 + 16 * Math.floor(i / 3)); }).join('') + lab(64, 230, 'đường', 'sugar', OCHRE) + gall(200, 186, 1.05) + lab(200, 230, 'mật', 'bile', GREEN) + toxin(316, 188) + arrow(330, 352, 188) + harmless(366, 188) + lab(330, 230, 'chất độc', 'toxins', '#581c87') +
    path('M20,264 H380', '#94a3b8', 2) + put(62, 304, 0.8, hands) + lab(62, 362, 'rửa tay', 'wash', BLUE) + vial2(172) + lab(172, 362, 'tiêm', 'vaccine', BLUE) + pill(306, 304, 1.15) + lab(306, 362, 'đúng lời dặn', 'as directed', RED), 396);
  function vial2(x) { return '<rect x="' + (x - 20) + '" y="284" width="40" height="48" rx="7" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/><rect x="' + (x - 13) + '" y="272" width="26" height="12" rx="3" fill="#94a3b8" stroke="' + LINE + '" stroke-width="2"/>'; }

  /* p2: glucose in the blood entering and leaving a liver, two measurements (made up). */
  var figTwice = card([['Lần 1', 'Test 1', ['8,6', '8.6'], ['6,9', '6.9'], 68], ['Lần 2', 'Test 2', ['4,4', '4.4'], ['5,1', '5.1'], 176]].map(function (r) {
    var y = r[4]; return lab(14, y + 8, r[0], r[1], BLUE, 'start') + lab(128, y + 8, r[2][0], r[2][1], INK) + arrow(156, 180, y, RED) + put(238, y, 0.7, liver()) + arrow(292, 316, y, RED) + lab(350, y + 8, r[3][0], r[3][1], INK);
  }).join('') + path('M14,122 H386', '#cbd5e1', 2) + lab(128, 26, 'vào gan', 'in') + lab(312, 26, 'ra khỏi gan', 'out'), 220);
  /* p4: four things in a home. */
  var figHome = card(put(62, 60, 0.95, ROUTE.food) + path('M96,26 L118,96 M106,24 L126,94', OCHRE, 4) + put(200, 66, 1, path('M-40,18 L18,-14', '#2563eb', 11, ' stroke-linecap="round"') + path('M14,-28 L22,-14 M22,-32 L30,-18 M30,-36 L38,-22', LINE, 5)) + shape('M286,40 H380 V90 H286 Z', '#ddd6fe', '#6d28d9') + path('M286,64 H380 M318,40 V90 M350,40 V90', '#6d28d9', 2.5) +
    put(62, 194, 1, '<rect x="-16" y="-38" width="32" height="76" rx="8" fill="#334155" stroke="#0f172a" stroke-width="2.5"/>' + dot(0, -24, 5, '#ef4444') + dot(0, -6, 4, '#ffffff') + dot(0, 8, 4, '#ffffff') + dot(0, 22, 4, '#ffffff')) + lab(64, 126, 'bát đũa', 'bowl') + lab(196, 126, 'bàn chải', 'toothbrush') + lab(334, 126, 'chăn', 'blanket') + lab(96, 202, 'điều khiển tivi', 'TV remote', INK, 'start'), 244);

  var altPath = q('Máu từ ruột chảy tới gan, rồi mới từ gan về tim.', 'Blood flows from the gut to the liver, and only then to the heart.');
  var altStore = q('Máu vào gan có nhiều hạt đường, gan giữ lại nhiều hạt, máu ra còn ít hơn.', 'Many sugar grains enter the liver, many stay inside, fewer leave.');
  var altBile = q('Gan làm mật, túi mật nhỏ màu xanh nằm dưới gan, mật theo ống chảy xuống ruột non.', 'The liver makes bile, a small green gallbladder sits below, and bile runs down a duct to the small intestine.');
  var altDetox = q('Rượu, viên thuốc và chất thải vào gan, đi ra thành các hạt màu xanh, một phần theo nước tiểu, một phần xuống ruột.', 'Alcohol, a pill and waste enter the liver and leave as green grains, some in urine, some into the gut.');
  var altAE = q('Bát thức ăn có virus và hai bàn tay đang rửa với xà phòng.', 'A bowl of food with a virus, and hands being washed with soap.');
  var altVaccine = q('Hai lọ vaccine ghi A và B, một ống tiêm và em bé mới sinh.', 'Two vaccine bottles marked A and B, a syringe and a newborn baby.');
  var altLimit = q('Bên trái gan có ít chất độc, vẫn khoẻ. Bên phải gan đầy chất độc, đổi màu xám.', 'Left: a liver with few harmful grains is fine. Right: a liver full of them has turned grey.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-liver',
    version: 1,
    minutes: 30,
    summary: q('Gan làm những việc gì cho cơ thể suốt ngày đêm? Con giữ lá gan khoẻ và phòng viêm gan bằng cách nào?', 'What does the liver do for the body day and night? How can you keep it healthy and prevent hepatitis?'),
    terms: [q('gan', 'liver'), q('túi mật', 'gallbladder'), q('dịch mật', 'bile'), q('glycogen (glucose cất trong gan)', 'glycogen (stored glucose)'), q('viêm gan', 'hepatitis'), q('virus viêm gan', 'hepatitis virus'), q('gan nhiễm mỡ', 'fatty liver'), q('vaccine', 'vaccine')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh viện ĐKQT Vinmec', verified: '2026-12-26', title: q('Chức năng của gan đối với cơ thể', 'What the liver does for the body (Vietnamese)'), url: 'https://www.youtube.com/watch?v=GBnw9ZfeRhA' },
      { kind: 'video', lang: 'vi', source: 'THVL Tổng Hợp', verified: '2026-12-26', title: q('Cảnh báo bệnh gan nhiễm mỡ ở trẻ em', 'Fatty liver in children: a warning (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ab2bsbSam-Q' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Lá gan làm gì? (tiếng Anh)', 'What does the liver do? - Emma Bryce'), url: 'https://www.youtube.com/watch?v=wbh3SjzydnQ' }
    ],
    steps: {
      hook: {
        scenario: q('Sau Tết ăn uống linh đình, chị Hà mua trên mạng một gói trà thảo mộc “mát gan, thải độc”. Chị định uống cả tháng: “Toàn lá cây thôi mà. Uống cho lá gan được nghỉ.”', 'After weeks of Tet feasting, Ha buys a herbal tea online that promises to “cool and detox the liver”. She plans to drink it for a month: “It’s only leaves. It will give my liver a rest.”'),
        prompt: q('Trong tháng ấy, lá gan của chị Hà thế nào?', 'What happens to Ha’s liver during that month?'),
        figure: { svg: figHook, alt: q('Chị Hà bên tách trà nóng và gói trà có in hình lá cây, hình lá gan.', 'Ha beside a hot mug and a tea packet with a leaf and a liver printed on it.') },
        options: [
          { text: q('Được nghỉ, vì trà quét chất độc giúp gan', 'It rests, as the tea sweeps the toxins away') },
          { text: q('Vẫn như thường, vì lá cây thì vô hại', 'Nothing changes, as leaves are harmless') },
          { text: q('Có thêm việc, và có khi còn bị hại', 'It gets extra work and may even be harmed') }
        ],
        answer: 2,
        reveal: q('Lá cây cũng chứa nhiều chất. Ngấm vào máu rồi, chúng đều tới gan, và gan phải xử lí thêm. Không phải ai uống cũng bị hại, nhưng đã có người bị tổn thương gan sau một tháng uống trà “thải độc gan”. Vậy ngày thường lá gan tự làm những gì?', 'Leaves contain many substances too. Once in the blood they all reach the liver, which has to deal with them. Not everyone is harmed, but one person’s liver was damaged after a month of “liver detox” tea. So what does a liver do by itself every day?')
      },
      explore: {
        intro: q('Các chuyện dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The stories below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-liver/liver-lab',
        tasks: [
          { id: 'b8lv-t1', auto: true, text: q('Mở Gan đang làm gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is the liver doing? Get 4 cases right on the first guess.') },
          { id: 'b8lv-t2', auto: true, text: q('Mở Virus đi đường nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way does the virus go? Get 4 cases right on the first guess.') },
          { id: 'b8lv-t3', auto: false, text: q('Đặt tay phải lên mấy xương sườn dưới cùng bên phải. Phần lớn lá gan nằm sau đó. Tìm được rồi thì đánh dấu.', 'Put your right hand on your lowest ribs on the right side. Most of your liver is behind them. Tick when you have found the spot.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Kho đường của cơ thể', 'The body’s sugar store'),
            items: [
              { svg: figBody, alt: q('Thân người nhìn từ trước. Gan to nằm dưới cơ hoành, lệch về bên phải của người ấy. Túi mật nhỏ nằm dưới gan.', 'A body from the front. The large liver lies under the diaphragm, mostly on the person’s right. A small gallbladder sits below it.'), text: q('Gan nằm ở bụng trên, lệch bên phải, ngay dưới cơ hoành. Gan người lớn nặng chừng 1,4 kg.', 'The liver is in the upper belly, mostly on the right, just under the diaphragm. An adult’s weighs about 1.4 kg.') },
              { svg: figPath, alt: altPath, text: q('Máu từ dạ dày và ruột không về tim ngay. Nó ghé gan trước, mang theo chất dinh dưỡng, thuốc và cả chất độc.', 'Blood from the stomach and gut does not go straight to the heart. It visits the liver first, carrying nutrients, medicines and toxins.') },
              { svg: figStore, alt: altStore, text: q('Ăn xong, máu tới gan rất nhiều glucose. Gan giữ bớt lại và cất dưới dạng glycogen.', 'After a meal, the blood reaching the liver is rich in glucose. The liver keeps some and stores it as glycogen.') },
              { svg: figReturn, alt: q('Ít hạt đường vào gan. Gan lấy đường trong kho ra, máu ra khỏi gan có nhiều hạt hơn.', 'Few sugar grains enter. The liver takes sugar from its store, so more grains leave.'), text: q('Giữa hai bữa, đường huyết hạ dần. Gan đổi glycogen lại thành glucose rồi trả vào máu.', 'Between meals, blood sugar slowly falls. The liver turns glycogen back into glucose and returns it to the blood.') }
            ]
          },
          {
            type: 'chain',
            title: q('Xưởng làm mật và xử lí chất độc', 'Making bile, dealing with toxins'),
            items: [
              { svg: figBile, alt: altBile, text: q('Gan còn làm ra dịch mật. Túi mật giữ mật lại, tới bữa thì bóp cho mật chảy xuống ruột non.', 'The liver also makes bile. The gallbladder keeps it, then squeezes it into the small intestine at mealtimes.') },
              { svg: figDrops, alt: q('Một giọt mỡ to chỉ có hai enzyme bám quanh. Chia thành nhiều giọt nhỏ thì có sáu enzyme bám vào.', 'One big fat drop has two enzymes around it. Split into many small drops, it has six.'), text: q('Mật chia mỡ thành nhiều giọt nhỏ. Enzyme có thêm chỗ bám nên cắt mỡ nhanh hơn.', 'Bile splits fat into many small drops. Enzymes get more surface to work on, so they cut the fat faster.') },
              { svg: figDetox, alt: altDetox, text: q('Gặp rượu, thuốc, chất thải, gan đổi chúng thành dạng dễ thải. Chúng theo nước tiểu hoặc theo mật xuống ruột.', 'The liver changes alcohol, medicines and waste into forms that are easier to remove. They leave in urine, or in bile through the gut.') },
              { svg: figLimit, alt: altLimit, text: q('Sức gan có hạn. Paracetamol đúng liều thì gan lo được, quá liều thì chất độc sinh ra làm hỏng tế bào gan.', 'The liver has a limit. It copes with the right dose of paracetamol; an overdose produces a poison that damages liver cells.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Lâu lâu phải “thải độc gan”? Không cần. Gan tự làm việc ấy ngày đêm. Chưa có bằng chứng tốt là trà hay thuốc thải độc giúp được gan.', 'Does a liver need a “detox” now and then? No. It does that job day and night. There is no good evidence that detox teas or pills help.') },
          { type: 'check', question: mc('b8lv-c1', 'real-world',
            q('Ông có thuốc chữa đau thắt ngực. Bác sĩ dặn ngậm dưới lưỡi cho ngấm thẳng vào máu. Nếu nuốt, thuốc mất gần hết tác dụng. Vì sao?', 'Grandpa has a medicine for chest pain. The doctor says to keep it under the tongue so it soaks straight into the blood. If swallowed, it loses most of its effect. Why?'), [
              [q('Nuốt thì thuốc đi theo thức ăn ra ngoài, không vào máu', 'When swallowed it leaves with the food and never enters the blood'), q('Thuốc nuốt vẫn ngấm qua thành ruột vào máu. Con theo dòng máu ấy xem nó tới đâu.', 'A swallowed medicine still passes through the gut wall into the blood. Follow that blood.')],
              [q('Dưới lưỡi có loại enzyme riêng làm thuốc mạnh lên', 'Under the tongue a special enzyme makes the medicine stronger'), q('Ngậm hay nuốt thì vẫn viên thuốc ấy. Con so hai con đường nó đi.', 'It is the same pill either way. Compare the two routes it takes.')],
              [q('Nuốt thì thuốc qua gan trước, bị gan đổi gần hết', 'When swallowed it meets the liver first and most of it is changed'), q('Ngậm dưới lưỡi thì thuốc tới tim mà chưa phải ghé gan.', 'From under the tongue it reaches the heart before visiting the liver.'), true],
              [q('Nuốt thì thuốc bị mật chia nhỏ nên yếu dần đi', 'When swallowed it is split up by bile and grows weak'), q('Mật lo việc với chất nào? Thuốc này có phải chất ấy không?', 'What kind of food does bile work on? Is this medicine that?')]
            ], q('Mỗi thuốc có cách dùng riêng, một phần cũng vì chặng ghé gan này. Nhà con cứ dùng đúng cách bác sĩ dặn, đừng tự đổi ngậm thành nuốt hay ngược lại.', 'Each medicine has its own way of being taken, partly because of this stop at the liver. Follow the doctor’s instructions and never swap one way for another.')) },
          {
            type: 'chain',
            title: q('Giữ lá gan khoẻ', 'Keeping the liver healthy'),
            items: [
              { svg: figHerb, alt: q('Lá cây và viên thuốc cùng đi tới gan, bên cạnh có dấu cảnh báo.', 'A leaf and a pill both go to the liver, with a warning sign beside it.'), text: q('Lá cây, thuốc bổ cũng phải qua gan, có loại làm hại gan. Con đừng tự uống, cũng đừng tự thêm liều thuốc nào.', 'Herbs and supplements also reach the liver, and some harm it. Never take any on your own, and never add extra doses.') },
              { svg: figAE, alt: altAE, text: q('Virus viêm gan A và E theo đồ ăn, nước uống nhiễm bẩn. Con ăn chín, uống sôi, rửa tay bằng xà phòng.', 'Hepatitis A and E viruses travel in dirty food and water. Eat cooked food, drink boiled water and wash hands with soap.') },
              { svg: figBC, alt: q('Giọt máu, ống tiêm và em bé mới sinh.', 'A drop of blood, a syringe and a newborn baby.'), text: q('Viêm gan B và C lây qua máu, như dùng chung kim tiêm. Loại B còn hay truyền từ mẹ sang con lúc sinh.', 'Hepatitis B and C viruses spread by blood, as with shared needles. Hepatitis B also often passes from mother to baby at birth.') },
              { svg: figVaccine, alt: altVaccine, text: q('Đã có vaccine phòng viêm gan A và B, chưa có cho C. Trẻ mới sinh cần tiêm vaccine B trong 24 giờ đầu.', 'There are vaccines for hepatitis A and B, but none for C yet. Newborns need the B vaccine within the first 24 hours.') },
              { svg: figFat, alt: q('Gan khoẻ màu nâu đỏ. Gan nhiễm mỡ vàng hơn, có nhiều hạt mỡ.', 'A healthy liver is reddish brown. A fatty liver is yellower with many fat drops.'), text: q('Nhiều đồ uống ngọt, ít vận động có thể góp phần làm mỡ tích trong gan. Bệnh này thường chẳng có dấu hiệu gì.', 'Lots of sugary drinks and little movement can help fat build up in the liver. A fatty liver often gives no sign.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Ngồi ăn chung, ôm bạn mắc viêm gan B là lây? Không. Bạn vẫn học, vẫn chơi với cả lớp. Đừng ai xa lánh bạn.', 'Can you catch hepatitis B by sharing a meal or a hug? No. Your classmate can study and play with everyone. Nobody should be shunned.') },
          { type: 'callout', kind: 'real', text: q('Bệnh gan có nhiều nguyên nhân, có khi do gene. Đừng đoán, đừng chê ai. Viêm gan B còn đường lây khác, bố mẹ hoặc bác sĩ sẽ nói thêm.', 'Liver disease has many causes, sometimes genes. Do not guess or tease. Hepatitis B has another route too; parents or a doctor will tell you more.') },
          { type: 'callout', kind: 'warning', text: q('Mắt vàng, da vàng, nước tiểu sẫm như nước trà: báo người lớn để đi khám ngay. Lỡ uống quá liều thuốc: nói ngay để tới bệnh viện.', 'Yellow eyes or skin, or urine as dark as tea: tell an adult and see a doctor at once. Too much medicine by mistake: say so at once and go to hospital.') },
          { type: 'check', question: mc('b8lv-c2', 'real-world',
            q('Cả đội biết Nam mắc viêm gan B. Đang đá bóng, Nam ngã trầy gối, máu chảy xuống ống chân. Con đứng gần Nam nhất. Con làm gì?', 'The whole team knows Nam has hepatitis B. During a football match Nam falls and blood runs down one leg. You are the closest. What do you do?'), [
              [q('Đưa gạc để Nam tự ấn, gọi thầy cô, tay không chạm máu', 'Give Nam gauze, call a teacher, do not touch the blood'), q('Bạn được giúp ngay, mà máu không chạm vào ai.', 'Nam gets help at once and nobody touches the blood.'), true],
              [q('Lấy tay không bịt chỗ chảy máu cho thật nhanh', 'Press the bleeding spot with your bare hand to be quick'), q('Lòng tốt thì đủ rồi. Lỡ tay con đang có vết xước thì sao?', 'You mean well. But what if there is a scratch on your hand?')],
              [q('Bảo cả đội lùi ra xa, để Nam tự đi tìm thầy cô', 'Tell the team to back away and let Nam go and find a teacher'), q('Đứng cạnh bạn thì có lây không? Còn Nam đang đau thì ai giúp?', 'Does standing near Nam pass anything on? And who is helping Nam?')],
              [q('Lau máu bằng khăn mặt của con rồi cất đi dùng tiếp', 'Wipe the blood with your own face towel and keep using it'), q('Máu sẽ nằm ở đâu sau khi con lau xong?', 'Where will the blood be once you have wiped it?')]
            ], q('Với máu của ai cũng làm như vậy, vì nhiều người mắc viêm gan B mà chưa biết. Thầy cô đeo găng rồi băng cho Nam. Băng kín rồi, Nam nghỉ một chút và chơi tiếp được.', 'Do the same with anyone’s blood, since many people have hepatitis B without knowing. A teacher puts on gloves and dresses the wound. Once it is covered and rested, Nam can play again.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Máu từ ruột qua gan rồi về tim. Gan lo ba việc: glucose, mật, chất độc. Bên dưới: rửa tay, vaccine, dùng thuốc đúng lời dặn.', 'Blood from the gut passes the liver, then the heart. The liver handles glucose, bile and toxins. Below: washing hands, vaccines, medicine as directed.') },
        keyPoints: [
          { svg: figPath, alt: altPath, text: q('Máu từ ruột ghé gan trước khi về tim.', 'Blood from the gut visits the liver before the heart.') },
          { svg: figStore, alt: altStore, text: q('Gan cất glucose sau bữa ăn, trả lại lúc đói.', 'The liver stores glucose after meals and returns it later.') },
          { svg: figBile, alt: altBile, text: q('Gan làm mật, mật chia mỡ thành giọt nhỏ.', 'The liver makes bile, which splits fat into small drops.') },
          { svg: figLimit, alt: altLimit, text: q('Gan xử lí chất độc, nhưng sức có hạn.', 'The liver deals with toxins, but it has a limit.') },
          { svg: figVaccine, alt: altVaccine, text: q('A, E theo ăn uống; B, C qua máu. Có vaccine A, B.', 'A, E: food and water. B, C: blood. Vaccines: A, B.') },
          { svg: figFriends, alt: q('Hai bạn ngồi cùng bàn, ăn chung một bữa.', 'Two friends sit at one table and share a meal.'), text: q('Đừng xa lánh người mắc viêm gan B.', 'Never shun someone who has hepatitis B.') }
        ],
        links: [
          { lesson: 'b8-digestion', note: q('Xem mật và enzyme gặp thức ăn ở đoạn nào của ruột.', 'See where in the gut bile and enzymes meet the food.') },
          { lesson: 'b8-hormones', note: q('Hormone nào ra lệnh cho gan cất hay trả glucose.', 'Find out which hormones tell the liver to store or return glucose.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8lv-p1', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử lúc 8 giờ tối, gan của mẹ đang cất 90 g glucose. Mẹ không ăn gì thêm. Mỗi giờ gan lấy 5 g trong kho trả vào máu. Tới 6 giờ sáng, kho còn bao nhiêu gam?', 'Suppose that at 8 in the evening Mum’s liver holds 90 g of stored glucose. She eats nothing more. Each hour the liver returns 5 g from the store to the blood. How many grams are left at 6 in the morning?'),
            answer: 40, tolerance: 0, unit: { vi: 'g', en: 'g' },
            commonErrors: [
              { value: 50, feedback: q('Đó là phần gan đã trả vào máu suốt đêm. Câu hỏi hỏi phần còn trong kho.', 'That is what the liver gave out overnight. The question asks what is still in the store.') },
              { value: 80, feedback: q('Con xem lại từ 8 giờ tối tới 6 giờ sáng là mấy giờ.', 'Check how many hours there are from 8 in the evening to 6 in the morning.') }
            ],
            wrongFeedback: q('Con đếm số giờ của một đêm trước, rồi tính phần gan đã lấy ra.', 'First count the hours of the night, then work out how much was taken out.'),
            explain: q('Đêm dài 10 giờ, gan trả ra 10\u00a0·\u00a05\u00a0=\u00a050 g, kho còn 90\u00a0−\u00a050\u00a0=\u00a040 g. Nhờ kho này mà cả đêm không ăn, não vẫn có đường. Bữa sáng sẽ làm kho đầy lại.', 'The night lasts 10 hours, so the liver gives out 10\u00a0·\u00a05\u00a0=\u00a050 g and 90\u00a0−\u00a050\u00a0=\u00a040 g remains. Thanks to this store, the brain has sugar all night. Breakfast fills it up again.')
          },
          mc('b8lv-p2', 'connect',
            q('Nối với bài Tuần hoàn. Hình ghi glucose trong máu vào và ra khỏi gan của một người khoẻ, đo hai lần (mmol/L, số giả sử). Lần nào đo khi đã lâu chưa ăn?', 'Link to the circulation lesson. The picture shows glucose in blood entering and leaving a healthy person’s liver, measured twice (mmol/L, made-up data). Which test was done long after a meal?'), [
              [q('Lần 1, vì máu ra khỏi gan ít đường hơn máu vào', 'Test 1, as the blood leaving has less sugar than the blood entering'), q('Đường hụt đi 1,7 ấy đang nằm ở đâu? Lúc nào gan mới có đường dư để giữ?', 'Where did the missing 1.7 go? When does the liver have spare sugar to keep?')],
              [q('Lần 2, vì máu ra khỏi gan nhiều đường hơn máu vào', 'Test 2, as the blood leaving has more sugar than the blood entering'), q('Phần tăng thêm 0,7 chỉ có thể tới từ kho trong gan.', 'The extra 0.7 can only come from the store in the liver.'), true],
              [q('Cả hai lần, vì số vào và số ra lần nào cũng khác nhau', 'Both tests, as the two numbers differ each time'), q('Khác nhau thì đúng rồi. Con xem mỗi lần đường tăng lên hay bớt đi.', 'They do differ. Look at whether sugar goes up or down each time.')],
              [q('Chưa biết được, vì phải đo cả máu ở cánh tay', 'You cannot tell; blood in the arm is needed as well'), q('Hai con số ở mỗi hàng đã cho biết gan đang lấy vào hay đưa ra.', 'The two numbers in each row already show whether the liver takes in or gives out.')]
            ], q('Lần 1 là sau bữa ăn: ruột đưa vào nhiều đường, gan giữ bớt lại. Lần 2 ruột gần như hết đường, gan phải mở kho. Trong đời thật, người ta ít khi đo ở hai chỗ này vì chúng nằm sâu trong bụng.', 'Test 1 is after a meal: the gut sends in plenty of sugar and the liver keeps some. In test 2 the gut has little left, so the liver opens its store. In real life these two places are rarely measured because they lie deep in the belly.'),
            { svg: figTwice, alt: q('Lần 1: vào gan 8,6, ra khỏi gan 6,9. Lần 2: vào gan 4,4, ra khỏi gan 5,1.', 'Test 1: 8.6 in, 6.9 out. Test 2: 4.4 in, 5.1 out.') }),
          mc('b8lv-p3', 'find-error',
            q('Thấy mẹ nấu cháo gan, Tú nói: “Gan lọc chất độc cả đời con vật, nên miếng gan là cái túi chứa đầy chất độc.” Tú nhầm ở đâu?', 'Mum is cooking liver porridge. Tu says, “A liver filters poisons all through the animal’s life, so this piece is a bag full of poison.” What is the mistake?'), [
              [q('Con vật nuôi không bao giờ có chất độc trong máu', 'Farm animals never have any poison in their blood'), q('Dùng protein thì sinh ra ammonia. Con vật có dùng protein không?', 'Using protein makes ammonia. Do animals use protein?')],
              [q('Chất độc nằm hết trong túi mật, không ở trong gan', 'All the poison is in the gallbladder, not in the liver'), q('Túi mật giữ thứ gì, để làm gì trong bữa ăn?', 'What does the gallbladder hold, and what is it for at mealtimes?')],
              [q('Nấu chín thì mọi chất độc trong gan đều mất', 'Cooking destroys every poison there is in the liver'), q('Nhiệt diệt được mầm bệnh, còn nhiều chất độc thì vẫn chịu được nóng.', 'Heat kills germs, but many poisons can stand it.')],
              [q('Gan là nơi chế biến, làm xong thì cho chất ấy đi', 'A liver treats those things, then sends them away'), q('Tú tưởng gan như cái rây, giữ lại mọi thứ mắc vào.', 'Tu imagines a sieve that keeps everything it catches.'), true]
            ], q('Thứ gan để dành là glycogen, sắt và vài vitamin, nên gan là món bổ, ăn vừa phải. Mua ở chỗ tin cậy và nấu chín kĩ, vì thịt, gan chưa chín có thể mang virus viêm gan E.', 'What a liver does keep is glycogen, iron and some vitamins, so it is nourishing in moderate amounts. Buy it from a trusted shop and cook it well, as undercooked meat or liver may carry hepatitis E virus.')),
          mc('b8lv-p4', 'real-world',
            q('Bố của Vy mắc viêm gan B, đang được bác sĩ theo dõi. Hình vẽ bốn thứ trong nhà Vy. Thứ nào bố nên có riêng, không ai dùng chung?', 'Vy’s dad has hepatitis B and sees a doctor regularly. The picture shows four things in Vy’s home. Which one should be Dad’s alone?'), [
              [q('Bát đũa, vì có dính nước bọt của bố', 'Bowl and chopsticks, as they carry Dad’s saliva'), q('Con nhớ lại chuyện ngồi ăn chung mâm.', 'Remember what you learned about sharing a meal.')],
              [q('Bàn chải, vì nướu có thể chảy chút máu', 'Toothbrush, as gums can bleed a little'), q('Vết máu nhỏ tới mức mắt không thấy cũng đủ để phải tránh.', 'Even a trace too small to see is worth avoiding.'), true],
              [q('Chăn, vì bố nằm sát vào đó suốt cả đêm', 'Blanket, as Dad lies under it all night'), q('Da lành chạm vào chăn thì có để lại máu không?', 'Does healthy skin leave blood on a blanket?')],
              [q('Điều khiển tivi, vì ai cũng cầm tay vào', 'TV remote, as everyone’s hands touch it'), q('Loại viêm gan nào mới theo tay bẩn mà đi? Bố có mắc loại ấy không?', 'Which kind of hepatitis travels on dirty hands? Is that the one Dad has?')]
            ], q('Dao cạo râu, bấm móng tay cũng nên riêng như vậy. Nhà nào cũng nên có thói quen này. Mẹ và Vy hỏi bác sĩ về vaccine, còn bữa cơm thì cả nhà vẫn ăn cùng nhau.', 'Razors and nail clippers should be separate too. It is a good habit in every home. Vy and Mum can ask a doctor about the vaccine, and the family still eats together.'),
            { svg: figHome, alt: q('Bát đũa, bàn chải đánh răng, chiếc chăn và cái điều khiển tivi.', 'A bowl with chopsticks, a toothbrush, a blanket and a TV remote.') }),
          mc('b8lv-p5', 'what-if',
            q('Khoa đã tiêm đủ vaccine viêm gan B, chưa tiêm mũi nào khác về gan. Đi trại, Khoa uống nước suối chưa đun, phía trên có nhà vệ sinh xả xuống. Điều gì có thể xảy ra?', 'Khoa has had all the hepatitis B shots but no other liver vaccine. At camp Khoa drinks unboiled stream water, and a toilet drains into the stream higher up. What could happen?'), [
              [q('Không sao, vaccine ấy lo cho mọi loại viêm gan', 'Nothing; that vaccine covers every kind of hepatitis'), q('Mấy loại viêm gan do cùng một virus gây ra, hay do nhiều virus khác nhau?', 'Is hepatitis caused by one virus or by several different ones?')],
              [q('Mắc viêm gan B, vì vaccine gặp nước bẩn thì hỏng', 'Hepatitis B, as dirty water ruins the vaccine'), q('Vaccine đã giúp cơ thể có kháng thể trong máu. Nước suối có làm mất kháng thể không?', 'The vaccine left antibodies in the blood. Can stream water remove them?')],
              [q('Có thể mắc viêm gan A, vì đó là một virus khác', 'Khoa may get hepatitis A, as that is a different virus'), q('Kháng thể chống B không nhận ra virus này.', 'Antibodies against B do not recognise this virus.'), true],
              [q('Chỉ đau bụng thôi, virus viêm gan không ở trong nước', 'Only a tummy ache; hepatitis viruses are never in water'), q('Con nhớ lại hai loại virus viêm gan theo phân ra ngoài.', 'Recall the two hepatitis viruses that leave the body in stools.')]
            ], q('Đi trại thì mang nước đun sôi, rửa tay bằng xà phòng trước khi ăn. Muốn phòng viêm gan A thì hỏi bác sĩ về mũi vaccine A. Bị vàng mắt sau chuyến đi thì khám ngay.', 'When camping, bring boiled water and wash hands with soap before eating. To prevent hepatitis A, ask a doctor about the A vaccine. If eyes turn yellow after the trip, see a doctor at once.')),
          mc('b8lv-p6', 'find-error',
            q('Tối qua Dũng đau đầu, uống thêm paracetamol quá mức ghi trên hộp. Sáng dậy thấy khoẻ, Dũng nghĩ: “Chẳng thấy gì, vậy gan mình không sao, khỏi kể mẹ.” Dũng nhầm ở đâu?', 'Last night Dung had a headache and took more paracetamol than the box allows. Feeling fine this morning, Dung thinks, “I feel nothing, so my liver is fine. No need to tell Mum.” What is the mistake?'), [
              [q('Gan có thể đang bị hại mà người chưa thấy gì', 'The liver may already be harmed before Dung feels anything'), q('Với thuốc này, dấu hiệu có thể tới rất muộn.', 'With this medicine, signs can come very late.'), true],
              [q('Phải chờ thêm một ngày nữa mới biết gan có sao không', 'It takes one more day of waiting to know about the liver'), q('Nếu gan đang bị hại thì chờ thêm một ngày có lợi cho ai?', 'If the liver is being harmed, who gains from one more day of waiting?')],
              [q('Dũng quên uống thật nhiều nước để rửa thuốc khỏi gan', 'Dung forgot to drink lots of water to wash the liver clean'), q('Thuốc đã theo máu tới gan. Nước lọc có tới đó mà kéo thuốc ra được không?', 'The medicine has gone to the liver with the blood. Can water pull it back out?')],
              [q('Thuốc này chỉ hại dạ dày, chẳng liên quan gì tới gan', 'This medicine only harms the stomach, never the liver'), q('Nuốt vào rồi, thuốc theo máu từ ruột ghé nơi nào đầu tiên?', 'After it is swallowed, where does blood from the gut carry it first?')]
            ], q('Quá liều paracetamol, có khi hơn 12 giờ sau mới thấy mệt. Dũng phải nói với mẹ và tới bệnh viện ngay, mang theo vỏ thuốc, vì chữa sớm thì dễ hồi phục. Trẻ nhỏ và người bệnh gan càng phải hỏi bác sĩ trước khi dùng thuốc.', 'After a paracetamol overdose, people may feel ill only 12 hours later or more. Dung must tell Mum and go to hospital now with the packet, because early treatment works well. Small children and people with liver disease need a doctor’s advice even before taking it.'))
        ]
      },
      apply: {
        intro: q('Ba việc thật đang chờ con quyết định.', 'Three real tasks are waiting for your decision.'),
        questions: [
          mc('b8lv-a1', 'real-world',
            q('Mai muốn cho cả lớp thấy mật làm gì với mỡ. Mai có nước, dầu ăn, vài cái cốc, và lấy nước rửa bát đóng vai mật. Mai nên làm thế nào?', 'Mai wants to show the class what bile does to fat. Mai has water, cooking oil and some cups, and lets washing-up liquid play the part of bile. What should Mai do?'), [
              [q('Một cốc dầu và nước, thêm nước rửa bát, khuấy rồi xem', 'One cup of oil and water, add washing-up liquid, stir and watch'), q('Giọt dầu nhỏ ra là nhờ “mật” hay nhờ khuấy? Một cốc thì so với gì?', 'Did the “bile” or the stirring make the drops small? What can one cup be compared with?')],
              [q('Hai cốc dầu và nước, thêm vào một cốc, chỉ khuấy cốc ấy', 'Two cups of oil and water, add it to one, stir only that one'), q('Hai cốc khác nhau mấy chỗ? Thấy khác thì biết nhờ chỗ nào?', 'In how many ways do the cups differ? Which one caused the change?')],
              [q('Hai cốc dầu và nước, thêm vào cả hai, khuấy như nhau', 'Two cups of oil and water, add it to both, stir them alike'), q('Hai cốc giống hệt nhau thì cho biết điều gì về “mật”?', 'If both cups are the same, what do they tell you about the “bile”?')],
              [q('Hai cốc dầu và nước, thêm vào một cốc, khuấy như nhau', 'Two cups of oil and water, add it to one, stir them alike'), q('Hai cốc chỉ khác nhau đúng một điều.', 'The cups differ in just one thing.'), true]
            ], q('Để yên một lúc, cốc không có “mật” nổi lại váng dầu to, cốc kia vẫn đục vì đầy giọt nhỏ. Đây chỉ là mô hình: nước rửa bát không phải mật và không được uống. Làm xong Mai đổ đi, rửa sạch cốc.', 'After a while, the cup without “bile” has a thick oil layer again, while the other stays cloudy with tiny drops. It is only a model: washing-up liquid is not bile and must not be drunk. Mai throws it away and washes the cups well.')),
          mc('b8lv-a2', 'real-world',
            q('Đi khám, bác sĩ nói gan của Bình có nhiều mỡ. Bác sĩ dặn bớt đồ uống có đường, vận động nhiều hơn, vẫn ăn đủ để còn lớn. Kế hoạch nào hợp lời dặn nhất?', 'At a check-up, the doctor says Binh’s liver holds a lot of fat. The advice: fewer sugary drinks, more movement, and still enough food to grow. Which plan fits best?'), [
              [q('Ba ngày chỉ uống nước ép trái cây, rồi ăn lại như cũ', 'Three days of fruit juice only, then back to old habits'), q('Con soát từng lời dặn: có bớt đường không, có đủ ăn để lớn không?', 'Check each piece of advice: is there less sugar, and enough food to grow?')],
              [q('Đổi trà sữa thành nước lọc, chiều nào cũng đạp xe với bạn', 'Swap milk tea for water and cycle with a friend every afternoon'), q('Việc nhỏ, làm được lâu, đủ cả ba lời dặn.', 'Small steps that can last, and all three pieces of advice are met.'), true],
              [q('Bỏ hẳn bữa tối, vẫn uống trà sữa cho đỡ đói khi học', 'Skip dinner and keep the milk tea to fight hunger while studying'), q('Bình đang tuổi lớn. Kế hoạch này bớt thứ gì và giữ lại thứ gì?', 'Binh is still growing. What does this plan cut, and what does it keep?')],
              [q('Mua thuốc bổ gan trên mạng, ăn uống và ngồi chơi như cũ', 'Buy liver pills online; keep eating, drinking and sitting as before'), q('Thuốc ấy rồi cũng tới đâu trong cơ thể? Lời dặn nào đã được làm?', 'Where in the body will those pills end up? Which advice has been followed?')]
            ], q('Mỡ trong gan có thể giảm khi mình đổi thói quen từ từ. Cả nhà làm cùng thì Bình dễ theo hơn. Chuyện này không phải lỗi của Bình, và Bình vẫn hẹn bác sĩ khám lại.', 'Fat in the liver can go down when habits change step by step. It is easier for Binh if the whole family joins in. This is not Binh’s fault, and Binh still goes back for check-ups.')),
          {
            id: 'b8lv-a3', type: 'open', kind: 'explain',
            prompt: q('Mấy hôm nay chú Tư mệt, lòng trắng mắt ngả vàng, nước tiểu sẫm. Chú nói: “Chắc nóng gan. Chú ra chợ mua nắm lá về sắc uống nửa tháng là hết.” Con nói gì với chú?', 'Uncle Tu has felt tired for days. His eyes look yellow and his urine is dark. He says, “It’s just a hot liver. Two weeks of herbs will fix it.” What do you say?'),
            points: [
              q('Nói rõ những dấu hiệu ấy phải đi khám ngay. Con không tự đoán chú mắc bệnh gì.', 'Say that these signs mean seeing a doctor now. Do not guess which illness it is.'),
              q('Giải thích vì sao nắm lá không rõ loại có thể làm gan đang yếu thêm mệt.', 'Explain why unknown leaves may put more strain on a liver that is already in trouble.'),
              q('Nói sao cho chú không thấy bị trách, và nghĩ ra một việc cụ thể con giúp được.', 'Speak so that he does not feel blamed, and offer one real way to help.')
            ],
            model: q('Chú ơi, mắt chú vàng rồi, nước tiểu lại sẫm. Như vậy là phải đi khám ngay, bác sĩ mới tìm ra vì sao. Lá cũng phải qua gan, lỡ gan đang yếu thì càng nặng. Chú khoan uống nhé. Chiều nay con nhờ bố chở chú tới bệnh viện. Chú kể với bác sĩ đã uống thuốc gì, lá gì.', 'Uncle, your eyes are yellow and your urine is dark. That means seeing a doctor right away to find out why. Leaves pass through the liver too, and could make a weak one worse, so please wait. I’ll ask Dad to take you to hospital this afternoon. Tell the doctor what medicine or leaves you have taken.'),
            explain: q('Vàng mắt có nhiều nguyên nhân, chỉ bác sĩ mới tìm ra được. Trẻ mới sinh cũng hay vàng da và thường không sao, nhưng vẫn phải để nhân viên y tế xem.', 'Yellow eyes have many causes, and only a doctor can find out which. Newborn babies often look yellow and usually come to no harm, but a health worker should still check them.')
          }
        ],
        mission: q('Tối nay con mở sổ tiêm chủng cùng bố mẹ, tìm xem con đã tiêm vaccine viêm gan B mấy mũi, vaccine viêm gan A chưa. Thiếu hay không rõ thì nhờ bố mẹ hỏi trạm y tế.', 'Tonight, open your vaccination record with your parents. How many hepatitis B shots have you had? Any for hepatitis A? If something is missing or unclear, ask them to check with the health station.')
      },
      review: {
        cards: [
          { id: 'b8lv-r1', front: q('Kể ba việc lớn của gan.', 'Name three big jobs of the liver.'), back: q('Cất và trả glucose, làm dịch mật, biến đổi chất độc và thuốc để cơ thể thải ra.', 'Storing and returning glucose, making bile, and changing toxins and medicines so the body can remove them.') },
          { id: 'b8lv-r2', front: q('Vì sao cả đêm không ăn mà não vẫn có đường?', 'Why does the brain still have sugar after a night without food?'), back: q('Gan đổi glycogen cất từ bữa ăn trước thành glucose, rồi trả dần vào máu.', 'The liver turns glycogen stored from earlier meals into glucose and slowly returns it to the blood.') },
          { id: 'b8lv-r3', front: q('Dịch mật giúp tiêu hoá mỡ bằng cách nào?', 'How does bile help digest fat?'), back: q('Mật chia mỡ thành nhiều giọt nhỏ, enzyme có thêm chỗ bám nên cắt nhanh hơn.', 'It splits fat into many small drops, so enzymes have more surface to work on.') },
          { id: 'b8lv-r4', front: q('Viêm gan A, E khác viêm gan B, C ở đường lây nào?', 'How do hepatitis A and E differ from B and C in how they spread?'), back: q('A và E theo đồ ăn, nước uống nhiễm bẩn. B và C qua máu, B còn từ mẹ sang con lúc sinh. Ăn chung, ôm nhau không lây viêm gan B.', 'A and E travel in dirty food and water. B and C spread by blood, and B also from mother to baby at birth. Sharing meals or hugs does not spread B.') },
          { id: 'b8lv-r5', front: q('Khi nào phải đi khám gan ngay?', 'When must you have your liver checked at once?'), back: q('Khi mắt hay da vàng, nước tiểu sẫm. Lỡ uống quá liều paracetamol thì tới bệnh viện ngay, dù chưa thấy mệt.', 'When eyes or skin turn yellow or urine is dark. After too much paracetamol, go to hospital at once, even if you feel fine.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
