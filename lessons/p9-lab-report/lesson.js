/* Lesson: p9-lab-report — Dụng cụ, hoá chất, viết và trình bày báo cáo khoa học (KHTN 9, bài mở đầu). */
/* v2: all measured numbers in this lesson are made up for practice (giả sử); means, points of graphs and light rays are worked out.
 * Sources (read 2026-12-25, search extracts only):
 * - Oil is for the 100x OBJECTIVE, because oil bends light almost like glass does and air does not: Florida State University,
 *   Molecular Expressions, "Immersion Media", https://micro.magnet.fsu.edu/primer/anatomy/immersion.html
 * - Silver nitrate solution is light sensitive: Flinn Scientific SDS 692, https://www.flinnsci.com/sds_692-silver-nitrate-solution-0.2-m-or-less/sds_692
 * - Laser light reflected by shiny surfaces: Georgia Tech laser pointer guide, https://s2.ehs.gatech.edu/sites/default/files/gt_laser_pointer_safety_guide.pdf
 * - Do not drop an odd value without a reason: University of Calgary, "Outliers in Data Sets", https://chem-textbook.ucalgary.ca/outliers-in-data-sets/ */
(function (root) {
  'use strict';

  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', AMBER = '#b45309', GREEN = '#15803d', RED = '#b91c1c', BLUE = '#0369a1', GREY = '#64748b', GLASS = '#0284c7';
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 22, weight: 700, fill: fill || INK }); }
  function n2(v) { return Math.round(v * 100) / 100; }
  function line(x1, y1, x2, y2, color, w, cls, dash) {
    return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + n2(x1) + '" y1="' + n2(y1) + '" x2="' + n2(x2) + '" y2="' + n2(y2) + '" stroke="' + color + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="6 5"' : '') + '/>';
  }
  function box(x, y, w, h, fill, stroke, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  function path(d, fill, stroke, w, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function dot(x, y, r, color, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + n2(x) + '" cy="' + n2(y) + '" r="' + r + '" fill="' + color + '"/>'; }
  function chute(x, y, w) {
    return line(x - w, y, x, y + 34, GREY, 1.5) + line(x + w, y, x, y + 34, GREY, 1.5) + line(x, y, x, y + 34, GREY, 1.5) +
      path('M' + (x - w) + ',' + y + ' A' + n2(w * 1.2) + ',' + n2(w * 1.2) + ' 0 0 1 ' + (x + w) + ',' + y + ' Z', '#fdba74', AMBER) + dot(x, y + 39, 6, '#334155');
  }
  /** A sheet of paper with grey lines of writing. */
  function sheet(x, y, w, h, rows) {
    var s = box(x, y, w, h, '#ffffff', '#64748b');
    for (var i = 0; i < rows; i++) s += line(x + 14, y + 24 + 20 * i, x + w - (i % 3 === 2 ? 44 : 14), y + 24 + 20 * i, '#94a3b8', 4);
    return s;
  }
  function flame(x, y) { return path('M' + x + ',' + (y - 34) + ' Q' + (x + 17) + ',' + (y - 10) + ' ' + x + ',' + y + ' Q' + (x - 17) + ',' + (y - 10) + ' ' + x + ',' + (y - 34) + ' Z', '#fdba74', '#ea580c'); }
  function burner(x, y) { return box(x - 26, y, 52, 24, '#dbeafe', '#475569') + box(x - 6, y - 9, 12, 9, '#94a3b8', '#475569') + flame(x, y - 11); }

  var picHook = card(chute(58, 74, 26) + chute(160, 88, 48) + line(16, 176, 224, 176, INK, 3) + S.arrow(58, 124, 58, 164, GREY) + S.arrow(160, 138, 160, 164, GREY) + sheet(250, 18, 130, 158, 1) + same(315, 128, '?', RED, 56), 192);

  /* ---------- tools ---------- */
  var picGauze = card(burner(110, 168) + line(40, 100, 40, 192, '#475569', 5) + line(180, 100, 180, 192, '#475569', 5) + line(28, 98, 192, 98, '#475569', 7, 'gauze') +
    box(74, 22, 72, 70, '#e0f2fe', GLASS) + '<rect x="77" y="46" width="66" height="43" fill="#7dd3fc"/>' + [54, 82, 138, 166].map(function (x) { return S.arrow(110 + (x - 110) * 0.35, 120, x, 107, '#ea580c', 3.5); }).join('') +
    lab(292, 92, 'Lưới tản nhiệt', 'Wire gauze') + S.arrow(222, 128, 200, 106, GREY, 4), 204);

  var picFunnel = card(path('M99,20 L99,29 A38,38 0 0 0 80,100 L100,124 L100,164 L110,164 L110,124 L130,100 A38,38 0 0 0 111,29 L111,20 Z', '#ffffff', GLASS) +
    '<polygon class="oil" points="70,64 140,64 141,80 69,80" fill="#fde047"/><polygon class="water" points="69,80 141,80 130,100 110,122 100,122 80,100" fill="#7dd3fc"/>' + line(86, 138, 124, 138, '#475569', 7) + box(97, 8, 16, 12, '#94a3b8', '#475569') +
    path('M250,90 A50,50 0 0 0 350,90 Z', '#ffffff', '#475569') + '<rect x="262" y="96" width="76" height="12" rx="6" fill="#7dd3fc"/>' + line(236, 146, 364, 146, '#475569', 5) + flame(300, 192) +
    [280, 300, 320].map(function (x) { return path('M' + x + ',76 Q' + (x + 10) + ',62 ' + x + ',50 Q' + (x - 10) + ',38 ' + x + ',26', 'none', '#94a3b8', 3); }).join('') +
    lab(106, 218, 'Phễu chiết', 'Separating funnel') + lab(300, 218, 'Bát sứ', 'Basin'), 254);

  function bottle(x, glass, liquid) { return box(x - 14, 40, 28, 18, '#475569', INK) + path('M' + (x - 14) + ',58 L' + (x - 14) + ',72 L' + (x - 34) + ',88 L' + (x - 34) + ',166 L' + (x + 34) + ',166 L' + (x + 34) + ',88 L' + (x + 14) + ',72 L' + (x + 14) + ',58 Z', glass, INK) + '<rect x="' + (x - 31) + '" y="104" width="62" height="59" fill="' + liquid + '"/>' + box(x - 24, 112, 48, 32, '#ffffff', INK); }
  var picBottle = card(bottle(128, '#f0f9ff', '#bae6fd') + bottle(312, '#78350f', '#451a03') + [94, 124, 154].map(function (y) { return S.arrow(24, y - 34, 86, y, '#ca8a04', 4) + S.arrow(214, y - 34, 268, y - 5, '#ca8a04', 4); }).join('') +
    lab(128, 196, 'Lọ trong', 'Clear glass') + lab(312, 196, 'Lọ tối màu', 'Dark glass'), 232);

  /* Light goes from air into glass (n = 1.5) at the middle of the flat face; angles from the normal, 50 degrees outside. */
  var IN = 50 * Math.PI / 180, OUT = Math.asin(Math.sin(IN) / 1.5), CX = 200, CY = 112, tick = '';
  for (var k = 0; k < 36; k++) { var g = k * Math.PI / 18; tick += line(CX + 88 * Math.cos(g), CY + 88 * Math.sin(g), CX + 96 * Math.cos(g), CY + 96 * Math.sin(g), GREY, k % 9 ? 1.5 : 3); }
  var picSemi = card('<circle cx="200" cy="112" r="97" fill="#ffffff" stroke="#64748b" stroke-width="2"/>' + tick + path('M200,56 A56,56 0 0 1 200,168 Z', '#bae6fd', GLASS) + line(110, 112, 290, 112, GREY, 1.5, 'normal', true) +
    line(CX - 130 * Math.cos(IN), CY - 130 * Math.sin(IN) * 0 - 130 * Math.sin(IN), CX, CY, RED, 3.5, 'in') + line(CX, CY, CX + 150 * Math.cos(OUT), CY + 150 * Math.sin(OUT), RED, 3.5, 'out'), 224);

  /** Galvanometer: five marks, one mark = 18 degrees; at = needle place in marks from 0. */
  function dial(x, y, r, at) {
    var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffffff" stroke="#334155" stroke-width="3"/>', a;
    for (var i = -3; i <= 3; i++) { a = i * 18 * Math.PI / 180; s += line(x + (r - 18) * Math.sin(a), y + 20 - (r - 6) * Math.cos(a) + 2, x + (r - 10) * Math.sin(a), y + 20 - (r + 4) * Math.cos(a), INK, i ? 2.5 : 5, 'mark'); }
    a = at * 18 * Math.PI / 180;
    return s + line(x, y + 20, x + (r - 20) * Math.sin(a), y + 20 - (r - 20) * Math.cos(a), RED, 4, 'needle') + dot(x, y + 20, 6, INK);
  }
  var picGalvano = card(dial(104, 82, 66, -2) + dial(296, 82, 66, 2) + S.arrow(60, 170, 148, 170, BLUE) + S.arrow(340, 170, 252, 170, BLUE) + lab(200, 206, 'dòng điện đổi chiều', 'current reversed', BLUE), 240);
  var picSwap = card(dial(200, 98, 82, 2) + same(200, 112, '0'), 192).replace(/<g class="bi-svg">[\s\S]*?<\/g>/, '');

  /** Multimeter; on = which sector the knob points at. */
  function meter(on) {
    var at = { V: [-52, 'V'], mA: [0, 'mA'], R: [52, 'Ω'] }, s = box(110, 10, 180, 214, '#fef9c3', '#475569') + box(130, 22, 140, 38, '#d9f99d', '#475569'), a = at[on][0] * Math.PI / 180;
    s += '<circle cx="200" cy="164" r="34" fill="#334155" stroke="#0f172a" stroke-width="2.5"/>' + line(200, 164, 200 + 30 * Math.sin(a), 164 - 30 * Math.cos(a), '#ffffff', 6, 'knob');
    return s + same(139, 134, 'V', BLUE) + same(200, 108, on === 'mA' ? '200 mA' : 'mA', GREEN) + same(261, 134, 'Ω', AMBER);
  }
  function battery(x, y) { return box(x, y, 54, 26, '#fdba74', INK) + '<rect x="' + (x + 54) + '" y="' + (y + 7) + '" width="6" height="12" fill="#0f172a"/>'; }
  var picMeter = card(meter('V'), 236);
  var picWrong = card(meter('mA') + battery(306, 50) + path('M150,224 L150,248 L386,248 L386,63 L368,63', 'none', RED, 3.5, 'lead') + path('M240,224 L240,236 L298,236 L298,63 L304,63', 'none', INK, 3.5, 'lead'), 262);

  /* Between the slide and the 100x objective: from glass (1.5) at 26 degrees into air the light bends to 41 degrees, into oil it goes straight on. */
  function objective(x, oil) {
    var t = 26 * Math.PI / 180, a = oil ? t : Math.asin(1.5 * Math.sin(t)), s = path('M' + (x - 50) + ',14 L' + (x + 50) + ',14 L' + (x + 34) + ',78 L' + (x - 34) + ',78 Z', '#cbd5e1', '#475569');
    if (oil) s += path('M' + (x - 34) + ',80 L' + (x + 34) + ',80 L' + (x + 44) + ',116 L' + (x - 44) + ',116 Z', '#fde68a', AMBER, 1.5);
    s += '<rect x="' + (x - 80) + '" y="118" width="160" height="26" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>' + dot(x, 144, 5, '#6d28d9');
    return s + [-1, 1].map(function (d) { var x1 = x + d * 26 * Math.tan(t); return line(x, 144, x1, 118, '#dc2626', 3, 'glass') + line(x1, 118, x1 + d * 38 * Math.tan(a), 80, '#dc2626', 3, 'after'); }).join('');
  }
  var picOil = card(objective(102, false) + objective(298, true) + lab(102, 176, 'Không dầu', 'No oil') + lab(298, 176, 'Có dầu soi', 'With oil', AMBER), 212);

  /* ---------- report ---------- */
  var NAMES = [['Tiêu đề', 'Title'], ['Tóm tắt', 'Abstract'], ['Giới thiệu', 'Introduction'], ['Phương pháp', 'Methods'], ['Kết quả', 'Results'], ['Thảo luận', 'Discussion'], ['Kết luận', 'Conclusion'], ['Tài liệu', 'References']];
  var FILL = ['#f1f5f9', '#f1f5f9', '#e0e7ff', '#ffedd5', '#cffafe', '#fef9c3', '#dcfce7', '#f1f5f9'];
  var picEight = card(NAMES.map(function (n, i) { var x = 8 + 196 * Math.floor(i / 4), y = 8 + 63 * (i % 4); return box(x, y, 188, 57, FILL[i], '#94a3b8') + same(x + 16, y + 27, String(i + 1), GREY) + lab(x + 30, y + 27, n[0], n[1], INK, 'start'); }).join(''), 264);

  /* Three measured sizes; the conclusion only covers the shaded part. 7 units for 1 cm, 60 units for 1 s. */
  function px(c) { return 40 + 6 * c; }
  function py(s) { return 190 - 60 * s; }
  var picRange = card('<rect class="known" x="' + px(20) + '" y="24" width="' + (px(40) - px(20)) + '" height="166" fill="#dcfce7"/>' + line(40, 16, 40, 190, INK, 3) + line(40, 190, 386, 190, INK, 3) +
    [[20, 1.3], [30, 1.8], [40, 2.4]].map(function (p) { return dot(px(p[0]), py(p[1]), 7, BLUE, 'point'); }).join('') + same(100, 122, '?', RED, 40) + same(334, 122, '?', RED, 40) + lab(220, 218, 'phần đã đo', 'measured part', GREEN), 254);

  /* 2.0, 2.3 and 2.4 s: 500 units for 1 s. */
  function tx(s) { return 60 + 500 * (s - 1.9); }
  var picMean = card(line(30, 70, 370, 70, GREY, 3) + [2.0, 2.3, 2.4].map(function (v) { return dot(tx(v), 70, 8, BLUE, 'trial'); }).join('') + line(tx(6.7 / 3), 36, tx(6.7 / 3), 104, GREEN, 5, 'mean') +
    lab(tx(2.0), 26, '2,0', '2.0', BLUE) + lab(tx(2.4) + 8, 26, '2,4', '2.4', BLUE) + lab(tx(2.3) + 14, 112, '2,3', '2.3', BLUE) + lab(tx(6.7 / 3) - 16, 162, 'ghi 2,2 giây', 'write 2.2 s', GREEN), 198);

  function person(x, y, color) { return dot(x, y, 11, color) + path('M' + (x - 16) + ',' + (y + 46) + ' L' + (x - 12) + ',' + (y + 16) + ' L' + (x + 12) + ',' + (y + 16) + ' L' + (x + 16) + ',' + (y + 46) + ' Z', color, color); }
  function bars(x, y) { return [18, 34, 26].map(function (v, i) { return '<rect x="' + (x + 18 * i) + '" y="' + (y - v) + '" width="12" height="' + v + '" fill="#0284c7"/>'; }).join(''); }
  var picShow = card(box(62, 14, 116, 74, '#ffffff', INK) + bars(94, 76) + person(34, 66, AMBER) + [60, 100, 140].map(function (x) { return person(x, 120, GREY); }).join('') +
    box(236, 14, 100, 140, '#ffffff', INK) + line(248, 30, 324, 30, INK, 6) + bars(260, 84) + line(248, 102, 324, 102, '#94a3b8', 4) + line(248, 118, 324, 118, '#94a3b8', 4) + line(248, 134, 300, 134, '#94a3b8', 4) + person(362, 108, GREY) +
    lab(100, 198, 'Trình chiếu', 'Slideshow') + lab(292, 198, 'Treo tường', 'Wall poster'), 234);

  var picMethod = card(chute(110, 60, 40) + line(24, 178, 230, 178, INK, 3) + line(200, 60, 200, 176, BLUE, 3, 'high') + line(192, 60, 208, 60, BLUE, 3) + same(230, 128, '2 m', BLUE) +
    '<circle cx="326" cy="92" r="44" fill="#ffffff" stroke="#334155" stroke-width="5"/>' + box(318, 28, 16, 14, '#334155', INK) + line(326, 92, 326, 62, RED, 4) + line(326, 92, 346, 102, INK, 4) + same(326, 174, '× 3', AMBER), 192);

  /* p5: the table says 52, 45, 40, 37 degrees; the point at 5 min was put at 50. 15 units for 1 min, 6 units for 1 degree. */
  function cx(m) { return 74 + 18 * m; }
  function cy(c) { return 182 - 7 * (c - 35); }
  var picCool = card([35, 40, 45, 50, 55].map(function (c) { return line(74, cy(c), 356, cy(c), '#cbd5e1', 1.5, 'level') + same(44, cy(c) + 8, String(c)); }).join('') + line(74, 34, 74, 182, INK, 3) + line(74, 182, 356, 182, INK, 3) +
    [0, 5, 10, 15].map(function (m) { return line(cx(m), 177, cx(m), 187, INK, 3) + same(cx(m), 211, String(m)); }).join('') + [[0, 52], [5, 50], [10, 40], [15, 37]].map(function (p) { return dot(cx(p[0]), cy(p[1]), 7.5, BLUE, 'point'); }).join('') +
    lab(84, 244, 'dọc: °C', 'up: °C', GREY) + lab(290, 244, 'ngang: phút', 'across: min', GREY), 278);

  /* k1: the warning triangle on a laser, and the laser pointing at the glass. No reflected ray is drawn. */
  var rays = ''; for (k = 0; k < 8; k++) rays += line(76 + 9 * Math.cos(k * Math.PI / 4), 88 + 9 * Math.sin(k * Math.PI / 4), 76 + 22 * Math.cos(k * Math.PI / 4), 88 + 22 * Math.sin(k * Math.PI / 4), INK, 3);
  var picLaser = card('<polygon points="76,20 140,128 12,128" fill="#facc15" stroke="#0f172a" stroke-width="6"/>' + rays + dot(76, 88, 6, INK) + line(76, 88, 112, 88, INK, 3) + box(172, 86, 60, 22, '#334155', INK) + line(232, 97, 316, 97, RED, 4, 'beam') + path('M316,49 A48,48 0 0 1 316,145 Z', '#bae6fd', GLASS), 160);

  var picSummary = card(same(52, 98, '?', RED, 64) + chute(150, 56, 32) + '<circle cx="150" cy="122" r="16" fill="#ffffff" stroke="#334155" stroke-width="3.5"/>' + line(150, 122, 150, 112, RED, 3) +
    box(204, 50, 66, 80, '#ffffff', INK) + [70, 90, 110].map(function (y) { return line(204, y, 270, y, GREY, 2); }).join('') + line(237, 50, 237, 130, GREY, 2) + sheet(304, 40, 72, 96, 4) +
    S.arrow(80, 88, 106, 88) + S.arrow(180, 100, 198, 100) + S.arrow(276, 88, 298, 88) + lab(52, 166, 'Hỏi', 'Ask') + lab(150, 166, 'Đo', 'Measure') + lab(238, 166, 'Ghi', 'Record') + lab(336, 166, 'Kết luận', 'Conclude'), 202);

  function T(vi, en) { function keep(s) { return s.replace(/(\d) (cm|m|mA|V|°C)(?![\wÀ-ỹ])/g, '$1\u00a0$2'); } return { vi: keep(vi), en: keep(en) }; }
  function opt(vi, en, fvi, fen, ok) { var o = { text: T(vi, en) }; if (ok) o.correct = true; o.feedback = T(fvi, fen); return o; }
  function step(vi, en, svg, avi, aen) { return { text: T(vi, en), svg: svg, alt: T(avi, aen) }; }

  KL.registerLesson({
    id: 'p9-lab-report',
    version: 2,
    minutes: 25,
    summary: T('Chọn dụng cụ nào cho đúng việc, giữ hoá chất ra sao, và viết báo cáo thế nào để người khác tin và làm lại được?', 'Which tool fits the job, how are chemicals kept, and how do you write a report that others can trust and repeat?'),
    terms: [
      { vi: 'điện kế', en: 'galvanometer' },
      { vi: 'phễu chiết', en: 'separating funnel' },
      { vi: 'lưới tản nhiệt', en: 'wire gauze' },
      { vi: 'báo cáo treo tường', en: 'wall poster' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'KHTN EduTech', verified: '2026-12-17', title: { vi: 'Dụng cụ, hoá chất, thuyết trình', en: 'Lab tools and presenting' }, url: 'https://www.youtube.com/watch?v=AoHI_9czRVc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Nhận biết dụng cụ, hoá chất', en: 'Identifying lab equipment' }, url: 'https://www.youtube.com/watch?v=mTN7ijVi8GQ' },
      { kind: 'video', lang: 'vi', source: 'Khoa học tự nhiên - KNTT', verified: '2026-12-17', title: { vi: 'Thuyết trình một vấn đề khoa học', en: 'Presenting a science topic' }, url: 'https://www.youtube.com/watch?v=6cMcUsoyaF4' },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Dụng cụ và an toàn phòng thí nghiệm (tiếng Anh)', en: 'Middle school science lab equipment and safety' },
        url: 'https://www.youtube.com/results?search_query=middle+school+science+lab+equipment+and+safety+rules'
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Viết báo cáo và làm poster khoa học (tiếng Anh)', en: 'How to write a scientific report and poster' },
        url: 'https://www.youtube.com/results?search_query=how+to+write+a+scientific+lab+report+and+science+poster'
      }
    ],
    steps: {
      hook: {
        scenario: T('Nhóm Nam thả dù giấy to và nhỏ, rồi nộp báo cáo chỉ có một câu: “Dù giấy to rơi lâu hơn dù nhỏ.” Các bạn lớp bên đọc xong vẫn chưa tin.', 'Nam\'s group dropped big and small paper parachutes. Their whole report is one sentence: “The big parachute takes longer to fall than the small one.” The class next door reads it and is not convinced.'),
        prompt: T('Để các bạn ấy tin, báo cáo cần thêm điều gì nhất?', 'What does the report need most to convince them?'),
        figure: { svg: picHook, alt: T('Hai chiếc dù giấy to và nhỏ đang rơi. Bên cạnh là tờ báo cáo chỉ có một dòng chữ.', 'A big and a small paper parachute are falling. Beside them is a report with one line of writing.') },
        options: [
          { text: T('Cách thả, cách đo và các số đo được', 'How they did it and what they measured') },
          { text: T('Lời giải thích về sức cản của không khí', 'An explanation about air resistance') },
          { text: T('Chữ kí của cả nhóm và của cô giáo', 'Signatures of the group and the teacher') }
        ],
        answer: 0,
        reveal: T('Lời giải thích nghe hay vẫn chưa phải bằng chứng. Khi biết nhóm thả từ đâu, thả mấy lần và mỗi lần rơi mấy giây, lớp bên có thể tự thả lại xem có ra giống vậy không. Khoa học tin nhau nhờ chỗ làm lại được.', 'A good explanation is not evidence yet. If the class next door knows where the drops started, how many there were and how long each took, they can try it themselves. In science, trust comes from being able to repeat the work.')
      },

      explore: {
        intro: T('Nhóm Nam viết lại báo cáo (các số đo là giả sử). Có hai phần, bấm nút để đổi phần. Con đoán trước, kết quả hiện ra sau. Mỗi câu chỉ tính lần đoán đầu tiên.', 'Nam\'s group rewrites the report (the measurements are made up). There are two parts; use the buttons to switch. Guess first, then the result appears. Only the first guess of each case counts.'),
        widget: 'p9-lab-report/report-order',
        tasks: [
          { id: 'p9lr-t1', auto: true, text: T('Phần **Câu này ở mục nào**: xếp đúng mục ngay lần đầu cho 4 câu.', 'Part **Which section**: choose the right section the first time for 4 sentences.') },
          { id: 'p9lr-t2', auto: true, text: T('Phần **Soát bản nháp**: chọn đúng ngay lần đầu ở 4 câu.', 'Part **Check the draft**: choose right the first time in 4 cases.') },
          { id: 'p9lr-t3', text: T('Con nói bằng lời của mình: vì sao mục Phương pháp đứng trước mục Kết quả?', 'Say in your own words why Methods comes before Results.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', items: [
            step('Đun cốc thuỷ tinh thì lót lưới tản nhiệt. Lưới trải nhiệt ra khắp đáy cốc, vì thuỷ tinh nóng lệch chỗ dễ nứt.', 'Put wire gauze under a glass beaker when heating. It spreads the heat, because unevenly heated glass cracks easily.', picGauze, 'Cốc nước đặt trên lưới, đèn cồn ở dưới, hơi nóng toả ra khắp mặt lưới.', 'A beaker stands on wire gauze above a burner; heat spreads across the gauze.'),
            step('Phễu chiết tách hai chất lỏng không tan vào nhau. Bát sứ chịu được lửa, dùng để đun cho nước bay hơi.', 'A separating funnel splits two liquids that do not mix. A porcelain basin stands the flame and is used to boil water away.', picFunnel, 'Phễu chiết có hai lớp chất lỏng, khoá ở dưới. Bát sứ trên lửa đang bốc hơi.', 'A separating funnel with two liquid layers and a tap; a basin over a flame with steam rising.'),
            step('Lọ nào cũng có nắp và nhãn. KMnO₄ và AgNO₃ bị ánh sáng phân huỷ dần, nên đựng trong lọ tối màu.', 'Every bottle has a lid and a label. Light slowly breaks down KMnO₄ and AgNO₃, so they are kept in dark glass.', picBottle, 'Ánh sáng đi vào lọ trong nhưng bị lọ tối màu chặn lại.', 'Light enters the clear bottle but is stopped by the dark one.')
          ] },
          { type: 'callout', kind: 'warning', text: T('Không chiếu laser vào mắt. Đọc nhãn trước khi lấy, không nếm, không tự trộn hoá chất. H₂SO₄ đặc và đèn cồn chỉ thầy cô dùng.', 'Never shine a laser into eyes. Read the label first; never taste or mix chemicals yourself. Only the teacher uses concentrated H₂SO₄ and the burner.') },
          { type: 'check', question: {
            id: 'p9lr-c1', type: 'mcq', kind: 'explain',
            prompt: T('Phòng thí nghiệm hết lọ tối màu. Cô phải để tạm dung dịch AgNO₃ trong lọ thuỷ tinh trong suốt, có nắp và nhãn. Cô nên làm thêm gì?', 'The lab has run out of dark bottles. The teacher must keep AgNO₃ solution in a clear glass bottle with a lid and label for now. What else should be done?'),
            explain: T('Lọ tối màu chỉ có một việc là chặn ánh sáng. Thứ gì chặn được ánh sáng thì tạm thay được nó.', 'Dark glass has one job: to stop light. Anything that stops light can stand in for it.'),
            options: [
              opt('Bọc lọ bằng giấy đen, cất vào tủ kín', 'Wrap it in black paper, shut it in a cupboard', 'Giấy đen và cánh tủ chặn ánh sáng thay cho thuỷ tinh tối.', 'The paper and the cupboard door stop the light instead of dark glass.', true),
              opt('Đặt lọ cạnh cửa sổ cho thoáng và dễ thấy', 'Stand it by the window, airy and easy to see', 'Con nghĩ xem chỗ cạnh cửa sổ có nhiều thứ gì mà AgNO₃ kị.', 'What is there plenty of by a window that is bad for AgNO₃?'),
              opt('Mở hé nắp để hơi trong lọ thoát ra ngoài', 'Leave the lid ajar so that vapour can escape', 'Mở nắp thì nước bay hơi, bụi rơi vào. Thứ làm hỏng AgNO₃ vẫn còn đó.', 'With the lid open, water evaporates and dust falls in. What spoils AgNO₃ is still there.'),
              opt('Đổ thêm nước cho dung dịch thật loãng', 'Add water to make the solution very weak', 'Loãng ra thì sai nồng độ ghi trên nhãn, mà chất vẫn bị phân huỷ.', 'Then the strength on the label is wrong, and the substance still breaks down.')
            ]
          } },
          { type: 'chain', items: [
            step('Bản bán trụ là nửa khối trụ thuỷ tinh. Bảng chia độ nằm dưới cho con đọc góc tới và góc khúc xạ.', 'The semicircular block is half a glass cylinder. The scale under it lets you read the angles of incidence and refraction.', picSemi, 'Tia sáng đi tới tâm mặt phẳng của bản bán trụ rồi đổi hướng trong thuỷ tinh, bên dưới là bảng chia độ.', 'A ray reaches the centre of the flat face and changes direction in the glass, on top of a round scale.'),
            step('Điện kế phát hiện dòng điện rất nhỏ. Vạch 0 nằm giữa để kim lệch được cả hai phía, tuỳ chiều dòng điện.', 'A galvanometer detects very small currents. Zero is in the middle so the needle can move either way, depending on the current\'s direction.', picGalvano, 'Hai điện kế có kim lệch về hai phía khác nhau khi dòng điện ngược chiều nhau.', 'Two galvanometers with needles on opposite sides for opposite currents.'),
            step('Đồng hồ đa năng đo được nhiều đại lượng. Con xoay núm tới đúng đại lượng và thang đo rồi mới chạm que.', 'A multimeter measures several quantities. Turn the knob to the right quantity and range before touching with the probes.', picMeter, 'Đồng hồ đa năng có núm xoay giữa ba vùng V, mA và Ω.', 'A multimeter with a knob between three areas: V, mA and Ω.'),
            step('Vật kính 100x nằm sát tiêu bản. Nhỏ dầu soi vào khe thì ánh sáng ít bị bẻ lệch hơn, ảnh rõ hơn.', 'The 100x objective sits very close to the slide. Immersion oil in the gap bends the light less, so the image is clearer.', picOil, 'Không dầu, ánh sáng ra khỏi thuỷ tinh bị lệch ra ngoài. Có dầu, ánh sáng đi thẳng vào vật kính.', 'Without oil, light bends away as it leaves the glass. With oil, it goes straight into the objective.')
          ] },
          { type: 'check', question: {
            id: 'p9lr-c2', type: 'mcq', kind: 'predict',
            figure: { svg: picSwap, alt: T('Mặt điện kế, kim đang lệch sang phải 2 vạch so với vạch 0 ở giữa.', 'A galvanometer dial; the needle is 2 marks to the right of the zero in the middle.') },
            prompt: T('Kim điện kế đang lệch sang phải 2 vạch. Con tháo hai đầu dây ở điện kế, đổi chỗ cho nhau rồi làm lại y hệt. Kim sẽ thế nào?', 'The needle is 2 marks to the right. You take off the two wires at the galvanometer, swap them and repeat everything. What will the needle do?'),
            explain: T('Đổi chỗ hai đầu dây thì dòng điện đi qua điện kế theo chiều ngược lại. Dòng vẫn mạnh như cũ nên kim lệch nhiều như cũ, chỉ khác phía.', 'With the wires swapped, the current goes through the galvanometer the other way. It is just as strong, so the needle moves just as far, to the other side.'),
            options: [
              opt('Lệch sang trái khoảng 2 vạch', 'It moves about 2 marks left', 'Chiều đổi, độ mạnh giữ nguyên.', 'The direction changes, the strength does not.', true),
              opt('Vẫn lệch sang phải 2 vạch', 'It still moves 2 marks right', 'Con lấy tay lần theo dòng điện: lúc trước đi vào chốt nào, giờ đi vào chốt nào?', 'Follow the current with your finger: which terminal did it enter before, and which now?'),
              opt('Đứng yên ở vạch 0', 'It stays at the 0 mark', 'Kim đứng ở 0 khi không có dòng điện. Mạch của con vẫn kín mà.', 'The needle rests at 0 when no current flows. Your circuit is still closed.'),
              opt('Lệch sang phải tới 4 vạch', 'It moves as far as 4 marks right', 'Muốn kim lệch gấp đôi thì dòng điện phải mạnh lên. Đổi dây có làm vậy không?', 'To move twice as far, the current must be stronger. Does swapping wires do that?')
            ]
          } },
          { type: 'chain', items: [
            step('Tám mục đi theo mạch kể: nhóm muốn biết gì, làm thế nào, đo được gì, hiểu ra sao.', 'The eight sections tell a story: what you wanted to know, what you did, what you measured, what it means.', picEight, 'Tám mục của báo cáo: Tiêu đề, Tóm tắt, Giới thiệu, Phương pháp, Kết quả, Thảo luận, Kết luận, Tài liệu tham khảo.', 'Eight sections: Title, Abstract, Introduction, Methods, Results, Discussion, Conclusion, References.'),
            step('Đo nhiều lần rồi lấy trung bình. Đồng hồ đọc tới phần mười giây thì trung bình cũng làm tròn tới phần mười.', 'Measure several times and take the mean. If the timer reads tenths of a second, round the mean to tenths too.', picMean, 'Ba lần đo 2,0; 2,3 và 2,4 giây trên một trục. Trung bình ghi là 2,2 giây.', 'Three trials, 2.0, 2.3 and 2.4 s, on a line. The mean is written as 2.2 s.'),
            step('Kết quả là điều đo được. Kết luận trả lời câu hỏi lúc đầu, và chỉ nói trong khoảng đã đo.', 'Results are what you measured. The conclusion answers the first question, and only for the range you measured.', picRange, 'Ba điểm đo nằm trong vùng tô xanh. Hai bên ngoài vùng đó là dấu hỏi.', 'Three measured points lie in a green band. On both sides of the band there are question marks.'),
            step('Trình chiếu đi cùng người nói, mỗi trang một ý. Báo cáo treo tường khổ A0 hoặc A1 để người xem tự đọc.', 'Slides go with a speaker, one idea on each. An A0 or A1 wall poster is for people to read by themselves.', picShow, 'Bên trái, một bạn nói cạnh màn chiếu trước nhiều người. Bên phải, một người tự xem báo cáo treo tường.', 'Left, a pupil speaks beside a screen to an audience. Right, one person reads a wall poster.')
          ] },
          { type: 'callout', kind: 'myth', text: T('**“Số nào lệch hẳn thì xoá cho đẹp bảng.”** Đừng xoá. Con khoanh lại, ghi lí do rồi đo thêm, vì số lạ có khi báo một điều mới.', '**“Erase a number that does not fit.”** Do not. Circle it, write down why, and measure again: an odd number may be telling you something new.') },
          { type: 'callout', kind: 'myth', text: T('**“Đo ra khác điều mình đoán là thí nghiệm hỏng.”** Không phải. Đoán sai mà ghi thật thì cả nhóm vẫn biết thêm một điều.', '**“If the result is not what we guessed, the experiment failed.”** Not so. An honest report of a wrong guess still teaches everyone something.') }
        ]
      },

      summary: {
        links: [
          { lesson: 'p6-intro-safety', note: T('Ở lớp 6 con đã học quy tắc an toàn trong phòng thực hành. Giờ thực hành lớp 9 vẫn theo đúng các quy tắc đó.', 'In grade 6 you learned the lab safety rules. Grade 9 practicals still follow the same rules.') }
        ],
        figure: { svg: picSummary, alt: T('Mạch của một báo cáo: hỏi, đo, ghi, rồi kết luận.', 'The path of a report: ask, measure, record, conclude.') },
        keyPoints: [
          { text: T('Chọn dụng cụ theo việc cần làm, đặt đúng thang rồi mới đo.', 'Pick the tool for the job and set the range before measuring.'), svg: picMeter, alt: T('Núm đồng hồ đa năng đang ở vùng V.', 'The multimeter knob is at V.') },
          { text: T('Đọc nhãn trước khi lấy. Chất kị ánh sáng cất trong lọ tối.', 'Read labels first. Keep light-sensitive chemicals in dark bottles.'), svg: picBottle, alt: T('Hai lọ có nhãn, một lọ trong và một lọ tối màu.', 'Two labelled bottles, one clear and one dark.') },
          { text: T('Ghi cách làm đủ rõ để người khác làm lại được.', 'Describe your method clearly enough for others to repeat it.'), svg: picMethod, alt: T('Dù giấy thả từ độ cao 2 m, bấm giờ, làm 3 lần.', 'A parachute dropped from 2 m, timed, 3 times.') },
          { text: T('Kết luận trả lời câu hỏi, chỉ trong khoảng đã đo.', 'The conclusion answers the question, only within the measured range.'), svg: picRange, alt: T('Ba điểm đo và vùng đã đo được tô xanh.', 'Three points and the measured range in green.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p9lr-p1', type: 'mcq', kind: 'explain',
            prompt: T('Thầy vừa đun xong một cốc thuỷ tinh, đáy cốc còn rất nóng. Đặt cốc xuống đâu thì khó nứt nhất?', 'The teacher has just heated a glass beaker and its bottom is still very hot. Where should it be put down so that it is least likely to crack?'),
            explain: T('Chạm vào vật lạnh hoặc ướt, đáy cốc co lại ngay còn phần trên chưa kịp co, thế là nứt. Tấm lót khô dẫn nhiệt kém nên cốc nguội từ từ.', 'When it touches something cold or wet, the bottom shrinks at once while the rest has not, and the glass cracks. A dry mat conducts heat poorly, so the beaker cools slowly.'),
            options: [
              opt('Trên tấm lót khô cách nhiệt', 'On a dry heat-proof mat', 'Cốc nguội từ từ và đều.', 'The beaker cools slowly and evenly.', true),
              opt('Trên mặt bàn đá đang lạnh', 'On a cold stone table top', 'Đá lạnh hút nhiệt rất nhanh. Đáy cốc co lại trước, phần trên thì sao?', 'Cold stone takes heat away fast. The bottom shrinks first; what about the rest?'),
              opt('Trong chậu nước mát', 'In a bowl of cool water', 'Phần chạm nước nguội đột ngột. Con nhớ lại điều gì làm thuỷ tinh dễ nứt.', 'The part touching water cools suddenly. Remember what makes glass crack.'),
              opt('Trên chiếc khăn vải ướt', 'On a wet cloth', 'Khăn ướt trông mềm nhưng nước trong khăn làm nguội rất nhanh.', 'A wet cloth looks soft, but the water in it cools things very quickly.')
            ]
          },
          {
            id: 'p9lr-p2', type: 'mcq', kind: 'find-error',
            prompt: T('An muốn đo hiệu điện thế của một viên pin 1,5 V. Bạn để núm như hình rồi chạm hai que đo vào hai cực pin. An sai ở đâu?', 'An wants to measure the voltage of a 1.5 V battery. An leaves the knob as in the picture and touches the two ends with the probes. What is the mistake?'),
            figure: { svg: picWrong, alt: T('Đồng hồ đa năng có núm chỉ vào 200 mA, hai que đo nối với hai cực của viên pin.', 'A multimeter with its knob at 200 mA; the two probes touch the two ends of a battery.') },
            explain: T('mA là đơn vị của cường độ dòng điện, còn hiệu điện thế đo bằng V. Để thang mA mà nối thẳng vào hai cực thì gần như nối tắt pin, đồng hồ dễ đứt cầu chì.', 'mA is a unit of current; voltage is measured in V. On the mA range, joining the two ends directly almost short-circuits the battery and can blow the meter\'s fuse.'),
            options: [
              opt('Núm đang ở thang đo dòng điện', 'The knob is on a current range', 'Phải xoay về vùng V, thang lớn hơn 1,5 V, trước khi chạm que.', 'Turn it to V, on a range above 1.5 V, before touching with the probes.', true),
              opt('Pin 1,5 V yếu quá, đồng hồ không đo nổi', 'A 1.5 V battery is too weak for the meter', 'Đồng hồ đa năng đo được cả những hiệu điện thế nhỏ hơn 1,5 V nhiều.', 'A multimeter can measure voltages far below 1.5 V.'),
              opt('Hai que đo phải chạm vào cùng một cực', 'Both probes must touch the same end', 'Hiệu điện thế là giữa hai điểm khác nhau. Chạm cùng một chỗ thì được số mấy?', 'A voltage is between two different points. What would you read at a single point?'),
              opt('Phải mắc thêm bóng đèn vào giữa', 'A bulb must be connected in between', 'Muốn biết hiệu điện thế của riêng viên pin thì không cần bóng đèn. Con nhìn lại hình.', 'You do not need a bulb to find the voltage of the battery alone. Look at the picture again.')
            ]
          },
          {
            id: 'p9lr-p3', type: 'mcq', kind: 'what-if',
            prompt: T('Mục Phương pháp viết: “Thả đá viên vào cốc nước, bấm giờ tới khi tan hết.” Nhóm khác làm theo lại ra số khác hẳn. Nếu được thêm một ý, nên thêm ý nào?', 'The Methods section says: “Drop ice cubes into a glass of water and time until they melt.” Another group follows it and gets very different numbers. If you could add one thing, what should it be?'),
            explain: T('Nước nhiều hay ít, ấm hay mát, viên đá to hay nhỏ đều làm thời gian tan thay đổi. Không ghi ra thì mỗi nhóm tự chọn một kiểu.', 'More or less water, warmer or cooler, bigger or smaller cubes: all change the melting time. If they are not written down, each group picks its own.'),
            options: [
              opt('Lượng nước, nhiệt độ nước và cỡ viên đá', 'How much water, how warm, and the cube size', 'Nhóm sau biết phải giữ những gì cho giống.', 'The next group knows what to keep the same.', true),
              opt('Thời gian tan trung bình mà nhóm đã đo', 'The mean melting time the group measured', 'Biết trước con số cũng không giúp nhóm kia chuẩn bị cốc nước giống con.', 'Knowing the number does not help the others set up the same glass.'),
              opt('Lí do nhóm chọn tìm hiểu đá viên', 'The reason the group chose to study ice cubes', 'Ý này hợp với phần Giới thiệu. Người làm lại có pha được cốc nước từ nó không?', 'That fits the Introduction. Can someone set up the glass from it?'),
              opt('Lời khuyên là phải bấm giờ thật cẩn thận', 'Advice to use the stopwatch very carefully', 'Bấm giờ khéo thì lệch nhau chút ít. Ở đây hai nhóm lệch nhau hẳn.', 'Careful timing removes small gaps. Here the two groups are far apart.')
            ]
          },
          {
            id: 'p9lr-p4', type: 'mcq', kind: 'predict',
            prompt: T('Kính hiển vi đang lắp thị kính 10x và vật kính 10x, nên ảnh to gấp 100 lần. Có cần nhỏ dầu soi lên tiêu bản không?', 'A microscope has a 10x eyepiece and a 10x objective, so the image is 100 times bigger. Is immersion oil needed on the slide?'),
            explain: T('Lấy số trên thị kính nhân số trên vật kính: 10 × 10 = 100 lần. Dầu soi chỉ dành cho vật kính có ghi 100x, lúc ấy với thị kính 10x thì ảnh to gấp 1 000 lần.', 'Multiply eyepiece by objective: 10 × 10 = 100 times. Oil is only for the objective marked 100x; with a 10x eyepiece that gives 1,000 times.'),
            options: [
              opt('Không, vật kính đang dùng chỉ là 10x', 'No, the objective in use is only 10x', 'Cần dầu hay không là xem số ghi trên vật kính.', 'What matters is the number on the objective.', true),
              opt('Có, vì ảnh đã được phóng to 100 lần', 'Yes, the image is already 100 times bigger', 'Số 100 này do hai kính nhân với nhau. Trên từng kính ghi số mấy?', 'This 100 comes from two lenses multiplied. What is written on each one?'),
              opt('Có, vật kính nào cũng phải có dầu', 'Yes, every objective needs oil', 'Vật kính nhỏ đứng cách tiêu bản khá xa, giọt dầu không với tới.', 'A low-power objective sits well above the slide; a drop would not reach it.'),
              opt('Không, dầu soi chỉ để nhuộm màu mẫu', 'No, oil is only used to stain the sample', 'Dầu soi trong suốt, không tô màu được cho thứ gì.', 'Immersion oil is clear and cannot colour anything.')
            ]
          },
          {
            id: 'p9lr-p5', type: 'mcq', kind: 'find-error',
            prompt: T('Bảng đo cốc nước ấm để nguội: phút 0 là 52 °C, phút 5 là 45 °C, phút 10 là 40 °C, phút 15 là 37 °C. Trước khi dán đồ thị lên báo cáo, phải sửa điểm nào?', 'A cup of warm water cools: 52 °C at 0 min, 45 °C at 5 min, 40 °C at 10 min, 37 °C at 15 min. Which point must be fixed before the graph goes into the report?'),
            figure: { svg: picCool, alt: T('Đồ thị nhiệt độ theo thời gian có bốn điểm ở phút 0, 5, 10 và 15.', 'A graph of temperature against time with four points at 0, 5, 10 and 15 minutes.') },
            explain: T('Điểm ở phút 5 nằm ngang vạch 50, trong khi bảng ghi 45. Dán đồ thị vào báo cáo thì phải dò lại từng điểm với bảng.', 'The point at 5 min is level with 50, but the table says 45. Check every point against the table before a graph goes into a report.'),
            options: [
              opt('Điểm ở phút 5', 'The point at 5 min', 'Điểm này lệch bảng tới 5 °C.', 'It is 5 °C away from the table.', true),
              opt('Điểm ở phút 0', 'The point at 0 min', 'Con dóng ngang sang trục: điểm này cao hơn vạch 50 một chút. Bảng ghi bao nhiêu?', 'Go straight across to the axis: it is a little above 50. What does the table say?'),
              opt('Điểm ở phút 10', 'The point at 10 min', 'Dóng ngang sang trục rồi so với số trong bảng. Hai số có khác nhau không?', 'Go across to the axis and compare with the table. Do the two numbers differ?'),
              opt('Điểm ở phút 15', 'The point at 15 min', 'Điểm này nằm giữa vạch 35 và 40. Con so lại với bảng.', 'This point is between 35 and 40. Compare it with the table.')
            ]
          },
          {
            id: 'p9lr-p6', type: 'mcq', kind: 'explain',
            prompt: T('Nhóm trồng đậu ở chậu sáng và chậu tối. Cả bốn câu dưới đây đang nằm trong mục Kết quả. Câu nào phải chuyển sang mục Thảo luận?', 'A group grew beans in a bright pot and a dark pot. All four sentences below are now in Results. Which one must move to Discussion?'),
            explain: T('Ba câu kia đếm được, đo được hoặc lấy hai số đo trừ nhau (14,2 − 9,1 = 5,1). Câu còn lại nêu nguyên nhân, mà nguyên nhân thì thước không đo ra.', 'The other three are counted, measured, or one measurement minus another (14.2 − 9.1 = 5.1). The remaining one gives a cause, and no ruler measures a cause.'),
            options: [
              opt('Thiếu ánh sáng làm thân cây vươn dài ra', 'Lack of light made the stems grow long', 'Câu này giải thích vì sao, chưa phải điều đo được.', 'It explains why; it is not something measured.', true),
              opt('Sau 7 ngày, cây chậu tối cao trung bình 14,2 cm', 'After 7 days the dark-pot plants averaged 14.2 cm', 'Số này có từ thước và phép tính trung bình. Nó có nêu lí do nào không?', 'This number comes from a ruler and a mean. Does it give any reason?'),
              opt('Cây chậu sáng cao trung bình 9,1 cm, lá xanh đậm', 'The bright-pot plants averaged 9.1 cm, with dark green leaves', 'Chiều cao thì đo, màu lá thì nhìn thấy. Có chỗ nào là suy đoán không?', 'Height is measured, leaf colour is seen. Is any part of it a guess?'),
              opt('Cây chậu tối cao hơn cây chậu sáng 5,1 cm', 'The dark-pot plants were 5.1 cm taller', 'So sánh hai số đo bằng phép trừ thì vẫn là số đo. Con tìm câu nói về nguyên nhân.', 'Comparing two measurements by subtraction is still data. Look for a cause.')
            ]
          },
          {
            id: 'p9lr-k1', type: 'mcq', kind: 'connect',
            figure: { svg: picLaser, alt: T('Biển tam giác vàng cảnh báo tia laser. Bên cạnh, đèn laser chiếu tới bản bán trụ thuỷ tinh.', 'A yellow triangle warns of laser light. Beside it, a laser shines at a semicircular glass block.') },
            prompt: T('Ở lớp 6 con đã học đọc kí hiệu cảnh báo để đoán mối nguy. Đèn laser dán kí hiệu này. Không ai chĩa đèn vào mặt bạn, vậy khi chiếu vào bản thuỷ tinh còn phải canh chừng điều gì?', 'In grade 6 you learned to read warning signs. This laser carries this one. Nobody points it at a face, so what must you still watch for when it shines on the glass?'),
            explain: T('Mặt thuỷ tinh hắt lại một phần ánh sáng như gương. Vì thế cả nhóm giữ tia nằm thấp dưới tầm mắt, che phía sau và chỉ bật đèn khi cần.', 'A glass surface sends some light back like a mirror. So keep the beam low, below eye level, block it at the far side, and switch on only when needed.'),
            options: [
              opt('Tia phản xạ từ mặt kính rọi vào mắt ai đó', 'A beam reflected off the glass into someone\'s eyes', 'Tia hắt lại vẫn là tia laser.', 'The reflected light is still laser light.', true),
              opt('Bản thuỷ tinh nóng lên rồi chảy ra bàn', 'The glass block heating up and melting on the table', 'Đèn laser ở trường rất yếu, thuỷ tinh gần như không ấm lên. Kí hiệu nói tới tia sáng.', 'A school laser is very weak; the glass hardly warms up. The sign is about the light.'),
              opt('Điện từ tia laser truyền qua thuỷ tinh vào tay', 'Electricity from the beam passing through the glass to your hand', 'Tia laser là ánh sáng, không mang điện. Con nhìn lại kí hiệu xem.', 'A laser beam is light and carries no electricity. Look at the sign again.'),
              opt('Khói độc bốc ra từ chỗ tia chạm vào thuỷ tinh', 'Toxic smoke from the spot where the beam hits the glass', 'Không có chất nào cháy ở đây. Ánh sáng gặp mặt kính thì đi những đâu?', 'Nothing burns here. Where does light go when it meets a glass surface?')
            ]
          }
        ]
      },

      apply: {
        intro: T('Bây giờ con là trưởng nhóm. Mỗi câu là một quyết định thật trong giờ thực hành và buổi báo cáo.', 'Now you lead the group. Each question is a real decision in the lab or at the presentation.'),
        questions: [
          {
            id: 'p9lr-a1', type: 'mcq', kind: 'real-world',
            prompt: T('Dầu ăn bị đổ lẫn vào cốc nước muối. Cả nhóm cùng cô muốn lấy lại muối khô. Dùng hai dụng cụ nào, theo thứ tự nào?', 'Cooking oil was spilled into a glass of salt water. With the teacher, the group wants to get dry salt back. Which two tools, in which order?'),
            explain: T('Tách lớp dầu ra trước, còn nước muối. Đun nước muối cho nước bay hơi hết thì muối ở lại. Việc đun do cô làm.', 'First take the oil layer away, leaving salt water. Heat that until the water is gone and the salt stays behind. The teacher does the heating.'),
            options: [
              opt('Phễu chiết rồi tới bát sứ', 'Separating funnel, then basin', 'Bỏ dầu trước, làm bay hơi nước sau.', 'Remove the oil first, then the water.', true),
              opt('Bát sứ rồi tới phễu chiết', 'Basin, then separating funnel', 'Đun trước thì nước bay hết, muối nằm lẫn trong dầu. Phễu còn tách được gì?', 'Heat first and the water goes; salt is left in the oil. What could the funnel separate then?'),
              opt('Giấy lọc rồi tới bát sứ', 'Filter paper, then basin', 'Giấy lọc giữ hạt rắn. Trong cốc này có hạt rắn nào không?', 'Filter paper holds back solid bits. Are there any in this glass?'),
              opt('Phễu chiết rồi tới giấy lọc', 'Separating funnel, then filter paper', 'Bỏ được dầu rồi, nhưng muối đang tan. Muối tan có mắc lại trên giấy không?', 'The oil is gone, but the salt is dissolved. Does dissolved salt stay on the paper?')
            ]
          },
          {
            id: 'p9lr-a2', type: 'mcq', kind: 'real-world',
            prompt: T('Nhóm con hỏi 40 bạn sáng nay ăn gì. Trang Kết quả chỉ chiếu một phút, bạn ngồi cuối lớp cũng phải nắm được. Con đưa gì lên trang đó?', 'Your group asked 40 classmates what they ate this morning. The Results slide is shown for one minute, and even the back row must get it. What goes on it?'),
            explain: T('Trong một phút, người xem chỉ kịp nhìn một hình và đọc một câu. Phiếu hỏi và bảng đầy đủ thì để ở phần phụ lục, ai cần sẽ xem.', 'In one minute people can take in one picture and one sentence. Keep the forms and the full table in an appendix for anyone who needs them.'),
            options: [
              opt('Biểu đồ cột số bạn chọn từng món, kèm một câu nêu ý chính', 'A bar chart of how many chose each food, with one main sentence', 'Nhìn cột cao thấp là so được ngay.', 'The heights of the bars compare at a glance.', true),
              opt('Bảng đủ 40 dòng, mỗi dòng ghi tên và món ăn của một bạn', 'A full table with 40 rows, each with one pupil\'s name and food', 'Con thử chia 40 dòng cho một trang chiếu. Chữ còn to cỡ nào?', 'Try to fit 40 rows on one slide. How big is the writing?'),
              opt('Đoạn văn kể lần lượt sáng nay từng bạn đã ăn món gì', 'A paragraph telling what each pupil ate, one after another', 'Đọc hết đoạn văn thì hết phút, mà vẫn chưa biết món nào nhiều người ăn.', 'The minute is over before anyone finishes, and they still do not know the favourite.'),
              opt('Ảnh chụp cả 40 tờ phiếu hỏi xếp kín trang chiếu', 'A photo of all 40 question forms filling the slide', 'Ảnh này cho thấy nhóm có làm thật, nhưng ngồi cuối lớp có đọc được tờ nào không?', 'It proves you did the work, but can the back row read any form?')
            ]
          },
          {
            id: 'p9lr-a3', type: 'open', kind: 'real-world',
            prompt: T('Hội khoa học trường có hai chỗ: sân khấu cho mỗi nhóm nói 8 phút, và góc tường ai ghé xem lúc nào cũng được. Con chọn trình chiếu hay báo cáo treo tường cho từng chỗ, vì sao?', 'The school science fair has two places: a stage where each group speaks for 8 minutes, and a wall that people can visit at any time. Slides or poster for each place, and why?'),
            explain: T('Con nghĩ xem ở mỗi chỗ, người xem có ai nói cho nghe không và được đứng xem bao lâu.', 'Ask yourself, for each place, whether someone is there to speak and how long people can look.'),
            points: [
              { vi: 'Sân khấu hợp với trình chiếu, vì có người nói dẫn đi từng trang cho đông người cùng xem.', en: 'The stage suits slides, because a speaker leads a big audience page by page.' },
              { vi: 'Góc tường hợp với báo cáo treo tường, vì người xem tự đọc và xem đồ thị bao lâu tuỳ ý.', en: 'The wall suits a poster, because visitors read by themselves and study the graphs for as long as they like.' }
            ],
            model: T('Trên sân khấu con dùng trình chiếu: con đứng nói nên mỗi trang chỉ cần một hình, một ý, cuối cùng mời mọi người hỏi. Ở góc tường con treo báo cáo khổ A1. Không ai đứng đó giải thích, nên cách làm, đồ thị và kết luận phải có đủ trên một tờ, tiêu đề đọc được từ xa.', 'On the stage I use slides: I am there to speak, so each needs only one picture and one idea, and at the end I invite questions. On the wall I hang an A1 poster. Nobody is there to explain, so the method, graphs and conclusion must all be on one sheet, with a title readable from afar.')
          }
        ],
        mission: T('Con cắt hai chiếc dù vuông to nhỏ từ giấy mỏng, buộc chỉ và kẹp giấy. Đứng dưới sàn, đừng trèo lên ghế, giơ tay thả từ cùng một độ cao, mỗi chiếc 3 lần. Ghi bảng số, rồi viết một câu kết luận mà người nhà làm lại được.', 'Cut two square parachutes, big and small, from thin paper; add thread and a paper clip. Stand on the floor, not on a chair, and drop them from the same height, 3 times each. Make a table and write one conclusion that your family can check by doing it again.')
      },

      review: {
        cards: [
          {
            id: 'p9lr-r1',
            front: { vi: 'Bản bán trụ & bảng chia độ', en: 'Glass semicircle & protractor' },
            back: { vi: 'Đo góc tới, góc khúc xạ, góc phản xạ ánh sáng.', en: 'Measure incidence, refraction, and reflection angles.' }
          },
          {
            id: 'p9lr-r2',
            front: { vi: 'Điện kế (vạch 0 ở giữa)', en: 'Center-zero galvanometer' },
            back: { vi: 'Phát hiện dòng điện cảm ứng và nhận biết chiều dòng điện.', en: 'Detects induced current and shows its direction.' }
          },
          {
            id: 'p9lr-r3',
            front: { vi: 'Bát sứ, phễu chiết, lưới tản nhiệt', en: 'Porcelain basin, funnel, gauze' },
            back: { vi: 'Bát sứ: đun cho nước bay hơi, nung chất rắn. Phễu chiết: tách hai chất lỏng không tan vào nhau. Lưới tản nhiệt: trải nhiệt đều dưới đáy cốc.', en: 'Basin: boil water away, heat solids. Separating funnel: split two liquids that do not mix. Wire gauze: spread heat evenly under the beaker.' }
          },
          {
            id: 'p9lr-r4',
            front: { vi: 'Bảo quản KMnO4, AgNO3', en: 'Storing KMnO4 and AgNO3' },
            back: { vi: 'Đựng trong lọ tối màu, đậy kín, dán nhãn, tránh ánh sáng.', en: 'Keep in sealed, labeled dark bottles away from light.' }
          },
          {
            id: 'p9lr-r5',
            front: { vi: '8 mục báo cáo khoa học', en: '8 science report sections' },
            back: { vi: 'Tiêu đề, Tóm tắt, Giới thiệu, Phương pháp, Kết quả, Thảo luận, Kết luận, Tài liệu tham khảo.', en: 'Title, Abstract, Intro, Methods, Results, Discussion, Conclusion, References.' }
          },
          {
            id: 'p9lr-r6',
            front: { vi: 'Báo cáo treo tường (Poster)', en: 'Wall poster' },
            back: { vi: 'Khổ A0 hoặc A1, nền dịu tương phản tốt, ít chữ, giàu hình và đồ thị.', en: 'A0 or A1 size, clear contrast, concise text, strong visuals.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
