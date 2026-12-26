/* Lesson: p8-ice-salt — Đá trộn muối: vì sao lạnh hơn đá thường, dùng vào việc gì, giữ an toàn thế nào (KHTN 8, Chương VI Nhiệt, bài mở rộng). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang, trừ khi ghi khác):
 * - Kem làm trong thùng kim loại, quanh là đá đập nhỏ trộn muối; muối hạ điểm nóng chảy của đá, nhiệt đi từ kem ra; nước muối 10% đông khoảng −6 °C, 20% khoảng −16 °C:
 *   HyperPhysics, Georgia State University, https://hyperphysics.gsu.edu/hbase/Chemical/meltpt.html .
 * - Muối không tự "làm lạnh" đá; một phần đá tan, nhiệt để tan lấy từ hỗn hợp và xung quanh; đập nhỏ đá để đá, nước, muối chạm nhau đều; thêm muối chỉ lạnh hơn khi muối còn tan được:
 *   ChemTeach, Khoa Khoa học Tự nhiên và Toán, Đại học Banja Luka, https://hemija.pmf.unibl.org/prirucnik2/en/04-freezing-point-depression/ .
 * - Muối phải thành dung dịch mới có tác dụng; nước muối 23% đông ở khoảng −21 °C, là mức thấp nhất của muối ăn; 13,5% khoảng −9 °C; nước muối bị loãng thì đóng băng lại:
 *   FHWA (Bộ Giao thông Hoa Kỳ), FHWA-RD-95-202, phụ lục B, https://www.fhwa.dot.gov/publications/research/safety/95202/005.cfm .
 * - Trời rét quá thì muối ăn không làm tan băng trên đường được, người ta dùng cát cho bánh xe bám: Scientific American,
 *   https://www.scientificamerican.com/article/salt-doesnt-melt-ice-heres-how-it-makes-winter-streets-safer/ .
 * - Kem trong túi: hai túi buộc kín, đá và muối ở túi ngoài, đeo găng hoặc quấn khăn, lắc khoảng 5 phút; túi đá không muối thì sữa vẫn lỏng: Science Buddies,
 *   https://www.sciencebuddies.org/stem-activities/ice-cream-bag .
 * - Nước có đường bắt đầu đông ở dưới 0 °C: H. D. Goff, Ice Cream Technology e-Book, University of Guelph,
 *   https://books.lib.uoguelph.ca/icecreamtechnologyebook/chapter/theoretical-aspects-of-the-freezing-process/ .
 * - Chậu nước đá 0 °C, chậu nước đá muối −16 °C, ngăn đông −20 °C; lắc cho nhiệt độ đều hơn: SINTEF, https://blog.sintef.com/energy/efficient-way-to-cool-a-drink/ .
 * - Đá làm từ nước biển có thể làm cá đông một phần và ngấm muối, nhất là loài da mỏng: FAO, https://www.fao.org/4/y5013e/y5013e05.htm .
 * - Muối rải đường làm cây khô héo, cháy lá và làm kim loại mau gỉ: Minnesota Pollution Control Agency,
 *   https://stormwater.pca.state.mn.us/environmental_impacts_of_road_salt_and_other_deicing_chemicals .
 * - Trò "thử thách đá và muối": năm ca bỏng lạnh, tuổi 10 tới 13, biến chứng gồm đau và đổi màu da ở sẹo: Roussel & Bell, 2016 (tóm tắt trên PubMed), https://doi.org/10.1515/ijamh-2015-0007 ;
 *   một ca 14 tuổi: Bréhin và cs., 2021 (tóm tắt), https://doi.org/10.1097/PEC.0000000000001722 . Cái lạnh làm tê nên khó biết da đang hỏng; rửa dưới nước âm ấm, không chườm đá, không bôi kem:
 *   Greenwich Safeguarding Children Partnership (2025), https://greenwichsafeguardingchildren.org.uk/salt-ice-challenge-risks-to-children-and-young-people/ . Tiếng Việt: VTC News (2013),
 *   https://vtcnews.vn/tu-lam-bong-bang-da-va-muoi-thu-vui-nguy-hiem-cua-teen-ar102490.html .
 * - Bỏng lạnh: ngâm nước ấm, không nóng; không xoa, không hơ lửa; da cứng, tê, phồng rộp thì đi cấp cứu: NHS, https://www.nhs.uk/conditions/frostbite/ .
 * - Kem quay ở Hà Nội xưa: thùng tôn đặt trong thùng gỗ, chèn đá vụn trộn muối: Vũ Thế Long, Báo Đại biểu Nhân dân (2021), https://daibieunhandan.vn/kem-oi-ha-noi-nho-post266528.html .
 * Nhiệt độ, lượng muối, tên người và chuyện trong bài là giả sử, trừ mức −21 °C. Hình vẽ để hiểu, không theo tỉ lệ. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-ice-salt/cold-lab'].model.draw;
  var path = D.path, shape = D.shape, box = D.box, dot = D.dot, at = D.at, cube = D.cube, cubes = D.cubes, salt = D.salt, bag = D.bag, thermo = D.thermo, tub = D.tub;
  var INK = '#0f172a', RED = '#b91c1c', HEAT = '#f97316', LINE = '#334155', WHITE = '#ffffff', WATER = '#7dd3fc', MILK = '#fef3c7', WOOD = '#d97706', TIN = '#cbd5e1';
  function nb(s) { return s.replace(/(\d) (°C|kg|g|phút|giờ|độ)(?![a-zà-ỹ])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 23, weight: 800, fill: fill || INK }); }
  function heat(x1, y1, x2, y2, w) { return S.arrow(x1, y1, x2, y2, HEAT, w || 6); }
  function flake(x, y, r) { var s = '', i, a; for (i = 0; i < 3; i++) { a = Math.PI / 6 + i * Math.PI / 3; s += 'M' + Math.round(x - r * Math.cos(a)) + ',' + Math.round(y - r * Math.sin(a)) + ' L' + Math.round(x + r * Math.cos(a)) + ',' + Math.round(y + r * Math.sin(a)) + ' '; } return path(s.trim(), '#0284c7', 2.5); }
  /** A small sealed bag of sweet milk, middle bottom at x, y. o.hard: frozen (snow signs), otherwise a wavy surface. */
  function milk(x, y, k, hard) { return at(x, y, k, shape('M-30,-56 Q-36,-8 -28,0 H28 Q36,-8 30,-56 L10,-68 H-10 Z', WHITE, '#92400e', 3) + shape('M-32,-40 Q-34,-8 -26,-3 H26 Q34,-8 32,-40 ' + (hard ? 'Z' : 'Q16,-48 0,-40 Q-16,-32 -32,-40 Z'), MILK, MILK, 1) + (hard ? flake(-13, -26, 9) + flake(12, -16, 9) : '') + path('M-10,-68 L-16,-78 M10,-68 L16,-78 M-10,-68 H10', '#92400e', 4)); }

  var ROUND = [[74, 146], [106, 150], [74, 112], [218, 146], [250, 150], [250, 112], [92, 82], [232, 82]], DUST = [[108, 138], [100, 108], [66, 140], [214, 108], [242, 142], [280, 140], [122, 76], [216, 78], [72, 104], [278, 104]];
  /** Tub with the milk bag in the middle. o.salt: grains; o.hard: milk is frozen. */
  function bath(o) { return tub(50, 186, 250, cubes(ROUND, 28) + (o.salt ? salt(DUST) : ''), 92) + milk(175, 180, 1.25, o.hard); }
  var figHook = card(bath({}) + thermo(332, 150, 116, 0.42) + same(338, 190, '0 °C', RED), 208);

  /* learning part 1: plain ice */
  var figMelt = card(cube(150, 62, 88) + shape('M96,164 Q104,150 150,152 H240 Q292,150 300,164 Q292,176 196,176 Q104,176 96,164 Z', WATER, '#0284c7', 2) + heat(50, 104, 134, 106, 7) + heat(350, 104, 254, 106, 7) + heat(194, 12, 194, 50, 7), 194);
  var figZero = card((function () {   // an ice cube out of the freezer: rises, stays at 0 °C while melting, rises again
    return path('M76,18 V186 H384', LINE, 3) + path('M76,84 H376', '#94a3b8', 2, ' stroke-dasharray="4 7"') + '<path class="flat" d="M80,168 L146,84 H298 L364,40" fill="none" stroke="' + RED + '" stroke-width="5" stroke-linejoin="round"/>' + same(40, 92, '0 °C') + lab(224, 126, 'đá đang tan', 'ice melting') + lab(230, 212, 'thời gian', 'time');
  })(), 244);
  var figLiquid = card(bath({}) + same(344, 96, '0 °C', RED) + lab(344, 138, 'lỏng', 'liquid'), 208);
  /* learning part 2: salt */
  var figFilm = card(box(60, 78, 280, 96, '#e0f2fe', 14, 3, '#0284c7') + shape('M66,78 Q70,58 100,60 H300 Q330,58 334,78 Z', WATER, '#0284c7', 2) + salt([[110, 64], [150, 68], [188, 64], [226, 68], [270, 64], [130, 34], [206, 24], [250, 40]]) + lab(200, 130, 'đá', 'ice'), 186);
  var figCold = card([0, 1].map(function (i) { var x = 14 + i * 196; return box(x, 10, 176, 168, '#f8fafc', 10) + cube(x + 32, 74, 64) + (i ? salt([[x + 44, 60], [x + 66, 62], [x + 84, 58], [x + 22, 96], [x + 100, 92]]) + shape('M' + (x + 16) + ',150 Q' + (x + 24) + ',138 ' + (x + 64) + ',140 Q' + (x + 112) + ',138 ' + (x + 118) + ',150 Q' + (x + 64) + ',160 ' + (x + 16) + ',150 Z', WATER, '#0284c7', 2) : '') + thermo(x + 148, 150, 106, 0.2); }).join('') + lab(102, 206, 'không muối', 'no salt') + lab(298, 206, 'có muối', 'with salt'), 242);
  var figTake = card(bath({ salt: true }) + heat(156, 118, 118, 112, 7) + heat(156, 158, 118, 160, 7) + heat(194, 118, 232, 112, 7) + heat(194, 158, 232, 160, 7) + thermo(344, 160, 126, 0.12), 208);
  var figFloor = card((function () {
    var X = function (p) { return 106 + p * 11; }, Y = function (T) { return 34 - T * 6.4; }, P = [[0, 0], [5, -3], [10, -6], [13.5, -9.4], [20, -16], [23, -21]];
    return path('M106,18 V200 H384', LINE, 3) + '<path class="brine" d="' + P.map(function (p, i) { return (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1); }).join(' ') + '" fill="none" stroke="#1d4ed8" stroke-width="5" stroke-linejoin="round"/>' + path('M106,' + Y(-21).toFixed(1) + ' H' + X(23).toFixed(1), '#94a3b8', 2, ' stroke-dasharray="4 7"') + dot(X(23), Y(-21), 7, RED) + same(64, 42, '0 °C') + same(52, 176, '−21 °C') + lab(244, 226, 'nước càng mặn', 'saltier water');
  })(), 260);
  /* learning part 3: doing it well */
  function cloth(x, y) { return shape('M' + (x - 92) + ',' + (y - 74) + ' Q' + (x - 104) + ',' + (y + 12) + ' ' + (x - 60) + ',' + (y + 12) + ' H' + (x + 60) + ' Q' + (x + 104) + ',' + (y + 12) + ' ' + (x + 92) + ',' + (y - 74) + ' L' + (x + 78) + ',' + (y - 66) + ' Q' + (x + 86) + ',' + (y - 2) + ' ' + (x + 54) + ',' + (y - 2) + ' H' + (x - 54) + ' Q' + (x - 86) + ',' + (y - 2) + ' ' + (x - 78) + ',' + (y - 66) + ' Z', '#fca5a5', '#9f1239', 2.5); }
  var RING = [[-60, -34], [-62, -66], [36, -34], [38, -66], [-46, -90], [22, -92]], SPARK = [[-34, -46], [-66, -40], [32, -46], [64, -42], [-38, -72], [34, -72]];
  var figWrap = card(bag(200, 168, cubes(RING, 24) + salt(SPARK) + at(0, -6, 1, milk(0, 0, 1)), 40) + cloth(200, 170) + heat(38, 110, 88, 110, 5) + heat(362, 110, 312, 110, 5), 200);
  function glove(x, y, k) { return at(x, y, k, shape('M-18,34 V6 Q-20,-20 -8,-22 L16,-24 Q24,-24 22,-14 L20,-8 Q30,-10 30,0 Q30,8 18,12 V34 Z', '#60a5fa', '#1e3a8a', 3) + box(-22, 32, 44, 12, '#1d4ed8', 4)); }
  var figShake = card(bag(200, 168, cubes(RING, 24) + salt(SPARK) + at(0, -6, 1, milk(0, 0, 1)), 40) + glove(82, 118, 1.25) + '<g transform="translate(318 118) scale(1.25)">' + shape('M18,34 V6 Q20,-20 8,-22 L-16,-24 Q-24,-24 -22,-14 L-20,-8 Q-30,-10 -30,0 Q-30,8 -18,12 V34 Z', '#60a5fa', '#1e3a8a', 3) + box(-22, 32, 44, 12, '#1d4ed8', 4) + '</g>' + path('M36,48 q-14,22 0,44 M364,48 q14,22 0,44', '#b45309', 5), 190);
  var figSoil = card('<rect x="10" y="10" width="380" height="150" rx="6" fill="#e0f2fe"/><rect x="10" y="150" width="380" height="42" fill="#a16207"/>' + path('M110,152 V84', '#713f12', 8) + path('M110,112 L74,84 M110,100 L148,74 M110,88 L96,54', '#713f12', 5) + [[70, 92], [150, 84], [92, 60]].map(function (p) { return shape('M' + p[0] + ',' + p[1] + ' q-14,16 0,28 q12,-12 0,-28 Z', '#ca8a04', '#713f12', 2); }).join('') + shape('M60,150 Q110,136 170,150 Z', WATER, '#0284c7', 2) + salt([[82, 142], [106, 138], [132, 141]]) + path('M250,152 V70 M340,152 V70 M250,92 H340 M250,122 H340', '#64748b', 9) + [[250, 128], [340, 108], [290, 92], [318, 122], [250, 84]].map(function (p) { return dot(p[0], p[1], 7, '#c2410c', '#7c2d12', 1.5); }).join(''), 202);
  /* summary map */
  var figSummary = card(box(10, 10, 184, 150, '#f8fafc', 8) + cubes([[34, 92], [66, 98], [98, 92], [50, 62], [84, 62]], 28) + thermo(168, 140, 108, 0.5) + box(206, 10, 184, 150, '#f8fafc', 8) + cubes([[230, 92], [262, 98], [294, 92], [246, 62], [280, 62]], 28) + salt([[256, 88], [288, 90], [240, 82], [310, 86], [274, 52], [300, 126]]) + thermo(364, 140, 108, 0.12) +
    lab(102, 188, 'đá thường', 'plain ice') + lab(298, 188, 'đá có muối', 'salted ice') + box(10, 226, 184, 146, '#f8fafc', 8) + milk(136, 358, 1.2, true) + cubes([[28, 292], [28, 328]], 28) + salt([[58, 288], [22, 322], [60, 326]]) + heat(104, 318, 66, 318, 6) + box(206, 226, 184, 146, '#f8fafc', 8) + glove(298, 296, 1.5) + lab(102, 400, 'đá lấy nhiệt', 'ice takes heat') + lab(298, 400, 'đeo găng', 'wear gloves'), 436);

  /* questions */
  var figCan = card(box(40, 158, 320, 34, WOOD, 4) + shape('M140,158 Q150,148 200,149 Q250,148 260,158 Z', WATER, '#0284c7', 2) + shape('M152,36 V146 Q200,156 248,146 V36 Z', TIN, LINE, 3) + cubes([[160, 104], [196, 108], [172, 70], [210, 72], [184, 40]], 28) + salt([[190, 100], [204, 62], [226, 104], [164, 96], [176, 60], [230, 62]]), 202);
  function barrel(x, out, inn, n) { return box(x, 34, 112, 134, out, 4, 3) + box(x + 16, 34, 80, 118, '#bae6fd', 2, 2) + cubes([[x + 18, 44], [x + 18, 80], [x + 18, 116], [x + 78, 44], [x + 78, 80], [x + 78, 116]], 15) + box(x + 34, 20, 44, 118, inn, 3, 3) + box(x + 41, 28, 30, 102, MILK, 2, 1.5) + same(x + 56, 194, n); }
  var figBarrel = card(barrel(12, WOOD, TIN, '1') + barrel(144, TIN, WOOD, '2') + barrel(276, TIN, TIN, '3') + box(56, 211, 26, 18, WOOD, 2) + lab(96, 228, 'gỗ', 'wood', INK, 'start') + box(216, 211, 26, 18, TIN, 2) + lab(256, 228, 'tôn', 'tin', INK, 'start'), 264);
  var figEmpty = card(tub(20, 186, 270, salt([[56, 174], [84, 172], [98, 175], [112, 172], [220, 174], [234, 171], [248, 175], [262, 172], [90, 164], [240, 163]]), 92) + milk(155, 180, 1.25) + thermo(346, 146, 112, 0.3) + same(350, 188, '−5 °C', RED), 208);
  var ROWS = [['50 g', '−4 °C'], ['100 g', '−8 °C'], ['200 g', '−13 °C'], ['300 g', '−17 °C']];
  var figTable = card(box(10, 10, 380, 240, WHITE, 8) + lab(117, 42, 'muối / 1 kg đá', 'salt / 1 kg ice', LINE) + lab(310, 42, 'nhiệt độ', 'temperature', LINE) + path('M12,76 H388 M224,14 V246', LINE, 2.5) + ROWS.map(function (r, i) { var y = 106 + i * 42; return same(117, y, r[0]) + same(310, y, r[1], RED) + (i ? path('M12,' + (y - 28) + ' H388', '#cbd5e1', 1.5) : ''); }).join(''), 260);
  var figParty = card('<rect x="10" y="10" width="380" height="186" rx="6" fill="#fef9c3"/>' + box(24, 156, 352, 14, '#b45309', 3) + cube(48, 84, 70) + salt([[72, 74], [92, 76]]) + shape('M166,100 Q160,150 168,154 H218 Q228,150 220,100 Z', WHITE, '#92400e', 3) + shape('M165,120 Q190,112 221,120 Q224,146 216,152 H170 Q162,148 165,120 Z', MILK, MILK, 1) + shape('M262,120 H318 L310,154 H270 Z', '#c2410c') + path('M290,120 V78 M290,100 Q270,96 268,80 M290,94 Q312,90 314,72', '#15803d', 5) + dot(268, 76, 9, '#22c55e', '#14532d') + dot(314, 68, 9, '#22c55e', '#14532d') + dot(290, 68, 10, '#22c55e', '#14532d'), 208);

  var altMelt = q('Một viên đá đang tan. Ba mũi tên nhiệt đi từ xung quanh vào viên đá.', 'A melting ice cube. Three heat arrows go from the surroundings into the ice.');
  var altZero = q('Đồ thị nhiệt độ của đá theo thời gian. Đường đi lên, nằm ngang ở 0 °C lúc đá đang tan, rồi lại đi lên.', 'Temperature of ice against time. The line rises, stays level at 0 °C while the ice melts, then rises again.');
  var altFilm = q('Mặt viên đá có một lớp nước mỏng. Hạt muối rơi vào lớp nước.', 'The surface of the ice has a thin layer of water. Salt grains fall into it.');
  var altTake = q('Túi sữa giữa chậu đá trộn muối. Bốn mũi tên nhiệt đi từ sữa sang đá. Nhiệt kế xuống thấp.', 'A bag of milk in a tub of ice and salt. Four heat arrows go from the milk to the ice. The thermometer is low.');
  var altFloor = q('Đồ thị: nước càng mặn thì nhiệt độ đông càng thấp, từ 0 °C xuống tới khoảng −21 °C.', 'A graph: the saltier the water, the lower its freezing temperature, from 0 °C down to about −21 °C.');
  var altWrap = q('Túi sữa buộc kín nằm trong túi đá muối, bên ngoài quấn khăn dày. Nhiệt từ ngoài tới bị khăn chặn bớt.', 'A sealed milk bag inside a bag of ice and salt, with a thick towel around it. The towel slows heat from outside.');
  var altShake = q('Hai bàn tay đeo găng đang lắc túi đá muối.', 'Two gloved hands shake the bag of ice and salt.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p8-ice-salt',
    version: 1,
    minutes: 30,
    summary: q('Vùi túi sữa vào đá lắc mãi mà sữa vẫn lỏng. Muối làm gì với đá? Khi nào nên trộn muối, khi nào không, và giữ tay cho an toàn thế nào?', 'You bury a bag of milk in ice and shake, yet it stays liquid. What does salt do to ice? When should you add it, when not, and how do you keep your hands safe?'),
    terms: [q('nóng chảy (tan)', 'melting'), q('đông đặc', 'freezing'), q('hỗn hợp', 'mixture'), q('nước muối', 'salt water'), q('bỏng lạnh', 'frostbite')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Hải - Dạy Hóa Online', verified: '2026-12-26', title: q('Tại sao cho muối vào nước đá lại khiến nó lạnh hơn?', 'Why does salt make ice colder? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=IL-UTsLhQnI' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-26', title: q('Thí nghiệm câu đá', 'The ice fishing experiment (Vietnamese)'), url: 'https://www.youtube.com/watch?v=uQe6M21OxOg' },
      { kind: 'video', lang: 'en', source: 'mittechtv', verified: '2026-12-26', title: q('Làm kem với muối (tiếng Anh)', 'Making ice cream with salt'), url: 'https://www.youtube.com/watch?v=x-_omONdCIo' }
    ],
    steps: {
      hook: {
        scenario: q('Vy buộc kín túi sữa pha đường, vùi vào chậu đá đang tan rồi lắc. Giả sử 10 phút trôi qua, nhiệt kế trong chậu vẫn chỉ 0 °C và sữa vẫn lỏng. Bà đưa Vy một bát muối hạt, bảo trộn vào đá.', 'Vy seals a bag of sweet milk, buries it in a tub of melting ice and shakes it. Suppose 10 minutes go by, the thermometer in the tub still reads 0 °C and the milk is still liquid. Grandma hands Vy a bowl of coarse salt to mix into the ice.'),
        prompt: q('Trộn muối vào thì chậu đá thế nào?', 'What happens to the tub of ice when salt is mixed in?'),
        figure: { svg: figHook, alt: q('Túi sữa còn lỏng nằm giữa chậu đá. Nhiệt kế chỉ 0 °C.', 'A bag of milk, still liquid, in a tub of ice. The thermometer reads 0 °C.') },
        options: [
          { text: q('Đá cứng lại, chậu lạnh hơn', 'The ice gets harder and the tub gets colder') },
          { text: q('Đá tan nhanh hơn, chậu ấm lên', 'The ice melts faster and the tub warms up') },
          { text: q('Đá tan nhanh hơn, chậu lạnh hơn', 'The ice melts faster and the tub gets colder') }
        ],
        answer: 2,
        reveal: q('Lạ thật, đá tan nhanh hơn mà cả chậu lại lạnh xuống dưới 0 °C. Ít phút sau, sữa của Vy bắt đầu đặc lại. Vậy cái lạnh ấy từ đâu ra, khi muối trong bát vốn chẳng lạnh chút nào?', 'Strange but true: the ice melts faster, yet the whole tub drops below 0 °C. A few minutes later the milk starts to thicken. So where does this cold come from, when the salt in the bowl was not cold at all?')
      },
      explore: {
        intro: q('Các số dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The numbers below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p8-ice-salt/cold-lab',
        tasks: [
          { id: 'p8is-t1', auto: true, text: q('Mở Túi nào lạnh hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which bag is colder? Get 4 cases right on the first guess.') },
          { id: 'p8is-t2', auto: true, text: q('Mở Chọn chậu nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which tub? Get 4 cases right on the first guess.') },
          { id: 'p8is-t3', auto: false, text: q('Hỏi người lớn xem ngăn đông nhà con để mấy độ. Con đoán đá vừa lấy ra có đúng 0 °C không. Hỏi xong thì đánh dấu.', 'Ask an adult what temperature your freezer is set to. Guess whether ice straight from it is at 0 °C. Tick when you have asked.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao đá thường chưa đủ?', 'Why is plain ice not enough?'),
            items: [
              { svg: figMelt, alt: altMelt, text: q('Muốn tan, đá phải **lấy nhiệt**. Nhiệt ấy đến từ mọi thứ chạm vào đá.', 'To melt, ice must **take in heat**. That heat comes from everything touching the ice.') },
              { svg: figZero, alt: altZero, text: q('Đá thường đang tan cứ ở 0 °C. Nhiệt nhận thêm chỉ làm đá tan, chưa làm đá ấm lên.', 'Plain ice stays at 0 °C while it melts. The extra heat only melts it and does not warm it yet.') },
              { svg: figLiquid, alt: q('Túi sữa trong chậu đá 0 °C. Sữa vẫn lỏng.', 'A bag of milk in a tub of ice at 0 °C. The milk is still liquid.'), text: q('Sữa pha đường phải lạnh hơn 0 °C một chút mới bắt đầu đông. Trong đá thường, sữa lạnh mà vẫn lỏng.', 'Sweet milk has to be a little colder than 0 °C before it starts to freeze. In plain ice it is cold but still liquid.') }
            ]
          },
          {
            type: 'chain',
            title: q('Muối làm gì với đá?', 'What does salt do to ice?'),
            items: [
              { svg: figFilm, alt: altFilm, text: q('Mặt đá đang tan có một lớp nước mỏng. Muối tan vào lớp nước ấy.', 'Melting ice has a thin layer of water on it. Salt dissolves in that layer.') },
              { svg: figCold, alt: q('Hai viên đá cùng lạnh dưới 0 °C. Viên không muối còn nguyên, viên có muối đang tan.', 'Two ice cubes, both below 0 °C. The one without salt stays whole, the one with salt is melting.'), text: q('Chạm nước mặn, đá tan được cả khi **lạnh dưới 0 °C**. Đá thường ở nhiệt độ ấy thì không tan.', 'Touching salt water, ice can melt even **below 0 °C**. Plain ice at that temperature does not melt.') },
              { svg: figTake, alt: altTake, text: q('Đá tan tiếp thì lấy tiếp nhiệt của đá còn lại, của nước mặn và của sữa. Tất cả cùng lạnh xuống.', 'As it goes on melting, it takes heat from the remaining ice, the salt water and the milk. They all get colder.') },
              { svg: figFloor, alt: altFloor, text: q('Nước càng mặn càng khó đông. Với muối ăn, mức thấp nhất là khoảng −21 °C.', 'The saltier the water, the harder it is to freeze. With table salt the lowest limit is about −21 °C.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nước đá nào cũng 0 °C? Không. Đá vừa lấy khỏi ngăn đông lạnh hơn thế nhiều. Đá thường đang tan thì mới ở 0 °C.', 'Is all ice at 0 °C? No. Ice straight from the freezer is much colder. Only plain ice that is melting is at 0 °C.') },
          { type: 'check', question: mc('p8is-c1', 'explain',
            q('Cốc kim loại đựng đá trộn muối đặt trên miếng gỗ ướt, trong phòng ấm. Vài phút sau, cốc dính chặt vào gỗ. Nhiệt của lớp nước dưới đáy cốc đã đi đâu?', 'A metal cup of ice and salt stands on wet wood in a warm room. A few minutes later the cup is stuck fast to the wood. Where did the heat of the water under the cup go?'), [
              [q('Vào hạt muối, làm muối nóng dần lên', 'Into the salt grains, slowly heating them'), q('Nhiệt kế cắm giữa đám muối ấy sẽ lên hay xuống?', 'Would a thermometer among those grains go up or down?')],
              [q('Vào tấm gỗ, vì gỗ giữ nhiệt rất tốt', 'Into the wood, because wood holds heat well'), q('Thử đặt cốc không lên gỗ ướt. Tấm gỗ có tự làm nước đông không?', 'Try an empty cup on the wet wood. Does the wood freeze the water by itself?')],
              [q('Vào đá trong cốc, giúp đá tan thêm nữa', 'Into the ice in the cup, helping it melt'), q('Nhiệt đi qua đáy cốc từ chỗ ấm hơn sang chỗ lạnh hơn.', 'Heat goes through the bottom of the cup from the warmer side to the colder side.'), true]
            ], q('Đá trong cốc tan ở nhiệt độ dưới 0 °C và cứ lấy nhiệt qua đáy cốc. Lớp nước trên gỗ là nước nhạt, mất nhiệt tới 0 °C thì đông lại và dính cốc vào gỗ.', 'The ice in the cup melts below 0 °C and keeps taking heat through the bottom. The water on the wood is fresh, so once it has lost heat down to 0 °C it freezes and glues the cup to the wood.'),
            { svg: figCan, alt: q('Cốc kim loại cắt đôi, bên trong có đá và hạt muối. Cốc đặt trên lớp nước mỏng trên miếng gỗ.', 'A metal cup cut open, with ice and salt grains inside. It stands on a thin layer of water on a piece of wood.') }) },
          {
            type: 'chain',
            title: q('Làm sao cho lạnh nhanh và an toàn?', 'How do you chill fast and safely?'),
            items: [
              { svg: figWrap, alt: altWrap, text: q('Lớp ngăn giữa đá và sữa nên mỏng cho nhiệt qua nhanh. Bên ngoài thì quấn khăn dày để cản nhiệt của phòng.', 'Keep the layer between ice and milk thin so heat passes fast. Outside, wrap a thick towel to hold back the heat of the room.') },
              { svg: figShake, alt: altShake, text: q('Buộc kín túi sữa hai lớp để nước mặn không lọt vào. Đeo găng dày rồi mới lắc cho sữa lạnh đều.', 'Seal the milk in two bags so no salt water gets in. Put on thick gloves, then shake so the milk chills evenly.') },
              { svg: figSoil, alt: q('Nước mặn đọng quanh gốc một cây úa lá và cạnh một hàng rào sắt lốm đốm gỉ.', 'Salty water around a plant with brown leaves, next to an iron fence with spots of rust.'), text: q('Xứ lạnh hay rắc muối cho băng trên đường tan. Nước mặn chảy đi có thể làm cây úa lá và sắt mau gỉ.', 'Cold countries often spread salt to melt ice on roads. The salty water can brown plants and make iron rust faster.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Không áp đá trộn muối lên da, kể cả khi bị thách trên mạng. Da tê đi nên con khó biết mình đang bỏng lạnh. Cũng đừng ăn đá ấy.', 'Never hold ice and salt on your skin, even as an online dare. Skin goes numb, so you may not notice frostbite. Do not eat that ice either.') },
          { type: 'check', question: mc('p8is-c2', 'real-world',
            q('Bác Sáu bán cá biển tươi cả buổi. Bác muốn cá thật lạnh, nhưng không đông cứng và không ngấm mặn. Bác nên ướp cá bằng gì?', 'Uncle Sau sells fresh sea fish all morning. The fish must be very cold but not frozen hard, and must not turn salty. What should it be packed in?'), [
              [q('Đá thường đập nhỏ, phủ quanh cá', 'Plain crushed ice, all around the fish'), q('Cá chạm nhiều đá, và chậu đá không xuống thấp quá mức cần.', 'The fish touches plenty of ice, and the ice does not get colder than needed.'), true],
              [q('Đá trộn nhiều muối, đổ lên cá', 'Ice mixed with lots of salt, poured over'), q('Hỗn hợp này lạnh tới đâu? Và thứ gì chảy vào thịt cá?', 'How cold does this mix get? And what runs into the flesh?')],
              [q('Nước muối lạnh, ngâm cả buổi', 'Cold salt water, soaking all morning'), q('Con nhớ lại hai điều bác không muốn. Cách này có tránh được cả hai không?', 'Remember the two things to avoid. Does this way avoid both?')]
            ], q('Muốn lạnh mà không đông thì đá thường là vừa. Theo tổ chức FAO, đá làm từ nước biển có thể làm cá ngấm muối và đông một phần. Nếu cần lạnh sâu hơn thì cá phải nằm trong bao kín.', 'For cold but not frozen, plain ice is right. The FAO warns that ice made from sea water can make fish take up salt and partly freeze. If deeper cold is needed, the fish must be in a sealed bag.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: đá thường 0 °C, đá có muối dưới 0 °C, đá lấy nhiệt của sữa làm sữa đông, bàn tay đeo găng.', 'Four panels: plain ice at 0 °C, salted ice below 0 °C, ice taking heat from milk until it freezes, a gloved hand.') },
        keyPoints: [
          { svg: figMelt, alt: altMelt, text: q('Đá tan thì lấy nhiệt của mọi thứ quanh nó.', 'Melting ice takes heat from everything around it.') },
          { svg: figZero, alt: altZero, text: q('Đá thường đang tan cứ ở 0 °C.', 'Plain ice stays at 0 °C while it melts.') },
          { svg: figFilm, alt: altFilm, text: q('Có muối, đá tan được cả khi lạnh dưới 0 °C.', 'With salt, ice can melt even below 0 °C.') },
          { svg: figTake, alt: altTake, text: q('Muối không tự làm lạnh, đá tan mới lấy nhiệt.', 'Salt makes no cold itself. Melting ice takes the heat.') },
          { svg: figWrap, alt: altWrap, text: q('Lớp trong mỏng, lớp ngoài dày, túi buộc kín.', 'Thin layer inside, thick layer outside, bags sealed tight.') },
          { svg: figShake, alt: altShake, text: q('Luôn đeo găng, không để đá muối chạm da.', 'Always wear gloves. Keep salted ice off your skin.') }
        ],
        links: [
          { lesson: 'p8-thermal-energy', note: q('Bài này mở rộng từ bài Năng lượng nhiệt và nội năng. Sữa mất nhiệt cho đá nên nội năng của sữa giảm.', 'This lesson extends Thermal energy and internal energy. The milk loses heat to the ice, so its internal energy falls.') },
          { lesson: 'p8-heat-transfer', note: q('Nhiệt dẫn qua thành túi hoặc thành thùng để tới đá.', 'Heat is conducted through the wall of the bag or drum to reach the ice.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p8is-p1', type: 'order', kind: 'explain',
            prompt: q('Mặt đường −5 °C phủ băng, trên băng còn một lớp nước rất mỏng. Xe rắc muối vừa đi qua thì trời đổ tuyết rất dày. Con xếp các việc theo thứ tự xảy ra.', 'A road at −5 °C is covered in ice with a very thin layer of water on top. Just after the salt truck passes, heavy snow falls. Put the events in order.'),
            items: [
              { text: q('Hạt muối tan vào lớp nước mỏng', 'Salt grains dissolve in the thin layer of water') },
              { text: q('Băng quanh chỗ nước mặn tan ra', 'Ice next to the salty water melts') },
              { text: q('Tuyết mới rơi vào nước mặn, tan thêm nước', 'New snow falls into the salty water and adds water') },
              { text: q('Nước trên đường nhạt dần', 'The water on the road gets less and less salty') },
              { text: q('Đường đóng băng trở lại', 'The road freezes over again') }
            ],
            wrongFeedback: q('Con hỏi lần lượt: muối phải ở dạng nào thì mới có tác dụng? Khi nào thì nước mặn hết mặn?', 'Ask in turn: what form must salt be in before it works? When does salty water stop being salty?'),
            hint: q('Hạt muối còn khô thì chưa làm được gì.', 'A dry grain of salt does nothing yet.'),
            explain: q('Muối phải tan thành nước mặn rồi mới làm băng tan được. Tuyết rơi thêm làm nước mặn loãng ra. Nước nhạt đông ở gần 0 °C nên ở −5 °C, nó đóng băng lại. Vì thế có đêm xe phải đi rắc nhiều lần.', 'Salt must first dissolve into salty water before it can melt ice. More snow thins the salty water. Nearly fresh water freezes close to 0 °C, so at −5 °C it turns to ice again. That is why trucks may need to go out several times in one night.') },
          mc('p8is-p2', 'what-if',
            q('Kem của Vy vừa đông cứng. Giả sử kem này bắt đầu chảy khi ấm hơn −2 °C. Hết muối, Vy chuyển túi kem sang thùng đá thường đang tan rồi đậy kín. Tới chiều kem thế nào?', 'Vy’s ice cream has just frozen hard. Suppose it starts to melt when warmer than −2 °C. With no salt left, Vy moves the bag into a box of plain melting ice and shuts the lid. How is it by the afternoon?'), [
              [q('Vẫn cứng, vì trong thùng còn nhiều đá', 'Still hard, as there is plenty of ice left'), q('Còn đá thì thùng ở mấy độ? Con so với −2 °C xem.', 'With ice left, what temperature is the box? Compare it with −2 °C.')],
              [q('Cứng thêm, vì thùng được đậy rất kín', 'Even harder, as the box is shut tight'), q('Nắp kín cản nhiệt từ ngoài vào. Nắp có lấy bớt nhiệt của kem đi không?', 'A tight lid holds back heat from outside. Does it take heat out of the ice cream?')],
              [q('Mềm rồi chảy, vì thùng chưa đủ lạnh', 'Soft, then runny, as the box is not cold enough'), q('Với túi kem này, thùng đá thường lại là chỗ ấm.', 'For this bag of ice cream, the box of plain ice is a warm place.'), true]
            ], q('Đá thường đang tan ở 0 °C, ấm hơn −2 °C. Nhiệt đi từ đá sang kem, nên kem mềm dần. Người bán kem dạo ngày trước phải chèn đá trộn muối quanh thùng kem chứ không chỉ chèn đá.', 'Plain melting ice is at 0 °C, warmer than −2 °C. Heat goes from the ice to the ice cream, so it slowly softens. Old street ice cream sellers packed ice mixed with salt around the drum, not ice alone.')),
          mc('p8is-p3', 'find-error',
            q('Một loại nước rất mặn phải lạnh tới −10 °C mới đông. Long nói: “Vậy con khuấy nhiều muối vào cốc nước 25 °C thì cốc nước sẽ tự lạnh xuống −10 °C.” Long nhầm ở đâu?', 'A certain very salty water freezes only at −10 °C. Long says, “So if I stir lots of salt into a glass of water at 25 °C, the glass will cool itself down to −10 °C.” Where is the mistake?'), [
              [q('Nước rất mặn vẫn đông ở đúng 0 °C', 'Very salty water still freezes at exactly 0 °C'), q('Con nhớ lại đồ thị nước mặn. Đường ấy đi ngang hay đi xuống?', 'Think of the salt water graph. Did the line stay level or go down?')],
              [q('Phải chờ lâu thì cốc mới lạnh tới đó', 'The glass needs a long wait to get that cold'), q('Trong phòng ấm, càng chờ lâu thì cốc nước nhận thêm nhiệt hay mất nhiệt?', 'In a warm room, does a cold glass gain or lose heat while you wait?')],
              [q('Phải dùng muối hạt thì mới lạnh tới đó', 'Only coarse salt can make it that cold'), q('Muối hạt hay muối tinh đều là muối. Con tìm xem nhiệt của cốc nước đi vào đâu.', 'Coarse or fine, it is still salt. Ask where the heat of the water would go.')],
              [q('Đông ở −10 °C đâu phải tự lạnh tới đó', 'Freezing at −10 °C is not cooling itself to it'), q('Con đã tách được hai chuyện khác nhau, mức đông và nhiệt độ đang có.', 'You told two things apart: where it freezes and how cold it is now.'), true]
            ], q('Muối chỉ hạ mức đông của nước. Muốn cốc nước lạnh đi thì phải có thứ lấy nhiệt của nước. Trong chậu làm kem, thứ ấy là đá đang tan. Cốc của Long không có đá.', 'Salt only lowers the freezing point. For the water to get colder, something must take heat out of it. In the ice cream tub that is the melting ice. There is no ice in Long’s glass.')),
          mc('p8is-p4', 'connect',
            q('Nối với bài Sự truyền nhiệt. Người bán kem quay ngày xưa đổ nước kem vào thùng trong, chèn đá trộn muối vào khe giữa hai thùng. Bộ thùng nào như hình làm kem mau đông mà đỡ tốn đá?', 'Link to How heat travels. Old street sellers poured the mix into an inner drum and packed ice and salt into the gap between two drums. Which set in the picture freezes it fast and wastes least ice?'), [
              [q('Bộ 1, thùng ngoài gỗ, thùng trong tôn', 'Set 1, outer drum wood, inner drum tin'), q('Nhiệt của kem đi nhanh sang đá, còn nhiệt ngoài đường thì vào chậm.', 'Heat from the mix moves quickly to the ice, while heat from the street gets in slowly.'), true],
              [q('Bộ 2, thùng ngoài tôn, thùng trong gỗ', 'Set 2, outer drum tin, inner drum wood'), q('Nhiệt của kem phải đi qua lớp gỗ. Gỗ dẫn nhiệt thế nào?', 'Heat from the mix must pass through wood. How well does wood conduct?')],
              [q('Bộ 3, thùng ngoài và thùng trong đều tôn', 'Set 3, outer and inner drums both tin'), q('Kem mau đông đấy. Nhưng nắng ngoài đường gặp thành tôn thì sao?', 'The mix freezes fast. But what about the heat of the street at the tin wall?')]
            ], q('Tôn là kim loại, dẫn nhiệt tốt nên hợp làm thùng trong. Gỗ dẫn nhiệt kém nên hợp làm thùng ngoài. Hà Nội ngày trước có kem quay làm đúng như thế, thùng tôn đặt trong thùng gỗ.', 'Tin sheet is metal and conducts heat well, so it suits the inner drum. Wood conducts poorly, so it suits the outer one. Old Hanoi street ice cream was made just this way, with a tin drum inside a wooden one.'),
            { svg: figBarrel, alt: q('Ba bộ thùng cắt đôi, đá nằm ở khe giữa. Bộ 1 ngoài gỗ trong tôn, bộ 2 ngoài tôn trong gỗ, bộ 3 cả hai bằng tôn.', 'Three sets of drums cut open, ice in the gap. Set 1 is wood outside and tin inside, set 2 tin outside and wood inside, set 3 tin for both.') }),
          mc('p8is-p5', 'real-world',
            q('Quay kem một lúc, nhiệt kế trong chậu đá muối từ −11 °C lên −5 °C (giả sử). Kem vẫn lỏng. Con nhìn vào chậu như hình. Nên làm gì trước?', 'After a while the thermometer in the tub of ice and salt has gone from −11 °C up to −5 °C (made-up numbers). The mix is still liquid. Look into the tub in the picture. What should come first?'), [
              [q('Rắc thêm một bát muối nữa', 'Add another bowl of salt'), q('Dưới đáy chậu đang còn gì? Thứ còn thiếu là thứ khác.', 'What is still lying at the bottom? Something else is missing.')],
              [q('Cho thêm đá đập nhỏ vào', 'Add more crushed ice to it'), q('Con đã nhìn ra thứ đã hết trong chậu.', 'You spotted what has run out in the tub.'), true],
              [q('Khuấy nước mặn thật mạnh', 'Stir the salty water hard'), q('Khuấy giúp nhiệt truyền đều. Nhưng nhiệt của kem sẽ đi vào đâu?', 'Stirring spreads the heat. But where would the heat of the mix go?')]
            ], q('Trong chậu chỉ còn nước mặn và muối chưa tan. Không còn đá để tan thì không còn thứ lấy nhiệt, nên chậu ấm dần lên. Con thêm đá và trộn đều, muối dưới đáy sẽ dùng tiếp được.', 'Only salty water and undissolved salt are left. With no ice to melt, nothing takes in the heat, so the tub warms up. Add ice and mix well, and the salt at the bottom goes back to work.'),
            { svg: figEmpty, alt: q('Chậu có nước, hạt muối đọng dưới đáy và túi sữa còn lỏng ở giữa. Nhiệt kế chỉ −5 °C.', 'A tub with water, salt grains at the bottom and a bag of liquid milk in the middle. The thermometer reads −5 °C.') }),
          {
            id: 'p8is-p6', type: 'numeric', kind: 'real-world',
            prompt: q('Nam ghi lại các mức muối đã thử (giả sử). Siro của Nam cần chậu lạnh từ −10 °C trở xuống. Nam chỉ có 400 g đá. Theo các mức trong bảng, cần ít nhất bao nhiêu gam muối?', 'Nam noted the amounts of salt already tried (made-up numbers). The syrup needs a tub at −10 °C or colder. There are only 400 g of ice. Going by the amounts in the table, how many grams of salt are needed at least?'),
            figure: { svg: figTable, alt: q('Bảng muối cho 1 kg đá và nhiệt độ: 50 g được −4 °C, 100 g được −8 °C, 200 g được −13 °C, 300 g được −17 °C.', 'Table of salt for 1 kg of ice and temperature: 50 g gives −4 °C, 100 g gives −8 °C, 200 g gives −13 °C, 300 g gives −17 °C.') },
            answer: 80, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 200, feedback: q('Con chọn đúng dòng rồi. Nhưng dòng ấy dành cho bao nhiêu đá?', 'You picked the right row. But how much ice is that row for?') },
              { value: 40, feedback: q('Con lấy dòng −8 °C. Con đặt −8 °C và −10 °C lên nhiệt kế xem mức nào lạnh hơn.', 'You used the −8 °C row. Place −8 °C and −10 °C on a thermometer and see which is colder.') },
              { value: 120, feedback: q('Dòng −17 °C đủ lạnh, nhưng có dòng nào ít muối hơn mà vẫn đủ không?', 'The −17 °C row is cold enough, but is there a row with less salt that still does the job?') }
            ],
            wrongFeedback: q('Con chọn dòng đủ lạnh mà ít muối nhất. Xong mới đổi từ 1 kg đá sang lượng đá của Nam.', 'Pick the row that is cold enough with the least salt. Then change from 1 kg of ice to the amount Nam has.'),
            hint: q('Lạnh hơn −10 °C là số nằm thấp hơn trên nhiệt kế.', 'Colder than −10 °C means lower on the thermometer.'),
            explain: q('Mức −8 °C chưa đủ, mức −13 °C là đủ và ít muối nhất, ứng với 200 g cho 1 kg đá. Nam có 400 g đá, tức 0,4 kg, nên cần 200 · 0,4 = 80 g muối.', 'The −8 °C row is not cold enough. The −13 °C row is, with the least salt: 200 g for 1 kg of ice. Nam has 400 g of ice, which is 0.4 kg, so it takes 200 · 0.4 = 80 g of salt.')
          }
        ]
      },
      apply: {
        intro: q('Ba việc thật đang chờ con quyết định. Các số và tên trong chuyện là giả sử.', 'Three real tasks are waiting for your decision. The numbers and names in the stories are made up.'),
        questions: [
          mc('p8is-a1', 'real-world',
            q('Đêm nay ở một thành phố phương Bắc, mặt đường lạnh −28 °C và phủ băng. Đội dọn đường còn muối ăn và cát. Làm gì để xe đỡ trượt?', 'Tonight in a far northern city the road surface is at −28 °C and covered in ice. The road crew has table salt and sand. What will help cars slip less?'), [
              [q('Rải muối ăn dày gấp đôi mọi hôm', 'Spread twice as much salt as usual'), q('Con xem lại đồ thị nước mặn. Thêm muối mãi thì đường ấy xuống tới đâu?', 'Look back at the salt water graph. How low does the line go if you keep adding salt?')],
              [q('Rải cát cho bánh xe bám vào đường', 'Spread sand so the tyres can grip'), q('Cát không cần băng tan mới có ích.', 'Sand helps without any ice having to melt.'), true],
              [q('Hoà muối ăn vào nước rồi phun lên', 'Dissolve the salt in water and spray it'), q('Nước mặn vừa phun ra gặp mặt đường −28 °C thì sẽ thế nào?', 'What will the salty water do when it lands on a road at −28 °C?')],
              [q('Rải muối ăn rồi chờ tới sáng mai', 'Spread the salt and wait until morning'), q('Chờ lâu hơn có giúp muối làm băng tan ở −28 °C không?', 'Does waiting longer help salt melt ice at −28 °C?')]
            ], q('Với muối ăn, lạnh hơn khoảng −21 °C thì nước mặn cũng đông, nên băng không tan được. Cát không làm băng tan mà làm mặt đường nhám hơn. Rải thêm muối lúc này chỉ hại cây và làm gỉ xe.', 'With table salt, below about −21 °C even the salty water freezes, so the ice cannot melt. Sand does not melt ice, it makes the surface rougher. More salt now would only harm plants and rust cars.')),
          mc('p8is-a2', 'real-world',
            q('Bạn con làm theo trò trên mạng, nắm đá trộn muối trong tay. Bỏ ra thì da trắng bệch và tê. Trong lúc chờ người lớn tới, con giúp bạn thế nào?', 'A friend copied an online dare and held ice and salt in one hand. After letting go, the skin is very pale and numb. While waiting for an adult, how do you help?'), [
              [q('Xoa thật mạnh chỗ da đang tê', 'Rub the numb skin hard'), q('Da đang bị thương vì lạnh. Xoa mạnh thì chỗ ấy lành hơn hay hỏng thêm?', 'The skin is hurt by cold. Does hard rubbing heal it or harm it more?')],
              [q('Chườm đá sạch cho bớt rát', 'Hold clean ice on it to ease the sting'), q('Đá sạch vẫn lấy thêm nhiệt của chỗ da ấy.', 'Clean ice still takes more heat from that skin.')],
              [q('Hơ tay gần lửa cho mau ấm', 'Hold the hand near a fire to warm it fast'), q('Da đang tê. Bạn có biết lúc nào thì quá nóng không?', 'The skin is numb. Would your friend feel when it gets too hot?')],
              [q('Rửa rồi ngâm trong nước ấm vừa', 'Rinse it, then soak it in warm water'), q('Nước chỉ ấm vừa, không nóng, thì da ấm lại dần.', 'Water that is only warm, not hot, warms the skin gently.'), true]
            ], q('Cơ quan y tế Anh NHS khuyên ngâm nước ấm, không nóng, không xoa và không hơ lửa. Da cứng, vẫn tê hoặc phồng rộp thì phải đi bệnh viện ngay. Con nhớ kể thật với người lớn là do đá và muối.', 'The UK health service NHS advises warm, not hot, water, no rubbing and no fire. If the skin is hard, stays numb or blisters, go to hospital at once. Tell the adult honestly that it was ice and salt.')),
          {
            id: 'p8is-a3', type: 'open', kind: 'explain',
            prompt: q('Bin tập làm kem túi. Bin để đá nguyên cục to, rắc một nhúm muối, buộc hờ túi sữa, định lắc bằng tay không. Xong, Bin sẽ đổ nước đá muối vào chậu cây. Con góp ý với Bin thế nào?', 'Bin is making ice cream in a bag, with one big block of ice, a pinch of salt, a loosely tied milk bag and bare hands. Afterwards the salty water will go into a plant pot. What do you tell Bin?'),
            figure: { svg: figParty, alt: q('Trên bàn có một cục đá to với hai hạt muối, một túi sữa hở miệng và một chậu cây xanh.', 'On a table: a big block of ice with two grains of salt, an open bag of milk and a green pot plant.') },
            points: [
              q('Sửa đá và muối, kèm lí do về nhiệt.', 'Fix the ice and the salt, with a reason about heat.'),
              q('Giữ an toàn cho tay, có nói vì sao.', 'Keep hands safe and say why.'),
              q('Sửa cách buộc túi sữa và chỗ đổ nước mặn.', 'Fix how the milk bag is closed and where the salty water goes.')
            ],
            model: q('Bin ơi, nhờ người lớn đập nhỏ đá rồi trộn cả bát muối. Đá nhỏ chạm nhiều muối thì tan nhanh, lấy nhiều nhiệt của sữa. Túi sữa buộc kín hai lớp. Em đeo găng, quấn khăn rồi hãy lắc, vì đá muối lạnh dưới 0 độ, chạm da có thể bỏng lạnh. Xong thì đổ nước mặn xuống cống, đừng tưới cây.', 'Bin, ask an adult to crush the ice, then mix in a whole bowl of salt. Small pieces touch more salt, melt fast and take more heat from the milk. Seal the milk in two bags. Wear gloves and use a towel: the mix is below 0 degrees and can cause frostbite. Pour the salty water down the drain, not on plants.'),
            explain: q('Con vừa dùng cả bài: đá phải tan mới lấy nhiệt, muối phải chạm đá và đủ nhiều, tay phải có lớp ngăn. Lần đầu làm thì nên có người lớn ở cạnh.', 'You have used the whole lesson: ice must melt to take in heat, salt must touch the ice and there must be enough, and hands need a layer between. The first time, have an adult with you.')
          }
        ],
        mission: q('Cùng người lớn chuẩn bị hai túi đá đập nhỏ như nhau, một túi trộn nửa bát muối. Buộc kín hai túi sữa nhỏ, vùi mỗi túi vào một bên. Đeo găng, quấn khăn rồi lắc 5 phút. Con đoán trước rồi mở ra so. Nước mặn đổ xuống cống.', 'With an adult, prepare two equal bags of crushed ice and mix half a bowl of salt into one. Seal two small bags of milk and bury one in each. Wear gloves, wrap a towel round and shake for 5 minutes. Guess first, then open and compare. Pour the salty water down the drain.')
      },
      review: {
        cards: [
          { id: 'p8is-r1', front: q('Vì sao đá thường không làm đông được sữa pha đường?', 'Why can plain ice not freeze sweet milk?'), back: q('Đá thường đang tan cứ ở 0 °C. Sữa pha đường phải lạnh hơn 0 °C một chút mới bắt đầu đông.', 'Plain melting ice stays at 0 °C. Sweet milk must be a little colder than 0 °C before it starts to freeze.') },
          { id: 'p8is-r2', front: q('Muối có tự làm ra cái lạnh không?', 'Does salt make cold by itself?'), back: q('Không. Muối giúp đá tan được ở dưới 0 °C. Đá tan lấy nhiệt của mọi thứ quanh nó nên cả chậu lạnh xuống.', 'No. Salt lets ice melt below 0 °C. The melting ice takes heat from everything around it, so the whole tub gets colder.') },
          { id: 'p8is-r3', front: q('Đá trộn muối ăn lạnh nhất tới khoảng bao nhiêu độ?', 'About how cold can ice with table salt get at most?'), back: q('Khoảng −21 °C. Lạnh hơn nữa thì nước mặn cũng đông, đá không tan tiếp được.', 'About −21 °C. Below that even the salty water freezes and the ice stops melting.') },
          { id: 'p8is-r4', front: q('Muốn làm lạnh nhanh bằng đá muối thì cần những gì?', 'What do you need to chill fast with ice and salt?'), back: q('Đá đập nhỏ, đủ muối, trộn đều. Lớp ngăn bên trong mỏng, lớp bọc bên ngoài dày.', 'Crushed ice, enough salt, mixed well. A thin layer inside and a thick wrap outside.') },
          { id: 'p8is-r5', front: q('Vì sao không được để đá trộn muối chạm da?', 'Why must ice and salt never touch your skin?'), back: q('Hỗn hợp lạnh dưới 0 °C, có thể gây bỏng lạnh. Da tê nên khó biết mình đang bị thương. Luôn đeo găng hoặc quấn khăn.', 'The mix is below 0 °C and can cause frostbite. Skin goes numb, so you may not notice the harm. Always wear gloves or use a towel.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
