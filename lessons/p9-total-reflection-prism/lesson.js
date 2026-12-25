/* p9-total-reflection-prism - Phản xạ toàn phần và lăng kính / Total internal reflection and prisms (KHTN 9, Chương II Ánh sáng).
 * All words and figures are original. Every ray is traced by the widget model (n1 sin i = n2 sin r); nothing is placed by eye.
 * Indices: air 1; water 1.33 (critical angle to air 48.8°); diamond 2.42 (24.4°); glass 1.5 (41.8°).
 * Prism pictures use the heavy glass SCHOTT SF10, whose colours really spread this much: 656.3 nm 1.72085, 632.8 nm 1.72309, 589.3 nm 1.72803,
 *   546.1 nm 1.73430, 486.1 nm 1.74648, 435.8 nm 1.76198, 404.7 nm 1.77579.
 *   Source: SCHOTT AG, "Datasheet SF10 728284.428" (01 Feb 2014), https://media.schott.com/api/public/content/41c72db8ba58498aa36e3e98bf028d19?v=5642eb79, read 2026-12-25.
 * Fibre picture: plastic core 1.49, cladding 1.40 (critical angle 70.0°), ray at 75°: illustrative values.
 * Rainbow (question p9tr-a4): inside a round drop the ray meets the back at the angle r with sin r = sin i / 1.33 < 1 / 1.33, always below the
 *   critical angle, so the reflection there is only PARTIAL (primary bow: i 59.4°, r 40.2°, critical angle 48.6° for n = 1.333). School books may
 *   say "phản xạ toàn phần"; the explanation has one neutral line about it and the marking accepts both.
 *   Source: C. Hill, "Higher-order rainbows", scipython.com, https://scipython.com/blog/higher-orders-of-rainbow/, read 2026-12-25.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['p9-total-reflection-prism/critical-angle'].model, DEG = Math.PI / 180;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', VIOLET = '#7c3aed', GREEN = '#15803d', WATER = '#cfe8fc', GLASS = '#d5f5ef', EDGE = '#0f766e', WHITE = '#475569';
  /* red, orange, yellow, green, blue, indigo, violet: [index of SF10, colour] */
  var BAND = [[1.72085, '#dc2626'], [1.72309, '#f97316'], [1.72803, '#eab308'], [1.7343, '#16a34a'], [1.74648, '#0284c7'], [1.76198, '#3730a3'], [1.77579, '#9333ea']];
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function o(vi, en, fvi, fen, ok) { var x = { text: q(vi, en), feedback: q(fvi, fen) }; if (ok) x.correct = true; return x; }

  /* ---------- picture kit ---------- */
  function f(v) { return Math.round(v * 100) / 100; }
  function lab(x, y, vi, en, fill, anchor, size) { return T(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function line(a, b, color, w, extra) { return '<line x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (extra || '') + '/>'; }
  function ray(a, b, color, kind, w) { return line(a, b, color, w || 5, ' class="ray" data-kind="' + kind + '"'); }
  /** arrow head in the middle of a ray */
  function head(a, b, color, at) {
    var u = Math.atan2(b[1] - a[1], b[0] - a[0]), k = at || 0.55, x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k;
    return '<polygon points="' + [[11, 0], [-6, 9], [-6, -9]].map(function (p) { return f(x + p[0] * Math.cos(u) - p[1] * Math.sin(u)) + ',' + f(y + p[0] * Math.sin(u) + p[1] * Math.cos(u)); }).join(' ') + '" fill="' + color + '"/>';
  }
  function poly(p, fill, stroke) { return '<polygon class="glass" points="' + p.map(function (z) { return f(z[0]) + ',' + f(z[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function water(y, h, x, w) { return '<rect x="' + (x || 0) + '" y="' + y + '" width="' + (w || 400) + '" height="' + (h - y) + '" fill="' + WATER + '"/>' + line([x || 0, y], [(x || 0) + (w || 400), y], '#334155', 3); }
  function normal(x, y0, y1) { return line([x, y0], [x, y1], '#475569', 2.5, ' stroke-dasharray="8 7"'); }
  /** End of a ray of length L at I; side -1 left, 1 right; vert -1 up, 1 down; deg from the normal. */
  function end(I, L, side, vert, deg) { return [I[0] + side * L * Math.sin(deg * DEG), I[1] + vert * L * Math.cos(deg * DEG)]; }
  /** A ray from below (index n1) to air at I, with its reflected and refracted parts, computed. */
  function fromBelow(I, L, i, n1, color, w) {
    var a = end(I, L, -1, 1, i), r = M.refractAngle(i, n1, 1), s = ray(a, I, color, 'incident', w) + head(a, I, color);
    if (r.tir) { var b = end(I, L, 1, 1, i); return s + ray(I, b, color, 'reflected', w) + head(I, b, color); }
    var c = end(I, L, 1, -1, r.r); return s + ray(I, c, color, 'refracted', w) + head(I, c, color);
  }
  function part(t, i, color, w, extra) { return line(t.pts[i], t.pts[i + 1], color, w, ' class="ray" data-kind="prism" data-part="' + i + '"' + (extra || '')); }
  function screen(x, y0, y1) { return line([x + 4, y0], [x + 4, y1], '#334155', 7); }

  function figHook() {
    var I = [225, 92], a = end(I, 160, -1, 1, 65);
    return card(water(92, 240) + normal(225, 16, 190) + ray(a, I, '#d97706', 'incident', 7) + head(a, I, '#d97706') +
      '<g transform="translate(' + f(a[0]) + ' ' + f(a[1]) + ') rotate(-25)"><rect x="-46" y="-9" width="36" height="18" rx="4" fill="#334155"/><polygon points="-10,-9 4,-15 4,15 -10,9" fill="#64748b"/></g>' +
      lab(70, 42, 'Không khí', 'Air') + lab(120, 206, 'Nước', 'Water') + T(310, 66, '?', '?', { size: 44, weight: 800, fill: RED }) + T(320, 170, '?', '?', { size: 44, weight: 800, fill: RED }), 240);
  }
  function figFan() {
    var I = [200, 118], s = water(118, 236) + normal(200, 14, 226);
    [[15, GREEN], [30, BLUE], [45, RED]].forEach(function (c, k) {
      s += fromBelow(I, 88, c[0], M.N.water, c[1], 4);
      var a = end(I, 106, -1, 1, c[0]), b = end(I, 106, 1, -1, M.refractAngle(c[0], M.N.water, 1).r);
      s += lab(f(a[0]), f(a[1] + 8), String(k + 1), String(k + 1), c[1]) + lab(f(b[0]), f(b[1] + 8), String(k + 1), String(k + 1), c[1]);
    });
    return card(s + lab(78, 40, 'Không khí', 'Air') + lab(330, 186, 'Nước', 'Water'), 236);
  }
  function figCritical() {
    var I = [200, 104], i = M.criticalAngle(M.N.water, 1), a = end(I, 118, -1, 1, i), b = [370, 104];
    return card(water(104, 238) + normal(200, 14, 228) + ray(a, I, RED, 'incident') + head(a, I, RED, 0.35) + ray(I, b, BLUE, 'refracted', 7) + head(I, b, BLUE) +
      '<path d="' + arc(I, 44, -1, 1, i) + '" fill="none" stroke="' + INK + '" stroke-width="2.5"/><path d="M200,84 h20 v20" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' +
      lab(158, 204, 'i_th', 'i_c', INK) + lab(290, 60, 'r = 90°', 'r = 90°', BLUE) + lab(320, 176, 'Nước', 'Water'), 238);
  }
  function arc(I, R, side, vert, deg) {   // from the normal to the ray
    var a = end(I, R, side, vert, 0), b = end(I, R, side, vert, deg);
    return 'M' + f(a[0]) + ',' + f(a[1]) + ' A' + R + ',' + R + ' 0 0 ' + (side * vert < 0 ? 1 : 0) + ' ' + f(b[0]) + ',' + f(b[1]);
  }
  function figTotal() {
    return card(water(104, 240) + normal(200, 74, 230) + fromBelow([200, 104], 150, 60, M.N.water, RED, 6) + lab(200, 38, 'Không có tia khúc xạ', 'No refracted ray', BLUE) + lab(50, 210, 'Nước', 'Water'), 240);
  }
  function figFormula() {
    function half(x, n, fill, vi, en) {
      var I = [x, 74], i = M.criticalAngle(n, 1), a = end(I, 92, -1, 1, i);
      return '<rect x="' + (x - 92) + '" y="74" width="184" height="158" fill="' + fill + '"/>' + line([x - 92, 74], [x + 92, 74], '#334155', 3) + normal(x, 24, 170) + ray(a, I, RED, 'incident') + head(a, I, RED, 0.4) + ray(I, [x + 84, 74], BLUE, 'refracted', 6) + lab(x, 197, vi, en);
    }
    return card(half(102, M.N.water, WATER, 'Nước', 'Water') + half(298, M.N.diamond, '#e0e7ff', 'Kim cương', 'Diamond') + lab(152, 128, '48,8°', '48.8°', RED) + lab(346, 128, '24,4°', '24.4°', RED), 236);
  }
  function figTwo() {
    var I = [100, 96], J = [300, 96], a = end(I, 84, -1, -1, 65), b = end(I, 84, 1, 1, M.refractAngle(65, 1, M.N.water).r);
    return card(water(96, 180, 10, 180) + water(96, 180, 210, 180) + normal(100, 20, 170) + normal(300, 20, 170) +
      ray(a, I, RED, 'incident') + head(a, I, RED) + ray(I, b, RED, 'refracted') + head(I, b, RED) + fromBelow(J, 80, 32, M.N.water, RED) +
      lab(100, 210, 'n1 < n2', 'n1 < n2') + lab(300, 210, 'i < i_th', 'i < i_c'), 244);
  }
  function figFibre() {
    var top = 84, low = 118, i = 75, run = (low - top) * Math.tan(i * DEG), s = '<rect x="0" y="62" width="400" height="78" fill="#fde68a"/><rect x="0" y="' + top + '" width="400" height="' + (low - top) + '" fill="' + GLASS + '"/>' + line([0, top], [400, top], EDGE, 2.5) + line([0, low], [400, low], EDGE, 2.5);
    var p = [[10, 101], [10 + run / 2, top], [10 + run * 1.5, low], [10 + run * 2.5, top], [390, top + (390 - 10 - run * 2.5) / Math.tan(i * DEG)]];
    for (var k = 0; k < 4; k++) s += ray(p[k], p[k + 1], RED, 'fibre', 4) + head(p[k], p[k + 1], RED);
    return card(s + line([300, 101], [300, 160], INK, 2.5) + line([110, 132], [110, 160], INK, 2.5) + lab(300, 184, 'Lõi: n1 lớn', 'Core: large n1') + lab(110, 184, 'Vỏ: n2 nhỏ', 'Cladding: small n2') + lab(200, 32, 'Ánh sáng đi trong lõi', 'Light stays in the core'), 222);
  }
  function figMirage() {
    /* one smooth ray: y = 176 - 0.0022 (x - 215)^2, from the sky down to the hot air and up to the eye */
    function y(x) { return 176 - 0.0022 * (x - 215) * (x - 215); }
    var p = [], x; for (x = 20; x <= 352; x += 4) p.push(x + ',' + f(y(x)));
    return card('<rect x="0" y="160" width="400" height="28" fill="#fed7aa"/><rect x="0" y="188" width="400" height="14" fill="#475569"/><polyline class="mirage" points="' + p.join(' ') + '" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
      head([110, y(110)], [118, y(118)], BLUE) + head([290, y(290)], [298, y(298)], BLUE) +
      '<path d="M352,137 q14,-16 32,0 q-18,14 -32,0" fill="#fff" stroke="' + INK + '" stroke-width="3"/><circle cx="367" cy="137" r="5" fill="' + INK + '"/>' +
      lab(100, 44, 'Từ bầu trời', 'From the sky', BLUE) + lab(290, 84, 'Khí mát, n lớn', 'Cool air, larger n') + lab(200, 226, 'Mặt đường nóng', 'Hot road'), 256);
  }
  var P40 = { A: 40, h: 130, x: 165, y: 112, L: 120, X: 312, n: 1.72085 };
  function mix(a, b) { return Object.assign({}, a, b); }
  function shape(t) { return poly(t.shape, GLASS, EDGE); }
  function figPrism() {
    var t = M.trace(P40), s = shape(t);
    [0, 1, 2].forEach(function (i) { s += part(t, i, RED, 5) + head(t.pts[i], t.pts[i + 1], RED); });
    return card(s + lab(165, 206, 'Đáy', 'Base') + lab(62, 72, 'Tia tới', 'Ray in') + lab(312, 116, 'Tia ló', 'Ray out'), 236);
  }
  function rainbow(t0, w) { return BAND.map(function (c) { var t = M.trace(mix(t0, { n: c[0] })); return part(t, 1, c[1], 2) + part(t, 2, c[1], w); }).join(''); }
  var P60 = { A: 60, h: 112.6, x: 150, y: 70, up: 25, L: 100, X: 310, n: 1.72085 };
  function figSpectrum() {
    var t = M.trace(P60);
    return card(shape(t) + rainbow(P60, 4.5) + part(t, 0, WHITE, 6) + head(t.pts[0], t.pts[1], WHITE) + screen(312, 120, 226) + lab(112, 190, 'Ánh sáng trắng', 'White light') + lab(326, 148, 'Đỏ', 'Red', RED, 'start') + lab(326, 200, 'Tím', 'Violet', VIOLET, 'start'), 236);
  }
  function figRedViolet() {
    var a = M.trace(mix(P40, { y: 96 })), b = M.trace(mix(P40, { y: 96, n: 1.77579 }));
    return card(shape(a) + line([286.4, 96], [180, 96], '#64748b', 2.5, ' stroke-dasharray="7 6"') + part(a, 1, RED, 3) + part(b, 1, VIOLET, 3) + part(b, 2, VIOLET, 5) + part(a, 2, RED, 5) + part(a, 0, WHITE, 6) + head(a.pts[0], a.pts[1], WHITE) +
      lab(326, 176, 'Đỏ', 'Red', RED, 'start') + lab(262, 204, 'Tím', 'Violet', VIOLET, 'end') + lab(120, 206, 'Đáy', 'Base'), 236);
  }
  function figMono() {
    var t = M.trace(mix(P40, { y: 96, n: 1.7343 })), s = shape(t);
    [0, 1, 2].forEach(function (i) { s += part(t, i, '#16a34a', 5) + head(t.pts[i], t.pts[i + 1], '#16a34a'); });
    return card(s + screen(312, 90, 226) + lab(66, 54, 'Tia lục', 'Green ray', GREEN) + lab(236, 204, 'Vẫn màu lục', 'Still green', GREEN, 'end'), 236);
  }
  /** white light falls on an object; what comes back to the eye */
  function figObjects() {
    function white(x) { var a = [x - 62, 34], b = [x - 14, 112]; return ray(a, b, WHITE, 'white', 6) + head(a, b, WHITE); }
    return card('<circle cx="104" cy="142" r="36" fill="' + RED + '"/><path d="M104,108 q4,-14 16,-16" fill="none" stroke="#78350f" stroke-width="4"/>' + white(104) + ray([126, 112], [174, 34], RED, 'back', 6) + head([126, 112], [174, 34], RED) +
      '<circle cx="300" cy="142" r="36" fill="#0f172a"/>' + white(300) + lab(104, 204, 'Hắt lại đỏ', 'Red comes back', RED) + lab(300, 204, 'Hấp thụ hết', 'Takes in all', INK), 236);
  }
  function figFilter() {
    return card(line([30, 100], [184, 100], WHITE, 10, ' class="ray" data-kind="white"') + head([30, 100], [184, 100], WHITE) + '<rect class="filter" x="188" y="40" width="22" height="120" rx="5" fill="#ef4444" stroke="#7f1d1d" stroke-width="3"/>' +
      line([214, 100], [372, 100], RED, 10, ' class="ray" data-kind="passed"') + head([214, 100], [372, 100], RED) + lab(92, 56, 'Trắng', 'White') + lab(306, 56, 'Đỏ', 'Red', RED) + lab(200, 194, 'Tấm lọc đỏ', 'Red filter'), 230);
  }

  /* ---------- pictures of the questions: the situation only ---------- */
  function figFlipped() {
    var t = M.trace(mix(P40, { down: true, y: 130 }));
    return card(shape(t) + part(t, 0, WHITE, 6) + head(t.pts[0], t.pts[1], WHITE) + screen(320, 20, 230) + lab(165, 29, 'Đáy', 'Base') + lab(66, 174, 'Trắng', 'White') + T(358, 144, '?', '?', { size: 40, weight: 800, fill: RED }), 246);
  }
  function figGrazing() {
    var I = [220, 86], a = end(I, 190, -1, -1, 88);
    return card(water(86, 226) + normal(220, 16, 214) + ray(a, I, '#d97706', 'incident', 6) + head(a, I, '#d97706', 0.5) + T(262, 170, '?', '?', { size: 44, weight: 800, fill: RED }) + lab(100, 44, 'Không khí', 'Air') + lab(84, 158, 'Nước', 'Water'), 226);
  }
  function figHalfCube() {   // right isosceles prism: the ray enters one short face straight on and meets the long face at 45 degrees
    return card(poly([[130, 40], [130, 200], [290, 200]], GLASS, EDGE) + ray([20, 120], [130, 120], RED, 'incident') + head([20, 120], [130, 120], RED) + ray([130, 120], [210, 120], RED, 'inside') + head([130, 120], [210, 120], RED) +
      line([246, 84], [174, 156], '#475569', 2.5, ' stroke-dasharray="8 7" class="normal"') + lab(68, 186, 'n = 1,5', 'n = 1.5') + T(290, 104, '?', '?', { size: 44, weight: 800, fill: RED }), 226);
  }
  function figTwoFilters() {
    return card(line([26, 100], [130, 100], WHITE, 10, ' class="ray" data-kind="white"') + head([26, 100], [130, 100], WHITE) + '<rect class="filter" x="136" y="40" width="22" height="120" rx="5" fill="#ef4444" stroke="#7f1d1d" stroke-width="3"/><rect class="filter" x="244" y="40" width="22" height="120" rx="5" fill="#22c55e" stroke="#14532d" stroke-width="3"/>' +
      lab(70, 56, 'Trắng', 'White') + lab(147, 192, 'Lọc đỏ', 'Red filter') + lab(284, 192, 'Lọc lục', 'Green filter') + T(330, 114, '?', '?', { size: 44, weight: 800, fill: RED }), 228);
  }

  /* ---------- summary ---------- */
  function mini(x, down, i) {   // a small boundary, true angles; down = light comes from the air above
    var I = [x, 126], L = 50, s = '<rect x="' + (x - 58) + '" y="126" width="116" height="52" fill="' + WATER + '"/>' + line([x - 58, 126], [x + 58, 126], '#334155', 3);
    if (!down) return s + fromBelow(I, L, i, M.N.water, RED, 4);
    var a = end(I, L, -1, -1, i), b = end(I, L, 1, 1, M.refractAngle(i, 1, M.N.water).r);
    return s + ray(a, I, RED, 'incident', 4) + head(a, I, RED) + ray(I, b, RED, 'refracted', 4) + head(I, b, RED);
  }
  function figSummary() {
    var t0 = { A: 60, h: 78, x: 180, y: 302, up: 25, L: 80, X: 300 }, t = M.trace(mix(t0, { n: 1.72085 }));
    return card(lab(68, 34, 'n1 < n2', 'n1 < n2') + lab(266, 28, 'n1 > n2', 'n1 > n2') + line([146, 42], [386, 42], '#94a3b8', 3) + lab(200, 68, 'i < i_th', 'i < i_c', INK) + lab(332, 68, 'i ≥ i_th', 'i ≥ i_c') +
      mini(68, true, 60) + mini(200, false, 35) + mini(332, false, 60) + lab(68, 204, 'Khúc xạ', 'Refracts') + lab(200, 204, 'Khúc xạ', 'Refracts') + lab(332, 204, 'Phản xạ', 'Reflects', RED) +
      line([20, 240], [380, 240], '#94a3b8', 3) + shape(t) + rainbow(t0, 3) + part(t, 0, WHITE, 5) + head(t.pts[0], t.pts[1], WHITE) + lab(60, 282, 'Trắng', 'White') + lab(314, 344, 'Đỏ', 'Red', RED, 'start') + lab(314, 392, 'Tím', 'Violet', VIOLET, 'start'), 426);
  }
  function kpTotal() { return card(water(100, 200) + fromBelow([200, 100], 150, 60, M.N.water, RED, 6) + lab(200, 52, 'n1 > n2; i ≥ i_th', 'n1 > n2; i ≥ i_c'), 200); }
  function kpCritical() {
    var I = [120, 80], a = end(I, 110, -1, 1, M.criticalAngle(M.N.water, 1));
    return card(water(80, 200) + normal(120, 14, 190) + ray(a, I, RED, 'incident') + ray(I, [385, 80], BLUE, 'refracted', 6) + lab(262, 134, 'sin i_th = n2 : n1', 'sin i_c = n2 / n1'), 200);
  }
  function kpFibre() {
    var i = 75, run = 40 * Math.tan(i * DEG), s = '<rect x="0" y="50" width="400" height="90" fill="#fde68a"/><rect x="0" y="75" width="400" height="40" fill="' + GLASS + '"/>', p = [[20, 95], [20 + run / 2, 75], [20 + run * 1.5, 115], [20 + run * 2.4, 115 - 0.9 * 40]];
    for (var k = 0; k < 3; k++) s += ray(p[k], p[k + 1], RED, 'fibre', 5) + head(p[k], p[k + 1], RED);
    return card(s, 190);
  }
  function kpPrism() { var t = M.trace(mix(P60, { y: 72 })); return card(shape(t) + rainbow(mix(P60, { y: 72 }), 4.5) + part(t, 0, WHITE, 6) + screen(312, 110, 206), 214); }
  function kpColour() { return card('<circle cx="200" cy="140" r="38" fill="' + RED + '"/>' + ray([110, 30], [178, 106], WHITE, 'white', 7) + head([110, 30], [178, 106], WHITE) + ray([222, 106], [290, 30], RED, 'back', 7) + head([222, 106], [290, 30], RED), 200); }

  KL.registerLesson({
    id: 'p9-total-reflection-prism',
    version: 2,
    minutes: 30,
    summary: q(
      'Nước trong suốt, vậy mà có lúc mặt nước giữ hết ánh sáng lại như một tấm gương. Còn lăng kính tách ánh sáng trắng thành dải màu bằng cách nào?',
      'Water is clear, yet sometimes its surface keeps all the light in, like a mirror. And how does a prism split white light into colours?'
    ),
    terms: [
      { vi: 'phản xạ toàn phần', en: 'total internal reflection' },
      { vi: 'góc tới hạn', en: 'critical angle' },
      { vi: 'cáp quang', en: 'optical fibre' },
      { vi: 'lăng kính', en: 'prism' },
      { vi: 'tán sắc ánh sáng', en: 'dispersion of light' },
      { vi: 'ánh sáng đơn sắc', en: 'monochromatic light' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Phản xạ toàn phần', en: 'Total internal reflection' }, url: 'https://www.youtube.com/watch?v=Sbw1PckhH78' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Lăng kính', en: 'Prisms' }, url: 'https://www.youtube.com/watch?v=f-AQE84f4iI' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Cáp quang, ảo ảnh', en: 'Optical fibre and mirages' }, url: 'https://www.youtube.com/watch?v=jXbW1Ungx5s' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Phản xạ toàn phần và cáp quang (tiếng Anh)', 'Total internal reflection and optical fibers (English)'), url: search('total internal reflection critical angle optical fiber physics') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tán sắc ánh sáng qua lăng kính (tiếng Anh)', 'Light dispersion through a prism (English)'), url: search('dispersion of white light through glass prism colors of objects') }
    ],
    steps: {
      hook: {
        scenario: q('Một thợ lặn cầm đèn pin dưới bể bơi, chiếu một tia sáng rất xiên lên mặt nước.', 'A diver holds a torch under water in a pool and sends a very slanted beam up to the surface.'),
        figure: { svg: figHook(), alt: q('Mặt cắt bể nước. Đèn pin ở dưới nước chiếu tia sáng rất xiên lên mặt nước. Phía trên và phía dưới mặt nước đều có dấu hỏi.', 'A cut through the pool. A torch under water sends a very slanted beam to the surface. There is a question mark above and below the surface.') },
        prompt: q('Nước và không khí đều trong suốt. Tới mặt nước, tia sáng sẽ đi đâu?', 'Water and air are both clear. Where does the beam go when it reaches the surface?'),
        options: [
          { text: q('Bị hắt hết xuống nước, không có tia nào ra ngoài', 'It is all sent back into the water; nothing gets out') },
          { text: q('Ra ngoài hết, vì mặt nước trong suốt như cửa kính', 'It all gets out, because the surface is clear like a window') },
          { text: q('Một nửa ra ngoài, một nửa bị hắt trở lại nước', 'Half gets out and half is sent back into the water') }
        ],
        answer: 0,
        reveal: q('Tia sáng bị hắt hết xuống nước. Khi chiếu xiên như thế này, mặt nước giống như một tấm gương. Nếu thợ lặn chiếu gần thẳng đứng thì vẫn có ánh sáng ra ngoài. Vậy xiên tới mức nào thì mặt nước thành gương? Con thử ở bước sau.',
          'The whole beam is sent back into the water. At such a slant the surface acts like a mirror. If the diver shines almost straight up, light still gets out. So how slanted must it be? Find out in the next step.')
      },
      explore: {
        intro: q('Chọn một số, đọc dữ kiện dưới hình rồi đoán. Đoán xong con mới thấy đường đi của tia sáng. Mỗi số chỉ tính lần đoán đầu.',
          'Pick a number, read the facts under the picture and guess. The path of the light shows after your guess. Only the first guess of each number counts.'),
        widget: 'p9-total-reflection-prism/critical-angle',
        tasks: [
          { id: 'p9tr-t1', auto: true, text: q('Ở phần **Tia đi đâu?**, con đoán đúng ngay lần đầu 4 số.', 'In **Where does it go?**, get 4 numbers right on the first guess.') },
          { id: 'p9tr-t2', auto: true, text: q('Ở phần **Lăng kính**, con đoán đúng ngay lần đầu 4 số.', 'In **Prism**, get 4 numbers right on the first guess.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Khi nào ánh sáng không ra được?', 'When can light not get out?'),
            items: [
              { svg: figFan(), alt: q('Ba tia đi từ nước ra không khí, đánh số 1, 2, 3 theo góc tới tăng dần. Tia khúc xạ số 3 ngả sát mặt nước nhất.', 'Three rays go from water to air, numbered 1, 2, 3 as the angle of incidence grows. Refracted ray 3 lies closest to the surface.'),
                text: q('Từ nước ra không khí, tia khúc xạ lệch xa pháp tuyến. Góc tới càng lớn, tia khúc xạ càng ngả sát mặt nước.', 'From water to air the refracted ray bends away from the normal. The larger the angle of incidence, the closer it lies to the surface.') },
              { svg: figCritical(), alt: q('Tia khúc xạ nằm dọc theo mặt nước, vuông góc với pháp tuyến. Góc tới lúc này ghi là i_th.', 'The refracted ray runs along the surface, at a right angle to the normal. The angle of incidence is marked i_c.'),
                text: q('Tới lúc r = 90°, tia khúc xạ nằm dọc mặt nước. Góc tới khi đó gọi là **góc tới hạn**, kí hiệu i_th.', 'When r reaches 90°, the refracted ray runs along the surface. That angle of incidence is the **critical angle**, i_c.') },
              { svg: figTotal(), alt: q('Tia tới rất xiên từ dưới nước. Chỉ có tia phản xạ quay lại nước, phía trên mặt nước không có tia nào.', 'A very slanted ray from under water. Only a reflected ray goes back into the water; there is no ray above.'),
                text: q('Tăng góc tới thêm nữa thì hết tia khúc xạ. Toàn bộ ánh sáng quay lại nước. Đó là **phản xạ toàn phần**.', 'Increase the angle further and the refracted ray is gone. All the light goes back into the water. This is **total internal reflection**.') },
              { svg: figFormula(), alt: q('Góc tới hạn khi ra không khí: của nước là 48,8°, của kim cương là 24,4°.', 'Critical angles to air: 48.8° for water and 24.4° for diamond.'),
                text: q('Cho r = 90°, ta có **sin i_th = n2 : n1**. Chất có n1 càng lớn thì góc tới hạn càng nhỏ.', 'With r = 90°, **sin i_c = n2 / n1**. The larger n1 is, the smaller the critical angle.') },
              { svg: figTwo(), alt: q('Bên trái, tia đi từ không khí vào nước vẫn có tia khúc xạ. Bên phải, tia từ nước ra không khí với góc tới nhỏ cũng có tia khúc xạ.', 'Left: a ray from air into water still has a refracted ray. Right: a ray from water to air at a small angle also has one.'),
                text: q('Phải có đủ **n1 > n2** và **i ≥ i_th**. Thiếu một điều kiện thì vẫn còn tia khúc xạ, như hai hình này.', 'Both conditions are needed: **n1 > n2** and **i ≥ i_c**. If one is missing, there is still a refracted ray, as in these two pictures.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('**"Cứ chiếu thật xiên là có phản xạ toàn phần."** Không đúng. Từ không khí vào nước, chiếu xiên tới đâu vẫn có tia đi vào nước.', '**"Just slant the beam enough and it reflects totally."** Not so. From air into water, some light always enters, however slanted the beam is.') },
          {
            type: 'chain',
            title: q('Gặp phản xạ toàn phần ở đâu?', 'Where do we meet it?'),
            items: [
              { svg: figFibre(), alt: q('Sợi quang cắt dọc. Tia sáng gặp mặt tiếp xúc giữa lõi và vỏ, phản xạ nhiều lần và đi dọc theo lõi.', 'An optical fibre cut lengthwise. The ray meets the boundary between core and cladding, reflects many times and travels along the core.'),
                text: q('Lõi sợi quang có chiết suất lớn hơn lớp vỏ. Tia sáng phản xạ toàn phần nhiều lần nên đi mãi trong lõi.', 'The core of a fibre has a larger index than the cladding. Light reflects totally again and again and stays in the core.') },
              { svg: figMirage(), alt: q('Tia sáng từ bầu trời đi xiên xuống gần mặt đường nóng, cong dần rồi đi lên tới mắt.', 'A ray from the sky slants down to the hot road, curves and rises to the eye.'),
                text: q('Lớp khí nóng sát đường có chiết suất nhỏ hơn. Tia sáng rất xiên từ trời bị hắt lên mắt, trông như vũng nước.', 'Hot air just above the road has a smaller index. Very slanted light from the sky is turned up to the eye, like a puddle.') }
            ]
          },
          { type: 'text', text: q('Cáp quang gồm nhiều sợi như vậy. Người ta dùng cáp quang để truyền Internet, và làm ống nội soi giúp bác sĩ nhìn vào trong cơ thể.', 'An optical cable holds many such fibres. It carries the Internet, and doctors use fibre endoscopes to see inside the body.') },
          {
            type: 'chain',
            title: q('Lăng kính và màu sắc', 'Prisms and colours'),
            items: [
              { svg: figPrism(), alt: q('Tia đỏ chiếu ngang vào lăng kính có đáy ở dưới. Tia gãy ở mặt vào và mặt ra, tia ló chúc xuống phía đáy.', 'A level red ray enters a prism with its base at the bottom. It bends at both faces and leaves slanting down toward the base.'),
                text: q('Tia sáng gãy ở cả hai mặt lăng kính. Khi lăng kính đặt trong không khí, tia ló lệch về phía đáy.', 'A ray bends at both faces of a prism. When the prism is in air, the ray leaves bent toward the base.') },
              { svg: figSpectrum(), alt: q('Chùm ánh sáng trắng hẹp qua lăng kính, xoè ra bảy màu trên màn, từ đỏ tới tím.', 'A narrow white beam goes through a prism and spreads into seven colours on a screen, from red to violet.'),
                text: q('Chùm ánh sáng trắng hẹp xoè thành dải đỏ, da cam, vàng, lục, lam, chàm, tím. Đó là **tán sắc ánh sáng**.', 'A narrow white beam spreads into red, orange, yellow, green, blue, indigo and violet. This is **dispersion of light**.') },
              { svg: figRedViolet(), alt: q('Cùng một tia tới, tia tím ra khỏi lăng kính lệch xa phương ban đầu hơn tia đỏ.', 'From the same incoming ray, violet leaves the prism turned further from the first direction than red.'),
                text: q('Chiết suất của thuỷ tinh nhỏ nhất với màu đỏ, lớn nhất với màu tím. Vì vậy tia tím lệch nhiều nhất.', 'The index of glass is smallest for red and largest for violet. So violet bends the most.') },
              { svg: figMono(), alt: q('Tia màu lục qua lăng kính bị lệch về phía đáy, trên màn chỉ có một vệt màu lục.', 'A green ray through a prism bends toward the base; the screen shows a single green spot.'),
                text: q('Ánh sáng chỉ có một màu gọi là **ánh sáng đơn sắc**. Qua lăng kính, nó bị lệch nhưng không tách ra màu khác.', 'Light of a single colour is called **monochromatic light**. A prism bends it but does not split it into other colours.') },
              { svg: figObjects(), alt: q('Ánh sáng trắng chiếu vào quả táo đỏ, chỉ ánh sáng đỏ hắt lại. Chiếu vào quả bóng đen thì không có ánh sáng hắt lại.', 'White light falls on a red apple and only red comes back. On a black ball, no light comes back.'),
                text: q('Dưới ánh sáng trắng, vật đỏ phản xạ mạnh ánh sáng đỏ, hấp thụ các màu khác. Vật đen hấp thụ mọi màu.', 'In white light a red object reflects red strongly and absorbs the other colours. A black object absorbs every colour.') },
              { svg: figFilter(), alt: q('Ánh sáng trắng tới tấm lọc màu đỏ, phía sau chỉ còn ánh sáng đỏ.', 'White light reaches a red filter; only red light is left behind it.'),
                text: q('Tấm lọc màu đỏ cho ánh sáng đỏ đi qua và hấp thụ mạnh các màu khác.', 'A red filter lets red light through and strongly absorbs the other colours.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('**"Lăng kính nhuộm màu cho ánh sáng."** Không phải. Các màu đã có sẵn trong ánh sáng trắng, lăng kính chỉ tách chúng ra.', '**"A prism paints the light."** No. The colours are already in white light; the prism only separates them.') },
          { type: 'callout', kind: 'warning', text: q('Không chiếu bút laser vào mắt ai. Không bao giờ nhìn thẳng Mặt Trời, kể cả qua lăng kính hay tấm lọc màu.', 'Never shine a laser pointer into anyone\'s eyes. Never look straight at the Sun, not even through a prism or a colour filter.') },
          {
            type: 'check',
            question: {
              id: 'p9tr-c1', type: 'mcq',
              figure: { svg: figFlipped(), alt: q('Lăng kính lật ngược, đáy ở trên. Chùm ánh sáng trắng chiếu ngang vào, bên phải là màn có dấu hỏi.', 'A prism turned upside down, base at the top. A level white beam comes in; on the right is a screen with a question mark.') },
              prompt: q('Con lật ngược lăng kính cho đáy ở trên, rồi chiếu chùm ánh sáng trắng hẹp vào. Trên màn, dải màu xếp thế nào?', 'You turn a prism upside down, base at the top, and send in a narrow white beam. How are the colours arranged on the screen?'),
              options: [
                o('Tím ở trên cùng, đỏ ở dưới cùng', 'Violet at the top, red at the bottom', 'Tia nào cũng lệch về phía đáy, tia tím lệch nhiều nhất.', 'Every ray bends toward the base, and violet bends the most.', true),
                o('Đỏ ở trên cùng, tím ở dưới cùng', 'Red at the top, violet at the bottom', 'Hình trong bài có đáy ở dưới. Ở đây đáy nằm phía nào?', 'In the lesson picture the base was at the bottom. Where is it here?'),
                o('Đỏ ở giữa, tím ở cả hai đầu', 'Red in the middle, violet at both ends', 'Mỗi màu chỉ có một chiết suất nên chỉ lệch theo một góc. Một màu có thể tới hai chỗ không?', 'Each colour has one index, so it turns by one angle. Can one colour land in two places?'),
                o('Chỉ có một vệt trắng, không có màu', 'Just one white spot, with no colours', 'Lật ngược lăng kính thì chiết suất với mỗi màu có đổi không?', 'Does turning the prism change its index for each colour?')
              ],
              explain: q('Đáy ở trên nên mọi tia lệch lên trên. Tia lệch nhiều nhất nằm cao nhất, đó là tia tím.', 'The base is at the top, so every ray bends upward. The ray that bends most lands highest: that is violet.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary(),
          alt: q('Phần trên có ba trường hợp. Khi n1 < n2 thì có tia khúc xạ. Khi n1 > n2 và i < i_th cũng có tia khúc xạ. Khi n1 > n2 và i ≥ i_th thì chỉ có tia phản xạ. Phần dưới, ánh sáng trắng qua lăng kính tách thành dải màu từ đỏ đến tím.', 'The top part has three cases. When n1 < n2 there is a refracted ray. When n1 > n2 and i < i_c there is one too. When n1 > n2 and i ≥ i_c there is only a reflected ray. Below, white light passes a prism and splits into colours from red to violet.'),
          caption: q('So n1 với n2 trước, rồi so góc tới với góc tới hạn.', 'Compare n1 with n2 first, then the angle of incidence with the critical angle.')
        },
        keyPoints: [
          { svg: kpTotal(), alt: q('Tia sáng từ nước rất xiên tới mặt nước và phản xạ hết.', 'A very slanted ray in water reflects fully at the surface.'), text: q('Phản xạ toàn phần cần n1 > n2 và i ≥ i_th.', 'Total internal reflection needs n1 > n2 and i ≥ i_c.') },
          { svg: kpCritical(), alt: q('Tia tới ở góc tới hạn, tia khúc xạ nằm dọc mặt nước.', 'A ray at the critical angle; the refracted ray runs along the surface.'), text: q('Tính góc tới hạn bằng sin i_th = n2 : n1.', 'Find the critical angle from sin i_c = n2 / n1.') },
          { svg: kpFibre(), alt: q('Tia sáng phản xạ nhiều lần trong lõi sợi quang.', 'A ray reflects many times inside the core of a fibre.'), text: q('Sợi quang giữ ánh sáng trong lõi nhờ phản xạ toàn phần.', 'A fibre keeps light in its core by total internal reflection.') },
          { svg: kpPrism(), alt: q('Lăng kính tách chùm trắng thành dải bảy màu.', 'A prism splits a white beam into a band of seven colours.'), text: q('Lăng kính tách ánh sáng trắng, đỏ lệch ít nhất, tím lệch nhiều nhất.', 'A prism splits white light. Red bends least, violet most.') },
          { svg: kpColour(), alt: q('Vật đỏ hắt lại ánh sáng đỏ.', 'A red object sends back red light.'), text: q('Màu của vật là màu ánh sáng mà vật phản xạ tới mắt.', 'The colour of an object is the light it reflects to our eyes.') }
        ],
        links: [
          { lesson: 'p9-refraction', note: q('Ở bài khúc xạ, con đã biết tia từ nước ra không khí lệch xa pháp tuyến. Cho tia lệch tới 90°, con có góc tới hạn.', 'In the refraction lesson you saw that a ray from water to air bends away from the normal. Let it bend to 90° and you have the critical angle.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p9tr-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Nam tính góc tới hạn khi ánh sáng đi từ nước (n = 1,33) sang thuỷ tinh (n = 1,5). Nam viết sin i_th = 1,33 : 1,5 ≈ 0,89 nên i_th ≈ 62,5°. Nam sai ở đâu?', 'Nam works out the critical angle for light going from water (n = 1.33) into glass (n = 1.5). He writes sin i_c = 1.33 / 1.5 ≈ 0.89, so i_c ≈ 62.5°. Where is his mistake?'),
            options: [
              o('Chiều này không có góc tới hạn nào để tính', 'In this direction there is no critical angle to find', 'Ánh sáng đi từ n nhỏ sang n lớn thì luôn có tia khúc xạ. Góc 62,5° là của chiều ngược lại.', 'From smaller n to larger n there is always a refracted ray. 62.5° belongs to the opposite direction.', true),
              o('Phải lấy 1,5 : 1,33 rồi bấm máy tìm góc', 'He should use 1.5 / 1.33 and then find the angle', 'Con thử bấm 1,5 : 1,33. Có góc nào có sin bằng số đó không?', 'Try 1.5 / 1.33. Is there an angle whose sine is that number?'),
              o('Góc tới hạn của nước lúc nào cũng là 48,8°', 'The critical angle of water is always 48.8°', 'Công thức có cả n1 lẫn n2. Số 48,8° dành cho nước với chất nào?', 'The formula has both n1 and n2. Which second material does 48.8° belong to?'),
              o('Nam bấm máy sai, góc đó phải là 27,5°', 'He pressed a wrong key; the angle is 27.5°', 'Góc có sin 0,89 phải lớn hơn 45°. Số 27,5° là do bấm nhầm sang cos.', 'An angle with sine 0.89 must be above 45°. 27.5° comes from using cosine.')
            ],
            explain: q('Trước khi tính phải so n1 với n2. Ở đây n1 = 1,33 nhỏ hơn n2 = 1,5 nên không có phản xạ toàn phần, cũng không có góc tới hạn.', 'Compare n1 and n2 before calculating. Here n1 = 1.33 is smaller than n2 = 1.5, so there is no total internal reflection and no critical angle.')
          },
          {
            id: 'p9tr-p2', type: 'mcq', kind: 'compute',
            prompt: q('Một khối nhựa trong (n = 1,6) ngâm trong nước (n = 1,33). Tia sáng đi trong nhựa, tới mặt tiếp xúc với nước. Tính sin i_th.', 'A clear plastic block (n = 1.6) is under water (n = 1.33). A ray inside the plastic reaches the boundary with the water. Find sin i_c.'),
            options: [
              o('≈ 0,83', '≈ 0.83', 'n1 là của nhựa, n2 là của nước nên lấy 1,33 : 1,6.', 'n1 is the plastic and n2 is the water, so use 1.33 / 1.6.', true),
              o('≈ 1,20', '≈ 1.20', 'Sin của một góc có lớn hơn 1 được không? Con xem lại số nào chia cho số nào.', 'Can the sine of an angle be above 1? Check which number is divided by which.'),
              o('≈ 0,63', '≈ 0.63', 'Con lấy 1 : 1,6, tức là coi bên ngoài là không khí. Khối nhựa đang ở đâu?', 'You used 1 / 1.6, as if there were air outside. Where is the block?'),
              o('≈ 0,75', '≈ 0.75', 'Con lấy 1 : 1,33, đó là khi ánh sáng đi từ nước ra không khí. Tia sáng ở đây đi từ đâu?', 'You used 1 / 1.33, which is for light going from water to air. Where does this ray start?')
            ],
            explain: q('sin i_th = n2 : n1 = 1,33 : 1,6 ≈ 0,83. Góc tới hạn là khoảng 56°.', 'sin i_c = n2 / n1 = 1.33 / 1.6 ≈ 0.83. The critical angle is about 56°.')
          },
          {
            id: 'p9tr-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Thay đèn trắng bằng một đèn chỉ phát ánh sáng đỏ và ánh sáng lục. Chiếu chùm hẹp của đèn này qua lăng kính. Trên màn con thấy gì?', 'You replace the white lamp with one that gives only red light and green light. Its narrow beam goes through a prism. What do you see on the screen?'),
            options: [
              o('Vệt đỏ và vệt lục, vệt lục gần phía đáy hơn', 'A red and a green spot, green nearer the base', 'Có hai màu đi vào thì có hai màu đi ra. Chiết suất với màu lục lớn hơn nên tia lục lệch nhiều hơn.', 'Two colours go in, two come out. The index for green is higher, so green bends more.', true),
              o('Vệt đỏ và vệt lục, vệt đỏ gần phía đáy hơn', 'A red and a green spot, red nearer the base', 'Con so lại chiết suất của thuỷ tinh với hai màu này. Màu nào lệch nhiều hơn?', 'Compare the index of glass for the two colours. Which one bends more?'),
              o('Đủ dải bảy màu, giống như khi dùng đèn trắng', 'All seven colours, just as with the white lamp', 'Lăng kính chỉ tách những màu có sẵn. Đèn này có phát ánh sáng tím không?', 'A prism only separates colours that are there. Does this lamp give violet light?'),
              o('Một vệt màu vàng, vì đỏ và lục đã trộn lại', 'One yellow spot, because red and green have mixed', 'Trước lăng kính thì hai màu đi chung. Qua lăng kính, chúng có lệch như nhau không?', 'Before the prism the two travel together. Do they bend equally in the prism?')
            ],
            explain: q('Lăng kính không tạo thêm màu. Chùm sáng có hai màu thì tách thành hai vệt, mỗi màu lệch theo chiết suất của nó.', 'A prism adds no colours. A beam of two colours splits into two spots, each bent according to its own index.')
          },
          {
            id: 'p9tr-p4', type: 'mcq', kind: 'explain',
            prompt: q('Một kĩ sư có hai loại thuỷ tinh. Loại A có n = 1,48, loại B có n = 1,46. Kĩ sư nên làm sợi quang thế nào?', 'An engineer has two kinds of glass. Type A has n = 1.48 and type B has n = 1.46. How should the fibre be made?'),
            options: [
              o('Lõi loại A, vỏ loại B, để tia đi từ n lớn tới n nhỏ', 'Core A, cladding B, so light goes from larger n to smaller n', 'Tia trong lõi gặp vỏ có n nhỏ hơn, và đi gần dọc sợi nên góc tới rất lớn.', 'Light in the core meets a cladding of smaller n, and it runs almost along the fibre, so the angle of incidence is large.', true),
              o('Lõi loại B, vỏ loại A, để vỏ n lớn chặn ánh sáng lại', 'Core B, cladding A, so the larger n blocks the light', 'Con thử với tia đi từ n = 1,46 tới n = 1,48. Có góc tới hạn không?', 'Try a ray going from n = 1.46 to n = 1.48. Is there a critical angle?'),
              o('Lõi và vỏ đều loại A, để tia sáng khỏi gặp vật cản', 'Core and cladding both A, so nothing gets in the way', 'Hai bên cùng chiết suất thì tia sáng có đổi hướng khi tới vỏ không?', 'If both sides have the same index, does the ray change direction at the cladding?'),
              o('Cách nào cũng được, vì cả hai loại đều trong suốt', 'Either way works, because both kinds are clear', 'Trong suốt chỉ cho biết ánh sáng đi qua được. Cái gì giữ tia sáng ở lại trong lõi?', 'Clear only means light can pass. What keeps the ray inside the core?')
            ],
            explain: q('Phản xạ toàn phần cần n của lõi lớn hơn n của vỏ. Chênh nhau 0,02 vẫn đủ, vì sin i_th = 1,46 : 1,48 ≈ 0,986 và tia trong sợi đi gần song song với vỏ.', 'Total internal reflection needs a core of larger n. A gap of 0.02 is enough: sin i_c = 1.46 / 1.48 ≈ 0.986, and the light runs almost parallel to the cladding.')
          },
          {
            id: 'p9tr-p5', type: 'mcq', kind: 'connect',
            figure: { svg: figGrazing(), alt: q('Tia sáng trong không khí đi là là sát mặt nước tới điểm tới trên pháp tuyến. Dưới nước có dấu hỏi.', 'A ray in air skims just above the water to a point on the normal. There is a question mark under the water.') },
            prompt: q('Ở bài khúc xạ, con biết đảo chiều thì tia sáng đi lại đúng đường cũ. Một tia sáng đi là là sát mặt hồ rồi vào nước, góc tới gần 90°. Trong nước, góc khúc xạ gần bằng bao nhiêu?', 'In the refraction lesson you saw that light sent back follows the same path. A ray skims a lake and enters the water, with an angle of incidence near 90°. What is the angle of refraction close to?'),
            options: [
              o('Góc tới hạn của nước khi ra không khí', 'The water-to-air critical angle', 'Đảo chiều tia này, con được đúng trường hợp r = 90°.', 'Reverse this ray and you get exactly the case r = 90°.', true),
              o('90°, tia vẫn đi là là sát mặt nước', '90°, the ray keeps skimming the surface', 'Vào nước thì tia khúc xạ lệch gần hay xa pháp tuyến?', 'Going into water, does the ray bend toward or away from the normal?'),
              o('0°, tia bị kéo thẳng xuống đáy hồ', '0°, the ray is pulled straight down', 'Tia chỉ đi thẳng xuống khi chiếu vuông góc với mặt nước. Tia này chiếu thế nào?', 'A ray goes straight down only when it arrives at a right angle to the surface. How does this one arrive?'),
              o('Không có góc nào, vì tia phản xạ toàn phần', 'None, because the ray reflects totally', 'Con xem lại điều kiện về n1 và n2 khi tia đi từ không khí vào nước.', 'Check the condition on n1 and n2 for light going from air into water.')
            ],
            explain: q('Tia từ nước ra tới góc tới hạn thì đi dọc mặt nước. Đi ngược lại, tia là là mặt nước sẽ vào nước theo góc đó, khoảng 49°. Vì vậy cá thấy cả bầu trời gom trong một vòng tròn phía trên.', 'A ray in water at the critical angle leaves along the surface. In reverse, a skimming ray enters at that same angle, about 49°. That is why a fish sees the whole sky inside one circle above it.')
          },
          {
            id: 'p9tr-p6', type: 'mcq', kind: 'explain',
            figure: { svg: figTwoFilters(), alt: q('Ánh sáng trắng tới tấm lọc màu đỏ, phía sau là tấm lọc màu lục, sau cùng có dấu hỏi.', 'White light reaches a red filter; behind it is a green filter, then a question mark.') },
            prompt: q('Đặt tấm lọc màu đỏ, rồi tấm lọc màu lục, nối tiếp nhau trước đèn trắng. Nhìn vào màn phía sau hai tấm lọc, con thấy gì?', 'A red filter and then a green filter stand one after the other in front of a white lamp. What do you see on the screen behind them?'),
            options: [
              o('Gần như tối, vì hầu hết ánh sáng đã bị giữ lại', 'Almost dark, because most light is held back', 'Sau tấm đỏ chỉ còn ánh sáng đỏ, mà tấm lục hấp thụ mạnh màu này.', 'Only red light is left after the red filter, and the green filter absorbs red strongly.', true),
              o('Màu lục, vì tấm lọc lục đứng ở cuối cùng', 'Green, because the green filter comes last', 'Tấm lọc chỉ cho qua màu có sẵn. Ánh sáng tới tấm thứ hai có màu lục không?', 'A filter only passes colours that reach it. Is there any green in the light reaching the second one?'),
              o('Màu vàng, vì đỏ và lục trộn với nhau', 'Yellow, because red and green mix together', 'Muốn trộn thì phải có cả hai ánh sáng cùng tới màn. Con xem từng tấm giữ lại những màu nào.', 'To mix, both lights must reach the screen. Check which colours each filter holds back.'),
              o('Màu trắng, vì đèn phát ra ánh sáng trắng', 'White, because the lamp gives white light', 'Sau tấm lọc đầu tiên, ánh sáng còn đủ mọi màu không?', 'After the first filter, are all the colours still there?')
            ],
            explain: q('Tấm lọc không thêm màu mà chỉ bớt màu. Tấm đỏ bỏ màu lục, tấm lục lại bỏ màu đỏ, nên gần như không còn gì.', 'Filters do not add colours, they take them away. The red one removes green, the green one removes red, so almost nothing is left.')
          }
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để chọn, để kiểm tra và để giải thích.', 'Use what you have learned to choose, to check and to explain.'),
        questions: [
          {
            id: 'p9tr-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Một đoàn phim đã chặn một đoạn đường nhựa thẳng để quay cảnh "vũng nước" ảo. Nên quay lúc nào và đặt máy thế nào?', 'A film crew has closed a straight stretch of road to film a "puddle" mirage. When should they film, and where should the camera be?'),
            options: [
              o('Trưa nắng gắt, máy đặt thấp, hướng ra xa', 'Hot midday, camera low, pointing far away', 'Đường đủ nóng, và tia tới máy đi rất xiên nên góc tới ở lớp khí nóng rất lớn.', 'The road is hot enough, and the light reaching the camera is very slanted, so the angle of incidence is large.', true),
              o('Trưa nắng gắt, máy trên cao, chúc thẳng xuống', 'Hot midday, camera high, pointing straight down', 'Nhìn thẳng từ trên xuống thì góc tới ở lớp khí nóng lớn hay nhỏ?', 'Looking straight down, is the angle of incidence at the hot air large or small?'),
              o('Sáng sớm mát trời, máy đặt thấp, hướng ra xa', 'Cool early morning, camera low, pointing far away', 'Lúc này lớp khí sát đường có nóng hơn lớp khí phía trên nhiều không?', 'At that time, is the air near the road much hotter than the air above?'),
              o('Đêm mát trời, máy đặt thấp, bật đèn thật sáng', 'Cool night, camera low, with very bright lamps', 'Đèn sáng hơn có làm hai lớp khí khác chiết suất nhau không?', 'Do brighter lamps give the two layers of air different indices?')
            ],
            explain: q('Cần đủ hai điều kiện. Mặt đường nóng làm lớp khí sát đường có chiết suất nhỏ hơn, và tia sáng phải rất xiên. Lại gần thì tia bớt xiên nên "vũng nước" biến mất.', 'Two conditions are needed: a hot road that gives the air above it a smaller index, and very slanted light. Close up the light is less slanted, so the "puddle" disappears.')
          },
          {
            id: 'p9tr-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Dưới bóng đèn màu lục của cửa hàng, một cuộn len đỏ và một cuộn len đen trông y như nhau. Con muốn chọn đúng cuộn đỏ. Cách nào chắc nhất?', 'Under the green lamp of a shop, a red ball of wool and a black one look the same. You want the red one. Which way is surest?'),
            options: [
              o('Mang ra xem dưới ánh sáng trắng ban ngày', 'Look at them in white daylight', 'Trong ánh sáng trắng có màu đỏ, nên cuộn đỏ có ánh sáng đỏ để phản xạ.', 'White light contains red, so the red wool has red light to reflect.', true),
              o('Thay bằng bóng đèn lục sáng hơn gấp đôi', 'Use a green lamp that is twice as bright', 'Cuộn len đỏ làm gì với ánh sáng màu lục, dù mạnh hay yếu?', 'What does red wool do with green light, bright or dim?'),
              o('Nhìn cả hai cuộn qua một tấm lọc màu lục', 'Look at both through a green filter', 'Tấm lọc có làm xuất hiện thêm màu nào chưa có trong phòng không?', 'Can a filter bring in a colour that is not in the room?'),
              o('Đưa hai cuộn len lại thật gần để nhìn kĩ', 'Hold both of them very close and look hard', 'Nhìn gần thì thấy rõ sợi len, nhưng ánh sáng tới mắt có thêm màu không?', 'Close up you see the threads better, but does the light reaching your eyes gain any colour?')
            ],
            explain: q('Đèn lục không có ánh sáng đỏ. Cuộn đỏ hấp thụ gần hết ánh sáng lục nên trông tối như cuộn đen.', 'The green lamp has no red light. The red wool absorbs almost all the green light, so it looks as dark as the black one.')
          },
          {
            id: 'p9tr-a3', type: 'mcq', kind: 'real-world',
            figure: { svg: figHalfCube(), alt: q('Lăng kính vuông cân. Tia sáng vào thẳng góc qua mặt đứng rồi tới mặt nghiêng với góc tới 45°, ở đó có dấu hỏi.', 'A right-angled isosceles prism. A ray enters straight through the upright face and meets the slanted face at an angle of incidence of 45°, where there is a question mark.') },
            prompt: q('Trong ống nhòm, tia sáng đi trong lăng kính thuỷ tinh (n = 1,5) tới mặt nghiêng với góc tới 45°. Bên ngoài là không khí. Có cần tráng bạc mặt này để nó phản xạ như gương không? Cho sin 42° ≈ 0,67.', 'In binoculars, light inside a glass prism (n = 1.5) meets the slanted face at an angle of incidence of 45°. Outside is air. Must this face be silvered to work as a mirror? Use sin 42° ≈ 0.67.'),
            options: [
              o('Không cần, vì 45° đã vượt góc tới hạn của thuỷ tinh', 'No, because 45° is past the critical angle of the glass', 'sin i_th = 1 : 1,5 ≈ 0,67 nên góc tới hạn khoảng 42°.', 'sin i_c = 1 / 1.5 ≈ 0.67, so the critical angle is about 42°.', true),
              o('Không cần, vì thuỷ tinh lúc nào cũng phản xạ hết', 'No, because glass always reflects all the light', 'Nếu vậy thì cửa kính có cho con nhìn ra ngoài được không?', 'If so, could you see out through a window?'),
              o('Cần, vì mặt trong suốt thì ánh sáng ra hết', 'Yes, because light all leaves through a clear face', 'Mặt nước cũng trong suốt. Con nhớ lại tia đèn của người thợ lặn.', 'Water is clear too. Remember the diver\'s beam.'),
              o('Cần, vì 45° chưa tới góc tới hạn 48,8°', 'Yes, because 45° is below the critical angle of 48.8°', 'Số 48,8° là của nước. Con tính lại với chiết suất trong đề.', '48.8° belongs to water. Work it out with the index given here.')
            ],
            explain: q('Tia đi từ thuỷ tinh ra không khí nên n1 > n2, và 45° lớn hơn 42°. Đủ cả hai điều kiện, mặt kính trong suốt phản xạ hết ánh sáng.', 'The light goes from glass to air, so n1 > n2, and 45° is larger than 42°. Both conditions hold, so the clear face reflects all the light.')
          },
          {
            id: 'p9tr-a4', type: 'open', kind: 'explain',
            prompt: q('Sau cơn mưa, trời hửng nắng và có cầu vồng. Các giọt nước làm gì với ánh sáng trắng? Vì sao muốn thấy cầu vồng con phải quay lưng về phía Mặt Trời?', 'After the rain the Sun comes out and there is a rainbow. What do the drops do to white light? Why must your back be to the Sun to see it?'),
            points: [
              q('Vào và ra khỏi giọt nước, ánh sáng bị khúc xạ; mỗi màu lệch một góc khác nhau nên tách ra', 'Light refracts going into and out of a drop; each colour bends differently, so they separate'),
              q('Ánh sáng phản xạ ở mặt sau giọt nước rồi quay lại, nên Mặt Trời phải ở sau lưng con', 'Light reflects at the back of the drop and turns back, so the Sun must be behind you')
            ],
            model: q('Ánh sáng trắng vào giọt nước thì bị khúc xạ, mỗi màu lệch khác nhau nên tách ra. Tới mặt sau giọt nước, ánh sáng phản xạ quay lại, rồi khúc xạ lần nữa khi ra ngoài. Ánh sáng quay ngược về phía Mặt Trời, nên con phải đứng quay lưng về phía Mặt Trời mới đón được các màu.',
              'White light refracts as it enters a drop, and each colour bends differently, so they separate. At the back of the drop the light reflects and turns back, then refracts again on the way out. It travels back toward the Sun\'s side, so you must stand with your back to the Sun to catch the colours.'),
            explain: q('Giọt nước vừa tách màu như lăng kính, vừa hắt ánh sáng trở lại. Sách học của con có thể ghi "phản xạ toàn phần" trong giọt nước. Tính ra thì góc tới ở mặt sau luôn nhỏ hơn góc tới hạn, nên chỉ một phần ánh sáng phản xạ. Con viết theo cách nào cũng được tính điểm.',
              'A drop separates colours like a prism and also sends light back. Your school book may say "total internal reflection" in the drop. The numbers show that the angle at the back is always below the critical angle, so only part of the light reflects. Either wording gets the mark.')
          }
        ],
        mission: q('Rót nước vào cốc thuỷ tinh trong, đặt lên bàn. Con cúi xuống, nhìn chếch từ dưới lên mặt nước qua thành cốc. Mặt nước sáng như gương. Nhúng đầu một chiếc đũa vào, con sẽ thấy cả ảnh của đũa phía trên mặt nước.',
          'Pour water into a clear glass on the table. Bend down and look up at the water surface from below, through the side of the glass. The surface shines like a mirror. Dip the tip of a chopstick in and you will see its image above the surface.')
      },
      review: {
        cards: [
          { id: 'p9tr-r1', front: q('Hiện tượng phản xạ toàn phần là gì?', 'What is total internal reflection?'), back: q('Hiện tượng phản xạ toàn bộ tia tới ở mặt phân cách giữa hai môi trường trong suốt.', 'Reflection of the entire incident ray at the boundary between two transparent media.') },
          { id: 'p9tr-r2', front: q('Hai điều kiện để có phản xạ toàn phần?', 'Two conditions for total internal reflection?'), back: q('Truyền từ chiết suất lớn sang nhỏ (n1 > n2) và góc tới i ≥ i_th (sin i_th = n2 / n1).', 'From higher to lower index (n1 > n2) and incidence angle i ≥ i_c (sin i_c = n2 / n1).') },
          { id: 'p9tr-r3', front: q('Nguyên lí dẫn sáng của sợi cáp quang?', 'How does an optical fiber guide light?'), back: q('Lõi có chiết suất lớn hơn lớp vỏ (n1 > n2) nên tia sáng phản xạ toàn phần liên tiếp bên trong lõi.', 'Core index exceeds cladding index (n1 > n2), causing repeated total internal reflection.') },
          { id: 'p9tr-r4', front: q('Thứ tự 7 màu trong quang phổ ánh sáng trắng qua lăng kính?', 'Order of 7 colors in white light dispersion?'), back: q('Đỏ, da cam, vàng, lục, lam, chàm, tím (tia đỏ lệch ít nhất, tia tím lệch nhiều nhất).', 'Red, orange, yellow, green, blue, indigo, violet (red bends least, violet most).') },
          { id: 'p9tr-r5', front: q('Ánh sáng đơn sắc khác ánh sáng trắng ở điểm nào?', 'How does monochromatic light differ from white light?'), back: q('Ánh sáng đơn sắc có một màu nhất định và không bị tán sắc khi đi qua lăng kính.', 'Monochromatic light has one color and does not disperse through a prism.') },
          { id: 'p9tr-r6', front: q('Vì sao ta nhìn thấy vật màu đen dưới ánh sáng trắng?', 'Why does an object appear black under white light?'), back: q('Vì vật màu đen hấp thụ tất cả các ánh sáng màu và không phản xạ ánh sáng tới mắt.', 'Because a black object absorbs all colored light and reflects none to our eyes.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
