/* Lesson: p9-lab-focal-length — Thực hành đo tiêu cự của thấu kính hội tụ (KHTN 9, Chương II Ánh sáng). */
/* v2: every ray, image place and image size in the pictures is worked out here from the thin lens equation 1/f = 1/d + 1/d'.
 * All measured numbers are made up for practice (giả sử); each trial fits the lens equation within reading errors.
 * Source for the window-sill question (a2): Essex County Fire and Rescue Service, "Sunlight reflecting off magnifying glass causes fire",
 * https://www.essex-fire.gov.uk/incidents/sunlight-reflecting-magnifying-glass-causes-fire-2025-01-07-15-57 (read 2026-12-25). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', AMBER = '#b45309', GREEN = '#15803d', RED = '#b91c1c', BLUE = '#0369a1', GREY = '#64748b';
  function lab(x, y, vi, en, fill, anchor, size) { return S.t(x, y, vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function n2(v) { return Math.round(v * 100) / 100; }
  function line(x1, y1, x2, y2, color, w, cls, dash) {
    return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + n2(x1) + '" y1="' + n2(y1) + '" x2="' + n2(x2) + '" y2="' + n2(y2) + '" stroke="' + color + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="6 5"' : '') + '/>';
  }
  function dot(x, y, color, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + n2(x) + '" cy="' + n2(y) + '" r="4.5" fill="' + (color || INK) + '"/>'; }
  function poly(p, fill, cls, extra) { return '<polygon' + (cls ? ' class="' + cls + '"' : '') + ' points="' + p.map(function (q) { return n2(q[0]) + ',' + n2(q[1]); }).join(' ') + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function box(x, y, w, h, fill, stroke, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + n2(x) + '" y="' + n2(y) + '" width="' + w + '" height="' + h + '" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  /** Distance from the lens to the image: 1/f = 1/d + 1/d'. */
  function imageAt(d, f) { return d * f / (d - f); }
  /** An arrow standing on the axis; h < 0 hangs down. */
  function upright(x, y, h, color, cls) {
    var s = h > 0 ? 1 : -1;
    return line(x, y, x, y - h + s * 7, color, 4) + poly([[x, y - h], [x - 6, y - h + s * 11], [x + 6, y - h + s * 11]], color, cls);
  }
  function lens(x, y, half, sag) {
    var r = n2((half * half + sag * sag) / (2 * sag));
    return '<path class="lens" d="M' + x + ',' + (y - half) + ' A' + r + ',' + r + ' 0 0 1 ' + x + ',' + (y + half) + ' A' + r + ',' + r + ' 0 0 1 ' + x + ',' + (y - half) + '" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>';
  }
  /** Letter F with its foot at (x, y), H high; s = 1 upright, s = -1 turned by 180 degrees. */
  function letter(x, y, H, s, color, cls) {
    return poly([[0, 0], [0.2, 0], [0.2, 0.42], [0.5, 0.42], [0.5, 0.6], [0.2, 0.6], [0.2, 0.82], [0.6, 0.82], [0.6, 1], [0, 1]].map(function (p) { return [x + s * (p[0] - 0.3) * H, y - s * p[1] * H]; }), color, cls);
  }
  function lamp(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="13" fill="#fde047" stroke="#a16207" stroke-width="2.5"/><rect x="' + (x - 7) + '" y="' + (y + 14) + '" width="14" height="10" fill="#64748b"/>'; }
  function axis(x1, x2, y) { return line(x1, y, x2, y, '#94a3b8', 1.5, 'axis'); }
  function screen(x, y1, y2) { return line(x, y1, x, y2, INK, 5, 'screen'); }
  /** A measured length: a bar with a tick at each end. */
  function dim(x1, x2, y, color, cls) { return line(x1, y, x2, y, color, 2.5, cls || 'dim') + line(x1, y - 7, x1, y + 7, color, 2.5) + line(x2, y - 7, x2, y + 7, color, 2.5); }
  /** Lamp, card with a bright F, lens and white screen on a bench; the picture of the F hangs under the axis. u = units along the axis. */
  function bench(x0, d, f, H, y) {
    var xl = x0 + d, xs = xl + imageAt(d, f), hi = H * imageAt(d, f) / d;
    return axis(x0 - 40, xs + 16, y) + lamp(x0 - 46, y - 12) + box(x0 - 21, y - H - 8, 42, H + 24, '#334155', INK) + letter(x0, y, H, 1, '#fde047', 'object') +
      lens(xl, y, 54, 9) + box(xs - 20, y - 50, 40, 100, '#ffffff', INK) + letter(xs, y, hi, -1, GREEN, 'image');
  }

  /* Hook: 4 units for 1 cm. The F is 45 cm from a lens with f = 18 cm, so the sharp image is at 30 cm, two thirds as high. */
  var picHook = card(bench(66, 45 * 4, 18 * 4, 48, 92) + same(246, 28, 'f = ?', RED) + dim(246, 366, 164, INK) + same(306, 192, '30 cm'), 208);

  var picApparatus = card(bench(118, 116, 58, 44, 114) + '<rect x="16" y="176" width="368" height="12" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="2"/>' +
    line(72, 126, 72, 176, GREY, 4) + line(118, 131, 118, 176, GREY, 4) + line(234, 168, 234, 176, GREY, 4) + line(350, 165, 350, 176, GREY, 4) +
    lab(44, 26, 'Đèn', 'Lamp') + lab(118, 26, 'Chữ F', 'Letter F', AMBER) + lab(236, 26, 'Thấu kính', 'Lens', BLUE) + lab(350, 26, 'Màn', 'Screen'), 202);

  /* Lamp point, lens and screen: d = d' = 110, f = 55. With the lens raised by 22 the image rises by 2 · 22 and leaves the screen. */
  function centred(y, up) {
    var xi = 170 + imageAt(110, 55), yl = y - up, yi = y - up * (1 + imageAt(110, 55) / 110);
    return axis(30, 310, y) + poly([[60, y], [170, yl - 34], [xi, yi], [170, yl + 34]], '#fde68a', 'beam') + lens(170, yl, 34, 6) + dot(60, y, AMBER, 'source') + screen(xi, y - 30, y + 30) + dot(xi, yi, GREEN, 'spot');
  }
  var picCentred = card(centred(52, 0) + same(350, 60, '✓', GREEN, 'middle', 30) + centred(160, 22) + same(350, 168, '✗', RED, 'middle', 30), 208);

  /* A thick lens, f = 140 from its middle. */
  var picDirect = card(axis(16, 384, 80) + [45, 80, 115].map(function (y) { return line(20, y, 150, y, RED, 2.5, 'in') + line(150, y, 290, 80, RED, 2.5, 'out') + line(290, 80, 340, 80 + (80 - y) * 50 / 140, RED, 2.5); }).join('') +
    lens(150, 80, 58, 23) + line(20, 80, 384, 80, RED, 2) + dot(150, 80) + dot(290, 80) + same(150, 106, 'O') + same(290, 116, 'F\'') +
    dim(150, 290, 160, BLUE) + same(220, 188, 'f', BLUE) + same(124, 168, '?', RED), 204);

  /* The symmetrical position: f = 70, d = 140, object 46 high. */
  var SY = { x: 60, o: 200, y: 92, f: 70, h: 46 }, syX = SY.o + imageAt(140, SY.f), syH = SY.h * imageAt(140, SY.f) / 140;
  function symmetric(rays) {
    return axis(16, 384, SY.y) + lens(SY.o, SY.y, 62, 8) + (rays ? line(SY.x, SY.y - SY.h, SY.o, SY.y - SY.h, RED, 2.5, 'ray') + line(SY.o, SY.y - SY.h, syX, SY.y + syH, RED, 2.5, 'ray') : '') +
      line(SY.x, SY.y - SY.h, syX, SY.y + syH, BLUE, 2.5, 'ray') + upright(SY.x, SY.y, SY.h, AMBER, 'object') + upright(syX, SY.y, -syH, GREEN, 'image');
  }
  var picTwoF = card(symmetric(true) + dot(130, SY.y) + dot(270, SY.y) + line(SY.o, SY.y, 270, SY.y, GREEN, 5, 'half') + line(SY.x, SY.y - SY.h, SY.o - 2, SY.y - SY.h, RED, 5, 'whole') +
    same(60, 36, 'B') + same(222, 34, 'I') + same(130, 118, 'F') + same(174, 118, 'O') + same(291, 80, 'F\'') + same(340, 166, 'B\'') +
    same(130, 38, '2f', RED) + dim(200, 270, 172, GREEN) + same(235, 200, 'f', GREEN), 214);
  var picMiddle = card(poly([[SY.x, SY.y - SY.h], [SY.x, SY.y], [SY.o, SY.y]], '#fde68a', 'tri') + poly([[syX, SY.y + syH], [syX, SY.y], [SY.o, SY.y]], '#bbf7d0', 'tri') + symmetric(false) +
    same(40, 78, 'h', AMBER) + same(364, 122, 'h\'', GREEN) + dim(60, 200, 172, INK) + dim(200, 340, 172, INK) + same(130, 200, '2f') + same(270, 200, '2f'), 214);
  var picFour = card(axis(24, 376, 62) + upright(40, 62, 36, AMBER, 'object') + lens(200, 62, 46, 7) + screen(362, 18, 106) + upright(358, 62, -36, GREEN, 'image') +
    [0, 1, 2, 3].map(function (k) { return dim(40 + 80 * k, 120 + 80 * k, 126, INK, 'quarter') + same(80 + 80 * k, 154, 'f'); }).join('') + same(200, 188, 'd + d\' = 4f', BLUE) + same(200, 220, 'f = (d + d\') / 4', RED), 236);

  /* c2: a lens 12 mm thick, F' is 90 mm from its middle; 3 units for 1 mm. */
  var picFaces = card(axis(14, 386, 70) + line(20, 42, 78, 42, RED, 2.5) + line(78, 42, 348, 70, RED, 2.5) + line(20, 98, 78, 98, RED, 2.5) + line(78, 98, 348, 70, RED, 2.5) + lens(78, 70, 52, 18) + dot(348, 70) + same(348, 52, 'F\'') +
    dim(60, 348, 142, AMBER, 'front') + same(204, 170, '96', AMBER) + dim(96, 348, 192, BLUE, 'back') + same(222, 220, '84', BLUE), 234);

  /* Object and screen leave the lens together, f = 70: sharp at 140. */
  var picOutward = card(axis(16, 384, 72) + [50, 95].map(function (v) { return line(200 - v, 72, 200 - v, 40, '#d6a676', 4, 'ghost', true) + line(200 + v, 34, 200 + v, 110, '#94a3b8', 4, 'ghost', true); }).join('') +
    lens(200, 72, 50, 8) + upright(60, 72, 32, AMBER, 'object') + screen(344, 28, 116) + upright(340, 72, -32, GREEN, 'image') + S.arrow(180, 140, 62, 140, AMBER) + S.arrow(220, 140, 338, 140, INK) + same(120, 174, 'd', AMBER) + same(280, 174, 'd\'') + same(200, 174, '='), 190);

  var picHeights = card(box(24, 16, 160, 128, '#ffffff', '#94a3b8') + box(216, 16, 160, 128, '#ffffff', '#94a3b8') + letter(88, 118, 76, 1, AMBER, 'object') + letter(280, 42, 76, -1, GREEN, 'image') +
    line(126, 42, 126, 118, INK, 2.5, 'height') + line(119, 42, 133, 42, INK, 2.5) + line(119, 118, 133, 118, INK, 2.5) + same(154, 88, 'h') +
    line(318, 42, 318, 118, INK, 2.5, 'height') + line(311, 42, 325, 42, INK, 2.5) + line(311, 118, 325, 118, INK, 2.5) + same(348, 88, 'h\'') + same(200, 178, 'h\' = h', RED), 194);

  /* Three results on a number line; they lie 56 left, 14 right and 42 right of their mean. */
  var picMean = card(line(40, 80, 360, 80, GREY, 3) + line(200, 56, 200, 104, GREEN, 4, 'mean') + [-56, 14, 42].map(function (v, i) { return '<circle class="trial" cx="' + (200 + v) + '" cy="80" r="7" fill="#b45309"/>' + same(200 + v + (i === 1 ? 6 : i === 2 ? 14 : 0), 48, String(i + 1), AMBER); }).join('') +
    lab(200, 130, 'trung bình', 'mean', GREEN) +
    [[92, 'f'], [130, '= ('], [168, 'd'], [196, '+'], [226, 'd\''], [287, ') / 4']].map(function (w) { return same(w[0], 192, w[1], RED); }).join('') + [92, 168, 223].map(function (x) { return line(x - 7, 170, x + 7, 170, RED, 2.5, 'bar'); }).join(''), 208);

  var picLabel = card('<circle cx="110" cy="100" r="80" fill="#e0f2fe" stroke="#475569" stroke-width="12"/>' + lab(110, 96, 'ghi 16 cm', 'label 16 cm', BLUE) + S.arrow(204, 100, 232, 100) + lab(314, 96, 'đo 15,8 cm', 'found 15.8 cm', RED), 200);

  /* Two sharp places for the lens: L = 300, f = 200/3, so d = 100 or 200 and the places are 100 apart. */
  function place(y, xl, h) {
    var d = xl - 50, di = imageAt(d, 200 / 3), hi = h * di / d;
    return axis(24, 376, y) + lens(xl, y, 36, 6) + line(50, y - h, xl, y - h, RED, 2, 'ray') + line(xl, y - h, xl + di, y + hi, RED, 2, 'ray') + line(50, y - h, xl + di, y + hi, BLUE, 2, 'ray') + upright(50, y, h, AMBER, 'object') + screen(xl + di + 5, y - 30, y + 42) + upright(xl + di, y, -hi, GREEN, 'image');
  }
  var picSwap = card(line(150, 92, 150, 190, GREY, 2, '', true) + place(52, 150, 17) + place(142, 250, 17) + dim(150, 250, 198, BLUE, 'shift') + same(200, 226, 'l', BLUE) + dim(50, 350, 244, INK, 'whole') + same(200, 272, 'L') + same(200, 308, 'f = (L² − l²) / (4L)', RED), 324);

  function letterCard(x, s) { return box(x - 40, 20, 80, 92, '#334155', INK) + same(x, 86, s, '#fde047', 'middle', 56); }
  var picLetters = card(['L', 'H', 'O', 'X'].map(function (s, i) { return letterCard(56 + 96 * i, s); }).join(''), 132);

  /* p3: 0.6 unit for 1 mm; marks 130, 340 and 550, f = 105. */
  function mark(v) { return 20 + 0.6 * v; }
  var ticks = ''; for (var q = 0; q <= 600; q += 50) ticks += line(mark(q), 124, mark(q), 134, INK, 2);
  var picMarks = card(axis(16, 384, 66) + upright(mark(130), 66, 34, AMBER, 'object') + lens(mark(340), 66, 46, 7) + screen(mark(130) + 256, 20, 112) + upright(mark(340) + 0.6 * imageAt(210, 105), 66, -34, GREEN, 'image') +
    '<rect class="ruler" x="20" y="124" width="360" height="24" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>' + ticks + [130, 340, 550].map(function (v) { return line(mark(v), 118, mark(v), 154, RED, 3, 'mark') + same(mark(v), 180, String(v), RED); }).join('') + same(20, 180, '0'), 196);

  /* p5: f = 50, d = 75, so the image is at 150 and twice as high. */
  var picLarger = card(axis(24, 376, 62) + upright(90, 62, 28, AMBER, 'object') + lens(165, 62, 46, 7) + screen(165 + imageAt(75, 50) + 5, 14, 132) + upright(165 + imageAt(75, 50), 62, -28 * imageAt(75, 50) / 75, GREEN, 'image') +
    same(68, 56, 'h', AMBER) + same(344, 98, 'h\'', GREEN), 146);

  /* p6: 0.95 unit for 1 mm in both directions; h = 48, d = 240, d' = 80 (f = 60). */
  var picSimilar = card(axis(16, 384, 82) + lens(286, 82, 62, 8) + line(58, 82 - 45.6, 286 + 0.95 * imageAt(240, 60), 82 + 45.6 * imageAt(240, 60) / 240, BLUE, 2.5, 'ray') + upright(58, 82, 45.6, AMBER, 'object') + upright(286 + 0.95 * imageAt(240, 60), 82, -45.6 * imageAt(240, 60) / 240, GREEN, 'image') +
    dot(286, 82) + same(28, 66, '48', AMBER) + same(384, 100, '?', RED) + dim(58, 286, 164, INK) + same(172, 192, '240') + dim(286, 362, 164, INK) + same(324, 192, '80'), 208);

  /* a1: 5 units for 1 cm. */
  var picBench = card(lamp(50, 62) + box(25, 40, 50, 60, 'none', '#a16207', 'lampbox') + '<rect class="bench" x="25" y="100" width="350" height="14" fill="#94a3b8" stroke="#475569" stroke-width="2"/>' + lens(225, 64, 34, 6) + same(284, 72, 'f = ?', BLUE) +
    dim(25, 75, 134, '#a16207') + same(54, 164, '10 cm', '#854d0e') + dim(25, 375, 182, INK) + same(200, 212, '70 cm'), 226);

  /* a2: a lens in its stand on a sunny window sill, beside a pile of paper. */
  var sun = ''; for (q = 0; q < 8; q++) sun += line(92 + 28 * Math.cos(q * Math.PI / 4), 62 + 28 * Math.sin(q * Math.PI / 4), 92 + 39 * Math.cos(q * Math.PI / 4), 62 + 39 * Math.sin(q * Math.PI / 4), '#ca8a04', 4);
  var picSill = card('<rect x="24" y="14" width="190" height="150" fill="#e0f2fe" stroke="#92400e" stroke-width="7"/>' + line(152, 14, 152, 164, '#92400e', 4) + '<circle cx="92" cy="62" r="21" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>' + sun +
    '<rect x="14" y="164" width="372" height="16" fill="#d6a676" stroke="#92400e" stroke-width="2.5"/>' + lens(246, 118, 32, 7) + line(246, 150, 246, 162, GREY, 5) + line(230, 162, 262, 162, GREY, 5) +
    [0, 1, 2, 3, 4].map(function (k) { return '<rect x="' + (292 + (k % 2) * 4) + '" y="' + (154 - 9 * k) + '" width="80" height="9" fill="#ffffff" stroke="#64748b" stroke-width="2"/>'; }).join(''), 196);

  function no(cx, cy, r) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#b91c1c" stroke-width="7"/>' + line(cx - r * 0.7, cy - r * 0.7, cx + r * 0.7, cy + r * 0.7, RED, 7); }
  var small = ''; for (q = 0; q < 8; q++) small += line(56 + 26 * Math.cos(q * Math.PI / 4), 90 + 26 * Math.sin(q * Math.PI / 4), 56 + 36 * Math.cos(q * Math.PI / 4), 90 + 36 * Math.sin(q * Math.PI / 4), '#ca8a04', 4);
  var picSafe = card('<circle cx="56" cy="90" r="20" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>' + small + lens(170, 90, 48, 9) + line(106, 60, 170, 60, '#ca8a04', 3) + line(106, 120, 170, 120, '#ca8a04', 3) + line(170, 60, 300, 90, '#ca8a04', 3) + line(170, 120, 300, 90, '#ca8a04', 3) +
    '<path d="M300,90 Q330,62 360,90 Q330,118 300,90" fill="#ffffff" stroke="#0f172a" stroke-width="3"/><circle cx="324" cy="90" r="11" fill="#0f172a"/>' + no(235, 90, 68), 180);

  /* Summary: f = 60, everything to scale. */
  var picSummary = card(axis(24, 376, 62) + upright(80, 62, 36, AMBER, 'object') + lens(200, 62, 46, 7) + screen(325, 16, 108) + upright(200 + imageAt(120, 60), 62, -36, GREEN, 'image') + line(80, 26, 320, 98, BLUE, 2.5, 'ray') +
    dim(80, 200, 128, INK) + dim(200, 320, 128, INK) + same(140, 156, 'd = 2f') + same(262, 156, 'd\' = 2f') + same(200, 190, 'h\' = h', GREEN) + same(200, 222, 'f = (d + d\') / 4', RED), 238);

  /** Short formulas and a number with its unit stay on one line. */
  function keep(s) { return s.replace(/h' = h(?![\w'])/g, 'h\'\u00a0=\u00a0h').replace(/d = 2f/g, 'd\u00a0=\u00a02f').replace(/(\d) (mm|cm)(?!\w)/g, '$1\u00a0$2'); }
  function T(vi, en) { return { vi: keep(vi), en: keep(en) }; }
  function opt(vi, en, fvi, fen, ok) { var o = { text: T(vi, en) }; if (ok) o.correct = true; o.feedback = T(fvi, fen); return o; }

  KL.registerLesson({
    id: 'p9-lab-focal-length',
    version: 2,
    minutes: 30,
    summary: T('Thấu kính mất nhãn thì đo tiêu cự bằng cách nào? Con dịch vật và màn cho tới khi ảnh nét, rồi tính tiêu cự từ hai khoảng cách.', 'How do you find the focal length of a lens with no label? Move an object and a screen until the image is sharp, then work it out from two distances.'),
    terms: [
      { vi: 'phương pháp đối xứng', en: 'symmetrical method (Silbermann)' },
      { vi: 'giá quang học đồng trục', en: 'coaxial optical bench' },
      { vi: 'tiêu cự trung bình', en: 'mean focal length' },
      { vi: 'phương pháp hoán vị', en: 'permutation method (Bessel)' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Góc Khoa học tự nhiên', verified: '2026-12-17', title: { vi: 'Đo tiêu cự thấu kính hội tụ', en: 'Measuring focal length' }, url: 'https://www.youtube.com/watch?v=V02PURulNZY' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Thực hành đo tiêu cự', en: 'Focal length practical' }, url: 'https://www.youtube.com/watch?v=xgYu-p6lBmA' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Các bước đo tiêu cự', en: 'Steps to measure focal length' }, url: 'https://www.youtube.com/watch?v=FVpyPSfLxeU' },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Thí nghiệm đo tiêu cự trên giá quang học (tiếng Anh)', en: 'Measuring focal length of a converging lens on an optical bench' },
        url: 'https://www.youtube.com/results?search_query=measuring+focal+length+of+converging+lens+optical+bench+experiment'
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Phương pháp đối xứng 2f đo tiêu cự thấu kính (tiếng Anh)', en: 'The 2f symmetrical method for focal length measurement' },
        url: 'https://www.youtube.com/results?search_query=2f+symmetrical+method+converging+lens+focal+length+lab'
      }
    ],
    steps: {
      hook: {
        scenario: T('Trong tủ có một thấu kính hội tụ đã mất nhãn. Con đặt một chữ F phát sáng trước thấu kính, rồi dịch màn ở phía bên kia. Khi màn cách thấu kính 30 cm thì ảnh chữ F hiện rõ nét.', 'There is a converging lens without a label in the cupboard. You put a bright letter F in front of it and move a screen on the other side. When the screen is 30 cm from the lens, the image of the F is sharp.'),
        prompt: T('Tiêu cự của thấu kính này là bao nhiêu?', 'What is the focal length of this lens?'),
        figure: { svg: picHook, alt: T('Đèn chiếu sáng chữ F, thấu kính ở giữa, ảnh chữ F lộn ngược trên màn. Màn cách thấu kính 30 cm, tiêu cự chưa biết.', 'A lamp lights a letter F, the lens is in the middle, and an upside-down F is on the screen. The screen is 30 cm from the lens; the focal length is unknown.') },
        options: [
          { text: T('Ngắn hơn 30 cm', 'Shorter than 30 cm') },
          { text: T('Đúng bằng 30 cm', 'Exactly 30 cm') },
          { text: T('Dài hơn 30 cm', 'Longer than 30 cm') }
        ],
        answer: 0,
        reveal: T('Tiêu cự ngắn hơn 30 cm. Chỉ chùm sáng song song mới gặp nhau ở tiêu điểm. Chữ F ở gần nên ánh sáng tới thấu kính còn đang loe ra, phải đi xa hơn tiêu điểm mới gặp nhau. Muốn biết đúng bao nhiêu thì dùng phương pháp đối xứng.', 'The focal length is shorter than 30 cm. Only parallel light meets at the focus. The F is close, so its light is still spreading when it reaches the lens, and it meets beyond the focus. To find the exact value, use the symmetrical method.')
      },

      explore: {
        intro: T('Bài này có ba phần, bấm nút để đổi phần. Con luôn đoán hoặc tính trước, rồi mới bấm **Kiểm tra**. Mỗi ca chỉ tính lần đầu tiên.', 'There are three parts; use the buttons to switch. Always guess or work it out first, then press **Check**. Only the first try of each case counts.'),
        widget: 'p9-lab-focal-length/optical-bench',
        tasks: [
          { id: 'p9lf-t1', auto: true, text: T('Phần **Ảnh ở đâu**: đoán đúng ngay lần đầu ở 4 ca khác nhau.', 'Part **Where is the image**: guess right the first time in 4 different cases.') },
          { id: 'p9lf-t2', auto: true, text: T('Phần **Đo tiêu cự**: kéo tới khi ảnh nét, rồi gõ đúng tiêu cự ngay lần đầu cho 2 thấu kính.', 'Part **Measure f**: drag until the image is sharp, then type the right focal length the first time for 2 lenses.') },
          { id: 'p9lf-t3', auto: true, text: T('Phần **Soát bảng đo**: chọn đúng ngay lần đầu ở 3 bảng.', 'Part **Check a table**: choose right the first time for 3 tables.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', items: [
            { text: T('Đèn làm chữ F sáng lên. Thấu kính tạo ảnh thật của chữ F, màn trắng hứng ảnh đó cho con nhìn.', 'The lamp lights the letter F. The lens makes a real image of it, and the white screen catches that image for you.'), svg: picApparatus, alt: T('Đèn, chữ F, thấu kính và màn đặt thẳng hàng trên giá quang học.', 'Lamp, letter F, lens and screen in line on an optical bench.') },
            { text: T('Tâm của bốn thứ phải nằm trên cùng một trục. Thấu kính bị lệch lên thì ảnh chạy khỏi màn.', 'All four centres must be on one axis. If the lens is too high, the image moves off the screen.'), svg: picCentred, alt: T('Hình trên: thấu kính đúng trục, ánh sáng gặp nhau trên màn. Hình dưới: thấu kính bị nâng lên, ánh sáng gặp nhau phía trên màn.', 'Top: the lens is on the axis and the light meets on the screen. Bottom: the lens is raised and the light meets above the screen.') }
          ] },
          { type: 'callout', kind: 'warning', text: T('**Không bao giờ** nhìn Mặt Trời qua thấu kính. Không gom nắng lên da, giấy hay vật dễ cháy. Không nhìn vào đèn. Dùng nến phải có người lớn.', '**Never** look at the Sun through a lens. Never focus sunlight on skin, paper or anything that burns. Do not stare into the lamp. Use a candle only with an adult.') },
          { type: 'check', question: {
            id: 'p9lf-c1', type: 'mcq', kind: 'explain',
            prompt: T('Nhóm con làm mất tấm bìa chữ F. Khoét chữ nào thay vào thì vẫn nhận ra ảnh trên màn bị lộn ngược?', 'Your group lost the card with the letter F. Which letter can replace it so that you still see that the image is upside down?'),
            figure: { svg: picLetters, alt: T('Bốn tấm bìa được chiếu sáng, khoét bốn chữ: L, H, O, X.', 'Four lit cards with the letters L, H, O and X cut out.') },
            explain: T('Lật ngược chữ L thì nét ngang chạy lên trên, nhìn là biết. Chữ H, O, X lật ngược vẫn y như cũ nên không biết ảnh có lộn hay không.', 'Turn an L upside down and its flat bar goes to the top, so you notice at once. H, O and X look the same upside down, so they tell you nothing.'),
            options: [
              opt('Chữ L', 'Letter L', 'Đúng. Nét ngang nằm ở dưới, lộn ngược thì lên trên.', 'Right. The flat bar is at the bottom and goes to the top when turned over.', true),
              opt('Chữ H', 'Letter H', 'Con viết chữ này ra giấy rồi quay ngược tờ giấy. Nhìn có khác gì không?', 'Write this letter on paper and turn the paper upside down. Does it look any different?'),
              opt('Chữ O', 'Letter O', 'Chữ này tròn đều. Lộn ngược rồi, con dựa vào đâu để biết?', 'This letter is round all over. Once it is turned over, what would tell you?'),
              opt('Chữ X', 'Letter X', 'Hai nét chéo đổi chỗ cho nhau. Con thử quay ngược xem chữ có đổi không.', 'The two strokes just swap places. Turn it over and see if the letter changes.')
            ]
          } },
          { type: 'callout', kind: 'myth', text: T('**“Ảnh nét thì màn đang ở đúng tiêu điểm.”** Chỉ chùm sáng song song mới gặp nhau tại tiêu điểm. Vật ở gần thì ảnh nét nằm xa hơn.', '**“If the image is sharp, the screen is at the focus.”** Only parallel light meets at the focus. For a nearby object the sharp image is farther away.') },
          { type: 'chain', items: [
            { text: T('Chiếu chùm sáng song song rồi đo OF\' thì ra f. Nhưng quang tâm O nằm trong lòng kính, thước không chạm tới.', 'Send in parallel light and measure OF\' to get f. But the optical centre O is inside the glass, where a ruler cannot reach.'), svg: picDirect, alt: T('Ba tia song song qua thấu kính dày gặp nhau tại F\'. Quang tâm O nằm bên trong kính.', 'Three parallel rays pass a thick lens and meet at F\'. The optical centre O is inside the glass.') },
            { text: T('Đặt vật ở d = 2f. OF\' song song với BI và dài bằng nửa BI, nên O là trung điểm của BB\'.', 'Put the object at d = 2f. OF\' is parallel to BI and half as long, so O is the midpoint of BB\'.'), svg: picTwoF, alt: T('Tia từ B song song với trục tới I rồi qua F\'; tia từ B qua O đi thẳng. Hai tia gặp nhau tại B\'.', 'The ray from B parallel to the axis reaches I and goes through F\'; the ray through O goes straight. They meet at B\'.') },
            { text: T('O ở chính giữa nên hai tam giác bằng nhau. Vì thế d\' = d = 2f và h\' = h.', 'O is exactly in the middle, so the two triangles are equal. That is why d\' = d = 2f and h\' = h.'), svg: picMiddle, alt: T('Hai tam giác bằng nhau ở hai bên thấu kính, mỗi bên dài 2f, chiều cao h và h\'.', 'Two equal triangles on both sides of the lens, each 2f long, with heights h and h\'.') },
            { text: T('Từ vật tới màn dài đúng 4 lần f. Đây là **phương pháp đối xứng**: f = (d + d\') / 4.', 'From object to screen there are exactly 4 lengths f. This is the **symmetrical method**: f = (d + d\') / 4.'), svg: picFour, alt: T('Đoạn từ vật tới màn được chia thành bốn đoạn f bằng nhau.', 'The length from object to screen is divided into four equal lengths f.') }
          ] },
          { type: 'check', question: {
            id: 'p9lf-c2', type: 'mcq', kind: 'explain',
            prompt: T('Thấu kính dày 12 mm. Từ mặt trước tới F\', Vy đo 96 mm. Từ mặt sau tới F\', Khoa đo 84 mm. Cách nào cho tiêu cự đúng?', 'A lens is 12 mm thick. From its front face to F\', Vy measures 96 mm. From its back face to F\', Khoa measures 84 mm. Which way gives the right focal length?'),
            figure: { svg: picFaces, alt: T('Thấu kính dày, hai đoạn đo tới F\' bắt đầu từ mặt trước (96) và mặt sau (84).', 'A thick lens; two lengths to F\' start at the front face (96) and at the back face (84).') },
            explain: T('Hai bạn đặt vạch 0 ở hai mặt kính, không bạn nào đặt đúng ở quang tâm. Đo từ vật tới màn thì không cần chạm tới quang tâm nữa.', 'The two of them put the zero mark on the two faces, and neither is at the optical centre. Measuring from object to screen, you never need to reach the centre.'),
            options: [
              opt('Đo từ vật tới màn lúc ảnh nét và cao bằng vật, rồi chia cho 4', 'Measure from object to screen when the image matches the object, then divide by 4', 'Đúng. Hai đầu của đoạn này đều nằm ngoài kính nên thước chạm tới được.', 'Right. Both ends of this length are outside the glass, so a ruler can reach them.', true),
              opt('Mỗi bạn đo lại mười lần từ mặt kính của mình rồi lấy trung bình', 'Each one measures ten times from their own face of the lens and takes the mean', 'Vạch 0 đặt sai chỗ thì cả mười lần đều lệch về cùng một phía. Trung bình có hết lệch không?', 'With the zero mark in the wrong place, all ten results are off in the same direction. Does the mean remove that?'),
              opt('Dùng thước có vạch chia nhỏ hơn rồi đo lại từ mặt trước', 'Use a ruler with finer marks and measure again from the front face', 'Thước mịn đọc được chính xác hơn, nhưng vẫn đọc một đoạn bắt đầu sai chỗ.', 'A finer ruler reads more exactly, but it still reads a length that starts in the wrong place.'),
              opt('Lấy số của Khoa, vì ánh sáng ló ra ở mặt sau của thấu kính', 'Take Khoa\'s number, because the light leaves the lens at its back face', 'Tiêu cự tính từ một điểm bên trong kính. Mặt sau có phải là điểm đó không?', 'The focal length starts at a point inside the lens. Is the back face that point?')
            ]
          } },
          { type: 'chain', items: [
            { text: T('Đặt vật và màn sát thấu kính, rồi dịch cả hai ra xa, hai bên luôn cách đều, tới khi ảnh nét.', 'Start with the object and the screen close to the lens. Move both away, always at equal distances, until the image is sharp.'), svg: picOutward, alt: T('Vật và màn rời thấu kính về hai phía, khoảng cách hai bên luôn bằng nhau.', 'Object and screen move away from the lens on both sides, always at equal distances.') },
            { text: T('Đo chiều cao ảnh. Nếu h\' = h thì đúng là vị trí đối xứng, con ghi d và d\' vào bảng.', 'Measure the height of the image. If h\' = h, this is the symmetrical position: write down d and d\'.'), svg: picHeights, alt: T('Chữ F của vật và chữ F lộn ngược trên màn có chiều cao bằng nhau.', 'The F of the object and the upside-down F on the screen have the same height.') },
            { text: T('Mắt nhìn ảnh nét và tay đọc thước, lần nào cũng lệch một chút. Đo ba lần rồi lấy trung bình cho bớt lệch.', 'Judging sharpness and reading the ruler are a bit off every time. Measure three times and take the mean to reduce this.'), svg: picMean, alt: T('Ba kết quả nằm rải rác trên trục số, giá trị trung bình nằm giữa chúng.', 'Three results scattered on a number line, with their mean between them.') },
            { text: T('So kết quả với số ghi trên thấu kính. Lệch ít thì phép đo tốt, lệch nhiều thì phải soát lại.', 'Compare the result with the label on the lens. A small difference means a good measurement; a big one means check again.'), svg: picLabel, alt: T('Giả sử vành thấu kính ghi 16 cm, đo được 15,8 cm.', 'Suppose the lens is labelled 16 cm and the measurement gives 15.8 cm.') },
            { text: T('Còn cách hoán vị: giữ vật và màn cách nhau L, chỉ dời thấu kính. Có hai chỗ cho ảnh nét, cách nhau l.', 'The permutation method: keep object and screen L apart and move only the lens. Two places, l apart, give sharp images.'), svg: picSwap, alt: T('Phương pháp hoán vị: thấu kính gần vật cho ảnh lớn, thấu kính gần màn cho ảnh nhỏ. Hai vị trí cách nhau l, vật và màn cách nhau L.', 'The permutation method: a lens near the object gives a large image, a lens near the screen a small one. The two places are l apart; object and screen are L apart.') }
          ] },
          { type: 'callout', kind: 'myth', text: T('**“Đo ba lần thì phải ra ba số giống hệt nhau.”** Lệch nhau vài milimét là bình thường. Ghi đúng số mình đọc được, đừng sửa cho đẹp.', '**“Three trials must give exactly the same number.”** A few millimetres of difference are normal. Write what you really read; do not tidy the numbers.') }
        ]
      },

      summary: {
        figure: { svg: picSummary, alt: T('Vị trí đối xứng: d = 2f, d\' = 2f, ảnh cao bằng vật, f = (d + d\') / 4.', 'The symmetrical position: d = 2f, d\' = 2f, image as high as the object, f = (d + d\') / 4.') },
        keyPoints: [
          { text: T('Đặt đèn, vật, thấu kính và màn thẳng hàng trên một trục.', 'Put lamp, object, lens and screen in line on one axis.'), svg: picApparatus, alt: T('Bốn dụng cụ thẳng hàng trên giá.', 'The four parts in line on the bench.') },
          { text: T('Vật ở 2f thì ảnh cũng ở 2f, ngược chiều, cao bằng vật.', 'Object at 2f: image at 2f too, inverted, as high as the object.'), svg: picMiddle, alt: T('Hai tam giác bằng nhau ở hai bên thấu kính.', 'Two equal triangles on both sides of the lens.') },
          { text: T('Ảnh nét và h\' = h thì f = (d + d\') / 4.', 'Sharp image with h\' = h: f = (d + d\') / 4.'), svg: picFour, alt: T('Từ vật tới màn có bốn đoạn f.', 'Four lengths f from object to screen.') },
          { text: T('Đo ba lần rồi lấy trung bình để bớt sai lệch.', 'Measure three times and take the mean to reduce errors.'), svg: picMean, alt: T('Ba kết quả và giá trị trung bình.', 'Three results and their mean.') },
          { text: T('Không nhìn Mặt Trời qua thấu kính, không gom nắng.', 'Never look at the Sun through a lens or focus sunlight.'), svg: picSafe, alt: T('Dấu cấm đè lên hình thấu kính hướng về Mặt Trời.', 'A “no” sign over a lens pointed at the Sun.') }
        ],
        links: [{ lesson: 'p9-lenses', note: T('Ở bài thấu kính, con đã vẽ tia qua quang tâm và tia song song với trục. Hai tia đó cho biết vì sao đặt vật ở 2f thì ảnh cũng ở 2f.', 'In the lesson on lenses you drew the ray through the centre and the ray parallel to the axis. Those two rays show why an object at 2f has its image at 2f.') }]
      },

      practice: {
        questions: [
          { id: 'p9lf-p1', type: 'mcq', kind: 'find-error',
            prompt: T('Nam thấy ảnh nét liền ghi: d = 100 mm, d\' = 150 mm, h = 20 mm, h\' = 30 mm, rồi tính f = (100 + 150) / 4 = 62,5 mm. Nam sai ở đâu?', 'Nam sees a sharp image and writes d = 100 mm, d\' = 150 mm, h = 20 mm, h\' = 30 mm, then f = (100 + 150) / 4 = 62.5 mm. Where is the mistake?'),
            explain: T('Ảnh cao 30 mm mà vật cao 20 mm, nên đây chưa phải vị trí đối xứng, d và d\' không bằng 2f. Nam phải chỉnh lại rồi mới dùng phép chia 4. Tiêu cự thật của thấu kính này là 60 mm.', 'The image is 30 mm high and the object 20 mm, so this is not the symmetrical position and d and d\' are not 2f. Nam must adjust first, then divide by 4. The true focal length of this lens is 60 mm.'),
            options: [
              opt('Dùng công thức chia 4 khi ảnh chưa cao bằng vật', 'Dividing by 4 although the image is not as high as the object', 'Đúng. Hai chiều cao khác nhau là dấu hiệu dễ thấy nhất.', 'Right. The two different heights are the clearest sign.', true),
              opt('Cộng d với d\', đáng lẽ phải lấy số lớn trừ số nhỏ', 'Adding d and d\' instead of subtracting the smaller one', 'Từ vật tới màn gồm hai đoạn nối tiếp nhau. Con thử vẽ ra xem nên cộng hay trừ.', 'From object to screen there are two lengths one after the other. Draw them: do you add or subtract?'),
              opt('Để màn xa hơn vật nên ảnh trên màn không thể nét được', 'Putting the screen farther than the object, so no image can be sharp', 'Nam đã thấy ảnh nét rồi mà. Màn đặt xa hơn vật vẫn hứng được ảnh nét.', 'Nam did see a sharp image. A screen farther away than the object can still catch one.'),
              opt('Chia cho 4, đáng lẽ mới đo một lần thì chỉ chia cho 2', 'Dividing by 4, although a single trial should be divided by 2', 'Số 4 đến từ hình vẽ, không phải từ số lần đo.', 'The 4 comes from the drawing, not from the number of trials.')
            ] },
          { id: 'p9lf-p2', type: 'mcq', kind: 'what-if',
            prompt: T('Ảnh đang nét và cao bằng vật. Bạn con thay bằng một thấu kính có tiêu cự dài hơn, chưa dịch gì cả. Phải làm gì để lại có ảnh nét, cao bằng vật?', 'The image is sharp and as high as the object. A friend swaps in a lens with a longer focal length and moves nothing else. How do you get a sharp, equal-sized image again?'),
            explain: T('Vị trí đối xứng cách thấu kính 2f. Tiêu cự f dài ra thì 2f cũng dài ra, nên cả vật và màn đều phải lùi ra.', 'The symmetrical position is 2f from the lens. If f is longer, 2f is longer too, so both the object and the screen must move out.'),
            options: [
              opt('Dịch cả vật và màn ra xa thấu kính', 'Move both object and screen away', 'Đúng. Hai bên cùng lùi ra cho tới 2f mới.', 'Right. Both sides move out to the new 2f.', true),
              opt('Dịch cả vật và màn lại gần thấu kính', 'Move both object and screen closer', 'Con so 2f của thấu kính mới với 2f của thấu kính cũ xem bên nào dài hơn.', 'Compare 2f of the new lens with 2f of the old one. Which is longer?'),
              opt('Giữ nguyên vật, chỉ dịch màn ra xa', 'Keep the object, move only the screen away', 'Làm thế có thể thấy ảnh nét, nhưng hai bên không còn cách đều. Ảnh có còn cao bằng vật không?', 'You may get a sharp image, but the two sides are no longer equal. Is the image still as high as the object?'),
              opt('Giữ nguyên tất cả, chỉ thay đèn sáng hơn', 'Keep everything, only use a brighter lamp', 'Đèn sáng hơn làm vệt nhoè sáng hơn. Chỗ các tia gặp nhau có đổi không?', 'A brighter lamp makes the blur brighter. Does it change where the rays meet?')
            ] },
          { id: 'p9lf-p3', type: 'mcq', kind: 'compute',
            prompt: T('Trên thước của giá (mm), chữ F ở vạch 130, thấu kính ở vạch 340, màn ở vạch 550. Ảnh nét và cao bằng vật. Tiêu cự là bao nhiêu?', 'On the ruler of the bench (mm) the F is at mark 130, the lens at mark 340 and the screen at mark 550. The image is sharp and as high as the object. What is the focal length?'),
            figure: { svg: picMarks, alt: T('Giá quang học có thước: vật ở vạch 130, thấu kính ở vạch 340, màn ở vạch 550.', 'A bench with a ruler: object at mark 130, lens at mark 340, screen at mark 550.') },
            explain: T('Vạch trên thước chỉ vị trí, chưa phải khoảng cách. Từ vật tới màn: 550 − 130 = 420 mm, bằng 4f. Vậy f = 420 / 4 = 105 mm.', 'A mark gives a position, not a distance. From object to screen: 550 − 130 = 420 mm, which is 4f. So f = 420 / 4 = 105 mm.'),
            options: [
              opt('105 mm', '105 mm', 'Đúng. Con đã trừ hai vạch trước rồi mới chia.', 'Right. You subtracted the marks before dividing.', true),
              opt('210 mm', '210 mm', 'Đây là khoảng cách từ vật tới thấu kính. Ở vị trí đối xứng, khoảng cách đó dài mấy lần f?', 'This is the distance from object to lens. How many lengths f is that at the symmetrical position?'),
              opt('137,5 mm', '137.5 mm', 'Con lấy luôn số ở vạch của màn. Vật có nằm ở vạch 0 đâu.', 'You used the mark of the screen as it is. But the object is not at mark 0.'),
              opt('420 mm', '420 mm', 'Đây là cả đoạn từ vật tới màn. Đoạn này gồm mấy đoạn f?', 'This is the whole length from object to screen. How many lengths f does it contain?')
            ] },
          { id: 'p9lf-p4', type: 'mcq', kind: 'compute',
            prompt: T('Nhóm Lan đo ba lần, lần nào ảnh cũng cao bằng vật. Ba số d là 152, 149, 149 mm. Ba số d\' là 150, 148, 152 mm. Tiêu cự trung bình là bao nhiêu?', 'Lan\'s group measures three times, and the image always matches the object. The values of d are 152, 149, 149 mm. The values of d\' are 150, 148, 152 mm. What is the mean focal length?'),
            explain: T('Trung bình của d là 450 / 3 = 150 mm, của d\' cũng là 450 / 3 = 150 mm. Tiêu cự trung bình là (150 + 150) / 4 = 75 mm.', 'The mean of d is 450 / 3 = 150 mm, and the mean of d\' is also 450 / 3 = 150 mm. The mean focal length is (150 + 150) / 4 = 75 mm.'),
            options: [
              opt('75 mm', '75 mm', 'Đúng. Con tính trung bình từng cột rồi mới dùng công thức.', 'Right. You took the mean of each column, then used the formula.', true),
              opt('150 mm', '150 mm', 'Con dừng ở trung bình của d. Còn một bước nữa mới tới tiêu cự.', 'You stopped at the mean of d. One more step leads to the focal length.'),
              opt('225 mm', '225 mm', 'Con cộng cả sáu số rồi chia ngay. Sáu số ấy là của mấy lần đo?', 'You added all six numbers and divided at once. How many trials do those six numbers come from?'),
              opt('75,5 mm', '75.5 mm', 'Đây mới là kết quả của lần đo đầu. Hai lần sau con để đâu?', 'This is the result of the first trial only. What about the other two?')
            ] },
          { id: 'p9lf-p5', type: 'mcq', kind: 'explain',
            prompt: T('Ảnh trên màn đã nét nhưng cao hơn vật. Vì sao như vậy, và con chỉnh thế nào để tới vị trí đối xứng?', 'The image on the screen is sharp but higher than the object. Why, and how do you reach the symmetrical position?'),
            figure: { svg: picLarger, alt: T('Vật thấp ở bên trái, thấu kính, ảnh ngược chiều cao hơn vật trên màn bên phải.', 'A short object on the left, the lens, and a taller inverted image on the screen on the right.') },
            explain: T('Ảnh lớn hơn vật thì d ngắn hơn 2f, còn d\' dài hơn 2f. Dời vật ra xa và dời màn lại gần thì cả hai cùng tiến về 2f.', 'If the image is larger, d is shorter than 2f and d\' is longer than 2f. Moving the object away and the screen closer brings both to 2f.'),
            options: [
              opt('Vật còn quá gần: dời vật ra xa, dời màn lại gần', 'The object is too close: move it away, bring the screen closer', 'Đúng. Hai khoảng cách tiến về cùng một số thì hai chiều cao cũng vậy.', 'Right. As the two distances become equal, so do the two heights.', true),
              opt('Vật còn quá xa: dời vật lại gần, dời màn ra xa', 'The object is too far: bring it closer, move the screen away', 'Trong hình, bên nào đang dài hơn? Làm thế thì hai bên càng lệch nhau.', 'Which side is longer in the picture? This makes the two sides even less equal.'),
              opt('Vật còn quá gần: dời cả vật và màn ra xa thấu kính', 'The object is too close: move object and screen away', 'Màn đang ở xa sẵn rồi. Dời xa thêm thì d\' có tiến về bằng d không?', 'The screen is far away already. Does moving it farther bring d\' closer to d?'),
              opt('Vật đã đúng chỗ: chỉ cần dời màn lại gần là đủ', 'The object is in place: just bring the screen closer', 'Vật đứng yên thì ảnh nét cũng đứng yên. Dời mỗi màn thì trên màn sẽ thấy gì?', 'If the object stays, the sharp image stays too. What will you see if only the screen moves?')
            ] },
          { id: 'p9lf-p6', type: 'mcq', kind: 'connect',
            prompt: T('Con đã học tam giác đồng dạng ở môn Toán. Chữ F cao 48 mm, d = 240 mm. Ảnh nét ở d\' = 80 mm. Tia qua quang tâm đi thẳng. Ảnh cao bao nhiêu?', 'You know similar triangles from maths. The F is 48 mm high and d = 240 mm. The sharp image is at d\' = 80 mm. The ray through the centre goes straight. How high is the image?'),
            figure: { svg: picSimilar, alt: T('Vật cao 48 cách thấu kính 240; ảnh cách thấu kính 80, chiều cao chưa biết. Một tia đi thẳng qua quang tâm.', 'An object 48 high is 240 from the lens; the image is 80 from the lens, its height is unknown. One ray goes straight through the centre.') },
            explain: T('Tia qua quang tâm tạo ra hai tam giác đồng dạng, nên h\' / h = d\' / d = 80 / 240 = 1/3. Ảnh cao 48 / 3 = 16 mm. Khác 48 mm nên chưa phải vị trí đối xứng.', 'The ray through the centre makes two similar triangles, so h\' / h = d\' / d = 80 / 240 = 1/3. The image is 48 / 3 = 16 mm high. That is not 48 mm, so this is not the symmetrical position.'),
            options: [
              opt('16 mm', '16 mm', 'Đúng. Ảnh gần thấu kính hơn vật 3 lần thì cũng thấp hơn 3 lần.', 'Right. The image is 3 times closer to the lens, so it is 3 times shorter.', true),
              opt('144 mm', '144 mm', 'Con đảo ngược tỉ số. Nhìn hình xem ảnh gần hay xa thấu kính hơn vật.', 'You turned the ratio around. Is the image closer to the lens than the object, or farther?'),
              opt('48 mm', '48 mm', 'Ảnh chỉ cao bằng vật khi hai khoảng cách bằng nhau. Ở đây có bằng nhau không?', 'The image matches the object only when the two distances are equal. Are they equal here?'),
              opt('12 mm', '12 mm', 'Con đem 80 so với cả đoạn từ vật tới màn. Hai tam giác có đỉnh chung ở đâu?', 'You compared 80 with the whole length from object to screen. Where do the two triangles meet?')
            ] }
        ]
      },

      apply: {
        intro: T('Bây giờ con là người lo phòng thí nghiệm: chọn thấu kính, cất dụng cụ, tìm chỗ sai trong phép đo.', 'Now you run the lab: choose a lens, store the equipment, find what went wrong in a measurement.'),
        questions: [
          { id: 'p9lf-a1', type: 'mcq', kind: 'real-world',
            prompt: T('Giá quang học dài 70 cm, hộp đèn chiếm 10 cm ở một đầu. Con muốn đo bằng phương pháp đối xứng. Trong bốn thấu kính, cái nào có tiêu cự dài nhất mà giá này vẫn đo được?', 'The bench is 70 cm long, and the lamp box takes 10 cm at one end. You use the symmetrical method. Which of these four lenses has the longest focal length that this bench can still measure?'),
            figure: { svg: picBench, alt: T('Giá dài 70 cm, hộp đèn chiếm 10 cm ở đầu bên trái.', 'A 70 cm bench; the lamp box takes 10 cm at the left end.') },
            explain: T('Chỗ còn lại dài 70 − 10 = 60 cm. Từ vật tới màn cần 4f, nên f không quá 60 / 4 = 15 cm. Loại 14 cm cần 56 cm, vừa đủ chỗ. Loại 17 cm cần 68 cm, không đủ.', 'The free part is 70 − 10 = 60 cm. Object to screen needs 4f, so f can be at most 60 / 4 = 15 cm. The 14 cm lens needs 56 cm and fits. The 17 cm lens needs 68 cm and does not.'),
            options: [
              opt('14 cm', '14 cm', 'Đúng. Con đã trừ chỗ của hộp đèn rồi mới xét 4 lần tiêu cự.', 'Right. You took away the lamp box first, then looked at 4 times the focal length.', true),
              opt('17 cm', '17 cm', 'Con thử tính cả đoạn từ vật tới màn, rồi nhớ là hộp đèn cũng chiếm chỗ.', 'Work out the length from object to screen, and remember that the lamp box takes space too.'),
              opt('30 cm', '30 cm', 'Bên vật cần 2f, bên màn cần thêm bao nhiêu nữa?', 'The object side needs 2f. How much more does the screen side need?'),
              opt('10 cm', '10 cm', 'Cái này đo được, nhưng câu hỏi cần cái có tiêu cự dài nhất.', 'This one can be measured, but the question asks for the longest focal length.')
            ] },
          { id: 'p9lf-a2', type: 'mcq', kind: 'real-world',
            prompt: T('Đo xong, một nhóm để thấu kính trên bệ cửa sổ đầy nắng, cạnh chồng giấy báo cáo, rồi đi ăn trưa. Con đi ngang qua thì nên làm gì?', 'After measuring, a group leaves the lens on a sunny window sill beside a pile of reports and goes to lunch. You walk past. What should you do?'),
            figure: { svg: picSill, alt: T('Thấu kính trên giá đỡ đặt ở bệ cửa sổ có nắng, bên cạnh là chồng giấy.', 'A lens in its stand on a sunny window sill, beside a pile of paper.') },
            explain: T('Thấu kính gom nắng lại một chỗ rất nóng, giấy có thể cháy dù không ai cầm kính. Mặt Trời di chuyển nên điểm nóng cũng chạy theo. Đã có đám cháy nhà bắt đầu từ một chiếc kính lúp để cạnh giường.', 'A lens gathers sunlight into a very hot spot, so paper can catch fire with nobody holding the lens. The Sun moves, so the hot spot moves too. A real house fire has started from a magnifying glass left beside a bed.'),
            options: [
              opt('Cất thấu kính vào hộp kín, để chỗ không có nắng', 'Put the lens in a closed box, out of the sunlight', 'Đúng. Không có nắng chiếu vào kính thì không có điểm nóng.', 'Right. With no sunlight on the lens there is no hot spot.', true),
              opt('Đẩy chồng giấy ra xa thấu kính thêm một gang tay', 'Push the pile of paper one hand farther from the lens', 'Đến chiều nắng chiếu nghiêng khác đi. Điểm nóng có đứng yên một chỗ không?', 'In the afternoon the sunlight comes at another angle. Does the hot spot stay in one place?'),
              opt('Đóng cửa sổ lại, vì kính cửa đã chặn bớt nắng rồi', 'Close the window, because the pane blocks the sunlight', 'Đóng cửa rồi mà trong phòng vẫn có vệt nắng. Nắng có đi qua kính cửa không?', 'With the window closed there is still a patch of sunlight in the room. Does sunlight pass through the pane?'),
              opt('Cứ để đó, vì không ai cầm kính hướng về Mặt Trời', 'Leave it there, because nobody is pointing it at the Sun', 'Nắng tự chiếu vào kính, đâu cần ai cầm.', 'Sunlight reaches the lens by itself; nobody has to hold it.')
            ] },
          { id: 'p9lf-a3', type: 'open', kind: 'real-world',
            prompt: T('Một thấu kính ghi f = 110 mm. Nhóm Bình đo ba lần, cả ba lần đều ra gần 130 mm. Con khuyên nhóm Bình kiểm tra những gì, và vì sao đo thêm lần thứ tư chưa chắc đã giúp được?', 'A lens is labelled f = 110 mm. Binh\'s group measures three times and always gets about 130 mm. What should they check, and why might a fourth trial not help?'),
            explain: T('Ba số gần nhau mà cùng lệch về một phía thì lỗi nằm ở cách đo. Lấy trung bình chỉ làm bớt những lần lệch lúc lên lúc xuống.', 'Three close results that are all off in the same direction point to the method. A mean only reduces errors that go up and down by chance.'),
            points: [
              T('So chiều cao ảnh với vật. Hai chiều cao khác nhau thì chưa phải vị trí đối xứng.', 'Compare the heights of image and object. If they differ, it is not the symmetrical position.'),
              T('Xem lại cách đọc thước: khoảng cách là hiệu của hai vạch.', 'Check how the ruler was read: a distance is the difference between two marks.'),
              T('Ba lần cùng lệch một phía nên đo thêm vẫn lệch như vậy.', 'All three are off in the same direction, so one more trial will be off too.')
            ],
            model: T('Trước hết đo lại chiều cao của vật và của ảnh. Hai chiều cao khác nhau thì phải dịch lại vật và màn. Sau đó xem đã lấy hiệu của hai vạch thước chưa. Ba lần cùng lệch một phía nên đo thêm vẫn lệch. Nếu mọi thứ đều đúng thì đo bằng cách hoán vị để xem nhãn có sai không.', 'First measure the heights of the object and the image again. If they differ, move the object and the screen. Then check that each distance is the difference between two marks. All three results are off in the same direction, so one more trial will be off too. If all is right, use the permutation method to test the label.') }
        ],
        mission: T('Con tìm một chiếc kính lúp. Buổi tối, mở một chữ F thật to màu trắng trên nền đen ở điện thoại. Đặt kính lúp giữa điện thoại và một tờ giấy trắng dựng đứng. Dịch cả hai ra xa đều nhau tới khi chữ trên giấy nét và cao bằng chữ trên điện thoại. Đo từ điện thoại tới giấy rồi chia 4. Chỉ làm trong phòng, không đem kính ra nắng, xong thì cất vào hộp.', 'Find a magnifying glass. In the evening, show a big white F on a black background on a phone. Put the magnifying glass between the phone and a sheet of white paper standing upright. Move both away equally until the letter on the paper is sharp and as high as the one on the phone. Measure from phone to paper and divide by 4. Do this indoors only, never take the lens into the sunlight, and put it back in its box.')
      },

      review: {
        cards: [
          { id: 'p9lf-r1', front: T('Vị trí đối xứng (Silbermann)', 'Symmetrical position (Silbermann)'), back: T('d = d\' = 2f; ảnh thật, ngược chiều, rõ nét và cao bằng vật (h\' = h).', 'd = d\' = 2f; sharp inverted real image matching object height (h\' = h).') },
          { id: 'p9lf-r2', front: T('Công thức đo tiêu cự đối xứng', 'Symmetrical focal length formula'), back: T('f = (d + d\') / 4. Đo 3 lần thì lấy trung bình của d và của d\' rồi mới thay vào.', 'f = (d + d\') / 4. With 3 trials, use the mean of d and the mean of d\'.') },
          { id: 'p9lf-r3', front: T('Vì sao phải đo lặp lại 3 lần?', 'Why repeat 3 trials?'), back: T('Để lấy trung bình của d và của d\', giúp giảm sai số ngẫu nhiên khi chỉnh nét và đọc thước.', 'Taking the mean of d and of d\' reduces random errors in focusing and ruler reading.') },
          { id: 'p9lf-r4', front: T('Phương pháp đối xứng hơn cách đo thẳng OF\' ở điểm nào?', 'What is better about the symmetrical method than measuring OF\' directly?'), back: T('Không cần tìm đúng chỗ của quang tâm O nằm trong lòng kính.', 'You do not need to find the optical centre O inside the glass.') },
          { id: 'p9lf-r5', front: T('Phương pháp hoán vị (Bessel, mở rộng)', 'Permutation method (Bessel)'), back: T('Cố định khoảng cách L > 4f, tìm 2 vị trí thấu kính cách nhau l: f = (L² − l²) / (4L).', 'Fix distance L > 4f, find 2 sharp lens positions l apart: f = (L² − l²) / (4L).') },
          { id: 'p9lf-r6', front: T('An toàn thực hành quang học', 'Optics lab safety'), back: T('Không nhìn Mặt Trời qua thấu kính, không gom nắng lên da hay giấy, không nhìn thẳng vào đèn. Cầm kính ở vành.', 'Never look at the Sun through a lens, never focus sunlight on skin or paper, do not stare into the lamp. Hold the lens by its rim.') }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
