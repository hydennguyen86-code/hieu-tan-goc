/* p6-energy-saving — Chuyển hoá năng lượng, năng lượng hao phí, tái tạo và tiết kiệm
 * (KHTN 6, Chương IX Bài 48–51, Kết nối tri thức; trang 168–178).
 * Nguồn tham khảo:
 * - Chương trình GDPT 2018 môn KHTN 6 (Bộ GD&ĐT).
 * - U.S. Department of Energy, Consumer Guide to Energy-Efficient Lighting (truy cập 2026-12-25):
 *   https://www.energy.gov/sites/default/files/2021-08/ES-EE%20Lighting_080921.pdf
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * Facts checked on 2026-12-25:
 * - Incandescent lamps give off 90% of the energy as heat (the DOE guide above).
 * - p4 uses assumed numbers (48 J and 3 J of light from 100 J, "giả sử"): LED bulbs on sale give about 75–217 lm/W and incandescent bulbs
 *   about 8–18 lm/W (https://en.wikipedia.org/wiki/Luminous_efficacy); at roughly 300–350 lm per watt of white light (own estimate)
 *   an LED turns about a quarter to two thirds into light, an incandescent bulb a few percent. The bars of the three lamps are a sketch.
 * - Boiling water, efficiency at the place of use: electric kettle 71% measured, about 80% estimated; gas stove about 70%, much of its heat
 *   warms the air around the flame (https://insideenergy.org/2016/02/23/boiling-water-ieq/). Open wood and coal fires: from the lesson plan.
 * - A fridge with its door open makes the room warmer (https://van.physics.illinois.edu/ask/listing/1790).
 * - Renewable sources: solar, wind, hydropower, geothermal, biomass (https://www.eia.gov/energyexplained/renewable-sources/);
 *   coal takes millions of years to form (https://www.eia.gov/energyexplained/coal/).
 * - Wood smoke holds harmful substances; cutting faster than trees grow destroys forests
 *   (https://www.eia.gov/energyexplained/biomass/biomass-and-the-environment.php).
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
  function blades(x, y, r, n, fill, wide, turn) { var s = ''; for (var i = 0; i < n; i++) s += '<g transform="rotate(' + r1((turn || 0) + i * 360 / n) + ' ' + x + ' ' + y + ')">' + oval(x, y - r * 0.54, r * (wide || 0.22), r * 0.46, fill, LINE, 1.5) + '</g>'; return s; }
  /* Middle of the head at x, y; the foot is 88k lower. */
  function fan(x, y, k) { return seg(x, y + 36 * k, x, y + 84 * k, '#64748b', 7 * k) + oval(x, y + 86 * k, 26 * k, 6 * k, '#64748b', LINE) + dot(x, y, 38 * k, '#f1f5f9', LINE, 3) + blades(x, y, 34 * k, 3, '#7dd3fc', 0.34, 20) + dot(x, y, 6 * k, LINE); }
  function spin(x, y, r) { return curve('M ' + r1(x + r * 0.5) + ' ' + r1(y - r * 0.87) + ' Q ' + r1(x + r) + ' ' + r1(y - r * 0.58) + ' ' + r1(x + r) + ' ' + y + ' M ' + r1(x - r * 0.5) + ' ' + r1(y + r * 0.87) + ' Q ' + r1(x - r) + ' ' + r1(y + r * 0.58) + ' ' + r1(x - r) + ' ' + y, '#38bdf8', 3); }
  function turbine(x, y, k) { return blob('M ' + r1(x - 3 * k) + ' ' + y + ' L ' + r1(x + 3 * k) + ' ' + y + ' L ' + r1(x + 5 * k) + ' ' + r1(y + 62 * k) + ' L ' + r1(x - 5 * k) + ' ' + r1(y + 62 * k) + ' Z', '#e2e8f0', LINE, 2) + blades(x, y, 40 * k, 3, '#ffffff', 0.12, 15) + dot(x, y, 4 * k, LINE); }
  /* Foot of the trunk at x, y. */
  function tree(x, y, k, fruit) {
    return box(x - 6 * k, y - 44 * k, 12 * k, 44 * k, '#92400e', LINE, 2) + dot(x - 20 * k, y - 58 * k, 22 * k, '#4ade80', GREEN, 2) + dot(x + 20 * k, y - 58 * k, 22 * k, '#4ade80', GREEN, 2) + dot(x, y - 74 * k, 25 * k, '#4ade80', GREEN, 2) + (fruit ? dot(x - 22 * k, y - 56 * k, 5 * k, RED) + dot(x + 6 * k, y - 80 * k, 5 * k, RED) + dot(x + 24 * k, y - 54 * k, 5 * k, RED) : '');
  }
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
  function heat(x, y, k) { return steam(x, y, k).replace(/#94a3b8/g, '#ef4444'); }
  /* Pot and kettles: bottom middle at x, y. */
  function pot(x, y, k, lid) { return box(x - 34 * k, y - 36 * k, 68 * k, 36 * k, '#cbd5e1', LINE, 5) + seg(x - 44 * k, y - 26 * k, x - 35 * k, y - 26 * k, LINE, 6 * k) + seg(x + 35 * k, y - 26 * k, x + 44 * k, y - 26 * k, LINE, 6 * k) + (lid ? box(x - 38 * k, y - 43 * k, 76 * k, 7 * k, '#94a3b8', LINE, 3) + dot(x, y - 48 * k, 5 * k, LINE) : oval(x, y - 36 * k, 33 * k, 6 * k, '#7dd3fc', LINE, 2)); }
  function stoveKettle(x, y, k) { var p = at(x, y, k); return curve('M ' + p(-22, -34) + ' Q ' + p(0, -72) + ' ' + p(22, -34), LINE, 5 * k) + blob('M ' + p(26, -26) + ' L ' + p(48, -40) + ' L ' + p(52, -34) + ' L ' + p(30, -10) + ' Z', '#94a3b8', LINE, 2) + blob('M ' + p(-32, 0) + ' Q ' + p(-36, -38) + ' ' + p(0, -40) + ' Q ' + p(36, -38) + ' ' + p(32, 0) + ' Z', '#94a3b8', LINE) + dot(x, y - 43 * k, 4 * k, LINE); }
  function plugKettle(x, y, k) { var p = at(x, y, k); return blob('M ' + p(24, -52) + ' L ' + p(40, -58) + ' L ' + p(26, -38) + ' Z', '#e0f2fe', LINE, 2) + curve('M ' + p(-24, -50) + ' Q ' + p(-50, -48) + ' ' + p(-46, -26) + ' Q ' + p(-42, -10) + ' ' + p(-28, -12), LINE, 6 * k) + blob('M ' + p(-26, -56) + ' L ' + p(26, -56) + ' L ' + p(30, -6) + ' L ' + p(-30, -6) + ' Z', '#e0f2fe', LINE) + box(x - 27 * k, y - 63 * k, 54 * k, 7 * k, '#475569', LINE, 3) + box(x - 34 * k, y - 7 * k, 68 * k, 7 * k, '#475569', LINE, 3); }
  function gasFire(x, y, k) { var s = ''; [-24, -8, 8, 24].forEach(function (d) { s += blob('M ' + r1(x + (d - 5) * k) + ' ' + y + ' Q ' + r1(x + d * k) + ' ' + r1(y - 26 * k) + ' ' + r1(x + (d + 5) * k) + ' ' + y + ' Z', '#60a5fa', BLUE, 1.5); }); return s + box(x - 42 * k, y, 84 * k, 10 * k, '#475569', LINE, 3); }
  /* Top left of the top at x, y; h = height of the table. */
  function table(x, y, w, h) { return seg(x + 14, y + 8, x + 14, y + h, '#92400e', 8) + seg(x + w - 14, y + 8, x + w - 14, y + h, '#92400e', 8) + box(x, y, w, 11, '#d97706', LINE, 3); }
  function ball(x, y, r) { return dot(x, y, r, '#d9f99d', '#4d7c0f', 2.5) + curve('M ' + r1(x - r * 0.75) + ' ' + r1(y - r * 0.6) + ' Q ' + x + ' ' + y + ' ' + r1(x - r * 0.75) + ' ' + r1(y + r * 0.6) + ' M ' + r1(x + r * 0.75) + ' ' + r1(y - r * 0.6) + ' Q ' + x + ' ' + y + ' ' + r1(x + r * 0.75) + ' ' + r1(y + r * 0.6), '#4d7c0f', 2); }
  function coal(x, y, k) { var s = ''; [[-24, 0], [0, 0], [24, 0], [-12, -17], [12, -17], [0, -34]].forEach(function (c) { var p = at(x + c[0] * k, y + c[1] * k, k); s += blob('M ' + p(-13, 0) + ' L ' + p(-11, -13) + ' L ' + p(-1, -19) + ' L ' + p(11, -12) + ' L ' + p(13, 0) + ' Z', '#334155', '#0f172a', 2) + seg(x + (c[0] - 5) * k, y + (c[1] - 11) * k, x + c[0] * k, y + (c[1] - 14) * k, '#94a3b8', 2); }); return s; }
  function socket(x, y) { return box(x, y, 36, 44, '#ffffff', LINE, 5) + dot(x + 12, y + 22, 3.5, INK) + dot(x + 24, y + 22, 3.5, INK); }
  function phone(x, y, k) { return box(x, y, 40 * k, 74 * k, '#334155', INK, 7) + box(x + 5 * k, y + 8 * k, 30 * k, 54 * k, '#dbeafe', INK, 2) + box(x + 13 * k, y + 28 * k, 14 * k, 26 * k, '#4ade80', GREEN, 2); }
  /* A power plant that burns coal; bottom left at x, y. puffs = clouds of smoke. */
  function plantCoal(x, y, k, puffs) { var s = '', i; for (i = 0; i < puffs; i++) s += dot(x + (74 + i * 15) * k, y - (106 + (i % 2) * 9) * k, (9 + i * 2) * k, '#94a3b8', MUTED); return s + blob('M ' + r1(x + 58 * k) + ' ' + y + ' L ' + r1(x + 63 * k) + ' ' + r1(y - 92 * k) + ' H ' + r1(x + 81 * k) + ' L ' + r1(x + 86 * k) + ' ' + y + ' Z', '#fca5a5', LINE) + box(x, y - 44 * k, 62 * k, 44 * k, '#cbd5e1', LINE, 2) + box(x + 9 * k, y - 32 * k, 12 * k, 12 * k, '#fde047', LINE) + box(x + 28 * k, y - 32 * k, 12 * k, 12 * k, '#fde047', LINE); }
  function barrel(x, y, k) { return box(x - 20 * k, y - 50 * k, 40 * k, 50 * k, '#475569', INK, 5) + seg(x - 20 * k, y - 34 * k, x + 20 * k, y - 34 * k, '#cbd5e1', 2.5) + seg(x - 20 * k, y - 17 * k, x + 20 * k, y - 17 * k, '#cbd5e1', 2.5); }
  function card(x, y, w, h, cls) { return '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>'; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function picHook() {
    var g = 178, s = floor(g) + '<path d="M 96 44 V 160 Q 146 -4 196 160 Q 232 50 268 160 Q 294 92 320 160 Q 336 126 352 160" fill="none" stroke="#64748b" stroke-width="2.5" stroke-dasharray="6 6"/>';
    s += ball(96, 44, 16) + ball(146, 78, 13) + ball(232, 105, 13) + ball(294, 126, 13) + curve('M 56 44 H 72 M 56 176 H 72 M 64 44 V 176', MUTED, 2.5);
    return svgWrap(192, s + T(30, 116, '1 m'));
  }
  /* Chain 1 */
  function picChange() { return svgWrap(180, socket(58, 40) + arrow(130, 66, 212, 66) + fan(296, 48, 0.85) + spin(296, 48, 42) + T(76, 148, 'Điện năng', 'Electrical') + T(296, 148, 'Động năng', 'Kinetic')); }
  /* Ten equal shares before the bounce, ten after it */
  function picLaw() {
    var s = floor(92) + ball(56, 24, 14) + arrow(56, 46, 56, 84) + floor(204) + ball(56, 136, 14) + arrow(56, 196, 56, 160), i;
    for (i = 0; i < 10; i++) s += '<rect class="before" x="' + (110 + i * 27) + '" y="34" width="22" height="26" rx="3" fill="#86efac" stroke="' + GREEN + '" stroke-width="2"/>';
    for (i = 0; i < 10; i++) s += '<rect class="' + (i < 6 ? 'left' : 'out') + '" x="' + (110 + i * 27) + '" y="116" width="22" height="26" rx="3" fill="' + (i < 6 ? '#86efac' : '#fca5a5') + '" stroke="' + (i < 6 ? GREEN : RED) + '" stroke-width="2"/>';
    return svgWrap(214, s + T(188, 171, 'Bóng giữ', 'In the ball', { fill: GREEN }) + T(326, 171, 'Nhiệt, âm', 'Heat, sound', { fill: RED }));
  }
  function mixer(x, y, k, warm) {
    var p = at(x, y, k);
    return (warm ? heat(x - 52 * k, y - 8 * k, 0.8) + heat(x + 52 * k, y - 8 * k, 0.8) : '') + box(x - 26 * k, y - 114 * k, 52 * k, 8 * k, '#475569', LINE, 3) + blob('M ' + p(-28, -106) + ' L ' + p(28, -106) + ' L ' + p(20, -40) + ' L ' + p(-20, -40) + ' Z', '#e0f2fe', LINE) + blob('M ' + p(-26, -88) + ' L ' + p(26, -88) + ' L ' + p(20, -40) + ' L ' + p(-20, -40) + ' Z', '#fdba74') + curve('M ' + p(-12, -52) + ' L ' + p(12, -46) + ' M ' + p(-12, -46) + ' L ' + p(12, -52), INK, 4) + blob('M ' + p(-24, -40) + ' L ' + p(24, -40) + ' L ' + p(32, 0) + ' L ' + p(-32, 0) + ' Z', warm ? '#fca5a5' : '#cbd5e1', LINE) + dot(x, y - 18 * k, 7 * k, '#ffffff', LINE, 2);
  }
  function picUseful() { return svgWrap(172, floor(154) + mixer(130, 153, 1.2, false) + curve('M 144 95 L 206 78', GREEN, 2.5) + T(296, 74, 'Lưỡi dao quay', 'Spinning blades', { fill: GREEN })); }
  function picWaste() { return svgWrap(172, floor(154) + mixer(130, 153, 1.2, true) + T(304, 112, 'Nóng và kêu', 'Hot and noisy', { fill: RED })); }
  function picLamps() {
    var share = { wire: 0.05, tube: 0.18, led: 0.45 }, x0 = [4, 136, 268], s = '';
    ['wire', 'tube', 'led'].forEach(function (k, i) {
      var x = x0[i];
      s += card(x, 8, 128, 180, 'lamp-card') + bulb(x + 64, 52, 1, k, true) + box(x + 12, 110, 104, 16, '#fca5a5', LINE) + '<rect class="light" x="' + (x + 12) + '" y="110" width="' + r1(104 * share[k]) + '" height="16" fill="#facc15"/>';
    });
    s += T(68, 154, 'Sợi đốt', 'Old bulb') + T(200, 154, 'Compact', 'CFL') + T(332, 154, 'LED');
    return svgWrap(246, s + box(54, 204, 20, 20, '#facc15', LINE) + T(84, 212, 'Ánh sáng', 'Light', { anchor: 'start' }) + box(236, 204, 20, 20, '#fca5a5', LINE) + T(266, 212, 'Nhiệt', 'Heat', { anchor: 'start' }));
  }
  /* Chain 2 */
  function stream(x, y) { return blob('M ' + (x - 60) + ' ' + (y - 60) + ' L ' + (x - 4) + ' ' + (y - 60) + ' L ' + (x + 14) + ' ' + y + ' L ' + (x - 60) + ' ' + y + ' Z', '#a8a29e', LINE, 2) + curve('M ' + (x - 52) + ' ' + (y - 62) + ' H ' + (x + 2) + ' Q ' + (x + 24) + ' ' + (y - 40) + ' ' + (x + 26) + ' ' + (y - 4) + ' H ' + (x + 56), '#0284c7', 8); }
  function picRenew() { return svgWrap(178, sun(68, 62, 24) + turbine(200, 52, 1) + stream(330, 112) + T(68, 146, 'Nắng', 'Sun') + T(200, 146, 'Gió', 'Wind') + T(323, 146, 'Nước chảy', 'Water')); }
  function picRenew2() {
    var s = logs(66, 112, 1) + seg(118, 114, 146, 56, '#ca8a04', 4) + seg(130, 114, 146, 56, '#ca8a04', 4) + seg(146, 114, 146, 56, '#ca8a04', 4) + seg(162, 114, 146, 56, '#ca8a04', 4) + seg(174, 114, 146, 56, '#ca8a04', 4) + seg(132, 86, 160, 86, '#92400e', 5);
    s += box(226, 78, 156, 40, '#d6a26a', LINE, 2) + blob('M 288 78 Q 304 92 320 78 L 320 100 Q 304 112 288 100 Z', '#38bdf8', LINE, 2) + curve('M 304 100 V 74', '#38bdf8', 6) + steam(304, 66, 1.1) + blob('M 262 118 Q 304 96 346 118 Z', '#ef4444');
    return svgWrap(180, s + T(110, 148, 'Củi, rơm', 'Wood, straw') + T(304, 148, 'Địa nhiệt', 'Geothermal'));
  }
  function gasTank(x, y) { return dot(x, y - 30, 24, '#e2e8f0', LINE, 2.5) + seg(x - 18, y - 14, x - 22, y, LINE, 4) + seg(x + 18, y - 14, x + 22, y, LINE, 4) + flame(x, y - 18, 0.55); }
  function picFossil() { return svgWrap(168, coal(68, 104, 1.1) + barrel(200, 104, 1.2) + gasTank(332, 104) + T(68, 134, 'Than đá', 'Coal') + T(200, 134, 'Dầu mỏ', 'Oil') + T(332, 134, 'Khí đốt', 'Gas')); }
  function picSwitch() {
    var s = box(56, 26, 62, 84, '#ffffff', LINE, 8) + box(72, 44, 30, 48, '#e2e8f0', LINE, 4) + box(72, 68, 30, 24, '#94a3b8', LINE, 4) + blob('M 176 96 L 122 82 Q 112 76 118 72 L 152 74 L 178 64 Z', '#fde4cf', LINE) + arrow(212, 78, 250, 78) + plantCoal(268, 124, 0.95, 1);
    return svgWrap(182, s + T(88, 150, 'Tắt', 'Off') + T(312, 150, 'Bớt khói', 'Less smoke'));
  }
  function picMap() {
    var s = ball(46, 40, 20) + arrow(76, 40, 108, 40) + heat(130, 54, 0.8) + bulb(46, 104, 0.8, 'led', true) + sun(46, 188, 17) + turbine(104, 172, 0.7);
    return svgWrap(236, s + T(170, 42, 'Không mất đi', 'Never lost', { anchor: 'start' }) + T(170, 114, 'Bớt hao phí', 'Waste less', { anchor: 'start' }) + T(170, 186, 'Nguồn tái tạo', 'Renewables', { anchor: 'start' }));
  }
  /* Question figures */
  function picCharger() { return svgWrap(160, socket(62, 30) + box(66, 36, 44, 34, '#ffffff', LINE, 6) + heat(88, 26, 0.6) + curve('M 110 54 Q 160 54 176 96 Q 190 132 240 118 Q 262 112 278 112', LINE, 4) + phone(278, 34, 1.15) + T(88, 118, 'Cục sạc ấm', 'Warm charger')); }
  function picVillages() {
    var s = '';
    [0, 1, 2].forEach(function (i) { s += card(8, 8 + i * 80, 384, 72, 'village') + T(30, 52 + i * 80, String(i + 1)); });
    s += sun(120, 44, 14) + turbine(220, 38, 0.56) + '<g transform="translate(196 18) scale(0.75)">' + stream(170, 62) + '</g>';
    s += coal(120, 146, 0.85) + barrel(220, 150, 0.95) + '<g transform="translate(96 48) scale(0.85)">' + gasTank(266, 120) + '</g>';
    s += turbine(120, 198, 0.56) + coal(220, 226, 0.85) + '<g transform="translate(96 128) scale(0.85)">' + gasTank(266, 120) + '</g>';
    return svgWrap(256, s);
  }
  function picTown() { return svgWrap(202, floor(142) + plantCoal(40, 141, 0.9, 4) + turbine(276, 78, 1) + turbine(342, 70, 1.1) + T(90, 170, 'Than', 'Coal') + T(308, 170, 'Gió', 'Wind')); }
  function picTorch() {
    var s = battery(30, 46, 84, 38) + arrow(126, 65, 156, 65) + box(164, 38, 64, 54, '#ffffff', LINE, 8) + arrow(236, 65, 266, 65) + bulb(326, 58, 1, 'led', true);
    return svgWrap(156, s + T(196, 73, '?') + T(72, 124, 'Hoá năng', 'Chemical') + T(326, 124, 'Sáng, ấm', 'Light, heat'));
  }
  function picEmpty() {
    var s = box(20, 10, 360, 150, '#fef9c3', LINE, 4) + seg(200, 12, 200, 30, LINE, 3) + blob('M 172 50 Q 172 30 200 30 Q 228 30 228 50 Z', '#2563eb', LINE) + dot(200, 54, 9, '#fde047', '#d97706', 2) + rays(200, 56, 20, 32, 8);
    s += table(60, 106, 110, 53) + box(262, 62, 60, 97, '#fcd9a0', LINE, 2) + dot(312, 112, 4, LINE);
    return svgWrap(170, s);
  }
  /* 250 px = 100 J */
  function picTwoLamps() {
    function row(y, k, j) { return bulb(44, y + 4, 0.95, k, true) + '<rect class="all" x="100" y="' + y + '" width="250" height="26" fill="#fca5a5" stroke="' + LINE + '" stroke-width="2"/>' + '<rect class="lit" x="100" y="' + y + '" width="' + r1(2.5 * j) + '" height="26" fill="#facc15"/>'; }
    var s = row(40, 'led', 48) + row(136, 'wire', 3);
    return svgWrap(222, s + T(160, 30, '48 J') + T(118, 126, '3 J') + T(100, 92, 'LED', 'LED', { anchor: 'start' }) + T(100, 188, 'Sợi đốt', 'Old bulb', { anchor: 'start' }) + T(330, 30, '100 J', '100 J', { fill: MUTED }) + T(330, 126, '100 J', '100 J', { fill: MUTED }));
  }
  /* Ropes of 2 m, 0.6 px = 1 cm; the arrow is the height above the lowest point */
  function picSwing() {
    var L = 120, low = 144, s = seg(8, 24, 392, 24, LINE, 6);
    [[14, 90], [150, 60], [286, 35]].forEach(function (v) {
      var h = v[1] * 0.6, x = v[0] + Math.sqrt(L * L - (L - h) * (L - h)), y = low - h;
      s += seg(v[0], 24, x, y, '#92400e', 3) + '<rect class="seat" x="' + r1(x - 13) + '" y="' + r1(y) + '" width="26" height="6" rx="2" fill="#ef4444" stroke="' + LINE + '" stroke-width="2"/>' + seg(v[0], low, x + 18, low, '#94a3b8', 2) + arrow(r1(x), low, r1(x), r1(y + 8), BLUE);
    });
    return svgWrap(188, s + T(86, 174, '90 cm') + T(212, 174, '60 cm') + T(338, 174, '35 cm'));
  }
  function picBoil() {
    var s = [[8, 8], [204, 8], [8, 122], [204, 122]].map(function (c) { return card(c[0], c[1], 188, 106, 'way'); }).join('');
    s += plugKettle(116, 106, 1.15) + pot(312, 66, 0.8, true) + curve('M 268 30 V 106 M 356 30 V 106 M 268 30 H 356', LINE, 4) + flame(312, 98, 0.65) + logs(312, 104, 0.7);
    s += stoveKettle(116, 188, 0.95) + coal(116, 214, 0.65) + flame(80, 208, 0.45) + flame(152, 208, 0.45) + pot(312, 188, 0.85, false) + steam(312, 154, 0.6) + gasFire(312, 208, 0.85);
    return svgWrap(236, s + T(32, 38, 'A') + T(228, 38, 'B') + T(32, 152, 'C') + T(228, 152, 'D'));
  }
  function shirt(x, y, k, col) { var p = at(x, y, k); return blob('M ' + p(-14, 0) + ' L ' + p(14, 0) + ' L ' + p(30, 12) + ' L ' + p(22, 24) + ' L ' + p(15, 18) + ' L ' + p(15, 48) + ' L ' + p(-15, 48) + ' L ' + p(-15, 18) + ' L ' + p(-22, 24) + ' L ' + p(-30, 12) + ' Z', col, LINE, 2); }
  function picHabits() {
    var s = [[8, 8], [204, 8], [8, 122], [204, 122]].map(function (c) { return card(c[0], c[1], 188, 106, 'way'); }).join('');
    s += seg(54, 44, 186, 44, LINE, 2.5) + shirt(98, 44, 0.9, '#60a5fa') + shirt(152, 44, 0.9, '#f9a8d4') + sun(166, 24, 7);
    s += fan(312, 44, 0.62) + spin(312, 44, 32);
    s += box(92, 132, 54, 88, '#e2e8f0', LINE, 4) + box(98, 138, 42, 76, '#bae6fd', LINE, 2) + seg(98, 164, 140, 164, LINE, 2) + seg(98, 190, 140, 190, LINE, 2) + blob('M 146 132 L 176 142 L 176 226 L 146 220 Z', '#f8fafc', LINE);
    s += plugKettle(286, 216, 1) + blob('M 336 184 H 366 L 362 216 H 340 Z', '#ffffff', LINE) + curve('M 366 190 Q 378 196 364 206', LINE, 3);
    return svgWrap(236, s + T(32, 38, 'A') + T(228, 38, 'B') + T(32, 152, 'C') + T(228, 152, 'D'));
  }
  /* Ten trees cut, four young trees planted */
  function picForest() {
    var s = floor(84) + floor(216), i;
    for (i = 0; i < 10; i++) s += '<g class="cut">' + box(40 + i * 33 - 9, 62, 18, 22, '#92400e', LINE, 2) + oval(40 + i * 33, 62, 9, 4, '#fcd9a0', LINE, 1.5) + '</g>';
    for (i = 0; i < 4; i++) s += '<g class="grown">' + tree(60 + i * 60, 215, 0.56) + '</g>';
    return svgWrap(228, s + T(200, 24, 'Mỗi năm chặt', 'Cut every year') + T(200, 118, 'Mỗi năm mọc lại', 'Grown back every year'));
  }

  KL.registerLesson({
    id: 'p6-energy-saving',
    version: 2,
    minutes: 30,
    summary: q('Vì sao quả bóng nảy thấp dần? Phần năng lượng ấy đi đâu, và làm sao để dùng năng lượng đỡ lãng phí?',
      'Why does a ball bounce lower each time? Where does that energy go, and how can you waste less?'),

    terms: [
      { vi: 'định luật bảo toàn năng lượng', en: 'law of conservation of energy', note: q('năng lượng không tự sinh ra hoặc tự mất đi, chỉ đổi từ dạng này sang dạng khác hoặc truyền từ vật này sang vật khác', 'energy is never made from nothing or lost; it only changes form or passes from one thing to another') },
      { vi: 'năng lượng hao phí', en: 'wasted energy', note: q('phần năng lượng không giúp vào việc con cần; nó vẫn còn, thường ở dạng nhiệt năng', 'the part of the energy that does not help with the job; it still exists, usually as heat') },
      { vi: 'nguồn năng lượng tái tạo', en: 'renewable energy source', note: q('nguồn được thiên nhiên bổ sung liên tục: nắng, gió, nước chảy, sinh khối, địa nhiệt', 'a source that nature keeps refilling: sun, wind, flowing water, biomass, geothermal') },
      { vi: 'nguồn năng lượng không tái tạo', en: 'non-renewable energy source', note: q('nguồn cần hàng triệu năm mới hình thành: than đá, dầu mỏ, khí tự nhiên; urani cũng thuộc nhóm này', 'a source that takes millions of years to form: coal, oil, natural gas; uranium belongs here too') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Sự chuyển hoá năng lượng', en: 'Energy conversion' }, url: 'https://www.youtube.com/watch?v=amRpgxcRKtQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Năng lượng tái tạo', en: 'Renewable energy' }, url: 'https://www.youtube.com/watch?v=2jQIAVsNX90' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tiết kiệm năng lượng', en: 'Saving energy' }, url: 'https://www.youtube.com/watch?v=y6Fy1nkJadg' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Conservation of energy and energy waste kids (tiếng Anh)', 'Energy conservation (English)'), url: search('conservation of energy useful and wasted energy for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Renewable vs non-renewable energy for kids (tiếng Anh)', 'Renewable energy (English)'), url: search('renewable vs non-renewable energy sources saving energy kids') }
    ],

    steps: {
      hook: {
        scenario: q('Con thả quả bóng tennis từ độ cao 1 m. Bóng nảy lên, nhưng lần nào cũng thấp hơn lần trước.', 'You drop a tennis ball from 1 m. It bounces, but each bounce is lower than the one before.'),
        figure: { svg: picHook(), alt: q('Đường đi của quả bóng thả từ 1 m, các lần nảy thấp dần.', 'The path of a ball dropped from 1 m, with lower and lower bounces.') },
        text: q('Lúc ở trên cao, bóng có nhiều năng lượng. Về sau bóng có ít hơn.', 'High up, the ball had plenty of energy. Later it has less.'),
        prompt: q('Theo con, phần năng lượng bóng không còn nữa đã ra sao?', 'What do you think happened to the energy the ball no longer has?'),
        options: [
          { text: q('Nó đã mất hẳn, không còn ở đâu cả', 'It is gone and no longer exists anywhere') },
          { text: q('Nó vẫn còn, nhưng đã sang dạng khác', 'It still exists, but in other forms') },
          { text: q('Nó vẫn nằm nguyên trong quả bóng', 'It is all still there inside the ball') }
        ],
        answer: 1,
        reveal: q('Mỗi lần chạm sàn, bóng và sàn ấm lên một chút rất nhỏ và phát ra tiếng. Phần năng lượng ấy nằm trong nhiệt và âm thanh.', 'At each hit the ball and the floor get warmer by a tiny bit and make a sound. That part of the energy is now in the heat and the sound.')
      },

      explore: {
        intro: q('Con chọn một thiết bị rồi đoán hai điều: phần năng lượng nào có ích, phần nào hao phí. Chỉ lần đoán đầu tiên được tính.', 'Pick a device and guess two things: which part of the energy is useful and which part is wasted. Only your first guess counts.'),
        widget: 'p6-energy-saving/energy-flow',
        tasks: [
          { id: 'try-two', auto: true, text: q('Đoán đúng ngay lần đầu cả hai phần của 2 thiết bị.', 'Get both parts right the first time for 2 devices.') },
          { id: 'try-all', auto: true, text: q('Đoán đúng ngay lần đầu cả hai phần của đủ 4 thiết bị.', 'Get both parts right the first time for all 4 devices.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Năng lượng đổi dạng', 'Energy changes form'),
            items: [
              { svg: picChange(), alt: q('Ổ điện, mũi tên, rồi chiếc quạt đang quay.', 'A socket, an arrow, then a spinning fan.'),
                text: q('Năng lượng có thể chuyển hoá từ dạng này sang dạng khác.', 'Energy can change from one form into another.') },
              { svg: picLaw(), alt: q('Trước khi bóng nảy có 10 phần năng lượng. Sau khi nảy, bóng giữ 6 phần, 4 phần thành nhiệt và âm.', 'Before the bounce there are 10 shares of energy. After it the ball keeps 6 and 4 have become heat and sound.'),
                text: q('Năng lượng không tự sinh ra và không tự mất đi. Đó là định luật bảo toàn năng lượng.', 'Energy is never made from nothing and never lost. This is the law of conservation of energy.') },
              { svg: picUseful(), alt: q('Máy xay sinh tố, lưỡi dao đang quay.', 'A blender with its blades spinning.'),
                text: q('Bật máy xay, con cần lưỡi dao quay. Phần năng lượng làm dao quay là phần có ích.', 'With a blender you want the blades to spin. The energy that spins them is the useful part.') },
              { svg: picWaste(), alt: q('Thân máy xay nóng lên và phát ra tiếng ồn.', 'The body of the blender gets hot and makes noise.'),
                text: q('Phần làm máy nóng và kêu là phần hao phí. Lần chuyển hoá nào cũng có hao phí.', 'The part that makes it hot and noisy is wasted. Every change of form wastes some energy.') },
              { svg: picLamps(), alt: q('Ba loại đèn, mỗi đèn một thanh. Phần ánh sáng ở đèn sợi đốt ngắn nhất, ở đèn LED dài nhất. Hình minh hoạ.', 'Three lamps with a bar each. The light part is shortest for the old bulb and longest for the LED. A sketch.'),
                text: q('Đèn nào cũng toả nhiệt, nhưng đèn LED dành cho ánh sáng một phần lớn hơn.', 'Every lamp gives off heat, but an LED turns a larger part into light.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'p6es-w1',
              type: 'mcq',
              kind: 'explain',
              figure: { svg: picCharger(), alt: q('Cục sạc cắm ở ổ điện đang ấm lên, dây nối tới điện thoại.', 'A charger in a socket is getting warm; its cable runs to a phone.') },
              prompt: q('Điện thoại đang sạc và cục sạc ấm lên. Hơi ấm ấy là gì?', 'A phone is charging and the charger gets warm. What is that warmth?'),
              options: [
                { text: q('Phần điện năng hao phí, đã thành nhiệt', 'Wasted electrical energy, now heat'), correct: true, feedback: q('Đúng rồi. Con sạc để pin đầy, không phải để cục sạc ấm.', 'Right. You charge to fill the battery, not to warm the charger.') },
                { text: q('Phần điện năng có ích, đang vào pin', 'Useful electrical energy, entering the phone'), feedback: q('Hơi ấm đang ở cục sạc. Nó có giúp pin đầy thêm không?', 'The warmth is at the charger. Does it help fill the battery?') },
                { text: q('Năng lượng mới, do cục sạc tự sinh ra', 'New energy, made by the charger itself'), feedback: q('Con xem lại dòng nói về định luật bảo toàn nhé.', 'Look again at the line about the conservation law.') }
              ],
              explain: q('Điện năng đi vào cục sạc chia làm hai: phần lớn sang điện thoại, một phần toả ra ngoài.', 'The energy that enters the charger splits: most goes to the phone and some escapes.')
            }
          },
          {
            type: 'chain',
            title: q('Năng lượng lấy từ đâu?', 'Where do we get energy?'),
            items: [
              { svg: picRenew(), alt: q('Mặt Trời, tua-bin gió và dòng nước chảy.', 'The Sun, a wind turbine and flowing water.'),
                text: q('Nắng, gió, nước chảy là nguồn tái tạo, vì thiên nhiên bổ sung chúng liên tục.', 'Sun, wind and flowing water are renewable, because nature keeps refilling them.') },
              { svg: picRenew2(), alt: q('Bó củi, bó rơm và suối nước nóng có sức nóng từ lòng đất.', 'Firewood, straw and a hot spring heated from below the ground.'),
                text: q('Sinh khối, như củi và rơm, và sức nóng trong lòng đất cũng là nguồn tái tạo.', 'Biomass, such as wood and straw, and the heat inside the Earth are renewable too.') },
              { svg: picFossil(), alt: q('Đống than đá, thùng dầu và bồn khí đốt.', 'A pile of coal, a barrel of oil and a gas tank.'),
                text: q('Than đá, dầu mỏ, khí đốt là nguồn không tái tạo, vì cần hàng triệu năm mới hình thành.', 'Coal, oil and gas are non-renewable, because they take millions of years to form.') },
              { svg: picSwitch(), alt: q('Một bàn tay tắt công tắc; nhà máy điện than nhả ít khói.', 'A hand turns off a switch; a coal power plant gives off little smoke.'),
                text: q('Dùng ít điện hơn thì nhà con đỡ tốn tiền, nhà máy cũng bớt phải đốt than.', 'Using less electricity saves your family money, and power plants burn less coal.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Rút phích cắm và thay bóng đèn là việc của người lớn. Con chỉ bấm công tắc khi tay khô, và không chạm vào bóng đèn hay bếp đang nóng.', 'Unplugging things and changing bulbs are jobs for grown-ups. Press switches only with dry hands, and never touch a hot bulb or stove.')
          },
          {
            type: 'check',
            question: {
              id: 'p6es-w2',
              type: 'mcq',
              kind: 'predict',
              figure: { svg: picVillages(), alt: q('Làng 1: Mặt Trời, tua-bin gió, dòng nước. Làng 2: than, dầu, khí đốt. Làng 3: tua-bin gió, than, khí đốt.', 'Village 1: Sun, wind turbine, stream. Village 2: coal, oil, gas. Village 3: wind turbine, coal, gas.') },
              prompt: q('Ba làng làm ra điện từ các nguồn trong hình. Nhiều năm sau, làng nào không phải lo nguồn bị cạn?', 'Three villages make electricity from the sources shown. Many years from now, which one need not worry about running out?'),
              options: [
                { text: q('Làng số 1', 'Village number 1'), correct: true, feedback: q('Đúng rồi. Con đã xét từng nguồn của làng này.', 'Right. You checked each source of this village.') },
                { text: q('Làng số 2', 'Village number 2'), feedback: q('Các nguồn của làng này cần bao lâu để hình thành?', 'How long do the sources of this village take to form?') },
                { text: q('Làng số 3', 'Village number 3'), feedback: q('Làng này có một nguồn không lo cạn. Còn hai nguồn kia?', 'One source here will not run out. What about the other two?') }
              ],
              explain: q('Làng 3 chỉ có gió là nguồn tái tạo. Than và khí đốt dùng mãi rồi sẽ hết.', 'In village 3 only the wind is renewable. Coal and gas will run out if people keep using them.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Ba hình: bóng nảy làm nóng lên, đèn LED sáng, Mặt Trời và tua-bin gió.', 'Three pictures: a bouncing ball gives heat, a lit LED, the Sun and a wind turbine.') },
        keyPoints: [
          { svg: picLaw(), alt: q('Mười phần năng lượng trước và sau khi bóng nảy.', 'Ten shares of energy before and after the bounce.'), text: q('Năng lượng chỉ đổi dạng hoặc truyền đi.', 'Energy only changes form or passes on.') },
          { svg: picWaste(), alt: q('Máy xay nóng lên và kêu.', 'A blender gets hot and noisy.'), text: q('Phần hao phí vẫn còn đó, thường là nhiệt.', 'Wasted energy still exists, usually as heat.') },
          { svg: picRenew(), alt: q('Mặt Trời, gió và nước chảy.', 'Sun, wind and flowing water.'), text: q('Nguồn tái tạo được bổ sung liên tục, than và dầu thì không.', 'Renewables are refilled all the time; coal and oil are not.') }
        ],
        links: [
          { lesson: 'p6-energy-forms', note: q('Xem lại tên các dạng năng lượng.', 'Look again at the names of the forms of energy.') },
          { lesson: 'p6-friction-drag', note: q('Ma sát làm vật nóng lên: đó là một chỗ năng lượng bị hao phí.', 'Friction makes things warm: one place where energy is wasted.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p6es-p1',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picTown(), alt: q('Bên trái là nhà máy điện than đang nhả khói, bên phải là hai tua-bin gió.', 'On the left a coal power plant gives off smoke, on the right stand two wind turbines.') },
            prompt: q('Một thị trấn thay dần điện than bằng điện gió. Lí do nào dưới đây đúng?', 'A town is slowly replacing coal power with wind power. Which reason is true?'),
            options: [
              { text: q('Bớt khí thải làm bẩn không khí', 'It means less dirty smoke in the air'), correct: true, feedback: q('Đúng rồi. Tua-bin gió không đốt gì khi quay.', 'Right. A turbine burns nothing as it turns.') },
              { text: q('Tua-bin gió không hề có hao phí', 'Wind turbines waste no energy at all'), feedback: q('Có lần chuyển hoá năng lượng nào mà không có hao phí không?', 'Is there any change of energy without waste?') },
              { text: q('Tua-bin tự sinh ra năng lượng', 'Turbines make energy from nothing'), feedback: q('Năng lượng của tua-bin lấy từ đâu? Con nhìn xem điều gì làm cánh quay.', 'Where does a turbine get its energy? See what turns its blades.') },
              { text: q('Lặng gió thì tua-bin vẫn quay đều', 'Turbines keep turning with no wind'), feedback: q('Không có gió đẩy thì cánh quạt có quay không?', 'Do the blades turn if no wind pushes them?') }
            ],
            explain: q('Gió lại là nguồn tái tạo. Điểm yếu là lúc lặng gió thì phải có thêm nguồn điện khác.', 'Wind is renewable as well. Its weak point: on calm days the town needs another source.')
          },
          {
            id: 'p6es-p2',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picTorch(), alt: q('Viên pin có hoá năng, rồi một ô có dấu hỏi, rồi bóng đèn cho ánh sáng và nhiệt.', 'A battery with chemical energy, then a box with a question mark, then a lamp giving light and heat.') },
            prompt: q('Đèn pin đang sáng. Ở ô có dấu hỏi là dạng năng lượng nào?', 'A torch is on. Which form of energy belongs in the box with the question mark?'),
            options: [
              { text: q('Điện năng trong dây dẫn', 'Electrical energy in the wires'), correct: true, feedback: q('Đúng rồi. Có dòng điện chạy thì đèn mới sáng.', 'Right. The lamp lights only when a current flows.') },
              { text: q('Quang năng trong dây dẫn', 'Light energy in the wires'), feedback: q('Dây dẫn có sáng lên không? Ánh sáng bắt đầu có ở chỗ nào?', 'Do the wires glow? Where does the light begin?') },
              { text: q('Động năng của công tắc', 'Kinetic energy of the switch'), feedback: q('Bấm xong, công tắc nằm yên mà đèn vẫn sáng.', 'After the click the switch is still, yet the lamp stays on.') },
              { text: q('Nhiệt năng của vỏ đèn', 'Thermal energy of the case'), feedback: q('Lúc mới bật, vỏ đèn còn nguội mà đèn đã sáng.', 'When you first turn it on the case is cold, yet the lamp is lit.') }
            ],
            explain: q('Pin biến hoá năng thành điện năng. Bóng đèn lại biến điện năng thành ánh sáng và nhiệt.', 'The battery turns chemical energy into electrical energy. The lamp turns that into light and heat.')
          },
          {
            id: 'p6es-p3',
            type: 'mcq',
            kind: 'find-error',
            figure: { svg: picEmpty(), alt: q('Căn phòng không có ai, đèn trần vẫn sáng.', 'An empty room with the ceiling lamp still on.') },
            prompt: q('Nam nói: “Quên tắt đèn cũng không sao, vì năng lượng hao phí tự mất đi hết.” Thật ra điện năng ấy đã thế nào?', 'Nam says, “Leaving the lamp on is fine, because wasted energy just disappears.” What really happened to that electrical energy?'),
            options: [
              { text: q('Thành ánh sáng và nhiệt không ai dùng', 'It became light and heat nobody used'), correct: true, feedback: q('Đúng rồi. Bỏ phí không có nghĩa là biến mất.', 'Right. Wasted does not mean gone.') },
              { text: q('Theo dây điện quay về nhà máy điện', 'It went back along the wires to the plant'), feedback: q('Con nhìn căn phòng: năng lượng đang ra khỏi bóng đèn ở những dạng nào?', 'Look at the room: in what forms is energy leaving the lamp?') },
              { text: q('Vẫn nằm trong bóng đèn để lần sau dùng', 'It stayed in the lamp for the next time'), feedback: q('Tắt đèn rồi, bóng đèn có tự sáng tiếp được không?', 'Once switched off, can the lamp go on shining by itself?') },
              { text: q('Không bị dùng, vì trong phòng không có ai', 'It was not used, as the room was empty'), feedback: q('Đèn vẫn đang sáng. Để sáng, nó có cần điện năng không?', 'The lamp is still on. Does it need energy to shine?') }
            ],
            explain: q('Năng lượng vẫn còn, nhưng đã toả ra khắp phòng nên không gom lại dùng được. Nhà con vẫn phải trả tiền điện.', 'The energy still exists, but it has spread through the room and cannot be used again. Your family still pays for it.')
          },
          {
            id: 'p6es-p4',
            type: 'mcq',
            kind: 'compute',
            figure: { svg: picTwoLamps(), alt: q('Hai thanh bằng nhau, mỗi thanh 100 J điện. Phần ánh sáng của đèn LED là 48 J, của đèn sợi đốt là 3 J.', 'Two equal bars of 100 J of electricity. The light part is 48 J for the LED and 3 J for the old bulb.') },
            prompt: q('Giả sử mỗi đèn dùng 100 J điện, phần màu vàng là ánh sáng. Ánh sáng của đèn LED nhiều gấp mấy lần đèn sợi đốt?', 'Suppose each lamp uses 100 J of electricity; the yellow part is light. How many times as much light does the LED give?'),
            options: [
              { text: q('16 lần', '16 times'), correct: true, feedback: q('Đúng rồi. Con đã so hai phần ánh sáng.', 'Right. You compared the two light parts.') },
              { text: q('45 lần', '45 times'), feedback: q('Con đang tính nhiều hơn bao nhiêu jun. Câu hỏi là gấp mấy lần.', 'You found how many joules more. The question asks how many times.') },
              { text: q('48 lần', '48 times'), feedback: q('Đó là số jun ánh sáng của một đèn. Con cần so hai đèn.', 'That is the joules of light of one lamp. Compare the two.') },
              { text: q('2 lần', '2 times'), feedback: q('Con xem lại màu: có phải con đang so hai phần nhiệt không?', 'Check the colours: are you comparing the two heat parts?') }
            ],
            explain: q('48 : 3 = 16. Vì thế đèn LED sáng bằng đèn sợi đốt mà dùng ít điện hơn nhiều.', '48 ÷ 3 = 16. So an LED can be as bright as an old bulb while using far less electricity.')
          },
          {
            id: 'p6es-p5',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picSwing(), alt: q('Chỗ cao nhất của xích đu so với chỗ thấp nhất: 90 cm, về sau 60 cm, rồi 35 cm.', 'The highest point of the swing above its lowest point: 90 cm, later 60 cm, then 35 cm.') },
            prompt: q('Giả sử xích đu lên cao 90 cm, một lúc sau chỉ lên 60 cm, rồi 35 cm. Nếu vẫn không ai đẩy thì sao?', 'Suppose a swing rises 90 cm, a while later only 60 cm, then 35 cm. What happens if still nobody pushes?'),
            options: [
              { text: q('Thấp dần, vì năng lượng truyền bớt ra ngoài', 'It gets lower, as energy passes out of it'), correct: true, feedback: q('Đúng rồi. Năng lượng rời khỏi xích đu nhưng không mất.', 'Right. The energy leaves the swing but is not lost.') },
              { text: q('Thấp dần, vì năng lượng cứ thế mất hẳn đi', 'It gets lower, as energy stops existing'), feedback: q('Dự đoán về độ cao thì hợp lí. Con xem lại lí do.', 'The height makes sense. Check the reason again.') },
              { text: q('Lên lại 90 cm, vì năng lượng được bảo toàn', 'It climbs to 90 cm, as energy is conserved'), feedback: q('Định luật tính cả vật xung quanh, không chỉ riêng xích đu.', 'The law counts the things around it too, not only the swing.') },
              { text: q('Giữ ở 35 cm, vì xích đu đã quen đà rồi', 'It stays at 35 cm, as it has found its pace'), feedback: q('Ba số đo có cho thấy độ cao dừng lại ở đâu chưa?', 'Do the three heights show it settling anywhere yet?') }
            ],
            explain: q('Ma sát ở chỗ treo và sức cản của không khí lấy bớt năng lượng của xích đu. Muốn lên cao như cũ, phải có người đẩy.', 'Friction at the top and air drag take energy from the swing. To reach the old height, someone must push.')
          },
          {
            id: 'p6es-p6',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picBoil(), alt: q('Bốn cách đun: A ấm điện đậy nắp; B nồi treo trên bếp củi; C ấm đặt trên bếp than; D nồi mở nắp trên bếp gas.', 'Four ways to boil: A an electric kettle with a lid; B a pot hung over a wood fire; C a kettle on a coal stove; D an open pot on a gas stove.') },
            prompt: q('Bốn cách đun sôi cùng một lượng nước. Chỉ tính ở chỗ đun, cách nào để nhiệt thoát ra xung quanh ít nhất?', 'Four ways to boil the same amount of water. Counting only the place of heating, which lets the least heat escape?'),
            options: [
              { text: q('A. Ấm điện', 'A. Electric kettle'), correct: true, feedback: q('Đúng rồi. Bộ phận nóng nằm ngay trong ấm.', 'Right. The hot part sits inside the kettle.') },
              { text: q('B. Bếp củi', 'B. Open wood fire'), feedback: q('Con xem quanh ngọn lửa có gì che không.', 'Look: does anything shield the flame?') },
              { text: q('C. Bếp than', 'C. Hot coal stove'), feedback: q('Than nóng làm ấm cả những gì quanh nó, không chỉ chiếc ấm.', 'Hot coal warms everything around it, not only the kettle.') },
              { text: q('D. Bếp gas', 'D. Open gas stove'), feedback: q('Con để ý miệng nồi và hai bên ngọn lửa.', 'Look at the top of the pot and the sides of the flame.') }
            ],
            explain: q('Ở ba cách kia, nhiều nhiệt làm nóng không khí quanh lửa. Ở đây chưa tính phần hao phí lúc làm ra điện.', 'In the other three, much heat warms the air around the fire. The waste from making the electricity is not counted here.')
          }
        ]
      },

      apply: {
        intro: q('Biết năng lượng hao phí ở đâu, con sẽ biết nên tiết kiệm ở đâu.', 'Once you know where energy is wasted, you know where to save.'),
        figure: { svg: picSwitch(), alt: q('Bàn tay tắt công tắc, nhà máy điện nhả ít khói.', 'A hand turns off a switch; a power plant gives off little smoke.') },
        mission: q('Con ghi 3 chỗ đang lãng phí điện hoặc nước ở nhà. Rồi cả nhà cùng chọn một chỗ để sửa trong tuần này.', 'Write down 3 places where electricity or water is wasted at home. Then choose one with your family to fix this week.'),
        questions: [
          {
            id: 'p6es-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picHabits(), alt: q('Bốn việc: A áo phơi trên dây ngoài nắng; B quạt đang quay; C tủ lạnh mở cửa; D ấm điện cạnh một chiếc cốc nhỏ.', 'Four actions: A shirts on a line in the sun; B a fan running; C a fridge with its door open; D an electric kettle beside a small cup.') },
            prompt: q('Nhà con muốn giảm tiền điện. Việc nào thật sự giúp nhà con dùng ít điện hơn?', 'Your family wants a smaller electricity bill. Which one really uses less electricity?'),
            options: [
              { text: q('A. Phơi đồ ngoài nắng thay cho máy sấy', 'A. Dry clothes in the sun, not in a dryer'), correct: true, feedback: q('Đúng rồi. Nắng và gió làm khô đồ mà không cần điện.', 'Right. Sun and wind dry clothes without electricity.') },
              { text: q('B. Để quạt chạy số nhỏ khi ra khỏi phòng', 'B. Leave the fan on low when you go out'), feedback: q('Số nhỏ dùng ít điện hơn số lớn. Nhưng lúc ấy có ai cần gió không?', 'Low uses less than high. But does anyone need the breeze then?') },
              { text: q('C. Mở cửa tủ lạnh để căn bếp mát hơn', 'C. Open the fridge to cool the kitchen'), feedback: q('Phía sau tủ lạnh toả nhiệt ra bếp. Mở cửa thì máy phải chạy nhiều hơn hay ít hơn?', 'The back of a fridge gives off heat. With the door open, does it work more or less?') },
              { text: q('D. Đun đầy ấm nước để pha một cốc trà', 'D. Boil a full kettle for one cup of tea'), feedback: q('Phần nước thừa cũng được đun nóng. Con có dùng đến nó không?', 'The extra water is heated too. Will you use it?') }
            ],
            explain: q('Ba việc kia vẫn dùng điện cho thứ không ai cần. Mở cửa tủ lạnh còn làm bếp nóng thêm.', 'The other three spend electricity on something nobody needs. An open fridge even makes the kitchen warmer.')
          },
          {
            id: 'p6es-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picForest(), alt: q('Mỗi năm chặt 10 cây, mọc lại 4 cây.', 'Every year 10 trees are cut and 4 grow back.') },
            prompt: q('Củi là nguồn tái tạo. Giả sử làng bên chặt cây lấy củi như hình. Nhiều năm sau, khu rừng sẽ thế nào?', 'Firewood is renewable. Suppose a village cuts trees as in the picture. What happens to the forest after many years?'),
            options: [
              { text: q('Thưa dần, vì cây mọc lại không kịp', 'It thins out, as trees regrow too slowly'), correct: true, feedback: q('Đúng rồi. Con đã so số cây chặt với số cây mọc lại.', 'Right. You compared trees cut with trees regrown.') },
              { text: q('Giữ nguyên, vì củi là nguồn tái tạo', 'It stays the same, as wood is renewable'), feedback: q('Tái tạo nghĩa là có thể mọc lại. Con đếm xem có mọc lại đủ không.', 'Renewable means it can grow back. Count whether enough does.') },
              { text: q('Dày thêm, vì năm nào cũng có cây mới', 'It gets thicker, as new trees come each year'), feedback: q('Có cây mới thật. Nhưng mỗi năm bao nhiêu cây bị chặt?', 'There are new trees. But how many are cut each year?') },
              { text: q('Giữ nguyên, vì cây con rồi sẽ lớn lên', 'It stays the same, as young trees grow up'), feedback: q('Cây con lớn lên thì số cây có tăng thêm không?', 'When young trees grow up, does the number of trees go up?') }
            ],
            explain: q('Nguồn tái tạo vẫn cạn nếu dùng nhanh hơn mức bổ sung. Đốt củi, rơm còn sinh khói bụi có hại.', 'A renewable source still runs out if it is used faster than it refills. Burning wood and straw also makes harmful smoke.')
          },
          {
            id: 'p6es-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Quan sát lớp con. Nêu 2 việc lớp có thể làm trong tuần này để tiết kiệm năng lượng, và lợi ích của mỗi việc.', 'Look around your classroom. Name 2 things your class can do this week to save energy, and what each one is good for.'),
            points: [
              q('Việc thứ nhất cụ thể, làm được ngay ở lớp', 'A first action that is clear and can be done in class now'),
              q('Việc thứ hai cụ thể, khác việc thứ nhất', 'A second clear action, different from the first'),
              q('Nói được lợi ích: đỡ tốn tiền, giữ lại than và dầu, hoặc bớt ô nhiễm', 'A benefit: less money spent, coal and oil kept for later, or less pollution')
            ],
            model: q('Trực nhật tắt đèn, tắt quạt trước giờ ra chơi để trường đỡ tốn tiền điện. Ban ngày chúng con mở rèm lấy ánh sáng, bớt bật đèn, nên nhà máy điện bớt phải đốt than.', 'The class helper turns off lights and fans before break, so the school pays less. By day we open the curtains and use fewer lamps, so power plants burn less coal.'),
            explain: q('Việc nhỏ nhưng ngày nào cũng làm thì tiết kiệm được nhiều.', 'Small things save a lot when you do them every day.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-es-law', front: q('Định luật bảo toàn năng lượng nói gì?', 'What does the law of conservation of energy say?'), back: q('Năng lượng không tự sinh ra hoặc tự mất đi. Nó chỉ đổi dạng, hoặc truyền từ vật này sang vật khác.', 'Energy is never made from nothing or lost. It only changes form or passes from one thing to another.'), figure: { svg: picLaw(), alt: q('Mười phần năng lượng trước và sau.', 'Ten shares of energy before and after.') } },
          { id: 'r-es-waste', front: q('Năng lượng hao phí là gì? Nó thường ở dạng nào?', 'What is wasted energy? Which form does it usually take?'), back: q('Là phần không giúp vào việc con cần. Nó không mất đi, thường thành nhiệt năng.', 'The part that does not help with the job. It is not lost; it usually becomes heat.'), figure: { svg: picWaste(), alt: q('Máy xay nóng lên và kêu.', 'A blender gets hot and noisy.') } },
          { id: 'r-es-led', front: q('Vì sao nên nhờ người lớn thay đèn sợi đốt bằng đèn LED?', 'Why ask a grown-up to replace old bulbs with LEDs?'), back: q('Đèn sợi đốt toả khoảng 90% năng lượng thành nhiệt. Đèn LED sáng như thế mà dùng ít điện hơn nhiều.', 'An old bulb gives off about 90% of its energy as heat. An LED is just as bright with far less electricity.'), figure: { svg: picLamps(), alt: q('Ba loại đèn và phần ánh sáng của chúng.', 'Three lamps and their share of light.') } },
          { id: 'r-es-ren', front: q('Nguồn tái tạo khác nguồn không tái tạo thế nào?', 'How do renewable and non-renewable sources differ?'), back: q('Nguồn tái tạo (nắng, gió, nước chảy, địa nhiệt, sinh khối) được bổ sung liên tục. Than, dầu, khí đốt cần hàng triệu năm.', 'Renewables (sun, wind, flowing water, geothermal, biomass) are refilled all the time. Coal, oil and gas take millions of years.'), figure: { svg: picFossil(), alt: q('Than đá, dầu mỏ và khí đốt.', 'Coal, oil and gas.') } },
          { id: 'r-es-save', front: q('Tiết kiệm năng lượng có 3 lợi ích nào?', 'What are 3 benefits of saving energy?'), back: q('Đỡ tốn tiền, giữ lại các nguồn không tái tạo, và giảm ô nhiễm.', 'It saves money, keeps non-renewable sources for longer and cuts pollution.'), figure: { svg: picSwitch(), alt: q('Bàn tay tắt công tắc.', 'A hand turning off a switch.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
