/* KHTN 8: áp suất khí quyển (do đâu, lớn cỡ nào, đổi theo độ cao, chênh lệch áp suất), mở rộng phần khí quyển của bài áp suất chất lỏng.
 * Scope, terms and order checked against the grade-8 curriculum topic; no text, exercise or number set copied. All pictures are our own SVG.
 * Sources, read 2026-12-26:
 * - Air pressure comes from molecules hitting surfaces, acts in all directions, drops with height; sea level 1013.2 mb: NOAA JetStream,
 *   https://www.noaa.gov/jetstream/atmosphere/air-pressure
 * - Pressure at a height (standard atmosphere model up to 11 000 m; 101, 90, 80, 70, 54, 36 kPa at 0, 1, 2, 3, 5, 8 km): NASA Glenn,
 *   https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html (recomputed in tests/p8-air-pressure.test.js)
 * - Torricelli, 760 mm of mercury, about 10.3 m of water, mercury about 14 times denser: https://en.wikipedia.org/wiki/Barometer
 * - Suction lift of water: 10.33 m in theory, about 8 m in practice: KSB, https://www.ksb.com/en-global/centrifugal-pump-lexicon/article/geodetic-suction-lift-1117712
 * - A submersible pump pushes the water up: https://en.wikipedia.org/wiki/Submersible_pump
 * - Regensburg, 8 May 1654, 30 horses in two teams, hemispheres about 50 cm wide: https://en.wikipedia.org/wiki/Magdeburg_hemispheres
 *   Largest possible force there: 101 000 Pa x 3.14 x 0.25 m x 0.25 m = about 20 000 N.
 * Seen only as search extracts: a pressure altimeter must be set again at a known height because the weather changes the pressure
 *   (Garmin manuals; Wikipedia, Pressure altimeter); a jar with a raised or loose lid is not eaten (Oklahoma State University Extension).
 * Invented on purpose: truck roof, elephant, well, plane window, campsite (rounded numbers). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, D = KL.widgets && KL.widgets['p8-air-pressure/air-lab'] && KL.widgets['p8-air-pressure/air-lab'].model.draw;
  if (!D) return;
  var line = D.line, rect = D.rect, dot = D.dot, lab = D.lab, shape = D.shape, gas = D.gas, arrow = S.arrow, card = S.card;
  var INK = '#334155', RED = '#b91c1c', BLUE = '#0369a1', GREY = '#64748b', GREEN = '#0f766e', BROWN = '#92400e', SILVER = '#94a3b8';
  function q(vi, en) { return { vi: vi, en: en }; }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function item(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }
  function fill(x, y, w, h, c, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"' + (extra || '') + '/>'; }

  /* ---------- hook ---------- */
  function horse(x, y, d) {
    function X(v) { return x + d * v; }
    return line('M' + X(-20) + ',' + (y + 8) + ' l' + -4 * d + ',34 M' + X(-12) + ',' + (y + 8) + ' l' + 6 * d + ',34 M' + X(16) + ',' + (y + 8) + ' l' + -4 * d + ',34 M' + X(22) + ',' + (y + 8) + ' l' + 8 * d + ',32', BROWN, 5) +
      line('M' + X(-28) + ',' + (y - 6) + ' q' + -12 * d + ',8 ' + -10 * d + ',26', '#451a03', 5) + '<ellipse cx="' + x + '" cy="' + y + '" rx="31" ry="15" fill="' + BROWN + '"/>' +
      line('M' + X(20) + ',' + (y - 4) + ' L' + X(36) + ',' + (y - 25), BROWN, 17) + line('M' + X(37) + ',' + (y - 28) + ' L' + X(53) + ',' + (y - 17), BROWN, 11) + line('M' + X(35) + ',' + (y - 34) + ' l' + 2 * d + ',-7', BROWN, 5) + line('M' + X(12) + ',' + (y - 15) + ' L' + X(27) + ',' + (y - 34), '#451a03', 5);
  }
  var figHook = card(fill(0, 150, 400, 80, '#d9f99d') + line('M100,108 H152 M248,108 H300', '#451a03', 4) + horse(74, 108, -1) + horse(326, 108, 1) +
    shape('M196,62 A46,46 0 0 0 196,154 Z', '#fcd34d', INK) + shape('M204,62 A46,46 0 0 1 204,154 Z', '#fcd34d', INK) + dot(152, 108, 5, '#ffffff') + dot(248, 108, 5, '#ffffff') +
    lab(74, 182, '15 ngựa', '15 horses') + lab(326, 182, '15 ngựa', '15 horses'), 230);

  /* ---------- where it comes from ---------- */
  var figWeigh = card(shape('M60,60 L90,36 H190 L160,60 Z', '#e0f2fe', BLUE) + shape('M160,60 L190,36 V130 L160,156 Z', '#bae6fd', BLUE) + rect(60, 60, 100, 96, '#e0f2fe', BLUE, 0) + gas(70, 70, 80, 76, 12) +
    rect(40, 160, 170, 14, '#cbd5e1', INK, 4) + rect(70, 174, 110, 40, '#ffffff', INK, 6) + lab(302, 72, '1 m³ khí', '1 m³ of air') + lab(300, 144, 'nặng 1,2 kg', 'mass 1.2 kg', RED), 234);
  var figColumn = card(fill(0, 226, 400, 54, '#d9f99d') + '<rect x="60" y="16" width="90" height="210" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2.5" stroke-dasharray="8 6"/>' + gas(70, 26, 70, 40, 3) + gas(70, 70, 70, 60, 9) + gas(70, 134, 70, 82, 26) +
    line('M60,226 H150', RED, 6) + same(105, 258, '1 m²', RED) + lab(276, 70, 'Tới hết khí quyển', 'All the way up', BLUE) + lab(276, 158, 'Khoảng 10 tấn', 'About 10 tonnes', RED), 280);
  var spokes = [0, 45, 90, 135, 180, 225, 270, 315].map(function (d) { var a = d * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return arrow(+(200 + 98 * c).toFixed(1), +(110 + 98 * s).toFixed(1), +(200 + 54 * c).toFixed(1), +(110 + 54 * s).toFixed(1), RED, 5); }).join('');
  var figAll = card(dot(200, 110, 46, '#fdba74') + line('M154,110 H246 M200,64 V156 M168,78 Q188,110 168,142 M232,78 Q212,110 232,142', INK, 2.5) + spokes, 220);
  var figNail = card(shape('M150,206 V96 Q150,30 200,30 Q250,30 250,96 V206 Z', '#fed7aa') + shape('M168,92 V80 Q168,44 200,44 Q232,44 232,80 V92 Q200,104 168,92 Z', '#fff1f2') + arrow(80, 72, 162, 72, RED, 6) + lab(74, 50, '10 N', '10 N', RED) +
    lab(326, 74, 'Móng tay', 'Fingernail') + lab(326, 128, 'gần 1 cm²', 'about 1 cm²'), 220);
  var figBody = card(dot(200, 50, 28, '#fed7aa') + rect(150, 84, 100, 116, '#fed7aa', INK, 24) + arrow(60, 116, 136, 116, RED, 6) + arrow(340, 116, 264, 116, RED, 6) + arrow(192, 160, 156, 160, BLUE, 6) + arrow(208, 160, 244, 160, BLUE, 6) +
    lab(80, 60, 'Ngoài ép', 'Air presses', RED) + lab(320, 60, 'Trong đẩy', 'Body pushes', BLUE), 216);

  /* ---------- measured with a column of liquid ---------- */
  /** Tube in a dish, 2 px for each cm; the tube is 100 cm long. */
  function torr(x, w, cm, base) {
    return fill(x - w / 2, base - 2 * cm, w, 2 * cm, SILVER, ' class="mercury" data-cm="' + cm + '"') + line('M' + (x - w / 2) + ',' + base + ' V' + (base - 200) + ' H' + (x + w / 2) + ' V' + base, INK, 3);
  }
  function dish(x, half, base) { return fill(x - half, base, 2 * half, 32, SILVER) + line('M' + (x - half) + ',' + (base - 14) + ' V' + (base + 32) + ' H' + (x + half) + ' V' + (base - 14), INK, 4); }
  var figTorr = card(dish(150, 80, 230) + torr(150, 22, 76, 230) + arrow(94, 176, 94, 226, RED, 6) + arrow(206, 176, 206, 226, RED, 6) + line('M250,78 H266 M258,78 V230 M250,230 H266', GREY, 3) + same(300, 160, '76 cm') +
    lab(262, 46, 'Trống', 'Empty') + line('M172,42 H208', GREY, 2.5) + lab(320, 262, 'Thuỷ ngân', 'Mercury'), 298);
  var figWater = card(line('M12,236 H388', INK, 4) + rect(40, 32, 110, 204, '#ffffff', INK, 0) + line('M40,100 H150 M40,168 H150', INK, 3) + [44, 112, 180].map(function (y) { return rect(54, y, 28, 34, '#bae6fd', INK, 2) + rect(106, y, 28, 34, '#bae6fd', INK, 2); }).join('') +
    fill(180, 30, 18, 206, '#38bdf8', ' class="col" data-m="10.3"') + fill(300, 220.8, 18, 15.2, SILVER, ' class="col" data-m="0.76"') + lab(262, 74, 'Nước', 'Water', BLUE) + lab(262, 128, '10 m', '10 m', BLUE) + lab(308, 182, 'Thuỷ ngân', 'Mercury'), 252);

  /* ---------- height ---------- */
  var figDense = card(fill(0, 0, 400, 250, '#eff6ff') + gas(20, 14, 360, 56, 8, 'gas') + gas(20, 78, 360, 60, 26, 'gas') + shape('M206,236 L300,70 L394,236 Z', '#d6d3d1') + gas(14, 146, 210, 78, 46, 'gas') + fill(0, 232, 400, 18, '#a3e635') +
    rect(262, 172, 76, 36, '#ffffff', GREY) + same(300, 198, '3 km'), 250);
  var ALT = [[0, 101], [1, 90], [3, 70], [5, 54]];
  function gx(km) { return 60 + 56 * km; } function gy(k) { return 220 - 1.6 * k; }
  function kpa(h) { return 101.325 * Math.pow(1 - 0.0065 * h * 1000 / 288.15, 5.2559); }
  function curve(to) { var d = ''; for (var h = 0; h <= to + 1e-9; h += 0.25) d += (h ? ' L' : 'M') + gx(h).toFixed(1) + ',' + gy(kpa(h)).toFixed(1); return d; }
  var axes = line('M60,20 V220 H392', INK, 3);
  var figGraph = card(axes + line(curve(5), BLUE, 5, ' class="curve"') + ALT.map(function (p) { return '<circle class="pt" data-km="' + p[0] + '" data-kpa="' + p[1] + '" cx="' + gx(p[0]) + '" cy="' + gy(p[1]).toFixed(1) + '" r="7" fill="' + BLUE + '"/>' + same(gx(p[0]) + (p[0] === 1 ? 24 : p[0] ? 14 : 32), +(gy(p[1]) - 14).toFixed(1), String(p[1])) + (p[0] === 0 ? '' : line('M' + gx(p[0]) + ',214 V226', INK, 3)) + same(gx(p[0]), 248, String(p[0])); }).join('') +
    same(30, 30, 'kPa') + same(376, 248, 'km') + lab(222, 280, 'Độ cao', 'Height'), 312);
  function dial(x, y, deg) {
    var a = deg * Math.PI / 180;
    return dot(x, y, 56, '#ffffff') + line('M' + (x - 36) + ',' + (y + 20) + ' A41,41 0 1 1 ' + (x + 36) + ',' + (y + 20), GREY, 4) + line('M' + x + ',' + y + ' L' + (x + 34 * Math.cos(a)).toFixed(1) + ',' + (y - 34 * Math.sin(a)).toFixed(1), RED, 5, ' class="needle" data-deg="' + deg + '"') + dot(x, y, 5, INK);
  }
  var figWeather = card(dial(100, 80, 60) + dial(300, 80, 125) + lab(100, 168, 'Trời đẹp', 'Fair day', GREEN) + lab(300, 168, 'Bão tới gần', 'Storm coming', RED), 206);

  /* ---------- the difference pushes ---------- */
  function plate(x) { return rect(x - 7, 26, 14, 130, '#cbd5e1', INK, 2); }
  var figDiff = card([48, 91, 134].map(function (y) { return arrow(70, y, 186, y, RED, 6) + arrow(266, y, 214, y, BLUE, 6); }).join('') + plate(200) + lab(96, 184, 'Ép mạnh', 'Strong push', RED) + lab(300, 184, 'Ép yếu', 'Weak push', BLUE), 222);
  var figCan = card(rect(50, 50, 84, 120, '#cbd5e1', INK, 8) + gas(60, 60, 64, 100, 18) + shape('M250,50 H334 L314,82 L330,112 L306,140 L332,170 H252 L274,138 L256,108 L278,80 Z', '#cbd5e1') + gas(280, 70, 26, 80, 3) + arrow(206, 108, 248, 108, RED, 6) + arrow(382, 112, 338, 112, RED, 6) +
    line('M292,50 V28 H380', INK, 6) + lab(92, 204, 'Đủ khí', 'Full of air') + lab(292, 204, 'Bơm bớt khí ra', 'Air pumped out'), 242);
  function steel(x, deg) { return rect(x - 44, 74, 88, 104, '#94a3b8', INK, 10) + line('M' + x + ',74 V58', INK, 6) + dot(x, 36, 26, '#ffffff') + line('M' + x + ',36 L' + (x + 18 * Math.cos(deg * Math.PI / 180)).toFixed(1) + ',' + (36 - 18 * Math.sin(deg * Math.PI / 180)).toFixed(1), RED, 5, ' class="needle" data-deg="' + deg + '"'); }
  var figCool = card(steel(100, 40) + steel(300, 130) + arrow(168, 120, 232, 120, GREY, 6) + lab(100, 206, 'Khí nóng', 'Hot gas', RED) + lab(300, 206, 'Khí nguội', 'Cool gas', BLUE), 244);

  /* ---------- summary ---------- */
  function box(x, y, w, h, c, stroke) { return rect(x, y, w, h, c, stroke, 10); }
  var figSummary = card(
    box(12, 12, 376, 62, '#dbeafe', BLUE) + lab(200, 38, 'Không khí có trọng lượng', 'Air has weight') + arrow(90, 78, 90, 122, BLUE, 4) + lab(236, 97, 'nên ép', 'so it presses', BLUE) +
    box(12, 128, 376, 62, '#dbeafe', BLUE) + lab(200, 154, 'Mọi vật, từ mọi phía', 'Everything, from all sides') +
    box(12, 206, 182, 62, '#dcfce7', GREEN) + lab(103, 232, 'Thấp: mạnh', 'Low: strong') + box(206, 206, 182, 62, '#dcfce7', GREEN) + lab(297, 232, 'Cao: yếu', 'High: weak') +
    box(12, 300, 376, 62, '#fee2e2', RED) + lab(200, 326, 'Hai bên ép lệch nhau', 'The two sides differ') + arrow(90, 366, 90, 410, RED, 4) + lab(236, 385, 'nên vật bị đẩy', 'so things are pushed', RED) +
    box(12, 416, 376, 62, '#fee2e2', RED) + lab(200, 442, 'Về phía ép yếu hơn', 'Towards the weaker side'), 492);

  /* ---------- questions ---------- */
  var figTruck = card(line('M14,196 H386', INK, 4) + shape('M40,64 L72,34 H282 L250,64 Z', '#fde68a') + rect(40, 64, 210, 104, '#e2e8f0', INK, 0) + shape('M250,64 L282,34 V136 L250,168 Z', '#cbd5e1') + shape('M282,84 H330 L362,122 V168 H262 V156 L282,136 Z', '#fca5a5') + shape('M308,94 H326 L346,120 H308 Z', '#e0f2fe') +
    [88, 206, 326].map(function (x) { return dot(x, 176, 19, '#475569') + dot(x, 176, 7, '#ffffff'); }).join('') + same(166, 58, '12 m²'), 214);
  var figTubes = card(dish(200, 170, 230) + torr(100, 16, 76, 230) + line('M284,230 V30 H316 V230', INK, 3) + same(156, 150, '76 cm') + same(300, 140, '?', RED) + lab(100, 288, 'Đáy 1 cm²', 'Base 1 cm²') + lab(300, 288, 'Đáy 2 cm²', 'Base 2 cm²'), 326);
  function hx(km) { return 60 + 36 * km; }
  var figLine = card(axes + line('M60,' + gy(101) + ' L' + hx(8) + ',' + gy(13).toFixed(1), RED, 4, ' stroke-dasharray="9 7" class="guess"') + [[0, 101], [2, 79]].map(function (p) { return dot(hx(p[0]), +gy(p[1]).toFixed(1), 7, BLUE) + same(hx(p[0]) + 34, +(gy(p[1]) - 8).toFixed(1), String(p[1])); }).join('') +
    dot(hx(8), +gy(13).toFixed(1), 7, '#ffffff', RED) + same(hx(8) - 4, 172, '13', RED) + same(hx(2), 248, '2') + same(hx(8), 248, '8') + same(30, 30, 'kPa') + same(378, 200, 'km') + lab(210, 280, 'Độ cao', 'Height'), 312);
  var figWell = card(fill(0, 76, 400, 224, '#e7d3b8') + fill(130, 76, 80, 214, '#ffffff') + fill(130, 236, 80, 54, '#7dd3fc') + line('M130,76 V290 H210 V76', INK, 4) + line('M170,264 V54 H214', GREY, 8) + rect(214, 34, 70, 40, '#fca5a5') + line('M240,90 H256 M248,90 V236 M240,236 H256', INK, 3) + same(292, 164, '15 m') + lab(342, 38, 'Bơm', 'Pump', INK), 300);
  var figWindow = card(fill(0, 0, 193, 200, '#fef3c7') + fill(207, 0, 193, 200, '#bae6fd') + rect(188, 0, 24, 40, '#94a3b8', INK, 0) + rect(188, 160, 24, 40, '#94a3b8', INK, 0) + fill(195, 40, 10, 120, '#e0f2fe') + line('M195,42 V158 M205,42 V158', INK, 2.5) +
    lab(94, 40, 'Trong khoang', 'Cabin') + lab(94, 112, '80 000 Pa', '80,000 Pa') + lab(306, 40, 'Ngoài trời', 'Outside') + lab(306, 112, '30 000 Pa', '30,000 Pa'), 200);
  var figRice = card(rect(70, 60, 190, 104, '#e0f2fe', BLUE, 4) + '<g>' + Array.from({ length: 40 }, function (_, i) { var x = 84 + (i % 8) * 22, y = 72 + Math.floor(i / 8) * 19; return '<ellipse cx="' + (x + 4) + '" cy="' + y + '" rx="8" ry="4.5" fill="#fffbeb" stroke="#a8a29e" stroke-width="1.5"/>'; }).join('') + '</g>' +
    line('M70,60 l-16,-8 v120 l16,-8 M260,60 l16,-8 v120 l-16,-8', BLUE, 3) + line('M282,112 H356', INK, 4) + dot(364, 112, 8, RED) + lab(166, 200, 'Gạo hút chân không', 'Vacuum-packed rice'), 238);
  var figCamp = card(fill(0, 124, 400, 140, '#d9f99d') + shape('M130,138 L196,36 L262,138 Z', '#fdba74') + shape('M180,138 L196,92 L212,138 Z', '#7c2d12') +
    lab(90, 172, 'Tối', 'Evening') + lab(310, 172, 'Sáng', 'Morning') + S.t(90, 226, '1 500 m', '1,500 m', { size: 22, weight: 700, fill: BLUE }) + S.t(310, 226, '1 560 m', '1,560 m', { size: 22, weight: 700, fill: RED }), 264);
  function cap(x, y) { return rect(x - 13, y, 26, 14, '#2563eb', INK, 3); }
  var figBottles = card(shape('M88,44 H112 V60 Q136,70 136,92 V178 H64 V92 Q64,70 88,60 Z', '#e0f2fe', BLUE) + cap(100, 32) + arrow(168, 116, 232, 116, GREY, 6) + shape('M288,44 H312 V60 Q334,70 328,92 L310,112 L330,136 L322,178 H276 L270,140 L288,114 L270,92 Q268,70 288,60 Z', '#e0f2fe', BLUE) + cap(300, 32) +
    lab(100, 206, 'Vừa vặn nắp', 'Just closed') + lab(300, 206, 'Lát sau', 'Later'), 244);
  function jar(x, bump) { return rect(x - 48, 74, 96, 96, '#fecaca', INK, 10) + shape('M' + (x - 44) + ',74 V54 H' + (x - 22) + ' Q' + x + ',' + (54 + bump) + ' ' + (x + 22) + ',54 H' + (x + 44) + ' V74 Z', '#fbbf24'); }
  var figJars = card('<g class="jar" data-bump="18">' + jar(100, 18) + '</g><g class="jar" data-bump="-34">' + jar(300, -34) + '</g>' + same(100, 132, 'A') + same(300, 132, 'B') + lab(100, 200, 'Nắp lõm', 'Lid dips') + lab(300, 200, 'Nắp phồng', 'Lid bulges'), 238);

  function mc(id, kind, prompt, options, explain, figure) {   // the right option has a third item
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options.map(function (o) { var x = { text: o[0], feedback: o[1] }; if (o[2]) x.correct = true; return x; }) };
    if (figure) out.figure = figure;
    return out;
  }
  var altAll = q('Quả bóng có tám mũi tên dài bằng nhau ép vào từ mọi phía.', 'A ball with eight equal arrows pressing in from every side.');
  var altGraph = q('Đồ thị: áp suất 101 kPa ở mặt biển, 90 ở 1 km, 70 ở 3 km, 54 ở 5 km. Đường cong thoải dần.', 'Graph: pressure 101 kPa at sea level, 90 at 1 km, 70 at 3 km, 54 at 5 km. The curve gets less steep.');
  var altDiff = q('Tấm chắn có mũi tên dài ép từ bên trái, mũi tên ngắn ép từ bên phải.', 'A plate with long arrows pressing from the left and short arrows from the right.');
  var altTorr = q('Ống thuỷ tinh úp trong chậu thuỷ ngân. Cột thuỷ ngân cao 76 cm, phía trên trống. Mũi tên ép xuống mặt chậu.', 'A glass tube upside down in a dish of mercury. The column is 76 cm high with empty space above. Arrows press on the dish.');
  var altColumn = q('Cột không khí đứng trên 1 m² đất, càng gần đất hạt khí càng dày. Cột khí nặng khoảng 10 tấn.', 'A column of air standing on 1 m² of ground, with more particles near the ground. The column has about 10 tonnes of air.');

  KL.registerLesson({
    id: 'p8-air-pressure', version: 1, minutes: 28,
    summary: q('Không khí ép lên con mạnh cỡ nào, sao con không bẹp, và khi hai bên ép lệch nhau thì chuyện gì xảy ra?', 'How hard does air press on you, why are you not crushed, and what happens when the two sides press unequally?'),
    terms: [q('khí quyển', 'atmosphere'), q('áp suất khí quyển', 'atmospheric pressure'), q('chân không', 'vacuum'), q('khí áp kế', 'barometer'), q('chênh lệch áp suất', 'pressure difference'), q('kilôpascal (1 kPa = 1 000 Pa)', 'kilopascal (1 kPa = 1,000 Pa)')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-26', title: q('Áp suất khí quyển là gì? Thí nghiệm úp ly nước', 'What is atmospheric pressure? The upturned glass'), url: 'https://www.youtube.com/watch?v=9Hy2pAl7xcs' },
      { kind: 'video', lang: 'vi', source: 'Nguyễn Hữu Lộc', verified: '2026-12-26', title: q('Áp suất khí quyển, bài giảng lớp 8', 'Atmospheric pressure, a grade 8 lesson'), url: 'https://www.youtube.com/watch?v=JU96MBQcJlI' },
      { kind: 'video', lang: 'en', source: 'WSU Physics Videos', verified: '2026-12-26', title: q('Các thí nghiệm áp suất khí quyển, phần 1 (tiếng Anh)', 'Atmospheric pressure experiments, part 1'), url: 'https://www.youtube.com/watch?v=ZoZ_7wRb8SU' }
    ],
    steps: {
      hook: {
        scenario: q('Năm 1654 ở Đức, một ông thị trưởng úp hai nửa quả cầu đồng rộng 50 cm vào nhau rồi bơm gần hết khí bên trong ra. Mỗi bên 15 con ngựa kéo hết sức mà quả cầu không rời.',
          'Germany, 1654. A mayor put two copper half-balls, 50 cm wide, together and pumped out nearly all the air inside. Fifteen horses on each side pulled hard, yet the ball stayed whole.'),
        figure: { svg: figHook, alt: q('Hai nửa quả cầu đồng áp vào nhau, mỗi bên có một đội 15 con ngựa kéo dây ra xa.', 'Two copper half-balls held together, with a team of 15 horses pulling a rope on each side.') },
        prompt: q('Cái gì giữ hai nửa quả cầu dính vào nhau?', 'What holds the two halves together?'),
        options: [{ text: q('Khoảng trống bên trong hút chặt', 'The empty space inside sucks them in') }, { text: q('Không khí bên ngoài ép vào', 'The air outside presses on them') }, { text: q('Hai mép đồng tự dính nhau', 'The copper edges stick by themselves') }],
        answer: 1,
        reveal: q('Không khí bên ngoài ép mỗi nửa vào nửa kia, có thể tới khoảng 20 000 N, bằng sức nặng của 2 tấn. Bình thường khí bên trong ép ngược ra nên con không nhận thấy. Khoảng trống không hút gì cả.',
          'The air outside presses each half against the other, with up to about 20,000 N, the weight of 2 tonnes. Normally the air inside pushes back, so you never notice. The empty space sucks nothing.')
      },
      explore: {
        intro: q('Có hai trò. **Màng mỏng**: hai ngăn khí ép vào một cái màng, con đoán màng phồng về đâu (kPa là đơn vị áp suất, số càng lớn ép càng mạnh). **Hai nơi**: con đoán áp suất khí quyển ở đâu lớn hơn. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'There are two games. **Thin sheet**: two chambers of air press on a sheet; guess which way it bulges (kPa is a unit of pressure; a larger number means a stronger push). **Two places**: guess where the atmospheric pressure is larger. Only the first guess of each one counts.'),
        widget: 'p8-air-pressure/air-lab',
        tasks: [
          { id: 'p8ap-t1', auto: true, text: q('Trò Màng mỏng: đoán đúng ngay lần đầu 4 màng.', 'Thin sheet: guess 4 sheets right the first time.') },
          { id: 'p8ap-t2', auto: true, text: q('Trò Hai nơi: đoán đúng ngay lần đầu 4 cảnh.', 'Two places: guess 4 scenes right the first time.') },
          { id: 'p8ap-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: khi so hai nơi, con cần biết điều gì và bỏ qua điều gì?', 'Answer for yourself, then tick: to compare two places, what must you know and what can you ignore?') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Áp suất khí quyển từ đâu ra?', 'Where does atmospheric pressure come from?'), items: [
          item(figWeigh, q('Khối lập phương 1 m³ không khí đặt trên cân, nặng 1,2 kg.', 'A cube of 1 m³ of air on a scale; it has a mass of 1.2 kg.'), q('Không khí cũng có khối lượng. Ở gần mặt đất, 1 m³ không khí nặng khoảng 1,2 kg.', 'Air has mass too. Near the ground, 1 m³ of air has a mass of about 1.2 kg.')),
          item(figColumn, altColumn, q('Trên mỗi mét vuông đất có cả một cột khí khoảng 10 tấn. Sức nặng ấy ép xuống gần 100 000 N.', 'Above each square metre stands a column of about 10 tonnes of air. Its weight presses down with nearly 100,000 N.')),
          item(figAll, altAll, q('Hạt khí bay loạn và va vào vật từ khắp nơi. Vì thế không khí ép theo mọi phương, không chỉ ép xuống.', 'Air particles fly about and hit things from everywhere. So air presses in every direction, not only down.'))
        ] },
        { type: 'chain', title: q('Mạnh thế sao con không bẹp?', 'So strong, so why are you not crushed?'), items: [
          item(figNail, q('Ngón tay có móng rộng gần 1 cm², mũi tên ghi 10 N.', 'A finger whose nail is about 1 cm² wide; an arrow marked 10 N.'), q('Riêng cái móng tay của con đã chịu khoảng 10 N, như có quả cân 1 kg đè lên.', 'Your fingernail alone takes about 10 N, as if a 1 kg weight sat on it.')),
          item(figBody, q('Hình người có mũi tên đỏ từ ngoài ép vào và mũi tên xanh từ trong ép ra.', 'A person with red arrows pressing in from outside and blue arrows pushing out from inside.'), q('Khí và chất lỏng trong cơ thể con ép ra mạnh ngang như vậy. Hai bên cân bằng nên con không thấy gì.', 'The gases and liquids in your body push out just as hard. The two sides balance, so you feel nothing.'))
        ] },
        { type: 'callout', kind: 'myth', text: q('Không khí nhẹ nên ép không đáng kể? Sai. 1 m³ khí thì nhẹ, nhưng lớp khí trên đầu con dày hàng chục kilômét.', 'Air is light, so its push hardly counts? No. One cubic metre is light, but the layer above you is tens of kilometres thick.') },
        { type: 'check', question: mc('p8ap-c1', 'explain', q('Không khí phía trên ép xuống mặt bàn rộng 1,5 m² bằng sức nặng của 15 tấn. Vì sao cái bàn không sập?', 'The air above presses on a table top of 1.5 m² with the weight of 15 tonnes. Why does the table not collapse?'), [
          [q('Gỗ cứng nên chịu được 15 tấn', 'Hard wood can bear 15 tonnes'), q('Nếu đặt 15 tấn gạch lên bàn thì sao? Gỗ có chịu nổi không?', 'What if you piled 15 tonnes of bricks on it? Would the wood hold?')],
          [q('Dưới mặt bàn cũng có lực đẩy lên', 'There is an upward push below too'), q('Mặt dưới bàn cũng chạm không khí.', 'The underside touches air as well.'), 1],
          [q('Mặt bàn phẳng nên lực trượt đi hết', 'A flat top lets the force slide off'), q('Lực ép vuông góc với mặt bàn. Mặt phẳng nằm ngang thì lực trượt đi đâu?', 'The force is at right angles to the top. On a level surface, where would it slide?')]
        ], q('Không khí ép theo mọi phương. Lực ép lên từ dưới gần bằng lực ép xuống từ trên, nên bàn chỉ phải đỡ đồ đặt trên nó.', 'Air presses in all directions. The upward push from below nearly equals the downward push from above, so the table only has to hold what is on it.')) },
        { type: 'chain', title: q('Đo bằng một cột chất lỏng', 'Measured with a column of liquid'), items: [
          item(figTorr, altTorr, q('Khoảng năm 1643, Torricelli úp ống thuỷ ngân vào chậu. Cột dừng ở 76 cm, nhờ khí quyển ép lên mặt chậu.', 'Around 1643 Torricelli upturned a tube of mercury in a dish. It stopped at 76 cm, held by the air pressing on the dish.')),
          item(figWater, q('Nhà ba tầng, cạnh đó là cột nước cao 10 m và cột thuỷ ngân thấp dưới 1 m.', 'A three-storey house beside a 10 m column of water and a column of mercury under 1 m.'), q('Nước nhẹ hơn thuỷ ngân gần 14 lần. Vì vậy khí quyển đỡ được cột nước cao khoảng 10 m, bằng nhà ba tầng.', 'Water is almost 14 times less dense than mercury. So the atmosphere can hold up about 10 m of water, a three-storey house.'))
        ] },
        { type: 'chain', title: q('Càng lên cao càng ép yếu', 'The higher you go, the weaker the push'), items: [
          item(figDense, q('Ngọn núi cao 3 km. Hạt khí dày đặc ở gần mặt đất và thưa dần trên cao.', 'A mountain 3 km high. Air particles are crowded near the ground and sparse higher up.'), q('Lên cao thì phần khí phía trên ít đi. Khí gần mặt đất lại bị ép nên đặc hơn khí ở trên.', 'Higher up, less air is left above. And air near the ground is squeezed, so it is denser than air higher up.')),
          item(figGraph, altGraph, q('Đồ thị đi xuống. Con so độ dốc ở đoạn đầu với đoạn cuối xem khác nhau thế nào.', 'The graph goes down. Compare how steep it is at the start and at the end.')),
          item(figWeather, q('Hai khí áp kế ở cùng một nhà. Trời đẹp kim chỉ cao, bão tới gần kim chỉ thấp hơn.', 'Two barometer dials in the same house: a high reading on a fair day, a lower one as a storm comes.'), q('Ở yên một chỗ, áp suất vẫn đổi chút ít theo thời tiết. Khí áp kế tụt nhanh thì có thể sắp có bão.', 'Even in one place, pressure changes a little with the weather. A fast drop may mean a storm is coming.'))
        ] },
        { type: 'chain', title: q('Hai bên lệch nhau thì có lực đẩy', 'Unequal sides give a push'), items: [
          item(figDiff, altDiff, q('Bên nào áp suất lớn hơn thì thắng. Lực đẩy còn lại bằng chênh lệch áp suất nhân với diện tích.', 'The side with the larger pressure wins. The push left over is the pressure difference times the area.')),
          item(figCan, q('Hộp thiếc đủ khí thì nguyên vẹn. Hộp bị bơm bớt khí thì móp, mũi tên từ ngoài ép vào.', 'A tin full of air keeps its shape. A tin with air pumped out is crushed by arrows from outside.'), q('Bơm bớt khí khỏi hộp thiếc, bên trong ép yếu đi. Khí quyển bên ngoài ép móp hộp.', 'Pump some air out of a tin and the inside pushes less. The atmosphere outside crushes it.')),
          item(figCool, q('Hai bình thép kín giống nhau. Bình khí nóng có kim áp suất chỉ cao, bình khí nguội chỉ thấp.', 'Two identical sealed steel tanks. The gauge reads high for hot gas and low for cool gas.'), q('Bình thép kín, không khí nào ra vào được. Khí bên trong nguội đi thì cũng ép yếu đi.', 'In a sealed steel tank no gas gets in or out. When the gas inside cools, it presses less.'))
        ] },
        { type: 'callout', kind: 'myth', text: q('Chân không hút mọi thứ vào? Sai. Chỗ trống không kéo được gì. Khí ở bên kia đẩy vật về phía ấy.', 'Does a vacuum suck things in? No. Empty space pulls on nothing. The air on the other side pushes things that way.') },
        { type: 'check', question: mc('p8ap-c2', 'predict', q('Gói bánh hàn kín ở Nha Trang, sát biển, theo xe lên Đà Lạt cao khoảng 1 500 m. Tới nơi, gói bánh trông thế nào?', 'A snack bag is sealed in Nha Trang, by the sea, and driven up to Da Lat at about 1,500 m. How does it look on arrival?'), [
          [q('Căng hơn lúc ở biển', 'Tighter than by the sea'), q('Khí trong gói ép ra gần như cũ, còn bên ngoài thì khác.', 'The gas inside pushes about as before, but the outside has changed.'), 1],
          [q('Xẹp hơn lúc ở biển', 'Flatter than by the sea'), q('Lên núi, áp suất bên ngoài gói tăng hay giảm?', 'Up the mountain, does the pressure outside the bag rise or fall?')],
          [q('Y hệt lúc ở biển', 'Just as by the sea'), q('Gói kín nên khí bên trong không đổi. Còn khí bên ngoài thì sao?', 'The bag is sealed, so the gas inside is the same. What about the air outside?')]
        ], q('Lên cao, khí quyển ép vào gói yếu đi. Khí hàn kín bên trong thắng nên đẩy vỏ gói phồng ra.', 'Higher up, the atmosphere presses less on the bag. The gas sealed inside wins and pushes the bag outwards.')) },
        { type: 'callout', kind: 'warning', text: q('Con không đun hay hút khí khỏi chai, lon, lọ đậy kín vì có thể nổ, vỡ. Thuỷ ngân rất độc, con chỉ xem qua hình.', 'Never heat sealed bottles, cans or jars, or pump air out of them: they can burst. Mercury is very toxic; look at it in pictures only.') },
        { type: 'callout', kind: 'model', text: q('Bài này lấy tròn 100 000 Pa cho dễ tính. Ở mặt biển, mức trung bình là khoảng 101 300 Pa, tức 101 kPa.', 'This lesson rounds to 100,000 Pa for easy sums. The average at sea level is about 101,300 Pa, or 101 kPa.') }
      ] },
      summary: {
        figure: { svg: figSummary, alt: q('Không khí có trọng lượng nên ép mọi vật từ mọi phía. Dưới thấp ép mạnh, lên cao ép yếu. Hai bên ép lệch nhau thì vật bị đẩy về phía ép yếu hơn.', 'Air has weight, so it presses on everything from all sides: strongly low down, weakly high up. When two sides differ, things are pushed towards the weaker side.') },
        keyPoints: [
          item(figColumn, altColumn, q('Khí quyển ép gần 100 000 N lên mỗi mét vuông.', 'The atmosphere presses nearly 100,000 N on each square metre.')),
          item(figAll, altAll, q('Không khí ép lên mọi vật theo mọi phương.', 'Air presses on everything in every direction.')),
          item(figTorr, altTorr, q('Khí quyển đỡ được 76 cm thuỷ ngân.', 'The atmosphere holds up 76 cm of mercury.')),
          item(figGraph, altGraph, q('Càng lên cao, áp suất khí quyển càng nhỏ.', 'The higher you go, the smaller the pressure.')),
          item(figDiff, altDiff, q('Vật bị đẩy về phía có áp suất nhỏ hơn.', 'Things are pushed towards the smaller pressure.'))
        ],
        links: [
          { lesson: 'p8-fluid-pressure', note: q('Con đã biết chất lỏng ép theo mọi phương, càng sâu càng mạnh. Không khí cũng vậy, và con đang sống ở đáy.', 'You know that liquids press in every direction, more so the deeper you go. Air does the same, and you live at the bottom of it.') },
          { lesson: 'p8-pressure', note: q('Từ p = F/S con tính được lực F = p · S. Diện tích càng rộng, lực của không khí càng lớn.', 'From p = F/S you get the force F = p · S. The wider the area, the larger the force of the air.') }
        ]
      },
      practice: { questions: [
        { id: 'p8ap-p1', type: 'numeric', kind: 'connect',
          prompt: q('Ở bài áp suất con đã học p = F/S. Nóc thùng xe tải rộng 12 m², mỗi mét vuông bị không khí ép 100 000 N. Lực ép xuống nóc bằng sức nặng của bao nhiêu con voi, mỗi con 40 000 N?', 'You know p = F/S from the pressure lesson. A truck roof is 12 m² and air presses 100,000 N on each square metre. The downward force equals the weight of how many elephants of 40,000 N each?'),
          answer: 30, tolerance: 0, unit: q('con voi', 'elephants'),
          wrongFeedback: q('Con làm hai bước. Cả nóc xe chịu bao nhiêu niutơn? Số ấy gấp mấy lần sức nặng một con voi?', 'Take two steps. How many newtons act on the whole roof? How many times one elephant is that?'),
          commonErrors: [
            { value: 2.5, feedback: q('Đây mới là số voi trên 1 m². Nóc xe rộng bao nhiêu mét vuông?', 'That is only for 1 m². How many square metres is the roof?') },
            { value: 3, feedback: q('Con đếm lại các số 0 khi nhân và khi chia.', 'Count the zeros again when you multiply and divide.') },
            { value: 1200000, feedback: q('Đây là lực, tính bằng niutơn. Đề hỏi số con voi.', 'This is the force in newtons. The question asks for elephants.') }
          ],
          explain: q('F = p · S = 100 000 · 12 = 1 200 000 N. Chia cho 40 000 được 30. Nóc xe không sập vì không khí trong thùng cũng ép lên gần bằng thế.', 'F = p · S = 100,000 · 12 = 1,200,000 N. Divide by 40,000 to get 30. The roof holds because the air inside the truck pushes up almost as hard.'),
          figure: { svg: figTruck, alt: q('Xe tải thùng kín, nóc thùng ghi 12 m².', 'A box truck; its roof is marked 12 m².') } },
        mc('p8ap-p2', 'find-error', q('Ống có đáy 1 cm² giữ cột thuỷ ngân 76 cm. Nam đoán ống đáy 2 cm² chỉ giữ được 38 cm: “Khí quyển chỉ đỡ nổi từng ấy thuỷ ngân.” Nam quên điều gì?', 'A tube with a 1 cm² base holds 76 cm of mercury. Nam guesses that a 2 cm² tube holds only 38 cm: “The air can support only so much mercury.” What did Nam forget?'), [
          [q('Ống rộng có khoảng trống lớn hơn', 'A wide tube has more empty space'), q('Khoảng trống không kéo cột lên. Vậy cái gì đỡ cột?', 'Empty space does not pull the column up. What does hold it?')],
          [q('Thuỷ ngân nặng hơn nước rất nhiều', 'Mercury is much denser than water'), q('Cả hai ống đều chứa thuỷ ngân. Điều này có làm hai ống khác nhau không?', 'Both tubes hold mercury. Does this make the two tubes different?')],
          [q('Đáy rộng gấp đôi thì lực đỡ gấp đôi', 'Twice the base gives twice the force'), q('Cột nặng gấp đôi, lực đỡ cũng tăng theo.', 'The column is twice as heavy, and the support grows with it.'), 1]
        ], q('Áp suất như nhau nhưng lực F = p · S tăng theo diện tích. Ống rộng gấp đôi đỡ được lượng thuỷ ngân gấp đôi, nên cột vẫn cao 76 cm.', 'The pressure is the same, but the force F = p · S grows with the area. A tube twice as wide holds twice the mercury, so the column is still 76 cm high.'),
          { svg: figTubes, alt: q('Hai ống úp trong chậu thuỷ ngân. Ống đáy 1 cm² có cột cao 76 cm. Ống đáy 2 cm² chưa biết cột cao bao nhiêu.', 'Two tubes upturned in a dish of mercury. The 1 cm² tube has a 76 cm column. The height in the 2 cm² tube is not known.') }),
        mc('p8ap-p3', 'predict', q('Ở mặt biển áp suất là 101 kPa, ở độ cao 2 km còn 79 kPa. Huy nghĩ cứ 2 km lại giảm 22 kPa nên ở 8 km còn 13 kPa. Số đo thật ở 8 km thế nào?', 'The pressure is 101 kPa at sea level and 79 kPa at 2 km. Huy thinks it falls 22 kPa every 2 km, leaving 13 kPa at 8 km. What is the real value at 8 km?'), [
          [q('Lớn hơn 13 kPa', 'More than 13 kPa'), q('Khí trên cao loãng hơn nên mỗi 2 km sau giảm ít hơn.', 'Air is thinner higher up, so each later 2 km takes away less.'), 1],
          [q('Đúng bằng 13 kPa', 'Exactly 13 kPa'), q('Muốn giảm đều như Huy nghĩ thì khí phải đặc như nhau ở mọi độ cao.', 'For a steady fall, the air would have to be equally dense at every height.')],
          [q('Nhỏ hơn 13 kPa', 'Less than 13 kPa'), q('Khi đó mỗi 2 km sau phải mất nhiều khí hơn 2 km đầu. Khí ở đâu đặc hơn?', 'Then each later 2 km would hold more air than the first. Where is air denser?')]
        ], q('Hai kilômét đầu có khí đặc nhất nên áp suất giảm nhiều nhất. Càng lên cao càng giảm chậm. Ở 8 km, áp suất thật khoảng 36 kPa.', 'The first two kilometres hold the densest air, so the drop is largest there. Higher up it falls more slowly. At 8 km the real pressure is about 36 kPa.'),
          { svg: figLine, alt: q('Đồ thị có hai điểm đo: 101 kPa ở mặt biển, 79 kPa ở 2 km. Đường thẳng nét đứt của Huy đi xuống 13 kPa ở 8 km.', 'Graph with two measured points: 101 kPa at sea level and 79 kPa at 2 km. Huy\'s dashed straight line goes down to 13 kPa at 8 km.') }),
        mc('p8ap-p4', 'real-world', q('Nhà bác Ba có giếng, mặt nước thấp hơn mặt đất 15 m. Máy bơm đặt trên miệng giếng, hút hoài mà nước không lên tới nơi. Thợ nên làm gì?', 'In Mr Ba\'s well the water lies 15 m below the ground. The pump stands at the top and sucks and sucks, but the water never arrives. What should the plumber do?'), [
          [q('Thay máy hút mạnh gấp đôi', 'Fit a pump that sucks twice as hard'), q('Máy hút tốt nhất cũng chỉ lấy hết khí trong ống. Khi đó cái gì đẩy nước lên?', 'Even the best pump can only empty the pipe of air. What pushes the water up then?')],
          [q('Thả bơm chìm xuống dưới nước', 'Lower a pump into the water'), q('Bơm ở dưới đẩy nước lên, không nhờ khí quyển nữa.', 'From below, the pump pushes and no longer relies on the atmosphere.'), 1],
          [q('Thay ống hút to rộng gấp đôi', 'Fit a pipe twice as wide'), q('Ống to thì chứa nhiều nước hơn. Độ cao mà khí quyển đỡ được có đổi không?', 'A wide pipe holds more water. Does the height the atmosphere can support change?')]
        ], q('Máy hút chỉ bớt khí trong ống, còn khí quyển đẩy nước lên. Khí quyển đẩy được chừng 10 m, thực tế khoảng 8 m. Giếng sâu hơn thì phải đẩy từ dưới.', 'A suction pump only removes air from the pipe; the atmosphere pushes the water. It manages about 10 m, in practice about 8 m. A deeper well needs a push from below.'),
          { svg: figWell, alt: q('Giếng có mặt nước sâu 15 m dưới mặt đất. Máy bơm trên mặt đất nối với ống thả xuống nước.', 'A well with water 15 m below ground. A pump at the top is joined to a pipe that reaches the water.') }),
        { id: 'p8ap-p5', type: 'numeric', kind: 'compute',
          prompt: q('Giả sử máy bay đang bay cao. Trong khoang có áp suất 80 000 Pa, ngoài trời chỉ còn 30 000 Pa. Cửa sổ rộng 0,1 m². Tính cả hai bên, cửa sổ bị đẩy ra ngoài với lực bao nhiêu?', 'Suppose a plane is flying high. The cabin pressure is 80,000 Pa and outside it is only 30,000 Pa. A window has an area of 0.1 m². With both sides counted, what force pushes the window outwards?'),
          answer: 5000, tolerance: 0, unit: q('N', 'N'),
          wrongFeedback: q('Không khí ngoài trời ép ngược lại vào cửa sổ. Con tìm phần áp suất còn dư trước, rồi mới tính lực.', 'The outside air presses back on the window. First find the pressure left over, then the force.'),
          commonErrors: [
            { value: 8000, feedback: q('Con mới tính phía trong. Phía ngoài có ép lại không?', 'You counted only the inside. Does the outside press back?') },
            { value: 11000, feedback: q('Hai bên ép ngược chiều nhau. Có cộng lại được không?', 'The two sides press in opposite directions. Can you add them?') },
            { value: 500000, feedback: q('Con xem lại phép tính với diện tích 0,1 m².', 'Check how you used the area of 0.1 m².') }
          ],
          explain: q('Chênh lệch là 80 000 − 30 000 = 50 000 Pa. Lực F = 50 000 · 0,1 = 5 000 N, như sức nặng của nửa tấn. Vì vậy kính máy bay rất dày.', 'The difference is 80,000 − 30,000 = 50,000 Pa. The force is F = 50,000 · 0.1 = 5,000 N, the weight of half a tonne. That is why plane windows are so thick.'),
          figure: { svg: figWindow, alt: q('Cửa sổ máy bay nhìn từ cạnh. Trong khoang 80 000 Pa, ngoài trời 30 000 Pa.', 'A plane window seen from the side. Cabin 80,000 Pa, outside 30,000 Pa.') } },
        mc('p8ap-p6', 'what-if', q('Gói gạo hút chân không cứng như viên gạch. Nếu lấy kim chọc một lỗ nhỏ trên vỏ gói thì chuyện gì xảy ra?', 'A vacuum pack of rice is as hard as a brick. What happens if you prick a small hole in the pack with a needle?'), [
          [q('Khí thoát ra, gói cứng thêm', 'Air leaves and it gets harder'), q('Trong gói gần như không còn khí. Khí sẽ chạy từ chỗ ép mạnh hay ép yếu?', 'There is almost no air inside. Does air flow from the strong side or the weak side?')],
          [q('Lỗ quá nhỏ, gói vẫn cứng', 'The hole is tiny; it stays hard'), q('Lỗ nhỏ thì khí đi chậm. Nhưng khí có dừng lại không?', 'Through a small hole air moves slowly. But does it stop?')],
          [q('Khí chui vào, gói mềm ra', 'Air enters and it turns soft'), q('Bên trong ép ngang bên ngoài nên vỏ gói hết siết.', 'Inside and outside now press equally, so the pack lets go.'), 1]
        ], q('Lúc đầu khí quyển ép chặt vỏ gói vào các hạt gạo. Có lỗ, khí ngoài chui vào cho tới khi hai bên bằng nhau. Không còn chênh lệch, hạt gạo lại xê dịch được.', 'At first the atmosphere squeezes the pack around the grains. Through the hole, air flows in until both sides are equal. With no difference left, the grains can move again.'),
          { svg: figRice, alt: q('Gói gạo hút chân không hình viên gạch, một cây kim đang chĩa vào cạnh gói.', 'A brick-shaped vacuum pack of rice with a needle pointing at its side.') })
      ] },
      apply: {
        intro: q('Giờ con dùng áp suất khí quyển để đưa ra lời khuyên.', 'Now use atmospheric pressure to give advice.'),
        questions: [
          mc('p8ap-a1', 'real-world', q('Máy đo độ cao của nhóm leo núi thật ra đo áp suất khí quyển. Tối, ở trại, máy chỉ 1 500 m, đúng với bản đồ. Sáng dậy vẫn ở trại, máy chỉ 1 560 m. Nên làm gì trước khi đi tiếp?', 'A climbing team\'s altimeter really measures atmospheric pressure. In the evening it shows 1,500 m at camp, as on the map. Next morning, still at camp, it shows 1,560 m. What should they do before moving on?'), [
            [q('Chỉnh máy lại về 1 500 m', 'Set it back to 1,500 m'), q('Trại không nhúc nhích, chỉ có thời tiết đổi.', 'The camp did not move; only the weather changed.'), 1],
            [q('Tin máy, sửa lại bản đồ', 'Trust it and correct the map'), q('Trại có thể cao thêm 60 m sau một đêm không? Còn gì làm áp suất đổi?', 'Can a camp rise 60 m overnight? What else changes the pressure?')],
            [q('Bỏ máy lại vì đã hỏng', 'Leave it behind as broken'), q('Máy đo áp suất. Áp suất ở trại có thể đổi thật không?', 'It measures pressure. Could the pressure at camp really have changed?')]
          ], q('Qua đêm áp suất ở trại giảm một chút, máy tưởng là đã lên cao. Chỉnh lại ở nơi biết chắc độ cao thì dùng tiếp được. Áp suất giảm nhiều thì nhớ xem dự báo thời tiết.', 'The pressure at camp fell a little overnight, and the device took it for a climb. Reset at a known height, it works again. If the pressure keeps falling, check the forecast.'),
            { svg: figCamp, alt: q('Lều trại trên núi. Buổi tối máy chỉ 1 500 m, buổi sáng chỉ 1 560 m.', 'A tent on a mountain. The device shows 1,500 m in the evening and 1,560 m in the morning.') }),
          mc('p8ap-a2', 'real-world', q('Mẹ tráng chai nhựa bằng nước ấm, đổ hết nước rồi vặn kín nắp ngay. Lát sau thân chai móp vào. Lần sau nên làm gì để chai khỏi móp?', 'Mum rinses a plastic bottle with warm water, empties it and screws the cap on at once. Later the bottle is dented. What should she do next time?'), [
            [q('Vặn nắp thật chặt lúc còn ấm', 'Screw the cap on tighter while warm'), q('Nắp càng kín thì khí ngoài có vào bù được không?', 'With a tighter cap, can outside air get in to make up for it?')],
            [q('Tráng chai bằng nước nóng hơn', 'Rinse it with hotter water'), q('Khí lúc đậy nắp nóng hơn thì khi nguội, áp suất tụt ít hay nhiều hơn?', 'If the gas starts hotter, does its pressure drop less or more on cooling?')],
            [q('Để chai nguội rồi mới vặn nắp', 'Let it cool, then put the cap on'), q('Khi nguội mà nắp còn mở, khí ngoài vào bù được.', 'While it cools with the cap off, outside air can enter.'), 1]
          ], q('Khí ấm bị nhốt trong chai, nguội đi thì ép yếu hơn khí quyển, nên thân chai bị ép móp. Để mở nắp cho nguội thì hai bên luôn bằng nhau.', 'Warm gas trapped in the bottle presses less than the atmosphere once it cools, so the bottle is squeezed in. If it cools with the cap off, both sides stay equal.'),
            { svg: figBottles, alt: q('Bên trái: chai nhựa vừa vặn nắp, còn nguyên dáng. Bên phải: lát sau thân chai móp vào.', 'Left: a plastic bottle just closed, in its normal shape. Right: later, its sides are dented.') }),
          { id: 'p8ap-a3', type: 'open', kind: 'explain',
            prompt: q('Lọ mứt được đậy nắp lúc còn nóng. Lọ A có giữa nắp lõm xuống, lọ B chưa mở mà giữa nắp phồng lên. Con giải thích nắp lọ A và cho biết nên làm gì với lọ B.', 'Jam jars are closed while hot. The middle of lid A dips in. Jar B has never been opened, yet its lid bulges up. Explain lid A and say what to do with jar B.'),
            points: [
              q('Lọ A: khí bên trong nguội đi nên ép yếu hơn khí quyển.', 'Jar A: the gas inside cooled, so it presses less than the atmosphere.'),
              q('Khí quyển ép nắp lọ A lõm xuống và giữ nắp chặt.', 'The atmosphere presses lid A in and holds it tight.'),
              q('Lọ B: bên trong ép mạnh hơn, có thể mứt đã hỏng. Không nếm, không ăn, báo người lớn.', 'Jar B: the inside presses harder, so the jam may be spoiled. Do not taste or eat it; tell an adult.')
            ],
            model: q('Lọ A đậy lúc nóng, khí bên trong nguội đi nên ép yếu hơn. Khí quyển ép nắp lõm xuống, nắp dính chặt. Nắp lọ B phồng nghĩa là bên trong ép mạnh hơn bên ngoài, có thể do vi khuẩn sinh khí. Không nếm thử, đưa người lớn bỏ đi.', 'Jar A was closed hot; the gas inside cooled and presses less. The atmosphere pushes the lid in and holds it tight. The bulging lid B means the inside presses harder than the outside, perhaps because germs made gas. Do not taste it; give it to an adult to throw away.'),
            explain: q('Nắp lõm chỉ cho biết lọ còn kín, chưa chắc mứt còn tốt. Vẫn phải xem hạn dùng.', 'A dipped lid only shows that the jar is still sealed, not that the jam is good. Check the date as well.'),
            figure: { svg: figJars, alt: q('Lọ mứt A có giữa nắp lõm xuống. Lọ mứt B có giữa nắp phồng lên.', 'Jam jar A with the middle of its lid dipping in. Jam jar B with the middle of its lid bulging up.') } }
        ],
        mission: q('Con lấy một chai nhựa mỏng đã uống hết nước, vặn kín nắp ở trong phòng rồi để vào ngăn mát tủ lạnh một giờ. Trước khi mở tủ, con vẽ hình cái chai mà con đoán. Sau đó mở nắp và lắng nghe.', 'Take an empty thin plastic water bottle, close it tightly in the room and leave it in the fridge (not the freezer) for an hour. Before you look, draw the bottle you expect. Then open the cap and listen.')
      },
      review: { cards: [
        { id: 'p8ap-r1', front: q('Áp suất khí quyển do đâu mà có, và ép theo phương nào?', 'What causes atmospheric pressure, and which way does it act?'), back: q('Không khí quanh Trái Đất có trọng lượng nên ép lên mọi vật, theo mọi phương.', 'The air around the Earth has weight, so it presses on everything, in every direction.') },
        { id: 'p8ap-r2', front: q('Ở mặt biển, áp suất khí quyển lớn cỡ nào?', 'How large is atmospheric pressure at sea level?'), back: q('Khoảng 100 000 Pa, tức 100 000 N lên mỗi mét vuông. Nó đỡ được cột thuỷ ngân 76 cm.', 'About 100,000 Pa, that is 100,000 N on each square metre. It holds up 76 cm of mercury.') },
        { id: 'p8ap-r3', front: q('Lên cao thì áp suất khí quyển đổi thế nào? Vì sao?', 'How does atmospheric pressure change as you go up? Why?'), back: q('Nhỏ dần, vì phần không khí phía trên ít đi. Gần mặt đất nó giảm nhanh nhất.', 'It gets smaller because less air is left above. It falls fastest near the ground.') },
        { id: 'p8ap-r4', front: q('Hai bên một vật có áp suất khác nhau thì sao?', 'What if the pressure differs on the two sides of an object?'), back: q('Vật bị đẩy về phía áp suất nhỏ hơn. Lực đẩy bằng chênh lệch áp suất nhân với diện tích.', 'It is pushed towards the smaller pressure. The force is the pressure difference times the area.') },
        { id: 'p8ap-r5', front: q('Vì sao nói “chân không hút” là sai?', 'Why is it wrong to say “a vacuum sucks”?'), back: q('Chỗ trống không kéo được gì. Không khí ở phía bên kia đẩy vật vào.', 'Empty space cannot pull. The air on the other side pushes things in.') }
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
