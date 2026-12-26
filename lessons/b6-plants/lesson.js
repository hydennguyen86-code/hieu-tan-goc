/* b6-plants — Thực vật
 * (KHTN 6, Chương VII Bài 34, Kết nối tri thức; trang 115–122).
 * Đối chiếu CT GDPT 2018 môn KHTN 6; số liệu loài thực vật Việt Nam trong bảng minh hoạ ghi nhận theo sách giáo khoa (có thể thay đổi theo cập nhật IUCN).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * Facts checked on 2026-12-25:
 * - Moss: rhizoids only hold it, water and minerals enter through the leaves, spores
 *   (https://www.uaex.uada.edu/environment-nature/musings-on-nature-blog/posts/moss.aspx). Some mosses have simple water-carrying cells; grade 6 says "no vessels".
 * - Tree fern: about 4 m, spores under the leaves, also grows in Viet Nam (https://www.nparks.gov.sg/florafaunaweb/flora/1/5/1544).
 * - Water clover is a fern, spore cases at the leaf-stalk bases (https://en.wikipedia.org/wiki/Marsilea_quadrifolia).
 * - Cycads are gymnosperms that look like palms (https://www.aber.ac.uk/en/life-sciences/our-facilities/botany-gardens/cycadophyta).
 * - Platycladus: 6 or 8 cone scales that open when ripe, wingless seeds (http://www.conifers.org/cu/Platycladus.php).
 * - Photosynthesis needs light, plants respire day and night, leaves give off water vapour
 *   (https://extension.oregonstate.edu/catalog/em-9901-plant-growth-development).
 * - Roots hold river banks
 *   (https://extension.illinois.edu/blogs/everyday-environment/2026-10-08-how-plant-roots-hold-soil-place-and-help-prevent-streambank-erosion).
 * - Oleander: all parts poisonous (https://medlineplus.gov/ency/article/002884.htm), also the smoke (https://www3.ha.org.hk/toxicplant/en/nerium_oleander.html).
 *   Datura: a family in hospital after eating it (https://nhandan.vn/ocop/5-nguoi-dan-o-dak-lak-bi-ngo-doc-ca-doc-duoc-post768615.html).
 * - Species counts for Viet Nam (10 300, 691, 481, 69): only in the textbook, no web source opened; the lesson says they may have changed.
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
  /* A path written around (0, 0), moved to (x, y), k times as large; f = -1 mirrors it. */
  function sh(d, x, y, k, f) { return d.replace(/(-?[\d.]+) (-?[\d.]+)/g, function (_, a, b) { return r1(x + a * k * (f || 1)) + ' ' + r1(y + b * k); }); }
  /* A leaf from (x, y), a = angle in degrees (0 = right, 90 = up). */
  function leaf(x, y, len, w, a, fill, stroke) {
    var c = Math.cos(a * Math.PI / 180), s = -Math.sin(a * Math.PI / 180);
    function p(u, v) { return r1(x + u * c - v * s) + ' ' + r1(y + u * s + v * c); }
    return blob('M ' + p(0, 0) + ' Q ' + p(len * 0.45, -w) + ' ' + p(len, 0) + ' Q ' + p(len * 0.45, w) + ' ' + p(0, 0) + ' Z', fill || '#4ade80', stroke || GREEN, 1.5);
  }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function moon(x, y, r) { return blob('M ' + x + ' ' + (y - r) + ' Q ' + (x - r * 1.5) + ' ' + y + ' ' + x + ' ' + (y + r) + ' Q ' + (x - r * 0.5) + ' ' + y + ' ' + x + ' ' + (y - r) + ' Z', '#fde047', RUST, 1.5); }
  function sun(x, y, r) { var d = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; d += 'M ' + r1(x + 1.35 * r * Math.cos(a)) + ' ' + r1(y + 1.35 * r * Math.sin(a)) + ' L ' + r1(x + 1.8 * r * Math.cos(a)) + ' ' + r1(y + 1.8 * r * Math.sin(a)) + ' '; } return curve(d, '#d97706', 2.5) + dot(x, y, r, '#fde047', '#d97706', 2); }
  var WOOD = '#92400e', SPORE = '#a16207', VES = '#0284c7';
  /* One moss plant; y = ground. */
  function mossOne(x, y, k) {
    var s = curve(sh('M 0 0 L -9 13 M 0 0 L 1 16 M 0 0 L 9 12', x, y, k), WOOD, 1.5);
    [[-1, 0], [1, -4], [-1, -9], [1, -13], [-1, -18], [1, -22], [-1, -26], [1, -30]].forEach(function (c) { s += leaf(x, y + c[1] * k, 14 * k, 5 * k, c[0] > 0 ? 35 : 145, '#4ade80'); });
    return s + curve(sh('M 0 0 L 0 -34', x, y, k), GREEN, 2.5) + curve(sh('M 0 -34 L 1 -56', x, y, k), SPORE, 2) + oval(x + 1 * k, y - 61 * k, 4.5 * k, 7 * k, '#eab308', SPORE, 1.5);
  }
  /* A leaf cut into many leaflets, from (x, y); bend moves its middle. */
  function frond(x, y, len, a, bend, fill, dots) {
    var c = Math.cos(a * Math.PI / 180), n = -Math.sin(a * Math.PI / 180), out = '', back = '', spots = '', N = Math.max(6, Math.round(len / 9));
    function q2(t) { var u = t * len, v = bend * 4 * t * (1 - t); return [x + u * c + v * n, y + u * n - v * c]; }
    for (var i = 1; i <= N; i++) {
      var t = 0.12 + 0.86 * i / N, p = q2(t), e = q2(t - 0.02), dir = Math.atan2(-(p[1] - e[1]), p[0] - e[0]) * 180 / Math.PI, L = len * 0.24 * (1.12 - t);
      [58, -58].forEach(function (d) {
        out += leaf(p[0], p[1], L, L * 0.28, dir + d, fill || '#22c55e');
        if (dots) [0.35, 0.68].forEach(function (f) { spots += dot(p[0] + L * f * Math.cos((dir + d) * Math.PI / 180), p[1] - L * f * Math.sin((dir + d) * Math.PI / 180), 2.6, SPORE); });
      });
    }
    var a0 = q2(0), a1 = q2(1), m = q2(0.5);
    back = curve('M ' + r1(a0[0]) + ' ' + r1(a0[1]) + ' Q ' + r1(2 * m[0] - (a0[0] + a1[0]) / 2) + ' ' + r1(2 * m[1] - (a0[1] + a1[1]) / 2) + ' ' + r1(a1[0]) + ' ' + r1(a1[1]), '#166534', 2.5);
    return out + back + spots;
  }
  function roots(x, y, k) { return curve(sh('M 0 0 Q -4 12 -22 20 M -10 13 L -14 26 M 0 0 L 2 28 M 0 0 Q 6 12 24 18 M 11 12 L 16 25', x, y, k), WOOD, 2.5); }
  function fernPlant(x, y, k) {
    return roots(x, y, k) + frond(x, y, 78 * k, 140, -9 * k) + frond(x, y, 78 * k, 40, 9 * k) + frond(x, y, 84 * k, 108, -5 * k) + frond(x, y, 84 * k, 72, 5 * k) +
      curve(sh('M 0 0 Q 3 -20 0 -34 Q -3 -46 7 -47 Q 15 -45 12 -37 Q 8 -33 5 -39', x, y, k), '#65a30d', 3.5);
  }
  /* A pine cone, scales a little open; x, y = middle. */
  function cone(x, y, k) {
    var s = oval(x, y, 20 * k, 30 * k, '#78350f', '#451a03', 2);
    [[0, -22, 1], [-9, -13, 1], [9, -13, 1], [-15, -2, 1], [0, -2, 1], [15, -2, 1], [-11, 10, 1], [11, 10, 1], [0, 21, 1]].forEach(function (c) { s += blob(sh('M -9 0 Q -8 -10 0 -11 Q 8 -10 9 0 Q 0 7 -9 0 Z', x + c[0] * k, y + c[1] * k, k), '#b45309', '#451a03', 1.5); });
    return s;
  }
  function needles(x, y, k, a) { var d = ''; for (var i = -3; i <= 3; i++) { var r = (a + i * 15) * Math.PI / 180; d += 'M ' + r1(x) + ' ' + r1(y) + ' L ' + r1(x + 26 * k * Math.cos(r)) + ' ' + r1(y - 26 * k * Math.sin(r)) + ' '; } return curve(d, '#15803d', 2.2); }
  function pineTwig(x, y, k) { return curve(sh('M 0 0 Q 40 -6 92 -30', x, y, k), WOOD, 5 * k) + needles(x + 30 * k, y - 5 * k, k, 110) + needles(x + 55 * k, y - 12 * k, k, 90) + needles(x + 74 * k, y - 21 * k, k, 75) + needles(x + 92 * k, y - 30 * k, k, 30) + needles(x + 40 * k, y - 6 * k, k * 0.8, 260); }
  function flower(x, y, r, col, mid) { var s = ''; for (var i = 0; i < 5; i++) { var a = (i * 72 - 90) * Math.PI / 180; s += oval(x + r * 0.62 * Math.cos(a), y + r * 0.62 * Math.sin(a), r * 0.44, r * 0.44, col, '#94a3b8', 1.2); } return s + dot(x, y, r * 0.3, mid || '#facc15', RUST, 1.2); }
  /* A cut stem: with tubes (blue rings) or without. */
  function cutStem(x, y, r, tubes) {
    var s = dot(x, y, r, '#d9f99d', '#4d7c0f', 3);
    if (tubes) for (var i = 0; i < 8; i++) s += '<circle class="vessel" cx="' + r1(x + r * 0.64 * Math.cos(i * Math.PI / 4)) + '" cy="' + r1(y + r * 0.64 * Math.sin(i * Math.PI / 4)) + '" r="' + r1(r * 0.13) + '" fill="#e0f2fe" stroke="' + VES + '" stroke-width="3"/>';
    return s;
  }
  function seed(x, y, k, col) { return '<ellipse class="seed" cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(5 * k) + '" ry="' + r1(8 * k) + '" fill="' + (col || '#f59e0b') + '" stroke="#78350f" stroke-width="1.8"/>'; }
  /* A spore case that has just opened. */
  function sporeCase(x, y, k) {
    var s = curve(sh('M 0 34 L 0 8', x, y, k), SPORE, 3) + blob(sh('M -10 8 Q -14 -8 -7 -14 L 7 -14 Q 14 -8 10 8 Q 0 14 -10 8 Z', x, y, k), '#eab308', SPORE, 2);
    [[-3, -21], [6, -25], [-11, -28], [15, -20], [1, -31], [-18, -20], [12, -32]].forEach(function (p) { s += '<circle class="spore" cx="' + r1(x + p[0] * k) + '" cy="' + r1(y + p[1] * k) + '" r="2" fill="' + SPORE + '"/>'; });
    return s;
  }
  function podOpen(x, y, k) { return blob(sh('M -34 -12 Q -6 -34 35 8 Q -4 30 -34 -12 Z', x, y, k), '#bef264', GREEN, 3) + [[-17, -9], [-3, -4], [11, 2]].map(function (p) { return seed(x + p[0] * k, y + p[1] * k, 0.85 * k, '#fef3c7'); }).join(''); }
  function crown(x, y, k, n, col) { var s = ''; for (var i = 0; i < n; i++) { var a = 8 + i * 164 / (n - 1); s += frond(x, y, 62 * k, a, (a < 90 ? 9 : -9) * k, col); } return s; }
  function bean(x, y) {
    var s = roots(x, y, 0.8) + curve('M ' + x + ' ' + y + ' Q ' + (x - 8) + ' ' + (y - 50) + ' ' + (x + 4) + ' ' + (y - 104), GREEN, 4);
    [[-4, -40, 160], [-3, -62, 20], [0, -84, 155], [4, -104, 60]].forEach(function (c) { [0, 45, -45].forEach(function (d) { s += leaf(x + c[0], y + c[1], 26, 11, c[2] + d, '#4ade80'); }); });
    return s + blob(sh('M 0 0 Q 26 4 34 34 Q 12 26 0 0 Z', x - 2, y - 42, 1), '#a3e635', GREEN, 2) + flower(x - 32, y - 92, 10, '#ffffff');
  }
  function ground(y, h) { return box(0, y, 400, h, '#e7d3b1', null, 0); }
  function tree(x, y, k) {
    return box(x - 6 * k, y - 50 * k, 12 * k, 52 * k, WOOD, null, 2) + [[-20, -58, 20], [20, -58, 20], [0, -78, 24], [0, -56, 20]].map(function (c) { return dot(x + c[0] * k, y + c[1] * k, c[2] * k, '#22c55e', GREEN, 2); }).join('') + dot(x, y - 62 * k, 20 * k, '#22c55e');
  }
  function rose(x, y) {
    return curve('M ' + x + ' ' + y + ' Q ' + (x - 5) + ' ' + (y - 40) + ' ' + x + ' ' + (y - 76), GREEN, 5) + leaf(x - 2, y - 28, 34, 11, 28) + leaf(x - 3, y - 40, 34, 11, 150) +
      dot(x, y - 90, 25, '#e11d48', '#881337', 2) + curve(sh('M -17 4 Q -8 20 9 14 Q 22 4 13 -10 Q 0 -20 -10 -9 Q -14 4 0 6 Q 10 2 4 -6 Q -2 -8 -4 -2', x, y - 90, 1), '#881337', 2.2);
  }
  function drops(list) { return curve(list.map(function (p) { return 'M ' + p[0] + ' ' + p[1] + ' L ' + (p[0] - 4) + ' ' + (p[1] + 12); }).join(' '), VES, 2.5); }
  function bamboo(x, y) {
    var s = curve('M ' + x + ' ' + (y + 2) + ' Q ' + (x - 10) + ' ' + (y + 20) + ' ' + (x - 22) + ' ' + (y + 30) + ' M ' + x + ' ' + (y + 2) + ' V ' + (y + 38) + ' M ' + x + ' ' + (y + 2) + ' Q ' + (x + 10) + ' ' + (y + 20) + ' ' + (x + 22) + ' ' + (y + 30), '#78350f', 2.5);
    [-12, 0, 12].forEach(function (d, i) {
      var h = 62 + 9 * (i % 2); s += box(x + d - 3, y - h, 6, h + 2, '#65a30d', '#365314', 2);
      s += curve('M ' + (x + d - 3) + ' ' + (y - 20) + ' h 6 M ' + (x + d - 3) + ' ' + (y - 40) + ' h 6', '#365314', 2) + leaf(x + d, y - h, 20, 4, 40) + leaf(x + d, y - h, 20, 4, 140) + leaf(x + d, y - h + 14, 18, 4, 20) + leaf(x + d, y - h + 14, 18, 4, 160);
    });
    return s;
  }
  function pot(x, y, k) { return curve('M ' + x + ' ' + y + ' V ' + (y - 34 * k), GREEN, 4) + leaf(x, y - 12 * k, 30 * k, 11 * k, 25) + leaf(x, y - 16 * k, 30 * k, 11 * k, 155) + leaf(x, y - 32 * k, 28 * k, 10 * k, 55) + leaf(x, y - 32 * k, 28 * k, 10 * k, 125) + blob(sh('M -18 0 L 18 0 L 13 24 L -13 24 Z', x, y, k), '#ea580c', RUST, 2); }

  function picHook() {
    return svgWrap(212, ground(138, 20) + '<g data-plant="moss">' + mossOne(34, 138, 0.9) + mossOne(56, 138, 1.05) + mossOne(80, 138, 0.95) + mossOne(102, 138, 0.8) + '</g><g data-plant="pine">' + pineTwig(142, 76, 1.05) + cone(196, 102, 1) + '</g><g data-plant="rose">' + rose(334, 138) + '</g>' +
      T(66, 178, 'Rêu', 'Moss') + T(198, 178, 'Thông', 'Pine') + T(330, 178, 'Hoa hồng', 'Rose'));
  }
  /* The four groups */
  function picTubes() {
    var s = box(290, 22, 80, 104, '#d9f99d', '#4d7c0f', 6);
    [306, 330, 354].forEach(function (x) { s += box(x - 6, 24, 12, 100, '#e0f2fe', VES, 0) + arrow(x, 106, x, 46, VES); });
    return svgWrap(204, bean(68, 128) + cutStem(200, 74, 46, true) + s + T(66, 170, 'Cây đậu', 'Bean') + T(200, 170, 'Cắt ngang', 'Cut across') + T(332, 170, 'Cắt dọc', 'Lengthwise'));
  }
  function picMoss() { return svgWrap(204, box(20, 106, 190, 34, '#e7d3b1', null, 8) + mossOne(62, 108, 1.3) + mossOne(114, 108, 1.45) + mossOne(166, 108, 1.25) + cutStem(306, 78, 48, false) + T(114, 170, 'Rễ giả', 'Rhizoids') + T(306, 170, 'Cắt ngang', 'Cut across')); }
  function picFern() { return svgWrap(204, box(20, 106, 190, 34, '#e7d3b1', null, 8) + fernPlant(114, 108, 1.05) + cutStem(306, 78, 48, true) + T(114, 170, 'Rễ thật', 'True roots') + T(306, 170, 'Cắt ngang', 'Cut across')); }
  function picSpores() { return svgWrap(192, sporeCase(92, 74, 1.7) + frond(196, 108, 170, 18, 10, '#4ade80', true) + T(92, 158, 'Rêu', 'Moss') + T(286, 158, 'Dương xỉ', 'Fern')); }
  function bigScale(x, y, k) { return blob(sh('M -32 -8 Q -26 -34 0 -34 Q 26 -34 32 -8 Q 28 18 0 34 Q -28 18 -32 -8 Z', x, y, k), '#b45309', '#451a03', 2.5) + seed(x - 12 * k, y - 4 * k, 1.2 * k) + seed(x + 12 * k, y - 4 * k, 1.2 * k); }
  function picCone() { return svgWrap(200, cone(100, 72, 1.8) + arrow(152, 72, 220, 72) + bigScale(296, 72, 1.6) + T(100, 164, 'Nón thông', 'Pine cone') + T(296, 164, 'Một vảy', 'One scale')); }
  function picFruit() { return svgWrap(186, flower(88, 64, 38, '#ffffff') + arrow(146, 64, 210, 64) + podOpen(300, 66, 1.9) + T(88, 148, 'Hoa đậu', 'Bean flower') + T(300, 148, 'Quả đậu', 'Bean pod')); }
  /* What plants do */
  function gasPic(day) {
    var left = day ? ['Carbon dioxide'] : ['Oxygen'], right = day ? ['Oxygen'] : ['Carbon dioxide'], lx = day ? 112 : 74, rx = day ? 326 : 288;
    return svgWrap(176, (day ? sun(270, 26, 13) : '') + pot(200, 100, 1.35) + arrow(lx, 122, 150, 76, BLUE) + arrow(250, 76, rx, 122, RUST) + T(lx, 160, left[0]) + T(rx, 160, right[0]));
  }
  function picCool() {
    return svgWrap(196, sun(40, 34, 15) + ground(130, 12) + tree(196, 132, 1.15) + box(270, 108, 74, 7, WOOD, INK, 2) + box(276, 114, 6, 18, WOOD) + box(332, 114, 6, 18, WOOD) + oval(262, 135, 100, 5, '#a8a29e') +
      [[140, 58], [250, 52], [228, 24]].map(function (p) { return curve(sh('M 0 0 Q -8 -8 0 -14 Q 8 -20 0 -28', p[0], p[1], 1), VES, 3); }).join('') + T(104, 164, 'Hơi nước', 'Water vapour') + T(300, 164, 'Bóng mát', 'Shade'));
  }
  function picSoil() {
    return svgWrap(206, blob('M 0 90 L 400 132 V 152 H 0 Z', '#d6b98c', RUST, 2) + [[70, 97], [200, 111], [330, 124]].map(function (p) { return curve(sh('M 0 0 Q -8 14 -24 20 M 0 0 L 2 26 M 0 0 Q 8 14 26 24', p[0], p[1], 1), '#78350f', 3) + tree(p[0], p[1], 0.88); }).join('') +
      drops([[26, 14], [118, 20], [136, 48], [146, 16], [254, 30], [264, 62], [276, 24], [384, 40], [376, 78]]) + T(200, 174, 'Rễ giữ đất', 'Roots hold soil'));
  }
  function picFood() {
    var worm = [0, 1, 2, 3, 4].map(function (i) { return dot(166 + i * 15, 84 - (i % 2) * 8, 11, '#a3e635', GREEN, 2); }).join('') + dot(229, 81, 2, INK), bird = oval(334, 76, 32, 21, '#38bdf8', LINE) + dot(306, 56, 14, '#38bdf8', LINE, 2) + blob('M 293 52 L 278 58 L 294 62 Z', '#f59e0b', RUST, 1.5) + dot(303, 53, 2.4, INK) + blob('M 362 70 L 390 60 L 384 84 Z', '#0284c7', LINE, 2) + curve('M 328 97 V 110 M 342 97 V 110', RUST, 3) + blob('M 324 68 Q 346 60 356 80 Q 336 88 324 68 Z', '#0284c7', LINE, 1.5);
    return svgWrap(172, leaf(26, 96, 84, 26, 25) + curve('M 26 96 L 100 62', GREEN, 2) + arrow(112, 80, 146, 80) + worm + arrow(240, 80, 266, 80) + bird + T(62, 138, 'Lá', 'Leaf') + T(196, 138, 'Sâu', 'Caterpillar') + T(334, 138, 'Chim', 'Bird'));
  }
  function picUse() {
    var rice = blob('M 28 62 Q 68 26 108 62 Z', '#ffffff', LINE, 2) + blob('M 22 62 H 114 Q 108 104 68 104 Q 28 104 22 62 Z', '#bfdbfe', BLUE);
    var wood = [0, 1, 2].map(function (i) { return box(150 + i * 6, 40 + i * 22, 98, 18, '#d9a066', WOOD, 3) + curve('M ' + (162 + i * 6) + ' ' + (49 + i * 22) + ' h 60', WOOD, 1.5); }).join('');
    var med = box(310, 44, 44, 60, '#bbf7d0', GREEN, 6) + box(316, 30, 32, 14, '#64748b', INK, 3) + leaf(320, 86, 30, 10, 50);
    return svgWrap(172, rice + wood + med + T(68, 138, 'Gạo', 'Rice') + T(204, 138, 'Gỗ', 'Timber') + T(332, 138, 'Thuốc', 'Medicine'));
  }
  /* Bars to one scale: 10 300 species = 150 wide. */
  function picBars() {
    var s = '';
    [['Hạt kín', 'Angiosperms', 10300, '#f472b6'], ['Dương xỉ', 'Ferns', 691, '#22c55e'], ['Rêu', 'Mosses', 481, '#84cc16'], ['Hạt trần', 'Gymnosperms', 69, '#b45309']].forEach(function (r, i) {
      var y = 14 + i * 58, w = r[2] / 10300 * 145, vi = String(r[2]).replace(/^10/, '10 '), en = String(r[2]).replace(/^10/, '10,');
      s += '<rect class="bar" x="150" y="' + y + '" width="' + r1(w) + '" height="34" fill="' + r[3] + '"/>' + T(10, y + 20, r[0], r[1], { anchor: 'start' }) + T(150 + w + 9, y + 25, vi, en, { anchor: 'start' });
    });
    return svgWrap(248, s);
  }
  function picMap() {
    function cell(x, y, art, vi, en) { return box(x, y, 188, 136, '#ffffff', '#94a3b8', 10) + art + T(x + 94, y + 102, vi, en); }
    return svgWrap(292, cell(8, 6, mossOne(46, 78, 0.95) + mossOne(68, 78, 1) + sporeCase(140, 48, 1), 'Rêu', 'Moss') + cell(204, 6, frond(222, 78, 78, 38, 5) + sporeCase(346, 48, 1), 'Dương xỉ', 'Fern') +
      cell(8, 150, cone(58, 190, 1) + bigScale(142, 190, 0.95), 'Hạt trần', 'Gymnosperm') + cell(204, 150, flower(252, 190, 26, '#ffffff') + podOpen(342, 190, 0.95), 'Hạt kín', 'Angiosperm'));
  }
  /* Questions */
  function picTreeFern() {
    var s = box(70, 92, 14, 132, '#78350f', INK, 3) + curve([104, 122, 140, 158, 176, 194, 210].map(function (y) { return 'M 72 ' + y + ' L 77 ' + (y + 6) + ' L 82 ' + y; }).join(' '), '#d6a56a', 2) + crown(77, 94, 1.02, 8, '#16a34a') + curve('M 77 94 Q 82 70 80 52 Q 78 40 87 40 Q 95 43 91 50 Q 86 53 85 46', '#65a30d', 4);
    s += ground(224, 12);
    s += dot(196, 42, 34, '#f0f9ff', LINE, 3) + curve(sh('M -8 30 Q -12 0 -8 -12 Q -2 -26 12 -18 Q 20 -8 11 0 Q 0 4 0 -6 Q 4 -13 8 -7', 196, 44, 1), '#65a30d', 6);
    s += dot(196, 120, 34, '#f0f9ff', LINE, 3) + leaf(168, 120, 58, 26, 0, '#bbf7d0') + curve('M 168 120 H 224', GREEN, 2) + [[182, 113], [196, 110], [210, 113], [182, 127], [196, 130], [210, 127]].map(function (p) { return dot(p[0], p[1], 4.5, SPORE, INK, 1); }).join('');
    s += cutStem(196, 196, 32, true);
    return svgWrap(240, s + T(244, 38, 'Lá non', 'Young leaf', { anchor: 'start' }) + T(244, 116, 'Dưới lá', 'Under a leaf', { anchor: 'start' }) + T(244, 194, 'Thân cắt', 'Cut trunk', { anchor: 'start' }));
  }
  function picArbor() {
    var fresh = '', open = '';
    [[-18, -16], [18, -16], [-22, 8], [22, 8], [-9, 24], [9, 24], [0, -4]].forEach(function (p) { fresh += oval(98 + p[0], 70 + p[1], 16, 17, '#86c5a4', '#166534', 2) + curve('M ' + (98 + p[0]) + ' ' + (70 + p[1] - 6) + ' l 5 -9', '#166534', 3); });
    [150, 30, 205, 335, 118, 62].forEach(function (a) { open += leaf(296, 82, 58, 17, a, '#a16207', '#451a03'); });
    open += [[272, 62], [320, 62], [264, 88], [328, 88], [286, 50], [306, 50]].map(function (p) { return seed(p[0], p[1], 1, '#fcd34d'); }).join('');
    return svgWrap(186, fresh + arrow(160, 74, 218, 74) + open + T(98, 148, 'Lúc hái', 'Picked') + T(296, 148, 'Đã khô', 'Dried'));
  }
  function picTray() {
    var s = '', i;
    for (i = 0; i < 9; i++) s += mossOne(56 + i * 22, 108, 0.95).replace(/#4ade80/g, i % 2 ? '#ca8a04' : '#a3a83a').replace(/#15803d/g, '#854d0e');
    s += box(34, 108, 214, 28, '#7c5a3a', INK, 5) + box(36, 126, 210, 8, '#7dd3fc');
    s += blob('M 300 44 H 362 V 96 H 300 Z', '#94a3b8', INK, 2.5) + curve('M 362 54 Q 388 60 362 88', INK, 4) + blob('M 300 74 L 262 96 L 266 104 L 300 90 Z', '#94a3b8', INK, 2) + drops([[262, 108], [254, 108]]);
    return svgWrap(200, s + T(82, 166, 'Gốc ướt', 'Wet base') + T(262, 166, 'Ngọn khô vàng', 'Dry yellow tops'));
  }
  function picBank() {
    return svgWrap(206, box(0, 98, 400, 60, '#d6b98c') + box(0, 158, 400, 48, '#7dd3fc') + curve('M 0 172 Q 25 164 50 172 Q 75 180 100 172 Q 125 164 150 172 Q 175 180 200 172 Q 225 164 250 172 Q 275 180 300 172 Q 325 164 350 172 Q 375 180 400 172', '#0284c7', 2.5) + curve('M 133 90 V 156 M 267 90 V 156', INK, 2) +
      bamboo(40, 100) + bamboo(96, 100) + bamboo(304, 100) + bamboo(360, 100) + T(68, 196, '1') + T(200, 196, '2') + T(332, 196, '3'));
  }
  function picRunoff() {
    function hill(x, trees) { return blob('M ' + x + ' 58 L ' + (x + 180) + ' 116 V 128 H ' + x + ' Z', '#d6b98c', RUST, 2) + (trees ? tree(x + 34, 70, 0.62) + tree(x + 88, 87, 0.62) + tree(x + 142, 105, 0.62) : curve([0, 1, 2].map(function (i) { var a = 12 + i * 34; return 'M ' + (x + a) + ' ' + r1(54 - i * 7 + a * 0.322) + ' L ' + (x + 172) + ' ' + r1(109.4 - i * 7); }).join(' '), VES, 4.5)) + drops([[x + 14, 10], [x + 60, 14], [x + 114, 10], [x + 164, 24], [x + 170, 52]]); }
    return svgWrap(250, hill(10, false) + hill(210, true) + T(100, 158, 'Đồi trọc', 'Bare hill') + T(300, 158, 'Có rừng', 'With forest') + T(100, 216, '21 m³/s') + T(300, 216, '0,6 m³/s', '0.6 m³/s'));
  }
  function picBox() {
    function one(x, sky, vi, en, pc) { var night = sky === '#1e3a8a'; return box(x - 58, 8, 116, 112, sky, LINE, 8) + (night ? moon(x + 34, 30, 11) : sun(x + 34, 30, 9)) + pot(x - 4, 88, 0.95) + T(x, 150, vi, en) + T(x, 208, pc); }
    return svgWrap(222, one(68, '#e0f2fe', 'Sáng', 'Morning', '21%') + one(200, '#fed7aa', 'Chiều', 'Evening', '23%') + one(332, '#1e3a8a', 'Hết đêm', 'Night over', '22%'));
  }
  function picSteps() {
    var s = box(20, 110, 360, 34, '#cbd5e1', LINE) + box(20, 76, 250, 34, '#cbd5e1', LINE) + box(20, 42, 140, 34, '#cbd5e1', LINE), i;
    for (i = 0; i < 6; i++) s += mossOne(172 + i * 16, 74, 0.42) + mossOne(286 + i * 15, 108, 0.42);
    return svgWrap(156, s + oval(214, 92, 30, 6, '#7dd3fc', VES, 1.5) + oval(330, 126, 34, 6, '#7dd3fc', VES, 1.5) + drops([[190, 10], [230, 18], [286, 12], [310, 40], [350, 20], [372, 52]]));
  }
  function picFire() {
    var logs = curve('M 40 112 L 128 76 M 44 76 L 132 112 M 36 98 L 138 94', WOOD, 13) + curve('M 40 112 L 128 76 M 44 76 L 132 112', '#d9a066', 2);
    var s = curve('M 206 116 Q 280 92 366 34', '#78350f', 5);
    [[236, 107, 205], [236, 107, 95], [272, 94, 215], [272, 94, 90], [304, 77, 210], [304, 77, 85], [334, 56, 200], [334, 56, 100]].forEach(function (p) { s += leaf(p[0], p[1], 40, 5.5, p[2] - 60, '#a3a35c', '#57534e') + leaf(p[0], p[1], 36, 5.5, p[2] - 145, '#a3a35c', '#57534e'); });
    s += flower(362, 34, 15, '#f9a8d4', '#fbcfe8') + flower(342, 24, 12, '#f9a8d4', '#fbcfe8');
    return svgWrap(204, logs + s + T(88, 170, 'Củi', 'Firewood') + T(286, 170, 'Trúc đào khô', 'Dry oleander'));
  }

  KL.registerLesson({
    id: 'b6-plants',
    version: 2,
    minutes: 30,
    summary: q('Rêu, dương xỉ, thông và hoa hồng khác nhau ở đâu, và cây xanh giúp gì cho mọi loài?',
      'How do moss, ferns, pines and roses differ, and what do plants do for every living thing?'),

    terms: [
      { vi: 'ngành Rêu', en: 'mosses', note: q('cây rất nhỏ, không có mạch dẫn, sinh sản bằng bào tử', 'very small plants with no vessels; they reproduce by spores') },
      { vi: 'ngành Dương xỉ', en: 'ferns', note: q('có mạch dẫn, có rễ, thân, lá thật, sinh sản bằng bào tử', 'have vessels and true roots, stems and leaves; they reproduce by spores') },
      { vi: 'thực vật hạt trần', en: 'gymnosperms', note: q('có hạt nằm lộ ra, không có hoa và quả, ví dụ thông, vạn tuế', 'seeds lie in the open, no flowers or fruits, for example pine and cycad') },
      { vi: 'thực vật hạt kín', en: 'angiosperms', note: q('có hoa, hạt nằm trong quả, ví dụ lúa, đậu, bưởi', 'have flowers and seeds inside fruits, for example rice, beans, pomelo') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Thực vật', en: 'Plants' }, url: 'https://www.youtube.com/watch?v=8p0DchYJLqI' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Các nhóm thực vật', en: 'Plant groups' }, url: 'https://www.youtube.com/watch?v=UrjoCBLquvc' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Vai trò của thực vật', en: 'Roles of plants' }, url: 'https://www.youtube.com/watch?v=2m0tBtvB3eU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Plant classification mosses ferns gymnosperms angiosperms (tiếng Anh)', 'Plant groups (English)'), url: search('classification of plants mosses ferns gymnosperms angiosperms kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Role of plants in oxygen and preventing erosion (tiếng Anh)', 'Roles of plants (English)'), url: search('importance of plants oxygen soil erosion for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Trong công viên có rêu, một cây thông và một khóm hoa hồng. An chỉ thấy hoa trên khóm hồng.',
          'A park has moss, a pine tree and a rose bush. An sees flowers only on the rose bush.'),
        figure: { svg: picHook(), alt: q('Rêu trên mặt đất, một cành thông mang nón và một bông hoa hồng.', 'Moss on the ground, a pine twig with a cone, and a rose in bloom.') },
        text: q('An nghĩ rêu và thông chưa tới mùa ra hoa thôi.', 'An thinks it is just not the season yet for the moss and the pine.'),
        prompt: q('Theo con, tới mùa thì những cây nào ra hoa?', 'Which plants do you think will flower when the season comes?'),
        options: [
          { text: q('Cả ba cây', 'All three plants') },
          { text: q('Chỉ cây hoa hồng', 'Only the rose') },
          { text: q('Hoa hồng và thông', 'The rose and the pine') }
        ],
        answer: 1,
        reveal: q('Rêu và thông không bao giờ ra hoa. Chúng có cách khác để sinh ra cây con, và đó là chìa khoá để chia nhóm thực vật.',
          'Moss and pine never flower. They have other ways to make new plants, and that is the key to sorting plants into groups.')
      },

      explore: {
        intro: q('Trong thân nhiều cây có mạch dẫn: những ống rất nhỏ đưa nước đi, vẽ bằng các vòng xanh dương. Con xem hình phóng to, chọn dấu hiệu rồi đoán nhóm.',
          'Many stems have vessels: tiny tubes that carry water, drawn here as blue rings. Study the zoomed pictures, choose the clue, then predict the group.'),
        widget: 'b6-plants/dichotomous-key',
        tasks: [
          { id: 'try-two', auto: true, text: q('Chọn đúng cả dấu hiệu lẫn nhóm ngay lần đầu cho 2 mẫu cây.', 'Get both the clue and the group right the first time for 2 plants.') },
          { id: 'try-all', auto: true, text: q('Nhận ra đủ cả bốn nhóm thực vật ngay lần đầu.', 'Recognise all four plant groups on a first try.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bốn nhóm thực vật', 'Four groups of plants'),
            items: [
              { svg: picTubes(), alt: q('Thân cây đậu cắt ngang có các vòng xanh dương; cắt dọc có ba ống, nước đi lên.', 'A bean stem cut across shows blue rings; cut lengthwise it shows three tubes with water going up.'),
                text: q('Mạch dẫn là những ống rất nhỏ, đưa nước từ rễ lên lá.', 'Vessels are tiny tubes that carry water from the roots up to the leaves.') },
              { svg: picMoss(), alt: q('Ba cây rêu bám đất bằng những sợi ngắn; thân cắt ngang không có vòng nào.', 'Three moss plants held to the soil by short threads; the cut stem has no rings.'),
                text: q('Rêu rất nhỏ, không có mạch dẫn, chỉ có rễ giả để bám.', 'Mosses are very small, have no vessels, and only have rhizoids to hold on.') },
              { svg: picFern(), alt: q('Cây dương xỉ có rễ dài; thân cắt ngang có các vòng mạch dẫn.', 'A fern with long roots; the cut stem has rings of vessels.'),
                text: q('Dương xỉ có mạch dẫn và rễ thật nên thường cao lớn hơn rêu.', 'Ferns have vessels and true roots, so they usually grow bigger than mosses.') },
              { svg: picSpores(), alt: q('Túi của rêu bung ra các hạt bụi nhỏ; mặt dưới lá dương xỉ có nhiều chấm nâu.', 'A moss case letting out tiny dust; the underside of a fern leaf with many brown dots.'),
                text: q('Cả rêu và dương xỉ đều sinh sản bằng bào tử nhỏ như bụi.', 'Both mosses and ferns reproduce by spores as fine as dust.') },
              { svg: picCone(), alt: q('Nón thông và một vảy tách ra, trên vảy có hai hạt.', 'A pine cone and one of its scales with two seeds on it.'),
                text: q('Cây hạt trần có hạt nằm lộ trên vảy của nón, và nón không phải là quả.', 'Gymnosperm seeds lie bare on the scales of a cone, and a cone is not a fruit.') },
              { svg: picFruit(), alt: q('Hoa đậu trắng, rồi thành quả đậu có ba hạt bên trong.', 'A white bean flower, then a bean pod with three seeds inside.'),
                text: q('Cây hạt kín ra hoa, rồi hạt lớn lên bên trong quả.', 'Angiosperms flower, and then their seeds grow inside a fruit.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b6pl-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Thầy cô đưa con một cây xanh nhỏ xíu có bào tử. Nó là rêu hay một cây dương xỉ còn non? Việc nào giúp con biết chắc?',
                'You find a tiny green plant with spores. Is it a moss or a young fern? What would tell you for sure?'),
              options: [
                { text: q('Cắt ngang thân rồi soi kính lúp', 'Cut the stem and use a magnifier'), correct: true, feedback: q('Đúng rồi. Con đang tìm các ống nhỏ trong thân.', 'Right. You are looking for the tiny tubes in the stem.') },
                { text: q('Đo xem cây cao bao nhiêu', 'Measure how tall the plant is'), feedback: q('Cây dương xỉ mới mọc thì cao chừng nào?', 'How tall is a fern that has just started to grow?') },
                { text: q('Xem chỗ cây mọc có ẩm không', 'Check whether the place is damp'), feedback: q('Con nghĩ xem có phải chỉ một nhóm thích chỗ ẩm không.', 'Is there only one group that likes damp places?') }
              ],
              explain: q('Thân có mạch dẫn thì đó là dương xỉ, không có thì là rêu.', 'If the stem has vessels it is a fern; if not, it is a moss.')
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Trúc đào và cà độc dược rất độc. Con không hái, không nếm, không bẻ cây lạ. Nếu ai lỡ ăn, con báo người lớn đưa đi cấp cứu ngay.',
              'Oleander and datura are very poisonous. Do not pick, taste or break unknown plants. If anyone has eaten some, tell a grown-up to get emergency help at once.')
          },
          {
            type: 'chain',
            title: q('Cây xanh giúp gì cho mọi loài?', 'What do plants do for every living thing?'),
            items: [
              { svg: gasPic(true), alt: q('Chậu cây dưới nắng: carbon dioxide đi vào lá, oxygen đi ra.', 'A potted plant in the sun: carbon dioxide goes into the leaves, oxygen comes out.'),
                text: q('Khi có ánh sáng, cây quang hợp: lấy carbon dioxide và thải ra oxygen.', 'In the light plants photosynthesise: they take in carbon dioxide and give out oxygen.') },
              { svg: gasPic(false), alt: q('Chậu cây: oxygen đi vào, carbon dioxide đi ra.', 'A potted plant: oxygen goes in, carbon dioxide comes out.'),
                text: q('Cây cũng hô hấp như con người: lấy oxygen và thải ra carbon dioxide.', 'Plants also respire as people do: they take in oxygen and give out carbon dioxide.') },
              { svg: picCool(), alt: q('Tán cây toả hơi nước lên cao và che bóng xuống một chiếc ghế.', 'A tree giving off water vapour and shading a bench.'),
                text: q('Lá thoát hơi nước và che nắng nên dưới tán cây mát hơn.', 'Leaves give off water vapour and block the sun, so it is cooler under a tree.') },
              { svg: picSoil(), alt: q('Mưa rơi trên sườn đồi có ba cây, rễ cây lan trong đất.', 'Rain falling on a slope with three trees whose roots spread in the soil.'),
                text: q('Tán lá đỡ bớt mưa, rễ giữ đất nên đất ít bị cuốn trôi.', 'The leaves soften the rain and the roots hold the soil, so less of it washes away.') },
              { svg: picFood(), alt: q('Mũi tên đi từ chiếc lá tới con sâu, rồi tới con chim.', 'Arrows from a leaf to a caterpillar to a bird.'),
                text: q('Cây tự làm ra thức ăn, rồi nuôi sống nhiều loài động vật.', 'Plants make their own food and then feed many kinds of animals.') },
              { svg: picUse(), alt: q('Bát cơm, mấy tấm gỗ và một lọ thuốc.', 'A bowl of rice, some planks and a bottle of medicine.'),
                text: q('Con người lấy từ cây lương thực, gỗ và cả thuốc chữa bệnh.', 'People get food, timber and even medicines from plants.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b6pl-w2',
              type: 'mcq',
              kind: 'predict',
              figure: { svg: picBars(), alt: q('Số loài ở Việt Nam: hạt kín 10 300, dương xỉ 691, rêu 481, hạt trần 69.', 'Species in Viet Nam: angiosperms 10,300, ferns 691, mosses 481, gymnosperms 69.') },
              prompt: q('Mỗi loài thực vật ở Việt Nam được ghi vào một thẻ, trộn đều. Con rút một thẻ mà không nhìn. Thẻ đó dễ thuộc nhóm nào nhất?',
                'Each plant species in Viet Nam is written on one card and the cards are mixed. You draw one without looking. Which group is most likely?'),
              options: [
                { text: q('Hạt kín', 'Angiosperms'), correct: true, feedback: q('Đúng rồi. Con đã so độ dài các thanh.', 'Right. You compared the lengths of the bars.') },
                { text: q('Dương xỉ', 'Ferns'), feedback: q('Con so thanh này với thanh dài nhất nhé.', 'Compare this bar with the longest one.') },
                { text: q('Cả bốn nhóm như nhau', 'All four the same'), feedback: q('Mỗi loài một thẻ. Vậy số thẻ của các nhóm có bằng nhau không?', 'One card for each species. Do the groups have equal numbers of cards?') }
              ],
              explain: q('Nhóm này nhiều gấp hơn 8 lần ba nhóm kia cộng lại. Đây là số liệu trong sách, có thể đã đổi.', 'This group has over 8 times as many as the other three together. These are textbook numbers and may have changed.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Bốn ô: rêu và dương xỉ có túi bào tử; hạt trần có nón, hạt trên vảy; hạt kín có hoa, hạt trong quả.', 'Four boxes: moss and fern with spore cases; gymnosperm with a cone and seeds on a scale; angiosperm with a flower and seeds in a pod.') },
        keyPoints: [
          { svg: picSpores(), alt: q('Bào tử của rêu và dương xỉ.', 'Spores of a moss and a fern.'), text: q('Rêu, dương xỉ có bào tử; chỉ dương xỉ có mạch dẫn.', 'Mosses and ferns have spores; only ferns have vessels.') },
          { svg: picCone(), alt: q('Nón thông và hạt trên vảy.', 'A pine cone and seeds on a scale.'), text: q('Hạt trần: hạt lộ ra. Hạt kín: hạt nằm trong quả.', 'Gymnosperms: bare seeds. Angiosperms: seeds inside fruits.') },
          { svg: picSoil(), alt: q('Cây giữ đất trên sườn đồi.', 'Trees holding the soil on a slope.'), text: q('Cây xanh thêm oxygen, giữ đất và nuôi sống nhiều loài.', 'Plants add oxygen, hold soil and feed many living things.') }
        ],
        links: [
          { lesson: 'b6-classification', note: q('Dùng khoá lưỡng phân để tách bốn nhóm thực vật ở bài này.', 'Use a dichotomous key to separate the four plant groups of this lesson.') },
          { lesson: 'b6-organisms', note: q('Xem lại rễ, thân, lá là những cơ quan gồm nhiều mô.', 'Look again at roots, stems and leaves as organs made of many tissues.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b6pl-p1',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picTreeFern(), alt: q('Cây có thân cột và chùm lá ở ngọn. Phóng to: lá non cuộn tròn, mặt dưới lá có chấm nâu, thân cắt có vòng xanh dương.', 'A plant with a pole-like trunk and a crown of leaves. Zoomed: a curled young leaf, brown dots under a leaf, blue rings in the cut trunk.') },
            prompt: q('Bên suối có một cây cao chừng 4 m, nhìn xa giống cây cau. Con xem kĩ hình phóng to. Cây thuộc nhóm nào?', 'By a stream stands a plant about 4 m tall that looks like a palm from far away. Study the zoomed pictures. Which group is it in?'),
            options: [
              { text: q('Dương xỉ', 'Ferns'), correct: true, feedback: q('Đúng rồi. Chiều cao không đánh lừa được con.', 'Right. Its height did not fool you.') },
              { text: q('Hạt kín', 'Angiosperms'), feedback: q('Con có thấy hoa hay quả ở đâu trong hình không?', 'Do you see a flower or a fruit anywhere in the picture?') },
              { text: q('Hạt trần', 'Gymnosperms'), feedback: q('Những chấm nâu dưới lá có phải là hạt không?', 'Are the brown dots under the leaf seeds?') },
              { text: q('Rêu', 'Mosses'), feedback: q('Con xem lại hình thân cắt.', 'Look at the cut trunk again.') }
            ],
            explain: q('Đây là dương xỉ thân gỗ: có mạch dẫn, và các chấm nâu dưới lá chứa bào tử.', 'This is a tree fern: it has vessels, and the brown dots under the leaves hold spores.')
          },
          {
            id: 'b6pl-p2',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picArbor(), alt: q('Một chùm xanh nhỏ có mấu; khi khô, nó mở ra thành các vảy gỗ, trên vảy có hạt.', 'A small green lump with hooks; dried, it opens into woody scales with seeds on them.') },
            prompt: q('Na hái vài “quả” trắc bách diệp, để khô thì chúng mở ra như hình. Cây trắc bách diệp thuộc nhóm nào?', 'Na picks some “fruits” of an arborvitae tree. Once dry, they open as in the picture. Which group is the tree in?'),
            options: [
              { text: q('Hạt trần', 'Gymnosperms'), correct: true, feedback: q('Đúng rồi. Con đã nhìn chỗ hạt nằm, không nghe theo tên gọi.', 'Right. You looked at where the seeds lie, not at the name.') },
              { text: q('Hạt kín', 'Angiosperms'), feedback: q('Con tìm xem có gì bọc quanh từng hạt không.', 'Is anything wrapped around each seed?') },
              { text: q('Dương xỉ', 'Ferns'), feedback: q('Dương xỉ sinh sản bằng gì? Trong hình có thứ đó không?', 'What do ferns reproduce by? Is it in the picture?') },
              { text: q('Rêu', 'Mosses'), feedback: q('Con nhìn xem trên các vảy có gì.', 'Look at what lies on the scales.') }
            ],
            explain: q('“Quả” Na hái thật ra là nón, giống nón thông nhưng nhỏ hơn nhiều.', 'Na’s “fruit” is really a cone, like a pine cone but much smaller.')
          },
          {
            id: 'b6pl-p3',
            type: 'mcq',
            kind: 'find-error',
            figure: { svg: picTray(), alt: q('Khay rêu: nước đọng ở gốc, ngọn rêu ngả vàng. Bên cạnh là bình tưới.', 'A tray of moss: water around the base, yellowing tops. A watering can stands beside it.') },
            prompt: q('Minh trồng rêu trong khay và chỉ tưới vào gốc như tưới đậu. Gốc luôn ướt mà ngọn vẫn khô vàng. Minh quên điều gì?', 'Minh grows moss in a tray and waters only the base, as for beans. The base stays wet but the tops turn dry and yellow. What did Minh forget?'),
            options: [
              { text: q('Rêu không có ống đưa nước lên', 'Moss has no tubes to carry water up'), correct: true, feedback: q('Đúng rồi. Rêu và đậu lấy nước khác nhau.', 'Right. Moss and beans get water in different ways.') },
              { text: q('Rễ rêu mọc sâu hơn rễ đậu', 'Moss roots go deeper than bean roots'), feedback: q('Con nhớ lại phần bám đất của rêu dài hay ngắn.', 'Is the part that holds moss to the soil long or short?') },
              { text: q('Rêu cần ít nước hơn cây đậu', 'Moss needs less water than beans'), feedback: q('Vậy sao ngọn rêu lại khô vàng?', 'Then why are the tops dry and yellow?') },
              { text: q('Rêu chỉ hút nước vào ban đêm', 'Moss only takes in water at night'), feedback: q('Gốc ướt cả ngày lẫn đêm mà ngọn vẫn khô.', 'The base is wet day and night, yet the tops are dry.') }
            ],
            explain: q('Rêu thấm nước ngay qua mặt lá. Minh nên phun sương lên cả khay.', 'Moss soaks up water through its leaves. Minh should mist the whole tray.')
          },
          {
            id: 'b6pl-p4',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picBank(), alt: q('Bờ sông chia ba đoạn: đoạn 1 và 3 có tre, rễ ăn vào đất; đoạn 2 chỉ còn đất trống.', 'A river bank in three stretches: 1 and 3 have bamboo with roots in the soil; 2 is bare soil.') },
            prompt: q('Bờ sông có tre mọc kín. Nếu người ta đào bỏ hết tre ở đoạn 2 thì mùa nước lớn, đoạn nào dễ mất đất nhất?', 'Bamboo covers a river bank. If people dig out all the bamboo in stretch 2, which stretch loses soil most easily at high water?'),
            options: [
              { text: q('Đoạn ở giữa', 'The middle one'), correct: true, feedback: q('Đúng rồi. Con đã xem trong đất còn gì giữ lại.', 'Right. You checked what is left to hold the soil.') },
              { text: q('Hai đoạn hai bên', 'The two side ones'), feedback: q('Tre có làm nặng bờ, nhưng rễ của nó làm gì trong đất?', 'Bamboo adds weight, but what do its roots do in the soil?') },
              { text: q('Cả ba đoạn như nhau', 'All three the same'), feedback: q('Nước như nhau, nhưng con so phần dưới mặt đất xem.', 'The water is the same, but compare what is below the ground.') },
              { text: q('Không đoạn nào', 'None of them'), feedback: q('Bờ đất cứng khi khô. Khi ngập nước lâu thì sao?', 'The bank is hard when dry. What about after days under water?') }
            ],
            explain: q('Rễ tre đan vào nhau giữ đất. Muốn bờ chắc lại, người ta trồng cây ven bờ.', 'Bamboo roots weave together and hold the soil. To make a bank firm again, people plant along it.')
          },
          {
            id: 'b6pl-p5',
            type: 'mcq',
            kind: 'compute',
            figure: { svg: picRunoff(), alt: q('Đồi trọc: 21 m³/s. Đồi có rừng: 0,6 m³/s.', 'Bare hill: 21 m³/s. Hill with forest: 0.6 m³/s.') },
            prompt: q('Giả sử cùng một trận mưa, người ta đo lượng nước chảy trên mặt hai quả đồi như hình. Đồi trọc gấp mấy lần đồi có rừng?', 'Suppose that in the same rain the water running down two hills is measured as shown. How many times the forest hill is the bare hill?'),
            options: [
              { text: q('35 lần', '35 times'), correct: true, feedback: q('Đúng rồi. Con đã chia đúng.', 'Right. You divided correctly.') },
              { text: q('3,5 lần', '3.5 times'), feedback: q('Con nhân thử lại: kết quả này nhân 0,6 có ra 21 không?', 'Check: does this times 0.6 give 21?') },
              { text: q('20,4 lần', '20.4 times'), feedback: q('Con vừa tính hơn kém. Đề hỏi gấp mấy lần.', 'You found the difference. The question asks how many times.') },
              { text: q('12,6 lần', '12.6 times'), feedback: q('Con vừa nhân hai số. Gấp mấy lần thì dùng phép tính nào?', 'You multiplied. Which operation gives “how many times”?') }
            ],
            explain: q('21 : 0,6 = 35. Nước chảy nhanh và nhiều thì cuốn theo nhiều đất hơn.', '21 ÷ 0.6 = 35. More and faster water carries off more soil.')
          },
          {
            id: 'b6pl-p6',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picBox(), alt: q('Hộp kính có chậu cây, đo oxygen ba lần: sáng 21%, chiều 23%, hết đêm 22%.', 'A glass box with a plant, oxygen measured three times: morning 21%, evening 23%, end of the night 22%.') },
            prompt: q('Giả sử một chậu cây ở trong hộp kính kín, người ta đo oxygen ba lần như hình. Vì sao qua đêm oxygen giảm?', 'Suppose a potted plant is in a sealed glass box and the oxygen is measured three times as shown. Why does it drop overnight?'),
            options: [
              { text: q('Cây chỉ hô hấp, không quang hợp', 'The plant respires but does not photosynthesise'), correct: true, feedback: q('Đúng rồi. Con đã tách riêng hai việc của cây.', 'Right. You kept the plant’s two activities apart.') },
              { text: q('Cây chỉ quang hợp, không hô hấp', 'The plant photosynthesises but does not respire'), feedback: q('Quang hợp cần gì? Ban đêm có thứ đó không?', 'What does photosynthesis need? Is it there at night?') },
              { text: q('Cây ngừng cả hai việc đó', 'The plant stops both activities'), feedback: q('Nếu vậy thì con số có thay đổi không?', 'Then would the number change?') },
              { text: q('Cây làm cả hai việc như ban ngày', 'The plant does both, just as by day'), feedback: q('Con so chiều thay đổi ban ngày với ban đêm.', 'Compare the direction of change by day and by night.') }
            ],
            explain: q('Cây hô hấp suốt ngày đêm. Ban ngày cây tạo ra oxygen nhiều hơn lượng nó dùng.', 'Plants respire day and night. By day they make more oxygen than they use.')
          }
        ]
      },

      apply: {
        intro: q('Con dùng điều đã học cho sân nhà, chuyến đi chơi và những cây quanh con.', 'Use what you have learned for your yard, a trip and the plants around you.'),
        mission: q('Cùng người lớn, con tìm một chỗ có rêu và một cây dương xỉ. Con chỉ nhìn, rồi ghi lại: chỗ đó khô hay ẩm, nắng hay râm?',
          'With a grown-up, find a mossy spot and a fern. Only look, then write down: is it dry or damp, sunny or shady there?'),
        questions: [
          {
            id: 'b6pl-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picSteps(), alt: q('Bậc thềm ngoài trời mưa, có vũng nước và rêu mọc ở hai bậc dưới.', 'Outdoor steps in the rain, with puddles and moss on the two lower steps.') },
            prompt: q('Bậc thềm nhà con trơn vì rêu. Người lớn đã cọ sạch, nhưng mùa mưa nào rêu cũng mọc lại. Làm gì để rêu khó mọc lại nhất?', 'Moss makes your steps slippery. Grown-ups scrub it off, but it comes back every rainy season. What best keeps it from growing back?'),
            options: [
              { text: q('Giữ bậc thềm khô, có nắng', 'Keep the steps dry and sunny'), correct: true, feedback: q('Đúng rồi. Con đã đổi điều kiện sống của rêu.', 'Right. You changed the conditions moss lives in.') },
              { text: q('Cắt hết túi bào tử của rêu', 'Cut off all its spore cases'), feedback: q('Bào tử còn có thể bay từ nơi khác tới không?', 'Can spores still blow in from elsewhere?') },
              { text: q('Phủ bạt kín cả bậc thềm', 'Cover the steps with a tarp'), feedback: q('Dưới tấm bạt sẽ khô nắng hay ẩm râm?', 'Will it be dry and sunny under the tarp, or damp and shady?') },
              { text: q('Cọ thật mạnh cho đứt rễ', 'Scrub hard to break its roots'), feedback: q('Rêu có rễ thật ăn sâu vào bậc thềm không?', 'Does moss have true roots deep in the steps?') }
            ],
            explain: q('Khơi cho nước thoát, tỉa bớt cành che nắng. Khi cọ rêu, con đi dép chống trượt và làm cùng người lớn.', 'Let the water drain and trim branches that block the sun. When scrubbing moss, wear non-slip shoes and work with a grown-up.')
          },
          {
            id: 'b6pl-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picFire(), alt: q('Đống củi và một cành trúc đào khô có lá dài hẹp, hoa hồng nhạt.', 'A pile of firewood and a dry oleander branch with long narrow leaves and pale pink flowers.') },
            prompt: q('Lớp con đi trại, thầy cô sắp nhóm lửa. Một bạn kéo tới một cành trúc đào khô để làm củi. Con làm gì?', 'Your class is camping and the teachers are about to light a fire. A friend drags over a dry oleander branch as firewood. What do you do?'),
            options: [
              { text: q('Bảo bạn bỏ ra và báo thầy cô', 'Have it put aside and tell a teacher'), correct: true, feedback: q('Đúng rồi. Con giữ an toàn cho cả nhóm.', 'Right. You kept the whole group safe.') },
              { text: q('Đốt luôn vì cành đã khô', 'Burn it, since it is dry'), feedback: q('Cành khô cháy sẽ ra khói. Khói đó đi vào đâu?', 'A burning branch makes smoke. Where does that smoke go?') },
              { text: q('Đốt, nhưng mọi người đứng xa', 'Burn it, but have everyone stand back'), feedback: q('Gió có thể thổi khói về phía mọi người không?', 'Could the wind blow the smoke towards people?') },
              { text: q('Tuốt hết lá rồi mới đốt', 'Strip off the leaves, then burn it'), feedback: q('Có phải chỉ lá của cây này mới độc không?', 'Are the leaves the only poisonous part?') }
            ],
            explain: q('Mọi phần của trúc đào đều độc, kể cả khói khi đốt. Ai đã chạm vào cành thì rửa tay với xà phòng.', 'Every part of oleander is poisonous, even the smoke. Anyone who touched the branch should wash their hands with soap.')
          },
          {
            id: 'b6pl-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Con chọn hai cây có thật quanh nhà hoặc trường, thuộc hai nhóm khác nhau. Con nhận ra nhóm nhờ đâu, và mỗi cây có ích gì?',
              'Choose two real plants near your home or school from two different groups. How did you tell the groups, and what is each plant good for?'),
            points: [
              q('Hai cây thuộc hai nhóm khác nhau', 'Two plants from two different groups'),
              q('Mỗi cây một dấu hiệu nhìn thấy được: hoa, quả, nón hay chấm bào tử dưới lá', 'One visible sign for each: flower, fruit, cone or spore dots under the leaves'),
              q('Mỗi cây một lợi ích', 'One benefit for each plant')
            ],
            model: q('Cây xoài sân trường là cây hạt kín vì có hoa, và hạt nằm trong quả. Nó cho quả ăn và bóng mát. Chậu dương xỉ ở hiên nhà có những chấm bào tử nâu dưới lá. Nó làm hiên nhà xanh mát hơn.',
              'The mango tree at school is an angiosperm because it has flowers and its seed is inside the fruit. It gives fruit and shade. The potted fern on our porch has brown spore dots under its leaves. It makes the porch greener and cooler.'),
            explain: q('Bài làm tốt nêu dấu hiệu con tự nhìn thấy, không chỉ nêu tên nhóm.', 'A good answer gives signs you saw yourself, not only the names of the groups.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-pl-moss', front: q('Vì sao cây rêu chỉ thấp bé?', 'Why do mosses stay so small?'), back: q('Rêu không có mạch dẫn để đưa nước lên cao.', 'They have no vessels to carry water up high.'), figure: { svg: picMoss(), alt: q('Rêu và thân cắt ngang.', 'Moss and a cut stem.') } },
          { id: 'r-pl-fern', front: q('Dương xỉ giống rêu ở điểm nào, khác ở điểm nào?', 'How are ferns like mosses, and how do they differ?'), back: q('Giống: sinh sản bằng bào tử. Khác: dương xỉ có mạch dẫn và rễ thật.', 'Alike: both reproduce by spores. Different: ferns have vessels and true roots.'), figure: { svg: picFern(), alt: q('Dương xỉ và thân cắt ngang.', 'A fern and a cut stem.') } },
          { id: 'r-pl-gym', front: q('Nón thông có phải là quả không?', 'Is a pine cone a fruit?'), back: q('Không. Hạt nằm lộ trên vảy của nón, nên thông là cây hạt trần.', 'No. The seeds lie bare on its scales, so a pine is a gymnosperm.'), figure: { svg: picCone(), alt: q('Nón thông và một vảy.', 'A pine cone and one scale.') } },
          { id: 'r-pl-ang', front: q('Nhìn vào đâu để biết một cây là cây hạt kín?', 'What shows that a plant is an angiosperm?'), back: q('Cây có hoa, và hạt nằm trong quả.', 'It has flowers, and its seeds are inside a fruit.'), figure: { svg: picFruit(), alt: q('Hoa đậu và quả đậu.', 'A bean flower and a bean pod.') } },
          { id: 'r-pl-role', front: q('Kể ba việc cây xanh làm cho mọi loài.', 'Name three things plants do for other living things.'), back: q('Thêm oxygen khi có ánh sáng, giữ đất, làm thức ăn. Cây còn làm mát không khí.', 'Add oxygen in the light, hold the soil, give food. They also cool the air.'), figure: { svg: picSoil(), alt: q('Cây trên sườn đồi trong mưa.', 'Trees on a slope in the rain.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
