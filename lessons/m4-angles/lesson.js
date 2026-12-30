/* [Opus] m4-angles - Góc nhọn, góc vuông, góc tù, góc bẹt; đo góc bằng thước đo góc (lớp 4). Original text and figures.
 * Every angle in a picture is <g class="ang" data-deg="N"> with two <line class="side"> from the vertex (drawn by the widget kit
 * KL.widgets['m4-angles/angle-lab'].model.angleSvg, points from KL.svg.onCircle), so a test can measure the real opening.
 * Paper fans are <g class="fan" data-deg="N"> whose two outer ribs are <line class="side">.
 * Clock hands are the two sides of the angle between them (minute hand on 12, hour hand on the hour).
 * Protractors: inner ring (blue) has 0 on the right, outer ring (brown) has 0 on the left; numbers every 30 degrees. */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, onCircle = KL.svg.onCircle;
  var M = KL.widgets['m4-angles/angle-lab'].model, pt = M.pt, ang = M.angleSvg, prot = M.protractorSvg;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d';
  var C = M.COLORS;

  function f1(n) { return +(+n).toFixed(1); }
  function line(p, q, color, w, extra) {
    return '<line x1="' + f1(p.x) + '" y1="' + f1(p.y) + '" x2="' + f1(q.x) + '" y2="' + f1(q.y) + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (extra || '') + '/>';
  }
  function ghost(cx, cy, len, a) { return line({ x: cx, y: cy }, pt(cx, cy, len, a), '#94a3b8', 4, ' stroke-dasharray="9 8"'); }
  /* Rule 91 bilingual SVG text helper: VI >= 21, EN >= 18, gap >= 1.1*viSize; plain <text> when VI === EN */
  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var fs = opts.size || 21, fw = opts.weight || 800, fill = opts.fill || INK, anc = opts.anchor || 'middle';
    var enFs = Math.max(18, opts.enSize || Math.round(fs * 0.85));
    var gap = Math.ceil(fs * 1.15);
    if (String(vi).trim().toLowerCase() === String(en).trim().toLowerCase()) {
      return '<text x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="' + fw + '" fill="' + fill + '">' + vi + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="' + fw + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anc + '" font-size="' + enFs + '" font-weight="' + fw + '" fill="' + fill + '">' + en + '</text></g>';
  }
  function letter(x, y, s, color, size) { return T(x, y, s, s, { size: size || 22, weight: 800, fill: color || INK }); }
  function big(x, y, s, color, size) { return T(x, y, s, s, { size: size || 28, weight: 800, fill: color || INK }); }
  function tick(x, y, k) { k = k || 1; return '<path d="M' + x + ',' + y + ' l' + 10 * k + ',' + 12 * k + ' l' + 20 * k + ',-' + 26 * k + '" fill="none" stroke="' + GREEN + '" stroke-width="' + 6 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 24 * k; return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="' + 6 * k + '" stroke-linecap="round"/>'; }

  function fan(cx, cy, R, a0, a1, colors) {
    var n = 8, s = '<g class="fan" data-deg="' + (a1 - a0) + '">', i, r0 = R * 0.38;
    for (i = 0; i < n; i++) {
      var b0 = a0 + (a1 - a0) * i / n, b1 = a0 + (a1 - a0) * (i + 1) / n;
      var p0 = pt(cx, cy, r0, b0), p1 = pt(cx, cy, R, b0), p2 = pt(cx, cy, R, b1), p3 = pt(cx, cy, r0, b1);
      s += '<path d="M' + p0.x + ',' + p0.y + ' L' + p1.x + ',' + p1.y + ' A' + R + ',' + R + ' 0 0 0 ' + p2.x + ',' + p2.y + ' L' + p3.x + ',' + p3.y + ' A' + r0 + ',' + r0 + ' 0 0 1 ' + p0.x + ',' + p0.y + ' Z" fill="' + colors[i % 2] + '" stroke="#9a3412" stroke-width="1.5"/>';
    }
    for (i = 1; i < n; i++) s += line({ x: cx, y: cy }, pt(cx, cy, r0, a0 + (a1 - a0) * i / n), '#92400e', 3);
    s += line({ x: cx, y: cy }, pt(cx, cy, R, a0), '#78350f', 5, ' class="side"') + line({ x: cx, y: cy }, pt(cx, cy, R, a1), '#78350f', 5, ' class="side"');
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="7" fill="#78350f"/>';
    return s + '</g>';
  }
  var PAPER = ['#fecaca', '#fef3c7'], PAPER2 = ['#bfdbfe', '#e0f2fe'];

  function clock(cx, cy, R, hour, mark) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R + 8) + '" fill="#f1f5f9" stroke="#94a3b8" stroke-width="3"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>', i, p;
    for (i = 0; i < 60; i++) {
      var major = i % 5 === 0;
      s += line(onCircle(cx, cy, R - 2, i * 6), onCircle(cx, cy, R - (major ? 11 : 6), i * 6), major ? INK : '#94a3b8', major ? 3 : 1.5);
    }
    var h = 90 - hour * 30, a0, a1, l0, l1;
    if (hour <= 6) { a0 = h; a1 = 90; l0 = R * 0.42; l1 = R * 0.6; } else { a0 = 90; a1 = h + 360; l0 = R * 0.6; l1 = R * 0.42; }
    s += ang(cx, cy, a0, a1, { len: l0, len2: l1, color: mark || C[M.kind(a1 - a0)], r: R * 0.36, width: 7 });
    for (i = 1; i <= 12; i++) {
      p = onCircle(cx, cy, R * 0.74, i * 30);
      s += '<text x="' + p.x + '" y="' + f1(p.y + 7) + '" text-anchor="middle" font-size="21" font-weight="800" fill="' + INK + '" stroke="#ffffff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + i + '</text>';
    }
    return '<g class="clock" data-hour="' + hour + '">' + s + '</g>';
  }

  /* ---------- hook ---------- */
  var picFans = card(fan(125, 192, 140, 40, 140, PAPER) + '<rect x="119" y="192" width="12" height="22" rx="4" fill="#78350f"/>' +
    fan(318, 192, 70, 40, 140, PAPER2) + '<rect x="313" y="192" width="10" height="18" rx="4" fill="#78350f"/>');

  /* ---------- chain 1 ---------- */
  var picParts = card(ang(80, 168, 0, 45, { len: 270, len2: 205, color: C.acute, r: 46 }) +
    '<circle cx="80" cy="168" r="16" fill="none" stroke="' + RED + '" stroke-width="3"/>' +
    letter(46, 166, 'O') + letter(362, 166, 'A') + letter(243, 32, 'B') +
    T(76, 204, 'đỉnh', 'vertex', { size: 21, weight: 800, fill: RED }) +
    T(250, 204, 'cạnh OA', 'side OA', { size: 21, weight: 800, fill: '#1d4ed8' }) +
    T(94, 76, 'cạnh OB', 'side OB', { size: 21, weight: 800, fill: '#1d4ed8' }), 246);
  var picOpen = card(fan(64, 152, 74, 75, 105, PAPER) + fan(192, 152, 74, 45, 135, PAPER) + fan(324, 152, 74, 15, 165, PAPER) +
    T(64, 196, 'mở hẹp', 'narrow', { size: 21, weight: 800, fill: C.acute }) +
    T(192, 196, 'mở vừa', 'medium', { size: 21, weight: 800, fill: C.right }) +
    T(324, 196, 'mở rộng', 'wide', { size: 21, weight: 800, fill: C.obtuse }), 238);
  var picSides = card(ang(30, 172, 0, 40, { len: 175, color: C.acute, r: 40 }) + ang(250, 172, 0, 40, { len: 80, color: C.acute, r: 40 }) +
    big(115, 210, '40°', C.acute, 26) + big(292, 210, '40°', C.acute, 26) +
    '<line x1="222" y1="40" x2="222" y2="200" stroke="#cbd5e1" stroke-width="2"/>', 232);
  var picPQ = card(ang(30, 170, 0, 30, { len: 180, color: C.acute, r: 40 }) + ang(255, 170, 0, 60, { len: 80, color: C.acute, r: 36 }) +
    letter(120, 208, 'P', INK, 26) + letter(295, 208, 'Q', INK, 26) +
    '<line x1="230" y1="40" x2="230" y2="200" stroke="#cbd5e1" stroke-width="2"/>', 230);

  /* ---------- chain 2 ---------- */
  function measure(o) {
    o = o || {};
    var inside = ang(200, 190, 0, 60, { len: 178, color: C.acute, r: 30 });
    if (o.sideA) inside += line({ x: 200, y: 190 }, { x: 378, y: 190 }, '#1d4ed8', 7);
    if (o.centre) inside += '<circle cx="200" cy="190" r="15" fill="none" stroke="' + RED + '" stroke-width="4"/>';
    return prot(200, 190, 150, { mark: o.mark, inside: inside }) + letter(200, 226, 'O') + letter(372, 226, 'A') + letter(300, 30, 'B');
  }
  var picCentre = card(measure({ centre: true }), 242);
  var picZero = card(measure({ sideA: true, mark: { inner: 0, color: '#1d4ed8' } }), 242);
  var picRead = card(measure({ mark: { inner: 60, color: GREEN } }) + big(44, 48, '60°', GREEN, 28), 242);
  var picWrong = card(measure({ mark: { inner: 60, outer: 120, innerColor: GREEN, color: RED } }) +
    big(52, 44, '60°', GREEN, 26) + tick(34, 66, 0.9) + big(350, 44, '120°', RED, 26) + cross(340, 58, 0.9), 242);
  var picLeft = card(prot(200, 190, 150, { inside: ang(200, 190, 150, 180, { len: 178, color: C.acute, r: 44 }) }) +
    letter(200, 226, 'O') + letter(32, 226, 'A') + letter(40, 98, 'B'), 242);

  /* ---------- chain 3 ---------- */
  var picClock3 = card(clock(120, 110, 90, 3) + big(300, 122, '90°', C.right, 42));
  var picClock6 = card(clock(120, 110, 90, 6) + big(300, 122, '180°', C.straight, 42));
  var picClock4 = card(clock(200, 110, 92, 4));
  var picAcute = card(ghost(110, 185, 150, 90) + T(110, 26, '90°', '90°', { size: 21, weight: 800, fill: MUTED }) +
    ang(110, 185, 0, 40, { len: 250, len2: 225, color: C.acute, r: 52 }) + big(205, 156, '40°', C.acute, 26));
  var picObtuse = card(ghost(200, 185, 150, 90) + ghost(200, 185, 175, 180) +
    T(236, 46, '90°', '90°', { size: 21, weight: 800, fill: MUTED }) + T(44, 168, '180°', '180°', { size: 21, weight: 800, fill: MUTED }) +
    ang(200, 185, 0, 130, { len: 175, color: C.obtuse, r: 44 }) + big(266, 104, '130°', C.obtuse, 26));
  var picBoth = card(ang(24, 174, 0, 40, { len: 160, color: C.acute, r: 44 }) + big(110, 146, '40°', C.acute, 24) +
    ang(300, 174, 0, 130, { len: 90, color: C.obtuse, r: 36 }) + big(300, 114, '130°', C.obtuse, 24) +
    big(100, 208, '< 90°', C.acute, 22) + big(300, 208, '> 90°', C.obtuse, 22), 232);

  /* ---------- summary map ---------- */
  var figMap = (function () {
    function cell(x, y, inner, title, measureText, color) {
      return '<rect x="' + x + '" y="' + y + '" width="188" height="224" rx="18" fill="#fff" stroke="' + color + '" stroke-width="3"/>' + inner +
        T(x + 94, y + 144, title[0], title[1], { size: 21, weight: 800, fill: INK }) + big(x + 94, y + 206, measureText, color, 22);
    }
    var s = '<svg viewBox="0 0 400 548" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="548" fill="#f8fafc"/>';
    s += cell(8, 8, ang(34, 112, 0, 40, { len: 140, color: C.acute, r: 34 }), ['Góc nhọn', 'Acute angle'], '< 90°', C.acute);
    s += cell(204, 8, ang(262, 112, 0, 90, { len: 92, color: C.right, r: 40 }), ['Góc vuông', 'Right angle'], '90°', C.right);
    s += cell(8, 316, ang(110, 420, 0, 130, { len: 72, color: C.obtuse, r: 30 }), ['Góc tù', 'Obtuse angle'], '90° – 180°', C.obtuse);
    s += cell(204, 316, ang(298, 420, 0, 180, { len: 80, color: C.straight, r: 32 }), ['Góc bẹt', 'Straight angle'], '180°', C.straight);
    s += '<rect x="16" y="242" width="368" height="64" rx="30" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>';
    s += prot(64, 290, 28, { num: 1, inner: false, outer: false });
    s += T(226, 268, 'Đo góc bằng độ (°)', 'Measure in degrees (°)', { size: 21, weight: 800, fill: '#0c4a6e' });
    return s + '</svg>';
  })();

  /* ---------- practice and apply ---------- */
  var picMeasure120 = card(prot(200, 190, 150, { inside: ang(200, 190, 60, 180, { len: 178, color: C.obtuse, r: 34 }) }) +
    letter(200, 226, 'O') + letter(32, 226, 'A') + letter(300, 30, 'B'), 242);
  /* p-error: no side is on a 0 mark. OA is at 20 and OB at 90 on the inner ring, so the angle is 90 - 20 = 70 (not written in the alt). */
  var picNotZero = card(prot(200, 190, 150, { inside: ang(200, 190, 20, 90, { len: 178, color: C.acute, r: 44 }) }) +
    letter(200, 226, 'O') + letter(384, 134, 'A') + letter(220, 28, 'B'), 242);
  var picBook = card((function () {
    var s = '', cx = 200, cy = 150, k;
    for (k = 1; k <= 4; k++) {
      s += '<path d="M' + cx + ',' + cy + ' Q' + (cx - 60) + ',' + (cy - 26 - k * 6) + ' ' + (cx - 150 + k * 4) + ',' + (cy - 8 - k * 3) + '" fill="none" stroke="#94a3b8" stroke-width="2"/>';
      s += '<path d="M' + cx + ',' + cy + ' Q' + (cx + 60) + ',' + (cy - 26 - k * 6) + ' ' + (cx + 150 - k * 4) + ',' + (cy - 8 - k * 3) + '" fill="none" stroke="#94a3b8" stroke-width="2"/>';
    }
    s += '<rect x="20" y="168" width="360" height="12" rx="4" fill="#d6d3d1"/>';
    s += ang(cx, cy + 10, 0, 180, { len: 165, color: C.straight, r: 0.01, sideColor: '#7c2d12', width: 10, fill: false });
    return s;
  })());
  var picLaptop = card(ang(130, 175, 0, 115, { len: 210, len2: 150, color: '#64748b', r: 40, sideColor: '#334155', width: 12 }) +
    '<rect x="150" y="181" width="180" height="8" rx="3" fill="#cbd5e1"/>' +
    '<rect x="20" y="190" width="360" height="10" rx="4" fill="#d6d3d1"/>');

  /* Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 4 Unit 7 "Angles and Angle Measurement", CC BY 4.0; words and pictures our own) */
  var picClose30 = (function () {
    var O = { x: 200, y: 186 }, p0 = pt(O.x, O.y, 100, 118), p1 = pt(O.x, O.y, 100, 95), tip = pt(O.x, O.y, 100, 93);
    var back = pt(O.x, O.y, 88, 97.5), back2 = pt(O.x, O.y, 112, 97.5);
    return card(ang(O.x, O.y, 0, 120, { len: 140, color: C.obtuse, r: 40 }) +
      '<path class="turn" d="M' + f1(p0.x) + ',' + f1(p0.y) + ' A100,100 0 0 1 ' + f1(p1.x) + ',' + f1(p1.y) + '" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M' + f1(back.x) + ',' + f1(back.y) + ' L' + f1(tip.x) + ',' + f1(tip.y) + ' L' + f1(back2.x) + ',' + f1(back2.y) + '" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
      big(252, 138, '120°', C.obtuse, 24) + big(236, 70, '−30°', '#2563eb', 24) +
      letter(200, 218, 'O') + letter(344, 218, 'A') + letter(112, 62, 'B'), 236);
  })();
  var picDoor = card('<rect x="90" y="160" width="220" height="36" rx="4" fill="#fde68a" stroke="#78350f" stroke-width="3"/>' +
    ang(90, 160, 0, 50, { len: 220, len2: 140, color: MUTED, r: 44, fill: false, sideColor: '#78350f', width: 3 }) +
    line({ x: 90, y: 160 }, pt(90, 160, 140, 50), '#b45309', 8) +
    '<circle cx="90" cy="160" r="8" fill="#78350f"/>' +
    T(272, 82, 'Cánh cửa', 'Door', { size: 22, weight: 800, fill: '#b45309' }) +
    T(200, 224, 'Mép tủ', 'Cabinet edge', { size: 22, weight: 800, fill: '#78350f' }), 268);

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm4-angles',
    version: 5,
    minutes: 25,
    summary: q('Cái quạt to và cái quạt nhỏ mở rộng như nhau, góc nào lớn hơn? Con sẽ biết đo góc bằng độ và gọi tên bốn loại góc.', 'A big fan and a small fan open the same amount. Which angle is bigger? Learn to measure angles in degrees and name four kinds.'),

    terms: [
      { vi: 'góc', en: 'angle', note: q('có một đỉnh và hai cạnh', 'has one vertex and two sides') },
      { vi: 'đỉnh', en: 'vertex', note: q('điểm chung của hai cạnh', 'the point where the two sides meet') },
      { vi: 'cạnh', en: 'side (arm)' },
      { vi: 'độ (°)', en: 'degree (°)', note: q('đơn vị đo góc', 'the unit for measuring angles') },
      { vi: 'thước đo góc', en: 'protractor' },
      { vi: 'góc vuông', en: 'right angle', note: q('bằng 90°', 'equal to 90°') },
      { vi: 'góc nhọn', en: 'acute angle', note: q('bé hơn góc vuông', 'smaller than a right angle') },
      { vi: 'góc tù', en: 'obtuse angle', note: q('lớn hơn góc vuông, bé hơn góc bẹt', 'bigger than a right angle, smaller than a straight angle') },
      { vi: 'góc bẹt', en: 'straight angle', note: q('bằng 180°, hai cạnh nằm trên một đường thẳng', 'equal to 180°, the two sides make one straight line') },
      { vi: 'ê ke', en: 'set square', note: q('dùng để kiểm tra góc vuông', 'used to check a right angle') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cách dùng thước đo góc và đọc số đo theo độ', en: 'Using a protractor to measure angles in degrees' },
        url: 'https://www.youtube.com/watch?v=tmEUr5ASLUw' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Dùng ê ke nhận biết góc nhọn, góc tù, góc bẹt', en: 'Using a set square to spot acute, obtuse, straight angles' },
        url: 'https://www.youtube.com/watch?v=rrsaAjarpBQ' },
      { kind: 'video', lang: 'vi', source: 'CÔ THU', verified: '2026-12-16',
        title: { vi: 'Làm quen đơn vị độ và thực hành đo góc cơ bản', en: 'Learning degrees and practising basic angle measurement' },
        url: 'https://www.youtube.com/watch?v=XkAxkTUaaD8' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Các loại góc (tiếng Anh)', 'Types of angles for kids (English)'),
        url: search('acute right obtuse straight angles for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Cách dùng thước đo góc (tiếng Anh)', 'How to use a protractor for kids (English)'),
        url: search('how to use a protractor for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Bố có một cái quạt giấy to, con có một cái quạt giấy nhỏ. Hai cái quạt đều mở rộng như nhau.', 'Dad has a big paper fan and you have a small one. Both fans are opened the same amount.'),
        figure: { svg: picFans, alt: q('Một quạt giấy to và một quạt giấy nhỏ, cả hai mở rộng như nhau.', 'A big paper fan and a small one, both opened the same amount.') },
        prompt: q('Góc mở của quạt nào lớn hơn?', 'Which fan opens a bigger angle?'),
        options: [
          { text: q('Quạt to vì nan quạt dài hơn', 'Big fan because ribs are longer') },
          { text: q('Quạt nhỏ vì trông xoè rộng hơn', 'Small fan as it looks wider out') },
          { text: q('Hai góc mở rộng bằng nhau', 'Both fans open the same angle') }
        ],
        answer: 2,
        reveal: q('Hai góc bằng nhau, đều là 100°. Góc lớn hay nhỏ chỉ tuỳ vào hai cạnh mở rộng hay hẹp, không phụ thuộc cạnh dài hay ngắn.\nỞ phần sau, con sẽ tự xoay một góc và đo bằng thước đo góc.', 'The two angles are equal: both are 100°. The size of an angle depends only on how wide the two sides open, not on how long they are.\nNext, you will turn an angle yourself and measure it with a protractor.')
      },

      explore: {
        intro: q('Con bấm các nút **+** và **−** để mở rộng hay khép bớt cạnh OB. Thước đo góc đã đặt sẵn, con nhìn số đo và tên góc nhé.', 'Press **+** and **−** to open or close side OB. The protractor is already in place: watch the size and the name of the angle.'),
        widget: 'm4-angles/angle-lab',
        tasks: [
          { id: 'right', auto: true, text: q('Con xoay cạnh OB đến đúng 90°. Góc này tên là gì?', 'Turn side OB to exactly 90°. What is this angle called?') },
          { id: 'obtuse', auto: true, text: q('Con mở rộng thêm, quá 90° một chút. Tên góc đổi thành gì?', 'Open it a bit more than 90°. What is the angle called now?') },
          { id: 'straight', auto: true, text: q('Con mở hết cỡ đến 180°. Hai cạnh lúc này nằm thế nào?', 'Open it all the way to 180°. How do the two sides lie now?') },
          { id: 'sides', auto: true, text: q('Con bấm “Ngắn” để hai cạnh ngắn lại. Số đo góc có đổi không?', 'Press “Short” to make the sides shorter. Does the size of the angle change?') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Con gặp góc ở khắp nơi, như góc trang vở, hai kim đồng hồ hay cái quạt giấy.', 'Angles are everywhere: the corner of a page, the hands of a clock, a paper fan.') },
          { type: 'chain', title: q('Góc và độ mở của góc', 'An angle and how wide it opens'), items: [
            { svg: picParts, alt: q('Góc đỉnh O, cạnh OA nằm ngang và cạnh OB chéo lên.', 'An angle with vertex O, side OA flat and side OB going up.'),
              text: q('Góc có một đỉnh và hai cạnh, như góc đỉnh O, cạnh OA, OB.', 'An angle has one vertex and two sides, like vertex O with sides OA and OB.') },
            { svg: picOpen, alt: q('Ba cái quạt giống nhau mở hẹp, mở vừa và mở rộng.', 'Three same fans opened narrow, medium and wide.'),
              text: q('Quạt mở càng rộng, góc càng lớn. Độ mở đo bằng độ (°).', 'The wider the fan opens, the bigger the angle. We measure it in degrees (°).') },
            { svg: picSides, alt: q('Hai góc cùng 40°, một góc cạnh dài, một góc cạnh ngắn.', 'Two 40° angles, one with long sides and one with short sides.'),
              text: q('Cạnh dài hay ngắn, hai góc vẫn đều là 40°.', 'Long sides or short sides, both angles are still 40°.') }
          ] },
          { type: 'check', question: { id: 'c-sides', type: 'mcq',
            prompt: q('Góc P và góc Q, góc nào lớn hơn?', 'Angle P and angle Q: which is bigger?'),
            figure: { svg: picPQ, alt: q('Góc P cạnh dài, mở hẹp. Góc Q cạnh ngắn, mở rộng hơn.', 'Angle P has long sides and a narrow opening. Angle Q has short sides and a wider opening.') },
            options: [
              { text: q('Góc P vì có hai cạnh dài hơn', 'Angle P has much longer sides'), feedback: q('Cạnh dài không làm góc lớn hơn. Con so độ mở giữa hai cạnh của góc P và góc Q xem góc nào rộng hơn nhé.', 'Longer sides do not make an angle larger. Compare how wide the sides open in angle P and angle Q.') },
              { text: q('Góc Q vì độ mở rộng hơn hẳn', 'Angle Q opens noticeably wider'), correct: true, feedback: q('Đúng rồi, góc Q mở rộng hơn nên lớn hơn dù cạnh ngắn.', 'Yes! Q opens wider, so it is bigger, even with short sides.') },
              { text: q('Hai góc có độ mở bằng nhau', 'Both angles open equally wide'), feedback: q('Hai góc không bằng nhau đâu. Con so độ mở giữa hai cạnh của hai góc xem góc nào rộng hơn nhé.', 'The two angles are not equal. Compare how wide their sides open to see which angle is wider.') }
            ],
            explain: q('So hai góc thì so độ mở, đừng so độ dài cạnh.', 'To compare angles, compare the openings, not the side lengths.') } },
          { type: 'callout', kind: 'myth', text: q('**“Cạnh dài hơn thì góc to hơn.”** Không đúng. Số đo góc chỉ tuỳ vào độ mở của hai cạnh. Kéo dài cạnh ra, góc vẫn giữ nguyên số đo.', '**“Longer sides make a bigger angle.”** Not true. The size of an angle depends only on how wide the sides open. Make the sides longer and the angle stays the same.') },
          { type: 'chain', title: q('Đo góc bằng thước đo góc', 'Measuring with a protractor'), items: [
            { svg: picCentre, alt: q('Thước đo góc đặt lên góc AOB, tâm thước trùng với đỉnh O.', 'A protractor on angle AOB, its centre on vertex O.'),
              text: q('Đặt tâm của thước trùng với đỉnh O của góc.', 'Put the centre of the protractor on vertex O.') },
            { svg: picZero, alt: q('Cạnh OA đi qua vạch 0 của vòng số trong.', 'Side OA goes through the 0 mark of the inner ring.'),
              text: q('Xoay thước cho cạnh OA đi qua vạch 0.', 'Turn the protractor so side OA goes through 0.') },
            { svg: picRead, alt: q('Cạnh OB chỉ số 60 trên vòng số trong. Góc AOB bằng 60°.', 'Side OB points to 60 on the inner ring. Angle AOB is 60°.'),
              text: q('Cạnh OB chỉ số 60 trên cùng vòng số. Góc AOB = 60°.', 'Side OB points to 60 on the same ring. Angle AOB = 60°.') },
            { svg: picWrong, alt: q('Ở cạnh OB, vòng trong chỉ 60, vòng ngoài chỉ 120. 60° đúng, 120° sai.', 'At side OB the inner ring shows 60 and the outer ring 120. 60° is right, 120° is wrong.'),
              text: q('Vòng số kia chỉ 120. Đọc 120° là nhầm vòng.', 'The other ring shows 120. Reading 120° uses the wrong ring.') }
          ] },
          { type: 'check', question: { id: 'c-ring', type: 'mcq',
            prompt: q('Cạnh OA nằm ở vạch 0 bên trái. Góc AOB bằng bao nhiêu độ?', 'Side OA is on the 0 on the left. How big is angle AOB?'),
            figure: { svg: picLeft, alt: q('Thước đo góc trên góc AOB, cạnh OA nằm ngang về bên trái. Ở cạnh OB, vòng ngoài chỉ 30, vòng trong chỉ 150.', 'A protractor on angle AOB, side OA pointing left. At side OB the outer ring shows 30 and the inner ring 150.') },
            options: [
              { text: q('30° (đọc trên vòng số ngoài)', '30° (read on the outer ring)'), correct: true, feedback: q('Chính xác. Số 0 ở cạnh OA nằm trên vòng ngoài, nên con đọc vòng ngoài và được 30°. Góc này nhọn, rất hợp với số 30.', 'Yes! The 0 at side OA is on the outer ring, so read the outer ring: 30°. The angle is sharp, so 30 makes sense.') },
              { text: q('150° (đọc trên vòng số trong)', '150° (read on the inner ring)'), feedback: q('Con đọc nhầm vòng trong rồi. Vòng trong có số 0 ở bên phải, không phải ở cạnh OA. Góc này nhọn, không thể lớn hơn 90° được.', 'That is the inner ring. Its 0 is on the right, not at side OA. This angle is sharp, so it cannot be more than 90°.') },
              { text: q('Không đo được vì OA bên trái', 'Cannot measure: OA points left'), feedback: q('Thước đo góc có hai vòng số nên đo được cả hai phía. Cạnh OA ở bên trái thì con đọc vòng có số 0 ở bên trái.', 'A protractor has two rings, so it works both ways. With OA on the left, use the ring whose 0 is on the left.') }
            ],
            explain: q('Con đọc vòng số có số 0 nằm ở một cạnh của góc.', 'Read the ring whose 0 is on one side of the angle.') } },
          { type: 'callout', kind: 'myth', text: q('**“OB chỉ số nào thì đọc số đó.”** Thước có hai vòng số. Con đọc vòng có số 0 ở cạnh OA. Góc nhọn mà ra 120° là nhầm vòng.', '**“Read any number at side OB.”** A protractor has two rings. Read the ring whose 0 is at side OA. An acute angle that reads 120° means the wrong ring.') },
          { type: 'chain', title: q('Bốn loại góc', 'Four kinds of angles'), items: [
            { svg: picClock3, alt: q('Đồng hồ lúc 3 giờ, hai kim tạo thành góc vuông 90°.', 'A clock at 3 o\'clock: the hands make a right angle, 90°.'),
              text: q('Lúc 3 giờ, hai kim tạo thành góc vuông, bằng 90°.', 'At 3 o\'clock the hands make a right angle: 90°.') },
            { svg: picClock6, alt: q('Đồng hồ lúc 6 giờ, hai kim thẳng hàng, tạo thành góc bẹt 180°.', 'A clock at 6 o\'clock: the hands make one straight line, a straight angle of 180°.'),
              text: q('Lúc 6 giờ, hai kim thẳng hàng. Đó là góc bẹt, 180°.', 'At 6 o\'clock the hands make a straight line: a straight angle, 180°.') },
            { svg: picAcute, alt: q('Góc 40° nằm bên trong một góc vuông vẽ nét đứt.', 'A 40° angle inside a dashed right angle.'),
              text: q('Góc nhọn bé hơn góc vuông, ví dụ góc 40°.', 'An acute angle is smaller than a right angle, like 40°.') },
            { svg: picObtuse, alt: q('Góc 130° mở rộng hơn góc vuông nét đứt nhưng chưa tới đường thẳng 180°.', 'A 130° angle: wider than the dashed right angle but not yet the 180° line.'),
              text: q('Góc tù lớn hơn góc vuông nhưng bé hơn góc bẹt.', 'An obtuse angle is bigger than a right angle but smaller than a straight angle.') }
          ] },
          { type: 'check', question: { id: 'c-clock', type: 'mcq',
            prompt: q('Lúc 4 giờ, hai kim đồng hồ tạo thành góc gì?', 'At 4 o\'clock, what kind of angle do the hands make?'),
            figure: { svg: picClock4, alt: q('Đồng hồ lúc 4 giờ: kim dài chỉ số 12, kim ngắn chỉ số 4.', 'A clock at 4 o\'clock: the long hand on 12, the short hand on 4.') },
            options: [
              { text: q('Góc nhọn', 'Acute angle'), feedback: q('Lúc 3 giờ đã là góc vuông rồi. Đến 4 giờ kim ngắn đi xa hơn, nên góc còn mở rộng hơn góc vuông.', 'At 3 o\'clock it is already a right angle. At 4 the short hand has moved further, so the angle is even wider.') },
              { text: q('Góc vuông', 'Right angle'), feedback: q('Góc vuông là lúc 3 giờ. Lúc 4 giờ kim ngắn đi thêm một số, nên góc lớn hơn góc vuông.', 'The right angle is at 3 o\'clock. At 4 the short hand has moved one more number, so it is wider.') },
              { text: q('Góc tù', 'Obtuse angle'), correct: true, feedback: q('Con chọn đúng rồi. Góc này rộng hơn lúc 3 giờ nhưng chưa thẳng hàng như lúc 6 giờ, nên là góc tù.', 'Yes! It is wider than at 3 o\'clock but not a straight line like at 6, so it is obtuse.') },
              { text: q('Góc bẹt', 'Straight angle'), feedback: q('Góc bẹt là lúc 6 giờ, khi hai kim thẳng hàng. Lúc 4 giờ hai kim chưa thẳng hàng.', 'The straight angle is at 6 o\'clock, when the hands make a line. At 4 they do not.') }
            ],
            explain: q('So với góc vuông (3 giờ) và góc bẹt (6 giờ) để gọi đúng tên góc.', 'Compare with the right angle (3 o\'clock) and the straight angle (6 o\'clock) to name it.') } },
          { type: 'callout', kind: 'myth', text: q('**“Góc bẹt thẳng tắp nên không phải là góc.”** Góc bẹt vẫn có một đỉnh và hai cạnh. Hai cạnh nằm trên một đường thẳng, nên góc bẹt bằng 180°.', '**“A straight angle is just a line, not an angle.”** A straight angle still has one vertex and two sides. The two sides lie on one straight line, so it is 180°.') },
          { type: 'callout', kind: 'tip', text: q('Nếu không có thước đo góc, con áp góc vuông của ê ke vào. Góc nhỏ hơn góc ê ke là góc nhọn, to hơn là góc tù.', 'No protractor? Put the right-angle corner of a set square on it. Smaller than that corner is acute, bigger is obtuse.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ bốn loại góc quanh ý chính “đo góc bằng độ”. Góc nhọn bé hơn góc vuông. Góc vuông có hai cạnh thẳng góc. Góc tù nằm giữa góc vuông và góc bẹt. Góc bẹt có hai cạnh thẳng hàng 180°.', 'A map of four kinds of angles around “measure in degrees”. Acute is smaller than a right angle; right angle is square; obtuse is between right and straight; straight is 180°.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picParts, alt: q('Góc đỉnh O, cạnh OA, OB.', 'An angle with vertex O, sides OA and OB.'), text: q('Góc có một đỉnh và hai cạnh.', 'An angle has a vertex and two sides.') },
          { svg: picRead, alt: q('Thước đo góc đo góc AOB bằng 60°.', 'A protractor measures angle AOB as 60°.'), text: q('Đo góc bằng thước, đơn vị độ.', 'Measure angles with a protractor, in degrees.') },
          { svg: picSides, alt: q('Hai góc 40°, cạnh dài và cạnh ngắn.', 'Two 40° angles, long and short sides.'), text: q('Cạnh dài hay ngắn, số đo không đổi.', 'Long or short sides, the size stays.') },
          { svg: picClock3, alt: q('Lúc 3 giờ, hai kim tạo góc vuông.', 'At 3 o\'clock the hands make a right angle.'), text: q('Góc vuông khít với góc ê ke.', 'A right angle matches a set square.') },
          { svg: picClock6, alt: q('Lúc 6 giờ, hai kim tạo góc bẹt 180°.', 'At 6 o\'clock the hands make a 180° straight angle.'), text: q('Góc bẹt bằng 180°, vẫn là góc.', 'A straight angle is 180°, still an angle.') },
          { svg: picBoth, alt: q('Góc nhọn 40° bé hơn góc vuông, góc tù 130° lớn hơn góc vuông.', 'An acute 40° angle is smaller than right, an obtuse 130° angle is wider.'), text: q('Nhọn < vuông < tù < bẹt.', 'Acute < right < obtuse < straight.') }
        ],
        links: [
          { lesson: 'm3-clock', note: { vi: 'Hai kim đồng hồ tại các mốc giờ giúp con nhận ra ngay góc nhọn, góc vuông, góc tù và góc bẹt.', en: 'Clock hands at different hours give clear examples of acute, right, obtuse and straight angles.' } },
          { lesson: 'm7-angles', note: { vi: 'Đo góc bằng thước đo độ ở lớp 4 là bước chuẩn bị để lớp 7 suy luận các cặp góc đối đỉnh, kề bù.', en: 'Measuring angles in grade 4 prepares for reasoning about vertical and adjacent angles in grade 7.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'p-kinds', type: 'classify', kind: 'explain',
            prompt: q('Con xếp mỗi góc vào đúng loại.', 'Put each angle in the right group.'),
            buckets: [
              { id: 'acute', label: q('Góc nhọn', 'Acute') },
              { id: 'right', label: q('Góc vuông', 'Right') },
              { id: 'obtuse', label: q('Góc tù', 'Obtuse') },
              { id: 'straight', label: q('Góc bẹt', 'Straight') }
            ],
            items: [
              { text: q('35°', '35°'), bucket: 'acute', feedback: q('35° bé hơn 90° nên là góc nhọn.', '35° is less than 90°: acute.') },
              { text: q('89°', '89°'), bucket: 'acute', feedback: q('89° chỉ thiếu 1° là thành góc vuông, nhưng vẫn bé hơn 90° nên là góc nhọn.', '89° is just 1° short of a right angle, but it is still less than 90°: acute.') },
              { text: q('90°', '90°'), bucket: 'right', feedback: q('Đúng 90° là góc vuông.', 'Exactly 90° is a right angle.') },
              { text: q('91°', '91°'), bucket: 'obtuse', feedback: q('91° hơn góc vuông 1° nên đã là góc tù.', '91° is 1° more than a right angle: obtuse.') },
              { text: q('145°', '145°'), bucket: 'obtuse', feedback: q('145° lớn hơn 90° và bé hơn 180° nên là góc tù.', '145° is more than 90° and less than 180°: obtuse.') },
              { text: q('180°', '180°'), bucket: 'straight', feedback: q('180° là góc bẹt, hai cạnh nằm trên một đường thẳng.', '180° is a straight angle: the sides make one line.') }
            ],
            explain: q('Con so với 90° và 180°. Bé hơn 90° là góc nhọn, giữa 90° và 180° là góc tù.', 'Compare with 90° and 180°. Less than 90° is acute; between 90° and 180° is obtuse.') },

          { id: 'p-measure', type: 'numeric', kind: 'explain',
            prompt: q('Thước đo góc đặt như hình. Góc AOB bằng bao nhiêu độ?', 'The protractor is placed as shown. How many degrees is angle AOB?'),
            figure: { svg: picMeasure120, alt: q('Thước đo góc trên góc AOB, cạnh OA nằm ngang về bên trái. Ở cạnh OB, vòng ngoài chỉ 120, vòng trong chỉ 60.', 'A protractor on angle AOB, side OA pointing left. At side OB the outer ring shows 120 and the inner ring 60.') },
            answer: 120, tolerance: 0, unit: q('độ', 'degrees'),
            commonErrors: [
              { value: 60, feedback: q('Con đọc nhầm vòng trong rồi. Số 0 ở cạnh OA thuộc vòng ngoài. Nhìn hình thì góc này rộng hơn góc vuông, không thể là 60°.', 'That is the inner ring. The 0 at side OA belongs to the outer ring. The angle is wider than a right angle, so it cannot be 60°.') },
              { value: 180, feedback: q('180° là góc bẹt, khi hai cạnh thẳng hàng. Ở đây cạnh OB còn chéo lên, nên góc bé hơn 180°.', '180° is a straight angle, when the sides make a line. Here OB goes up, so the angle is less than 180°.') }
            ],
            wrongFeedback: q('Con tìm số 0 nằm ở cạnh OA, rồi đi theo đúng vòng số đó đến cạnh OB.', 'Find the 0 at side OA, then follow that same ring to side OB.'),
            explain: q('Cạnh OA ở vạch 0 bên trái nên con đọc vòng ngoài, được góc AOB = 120°, là góc tù.', 'OA is on the 0 on the left, so read the outer ring: angle AOB = 120°, an obtuse angle.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Cạnh OA chỉ số 20, cạnh OB chỉ số 90. Nam nói góc AOB bằng 90°. Con thấy sao?', 'Side OA is at 20 and side OB is at 90. Nam says angle AOB is 90°. What do you think?'),
            figure: { svg: picNotZero, alt: q('Thước đo góc đặt trên góc AOB. Trên vòng số trong, cạnh OA chỉ số 20, cạnh OB chỉ số 90.', 'A protractor on angle AOB. On the inner ring, side OA is at 20 and side OB is at 90.') },
            options: [
              { text: q('Cạnh OA chưa nằm ở vạch 0', 'Side OA is not on the 0 mark'), correct: true, feedback: q('Chuẩn rồi. Góc AOB chỉ là phần từ 20 đến 90, nên bằng 90 − 20 = 70, tức 70°.', 'Yes! Angle AOB is only the part from 20 to 90: 90 − 20 = 70, so 70°.') },
              { text: q('Nam đọc nhầm vòng số kia', 'Nam read the wrong number ring'), feedback: q('Ở cạnh OB, hai vòng số đều ghi 90 nên không nhầm vòng được. Con xem cạnh OA nằm ở vạch nào.', 'At side OB both rings say 90, so the ring is not the problem. Look at which mark side OA is on.') },
              { text: q('Nam đúng, vì OB chỉ số 90', 'Nam is right: OB shows 90'), feedback: q('Số ở cạnh OB chỉ là số đo góc khi cạnh OA nằm ở vạch 0. Ở đây cạnh OA nằm ở vạch 20.', 'The number at OB is the size only when OA is on 0. Here OA is on 20.') }
            ],
            explain: q('Góc AOB là phần từ 20 đến 90: 90 − 20 = 70, tức 70°.', 'Angle AOB goes from 20 to 90: 90 − 20 = 70, so 70°.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Con cắt một góc giấy đúng 40° rồi xoay ngược tờ giấy cho đỉnh góc chúc xuống dưới. Số đo góc lúc này là bao nhiêu?', 'You cut a 40° paper corner and turn it upside down so the vertex points down. How big is the angle now?'),
            options: [
              { text: q('Vẫn là 40° như lúc đầu', 'Still 40°, just as before'), correct: true, feedback: q('Chính xác! Xoay tờ giấy đổi hướng góc nhưng không làm hai cạnh mở rộng hay khép lại, nên góc vẫn là 40°.', 'Yes! Turning the paper changes direction, not the opening between the two sides, so it stays 40°.') },
              { text: q('Thành 140° vì lộn ngược', '140°: it is upside down'), feedback: q('140 là số ở vòng kia của thước. Xoay tờ giấy không làm hai cạnh mở rộng thêm.', '140 is the number on the other ring of the protractor. Turning the paper does not open the sides wider.') },
              { text: q('Bé hơn 40° vì chúc xuống', 'Under 40°: it points down'), feedback: q('Đỉnh chúc xuống không làm góc hẹp đi. Hai cạnh vẫn mở hệt như ban đầu.', 'Pointing down does not make the angle narrower. The sides open just the same.') }
            ],
            explain: q('Xoay góc sang hướng khác không làm đổi độ mở giữa hai cạnh.', 'Turning an angle to face another way does not change the opening between its sides.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Hãy sắp xếp năm góc sau theo độ mở tăng dần.', 'Arrange these five angles from narrowest to widest.'),
            items: [
              { text: q('Góc 20°', 'A 20° angle') },
              { text: q('Góc 75°', 'A 75° angle') },
              { text: q('Góc vuông', 'A right angle') },
              { text: q('Góc 130°', 'A 130° angle') },
              { text: q('Góc bẹt', 'A straight angle') }
            ],
            wrongFeedback: q('Con đổi góc vuông ra 90° và góc bẹt ra 180° trước, rồi xếp các số đo từ bé đến lớn.', 'Turn the names into sizes first: a right angle is 90°, a straight angle is 180°. Then order the sizes.'),
            explain: q('20° < 75° < 90° (góc vuông) < 130° < 180° (góc bẹt).', '20° < 75° < 90° (right) < 130° < 180° (straight).') },

          { id: 'p-clock', type: 'mcq', kind: 'predict',
            prompt: q('Lúc 9 giờ đúng, hai kim đồng hồ tạo thành góc gì?', 'At exactly 9 o\'clock, what angle do the hands make?'),
            options: [
              { text: q('Góc vuông', 'Right angle'), correct: true, feedback: q('Giỏi lắm. Kim dài chỉ số 12, kim ngắn chỉ số 9, giống lúc 3 giờ nhưng quay sang bên trái. Đó là góc vuông.', 'Yes! Long hand on 12, short hand on 9: like 3 o\'clock but on the left. A right angle.') },
              { text: q('Góc tù', 'Obtuse angle'), feedback: q('Con đang đếm vòng từ 12 qua 3, 6 rồi mới tới 9. Góc giữa hai kim là phần nhỏ, từ 9 lên 12.', 'You went round from 12 past 3 and 6 to 9. The angle between the hands is the small part, from 9 up to 12.') },
              { text: q('Góc bẹt', 'Straight angle'), feedback: q('Lúc 6 giờ hai kim mới thẳng hàng. Lúc 9 giờ kim ngắn nằm ngang, kim dài dựng đứng.', 'Only at 6 do the hands make a line. At 9 the short hand is flat and the long hand stands up.') }
            ],
            explain: q('Lúc 3 giờ và lúc 9 giờ, hai kim đều tạo thành góc vuông.', 'At 3 o\'clock and at 9 o\'clock the hands make a right angle.') },

          { id: 'p-straight', type: 'mcq', kind: 'find-error',
            prompt: q('Hà ghép góc vuông của hai ê ke sát nhau, chung đỉnh, chung một cạnh. Hà bảo được một góc tù. Con thấy sao?', 'Ha puts the right angles of two set squares side by side, sharing a vertex and a side. Ha says they make an obtuse angle. What do you think?'),
            options: [
              { text: q('Hà sai, đó là góc bẹt 180°', 'Ha is wrong: a 180° straight angle'), correct: true, feedback: q('Đúng vậy. 90° + 90° = 180°, hai cạnh ngoài nằm trên một đường thẳng nên đó là góc bẹt.', 'Yes! 90° + 90° = 180°: the two outer sides lie on one straight line, so it is a straight angle.') },
              { text: q('Hà đúng, vì to hơn góc vuông', 'Ha is right: wider than a right angle'), feedback: q('To hơn góc vuông thôi chưa đủ. Góc tù còn phải bé hơn góc bẹt. Con thử cộng hai góc vuông xem.', 'Wider than a right angle is not enough. An obtuse angle is also smaller than a straight angle. Try adding the two right angles.') },
              { text: q('Hà sai, vẫn là góc vuông', 'Ha is wrong: still a right angle'), feedback: q('Một ê ke đã là một góc vuông rồi. Ghép thêm ê ke nữa thì góc phải to hơn.', 'One set square already makes a right angle. With a second one beside it, the angle is bigger.') }
            ],
            explain: q('Hai góc vuông ghép sát nhau: 90° + 90° = 180°, là góc bẹt.', 'Two right angles side by side: 90° + 90° = 180°, a straight angle.') },

          /* Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 4 Unit 7 "Angles and Angle Measurement", CC BY 4.0; words and pictures our own) */
          { id: 'm4-ang-whatif-open', type: 'mcq', kind: 'what-if',
            prompt: q('Góc AOB đang bằng 120°. Nếu khép cạnh OB bớt 30° thì góc AOB thành góc gì?', 'Angle AOB is 120°. If you close side OB by 30°, what kind of angle does AOB become?'),
            figure: { svg: picClose30, alt: q('Góc AOB mở 120 độ với mũi tên cong cho biết cạnh OB khép bớt 30 độ về phía cạnh OA.', 'Angle AOB open to 120 degrees with a curved arrow showing side OB closing by 30 degrees toward OA.') },
            options: [
              { text: q('Góc vuông', 'Right angle'), correct: true, feedback: q('Đúng! Khép bớt 30° từ 120° thì góc mới nhỏ đi đúng bằng một góc vuông.', 'Right! Closing 30° from 120° leaves a right angle.') },
              { text: q('Góc tù', 'Obtuse angle'), feedback: q('120° là góc tù, nhưng khép bớt 30° thì còn bao nhiêu độ? Con tính 120 − 30 rồi gọi tên góc nhé.', '120° is obtuse, but what is left after closing it by 30°? Calculate 120 − 30 and name the angle.') },
              { text: q('Góc nhọn', 'Acute angle'), feedback: q('Góc nhọn phải bé hơn 90°. Con tính 120° bớt 30° còn mấy độ rồi xem thuộc loại góc nào nhé.', 'An acute angle is less than 90°. Work out 120° − 30° and check which type of angle that is.') }
            ],
            explain: q('120° bớt 30° còn 90°, đó là góc vuông.', '120° take away 30° leaves 90°: a right angle.') }
        ]
      },

      apply: {
        intro: q('Góc có ở quanh nhà con, như cuốn sách, máy tính xách tay hay góc trang vở. Con thử gọi tên các góc nhé.', 'Angles are all over your home: a book, a laptop, the corner of a page. Try naming them.'),
        questions: [
          { id: 'a-book', type: 'mcq', kind: 'connect',
            prompt: q('Con mở cuốn sách ra cho nằm phẳng trên bàn. Hai nửa bìa tạo thành góc gì?', 'You open a book so it lies flat on the table. What angle do the two covers make?'),
            figure: { svg: picBook, alt: q('Cuốn sách mở phẳng trên mặt bàn.', 'A book open flat on a table.') },
            options: [
              { text: q('Góc bẹt', 'Straight angle'), correct: true, feedback: q('Đúng rồi. Hai nửa bìa chung gáy sách và nằm trên một đường thẳng, nên là góc bẹt 180°.', 'Yes! The covers meet at the spine and make one straight line: a straight angle, 180°.') },
              { text: q('Góc tù', 'Obtuse angle'), feedback: q('Lúc sách mới mở một nửa thì là góc tù. Còn mở nằm phẳng thì hai bìa đã thẳng hàng rồi.', 'A half-open book makes an obtuse angle. Lying flat, the covers make a straight line.') },
              { text: q('Không có góc nào', 'No angle at all'), feedback: q('Vẫn có góc chứ. Đỉnh là gáy sách, hai cạnh là hai bìa, chỉ là chúng thẳng hàng.', 'There is an angle: the spine is the vertex and the covers are the sides. They are just in a line.') }
            ],
            explain: q('Hai cạnh nằm trên một đường thẳng là góc bẹt, bằng 180°.', 'Two sides on one straight line make a straight angle, 180°.') },

          { id: 'a-laptop', type: 'mcq', kind: 'real-world',
            prompt: q('Màn hình máy tính ngả ra sau như hình. Màn hình và bàn phím tạo thành góc gì?', 'The laptop screen leans back as shown. What angle do the screen and the keyboard make?'),
            figure: { svg: picLaptop, alt: q('Máy tính xách tay nhìn từ bên cạnh, màn hình ngả ra sau, có dấu cung ở góc.', 'A laptop seen from the side, screen leaning back; the angle is marked.') },
            options: [
              { text: q('Góc tù', 'Obtuse angle'), correct: true, feedback: q('Con trả lời đúng rồi. Màn hình ngả ra sau hơn mức dựng đứng nên góc rộng hơn góc vuông nhưng chưa nằm phẳng.', 'Yes! The screen leans back past upright, so it is wider than a right angle and not yet flat.') },
              { text: q('Góc vuông', 'Right angle'), feedback: q('Màn hình dựng thẳng đứng mới là góc vuông. Ở đây màn hình đã ngả ra sau rồi.', 'Only an upright screen makes a right angle. This one leans back.') },
              { text: q('Góc nhọn', 'Acute angle'), feedback: q('Góc nhọn là khi màn hình gập về phía bàn phím. Ở đây màn hình lại ngả ra xa.', 'Acute would be a screen folding towards the keys. This one leans away.') }
            ],
            explain: q('Rộng hơn góc vuông mà chưa thẳng hàng thì là góc tù.', 'Wider than a right angle but not a straight line: obtuse.') },

          { id: 'a-corner', type: 'numeric', kind: 'real-world',
            prompt: q('Mỗi góc của trang vở bằng bao nhiêu độ?', 'How many degrees is each corner of a notebook page?'),
            answer: 90, tolerance: 0, unit: q('độ', 'degrees'),
            commonErrors: [
              { value: 180, feedback: q('180° là góc bẹt, hai cạnh thẳng hàng. Ở góc trang vở, hai mép giấy vuông góc với nhau.', '180° is a straight angle, the sides in one line. At a page corner the two edges meet square.') },
              { value: 45, feedback: q('45° là góc nhọn, nhỏ hơn góc trang vở. Con áp ê ke vào góc trang vở sẽ thấy khít.', '45° is acute, smaller than a page corner. Put a set square on the corner: it fits exactly.') }
            ],
            wrongFeedback: q('Con áp ê ke vào góc trang vở xem. Khít với góc ê ke thì đó là góc gì?', 'Put a set square on the corner. If it fits, what angle is it?'),
            explain: q('Góc trang vở là góc vuông, bằng 90°.', 'The corner of a page is a right angle: 90°.') },

          /* Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 4 Unit 7 "Angles and Angle Measurement", CC BY 4.0; words and pictures our own) */
          { id: 'm4-ang-apply-door', type: 'mcq', kind: 'real-world',
            prompt: q('Cánh cửa tủ mở ra như hình. Góc giữa cánh cửa và mép tủ là góc gì?', 'A cabinet door opens as shown. What angle do the door and cabinet edge make?'),
            figure: { svg: picDoor, alt: q('Nhìn từ trên xuống, cánh cửa tủ mở ra khỏi mép tủ.', 'Top view of a cabinet door opened away from the cabinet edge.') },
            options: [
              { text: q('Góc nhọn', 'Acute angle'), correct: true, feedback: q('Đúng! Áp góc ê ke vào thì cánh cửa nằm lọt trong góc vuông, nên là góc nhọn.', 'Right! Placing a set square shows the door fits inside a right angle, so it is acute.') },
              { text: q('Góc vuông', 'Right angle'), feedback: q('Góc vuông là khi cánh cửa mở thẳng góc với mép tủ. Ở hình này cửa mở hẹp hơn nhiều.', 'A right angle is when the door opens straight out. Here the opening is much narrower.') },
              { text: q('Góc tù', 'Obtuse angle'), feedback: q('Góc tù phải mở rộng hơn góc vuông. Cánh cửa này còn chưa tới góc vuông.', 'An obtuse angle must be wider than a right angle. This door has not reached a right angle yet.') }
            ],
            explain: q('Áp góc vuông của ê ke vào thì cánh cửa nằm lọt bên trong, nên góc giữa cánh cửa và mép tủ là góc nhọn.', 'Comparing with a set square shows the door fits inside a right angle, so the angle is acute.') }
        ],
        mission: q('Con gấp một tờ giấy làm đôi, rồi gấp đôi lần nữa sao cho nếp gấp chồng khít lên nhau. Góc ở chỗ gấp là một góc vuông. Con cầm tờ giấy đó đi quanh nhà, tìm 2 góc nhọn, 2 góc vuông và 2 góc tù nhé.', 'Fold a sheet of paper in half, then in half again so the fold lies exactly on itself. The folded corner is a right angle. Take it around your home and find 2 acute, 2 right and 2 obtuse angles.')
      },

      review: {
        cards: [
          { id: 'parts', front: q('Một góc gồm những phần nào? Con cho ví dụ.', 'What are the parts of an angle? Give an example.'),
            back: q('Một đỉnh và hai cạnh. Ví dụ góc đỉnh O, cạnh OA, OB.', 'One vertex and two sides. For example vertex O with sides OA and OB.'),
            figure: { svg: picParts, alt: q('Góc đỉnh O, cạnh OA, OB.', 'An angle with vertex O, sides OA and OB.') } },
          { id: 'how-measure', front: q('Đo góc bằng thước đo góc như thế nào?', 'How do you measure an angle with a protractor?'),
            back: q('Đặt tâm thước trùng đỉnh, một cạnh đi qua vạch 0. Đọc số ở cạnh kia trên cùng vòng số đó.', 'Put the centre on the vertex and one side through 0. Read the number at the other side on that same ring.'),
            figure: { svg: picRead, alt: q('Thước đo góc đo góc AOB bằng 60°.', 'A protractor measures angle AOB as 60°.') } },
          { id: 'wrong-ring', front: q('Một góc nhọn mà con đọc ra 120°. Vì sao biết là sai?', 'You read an acute angle as 120°. How do you know it is wrong?'),
            back: q('Góc nhọn phải bé hơn góc vuông. Con đã đọc nhầm vòng số, đúng ra là 180° − 120° = 60°.', 'An acute angle is smaller than a right angle. You read the wrong ring: it is really 180° − 120° = 60°.') },
          { id: 'long-sides', front: q('Kéo dài hai cạnh của góc 65° thì độ mở thay đổi ra sao?', 'If you extend both sides of a 65° angle, how does its opening change?'),
            back: q('Độ mở giữ nguyên 65°, vì cạnh dài hay ngắn không làm góc lớn hơn.', 'It stays 65°, because longer or shorter sides do not change the opening.') },
          { id: 'clock-angles', front: q('Trên đồng hồ, lúc nào hai kim tạo góc vuông, lúc nào tạo góc bẹt?', 'On a clock, when do the hands make a right angle, and when a straight angle?'),
            back: q('Lúc 3 giờ (hoặc 9 giờ) là góc vuông. Lúc 6 giờ là góc bẹt 180°.', 'At 3 (or 9) o\'clock: a right angle. At 6 o\'clock: a straight angle, 180°.'),
            figure: { svg: picClock6, alt: q('Lúc 6 giờ, hai kim tạo góc bẹt 180°.', 'At 6 o\'clock the hands make a 180° straight angle.') } },
          { id: 'acute-obtuse', front: q('Góc nhọn và góc tù khác nhau thế nào?', 'How is an acute angle different from an obtuse angle?'),
            back: q('Góc nhọn bé hơn góc vuông. Góc tù lớn hơn góc vuông nhưng bé hơn góc bẹt.', 'An acute angle is smaller than a right angle. An obtuse angle is bigger than a right angle but smaller than a straight angle.') },
          { id: 'straight-angle', front: q('Góc bẹt có phải là góc không? Vì sao?', 'Is a straight angle really an angle? Why?'),
            back: q('Có. Góc bẹt vẫn có một đỉnh và hai cạnh, chỉ là hai cạnh nằm trên một đường thẳng.', 'Yes. It still has one vertex and two sides; the sides just lie on one straight line.') },
          { id: 'rectangle-corners', front: q('Hình chữ nhật ở bài chu vi và diện tích có mấy góc vuông? Kiểm tra bằng gì?', 'How many right angles does a rectangle (from the perimeter and area lesson) have? How can you check?'),
            back: q('Hình chữ nhật có 4 góc vuông. Con áp ê ke vào từng góc để kiểm tra.', 'A rectangle has 4 right angles. Check each corner with a set square.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
