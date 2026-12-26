/* p6-intro-safety — Giới thiệu khoa học tự nhiên và an toàn trong phòng thực hành (KHTN 6).
 * All examples, pictures and exercises are self-written. Sources opened on 2026-12-25:
 * - Warning signs, drawn after ISO 7010 (yellow triangle, black border): W012 electricity, W016 toxic, W017 hot surface, W021 flammable,
 *   W022 sharp element, W023 corrosive: https://en.wikipedia.org/wiki/ISO_7010 . The Vietnamese standard TCVN 8092:2021 has the same signs
 *   (seen in search results only; its page could not be opened).
 * - Chemical in the eye: water for at least 20 minutes, no rubbing: https://www.nhs.uk/conditions/eye-injuries/ .
 *   Skin: about an hour (https://www.nhs.uk/conditions/acid-and-chemical-burns/), at least 15 minutes or until help comes
 *   (https://www.ccohs.ca/oshanswers/chemicals/firstaid.html), 10-20 minutes
 *   (https://www.vinmec.com/vie/bai-viet/so-cuu-khi-bi-bong-hoa-chat-vi). One figure is given once: "at least 20 minutes"; a grown-up says when to stop.
 *   The Mayo Clinic page named in the first version could not be opened (403), so it is not used.
 * - Clothes on fire: stop, drop, roll: https://www.healthychildren.org/English/safety-prevention/all-around/Pages/Fire-Safety.aspx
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
  /* Bottom middle at x, y. */
  function flame(x, y, k) {
    var p = at(x, y, k);
    return blob('M ' + p(-14, 0) + ' Q ' + p(-22, -18) + ' ' + p(-4, -42) + ' Q ' + p(0, -26) + ' ' + p(8, -32) + ' Q ' + p(22, -14) + ' ' + p(14, 0) + ' Z', '#fb923c', '#c2410c', 2) + blob('M ' + p(-7, 0) + ' Q ' + p(-9, -10) + ' ' + p(0, -20) + ' Q ' + p(10, -10) + ' ' + p(7, 0) + ' Z', '#fde047');
  }
  function rays(x, y, a, b, n, col) { var d = ''; for (var i = 0; i < n; i++) { var t = i * 2 * Math.PI / n; d += 'M ' + r1(x + a * Math.cos(t)) + ' ' + r1(y + a * Math.sin(t)) + ' L ' + r1(x + b * Math.cos(t)) + ' ' + r1(y + b * Math.sin(t)) + ' '; } return curve(d, col || '#f59e0b', 3); }
  function sun(x, y, r) { return rays(x, y, r * 1.3, r * 1.75, 8) + dot(x, y, r, '#fde047', '#d97706', 2); }
  /* Top left of the top at x, y; h = height of the table. */
  function table(x, y, w, h) { return seg(x + 14, y + 8, x + 14, y + h, '#92400e', 8) + seg(x + w - 14, y + 8, x + w - 14, y + h, '#92400e', 8) + box(x, y, w, 11, '#d97706', LINE, 3); }
  /* A toy car: wheels stand on y. */
  function car(x, y, k) { var p = at(x, y, k); return blob('M ' + p(-34, -8) + ' L ' + p(-34, -22) + ' L ' + p(-18, -24) + ' L ' + p(-10, -38) + ' L ' + p(12, -38) + ' L ' + p(20, -24) + ' L ' + p(34, -20) + ' L ' + p(34, -8) + ' Z', '#f87171', LINE) + dot(x - 19 * k, y - 8 * k, 8 * k, '#334155', INK) + dot(x + 19 * k, y - 8 * k, 8 * k, '#334155', INK) + dot(x - 19 * k, y - 8 * k, 3 * k, '#e2e8f0') + dot(x + 19 * k, y - 8 * k, 3 * k, '#e2e8f0'); }
  function socket(x, y) { return box(x, y, 36, 44, '#ffffff', LINE, 5) + dot(x + 12, y + 22, 3.5, INK) + dot(x + 24, y + 22, 3.5, INK); }
  function water(x, y, w) { var s = ''; [0, 11, 22].forEach(function (d) { s += curve('M ' + x + ' ' + (y + d) + ' q ' + r1(w / 8) + ' -9 ' + r1(w / 4) + ' 0 q ' + r1(w / 8) + ' 9 ' + r1(w / 4) + ' 0 q ' + r1(w / 8) + ' -9 ' + r1(w / 4) + ' 0 q ' + r1(w / 8) + ' 9 ' + r1(w / 4) + ' 0', '#0284c7', 4); }); return s; }
  function leafAt(x, y, k, turn, col) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') rotate(' + (turn || 0) + ') scale(' + k + ')">' + blob('M 0 0 Q 12 -14 32 0 Q 12 14 0 0 Z', col || '#4ade80', GREEN, 2) + curve('M 0 0 L 24 0', GREEN, 1.5) + '</g>'; }
  function fish(x, y, k, col) { return blob('M ' + r1(x - 16 * k) + ' ' + r1(y) + ' L ' + r1(x - 32 * k) + ' ' + r1(y - 11 * k) + ' V ' + r1(y + 11 * k) + ' Z', col || '#fb923c', LINE, 1.5) + oval(x, y, 21 * k, 11 * k, col || '#fb923c', LINE, 1.5) + dot(x + 12 * k, y - 3 * k, 2 * k, INK); }
  function rain(x, y, n, k) { var d = '', i; for (i = 0; i < n; i++) d += 'M ' + r1(x + i * 20 * k) + ' ' + r1(y + (i % 2) * 10 * k) + ' l ' + r1(-4 * k) + ' ' + r1(12 * k) + ' '; return curve(d, '#0284c7', 2.5); }
  function cloud(x, y, k) { return dot(x - 18 * k, y, 12 * k, '#cbd5e1') + dot(x, y - 7 * k, 16 * k, '#cbd5e1') + dot(x + 19 * k, y, 12 * k, '#cbd5e1') + box(x - 20 * k, y - 2 * k, 40 * k, 14 * k, '#cbd5e1', null, 6); }
  function person(x, y, k, col) { return dot(x, y - 50 * k, 9 * k, '#fcd9b6', LINE, 1.5) + box(x - 9 * k, y - 41 * k, 18 * k, 22 * k, col || '#60a5fa', LINE, 4) + seg(x - 5 * k, y - 18 * k, x - 5 * k, y, LINE, 5 * k) + seg(x + 5 * k, y - 18 * k, x + 5 * k, y, LINE, 5 * k); }
  /* Warning signs after ISO 7010: yellow triangle, black border, black symbol. Middle at x, y; k = 1 is about 120 px wide. */
  function sign(x, y, k, id) {
    var p = at(x, y, k), s = blob('M ' + p(0, -52) + ' L ' + p(58, 48) + ' L ' + p(-58, 48) + ' Z', '#facc15', '#111827', 9 * k), B = '#111827';
    if (id === 'flammable') s += blob('M ' + p(-15, 25) + ' Q ' + p(-27, 6) + ' ' + p(-6, -20) + ' Q ' + p(-3, -6) + ' ' + p(4, -12) + ' Q ' + p(6, -18) + ' ' + p(3, -24) + ' Q ' + p(28, 2) + ' ' + p(14, 25) + ' Q ' + p(10, 8) + ' ' + p(1, 6) + ' Q ' + p(-9, 14) + ' ' + p(-15, 25) + ' Z', B) + seg(x - 24 * k, y + 33 * k, x + 24 * k, y + 33 * k, B, 6 * k);
    if (id === 'toxic') s += curve('M ' + p(-25, 16) + ' L ' + p(25, 36) + ' M ' + p(25, 16) + ' L ' + p(-25, 36), B, 6 * k) + dot(x, y + 1 * k, 17 * k, B) + blob('M ' + p(-10, 10) + ' L ' + p(10, 10) + ' L ' + p(9, 24) + ' L ' + p(-9, 24) + ' Z', B) + dot(x - 7 * k, y + 2 * k, 4.5 * k, '#facc15') + dot(x + 7 * k, y + 2 * k, 4.5 * k, '#facc15') + curve('M ' + p(0, 9) + ' L ' + p(0, 12) + ' M ' + p(-4, 18) + ' L ' + p(-4, 23) + ' M ' + p(4, 18) + ' L ' + p(4, 23), '#facc15', 2 * k);
    if (id === 'electric') s += blob('M ' + p(5, -20) + ' L ' + p(-12, 10) + ' L ' + p(1, 6) + ' L ' + p(-3, 26) + ' L ' + p(-10, 24) + ' L ' + p(-2, 40) + ' L ' + p(9, 27) + ' L ' + p(3, 27) + ' L ' + p(13, -5) + ' L ' + p(0, -1) + ' L ' + p(10, -18) + ' Z', B);
    if (id === 'sharp') s += blob('M ' + p(0, 4) + ' L ' + p(6, 18) + ' L ' + p(6, 38) + ' L ' + p(-6, 38) + ' L ' + p(-6, 18) + ' Z', B) + blob('M ' + p(-24, -1) + ' L ' + p(-8, -13) + ' L ' + p(14, -12) + ' Q ' + p(22, -8) + ' ' + p(15, -5) + ' L ' + p(24, 1) + ' Q ' + p(22, 7) + ' ' + p(12, 2) + ' L ' + p(-12, 0) + ' L ' + p(-20, 10) + ' Z', B) + curve('M ' + p(3, -11) + ' L ' + p(1, 0) + ' M ' + p(9, -11) + ' L ' + p(7, 0), '#facc15', 2.5 * k);
    if (id === 'hot') { [-15, 0, 15].forEach(function (d) { s += curve('M ' + p(d, 24) + ' Q ' + p(d - 9, 15) + ' ' + p(d, 6) + ' Q ' + p(d + 8, -2) + ' ' + p(d, -11), B, 5 * k); }); s += seg(x - 27 * k, y + 34 * k, x + 27 * k, y + 34 * k, B, 6 * k); }
    if (id === 'corrosive') s += [-1, 1].map(function (m) { return seg(x + m * 5 * k, y - 14 * k, x + m * 16 * k, y - 3 * k, B, 8 * k) + dot(x + m * 19 * k, y + 9 * k, 3 * k, B) + dot(x + m * 19 * k, y + 18 * k, 2.6 * k, B); }).join('') + blob('M ' + p(-34, 26) + ' L ' + p(-20, 26) + ' L ' + p(-15, 31) + ' L ' + p(-10, 26) + ' L ' + p(-2, 26) + ' L ' + p(-2, 36) + ' L ' + p(-34, 36) + ' Z', B) + blob('M ' + p(4, 36) + ' L ' + p(4, 29) + ' L ' + p(9, 25) + ' L ' + p(14, 29) + ' L ' + p(19, 25) + ' L ' + p(34, 31) + ' L ' + p(34, 36) + ' Z', B);
    return s;
  }
  function hand(x, y, k) { var p = at(x, y, k); return blob('M ' + p(-46, -10) + ' L ' + p(-10, -14) + ' Q ' + p(0, -26) + ' ' + p(10, -22) + ' Q ' + p(12, -14) + ' ' + p(6, -11) + ' L ' + p(38, -10) + ' Q ' + p(45, -6) + ' ' + p(38, -1) + ' L ' + p(40, 0) + ' Q ' + p(45, 5) + ' ' + p(36, 9) + ' Q ' + p(38, 16) + ' ' + p(28, 17) + ' L ' + p(-46, 14) + ' Z', '#fcd9b6', LINE, 2); }
  function bottle(x, y, k, col, cap) { return box(x - 9 * k, y - 76 * k, 18 * k, 14 * k, cap || '#475569', LINE, 3) + blob('M ' + at(x, y, k)(-8, -62) + ' L ' + at(x, y, k)(8, -62) + ' L ' + at(x, y, k)(24, -44) + ' L ' + at(x, y, k)(24, 0) + ' L ' + at(x, y, k)(-24, 0) + ' L ' + at(x, y, k)(-24, -44) + ' Z', col || '#e0f2fe', LINE, 2.5); }
  /* A spirit lamp with or without its flame; the bottom at x, y. */
  function lamp(x, y, k, lit) { var p = at(x, y, k); return (lit ? flame(x, y - 44 * k, 0.8 * k) : '') + box(x - 7 * k, y - 46 * k, 14 * k, 12 * k, '#94a3b8', LINE, 2) + blob('M ' + p(-8, -34) + ' L ' + p(8, -34) + ' Q ' + p(30, -20) + ' ' + p(24, 0) + ' L ' + p(-24, 0) + ' Q ' + p(-30, -20) + ' ' + p(-8, -34) + ' Z', '#ddd6fe', LINE, 2.5); }
  function tube(x, y, k, turn, col) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') rotate(' + turn + ')">' + box(-8 * k, -34 * k, 16 * k, 68 * k, '#f8fafc', LINE, 8 * k) + box(-7 * k, 2 * k, 14 * k, 31 * k, col, null, 7 * k) + '</g>'; }
  function magnet(x, y, k) { var p = at(x, y, k); return curve('M ' + p(-16, 18) + ' L ' + p(-16, -2) + ' Q ' + p(-16, -20) + ' ' + p(0, -20) + ' Q ' + p(16, -20) + ' ' + p(16, -2) + ' L ' + p(16, 18), '#dc2626', 11 * k) + seg(x - 16 * k, y + 12 * k, x - 16 * k, y + 19 * k, '#94a3b8', 11 * k) + seg(x + 16 * k, y + 12 * k, x + 16 * k, y + 19 * k, '#94a3b8', 11 * k); }
  function globe(x, y, k) { return dot(x, y, 20 * k, '#7dd3fc', LINE, 2) + blob('M ' + at(x, y, k)(-14, -10) + ' Q ' + at(x, y, k)(-2, -20) + ' ' + at(x, y, k)(4, -8) + ' Q ' + at(x, y, k)(0, 6) + ' ' + at(x, y, k)(-10, 8) + ' Z M ' + at(x, y, k)(6, 2) + ' Q ' + at(x, y, k)(16, -2) + ' ' + at(x, y, k)(13, 10) + ' Q ' + at(x, y, k)(4, 14) + ' ' + at(x, y, k)(6, 2) + ' Z', '#4ade80', GREEN, 1); }
  function ringed(x, y, k) { return dot(x, y, 13 * k, '#fdba74', LINE, 2) + curve('M ' + at(x, y, k)(-25, 7) + ' Q ' + at(x, y, k)(2, 14) + ' ' + at(x, y, k)(25, -8), '#a16207', 4 * k); }
  function kid(x, y, k, gear) { return person(x, y, k) + (gear ? box(x - 8 * k, y - 54 * k, 16 * k, 7 * k, '#bae6fd', '#0369a1', 3) + dot(x - 13 * k, y - 26 * k, 4.5 * k, '#38bdf8', LINE, 1.5) + dot(x + 13 * k, y - 26 * k, 4.5 * k, '#38bdf8', LINE, 1.5) : ''); }
  function teacher(x, y, k) { return person(x, y, k, '#a7f3d0') + box(x - 9 * k, y - 22 * k, 18 * k, 12 * k, '#a7f3d0', LINE, 2); }
  function shards(x, y, k) { var p = at(x, y, k); return blob('M ' + p(-26, 0) + ' L ' + p(-18, -12) + ' L ' + p(-8, 0) + ' Z M ' + p(-4, 2) + ' L ' + p(4, -9) + ' L ' + p(11, 3) + ' Z M ' + p(16, 0) + ' L ' + p(27, -13) + ' L ' + p(30, 1) + ' Z', '#bae6fd', '#0369a1', 1.8); }
  function tap(x, y, k) { var p = at(x, y, k); return curve('M ' + p(-40, -34) + ' L ' + p(-8, -34) + ' Q ' + p(8, -34) + ' ' + p(8, -18), '#64748b', 12 * k) + seg(x - 20 * k, y - 50 * k, x - 2 * k, y - 50 * k, '#64748b', 6 * k) + seg(x - 11 * k, y - 48 * k, x - 11 * k, y - 38 * k, '#64748b', 5 * k); }
  function stream(x, y1, y2, k) { return seg(x, y1, x, y2, '#38bdf8', 11 * k) + seg(x - 2 * k, y1 + 4, x - 2 * k, y2 - 4, '#e0f2fe', 3 * k); }
  function bean(x, y, k) { return oval(x, y, 17 * k, 11 * k, '#b45309', '#78350f', 2) + curve('M ' + at(x, y, k)(-5, 3) + ' Q ' + at(x, y, k)(0, -1) + ' ' + at(x, y, k)(5, 3), '#fde68a', 2.5 * k); }
  function sprout(x, y, k) { return seg(x, y, x, y - 30 * k, GREEN, 4 * k) + leafAt(x, y - 28 * k, 0.55 * k, -30) + leafAt(x, y - 28 * k, 0.55 * k, 210); }
  function crop(x, y, k) { return sprout(x, y, 1.5 * k) + leafAt(x, y - 16 * k, 0.6 * k, -10) + leafAt(x, y - 16 * k, 0.6 * k, 190); }
  function coral(x, y, k) { var p = at(x, y, k); return curve('M ' + p(0, 0) + ' L ' + p(0, -22) + ' M ' + p(0, -10) + ' Q ' + p(-14, -12) + ' ' + p(-15, -28) + ' M ' + p(0, -14) + ' Q ' + p(14, -16) + ' ' + p(15, -32) + ' M ' + p(0, -20) + ' L ' + p(-4, -38) + ' M ' + p(0, -20) + ' L ' + p(6, -36), '#fb7185', 7 * k); }
  function candle(x, y, h) { return box(x - 9, y - h, 18, h, '#fef3c7', '#a16207', 3) + flame(x, y - h - 3, 0.55); }
  function stone(x, y, k) { return blob('M ' + at(x, y, k)(-18, 4) + ' Q ' + at(x, y, k)(-16, -14) + ' ' + at(x, y, k)(4, -13) + ' Q ' + at(x, y, k)(20, -8) + ' ' + at(x, y, k)(17, 6) + ' Q ' + at(x, y, k)(4, 14) + ' ' + at(x, y, k)(-18, 4) + ' Z', '#94a3b8', LINE, 2); }
  function frame(x, y, w, h) { return box(x, y, w, h, '#ffffff', '#94a3b8', 8); }
  function robot(x, y, k) { return oval(x, y, 42 * k, 15 * k, '#64748b', INK, 2.5) + oval(x, y - 5 * k, 42 * k, 14 * k, '#cbd5e1', INK, 2.5) + dot(x + 14 * k, y - 7 * k, 4 * k, '#22c55e'); }
  function scope(x, y, k) { var p = at(x, y, k); return box(x - 34 * k, y - 10 * k, 68 * k, 10 * k, '#475569', LINE, 4) + curve('M ' + p(20, -10) + ' Q ' + p(38, -46) + ' ' + p(14, -74), '#475569', 9 * k) + '<g transform="translate(' + r1(x) + ' ' + r1(y - 66 * k) + ') rotate(-20)">' + box(-8 * k, -34 * k, 16 * k, 50 * k, '#cbd5e1', LINE, 3) + box(-5 * k, 16 * k, 10 * k, 12 * k, '#94a3b8', LINE, 2) + '</g>' + box(x - 24 * k, y - 32 * k, 46 * k, 6 * k, '#94a3b8', LINE, 2); }
  function glass(x, y, k) { var p = at(x, y, k); return blob('M ' + p(-13, -34) + ' L ' + p(13, -34) + ' L ' + p(10, 0) + ' L ' + p(-10, 0) + ' Z', '#f8fafc', LINE, 2) + blob('M ' + p(-12, -24) + ' L ' + p(12, -24) + ' L ' + p(10, -1) + ' L ' + p(-10, -1) + ' Z', '#38bdf8'); }
  function call(x, y) { return curve('M ' + x + ' ' + (y - 7) + ' l 11 -6 M ' + (x + 1) + ' ' + y + ' h 12 M ' + x + ' ' + (y + 7) + ' l 11 6', RED, 3); }

  function picHook() { return svgWrap(204, box(8, 8, 384, 188, '#eff6ff', null, 10) + table(110, 140, 270, 50) + bottle(196, 140, 1.15) + sign(196, 119, 0.36, 'flammable') + lamp(268, 140, 1, true) + kid(56, 190, 1.3)); }
  function picNature() { return svgWrap(172, box(8, 8, 384, 156, '#e0f2fe', null, 10) + cloud(96, 48, 1.2) + blob('M 98 62 L 84 90 L 95 88 L 88 112 L 110 80 L 98 82 L 106 62 Z', '#facc15', '#a16207', 2) + box(8, 144, 384, 20, '#86efac') + crop(214, 150, 1.3) + kid(296, 156, 1.3) + sun(352, 44, 14)); }
  /* Exactly five <rect>: one for each branch. */
  function picBranches() {
    var N = [['Sinh học', 'Biology'], ['Hoá học', 'Chemistry'], ['Vật lí học', 'Physics'], ['Khoa học Trái Đất', 'Earth science'], ['Thiên văn học', 'Astronomy']], C = ['#dcfce7', '#fef3c7', '#fee2e2', '#e0f2fe', '#ede9fe'];
    return '<svg viewBox="0 0 400 332" xmlns="http://www.w3.org/2000/svg">' + N.map(function (n, i) {
      var y = 8 + i * 64, m = y + 30, icon = [leafAt(66, m + 20, 1.4, -90), curve('M 54 ' + (m - 18) + ' h 24 M 60 ' + (m - 18) + ' v 14 L 44 ' + (m + 18) + ' H 88 L 72 ' + (m - 4) + ' v -14', LINE, 3) + blob('M 54 ' + (m + 6) + ' L 78 ' + (m + 6) + ' L 85 ' + (m + 17) + ' L 47 ' + (m + 17) + ' Z', '#f59e0b'), magnet(66, m, 0.9), globe(66, m, 1.05), ringed(66, m, 1)][i];
      return box(8, y, 384, 60, C[i], '#94a3b8', 8) + icon + T(246, y + 27, n[0], n[1]);
    }).join('') + '</svg>';
  }
  function picLife() { return svgWrap(156, seg(14, 126, 386, 126, '#92400e', 6) + bean(46, 116, 1) + arrow(76, 90, 104, 90) + sprout(138, 124, 1.1) + arrow(170, 90, 198, 90) + crop(236, 124, 1.1) + arrow(270, 90, 298, 90) + crop(332, 124, 1.1) + bean(362, 118, 0.45) + bean(376, 118, 0.45) + bean(369, 109, 0.45)); }
  function picStill() { return svgWrap(140, seg(14, 112, 386, 112, '#94a3b8', 4) + stone(84, 98, 1.5) + glass(200, 111, 1.5) + car(316, 111, 1.1)); }
  function picSigns() { return svgWrap(148, sign(72, 72, 0.95, 'flammable') + sign(200, 72, 0.95, 'toxic') + sign(328, 72, 0.95, 'electric')); }
  function picGear() { return svgWrap(186, kid(200, 172, 2.2, true) + T(74, 58, 'Kính', 'Goggles') + T(330, 104, 'Găng', 'Gloves') + seg(118, 54, 178, 60, LINE, 2) + seg(290, 100, 236, 112, LINE, 2)); }
  function picListen() { return svgWrap(172, box(8, 8, 384, 156, '#eff6ff', null, 10) + teacher(88, 158, 1.7) + table(142, 112, 150, 48) + tube(196, 78, 0.8, 0, '#60a5fa') + tube(222, 78, 0.8, 0, '#f472b6') + tube(248, 78, 0.8, 0, '#4ade80') + box(180, 78, 84, 8, '#d97706', LINE, 2) + kid(330, 158, 1.35, true)); }
  function picTell() { return svgWrap(172, box(8, 8, 384, 156, '#eff6ff', null, 10) + kid(120, 156, 1.35) + call(138, 90) + shards(180, 154, 1.1) + arrow(292, 110, 258, 110, BLUE) + teacher(336, 156, 1.7)); }
  function picRinse() { return svgWrap(166, tap(190, 62, 1.1) + stream(199, 50, 138, 1) + hand(200, 104, 1.5) + curve('M 199 84 Q 176 92 168 130 M 199 84 Q 222 92 232 132', '#38bdf8', 5) + water(150, 138, 100)); }
  function picRoll() { return svgWrap(168, person(70, 112, 1.5) + '<g transform="translate(176 104) rotate(90)">' + person(0, 24, 1.2) + '</g>' + '<g transform="translate(320 104) rotate(90)">' + person(0, 24, 1.2) + '</g>' + curve('M 278 72 Q 306 48 336 66', RED, 4) + arrow(330, 60, 342, 72, RED) + seg(14, 122, 386, 122, '#94a3b8', 3) + T(70, 158, '1') + T(190, 158, '2') + T(320, 158, '3')); }
  function picSum() { return svgWrap(156, sprout(62, 122, 1.8) + magnet(136, 84, 1.2) + ringed(210, 84, 1.2) + sign(330, 76, 0.95, 'flammable') + seg(254, 16, 254, 140, '#94a3b8', 2)); }
  /* Questions */
  function picFarm() { return svgWrap(166, frame(8, 8, 188, 110) + tube(60, 62, 1, 0, '#a16207') + tube(102, 62, 1, 0, '#f59e0b') + tube(144, 62, 1, 0, '#fde047') + frame(204, 8, 188, 110) + seg(214, 56, 316, 56, '#92400e', 5) + crop(264, 56, 0.8) + curve('M 264 58 Q 254 78 250 100 M 264 58 V 106 M 264 58 Q 274 78 280 98', '#a16207', 3) + box(332, 22, 26, 88, '#fde047', LINE, 2) + curve('M 332 34 h 10 M 332 48 h 14 M 332 62 h 10 M 332 76 h 14 M 332 90 h 10', LINE, 2) + T(102, 144, '1') + T(298, 144, '2')); }
  function pair(x, y, a, b, vi, en) { return frame(x, y, 188, 88) + a + arrow(x + 82, y + 48, x + 106, y + 48) + b + T(x + 94, y + 114, vi, en); }
  function picFour() {
    return svgWrap(302, pair(8, 8, bean(46, 58, 1.1), sprout(148, 88, 1.2), 'Hạt đậu khô', 'Dry bean') + pair(204, 8, coral(246, 88, 0.8), coral(344, 88, 1.6) + coral(368, 88, 0.7), 'San hô', 'Coral')
      + pair(8, 156, candle(50, 238, 44), candle(148, 238, 18), 'Nến đang cháy', 'Burning candle') + pair(204, 156, seg(212, 206, 278, 238, '#a16207', 4) + stone(228, 196, 0.8), seg(320, 206, 384, 238, '#a16207', 4) + stone(366, 218, 0.8), 'Viên sỏi', 'Pebble'));
  }
  function panel(x, y) { return blob('M ' + x + ' ' + y + ' l 62 0 l 16 -34 l -62 0 Z', '#1d4ed8', LINE, 2) + seg(x + 39, y, x + 39, y + 34, LINE, 5) + curve('M ' + (x + 26) + ' ' + y + ' l 16 -34 M ' + (x + 8) + ' ' + (y - 17) + ' l 62 0', '#bfdbfe', 2); }
  function picPump() { return svgWrap(176, box(8, 8, 384, 160, '#e0f2fe', null, 10) + sun(48, 44, 14) + box(8, 136, 384, 32, '#a16207') + panel(74, 102) + curve('M 118 122 H 176', LINE, 3) + box(176, 104, 44, 32, '#94a3b8', LINE, 4) + curve('M 220 112 H 246 V 88 H 268', '#0369a1', 6) + rain(268, 100, 6, 1) + crop(290, 138, 0.8) + crop(324, 138, 0.8) + crop(358, 138, 0.8)); }
  function picNoLabel() { return svgWrap(166, table(60, 136, 280, 26) + bottle(140, 136, 1.4, '#e0f2fe') + blob('M 118 88 l 44 0 l -3 8 l 3 9 l -6 8 l 6 9 l -44 0 Z', '#ffffff', '#94a3b8', 2) + glass(250, 136, 1.6) + T(140, 114, '?')); }
  function picBroken() { return svgWrap(172, box(8, 8, 384, 156, '#eff6ff', null, 10) + table(216, 86, 150, 72) + box(262, 78, 74, 8, '#d97706', LINE, 2) + tube(280, 62, 0.7, 0, '#60a5fa') + tube(316, 62, 0.7, 0, '#60a5fa') + shards(80, 156, 1) + shards(182, 156, 1) + kid(130, 154, 1.7)); }
  function picSpray() { return svgWrap(182, box(8, 8, 384, 108, '#e0f2fe', null, 10) + box(8, 104, 230, 70, '#a16207') + blob('M 238 104 L 392 104 L 392 174 L 218 174 Z', '#38bdf8') + fish(326, 142, 0.9, '#fb923c') + person(60, 106, 1.5) + box(38, 48, 12, 34, '#fbbf24', LINE, 3) + curve('M 74 70 L 104 62', LINE, 4) + curve('M 110 58 l 18 -6 M 112 64 l 22 0 M 110 70 l 18 7', '#65a30d', 3) + crop(150, 106, 0.8) + crop(184, 106, 0.8) + crop(216, 106, 0.8)); }
  function picPlug() { return svgWrap(178, box(8, 8, 384, 162, '#f1f5f9', null, 10) + table(24, 134, 352, 36) + scope(150, 134, 1.15) + curve('M 188 130 Q 214 116 238 128', LINE, 4) + box(236, 121, 16, 12, '#f8fafc', LINE, 3) + curve('M 254 124 h 7 M 254 130 h 7', LINE, 2.5) + socket(308, 48) + glass(290, 133, 1) + frame(40, 116, 44, 17) + seg(48, 124, 76, 124, '#38bdf8', 4)); }
  function picSplash() { return svgWrap(150, sign(84, 72, 1.05, 'corrosive') + hand(276, 86, 1.8) + dot(262, 72, 7, '#a3e635', '#3f6212', 2) + dot(290, 80, 5, '#a3e635', '#3f6212', 2) + blob('M 262 30 Q 272 46 262 50 Q 252 46 262 30 Z', '#a3e635', '#3f6212', 2)); }
  function picLeave() { return svgWrap(150, table(24, 114, 220, 30) + glass(70, 113, 1.4) + leafAt(120, 112, 1.2, -35) + hand(184, 82, 0.95) + arrow(260, 84, 290, 84) + oval(340, 104, 42, 10, '#ffffff', LINE, 2) + blob('M 308 98 Q 310 68 340 68 Q 370 68 372 98 Z', '#fbbf24', '#92400e', 2.5)); }
  function picRobot() { return svgWrap(140, box(8, 98, 384, 34, '#fde68a', null, 6) + box(320, 50, 40, 58, '#475569', LINE, 5) + blob('M 342 58 L 332 80 L 340 78 L 336 96 L 350 72 L 341 74 Z', '#facc15') + robot(170, 104, 1.3) + arrow(238, 80, 296, 80) + specks([[60, 116], [84, 122], [44, 124]])); }
  function specks(l) { return l.map(function (p) { return dot(p[0], p[1], 3, '#92400e'); }).join(''); }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'p6-intro-safety',
    version: 2,
    minutes: 25,
    summary: q('Khoa học tự nhiên tìm hiểu điều gì, và con giữ an toàn trong phòng thực hành thế nào?', 'What does natural science study, and how do you stay safe in the lab?'),

    terms: [
      { vi: 'khoa học tự nhiên', en: 'natural science', note: q('ngành khoa học tìm hiểu các hiện tượng trong tự nhiên', 'the study of what happens in nature') },
      { vi: 'vật sống', en: 'living thing', note: q('vật trao đổi chất với môi trường, lớn lên và sinh sản', 'something that exchanges matter with its surroundings, grows and reproduces') },
      { vi: 'vật không sống', en: 'non-living thing', note: q('vật không có các dấu hiệu của sự sống', 'something without the signs of life') },
      { vi: 'kí hiệu cảnh báo', en: 'warning symbol', note: q('hình báo trước một mối nguy', 'a picture that warns of a danger') },
      { vi: 'phòng thực hành', en: 'science laboratory', note: q('phòng để làm thí nghiệm cùng thầy cô', 'a room for doing experiments with a teacher') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Giới thiệu về khoa học tự nhiên', en: 'Introducing natural science' }, url: 'https://www.youtube.com/watch?v=-RQJaRLgvM8' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'An toàn trong phòng thực hành', en: 'Lab safety' }, url: 'https://www.youtube.com/watch?v=XGq88Fcf48I' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Kí hiệu cảnh báo, quy định an toàn', en: 'Warning signs and safety rules' }, url: 'https://www.youtube.com/watch?v=8hu1zdXjSqo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Quy tắc an toàn phòng thí nghiệm (tiếng Anh)', 'Science lab safety rules (English)'), url: search('middle school science lab safety rules and hazard symbols') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Vật sống và các lĩnh vực KHTN (tiếng Anh)', 'Living things and branches of science (English)'), url: search('living vs non living things branches of natural science') }
    ],
    steps: {
      hook: {
        scenario: q('Trong phòng thực hành, con thấy một lọ dán biển hình ngọn lửa. Lọ đặt sát ngọn đèn cồn đang cháy.', 'In the lab you see a bottle with a flame sign. It stands close to a burning spirit lamp.'),
        figure: { svg: picHook(), alt: q('Lọ có biển tam giác vàng hình ngọn lửa đặt cạnh đèn cồn đang cháy; một bạn đứng cách bàn.', 'A bottle with a yellow triangle and a flame stands beside a burning spirit lamp; a child stands away from the table.') },
        prompt: q('Con làm gì trước tiên?', 'What do you do first?'),
        options: [
          { text: q('Báo thầy cô và đứng ra xa', 'Tell the teacher and stay away') },
          { text: q('Tự dời lọ ra xa ngọn lửa', 'Move the bottle away yourself') },
          { text: q('Lại gần để đọc rõ nhãn lọ', 'Go closer to read the label') }
        ],
        answer: 0,
        reveal: q('Biển này báo chất dễ cháy. Con báo thầy cô và đứng ra xa; thầy cô sẽ tắt đèn và dời lọ.', 'This sign means the bottle can catch fire. Tell the teacher and stay away; the teacher will put out the lamp and move the bottle.')
      },

      explore: {
        intro: q('Mỗi tình huống cần một biển cảnh báo và một cách làm an toàn. Con nhìn hình, chọn biển rồi chọn cách làm.', 'Each situation needs one warning sign and one safe action. Look at the picture, choose the sign, then the action.'),
        widget: 'p6-intro-safety/safety-signs',
        tasks: [
          { id: 'p6is-t1', auto: true, text: q('Chọn đúng ngay lần đầu cả biển và cách làm ở 3 tình huống.', 'Get both the sign and the action right the first time in 3 situations.') },
          { id: 'p6is-t2', auto: true, text: q('Làm đúng cả tình huống về điện và tình huống về chất ăn mòn.', 'Get both the electricity situation and the corrosive one right.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Khoa học tự nhiên', 'Natural science'),
            items: [
              { svg: picNature(), alt: q('Một bạn đứng ngoài trời, quanh bạn có tia chớp, cây và Mặt Trời.', 'A child outdoors with lightning, a plant and the Sun around.'),
                text: q('Khoa học tự nhiên tìm hiểu các hiện tượng trong tự nhiên.', 'Natural science studies what happens in nature.') },
              { svg: picBranches(), alt: q('Năm lĩnh vực: Sinh học, Hoá học, Vật lí học, Khoa học Trái Đất, Thiên văn học.', 'Five branches: biology, chemistry, physics, Earth science, astronomy.'),
                text: q('Khoa học tự nhiên có năm lĩnh vực chính.', 'Natural science has five main branches.') },
              { svg: picLife(), alt: q('Hạt nảy mầm, lớn thành cây rồi cho hạt mới.', 'A seed sprouts, grows into a plant and gives new seeds.'),
                text: q('Vật sống trao đổi chất với môi trường, lớn lên và sinh sản.', 'Living things exchange matter with their surroundings, grow and reproduce.') },
              { svg: picStill(), alt: q('Hòn đá, cốc nước và ô tô đồ chơi.', 'A stone, a glass of water and a toy car.'),
                text: q('Vật không sống không có những dấu hiệu ấy.', 'Non-living things do not show these signs.') }
            ]
          },
          {
            type: 'chain',
            title: q('An toàn trong phòng thực hành', 'Safety in the lab'),
            items: [
              { svg: picSigns(), alt: q('Ba biển tam giác vàng: ngọn lửa, đầu lâu, tia sét.', 'Three yellow triangles: a flame, a skull, a lightning bolt.'),
                text: q('Biển tam giác vàng viền đen báo trước một mối nguy.', 'A yellow triangle with a black border warns of a danger.') },
              { svg: picGear(), alt: q('Một bạn đeo kính bảo hộ và găng tay.', 'A child wearing goggles and gloves.'),
                text: q('Con mặc gọn, đeo kính và găng khi thầy cô dặn.', 'Wear neat clothes, and goggles and gloves when the teacher says so.') },
              { svg: picListen(), alt: q('Thầy cô đứng cạnh giá ống nghiệm, một bạn đứng nghe.', 'A teacher stands by a rack of test tubes while a child listens.'),
                text: q('Con chỉ làm thí nghiệm theo lời thầy cô.', 'Do experiments only as the teacher tells you.') },
              { svg: picTell(), alt: q('Một bạn gọi thầy cô vì có mảnh thuỷ tinh vỡ dưới sàn.', 'A child calls the teacher because of broken glass on the floor.'),
                text: q('Thấy đồ vỡ hay hoá chất đổ, con báo thầy cô trước tiên.', 'If something breaks or spills, tell the teacher first.') },
              { svg: picRinse(), alt: q('Bàn tay đặt dưới vòi nước đang chảy.', 'A hand under running water.'),
                text: q('Hoá chất dính vào người thì rửa ngay dưới vòi nước chảy.', 'If a chemical gets on you, rinse at once under running water.') },
              { svg: picRoll(), alt: q('Ba bước: 1 đứng lại, 2 nằm xuống, 3 lăn người.', 'Three steps: 1 stop, 2 lie down, 3 roll.'),
                text: q('Quần áo bắt lửa thì dừng lại, nằm xuống và lăn.', 'If your clothes catch fire: stop, drop and roll.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Hoá chất bắn vào mắt hay da: con gọi thầy cô và rửa nước sạch ngay, ít nhất 20 phút, không dụi mắt. Thấy cháy: con báo người lớn và ra xa, không tự dập lửa.', 'Chemical in your eye or on your skin: call the teacher and rinse with clean water at once, for at least 20 minutes, without rubbing. If you see a fire: tell a grown-up and move away; do not fight it.')
          },
          {
            type: 'check',
            question: {
              id: 'p6is-c1',
              type: 'mcq',
              figure: { svg: picFarm(), alt: q('Việc 1: ba ống nghiệm đựng dung dịch khác màu. Việc 2: thước đặt cạnh rễ cây.', 'Job 1: three test tubes with liquids of different colours. Job 2: a ruler beside the roots of a plant.') },
              prompt: q('Một nhóm nghiên cứu phân bón cho lúa, làm hai việc như trong hình. Nhóm cần hai lĩnh vực nào?', 'A team studies fertiliser for rice and does the two jobs in the picture. Which two branches does it need?'),
              options: [
                { text: q('Hoá học và Sinh học', 'Chemistry and biology'), correct: true, feedback: q('Đúng rồi. Con đã nhìn kĩ từng việc.', 'Right. You looked at each job.') },
                { text: q('Vật lí học và Sinh học', 'Physics and biology'), feedback: q('Việc 2 thì được. Trong các ống ở việc 1 đựng gì?', 'Job 2 fits. What is in the tubes of job 1?') },
                { text: q('Hoá học và Thiên văn học', 'Chemistry and astronomy'), feedback: q('Việc 1 thì được. Ở việc 2, người ta đo vật gì?', 'Job 1 fits. What is being measured in job 2?') },
                { text: q('Vật lí học và Thiên văn học', 'Physics and astronomy'), feedback: q('Con gọi tên thứ được xem xét trong từng hình nhé.', 'Name the thing being studied in each picture.') }
              ],
              explain: q('Việc 1 tìm xem phân bón có những chất gì. Việc 2 đo rễ của cây đang lớn.', 'Job 1 finds out which substances are in the fertiliser. Job 2 measures the roots of a growing plant.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picSum(), alt: q('Mầm cây, nam châm, hành tinh và một biển cảnh báo.', 'A sprout, a magnet, a planet and a warning sign.') },
        keyPoints: [
          { svg: picBranches(), alt: q('Năm lĩnh vực của khoa học tự nhiên.', 'The five branches of natural science.'), text: q('Khoa học tự nhiên có năm lĩnh vực chính.', 'Natural science has five main branches.') },
          { svg: picLife(), alt: q('Hạt thành cây rồi cho hạt mới.', 'A seed becomes a plant and gives new seeds.'), text: q('Vật sống trao đổi chất, lớn lên và sinh sản.', 'Living things exchange matter, grow and reproduce.') },
          { svg: picSigns(), alt: q('Ba biển cảnh báo.', 'Three warning signs.'), text: q('Biển tam giác vàng báo mối nguy.', 'A yellow triangle warns of danger.') },
          { svg: picTell(), alt: q('Một bạn gọi thầy cô.', 'A child calls the teacher.'), text: q('Đồ vỡ, hoá chất đổ: con báo thầy cô trước tiên.', 'Something broken or spilt: tell the teacher first.') }
        ],
        links: [
          { lesson: 'p6-magnifier-microscope', note: q('Dùng kính lúp và kính hiển vi đúng cách, an toàn.', 'Using magnifiers and microscopes well and safely.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p6is-p1',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picFour(), alt: q('Hạt đậu rồi mầm cây; san hô nhỏ rồi to; nến dài rồi ngắn; viên sỏi ở trên dốc rồi ở dưới dốc.', 'A bean, then a sprout; small coral, then large; a long candle, then short; a pebble at the top, then at the bottom of a slope.') },
            prompt: q('Mỗi khung vẽ một vật lúc đầu và lúc sau. Hai vật nào đều là vật sống?', 'Each frame shows a thing at first and later. Which two are both living things?'),
            options: [
              { text: q('Hạt đậu khô và san hô', 'The dry bean and the coral'), correct: true, feedback: q('Đúng rồi. Con đã nhìn xem vật nào lớn lên.', 'Right. You looked for growth.') },
              { text: q('Nến đang cháy và san hô', 'The burning candle and the coral'), feedback: q('Cây nến lúc sau dài hơn hay ngắn hơn?', 'Is the candle longer or shorter later on?') },
              { text: q('Hạt đậu khô và viên sỏi', 'The dry bean and the pebble'), feedback: q('Viên sỏi đổi chỗ. Nó có lớn lên không?', 'The pebble changes its place. Does it grow?') },
              { text: q('Nến đang cháy và viên sỏi', 'The burning candle and the pebble'), feedback: q('Con tìm trong hình vật nào lớn lên.', 'Look in the picture for things that grow.') }
            ],
            explain: q('Hạt đậu khô đang nghỉ, gặp nước thì nảy mầm. San hô là động vật sống dưới biển, lớn dần và sinh sản.', 'The dry bean is resting and sprouts when it gets water. Coral is a sea animal that grows and reproduces.')
          },
          {
            id: 'p6is-p2',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picPump(), alt: q('Tấm pin mặt trời nối với máy bơm, máy bơm tưới ba cây rau.', 'A solar panel is wired to a pump that waters three plants.') },
            prompt: q('Vườn rau được tưới bằng máy bơm chạy pin mặt trời. Câu hỏi nào dành cho nhà vật lí?', 'A vegetable garden is watered by a solar pump. Which question is for a physicist?'),
            options: [
              { text: q('Pin có đủ điện cho máy bơm không?', 'Can the panel power the pump?'), correct: true, feedback: q('Đúng rồi. Điện và năng lượng là việc của Vật lí học.', 'Right. Electricity and energy belong to physics.') },
              { text: q('Mỗi ngày cây rau cần mấy lít nước?', 'How much water do the plants need?'), feedback: q('Câu này hỏi về một vật sống.', 'This question is about a living thing.') },
              { text: q('Trong phân bón có những chất gì?', 'Which substances are in the fertiliser?'), feedback: q('Câu này hỏi về các chất.', 'This question is about substances.') },
              { text: q('Lớp đất ở đây được tạo ra thế nào?', 'How was the soil here formed?'), feedback: q('Câu này hỏi về mặt đất.', 'This question is about the ground.') }
            ],
            explain: q('Bốn câu hỏi cùng về một khu vườn nhưng thuộc bốn lĩnh vực khác nhau.', 'All four questions are about one garden, but they belong to four different branches.')
          },
          {
            id: 'p6is-p3',
            type: 'mcq',
            kind: 'find-error',
            figure: { svg: picNoLabel(), alt: q('Một lọ có nhãn rách đặt cạnh cốc nước, hai chất lỏng trông giống nhau.', 'A bottle with a torn label next to a glass of water; the two liquids look alike.') },
            prompt: q('Minh thấy một lọ chất lỏng rách nhãn và nói: "Trong vắt thế này thì chắc là nước." Minh nghĩ sai ở đâu?', 'Minh sees a bottle with a torn label and says, "It is so clear, it must be water." What is wrong with this thinking?'),
            options: [
              { text: q('Cho rằng chất trong suốt đều là nước', 'Thinking every clear liquid is water'), correct: true, feedback: q('Đúng rồi. Nhìn màu thì chưa biết được đó là chất gì.', 'Right. Colour alone does not tell you what it is.') },
              { text: q('Cho rằng nước sạch thì trong suốt', 'Thinking that clean water is always clear'), feedback: q('Điều này đúng mà. Con xét chiều ngược lại.', 'That is true. Think about it the other way round.') },
              { text: q('Cho rằng lọ nào cũng phải có nhãn', 'Thinking every bottle needs a label'), feedback: q('Đó là một thói quen tốt. Minh dựa vào điều gì để đoán?', 'That is a good habit. What did Minh base the guess on?') },
              { text: q('Cho rằng lọ này để quên từ hôm trước', 'Thinking the bottle was left behind'), feedback: q('Minh có nói tới điều đó không?', 'Did Minh say anything about that?') }
            ],
            explain: q('Nhiều chất độc cũng trong suốt. Lọ không rõ nhãn: con không nếm, không ghé mũi ngửi, và báo thầy cô.', 'Many poisons are clear too. With an unlabelled bottle: do not taste it or put your nose to it, and tell the teacher.')
          },
          {
            id: 'p6is-p4',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picBroken(), alt: q('Một bạn đứng giữa hai đám mảnh thuỷ tinh, cạnh bàn có giá ống nghiệm.', 'A child stands between two patches of broken glass beside a table with a test tube rack.') },
            prompt: q('Một ống nghiệm rơi vỡ, mảnh văng quanh chân con như trong hình. Con làm gì trước tiên?', 'A test tube breaks and pieces lie around your feet, as in the picture. What do you do first?'),
            options: [
              { text: q('Đứng yên và gọi thầy cô', 'Stand still, call the teacher'), correct: true, feedback: q('Đúng rồi. Thầy cô có dụng cụ để dọn mảnh vỡ.', 'Right. The teacher has tools to clear the glass.') },
              { text: q('Đi nhanh ra phía cửa lớp', 'Walk quickly to the door'), feedback: q('Trên đường ra cửa, dưới chân con có gì?', 'What is under your feet on the way to the door?') },
              { text: q('Đi lấy chổi để quét', 'Fetch a broom and sweep up'), feedback: q('Muốn lấy chổi, con phải bước qua đâu?', 'Where must you step to fetch the broom?') },
              { text: q('Làm xong bài rồi mới báo', 'Finish first, then report it'), feedback: q('Trong lúc đó, các bạn khác đi qua thì sao?', 'What if others walk past in the meantime?') }
            ],
            explain: q('Mảnh vỡ ở quanh chân, nên bước đi là dễ giẫm phải. Người lớn sẽ dọn.', 'The pieces are all around, so any step could land on one. A grown-up clears them up.')
          },
          {
            id: 'p6is-p5',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picSpray(), alt: q('Một người phun thuốc lên ruộng rau, ngay cạnh ruộng là ao có cá.', 'A person sprays a vegetable field; right next to it is a pond with a fish.') },
            prompt: q('Bác Tư muốn pha thuốc trừ sâu đặc gấp đôi lời dặn trên nhãn cho nhanh. Nhìn quanh ruộng, vì sao không nên?', 'Mr Tu wants to mix insect spray twice as strong as the label says, to be quick. Look around the field: why is that a bad idea?'),
            options: [
              { text: q('Thuốc thừa trôi xuống ao cá', 'Extra spray washes into the fish pond'), correct: true, feedback: q('Đúng rồi. Con đã nhìn ra xung quanh thửa ruộng.', 'Right. You looked around the field.') },
              { text: q('Thuốc đặc làm sâu mau lớn', 'Strong spray makes insects grow'), feedback: q('Thuốc trừ sâu dùng để làm gì?', 'What is insect spray for?') },
              { text: q('Thuốc đặc khó thấy bằng mắt', 'Strong spray is hard to see'), feedback: q('Con tìm trong hình thứ có thể bị hại.', 'Find something in the picture that could be harmed.') },
              { text: q('Thuốc thừa làm rau mau lớn', 'Extra spray makes the plants grow fast'), feedback: q('Ngoài rau, trong hình còn có gì ở gần đó?', 'Besides the plants, what else is nearby in the picture?') }
            ],
            explain: q('Khoa học giúp ích khi dùng đúng cách. Dùng quá liều có thể hại người, cá và nguồn nước.', 'Science helps when it is used properly. Too much can harm people, fish and water.')
          },
          {
            id: 'p6is-p6',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picPlug(), alt: q('Kính hiển vi ở giữa bàn, tấm kính trong đĩa, cốc nước ngay dưới ổ điện trên tường.', 'A microscope in the middle of a table, a slide in a dish, a glass of water right below a wall socket.') },
            prompt: q('Thầy cô sắp cắm điện cho kính hiển vi. Trong hình có một chỗ chưa an toàn. Con báo thầy cô điều gì?', 'The teacher is about to plug in the microscope. One thing in the picture is not safe. What do you tell the teacher?'),
            options: [
              { text: q('Cốc nước đặt cạnh ổ điện', 'The water is next to the socket'), correct: true, feedback: q('Đúng rồi. Nước và điện phải ở xa nhau.', 'Right. Water and electricity must stay apart.') },
              { text: q('Kính hiển vi đặt giữa bàn', 'The microscope is mid-table'), feedback: q('Đặt ở mép bàn hay ở giữa bàn thì kính dễ rơi hơn?', 'Does it fall more easily from the edge or from the middle?') },
              { text: q('Tấm kính mỏng để trong đĩa', 'The glass slide is in a dish'), feedback: q('Để trong đĩa thì tấm kính dễ vỡ hơn hay khó vỡ hơn?', 'Is the slide in more danger or less when it lies in a dish?') },
              { text: q('Mặt bàn phẳng và rộng rãi', 'The table is flat and roomy'), feedback: q('Bàn phẳng có làm kính bị đổ không?', 'Does a flat table make the microscope fall?') }
            ],
            explain: q('Nước đổ vào ổ điện có thể gây điện giật. Con báo để thầy cô dời cốc nước rồi mới cắm.', 'Water spilt on a socket can cause an electric shock. Tell the teacher, who moves the glass before plugging in.')
          }
        ]
      },

      apply: {
        intro: q('Con dùng những điều vừa học ở lớp và ở nhà.', 'Use what you have learned at school and at home.'),
        questions: [
          {
            id: 'p6is-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picSplash(), alt: q('Biển tam giác vàng có hai ống nhỏ giọt xuống thanh kim loại và bàn tay; bên cạnh là bàn tay dính giọt chất lỏng.', 'A yellow triangle with two tubes dripping onto a bar and a hand; next to it a hand with drops of liquid.') },
            prompt: q('Chất lỏng trong lọ có biển như hình bắn lên mu bàn tay Lan. Lan đã gọi thầy cô. Lan cần làm gì ngay?', 'Liquid from a bottle with this sign splashes onto Lan’s hand. Lan has called the teacher. What must Lan do at once?'),
            options: [
              { text: q('Rửa tay dưới vòi nước chảy', 'Rinse it under running water'), correct: true, feedback: q('Đúng rồi. Nước chảy cuốn hoá chất đi.', 'Right. Running water carries the chemical away.') },
              { text: q('Lau tay bằng khăn giấy khô', 'Wipe it with a dry tissue'), feedback: q('Lau xong, trên da còn sót lại chất đó không?', 'After wiping, is some of it still on the skin?') },
              { text: q('Quấn băng kín chỗ bị dính', 'Wrap a bandage around it'), feedback: q('Bên trong lớp băng, chất đó đi đâu?', 'Where does the chemical go under the bandage?') },
              { text: q('Bôi kem dưỡng lên chỗ dính', 'Put hand cream on the spot'), feedback: q('Kem có lấy được chất đó ra khỏi da không?', 'Does cream take the chemical off the skin?') }
            ],
            explain: q('Biển này báo chất ăn mòn. Lan rửa liên tục nhiều phút, tới khi thầy cô bảo dừng.', 'This sign means corrosive. Lan keeps rinsing for many minutes, until the teacher says stop.')
          },
          {
            id: 'p6is-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picLeave(), alt: q('Cốc nước ao, chiếc lá, bàn tay, rồi mũi tên chỉ tới cái bánh.', 'A glass of pond water, a leaf, a hand, then an arrow to a bun.') },
            prompt: q('Con vừa xem nước ao và lá cây trong giờ thực hành. Tay con trông vẫn sạch. Trước khi ăn bánh, con làm gì?', 'You have just studied pond water and leaves in the lab. Your hands look clean. What do you do before eating a bun?'),
            options: [
              { text: q('Rửa tay bằng xà phòng', 'Wash hands with soap'), correct: true, feedback: q('Đúng rồi. Con không chỉ tin vào mắt mình.', 'Right. You did not trust your eyes alone.') },
              { text: q('Lau tay bằng khăn giấy', 'Wipe hands with a tissue'), feedback: q('Sinh vật rất nhỏ trong nước ao có đi hết không?', 'Are the tiny living things from the pond all gone?') },
              { text: q('Tráng tay bằng nước lã', 'Rinse hands with plain water'), feedback: q('Con cần thứ gì nữa để cuốn trôi chất bẩn?', 'What else do you need to carry the dirt away?') },
              { text: q('Phủi hai tay vào nhau', 'Brush the hands together'), feedback: q('Phủi tay có làm sạch lớp nước ao đã khô không?', 'Does that remove pond water that has dried?') }
            ],
            explain: q('Trong nước ao có nhiều sinh vật nhỏ tới mức mắt không thấy. Xà phòng giúp nước cuốn chúng đi.', 'Pond water holds many living things too small to see. Soap helps the water carry them away.')
          },
          {
            id: 'p6is-a3',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picRobot(), alt: q('Rô-bốt hút bụi chạy về phía đế sạc.', 'A robot cleaner heads for its charger.') },
            prompt: q('An nói: "Rô-bốt hút bụi tự chạy, hết pin thì tự về sạc. Nó là vật sống!" Điều nào cho thấy An nhầm?', 'An says, "The robot cleaner moves by itself and goes back to charge. It is alive!" What shows that An is wrong?'),
            options: [
              { text: q('Nó không lớn lên, không sinh sản', 'It does not grow or reproduce'), correct: true, feedback: q('Đúng rồi. Con đã dùng đúng dấu hiệu của vật sống.', 'Right. You used the signs of living things.') },
              { text: q('Nó không có mắt, không có tai', 'It has no eyes and no ears'), feedback: q('Cây cối có mắt và tai không?', 'Do plants have eyes and ears?') },
              { text: q('Nó phải nghỉ một lúc để sạc pin', 'It has to rest while it charges'), feedback: q('Con cũng phải nghỉ. Nghỉ có làm con thành vật không sống không?', 'You need rest too. Does that make you non-living?') },
              { text: q('Nó chỉ chạy được ở trong nhà', 'It can only move inside the house'), feedback: q('Cá chỉ sống trong nước. Cá có phải vật sống không?', 'Fish live only in water. Are fish alive?') }
            ],
            explain: q('Tự chạy và nạp điện chưa đủ. Rô-bốt mua về to thế nào thì mãi như thế, và không sinh ra rô-bốt con.', 'Moving and charging are not enough. The robot always stays the same size and never has baby robots.')
          },
          {
            id: 'p6is-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('Con viết hai việc cần làm trước khi thí nghiệm. Rồi con viết hai việc làm ngay khi hoá chất bắn lên da.', 'Write two things to do before an experiment. Then write two things to do at once if a chemical splashes on your skin.'),
            points: [
              q('Hai việc chuẩn bị, ví dụ: mặc gọn, đeo kính và găng, xem biển cảnh báo, nghe thầy cô dặn', 'Two preparations, for example: neat clothes, goggles and gloves, checking the signs, listening to the teacher'),
              q('Hai việc làm ngay: gọi thầy cô và rửa dưới vòi nước chảy nhiều phút', 'Two things at once: call the teacher and rinse under running water for many minutes')
            ],
            model: q('Trước khi thí nghiệm, mình đeo kính, găng tay và nghe thầy cô dặn. Khi hoá chất bắn lên da, mình gọi thầy cô và rửa ngay dưới vòi nước chảy nhiều phút.', 'Before an experiment I put on goggles and gloves and listen to the teacher. If a chemical splashes on my skin, I call the teacher and rinse at once under running water for many minutes.'),
            explain: q('Con so bài của mình với hai ý mẫu, xem còn thiếu việc nào.', 'Compare your answer with the two sample points and see what is missing.')
          }
        ],
        mission: q('Cùng người lớn, con tìm trong nhà ba thứ có lời cảnh báo, như chai nước tẩy, bật lửa, pin cúc áo. Con chỉ xem nhãn; người lớn cầm và cất chúng.', 'With a grown-up, find three things at home that carry a warning, such as cleaner, a lighter or button batteries. Only look at the labels; the grown-up holds them and puts them away.')
      },

      review: {
        cards: [
          { id: 'p6is-r1', front: q('Khoa học tự nhiên là gì?', 'What is natural science?'), back: q('Là ngành khoa học tìm hiểu các hiện tượng trong tự nhiên.', 'It is the study of what happens in nature.'), figure: { svg: picNature(), alt: q('Tia chớp, cây và Mặt Trời.', 'Lightning, a plant and the Sun.') } },
          { id: 'p6is-r2', front: q('Con kể tên năm lĩnh vực của khoa học tự nhiên.', 'Name the five branches of natural science.'), back: q('Sinh học, Hoá học, Vật lí học, Khoa học Trái Đất và Thiên văn học.', 'Biology, chemistry, physics, Earth science and astronomy.'), figure: { svg: picSum(), alt: q('Mầm cây, nam châm, hành tinh.', 'A sprout, a magnet, a planet.') } },
          { id: 'p6is-r3', front: q('Vật sống có những dấu hiệu nào?', 'What are the signs of a living thing?'), back: q('Trao đổi chất với môi trường, lớn lên và sinh sản.', 'It exchanges matter with its surroundings, grows and reproduces.'), figure: { svg: picLife(), alt: q('Hạt thành cây rồi cho hạt mới.', 'A seed becomes a plant and gives new seeds.') } },
          { id: 'p6is-r4', front: q('Biển tam giác vàng có hình ngọn lửa nhắc con điều gì?', 'What does a yellow triangle with a flame tell you?'), back: q('Có chất dễ cháy, phải giữ xa mọi ngọn lửa.', 'Something here catches fire easily; keep it away from every flame.'), figure: { svg: svgWrap(136, sign(200, 70, 1, 'flammable')), alt: q('Biển tam giác vàng hình ngọn lửa.', 'A yellow triangle with a flame.') } },
          { id: 'p6is-r5', front: q('Thuỷ tinh vỡ hay hoá chất đổ: con làm gì đầu tiên?', 'Broken glass or a spill: what do you do first?'), back: q('Đứng xa chỗ đó và báo thầy cô. Thầy cô sẽ dọn.', 'Keep clear and tell the teacher, who will clean it up.'), figure: { svg: picTell(), alt: q('Một bạn gọi thầy cô vì có mảnh vỡ.', 'A child calls the teacher because of broken glass.') } },
          { id: 'p6is-r6', front: q('Xong giờ thực hành, con làm gì trước khi ra khỏi phòng?', 'What do you do before leaving the lab?'), back: q('Dọn chỗ của mình, bỏ rác đúng nơi thầy cô chỉ, rồi rửa tay thật sạch với xà phòng.', 'Tidy your place, put waste where the teacher says, then wash your hands with soap.'), figure: { svg: picRinse(), alt: q('Rửa tay dưới vòi nước.', 'Washing hands under a tap.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
