/* [Opus] c6-oxygen-air - Oxygen. Không khí (KHTN 6, Bài 11, Chương II Chất quanh ta). Original text and figures.
 * Facts from the SGK (Kết nối tri thức): air by volume about 78% nitrogen, 21% oxygen, 1% carbon dioxide, water vapour and
 * other gases; oxygen is a colourless, odourless, tasteless gas, slightly soluble in water, liquefies at −183 °C;
 * oxygen supports burning and life; causes, harms and protection of air pollution.
 * The jar, the 100-square grid and the pie are drawn by the lab's own model (lessons/c6-oxygen-air/widgets.js), so pictures
 * and lab match. Counting classes: <rect class="cell nitrogen|oxygen|other">, <path class="slice ..." data-percent>,
 * <rect class="jar-water" data-rise>, <path class="mark">, <path class="flame">, <path class="smoke">.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, onCircle = KL.svg.onCircle;
  var M = KL.widgets['c6-oxygen-air/air-lab'].model;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', RED = '#dc2626', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var F = M.FILL;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  /* draw `inner` (made for another frame) moved by (x, y) and scaled by k */
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  function L(size, fill) { return { size: size, weight: 800, fill: fill || INK }; }
  /* the jar experiment in its own 220 x 198 frame (glass centre x = 110, basin water at y = 154) */
  function jar(opts) { return M.jarSvg(110, 154, opts); }
  function swatch(x, y, gas) { return '<rect x="' + x + '" y="' + y + '" width="24" height="24" rx="5" fill="' + F[gas] + '" stroke="' + M.EDGE[gas] + '" stroke-width="2"/>'; }

  /* ---------- small drawings ---------- */
  /** a face looking right; mood 'smile' | 'plain' | 'cough' */
  function face(cx, cy, mood, r) {
    r = r || 34;
    var k = r / 34;
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fcd9b6" stroke="#1e293b" stroke-width="3"/>' +
      '<path d="M' + (cx - r) + ',' + (cy - 6 * k) + ' A' + r + ',' + r + ' 0 0 1 ' + (cx + r) + ',' + (cy - 6 * k) + ' Q' + cx + ',' + (cy - 22 * k) + ' ' + (cx - r) + ',' + (cy - 6 * k) + ' Z" fill="#3f2a1d"/>' +
      '<circle cx="' + (cx - 11 * k) + '" cy="' + (cy + 2 * k) + '" r="' + 3.5 * k + '" fill="#1e293b"/><circle cx="' + (cx + 11 * k) + '" cy="' + (cy + 2 * k) + '" r="' + 3.5 * k + '" fill="#1e293b"/>';
    if (mood === 'smile') s += '<path d="M' + (cx - 11 * k) + ',' + (cy + 18 * k) + ' Q' + cx + ',' + (cy + 27 * k) + ' ' + (cx + 11 * k) + ',' + (cy + 18 * k) + '" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>';
    else if (mood === 'cough') s += '<ellipse cx="' + cx + '" cy="' + (cy + 21 * k) + '" rx="' + 6 * k + '" ry="' + 5 * k + '" fill="#7f1d1d"/>';
    else s += '<path d="M' + (cx - 9 * k) + ',' + (cy + 21 * k) + ' L' + (cx + 9 * k) + ',' + (cy + 21 * k) + '" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>';
    return s;
  }
  function dot(x, y, gas, r) { return '<circle class="gas ' + gas + '" cx="' + x + '" cy="' + y + '" r="' + (r || 6) + '" fill="' + F[gas] + '" stroke="' + M.EDGE[gas] + '" stroke-width="2"/>'; }
  function puff(x, y, r, fill) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || '#9ca3af') + '" fill-opacity="0.85"/>'; }
  function smoke(x, y, k) {   // a rising cloud of smoke, bottom at (x, y)
    k = k || 1;
    return puff(x, y - 8 * k, 9 * k) + puff(x + 8 * k, y - 24 * k, 12 * k) + puff(x - 2 * k, y - 44 * k, 14 * k) + puff(x + 12 * k, y - 62 * k, 13 * k, '#6b7280');
  }
  function tree(x, y, k) {    // trunk foot at (x, y)
    k = k || 1;
    return '<rect x="' + (x - 7 * k) + '" y="' + (y - 50 * k) + '" width="' + 14 * k + '" height="' + 50 * k + '" fill="#92400e"/>' +
      '<circle cx="' + x + '" cy="' + (y - 70 * k) + '" r="' + 34 * k + '" fill="#4ade80" stroke="#15803d" stroke-width="3"/>' +
      '<circle cx="' + (x - 22 * k) + '" cy="' + (y - 52 * k) + '" r="' + 20 * k + '" fill="#4ade80" stroke="#15803d" stroke-width="3"/>' +
      '<circle cx="' + (x + 22 * k) + '" cy="' + (y - 52 * k) + '" r="' + 20 * k + '" fill="#4ade80" stroke="#15803d" stroke-width="3"/>';
  }
  function fish(x, y, k) {    // a fish looking right, centre (x, y)
    k = k || 1;
    return '<path d="M' + (x - 30 * k) + ',' + y + ' L' + (x - 50 * k) + ',' + (y - 16 * k) + ' L' + (x - 50 * k) + ',' + (y + 16 * k) + ' Z" fill="#f59e0b" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="' + 34 * k + '" ry="' + 18 * k + '" fill="#fbbf24" stroke="#b45309" stroke-width="2.5"/>' +
      '<circle cx="' + (x + 18 * k) + '" cy="' + (y - 4 * k) + '" r="' + 4 * k + '" fill="#1e293b"/>' +
      '<path d="M' + (x + 4 * k) + ',' + (y - 12 * k) + ' Q' + (x + 10 * k) + ',' + y + ' ' + (x + 4 * k) + ',' + (y + 12 * k) + '" fill="none" stroke="#b45309" stroke-width="2"/>';
  }
  function glass(x, y, h, fill) {   // an ordinary drinking glass standing on y
    return '<path d="M' + (x - 34) + ',' + (y - h) + ' L' + (x - 26) + ',' + y + ' L' + (x + 26) + ',' + y + ' L' + (x + 34) + ',' + (y - h) + '" fill="' + (fill || 'none') + '" fill-opacity="0.85" stroke="#475569" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  function table(x1, x2, y) { return '<path d="M' + x1 + ',' + y + ' L' + x2 + ',' + y + '" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>'; }
  function car(x, y) {        // a car standing on y, rear (exhaust) on the left at x
    return '<path d="M' + x + ',' + (y - 14) + ' L' + x + ',' + (y - 34) + ' L' + (x + 18) + ',' + (y - 34) + ' L' + (x + 30) + ',' + (y - 52) + ' L' + (x + 62) + ',' + (y - 52) + ' L' + (x + 76) + ',' + (y - 34) + ' L' + (x + 88) + ',' + (y - 30) + ' L' + (x + 88) + ',' + (y - 14) + ' Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M' + (x + 34) + ',' + (y - 47) + ' L' + (x + 58) + ',' + (y - 47) + ' L' + (x + 68) + ',' + (y - 35) + ' L' + (x + 27) + ',' + (y - 35) + ' Z" fill="#bfdbfe"/>' +
      '<circle cx="' + (x + 20) + '" cy="' + (y - 12) + '" r="11" fill="#1e293b"/><circle cx="' + (x + 70) + '" cy="' + (y - 12) + '" r="11" fill="#1e293b"/>' +
      '<rect x="' + (x - 8) + '" y="' + (y - 22) + '" width="10" height="5" fill="#475569"/>' + puff(x - 14, y - 22, 7) + puff(x - 22, y - 34, 9) + puff(x - 16, y - 50, 10, '#6b7280');
  }
  function factory(x, y, noSmoke) {    // a factory on y, left edge x, 84 wide
    return '<rect x="' + (x + 56) + '" y="' + (y - 92) + '" width="16" height="92" fill="#94a3b8" stroke="#334155" stroke-width="3"/>' +
      '<path d="M' + x + ',' + y + ' L' + x + ',' + (y - 40) + ' L' + (x + 18) + ',' + (y - 54) + ' L' + (x + 18) + ',' + (y - 40) + ' L' + (x + 36) + ',' + (y - 54) + ' L' + (x + 36) + ',' + (y - 40) + ' L' + (x + 84) + ',' + (y - 40) + ' L' + (x + 84) + ',' + y + ' Z" fill="#cbd5e1" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="' + (x + 10) + '" y="' + (y - 28) + '" width="14" height="12" fill="#fde68a"/><rect x="' + (x + 34) + '" y="' + (y - 28) + '" width="14" height="12" fill="#fde68a"/>' +
      (noSmoke ? puff(x + 64, y - 100, 7) + puff(x + 72, y - 110, 9) : smoke(x + 64, y - 94, 0.7));
  }
  function rubbish(x, y) {    // a burning pile of rubbish, centre x, on y
    return '<path d="M' + (x - 40) + ',' + y + ' Q' + (x - 30) + ',' + (y - 26) + ' ' + x + ',' + (y - 30) + ' Q' + (x + 30) + ',' + (y - 26) + ' ' + (x + 40) + ',' + y + ' Z" fill="#78716c" stroke="#44403c" stroke-width="3"/>' +
      '<path d="M' + (x - 16) + ',' + (y - 24) + ' Q' + (x - 22) + ',' + (y - 44) + ' ' + (x - 8) + ',' + (y - 58) + ' Q' + (x - 6) + ',' + (y - 44) + ' ' + x + ',' + (y - 40) + ' Q' + (x + 4) + ',' + (y - 58) + ' ' + (x + 14) + ',' + (y - 66) +
      ' Q' + (x + 12) + ',' + (y - 46) + ' ' + (x + 18) + ',' + (y - 26) + ' Z" fill="#f97316" stroke="#c2410c" stroke-width="2" stroke-linejoin="round"/>' + smoke(x + 2, y - 66, 0.8);
  }
  function volcano(x, y) {    // a volcano on y, centre x
    return '<path d="M' + (x - 46) + ',' + y + ' L' + (x - 14) + ',' + (y - 62) + ' L' + (x + 14) + ',' + (y - 62) + ' L' + (x + 46) + ',' + y + ' Z" fill="#a16207" stroke="#713f12" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M' + (x - 14) + ',' + (y - 62) + ' L' + (x - 6) + ',' + (y - 40) + ' L' + x + ',' + (y - 52) + ' L' + (x + 6) + ',' + (y - 36) + ' L' + (x + 14) + ',' + (y - 62) + ' Z" fill="#ef4444"/>' +
      puff(x - 6, y - 74, 11, '#57534e') + puff(x + 10, y - 86, 13, '#57534e') + puff(x - 4, y - 104, 15, '#44403c');
  }
  function cloud(x, y, fill) {
    fill = fill || '#e2e8f0';
    return '<path d="M' + (x - 40) + ',' + (y + 14) + ' Q' + (x - 54) + ',' + (y + 14) + ' ' + (x - 50) + ',' + y + ' Q' + (x - 48) + ',' + (y - 16) + ' ' + (x - 28) + ',' + (y - 12) + ' Q' + (x - 20) + ',' + (y - 30) + ' ' + x + ',' + (y - 26) +
      ' Q' + (x + 22) + ',' + (y - 30) + ' ' + (x + 28) + ',' + (y - 12) + ' Q' + (x + 50) + ',' + (y - 14) + ' ' + (x + 50) + ',' + (y + 2) + ' Q' + (x + 50) + ',' + (y + 14) + ' ' + (x + 38) + ',' + (y + 14) + ' Z" fill="' + fill + '" stroke="#64748b" stroke-width="3" stroke-linejoin="round"/>';
  }
  function bolt(x, y) {       // lightning from (x, y) down about 70
    return '<path d="M' + x + ',' + y + ' L' + (x - 14) + ',' + (y + 34) + ' L' + (x - 2) + ',' + (y + 34) + ' L' + (x - 12) + ',' + (y + 70) + ' L' + (x + 16) + ',' + (y + 24) + ' L' + (x + 3) + ',' + (y + 24) + ' L' + (x + 12) + ',' + y + ' Z" fill="#facc15" stroke="#a16207" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  function bus(x, y) {        // a bus on y, left edge x, 110 wide
    var s = '<rect x="' + x + '" y="' + (y - 62) + '" width="110" height="50" rx="8" fill="#facc15" stroke="#a16207" stroke-width="3"/>';
    for (var i = 0; i < 4; i++) s += '<rect x="' + (x + 8 + i * 25) + '" y="' + (y - 54) + '" width="19" height="16" rx="2" fill="#bfdbfe"/>';
    return s + '<circle cx="' + (x + 24) + '" cy="' + (y - 12) + '" r="10" fill="#1e293b"/><circle cx="' + (x + 86) + '" cy="' + (y - 12) + '" r="10" fill="#1e293b"/>';
  }
  function windmill(x, y) {   // a wind turbine, foot at (x, y), hub 80 above
    var hub = { x: x, y: y - 80 }, s = '<path d="M' + (x - 4) + ',' + y + ' L' + (x - 2) + ',' + hub.y + ' L' + (x + 2) + ',' + hub.y + ' L' + (x + 4) + ',' + y + ' Z" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>';
    [20, 140, 260].forEach(function (d) {
      var tip = onCircle(hub.x, hub.y, 42, d), s1 = onCircle(hub.x, hub.y, 16, d + 14), s2 = onCircle(hub.x, hub.y, 16, d - 6);
      s += '<path d="M' + hub.x + ',' + hub.y + ' L' + s1.x + ',' + s1.y + ' L' + tip.x + ',' + tip.y + ' L' + s2.x + ',' + s2.y + ' Z" fill="#f8fafc" stroke="#475569" stroke-width="2.5" stroke-linejoin="round"/>';
    });
    return s + '<circle cx="' + hub.x + '" cy="' + hub.y + '" r="5" fill="#475569"/>';
  }
  function sun(x, y, r) {
    var s = '';
    for (var d = 0; d < 360; d += 45) { var a = onCircle(x, y, r + 5, d), b = onCircle(x, y, r + 14, d); s += '<path d="M' + a.x + ',' + a.y + ' L' + b.x + ',' + b.y + '" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>'; }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fde047" stroke="#f59e0b" stroke-width="3"/>';
  }

  /* ---------- the candle-and-glass experiment ---------- */
  var picHook = card(at(14, 8, 0.8, jar({ covered: true, lit: true })) + at(210, 8, 0.8, jar({ covered: true, lit: false, rise: 0.2 })) +
    arrow(186, 80, 214, 80, MUTED, 4) +
    T(102, 192, 'lúc đầu', 'at first', L(20)) + T(298, 192, 'nến tắt: còn gì?', 'out: what is left?', L(20, RED)), 230);

  var picA1 = card(at(8, 10, 1, jar({ covered: true, lit: true })) +
    T(318, 52, 'cốc úp', 'upturned glass', L(20)) + arrow(272, 56, 166, 60, MUTED, 4) +
    T(318, 168, 'nước vôi trong', 'limewater', L(20, BLUE)) + arrow(258, 176, 210, 180, MUTED, 4), 220);
  var picA2 = card(at(8, 10, 1, jar({ covered: true, lit: true, rise: 0.1 })) +
    T(320, 52, 'oxygen giảm dần', 'oxygen runs low', L(18, ORANGE)) + arrow(256, 62, 140, 82, MUTED, 4) +
    T(322, 112, 'nước dâng dần', 'water slowly rises', L(18, BLUE)) + arrow(264, 152, 162, 150, MUTED, 4), 220);
  /* the glass is 150 high inside, so 1/5 of it is 30: the water line sits on the first of the 4 marks */
  var picA3 = card(at(8, 10, 1, jar({ covered: true, lit: false, rise: 0.2, marks: true })) +
    '<path d="M164,134 L174,134 L174,164 L164,164" fill="none" stroke="' + BLUE + '" stroke-width="3"/>' + T(182, 158, '1/5', '1/5', { size: 24, weight: 800, fill: BLUE, anchor: 'start' }) +
    T(318, 52, 'nến tắt', 'candle out', L(20, RED)) + arrow(268, 56, 140, 66, MUTED, 4) +
    T(318, 140, 'nước dừng lại', 'water stops', L(20, BLUE)), 220);
  var picA4 = card(at(8, 10, 1, jar({ covered: true, lit: false, rise: 0.2, marks: true })) +
    '<path d="M164,16 L174,16 L174,132 L164,132" fill="none" stroke="' + INK + '" stroke-width="3"/>' + T(182, 82, '4/5', '4/5', { size: 24, weight: 800, fill: INK, anchor: 'start' }) +
    T(318, 60, 'vẫn còn khí', 'still gas', L(20)) + T(318, 120, 'chủ yếu', 'mostly', L(20, BLUE)) + T(318, 168, 'nitrogen', 'nitrogen', L(22, BLUE)), 220);

  /* ---------- what air is made of: 78 / 21 / 1 ---------- */
  var PIE_START = 120;   // turn the pie so the 1% sliver points at its label (it covers 116.4°–120°)
  var picPie = (function () {
    var tip = onCircle(110, 112, 92, 118);
    return card(M.pieSvg(110, 112, 90, null, PIE_START) +
      '<path d="M' + tip.x + ',' + tip.y + ' L222,166" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
      swatch(224, 42, 'nitrogen') + T(256, 62, '78% nitrogen', '78% nitrogen', { size: 20, weight: 800, fill: BLUE, anchor: 'start' }) +
      swatch(224, 92, 'oxygen') + T(256, 112, '21% oxygen', '21% oxygen', { size: 20, weight: 800, fill: ORANGE, anchor: 'start' }) +
      swatch(224, 154, 'other') + T(256, 174, '1% khí khác', '1% other gases', { size: 20, weight: 800, fill: PURPLE, anchor: 'start' }), 220);
  })();
  var picGrid = card(M.gridSvg(12, 12, 18, M.gridCells()) +
    T(306, 34, '1 ô = 1%', '1 square = 1%', L(20, MUTED)) +
    swatch(226, 66, 'nitrogen') + T(258, 86, '78 ô', '78 squares', { size: 20, weight: 800, fill: BLUE, anchor: 'start' }) +
    swatch(226, 114, 'oxygen') + T(258, 134, '21 ô', '21 squares', { size: 20, weight: 800, fill: ORANGE, anchor: 'start' }) +
    swatch(226, 162, 'other') + T(258, 182, '1 ô', '1 square', { size: 20, weight: 800, fill: PURPLE, anchor: 'start' }), 222);
  var picOther = (function () {
    // a glass of ice water with drops on the outside: water vapour from the air
    var s = glass(90, 166, 110, '#e0f2fe');
    s += '<rect x="72" y="80" width="20" height="20" rx="3" fill="#fff" stroke="#93c5fd" stroke-width="2"/><rect x="92" y="104" width="18" height="18" rx="3" fill="#fff" stroke="#93c5fd" stroke-width="2"/>';
    [[52, 76], [126, 70], [56, 112], [128, 106], [62, 142], [120, 140]].forEach(function (d) { s += '<path d="M' + d[0] + ',' + (d[1] - 7) + ' q5,8 0,12 q-5,-4 0,-12 Z" fill="#3b82f6"/>'; });
    s += table(30, 160, 168) + T(96, 192, 'hơi nước', 'water vapour', L(20, BLUE));
    // a tree taking in carbon dioxide
    s += tree(300, 166, 1) + table(240, 370, 168);
    s += arrow(212, 40, 262, 80, PURPLE, 4) + dot(206, 34, 'other', 7);
    s += T(300, 194, 'carbon dioxide', 'carbon dioxide', L(20, PURPLE));
    return card(s, 222);
  })();

  /* ---------- oxygen ---------- */
  var picColorless = (function () {
    var s = '<circle cx="48" cy="100" r="22" fill="#fff" stroke="#1e293b" stroke-width="3"/><circle cx="56" cy="100" r="10" fill="#1e293b"/>';
    s += '<path d="M76,100 L226,100" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="8 7"/>';
    // a closed glass jar full of oxygen: it looks empty
    s += '<rect x="112" y="36" width="96" height="150" rx="14" fill="#f0f9ff" stroke="#475569" stroke-width="4"/><rect x="128" y="22" width="64" height="18" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="3"/>';
    s += '<rect x="122" y="140" width="76" height="30" rx="6" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>' + T(160, 161, 'oxygen', 'oxygen', L(18, ORANGE));
    s += T(318, 56, 'không màu', 'colourless', L(20)) + T(318, 112, 'không mùi', 'no smell', L(20)) + T(318, 168, 'không vị', 'no taste', L(20));
    return card(s, 220);
  })();
  var picFish = (function () {
    var s = '<rect x="24" y="52" width="214" height="146" fill="#bfdbfe"/><path d="M24,52 L238,52" stroke="#3b82f6" stroke-width="3"/>';
    s += fish(126, 128, 1);
    [[62, 82], [196, 78], [80, 170], [212, 156], [170, 184], [48, 128]].forEach(function (p) { s += dot(p[0], p[1], 'oxygen', 5); });
    s += '<path d="M24,30 L24,198 L238,198 L238,30" fill="none" stroke="#475569" stroke-width="5" stroke-linejoin="round"/>';
    s += T(318, 76, 'một ít oxygen', 'a little oxygen', L(20, ORANGE)) + T(318, 150, 'hoà tan', 'dissolved', L(20, BLUE)) + arrow(268, 106, 222, 150, MUTED, 4);
    return card(s, 220);
  })();
  var picFire = card(table(150, 340, 198) + at(200, 198, 2.2, M.candleSvg(0, 0, true, 34)) +
    arrow(96, 64, 168, 82, ORANGE, 5) + arrow(304, 64, 232, 82, ORANGE, 5) + dot(86, 60, 'oxygen', 7) + dot(314, 60, 'oxygen', 7) +
    T(70, 36, 'oxygen', 'oxygen', L(20, ORANGE)) + T(330, 36, 'oxygen', 'oxygen', L(20, ORANGE)) +
    T(90, 112, 'sáp nến', 'candle wax', L(20)) + T(90, 164, 'là chất cháy', 'is the fuel', L(20, RED)) + arrow(146, 140, 174, 150, MUTED, 4), 220);
  var picBreathe = (function () {
    var s = face(84, 70, 'smile') + '<path d="M52,104 Q84,138 116,104 L128,170 L40,170 Z" fill="#38bdf8" stroke="#1e293b" stroke-width="3"/>';
    s += arrow(176, 76, 126, 80, ORANGE, 4) + dot(190, 72, 'oxygen') + dot(206, 90, 'oxygen');
    s += tree(318, 170, 0.9) + arrow(234, 64, 278, 86, ORANGE, 4) + dot(226, 58, 'oxygen');
    s += T(84, 198, 'người', 'people', L(18)) + T(318, 198, 'cây', 'plants', L(18));
    return card(s, 232);
  })();

  /* ---------- the air around the Earth ---------- */
  var picRoles = (function () {
    var s = tree(110, 196, 1) + table(40, 180, 198);
    s += dot(36, 44, 'other', 7) + arrow(46, 50, 88, 100, PURPLE, 4) + T(110, 30, 'carbon dioxide', 'carbon dioxide', L(18, PURPLE));
    s += cloud(300, 52) + bolt(296, 66) + '<path d="M220,198 L380,198" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>';
    s += '<path d="M240,198 Q300,178 360,198 Z" fill="#a16207"/>';
    [270, 300, 330].forEach(function (x) { s += '<path d="M' + x + ',190 L' + x + ',176 M' + x + ',182 q-9,-2 -10,-10 q8,0 10,8 M' + x + ',178 q8,-4 10,-12 q-9,2 -10,10" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>'; });
    s += T(352, 128, 'nitrogen', 'nitrogen', L(20, BLUE));
    return card(s, 220);
  })();
  var picShield = (function () {
    var s = '<path d="M-10,220 Q200,10 410,220 Z" fill="#bae6fd"/><path d="M10,220 Q200,90 390,220 Z" fill="#22c55e" stroke="#15803d" stroke-width="3"/>';
    s += '<path d="M-10,220 Q200,10 410,220" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="8 6"/>';
    // a meteor coming down from the top right, burning up inside the layer of air
    s += '<path d="M322,22 L250,132" stroke="#f97316" stroke-width="14" stroke-linecap="round" stroke-opacity="0.5"/><path d="M322,22 L254,126" stroke="#facc15" stroke-width="6" stroke-linecap="round"/>';
    s += '<circle cx="245" cy="140" r="10" fill="#78716c" stroke="#44403c" stroke-width="3"/>';
    s += T(90, 40, 'thiên thạch', 'meteor', L(20, ORANGE)) + T(90, 88, 'bốc cháy', 'burns up', L(20, RED)) + arrow(146, 84, 228, 134, MUTED, 4);
    s += T(200, 192, 'Trái Đất', 'Earth', L(20, '#14532d'));
    s += T(352, 90, 'không khí', 'air', L(18, '#0369a1')) + arrow(356, 116, 350, 180, MUTED, 4);
    return card(s, 220);
  })();
  var picSources = card(car(44, 160) + factory(140, 160) + rubbish(266, 160) + volcano(352, 160) + table(10, 390, 162) +
    T(88, 192, 'xe cộ', 'vehicles', L(18)) + T(172, 192, 'nhà máy', 'factories', L(18)) + T(270, 192, 'đốt rác', 'burning waste', L(18)) + T(362, 192, 'núi lửa', 'volcanoes', L(18, '#713f12')), 220);
  var picHarm = (function () {
    var s = face(70, 98, 'cough', 30) + puff(112, 120, 6, '#cbd5e1') + puff(124, 112, 8, '#cbd5e1') + puff(118, 96, 5, '#cbd5e1');
    s += '<path d="M44,128 Q70,150 96,128 L104,162 L36,162 Z" fill="#38bdf8" stroke="#1e293b" stroke-width="3"/>';
    // acid rain on a building
    s += cloud(200, 50, '#94a3b8');
    [[176, 82], [198, 92], [220, 82], [186, 112], [210, 116]].forEach(function (d) { s += '<path d="M' + d[0] + ',' + d[1] + ' l-4,10" stroke="#65a30d" stroke-width="3.5" stroke-linecap="round"/>'; });
    s += '<rect x="168" y="124" width="64" height="40" fill="#e7e5e4" stroke="#57534e" stroke-width="3"/><path d="M160,124 L200,104 L240,124 Z" fill="#d6d3d1" stroke="#57534e" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M180,140 l6,8 l-4,8 M214,134 l-5,10" fill="none" stroke="#57534e" stroke-width="2"/>';
    // a warming Earth with a thermometer
    s += '<circle cx="318" cy="114" r="40" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3"/><path d="M292,96 q14,-10 24,0 q8,12 -4,22 q-12,6 -20,-6 Z M322,124 q12,-6 18,6 q-2,14 -14,10 Z" fill="#4ade80"/>';
    s += '<rect x="364" y="58" width="14" height="80" rx="7" fill="#fff" stroke="#475569" stroke-width="3"/><circle cx="371" cy="146" r="12" fill="' + RED + '" stroke="#475569" stroke-width="3"/><rect x="368" y="74" width="7" height="68" fill="' + RED + '"/>';
    s += T(70, 196, 'bệnh hô hấp', 'lung illness', L(18)) + T(200, 196, 'mưa acid', 'acid rain', L(18, '#4d7c0f')) + T(328, 196, 'ấm lên', 'warming', L(18, RED));
    return card(s, 220);
  })();
  var picProtect = (function () {
    var s = tree(66, 160, 0.95) + '<path d="M30,162 L102,162" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>';
    s += bus(146, 160) + table(136, 266, 162);
    s += sun(300, 50, 15) + windmill(364, 160) + '<path d="M286,160 L298,118 L334,118 L322,160 Z" fill="#1e3a8a" stroke="#475569" stroke-width="3"/><path d="M292,139 L328,139 M310,118 L304,160" stroke="#93c5fd" stroke-width="2"/>';
    s += table(280, 390, 162);
    s += T(66, 192, 'trồng cây', 'plant trees', L(18, GREEN)) + T(200, 192, 'đi xe buýt', 'take the bus', L(18)) + T(334, 192, 'điện sạch', 'clean power', L(18, '#a16207'));
    return card(s, 220);
  })();

  /* ---------- summary: the whole lesson in one picture ---------- */
  var figMap = (function () {
    var H = 478, s = '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" rx="16" fill="#f8fafc"/>';
    s += '<path d="M200,70 L200,366" stroke="#0369a1" stroke-width="4"/>';
    s += '<rect x="120" y="8" width="160" height="62" rx="20" fill="#e0f2fe" stroke="#0369a1" stroke-width="4"/>' + T(200, 38, 'Không khí', 'Air', { size: 26, weight: 800, fill: '#0369a1' });
    // row 1: what air is made of
    s += '<rect x="10" y="84" width="380" height="146" rx="14" fill="#ffffff" stroke="#93c5fd" stroke-width="3"/>';
    s += M.pieSvg(92, 157, 60, null, PIE_START);
    s += swatch(178, 96, 'nitrogen') + T(210, 116, '78% nitrogen', '78% nitrogen', { size: 20, weight: 800, fill: BLUE, anchor: 'start' });
    s += swatch(178, 138, 'oxygen') + T(210, 158, '21% oxygen', '21% oxygen', { size: 20, weight: 800, fill: ORANGE, anchor: 'start' });
    s += swatch(178, 180, 'other') + T(210, 200, '1% khí khác', '1% other gases', { size: 20, weight: 800, fill: PURPLE, anchor: 'start' });
    // row 2: oxygen
    function box(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="182" height="106" rx="14" fill="#ffffff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += box(10, 244, '#fdba74') + box(208, 244, '#fdba74');
    s += at(101, 302, 1, M.candleSvg(0, 0, true, 22)) + T(101, 322, 'duy trì sự cháy', 'supports burning', L(18, ORANGE));
    s += face(274, 274, 'smile', 22) + tree(334, 300, 0.42) + dot(304, 266, 'oxygen', 5) + T(299, 322, 'cần cho hô hấp', 'needed to breathe', L(18, ORANGE));
    // row 3: pollution and protection
    s += box(10, 362, '#a8a29e') + box(208, 362, '#86efac');
    s += at(40, 422, 0.5, factory(0, 0, true)) + at(112, 422, 0.55, car(0, 0)) + T(101, 440, 'khói, bụi, khí thải', 'smoke, dust, fumes', L(18, '#57534e'));
    s += tree(262, 418, 0.5) + at(292, 418, 0.5, bus(0, 0)) + T(299, 440, 'trồng cây, đi xe buýt', 'plant trees, take the bus', L(18, GREEN));
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'c6-oxygen-air',
    version: 4,
    minutes: 35,
    summary: { vi: 'Úp cốc lên ngọn nến, nến tắt mà cốc vẫn đầy khí. Vậy không khí gồm những gì, và oxygen quan trọng ra sao?', en: 'Cover a candle with a glass: it goes out, yet the glass is still full of gas. So what is air made of, and why does oxygen matter?' },

    terms: [
      { vi: 'oxygen', en: 'oxygen' },
      { vi: 'nitrogen', en: 'nitrogen' },
      { vi: 'carbon dioxide', en: 'carbon dioxide' },
      { vi: 'không khí', en: 'air' },
      { vi: 'thành phần phần trăm thể tích', en: 'percentage by volume', note: { vi: 'trong 100 lít khí có bao nhiêu lít mỗi chất', en: 'how many litres of each gas in every 100 litres' } },
      { vi: 'sự cháy', en: 'burning (combustion)' },
      { vi: 'duy trì sự cháy', en: 'support burning', note: { vi: 'giúp chất khác cháy, tự nó không cháy', en: 'helps other things burn; it does not burn itself' } },
      { vi: 'hô hấp', en: 'respiration (breathing)' },
      { vi: 'ô nhiễm không khí', en: 'air pollution' },
      { vi: 'khí thải', en: 'exhaust gases (fumes)' },
      { vi: 'mưa acid', en: 'acid rain' },
      { vi: 'bình dưỡng khí', en: 'breathing tank (oxygen tank)' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm nến cháy và vai trò oxygen quanh ta', en: 'Candle experiment and oxygen\'s role around us' },
        url: 'https://www.youtube.com/watch?v=PD3YvOuBqYc' },
      { kind: 'video', lang: 'vi', source: 'Vũ Thị Lê', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm cốc úp nến đo tỉ lệ 1/5 oxygen', en: 'Candle-in-cup lab showing 1/5 oxygen in air' },
        url: 'https://www.youtube.com/watch?v=06TDwlFS7-c' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tính chất oxygen và thành phần không khí (78% N₂, 21% O₂)', en: 'Oxygen properties and air composition (78% N2, 21% O2)' },
        url: 'https://www.youtube.com/watch?v=DkLan-DMxUs' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Video tiếng Anh: không khí gồm những khí nào', en: 'English videos: what is air made of' },
        url: search('composition of air for kids nitrogen oxygen') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Video tiếng Anh: ô nhiễm không khí và cách giảm', en: 'English videos: air pollution and how to reduce it' },
        url: search('air pollution causes effects solutions for kids') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Ở lớp, cô giáo đặt cây nến đang cháy vào chậu nước rồi úp một cốc thuỷ tinh lên. Nến cháy thêm một lúc rồi tắt, nước trong chậu dâng lên một chút vào cốc.', en: 'In class, the teacher stands a burning candle in a basin of water and puts a glass over it. The candle burns a little longer, then goes out, and some water rises into the glass.' },
        figure: { svg: picHook,
          alt: { vi: 'Bên trái: nến đang cháy dưới cốc úp trong chậu nước. Bên phải: nến đã tắt, nước dâng lên một chút trong cốc.', en: 'Left: a candle burning under an upturned glass in a basin of water. Right: the candle is out and a little water has risen into the glass.' } },
        prompt: { vi: 'Lúc nến tắt, trong cốc còn gì?', en: 'When the candle goes out, what is left in the glass?' },
        options: [
          { text: { vi: 'Không còn gì, vì nến đã đốt hết sạch không khí trong cốc.', en: 'Nothing: the candle has burned up all the air in the glass.' } },
          { text: { vi: 'Vẫn còn nhiều khí, chủ yếu là nitrogen; chỉ có oxygen là gần hết.', en: 'Still plenty of gas, mostly nitrogen; only the oxygen is nearly gone.' } },
          { text: { vi: 'Toàn là khói đen của nến, chiếm hết chỗ không khí cũ.', en: 'Only black smoke from the candle, filling the place of the old air.' } }
        ],
        answer: 1,
        reveal: { vi: 'Nước chỉ dâng khoảng **1/5** cốc. Phần 4/5 phía trên vẫn là khí, chủ yếu là **nitrogen**. Nến cần **oxygen** để cháy, mà oxygen chỉ chiếm khoảng 1/5 không khí. Oxygen gần hết thì nến tắt, dù cốc vẫn đầy khí.', en: 'The water rises only about **1/5** of the glass. The top 4/5 is still gas, mostly **nitrogen**. The candle needs **oxygen** to burn, and oxygen is only about 1/5 of the air. When the oxygen is nearly used up the candle goes out, although the glass is still full of gas.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Đây là phòng thí nghiệm ảo, không có lửa thật. Ở phần **Cốc úp nến**, con chọn cỡ cốc, úp lên nến và xem nước dâng tới đâu. Ở phần **Lưới 100 ô**, mỗi ô là 1% không khí: con tô cho đúng thành phần không khí.', en: 'This is a virtual lab with no real fire. In **Candle under a glass**, pick a glass size, cover the candle and see how far the water rises. In **100-square grid**, each square is 1% of the air: colour the grid to match what air is made of.' },
        widget: 'c6-oxygen-air/air-lab',
        tasks: [
          { id: 'burn', auto: true, text: { vi: 'Úp cốc lên nến và chờ đến khi nến tắt. Nước dâng lên khoảng bao nhiêu phần cốc?', en: 'Cover the candle and wait until it goes out. About what part of the glass does the water fill?' } },
          { id: 'sizes', auto: true, text: { vi: 'Làm lại với một cỡ cốc khác. Cốc to hơn thì nến cháy lâu hơn hay ngắn hơn? Nước vẫn dâng khoảng 1/5 chứ?', en: 'Try again with another glass size. Does a bigger glass make the candle burn longer or shorter? Does the water still rise about 1/5?' } },
          { id: 'grid', auto: true, text: { vi: 'Ở Lưới 100 ô, tô đúng số ô cho nitrogen, oxygen và khí khác.', en: 'In the 100-square grid, colour the right number of squares for nitrogen, oxygen and other gases.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Trong thí nghiệm, nến cháy thêm một lúc rồi tắt, còn nước dâng lên một chút rồi dừng. Hai điều này cho ta biết không khí gồm những gì.', en: 'In the experiment the candle burns a while and goes out, and the water rises a little and then stops. Those two facts tell us what air is made of.' } },
          { type: 'chain', title: { vi: 'Thí nghiệm cốc úp nến', en: 'The candle-under-a-glass experiment' }, items: [
            { svg: picA1, alt: { vi: 'Nến cháy trên giá đỡ trong chậu nước vôi trong, có cốc thuỷ tinh úp lên.', en: 'A candle burning on a stand in a basin of limewater, with a glass turned upside down over it.' },
              text: { vi: 'Úp cốc lên nến đang cháy trong chậu nước vôi trong. Oxygen trong cốc giúp nến cháy tiếp.', en: 'Put a glass over a burning candle standing in limewater. The oxygen in the glass keeps the candle burning.' } },
            { svg: picA2, alt: { vi: 'Nến vẫn cháy, nước trong cốc đã dâng lên một ít.', en: 'The candle still burns and the water in the glass has risen a little.' },
              text: { vi: 'Nến dùng dần oxygen. Nước dâng lên chiếm chỗ phần oxygen đã mất.', en: 'The candle uses up the oxygen bit by bit. Water rises to take the place of the oxygen that is gone.' } },
            { svg: picA3, alt: { vi: 'Nến đã tắt. Cốc chia 5 phần bằng nhau, nước dâng đúng tới vạch thứ nhất, tức 1/5 cốc.', en: 'The candle is out. The glass is split into 5 equal parts and the water reaches the first mark: 1/5 of the glass.' },
              text: { vi: 'Nến tắt, nước dừng ở khoảng 1/5 cốc. Vậy oxygen chiếm khoảng 1/5 thể tích không khí.', en: 'The candle goes out and the water stops at about 1/5 of the glass. So oxygen is about 1/5 of the air by volume.' } },
            { svg: picA4, alt: { vi: '4/5 phía trên của cốc vẫn là khí, chủ yếu là nitrogen.', en: 'The top 4/5 of the glass is still gas, mostly nitrogen.' },
              text: { vi: '4/5 cốc còn lại vẫn là khí, chủ yếu là nitrogen. Nitrogen không duy trì sự cháy nên nến tắt.', en: 'The other 4/5 is still gas, mostly nitrogen. Nitrogen does not support burning, so the candle goes out.' } }
          ] },
          { type: 'callout', kind: 'warning', text: { vi: 'Thí nghiệm này có lửa và cốc thuỷ tinh. Con chỉ xem, hoặc làm cùng bố mẹ hoặc thầy cô ở lớp, không tự làm ở nhà. Đợi cốc nguội rồi mới chạm vào.', en: 'This experiment uses fire and glass. Only watch it, or do it with a parent or teacher at school, never on your own at home. Wait until the glass is cool before touching it.' } },
          { type: 'callout', kind: 'model', text: { vi: 'Cốc úp nến chỉ là cách đo gần đúng. Nến thường tắt khi oxygen còn quá ít, chưa hết hẳn. Khí carbon dioxide do nến sinh ra bị nước vôi trong hấp thụ. Vì vậy ta chỉ nói oxygen chiếm **khoảng** 1/5.', en: 'The candle test is only an approximate measurement. A candle usually goes out when there is too little oxygen, not when it is all gone. The carbon dioxide the candle makes is soaked up by the limewater. So we only say oxygen is **about** 1/5.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Nến tắt vì trong cốc hết không khí."** Không đúng. Nước chỉ dâng khoảng 1/5, nên 4/5 cốc vẫn đầy khí, chủ yếu là nitrogen. Nến tắt vì thiếu oxygen.', en: '**"The candle goes out because the glass has no air left."** Not true. The water rises only about 1/5, so 4/5 of the glass is still full of gas, mostly nitrogen. The candle goes out for lack of oxygen.' } },
          { type: 'chain', title: { vi: 'Không khí gồm những gì?', en: 'What is air made of?' }, items: [
            { svg: picPie, alt: { vi: 'Hình tròn chia theo thể tích: phần nitrogen 78%, phần oxygen 21%, một lát rất mỏng 1% là các khí khác.', en: 'A pie by volume: nitrogen 78%, oxygen 21%, and a very thin 1% slice of other gases.' },
              text: { vi: 'Theo thể tích, không khí có khoảng 78% nitrogen, 21% oxygen và 1% các khí khác.', en: 'By volume, air is about 78% nitrogen, 21% oxygen and 1% other gases.' } },
            { svg: picGrid, alt: { vi: 'Lưới 100 ô: 78 ô xanh là nitrogen, 21 ô cam là oxygen, 1 ô tím là khí khác.', en: 'A 100-square grid: 78 blue squares of nitrogen, 21 orange squares of oxygen, 1 purple square of other gases.' },
              text: { vi: 'Cứ 100 lít không khí có khoảng 78 lít nitrogen, 21 lít oxygen. Nitrogen nhiều gấp gần 4 lần oxygen.', en: 'Every 100 litres of air hold about 78 litres of nitrogen and 21 of oxygen. There is almost 4 times as much nitrogen as oxygen.' } },
            { svg: picOther, alt: { vi: 'Cốc nước đá có giọt nước đọng bên ngoài: không khí có hơi nước. Cái cây lấy khí carbon dioxide từ không khí.', en: 'A glass of ice water with drops on the outside: air holds water vapour. A tree takes carbon dioxide from the air.' },
              text: { vi: '1% còn lại gồm carbon dioxide, hơi nước và khí khác. Cốc nước đá đọng nước bên ngoài vì không khí có hơi nước.', en: 'The last 1% is carbon dioxide, water vapour and other gases. A glass of ice water gets wet outside because air holds water vapour.' } }
          ] },
          { type: 'check', question: { id: 'c-litres', type: 'mcq',
            prompt: { vi: 'Trong 100 lít không khí có khoảng bao nhiêu lít oxygen?', en: 'About how many litres of oxygen are there in 100 litres of air?' },
            options: [
              { text: { vi: 'Khoảng 21 lít', en: 'About 21 litres' }, correct: true, feedback: { vi: 'Chính xác, oxygen chiếm khoảng 21% thể tích, nên 100 lít có khoảng 21 lít.', en: 'Exactly: oxygen is about 21% by volume, so 100 litres hold about 21 litres.' } },
              { text: { vi: 'Khoảng 78 lít', en: 'About 78 litres' }, feedback: { vi: '78 lít là phần của nitrogen, khí nhiều nhất. Oxygen chỉ khoảng 21%.', en: '78 litres is the nitrogen, the biggest part. Oxygen is only about 21%.' } },
              { text: { vi: 'Khoảng 50 lít', en: 'About 50 litres' }, feedback: { vi: 'Không khí không chia đôi oxygen với nitrogen. Trong thí nghiệm, nước chỉ dâng khoảng 1/5 cốc chứ không tới nửa cốc.', en: 'Air is not half oxygen, half nitrogen. In the experiment the water rose only about 1/5 of the glass, not half.' } },
              { text: { vi: 'Khoảng 1 lít', en: 'About 1 litre' }, feedback: { vi: '1% là phần của carbon dioxide, hơi nước và khí khác gộp lại, không phải oxygen.', en: '1% is carbon dioxide, water vapour and other gases together, not oxygen.' } }
            ],
            explain: { vi: 'Oxygen chiếm khoảng 21% thể tích không khí: 100 lít có khoảng 21 lít.', en: 'Oxygen is about 21% of the air by volume: 100 litres hold about 21 litres.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Không khí phần lớn là oxygen."** Sai. Khí nhiều nhất là nitrogen, khoảng 78%. Oxygen chỉ khoảng 21%, chưa tới 1/4 không khí.', en: '**"Air is mostly oxygen."** Wrong. The gas with the most is nitrogen, about 78%. Oxygen is only about 21%, less than 1/4 of the air.' } },
          { type: 'chain', title: { vi: 'Oxygen: tính chất và vai trò', en: 'Oxygen: properties and roles' }, items: [
            { svg: picColorless, alt: { vi: 'Một bình kín đựng oxygen trông như bình rỗng: mắt nhìn xuyên qua được.', en: 'A closed jar of oxygen looks empty: the eye sees straight through it.' },
              text: { vi: 'Ở điều kiện thường, oxygen là chất khí không màu, không mùi, không vị. Vì thế ta không nhìn thấy nó.', en: 'Under normal conditions oxygen is a colourless gas with no smell and no taste. That is why we cannot see it.' } },
            { svg: picFish, alt: { vi: 'Con cá trong bể nước, trong nước có vài chấm cam là oxygen hoà tan.', en: 'A fish in a tank; a few orange dots in the water are dissolved oxygen.' },
              text: { vi: 'Oxygen ít tan trong nước, nhưng một ít oxygen hoà tan cũng đủ cho cá thở.', en: 'Oxygen dissolves only a little in water, but that little is enough for fish to breathe.' } },
            { svg: picFire, alt: { vi: 'Ngọn nến cháy, oxygen từ hai bên đi vào ngọn lửa. Sáp nến là chất cháy.', en: 'A burning candle with oxygen coming into the flame from both sides. The wax is the fuel.' },
              text: { vi: 'Oxygen **duy trì sự cháy**: nến, gỗ, gas cháy nhờ oxygen. Không có oxygen thì không có sự cháy.', en: 'Oxygen **supports burning**: candles, wood and gas burn with its help. Without oxygen, nothing can burn.' } },
            { svg: picBreathe, alt: { vi: 'Một bạn nhỏ hít oxygen vào, cái cây cũng lấy oxygen để hô hấp.', en: 'A child breathes in oxygen, and a tree also takes in oxygen to respire.' },
              text: { vi: 'Người, động vật, thực vật đều cần oxygen để hô hấp. Ở đâu có oxygen, ở đó có sự sống.', en: 'People, animals and plants all need oxygen to respire. Where there is oxygen, there is life.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Oxygen tự cháy được."** Sai. Oxygen không tự cháy mà **duy trì sự cháy**, nên phải có chất cháy như sáp nến, gỗ hay gas. Bình oxygen ở bệnh viện vẫn phải để xa lửa, vì có oxygen thì lửa cháy rất mạnh.', en: '**"Oxygen burns by itself."** Wrong. Oxygen does not burn; it **supports burning**, so there must be a fuel such as wax, wood or gas. Hospital oxygen tanks are still kept away from flames, because with extra oxygen a fire burns very fiercely.' } },
          { type: 'chain', title: { vi: 'Không khí quanh Trái Đất và ô nhiễm', en: 'The air around the Earth, and pollution' }, items: [
            { svg: picRoles, alt: { vi: 'Cái cây lấy carbon dioxide từ không khí. Tia sét trong mưa dông biến một ít nitrogen thành chất bón xuống đất.', en: 'A tree takes carbon dioxide from the air. Lightning in a storm turns a little nitrogen into plant food in the soil.' },
              text: { vi: 'Cây xanh cần carbon dioxide để quang hợp. Khi có sấm sét, một ít nitrogen biến thành chất bón tự nhiên cho cây.', en: 'Green plants need carbon dioxide for photosynthesis. In thunderstorms, a little nitrogen is turned into natural plant food.' } },
            { svg: picShield, alt: { vi: 'Lớp không khí bao quanh Trái Đất. Một thiên thạch lao vào và bốc cháy trong lớp không khí.', en: 'A layer of air around the Earth. A meteor rushes in and burns up in the air.' },
              text: { vi: 'Không khí giúp Trái Đất không quá nóng, không quá lạnh. Thiên thạch cọ xát với không khí thì bốc cháy gần hết.', en: 'Air keeps the Earth from getting too hot or too cold. Meteors rubbing against the air burn up almost completely.' } },
            { svg: picSources, alt: { vi: 'Bốn nguồn gây ô nhiễm: xe cộ xả khí thải, nhà máy xả khói, đốt rác, núi lửa phun.', en: 'Four sources of pollution: vehicle fumes, factory smoke, burning waste and an erupting volcano.' },
              text: { vi: 'Khói, bụi, khí thải làm không khí ô nhiễm. Xe cộ, nhà máy, đốt rác do con người; núi lửa là do tự nhiên.', en: 'Smoke, dust and fumes pollute the air. Vehicles, factories and burning waste come from people; volcanoes are natural.' } },
            { svg: picHarm, alt: { vi: 'Một bạn ho vì khói bụi, mưa acid làm hỏng ngôi nhà, Trái Đất ấm lên.', en: 'A child coughing from smoke, acid rain damaging a house, and a warming Earth.' },
              text: { vi: 'Không khí ô nhiễm gây bệnh hô hấp, mưa acid, và làm Trái Đất ấm lên khi carbon dioxide tăng.', en: 'Polluted air causes breathing illnesses and acid rain, and more carbon dioxide warms the Earth.' } },
            { svg: picProtect, alt: { vi: 'Trồng cây, đi xe buýt hay xe đạp, dùng điện gió và điện Mặt Trời.', en: 'Planting trees, taking the bus or a bike, and using wind and solar power.' },
              text: { vi: 'Trồng cây, đi xe buýt, xe đạp, dùng năng lượng sạch, không xả rác bừa bãi giúp giữ không khí trong lành.', en: 'Planting trees, taking the bus or a bike, using clean energy and not dropping litter keep the air clean.' } }
          ] },
          { type: 'check', question: { id: 'c-natural', type: 'mcq',
            prompt: { vi: 'Nguyên nhân nào sau đây gây ô nhiễm không khí do tự nhiên?', en: 'Which of these causes air pollution naturally?' },
            options: [
              { text: { vi: 'Núi lửa phun', en: 'A volcano erupting' }, correct: true, feedback: { vi: 'Phải, núi lửa phun ra tro, bụi và khí độc mà không do con người gây ra.', en: 'Yes: a volcano throws out ash, dust and harmful gases without any help from people.' } },
              { text: { vi: 'Khí thải ô tô', en: 'Car exhaust' }, feedback: { vi: 'Ô tô do con người chế tạo và lái, nên khí thải ô tô là nguyên nhân từ con người.', en: 'Cars are made and driven by people, so car exhaust is a human cause.' } },
              { text: { vi: 'Đốt rác thải', en: 'Burning waste' }, feedback: { vi: 'Rác do con người thải ra và đốt đi, nên đây là nguyên nhân từ con người.', en: 'People make the waste and burn it, so this is a human cause.' } },
              { text: { vi: 'Khói nhà máy', en: 'Factory smoke' }, feedback: { vi: 'Nhà máy do con người xây và vận hành, nên khói nhà máy là nguyên nhân từ con người.', en: 'People build and run factories, so factory smoke is a human cause.' } }
            ],
            explain: { vi: 'Núi lửa phun là nguyên nhân tự nhiên; xe cộ, nhà máy, đốt rác là do con người.', en: 'A volcano is a natural cause; vehicles, factories and burning waste come from people.' } } },
          { type: 'callout', kind: 'real', text: { vi: 'Ở bệnh viện, người bệnh khó thở được thở thêm oxygen từ bình. Thợ lặn, người leo núi rất cao và nhà du hành mang bình dưỡng khí, vì nơi đó không có hoặc có ít oxygen.', en: 'In hospitals, patients who struggle to breathe get extra oxygen from a tank. Divers, high mountain climbers and astronauts carry breathing tanks, because there is little or no oxygen where they go.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: không khí ở trên cùng. Hình tròn: 78% nitrogen, 21% oxygen, 1% khí khác. Oxygen duy trì sự cháy và cần cho hô hấp. Khói, bụi, khí thải gây ô nhiễm; trồng cây, giảm khí thải để bảo vệ.', en: 'Map: air at the top. Pie: 78% nitrogen, 21% oxygen, 1% other gases. Oxygen supports burning and is needed to breathe. Smoke, dust and fumes pollute; plant trees and cut fumes to protect the air.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picGrid, alt: { vi: 'Lưới 100 ô: 78 nitrogen, 21 oxygen, 1 khí khác.', en: 'A 100-square grid: 78 nitrogen, 21 oxygen, 1 other.' },
            text: { vi: 'Không khí: khoảng 78% nitrogen, 21% oxygen, 1% khí khác theo thể tích.', en: 'Air by volume: about 78% nitrogen, 21% oxygen, 1% other gases.' } },
          { svg: picA3, alt: { vi: 'Cốc úp nến: nến tắt, nước dâng khoảng 1/5 cốc.', en: 'Candle under a glass: the candle is out and the water has risen about 1/5.' },
            text: { vi: 'Cốc úp nến: nước dâng khoảng 1/5, vì oxygen chiếm khoảng 1/5.', en: 'Candle under a glass: water rises about 1/5, as oxygen is about 1/5.' } },
          { svg: picColorless, alt: { vi: 'Bình oxygen trông như rỗng.', en: 'A jar of oxygen looks empty.' },
            text: { vi: 'Oxygen là khí không màu, không mùi, không vị, ít tan trong nước.', en: 'Oxygen is a colourless, odourless, tasteless gas, slightly soluble in water.' } },
          { svg: picFire, alt: { vi: 'Oxygen đi vào ngọn lửa nến.', en: 'Oxygen going into a candle flame.' },
            text: { vi: 'Oxygen duy trì sự cháy nhưng tự nó không cháy.', en: 'Oxygen supports burning but does not burn itself.' } },
          { svg: picBreathe, alt: { vi: 'Người và cây đều lấy oxygen để hô hấp.', en: 'People and plants both take in oxygen to respire.' },
            text: { vi: 'Người, động vật, thực vật đều cần oxygen để hô hấp.', en: 'People, animals and plants all need oxygen to respire.' } },
          { svg: picProtect, alt: { vi: 'Trồng cây, đi xe buýt, xe đạp, dùng điện sạch.', en: 'Plant trees, take the bus or bike, use clean power.' },
            text: { vi: 'Khói, bụi, khí thải gây ô nhiễm; trồng cây để bảo vệ không khí.', en: 'Smoke, dust and fumes pollute; plant trees to protect the air.' } }
        ],
        links: [
          { lesson: 's4-air', note: { vi: 'Ở lớp 4 con đã biết không khí có nitrogen nhiều nhất, rồi đến oxygen (khoảng 4/5 và 1/5). Lớp 6 đo rõ hơn: 78% và 21%.', en: 'In grade 4 you learned that air is mostly nitrogen, then oxygen (about 4/5 and 1/5). Grade 6 measures it more precisely: 78% and 21%.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-most', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Khí nào chiếm phần trăm thể tích lớn nhất trong không khí?', en: 'Which gas has the biggest share of the air by volume?' },
            options: [
              { text: { vi: 'Nitrogen', en: 'Nitrogen' }, correct: true, feedback: { vi: 'Đúng vậy, nitrogen chiếm khoảng 78%, tức 78 trong 100 ô của lưới.', en: 'That is right: nitrogen is about 78%, 78 of the 100 squares in the grid.' } },
              { text: { vi: 'Oxygen', en: 'Oxygen' }, feedback: { vi: 'Oxygen quan trọng nhất cho sự sống nhưng chỉ chiếm khoảng 21%. Quan trọng không có nghĩa là nhiều nhất.', en: 'Oxygen matters most for life, but it is only about 21%. Most important does not mean most plentiful.' } },
              { text: { vi: 'Carbon dioxide', en: 'Carbon dioxide' }, feedback: { vi: 'Carbon dioxide nằm trong phần 1% cùng hơi nước và khí khác, rất ít.', en: 'Carbon dioxide is inside the 1% along with water vapour and other gases: very little.' } },
              { text: { vi: 'Hơi nước', en: 'Water vapour' }, feedback: { vi: 'Hơi nước có thật trong không khí (cốc nước đá đọng nước), nhưng chỉ thuộc phần 1% nhỏ bé.', en: 'Water vapour is really there (an ice-cold glass gets wet), but it is only part of the small 1%.' } }
            ],
            explain: { vi: 'Theo thể tích: nitrogen khoảng 78%, oxygen khoảng 21%, còn lại khoảng 1%.', en: 'By volume: nitrogen about 78%, oxygen about 21%, the rest about 1%.' } },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Minh nói: "Nến trong cốc úp tắt vì nó đã đốt hết sạch không khí trong cốc." Minh sai ở đâu?', en: 'Minh says: "The candle under the glass goes out because it has burned up all the air in the glass." Where is Minh wrong?' },
            options: [
              { text: { vi: 'Nến chỉ dùng oxygen; nitrogen vẫn còn, nên cốc vẫn đầy khí', en: 'The candle only uses oxygen; the nitrogen stays, so the glass is still full of gas' }, correct: true, feedback: { vi: 'Nước chỉ dâng khoảng 1/5 cốc, nên 4/5 cốc vẫn là khí, chủ yếu là nitrogen. Nến tắt vì thiếu oxygen.', en: 'The water rose only about 1/5, so 4/5 of the glass is still gas, mostly nitrogen. The candle goes out for lack of oxygen.' } },
              { text: { vi: 'Nến tắt vì nước dâng lên chạm vào bấc nến làm ướt nó', en: 'The candle goes out because the rising water reaches the wick and wets it' }, feedback: { vi: 'Nến đứng trên giá đỡ cao, nước chỉ dâng khoảng 1/5 cốc nên không chạm tới bấc. Nến tắt vì thiếu oxygen.', en: 'The candle stands on a tall stand and the water rises only about 1/5, so it never reaches the wick. The candle goes out for lack of oxygen.' } },
              { text: { vi: 'Minh đúng, vì nếu còn khí thì nến đã cháy tiếp chứ không tắt', en: 'Minh is right: if any gas were left, the candle would keep burning' }, feedback: { vi: 'Không phải khí nào cũng giúp nến cháy. Nitrogen chiếm phần lớn cốc nhưng không duy trì sự cháy.', en: 'Not every gas helps a candle burn. Nitrogen fills most of the glass but does not support burning.' } }
            ],
            explain: { vi: 'Chỉ oxygen duy trì sự cháy. Hết oxygen thì nến tắt, dù cốc vẫn còn nhiều nitrogen.', en: 'Only oxygen supports burning. When the oxygen runs out the candle goes out, even with plenty of nitrogen left.' } },

          { id: 'p-bigcup', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu úp một cốc to gấp đôi lên cây nến giống hệt, điều gì xảy ra?', en: 'If you put a glass twice as big over an identical candle, what happens?' },
            options: [
              { text: { vi: 'Nến cháy lâu hơn, vì cốc to chứa nhiều oxygen hơn', en: 'It burns longer, because a bigger glass holds more oxygen' }, correct: true, feedback: { vi: 'Cốc to gấp đôi thì có lượng oxygen gấp đôi, nên nến cháy được lâu hơn, khoảng gấp đôi trong mô hình ở bước 2.', en: 'Twice the glass holds twice the oxygen, so the candle burns longer, about twice as long in the step 2 model.' } },
              { text: { vi: 'Nến cháy lâu như cũ, vì nến vẫn là cây nến cũ', en: 'It burns just as long, because it is the same candle' }, feedback: { vi: 'Nến chỉ cháy khi còn oxygen. Cốc to có nhiều oxygen hơn nên nến cháy được lâu hơn. Ở bước 2, cốc 1000 ml cho nến cháy lâu hơn cốc 500 ml.', en: 'A candle only burns while there is oxygen. A bigger glass has more oxygen, so it lasts longer; in step 2 the 1000 ml glass beat the 500 ml one.' } },
              { text: { vi: 'Nước dâng lên tới nửa cốc, vì cốc có nhiều oxygen', en: 'The water rises to half the glass, because there is more oxygen' }, feedback: { vi: 'Cốc to có nhiều oxygen hơn, nhưng oxygen vẫn chỉ khoảng 1/5 không khí trong cốc. Nước vẫn dâng khoảng 1/5 cốc.', en: 'A bigger glass has more oxygen, but oxygen is still about 1/5 of the air in it. The water still rises about 1/5.' } }
            ],
            explain: { vi: 'Lượng oxygen tỉ lệ với thể tích cốc, nên cốc to thì nến cháy lâu hơn. Phần nước dâng thì luôn khoảng 1/5 cốc.', en: 'The oxygen grows with the size of the glass, so a bigger glass burns longer. The water always rises about 1/5 of the glass.' } },

          { id: 'p-litres', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một bình chứa 200 lít không khí. Trong bình có khoảng bao nhiêu lít oxygen?', en: 'A tank holds 200 litres of air. About how many litres of oxygen are in it?' },
            answer: 42, tolerance: 0, unit: { vi: 'lít', en: 'litres' },
            commonErrors: [
              { value: 156, feedback: { vi: '156 lít là phần nitrogen (78%). Oxygen chỉ khoảng 21%.', en: '156 litres is the nitrogen (78%). Oxygen is only about 21%.' } },
              { value: 21, feedback: { vi: '21 lít là oxygen trong 100 lít. Bình có 200 lít, gấp đôi 100 lít.', en: '21 litres is the oxygen in 100 litres. The tank holds 200 litres, twice as much.' } },
              { value: 40, feedback: { vi: 'Con lấy 1/5 nên ra gần đúng. Tính theo 21% thì được 42 lít.', en: 'You used 1/5, which is close. Using 21% gives 42 litres.' } }
            ],
            wrongFeedback: { vi: 'Cứ 100 lít không khí có khoảng 21 lít oxygen. Vậy 200 lít có bao nhiêu?', en: 'Every 100 litres of air hold about 21 litres of oxygen. So how much in 200 litres?' },
            explain: { vi: '21% của 200 lít: 200 × 21 : 100 = 42 lít oxygen.', en: '21% of 200 litres: 200 × 21 ÷ 100 = 42 litres of oxygen.' } },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: { vi: 'Mỗi nguồn gây ô nhiễm không khí sau đây là do tự nhiên hay do con người?', en: 'Is each source of air pollution natural or caused by people?' },
            buckets: [ { id: 'nature', label: { vi: 'Tự nhiên', en: 'Natural' } }, { id: 'people', label: { vi: 'Con người', en: 'People' } }, { id: 'both', label: { vi: 'Có thể cả hai', en: 'Could be either' } } ],
            items: [
              { text: { vi: 'Núi lửa phun', en: 'A volcano erupting' }, bucket: 'nature', feedback: { vi: 'Núi lửa phun là nguyên nhân tự nhiên.', en: 'A volcano erupting is a natural cause.' } },
              { text: { vi: 'Khí thải ô tô, xe máy', en: 'Car and motorbike exhaust' }, bucket: 'people', feedback: { vi: 'Xe cộ do con người dùng, khí thải là nguyên nhân từ con người.', en: 'People use vehicles, so the exhaust is a human cause.' } },
              { text: { vi: 'Khói nhà máy', en: 'Factory smoke' }, bucket: 'people', feedback: { vi: 'Nhà máy do con người xây và vận hành.', en: 'People build and run factories.' } },
              { text: { vi: 'Đốt rác thải', en: 'Burning waste' }, bucket: 'people', feedback: { vi: 'Rác do con người thải ra và đốt.', en: 'People make the waste and burn it.' } },
              { text: { vi: 'Cháy rừng', en: 'Forest fires' }, bucket: 'both', feedback: { vi: 'Cháy rừng có thể do sét, nắng nóng (tự nhiên) hoặc do con người đốt, bất cẩn với lửa.', en: 'Forest fires can start from lightning or heat (natural) or from people burning or being careless with fire.' } }
            ],
            explain: { vi: 'Núi lửa là nguyên nhân tự nhiên; xe cộ, nhà máy, đốt rác do con người; cháy rừng có thể do cả hai.', en: 'Volcanoes are natural; vehicles, factories and burning waste come from people; forest fires can be either.' } },

          { id: 'p-fish', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Vì sao cá sống được trong nước?', en: 'Why can fish live in water?' },
            options: [
              { text: { vi: 'Vì trong nước có một ít oxygen hoà tan để cá thở', en: 'Because water holds a little dissolved oxygen for them to breathe' }, correct: true, feedback: { vi: 'Oxygen ít tan trong nước, nhưng lượng nhỏ hoà tan đó đủ cho cá hô hấp.', en: 'Oxygen dissolves only a little in water, but that small amount is enough for fish to respire.' } },
              { text: { vi: 'Vì cá là loài duy nhất không cần oxygen để sống', en: 'Because fish are the only animals that need no oxygen' }, feedback: { vi: 'Cá cũng cần oxygen. Đó là lí do bể cá thường có máy sục khí để thêm oxygen vào nước.', en: 'Fish need oxygen too. That is why fish tanks often have an air pump to add oxygen to the water.' } },
              { text: { vi: 'Vì cá tách nước ra để lấy oxygen có trong nước', en: 'Because fish split water apart to get its oxygen' }, feedback: { vi: 'Cá không tách được nước. Mang cá lấy oxygen hoà tan sẵn trong nước, giống như ta hít oxygen trong không khí.', en: 'Fish cannot split water. Their gills take the oxygen already dissolved in it, just as we breathe oxygen from the air.' } }
            ],
            explain: { vi: 'Oxygen có ở khắp nơi: trong không khí, trong nước, trong đất xốp. Ở đâu có oxygen, ở đó có sự sống.', en: 'Oxygen is everywhere: in air, in water, in loose soil. Where there is oxygen, there is life.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Oxygen và không khí có mặt trong rất nhiều việc quanh con: nấu ăn, đi lại, thở. Hãy dùng điều vừa học để giải thích.', en: 'Oxygen and air are part of many everyday things: cooking, travelling, breathing. Use what you just learned to explain them.' },
        questions: [
          { id: 'a-diver', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 446\" role=\"img\" aria-label=\"Sơ đồ nối vai trò không khí lớp 4 với thành phần oxygen cần cho hô hấp lớp 6\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Lớp 4: Không khí quanh ta</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Gr 4: Air around us</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">~21% khí oxygen (O₂)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">~21% oxygen (O₂)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Duy trì hô hấp cho con người</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Supports human breathing</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Dưới nước / Núi cao</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Underwater / High peaks</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">Thiếu O₂ để hít thở</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"359\" font-size=\"19\">Not enough O₂ to breathe</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"391\" font-size=\"22\">Phải mang bình khí chứa O₂</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"414\" font-size=\"18\">Must carry oxygen tanks</text></g></svg>", alt: {"vi":"Con người cần khí oxygen trong không khí để hô hấp; dưới nước và trên núi cao thiếu oxygen nên phải mang bình khí.","en":"Humans need oxygen from air to breathe; underwater and on high peaks oxygen is scarce, so tanks are required."} },
            prompt: { vi: 'Vì sao thợ lặn dưới nước và người leo núi rất cao phải mang bình dưỡng khí?', en: 'Why do divers and climbers on very high mountains carry breathing tanks?' },
            options: [
              { text: { vi: 'Vì nơi đó không có hoặc có rất ít oxygen để thở', en: 'Because there is little or no oxygen to breathe there' }, correct: true, feedback: { vi: 'Dưới nước không có không khí để hít, còn trên núi rất cao không khí loãng nên ít oxygen. Bình dưỡng khí bù phần oxygen thiếu.', en: 'Under water there is no air to breathe in, and high up the air is thin with less oxygen. The tank makes up for it.' } },
              { text: { vi: 'Vì bình chứa nitrogen, khí cần nhất cho cơ thể người', en: 'Because the tank holds nitrogen, the gas the body needs most' }, feedback: { vi: 'Nitrogen nhiều nhất trong không khí nhưng cơ thể cần oxygen để hô hấp. Bình phải có oxygen.', en: 'Nitrogen is the biggest part of air, but the body needs oxygen to respire. The tank must hold oxygen.' } },
              { text: { vi: 'Vì bình nặng giúp họ đứng vững, không bị trôi đi', en: 'Because the heavy tank keeps them steady so they do not drift' }, feedback: { vi: 'Bình dưỡng khí để thở chứ không để làm nặng người. Không có oxygen thì người không sống được.', en: 'The tank is for breathing, not for weight. Without oxygen a person cannot live.' } }
            ],
            explain: { vi: 'Không khí quanh ta có khoảng 21% oxygen. Nơi thiếu oxygen thì phải mang theo nguồn oxygen.', en: 'The air around us is about 21% oxygen. Where oxygen is missing, people must bring their own.' } },

          { id: 'a-fan', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Khi nhóm bếp than, người lớn quạt vào bếp thì than cháy mạnh hơn. Vì sao?', en: 'When lighting a charcoal stove, adults fan it and the coals burn more strongly. Why?' },
            options: [
              { text: { vi: 'Quạt đưa thêm không khí, tức thêm oxygen vào bếp', en: 'Fanning brings more air, and so more oxygen, to the fire' }, correct: true, feedback: { vi: 'Không khí mới mang theo oxygen. Có thêm oxygen thì than cháy mạnh hơn, vì oxygen duy trì sự cháy.', en: 'Fresh air carries oxygen. With more oxygen the coals burn harder, because oxygen supports burning.' } },
              { text: { vi: 'Quạt đưa thêm nitrogen, khí giúp than cháy tốt nhất', en: 'Fanning brings more nitrogen, the gas that helps coal burn best' }, feedback: { vi: 'Nitrogen không duy trì sự cháy; trong cốc úp, nến tắt dù còn rất nhiều nitrogen. Khí giúp cháy là oxygen.', en: 'Nitrogen does not support burning: under the glass the candle went out with lots of nitrogen left. The gas that helps is oxygen.' } },
              { text: { vi: 'Gió từ quạt tự bốc cháy nên làm lửa to hơn', en: 'The moving air itself catches fire and makes the flame bigger' }, feedback: { vi: 'Không khí không tự cháy, oxygen cũng không tự cháy. Chất cháy là than; oxygen chỉ giúp than cháy.', en: 'Air does not burn, and neither does oxygen. The fuel is the charcoal; oxygen only helps it burn.' } }
            ],
            explain: { vi: 'Lửa cần chất cháy và oxygen. Thêm oxygen thì lửa mạnh hơn, hết oxygen thì lửa tắt.', en: 'Fire needs a fuel and oxygen. More oxygen makes it stronger; no oxygen puts it out.' } },

          { id: 'a-co2', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Một bạn nói: "Carbon dioxide không phải khí độc, nhưng nếu có quá nhiều trong không khí thì không khí cũng bị ô nhiễm." Bạn ấy đúng không?', en: 'A classmate says: "Carbon dioxide is not a poison, but if there is too much of it in the air, the air is still polluted." Are they right?' },
            options: [
              { text: { vi: 'Đúng, vì thành phần không khí bị thay đổi, Trái Đất ấm lên', en: 'Yes: the make-up of the air changes and the Earth warms up' }, correct: true, feedback: { vi: 'Không khí bị coi là ô nhiễm khi thành phần thay đổi, như carbon dioxide tăng. Carbon dioxide tăng làm Trái Đất ấm lên, băng tan, nước biển dâng.', en: 'Air counts as polluted when its make-up changes, such as more carbon dioxide. More carbon dioxide warms the Earth, melts ice and raises the sea.' } },
              { text: { vi: 'Sai, vì chỉ khí độc mới làm không khí bị ô nhiễm', en: 'No: only poisonous gases can pollute the air' }, feedback: { vi: 'Ô nhiễm không chỉ do khí độc. Khi oxygen giảm hay carbon dioxide tăng quá mức, không khí cũng bị ô nhiễm.', en: 'Pollution is not only about poisons. When oxygen falls or carbon dioxide rises too much, the air is polluted too.' } },
              { text: { vi: 'Sai, vì cây cần carbon dioxide nên càng nhiều càng tốt', en: 'No: plants need carbon dioxide, so the more the better' }, feedback: { vi: 'Cây cần carbon dioxide để quang hợp, nhưng quá nhiều thì làm Trái Đất ấm lên. Cần vừa đủ chứ không phải càng nhiều càng tốt.', en: 'Plants need carbon dioxide, but too much warms the Earth. The right amount matters, not "the more the better".' } }
            ],
            explain: { vi: 'Không khí ô nhiễm khi thành phần của nó thay đổi: oxygen giảm, carbon dioxide tăng, có thêm khí độc, khói, bụi.', en: 'Air is polluted when its make-up changes: less oxygen, more carbon dioxide, or added harmful gases, smoke and dust.' } },

          { id: 'a-clean', type: 'multi', kind: 'real-world',
            prompt: { vi: 'Những việc nào giúp giảm ô nhiễm không khí? Chọn tất cả việc đúng.', en: 'Which actions help reduce air pollution? Choose all that apply.' },
            options: [
              { text: { vi: 'Đi xe đạp hoặc xe buýt đến trường', en: 'Cycling or taking the bus to school' }, correct: true, feedback: { vi: 'Ít xe máy, ô tô riêng thì ít khí thải hơn.', en: 'Fewer private motorbikes and cars means fewer fumes.' } },
              { text: { vi: 'Trồng và chăm sóc cây xanh', en: 'Planting and caring for trees' }, correct: true, feedback: { vi: 'Cây xanh lấy carbon dioxide, nhả oxygen và giữ bụi, giúp không khí trong lành.', en: 'Trees take in carbon dioxide, give out oxygen and trap dust, keeping the air clean.' } },
              { text: { vi: 'Tắt đèn, quạt khi ra khỏi phòng', en: 'Switching off lights and fans when leaving a room' }, correct: true, feedback: { vi: 'Tiết kiệm điện thì nhà máy điện đốt ít nhiên liệu hơn, xả ít khí thải hơn.', en: 'Saving electricity means power stations burn less fuel and give out fewer fumes.' } },
              { text: { vi: 'Gom lá khô và rác ra sân đốt cho gọn', en: 'Gathering dry leaves and rubbish to burn in the yard' }, feedback: { vi: 'Đốt rác, đốt lá tạo khói, bụi và khí độc, làm không khí ô nhiễm thêm.', en: 'Burning rubbish and leaves makes smoke, dust and harmful gases: more pollution.' } }
            ],
            explain: { vi: 'Giảm đốt nhiên liệu, không đốt rác, trồng cây: mỗi việc nhỏ đều giúp không khí sạch hơn.', en: 'Burn less fuel, never burn rubbish, plant trees: every small action helps keep the air clean.' } }
        ],
        mission: { vi: 'Con lấy một cốc nước đá để trên bàn khoảng 10 phút rồi sờ thành ngoài cốc: giọt nước từ đâu ra? Sau đó, cùng bố mẹ lập kế hoạch 3 việc nhỏ cả nhà làm được trong tuần này để giữ không khí trong lành (ví dụ đi bộ, tắt điện, không đốt rác).', en: 'Leave a glass of ice water on the table for about 10 minutes, then touch the outside: where did the drops come from? Then, with your parents, plan 3 small things the family can do this week to keep the air clean (for example walking, switching off lights, never burning rubbish).' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'composition', front: { vi: 'Không khí gồm những khí nào, mỗi khí khoảng bao nhiêu phần trăm thể tích?', en: 'Which gases make up air, and about what percentage of the volume is each?' },
            back: { vi: 'Khoảng 78% nitrogen, 21% oxygen, còn khoảng 1% là carbon dioxide, hơi nước và các khí khác.', en: 'About 78% nitrogen, 21% oxygen, and about 1% carbon dioxide, water vapour and other gases.' },
            figure: { svg: picPie, alt: { vi: 'Hình tròn 78% nitrogen, 21% oxygen, 1% khí khác.', en: 'Pie: 78% nitrogen, 21% oxygen, 1% other gases.' } } },
          { id: 'candle', front: { vi: 'Vì sao nến úp trong cốc tắt mà nước chỉ dâng khoảng 1/5 cốc?', en: 'Why does a covered candle go out while the water rises only about 1/5 of the glass?' },
            back: { vi: 'Nến dùng hết dần oxygen, mà oxygen chỉ khoảng 1/5 không khí. Phần còn lại chủ yếu là nitrogen, không duy trì sự cháy.', en: 'The candle uses up the oxygen, which is only about 1/5 of the air. The rest is mostly nitrogen, which does not support burning.' } },
          { id: 'properties', front: { vi: 'Nêu các tính chất vật lí của oxygen ở điều kiện thường.', en: 'Give the physical properties of oxygen under normal conditions.' },
            back: { vi: 'Chất khí không màu, không mùi, không vị, ít tan trong nước, nặng hơn không khí.', en: 'A colourless, odourless, tasteless gas, slightly soluble in water, heavier than air.' } },
          { id: 'liquid', front: { vi: 'Oxygen có thể ở thể lỏng không? Khi đó nó trông thế nào?', en: 'Can oxygen be a liquid? What does it look like then?' },
            back: { vi: 'Có. Làm lạnh tới −183 °C thì oxygen hoá lỏng, có màu xanh nhạt. Ở −218 °C nó hoá rắn.', en: 'Yes. Cooled to −183 °C, oxygen becomes a pale blue liquid. At −218 °C it turns solid.' } },
          { id: 'myth-burns', front: { vi: 'Câu sau đúng hay sai: "Oxygen là chất cháy." Vì sao?', en: 'True or false: "Oxygen is a fuel." Why?' },
            back: { vi: 'Sai. Oxygen không tự cháy mà duy trì sự cháy: giúp sáp nến, gỗ, gas cháy.', en: 'False. Oxygen does not burn; it supports burning, helping wax, wood and gas burn.' } },
          { id: 'life', front: { vi: 'Cho ví dụ cho thấy oxygen cần cho sự sống.', en: 'Give an example showing that oxygen is needed for life.' },
            back: { vi: 'Người, động vật, cây đều hô hấp bằng oxygen; cá thở oxygen hoà tan trong nước; người bệnh khó thở được thở thêm oxygen.', en: 'People, animals and plants respire using oxygen; fish breathe oxygen dissolved in water; patients who struggle to breathe get extra oxygen.' } },
          { id: 'roles', front: { vi: 'Ngoài oxygen, carbon dioxide và nitrogen trong không khí có vai trò gì?', en: 'Besides oxygen, what do the carbon dioxide and nitrogen in air do?' },
            back: { vi: 'Carbon dioxide cần cho cây quang hợp. Khi có sấm sét, một ít nitrogen biến thành chất bón tự nhiên cho cây.', en: 'Carbon dioxide is needed for photosynthesis. In thunderstorms a little nitrogen becomes natural plant food.' } },
          { id: 'pollution', front: { vi: 'Ô nhiễm không khí do đâu và gây hại gì?', en: 'What causes air pollution, and what harm does it do?' },
            back: { vi: 'Do khí thải xe, khói nhà máy, đốt rác, cháy rừng, núi lửa. Gây bệnh hô hấp, mưa acid, Trái Đất ấm lên.', en: 'Vehicle fumes, factory smoke, burning waste, forest fires and volcanoes. It causes breathing illnesses, acid rain and global warming.' } },
          { id: 'grade4', front: { vi: 'Ở lớp 4 con học không khí có khoảng 4/5 nitrogen, 1/5 oxygen. Con số đó khớp với 78% và 21% không?', en: 'In grade 4 you learned air is about 4/5 nitrogen and 1/5 oxygen. Does that match 78% and 21%?' },
            back: { vi: 'Khớp. 4/5 = 80%, gần 78%; 1/5 = 20%, gần 21%. Lớp 6 chỉ đo chính xác hơn.', en: 'Yes. 4/5 = 80%, close to 78%; 1/5 = 20%, close to 21%. Grade 6 just measures more precisely.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("c6-oxygen-air", [
 {
  "q": "p-error",
  "img": "extinguished-candle-jar",
  "h": 225,
  "alt": {
   "vi": "Một cây nến trắng ngắn đã tắt đặt thẳng đứng bên trong chiếc cốc thuỷ tinh úp ngược trên đĩa nước nông đặt trên bàn thí nghiệm.",
   "en": "A short white candle with an extinguished wick standing inside an inverted clear glass jar in a shallow dish of water on a lab table."
  }
 },
 {
  "q": "p-bigcup",
  "img": "two-jars-and-candles",
  "h": 225,
  "alt": {
   "vi": "Hai chiếc cốc thuỷ tinh trong suốt kích thước khác nhau, một cốc nhỏ và một cốc to gấp đôi, đặt cạnh hai cây nến trắng giống hệt nhau trên bàn thí nghiệm.",
   "en": "Two clear glass jars, one small and one twice as large, standing beside two identical short unlit white candles on a lab desk."
  }
 },
 {
  "q": "p-fish",
  "img": "goldfish-in-aquarium",
  "h": 225,
  "alt": {
   "vi": "Hai con cá vàng bơi thong thả trong bể kính trong suốt chứa nước sạch và các bụi cây thuỷ sinh màu xanh.",
   "en": "Two bright orange goldfish swimming peacefully in a clear glass aquarium with clean water and green aquatic plants."
  }
 },
 {
  "q": "a-fan",
  "img": "charcoal-stove-fan",
  "h": 225,
  "alt": {
   "vi": "Một chiếc bếp than đất nhỏ màu xám có vài cục than hồng đặt trên sân gạch, bên cạnh có một chiếc quạt nan đan bằng tre.",
   "en": "A small round gray clay charcoal stove with gently glowing charcoal pieces and a woven bamboo hand fan beside it on a tiled courtyard."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
