/* KHTN 8: why a pressure cooker softens food so fast. New lesson, 2026-12-26. Textbook used only for scope and terms; words, pictures and numbers are our own.
 * Sources, opened 2026-12-26:
 * - Boiling point = temperature at which the vapour pressure equals the pressure around; higher in a pressure cooker, lower at altitude; fast boiling water is no hotter than slowly boiling water:
 *   HyperPhysics (Georgia State University), https://hyperphysics.gsu.edu/hbase/Kinetic/vappre.html ; OpenStax Chemistry 2e, 10.3, https://openstax.org/books/chemistry-2e/pages/10-3-phase-transitions
 * - A cooker venting about 15 psi above the air reaches about 121 °C: HyperPhysics, https://hyperphysics.gsu.edu/hbase/thermo/precook.html . Many cookers work lower; the lesson says about 115 to 120 °C.
 * - Vapour pressure of water: 90 °C 70.2 kPa, 100 °C 101.4, 110 °C 143.4, 120 °C 198.7, https://www.engineeringtoolbox.com/water-vapor-saturation-pressure-d_599.html
 * - Boiling point by height: 1 524 m 94.7 °C, 3 124 m 89.3 °C, https://www.engineeringtoolbox.com/boiling-points-water-altitude-d_1344.html ; 5,000 ft 203 °F, 10,000 ft 193 °F, food needs longer: Colorado State University Extension,
 *   https://extension.colostate.edu/resource/high-elevation-food-preparation/ . Sa Pa about 1 500 m, Fansipan 3 147.3 m: https://vi.wikipedia.org/wiki/Sa_Pa , https://vi.wikipedia.org/wiki/Fansipan
 * - Vent pipe held up to the light, 2/3 full, 1/2 for rice and beans, regulator, overpressure plug as second valve, cover lock pin, never force open, children do not use it, lower the heat when the regulator rocks:
 *   National Presto Industries, form 72-856D (2022), https://www.gopresto.com/uploads/72_856D_AL_SS_Cookers_Eng_Web_Instructions[11].pdf ; also University of Illinois Extension, Electric Pressure Cookers (2024),
 *   https://extension.illinois.edu/sites/default/files/2024-02/electric_pressure_cookers_info_sheet.pdf
 * - Steam sterilising at 121 °C; pressure is the means to get the high temperature: US CDC, https://cdc.gov/infection-control/hcp/disinfection-sterilization/steam-sterilization.html
 * - Hot water at deep-sea vents (over 700 °F) does not boil: NOAA, https://oceanservice.noaa.gov/facts/vents.html
 * - Burns: cool running water 20 minutes, no creams, 999/A&E if large, deep or on the face: NHS (31 March 2026), https://www.nhs.uk/conditions/burns-and-scalds/treatment/ ; at least 20 minutes, no toothpaste, always ask a doctor for a
 *   child: British Red Cross, https://www.redcross.org.uk/first-aid/learn-first-aid/burns ; no ice, at least 15 minutes: Vinmec, https://www.vinmec.com/vie/bai-viet/so-cuu-khi-bi-bong-lua-bong-nuoc-soi-vi ;
 *   no fish sauce, no toothpaste: former deputy head of the National Institute of Burns (Vietnam), https://vietnamnet.vn/chua-bong-bang-kinh-nghiem-nguy-hiem-khon-luong-216759.html
 *   clean gauze or cloth over the burn: VnExpress quoting the Ministry of Health (22/7/2022), https://vnexpress.net/cach-xu-ly-khi-tre-bi-bong-4490881.html
 * - Juice evaporated under vacuum to lower the boiling point: IFT Food Technology, December 2014, https://www.ift.org/news-and-publications/food-technology-magazine/issues/2014/december/columns/processing
 * Lid force: 80 000 Pa · 0.04 m² = 3 200 N, the weight of 320 kg (10 N/kg). Cooking times, gas flows and the valve of p2 are made up. */
