/* p6-energy-forms — Năng lượng, sự truyền năng lượng và một số dạng năng lượng
 * (KHTN 6, Chương IX Bài 46–47, Kết nối tri thức; trang 162–167).
 * Nguồn tham khảo: Chương trình GDPT 2018 môn KHTN 6 (Bộ GD&ĐT).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * Facts checked on 2026-12-25:
 * - Grains on a sheet stretched over a bowl jump when sound reaches them; keep the volume low
 *   (https://www.scientificamerican.com/article/make-sprinkles-dance/).
 * - Lamp in p5: 3.5 kJ in 6 minutes (360 s) is about 9.7 W, a common LED bulb (own calculation, "giả sử" in the question).
 * - p3: a dry cell is closed; when it runs down, substances inside change into others
 *   (https://theconversation.com/it-turns-out-theres-truth-to-dead-battery-bounce-after-all-38680).
 *   No published weighing was found, so the two equal readings are given as "giả sử".
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#475569', PAPER = '#f8fafc', LINE = '#334155';
  var BLUE = '#1d4ed8', GREEN = '#15803d', RUST = '#b45309', RED = '#b91c1c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r1(v) { return Math.round(v * 10) / 10; }

  /* A label: Vietnamese 23, English 18 under it; the same text in both languages is written once. */
  function T(x, y, vi, en, o) {
    o = o || {};
    var at = '" text-anchor="' + (o.anchor || 'middle') + '" font-size="';
    if (!en || en === vi) return '<text x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + 25) + at + '18" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text></g>';
  }
  function svgWrap(h, body) {
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }
  function dot(x, y, r, fill, stroke, w) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>'; }
  function oval(x, y, rx, ry, fill, stroke, w) { return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '"' : '') + '/>'; }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function curve(d, stroke, w) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function blob(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"' : '') + '/>'; }
  function arrow(x1, y1, x2, y2, col) {
    var a = Math.atan2(y2 - y1, x2 - x1);
    function p(t) { return r1(x2 - 12 * Math.cos(a + t)) + ' ' + r1(y2 - 12 * Math.sin(a + t)); }
    return curve('M ' + x1 + ' ' + y1 + ' L ' + x2 + ' ' + y2 + ' M ' + p(0.6) + ' L ' + x2 + ' ' + y2 + ' L ' + p(-0.6), col || MUTED, 3.5);
  }
  function at(x, y, k) { return function (a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }; }
  function seg(x1, y1, x2, y2, col, w) { return curve('M ' + r1(x1) + ' ' + r1(y1) + ' L ' + r1(x2) + ' ' + r1(y2), col || LINE, w || 3); }
  function floor(y) { return seg(14, y, 386, y, '#94a3b8', 3); }
  /* Bottom middle at x, y. */
  function flame(x, y, k) {
    var p = at(x, y, k);
    return blob('M ' + p(-14, 0) + ' Q ' + p(-22, -18) + ' ' + p(-4, -42) + ' Q ' + p(0, -26) + ' ' + p(8, -32) + ' Q ' + p(22, -14) + ' ' + p(14, 0) + ' Z', '#fb923c', '#c2410c', 2) + blob('M ' + p(-7, 0) + ' Q ' + p(-9, -10) + ' ' + p(0, -20) + ' Q ' + p(10, -10) + ' ' + p(7, 0) + ' Z', '#fde047');
  }
  function logs(x, y, k) { return seg(x - 34 * k, y, x + 30 * k, y - 12 * k, '#78350f', 11 * k) + seg(x - 30 * k, y - 12 * k, x + 34 * k, y, '#92400e', 11 * k); }
  function campfire(x, y, k) { return flame(x, y - 8 * k, 1.5 * k) + logs(x, y, k); }
  function windLines(x, y, w, n) { var s = ''; for (var i = 0; i < n; i++) s += curve('M ' + r1(x + (i % 2) * 6) + ' ' + r1(y + i * 14) + ' q ' + r1(w * 0.25) + ' -8 ' + r1(w * 0.5) + ' 0 q ' + r1(w * 0.25) + ' 8 ' + r1(w * 0.5) + ' 0', '#38bdf8', 3); return s; }
  function blades(x, y, r, n, fill, wide, turn) { var s = ''; for (var i = 0; i < n; i++) s += '<g transform="rotate(' + r1((turn || 0) + i * 360 / n) + ' ' + x + ' ' + y + ')">' + oval(x, y - r * 0.54, r * (wide || 0.22), r * 0.46, fill, LINE, 1.5) + '</g>'; return s; }
  /* Middle of the head at x, y; the foot is 88k lower. */
  function fan(x, y, k) { return seg(x, y + 36 * k, x, y + 84 * k, '#64748b', 7 * k) + oval(x, y + 86 * k, 26 * k, 6 * k, '#64748b', LINE) + dot(x, y, 38 * k, '#f1f5f9', LINE, 3) + blades(x, y, 34 * k, 3, '#7dd3fc', 0.34, 20) + dot(x, y, 6 * k, LINE); }
  function spin(x, y, r) { return curve('M ' + r1(x + r * 0.5) + ' ' + r1(y - r * 0.87) + ' Q ' + r1(x + r) + ' ' + r1(y - r * 0.58) + ' ' + r1(x + r) + ' ' + y + ' M ' + r1(x - r * 0.5) + ' ' + r1(y + r * 0.87) + ' Q ' + r1(x - r) + ' ' + r1(y + r * 0.58) + ' ' + r1(x - r) + ' ' + y, '#38bdf8', 3); }
  function turbine(x, y, k) { return blob('M ' + r1(x - 3 * k) + ' ' + y + ' L ' + r1(x + 3 * k) + ' ' + y + ' L ' + r1(x + 5 * k) + ' ' + r1(y + 62 * k) + ' L ' + r1(x - 5 * k) + ' ' + r1(y + 62 * k) + ' Z', '#e2e8f0', LINE, 2) + blades(x, y, 40 * k, 3, '#ffffff', 0.12, 15) + dot(x, y, 4 * k, LINE); }
  function pinwheel(x, y, k) { return seg(x, y, x, y + 58 * k, '#b45309', 4 * k) + blades(x, y, 28 * k, 4, '#f9a8d4', 0.3, 45) + dot(x, y, 4 * k, LINE); }
  /* Foot of the trunk at x, y. */
  function tree(x, y, k, fruit) {
    return box(x - 6 * k, y - 44 * k, 12 * k, 44 * k, '#92400e', LINE, 2) + dot(x - 20 * k, y - 58 * k, 22 * k, '#4ade80', GREEN, 2) + dot(x + 20 * k, y - 58 * k, 22 * k, '#4ade80', GREEN, 2) + dot(x, y - 74 * k, 25 * k, '#4ade80', GREEN, 2) + (fruit ? dot(x - 22 * k, y - 56 * k, 5 * k, RED) + dot(x + 6 * k, y - 80 * k, 5 * k, RED) + dot(x + 24 * k, y - 54 * k, 5 * k, RED) : '');
  }
  function bentTree(x, y, k) { var p = at(x, y, k); return curve('M ' + p(0, 0) + ' Q ' + p(2, -34) + ' ' + p(28, -50), '#92400e', 9 * k) + oval(x + 40 * k, y - 56 * k, 32 * k, 17 * k, '#4ade80', GREEN); }
  function plant(x, y, k) { var p = at(x, y, k); return seg(x, y, x, y - 46 * k, GREEN, 4) + blob('M ' + p(0, -20) + ' Q ' + p(14, -44) + ' ' + p(38, -34) + ' Q ' + p(26, -14) + ' ' + p(0, -20) + ' Z M ' + p(0, -32) + ' Q ' + p(-14, -56) + ' ' + p(-38, -46) + ' Q ' + p(-26, -26) + ' ' + p(0, -32) + ' Z', '#4ade80', GREEN, 2) + blob('M ' + p(-18, 0) + ' L ' + p(18, 0) + ' L ' + p(13, 24) + ' L ' + p(-13, 24) + ' Z', '#d97706', LINE, 2); }
  function rays(x, y, a, b, n, col) { var d = ''; for (var i = 0; i < n; i++) { var t = i * 2 * Math.PI / n; d += 'M ' + r1(x + a * Math.cos(t)) + ' ' + r1(y + a * Math.sin(t)) + ' L ' + r1(x + b * Math.cos(t)) + ' ' + r1(y + b * Math.sin(t)) + ' '; } return curve(d, col || '#f59e0b', 3); }
  function sun(x, y, r) { return rays(x, y, r * 1.3, r * 1.75, 8) + dot(x, y, r, '#fde047', '#d97706', 2); }
  /* Glass in the middle at x, y; the cap below. kind: 'wire' | 'tube' | 'led' */
  function bulb(x, y, k, kind, on) {
    var p = at(x, y, k), s = on ? rays(x, y, 29 * k, 38 * k, 9) : '', cap = box(x - 9 * k, y + 26 * k, 18 * k, 14 * k, '#94a3b8', LINE, 3);
    if (kind === 'tube') return s + cap + box(x - 14 * k, y + 14 * k, 28 * k, 12 * k, '#f8fafc', LINE, 3) + curve('M ' + p(-12, 12) + ' V ' + r1(y - 20 * k) + ' M ' + p(-2, 12) + ' V ' + r1(y - 20 * k) + ' M ' + p(12, 12) + ' V ' + r1(y - 20 * k) + ' M ' + p(-12, -20) + ' Q ' + p(-7, -30) + ' ' + p(-2, -20) + ' M ' + p(3, -20) + ' Q ' + p(8, -30) + ' ' + p(12, -20), on ? '#eab308' : '#94a3b8', 6 * k);
    if (kind === 'led') return s + blob('M ' + p(-20, 2) + ' Q ' + p(-20, -24) + ' ' + p(0, -24) + ' Q ' + p(20, -24) + ' ' + p(20, 2) + ' Z', on ? '#fef08a' : '#f8fafc', LINE) + blob('M ' + p(-20, 2) + ' L ' + p(20, 2) + ' L ' + p(11, 26) + ' L ' + p(-11, 26) + ' Z', '#e2e8f0', LINE) + cap;
    return s + dot(x, y, 23 * k, on ? '#fef9c3' : '#f8fafc', LINE, 2.5) + curve('M ' + p(-7, 24) + ' L ' + p(-9, 2) + ' L ' + p(-4, -6) + ' L ' + p(0, 2) + ' L ' + p(4, -6) + ' L ' + p(9, 2) + ' L ' + p(7, 24), '#c2410c', 2) + cap;
  }
  function battery(x, y, w, h) { return box(x + w, y + h * 0.3, 7, h * 0.4, '#94a3b8', LINE, 1) + box(x, y, w, h, '#1f2937', LINE, 4) + box(x + w * 0.68, y, w * 0.32, h, '#f59e0b', LINE, 4) + curve('M ' + r1(x + w * 0.84 - 5) + ' ' + r1(y + h / 2) + ' h 10 M ' + r1(x + w * 0.84) + ' ' + r1(y + h / 2 - 5) + ' v 10', INK, 2.5); }
  function steam(x, y, k) { var s = ''; [-14, 0, 14].forEach(function (d) { s += curve('M ' + r1(x + d * k) + ' ' + y + ' q ' + r1(7 * k) + ' ' + r1(-7 * k) + ' 0 ' + r1(-14 * k) + ' q ' + r1(-7 * k) + ' ' + r1(-7 * k) + ' 0 ' + r1(-14 * k), '#94a3b8', 2.5); }); return s; }
  function stoveKettle(x, y, k) { var p = at(x, y, k); return curve('M ' + p(-22, -34) + ' Q ' + p(0, -72) + ' ' + p(22, -34), LINE, 5 * k) + blob('M ' + p(26, -26) + ' L ' + p(48, -40) + ' L ' + p(52, -34) + ' L ' + p(30, -10) + ' Z', '#94a3b8', LINE, 2) + blob('M ' + p(-32, 0) + ' Q ' + p(-36, -38) + ' ' + p(0, -40) + ' Q ' + p(36, -38) + ' ' + p(32, 0) + ' Z', '#94a3b8', LINE) + dot(x, y - 43 * k, 4 * k, LINE); }
  function plugKettle(x, y, k) { var p = at(x, y, k); return blob('M ' + p(24, -52) + ' L ' + p(40, -58) + ' L ' + p(26, -38) + ' Z', '#e0f2fe', LINE, 2) + curve('M ' + p(-24, -50) + ' Q ' + p(-50, -48) + ' ' + p(-46, -26) + ' Q ' + p(-42, -10) + ' ' + p(-28, -12), LINE, 6 * k) + blob('M ' + p(-26, -56) + ' L ' + p(26, -56) + ' L ' + p(30, -6) + ' L ' + p(-30, -6) + ' Z', '#e0f2fe', LINE) + box(x - 27 * k, y - 63 * k, 54 * k, 7 * k, '#475569', LINE, 3) + box(x - 34 * k, y - 7 * k, 68 * k, 7 * k, '#475569', LINE, 3); }
  function gasFire(x, y, k) { var s = ''; [-24, -8, 8, 24].forEach(function (d) { s += blob('M ' + r1(x + (d - 5) * k) + ' ' + y + ' Q ' + r1(x + d * k) + ' ' + r1(y - 26 * k) + ' ' + r1(x + (d + 5) * k) + ' ' + y + ' Z', '#60a5fa', BLUE, 1.5); }); return s + box(x - 42 * k, y, 84 * k, 10 * k, '#475569', LINE, 3); }
  /* Top left of the top at x, y; h = height of the table. */
  function table(x, y, w, h) { return seg(x + 14, y + 8, x + 14, y + h, '#92400e', 8) + seg(x + w - 14, y + 8, x + w - 14, y + h, '#92400e', 8) + box(x, y, w, 11, '#d97706', LINE, 3); }
  function vase(x, y, k) { var p = at(x, y, k), s = curve('M ' + p(0, -36) + ' L ' + p(-14, -66) + ' M ' + p(0, -36) + ' L ' + p(0, -74) + ' M ' + p(0, -36) + ' L ' + p(15, -64), GREEN, 3); [[-14, -68], [0, -78], [15, -66]].forEach(function (c) { s += dot(x + c[0] * k, y + c[1] * k, 9 * k, '#f472b6', '#9d174d', 2) + dot(x + c[0] * k, y + c[1] * k, 3 * k, '#fde047'); }); return s + blob('M ' + p(-8, -40) + ' L ' + p(8, -40) + ' Q ' + p(8, -30) + ' ' + p(18, -18) + ' Q ' + p(20, -4) + ' ' + p(10, 0) + ' L ' + p(-10, 0) + ' Q ' + p(-20, -4) + ' ' + p(-18, -18) + ' Q ' + p(-8, -30) + ' ' + p(-8, -40) + ' Z', '#7dd3fc', LINE); }
  function ball(x, y, r) { return dot(x, y, r, '#d9f99d', '#4d7c0f', 2.5) + curve('M ' + r1(x - r * 0.75) + ' ' + r1(y - r * 0.6) + ' Q ' + x + ' ' + y + ' ' + r1(x - r * 0.75) + ' ' + r1(y + r * 0.6) + ' M ' + r1(x + r * 0.75) + ' ' + r1(y - r * 0.6) + ' Q ' + x + ' ' + y + ' ' + r1(x + r * 0.75) + ' ' + r1(y + r * 0.6), '#4d7c0f', 2); }
  function speed(x, y, n) { var s = ''; for (var i = 0; i < n; i++) s += seg(x - (i % 2) * 6, y + i * 13, x + 26, y + i * 13, '#38bdf8', 3); return s; }
  /* A toy car: wheels stand on y. */
  function car(x, y, k) { var p = at(x, y, k); return blob('M ' + p(-34, -8) + ' L ' + p(-34, -22) + ' L ' + p(-18, -24) + ' L ' + p(-10, -38) + ' L ' + p(12, -38) + ' L ' + p(20, -24) + ' L ' + p(34, -20) + ' L ' + p(34, -8) + ' Z', '#f87171', LINE) + dot(x - 19 * k, y - 8 * k, 8 * k, '#334155', INK) + dot(x + 19 * k, y - 8 * k, 8 * k, '#334155', INK) + dot(x - 19 * k, y - 8 * k, 3 * k, '#e2e8f0') + dot(x + 19 * k, y - 8 * k, 3 * k, '#e2e8f0'); }
  /* A loudspeaker box: top left at x, y. */
  function speaker(x, y, k) { return box(x, y, 50 * k, 84 * k, '#475569', LINE, 5) + dot(x + 25 * k, y + 22 * k, 11 * k, '#cbd5e1', INK, 2.5) + dot(x + 25 * k, y + 22 * k, 4 * k, INK) + dot(x + 25 * k, y + 57 * k, 19 * k, '#cbd5e1', INK, 2.5) + dot(x + 25 * k, y + 57 * k, 7 * k, INK); }
  function waves(x, y, k) { var d = ''; [16, 28, 40].forEach(function (r) { d += 'M ' + r1(x + r * k * 0.6) + ' ' + r1(y - r * k * 0.8) + ' Q ' + r1(x + r * k * 1.35) + ' ' + y + ' ' + r1(x + r * k * 0.6) + ' ' + r1(y + r * k * 0.8) + ' '; }); return curve(d, '#7c3aed', 3); }
  function face(x, y, r) { return dot(x, y, r, '#fde4cf', LINE, 2.5) + blob('M ' + r1(x - r) + ' ' + y + ' Q ' + r1(x - r) + ' ' + r1(y - r * 1.25) + ' ' + x + ' ' + r1(y - r * 1.2) + ' Q ' + r1(x + r) + ' ' + r1(y - r * 1.25) + ' ' + r1(x + r) + ' ' + y + ' Q ' + r1(x + r * 0.6) + ' ' + r1(y - r * 0.7) + ' ' + r1(x - r) + ' ' + y + ' Z', '#334155') + dot(x - r * 0.35, y + 1, 2.5, INK) + dot(x + r * 0.35, y + 1, 2.5, INK) + curve('M ' + r1(x - r * 0.3) + ' ' + r1(y + r * 0.45) + ' Q ' + x + ' ' + r1(y + r * 0.7) + ' ' + r1(x + r * 0.3) + ' ' + r1(y + r * 0.45), INK, 2); }
  function lumps(x, y, k, fill) { var s = ''; [[-24, -9, 12], [0, -8, 13], [24, -9, 12], [-13, -24, 12], [12, -25, 13], [0, -38, 10]].forEach(function (c) { s += dot(x + c[0] * k, y + c[1] * k, c[2] * k, fill, INK, 2); }); return s; }
  function coal(x, y, k) { var s = ''; [[-24, 0], [0, 0], [24, 0], [-12, -17], [12, -17], [0, -34]].forEach(function (c) { var p = at(x + c[0] * k, y + c[1] * k, k); s += blob('M ' + p(-13, 0) + ' L ' + p(-11, -13) + ' L ' + p(-1, -19) + ' L ' + p(11, -12) + ' L ' + p(13, 0) + ' Z', '#334155', '#0f172a', 2) + seg(x + (c[0] - 5) * k, y + (c[1] - 11) * k, x + c[0] * k, y + (c[1] - 14) * k, '#94a3b8', 2); }); return s; }
  function socket(x, y) { return box(x, y, 36, 44, '#ffffff', LINE, 5) + dot(x + 12, y + 22, 3.5, INK) + dot(x + 24, y + 22, 3.5, INK); }
  function card(x, y, w, h, cls) { return '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>'; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function picHook() {
    return svgWrap(236, floor(172) + speed(22, 132, 3) + ball(92, 148, 22) + table(210, 82, 168, 90) + vase(258, 82, 0.8) + battery(312, 60, 46, 20) + T(92, 200, 'Đang lăn', 'Rolling') + T(292, 200, 'Đứng yên', 'Not moving'));
  }
  /* Chain 1 */
  function picWind() {
    var s = [4, 136, 268].map(function (x) { return card(x, 8, 128, 178, 'wind-card'); }).join('');
    s += windLines(14, 40, 30, 2) + pinwheel(82, 52, 1) + windLines(144, 30, 36, 3) + turbine(210, 58, 1) + windLines(274, 26, 46, 5) + bentTree(304, 124, 1);
    return svgWrap(194, s + T(68, 150, 'Gió nhẹ', 'Breeze') + T(200, 150, 'Gió to', 'Strong') + T(332, 150, 'Bão', 'Storm'));
  }
  function picMoving() { return svgWrap(174, floor(114) + speed(24, 78, 3) + ball(94, 92, 21) + speed(214, 78, 3) + car(302, 113, 1.3) + T(200, 142, 'Động năng', 'Kinetic energy')); }
  function picHigh() {
    var s = floor(158) + tree(96, 157, 1.35, true) + curve('M 150 78 H 214', MUTED, 2) + arrow(200, 152, 200, 84, BLUE);
    return svgWrap(190, s + dot(66.3, 81.4, 9, RED, INK, 2) + T(216, 116, 'Độ cao', 'Height', { anchor: 'start', fill: BLUE }));
  }
  function picStored() {
    var s = blob('M 30 70 Q 36 118 74 118 Q 112 118 118 70 Z', '#e0f2fe', LINE) + blob('M 34 70 Q 50 38 74 42 Q 100 38 114 70 Z', '#ffffff', LINE) + battery(164, 76, 64, 30);
    s += box(292, 50, 72, 68, '#ef4444', LINE, 6) + box(304, 38, 34, 12, '#ef4444', LINE, 2) + box(346, 36, 16, 14, '#334155', LINE, 2) + curve('M 306 64 L 350 106 M 350 64 L 306 106', '#b91c1c', 4);
    return svgWrap(180, s + T(74, 148, 'Thức ăn', 'Food') + T(200, 148, 'Pin', 'Battery') + T(328, 148, 'Xăng', 'Petrol'));
  }
  function picFuel() { return svgWrap(174, logs(94, 112, 1.2) + arrow(158, 100, 212, 100) + campfire(296, 116, 1.5) + T(94, 142, 'Củi', 'Firewood') + T(296, 142, 'Củi cháy', 'Burning')); }
  function picJoule() {
    var s = floor(172) + dot(124, 154, 17, '#ef4444', INK, 2.5) + curve('M 124 138 Q 126 130 132 127', '#92400e', 3) + '<g opacity="0.45">' + dot(124, 40, 17, '#ef4444', INK, 2.5) + '</g>' + arrow(124, 128, 124, 66, BLUE);
    s += curve('M 176 40 H 200 M 176 154 H 200 M 188 40 V 154', MUTED, 2.5);
    return svgWrap(184, s + T(224, 80, '1 m') + T(290, 120, 'khoảng 1 J', 'about 1 J', { fill: RUST }));
  }
  /* Chain 2 */
  function picByForce() { return svgWrap(176, windLines(34, 48, 110, 4) + arrow(150, 70, 208, 70, '#0284c7') + turbine(276, 64, 1.3) + spin(276, 64, 58) + T(92, 138, 'Gió đẩy', 'Wind pushes')); }
  function picByHeat() { return svgWrap(178, stoveKettle(200, 96, 1.5) + steam(276, 38, 0.7) + gasFire(200, 128, 1.3) + arrow(142, 124, 142, 92, RED) + T(330, 130, 'Bếp', 'Stove') + T(76, 78, 'Ấm nước', 'Kettle')); }
  function picPlug() { return svgWrap(186, socket(40, 48) + curve('M 70 70 Q 118 70 130 110 Q 142 164 200 158 Q 236 154 262 154', '#f59e0b', 6) + fan(276, 66, 1.05) + spin(276, 66, 50) + T(84, 126, 'Ổ cắm', 'Socket')); }
  function picSunlight() { return svgWrap(176, sun(78, 62, 26) + arrow(136, 72, 222, 98, '#d97706') + arrow(128, 98, 214, 124, '#d97706') + plant(306, 118, 1.7)); }
  function picWarmer() { return svgWrap(180, plugKettle(110, 118, 1.2) + plugKettle(296, 118, 1.2) + steam(296, 36, 0.8) + T(110, 146, 'Nước lạnh', 'Cold water') + T(296, 146, 'Nước nóng', 'Hot water')); }
  function picDrum() {
    var s = box(50, 72, 92, 58, '#f87171', LINE, 4) + oval(96, 72, 46, 13, '#fef9c3', LINE, 2.5) + curve('M 60 60 Q 96 48 132 60', '#7c3aed', 2.5) + seg(120, 56, 156, 24, '#92400e', 5) + dot(119, 57, 6, '#fde68a', LINE, 2) + waves(158, 92, 1.4) + face(312, 92, 40);
    return svgWrap(150, s);
  }
  function picMap() {
    var s = ball(34, 32, 17) + table(12, 90, 44, 26) + dot(34, 82, 7, RED, INK) + battery(6, 142, 38, 22) + bulb(220, 28, 0.55, 'led', true) + flame(222, 116, 1) + socket(204, 134) + speaker(92, 194, 0.55) + waves(120, 220, 0.6);
    return svgWrap(254, s + T(64, 34, 'Động năng', 'Kinetic', { anchor: 'start' }) + T(64, 98, 'Thế năng', 'Potential', { anchor: 'start' }) + T(64, 156, 'Hoá năng', 'Chemical', { anchor: 'start' }) + T(249, 34, 'Quang năng', 'Light', { anchor: 'start' }) + T(249, 98, 'Nhiệt năng', 'Thermal', { anchor: 'start' }) + T(249, 156, 'Điện năng', 'Electrical', { anchor: 'start' }) + T(156, 218, 'Năng lượng âm', 'Sound', { anchor: 'start' }));
  }
  /* Question figures */
  function crate(x) { return box(x - 54, 96, 108, 34, '#fcd9a0', RUST, 3) + seg(x - 54, 113, x + 54, 113, RUST, 2); }
  function picCrates() {
    var nails = '';
    [[-34, 88, 14, 74], [-20, 92, 30, 84], [-36, 74, 8, 90], [-8, 68, 26, 90], [-26, 64, 18, 66]].forEach(function (n) { nails += seg(332 + n[0], n[1], 332 + n[2], n[3], '#64748b', 5); });
    return svgWrap(192, coal(68, 96, 1.2) + crate(68) + lumps(200, 98, 1.2, '#e7e5e4') + crate(200) + nails + crate(332) + T(68, 160, 'Than đá', 'Coal') + T(200, 160, 'Sỏi', 'Pebbles') + T(332, 160, 'Đinh sắt', 'Iron nails'));
  }
  function picSoup() {
    var s = steam(150, 52, 1) + seg(172, 74, 292, 24, '#94a3b8', 9) + seg(172, 74, 292, 24, '#e2e8f0', 5) + blob('M 70 72 H 230 Q 224 140 150 140 Q 76 140 70 72 Z', '#ffffff', LINE) + oval(150, 72, 80, 14, '#fb923c', LINE, 2.5);
    return svgWrap(200, s + T(150, 168, 'Canh nóng', 'Hot soup') + T(320, 60, 'Cán thìa', 'Handle'));
  }
  function picSpring() {
    var d = 'M 50 98', i;
    for (i = 0; i < 9; i++) d += ' L ' + (66 + i * 11) + ' ' + (i % 2 ? 114 : 80);
    return svgWrap(180, floor(122) + box(18, 58, 30, 62, '#94a3b8', LINE, 2) + curve(d + ' L 164 98', BLUE, 4) + box(164, 74, 8, 46, '#cbd5e1', LINE, 1) + dot(192, 102, 18, '#c4b5fd', '#6d28d9', 2.5) + box(214, 66, 12, 54, '#d97706', LINE, 2) + T(134, 28, 'Lò xo bị nén', 'Squeezed spring') + T(300, 92, 'Chốt chặn', 'Stopper') + T(192, 148, 'Viên bi', 'Marble'));
  }
  function rock(x, y) { return blob('M ' + (x - 24) + ' ' + y + ' L ' + (x - 20) + ' ' + (y - 20) + ' L ' + (x - 4) + ' ' + (y - 32) + ' L ' + (x + 17) + ' ' + (y - 24) + ' L ' + (x + 25) + ' ' + y + ' Z', '#a8a29e', LINE); }
  function picRocks() {
    var s = blob('M 226 194 L 238 62 L 386 62 L 386 194 Z', '#bbf7d0', GREEN) + floor(194) + rock(70, 193) + rock(330, 61) + arrow(200, 130, 200, 66, BLUE) + arrow(200, 130, 200, 190, BLUE);
    return svgWrap(206, s + T(70, 150, 'A') + T(288, 48, 'B') + T(152, 134, '20 m', '20 m', { fill: BLUE }));
  }
  function scale(x, read) { return box(x - 66, 82, 132, 10, '#cbd5e1', LINE, 4) + blob('M ' + (x - 50) + ' 94 L ' + (x + 50) + ' 94 L ' + (x + 64) + ' 140 L ' + (x - 64) + ' 140 Z', '#e2e8f0', LINE) + T(x, 126, read) + battery(x - 34, 54, 62, 26); }
  function picWeigh() { return svgWrap(204, scale(104, '23 g') + scale(296, '23 g') + bulb(104, 21, 0.5, 'led', true) + bulb(296, 21, 0.5, 'led', false) + T(104, 168, 'Pin mới', 'New battery') + T(296, 168, 'Pin đã hết', 'Used up')); }
  function picStraw() {
    var s = floor(116) + seg(14, 74, 82, 92, '#f472b6', 8) + windLines(92, 90, 40, 2) + car(182, 115, 1) + seg(316, 66, 316, 116, RED, 4) + blob('M 316 66 L 344 76 L 316 88 Z', '#fca5a5', RED, 2);
    return svgWrap(176, s + T(60, 144, 'Ống hút', 'Straw') + T(318, 144, 'Lần trước', 'Last time'));
  }
  function picMeter() {
    var s = floor(160) + box(38, 146, 72, 12, '#475569', LINE, 4) + curve('M 72 146 L 60 84 L 104 40', LINE, 6) + blob('M 88 30 L 116 26 L 142 60 L 100 74 Z', '#2563eb', LINE) + blob('M 104 76 L 140 62 L 176 144 L 118 144 Z', '#fef9c3');
    s += box(216, 34, 160, 94, '#e2e8f0', LINE, 8) + box(230, 48, 132, 66, '#ecfccb', LINE, 4);
    return svgWrap(172, s + T(296, 76, '3,5 kJ', '3.5 kJ'));
  }
  function thermometer(x, y) { return box(x - 6, y - 52, 12, 46, '#ffffff', LINE, 6) + dot(x, y - 4, 10, RED, LINE, 2.5) + seg(x, y - 8, x, y - 32, RED, 4); }
  function picFourWays() {
    var s = [[8, 8], [204, 8], [8, 112], [204, 112]].map(function (c) { return card(c[0], c[1], 188, 96, 'way') + speaker(c[0] + 48, c[1] + 14, 0.8); }).join('');
    s += blob('M 114 62 H 180 Q 176 92 147 92 Q 118 92 114 62 Z', '#bae6fd', LINE) + oval(147, 62, 34, 6, '#ffffff', LINE, 2) + [130, 141, 153, 163].map(function (x, i) { return oval(x, 60 + (i % 2) * 3, 3.5, 1.8, '#d97706'); }).join('');
    s += thermometer(346, 88);
    s += oval(150, 160, 22, 30, '#e0f2fe', LINE, 4) + seg(140, 172, 158, 146, '#ffffff', 4) + seg(150, 190, 150, 200, LINE, 6);
    s += box(312, 186, 66, 14, '#cbd5e1', LINE, 4) + seg(302, 182, 384, 182, LINE, 4);
    return svgWrap(216, s + T(32, 38, 'A') + T(228, 38, 'B') + T(32, 142, 'C') + T(228, 142, 'D'));
  }
  function picLaptop() { return svgWrap(158, blob('M 118 22 L 282 22 L 288 116 L 112 116 Z', '#1f2937', LINE) + blob('M 112 116 L 288 116 L 326 140 L 74 140 Z', '#94a3b8', LINE) + curve('M 120 126 H 280', '#475569', 4) + dot(306, 133, 3, '#475569')); }
  function wheel(x, y) { return dot(x, y, 34, 'none', INK, 5) + seg(x - 32, y, x + 32, y, '#94a3b8', 1.5) + seg(x, y - 32, x, y + 32, '#94a3b8', 1.5) + dot(x, y, 4, INK); }
  function picCyclist() {
    var s = floor(178) + wheel(130, 141) + wheel(258, 141) + curve('M 130 141 L 158 92 L 234 92 L 192 141 Z M 192 141 L 154 82 M 258 141 L 230 76 L 248 70', BLUE, 5) + seg(142, 80, 168, 80, INK, 7);
    s += curve('M 156 72 L 206 104 L 190 146', '#1e3a8a', 11) + seg(186, 150, 202, 150, INK, 6) + seg(158, 70, 188, 34, '#ef4444', 18) + curve('M 184 44 L 212 66 L 240 70', '#fde4cf', 7) + face(202, 18 + 4, 15);
    return svgWrap(190, speed(48, 100, 3) + s);
  }

  KL.registerLesson({
    id: 'p6-energy-forms',
    version: 2,
    minutes: 30,
    summary: q('Lọ hoa đứng yên trên bàn hay viên pin nằm trong hộp có năng lượng không? Năng lượng truyền từ vật này sang vật khác bằng cách nào?',
      'Does a vase standing on a table or a battery lying in a box have energy? How does energy pass from one thing to another?'),

    terms: [
      { vi: 'năng lượng (đơn vị J)', en: 'energy (joule, J)', note: q('giúp vật có thể tác dụng lực; 1 kJ = 1 000 J, còn 1 cal ≈ 4,2 J', 'lets a thing exert a force; 1 kJ = 1 000 J, and 1 cal ≈ 4.2 J') },
      { vi: 'nhiên liệu', en: 'fuel', note: q('vật liệu khi bị đốt cháy thì giải phóng năng lượng, tạo ra nhiệt và ánh sáng', 'a material that releases energy as heat and light when it burns') },
      { vi: 'động năng và thế năng hấp dẫn', en: 'kinetic and gravitational potential energy', note: q('động năng có ở vật đang chuyển động; thế năng hấp dẫn có ở vật nằm cao hơn mặt đất', 'kinetic energy belongs to moving things; gravitational potential energy to things above the ground') },
      { vi: 'hoá năng, điện năng, quang năng, nhiệt năng, năng lượng âm', en: 'chemical, electrical, light, thermal and sound energy', note: q('các dạng thường gặp khác, gọi tên theo nguồn sinh ra chúng', 'other common forms, named after where they come from') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Năng lượng và sự truyền năng lượng', en: 'Energy and energy transfer' }, url: 'https://www.youtube.com/watch?v=VNHUgky4BKE' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Một số dạng năng lượng', en: 'Forms of energy' }, url: 'https://www.youtube.com/watch?v=HGPUHVFh1Gg' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Các dạng năng lượng quanh em', en: 'Energy around you' }, url: 'https://www.youtube.com/watch?v=RkeghTEUd78' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Forms of energy kinetic potential chemical kids (tiếng Anh)', 'Forms of energy (English)'), url: search('forms of energy kinetic potential chemical thermal light sound kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('What is energy and how it transfers (tiếng Anh)', 'Energy transfer (English)'), url: search('what is energy force heating transfer for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Quả bóng đang lăn có năng lượng. Trên bàn có một lọ hoa đứng yên và một viên pin chưa lắp vào đâu.', 'A rolling ball has energy. On the table are a vase that is not moving and a battery that is not connected to anything.'),
        figure: { svg: picHook(), alt: q('Bên trái, quả bóng đang lăn trên sàn. Bên phải, lọ hoa và viên pin nằm yên trên bàn.', 'On the left a ball rolls on the floor. On the right a vase and a battery stand still on a table.') },
        text: q('Con đoán thử trước khi học nhé.', 'Make a guess before you learn more.'),
        prompt: q('Theo con, lọ hoa và viên pin có năng lượng không?', 'Do you think the vase and the battery have energy?'),
        options: [
          { text: q('Không vật nào có, vì cả hai đều đứng yên', 'Neither has any, because both are not moving') },
          { text: q('Cả hai vật đều có, dù chúng đang đứng yên', 'Both of them have some, even though they are still') },
          { text: q('Chỉ viên pin có, còn lọ hoa thì không có', 'Only the battery has some; the vase has none') }
        ],
        answer: 1,
        reveal: q('Lọ hoa có năng lượng vì nó ở trên cao. Viên pin có năng lượng dự trữ trong các chất bên trong.', 'The vase has energy because it is high up. The battery has energy stored in the substances inside it.')
      },

      explore: {
        intro: q('Mỗi hình dưới đây có một câu hỏi về dạng năng lượng. Con nhìn hình rồi đoán. Chỉ lần đoán đầu tiên được tính.', 'Each picture below asks about a form of energy. Look at it and guess. Only your first guess counts.'),
        widget: 'p6-energy-forms/identify-form',
        tasks: [
          { id: 'try-two', auto: true, text: q('Đoán đúng ngay lần đầu 2 hình có dạng năng lượng khác nhau.', 'Get 2 pictures with different forms of energy right the first time.') },
          { id: 'try-five', auto: true, text: q('Đoán đúng ngay lần đầu 5 hình, trong đó có hình đống lửa trại.', 'Get 5 pictures right the first time, including the campfire.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Năng lượng có ở đâu?', 'Where is energy found?'),
            items: [
              { svg: picWind(), alt: q('Gió nhẹ quay chong chóng, gió to quay tua-bin, gió bão làm cây nghiêng hẳn.', 'A breeze turns a pinwheel, a strong wind turns a turbine, a storm bends a tree.'),
                text: q('Gió có càng nhiều năng lượng thì có thể đẩy càng mạnh hoặc càng lâu.', 'The more energy the wind has, the harder or the longer it can push.') },
              { svg: picMoving(), alt: q('Quả bóng đang lăn và chiếc xe đồ chơi đang chạy.', 'A ball rolling and a toy car moving.'),
                text: q('Vật đang chuyển động thì có động năng.', 'Anything that is moving has kinetic energy.') },
              { svg: picHigh(), alt: q('Quả chín đỏ trên cành cao, mũi tên chỉ độ cao tính từ mặt đất.', 'Red fruit on a high branch, with an arrow for the height above the ground.'),
                text: q('Vật ở trên cao so với mặt đất thì có thế năng hấp dẫn, kể cả khi nằm yên.', 'Anything above the ground has gravitational potential energy, even when it is still.') },
              { svg: picStored(), alt: q('Bát cơm, viên pin và can xăng.', 'A bowl of rice, a battery and a can of petrol.'),
                text: q('Thức ăn, pin và xăng có hoá năng dự trữ trong các chất làm nên chúng.', 'Food, batteries and petrol have chemical energy stored in the substances they are made of.') },
              { svg: picFuel(), alt: q('Bó củi, rồi củi cháy thành ngọn lửa.', 'Firewood, then the same wood burning.'),
                text: q('Củi, xăng, dầu là nhiên liệu: khi cháy, chúng giải phóng năng lượng, tạo ra nhiệt và ánh sáng.', 'Firewood, petrol and oil are fuels: when they burn they release energy as heat and light.') },
              { svg: picJoule(), alt: q('Nâng một quả táo nhỏ nặng khoảng 1 N lên cao 1 m cần khoảng 1 J.', 'Lifting a small apple that weighs about 1 N up by 1 m takes about 1 J.'),
                text: q('Năng lượng đo bằng jun, kí hiệu J. Một kilôjun (kJ) bằng 1 000 J.', 'Energy is measured in joules, symbol J. One kilojoule (kJ) is 1 000 J.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'p6ef-w1',
              type: 'mcq',
              kind: 'explain',
              figure: { svg: picCrates(), alt: q('Ba thùng gỗ đựng than đá, sỏi và đinh sắt.', 'Three wooden crates holding coal, pebbles and iron nails.') },
              prompt: q('Lò nung gốm sắp nguội. Cho thùng nào vào lò thì lò nhận thêm nhiều năng lượng nhất? Cả ba thùng đang nguội và nặng như nhau.', 'A pottery kiln is cooling down. Which crate would give it the most extra energy? All three are cold and weigh the same.'),
              options: [
                { text: q('Thùng than đá', 'The crate of coal'), correct: true, feedback: q('Đúng rồi. Con đã tìm thứ có hoá năng dự trữ.', 'Right. You looked for stored chemical energy.') },
                { text: q('Thùng sỏi', 'The crate of pebbles'), feedback: q('Sỏi giữ nóng lâu, nhưng lúc này nó đang nguội. Nó có cháy được không?', 'Pebbles stay hot for long, but these are cold. Can they burn?') },
                { text: q('Thùng đinh sắt', 'The crate of iron nails'), feedback: q('Sắt nóng lên nhanh. Nhưng nó lấy nhiệt của lò hay cho lò thêm nhiệt?', 'Iron warms up fast. But does it take heat from the kiln or give it more?') }
              ],
              explain: q('Than đá là nhiên liệu nên cháy và toả nhiệt. Sỏi và sắt nguội lại lấy bớt nhiệt của lò.', 'Coal is a fuel, so it burns and gives off heat. Cold pebbles and iron take heat from the kiln instead.')
            }
          },
          {
            type: 'chain',
            title: q('Năng lượng truyền đi thế nào?', 'How does energy travel?'),
            items: [
              { svg: picByForce(), alt: q('Gió đẩy cánh tua-bin quay.', 'Wind pushes the turbine blades round.'),
                text: q('Gió đẩy cánh quạt quay: năng lượng truyền đi nhờ tác dụng lực.', 'Wind pushes the blades round: energy passes on by a force.') },
              { svg: picByHeat(), alt: q('Lửa bếp làm nóng ấm nước.', 'A stove flame heats a kettle.'),
                text: q('Bếp làm ấm nước nóng dần: năng lượng truyền đi nhờ truyền nhiệt.', 'The stove slowly heats the kettle: energy passes on by heating.') },
              { svg: picPlug(), alt: q('Dây điện nối từ ổ cắm tới chiếc quạt đang quay.', 'A cable runs from a socket to a spinning fan.'),
                text: q('Dòng điện mang điện năng từ ổ cắm tới quạt.', 'Electric current carries electrical energy from the socket to the fan.') },
              { svg: picSunlight(), alt: q('Ánh sáng Mặt Trời chiếu tới chậu cây.', 'Sunlight reaches a potted plant.'),
                text: q('Ánh sáng mang quang năng. Nhờ có nó, con nhìn thấy mọi vật và cây lớn lên.', 'Light carries light energy. It lets you see things and lets plants grow.') },
              { svg: picWarmer(), alt: q('Hai ấm nước giống nhau, một ấm lạnh, một ấm nóng bốc hơi.', 'Two identical kettles, one cold, one hot and steaming.'),
                text: q('Vật nào cũng có nhiệt năng. Cùng một ấm nước, khi nóng hơn thì nhiệt năng lớn hơn.', 'Everything has thermal energy. The same kettle of water has more of it when it is hotter.') },
              { svg: picDrum(), alt: q('Mặt trống rung, âm thanh truyền tới một bạn nhỏ.', 'A drum skin shakes and the sound reaches a child.'),
                text: q('Mặt trống rung phát ra âm thanh, mang năng lượng âm tới tai con.', 'A shaking drum skin makes sound, which carries sound energy to your ears.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Con không chạm vào ổ điện, dây hở, ngọn lửa hay màng loa đang kêu. Muốn thử mạch điện với pin 1,5 V, con làm cùng người lớn.', 'Do not touch sockets, bare wires, flames or a speaker that is playing. To try a circuit with a 1.5 V battery, work with a grown-up.')
          },
          {
            type: 'check',
            question: {
              id: 'p6ef-w2',
              type: 'mcq',
              kind: 'predict',
              figure: { svg: picSoup(), alt: q('Chiếc thìa kim loại cắm trong bát canh đang bốc hơi.', 'A metal spoon stands in a steaming bowl of soup.') },
              prompt: q('Con cắm chiếc thìa lạnh vào bát canh nóng. Lát sau cán thìa ấm lên. Năng lượng đã truyền thế nào?', 'You put a cold spoon into hot soup. Soon the handle is warm. How did the energy travel?'),
              options: [
                { text: q('Từ canh sang thìa, nhờ truyền nhiệt', 'From the soup to the spoon, by heating'), correct: true, feedback: q('Đúng rồi. Con đã xét cả chiều truyền lẫn cách truyền.', 'Right. You checked both the direction and the way.') },
                { text: q('Từ thìa sang canh, nhờ truyền nhiệt', 'From the spoon to the soup, by heating'), feedback: q('Cách truyền thì hợp lí. Con xem lại vật nào nóng lên thêm.', 'The way is fine. Check again which thing got warmer.') },
                { text: q('Từ canh sang thìa, nhờ tác dụng lực', 'From the soup to the spoon, by a force'), feedback: q('Chiều truyền thì hợp lí. Nhưng canh có đẩy hay kéo thìa không?', 'The direction is fine. But does the soup push or pull the spoon?') }
              ],
              explain: q('Vật nóng hơn truyền năng lượng cho vật lạnh hơn khi chúng chạm nhau.', 'When two things touch, the hotter one passes energy to the colder one.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Bảy dạng năng lượng, mỗi dạng một hình: bóng lăn, quả trên bàn, pin, đèn, ngọn lửa, ổ điện, loa.', 'Seven forms of energy with one picture each: rolling ball, fruit on a table, battery, lamp, flame, socket, speaker.') },
        keyPoints: [
          { svg: picWind(), alt: q('Gió nhẹ, gió to và gió bão.', 'A breeze, a strong wind and a storm.'), text: q('Nhiều năng lượng hơn thì lực có thể mạnh hơn hoặc lâu hơn.', 'More energy can mean a stronger or longer push.') },
          { svg: picByHeat(), alt: q('Bếp làm nóng ấm nước.', 'A stove heats a kettle.'), text: q('Năng lượng truyền đi nhờ tác dụng lực hoặc truyền nhiệt.', 'Energy passes on by a force or by heating.') },
          { svg: picJoule(), alt: q('Nâng quả táo nhỏ lên cao 1 m.', 'Lifting a small apple by 1 m.'), text: q('Đơn vị của năng lượng là jun (J).', 'The unit of energy is the joule (J).') }
        ],
        links: [
          { lesson: 'p6-spring', note: q('Xem lại lò xo: kéo hay nén nó, con đã truyền năng lượng cho nó.', 'Look again at springs: when you stretch or squeeze one, you pass energy to it.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p6ef-p1',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picSpring(), alt: q('Lò xo bị nén giữa tường và viên bi, có chốt chặn giữ viên bi lại.', 'A spring squeezed between a wall and a marble; a stopper holds the marble.') },
            prompt: q('Nhấc chốt ra rồi quan sát. Điều nào chứng tỏ lò xo bị nén có dự trữ năng lượng?', 'Lift the stopper and watch. What shows that the squeezed spring had stored energy?'),
            options: [
              { text: q('Viên bi đang nằm yên bị lò xo đẩy lăn đi', 'The still marble is pushed away by the spring'), correct: true, feedback: q('Đúng rồi. Lò xo đã tác dụng lực lên viên bi.', 'Right. The spring exerted a force on the marble.') },
              { text: q('Lúc chưa nhấc chốt, lò xo ngắn hơn bình thường', 'Before that, the spring was shorter than usual'), feedback: q('Điều này chỉ cho biết lò xo đang bị nén. Năng lượng của nó làm được gì?', 'This only tells you that it was squeezed. What did its energy do?') },
              { text: q('Lúc chưa nhấc chốt, lò xo và viên bi nằm yên', 'Before that, the spring and marble stayed still'), feedback: q('Vật nằm yên có thể có năng lượng, nhưng nằm yên chưa phải là bằng chứng.', 'A still thing may have energy, but being still is not proof of it.') },
              { text: q('Viên bi vẫn nặng như lúc còn bị chốt chặn', 'The marble weighs the same as it did before'), feedback: q('Khối lượng không cho biết lò xo có năng lượng hay không.', 'The mass does not tell you whether the spring has energy.') }
            ],
            explain: q('Năng lượng dự trữ khi lò xo bị nén gọi là thế năng đàn hồi. Khi bung ra, lò xo truyền nó cho viên bi.', 'The energy stored in a squeezed spring is called elastic potential energy. When let go, the spring passes it to the marble.')
          },
          {
            id: 'p6ef-p2',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picRocks(), alt: q('Tảng đá A nằm trên mặt đất, tảng đá B nằm trên đồi cao 20 m.', 'Rock A lies on the ground, rock B lies on a hill 20 m high.') },
            prompt: q('Hai tảng đá giống hệt nhau, đều nằm yên. So sánh thế năng hấp dẫn của chúng, con thấy thế nào?', 'Two identical rocks lie still. How does their gravitational potential energy compare?'),
            options: [
              { text: q('Tảng B lớn hơn tảng A', 'Rock B has more than rock A'), correct: true, feedback: q('Đúng rồi. Con đã so độ cao của hai tảng.', 'Right. You compared their heights.') },
              { text: q('Tảng A lớn hơn tảng B', 'Rock A has more than rock B'), feedback: q('Con thử nghĩ: nếu lăn xuống, tảng nào chạm đất mạnh hơn?', 'Think: if they came down, which would hit the ground harder?') },
              { text: q('Hai tảng lớn bằng nhau', 'The two have equal amounts'), feedback: q('Hai tảng giống nhau thật. Nhưng trong hình có một điều khác nhau.', 'The rocks are the same. But one thing in the picture differs.') },
              { text: q('Cả hai tảng đều không có', 'Neither rock has any at all'), feedback: q('Nằm yên thì không có động năng. Câu hỏi đang nói về dạng nào?', 'A still rock has no kinetic energy. Which form does the question ask about?') }
            ],
            explain: q('Cùng một vật, đặt càng cao thì thế năng hấp dẫn càng lớn. Muốn đưa đá lên đồi, phải tốn năng lượng.', 'The higher the same thing is, the more gravitational potential energy it has. Taking the rock uphill costs energy.')
          },
          {
            id: 'p6ef-p3',
            type: 'mcq',
            kind: 'find-error',
            figure: { svg: picWeigh(), alt: q('Hai cân, mỗi cân có một viên pin và đều chỉ 23 g. Pin mới làm đèn sáng, pin đã hết thì đèn tắt.', 'Two scales, each with a battery and each reading 23 g. The new battery lights a lamp, the used one does not.') },
            prompt: q('Minh nói: “Pin hết sẽ nhẹ đi, vì năng lượng đã chảy ra ngoài.” Giả sử con cân được như hình. Minh nhầm ở đâu?', 'Minh says, “A used battery gets lighter because its energy has flowed out.” Suppose you weigh two and get this. What is Minh’s mistake?'),
            options: [
              { text: q('Coi năng lượng như một chất cân được', 'Treating energy as a stuff you can weigh'), correct: true, feedback: q('Đúng rồi. Hai số đo trên cân đã giúp con.', 'Right. The two readings helped you.') },
              { text: q('Tin rằng pin mới có dự trữ năng lượng', 'Believing a new battery stores energy'), feedback: q('Điều này không sai: con nhìn chiếc đèn bên trái.', 'That is not wrong: look at the lamp on the left.') },
              { text: q('Tin rằng đèn sáng nhờ năng lượng của pin', 'Believing the lamp runs on battery energy'), feedback: q('Điều này không sai: pin hết thì đèn cũng tắt.', 'That is not wrong: when the battery is used up the lamp goes out.') },
              { text: q('Quên rằng pin đã hết phải nặng hơn', 'Forgetting that a used battery is heavier'), feedback: q('Con đọc lại số trên hai chiếc cân.', 'Read the numbers on both scales again.') }
            ],
            explain: q('Khi pin hoạt động, các chất bên trong biến đổi nhưng vẫn nằm trong vỏ pin. Năng lượng không phải là một chất.', 'When a battery works, the substances inside change but stay in the case. Energy is not a substance.')
          },
          {
            id: 'p6ef-p4',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picStraw(), alt: q('Ống hút thổi vào phía sau xe đồ chơi; phía trước có lá cờ ở chỗ xe dừng lần trước.', 'A straw blows at the back of a toy car; a flag ahead marks where it stopped last time.') },
            prompt: q('Lá cờ đánh dấu chỗ xe dừng lần trước. Lần này con thổi mạnh hơn và lâu hơn. Con dự đoán xe chạy thế nào?', 'The flag marks where the car stopped last time. Now you blow harder and longer. How will the car move?'),
            options: [
              { text: q('Nhanh hơn và dừng xa hơn lá cờ', 'Faster, stopping beyond the flag'), correct: true, feedback: q('Đúng rồi. Hơi thổi đã truyền cho xe nhiều năng lượng hơn.', 'Right. Your breath passed more energy to the car.') },
              { text: q('Nhanh hơn nhưng dừng đúng lá cờ', 'Faster, but stopping at the flag'), feedback: q('Nếu xe chạy nhanh hơn thì nó có dừng sớm như trước không?', 'If the car goes faster, will it stop as early as before?') },
              { text: q('Chậm hơn và dừng trước lá cờ', 'Slower, stopping before the flag'), feedback: q('Con xem luồng hơi thổi vào phía nào của xe.', 'Check which end of the car the air hits.') },
              { text: q('Như lần trước, vì xe không đổi', 'As before, as the car is the same'), feedback: q('Xe không đổi, nhưng lực đẩy lên xe có đổi không?', 'The car is the same, but is the push on it the same?') }
            ],
            explain: q('Thổi mạnh hơn thì lực đẩy lớn hơn, thổi lâu hơn thì xe được đẩy lâu hơn.', 'Blowing harder gives a bigger push, and blowing longer pushes the car for longer.')
          },
          {
            id: 'p6ef-p5',
            type: 'mcq',
            kind: 'compute',
            figure: { svg: picMeter(), alt: q('Đèn bàn đang sáng, bên cạnh là đồng hồ đo hiện 3,5 kJ.', 'A desk lamp is on; the meter beside it shows 3.5 kJ.') },
            prompt: q('Giả sử đèn LED sáng 6 phút dùng hết 3,5 kJ. Bảng ghi của lớp dùng đơn vị J. Con ghi số nào?', 'Suppose an LED lamp uses 3.5 kJ in 6 minutes. The class table is in J. Which number do you write?'),
            options: [
              { text: q('3 500 J', '3 500 J'), correct: true, feedback: q('Đúng rồi. Con đã đổi đúng đơn vị.', 'Right. You changed the unit correctly.') },
              { text: q('350 J', '350 J'), feedback: q('Con xem lại: một kilôjun có bao nhiêu jun?', 'Check again: how many joules are in one kilojoule?') },
              { text: q('35 000 J', '35 000 J'), feedback: q('Con đếm lại xem dấu phẩy phải dời mấy chữ số.', 'Count again how many places the decimal point moves.') },
              { text: q('0,0035 J', '0.0035 J'), feedback: q('Jun nhỏ hơn kilôjun, vậy số jun phải lớn hơn hay nhỏ hơn 3,5?', 'A joule is smaller than a kilojoule, so should the number be more or less than 3.5?') }
            ],
            explain: q('3,5 × 1 000 = 3 500, nên 3,5 kJ = 3 500 J.', '3.5 × 1 000 = 3 500, so 3.5 kJ = 3 500 J.')
          },
          {
            id: 'p6ef-p6',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picFourWays(), alt: q('Bốn cách, đều có một chiếc loa: A có bát căng giấy rắc hạt gạo; B có nhiệt kế; C có gương; D có cân.', 'Four ways, each with a speaker: A a paper-covered bowl with rice grains; B a thermometer; C a mirror; D a scale.') },
            prompt: q('Bố mở loa vừa đủ nghe. Con muốn nhìn thấy năng lượng âm truyền từ loa sang vật khác. Đặt gì cạnh loa?', 'Dad plays music softly. You want to see sound energy pass from the speaker to something else. What goes beside it?'),
            options: [
              { text: q('Hạt gạo trên giấy căng', 'Rice on stretched paper'), correct: true, feedback: q('Đúng rồi. Âm làm giấy rung nên hạt gạo nảy lên.', 'Right. Sound shakes the paper, so the grains jump.') },
              { text: q('Nhiệt kế đặt trên giá', 'A thermometer on a stand'), feedback: q('Nhiệt kế cho con biết điều gì? Âm có làm nó đổi rõ không?', 'What does a thermometer tell you? Would sound clearly change it?') },
              { text: q('Gương soi đặt trên bàn', 'A mirror on the table'), feedback: q('Gương cho thấy ánh sáng. Con cần thứ rung theo âm thanh.', 'A mirror shows light. You need something that shakes with sound.') },
              { text: q('Chiếc cân còn để trống', 'A scale with nothing on it'), feedback: q('Cân đo khối lượng. Âm thanh có khối lượng để cân không?', 'A scale measures mass. Does sound have mass to weigh?') }
            ],
            explain: q('Giấy và hạt gạo rung là vì nhận năng lượng âm. Con chỉ nhìn, không chạm vào loa và không để nước gần loa.', 'The paper and grains shake because they receive sound energy. Only watch; do not touch the speaker or keep water near it.')
          }
        ]
      },

      apply: {
        intro: q('Năng lượng ở ngay quanh con. Thử tìm nó trong những việc hằng ngày.', 'Energy is all around you. Look for it in everyday things.'),
        figure: { svg: picPlug(), alt: q('Quạt điện đang quay, dây nối với ổ cắm.', 'A fan spinning, its cable in a socket.') },
        mission: q('Tìm 3 vật đang hoạt động quanh góc học tập. Với mỗi vật, con ghi tên một dạng năng lượng nó đang dùng hoặc phát ra.', 'Find 3 things working around your desk. For each one, write a form of energy it is using or giving out.'),
        questions: [
          {
            id: 'p6ef-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picLaptop(), alt: q('Máy tính xách tay mở nắp, màn hình tối đen.', 'An open laptop with a dark screen.') },
            prompt: q('Màn hình máy tính tối đen. Con muốn biết máy đã tắt hẳn hay vẫn đang dùng điện. Dấu hiệu nào cho biết máy còn chạy?', 'The laptop screen is dark. Is it off, or still using electricity? Which signs tell you it is still running?'),
            options: [
              { text: q('Đèn báo sáng, quạt kêu nhẹ, vỏ ấm', 'A light is on, the fan hums, the case is warm'), correct: true, feedback: q('Đúng rồi. Ánh sáng, âm thanh và nhiệt đều do điện năng tạo ra.', 'Right. The light, sound and heat all come from electrical energy.') },
              { text: q('Nắp máy mở, bàn phím sạch và khô', 'The lid is open, the keys are clean and dry'), feedback: q('Máy tắt hẳn cũng có thể như vậy. Điều gì chỉ có khi máy chạy?', 'A laptop that is off can look like that too. What happens only when it runs?') },
              { text: q('Máy nằm yên, vỏ nguội, không kêu', 'It lies still, the case is cool, it is silent'), feedback: q('Con thử nghĩ: khi chạy, máy có toả nhiệt ra không?', 'Think: does a running laptop give off heat?') },
              { text: q('Cầm lên thấy máy nặng hơn lúc tắt', 'It feels heavier than when it is off'), feedback: q('Điện năng có phải là một chất làm máy nặng thêm không?', 'Is electrical energy a stuff that adds weight?') }
            ],
            explain: q('Con không nhìn thấy điện năng, nhưng nhận ra nó qua ánh sáng, âm thanh và nhiệt.', 'You cannot see electrical energy, but you notice it through light, sound and heat.')
          },
          {
            id: 'p6ef-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picCyclist(), alt: q('Một bạn nhỏ đang đạp xe trên đường bằng.', 'A child riding a bicycle on a flat road.') },
            prompt: q('Con đạp xe trên đường bằng. Lần ngược lại xem: năng lượng làm chân con đạp được lấy từ đâu?', 'You cycle on a flat road. Trace it back: where does the energy that moves your legs come from?'),
            options: [
              { text: q('Hoá năng của thức ăn con đã ăn', 'Chemical energy of the food you ate'), correct: true, feedback: q('Đúng rồi. Con đã lần từ chân về tới bữa ăn.', 'Right. You traced it from your legs back to a meal.') },
              { text: q('Quang năng của nắng chiếu lên da', 'Light energy of sunshine on your skin'), feedback: q('Trời tối con vẫn đạp xe được. Vậy có phải nhờ nắng không?', 'You can cycle after dark too. So is it the sunshine?') },
              { text: q('Động năng có sẵn trong bánh xe', 'Kinetic energy already in the wheels'), feedback: q('Lúc đầu xe đứng yên. Bánh xe quay là nhờ ai?', 'At first the bike stands still. Who makes the wheels turn?') },
              { text: q('Nhiệt năng của không khí ấm', 'Thermal energy of the warm air'), feedback: q('Trời lạnh con vẫn đạp xe được. Con tìm nguồn khác nhé.', 'You can cycle on a cold day too. Look for another source.') }
            ],
            explain: q('Cơ thể tiêu hoá thức ăn và lấy năng lượng từ đó. Chân đạp lại truyền năng lượng cho xe.', 'Your body digests food and gets energy from it. Your legs then pass energy to the bike.')
          },
          {
            id: 'p6ef-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Kể 3 dạng năng lượng khác nhau con gặp trong một buổi sáng ở nhà. Mỗi dạng con gặp ở vật nào?', 'Name 3 different forms of energy you meet at home one morning. In which thing do you meet each one?'),
            points: [
              q('Nêu đúng dạng thứ nhất và vật có dạng đó', 'A correct first form and the thing that has it'),
              q('Nêu đúng dạng thứ hai và vật có dạng đó', 'A correct second form and the thing that has it'),
              q('Nêu đúng dạng thứ ba và vật có dạng đó', 'A correct third form and the thing that has it')
            ],
            model: q('Bát phở có hoá năng. Bóng đèn bếp phát ra quang năng. Chuông báo thức phát ra năng lượng âm.', 'A bowl of noodle soup has chemical energy. The kitchen lamp gives out light energy. The alarm clock gives out sound energy.'),
            explain: q('Một vật có thể có nhiều dạng năng lượng cùng lúc. Con chỉ cần nêu đúng một dạng cho mỗi vật.', 'One thing can have several forms of energy at once. One correct form for each thing is enough.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-ef-def', front: q('Năng lượng giúp vật làm được gì? Đơn vị của nó là gì?', 'What does energy let a thing do? What is its unit?'), back: q('Giúp vật có thể tác dụng lực. Đơn vị là jun (J); 1 kJ = 1 000 J.', 'It lets a thing exert a force. The unit is the joule (J); 1 kJ = 1 000 J.'), figure: { svg: picJoule(), alt: q('Nâng quả táo nhỏ lên cao 1 m.', 'Lifting a small apple by 1 m.') } },
          { id: 'r-ef-tr', front: q('Năng lượng truyền từ vật này sang vật khác bằng hai cách nào?', 'In which two ways does energy pass from one thing to another?'), back: q('Nhờ tác dụng lực, như gió đẩy cánh quạt. Nhờ truyền nhiệt, như bếp đun nước.', 'By a force, like wind pushing blades. By heating, like a stove warming water.'), figure: { svg: picByForce(), alt: q('Gió đẩy cánh tua-bin.', 'Wind pushing turbine blades.') } },
          { id: 'r-ef-fuel', front: q('Nhiên liệu là gì? Kể 3 ví dụ.', 'What is a fuel? Give 3 examples.'), back: q('Là vật liệu khi cháy thì giải phóng năng lượng, tạo ra nhiệt và ánh sáng. Ví dụ: than, củi, xăng.', 'A material that releases energy as heat and light when it burns. Examples: coal, firewood, petrol.'), figure: { svg: picFuel(), alt: q('Củi cháy.', 'Burning wood.') } },
          { id: 'r-ef-kp', front: q('Động năng khác thế năng hấp dẫn thế nào?', 'How does kinetic energy differ from gravitational potential energy?'), back: q('Động năng có ở vật đang chuyển động. Thế năng hấp dẫn có ở vật nằm cao hơn mặt đất.', 'Kinetic energy belongs to moving things. Gravitational potential energy belongs to things above the ground.'), figure: { svg: picHigh(), alt: q('Quả trên cành cao.', 'Fruit on a high branch.') } },
          { id: 'r-ef-all', front: q('Kể tên 7 dạng năng lượng thường gặp.', 'Name 7 common forms of energy.'), back: q('Động năng, thế năng hấp dẫn, hoá năng, điện năng, quang năng, nhiệt năng, năng lượng âm.', 'Kinetic, gravitational potential, chemical, electrical, light, thermal and sound energy.'), figure: { svg: picMoving(), alt: q('Vật đang chuyển động.', 'Moving things.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
