/* Lesson: p8-frost — Đêm quang mây, lặng gió: vì sao lá lạnh hơn không khí, sương muối từ đâu ra, che rau thế nào (KHTN 8, Chương VI Bài 28, bài mở rộng). */
/* Nguồn đã mở và đọc ngày 2026-12-26 (qua công cụ đọc trang, trừ khi ghi khác):
 * - Đêm quang, lặng gió, mặt đất và lá phát nhiệt đi nhiều hơn nhận về nên lạnh đi, càng sát đất càng lạnh; sương muối là hơi nước đọng thẳng thành băng; không khí quá khô thì cây vẫn
 *   hỏng mà không có băng trắng ("black frost"): FAO, Frost Protection (Snyder, 2005), chương 1, https://www.fao.org/4/y7223e/y7223e07.htm .
 * - Đêm quang mất ròng khoảng 73 tới 95 W/m², đêm mây thấp khoảng 10 W/m²; khí lạnh chảy xuống dốc, vật chắn làm khí lạnh ứ lại: cùng sách, chương 3, https://www.fao.org/4/y7223e/y7223e09.htm .
 * - Nụ, hoa, quả non thường lạnh hơn không khí; băng ngoài tế bào rút nước khỏi tế bào; hàng thông che cho vườn quýt; luống có tấm che nhận nhiều tia nhiệt hơn từ trên xuống:
 *   cùng sách, chương 4, https://www.fao.org/4/y7223e/y7223e08.htm .
 * - Rải rơm trên mặt đất làm nhiệt từ đất lên ít đi, đêm lạnh thêm; khí lạnh dồn trên tường, hàng rào đặc; máy đo đặt cao 1,25 tới 2 m; nhiệt kế không che, cao 0,1 m, chỉ gần với nhiệt độ
 *   cành lá: cùng sách, chương 6, https://www.fao.org/4/y7223e/y7223e0c.htm . Khói không chống được sương giá; phun nước giữa đêm mà ngừng sớm thì hại thêm: chương 7, .../y7223e0d.htm .
 * - Mây giữ bớt nhiệt; gió trộn không khí ấm hơn từ trên xuống; khí lạnh nặng hơn, dồn vào thung lũng: Met Office (2026), https://www.metoffice.gov.uk/blog/2026/why-frost-can-still-occur-in-late-spring .
 * - Sát đất có thể lạnh hơn chỗ cao 4–5 feet tới 10 °F (khoảng 5,6 °C); khí lạnh đọng trong thung lũng: US National Weather Service, https://www.weather.gov/arx/why_frost .
 *   Trạm đo ở độ cao 2 m: https://www.weather.gov/lmk/Whyfrostformsattempsabovefreezing .
 * - Tấm che phải trùm tới đất để giữ nhiệt của đất, phủ trước khi Mặt Trời lặn, vải và chăn thì bỏ ra ban ngày, nilon chạm cây thì truyền lạnh vào cây:
 *   University of Florida IFAS (2022-12-21), https://blogs.ifas.ufl.edu/hillsboroughco/2022/12/21/time-to-cover-up/ .
 *   Mép dưới để hở về phía đất, không buộc túm; chậu nhỏ đem vào trong; đèn LED hầu như không toả nhiệt: UC Agriculture and Natural Resources (đọc cả PDF),
 *   https://ccfruitandnuts.ucanr.edu/sites/default/files/2022-02/364164.pdf . Bỏ chăn ra ban ngày để đất nhận lại nhiệt: Colorado State University Extension,
 *   https://extension.colostate.edu/resource/frost-protection-and-extending-the-growing-season/ .
 * - Việt Nam: che rau ăn lá bằng nilon; tưới nước buổi sáng rửa sương muối cho vườn ươm; mạ không che được thì tưới lên lá cho tan sương: Trung tâm Khuyến nông Quốc gia, công văn 39/KN-KNg
 *   (22/01/2024, đọc cả PDF), https://khuyennongvn.gov.vn/data/documents/0/2024/01/22/hangweb/cv-phong-chong-ret-dam-ret-hai.pdf .
 *   Sương muối ở vùng cao: đêm ít mây, lặng gió, từ nửa đêm về sáng, cuối tháng 11 tới nửa đầu tháng 2: Báo Lào Cai,
 *   https://baolaocai.vn/bang-gia-va-suong-muoi-mot-hien-tuong-cuc-doan-nguy-hiem-post376592.html .
 * - Nửa xe dưới mái không bám băng, nửa ngoài trời thì có, vì mái ấm hơn bầu trời: Energy Vanguard, https://energyvanguard.com/blog/why-doesnt-frost-form-carport .
 * - Băng trong ngăn đá: do mở cửa nhiều, đồ ăn còn ấm hoặc không đậy: Whirlpool,
 *   https://producthelp.whirlpool.com/Refrigeration/Freezers/Product_Info/Product_Assistance/How_to_Avoid_Frost_Build_Up .
 * - Không đốt than sưởi trong nhà, kể cả khi hé cửa: Trung tâm Chống độc BV Bạch Mai, Báo Nhân Dân 24/12/2026, https://nhandan.vn/ngo-doc-khi-co-vi-dot-than-suoi-am-trong-phong-kin-post1012743.html .
 * Nhiệt độ, lượng nhiệt, tên người và chuyện trong bài là giả sử. Hình vẽ để hiểu, không theo tỉ lệ. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-frost/night-lab'].model.draw;
  var path = D.path, shape = D.shape, box = D.box, dot = D.dot, at = D.at, stars = D.stars, cloud = D.cloud, flake = D.flake, drop = D.drop, cab = D.cab, tree = D.tree, thermo = D.thermo, night = D.night, car = D.car;
  var INK = '#0f172a', RED = '#b91c1c', HEAT = '#f97316', BLUE = '#1d4ed8', COLD = '#38bdf8', LINE = '#334155', SOIL = '#a16207', WHITE = '#ffffff', CLOTH = '#fde68a';
  function nb(s) { return s.replace(/(\d) (°C|m²|m|J|giờ|độ)(?![a-zà-ỹ])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 23, weight: 800, fill: fill || INK }); }
  function heat(x1, y1, x2, y2, w) { return S.arrow(x1, y1, x2, y2, HEAT, w || 5); }
  function sun(x, y, r) { var s = '', i, a; for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += path('M' + Math.round(x + (r + 5) * Math.cos(a)) + ',' + Math.round(y + (r + 5) * Math.sin(a)) + ' L' + Math.round(x + (r + 13) * Math.cos(a)) + ',' + Math.round(y + (r + 13) * Math.sin(a)), '#d97706', 4); } return s + dot(x, y, r, '#fbbf24', '#b45309'); }
  function rows(y, k, o) { return [110, 170, 230, 290].map(function (x) { return cab(x, y, k, o); }).join(''); }
  function dawn(h) { return '<rect x="10" y="10" width="380" height="' + (h - 32) + '" rx="8" fill="#e0e7ff"/><rect x="10" y="' + (h - 24) + '" width="380" height="24" fill="' + SOIL + '"/>'; }
  /** A cover over a bed, cut open: an arch from x1 to x2 standing on y. */
  function arch(x1, x2, y, top, c) { var m = (x1 + x2) / 2; return '<path d="M' + x1 + ',' + y + ' Q' + x1 + ',' + top + ' ' + m + ',' + top + ' Q' + x2 + ',' + top + ' ' + x2 + ',' + y + '" fill="#475569" stroke="' + (c || CLOTH) + '" stroke-width="8"/>'; }

  var figHook = card(dawn(196) + path('M60,170 V60', '#64748b', 6) + thermo(60, 74, 56, 0.45) + lab(142, 48, 'cao 2 m', '2 m up') + same(142, 104, '3 °C', RED) + [150, 220, 290, 350].map(function (x) { return cab(x, 174, 0.95, { frost: true }); }).join(''), 210);

  /* learning part 1: the leaf loses heat */
  function sky(o) { return night(10, 10, 380, 186) + (o.cloud ? cloud(62, 70, 1.1) + cloud(196, 66, 1.2) : stars(10, 30, 380)); }
  var figOut = card(sky({}) + cab(200, 176, 1.35) + heat(140, 122, 108, 72, 7) + heat(200, 104, 200, 52, 7) + heat(260, 122, 292, 72, 7), 208);
  var figCloud = card(sky({ cloud: true }) + cab(200, 176, 1.05) + heat(150, 132, 126, 88, 7) + heat(94, 90, 118, 134, 6) + heat(250, 132, 274, 88, 7) + heat(306, 90, 282, 134, 6), 208);
  var figClear = card(sky({}) + cab(200, 176, 1.05) + heat(150, 132, 122, 74, 8) + heat(92, 84, 116, 130, 2) + heat(250, 132, 278, 74, 8) + heat(308, 84, 284, 130, 2), 208);
  var figWind = card(sky({}) + D.wind(40, 58, 120) + D.wind(214, 50, 120) + cab(130, 176, 0.95) + cab(270, 176, 0.95) + S.arrow(60, 100, 84, 146, HEAT, 6) + S.arrow(184, 96, 200, 146, HEAT, 6) + S.arrow(338, 100, 322, 146, HEAT, 6), 208);
  var figLayer = card(night(10, 10, 380, 186) + stars(10, 18, 380) + path('M90,172 V66', '#94a3b8', 6) + thermo(90, 82, 58, 0.45) + same(146, 84, '3 °C', WHITE) + cab(262, 176, 1.1) + thermo(320, 160, 58, 0.18) + same(262, 108, '−2 °C', '#7dd3fc'), 208);

  /* learning part 2: ice out of the air */
  function leaf(x) { return at(x, 0, 1, shape('M0,128 Q40,84 104,88 Q160,92 190,120 Q146,150 90,148 Q36,146 0,128 Z', '#65a30d', '#3f6212', 3) + path('M0,128 Q90,110 190,120', '#3f6212', 3)); }
  function dots(list) { return list.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.5"/>'; }).join(''); }
  var figVapour = card(leaf(104) + dots([[40, 40], [76, 84], [120, 34], [150, 66], [196, 28], [236, 62], [268, 34], [318, 72], [354, 40], [62, 126], [338, 116], [204, 70]]) + lab(200, 186, 'hơi nước, mắt không thấy', 'vapour, invisible'), 224);
  var figDew = card(leaf(40) + [[84, 96], [118, 86], [152, 84], [186, 92]].map(function (p) { return drop(p[0], p[1]); }).join('') + thermo(300, 146, 104, 0.5) + same(300, 192, '2 °C') + lab(135, 192, 'giọt sương', 'dew drops'), 226);
  var figFrost = card(leaf(40) + [[78, 98], [102, 86], [126, 80], [150, 80], [174, 84], [198, 94]].map(function (p) { return flake(p[0], p[1], 10); }).join('') + thermo(300, 146, 104, 0.18) + same(300, 192, '−2 °C') + lab(135, 192, 'tinh thể băng', 'ice crystals'), 226);
  var figCells = card([[20, 24], [20, 100], [160, 24], [160, 100]].map(function (p) { return box(p[0], p[1], 84, 58, '#d9f99d', 14, 4) + box(p[0] + 14, p[1] + 13, 56, 32, '#7dd3fc', 10, 2); }).join('') + flake(132, 91, 17, '#0369a1') + S.arrow(92, 72, 112, 82, BLUE, 4) + S.arrow(92, 110, 112, 100, BLUE, 4) + S.arrow(172, 72, 152, 82, BLUE, 4) + S.arrow(172, 110, 152, 100, BLUE, 4) + cab(322, 150, 1.2, { wilt: true }) + lab(132, 192, 'nước rời tế bào', 'water leaves cells'), 226);

  /* learning part 3: cold air and covers */
  var figValley = card('<rect x="10" y="10" width="380" height="186" rx="6" fill="#1e293b"/>' + shape('M10,196 V60 Q120,176 200,176 Q280,176 390,60 V196 Z', SOIL, SOIL, 1) + stars(60, 26, 280) + S.arrow(52, 74, 98, 122, COLD, 6) + S.arrow(348, 74, 302, 122, COLD, 6) + cab(172, 174, 0.7, { frost: true }) + cab(228, 174, 0.7, { frost: true }), 208);
  var figCover = card(night(10, 10, 380, 186) + stars(10, 24, 380) + arch(60, 340, 174, 66) + rows(174, 0.75) + [140, 200, 260].map(function (x) { return heat(x, 164, x, 128, 5); }).join('') + [170, 230].map(function (x) { return heat(x, 88, x, 124, 5); }).join(''), 208);
  var figDusk = card('<rect x="10" y="10" width="380" height="164" rx="6" fill="#fed7aa"/>' + sun(338, 70, 18) + '<rect x="10" y="174" width="380" height="22" fill="' + SOIL + '"/>' + arch(70, 230, 174, 90, '#f59e0b').replace('#475569', '#fef3c7') + [120, 180].map(function (x) { return cab(x, 174, 0.75); }).join('') + path('M234,176 q14,-12 26,-2 q12,-12 24,0', '#f59e0b', 7), 208);
  var figOpen = card('<rect x="10" y="10" width="380" height="164" rx="6" fill="#dbeafe"/>' + sun(62, 56, 20) + '<rect x="10" y="174" width="380" height="22" fill="' + SOIL + '"/>' + [150, 210].map(function (x) { return cab(x, 174, 0.85); }).join('') + path('M96,84 L118,146 M112,72 L172,122', '#d97706', 5) + box(290, 150, 70, 22, CLOTH, 5) + path('M296,161 H354', '#b45309', 2), 208);
  /* summary map */
  var figSummary = card(night(10, 10, 184, 142) + stars(10, 28, 184) + cab(102, 130, 0.8, { frost: true }) + heat(66, 92, 46, 56, 6) + heat(138, 92, 158, 56, 6) + night(206, 10, 184, 142) + cloud(236, 62, 1.1) + cab(298, 130, 0.8) + heat(262, 100, 250, 72, 5) + heat(334, 72, 346, 100, 5) + lab(102, 182, 'trời quang', 'clear sky') + lab(298, 182, 'có mây', 'cloudy') + at(0, 20, 1,
    '<rect x="10" y="204" width="184" height="142" rx="6" fill="#1e293b"/>' + shape('M10,346 V244 Q50,330 102,330 Q154,330 194,244 V346 Z', SOIL, SOIL, 1) + S.arrow(34, 252, 56, 288, COLD, 5) + S.arrow(170, 252, 148, 288, COLD, 5) + cab(102, 328, 0.62, { frost: true }) + night(206, 204, 184, 142) + arch(236, 360, 324, 236) + cab(274, 324, 0.68) + cab(324, 324, 0.68) + lab(102, 376, 'chỗ trũng', 'low ground') + lab(298, 376, 'che lá', 'cover')), 432);

  /* questions */
  var figCar = card(dawn(196) + car(74, 174, 1.5, { frost: true }), 210);
  var figGraph = (function () {
    var X = function (t) { return 78 + (t - 18) * 23; }, Y = function (T) { return 40 + (10 - T) * 10; };   // t: hours, 26 = 2 a.m.; T: °C
    return card(path('M78,24 V204 H370', LINE, 3) + path('M78,' + Y(0) + ' H354', '#94a3b8', 2, ' stroke-dasharray="4 7"') + '<path class="night" d="M' + X(18) + ',' + Y(10) + ' Q' + X(21) + ',' + Y(1) + ' ' + X(26) + ',' + Y(-1) + '" fill="none" stroke="#1d4ed8" stroke-width="5"/>' +
      [[-5, '1'], [2, '2'], [10, '3']].map(function (e) { return '<path class="way" d="M' + X(26) + ',' + Y(-1) + ' L' + X(29.5) + ',' + Y(e[0]) + '" fill="none" stroke="#b45309" stroke-width="4" stroke-dasharray="9 7"/>' + same(X(29.5) + 20, Y(e[0]) + 8, e[1]); }).join('') + dot(X(26), Y(-1), 6, BLUE) +
      same(40, Y(0) + 8, '0 °C') + lab(X(18) + 12, 232, '18 giờ', '18:00') + lab(X(26), 232, '2 giờ', '2:00'), 268);
  })();
  var figWall = (function () {
    var y = function (x) { return Math.round(64 + (x - 10) * 0.32); }, bed = function (x, n) { return cab(x, y(x) + 1, 0.7) + same(x, y(x) - 44, n, WHITE); };
    return card('<rect x="10" y="10" width="380" height="196" rx="6" fill="#1e293b"/>' + shape('M10,' + y(10) + ' L390,' + y(390) + ' V206 H10 Z', SOIL, SOIL, 1) + stars(150, 24, 220) + bed(76, '1') + bed(196, '2') + box(232, y(238) - 44, 14, 52, '#cbd5e1', 2) + bed(292, '3'), 218);
  })();
  function chilli(x) { return box(x - 4, 108, 8, 66, '#92400e', 2) + dot(x, 92, 25, '#15803d', '#14532d', 2.5) + [[-10, 86], [9, 82], [2, 102]].map(function (p) { return path('M' + (x + p[0]) + ',' + p[1] + ' q3,6 0,11', '#ef4444', 5); }).join(''); }
  function tent(x) { return arch(x - 60, x + 60, 174, 44) + chilli(x); }
  function tied(x) { return shape('M' + (x - 7) + ',136 Q' + (x - 46) + ',122 ' + (x - 42) + ',86 Q' + (x - 36) + ',52 ' + x + ',52 Q' + (x + 36) + ',52 ' + (x + 42) + ',86 Q' + (x + 46) + ',122 ' + (x + 7) + ',136 Z', '#475569', CLOTH, 7) + chilli(x) + path('M' + (x - 10) + ',137 H' + (x + 10), '#f87171', 6); }
  var figWrap = card(night(10, 10, 380, 186) + stars(10, 24, 380) + tent(106) + tied(296) + lab(106, 226, 'cây 1', 'plant 1') + lab(296, 226, 'cây 2', 'plant 2'), 262);
  var figTable = (function () {
    var r = [['quang, lặng gió', 'clear, calm', '9 °C', '4 °C'], ['nhiều mây', 'cloudy', '7 °C', '6 °C'], ['quang, lặng gió', 'clear, calm', '6 °C', '1 °C']], s = box(10, 10, 380, 238, WHITE, 8);
    s += lab(22, 42, 'đêm', 'night', LINE, 'start') + lab(264, 42, 'ở 2 m', 'at 2 m', LINE) + lab(338, 42, 'lá', 'leaf', LINE) + path('M12,76 H388', LINE, 2.5);
    r.forEach(function (x, i) { var y = 100 + i * 55; s += lab(20, y, x[0], x[1], INK, 'start') + same(264, y, x[2]) + same(338, y, x[3], RED); if (i) s += path('M12,' + (y - 23) + ' H388', '#cbd5e1', 1.5); });
    return card(s, 258);
  })();
  var figFreezer = card(box(90, 14, 220, 180, '#e2e8f0', 10, 4) + box(108, 32, 184, 144, '#f8fafc', 6) + (function () { var s = '', i; for (i = 0; i < 9; i++) s += dot(114 + i * 21.5, 38 + (i % 2) * 3, 9, WHITE, '#93c5fd', 2); for (i = 0; i < 5; i++) s += dot(114 + (i % 2) * 3, 62 + i * 20, 8, WHITE, '#93c5fd', 2) + dot(286 - (i % 2) * 3, 62 + i * 20, 8, WHITE, '#93c5fd', 2); return s; })() + shape('M160,132 H240 Q236,170 224,172 H176 Q164,170 160,132 Z', '#fca5a5') + path('M168,130 Q200,112 232,130', '#7dd3fc', 9), 208);
  var figYard = card('<rect x="10" y="10" width="380" height="186" rx="6" fill="#fed7aa"/>' + sun(200, 46, 14) + shape('M10,196 V112 H150 Q220,112 250,176 H390 V196 Z', SOIL, SOIL, 1) + box(24, 62, 72, 50, '#fef9c3', 2) + shape('M16,64 L60,30 L104,64 Z', '#b45309') + box(50, 80, 20, 32, '#92400e', 2) + [122, 146].map(function (x) { return box(x - 8, 98, 16, 14, '#c2410c', 2) + dot(x, 88, 9, '#16a34a', '#14532d'); }).join('') + [276, 320, 364].map(function (x) { return cab(x, 176, 0.62); }).join(''), 208);

  var altOut = q('Cây cải dưới trời sao. Ba mũi tên nhiệt đi từ lá lên trời.', 'A cabbage under a starry sky. Three heat arrows go from the leaves up to the sky.');
  var altClear = q('Trời quang. Mũi tên nhiệt từ lá đi lên rất to, mũi tên từ trời xuống rất mảnh.', 'Clear sky. The heat arrows going up from the leaves are thick, those coming down are thin.');
  var altLayer = q('Nhiệt kế trên cột cao chỉ 3 °C, nhiệt kế sát lá cải chỉ −2 °C.', 'The thermometer on a tall post reads 3 °C, the one at the cabbage leaf reads −2 °C.');
  var altFrost = q('Tinh thể băng mọc trên mặt lá. Nhiệt kế chỉ −2 °C.', 'Ice crystals grow on a leaf. The thermometer reads −2 °C.');
  var altValley = q('Khí lạnh chảy theo hai sườn đồi xuống đáy thung lũng, nơi có hai cây cải bám băng.', 'Cold air flows down both slopes to the valley floor, where two cabbages are white with ice.');
  var altCover = q('Vòm che trên luống rau. Nhiệt từ đất đi lên và nhiệt từ tấm che đi xuống.', 'An arched cover over a bed. Heat goes up from the soil and comes down from the cover.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p8-frost',
    version: 1,
    minutes: 30,
    summary: q('Vì sao có đêm rau ngoài vườn phủ trắng, có đêm lại không? Đặt nhiệt kế ở đâu, che rau thế nào thì có ích?', 'Why do garden vegetables turn white on some nights and not on others? Where should a thermometer go, and what kind of cover helps?'),
    terms: [q('bức xạ nhiệt', 'thermal radiation'), q('tia nhiệt', 'heat rays'), q('hơi nước', 'water vapour'), q('sương muối', 'hoar frost'), q('khối lượng riêng', 'density')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vì Sao Thế Nhỉ', verified: '2026-12-26', title: q('Vì sao vùng núi phía Bắc có sương muối?', 'Why do the northern mountains get hoar frost? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=HOg6k_lO4Ko' },
      { kind: 'video', lang: 'vi', source: 'VTV24', verified: '2026-12-26', title: q('Phân biệt băng giá và sương muối trên đỉnh Fansipan', 'Telling ice from hoar frost on Fansipan (Vietnamese)'), url: 'https://www.youtube.com/watch?v=YUuowmr9XCo' },
      { kind: 'video', lang: 'en', source: 'Met Office - UK Weather', verified: '2026-12-26', title: q('Sương giá là gì? (tiếng Anh)', 'What is frost?'), url: 'https://www.youtube.com/watch?v=qCaamom_2NY' }
    ],
    steps: {
      hook: {
        scenario: q('Một đêm tháng Giêng ở Mộc Châu, trời đầy sao, không có gió. Nhiệt kế trên cột cao 2 m chưa lúc nào xuống dưới 3 °C (số giả sử). Vậy mà sáng ra, cả luống cải phủ một lớp trắng.', 'One January night in Moc Chau the sky was full of stars and there was no wind. A thermometer on a post 2 m high never fell below 3 °C (made-up number). Yet in the morning the whole cabbage bed was white.'),
        prompt: q('Lớp trắng trên lá là gì?', 'What is the white layer on the leaves?'),
        figure: { svg: figHook, alt: q('Buổi sáng, nhiệt kế trên cột cao 2 m chỉ 3 °C. Bên cạnh là luống cải có viền lá phủ trắng.', 'Morning: a thermometer on a 2 m post reads 3 °C. Beside it the cabbage leaves have white edges.') },
        options: [
          { text: q('Mưa nhỏ rơi xuống lá rồi đông lại', 'Fine rain that fell on the leaves and froze') },
          { text: q('Băng sinh ra ngay trên mặt lá', 'Ice that formed right on the leaves') },
          { text: q('Muối còn lại sau khi sương khô đi', 'Salt left behind when dew dried') }
        ],
        answer: 1,
        reveal: q('Đó là băng, bà con gọi là sương muối. Hơi nước trong không khí gặp mặt lá rất lạnh thì biến thẳng thành băng. Nhưng nhiệt kế trên cột chưa xuống tới 0 °C. Vậy mặt lá đã lạnh tới đâu, và nhiệt của lá đi đâu mất?', 'It is ice, called hoar frost. Water vapour in the air met a very cold leaf and turned straight into ice. But the thermometer on the post never reached 0 °C. So how cold did the leaf get, and where did its heat go?')
      },
      explore: {
        intro: q('Các số dưới đây là giả sử. Con đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'The numbers below are made up. Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p8-frost/night-lab',
        tasks: [
          { id: 'p8fr-t1', auto: true, text: q('Mở Lá ở luống nào lạnh hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which leaves are colder? Get 4 cases right on the first guess.') },
          { id: 'p8fr-t2', auto: true, text: q('Mở Sáng ra thấy gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is there in the morning? Get 4 cases right on the first guess.') },
          { id: 'p8fr-t3', auto: false, text: q('Đi một vòng sân, ban công hoặc lối đi. Tìm một chỗ ngửa thẳng lên trời và một chỗ có mái hay cây che. Tìm được thì đánh dấu.', 'Walk around your yard, balcony or path. Find one spot that faces the open sky and one under a roof or a tree. Tick when you have found both.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nhiệt của lá đi đâu?', 'Where does the leaf’s heat go?'),
            items: [
              { svg: figOut, alt: altOut, text: q('Lá và mặt đất luôn phát tia nhiệt. Ban ngày có nắng bù lại. Ban đêm thì lá mất dần nhiệt lên trời.', 'Leaves and soil always give off heat rays. By day the sun makes up for it. At night they lose heat to the sky.') },
              { svg: figCloud, alt: q('Trời nhiều mây. Mũi tên nhiệt từ lá đi lên và từ mây đi xuống to gần bằng nhau.', 'Cloudy sky. The heat arrows going up from the leaves and down from the cloud are almost equally thick.'), text: q('Mây cũng phát tia nhiệt xuống mặt đất. Đêm nhiều mây, lá mất nhiệt nhưng nhận về gần đủ.', 'Clouds send heat rays down too. On a cloudy night the leaf gets back nearly all it loses.') },
              { svg: figClear, alt: altClear, text: q('Trời quang gửi lại ít hơn hẳn. Lá mất nhiều, nhận ít, nên lạnh rất nhanh.', 'A clear sky sends back much less. The leaf loses a lot, gets little, and cools quickly.') },
              { svg: figWind, alt: q('Gió thổi trên luống rau, ba mũi tên đưa không khí ấm hơn xuống sát lá.', 'Wind blows over the bed and three arrows bring warmer air down to the leaves.'), text: q('Gió trộn không khí ấm hơn ở trên cao xuống sát lá. Lặng gió thì lớp khí lạnh cứ nằm yên quanh lá.', 'Wind mixes warmer air from above down to the leaves. With no wind, the cold air stays around them.') },
              { svg: figLayer, alt: altLayer, text: q('Đêm quang, lặng gió, lá có thể lạnh dưới 0 °C dù nhiệt kế ở cao 2 m vẫn chỉ trên 0 °C.', 'On a clear, calm night a leaf can drop below 0 °C while a thermometer 2 m up reads above 0 °C.') }
            ]
          },
          { type: 'check', question: mc('p8fr-c1', 'explain',
            q('Sáng sau đêm quang mây, lặng gió, nóc xe và kính trước phủ băng trắng. Kính cửa bên vẫn trong. Vì sao?', 'After a clear, calm night the roof and windscreen of a car are white with ice. The side windows are still clear. Why?'), [
              [q('Kính cửa bên mỏng nên băng không bám được', 'The side glass is too thin for ice to hold'), q('Lá rau mỏng hơn kính nhiều mà vẫn bám băng. Con tìm điều khác giữa hai chỗ.', 'A leaf is far thinner than glass and still collects ice. Look for another difference.')],
              [q('Hơi ấm trong xe chỉ sưởi được kính cửa bên', 'Warm air in the car heats only the side glass'), q('Không khí trong xe chạm vào cả kính trước lẫn kính bên. Con nghĩ về phía ngoài xe.', 'The air in the car touches the windscreen as well. Think about the outside.')],
              [q('Nóc và kính trước ngửa lên trời nhiều hơn', 'The roof and windscreen face the sky more'), q('Mặt nào nhìn lên trời quang nhiều hơn thì nhận lại ít nhiệt hơn.', 'The more a surface faces a clear sky, the less heat it gets back.'), true],
              [q('Băng rơi từ trên cao nên chỉ đọng ở mặt trên', 'The ice fell from above and stayed on top'), q('Trời đêm ấy quang mây. Con nhớ lại xem lớp trắng sinh ra ở đâu.', 'The sky was clear that night. Remember where the white layer forms.')]
            ], q('Kính cửa bên đứng thẳng, nhìn sang nhà, cây và mặt đường. Những thứ ấy ấm hơn bầu trời nên gửi lại nhiều tia nhiệt hơn. Xe đỗ giữa bãi trống thì kính bên cũng có thể bám băng.', 'The side windows stand upright and face houses, trees and the road. These are warmer than the sky, so they send back more heat rays. In a wide open car park the side windows may ice up as well.'),
            { svg: figCar, alt: q('Ô tô nhìn từ bên cạnh. Nóc và kính trước có lớp trắng, kính cửa bên trong suốt.', 'A car seen from the side. The roof and windscreen are white, the side windows are clear.') }) },
          {
            type: 'chain',
            title: q('Lớp trắng từ đâu ra?', 'Where does the white layer come from?'),
            items: [
              { svg: figVapour, alt: q('Quanh chiếc lá có nhiều chấm nhỏ, vẽ thay cho hơi nước.', 'Many small dots around a leaf stand for water vapour.'), text: q('Trong không khí luôn có hơi nước. Mắt con không thấy được.', 'There is always water vapour in the air. You cannot see it.') },
              { svg: figDew, alt: q('Giọt nước đọng trên mặt lá. Nhiệt kế chỉ 2 °C.', 'Water drops sit on a leaf. The thermometer reads 2 °C.'), text: q('Lá lạnh đi nhưng còn trên 0 °C, hơi nước có thể đọng thành giọt. Đó là sương thường thấy.', 'If the leaf cools but stays above 0 °C, vapour may settle as drops. That is ordinary dew.') },
              { svg: figFrost, alt: altFrost, text: q('Mặt lá lạnh dưới 0 °C, hơi nước có thể biến thẳng thành tinh thể băng. Đó là **sương muối**.', 'If the leaf surface is below 0 °C, vapour can turn straight into ice crystals. This is **hoar frost**.') },
              { svg: figCells, alt: q('Tinh thể băng nằm giữa bốn tế bào, nước từ tế bào đi ra phía băng. Bên cạnh là cây cải héo.', 'An ice crystal lies between four cells and water moves out of them towards it. Beside it is a wilted cabbage.'), text: q('Băng còn có thể sinh ra bên trong lá và rút nước khỏi tế bào. Tế bào hỏng thì lá héo.', 'Ice can also form inside the leaf and pull water out of the cells. When cells are harmed the leaf wilts.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Sương muối có vị mặn? Không. Nó là nước đóng băng, chỉ trắng lấm tấm giống hạt muối nên mới có tên như vậy.', 'Is hoar frost salty? No. It is frozen water. Its Vietnamese name means “salt dew” only because it looks like grains of salt.') },
          {
            type: 'chain',
            title: q('Khí lạnh dồn về đâu, tấm che giúp gì?', 'Where does cold air gather, and how does a cover help?'),
            items: [
              { svg: figValley, alt: altValley, text: q('Không khí lạnh nặng hơn nên chảy xuống chỗ thấp. Thung lũng và chỗ trũng thường bị sương muối trước sườn đồi.', 'Cold air is denser, so it flows to low places. Valleys and hollows often get frost before the slopes do.') },
              { svg: figCover, alt: altCover, text: q('Tấm che ấm hơn bầu trời nên gửi lại lá nhiều tia nhiệt hơn. Nó còn giữ nhiệt từ đất đi lên.', 'A cover is warmer than the sky, so it sends more heat rays back to the leaves. It also traps heat rising from the soil.') },
              { svg: figDusk, alt: q('Mặt Trời sắp lặn. Tấm che đang được kéo lên luống rau.', 'The sun is about to set. A cover is being pulled over the bed.'), text: q('Phủ trước khi Mặt Trời lặn, lúc đất còn giữ nhiều nhiệt ban ngày. Che bằng nilon thì kê khung cho khỏi chạm lá.', 'Cover before sunset, while the soil still holds the day’s heat. Put plastic on a frame so it does not touch the leaves.') },
              { svg: figOpen, alt: q('Buổi sáng có nắng, tấm che được gấp lại bên luống rau.', 'A sunny morning. The cover lies folded beside the bed.'), text: q('Sáng ra, băng tan rồi thì mở tấm che. Đất nhận nắng để đêm sau còn có nhiệt.', 'In the morning, once the ice has melted, take the cover off. The soil takes in sunshine and has heat for the next night.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Có nơi tưới nước buổi sáng để rửa sương muối trên lá. Tưới lúc nào, bao nhiêu thì nên hỏi cán bộ khuyến nông.', 'Some growers water the leaves in the morning to rinse frost off. Ask a local farm adviser when and how much.') },
          { type: 'callout', kind: 'warning', text: q('Con không đốt lửa, đốt than để sưởi cây hay sưởi phòng. Than cháy trong nhà sinh ra khí CO rất độc, dù đã hé cửa.', 'Never light a fire or charcoal to warm plants or a room. Charcoal burning indoors gives off deadly CO gas, even with a door ajar.') },
          { type: 'check', question: mc('p8fr-c2', 'real-world',
            q('Trước khi trời tối, hai cây ớt giống nhau được che bằng cùng một loại vải như hình. Đêm quang mây, lặng gió. Gần sáng, lá cây nào có thể ấm hơn?', 'Before dark, two identical chilli plants are covered with the same cloth, as shown. The night is clear and calm. Just before dawn, which leaves may be warmer?'), [
              [q('Lá cây 1, vải trùm xuống tận đất', 'Plant 1, with cloth down to the soil'), q('Bên dưới tấm vải của cây này có một mặt đất còn ấm.', 'Under this cloth there is a patch of soil that is still warm.'), true],
              [q('Lá cây 2, vải buộc túm quanh thân', 'Plant 2, with cloth tied round the stem'), q('Bên trong túm vải ấy có thứ gì đang nhả nhiệt cho lá không?', 'Is there anything inside that bundle giving heat to the leaves?')],
              [q('Hai cây như nhau, vì cùng loại vải', 'The same, as the cloth is the same'), q('Tấm vải không tự nóng lên. Con tìm xem nhiệt dưới mỗi tấm vải lấy từ đâu.', 'Cloth makes no heat of its own. Find out where the heat under each cloth comes from.')]
            ], q('Đất nhận nắng cả ngày nên đêm vẫn nhả nhiệt. Vải trùm tới đất thì giữ được nhiệt ấy quanh lá. Buộc túm quanh thân thì nhiệt của đất bay ra ngoài, lá chỉ được che khỏi bầu trời.', 'Soil warmed by the sun all day still gives off heat at night. Cloth that reaches the ground keeps this heat around the leaves. Tied round the stem, it shuts that heat out and only hides the leaves from the sky.'),
            { svg: figWrap, alt: q('Cây 1 được vải trùm như cái lều xuống tới đất. Cây 2 có vải bọc quanh tán lá và buộc lại ở thân.', 'Plant 1 has cloth over it like a tent reaching the ground. Plant 2 has cloth around its leaves, tied at the stem.') }) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: trời quang lá mất nhiệt nhiều và bám băng, trời mây gửi nhiệt lại, khí lạnh dồn xuống chỗ trũng, tấm che trên luống rau.', 'Four panels: under a clear sky the leaf loses much heat and collects ice, a cloud sends heat back, cold air gathers in a hollow, a cover over the bed.') },
        keyPoints: [
          { svg: figOut, alt: altOut, text: q('Đêm đến, lá và đất phát nhiệt lên trời.', 'At night leaves and soil give off heat to the sky.') },
          { svg: figClear, alt: altClear, text: q('Trời quang, lặng gió thì lá lạnh nhanh nhất.', 'Leaves cool fastest under a clear, calm sky.') },
          { svg: figLayer, alt: altLayer, text: q('Lá có thể lạnh hơn không khí trên cao vài độ.', 'Leaves can be a few degrees colder than the air above.') },
          { svg: figFrost, alt: altFrost, text: q('Hơi nước gặp lá dưới 0 °C thành sương muối.', 'Vapour on a leaf below 0 °C becomes hoar frost.') },
          { svg: figValley, alt: altValley, text: q('Khí lạnh nặng hơn, dồn xuống chỗ trũng.', 'Cold air is denser and gathers in hollows.') },
          { svg: figCover, alt: altCover, text: q('Che trước khi Mặt Trời lặn, sáng mở ra.', 'Cover before sunset, uncover in the morning.') }
        ],
        links: [
          { lesson: 'p8-heat-transfer', note: q('Bài này mở rộng từ bài Sự truyền nhiệt. Bức xạ nhiệt làm lá lạnh đi, đối lưu đưa khí lạnh xuống chỗ thấp.', 'This lesson extends How heat travels. Radiation cools the leaf, and convection carries cold air to low ground.') },
          { lesson: 'p8-thermal-energy', note: q('Lá nhả nhiệt nhiều hơn nhận về thì nội năng giảm, nhiệt độ hạ xuống.', 'A leaf that gives off more heat than it gets loses internal energy, so its temperature falls.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8fr-p1', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mỗi giây, 1 m² luống rau phát ra 310 J tia nhiệt. Trời quang gửi lại 230 J, trời nhiều mây gửi lại 300 J. Đêm quang, luống rau mất nhiệt nhanh gấp mấy lần đêm nhiều mây?', 'Suppose 1 m² of a vegetable bed gives off 310 J of heat rays every second. A clear sky sends back 230 J, a cloudy sky 300 J. How many times faster does the bed lose heat on the clear night?'),
            answer: 8, tolerance: 0, unit: q('lần', 'times'),
            commonErrors: [
              { value: 70, feedback: q('Đó là phần mây gửi lại nhiều hơn trời quang. Con cần xem mỗi đêm luống rau mất đi bao nhiêu.', 'That is how much more the cloud sends back. You need what the bed loses on each night.') },
              { value: 80, feedback: q('Đó là số jun mất đi mỗi giây trong đêm quang. Con so tiếp với đêm nhiều mây.', 'That is the loss per second on the clear night, in joules. Now compare it with the cloudy night.') },
              { value: 10, feedback: q('Đó là số jun mất đi mỗi giây trong đêm nhiều mây. Còn đêm quang thì sao?', 'That is the loss per second on the cloudy night, in joules. What about the clear night?') }
            ],
            wrongFeedback: q('Mỗi đêm, con lấy phần phát ra trừ đi phần nhận lại. Xong mới so hai kết quả.', 'For each night, take what goes out minus what comes back. Then compare the two results.'),
            hint: q('Tính phần mất thật của từng đêm trước.', 'First work out the real loss on each night.'),
            explain: q('Đêm quang mất 310 − 230 = 80 J mỗi giây. Đêm nhiều mây chỉ mất 310 − 300 = 10 J. Vậy nhanh gấp 80 : 10 = 8 lần. Hai đêm lá phát ra như nhau, khác nhau ở phần bầu trời gửi lại.', 'The clear night loses 310 − 230 = 80 J each second. The cloudy night loses only 310 − 300 = 10 J. So it is 80 : 10 = 8 times faster. The bed gives off the same on both nights. What differs is how much the sky sends back.')
          },
          mc('p8fr-p2', 'find-error',
            q('Sau một đêm, cỏ phủ trắng. Lan ghi sổ rồi kết luận: “Đêm qua có mưa phùn, nước rơi xuống cỏ rồi đông lại.” Dòng nào trong sổ cho thấy Lan nhầm?', 'After one night the grass is white. Lan keeps notes and concludes, “It drizzled last night. The water fell on the grass and froze.” Which line in the notes shows that this is wrong?'), [
              [q('Lớp trắng tan ra thành nước trong', 'The white layer melted into clear water'), q('Mưa đông lại rồi tan ra thì cũng thành nước trong. Dòng này chưa phân biệt được.', 'Frozen rain would also melt into clear water. This line cannot tell them apart.')],
              [q('Sáng ra ngọn cỏ rất lạnh, dưới 0 °C', 'In the morning the grass was below 0 °C'), q('Muốn nước mưa đông lại thì cỏ cũng phải lạnh như thế.', 'For rain to freeze there, the grass would have to be just as cold.')],
              [q('Nắng lên một lúc thì cỏ hết trắng', 'The white was gone soon after sunrise'), q('Loại băng nào gặp nắng cũng tan. Con tìm dòng nói về lúc ban đêm.', 'Any ice melts in the sun. Look for a line about the night.')],
              [q('Suốt đêm trời đầy sao, không có mây', 'The sky was full of stars all night, no cloud'), q('Con lấy đúng dòng nói về điều mà mưa bắt buộc phải có.', 'You picked the line about something rain cannot do without.'), true]
            ], q('Mưa rơi từ mây. Suốt đêm không có mây thì không có mưa. Băng trên cỏ sinh ra từ hơi nước ở ngay quanh ngọn cỏ. Ba dòng kia đúng với cả hai cách giải thích nên không giúp chọn được.', 'Rain falls from clouds. No cloud all night means no rain. The ice came from water vapour right around the grass. The other three lines fit both explanations, so they do not help you choose.')),
          mc('p8fr-p3', 'what-if',
            q('Đồ thị ghi nhiệt độ mặt lá trong một đêm quang mây, lặng gió (số giả sử). Nếu lúc 2 giờ sáng mây dày kéo tới che kín trời, đường nào vẽ tiếp hợp lí nhất?', 'The graph shows the temperature of a leaf on a clear, calm night (made-up numbers). If thick cloud covers the sky at 2 a.m., which line continues the graph best?'), [
              [q('Đường 1, lá lạnh đi nhanh hơn trước', 'Line 1, the leaf cools faster than before'), q('Mây tới thì phần nhiệt gửi lại lá tăng lên hay giảm đi?', 'When cloud comes, does the leaf get back more heat or less?')],
              [q('Đường 2, lá ấm lên một chút rồi thôi', 'Line 2, the leaf warms up a little'), q('Lá gần như thôi mất nhiệt lên trời, lại nhận thêm nhiệt từ đất và không khí quanh đó.', 'The leaf almost stops losing heat to the sky and gains some from the soil and the air around.'), true],
              [q('Đường 3, lá ấm lại như lúc chập tối', 'Line 3, the leaf is as warm as at dusk'), q('Mây gửi trả bớt nhiệt, nhưng có thay được nắng ban ngày không?', 'Cloud sends some heat back, but can it replace sunshine?')]
            ], q('Mây dày gửi lại gần đủ phần nhiệt lá phát ra. Lúc ấy đất và không khí quanh lá ấm hơn lá, nên lá có thể ấm lên vài độ. Vì thế người trồng rau hay thức canh xem trời có mây hay không.', 'Thick cloud sends back nearly all the heat the leaf gives off. The soil and the air around are warmer than the leaf, so it may warm by a few degrees. That is why growers watch the sky for cloud at night.'),
            { svg: figGraph, alt: q('Nhiệt độ mặt lá giảm từ 18 giờ, xuống hơi dưới 0 °C lúc 2 giờ. Từ đó có ba đường nét đứt: 1 đi xuống, 2 đi lên một chút, 3 đi lên rất cao.', 'Leaf temperature falls from 18:00 to just below 0 °C at 2:00. From there three dashed lines go on: 1 down, 2 up a little, 3 up very high.') }),
          mc('p8fr-p4', 'connect',
            q('Nối với bài Khối lượng riêng. Đêm quang mây, lặng gió, khí lạnh sát đất trôi dần xuống sườn đồi. Một bức tường đá dài, kín chắn ngang sườn. Theo hình, luống nào dễ bị sương muối nhất?', 'Link to the density lesson. On a clear, calm night the cold air near the ground slides down a hillside. A long, solid stone wall runs across it. Which bed in the picture is most likely to get frost?'), [
              [q('Luống 1, nằm cao nhất trên sườn', 'Bed 1, the highest on the slope'), q('Khí lạnh tới đây rồi có ở lại không, hay còn trôi tiếp?', 'Does the cold air stay here, or does it slide on?')],
              [q('Luống 2, sát phía trên bức tường', 'Bed 2, just above the wall'), q('Bức tường giữ khí lạnh giống như con đập giữ nước.', 'The wall holds back cold air the way a dam holds water.'), true],
              [q('Luống 3, sát phía dưới bức tường', 'Bed 3, just below the wall'), q('Luống này ở thấp nhất hình. Nhưng khí lạnh từ trên có tới được đây dễ dàng không?', 'It is the lowest bed here. But can the cold air from above reach it easily?')],
              [q('Cả ba luống đều dễ bị như nhau', 'All three beds are equally likely'), q('Trời thì giống nhau, còn đường đi của khí lạnh thì sao?', 'The sky is the same, but what about the path of the cold air?')]
            ], q('Khí lạnh có khối lượng riêng lớn hơn khí ấm nên bám sát đất và trôi xuống. Gặp tường kín, nó ứ lại phía trên. Người trồng cây trên dốc nên chừa lối cho khí lạnh thoát xuống dưới.', 'Cold air is denser than warm air, so it hugs the ground and slides down. At a solid wall it piles up on the uphill side. Growers on slopes should leave gaps for cold air to drain away.'),
            { svg: figWall, alt: q('Sườn dốc từ trái xuống phải. Luống 1 ở trên cao, luống 2 sát phía trên bức tường, luống 3 sát phía dưới bức tường.', 'A slope falling from left to right. Bed 1 is high up, bed 2 is just above a wall, bed 3 is just below it.') }),
          mc('p8fr-p5', 'real-world',
            q('Tối nay trời quang, lặng gió. Nhóm con có một nhiệt kế, muốn biết lúc nào lá cải trong luống sắp xuống tới 0 °C. Nên đặt nhiệt kế ở đâu?', 'Tonight is clear and calm. Your group has one thermometer and wants to know when the cabbage leaves in the bed get close to 0 °C. Where should it go?'), [
              [q('Dưới mái hiên, treo cạnh cửa bếp', 'Under the porch, by the kitchen door'), q('Mái hiên và bếp ấm làm số đo khác đi thế nào so với luống rau?', 'How do the porch roof and the warm kitchen change the reading?')],
              [q('Trên cột cao 2 m, ở giữa vườn', 'On a post 2 m high in mid-garden'), q('Luống cải trong chuyện mở bài đã bị phủ trắng khi nhiệt kế ở chỗ ấy chỉ bao nhiêu?', 'In the opening story, what did a thermometer in that place read when the bed was white?')],
              [q('Trong luống, dưới một tấm ván', 'In the bed, under a wooden board'), q('Tấm ván che mất thứ gì mà lá cải vẫn nhìn thấy?', 'What does the board hide that the leaves can still see?')],
              [q('Trong luống, ngang tầm lá, để hở', 'In the bed at leaf height, uncovered'), q('Ở đó nhiệt kế nhìn lên cùng một bầu trời và nằm trong cùng lớp khí lạnh với lá.', 'There it faces the same sky and sits in the same cold air as the leaves.'), true]
            ], q('Muốn biết về lá thì nhiệt kế phải ở vào cảnh giống lá. Số này không đem so với bản tin thời tiết được, vì trạm đo để máy trong lều có mái, cao hơn mặt đất nhiều.', 'To learn about leaves, the thermometer must be in the same situation as the leaves. Do not compare this number with the weather report, because stations keep theirs in a roofed shelter well above the ground.')),
          {
            id: 'p8fr-p6', type: 'numeric', kind: 'real-world',
            prompt: q('Bảng ghi nhiệt độ thấp nhất ba đêm ở vườn cô Mai (giả sử). Cải hỏng khi lá xuống tới 0 °C. Đêm nay quang, lặng gió. Bản tin báo ở cao 2 m từ mấy độ trở xuống thì phải che?', 'The table gives the lowest temperatures on three nights in Mai’s garden (made-up numbers). The cabbages are harmed once leaves reach 0 °C. Tonight is clear and calm. At what forecast for 2 m up, or lower, must they be covered?'),
            figure: { svg: figTable, alt: q('Bảng ba đêm. Quang, lặng gió: cao 2 m 9 °C, lá 4 °C. Nhiều mây: 7 °C và 6 °C. Quang, lặng gió: 6 °C và 1 °C.', 'Three nights. Clear, calm: 9 °C at 2 m, leaf 4 °C. Cloudy: 7 °C and 6 °C. Clear, calm: 6 °C and 1 °C.') },
            answer: 5, tolerance: 0, unit: q('°C', '°C'),
            commonErrors: [
              { value: 0, feedback: q('Khi trên cao chỉ 0 °C thì lá đã lạnh hơn thế rồi. Con xem lá lạnh hơn bao nhiêu.', 'When it is 0 °C up there, the leaves are already colder. Check by how much.') },
              { value: 1, feedback: q('Con đang lấy khoảng chênh của đêm nhiều mây. Đêm nay trời thế nào?', 'You used the gap from the cloudy night. What is the sky like tonight?') }
            ],
            wrongFeedback: q('Con chọn những đêm có trời giống đêm nay, rồi xem lá lạnh hơn chỗ cao 2 m bao nhiêu độ.', 'Pick the nights with a sky like tonight, then see how many degrees colder the leaf was than the air 2 m up.'),
            hint: q('Chỉ dùng những đêm giống đêm nay.', 'Use only the nights that are like tonight.'),
            explain: q('Hai đêm quang, lặng gió, lá đều lạnh hơn chỗ cao 2 m đúng 5 độ, vì 9 − 4 = 5 và 6 − 1 = 5. Trên cao còn 5 °C là lá có thể đã tới 0 °C. Ngoài vườn thật, khoảng chênh thay đổi từng đêm, nên che sớm hơn một chút cho chắc.', 'On both clear, calm nights the leaf was 5 degrees colder than the air 2 m up, since 9 − 4 = 5 and 6 − 1 = 5. At 5 °C up there, the leaf may already be at 0 °C. In a real garden the gap changes from night to night, so cover a little earlier to be safe.')
          }
        ]
      },
      apply: {
        intro: q('Ba việc thật đang chờ con quyết định. Các số và tên trong chuyện là giả sử.', 'Three real tasks are waiting for your decision. The numbers and names in the stories are made up.'),
        questions: [
          mc('p8fr-a1', 'real-world',
            q('Vách ngăn đá của tủ lạnh kiểu cũ nhà Bình cứ vài tuần lại bám một lớp trắng dày. Mẹ muốn lớp ấy đóng chậm lại. Nên làm gì?', 'Every few weeks a thick white layer builds up inside the freezer of Binh’s old fridge. Binh’s mother wants it to build up more slowly. What should they do?'), [
              [q('Đậy kín món còn ướt, mở cửa ít và nhanh', 'Cover wet food, open the door rarely and briefly'), q('Con đã tìm đúng thứ nuôi lớp trắng ấy và bớt nó đi.', 'You found what feeds that white layer and cut it down.'), true],
              [q('Vặn tủ lạnh thêm để lớp trắng khỏi bám vào', 'Turn the freezer colder so that nothing sticks'), q('Vách lạnh hơn thì hơi nước chạm vào sẽ ra sao?', 'What happens to vapour that touches an even colder wall?')],
              [q('Mở cửa tủ thường xuyên cho bên trong khô ráo', 'Open the door often to dry the inside'), q('Không khí trong bếp có hơi nước không? Mở cửa thì nó đi đâu?', 'Does kitchen air hold water vapour? Where does it go when the door opens?')],
              [q('Dời đồ ăn ra xa vách, chừa một khe thật rộng', 'Move the food well away from the walls'), q('Lớp trắng sinh ra từ thứ gì trong không khí? Dời đồ đi thì thứ đó có bớt không?', 'What in the air makes the white layer? Does moving food reduce it?')]
            ], q('Lớp trắng trong ngăn đá cũng là hơi nước gặp mặt lạnh dưới 0 °C rồi thành băng. Hơi nước vào theo không khí bếp và bay ra từ đồ ăn không đậy. Khi băng đã dày thì nhờ người lớn rút điện cho tan, đừng lấy dao cạy.', 'The white layer in a freezer is also vapour that met a surface below 0 °C and turned to ice. The vapour comes in with kitchen air and from uncovered food. When the ice is thick, ask an adult to unplug the freezer and let it melt. Never chip it with a knife.'),
            { svg: figFreezer, alt: q('Ngăn đá có lớp trắng bám ở trần và hai vách. Ở giữa là một tô đồ ăn không đậy.', 'A freezer with a white layer on its ceiling and side walls. In the middle is an uncovered bowl of food.') }),
          mc('p8fr-a2', 'real-world',
            q('Chiều nay ông chỉ còn vài ôm rơm khô, đủ làm một việc. Đêm nay quang mây, lặng gió, lá cải non ngoài trời có thể xuống dưới 0 °C. Dùng rơm thế nào để cứu lá?', 'This afternoon Grandpa has only a few armfuls of dry straw, enough for one job. Tonight will be clear and calm, and young cabbage leaves outside may drop below 0 °C. How should the straw be used to save the leaves?'), [
              [q('Rải kín mặt đất quanh gốc, để hở lá', 'Spread it on the soil, leaves uncovered'), q('Lớp rơm này nằm giữa đất ấm và lá. Nhiệt từ đất lên tới lá sẽ nhiều hơn hay ít đi?', 'This straw lies between warm soil and the leaves. Will more heat reach them from the soil, or less?')],
              [q('Đốt lên cho khói phủ khắp luống rau', 'Burn it so smoke covers the whole bed'), q('Khói có cản được tia nhiệt như mây không? Và đốt lửa gần nhà thì có gì nguy hiểm?', 'Does smoke stop heat rays the way cloud does? And what is the danger of a fire near the house?')],
              [q('Phủ nhẹ một lớp lên trên lá cải', 'Lay a light layer over the leaves'), q('Rơm nằm đúng giữa lá và bầu trời, nơi nhiệt đang đi mất.', 'The straw sits between leaf and sky, right where the heat is escaping.'), true],
              [q('Chất thành đống cao ở đầu luống', 'Pile it high at the end of the bed'), q('Từ mỗi chiếc lá nhìn thẳng lên, đống rơm ấy có che được bầu trời không?', 'Looking straight up from each leaf, does that pile hide the sky?')]
            ], q('Rải rơm trên đất thì giữ ấm cho đất và rễ, nhưng nhiệt lên tới lá lại ít đi. Theo tổ chức FAO, khói gần như không cản được tia nhiệt, nên hun khói không có ích. Sáng ra, băng tan thì gỡ rơm cho lá nhận nắng.', 'Straw on the soil keeps the soil and roots warm, but then less heat reaches the leaves. According to the FAO, smoke hardly stops heat rays, so smoking the field does not help. In the morning, once the ice has melted, take the straw off so the leaves get sun.')),
          {
            id: 'p8fr-a3', type: 'open', kind: 'explain',
            prompt: q('Chiều nay, bản tin báo đêm quang, lặng gió, thấp nhất 3 °C. Bà có luống cải ở chỗ trũng, mấy chậu ớt, vải cũ, cọc tre. Bà bảo: “Trên 0 độ, khỏi lo.” Con nói gì, làm gì tối nay và sáng mai?', 'This afternoon the forecast says clear, calm, lowest 3 °C. Grandma has cabbages in a hollow, potted chillies, old cloth and stakes. Grandma says, “Above 0, no worries.” What do you say, and do tonight and tomorrow morning?'),
            figure: { svg: figYard, alt: q('Lúc Mặt Trời sắp lặn. Nhà và hai chậu ớt ở trên cao, luống cải nằm ở chỗ trũng bên phải.', 'Near sunset. The house and two potted chillies are on higher ground, the cabbage bed lies in the hollow on the right.') },
            points: [
              q('Giải thích được vì sao lá cải có thể xuống dưới 0 °C dù bản tin báo 3 °C.', 'Explain why the leaves can fall below 0 °C although the forecast says 3 °C.'),
              q('Có cách che cụ thể: làm lúc nào, che tới đâu, chậu ớt để đâu.', 'Give a clear plan: when to cover, how far down, where the pots go.'),
              q('Có việc sáng mai, và không dùng lửa hay than.', 'Include tomorrow morning, and use no fire or charcoal.')
            ],
            model: q('Bà ơi, 3 độ là đo ở trên cao. Đêm quang, lá nhả nhiệt lên trời nên có thể lạnh dưới 0 độ. Luống cải lại ở chỗ trũng, khí lạnh dồn xuống đấy. Bà cháu mình cắm cọc, căng vải trùm tới sát đất trước khi tối, bê ớt vào hiên. Sáng mai băng tan thì mở vải ra cho đất nhận nắng nhé.', 'Grandma, 3 degrees is measured high up. On a clear night leaves give off heat to the sky and can fall below 0. The bed is in the hollow, where cold air collects. Let us put up stakes, stretch the cloth down to the soil before dark, and move the chillies to the porch. Tomorrow, when the ice melts, we take the cloth off so the soil gets sun.'),
            explain: q('Con vừa dùng cả bài: lá mất nhiệt lên trời quang, khí lạnh dồn xuống thấp, tấm che giữ nhiệt của đất. Đêm rét hơn nhiều thì vải có thể không đủ, lúc ấy nên hỏi cán bộ khuyến nông.', 'You have used the whole lesson: leaves lose heat to a clear sky, cold air gathers low down, and a cover keeps the soil’s heat. On a much colder night cloth may not be enough, so ask a local farm adviser.')
          }
        ],
        mission: q('Chọn một tối quang mây, lặng gió. Cùng người lớn đặt hai cái đĩa giống nhau ngoài sân, một đĩa để hở, một đĩa dưới gầm bàn thấp. Con đoán sáng ra đĩa nào ướt sương hơn, rồi sáng sớm ra xem. Ghi lại cả hôm trời nhiều mây để so.', 'Pick a clear, calm evening. With an adult, put two identical plates outside, one in the open and one under a low table. Guess which will be wetter with dew, then check early in the morning. Do it on a cloudy night too and compare.')
      },
      review: {
        cards: [
          { id: 'p8fr-r1', front: q('Vì sao đêm quang mây lá lạnh nhanh hơn đêm nhiều mây?', 'Why do leaves cool faster on a clear night than on a cloudy one?'), back: q('Đêm nào lá cũng phát tia nhiệt lên trời. Mây gửi lại nhiều tia nhiệt, trời quang gửi lại ít.', 'Leaves give off heat rays to the sky every night. Cloud sends a lot back, a clear sky only a little.') },
          { id: 'p8fr-r2', front: q('Bản tin báo 3 °C, vì sao rau vẫn có thể bị sương muối?', 'The forecast says 3 °C. Why can vegetables still get frost?'), back: q('Trạm đo ở cao khoảng 2 m. Đêm quang, lặng gió, mặt lá có thể lạnh hơn vài độ, xuống dưới 0 °C.', 'Stations measure about 2 m up. On a clear, calm night leaves can be a few degrees colder, below 0 °C.') },
          { id: 'p8fr-r3', front: q('Sương muối là gì?', 'What is hoar frost?'), back: q('Là tinh thể băng do hơi nước trong không khí biến thẳng thành, trên mặt vật lạnh dưới 0 °C. Nó không mặn và không phải mưa đông lại.', 'Ice crystals made straight from water vapour in the air, on a surface below 0 °C. It is not salty and it is not frozen rain.') },
          { id: 'p8fr-r4', front: q('Chỗ nào trong vườn đồi dễ bị sương muối trước?', 'Which part of a hilly garden tends to get frost first?'), back: q('Chỗ trũng, đáy thung lũng, phía trên bức tường chắn ngang dốc. Khí lạnh nặng hơn nên dồn về đó.', 'Hollows, valley floors, and just uphill of a wall across the slope. Cold air is denser and gathers there.') },
          { id: 'p8fr-r5', front: q('Che rau chống sương muối thế nào cho đúng?', 'How do you cover vegetables against frost?'), back: q('Phủ trước khi Mặt Trời lặn, trùm tới sát đất để giữ nhiệt của đất. Sáng băng tan thì mở ra.', 'Cover before sunset, right down to the soil to keep its heat. Take the cover off in the morning when the ice has melted.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
