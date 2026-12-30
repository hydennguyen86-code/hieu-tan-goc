/* Lesson: p8-static-uses — Tĩnh điện được dùng để bắt bụi, phun sơn, in chữ, lọc khí thế nào, và chỗ nào phải tránh nó (KHTN 8, Bài 20). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang; hai tệp PDF của EPA và NIOSH đọc phần chữ, chỉ các mục nêu dưới đây):
 * - Lọc bụi ống khói: điện cực nạp điện cho hạt bụi, tấm trái dấu giữ bụi, gõ rung để gỡ bụi, giữ được hơn 99%: EPA, Monitoring by Control Technique - Electrostatic Precipitators,
 *   https://19january2025snapshot.epa.gov/air-emissions-monitoring-knowledge-base/monitoring-control-technique-electrostatic-precipitators .
 *   Điện cực thường mang điện âm, dây cách tấm ví dụ 11,4 cm (hai tấm cách nhau khoảng 23 cm), thường có ba, bốn ngăn nối tiếp, phần lọt của cả máy là tích phần lọt từng ngăn, bụi được gõ rơi xuống phễu:
 *   EPA Air Pollution Control Cost Manual, Section 6, Chapter 3 Electrostatic Precipitators, https://www.epa.gov/sites/default/files/2020-07/documents/cs6ch3.pdf .
 * - Vật nhiễm điện hút vật trung hoà: Đại học Colorado Boulder, Balloon on a Wall, https://physicslabs.colorado.edu/demos/electricity-and-magnetism/electrostatics/induced-charge/balloon-on-a-wall/ ;
 *   ComPADRE Physlet, Illustration 22.4, https://www.compadre.org/physlets/electromagnetism/illustration22_4.cfm .
 * - Thước cọ len hút tiêu trong muối tiêu, phải đưa đủ gần mà không chạm: CMASTE, Đại học Regina, https://www.cmste.uregina.ca/Quickstarts/saltandpepper.html . Tiêu bay lên trước vì nhẹ hơn: chỉ thấy trong trích kết quả tìm kiếm.
 * - Phun sơn phủ được cả chỗ khuất quay lưng về súng: Cognito, GCSE Physics, Static Electricity - Uses & Dangers, https://cognito.org/courses/gcse/physics-triple/edexcel/foundation/notes/QktWb2FUVFI/8.2-static-electricity-uses-dangers .
 * - Máy in laser, máy photocopy (trống, bột mực, giấy, trục nóng): Image Permanence Institute, RIT, https://www.rit.edu/ipi/dp3/digital-printing-technologies/electrophotographic ;
 *   Scientific American, https://www.scientificamerican.com/article/how-does-a-photocopier-wo/ .
 * - Lớp lọc không phải cái rây, sợi nhiễm điện kéo hạt vào: NIOSH, N95 Respirators and Surgical Masks (2009), https://cdc.gov/niosh/bulletin/2009/respirators-and-masks.html .
 * - Ngâm xà phòng 2 phút: khẩu trang N95 trông không đổi, để lọt trung bình 38,8% hạt muối thử (mới 0,7%, chỉ nước máy 0,72%, mức cho phép 5%); cồn 70% cũng làm lọc kém: Viscusi, King, Shaffer (NIOSH), 2007,
 *   J. Int. Soc. Respir. Prot. 24, 93-107, https://stacks.cdc.gov/view/cdc/188934 . Không giặt N95: CDC/NIOSH (2026-10-28), https://www.cdc.gov/niosh/ppe/php/n95-use .
 *   Khẩu trang y tế chỉ dùng một lần, khẩu trang vải giặt được: WHO (2023-10-12), https://www.who.int/news-room/questions-and-answers/item/coronavirus-disease-covid-19-masks ;
 *   Bộ Y tế quy định dùng một lần rồi bỏ: Báo Chính phủ (2020-02-13), https://baochinhphu.vn/lam-dung-khau-trang-y-te-loi-bat-cap-hai-102268240.htm . Việt Nam và nước ngoài giống nhau ở điểm này.
 * - Người thường chỉ thấy tê khi trên 2 500 đến 3 500 V, 25 V đã có thể làm hỏng linh kiện, vòng tay không dây không nối được xuống đất: NASA SMA (2018-01-10), https://sma.nasa.gov/news/articles/newsitem/2018/01/10/esd-wireless-wrist-straps-the-shocking-truth .
 * - Bụi cháy được (bột mì, ngô, đường), bụi không cháy (đá vôi, muối, cát), nổ khi bay mù; nối đất, dọn không làm bụi bay: OSHA FS-3878 (2016) https://www.osha.gov/Publications/OSHA3878.pdf ; OSHA SHIB 07-31-2005 https://www.osha.gov/publications/shib073105 .
 * - Ozone hại phổi, không gỡ được bụi; máy ion làm bụi bám tường rồi có thể bay lại, có thể sinh ozone: EPA (2026-02-19) https://www.epa.gov/indoor-air-quality-iaq/ozone-generators-are-sold-air-cleaners ;
 *   https://19january2025snapshot.epa.gov/indoor-air-quality-iaq/what-are-ionizers-and-other-ozone-generating-air-cleaners .
 * Tên, chuyện, nhãn máy và số trong câu tính là giả sử. Dấu điện của bột mực, bột sơn mỗi máy mỗi khác. Hình vẽ để hiểu, không theo tỉ lệ thật. Video chưa xem, chỉ kiểm tra tên và kênh. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-static-uses/static-lab'].model.draw;
  var path = D.path, shape = D.shape, box = D.box, dot = D.dot, put = D.put, sign = D.sign, row = D.row, grain = D.grain, plate = D.plate, ruler = D.ruler, curve = D.curve, ICON = D.ICON;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', OCHRE = '#854d0e', NB = '\u00a0', TON = '#1f2937';
  function nb(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1' + NB).replace(/(\d) (V|kg|cm|phút|minutes|phần|parts)(?![a-zà-ỹ])/g, '$1' + NB + '$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK }); }
  function dust(list, r) { return list.map(function (p) { return dot(p[0], p[1], r || 4, '#78716c', '#44403c'); }).join(''); }
  function spread(x, y, w, h, n) { var a = [], i; for (i = 1; i <= n; i++) a.push([+(x + w * ((i * 0.618) % 1)).toFixed(1), +(y + h * ((i * 0.5698) % 1)).toFixed(1)]); return a; }
  function hand(x, y, k) { return put(x, y, k, shape('M-16,40 V8 L-30,-6 Q-36,-16 -26,-18 L-16,-8 V-34 Q-16,-42 -10,-42 Q-4,-42 -4,-34 V-14 V-42 Q-4,-50 2,-50 Q8,-50 8,-42 V-14 V-36 Q8,-44 14,-44 Q20,-44 20,-36 V-10 V-24 Q20,-31 25,-31 Q30,-31 30,-24 V14 Q28,30 20,40 Z', '#f5d0b0')); }

  var figHook = card(box(96, 26, 220, 16, '#cbd5e1', 3) + box(96, 154, 220, 16, '#cbd5e1', 3) + dust(spread(12, 56, 84, 84, 26)) + S.arrow(108, 72, 158, 72, '#64748b') + hand(214, 108, 0.86) + same(356, 112, '?', '#b45309', 44) + lab(206, 198, 'hai tấm kim loại', 'two metal plates'), 232);
  /* A neutral grain near a negative ruler: the + part is nearer. */
  var figNeutral = card(ruler(90, 16, 220, '-') + '<ellipse cx="200" cy="120" rx="62" ry="40" fill="#e7e5e4" stroke="#57534e" stroke-width="2.5"/>' + row(176, 100, 3, 24, '+') + row(176, 140, 3, 24, '-') + S.arrow(120, 116, 120, 60, GREEN, 8) + S.arrow(284, 126, 284, 160, '#64748b', 4) + lab(58, 96, 'hút', 'pull', GREEN) + lab(334, 150, 'đẩy', 'push', '#475569') + lab(200, 194, 'hạt trung hoà', 'neutral grain'), 226);
  var figLight = card(ruler(70, 14, 260, '-') + dust([[112, 46], [134, 45], [158, 46], [180, 45]], 5) + S.arrow(146, 96, 146, 62, GREEN) + dot(270, 126, 24, '#a8a29e', '#57534e') + path('M30,152 H370', '#a16207', 6) + dust([[118, 142], [146, 142], [170, 142]], 5) + lab(146, 186, 'bụi nhẹ', 'light dust', GREEN) + lab(284, 186, 'sỏi nặng', 'a pebble', '#475569'), 218);
  var figCharge = card(plate(40, 14, 330, '+') + path('M76,100 H150', '#7c3aed', 6) + sign(92, 84, '-') + sign(134, 84, '-') + sign(92, 118, '-') + sign(134, 118, '-') + grain(36, 100, '') + grain(190, 100, '-') + curve('M206,88 Q256,76 284,48', 290, 40, -52) + lab(104, 156, 'dây nạp điện', 'charging wire', '#6d28d9') + lab(292, 140, 'bụi mang điện', 'charged dust', BLUE), 192);
  var figRap = card(box(90, 14, 18, 110, '#cbd5e1', 3) + box(204, 14, 18, 110, '#cbd5e1', 3) + dust(spread(112, 18, 8, 56, 10)) + dust(spread(192, 18, 8, 56, 10)) + dust(spread(120, 90, 70, 34, 14)) + S.arrow(156, 60, 156, 84, LINE) + shape('M80,134 H232 L176,184 H136 Z', '#e2e8f0') + dust(spread(128, 144, 56, 20, 14)) + path('M302,40 L246,54', '#92400e', 8) + box(232, 40, 16, 34, '#78716c', 3) + lab(304, 86, 'gõ rung', 'tapped') + lab(290, 160, 'phễu', 'hopper'), 200);
  var figWrap = card(D.gun(52, 92) + dot(246, 92, 44, '#cbd5e1') + row(222, 92, 3, 24, '+') + sign(246, 68, '+') + sign(246, 116, '+') + [[112, 70], [140, 92], [112, 114], [168, 62], [168, 122]].map(function (p) { return grain(p[0], p[1], '-', 11, '#fecaca'); }).join('') + curve('M190,30 Q300,2 322,58 Q324,80 306,90', 298, 93, 158) + lab(70, 172, 'súng phun', 'spray gun') + lab(246, 172, 'ống sắt', 'steel tube') + lab(344, 134, 'mặt sau', 'back', GREEN), 206);
  var figFibre = card(put(78, 78, 1.05, D.mask()) + S.arrow(138, 78, 172, 78, LINE) + box(186, 14, 200, 132, '#ffffff', 10) + path('M196,40 L376,62 M200,122 L372,96 M250,20 L226,140 M338,20 L352,140', '#0369a1', 7) + sign(290, 40, '+') + sign(212, 88, '+') + sign(296, 122, '+') + grain(306, 66, '', 6, '#a8a29e') + grain(250, 48, '', 6, '#a8a29e') + grain(240, 106, '', 6, '#a8a29e') + grain(338, 92, '', 6, '#a8a29e') + lab(78, 146, 'khẩu trang', 'mask') + lab(286, 180, 'sợi nhiễm điện', 'charged fibres', '#0369a1'), 212);
  function drum(x, y, r) { var s = dot(x, y, r, '#a7f3d0', '#047857'), i, a; for (i = 0; i < 3; i++) { a = (-38 + 38 * i - 90) * Math.PI / 180; s += sign(+(x + (r - 16) * Math.cos(a)).toFixed(1), +(y + (r - 16) * Math.sin(a)).toFixed(1), '+', 0.9) + dot(+(x + (r + 6) * Math.cos(a)).toFixed(1), +(y + (r + 6) * Math.sin(a)).toFixed(1), 5, TON, '#000000'); } return s; }
  var figDrum = card(drum(140, 106, 66) + grain(278, 40, '-', 12, '#cbd5e1') + grain(318, 62, '-', 12, '#cbd5e1') + grain(284, 86, '-', 12, '#cbd5e1') + S.arrow(256, 58, 218, 58, GREEN) + same(140, 128, 'A', '#047857', 40) + lab(140, 204, 'trống', 'drum', '#047857') + lab(308, 142, 'bột mực', 'toner'), 236);
  function rollers(x, y) { return dot(x, y - 30, 26, '#fecaca', RED) + dot(x, y + 32, 26, '#fecaca', RED) + path('M' + (x - 10) + ',' + (y - 30) + ' q5,-9 10,0 q5,9 10,0 M' + (x - 10) + ',' + (y + 32) + ' q5,-9 10,0 q5,9 10,0', RED, 3); }
  function toner(x, y, n) { var s = '', i; for (i = 0; i < n; i++) s += dot(x + 13 * i, y, 5, TON, '#000000'); return s; }
  var figFuse = card(path('M20,97 H380', '#ffffff', 8) + path('M20,102 H380', '#94a3b8', 3) + toner(70, 88, 6) + rollers(222, 94) + box(276, 86, 78, 8, TON, 4) + S.arrow(126, 134, 170, 134, LINE) + lab(98, 40, 'bột mực', 'toner') + lab(222, 180, 'trục nóng', 'hot rollers', RED) + lab(318, 40, 'đã dính', 'stuck'), 214);
  var figTouch = card(put(270, 82, 1, D.chip()) + path('M22,82 H120', '#f5d0b0', 34, ' stroke-linecap="round"') + path('M120,74 H168', '#f5d0b0', 15, ' stroke-linecap="round"') + row(52, 82, 3, 28, '-') + path('M186,70 L200,82 L192,86 L212,96', '#ca8a04', 5) + lab(108, 146, 'tay nhiễm điện', 'charged hand', BLUE) + lab(282, 158, 'linh kiện', 'small part'), 194);
  var figStrap = card(path('M20,70 H120', '#f5d0b0', 34, ' stroke-linecap="round"') + path('M120,62 H164', '#f5d0b0', 15, ' stroke-linecap="round"') + box(76, 48, 20, 44, '#2563eb', 4) + path('M86,94 C90,150 180,116 224,118 H300 V140', LINE, 4) + path('M272,142 H328 M282,152 H318 M292,162 H308', LINE, 5) + sign(120, 106, '-') + sign(180, 98, '-') + sign(250, 98, '-') + lab(250, 56, 'vòng tay', 'wrist strap', BLUE) + lab(300, 196, 'nối đất', 'to ground'), 228);
  var figGrain = card(put(96, 88, 1.3, ICON.silo) + S.arrow(172, 88, 208, 88, LINE) + shape('M296,20 L312,58 L350,40 L336,78 L374,92 L336,106 L350,144 L310,126 L296,162 L280,126 L242,144 L256,106 L218,92 L256,78 L242,40 L280,58 Z', '#fde047', '#b45309', 3) + path('M302,62 L284,94 H306 L292,124', RED, 6) + lab(104, 190, 'bụi ngô bay mù', 'maize dust') + lab(296, 190, 'tia lửa', 'spark', RED), 224);
  var figIon = card(box(36, 46, 84, 100, '#e0f2fe', 10, '#0369a1') + path('M52,64 H104 M52,78 H104 M52,92 H104', '#0369a1', 4) + sign(78, 122, '-', 1.3) + [[158, 66], [196, 100], [160, 126]].map(function (p) { return grain(p[0], p[1], '-', 11); }).join('') + S.arrow(218, 96, 268, 96, LINE) + box(286, 14, 14, 160, '#d6d3d1', 0) + dust([[276, 44], [276, 66], [277, 122], [276, 144]], 6) + same(344, 98, 'O₃', RED, 34) + lab(86, 206, 'máy nạp ion', 'ionizer', '#0369a1') + lab(260, 206, 'tường', 'wall'), 240);
  var figMagnet = card(put(100, 82, 1.05, ICON.crane) + path('M200,14 V150', '#cbd5e1', 2) + ruler(232, 24, 136, '-') + dust([[250, 58], [276, 56], [304, 58], [334, 57]], 6) + lab(100, 176, 'nam châm: sắt', 'magnet: iron') + lab(300, 100, 'nhiễm điện:', 'charged:', GREEN) + lab(300, 146, 'cả bụi, giấy', 'dust, paper', GREEN), 210);
  var figSummary = card(plate(30, 14, 340, '+') + grain(70, 86, '-') + curve('M90,78 Q128,70 150,46', 156, 40, -52) + lab(270, 82, 'nạp điện, rồi hút', 'charge, then attract', GREEN) + path('M20,122 H380', '#cbd5e1', 2) + put(74, 174, 0.72, ICON.paint) + drum(200, 176, 34) + put(326, 174, 0.8, D.mask()) + lab(200, 246, 'dùng: sơn, in, lọc', 'use: paint, print, filter', GREEN) + path('M20,284 H380', '#cbd5e1', 2) + put(100, 340, 0.8, ICON.chip) + put(300, 340, 0.8, ICON.silo) + lab(200, 412, 'tránh: linh kiện, bụi cháy', 'avoid: chips, dust that burns', RED), 444);

  /* p2: the sheet has stopped before the hot rollers. */
  var figJam = card(drum(86, 74, 46) + path('M28,137 H250', '#ffffff', 8) + path('M28,143 H250', '#94a3b8', 3) + toner(150, 128, 6) + rollers(322, 136) + lab(86, 178, 'trống', 'drum', '#047857') + lab(212, 88, 'giấy kẹt', 'stuck') + lab(322, 216, 'trục nóng', 'hot rollers', RED), 250);
  /* p6: three made-up labels. */
  var figLabels = card([['A', 'nạp ion cho bụi', 'charges the dust', 'bụi bám tường', 'dust lands on walls'], ['B', 'màng lọc sợi', 'fibre filter', 'không nạp điện', 'no charging'], ['C', 'tạo ra ozone', 'makes ozone', 'khử mùi phòng', 'removes smells']].map(function (r, i) {
    var y = 12 + 116 * i; return box(12, y, 376, 108, '#ffffff', 10) + same(46, y + 66, r[0], BLUE, 34) + lab(88, y + 30, r[1], r[2], INK, 'start') + lab(88, y + 78, r[3], r[4], '#475569', 'start');
  }).join(''), 364);

  var altNeutral = q('Thước mang điện âm ở trên một hạt trung hoà vẽ to. Dấu cộng của hạt nằm gần thước, dấu trừ nằm xa. Mũi tên hút dài hơn mũi tên đẩy.', 'A negative ruler above a neutral grain drawn large. Its plus signs are near the ruler, its minus signs are far. The pull arrow is longer than the push arrow.');
  var altCharge = q('Hạt bụi trung hoà bay qua dây nạp điện, thành hạt mang điện âm, rồi rẽ lên tấm mang điện dương.', 'A neutral grain passes a charging wire, becomes negative, then turns up to a positive plate.');
  var altWrap = q('Súng phun các hạt sơn mang điện âm tới một ống sắt mang điện dương. Một hạt bay qua rồi vòng lại mặt sau ống.', 'A gun sprays negative paint grains at a positive steel tube. One grain flies past and curls back to the far side.');
  var altFuse = q('Tờ giấy có các hạt bột mực đi qua giữa hai trục nóng. Phía sau, bột đã thành một lớp dính liền.', 'Paper with loose toner grains passes between two hot rollers. Behind them the toner is one solid layer.');
  var altStrap = q('Vòng đeo ở cổ tay có sợi dây nối xuống đất. Các điện tích âm chạy theo dây.', 'A wrist strap has a cord going to the ground. Negative charges move along it.');
  var altGrain = q('Tháp chứa đầy bụi ngô bay. Cạnh đó là một tia lửa trong vụ nổ.', 'A silo full of flying maize dust. Beside it a spark inside a blast.');
  var altFibre = q('Khẩu trang và lớp sợi được phóng to. Sợi mang điện, có vài hạt bụi dính vào sợi.', 'A mask and its fibres enlarged. The fibres are charged and a few dust grains stick to them.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p8-static-uses',
    version: 1,
    minutes: 30,
    summary: q('Vật nhiễm điện giữ được những hạt rất nhỏ. Người ta dùng điều đó vào việc gì, và ở đâu thì phải tránh?', 'Charged objects can hold very tiny grains. Where do people put that to work, and where must they avoid it?'),
    terms: [q('tĩnh điện', 'static electricity'), q('nhiễm điện', 'charged'), q('trung hoà điện', 'neutral'), q('máy lọc bụi tĩnh điện', 'electrostatic precipitator'), q('bột mực', 'toner'), q('nối đất', 'grounding (earthing)'), q('linh kiện điện tử', 'electronic component'), q('bụi cháy được', 'combustible dust')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Môi Trường Hợp Nhất', verified: '2026-12-26', title: q('Xử lý khí thải bằng hệ thống lọc bụi tĩnh điện', 'Cleaning waste gas with an electrostatic dust collector (Vietnamese)'), url: 'https://www.youtube.com/watch?v=z-3K_TTXOIY' },
      { kind: 'video', lang: 'vi', source: 'REXAM', verified: '2026-12-26', title: q('Sơn tĩnh điện là gì? Nguyên lý hoạt động', 'What is electrostatic painting and how does it work? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=FwOkHfrA7BQ' },
      { kind: 'video', lang: 'en', source: 'Learn Engineer', verified: '2026-12-26', title: q('Máy lọc bụi tĩnh điện chạy thế nào (tiếng Anh)', 'Electrostatic Precipitator: How does it work'), url: 'https://www.youtube.com/watch?v=i-nFEJPOK3E' }
    ],
    steps: {
      hook: {
        scenario: q('Trước khi ra ống khói, khói của một nhà máy đi qua giữa những tấm kim loại phẳng. Không có tấm lưới nào. Khe giữa hai tấm rộng tới mức con thò cả bàn tay vào vẫn lọt.', 'Before it reaches the chimney, smoke from a factory flows between flat metal plates. There is no net at all. The gap between two plates is so wide that your whole hand would fit.'),
        prompt: q('Cứ 100 phần bụi bay vào, các tấm ấy có thể giữ lại được chừng bao nhiêu?', 'Out of every 100 parts of dust that go in, about how much can these plates hold back?'),
        figure: { svg: figHook, alt: q('Khói bụi đi vào khe giữa hai tấm kim loại. Một bàn tay đặt vừa trong khe. Đầu ra có dấu hỏi.', 'Dusty smoke enters the gap between two metal plates. A hand fits in the gap. There is a question mark at the way out.') },
        options: [
          { text: q('Chừng 10 phần, vì khe quá rộng', 'About 10 parts, as the gap is too wide') },
          { text: q('Khoảng một nửa số bụi', 'About half of the dust') },
          { text: q('Hơn 99 phần', 'More than 99 parts') }
        ],
        answer: 2,
        reveal: q('Hơn 99 phần. Khói đi thẳng, còn bụi rẽ sang hai bên rồi dính vào tấm. Bụi làm thế vì các tấm nhiễm điện. Nhưng bụi trong khói đâu có được cọ xát với tấm. Vậy điện kéo nó bằng cách nào?', 'More than 99 parts. The smoke goes straight on while the dust turns aside and sticks to the plates, because the plates are charged. Yet nobody rubbed the dust against the plates. So how does charge pull it?')
      },
      explore: {
        intro: q('Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p8-static-uses/static-lab',
        tasks: [
          { id: 'p8su-t1', auto: true, text: q('Mở Hạt đi về đâu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does it go? Get 4 cases right on the first guess.') },
          { id: 'p8su-t2', auto: true, text: q('Mở Cần hay tránh? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Need it or avoid it? Get 4 cases right on the first guess.') },
          { id: 'p8su-t3', auto: false, text: q('Tìm quanh con một chỗ bụi hay bám dù không ai chạm vào. Thấy rồi thì đánh dấu.', 'Look around for a place where dust settles though nobody touches it. Tick when you have found one.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Kéo hạt nhỏ, giữ hạt nhỏ', 'Pulling and holding tiny grains'),
            items: [
              { svg: figNeutral, alt: altNeutral, text: q('Hạt trung hoà vẫn bị vật nhiễm điện hút. Phần trái dấu của hạt ở gần hơn, nên hút thắng đẩy một chút.', 'A charged object attracts even a neutral grain. The opposite charge in the grain sits nearer, so the pull beats the push by a little.') },
              { svg: figLight, alt: q('Bụi nhẹ bay lên dính vào thước nhiễm điện, viên sỏi nằm yên trên bàn.', 'Light dust flies up to a charged ruler while a pebble stays on the table.'), text: q('Lực kéo ấy nhỏ. Bụi rất nhẹ mới bay lên được, còn viên sỏi thì nằm yên.', 'That pull is small. Dust is light enough to fly up, while a pebble stays where it is.') },
              { svg: figCharge, alt: altCharge, text: q('Trong ống khói, dây điện áp cao nạp điện âm cho bụi. Tấm mang điện dương kéo bụi sang bên.', 'In the chimney a high-voltage wire gives the dust a negative charge. The positive plates pull the dust aside.') },
              { svg: figRap, alt: q('Tấm được gõ rung, bụi rơi từng mảng xuống phễu bên dưới.', 'The plates are tapped and the dust falls in lumps into a hopper below.'), text: q('Bụi bám dày thì người ta gõ cho tấm rung. Bụi rơi thành mảng xuống phễu.', 'When the layer gets thick, the plates are tapped. The dust falls in lumps into a hopper.') },
              { svg: figWrap, alt: altWrap, text: q('Bột sơn nhiễm điện cùng dấu nên toả đều. Ống sắt hút bột, hạt bay hụt cũng vòng ra mặt sau.', 'Grains of paint powder carry the same sign, so they spread out. The tube attracts them, and even those that miss curl round to the back.') },
              { svg: figFibre, alt: altFibre, text: q('Lớp giữa của khẩu trang y tế thường có sợi nhiễm điện sẵn. Bụi mịn bay sát sợi thì bị kéo vào, dính lại.', 'The middle layer of a medical mask usually has fibres that are already charged. Fine dust passing close is pulled in and sticks.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Tấm bắt bụi là nam châm? Không. Nam châm hút sắt và vài kim loại. Vật nhiễm điện hút được cả bụi, giấy, sợi vải.', 'Are the plates magnets? No. Magnets attract iron and a few other metals. Charged objects attract dust, paper and threads too.') },
          { type: 'check', question: mc('p8su-c1', 'explain',
            q('Dây nạp điện cho bụi bị đứt, còn các tấm vẫn mang điện dương. Khói vẫn bay qua. Bụi sẽ thế nào?', 'The wire that charges the dust breaks, but the plates stay positive. Smoke keeps flowing. What happens to the dust?'), [
              [q('Bị bắt gần hết, vì các tấm vẫn mang điện', 'Nearly all is caught, as the plates are still charged'), q('Hạt bụi lúc này trung hoà. Con xem lại lực kéo lên hạt trung hoà lớn cỡ nào.', 'The grains are neutral now. Look again at how large the pull on a neutral grain is.')],
              [q('Bị đẩy ra xa, vì bụi và tấm cùng dấu', 'It is pushed away, as dust and plates have the same sign'), q('Chưa được nạp điện thì hạt bụi mang dấu gì?', 'What sign does a grain have if nothing has charged it?')],
              [q('Phần lớn bay ra ngoài, vì chỉ bị kéo nhẹ', 'Most of it escapes, as it is only pulled weakly'), q('Khói đi nhanh, lực kéo nhỏ không đủ đưa bụi tới tấm.', 'The smoke moves fast, and a small pull cannot bring the dust to a plate in time.'), true],
              [q('Rơi hết xuống phễu, vì không còn điện giữ', 'It all drops into the hopper, as no charge holds it'), q('Hạt bụi rất nhẹ và đang bay theo khói. Nó có rơi kịp không?', 'The grains are very light and carried by smoke. Would they fall in time?')]
            ], q('Muốn bắt nhiều bụi thì cả hai bên đều phải mang điện. Vì thế máy nạp điện cho bụi trước, rồi mới cho bụi đi qua các tấm.', 'To catch a lot of dust, both sides must be charged. That is why the machine charges the dust first and only then sends it past the plates.')) },
          {
            type: 'chain',
            title: q('Khi cần, khi phải tránh', 'When it helps, when to avoid it'),
            items: [
              { svg: figDrum, alt: q('Trống tròn có chữ A, vài chỗ mang điện dương. Hạt bột mực mang điện âm bay tới bám vào đó.', 'A round drum with a letter A has positive spots. Negative toner grains fly over and stick there.'), text: q('Trong máy in laser, mặt trống nhiễm điện theo hình chữ. Bột mực trái dấu chỉ bám vào hình ấy.', 'In a laser printer the drum is charged in the shape of the letters. Toner with the opposite sign sticks only to that shape.') },
              { svg: figFuse, alt: altFuse, text: q('Giấy cũng được nạp điện để kéo bột mực sang. Rồi trục nóng làm bột chảy ra, dính vào giấy.', 'The paper is charged too, so it pulls the toner across. Then hot rollers melt the powder onto the paper.') },
              { svg: figTouch, alt: q('Bàn tay nhiễm điện đưa gần một linh kiện, có tia lửa nhỏ nhảy sang.', 'A charged hand comes near a small part and a tiny spark jumps across.'), text: q('Lắp máy tính thì phải tránh. Điện tích trên tay phóng sang có thể làm hỏng linh kiện.', 'Building computers is different. Charge jumping from a hand can damage the parts.') },
              { svg: figStrap, alt: altStrap, text: q('Thợ đeo vòng tay chống tĩnh điện. Điện tích trên người theo vòng xuống đất, không dồn lại.', 'Technicians wear an anti-static wrist strap. Charge on the body leaves through it to the ground instead of building up.') },
              { svg: figGrain, alt: altGrain, text: q('Bột mì, bụi ngô cháy được. Bay mù trong chỗ kín mà gặp tia lửa tĩnh điện thì có thể nổ.', 'Flour and maize dust can burn. If they fill the air in a closed place and meet a static spark, they may explode.') },
              { svg: figIon, alt: q('Máy nạp ion làm bụi mang điện, bụi bay tới dính vào tường. Cạnh đó ghi O₃, ozone.', 'An ionizer charges dust, which flies to the wall and sticks. O₃, ozone, is written beside it.'), text: q('Vài máy lọc không khí nạp điện cho bụi. Lúc đó máy có thể sinh ra ozone (O₃), khí hại phổi.', 'Some air cleaners charge the dust. While doing so they may produce ozone (O₃), a gas that harms the lungs.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Không thấy tê tay là linh kiện an toàn? Không. Thường phải trên 2 500 V ta mới thấy tê, còn 25 V đã có thể làm hỏng nó.', 'No tingle means the part is safe? No. We usually feel a shock only above 2,500 V, yet 25 V can already damage the part.') },
          { type: 'callout', kind: 'warning', text: q('Con đừng tự mở máy in, máy lọc không khí hay máy tính. Bên trong có thể rất nóng hoặc có điện áp cao. Máy hỏng thì báo người lớn.', 'Do not open a printer, air cleaner or computer yourself. Inside it may be very hot or at high voltage. If one breaks, tell an adult.') },
          { type: 'check', question: mc('p8su-c2', 'real-world',
            q('Chú Sơn sắp gắn thanh nhớ mới vào máy tính. Trong ngăn kéo có mấy thứ để dùng cho bàn tay. Chú nên chọn thứ nào?', 'Son, a technician, is about to fit a new memory stick into a computer. The drawer holds several things for the hands. Which one is best?'), [
              [q('Vòng có dây kẹp vào điểm nối đất', 'A strap with a cord clipped to a ground point'), q('Điện tích trên người chú có lối để đi.', 'The charge on the body has a way out.'), true],
              [q('Vòng không dây, cho gọn và đỡ vướng', 'A cordless strap, as it is neat and light'), q('Bỏ sợi dây đi thì điện tích trên người theo lối nào mà ra?', 'Without the cord, which way can the charge leave?')],
              [q('Đôi găng len dày, cho tay khỏi chạm vào', 'Thick wool gloves, so no skin touches it'), q('Len cọ vào đồ nhựa thì hay xảy ra chuyện gì?', 'What tends to happen when wool rubs on plastic?')],
              [q('Tay không, miễn là chú không thấy tê', 'Bare hands, as long as nothing tingles'), q('So hai con số vôn trong phần con vừa đọc xem.', 'Compare the two voltages you have just read.')]
            ], q('Cơ quan vũ trụ Mỹ từng thử vòng không dây và không cho dùng, vì nó không nối người thợ với đất. Người đeo tưởng mình an toàn mà điện vẫn dồn lại.', 'NASA looked at cordless straps and rejected them, because they do not connect the worker to the ground. The wearer feels safe while charge still builds up.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ba phần. Trên: hạt bụi mang điện âm bị tấm dương hút. Giữa: phun sơn, trống máy in, khẩu trang. Dưới: linh kiện và tháp chứa đầy bụi.', 'Three parts. Top: a negative grain is attracted by a positive plate. Middle: paint spraying, a printer drum, a mask. Bottom: a chip and a silo full of dust.') },
        keyPoints: [
          { svg: figNeutral, alt: altNeutral, text: q('Vật nhiễm điện hút nhẹ cả hạt trung hoà.', 'A charged object weakly attracts even neutral grains.') },
          { svg: figCharge, alt: altCharge, text: q('Nạp điện cho bụi trước, tấm trái dấu giữ bụi.', 'Charge the dust first; plates of opposite sign hold it.') },
          { svg: figMagnet, alt: q('Bên trái nam châm hút sắt vụn. Bên phải thước nhiễm điện hút bụi.', 'Left: a magnet lifts scrap iron. Right: a charged ruler attracts dust.'), text: q('Lực điện khác lực từ của nam châm.', 'Electric force is not the magnetic force of a magnet.') },
          { svg: figFuse, alt: altFuse, text: q('Máy in dùng điện đặt bột mực, dùng nhiệt gắn chặt.', 'A printer places toner with charge and fixes it with heat.') },
          { svg: figStrap, alt: altStrap, text: q('Gần linh kiện, dẫn điện tích xuống đất.', 'Near electronic parts, lead the charge to the ground.') },
          { svg: figGrain, alt: altGrain, text: q('Bụi cháy được bay mù rất sợ tia lửa.', 'A cloud of dust that burns must never meet a spark.') }
        ],
        links: [
          { lesson: 'p8-charges', note: q('Vì sao cọ xát làm vật nhiễm điện, và hai loại điện tích hút, đẩy nhau thế nào.', 'Why rubbing charges things, and how the two kinds of charge attract and repel.') },
          { lesson: 'b8-air-quality', note: q('Bụi mịn vào sâu trong phổi, nên việc giữ bụi lại từ ống khói rất đáng làm.', 'Fine dust gets deep into the lungs, so stopping it at the chimney is well worth it.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8su-p1', type: 'numeric', kind: 'compute',
            prompt: q('Thước nhựa nhiễm điện ở trên bốn mẩu giấy trung hoà. Giả sử mẩu nào cũng bị hút bằng lực 10 phần và bị đẩy bằng lực 6 phần. Bốn mẩu nặng 1, 2, 5 và 8 phần. Mấy mẩu bị nhấc lên?', 'A charged ruler is above four neutral bits of paper. Suppose each bit is pulled with a force of 10 parts and pushed with a force of 6 parts. The bits weigh 1, 2, 5 and 8 parts. How many are lifted?'),
            answer: 2, tolerance: 0, unit: { vi: 'mẩu', en: 'bits' },
            commonErrors: [
              { value: 4, feedback: q('Con mới so trọng lượng với lực hút. Thước còn làm gì với phần xa của mẩu giấy?', 'You compared the weights with the pull only. What else does the ruler do to the far side?') },
              { value: 3, feedback: q('Con đang so với lực đẩy. Lực còn lại để nhấc mẩu giấy là bao nhiêu?', 'You are comparing with the push. How much force is left over for lifting?') }
            ],
            wrongFeedback: q('Con tìm xem hút trừ đẩy còn mấy phần, rồi so với trọng lượng từng mẩu.', 'Find how much is left after taking the push from the pull, then compare it with each weight.'),
            explain: q('Lực kéo lên còn 10 − 6 = 4 phần. Chỉ hai mẩu nặng 1 và 2 phần nhẹ hơn mức ấy. Hạt càng nhẹ càng dễ bị vật nhiễm điện bắt.', 'The upward force left is 10 − 6 = 4 parts. Only the bits weighing 1 and 2 parts are lighter than that. The lighter the grain, the easier a charged object catches it.')
          },
          mc('p8su-p2', 'connect',
            q('Nối với bài chuyển thể: chất rắn đủ nóng thì chảy, nguội đi thì cứng lại. Giấy in bị kẹt như trong hình. Chị tắt máy rồi rút tờ giấy ra. Quệt ngón tay lên chữ thì thế nào?', 'Link to changes of state: a solid melts when hot enough and hardens when it cools. A sheet is stuck as in the picture. Your sister turns the printer off and takes the sheet out. What happens if you rub the letters?'), [
              [q('Chữ chắc như thường, vì điện đã giữ rất chặt', 'The letters stay firm, as charge holds them tightly'), q('Nếu điện giữ đủ chặt thì người ta lắp hai trục kia làm gì?', 'If charge held tightly enough, why fit those two rollers?')],
              [q('Chữ lem ra, vì bột mực mới nằm hờ trên giấy', 'The letters smear, as the toner lies loose on it'), q('Hạt bột vẫn rời nhau, chỉ được lực điện giữ nhẹ.', 'The grains are still separate and held only lightly by charge.'), true],
              [q('Chưa có chữ nào, vì phải nóng thì chữ mới hiện', 'There are no letters yet, as heat makes them appear'), q('Con nhìn trên mặt giấy trong hình xem đã có gì chưa.', 'Look at the sheet in the picture. Is anything on it yet?')],
              [q('Tay bị bỏng, vì bột mực đang nóng chảy', 'Your finger burns, as the toner is melting hot'), q('Con dò theo đường đi của giấy. Chỗ kẹt nằm trước hay sau chỗ nóng?', 'Follow the path of the paper. Is it stuck before or after the hot place?')]
            ], q('Tờ này chưa tới trục nóng nên bột chưa chảy ra. Tờ giấy in xong sờ thấy ấm vì vừa đi qua đó. Trong máy có chỗ rất nóng, con để người lớn gỡ giấy kẹt.', 'This sheet had not reached the hot rollers, so the powder had not melted. A finished page feels warm because it has just been there. Parts inside are very hot, so let an adult clear a jam.'),
            { svg: figJam, alt: q('Trong máy in, tờ giấy có bột mực đã rời trống nhưng dừng lại trước hai trục nóng.', 'Inside a printer a sheet with toner has left the drum but stopped before two hot rollers.') }),
          mc('p8su-p3', 'find-error',
            q('Khoa xem ảnh phóng to lớp giữa của khẩu trang y tế, thấy khe giữa các sợi rộng hơn hạt bụi mịn. Khoa kết luận: “Bụi chui qua hết, lớp này vô ích.” Khoa nhầm ở đâu?', 'Khoa sees an enlarged photo of the middle layer of a medical mask. The gaps between the fibres are wider than a fine dust grain. Khoa says, “All the dust gets through, so this layer is useless.” What is the mistake?'), [
              [q('Hơi thở ẩm sẽ bịt kín hết các khe ấy lại', 'Damp breath soon seals up all of those gaps'), q('Bịt kín hết thì không khí đi vào bằng đường nào?', 'If every gap were sealed, how would air get in?')],
              [q('Hạt bụi mịn phải to hơn khe, ảnh chụp sai', 'Fine dust must be wider than the gap; the photo is wrong'), q('Ảnh không sai. Con tìm chỗ sai trong cách nghĩ của Khoa.', 'The photo is fine. Look for the slip in how Khoa thinks.')],
              [q('Mỗi lần hít vào, các sợi tự khép sát lại nhau', 'The fibres close up tightly at every breath in'), q('Sợi đứng yên một chỗ. Điều gì có thể làm hạt bụi đổi đường đi?', 'The fibres stay still. What could make a grain change its path?')],
              [q('Khoa coi lớp sợi chỉ như một cái rây chặn bụi', 'Khoa treats the layer as if it were only a sieve for dust'), q('Cái rây chỉ biết chặn hạt to hơn lỗ, còn lớp sợi này làm được hơn thế.', 'A sieve only stops grains bigger than its holes. This layer does more.'), true]
            ], q('Hạt bụi không cần to hơn khe. Nó chỉ cần bay sát một sợi nhiễm điện là bị kéo vào. Nhờ vậy khe được để rộng cho dễ thở. Dĩ nhiên khẩu trang vẫn phải ôm kín mặt.', 'A grain need not be wider than the gap. It only has to pass close to a charged fibre to be pulled in. So the gaps can stay wide and breathing is easy. Of course the mask must still fit closely.')),
          mc('p8su-p4', 'what-if',
            q('Vy giặt một chiếc khẩu trang y tế bằng xà phòng rồi phơi khô. Nó vẫn phẳng, vẫn trắng. Nếu đeo lại vào ngày nhiều bụi mịn thì sao?', 'Vy washes a medical mask with soap and dries it. It is still flat and white. What if Vy wears it again on a day with a lot of fine dust?'), [
              [q('Lọc kém hơn, vì sợi dễ mất điện tích', 'It filters worse, as the fibres may have lost charge'), q('Mắt mình không nhìn ra được chỗ hỏng này.', 'This kind of damage cannot be seen.'), true],
              [q('Lọc như cũ, vì vải không rách, không thủng', 'It filters the same, as nothing is torn or holed'), q('Có thứ gì trong lớp sợi mà mắt con không thấy được?', 'What is in those fibres that your eyes cannot see?')],
              [q('Lọc tốt hơn, vì bụi cũ đã được rửa sạch', 'It filters better, as the old dust is washed out'), q('Ngoài bụi ra, xà phòng còn có thể lấy đi thứ gì của sợi?', 'Besides dust, what else might soap take from the fibres?')],
              [q('Không thở nổi, vì sợi bết lại thành tấm kín', 'It blocks all air, as the fibres clump into a sheet'), q('Đề cho biết chiếc khẩu trang trông thế nào sau khi khô?', 'What does the question say about how it looks once dry?')]
            ], q('Trong một thí nghiệm, khẩu trang N95 ngâm xà phòng 2 phút trông vẫn thế, mà để lọt khoảng 39 trên 100 phần hạt thử. Lúc mới chưa tới 1 phần. Khẩu trang y tế chỉ dùng một lần. Khẩu trang vải là loại khác, giặt được.', 'In one test, N95 masks soaked in soapy water for 2 minutes looked the same but let through about 39 of every 100 parts of test particles. New ones let through less than 1. Medical masks are for single use. Cloth masks are different and can be washed.')),
          mc('p8su-p5', 'real-world',
            q('Đội an toàn chỉ kịp kiểm tra một nơi trong sáng nay. Ở nơi nào một tia lửa tĩnh điện dễ gây nổ nhất?', 'A safety team has time to check only one place this morning. Where is a static spark most likely to cause an explosion?'), [
              [q('Xưởng cắt đá, bụi đá vôi bay trắng cả phòng', 'A stone workshop, white with limestone dust'), q('Bụi bay nhiều thật. Nhưng đá vôi có cháy được không?', 'There is plenty of dust. But does limestone burn?')],
              [q('Kho đường, bao buộc kín, sàn đã lau sạch', 'A sugar store with tied sacks and a clean floor'), q('Đường cháy được. Lúc này nó đang bay hay đang nằm yên?', 'Sugar can burn. Is it flying or lying still right now?')],
              [q('Phòng nghiền đường, cửa đóng, bụi bay mù', 'A closed sugar mill room, thick with dust'), q('Chất cháy được, lại đang trộn đều với không khí.', 'Something that burns, well mixed with air.'), true],
              [q('Sân phơi muối, gió thổi muối bay lên', 'A salt field, with wind blowing the salt about'), q('Con đã thấy ai đốt cháy được muối ăn chưa?', 'Have you ever seen anyone set table salt on fire?')]
            ], q('Phải có đủ hai điều: bụi cháy được và bụi đang bay mù. Vì vậy ở xưởng nghiền, người ta nối đất cho máy, hút bụi thường xuyên và không quét cho bụi tung lên.', 'Two things are needed: dust that burns, and dust that fills the air. So mills ground their machines, remove dust often and never clean in a way that throws it up.')),
          mc('p8su-p6', 'real-world',
            q('Mẹ muốn mua máy cho phòng ngủ để bớt bụi mịn mà không thêm khí hại phổi. Con đọc ba nhãn giả sử trong hình. Nên chọn máy nào?', 'Mum wants a machine for the bedroom that cuts fine dust without adding gas that harms the lungs. Read the three made-up labels in the picture. Which one should she choose?'), [
              [q('Máy A, vì bụi dính lên tường là hết bụi', 'Machine A, as dust stuck on a wall is gone'), q('Có người chạm vào tường hay lau khô thì chỗ bụi ấy đi đâu?', 'If someone brushes against the wall, where does that dust go?')],
              [q('Máy B, vì bụi bị giữ lại ở bên trong máy', 'Machine B, as the dust is kept inside the unit'), q('Bụi bị giữ lại, mà máy cũng không nạp điện cho không khí.', 'The dust is held, and the machine does not charge the air.'), true],
              [q('Máy C, vì khí mới sẽ làm bụi tan hết', 'Machine C, as the new gas makes dust vanish'), q('Con nhớ lại khí ấy làm gì với phổi. Nó có gom được hạt bụi không?', 'Recall what that gas does to the lungs. Can it gather up dust?')],
              [q('Dùng cả A và C, vì hai máy thì sạch gấp đôi', 'Both A and C, as two machines clean twice as well'), q('Con đếm xem hai máy ấy thêm gì vào không khí.', 'Count what those two machines add to the air.')]
            ], q('Ozone không gỡ được hạt bụi khỏi không khí, mà hít vào thì hại phổi. Bụi bám tường vẫn có thể bay lại. Phòng ngủ cần máy giữ bụi ở một chỗ.', 'Ozone does not remove dust from the air, and breathing it harms the lungs. Dust on a wall can fly off again. A bedroom needs a machine that keeps the dust in one place.'),
            { svg: figLabels, alt: q('Ba nhãn. A: nạp ion cho bụi, bụi bám tường. B: màng lọc sợi, không nạp điện. C: tạo ra ozone, khử mùi phòng.', 'Three labels. A: charges the dust, dust sticks to walls. B: fibre filter, no charging. C: makes ozone, removes smells.') })
        ]
      },
      apply: {
        intro: q('Ba việc thật đang chờ con quyết định.', 'Three real tasks are waiting for your decision.'),
        questions: [
          mc('p8su-a1', 'real-world',
            q('Hà lỡ đổ hạt tiêu xay vào đĩa muối khô. Hà có thước nhựa và khăn len. Muốn lấy tiêu ra mà để muối ở lại thì làm thế nào?', 'Ha has spilled ground pepper into a plate of dry salt. Ha has a plastic ruler and a wool scarf. How can Ha take the pepper out and leave the salt behind?'), [
              [q('Cọ thước vào len rồi úp sát xuống đĩa ngay', 'Rub the ruler, then press it right onto the plate'), q('Ở sát như thế, những hạt nào cùng bị kéo lên?', 'That close, which grains get pulled up together?')],
              [q('Giữ thước chưa cọ ở sát đĩa, chờ thật lâu', 'Hold the unrubbed ruler close and wait a while'), q('Chưa cọ thì thước có gì để kéo hạt tiêu?', 'Without rubbing, what would the ruler pull with?')],
              [q('Cọ thước vào len rồi giơ yên ở thật cao', 'Rub the ruler, then hold it still high above'), q('Lên cao quá thì lực kéo tới hạt tiêu còn bao nhiêu?', 'That high up, how much pull reaches the pepper?')],
              [q('Cọ thước vào len rồi vừa hạ dần vừa canh chừng', 'Rub the ruler, then lower it bit by bit and watch'), q('Hà canh được lúc hạt nhẹ bay lên còn hạt nặng thì chưa.', 'Ha can stop when the light grains fly up and the heavy ones do not.'), true]
            ], q('Thước hút cả hai thứ, nhưng vụn tiêu nhẹ hơn hạt muối nên bay lên trước. Khi thấy tiêu nhảy lên, Hà dừng thước ở độ cao ấy. Trời ẩm thì khó làm được, vì điện tích mất đi nhanh.', 'The ruler attracts both, but flakes of pepper are lighter than grains of salt and jump first. Once the pepper jumps, Ha keeps the ruler at that height. It works poorly in damp air, where charge is soon lost.')),
          {
            id: 'p8su-a2', type: 'numeric', kind: 'compute',
            prompt: q('Nhà máy lắp các ngăn lọc bụi nối tiếp nhau. Giả sử mỗi ngăn giữ lại 90 phần trong 100 phần bụi bay vào. Mỗi ngày 2 000 kg bụi tới ngăn đầu, chỉ được thải nhiều nhất 5 kg. Cần ít nhất mấy ngăn?', 'A factory sets dust filters one after another. Suppose each stage holds back 90 of every 100 parts of dust entering it. Each day 2,000 kg of dust reaches the first stage; at most 5 kg may escape. How many stages are needed at least?'),
            answer: 3, tolerance: 0, unit: { vi: 'ngăn', en: 'stages' },
            commonErrors: [
              { value: 2, feedback: q('Sau chừng ấy ngăn, con tính xem còn bao nhiêu ki-lô-gam bay ra. Đã đạt mức cho phép chưa?', 'Work out how many kilograms still escape after that many stages. Is it within the limit?') },
              { value: 1, feedback: q('Một ngăn để lọt 10 phần trong 100. Với lượng bụi này thì nặng bao nhiêu?', 'One stage lets through 10 parts in 100. How heavy is that here?') }
            ],
            wrongFeedback: q('Con tính lượng bụi còn lại sau từng ngăn, rồi so với mức cho phép.', 'Work out how much dust is left after each stage and compare it with the limit.'),
            explain: q('Sau mỗi ngăn chỉ còn một phần mười: 2 000 kg, rồi 200 kg, 20 kg, 2 kg. Hai ngăn vẫn thải 20 kg, ba ngăn mới xuống dưới 5 kg. Máy lọc thật cũng hay có ba, bốn ngăn.', 'Each stage leaves one tenth: 2,000 kg, then 200 kg, 20 kg, 2 kg. Two stages still release 20 kg; three bring it below 5 kg. Real filters also often have three or four stages.')
          },
          {
            id: 'p8su-a3', type: 'open', kind: 'explain',
            prompt: q('Em con nghe kể tĩnh điện làm hỏng máy tính liền bảo: “Giá mà trên đời không có tĩnh điện!” Con trả lời em thế nào?', 'Your little brother or sister hears that static can ruin a computer and says, “I wish there were no static electricity at all!” What do you answer?'),
            points: [
              q('Nêu một việc cần tĩnh điện và nói rõ điện tích làm gì ở đó.', 'Name one job that needs static and say what the charge does there.'),
              q('Nêu một chỗ phải tránh tĩnh điện và nói vì sao.', 'Name one place where static must be avoided and say why.'),
              q('Nói người ta làm gì để tĩnh điện không gây hại ở chỗ ấy.', 'Say what people do there to keep static from causing harm.')
            ],
            model: q('Không có tĩnh điện thì khói nhà máy bay ra đầy bụi, vì chẳng còn gì kéo bụi vào các tấm. Nhưng ở chỗ lắp máy tính, một tia phóng nhỏ có thể làm hỏng linh kiện, nên thợ đeo vòng tay nối đất cho điện khỏi dồn lại. Mình không cần xoá tĩnh điện, chỉ cần biết chỗ dùng và chỗ tránh.', 'Without static, factory smoke would come out full of dust, as nothing would pull it to the plates. But where computers are built, one tiny spark can ruin a part, so workers wear a grounded wrist strap. We need not get rid of static, just know where to use and avoid it.'),
            explain: q('Cùng một hiện tượng mà nơi này cần, nơi kia sợ. Muốn biết là lợi hay hại, con xem điện tích dồn lại ở đó thì kéo được thứ gì, hoặc phóng vào thứ gì.', 'One effect can be wanted here and feared there. To judge, ask what the charge gathered in that place will pull in, or what it might jump into.')
          }
        ],
        mission: q('Cọ thước nhựa vào khăn len khô rồi hạ dần xuống ít vụn giấy nhỏ. Đo xem ở độ cao mấy xăng-ti-mét thì mẩu đầu tiên bay lên. Thử lại với vụn to hơn và ghi hai số. Đừng làm gần ổ điện hay đồ đang cắm điện.', 'Rub a plastic ruler on a dry wool scarf and lower it slowly over some tiny bits of paper. Measure how many centimetres up it is when the first bit jumps. Try again with bigger bits and write down both numbers. Keep away from sockets and anything plugged in.')
      },
      review: {
        cards: [
          { id: 'p8su-r1', front: q('Vì sao vật nhiễm điện hút được cả hạt bụi trung hoà?', 'Why can a charged object attract even a neutral dust grain?'), back: q('Phần trái dấu trong hạt nằm gần vật hơn, nên lực hút lớn hơn lực đẩy một chút. Hạt phải rất nhẹ thì mới bị kéo đi.', 'The opposite charge in the grain is nearer, so the pull is a little larger than the push. The grain must be very light to be moved.') },
          { id: 'p8su-r2', front: q('Máy lọc bụi tĩnh điện trong ống khói làm việc thế nào?', 'How does an electrostatic dust filter in a chimney work?'), back: q('Nạp điện cho bụi, cho bụi đi qua các tấm trái dấu để dính vào, rồi gõ cho bụi rơi xuống phễu.', 'It charges the dust, sends it past plates of opposite sign where it sticks, then taps the plates so it falls into a hopper.') },
          { id: 'p8su-r3', front: q('Trong máy in laser, điện làm gì và nhiệt làm gì?', 'In a laser printer, what does charge do and what does heat do?'), back: q('Điện đặt bột mực vào đúng hình chữ rồi chuyển sang giấy. Nhiệt làm bột chảy ra, gắn chặt vào giấy.', 'Charge puts the toner in the shape of the letters and moves it to the paper. Heat melts it so it is fixed there.') },
          { id: 'p8su-r4', front: q('Vì sao không giặt khẩu trang y tế để dùng lại?', 'Why should you not wash a medical mask and use it again?'), back: q('Xà phòng hay cồn có thể làm sợi mất điện tích, khẩu trang lọc kém đi dù nhìn vẫn như mới. Loại này chỉ dùng một lần.', 'Soap or alcohol can take the charge off the fibres. The mask then filters worse even though it looks new. It is for single use.') },
          { id: 'p8su-r5', front: q('Kể hai nơi phải tránh tĩnh điện và cách tránh.', 'Name two places where static must be avoided, and how.'), back: q('Chỗ lắp linh kiện điện tử: thợ đeo vòng tay nối đất. Xưởng có bụi cháy được: nối đất cho máy, không để bụi bay mù.', 'Where electronics are built: workers wear a grounded wrist strap. Mills with dust that burns: ground the machines and keep dust out of the air.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