(function (root) {
  'use strict';
  var KL = root.KL;
  function q(vi, en) { return { vi: vi, en: en }; }
  var card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#0f172a', MUTED = '#475569', RED = '#b91c1c', BLUE = '#1d4ed8', GREEN = '#15803d', WATER = '#bfdbfe', STEEL = '#cbd5e1', WHITE = '#ffffff', STEAM = '#64748b';
  function lab(x, y, vi, en, fill, anchor) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return KL.svg.t(x, y, s, s, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function rect(x, y, w, h, fill, stroke, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="3"' : '') + '/>'; }
  function line(d, color, w, fill, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function bubble(x, y, r) { return '<circle class="bubble" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + WHITE + '" stroke="' + BLUE + '" stroke-width="3"/>'; }
  function flames(cx, y, k) {
    var s = '', i, x;
    for (i = 0; i < k; i++) { x = cx + (i - (k - 1) / 2) * 24; s += line('M' + x + ',' + y + ' Q' + (x - 14) + ',' + (y + 18) + ' ' + x + ',' + (y + 24) + ' Q' + (x + 14) + ',' + (y + 18) + ' ' + x + ',' + y + ' Z', '#c2410c', 2, '#fb923c', 'flame'); }
    return s;
  }
  /** wavy steam going up from (x, y) */
  function steam(x, y) { return line('M' + x + ',' + y + ' Q' + (x - 9) + ',' + (y - 9) + ' ' + x + ',' + (y - 18) + ' Q' + (x + 9) + ',' + (y - 27) + ' ' + x + ',' + (y - 36), STEAM, 4, null, 'steam'); }
  /** open pot, inside w by h, water filling the part f */
  function pot(x, y, w, h, f, cls) { return '<rect class="' + (cls || 'water') + '" x="' + x + '" y="' + (y + h * (1 - f)) + '" width="' + w + '" height="' + h * f + '" fill="' + WATER + '"/>' + line('M' + x + ',' + y + ' v' + h + ' h' + w + ' v' + (-h)) + line('M' + (x - 14) + ',' + (y + 16) + ' h10 M' + (x + w + 4) + ',' + (y + 16) + ' h10', MUTED, 7); }
  /** locked lid on top of a pot: dome, weight valve in the middle, pin on the right (up = still pressed) */
  function lid(x, y, w, up) { var c = x + w / 2; return (up ? rect(c + 26, y - 40, 9, 22, RED, null, 'pin-up') : rect(c + 26, y - 27, 9, 9, GREEN, null, 'pin-down')) + line('M' + (x - 8) + ',' + y + ' Q' + c + ',' + (y - 42) + ' ' + (x + w + 8) + ',' + y + ' Z', MUTED, 4, STEEL) + rect(c - 11, y - 40, 22, 18, INK); }

  /* ---------- pictures ---------- */
  var hookPic = card(lab(100, 30, '90 phút', '90 minutes', RED) + lab(300, 30, '30 phút', '30 minutes', GREEN) + pot(44, 108, 112, 70, 0.7) + pot(244, 108, 112, 70, 0.7) + lid(244, 108, 112, true) + same(100, 160, '?', RED, null, 28) + same(300, 160, '?', RED, null, 28) +
    flames(100, 188, 3) + flames(300, 188, 3) + lab(100, 240, 'Nồi thường', 'Open pot') + lab(300, 240, 'Nồi áp suất', 'Pressure cooker'), 272);
  var pressPic = card(lab(200, 28, 'Không khí ép xuống', 'Air presses down', RED) + [120, 200, 280].map(function (x) { return arrow(x, 58, x, 88, RED); }).join('') + rect(60, 96, 280, 116, WATER) + line('M60,76 V212 H340 V76') + bubble(230, 156, 26) +
    arrow(184, 156, 200, 156, RED, 4) + arrow(276, 156, 260, 156, RED, 4) + lab(118, 154, 'Bọt hơi', 'Bubble') + flames(200, 220, 5), 256);
  var growPic = card(same(105, 32, '90 °C') + same(295, 32, '100 °C') + rect(20, 50, 170, 120, WATER) + rect(210, 50, 170, 120, WATER) + bubble(105, 112, 9) + arrow(68, 112, 90, 112, RED, 4) + arrow(142, 112, 120, 112, RED, 4) + bubble(295, 112, 34) +
    arrow(280, 112, 266, 112, GREEN, 4) + arrow(310, 112, 324, 112, GREEN, 4) + lab(105, 200, 'Bọt xẹp', 'It collapses') + lab(295, 200, 'Bọt lớn lên', 'It grows'), 234);
  /** 1.9 px a kPa from 60 kPa at x = 60; 4 px a degree, 80 °C at y = 238 */
  function gx(p) { return +(60 + (p - 60) * 1.9).toFixed(1); }
  function gy(t) { return 238 - (t - 80) * 4; }
  var CURVE = [[60, 86], [70, 90], [85, 95], [101, 100], [121, 105], [143, 110], [169, 115], [199, 120], [215, 122.4]];
  var graphPic = card(line('M60,70 V242 H376', INK, 3) + line('M' + CURVE.map(function (p) { return gx(p[0]) + ',' + gy(p[1]); }).join(' L'), RED, 5, null, 'curve') + [[70, 90], [101, 100], [199, 120]].map(function (p) { return '<circle class="mark" data-p="' + p[0] + '" data-t="' + p[1] + '" cx="' + gx(p[0]) + '" cy="' + gy(p[1]) + '" r="7" fill="' + INK + '"/>' + line('M' + gx(p[0]) + ',242 v8', INK, 3); }).join('') +
    lab(24, 30, 'Nhiệt độ sôi', 'Boiling point', RED, 'start') + same(92, 222, '90 °C', INK, 'start') + same(152, 182, '100 °C', INK, 'start') + same(306, 62, '120 °C', INK, 'end') + same(gx(70), 274, '70') + same(gx(101), 274, '101') + same(gx(199), 274, '200') + lab(200, 304, 'Áp suất trên mặt nước (kPa)', 'Pressure on the water (kPa)'), 338);
  /** 186 px for 3 147 m */
  var mountPic = card('<path class="hill" d="M10,240 L110,54 L210,240 Z" fill="#a7c4a0" stroke="' + GREEN + '" stroke-width="3" stroke-linejoin="round"/>' + '<circle cx="110" cy="54" r="7" fill="' + RED + '"/><circle class="sapa" cx="162.3" cy="151.3" r="7" fill="' + RED + '"/><circle cx="210" cy="240" r="7" fill="' + RED + '"/>' +
    lab(146, 32, 'Đỉnh Fansipan', 'Fansipan top', INK, 'start') + lab(156, 86, 'gần 90 °C', 'nearly 90 °C', RED, 'start') + lab(186, 152, 'Ở Sa Pa:', 'In Sa Pa:', INK, 'start') + same(312, 152, '95 °C', RED, 'start') + lab(230, 226, 'Biển 100 °C', 'Sea 100 °C', INK, 'start'), 258);
  var cookerPic = card(lab(200, 28, 'Hơi bị nhốt, ép mạnh', 'Trapped steam presses') + pot(110, 100, 180, 104, 0.6) + lid(110, 100, 180, true) + arrow(150, 112, 150, 136, RED) + arrow(200, 112, 200, 136, RED) + arrow(250, 112, 250, 136, RED) + same(200, 184, '115–120 °C') + flames(200, 212, 5), 250);
  var sterilPic = card(rect(70, 30, 260, 130, STEEL, MUTED) + rect(92, 50, 216, 90, WHITE, MUTED) + line('M120,120 L176,72 M120,72 L176,120', INK, 5) + '<circle cx="112" cy="126" r="8" fill="none" stroke="' + INK + '" stroke-width="4"/><circle cx="112" cy="66" r="8" fill="none" stroke="' + INK + '" stroke-width="4"/>' + same(246, 103, '121 °C', RED) + lab(200, 194, 'Hấp dụng cụ y tế', 'Steaming medical tools'), 228);
  var forcePic = card(lab(104, 32, '3 200 N', '3,200 N', RED) + rect(24, 68, 160, 14, MUTED, null, 'lid') + arrow(54, 132, 54, 90, RED) + arrow(104, 132, 104, 90, RED) + arrow(154, 132, 154, 90, RED) + lab(104, 172, 'Hơi đẩy nắp', 'Steam lifts') + same(208, 110, '=', INK, null, 30) + rect(228, 62, 158, 78, STEEL, MUTED) + lab(307, 100, 'Vật 320 kg', '320 kg load') + lab(307, 172, 'Nặng ngang', 'As heavy as'), 206);
  function hole(cx, y) { return rect(cx - 80, y, 68, 14, MUTED) + rect(cx + 12, y, 68, 14, MUTED); }
  var regPic = card(hole(100, 112) + rect(70, 66, 60, 44, INK, null, 'weight') + arrow(100, 158, 100, 132, RED, 4) + lab(100, 188, 'Ép yếu: đóng', 'Weak: shut') + hole(300, 112) + rect(270, 36, 60, 44, INK, null, 'weight') + arrow(300, 158, 300, 96, RED, 6) + line('M262,100 q-14,-6 -26,4 M338,100 q14,-6 26,4', STEAM, 4, null, 'steam') + lab(300, 188, 'Đủ ép: xì hơi', 'Strong: vents', RED), 222);
  var backupPic = card(lab(20, 30, 'Van chính bị nghẹt', 'Main valve blocked', RED, 'start') + rect(40, 126, 320, 16, MUTED) + rect(82, 80, 52, 44, INK) + line('M88,84 L128,120 M128,84 L88,120', '#fca5a5', 6) + rect(268, 92, 44, 14, GREEN, null, 'plug') + steam(290, 84) + arrow(290, 180, 290, 150, RED, 5) + arrow(108, 180, 108, 150, RED, 5) + lab(380, 208, 'Van dự phòng mở', 'Back-up valve opens', GREEN, 'end'), 242);
  var pinPic = card(pot(44, 76, 112, 60, 0.6) + lid(44, 76, 112, true) + pot(244, 76, 112, 60, 0.6) + lid(244, 76, 112, false) + lab(100, 170, 'Nhô: còn ép', 'Up: pressure', RED) + lab(300, 170, 'Tụt: hết ép', 'Down: none', GREEN), 204);
  var fillPic = card(pot(44, 24, 112, 90, 2 / 3, 'two-thirds') + same(100, 92, '2/3') + pot(244, 24, 112, 90, 0.5, 'half') + same(300, 100, '1/2') + lab(100, 148, 'Món thường', 'Most foods') + lab(300, 148, 'Gạo, đậu', 'Rice, beans'), 182);
  function box(x, y, fill, stroke, vi, en) { return rect(x, y, 182, 56, fill, stroke) + lab(x + 91, y + 26, vi, en); }
  function column(x, fill, color, rows) { return lab(x + 91, 30, rows[0][0], rows[0][1], color) + rows.slice(1).map(function (r, i) { return box(x, 64 + i * 88, fill, color, r[0], r[1]) + (i < 2 ? arrow(x + 91, 126 + i * 88, x + 91, 146 + i * 88, color) : ''); }).join(''); }
  var summaryPic = card(column(10, '#dbeafe', BLUE, [['Núi cao', 'High up'], ['Ép yếu', 'Weak pressure'], ['Dưới 100 °C', 'Under 100 °C'], ['Lâu chín', 'Cooks slowly']]) +
    column(208, '#fee2e2', RED, [['Nồi áp suất', 'Pressure cooker'], ['Ép mạnh', 'High pressure'], ['Trên 100 °C', 'Over 100 °C'], ['Mau mềm', 'Softens fast']]), 306);

  /* ---------- pictures of questions ---------- */
  var ROWS = [[43, 78], [100, 100], [143, 110], [170, 115], [200, 120]];
  var tablePic = card(lab(90, 32, 'Van 0,43 N', '0.43 N valve') + rect(62, 66, 56, 44, INK) + rect(14, 114, 68, 14, MUTED) + rect(98, 114, 68, 14, MUTED) + arrow(90, 166, 90, 136, RED, 5) + lab(90, 196, 'Lỗ 10 mm²', '10 mm² hole') +
    [['kPa', '°C']].concat(ROWS).map(function (r, i) { return rect(206, 12 + i * 38, 90, 38, i ? WHITE : '#fde68a', MUTED) + rect(296, 12 + i * 38, 90, 38, i ? WHITE : '#fde68a', MUTED) + same(251, 39 + i * 38, String(r[0])) + same(341, 39 + i * 38, String(r[1])); }).join(''), 252);
  var stuckPic = card(pot(110, 92, 180, 90, 0.5) + lid(110, 92, 180, true) + line('M238,62 L292,42', RED, 3) + lab(300, 32, 'Chốt', 'Pin', RED, 'start') + lab(110, 30, 'Van im', 'Valve silent', INK) + lab(200, 214, 'Bếp đã tắt', 'Stove is off'), 248);
  /** 4 px a minute; big flame dark, small flame light */
  function run(y, big, small) { return rect(20, y, big * 4.6, 34, '#ea580c', INK, 'big') + rect(20 + big * 4.6, y, small * 4.6, 34, '#fed7aa', INK, 'small') + same(20 + big * 2.3, y + 25, String(big), WHITE) + same(20 + (big + small / 2) * 4.6, y + 25, String(small)); }
  var gasPic = card(lab(20, 30, 'Nồi thường (phút)', 'Open pot (minutes)', INK, 'start') + run(64, 10, 60) + lab(20, 128, 'Nồi áp suất (phút)', 'Pressure cooker (minutes)', INK, 'start') + run(162, 15, 20) + rect(20, 220, 26, 26, '#ea580c', INK) + lab(56, 240, 'Lửa to', 'Big flame', INK, 'start') + rect(206, 220, 26, 26, '#fed7aa', INK) + lab(242, 240, 'Lửa nhỏ', 'Small flame', INK, 'start'), 276);
  function dial(cx, vi, en, out) { return '<circle cx="' + cx + '" cy="78" r="58" fill="' + WHITE + '" stroke="' + MUTED + '" stroke-width="5"/>' + line('M' + cx + ',52 v-22', RED, 5) + same(cx, 86, '104') + lab(cx, 170, vi, en) + same(cx, 224, out, BLUE); }
  var dialPic = card(dial(100, 'Ở Hải Phòng', 'In Hai Phong', '101 kPa') + dial(300, 'Ở Sa Pa', 'In Sa Pa', '85 kPa') + lab(200, 254, 'Áp suất ngoài trời', 'Air pressure outside', BLUE), 288);

  function mc(id, kind, place, prompt, correct, good, distractors, explain, figure) {
    var options = distractors.map(function (o) { return { text: o[0], feedback: o[1] }; });
    options.splice(place, 0, { text: correct, correct: true, feedback: good });
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options };
    if (figure) out.figure = figure;
    return out;
  }
  var pressAlt = q('Trong nồi nước đang đun có một bọt hơi. Không khí ép xuống mặt nước, nước ép vào bọt.', 'A steam bubble in heated water. Air presses down on the water and the water squeezes the bubble.');
  var graphAlt = q('Đường cong đi lên. Áp suất 70 kPa thì nước sôi ở 90 °C, 101 kPa ở 100 °C, 200 kPa ở 120 °C.', 'A rising curve. At 70 kPa water boils at 90 °C, at 101 kPa at 100 °C, at 200 kPa at 120 °C.');
  var mountAlt = q('Ngọn núi. Ở biển nước sôi ở 100 °C, ở Sa Pa 95 °C, trên đỉnh Fansipan gần 90 °C.', 'A mountain. Water boils at 100 °C by the sea, 95 °C in Sa Pa, nearly 90 °C on top of Fansipan.');
  var cookerAlt = q('Nồi áp suất khoá kín. Hơi bị nhốt ép xuống mặt nước, nước nóng 115 đến 120 °C.', 'A locked pressure cooker. Trapped steam presses on the water, which is at 115 to 120 °C.');
  var regAlt = q('Khi hơi ép yếu, van nặng đậy kín lỗ. Khi hơi đủ mạnh, van nhấc lên và hơi xì ra.', 'When the steam is weak the weight covers the hole. When it is strong enough the weight lifts and steam escapes.');
  var pinAlt = q('Bên trái chốt đỏ nhô cao, trong nồi còn ép. Bên phải chốt đã tụt xuống, hết ép.', 'On the left the red pin is up: pressure inside. On the right the pin has dropped: no pressure.');

  KL.registerLesson({
    id: 'p8-boil-pressure', version: 1, minutes: 25,
    summary: q('Áp suất trên mặt nước quyết định nước sôi ở bao nhiêu độ. Nhờ vậy con hiểu nồi áp suất, chuyện nấu cơm trên núi và cách dùng nồi an toàn.',
      'The pressure on the water decides how hot it is when it boils. That explains pressure cookers, cooking in the mountains and how to stay safe.'),
    terms: [q('nhiệt độ sôi', 'boiling point'), q('áp suất', 'pressure'), q('hơi nước', 'steam (water vapour)'), q('nồi áp suất', 'pressure cooker'), q('van điều áp', 'pressure regulator'), q('van an toàn', 'safety valve')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vật Lý với AIducation', verified: '2026-12-26', title: q('Vì sao nồi áp suất nấu nhanh chín hơn nồi thường?', 'Why a pressure cooker cooks faster than an open pot'), url: 'https://www.youtube.com/watch?v=eQ2mr4PlsN8' },
      { kind: 'video', lang: 'vi', source: 'Góc nhìn nguyên lý', verified: '2026-12-26', title: q('Nồi áp suất đun nước tới 120 °C bằng cách nào?', 'How a pressure cooker heats water to 120 °C'), url: 'https://www.youtube.com/watch?v=qxsOdTH-XpE' },
      { kind: 'video', lang: 'en', source: 'Wayne Breslyn (Dr. B.)', verified: '2026-12-26', title: q('Áp suất khí quyển và sự sôi', 'Atmospheric pressure and boiling'), url: 'https://www.youtube.com/watch?v=aiwynTBdln8' }
    ],
    steps: {
      hook: {
        scenario: q('Nhà Vy hầm chân giò. Nồi thường mất 90 phút thịt mới mềm. Nồi áp suất chỉ mất 30 phút (giả sử). Thịt như nhau, bếp cũng như nhau.',
          'Vy’s family stews pork leg. In an open pot the meat takes 90 minutes to soften. In a pressure cooker it takes only 30 (made-up times). Same meat, same stove.'),
        figure: { svg: hookPic, alt: q('Nồi thường 90 phút và nồi áp suất 30 phút, trong mỗi nồi có dấu hỏi.', 'An open pot, 90 minutes, and a pressure cooker, 30 minutes, each with a question mark.') },
        prompt: q('Con đoán xem, vì sao thịt trong nồi áp suất mau mềm?', 'Why do you think the meat softens so fast in the pressure cooker?'),
        options: [{ text: q('Hơi nước ép mạnh làm thịt nát ra', 'The steam presses so hard that it crushes the meat') }, { text: q('Nồi dày nên ngọn lửa nóng hơn', 'The pot is thick, so the flame is hotter') }, { text: q('Nước trong nồi nóng hơn 100 °C', 'The water inside is hotter than 100 °C') }],
        answer: 2,
        reveal: q('Nước trong nồi áp suất nóng tới khoảng 115–120 °C, nên thịt mau mềm. Ở nồi mở, lửa to mấy nước cũng chỉ quanh 100 °C. Vậy cái nắp kín đã làm gì để nước nóng thêm được?',
          'Water in a pressure cooker reaches about 115–120 °C, so the meat softens fast. In an open pot, however big the flame, water stays near 100 °C. So what does the locked lid do to let it get hotter?')
      },
      explore: {
        intro: q('Có hai trò. **Sôi ở mức nào?** Con đoán xem nước ở mỗi nơi sôi dưới, khoảng hay trên 100 °C. **Nhắc bếp**: một người lớn đang nấu, con nhìn lửa, van và hơi rồi đoán việc nên làm. Mỗi câu chỉ tính lần đoán đầu tiên. Đây là trò trên màn hình, con không thử với nồi thật.',
          'There are two games. **How hot does it boil?** Guess if the water in each place boils under, near or over 100 °C. **Kitchen helper**: an adult is cooking; look at the flame, the valve and the steam and guess what to do. Only the first guess of each one counts. This is a screen game. Do not try it with a real cooker.'),
        widget: 'p8-boil-pressure/boil-lab',
        tasks: [
          { id: 'boil-four', auto: true, text: q('Sôi ở mức nào? Đoán đúng ngay lần đầu 4 câu.', 'How hot does it boil? Guess 4 right the first time.') },
          { id: 'boil-all', auto: true, text: q('Vẫn trò đó: từ 4 câu đúng trở lên, có đủ cả ba loại kết quả.', 'Same game: 4 or more right, with all three kinds of result among them.') },
          { id: 'cook-four', auto: true, text: q('Nhắc bếp: đoán đúng ngay lần đầu 4 câu.', 'Kitchen helper: guess 4 right the first time.') },
          { id: 'cook-all', auto: true, text: q('Vẫn trò đó: từ 4 câu đúng trở lên, có đủ cả ba loại kết quả.', 'Same game: 4 or more right, with all three kinds of result among them.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bọt hơi phải đẩy lại được sức ép', 'A bubble must push back'), items: [
            { svg: pressPic, alt: pressAlt, text: q('Ở đáy nồi, nước hoá hơi thành bọt. Không khí ép lên mặt nước, sức ép ấy truyền xuống và bóp bọt lại.', 'At the bottom, water turns into steam bubbles. Air presses on the water, and that pressure passes down and squeezes them.') },
            { svg: growPic, alt: q('Ở 90 °C bọt nhỏ bị bóp xẹp. Ở 100 °C bọt lớn đẩy ra được.', 'At 90 °C a small bubble is squeezed flat. At 100 °C a big bubble pushes outwards.'), text: q('Nước càng nóng, hơi trong bọt đẩy ra càng mạnh. Khi đẩy ngang sức ép bên ngoài, bọt lớn lên được và nước sôi.', 'The hotter the water, the harder the steam in a bubble pushes. When it matches the pressure outside, bubbles grow: the water boils.') },
            { svg: graphPic, alt: graphAlt, text: q('Mặt nước bị ép mạnh hơn thì nước phải nóng hơn mới sôi. Ép yếu đi thì nước sôi ở nhiệt độ thấp hơn.', 'With more pressure on it, water must get hotter to boil. With less pressure, it boils at a lower temperature.') }
          ] },
          { type: 'check', question: mc('p8pb-c1', 'explain', 1, q('Nước trong bình dày đang sôi, hơi thoát ra qua ống. Cô khoá ống, vẫn đun đều. Bọt bỗng biến mất một lúc. Vì sao?', 'Water in a thick vessel is boiling and steam leaves by a tube. The teacher shuts the tube and keeps heating. The bubbles vanish for a while. Why?'),
            q('Hơi dồn lại ép mạnh hơn, bọt chưa đẩy nổi', 'Steam builds up and presses harder than bubbles can push'), q('Nước phải nóng thêm thì bọt mới lớn lại được.', 'The water must get hotter before bubbles can grow.'), [
              [q('Hết không khí nên nước không sôi được nữa', 'With no fresh air, the water can no longer boil'), q('Bọt khi sôi chứa hơi nước. Nước hoá hơi có cần không khí không?', 'Boiling bubbles hold steam. Does water need air to turn into steam?')],
              [q('Hơi không thoát được nên nước nguội bớt đi', 'The steam cannot leave, so the water cools down'), q('Bếp vẫn đun. Nhiệt vào bình thì nước nóng lên hay nguội đi?', 'The heat is still on. Does the water warm up or cool down?')]
            ], q('Nước vẫn nóng dần lên dù trông lặng. Đủ nóng thì bọt lại thắng được sức ép mới. Chỉ thầy cô làm với bình chịu áp có van an toàn, con không đun bình kín.', 'The water still gets hotter though it looks calm. Once hot enough, bubbles beat the new pressure. Only teachers do this, with a pressure vessel and safety valve. Never heat a sealed container.')) },
          { type: 'chain', title: q('Trên núi và trong nồi kín', 'On a mountain and in a locked pot'), items: [
            { svg: mountPic, alt: mountAlt, text: q('Lên cao, không khí ép yếu đi. Nước sôi ở khoảng 95 °C tại Sa Pa, gần 90 °C trên Fansipan. Cơm dễ sượng.', 'High up, air presses less. Water boils at about 95 °C in Sa Pa, nearly 90 °C on top of Fansipan. Rice cooks slowly and poorly.') },
            { svg: cookerPic, alt: cookerAlt, text: q('Nồi áp suất nhốt hơi lại, hơi ép mạnh lên mặt nước. Nước lên tới khoảng 115–120 °C nên món ăn mau mềm.', 'A pressure cooker traps steam, which presses hard on the water. The water reaches about 115–120 °C, so food softens fast.') },
            { svg: sterilPic, alt: q('Máy hấp có kéo và kẹp bên trong, ghi 121 °C.', 'A steam steriliser with medical tools inside, marked 121 °C.'), text: q('Bệnh viện hấp dụng cụ bằng hơi nước 121 °C để diệt vi khuẩn. Hơi nóng như thế là nhờ áp suất cao.', 'Hospitals steam their tools at 121 °C to kill germs. High pressure is what makes steam that hot.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Hơi ép mạnh làm thịt nát ra? Không. Hơi ép đều mọi phía. Thịt mau mềm là vì nước nóng hơn 100 °C.', 'Does the steam crush the meat? No. It presses evenly from all sides. The meat softens fast because the water is hotter than 100 °C.') },
          { type: 'callout', kind: 'myth', text: q('Lửa càng to nước càng nóng? Không. Nồi mở đã sôi thì lửa to chỉ làm nước cạn nhanh. Vặn nhỏ vừa đủ sôi là đỡ tốn gas.', 'Does a bigger flame make hotter water? No. Once an open pot boils, it only boils away faster. Turn the flame down and save gas.') },
          { type: 'check', question: mc('p8pb-c2', 'real-world', 2, q('Ở trại cao 3 000 m, nhóm leo núi luộc khoai bằng nồi thường, đúng số phút như ở nhà. Khoai vẫn sượng. Làm thế nào cho khoai chín mà đỡ tốn gas?', 'At a camp 3,000 m up, climbers boil potatoes in an ordinary pot for the same time as at home. They are still hard. How can they cook them and save gas?'),
            q('Đậy vung, để lửa vừa đủ sôi, luộc lâu hơn', 'Cover it, keep it just boiling and cook for longer'), q('Nước ở đây sôi mà chưa đủ nóng, nên cần thêm thời gian.', 'Water boils cooler here, so it needs more time.'), [
              [q('Vặn lửa thật to, luộc đúng giờ như ở nhà', 'Use a very big flame, cook as long as at home'), q('Nồi đã sôi rồi. Lửa to thêm thì nước nóng lên hay chỉ cạn đi?', 'It is already boiling. Does a bigger flame heat the water or just boil it away?')],
              [q('Đổ thêm nước, để lửa to, luộc đúng giờ cũ', 'Add water, use a big flame, keep the same time'), q('Thêm nước có đổi được sức ép của không khí lên mặt nước không?', 'Does more water change how hard the air presses on it?')]
            ], q('Lên cao, nhiệt độ sôi thấp nên phải nấu lâu hơn. Vung thường không khoá kín, chỉ giữ bớt nhiệt và hơi, chứ không biến nồi thành nồi áp suất.', 'High up the boiling point is lower, so cooking takes longer. An ordinary lid does not lock. It keeps in some heat and steam but does not make a pressure cooker.')) },
          { type: 'chain', title: q('Nồi áp suất giữ an toàn thế nào?', 'How does a cooker stay safe?'), items: [
            { svg: forcePic, alt: q('Hơi đẩy nắp lên với lực 3 200 N, ngang sức nặng của 320 kg.', 'Steam pushes the lid up with 3,200 N, the weight of 320 kg.'), text: q('Nắp 0,04 m². Hơi ép hơn bên ngoài 80 000 Pa. F = 80 000 · 0,04 = 3 200 N, ngang 320 kg.', 'The lid is 0.04 m². Steam presses 80,000 Pa more than air. F = 80,000 · 0.04 = 3,200 N, the weight of 320 kg.') },
            { svg: regPic, alt: regAlt, text: q('**Van điều áp**: hơi đủ mạnh thì nhấc van, xì bớt ra, áp suất thôi tăng. Lúc ấy người nấu vặn nhỏ lửa.', '**Regulator**: strong enough steam lifts it and some escapes, so the pressure stops rising. The cook then turns the flame down.') },
            { svg: backupPic, alt: q('Van chính bị nghẹt. Van dự phòng bật mở cho hơi thoát ra.', 'The main valve is blocked. The back-up valve opens and lets steam out.'), text: q('**Van an toàn** là lớp dự phòng. Van chính bị nghẹt mà áp suất tăng quá, van này mở cho hơi thoát.', 'The **safety valve** is a back-up. If the main valve is blocked and the pressure gets too high, it opens.') },
            { svg: fillPic, alt: q('Nồi món thường có nước tới 2/3. Nồi gạo, đậu chỉ tới 1/2.', 'Most foods fill the pot to 2/3. Rice and beans only to 1/2.'), text: q('Không đổ quá 2/3 nồi. Gạo, đậu nở và sủi bọt, dễ làm nghẹt van, nên chỉ đổ tới nửa nồi.', 'Never fill past 2/3. Rice and beans swell and froth and can block the valve, so fill only to half.') },
            { svg: pinPic, alt: pinAlt, text: q('Nhiều nồi có chốt báo. Chỉ mở nắp khi đã tắt bếp, hơi thoát hết và chốt đã tụt xuống.', 'Many cookers have a pin. Open the lid only when the stove is off, the steam is gone and the pin has dropped.') }
          ] },
          { type: 'callout', kind: 'warning', text: q('Chỉ người lớn dùng nồi áp suất. Trước khi nấu, soi lỗ van phải thấy sáng. Không bao giờ bẩy nắp hay bịt van.', 'Only adults use a pressure cooker. Before cooking, light must show through the valve hole. Never force the lid or cover the valve.') },
          { type: 'callout', kind: 'warning', text: q('Bỏng hơi nước: xả nước vòi mát 20 phút, gọi người lớn. Không đá, kem đánh răng, nước mắm. Bỏng rộng, sâu hay ở mặt: gọi **115**.', 'Steam burn: cool running water for 20 minutes, call an adult. No ice, toothpaste or fish sauce. Large, deep or on the face: call **115**.') }
        ]
      },
      summary: {
        figure: { svg: summaryPic, alt: q('Hai cột. Núi cao: ép yếu, sôi dưới 100 °C, lâu chín. Nồi áp suất: ép mạnh, sôi trên 100 °C, mau mềm.', 'Two columns. High up: weak pressure, boils under 100 °C, cooks slowly. Pressure cooker: high pressure, over 100 °C, softens fast.') },
        keyPoints: [
          { svg: pressPic, alt: pressAlt, text: q('Nước sôi khi bọt hơi đẩy lại được sức ép.', 'Water boils when its bubbles can push back.') },
          { svg: graphPic, alt: graphAlt, text: q('Ép mạnh thì sôi ở nhiệt độ cao, ép yếu thì ngược lại.', 'Higher pressure, higher boiling point; lower pressure, lower.') },
          { svg: cookerPic, alt: cookerAlt, text: q('Nồi áp suất làm nước nóng tới 115–120 °C.', 'A pressure cooker takes water to 115–120 °C.') },
          { svg: regPic, alt: regAlt, text: q('Van điều áp xì bớt hơi, van an toàn là dự phòng.', 'The regulator vents steam; the safety valve is a back-up.') },
          { svg: pinPic, alt: pinAlt, text: q('Hết hơi, chốt tụt rồi mới mở nắp.', 'Open only with no steam and the pin down.') }
        ],
        links: [
          { lesson: 'p8-fluid-pressure', note: q('Ở đó con biết không khí ép lên mọi vật. Ở đây sức ép ấy quyết định nước sôi ở bao nhiêu độ.', 'There you learned that air presses on everything. Here that pressure decides how hot water boils.') },
          { lesson: 'p8-pressure', note: q('Từ p = F/S con tính được lực hơi đẩy lên nắp và lên van.', 'From p = F/S you can find the force of steam on the lid and the valve.') },
          { lesson: 'c6-states', note: q('Ở đó nước sôi ở 100 °C với áp suất thường. Bài này xem khi áp suất đổi thì sao.', 'There water boils at 100 °C at normal pressure. This lesson shows what happens when the pressure changes.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p8pb-p1', type: 'order', kind: 'predict',
            prompt: q('Xếp năm nơi theo nhiệt độ mà nước bắt đầu sôi, từ thấp đến cao.', 'Put the five places in order of the temperature at which water starts to boil, lowest first.'),
            items: [
              { text: q('Nồi mở ở trại cao 4 000 m', 'Open pot at a camp 4,000 m up') },
              { text: q('Nồi mở ở bản cao 1 200 m', 'Open pot in a village 1,200 m up') },
              { text: q('Nồi mở ở bãi biển', 'Open pot on the beach') },
              { text: q('Nồi áp suất ở bãi biển', 'Pressure cooker on the beach') },
              { text: q('Khe nước nóng dưới đáy biển sâu 2 000 m', 'Hot spring on the sea floor, 2,000 m deep') }
            ],
            wrongFeedback: q('Ở mỗi nơi, con hỏi: cái gì đang ép lên nước, ép mạnh hay yếu? Dưới biển sâu, ngoài không khí còn có gì ép?', 'For each place ask: what presses on the water, and how hard? Deep in the sea, what presses besides air?'),
            explain: q('Ép càng mạnh thì sôi ở nhiệt độ càng cao. Dưới đáy biển sâu, cả cột nước ép xuống, nên nước phun ra từ khe nóng hơn 300 °C mà vẫn không sôi.', 'The harder the pressure, the hotter water must be to boil. On the deep sea floor a whole column of water presses down, so water from hot vents can be over 300 °C and still not boil.') },
          { id: 'p8pb-p2', type: 'numeric', kind: 'connect',
            prompt: q('Nối với p = F/S: giả sử van nặng 0,43 N đậy lỗ 0,00001 m² (10 mm²). Không khí cũng ép lên van 100 kPa. Hơi vừa nhấc được van thì nước sôi ở bao nhiêu độ? Dò bảng. (1 kPa = 1 000 Pa)', 'Linked to p = F/S: suppose a 0.43 N valve covers a 0.00001 m² (10 mm²) hole. Air also presses on it with 100 kPa. When steam just lifts the valve, how hot is the boiling water? Use the table. (1 kPa = 1,000 Pa)'),
            figure: { svg: tablePic, alt: q('Van nặng 0,43 N trên lỗ 10 mm². Bảng áp suất và nhiệt độ sôi: 43 kPa 78 °C, 100 kPa 100 °C, 143 kPa 110 °C, 170 kPa 115 °C, 200 kPa 120 °C.', 'A 0.43 N valve on a 10 mm² hole. Table of pressure and boiling point: 43 kPa 78 °C, 100 kPa 100 °C, 143 kPa 110 °C, 170 kPa 115 °C, 200 kPa 120 °C.') },
            answer: 110, tolerance: 0, unit: q('°C', '°C'),
            commonErrors: [
              { value: 78, feedback: q('Con mới tính riêng cái van. Còn thứ gì ở ngoài cũng đang ép xuống van?', 'You counted only the valve. What else outside presses down on it?') },
              { value: 100, feedback: q('Đó là khi chỉ có không khí ép. Hơi còn phải nhấc cái van nữa.', 'That is with air alone. The steam must lift the valve as well.') },
              { value: 143, feedback: q('Đây là áp suất. Con dò sang cột °C nhé.', 'This is the pressure. Now read across to the °C column.') }
            ],
            wrongFeedback: q('Con tính áp suất do van ép xuống lỗ, đổi ra kPa, cộng với áp suất không khí, rồi dò bảng.', 'Find the pressure of the valve on the hole, change it into kPa, add the air pressure, then use the table.'),
            explain: q('Van ép xuống 0,43 : 0,00001 = 43 000 Pa = 43 kPa. Cộng 100 kPa của không khí được 143 kPa, ứng với 110 °C. Van nặng hơn thì nước nóng hơn, nhưng nắp cũng chịu lực lớn hơn, nên không ai được tự ý chất thêm vật nặng lên van.', 'The valve presses with 0.43 : 0.00001 = 43,000 Pa = 43 kPa. Add 100 kPa of air: 143 kPa, which matches 110 °C. A heavier valve means hotter water but also more force on the lid, so nobody may add weight to a valve.') },
          mc('p8pb-p3', 'what-if', 0, q('Xưởng muốn làm bay bớt nước trong nước dứa, nhưng không được để nóng quá 60 °C. Làm thế nào để nước dứa sôi ở đúng mức ấy?', 'A factory wants to boil some of the water out of pineapple juice, but the juice must not get hotter than 60 °C. How can it boil at that temperature?'),
            q('Đậy kín rồi hút bớt không khí ra', 'Seal it and pump some air out'), q('Mặt nước bị ép yếu thì bọt lớn được khi còn chưa nóng lắm.', 'With little pressure, bubbles can grow while it is still fairly cool.'), [
              [q('Đậy kín rồi bơm thêm không khí vào', 'Seal it and pump more air in'), q('Thêm không khí thì mặt nước bị ép mạnh hơn hay yếu đi?', 'Does more air press harder on the surface, or less?')],
              [q('Để mở rồi đun bằng lửa thật nhỏ', 'Leave it open over a very low flame'), q('Lửa nhỏ thì nóng lên chậm. Nhưng muốn sôi, nồi mở phải lên tới bao nhiêu độ?', 'A low flame heats slowly. But how hot must an open pot get before it boils?')]
            ], q('Khi áp suất còn khoảng một phần năm bình thường, nước sôi ở 60 °C. Đây là nồi áp suất làm ngược lại. Nhiều nhà máy cô đặc nước quả bằng cách này để đỡ hỏng vì nhiệt.', 'At about a fifth of normal pressure water boils at 60 °C. It is a pressure cooker in reverse. Many factories concentrate fruit juice this way so that heat spoils it less.')),
          mc('p8pb-p4', 'find-error', 1, q('Cô Hạnh hầm đậu đen. Cô soi lỗ van thấy sáng, cho đậu và nước lên tới 2/3 nồi, đậy nắp rồi bật lửa to. Van reo thì cô vặn nhỏ lửa. Tắt bếp, cô chờ chốt tụt mới mở. Cần sửa điều gì?', 'Ms Hanh stews black beans. She sees light through the valve hole, fills the pot to 2/3, locks the lid and uses a big flame. When the valve rocks she turns it down. Stove off, she waits for the pin to drop. What must change?'),
            q('Lượng đậu và nước', 'The amount of beans and water'), q('Đậu nở và sủi bọt, dễ dâng lên tới van.', 'Beans swell and froth and can rise to the valve.'), [
              [q('Việc soi lỗ van', 'The check of the valve hole'), q('Lỗ van bị nghẹt thì hơi thoát ra lối nào? Vậy việc này có thừa không?', 'If the hole is blocked, where does the steam go? So is this check useless?')],
              [q('Lúc vặn nhỏ lửa', 'When she turns the flame down'), q('Van đã xì hơi thì áp suất còn tăng nữa không? Lửa to thêm để làm gì?', 'Once the valve vents, does the pressure still rise? What would a big flame add?')],
              [q('Lúc mở nắp', 'When she opens the lid'), q('Chốt đã tụt cho biết điều gì về hơi bên trong?', 'What does the dropped pin tell you about the steam inside?')]
            ], q('Mức 2/3 dành cho món thường. Gạo, đậu chỉ tới nửa nồi. Vài loại đậu dễ sủi bọt còn không được nấu bằng một số nồi, nên người lớn cần đọc sách hướng dẫn.', 'The 2/3 mark is for most foods. Rice and beans go only to half. Some very frothy beans must not be cooked in certain cookers at all, so adults should read the manual.')),
          mc('p8pb-p5', 'real-world', 2, q('Bếp đã tắt một lúc. Van không còn xì hơi, nhưng chốt vẫn nhô lên và nắp xoay rất nặng. Bố định dùng sức mở cho nhanh. Con nói gì?', 'The stove has been off for a while. The valve is silent, but the pin is still up and the lid is very hard to turn. Dad wants to force it. What do you say?'),
            q('Bố cứ để yên, chờ chốt tụt xuống đã', 'Leave it alone until the pin drops, Dad'), q('Chốt và cái nắp nặng đều báo trong nồi còn ép.', 'The pin and the stiff lid both say there is pressure.'), [
              [q('Van im là hết ép rồi, bố xoay mạnh lên', 'The valve is silent, so it is safe; turn harder'), q('Lỗ van bị thức ăn bít thì van cũng im. Còn dấu hiệu nào khác nữa?', 'A valve blocked by food is silent too. What other signs are there?')],
              [q('Bố lắc nồi vài cái cho nắp lỏng ra nhé', 'Shake the pot a few times to loosen the lid'), q('Bên trong là nước rất nóng. Lắc có làm hơi bớt ép vào nắp không?', 'There is very hot water inside. Does shaking make the steam press less?')]
            ], q('Mấy dấu hiệu trái nhau thì tin dấu hiệu nguy hiểm. Bật nắp lúc còn ép, nước nóng và hơi có thể phụt vào người. Chờ nồi nguội hẳn mà vẫn kẹt thì xem sách hướng dẫn, không bẩy.', 'When signs disagree, trust the one that warns of danger. If the lid opens under pressure, hot water and steam can burst out. If it is still stuck when fully cool, read the manual; do not force it.'),
            { svg: stuckPic, alt: q('Nồi áp suất trên bếp đã tắt. Van im, chốt đỏ vẫn nhô lên.', 'A pressure cooker with the stove off. The valve is silent; the red pin is still up.') }),
          { id: 'p8pb-p6', type: 'numeric', kind: 'compute',
            prompt: q('Hai cách hầm cùng một món như hình. Mỗi phút, lửa to tốn 4 g gas, lửa nhỏ tốn 1 g (giả sử). Dùng nồi áp suất đỡ được bao nhiêu gam gas?', 'The picture shows two ways to stew the same dish. Each minute the big flame uses 4 g of gas and the small one 1 g (made-up data). How many grams of gas does the pressure cooker save?'),
            figure: { svg: gasPic, alt: q('Nồi thường: 10 phút lửa to, 60 phút lửa nhỏ. Nồi áp suất: 15 phút lửa to, 20 phút lửa nhỏ.', 'Open pot: 10 minutes on the big flame, 60 on the small. Pressure cooker: 15 minutes big, 20 small.') },
            answer: 20, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 40, feedback: q('Con mới so phần lửa nhỏ. Phần lửa to của hai nồi có bằng nhau không?', 'You compared only the small flame. Is the big-flame time the same for both?') },
              { value: 35, feedback: q('Đó là số phút bớt được. Mỗi phút lửa to và lửa nhỏ có tốn gas như nhau không?', 'That is the minutes saved. Do a big-flame minute and a small-flame minute use the same gas?') },
              { value: 140, feedback: q('Con tính như thể lúc nào cũng để lửa to. Con xem lại màu của từng đoạn.', 'You counted a big flame all the time. Check the colour of each part.') }
            ],
            wrongFeedback: q('Con tính riêng lượng gas của từng nồi, mỗi nồi gồm phần lửa to và phần lửa nhỏ, rồi so hai nồi.', 'Work out the gas for each pot, big-flame part plus small-flame part, then compare.'),
            explain: q('Nồi thường: 10 · 4 + 60 · 1 = 100 g. Nồi áp suất: 15 · 4 + 20 · 1 = 80 g. Đỡ được 100 − 80 = 20 g. Nếu nồi thường cứ để lửa to suốt 70 phút thì tốn tới 280 g.', 'Open pot: 10 · 4 + 60 · 1 = 100 g. Pressure cooker: 15 · 4 + 20 · 1 = 80 g. It saves 100 − 80 = 20 g. If the open pot stayed on the big flame for all 70 minutes it would use 280 g.') }
        ]
      },
      apply: {
        intro: q('Giờ con giúp một trạm y tế trên núi, một người vừa bị bỏng và một chú nấu ăn liều lĩnh.', 'Now help a mountain clinic, someone who has just been burned and an uncle who cooks dangerously.'),
        questions: [
          mc('p8pb-a1', 'real-world', 0, q('Kim máy hấp dụng cụ cho biết hơi ép mạnh hơn không khí bên ngoài bao nhiêu. Ở Hải Phòng, kim chỉ 104 kPa thì máy đạt 121 °C. Mang lên Sa Pa, vẫn để 104 kPa thì sao?', 'The dial of a steam steriliser shows how much harder steam presses than the air outside. In Hai Phong, 104 kPa on the dial gives 121 °C. What if it stays at 104 kPa in Sa Pa?'),
            q('Chưa tới 121 °C, phải tăng số trên kim', 'It stays under 121 °C; the dial must go higher'), q('Ngoài trời ép yếu hơn nên tổng áp suất trong máy nhỏ hơn.', 'The air presses less, so the total inside is smaller.'), [
              [q('Vẫn đúng 121 °C, vì kim chỉ số như cũ', 'It is still 121 °C, as the dial reads the same'), q('Kim chỉ phần hơn so với bên ngoài. Bên ngoài ở hai nơi có ép như nhau không?', 'The dial shows the extra over the outside. Does the outside press the same in both places?')],
              [q('Nóng hơn 121 °C, vì trên núi nước dễ sôi', 'It is over 121 °C, as water boils easily up there'), q('Trên núi nước dễ sôi vì sôi ở nhiệt độ cao hơn hay thấp hơn?', 'Water boils easily up there because its boiling point is higher or lower?')]
            ], q('Ở Hải Phòng, tổng là 101 + 104 = 205 kPa. Ở Sa Pa chỉ có 85 + 104 = 189 kPa nên nước sôi khi chưa tới 121 °C, có thể không diệt hết vi khuẩn. Người vận hành phải chỉnh theo bảng độ cao của máy.', 'In Hai Phong the total is 101 + 104 = 205 kPa. In Sa Pa it is only 85 + 104 = 189 kPa, so the steam is under 121 °C and may not kill every germ. The operator must follow the altitude table of the machine.'),
            { svg: dialPic, alt: q('Hai đồng hồ cùng chỉ 104. Áp suất ngoài trời ở Hải Phòng 101 kPa, ở Sa Pa 85 kPa.', 'Two dials both read 104. The air pressure outside is 101 kPa in Hai Phong and 85 kPa in Sa Pa.') }),
          mc('p8pb-a2', 'real-world', 1, q('Hơi từ van phụt vào tay chị Mai. Chị tháo nhẫn, xả tay dưới vòi nước mát. Được 5 phút, chị thấy đỡ rát và muốn thôi. Chị nên làm gì?', 'Steam from the valve hits Mai’s hand. She takes off her ring and holds the hand under cool running water. After 5 minutes it hurts less and she wants to stop. What should she do?'),
            q('Xả tiếp cho đủ 20 phút, chưa bôi gì cả', 'Go on until 20 minutes; put nothing on it'), q('Đỡ rát chưa có nghĩa là đã làm mát đủ.', 'Less pain does not mean it has cooled enough.'), [
              [q('Thôi xả, bôi một lớp kem đánh răng mỏng', 'Stop, and spread a thin layer of toothpaste'), q('Kem cho cảm giác mát. Nó có lấy được nhiệt ra khỏi da như nước chảy không?', 'It feels cool. Does it carry heat away from the skin as running water does?')],
              [q('Thôi xả, áp túi đá vào cho mát nhanh hơn', 'Stop, and press on an ice pack to cool faster'), q('Da vừa bị bỏng đang yếu. Đá lạnh buốt có thể làm gì thêm cho nó?', 'Burned skin is already weak. What more could freezing ice do to it?')]
            ], q('Xả đủ 20 phút rồi che nhẹ bằng gạc hoặc vải sạch. Trẻ bị bỏng thì luôn phải hỏi bác sĩ. Bỏng rộng, sâu hoặc ở mặt thì gọi 115.', 'After a full 20 minutes, cover it lightly with clean gauze or cloth. For a burned child, always ask a doctor. If it is large, deep or on the face, call 115.')),
          { id: 'p8pb-a3', type: 'open', kind: 'real-world',
            prompt: q('Chú Năm kể: “Chú nấu cháo đậu gần đầy nồi áp suất. Van cứ xì hơi, chú nhét khăn ướt vào cho đỡ phí. Chín là chú bẩy nắp ngay.” Con chỉ ra ba chỗ nguy hiểm và cách sửa.', 'Uncle Nam says: “I fill the pressure cooker almost full of bean porridge. The valve hisses, so I stuff a wet cloth in it. Once done, I pry the lid off.” Point out three dangers and their fixes.'),
            points: [
              q('Cháo đậu nở, sủi bọt, dễ làm nghẹt van. Chỉ đổ tới nửa nồi.', 'Bean porridge swells, froths and can block the valve. Fill only to half.'),
              q('Bịt van thì hơi không thoát, áp suất cứ tăng. Van xì thì vặn nhỏ lửa.', 'With the valve blocked, steam cannot leave and pressure keeps rising. If it hisses, turn the flame down.'),
              q('Bẩy nắp lúc còn ép thì hơi phụt ra gây bỏng. Tắt bếp, chờ hết hơi, chốt tụt.', 'Prying the lid off under pressure lets steam burst out and burn. Stove off; wait until the pin drops.')
            ],
            model: q('Chú ơi, cháo đậu nở và sủi bọt nên chú xem sách hướng dẫn, có nồi không được nấu món này. Nấu được thì chú chỉ đổ tới nửa nồi thôi ạ. Van xì là để áp suất không tăng nữa. Chú đừng nhét khăn, cứ vặn nhỏ lửa. Lúc chín, hơi vẫn đẩy nắp rất mạnh. Chú tắt bếp, chờ chốt tụt rồi hãy mở.',
              'Uncle, bean porridge swells and froths, so please check the manual: some cookers must not cook it. If yours can, fill it only to half. When the valve hisses it is stopping the pressure from rising. Do not stuff it; turn the flame down and you will waste less. When the food is done, steam still pushes very hard on the lid. Turn the stove off and wait until the steam is gone and the pin has dropped.'),
            explain: q('Bài làm tốt nói được việc của cái van, lực của hơi lên nắp, và cách sửa cho từng chỗ.', 'A good answer explains what the valve does, how steam pushes on the lid, and gives a fix for each danger.') }
        ],
        mission: q('Con chỉ nhìn và hỏi, không đun, không tự tháo gì. Khi nồi áp suất nhà mình đang nguội và để trống, nhờ người lớn chỉ cho con cái van, lỗ van, vòng cao su, chốt báo và vạch 2/3. Nhà không có thì xem hình trong sách hướng dẫn. Rồi con kể lại cho cả nhà vì sao không được bẩy nắp.',
          'Only look and ask. Do not heat anything or take anything apart. When your family’s pressure cooker is cold and empty, ask an adult to show you the valve, the valve hole, the rubber ring, the pin and the 2/3 mark. If you have none, look at the pictures in a manual. Then tell your family why nobody should force the lid.')
      },
      review: {
        cards: [
          { id: 'p8pb-r1', front: q('Khi nào thì nước sôi?', 'When does water boil?'), back: q('Khi hơi trong bọt đẩy ra ngang với áp suất ép lên mặt nước, bọt lớn lên được.', 'When the steam in its bubbles pushes as hard as the pressure on the water, so bubbles can grow.') },
          { id: 'p8pb-r2', front: q('Áp suất trên mặt nước tăng hay giảm thì nhiệt độ sôi đổi thế nào?', 'How does the boiling point change with the pressure on the water?'), back: q('Áp suất tăng thì nhiệt độ sôi tăng. Áp suất giảm thì nhiệt độ sôi giảm.', 'More pressure, higher boiling point. Less pressure, lower boiling point.') },
          { id: 'p8pb-r3', front: q('Vì sao trên núi cao cơm lâu chín?', 'Why does rice cook slowly high in the mountains?'), back: q('Không khí ép yếu nên nước sôi khi chưa tới 100 °C.', 'Air presses less, so water boils before it reaches 100 °C.') },
          { id: 'p8pb-r4', front: q('Van điều áp và van an toàn khác nhau thế nào?', 'How do the regulator and the safety valve differ?'), back: q('Van điều áp xì bớt hơi trong lúc nấu. Van an toàn chỉ mở khi van kia bị nghẹt và áp suất quá cao.', 'The regulator vents steam while cooking. The safety valve opens only if the regulator is blocked and the pressure is too high.') },
          { id: 'p8pb-r5', front: q('Bị bỏng hơi nước thì làm gì?', 'What do you do for a steam burn?'), back: q('Xả nước vòi mát 20 phút, gọi người lớn. Không đá, không kem đánh răng, không nước mắm.', 'Cool running water for 20 minutes and call an adult. No ice, no toothpaste, no fish sauce.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
