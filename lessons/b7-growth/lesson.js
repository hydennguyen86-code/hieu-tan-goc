/* [Opus] b7-growth - Growth and development in living things (Science 7, Lessons 36-37, KNTT).
 * All words, questions and pictures are original (no textbook text or figures).
 * The pot / plant / life-cycle pictures reuse the widget drawing kit (KL.widgets['b7-growth/nursery'].model.draw), and the
 * "after 3 weeks" pots are computed with the widget model (model.step), so the pictures and the widget always agree.
 * Fish temperature curve: points from the textbook figure (tilapia: lethal 5.6 and 42 °C, favourable 23-37 °C, optimum 30 °C).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var size = Math.max(18, opts.size || 18);
    var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
    var a = ' x="' + x + '" text-anchor="' + (opts.anchor || 'middle') + '"' + (opts.fill ? ' fill="' + opts.fill + '"' : '') + (opts.weight ? ' font-weight="' + opts.weight + '"' : '');
    var two = !!en && en !== vi, enSize = Math.max(18, Math.round(size * 0.8));
    var lines = function (s, px) { return Array.isArray(s) ? s.map(function (line, i) { return '<tspan x="' + x + '"' + (i ? ' dy="' + Math.round(px * 1.15) + '"' : '') + '>' + esc(line) + '</tspan>'; }).join('') : esc(s); };
    var below = Array.isArray(vi) ? (vi.length - 1) * Math.round(size * 1.15) : 0;
    var out = '<g class="bi-svg"><text' + (two ? ' class="vi"' : '') + a + ' y="' + y + '" font-size="' + size + '">' + lines(vi, size) + '</text>';
    if (two) out += '<text class="en"' + a + ' y="' + (y + below + Math.round(enSize * 1.18)) + '" font-size="' + enSize + '">' + lines(en, enSize) + '</text>';
    return out + '</g>';
  }
  var M = KL.widgets['b7-growth/nursery'].model, D = M.draw;
  var INK = '#1e293b', MUTED = '#64748b', TEAL = '#0f766e', GREEN = '#15803d', RED = '#dc2626', ORANGE = '#c2410c', BLUE = '#2563eb',
    PURPLE = '#7c3aed', AMBER = '#b45309', BROWN = '#92400e';

  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK, anchor: anchor }); }
  function box(x, y, w, h, stroke, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function line(x1, y1, x2, y2, color, w, dash) {
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' fill="none"/>';
  }
  function grow(cond, weeks) { var s = M.start(); for (var i = 0; i < weeks; i++) s = M.step(s, cond); return s; }
  /** a small pot with the plant the widget would show after `weeks` weeks in `cond` */
  function potAfter(cond, weeks, cx, soilY, px, w) {
    return D.pot(cx, soilY, w || 38, 30, M.norm(cond).water) + D.plantFor(grow(cond, weeks), cx, soilY, px);
  }
  function smallPot(cx, soilY, w) { return D.pot(cx, soilY, w || 26, 22, 'mid'); }

  /* ---------------- hook + chain 2a: a nail in a tree trunk ---------------- */
  function tree(x, ground, hgt, trunkW, crownR) {
    var top = ground - hgt, cy = top + crownR;
    return '<rect x="' + (x - trunkW / 2) + '" y="' + (cy) + '" width="' + trunkW + '" height="' + (ground - cy) + '" rx="3" fill="#a16207" stroke="#78350f" stroke-width="2.5"/>' +
      '<circle cx="' + (x - crownR * 0.45) + '" cy="' + (cy + crownR * 0.25) + '" r="' + (crownR * 0.7) + '" fill="#22c55e" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      '<circle cx="' + (x + crownR * 0.45) + '" cy="' + (cy + crownR * 0.25) + '" r="' + (crownR * 0.7) + '" fill="#22c55e" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      '<circle cx="' + x + '" cy="' + (cy - crownR * 0.1) + '" r="' + (crownR * 0.8) + '" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2.5"/>';
  }
  function nail(x, y) {   // a nail driven into the trunk from the left; x = the trunk's left edge
    return '<rect x="' + (x - 16) + '" y="' + (y - 2) + '" width="20" height="4" fill="#64748b"/><rect x="' + (x - 19) + '" y="' + (y - 7) + '" width="4" height="14" rx="1.5" fill="#334155"/>';
  }
  function bracket(x, yTop, yBot, vi, en, color) {
    return '<path d="M' + (x + 6) + ',' + yTop + ' L' + x + ',' + yTop + ' L' + x + ',' + yBot + ' L' + (x + 6) + ',' + yBot + '" fill="none" stroke="' + color + '" stroke-width="2.5"/>' +
      lab(x - 6, (yTop + yBot) / 2 + 2, vi, en, color, 18, 'end');
  }
  var M_PX = 32, GROUND = 214;   // 1 m = 32 px
  function treesPic(answer) {
    var s = '<path d="M12,' + GROUND + ' L388,' + GROUND + '" stroke="#a8a29e" stroke-width="3"/>' +
      tree(90, GROUND, 3 * M_PX, 10, 24) + nail(85, GROUND - M_PX) + bracket(58, GROUND - M_PX, GROUND, '1 m', '1 m', ORANGE) +
      tree(280, GROUND, 6 * M_PX, 22, 50) +
      D.arrow(124, 150, 204, 150, MUTED, 4) + lab(165, 182, 'vài năm sau', 'years later', MUTED, 18);
    if (answer) {
      var y = GROUND - M_PX;   // the nail is still 1 m up, now on the right side of the trunk so the bracket fits
      s += '<rect x="287" y="' + (y - 2) + '" width="20" height="4" fill="#64748b"/><rect x="305" y="' + (y - 7) + '" width="4" height="14" rx="1.5" fill="#334155"/>' +
        '<path d="M314,' + y + ' L320,' + y + ' L320,' + GROUND + ' L314,' + GROUND + '" fill="none" stroke="' + GREEN + '" stroke-width="2.5"/>' +
        lab(394, y - 16, 'vẫn 1 m', 'still 1 m', GREEN, 18, 'end');
    } else s += T(338, 176, '?', '?', { size: 44, weight: 800, fill: PURPLE });
    return pic(s, 246);
  }
  var picHook = treesPic(false), picNail = treesPic(true);

  /* ---------------- chain 1: growth and development ---------------- */
  var DAYS = [[1, 2], [3, 5], [5, 9], [7, 13]];   // [day, height in cm] illustrative numbers
  var picDays = (function () {
    var s = '', SOIL = 196, PX = 10, xs = [62, 154, 246, 338];
    s += '<path d="M' + xs[0] + ',' + (SOIL - DAYS[0][1] * PX - 20) + ' L' + xs[1] + ',' + (SOIL - DAYS[1][1] * PX - 20) + ' L' + xs[2] + ',' + (SOIL - DAYS[2][1] * PX - 20) + ' L' + xs[3] + ',' + (SOIL - DAYS[3][1] * PX - 20) +
      '" fill="none" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="6 6"/>';
    DAYS.forEach(function (d, i) {
      var cm = d[1];
      s += smallPot(xs[i], SOIL, 30) + D.plant({ x: xs[i], y: SOIL, cm: cm, px: PX, pairs: Math.max(1, Math.round(cm / 4)), leafScale: 0.45 + cm * 0.02 });
      s += T(xs[i] + 4, SOIL - cm * PX - 26, cm + ' cm', cm + ' cm', { size: 18, weight: 800, fill: GREEN });
      s += lab(xs[i], 240, 'Ngày ' + d[0], 'Day ' + d[0], INK, 18);
    });
    return pic(s, 268);
  })();

  function cell(x, y, a) {
    return '<rect x="' + (x - a / 2) + '" y="' + (y - a / 2) + '" width="' + a + '" height="' + a + '" rx="' + (a * 0.18) + '" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + (a * 0.16) + '" fill="#7c3aed" opacity="0.8"/>';
  }
  var picCells = (function () {
    var s = cell(46, 100, 46) + D.arrow(76, 100, 98, 100, MUTED, 3.5) +
      cell(120, 100, 32) + cell(154, 100, 32) + D.arrow(178, 100, 198, 100, MUTED, 3.5) +
      cell(220, 84, 30) + cell(252, 84, 30) + cell(220, 116, 30) + cell(252, 116, 30) + D.arrow(276, 100, 296, 100, MUTED, 3.5) +
      cell(324, 76, 44) + cell(370, 76, 44) + cell(324, 124, 44) + cell(370, 124, 44);
    s += '<path d="M24,160 L274,160" stroke="' + BLUE + '" stroke-width="3"/>' + lab(150, 186, 'tăng số lượng', 'more cells', BLUE, 18) +
      '<path d="M302,160 L392,160" stroke="' + ORANGE + '" stroke-width="3"/>' + lab(336, 186, 'to ra', 'bigger cells', ORANGE, 18);
    return pic(s, 216);
  })();

  /** a sprouting bean seed lying in the soil at (x, y): a short root down, a hooked shoot up */
  function seed(x, y) {
    return '<path d="M' + x + ',' + (y + 4) + ' q-2,8 1,14 M' + x + ',' + (y + 9) + ' l-6,5 M' + (x + 1) + ',' + (y + 12) + ' l6,4" fill="none" stroke="#fef3c7" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="12" ry="8" fill="#a16207" stroke="#78350f" stroke-width="2.5"/>' +
      '<path d="M' + (x + 3) + ',' + (y - 6) + ' q6,-14 -2,-22" fill="none" stroke="#65a30d" stroke-width="3.5" stroke-linecap="round"/>';
  }
  var picDevelop = (function () {
    var SOIL = 176, xs = [52, 150, 250, 348];
    var s = '<rect x="10" y="' + SOIL + '" width="380" height="20" rx="4" fill="#a8743f"/>';
    s += seed(xs[0], SOIL + 6);
    s += D.plant({ x: xs[1], y: SOIL, cm: 5, px: 7, pairs: 1, leafScale: 0.6 });
    s += D.plant({ x: xs[2], y: SOIL, cm: 18, px: 7, pairs: 4, leafScale: 0.62, flowers: true });
    s += D.plant({ x: xs[3], y: SOIL, cm: 21, px: 7, pairs: 5, leafScale: 0.62, flowers: true, pods: true });
    [[78, 112], [176, 212], [276, 310]].forEach(function (a) { s += D.arrow(a[0], 120, a[1], 120, MUTED, 3.5); });
    s += lab(58, 220, 'hạt nảy mầm', 'sprouting', INK, 18) + lab(xs[1], 220, 'cây con', 'seedling', INK, 18) +
      lab(xs[2], 220, 'ra hoa', 'flowers', PURPLE, 18) + lab(xs[3], 220, 'tạo quả', 'pods', GREEN, 18);
    return pic(s, 248);
  })();

  var picLink = (function () {
    var s = '<path d="M200,14 L200,226" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>';
    s += smallPot(104, 178, 34) + D.plant({ x: 104, y: 178, cm: 21, px: 7, pairs: 5, leafScale: 0.62, flowers: true });
    s += smallPot(296, 178, 34) + D.plant({ x: 296, y: 178, cm: 7, px: 7, pairs: 2, leafScale: 0.45, kind: 'yellow' });
    s += lab(104, 224, 'lớn tốt: ra hoa', 'grew well: flowers', GREEN, 18) + lab(296, 224, 'còi cọc: chưa ra hoa', 'stunted: no flowers', ORANGE, 18);
    return pic(s, 252);
  })();

  /* ---------------- chain 2: meristems ---------------- */
  function meri(x, y, r) {
    var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff7ed" stroke="#f97316" stroke-width="2.5" stroke-dasharray="4 3"/>';
    for (var i = 0; i < 6; i++) { var p = D.up(x, y, r * 0.5, i * 60); s += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="2.6" fill="#ea580c"/>'; }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="2.6" fill="#ea580c"/>';
  }
  var picApical = (function () {
    var X = 160, SOIL = 210, TOP = 72;
    var s = '<rect x="12" y="' + SOIL + '" width="376" height="92" rx="10" fill="#d6b48a"/>';
    // roots
    s += '<path d="M' + X + ',' + SOIL + ' L' + X + ',' + 282 + ' M' + X + ',228 L132,252 M' + X + ',236 L190,262 M' + X + ',254 L140,276 M' + X + ',262 L182,284" fill="none" stroke="#fef3c7" stroke-width="4" stroke-linecap="round"/>';
    s += '<path d="M' + X + ',' + SOIL + ' L' + X + ',282" stroke="#d6b25e" stroke-width="1.5"/>';
    // stem, leaves, axillary bud
    s += '<path d="M' + X + ',' + SOIL + ' L' + X + ',' + TOP + '" stroke="#4d7c0f" stroke-width="6" stroke-linecap="round"/>';
    s += D.leaf(X, 182, -62, 0.8) + D.leaf(X, 182, 62, 0.8) + D.leaf(X, 144, -60, 0.75) + D.leaf(X, 108, -58, 0.65) + D.leaf(X, 108, 58, 0.65);
    s += '<ellipse cx="' + (X + 9) + '" cy="138" rx="6" ry="9" transform="rotate(30 ' + (X + 9) + ' 138)" fill="#86efac" stroke="' + GREEN + '" stroke-width="2"/>';
    s += D.leaf(X, TOP + 4, -24, 0.38) + D.leaf(X, TOP + 4, 24, 0.38);
    s += meri(X, TOP - 2, 14) + meri(X + 10, 137, 12) + meri(X, 282, 12);
    // arrows: longer at both ends
    s += D.arrow(126, 98, 126, 52, BLUE, 4) + lab(96, 70, 'dài ra', 'longer', BLUE, 18) +
      D.arrow(128, 252, 128, 294, BLUE, 4) + lab(94, 280, 'dài ra', 'longer', BLUE, 18, 'middle');
    // labels
    s += line(X + 16, TOP - 2, 238, TOP - 2, MUTED, 2) + lab(244, TOP + 4, 'chồi đỉnh', 'apical bud', ORANGE, 18, 'start');
    s += line(X + 23, 137, 238, 137, MUTED, 2) + lab(244, 143, 'chồi nách', 'axillary bud', ORANGE, 18, 'start');
    s += line(X + 14, 282, 238, 282, MUTED, 2) + lab(244, 278, 'đỉnh rễ', 'root tip', ORANGE, 18, 'start');
    return pic(s, 310);
  })();

  var picLateral = (function () {
    var cx = 118, cy = 124;
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="88" fill="#92400e"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="77" fill="#fdba74"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="64" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="46" fill="none" stroke="#eab308" stroke-width="2"/><circle cx="' + cx + '" cy="' + cy + '" r="28" fill="none" stroke="#eab308" stroke-width="2"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="69" fill="none" stroke="#16a34a" stroke-width="7"/>';
    for (var a = 0; a < 360; a += 45) { var p = D.up(cx, cy, 60, a), q = D.up(cx, cy, 12, a); s += line(q.x.toFixed(1), q.y.toFixed(1), p.x.toFixed(1), p.y.toFixed(1), '#eab308', 1.5); }
    [0, 180, 270].forEach(function (d) { var p = D.up(cx, cy, 92, d), q = D.up(cx, cy, 116, d); s += D.arrow(p.x, p.y, q.x, q.y, GREEN, 4); });
    var ph = D.up(cx, cy, 82, 55), cb = D.up(cx, cy, 69, 90), xy = D.up(cx, cy, 40, 125);
    s += line(ph.x.toFixed(1), ph.y.toFixed(1), 236, 62, INK, 2) + lab(242, 68, 'mạch rây', 'phloem', ORANGE, 18, 'start');
    s += line(cb.x.toFixed(1), cb.y.toFixed(1), 230, 124, INK, 2) + lab(236, 130, 'mô phân sinh bên', 'lateral meristem', GREEN, 18, 'start');
    s += line(xy.x.toFixed(1), xy.y.toFixed(1), 236, 186, INK, 2) + lab(242, 192, 'mạch gỗ', 'xylem', AMBER, 18, 'start');
    return pic(s, 250);
  })();

  /** both meristems in one picture: tips make the plant longer, the ring in the stem makes it wider */
  var picMeristems = (function () {
    var X = 100, SOIL = 176;
    var s = '<rect x="12" y="' + SOIL + '" width="176" height="48" rx="8" fill="#d6b48a"/>' +
      '<path d="M' + X + ',' + SOIL + ' L' + X + ',212 M' + X + ',186 L84,200 M' + X + ',192 L116,206" fill="none" stroke="#fef3c7" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M' + X + ',' + SOIL + ' L' + X + ',58" stroke="#4d7c0f" stroke-width="6" stroke-linecap="round"/>' +
      D.leaf(X, 150, -62, 0.7) + D.leaf(X, 150, 62, 0.7) + D.leaf(X, 108, -58, 0.6) + D.leaf(X, 108, 58, 0.6) + D.leaf(X, 62, -24, 0.34) + D.leaf(X, 62, 24, 0.34) +
      meri(X, 54, 12) + meri(X, 212, 10) + D.arrow(60, 94, 60, 46, BLUE, 4) + D.arrow(140, 186, 140, 220, BLUE, 4);
    s += '<path d="M200,14 L200,226" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>';
    var cx = 300, cy = 110;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="56" fill="#92400e"/><circle cx="' + cx + '" cy="' + cy + '" r="48" fill="#fdba74"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="40" fill="#fde68a"/><circle cx="' + cx + '" cy="' + cy + '" r="42" fill="none" stroke="#16a34a" stroke-width="6"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="26" fill="none" stroke="#eab308" stroke-width="2"/>';
    [0, 90, 180, 270].forEach(function (d) { var p = D.up(cx, cy, 60, d), q = D.up(cx, cy, 82, d); s += D.arrow(p.x, p.y, q.x, q.y, GREEN, 4); });
    s += lab(100, 248, 'đỉnh: dài ra', 'apical: longer', BLUE, 18) + lab(300, 248, 'bên: to ra', 'lateral: wider', GREEN, 18);
    return pic(s, 274);
  })();

  function bambooStem(x, bottom, seg, k) {
    var s = '<rect x="' + (x - 11) + '" y="' + (bottom - seg * k) + '" width="22" height="' + (seg * k) + '" rx="4" fill="#86efac" stroke="' + GREEN + '" stroke-width="2.5"/>';
    for (var i = 1; i < k; i++) {
      var y = bottom - seg * i;
      s += '<rect x="' + (x - 11) + '" y="' + (y - 9) + '" width="22" height="8" fill="#facc15" opacity="0.9"/>' +
        '<path d="M' + (x - 14) + ',' + y + ' L' + (x + 14) + ',' + y + '" stroke="#166534" stroke-width="4" stroke-linecap="round"/>';
    }
    return s;
  }
  var picBamboo = (function () {
    var s = '<path d="M20,214 L380,214" stroke="#a8a29e" stroke-width="3"/>';
    s += bambooStem(80, 214, 26, 4) + bambooStem(190, 214, 46, 4);
    s += lab(80, 238, 'lúc non', 'young', INK, 18) + lab(190, 238, 'lớn lên', 'older', INK, 18);
    // labels for the taller stem (nodes at y = 168, 122, 76): node, internode, intercalary meristem
    s += line(206, 168, 236, 186, INK, 2) + lab(242, 192, 'mắt', 'node', INK, 18, 'start');
    s += '<path d="M208,122 L216,122 L216,76 L208,76" fill="none" stroke="' + BLUE + '" stroke-width="2.5"/>' + lab(224, 104, 'lóng', 'internode', BLUE, 18, 'start');
    s += line(203, 72, 252, 50, AMBER, 2) + lab(296, 34, 'mô phân sinh lóng', 'intercalary meristem', AMBER, 18);
    return pic(s, 262);
  })();

  /* ---------------- chain 3: life cycles ---------------- */
  var CY = { butterfly: { vi: ['trứng', 'ấu trùng', 'nhộng', 'bướm'], en: ['egg', 'larva', 'pupa', 'butterfly'] },
    frog: { vi: ['trứng', 'nòng nọc', 'ếch con', 'ếch'], en: ['eggs', 'tadpole', 'froglet', 'frog'] },
    mosquito: { vi: ['trứng', 'bọ gậy', 'cung quăng', 'muỗi'], en: ['eggs', 'wriggler', 'tumbler', 'mosquito'] } };
  /** life cycle round (cx, cy): labels sit outside the circle on its axes (above, right, below, left), away from the arrows */
  function cycleArt(animal, cx, cy, r, sc, colors) {
    var L = CY[animal], rr = 44 * sc, out = D.cycle(animal, cx, cy, { r: r, s: sc }), c = colors || [];
    out += lab(cx, cy - r - rr - 22, L.vi[0], L.en[0], c[0] || INK, 18);
    out += lab(cx + r + rr + 6, cy + 4, L.vi[1], L.en[1], c[1] || INK, 18, 'start');
    out += lab(cx, cy + r + rr + 20, L.vi[2], L.en[2], c[2] || INK, 18);
    out += lab(cx - r - rr - 6, cy + 4, L.vi[3], L.en[3], c[3] || INK, 18, 'end');
    return out;
  }
  var picButterfly = pic(cycleArt('butterfly', 204, 170, 72, 0.72), 340);
  var picFrog = pic(cycleArt('frog', 204, 170, 72, 0.72), 340);

  var picHuman = (function () {
    var s = '<path d="M16,196 L384,196" stroke="#a8a29e" stroke-width="3"/>';
    s += D.person(56, 196, 54, 0.27, '#f9a8d4') + D.person(150, 196, 92, 0.2, '#93c5fd') + D.person(250, 196, 134, 0.16, '#86efac') + D.person(344, 196, 158, 0.14, '#fcd34d');
    s += D.arrow(80, 150, 112, 150, MUTED, 3) + D.arrow(178, 150, 214, 150, MUTED, 3) + D.arrow(278, 150, 316, 150, MUTED, 3);
    s += lab(56, 222, 'em bé', 'baby', INK, 18) + lab(150, 222, 'trẻ nhỏ', 'child', INK, 18) + lab(250, 222, 'thiếu niên', 'teenager', INK, 18) + lab(344, 222, 'người lớn', 'adult', INK, 18);
    return pic(s, 250);
  })();

  /* ---------------- chain 4: factors ---------------- */
  var picFish = (function () {
    var X0 = 34, Y0 = 200, KX = 7.8, KY = 136;
    function X(t) { return X0 + t * KX; }
    function f(t) {
      if (t <= 5.6 || t >= 42) return 0;
      if (t <= 30) return (1 - Math.cos(Math.PI * (t - 5.6) / 24.4)) / 2;
      return 1 - Math.pow((t - 30) / 12, 2.2);
    }
    var band = 'M' + X(23).toFixed(1) + ',' + Y0, d = '';
    for (var t = 23; t <= 37.001; t += 0.5) band += ' L' + X(t).toFixed(1) + ',' + (Y0 - KY * f(t)).toFixed(1);
    band += ' L' + X(37).toFixed(1) + ',' + Y0 + ' Z';
    for (var u = 5.6; u <= 42.001; u += 0.4) d += (d ? ' L' : 'M') + X(u).toFixed(1) + ',' + (Y0 - KY * f(u)).toFixed(1);
    var s = '<path d="' + band + '" fill="#dcfce7"/>' +
      '<path d="M' + X0 + ',' + Y0 + ' L386,' + Y0 + '" stroke="' + INK + '" stroke-width="2.5"/>' + D.arrow(X0, Y0, X0, 26, INK, 2.5) +
      line(X(23).toFixed(1), Y0, X(23).toFixed(1), (Y0 - KY * f(23)).toFixed(1), GREEN, 2, '5 4') + line(X(37).toFixed(1), Y0, X(37).toFixed(1), (Y0 - KY * f(37)).toFixed(1), GREEN, 2, '5 4') +
      '<path d="' + d + '" fill="none" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="' + X(30).toFixed(1) + '" cy="' + (Y0 - KY) + '" r="5" fill="' + RED + '"/>';
    [[5.6, '5,6', '5.6'], [23, '23', '23'], [30, '30', '30'], [37, '37', '37'], [42, '42', '42']].forEach(function (p) {
      s += line(X(p[0]).toFixed(1), Y0, X(p[0]).toFixed(1), Y0 + 6, INK, 2) + T(X(p[0]).toFixed(1), Y0 + 24, p[1], p[2], { size: 18, weight: 700, fill: p[0] === 30 ? RED : INK });
    });
    s += T(388, Y0 - 10, '°C', '°C', { size: 18, weight: 700, fill: INK, anchor: 'end' });
    s += lab(X(30), 36, 'cực thuận', 'optimum', RED, 18);
    s += '<path d="M' + X(23).toFixed(1) + ',234 L' + X(37).toFixed(1) + ',234" stroke="' + GREEN + '" stroke-width="3"/>' + line(X(23).toFixed(1), 228, X(23).toFixed(1), 240, GREEN, 3) + line(X(37).toFixed(1), 228, X(37).toFixed(1), 240, GREEN, 3) +
      lab(X(30), 256, 'khoảng thuận lợi', 'favourable range', GREEN, 18);
    s += lab(44, 30, 'mức sinh trưởng', 'growth', MUTED, 18, 'start');
    // a small fish (tilapia)
    s += '<g transform="translate(92 92)"><path d="M18,0 L36,-12 L34,12 Z" fill="#94a3b8" stroke="#475569" stroke-width="2"/><ellipse cx="0" cy="0" rx="24" ry="13" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>' +
      '<path d="M-10,-12 Q2,-20 14,-11" fill="#94a3b8" stroke="#475569" stroke-width="2"/><circle cx="-14" cy="-3" r="2.6" fill="' + INK + '"/></g>';
    return pic(s, 286);
  })();

  /* Added 11/12/2026 (Tự soạn theo picNail, picBamboo, picFish của bài; words and pictures our own) */
  var BAM = { top: 40, upper: 70, lower: 170, bottom: 196, mark: 120 };   // one young internode: nodes 100 px apart, the paint mark halfway
  var picBambooMark = (function () {
    var s = '<rect x="69" y="' + BAM.top + '" width="22" height="' + (BAM.bottom - BAM.top) + '" rx="4" fill="#86efac" stroke="' + GREEN + '" stroke-width="2.5"/>';
    [BAM.upper, BAM.lower].forEach(function (y) { s += '<path class="node" d="M66,' + y + ' L94,' + y + '" stroke="#166534" stroke-width="4" stroke-linecap="round"/>'; });
    s += '<rect class="mark" x="69" y="' + (BAM.mark - 3) + '" width="22" height="6" fill="' + RED + '"/>' +
      '<path class="gap" d="M104,' + BAM.lower + ' L104,' + BAM.mark + '" stroke="' + RED + '" stroke-width="2.5"/>' +
      line(98, BAM.lower, 110, BAM.lower, RED, 2.5) + line(98, BAM.mark, 110, BAM.mark, RED, 2.5) +
      lab(116, BAM.mark + 6, 'Vạch sơn', 'Paint mark', RED, 18, 'start');
    s += '<rect class="later" x="284" y="' + BAM.top + '" width="22" height="' + (BAM.bottom - BAM.top) + '" rx="4" fill="none" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="6 5"/>';
    [BAM.upper, BAM.lower].forEach(function (y) { s += '<path d="M281,' + y + ' L309,' + y + '" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="4 4"/>'; });
    s += '<text x="338" y="' + (BAM.mark + 34) + '" text-anchor="middle" font-size="40" font-weight="800" fill="' + ORANGE + '">?</text>' +
      '<path d="M200,30 L200,206" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>' +
      lab(80, 226, 'Lúc đầu', 'At first', INK, 18) + lab(295, 226, 'Vài tuần sau: ?', 'Weeks later: ?', ORANGE, 18);
    return pic(s, 252);
  })();

  var POND = { t0: 192, k: 15 };   // thermometer: 0 °C at y = 192, 15 px per °C (10 °C at y = 42)
  function pondY(t) { return POND.t0 - POND.k * t; }
  var picPondCold = (function () {
    var s = '<rect x="8" y="8" width="384" height="96" rx="12" fill="#e2e8f0"/>';
    [[30, 70], [60, 88], [100, 76]].forEach(function (w) { s += '<path d="M' + w[0] + ',' + w[1] + ' q20,-10 40,0 t40,0" fill="none" stroke="' + MUTED + '" stroke-width="3" stroke-linecap="round"/>'; });
    s += '<path d="M8,128 L300,128 L280,212 L28,212 Z" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    [[96, 162], [190, 190]].forEach(function (f) {
      s += '<g transform="translate(' + f[0] + ' ' + f[1] + ')"><path d="M18,0 L34,-11 L32,11 Z" fill="#94a3b8" stroke="#475569" stroke-width="2"/><ellipse cx="0" cy="0" rx="22" ry="12" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/><circle cx="-12" cy="-3" r="2.4" fill="' + INK + '"/></g>';
    });
    s += '<text x="244" y="182" text-anchor="middle" font-size="40" font-weight="800" fill="' + ORANGE + '">?</text>';
    // thermometer, drawn to scale
    s += '<rect x="340" y="' + (pondY(10) - 8) + '" width="20" height="' + (pondY(0) - pondY(10) + 16) + '" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<circle cx="350" cy="' + (pondY(0) + 18) + '" r="13" fill="' + RED + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect class="mercury" x="345" y="' + pondY(5) + '" width="10" height="' + (pondY(0) + 8 - pondY(5)) + '" fill="' + RED + '"/>';
    [0, 5, 10].forEach(function (t) { s += line(360, pondY(t), 368, pondY(t), INK, 2); });
    s += '<path class="limit" d="M326,' + pondY(5.6).toFixed(1) + ' L376,' + pondY(5.6).toFixed(1) + '" stroke="' + RED + '" stroke-width="3" stroke-dasharray="5 4"/>' +
      lab(320, pondY(5.6) - 10, 'Ngưỡng 5,6 °C', 'Limit 5.6 °C', RED, 18, 'end') +
      lab(170, 34, 'Nước ao: 5 °C (minh hoạ)', 'Pond water: 5 °C (illustrative)', INK, 18);
    return pic(s, 236);
  })();

  var picTemp = (function () {
    var s = '<rect x="8" y="8" width="188" height="214" rx="12" fill="#e0f2fe"/><rect x="204" y="8" width="188" height="214" rx="12" fill="#fef9c3"/>';
    s += D.thermo(36, 186, 120, 'low') + D.snowflake(68, 44, 10) + D.snowflake(178, 60, 8);
    s += D.thermo(232, 186, 120, 'mid');
    s += potAfter({ temp: 'low' }, 3, 116, 186, 7, 34) + potAfter({}, 3, 312, 186, 7, 34);
    s += lab(116, 246, 'lạnh', 'cold', BLUE, 18) + lab(312, 246, 'ấm vừa', 'mild', ORANGE, 18);
    return pic(s, 274);
  })();

  var picWater = (function () {
    var s = '', xs = [70, 200, 330], conds = [{ water: 'low' }, {}, { water: 'high' }];
    s += '<path d="M135,14 L135,222 M265,14 L265,222" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>';
    conds.forEach(function (c, i) { s += potAfter(c, 3, xs[i], 186, 6, 36); });
    s += lab(70, 246, 'thiếu nước', 'too little', ORANGE, 18) + lab(200, 246, 'vừa đủ', 'just right', GREEN, 18) + lab(330, 246, 'ngập úng', 'flooded', BLUE, 18);
    return pic(s, 274);
  })();

  var picLight = (function () {
    var s = '<rect x="8" y="8" width="188" height="214" rx="12" fill="#e2e8f0"/><rect x="204" y="8" width="188" height="214" rx="12" fill="#e0f2fe"/>';
    s += D.sun(42, 40, 12) + D.cloud(52, 46, 0.8) + D.sun(240, 40, 16);
    s += potAfter({ light: 'low' }, 3, 116, 186, 6, 34) + potAfter({}, 3, 312, 186, 6, 34);
    s += lab(116, 246, 'thiếu sáng', 'too dim', MUTED, 18) + lab(312, 246, 'đủ sáng', 'enough light', AMBER, 18);
    return pic(s, 274);
  })();

  function granules(cx, y, k) {
    var s = '';
    for (var i = 0; i < k; i++) s += '<circle cx="' + (cx - 24 + (i * 13) % 50) + '" cy="' + (y - 3 + (i % 3) * 3) + '" r="3" fill="#fff" stroke="#94a3b8" stroke-width="1"/>';
    return s;
  }
  var picNutrient = (function () {
    var s = '<path d="M135,14 L135,222 M265,14 L265,222" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>';
    s += smallPot(70, 186, 36) + D.plant({ x: 70, y: 186, cm: 9, px: 6, pairs: 2, leafScale: 0.5, kind: 'yellow' });
    s += smallPot(200, 186, 36) + granules(200, 186, 4) + D.plant({ x: 200, y: 186, cm: 22, px: 6, pairs: 5, leafScale: 0.7, flowers: true });
    s += smallPot(330, 186, 36) + granules(330, 186, 16) + D.plant({ x: 330, y: 186, cm: 12, px: 6, pairs: 3, leafScale: 0.55, kind: 'scorch' });
    s += lab(70, 246, 'không bón', 'no fertiliser', ORANGE, 18) + lab(200, 246, 'bón vừa đủ', 'just enough', GREEN, 18) + lab(330, 246, 'bón quá nhiều', 'too much', RED, 18);
    return pic(s, 274);
  })();

  /* ---------------- chain 5: uses ---------------- */
  var picFarm = (function () {
    var s = '<path d="M12,200 L388,200" stroke="#a8a29e" stroke-width="3"/>';
    // greenhouse with lamps
    s += '<path d="M22,200 L22,108 Q100,40 178,108 L178,200" fill="#e0f2fe" fill-opacity="0.6" stroke="#64748b" stroke-width="3"/>' +
      '<path d="M100,60 L100,200 M22,140 L178,140" stroke="#94a3b8" stroke-width="2"/>';
    [62, 138].forEach(function (x) {
      s += line(x, 82, x, 98, '#475569', 2) + '<rect x="' + (x - 14) + '" y="98" width="28" height="8" rx="3" fill="#a78bfa" stroke="#6d28d9" stroke-width="2"/>' +
        line(x - 10, 110, x - 16, 124, '#a78bfa', 2.5) + line(x, 110, x, 126, '#a78bfa', 2.5) + line(x + 10, 110, x + 16, 124, '#a78bfa', 2.5);
    });
    [44, 78, 122, 156].forEach(function (x) { s += D.plant({ x: x, y: 200, cm: 8, px: 6, pairs: 2, leafScale: 0.5 }); });
    s += lab(100, 224, 'nhà kính, đèn', 'greenhouse, lamps', TEAL, 18);
    // straw round the base of a young tree, in the cold
    s += '<rect x="292" y="112" width="12" height="88" fill="#a16207" stroke="#78350f" stroke-width="2"/>' +
      '<circle cx="298" cy="96" r="34" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2.5"/>';
    for (var i = 0; i < 16; i++) { var x = 256 + i * 5.5; s += line(x, 200, x + (i % 2 ? 9 : -9), 174 + (i % 3) * 5, '#ca8a04', 3); }
    s += D.snowflake(232, 60, 10) + D.snowflake(362, 44, 9) + D.snowflake(360, 140, 8);
    s += lab(300, 224, 'ủ rơm chống rét', 'straw against cold', AMBER, 18);
    s += '<path d="M200,14 L200,190" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>';
    return pic(s, 252);
  })();

  var picHormone = (function () {
    var s = '<path d="M200,14 L200,206" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>';
    // kumquat in a pot, many fruits
    s += D.pot(100, 170, 40, 30, 'mid') + '<rect x="96" y="120" width="8" height="50" fill="#78350f"/>' +
      '<circle cx="100" cy="92" r="58" fill="#22c55e" stroke="' + GREEN + '" stroke-width="2.5"/>';
    [[70, 66], [96, 52], [124, 62], [62, 96], [88, 84], [114, 88], [138, 96], [76, 118], [102, 112], [128, 122], [146, 74], [56, 76]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="#fb923c" stroke="#c2410c" stroke-width="1.8"/>';
    });
    s += lab(108, 222, 'kích thích: nhiều quả', 'stimulant: more fruit', ORANGE, 18);
    // garlic bulbs, no sprouts
    function garlic(x, y) {
      return '<path d="M' + x + ',' + (y - 34) + ' C' + (x + 6) + ',' + (y - 20) + ' ' + (x + 30) + ',' + (y - 12) + ' ' + (x + 26) + ',' + (y + 8) + ' C' + (x + 22) + ',' + (y + 26) + ' ' + (x - 22) + ',' + (y + 26) + ' ' + (x - 26) + ',' + (y + 8) +
        ' C' + (x - 30) + ',' + (y - 12) + ' ' + (x - 6) + ',' + (y - 20) + ' ' + x + ',' + (y - 34) + ' Z" fill="#fafaf9" stroke="#a8a29e" stroke-width="2.5"/>' +
        '<path d="M' + x + ',' + (y - 30) + ' L' + x + ',' + (y + 22) + ' M' + (x - 12) + ',' + (y - 14) + ' Q' + (x - 16) + ',' + (y + 6) + ' ' + (x - 10) + ',' + (y + 20) + ' M' + (x + 12) + ',' + (y - 14) + ' Q' + (x + 16) + ',' + (y + 6) + ' ' + (x + 10) + ',' + (y + 20) + '" fill="none" stroke="#d6d3d1" stroke-width="1.8"/>';
    }
    s += garlic(252, 142) + garlic(300, 128) + garlic(348, 142);
    s += lab(282, 258, 'ức chế: không nảy mầm', 'inhibitor: no sprouting', BLUE, 18);
    return pic(s, 294);
  })();

  var picCoop = (function () {
    var s = '<path d="M30,96 L200,40 L370,96 Z" fill="#b45309" stroke="#78350f" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="44" y="96" width="312" height="110" fill="#fef3c7" stroke="#78350f" stroke-width="3"/>' +
      '<path d="M44,206 L356,206" stroke="#a8a29e" stroke-width="3"/>';
    // a warm lamp
    s += line(200, 96, 200, 112, '#475569', 2) + '<circle cx="200" cy="126" r="40" fill="#fde68a" opacity="0.45"/><circle cx="200" cy="122" r="11" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>';
    s += D.at(110, 166, 0.9, D.hen()) + D.at(196, 184, 0.55, D.chick(1)) + D.at(238, 186, 0.5, D.chick(1));
    // feeder with grains and a water dish
    s += '<rect x="268" y="186" width="70" height="16" rx="5" fill="#94a3b8" stroke="#475569" stroke-width="2"/>';
    for (var i = 0; i < 9; i++) s += '<ellipse cx="' + (276 + i * 7) + '" cy="' + (184 + (i % 2) * 2) + '" rx="3.5" ry="2.4" fill="#d97706"/>';
    s += lab(200, 232, 'đủ ăn, đủ ấm, chuồng sạch', 'good food, warmth, a clean pen', GREEN, 18);
    return pic(s, 260);
  })();

  var picMosquito = (function () {
    var cx = 204, cy = 170, r = 72, out = cycleArt('mosquito', cx, cy, r, 0.72, [INK, RED, INK, INK]);
    // a red cut mark on the arrow from the wriggler to the tumbler (between 90 and 180 degrees)
    var c = D.up(cx, cy, r, 135);
    out += '<path d="M' + (c.x - 13).toFixed(1) + ',' + (c.y - 13).toFixed(1) + ' L' + (c.x + 13).toFixed(1) + ',' + (c.y + 13).toFixed(1) + ' M' + (c.x + 13).toFixed(1) + ',' + (c.y - 13).toFixed(1) + ' L' + (c.x - 13).toFixed(1) + ',' + (c.y + 13).toFixed(1) + '" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/>';
    // bottom right: a jar tipped over, emptying its still water
    out += '<g transform="rotate(-75 352 262)"><path d="M334,236 Q330,276 340,290 L364,290 Q374,276 370,236 Z" fill="#a8a29e" stroke="#57534e" stroke-width="3"/><rect x="336" y="228" width="32" height="10" rx="4" fill="#78716c"/></g>' +
      '<path d="M324,252 Q306,262 310,288 Q326,296 342,290" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2"/>' +
      lab(310, 318, 'đổ nước đọng', 'empty still water', BLUE, 18);
    return pic(out, 340);
  })();

  /* ---------------- summary map ---------------- */
  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 776" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="776" rx="16" fill="#f8fafc"/>';
    s += '<g stroke="#94a3b8" stroke-width="4"><path d="M200,70 L200,84 M100,84 L300,84 M100,84 L100,92 M300,84 L300,92 M200,256 L200,272 M200,424 L200,440 M200,616 L200,632"/></g>';
    s += '<rect x="40" y="8" width="320" height="62" rx="18" fill="#ccfbf1" stroke="' + TEAL + '" stroke-width="4"/>' + T(200, 38, 'SINH TRƯỞNG VÀ PHÁT TRIỂN', 'GROWTH AND DEVELOPMENT', { size: 19, weight: 800, fill: '#134e4a' });
    // growth | development
    s += box(8, 92, 188, 164, GREEN) + lab(102, 116, 'Sinh trưởng', 'Growth', GREEN, 18) +
      smallPot(52, 196, 20) + D.plant({ x: 52, y: 196, cm: 3, px: 8, pairs: 1, leafScale: 0.4 }) + D.arrow(78, 176, 106, 176, MUTED, 3) +
      smallPot(146, 196, 24) + D.plant({ x: 146, y: 196, cm: 7, px: 8, pairs: 2, leafScale: 0.5 }) +
      lab(102, 232, 'to ra, nặng thêm', 'bigger, heavier', GREEN, 18);
    s += box(204, 92, 188, 164, PURPLE) + lab(298, 116, 'Phát triển', 'Development', PURPLE, 18) +
      '<rect x="222" y="196" width="154" height="10" rx="3" fill="#a8743f"/>' + seed(246, 200) + D.arrow(266, 176, 292, 176, MUTED, 3) +
      D.plant({ x: 344, y: 196, cm: 10, px: 4.6, pairs: 3, leafScale: 0.42, flowers: true }) +
      lab(298, 232, 'có cơ quan mới', 'new organs', PURPLE, 18);
    // meristems
    s += box(8, 272, 384, 152, ORANGE) + lab(200, 296, 'Mô phân sinh', 'Meristems', ORANGE, 18);
    s += '<path d="M100,384 L100,326" stroke="#4d7c0f" stroke-width="5" stroke-linecap="round"/>' + D.leaf(100, 372, -60, 0.55) + D.leaf(100, 372, 60, 0.55) + D.leaf(100, 346, -58, 0.45) + D.leaf(100, 346, 58, 0.45) +
      meri(100, 324, 10) + D.arrow(66, 370, 66, 326, BLUE, 3.5) + lab(100, 402, 'đỉnh: dài ra', 'apical: longer', BLUE, 18);
    s += '<circle cx="300" cy="350" r="32" fill="#92400e"/><circle cx="300" cy="350" r="27" fill="#fdba74"/><circle cx="300" cy="350" r="21" fill="#fde68a"/><circle cx="300" cy="350" r="23" fill="none" stroke="#16a34a" stroke-width="5"/>' +
      D.arrow(336, 350, 362, 350, GREEN, 3.5) + D.arrow(264, 350, 238, 350, GREEN, 3.5) + lab(300, 402, 'bên: to ra', 'lateral: wider', GREEN, 18);
    // life cycle | uses
    s += box(8, 440, 188, 176, INK) + lab(102, 462, 'Vòng đời', 'Life cycle', INK, 18) + D.cycle('butterfly', 102, 546, { r: 42, s: 0.4 });
    s += box(204, 440, 188, 176, RED) + lab(298, 462, 'Ứng dụng', 'Uses', RED, 18) +
      '<path d="M222,596 L222,546 Q262,510 302,546 L302,596" fill="#e0f2fe" stroke="#64748b" stroke-width="2.5"/>' + D.plant({ x: 248, y: 596, cm: 6, px: 5, pairs: 1, leafScale: 0.38 }) + D.plant({ x: 276, y: 596, cm: 6, px: 5, pairs: 1, leafScale: 0.38 }) +
      D.icon('mq-larva', 350, 552, 0.62) + '<path d="M334,534 L366,570 M366,534 L334,570" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>';
    // factors
    s += box(8, 632, 384, 136, BLUE) + lab(200, 656, 'Nhân tố ảnh hưởng', 'Factors', BLUE, 18);
    s += D.thermo(56, 720, 50, 'mid') + D.sun(146, 700, 14) +
      '<path d="M240,680 q16,22 12,32 q-4,12 -12,12 q-12,0 -12,-12 q0,-10 12,-32 Z" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      '<path d="M318,684 L350,684 L354,724 L314,724 Z" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>' + granules(334, 716, 5);
    s += lab(56, 748, 'nhiệt độ', 'heat', RED, 18) + lab(146, 748, 'ánh sáng', 'light', AMBER, 18) + lab(240, 748, 'nước', 'water', BLUE, 18) + lab(334, 748, 'dinh dưỡng', 'nutrients', GREEN, 18);
    return s + '</svg>';
  })();

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }

  KL.registerLesson({
    id: 'b7-growth',
    version: 6,
    minutes: 40,
    summary: q('Đóng một cái đinh vào thân cây, cách đất 1 m. Nhiều năm sau cây cao gấp đôi. Cái đinh có bị đẩy lên 2 m không?',
      'Hammer a nail into a tree trunk 1 m above the ground. Years later the tree is twice as tall. Has the nail been lifted to 2 m?'),

    terms: [
      { vi: 'sinh trưởng', en: 'growth', note: q('cơ thể tăng kích thước và khối lượng, nhờ tế bào tăng số lượng và kích thước', 'the body gets bigger and heavier because its cells increase in number and size') },
      { vi: 'phát triển', en: 'development', note: q('gồm sinh trưởng, phân hoá tế bào, phát sinh hình thái cơ quan và cơ thể', 'growth plus cell differentiation and the forming of new organs and body shape') },
      { vi: 'phân hoá tế bào', en: 'cell differentiation', note: q('tế bào chuyên hoá thành các loại khác nhau, làm những việc khác nhau', 'cells become different kinds that do different jobs') },
      { vi: 'mô phân sinh', en: 'meristem', note: q('nhóm tế bào chưa phân hoá, vẫn phân chia được', 'a group of unspecialised plant cells that can still divide') },
      { vi: 'mô phân sinh đỉnh', en: 'apical meristem' },
      { vi: 'mô phân sinh bên', en: 'lateral meristem' },
      { vi: 'mô phân sinh lóng', en: 'intercalary meristem' },
      { vi: 'vòng đời', en: 'life cycle' },
      { vi: 'ấu trùng', en: 'larva' },
      { vi: 'nhộng', en: 'pupa' },
      { vi: 'nhiệt độ cực thuận', en: 'optimum temperature' },
      { vi: 'hormone', en: 'hormone', note: q('chất do cơ thể tiết ra, kích thích hoặc ức chế sinh trưởng, phát triển', 'a substance made by the body that speeds up or slows down growth and development') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nhiệt độ, ánh sáng, nước, phân bón làm cây lớn nhanh hay chậm', en: 'How temperature, light, water and fertiliser speed or slow growth' },
        url: 'https://www.youtube.com/watch?v=bYSAKFTawgs' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Sinh trưởng khác phát triển thế nào: các giai đoạn vòng đời', en: 'Growth versus development: stages of a life cycle' },
        url: 'https://www.youtube.com/watch?v=bIbVVlXWDPo' },
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-16',
        title: { vi: 'Mô phân sinh giúp cây cao lên và to ra', en: 'Meristems make a plant taller and thicker' },
        url: 'https://www.youtube.com/watch?v=csSQCBE_YHo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Vòng đời bướm quay nhanh (tiếng Anh)', 'Butterfly life cycle time-lapse'), url: search('butterfly life cycle time lapse egg caterpillar chrysalis') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Mô phân sinh ở thực vật (tiếng Anh)', 'Plant meristems explained'), url: search('apical and lateral meristem plant growth for students') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Bố đóng một cái đinh vào thân cây xoài trong vườn, cách mặt đất 1 m, để treo võng. Vài năm sau, cây xoài cao gấp đôi.',
          'Dad hammers a nail into the mango tree in the garden, 1 m above the ground, to hang a hammock. A few years later the tree is twice as tall.'),
        figure: { svg: picHook, alt: q('Bên trái: cây xoài non cao 3 m, cái đinh đóng ở độ cao 1 m. Bên phải: vài năm sau cây cao 6 m, thân to hơn, có dấu hỏi.', 'Left: a young mango tree 3 m tall with a nail at 1 m. Right: years later the tree is 6 m tall with a thicker trunk, and a question mark.') },
        prompt: q('Lúc này cái đinh cách mặt đất bao nhiêu?', 'How high above the ground is the nail now?'),
        options: [
          { text: q('Vẫn khoảng 1 m như cũ', 'Still about 1 m, unchanged') },
          { text: q('Khoảng 2 m vì cây gấp đôi', 'About 2 m, tree doubled') },
          { text: q('Hơn 1 m một chút', 'A little more than 1 m') },
          { text: q('Thấp hơn 1 m vì cây lún', 'Below 1 m, tree sank') }
        ],
        answer: 0,
        reveal: q('Cái đinh vẫn ở khoảng 1 m. Thân cây không dài ra đều ở mọi chỗ. Cây chỉ dài thêm ở **đỉnh** ngọn và đỉnh rễ, nhờ **mô phân sinh đỉnh**. Phần thân bên dưới chỉ **to ra** nhờ mô phân sinh bên.',
          'The nail is still at about 1 m. A trunk does not stretch everywhere. A plant gets longer only at its shoot tips and root tips, thanks to the **apical meristem**. The trunk lower down only gets **wider**, thanks to the lateral meristem.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Máy có hai trò. Ở **Vườn ươm**, con chỉnh nhiệt độ, nước, ánh sáng rồi bấm “Qua 1 tuần” và xem cây đậu lớn ra sao. Để ý dây đỏ buộc ở gốc thân. Ở **Xếp vòng đời**, con bấm các giai đoạn theo đúng thứ tự.',
          'There are two games. In **Plant nursery**, set the temperature, water and light, press “One week passes” and watch the bean plant grow. Keep an eye on the red ribbon near the base. In **Order a life cycle**, tap the stages in the right order.'),
        widget: 'b7-growth/nursery',
        tasks: [
          { id: 'ribbon', auto: true, text: q('Để cả ba ở mức vừa, cho 2 tuần trôi qua. Cây cao thêm, dây đỏ có bị đẩy lên cao không?', 'Keep all three just right and let 2 weeks pass. The plant grows taller; does the red ribbon move up?') },
          { id: 'flower', auto: true, text: q('Chăm cây đến khi cây ra hoa. Ngoài cao lên, cây còn có gì mới?', 'Look after the plant until it flowers. Besides getting taller, what new parts does it have?') },
          { id: 'limit', auto: true, text: q('Thử cho nhiều nước hơn (ngập úng), nắng gắt hơn hoặc nóng hơn. Cây có lớn nhanh hơn không?', 'Try more water (flooded), harsher sun or more heat. Does the plant grow faster?') },
          { id: 'cycle', auto: true, text: q('Ở **Xếp vòng đời**, xếp đúng vòng đời của bướm.', 'In **Order a life cycle**, put the butterfly\'s life cycle in order.') },
          { id: 'cycle2', auto: true, text: q('Xếp thêm vòng đời ếch, muỗi hoặc gà. Con non có luôn giống con trưởng thành không?', 'Also order the frog, mosquito or chicken. Do the young always look like the adults?') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'chain', title: q('Sinh trưởng và phát triển', 'Growth and development'), items: [
            { svg: picDays, alt: q('Bốn chậu đậu ở ngày 1, 3, 5, 7. Cây cao 2 cm, 5 cm, 9 cm rồi 13 cm.', 'Four bean pots on days 1, 3, 5 and 7. The plant is 2 cm, 5 cm, 9 cm, then 13 cm tall.'),
              text: q('Cây đậu ngày càng cao, thêm lá, nặng hơn. Cơ thể tăng kích thước và khối lượng, đó là **sinh trưởng**.', 'The bean plant gets taller, grows leaves and gets heavier. The body increases in size and mass: this is **growth**.') },
            { svg: picCells, alt: q('Một tế bào chia thành 2, rồi 4 tế bào nhỏ; sau đó 4 tế bào lớn to lên.', 'One cell divides into 2, then 4 small cells; then the 4 cells grow bigger.'),
              text: q('Cây lớn được là nhờ tế bào phân chia nên **tăng số lượng**, rồi mỗi tế bào lớn lên nên **tăng kích thước**.', 'A plant grows because its cells divide, so there are **more cells**, and then each cell grows **bigger**.') },
            { svg: picDevelop, alt: q('Hạt đậu nảy mầm, thành cây con, rồi cây ra hoa tím, cuối cùng có quả đậu.', 'A bean seed sprouts, becomes a seedling, then flowers, and finally has bean pods.'),
              text: q('Từ hạt, cây mọc rễ, lá, rồi ra hoa, tạo quả. Tế bào **phân hoá**, cơ quan mới xuất hiện. Đó là **phát triển**.', 'From a seed, the plant grows roots and leaves, then flowers and pods. Cells **differentiate** and new organs appear: this is **development**.') },
            { svg: picLink, alt: q('Bên trái: cây đậu lớn tốt, đã ra hoa. Bên phải: cây đậu còi cọc, lá vàng, chưa ra hoa.', 'Left: a bean plant that grew well and has flowered. Right: a stunted plant with yellow leaves and no flowers.'),
              text: q('Cây còi cọc thì chậm ra hoa. Sinh trưởng gắn với phát triển, phát triển dựa trên sinh trưởng.', 'A stunted plant is slow to flower. Growth goes with development, and development is built on growth.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Sinh trưởng và phát triển là một.”** Chưa đúng. Sinh trưởng chỉ là to ra, nặng thêm. Phát triển rộng hơn, gồm sinh trưởng, cộng thêm tế bào phân hoá và cơ quan mới xuất hiện như hoa, quả, chân ếch.',
            '**“Growth and development are the same thing.”** Not quite. Growth is just getting bigger and heavier. Development is wider: it includes growth, plus cells differentiating and new organs appearing, like flowers, fruit or a frog\'s legs.') },
          { type: 'check', question: { id: 'c-develop', type: 'mcq', kind: 'explain',
            prompt: q('Việc nào cho thấy cây cam đang **phát triển**, chứ không chỉ sinh trưởng?', 'Which change shows an orange tree is **developing**, not just growing?'),
            options: [
              { text: q('Cây ra những bông hoa đầu tiên', 'It opens its very first flowers'), correct: true,
                feedback: q('Hoa là cơ quan mới do tế bào phân hoá tạo thành. Đó là dấu hiệu phát triển.', 'A flower is a new organ made by cells that have differentiated. That is a sign of development.') },
              { text: q('Thân cây to thêm và nặng hơn trước', 'Its trunk gets wider and heavier'),
                feedback: q('Thân to thêm chỉ là tăng kích thước, tức là sinh trưởng. Chưa có cơ quan mới nào.', 'A wider trunk is only an increase in size, which is growth. No new organ has appeared.') },
              { text: q('Lá cây rộng ra, dày và xanh hơn', 'Its leaves get larger, thicker, greener'),
                feedback: q('Lá đã có từ trước, nay chỉ to ra. Đó là sinh trưởng, chưa phải dấu hiệu phát triển rõ.', 'The leaves were already there and only got bigger. That is growth, not a clear sign of development.') }
            ],
            explain: q('To ra, nặng thêm là sinh trưởng. Có cơ quan mới, hình dạng mới là phát triển.', 'Bigger and heavier means growth. New organs and a new body shape mean development.') } },

          { type: 'chain', title: q('Cây lớn lên ở đâu?', 'Where does a plant grow?'), items: [
            { svg: picNail, alt: q('Cây xoài non và cây xoài vài năm sau. Ở cả hai cây, cái đinh vẫn cách mặt đất 1 m, nhưng thân cây sau to hơn.', 'The young mango tree and the same tree years later. On both, the nail is still 1 m above the ground, but the later trunk is thicker.'),
              text: q('Cây cao gấp đôi mà cái đinh vẫn ở 1 m. Vậy thân không dài ra đều ở mọi chỗ.', 'The tree doubled in height, yet the nail is still at 1 m. So the trunk does not stretch everywhere.') },
            { svg: picApical, alt: q('Cây đậu và rễ trong đất. Ba chỗ khoanh tròn màu cam: chồi đỉnh ở ngọn, chồi nách ở gốc lá, đỉnh rễ ở đầu rễ. Mũi tên chỉ ngọn và rễ dài ra.', 'A bean plant with its roots in the soil. Three orange circles: the apical bud at the top, an axillary bud where a leaf joins the stem, and the root tip. Arrows show the shoot and root getting longer.'),
              text: q('**Mô phân sinh** gồm tế bào chưa phân hoá, còn phân chia. **Mô phân sinh đỉnh** ở chồi, đỉnh rễ giúp cây dài ra.', 'A **meristem** is made of unspecialised cells that can still divide. The **apical meristem**, in buds and root tips, makes the plant longer.') },
            { svg: picLateral, alt: q('Lát cắt ngang thân cây: ngoài cùng là vỏ, rồi mạch rây, vòng mô phân sinh bên màu xanh, bên trong là mạch gỗ. Mũi tên xanh chỉ ra ngoài.', 'A cross-section of a stem: bark outside, then phloem, a green ring of lateral meristem, and xylem inside. Green arrows point outward.'),
              text: q('**Mô phân sinh bên** là một vòng nằm giữa mạch gỗ và mạch rây, làm thân, cành, rễ **to ra** theo chiều ngang.', 'The **lateral meristem** is a ring between the xylem and the phloem. It makes stems, branches and roots **wider**.') },
            { svg: picBamboo, alt: q('Hai thân tre: lúc non các lóng ngắn, lúc lớn các lóng dài hơn. Ngay trên mỗi mắt có dải vàng là mô phân sinh lóng.', 'Two bamboo stems: when young the internodes are short, when older they are longer. Just above each node a yellow band marks the intercalary meristem.'),
              text: q('Tre, lúa, mía (cây một lá mầm) có thêm **mô phân sinh lóng** ở các mắt, làm lóng dài ra.', 'Bamboo, rice and sugar cane (monocots) also have an **intercalary meristem** at the nodes, which lengthens each internode.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Cây lớn đều ở mọi chỗ, như kéo dãn sợi dây chun.”** Không phải vậy. Cây chỉ dài thêm ở các đỉnh có mô phân sinh. Vì thế cành thấp, cái đinh hay vết khắc trên thân không bị đẩy lên cao.',
            '**“A plant stretches evenly everywhere, like a rubber band.”** Not so. A plant gets longer only at the tips where its meristems are. That is why low branches, nails or carvings on a trunk are never lifted higher.') },
          { type: 'check', question: { id: 'c-root-tip', type: 'mcq', kind: 'predict',
            prompt: q('Nếu cắt bỏ phần đỉnh của một rễ cây đậu non thì rễ đó sẽ ra sao?', 'If you cut off the tip of a young bean root, what happens to that root?'),
            options: [
              { text: q('Ngừng dài ra, vì mất mô phân sinh đỉnh', 'It stops getting longer: no apical meristem'), correct: true,
                feedback: q('Đỉnh rễ chứa mô phân sinh đỉnh, nơi tế bào phân chia làm rễ dài ra. Mất đỉnh thì rễ đó không dài thêm.', 'The root tip holds the apical meristem, where cells divide to lengthen the root. Without it, that root stops lengthening.') },
              { text: q('Vẫn dài ra đều, vì cả rễ đều dài ra được', 'It still lengthens: the whole root can grow'),
                feedback: q('Rễ không dài ra đều ở mọi chỗ. Giống cái đinh trên thân xoài, chỉ đỉnh mới làm rễ dài thêm.', 'A root does not lengthen everywhere. Like the nail in the mango trunk, only the tip makes it longer.') },
              { text: q('To ra gấp đôi để bù cho phần mất', 'It gets twice as wide to make up for it'),
                feedback: q('Rễ to ra nhờ mô phân sinh bên, một việc khác hẳn. Cắt đỉnh không làm rễ to gấp đôi.', 'A root gets wider through the lateral meristem, which is a different job. Cutting the tip does not double its width.') }
            ],
            explain: q('Dài ra nhờ mô phân sinh đỉnh, to ra nhờ mô phân sinh bên.', 'Longer thanks to the apical meristem, wider thanks to the lateral meristem.') } },

          { type: 'chain', title: q('Các giai đoạn ở động vật', 'Stages in animals'), items: [
            { svg: picButterfly, alt: q('Vòng đời bướm theo chiều kim đồng hồ: trứng trên lá, ấu trùng là con sâu, nhộng treo trên cành, bướm trưởng thành, rồi lại trứng.', 'The butterfly life cycle, clockwise: an egg on a leaf, the larva (a caterpillar), the pupa hanging from a twig, the adult butterfly, then eggs again.'),
              text: q('Bướm qua bốn giai đoạn: trứng, ấu trùng (sâu), nhộng, bướm trưởng thành. Sâu khác hẳn bướm về hình dạng và cách sống.', 'A butterfly goes through four stages: egg, larva (caterpillar), pupa, adult. The caterpillar looks and lives completely differently from the butterfly.') },
            { svg: picFrog, alt: q('Vòng đời ếch theo chiều kim đồng hồ: trứng đã thụ tinh, nòng nọc có đuôi, ếch con có chân và đuôi ngắn, ếch trưởng thành.', 'The frog life cycle, clockwise: fertilised eggs, a tadpole with a tail, a froglet with legs and a short tail, the adult frog.'),
              text: q('Trứng ếch thụ tinh nở thành nòng nọc (ấu trùng) có đuôi, sống dưới nước. Nòng nọc mọc chân, mất đuôi thành ếch.', 'Frog: fertilised eggs hatch into tadpoles (larvae) with tails that live in water. The tadpole grows legs, loses its tail and becomes a frog.') },
            { svg: picHuman, alt: q('Bốn người cao dần: em bé, trẻ nhỏ, thiếu niên, người lớn. Hình dạng giống nhau, chỉ khác kích thước và tỉ lệ đầu.', 'Four people of increasing height: baby, child, teenager, adult. The body plan is the same; only the size and head proportion change.'),
              text: q('Ở người và gà, con non đã gần giống con trưởng thành, chủ yếu chỉ lớn lên về kích thước.', 'In humans and chickens, the young already look much like the adults; they mainly grow in size.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Con non luôn giống con trưởng thành, chỉ nhỏ hơn.”** Đúng với gà, chó, người, nhưng sai với bướm, muỗi, ếch. Con sâu không giống con bướm, nòng nọc không giống con ếch.',
            '**“The young always look like the adults, only smaller.”** True for chickens, dogs and people, but wrong for butterflies, mosquitoes and frogs. A caterpillar does not look like a butterfly, and a tadpole does not look like a frog.') },

          { type: 'chain', title: q('Nhân tố ảnh hưởng', 'What affects growth'), items: [
            { svg: picFish, alt: q('Đồ thị mức sinh trưởng của cá rô phi theo nhiệt độ: bằng 0 ở 5,6 °C và 42 °C, cao nhất ở 30 °C, khoảng thuận lợi từ 23 đến 37 °C tô màu xanh.', 'Graph of tilapia growth against temperature: zero at 5.6 °C and 42 °C, highest at 30 °C, with the favourable range 23 to 37 °C shaded green.'),
              text: q('Cá rô phi lớn nhanh nhất ở 30 °C, gọi là **nhiệt độ cực thuận**. Dưới 5,6 °C hay trên 42 °C, cá chết.', 'Tilapia grow fastest at 30 °C, the **optimum temperature**. Below 5.6 °C or above 42 °C, they die.') },
            { svg: picTemp, alt: q('Hai chậu đậu sau 3 tuần: chậu để lạnh cây nhỏ, thấp; chậu ấm vừa cây cao, nhiều lá, đã ra hoa.', 'Two bean pots after 3 weeks. The cold pot: a small, short plant. The mild pot: a tall leafy plant that has flowered.'),
              text: q('Cùng 3 tuần, cây để chỗ lạnh lớn chậm hơn hẳn cây để chỗ ấm vừa.', 'Over the same 3 weeks, the plant kept in the cold grows much more slowly than the one kept mild.') },
            { svg: picWater, alt: q('Ba chậu đậu sau 3 tuần: thiếu nước thì cây héo rũ; vừa đủ thì cây cao, ra hoa; ngập úng thì cây thấp, lá vàng.', 'Three bean pots after 3 weeks: too little water, the plant wilts; just right, it is tall and flowering; flooded, it is short with yellow leaves.'),
              text: q('Nước tham gia trao đổi chất. Thiếu nước cây héo, nhưng ngập úng thì rễ thiếu oxygen, cây cũng chậm lớn.', 'Water takes part in metabolism. Too little and the plant wilts, but when flooded the roots lack oxygen and growth slows too.') },
            { svg: picLight, alt: q('Hai chậu đậu sau 3 tuần: chậu thiếu sáng thân dài nhưng mảnh, lá nhỏ và nhạt màu; chậu đủ sáng cây xanh, khoẻ, ra hoa.', 'Two bean pots after 3 weeks. Too dim: a long but thin stem with small pale leaves. Enough light: a green, sturdy plant with flowers.'),
              text: q('Thiếu sáng, cây vươn dài nhưng thân mảnh, lá nhạt màu. Đủ sáng, cây xanh khoẻ và ra hoa.', 'In dim light a plant stretches but stays thin and pale. With enough light, it stays sturdy, green and flowers.') },
            { svg: picNutrient, alt: q('Ba chậu đậu: không bón phân thì cây nhỏ, lá vàng; bón vừa đủ thì cây cao, ra hoa; bón quá nhiều thì lá cháy, cây nhỏ.', 'Three bean pots: no fertiliser, a small plant with yellow leaves; just enough, a tall plant with flowers; too much, scorched leaves and a small plant.'),
              text: q('Thiếu chất dinh dưỡng, nhất là nitrogen, cây chậm lớn. Thừa chất dinh dưỡng cũng có hại.', 'Without enough nutrients, especially nitrogen, a plant grows slowly. Too many nutrients also do harm.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Càng nhiều nước, phân, nắng thì cây càng lớn.”** Sai. Mỗi nhân tố có một mức thích hợp. Quá ít hay quá nhiều đều làm sinh trưởng chậm lại, như con đã thấy ở vườn ươm.',
            '**“The more water, fertiliser and sun, the faster a plant grows.”** Wrong. Each factor has a right level. Too little or too much both slow growth, as you saw in the nursery.') },

          { type: 'chain', title: q('Ứng dụng vào thực tiễn', 'Putting it to use'), items: [
            { svg: picFarm, alt: q('Bên trái: nhà kính có đèn chiếu sáng, bên trong trồng các luống cây. Bên phải: rơm phủ quanh gốc một cây non giữa trời rét.', 'Left: a greenhouse with lamps and rows of plants. Right: straw piled round the base of a young tree in the cold.'),
              text: q('Nhà nông chủ động điều khiển môi trường: nhà kính, chiếu sáng nhân tạo, tưới và bón phân hợp lí, ủ rơm chống rét.', 'Farmers control the surroundings: greenhouses, artificial lighting, sensible watering and fertilising, straw against the cold.') },
            { svg: picHormone, alt: q('Bên trái: cây quất trong chậu có rất nhiều quả. Bên phải: ba củ tỏi không nảy mầm.', 'Left: a potted kumquat tree with lots of fruit. Right: three garlic bulbs that have not sprouted.'),
              text: q('Chất kích thích nhân tạo giúp cây ra hoa, tạo quả. Chất ức chế giữ tỏi, hành, khoai không nảy mầm khi bảo quản.', 'Artificial stimulants help plants flower and fruit. Inhibitors stop garlic, onions and potatoes sprouting in storage.') },
            { svg: picCoop, alt: q('Chuồng gà sạch có đèn sưởi ấm, gà mẹ, hai gà con, máng thức ăn có thóc.', 'A clean hen house with a warming lamp, a hen, two chicks and a feeder with grain.'),
              text: q('Trong chăn nuôi, cho ăn đủ chất, giữ chuồng sạch, chống nóng và chống rét giúp vật nuôi lớn nhanh, khoẻ.', 'In animal farming: enough good food, a clean pen, and protection from heat and cold help animals grow fast and healthy.') },
            { svg: picMosquito, alt: q('Vòng đời muỗi gồm trứng, bọ gậy, cung quăng, muỗi. Dấu chéo đỏ cắt mũi tên từ bọ gậy sang cung quăng. Bên phải là chum nước đang đổ đi.', 'The mosquito life cycle: eggs, wriggler, tumbler, mosquito. A red cross cuts the arrow from wriggler to tumbler. Right: a jar of water being emptied.'),
              text: q('Trứng, bọ gậy, cung quăng của muỗi sống trong nước đọng. Đổ nước đọng, diệt bọ gậy là cắt đứt vòng đời muỗi.', 'Mosquito eggs, wrigglers and tumblers live in still water. Emptying still water and killing wrigglers breaks the mosquito life cycle.') }
          ] },
          { type: 'check', question: { id: 'c-mosquito', type: 'mcq', kind: 'real-world',
            prompt: q('Muỗi có bốn giai đoạn. Diệt ở giai đoạn nào thì dễ và hiệu quả nhất?', 'A mosquito has four stages. At which stage is it easiest and most effective to kill it?'),
            options: [
              { text: q('Bọ gậy, vì chúng tập trung ở nước đọng', 'Wrigglers: they gather in still water'), correct: true,
                feedback: q('Bọ gậy không bay được, chỉ sống trong nước đọng. Đổ nước, thả cá ăn bọ gậy là diệt được cả đàn.', 'Wrigglers cannot fly and live only in still water. Emptying it, or keeping fish that eat them, kills a whole batch.') },
              { text: q('Muỗi trưởng thành, vì chúng đốt người', 'Adult mosquitoes, because they bite'),
                feedback: q('Muỗi trưởng thành bay khắp nơi, rất khó diệt hết. Diệt ở giai đoạn trong nước dễ hơn nhiều.', 'Adult mosquitoes fly everywhere and are hard to wipe out. The water stages are far easier to target.') },
              { text: q('Giai đoạn nào cũng khó diệt như nhau', 'Every stage is equally hard to kill'),
                feedback: q('Không như nhau. Ba giai đoạn đầu chỉ sống trong vũng nước nhỏ nên dễ tiêu diệt nhất.', 'Not equal. The first three stages are trapped in small pools of water, so they are the easiest to reach.') }
            ],
            explain: q('Hiểu vòng đời sinh vật gây hại, ta chọn được giai đoạn dễ xử lí nhất để phòng trừ.', 'Knowing a pest\'s life cycle lets us pick the stage that is easiest to tackle.') } },
          { type: 'callout', kind: 'model', text: q('Vườn ươm là **mô hình**, nên số cm và phần trăm chỉ để minh hoạ. Cây thật còn tuỳ giống cây, đất và phân bón. Điều cần nhớ là mỗi nhân tố đều tốt nhất ở mức vừa phải.',
            'The nursery is a **model**. The centimetres and percentages are only illustrations. Real plants also depend on the variety, the soil and the fertiliser. What to remember: each factor works best at a moderate level.') },
          { type: 'callout', kind: 'warning', text: q('Cắt chai nhựa làm chậu thì nhờ bố mẹ cầm dao, kéo. Nước ấm ngâm hạt (35–40 °C) để bố mẹ pha, không dùng nước sôi. Rửa tay sau khi làm đất.',
            'Ask a parent to use the knife or scissors when cutting a plastic bottle into a pot. Let a parent make the warm water for soaking seeds (35–40 °C), never boiling water. Wash your hands after handling soil.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: q('Sơ đồ: ở trên là sinh trưởng và phát triển. Hai ô: sinh trưởng (cây to ra, nặng thêm) và phát triển (có cơ quan mới như hoa). Ô mô phân sinh: đỉnh làm cây dài ra, bên làm cây to ra. Ô vòng đời bướm. Ô ứng dụng: nhà kính, diệt bọ gậy. Ô nhân tố: nhiệt độ, ánh sáng, nước, dinh dưỡng.',
            'Map: at the top, growth and development. Two boxes: growth (bigger, heavier) and development (new organs such as flowers). Meristems box: apical makes the plant longer, lateral makes it wider. A butterfly life cycle. Uses: greenhouse, killing wrigglers. Factors: temperature, light, water, nutrients.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picDays, alt: q('Cây đậu cao dần qua các ngày: 2, 5, 9, 13 cm.', 'A bean plant getting taller day by day: 2, 5, 9, 13 cm.'),
            text: q('Sinh trưởng là tăng kích thước và khối lượng cơ thể.', 'Growth is the body increasing in size and mass.') },
          { svg: picDevelop, alt: q('Hạt nảy mầm, cây con, cây ra hoa, cây tạo quả.', 'A sprouting seed, a seedling, a flowering plant, a plant with pods.'),
            text: q('Phát triển gồm sinh trưởng, phân hoá tế bào, phát sinh hình thái.', 'Development is growth plus cell differentiation and new organs and shape.') },
          { svg: picMeristems, alt: q('Bên trái: cây có mô phân sinh ở ngọn và đỉnh rễ, mũi tên chỉ dài ra. Bên phải: lát cắt thân có vòng mô phân sinh bên, mũi tên chỉ to ra.', 'Left: a plant with meristems at the shoot tip and root tip, arrows showing it gets longer. Right: a stem section with the lateral meristem ring, arrows showing it gets wider.'),
            text: q('Mô phân sinh đỉnh làm cây dài ra, bên làm cây to ra.', 'Apical meristem: the plant gets longer. Lateral meristem: it gets wider.') },
          { svg: picButterfly, alt: q('Vòng đời bướm: trứng, sâu, nhộng, bướm.', 'Butterfly life cycle: egg, caterpillar, pupa, butterfly.'),
            text: q('Vòng đời bướm: trứng, ấu trùng, nhộng, bướm; sâu khác hẳn bướm.', 'Butterfly: egg, larva, pupa, adult; the caterpillar looks nothing like the butterfly.') },
          { svg: picWater, alt: q('Ba chậu: thiếu nước, vừa đủ, ngập úng; chỉ chậu vừa đủ lớn tốt.', 'Three pots: too little water, just right, flooded; only the middle one grows well.'),
            text: q('Nhiệt độ, ánh sáng, nước, dinh dưỡng đều có mức vừa phải tốt nhất.', 'Temperature, light, water and nutrients each work best at a moderate level.') },
          { svg: picMosquito, alt: q('Vòng đời muỗi bị cắt ở giai đoạn bọ gậy, kèm hình đổ chum nước đọng.', 'The mosquito life cycle cut at the wriggler stage; a jar of still water being emptied.'),
            text: q('Ứng dụng: điều khiển môi trường, dùng chất kích thích, diệt bọ gậy.', 'Uses: controlling the surroundings, using growth regulators, killing wrigglers.') }
        ],
        links: [
          { lesson: 'b7-photosynthesis', note: q('Cây lớn được là nhờ chất hữu cơ do quang hợp tạo ra. Vì vậy thiếu ánh sáng hay thiếu nước, quang hợp giảm, cây chậm sinh trưởng.', 'A plant grows on the organic matter made by photosynthesis. So with too little light or water, photosynthesis drops and the plant grows more slowly.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-grow-or-develop', type: 'classify', kind: 'explain',
            prompt: q('Mỗi biến đổi sau chỉ là sinh trưởng, hay đã có dấu hiệu phát triển?', 'Is each change only growth, or does it show development?'),
            buckets: [
              { id: 'growth', label: q('Chỉ là sinh trưởng (to ra, nặng thêm)', 'Only growth (bigger, heavier)') },
              { id: 'develop', label: q('Có phát triển (cơ quan, hình dạng mới)', 'Development (new organs or shape)') }
            ],
            items: [
              { text: q('Cây đậu cao từ 5 cm lên 13 cm', 'A bean plant grows from 5 cm to 13 cm'), bucket: 'growth',
                feedback: q('Cây chỉ cao thêm, chưa có cơ quan mới. Đó là sinh trưởng.', 'It only got taller; no new organ appeared. That is growth.') },
              { text: q('Lợn con nặng thêm vài cân', 'A piglet gains a few kilograms'), bucket: 'growth',
                feedback: q('Tăng khối lượng là sinh trưởng. Hình dạng lợn con vẫn như cũ.', 'Gaining mass is growth. The piglet\'s shape stays the same.') },
              { text: q('Thân cây gỗ to thêm mỗi năm', 'A tree trunk gets wider every year'), bucket: 'growth',
                feedback: q('Mô phân sinh bên làm thân to ra theo chiều ngang. Đó là tăng kích thước.', 'The lateral meristem widens the trunk. That is an increase in size.') },
              { text: q('Cây cam ra những bông hoa đầu tiên', 'An orange tree opens its first flowers'), bucket: 'develop',
                feedback: q('Hoa là cơ quan mới, do tế bào phân hoá tạo ra.', 'Flowers are new organs made by differentiated cells.') },
              { text: q('Nòng nọc mọc chân, mất đuôi', 'A tadpole grows legs and loses its tail'), bucket: 'develop',
                feedback: q('Hình dạng cơ thể thay đổi, có cơ quan mới là chân. Đó là phát triển.', 'The body shape changes and new organs, the legs, appear. That is development.') },
              { text: q('Con sâu hoá thành nhộng', 'A caterpillar turns into a pupa'), bucket: 'develop',
                feedback: q('Sâu chuyển sang giai đoạn mới với hình dạng khác hẳn. Đó là phát triển.', 'The caterpillar moves to a new stage with a completely different shape. That is development.') }
            ],
            explain: q('Chỉ to ra, nặng thêm là sinh trưởng. Có cơ quan mới hoặc đổi hình dạng là phát triển (bao gồm cả sinh trưởng).', 'Only bigger and heavier means growth. New organs or a new shape mean development, which includes growth.') },

          { id: 'p-frog-order', type: 'order', kind: 'explain',
            prompt: q('Xếp các giai đoạn trong vòng đời của ếch theo đúng thứ tự.', 'Put the stages of a frog\'s life cycle in order.'),
            items: [
              { text: q('Trứng đã thụ tinh', 'Fertilised eggs') },
              { text: q('Nòng nọc có đuôi, sống dưới nước', 'Tadpole with a tail, living in water') },
              { text: q('Ếch con có chân, đuôi ngắn dần', 'Froglet with legs and a shrinking tail') },
              { text: q('Ếch trưởng thành', 'Adult frog') }
            ],
            wrongFeedback: q('Vòng đời bắt đầu từ trứng. Nòng nọc phải mọc chân rồi mới thành ếch con, sau đó mất hẳn đuôi.', 'The cycle starts from eggs. The tadpole has to grow legs to become a froglet, then loses its tail completely.'),
            explain: q('Ếch đổi hình dạng rất nhiều: từ nòng nọc bơi bằng đuôi thành ếch nhảy bằng chân.', 'A frog changes shape a lot: from a tadpole that swims with its tail to a frog that jumps on its legs.') },

          { id: 'p-even-growth', type: 'mcq', kind: 'find-error',
            prompt: q('Lan nói: “Cây lớn đều ở mọi chỗ, nên vài năm nữa chiếc xích đu buộc ở cành thấp sẽ lên cao hơn.” Lan sai ở đâu?', 'Lan says: “A tree grows evenly everywhere, so in a few years the swing tied to a low branch will be lifted higher.” Where is Lan wrong?'),
            options: [
              { text: q('Thân chỉ dài ở ngọn, cành thấp giữ nguyên', 'Stems grow only at the tip; low branches stay'), correct: true,
                feedback: q('Mô phân sinh đỉnh ở ngọn làm cây cao thêm. Phần thân bên dưới chỉ to ra nên cành thấp vẫn ở chỗ cũ.', 'The apical meristem at the top makes the tree taller. The trunk below only gets wider, so the low branch stays where it is.') },
              { text: q('Lan đúng, mọi cành đều cao lên đều nhau', 'Lan is right: every branch rises evenly'),
                feedback: q('Con nhớ lại cái đinh trên thân xoài, cây cao gấp đôi mà đinh vẫn ở 1 m.', 'Remember the nail in the mango tree: the tree doubled in height but the nail stayed at 1 m.') },
              { text: q('Cây lớn ở gốc nên đẩy cành thấp xuống dưới', 'Trees grow at the base, pushing low branches down'),
                feedback: q('Cây không mọc thêm ở gốc rồi đẩy cành xuống. Cành thấp giữ nguyên độ cao.', 'A tree does not add length at the base and push branches down. Low branches keep their height.') },
              { text: q('Cây chỉ to ra, không bao giờ cao thêm', 'Trees only get wider, never taller'),
                feedback: q('Cây vẫn cao thêm, nhưng chỉ ở phần ngọn, nhờ mô phân sinh đỉnh.', 'Trees do get taller, but only at the top, thanks to the apical meristem.') }
            ],
            explain: q('Cây dài ra ở các đỉnh (ngọn, rễ) và to ra ở thân, cành. Vật gắn ở thân không bị nâng lên.', 'Plants lengthen at their tips (shoot and root) and widen along stems and branches. Things fixed to the trunk are not lifted.') },

          /* Added 11/12/2026 (Tự soạn theo nội dung bài, nguồn mở đợt 3 nhóm G; words and pictures our own) */
          { id: 'b7-gro-whatif-bamboo-mark', type: 'mcq', kind: 'what-if',
            prompt: q('Cái đinh trên thân xoài không bị đẩy lên. Nếu vẽ một vạch sơn giữa một lóng tre non, vài tuần sau (minh hoạ) vạch ấy cách mắt dưới thế nào?', 'The nail on a mango trunk stays at the same height. If you paint a mark midway along a young bamboo internode, how far is it from the lower node weeks later (illustrative)?'),
            figure: { svg: picBambooMark, alt: q('Lóng tre non lúc mới sơn vạch đỏ ở giữa bên trái, và khung nét đứt có dấu hỏi về khoảng cách sau vài tuần bên phải (minh hoạ).', 'A young bamboo internode freshly marked with red paint on the left, and a dashed box with a question mark for its distance weeks later on the right (illustrative).') },
            options: [
              { text: q('Xa hơn, vì mô phân sinh lóng trên mắt làm lóng dài ra', 'Farther away, because intercalary meristem above the node lengthens the internode'), correct: true,
                feedback: q('Đúng. Ở cây tre có mô phân sinh lóng nằm ngay trên mỗi mắt; khi lóng non dài ra từ phía trên mắt dưới, vạch sơn bị đẩy xa mắt dưới hơn.', 'Right. Bamboo has intercalary meristem right above each node; as the young internode lengthens above the lower node, the paint mark moves farther from it.') },
              { text: q('Vẫn y nguyên khoảng cách cũ, giống cái đinh trên thân xoài', 'Still at the exact same distance, just like the nail driven into the mango trunk'),
                feedback: q('Thân xoài không có mô phân sinh lóng nên cái đinh đứng yên, còn tre có mô phân sinh lóng ngay trên mỗi mắt giúp lóng non tiếp tục dài ra.', 'Mango trunks lack intercalary meristem so the nail stays put, whereas bamboo has meristem above each node that lengthens young internodes.') },
              { text: q('Xa hơn, vì cả thân tre dài ra đều ở mọi vị trí trên thân', 'Farther away, because the entire bamboo stem stretches evenly along all its parts'),
                feedback: q('Cây tre không dài ra đều ở mọi chỗ như dây chun; mỗi lóng chỉ dài ra nhờ vùng mô phân sinh lóng nằm ngay phía trên mỗi mắt.', 'Bamboo does not stretch evenly like a rubber band; each internode lengthens specifically at the intercalary meristem just above its node.') }
            ],
            explain: q('Khác với cây xoài, cây tre có mô phân sinh lóng nằm ngay trên mỗi mắt, nên khi lóng còn non đang dài ra, vạch sơn giữa lóng sẽ cách xa mắt dưới hơn.', 'Unlike mango trees, bamboo has intercalary meristem just above each node, so while a young internode grows, a mark on it moves farther above the lower node.') },

          { id: 'p-cut-tip', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu ngắt bỏ chồi ngọn của một cây đậu thì sao?', 'What happens if you pinch off the top bud of a bean plant?'),
            options: [
              { text: q('Thân chính thôi cao, chồi nách mọc ra cành', 'Main stem stops rising; side buds branch'), correct: true,
                feedback: q('Mất mô phân sinh ở chồi ngọn thì thân chính không cao thêm. Chồi nách cũng có mô phân sinh đỉnh nên mọc thành cành.', 'Without the meristem in the top bud, the main stem stops getting taller. Axillary buds also have apical meristem, so they grow into branches.') },
              { text: q('Cây chết ngay, vì mất phần quan trọng nhất', 'The plant dies at once, having lost its key part'),
                feedback: q('Cây không chết. Lá vẫn quang hợp, rễ vẫn hút nước, chồi nách vẫn mọc tiếp.', 'The plant does not die. The leaves still make food, the roots still take up water, and the side buds keep growing.') },
              { text: q('Thân vẫn cao đều như cũ, vì cả thân cùng lớn', 'The stem keeps rising: the whole stem grows'),
                feedback: q('Thân không dài ra ở mọi chỗ. Mất chồi ngọn là mất chỗ làm thân chính dài ra.', 'A stem does not lengthen everywhere. Losing the top bud means losing the place that lengthens the main stem.') },
              { text: q('Rễ thôi dài ra, vì ngọn và rễ đi liền nhau', 'Roots stop too, since tip and root are linked'),
                feedback: q('Đỉnh rễ có mô phân sinh riêng, nên rễ vẫn dài ra bình thường.', 'The root tip has its own meristem, so the roots keep lengthening normally.') }
            ],
            explain: q('Ngắt ngọn là cách nhà vườn dùng để cây thấp lại, đâm nhiều cành, như với cây chè, cây đậu.', 'Pinching off the top is how growers keep plants low and bushy, as with tea or beans.') },

          { id: 'p-flood', type: 'mcq', kind: 'predict',
            prompt: q('Nam nghĩ ngày nào cũng tưới thật đẫm thì cây đậu lớn nhanh nhất. Ở vườn ươm, chọn “Ngập úng” thì cây ra sao?', 'Nam thinks soaking the bean plant every day makes it grow fastest. In the nursery, what happens when you choose “Flooded”?'),
            options: [
              { text: q('Lớn chậm, lá vàng vì rễ bị thiếu oxygen', 'Slow growth and yellow leaves: roots lack oxygen'), correct: true,
                feedback: q('Đất ngập nước thì không còn không khí, rễ không hô hấp được, cây chậm lớn và vàng lá.', 'Flooded soil has no air left, so the roots cannot respire and the plant slows down and yellows.') },
              { text: q('Lớn nhanh nhất, vì cây được uống thoả thích', 'Fastest growth, because the plant drinks all it wants'),
                feedback: q('Nước cần nhưng có giới hạn. Ở vườn ươm, mức sinh trưởng khi ngập úng chỉ còn 30 %.', 'Water is needed, but within limits. In the nursery, flooding cuts the growth rate to 30 %.') },
              { text: q('Như mức vừa đủ, vì nước thừa tự chảy đi', 'Same as just right: extra water drains away'),
                feedback: q('Khi đã ngập úng, nước không kịp thoát. Rễ ngâm lâu trong nước sẽ thiếu oxygen.', 'When the pot is flooded, the water cannot drain fast enough. Roots soaking for long lack oxygen.') }
            ],
            explain: q('Mỗi nhân tố có một mức thích hợp. Nhiều quá cũng có hại như ít quá.', 'Each factor has a right level. Too much harms as well as too little.') },

          { id: 'p-tilapia', type: 'mcq', kind: 'explain',
            prompt: q('Theo đồ thị, nuôi cá rô phi ở nhiệt độ nước nào thì cá lớn nhanh nhất?', 'From the graph, at what water temperature do tilapia grow fastest?'),
            figure: { svg: picFish, alt: q('Đồ thị mức sinh trưởng của cá rô phi theo nhiệt độ, cao nhất ở 30 °C.', 'Graph of tilapia growth against temperature, highest at 30 °C.') },
            options: [
              { text: q('Khoảng 30 °C', 'About 30 °C'), correct: true,
                feedback: q('Đỉnh đồ thị ở 30 °C, đó là nhiệt độ cực thuận của cá rô phi.', 'The peak of the graph is at 30 °C, the optimum temperature for tilapia.') },
              { text: q('Khoảng 40 °C', 'About 40 °C'),
                feedback: q('Ở 40 °C đồ thị đã tụt gần sát 0, sắp tới điểm gây chết 42 °C.', 'At 40 °C the curve has dropped close to 0, near the lethal point of 42 °C.') },
              { text: q('Khoảng 10 °C', 'About 10 °C'),
                feedback: q('Ở 10 °C cá lớn rất chậm, đồ thị còn ở rất thấp.', 'At 10 °C the fish grow very slowly; the curve is still very low.') },
              { text: q('Ở đâu cũng vậy', 'It makes no difference'),
                feedback: q('Đồ thị lên xuống rõ ràng, nên nhiệt độ ảnh hưởng nhiều tới sinh trưởng.', 'The curve clearly rises and falls, so temperature strongly affects growth.') }
            ],
            explain: q('Mỗi loài có khoảng nhiệt độ thuận lợi và một nhiệt độ cực thuận. Xa mức đó thì sinh trưởng chậm lại.', 'Each species has a favourable temperature range and an optimum. Further from it, growth slows.') },

          { id: 'p-rate', type: 'numeric', kind: 'compute',
            prompt: q('Cây đậu cao 5 cm vào ngày 3 và 13 cm vào ngày 7. Trung bình mỗi ngày cây cao thêm bao nhiêu xăng-ti-mét?', 'The bean plant is 5 cm tall on day 3 and 13 cm on day 7. On average, how many centimetres does it grow each day?'),
            figure: { svg: picDays, alt: q('Bốn chậu đậu: ngày 1 cao 2 cm, ngày 3 cao 5 cm, ngày 5 cao 9 cm, ngày 7 cao 13 cm.', 'Four bean pots: 2 cm on day 1, 5 cm on day 3, 9 cm on day 5, 13 cm on day 7.') },
            answer: 2, tolerance: 0.01, unit: q('cm mỗi ngày', 'cm per day'),
            commonErrors: [
              { value: 8, feedback: q('8 cm là cây cao thêm trong cả 4 ngày. Con cần chia cho số ngày.', '8 cm is the growth over all 4 days. Divide by the number of days.') },
              { value: 1.6, feedback: q('Từ ngày 3 đến ngày 7 chỉ có 4 ngày trôi qua, không phải 5.', 'From day 3 to day 7 only 4 days pass, not 5.') }
            ],
            hint: q('Cây cao thêm bao nhiêu cm? Có bao nhiêu ngày trôi qua?', 'How many cm did it grow? How many days passed?'),
            wrongFeedback: q('Lấy (13 − 5) chia cho (7 − 3).', 'Work out (13 − 5) divided by (7 − 3).'),
            explain: q('(13 − 5) : (7 − 3) = 8 : 4 = 2 cm mỗi ngày. Đo chiều cao mỗi ngày là cách theo dõi sinh trưởng.', '(13 − 5) ÷ (7 − 3) = 8 ÷ 4 = 2 cm a day. Measuring height every day is a way to track growth.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Hiểu sinh trưởng và phát triển giúp nhà nông được mùa, người chăn nuôi có vật nuôi khoẻ, và giúp cả nhà phòng muỗi.', 'Understanding growth and development helps farmers get good harvests, keeps farm animals healthy, and helps the whole family fight mosquitoes.'),
        figure: { svg: picFarm, alt: q('Nhà kính có đèn chiếu sáng; rơm ủ quanh gốc cây non giữa trời rét.', 'A greenhouse with lamps; straw round the base of a young tree in the cold.') },
        questions: [
          { id: 'a-still-water', type: 'mcq', kind: 'real-world',
            prompt: q('Vì sao ở nhà nên đậy kín chum vại, đổ nước đọng trong lốp xe, chai lọ, chậu cảnh?', 'Why should we cover water jars at home and empty still water from old tyres, bottles and plant saucers?'),
            options: [
              { text: q('Để muỗi không có nơi đẻ trứng, nuôi bọ gậy', 'So mosquitoes cannot lay eggs or raise wrigglers'), correct: true,
                feedback: q('Trứng, bọ gậy, cung quăng đều cần nước đọng. Không có nước đọng là vòng đời muỗi bị cắt đứt.', 'Eggs, wrigglers and tumblers all need still water. No still water, and the mosquito life cycle is broken.') },
              { text: q('Để muỗi trưởng thành không còn nguồn nước uống', 'So adult mosquitoes have no water left to drink'),
                feedback: q('Muỗi trưởng thành không cần chum vại để sống. Nước đọng là nơi muỗi đẻ trứng và nuôi bọ gậy.', 'Adult mosquitoes do not need jars to survive. Still water is where they lay eggs and where wrigglers live.') },
              { text: q('Để nước đọng khỏi bốc hơi làm nhà ẩm thấp', 'So standing water does not make the house damp'),
                feedback: q('Lí do chính không phải độ ẩm. Nước đọng là chỗ sinh sôi của muỗi.', 'Dampness is not the main reason. Still water is where mosquitoes breed.') }
            ],
            explain: q('Phòng muỗi hiệu quả nhất là cắt đứt giai đoạn sống trong nước của chúng.', 'The best way to fight mosquitoes is to cut off the stages that live in water.') },

          { id: 'a-forest', type: 'mcq', kind: 'connect',
            figure: {
              svg: '<svg viewBox="0 0 400 356" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="356" rx="16" fill="#f8fafc"/>' +
                '<rect x="14" y="14" width="372" height="68" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
                T(200, 45, 'Lúc non: trồng dày', 'Young: planted close', { size: 22, weight: 700, fill: '#d97706' }) +
                KL.svg.arrow(200, 86, 200, 108, '#15803d', 4) +
                '<rect x="14" y="112" width="372" height="68" rx="14" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>' +
                T(200, 143, 'Quang hợp tạo chất gỗ', 'Photosynthesis builds wood', { size: 22, weight: 700, fill: '#15803d' }) +
                KL.svg.arrow(200, 184, 200, 206, '#0369a1', 4) +
                '<rect x="14" y="210" width="372" height="68" rx="14" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' +
                T(200, 241, 'Khi đủ cao: tỉa thưa', 'Tall enough: thinned', { size: 22, weight: 700, fill: '#0369a1' }) +
                T(200, 316, 'Cây lớn nhờ nắng và quang hợp', 'Trees grow on light and photosynthesis', { size: 22, weight: 700, fill: '#1e293b' }) +
                '</svg>',
              alt: q('Sơ đồ nối bài Quang hợp và Sinh trưởng: lúc non cây được trồng dày, cây quang hợp tạo chất gỗ, khi đủ cao thì được tỉa thưa.', 'Bridge diagram linking Photosynthesis and Growth: young trees are planted close, they photosynthesise to build wood, and once tall enough they are thinned.')
            },
            prompt: q('Người trồng rừng để cây non mọc dày, khi cây đủ cao mới tỉa bớt. Vì sao?', 'Foresters plant young trees close together and thin them out once they are tall enough. Why?'),
            options: [
              { text: q('Mọc dày thì cây vươn cao, tỉa thưa để thân to ra', 'Crowded trees grow tall; thinning lets them widen'), correct: true,
                feedback: q('Mọc dày, cây tranh nhau ánh sáng nên vươn cao, thân thẳng. Tỉa bớt, mỗi cây đủ sáng, đủ chất nên thân to ra.', 'Crowded, the trees compete for light, so they grow tall and straight. Once thinned, each tree gets enough light and nutrients, so the trunk widens.') },
              { text: q('Trồng dày để cây che nhau, đỡ phải tưới', 'Planting close saves watering by shading'),
                feedback: q('Mục đích chính không phải đỡ tưới, mà là điều khiển cây cao lên trước, to ra sau.', 'The main aim is not saving water but making the trees grow tall first and wide later.') },
              { text: q('Mọc dày để thân to ra, tỉa thưa để cây cao thêm lên', 'Crowding widens trunks; thinning makes them taller'),
                feedback: q('Ngược rồi. Khi cây mọc dày bị thiếu sáng thì thân vươn lên để đón ánh sáng, còn khi thưa thì khác.', 'That is backwards. Crowded trees lack light so they stretch upward to reach it, whereas thinning does the opposite.') }
            ],
            explain: q('Con người điều khiển ánh sáng, khoảng cách để cây sinh trưởng theo ý muốn.', 'People control light and spacing to steer how trees grow.') },

          { id: 'a-garlic', type: 'mcq', kind: 'real-world',
            prompt: q('Tỏi, hành để lâu hay nảy mầm, nhanh hỏng. Người ta có thể dùng chất nào để bảo quản chúng lâu hơn?', 'Stored garlic and onions often sprout and spoil. What kind of substance can keep them longer?'),
            options: [
              { text: q('Chất ức chế sinh trưởng', 'A growth inhibitor'), correct: true,
                feedback: q('Chất ức chế kìm hãm hạt và củ nảy mầm, nên tỏi, hành để được lâu.', 'Inhibitors hold back the sprouting of seeds and bulbs, so garlic and onions keep longer.') },
              { text: q('Chất kích thích sinh trưởng', 'A growth stimulant'),
                feedback: q('Chất kích thích làm củ nảy mầm nhanh hơn, tức là hỏng nhanh hơn.', 'A stimulant makes bulbs sprout sooner, so they spoil sooner.') },
              { text: q('Phân đạm bón cho củ', 'Nitrogen fertiliser'),
                feedback: q('Phân bón dùng cho cây đang trồng, không giúp củ đã thu hoạch khỏi nảy mầm.', 'Fertiliser is for growing plants; it does not stop harvested bulbs from sprouting.') }
            ],
            explain: q('Chất kích thích hay ức chế đều phải dùng đúng loại, đúng liều, đúng thời điểm để an toàn cho người ăn.', 'Stimulants and inhibitors must be used in the right type, dose and timing so the food stays safe to eat.') },

          { id: 'a-sunbath', type: 'mcq', kind: 'real-world',
            prompt: q('Vì sao nên cho em bé tắm nắng vào sáng sớm hoặc chiều muộn?', 'Why should babies be given sunshine in the early morning or late afternoon?'),
            options: [
              { text: q('Nắng nhẹ giúp tạo vitamin D cho xương', 'Gentle sun helps make vitamin D for bones'), correct: true,
                feedback: q('Vitamin D giúp hấp thụ calcium để tạo xương. Nắng sớm, nắng chiều nhẹ nên không làm hại da.', 'Vitamin D helps absorb calcium to build bones. Early and late sun is gentle, so it does not harm the skin.') },
              { text: q('Nắng trưa mới tạo nhiều vitamin D nhất', 'Midday sun makes the most vitamin D'),
                feedback: q('Nắng trưa quá gắt, dễ làm bỏng da và mất nước, nhất là với em bé.', 'Midday sun is too harsh: it can burn the skin and dry the body out, especially in babies.') },
              { text: q('Nắng làm em bé cao lên ngay sau khi tắm', 'The sun makes babies taller straight away'),
                feedback: q('Ánh sáng không làm bé cao lên ngay, mà giúp cơ thể tạo vitamin D, hỗ trợ xương phát triển lâu dài.', 'Sunlight does not make anyone taller at once. It helps the body make vitamin D, which supports bone growth over time.') }
            ],
            explain: q('Ánh sáng ảnh hưởng tới sinh trưởng ở cả thực vật, động vật và người, nhưng cũng cần ở mức vừa phải.', 'Light affects growth in plants, animals and people, but it too is best in moderation.') },

          /* Added 11/12/2026 (Tự soạn theo nội dung bài, nguồn mở đợt 3 nhóm G; words and pictures our own) */
          { id: 'b7-gro-apply-tilapia-cold', type: 'mcq', kind: 'real-world',
            prompt: q('Ở bài này, cá rô phi chết khi nước dưới 5,6 °C. Dự báo rét đậm, nước ao có thể xuống 5 °C (minh hoạ). Người nuôi nên làm gì trước đợt rét?', 'In this lesson, tilapia die when water drops below 5.6 °C. A severe cold spell may cool pond water to 5 °C (illustrative). What should the farmer do beforehand?'),
            figure: { svg: picPondCold, alt: q('Ao nuôi cá rô phi giữa trời rét có nhiệt kế chỉ 5 độ C dưới ngưỡng 5,6 độ C và dấu hỏi (minh hoạ).', 'A tilapia pond in winter cold with a thermometer reading 5 °C below the 5.6 °C threshold and a question mark (illustrative).') },
            options: [
              { text: q('Thu hoạch cá, hoặc che chắn, giữ ấm ao trước đợt rét', 'Harvest the fish, or cover and keep the pond warm beforehand'), correct: true,
                feedback: q('Đúng. 5 °C thấp hơn ngưỡng chịu lạnh 5,6 °C nên cá rô phi sẽ chết rét nếu để nguyên; cần thu hoạch sớm hoặc che chắn, giữ ấm nước ao.', 'Right. 5 °C is below the 5.6 °C survival limit so tilapia would die if left exposed; harvesting early or insulating and warming the pond prevents losses.') },
              { text: q('Cho cá ăn thật nhiều để cá tự chống được rét', 'Feed the fish heavily so they can resist the cold on their own'),
                feedback: q('Khi nước xuống dưới 5,6 °C, cá rô phi vượt quá giới hạn chịu đựng nhiệt độ và sẽ chết; cho ăn nhiều không giúp cá sống qua ngưỡng này.', 'Below 5.6 °C, water crosses tilapia\'s lethal temperature limit; extra feeding cannot keep the fish alive past that threshold.') },
              { text: q('Không cần làm gì, vì cá sống dưới nước nên không bị lạnh', 'Do nothing, because fish live underwater and do not feel cold'),
                feedback: q('Nhiệt độ nước ao thay đổi theo thời tiết và ảnh hưởng trực tiếp đến sự sống của cá; dưới 5,6 °C cá rô phi sẽ chết.', 'Pond water temperature drops with cold weather and directly affects fish survival; below 5.6 °C tilapia will die.') }
            ],
            explain: q('Khi dự báo nước ao xuống dưới ngưỡng 5,6 °C, người nuôi cá rô phi cần chủ động thu hoạch hoặc che chắn, giữ ấm ao để tránh cá chết rét.', 'When pond water is forecast to drop below 5.6 °C, tilapia farmers must harvest early or cover and warm the pond to prevent fish deaths.') }
        ],
        mission: q('**Trồng đậu và đo (làm cùng bố mẹ):** nhờ bố mẹ cắt một chai nhựa làm chậu và pha nước ấm ngâm hạt đậu xanh vài giờ. Gieo hạt vào đất ẩm, đặt chỗ đủ sáng, tưới vừa đủ. Mỗi ngày đo chiều cao, đếm số lá, ghi vào sổ trong 5–7 ngày.',
          '**Grow and measure beans (with a parent):** ask a parent to cut a plastic bottle into a pot and to make warm water to soak mung beans for a few hours. Sow them in damp soil, put them in good light and water them just enough. Every day for 5–7 days, measure the height, count the leaves and write it down.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'growth', front: q('Sinh trưởng là gì? Vì sao cơ thể lớn lên được?', 'What is growth? How does a body get bigger?'),
            back: q('Sinh trưởng là cơ thể tăng kích thước và khối lượng, nhờ tế bào tăng số lượng và kích thước.', 'It is the body increasing in size and mass, because its cells increase in number and size.') },
          { id: 'development', front: q('Phát triển gồm những gì? Cho một ví dụ.', 'What does development include? Give an example.'),
            back: q('Gồm sinh trưởng, phân hoá tế bào, phát sinh hình thái cơ quan và cơ thể. Ví dụ: cây cam ra hoa, kết quả.', 'Growth, cell differentiation, and the forming of organs and body shape. Example: an orange tree flowering and fruiting.') },
          { id: 'link', front: q('Sinh trưởng và phát triển liên quan với nhau thế nào?', 'How are growth and development linked?'),
            back: q('Hai quá trình đan xen nhau: phát triển dựa trên sinh trưởng, không có sinh trưởng thì không có phát triển và ngược lại.', 'They go hand in hand: development is built on growth; without growth there is no development, and the other way round.') },
          { id: 'meristems', front: q('Mô phân sinh đỉnh và mô phân sinh bên khác nhau thế nào?', 'How do the apical and lateral meristems differ?'),
            back: q('Mô phân sinh đỉnh ở chồi, đỉnh rễ, làm cây dài ra. Mô phân sinh bên ở thân, làm cây to ra.', 'The apical meristem, in buds and root tips, makes the plant longer. The lateral meristem, in the stem, makes it wider.'),
            figure: { svg: picMeristems, alt: q('Mô phân sinh ở ngọn và đỉnh rễ làm cây dài ra; vòng mô phân sinh bên trong thân làm cây to ra.', 'Meristems at the shoot and root tips make the plant longer; the lateral meristem ring in the stem makes it wider.') } },
          { id: 'nail-myth', front: q('Vì sao cái đinh đóng vào thân cây không bị đẩy lên cao khi cây lớn?', 'Why is a nail in a tree trunk not lifted as the tree grows?'),
            back: q('Vì thân chỉ dài thêm ở ngọn, nhờ mô phân sinh đỉnh. Phần thân có đinh chỉ to ra.', 'Because the stem gets longer only at the top, thanks to the apical meristem. The part with the nail only gets wider.') },
          { id: 'young-adult', front: q('Con non có luôn giống con trưởng thành không? Cho ví dụ.', 'Do the young always look like the adults? Give examples.'),
            back: q('Không. Gà con giống gà mẹ, nhưng sâu khác hẳn bướm, nòng nọc khác hẳn ếch.', 'No. A chick looks like a hen, but a caterpillar is nothing like a butterfly and a tadpole is nothing like a frog.') },
          { id: 'factors', front: q('Kể bốn nhân tố chủ yếu ảnh hưởng tới sinh trưởng. Có phải càng nhiều càng tốt?', 'Name the four main factors that affect growth. Is more always better?'),
            back: q('Nhiệt độ, ánh sáng, nước, chất dinh dưỡng. Không phải càng nhiều càng tốt, vì mỗi nhân tố có mức thích hợp, quá ít hay quá nhiều đều có hại.', 'Temperature, light, water and nutrients. No: each has a right level, and too little or too much both do harm.') },
          { id: 'mosquito', front: q('Vì sao diệt muỗi ở giai đoạn bọ gậy lại hiệu quả?', 'Why is killing mosquitoes at the wriggler stage effective?'),
            back: q('Bọ gậy chỉ sống trong nước đọng, không bay được. Đổ nước đọng là diệt được cả lứa, cắt đứt vòng đời.', 'Wrigglers live only in still water and cannot fly. Emptying the water kills a whole batch and breaks the cycle.') },
          { id: 'to-photosynthesis', front: q('Vì sao cây thiếu ánh sáng thì sinh trưởng kém?', 'Why does a plant grow poorly without enough light?'),
            back: q('Thiếu sáng thì quang hợp giảm, cây có ít chất hữu cơ để xây dựng cơ thể.', 'With little light, photosynthesis drops, so the plant has less organic matter to build its body.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("b7-growth", {
 "figures": {
  "p-even-growth": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"16\" y1=\"186\" x2=\"384\" y2=\"186\" stroke=\"#16a34a\" stroke-width=\"4\"/><rect x=\"84\" y=\"106\" width=\"18\" height=\"80\" fill=\"#92400e\"/><line x1=\"102\" y1=\"136\" x2=\"146\" y2=\"136\" stroke=\"#92400e\" stroke-width=\"6\"/><circle cx=\"93\" cy=\"90\" r=\"34\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\"/><line x1=\"126\" y1=\"136\" x2=\"126\" y2=\"164\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"142\" y1=\"136\" x2=\"142\" y2=\"164\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"122\" y=\"164\" width=\"24\" height=\"5\" fill=\"#d97706\"/><text x=\"148\" y=\"178\" text-anchor=\"start\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">1 m</text><line x1=\"176\" y1=\"114\" x2=\"206\" y2=\"114\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"214,114 206,117.6 206,110.4\" fill=\"#2563eb\"/><rect x=\"266\" y=\"76\" width=\"28\" height=\"110\" fill=\"#78350f\"/><line x1=\"294\" y1=\"136\" x2=\"348\" y2=\"136\" stroke=\"#78350f\" stroke-width=\"7\"/><circle cx=\"280\" cy=\"60\" r=\"46\" fill=\"#16a34a\" stroke=\"#14532d\" stroke-width=\"2\"/><line x1=\"322\" y1=\"136\" x2=\"322\" y2=\"164\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"338\" y1=\"136\" x2=\"338\" y2=\"164\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"318\" y=\"164\" width=\"24\" height=\"5\" fill=\"#d97706\"/><text x=\"354\" y=\"168\" text-anchor=\"start\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"195\" y=\"86\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">+5 năm</text><text class=\"en\" x=\"195\" y=\"105\" text-anchor=\"middle\" font-size=\"18\" fill=\"#2563eb\">+5 years</text></g></svg>",
   "alt": {
    "vi": "Cây gỗ có xích đu cách đất 1 m, bên cạnh là cây sau 5 năm kèm dấu hỏi.",
    "en": "Tree with a swing 1 m above ground next to the taller tree five years later with a height question mark."
   }
  },
  "p-cut-tip": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"74,162 118,162 112,194 80,194\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><rect x=\"71\" y=\"156\" width=\"50\" height=\"7\" rx=\"2\" fill=\"#b45309\"/><line x1=\"96\" y1=\"156\" x2=\"96\" y2=\"104\" stroke=\"#15803d\" stroke-width=\"4\"/><ellipse cx=\"80\" cy=\"132\" rx=\"15\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><ellipse cx=\"112\" cy=\"122\" rx=\"15\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><ellipse cx=\"96\" cy=\"96\" rx=\"10\" ry=\"12\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><line x1=\"68\" y1=\"88\" x2=\"124\" y2=\"88\" stroke=\"#dc2626\" stroke-width=\"2.5\" stroke-dasharray=\"5 4\"/><circle cx=\"138\" cy=\"82\" r=\"7\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"138\" cy=\"96\" r=\"7\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"132\" y1=\"85\" x2=\"114\" y2=\"94\" stroke=\"#475569\" stroke-width=\"2.5\"/><line x1=\"132\" y1=\"93\" x2=\"114\" y2=\"82\" stroke=\"#475569\" stroke-width=\"2.5\"/><line x1=\"174\" y1=\"126\" x2=\"216\" y2=\"126\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"224,126 216,130 216,122\" fill=\"#2563eb\"/><polygon points=\"278,162 322,162 316,194 284,194\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><rect x=\"275\" y=\"156\" width=\"50\" height=\"7\" rx=\"2\" fill=\"#b45309\"/><line x1=\"300\" y1=\"156\" x2=\"300\" y2=\"116\" stroke=\"#15803d\" stroke-width=\"4.5\"/><line x1=\"292\" y1=\"116\" x2=\"308\" y2=\"116\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><circle cx=\"300\" cy=\"74\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"300\" y=\"82\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"96\" y=\"36\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Cắt chồi ngọn</text><text class=\"en\" x=\"96\" y=\"53\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Cut top bud</text></g></svg>",
   "alt": {
    "vi": "Cây đậu bị cắt chồi ngọn, mũi tên sang cây bên phải chỉ còn thân cụt kèm dấu hỏi.",
    "en": "Bean plant with top bud cut, arrow to a truncated stem with a question mark."
   }
  },
  "p-flood": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"18\" x2=\"200\" y2=\"202\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><polygon points=\"78,134 122,134 116,166 84,166\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><rect x=\"75\" y=\"128\" width=\"50\" height=\"7\" rx=\"2\" fill=\"#b45309\"/><line x1=\"100\" y1=\"128\" x2=\"100\" y2=\"80\" stroke=\"#15803d\" stroke-width=\"3.5\"/><ellipse cx=\"84\" cy=\"100\" rx=\"15\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><ellipse cx=\"116\" cy=\"92\" rx=\"15\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><ellipse cx=\"100\" cy=\"74\" rx=\"11\" ry=\"14\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"186\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Đất ẩm vừa</text><text class=\"en\" x=\"100\" y=\"205\" text-anchor=\"middle\" font-size=\"18\" fill=\"#15803d\">Moist soil</text></g><polygon points=\"278,134 322,134 316,166 284,166\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><rect x=\"275\" y=\"128\" width=\"50\" height=\"7\" rx=\"2\" fill=\"#b45309\"/><line x1=\"300\" y1=\"128\" x2=\"300\" y2=\"80\" stroke=\"#15803d\" stroke-width=\"3.5\"/><ellipse cx=\"284\" cy=\"100\" rx=\"15\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><ellipse cx=\"316\" cy=\"92\" rx=\"15\" ry=\"8\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><ellipse cx=\"300\" cy=\"74\" rx=\"11\" ry=\"14\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><rect x=\"272\" y=\"122\" width=\"56\" height=\"14\" rx=\"4\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><text x=\"354\" y=\"96\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#dc2626\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"186\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Ngập đầy nước</text><text class=\"en\" x=\"300\" y=\"205\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0369a1\">Flooded pot</text></g></svg>",
   "alt": {
    "vi": "Hai chậu cây đậu: trái đất ẩm vừa, phải ngập đầy nước kèm dấu hỏi.",
    "en": "Two bean pots: moist soil on the left, waterlogged pot on the right with a question mark."
   }
  },
  "a-still-water": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"18\" x2=\"200\" y2=\"202\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><ellipse cx=\"100\" cy=\"126\" rx=\"42\" ry=\"48\" fill=\"#d97706\" stroke=\"#78350f\" stroke-width=\"2.5\"/><rect x=\"64\" y=\"72\" width=\"72\" height=\"12\" rx=\"4\" fill=\"#475569\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"194\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Lu đậy kín</text><text class=\"en\" x=\"100\" y=\"213\" text-anchor=\"middle\" font-size=\"18\" fill=\"#15803d\">Covered jar</text></g><ellipse cx=\"300\" cy=\"134\" rx=\"52\" ry=\"30\" fill=\"#1e293b\" stroke=\"#0f172a\" stroke-width=\"2\"/><ellipse cx=\"300\" cy=\"134\" rx=\"32\" ry=\"16\" fill=\"#38bdf8\"/><path d=\"M286,134 Q292,128 298,134\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M306,138 Q312,132 318,138\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"262\" y1=\"68\" x2=\"338\" y2=\"68\" stroke=\"#dc2626\" stroke-width=\"3\"/><line x1=\"292\" y1=\"54\" x2=\"308\" y2=\"82\" stroke=\"#dc2626\" stroke-width=\"3\"/><line x1=\"308\" y1=\"54\" x2=\"292\" y2=\"82\" stroke=\"#dc2626\" stroke-width=\"3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"194\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Nước đọng</text><text class=\"en\" x=\"300\" y=\"213\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Stagnant water</text></g></svg>",
   "alt": {
    "vi": "Lu nước đậy nắp kín bên trái và lốp xe đọng nước có bọ gậy bên phải.",
    "en": "Covered water jar on the left and old tyre with standing water and larvae on the right."
   }
  }
 },
 "cards": {
  "growth": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"24\" y1=\"158\" x2=\"376\" y2=\"158\" stroke=\"#92400e\" stroke-width=\"4\"/><line x1=\"76\" y1=\"158\" x2=\"76\" y2=\"132\" stroke=\"#16a34a\" stroke-width=\"3\"/><ellipse cx=\"68\" cy=\"130\" rx=\"8\" ry=\"4\" fill=\"#22c55e\"/><ellipse cx=\"84\" cy=\"130\" rx=\"8\" ry=\"4\" fill=\"#22c55e\"/><line x1=\"106\" y1=\"130\" x2=\"139\" y2=\"130\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"146,130 139,133.2 139,126.9\" fill=\"#2563eb\"/><line x1=\"196\" y1=\"158\" x2=\"196\" y2=\"104\" stroke=\"#16a34a\" stroke-width=\"4\"/><ellipse cx=\"182\" cy=\"126\" rx=\"13\" ry=\"6\" fill=\"#22c55e\"/><ellipse cx=\"210\" cy=\"116\" rx=\"13\" ry=\"6\" fill=\"#22c55e\"/><ellipse cx=\"196\" cy=\"98\" rx=\"9\" ry=\"12\" fill=\"#22c55e\"/><line x1=\"234\" y1=\"118\" x2=\"267\" y2=\"118\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"274,118 267,121.2 267,114.9\" fill=\"#2563eb\"/><line x1=\"324\" y1=\"158\" x2=\"324\" y2=\"62\" stroke=\"#15803d\" stroke-width=\"5\"/><ellipse cx=\"304\" cy=\"122\" rx=\"18\" ry=\"8\" fill=\"#16a34a\"/><ellipse cx=\"344\" cy=\"106\" rx=\"18\" ry=\"8\" fill=\"#16a34a\"/><ellipse cx=\"306\" cy=\"84\" rx=\"16\" ry=\"8\" fill=\"#16a34a\"/><ellipse cx=\"324\" cy=\"56\" rx=\"12\" ry=\"15\" fill=\"#16a34a\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Sinh trưởng: tăng kích thước</text><text class=\"en\" x=\"200\" y=\"203\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Growth: bigger size &amp; mass</text></g></svg>",
   "alt": {
    "vi": "Cây mầm lớn dần qua 3 mốc ngày, tăng chiều cao và khối lượng.",
    "en": "Seedling growing taller and heavier across three time stages."
   }
  },
  "development": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"48\" cy=\"106\" rx=\"16\" ry=\"11\" fill=\"#b45309\" stroke=\"#78350f\" stroke-width=\"2\"/><line x1=\"72\" y1=\"106\" x2=\"97\" y2=\"106\" stroke=\"#475569\" stroke-width=\"2.5\"/><polygon points=\"104,106 97,109.2 97,102.9\" fill=\"#475569\"/><line x1=\"138\" y1=\"136\" x2=\"138\" y2=\"94\" stroke=\"#16a34a\" stroke-width=\"3.5\"/><ellipse cx=\"126\" cy=\"96\" rx=\"11\" ry=\"6\" fill=\"#22c55e\"/><ellipse cx=\"150\" cy=\"96\" rx=\"11\" ry=\"6\" fill=\"#22c55e\"/><line x1=\"168\" y1=\"106\" x2=\"193\" y2=\"106\" stroke=\"#475569\" stroke-width=\"2.5\"/><polygon points=\"200,106 193,109.2 193,102.9\" fill=\"#475569\"/><line x1=\"238\" y1=\"136\" x2=\"238\" y2=\"86\" stroke=\"#16a34a\" stroke-width=\"3.5\"/><circle cx=\"238\" cy=\"78\" r=\"12\" fill=\"#f472b6\" stroke=\"#db2777\" stroke-width=\"2\"/><circle cx=\"238\" cy=\"78\" r=\"5\" fill=\"#fde047\"/><line x1=\"266\" y1=\"106\" x2=\"291\" y2=\"106\" stroke=\"#475569\" stroke-width=\"2.5\"/><polygon points=\"298,106 291,109.2 291,102.9\" fill=\"#475569\"/><circle cx=\"342\" cy=\"108\" r=\"22\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"2\"/><path d=\"M342,86 Q348,74 356,78\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"178\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Phát triển: thêm cơ quan mới</text><text class=\"en\" x=\"200\" y=\"197\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Development: new organs form</text></g></svg>",
   "alt": {
    "vi": "Chuỗi phát triển từ hạt sang cây mầm, ra hoa đến tạo quả.",
    "en": "Development sequence from seed to seedling, flowering plant, and fruit."
   }
  },
  "factors": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"179.1,129.6 220.89999999999998,129.6 215.2,160 184.79999999999998,160\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><rect x=\"176.25\" y=\"123.89999999999999\" width=\"47.5\" height=\"6.6499999999999995\" rx=\"2\" fill=\"#b45309\"/><line x1=\"200\" y1=\"123.89999999999999\" x2=\"200\" y2=\"78.3\" stroke=\"#15803d\" stroke-width=\"3.3249999999999997\"/><ellipse cx=\"184.8\" cy=\"97.3\" rx=\"14.25\" ry=\"7.6\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><ellipse cx=\"215.2\" cy=\"89.69999999999999\" rx=\"14.25\" ry=\"7.6\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><ellipse cx=\"200\" cy=\"72.6\" rx=\"10.45\" ry=\"13.299999999999999\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><line x1=\"110\" y1=\"56\" x2=\"161.8\" y2=\"82.8\" stroke=\"#eab308\" stroke-width=\"3\"/><polygon points=\"168,86 160.3,85.6 163.2,80\" fill=\"#eab308\"/><line x1=\"290\" y1=\"56\" x2=\"238.2\" y2=\"82.8\" stroke=\"#0284c7\" stroke-width=\"3\"/><polygon points=\"232,86 236.8,80 239.7,85.6\" fill=\"#0284c7\"/><line x1=\"110\" y1=\"162\" x2=\"161.5\" y2=\"142.5\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"168,140 162.6,145.4 160.3,139.5\" fill=\"#ea580c\"/><line x1=\"290\" y1=\"162\" x2=\"238.5\" y2=\"142.5\" stroke=\"#16a34a\" stroke-width=\"3\"/><polygon points=\"232,140 239.7,139.5 237.4,145.4\" fill=\"#16a34a\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"66\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#b45309\">Ánh sáng</text><text class=\"en\" x=\"66\" y=\"65\" text-anchor=\"middle\" font-size=\"18\" fill=\"#b45309\">Light</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"334\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Nước</text><text class=\"en\" x=\"334\" y=\"65\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0369a1\">Water</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"68\" y=\"178\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Nhiệt độ</text><text class=\"en\" x=\"68\" y=\"197\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">Temp.</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"330\" y=\"178\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Dinh dưỡng</text><text class=\"en\" x=\"330\" y=\"197\" text-anchor=\"middle\" font-size=\"18\" fill=\"#15803d\">Nutrients</text></g></svg>",
   "alt": {
    "vi": "Cây xanh ở giữa nhận 4 mũi tên từ ánh sáng, nước, nhiệt độ và dinh dưỡng.",
    "en": "Green plant in the centre receiving arrows from light, water, temperature, and nutrients."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Người trồng rau muống hay ngắt đọt non, còn người trồng lúa lại giữ ấm mạ vào mùa đông. Hai việc này vận dụng kiến thức nào về mô phân sinh và yếu tố môi trường?",
   "en": "Farmers pinch off water-spinach tips, while rice growers keep seedlings warm in winter. Which concepts of meristems and environmental factors do these two practices apply?"
  },
  "points": [
   {
    "vi": "Ngắt đọt non (chồi ngọn) kích thích chồi nách phát triển, giúp rau ra nhiều nhánh hơn.",
    "en": "Pinching the apical bud stimulates lateral buds so the plant grows more shoots."
   },
   {
    "vi": "Giữ ấm mạ đảm bảo nhiệt độ thích hợp để mô phân sinh phân chia, cây không chậm lớn.",
    "en": "Keeping seedlings warm provides suitable temperature for cell division and steady growth."
   }
  ],
  "model": {
   "vi": "Ngắt đọt rau muống làm mất ưu thế chồi ngọn, kích thích mô phân sinh ở chồi nách mọc ra nhiều cành non hơn. Còn phủ ấm cho mạ mùa đông giữ nhiệt độ phù hợp để cây sinh trưởng đều, không bị rét hại làm ngừng lớn.",
   "en": "Pinching water-spinach tips removes apical dominance so lateral buds branch out more. Covering rice seedlings in winter keeps a suitable temperature for steady growth without cold stress."
  },
  "explain": {
   "vi": "Hiểu vị trí mô phân sinh và nhu cầu nhiệt độ giúp con người điều khiển cây trồng năng suất hơn.",
   "en": "Knowing where meristems act and what temperature plants need helps farmers guide healthy growth."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"14\" x2=\"200\" y2=\"206\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><line x1=\"94\" y1=\"158\" x2=\"94\" y2=\"74\" stroke=\"#16a34a\" stroke-width=\"4\"/><ellipse cx=\"76\" cy=\"124\" rx=\"16\" ry=\"7\" fill=\"#22c55e\"/><ellipse cx=\"112\" cy=\"108\" rx=\"16\" ry=\"7\" fill=\"#22c55e\"/><line x1=\"74\" y1=\"82\" x2=\"114\" y2=\"82\" stroke=\"#dc2626\" stroke-width=\"2.5\" stroke-dasharray=\"4 3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Ngắt ngọn rau</text><text class=\"en\" x=\"100\" y=\"201\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Pinch shoot tip</text></g><text x=\"234\" y=\"46\" font-size=\"22\" fill=\"#0284c7\">❄</text><text x=\"352\" y=\"46\" font-size=\"20\" fill=\"#0284c7\">❄</text><text x=\"296\" y=\"38\" font-size=\"18\" fill=\"#0284c7\">❄</text><line x1=\"224\" y1=\"156\" x2=\"376\" y2=\"156\" stroke=\"#92400e\" stroke-width=\"4\"/><path d=\"M234,156 Q300,74 366,156\" fill=\"#e0f2fe\" fill-opacity=\"0.7\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><line x1=\"270\" y1=\"156\" x2=\"270\" y2=\"130\" stroke=\"#16a34a\" stroke-width=\"3\"/><line x1=\"300\" y1=\"156\" x2=\"300\" y2=\"126\" stroke=\"#16a34a\" stroke-width=\"3\"/><line x1=\"330\" y1=\"156\" x2=\"330\" y2=\"130\" stroke=\"#16a34a\" stroke-width=\"3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Phủ ni-lông</text><text class=\"en\" x=\"300\" y=\"201\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0369a1\">Plastic cover</text></g></svg>",
   "alt": {
    "vi": "Bên trái ngắt ngọn rau muống, bên phải ruộng mạ phủ ni-lông tránh rét.",
    "en": "Left shows pinching water spinach tips; right shows rice seedlings covered with plastic against cold."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b7-growth", [
 {
  "q": "c-develop",
  "img": "young-orange-tree",
  "h": 225,
  "alt": {
   "vi": "Một cây cam non thân gỗ nâu, tán lá xanh tươi mọc trên đất vườn có nắng.",
   "en": "A healthy young orange tree with a brown trunk and green leaves growing in a sunny garden."
  }
 },
 {
  "q": "c-root-tip",
  "img": "bean-seedling-roots",
  "h": 225,
  "alt": {
   "vi": "Một cây đậu non đặt trên khay tối màu, lộ rõ thân mảnh, hai lá xanh và bộ rễ trắng mảnh.",
   "en": "A young green bean seedling on a dark tray showing its slender stem, two leaves, and delicate white roots."
  }
 },
 {
  "q": "p-even-growth",
  "img": "low-branch-swing",
  "h": 225,
  "alt": {
   "vi": "Một chiếc xích đu gỗ buộc dây thừng vào cành thấp của cây xanh lớn trong sân nắng.",
   "en": "A wooden swing tied with ropes to a low horizontal branch of a tall green tree in a sunny yard."
  }
 },
 {
  "q": "p-cut-tip",
  "img": "pinching-bean-shoot",
  "h": 225,
  "alt": {
   "vi": "Bàn tay người làm vườn nhẹ nhàng bấm phần chồi ngọn của một cây đậu xanh trồng trong chậu đất.",
   "en": "A gardener hand gently pinching the top shoot of a potted green bean plant on a wooden table."
  }
 },
 {
  "q": "p-flood",
  "img": "overwatering-bean-pot",
  "h": 225,
  "alt": {
   "vi": "Bình tưới nhựa màu xanh đang tưới rất nhiều nước làm ngập mặt đất của một chậu cây đậu non.",
   "en": "A green watering can pouring heavy water onto a potted young bean plant until water pools over the soil."
  }
 },
 {
  "q": "a-still-water",
  "img": "emptying-standing-water",
  "h": 225,
  "alt": {
   "vi": "Góc sân nhà có chiếc chum đất nâu đậy nắp gỗ và một lốp xe cũ đang nghiêng đổ nước mưa đọng.",
   "en": "A Vietnamese backyard corner with a covered brown clay jar and an old black tire tilted to pour out rainwater."
  }
 },
 {
  "q": "a-garlic",
  "img": "sprouting-garlic-shallots",
  "h": 225,
  "alt": {
   "vi": "Hai củ tỏi trắng trong rổ tre trên bàn gỗ, trên đầu mỗi củ mọc một mầm xanh dài.",
   "en": "Two white garlic bulbs in a bamboo basket on a wooden table, each with a long green sprout."
  }
 },
 {
  "q": "a-sunbath",
  "img": "baby-morning-sunbath",
  "h": 225,
  "alt": {
   "vi": "Một người mẹ Việt Nam tươi cười bế em bé ngồi ngoài hiên đón ánh nắng vàng dịu buổi sáng sớm.",
   "en": "A smiling Vietnamese mother holding her toddler on a porch in soft early morning sunlight."
  }
 },
 {
  "at": "steps.why.blocks.10.items.2",
  "img": "warm-chicken-coop",
  "h": 225,
  "alt": {
   "vi": "Chuồng gà bằng gỗ sạch sẽ có đèn sưởi ấm treo phía trên gà mẹ nâu, hai gà con vàng và máng thóc.",
   "en": "A clean wooden chicken coop with a warm heat lamp hanging above a brown hen, two yellow chicks, and a trough of rice grains."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
