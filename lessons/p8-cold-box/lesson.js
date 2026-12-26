/* Lesson: p8-cold-box — Giữ đá không tan trên đường xa: nhiệt vào thùng bằng đường nào, đá tan lấy nhiệt ra sao, chọn thùng, chọn đá, xếp thùng (KHTN 8, Bài 28). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang, trừ khi ghi khác):
 * - Nhiệt đi từ chỗ ấm sang chỗ lạnh; xốp cách nhiệt nhờ giữ khí trong các ô nhỏ kín; ô xốp ngấm nước thì cách nhiệt kém hẳn; lớp cách nhiệt dày thì cản nhiệt tốt hơn;
 *   mặt sáng, bóng phản xạ tia nhiệt nhiều hơn mặt sẫm; làm tan 1 kg đá cần 80 kcal (khoảng 330 kJ); nên để thùng trong râm:
 *   FAO, The use of ice on small fishing vessels (FTP 436, 2003), https://www.fao.org/4/y5013e/y5013e08.htm , https://www.fao.org/4/y5013e/y5013e0a.htm .
 * - Cá mau lạnh hay không tuỳ cỡ viên đá và đá có chạm khắp con cá không; đá khối để được lâu hơn: FAO, cùng sách, y5013e04.htm và y5013e06.htm .
 *   Tốc độ tan tuỳ diện tích bề mặt của đá: FAO, Ice in fisheries, https://www.fao.org/4/P3407E/P3407E04.HTM .
 * - Đá đang tan thì nhiệt độ không đổi; nhiệt nóng chảy 334 kJ/kg; thùng xốp 2,5 cm để trong cốp xe 35 °C làm tan khoảng 3,4 kg đá mỗi ngày; xốp, len có nhiều túi khí nhỏ:
 *   OpenStax, College Physics 2e, mục 14.3 và 14.5, https://openstax.org/books/college-physics-2e/pages/14-5-conduction .
 * - Ít mở thùng, để nước uống ở một thùng riêng: FDA (2024-03-05), https://www.fda.gov/food/buy-store-serve-safe-food/handling-food-safely-while-eating-outdoors .
 * - Chèn đá cho đầy mọi chỗ trống, đậy nắp, để trong râm, gói đồ ăn thật kín cho khỏi ngâm nước đá tan, mốc 2 giờ và 1 giờ khi trên 90 °F (32 °C):
 *   University of Maine Extension (2024-07-03), https://extension.umaine.edu/food-health/2024/07/03/cooler-food-safety/ .
 * - Giữ lại nước đá tan thì thùng lạnh lâu hơn: America's Test Kitchen, https://www.americastestkitchen.com/articles/7368-should-you-drain-the-melted-ice-in-your-cooler ;
 *   Cooler Research, Drained versus Un-Drained coolers (báo cáo của một nhóm riêng, không qua bình duyệt; đọc cả tệp PDF).
 * - Vắc-xin sợ đông đá: không dùng túi đá vừa lấy từ tủ đông, chờ trong túi có nước và lõi đá lắc thấy chạy; gói giấy quanh lọ không cứu được: WHO, How to use passive containers
 *   and coolant-packs for vaccine transport and outreach operations, VMH-E7-02.1 (tháng 7-2015), đọc cả tệp PDF. CDC (Pink Book, chương 5, 2024-04-03): không dùng túi giữ lạnh đồ ăn để chở vắc-xin.
 * Khối lượng đá, nhiệt độ, tên người và chuyện trong bài là giả sử. Phép tính coi lượng nhiệt vào thùng mỗi giờ không đổi, đá đã ở 0 °C. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-cold-box/ice-lab'].model.draw;
  var path = D.path, shape = D.shape, box = D.box, dot = D.dot, cube = D.cube, cubes = D.cubes, chest = D.chest, shut = D.shut, sun = D.sun, thermo = D.thermo, fish = D.fish, can = D.can, basin = D.basin;
  var INK = '#0f172a', RED = '#b91c1c', HEAT = '#dc2626', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', OCHRE = '#854d0e', WATER = '#7dd3fc';
  function nb(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(\d) (kg|kJ|°C|cm)(?![a-zà-ỹ])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 23, weight: 800, fill: fill || INK }); }
  function heat(x1, y1, x2, y2, w) { return S.arrow(x1, y1, x2, y2, HEAT, w || 5); }
  function ground(y, x1, x2) { return path('M' + x1 + ',' + y + ' H' + x2, '#78716c', 5); }
  function water(x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + WATER + '"/>'; }
  function vs(h) { return path('M200,16 V' + h, '#cbd5e1', 2); }

  var figHook = card(ground(166, 14, 386) + chest(34, 60, 136, 104) + cubes(16, 50, 150, 104, 20) + chest(230, 60, 136, 104) + water(245, 82, 106, 67) + lab(102, 204, 'đá 0 °C', 'ice 0 °C') + lab(298, 204, 'nước 0 °C', 'water 0 °C') + same(20, 40, 'A') + same(214, 40, 'B'), 240);

  /* learning part 1: ways in */
  var figIn = card(chest(136, 62, 128, 104) + cubes(9, 152, 152, 96, 22) + heat(76, 114, 128, 114, 7) + heat(324, 114, 272, 114, 7) + heat(200, 8, 200, 42, 7) + heat(200, 212, 200, 172, 7) + lab(72, 36, 'bên ngoài', 'outside', RED), 224);
  function walls(x, t, n) { var s = chest(x, 60, 130, 104, { t: t }) + cubes(6, x + t + 1, 162 - t, 128 - 2 * t, 20), i; for (i = 0; i < n; i++) s += heat(x - 30, 84 + i * 28, x + t + (n > 2 ? 8 : -4), 84 + i * 28, n > 2 ? 6 : 4); return s; }
  var figWall = card(walls(48, 7, 3) + walls(250, 24, 2) + vs(170) + lab(113, 202, 'mỏng', 'thin') + lab(315, 202, 'dày', 'thick'), 238);
  var figFoam = card(box(130, 20, 140, 130, '#f8fafc', 4) + (function () { var s = '', i, j; for (i = 0; i < 5; i++) for (j = 0; j < 5; j++) s += dot(145 + 27.5 * i, 34 + 25.5 * j, 11, '#e0f2fe', '#94a3b8') + '<circle cx="' + (142 + 27.5 * i + (j % 3) * 3) + '" cy="' + (31 + 25.5 * j + (i % 2) * 5) + '" r="2" fill="#64748b"/>'; return s; })() + heat(24, 86, 122, 86, 16) + heat(280, 86, 326, 86, 4) + lab(200, 186, 'bọt khí kín', 'sealed air bubbles', LINE), 222);
  var figLid = card(chest(120, 84, 150, 96, { ajar: true }) + cubes(6, 136, 164, 118, 22) + path('M352,30 Q300,26 262,104', HEAT, 6) + path('M252,86 L260,106 278,94', HEAT, 6) + lab(330, 86, 'khí ấm', 'warm air', RED), 200);
  var tent = shape('M300,20 Q360,22 384,66 H216 Q240,22 300,20 Z', '#fde68a') + path('M300,66 V84', LINE, 5);
  var figSun = card(ground(178, 14, 386) + sun(48, 42, 18) + shut(62, 102, 104, 74, { wall: '#64748b' }) + path('M76,56 L100,76 M56,72 L74,92', '#d97706', 4) + tent + shut(248, 102, 104, 74) + box(240, 82, 120, 30, '#ffffff', 5) + vs(182) + lab(114, 212, 'phơi nắng', 'in the sun', RED) + lab(300, 212, 'trong râm', 'in the shade', GREEN), 248);
  /* learning part 2: melting */
  function glass(x, n, lev, floor) { return shape('M' + x + ',52 V166 H' + (x + 88) + ' V52', '#ffffff') + water(x + 2, 164 - lev, 84, lev) + cubes(n, x + 3, floor || 164, 60, 18) + thermo(x + 74, 150, 118, 0.4); }
  var figMelt = card(glass(24, 12, 20) + glass(156, 7, 44) + glass(288, 2, 62, 120) + [68, 200, 332].map(function (x) { return same(x, 200, '0 °C'); }).join('') + heat(116, 110, 148, 110) + heat(248, 110, 280, 110), 216);
  var figEnergy = card(box(24, 60, 60, 60, '#bae6fd', 6) + path('M32,88 L52,68', '#ffffff', 4) + heat(92, 90, 126, 90) + shape('M134,64 V120 H180 V64', '#ffffff') + water(136, 78, 42, 41) + vs(176) + shape('M226,64 V120 H272 V64', '#ffffff') + water(228, 78, 42, 41) + heat(282, 90, 316, 90) + shape('M326,64 V120 H372 V64', '#ffffff') + water(328, 78, 42, 41) + path('M338,52 q6,-8 0,-16 M350,52 q6,-8 0,-16 M362,52 q6,-8 0,-16', HEAT, 3) +
    same(248, 148, '0 °C') + same(350, 148, '80 °C') + lab(100, 190, 'tan 1 kg đá', 'melt 1 kg of ice') + lab(300, 190, 'đun 1 kg nước', 'heat 1 kg water'), 226);
  var figPieces = card(box(48, 44, 104, 104, '#bae6fd', 8) + path('M62,92 L98,58', '#ffffff', 5) + ground(150, 24, 376) + (function () { var s = '', i, j; for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) s += cube(234 + 32 * i, 122 - 32 * j, 26); return s; })() + lab(100, 186, 'nguyên khối', 'one block') + lab(296, 186, 'đập nhỏ', 'small pieces'), 222);
  var figFast = card(chest(60, 36, 280, 130, { noLid: true }) + water(75, 138, 250, 13) + cubes(26, 76, 150, 248, 18) + fish(120, 100, 1) + fish(216, 98, 1) + (function () { var s = '', i; for (i = 0; i < 12; i++) s += cube(80 + 20 * i, 58 + (i % 2) * 3, 18); return s; })() + cube(78, 86, 18) + cube(98, 94, 14) + cube(300, 88, 18), 184);
  /* learning part 3: packing */
  var figCold = card(ground(178, 14, 386) + box(28, 22, 100, 156, '#e2e8f0', 8) + path('M28,72 H128 M116,40 V58 M116,86 V120', LINE, 4) + fish(38, 126, 0.85) + S.arrow(144, 118, 206, 118, BLUE, 6) + chest(226, 84, 140, 92, { ajar: true }) + cubes(6, 241, 161, 110, 16) + fish(258, 124, 0.95), 198);
  var figAround = card(chest(80, 40, 240, 130) + cubes(12, 95, 155, 210, 16) + box(150, 82, 46, 52, '#fef3c7', 4) + box(206, 82, 46, 52, '#fecaca', 4) + cubes(6, 96, 134, 52, 16) + cubes(6, 254, 134, 52, 16) + (function () { var s = '', i; for (i = 0; i < 12; i++) s += cube(97 + 17.3 * i, 60, 16); return s; })(), 190);
  var bottleFlat = box(253, 67, 36, 15, '#bae6fd', 7) + box(289, 70, 7, 9, '#1d4ed8', 2);
  var figFull = card(chest(30, 50, 136, 112) + box(48, 104, 40, 42, '#fef3c7', 4) + cubes(3, 92, 147, 58, 17) + chest(236, 50, 136, 112) + box(254, 104, 40, 42, '#fef3c7', 4) + cubes(12, 298, 147, 58, 17) + cubes(2, 254, 103, 42, 17) + bottleFlat + vs(168) + lab(98, 200, 'còn trống', 'half empty') + lab(304, 200, 'chèn đầy', 'filled up'), 236);
  var figTwo = card(chest(30, 82, 136, 104, { ajar: true }) + cubes(5, 45, 171, 106, 18) + can(56, 150, '#f87171') + can(86, 150, '#4ade80') + can(116, 150, '#fbbf24') + chest(236, 82, 136, 104) + cubes(5, 251, 171, 106, 18) + fish(266, 134, 0.95) + vs(192) + lab(98, 224, 'nước ngọt', 'drinks') + lab(304, 224, 'đồ ăn', 'food'), 260);
  var figNoCure = card(chest(70, 40, 260, 128) + box(94, 92, 90, 56, '#94a3b8', 8) + path('M104,104 h40 M104,116 h28', '#e2e8f0', 4) + [212, 242, 272].map(function (x) { return box(x, 104, 20, 44, '#ffffff', 3) + box(x + 3, 94, 14, 10, '#7c3aed', 2) + path('M' + (x + 4) + ',126 h12', '#7c3aed', 5); }).join('') + path('M196,64 V146', LINE, 5), 186);
  /* summary map: three ways in, then three ways to slow them */
  var figSummary = card(chest(150, 84, 114, 92, { ajar: true }) + cubes(8, 166, 160, 82, 19) + heat(84, 130, 138, 130, 7) + lab(73, 60, 'qua thành', 'walls', RED) + path('M322,96 Q296,84 262,104', HEAT, 6) + path('M270,88 L260,105 280,109', HEAT, 6) + lab(326, 134, 'nắp hở', 'open lid', RED) + sun(286, 32, 14) + path('M268,46 L234,70', '#d97706', 5) + lab(356, 38, 'nắng', 'sun', OCHRE) +
    path('M20,206 H380', '#94a3b8', 2) + chest(30, 252, 84, 66, { t: 18 }) + cubes(3, 49, 298, 46, 14) + shut(158, 262, 84, 56) + shape('M200,220 Q246,222 252,244 H148 Q154,222 200,220 Z', '#fde68a') + chest(286, 252, 84, 66, { t: 10 }) + cubes(12, 297, 307, 62, 14) + lab(72, 352, 'thành dày', 'thick walls') + lab(200, 352, 'chỗ râm', 'shade') + lab(328, 352, 'xếp đầy', 'fill it up'), 388);

  /* questions */
  function fan(x, y) { return path('M' + x + ',' + y + ' V' + (y - 74), LINE, 6) + box(x - 24, y - 8, 48, 8, '#475569', 4) + dot(x, y - 86, 30, '#ffffff', LINE) + path('M' + x + ',' + (y - 86) + ' v-20 M' + x + ',' + (y - 86) + ' l17,11 M' + x + ',' + (y - 86) + ' l-17,11', '#0284c7', 9, ' stroke-linecap="round"'); }
  function bowl(x, y) { return basin(x, y, 110, 46) + [[14, -4], [40, -8], [66, -4], [28, 14], [56, 14]].map(function (p) { return cube(x + p[0], y + p[1], 24); }).join(''); }
  var figFan = card(ground(158, 14, 386) + fan(40, 156) + path('M72,50 q12,-8 24,0 q12,8 24,0 M72,72 q12,-8 24,0 q12,8 24,0', '#0284c7', 4) + bowl(92, 110) + bowl(262, 110) + path('M228,20 V148', '#cbd5e1', 2), 178);
  /* p4: the same box, one opens at the top, one at the side. Both are shut. */
  var figDoors = card(ground(170, 14, 386) + box(36, 56, 130, 112, '#f8fafc', 4) + box(30, 40, 142, 16, '#cbd5e1', 4) + box(88, 48, 26, 8, '#475569', 3, 1) + box(236, 40, 130, 128, '#f8fafc', 4) + box(246, 50, 110, 108, '#cbd5e1', 4) + box(338, 92, 8, 26, '#475569', 3, 1) + vs(176) + lab(101, 206, 'nắp ở trên', 'lid on top') + lab(301, 206, 'cửa ở bên', 'door on the side'), 242);
  var figCans = card(chest(70, 34, 260, 136, { noLid: true }) + can(104, 154, '#f87171', 56) + can(150, 154, '#4ade80', 56) + can(226, 154, '#fbbf24', 56) + can(272, 154, '#f87171', 56) + '<rect x="85" y="122" width="230" height="33" fill="' + WATER + '" fill-opacity="0.65"/>' + cube(182, 120, 20) + cube(204, 120, 16) + cube(131, 120, 16), 188);
  var figTwoZero = card(ground(178, 14, 386) + shut(34, 88, 132, 88) + shut(234, 88, 132, 88) + thermo(100, 96, 84, 0.4) + thermo(300, 96, 84, 0.4) + same(142, 48, '0 °C') + same(342, 48, '0 °C') + vs(182), 198);
  var figNurse = card(box(28, 24, 124, 138, '#e2e8f0', 8) + box(44, 64, 92, 34, '#bae6fd', 6) + box(44, 112, 92, 34, '#bae6fd', 6) + same(90, 52, '−20 °C', BLUE) + [214, 256, 298, 340].map(function (x) { return box(x, 74, 26, 76, '#ffffff', 4) + box(x + 4, 60, 18, 14, '#7c3aed', 3) + path('M' + (x + 5) + ',110 h16 M' + (x + 5) + ',120 h16', '#7c3aed', 4); }).join('') + lab(90, 198, 'túi đá', 'ice packs') + lab(290, 198, '2 tới 8 °C', '2 to 8 °C'), 234);
  var figTruck = card(ground(184, 14, 386) + sun(48, 40, 17) + shape('M30,118 H262 V160 H30 Z', '#93c5fd') + shape('M262,160 V82 H316 L350,122 H366 V160 Z', '#60a5fa') + shape('M276,94 H310 L332,122 H276 Z', '#e0f2fe') + dot(86, 166, 17, INK) + dot(314, 166, 17, INK) + chest(84, 50, 134, 68, { t: 9 }) + box(94, 78, 30, 30, '#bae6fd', 4) + fish(132, 98, 0.6) + can(184, 108, '#f87171'), 200);

  var altIn = q('Thùng đá cắt đôi. Bốn mũi tên nhiệt từ ngoài hướng vào thành, nắp và đáy.', 'An ice box cut open. Four heat arrows point from outside into the walls, the lid and the bottom.');
  var altFoam = q('Lớp xốp phóng to có nhiều bọt khí kín. Mũi tên nhiệt đi vào rất to, đi ra khỏi lớp xốp rất nhỏ.', 'Foam enlarged, full of sealed air bubbles. A very thick heat arrow goes in and a thin one comes out.');
  var altMelt = q('Ba cốc đá tan dần, đá ít đi và nước nhiều lên. Cả ba nhiệt kế đều chỉ 0 °C.', 'Three glasses as ice melts: less ice, more water. All three thermometers read 0 °C.');
  var altPieces = q('Một khối đá lớn và cũng chừng ấy đá đập thành nhiều viên nhỏ.', 'One large block of ice, and the same amount broken into many small pieces.');
  var altSun = q('Thùng sẫm màu phơi nắng. Thùng kia ở dưới dù, phủ khăn trắng.', 'A dark box in the sun. The other one is under an umbrella with a white cloth on it.');
  var altFull = q('Thùng bên trái còn nhiều chỗ trống. Thùng bên phải được chèn thêm đá và chai nước đông đá.', 'The left box has a lot of empty space. The right one is filled with more ice and a frozen bottle.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p8-cold-box',
    version: 1,
    minutes: 30,
    summary: q('Vì sao đá trong thùng cứ tan dần? Chọn thùng, chọn đá và xếp đồ thế nào để đi xa mà vẫn lạnh?', 'Why does the ice in a box keep melting? How should you choose the box, the ice and the packing so things stay cold on a long trip?'),
    terms: [q('dẫn nhiệt', 'conduction'), q('đối lưu', 'convection'), q('bức xạ nhiệt', 'thermal radiation'), q('vật cách nhiệt', 'heat insulator'), q('nóng chảy (tan)', 'melting'), q('ki-lô-jun (kJ)', 'kilojoule (kJ)')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV7', verified: '2026-12-26', title: q('STEM cho thiếu nhi: bí quyết giúp đá lâu tan hơn', 'STEM for kids: how to make ice last longer (Vietnamese)'), url: 'https://www.youtube.com/watch?v=uaBBo8ib3_w' },
      { kind: 'video', lang: 'vi', source: 'Vật lý thầy Tâm', verified: '2026-12-26', title: q('Vì sao đá đang tan vẫn ở 0 °C?', 'Why does melting ice stay at 0 °C? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ye67mTnPwGY' },
      { kind: 'video', lang: 'en', source: 'Immunization Academy', verified: '2026-12-26', title: q('Nhân viên y tế xếp thùng chở vắc-xin (tiếng Anh)', 'How health workers pack a vaccine carrier'), url: 'https://www.youtube.com/watch?v=8jC8BWPV_lI' }
    ],
    steps: {
      hook: {
        scenario: q('Hai thùng xốp giống hệt nhau, đậy kín, để cạnh nhau ngoài hiên nóng 33 °C. Thùng A đựng 2 kg đá vừa bắt đầu tan, 0 °C. Thùng B đựng 2 kg nước lạnh, cũng 0 °C.', 'Two identical foam boxes stand shut, side by side, on a hot porch at 33 °C. Box A holds 2 kg of ice that has just begun to melt, at 0 °C. Box B holds 2 kg of cold water, also at 0 °C.'),
        prompt: q('Năm giờ sau, bên trong thùng nào lạnh hơn?', 'Five hours later, which box is colder inside?'),
        figure: { svg: figHook, alt: q('Hai thùng xốp cắt đôi, cùng cỡ. Thùng A đựng đá 0 °C, thùng B đựng nước 0 °C.', 'Two foam boxes of the same size, cut open. Box A holds ice at 0 °C, box B holds water at 0 °C.') },
        options: [
          { text: q('Thùng A', 'Box A') },
          { text: q('Thùng B', 'Box B') },
          { text: q('Như nhau, vì cùng bắt đầu từ 0 °C', 'The same, as both start at 0 °C') }
        ],
        answer: 0,
        reveal: q('Thùng A lạnh hơn. Nước trong thùng B ấm lên từ những phút đầu. Trong thùng A đá mới tan một phần, nên vẫn ở 0 °C. Nhiệt từ ngoài vẫn vào cả hai thùng. Vậy nhiệt vào thùng A đã đi đâu?', 'Box A is colder. The water in box B starts to warm within minutes. In box A only part of the ice has melted, so it is still at 0 °C. Heat gets into both boxes. So where did the heat in box A go?')
      },
      explore: {
        intro: q('Các số dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The numbers below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p8-cold-box/ice-lab',
        tasks: [
          { id: 'p8cb-t1', auto: true, text: q('Mở Thùng nào còn nhiều đá? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which box keeps more ice? Get 4 cases right on the first guess.') },
          { id: 'p8cb-t2', auto: true, text: q('Mở Nhiệt kế chạy đi đâu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does the thermometer go? Get 4 cases right on the first guess.') },
          { id: 'p8cb-t3', auto: false, text: q('Tìm một thùng xốp, túi giữ lạnh hoặc bình giữ nhiệt ở nhà. Chỗ nào của nó mỏng nhất hoặc hở nhất? Tìm được thì đánh dấu.', 'Find a foam box, a cool bag or a vacuum flask at home. Where is it thinnest or least tight? Tick when you have found the place.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nhiệt vào thùng bằng đường nào?', 'How does heat get into the box?'),
            items: [
              { svg: figIn, alt: altIn, text: q('Ngoài thùng ấm, trong thùng lạnh, nên nhiệt đi từ ngoài vào. Đá tan vì nhận nhiệt, không phải vì cái lạnh chui ra.', 'It is warm outside and cold inside, so heat goes in. Ice melts because it takes in heat, not because cold leaks out.') },
              { svg: figWall, alt: q('Hai thùng cắt đôi. Nhiệt qua thành mỏng nhiều hơn qua thành dày.', 'Two boxes cut open. More heat crosses the thin walls than the thick ones.'), text: q('**Dẫn nhiệt**: nhiệt đi xuyên qua thành, nắp và đáy. Thành càng dày, nhiệt vào càng chậm.', '**Conduction**: heat passes through the walls, the lid and the bottom. The thicker they are, the slower it gets in.') },
              { svg: figFoam, alt: altFoam, text: q('Xốp có vô số bọt khí nhỏ, kín. Khí nằm yên trong bọt dẫn nhiệt rất kém, nên xốp cách nhiệt tốt.', 'Foam is full of tiny sealed bubbles. The still air inside them conducts heat very poorly, so foam insulates well.') },
              { svg: figLid, alt: q('Nắp thùng hé mở, một dòng khí ấm đi vào trong thùng.', 'The lid is ajar and a stream of warm air goes into the box.'), text: q('**Đối lưu**: mỗi lần mở nắp, không khí ấm tràn vào, mang nhiệt theo. Nắp hở thì khí ấm vào suốt.', '**Convection**: each time the lid opens, warm air flows in and brings heat. A loose lid lets it in all the time.') },
              { svg: figSun, alt: altSun, text: q('**Bức xạ nhiệt**: nắng làm vỏ thùng nóng lên, nhất là vỏ sẫm màu. Con để thùng trong râm, phủ khăn sáng màu.', '**Radiation**: sunlight heats the shell, most of all a dark one. Keep the box in the shade under a light-coloured cloth.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Quấn chăn thì đá mau tan? Không. Chăn không tự nóng lên. Chăn làm nhiệt từ ngoài vào đá chậm lại.', 'Does a blanket make ice melt faster? No. A blanket makes no heat of its own. It slows the heat coming in from outside.') },
          { type: 'check', question: mc('p8cb-c1', 'predict',
            q('Phòng nóng 33 °C, có hai thau đá như nhau, không đậy. An bật quạt cho gió phả thẳng vào một thau, thau kia không có gió. Đá ở đâu tan hết trước?', 'A room is at 33 °C with two identical open basins of ice. An turns on a fan that blows straight onto one of them. The other gets no wind. Where is the ice gone first?'), [
              [q('Thau để yên', 'The basin left alone'), q('Con thường thấy quạt làm mình mát. Nhưng gió quạt trong phòng này nóng bao nhiêu độ?', 'A fan makes you feel cooler. But how warm is the moving air in this room?')],
              [q('Thau bị quạt thổi', 'The basin in the wind'), q('Gió đưa không khí nóng mới tới sát đá, hết lớp này tới lớp khác.', 'The wind brings fresh hot air right up to the ice, again and again.'), true],
              [q('Hai thau cùng lúc', 'Both at the same time'), q('Không khí sát mặt đá lạnh hơn phòng. Con nghĩ xem gió làm gì với lớp khí ấy.', 'The air right next to the ice is colder than the room. Think what the wind does to that layer.')]
            ], q('Quanh thau để yên có một lớp không khí đã nguội, nhiệt tới đá chậm. Quạt thổi lớp ấy đi. Con thấy mát khi có quạt là nhờ mồ hôi bay hơi, còn đá thì không đổ mồ hôi.', 'Around the still basin lies a layer of cooled air, so heat reaches the ice slowly. The fan blows that layer away. A fan cools you because your sweat evaporates, and ice does not sweat.'),
            { svg: figFan, alt: q('Quạt thổi vào thau đá bên trái. Thau đá bên phải giống hệt, không có gió.', 'A fan blows on the left basin of ice. The identical basin on the right gets no wind.') }) },
          {
            type: 'chain',
            title: q('Đá tan lấy nhiệt thế nào?', 'How does melting ice take in heat?'),
            items: [
              { svg: figMelt, alt: altMelt, text: q('Lúc đang tan, đá nhận nhiệt liên tục mà vẫn ở 0 °C. Nhiệt ấy dùng để biến đá thành nước.', 'While it melts, ice keeps taking in heat yet stays at 0 °C. That heat is used to turn ice into water.') },
              { svg: figEnergy, alt: q('Hai cách dùng cùng một lượng nhiệt. Bên trái làm tan 1 kg đá. Bên phải đun 1 kg nước từ 0 °C lên 80 °C.', 'Two uses of the same amount of heat. Left: melting 1 kg of ice. Right: heating 1 kg of water from 0 °C to 80 °C.'), text: q('Làm tan 1 kg đá tốn khoảng 330 kJ. Chừng ấy nhiệt đun được 1 kg nước từ 0 °C lên gần 80 °C.', 'Melting 1 kg of ice takes about 330 kJ. That much heat would warm 1 kg of water from 0 °C to nearly 80 °C.') },
              { svg: figPieces, alt: altPieces, text: q('Cùng một cân đá, đập nhỏ thì có nhiều mặt tiếp xúc hơn, nên nhận nhiệt nhanh hơn.', 'Break a kilo of ice into small pieces and it has more surface, so it takes in heat faster.') },
              { svg: figFast, alt: q('Đá viên nhỏ ôm kín hai con cá trong thùng. Dưới đáy đã có một ít nước.', 'Small pieces of ice pack closely around two fish in a box. There is already a little water at the bottom.'), text: q('Vì thế đá nhỏ làm đồ mau lạnh, nhưng cũng mau hết. Đá khối thì ngược lại.', 'So small ice cools things quickly but is soon gone. A big block does the opposite.') }
            ]
          },
          {
            type: 'chain',
            title: q('Xếp thùng thế nào?', 'How should you pack the box?'),
            items: [
              { svg: figCold, alt: q('Cá được làm lạnh trong tủ lạnh trước, sau đó mới chuyển sang thùng đá.', 'The fish is chilled in the fridge first and only then moved to the ice box.'), text: q('Làm lạnh đồ trước khi xếp. Đồ còn ấm sẽ làm tan mất nhiều đá ngay từ đầu.', 'Chill things before you pack them. Warm things melt a lot of ice right at the start.') },
              { svg: figAround, alt: q('Thùng có đá ở dưới, hai bên và trên các hộp đồ ăn.', 'A box with ice below, beside and on top of the food.'), text: q('Rải đá ở dưới, xung quanh và ở trên. Chỗ nào chạm đá thì chỗ ấy mau lạnh.', 'Put ice below, around and on top. The parts that touch ice get cold quickly.') },
              { svg: figFull, alt: altFull, text: q('Chèn đá hoặc chai nước đông đá vào chỗ trống. Thùng đầy thì ít chỗ cho không khí ấm.', 'Fill the gaps with ice or frozen water bottles. A full box has little room for warm air.') },
              { svg: figTwo, alt: q('Hai thùng. Thùng nước ngọt đang mở nắp, thùng đồ ăn đậy kín.', 'Two boxes. The one with drinks is open, the one with food is shut.'), text: q('Thứ hay lấy như nước ngọt thì để thùng riêng. Thùng đồ ăn nhờ thế ít phải mở.', 'Keep things you often take, like drinks, in their own box. Then the food box is opened less.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Cá thịt để ngoài đá quá 2 giờ, hoặc quá 1 giờ khi trời trên 32 °C, thì không nên ăn nữa.', 'Do not eat fish or meat left off the ice for over 2 hours, or over 1 hour when it is hotter than 32 °C.') },
          { type: 'check', question: mc('p8cb-c2', 'real-world',
            q('Bác Tư có hai khối đá như nhau. Một khối để làm lạnh mẻ cá còn ấm. Khối kia cất riêng, tới tối mới dùng để pha nước. Nên đập nhỏ khối nào?', 'Tu has two identical blocks of ice. One is for chilling a catch of warm fish. The other is stored apart, for drinks tonight. Which should Tu break up?'), [
              [q('Đập cả hai khối', 'Break both blocks'), q('Khối để tới tối cần điều gì hơn, lạnh nhanh hay còn lâu?', 'What does the block for tonight need more, quick cooling or a long life?')],
              [q('Để nguyên cả hai', 'Keep both whole'), q('Một khối to chạm được vào bao nhiêu con cá?', 'How many of the fish can one big block touch?')],
              [q('Chỉ khối để pha nước', 'Only the one for drinks'), q('Từ giờ tới tối còn lâu. Con xem lại khối nào mau hết hơn.', 'Tonight is a long way off. Check again which kind is gone sooner.')],
              [q('Chỉ khối dùng cho cá', 'Only the one for the fish'), q('Mỗi việc cần một kiểu đá khác nhau.', 'Each job needs a different kind of ice.'), true]
            ], q('Cá còn ấm cần lạnh ngay, nên đá phải nhỏ và ôm kín cá. Đá để dành cần còn lâu, nên giữ nguyên khối, lúc dùng mới đập.', 'Warm fish must cool at once, so the ice should be small and close around it. Ice for later must last, so keep it whole and break it when you need it.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Nhiệt vào thùng qua thành, qua nắp hở và từ nắng. Bên dưới là ba cách làm chậm: thành dày, chỗ râm, xếp đầy.', 'Heat enters through the walls, through a gap at the lid and from the sun. Below are three ways to slow it: thick walls, shade, a full box.') },
        keyPoints: [
          { svg: figIn, alt: altIn, text: q('Nhiệt đi từ ngoài vào làm đá tan.', 'Heat comes in from outside and melts the ice.') },
          { svg: figFoam, alt: altFoam, text: q('Xốp cách nhiệt nhờ các bọt khí kín.', 'Foam insulates thanks to its sealed air bubbles.') },
          { svg: figSun, alt: altSun, text: q('Để thùng trong râm, đậy kín, ít mở.', 'Keep the box shaded, shut and rarely opened.') },
          { svg: figMelt, alt: altMelt, text: q('Đá đang tan nhận nhiệt mà vẫn ở 0 °C.', 'Melting ice takes in heat but stays at 0 °C.') },
          { svg: figPieces, alt: altPieces, text: q('Đá nhỏ làm lạnh nhanh, đá khối lâu tan.', 'Small ice cools fast, a big block lasts long.') },
          { svg: figFull, alt: altFull, text: q('Chèn đá cho đầy thùng.', 'Fill the box up with ice.') }
        ],
        links: [
          { lesson: 'p8-heat-transfer', note: q('Dẫn nhiệt, đối lưu, bức xạ nhiệt con đã học. Ở đây cả ba cùng tìm đường vào một cái thùng.', 'You have met conduction, convection and radiation. Here all three find their way into one box.') },
          { lesson: 'p8-thermal-energy', note: q('Nhiệt đo bằng jun. Đá nhận nhiệt thì nội năng tăng, dù nhiệt độ vẫn đứng yên.', 'Heat is measured in joules. Ice that takes in heat gains internal energy even while its temperature stands still.') }
        ]
      },
      practice: {
        questions: [
          mc('p8cb-p1', 'explain',
            q('Thùng xốp cũ của chú Ba ngâm nước lâu ngày, nước ngấm vào các lỗ nhỏ trong xốp. Thùng vẫn dày như cũ, nắp vẫn kín, vậy mà đá tan nhanh hơn trước. Vì sao?', 'Ba’s old foam box stood in water for a long time, and water soaked into the tiny holes in the foam. It is as thick as before and the lid is tight, yet ice melts faster. Why?'), [
              [q('Nước trong các lỗ dẫn nhiệt tốt hơn không khí', 'Water in the holes conducts heat better than air'), q('Thứ nằm trong lỗ xốp đã đổi, nên khả năng cản nhiệt đổi theo.', 'What fills the holes has changed, and so has the insulation.'), true],
              [q('Nước trong các lỗ tự toả nhiệt làm đá nóng lên', 'Water in the holes makes heat that warms the ice'), q('Nước nằm yên thì lấy đâu ra nhiệt? Nhiệt vẫn từ ngoài vào thôi.', 'Where would still water get heat from? The heat still comes from outside.')],
              [q('Xốp nặng thêm nên hút cái lạnh ra khỏi thùng', 'The heavier foam pulls the cold out of the box'), q('Có thứ gì tên là “cái lạnh” chạy ra ngoài không? Con nhớ lại chiều đi của nhiệt.', 'Is there a thing called “cold” that runs out? Remember which way heat goes.')],
              [q('Xốp mềm ra nên không khí ấm chui qua nắp', 'The softer foam lets warm air in through the lid'), q('Đề đã nói nắp vẫn kín. Con tìm điều đã thay đổi bên trong thành thùng.', 'The lid is still tight. Look for what changed inside the walls.')]
            ], q('Xốp cản nhiệt tốt là nhờ khí nằm yên trong các lỗ. Nước chiếm chỗ của khí thì nhiệt đi qua dễ hơn. Vì vậy thùng dùng xong nên lau khô, đừng ngâm nước.', 'Foam insulates because of the still air in its holes. When water takes the place of air, heat passes more easily. So dry the box after use and do not leave it in water.')),
          {
            id: 'p8cb-p2', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mỗi giờ có 220 kJ nhiệt lọt vào một thùng cá. Đá trong thùng đã ở 0 °C. Làm tan 1 kg đá cần 330 kJ. Sau 6 giờ có bao nhiêu ki-lô-gam đá đã tan?', 'Suppose 220 kJ of heat gets into a fish box every hour. The ice inside is already at 0 °C. Melting 1 kg of ice takes 330 kJ. How many kilograms of ice have melted after 6 hours?'),
            answer: 4, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 1320, feedback: q('Đó là số ki-lô-jun nhiệt đã vào thùng. Chừng ấy làm tan được mấy ki-lô-gam đá?', 'That is the heat that got in, in kilojoules. How many kilograms of ice can it melt?') },
              { value: 9, feedback: q('Con đã lấy 330 chia cho 220 rồi nhân 6. Con xem lại, mỗi giờ tan nhiều hơn hay ít hơn 1 kg?', 'You divided 330 by 220, then multiplied by 6. Check: does more or less than 1 kg melt each hour?') },
              { value: 1.5, feedback: q('Đó là số giờ để làm tan 1 kg đá. Vậy 6 giờ thì sao?', 'That is the number of hours needed to melt 1 kg. What about 6 hours?') }
            ],
            wrongFeedback: q('Con tính tổng số nhiệt đã vào thùng trước, rồi xem trong đó có mấy lần 330 kJ.', 'First find the total heat that got in, then see how many times 330 kJ fits into it.'),
            hint: q('Tìm tổng nhiệt vào thùng trong 6 giờ trước.', 'First find the total heat that gets in during 6 hours.'),
            explain: q('Trong 6 giờ có 220 · 6 = 1 320 kJ vào thùng. Lấy 1 320 : 330 = 4, vậy 4 kg đá đã tan. Biết con số này, con ước được phải mang bao nhiêu đá cho cả chuyến đi.', 'In 6 hours, 220 · 6 = 1,320 kJ gets in. Then 1,320 : 330 = 4, so 4 kg of ice has melted. A number like this tells you how much ice to bring for the whole trip.')
          },
          mc('p8cb-p3', 'find-error',
            q('Mấy lon nước ngọt đang ấm 30 °C. Duy quấn từng lon trong nhiều lớp giấy báo rồi vùi vào đá. Duy nói: “Giấy báo giữ lạnh nên nước sẽ mau lạnh.” Duy nhầm ở đâu?', 'Some cans of soft drink are warm, at 30 °C. Duy wraps each one in many layers of newspaper and buries them in ice. Duy says, “Newspaper keeps things cold, so the drinks will chill quickly.” What is the mistake?'), [
              [q('Giấy báo tự nóng lên nên nước càng ấm thêm', 'Newspaper heats up by itself and warms the drinks'), q('Giấy nằm giữa đá thì lấy nhiệt ở đâu mà tự nóng lên?', 'Lying in ice, where would the paper get heat to warm up by itself?')],
              [q('Lớp giấy cản nhiệt đi từ lon nước sang đá', 'The paper slows heat going from the can to the ice'), q('Vật cách nhiệt cản nhiệt theo cả hai chiều.', 'An insulator slows heat in both directions.'), true],
              [q('Giấy chỉ có ích khi quấn cho đồ đang nóng', 'Paper only helps when wrapped around hot things'), q('Một chai nước đã lạnh sẵn, quấn giấy mang đi đường thì có ích không?', 'If a bottle is already cold, does wrapping it for the road help?')],
              [q('Phải quấn giấy ướt thì nước mới giữ được lạnh', 'Only wet paper can keep the drinks cold'), q('Giấy khô hay ướt thì vẫn nằm giữa lon và đá. Con xem nhiệt cần đi đâu.', 'Dry or wet, the paper still lies between can and ice. Where does the heat need to go?')]
            ], q('Lon đang ấm cần nhả nhiệt sang đá thật nhanh, nên phải chạm thẳng vào đá. Khi lon đã lạnh và con mang ra ngoài nóng, lúc ấy quấn giấy báo mới có ích.', 'A warm can must give its heat to the ice quickly, so it should touch the ice. Once it is cold and you carry it out into the heat, then wrapping it in newspaper helps.')),
          mc('p8cb-p4', 'connect',
            q('Nối với bài Khối lượng riêng. Hai thùng bằng xốp như nhau, cùng cỡ, đang đầy khí lạnh. Mỗi lần lấy đồ phải mở vài giây. Chọn thùng nào để mất ít khí lạnh hơn?', 'Link to the density lesson. Two boxes of the same foam and size are full of cold air. Each time you take something, you open the box for a few seconds. Which one loses less cold air?'), [
              [q('Loại nào cũng thế', 'Either, it makes no difference'), q('Khí lạnh và khí ấm có khối lượng riêng bằng nhau không?', 'Do cold air and warm air have the same density?')],
              [q('Thùng mở cửa ở bên', 'The one with a side door'), q('Con hình dung cửa bên đang mở. Khí ở trong nặng hơn khí ở ngoài thì chảy đi đâu?', 'Picture the side door open. The air inside is denser than the air outside. Where does it flow?')],
              [q('Thùng mở nắp ở trên', 'The one that opens at the top'), q('Bốn thành thùng giữ khí lạnh như giữ nước trong chậu.', 'The four walls hold the cold air like water in a basin.'), true]
            ], q('Khí lạnh có khối lượng riêng lớn hơn khí ấm nên nằm lại dưới đáy. Mở cửa bên thì khí lạnh tràn ra ngoài sát mép dưới, khí ấm vào thay ở phía trên. Tủ kem ở cửa hàng hay mở nắp trên cũng nhờ vậy mà đỡ mất lạnh.', 'Cold air is denser than warm air, so it stays at the bottom. With a side door it pours out along the lower edge while warm air enters above. Shop ice-cream freezers that open at the top lose less cold air for the same reason.'),
            { svg: figDoors, alt: q('Hai thùng đang đóng. Thùng bên trái có nắp ở trên, thùng bên phải có cửa ở mặt bên.', 'Two boxes, both shut. The left one has a lid on top, the right one has a door on its side.') }),
          {
            id: 'p8cb-p5', type: 'numeric', kind: 'real-world',
            prompt: q('Chở cá đi 8 giờ. Giả sử đậy kín thì mỗi giờ tan 0,5 kg đá, mỗi lần mở nắp tan thêm 0,1 kg. An định mở 10 lần, tới nơi vẫn còn 2 kg đá. Cần mang bao nhiêu đá?', 'Fish travels for 8 hours. Suppose the shut box melts 0.5 kg of ice an hour, and each opening melts 0.1 kg more. An plans 10 openings and wants 2 kg left on arrival. How much ice is needed?'),
            answer: 7, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 5, feedback: q('Chừng ấy thì tới nơi vừa hết sạch đá. An còn muốn gì nữa?', 'With that much, the ice runs out just as they arrive. What else does An want?') },
              { value: 6, feedback: q('Con đã tính phần tan qua thành thùng và phần để dành. Còn những lần mở nắp?', 'You counted the ice lost through the walls and the ice to be left. What about the openings?') },
              { value: 4, feedback: q('Đó mới là phần tan khi thùng đậy kín suốt chuyến đi.', 'That is only what melts if the box stays shut all the way.') }
            ],
            wrongFeedback: q('Có ba phần đá phải cộng: phần tan trong 8 giờ, phần tan vì mở nắp, phần còn lại khi tới nơi.', 'Add three parts: what melts in 8 hours, what melts because of the openings, and what should be left.'),
            hint: q('Tính riêng từng phần rồi cộng lại.', 'Work out each part, then add them.'),
            explain: q('Tan qua thành thùng 0,5 · 8 = 4 kg. Tan vì mở nắp 0,1 · 10 = 1 kg. Để dành 2 kg. Cộng lại là 7 kg. Nếu gom lại chỉ mở 2 lần, An bớt được 0,8 kg đá.', 'Through the walls: 0.5 · 8 = 4 kg. From the openings: 0.1 · 10 = 1 kg. To be left: 2 kg. Together that is 7 kg. With only 2 openings An would save 0.8 kg of ice.')
          },
          mc('p8cb-p6', 'what-if',
            q('Thùng có mấy lon nước đang lạnh. Đá tan bớt, nước đá ngập nửa lon, vẫn còn vài viên đá nổi. Nếu An đổ hết nước đi cho nhẹ rồi đậy nắp lại thì các lon sẽ thế nào?', 'A box holds some cold cans. Part of the ice has melted, icy water covers half of each can, and a few pieces still float. What if An pours the water away to make the box lighter and shuts the lid?'), [
              [q('Các lon mau ấm hơn', 'They warm up sooner'), q('Chỗ của nước lạnh giờ là không khí ấm vừa tràn vào.', 'Warm air has just taken the place of the cold water.'), true],
              [q('Các lon lạnh lâu hơn', 'They stay cold longer'), q('Nước ấy đang nóng hay lạnh? Đổ đi rồi thì thứ gì chạm vào lon?', 'Is that water warm or cold? Once it is gone, what touches the cans?')],
              [q('Không khác gì cả', 'Nothing changes'), q('Nước lẫn đá thì khoảng bao nhiêu độ? Đổ đi thì thùng có bớt đồ lạnh không?', 'How cold is water with ice in it? Does the box lose something cold when it is poured out?')]
            ], q('Nước còn lẫn đá thì ở khoảng 0 °C và ôm sát lon, nên giữ lại có lợi. Còn cá thịt thì phải gói thật kín hoặc kê cao, đừng để ngâm trong nước ấy.', 'Water with ice in it is at about 0 °C and hugs the cans, so it is worth keeping. Fish and meat must be tightly sealed or raised so that they do not soak in it.'),
            { svg: figCans, alt: q('Thùng mở nắp có bốn lon đứng trong nước, nước ngập nửa lon, vài viên đá nổi.', 'An open box with four cans standing in water up to their middle and a few pieces of floating ice.') })
        ]
      },
      apply: {
        intro: q('Ba việc thật đang chờ con quyết định. Các số trong chuyện là giả sử.', 'Three real tasks are waiting for your decision. The numbers in the stories are made up.'),
        questions: [
          mc('p8cb-a1', 'real-world',
            q('Hai thùng cá giống nhau, đậy kín, nhiệt kế cắm giữa đá đều chỉ 0 °C. Chú Năm chỉ mua thêm đá được cho một thùng. Chú cần biết thùng nào sắp hết lạnh trước. Nên làm gì?', 'Two identical shut fish boxes each have a thermometer among the ice, and both read 0 °C. Nam can buy more ice for only one of them and needs to know which will stop being cold first. What should Nam do?'), [
              [q('Lấy nhiệt kế chính xác hơn đo lại', 'Measure again with a better thermometer'), q('Con thử nghĩ, thùng đầy đá và thùng còn hai viên đá thì nhiệt kế chỉ khác nhau không?', 'Think: would a box full of ice and a box with two cubes left read differently?')],
              [q('Đo xem ngoài trời nóng bao nhiêu độ', 'Measure how hot it is outside'), q('Hai thùng ở cùng một chỗ. Số đo ấy có giúp chọn được một thùng không?', 'Both boxes are in the same place. Would that reading help to choose one?')],
              [q('Cân cả thùng xem thùng nào nhẹ hơn', 'Weigh both boxes to find the lighter one'), q('1 kg đá tan trong thùng kín thành mấy ki-lô-gam nước?', 'In a shut box, 1 kg of ice melts into how many kilograms of water?')],
              [q('Mở nhanh xem thùng nào còn ít đá', 'Look quickly to see which has less ice'), q('Thứ còn nhận thêm được nhiệt mà chưa ấm lên chính là phần đá chưa tan.', 'What can still take in heat without warming up is the ice that has not melted yet.'), true]
            ], q('Đá đang tan thì nhiệt kế đứng ở 0 °C, dù còn nhiều hay còn ít. Vì thế người chở cá đi xa phải kiểm lượng đá, đừng chỉ nhìn nhiệt kế.', 'While ice is melting the thermometer stays at 0 °C, whether there is a lot left or a little. That is why people who carry fish far must check the ice and not only the thermometer.'),
            { svg: figTwoZero, alt: q('Hai thùng xốp đậy kín, mỗi thùng có một nhiệt kế chỉ 0 °C.', 'Two shut foam boxes, each with a thermometer that reads 0 °C.') }),
          mc('p8cb-a2', 'real-world',
            q('Cô y tá mang vắc-xin tới bản xa, đi cả buổi. Loại này phải giữ từ 2 tới 8 °C, bị đông đá là hỏng. Túi đá đang ở trong tủ đông −20 °C. Cô nên làm thế nào?', 'A nurse takes vaccine to a far village, half a day away. This kind must stay between 2 and 8 °C and is ruined if it freezes. The ice packs are in a freezer at −20 °C. What should the nurse do?'), [
              [q('Xếp túi đá vào thùng ngay cho thật lạnh', 'Pack them at once to keep it very cold'), q('Túi đá −20 °C sẽ kéo lọ vắc-xin nằm cạnh xuống tới đâu?', 'How far down could a pack at −20 °C pull the vial next to it?')],
              [q('Quấn giấy quanh lọ rồi xếp túi đá vào ngay', 'Wrap the vials in paper, then pack them at once'), q('Lớp giấy chỉ làm nhiệt đi chậm lại. Mà chuyến đi dài cả buổi.', 'Paper only slows the heat down. And the trip takes half a day.')],
              [q('Chờ túi đá bắt đầu tan rồi mới xếp vào', 'Wait until the packs begin to melt, then pack'), q('Lúc ấy túi đá ở khoảng 0 °C và vẫn còn gần như nguyên phần đá để giữ lạnh.', 'By then the packs are at about 0 °C and still have nearly all their ice.'), true],
              [q('Không dùng túi đá, chỉ đậy nắp thật kín', 'Use no ice packs, just shut the lid tightly'), q('Thùng kín thì nhiệt vẫn vào, chỉ chậm hơn. Lấy gì nhận chỗ nhiệt ấy?', 'Heat still enters a shut box, only more slowly. What will take in that heat?')]
            ], q('Tổ chức Y tế Thế giới dặn chờ tới khi lắc túi thấy lõi đá chạy trong nước. Việc này do nhân viên y tế làm, bằng thùng riêng. Nhà con có thuốc cần giữ lạnh thì hỏi dược sĩ cách mang.', 'The World Health Organization says to wait until the ice core moves in water when you shake the pack. Health workers do this, with special carriers. If your family has medicine that must stay cold, ask a pharmacist how to carry it.'),
            { svg: figNurse, alt: q('Bên trái là tủ đông −20 °C có hai túi đá. Bên phải là bốn lọ vắc-xin phải giữ từ 2 tới 8 °C.', 'Left: a freezer at −20 °C with two ice packs. Right: four vaccine vials that must stay between 2 and 8 °C.') }),
          {
            id: 'p8cb-a3', type: 'open', kind: 'explain',
            prompt: q('Bác Hai chở cá về quê 7 giờ giữa hè. Thùng trống một nửa, một cục đá to nằm ở góc, nước ngọt để chung. Thùng nằm trên sàn xe, nắng chiếu thẳng. Con góp ý với bác thế nào?', 'Hai drives fish home for 7 hours in midsummer. The box is half empty, with one big lump of ice in a corner and soft drinks inside too. It stands in the open truck in full sun. What do you suggest?'),
            figure: { svg: figTruck, alt: q('Xe tải nhỏ chạy dưới nắng. Trên sàn xe là một thùng xốp còn trống một nửa, có một cục đá ở góc, một con cá và một lon nước.', 'A small truck in the sun. In the back is a half-empty foam box with a lump of ice in the corner, a fish and a can.') },
            points: [
              q('Nêu ít nhất ba chỗ cần sửa: nắng, chỗ trống, cục đá ở góc, nước ngọt để chung.', 'Name at least three things to change: the sun, the empty space, the lump in the corner, the drinks in the same box.'),
              q('Nói được mỗi chỗ ấy làm nhiệt vào nhanh hơn hoặc làm cá lâu lạnh như thế nào.', 'Say how each one lets heat in faster or makes the fish cool slowly.'),
              q('Đưa ra cách sửa bác làm được ngay.', 'Give a fix that Hai can do right away.')
            ],
            model: q('Bác ơi, bác che thùng lại bằng tấm bạt sáng màu nhé, nắng làm vỏ thùng nóng thì đá mau tan lắm. Cục đá ở góc chỉ làm lạnh một chỗ. Bác đập bớt ra, rải dưới, quanh và trên cá. Chỗ trống bác chèn thêm đá. Nước ngọt bác để túi khác, khỏi phải mở thùng cá suốt dọc đường.', 'Please cover the box with a light-coloured sheet, because the sun heats the shell and the ice melts fast. The lump in the corner cools only one spot. Break some of it up and put it under, around and on top of the fish. Fill the empty space with more ice. Keep the drinks in another bag, so you need not open the fish box all the way home.'),
            explain: q('Mỗi góp ý chặn một đường nhiệt vào, hoặc giúp đá chạm được vào cá. Bác vẫn nên giữ lại một ít đá khối, vì đường dài tới 7 giờ.', 'Each suggestion blocks one way in for heat, or helps the ice touch the fish. Hai should still keep some of the ice as a block, as the trip takes 7 hours.')
          }
        ],
        mission: q('Con lấy ba viên đá bằng nhau. Một viên để trên đĩa, một viên bọc kín trong khăn khô, một viên đập nhỏ rồi rải ra đĩa. Đoán thứ tự tan hết, ghi giờ, cứ 10 phút xem một lần. Bọc viên đá trong túi ni lông để khăn khỏi ướt.', 'Take three equal ice cubes. Leave one on a plate, wrap one well in a dry towel, and crush one and spread it on a plate. Guess the order in which they melt, write down the time and look every 10 minutes. Put the wrapped cube in a plastic bag so the towel stays dry.')
      },
      review: {
        cards: [
          { id: 'p8cb-r1', front: q('Nhiệt vào thùng đá bằng những đường nào?', 'How does heat get into an ice box?'), back: q('Dẫn nhiệt qua thành, nắp, đáy. Không khí ấm vào khi mở nắp hay nắp hở. Nắng làm nóng vỏ thùng.', 'By conduction through walls, lid and bottom. With warm air when the lid is open or loose. From sunlight that heats the shell.') },
          { id: 'p8cb-r2', front: q('Vì sao xốp giữ lạnh tốt?', 'Why is foam good at keeping things cold?'), back: q('Xốp có nhiều bọt khí nhỏ, kín. Khí nằm yên dẫn nhiệt rất kém nên nhiệt vào chậm.', 'It is full of tiny sealed air bubbles. Still air conducts heat very poorly, so heat gets in slowly.') },
          { id: 'p8cb-r3', front: q('Đá đang tan ở 0 °C nhận nhiệt mà không nóng lên. Nhiệt ấy dùng làm gì?', 'Melting ice at 0 °C takes in heat but does not get hotter. What is the heat used for?'), back: q('Dùng để biến đá thành nước. Tan 1 kg đá cần khoảng 330 kJ.', 'It turns ice into water. Melting 1 kg of ice takes about 330 kJ.') },
          { id: 'p8cb-r4', front: q('Khi nào dùng đá đập nhỏ, khi nào để nguyên khối?', 'When do you use small pieces of ice, and when a whole block?'), back: q('Cần làm lạnh nhanh thì đập nhỏ cho đá chạm khắp đồ. Cần giữ đá lâu thì để nguyên khối.', 'Small pieces to cool things quickly, as they touch everywhere. A whole block when the ice must last.') },
          { id: 'p8cb-r5', front: q('Kể ba cách xếp thùng để giữ lạnh lâu hơn.', 'Name three ways to pack a box so it stays cold longer.'), back: q('Làm lạnh đồ trước. Rải đá dưới, quanh, trên và chèn đầy chỗ trống. Để nước uống ở thùng riêng cho đỡ mở nắp.', 'Chill things first. Put ice below, around and on top, and fill the gaps. Keep drinks in another box so the lid opens less.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
