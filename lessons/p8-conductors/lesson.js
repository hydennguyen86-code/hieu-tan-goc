/* KHTN 8, Chương V, Bài 21: dòng điện, nguồn điện, vật dẫn điện và vật cách điện.
 * Scope, terms and order checked against the grade-8 topic; no text, exercise or number set copied. All pictures are our own SVG.
 * Sources, read 2026-12-26:
 * - Drift speed of electrons in copper (2 mm wire, 1 A: about 0.023 mm each second), much slower than their random motion:
 *   https://en.wikipedia.org/wiki/Drift_velocity
 * - Conductivity of copper, graphite, drinking water, deionised water, glass, dry wood, plastics; distilled water "almost an insulator":
 *   https://en.wikipedia.org/wiki/Electrical_resistivity_and_conductivity ; https://en.wikipedia.org/wiki/Purified_water
 * - Solid ionic compounds insulate, dissolved ones conduct: https://en.wikipedia.org/wiki/Ionic_compound
 * - No perfect insulator, breakdown voltage, wet or dirty surfaces leak, sheds keep the underside dry and lengthen the surface path:
 *   https://en.wikipedia.org/wiki/Insulator_(electricity)
 * - A battery turns chemical energy into electrical energy, electrons go round from the − to the + pole; charging reverses the change in rechargeable
 *   cells only; charging a single-use cell can make it burst; over-discharged cells can leak: https://en.wikipedia.org/wiki/Electric_battery
 * - Old and new cells together: the old one is over-discharged and may leak: Consumer Council (Hong Kong),
 *   https://www.consumer.org.hk/en/press-release/526-battery-AA-AAA
 * - Adapter: same voltage, current rating at least as large: https://en.wikipedia.org/wiki/AC_adapter ; same polarity, centre-plus symbol:
 *   https://en.wikipedia.org/wiki/Polarity_symbols
 * - Kite caught on a power line: no climbing, no pole, call the power company (Điện lực Hương Sơn, 17/06/2022):
 *   https://baohatinh.vn/tha-dieu-gan-duong-day-dien-thu-vui-tiem-an-nguy-co-tai-nan-post233260.html
 * - Lithium-ion batteries: not on an escape route, nothing covering them, away from things that burn, stop using a hot or swollen one, get out and
 *   call the fire service if it smokes: Scottish Fire and Rescue Service, https://www.firescotland.gov.uk/at-home/lithium-ion-batteries ;
 *   never touch a swollen one: Northern Territory Police, Fire & Emergency Services, https://pfes.nt.gov.au/node/41924
 * - Swallowed button cell: emergency care at once even with no symptoms, do not make the child vomit: National Capital Poison Center,
 *   https://www.poison.org/battery/guideline ; U.S. Consumer Product Safety Commission,
 *   https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Button-Cell-Coin-Battery-Information-Center
 *   (both allow honey on the way for a child over 12 months; the lesson leaves food and drink to medical staff).
 * The drift speed in p1 and the device ratings are invented round numbers ("giả sử"). */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;
  var S = KL.svg, D = KL.widgets['p8-conductors/carrier-lab'].model.draw;
  var line = D.line, rect = D.rect, dot = D.dot, lab = D.lab, sign = D.sign, cell = D.cell, lamp = D.lamp, arrow = S.arrow, card = S.card;
  var INK = '#334155', RED = '#b91c1c', BLUE = '#0369a1', GREY = '#64748b', GREEN = '#0f766e', COPPER = '#c2410c';
  function q(vi, en) { return { vi: vi, en: en }; }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function item(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }
  function each(xs, f) { return xs.map(f).join(''); }
  /** A stretch of copper wire drawn thick enough to look inside. */
  function tube(x, y, w, h) { return rect(x, y, w, h, '#fed7aa', COPPER, 10); }
  function cross(x, y) { return line('M' + (x - 13) + ',' + (y - 13) + ' l26,26 M' + (x + 13) + ',' + (y - 13) + ' l-26,26', RED, 6); }
  function tick(x, y) { return line('M' + (x - 13) + ',' + y + ' l9,11 l18,-22', GREEN, 6); }
  function flash(x, y) { return '<path d="M' + x + ',' + y + ' l-16,30 h13 l-8,26 l26,-36 h-14 l10,-20 Z" fill="#facc15" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function drop(x, y, k) { return '<path d="M' + x + ',' + (y - 16 * k) + ' C' + (x + 4 * k) + ',' + (y - 6 * k) + ' ' + (x + 10 * k) + ',' + y + ' ' + (x + 10 * k) + ',' + (y + 5 * k) + ' A' + 10 * k + ',' + 10 * k + ' 0 1 1 ' + (x - 10 * k) + ',' + (y + 5 * k) + ' C' + (x - 10 * k) + ',' + y + ' ' + (x - 4 * k) + ',' + (y - 6 * k) + ' ' + x + ',' + (y - 16 * k) + ' Z" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="2.5"/>'; }
  function phone(x, y, swollen) { return swollen ? '<path d="M' + x + ',' + y + ' q36,-26 72,0 v12 h-72 Z" fill="#475569" stroke="' + INK + '" stroke-width="2.5"/>' : rect(x, y, 72, 12, '#475569', INK, 4); }

  /* ---------- hook ---------- */
  var figHook = card(rect(24, 118, 84, 54, '#fde68a', INK, 8) + cell(66, 145) + line('M108,132 H150 M194,132 H346 V86 M108,158 H376 V72 H363', COPPER, 5) + line('M150,132 L188,114', INK, 6) + dot(150, 132, 5, '#ffffff') + dot(194, 132, 5, '#ffffff') +
    lamp(346, 72, false) + lab(66, 82, 'Bộ pin', 'Battery') + lab(172, 74, 'Công tắc', 'Switch') + arrow(210, 196, 118, 196, GREY, 3) + arrow(210, 196, 372, 196, GREY, 3) + same(246, 222, '5 m'), 236);

  /* ---------- copper and plastic ---------- */
  var figCable = card(D.cable(24, 104, 352, 70) + arrow(56, 62, 56, 92, COPPER, 3) + arrow(200, 154, 200, 124, '#15803d', 3) + lab(76, 28, 'Lõi đồng', 'Copper core', COPPER) + lab(200, 180, 'Vỏ nhựa', 'Plastic cover', '#15803d'), 216);
  var SPOTS = [[52, 62], [102, 62], [152, 62], [52, 112], [102, 112], [152, 112]];
  function atoms(dx, fill, held) { return each(SPOTS, function (p) { return dot(p[0] + dx, p[1], held ? 20 : 13, held ? 'none' : fill, held ? GREY : COPPER) + (held ? dot(p[0] + dx, p[1], 8, fill, GREY) + sign(p[0] + dx + 14, p[1] - 14, false, 6) : ''); }); }
  var figFree = card(rect(20, 30, 164, 114, '#fff7ed', COPPER, 10) + atoms(0, '#fdba74', false) + each([[77, 48], [128, 74], [30, 88], [78, 90], [126, 128], [172, 92], [78, 132]], function (p) { return sign(p[0], p[1], false, 7); }) +
    rect(216, 30, 164, 114, '#f0fdf4', '#15803d', 10) + atoms(196, '#86efac', true) + lab(102, 176, 'Đồng', 'Copper', COPPER) + lab(298, 176, 'Nhựa', 'Plastic', '#15803d'), 212);
  function flow(xs, y) { return each(xs, function (x) { return sign(x, y) + arrow(x + 15, y, x + 42, y, BLUE, 3); }); }
  var figFlow = card(tube(30, 40, 340, 96) + flow([56, 136, 216, 296], 66) + flow([84, 164, 244], 110) + lab(200, 168, 'Cùng một hướng', 'All one way', BLUE), 204);
  var RANDOM = [[70, 66, 140], [130, 108, 20], [180, 62, 250], [236, 112, 190], [290, 66, 75], [336, 106, 310]];
  var figRandom = card(tube(30, 30, 340, 116) + each(RANDOM, function (r) { var c = Math.cos(r[2] * Math.PI / 180), s = Math.sin(r[2] * Math.PI / 180); return sign(r[0], r[1], false, 9) + arrow(r[0] + 13 * c, r[1] + 13 * s, +(r[0] + 34 * c).toFixed(1), +(r[1] + 34 * s).toFixed(1), BLUE, 3); }), 176);

  /* ---------- light at once ---------- */
  function ring(n, f) { var out = ''; for (var i = 0; i < n; i++) { var p = 616 * i / n, x, y; if (p < 200) { x = 100 + p; y = 40; } else if (p < 308) { x = 300; y = 40 + p - 200; } else if (p < 508) { x = 300 - (p - 308); y = 148; } else { x = 100; y = 148 - (p - 508); } out += f(x, y); } return out; }
  var figRing = card(line('M100,40 H300 V148 H100 Z', '#fed7aa', 26) + line('M100,40 H300 V148 H100 Z', COPPER, 2) + ring(22, function (x, y) { return Math.abs(x - 200) < 50 && y === 148 || x === 300 && Math.abs(y - 94) < 28 ? '' : sign(+x.toFixed(1), +y.toFixed(1), false, 8); }) +
    cell(200, 148, true) + lamp(300, 94, true) + arrow(210, 76, 150, 76, BLUE, 4) + arrow(150, 112, 210, 112, BLUE, 4), 184);
  var figCrawl = card(tube(20, 40, 360, 60) + dot(300, 70, 46, '#fef9c3', '#d97706') + line('M262,96 L284,56 L300,88 L316,56 L338,96', '#d97706', 4) + sign(48, 70) + each([240, 300, 360], function (x) { return sign(x, 70, false, 9); }) + arrow(64, 70, 84, 70, BLUE, 3) +
    lab(76, 144, 'Hạt ở xa', 'Far away', BLUE) + lab(296, 144, 'Hạt trong đèn', 'Inside the lamp', BLUE), 180);
  var figKeep = card(tube(16, 60, 120, 52) + tube(264, 60, 120, 52) + dot(200, 86, 46, '#fef9c3', '#d97706') + line('M136,86 H160 L176,64 L200,108 L224,64 L240,86 H264', '#d97706', 4) + each([36, 76, 116, 284, 324, 364], function (x) { return sign(x, 86); }) +
    arrow(52, 134, 104, 134, BLUE, 4) + arrow(300, 134, 352, 134, BLUE, 4) + lab(200, 162, 'Ánh sáng, nhiệt', 'Light, heat', '#b45309'), 198);

  /* ---------- conductors, insulators, limits ---------- */
  function glass(x, y, w, h, fill) { return rect(x + 3, y + h * 0.4, w - 6, h * 0.6 - 3, fill, fill, 4) + line('M' + x + ',' + y + ' V' + (y + h) + ' H' + (x + w) + ' V' + y, INK, 3); }
  var figCond = card(D.key(24, 52) + rect(252, 44, 122, 16, '#fde68a', INK, 2) + '<path d="M252,44 L226,52 L252,60 Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="2.5"/><path d="M236,49 L222,52 L236,55 Z" fill="#334155"/>' + lab(112, 98, 'Kim loại', 'Metal') + lab(300, 88, 'Ruột bút chì', 'Pencil lead') +
    line('M50,134 l40,6 l36,-8 l34,8 v44 l-38,-6 l-34,8 l-38,-8 Z', GREY, 3) + glass(270, 126, 60, 64, '#bfdbfe') + lab(104, 214, 'Lá nhôm', 'Foil') + lab(300, 214, 'Nước muối', 'Salty water'), 250);
  var figIns = card(rect(24, 42, 150, 26, '#86efac', '#15803d', 3) + line('M44,42 v10 M64,42 v10 M84,42 v10 M104,42 v10 M124,42 v10 M144,42 v10', '#15803d', 2.5) + '<path d="M250,30 H332 L320,74 H262 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="2.5"/>' + line('M331,38 q24,4 -6,24', INK, 3) + lab(98, 98, 'Nhựa', 'Plastic') + lab(292, 104, 'Sứ', 'Porcelain') +
    line('M36,166 L160,150 M112,156 L134,140', '#a16207', 9) + '<ellipse cx="292" cy="162" rx="46" ry="26" fill="#334155"/><ellipse cx="292" cy="162" rx="22" ry="11" fill="#f8fafc"/>' + lab(98, 214, 'Gỗ khô', 'Dry wood') + lab(292, 218, 'Cao su', 'Rubber'), 254);
  var figTap = card(line('M20,40 H120 V62', GREY, 16) + line('M70,40 V18 M50,16 H90', GREY, 8) + drop(120, 96, 1.1) + dot(268, 100, 82, '#dbeafe', BLUE) + line('M136,96 L186,82 M134,106 L188,122', BLUE, 2.5) +
    sign(232, 66) + sign(290, 58, true) + sign(320, 108) + sign(240, 128, true) + sign(282, 146) + lab(96, 156, 'Nước máy', 'Tap water', BLUE), 196);
  function piece(x) { return line('M' + x + ',72 h100', COPPER, 9) + rect(x + 10, 56, 80, 32, '#86efac', '#15803d', 7); }
  var figLimit = card(piece(18) + piece(150) + piece(282) + drop(68, 36, 0.9) + line('M34,92 q8,7 16,0 q8,7 16,0 q8,7 16,0 q8,7 16,0', BLUE, 4) + line('M198,54 l8,10 l-10,8 l8,10 l-4,8', INK, 4) + flash(336, 4) +
    lab(68, 124, 'Ẩm', 'Damp') + lab(200, 124, 'Nứt', 'Cracked') + lab(322, 124, 'Cao áp', 'High voltage'), 160);

  /* ---------- sources ---------- */
  var figSources = card(cell(70, 58) + lab(70, 102, 'Pin', 'Cell') + rect(130, 38, 92, 48, '#cbd5e1', INK, 5) + rect(142, 28, 16, 10, '#fecaca', RED, 2) + rect(194, 28, 16, 10, '#bae6fd', BLUE, 2) + lab(176, 112, 'Acquy', 'Car battery') +
    '<path d="M290,84 L306,34 H374 L364,84 Z" fill="#1d4ed8" stroke="' + INK + '" stroke-width="2.5"/>' + line('M328,34 L320,84 M351,34 L343,84 M298,59 H369', '#dbeafe', 2.5) + lab(308, 114, 'Pin mặt trời', 'Solar panel') +
    line('M86,210 V168', INK, 6) + dot(86, 168, 5, '#ffffff') + line('M86,162 V142 M92,171 L112,182 M80,171 L60,182', GREEN, 7) + lab(90, 234, 'Máy phát gió', 'Wind generator') + rect(258, 142, 66, 58, '#ffffff', INK, 8) + dot(278, 171, 6, INK) + dot(304, 171, 6, INK) + lab(292, 234, 'Ổ điện', 'Wall socket'), 270);
  var figCell = card(lab(190, 28, 'Chất biến đổi', 'Substances change', GREEN) + '<g transform="translate(0 20)">' + rect(40, 44, 300, 104, '#fef3c7', INK, 14) + rect(340, 76, 18, 40, '#cbd5e1', INK, 3) + rect(48, 52, 70, 88, '#bae6fd', BLUE, 8) + rect(262, 52, 70, 88, '#fecaca', RED, 8) + each([[66, 70], [98, 70], [66, 96], [98, 96], [66, 122], [98, 122]], function (p) { return sign(p[0], p[1], false, 9); }) + sign(297, 96, false, 9) +
    arrow(248, 96, 132, 96, GREEN, 5) + lab(83, 178, 'Cực −', '− pole', BLUE) + lab(300, 178, 'Cực +', '+ pole', RED) + '</g>', 232);
  var figLoop = card(line('M156,150 H60 V48 H183 M217,48 H340 V150 H238', COPPER, 5) + cell(197, 150) + lamp(200, 48, true) + each([[60, 112], [100, 48], [280, 48], [340, 106]], function (p) { return sign(p[0], p[1]); }) + arrow(84, 132, 84, 84, BLUE, 4) + arrow(256, 82, 312, 82, BLUE, 4) + lab(128, 192, 'Ra ở cực −', 'Out at −', BLUE) + lab(286, 192, 'Về cực +', 'Back at +', RED), 228);

  /* ---------- choosing and charging ---------- */
  /** The polarity mark on adapters: the dot is the centre of the plug, the arc is its outside. */
  function polarity(x, y, centrePlus) {
    return '<g class="polarity" data-centre="' + (centrePlus ? 'plus' : 'minus') + '">' + line('M' + (x - 32) + ',' + y + ' H' + (x - 16) + ' M' + x + ',' + y + ' H' + (x + 32), INK, 3) + line('M' + (x + 9) + ',' + (y - 13) + ' A16,16 0 1 0 ' + (x + 9) + ',' + (y + 13), INK, 3.5) + dot(x, y, 5, INK) + sign(x - 43, y, !centrePlus, 11) + sign(x + 43, y, centrePlus, 11) + '</g>';
  }
  var figMatch = card(rect(16, 40, 168, 100, '#ffffff') + rect(216, 40, 168, 100, '#ffffff') + same(100, 72, '5 V') + same(300, 72, '5 V') + polarity(100, 108, true) + polarity(300, 108, true) + line('M191,84 H209 M191,96 H209', GREEN, 5) + lab(100, 168, 'Loa nhỏ', 'Speaker') + lab(300, 168, 'Bộ nguồn', 'Adapter'), 204);
  var figAmp = card(lab(20, 52, 'Loa dùng', 'Speaker uses', INK, 'start') + '<rect class="bar" x="190" y="34" width="50" height="28" fill="' + BLUE + '"/>' + same(252, 56, '1 A', INK, 'start') + lab(20, 118, 'Nguồn cấp', 'It can give', INK, 'start') + '<rect class="bar" x="190" y="100" width="150" height="28" fill="none" stroke="' + GREEN + '" stroke-width="3"/>' + '<rect x="190" y="100" width="50" height="28" fill="' + BLUE + '"/>' + same(350, 122, '3 A', INK, 'start'), 160);
  function table(x) { return rect(x, 112, 156, 12, '#d6a15f', '#92400e', 3) + line('M' + (x + 20) + ',124 V160 M' + (x + 136) + ',124 V160', '#92400e', 6); }
  var figCharge = card(table(18) + phone(60, 99) + line('M60,105 H34 V84', INK, 3) + rect(214, 124, 168, 34, '#c4b5fd', '#6d28d9', 10) + phone(262, 112) + '<path d="M232,112 q64,-60 136,0 Z" fill="#ddd6fe" stroke="#6d28d9" stroke-width="2.5"/>' + tick(96, 46) + cross(300, 38) + lab(96, 194, 'Cứng, thoáng', 'Hard, open', GREEN) + lab(300, 194, 'Bị trùm kín', 'Covered', RED), 230);

  /* ---------- summary ---------- */
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  var figSummary = card(box(12, 12, 376, 62, '#fef3c7', '#b45309') + lab(200, 38, 'Nguồn điện: cực − và cực +', 'Source: − pole and + pole') + arrow(90, 78, 90, 122, BLUE, 4) + lab(246, 97, 'đẩy hạt mang điện', 'pushes charged particles', BLUE) +
    box(12, 128, 376, 62, '#dbeafe', BLUE) + lab(200, 154, 'Dòng điện: cùng một hướng', 'Current: they all go one way') + arrow(90, 194, 90, 238, INK, 4) + arrow(310, 194, 310, 238, INK, 4) +
    box(12, 244, 182, 114, '#ffedd5', COPPER) + lab(103, 270, 'Dẫn điện', 'Conductor') + lab(103, 324, 'Cho đi qua', 'Lets through') + box(206, 244, 182, 114, '#dcfce7', '#15803d') + lab(297, 270, 'Cách điện', 'Insulator') + lab(297, 324, 'Gần như chặn', 'Nearly blocks'), 372);

  /* ---------- questions ---------- */
  var figAlarm = card(rect(128, 24, 144, 66, '#ffffff', INK, 10) + dot(168, 57, 17, '#fde047') + line('M192,46 q10,11 0,22 M202,38 q18,19 0,38', INK, 3) + cell(326, 57) + line('M272,46 H286 M272,68 H282', INK, 3) + line('M160,90 V146 M240,90 V146', GREY, 9) + line('M20,154 H380', INK, 4) + lab(74, 58, 'Chuông', 'Alarm') + lab(200, 186, 'Hai chân kim loại', 'Two metal feet'), 222);
  var figKite = card(line('M30,60 V206 M12,64 H48', '#78716c', 9) + line('M370,60 V206 M352,64 H388', '#78716c', 9) + line('M30,64 Q200,96 370,64', INK, 5) + '<path d="M214,36 L246,72 L214,110 L190,72 Z" fill="#fda4af" stroke="' + RED + '" stroke-width="2.5"/>' + line('M214,110 q14,14 0,26 q-14,12 2,24', RED, 3) +
    dot(112, 146, 12, '#fcd9b6') + line('M112,158 V186 L100,206 M112,186 L124,206 M112,166 L134,158', INK, 4) + line('M124,172 L172,116', '#a16207', 7) + line('M12,208 H388', '#65a30d', 5), 222);
  var figRods = card(each([[110, 0], [290, 1]], function (r) { var x = r[0]; return rect(x - 11, 30, 22, 136, '#fafaf9', INK, 5) + (r[1] ? each([48, 76, 104, 132], function (y) { return '<path d="M' + (x - 13) + ',' + y + ' h26 l24,16 h-74 Z" fill="#fafaf9" stroke="' + INK + '" stroke-width="2.5"/>'; }) : '') + line('M' + (x - 26) + ',24 H' + (x + 26), GREY, 8) + line('M' + (x - 26) + ',172 H' + (x + 26), COPPER, 9); }) +
    each([[30, 40], [54, 96], [36, 140], [172, 50], [200, 108], [176, 146], [226, 46], [352, 50], [370, 104], [350, 148]], function (p) { return line('M' + p[0] + ',' + p[1] + ' l-7,20', '#0ea5e9', 3); }) + same(110, 206, 'A') + same(290, 206, 'B'), 224);
  var figTwoCells = card(line('M94,140 H40 V52 H132 M172,52 H183 M217,52 H360 V140 H256 M170,140 H172', INK, 4) + line('M132,52 H172', INK, 4) + cell(132, 140) + cell(214, 140, true) + lamp(200, 52, false) + lab(116, 186, 'Viên 1', 'Cell 1') + lab(232, 186, 'Viên 2', 'Cell 2'), 222);
  var figRoom = card(rect(24, 20, 352, 218, '#fafaf9', INK, 4) + line('M60,238 H130', '#fafaf9', 7) + line('M60,238 L60,186', '#92400e', 5) + lab(98, 268, 'Cửa duy nhất', 'The only door') + rect(236, 34, 126, 74, '#ddd6fe', '#6d28d9', 10) + rect(242, 44, 14, 54, '#ffffff', '#6d28d9', 6) + lab(312, 68, 'Giường', 'Bed') +
    each([[106, 208, '1'], [332, 204, '2'], [212, 76, '3']], function (p) { return rect(p[0] - 18, p[1] - 18, 36, 36, '#fef08a', INK, 6) + same(p[0], p[1] + 8, p[2]); }), 304);
  function plate(x, n, v, a, plus) { return rect(x, 40, 120, 146, '#ffffff', INK, 10) + same(x + 60, 28, n) + same(x + 60, 76, v) + same(x + 60, 110, a) + polarity(x + 60, 150, plus); }
  var figAdapters = card(plate(8, 'A', '9 V', '2 A', true) + plate(140, 'B', '12 V', '1 A', true) + plate(272, 'C', '9 V', '1 A', false) + rect(60, 208, 280, 102, '#e0f2fe', BLUE, 10) + lab(128, 238, 'Bộ phát', 'Router', BLUE) + same(128, 294, '9 V, 1 A') + polarity(270, 260, true), 324);

  function mc(id, kind, prompt, options, explain, figure) {   // the right option has a third item
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options.map(function (o) { var x = { text: o[0], feedback: o[1] }; if (o[2]) x.correct = true; return x; }) };
    if (figure) out.figure = figure;
    return out;
  }
  var altFree = q('Bên trái là đồng, nhiều electron nằm rời giữa các nguyên tử. Bên phải là nhựa, mỗi electron ở sát nguyên tử của nó.', 'Left: copper, with many electrons loose between the atoms. Right: plastic, where each electron stays close to its atom.');
  var altFlow = q('Bên trong một đoạn dây, các electron đều có mũi tên chỉ cùng một phía.', 'Inside a piece of wire, every electron has an arrow pointing the same way.');
  var altRing = q('Vòng dây chứa đầy electron, có viên pin ở dưới và đèn sáng ở bên phải. Mũi tên cho thấy cả vòng cùng nhích.', 'A loop of wire full of electrons, with a cell below and a lit lamp on the right. Arrows show the whole loop shifting together.');
  var altLimit = q('Ba đoạn dây có vỏ nhựa: một đoạn bị ướt, một đoạn nứt vỏ, một đoạn có tia điện đánh vào.', 'Three pieces of cable: one is wet, one has a cracked cover, one is struck by a spark.');
  var altLoop = q('Mạch kín có pin và đèn sáng. Electron ra ở cực âm, qua đèn, rồi về cực dương.', 'A closed circuit with a cell and a lit lamp. Electrons leave at the minus pole, pass the lamp and return to the plus pole.');

  KL.registerLesson({
    id: 'p8-conductors', version: 1, minutes: 28,
    summary: q('Cái gì chạy trong dây điện, vì sao nhựa chặn được nó, và viên pin làm gì để đẩy nó đi?', 'What moves inside a wire, why does plastic stop it, and how does a battery push it along?'),
    terms: [q('dòng điện', 'electric current'), q('electron tự do', 'free electron'), q('vật dẫn điện', 'conductor'), q('vật cách điện', 'insulator'), q('nguồn điện', 'electric source'), q('cực dương, cực âm', 'positive and negative poles')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-26', title: q('Dòng điện và nguồn điện, bài giảng lớp 8', 'Current and sources, a grade 8 lesson'), url: 'https://www.youtube.com/watch?v=Gm2SXIwS6tA' },
      { kind: 'video', lang: 'vi', source: 'Tri Thức Nhân Loại', verified: '2026-12-26', title: q('Pin hoạt động như thế nào?', 'How does a battery work?'), url: 'https://www.youtube.com/watch?v=XzOv7jmWhp0' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Pin hoạt động ra sao (tiếng Anh)', 'How batteries work'), url: 'https://www.youtube.com/watch?v=9OVtk6G2TnQ' }
    ],
    steps: {
      hook: {
        scenario: q('Lan treo một chiếc đèn nhỏ chạy pin ở đầu sân. Dây nối từ công tắc tới đèn dài 5 m. Lan vừa gạt công tắc, đèn đã sáng.', 'Lan hangs a small battery lamp at the end of the yard. The wire from the switch to the lamp is 5 m long. She flips the switch and the lamp is on at once.'),
        figure: { svg: figHook, alt: q('Bộ pin nối qua công tắc đang mở và sợi dây 5 mét tới một bóng đèn chưa sáng.', 'A battery joined through an open switch and a 5-metre wire to a lamp that is still off.') },
        prompt: q('Một electron nằm cạnh công tắc mất bao lâu để đi tới đèn?', 'How long does an electron next to the switch take to reach the lamp?'),
        options: [{ text: q('Chưa tới một cái chớp mắt', 'Less than a blink') }, { text: q('Khoảng vài giây', 'A few seconds') }, { text: q('Hàng giờ đồng hồ', 'Many hours') }],
        answer: 2,
        reveal: q('Mất hàng giờ. Electron trong dây bò chậm hơn cả ốc sên. Vậy mà đèn sáng ngay, vì dây và đèn vốn đã đầy electron. Đóng mạch thì hạt ở chỗ nào cũng bắt đầu nhích.', 'Many hours. Electrons in a wire crawl more slowly than a snail. Yet the lamp lights at once, because the wire and the lamp are already full of electrons. When the circuit closes, they start to shift everywhere.')
      },
      explore: {
        intro: q('Có hai trò. **Kẹp vào mạch**: con nhìn hai cái kẹp chạm vào đâu rồi đoán đèn. **Hạt nào đi được?**: con đoán hạt mang điện nào chạy trong từng chất. Mỗi câu chỉ tính lần đoán đầu tiên.', 'There are two games. **Clip it in**: see what the two clips touch, then guess the lamp. **Which particles move?**: guess which charged particles travel in each material. Only the first guess of each one counts.'),
        widget: 'p8-conductors/carrier-lab',
        tasks: [
          { id: 'p8cd-t1', auto: true, text: q('Trò Kẹp vào mạch: đoán đúng ngay lần đầu 4 vật.', 'Clip it in: guess 4 things right the first time.') },
          { id: 'p8cd-t2', auto: true, text: q('Trò Hạt nào đi được?: đoán đúng ngay lần đầu 4 chất.', 'Which particles move?: guess 4 materials right the first time.') },
          { id: 'p8cd-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: có vật dẫn điện rồi, đèn còn cần gì nữa mới sáng?', 'Answer for yourself, then tick: with a conductor in place, what else does the lamp need?') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Trong lõi đồng có gì?', 'What is inside the copper core?'), items: [
          item(figCable, q('Một đoạn dây điện: lõi đồng lộ ra ở hai đầu, vỏ nhựa bọc ở giữa.', 'A piece of cable: the copper core shows at both ends, with a plastic cover between.'), q('Dây điện có hai phần. Lõi đồng cho dòng điện chạy qua. Vỏ nhựa không cho dòng điện ra ngoài.', 'A cable has two parts. The copper core lets current through. The plastic cover keeps it from getting out.')),
          item(figFree, altFree, q('Trong đồng có rất nhiều electron tự do, không thuộc riêng nguyên tử nào. Trong nhựa, gần như electron nào cũng bị giữ lại.', 'Copper has a great many free electrons that belong to no single atom. In plastic almost every electron is held.')),
          item(figFlow, altFlow, q('Nối dây với pin, electron tự do cùng đi về một phía. Dòng hạt mang điện dịch chuyển có hướng là **dòng điện**.', 'Join the wire to a battery and the free electrons shift one way. Charged particles moving in one direction are an **electric current**.'))
        ] },
        { type: 'check', question: mc('p8cd-c1', 'explain', q('Con cắt một đoạn dây đồng rồi đặt trên bàn, không nối vào đâu. Hình vẽ electron tự do bên trong. Trong đoạn dây có dòng điện không?', 'You cut a piece of copper wire and leave it on the table, joined to nothing. The picture shows its free electrons. Is there a current in it?'), [
          [q('Có, vì electron đang chạy', 'Yes, the electrons are moving'), q('Chạy thôi đã đủ chưa? Con đọc lại dòng điện là dòng hạt thế nào.', 'Is moving enough? Read again what kind of motion makes a current.')],
          [q('Không, chúng chạy lung tung', 'No, they move every which way'), q('Hạt sang trái, hạt sang phải, tính chung thì không đi về đâu.', 'Some go left, some right; together they get nowhere.'), 1],
          [q('Không, chúng đang đứng yên', 'No, they are standing still'), q('Con nhìn các mũi tên trong hình. Có hạt nào đứng yên không?', 'Look at the arrows in the picture. Is any particle at rest?')]
        ], q('Electron tự do lúc nào cũng chạy, nhưng mỗi hạt một hướng. Phải có nguồn điện thì chúng mới cùng nhích về một phía.', 'Free electrons never rest, but each goes its own way. It takes a source to make them all shift to one side.'),
          { svg: figRandom, alt: q('Bên trong đoạn dây, sáu electron có mũi tên chỉ sáu hướng khác nhau.', 'Inside the wire, six electrons have arrows pointing in six different directions.') }) },
        { type: 'chain', title: q('Vì sao vừa bật là đèn sáng?', 'Why does the lamp light at once?'), items: [
          item(figRing, altRing, q('Dây lúc nào cũng đầy electron. Đóng mạch, cả vòng nhích gần như cùng lúc, giống xích xe đạp khi con đạp.', 'The wire is always full of electrons. Close the circuit and the whole loop shifts almost together, like a bicycle chain.')),
          item(figCrawl, q('Trong đèn đã có sẵn electron. Một electron ở xa chỉ vừa nhích một chút.', 'There are electrons inside the lamp already. One far away has only just begun to move.'), q('Hạt ở gần công tắc còn lâu mới tới nơi. Đèn sáng nhờ những hạt đang có sẵn trong đèn.', 'The particles near the switch are nowhere near arriving. The lamp lights thanks to those already inside it.')),
          item(figKeep, q('Ba electron ở trước đèn và ba electron ở sau đèn. Đèn toả ánh sáng và nhiệt.', 'Three electrons before the lamp and three after it. The lamp gives off light and heat.'), q('Đèn không dùng hết electron. Hạt vào bao nhiêu thì ra bấy nhiêu. Đèn chỉ lấy năng lượng của dòng điện.', 'A lamp does not use up electrons. As many leave as enter. It only takes energy from the current.'))
        ] },
        { type: 'chain', title: q('Dẫn điện, cách điện và giới hạn', 'Conductors, insulators and their limits'), items: [
          item(figCond, q('Bốn vật dẫn điện: chìa khoá kim loại, ruột bút chì, lá nhôm và cốc nước muối.', 'Four conductors: a metal key, pencil lead, aluminium foil and a glass of salty water.'), q('Vật dẫn điện cho dòng điện chạy qua, vì bên trong có hạt mang điện đi lại được.', 'A conductor lets current through because it has charged particles that can move.')),
          item(figIns, q('Bốn vật cách điện: thước nhựa, cốc sứ, cành gỗ khô và vòng cao su.', 'Four insulators: a plastic ruler, a porcelain cup, a dry stick and a rubber ring.'), q('Vật cách điện gần như không cho dòng điện chạy qua, vì hạt mang điện bên trong bị giữ chặt.', 'An insulator lets almost no current through, because its charged particles are held in place.')),
          item(figTap, q('Phóng to một giọt nước máy, bên trong có các ion dương và ion âm.', 'A drop of tap water, enlarged: it holds positive and negative ions.'), q('Nước máy và mồ hôi có ion nên dẫn điện. Vì thế tay ướt chạm vào đồ điện rất nguy hiểm.', 'Tap water and sweat hold ions, so they conduct. That is why touching electrical things with wet hands is so dangerous.')),
          item(figLimit, altLimit, q('Vật cách điện nào cũng có giới hạn. Khi ẩm, nứt hay gặp điện áp quá cao, nó có thể để điện chạy qua.', 'Every insulator has a limit. When it is damp, cracked or meets too high a voltage, current can still get through.'))
        ] },
        { type: 'callout', kind: 'warning', text: q('Con chỉ thử với pin nhỏ, không thử với ổ điện, không mở pin hay bộ sạc. Dây hở, ổ nứt thì tránh xa và báo người lớn.', 'Experiment only with small cells, never with a wall socket. Do not open a battery or charger. Keep away from bare wires and cracked sockets and tell an adult.') },
        { type: 'chain', title: q('Nguồn điện đẩy dòng điện đi', 'A source pushes the current'), items: [
          item(figSources, q('Năm nguồn điện: viên pin, acquy, tấm pin mặt trời, máy phát chạy bằng gió và ổ điện.', 'Five sources: a cell, a car battery, a solar panel, a wind generator and a wall socket.'), q('Nguồn điện cung cấp năng lượng để giữ cho dòng điện chạy mãi trong mạch kín.', 'A source supplies the energy that keeps a current running in a closed circuit.')),
          item(figCell, q('Bên trong viên pin, cực âm có nhiều electron, cực dương có rất ít.', 'Inside a cell, the minus pole has many electrons and the plus pole very few.'), q('Trong pin, chất này biến đổi thành chất khác. Nhờ vậy cực − luôn dư electron, còn cực + luôn thiếu.', 'Inside a cell, substances change into others. This keeps the − pole rich in electrons and the + pole short of them.')),
          item(figLoop, altLoop, q('Pin đẩy electron ra từ cực −, qua dây và đèn, rồi về cực +. Pin không chứa điện như chai chứa nước.', 'A cell pushes electrons out at −, through the wire and lamp, back to +. It does not hold electricity as a bottle holds water.'))
        ] },
        { type: 'check', question: mc('p8cd-c2', 'explain', q('Pin điện thoại đã cạn. Con cắm sạc. Bộ sạc làm gì với viên pin?', 'A phone battery has run down, so you plug in the charger. What does the charger do to the battery?'), [
          [q('Rót thêm electron cho đầy', 'Pours in electrons to fill it'), q('Bao nhiêu electron vào ở một cực thì bấy nhiêu ra ở cực kia. Pin có đầy thêm không?', 'As many electrons leave at one pole as enter at the other. Does the battery get fuller?')],
          [q('Thay điện cũ bằng điện mới', 'Swaps old electricity for new'), q('Trong pin không có “điện” để dành. Con nhớ lại bên trong pin có gì.', 'No “electricity” is kept in a battery. Recall what is inside it.')],
          [q('Đổi các chất về như trước', 'Turns the substances back'), q('Bộ sạc cấp năng lượng để biến đổi chạy theo chiều ngược lại.', 'The charger gives energy to run the change backwards.'), 1]
        ], q('Khi dùng, các chất trong pin biến đổi theo một chiều. Bộ sạc đẩy ngược lại nên pin dùng tiếp được. Chỉ loại pin sạc mới làm được vậy.', 'In use, the substances change one way. The charger drives them back, so the battery works again. Only rechargeable batteries can do this.')) },
        { type: 'callout', kind: 'myth', text: q('Hết pin là hết electron? Không. Các chất trong pin đã biến đổi gần hết, nên pin không đẩy nổi dòng điện như trước nữa.', 'Is a flat battery out of electrons? No. Its substances have nearly all changed, so it can no longer push a current as before.') },
        { type: 'chain', title: q('Chọn và dùng cho đúng', 'Choosing and using it well'), items: [
          item(figMatch, q('Nhãn của loa và của bộ nguồn đều ghi 5 vôn, chấm ở giữa kí hiệu đều nối với dấu cộng.', 'The labels on the speaker and the adapter both say 5 volts, and in both marks the centre dot is joined to the plus sign.'), q('Bộ nguồn phải cùng số vôn và cùng dấu cực với thiết bị. Chấm giữa là ruột giắc cắm, vòng ngoài là vỏ giắc.', 'An adapter must match the device in volts and in pole signs. The dot is the centre of the plug, the ring is its outside.')),
          item(figAmp, q('Loa dùng 1 ampe. Nguồn cấp được tới 3 ampe nhưng chỉ phần 1 ampe được tô màu.', 'The speaker uses 1 ampere. The supply can give up to 3 amperes, but only 1 ampere is coloured in.'), q('Số ampe trên bộ nguồn là mức cao nhất nó cấp được. Thiết bị chỉ lấy phần nó cần.', 'The amperes on an adapter are the most it can give. The device takes only what it needs.')),
          item(figCharge, q('Bên trái, điện thoại sạc trên bàn cứng. Bên phải, điện thoại sạc trên nệm và bị chăn trùm kín, có dấu gạch chéo.', 'Left: a phone charging on a hard table. Right: a phone charging on a mattress under a blanket, with a cross.'), q('Pin nóng lên khi sạc. Đừng trùm kín, đừng để cạnh chăn, rèm. Khi con ngủ thì rút sạc.', 'Batteries warm up while charging. Never cover them or leave them near bedding or curtains. Unplug before you sleep.'))
        ] },
        { type: 'callout', kind: 'warning', text: q('Pin lithium phồng, rất nóng hay có mùi lạ thì đừng chạm, đừng sạc, báo người lớn. Có khói thì ra ngoài ngay và gọi 114.', 'A lithium battery is swollen, very hot or smells odd? Do not touch or charge it; tell an adult. If it smokes, get out at once and call 114.') },
        { type: 'callout', kind: 'warning', text: q('Nghi trẻ nhỏ nuốt pin cúc áo thì báo người lớn, gọi 115 hoặc tới bệnh viện ngay, dù bé chưa đau. Đừng gây nôn, hãy nghe lời nhân viên y tế.', 'A small child may have swallowed a button battery? Tell an adult, call 115 or go to hospital at once, even with no pain. Do not cause vomiting; follow medical staff.') }
      ] },
      summary: {
        figure: { svg: figSummary, alt: q('Nguồn điện có cực âm và cực dương, đẩy các hạt mang điện. Hạt mang điện đi cùng một hướng là dòng điện. Vật dẫn điện cho chúng đi qua, vật cách điện gần như chặn lại.', 'A source with a minus and a plus pole pushes charged particles. When they all go one way there is a current. A conductor lets them pass, an insulator nearly stops them.') },
        keyPoints: [
          item(figFlow, altFlow, q('Dòng điện là dòng hạt mang điện dịch chuyển có hướng.', 'A current is charged particles moving in one direction.')),
          item(figFree, altFree, q('Kim loại dẫn điện nhờ có nhiều electron tự do.', 'Metals conduct thanks to many free electrons.')),
          item(figRing, altRing, q('Electron bò chậm, nhưng cả vòng cùng nhích.', 'Electrons crawl, but the whole loop shifts together.')),
          item(figLimit, altLimit, q('Vật cách điện nào cũng có giới hạn.', 'Every insulator has a limit.')),
          item(figLoop, altLoop, q('Pin biến đổi chất bên trong để đẩy electron đi.', 'A cell changes its substances to push electrons.'))
        ],
        links: [
          { lesson: 'p8-charges', note: q('Con đã biết electron rời được khỏi vật khi cọ xát. Trong dây điện, electron tự do dịch chuyển thành dòng.', 'You know that rubbing can move electrons off an object. In a wire, free electrons move as a stream.') },
          { lesson: 'p8-circuits', note: q('Có nguồn điện và dây dẫn rồi, con học cách nối chúng thành mạch kín và vẽ sơ đồ.', 'With a source and wires in hand, learn to join them into a closed circuit and draw its diagram.') }
        ]
      },
      practice: { questions: [
        { id: 'p8cd-p1', type: 'numeric', kind: 'compute',
          prompt: q('Giả sử trong dây của một đèn pin, mỗi giây electron nhích được 0,2 mm. Đèn sáng liền 5 phút. Trong lúc đó, một electron đi được bao nhiêu xăng-ti-mét?', 'Suppose that in the wire of a torch an electron shifts 0.2 mm each second. The torch stays on for 5 minutes. How many centimetres does one electron travel in that time?'),
          answer: 6, tolerance: 0, unit: q('cm', 'cm'),
          wrongFeedback: q('Con đổi số phút ra giây trước. Tính xong quãng đường thì xem đơn vị đang là gì.', 'Turn the minutes into seconds first. Once you have the distance, check its unit.'),
          commonErrors: [
            { value: 60, feedback: q('Con số này đang tính bằng mi-li-mét. Câu hỏi cần đơn vị nào?', 'This number is in millimetres. Which unit does the question want?') },
            { value: 1, feedback: q('Tốc độ tính theo giây, còn thời gian con đang để theo phút.', 'The speed is per second, but your time is still in minutes.') },
            { value: 0.1, feedback: q('Tốc độ tính theo giây, còn thời gian con đang để theo phút.', 'The speed is per second, but your time is still in minutes.') }
          ],
          explain: q('5 phút là 300 giây. 0,2 × 300 = 60 mm, tức là 6 cm. Cả buổi tối dùng đèn, electron cũng chưa đi hết một sợi dây dài.', '5 minutes is 300 seconds. 0.2 × 300 = 60 mm, which is 6 cm. Even in a whole evening an electron does not get to the end of a long wire.') },
        mc('p8cd-p2', 'connect', q('Máy báo tràn nước kêu khi có dòng điện chạy qua lớp nước giữa hai chân. Ở bài phân tử, con biết muối tan thành ion. Nước nào tràn ra dễ làm máy **không** kêu?', 'A leak alarm sounds when current passes through the water between its feet. From the molecules lesson you know that salt dissolves into ions. Which spill may **fail** to set it off?'), [
          [q('Nước cất từ chai mới mở', 'Distilled water, newly opened'), q('Nước cất gần như không còn chất tan nên rất ít ion.', 'Distilled water has almost nothing dissolved, so very few ions.'), 1],
          [q('Nước máy từ vòi bị hở', 'Tap water from a leaking tap'), q('Nước máy có chất khoáng tan. Chất ấy thành hạt gì trong nước?', 'Tap water has dissolved minerals. What particles do they form in water?')],
          [q('Nước canh từ nồi bị đổ', 'Soup from a spilled pot'), q('Nước canh có vị mặn. Vị mặn ấy đến từ chất nào?', 'Soup tastes salty. Which substance gives it that taste?')]
        ], q('Phân tử nước không mang điện, dòng điện trong nước chủ yếu nhờ ion. Nước cất dính vào tay hay sàn bẩn sẽ hoà tan muối rồi dẫn điện, nên tay ướt vẫn luôn nguy hiểm.', 'Water molecules carry no charge; current in water relies mainly on ions. Distilled water on skin or a dirty floor picks up salts and then conducts, so wet hands are always dangerous.'),
          { svg: figAlarm, alt: q('Máy báo tràn nước chạy pin, có chuông và hai chân kim loại tách rời nhau chạm sàn.', 'A battery leak alarm with a buzzer and two separate metal feet touching the floor.') }),
        mc('p8cd-p3', 'find-error', q('Diều mắc trên đường dây điện cao áp. Chú Tám nói: “Tre khô cách điện, tôi lấy sào tre gỡ xuống là an toàn.” Chú sai ở đâu?', 'A kite is caught on a high-voltage line. Mr Tam says, “Dry bamboo is an insulator, so it is safe to get it down with a bamboo pole.” Where is he wrong?'), [
          [q('Tre khô dẫn điện tốt gần bằng kim loại', 'Dry bamboo conducts nearly as well as metal'), q('Con so tre khô với gỗ khô. Bên trong có nhiều electron tự do không?', 'Compare dry bamboo with dry wood. Does it hold many free electrons?')],
          [q('Chú còn thiếu một đôi dép cao su', 'All he lacks is a pair of rubber sandals'), q('Cao su cũng là vật cách điện. Nó có thoát khỏi điều con vừa học về vật cách điện không?', 'Rubber is an insulator too. Does it escape what you have just learned about insulators?')],
          [q('Chú coi tre khô chặn được mọi điện áp', 'He thinks dry bamboo stops any voltage'), q('Ở điện áp rất cao, vật cách điện không còn chắc chắn nữa.', 'At very high voltage an insulator can no longer be trusted.'), 1]
        ], q('Tre khô cách điện với pin, nhưng đường dây cao áp thì khác xa. Sào còn có thể ẩm. Điện lực dặn không trèo cột, không dùng sào, hãy gọi điện lực tới gỡ.', 'Dry bamboo insulates against a small cell; a high-voltage line is another matter. The pole may be damp as well. Power companies say: do not climb, do not use a pole, call them.'),
          { svg: figKite, alt: q('Một chiếc diều mắc trên dây điện giữa hai cột. Dưới đất có người cầm sào tre.', 'A kite caught on a power line between two poles. On the ground a person holds a bamboo pole.') }),
        mc('p8cd-p4', 'what-if', q('Đèn pin chạy bằng hai viên pin mới giống nhau. Nam lắp viên 2 bị ngược như hình rồi bật công tắc. Đèn thế nào?', 'A torch runs on two identical new cells. Nam puts cell 2 in backwards, as shown, and switches on. What does the lamp do?'), [
          [q('Đèn không sáng', 'It does not light up'), q('Hai viên cùng sức mà đẩy về hai phía ngược nhau.', 'Two equal cells push in opposite directions.'), 1],
          [q('Đèn sáng như thường', 'It lights as usual'), q('Con vẽ mũi tên chỉ chiều electron do từng viên đẩy ra. Hai mũi tên có cùng chiều không?', 'Draw an arrow for the way each cell pushes electrons. Do the two arrows agree?')],
          [q('Đèn sáng yếu bằng một nửa', 'It lights half as brightly'), q('Chỉ có viên 1 đẩy thì mới được một nửa. Lúc này viên 2 đang làm gì?', 'That would need only cell 1 to push. What is cell 2 doing?')]
        ], q('Mỗi viên đẩy electron ra từ cực − của nó. Hai cực giống nhau quay vào nhau thì hai lực đẩy bù nhau, không có dòng điện. Luôn lắp pin theo hình in trong hộp.', 'Each cell pushes electrons out of its own − pole. With like poles facing, the two pushes cancel and there is no current. Always follow the picture inside the battery box.'),
          { svg: figTwoCells, alt: q('Hai viên pin nằm nối đầu nhau, hai cực dương quay vào nhau, nối với một bóng đèn.', 'Two cells lie end to end with their plus poles facing each other, joined to a lamp.') }),
        mc('p8cd-p5', 'what-if', q('Đồ chơi chạy bằng hai viên pin và cả hai đều đã yếu. Để tiết kiệm, Vy chỉ thay một viên. Khi đồ chơi chạy, viên cũ dễ bị gì?', 'A toy runs on two cells and both are weak. To save money, Vy replaces only one. What is likely to happen to the old cell as the toy runs?'), [
          [q('Được viên mới sạc đầy trở lại', 'The new cell charges it up again'), q('Muốn sạc thì dòng điện phải đi ngược chiều. Ở đây hai viên đẩy ngược nhau hay cùng chiều?', 'Charging needs a current the other way. Are these cells pushing against each other or together?')],
          [q('Được nghỉ vì viên mới làm thay', 'It rests while the new one works'), q('Hai viên nằm trên cùng một vòng. Dòng điện có tránh được viên cũ không?', 'Both cells sit in one loop. Can the current go around the old one?')],
          [q('Bị ép tới cạn kiệt rồi rò nước', 'It is run flat and may leak'), q('Viên cũ hết sức rồi mà vẫn phải chạy theo viên mới.', 'The old cell is spent but is forced to keep going.'), 1]
        ], q('Hai viên chung một vòng nên viên cũ vẫn phải làm việc cùng viên mới. Nó bị dùng quá mức và dễ chảy nước, làm hỏng đồ chơi. Nên thay cả hai viên cùng lúc, cùng loại.', 'They share one loop, so the old cell must work along with the new one. It is drained too far and can leak and spoil the toy. Replace both at the same time, with the same type.')),
        mc('p8cd-p6', 'real-world', q('Nhà Vy sạc bộ pin xe đạp điện trong căn phòng như hình. Ba chỗ đều là nền gạch cứng. Nên đặt bộ pin ở chỗ nào?', 'Vy\'s family charges an electric-bike battery in the room shown. All three places have a hard tiled floor. Where should the battery go?'), [
          [q('Chỗ số 1', 'Number 1'), q('Giả sử bộ pin bốc cháy ở đây. Mọi người trong phòng chạy ra bằng lối nào?', 'Suppose the battery catches fire here. How does everyone in the room get out?')],
          [q('Chỗ số 2', 'Number 2'), q('Chỗ này trống, xa đồ dễ cháy và không chắn lối ra.', 'It is clear, far from things that burn and not in the way out.'), 1],
          [q('Chỗ số 3', 'Number 3'), q('Bên cạnh chỗ này có gì dễ bắt lửa không?', 'Is there anything beside this place that catches fire easily?')]
        ], q('Lỡ bộ pin cháy, ai cũng phải còn đường chạy ra. Lính cứu hoả khuyên không sạc trên lối thoát và không sạc gần đồ dễ cháy. Người lớn cũng nên dùng đúng bộ sạc của hãng.', 'If the battery catches fire, everyone still needs a way out. Fire services advise: never charge on an escape route or near things that burn. Adults should also use the maker\'s own charger.'),
          { svg: figRoom, alt: q('Căn phòng nhìn từ trên xuống. Số 1 ngay sát cửa duy nhất, số 2 ở góc trống xa cửa, số 3 sát giường.', 'A room seen from above. Place 1 is right by the only door, place 2 in an empty corner away from it, place 3 beside the bed.') })
      ] },
      apply: {
        intro: q('Giờ con là người tư vấn. Việc cắm và lắp thật thì nhờ người lớn.', 'Now you are the adviser. Leave the real plugging and fitting to an adult.'),
        questions: [
          mc('p8cd-a1', 'real-world', q('Hai thanh sứ dài bằng nhau dùng để treo dây điện ngoài trời. Khi mưa, thanh nào giữ cho điện ít rò xuống cột hơn?', 'Two porcelain rods of equal length hold power lines outdoors. In the rain, which one lets less current leak to the pole?'), [
            [q('Thanh A', 'Rod A'), q('Mưa phủ một lớp nước từ trên xuống dưới thanh này. Lớp nước ấy có dẫn điện không?', 'Rain covers this rod with water from top to bottom. Does that layer conduct?')],
            [q('Thanh B', 'Rod B'), q('Mặt dưới mỗi tán còn khô nên lớp nước bị ngắt quãng.', 'The underside of each shed stays dry, so the water layer is broken.'), 1],
            [q('Hai thanh như nhau', 'Both the same'), q('Cùng là sứ, nhưng điện rò theo mặt ngoài. Mặt ngoài hai thanh có giống nhau không?', 'Both are porcelain, but the leak runs along the surface. Are the two surfaces alike?')]
          ], q('Sứ cách điện, nhưng nước mưa bẩn trên mặt sứ thì dẫn điện. Các tán giống chiếc ô, giữ một phần mặt sứ khô và làm đường rò dài hơn.', 'Porcelain insulates, but dirty rainwater on it conducts. The sheds act like umbrellas: they keep part of the surface dry and make the leakage path longer.'),
            { svg: figRods, alt: q('Dưới mưa có hai thanh sứ. A trơn. B có bốn tán xoè như ô.', 'Two porcelain rods in the rain. A is smooth. B has four sheds shaped like umbrellas.') }),
          mc('p8cd-a2', 'real-world', q('Bộ nguồn của bộ phát wifi bị mất. Trong ngăn kéo có ba bộ nguồn cắm vừa. Con đọc nhãn trong hình. Bộ nào dùng được?', 'The adapter of a wifi router is lost. Three adapters in the drawer fit the socket. Read the labels in the picture. Which one can be used?'), [
            [q('Bộ A', 'Adapter A'), q('Số vôn và dấu cực đều khớp, số ampe thì dư sức.', 'Volts and pole signs match, and it can give more than enough amperes.'), 1],
            [q('Bộ B', 'Adapter B'), q('Con so số vôn trên bộ nguồn với số vôn trên bộ phát.', 'Compare the volts on the adapter with those on the router.')],
            [q('Bộ C', 'Adapter C'), q('Hai con số đều khớp. Con xem tiếp dấu nối với chấm giữa.', 'Both numbers match. Now look at the sign joined to the centre dot.')]
          ], q('Bộ B cao vôn quá. Bộ C đúng cả hai số nhưng ngược cực. Bộ A cấp được tới 2 A, còn bộ phát chỉ lấy 1 A nó cần.', 'B has too many volts. C has both numbers right but its poles are reversed. A can give up to 2 A, while the router takes only the 1 A it needs.'),
            { svg: figAdapters, alt: q('Ba nhãn: A ghi 9 V, 2 A, chấm giữa nối dấu cộng. B ghi 12 V, 1 A, chấm giữa nối dấu cộng. C ghi 9 V, 1 A, chấm giữa nối dấu trừ. Bộ phát ghi 9 V, 1 A, chấm giữa nối dấu cộng.', 'Three labels. A: 9 V, 2 A, centre dot joined to plus. B: 12 V, 1 A, centre dot joined to plus. C: 9 V, 1 A, centre dot joined to minus. Router: 9 V, 1 A, centre dot joined to plus.') }),
          { id: 'p8cd-a3', type: 'open', kind: 'explain',
            prompt: q('Xe đồ chơi hết pin. Em con hỏi: “Sao không rót thêm điện vào pin?” Trên viên pin ghi “không sạc được”, vậy mà em định cắm nó vào bộ sạc. Con giải thích và khuyên em thế nào?', 'A toy car\'s battery is flat. Your little brother asks, “Why not pour more electricity into it?” The cell says “do not recharge”, yet he wants to put it in a charger. What do you explain and advise?'),
            points: [
              q('Pin không chứa điện như chai chứa nước. Các chất bên trong đã biến đổi gần hết.', 'A cell does not hold electricity as a bottle holds water. Its substances have nearly all changed.'),
              q('Loại này không đổi ngược lại được. Cố sạc thì pin có thể rò hoặc nổ.', 'This type cannot be turned back. If you try to charge it, it may leak or burst.'),
              q('Nhờ người lớn thay cả bộ pin cùng loại, đúng chiều + −, và đem pin cũ tới chỗ thu gom.', 'Ask an adult to replace the whole set with one type, + and − the right way round, and take old cells to a collection point.')
            ],
            model: q('Trong pin không có điện để rót thêm. Pin đẩy được dòng điện nhờ các chất bên trong biến đổi, giờ chúng đã biến đổi gần hết. Pin này không đổi ngược lại được, cố sạc có thể rò hoặc nổ. Mình nhờ bố mẹ thay cả bộ pin mới cùng loại, lắp đúng chiều.', 'There is no electricity in it to top up. A cell pushes a current because its substances change, and now they have nearly all changed. This type cannot be turned back; charging it could make it leak or burst. Let us ask Mum or Dad to put in a full new set of one type, the right way round.'),
            explain: q('Muốn dùng lại nhiều lần thì mua loại pin sạc, kèm bộ sạc dành cho đúng loại ấy.', 'To use cells many times, buy rechargeable ones with the charger made for that type.') }
        ],
        mission: q('Cùng người lớn, con tìm ba đồ chạy pin trong nhà. Con chỉ nhìn, không tháo pin. Con vẽ lại hình chỉ chiều + − và xem nắp hộp pin cúc áo có ốc vặn chặt không.', 'With an adult, find three things at home that run on batteries. Only look; do not take the batteries out. Copy the drawing that shows + and −, and check that the lid over any button battery is screwed shut.')
      },
      review: { cards: [
        { id: 'p8cd-r1', front: q('Hạt nào mang điện đi trong dây kim loại, hạt nào trong nước máy?', 'Which particles carry the charge in a metal wire, and which in tap water?'), back: q('Trong kim loại là electron tự do. Trong nước máy là các ion.', 'Free electrons in a metal. Ions in tap water.') },
        { id: 'p8cd-r2', front: q('Vì sao dây điện có lõi đồng, vỏ nhựa?', 'Why is a cable copper inside and plastic outside?'), back: q('Đồng có nhiều electron tự do nên dẫn điện tốt. Nhựa giữ chặt electron nên cách điện.', 'Copper has many free electrons, so it conducts well. Plastic holds its electrons, so it insulates.') },
        { id: 'p8cd-r3', front: q('Electron bò rất chậm, sao vừa bật đèn đã sáng?', 'Electrons crawl, so why does a lamp light at once?'), back: q('Dây và đèn vốn đầy electron. Đóng mạch thì cả vòng nhích gần như cùng lúc.', 'The wire and lamp are already full of electrons. Close the circuit and the whole loop shifts almost together.') },
        { id: 'p8cd-r4', front: q('Viên pin làm gì trong mạch?', 'What does a cell do in a circuit?'), back: q('Các chất trong pin biến đổi, nhờ đó pin đẩy electron ra từ cực −, qua mạch rồi về cực +.', 'Its substances change, and this pushes electrons out at −, round the circuit and back to +.') },
        { id: 'p8cd-r5', front: q('Khi nào vật cách điện không còn an toàn?', 'When is an insulator no longer safe?'), back: q('Khi nó ẩm, nứt hoặc gặp điện áp quá cao. Lúc đó con tránh xa và báo người lớn.', 'When it is damp, cracked or meets too high a voltage. Keep away and tell an adult.') }
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
