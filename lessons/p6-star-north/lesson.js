/* p6-star-north — Tìm hướng bắc bằng sao: KHTN 6 (chuyển động nhìn thấy trên bầu trời) × Toán 6 (số đo góc).
 * All examples, pictures and exercises are self-written. Facts checked on 2026-12-25:
 * - The two outer stars of the bowl point to Polaris; Polaris is not the brightest star and stays very close to the pole of the sky:
 *   https://science.nasa.gov/solar-system/what-is-the-north-star-and-how-do-you-find-it/ and https://en.wikipedia.org/wiki/Polaris
 *   (its height is about the latitude of the place).
 * - Five times the distance Merak-Dubhe; the ladle is a part of the constellation Ursa Major: https://en.wikipedia.org/wiki/Big_Dipper
 * - A fist at arm's length covers about 10 degrees: https://www.timeanddate.com/astronomy/measuring-the-sky-by-hand.html
 * - Places of the seven stars (the pictures are drawn from them): https://en.wikipedia.org/wiki/List_of_stars_in_Ursa_Major
 * - Polaris can be seen at most from just south of the equator (about 1.2 degrees):
 *   https://astronomy.com/science/is-polaris-visible-from-the-southern-hemisphere ; Australia lies farther south.
 * - Facing north the stars turn anticlockwise, 15 degrees an hour (360 : 24): search summary only, checked with our own sums.
 * - "April to June": our own sum from the star places. At 20:00-22:00 in the middle of these months the whole ladle is at least 18 degrees
 *   high at 9 N and 28 degrees at 21 N; in March and July it is near the horizon in the south of Viet Nam for part of the evening.
 * - Latitudes, rounded: Hà Nội 21, TP.HCM 11, Cà Mau 9, Shanghai 31, Seoul 38, London 52 (Wikipedia page of each city).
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
  function rays(x, y, a, b, n, col) { var d = ''; for (var i = 0; i < n; i++) { var t = i * 2 * Math.PI / n; d += 'M ' + r1(x + a * Math.cos(t)) + ' ' + r1(y + a * Math.sin(t)) + ' L ' + r1(x + b * Math.cos(t)) + ' ' + r1(y + b * Math.sin(t)) + ' '; } return curve(d, col || '#f59e0b', 3); }
  function leafAt(x, y, k, turn, col) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') rotate(' + (turn || 0) + ') scale(' + k + ')">' + blob('M 0 0 Q 12 -14 32 0 Q 12 14 0 0 Z', col || '#4ade80', GREEN, 2) + curve('M 0 0 L 24 0', GREEN, 1.5) + '</g>'; }
  function person(x, y, k, col) { return dot(x, y - 50 * k, 9 * k, '#fcd9b6', LINE, 1.5) + box(x - 9 * k, y - 41 * k, 18 * k, 22 * k, col || '#60a5fa', LINE, 4) + seg(x - 5 * k, y - 18 * k, x - 5 * k, y, LINE, 5 * k) + seg(x + 5 * k, y - 18 * k, x + 5 * k, y, LINE, 5 * k); }
  function palm(x, y, k) { var p = at(x, y, k); return curve('M ' + p(0, 0) + ' Q ' + p(4, -30) + ' ' + p(0, -56), '#92400e', 5 * k) + leafAt(x, y - 56 * k, 0.9 * k, -20, '#16a34a') + leafAt(x, y - 56 * k, 0.9 * k, 25, '#16a34a') + leafAt(x, y - 56 * k, 0.9 * k, 200, '#16a34a') + leafAt(x, y - 56 * k, 0.9 * k, 155, '#16a34a') + leafAt(x, y - 56 * k, 0.8 * k, -90, '#16a34a'); }
  /* The seven stars of the Big Dipper: [right ascension in hours, distance from the pole of the sky in degrees].
   * Merak gets the right ascension of Dubhe (11.06 instead of 11.03 h), less than half a degree away. */
  var LADLE = [[11.06, 28.25], [11.06, 33.62], [11.9, 36.31], [12.26, 32.97], [12.9, 34.04], [13.4, 35.07], [13.79, 40.69]];
  function r2(v) { return Math.round(v * 100) / 100; }
  /* The sky seen facing north: Polaris at cx, cy, k px for a degree, t = star time in hours. Stars turn anticlockwise, 15 degrees an hour. */
  function starsAt(cx, cy, k, t) { return LADLE.map(function (s) { var a = (t - s[0]) * Math.PI / 12; return { x: r2(cx - s[1] * k * Math.sin(a)), y: r2(cy - s[1] * k * Math.cos(a)) }; }); }
  /* Lines from Dubhe round the bowl and along the handle. */
  function ladle(p, r, plain) {
    var d = [0, 1, 2, 3, 0].map(function (i, n) { return (n ? 'L ' : 'M ') + p[i].x + ' ' + p[i].y; }).join(' ') + ' M ' + [3, 4, 5, 6].map(function (i) { return p[i].x + ' ' + p[i].y; }).join(' L ');
    return curve(d, '#7dd3fc', 2.5) + p.map(function (s, i) { var c = i < 2 && !plain; return '<circle' + (i < 2 ? ' data-star="' + ['dubhe', 'merak'][i] + '"' : '') + ' cx="' + s.x + '" cy="' + s.y + '" r="' + (c ? r + 1.5 : r) + '" fill="' + (c ? '#fde047' : '#ffffff') + '"/>'; }).join('');
  }
  function polaris(x, y, r) { return '<circle data-star="polaris" cx="' + r2(x) + '" cy="' + r2(y) + '" r="' + (r || 6) + '" fill="#facc15" stroke="#ffffff" stroke-width="1.5"/>'; }
  function night(x, y, w, h) { return box(x, y, w, h, '#1e3a5f', null, 10); }
  function specks(list) { return list.map(function (p) { return dot(p[0], p[1], 1.6, '#cbd5e1'); }).join(''); }
  function rayTo(x, y, a, len) { return [r1(x + len * Math.cos(a * Math.PI / 180)), r1(y - len * Math.sin(a * Math.PI / 180))]; }
  function ray(x, y, a, len, col, w) { var p = rayTo(x, y, a, len); return seg(x, y, p[0], p[1], col, w || 2.5); }
  function dash(x1, y1, x2, y2, col) { return '<path d="M ' + r1(x1) + ' ' + r1(y1) + ' L ' + r1(x2) + ' ' + r1(y2) + '" fill="none" stroke="' + col + '" stroke-width="2.5" stroke-dasharray="7 5"/>'; }
  /* An arc of a circle from angle a to angle b (degrees, anticlockwise). */
  function arc(x, y, r, a, b, col, w) { var p = rayTo(x, y, a, r), q2 = rayTo(x, y, b, r); return curve('M ' + p[0] + ' ' + p[1] + ' A ' + r + ' ' + r + ' 0 ' + (b - a > 180 ? 1 : 0) + ' 0 ' + q2[0] + ' ' + q2[1], col, w || 3); }
  /* A child in profile looking right; the eye is at x, y. */
  function watcher(x, y, k) { return dot(x - 7 * k, y + 1 * k, 13 * k, '#fcd9b6', LINE, 2) + blob('M ' + r1(x - 20 * k) + ' ' + r1(y + 1 * k) + ' Q ' + r1(x - 20 * k) + ' ' + r1(y - 16 * k) + ' ' + r1(x - 4 * k) + ' ' + r1(y - 14 * k) + ' Q ' + r1(x - 10 * k) + ' ' + r1(y - 4 * k) + ' ' + r1(x - 20 * k) + ' ' + r1(y + 1 * k) + ' Z', '#334155') + box(x - 19 * k, y + 14 * k, 24 * k, 34 * k, '#60a5fa', LINE, 5) + dot(x, y, 2 * k, INK); }
  /* A fist that fills the view between the angles a and b, seen from x, y at distance d. */
  function fist(x, y, a, b, d, col) {
    var w = Math.min(30, d * 0.24), p = rayTo(x, y, a, d), q2 = rayTo(x, y, b, d), u = rayTo(x, y, b, d + w), v = rayTo(x, y, a, d + w), s, i;
    s = blob('M ' + p.join(' ') + ' L ' + v.join(' ') + ' L ' + u.join(' ') + ' L ' + q2.join(' ') + ' Z', col || '#fed7aa', RUST, 2);
    for (i = 1; i < 4; i++) { var m = a + (b - a) * i / 4, e = rayTo(x, y, m, d + w * 0.25), f = rayTo(x, y, m, d + w * 0.8); s += seg(e[0], e[1], f[0], f[1], RUST, 1.6); }
    return s;
  }
  function goldStar(x, y, r) { var d = '', i, a, l; for (i = 0; i < 10; i++) { a = -Math.PI / 2 + i * Math.PI / 5; l = i % 2 ? r * 0.45 : r; d += (i ? ' L ' : 'M ') + r1(x + l * Math.cos(a)) + ' ' + r1(y + l * Math.sin(a)); } return blob(d + ' Z', '#facc15', '#a16207', 1.5); }
  function headAt(x, y, a, col) { var t = a * Math.PI / 180, f = function (d) { return r1(x + 13 * Math.cos(t + d)) + ' ' + r1(y - 13 * Math.sin(t + d)); }; return blob('M ' + r1(x) + ' ' + r1(y) + ' L ' + f(2.6) + ' L ' + f(-2.6) + ' Z', col, col, 1); }
  function tent(x, y, k) { var p = at(x, y, k); return blob('M ' + p(-26, 0) + ' L ' + p(0, -32) + ' L ' + p(26, 0) + ' Z', '#f59e0b', '#fde68a', 1.5) + blob('M ' + p(-8, 0) + ' L ' + p(0, -20) + ' L ' + p(8, 0) + ' Z', '#451a03'); }
  /* A child seen from behind. */
  function back(x, y, k) { return box(x - 9 * k, y - 41 * k, 18 * k, 24 * k, '#60a5fa', LINE, 4) + dot(x, y - 50 * k, 10 * k, '#334155', LINE, 1.5) + seg(x - 5 * k, y - 16 * k, x - 5 * k, y, LINE, 5 * k) + seg(x + 5 * k, y - 16 * k, x + 5 * k, y, LINE, 5 * k); }

  function picHook() {
    var p = starsAt(176, 142, 3, 10.6);
    return svgWrap(226, night(8, 8, 384, 210) + specks([[40, 40], [70, 96], [110, 60], [330, 40], [366, 90], [318, 150], [52, 160], [118, 168], [232, 180]]) + ladle(p, 3.4, true) + polaris(176, 142, 4).replace('#facc15', '#ffffff') + box(8, 200, 384, 18, '#365314') + tent(300, 204, 1) + back(92, 208, 0.8) + back(116, 208, 0.62));
  }
  /* The ladle alone, the right way up. */
  function big(marks) {
    var p = starsAt(0, 0, 8.4, 24.4), mx = 200, my = 78, cx = 0, cy = 0; p.forEach(function (s) { cx += s.x / 7; cy += s.y / 7; });
    p = p.map(function (s) { return { x: r2(s.x - cx + mx), y: r2(s.y - cy + my) }; });
    return { p: p, s: night(8, 8, 384, 146) + ladle(p, 4.5, !marks) };
  }
  function picLadle() { var b = big(false); return svgWrap(216, b.s + T(102, 180, 'Cán gáo', 'Handle') + T(290, 180, 'Thân gáo', 'Bowl')); }
  function picPointers() { var b = big(true); return svgWrap(162, b.s + num(b.p[1].x + 24, b.p[1].y + 8, 1) + num(b.p[0].x + 24, b.p[0].y + 8, 2)); }
  function num(x, y, n) { return T(x, y, String(n), null, { fill: '#fef08a' }); }
  function picFive() {
    var cx = 336, cy = 150, k = 4.6, p = starsAt(cx, cy, k, 17.06), g = p[0].x - p[1].x, s = night(8, 8, 384, 194) + ladle(p, 3.6) + dash(p[1].x, cy, cx, cy, '#fde047'), i;
    for (i = 1; i <= 5; i++) s += seg(p[0].x + i * g, cy - 6, p[0].x + i * g, cy + 6, '#ffffff', 2) + num(p[0].x + (i - 0.5) * g, cy + 31, i);
    return svgWrap(264, s + polaris(cx, cy, 7) + T(300, 230, 'Sao Bắc Cực', 'Polaris'));
  }
  function picNorth() { return svgWrap(224, night(8, 8, 384, 148) + specks([[60, 50], [110, 90], [300, 44], [340, 96], [260, 80]]) + polaris(200, 60, 7) + dash(200, 70, 200, 126, '#fde047') + box(8, 126, 384, 34, '#4d7c0f') + back(200, 166, 0.95) + T(296, 188, 'Bắc', 'North') + arrow(244, 202, 244, 174)); }
  function picTrails() {
    var s = night(8, 8, 384, 184), R = [[34, 20], [34, 200], [58, 100], [58, 260], [80, 10], [80, 150]];
    R.forEach(function (a) { s += arc(200, 100, a[0], a[1], a[1] + 60, '#7dd3fc', 3); var e = rayTo(200, 100, a[1] + 60, a[0]); s += headAt(e[0], e[1], a[1] + 60 + 90 + 6, '#ffffff'); });
    return svgWrap(200, s + polaris(200, 100, 7));
  }
  function picAxis() { return svgWrap(236, night(8, 8, 384, 220) + specks([[40, 60], [330, 150], [90, 190], [360, 200]]) + dash(110, 112, 110, 38, '#fde047') + dash(110, 200, 110, 222, '#fde047') + dot(110, 156, 46, '#7dd3fc', '#e0f2fe', 2) + blob('M 78 130 Q 96 112 112 122 Q 120 138 102 142 Q 92 160 82 154 Q 70 142 78 130 Z M 116 156 Q 134 150 142 162 Q 138 182 122 188 Q 112 172 116 156 Z', '#4ade80', GREEN, 1.5) + arc(110, 156, 58, 200, 340, '#fca5a5', 4) + headAt(rayTo(110, 156, 340, 58)[0], rayTo(110, 156, 340, 58)[1], 72, '#fca5a5') + polaris(110, 30, 7) + dot(300, 110, 4, '#ffffff') + box(196, 18, 184, 58, '#f8fafc', null, 8) + T(288, 42, 'Sao Bắc Cực', 'Polaris') + box(196, 160, 184, 58, '#f8fafc', null, 8) + T(288, 184, 'Trục quay', 'Spin axis') + seg(190, 47, 126, 33, '#f8fafc', 2) + seg(190, 200, 116, 212, '#f8fafc', 2)); }
  function picAltitude() { return svgWrap(212, seg(14, 150, 386, 150, '#4d7c0f', 4) + watcher(60, 120, 0.62) + ray(60, 120, 0, 300, '#94a3b8') + ray(60, 120, 26, 206, BLUE) + arc(60, 120, 110, 0, 26, RED, 4) + goldStar(rayTo(60, 120, 26, 222)[0], rayTo(60, 120, 26, 222)[1], 13) + T(240, 86, 'Độ cao', 'Altitude', { fill: RED }) + T(290, 176, 'Chân trời', 'Horizon')); }
  function wedge(x, y, a, b, len) { return ray(x, y, a, len, '#94a3b8', 2) + ray(x, y, b, len, '#94a3b8', 2); }
  function sleeve(x, y, k, hx, hy) { return seg(x - 8 * k, y + 24 * k, hx, hy, '#3b82f6', 10 * k); }
  function picFist() { return svgWrap(140, wedge(74, 60, -5, 5, 300) + sleeve(74, 60, 1, 226, 66) + watcher(74, 60, 1) + fist(74, 60, -5, 5, 160) + T(330, 122, '10°', null, { fill: RED }) + arc(74, 60, 272, -5, 5, RED, 4)); }
  function stack(n, lab) {
    var s = seg(14, 190, 386, 190, '#4d7c0f', 4) + ray(60, 160, 0, 310, '#94a3b8', 2) + ray(60, 160, n * 10, 226, '#94a3b8', 2) + watcher(60, 160, 0.62), i, e = rayTo(60, 160, n * 10, 244);
    for (i = 0; i < n; i++) s += fist(60, 160, i * 10, i * 10 + 10, 136, i % 2 ? '#fdba74' : '#fed7aa');
    return svgWrap(200, s + goldStar(e[0], e[1], 13) + (lab ? T(330, 130, lab, null, { fill: RED }) : ''));
  }
  function globeLines(x, y, r) { return dot(x, y, r, '#bae6fd', '#0369a1', 2.5) + seg(x, y - r - 14, x, y + r + 14, LINE, 2.5) + seg(x - r, y, x + r, y, RED, 3.5); }
  function picLatitude() {
    var s = globeLines(120, 112, 80); [20, 40, 60].forEach(function (a) { var h = 80 * Math.sin(a * Math.PI / 180), w = 80 * Math.cos(a * Math.PI / 180); s += seg(120 - w, 112 - h, 120 + w, 112 - h, '#0369a1', 2); });
    return svgWrap(224, s + arrow(219, 104, 219, 30) + T(314, 66, 'Vĩ độ bắc', 'North latitude') + T(290, 128, 'Xích đạo 0°', 'Equator 0°', { fill: RED }));
  }
  function picSame() {
    var h = 62 * Math.sin(16 * Math.PI / 180), w = 62 * Math.cos(16 * Math.PI / 180), e = rayTo(232, 126, 16, 128);
    return svgWrap(238, globeLines(96, 96, 62) + seg(96 - w, 96 - h, 96 + w, 96 - h, BLUE, 3) + dot(96 + w * 0.5, 96 - h, 5, INK) + seg(212, 150, 388, 150, '#4d7c0f', 4) + watcher(232, 126, 0.5) + ray(232, 126, 0, 146, '#94a3b8', 2) + ray(232, 126, 16, 116, BLUE) + arc(232, 126, 78, 0, 16, RED, 4) + goldStar(e[0], e[1], 12) + T(96, 200, 'Vĩ độ 16°', 'Latitude 16°') + T(300, 200, 'Cao 16°', '16° high'));
  }
  function picSum() { var p = starsAt(112, 112, 2.3, 11.4); return svgWrap(168, night(8, 8, 212, 152) + ladle(p, 3) + dash(p[1].x, p[1].y, 112, 112, '#fde047') + polaris(112, 112, 6) + wedge(262, 84, -5, 5, 118) + sleeve(262, 84, 0.6, 326, 88) + watcher(262, 84, 0.6) + fist(262, 84, -5, 5, 70)); }
  /* Questions */
  function picWest() { return svgWrap(214, night(8, 8, 384, 126) + specks([[170, 40], [240, 84], [120, 90], [330, 104], [290, 36]]) + rays(70, 62, 9, 17, 8, '#fef9c3') + dot(70, 62, 8, '#ffffff') + box(8, 118, 384, 22, '#4d7c0f') + back(200, 160, 0.95) + T(70, 178, 'Tây', 'West') + T(310, 178, 'Bắc', 'North')); }
  function picTwo() {
    var s = ''; [[8, 21, 'Hình 1', 'Picture 1'], [204, 11, 'Hình 2', 'Picture 2']].forEach(function (c) { var x = c[0] + 24, y = 98, e = rayTo(x, y, c[1], 148); s += box(c[0], 8, 188, 116, '#ffffff', '#94a3b8', 8) + seg(c[0] + 8, 118, c[0] + 180, 118, '#4d7c0f', 3) + watcher(x, y, 0.36) + seg(x, y, x + 156, y, '#94a3b8', 2) + '<path data-city-ray="' + (c[1] === 21 ? 'hanoi' : 'hcm') + '" d="M ' + x + ' ' + y + ' L ' + r2(x + 132 * Math.cos(c[1] * Math.PI / 180)) + ' ' + r2(y - 132 * Math.sin(c[1] * Math.PI / 180)) + '" stroke="' + BLUE + '" stroke-width="2.5"/>' + goldStar(e[0], e[1], 11) + T(c[0] + 94, 150, c[2], c[3]); });
    return svgWrap(188, s);
  }
  function halfSky(x, cx, t, line) { var p = starsAt(cx, 152, 3.1, t); return night(x, 8, 188, 226) + ladle(p, 3.2) + (line ? dash(p[1].x, p[1].y, cx, 152, '#fde047') + polaris(cx, 152, 6) : '') + box(x, 218, 188, 20, '#4d7c0f'); }
  function picTurn() { return svgWrap(276, halfSky(8, 40, 8, true) + halfSky(204, 306, 14, false) + T(102, 264, '20:00') + T(298, 264, '02:00')); }
  /* The Earth from the side; Australia at 25 degrees south. */
  function picAustralia() {
    var X = 180, Y = 150, R = 72, a = 25 * Math.PI / 180, px = r1(X + R * Math.cos(a)), py = r1(Y + R * Math.sin(a)), u = [Math.sin(a), -Math.cos(a)];
    return svgWrap(262, globeLines(X, Y, R) + '<path data-part="horizon" d="M ' + r1(px + 84 * u[0]) + ' ' + r1(py + 84 * u[1]) + ' L ' + r1(px - 72 * u[0]) + ' ' + r1(py - 72 * u[1]) + '" stroke="#ea580c" stroke-width="3.5"/>' + '<g transform="rotate(115 ' + px + ' ' + py + ')">' + person(px, py, 0.62) + '</g>' + arrow(X, 58, X, 24) + goldStar(X, 14, 11) + T(292, 26, 'Sao Bắc Cực', 'Polaris') + T(326, 212, 'Úc', 'Australia') + T(322, 76, 'Chân trời', 'Horizon', { fill: RUST }));
  }
  var SPOTS = (function () { var cx = 150, cy = 232, k = 3.7, p = starsAt(cx, cy, k, 11.5), g = [p[0].x - p[1].x, p[0].y - p[1].y], h = [p[6].x - p[5].x, p[6].y - p[5].y]; return { p: p, A: [cx, cy], B: [p[0].x + g[0], p[0].y + g[1]], C: [p[1].x - 2.6 * g[0], p[1].y - 2.6 * g[1]], D: [p[6].x + 1.9 * h[0], p[6].y + 1.9 * h[1]] }; })();
  function picWay() {
    var s = night(8, 8, 384, 244) + ladle(SPOTS.p, 3.6, true), p = SPOTS.p;
    ['A', 'B', 'C', 'D'].forEach(function (c) { var q2 = SPOTS[c]; s += '<circle class="way-' + c + '" cx="' + r2(q2[0]) + '" cy="' + r2(q2[1]) + '" r="5" fill="#facc15" stroke="#ffffff" stroke-width="1.5"/>' + T(q2[0] + 24, q2[1] + 8, c, null, { fill: '#ffffff' }); });
    return svgWrap(260, s + num(p[1].x - 24, p[1].y + 4, 1) + num(p[0].x - 24, p[0].y + 13, 2) + num(p[5].x, p[5].y - 14, 3) + num(p[6].x + 4, p[6].y - 14, 4));
  }
  function picPalms() { var e = rayTo(56, 140, 9, 310); return svgWrap(176, night(8, 8, 384, 160) + specks([[60, 40], [150, 30], [240, 50], [330, 30]]) + dash(56, 140, e[0], e[1], '#fde047') + polaris(e[0], e[1], 5) + box(8, 156, 384, 12, '#4d7c0f') + watcher(56, 140, 0.4) + palm(196, 158, 1) + palm(240, 158, 1.15) + palm(286, 158, 1.05) ) + ''; }
  function picBent() {
    var b = Math.atan(2 * Math.tan(5 * Math.PI / 180)) * 180 / Math.PI;
    return svgWrap(256, wedge(64, 56, -5, 5, 316) + sleeve(64, 56, 0.9, 216, 62) + watcher(64, 56, 0.9) + '<g data-fist="far">' + fist(64, 56, -5, 5, 150) + '</g>' + seg(14, 120, 386, 120, '#cbd5e1', 2) + wedge(64, 186, -b, b, 316) + curve('M 56 208 L 84 238 L 130 196', '#3b82f6', 9) + watcher(64, 186, 0.9) + '<g data-fist="near">' + fist(64, 186, -b, b, 75) + '</g>');
  }
  function picTop() { return svgWrap(196, goldStar(200, 40, 14) + arrow(200, 112, 200, 64) + oval(200, 146, 34, 15, '#60a5fa', LINE, 2) + dot(200, 142, 15, '#334155', LINE, 2) + seg(232, 146, 266, 146, '#fcd9b6', 9) + arrow(276, 146, 316, 146, RED) + T(344, 154, '?') + T(276, 46, 'Bắc', 'North')); }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'p6-star-north',
    version: 4,
    minutes: 30,
    summary: q('Đi trại ban đêm mà không có la bàn, con tìm hướng bắc bằng cách nào?', 'Camping at night with no compass, how can you find north?'),

    terms: [
      { vi: 'sao Bắc Cực', en: 'Polaris (North Star)', note: q('ngôi sao ở phía bắc, gần như đứng yên suốt đêm', 'the star in the north that hardly moves all night') },
      { vi: 'chòm sao Gấu Lớn', en: 'Ursa Major (Great Bear)', note: q('chòm sao lớn, trong đó bảy sao sáng xếp thành hình cái gáo', 'a large constellation; seven of its bright stars form the Big Dipper') },
      { vi: 'độ cao của sao', en: 'altitude of a star', note: q('góc đo từ chân trời lên tới ngôi sao, tính bằng độ', 'the angle from the horizon up to the star, in degrees') },
      { vi: 'vĩ độ bắc', en: 'north latitude', note: q('số độ cho biết một nơi cách xích đạo bao xa về phía bắc', 'the number of degrees a place lies north of the equator') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: q('Cách tìm sao Bắc Cực bằng chòm Gấu Lớn và Gấu Nhỏ', 'Finding Polaris from the Big Dipper (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Psn8fZA2hDo' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: q('Xác định vị trí sao Bắc Cực từ chòm sao Gấu Lớn', 'Locating the North Star from Ursa Major (Vietnamese)'), url: 'https://www.youtube.com/watch?v=WT2e2l1fNIE' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How to find Polaris using the Big Dipper (tiếng Anh)', 'How to find Polaris using the Big Dipper (English)'), url: search('how to find polaris north star big dipper kids') }
    ],
    steps: {
      hook: {
        scenario: q('Nhà con cắm trại trên đồi. Trời đầy sao, cả nhà không mang la bàn.', 'Your family is camping on a hill. The sky is full of stars and nobody has a compass.'),
        figure: { svg: picHook(), alt: q('Hai người đứng cạnh lều nhìn trời đêm; bảy ngôi sao xếp thành hình cái gáo.', 'Two people by a tent look at the night sky; seven stars form a ladle.') },
        prompt: q('Con đoán xem: ngôi sao nào giúp tìm hướng bắc?', 'Make a guess: which star helps you find north?'),
        options: [
          { text: q('Ngôi sao sáng nhất trên bầu trời', 'The brightest star in the sky') },
          { text: q('Ngôi sao mà hình cái gáo chỉ tới', 'The star that the ladle points to') },
          { text: q('Ngôi sao nằm ngay trên đỉnh đầu', 'The star right above your head') }
        ],
        answer: 1,
        reveal: q('Đó là sao Bắc Cực. Nó không phải ngôi sao sáng nhất, nên người ta nhờ hình cái gáo dẫn đường.', 'It is Polaris. It is not the brightest star, so people let the ladle lead the way.')
      },

      explore: {
        intro: q('Phần 1: vĩ độ bắc của nơi con đứng bằng bao nhiêu thì sao Bắc Cực cao khoảng bấy nhiêu độ; một nắm tay là 10°. Phần 2: con xem cái gáo quay hai giờ, rồi đoán chỗ của nó lúc khuya.', 'Part 1: Polaris is about as many degrees high as your north latitude; one fist is 10°. Part 2: watch the ladle turn for two hours, then guess where it will be late at night.'),
        widget: 'p6-star-north/north-star-lab',
        tasks: [
          { id: 'predict-fists', auto: true, text: q('Đoán đúng ngay lần đầu số nắm tay ở 2 thành phố.', 'Get the number of fists right the first time for 2 cities.') },
          { id: 'rotate-sky', auto: true, text: q('Đoán đúng ngay lần đầu chỗ cái gáo ở 2 đêm, rồi kéo thanh giờ ít nhất 4 giờ để kiểm tra.', 'Get the place of the ladle right the first time on 2 nights, then slide at least 4 hours to check.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Tìm sao Bắc Cực', 'Finding Polaris'),
            items: [
              { svg: picLadle(), alt: q('Bảy ngôi sao nối thành hình cái gáo có cán và thân.', 'Seven stars joined into a ladle with a handle and a bowl.'),
                text: q('Bảy sao sáng của chòm Gấu Lớn xếp thành hình cái gáo.', 'Seven bright stars of Ursa Major form a ladle, the Big Dipper.') },
              { svg: picPointers(), alt: q('Hai sao ở mép ngoài thân gáo được tô vàng: số 1 ở đáy, số 2 ở miệng.', 'The two stars at the outer edge of the bowl are yellow: 1 at the bottom, 2 at the rim.'),
                text: q('Hai sao ở mép ngoài thân gáo là hai sao chỉ đường.', 'The two stars at the outer edge of the bowl are the pointers.') },
              { svg: picFive(), alt: q('Đường nối hai sao chỉ đường kéo dài thêm năm đoạn bằng nhau thì tới sao Bắc Cực.', 'The line through the pointers goes on for five equal steps and reaches Polaris.'),
                text: q('Từ đáy gáo qua miệng gáo, kéo dài thêm 5 lần thì gặp sao Bắc Cực.', 'From the bottom star through the rim star, go on 5 times as far to reach Polaris.') },
              { svg: picNorth(), alt: q('Người đứng nhìn sao Bắc Cực ở phía trước mặt.', 'A person looks at Polaris straight ahead.'),
                text: q('Khi nhìn về phía sao Bắc Cực, con đang quay mặt về hướng bắc.', 'When you look towards Polaris, you are facing north.') },
              { svg: picTrails(), alt: q('Các vệt sao cong quanh một ngôi sao, mũi tên quay ngược chiều kim đồng hồ.', 'Curved star trails round one star; the arrows turn anticlockwise.'),
                text: q('Suốt đêm, các sao khác quay ngược chiều kim đồng hồ quanh sao Bắc Cực.', 'All night the other stars turn anticlockwise round Polaris.') },
              { svg: picAxis(), alt: q('Trái Đất quay quanh trục; đường kéo dài của trục đi tới gần sao Bắc Cực.', 'The Earth spins on its axis; the axis, made longer, passes close to Polaris.'),
                text: q('Trục quay của Trái Đất kéo dài về phía bắc thì tới gần sao Bắc Cực.', 'The spin axis of the Earth, made longer to the north, passes close to Polaris.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'p6sn-w1',
              type: 'mcq',
              figure: { svg: picTrails(), alt: q('Các vệt sao cong quanh một ngôi sao gần như đứng yên.', 'Curved star trails round one star that hardly moves.') },
              prompt: q('Vì sao suốt đêm sao Bắc Cực gần như đứng yên?', 'Why does Polaris hardly move all night?'),
              options: [
                { text: q('Nó nằm gần đường kéo dài của trục quay', 'It lies close to the line of the spin axis'), correct: true, feedback: q('Đúng rồi. Con đã nghĩ tới Trái Đất đang quay.', 'Right. You thought of the spinning Earth.') },
                { text: q('Các sao khác bay quanh Trái Đất, nó thì không', 'Other stars fly round the Earth, but it does not'), feedback: q('Vật nào thật sự đang quay: bầu trời hay Trái Đất?', 'What is really turning: the sky or the Earth?') },
                { text: q('Nó sáng hơn mọi ngôi sao khác trên trời', 'It is brighter than all the other stars'), feedback: q('Độ sáng có làm một ngôi sao đứng yên không?', 'Can brightness make a star stand still?') },
                { text: q('Nó ở gần Trái Đất hơn các ngôi sao khác', 'It is nearer to the Earth than other stars'), feedback: q('Con xem lại hình Trái Đất: ngôi sao nằm theo hướng nào?', 'Look at the picture of the Earth again: in which direction is the star?') }
              ],
              explain: q('Trái Đất tự quay nên ta thấy các sao quay. Điểm nằm trên đường trục thì gần như không đổi chỗ.', 'The Earth spins, so we see the stars turn. A point on the line of the axis hardly moves.')
            }
          },
          {
            type: 'chain',
            title: q('Đo độ cao bằng nắm tay', 'Measuring height with your fist'),
            items: [
              { svg: picAltitude(), alt: q('Góc màu đỏ giữa chân trời và ngôi sao.', 'A red angle between the horizon and the star.'),
                text: q('Độ cao của một ngôi sao là góc từ chân trời lên tới sao đó.', 'The altitude of a star is the angle from the horizon up to it.') },
              { svg: picFist(), alt: q('Bạn nhỏ duỗi thẳng tay, nắm tay che một góc 10°.', 'A child with a straight arm; the fist covers an angle of 10°.'),
                text: q('Duỗi thẳng tay, một nắm tay che khoảng 10° bầu trời.', 'With a straight arm, one fist covers about 10° of the sky.') },
              { svg: stack(2, '20°'), alt: q('Hai nắm tay xếp chồng từ chân trời lên tới sao: 20°.', 'Two fists stacked from the horizon up to the star: 20°.'),
                text: q('Hai nắm tay xếp chồng từ chân trời là khoảng 20°.', 'Two fists stacked up from the horizon make about 20°.') },
              { svg: picLatitude(), alt: q('Trái Đất với đường xích đạo 0° và các đường vĩ độ bắc.', 'The Earth with the equator at 0° and lines of north latitude.'),
                text: q('Càng xa xích đạo về phía bắc, vĩ độ bắc càng lớn.', 'The farther north of the equator, the larger the north latitude.') },
              { svg: picSame(), alt: q('Nơi ở vĩ độ 16° thấy sao Bắc Cực cao 16°.', 'A place at latitude 16° sees Polaris 16° high.'),
                text: q('Sao Bắc Cực cao khoảng bằng vĩ độ bắc của nơi con đứng.', 'Polaris is about as high as the north latitude of your place.') }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q('Tay mỗi người to nhỏ khác nhau, nên đo bằng nắm tay chỉ là ước lượng. Con ngắm sao cùng người lớn, ở chỗ thoáng, xa đường xe chạy và bờ nước.', 'Hands differ in size, so measuring with fists is only an estimate. Watch stars with a grown-up, in an open place away from roads and water.')
          }
        ]
      },

      summary: {
        figure: { svg: picSum(), alt: q('Hình cái gáo chỉ tới sao Bắc Cực, và nắm tay duỗi thẳng để đo góc.', 'The ladle points to Polaris, and a fist at arm’s length measures an angle.') },
        keyPoints: [
          { svg: picPointers(), alt: q('Hai sao chỉ đường ở mép ngoài thân gáo.', 'The two pointers at the outer edge of the bowl.'), text: q('Hai sao ở thân gáo chỉ tới sao Bắc Cực.', 'Two stars of the bowl point to Polaris.') },
          { svg: picFist(), alt: q('Nắm tay duỗi thẳng che góc 10°.', 'A fist at arm’s length covers 10°.'), text: q('Duỗi thẳng tay, một nắm tay che khoảng 10°.', 'At arm’s length, one fist covers about 10°.') },
          { svg: picNorth(), alt: q('Người đứng quay mặt về sao Bắc Cực.', 'A person faces Polaris.'), text: q('Quay mặt về sao Bắc Cực là quay về hướng bắc.', 'Facing Polaris means facing north.') }
        ],
        links: [
          { lesson: 'p6-sun-solar-system', note: q('Vì sao Trái Đất quay làm ta thấy bầu trời chuyển động.', 'Why the spinning Earth makes the sky seem to move.') },
          { lesson: 'm6-angles', note: q('Cách đo và so sánh các góc.', 'How to measure and compare angles.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p6sn-p1',
            type: 'numeric',
            kind: 'compute',
            figure: { svg: stack(3), alt: q('Các nắm tay xếp chồng từ chân trời lên tới một ngôi sao.', 'Fists stacked from the horizon up to a star.') },
            prompt: q('Con duỗi thẳng tay và đo một ngôi sao như trong hình. Ngôi sao đó cao khoảng bao nhiêu độ?', 'You stretch out your arm and measure a star as in the picture. About how many degrees high is it?'),
            answer: 30,
            unit: q('°', '°'),
            wrongFeedback: q('Con đếm số nắm tay trong hình. Mỗi nắm tay che khoảng mấy độ?', 'Count the fists in the picture. About how many degrees does each one cover?'),
            explain: q('Có 3 nắm tay, mỗi nắm khoảng 10°, nên 3 × 10° = 30°.', 'There are 3 fists of about 10° each, so 3 × 10° = 30°.')
          },
          {
            id: 'p6sn-p3',
            type: 'mcq',
            kind: 'find-error',
            figure: { svg: picWest(), alt: q('Một ngôi sao rất sáng ở phía tây; phía bắc có các sao mờ hơn.', 'A very bright star in the west; fainter stars in the north.') },
            prompt: q('An chỉ vào ngôi sao như trong hình và nói: "Sao Bắc Cực kia rồi, nó sáng nhất mà!" An sai ở đâu?', 'An points at the star in the picture and says, "There is Polaris, it is the brightest!" What did An do wrong?'),
            options: [
              { text: q('Chọn sao theo độ sáng', 'Chose the star by brightness'), correct: true, feedback: q('Đúng rồi. An cần nhìn hướng và hình cái gáo.', 'Right. An should use the direction and the ladle.') },
              { text: q('Chưa nhìn lên đỉnh đầu', 'Did not look right overhead'), feedback: q('Ở Việt Nam, sao Bắc Cực cao hay thấp?', 'In Viet Nam, is Polaris high or low?') },
              { text: q('Chưa đợi tới nửa đêm', 'Did not wait until midnight'), feedback: q('Sao Bắc Cực có đổi chỗ trong đêm không?', 'Does Polaris change its place during the night?') },
              { text: q('Chưa đo bằng nắm tay', 'Did not measure with a fist'), feedback: q('Đo độ cao có cho biết đó là sao nào chưa?', 'Does the height alone tell you which star it is?') }
            ],
            explain: q('Nhiều ngôi sao sáng hơn sao Bắc Cực. Ngôi sao An chỉ nằm ở phía tây, không phải phía bắc.', 'Many stars are brighter than Polaris. The star An points at is in the west, not in the north.')
          },
          {
            id: 'p6sn-p4',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picTwo(), alt: q('Hai người nhìn sao Bắc Cực: hình 1 góc lớn hơn, hình 2 góc nhỏ hơn.', 'Two people look at Polaris: the angle is larger in picture 1 and smaller in picture 2.') },
            prompt: q('Hai hình vẽ sao Bắc Cực ở Hà Nội (vĩ độ 21° bắc) và TP.HCM (11° bắc). Hình nào là Hà Nội, sao cao khoảng mấy độ?', 'The pictures show Polaris in Ha Noi (latitude 21° north) and Ho Chi Minh City (11° north). Which one is Ha Noi, and about how high is the star?'),
            options: [
              { text: q('Hình 1, cao khoảng 21°', 'Picture 1, about 21° high'), correct: true, feedback: q('Đúng rồi. Con đã nối vĩ độ với góc nhìn.', 'Right. You linked latitude to the angle.') },
              { text: q('Hình 1, cao khoảng 69°', 'Picture 1, about 69° high'), feedback: q('Góc 69° gần dựng đứng. Con ước lượng lại góc trong hình.', 'An angle of 69° is nearly upright. Estimate the angle in the picture again.') },
              { text: q('Hình 2, cao khoảng 11°', 'Picture 2, about 11° high'), feedback: q('11° là vĩ độ của thành phố nào?', 'Which city has the latitude 11°?') },
              { text: q('Hình 2, cao khoảng 21°', 'Picture 2, about 21° high'), feedback: q('Hai nắm tay có vừa trong góc của hình 2 không?', 'Would two fists fit into the angle of picture 2?') }
            ],
            explain: q('Hà Nội ở xa xích đạo hơn nên sao Bắc Cực cao hơn. Góc ở hình 1 lớn hơn, khoảng 21°.', 'Ha Noi is farther from the equator, so Polaris is higher there. The angle in picture 1 is larger, about 21°.')
          },
          {
            id: 'p6sn-p5',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picTurn(), alt: q('Lúc 20:00 cái gáo ở bên phải, có đường nối tới sao Bắc Cực. Lúc 02:00 cái gáo ở phía trên bên trái.', 'At 20:00 the ladle is on the right, with a line to Polaris. At 02:00 it is at the upper left.') },
            prompt: q('Đến 02:00, cái gáo đã đổi chỗ như trong hình. Lúc này con tìm sao Bắc Cực thế nào?', 'By 02:00 the ladle has moved as in the picture. How do you find Polaris now?'),
            options: [
              { text: q('Vẫn đi theo hai sao chỉ đường', 'Still follow the two pointers'), correct: true, feedback: q('Đúng rồi. Cả cái gáo quay quanh sao Bắc Cực.', 'Right. The whole ladle turns round Polaris.') },
              { text: q('Đi theo hai sao cuối cán gáo', 'Follow the two end stars of the handle'), feedback: q('Con thử kéo dài hai sao đó trong hình bên trái.', 'Try to extend those two stars in the left picture.') },
              { text: q('Đi ngược từ miệng về đáy gáo', 'Go backwards, from rim to bottom'), feedback: q('Ở hình bên trái, đi từ sao nào sang sao nào?', 'In the left picture, from which star to which do you go?') },
              { text: q('Đợi cái gáo về lại chỗ lúc 20:00', 'Wait for the ladle to go back to 20:00'), feedback: q('Hình cái gáo có bị méo đi khi quay không?', 'Does the ladle lose its shape when it turns?') }
            ],
            explain: q('Sau 6 giờ, cái gáo quay được một phần tư vòng nhưng vẫn giữ hình. Hai sao chỉ đường vẫn hướng về sao Bắc Cực.', 'After 6 hours the ladle has made a quarter turn but kept its shape. The pointers still point to Polaris.')
          },
          {
            id: 'p6sn-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Hà Nội ở vĩ độ 21° bắc, Cà Mau ở 9° bắc. Sao Bắc Cực ở Hà Nội cao hơn ở Cà Mau khoảng bao nhiêu độ?', 'Ha Noi is at latitude 21° north, Ca Mau at 9° north. About how many degrees higher is Polaris in Ha Noi than in Ca Mau?'),
            answer: 12,
            unit: q('°', '°'),
            wrongFeedback: q('Con tìm độ cao của sao ở từng nơi trước, rồi so sánh.', 'First find how high the star is in each place, then compare.'),
            explain: q('Ở Hà Nội khoảng 21°, ở Cà Mau khoảng 9°, nên hơn nhau 21° − 9° = 12°.', 'It is about 21° in Ha Noi and 9° in Ca Mau, so the difference is 21° − 9° = 12°.')
          },
          {
            id: 'p6sn-p6',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picAustralia(), alt: q('Trái Đất, người đứng ở phía nam xích đạo, đường chân trời màu cam; sao Bắc Cực ở phía trên cực Bắc.', 'The Earth, a person south of the equator, an orange horizon line; Polaris above the North Pole.') },
            prompt: q('Hình vẽ một người đứng ở Úc và đường chân trời của người đó. Vì sao người đó không thấy sao Bắc Cực?', 'The picture shows a person in Australia and their horizon. Why can this person not see Polaris?'),
            options: [
              { text: q('Trái Đất che mất ngôi sao', 'The Earth hides the star'), correct: true, feedback: q('Đúng rồi. Ngôi sao ở dưới đường chân trời.', 'Right. The star is below the horizon.') },
              { text: q('Trời ở Úc nhiều mây hơn', 'Australia has more clouds'), feedback: q('Đêm không mây thì người đó có thấy không?', 'Would the person see it on a clear night?') },
              { text: q('Ngôi sao ở quá xa nước Úc', 'The star is too far from Australia'), feedback: q('So với đường tới ngôi sao, Trái Đất rất nhỏ. Con nhìn lại đường chân trời.', 'The Earth is tiny next to the way to the star. Look at the horizon again.') },
              { text: q('Ở Úc, Trái Đất quay ngược', 'The Earth spins backwards there'), feedback: q('Cả Trái Đất quay cùng một chiều. Con nhìn đường chân trời.', 'The whole Earth spins one way. Look at the horizon.') }
            ],
            explain: q('Úc nằm ở phía nam xích đạo. Từ đó, sao Bắc Cực luôn ở dưới đường chân trời.', 'Australia lies south of the equator. From there Polaris is always below the horizon.')
          }
        ]
      },

      apply: {
        intro: q('Con dùng cái gáo và nắm tay khi ra ngoài trời đêm.', 'Use the ladle and your fist outdoors at night.'),
        questions: [
          {
            id: 'p6sn-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picWay(), alt: q('Cái gáo có bốn sao đánh số 1, 2 ở mép thân gáo và 3, 4 ở cuối cán; quanh đó có bốn chấm A, B, C, D.', 'The ladle with stars 1 and 2 at the edge of the bowl, 3 and 4 at the end of the handle, and four dots A, B, C, D around it.') },
            prompt: q('Bốn chấm vàng A, B, C, D là bốn chỗ con định tìm. Con đi từ sao nào qua sao nào để tới sao Bắc Cực?', 'The yellow dots A, B, C, D are four places you could search. From which star through which star do you go to reach Polaris?'),
            options: [
              { text: q('Từ 1 qua 2, tới A', 'From 1 through 2, to A'), correct: true, feedback: q('Đúng rồi. Con đã đi đúng chiều và đủ xa.', 'Right. You went the right way and far enough.') },
              { text: q('Từ 1 qua 2, tới B', 'From 1 through 2, to B'), feedback: q('Đúng chiều rồi. Con ước lượng lại quãng đường phải đi.', 'The direction is right. Estimate again how far to go.') },
              { text: q('Từ 2 qua 1, tới C', 'From 2 through 1, to C'), feedback: q('Sao nào ở đáy gáo, sao nào ở miệng gáo?', 'Which star is at the bottom of the bowl and which at the rim?') },
              { text: q('Từ 3 qua 4, tới D', 'From 3 through 4, to D'), feedback: q('Sao 3 và 4 nằm ở phần nào của cái gáo?', 'Which part of the ladle do stars 3 and 4 belong to?') }
            ],
            explain: q('Sao 1 ở đáy gáo, sao 2 ở miệng gáo. Chấm A cách sao 2 khoảng 5 lần đoạn từ 1 đến 2.', 'Star 1 is at the bottom of the bowl, star 2 at the rim. Dot A is about 5 times the distance from 1 to 2 away.')
          },
          {
            id: 'p6sn-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picPalms(), alt: q('Người đứng nhìn về phía bắc, hàng dừa chắn giữa người và ngôi sao thấp.', 'A person looks north; palm trees stand between the person and the low star.') },
            prompt: q('Ở Cà Mau, bố và con tìm sao Bắc Cực, chỉ cao khoảng 9°. Đứng như trong hình thì không thấy. Hai bố con nên làm gì?', 'In Ca Mau you and your father look for Polaris, only about 9° high. From the place in the picture you cannot see it. What should you do?'),
            options: [
              { text: q('Ra chỗ thoáng về phía bắc', 'Go where the north is open'), correct: true, feedback: q('Đúng rồi. Hàng cây che mất phần trời thấp.', 'Right. The trees hide the low part of the sky.') },
              { text: q('Đợi khuya cho sao lên cao', 'Wait for the star to climb'), feedback: q('Sao Bắc Cực có lên cao dần trong đêm không?', 'Does Polaris climb during the night?') },
              { text: q('Ngẩng nhìn ngay trên đỉnh đầu', 'Look right above your heads'), feedback: q('9° là gần chân trời hay gần đỉnh đầu?', 'Is 9° near the horizon or near the point overhead?') },
              { text: q('Quay lại tìm ở phía nam', 'Turn and search in the south'), feedback: q('Tên ngôi sao cho con biết nó ở phía nào?', 'What does the name North Star tell you?') }
            ],
            explain: q('Sao chỉ cao gần một nắm tay nên cây cối dễ che mất. Chỗ thoáng cần xa đường xe chạy và bờ nước.', 'The star is less than one fist high, so trees easily hide it. The open place should be away from roads and water.')
          },
          {
            id: 'p6sn-a3',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picBent(), alt: q('Trên: tay duỗi thẳng, nắm tay ở xa mắt. Dưới: tay co, nắm tay ở gần mắt.', 'Top: a straight arm, the fist far from the eye. Bottom: a bent arm, the fist near the eye.') },
            prompt: q('Hình trên: bạn Nam đo đúng cách. Hình dưới: Hà co tay lại nhưng vẫn tính mỗi nắm là 10°. Số đo của Hà thế nào?', 'Top: Nam measures correctly. Bottom: Ha bends the arm but still counts 10° for each fist. What is wrong with Ha’s result?'),
            options: [
              { text: q('Nhỏ hơn độ cao thật', 'Smaller than the real height'), correct: true, feedback: q('Đúng rồi. Nắm tay ở gần mắt che được nhiều trời hơn.', 'Right. A fist near the eye covers more sky.') },
              { text: q('Lớn hơn độ cao thật', 'Larger than the real height'), feedback: q('Hà cần nhiều hay ít nắm tay hơn Nam để tới ngôi sao?', 'Does Ha need more or fewer fists than Nam to reach the star?') },
              { text: q('Vẫn đúng như của Nam', 'The same as Nam’s result'), feedback: q('Con so góc ở mắt trong hai hình.', 'Compare the angles at the eye in the two pictures.') },
              { text: q('Chỉ sai với sao ở thấp', 'Wrong only for low stars'), feedback: q('Góc mỗi nắm tay che có thay đổi theo độ cao của sao không?', 'Does the angle covered by a fist depend on how high the star is?') }
            ],
            explain: q('Tay ở gần mắt nên mỗi nắm che hơn 10°. Hà đếm được ít nắm hơn, nên số đo bị nhỏ đi.', 'The hand is near the eye, so each fist covers more than 10°. Ha counts fewer fists and gets a smaller number.')
          },
          {
            id: 'p6sn-a4',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picTop(), alt: q('Nhìn từ trên: một người quay mặt về ngôi sao ở hướng bắc, tay phải giơ ngang.', 'From above: a person faces the star in the north, the right arm out to the side.') },
            prompt: q('Hình nhìn từ trên xuống: con quay mặt về sao Bắc Cực và giơ ngang tay phải. Tay con chỉ về hướng nào?', 'Seen from above: you face Polaris and hold your right arm out to the side. Which way does your arm point?'),
            options: [
              { text: q('Hướng đông', 'East'), correct: true, feedback: q('Đúng rồi. Giờ con có thể chỉ cả bốn hướng.', 'Right. Now you can point in all four directions.') },
              { text: q('Hướng tây', 'West'), feedback: q('Trên bản đồ có hướng bắc ở trên, bên phải là hướng nào?', 'On a map with north at the top, what is on the right?') },
              { text: q('Hướng nam', 'South'), feedback: q('Hướng nam ngược với hướng con đang nhìn.', 'South is opposite to the way you are looking.') },
              { text: q('Hướng bắc', 'North'), feedback: q('Trước mặt con là hướng nào, bên cạnh là hướng nào?', 'Which way is in front of you, and which is at your side?') }
            ],
            explain: q('Trước mặt là bắc, sau lưng là nam. Bên phải là đông, bên trái là tây.', 'North is in front of you and south behind you. East is on your right and west on your left.')
          }
        ],
        mission: q('Một tối trời quang khoảng tháng 4 đến tháng 6, con cùng người lớn tìm cái gáo và sao Bắc Cực. Con đo độ cao của sao bằng nắm tay nhé.', 'On a clear evening between April and June, look for the ladle and Polaris with a grown-up. Measure how high the star is with your fist.')
      },

      review: {
        cards: [
          { id: 'p6sn-r1', front: q('Làm sao tìm sao Bắc Cực từ hình cái gáo?', 'How do you find Polaris from the Big Dipper?'), back: q('Đi từ sao ở đáy gáo qua sao ở miệng gáo (mép ngoài), kéo dài thêm khoảng 5 lần.', 'Go from the bottom star through the rim star at the outer edge of the bowl, about 5 times as far again.'), figure: { svg: picFive(), alt: q('Đường từ hai sao chỉ đường tới sao Bắc Cực.', 'The line from the pointers to Polaris.') } },
          { id: 'p6sn-r2', front: q('Vì sao sao Bắc Cực gần như đứng yên suốt đêm?', 'Why does Polaris hardly move all night?'), back: q('Vì trục quay của Trái Đất hướng tới gần ngôi sao này.', 'Because the spin axis of the Earth points close to this star.'), figure: { svg: picAxis(), alt: q('Trục quay của Trái Đất hướng tới gần sao Bắc Cực.', 'The spin axis of the Earth points close to Polaris.') } },
          { id: 'p6sn-r3', front: q('Duỗi thẳng tay, một nắm tay che khoảng bao nhiêu độ?', 'At arm’s length, about how many degrees does one fist cover?'), back: q('Khoảng 10°. Co tay lại thì mỗi nắm che nhiều hơn 10°.', 'About 10°. With a bent arm each fist covers more than 10°.'), figure: { svg: picFist(), alt: q('Nắm tay duỗi thẳng che một góc.', 'A fist at arm’s length covers an angle.') } },
          { id: 'p6sn-r4', front: q('Ở nơi con sống, sao Bắc Cực cao khoảng bao nhiêu độ?', 'About how high is Polaris where you live?'), back: q('Khoảng bằng vĩ độ bắc nơi đó: Hà Nội 21°, TP.HCM 11°, Cà Mau 9°.', 'About the north latitude of the place: Ha Noi 21°, Ho Chi Minh City 11°, Ca Mau 9°.'), figure: { svg: picSame(), alt: q('Vĩ độ 16° thì sao Bắc Cực cao 16°.', 'At latitude 16° Polaris is 16° high.') } },
          { id: 'p6sn-r5', front: q('Con quay mặt về sao Bắc Cực. Hướng đông ở bên nào?', 'You face Polaris. On which side is east?'), back: q('Bên tay phải. Bên trái là tây, sau lưng là nam.', 'On your right. West is on your left and south is behind you.'), figure: { svg: picNorth(), alt: q('Người đứng quay mặt về sao Bắc Cực.', 'A person faces Polaris.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
