/* KHTN 8: the hydrometer. New lesson, 2026-12-26. Textbook used only for scope, terms and order; words, pictures and numbers are our own.
 * Sources, read 2026-12-26 (page text or extract of the page itself):
 * - A thinner stem is more sensitive; equal steps of density are marked closer together towards the bottom; small densities at the top:
 *   National Physical Laboratory, New Delhi, "Calibration of hydrometers at NPL", Indian J. Eng. Mater. Sci. 2 (1995) 89-92,
 *   https://nopr.niscpr.res.in/bitstream/123456789/29832/1/IJEMS%202(2)%2089-92.pdf
 * - Reading: stir, float freely, no air bubbles, at rest, eye at the plane of the liquid surface, temperature written on the instrument: National Bureau of Standards, Circular 16 (5th ed.),
 *   https://www.govinfo.gov/content/pkg/GOVPUB-C13-adcdcee3c248c6c2dfc530b763b0ae32/pdf/GOVPUB-C13-adcdcee3c248c6c2dfc530b763b0ae32.pdf ; not touching the jar, liquid left on the stem changes the reading, read the level surface and not the raised edge:
 *   Stevenson Reeves, https://www.stevenson-reeves.co.uk/howto.htm
 * - Straw and clay float; salty water lifts it, numbers grow towards the clay, a leak makes it sink further: American Association of Chemistry Teachers, "Homemade Hydrometers",
 *   https://teachchemistry.org/classroom-resources/homemade-hydrometers ; same idea with sand: Exploratorium, https://www.exploratorium.edu/snacks/eyedropper-hydrometer
 * - Egg: sinks in fresh water, floats in salt water, sinks again when fresh water is added: VnExpress (2017-02-01), https://vnexpress.net/thi-nghiem-trung-noi-va-trung-chim-3533530.html
 * - Bac Lieu salt: sea water about 2.5 degrees Baume, salt crystallises at 25-28: Cuc Di san van hoa, https://dsvh.gov.vn/nghe-lam-muoi-o-bac-lieu-3318
 * - Rice seed in 15% salt water, floating and hovering seeds thrown away: Trung tam Phat trien Nong nghiep Ha Noi, in Nong nghiep Viet Nam (2020-05-27),
 *   https://nongnghiepmoitruong.vn/ky-thuat-ngam-u-giong-lua-nhat-japonica-d265121.html
 * - Tiger prawn 15-25 per mille: Tong cuc Thuy san, guide 298/TCTS-NTTS (2013-02-01), https://khuyennongvn.gov.vn/ky-thuat-thuy-san/huong-dan-ky-thuat-nuoi-tom-nuoc-lo-tham-canh-ban-tham-canh-han-che-dich-benh-7651.html
 * - Dry season 2019-2020: 4 g/L line 78 km up the Ham Luong: Ministry of Agriculture and Rural Development, end-of-season report (conference of 2020-06-20),
 *   https://vncold.vn/Modules/CMS/Upload/10/2020/0630/TongKetChongHan_BC.pdf
 * - Fresh river water floats over a wedge of salt water: NOAA, https://oceanservice.noaa.gov/education/tutorial_estuaries/est05_circulation.html ; same for the Mekong delta:
 *   Chau Tran Vinh, Tap chi Khi tuong Thuy van (2021), https://vjol.info.vn/TCKHTV/article/view/60408
 * - Fish sauce: dissolved protein also raises the density, so a Baume hydrometer reads too salty: https://tp-tech.vn/do-man-cua-nuoc-mam-phuong-phap-nao-chinh-xac-nhat/ (a maker of instruments)
 * - Densities of salt water at 20, 25 and 35 degrees C recomputed with the UNESCO 1980 equation (EOS-80): 28 per mille gives 1018 at 25 and 1015 at 35; 4 g/L adds about 3 kg/m3.
 * The tubes, seeds and readings in the questions and games are made up and say so where it matters. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#475569', GREEN = '#15803d', RED = '#b91c1c', BLUE = '#1d4ed8';
  var FRESH = '#dbeafe', SALT = '#93c5fd', SYRUP = '#fde68a', CLAY = '#c2410c';
  /** no-break space inside big numbers and between a number and its unit */
  function tie(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(\d) (?=(?:kg|N|°C|mL|cm|mm|km|g|độ)(?![\wÀ-ỹ]))/g, '$1\u00a0'); }
  function q(vi, en) { return { vi: tie(vi), en: tie(en) }; }
  function lab(x, y, vi, en, fill, anchor, size) { return T(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function rect(x, y, w, h, fill, stroke, cls, r) {
    return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r === undefined ? 6 : r) + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="2"/>';
  }
  function line(d, color, w, fill, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function dash(x1, x2, y, color) { return '<path d="M' + x1 + ',' + y + ' H' + x2 + '" fill="none" stroke="' + (color || BLUE) + '" stroke-width="3" stroke-dasharray="7 6"/>'; }
  function dots(list, r, fill, stroke, cls) { return list.map(function (p) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || MUTED) + '" stroke-width="1.5"/>'; }).join(''); }
  /** glass with liquid from surf down to bottom */
  function glass(x, top, w, bottom, surf, fill) { return rect(x, surf, w, bottom - surf, fill, null, null, 0) + line('M' + x + ',' + top + ' V' + bottom + ' H' + (x + w) + ' V' + top); }
  /** straight tube with clay at the foot, sunk by depth below surf, len long */
  function tube(cx, surf, depth, len) { var foot = surf + depth; return rect(cx - 9, foot - len, 18, len, '#ffffff', INK, 'tube', 4) + rect(cx - 9, foot - 20, 18, 20, CLAY, INK, null, 4); }
  /** hydrometer: foot at y, bulb 74 high, stem w wide and s long above it */
  function hydro(cx, foot, w, s) {
    return rect(cx - w / 2, foot - 70 - s, w, s + 8, '#ffffff', INK, 'stem', 4) + '<ellipse class="bulb" cx="' + cx + '" cy="' + (foot - 37) + '" rx="19" ry="37" fill="#ffffff" stroke="' + INK + '" stroke-width="2"/>' +
      dots([[cx - 7, foot - 14], [cx + 7, foot - 14], [cx, foot - 8], [cx, foot - 20]], 5, MUTED, INK);
  }

  /* ---------- floating ---------- */
  function egg(cx, cy) { return '<ellipse class="egg" cx="' + cx + '" cy="' + cy + '" rx="32" ry="24" fill="#fcd9b6" stroke="#92400e" stroke-width="3"/>'; }
  var hookPic = card(glass(50, 24, 140, 184, 56, FRESH) + egg(120, 156) + arrow(120, 122, 120, 82, GREEN) + lab(120, 212, 'Nước lọc', 'Fresh water') + lab(292, 92, 'Làm sao', 'How can') + lab(292, 146, 'cho nổi?', 'it float?') + same(292, 50, '?', RED, null, 34), 246);
  var evenPic = card(glass(60, 24, 140, 196, 66, FRESH) + tube(130, 66, 100, 140) + '<g>' + line('M262,150 V66 m-9,12 l9,-12 l9,12', BLUE, 6, null, 'up') + line('M334,66 V150 m-9,-12 l9,12 l9,-12', RED, 6, null, 'down') + '</g>' +
    same(298, 118, '=', INK, null, 34) + same(262, 46, 'F_A', BLUE) + same(334, 46, 'P', RED) + lab(298, 190, 'Nổi yên', 'At rest'), 226);
  /** depth: 5 px for 1 cm³ pushed aside */
  var freshPic = card(glass(40, 24, 120, 186, 56, FRESH) + tube(100, 56, 100, 134) + same(290, 58, 'P = F_A', INK) + lab(290, 92, 'd = 10 000 N/m³', 'd = 10,000 N/m³', MUTED) + line('M176,56 V156 M169,56 H183 M169,156 H183', GREEN, 4, null, 'size') + same(290, 156, '20 cm³', GREEN) +
    lab(100, 214, 'Nước ngọt', 'Fresh water'), 248);
  var pairPic = card(glass(38, 24, 100, 186, 56, FRESH) + tube(88, 56, 100, 134) + glass(262, 24, 100, 186, 56, SYRUP) + tube(312, 56, 80, 134) + same(200, 112, '20 → 16', GREEN, null, 21) + same(200, 140, 'cm³', GREEN) +
    lab(88, 214, 'Nước ngọt', 'Fresh water') + lab(312, 214, 'Nước đường', 'Sugar syrup'), 248);

  /* ---------- the instrument ---------- */
  function jar(cx, surf, fill, foot, stem, w) { return glass(cx - 40, 24, 80, 236, surf, fill) + hydro(cx, foot, w || 14, stem); }
  var buildPic = card(jar(100, 76, FRESH, 214, 96) + line('M112,64 H176', MUTED, 3) + lab(186, 71, 'Thân mảnh', 'Thin stem', INK, 'start') + line('M122,176 H176', MUTED, 3) + lab(186, 150, 'Bầu rỗng', 'Hollow bulb', INK, 'start') + line('M110,206 H176', MUTED, 3) + lab(186, 213, 'Vật nặng', 'Weight', INK, 'start'), 254);
  var flipPic = card(jar(88, 76, FRESH, 224, 110) + jar(312, 76, SALT, 184, 110) + arrow(194, 76, 136, 76, GREEN) + arrow(206, 76, 264, 76, GREEN) + lab(200, 122, 'Đọc ở', 'Read') + lab(200, 170, 'mặt nước', 'here') + lab(88, 266, 'Số nhỏ', 'Small number') + lab(312, 266, 'Số lớn', 'Big number'), 300);
  /** the same 1 cm³ of stem comes out: 1 cm² × 1 cm or 0.25 cm² × 4 cm; 24 px = 1 cm */
  function rise(cx, w, h) { return rect(cx - w / 2, 126 - h, w, h, '#86efac', GREEN, 'rise', 0) + rect(cx - w / 2, 126, w, 24, '#ffffff', INK, null, 0) + '<ellipse cx="' + cx + '" cy="180" rx="32" ry="36" fill="#ffffff" stroke="' + INK + '" stroke-width="2"/>'; }
  var thinPic = card(rect(20, 126, 360, 96, SALT, null, null, 0) + rise(100, 40, 24) + rise(290, 20, 96) + same(162, 119, '1 cm', GREEN) + same(336, 86, '4 cm', GREEN) + lab(100, 250, 'Thân dày', 'Thick stem') + lab(290, 250, 'Thân mảnh', 'Thin stem'), 284);
  /** two straight tubes, a and b cm deep, 12 px = 1 cm */
  function depths(a, b, fill, vi, en) {
    function one(cx, cm, f, l) { var y = 50, e = y + cm * 12; return glass(cx - 45, 24, 90, 190, y, f) + tube(cx, y, cm * 12, cm * 12 + 22) + line('M' + (cx + 58) + ',' + y + ' V' + e + ' M' + (cx + 52) + ',' + y + ' h12 M' + (cx + 52) + ',' + e + ' h12', GREEN, 3, null, 'size') + l; }
    function cm(cx, v) { return lab(cx + 72, 100, String(v).replace('.', ','), String(v), GREEN, 'start') + same(cx + 72, 146, 'cm', GREEN, 'start'); }
    return card(one(66, a, FRESH, cm(66, a)) + one(262, b, fill, cm(262, b)) + lab(76, 218, 'Nước ngọt', 'Fresh water') + lab(272, 218, vi, en), 252);
  }
  /** marks on a straight tube lying down: sunk length ∝ 1 : D, 300 px at 1000 */
  function mark(D) { return 360 - 300000 / D; }
  var gapPic = card('<path d="M30,76 H330 V116 H30 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>' + rect(330, 70, 40, 52, CLAY, INK) + [1000, 1500, 2000].map(function (D) { return line('M' + mark(D) + ',78 V114', BLUE, 4, null, 'mark'); }).join('') +
    lab(mark(1000), 32, '1 000', '1,000') + lab(mark(2000), 32, '2 000', '2,000') + lab(mark(1500), 146, '1 500', '1,500') + lab(66, 200, 'đầu trên', 'top end', MUTED) + lab(330, 160, 'phía bầu', 'bulb end', MUTED), 236);

  /* ---------- measuring for real ---------- */
  var eyePic = card(rect(20, 96, 210, 116, FRESH, null, null, 0) + line('M20,96 H88 Q106,95 108,78 M136,78 Q138,95 156,96 H230', BLUE, 4) + rect(108, 20, 28, 176, '#ffffff', INK, 'stem', 0) + [40, 58, 114, 132, 150, 168].map(function (y) { return line('M110,' + y + ' h12', MUTED, 3); }).join('') +
    dash(142, 300, 96, RED) + '<path d="M306,96 q26,-24 52,0 q-26,24 -52,0 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/><circle class="eye" cx="326" cy="96" r="8" fill="' + INK + '"/>' + lab(314, 48, 'Mắt ngang', 'Eye level') + lab(314, 156, 'Mặt nước', 'Flat water'), 226);
  var biasPic = card(jar(90, 90, FRESH, 200, 100) + dots([[66, 172], [70, 150], [114, 166], [111, 144], [72, 188], [108, 187]], 6, '#ffffff', BLUE, 'bubble') + arrow(156, 136, 156, 86, GREEN) + jar(290, 90, FRESH, 226, 100) + arrow(356, 86, 356, 136, RED) +
    lab(90, 266, 'Bọt khí', 'Bubbles') + lab(290, 266, 'Nước nóng', 'Hot water'), 300);
  /** 0..30 degrees Baumé, 11 px = 1 degree */
  function be(v) { return 36 + v * 11; }
  var saltPic = card(rect(be(0), 86, 330, 30, FRESH, BLUE, null, 0) + rect(be(25), 86, 33, 30, '#ffffff', INK, 'crystal', 0) + dots([[be(25) + 9, 107], [be(25) + 17, 95], [be(25) + 25, 107]], 5, '#ffffff', INK) + line('M' + be(2.5) + ',78 V124', RED, 5, null, 'sea') +
    lab(74, 38, 'Biển: 2,5', 'Sea: 2.5', RED) + lab(300, 38, 'Kết tinh: 25', 'Crystals: 25') + lab(200, 156, 'độ Baumé', 'degrees Baume', MUTED), 194);
  /** 0..35 per mille, 9.6 px = 1 */
  function pm(v) { return 32 + v * 9.6; }
  var prawnPic = card(rect(pm(0), 88, 336, 30, FRESH, BLUE, null, 0) + rect(pm(15), 88, 96, 30, '#86efac', GREEN, 'range', 0) + line('M196,62 q24,-30 48,-4 q-2,-16 -22,-20 M200,56 l-20,6 M208,66 l-4,10 M220,66 l0,10 M232,66 l4,10', CLAY, 6) + same(pm(15), 146, '15') + same(pm(25), 146, '25') + same(40, 146, '0') + same(358, 146, '35') +
    lab(200, 184, 'Độ mặn (‰)', 'Salinity (‰)', MUTED), 220);
  function river(body) { return card(rect(12, 56, 376, 128, FRESH, null, null, 0) + body + line('M12,184 H388', '#92400e', 6), 204); }
  var riverPic = river('<path class="wedge" d="M388,82 L120,181 H388 Z" fill="#60a5fa"/>' + arrow(40, 78, 150, 78, BLUE) + arrow(258, 171, 188, 171, RED) + lab(230, 82, 'Nước ngọt', 'Fresh') + lab(318, 152, 'Nước mặn', 'Salty') + lab(50, 27, 'Sông', 'River') + lab(350, 27, 'Biển', 'Sea'));
  var pumpPic = river('<path d="M150,14 h54 l-6,30 h-42 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/><path class="pipe" d="M330,20 V168" fill="none" stroke="' + INK + '" stroke-width="12"/>' + lab(178, 88, 'Múc ở đây', 'Dipped here') + lab(248, 150, 'Hút ở đây', 'Pumped here'));

  /* ---------- questions and summary ---------- */
  /** scale: 1 step of 5 kg/m³ = about 14 px near 1020; y ∝ 1 : D */
  function yOf(D) { return 60 + 2800000 * (1 / 1000 - 1 / D); }
  var MARKS = []; for (var D = 1000; D <= 1040; D += 5) MARKS.push(D);
  var scalePic = card(rect(60, yOf(1025), 192, 214 - yOf(1025), SALT, null, null, 0) + rect(176, 30, 48, 156, '#ffffff', INK, 'stem', 0) + MARKS.map(function (d) { return '<path class="mark" data-d="' + d + '" d="M178,' + yOf(d).toFixed(2) + ' h' + (d % 20 ? 14 : 26) + '" stroke="' + INK + '" stroke-width="3"/>'; }).join('') +
    line('M62,' + yOf(1025).toFixed(2) + ' H172 M228,' + yOf(1025).toFixed(2) + ' H250', BLUE, 4, null, 'surface') + [1000, 1020].map(function (d) { return lab(306, yOf(d) + 4, '1 0' + String(d).slice(2), '1,0' + String(d).slice(2), INK); }).join('') + lab(306, yOf(1040) + 6, '1 040', '1,040'), 226);
  var twinPic = card(jar(100, 78, FRESH, 204, 100) + jar(300, 78, FRESH, 204, 100) + dash(146, 254, 78, GREEN) + lab(200, 44, '1 040', '1,040', GREEN) + lab(100, 266, 'Muối?', 'Salt?') + lab(300, 266, 'Đường?', 'Sugar?'), 300);
  /** 1000..1200 kg/m³, 1.6 px = 1 */
  function gx(v) { return 44 + (v - 1000) * 1.6; }
  function grain(x, fill) { return '<ellipse class="seed" cx="' + x + '" cy="98" rx="10" ry="20" fill="' + fill + '" stroke="#92400e" stroke-width="3"/>'; }
  var seedPic = card(line('M30,130 H376', INK, 4) + line('M' + gx(1000) + ',122 v16 M' + gx(1050) + ',122 v16 M' + gx(1150) + ',122 v16', INK, 3) + dots([[gx(1000), 100]], 10, SALT, BLUE) + grain(gx(1050), '#fef9c3') + grain(gx(1150), '#fbbf24') +
    lab(gx(1000) + 2, 164, '1 000', '1,000') + lab(gx(1050) + 14, 164, '1 050', '1,050') + lab(gx(1150), 164, '1 150', '1,150') + lab(gx(1000) + 6, 40, 'Nước', 'Water') + lab(gx(1050) + 28, 40, 'Hạt lửng', 'Half-empty') + lab(gx(1150) + 8, 40, 'Hạt chắc', 'Full seed'), 200);
  function box(x, y, w, h, fill, stroke, vi, en) { return rect(x, y, w, h, fill, stroke) + lab(x + w / 2, y + 28, vi, en); }
  var summaryPic = card(box(12, 12, 180, 62, FRESH, BLUE, 'Chìm sâu', 'Sinks deep') + box(208, 12, 180, 62, SALT, BLUE, 'Nổi cao', 'Floats high') + arrow(102, 80, 102, 106, MUTED) + arrow(298, 80, 298, 106, MUTED) + box(12, 114, 180, 62, '#ffffff', MUTED, 'Số ở trên', 'Top numbers') + box(208, 114, 180, 62, '#ffffff', MUTED, 'Số ở dưới', 'Low numbers') +
    arrow(102, 182, 102, 208, MUTED) + arrow(298, 182, 298, 208, MUTED) + box(12, 216, 376, 62, '#dcfce7', GREEN, 'Khối lượng riêng', 'Density of the liquid') + box(12, 292, 376, 62, '#fee2e2', RED, 'Chưa biết là chất gì', 'Not which substance'), 368);

  function mc(id, kind, place, prompt, correct, good, distractors, explain, figure) {
    var options = distractors.map(function (o) { return { text: o[0], feedback: o[1] }; });
    options.splice(place, 0, { text: correct, correct: true, feedback: good });
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options };
    if (figure) out.figure = figure;
    return out;
  }
  var evenAlt = q('Ống nổi yên trong cốc nước. Mũi tên F_A hướng lên dài bằng mũi tên P hướng xuống.', 'A tube floats at rest in a glass. The upward arrow F_A is as long as the downward arrow P.');
  var pairAlt = q('Cùng một ống. Trong nước ngọt nó gạt 20 cm³, trong nước đường chỉ gạt 16 cm³ nên chìm ít hơn.', 'The same tube. It pushes aside 20 cm³ of fresh water but only 16 cm³ of syrup, so it sinks less.');
  var flipAlt = q('Trong nước ngọt phù kế chìm sâu, mặt nước ở gần đầu thân. Trong nước muối phù kế nổi cao, mặt nước ở gần bầu.', 'In fresh water the hydrometer sinks deep and the surface is near the top of the stem. In salt water it floats high and the surface is near the bulb.');
  var thinAlt = q('Hai phù kế cùng nhô thêm 1 cm³. Thân dày lên 1 cm, thân mảnh lên 4 cm.', 'Both hydrometers rise by 1 cm³ of stem. The thick stem comes up 1 cm, the thin one 4 cm.');
  var eyeAlt = q('Con mắt đặt ngang mặt nước phẳng. Sát thân phù kế, mép nước hơi cong lên.', 'The eye is level with the flat water surface. Right at the stem the edge of the water curves up a little.');
  var biasAlt = q('Phù kế bám bọt khí bị nâng lên. Phù kế trong nước nóng chìm sâu hơn.', 'Bubbles lift one hydrometer. In hot water the other sinks deeper.');
  var riverAlt = q('Mặt cắt dọc cửa sông. Nước ngọt chảy ra biển ở trên, nước mặn chen vào sát đáy theo hình cái nêm.', 'A river mouth cut lengthways. Fresh water flows out on top; salt water pushes in along the bottom like a wedge.');

  KL.registerLesson({
    id: 'p8-hydrometer', version: 1, minutes: 25,
    summary: q('Một cái ống nổi cho biết nước mặn hay nhạt mà không cần nếm. Con tìm hiểu vì sao nó đo được, đọc nó thế nào, và lúc nào nó đánh lừa mình.',
      'A floating tube can tell how salty water is, with no tasting. Find out why it works, how to read it and when it can fool you.'),
    terms: [q('phù kế (tỉ trọng kế)', 'hydrometer'), q('khối lượng riêng', 'density'), q('trọng lượng riêng', 'specific weight'), q('độ mặn', 'salinity'), q('nêm mặn', 'salt wedge')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thủy Sinh Kiệt Artemia', verified: '2026-12-26', title: q('Dùng tỉ trọng kế đo độ mặn của nước', 'Measuring how salty water is with a hydrometer'), url: 'https://www.youtube.com/watch?v=znqsVMTlsak' },
      { kind: 'video', lang: 'en', source: 'TAMU Physics & Astronomy', verified: '2026-12-26', title: q('Trứng nổi hay chìm trong nước muối?', 'Do eggs sink or float in salt water?'), url: 'https://www.youtube.com/watch?v=eNgVOIy4Eqk' },
      { kind: 'video', lang: 'en', source: 'STEMverse', verified: '2026-12-26', title: q('Đánh vạch cho ống đo độ mặn tự làm', 'Marking a home-made salinity float'), url: 'https://www.youtube.com/watch?v=6VUe5VV4Hj4' }
    ],
    steps: {
      hook: {
        scenario: q('Một quả trứng gà tươi nằm im dưới đáy cốc nước lọc. Lan bảo: “Mình không chạm vào trứng mà vẫn làm nó nổi lên được.” Một lát sau trứng nổi thật.',
          'A fresh egg lies at the bottom of a glass of fresh water. Lan says: “I can make it float without touching it.” A little later the egg really floats.'),
        figure: { svg: hookPic, alt: q('Quả trứng nằm dưới đáy cốc nước lọc, có mũi tên chỉ lên và một dấu hỏi.', 'An egg at the bottom of a glass of fresh water, with an arrow pointing up and a question mark.') },
        prompt: q('Con đoán xem, Lan đã làm gì?', 'What do you think Lan did?'),
        options: [{ text: q('Thả đá để nước lạnh đi', 'Added ice to cool the water') }, { text: q('Khuấy nhiều muối vào nước', 'Stirred a lot of salt into the water') }, { text: q('Bịt kín miệng cốc thật chặt', 'Sealed the top of the glass tightly') }],
        answer: 1,
        reveal: q('Lan khuấy muối vào nước. Quả trứng vẫn thế, chỉ có nước thay đổi: mỗi xăng-ti-mét khối nước giờ nặng hơn. Vậy một vật nổi có thể cho ta biết nước mặn hay nhạt. Người ta dùng ý này để làm dụng cụ đo.',
          'Lan stirred in salt. The egg is the same; only the water changed: each cubic centimetre is now heavier. So a floating object can tell us how salty water is. People turned this idea into an instrument.')
      },
      explore: {
        intro: q('Có hai trò, số đều là giả sử, hình vẽ phóng to chỗ khác nhau. **Đổi cốc nước**: đoán xem cái ống nổi cao hơn, y như cũ hay chìm sâu hơn. **Soi lỗi đo**: đoán xem số đọc cao hơn, đúng hay thấp hơn thật. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'There are two games with made-up numbers and enlarged differences. **Change the water**: guess if the tube floats higher, the same or deeper. **Spot the error**: guess if the reading is too high, right or too low. Pick one, guess, then see the result. Only the first guess of each one counts.'),
        widget: 'p8-hydrometer/float-lab',
        tasks: [
          { id: 'water-four', auto: true, text: q('Đổi cốc nước: đoán đúng ngay lần đầu 4 cốc.', 'Change the water: guess 4 glasses right the first time.') },
          { id: 'water-all', auto: true, text: q('Vẫn trò đó: từ 4 câu đúng trở lên, có đủ cả ba loại kết quả.', 'Same game: 4 or more right, with all three kinds of result among them.') },
          { id: 'error-four', auto: true, text: q('Soi lỗi đo: đoán đúng ngay lần đầu 4 lần đo.', 'Spot the error: guess 4 readings right the first time.') },
          { id: 'error-all', auto: true, text: q('Vẫn trò đó: từ 4 câu đúng trở lên, có đủ cả ba loại kết quả.', 'Same game: 4 or more right, with all three kinds of result among them.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nổi yên thì hai lực bằng nhau', 'At rest, two forces balance'), items: [
            { svg: evenPic, alt: evenAlt, text: q('Vật nổi yên thì F_A = P. Chất lỏng bị gạt ra nặng đúng bằng cả vật, nên V = P : d.', 'When an object floats at rest, F_A = P. The liquid pushed aside weighs as much as the object, so V = P : d.') },
            { svg: freshPic, alt: q('Ống nổi trong nước ngọt, gạt ra 20 cm³ nước.', 'A tube floating in fresh water pushes aside 20 cm³.'), text: q('Ống nặng 0,2 N, nước có d = 10 000 N/m³: V = 0,2 : 10 000 = 0,00002 m³ = 20 cm³.', 'A tube weighs 0.2 N; water has d = 10,000 N/m³: V = 0.2 : 10,000 = 0.00002 m³ = 20 cm³.') },
            { svg: pairPic, alt: pairAlt, text: q('Nước đường đặc d = 12 500 N/m³: V = 0,2 : 12 500 = 0,000016 m³ = 16 cm³. Ống chìm nông hơn.', 'Thick syrup has d = 12,500 N/m³: V = 0.2 : 12,500 = 0.000016 m³ = 16 cm³. The tube sinks less.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Nhiều nước thì nâng khoẻ hơn? Không. Cốc to hay chậu to, ống nổi tự do vẫn chìm tới đúng vạch ấy, nếu vẫn là thứ nước đó.', 'Does more water lift better? No. In a glass or a big tub, a freely floating tube sinks to the same mark, if the water is the same.') },
          { type: 'check', question: mc('p8hy-c1', 'explain', 1, q('Một cái ống nổi yên trong nước ngọt. Vớt ra, thả sang nước muối thì ống nổi cao hơn. So với lúc ở nước ngọt, lực đẩy lên ống lúc này thế nào?', 'A tube floats at rest in fresh water. Moved to salt water, it floats higher. Compared with fresh water, how big is the upward push on it now?'),
            q('Vẫn bằng lúc ở nước ngọt', 'The same as in fresh water'), q('Ống vẫn nặng như thế và vẫn nổi yên.', 'The tube weighs the same and is still at rest.'), [
              [q('Lớn hơn, vì ống nổi cao hơn', 'Bigger, as the tube floats higher'), q('Nếu lực đẩy lớn hơn trọng lượng thì ống có đứng yên được không?', 'If the push were bigger than the weight, could the tube stay at rest?')],
              [q('Nhỏ hơn, vì ống chìm ít hơn', 'Smaller, as less of it is sunk'), q('Con mới nhìn V giảm. Trong F_A = d · V, còn d của nước muối thì sao?', 'You only looked at the smaller V. In F_A = d · V, what about the d of salt water?')]
            ], q('Cả hai lần ống đều nổi yên nên F_A = P. Nước muối có d lớn hơn, bù cho V nhỏ hơn. Lực giữ nguyên, chỉ độ chìm thay đổi.', 'Both times the tube is at rest, so F_A = P. Salt water has a bigger d, which makes up for the smaller V. The force stays; only the depth changes.')) },
          { type: 'chain', title: q('Từ cái ống thành phù kế', 'From a tube to a hydrometer'), items: [
            { svg: depths(10, 8, SYRUP, 'Nước đường', 'Sugar syrup'), alt: q('Cùng một ống thẳng chìm 10 cm trong nước ngọt và 8 cm trong nước đường.', 'The same straight tube is 10 cm deep in fresh water and 8 cm deep in syrup.'), text: q('Ống thẳng chìm 10 cm trong nước, 8 cm trong nước đường: D = 1 000 · 10 : 8 = 1 250 kg/m³.', 'A straight tube is 10 cm deep in water and 8 cm deep in syrup: D = 1,000 · 10 : 8 = 1,250 kg/m³.') },
            { svg: buildPic, alt: q('Phù kế trong ống đong: thân mảnh ở trên, bầu rỗng ở dưới, đáy bầu có vật nặng.', 'A hydrometer in a jar: thin stem on top, hollow bulb below, a weight at the bottom of the bulb.'), text: q('Phù kế có vật nặng ở đáy để luôn đứng thẳng. Bầu rỗng giúp nó nổi, thân mảnh mang các vạch số.', 'A hydrometer has a weight at the bottom to keep it upright. The hollow bulb makes it float; the thin stem carries the scale.') },
            { svg: flipPic, alt: flipAlt, text: q('Khối lượng riêng càng lớn, phù kế càng nổi cao. Vì thế số nhỏ ghi ở trên, số lớn ghi gần bầu.', 'The greater the density, the higher it floats. So small numbers are at the top and big ones near the bulb.') },
            { svg: thinPic, alt: thinAlt, text: q('Cùng nhô lên 1 cm³: thân 1 cm² lên 1 cm, thân 0,25 cm² lên tới 4 cm. Thân mảnh nhạy hơn.', 'For the same 1 cm³ coming out, a 1 cm² stem rises 1 cm, a 0.25 cm² stem 4 cm. A thin stem is more sensitive.') },
            { svg: gapPic, alt: q('Ống có vạch 1 000, 1 500, 2 000. Khoảng đầu rộng gấp đôi khoảng sau, vạch sít dần về phía bầu.', 'A tube marked 1,000, 1,500, 2,000. The first gap is twice the second; marks crowd towards the bulb.'), text: q('Các vạch không cách đều. Độ chìm tỉ lệ nghịch với khối lượng riêng, nên càng gần bầu vạch càng sít.', 'The marks are not evenly spaced. Depth is inversely proportional to density, so they crowd together near the bulb.') }
          ] },
          { type: 'check', question: mc('p8hy-c2', 'explain', 2, q('Hình phóng to thân phù kế đang nổi, số tính bằng kg/m³. Mặt nước nằm ở vạch nào?', 'The picture enlarges the stem of a floating hydrometer, in kg/m³. Which mark is the water surface at?'),
            q('1 025', '1,025'), q('Đi xuống một vạch là thêm 5.', 'One mark down adds 5.'), [
              [q('1 015', '1,015'), q('Con đang coi số tăng dần lên trên. Tìm số 1 000 và số 1 040 xem số nào nằm dưới.', 'You took the numbers to grow upwards. Find 1,000 and 1,040: which one is lower?')],
              [q('1 021', '1,021'), q('Con đếm mỗi vạch là 1. Từ 1 000 tới 1 020 có mấy khoảng nhỏ?', 'You counted each mark as 1. How many small gaps are there from 1,000 to 1,020?')]
            ], q('Từ 1 000 xuống 1 020 có 4 khoảng, mỗi khoảng 5. Mặt nước thấp hơn vạch 1 020 một khoảng: 1 020 + 5 = 1 025, cỡ nước biển.', 'There are 4 gaps from 1,000 down to 1,020, so each is 5. The surface is one gap below 1,020: 1,020 + 5 = 1,025, about that of sea water.'),
            { svg: scalePic, alt: q('Thân phù kế: số 1 000 ở trên, 1 020 ở giữa, 1 040 ở dưới, xen giữa có các vạch nhỏ. Mặt nước ở vạch nhỏ ngay dưới số 1 020.', 'Hydrometer stem: 1,000 at the top, 1,020 in the middle, 1,040 at the bottom, with small marks between. The water surface is at the small mark just below 1,020.') }) },
          { type: 'chain', title: q('Mang ra ruộng, ra đầm', 'Out to the fields and ponds'), items: [
            { svg: eyePic, alt: eyeAlt, text: q('Phù kế phải nổi tự do, không chạm thành ống. Mắt đặt ngang mặt nước phẳng, đừng đọc ở mép nước cong lên.', 'It must float freely, not touching the jar. Keep your eye level with the flat surface; do not read the raised edge.') },
            { svg: biasPic, alt: biasAlt, text: q('Bọt khí nâng phù kế lên, số đọc cao hơn thật. Nước nóng nở ra, phù kế chìm sâu, số đọc thấp hơn.', 'Bubbles lift it, so it reads too high. Hot water has expanded, so it sinks deeper and reads lower.') },
            { svg: saltPic, alt: q('Thước độ Baumé từ 0 đến 30. Nước biển ở 2,5 độ, muối kết tinh từ khoảng 25 độ.', 'A Baume scale from 0 to 30. Sea water is at 2.5 degrees; salt crystallises from about 25.'), text: q('Diêm dân Bạc Liêu phơi nước biển từ khoảng 2,5 độ Baumé tới khoảng 25 độ thì muối kết tinh.', 'In Bac Lieu, salt makers dry sea water from about 2.5 degrees Baume to about 25, when salt crystallises.') },
            { svg: prawnPic, alt: q('Thước độ mặn từ 0 đến 35 phần nghìn. Khoảng của tôm sú từ 15 đến 25.', 'A salinity scale from 0 to 35 per mille. The tiger prawn range is 15 to 25.'), text: q('Đầm tôm phải đo độ mặn đều đặn. Hướng dẫn năm 2013 khuyên giữ 15–25‰ cho tôm sú.', 'Prawn ponds need regular salinity checks. A 2013 guide advises 15–25‰ for tiger prawns.') },
            { svg: riverPic, alt: riverAlt, text: q('Ở cửa sông, nước ngọt nhẹ hơn nên hay chảy phía trên, nước mặn len vào sát đáy.', 'At a river mouth, lighter fresh water often flows on top while salt water creeps in along the bottom.') }
          ] },
          { type: 'callout', kind: 'real', text: q('Mùa khô 2019–2020, nước mặn 4 g/L vào sâu 78 km trên sông Hàm Luông. Nó chỉ hơn nước ngọt khoảng 3 kg/m³, phù kế thô khó nhận ra.', 'In the 2019–2020 dry season, water with 4 g/L of salt went 78 km up the Ham Luong river. It is only about 3 kg/m³ denser than fresh water, hard to see on a rough hydrometer.') },
          { type: 'callout', kind: 'myth', text: q('Phù kế chỉ đo muối? Không. Trong nước mắm, đạm tan cũng làm tăng khối lượng riêng, nên phù kế báo mặn hơn thật.', 'Does a hydrometer measure only salt? No. In fish sauce, dissolved protein raises the density too, so it reads saltier than it is.') },
          { type: 'callout', kind: 'warning', text: q('Phù kế không thấy vi khuẩn hay chất độc. Con đừng nếm nước lạ hay nước thí nghiệm. Chạm vào trứng sống thì rửa tay bằng xà phòng.', 'A hydrometer cannot see germs or poisons. Never taste unknown or experiment water. Wash your hands with soap after touching a raw egg.') }
        ]
      },
      summary: {
        figure: { svg: summaryPic, alt: q('Phù kế chìm sâu thì đọc số ở trên, nổi cao thì đọc số ở dưới. Số ấy là khối lượng riêng, chưa cho biết là chất gì.', 'A hydrometer that sinks deep is read at the top numbers, one that floats high at the low numbers. The number is the density; it does not name the substance.') },
        keyPoints: [
          { svg: evenPic, alt: evenAlt, text: q('Vật nổi yên gạt ra lượng chất lỏng nặng bằng nó.', 'A floating object pushes aside its own weight of liquid.') },
          { svg: pairPic, alt: pairAlt, text: q('Chất lỏng có khối lượng riêng lớn hơn thì vật chìm ít hơn.', 'In a denser liquid, the object sinks less.') },
          { svg: flipPic, alt: flipAlt, text: q('Thang phù kế: số nhỏ ở trên, số lớn ở dưới.', 'On the scale, small numbers are on top, big ones below.') },
          { svg: thinPic, alt: thinAlt, text: q('Thân càng mảnh thì phù kế càng nhạy.', 'The thinner the stem, the more sensitive the hydrometer.') },
          { svg: biasPic, alt: biasAlt, text: q('Bọt khí, nhiệt độ và thành ống làm số đọc sai.', 'Bubbles, temperature and the jar wall spoil the reading.') },
          { svg: riverPic, alt: riverAlt, text: q('Ở cửa sông, nước mặn thường nằm dưới nước ngọt.', 'At a river mouth, salt water often lies under fresh water.') }
        ],
        links: [
          { lesson: 'p8-buoyancy', note: q('Ở đó con học F_A = d · V. Ở đây con dùng công thức ấy theo chiều ngược: biết lực, tìm ra d.', 'There you learned F_A = d · V. Here you use it backwards: you know the force and find d.') },
          { lesson: 'p8-density', note: q('Cân và bình chia độ cũng cho ra khối lượng riêng. Phù kế thì chỉ cần thả nổi rồi đọc.', 'A balance and a measuring cylinder also give density. With a hydrometer you just float it and read.') },
          { lesson: 'p8-thermal-expansion', note: q('Nước nóng nở ra nên khối lượng riêng giảm. Vì thế đo xong phải ghi cả nhiệt độ.', 'Hot water expands, so its density drops. That is why you write down the temperature too.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p8hy-p1', type: 'numeric', kind: 'compute',
            prompt: q('Một ống thẳng gắn đất nặn chìm 9 cm trong nước ngọt (1 000 kg/m³). Thả sang nước muối đậm đặc, ống chỉ chìm 7,5 cm. Khối lượng riêng của nước muối là bao nhiêu?', 'A straight tube with clay at its foot sinks 9 cm in fresh water (1,000 kg/m³). In strong brine it sinks only 7.5 cm. What is the density of the brine?'),
            figure: { svg: depths(9, 7.5, SALT, 'Nước muối', 'Brine'), alt: q('Cùng một ống thẳng chìm 9 cm trong nước ngọt và 7,5 cm trong nước muối.', 'The same straight tube is 9 cm deep in fresh water and 7.5 cm deep in brine.') },
            answer: 1200, tolerance: 0, unit: q('kg/m³', 'kg/m³'),
            commonErrors: [
              { value: 833, feedback: q('Con chia ngược rồi. Ống nổi cao hơn thì nước muối phải có khối lượng riêng lớn hơn hay nhỏ hơn nước ngọt?', 'You divided the wrong way round. If the tube floats higher, is the brine denser or less dense than fresh water?') },
              { value: 1150, feedback: q('Con coi mỗi xăng-ti-mét bớt chìm là thêm 100 kg/m³. Ở đây hai đại lượng tỉ lệ nghịch, không cộng thêm đều đều như thế.', 'You added 100 kg/m³ for each centimetre less. The two quantities are inversely proportional; they do not change by equal steps.') }
            ],
            wrongFeedback: q('Lực đẩy hai lần như nhau, tiết diện ống cũng như nhau. Vậy tích của khối lượng riêng và độ chìm không đổi.', 'The push is the same both times and so is the width of the tube. So density times depth stays the same.'),
            explain: q('1 000 · 9 = D · 7,5, nên D = 9 000 : 7,5 = 1 200 kg/m³. Đây là cỡ nước muối gần bão hoà.', '1,000 · 9 = D · 7.5, so D = 9,000 : 7.5 = 1,200 kg/m³. That is about the density of nearly saturated salt water.') },
          mc('p8hy-p2', 'find-error', 0, q('Nam làm phù kế từ ống hút thẳng. Bạn đánh vạch 1 000 trong nước ngọt, vạch 1 160 trong nước muối. Rồi bạn đo đúng điểm chính giữa hai vạch và ghi 1 080. Nam sai ở đâu?', 'Nam makes a hydrometer from a straight straw. He marks 1,000 in fresh water and 1,160 in salt water. Then he measures the exact middle and writes 1,080 there. What is wrong?'),
            q('Vạch 1 080 phải thấp hơn điểm giữa', 'The 1,080 mark belongs below the middle'), q('Vạch sít dần về phía đất nặn.', 'The marks crowd towards the clay.'), [
              [q('Vạch 1 080 phải cao hơn điểm giữa', 'The 1,080 mark belongs above the middle'), q('Khoảng 1 000 đến 1 080 hay khoảng 1 080 đến 1 160 rộng hơn? Nhớ xem vạch sít lại ở đầu nào.', 'Which gap is wider, 1,000 to 1,080 or 1,080 to 1,160? Think which end the marks crowd towards.')],
              [q('Vạch 1 160 phải nằm trên vạch 1 000', 'The 1,160 mark belongs above the 1,000 one'), q('Trong nước muối ống nổi cao hơn, vậy mặt nước cắt ống ở chỗ cao hơn hay thấp hơn?', 'In salt water the straw floats higher. Does the surface then cut it higher up or lower down?')]
            ], q('Độ chìm tỉ lệ nghịch với khối lượng riêng, nên khoảng 1 000–1 080 rộng hơn khoảng 1 080–1 160. Điểm giữa thật ra ứng với khoảng 1 074. Muốn chắc, Nam pha nước muối 1 080 rồi thả ống vào đánh vạch.', 'Depth is inversely proportional to density, so the gap 1,000–1,080 is wider than 1,080–1,160. The middle really stands for about 1,074. To be sure, Nam can mix 1,080 salt water and mark the straw in it.')),
          mc('p8hy-p3', 'what-if', 2, q('Con rót nước muối đậm vào nửa dưới của cốc, rồi thật nhẹ tay rót nước ngọt lên trên cho hai lớp chưa lẫn vào nhau. Thả một quả trứng tươi vào thì nó dừng ở đâu?', 'You fill the lower half of a glass with strong salt water, then very gently pour fresh water on top so the two layers do not mix. Where does a fresh egg stop?'),
            q('Lơ lửng quanh chỗ hai lớp gặp nhau', 'It hovers around where the two layers meet'), q('Lớp trên không đỡ nổi trứng, lớp dưới thì đỡ được.', 'The top layer cannot hold it up; the lower one can.'), [
              [q('Nổi lên tận mặt nước ở trên cùng', 'It floats right at the very top surface'), q('Ở sát mặt cốc, quanh quả trứng là nước gì? Nước ấy có đỡ được trứng không?', 'What water surrounds the egg near the top? Can that water hold it up?')],
              [q('Chìm thẳng xuống nằm ở đáy cốc', 'It sinks straight to the bottom of the glass'), q('Trên đường xuống, trứng gặp lớp nước nào? Ở mở bài, trứng trong nước ấy ra sao?', 'Which layer does the egg meet on its way down? What did the egg do in that water at the start?')]
            ], q('Trứng có khối lượng riêng lớn hơn nước ngọt, nhỏ hơn nước muối đậm. Nó chìm qua lớp trên rồi bị lớp dưới giữ lại. Khuấy lên cho hai lớp trộn đều thì kết quả có thể khác.', 'The egg is denser than fresh water but less dense than strong salt water. It sinks through the top layer and the lower one stops it. Stir the layers together and the result may change.')),
          { id: 'p8hy-p4', type: 'order', kind: 'explain',
            prompt: q('Bố múc một xô nước đầm tôm để con đo bằng phù kế. Con xếp các việc theo thứ tự.', 'Dad scoops a bucket of water from the prawn pond for you to test with a hydrometer. Put the jobs in order.'),
            items: [{ text: q('Khuấy đều nước trong xô cho chỗ nào cũng mặn như nhau', 'Stir the bucket so it is equally salty everywhere') }, { text: q('Rót nước vào ống đong cao, gần đầy', 'Pour water into a tall jar until nearly full') }, { text: q('Thả nhẹ phù kế, xoay một cái cho bọt khí bong ra', 'Lower the hydrometer gently and twirl it to shake off bubbles') }, { text: q('Chờ phù kế đứng yên, không tựa vào thành ống', 'Wait until it is still and not leaning on the wall') }, { text: q('Đặt mắt ngang mặt nước, đọc và ghi số', 'Bring your eye level with the surface, read and write') }],
            wrongFeedback: q('Mẫu nước phải đều trước khi rót. Phù kế phải sạch bọt và đứng yên thì mới đọc.', 'The sample must be even before you pour. The hydrometer must be free of bubbles and still before you read.'),
            explain: q('Khuấy sau khi rót thì muộn, vì phần nước lấy ra có thể chỉ là lớp trên. Ghi thêm nhiệt độ của nước để lần sau so cho đúng.', 'Stirring after pouring is too late: you may have taken only the top layer. Write down the temperature too, so you can compare fairly next time.') },
          mc('p8hy-p5', 'connect', 0, q('Nối với bài Phân tử: nước muối dẫn điện, nước đường thì không. Hai cốc nước trong mất nhãn, phù kế chỉ số như hình. Không nếm, làm sao biết cốc nào là nước muối?', 'Linked to Molecules: salt water conducts electricity, sugar water does not. Two clear liquids lost their labels; the hydrometer reads as shown. With no tasting, how do you find the salt water?'),
            q('Nhờ cô thử xem cốc nào dẫn được điện', 'Ask the teacher to test which conducts'), q('Khối lượng riêng giống nhau thì phải so tính chất khác.', 'When the density is the same, compare another property.'), [
              [q('Đo lại bằng phù kế thân mảnh hơn', 'Measure with a thinner-stemmed hydrometer'), q('Thân mảnh cho số tỉ mỉ hơn, nhưng vẫn chỉ là số của đại lượng nào?', 'A thin stem gives a finer number, but a number of which quantity?')],
              [q('Pha loãng hai cốc như nhau rồi đo lại', 'Dilute both equally, then measure again'), q('Nếu hai số lại xấp xỉ nhau thì con kết luận được gì? Phù kế có nhận ra chất tan không?', 'If the two numbers are again about equal, what can you conclude? Can a hydrometer name what is dissolved?')]
            ], q('Phù kế chỉ cho biết khối lượng riêng. Muối hay đường, pha đủ lượng đều ra 1 040. Muốn biết chất gì, phải thử một tính chất mà hai chất khác nhau.', 'A hydrometer gives only the density. Enough salt or enough sugar can both reach 1,040. To know which substance it is, test a property in which the two differ.'),
            { svg: twinPic, alt: q('Hai ống đong đựng chất lỏng trong suốt. Hai phù kế nổi cao bằng nhau, cùng chỉ 1 040.', 'Two jars of clear liquid. The two hydrometers float equally high and both read 1,040.') }),
          mc('p8hy-p6', 'real-world', 1, q('Sáng, nước đầm 25 °C, phù kế chỉ 1 018. Trưa, nước 35 °C, phù kế chỉ 1 015 (giả sử). Trời không mưa, không ai bơm nước. Chú Ba nên làm gì trước?', 'In the morning the pond is at 25 °C and the hydrometer reads 1,018. At noon the water is at 35 °C and it reads 1,015 (made-up data). No rain, no pumping. What should Uncle Ba do first?'),
            q('Để mẫu nước nguội về 25 °C rồi đo lại', 'Let the sample cool to 25 °C and read again'), q('Hai lần đo cùng nhiệt độ mới so được.', 'Only readings at the same temperature can be compared.'), [
              [q('Bơm ngay nước mặn vào vì đầm đã nhạt đi', 'Pump in salty water, as the pond is less salty'), q('Muối có đi đâu mất không? Ngoài độ mặn, còn thứ gì đã đổi từ sáng tới trưa?', 'Has any salt left the pond? Besides saltiness, what else changed from morning to noon?')],
              [q('Bơm ngay nước ngọt vào vì đầm đã mặn lên', 'Pump in fresh water, as the pond is saltier'), q('Số trên phù kế tăng hay giảm? Nước mặn lên thì số ấy phải đi hướng nào?', 'Did the reading go up or down? Which way should it go if the water got saltier?')]
            ], q('Nước nóng nở ra nên khối lượng riêng giảm, dù lượng muối vẫn thế. Từ 25 °C lên 35 °C, nước đầm loại này giảm chừng 3 kg/m³, vừa đúng phần bị hụt.', 'Warm water expands, so its density drops although the salt is still there. From 25 °C to 35 °C such pond water loses about 3 kg/m³, just the missing part.'))
        ]
      },
      apply: {
        intro: q('Giờ con dùng phù kế để giúp nhà nông và người dân vùng cửa sông.', 'Now use the hydrometer to help farmers and people living near a river mouth.'),
        questions: [
          mc('p8hy-a1', 'real-world', 1, q('Nhà nông ngâm thóc giống vào nước muối, vớt bỏ hạt nổi, giữ hạt chìm. Hình cho khối lượng riêng của hai loại hạt (giả sử). Nên pha nước muối tới bao nhiêu kg/m³?', 'Farmers put rice seed in salt water, throw away what floats and keep what sinks. The picture gives the density of two kinds of seed (made-up data). How dense should the salt water be, in kg/m³?'),
            q('1 100', '1,100'), q('Số này nằm giữa hai loại hạt.', 'It lies between the two kinds of seed.'), [
              [q('1 020', '1,020'), q('Trong nước này hạt lửng nổi hay chìm? So 1 050 với 1 020.', 'Does a half-empty seed float or sink in this? Compare 1,050 with 1,020.')],
              [q('1 180', '1,180'), q('Trong nước này hạt chắc nổi hay chìm? So 1 150 với 1 180.', 'Does a full seed float or sink in this? Compare 1,150 with 1,180.')]
            ], q('Nước muối phải nặng hơn hạt lửng để nó nổi, và nhẹ hơn hạt chắc để hạt chắc chìm. Nước muối 15% mà khuyến nông hướng dẫn có khối lượng riêng gần 1 100. Chọn xong phải đãi sạch muối.', 'The salt water must be denser than half-empty seed, so that it floats, and less dense than full seed, so that it sinks. The 15% salt water farm advisers recommend is close to 1,100. Rinse the seed afterwards.'),
            { svg: seedPic, alt: q('Trục khối lượng riêng: nước 1 000, hạt lửng 1 050, hạt chắc 1 150.', 'A density line: water 1,000, half-empty seed 1,050, full seed 1,150.') }),
          mc('p8hy-a2', 'real-world', 0, q('Nhà cô Út gần cửa sông. Cô múc nước trên mặt, đo thấy ngọt, nên định bơm vào ruộng rau. Nhìn hình, con khuyên cô làm gì trước khi bơm?', 'Aunt Ut lives near a river mouth. She scoops surface water, finds it fresh and wants to pump it onto her vegetables. Look at the picture: what should she do before pumping?'),
            q('Lấy mẫu ngang đầu ống hút rồi đo', 'Take a sample level with the pipe’s end'), q('Phải đo đúng chỗ nước sẽ bị hút.', 'Test the water that will really be pumped.'), [
              [q('Đo nước mặt thêm ba lần cho chắc', 'Test the surface three more times'), q('Đo nhiều lần cùng một chỗ có cho biết nước ở chỗ khác không?', 'Do more tests at one spot tell you about another spot?')],
              [q('Đợi trưa nắng đo lại nước mặt', 'Test the surface again at noon'), q('Đổi giờ thì mẫu vẫn lấy ở đâu? Máy bơm hút nước ở đâu?', 'At another time, where does the sample still come from? And where does the pump draw?')]
            ], q('Nước ngọt có thể nằm trên, nước mặn nằm dưới. Mẫu trên mặt không nói thay cho nước sát đáy. Nếu dưới đó mặn, cô nâng đầu ống lên hoặc chờ lúc khác, và nhờ máy đo mặn kiểm tra.', 'Fresh water can lie on top of salt water. A surface sample does not speak for water near the bottom. If it is salty there, she can raise the pipe or wait, and check with a salinity meter.'),
            { svg: pumpPic, alt: q('Dòng sông nhìn cắt dọc. Cái xô múc nước ở trên mặt, còn đầu ống hút của máy bơm nằm gần đáy.', 'A river cut lengthways. The bucket takes water at the surface, but the end of the pump’s pipe is near the bottom.') }),
          { id: 'p8hy-a3', type: 'open', kind: 'real-world',
            prompt: q('Bác Hai thả phù kế vào chai nước giếng. Phù kế tựa vào thành chai, quanh bầu còn đầy bọt. Bác nhìn từ trên xuống rồi nói: “Đúng số của nước ngọt, vậy uống được.” Con chỉ ra những chỗ chưa ổn.', 'Uncle Hai puts a hydrometer in a bottle of well water. It leans on the wall and bubbles cover the bulb. He looks from above and says: “The number for fresh water, so it is safe to drink.” What is wrong here?'),
            points: [
              q('Phù kế chưa nổi tự do: tựa vào thành chai và còn bám bọt, nên số đọc chưa tin được.', 'It is not floating freely: it leans on the wall and has bubbles on it, so the reading cannot be trusted.'),
              q('Nhìn từ trên xuống là sai, phải để mắt ngang mặt nước.', 'Looking from above is wrong; the eye must be level with the surface.'),
              q('Khối lượng riêng không cho biết có vi khuẩn hay chất độc. Phải đem nước đi xét nghiệm.', 'Density does not show germs or poisons. The water has to be tested by a laboratory.')
            ],
            model: q('Bác nên rót nước vào ống rộng hơn, xoay phù kế cho bong bọt, chờ nó đứng yên giữa ống rồi đọc ngang mặt nước. Dù số đúng, nó chỉ cho biết khối lượng riêng gần bằng nước ngọt. Vi khuẩn hay chất độc rất ít cũng gây hại mà phù kế không thấy. Bác nhờ xét nghiệm nước rồi hãy uống.',
              'Pour the water into a wider jar, twirl the hydrometer to shake off the bubbles, wait until it is still in the middle and read level with the surface. Even a correct number only says the density is close to that of fresh water. Germs or a tiny amount of poison can do harm, and a hydrometer does not see them. Have the water tested before drinking.'),
            explain: q('Bài làm tốt nói được hai việc: đo cho đúng cách, và đo đúng rồi vẫn chưa biết nước có an toàn không.', 'A good answer says two things: how to measure properly, and that even a proper reading does not tell whether the water is safe.') }
        ],
        mission: q('Con gắn một viên đất nặn vào đầu ống hút, bịt kín cho nước không vào, chỉnh tới khi ống nổi đứng trong cốc nước. Đánh vạch chỗ mặt nước. Khuấy thêm từng thìa muối, đoán trước vạch mới rồi mới thả ống. Vẽ lại các vạch vào vở. Không ai uống nước này. Nếu thử thêm với trứng sống thì xong phải rửa tay bằng xà phòng. Xong đổ nước muối vào bồn rửa, đừng tưới cây.',
          'Stick a ball of modelling clay on the end of a straw, seal it so no water gets in, and adjust it until the straw floats upright in a glass of water. Mark the water level. Stir in salt one spoon at a time; guess the new mark before you float the straw. Draw the marks in your notebook. Nobody drinks this water. If you also try a raw egg, wash your hands with soap afterwards. Pour the salt water down the sink, not on plants.')
      },
      review: {
        cards: [
          { id: 'p8hy-r1', front: q('Vì sao cùng một vật nổi lại chìm ít hơn trong nước muối?', 'Why does the same floating object sink less in salt water?'), back: q('Lực đẩy vẫn bằng trọng lượng của vật. Nước muối có d lớn hơn nên chỉ cần gạt ra V nhỏ hơn.', 'The push still equals its weight. Salt water has a bigger d, so a smaller V is enough.') },
          { id: 'p8hy-r2', front: q('Trên phù kế, số lớn nằm ở đâu? Vì sao?', 'Where are the big numbers on a hydrometer, and why?'), back: q('Ở dưới, gần bầu. Khối lượng riêng lớn thì phù kế nổi cao, mặt nước cắt thân ở chỗ thấp.', 'Low down, near the bulb. In a dense liquid it floats high, so the surface cuts the stem low.') },
          { id: 'p8hy-r3', front: q('Vì sao thân phù kế phải mảnh?', 'Why is the stem of a hydrometer thin?'), back: q('Cùng một phần thể tích nhô lên, thân mảnh lên cao hơn nên dễ thấy khác biệt nhỏ.', 'For the same volume coming out, a thin stem rises more, so small differences show.') },
          { id: 'p8hy-r4', front: q('Bọt khí và nước nóng làm số đọc lệch thế nào?', 'How do bubbles and hot water shift the reading?'), back: q('Bọt khí nâng phù kế nên số cao hơn thật. Nước nóng nở ra nên số thấp hơn.', 'Bubbles lift it, so it reads too high. Hot water has expanded, so it reads lower.') },
          { id: 'p8hy-r5', front: q('Phù kế không cho biết điều gì?', 'What can a hydrometer not tell you?'), back: q('Trong nước tan chất gì, và nước có uống được không.', 'Which substance is dissolved, and whether the water is safe to drink.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
