/* b6-lab-field — Thực hành: phân biệt các nhóm thực vật; tìm hiểu sinh vật ngoài thiên nhiên (v2)
 * Nguồn tham khảo (truy cập 2026-12-25):
 * - Chương trình GDPT 2018 môn KHTN 6; SGK KHTN 6 (Kết nối tri thức), các bài thực hành phân biệt các nhóm thực vật và tìm hiểu sinh vật ngoài thiên nhiên:
 *   nhãn mẫu 5 cm x 8 cm để trong túi nylon, ghi tên loài, nơi thu, môi trường sống, ngày lấy, người lấy; kính lúp cho loài nhỏ, ống nhòm cho loài ở xa; khoá miệng vợt; thả mẫu về chỗ cũ.
 *   Sách cho dùng panh với loài có nọc; bài này cố ý không theo: trẻ chỉ đứng xa.
 * All drawings and questions are self-made. Facts checked on 2026-12-25:
 * - Stings: tell an adult; swollen lips, mouth or throat or trouble breathing need an ambulance (https://www.nhs.uk/conditions/insect-bites-and-stings/;
 *   https://www.nhs.uk/conditions/anaphylaxis/). Do not disturb hives, do not swat, move away slowly (https://www.nemours.org/kidshealth/parents/articles/bee-stings.html).
 * - Stick insects look like sticks and keep still; a few species can change their shade (https://en.wikipedia.org/wiki/Phasmatodea).
 * - Mosses have no vessels and take up water through their surface, spores in a capsule (https://en.wikipedia.org/wiki/Moss); ferns have vessels and spores under the leaf
 *   (https://en.wikipedia.org/wiki/Fern); bare seeds on cones (https://en.wikipedia.org/wiki/Gymnosperm); jointed legs and a hard outer cover (https://en.wikipedia.org/wiki/Arthropod).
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
  function at(x, y, k) { return function (a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }; }
  function seg(x1, y1, x2, y2, col, w) { return curve('M ' + r1(x1) + ' ' + r1(y1) + ' L ' + r1(x2) + ' ' + r1(y2), col || LINE, w || 3); }
  /* A number or letter in a white square. */
  function badge(x, y, n) { return box(x - 17, y - 17, 34, 34, '#ffffff', INK, 8) + T(x, y + 8, n); }
  function lens(x, y, r, a) { var c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return seg(x + r * c, y + r * s, x + r * 2.1 * c, y + r * 2.1 * s, '#475569', 9) + dot(x, y, r, 'rgba(224,242,254,0.12)', '#0284c7', 5); }
  function person(x, y, k, col) { return dot(x, y - 50 * k, 9 * k, '#fcd9b6', LINE, 1.5) + box(x - 9 * k, y - 41 * k, 18 * k, 22 * k, col || '#60a5fa', LINE, 4) + seg(x - 5 * k, y - 18 * k, x - 5 * k, y, LINE, 5 * k) + seg(x + 5 * k, y - 18 * k, x + 5 * k, y, LINE, 5 * k); }
  var WOOD = '#92400e';
  var SPORE = '#a16207';
  var VES = '#0284c7';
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
  function legs(list, x, y, k, col, w) { return list.map(function (d) { return curve(sh(d, x, y, k), col, w).replace('<path', '<path class="leg"'); }).join(''); }
  /* Shrimp seen from above: ten walking legs. */
  function shrimp(x, y, k) {
    var L = [-22, -15, -8, -1, 6].map(function (t, i) { return 'M -8 ' + t + ' L -26 ' + (t - 8 + i * 4) + ' L -36 ' + (t - 2 + i * 6); }), R = L.map(function (d) { return d.replace(/(-?\d+) (-?\d+)/g, function (_, a, b) { return -a + ' ' + b; }); });
    return legs(L.concat(R), x, y, k, '#c2410c', 2.6) + curve(sh('M -4 -36 Q -20 -52 -36 -50 M 4 -36 Q 20 -52 36 -50', x, y, k), '#c2410c', 2) + [-1, 0, 1].map(function (f) { return leaf(x, y + 44 * k, 22 * k, 6 * k, 270 + f * 32, '#fdba74', '#c2410c'); }).join('') +
      blob(sh('M 0 -50 L 11 -28 L 12 8 Q 8 30 5 48 L -5 48 Q -8 30 -12 8 L -11 -28 Z', x, y, k), '#fed7aa', '#c2410c', 2.5) + curve(sh('M -12 10 Q 0 15 12 10 M -10 21 Q 0 26 10 21 M -8 32 Q 0 37 8 32 M -6 41 Q 0 45 6 41', x, y, k), '#c2410c', 2) + dot(x - 9 * k, y - 32 * k, 3 * k, INK) + dot(x + 9 * k, y - 32 * k, 3 * k, INK);
  }
  function leafAt(x, y, k, turn, col) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') rotate(' + (turn || 0) + ') scale(' + k + ')">' + blob('M 0 0 Q 12 -14 32 0 Q 12 14 0 0 Z', col || '#4ade80', GREEN, 2) + curve('M 0 0 L 24 0', GREEN, 1.5) + '</g>'; }
  function pine(x, y, k) { var p = at(x, y, k); return box(x - 3 * k, y - 12 * k, 6 * k, 12 * k, '#92400e') + blob('M ' + p(0, -58) + ' L ' + p(17, -30) + ' L ' + p(9, -30) + ' L ' + p(21, -10) + ' L ' + p(-21, -10) + ' L ' + p(-9, -30) + ' L ' + p(-17, -30) + ' Z', '#15803d', '#14532d', 1.5); }
  function daisy(x, y, k, col) { var s = seg(x, y, x, y - 26 * k, GREEN, 3 * k) + leafAt(x, y - 8 * k, 0.4 * k, -25), i; for (i = 0; i < 6; i++) s += dot(x + 8 * k * Math.cos(i * Math.PI / 3), y - 32 * k + 8 * k * Math.sin(i * Math.PI / 3), 5 * k, col || '#ffffff', '#64748b', 1); return s + dot(x, y - 32 * k, 5 * k, '#facc15', '#a16207', 1); }
  function butterfly(x, y, k) { return oval(x - 9 * k, y - 6 * k, 9 * k, 8 * k, '#f472b6', '#9d174d', 1.5) + oval(x + 9 * k, y - 6 * k, 9 * k, 8 * k, '#f472b6', '#9d174d', 1.5) + oval(x - 7 * k, y + 7 * k, 6 * k, 6 * k, '#fbcfe8', '#9d174d', 1.5) + oval(x + 7 * k, y + 7 * k, 6 * k, 6 * k, '#fbcfe8', '#9d174d', 1.5) + seg(x, y - 12 * k, x, y + 12 * k, INK, 3 * k); }
  function bird(x, y, k, col) { var p = at(x, y, k); return seg(x - 2 * k, y + 10 * k, x - 2 * k, y + 19 * k, '#b45309', 2) + seg(x + 5 * k, y + 10 * k, x + 5 * k, y + 19 * k, '#b45309', 2) + blob('M ' + p(-16, 0) + ' L ' + p(-34, 5) + ' L ' + p(-31, -5) + ' Z', col || '#60a5fa', LINE, 1.5) + oval(x, y, 18 * k, 11 * k, col || '#60a5fa', LINE, 1.5) + dot(x + 16 * k, y - 10 * k, 8 * k, col || '#60a5fa', LINE, 1.5) + blob('M ' + p(23, -13) + ' L ' + p(32, -9) + ' L ' + p(23, -6) + ' Z', '#f59e0b', LINE, 1) + dot(x + 18 * k, y - 12 * k, 1.7 * k, INK) + curve('M ' + p(-10, -3) + ' Q ' + p(0, 9) + ' ' + p(9, 0), LINE, 1.5); }
  function bee(x, y, k) { return oval(x - 5 * k, y - 13 * k, 7 * k, 11 * k, '#e0f2fe', '#64748b', 1.5) + oval(x + 6 * k, y - 13 * k, 7 * k, 11 * k, '#e0f2fe', '#64748b', 1.5) + oval(x, y, 17 * k, 10 * k, '#facc15', INK, 1.5) + seg(x - 5 * k, y - 8 * k, x - 5 * k, y + 8 * k, INK, 4 * k) + seg(x + 4 * k, y - 8 * k, x + 4 * k, y + 8 * k, INK, 4 * k) + dot(x + 16 * k, y, 6 * k, INK) + curve('M ' + r1(x + 19 * k) + ' ' + r1(y - 5 * k) + ' L ' + r1(x + 25 * k) + ' ' + r1(y - 13 * k), INK, 1.5); }
  function hand(x, y, k) { var p = at(x, y, k); return blob('M ' + p(-46, -10) + ' L ' + p(-10, -14) + ' Q ' + p(0, -26) + ' ' + p(10, -22) + ' Q ' + p(12, -14) + ' ' + p(6, -11) + ' L ' + p(38, -10) + ' Q ' + p(45, -6) + ' ' + p(38, -1) + ' L ' + p(40, 0) + ' Q ' + p(45, 5) + ' ' + p(36, 9) + ' Q ' + p(38, 16) + ' ' + p(28, 17) + ' L ' + p(-46, 14) + ' Z', '#fcd9b6', LINE, 2); }
  /* A pine cone with two bare winged seeds beside its scales. */
  function coneSeeds(x, y, k) {
    var s = cone(x, y, k);
    [[-30, 8, 1], [30, -4, -1]].forEach(function (c) { s += blob(sh('M 0 6 Q 14 -4 6 -26 Q -8 -18 0 6 Z', x + c[0] * k, y + c[1] * k, k, c[2]), '#fde68a', '#92400e', 1.5) + seed(x + c[0] * k, y + (c[1] + 8) * k, 0.9 * k, '#78350f'); });
    return s;
  }
  function mossPatch(x, y, w) { var s = '', i; for (i = 0; i < w; i++) s += mossOne(x + i * 13, y - (i % 3) * 3, 0.42); return s; }
  function leafBit(x, y, k) { return blob(sh('M -46 -20 L -30 -30 L -14 -24 L 4 -34 L 24 -26 L 44 -30 L 38 -10 L 48 6 L 34 22 L 14 18 L -4 30 L -26 20 L -44 26 L -38 4 Z', x, y, k), '#4ade80', GREEN, 2.5); }
  function binoc(x, y, k) { return box(x - 40 * k, y - 34 * k, 32 * k, 60 * k, '#334155', INK, 9) + box(x + 8 * k, y - 34 * k, 32 * k, 60 * k, '#334155', INK, 9) + box(x - 10 * k, y - 16 * k, 20 * k, 14 * k, '#64748b', INK, 3) + box(x - 35 * k, y - 46 * k, 22 * k, 14 * k, '#64748b', INK, 4) + box(x + 13 * k, y - 46 * k, 22 * k, 14 * k, '#64748b', INK, 4) + oval(x - 24 * k, y + 26 * k, 15 * k, 5 * k, '#93c5fd', INK, 2) + oval(x + 24 * k, y + 26 * k, 15 * k, 5 * k, '#93c5fd', INK, 2); }
  /* A butterfly net: hoop middle at x, y, bag hanging to the right. */
  function net(x, y, k) {
    var mesh = '', i; for (i = 1; i < 5; i++) mesh += 'M ' + sh((8 + i * 20) + ' ' + (-34 + i * 7), x, y, k) + ' L ' + sh((8 + i * 20) + ' ' + (36 - i * 5), x, y, k) + ' ';
    for (i = -1; i <= 1; i++) mesh += 'M ' + sh('10 ' + (i * 18), x, y, k) + ' L ' + sh('104 ' + (i * 8 + 6), x, y, k) + ' ';
    return seg(x, y + 42 * k, x - 22 * k, y + 116 * k, '#92400e', 7 * k) + blob('M ' + sh('0 -44', x, y, k) + ' Q ' + sh('80 -36 118 4', x, y, k) + ' Q ' + sh('84 40 0 44', x, y, k) + ' Z', 'rgba(224,242,254,0.7)', '#0284c7', 2) + curve(mesh, '#93c5fd', 1.5) + oval(x, y, 14 * k, 44 * k, '#f8fafc', '#475569', 5 * k);
  }
  function stickInsect(x, y, k) { return legs(['M -20 -1 L -30 -16 L -44 -18', 'M 0 -1 L 6 -18 L -4 -28', 'M 22 0 L 34 -15 L 48 -14', 'M -14 2 L -24 14', 'M 8 2 L 0 15', 'M 26 2 L 36 14'], x, y, k, '#92400e', 2.5) + curve(sh('M -46 0 L 48 0', x, y, k), '#92400e', 7 * k) + curve(sh('M 48 0 L 72 -10 M 48 0 L 74 2', x, y, k), '#92400e', 2) + dot(x + 45 * k, y - 1 * k, 2 * k, INK); }
  function beetle(x, y, k, col) { return legs(['M -10 6 L -16 16', 'M 0 8 L 0 18', 'M 10 6 L 16 16'], x, y, k, INK, 2.5) + oval(x, y, 20 * k, 13 * k, col, '#713f12', 2.5) + dot(x + 20 * k, y, 7 * k, INK) + seg(x - 18 * k, y - 1 * k, x + 13 * k, y - 1 * k, '#713f12', 2) + dot(x - 6 * k, y - 6 * k, 2.6 * k, INK) + dot(x + 5 * k, y + 6 * k, 2.6 * k, INK); }
  function ant(x, y, k) { return legs(['M -8 2 L -20 16', 'M 0 3 L 0 18', 'M 8 2 L 20 16'], x, y, k, '#7f1d1d', 2.5) + oval(x - 20 * k, y - 2 * k, 13 * k, 9 * k, '#b91c1c', '#7f1d1d', 2) + oval(x, y, 9 * k, 6 * k, '#b91c1c', '#7f1d1d', 2) + dot(x + 16 * k, y - 3 * k, 8 * k, '#b91c1c', '#7f1d1d', 2) + curve(sh('M 20 -9 L 28 -18 M 22 -6 L 33 -12', x, y, k), '#7f1d1d', 2); }
  function scaly(x, y, k) { return blob(sh('M 30 0 L 54 -18 L 50 0 L 54 18 Z', x, y, k), '#38bdf8', LINE, 2) + oval(x, y, 38 * k, 20 * k, '#7dd3fc', LINE, 2.5) + curve(sh('M -14 -9 Q -8 0 -14 9 M 0 -9 Q 6 0 0 9 M 14 -8 Q 20 0 14 8', x, y, k), LINE, 2) + dot(x - 26 * k, y - 5 * k, 3 * k, INK); }
  /* The stem of a moss cut across: cells only. */
  function mossSlice(x, y, r) {
    var s = dot(x, y, r, '#d9f99d', '#4d7c0f', 4), i, j;
    for (j = 1; j <= 3; j++) for (i = 0; i < j * 7; i++) { var a = i * 2 * Math.PI / (j * 7) + j; s += dot(x + r * 0.29 * j * Math.cos(a), y + r * 0.29 * j * Math.sin(a), r * 0.12, '#ecfccb', '#65a30d', 2); }
    return s + dot(x, y, r * 0.13, '#ecfccb', '#65a30d', 2);
  }

  function picHook() { return svgWrap(212, frond(104, 138, 118, 90, 6, '#22c55e') + frond(104, 138, 92, 140, -8) + frond(104, 138, 92, 40, 8) + pineTwig(222, 84, 1.25) + cone(286, 104, 0.95) + seg(200, 16, 200, 196, '#cbd5e1', 2) + T(100, 172, 'Dương xỉ', 'Fern') + T(300, 172, 'Cây thông', 'Pine tree')); }
  function picClue() { return svgWrap(196, frond(60, 160, 210, 35, 14, '#4ade80', true) + dot(206, 78, 46, '#86efac') + [[186, 56], [214, 48], [236, 70], [178, 84], [206, 80], [228, 98], [196, 108]].map(function (c) { return dot(c[0], c[1], 8, SPORE, '#78350f'); }).join('') + curve('M 164 98 Q 206 88 246 54', GREEN, 3) + lens(206, 78, 46, 45)); }
  function picUnsure() { return svgWrap(186, leafBit(112, 92, 1.4) + seg(180, 92, 222, 92, MUTED, 2.5) + box(216, 48, 168, 88, '#ffffff', LINE, 8) + dot(228, 60, 5, PAPER, LINE) + T(302, 90, 'Chưa chắc', 'Not sure')); }
  function picTools() { return svgWrap(204, lens(88, 70, 38, 50) + binoc(292, 84, 1.15) + T(100, 164, 'Kính lúp', 'Magnifier') + T(292, 164, 'Ống nhòm', 'Binoculars')); }
  function picTag() { return svgWrap(210, mossPatch(34, 140, 6) + box(24, 142, 92, 16, '#b45309', null, 6) + curve('M 100 124 Q 128 74 158 94', '#92400e', 2.5) + box(150, 50, 160, 100, '#ffffff', LINE, 6) + dot(164, 94, 5, PAPER, LINE) + seg(184, 78, 292, 78, '#94a3b8', 3) + seg(184, 100, 292, 100, '#94a3b8', 3) + seg(184, 122, 264, 122, '#94a3b8', 3) + seg(150, 166, 310, 166, BLUE, 2.5) + T(230, 194, '8 cm') + seg(322, 50, 322, 150, BLUE, 2.5) + T(362, 108, '5 cm')); }
  function picRelease() { return svgWrap(196, net(56, 68, 0.72) + box(196, 164, 196, 20, '#86efac', null, 6) + daisy(330, 168, 2, '#f9a8d4') + daisy(280, 168, 1.3) + '<path d="M 156 76 Q 200 26 244 56" fill="none" stroke="' + RUST + '" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/>' + butterfly(276, 66, 1.3)); }
  function picPair() { return svgWrap(204, badge(30, 32, '1') + badge(230, 32, '2') + seg(200, 14, 200, 190, '#cbd5e1', 2) + frond(46, 176, 176, 48, 12, '#4ade80', true) + pineTwig(238, 98, 1.25) + coneSeeds(300, 138, 1.2)); }
  function picHide() { return svgWrap(200, curve('M 14 122 Q 200 84 386 104', '#92400e', 13) + stickInsect(110, 101, 1.1) + beetle(292, 76, 1.2, '#facc15') + badge(110, 32, 'A') + badge(292, 30, 'B') + leafAt(196, 100, 1.3, -50) + leafAt(230, 100, 1.2, 60) + leafAt(364, 104, 1.1, 60)); }
  /* A green leaf insect among green leaves. */
  function picCamo() { return svgWrap(190, curve('M 20 150 Q 200 120 380 146', '#92400e', 7) + [[70, 142, 110], [126, 134, 62], [250, 132, 118], [306, 136, 60], [350, 142, 90]].map(function (c) { return leaf(c[0], c[1], 84, 26, c[2], '#4ade80') + seg(c[0], c[1], c[0] + 66 * Math.cos(c[2] * Math.PI / 180), c[1] - 66 * Math.sin(c[2] * Math.PI / 180), GREEN, 2); }).join('') + curve('M 176 124 L 160 132 M 190 104 L 208 116 M 180 84 L 164 80 M 196 74 L 212 70', GREEN, 3) + leaf(186, 130, 86, 26, 82, '#4ade80') + seg(186, 130, 196, 56, GREEN, 2) + dot(198, 42, 8, '#4ade80', GREEN, 2) + dot(196, 41, 2, INK) + dot(201, 41, 2, INK) + curve('M 196 34 L 188 20 M 201 34 L 212 22', GREEN, 2)); }
  function picBorn() { return svgWrap(176, [[34, 88], [54, 98], [40, 108]].map(function (c) { return oval(c[0], c[1], 8, 10, '#d6a26a', '#78350f', 2); }).join('') + arrow(78, 96, 106, 96) + stickInsect(154, 98, 0.62) + arrow(210, 96, 238, 96) + stickInsect(312, 96, 1.02)); }
  function picSting() { return svgWrap(190, bee(84, 66, 1.9) + ant(92, 142, 1.7) + arrow(158, 100, 206, 100) + hand(300, 104, 1.6) + dot(316, 92, 13, '#f87171') + dot(316, 92, 4, '#b91c1c')); }
  function picTubes() { return svgWrap(196, fernPlant(96, 146, 1.25) + seg(110, 124, 226, 40, MUTED, 2) + seg(100, 140, 226, 156, MUTED, 2) + cutStem(286, 98, 74, true)); }
  function picLook() { return svgWrap(176, scaly(96, 90, 1.5) + bird(292, 88, 2) + lens(104, 88, 34, 60) + lens(284, 92, 34, 60)); }
  function picGreedy() { return svgWrap(204, net(70, 76, 1) + butterfly(104, 66, 0.8) + butterfly(130, 86, 0.8) + butterfly(110, 96, 0.7) + butterfly(152, 74, 0.7) + [[-30, 0], [-10, 1], [12, 2], [34, 3]].map(function (c) { return seg(300 + c[0] * 0.3, 184, 300 + c[0] * 1.5, 76, GREEN, 4) + flower(300 + c[0] * 1.5, 66 + (c[1] % 2) * 22, 20, ['#f9a8d4', '#fca5a5', '#ddd6fe', '#fde68a'][c[1]]); }).join('') + box(280, 128, 40, 14, '#b45309', LINE, 4)); }
  /* Three labels: A complete in a bag, B without a place, C complete but wet. */
  function picTags() {
    function one(x, n, place, bag) {
      return badge(x, 28, n) + (bag ? box(x - 63, 54, 126, 150, '#bae6fd', '#0284c7', 8) + seg(x - 52, 65, x + 52, 65, '#0369a1', 4) : '') + box(x - 57, 76, 114, 120, '#ffffff', LINE, 5) + T(x, 102, 'Rêu', 'Moss') + (place ? T(x, 154, 'Bờ ao', 'Pond') : curve('M ' + (x - 38) + ' 156 h 12 M ' + (x - 14) + ' 156 h 12 M ' + (x + 10) + ' 156 h 12', RED, 3));
    }
    var drops = [[290, 60], [322, 54], [358, 62], [384, 92], [280, 120], [386, 150], [278, 170], [346, 212], [306, 210]].map(function (c) { return blob('M ' + c[0] + ' ' + (c[1] - 9) + ' Q ' + (c[0] + 8) + ' ' + (c[1] + 4) + ' ' + c[0] + ' ' + (c[1] + 6) + ' Q ' + (c[0] - 8) + ' ' + (c[1] + 4) + ' ' + c[0] + ' ' + (c[1] - 9) + ' Z', '#38bdf8', '#0369a1', 1.5); }).join('');
    return svgWrap(224, one(67, 'A', true, true) + one(200, 'B', false, true) + one(333, 'C', true, false) + drops);
  }
  function picFar() { return svgWrap(224, seg(222, 14, 222, 210, '#cbd5e1', 2) + person(34, 158, 1.1) + pine(180, 160, 1.9) + bird(180, 42, 0.62, '#f97316') + seg(48, 174, 176, 174, BLUE, 3) + T(112, 202, '15 m') + leaf(238, 142, 142, 46, 18, '#4ade80') + beetle(306, 106, 0.55, '#ef4444') + seg(295, 84, 319, 84, BLUE, 3) + T(306, 70, '6 mm') + T(311, 184, 'Trước mặt', 'Close to you')); }
  function picNet() { return svgWrap(204, net(150, 74, 1) + butterfly(188, 74, 1.1) + '<path d="M 168 70 Q 130 56 92 44" fill="none" stroke="' + RUST + '" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/>' + arrow(96, 46, 84, 41, RUST)); }
  function picSlice() { return svgWrap(204, mossOne(82, 160, 1.9) + seg(88, 120, 206, 40, MUTED, 2) + seg(88, 130, 206, 168, MUTED, 2) + mossSlice(270, 102, 84)); }
  function picShrimp() { return svgWrap(250, box(8, 8, 384, 234, '#e0f2fe', null, 12) + curve('M 24 34 q 14 -10 28 0 q 14 10 28 0 M 310 34 q 14 -10 28 0 q 14 10 28 0', '#38bdf8', 3) + shrimp(200, 122, 1.68)); }
  function picBee() { return svgWrap(200, box(8, 150, 384, 42, '#86efac', null, 6) + blob('M 176 192 L 206 150 L 392 150 L 392 192 Z', '#e7d3b1', '#a16207', 2) + daisy(110, 172, 3, '#f9a8d4') + bee(112, 54, 1.4) + person(330, 174, 1.9)); }
  function picWall() {
    var s = box(12, 90, 176, 88, '#fca5a5', '#9a3412'), i; s += seg(12, 119, 188, 119, '#9a3412', 2) + seg(12, 148, 188, 148, '#9a3412', 2);
    for (i = 0; i < 3; i++) s += seg(50 + i * 52, 90, 50 + i * 52, 119, '#9a3412', 2) + seg(76 + i * 46, 119, 76 + i * 46, 148, '#9a3412', 2);
    return svgWrap(210, s + mossPatch(24, 92, 12) + mossPatch(30, 176, 11) + seg(150, 78, 236, 50, MUTED, 2) + seg(150, 92, 236, 160, MUTED, 2) + dot(300, 104, 88, '#ffffff', LINE, 4) + mossOne(300, 150, 1.75));
  }
  function picAlbum() { return svgWrap(212, box(16, 14, 368, 184, '#fef9c3', '#a16207', 8) + [40, 160, 280].map(function (x) { return box(x, 30, 84, 84, '#ffffff', LINE, 3); }).join('') + frond(82, 108, 74, 90, 5) + butterfly(202, 72, 1.6) + dot(322, 64, 16, '#fcd9b6', LINE, 2) + blob('M 304 62 Q 306 42 322 44 Q 340 42 340 62 Q 322 50 304 62 Z', '#334155') + dot(316, 65, 2, INK) + dot(328, 65, 2, INK) + curve('M 315 72 Q 322 77 329 72', LINE, 2) + blob('M 296 112 Q 300 84 322 84 Q 344 84 348 112 Z', '#60a5fa', LINE, 2) + [40, 160, 280].map(function (x) { return '<path d="M ' + x + ' 136 h 84 M ' + x + ' 156 h 84 M ' + x + ' 176 h 56" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="6 6"/>'; }).join('')); }
  function picFour() { return svgWrap(214, mossPatch(24, 128, 5) + frond(150, 134, 96, 90, 6, '#22c55e') + pineTwig(206, 84, 0.7) + cone(246, 106, 0.8) + flower(344, 92, 32, '#fde047', '#f59e0b') + seg(344, 120, 344, 136, GREEN, 4) + T(54, 170, 'Rêu', 'Moss') + T(146, 170, 'Dương xỉ', 'Fern') + T(246, 170, 'Thông', 'Pine') + T(344, 170, 'Bí', 'Pumpkin')); }

  KL.registerLesson({
    id: 'b6-lab-field',
    version: 2,
    minutes: 25,
    summary: q('Cây không có hoa thì thuộc nhóm nào? Ra ngoài thiên nhiên, con quan sát sao cho rõ mà vẫn an toàn?',
      'Which group does a plant without flowers belong to? How can you watch nature closely and stay safe?'),
    terms: [
      { vi: 'mạch dẫn', en: 'vascular tissue', note: q('các ống nhỏ đưa nước đi trong cây', 'tiny tubes that carry water inside a plant') },
      { vi: 'ổ bào tử', en: 'spore cluster', note: q('đốm nâu ở mặt dưới lá dương xỉ', 'a brown spot on the underside of a fern leaf') },
      { vi: 'rễ giả', en: 'rhizoids', note: q('sợi nhỏ giúp rêu bám vào chỗ ở', 'fine threads that hold a moss in place') },
      { vi: 'nguỵ trang', en: 'camouflage', note: q('màu và dáng giống nơi đang sống', 'a colour and shape like the surroundings') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Phân biệt nhóm thực vật', en: 'Plant groups' }, url: 'https://www.youtube.com/watch?v=VjU_nngAO4o' },
      { kind: 'video', lang: 'vi', source: 'Hiền Ny', verified: '2026-12-17', title: { vi: 'Nhận biết nhóm động vật', en: 'Animal groups' }, url: 'https://www.youtube.com/watch?v=uBZcFBJWEFA' },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Cách dùng khoá lưỡng phân phân loại thực vật (tiếng Anh)', en: 'How to use a dichotomous key for plants' },
        url: 'https://www.youtube.com/results?search_query=how+to+use+dichotomous+key+plant+classification+middle+school'
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Quan sát và ghi chép sinh vật ngoài thiên nhiên (tiếng Anh)', en: 'Observing and recording wildlife in nature field study' },
        url: 'https://www.youtube.com/results?search_query=middle+school+biology+nature+field+study+observation+tools'
      }
    ],
    steps: {
      hook: {
        scenario: q('Đi công viên, Bình thấy cây dương xỉ và cây thông đều không có hoa. Bình ghi cả hai vào nhóm Rêu.', 'In the park, Binh sees that the fern and the pine have no flowers. Binh lists both of them as mosses.'),
        figure: { svg: picHook(), alt: q('Bên trái là cây dương xỉ lá xẻ nhỏ. Bên phải là cành thông có nón.', 'On the left, a fern with finely cut leaves. On the right, a pine twig with a cone.') },
        prompt: q('Theo con, vì sao Bình ghi như vậy chưa đúng?', 'Why do you think Binh is wrong?'),
        options: [
          { text: q('Hai cây có dấu hiệu khác rêu', 'They have signs that mosses lack') },
          { text: q('Cây không hoa đều là hạt trần', 'All flowerless plants are gymnosperms') },
          { text: q('Nón thông chính là một loại hoa', 'A pine cone is a kind of flower') }
        ],
        answer: 0,
        reveal: q('Chỉ thiếu hoa thì chưa đủ để gọi là rêu. Muốn xếp nhóm, con còn phải tìm những dấu hiệu khác trên cây.',
          'Having no flowers is not enough to call a plant a moss. To name its group, you have to look for other signs too.')
      },
      explore: {
        intro: q('Đây là sáu mẫu mang về sau buổi đi thực địa. Con nhìn kĩ từng hình rồi xếp nhóm cho mẫu.', 'Here are six samples from a field trip. Look closely at each picture and choose its group.'),
        widget: 'b6-lab-field/plant-key',
        tasks: [
          { id: 'b6lf-t1', auto: true, text: q('Nhìn hình và xếp đúng ngay lần đầu ít nhất một mẫu.', 'Look at the picture and place at least one sample right on the first try.') },
          { id: 'b6lf-t2', auto: true, text: q('Xếp đúng ngay lần đầu đủ bốn nhóm: Rêu, Dương xỉ, Hạt trần, Hạt kín.', 'Get all four groups right on the first try: mosses, ferns, gymnosperms, flowering plants.') },
          { id: 'b6lf-t3', auto: true, text: q('Nhận ra ngay lần đầu một mẫu thiếu dấu hiệu và chọn “Chưa chắc”.', 'Spot a sample that does not show enough on the first try, and choose “Not sure”.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Quan sát ngoài trời', 'Looking at nature outdoors'),
            items: [
              { svg: picClue(), alt: q('Kính lúp soi mặt dưới lá dương xỉ, thấy các đốm nâu.', 'A magnifier over the underside of a fern leaf shows brown spots.'),
                text: q('Con xếp nhóm cây theo dấu hiệu nhìn thấy ngay trên mẫu.', 'Name a plant group from the signs you can see on the sample itself.') },
              { svg: picUnsure(), alt: q('Một mẩu lá rách có nhãn ghi “Chưa chắc”.', 'A torn bit of leaf with a label that says “Not sure”.'),
                text: q('Mẫu không đủ dấu hiệu thì con ghi “chưa chắc” để tìm hiểu thêm.', 'If the sample does not show enough, write “not sure” and find out more later.') },
              { svg: picTools(), alt: q('Một kính lúp và một ống nhòm.', 'A magnifier and a pair of binoculars.'),
                text: q('Kính lúp và ống nhòm đều giúp mắt nhìn rõ hơn, nhưng mỗi thứ hợp với một việc.', 'A magnifier and binoculars both help you see better, but each suits a different job.') },
              { svg: picTag(), alt: q('Mẫu rêu buộc một nhãn giấy dài 8 cm, rộng 5 cm.', 'A moss sample tied to a paper label 8 cm long and 5 cm wide.'),
                text: q('Mỗi mẫu có một nhãn giấy riêng, dài 8 cm và rộng 5 cm.', 'Each sample has its own paper label, 8 cm long and 5 cm wide.') },
              { svg: picRelease(), alt: q('Con bướm bay từ vợt về lại bụi hoa.', 'A butterfly flies from the net back to the flowers.'),
                text: q('Xem xong, con thả con vật về đúng chỗ đã bắt.', 'When you have finished looking, let the animal go where you caught it.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b6lf-c1',
              type: 'mcq',
              kind: 'explain',
              figure: { svg: picPair(), alt: q('Mẫu 1: lá xẻ nhỏ, mặt dưới có nhiều đốm nâu. Mẫu 2: cành lá kim, có nón và hai hạt nằm lộ ra.', 'Sample 1: a finely cut leaf with many brown spots underneath. Sample 2: a twig with needles, a cone and two bare seeds.') },
              prompt: q('Cả hai mẫu đều không có hoa. Dấu hiệu nào giúp con xếp chúng vào hai nhóm khác nhau?', 'Neither sample has flowers. Which signs help you put them in two different groups?'),
              options: [
                { text: q('Đốm dưới lá và nón có hạt', 'Leaf spots and a cone with seeds'), correct: true, feedback: q('Đúng rồi. Một cây sinh sản bằng bào tử, một cây bằng hạt.', 'Right. One plant reproduces with spores, the other with seeds.') },
                { text: q('Cả hai mẫu đều có lá xanh', 'The green leaves on both samples'), feedback: q('Điểm giống nhau có giúp con tách hai mẫu ra không?', 'Can something they share help you tell them apart?') },
                { text: q('Một cây cao, một cây thấp hơn', 'One is tall, the other shorter'), feedback: q('Cây thông non cũng thấp. Khi đó nó có đổi nhóm không?', 'A young pine is short too. Does it change group?') },
                { text: q('Nơi mọc của hai cây khác nhau', 'They grow in different places'), feedback: q('Hình có cho con biết nơi mọc không?', 'Does the picture tell you where they grow?') }
              ],
              explain: q('Bộ phận sinh sản là dấu hiệu đáng tin hơn màu lá hay chiều cao.', 'The parts a plant reproduces with tell you more than leaf colour or height.')
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Con đi cùng người lớn, không tách nhóm, tránh mép nước. Đừng chạm tổ ong, con vật, cây hay nấm lạ. Bị đốt thì báo người lớn ngay; khó thở hay sưng môi, mặt thì họ gọi cấp cứu.',
              'Go with an adult, stay with the group, keep away from the water. Do not touch hives or strange animals, plants or mushrooms. If stung, tell an adult at once; trouble breathing or a swollen face means an ambulance.')
          },
          {
            type: 'check',
            question: {
              id: 'b6lf-c2',
              type: 'mcq',
              kind: 'explain',
              figure: { svg: picHide(), alt: q('Trên cành khô màu nâu có hai con: A thân mảnh, màu nâu; B tròn, màu vàng.', 'Two insects on a dry brown twig: A is thin and brown, B is round and yellow.') },
              prompt: q('Một con chim đang tìm mồi trên cành khô này. Nó dễ bỏ sót con nào hơn?', 'A bird is hunting along this dry twig. Which insect is it more likely to miss?'),
              options: [
                { text: q('Con A', 'Insect A'), correct: true, feedback: q('Đúng rồi.', 'Right.') },
                { text: q('Con B', 'Insect B'), feedback: q('Con đứng ra xa màn hình rồi nhìn lại: con nào mất dạng trước?', 'Move back from the screen and look again: which one fades from view first?') },
                { text: q('Hai con như nhau', 'Both the same'), feedback: q('Con so màu của từng con với màu cành cây.', 'Compare the colour of each one with the twig.') },
                { text: q('Không sót con nào', 'Neither of them'), feedback: q('Chính con có phải tìm một lúc mới thấy con nào không?', 'Did you need a moment to find one of them yourself?') }
              ],
              explain: q('Con A có màu nâu và thân mảnh như một nhánh khô, nên lẫn vào cành.', 'Insect A is brown and thin like a dry shoot, so it blends into the twig.')
            }
          },
          {
            type: 'chain',
            title: q('Sinh vật quanh con', 'Living things around you'),
            items: [
              { svg: picCamo(), alt: q('Một con côn trùng xanh hình chiếc lá đứng lẫn giữa các lá cây.', 'A green, leaf-shaped insect stands among the leaves.'),
                text: q('Màu sắc và hình dạng giống nơi sống giúp con vật ẩn mình, gọi là nguỵ trang.', 'A colour and shape like the surroundings hide an animal; this is camouflage.') },
              { svg: picBorn(), alt: q('Trứng nở ra bọ que con, bọ que con lớn lên vẫn có dáng như cành khô.', 'Eggs hatch into small stick insects, which grow up still looking like dry twigs.'),
                text: q('Dáng giống cành khô có sẵn từ lúc mới nở, bọ que không tự chọn.', 'A stick insect looks like a twig from the day it hatches; it does not choose to.') },
              { svg: picSting(), alt: q('Ong và kiến lửa, bên cạnh là bàn tay có nốt sưng đỏ.', 'A bee and a fire ant, next to a hand with a red swelling.'),
                text: q('Ong và kiến lửa có thể đốt, làm con đau, sưng hoặc bị dị ứng.', 'Bees and fire ants can sting, which hurts, swells and may cause an allergy.') },
              { svg: picTubes(), alt: q('Cây dương xỉ và lát cắt thân phóng to có một vòng ống nhỏ.', 'A fern and an enlarged slice of its stem with a ring of small tubes.'),
                text: q('Thân dương xỉ có mạch dẫn đưa nước từ rễ lên lá.', 'A fern stem has vascular tissue that carries water from the roots to the leaves.') },
              { svg: picLook(), alt: q('Kính lúp soi vảy của con cá và lông của con chim.', 'Magnifiers over the scales of a fish and the feathers of a bird.'),
                text: q('Muốn xếp nhóm con vật, con cũng tìm dấu hiệu trên cơ thể nó.', 'To name an animal group, look for signs on its body as well.') }
            ]
          }
        ]
      },
      summary: {
        figure: { svg: picFour(), alt: q('Bốn cây: rêu, dương xỉ, thông và bí ngô.', 'Four plants: moss, fern, pine and pumpkin.') },
        keyPoints: [
          { svg: picClue(), alt: q('Kính lúp soi lá dương xỉ.', 'A magnifier over a fern leaf.'), text: q('Xếp nhóm theo dấu hiệu thấy được trên mẫu.', 'Name a group from signs you can see on the sample.') },
          { svg: picUnsure(), alt: q('Mẩu lá có nhãn “Chưa chắc”.', 'A bit of leaf labelled “Not sure”.'), text: q('Thiếu dấu hiệu thì ghi “chưa chắc”.', 'If signs are missing, write “not sure”.') },
          { svg: picCamo(), alt: q('Côn trùng xanh giữa các lá.', 'A green insect among leaves.'), text: q('Nguỵ trang giúp con vật ẩn mình.', 'Camouflage helps animals hide.') },
          { svg: picRelease(), alt: q('Con bướm bay về bụi hoa.', 'A butterfly flies back to the flowers.'), text: q('Xem xong, thả con vật về chỗ cũ.', 'After looking, let the animal go where you found it.') }
        ],
        links: [
          { lesson: 'b6-plants', note: q('Ôn lại bốn nhóm thực vật.', 'Review the four groups of plants.') },
          { lesson: 'b6-animals', note: q('Ôn lại động vật có xương sống và không xương sống.', 'Review animals with and without a backbone.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b6lf-p1',
            type: 'mcq',
            kind: 'find-error',
            figure: { svg: picGreedy(), alt: q('Chiếc vợt chật bốn con bướm, bên cạnh là bó hoa vừa bẻ.', 'A net crowded with four butterflies, next to a bunch of freshly picked flowers.') },
            prompt: q('Nam rủ: “Mình bắt thật nhiều bướm, bẻ thật nhiều hoa mang về lớp nhé!” Con khuyên Nam đổi lại thế nào?', 'Nam says, “Let\'s catch lots of butterflies and pick lots of flowers for our class!” What do you suggest instead?'),
            options: [
              { text: q('Chụp ảnh và ghi chép là chính', 'Mostly take photos and notes'), correct: true, feedback: q('Đúng rồi.', 'Right.') },
              { text: q('Bắt nhiều bướm, không bẻ hoa', 'Take butterflies, no flowers'), feedback: q('Bướm bị nhốt chật trong vợt thì ra sao?', 'What happens to butterflies crowded in a net?') },
              { text: q('Bẻ nhiều hoa, không bắt bướm', 'Take flowers, no butterflies'), feedback: q('Hoa bị bẻ hết thì con vật nào mất thức ăn?', 'If the flowers are gone, which animals lose their food?') },
              { text: q('Mỗi bạn chỉ lấy đủ hai túi mẫu', 'Take just two bags each'), feedback: q('Cả lớp cùng lấy như thế thì nơi này còn lại bao nhiêu?', 'If the whole class did that, how much would be left here?') }
            ],
            explain: q('Ảnh và ghi chép giữ lại được thông tin mà sinh vật vẫn sống yên ở đó.', 'Photos and notes keep the information while living things stay where they are.')
          },
          {
            id: 'b6lf-p2',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picTags(), alt: q('Ba nhãn. A ghi tên và nơi lấy, nằm trong túi nylon. B nằm trong túi nhưng để trống nơi lấy. C ghi đủ nhưng không có túi, bị nước mưa rơi vào.', 'Three labels. A has the name and place and is in a plastic bag. B is in a bag but the place is blank. C is filled in but has no bag, and rain is falling on it.') },
            prompt: q('Trời sắp mưa mà cả nhóm còn đi tiếp. Con chọn nhãn nào cho mẫu rêu vừa lấy?', 'It is about to rain and the group still has some way to go. Which label do you choose for the moss sample?'),
            options: [
              { text: q('Nhãn A', 'Label A'), correct: true, feedback: q('Đúng rồi.', 'Right.') },
              { text: q('Nhãn B', 'Label B'), feedback: q('Tuần sau đọc lại, con có biết mẫu này lấy ở đâu không?', 'Next week, will you know where this sample came from?') },
              { text: q('Nhãn C', 'Label C'), feedback: q('Giấy và mực gặp nước mưa thì thế nào?', 'What does rain do to paper and ink?') },
              { text: q('Nhãn nào cũng được', 'Any of them'), feedback: q('Con so từng dòng chữ, rồi so lớp bọc bên ngoài.', 'Compare each line of writing, then what is around the label.') }
            ],
            explain: q('Nhãn tốt ghi tên, nơi lấy, môi trường sống, ngày lấy, người lấy và được giữ khô.', 'A good label gives the name, place, habitat, date and collector, and it stays dry.')
          },
          {
            id: 'b6lf-p3',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picFar(), alt: q('Con chim đậu trên ngọn cây cách 15 m. Con bọ dài 6 mm nằm trên chiếc lá ngay trước mặt.', 'A bird sits in a treetop 15 m away. A beetle 6 mm long is on a leaf right in front of you.') },
            prompt: q('Con muốn nhìn rõ cả hai con vật trong hình. Con dùng dụng cụ nào cho từng con?', 'You want a clear view of both animals in the picture. Which tool do you use for each one?'),
            options: [
              { text: q('Ống nhòm xem chim, kính lúp xem bọ', 'Binoculars for the bird, magnifier for the beetle'), correct: true, feedback: q('Đúng rồi.', 'Right.') },
              { text: q('Kính lúp xem chim, ống nhòm xem bọ', 'Magnifier for the bird, binoculars for the beetle'), feedback: q('Kính lúp phải đặt gần vật. Con có tới gần con chim được không?', 'A magnifier must be close to the object. Can you get close to the bird?') },
              { text: q('Ống nhòm xem cả chim lẫn con bọ', 'Binoculars for both the bird and the beetle'), feedback: q('Vật ngay trước mặt, nhìn qua ống nhòm thường nhoè. Con bọ ở đâu?', 'Things right in front look blurred through binoculars. Where is the beetle?') },
              { text: q('Kính lúp xem cả chim lẫn con bọ', 'Magnifier for both the bird and the beetle'), feedback: q('Con đọc lại khoảng cách tới con chim.', 'Read the distance to the bird again.') }
            ],
            explain: q('Ống nhòm dành cho vật ở xa, kính lúp dành cho vật nhỏ ở gần.', 'Binoculars are for things far away, a magnifier is for small things close by.')
          },
          {
            id: 'b6lf-p4',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picNet(), alt: q('Con bướm ở trong vợt gần miệng, miệng vợt đang mở. Mũi tên chỉ lối bay ra.', 'A butterfly is in the net near the opening, which is still open. An arrow shows the way out.') },
            prompt: q('Con bướm vừa lọt vào vợt, miệng vợt vẫn còn mở như hình. Con làm gì ngay lúc này?', 'A butterfly has just gone into the net, and the net is still open as shown. What do you do right now?'),
            options: [
              { text: q('Gập miệng vợt lại', 'Fold the net shut'), correct: true, feedback: q('Đúng rồi.', 'Right.') },
              { text: q('Thò tay vào bắt', 'Reach in to grab it'), feedback: q('Cánh bướm rất mỏng. Tay con chạm vào thì sao?', 'Its wings are very thin. What would your fingers do to them?') },
              { text: q('Lắc vợt thật mạnh', 'Shake the net hard'), feedback: q('Con bướm va vào lưới nhiều lần thì có bị thương không?', 'Could it get hurt by hitting the mesh again and again?') },
              { text: q('Chờ nó đậu yên', 'Wait until it settles'), feedback: q('Con nhìn mũi tên: trong lúc chờ, con bướm có thể đi đâu?', 'Look at the arrow: where could it go while you wait?') }
            ],
            explain: q('Xoay cán vợt để túi lưới gập qua vành. Con bướm ở yên bên trong cho con xem, rồi con thả nó ra.', 'Turn the handle so that the bag folds over the rim. The butterfly stays inside while you look, then you let it go.')
          },
          {
            id: 'b6lf-p5',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picSlice(), alt: q('Một cây rêu và lát cắt ngang thân phóng to: chỉ có các tế bào tròn nằm sát nhau.', 'A moss plant and an enlarged slice across its stem: only round cells packed side by side.') },
            prompt: q('Đây là lát cắt ngang thân cây rêu tường. So với thân dương xỉ, thân rêu thiếu thứ gì?', 'This is a slice across the stem of a wall moss. Compared with a fern stem, what is missing?'),
            options: [
              { text: q('Các ống dẫn nước', 'Tubes for water'), correct: true, feedback: q('Đúng rồi. Rêu là thực vật không có mạch dẫn.', 'Right. Mosses are plants without vascular tissue.') },
              { text: q('Các tế bào nhỏ', 'Small cells'), feedback: q('Những hình tròn nằm sát nhau trong lát cắt là gì?', 'What are the round shapes packed inside the slice?') },
              { text: q('Lớp vỏ bên ngoài', 'An outer layer'), feedback: q('Con nhìn đường viền quanh lát cắt.', 'Look at the edge around the slice.') },
              { text: q('Phần màu xanh', 'The green colour'), feedback: q('Con nhìn lại màu của lát cắt.', 'Look at the colour of the slice again.') }
            ],
            explain: q('Nước chỉ thấm dần từ tế bào này sang tế bào khác, nên rêu thường rất thấp.', 'Water only seeps from cell to cell, so mosses usually stay very low.')
          },
          {
            id: 'b6lf-p6',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picShrimp(), alt: q('Con tôm màu cam trong ao, nhìn từ trên xuống: hai mắt, hai râu, thân có vỏ, mười chân gồm nhiều đốt.', 'An orange shrimp in a pond, seen from above: two eyes, two feelers, a body with a shell and ten legs made of segments.') },
            prompt: q('Tôm cùng ngành Chân khớp với cua và châu chấu. Dấu hiệu nào trong hình cho con biết điều đó?', 'Shrimps are arthropods, like crabs and grasshoppers. Which sign in the picture tells you so?'),
            options: [
              { text: q('Chân gồm nhiều đốt nối nhau', 'Legs made of joined segments'), correct: true, feedback: q('Đúng rồi. Tên “Chân khớp” cũng từ đó mà ra.', 'Right. The name “arthropod” means jointed foot.') },
              { text: q('Cơ thể sống ở dưới nước', 'A body that lives in water'), feedback: q('Châu chấu có sống dưới nước không?', 'Do grasshoppers live in water?') },
              { text: q('Đầu có hai con mắt đen', 'A head with two black eyes'), feedback: q('Cá và chim cũng có hai mắt. Chúng có cùng ngành với tôm không?', 'Fish and birds have two eyes too. Are they in the same group as shrimps?') },
              { text: q('Toàn thân có màu cam', 'An orange body all over'), feedback: q('Tôm sống thường có màu khác. Khi đó nó có đổi ngành không?', 'Live shrimps are often another colour. Do they change group then?') }
            ],
            explain: q('Tôm còn có lớp vỏ cứng bọc ngoài và không có xương sống.', 'Shrimps also have a hard outer shell and no backbone.')
          }
        ]
      },
      apply: {
        intro: q('Con dùng những điều vừa học ở vườn trường, sân nhà hay công viên.', 'Use what you have learned in the school garden, your yard or a park.'),
        questions: [
          {
            id: 'b6lf-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picBee(), alt: q('Một con ong đậu trên bông hoa ngay cạnh lối đi, một bạn đang đứng trên lối.', 'A bee on a flower right beside the path, with a child standing on the path.') },
            prompt: q('Con đang làm bộ ảnh côn trùng thì gặp con ong này cạnh lối đi. Con làm thế nào?', 'You are making a photo set of insects and meet this bee beside the path. What do you do?'),
            options: [
              { text: q('Đứng xa rồi phóng to ảnh', 'Stay back and zoom in'), correct: true, feedback: q('Đúng rồi.', 'Right.') },
              { text: q('Dùng panh gắp ong vào lọ', 'Tweezer it into a jar'), feedback: q('Ong bị kẹp thì nó tự vệ bằng cách nào?', 'How does a bee defend itself when it is squeezed?') },
              { text: q('Ghé sát để soi kính lúp', 'Lean in with a magnifier'), feedback: q('Lúc đó mặt con cách con ong bao xa?', 'How far would your face be from the bee?') },
              { text: q('Vung vợt cho ong bay đi', 'Swing a net to scare it'), feedback: q('Con ong thấy bị đe doạ thì dễ làm gì?', 'What may a bee do when it feels threatened?') }
            ],
            explain: q('Nếu ong bay lại gần, con giữ bình tĩnh và đi chậm ra xa.', 'If the bee comes near, stay calm and walk away slowly.')
          },
          {
            id: 'b6lf-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picWall(), alt: q('Chân tường gạch phủ lớp cây xanh thấp. Hình phóng to một cây: lá nhỏ, cái túi ở ngọn, vài sợi mảnh ở gốc.', 'The foot of a brick wall with a low green cover. One plant enlarged: tiny leaves, a small case at the tip, a few fine threads at the base.') },
            prompt: q('Con thấy lớp cây này ở chân tường ẩm sau nhà. Con ghi nó vào nhóm nào trong sổ?', 'You find these plants at the foot of a damp wall behind the house. Which group do you write in your notebook?'),
            options: [
              { text: q('Nhóm Rêu', 'Mosses'), correct: true, feedback: q('Đúng rồi.', 'Right.') },
              { text: q('Nhóm Dương xỉ', 'Ferns'), feedback: q('Con nhớ lại hình lá ở mẫu 1. Lá ở đây có giống không?', 'Think back to the leaf of sample 1. Are these leaves like that?') },
              { text: q('Nhóm Hạt trần', 'Gymnosperms'), feedback: q('Con có tìm thấy nón nào trong hình không?', 'Can you find a cone in the picture?') },
              { text: q('Nhóm Hạt kín', 'Flowering plants'), feedback: q('Con có tìm thấy hoa hay quả không?', 'Can you find a flower or a fruit?') }
            ],
            explain: q('Cái túi ở ngọn chứa bào tử, còn các sợi ở gốc là rễ giả.', 'The case at the tip holds spores, and the threads at the base are rhizoids.')
          },
          {
            id: 'b6lf-a3',
            type: 'open',
            kind: 'real-world',
            figure: { svg: picAlbum(), alt: q('Trang tập san có ba ảnh: cây dương xỉ, con bướm, một bạn cùng lớp. Các dòng dưới ảnh còn trống.', 'An album page with three photos: a fern, a butterfly and a classmate. The lines under them are empty.') },
            prompt: q('Con làm trang tập san này để chia sẻ với lớp. Con ghi gì dưới mỗi ảnh sinh vật, và làm gì trước khi chia sẻ ảnh thứ ba?', 'You are making this album page to share with your class. What do you write under each nature photo, and what do you do before sharing the third photo?'),
            points: [
              q('Tên (hoặc “chưa chắc”), nơi chụp, ngày chụp, nhóm', 'Name (or “not sure”), place, date, group'),
              q('Hỏi bạn trong ảnh có đồng ý không', 'Ask whether the classmate in the photo agrees')
            ],
            model: q('Dưới ảnh cây dương xỉ, con ghi tên, nơi chụp, ngày chụp, chỗ cây sống và nhóm Dương xỉ. Chưa biết tên con bướm thì con ghi “chưa chắc”. Con hỏi bạn trong ảnh trước, bạn đồng ý thì con mới chia sẻ.',
              'Under the fern I write its name, the place, the date, where it grows and the group: ferns. If I do not know the butterfly\'s name, I write “not sure”. I ask the classmate first and share that photo only if they agree.'),
            explain: q('Ghi đủ thì người khác tìm lại được. Ảnh có mặt ai thì người đó được quyền quyết định.', 'With full notes, others can find it again. A person shown in a photo has a say in sharing it.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b6lf-r1', front: q('Trên chân tường ẩm, dấu hiệu nào cho con biết đó là rêu?', 'On a damp wall, which signs tell you that it is moss?'), back: q('Cây rất nhỏ, có rễ giả, túi bào tử ở ngọn, thân không có mạch dẫn.', 'Very small plants with rhizoids, a spore case at the tip and no vascular tissue.') },
          { id: 'b6lf-r2', front: q('Con lật lá dương xỉ lên để tìm gì?', 'What do you look for when you turn over a fern leaf?'), back: q('Các đốm nâu, đó là ổ bào tử.', 'Brown spots: the spore clusters.') },
          { id: 'b6lf-r3', front: q('Hạt thông và hạt bí ngô nằm ở đâu?', 'Where are the seeds of a pine and of a pumpkin?'), back: q('Hạt thông nằm lộ trên nón, hạt bí nằm trong quả.', 'Pine seeds lie bare on the cone; pumpkin seeds are inside the fruit.') },
          { id: 'b6lf-r4', front: q('Xem chim trên ngọn cây, con dùng gì? Xem con bọ trên lá thì sao?', 'What do you use for a bird in a treetop? For a beetle on a leaf?'), back: q('Ống nhòm cho chim, kính lúp cho bọ.', 'Binoculars for the bird, a magnifier for the beetle.') },
          { id: 'b6lf-r5', front: q('Nhãn mẫu cần ghi những gì?', 'What goes on a sample label?'), back: q('Tên, nơi lấy, môi trường sống, ngày lấy, người lấy.', 'Name, place, habitat, date and collector.') },
          { id: 'b6lf-r6', front: q('Bị ong đốt, con làm gì trước tiên?', 'What do you do first if a bee stings you?'), back: q('Báo người lớn ngay. Khó thở hay sưng mặt thì người lớn gọi cấp cứu.', 'Tell an adult at once. With trouble breathing or a swollen face, they call an ambulance.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
