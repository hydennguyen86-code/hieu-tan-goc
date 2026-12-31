/* [Opus] s4-air - Không khí quanh ta (Khoa học 4, Chủ đề Chất). Original text and figures.
 * The syringe, the cup and the tank are drawn by the lab's own model (lessons/s4-air/widgets.js), so pictures and lab match.
 * Counting classes: <circle class="gas"> air particle (a sealed syringe always has 12), <circle class="bubble"> air bubble,
 * <path class="slice n2|o2"> one fifth of the air pie (4 nitrogen + 1 oxygen), <path class="flame"> a burning flame,
 * <path class="smoke"> a candle that has gone out, <path class="paper dry|wet">. tests/s4-air.test.js can count them.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow, onCircle = KL.svg.onCircle;
  var M = KL.widgets['s4-air/air-lab'].model;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', RED = '#dc2626', BLUE = '#1d4ed8', ORANGE = '#c2410c';
  var N2 = '#60a5fa', O2 = '#fb923c';

  /* Local bilingual SVG helper (Rule 91: Grade 4 VI >= 21, EN >= 18, gap >= 1.1 * vi.fs) */
  function T(x, y, vi, en, o) {
    o = o || {};
    var fs = Math.max(21, o.size || 21);
    var efs = Math.max(18, o.enSize || Math.round(fs * 0.86));
    var gap = o.gap || Math.ceil(fs * 1.15);
    var anc = o.anchor || 'middle';
    var w = o.weight || 800;
    var fill = o.fill || INK;
    var efill = o.enFill || MUTED;
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="' + w + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anc + '" font-size="' + efs + '" font-weight="600" fill="' + efill + '">' + en + '</text>' +
      '</g>';
  }
  function lbl(x, y, text, size, fill, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 22) + '" font-weight="800" fill="' + (fill || INK) + '">' + text + '</text>';
  }

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  /* draw `inner` (made for another frame) moved by (x, y) and scaled by k */
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  var L21 = function (fill) { return { size: 21, weight: 800, fill: fill || INK }; };

  /* ---------- small drawings ---------- */
  function particle(x, y, r) { return '<circle class="gas" cx="' + x + '" cy="' + y + '" r="' + (r || 7) + '" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>'; }
  /** a candle standing on y (the table), wick top at y - 46; lit: a flame above it, else a curl of smoke */
  function candle(x, y, lit, k) {
    k = k || 1;
    var top = y - 46 * k, s = '<rect x="' + (x - 11 * k) + '" y="' + top + '" width="' + 22 * k + '" height="' + 46 * k + '" rx="3" fill="#fef9c3" stroke="#a16207" stroke-width="3"/>' +
      '<path d="M' + x + ',' + top + ' L' + x + ',' + (top - 7 * k) + '" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>';
    if (lit) {
      var b = top - 5 * k;
      s += '<path class="flame" d="M' + x + ',' + (b - 30 * k) + ' C' + (x + 13 * k) + ',' + (b - 12 * k) + ' ' + (x + 11 * k) + ',' + b + ' ' + x + ',' + b + ' C' + (x - 11 * k) + ',' + b + ' ' + (x - 13 * k) + ',' + (b - 12 * k) + ' ' + x + ',' + (b - 30 * k) +
        ' Z" fill="#f97316" stroke="#c2410c" stroke-width="2"/>' +
        '<path d="M' + x + ',' + (b - 16 * k) + ' C' + (x + 6 * k) + ',' + (b - 7 * k) + ' ' + (x + 5 * k) + ',' + (b - 2 * k) + ' ' + x + ',' + (b - 2 * k) + ' C' + (x - 5 * k) + ',' + (b - 2 * k) + ' ' + (x - 6 * k) + ',' + (b - 7 * k) + ' ' + x + ',' + (b - 16 * k) + ' Z" fill="#fde047"/>';
    } else {
      var t0 = top - 8 * k;
      s += '<path class="smoke" d="M' + x + ',' + t0 + ' C' + (x - 9 * k) + ',' + (t0 - 6 * k) + ' ' + (x + 9 * k) + ',' + (t0 - 12 * k) + ' ' + x + ',' + (t0 - 18 * k) + ' C' + (x - 9 * k) + ',' + (t0 - 24 * k) + ' ' + (x + 7 * k) + ',' + (t0 - 28 * k) + ' ' + (x + 2 * k) + ',' + (t0 - 32 * k) +
        '" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>';
    }
    return s;
  }
  function table(x1, x2, y) { return '<path d="M' + x1 + ',' + y + ' L' + x2 + ',' + y + '" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>'; }
  /** a glass turned upside down over a candle, standing on y; k scales the glass */
  function coveredCandle(x, y, lit, k) { return at(x - 200 * k, y - 250 * k, k, M.cupSvg(200, 250, {})) + candle(x, y, lit, Math.min(1, k)); }
  /** a child's face looking right; mood 'smile' | 'plain' */
  function face(cx, cy, mood) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="34" fill="#fcd9b6" stroke="#1e293b" stroke-width="3"/>' +
      '<path d="M' + (cx - 34) + ',' + (cy - 6) + ' A34,34 0 0 1 ' + (cx + 34) + ',' + (cy - 6) + ' Q' + cx + ',' + (cy - 22) + ' ' + (cx - 34) + ',' + (cy - 6) + ' Z" fill="#3f2a1d"/>' +
      '<circle cx="' + (cx - 11) + '" cy="' + (cy + 2) + '" r="3.5" fill="#1e293b"/><circle cx="' + (cx + 11) + '" cy="' + (cy + 2) + '" r="3.5" fill="#1e293b"/>' +
      '<path d="M' + cx + ',' + (cy + 4) + ' L' + (cx + 5) + ',' + (cy + 13) + ' L' + cx + ',' + (cy + 14) + '" fill="none" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>' +
      (mood === 'smile' ? '<path d="M' + (cx - 11) + ',' + (cy + 20) + ' Q' + cx + ',' + (cy + 29) + ' ' + (cx + 11) + ',' + (cy + 20) + '" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>'
        : '<path d="M' + (cx - 9) + ',' + (cy + 23) + ' L' + (cx + 9) + ',' + (cy + 23) + '" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>');
  }
  function tick(x, y) { return '<path d="M' + x + ',' + y + ' l10,12 l20,-26" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'; }
  /** a tulip on a stem, stem foot at (x, y) */
  function flower(x, y) {
    return '<path d="M' + x + ',' + y + ' L' + x + ',' + (y - 70) + '" stroke="#15803d" stroke-width="5"/>' +
      '<path d="M' + x + ',' + (y - 30) + ' q18,-4 24,-20 q-18,2 -24,14 Z" fill="#4ade80" stroke="#15803d" stroke-width="2"/>' +
      '<path d="M' + (x - 18) + ',' + (y - 96) + ' L' + (x - 18) + ',' + (y - 74) + ' Q' + x + ',' + (y - 60) + ' ' + (x + 18) + ',' + (y - 74) + ' L' + (x + 18) + ',' + (y - 96) + ' L' + (x + 9) + ',' + (y - 84) +
      ' L' + x + ',' + (y - 98) + ' L' + (x - 9) + ',' + (y - 84) + ' Z" fill="#f43f5e" stroke="#9f1239" stroke-width="3" stroke-linejoin="round"/>';
  }
  /** an ordinary drinking glass standing upright on y */
  function glass(x, y, h, fill) {
    return '<path d="M' + (x - 34) + ',' + (y - h) + ' L' + (x - 26) + ',' + y + ' L' + (x + 26) + ',' + y + ' L' + (x + 34) + ',' + (y - h) + '" fill="' + (fill || 'none') + '" fill-opacity="0.85" stroke="#475569" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>';
  }

  /* ---------- the cup in water ---------- */
  var picHook = card(at(70, 6, 0.8, M.cupScene('up', false, true)) +
    T(72, 46, 'giấy khô', 'dry paper', L21('#b45309')) + arrow(120, 58, 196, 40, MUTED, 4), 232);
  var picDown = card(at(-14, -64, 0.8, M.cupScene('down', false)) +
    T(330, 52, 'giấy khô', 'dry paper', L21(GREEN)) + arrow(280, 54, 184, 70, MUTED, 4) + tick(318, 120) +
    T(330, 174, 'không khí', 'air', L21(BLUE)) + arrow(274, 166, 174, 108, MUTED, 4), 224);
  var picTilt = card(at(-14, -64, 0.8, M.cupScene('tilt', true)) +
    T(330, 62, 'bọt khí', 'bubbles', L21(BLUE)) + arrow(284, 62, 222, 62, MUTED, 4) +
    T(80, 182, 'giấy ướt', 'wet paper', L21(RED)) + arrow(88, 160, 120, 96, MUTED, 4), 228);
  /* the same "empty" cup twice: as we see it, and with its air drawn as particles */
  var picFull = (function () {
    var s = M.cupSvg(100, 140, {}) + T(100, 182, 'trông rỗng', 'looks empty', L21(MUTED));
    s += arrow(165, 92, 225, 92, MUTED, 5);
    s += M.cupSvg(300, 140, {});
    [[278, 62], [304, 58], [326, 66], [274, 88], [298, 84], [322, 92], [270, 116], [294, 112], [318, 120], [338, 108]].forEach(function (p) { s += particle(p[0], p[1]); });
    s += T(300, 182, 'đầy không khí', 'full of air', L21(BLUE));
    return card(s, 228);
  })();
  /* a dry brick at the bottom of a tank: bubbles come out of its tiny holes */
  function brickScene(label) {
    var s = M.tankSvg(40, 40, 230, 166, 60);
    s += '<rect x="100" y="160" width="110" height="42" rx="4" fill="#c2410c" stroke="#7c2d12" stroke-width="3"/>';
    [[116, 172], [140, 186], [166, 170], [190, 188], [124, 192], [180, 178]].forEach(function (h) { s += '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="3" fill="#7c2d12"/>'; });
    [[130, 140, 7], [160, 118, 9], [182, 144, 6], [140, 92, 8], [172, 76, 7]].forEach(function (b) { s += M.bubbleSvg(b[0], b[1], b[2]); });
    if (label) s += T(334, 92, 'bọt khí', 'bubbles', L21(BLUE)) + arrow(290, 92, 192, 82, MUTED, 4) + T(334, 168, 'gạch', 'brick', L21(ORANGE)) + arrow(296, 166, 216, 178, MUTED, 4);
    return card(s, 224);
  }
  var picBrick = brickScene(true);
  /* check: a lump of dry soil dropped into a glass of water */
  var picSoil = (function () {
    var s = '<path d="M140,40 L154,200 L246,200 L260,40" fill="none" stroke="#475569" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>';
    s += '<path d="M143,72 L154,200 L246,200 L257,72 Z" fill="#bfdbfe"/><path d="M143,72 L257,72" stroke="#3b82f6" stroke-width="3"/>';
    s += '<path d="M168,196 Q166,170 186,164 Q204,156 222,168 Q236,182 232,196 Z" fill="#78350f" stroke="#451a03" stroke-width="3"/>';
    [[190, 146, 6], [206, 124, 8], [184, 106, 6], [214, 92, 7]].forEach(function (b) { s += M.bubbleSvg(b[0], b[1], b[2]); });
    s += '<path d="M140,40 L154,200 L246,200 L260,40" fill="none" stroke="#475569" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>';
    return card(s, 220);
  })();

  /* ---------- what air is like ---------- */
  var picClear = (function () {
    var s = flower(290, 194) + glass(200, 194, 114);
    s += '<circle cx="62" cy="118" r="22" fill="#fff" stroke="#1e293b" stroke-width="3"/><circle cx="68" cy="118" r="10" fill="#1e293b"/>';   // an eye
    s += '<path d="M92,118 L268,118" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="8 7"/>';
    s += table(140, 360, 196);
    s += T(200, 30, 'nhìn xuyên qua', 'see right through', L21(BLUE));
    return card(s, 224);
  })();
  var picSmell = card(face(292, 92, 'plain') + arrow(178, 90, 246, 90, BLUE, 5) + arrow(178, 116, 246, 116, BLUE, 5) +
    T(84, 98, 'không khí sạch', 'clean air', L21(BLUE)) +
    T(200, 176, 'không mùi, không vị', 'no smell, no taste', L21(INK)), 222);
  var picShape = (function () {
    var s = '<circle cx="110" cy="78" r="58" fill="#fecaca" fill-opacity="0.8" stroke="#dc2626" stroke-width="4"/>' +
      '<path d="M104,136 L116,136 L110,146 Z" fill="#dc2626"/><path d="M110,146 q-8,8 2,16" fill="none" stroke="' + MUTED + '" stroke-width="2.5"/>';
    [[88, 58], [116, 48], [138, 72], [92, 92], [122, 100], [76, 76], [108, 76]].forEach(function (p) { s += particle(p[0], p[1], 6); });
    s += '<rect x="196" y="62" width="186" height="58" rx="29" fill="#bbf7d0" fill-opacity="0.8" stroke="#15803d" stroke-width="4"/>' +
      '<path d="M196,91 L186,85 L186,97 Z" fill="#15803d"/>';
    [[220, 80], [246, 100], [272, 78], [298, 100], [324, 80], [350, 100], [362, 84]].forEach(function (p) { s += particle(p[0], p[1], 6); });
    s += T(110, 190, 'tròn', 'round', L21(RED)) + T(290, 160, 'dài', 'long', L21(GREEN));
    return card(s, 234);
  })();

  /* ---------- squeeze and spread: the sealed syringe (always 12 particles) ---------- */
  function syr(v, extra) { return at(2, 78, 1, M.syringeSvg(v)) + (extra || ''); }
  var picSyr10 = card(syr(10, lbl(104, 184, '10 ml', 26, BLUE) + T(296, 180, '12 hạt', '12 particles', L21(INK))), 228);
  var picSyr5 = card(syr(5, arrow(330, 158, 260, 158, RED, 6) + lbl(72, 184, '5 ml', 26, RED) + T(190, 184, 'vẫn 12 hạt', 'still 12', L21(INK))), 230);
  /* check: two sealed syringes, pushed in by different amounts (12 particles each) */
  var picSyrTwo = card(at(2, 66, 1, M.syringeSvg(8)) + lbl(358, 75, '8 ml', 26, BLUE) +
    at(2, 206, 1, M.syringeSvg(5)) + lbl(358, 215, '5 ml', 26, RED), 276);
  var picSyrBack = card(syr(10, arrow(230, 158, 330, 158, GREEN, 6) + lbl(104, 186, '10 ml', 26, GREEN) + T(310, 190, 'thả tay', 'let go', L21(GREEN))), 236);
  /* a bicycle pump pushing air into a tyre */
  var picPump = (function () {
    var s = '', cx = 110, cy = 112;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="74" fill="none" stroke="#1e293b" stroke-width="16"/><circle cx="' + cx + '" cy="' + cy + '" r="62" fill="none" stroke="#94a3b8" stroke-width="4"/>';
    for (var d = 0; d < 360; d += 30) { var p = onCircle(cx, cy, 60, d); s += '<path d="M' + cx + ',' + cy + ' L' + p.x + ',' + p.y + '" stroke="#94a3b8" stroke-width="2"/>'; }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="8" fill="#475569"/>';
    var valve = onCircle(cx, cy, 64, 45);
    s += '<path d="M' + valve.x + ',' + valve.y + ' C210,40 250,230 300,196" fill="none" stroke="#475569" stroke-width="6" stroke-linecap="round"/>';
    s += '<rect x="282" y="86" width="38" height="112" rx="6" fill="#e0f2fe" stroke="#475569" stroke-width="4"/>';
    [[294, 120], [308, 136], [294, 152], [308, 168], [298, 184]].forEach(function (pt) { s += particle(pt[0], pt[1], 6); });
    s += '<rect x="297" y="40" width="8" height="48" fill="#94a3b8" stroke="#475569" stroke-width="2"/><rect x="262" y="30" width="78" height="14" rx="7" fill="#64748b"/>';
    s += arrow(366, 26, 366, 84, RED, 6);
    return card(s, 220);
  })();
  /* a-tyre diagram: soft tyre + pump -> firm tyre (?) without leaking answer */
  var picTyreAsk = card(
    '<ellipse cx="86" cy="116" rx="52" ry="38" fill="#f1f5f9" stroke="#334155" stroke-width="10"/>' +
    T(86, 200, 'lốp mềm', 'soft tyre', L21(MUTED)) +
    arrow(156, 114, 230, 114, BLUE, 6) +
    T(193, 62, 'bơm thêm', 'pump air', L21(BLUE)) +
    '<circle cx="310" cy="114" r="52" fill="#e0f2fe" stroke="#1e293b" stroke-width="12"/>' +
    lbl(310, 126, '?', 38, ORANGE) +
    T(310, 200, 'lốp căng', 'firm tyre', L21(GREEN)), 248);

  /* ---------- what air is made of: a pie in 5 equal parts, 4 nitrogen + 1 oxygen ---------- */
  function airPie(cx, cy, r) {
    var s = '';
    for (var i = 0; i < 5; i++) {
      var a = onCircle(cx, cy, r, i * 72), b = onCircle(cx, cy, r, (i + 1) * 72), n2 = i < 4;
      s += '<path class="slice ' + (n2 ? 'n2' : 'o2') + '" d="M' + cx + ',' + cy + ' L' + a.x + ',' + a.y + ' A' + r + ',' + r + ' 0 0 1 ' + b.x + ',' + b.y + ' Z" fill="' + (n2 ? N2 : O2) +
        '" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>';
    }
    return s;
  }
  var picPie = card(airPie(110, 116, 90) +
    '<rect x="222" y="34" width="26" height="26" rx="5" fill="' + N2 + '"/>' + lbl(314, 56, 'nitrogen', 22, BLUE) + T(314, 88, 'khoảng 4/5', 'about 4/5', L21(BLUE)) +
    '<rect x="222" y="138" width="26" height="26" rx="5" fill="' + O2 + '"/>' + lbl(314, 160, 'oxygen', 22, ORANGE) + T(314, 192, 'khoảng 1/5', 'about 1/5', L21(ORANGE)), 238);
  var picOthers = (function () {
    // a cold glass with drops of water on the outside: water vapour from the air
    var s = glass(96, 156, 110, '#e0f2fe');
    [[60, 76], [128, 70], [64, 110], [132, 104], [70, 138], [124, 136]].forEach(function (d) { s += '<path d="M' + d[0] + ',' + (d[1] - 7) + ' q5,8 0,12 q-5,-4 0,-12 Z" fill="#3b82f6"/>'; });
    s += '<rect x="80" y="86" width="20" height="20" rx="3" fill="#fff" stroke="#93c5fd" stroke-width="2"/><rect x="96" y="114" width="18" height="18" rx="3" fill="#fff" stroke="#93c5fd" stroke-width="2"/>';
    s += T(96, 186, 'hơi nước', 'water vapour', L21(BLUE));
    // a sunbeam through a window, with specks of dust floating in it
    s += '<rect x="232" y="14" width="56" height="44" fill="#fef9c3" stroke="#92400e" stroke-width="4"/><path d="M260,14 L260,58 M232,36 L288,36" stroke="#92400e" stroke-width="3"/>';
    s += '<path d="M236,58 L286,58 L366,158 L290,158 Z" fill="#fde68a" fill-opacity="0.6"/>';
    [[266, 78], [286, 94], [296, 118], [314, 106], [322, 140], [338, 130], [302, 146], [282, 122]].forEach(function (d) { s += '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="3" fill="#78716c"/>'; });
    s += T(310, 186, 'bụi', 'dust', L21('#57534e'));
    return card(s, 232);
  })();

  /* ---------- oxygen: burning and breathing ---------- */
  var picCandle = card(table(60, 340, 190) + candle(200, 190, true, 1.3) +
    arrow(96, 112, 160, 120, BLUE, 5) + arrow(304, 112, 240, 120, BLUE, 5) +
    T(80, 62, 'không khí', 'air', L21(BLUE)) + T(320, 62, 'không khí', 'air', L21(BLUE)), 220);
  var picCandleOut = card(table(30, 370, 176) + coveredCandle(100, 176, true, 1) + arrow(170, 120, 230, 120, MUTED, 5) + coveredCandle(300, 176, false, 1) +
    T(100, 206, 'lúc đầu', 'at first', L21(INK)) + T(300, 206, 'một lúc sau', 'a little later', L21(INK)), 250);
  /* p-whatif: when each candle went out; the cups are left out on purpose, their size is the question */
  var picOutTimes = card(table(40, 360, 146) + candle(110, 146, false, 1) + candle(290, 146, false, 1) +
    lbl(62, 118, 'A', 28, INK) + lbl(242, 118, 'B', 28, INK) +
    T(110, 180, '10 giây', '10 seconds', L21(INK)) + T(290, 180, '25 giây', '25 seconds', L21(INK)), 224);
  var picCupsLater = card(table(20, 380, 176) + coveredCandle(100, 176, false, 0.8) + coveredCandle(290, 176, true, 1.35) +
    T(100, 206, 'tắt trước', 'out first', L21(RED)) + T(290, 206, 'còn cháy', 'still burning', L21(GREEN)), 250);
  var picBreathe = (function () {
    var s = face(112, 106, 'smile') + '<path d="M80,140 Q112,176 144,140 L156,200 L68,200 Z" fill="#38bdf8" stroke="#1e293b" stroke-width="3"/>';
    s += arrow(290, 112, 154, 118, BLUE, 5);
    [[200, 90], [240, 92], [200, 146], [262, 150]].forEach(function (p) { s += particle(p[0], p[1], 6); });
    s += '<circle class="o2" cx="231" cy="146" r="7" fill="' + O2 + '" stroke="#c2410c" stroke-width="2"/>' + arrow(276, 174, 240, 154, ORANGE, 3);
    s += T(290, 56, 'hít vào', 'breathe in', L21(BLUE)) + lbl(300, 194, 'oxygen', 22, ORANGE);
    return card(s, 224);
  })();
  /* a plastic bag swung through the air and tied: it puffs up */
  var picBag = card('<path d="M176,66 C96,70 70,130 92,178 C104,204 140,206 200,206 C260,206 296,204 308,178 C330,130 304,70 224,66 Z" fill="#f1f5f9" fill-opacity="0.95" stroke="#64748b" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M176,66 L190,40 L210,40 L224,66" fill="#e2e8f0" stroke="#64748b" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M190,40 L180,18 M200,40 L200,14 M210,40 L222,18" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M186,44 L214,44" stroke="#dc2626" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M150,96 q-14,44 -2,92 M254,92 q16,48 2,96" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>', 220);

  /* ---------- summary: the whole lesson on one spine ---------- */
  var figMap = (function () {
    var rowH = 102, top = 88, s = '<svg viewBox="0 0 400 606" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="606" rx="16" fill="#f8fafc"/>';
    s += '<rect x="100" y="6" width="200" height="72" rx="22" fill="#e0f2fe" stroke="#0369a1" stroke-width="4"/>' + T(200, 36, 'Không khí', 'Air', { size: 24, weight: 800, fill: '#0369a1' });
    s += '<path d="M24,66 L24,' + (top + 4 * rowH + 44) + '" stroke="#0369a1" stroke-width="4"/><path d="M100,40 L24,40 L24,66" fill="none" stroke="#0369a1" stroke-width="4"/>';
    var rows = [
      { pic: M.tankSvg(52, 10, 88, 70, 22) + at(96 - 100, 74 - 125, 0.5, M.cupSvg(200, 250, { paper: 'dry', water: 0.12 })), vi: 'Có ở khắp nơi', en: 'It is everywhere', fill: BLUE },
      { pic: at(4, -6, 0.46, flower(200, 186) + glass(200, 190, 120)), vi: 'Trong suốt', en: 'See-through', fill: INK },
      { pic: at(48, 44, 0.25, M.syringeSvg(5)), vi: 'Nén lại, giãn ra', en: 'Squeezes, spreads', fill: RED },
      { pic: airPie(96, 44, 40), plain1: '4/5 nitrogen', plain2: '1/5 oxygen', fill: BLUE },
      { pic: candle(96, 86, true, 1.1), vi: 'Giúp cháy và thở', en: 'To burn, breathe', fill: ORANGE }
    ];
    rows.forEach(function (r, i) {
      var y = top + i * rowH;
      s += '<path d="M24,' + (y + 44) + ' L44,' + (y + 44) + '" stroke="#0369a1" stroke-width="4"/>';
      s += '<rect x="44" y="' + y + '" width="104" height="88" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>';
      s += '<g transform="translate(0 ' + y + ')">' + r.pic + '</g>';
      if (r.plain1) s += lbl(160, y + 36, r.plain1, 22, BLUE, 'start') + lbl(160, y + 70, r.plain2, 22, ORANGE, 'start');
      else s += T(160, y + 38, r.vi, r.en, { size: 21, weight: 800, fill: r.fill, anchor: 'start' });
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 's4-air',
    version: 4,
    minutes: 25,
    summary: q('Cái cốc trông rỗng, úp xuống nước mà giấy trong cốc vẫn khô. Trong cốc có gì nhỉ?', 'An empty-looking cup goes into water, yet the paper inside stays dry. What is in the cup?'),

    terms: [
      { vi: 'không khí', en: 'air', note: q('có ở khắp nơi, cả trong chỗ rỗng của đồ vật', 'it is everywhere, even in the empty spaces of things') },
      { vi: 'trong suốt', en: 'transparent', note: q('nhìn xuyên qua được', 'you can see through it') },
      { vi: 'bị nén lại', en: 'squeezed (compressed)', note: q('ép cho chiếm ít chỗ hơn', 'pushed into less space') },
      { vi: 'giãn ra', en: 'spread out (expand)', note: q('chiếm nhiều chỗ hơn', 'takes up more space') },
      { vi: 'khí nitrogen', en: 'nitrogen', note: q('chiếm khoảng 4/5 không khí', 'about 4/5 of the air') },
      { vi: 'khí oxygen', en: 'oxygen', note: q('chiếm khoảng 1/5 không khí, cần cho sự cháy và sự thở', 'about 1/5 of the air, needed for burning and breathing') },
      { vi: 'khí carbon dioxide', en: 'carbon dioxide', note: q('chỉ có một ít trong không khí', 'only a little of it in the air') },
      { vi: 'hơi nước', en: 'water vapour' },
      { vi: 'sự cháy', en: 'burning' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cách bảo vệ bầu không khí trong lành mỗi ngày', en: 'How to keep the air clean every day' },
        url: 'https://www.youtube.com/watch?v=4i-lp7FDSgE' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm tìm không khí và tính chất không khí', en: 'Experiments on where air is and its properties' },
        url: 'https://www.youtube.com/watch?v=OKhN51CFzNs' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Các thành phần chính có trong không khí', en: 'Main gases and components of air' },
        url: 'https://www.youtube.com/watch?v=iWr5Hcj14Iw' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Không khí chiếm chỗ: thí nghiệm úp cốc (tiếng Anh)', 'Air takes up space: the cup experiment (English)'),
        url: search('air takes up space cup and paper experiment for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Tính chất của không khí cho trẻ em (tiếng Anh)', 'Properties of air for kids (English)'),
        url: search('properties of air for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Con nhét một nắm giấy khô vào đáy cốc, rồi úp ngược cốc ấn thẳng xuống chậu nước.', 'You push a ball of dry paper into the bottom of a cup. Then you turn the cup upside down and push it straight down into a tank of water.'),
        figure: { svg: picHook, alt: q('Cái cốc úp ngược, dưới đáy có giấy khô, sắp ấn xuống chậu nước.', 'An upside-down cup with dry paper at the bottom, about to be pushed into a tank of water.') },
        prompt: q('Giấy trong cốc có bị ướt không?', 'Will the paper in the cup get wet?'),
        options: [
          { text: q('Ướt hết, vì cốc rỗng nên nước tràn vào', 'All wet: the cup is empty, so water rushes in') },
          { text: q('Vẫn khô, vì nước không vào đầy cốc', 'Still dry: the water does not fill the cup') },
          { text: q('Ướt một nửa, vì nước lên đến giữa cốc', 'Half wet: the water rises to the middle') }
        ],
        answer: 1,
        reveal: q('Giấy vẫn khô! Cốc trông rỗng nhưng thật ra đầy không khí. Không khí chiếm chỗ nên nước chỉ vào được một chút ở miệng cốc.\nCon thử ngay trong phần thí nghiệm nhé.', 'The paper stays dry! The cup looks empty, but it is full of air. The air takes up the space, so water only gets a little way in.\nTry it yourself in the experiment.')
      },

      explore: {
        intro: q('Có hai thí nghiệm là **xi lanh bịt kín** và **úp cốc xuống nước**. Con bấm các nút to để làm thử.', 'Two experiments: a **sealed syringe** and a **cup in water**. Press the big buttons to try them.'),
        widget: 's4-air/air-lab',
        tasks: [
          { id: 'squeeze', auto: true, text: q('Con bấm “Nén vào” đến khi không ấn được nữa. Số hạt khí có ít đi không?', 'Press “Push in” until it will not go further. Are there fewer air particles?') },
          { id: 'spring-back', auto: true, text: q('Khi đang nén, con bấm “Thả tay”. Pít-tông chạy đi đâu?', 'While the air is squeezed, press “Let go”. Where does the piston go?') },
          { id: 'dry-paper', auto: true, text: q('Sang thí nghiệm úp cốc. Con úp thẳng cốc xuống rồi nhấc lên. Giấy khô hay ướt?', 'Go to the cup. Push it straight down, then lift it. Is the paper dry or wet?') },
          { id: 'bubbles', auto: true, text: q('Úp thẳng cốc xuống rồi nghiêng cốc. Con thấy gì nổi lên?', 'Push the cup straight down, then tilt it. What comes up?') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Con không nhìn thấy không khí, nhưng không khí có ở khắp nơi, cả trong cái cốc “rỗng”.', 'You cannot see air. But it is everywhere, even in an “empty” cup.') },
          { type: 'chain', title: q('Trong cốc “rỗng” có gì?', 'What is in the “empty” cup?'), items: [
            { svg: picDown, alt: q('Cốc úp thẳng dưới nước. Nước chỉ vào một chút ở miệng cốc, phần trên là không khí, giấy khô.', 'The cup pushed straight under water. Water only gets a little way in; above it is air, and the paper is dry.'),
              text: q('Úp thẳng cốc xuống nước. Nước không vào đầy cốc, giấy vẫn khô.', 'Push the cup straight down. Water does not fill it, and the paper stays dry.') },
            { svg: picTilt, alt: q('Cốc nghiêng dưới nước. Bọt khí thoát ra ở miệng cốc và nổi lên, nước vào đầy cốc, giấy ướt.', 'The cup tilted under water. Air bubbles escape at the rim and rise, water fills the cup, the paper is wet.'),
              text: q('Nghiêng cốc thì bọt khí thoát ra. Nước tràn vào, giấy ướt.', 'Tilt the cup and air bubbles out. Water flows in and the paper gets wet.') },
            { svg: picFull, alt: q('Hai cái cốc giống nhau. Cốc bên trái trông rỗng. Cốc bên phải vẽ thêm các hạt không khí ở bên trong.', 'Two identical cups. The left one looks empty. The right one shows the air particles inside.'),
              text: q('Vậy cốc “rỗng” đầy không khí. Không khí chiếm chỗ trong cốc.', 'So the “empty” cup is full of air. Air takes up space.') },
            { svg: picBrick, alt: q('Viên gạch khô nằm dưới đáy chậu nước, bọt khí nổi lên từ các lỗ nhỏ.', 'A dry brick at the bottom of a tank of water, with bubbles rising from its tiny holes.'),
              text: q('Gạch có lỗ nhỏ chứa không khí. Thả vào nước, bọt khí nổi lên.', 'A brick has tiny holes full of air. In water, bubbles come up.') }
          ] },
          { type: 'check', question: { id: 'c-soil', type: 'mcq',
            prompt: q('Thả cục đất khô vào cốc nước, con thấy bọt khí nổi lên. Bọt khí từ đâu ra?', 'You drop a lump of dry soil into water and see bubbles. Where do they come from?'),
            figure: { svg: picSoil, alt: q('Cục đất khô nằm ở đáy cốc nước, có bọt khí nổi lên.', 'A lump of dry soil at the bottom of a glass of water, with bubbles rising.') },
            options: [
              { text: q('Không khí trong khe đất', 'Air from the gaps in the soil'), correct: true, feedback: q('Đúng rồi. Đất khô có nhiều khe nhỏ chứa không khí. Nước tràn vào chiếm chỗ, đẩy không khí ra thành bọt.', 'Yes. Dry soil has tiny gaps full of air. Water takes their place and pushes the air out as bubbles.') },
              { text: q('Nước gặp đất thì sôi lên', 'The water boils when it meets soil'), feedback: q('Nước vẫn mát chứ không hề sôi. Con nghĩ xem có thứ gì vốn ở sẵn trong cục đất khô.', 'The water is still cool, not boiling at all. Think about what was already inside the dry lump of soil.') },
              { text: q('Cục đất tan ra biến thành khí', 'The soil melts and turns into gas'), feedback: q('Đất không biến thành khí đâu, cục đất vẫn nằm ở đáy cốc. Con nghĩ xem nước đã đẩy thứ gì ra.', 'Soil does not turn into gas; the lump stays at the bottom. Think about what the water pushed out.') }
            ],
            explain: q('Chỗ rỗng trong đồ vật có không khí. Nước vào chiếm chỗ thì không khí thoát ra.', 'The empty spaces in things hold air. When water takes their place, the air comes out.') } },
          { type: 'callout', kind: 'myth', text: q('**“Cốc rỗng là không có gì.”** Chưa đúng. Không nhìn thấy không có nghĩa là không có. Cốc “rỗng” chứa đầy không khí.', '**“An empty cup has nothing in it.”** Not quite. Not seeing something does not mean it is not there. The “empty” cup is full of air.') },
          { type: 'chain', title: q('Không khí như thế nào?', 'What is air like?'), items: [
            { svg: picClear, alt: q('Một con mắt nhìn qua cái cốc không và thấy rõ bông hoa phía sau.', 'An eye looks through an empty glass and sees the flower behind it clearly.'),
              text: q('Không khí trong suốt, không màu nên con nhìn xuyên qua được.', 'Air is clear and has no colour, so you can see through it.') },
            { svg: picSmell, alt: q('Một bạn nhỏ hít không khí sạch vào mũi, không thấy mùi, không thấy vị.', 'A child breathes in clean air: no smell, no taste.'),
              text: q('Hít thở không khí sạch, con không thấy mùi hay vị gì.', 'When you breathe clean air, there is no smell and no taste.') },
            { svg: picShape, alt: q('Quả bóng bay tròn và quả bóng bay dài, bên trong đều có không khí.', 'A round balloon and a long balloon, both with air inside.'),
              text: q('Không khí trong bóng tròn thì tròn, trong bóng dài thì dài.', 'Air in a round balloon is round. In a long balloon it is long.') }
          ] },
          { type: 'chain', title: q('Không khí bị nén lại và giãn ra', 'Air can be squeezed and can spread out'), items: [
            { svg: picSyr10, alt: q('Xi lanh bịt kín đầu, chứa 10 ml không khí, vẽ 12 hạt khí.', 'A sealed syringe holding 10 ml of air, drawn as 12 particles.'),
              text: q('Bịt kín đầu xi lanh. Trong xi lanh chỉ có không khí.', 'Seal the tip of a syringe. Only air is inside.') },
            { svg: picSyr5, alt: q('Ấn pít-tông, không khí còn 5 ml, vẫn đủ 12 hạt nhưng sát nhau hơn.', 'The piston pushed in to 5 ml: still 12 particles, closer together.'),
              text: q('Ấn vào, không khí bị nén lại. Các hạt khí sát nhau hơn.', 'Push in: the air is squeezed. The particles are closer together.') },
            { svg: picSyrBack, alt: q('Thả tay, pít-tông lùi về 10 ml, 12 hạt khí giãn ra như cũ.', 'Let go: the piston moves back to 10 ml and the 12 particles spread out again.'),
              text: q('Thả tay, không khí giãn ra và đẩy pít-tông lùi lại.', 'Let go: the air spreads out and pushes the piston back.') },
            { svg: picPump, alt: q('Cái bơm xe đạp nối với bánh xe. Ấn bơm đẩy khí vào bánh.', 'A bicycle pump joined to a wheel. Pushing the pump sends air into the tyre.'),
              text: q('Bơm xe đạp đẩy thêm khí vào ruột xe cho bánh căng.', 'A bicycle pump pushes more air into the tube so the wheel gets firm.') }
          ] },
          { type: 'check', question: { id: 'c-syringe', type: 'mcq',
            prompt: q('Hai xi lanh bịt kín lúc đầu giống hệt nhau. Con ấn như hình. Bên nào nhiều hạt khí hơn?', 'Two sealed syringes start out the same. You push them in as shown. Which has more air particles?'),
            figure: { svg: picSyrTwo, alt: q('Hai xi lanh bịt kín đầu. Xi lanh trên bị ấn còn 8 ml, xi lanh dưới bị ấn còn 5 ml.', 'Two sealed syringes. The top one is pushed in to 8 ml, the bottom one to 5 ml.') },
            options: [
              { text: q('Bằng nhau, vì khí không thoát ra', 'The same: no air can get out'), correct: true, feedback: q('Chính xác. Đầu xi lanh bịt kín nên hạt khí không ra, không vào. Ấn nhiều hay ít thì số hạt vẫn thế.', 'Yes. The tip is sealed, so no particle gets in or out. A big push or a small push keeps the same number.') },
              { text: q('Bên 8 ml, vì còn rộng chỗ hơn', 'The 8 ml one: it has more room'), feedback: q('Rộng hơn thì các hạt xa nhau hơn, chứ không có thêm hạt nào. Con thử đếm hạt trong hình nhé.', 'More room means the particles are further apart, not that there are more. Try counting them.') },
              { text: q('Bên 5 ml, vì hạt chen sát hơn', 'The 5 ml one: it is crowded'), feedback: q('Trông đông hơn vì các hạt bị dồn sát lại, chứ không có thêm hạt nào. Con thử đếm hạt trong hình nhé.', 'It looks crowded because the particles are pushed together, not because there are more. Try counting them.') }
            ],
            explain: q('Nén không khí không làm mất hay thêm hạt khí. Các hạt chỉ sát lại gần nhau.', 'Squeezing air does not remove or add particles. They just move closer together.') } },
          { type: 'callout', kind: 'model', text: q('Hạt khí trong hình vẽ to lên cho con dễ thấy. Thật ra hạt khí nhỏ lắm, mắt thường không nhìn thấy được.', 'The air particles are drawn big so you can see them. Real ones are far too small to see.') },
          { type: 'chain', title: q('Không khí gồm những gì?', 'What is air made of?'), items: [
            { svg: picPie, alt: q('Hình tròn chia thành năm phần bằng nhau: bốn phần xanh là khí nitrogen, một phần cam là khí oxygen.', 'A circle in five equal slices: four blue slices are nitrogen, one orange slice is oxygen.'),
              text: q('Khoảng 4/5 không khí là khí nitrogen, khoảng 1/5 là khí oxygen.', 'About 4/5 of the air is nitrogen and about 1/5 is oxygen.') },
            { svg: picOthers, alt: q('Cốc nước đá có giọt nước đọng bên ngoài. Tia nắng qua cửa sổ có bụi bay lơ lửng.', 'A glass of ice water with drops on the outside. A sunbeam through a window with dust floating in it.'),
              text: q('Còn có một ít khí carbon dioxide, hơi nước và bụi.', 'There is also a little carbon dioxide, water vapour and dust.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Trong không khí, oxygen nhiều nhất.”** Chưa đúng. Ta cần oxygen để thở, nhưng khí nitrogen mới chiếm tới khoảng 4/5 không khí.', '**“Air is mostly oxygen.”** Not quite. We need oxygen to breathe, yet nitrogen actually makes up about 4/5 of the air.') },
          { type: 'chain', title: q('Khí oxygen để làm gì?', 'What is oxygen for?'), items: [
            { svg: picCandle, alt: q('Cây nến đang cháy, không khí xung quanh đi vào ngọn lửa.', 'A burning candle, with air moving in to the flame.'),
              text: q('Nến cháy được là nhờ khí oxygen trong không khí.', 'A candle burns thanks to the oxygen in the air.') },
            { svg: picCandleOut, alt: q('Cây nến bị úp cốc. Lúc đầu nến còn cháy, một lúc sau nến tắt và bốc khói.', 'A candle under a glass. At first it burns; a little later it goes out and smokes.'),
              text: q('Đậy kín cốc, khí mới không vào được nên ngọn lửa tắt dần.', 'Cover it tight: no fresh air gets in, so the flame fades out.') },
            { svg: picCupsLater, alt: q('Hai cây nến giống nhau. Cây bên trái đã tắt, cây bên phải vẫn còn cháy.', 'Two identical candles. The left one is out; the right one still burns.'),
              text: q('Khoang chứa nhiều không khí hơn giúp lửa duy trì lâu hơn.', 'A bigger air space lets the flame keep burning longer.') },
            { svg: picBreathe, alt: q('Một bạn nhỏ hít không khí vào, trong đó có khí oxygen.', 'A child breathes in air, which has oxygen in it.'),
              text: q('Người và động vật cũng cần khí oxygen để thở.', 'People and animals need oxygen to breathe too.') }
          ] },
          { type: 'check', question: { id: 'c-candle', type: 'mcq',
            prompt: q('Nến đang cháy yếu dần trong cốc úp. Người lớn nên làm gì để giữ lửa cháy tiếp?', 'A candle under a cup is fading. What should an adult do to keep it burning?'),
            figure: { svg: picCandleOut, alt: q('Nến bị úp cốc, lúc đầu cháy, một lúc sau tắt.', 'A candle under a glass: burning at first, out a little later.') },
            options: [
              { text: q('Nhấc cốc lên để không khí mới vào', 'Lift the cup to let fresh air in'), correct: true, feedback: q('Đúng lắm. Nhấc cốc lên cho không khí mang thêm oxygen vào thì ngọn lửa mới cháy tiếp được.', 'Yes. Lifting the cup lets fresh air with oxygen in so the flame can keep burning.') },
              { text: q('Đổi sang cốc nhỏ hơn cho ấm nến', 'Use a smaller cup to keep it warm'), feedback: q('Lửa cần khí mới chứ không cần ấm hơn. Úp cốc nhỏ, không khí càng ít nên nến vẫn tắt.', 'The flame needs fresh air, not warmth. A smaller cup holds even less air, so it still goes out.') },
              { text: q('Dán mép cốc thật kín xuống mặt bàn', 'Seal the cup rim tightly to the table'), feedback: q('Dán kín thì khí mới không vào được, lửa vẫn tắt.', 'Sealed tight, no fresh air gets in, so the flame still goes out.') }
            ],
            explain: q('Sự cháy cần khí oxygen liên tục từ không khí mới. Không còn đủ oxygen thì lửa tắt.', 'Burning needs a steady supply of oxygen from fresh air. Without enough of it, the flame goes out.') } },
          { type: 'callout', kind: 'warning', text: q('Thí nghiệm với nến chỉ làm khi có bố mẹ hoặc người lớn ở bên cạnh. Con tuyệt đối không tự đốt lửa.', 'Only do the candle experiment with a parent or adult beside you. Never light a flame on your own.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ không khí có 5 nhánh. Có ở khắp nơi: cốc úp dưới nước, giấy khô. Trong suốt, không màu: nhìn thấy bông hoa qua cốc. Nén lại, giãn ra: xi lanh bịt kín. Khoảng 4/5 là nitrogen, 1/5 là oxygen: hình tròn chia thành năm phần bằng nhau. Cần cho sự cháy và sự thở: cây nến đang cháy.', 'A map of air with 5 branches. It is everywhere: a cup under water with dry paper. Clear, no colour: a flower seen through a glass. It squeezes and spreads: a sealed syringe. About 4/5 nitrogen, 1/5 oxygen: a five-slice circle. Needed to burn and breathe: a burning candle.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picDown, alt: q('Cốc úp thẳng dưới nước, giấy vẫn khô.', 'A cup pushed straight under water, the paper still dry.'), text: q('Cốc “rỗng” vẫn đầy không khí.', 'An “empty” cup is full of air.') },
          { svg: picClear, alt: q('Nhìn qua cái cốc rỗng thấy rõ bông hoa.', 'Seeing a flower clearly through an empty glass.'), text: q('Không khí trong suốt, không màu, không mùi.', 'Air is clear, with no colour or smell.') },
          { svg: picSyr5, alt: q('Xi lanh bịt kín bị nén còn 5 ml, vẫn 12 hạt khí.', 'A sealed syringe squeezed to 5 ml, still 12 particles.'), text: q('Không khí nén lại được, giãn ra được.', 'Air can be squeezed and can spread out.') },
          { svg: picPie, alt: q('Hình tròn chia năm phần bằng nhau: bốn phần nitrogen, một phần oxygen.', 'A circle in five slices: four nitrogen, one oxygen.'), text: q('Khoảng 4/5 là nitrogen, 1/5 là oxygen.', 'About 4/5 nitrogen and 1/5 oxygen.') },
          { svg: picCandleOut, alt: q('Nến bị úp cốc tắt dần.', 'A candle under a glass goes out.'), text: q('Oxygen cần cho sự cháy và sự thở.', 'Oxygen is needed to burn and to breathe.') }
        ],
        links: [{"lesson":"s4-wind","note":{"vi":"Sự chênh lệch nhiệt độ làm không khí chuyển động tạo nên gió ở bài tiếp theo.","en":"Temperature differences move air and create wind in the next lesson."}},{"lesson":"c6-oxygen-air","note":{"vi":"Lên lớp 6, con sẽ tìm ra tỉ lệ khí oxygen chính xác hơn 1/5.","en":"In grade 6 you will find a more exact share of oxygen than 1/5."}}]
      },

      practice: {
        questions: [
          { id: 'p-props', type: 'classify', kind: 'explain',
            prompt: q('Câu nào đúng với không khí, câu nào không đúng?', 'Which sentences are true about air, and which are not?'),
            buckets: [ { id: 'yes', label: q('Đúng với không khí', 'True about air') }, { id: 'no', label: q('Không đúng', 'Not true') } ],
            items: [
              { text: q('Trong suốt, nhìn xuyên qua được', 'Clear, you can see through it'), bucket: 'yes', feedback: q('Đúng, con nhìn qua không khí thấy rõ mọi vật.', 'Yes, you see things clearly through air.') },
              { text: q('Không màu', 'Has no colour'), bucket: 'yes', feedback: q('Đúng, không khí không có màu.', 'Yes, air has no colour.') },
              { text: q('Có mùi thơm', 'Smells nice'), bucket: 'no', feedback: q('Không khí sạch không có mùi.', 'Clean air has no smell.') },
              { text: q('Có hình dạng riêng như hòn đá', 'Has its own shape, like a stone'), bucket: 'no', feedback: q('Không khí có hình của vật chứa, vào bóng tròn thì tròn, vào bóng dài thì dài.', 'Air takes the shape of what holds it: round in a round balloon, long in a long one.') },
              { text: q('Nén lại được', 'Can be squeezed'), bucket: 'yes', feedback: q('Đúng, như khi ấn xi lanh bịt kín.', 'Yes, like pushing in a sealed syringe.') },
              { text: q('Giãn ra được', 'Can spread out'), bucket: 'yes', feedback: q('Đúng, thả tay thì không khí bị nén giãn ra, đẩy pít-tông lùi lại.', 'Yes, let go and squeezed air spreads out and pushes the piston back.') }
            ],
            explain: q('Không khí trong suốt, không màu, không mùi, không vị, không có hình dạng riêng, nén lại và giãn ra được.', 'Air is clear, with no colour, smell or taste and no shape of its own. It can be squeezed and can spread out.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Nam cắm phễu vào chai rỗng, bịt kín khe ở cổ chai. Rót nước, nước đọng trên phễu. Nam bảo: “Phễu tắc rồi!” Thật ra vì sao?', 'Nam puts a funnel in an empty bottle and seals the gap around it. He pours water, but it stays in the funnel. He says: “The funnel is blocked!” What is the real reason?'),
            options: [
              { text: q('Khí trong chai không có lối ra', 'The air inside has no way out'), correct: true, feedback: q('Đúng rồi. Chai trông rỗng nhưng đầy không khí. Khí không ra được nên vẫn chiếm chỗ, nước không xuống được.', 'Yes. The bottle looks empty but is full of air. The air cannot leave, so it takes up the space and the water stays up.') },
              { text: q('Chai rỗng nên không hút được nước', 'An empty bottle cannot pull water'), feedback: q('Chai không cần hút, nước tự chảy xuống được. Con nghĩ xem trong chai “rỗng” có gì nhé.', 'A bottle does not need to pull; water runs down by itself. Think: what is inside the “empty” bottle?') },
              { text: q('Nước trong phễu đã bị nén chặt', 'The water got squeezed tight'), feedback: q('Nước trong phễu không bị nén. Có thứ khác đang ở trong chai và chặn nước lại.', 'The water in the funnel is not squeezed. Something else is in the bottle and holds the water back.') }
            ],
            explain: q('Không khí không có lối ra nên nước không vào được. Hé khe ở cổ chai, nước sẽ chảy xuống.', 'The air has no way out, so water cannot get in. Open the gap and the water runs down.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Bố úp cốc A và cốc B cùng lúc lên hai cây nến giống nhau. Hình ghi thời gian đến khi nến tắt (số giả sử). Cốc nào to hơn?', 'Dad covers two identical candles at the same time with cups A and B. The picture shows how long each one burned (made-up numbers). Which cup is bigger?'),
            figure: { svg: picOutTimes, alt: q('Nến A tắt sau 10 giây, nến B tắt sau 25 giây.', 'Candle A went out after 10 seconds, candle B after 25 seconds.') },
            options: [
              { text: q('Cốc B, vì có nhiều không khí hơn', 'Cup B: it has more air inside'), correct: true, feedback: q('Chính xác. Nến B cháy lâu hơn nên cốc B có nhiều không khí hơn, tức là cốc to hơn.', 'Yes. Candle B burned longer, so cup B had more air in it. That makes it the bigger cup.') },
              { text: q('Cốc A, vì nến A cháy mạnh hơn', 'Cup A: its flame was stronger'), feedback: q('Hai cây nến giống nhau nên cháy như nhau. Nến A tắt sớm vì trong cốc A không còn đủ oxygen trước.', 'The candles are identical, so they burn alike. Candle A went out early because cup A no longer had enough oxygen.') },
              { text: q('Bằng nhau, vì hai nến giống nhau', 'Equal: the candles are the same'), feedback: q('Nến giống nhau, nhưng thời gian cháy khác nhau. Vậy lượng không khí trong hai cốc khác nhau.', 'The candles are the same, but the times are not. So the two cups held different amounts of air.') }
            ],
            explain: q('Cốc to chứa nhiều không khí hơn, có nhiều oxygen hơn, nên nến cháy lâu hơn.', 'A bigger cup holds more air, so more oxygen, and the candle burns longer.') },

          { id: 'p-fifths', type: 'numeric', kind: 'compute',
            prompt: q('Một cái thùng chứa 20 lít không khí. Trong đó có khoảng mấy lít khí oxygen?', 'A box holds 20 litres of air. About how many litres of it are oxygen?'),
            answer: 4, tolerance: 0, unit: q('lít', 'litres'),
            commonErrors: [
              { value: 16, feedback: q('Đó là phần khí nitrogen.', 'That is the nitrogen.') },
              { value: 5, feedback: q('5 là số phần bằng nhau. Con tìm xem một phần có mấy lít.', '5 is the number of equal parts. Find how many litres are in one part.') }
            ],
            wrongFeedback: q('Con nhớ lại hình tròn không khí. Oxygen chiếm khoảng một phần mấy của 20 lít?', 'Think of the air circle. About what fraction of the 20 litres is oxygen?'),
            explain: q('Oxygen chiếm khoảng 1/5: 20 : 5 = 4 (lít).', 'Oxygen is about 1/5: 20 ÷ 5 = 4 litres.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Con xếp các bước thử úp cốc có giấy khô xuống nước theo đúng thứ tự.', 'Put the steps of the dry-paper cup test in order.'),
            items: [
              { text: q('Nhét giấy khô vào đáy cốc', 'Push dry paper into the bottom of the cup') },
              { text: q('Úp ngược cốc, ấn thẳng xuống nước', 'Turn the cup over and push it straight down into water') },
              { text: q('Nhấc thẳng cốc lên', 'Lift the cup straight up') },
              { text: q('Sờ giấy, thấy giấy vẫn khô', 'Feel the paper: it is still dry') }
            ],
            wrongFeedback: q('Phải có giấy trong cốc trước, rồi mới úp xuống nước. Nhấc cốc lên rồi mới sờ được giấy.', 'The paper goes in first, then the cup goes into the water. You can only feel the paper after lifting the cup.'),
            explain: q('Úp thẳng thì không khí không thoát ra được, giữ nước ở ngoài nên giấy khô.', 'Pushed straight down, the air cannot escape, so it keeps the water out and the paper dry.') },

          { id: 'p-pull', type: 'mcq', kind: 'predict',
            prompt: q('Con mở nút ở đầu xi lanh rồi mới ấn pít-tông vào. Không khí bên trong thế nào?', 'You take the cap off the syringe tip, then push the piston in. What happens to the air inside?'),
            options: [
              { text: q('Thoát ra ngoài qua đầu xi lanh', 'It goes out through the tip'), correct: true, feedback: q('Đúng vậy. Đầu xi lanh mở nên không khí có lối ra. Con để ngón tay gần đó sẽ thấy hơi gió phả ra.', 'Yes. The tip is open, so the air has a way out. Hold a finger near it and you feel a puff.') },
              { text: q('Bị nén lại, vẫn đủ số hạt', 'It is squeezed, but none is lost'), feedback: q('Điều đó đúng khi đầu xi lanh bịt kín. Lần này con đã mở nút rồi.', 'That is true when the tip is sealed. This time you took the cap off.') },
              { text: q('Đẩy pít-tông bật lùi lại', 'It pushes the piston back out'), feedback: q('Không khí chỉ đẩy lùi pít-tông khi bị nén trong xi lanh kín. Lần này đầu xi lanh đang mở.', 'Air pushes the piston back only when it is squeezed in a sealed syringe. This time the tip is open.') }
            ],
            explain: q('Bịt kín thì không khí bị nén lại. Mở nút thì không khí theo đầu xi lanh ra ngoài.', 'Sealed, the air is squeezed. With the cap off, the air leaves through the tip.') },

          { id: 'p-bag', type: 'mcq', kind: 'explain',
            prompt: q('Con mở miệng túi ni-lông, vung lên rồi buộc chặt. Túi phồng lên. Trong túi có gì?', 'You open a plastic bag, swing it through the air and tie it tight. It puffs up. What is inside?'),
            figure: { svg: picBag, alt: q('Túi ni-lông đã buộc chặt, phồng căng.', 'A plastic bag tied tight and puffed up.') },
            options: [
              { text: q('Không khí', 'Air'), correct: true, feedback: q('Đúng đấy. Không khí chui vào túi, buộc chặt lại thì không ra được nên túi căng phồng.', 'Yes. Air went into the bag, and once it is tied the air cannot get out, so the bag puffs up.') },
              { text: q('Không có gì cả', 'Nothing at all'), feedback: q('Nếu không có gì thì túi đã xẹp rồi. Có thứ gì vô hình xung quanh ta làm túi căng phồng nhỉ?', 'If there were nothing inside, the bag would be flat. What invisible thing around us puffs it up?') },
              { text: q('Chỉ có khí oxygen', 'Only oxygen'), feedback: q('Oxygen chỉ là một phần nhỏ. Túi hứng cả khí nitrogen và những khí khác quanh con.', 'Oxygen is only a small part. The bag also catches nitrogen and the other gases around you.') }
            ],
            explain: q('Tuy con không nhìn thấy không khí, nhưng không khí vẫn chiếm chỗ, làm túi và bóng phồng lên.', 'You cannot see air, but it takes up space and puffs up bags and balloons.') }
        ]
      },

      apply: {
        intro: q('Không khí ở quanh con cả ngày, trong lốp xe, trong bếp, trong căn phòng. Con thử trả lời nhé.', 'Air is around you all day: in tyres, in the kitchen, in your room. Try these.'),
        figure: { svg: picPump,
          alt: q('Cái bơm xe đạp đang bơm không khí vào lốp xe.', 'A bicycle pump pushing air into a tyre.'),
          caption: q('Ấn bơm, khí dồn thêm vào lốp.', 'Push the pump to pack more air into the tyre.') },
        questions: [
          { id: 'a-tyre', type: 'mcq', kind: 'connect',
            figure: { svg: picTyreAsk, alt: q('Lốp mềm được bơm thêm không khí trở thành lốp căng có dấu hỏi.', 'A soft tyre pumped with more air becomes a firm tyre marked with a question mark.') },
            prompt: q('Vì sao bơm được rất nhiều không khí vào một cái lốp xe đạp?', 'Why can you pump so much air into one bicycle tyre?'),
            options: [
              { text: q('Khí nén lại được nên vào thêm được', 'Air can be squeezed, so more fits in'), correct: true, feedback: q('Rất đúng. Không khí nén lại được nên lốp chứa được nhiều và căng lên.', 'Yes. Air can be squeezed, so the tyre holds a lot and gets firm.') },
              { text: q('Càng bơm, vỏ lốp càng phình to mãi', 'The tyre just keeps on getting bigger'), feedback: q('Lốp chỉ phồng tới cỡ của nó thôi. Con nghĩ xem tính chất nào của khí giúp bơm thêm được.', 'The tyre only expands to its set size. Think about which property of air lets more fit inside.') },
              { text: q('Khí bơm lúc trước đã biến mất rồi', 'The air from before has vanished'), feedback: q('Không khí không tự biến mất. Lốp chỉ xẹp khi bị thủng hoặc hở van.', 'Air does not vanish. A tyre only goes flat if it has a hole or a leaky valve.') }
            ],
            explain: q('Lốp xe, bóng đá, phao bơi đều chứa không khí bị nén lại.', 'Bike tyres, footballs and swim rings all hold squeezed air.') },

          { id: 'a-pan', type: 'mcq', kind: 'real-world',
            prompt: q('Chảo dầu trên bếp bén lửa. Con lùi xa và gọi mẹ. Mẹ tắt bếp, đậy kín vung thì lửa tắt. Vì sao?', 'Oil in a pan catches fire. You step back and call Mum. Mum turns off the stove, puts the lid on tight and the fire goes out. Why?'),
            options: [
              { text: q('Lửa không còn đủ khí oxygen', 'The fire runs short of oxygen'), correct: true, feedback: q('Đúng rồi. Vung kín chặn không khí mới nên lửa tắt. Việc này để người lớn làm, con luôn tránh xa.', 'Yes. The tight lid keeps fresh air out, so the fire dies. This is a job for an adult; you always stay far back.') },
              { text: q('Vung lạnh làm lửa nguội ngay', 'The cold lid cools the flames'), feedback: q('Lửa rất nóng, cái vung mỏng không làm nguội ngay được. Con nghĩ xem vung kín chặn thứ gì.', 'The fire is very hot; a thin lid cannot cool it at once. What does a tight lid keep out?') },
              { text: q('Vung nặng đè cho lửa bẹp đi', 'The heavy lid presses fire flat'), feedback: q('Lửa không bị đè bẹp được đâu. Vung nhẹ mà đậy kín thì lửa vẫn tắt.', 'Fire cannot be pressed flat. Even a light lid works if it fits tightly.') }
            ],
            explain: q('Vung kín chặn không khí nên lửa thiếu oxygen. Dập lửa là việc của người lớn, con tránh xa. Tuyệt đối không dội nước vào dầu cháy.', 'A tight lid keeps air out, so the fire lacks oxygen. Putting out a fire is for an adult; stay far back. Never pour water on burning oil.') },

          { id: 'a-smell', type: 'mcq', kind: 'real-world',
            prompt: q('Mẹ nướng bánh trong bếp, con ở phòng khách vẫn ngửi thấy mùi thơm. Mùi thơm đó là của gì?', 'Mum bakes a cake in the kitchen and you smell it in the living room. What makes the smell?'),
            options: [
              { text: q('Của bánh, bay theo không khí', 'The cake, carried by the air'), correct: true, feedback: q('Chuẩn luôn. Mùi thơm là của bánh, bay theo không khí tới mũi con.', 'Yes. The smell comes from the cake and the air carries it to your nose.') },
              { text: q('Của chính không khí trong nhà', 'The air in the house itself'), feedback: q('Không khí sạch không có mùi. Lúc chưa nướng bánh, con đâu có ngửi thấy mùi này.', 'Clean air has no smell. Before the baking, you could not smell it.') },
              { text: q('Của khí oxygen trong nhà', 'The oxygen in the house'), feedback: q('Khí oxygen không có mùi. Con nhớ lại xem mùi thơm xuất hiện khi nào.', 'Oxygen has no smell. Remember what was happening in the kitchen when the smell appeared.') }
            ],
            explain: q('Không khí sạch không mùi. Ngửi thấy mùi là do có chất khác bay vào không khí.', 'Clean air has no smell. When you smell something, something else is in the air.') }
        ],
        mission: q('Con nhét giấy khô vào đáy một cái cốc nhựa, úp thẳng xuống chậu nước rồi nhấc thẳng lên. Giấy có khô không? Lần sau con nghiêng cốc khi còn dưới nước và nhìn bọt khí nổi lên nhé.', 'Push dry paper into the bottom of a plastic cup. Push it straight down into a bowl of water, then lift it straight up. Is the paper dry? Next time, tilt the cup under the water and watch the bubbles.')
      },

      review: {
        cards: [
          { id: 'dry-paper', front: q('Vì sao giấy trong cốc úp thẳng xuống nước vẫn khô?', 'Why does the paper in a cup pushed straight into water stay dry?'),
            back: q('Vì trong cốc có không khí chiếm chỗ, nước không vào đầy cốc được.', 'Air in the cup takes up the space, so water cannot fill it.'),
            figure: { svg: picDown, alt: q('Cốc úp thẳng dưới nước, giấy vẫn khô.', 'A cup pushed straight under water, the paper still dry.') } },
          { id: 'brick', front: q('Thả viên gạch khô vào nước, vì sao có bọt khí nổi lên?', 'Why do bubbles come up when you drop a dry brick into water?'),
            back: q('Gạch có nhiều lỗ nhỏ chứa không khí. Nước vào chiếm chỗ, không khí thoát ra thành bọt.', 'A brick has tiny holes full of air. Water takes their place and the air comes out as bubbles.') },
          { id: 'props', front: q('Nhìn, ngửi và bóp bóng bay cho con biết những đặc điểm nào của không khí?', 'What do looking, smelling and squeezing a balloon tell you about air?'),
            back: q('Không khí trong suốt, không màu, không mùi, không vị, không có hình dạng riêng, nén lại và giãn ra được.', 'Air is clear, has no colour, smell, taste or shape of its own, and can be squeezed and spread out.') },
          { id: 'squeeze', front: q('Nén xi lanh bịt kín thì số hạt khí có ít đi không?', 'When you squeeze a sealed syringe, are there fewer air particles?'),
            back: q('Không. Số hạt giữ nguyên, các hạt chỉ sát lại gần nhau hơn.', 'No. The number stays the same; they just get closer together.'),
            figure: { svg: picSyr5, alt: q('Xi lanh nén còn 5 ml, vẫn 12 hạt khí.', 'A syringe squeezed to 5 ml, still 12 particles.') } },
          { id: 'most-gas', front: q('Bạn nói “không khí nhiều nhất là oxygen”. Đúng không? Vì sao?', 'A friend says “air is mostly oxygen”. Is that right? Why?'),
            back: q('Chưa đúng. Khí nitrogen chiếm tới khoảng 4/5, còn oxygen chỉ khoảng 1/5.', 'No. Nitrogen makes up about 4/5, while oxygen is only about 1/5.') },
          { id: 'candle', front: q('Vì sao úp cốc lên cây nến đang cháy thì nến tắt?', 'Why does a candle go out when you cover it with a glass?'),
            back: q('Vì cốc chặn không khí mới, ngọn lửa thiếu oxygen nên tắt dần.', 'Because the glass blocks fresh air, so the flame lacks oxygen and goes out.') },
          { id: 'fifths', front: q('“Khoảng 4/5 không khí là nitrogen” nghĩa là gì? Con nhớ lại bài phân số xem.', 'What does “about 4/5 of the air is nitrogen” mean? Think of fractions.'),
            back: q('Chia không khí thành năm phần bằng nhau thì khoảng bốn phần là khí nitrogen.', 'Split the air into five equal slices: about four of them are nitrogen.'),
            figure: { svg: picPie, alt: q('Hình tròn chia năm phần bằng nhau: bốn phần nitrogen, một phần oxygen.', 'A circle in five slices: four nitrogen, one oxygen.') } },
          { id: 'vapour', front: q('Cốc nước đá để ngoài bàn có giọt nước đọng bên ngoài. Nước ở đâu ra?', 'A glass of ice water on the table gets drops on the outside. Where does that water come from?'),
            back: q('Từ hơi nước trong không khí. Hơi nước gặp cốc lạnh thì đọng thành giọt nước.', 'From the water vapour in the air. It meets the cold glass and turns into drops.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s4-air", [
 {
  "q": "a-pan",
  "img": "covering-pan-with-lid",
  "h": 225,
  "alt": {
   "vi": "Bàn tay người mẹ đang đặt chiếc vung kim loại sáng đậy kín lên chiếc chảo trên bếp.",
   "en": "A mother hand placing a clean silver metal lid tightly over a dark frying pan on a kitchen stove."
  }
 },
 {
  "q": "a-smell",
  "img": "smelling-bread-from-living-room",
  "h": 225,
  "alt": {
   "vi": "Bạn nhỏ Việt Nam tươi cười ngồi ở phòng khách hướng về cửa bếp nơi có khay bánh nướng vàng thơm trên bàn.",
   "en": "A smiling Vietnamese child in a cosy living room looking toward an open doorway with freshly baked bread on a kitchen counter."
  }
 },
 {
  "at": "steps.why.blocks.4.items.2",
  "img": "round-and-long-balloons",
  "h": 225,
  "alt": {
   "vi": "Một quả bóng bay tròn màu đỏ và một quả bóng bay dài màu xanh dương đã thổi căng đặt cạnh nhau trên bàn gỗ.",
   "en": "One inflated round red balloon and one inflated long blue balloon resting side by side on a light wooden table."
  }
 },
 {
  "at": "steps.practice.questions.p-bag.figure",
  "img": "inflated-tied-plastic-bag",
  "h": 400,
  "alt": {
   "vi": "Một chiếc túi ni-lông trong suốt đã buộc chặt miệng phồng căng đặt trên mặt bàn gỗ sáng.",
   "en": "A single clear plastic bag puffed up plump and tied tightly shut at the top on a wooden tabletop."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
