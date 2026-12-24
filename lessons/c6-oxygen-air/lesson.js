/* [Opus] c6-oxygen-air - Oxygen. Không khí (KHTN 6, Bài 11, Chương II Chất quanh ta). Original text and figures.
 * Facts from the SGK (Kết nối tri thức): air by volume about 78% nitrogen, 21% oxygen, 1% carbon dioxide, water vapour and
 * other gases; oxygen is a colourless, odourless, tasteless gas, slightly soluble in water, liquefies at −183 °C;
 * oxygen supports burning and life; causes, harms and protection of air pollution.
 * Checked 24/12/2026: oxygen under a covered candle falls from about 21% to 14-16% when the flame dies, so most of it is left
 * (https://edu.rsc.org/in-search-of-more-solutions/the-candle-in-the-bell-jar/605.article, https://doi.org/10.1021/ed080p302);
 * rotten-egg gas rises from hot springs (https://www.usgs.gov/observatories/yvo/news/are-yellowstones-gases-dangerous);
 * fish gulp at the surface when dissolved oxygen is low (https://pubs.nmsu.edu/_w/W105/index.html).
 * The jar, the 100-square grid and the pie are drawn by the lab's own model (lessons/c6-oxygen-air/widgets.js), so pictures
 * and lab match. Counting classes: <rect class="cell nitrogen|oxygen|other">, <path class="slice ..." data-percent>,
 * <rect class="jar-water" data-rise>, <path class="mark">, <path class="flame">, <path class="smoke">.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow, onCircle = KL.svg.onCircle;
  function T(x, y, vi, en, o) {
    o = o || {};
    var sz = Math.max(23, o.size || 23), enSz = Math.max(18, Math.round(sz * 0.8));
    var fill = o.fill || INK, anc = o.anchor || 'middle', w = o.weight || 800;
    if (vi === en) {
      return '<text x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + vi + '</text>';
    }
    var gap = Math.ceil(sz * 1.15);
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + en + '</text></g>';
  }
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
    T(102, 194, 'lúc đầu', 'at first') + T(298, 194, 'nến tắt', 'candle out', L(23, RED)), 234);

  /* the jar at 0.9: glass walls x = 73 and 145, basin 10..208, basin water y = 146.6, glass top y = 11.6 */
  function jarA(opts) { return at(10, 8, 0.9, jar(opts)); }
  var picA1 = card(jarA({ covered: true, lit: true }) +
    T(306, 58, 'cốc úp', 'upturned glass') + arrow(250, 50, 154, 54, MUTED, 4) +
    T(110, 216, 'nước vôi trong', 'limewater', L(23, BLUE)), 256);
  var picA2 = card(jarA({ covered: true, lit: true, rise: 0.1 }) +
    T(308, 52, 'bớt oxygen', 'less oxygen', L(23, ORANGE)) + arrow(226, 46, 130, 64, MUTED, 4) +
    T(308, 122, 'nước dâng', 'water rises', L(23, BLUE)) + arrow(232, 118, 140, 138, MUTED, 4), 206);
  /* the glass is 150 high inside, so 1/5 of it is 30: the water line sits on the first of the 4 marks */
  var picA3 = card(jarA({ covered: true, lit: false, rise: 0.2, marks: true }) +
    '<path d="M151,119.6 L160,119.6 L160,146.6 L151,146.6 M160,133 L216,133" fill="none" stroke="' + BLUE + '" stroke-width="3"/>' + T(224, 141, '1/5', '1/5', { size: 24, fill: BLUE, anchor: 'start' }) +
    T(306, 52, 'nến tắt', 'candle out', L(23, RED)) + arrow(244, 44, 130, 58, MUTED, 4) +
    T(160, 216, 'nước dâng khoảng 1/5', 'water up about 1/5', L(23, BLUE)), 256);
  var picA4 = card(jarA({ covered: true, lit: false, rise: 0.2, marks: true }) +
    '<path d="M151,13 L160,13 L160,118 L151,118" fill="none" stroke="' + INK + '" stroke-width="3"/>' + T(168, 74, '4/5', '4/5', { size: 24, fill: INK, anchor: 'start' }) +
    T(306, 42, 'vẫn còn khí', 'still gas') + T(306, 110, 'nitrogen', 'nitrogen', L(27, BLUE)) + T(306, 152, 'và oxygen', 'and oxygen', L(23, ORANGE)), 206);

  /* question p-error: a sensor inside the covered glass; the display shows only the two numbers given in the question */
  var picSensor = (function () {
    function panel(x, reading, opts) {
      var s = at(x, 48, 0.8, jar(opts) +
        '<path d="M168,-4 L168,187 L136,187 L136,82" fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>' +
        '<rect class="sensor" x="127" y="44" width="18" height="40" rx="6" fill="#a7f3d0" stroke="#065f46" stroke-width="3"/>');
      s += '<rect x="' + (x + 12) + '" y="8" width="162" height="38" rx="8" fill="#ecfdf5" stroke="#065f46" stroke-width="3"/>';
      return s + T(x + 93, 35, 'oxygen ' + reading, 'oxygen ' + reading, L(23, '#065f46'));
    }
    return card(panel(8, '21%', { covered: true, lit: true }) + panel(212, '16%', { covered: true, lit: false, rise: 0.2 }) +
      T(96, 232, 'lúc đầu', 'at first') + T(300, 232, 'nến vừa tắt', 'candle just out', L(23, RED)), 270);
  })();

  /* p-bigcup: both glasses are equally wide and the big one is twice as high, so it holds twice the volume; all candles are alike and lit */
  var picTwoGlasses = (function () {
    var WY = 212, HALF = 50, EDGE = '#475569';
    function set(cx, high, candles, name) {
      var stand = 18 * candles.length, y = WY - high;
      var s = '<rect x="' + (cx - 84) + '" y="' + WY + '" width="168" height="40" fill="#dbeafe"/>' +
        '<path d="M' + (cx - 84) + ',' + WY + ' H' + (cx + 84) + '" stroke="#3b82f6" stroke-width="3"/>' +
        '<rect x="' + (cx - HALF) + '" y="' + y + '" width="' + 2 * HALF + '" height="' + high + '" fill="#ffffff"/>' +
        '<rect x="' + (cx - stand) + '" y="' + (WY - 16) + '" width="' + 2 * stand + '" height="56" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>';
      candles.forEach(function (dx) { s += M.candleSvg(cx + dx, WY - 16, true, 30); });
      return s + '<path class="glass" data-half="' + HALF + '" data-high="' + high + '" d="M' + (cx - HALF) + ',' + (WY + 24) + ' L' + (cx - HALF) + ',' + (y + 10) + ' Q' + (cx - HALF) + ',' + y + ' ' + (cx - HALF + 10) + ',' + y +
        ' L' + (cx + HALF - 10) + ',' + y + ' Q' + (cx + HALF) + ',' + y + ' ' + (cx + HALF) + ',' + (y + 10) + ' L' + (cx + HALF) + ',' + (WY + 24) + '" fill="none" stroke="' + EDGE + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>' +
        '<path d="M' + (cx - 84) + ',' + (WY - 18) + ' V' + (WY + 40) + ' H' + (cx + 84) + ' V' + (WY - 18) + '" fill="none" stroke="' + EDGE + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>' + T(cx, WY + 72, name[0], name[1]);
    }
    return card(set(98, 96, [0], ['cốc nhỏ', 'small glass']) + set(292, 192, [-20, 20], ['cốc to gấp đôi', 'twice the volume']), 322);
  })();

  /* ---------- what air is made of: 78 / 21 / 1 ---------- */
  var PIE_START = 120;   // turn the pie so the 1% sliver points at its label (it covers 116.4°–120°)
  var picPie = (function () {
    var tip = onCircle(94, 112, 82, 118);
    return card(M.pieSvg(94, 112, 80, null, PIE_START) +
      '<path d="M' + tip.x + ',' + tip.y + ' L184,166" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
      swatch(188, 42, 'nitrogen') + T(220, 62, '78% nitrogen', '78% nitrogen', { fill: BLUE, anchor: 'start' }) +
      swatch(188, 92, 'oxygen') + T(220, 112, '21% oxygen', '21% oxygen', { fill: ORANGE, anchor: 'start' }) +
      swatch(188, 154, 'other') + T(220, 174, '1% khí khác', '1% other gases', { fill: PURPLE, anchor: 'start' }), 220);
  })();
  var picGrid = card(M.gridSvg(12, 16, 18, M.gridCells()) +
    T(306, 34, '1 ô = 1%', '1 square = 1%', L(23, MUTED)) +
    swatch(226, 70, 'nitrogen') + T(260, 90, '78 ô', '78 squares', { fill: BLUE, anchor: 'start' }) +
    swatch(226, 124, 'oxygen') + T(260, 144, '21 ô', '21 squares', { fill: ORANGE, anchor: 'start' }) +
    swatch(226, 178, 'other') + T(260, 198, '1 ô', '1 square', { fill: PURPLE, anchor: 'start' }), 234);
  var picOther = (function () {
    // a glass of ice water with drops on the outside: water vapour from the air
    var s = glass(90, 166, 110, '#e0f2fe');
    s += '<rect x="72" y="80" width="20" height="20" rx="3" fill="#fff" stroke="#93c5fd" stroke-width="2"/><rect x="92" y="104" width="18" height="18" rx="3" fill="#fff" stroke="#93c5fd" stroke-width="2"/>';
    [[52, 76], [126, 70], [56, 112], [128, 106], [62, 142], [120, 140]].forEach(function (d) { s += '<path d="M' + d[0] + ',' + (d[1] - 7) + ' q5,8 0,12 q-5,-4 0,-12 Z" fill="#3b82f6"/>'; });
    s += table(30, 160, 168) + T(94, 196, 'hơi nước', 'water vapour', L(23, BLUE));
    // a tree taking in carbon dioxide
    s += tree(300, 166, 1) + table(240, 370, 168);
    s += arrow(212, 40, 262, 80, PURPLE, 4) + dot(206, 34, 'other', 7);
    s += T(292, 196, 'carbon dioxide', 'carbon dioxide', L(23, PURPLE));
    return card(s, 230);
  })();

  /* ---------- oxygen ---------- */
  var picColorless = (function () {
    var s = '<circle cx="48" cy="100" r="22" fill="#fff" stroke="#1e293b" stroke-width="3"/><circle cx="56" cy="100" r="10" fill="#1e293b"/>';
    s += '<path d="M76,100 L242,100" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="8 7"/>';
    // a closed glass jar full of oxygen: it looks empty
    s += '<rect x="100" y="36" width="120" height="150" rx="14" fill="#f0f9ff" stroke="#475569" stroke-width="4"/><rect x="128" y="22" width="64" height="18" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="3"/>';
    s += '<rect x="109" y="138" width="102" height="34" rx="6" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>' + T(160, 163, 'oxygen', 'oxygen', L(23, ORANGE));
    s += T(318, 50, 'không màu', 'colourless') + T(318, 112, 'không mùi', 'no smell') + T(318, 174, 'không vị', 'no taste');
    return card(s, 220);
  })();
  var picFish = (function () {
    var s = '<rect x="24" y="52" width="214" height="146" fill="#bfdbfe"/><path d="M24,52 L238,52" stroke="#3b82f6" stroke-width="3"/>';
    s += fish(126, 128, 1);
    [[62, 82], [196, 78], [80, 170], [212, 156], [170, 184], [48, 128]].forEach(function (p) { s += dot(p[0], p[1], 'oxygen', 5); });
    s += '<path d="M24,30 L24,198 L238,198 L238,30" fill="none" stroke="#475569" stroke-width="5" stroke-linejoin="round"/>';
    s += T(318, 66, 'ít oxygen', 'little oxygen', L(23, ORANGE)) + T(318, 150, 'hoà tan', 'dissolved', L(23, BLUE)) + arrow(272, 102, 222, 150, MUTED, 4);
    return card(s, 220);
  })();
  var picFire = card(table(150, 340, 198) + at(200, 198, 2.2, M.candleSvg(0, 0, true, 34)) +
    arrow(96, 64, 168, 82, ORANGE, 5) + arrow(304, 64, 232, 82, ORANGE, 5) + dot(86, 60, 'oxygen', 7) + dot(314, 60, 'oxygen', 7) +
    T(70, 36, 'oxygen', 'oxygen', L(23, ORANGE)) + T(330, 36, 'oxygen', 'oxygen', L(23, ORANGE)) +
    T(84, 112, 'sáp nến', 'candle wax') + T(84, 168, 'chất cháy', 'the fuel', L(23, RED)) + arrow(152, 124, 176, 138, MUTED, 4), 220);
  var picBreathe = (function () {
    var s = face(84, 70, 'smile') + '<path d="M52,104 Q84,138 116,104 L128,170 L40,170 Z" fill="#38bdf8" stroke="#1e293b" stroke-width="3"/>';
    s += arrow(176, 76, 126, 80, ORANGE, 4) + dot(190, 72, 'oxygen') + dot(206, 90, 'oxygen');
    s += tree(318, 170, 0.9) + arrow(234, 64, 278, 86, ORANGE, 4) + dot(226, 58, 'oxygen');
    s += T(84, 202, 'người', 'people') + T(318, 202, 'cây', 'plants');
    return card(s, 240);
  })();

  /* ---------- the air around the Earth ---------- */
  var picRoles = (function () {
    var s = tree(110, 196, 1) + table(40, 180, 198);
    s += dot(36, 44, 'other', 7) + arrow(46, 50, 88, 100, PURPLE, 4) + T(108, 28, 'carbon dioxide', 'carbon dioxide', L(23, PURPLE));
    s += cloud(268, 58) + bolt(262, 72) + '<path d="M220,198 L380,198" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>';
    s += '<path d="M240,198 Q300,178 360,198 Z" fill="#a16207"/>';
    [270, 300, 330].forEach(function (x) { s += '<path d="M' + x + ',190 L' + x + ',176 M' + x + ',182 q-9,-2 -10,-10 q8,0 10,8 M' + x + ',178 q8,-4 10,-12 q-9,2 -10,10" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>'; });
    s += T(335, 124, 'nitrogen', 'nitrogen', L(23, BLUE));
    return card(s, 220);
  })();
  var picShield = (function () {
    var s = '<path d="M-10,220 Q200,10 410,220 Z" fill="#bae6fd"/><path d="M10,220 Q200,90 390,220 Z" fill="#bbf7d0" stroke="#15803d" stroke-width="3"/>';
    s += '<path d="M-10,220 Q200,10 410,220" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="8 6"/>';
    // a meteor coming down from the top right, burning up inside the layer of air
    s += '<path d="M278,20 L214,130" stroke="#f97316" stroke-width="14" stroke-linecap="round" stroke-opacity="0.5"/><path d="M278,20 L218,124" stroke="#facc15" stroke-width="6" stroke-linecap="round"/>';
    s += '<circle cx="209" cy="138" r="10" fill="#78716c" stroke="#44403c" stroke-width="3"/>';
    s += T(94, 36, 'thiên thạch', 'meteor', L(23, ORANGE)) + T(94, 92, 'bốc cháy', 'burns up', L(23, RED)) + arrow(164, 92, 195, 126, MUTED, 4);
    s += T(200, 186, 'Trái Đất', 'Earth', L(23, '#052e16'));
    s += T(328, 80, 'không khí', 'air', L(23, '#0369a1')) + arrow(340, 114, 346, 176, MUTED, 4);
    return card(s, 220);
  })();
  /* four names do not fit in one row at 23, so the second and the fourth stand one row lower, on a thin line */
  var picSources = card(car(44, 160) + factory(140, 160) + rubbish(266, 160) + volcano(352, 160) + table(10, 390, 162) +
    '<path d="M172,172 L172,218 M350,172 L350,218" stroke="' + MUTED + '" stroke-width="2.5"/>' +
    T(84, 192, 'xe cộ', 'vehicles') + T(260, 192, 'đốt rác', 'waste fire') + T(172, 244, 'nhà máy', 'factories') + T(334, 244, 'núi lửa', 'volcanoes', L(23, '#713f12')), 280);
  var picHarm = (function () {
    var s = face(70, 98, 'cough', 30) + puff(112, 120, 6, '#cbd5e1') + puff(124, 112, 8, '#cbd5e1') + puff(118, 96, 5, '#cbd5e1');
    s += '<path d="M44,128 Q70,150 96,128 L104,162 L36,162 Z" fill="#38bdf8" stroke="#1e293b" stroke-width="3"/>';
    // acid rain on a building
    s += '<g transform="translate(26 0)">' + cloud(200, 50, '#94a3b8');
    [[176, 82], [198, 92], [220, 82], [186, 112], [210, 116]].forEach(function (d) { s += '<path d="M' + d[0] + ',' + d[1] + ' l-4,10" stroke="#65a30d" stroke-width="3.5" stroke-linecap="round"/>'; });
    s += '<rect x="168" y="124" width="64" height="40" fill="#e7e5e4" stroke="#57534e" stroke-width="3"/><path d="M160,124 L200,104 L240,124 Z" fill="#d6d3d1" stroke="#57534e" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M180,140 l6,8 l-4,8 M214,134 l-5,10" fill="none" stroke="#57534e" stroke-width="2"/></g>';
    // a warming Earth with a thermometer
    s += '<circle cx="318" cy="114" r="40" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3"/><path d="M292,96 q14,-10 24,0 q8,12 -4,22 q-12,6 -20,-6 Z M322,124 q12,-6 18,6 q-2,14 -14,10 Z" fill="#4ade80"/>';
    s += '<rect x="364" y="58" width="14" height="80" rx="7" fill="#fff" stroke="#475569" stroke-width="3"/><circle cx="371" cy="146" r="12" fill="' + RED + '" stroke="#475569" stroke-width="3"/><rect x="368" y="74" width="7" height="68" fill="' + RED + '"/>';
    s += T(86, 192, 'bệnh hô hấp', 'lung illness') + T(230, 192, 'mưa acid', 'acid rain', L(23, '#4d7c0f')) + T(340, 192, 'ấm lên', 'warming', L(23, RED));
    return card(s, 228);
  })();
  var picProtect = (function () {
    var s = tree(66, 160, 0.95) + '<path d="M30,162 L102,162" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>';
    s += bus(146, 160) + table(136, 266, 162);
    s += sun(300, 50, 15) + windmill(364, 160) + '<path d="M286,160 L298,118 L334,118 L322,160 Z" fill="#1e3a8a" stroke="#475569" stroke-width="3"/><path d="M292,139 L328,139 M310,118 L304,160" stroke="#93c5fd" stroke-width="2"/>';
    s += table(280, 390, 162);
    s += T(72, 194, 'trồng cây', 'plant trees', L(23, GREEN)) + T(202, 194, 'xe buýt', 'by bus') + T(328, 194, 'điện sạch', 'clean power', L(23, '#854d0e'));
    return card(s, 228);
  })();

  /* ---------- summary: the whole lesson in one picture ---------- */
  var figMap = (function () {
    var H = 552, s = '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" rx="16" fill="#f8fafc"/>';
    s += '<rect x="115" y="8" width="170" height="74" rx="20" fill="#e0f2fe" stroke="#0369a1" stroke-width="4"/>' + T(200, 38, 'Không khí', 'Air', { size: 26, fill: '#0369a1' });
    // row 1: what air is made of
    s += '<path d="M200,84 L200,94" stroke="#0369a1" stroke-width="4"/><rect x="10" y="96" width="380" height="146" rx="14" fill="#ffffff" stroke="#93c5fd" stroke-width="3"/>';
    s += M.pieSvg(92, 169, 60, null, PIE_START);
    s += swatch(178, 108, 'nitrogen') + T(210, 128, '78% nitrogen', '78% nitrogen', { fill: BLUE, anchor: 'start' });
    s += swatch(178, 150, 'oxygen') + T(210, 170, '21% oxygen', '21% oxygen', { fill: ORANGE, anchor: 'start' });
    s += swatch(178, 190, 'other') + T(210, 208, '1% khí khác', '1% other gases', { fill: PURPLE, anchor: 'start' });
    // four rows: picture on the left, words on the right
    function row(y, stroke, pic, vi, en, fill) {
      return '<path d="M200,' + (y - 9) + ' L200,' + (y - 1) + '" stroke="#0369a1" stroke-width="4"/><rect x="10" y="' + y + '" width="380" height="64" rx="14" fill="#ffffff" stroke="' + stroke + '" stroke-width="3"/>' +
        pic + T(108, y + 29, vi, en, { fill: fill, anchor: 'start' });
    }
    s += row(254, '#fdba74', at(56, 313, 0.9, M.candleSvg(0, 0, true, 22)), 'duy trì sự cháy', 'supports burning', ORANGE);
    s += row(328, '#fdba74', face(38, 360, 'smile', 20) + dot(66, 350, 'oxygen', 4) + tree(82, 386, 0.38), 'cần cho hô hấp', 'needed to respire', ORANGE);
    s += row(402, '#a8a29e', at(16, 460, 0.42, factory(0, 0, true)) + at(66, 460, 0.38, car(0, 0)), 'khói, bụi, khí thải', 'smoke, dust, fumes', '#57534e');
    s += row(476, '#86efac', tree(33, 534, 0.38) + at(54, 534, 0.42, bus(0, 0)), 'trồng cây, xe buýt', 'plant trees, bus', GREEN);
    return s + '</svg>';
  })();

  var picDiverClimber = (function () {
    var s = '<rect x="12" y="34" width="180" height="134" rx="10" fill="#dbeafe" stroke="#93c5fd" stroke-width="2"/>';
    s += '<path d="M12,48 Q34,40 56,48 T100,48 T144,48 T192,48" fill="none" stroke="#3b82f6" stroke-width="3"/>';
    // diver with tank on back
    s += '<rect x="62" y="88" width="16" height="42" rx="7" fill="#facc15" stroke="#a16207" stroke-width="2.5"/>';
    s += '<circle cx="104" cy="78" r="15" fill="#fcd9b6" stroke="#1e293b" stroke-width="2.5"/>';
    s += '<rect x="102" y="71" width="16" height="10" rx="4" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/>';
    s += '<path d="M70,88 Q80,68 106,86" fill="none" stroke="#334155" stroke-width="3"/>';
    s += '<path d="M86,94 L112,94 L108,136 L82,136 Z" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round"/>';
    s += '<path d="M86,136 L72,158 L60,156 M104,136 L114,158 L128,156" fill="none" stroke="#1e3a8a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
    s += '<circle cx="124" cy="72" r="4" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/><circle cx="132" cy="60" r="5" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/><circle cx="126" cy="46" r="3" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/>';
    // high snowy mountain + climber with tank
    s += '<rect x="208" y="34" width="180" height="134" rx="10" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>';
    s += '<path d="M212,168 L284,64 L356,168 Z" fill="#94a3b8" stroke="#475569" stroke-width="2.5" stroke-linejoin="round"/>';
    s += '<path d="M262,96 L284,64 L306,96 L294,88 L284,98 L274,88 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" stroke-linejoin="round"/>';
    s += '<rect x="308" y="96" width="14" height="32" rx="6" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>';
    s += '<circle cx="332" cy="84" r="12" fill="#fcd9b6" stroke="#1e293b" stroke-width="2.5"/>';
    s += '<path d="M315,96 Q320,82 336,90" fill="none" stroke="#334155" stroke-width="2.5"/>';
    s += '<path d="M322,96 L342,96 L346,132 L318,132 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2.5" stroke-linejoin="round"/>';
    s += '<path d="M326,132 L320,162 M338,132 L346,162" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>';
    s += T(102, 194, 'thợ lặn', 'scuba diver', L(23, BLUE)) + T(298, 194, 'leo núi cao', 'high climber', L(23, '#334155'));
    return card(s, 232);
  })();

  KL.registerLesson({
    id: 'c6-oxygen-air',
    version: 5,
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
      { vi: 'bình khí thở', en: 'breathing tank', note: { vi: 'thợ lặn thường dùng bình không khí nén; bệnh viện dùng bình oxygen theo chỉ định bác sĩ', en: 'divers usually carry compressed-air tanks; hospitals give oxygen under a doctor\'s orders' } }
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
        scenario: { vi: 'Ở lớp, cô giáo đặt cây nến đang cháy vào chậu nước vôi trong rồi úp một cốc thuỷ tinh lên. Nến cháy thêm một lúc rồi tắt, nước trong chậu dâng lên một chút vào cốc.', en: 'In class, the teacher stands a burning candle in a basin of limewater and puts a glass over it. The candle burns a little longer, then goes out, and some water rises into the glass.' },
        figure: { svg: picHook,
          alt: { vi: 'Bên trái: nến đang cháy dưới cốc úp trong chậu nước vôi trong. Bên phải: nến đã tắt, nước dâng lên một chút trong cốc.', en: 'Left: a candle burning under an upturned glass in a basin of limewater. Right: the candle is out and a little water has risen into the glass.' } },
        prompt: { vi: 'Lúc nến tắt, trong cốc còn gì?', en: 'When the candle goes out, what is left in the glass?' },
        options: [
          { text: { vi: 'Không còn gì, vì nến đã đốt hết sạch không khí trong cốc.', en: 'Nothing: the candle has burned up all the air in the glass.' } },
          { text: { vi: 'Vẫn đầy khí: nhiều nhất là nitrogen, và cả một phần oxygen.', en: 'Still full of gas: mostly nitrogen, and some oxygen too.' } },
          { text: { vi: 'Toàn là khói đen của nến, chiếm hết chỗ không khí cũ.', en: 'Only black smoke from the candle, filling the place of the old air.' } }
        ],
        answer: 1,
        reveal: { vi: 'Trong cốc vẫn đầy khí, nhiều nhất là **nitrogen**. Nến cần đủ **oxygen** mới cháy được: oxygen mới giảm đi một phần, ngọn lửa đã tắt.', en: 'The glass is still full of gas, mostly **nitrogen**. A candle needs enough **oxygen** to burn: when only part of it is used up, the flame already goes out.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Đây là phòng thí nghiệm ảo, không có lửa thật. Ở **Cốc úp nến**, con đoán trước rồi mới úp cốc. Đoán sai thì ca đó khoá lại, cho tới khi con đoán đúng ngay lần đầu ở một ca mới. Ở **Lưới 100 ô**, mỗi ô là 1% không khí.', en: 'This is a virtual lab with no real fire. In **Candle under a glass**, predict first, then cover the candle. A wrong guess locks that case until you get a new case right on the first try. In **100-square grid**, each square is 1% of the air.' },
        widget: 'c6-oxygen-air/air-lab',
        tasks: [
          { id: 'burn', auto: true, text: { vi: 'Chọn một cỡ cốc, đoán đúng ngay lần đầu nước dâng tới đâu, rồi úp cốc đến khi nến tắt. Lỡ sai, con đoán đúng một cỡ mới rồi quay lại đoán đúng cỡ đã sai.', en: 'Pick a glass size, predict right on the first try how far the water rises, then cover the candle until it goes out. After a miss, get a new size right, then come back and get the missed one right.' } },
          { id: 'sizes', auto: true, text: { vi: 'Đổi cỡ cốc và đoán đúng ngay lần đầu ở hai cặp cỡ khác nhau: một lần nến cháy lâu hơn cốc trước, một lần ngắn hơn. Đi rồi về cùng một cặp chỉ tính một lần.', en: 'Change the glass and predict right on the first try for two different pairs of sizes: once longer than the last glass, once shorter. Going there and back is still the same pair.' } },
          { id: 'grid', auto: true, text: { vi: 'Ở Lưới 100 ô, tô đúng đủ 100 ô cho nitrogen, oxygen và khí khác.', en: 'In the 100-square grid, colour all 100 squares to match nitrogen, oxygen and other gases.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Trong thí nghiệm, nến cháy thêm một lúc rồi tắt, còn nước dâng lên một chút rồi dừng. Vì sao lại như thế, và trong cốc còn những khí gì?', en: 'In the experiment the candle burns a while and goes out, and the water rises a little and then stops. Why does that happen, and which gases are still in the glass?' } },
          { type: 'chain', title: { vi: 'Thí nghiệm cốc úp nến', en: 'The candle-under-a-glass experiment' }, items: [
            { svg: picA1, alt: { vi: 'Nến cháy trên giá đỡ trong chậu nước vôi trong, có cốc thuỷ tinh úp lên.', en: 'A candle burning on a stand in a basin of limewater, with a glass turned upside down over it.' },
              text: { vi: 'Úp cốc lên nến đang cháy trong chậu nước vôi trong. Nước này hút bớt carbon dioxide do nến sinh ra.', en: 'Cover a burning candle standing in limewater. The limewater soaks up carbon dioxide made by the candle.' } },
            { svg: picA2, alt: { vi: 'Nến vẫn cháy, nước trong cốc đã dâng lên một ít.', en: 'The candle still burns and the water in the glass has risen a little.' },
              text: { vi: 'Nến dùng bớt oxygen. Khí nóng thoát ra một ít, phần còn lại nguội đi co lại, nên nước dâng lên.', en: 'The candle uses some oxygen. A little hot gas escapes, the rest cools and shrinks, so water rises.' } },
            { svg: picA3, alt: { vi: 'Nến đã tắt. Cốc chia 5 phần bằng nhau, mực nước dâng tới gần vạch thứ nhất, khoảng 1/5 cốc.', en: 'The candle is out. The glass is split into 5 equal parts and the water has risen to about the first mark, about 1/5 of the glass.' },
              text: { vi: 'Nến tắt, nước dừng ở khoảng 1/5 cốc. Người ta dùng mực nước này để ước lượng phần oxygen.', en: 'The candle goes out and the water stops at about 1/5. People use this level to estimate the oxygen.' } },
            { svg: picA4, alt: { vi: '4/5 phía trên của cốc vẫn là khí: nitrogen và cả oxygen.', en: 'The top 4/5 of the glass is still gas: nitrogen, and oxygen too.' },
              text: { vi: '4/5 phía trên vẫn là khí: nhiều nhất là nitrogen, thêm cả phần oxygen nến chưa dùng tới.', en: 'The top 4/5 is still gas: mostly nitrogen, plus the oxygen the candle has not used.' } }
          ] },
          { type: 'callout', kind: 'warning', text: { vi: 'Thí nghiệm này có lửa và cốc thuỷ tinh. Con chỉ xem, hoặc làm cùng bố mẹ hoặc thầy cô ở lớp, không tự làm ở nhà. Đợi cốc nguội rồi mới chạm vào.', en: 'This experiment uses fire and glass. Only watch it, or do it with a parent or teacher at school, never on your own at home. Wait until the glass is cool before touching it.' } },
          { type: 'callout', kind: 'model', text: { vi: 'Cốc úp nến chỉ cho số ước lượng. Nước dâng còn vì khí nóng nguội đi, và hơn một nửa lượng oxygen vẫn ở trong cốc. Dụng cụ đo chính xác cho biết oxygen chiếm khoảng 21%.', en: 'The candle test gives only an estimate. Water also rises because hot gas cools, and more than half the oxygen is still in the glass. Precise instruments show oxygen is about 21%.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**“Nước dâng 1/5 vì nến đốt hết oxygen.”** Không đúng. Nến tắt khi oxygen vẫn còn nhiều. Mực nước gần 1/5 là nhiều nguyên nhân cộng lại.', en: '**“Water rises 1/5 because the candle burned all the oxygen.”** Not true. The candle goes out with plenty of oxygen left. Several causes add up to a level near 1/5.' } },
          { type: 'chain', title: { vi: 'Không khí gồm những gì?', en: 'What is air made of?' }, items: [
            { svg: picPie, alt: { vi: 'Hình tròn chia theo thể tích: phần nitrogen 78%, phần oxygen 21%, một lát rất mỏng 1% là các khí khác.', en: 'A pie by volume: nitrogen 78%, oxygen 21%, and a very thin 1% slice of other gases.' },
              text: { vi: 'Theo thể tích, không khí có khoảng 78% nitrogen, 21% oxygen và 1% các khí khác.', en: 'By volume, air is about 78% nitrogen, 21% oxygen and 1% other gases.' } },
            { svg: picGrid, alt: { vi: 'Lưới 100 ô: 78 ô xanh là nitrogen, 21 ô cam là oxygen, 1 ô tím là khí khác.', en: 'A 100-square grid: 78 blue squares of nitrogen, 21 orange squares of oxygen, 1 purple square of other gases.' },
              text: { vi: 'Trên lưới 100 ô, phần nitrogen chiếm gần gấp 4 lần phần oxygen, còn khí khác chỉ 1 ô.', en: 'On a 100-square grid, nitrogen takes almost 4 times as much space as oxygen, with 1 square left.' } },
            { svg: picOther, alt: { vi: 'Cốc nước đá có giọt nước đọng bên ngoài: không khí có hơi nước. Cái cây lấy khí carbon dioxide từ không khí.', en: 'A glass of ice water with drops on the outside: air holds water vapour. A tree takes carbon dioxide from the air.' },
              text: { vi: '1% còn lại gồm carbon dioxide, hơi nước và khí khác. Cốc nước đá đọng nước bên ngoài vì không khí có hơi nước.', en: 'The last 1% is carbon dioxide, water vapour and other gases. A glass of ice water gets wet outside because air holds water vapour.' } }
          ] },
          { type: 'check', question: { id: 'c-litres', type: 'mcq',
            prompt: { vi: 'Một buồng kín có 100 lít không khí. Giả sử máy hút hết riêng khí oxygen ra ngoài. Trong buồng còn khoảng bao nhiêu lít khí?', en: 'A sealed chamber holds 100 litres of air. Suppose a machine takes out only the oxygen, all of it. About how many litres of gas are left?' },
            options: [
              { text: { vi: 'Khoảng 79 lít', en: 'About 79 litres' }, correct: true, feedback: { vi: 'Đúng. Phần ở lại gồm nitrogen và khoảng 1% các khí khác.', en: 'Right. What stays is the nitrogen plus about 1% of other gases.' } },
              { text: { vi: 'Khoảng 78 lít', en: 'About 78 litres' }, feedback: { vi: 'Con đã tính nitrogen. Trong buồng còn khí nào khác nữa không?', en: 'You counted the nitrogen. Is any other gas still in there?' } },
              { text: { vi: 'Khoảng 50 lít', en: 'About 50 litres' }, feedback: { vi: 'Con đang chia đôi không khí. Xem lại lưới 100 ô: hai phần lớn có bằng nhau không?', en: 'You split the air in half. Look at the 100-square grid again: are the two big parts equal?' } },
              { text: { vi: 'Khoảng 1 lít', en: 'About 1 litre' }, feedback: { vi: 'Con mới tính các khí khác. Khí nhiều nhất trong không khí có bị hút đi không?', en: 'You counted only the other gases. Was the most plentiful gas taken out?' } }
            ],
            explain: { vi: 'Lấy hết oxygen đi, không khí vẫn còn phần lớn thể tích, vì nitrogen chiếm nhiều nhất.', en: 'With all the oxygen gone, most of the volume is still there, because nitrogen is the largest part.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**“Khí ta cần để thở phải là khí nhiều nhất.”** Sai. Khí nhiều nhất trong không khí là khí khác; oxygen chưa tới 1/4.', en: '**“The gas we need to breathe must be the most plentiful.”** Wrong. Another gas takes up the most; oxygen is less than 1/4 of the air.' } },
          { type: 'chain', title: { vi: 'Oxygen: tính chất và vai trò', en: 'Oxygen: properties and roles' }, items: [
            { svg: picColorless, alt: { vi: 'Một bình kín đựng oxygen trông như bình rỗng: mắt nhìn xuyên qua được.', en: 'A closed jar of oxygen looks empty: the eye sees straight through it.' },
              text: { vi: 'Ở điều kiện thường, oxygen là chất khí không màu, không mùi, không vị. Vì thế ta không nhìn thấy nó.', en: 'Under normal conditions oxygen is a colourless gas with no smell and no taste. That is why we cannot see it.' } },
            { svg: picFish, alt: { vi: 'Con cá trong bể nước, trong nước có vài chấm cam là oxygen hoà tan.', en: 'A fish in a tank; a few orange dots in the water are dissolved oxygen.' },
              text: { vi: 'Oxygen ít tan trong nước, nhưng một ít oxygen hoà tan cũng đủ cho cá thở.', en: 'Oxygen dissolves only a little in water, but that little is enough for fish to breathe.' } },
            { svg: picFire, alt: { vi: 'Ngọn nến cháy, oxygen từ hai bên đi vào ngọn lửa. Sáp nến là chất cháy.', en: 'A burning candle with oxygen coming into the flame from both sides. The wax is the fuel.' },
              text: { vi: 'Oxygen **duy trì sự cháy**: nến, gỗ, gas cháy nhờ oxygen. Không có oxygen thì không có sự cháy.', en: 'Oxygen **supports burning**: candles, wood and gas burn with its help. Without oxygen, nothing can burn.' } },
            { svg: picBreathe, alt: { vi: 'Một bạn nhỏ hít oxygen vào, cái cây cũng lấy oxygen để hô hấp.', en: 'A child breathes in oxygen, and a tree also takes in oxygen to respire.' },
              text: { vi: 'Người, động vật và thực vật đều cần oxygen để hô hấp, cả ban ngày lẫn ban đêm.', en: 'People, animals and plants all need oxygen to respire, by day and by night.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Oxygen tự cháy được."** Sai. Oxygen không tự cháy mà **duy trì sự cháy**, nên phải có chất cháy như sáp nến, gỗ hay gas. Bình oxygen ở bệnh viện vẫn phải để xa lửa, vì có oxygen thì lửa cháy rất mạnh.', en: '**"Oxygen burns by itself."** Wrong. Oxygen does not burn; it **supports burning**, so there must be a fuel such as wax, wood or gas. Hospital oxygen tanks are still kept away from flames, because with extra oxygen a fire burns very fiercely.' } },
          { type: 'chain', title: { vi: 'Không khí quanh Trái Đất và ô nhiễm', en: 'The air around the Earth, and pollution' }, items: [
            { svg: picRoles, alt: { vi: 'Cái cây lấy carbon dioxide từ không khí. Tia sét trong mưa dông biến một ít nitrogen thành chất bón xuống đất.', en: 'A tree takes carbon dioxide from the air. Lightning in a storm turns a little nitrogen into plant food in the soil.' },
              text: { vi: 'Cây xanh cần carbon dioxide để quang hợp. Khi có sấm sét, một ít nitrogen biến thành chất bón tự nhiên cho cây.', en: 'Green plants need carbon dioxide for photosynthesis. In thunderstorms, a little nitrogen is turned into natural plant food.' } },
            { svg: picShield, alt: { vi: 'Lớp không khí bao quanh Trái Đất. Một thiên thạch lao vào và bốc cháy trong lớp không khí.', en: 'A layer of air around the Earth. A meteor rushes in and burns up in the air.' },
              text: { vi: 'Không khí giúp Trái Đất không quá nóng, không quá lạnh. Thiên thạch cọ xát với không khí thì bốc cháy gần hết.', en: 'Air keeps the Earth from getting too hot or too cold. Meteors rubbing against the air burn up almost completely.' } },
            { svg: picSources, alt: { vi: 'Bốn nguồn gây ô nhiễm: xe cộ xả khí thải, nhà máy xả khói, đốt rác, núi lửa phun.', en: 'Four sources of pollution: vehicle fumes, factory smoke, burning waste and an erupting volcano.' },
              text: { vi: 'Khói, bụi, khí thải làm không khí ô nhiễm. Có nguồn do con người gây ra, có nguồn do tự nhiên.', en: 'Smoke, dust and fumes pollute the air. Some sources come from people, others from nature.' } },
            { svg: picHarm, alt: { vi: 'Một bạn ho vì khói bụi, mưa acid làm hỏng ngôi nhà, Trái Đất ấm lên.', en: 'A child coughing from smoke, acid rain damaging a house, and a warming Earth.' },
              text: { vi: 'Không khí ô nhiễm gây bệnh hô hấp, mưa acid, và làm Trái Đất ấm lên khi carbon dioxide tăng.', en: 'Polluted air causes breathing illnesses and acid rain, and more carbon dioxide warms the Earth.' } },
            { svg: picProtect, alt: { vi: 'Trồng cây, đi xe buýt hay xe đạp, dùng điện gió và điện Mặt Trời.', en: 'Planting trees, taking the bus or a bike, and using wind and solar power.' },
              text: { vi: 'Trồng cây, đi xe buýt, xe đạp, dùng năng lượng sạch, không xả rác bừa bãi giúp giữ không khí trong lành.', en: 'Planting trees, taking the bus or a bike, using clean energy and not dropping litter keep the air clean.' } }
          ] },
          { type: 'check', question: { id: 'c-natural', type: 'mcq',
            prompt: { vi: 'Nguyên nhân nào sau đây gây ô nhiễm không khí do tự nhiên?', en: 'Which of these causes air pollution naturally?' },
            options: [
              { text: { vi: 'Khí mùi trứng thối ở suối nước nóng', en: 'Rotten-egg gas from a hot spring' }, correct: true, feedback: { vi: 'Đúng. Khí này thoát lên từ lòng đất, không ai làm ra nó.', en: 'Right. This gas rises from under the ground; nobody makes it.' } },
              { text: { vi: 'Khói từ màn bắn pháo hoa đêm hội', en: 'Smoke from festival fireworks' }, feedback: { vi: 'Đêm hội không có người thì có khói này không?', en: 'Would this smoke be there without people at the festival?' } },
              { text: { vi: 'Bụi do xe tải chở cát chạy qua phố', en: 'Dust from sand trucks in a street' }, feedback: { vi: 'Cát có sẵn trong tự nhiên, nhưng ai làm nó bay lên phố?', en: 'Sand is natural, but who stirs it up in the street?' } },
              { text: { vi: 'Khói thuốc lá trong một căn phòng', en: 'Cigarette smoke inside a room' }, feedback: { vi: 'Khói này có nếu không ai châm lửa không?', en: 'Would this smoke exist if nobody lit it?' } }
            ],
            explain: { vi: 'Hỏi: nếu không có con người, nguồn này có còn không? Nếu còn thì đó là nguyên nhân tự nhiên.', en: 'Ask: would this source still be there without people? If so, it is a natural cause.' } } },
          { type: 'callout', kind: 'real', text: { vi: 'Ở bệnh viện, người khó thở được thở thêm oxygen khi bác sĩ chỉ định. Oxygen ở đó được dùng như một loại thuốc: thở bao nhiêu, trong bao lâu là do bác sĩ quyết định.', en: 'In hospitals, people who struggle to breathe get extra oxygen when a doctor orders it. There it is used like a medicine: the doctor decides how much and for how long.' } }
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
            text: { vi: 'Cốc úp nến cho số ước lượng; đo chính xác, oxygen khoảng 21%.', en: 'The candle test only gives an estimate; precise measurements show about 21% oxygen.' } },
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
            prompt: { vi: 'Lọ khí lạ không màu: que đang cháy đưa vào thì tắt, nước vôi trong không đục (carbon dioxide làm đục), làm lạnh không đọng nước. Trong lọ là khí nào?', en: 'A colourless mystery gas puts out a burning stick, leaves limewater clear (carbon dioxide turns it cloudy) and forms no droplets when cooled. Which gas is it?' },
            options: [
              { text: { vi: 'Nitrogen', en: 'Nitrogen' }, correct: true, feedback: { vi: 'Đúng. Khí này không duy trì sự cháy và không cho hai dấu hiệu kia.', en: 'Right. This gas does not support burning and gives neither of the other two signs.' } },
              { text: { vi: 'Oxygen', en: 'Oxygen' }, feedback: { vi: 'Oxygen duy trì sự cháy. Que đang cháy đưa vào sẽ thế nào?', en: 'Oxygen supports burning. What would the burning stick do?' } },
              { text: { vi: 'Carbon dioxide', en: 'Carbon dioxide' }, feedback: { vi: 'Khí này cũng làm que tắt. Con đọc lại dấu hiệu của nước vôi trong.', en: 'This gas also puts the stick out. Read the limewater clue again.' } },
              { text: { vi: 'Hơi nước', en: 'Water vapour' }, feedback: { vi: 'Con đọc lại dấu hiệu cuối: hơi nước gặp lạnh thì thành gì?', en: 'Read the last clue again: what does water vapour turn into when cooled?' } }
            ],
            explain: { vi: 'Ta nhận ra một khí không màu nhờ cách nó tác động lên vật khác. Thử với lửa chỉ làm cùng thầy cô.', en: 'We recognise a colourless gas by what it does to other things. Only test with a flame alongside a teacher.' } },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            figure: { svg: picSensor, alt: { vi: 'Cốc úp lên nến trong chậu nước, trong cốc có đầu đo. Lúc đầu máy chỉ oxygen 21%; lúc nến vừa tắt máy chỉ 16%.', en: 'A glass over a candle in a basin, with a sensor probe inside. At first the display shows oxygen 21%; as the candle goes out it shows 16%.' } },
            prompt: { vi: 'Cô đặt máy đo trong cốc úp nến (số giả sử): lúc đầu oxygen là 21%, lúc nến vừa tắt là 16%. Nến đã dùng khoảng bao nhiêu phần lượng oxygen?', en: 'A teacher puts a sensor in the glass (made-up numbers): oxygen is 21% at the start and 16% as the candle goes out. About how much of the oxygen was used?' },
            options: [
              { text: { vi: 'Khoảng một phần tư, phần lớn oxygen vẫn còn', en: 'About a quarter; most of the oxygen is still there' }, correct: true, feedback: { vi: 'Đúng. Số đo giảm 5 trong 21 phần, tức gần một phần tư. Nến tắt sớm hơn nhiều so với lúc oxygen hết.', en: 'Right. The reading fell by 5 out of 21, close to a quarter. The candle goes out long before the oxygen is gone.' } },
              { text: { vi: 'Khoảng ba phần tư, oxygen chỉ còn rất ít', en: 'About three quarters; very little oxygen is left' }, feedback: { vi: 'Con so hai số đo: số còn lại gần số lúc đầu hay gần 0 hơn?', en: 'Compare the two readings: is the last one closer to the first one or to 0?' } },
              { text: { vi: 'Toàn bộ, vì oxygen hết sạch thì nến mới tắt', en: 'All of it; a candle stops only when it is all gone' }, feedback: { vi: 'Nếu hết sạch thì máy phải chỉ số nào lúc nến tắt?', en: 'If it were all gone, what would the sensor show when the candle goes out?' } }
            ],
            explain: { vi: 'Nến cần đủ oxygen mới cháy được. Khi oxygen loãng đi vài phần trăm, nến đã tắt.', en: 'A candle needs enough oxygen to burn. Once oxygen thins out by a few per cent, the flame dies.' } },

          { id: 'p-bigcup', type: 'mcq', kind: 'what-if',
            figure: { svg: picTwoGlasses, alt: { vi: 'Hai chậu nước. Cốc nhỏ úp một cây nến đang cháy. Cốc to gấp đôi úp hai cây nến giống hệt, cũng đang cháy.', en: 'Two basins of water. The small glass covers one burning candle. The glass of twice the volume covers two candles just like it, also burning.' } },
            prompt: { vi: 'Cốc nhỏ úp một cây nến. Cốc to gấp đôi úp hai cây nến giống hệt cây kia. Theo mô hình ở bước 2, cốc nào có nến tắt trước?', en: 'A small glass covers one candle. A glass twice as big covers two candles just like it. By the step 2 model, in which glass do the candles go out first?' },
            options: [
              { text: { vi: 'Gần như cùng lúc: gấp đôi oxygen, gấp đôi nến', en: 'About together: twice the oxygen, twice the candles' }, correct: true, feedback: { vi: 'Đúng. Mỗi cây nến trong cốc to vẫn có phần oxygen bằng cây nến trong cốc nhỏ.', en: 'Right. Each candle in the big glass still has the same share of oxygen as the one in the small glass.' } },
              { text: { vi: 'Cốc nhỏ tắt trước, vì cốc to luôn cháy lâu hơn', en: 'The small one, as a big glass always burns longer' }, feedback: { vi: 'Cốc to cháy lâu hơn khi số nến như nhau. Ở đây số nến có như nhau không?', en: 'A big glass lasts longer when the number of candles is the same. Is it the same here?' } },
              { text: { vi: 'Cốc to tắt trước, vì hai cây nến đốt nhanh hơn', en: 'The big one, as two candles use it up faster' }, feedback: { vi: 'Hai cây dùng oxygen nhanh hơn thật. Nhưng cốc to có sẵn bao nhiêu oxygen so với cốc nhỏ?', en: 'Two candles do use oxygen faster. But how much oxygen does the big glass start with, compared with the small one?' } }
            ],
            explain: { vi: 'Phải so cả lượng oxygen lẫn số cây nến. Đây là mô hình đơn giản; nến thật còn chênh nhau một chút.', en: 'Compare both the oxygen and the number of candles. This is a simple model; real candles differ a little.' } },

          { id: 'p-litres', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một bể kính kín chứa 200 lít không khí thường. Người đo muốn ước lượng thể tích oxygen bên trong: kết quả tính theo tỉ lệ 21% là bao nhiêu lít?', en: 'A sealed glass tank holds 200 litres of ordinary air. Using the 21% share, about how many litres of oxygen are inside?' },
            answer: 42, tolerance: 0, unit: { vi: 'lít', en: 'litres' },
            commonErrors: [
              { value: 156, feedback: { vi: 'Con vừa tính cho khí nhiều nhất trong không khí. Đề hỏi khí nào?', en: 'You worked out the most plentiful gas in air. Which gas does the question ask about?' } },
              { value: 21, feedback: { vi: 'Con đã tính đúng cho 100 lít. Bể này chứa bao nhiêu lít?', en: 'That is right for 100 litres. How many litres does this tank hold?' } },
              { value: 40, feedback: { vi: 'Con đang lấy 1/5 (20%) nên hơi thấp hơn mức 21%. Hãy tính lại theo 21%.', en: 'You used 1/5 (20%), just below 21%. Recalculate using 21%.' } }
            ],
            wrongFeedback: { vi: 'Tìm 1% của 200 lít trước, rồi lấy đủ số phần trăm của oxygen.', en: 'Find 1% of 200 litres first, then take as many per cent as oxygen has.' },
            explain: { vi: '21% của 200 lít: 200 × 21 : 100 = 42 lít oxygen.', en: '21% of 200 litres: 200 × 21 ÷ 100 = 42 litres of oxygen.' } },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: { vi: 'Mỗi nguồn gây ô nhiễm không khí sau đây là do tự nhiên hay do con người?', en: 'Is each source of air pollution natural or caused by people?' },
            buckets: [ { id: 'nature', label: { vi: 'Tự nhiên', en: 'Natural' } }, { id: 'people', label: { vi: 'Con người', en: 'People' } }, { id: 'both', label: { vi: 'Có thể cả hai', en: 'Could be either' } } ],
            items: [
              { text: { vi: 'Bão cát từ sa mạc thổi tới', en: 'A desert dust storm' }, bucket: 'nature', feedback: { vi: 'Bão cát do gió mạnh trong tự nhiên cuốn bụi cát lên không khí.', en: 'Dust storms are lifted into the air by natural winds.' } },
              { text: { vi: 'Khí thải tàu thuỷ chạy dầu', en: 'Exhaust from diesel ships' }, bucket: 'people', feedback: { vi: 'Tàu thuỷ do con người đóng và vận hành, khí thải là nguyên nhân từ con người.', en: 'People build and run ships, so their exhaust is a human cause.' } },
              { text: { vi: 'Đốt rơm rạ sau vụ gặt', en: 'Burning rice straw after harvest' }, bucket: 'people', feedback: { vi: 'Đốt rơm rạ trên đồng tạo nhiều khói bụi do hoạt động của con người.', en: 'Burning crop straw creates thick smoke from human farming activity.' } },
              { text: { vi: 'Bụi từ công trường phá dỡ nhà', en: 'Dust from a demolition site' }, bucket: 'people', feedback: { vi: 'Phá dỡ công trình là hoạt động xây dựng của con người.', en: 'Demolition is a human construction activity.' } },
              { text: { vi: 'Cháy rừng', en: 'Forest fires' }, bucket: 'both', feedback: { vi: 'Cháy rừng có thể do sét, nắng nóng (tự nhiên) hoặc do con người đốt, bất cẩn với lửa.', en: 'Forest fires can start from lightning or heat (natural) or from people burning or being careless with fire.' } }
            ],
            explain: { vi: 'Bão cát là nguyên nhân tự nhiên; tàu thuỷ, đốt rơm rạ, công trường do con người; cháy rừng có thể do cả hai.', en: 'Dust storms are natural; ships, crop burning and demolition come from people; forest fires can be either.' } },

          { id: 'p-fish', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Mất điện, máy sục khí của bể cá đông ngừng chạy. Vài giờ sau, cá ngoi lên sát mặt nước há miệng liên tục. Vì sao?', en: 'The power goes out and the air pump of a crowded fish tank stops. Hours later the fish stay at the surface, gulping. Why?' },
            options: [
              { text: { vi: 'Oxygen trong nước bị cá dùng dần, được bù quá chậm', en: 'The fish use up the dissolved oxygen faster than it returns' }, correct: true, feedback: { vi: 'Đúng. Nước chỉ chứa ít oxygen. Sát mặt nước có nhiều oxygen hơn vì chỗ đó tiếp xúc với không khí.', en: 'Right. Water holds little oxygen. There is more near the surface, where the water touches the air.' } },
              { text: { vi: 'Nước lặng thì mang cá không tách nước ra oxygen được', en: 'In still water their gills cannot split water into oxygen' }, feedback: { vi: 'Mang cá không tách nước. Oxygen cá dùng đã có sẵn ở đâu?', en: 'Gills do not split water. Where is the oxygen that fish use?' } },
              { text: { vi: 'Cá vốn thở bằng miệng, sục khí chỉ để nước đẹp hơn', en: 'Fish breathe by mouth; the pump only makes water pretty' }, feedback: { vi: 'Lúc máy còn chạy, cá có phải ngoi lên không? Vậy bọt khí giúp thêm gì?', en: 'Did the fish come up while the pump ran? So what did the bubbles add?' } }
            ],
            explain: { vi: 'Oxygen ít tan trong nước, nên bể đông cá cần sục khí thường xuyên.', en: 'Oxygen dissolves only a little in water, so a crowded tank needs steady bubbling.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Oxygen và không khí có mặt trong rất nhiều việc quanh con: nấu ăn, đi lại, thở. Hãy dùng điều vừa học để giải thích.', en: 'Oxygen and air are part of many everyday things: cooking, travelling, breathing. Use what you just learned to explain them.' },
        questions: [
          { id: 'a-diver', type: 'mcq', kind: 'connect',
            figure: { svg: picDiverClimber, alt: { vi: 'Bên trái: thợ lặn dưới biển đeo bình khí sau lưng. Bên phải: người leo đỉnh núi tuyết cao đeo bình khí thở.', en: 'Left: a scuba diver underwater wearing a tank on their back. Right: a climber on a high snowy peak wearing a breathing tank.' } },
            prompt: { vi: 'Thợ lặn dưới biển thường mang bình không khí nén, còn người leo đỉnh núi rất cao mang bình khí thở. Điểm chung quan trọng nhất khiến cả hai đều cần mang theo bình là gì?', en: 'Scuba divers usually carry compressed-air tanks, and climbers on very high peaks carry breathing tanks. What main reason do both share for carrying a tank?' },
            options: [
              { text: { vi: 'Vì nơi đó không có hoặc có rất ít oxygen để thở', en: 'Because there is little or no oxygen available to breathe' }, correct: true, feedback: { vi: 'Dưới nước không có không khí để hít, còn trên núi rất cao không khí loãng nên ít oxygen. Thợ lặn thường thở không khí nén từ bình, còn người leo đỉnh rất cao mang bình khí thở để bù oxygen.', en: 'Under water there is no air to breathe in, and high up the air is thin with less oxygen. Divers usually breathe compressed air from their tank, while high-altitude climbers carry breathing tanks.' } },
              { text: { vi: 'Vì bình chứa nitrogen, khí cần nhất cho cơ thể người', en: 'Because the tank holds nitrogen, the gas the body needs most' }, feedback: { vi: 'Nitrogen có nhiều nhất trong không khí, nhưng cơ thể có dùng khí này để hô hấp không?', en: 'Nitrogen is the biggest part of air, but does the body use it to respire?' } },
              { text: { vi: 'Vì dưới nước sâu và trên đỉnh núi cao có quá nhiều khí độc', en: 'Because deep water and high peaks are full of poisonous gases' }, feedback: { vi: 'Hai nơi đó không đầy khí độc. Dưới nước có không khí để hít không, còn trên núi rất cao thì sao?', en: 'Those places are not full of poisonous gas. Is there air to breathe in underwater, and what about very high mountains?' } }
            ],
            explain: { vi: 'Không khí quanh ta có khoảng 21% oxygen. Nơi không có hoặc quá ít oxygen thì cần mang bình khí thở (thợ lặn thường dùng không khí nén, không phải oxygen nguyên chất).', en: 'The air around us is about 21% oxygen. Where oxygen is missing or scarce, people carry breathing tanks (divers usually use compressed air, not pure oxygen).' } },

          { id: 'a-fan', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Khi nhóm bếp than ở sân thoáng ngoài trời, người lớn quạt vào bếp thì than cháy mạnh hơn. Vì sao?', en: 'When lighting a charcoal stove outdoors in an open yard, adults fan it and the coals burn more strongly. Why?' },
            options: [
              { text: { vi: 'Quạt đưa thêm không khí, tức thêm oxygen vào bếp', en: 'Fanning brings more air, and so more oxygen, right to the fire' }, correct: true, feedback: { vi: 'Không khí mới mang theo oxygen. Có thêm oxygen thì than cháy mạnh hơn, vì oxygen duy trì sự cháy.', en: 'Fresh air carries oxygen. With more oxygen the coals burn harder, because oxygen supports burning.' } },
              { text: { vi: 'Quạt đưa thêm nitrogen, khí giúp than cháy tốt nhất', en: 'Fanning brings more nitrogen, the gas that helps coal burn best' }, feedback: { vi: 'Trong cốc úp, nến tắt dù còn rất nhiều nitrogen. Vậy khí này có giúp cháy không?', en: 'Under the glass, the candle went out with lots of nitrogen left. So does this gas help burning?' } },
              { text: { vi: 'Gió từ quạt tự bốc cháy nên làm lửa to hơn', en: 'The moving air itself catches fire and makes the flame bigger' }, feedback: { vi: 'Không khí không tự cháy; chất cháy là than. Vậy gió mang thêm gì tới cho than?', en: 'Air does not burn; the fuel is the charcoal. So what does the wind bring to the charcoal?' } }
            ],
            explain: { vi: 'Lửa cần chất cháy và oxygen; quạt đưa thêm oxygen giúp than cháy mạnh hơn. Lưu ý: tuyệt đối không đốt bếp than trong phòng kín vì dễ sinh khí độc CO gây ngộ độc, ngạt thở.', en: 'Fire needs fuel and oxygen; fanning brings more oxygen so coals burn stronger. Safety note: never burn charcoal indoors in a closed room because deadly carbon monoxide (CO) can build up.' } },

          { id: 'a-co2', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Một bạn nói: "Carbon dioxide vốn có sẵn trong không khí nên dù tăng lên rất nhiều cũng không làm ô nhiễm không khí." Bạn ấy đúng hay sai?', en: 'A classmate says: "Carbon dioxide is already in normal air, so even a large rise does not pollute the air." Are they right?' },
            options: [
              { text: { vi: 'Sai, vì thành phần không khí bị thay đổi và Trái Đất ấm lên', en: 'No: the make-up of the air changes and the Earth warms up' }, correct: true, feedback: { vi: 'Carbon dioxide là khí nhà kính: khi tăng quá mức, thành phần không khí thay đổi làm Trái Đất ấm lên; còn trong phòng kín nồng độ quá cao cũng gây ngạt nguy hiểm.', en: 'Carbon dioxide is a greenhouse gas: too much changes the air and warms the Earth, and very high levels in a closed room can also cause suffocation.' } },
              { text: { vi: 'Đúng, vì chỉ khí độc lạ mới làm không khí bị ô nhiễm', en: 'Yes: only unfamiliar poisons can pollute the air' }, feedback: { vi: 'Ô nhiễm không chỉ do khí độc lạ. Một khí vốn có sẵn mà tăng quá nhiều thì sao?', en: 'Pollution is not only about unfamiliar poisons. What if a gas that is always there increases too much?' } },
              { text: { vi: 'Đúng, vì cây cần carbon dioxide nên càng nhiều càng tốt', en: 'Yes: plants need carbon dioxide, so the more the better' }, feedback: { vi: 'Cây đúng là cần carbon dioxide để quang hợp. Nhưng khí này còn giữ nhiệt; quá nhiều thì sao?', en: 'Plants do need carbon dioxide. But this gas also traps heat; what happens when there is too much?' } }
            ],
            explain: { vi: 'Không khí ô nhiễm khi thành phần của nó thay đổi: carbon dioxide tăng làm Trái Đất ấm lên (khí nhà kính), còn nồng độ cao trong phòng kín cũng nguy hiểm.', en: 'Air is polluted when its make-up changes: excess carbon dioxide warms the Earth as a greenhouse gas, and high levels in a closed room are dangerous too.' } },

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
            back: { vi: 'Nến tắt khi oxygen giảm xuống dưới mức nó cần, dù oxygen vẫn còn nhiều. Nước dâng một phần vì khí nóng nguội đi co lại.', en: 'The candle goes out once oxygen falls below what it needs, though plenty is left. Water rises partly because hot gas cools and shrinks.' } },
          { id: 'properties', front: { vi: 'Nêu các tính chất vật lí của oxygen ở điều kiện thường.', en: 'Give the physical properties of oxygen under normal conditions.' },
            back: { vi: 'Chất khí không màu, không mùi, không vị, ít tan trong nước, nặng hơn không khí.', en: 'A colourless, odourless, tasteless gas, slightly soluble in water, heavier than air.' } },
          { id: 'liquid', front: { vi: 'Oxygen có thể ở thể lỏng không? Khi đó nó trông thế nào?', en: 'Can oxygen be a liquid? What does it look like then?' },
            back: { vi: 'Có. Làm lạnh tới −183 °C thì oxygen hoá lỏng, có màu xanh nhạt. Ở −218 °C nó hoá rắn.', en: 'Yes. Cooled to −183 °C, oxygen becomes a pale blue liquid. At −218 °C it turns solid.' } },
          { id: 'myth-burns', front: { vi: 'Câu sau đúng hay sai: "Oxygen là chất cháy." Vì sao?', en: 'True or false: "Oxygen is a fuel." Why?' },
            back: { vi: 'Sai. Oxygen không tự cháy mà duy trì sự cháy: giúp sáp nến, gỗ, gas cháy.', en: 'False. Oxygen does not burn; it supports burning, helping wax, wood and gas burn.' } },
          { id: 'life', front: { vi: 'Cho ví dụ cho thấy oxygen cần cho sự sống.', en: 'Give an example showing that oxygen is needed for life.' },
            back: { vi: 'Người, động vật, cây đều hô hấp bằng oxygen; cá thở oxygen hoà tan trong nước; người bệnh khó thở được thở oxygen theo chỉ định bác sĩ.', en: 'People, animals and plants respire using oxygen; fish breathe oxygen dissolved in water; patients receive oxygen under a doctor\'s orders.' } },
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
   "vi": "Một chiếc bếp than nhỏ màu xám có vài cục than đen đặt trên nền gạch, bên cạnh có một chiếc quạt nan đan bằng tre.",
   "en": "A small grey charcoal stove holding a few black pieces of charcoal on a tiled floor, with a woven bamboo hand fan beside it."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
