/* b6-biodiversity — Đa dạng sinh học
 * (KHTN 6, Chương VII Bài 38, Kết nối tri thức; trang 135–138).
 * Đối chiếu CT GDPT 2018 môn KHTN 6.
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * Facts checked on 2026-12-25 (the numbers of the explore step are at the top of widgets.js):
 * - Direct causes of loss, largest first: changed use of land and sea, taking plants and animals, climate change, pollution, invading species
 *   (https://www.ipbes.net/news/Media-Release-Global-Assessment).
 * - Planted forests, most of all intensively managed ones, usually hold fewer species than natural forest
 *   (https://pmc.ncbi.nlm.nih.gov/articles/PMC6979682).
 * - Mangroves weaken waves and surge, hold soil and shelter young fish and shrimp; they do not stop a storm
 *   (https://www.floridamuseum.ufl.edu/southflorida/habitats/mangroves/importance-mangroves/).
 * - Human food harms wild animals (https://www.nps.gov/articles/feeding-wildlife.htm); pet turtles must not be set free in nature, they can
 *   spread diseases (https://www.nps.gov/articles/000/turtles-in-trouble.htm).
 * - The numbers of p2, p3 and a2 are made up and the prompts say so ("giả sử").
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
  function windLines(x, y, w, n) { var s = ''; for (var i = 0; i < n; i++) s += curve('M ' + r1(x + (i % 2) * 6) + ' ' + r1(y + i * 14) + ' q ' + r1(w * 0.25) + ' -8 ' + r1(w * 0.5) + ' 0 q ' + r1(w * 0.25) + ' 8 ' + r1(w * 0.5) + ' 0', '#38bdf8', 3); return s; }
  /* Foot of the trunk at x, y. */
  function tree(x, y, k, fruit) {
    return box(x - 6 * k, y - 44 * k, 12 * k, 44 * k, '#92400e', LINE, 2) + dot(x - 20 * k, y - 58 * k, 22 * k, '#4ade80', GREEN, 2) + dot(x + 20 * k, y - 58 * k, 22 * k, '#4ade80', GREEN, 2) + dot(x, y - 74 * k, 25 * k, '#4ade80', GREEN, 2) + (fruit ? dot(x - 22 * k, y - 56 * k, 5 * k, RED) + dot(x + 6 * k, y - 80 * k, 5 * k, RED) + dot(x + 24 * k, y - 54 * k, 5 * k, RED) : '');
  }
  function rays(x, y, a, b, n, col) { var d = ''; for (var i = 0; i < n; i++) { var t = i * 2 * Math.PI / n; d += 'M ' + r1(x + a * Math.cos(t)) + ' ' + r1(y + a * Math.sin(t)) + ' L ' + r1(x + b * Math.cos(t)) + ' ' + r1(y + b * Math.sin(t)) + ' '; } return curve(d, col || '#f59e0b', 3); }
  function sun(x, y, r) { return rays(x, y, r * 1.3, r * 1.75, 8) + dot(x, y, r, '#fde047', '#d97706', 2); }
  function card(x, y, w, h, cls) { return '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>'; }
  function leafAt(x, y, k, turn, col) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') rotate(' + (turn || 0) + ') scale(' + k + ')">' + blob('M 0 0 Q 12 -14 32 0 Q 12 14 0 0 Z', col || '#4ade80', GREEN, 2) + curve('M 0 0 L 24 0', GREEN, 1.5) + '</g>'; }
  function pine(x, y, k) { var p = at(x, y, k); return box(x - 3 * k, y - 12 * k, 6 * k, 12 * k, '#92400e') + blob('M ' + p(0, -58) + ' L ' + p(17, -30) + ' L ' + p(9, -30) + ' L ' + p(21, -10) + ' L ' + p(-21, -10) + ' L ' + p(-9, -30) + ' L ' + p(-17, -30) + ' Z', '#15803d', '#14532d', 1.5); }
  function daisy(x, y, k, col) { var s = seg(x, y, x, y - 26 * k, GREEN, 3 * k) + leafAt(x, y - 8 * k, 0.4 * k, -25), i; for (i = 0; i < 6; i++) s += dot(x + 8 * k * Math.cos(i * Math.PI / 3), y - 32 * k + 8 * k * Math.sin(i * Math.PI / 3), 5 * k, col || '#ffffff', '#64748b', 1); return s + dot(x, y - 32 * k, 5 * k, '#facc15', '#a16207', 1); }
  function mushroom(x, y, k) { var p = at(x, y, k); return blob('M ' + p(-5, 0) + ' L ' + p(-4, -16) + ' L ' + p(4, -16) + ' L ' + p(5, 0) + ' Z', '#fef3c7', LINE, 1.5) + blob('M ' + p(-17, -14) + ' Q ' + p(0, -42) + ' ' + p(17, -14) + ' Z', '#b45309', '#78350f', 1.5); }
  function fern(x, y, k) { var d = 'M ' + r1(x) + ' ' + r1(y) + ' L ' + r1(x) + ' ' + r1(y - 40 * k), i, w; for (i = 1; i < 6; i++) { w = (18 - i * 2.4) * k; d += ' M ' + r1(x - w) + ' ' + r1(y - (i * 7 + 5) * k) + ' L ' + r1(x) + ' ' + r1(y - i * 7 * k) + ' L ' + r1(x + w) + ' ' + r1(y - (i * 7 + 5) * k); } return curve(d, '#0f766e', 3 * k); }
  function butterfly(x, y, k) { return oval(x - 9 * k, y - 6 * k, 9 * k, 8 * k, '#f472b6', '#9d174d', 1.5) + oval(x + 9 * k, y - 6 * k, 9 * k, 8 * k, '#f472b6', '#9d174d', 1.5) + oval(x - 7 * k, y + 7 * k, 6 * k, 6 * k, '#fbcfe8', '#9d174d', 1.5) + oval(x + 7 * k, y + 7 * k, 6 * k, 6 * k, '#fbcfe8', '#9d174d', 1.5) + seg(x, y - 12 * k, x, y + 12 * k, INK, 3 * k); }
  /* A bird facing right, body middle at x, y. */
  function bird(x, y, k, col) { var p = at(x, y, k); return seg(x - 2 * k, y + 10 * k, x - 2 * k, y + 19 * k, '#b45309', 2) + seg(x + 5 * k, y + 10 * k, x + 5 * k, y + 19 * k, '#b45309', 2) + blob('M ' + p(-16, 0) + ' L ' + p(-34, 5) + ' L ' + p(-31, -5) + ' Z', col || '#60a5fa', LINE, 1.5) + oval(x, y, 18 * k, 11 * k, col || '#60a5fa', LINE, 1.5) + dot(x + 16 * k, y - 10 * k, 8 * k, col || '#60a5fa', LINE, 1.5) + blob('M ' + p(23, -13) + ' L ' + p(32, -9) + ' L ' + p(23, -6) + ' Z', '#f59e0b', LINE, 1) + dot(x + 18 * k, y - 12 * k, 1.7 * k, INK) + curve('M ' + p(-10, -3) + ' Q ' + p(0, 9) + ' ' + p(9, 0), LINE, 1.5); }
  function snail(x, y, k) { var p = at(x, y, k); return blob('M ' + p(-22, 0) + ' Q ' + p(0, -9) + ' ' + p(14, -6) + ' Q ' + p(16, -20) + ' ' + p(23, -18) + ' Q ' + p(28, -6) + ' ' + p(20, 0) + ' Z', '#fcd9a0', LINE, 1.5) + dot(x - 3 * k, y - 13 * k, 12 * k, '#b45309', '#78350f', 1.5) + curve('M ' + p(-3, -13) + ' q ' + r1(5 * k) + ' -6 ' + r1(6 * k) + ' 1 q 0 ' + r1(8 * k) + ' ' + r1(-9 * k) + ' ' + r1(6 * k), '#fde68a', 1.8) + curve('M ' + p(20, -18) + ' L ' + p(18, -26) + ' M ' + p(24, -17) + ' L ' + p(28, -25), LINE, 1.5); }
  function fish(x, y, k, col) { return blob('M ' + r1(x - 16 * k) + ' ' + r1(y) + ' L ' + r1(x - 32 * k) + ' ' + r1(y - 11 * k) + ' V ' + r1(y + 11 * k) + ' Z', col || '#fb923c', LINE, 1.5) + oval(x, y, 21 * k, 11 * k, col || '#fb923c', LINE, 1.5) + dot(x + 12 * k, y - 3 * k, 2 * k, INK); }
  function lotus(x, y, k) { var p = at(x, y, k); return seg(x, y, x, y + (k > 0.9 ? 116 : 40) * k, GREEN, 3) + oval(x - 18 * k, y + 8 * k, 18 * k, 5 * k, '#4ade80', GREEN, 1.5) + blob('M ' + p(-16, -12) + ' Q ' + p(-14, 4) + ' ' + p(0, 4) + ' Q ' + p(14, 4) + ' ' + p(16, -12) + ' Q ' + p(8, -10) + ' ' + p(6, -4) + ' Q ' + p(6, -16) + ' ' + p(0, -22) + ' Q ' + p(-6, -16) + ' ' + p(-6, -4) + ' Q ' + p(-8, -10) + ' ' + p(-16, -12) + ' Z', '#f9a8d4', '#9d174d', 1.5); }
  function bee(x, y, k) { return oval(x - 5 * k, y - 13 * k, 7 * k, 11 * k, '#e0f2fe', '#64748b', 1.5) + oval(x + 6 * k, y - 13 * k, 7 * k, 11 * k, '#e0f2fe', '#64748b', 1.5) + oval(x, y, 17 * k, 10 * k, '#facc15', INK, 1.5) + seg(x - 5 * k, y - 8 * k, x - 5 * k, y + 8 * k, INK, 4 * k) + seg(x + 4 * k, y - 8 * k, x + 4 * k, y + 8 * k, INK, 4 * k) + dot(x + 16 * k, y, 6 * k, INK) + curve('M ' + r1(x + 19 * k) + ' ' + r1(y - 5 * k) + ' L ' + r1(x + 25 * k) + ' ' + r1(y - 13 * k), INK, 1.5); }
  function grub(x, y, k) { var s = '', i; for (i = 0; i < 5; i++) s += seg(x + (i * 13 - 30) * k, y + 6 * k, x + (i * 13 - 30) * k, y + 14 * k, '#3f6212', 2.5) + dot(x + (i * 13 - 30) * k, y - (i % 2) * 4 * k, 10 * k, '#a3e635', '#3f6212', 1.5); return s + dot(x + 34 * k, y - 4 * k, 10 * k, '#facc15', '#3f6212', 1.5) + dot(x + 37 * k, y - 6 * k, 2 * k, INK); }
  function cactus(x, y, k) { var p = at(x, y, k); return curve('M ' + p(0, 0) + ' L ' + p(0, -56) + ' M ' + p(0, -20) + ' Q ' + p(-18, -20) + ' ' + p(-18, -40) + ' M ' + p(0, -14) + ' Q ' + p(18, -14) + ' ' + p(18, -34), '#15803d', 10 * k); }
  function lizard(x, y, k) { var p = at(x, y, k); return curve('M ' + p(-16, 0) + ' Q ' + p(-34, 10) + ' ' + p(-46, 0), '#a16207', 4 * k) + curve('M ' + p(-10, 2) + ' L ' + p(-16, 12) + ' M ' + p(10, 2) + ' L ' + p(16, 12), '#a16207', 3.5 * k) + oval(x, y, 18 * k, 6 * k, '#d6a54a', '#78350f', 1.5) + oval(x + 23 * k, y - 3 * k, 9 * k, 6 * k, '#d6a54a', '#78350f', 1.5) + dot(x + 26 * k, y - 5 * k, 1.6 * k, INK); }
  function stump(x, y, k) { return blob('M ' + r1(x - 14 * k) + ' ' + r1(y - 20 * k) + ' L ' + r1(x - 19 * k) + ' ' + r1(y) + ' H ' + r1(x + 19 * k) + ' L ' + r1(x + 14 * k) + ' ' + r1(y - 20 * k) + ' Z', '#92400e', '#78350f', 1.5) + oval(x, y - 20 * k, 14 * k, 5 * k, '#fcd9a0', '#78350f', 1.5) + oval(x, y - 20 * k, 7 * k, 2.4 * k, 'none', '#b45309', 1.2); }
  function rain(x, y, n, k) { var d = '', i; for (i = 0; i < n; i++) d += 'M ' + r1(x + i * 20 * k) + ' ' + r1(y + (i % 2) * 10 * k) + ' l ' + r1(-4 * k) + ' ' + r1(12 * k) + ' '; return curve(d, '#0284c7', 2.5); }
  function cloud(x, y, k) { return dot(x - 18 * k, y, 12 * k, '#cbd5e1') + dot(x, y - 7 * k, 16 * k, '#cbd5e1') + dot(x + 19 * k, y, 12 * k, '#cbd5e1') + box(x - 20 * k, y - 2 * k, 40 * k, 14 * k, '#cbd5e1', null, 6); }
  /* A sitting leaf monkey: dark body, pale trousers, long tail; the seat is at x, y. */
  function langur(x, y, k) { var p = at(x, y, k); return curve('M ' + p(10, -4) + ' Q ' + p(28, 14) + ' ' + p(18, 42), '#1f2937', 5 * k) + oval(x, y - 20 * k, 14 * k, 20 * k, '#1f2937', INK, 1.5) + oval(x - 4 * k, y - 4 * k, 13 * k, 7 * k, '#f8fafc', INK, 1.5) + curve('M ' + p(-8, -28) + ' Q ' + p(-24, -24) + ' ' + p(-24, -36), '#1f2937', 5 * k) + dot(x - 2 * k, y - 46 * k, 11 * k, '#1f2937', INK, 1.5) + oval(x - 4 * k, y - 44 * k, 7 * k, 6 * k, '#cbd5e1') + dot(x - 7 * k, y - 46 * k, 1.6 * k, INK) + dot(x - 1 * k, y - 46 * k, 1.6 * k, INK) + blob('M ' + p(-6, -56) + ' L ' + p(-1, -66) + ' L ' + p(4, -56) + ' Z', '#1f2937'); }
  function turtle(x, y, k) { var p = at(x, y, k); return oval(x + 24 * k, y - 4 * k, 8 * k, 6 * k, '#84cc16', '#3f6212', 1.5) + dot(x + 27 * k, y - 6 * k, 1.6 * k, INK) + oval(x - 11 * k, y + 5 * k, 6 * k, 5 * k, '#84cc16', '#3f6212', 1.5) + oval(x + 12 * k, y + 5 * k, 6 * k, 5 * k, '#84cc16', '#3f6212', 1.5) + blob('M ' + p(-21, 3) + ' Q ' + p(-18, -22) + ' ' + p(0, -22) + ' Q ' + p(18, -22) + ' ' + p(21, 3) + ' Z', '#4d7c0f', '#365314', 2) + curve('M ' + p(-7, -20) + ' L ' + p(-9, 2) + ' M ' + p(7, -20) + ' L ' + p(9, 2) + ' M ' + p(-17, -9) + ' H ' + r1(x + 17 * k), '#bef264', 1.6); }
  function mangrove(x, y, k) { var p = at(x, y, k); return curve('M ' + p(0, -30) + ' Q ' + p(-14, -22) + ' ' + p(-18, 0) + ' M ' + p(0, -26) + ' Q ' + p(-7, -16) + ' ' + p(-8, 0) + ' M ' + p(0, -30) + ' Q ' + p(14, -22) + ' ' + p(18, 0) + ' M ' + p(0, -26) + ' Q ' + p(7, -16) + ' ' + p(8, 0) + ' M ' + p(0, 0) + ' L ' + p(0, -46), '#78350f', 3.5 * k) + oval(x, y - 58 * k, 22 * k, 16 * k, '#22c55e', GREEN, 2); }
  function wave(x, y, w, h, n) { var d = 'M ' + r1(x) + ' ' + r1(y), i, s = w / n; for (i = 0; i < n; i++) d += ' q ' + r1(s / 4) + ' ' + r1(-h) + ' ' + r1(s / 2) + ' 0 q ' + r1(s / 4) + ' ' + r1(h) + ' ' + r1(s / 2) + ' 0'; return d; }
  function person(x, y, k, col) { return dot(x, y - 50 * k, 9 * k, '#fcd9b6', LINE, 1.5) + box(x - 9 * k, y - 41 * k, 18 * k, 22 * k, col || '#60a5fa', LINE, 4) + seg(x - 5 * k, y - 18 * k, x - 5 * k, y, LINE, 5 * k) + seg(x + 5 * k, y - 18 * k, x + 5 * k, y, LINE, 5 * k); }
  function palm(x, y, k) { var p = at(x, y, k); return curve('M ' + p(0, 0) + ' Q ' + p(4, -30) + ' ' + p(0, -56), '#92400e', 5 * k) + leafAt(x, y - 56 * k, 0.9 * k, -20, '#16a34a') + leafAt(x, y - 56 * k, 0.9 * k, 25, '#16a34a') + leafAt(x, y - 56 * k, 0.9 * k, 200, '#16a34a') + leafAt(x, y - 56 * k, 0.9 * k, 155, '#16a34a') + leafAt(x, y - 56 * k, 0.8 * k, -90, '#16a34a'); }
  function panel(x, y, w, h, fill) { return box(x, y, w, h, fill, '#94a3b8', 10); }
  function sahara(x, y) { return panel(x, y, 188, 124, '#fef9c3') + blob('M ' + (x + 2) + ' ' + (y + 96) + ' Q ' + (x + 50) + ' ' + (y + 58) + ' ' + (x + 104) + ' ' + (y + 90) + ' Q ' + (x + 146) + ' ' + (y + 70) + ' ' + (x + 186) + ' ' + (y + 92) + ' V ' + (y + 114) + ' Q ' + (x + 186) + ' ' + (y + 122) + ' ' + (x + 178) + ' ' + (y + 122) + ' H ' + (x + 10) + ' Q ' + (x + 2) + ' ' + (y + 122) + ' ' + (x + 2) + ' ' + (y + 114) + ' Z', '#fbbf24', '#d97706', 2) + sun(x + 150, y + 30, 13); }
  function jungle(x, y) {
    return panel(x, y, 188, 124, '#dcfce7') + cloud(x + 60, y + 22, 0.9) + cloud(x + 136, y + 20, 0.8) + rain(x + 34, y + 36, 7, 1) + tree(x + 44, y + 116, 0.74) + tree(x + 146, y + 116, 0.8, true) + palm(x + 96, y + 116, 1) + fern(x + 72, y + 116, 0.7) + fern(x + 118, y + 116, 0.7) + daisy(x + 18, y + 117, 0.6, '#f9a8d4') + daisy(x + 174, y + 117, 0.6, '#fde047');
  }
  function picHook() { return svgWrap(204, sahara(8, 8) + jungle(204, 8) + T(102, 160, 'Hoang mạc', 'Desert') + T(298, 160, 'Rừng mưa', 'Rainforest')); }

  /* One living thing; the figure is counted by its tests through data-sp. */
  function one(sp, x, y) {
    var d = { pine: function () { return pine(x, y + 16, 0.58); }, daisy: function () { return daisy(x, y + 17, 0.86); }, butterfly: function () { return butterfly(x, y, 0.85); }, mushroom: function () { return mushroom(x, y + 14, 0.9); }, fern: function () { return fern(x, y + 17, 0.86); }, bird: function () { return bird(x - 1, y, 0.62); }, snail: function () { return snail(x, y + 12, 0.8); }, fish: function () { return fish(x, y, 0.85); }, lotus: function () { return lotus(x, y, 0.95); } }[sp];
    return '<g class="ind" data-sp="' + sp + '">' + d() + '</g>';
  }
  function zone(cls, x, y, cols, rows, list) {
    var s = '<g class="' + cls + '">' + panel(x, y, 188, rows * 42 + 12, '#f7fee7');
    list.forEach(function (sp, i) { s += one(sp, x + 94 + (i % cols - (cols - 1) / 2) * 176 / cols, y + 27 + Math.floor(i / cols) * 42); });
    return s + '</g>';
  }
  function mix(a, n) { var o = []; for (var i = 0; i < n; i++) o.push(a[i % a.length]); return o; }
  function picPond() {
    var s = box(8, 40, 384, 128, '#bae6fd', '#0284c7', 14);
    [[70, 44], [206, 44], [340, 44]].forEach(function (p) { s += one('lotus', p[0], p[1]); });
    [[120, 88], [262, 82], [160, 124], [310, 122]].forEach(function (p) { s += one('fish', p[0], p[1]); });
    [[60, 146], [236, 146]].forEach(function (p) { s += one('snail', p[0], p[1]); });
    return svgWrap(178, s);
  }
  function picTwoZones() { return svgWrap(204, zone('z1', 8, 8, 4, 3, mix(['pine', 'daisy'], 12)) + zone('z2', 204, 8, 4, 3, ['pine', 'bird', 'mushroom', 'daisy', 'butterfly', 'fern', 'daisy', 'pine', 'mushroom', 'fern', 'bird', 'butterfly']) + T(102, 170, '2 loài', '2 species') + T(298, 170, '6 loài', '6 species')); }
  function picCount() { return svgWrap(246, zone('zA', 8, 8, 4, 4, mix(['daisy', 'pine', 'pine', 'daisy'], 16)) + zone('zB', 204, 8, 4, 4, ['fern', 'snail', 'daisy', 'mushroom', 'butterfly', 'daisy', 'fern', 'snail', 'mushroom', 'butterfly']) + T(102, 212, 'Khu A', 'Area A') + T(298, 212, 'Khu B', 'Area B')); }
  function picPlaces() {
    var s = panel(8, 8, 124, 112, '#dcfce7') + tree(46, 112, 0.9) + pine(98, 112, 1.1);
    s += panel(138, 8, 124, 112, '#bae6fd') + fish(186, 42, 1) + fish(222, 76, 0.8, '#facc15') + curve('M 160 116 V 86 M 160 100 L 150 88 M 160 98 L 170 88 M 240 116 V 96 M 240 106 L 232 98 M 240 104 L 249 94', '#e11d48', 5);
    s += panel(268, 8, 124, 112, '#fef9c3') + box(270, 100, 120, 18, '#fbbf24', null, 6) + cactus(300, 104, 1) + lizard(354, 98, 0.8) + sun(362, 36, 9);
    return svgWrap(182, s + T(68, 146, 'Rừng', 'Forest') + T(200, 146, 'Biển', 'Sea') + T(326, 146, 'Hoang mạc', 'Desert'));
  }
  function picBee() { return svgWrap(166, floor(154) + daisy(78, 153, 2.2, '#f9a8d4') + bee(118, 52, 1.1) + arrow(176, 84, 228, 84) + curve('M 310 20 Q 306 36 310 52', '#78350f', 5) + leafAt(312, 32, 1.2, -20) + dot(310, 88, 36, '#ef4444', '#991b1b', 2.5) + oval(298, 72, 6, 9, '#fecaca')); }
  function litter(x, y, n, k) { var s = '', i; for (i = 0; i < n; i++) s += leafAt(x + (i * 37 % 90) * k, y - (i * 23 % 17), 0.7 * k, i * 50 % 180 - 90, ['#d97706', '#b45309', '#eab308'][i % 3]); return s; }
  function picRot() { return svgWrap(150, box(8, 108, 384, 34, '#a16207', '#78350f', 6) + litter(24, 104, 7, 0.9) + arrow(128, 78, 164, 78) + mushroom(196, 108, 1.4) + mushroom(230, 108, 1) + arrow(262, 78, 298, 78) + seg(344, 108, 344, 56, GREEN, 5) + leafAt(344, 74, 1, -30) + leafAt(344, 86, 1, 210) + leafAt(344, 60, 1, -60)); }
  function picNeed() {
    var s = blob('M 24 72 Q 26 112 68 112 Q 110 112 112 72 Z', '#dbeafe', '#1d4ed8') + blob('M 28 72 Q 68 28 108 72 Z', '#ffffff', LINE, 2) + curve('M 50 62 l 5 -3 M 64 56 l 5 2 M 80 60 l 5 -2 M 60 66 l 5 1 M 74 66 l 5 -2 M 92 66 l 4 1', '#94a3b8', 2);
    s += box(150, 62, 100, 12, '#d97706', '#78350f', 3) + box(158, 74, 10, 38, '#b45309') + box(232, 74, 10, 38, '#b45309');
    s += box(302, 52, 54, 60, '#bbf7d0', GREEN, 8) + box(310, 38, 38, 14, '#f8fafc', LINE, 3) + leafAt(314, 84, 0.95, -20);
    return svgWrap(174, s + T(68, 138, 'Cơm', 'Rice') + T(200, 138, 'Đồ gỗ', 'Wood') + T(329, 138, 'Thuốc', 'Medicine'));
  }
  function picSlope() { return svgWrap(166, blob('M 8 158 L 8 60 Q 130 70 268 146 L 392 146 L 392 158 Z', '#a16207', '#78350f', 2) + tree(48, 64, 0.62) + tree(116, 80, 0.62) + tree(184, 106, 0.6) + pine(82, 72, 0.8) + pine(152, 94, 0.8) + pine(222, 124, 0.7) + cloud(300, 26, 1.1) + rain(270, 48, 5, 1.1) + box(276, 132, 114, 14, '#38bdf8', '#0284c7', 4)); }
  function picHarm() {
    var s = stump(48, 112, 1.2) + stump(100, 112, 0.9) + blob('M 34 44 L 104 58 L 102 68 L 32 54 Z', '#cbd5e1', LINE, 2) + dot(110, 64, 9, '#ef4444', LINE, 2);
    s += curve('M 158 108 Q 200 60 242 108', '#64748b', 5) + curve('M 158 108 l 8 -16 l 8 6 l 8 -16 l 9 6 l 9 -14 l 9 14 l 9 -6 l 8 16 l 8 -6 l 8 16', '#64748b', 3) + seg(150, 112, 250, 112, LINE, 5);
    s += box(284, 40, 60, 26, '#94a3b8', LINE, 4) + blob('M 344 44 Q 366 48 366 84 L 354 84 Q 354 62 344 62 Z', '#78350f') + box(282, 88, 108, 26, '#92400e', '#78350f', 6);
    return svgWrap(176, s + T(68, 140, 'Chặt phá', 'Logging') + T(200, 140, 'Săn bắt', 'Hunting') + T(332, 140, 'Ô nhiễm', 'Pollution'));
  }
  function picDry() { return svgWrap(158, floor(142) + curve('M 62 142 V 64 M 62 96 L 38 72 M 62 84 L 88 60', '#57534e', 8) + flame(62, 142, 1.3) + flame(104, 142, 1) + pine(142, 142, 1.2) + flame(142, 142, 0.8) + sun(326, 38, 18) + box(212, 104, 176, 46, '#d6a54a', '#78350f', 4) + curve('M 236 106 l 8 16 l -10 12 l 6 14 M 244 122 l 24 6 l 12 -20 M 268 128 l 4 20 M 268 128 l 30 8 l 10 -30 M 298 136 l 4 12 M 298 136 l 34 -6 l 8 -24 M 332 130 l 8 18 M 332 130 l 28 6 l 26 -8 M 360 136 l -6 12', '#78350f', 2.5) + curve('M 256 104 q 4 -22 -10 -36 M 254 84 l 14 -10', '#a8a29e', 4)); }
  function noSign(x, y, r, inner) { return dot(x, y, r, '#ffffff') + inner + dot(x, y, r, 'none', RED, 6) + seg(x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, RED, 6); }
  function axe(x, y, k) { var p = at(x, y, k); return curve('M ' + p(-14, 18) + ' L ' + p(8, -14), '#b45309', 5 * k) + blob('M ' + p(2, -18) + ' L ' + p(20, -12) + ' L ' + p(22, 4) + ' L ' + p(8, -4) + ' Z', '#94a3b8', LINE, 1.5); }
  function sling(x, y, k) { var p = at(x, y, k); return curve('M ' + p(0, 20) + ' V ' + r1(y) + ' M ' + p(0, 0) + ' L ' + p(-12, -16) + ' M ' + p(0, 0) + ' L ' + p(12, -16), '#92400e', 5 * k) + curve('M ' + p(-12, -16) + ' Q ' + p(0, 4) + ' ' + p(12, -16), '#475569', 2); }
  function picPark() { return svgWrap(166, floor(154) + '<g data-protect="park">' + tree(46, 154, 1) + tree(112, 154, 1.2, true) + pine(158, 154, 1.4) + '</g>' + seg(252, 100, 252, 154, '#92400e', 7) + seg(340, 100, 340, 154, '#92400e', 7) + noSign(252, 62, 38, axe(252, 62, 1)) + noSign(340, 62, 38, sling(340, 62, 1.1))); }
  function picReplant() {
    var s = floor(130) + '<g data-protect="forest">' + person(40, 130, 0.9) + seg(62, 130, 62, 104, '#92400e', 4) + pine(98, 130, 0.7) + daisy(128, 130, 0.8) + tree(160, 130, 0.6) + '</g>';
    s += '<g data-protect="ban">' + noSign(310, 72, 48, turtle(306, 78, 1.1)) + '</g>';
    return svgWrap(192, s + T(108, 158, 'Trồng rừng', 'Replant') + T(300, 158, 'Không mua bán', 'No trade'));
  }
  function picMap() {
    var s = one('pine', 36, 40) + one('bird', 74, 42) + one('snail', 114, 42) + bee(44, 114, 0.9) + dot(100, 112, 16, '#ef4444', '#991b1b', 2) + arrow(66, 114, 80, 114) + '<g transform="translate(20 152) scale(0.7)">' + tree(26, 78, 0.9) + pine(80, 78, 1.2) + '</g>';
    return svgWrap(232, s + T(156, 42, 'Nhiều loài', 'Many species', { anchor: 'start' }) + T(156, 112, 'Loài cần nhau', 'They need others', { anchor: 'start' }) + T(156, 184, 'Giữ nơi sống', 'Keep habitats', { anchor: 'start' }));
  }
  /* Question figures */
  function picNoRot() {
    var s = panel(8, 8, 188, 128, '#f7fee7') + panel(204, 8, 188, 128, '#f7fee7') + box(10, 108, 184, 26, '#a16207', null, 6) + box(206, 108, 184, 26, '#a16207', null, 6);
    s += tree(54, 108, 0.95) + litter(84, 104, 4, 0.8) + mushroom(156, 108, 1) + mushroom(180, 108, 0.7) + tree(250, 108, 0.95) + litter(280, 104, 4, 0.8);
    return svgWrap(200, s + T(346, 74, '?') + T(102, 164, 'Có nấm', 'With fungi') + T(298, 164, 'Không có nấm', 'No fungi'));
  }
  function picBush() { return svgWrap(150, leafAt(24, 92, 1.7, -50) + leafAt(38, 98, 1.9, -20) + leafAt(26, 98, 1.6, -85) + seg(28, 132, 28, 92, '#92400e', 6) + arrow(112, 84, 144, 84) + grub(196, 90, 0.95) + arrow(246, 84, 278, 84) + bird(330, 82, 1.35)); }
  var REGIONS = [[2100, 26, 50, 900], [60, 27, 80, 40], [1800, 29, 45, 850]];
  function picTable() {
    var s = '', rows = [['Mưa (mm)', 'Rain (mm)'], ['Nhiệt độ (°C)', 'Mean temp. (°C)'], ['Rộng (km²)', 'Area (km²)'], ['Số loài cây', 'Plant species']];
    ['A', 'B', 'C'].forEach(function (n, i) { s += T(228 + i * 66, 30, n); });
    rows.forEach(function (r, j) {
      s += seg(10, 42 + j * 60, 390, 42 + j * 60, '#94a3b8', 2) + T(12, 68 + j * 60, r[0], r[1], { anchor: 'start' });
      REGIONS.forEach(function (v, i) { s += T(228 + i * 66, 80 + j * 60, String(v[j])); });
    });
    return svgWrap(286, s);
  }
  function picLost() {
    var s = '', i;
    for (i = 0; i < 10; i++) { var x = 46 + (i % 5) * 77, y = 8 + Math.floor(i / 5) * 76, storm = i === 2 || i === 5 || i === 9; s += panel(x - 36, y, 72, 68, '#f7fee7') + '<g class="' + (storm ? 'storm' : 'cut') + '">' + (storm ? seg(x - 22, y + 58, x + 4, y + 44, '#92400e', 7) + oval(x + 14, y + 40, 16, 13, '#4ade80', GREEN) + windLines(x - 26, y + 14, 34, 2) : stump(x - 12, y + 58, 0.8) + stump(x + 17, y + 58, 0.6) + axe(x + 6, y + 24, 0.7)) + '</g>'; }
    s += seg(40, 196, 56, 186, '#92400e', 6) + oval(64, 181, 13, 10, '#4ade80', GREEN) + T(88, 184, 'Do bão', 'Storm', { anchor: 'start' }) + stump(238, 194, 0.9) + T(262, 184, 'Do người', 'People', { anchor: 'start' });
    return svgWrap(220, s);
  }
  function picPollen() { return svgWrap(170, floor(158) + daisy(56, 158, 2, '#fbcfe8') + bee(100, 66, 1) + arrow(130, 98, 164, 98) + tree(216, 158, 1.2, true) + arrow(268, 98, 302, 98) + bird(342, 128, 1.1, '#4ade80') + dot(378, 100, 6, RED)); }
  function picForests() {
    var s = panel(8, 8, 188, 146, '#f0fdf4') + panel(204, 8, 188, 146, '#f0fdf4'), i;
    s += tree(58, 146, 1.1, true) + pine(100, 146, 1.6) + tree(140, 146, 0.75) + pine(172, 146, 0.8) + dot(58, 126, 4, INK) + fern(120, 148, 0.7) + mushroom(80, 148, 0.7) + daisy(24, 148, 0.8, '#f9a8d4') + bird(150, 30, 0.6) + butterfly(112, 34, 0.6);
    for (i = 0; i < 4; i++) s += pine(231 + i * 45, 146, 1.05);
    return svgWrap(216, s + T(102, 182, 'Rừng cũ', 'Old forest') + T(298, 182, 'Rừng mới', 'New forest'));
  }
  function picLangur() { return svgWrap(176, blob('M 8 168 L 8 34 L 60 22 L 92 58 L 118 168 Z', '#cbd5e1', LINE, 2) + curve('M 30 60 L 48 88 M 66 60 L 58 104', '#64748b', 2) + tree(210, 168, 1.6) + curve('M 214 104 Q 262 96 330 102', '#92400e', 8) + langur(290, 98, 1.05) + leafAt(262, 60, 0.8, 160) + leafAt(330, 100, 1, -30) + leafAt(334, 104, 1, 20) + pine(362, 168, 1.1)); }
  function four(fs) { var s = ''; fs.forEach(function (f, i) { var x = i % 2 ? 204 : 8, y = i > 1 ? 122 : 8; s += card(x, y, 188, 106, 'way') + T(x + 20, y + 28, 'ABCD'.charAt(i)) + f(x + 94, y + 98); }); return svgWrap(236, s); }
  function orchid(x, y, k) { var p = at(x, y, k); return curve('M ' + p(0, 0) + ' Q ' + p(2, -40) + ' ' + p(26, -56), GREEN, 3) + leafAt(x, y, 0.9 * k, -30) + leafAt(x, y, 0.9 * k, 210) + dot(x + 26 * k, y - 56 * k, 8 * k, '#c084fc', '#6b21a8', 1.5) + dot(x + 12 * k, y - 48 * k, 8 * k, '#c084fc', '#6b21a8', 1.5) + dot(x + 3 * k, y - 32 * k, 7 * k, '#c084fc', '#6b21a8', 1.5); }
  function picVisit() {
    return four([
      function (x, y) { return person(x - 28, y, 1.1) + box(x - 24, y - 60, 16, 9, INK, null, 2) + blob('M ' + (x - 14) + ' ' + (y - 34) + ' l 18 0 l 4 26 q -13 6 -26 0 Z', '#475569', INK, 1.5) + bird(x + 56, y - 52, 0.7); },
      function (x, y) { return langur(x + 30, y - 38, 0.78) + seg(x - 70, y - 44, x - 40, y - 48, '#60a5fa', 14) + seg(x - 38, y - 49, x - 22, y - 51, '#fcd9b6', 9) + dot(x - 12, y - 56, 9, '#d97706', '#78350f', 1.5) + dot(x - 15, y - 58, 1.6, '#78350f') + dot(x - 9, y - 54, 1.6, '#78350f'); },
      function (x, y) { return blob('M ' + (x - 20) + ' ' + (y - 26) + ' h 40 l -6 26 h -28 Z', '#ea580c', '#7c2d12', 2) + orchid(x, y - 26, 0.95); },
      function (x, y) { return box(x - 60, y - 22, 140, 20, '#7dd3fc', '#0284c7', 6) + turtle(x + 8, y - 42, 1.1) + arrow(x + 58, y - 52, x + 58, y - 28); }
    ]);
  }
  /* Shore lost: 9 px = 1 m */
  function coast(x, lost, trees) {
    var edge = x + 104, now = edge + lost * 9, s = panel(x, 8, 188, 122, '#f0f9ff');
    s += '<rect class="land" x="' + now + '" y="72" width="' + (x + 184 - now) + '" height="54" fill="#d6a54a" stroke="#78350f" stroke-width="2"/>';
    s += blob(wave(x + 4, trees ? 90 : 84, now - x - 4, trees ? 8 : 22, trees ? 5 : 3) + ' V 126 H ' + (x + 4) + ' Z', '#7dd3fc', '#0284c7', 2);
    if (trees) s += mangrove(x + 26, 118, 0.7) + mangrove(x + 60, 118, 0.7);
    return s + '<path class="old" d="M ' + edge + ' 70 V 126" fill="none" stroke="' + RED + '" stroke-width="3" stroke-dasharray="6 5"/>' + T(x + 131, 35, 'mất ' + lost + ' m', 'lost ' + lost + ' m');
  }
  function picCoast() { return svgWrap(192, coast(8, 1, true) + coast(204, 6, false) + T(102, 158, 'Có rừng đước', 'Mangroves') + T(298, 158, 'Không có rừng', 'No trees')); }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'b6-biodiversity',
    version: 2,
    minutes: 30,
    summary: q('Hoang mạc và rừng mưa đều nóng, sao số loài lại khác nhau? Vì sao con người cần giữ gìn nhiều loài?',
      'Deserts and rainforests are both hot, so why do their numbers of species differ? And why do people need many species?'),

    terms: [
      { vi: 'đa dạng sinh học', en: 'biodiversity', note: q('sự phong phú của sinh vật, thấy rõ nhất ở số lượng loài', 'the richness of living things, seen most clearly in the number of species') },
      { vi: 'suy giảm đa dạng sinh học', en: 'biodiversity loss', note: q('số loài ít đi, do thiên tai và do con người', 'there are fewer species, because of natural disasters and of people') },
      { vi: 'khu bảo tồn thiên nhiên', en: 'nature reserve', note: q('nơi được bảo vệ, giống như vườn quốc gia, để các loài sống yên ổn', 'a protected place, like a national park, where species can live in peace') },
      { vi: 'rừng phòng hộ', en: 'protective forest', note: q('rừng được giữ lại để giữ đất, giữ nước và làm giảm thiên tai', 'a forest kept to hold soil and water and to weaken natural disasters') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Đa dạng sinh học', en: 'Biodiversity' }, url: 'https://www.youtube.com/watch?v=xbGfJgE20bE' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Đa dạng sinh học ở các môi trường', en: 'Biodiversity across habitats' }, url: 'https://www.youtube.com/watch?v=Fv-In0jfSYw' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Bảo vệ đa dạng sinh học', en: 'Protecting biodiversity' }, url: 'https://www.youtube.com/watch?v=XU6HMO9yDEM' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('What is biodiversity and why does it matter kids (tiếng Anh)', 'Biodiversity for kids (English)'), url: search('what is biodiversity and why is it important for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Desert vs tropical rainforest biodiversity (tiếng Anh)', 'Habitats & biodiversity (English)'), url: search('desert vs tropical rainforest biodiversity for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Khoa xem phim về hoang mạc rồi nói: “Nơi nào nóng thì cũng ít loài như nhau thôi.”', 'After a film about deserts Khoa says: “All hot places have equally few species.”'),
        figure: { svg: picHook(), alt: q('Bên trái là hoang mạc cát dưới nắng. Bên phải là rừng mưa có mây, mưa và cây cối.', 'Left: a sandy desert in the sun. Right: a rainforest with clouds, rain and trees.') },
        text: q('Hoang mạc và rừng mưa trong hình đều nóng quanh năm.', 'The desert and the rainforest in the picture are both hot all year.'),
        prompt: q('Con đoán xem: nơi nào có nhiều loài cây hơn?', 'Make a guess: which place has more kinds of plants?'),
        options: [
          { text: q('Hai nơi có số loài gần bằng nhau', 'Both have about as many species') },
          { text: q('Rừng mưa có nhiều loài hơn hẳn', 'The rainforest has far more species') },
          { text: q('Hoang mạc có nhiều loài hơn hẳn', 'The desert has far more species') }
        ],
        answer: 1,
        reveal: q('Cùng nóng, nhưng số loài ở rừng mưa gấp nhiều lần hoang mạc. Vì sao? Con tự tìm trong phần khám phá.', 'Both are hot, yet the rainforest has many times more species. Why? Find out for yourself in the explore step.')
      },

      explore: {
        intro: q('Con so lượng mưa và nhiệt độ của hai nơi, rồi đoán nơi nào nhiều loài cây hơn và vì sao. Chỉ lần đoán đầu tiên được tính.', 'Compare the rain and the temperature of two places. Then guess which has more kinds of plants, and why. Only your first guess counts.'),
        widget: 'b6-biodiversity/compare-habitats',
        tasks: [
          { id: 'compare-both', auto: true, text: q('Đoán đúng ngay lần đầu cả hai câu hỏi của 2 cặp.', 'Get both questions right the first time for 2 pairs.') },
          { id: 'spot-water-role', auto: true, text: q('Đoán đúng ngay lần đầu cả hai câu hỏi của đủ 4 cặp.', 'Get both questions right the first time for all 4 pairs.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Đa dạng sinh học là gì?', 'What is biodiversity?'),
            items: [
              { svg: picPond(), alt: q('Một cái ao có 3 cây sen, 4 con cá và 2 con ốc.', 'A pond with 3 lotus plants, 4 fish and 2 snails.'),
                text: q('Ao này có 9 sinh vật, nhưng chỉ có 3 loài: sen, cá và ốc.', 'This pond has 9 living things but only 3 species: lotus, fish and snail.') },
              { svg: picTwoZones(), alt: q('Hai khu, mỗi khu có 12 sinh vật. Khu bên trái có 2 loài, khu bên phải có 6 loài.', 'Two areas with 12 living things each. The left one has 2 species, the right one 6.'),
                text: q('Đa dạng sinh học thấy rõ nhất ở số loài, không phải ở tổng số sinh vật.', 'Biodiversity shows most clearly in the number of species, not in the total number of living things.') },
              { svg: picPlaces(), alt: q('Rừng có cây, biển có cá và san hô, hoang mạc có xương rồng và thằn lằn.', 'A forest with trees, a sea with fish and coral, a desert with a cactus and a lizard.'),
                text: q('Mỗi môi trường sống có những loài riêng của nó.', 'Each habitat has species of its own.') },
              { svg: picBee(), alt: q('Con ong bay tới bông hoa, mũi tên chỉ sang một quả chín.', 'A bee visits a flower; an arrow points to a ripe fruit.'),
                text: q('Các loài cần đến nhau: ong lấy mật và giúp hoa kết quả.', 'Species need each other: a bee takes nectar and helps the flower become a fruit.') },
              { svg: picRot(), alt: q('Lá khô, rồi nấm mọc trên đất, rồi một cây non.', 'Dry leaves, then mushrooms on the soil, then a young plant.'),
                text: q('Nấm và vi khuẩn phân huỷ lá rụng thành chất nuôi cây.', 'Fungi and bacteria break down fallen leaves into food for plants.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b6bd-w1',
              type: 'mcq',
              kind: 'explain',
              figure: { svg: picCount(), alt: q('Hai khu có hoa, cây thông, dương xỉ, ốc, nấm và bướm. Con đếm trong hình nhé.', 'Two areas with flowers, pines, ferns, snails, mushrooms and butterflies. Count them in the picture.') },
              prompt: q('Con đếm sinh vật và đếm loài ở mỗi khu. Khu nào đa dạng sinh học hơn?', 'Count the living things and the species in each area. Which area has more biodiversity?'),
              options: [
                { text: q('Khu B đa dạng hơn', 'Area B has more'), correct: true, feedback: q('Đúng rồi. Con đã đếm loài chứ không đếm con.', 'Right. You counted species, not single plants and animals.') },
                { text: q('Hai khu như nhau', 'Both are the same'), feedback: q('Con đếm lại: mỗi khu có mấy loài khác nhau?', 'Count again: how many different species are in each area?') },
                { text: q('Khu A đa dạng hơn', 'Area A has more'), feedback: q('Khu A đông sinh vật thật. Nhưng ở đó có mấy loài?', 'Area A is crowded. But how many species live there?') }
              ],
              explain: q('Khu A có 16 sinh vật thuộc 2 loài. Khu B chỉ có 10 sinh vật nhưng thuộc 5 loài.', 'Area A has 16 living things of 2 species. Area B has only 10, but of 5 species.')
            }
          },
          {
            type: 'chain',
            title: q('Vì sao phải giữ gìn các loài?', 'Why should we look after species?'),
            items: [
              { svg: picNeed(), alt: q('Bát cơm, chiếc bàn gỗ và lọ thuốc làm từ lá cây.', 'A bowl of rice, a wooden table and a jar of medicine made from leaves.'),
                text: q('Con người lấy thức ăn, gỗ và thuốc từ nhiều loài khác nhau.', 'People get food, wood and medicine from many different species.') },
              { svg: picSlope(), alt: q('Mưa rơi trên sườn dốc có nhiều cây, dòng suối dưới chân dốc vẫn trong.', 'Rain falls on a slope with many trees; the stream below stays clear.'),
                text: q('Rừng giữ đất, giữ nước và làm giảm lũ quét, sạt lở.', 'Forests hold soil and water and weaken flash floods and landslides.') },
              { svg: picDry(), alt: q('Cây cháy trong rừng và mặt đất nứt nẻ vì hạn hán.', 'Trees on fire and ground cracked by drought.'),
                text: q('Cháy rừng, hạn hán có thể làm số loài ở một nơi giảm đi.', 'Forest fires and droughts can lower the number of species in a place.') },
              { svg: picHarm(), alt: q('Gốc cây bị cưa, chiếc bẫy thú và ống xả nước bẩn.', 'Sawn tree stumps, an animal trap and a pipe with dirty water.'),
                text: q('Con người cũng gây hại khi phá rừng, săn bắt và làm ô nhiễm.', 'People do harm too, by clearing forests, hunting and polluting.') },
              { svg: picPark(), alt: q('Khu rừng có hai tấm biển: cấm chặt cây và cấm săn bắn.', 'A forest with two signs: no felling and no hunting.'),
                text: q('Trong vườn quốc gia và khu bảo tồn, không ai được chặt cây, săn thú.', 'In national parks and nature reserves nobody may fell trees or hunt.') },
              { svg: picReplant(), alt: q('Một người trồng nhiều loại cây non; biển cấm mua bán rùa.', 'A person plants different young trees; a sign forbids trading turtles.'),
                text: q('Người ta còn trồng lại rừng và cấm mua bán động vật quý hiếm.', 'People also replant forests and ban the trade in rare animals.') }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Nhiều người tưởng hoang mạc không có sự sống. Thật ra ở đó vẫn có xương rồng, thằn lằn và nhiều loài chịu khô giỏi.', 'Many people think nothing lives in a desert. In fact cacti, lizards and many other species that cope with dry places live there.')
          },
          {
            type: 'check',
            question: {
              id: 'b6bd-w2',
              type: 'mcq',
              kind: 'predict',
              figure: { svg: picNoRot(), alt: q('Hai khu rừng có lá rụng. Khu bên trái có nấm, khu bên phải không có, cạnh đó là dấu hỏi.', 'Two forests with fallen leaves. The left one has mushrooms, the right one has none and a question mark.') },
              prompt: q('Giả sử nấm và vi khuẩn ở khu rừng bên phải biến mất hết. Nhiều năm sau, nơi đó có thể ra sao?', 'Suppose all fungi and bacteria vanish from the forest on the right. What may it be like after many years?'),
              options: [
                { text: q('Lá rụng chất đống, đất nghèo dần', 'Leaves pile up and the soil gets poorer'), correct: true, feedback: q('Đúng rồi. Không còn ai biến lá rụng thành chất nuôi cây.', 'Right. Nothing is left to turn the leaves into plant food.') },
                { text: q('Lá rụng chất đống, đất tốt dần', 'Leaves pile up and the soil gets richer'), feedback: q('Lá còn nguyên thì rễ cây có dùng được không?', 'Can roots use a leaf that is still whole?') },
                { text: q('Lá rụng vẫn mục, đất như trước', 'Leaves still rot and the soil stays as it was'), feedback: q('Con nhớ lại: sinh vật nào làm lá mục?', 'Think back: which living things make leaves rot?') }
              ],
              explain: q('Lá không mục thì chất nuôi cây nằm lại trong lá. Cây lấy dần chất trong đất mà đất không được bù thêm.', 'If leaves do not rot, the plant food stays locked in them. Trees keep taking from the soil and nothing is put back.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Ba hình: cây thông, chim và ốc; ong và quả; một khoảng rừng.', 'Three pictures: a pine, a bird and a snail; a bee and a fruit; a piece of forest.') },
        keyPoints: [
          { svg: picTwoZones(), alt: q('Hai khu cùng 12 sinh vật, một khu 2 loài, một khu 6 loài.', 'Two areas with 12 living things: 2 species and 6 species.'), text: q('Càng nhiều loài, đa dạng sinh học càng cao.', 'The more species, the higher the biodiversity.') },
          { svg: picSlope(), alt: q('Rừng cây trên sườn dốc trong mưa.', 'Trees on a slope in the rain.'), text: q('Nhiều loài giúp con người có thức ăn và bớt thiên tai.', 'Many species give us food and weaken disasters.') },
          { svg: picPark(), alt: q('Rừng có biển cấm chặt cây và cấm săn bắn.', 'A forest with signs against felling and hunting.'), text: q('Giữ nơi sống của các loài là cách bảo vệ tốt.', 'Keeping their habitats is a good way to protect species.') }
        ],
        links: [
          { lesson: 'b6-plants', note: q('Các nhóm thực vật và ích lợi của cây xanh.', 'The groups of plants and what plants do for us.') },
          { lesson: 'b6-animals', note: q('Các nhóm động vật, con có ích và con gây hại.', 'The groups of animals, helpful and harmful ones.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b6bd-p1',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picBush(), alt: q('Lá cây, mũi tên tới con sâu, mũi tên tới con chim.', 'Leaves, an arrow to a caterpillar, an arrow to a bird.') },
            prompt: q('Mũi tên chỉ từ thức ăn đến con vật ăn nó. Bụi cây chết khô hết lá. Con vật nào có thể thiếu ăn?', 'Each arrow goes from the food to the animal that eats it. The bush dries up and loses all its leaves. Which animal may go hungry?'),
            options: [
              { text: q('Cả sâu lẫn chim', 'Both of them'), correct: true, feedback: q('Đúng rồi. Con đã đi hết hai mũi tên.', 'Right. You followed both arrows.') },
              { text: q('Chỉ có con sâu', 'Only the caterpillar'), feedback: q('Con đi tiếp mũi tên thứ hai: nếu ít sâu thì sao?', 'Follow the second arrow: what if there are fewer caterpillars?') },
              { text: q('Chỉ có con chim', 'Only the bird'), feedback: q('Con xem mũi tên đầu tiên: ai ăn lá?', 'Look at the first arrow: who eats the leaves?') },
              { text: q('Không con vật nào', 'Neither of them'), feedback: q('Con vật nào trong hình sống nhờ lá cây?', 'Which animal in the picture lives on leaves?') }
            ],
            explain: q('Hết lá thì sâu đói và ít dần. Ít sâu thì chim cũng khó kiếm ăn.', 'Without leaves the caterpillars starve and dwindle. With fewer caterpillars the bird finds less to eat.')
          },
          {
            id: 'b6bd-p2',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picTable(), alt: q('Bảng ba vùng A, B, C với lượng mưa, nhiệt độ, diện tích và số loài cây.', 'A table of areas A, B and C: rain, temperature, size and number of plant species.') },
            prompt: q('Bảng ghi số đo giả sử của ba vùng trong một năm. Vì sao vùng B có ít loài cây nhất?', 'The table gives made-up yearly figures for three areas. Why does area B have the fewest plant species?'),
            options: [
              { text: q('Vì vùng B ít mưa nhất', 'Because B gets the least rain'), correct: true, feedback: q('Đúng rồi. Con đã so cả ba vùng ở từng hàng.', 'Right. You compared all three areas row by row.') },
              { text: q('Vì vùng B nóng nhất', 'Because B is the hottest'), feedback: q('Con so nhiệt độ của ba vùng. Vùng nóng nhất có ít loài không?', 'Compare the three temperatures. Does the hottest area have few species?') },
              { text: q('Vì vùng B hẹp nhất', 'Because B is the smallest'), feedback: q('Con so diện tích của ba vùng xem nhé.', 'Compare the sizes of the three areas.') },
              { text: q('Vì vùng B rộng nhất', 'Because B is the largest'), feedback: q('Rộng hơn thì các loài có thêm chỗ hay bớt chỗ sống?', 'Does more space give species more room to live or less?') }
            ],
            explain: q('Vùng C nóng nhất mà vẫn có 850 loài cây, nên cái nóng không phải lí do. Vùng B khác hẳn hai vùng kia ở lượng mưa.', 'Area C is the hottest and still has 850 plant species, so heat is not the reason. What sets B apart is its rain.')
          },
          {
            id: 'b6bd-p3',
            type: 'mcq',
            kind: 'find-error',
            figure: { svg: picLost(), alt: q('Mười ô, mỗi ô là một mảnh rừng đã mất: do bão quật đổ hoặc do người chặt. Con đếm trong hình.', 'Ten boxes, each a piece of lost forest: knocked down by a storm or felled by people. Count them in the picture.') },
            prompt: q('Hình ghi 10 mảnh rừng đã mất ở một vùng (giả sử). Long nói: “Rừng ở đây mất là do bão.” Long sai ở đâu?', 'The picture shows 10 pieces of forest lost in one area (made up). Long says: “Storms destroyed the forest here.” What is wrong?'),
            options: [
              { text: q('Long bỏ sót phần do con người', 'He left out what people did'), correct: true, feedback: q('Đúng rồi. Con đã đếm riêng từng nguyên nhân.', 'Right. You counted each cause on its own.') },
              { text: q('Bão không làm mất mảnh rừng nào', 'No piece was lost to a storm'), feedback: q('Con tìm trong hình những ô có cây bị gió quật.', 'Look for the boxes with a tree bent by the wind.') },
              { text: q('Rừng ở đó chưa mất mảnh nào cả', 'No forest has been lost there'), feedback: q('Mỗi ô trong hình cho biết điều gì?', 'What does each box in the picture stand for?') },
              { text: q('Bão gây hại nhiều hơn con người', 'Storms did more harm than people'), feedback: q('Con đếm số ô của từng nguyên nhân rồi so lại.', 'Count the boxes for each cause and compare.') }
            ],
            explain: q('Có 3 mảnh mất vì bão, còn 7 mảnh mất vì bị chặt. Số loài giảm là do cả thiên nhiên và con người.', 'Storms took 3 pieces and felling took 7. Both nature and people make species disappear.')
          },
          {
            id: 'b6bd-p4',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picPollen(), alt: q('Ong đậu ở hoa, mũi tên tới cây có quả đỏ, mũi tên tới con chim đang mổ quả.', 'A bee at a flower, an arrow to a tree with red fruit, an arrow to a bird pecking fruit.') },
            prompt: q('Loài cây này cần ong thụ phấn. Năm nay ong ít hẳn đi. Điều gì có thể xảy ra?', 'This tree needs bees to pollinate it. This year there are far fewer bees. What may happen?'),
            options: [
              { text: q('Cây ít quả hơn, chim thiếu quả ăn', 'Less fruit, and birds run short'), correct: true, feedback: q('Đúng rồi. Con đã nghĩ tiếp đến loài ăn quả.', 'Right. You thought on to the fruit eaters.') },
              { text: q('Cây ít quả hơn, chim vẫn no đủ', 'Less fruit, and birds still eat well'), feedback: q('Con xem mũi tên thứ hai: chim này sống nhờ gì?', 'Look at the second arrow: what does this bird live on?') },
              { text: q('Cây nhiều quả hơn, chim ăn no đủ', 'More fruit, and birds eat well'), feedback: q('Hoa của cây này cần ai giúp để kết quả?', 'Who helps the flowers of this tree to become fruit?') },
              { text: q('Cây vẫn sai quả, chim vẫn no đủ', 'As much fruit, and birds eat well'), feedback: q('Ít ong thì có còn đủ hoa được thụ phấn không?', 'With few bees, are as many flowers pollinated?') }
            ],
            explain: q('Ít ong thì ít hoa được thụ phấn, nên ít quả. Mất đi một loài nhỏ, loài khác cũng có thể gặp khó.', 'Few bees pollinate few flowers, so there is less fruit. Losing one small species can make life hard for others.')
          },
          {
            id: 'b6bd-p5',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picForests(), alt: q('Rừng cũ có cây cao thấp nhiều loại, nấm, hoa, chim và bướm. Rừng mới có bốn cây cùng loại, cao bằng nhau.', 'The old forest has many kinds of trees, tall and short, with mushrooms, flowers, birds and butterflies. The new one has four trees of one kind, all the same height.') },
            prompt: q('Rừng cũ bị chặt hết rồi được trồng lại bằng một loài cây. Rừng mới có thay được rừng cũ không?', 'The old forest was felled and replanted with one kind of tree. Can the new forest take its place?'),
            options: [
              { text: q('Không, vì ít loại thức ăn và chỗ ở', 'No, it has few kinds of food and shelter'), correct: true, feedback: q('Đúng rồi. Con đã nghĩ đến các con vật sống trong rừng.', 'Right. You thought about the animals of the forest.') },
              { text: q('Không, vì cây trồng thì không sống lâu', 'No, planted trees never live for long'), feedback: q('Cây trồng vẫn có thể sống rất lâu. Con so thứ khác trong hai hình nhé.', 'Planted trees can live long too. Compare something else in the two pictures.') },
              { text: q('Có, vì số cây trồng bằng số cây cũ', 'Yes, it has as many trees as before'), feedback: q('Đếm số cây thôi có cho con biết số loài không?', 'Does the number of trees tell you the number of species?') },
              { text: q('Có, vì cây trồng xanh và mọc đều', 'Yes, its trees are green and even'), feedback: q('Chim ăn quả đỏ có tìm được thức ăn ở rừng mới không?', 'Would a bird that eats red fruit find food in the new forest?') }
            ],
            explain: q('Trồng rừng vẫn rất có ích. Muốn nhiều con vật quay về, nên trồng nhiều loài cây và giữ phần rừng còn lại.', 'Replanting is still very useful. To bring animals back, plant many kinds of trees and keep the forest that is left.')
          },
          {
            id: 'b6bd-p6',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picLangur(), alt: q('Một con voọc ngồi trên cành cây cạnh vách đá.', 'A langur sits on a branch next to a cliff.') },
            prompt: q('Giả sử một loài voọc chỉ ăn lá cây ở khu rừng này và ngủ trên vách đá. Cách nào giúp loài voọc này sống lâu dài?', 'Suppose a kind of langur eats only leaves from this forest and sleeps on its cliffs. What helps it survive for a long time?'),
            options: [
              { text: q('Giữ lại cả khu rừng nơi voọc sống', 'Keep the whole forest where it lives'), correct: true, feedback: q('Đúng rồi. Voọc cần cả lá để ăn và vách đá để ngủ.', 'Right. The langur needs both the leaves and the cliffs.') },
              { text: q('Cấm săn voọc nhưng vẫn cho chặt cây', 'Ban hunting but still allow felling'), feedback: q('Không ai săn nữa. Nhưng voọc sẽ ăn gì?', 'Nobody hunts them now. But what will they eat?') },
              { text: q('Bắt hết voọc về nuôi trong chuồng', 'Catch them all and keep them in cages'), feedback: q('Trong chuồng, voọc có sống như ở rừng được không?', 'Can they live in a cage as they do in the forest?') },
              { text: q('Chuyển voọc sang một khu rừng khác', 'Move them to some other forest'), feedback: q('Rừng khác có loại lá mà voọc ăn không?', 'Would another forest have the leaves they eat?') }
            ],
            explain: q('Người ta lập vườn quốc gia và khu bảo tồn cũng vì thế: giữ nơi sống thì giữ được nhiều loài cùng lúc.', 'This is why there are national parks and reserves: keeping a habitat saves many species at once.')
          }
        ]
      },

      apply: {
        intro: q('Con dùng điều vừa học khi đi chơi ở rừng và ở biển.', 'Use what you have learned on a trip to a forest or to the sea.'),
        figure: { svg: picReplant(), alt: q('Một người trồng nhiều loại cây non; biển cấm mua bán rùa.', 'A person plants different young trees; a sign forbids trading turtles.') },
        mission: q('Cùng người lớn, con chọn một mét vuông vườn hay công viên. Con đếm số loài cây và con vật nhỏ ở đó, chỉ nhìn, không bắt.', 'With a grown-up, choose one square metre of a garden or park. Count the kinds of plants and small animals there. Look, but do not catch.'),
        questions: [
          {
            id: 'b6bd-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picVisit(), alt: q('Bốn việc: A người đứng xa chim, tay xách túi rác; B đưa bánh cho khỉ; C cây lan trong chậu; D thả rùa xuống suối.', 'Four actions: A a person far from a bird with a rubbish bag; B giving a biscuit to a monkey; C an orchid in a pot; D letting a turtle into a stream.') },
            prompt: q('Con đi chơi ở vườn quốc gia. Việc nào thật sự tốt cho sinh vật ở đó?', 'You are visiting a national park. Which action is really good for the living things there?'),
            options: [
              { text: q('A. Đứng xa ngắm chim, mang rác về', 'A. Watch from afar, take rubbish home'), correct: true, feedback: q('Đúng rồi. Con vật được yên, rừng được sạch.', 'Right. The animals are left in peace and the forest stays clean.') },
              { text: q('B. Cho khỉ ăn bánh để khỉ khỏi đói', 'B. Give a monkey biscuits to feed it'), feedback: q('Bánh của người có hợp với bụng khỉ không? Khỉ quen xin ăn thì sẽ ra sao?', 'Is our food good for a monkey? What if it gets used to begging?') },
              { text: q('C. Đem một khóm lan rừng về chăm', 'C. Take a wild orchid home to tend'), feedback: q('Nếu ai đến chơi cũng đem về một khóm thì sao?', 'What if every visitor took one home?') },
              { text: q('D. Mua rùa ở chợ, thả xuống suối', 'D. Buy a turtle and let it go in a stream'), feedback: q('Rùa lạ có thể mang gì đến cho các con vật ở suối?', 'What could a strange turtle bring to the animals in the stream?') }
            ],
            explain: q('Ba việc kia có ý tốt mà lại gây hại: thú hoang có thể ốm, cây rừng ít đi, con vật lạ có thể truyền bệnh.', 'The other three mean well but do harm: wild animals may fall ill, the forest loses plants, and a strange animal may spread disease.')
          },
          {
            id: 'b6bd-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picCoast(), alt: q('Hai đoạn bờ biển. Đoạn có rừng đước mất 1 m bờ, đoạn không có rừng mất 6 m. Vạch đỏ là mép bờ cũ.', 'Two stretches of coast. The one with mangroves lost 1 m of land, the one without lost 6 m. The red line is the old edge.') },
            prompt: q('Hình vẽ hai đoạn bờ biển sau một mùa sóng lớn (giả sử). Rừng đước đã giúp được gì?', 'The picture shows two stretches of coast after a season of big waves (made up). What did the mangroves do?'),
            options: [
              { text: q('Làm sóng yếu đi, bờ ít bị lở hơn', 'Weakened waves, so less land was lost'), correct: true, feedback: q('Đúng rồi. Con đã so phần bờ bị mất ở hai đoạn.', 'Right. You compared the land lost on both stretches.') },
              { text: q('Chặn hết sóng, bờ không lở chút nào', 'Stopped all waves, so no land was lost'), feedback: q('Con xem số mét ở đoạn có rừng đước.', 'Look at the metres on the stretch with mangroves.') },
              { text: q('Làm sóng mạnh lên, bờ lở nhiều hơn', 'Made waves stronger, so more was lost'), feedback: q('Đoạn nào mất nhiều đất hơn? Đoạn ấy có rừng không?', 'Which stretch lost more land? Did it have trees?') },
              { text: q('Không giúp gì, hai đoạn lở như nhau', 'Nothing, both lost the same'), feedback: q('Con đọc lại hai con số trên hình nhé.', 'Read the two numbers in the picture again.') }
            ],
            explain: q('Rễ đước đan dày làm sóng yếu đi và giữ bùn đất. Cá con, tôm con cũng trú ở đó. Gặp bão lớn, bờ vẫn có thể lở.', 'The tangled roots weaken waves and hold the mud. Young fish and shrimp shelter there too. A big storm can still wash land away.')
          },
          {
            id: 'b6bd-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Vì sao giữ gìn nhiều loài sinh vật cũng là giữ gìn cuộc sống của con người? Con nêu thêm 3 cách bảo vệ các loài.', 'Why does looking after many species also look after our own lives? Then name 3 ways to protect species.'),
            points: [
              q('Một lí do: con người cần thức ăn, gỗ, thuốc, nước sạch', 'One reason: people need food, wood, medicine and clean water'),
              q('Một lí do khác: rừng làm giảm lũ, sạt lở', 'Another reason: forests weaken floods and landslides'),
              q('3 cách, ví dụ: trồng rừng, lập khu bảo tồn, không mua bán động vật quý hiếm', '3 ways, such as replanting forests, making reserves, not trading rare animals')
            ],
            model: q('Con người ăn, ở và chữa bệnh nhờ nhiều loài; rừng còn làm giảm lũ. Muốn giữ các loài, mọi người trồng rừng nhiều loại cây, lập khu bảo tồn và không mua bán động vật quý hiếm.', 'We eat, build and heal with the help of many species, and forests weaken floods. To protect them, people can plant mixed forests, make reserves and stop buying rare animals.'),
            explain: q('Con kiểm tra xem bài của con đã có đủ lí do và đủ ba cách chưa.', 'Check that you gave a reason and all three ways.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-bd-def', front: q('Muốn biết nơi nào đa dạng sinh học hơn, con đếm gì?', 'To find which place has more biodiversity, what do you count?'), back: q('Đếm số loài. Đông sinh vật mà chỉ có một, hai loài thì vẫn kém đa dạng.', 'Count the species. A crowd of only one or two species still has low biodiversity.'), figure: { svg: picTwoZones(), alt: q('Hai khu cùng 12 sinh vật, số loài khác nhau.', 'Two areas with 12 living things and different numbers of species.') } },
          { id: 'r-bd-hab', front: q('Vì sao rừng mưa có nhiều loài hơn hoang mạc và vùng lạnh gần cực?', 'Why does a rainforest have more species than a desert or the cold land near the poles?'), back: q('Rừng mưa vừa ấm vừa đủ nước. Hoang mạc thiếu nước, còn vùng gần cực thì quá lạnh.', 'A rainforest is both warm and wet. A desert lacks water, and the land near the poles is too cold.'), figure: { svg: picHook(), alt: q('Hoang mạc và rừng mưa.', 'A desert and a rainforest.') } },
          { id: 'r-bd-role', front: q('Đa dạng sinh học giúp gì cho thiên nhiên và con người?', 'What does biodiversity do for nature and for people?'), back: q('Các loài giúp nhau sống. Con người có thức ăn, gỗ, thuốc; rừng làm giảm lũ và sạt lở.', 'Species help each other live. People get food, wood and medicine; forests weaken floods and landslides.'), figure: { svg: picNeed(), alt: q('Cơm, đồ gỗ và thuốc.', 'Rice, wood and medicine.') } },
          { id: 'r-bd-loss', front: q('Điều gì làm đa dạng sinh học suy giảm?', 'What makes biodiversity go down?'), back: q('Thiên tai như cháy rừng, hạn hán. Con người phá rừng, săn bắt, làm ô nhiễm. Hậu quả có thể là thiếu thức ăn và thêm thiên tai.', 'Disasters such as fires and droughts. People clearing forests, hunting and polluting. It can lead to less food and more disasters.'), figure: { svg: picHarm(), alt: q('Chặt phá, săn bắt và ô nhiễm.', 'Logging, hunting and pollution.') } },
          { id: 'r-bd-pro', front: q('Con kể 3 cách bảo vệ đa dạng sinh học.', 'Name 3 ways to protect biodiversity.'), back: q('Trồng và giữ rừng nhiều loài cây. Lập vườn quốc gia, khu bảo tồn. Không săn bắt, mua bán loài quý hiếm.', 'Plant and keep mixed forests. Make national parks and reserves. Do not hunt or trade rare species.'), figure: { svg: picPark(), alt: q('Rừng có biển cấm chặt cây và cấm săn bắn.', 'A forest with signs against felling and hunting.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
