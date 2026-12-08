/* Hình bộ ôn tập TNXH 3 · nhóm 1: bài s3-plant-parts, s3-animal-parts, s3-use-wisely (drills/tnxh3-on-tap.js đọc KL.tnxh3Art). */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var A = KL.tnxh3Art = KL.tnxh3Art || {};
  function small(inner) { return '<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="140" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }

  /* ---------- nét vẽ cơ bản ---------- */
  var INK = '#1e293b', SKIN = '#fcd9b6', LBL = { size: 22, weight: 800, fill: INK };
  function st(stroke, sw) { return stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2.5) + '" stroke-linejoin="round" stroke-linecap="round"' : ''; }
  function P(d, fill, stroke, sw, extra) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + st(stroke, sw) + (extra || '') + '/>'; }
  function C(cx, cy, r, fill, stroke, sw) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'none') + '"' + st(stroke, sw) + '/>'; }
  function E(cx, cy, rx, ry, fill, stroke, sw, rot) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + (fill || 'none') + '"' + st(stroke, sw) + (rot ? ' transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"' : '') + '/>'; }
  function R(x, y, w, h, rx, fill, stroke, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="' + (fill || 'none') + '"' + st(stroke, sw) + '/>'; }
  function L(x1, y1, x2, y2, stroke, sw) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" fill="none"' + st(stroke, sw) + '/>'; }
  function G(tx, ty, s, inner, rot) { return '<g transform="translate(' + tx + ',' + ty + ')' + (s && s !== 1 ? ' scale(' + s + ')' : '') + (rot ? ' rotate(' + rot + ')' : '') + '">' + inner + '</g>'; }
  function Q(x, y, size, fill) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + size + '" font-weight="900" fill="' + (fill || '#7c3aed') + '" stroke="#fff" stroke-width="3" paint-order="stroke">?</text>'; }

  /* mặt cười */
  function eyes(x1, x2, y, r) { r = r || 3.5; return C(x1, y, r, INK) + C(x2, y, r, INK) + C(x1 + r * 0.35, y - r * 0.35, r * 0.32, '#fff') + C(x2 + r * 0.35, y - r * 0.35, r * 0.32, '#fff'); }
  function smile(cx, cy, w, col) { return P('M' + (cx - w) + ',' + cy + ' Q' + cx + ',' + (cy + w) + ' ' + (cx + w) + ',' + cy, 'none', col || INK, 2.5); }
  function blush(x, y) { return E(x, y, 4.5, 3, '#fb7185', null, 0) .replace('/>', ' opacity="0.55"/>'); }

  /* ---------- con vật (toạ độ riêng, tâm ~ (0,0), rộng ~150, cao ~110) ---------- */
  function fish(body, fin) {
    var s = P('M-38,0 L-74,-26 Q-62,0 -74,26 Z', fin, INK) + P('M-16,-26 Q2,-52 26,-24 Z', fin, INK) +
      E(0, 0, 46, 30, body, INK, 3);
    var xs = [-24, -10, 4], ys = [-14, 2];
    for (var i = 0; i < xs.length; i++) for (var j = 0; j < ys.length; j++) s += P('M' + xs[i] + ',' + ys[j] + ' q9,6 0,12', 'none', fin, 2.5);
    s += P('M16,-20 Q8,0 16,20', 'none', fin, 2.5) + P('M2,12 Q-4,30 14,24 Z', fin, INK, 2);
    s += C(28, -8, 7, '#fff', INK, 2) + C(30, -8, 3.5, INK) + P('M34,8 Q39,13 43,7', 'none', INK, 2.5) + blush(24, 6);
    return s;
  }
  function cat() {
    var fur = '#a8a29e', dark = '#57534e';
    return P('M26,40 Q66,42 56,4', 'none', INK, 13) + P('M26,40 Q66,42 56,4', 'none', fur, 8) +
      E(0, 32, 34, 24, fur, INK, 3) + P('M-14,22 v14 M0,20 v16 M14,22 v14', 'none', dark, 3) +
      P('M-27,-24 L-23,-56 L-3,-38 Z', fur, INK) + P('M27,-24 L23,-56 L3,-38 Z', fur, INK) +
      P('M-22,-32 L-21,-48 L-10,-38 Z', '#fda4af') + P('M22,-32 L21,-48 L10,-38 Z', '#fda4af') +
      C(0, -12, 30, fur, INK, 3) + P('M-8,-40 v10 M0,-42 v12 M8,-40 v10', 'none', dark, 3) +
      eyes(-11, 11, -14, 4.5) + P('M-4,-4 L4,-4 L0,0 Z', '#f472b6') + P('M-7,2 Q-3,7 0,2 Q3,7 7,2', 'none', INK, 2) +
      P('M-14,-2 L-36,-6 M-14,2 L-36,4 M14,-2 L36,-6 M14,2 L36,4', 'none', INK, 1.5) + blush(-18, -2) + blush(18, -2) +
      E(-14, 54, 10, 6, fur, INK, 2.5) + E(14, 54, 10, 6, fur, INK, 2.5);
  }
  function dog() {
    var c = '#fbbf24', d = '#b45309', legs = 'M-24,18 L-42,40 M-12,20 L-4,44 M18,20 L8,44 M28,16 L48,36';
    return P('M-38,-2 Q-58,-20 -48,-36', 'none', INK, 12) + P('M-38,-2 Q-58,-20 -48,-36', 'none', c, 7) +
      P(legs, 'none', INK, 13) + P(legs, 'none', c, 8) +
      E(0, 6, 42, 22, c, INK, 3) + C(40, -20, 22, c, INK, 3) + E(58, -11, 13, 9, '#fde68a', INK, 2.5) +
      E(69, -14, 4.5, 4, INK) + P('M28,-38 Q14,-30 20,-8 Q34,-16 36,-34 Z', d, INK, 2.5) + eyes(44, 44, -24, 4) +
      P('M56,-3 Q58,10 65,5 Q66,-1 62,-3', '#fb7185', INK, 2) +
      P('M-72,-6 h14 M-76,8 h16 M-70,22 h12', 'none', '#94a3b8', 3);
  }
  function duck() {
    return P('M-40,8 L-58,-4 L-44,24 Z', '#fde047', INK) + E(-4, 18, 42, 26, '#fde047', INK, 3) +
      P('M-22,12 Q0,-2 18,16 Q0,32 -22,12 Z', '#facc15', '#ca8a04', 2.5) +
      C(26, -20, 21, '#fde047', INK, 3) + E(50, -14, 15, 6.5, '#fb923c', INK, 2.5) + eyes(30, 30, -24, 4) + blush(22, -12) +
      P('M-14,44 l-8,10 h16 Z M10,44 l-8,10 h16 Z', '#fb923c', INK, 2);
  }
  function rooster() {
    var tail = 'M-24,4 Q-62,-6 -54,-44 M-24,10 Q-70,10 -72,-24 M-22,16 Q-64,30 -76,4';
    return P('M-24,4 Q-62,-6 -54,-44', 'none', '#16a34a', 9) + P('M-24,10 Q-70,10 -72,-24', 'none', '#2563eb', 9) +
      P('M-22,16 Q-64,30 -76,4', 'none', '#0d9488', 9) + P(tail, 'none', INK, 1.5) +
      P('M-8,40 v18 l-6,4 M-8,58 l6,4 M10,40 v18 l-6,4 M10,58 l6,4', 'none', '#ca8a04', 4) +
      E(0, 14, 36, 28, '#f97316', INK, 3) + P('M-18,8 Q4,-4 18,14 Q0,30 -18,8 Z', '#c2410c', INK, 2) +
      C(26, -24, 18, '#fb923c', INK, 3) +
      P('M14,-38 q2,-14 9,-4 q3,-14 9,-3 q5,-12 8,2 Z', '#ef4444', INK, 2) +
      P('M42,-28 L56,-23 L42,-18 Z', '#facc15', INK, 2) + E(42, -10, 4.5, 7, '#ef4444', INK, 2) + eyes(30, 30, -28, 4);
  }
  function snake() {
    var d = 'M-66,34 Q-44,6 -16,28 Q10,48 32,22 Q44,8 46,-6';
    return P(d, 'none', INK, 24) + P(d, 'none', '#4ade80', 18) + P(d, 'none', '#bbf7d0', 5, ' stroke-dasharray="6 9"') +
      P('M66,-18 l14,-4 M74,-20 l4,-6 M74,-20 l6,2', 'none', '#ef4444', 2.5) +
      E(52, -16, 21, 15, '#4ade80', INK, 3, -12) + eyes(46, 60, -22, 4) + smile(54, -10, 6) + blush(42, -12);
  }
  function bird(body, wing, belly) {
    return P('M4,-2 Q12,-46 44,-58 Q34,-30 30,-12 Z', wing, INK) +
      P('M-24,12 L-50,26 L-44,6 Z', wing, INK) + E(0, 8, 28, 18, body, INK, 3) + E(4, 14, 18, 10, belly) +
      P('M-6,0 Q-40,-44 -74,-34 Q-58,-22 -54,-16 Q-66,-10 -40,-6 Q-30,4 -6,8 Z', wing, INK) +
      C(24, -10, 15, body, INK, 3) + P('M37,-12 L48,-8 L37,-4 Z', '#f59e0b', INK, 2) + eyes(28, 28, -13, 3.5) + blush(24, -4);
  }
  function frog() {
    var g = '#4ade80', d = '#16a34a';
    return E(-36, 36, 16, 8, g, INK, 2.5) + E(36, 36, 16, 8, g, INK, 2.5) + E(0, 18, 42, 28, g, INK, 3) +
      E(0, -6, 40, 24, g, INK, 3) + C(-22, -28, 13, g, INK, 3) + C(22, -28, 13, g, INK, 3) +
      C(-22, -28, 8, '#fff') + C(22, -28, 8, '#fff') + eyes(-22, 22, -28, 4.5) +
      P('M-20,0 Q0,16 20,0', 'none', INK, 2.5) + blush(-26, 2) + blush(26, 2) +
      C(-14, 22, 4, d) + C(12, 30, 3, d) + C(24, 16, 3.5, d) + P('M-14,40 v6 M14,40 v6', 'none', INK, 3);
  }
  function polarBear() {
    var w = '#ffffff', o = '#64748b';
    return E(0, 26, 46, 30, w, o, 3) + C(-22, -40, 10, w, o, 3) + C(22, -40, 10, w, o, 3) + C(-22, -40, 4.5, '#cbd5e1') + C(22, -40, 4.5, '#cbd5e1') +
      C(0, -16, 30, w, o, 3) + E(0, -6, 14, 10, '#f1f5f9', o, 2) + E(0, -11, 6, 4, INK) + eyes(-12, 12, -22, 3.8) + smile(0, -3, 5) + blush(-18, -8) + blush(18, -8) +
      P('M-40,16 q4,-5 8,0 q4,-5 8,0 M24,16 q4,-5 8,0 q4,-5 8,0 M-18,40 q4,-5 8,0 q4,-5 8,0', 'none', '#94a3b8', 2) +
      E(-20, 54, 13, 7, w, o, 2.5) + E(20, 54, 13, 7, w, o, 2.5);
  }
  function lizard() {
    var g = '#84cc16', d = '#4d7c0f', legs = 'M-18,22 l-10,12 M-18,14 l-10,-12 M18,22 l10,12 M18,14 l10,-12';
    return P('M-30,18 Q-62,18 -68,2 Q-70,-10 -58,-10', 'none', INK, 10) + P('M-30,18 Q-62,18 -68,2 Q-70,-10 -58,-10', 'none', g, 6) +
      P(legs, 'none', INK, 8) + P(legs, 'none', g, 4) + E(0, 18, 34, 11, g, INK, 3) + E(40, 14, 16, 10, g, INK, 3) +
      C(-8, 16, 3, d) + C(6, 20, 3, d) + C(16, 14, 2.5, d) + eyes(44, 44, 10, 3.5) + P('M48,18 Q52,20 55,16', 'none', INK, 2);
  }
  function rabbit() {
    var w = '#ffffff', o = '#64748b';
    return E(22, -46, 6.5, 20, w, o, 2.5, -15) + E(34, -46, 6.5, 20, w, o, 2.5, 12) + E(22, -46, 3, 13, '#fbcfe8', null, 0, -15) + E(34, -46, 3, 13, '#fbcfe8', null, 0, 12) +
      C(-34, 4, 8, w, o, 2.5) + E(0, 10, 34, 24, w, o, 3) + E(-14, 30, 20, 8, w, o, 2.5) + E(24, 30, 8, 5, w, o, 2.5) +
      C(30, -16, 18, w, o, 3) + eyes(34, 34, -20, 3.5) + C(46, -14, 3, '#f472b6') + blush(36, -10);
  }

  /* bạn nhỏ: gốc toạ độ ở giữa hai bàn chân; arms = [[xTráiCuối, yTráiCuối], [xPhảiCuối, yPhảiCuối]] */
  function kid(shirt, hair, pants, girl, arms) {
    arms = arms || [[-24, -32], [24, -32]];
    var s = R(-12, -30, 10, 28, 3, pants, INK, 2) + R(2, -30, 10, 28, 3, pants, INK, 2) +
      E(-8, -2, 8, 4, INK) + E(8, -2, 8, 4, INK) + R(-17, -64, 34, 38, 10, shirt, INK, 2.5);
    s += arm(-14, -57, arms[0][0], arms[0][1]) + arm(14, -57, arms[1][0], arms[1][1]);
    if (girl) s += C(-20, -88, 7, hair, INK, 2) + C(20, -88, 7, hair, INK, 2);
    s += C(0, -82, 18, SKIN, INK, 2.5) + P('M-18,-84 Q-19,-104 0,-102 Q19,-104 18,-84 Q10,-94 0,-92 Q-10,-94 -18,-84 Z', hair, INK, 2) +
      eyes(-6, 6, -82, 2.8) + smile(0, -75, 5) + blush(-11, -76) + blush(11, -76);
    return s;
  }
  function arm(x1, y1, x2, y2) { return L(x1, y1, x2, y2, INK, 10) + L(x1, y1, x2, y2, SKIN, 6); }

  /* ---------- cây, đồ vật ---------- */
  function sun(cx, cy, r, face) {
    var s = '';
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += L((cx + Math.cos(a) * (r + 6)).toFixed(1), (cy + Math.sin(a) * (r + 6)).toFixed(1), (cx + Math.cos(a) * (r + 16)).toFixed(1), (cy + Math.sin(a) * (r + 16)).toFixed(1), '#f59e0b', 4); }
    s += C(cx, cy, r, '#fde047', '#f59e0b', 3);
    if (face !== false) s += eyes(cx - r * 0.3, cx + r * 0.3, cy - r * 0.12, Math.max(2.5, r * 0.11)) + smile(cx, cy + r * 0.25, r * 0.28);
    return s;
  }
  function pot() { return P('M-26,0 L-32,-36 L32,-36 L26,0 Z', '#ea580c', INK) + R(-37, -46, 74, 12, 4, '#f97316', INK, 2.5); }
  function plantGreen() {
    var lf = '#22c55e', ls = '#15803d';
    return P('M0,-46 V-108', 'none', ls, 5) + E(-18, -66, 18, 8, lf, ls, 2.5, -30) + E(18, -78, 18, 8, lf, ls, 2.5, 30) +
      E(-16, -92, 16, 7, lf, ls, 2.5, -35) + E(16, -102, 14, 7, lf, ls, 2.5, 35) + E(0, -114, 7, 12, lf, ls, 2.5);
  }
  function plantYellow() {
    var lf = '#facc15', ls = '#a16207';
    return P('M0,-46 Q6,-84 -20,-96', 'none', '#a3a31a', 5) + E(-14, -60, 16, 7, lf, ls, 2.5, 65) + E(14, -66, 16, 7, lf, ls, 2.5, -60) +
      E(-6, -84, 14, 6, lf, ls, 2.5, 70) + E(-30, -88, 12, 6, '#eab308', ls, 2.5, 80) + E(46, -6, 11, 5, '#d6a756', ls, 2, 20);
  }
  function plantFruit() {
    var s = plantGreen(), pts = [[-26, -60], [24, -70], [-22, -88], [22, -96], [-6, -76], [6, -104]];
    for (var i = 0; i < pts.length; i++) s += C(pts[i][0], pts[i][1], 8, '#ef4444', '#991b1b', 2) + C(pts[i][0] - 2.5, pts[i][1] - 2.5, 2, '#fecaca');
    return s;
  }
  function leaf() {
    return P('M-58,26 L-74,36', 'none', '#15803d', 5) + P('M-58,26 Q-36,-46 62,-26 Q24,44 -58,26 Z', '#4ade80', '#15803d', 3) +
      P('M-58,26 Q4,8 62,-26', 'none', '#15803d', 3) + P('M-26,18 L-22,-6 M-4,12 L4,-16 M18,4 L28,-20 M-30,16 L-10,30 M-6,10 L14,24 M18,2 L36,12', 'none', '#16a34a', 2);
  }
  function roots(col) {
    col = col || '#92400e';
    return P('M0,-44 Q-2,0 2,44 M0,-28 Q-30,-14 -46,18 M0,-26 Q30,-14 44,16 M-1,-8 Q-22,10 -26,40 M1,-8 Q22,10 24,42 M-30,-2 l-14,-6 M30,-2 l14,-6 M-36,24 l-12,4 M36,24 l12,4 M-14,12 l-6,10 M14,14 l6,10', 'none', col, 4);
  }
  function sunflower() {
    var s = '';
    for (var i = 0; i < 12; i++) s += '<g transform="rotate(' + (i * 30) + ')">' + E(0, -30, 9, 18, '#facc15', '#ca8a04', 2) + '</g>';
    return s + C(0, 0, 22, '#92400e', INK, 2.5) + C(-7, -4, 3.2, '#fff') + C(7, -4, 3.2, '#fff') + C(-7, -4, 1.8, INK) + C(7, -4, 1.8, INK) + smile(0, 5, 7, '#fde68a');
  }
  function drop(x, y, s) { s = s || 1; return G(x, y, s, P('M0,-10 Q8,2 0,8 Q-8,2 0,-10 Z', '#38bdf8', '#0369a1', 2)); }
  function wateringCan() {
    return P('M22,-8 L56,-32', 'none', INK, 9) + P('M22,-8 L56,-32', 'none', '#38bdf8', 5) + P('M52,-38 l12,12', 'none', '#0369a1', 6) +
      R(-24, -24, 48, 34, 8, '#38bdf8', INK, 3) + P('M-18,-24 Q-4,-50 12,-24', 'none', INK, 4);
  }
  function bucket() {
    return P('M-24,-30 Q0,-58 24,-30', 'none', INK, 3) + P('M-26,-30 L-20,10 L20,10 L26,-30 Z', '#60a5fa', INK, 3) + E(0, -30, 26, 6, '#93c5fd', INK, 2.5);
  }
  function riceBowl() {
    var s = P('M-38,0 Q-34,-30 0,-32 Q34,-30 38,0 Z', '#fff', '#94a3b8', 2.5);
    var g = [[-20, -10], [-8, -20], [6, -14], [20, -8], [-4, -6], [12, -24]];
    for (var i = 0; i < g.length; i++) s += E(g[i][0], g[i][1], 3.5, 2, '#fff', '#cbd5e1', 1.2, 30);
    return P('M-12,-40 q-6,-8 0,-16 M4,-42 q-6,-8 0,-16', 'none', '#94a3b8', 2.5) + s +
      P('M-42,0 Q-40,34 0,34 Q40,34 42,0 Z', '#60a5fa', INK, 3) + P('M-38,12 Q0,20 38,12', 'none', '#fff', 3) + R(-12, 32, 24, 5, 2, '#3b82f6', INK, 2);
  }
  function eggHalves() {
    var eg = 'C14,-24 20,-6 20,6 C20,20 10,26 0,26 C-10,26 -20,20 -20,6 C-20,-6 -14,-24 0,-24 Z';
    return G(-23, 0, 1, P('M0,-24 ' + eg, '#fff', '#94a3b8', 2.5) + C(0, 6, 10, '#facc15', '#ca8a04', 2)) +
      G(23, 0, 1, P('M0,-24 ' + eg, '#fff', '#94a3b8', 2.5) + C(0, 6, 10, '#facc15', '#ca8a04', 2));
  }
  function plate(rx, ry) { return E(0, 4, rx, ry, '#e2e8f0', '#64748b', 2.5) + E(0, 2, rx - 10, ry - 6, '#fff'); }
  function greens() {
    var s = '', pts = [[-26, -2, -30], [-10, -8, -10], [8, -6, 15], [24, 0, 35], [-2, 4, 0]];
    for (var i = 0; i < pts.length; i++) s += E(pts[i][0], pts[i][1], 9, 18, '#16a34a', '#14532d', 2, pts[i][2] + 60) + P('M' + (pts[i][0] - 10) + ',' + (pts[i][1] + 5) + ' l20,-10', 'none', '#bbf7d0', 2);
    return s;
  }
  function notebookOpen(w, h, cover) {
    var hw = w / 2, s = R(-hw - 6, -h / 2 - 4, w + 12, h + 8, 6, cover || '#3b82f6', INK, 2.5) + R(-hw, -h / 2, hw - 2, h, 3, '#fff', '#94a3b8', 1.5) + R(2, -h / 2, hw - 2, h, 3, '#fff', '#94a3b8', 1.5), d = '';
    for (var y = -h / 2 + 10; y < h / 2 - 2; y += 10) d += 'M' + (-hw + 4) + ',' + y + ' H-6 M6,' + y + ' H' + (hw - 4) + ' ';
    return s + P(d, 'none', '#bfdbfe', 1.5) + L(0, -h / 2 - 2, 0, h / 2 + 2, INK, 2.5);
  }
  function pencil() {
    return P('M-40,6 L30,6 L30,-6 L-40,-6 Z', '#facc15', INK, 2.5) + P('M30,-6 L44,0 L30,6 Z', '#fde68a', INK, 2) + P('M40,-2 L44,0 L40,2 Z', INK) + R(-48, -6, 10, 12, 3, '#f472b6', INK, 2);
  }
  function milkCarton() {
    return P('M-26,-30 L0,-52 L26,-30 Z', '#93c5fd', INK) + R(-4, -60, 8, 10, 2, '#3b82f6', INK, 2) + R(-26, -30, 52, 70, 4, '#fff', INK, 3) +
      R(-26, 22, 52, 18, 3, '#60a5fa', INK, 2) +
      G(0, -4, 1, E(-15, -14, 7, 4, '#fff', INK, 2) + E(15, -14, 7, 4, '#fff', INK, 2) + E(0, 0, 15, 14, '#fff', INK, 2.5) + P('M-8,-10 q4,-4 8,0 q-4,4 -8,0', INK) +
        E(0, 8, 10, 6, '#fda4af', INK, 2) + C(-4, 8, 1.6, INK) + C(4, 8, 1.6, INK) + eyes(-6, 6, -3, 2.4) + P('M-10,-14 l-4,-8 M10,-14 l4,-8', 'none', '#a16207', 3));
  }
  function magnifier(cx, cy, r, inner, id) {
    return '<defs><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath></defs>' +
      L(cx + r * 0.7, cy + r * 0.7, cx + r * 1.35, cy + r * 1.35, INK, 16) + L(cx + r * 0.72, cy + r * 0.72, cx + r * 1.33, cy + r * 1.33, '#a855f7', 11) +
      C(cx, cy, r, '#e0f2fe') + '<g clip-path="url(#' + id + ')">' + inner + '</g>' + C(cx, cy, r, 'none', INK, 6) + C(cx, cy, r - 3, 'none', '#c4b5fd', 3) +
      P('M' + (cx - r * 0.55) + ',' + (cy - r * 0.2) + ' Q' + (cx - r * 0.5) + ',' + (cy - r * 0.55) + ' ' + (cx - r * 0.2) + ',' + (cy - r * 0.6), 'none', '#fff', 4);
  }
  function tree(trunkH, crown, fruitCol) {
    var s = R(-9, -trunkH, 18, trunkH, 4, '#a16207', INK, 2.5) + C(-26, -trunkH - 10, crown * 0.7, '#22c55e', '#15803d', 2.5) + C(26, -trunkH - 10, crown * 0.7, '#22c55e', '#15803d', 2.5) + C(0, -trunkH - 30, crown, '#4ade80', '#15803d', 2.5);
    if (fruitCol) { var f = [[-30, -trunkH - 8], [-8, -trunkH - 40], [18, -trunkH - 20], [32, -trunkH - 2], [4, -trunkH - 4], [-20, -trunkH - 34]]; for (var i = 0; i < f.length; i++) s += C(f[i][0], f[i][1], 7, fruitCol, '#9a3412', 2) + C(f[i][0] - 2, f[i][1] - 2, 1.8, '#fff'); }
    return s;
  }
  function bubble(x, y, w, h, tailX, tailY) {
    return P('M' + (x + w * 0.35) + ',' + (y + h - 2) + ' L' + tailX + ',' + tailY + ' L' + (x + w * 0.6) + ',' + (y + h - 2) + ' Z', '#fff', INK, 2.5) +
      R(x, y, w, h, 14, '#fff', INK, 2.5) + R(x + w * 0.33, y + h - 6, w * 0.3, 6, 0, '#fff');
  }
  function soil(y) { return P('M0,' + y + ' H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z', '#a16207', INK, 0); }
  function soilS(y, col) { return P('M0,' + y + ' H200 V126 Q200,140 186,140 H14 Q0,140 0,126 Z', col || '#a16207'); }

  /* ================= BÀI s3-plant-parts ================= */
  A['s3-pp-parts-de1'] = { svg: card(
    soil(150) + P('M0,150 H400', 'none', '#713f12', 3) +
    drop(120, 172) + drop(150, 192) + drop(250, 178) + drop(282, 198) + drop(196, 205, 0.8) +
    P('M200,150 V70', 'none', '#15803d', 7) + E(178, 112, 22, 9, '#22c55e', '#15803d', 2.5, -25) + E(222, 100, 22, 9, '#22c55e', '#15803d', 2.5, 25) +
    G(200, 56, 0.85, sunflower()) +
    G(70, 80, 1, wateringCan()) + drop(140, 70, 0.8) + drop(148, 96, 0.8) + drop(132, 118, 0.8) +
    Q(340, 92, 72) + T(330, 180, 'Đất', 'Soil', { size: 22, weight: 800, fill: '#fff' }), 220),
    vi: 'Cây hướng dương trồng trong đất, bình tưới đổ nước, giọt nước thấm xuống đất.', en: 'A sunflower in soil; a watering can pours water that soaks into the soil.' };
  A['s3-pp-parts-de1:A'] = { svg: small(G(104, 72, 0.95, leaf())), vi: 'Một chiếc lá xanh có gân.', en: 'A green leaf with veins.' };
  A['s3-pp-parts-de1:B'] = { svg: small(soilS(30, '#d6a77a') + P('M100,8 V30', 'none', '#15803d', 6) + G(100, 76, 1.05, roots())), vi: 'Chùm rễ nâu toả nhánh trong đất.', en: 'Brown roots spreading in the soil.' };
  A['s3-pp-parts-de1:C'] = { svg: small(G(100, 70, 1.05, sunflower())), vi: 'Một bông hoa vàng tươi cười.', en: 'A smiling yellow flower.' };

  A['s3-pp-parts-de2'] = { svg: card(
    sun(60, 54, 28) + P('M0,168 H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z', '#d6a77a') +
    P('M150,166 V70', 'none', '#15803d', 7) + E(126, 128, 22, 9, '#22c55e', '#15803d', 2.5, -25) + E(174, 112, 22, 9, '#22c55e', '#15803d', 2.5, 25) +
    E(128, 88, 18, 8, '#22c55e', '#15803d', 2.5, -30) + E(170, 78, 16, 8, '#22c55e', '#15803d', 2.5, 30) + E(150, 62, 8, 13, '#22c55e', '#15803d', 2.5) +
    E(150, 166, 6, 3, '#bef264', '#15803d', 2) +
    G(196, 156, 1, C(-14, -8, 7, '#fff', '#dc2626', 3) + C(-14, 8, 7, '#fff', '#dc2626', 3) + P('M-8,-5 L24,8 M-8,5 L24,-8', 'none', '#64748b', 4), 180) +
    arrow(200, 100, 280, 100, '#64748b', 6) + Q(330, 128, 80) +
    T(150, 195, 'Mất rễ', 'No roots', LBL), 220),
    vi: 'Trưa nắng, một cây bị cắt mất rễ đặt trên đất, mũi tên chỉ dấu hỏi.', en: 'Hot noon: a plant with its roots cut off stands on the soil, arrow to a question mark.' };

  A['s3-pp-parts-game2:1'] = { svg: small(soilS(28, '#d6a77a') + P('M100,6 V30', 'none', '#15803d', 6) + G(100, 76, 1, roots()) +
    drop(40, 56) + drop(160, 56) + drop(48, 112) + drop(152, 112) + arrow(48, 70, 62, 82, '#0284c7', 3) + arrow(152, 70, 138, 82, '#0284c7', 3)),
    vi: 'Rễ cây trong đất, xung quanh có giọt nước.', en: 'Roots in the soil with water drops around them.' };
  A['s3-pp-parts-game2:2'] = { svg: small(R(84, 8, 32, 124, 10, '#86efac', '#15803d', 3) + E(64, 40, 20, 8, '#22c55e', '#15803d', 2.5, -20) + E(136, 60, 20, 8, '#22c55e', '#15803d', 2.5, 20) +
    arrow(100, 118, 100, 84, '#0284c7', 5) + arrow(100, 72, 100, 30, '#0284c7', 5) + drop(100, 124, 0.8)),
    vi: 'Thân cây xanh, mũi tên nước đi từ dưới lên trên.', en: 'A green stem with water arrows going up.' };
  A['s3-pp-parts-game2:3'] = { svg: small(G(104, 74, 0.9, leaf()) + drop(150, 34, 1.2) + P('M168,22 l6,-6 M172,34 h8', 'none', '#0284c7', 3)),
    vi: 'Chiếc lá xanh tươi căng mọng, có giọt nước.', en: 'A fresh green leaf with a water drop.' };

  /* ---------- nhu cầu sống ---------- */
  A['s3-pp-needs-de1'] = { svg: card(
    R(30, 12, 150, 140, 8, '#92400e', INK, 3) + R(42, 24, 126, 116, 4, '#0f172a') +
    G(105, 136, 0.7, pot() + plantGreen()).replace('<g ', '<g opacity="0.55" ') +
    P('M168,24 L210,12 L210,164 L168,140 Z', '#b45309', INK, 3) + C(198, 90, 4, '#fde68a', INK, 1.5) +
    P('M64,46 a10,10 0 1 0 12,-12 a8,8 0 1 1 -12,12 Z', '#fde68a') +
    T(105, 184, 'Tủ tối', 'Dark cupboard', LBL) +
    R(232, 36, 76, 70, 8, '#fff', INK, 3) + R(232, 36, 76, 20, 8, '#ef4444', INK, 3) + P('M250,30 v14 M290,30 v14', 'none', INK, 4) +
    '<text x="270" y="98" text-anchor="middle" font-size="36" font-weight="900" fill="' + INK + '">7</text>' +
    T(270, 138, '1 tuần', '1 week', LBL) + arrow(312, 100, 344, 100, '#64748b', 5) + Q(372, 118, 56), 220),
    vi: 'Chậu cây đặt trong tủ tối kín, lịch 7 ngày, rồi dấu hỏi.', en: 'A potted plant inside a dark cupboard, a 7-day calendar, then a question mark.' };
  A['s3-pp-needs-de1:A'] = { svg: small(G(100, 132, 0.95, pot() + plantYellow())), vi: 'Chậu cây lá ngả vàng, rũ xuống.', en: 'A potted plant with drooping yellow leaves.' };
  A['s3-pp-needs-de1:B'] = { svg: small(G(100, 132, 0.95, pot() + plantGreen()) + P('M136,30 l4,-8 l4,8 l8,4 l-8,4 l-4,8 l-4,-8 l-8,-4 Z', '#facc15')), vi: 'Chậu cây lá xanh mướt, tươi tốt.', en: 'A potted plant with fresh dark green leaves.' };
  A['s3-pp-needs-de1:C'] = { svg: small(G(100, 132, 0.95, pot() + plantFruit())), vi: 'Chậu cây trĩu quả đỏ.', en: 'A potted plant full of red fruits.' };

  A['s3-pp-needs-de2'] = { svg: card(
    sun(58, 92, 32) + arrow(104, 92, 124, 92, '#f59e0b', 5) +
    '<defs><clipPath id="t3g1-earth"><circle cx="178" cy="92" r="44"/></clipPath></defs>' +
    C(178, 92, 44, '#60a5fa') + '<g clip-path="url(#t3g1-earth)">' + P('M146,64 q20,-10 30,6 q-6,18 -24,16 q-14,-8 -6,-22 Z M180,104 q18,-6 30,10 q-10,22 -26,16 q-10,-12 -4,-26 Z', '#4ade80', '#15803d', 2) +
    R(178, 40, 50, 110, 0, '#1e3a8a').replace('/>', ' opacity="0.55"/>') + '</g>' + C(178, 92, 44, 'none', INK, 3) +
    P('M140,36 Q178,14 216,36', 'none', '#7c3aed', 4) + P('M208,26 L217,37 L203,40', 'none', '#7c3aed', 4) +
    T(160, 170, 'Ban ngày', 'Daytime', LBL) +
    G(322, 196, 0.85, pot() + plantGreen()) + Q(370, 70, 60), 220),
    vi: 'Mặt Trời chiếu sáng một nửa Trái Đất đang quay; bên phải là chậu cây và dấu hỏi.', en: 'The Sun lights half of the spinning Earth; on the right, a potted plant and a question mark.' };

  /* ---------- chăm sóc cây ---------- */
  var K_AN = ['#38bdf8', '#1e293b', '#1d4ed8', false], K_BI = ['#4ade80', '#78350f', '#334155', false], K_CHI = ['#f472b6', '#1e293b', '#7c3aed', true];
  function kidOf(k, arms) { return kid(k[0], k[1], k[2], k[3], arms); }
  A['s3-pp-care-de1'] = { svg: card(
    P('M0,182 H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z', '#bbf7d0') +
    G(60, 182, 0.95, kidOf(K_AN)) + G(105, 182, 0.6, pot() + plantGreen()) +
    G(180, 182, 0.95, kidOf(K_BI)) + G(225, 182, 0.6, pot() + plantGreen()) +
    G(300, 182, 0.95, kidOf(K_CHI)) + G(345, 182, 0.6, pot() + plantGreen()) +
    T(60, 208, 'An', 'An', LBL) + T(180, 208, 'Bi', 'Bi', LBL) + T(300, 208, 'Chi', 'Chi', LBL) + Q(200, 58, 56), 220),
    vi: 'Ba bạn An, Bi, Chi đứng cạnh ba chậu cây giống nhau, có dấu hỏi.', en: 'Three children, An, Bi and Chi, stand by three identical potted plants, with a question mark.' };
  A['s3-pp-care-de1:A'] = { svg: small(G(52, 134, 1, kidOf(K_AN, [[-22, -32], [34, -60]])) + G(90, 70, 0.7, wateringCan()) +
    drop(134, 62, 0.6) + drop(138, 76, 0.6) + drop(132, 88, 0.6) + G(162, 134, 0.75, pot() + plantGreen())),
    vi: 'Bạn An dùng bình tưới vài giọt nước vào chậu cây.', en: 'An uses a watering can to give the plant a little water.' };
  A['s3-pp-care-de1:B'] = { svg: small(G(56, 134, 1, kidOf(K_BI, [[-22, -32], [40, -76]])) + G(130, 134, 0.9, pot() + plantGreen()) +
    E(104, 60, 11, 7, '#f9a8d4', INK, 2, -20) + P('M160,40 l3,-7 l3,7 l7,3 l-7,3 l-3,7 l-3,-7 l-7,-3 Z', '#facc15')),
    vi: 'Bạn Bi dùng khăn mềm lau lá cây.', en: 'Bi wipes the plant leaves with a soft cloth.' };
  A['s3-pp-care-de1:C'] = { svg: small(E(140, 134, 50, 6, '#7dd3fc', '#0284c7', 2) + G(46, 134, 1, kidOf(K_CHI, [[30, -74], [40, -60]])) + G(82, 56, 0.8, bucket(), 50) +
    P('M100,62 Q126,64 132,88', 'none', '#38bdf8', 10) + G(140, 132, 0.75, pot() + plantGreen()) +
    P('M114,98 Q110,120 104,130 M166,98 Q172,120 178,130', 'none', '#38bdf8', 5)),
    vi: 'Bạn Chi đổ cả xô nước, nước tràn khỏi chậu ra sàn.', en: 'Chi pours a whole bucket; water overflows the pot onto the floor.' };

  A['s3-pp-care-de2'] = { svg: card(
    R(14, 100, 132, 6, 3, '#94a3b8', INK, 2) + P('M24,106 V162 M48,106 V162 M112,106 V162 M136,106 V162', 'none', '#94a3b8', 5) + R(10, 160, 140, 8, 3, '#cbd5e1', INK, 2) +
    G(80, 160, 0.95, pot() + plantGreen() + C(0, -118, 10, '#f472b6', '#be185d', 2) + C(0, -118, 4, '#facc15')) +
    E(80, 116, 22, 3.5, '#e7c9a0') + P('M66,116 l6,-2 l4,3 M88,114 l5,3', 'none', '#a16207', 1.5) +
    T(80, 192, 'Đất khô', 'Dry soil', LBL) +
    P('M160,92 H220', 'none', '#16a34a', 4) + '<defs><clipPath id="t3g1-rise"><rect x="150" y="20" width="80" height="72"/></clipPath></defs><g clip-path="url(#t3g1-rise)">' + sun(190, 92, 20, false) + '</g>' +
    sun(280, 60, 22, false) + P('M262,96 q6,-6 12,0 q6,6 12,0', 'none', '#f97316', 3) +
    P('M360,46 a20,20 0 1 0 18,24 a16,16 0 1 1 -18,-24 Z', '#fde68a', '#ca8a04', 2.5) + P('M336,40 l2,-5 l2,5 l5,2 l-5,2 l-2,5 l-2,-5 l-5,-2 Z', '#facc15') + P('M384,92 l2,-4 l2,4 l4,2 l-4,2 l-2,4 l-2,-4 l-4,-2 Z', '#facc15') +
    T(190, 140, 'Sáng', 'Morning', LBL) + T(280, 140, 'Trưa', 'Noon', LBL) + T(362, 140, 'Đêm', 'Night', LBL), 220),
    vi: 'Chậu hoa ban công đất hơi khô; ba lúc: sáng sớm, giữa trưa, ban đêm.', en: 'A balcony flower pot with dry soil; three times: early morning, noon, night.' };

  /* ================= BÀI s3-animal-parts ================= */
  function scaleSwatch() {
    var s = R(0, 0, 400, 220, 0, '#fb923c');
    for (var r = 0; r < 12; r++) for (var c = 0; c < 22; c++) { var x = c * 18 + (r % 2 ? 9 : 0), y = r * 12; s += P('M' + x + ',' + y + ' a9,9 0 0 0 18,0', '#fdba74', '#c2410c', 2); }
    return s;
  }
  A['s3-ap-cover-de1'] = { svg: card(magnifier(140, 92, 62, scaleSwatch(), 't3g1-lens1') + Q(312, 116, 96) + T(312, 168, 'Lớp vảy', 'Scales', LBL), 220),
    vi: 'Kính lúp soi một mảng vảy cam; bên cạnh là dấu hỏi to.', en: 'A magnifying glass shows a patch of orange scales; a big question mark beside it.' };
  A['s3-ap-cover-de1:A'] = { svg: small(P('M10,118 q20,-8 40,0 t40,0 t40,0 t40,0 t20,0', 'none', '#7dd3fc', 3) + G(104, 64, 0.95, fish('#fb923c', '#f97316')) + C(160, 36, 5, 'none', '#38bdf8', 2) + C(170, 22, 3.5, 'none', '#38bdf8', 2)), vi: 'Con cá chép cam tươi cười bơi trong nước.', en: 'A smiling orange carp swimming.' };
  A['s3-ap-cover-de1:B'] = { svg: small(G(96, 72, 1, cat())), vi: 'Con mèo mướp dễ thương.', en: 'A cute tabby cat.' };
  A['s3-ap-cover-de1:C'] = { svg: small(G(92, 76, 1, duck())), vi: 'Con vịt vàng nhỏ vui vẻ.', en: 'A happy little yellow duck.' };

  A['s3-ap-cover-de2'] = { svg: card(
    P('M0,150 H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z', '#7dd3fc') + P('M20,176 q16,-6 32,0 M240,196 q16,-6 32,0 M300,170 q16,-6 32,0', 'none', '#fff', 3) +
    E(130, 160, 78, 20, '#22c55e', '#15803d', 3) + P('M130,160 L208,154 L196,166 Z', '#7dd3fc') +
    G(126, 116, 0.95, frog()) + T(126, 40, 'Ếch', 'Frog', LBL) +
    bubble(240, 10, 150, 66, 320, 98) + T(315, 40, 'Lông vũ!', 'Feathers!', LBL) +
    G(320, 200, 0.95, kidOf(K_BI, [[-22, -32], [-34, -76]])) + T(262, 210, 'Bi', 'Bi', LBL), 220),
    vi: 'Chú ếch xanh ngồi trên lá sen; bạn Bi chỉ vào ếch và nói ếch có lông vũ.', en: 'A green frog sits on a lily pad; Bi points and says it has feathers.' };

  function finInLens() {
    return R(0, 0, 400, 220, 0, '#bae6fd') + P('M40,60 q20,-8 40,0 t40,0 t40,0 t40,0 M40,150 q20,-8 40,0 t40,0 t40,0 t40,0', 'none', '#fff', 3) +
      P('M96,130 Q110,40 190,48 Q170,90 176,136 Z', '#fb923c', '#c2410c', 3) + P('M104,128 Q128,80 186,58 M120,132 Q140,94 180,82 M140,134 Q156,110 178,108', 'none', '#c2410c', 2.5);
  }
  A['s3-ap-move-de1'] = { svg: card(magnifier(140, 92, 62, finInLens(), 't3g1-lens2') + Q(312, 116, 96) + T(312, 168, 'Vây', 'Fin', LBL), 220),
    vi: 'Kính lúp soi một chiếc vây màu cam; bên cạnh là dấu hỏi to.', en: 'A magnifying glass shows an orange fin; a big question mark beside it.' };
  A['s3-ap-move-de1:A'] = { svg: small(G(108, 80, 0.95, bird('#a16207', '#78350f', '#fde68a'))), vi: 'Chú chim sẻ dang cánh.', en: 'A sparrow spreading its wings.' };
  A['s3-ap-move-de1:B'] = { svg: small(P('M14,124 H186', 'none', '#86efac', 4) + G(96, 76, 1, dog())), vi: 'Chú chó vàng đang chạy.', en: 'A yellow dog running.' };
  A['s3-ap-move-de1:C'] = { svg: small(P('M10,118 q20,-8 40,0 t40,0 t40,0 t40,0 t20,0', 'none', '#7dd3fc', 3) + G(104, 64, 0.95, fish('#38bdf8', '#0284c7'))), vi: 'Con cá xanh có vây và đuôi rõ.', en: 'A blue fish with clear fins and tail.' };

  A['s3-ap-move-de2'] = { svg: card(
    P('M0,190 H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z', '#86efac') +
    G(318, 190, 1.15, tree(70, 46, '#f97316')) +
    P('M300,122 Q320,138 340,122 Z', '#a16207', INK, 2.5) + E(313, 122, 4, 3, '#e0f2fe', INK, 1.5) + E(326, 122, 4, 3, '#e0f2fe', INK, 1.5) +
    P('M150,104 Q200,70 240,90', 'none', '#94a3b8', 3, ' stroke-dasharray="6 8"') +
    G(100, 112, 1.05, bird('#f1f5f9', '#cbd5e1', '#fff')) + T(96, 182, 'Bồ câu', 'Pigeon', LBL), 220),
    vi: 'Chim bồ câu trắng dang cánh bay về phía cây có quả chín và tổ chim.', en: 'A white pigeon flies with open wings towards a tree with ripe fruit and a nest.' };

  function snowScene(w, h, small_) {
    var s = R(0, 0, w, h, small_ ? 14 : 16, '#e0f2fe');
    s += P('M0,' + (h * 0.72) + ' Q' + (w * 0.25) + ',' + (h * 0.58) + ' ' + (w * 0.5) + ',' + (h * 0.7) + ' T' + w + ',' + (h * 0.66) + ' V' + (h - 14) + ' Q' + w + ',' + h + ' ' + (w - 14) + ',' + h + ' H14 Q0,' + h + ' 0,' + (h - 14) + ' Z', '#fff', '#93c5fd', 2.5);
    return s;
  }
  function flake(x, y, r) { return P('M' + (x - r) + ',' + y + ' H' + (x + r) + ' M' + (x - r / 2) + ',' + (y - r * 0.87) + ' L' + (x + r / 2) + ',' + (y + r * 0.87) + ' M' + (x + r / 2) + ',' + (y - r * 0.87) + ' L' + (x - r / 2) + ',' + (y + r * 0.87), 'none', '#60a5fa', 2); }
  A['s3-ap-apply-de1'] = { svg: card(
    snowScene(400, 220) + P('M20,160 L56,96 L92,160 Z M300,156 L340,84 L380,156 Z', '#bfdbfe', '#60a5fa', 2.5) + P('M44,118 L56,96 L68,118 Z M328,106 L340,84 L352,106 Z', '#fff') +
    flake(40, 40, 8) + flake(110, 70, 6) + flake(290, 36, 8) + flake(360, 50, 6) + flake(130, 24, 5) + flake(260, 80, 5) +
    R(150, 34, 100, 110, 16, '#fff', '#7c3aed', 3).replace('/>', ' stroke-dasharray="10 7"/>') + Q(200, 118, 76) +
    T(200, 186, 'Băng tuyết', 'Ice and snow', LBL), 220),
    vi: 'Phong cảnh băng tuyết có bông tuyết rơi; giữa là khung dấu hỏi.', en: 'An icy snowy landscape with falling snowflakes; a question-mark frame in the middle.' };
  A['s3-ap-apply-de1:A'] = { svg: small(P('M48,30 H152 Q172,70 152,128 H48 Q28,70 48,30 Z', '#e0f2fe', '#0284c7', 3) + P('M40,60 H160', 'none', '#7dd3fc', 2) + G(100, 92, 0.55, fish('#fbbf24', '#f59e0b')) + P('M60,128 q6,-24 2,-40 M70,128 q-4,-18 4,-30', 'none', '#16a34a', 3)), vi: 'Chú cá vàng nhỏ bơi trong bể.', en: 'A small goldfish in a fish bowl.' };
  A['s3-ap-apply-de1:B'] = { svg: small(snowScene(200, 140, true) + G(100, 72, 0.95, polarBear())), vi: 'Chú gấu trắng lông dày, cười vui.', en: 'A happy white bear with thick fur.' };
  A['s3-ap-apply-de1:C'] = { svg: small(sun(164, 30, 14, false) + E(96, 112, 76, 20, '#a8a29e', '#57534e', 3) + G(92, 82, 1, lizard())), vi: 'Chú thằn lằn nằm trên tảng đá nắng.', en: 'A little lizard on a sunny rock.' };

  A['s3-ap-apply-de2'] = { svg: card(
    P('M0,160 H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z', '#a16207') + P('M0,160 H400', 'none', '#16a34a', 6) +
    G(90, 182, 0.55, roots('#fde68a')) + G(90, 162, 1, tree(56, 38, '#fb923c')) +
    G(236, 132, 0.85, rabbit()) + P('M190,140 q-6,-10 0,-20 M178,146 q-6,-12 0,-24', 'none', '#94a3b8', 3) +
    bubble(176, 4, 160, 62, 334, 90) + T(256, 31, 'Cây tự chạy!', 'Trees run!', LBL) +
    G(356, 160, 0.82, kidOf(['#facc15', '#1e293b', '#0d9488', true], [[-30, -70], [22, -32]])), 220),
    vi: 'Cây cam bám rễ trong đất, chú thỏ nhảy; bạn Hà nói cây tự chạy.', en: 'An orange tree rooted in soil, a hopping rabbit; Ha says trees can run.' };

  /* trò chơi: lớp bao phủ cơ thể */
  A['s3-ap-cover-game1:1'] = { svg: small(G(92, 74, 1, duck())), vi: 'Chú vịt vàng tươi cười.', en: 'A smiling yellow duck.' };
  A['s3-ap-cover-game1:2'] = { svg: small(G(104, 70, 0.95, rooster())), vi: 'Chú gà trống nhiều màu.', en: 'A colourful rooster.' };
  A['s3-ap-cover-game1:3'] = { svg: small(P('M10,118 q20,-8 40,0 t40,0 t40,0 t40,0 t20,0', 'none', '#7dd3fc', 3) + G(104, 64, 0.95, fish('#f97316', '#ea580c'))), vi: 'Con cá chép cam bơi vui.', en: 'An orange carp swimming happily.' };
  A['s3-ap-cover-game1:4'] = { svg: small(G(94, 80, 1, snake())), vi: 'Chú rắn xanh dễ thương.', en: 'A cute green snake.' };
  A['s3-ap-cover-game1:5'] = { svg: small(G(96, 72, 1, cat())), vi: 'Chú mèo mướp cười vui.', en: 'A happy tabby cat.' };
  A['s3-ap-cover-game1:6'] = { svg: small(P('M14,124 H186', 'none', '#86efac', 4) + G(92, 76, 1, dog())), vi: 'Chú chó vàng vẫy đuôi.', en: 'A yellow dog wagging its tail.' };

  /* ================= BÀI s3-use-wisely ================= */
  A['s3-uw-use-de1'] = { svg: card(
    R(10, 148, 380, 18, 6, '#d97706', INK, 3) + R(30, 166, 16, 46, 3, '#b45309', INK, 2.5) + R(354, 166, 16, 46, 3, '#b45309', INK, 2.5) +
    G(80, 108, 0.95, riceBowl()) + G(200, 136, 1, plate(56, 14) + G(0, -6, 0.9, eggHalves())) + G(320, 136, 1, plate(56, 14) + G(0, -6, 0.9, greens())) +
    T(80, 36, 'Cơm', 'Rice', LBL) + T(200, 36, 'Trứng', 'Egg', LBL) + T(320, 36, 'Rau xanh', 'Greens', LBL), 220),
    vi: 'Bàn ăn bày ba món: bát cơm, đĩa trứng luộc, đĩa rau xanh.', en: 'A table with three dishes: rice, boiled egg, green vegetables.' };
  A['s3-uw-use-de1:A'] = { svg: small(G(100, 84, 1, plate(70, 18)) + G(100, 74, 1.2, eggHalves())), vi: 'Quả trứng luộc bổ đôi, lòng đỏ vàng tươi.', en: 'A boiled egg cut in half with a bright yellow yolk.' };
  A['s3-uw-use-de1:B'] = { svg: small(G(100, 84, 1.25, riceBowl())), vi: 'Bát cơm trắng nóng hổi.', en: 'A bowl of hot white rice.' };
  A['s3-uw-use-de1:C'] = { svg: small(G(100, 84, 1, plate(76, 22)) + G(100, 78, 1.35, greens())), vi: 'Đĩa rau cải xanh tươi.', en: 'A plate of fresh green vegetables.' };

  A['s3-uw-use-de2'] = { svg: card(
    R(10, 150, 380, 16, 6, '#d97706', INK, 3) + R(30, 166, 16, 46, 3, '#b45309', INK, 2.5) + R(354, 166, 16, 46, 3, '#b45309', INK, 2.5) +
    G(140, 108, 1, notebookOpen(160, 70, '#3b82f6')) + G(262, 144, 0.7, pencil()) +
    T(140, 32, 'Quyển vở', 'Notebook', LBL) + arrow(236, 104, 290, 104, '#64748b', 6) + Q(338, 130, 88), 220),
    vi: 'Quyển vở ô li mở trên bàn học, cạnh bút chì; mũi tên chỉ dấu hỏi.', en: 'An open squared notebook on a desk next to a pencil; arrow to a question mark.' };

  function plane(x, y, rot, col) { return G(x, y, 1, P('M-22,0 L22,-8 L-6,8 Z', col || '#fff', INK, 2) + P('M-6,8 L-2,2 L22,-8', 'none', INK, 1.5), rot); }
  A['s3-uw-save-de1'] = { svg: card(
    P('M0,176 H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z', '#fde68a') + R(260, 20, 120, 70, 6, '#166534', '#78350f', 5) +
    G(110, 176, 1.1, kidOf(['#fb923c', '#1e293b', '#1d4ed8', false], [[-28, -46], [30, -56]])) +
    G(98, 128, 0.5, notebookOpen(70, 46, '#3b82f6')) + G(150, 104, 1, R(-14, -18, 28, 36, 2, '#fff', '#94a3b8', 2), 18) + P('M136,92 l6,4 l-4,5 l6,4', 'none', '#94a3b8', 2) +
    plane(196, 190, -10) + plane(250, 198, 15) + plane(300, 186, -25) + plane(350, 200, 8) + plane(60, 198, 170) + plane(220, 130, -20) +
    G(30, 200, 0.5, R(-14, -18, 28, 36, 2, '#fff', '#94a3b8', 2), -30) + G(170, 206, 0.5, R(-14, -18, 28, 36, 2, '#fff', '#94a3b8', 2), 40) +
    T(320, 120, 'Xé vở', 'Tearing pages', LBL), 220),
    vi: 'Bạn nhỏ xé trang vở trắng gấp máy bay giấy, vứt đầy sàn lớp.', en: 'A child tears blank notebook pages into paper planes and leaves them all over the floor.' };

  function birdBright() { return bird('#ef4444', '#2563eb', '#fde047'); }
  A['s3-uw-save-de2'] = { svg: card(
    P('M0,190 H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z', '#86efac') +
    G(30, 190, 0.8, tree(80, 40)) + G(226, 190, 0.7, tree(80, 40)) +
    P('M60,110 H200', 'none', '#92400e', 6) + G(100, 92, 0.6, birdBright()) +
    P('M130,190 L150,120 L210,120 L226,190 Z', 'rgba(148,163,184,0.25)', '#475569', 3) +
    P('M140,155 H218 M135,172 H222 M145,138 H214 M165,120 L158,190 M180,120 L180,190 M195,120 L202,190 M150,120 L138,190 M210,120 L218,190', 'none', '#475569', 1.6) +
    T(110, 36, 'Chim quý', 'Rare bird', LBL) +
    bubble(244, 6, 150, 64, 320, 94) + T(319, 34, 'Bắt hết!', 'Catch them!', LBL) +
    G(334, 186, 0.85, kidOf(['#a78bfa', '#1e293b', '#334155', false], [[-30, -66], [22, -32]])) + T(372, 210, 'Tú', 'Tú', LBL), 220),
    vi: 'Chim rừng sặc sỡ đậu cạnh lưới bẫy trong rừng; bạn Tú bảo cứ bắt.', en: 'A colourful forest bird sits near a trap net; Tu says to catch it.' };

  function bowlSoup() { return P('M-26,0 Q-24,22 0,22 Q24,22 26,0 Z', '#fbbf24', INK, 2.5) + E(0, 0, 26, 6, '#86efac', INK, 2) + E(-6, -1, 5, 2, '#16a34a') + E(8, 1, 4, 2, '#16a34a'); }
  function braisedFish() { return E(0, 4, 40, 12, '#e2e8f0', '#64748b', 2.5) + P('M-26,2 Q0,-14 22,2 Q0,14 -26,2 Z M22,2 L34,-6 L32,8 Z', '#b45309', INK, 2) + C(-14, 0, 2, '#fff'); }
  A['s3-uw-apply-de1'] = { svg: card(
    E(200, 152, 182, 52, '#f59e0b', INK, 3) + E(200, 146, 168, 44, '#fcd34d') +
    G(92, 138, 0.85, riceBowl()) + G(200, 118, 1, bowlSoup()) + G(300, 140, 1, braisedFish()) +
    G(200, 170, 1, plate(46, 12) + G(0, -4, 0.75, greens())) + P('M120,176 L166,190 M122,182 L168,194', 'none', '#92400e', 3) +
    T(200, 36, 'Mâm cơm nhà', 'Family meal', LBL), 220),
    vi: 'Mâm cơm gia đình có cơm, canh, cá kho và rau xào.', en: 'A family meal tray with rice, soup, braised fish and vegetables.' };
  A['s3-uw-apply-de1:A'] = { svg: small(
    G(84, 92, 1, P('M-42,0 Q-42,-36 -24,-40 Q-12,-22 2,-30 Q14,-46 28,-38 Q42,-30 42,0 Z', '#fff', '#94a3b8', 2.5) + C(-14, -22, 8, '#b45309', INK, 2) + C(12, -30, 7, '#b45309', INK, 2) + E(0, -8, 14, 6, '#16a34a', INK, 2) +
      P('M-42,0 Q-40,34 0,34 Q40,34 42,0 Z', '#60a5fa', INK, 3)) +
    E(148, 120, 5, 3, '#fff', '#94a3b8', 1.5) + E(160, 112, 5, 3, '#fff', '#94a3b8', 1.5) + E(170, 124, 5, 3, '#fff', '#94a3b8', 1.5) + E(140, 108, 7, 4, '#b45309', INK, 1.5) +
    L(130, 56, 180, 90, '#92400e', 3) + L(136, 50, 186, 84, '#92400e', 3)),
    vi: 'Bát cơm xới đầy ắp, ăn dở bỏ lại, cơm rơi vãi.', en: 'An overfilled bowl left half-eaten, with rice spilled around it.' };
  A['s3-uw-apply-de1:B'] = { svg: small(G(64, 134, 1, kidOf(K_AN, [[-22, -32], [36, -56]])) + G(128, 86, 0.8, P('M-38,0 Q-30,-14 0,-16 Q30,-14 38,0 Z', '#fff', '#94a3b8', 2) + P('M-42,0 Q-40,34 0,34 Q40,34 42,0 Z', '#60a5fa', INK, 3)) + L(112, 40, 140, 70, '#92400e', 3) + L(120, 38, 146, 68, '#92400e', 3) +
    P('M164,40 l3,-7 l3,7 l7,3 l-7,3 l-3,7 l-3,-7 l-7,-3 Z', '#facc15')),
    vi: 'Bạn nhỏ cầm bát cơm vừa đủ, ăn ngon lành.', en: 'A child holds a bowl with just enough rice and enjoys it.' };
  A['s3-uw-apply-de1:C'] = { svg: small(G(70, 86, 1, plate(54, 18) + C(-20, -4, 11, '#b45309', INK, 2) + C(4, -8, 12, '#92400e', INK, 2) + C(22, 2, 10, '#b45309', INK, 2) + C(-2, 8, 10, '#a16207', INK, 2)) +
    G(164, 42, 0.72, plate(46, 14) + greens()) + arrow(124, 70, 144, 56, '#64748b', 4)),
    vi: 'Đĩa đầy thịt ở gần, đĩa rau xanh bị đẩy ra xa.', en: 'A plate full of meat nearby; the plate of greens pushed far away.' };

  A['s3-uw-apply-de2'] = { svg: card(
    R(80, 66, 240, 120, 8, '#10b981', INK, 3) +
    R(88, 70, 110, 108, 3, '#fff', '#94a3b8', 1.5) + R(202, 70, 110, 108, 3, '#fff', '#94a3b8', 1.5) +
    P('M96,84 H190 M96,98 H180 M96,112 H186 M96,126 H170', 'none', '#2563eb', 2) +
    P('M210,84 H304 M210,98 H304 M210,112 H304 M210,126 H304 M210,140 H304 M210,154 H304 M210,168 H304', 'none', '#bfdbfe', 1.5) +
    P('M312,72 v108 M316,74 v106 M320,76 v104', 'none', '#cbd5e1', 2) + L(200, 68, 200, 180, INK, 2.5) +
    T(200, 36, 'Còn 20 trang', '20 pages left', LBL) + G(258, 196, 0.8, pencil(), 0), 220),
    vi: 'Quyển vở mở ở phần cuối, còn nhiều trang trắng chưa viết.', en: 'A notebook opened near the end, with many blank pages left.' };

  /* trò chơi: nguồn thực vật hay động vật */
  A['s3-uw-use-game1:1'] = { svg: small(G(100, 72, 1, notebookOpen(130, 84, '#22c55e'))), vi: 'Quyển vở mở trang giấy trắng.', en: 'An open notebook with white pages.' };
  A['s3-uw-use-game1:2'] = { svg: small(G(100, 84, 1, plate(70, 18)) + G(100, 74, 1.2, eggHalves())), vi: 'Quả trứng luộc bổ đôi.', en: 'A boiled egg cut in half.' };
  A['s3-uw-use-game1:3'] = { svg: small(G(100, 84, 1, plate(76, 22)) + G(100, 78, 1.35, greens())), vi: 'Đĩa rau cải xanh tươi.', en: 'A plate of fresh green vegetables.' };
  A['s3-uw-use-game1:4'] = { svg: small(G(100, 82, 1, milkCarton())), vi: 'Hộp sữa tươi có hình chú bò.', en: 'A milk carton with a cow on it.' };
})(typeof window === 'undefined' ? globalThis : window);
