/* [Opus] s4-air - Không khí quanh ta (Khoa học 4, Chủ đề Chất). Original text and figures.
 * The syringe, the cup and the tank are drawn by the lab's own model (lessons/s4-air/widgets.js), so pictures and lab match.
 * Counting classes: <circle class="gas"> air particle (a sealed syringe always has 12), <circle class="bubble"> air bubble,
 * <path class="slice n2|o2"> one fifth of the air pie (4 nitrogen + 1 oxygen), <path class="flame"> a burning flame,
 * <path class="smoke"> a candle that has gone out, <path class="paper dry|wet">. tests/s4-air.test.js can count them.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, onCircle = KL.svg.onCircle;
  var M = KL.widgets['s4-air/air-lab'].model;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', RED = '#dc2626', BLUE = '#1d4ed8', ORANGE = '#c2410c';
  var N2 = '#60a5fa', O2 = '#fb923c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  /* draw `inner` (made for another frame) moved by (x, y) and scaled by k */
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  var L22 = function (fill) { return { size: 22, weight: 800, fill: fill || INK }; };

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
  function wavy(x, y, len, color) {   // a smell line going up
    return '<path d="M' + x + ',' + y + ' c-8,-' + len / 4 + ' 8,-' + len / 4 + ' 0,-' + len / 2 + ' c-8,-' + len / 4 + ' 8,-' + len / 4 + ' 0,-' + len / 2 + '" fill="none" stroke="' + color + '" stroke-width="4" stroke-linecap="round"/>';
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
    T(70, 46, 'giấy khô', 'dry paper', L22('#b45309')) + arrow(116, 58, 196, 40, MUTED, 4), 230);
  var picDown = card(at(-14, -64, 0.8, M.cupScene('down', false)) +
    T(338, 56, 'giấy khô', 'dry paper', L22(GREEN)) + arrow(286, 54, 184, 70, MUTED, 4) + tick(324, 124) +
    T(338, 176, 'không khí', 'air', L22(BLUE)) + arrow(284, 166, 174, 108, MUTED, 4), 220);
  var picTilt = card(at(-14, -64, 0.8, M.cupScene('tilt', true)) +
    T(338, 66, 'bọt khí', 'bubbles', L22(BLUE)) + arrow(290, 62, 222, 62, MUTED, 4) +
    T(80, 186, 'giấy ướt', 'wet paper', L22(RED)) + arrow(88, 166, 120, 96, MUTED, 4), 220);
  /* the same "empty" cup twice: as we see it, and with its air drawn as particles */
  var picFull = (function () {
    var s = M.cupSvg(100, 140, {}) + T(100, 186, 'trông rỗng', 'looks empty', L22(MUTED));
    s += arrow(165, 92, 225, 92, MUTED, 5);
    s += M.cupSvg(300, 140, {});
    [[278, 62], [304, 58], [326, 66], [274, 88], [298, 84], [322, 92], [270, 116], [294, 112], [318, 120], [338, 108]].forEach(function (p) { s += particle(p[0], p[1]); });
    s += T(300, 186, 'đầy không khí', 'full of air', L22(BLUE));
    return card(s, 220);
  })();
  /* a dry brick at the bottom of a tank: bubbles come out of its tiny holes */
  function brickScene(label) {
    var s = M.tankSvg(40, 40, 230, 166, 60);
    s += '<rect x="100" y="160" width="110" height="42" rx="4" fill="#c2410c" stroke="#7c2d12" stroke-width="3"/>';
    [[116, 172], [140, 186], [166, 170], [190, 188], [124, 192], [180, 178]].forEach(function (h) { s += '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="3" fill="#7c2d12"/>'; });
    [[130, 140, 7], [160, 118, 9], [182, 144, 6], [140, 92, 8], [172, 76, 7]].forEach(function (b) { s += M.bubbleSvg(b[0], b[1], b[2]); });
    if (label) s += T(336, 96, 'bọt khí', 'bubbles', L22(BLUE)) + arrow(296, 92, 192, 82, MUTED, 4) + T(336, 170, 'gạch', 'brick', L22(ORANGE)) + arrow(300, 166, 216, 178, MUTED, 4);
    return card(s, 220);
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
    var s = flower(290, 190) + glass(200, 190, 120);
    s += '<circle cx="62" cy="110" r="22" fill="#fff" stroke="#1e293b" stroke-width="3"/><circle cx="68" cy="110" r="10" fill="#1e293b"/>';   // an eye
    s += '<path d="M92,110 L268,110" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="8 7"/>';
    s += table(140, 360, 192);
    s += T(200, 36, 'nhìn xuyên qua', 'see right through', L22(BLUE));
    return card(s, 220);
  })();
  var picSmell = (function () {
    var s = face(70, 104, 'plain') + T(70, 186, 'không mùi', 'no smell', L22(MUTED));
    // a loaf of bread with smell lines, and a smiling face
    s += '<path d="M190,150 Q190,112 232,112 Q274,112 274,150 Z" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>' +
      '<path d="M214,124 L222,140 M234,120 L242,136 M254,124 L260,138" stroke="#92400e" stroke-width="3" stroke-linecap="round"/>';
    s += '<g transform="rotate(35 232 104)">' + wavy(218, 104, 52, '#f59e0b') + wavy(248, 104, 52, '#f59e0b') + '</g>';
    s += face(336, 104, 'smile') + T(270, 186, 'mùi bánh', 'smell of bread', L22(ORANGE));
    return card(s, 220);
  })();
  var picShape = (function () {
    var s = '<circle cx="110" cy="78" r="58" fill="#fecaca" fill-opacity="0.8" stroke="#dc2626" stroke-width="4"/>' +
      '<path d="M104,136 L116,136 L110,146 Z" fill="#dc2626"/><path d="M110,146 q-8,8 2,16" fill="none" stroke="' + MUTED + '" stroke-width="2.5"/>';
    [[88, 58], [116, 48], [138, 72], [92, 92], [122, 100], [76, 76], [108, 76]].forEach(function (p) { s += particle(p[0], p[1], 6); });
    s += '<rect x="196" y="62" width="186" height="58" rx="29" fill="#bbf7d0" fill-opacity="0.8" stroke="#15803d" stroke-width="4"/>' +
      '<path d="M196,91 L186,85 L186,97 Z" fill="#15803d"/>';
    [[220, 80], [246, 100], [272, 78], [298, 100], [324, 80], [350, 100], [362, 84]].forEach(function (p) { s += particle(p[0], p[1], 6); });
    s += T(110, 192, 'tròn', 'round', L22(RED)) + T(290, 160, 'dài', 'long', L22(GREEN));
    return card(s, 230);
  })();

  /* ---------- squeeze and spread: the sealed syringe (always 12 particles) ---------- */
  function syr(v, extra) { return at(2, 78, 1, M.syringeSvg(v)) + (extra || ''); }
  var picSyr10 = card(syr(10, T(108, 178, '10 ml', '10 ml', { size: 28, weight: 800, fill: BLUE }) + T(296, 178, '12 hạt', '12 particles', L22(INK))), 220);
  var picSyr5 = card(syr(5, arrow(330, 160, 260, 160, RED, 6) + T(76, 178, '5 ml', '5 ml', { size: 28, weight: 800, fill: RED }) + T(176, 178, 'vẫn 12 hạt', 'still 12', L22(INK))), 220);
  var picSyr5Plain = card(syr(5, arrow(330, 160, 260, 160, RED, 6) + T(76, 178, '5 ml', '5 ml', { size: 28, weight: 800, fill: RED })), 220);
  var picSyrBack = card(syr(10, arrow(230, 160, 330, 160, GREEN, 6) + T(108, 178, '10 ml', '10 ml', { size: 28, weight: 800, fill: GREEN }) + T(310, 196, 'thả tay', 'let go', L22(GREEN))), 230);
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
  var picPie = card(airPie(110, 112, 90) +
    '<rect x="222" y="44" width="26" height="26" rx="5" fill="' + N2 + '"/>' + T(312, 66, 'nitrogen', 'nitrogen', L22(BLUE)) + T(312, 100, 'khoảng 4/5', 'about 4/5', L22(BLUE)) +
    '<rect x="222" y="134" width="26" height="26" rx="5" fill="' + O2 + '"/>' + T(312, 156, 'oxygen', 'oxygen', L22(ORANGE)) + T(312, 190, 'khoảng 1/5', 'about 1/5', L22(ORANGE)), 230);
  var picOthers = (function () {
    // a cold glass with drops of water on the outside: water vapour from the air
    var s = glass(96, 156, 110, '#e0f2fe');
    [[60, 76], [128, 70], [64, 110], [132, 104], [70, 138], [124, 136]].forEach(function (d) { s += '<path d="M' + d[0] + ',' + (d[1] - 7) + ' q5,8 0,12 q-5,-4 0,-12 Z" fill="#3b82f6"/>'; });
    s += '<rect x="80" y="86" width="20" height="20" rx="3" fill="#fff" stroke="#93c5fd" stroke-width="2"/><rect x="96" y="114" width="18" height="18" rx="3" fill="#fff" stroke="#93c5fd" stroke-width="2"/>';
    s += T(96, 188, 'hơi nước', 'water vapour', L22(BLUE));
    // a sunbeam through a window, with specks of dust floating in it
    s += '<rect x="232" y="14" width="56" height="44" fill="#fef9c3" stroke="#92400e" stroke-width="4"/><path d="M260,14 L260,58 M232,36 L288,36" stroke="#92400e" stroke-width="3"/>';
    s += '<path d="M236,58 L286,58 L366,158 L290,158 Z" fill="#fde68a" fill-opacity="0.6"/>';
    [[266, 78], [286, 94], [296, 118], [314, 106], [322, 140], [338, 130], [302, 146], [282, 122]].forEach(function (d) { s += '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="3" fill="#78716c"/>'; });
    s += T(310, 188, 'bụi', 'dust', L22('#57534e'));
    return card(s, 220);
  })();

  /* ---------- oxygen: burning and breathing ---------- */
  var picCandle = card(table(60, 340, 190) + candle(200, 190, true, 1.3) +
    arrow(96, 112, 160, 120, BLUE, 5) + arrow(304, 112, 240, 120, BLUE, 5) +
    T(80, 76, 'không khí', 'air', L22(BLUE)) + T(320, 76, 'không khí', 'air', L22(BLUE)), 220);
  var picCandleOut = card(table(30, 370, 176) + coveredCandle(100, 176, true, 1) + arrow(170, 120, 230, 120, MUTED, 5) + coveredCandle(300, 176, false, 1) +
    T(100, 206, 'lúc đầu', 'at first', L22(INK)) + T(300, 206, 'một lúc sau', 'a little later', L22(INK)), 240);
  var picCupsStart = card(table(20, 380, 176) + coveredCandle(100, 176, true, 0.8) + coveredCandle(290, 176, true, 1.35) +
    T(100, 206, 'cốc nhỏ', 'small cup', L22(INK)) + T(290, 206, 'cốc to', 'big cup', L22(INK)), 240);
  var picCupsLater = card(table(20, 380, 176) + coveredCandle(100, 176, false, 0.8) + coveredCandle(290, 176, true, 1.35) +
    T(100, 206, 'tắt trước', 'out first', L22(RED)) + T(290, 206, 'còn cháy', 'still burning', L22(GREEN)), 240);
  var picBreathe = (function () {
    var s = face(112, 106, 'smile') + '<path d="M80,140 Q112,176 144,140 L156,200 L68,200 Z" fill="#38bdf8" stroke="#1e293b" stroke-width="3"/>';
    s += arrow(290, 112, 154, 118, BLUE, 5);
    [[200, 90], [240, 92], [200, 146], [262, 150]].forEach(function (p) { s += particle(p[0], p[1], 6); });
    s += '<circle class="o2" cx="231" cy="146" r="7" fill="' + O2 + '" stroke="#c2410c" stroke-width="2"/>' + arrow(276, 174, 240, 154, ORANGE, 3);
    s += T(290, 64, 'hít vào', 'breathe in', L22(BLUE)) + T(300, 190, 'oxygen', 'oxygen', L22(ORANGE));
    return card(s, 220);
  })();
  /* a plastic bag swung through the air and tied: it puffs up */
  var picBag = card('<path d="M176,66 C96,70 70,130 92,178 C104,204 140,206 200,206 C260,206 296,204 308,178 C330,130 304,70 224,66 Z" fill="#f1f5f9" fill-opacity="0.95" stroke="#64748b" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M176,66 L190,40 L210,40 L224,66" fill="#e2e8f0" stroke="#64748b" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M190,40 L180,18 M200,40 L200,14 M210,40 L222,18" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M186,44 L214,44" stroke="#dc2626" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M150,96 q-14,44 -2,92 M254,92 q16,48 2,96" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>', 220);

  /* ---------- summary: the whole lesson on one spine ---------- */
  var figMap = (function () {
    var W = 400, rowH = 100, top = 84, s = '<svg viewBox="0 0 400 590" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="590" rx="16" fill="#f8fafc"/>';
    s += '<rect x="110" y="6" width="180" height="70" rx="22" fill="#e0f2fe" stroke="#0369a1" stroke-width="4"/>' + T(200, 40, 'Không khí', 'Air', { size: 28, weight: 800, fill: '#0369a1' });
    s += '<path d="M24,66 L24,' + (top + 4 * rowH + 44) + '" stroke="#0369a1" stroke-width="4"/><path d="M110,40 L24,40 L24,66" fill="none" stroke="#0369a1" stroke-width="4"/>';
    var rows = [
      { pic: M.tankSvg(52, 10, 88, 70, 22) + at(96 - 100, 74 - 125, 0.5, M.cupSvg(200, 250, { paper: 'dry', water: 0.12 })), vi: 'Có ở khắp nơi', en: 'It is everywhere', fill: BLUE },
      { pic: at(4, -6, 0.46, flower(200, 186) + glass(200, 190, 120)), vi: 'Trong suốt', en: 'See-through', fill: INK },
      { pic: at(48, 44, 0.25, M.syringeSvg(5)), vi: 'Nén lại, giãn ra', en: 'Squeezes and spreads', fill: RED },
      { pic: airPie(96, 44, 40), vi: '4/5 nitrogen', en: '4/5 nitrogen', vi2: '1/5 oxygen', fill: BLUE },
      { pic: candle(96, 86, true, 1.1), vi: 'Cần cho cháy và thở', en: 'Needed to burn, breathe', fill: ORANGE }
    ];
    rows.forEach(function (r, i) {
      var y = top + i * rowH;
      s += '<path d="M24,' + (y + 44) + ' L44,' + (y + 44) + '" stroke="#0369a1" stroke-width="4"/>';
      s += '<rect x="44" y="' + y + '" width="104" height="88" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>';
      s += '<g transform="translate(' + 0 + ' ' + y + ')">' + r.pic + '</g>';
      if (r.vi2) s += T(160, y + 40, r.vi, r.en, { size: 24, weight: 800, fill: BLUE, anchor: 'start' }) + T(160, y + 72, r.vi2, r.vi2, { size: 24, weight: 800, fill: ORANGE, anchor: 'start' });
      else s += T(160, y + 44, r.vi, r.en, { size: 22, weight: 800, fill: r.fill, anchor: 'start' });
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 's4-air',
    version: 3,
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
              { text: q('Nước gặp đất thì sôi lên', 'The water boils when it meets soil'), feedback: q('Nước vẫn mát chứ không hề sôi. Bọt là không khí từ các khe trong đất thoát ra.', 'The water is cool; it is not boiling. The bubbles are air leaving the gaps in the soil.') },
              { text: q('Cục đất tan ra biến thành khí', 'The soil melts and turns into gas'), feedback: q('Đất không biến thành khí đâu, cục đất vẫn nằm ở đáy cốc. Bọt là không khí vốn ở sẵn trong đất.', 'The soil does not turn into gas; it is still at the bottom. The bubbles are air that was already in it.') }
            ],
            explain: q('Chỗ rỗng trong đồ vật có không khí. Nước vào chiếm chỗ thì không khí thoát ra.', 'The empty spaces in things hold air. When water takes their place, the air comes out.') } },
          { type: 'callout', kind: 'myth', text: q('**“Cốc rỗng là không có gì.”** Chưa đúng. Không nhìn thấy không có nghĩa là không có. Cốc “rỗng” chứa đầy không khí.', '**“An empty cup has nothing in it.”** Not quite. Not seeing something does not mean it is not there. The “empty” cup is full of air.') },
          { type: 'chain', title: q('Không khí như thế nào?', 'What is air like?'), items: [
            { svg: picClear, alt: q('Một con mắt nhìn qua cái cốc không và thấy rõ bông hoa phía sau.', 'An eye looks through an empty glass and sees the flower behind it clearly.'),
              text: q('Không khí trong suốt, không màu nên con nhìn xuyên qua được.', 'Air is clear and has no colour, so you can see through it.') },
            { svg: picSmell, alt: q('Bạn bên trái không ngửi thấy mùi gì. Bạn bên phải ngửi thấy mùi bánh mì bay tới.', 'The child on the left smells nothing. The child on the right smells bread.'),
              text: q('Mùi thơm là của bánh. Không khí sạch không mùi, không vị.', 'The nice smell comes from the bread. Clean air has no smell and no taste.') },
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
            { svg: picPump, alt: q('Cái bơm xe đạp nối với bánh xe. Ấn bơm đẩy không khí vào lốp.', 'A bicycle pump joined to a wheel. Pushing the pump sends air into the tyre.'),
              text: q('Bơm xe đạp nén thêm không khí vào lốp nên lốp căng.', 'A bicycle pump squeezes more air into the tyre, so it gets firm.') }
          ] },
          { type: 'check', question: { id: 'c-syringe', type: 'mcq',
            prompt: q('Nén xi lanh bịt kín từ 10 ml xuống 5 ml thì số hạt khí bên trong thế nào?', 'A sealed syringe is pushed from 10 ml to 5 ml. What happens to the number of air particles?'),
            figure: { svg: picSyr5Plain, alt: q('Xi lanh bịt kín bị ấn xuống còn 5 ml.', 'A sealed syringe pushed in to 5 ml.') },
            options: [
              { text: q('Vẫn như cũ, chỉ sát nhau hơn', 'The same, just closer together'), correct: true, feedback: q('Chính xác. Đầu xi lanh bịt kín nên không hạt nào thoát ra được, các hạt chỉ dồn lại gần nhau.', 'Yes. The tip is sealed, so no particle can get out. They are just pushed closer.') },
              { text: q('Ít đi, chỉ còn một nửa số hạt', 'Fewer: only half are left'), feedback: q('Đầu xi lanh bịt kín, hạt khí không có đường ra. Con đếm lại trong thí nghiệm xem, vẫn đủ 12 hạt.', 'The tip is sealed, so there is no way out. Count them in the experiment: still 12.') },
              { text: q('Nhiều lên gấp đôi số hạt', 'There are twice as many'), feedback: q('Không có hạt nào chui thêm vào được, vẫn từng ấy hạt bị dồn vào chỗ nhỏ hơn thôi.', 'No new particles can get in. The same particles are pushed into a smaller space.') }
            ],
            explain: q('Nén không khí không làm mất hay thêm hạt khí. Các hạt chỉ sát lại gần nhau.', 'Squeezing air does not remove or add particles. They just move closer together.') } },
          { type: 'callout', kind: 'model', text: q('Hạt khí trong hình vẽ to lên cho con dễ thấy. Thật ra hạt khí nhỏ lắm, mắt thường không nhìn thấy được.', 'The air particles are drawn big so you can see them. Real ones are far too small to see.') },
          { type: 'chain', title: q('Không khí gồm những gì?', 'What is air made of?'), items: [
            { svg: picPie, alt: q('Hình tròn chia 5 phần bằng nhau: 4 phần màu xanh là khí nitrogen, 1 phần màu cam là khí oxygen.', 'A circle in 5 equal parts: 4 blue parts are nitrogen, 1 orange part is oxygen.'),
              text: q('Khoảng 4/5 không khí là khí nitrogen, khoảng 1/5 là khí oxygen.', 'About 4/5 of the air is nitrogen and about 1/5 is oxygen.') },
            { svg: picOthers, alt: q('Cốc nước đá có giọt nước đọng bên ngoài. Tia nắng qua cửa sổ có bụi bay lơ lửng.', 'A glass of ice water with drops on the outside. A sunbeam through a window with dust floating in it.'),
              text: q('Còn có một ít khí carbon dioxide, hơi nước và bụi.', 'There is also a little carbon dioxide, water vapour and dust.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Trong không khí, oxygen nhiều nhất.”** Chưa đúng. Ta cần oxygen để thở, nhưng nhiều nhất là khí nitrogen, khoảng 4/5.', '**“Air is mostly oxygen.”** Not quite. We need oxygen to breathe, but most of the air is nitrogen, about 4/5.') },
          { type: 'chain', title: q('Khí oxygen để làm gì?', 'What is oxygen for?'), items: [
            { svg: picCandle, alt: q('Cây nến đang cháy, không khí xung quanh đi vào ngọn lửa.', 'A burning candle, with air moving in to the flame.'),
              text: q('Nến cháy được là nhờ khí oxygen trong không khí.', 'A candle burns thanks to the oxygen in the air.') },
            { svg: picCandleOut, alt: q('Cây nến bị úp cốc. Lúc đầu nến còn cháy, một lúc sau nến tắt và bốc khói.', 'A candle under a glass. At first it burns; a little later it goes out and smokes.'),
              text: q('Úp cốc lên nến, oxygen trong cốc ít dần rồi nến tắt.', 'Put a glass over a candle. The oxygen inside runs low and the flame goes out.') },
            { svg: picCupsLater, alt: q('Hai cây nến giống nhau. Nến trong cốc nhỏ đã tắt, nến trong cốc to vẫn còn cháy.', 'Two identical candles. The one under the small glass is out; the one under the big glass still burns.'),
              text: q('Cốc to có nhiều không khí hơn, nên nến cháy lâu hơn.', 'A big glass holds more air, so the candle burns longer.') },
            { svg: picBreathe, alt: q('Một bạn nhỏ hít không khí vào, trong đó có khí oxygen.', 'A child breathes in air, which has oxygen in it.'),
              text: q('Người và động vật cũng cần khí oxygen để thở.', 'People and animals need oxygen to breathe too.') }
          ] },
          { type: 'check', question: { id: 'c-candle', type: 'mcq',
            prompt: q('Úp cốc lên cây nến đang cháy, một lúc sau nến tắt. Vì sao?', 'A glass is put over a burning candle. A little later the flame goes out. Why?'),
            figure: { svg: picCandleOut, alt: q('Nến bị úp cốc, lúc đầu cháy, một lúc sau tắt.', 'A candle under a glass: burning at first, out a little later.') },
            options: [
              { text: q('Oxygen trong cốc ít dần', 'The oxygen in the glass runs low'), correct: true, feedback: q('Đúng lắm. Nến cháy cần oxygen, mà cốc úp kín nên không khí mới không vào được, oxygen cạn dần.', 'Yes. Burning needs oxygen. The glass keeps new air out, so the oxygen runs low.') },
              { text: q('Cái cốc làm nến lạnh đi', 'The glass makes the candle cold'), feedback: q('Trong cốc còn nóng hơn bên ngoài. Nến tắt vì thiếu oxygen chứ không phải vì lạnh.', 'It is even warmer inside the glass. The candle goes out because it lacks oxygen, not because it is cold.') },
              { text: q('Trong cốc không có gì cả', 'There is nothing in the glass'), feedback: q('Lúc đầu trong cốc đầy không khí, nên nến vẫn cháy được một lúc. Nến chỉ tắt khi oxygen ít dần.', 'At first the glass is full of air, so the candle burns for a while. It goes out as the oxygen runs low.') }
            ],
            explain: q('Sự cháy cần khí oxygen. Thiếu oxygen thì lửa tắt.', 'Burning needs oxygen. When oxygen runs low, the flame goes out.') } },
          { type: 'callout', kind: 'warning', text: q('Thí nghiệm với nến chỉ làm khi có bố mẹ ở bên cạnh. Con không tự đốt lửa.', 'Only do the candle experiment with a parent. Never light a flame on your own.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ không khí có 5 nhánh. Có ở khắp nơi: cốc úp dưới nước, giấy khô. Trong suốt, không màu: nhìn thấy bông hoa qua cốc. Nén lại, giãn ra: xi lanh bịt kín. Khoảng 4/5 là nitrogen, 1/5 là oxygen: hình tròn 5 phần. Cần cho sự cháy và sự thở: cây nến đang cháy.', 'A map of air with 5 branches. It is everywhere: a cup under water with dry paper. Clear, no colour: a flower seen through a glass. It squeezes and spreads: a sealed syringe. About 4/5 nitrogen, 1/5 oxygen: a circle in 5 parts. Needed to burn and breathe: a burning candle.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picDown, alt: q('Cốc úp thẳng dưới nước, giấy vẫn khô.', 'A cup pushed straight under water, the paper still dry.'), text: q('Cốc “rỗng” vẫn đầy không khí.', 'An “empty” cup is full of air.') },
          { svg: picClear, alt: q('Nhìn qua cái cốc rỗng thấy rõ bông hoa.', 'Seeing a flower clearly through an empty glass.'), text: q('Không khí trong suốt, không màu, không mùi.', 'Air is clear, with no colour or smell.') },
          { svg: picSyr5, alt: q('Xi lanh bịt kín bị nén còn 5 ml, vẫn 12 hạt khí.', 'A sealed syringe squeezed to 5 ml, still 12 particles.'), text: q('Không khí nén lại được, giãn ra được.', 'Air can be squeezed and can spread out.') },
          { svg: picPie, alt: q('Hình tròn 5 phần: 4 phần nitrogen, 1 phần oxygen.', 'A circle in 5 parts: 4 nitrogen, 1 oxygen.'), text: q('Nhiều nhất là nitrogen, rồi đến oxygen.', 'Mostly nitrogen, then oxygen.') },
          { svg: picCandleOut, alt: q('Nến bị úp cốc tắt dần.', 'A candle under a glass goes out.'), text: q('Oxygen cần cho sự cháy và sự thở.', 'Oxygen is needed to burn and to breathe.') }
        ]
      ,
        links: [{"lesson":"s4-wind","note":{"vi":"Sự chênh lệch nhiệt độ làm không khí chuyển động tạo nên gió ở bài tiếp theo.","en":"Temperature differences move air and create wind in the next lesson."}},{"lesson":"c6-oxygen-air","note":{"vi":"Lên lớp 6 con sẽ đo chính xác tỉ lệ khoảng 21% khí oxygen trong không khí.","en":"In grade 6 you will measure the exact ~21% share of oxygen in air."}}]
      },

      practice: {
        questions: [
          { id: 'p-props', type: 'classify', kind: 'explain',
            prompt: q('Câu nào đúng với không khí, câu nào không đúng?', 'Which sentences are true about air, and which are not?'),
            buckets: [ { id: 'yes', label: q('Đúng với không khí', 'True about air') }, { id: 'no', label: q('Không đúng', 'Not true') } ],
            items: [
              { text: q('Trong suốt, nhìn xuyên qua được', 'Clear, you can see through it'), bucket: 'yes', feedback: q('Đúng, con nhìn qua không khí thấy rõ mọi vật.', 'Yes, you see things clearly through air.') },
              { text: q('Không màu', 'Has no colour'), bucket: 'yes', feedback: q('Đúng, không khí không có màu.', 'Yes, air has no colour.') },
              { text: q('Có mùi thơm', 'Smells nice'), bucket: 'no', feedback: q('Không khí sạch không có mùi. Mùi thơm là của hoa, của bánh bay vào không khí.', 'Clean air has no smell. Nice smells come from flowers or bread.') },
              { text: q('Có hình dạng riêng như hòn đá', 'Has its own shape, like a stone'), bucket: 'no', feedback: q('Không khí có hình của vật chứa, vào bóng tròn thì tròn, vào bóng dài thì dài.', 'Air takes the shape of what holds it: round in a round balloon, long in a long one.') },
              { text: q('Nén lại được', 'Can be squeezed'), bucket: 'yes', feedback: q('Đúng, như khi ấn xi lanh bịt kín.', 'Yes, like pushing in a sealed syringe.') },
              { text: q('Giãn ra được', 'Can spread out'), bucket: 'yes', feedback: q('Đúng, thả tay thì không khí bị nén giãn ra, đẩy pít-tông lùi lại.', 'Yes, let go and squeezed air spreads out and pushes the piston back.') }
            ],
            explain: q('Không khí trong suốt, không màu, không mùi, không vị, không có hình dạng riêng, nén lại và giãn ra được.', 'Air is clear, with no colour, smell or taste and no shape of its own. It can be squeezed and can spread out.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bin nói: “Ta thở bằng oxygen, nên oxygen là khí nhiều nhất trong không khí.” Bin sai ở đâu?', 'Bin says: “We breathe oxygen, so oxygen is the main gas in air.” What is wrong?'),
            options: [
              { text: q('Nhiều nhất là khí nitrogen', 'Nitrogen is the main gas'), correct: true, feedback: q('Chuẩn rồi. Ta cần oxygen, nhưng oxygen chỉ khoảng 1/5. Khí nitrogen chiếm khoảng 4/5.', 'Right. We need oxygen, but it is only about 1/5. Nitrogen is about 4/5.') },
              { text: q('Bin đúng, oxygen nhiều nhất', 'Bin is right: oxygen is the most'), feedback: q('Cần nhiều không có nghĩa là có nhiều. Trong hình tròn 5 phần, oxygen chỉ chiếm 1 phần.', 'Needing it does not mean there is most of it. In the 5-part circle, oxygen is only 1 part.') },
              { text: q('Nhiều nhất là hơi nước và bụi', 'Water vapour and dust are the most'), feedback: q('Hơi nước và bụi chỉ có một ít. Phần lớn không khí là khí nitrogen.', 'There is only a little water vapour and dust. Most of the air is nitrogen.') }
            ],
            explain: q('Không khí có khoảng 4/5 là khí nitrogen, khoảng 1/5 là khí oxygen.', 'Air is about 4/5 nitrogen and about 1/5 oxygen.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Úp cốc nhỏ và cốc to lên hai cây nến giống nhau. Nến nào tắt trước?', 'A small glass and a big glass are put over two identical candles. Which goes out first?'),
            figure: { svg: picCupsStart, alt: q('Hai cây nến giống nhau đang cháy, một cây úp cốc nhỏ, một cây úp cốc to.', 'Two identical burning candles, one under a small glass, one under a big glass.') },
            options: [
              { text: q('Nến trong cốc nhỏ', 'The one in the small glass'), correct: true, feedback: q('Chính xác. Cốc nhỏ chứa ít không khí nên ít oxygen, nến dùng hết sớm hơn.', 'Yes. The small glass holds less air, so less oxygen, and it runs low sooner.') },
              { text: q('Nến trong cốc to', 'The one in the big glass'), feedback: q('Cốc to chứa nhiều không khí hơn, có nhiều oxygen hơn, nên nến cháy được lâu hơn.', 'The big glass holds more air and more oxygen, so that candle burns longer.') },
              { text: q('Hai cây tắt cùng lúc', 'Both go out at the same time'), feedback: q('Hai cây nến giống nhau, nhưng lượng không khí trong hai cốc khác nhau. Cốc nhỏ hết oxygen trước.', 'The candles are the same, but the amount of air is not. The small glass runs out first.') }
            ],
            explain: q('Càng nhiều không khí thì càng nhiều oxygen, nến cháy càng lâu.', 'More air means more oxygen, so the candle burns longer.') },

          { id: 'p-fifths', type: 'numeric', kind: 'compute',
            prompt: q('Chia không khí thành 5 phần bằng nhau. Khí nitrogen chiếm khoảng mấy phần?', 'Split the air into 5 equal parts. About how many parts are nitrogen?'),
            answer: 4, tolerance: 0, unit: q('phần', 'parts'),
            commonErrors: [
              { value: 1, feedback: q('1 phần là khí oxygen. Khí nitrogen nhiều hơn hẳn.', '1 part is oxygen. There is much more nitrogen.') },
              { value: 5, feedback: q('5 phần là cả không khí. Trong đó còn có oxygen nữa.', '5 parts is all the air, and some of it is oxygen.') }
            ],
            wrongFeedback: q('Con nhìn lại hình tròn 5 phần xem có mấy phần màu xanh?', 'Look again at the 5-part circle: how many blue parts?'),
            explain: q('Khoảng 4/5 là khí nitrogen, tức là 4 trong 5 phần bằng nhau.', 'About 4/5 is nitrogen: 4 of the 5 equal parts.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Con xếp các bước của thí nghiệm úp cốc cho đúng thứ tự.', 'Put the steps of the cup experiment in order.'),
            items: [
              { text: q('Nhét giấy khô vào đáy cốc', 'Push dry paper into the bottom of the cup') },
              { text: q('Úp ngược cốc, ấn thẳng xuống nước', 'Turn the cup over and push it straight down into water') },
              { text: q('Nhấc thẳng cốc lên', 'Lift the cup straight up') },
              { text: q('Sờ giấy, thấy giấy vẫn khô', 'Feel the paper: it is still dry') }
            ],
            wrongFeedback: q('Phải có giấy trong cốc trước, rồi mới úp xuống nước. Nhấc cốc lên rồi mới sờ được giấy.', 'The paper goes in first, then the cup goes into the water. You can only feel the paper after lifting the cup.'),
            explain: q('Úp thẳng thì không khí không thoát ra được, giữ nước ở ngoài nên giấy khô.', 'Pushed straight down, the air cannot escape, so it keeps the water out and the paper dry.') },

          { id: 'p-pull', type: 'mcq', kind: 'predict',
            prompt: q('Kéo pít-tông của xi lanh bịt kín ra ngoài, không khí bên trong thế nào?', 'You pull out the piston of a sealed syringe. What happens to the air inside?'),
            options: [
              { text: q('Giãn ra, các hạt xa nhau hơn', 'It spreads out: particles move apart'), correct: true, feedback: q('Đúng vậy. Vẫn từng ấy hạt khí, nhưng có nhiều chỗ hơn nên các hạt xa nhau hơn.', 'Yes. The same particles now have more room, so they move apart.') },
              { text: q('Có thêm hạt khí chui vào', 'More air particles get in'), feedback: q('Đầu xi lanh bịt kín nên không hạt nào vào được, chỉ có các hạt cũ giãn ra thôi.', 'The tip is sealed, so nothing gets in. The same particles spread out.') },
              { text: q('Bị nén lại, các hạt sát nhau', 'It is squeezed: particles get closer'), feedback: q('Kéo ra thì chỗ rộng hơn, ngược với nén. Các hạt xa nhau hơn chứ không sát lại.', 'Pulling out makes more room, the opposite of squeezing. The particles move apart.') }
            ],
            explain: q('Nén thì không khí chiếm ít chỗ hơn, kéo ra thì không khí giãn ra. Số hạt khí giữ nguyên.', 'Squeezed, air takes less space; pulled, it spreads out. The number of particles stays the same.') },

          { id: 'p-bag', type: 'mcq', kind: 'explain',
            prompt: q('Con mở miệng túi ni-lông, vung lên rồi buộc chặt. Túi phồng lên. Trong túi có gì?', 'You open a plastic bag, swing it through the air and tie it tight. It puffs up. What is inside?'),
            figure: { svg: picBag, alt: q('Túi ni-lông đã buộc chặt, phồng căng.', 'A plastic bag tied tight and puffed up.') },
            options: [
              { text: q('Không khí', 'Air'), correct: true, feedback: q('Đúng đấy. Không khí chui vào túi, buộc chặt lại thì không ra được nên túi căng phồng.', 'Yes. Air went into the bag, and once it is tied the air cannot get out, so the bag puffs up.') },
              { text: q('Không có gì cả', 'Nothing at all'), feedback: q('Nếu không có gì thì túi đã xẹp. Con không thấy không khí, nhưng không khí làm túi phồng lên.', 'If there were nothing, the bag would be flat. You cannot see the air, but it puffs the bag up.') },
              { text: q('Chỉ có bụi', 'Only dust'), feedback: q('Bụi rất nhẹ và rất ít, không làm túi căng được. Chính không khí làm túi phồng lên.', 'Dust is tiny and there is very little of it. What puffs the bag up is air.') }
            ],
            explain: q('Tuy con không nhìn thấy không khí, nhưng không khí vẫn chiếm chỗ, làm túi và bóng phồng lên.', 'You cannot see air, but it takes up space and puffs up bags and balloons.') }
        ]
      },

      apply: {
        intro: q('Không khí ở quanh con cả ngày, trong lốp xe, trong bếp, trong căn phòng. Con thử trả lời nhé.', 'Air is around you all day: in tyres, in the kitchen, in your room. Try these.'),
        figure: { svg: picPump,
          alt: q('Cái bơm xe đạp đang bơm không khí vào lốp xe.', 'A bicycle pump pushing air into a tyre.'),
          caption: q('Ấn bơm, không khí bị nén vào lốp.', 'Push the pump and air is squeezed into the tyre.') },
        questions: [
          { id: 'a-tyre', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 498\" role=\"img\" aria-label=\"Sơ đồ nối tính chịu nén của không khí với bơm nhiều khí vào lốp xe\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Tính chất của không khí</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Property of air</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Có thể bị nén lại</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">Can be squeezed</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Như khi ấn pít-tông ống tiêm</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Just like pushing a sealed syringe</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"241\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Lốp xe căng hơi</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Inflated bicycle tyre</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">Nén nhiều khí vào thể tích</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"364\" font-size=\"24\">nhỏ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"389\" font-size=\"19\">Lots of air in a small space</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"421\" font-size=\"22\">Tạo độ đàn hồi êm khi chạy</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"444\" font-size=\"18\">Packs air tightly for a cushioned</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"466\" font-size=\"18\">ride</text></g></svg>", alt: {"vi":"Không khí có thể bị nén lại nên ta bơm được nhiều không khí vào không gian nhỏ bên trong lốp xe.","en":"Air can be compressed, allowing a large amount of air to be pumped into a small tyre."} },
            prompt: q('Vì sao bơm được rất nhiều không khí vào một cái lốp xe đạp?', 'Why can you pump so much air into one bicycle tyre?'),
            options: [
              { text: q('Không khí bị nén lại trong lốp', 'The air is squeezed in the tyre'), correct: true, feedback: q('Rất đúng. Không khí nén lại được nên lốp chứa được nhiều và căng lên.', 'Yes. Air can be squeezed, so the tyre holds a lot and gets firm.') },
              { text: q('Lốp xe cứ to mãi ra', 'The tyre keeps growing bigger'), feedback: q('Lốp chỉ phồng tới cỡ của nó thôi. Bơm thêm thì không khí bị nén chặt hơn.', 'The tyre only fills to its size. Pumping more squeezes the air tighter.') },
              { text: q('Không khí trong lốp biến mất bớt', 'Some of the air in the tyre vanishes'), feedback: q('Không khí không tự biến mất. Lốp chỉ xẹp khi bị thủng hoặc hở van.', 'Air does not vanish. A tyre only goes flat if it has a hole or a leaky valve.') }
            ],
            explain: q('Lốp xe, bóng đá, phao bơi đều chứa không khí bị nén lại.', 'Bike tyres, footballs and swim rings all hold squeezed air.') },

          { id: 'a-pan', type: 'mcq', kind: 'real-world',
            prompt: q('Chảo dầu bén lửa, mẹ đậy kín vung lại thì lửa tắt. Vì sao?', 'A pan of oil catches fire. Mum covers it with a lid and the fire goes out. Why?'),
            options: [
              { text: q('Vung chặn không khí, lửa thiếu oxygen', 'The lid blocks the air: no oxygen'), correct: true, feedback: q('Đúng rồi. Không khí mới không vào được, lửa thiếu oxygen nên tắt.', 'Yes. Fresh air cannot get in, so the fire runs out of oxygen and goes out.') },
              { text: q('Vung đè bẹp ngọn lửa xuống', 'The lid squashes the flame flat'), feedback: q('Ngọn lửa không bị đè bẹp. Lửa tắt vì vung ngăn không khí, khiến lửa thiếu oxygen.', 'The flame is not squashed. It goes out because the lid keeps out the air and its oxygen.') },
              { text: q('Vung làm dầu lạnh ngay lập tức', 'The lid cools the oil at once'), feedback: q('Dầu vẫn còn rất nóng. Lửa tắt vì không còn oxygen để cháy.', 'The oil is still very hot. The fire goes out because it has no oxygen left to burn.') }
            ],
            explain: q('Chặn không khí là cách làm lửa tắt. Gặp lửa, con không tự dập mà gọi người lớn ngay.', 'Cutting off the air puts a fire out. If you see a fire, do not fight it yourself: call an adult at once.') },

          { id: 'a-smell', type: 'mcq', kind: 'real-world',
            prompt: q('Mẹ nướng bánh trong bếp, con ở phòng khách vẫn ngửi thấy mùi thơm. Mùi thơm đó là của gì?', 'Mum bakes a cake in the kitchen and you smell it in the living room. What makes the smell?'),
            options: [
              { text: q('Của bánh, bay theo không khí', 'The cake, carried by the air'), correct: true, feedback: q('Chuẩn luôn. Mùi thơm là của bánh, bay theo không khí tới mũi con.', 'Yes. The smell comes from the cake and the air carries it to your nose.') },
              { text: q('Của chính không khí trong nhà', 'The air in the house itself'), feedback: q('Không khí sạch không có mùi. Lúc chưa nướng bánh, con đâu có ngửi thấy mùi này.', 'Clean air has no smell. Before the baking, you could not smell it.') },
              { text: q('Của khí oxygen trong nhà', 'The oxygen in the house'), feedback: q('Khí oxygen không có mùi. Mùi thơm là do bánh tỏa ra.', 'Oxygen has no smell. The smell comes from the cake.') }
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
          { id: 'props', front: q('Con kể các tính chất của không khí xem.', 'Name what air is like.'),
            back: q('Trong suốt, không màu, không mùi, không vị, không có hình dạng riêng. Nén lại và giãn ra được.', 'Clear, no colour, no smell, no taste, no shape of its own. It can be squeezed and can spread out.') },
          { id: 'squeeze', front: q('Nén xi lanh bịt kín thì số hạt khí có ít đi không?', 'When you squeeze a sealed syringe, are there fewer air particles?'),
            back: q('Không. Số hạt giữ nguyên, các hạt chỉ sát lại gần nhau hơn.', 'No. The number stays the same; they just get closer together.'),
            figure: { svg: picSyr5, alt: q('Xi lanh nén còn 5 ml, vẫn 12 hạt khí.', 'A syringe squeezed to 5 ml, still 12 particles.') } },
          { id: 'most-gas', front: q('Bạn nói “không khí nhiều nhất là oxygen”. Đúng không? Vì sao?', 'A friend says “air is mostly oxygen”. Is that right? Why?'),
            back: q('Chưa đúng. Nhiều nhất là khí nitrogen, khoảng 4/5. Oxygen chỉ khoảng 1/5.', 'No. Most of it is nitrogen, about 4/5. Oxygen is only about 1/5.') },
          { id: 'candle', front: q('Vì sao úp cốc lên cây nến đang cháy thì nến tắt?', 'Why does a candle go out when you cover it with a glass?'),
            back: q('Nến cháy cần oxygen. Oxygen trong cốc ít dần nên nến tắt.', 'Burning needs oxygen. The oxygen in the glass runs low, so the flame goes out.') },
          { id: 'fifths', front: q('“Khoảng 4/5 không khí là nitrogen” nghĩa là gì? Con nhớ lại bài phân số xem.', 'What does “about 4/5 of the air is nitrogen” mean? Think of fractions.'),
            back: q('Chia không khí thành 5 phần bằng nhau thì khoảng 4 phần là khí nitrogen.', 'Split the air into 5 equal parts: about 4 of them are nitrogen.'),
            figure: { svg: picPie, alt: q('Hình tròn 5 phần: 4 phần nitrogen, 1 phần oxygen.', 'A circle in 5 parts: 4 nitrogen, 1 oxygen.') } },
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
   "en": "A smiling Vietnamese child in a cozy living room looking toward an open doorway with freshly baked bread on a kitchen counter."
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
