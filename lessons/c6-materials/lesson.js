/* c6-materials — Một số vật liệu và nguyên liệu
 * (KHTN 6, Chương III Bài 12–13, Kết nối tri thức; trang 42–49).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * Facts checked on 2026-12-25:
 * - Acid test: limestone fizzes well, but marble, chalk and sandstone with calcite cement fizz too: https://geology.com/minerals/acid-test.shtml
 * - Batteries: many kinds must stay out of bins, they can start fires, collection points and shops take them: https://www.epa.gov/recycle/used-household-batteries ;
 *   never take apart, crush or burn them: https://energizer.com/eu/uk/?p=3657 (read as a search extract)
 * - PET drink bottles lost their shape in hot storage, and heat is the main thing that makes them release more antimony: https://pmc.ncbi.nlm.nih.gov/articles/PMC10609323/ ;
 *   amorphous PET softens at about 76 °C, so boiling water is too hot for it: https://patents.google.com/patent/US5281387A/en
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#b91c1c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- drawing helpers: every picture is 400 wide, VI letters 23, EN 18 ---------- */
  function P(d, fill, edge, sw) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (edge || 'none') + '" stroke-width="' + (sw || 3) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function C(x, y, r, fill, edge, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || 'none') + '" stroke="' + (edge || 'none') + '" stroke-width="' + (sw || 3) + '"/>'; }
  function E(x, y, a, b, fill, edge, sw) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + (fill || 'none') + '" stroke="' + (edge || 'none') + '" stroke-width="' + (sw || 3) + '"/>'; }
  function R(x, y, w, h, fill, edge, r, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + fill + '" stroke="' + (edge || 'none') + '" stroke-width="3"/>'; }
  function T(x, y, vi, en, fill, gap) {   // gap = distance from the VI line down to the EN line
    function one(cls, dy, size, text, col) { return '<text' + cls + ' x="' + x + '" y="' + (y + dy) + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + col + '">' + text + '</text>'; }
    if (!en) return one('', 0, 23, vi, fill || INK);
    return '<g class="bi-svg">' + one(' class="vi"', 0, 23, vi, fill || INK) + one(' class="en"', gap || 25, 18, en, MUTED) + '</g>';
  }
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  function card(h, inner, up) {   // up = how far the drawing is moved up
    if (up) { h -= up; inner = at(0, -up, 1, inner); }
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function arrow(x1, x2, y) { return P('M' + x1 + ',' + y + ' L' + x2 + ',' + y + ' M' + (x2 - 11) + ',' + (y - 9) + ' L' + x2 + ',' + y + ' L' + (x2 - 11) + ',' + (y + 9), null, MUTED, 5); }
  function floor(y) { return P('M24,' + y + ' L376,' + y, null, '#a8a29e', 4); }

  /* ---------- objects ---------- */
  function pot(x, y, handles) {   // a pot standing on y, centre x
    return P('M' + (x - 62) + ',' + (y - 66) + ' L' + (x - 56) + ',' + y + ' L' + (x + 56) + ',' + y + ' L' + (x + 62) + ',' + (y - 66) + ' Z', '#cbd5e1', '#475569') +
      P('M' + (x - 68) + ',' + (y - 68) + ' Q' + x + ',' + (y - 92) + ' ' + (x + 68) + ',' + (y - 68) + ' Z', '#e2e8f0', '#475569') + C(x, y - 88, 7, '#475569') +
      P('M' + (x - 62) + ',' + (y - 50) + ' L' + (x - 88) + ',' + (y - 50) + ' L' + (x - 88) + ',' + (y - 34) + ' L' + (x - 60) + ',' + (y - 34), null, handles, 9) +
      P('M' + (x + 62) + ',' + (y - 50) + ' L' + (x + 88) + ',' + (y - 50) + ' L' + (x + 88) + ',' + (y - 34) + ' L' + (x + 60) + ',' + (y - 34), null, handles, 9);
  }
  function flames(x, y, n) { var s = ''; for (var i = 0; i < n; i++) { var a = x + (i - (n - 1) / 2) * 22; s += P('M' + (a - 8) + ',' + y + ' Q' + (a - 10) + ',' + (y - 12) + ' ' + a + ',' + (y - 22) + ' Q' + (a + 10) + ',' + (y - 12) + ' ' + (a + 8) + ',' + y + ' Z', '#60a5fa', BLUE, 2); } return s; }
  /** 1.5 V cell, bulb and a gap between two clips; thing = what closes the gap ('key' | 'ruler' | ''). */
  function circuit(thing) {
    var on = thing === 'key', s = P('M96,150 L60,150 L60,58 L172,58 M228,58 L340,58 L340,150 L262,150 M138,150 L238,150', null, '#475569', 5);
    s += R(96, 136, 42, 28, '#fbbf24', '#92400e', 4) + R(138, 143, 7, 14, '#92400e') + T(117, 192, '1,5 V', '1.5 V');
    if (on) s += P('M250,108 L250,96 M282,122 L292,114 M218,122 L208,114', null, '#f59e0b', 4);
    s += C(250, 142, 22, on ? '#fde047' : '#e2e8f0', '#475569') + P('M241,152 L246,136 L254,136 L259,152', null, '#475569', 2.5);
    s += C(172, 58, 7, '#475569') + C(228, 58, 7, '#475569');
    if (thing === 'key') s += P('M184,58 L244,58 M226,58 L226,72 M238,58 L238,70', null, '#475569', 11) + P('M184,58 L244,58 M226,58 L226,72 M238,58 L238,70', null, '#cbd5e1', 6) + C(164, 58, 17, '#cbd5e1', '#475569') + C(160, 58, 6, '#f8fafc', '#475569');
    if (thing === 'ruler') s += R(150, 44, 100, 28, '#fdba74', ORANGE, 3) + P('M162,44 L162,56 M176,44 L176,52 M190,44 L190,56 M204,44 L204,52 M218,44 L218,56 M232,44 L232,52', null, ORANGE, 2.5);
    return s;
  }
  function rocks(x, y, fill, edge, dots) {
    return P('M' + (x - 48) + ',' + y + ' L' + (x - 40) + ',' + (y - 34) + ' L' + (x - 12) + ',' + (y - 40) + ' L' + (x + 2) + ',' + (y - 8) + ' L' + (x - 4) + ',' + y + ' Z', fill, edge) +
      P('M' + (x - 2) + ',' + y + ' L' + (x + 6) + ',' + (y - 28) + ' L' + (x + 34) + ',' + (y - 32) + ' L' + (x + 48) + ',' + y + ' Z', fill, edge) +
      P('M' + (x - 22) + ',' + (y - 38) + ' L' + (x - 10) + ',' + (y - 64) + ' L' + (x + 16) + ',' + (y - 62) + ' L' + (x + 24) + ',' + (y - 34) + ' L' + (x + 4) + ',' + (y - 26) + ' Z', fill, edge) +
      [[-28, -18], [22, -14], [2, -48]].map(function (d) { return C(x + d[0], y + d[1], 4.5, dots); }).join('');
  }
  function beam(x, y) { return P('M' + (x - 50) + ',' + (y - 50) + ' L' + (x + 50) + ',' + (y - 50) + ' L' + (x + 50) + ',' + (y - 38) + ' L' + (x + 8) + ',' + (y - 38) + ' L' + (x + 8) + ',' + (y - 12) + ' L' + (x + 50) + ',' + (y - 12) + ' L' + (x + 50) + ',' + y + ' L' + (x - 50) + ',' + y + ' L' + (x - 50) + ',' + (y - 12) + ' L' + (x - 8) + ',' + (y - 12) + ' L' + (x - 8) + ',' + (y - 38) + ' L' + (x - 50) + ',' + (y - 38) + ' Z', '#94a3b8', '#334155'); }
  function can(x, y, crushed) {
    if (crushed) return P('M' + (x - 14) + ',' + (y - 38) + ' L' + (x + 12) + ',' + (y - 42) + ' L' + (x + 8) + ',' + (y - 24) + ' L' + (x + 17) + ',' + (y - 2) + ' L' + (x - 12) + ',' + y + ' L' + (x - 7) + ',' + (y - 20) + ' Z', '#cbd5e1', '#475569');
    return R(x - 14, y - 50, 28, 48, '#cbd5e1', '#475569', 5) + R(x - 14, y - 36, 28, 18, '#f87171', '#475569') + E(x, y - 50, 11, 4, '#f1f5f9', '#475569', 2);
  }
  function glass(x, y) { return P('M' + (x - 28) + ',' + (y - 72) + ' L' + (x - 21) + ',' + y + ' L' + (x + 21) + ',' + y + ' L' + (x + 28) + ',' + (y - 72), '#e0f2fe', '#0369a1', 4) + P('M' + (x - 13) + ',' + (y - 56) + ' L' + (x - 10) + ',' + (y - 16), null, '#ffffff', 5); }
  function bottle(x, y) {
    return R(x - 11, y - 130, 22, 14, '#3b82f6', BLUE, 3) + P('M' + (x - 9) + ',' + (y - 116) + ' L' + (x - 9) + ',' + (y - 106) + ' Q' + (x - 32) + ',' + (y - 94) + ' ' + (x - 32) + ',' + (y - 76) + ' L' + (x - 32) + ',' + (y - 6) + ' Q' + (x - 32) + ',' + y + ' ' + (x - 26) + ',' + y + ' L' + (x + 26) + ',' + y + ' Q' + (x + 32) + ',' + y + ' ' + (x + 32) + ',' + (y - 6) + ' L' + (x + 32) + ',' + (y - 76) + ' Q' + (x + 32) + ',' + (y - 94) + ' ' + (x + 9) + ',' + (y - 106) + ' L' + (x + 9) + ',' + (y - 116) + ' Z', '#dbeafe', '#475569') +
      P('M' + (x - 30) + ',' + (y - 70) + ' L' + (x + 30) + ',' + (y - 70) + ' M' + (x - 30) + ',' + (y - 22) + ' L' + (x + 30) + ',' + (y - 22), null, '#93c5fd', 3);
  }
  function sack(x, y) { return P('M' + (x - 30) + ',' + y + ' Q' + (x - 38) + ',' + (y - 34) + ' ' + (x - 28) + ',' + (y - 64) + ' L' + (x + 28) + ',' + (y - 64) + ' Q' + (x + 38) + ',' + (y - 34) + ' ' + (x + 30) + ',' + y + ' Z', '#d6d3d1', '#57534e') + P('M' + (x - 24) + ',' + (y - 54) + ' L' + (x + 24) + ',' + (y - 54), null, '#57534e', 2.5); }

  /* ---------- pictures ---------- */
  var picHook = card(214, flames(200, 174, 5) + pot(200, 148, '#475569') + P('M130,176 L270,176', null, '#475569', 6) +
    T(68, 40, 'quai nồi', 'handle') + P('M84,72 L106,90', null, MUTED, 3) + T(338, 160, 'đáy nồi', 'base') + P('M262,150 L276,150', null, MUTED, 3) + C(322, 52, 24, '#ffffff', RED) + T(322, 60, '?', '', RED));
  var picWood = card(200, floor(140) + E(66, 118, 20, 20, '#fde68a', '#78350f') + P('M66,98 L140,98 L140,138 L66,138', '#a16207', '#78350f') + E(66, 118, 20, 20, '#fcd9a0', '#78350f') + C(66, 118, 9, null, '#b45309', 2.5) + arrow(168, 214, 104) +
    P('M240,72 L364,72 L364,86 L240,86 Z', '#d6a25e', '#78350f') + P('M254,88 L254,138 M350,88 L350,138', null, '#78350f', 8) + T(96, 164, 'gỗ', 'wood') + T(302, 164, 'cái bàn', 'table'), 44);
  var picKey = card(226, circuit('key') + T(200, 32, 'chìa khoá', 'key', INK, 72));
  var picRuler = card(226, circuit('ruler') + T(200, 32, 'thước nhựa', 'plastic ruler', INK, 72));
  var picGap = card(226, circuit('') + T(200, 66, '?', '', RED));
  function spoon(x, hot, wood) { var e = wood ? '#78350f' : '#475569'; return P('M' + x + ',150 L' + (x + 14) + ',30', null, e, 13) + P('M' + x + ',150 L' + (x + 14) + ',30', null, wood ? '#d6a25e' : hot ? '#fb7185' : '#cbd5e1', 7); }
  var picSpoons = card(236, floor(174) + spoon(164, true) + spoon(222, false, true) + P('M130,84 L138,172 L262,172 L270,84', '#bfdbfe', '#475569', 4) + P('M132,100 L268,100', null, '#3b82f6', 3) + P('M206,40 Q212,30 206,20 M160,44 Q154,34 160,24', null, RED, 3.5) +
    T(76, 40, 'kim loại', 'metal', RED) + T(318, 40, 'gỗ', 'wood') + T(200, 200, 'nước nóng', 'hot water', BLUE));
  function band(y, w) { return E(250, y, w, 13, null, '#1e293b', 11) + E(250, y, w, 13, null, '#f87171', 6); }
  var picRubber = card(222, T(74, 36, 'lúc đầu', 'at first') + band(38, 40) + T(74, 104, 'kéo ra', 'stretched') + band(106, 104) + T(74, 172, 'buông ra', 'let go') + band(174, 40));
  var picMetals = card(196, P('M20,100 Q28,128 62,128 Q96,128 104,100 Z', '#e2e8f0', '#64748b') + P('M106,98 L128,84', null, '#64748b', 8) + P('M14,98 L108,98', null, '#64748b', 5) +
    [0, 1, 2].map(function (i) { return E(200, 82 + i * 17, 36, 13, null, '#9a3412', 9) + E(200, 82 + i * 17, 36, 13, null, '#ea580c', 5); }).join('') +
    P('M326,62 L350,62 L350,72 L343,72 L343,116 L338,130 L333,116 L333,72 L326,72 Z', '#94a3b8', '#334155') + C(337, 84, 5, '#b45309') + C(341, 98, 5, '#b45309') + C(336, 110, 4, '#b45309') + C(344, 67, 4, '#b45309') +
    T(64, 162, 'nhôm', 'aluminium') + T(200, 162, 'đồng', 'copper') + T(338, 162, 'sắt', 'iron'), 40);
  var picSand = card(200, floor(140) + P('M34,138 Q62,120 88,82 Q116,120 146,138 Z', '#fde68a', '#b45309') + [[70, 126], [88, 106], [104, 124], [90, 130], [118, 132]].map(function (d) { return C(d[0], d[1], 2.5, '#b45309'); }).join('') + arrow(170, 220, 106) + glass(300, 137) + T(90, 164, 'cát', 'sand') + T(300, 164, 'thuỷ tinh', 'glass'), 44);
  var picOre = card(200, floor(140) + rocks(92, 138, '#a8765a', '#5b2c12', '#ef4444') + arrow(166, 220, 106) + beam(300, 138) + T(92, 164, 'quặng sắt', 'iron ore') + T(300, 164, 'thép', 'steel'), 50);
  var picLime = card(212, floor(152) + P('M12,150 L38,96 L60,110 L84,66 L112,118 L124,150 Z', '#cbd5e1', '#475569') + P('M52,140 L60,124 M86,96 L92,118 M88,134 L100,140', null, '#64748b', 3) + arrow(134, 164, 112) +
    P('M180,150 Q188,118 218,110 Q248,118 256,150 Z', '#ffffff', '#64748b') + P('M200,140 L210,130 M226,138 L236,132', null, '#94a3b8', 3) + sack(330, 150) + T(66, 176, 'đá vôi', 'limestone') + T(206, 176, 'vôi sống', 'quicklime') + T(338, 176, 'xi măng', 'cement'), 44);
  var picMine = card(200, R(0, 0, 400, 60, '#e0f2fe', null, 14) + P('M0,58 L70,58 L96,92 L128,92 L152,128 L184,128 L204,162 L284,162 L300,128 L330,128 L346,92 L372,92 L384,58 L400,58 L400,200 L0,200 Z', '#c08457', '#7c2d12') +
    P('M216,160 L216,142 L252,142 L252,160 Z', '#fbbf24', '#92400e') + R(254, 146, 14, 14, '#fef3c7', '#92400e', 2) + C(228, 162, 6, INK) + C(260, 162, 6, INK) + P('M30,56 L30,40 L54,40 L54,56 Z', '#fbbf24', '#92400e') + P('M54,44 L82,24 L104,52', null, '#92400e', 6) + P('M96,50 L112,50 L108,64 L98,62 Z', '#64748b', INK));
  var pic3R = card(204, [8, 138, 268].map(function (x) { return R(x, 8, 124, 132, '#ffffff', '#94a3b8', 12, 'r3-card'); }).join('') +
    P('M44,62 L96,62 L102,124 L38,124 Z', '#fed7aa', ORANGE) + P('M56,62 Q56,32 70,32 Q84,32 84,62', null, ORANGE, 4) + P('M50,92 L90,92', null, ORANGE, 3) +
    P('M172,66 L176,126 L224,126 L228,66 Z', '#bbf7d0', GREEN) + P('M186,64 L180,26 M200,64 L200,20 M214,64 L222,28', null, '#f59e0b', 6) +
    P('M308,58 A34,34 0 0 1 356,54 M358,34 L357,55 L336,54 M364,76 A34,34 0 0 1 336,110 M352,118 L335,110 L344,94 M312,102 A34,34 0 0 1 298,78 M286,92 L298,77 L314,88', null, GREEN, 6) +
    T(71.5, 166, 'giảm dùng', 'reduce') + T(201, 166, 'dùng lại', 'reuse') + T(332, 166, 'tái chế', 'recycle'));
  var picCans = card(204, floor(140) + can(38, 138, true) + can(70, 138, true) + can(102, 138, true) + arrow(126, 156, 108) + P('M168,84 L176,136 L236,136 L244,84 Z', '#78716c', '#292524') + E(206, 84, 38, 9, '#fb923c', '#c2410c') + P('M192,66 Q186,56 192,46 M218,66 Q224,56 218,46', null, '#f97316', 4) + arrow(256, 286, 108) + can(318, 138) + can(356, 138) +
    T(68, 168, 'lon cũ', 'old cans') + T(206, 168, 'nấu chảy', 'melted') + T(338, 168, 'lon mới', 'new cans'), 26);
  var picTyre = card(190, P('M10,160 L390,160', null, '#78716c', 6) + C(150, 98, 56, '#334155', INK) + C(150, 98, 32, '#cbd5e1', '#475569') + C(150, 98, 7, '#475569') + P('M150,68 L150,128 M120,98 L180,98 M129,77 L171,119 M171,77 L129,119', null, '#475569', 3) + arrow(226, 268, 98) + P('M290,158 L296,140 L316,134 L334,146 L338,158 Z', '#a8a29e', '#57534e'));
  var picBottle = card(210, floor(152) + bottle(86, 150) + bottle(158, 150) + P('M284,52 L314,102 L254,102 Z', '#ffffff', GREEN, 5) + T(284, 97, '1') + T(284, 130, 'PETE') + T(122, 176, 'chai đã uống hết', 'empty bottles'));
  var picSum = card(220, at(20, 4, 1, rocks(56, 100, '#a8765a', '#5b2c12', '#ef4444')) + arrow(138, 166, 74) + at(66, 14, 0.8, beam(205, 106)) + arrow(284, 306, 74) + P('M322,48 L328,98 L372,98 L378,48 Z', '#cbd5e1', '#475569') + P('M316,48 L384,48', null, '#475569', 6) +
    P('M350,28 Q290,4 234,34 M250,22 L234,34 L252,42', null, GREEN, 5) + T(86, 136, 'nguyên liệu', 'raw material') + T(229, 136, 'vật liệu', 'material') + T(343, 136, 'đồ dùng', 'object') + T(200, 184, 'cũ hỏng thì tái chế', 'worn out: recycle', GREEN));

  KL.registerLesson({
    id: 'c6-materials',
    version: 2,
    minutes: 30,
    summary: q('Vì sao nồi kim loại lại có quai nhựa, và cái nồi ấy bắt đầu từ thứ gì trong lòng đất?',
      'Why does a metal pot have plastic handles, and what in the ground did that pot start from?'),

    terms: [
      { vi: 'vật liệu', en: 'material', note: q('chất dùng để làm ra đồ vật, như kim loại, nhựa, gỗ, thuỷ tinh, cao su, gốm', 'what objects are made of, such as metal, plastic, wood, glass, rubber, ceramic') },
      { vi: 'nguyên liệu', en: 'raw material', note: q('thứ chưa qua chế biến, đem chế biến thành vật liệu hay sản phẩm, như quặng, cát, đá vôi', 'something not yet processed that is turned into materials or goods, such as ore, sand, limestone') },
      { vi: 'quặng', en: 'ore', note: q('đất đá chứa nhiều chất có ích, đáng để khai thác, như quặng sắt', 'rock with enough of a useful substance to be worth mining, such as iron ore') },
      { vi: 'chu trình 3R', en: '3R cycle', note: q('giảm dùng, dùng lại, tái chế', 'reduce, reuse, recycle') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Một số vật liệu', en: 'Some materials' }, url: 'https://www.youtube.com/watch?v=Y0baIKE8GL4' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Một số nguyên liệu', en: 'Some raw materials' }, url: 'https://www.youtube.com/watch?v=uE9OG5UF-2I' },
      { kind: 'video', lang: 'vi', source: 'BÀI GIẢNG KHOA HỌC TỰ NHIÊN', verified: '2026-12-17', title: { vi: 'Vật liệu quanh em', en: 'Materials around you' }, url: 'https://www.youtube.com/watch?v=cmXwGuWcvXg' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Properties of materials for kids (tiếng Anh)', 'Properties of materials for kids (English)'), url: search('properties of everyday materials conductors insulators kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Reduce Reuse Recycle 3R (tiếng Anh)', 'Reduce Reuse Recycle 3R (English)'), url: search('reduce reuse recycle 3R for kids science') }
    ],

    steps: {
      hook: {
        scenario: q('Xưởng có một tấm thép và một miếng nhựa cứng để làm chiếc nồi nấu canh.', 'A workshop has a sheet of steel and a piece of hard plastic to make a soup pot.'),
        figure: { svg: picHook, alt: q('Chiếc nồi đặt trên lửa, có chỉ quai nồi và đáy nồi, kèm một dấu hỏi.', 'A pot over a flame, with the handle and the base pointed out and a question mark.') },
        text: q('Mỗi phần của chiếc nồi làm một việc khác nhau.', 'Each part of the pot has a different job.'),
        prompt: q('Theo con, nên dùng nhựa ở phần nào của nồi?', 'Which part of the pot should be plastic?'),
        options: [
          { text: q('Đáy nồi, vì nhựa nhẹ hơn thép', 'The base, as plastic is lighter') },
          { text: q('Quai nồi, vì nhựa nóng lên chậm', 'The handles, as plastic warms slowly') },
          { text: q('Cả chiếc nồi, vì nhựa không bị gỉ', 'The whole pot, as plastic does not rust') }
        ],
        answer: 1,
        reveal: q('Nhựa dẫn nhiệt kém nên hợp với quai nồi. Ở đáy nồi, nhựa gặp lửa sẽ mềm ra và cháy. Quai gần lửa vẫn có thể nóng, nên để người lớn nhấc nồi.',
          'Plastic conducts heat poorly, so it suits the handles. At the base it would soften and burn. A handle near the flame can still get hot, so let a grown-up lift the pot.')
      },

      explore: {
        intro: q('Mỗi món đồ có một việc riêng. Con chọn tính chất món đó cần, rồi chọn vật liệu có tính chất ấy.', 'Every object has a job. Pick the property it needs, then a material that has it.'),
        widget: 'c6-materials/pick-material',
        tasks: [
          { id: 'pick-item', auto: true, text: q('Chọn đúng tính chất ngay lần đầu cho 3 món đồ.', 'Pick the right property on the first try for 3 objects.') },
          { id: 'match-material', auto: true, text: q('Chọn đúng vật liệu ngay lần đầu cho 3 món đồ.', 'Pick the right material on the first try for 3 objects.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Mỗi vật liệu có tính chất riêng', 'Every material has its own properties'),
            items: [
              { svg: picWood, alt: q('Khúc gỗ được làm thành cái bàn.', 'A log is made into a table.'), text: q('Gỗ dùng để làm bàn, nên gỗ là một vật liệu.', 'Tables are made of wood, so wood is a material.') },
              { svg: picKey, alt: q('Mạch pin có chìa khoá kim loại, bóng đèn sáng.', 'A battery circuit with a metal key; the bulb is on.'), text: q('Chìa khoá kim loại làm đèn sáng, vì kim loại dẫn điện.', 'A metal key lights the bulb, because metal conducts electricity.') },
              { svg: picRuler, alt: q('Mạch pin có thước nhựa, bóng đèn tắt.', 'A battery circuit with a plastic ruler; the bulb is off.'), text: q('Thay bằng thước nhựa thì đèn tắt: nhựa cách điện, cao su và thuỷ tinh cũng vậy.', 'With a plastic ruler the bulb is off: plastic insulates, and so do rubber and glass.') },
              { svg: picSpoons, alt: q('Hai chiếc thìa trong cốc nước nóng, cán thìa kim loại đã nóng.', 'Two spoons in hot water; the metal handle is already hot.'), text: q('Cán thìa kim loại nóng trước cán thìa gỗ, vì kim loại dẫn nhiệt tốt hơn.', 'The metal handle gets hot before the wooden one, because metal conducts heat better.') },
              { svg: picRubber, alt: q('Sợi dây chun lúc đầu, lúc bị kéo và lúc được buông ra.', 'A rubber band at first, stretched, and let go.'), text: q('Dây cao su bị kéo dài rồi trở về như cũ: cao su có tính đàn hồi.', 'A rubber band stretches and springs back: rubber is elastic.') },
              { svg: picMetals, alt: q('Chảo nhôm, cuộn dây đồng và chiếc đinh sắt có vết gỉ.', 'An aluminium pan, a coil of copper wire and a rusty nail.'), text: q('Các kim loại cũng khác nhau: nhôm nhẹ, đồng dẫn điện rất tốt, sắt dễ gỉ.', 'Metals differ too: aluminium is light, copper conducts very well, iron rusts easily.') }
            ]
          },
          {
            type: 'chain',
            title: q('Vật liệu bắt đầu từ nguyên liệu', 'Materials start as raw materials'),
            items: [
              { svg: picSand, alt: q('Đống cát được chế biến thành cốc thuỷ tinh.', 'A heap of sand is turned into a drinking glass.'), text: q('Cát được nấu thành thuỷ tinh, nên cát là nguyên liệu.', 'Sand is melted into glass, so sand is a raw material.') },
              { svg: picOre, alt: q('Quặng sắt được luyện thành thanh thép.', 'Iron ore is made into a steel beam.'), text: q('Quặng sắt là loại đá chứa nhiều sắt, dùng để luyện thép.', 'Iron ore is rock rich in iron, used to make steel.') },
              { svg: picLime, alt: q('Núi đá vôi, bên phải là vôi sống và bao xi măng.', 'A limestone hill, with quicklime and a sack of cement on the right.'), text: q('Đá vôi nung lên cho vôi sống, và là nguyên liệu làm xi măng.', 'Heated limestone gives quicklime, and limestone is used to make cement.') },
              { svg: picMine, alt: q('Mỏ lộ thiên bị đào thành nhiều bậc sâu dần.', 'An open mine dug down in steps.'), text: q('Quặng và đá vôi mất hàng triệu năm mới hình thành, nên mỏ cứ vơi dần.', 'Ore and limestone took millions of years to form, so a mine only shrinks.') },
              { svg: pic3R, alt: q('Ba thẻ: chiếc túi, chiếc lọ cắm bút và vòng mũi tên tái chế.', 'Three cards: a bag, a jar holding pencils and recycling arrows.'), text: q('Ba việc giúp mỏ lâu cạn: giảm dùng, dùng lại, tái chế.', 'Three habits make a mine last: reduce, reuse, recycle.') },
              { svg: picCans, alt: q('Lon nhôm cũ được nấu chảy thành lon mới.', 'Old aluminium cans are melted into new ones.'), text: q('Tái chế là biến đồ cũ thành vật liệu mới, như nấu chảy lon nhôm cũ.', 'Recycling turns old things into new material, like melting old aluminium cans.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Thử dẫn điện chỉ dùng pin 1,5 V, không bao giờ dùng ổ điện. Nước nóng thì làm cùng người lớn. Nhỏ acid lên đá là việc của thầy cô.', 'Test conduction with a 1.5 V cell only, never a wall socket. Use hot water with a grown-up. Dripping acid on rock is a job for the teacher.') },
          {
            type: 'check',
            question: {
              id: 'c6mt-w1', type: 'mcq', kind: 'explain',
              figure: { svg: picGap, alt: q('Mạch pin và bóng đèn bị hở một đoạn.', 'A battery and bulb circuit with a gap.') },
              prompt: q('Mạch pin 1,5 V của Hoa bị đứt mất một đoạn dây nên đèn tắt. Hoa kẹp thứ nào vào chỗ hở thì đèn sáng lại?', 'A piece of wire is missing from Hoa’s 1.5 V circuit, so the bulb is off. What can Hoa clip into the gap to light it again?'),
              options: [
                { text: q('Một chiếc đinh sắt', 'An iron nail'), correct: true, feedback: q('Đinh sắt là kim loại nên nối liền được mạch.', 'The nail is metal, so it closes the circuit.') },
                { text: q('Một que kem bằng gỗ', 'A wooden ice-lolly stick'), feedback: q('Gỗ khô giống thước nhựa hơn hay giống chìa khoá hơn?', 'Is dry wood more like the plastic ruler or more like the key?') },
                { text: q('Một sợi dây cao su', 'A rubber band'), feedback: q('Nó cũng là sợi dây, nhưng con xem nó làm bằng gì.', 'It is a kind of string too, but look at what it is made of.') }
              ],
              explain: q('Chỗ hở cần một vật dẫn điện. Hình dáng giống dây hay không thì không quan trọng.', 'The gap needs something that conducts. Whether it looks like a wire does not matter.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'c6mt-w2', type: 'mcq', kind: 'predict',
              prompt: q('Lò gốm chở về đất sét, củi và gạch để xây lò. Sau một tháng, thứ nào đã trở thành những chiếc bình?', 'A pottery brings in clay, firewood and bricks to build its kiln. A month later, which of them has become vases?'),
              options: [
                { text: q('Đất sét', 'The clay'), correct: true, feedback: q('Đất sét được nặn rồi nung thành bình, nên nó là nguyên liệu.', 'The clay is shaped and fired into vases, so it is the raw material.') },
                { text: q('Củi đốt', 'The firewood'), feedback: q('Củi cháy đi để làm nóng lò. Con xem nó có nằm trong chiếc bình không.', 'The wood burns to heat the kiln. Is it part of the vase?') },
                { text: q('Gạch xây', 'The bricks'), feedback: q('Gạch đứng yên ở thành lò từ đầu đến cuối.', 'The bricks stay in the kiln wall from start to finish.') }
              ],
              explain: q('Nguyên liệu là thứ được biến thành sản phẩm. Củi là nhiên liệu, còn gạch là vật liệu xây lò.', 'A raw material is what gets turned into the product. The wood is fuel, and the bricks are building material.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picSum, alt: q('Sơ đồ: nguyên liệu thành vật liệu, vật liệu thành đồ dùng, đồ dùng cũ quay lại thành vật liệu.', 'Map: raw material becomes material, material becomes an object, and an old object becomes material again.') },
        keyPoints: [
          { svg: picKey, alt: q('Mạch pin có chìa khoá.', 'A circuit with a key.'), text: q('Xem đồ vật cần tính chất gì rồi chọn vật liệu.', 'See which property the object needs, then choose the material.') },
          { svg: picOre, alt: q('Quặng sắt và thép.', 'Iron ore and steel.'), text: q('Nguyên liệu được chế biến thành vật liệu.', 'Raw materials are processed into materials.') },
          { svg: pic3R, alt: q('Ba thẻ của 3R.', 'The three 3R cards.'), text: q('Giảm dùng, dùng lại, tái chế giúp mỏ lâu cạn.', 'Reducing, reusing and recycling make mines last.') }
        ],
        links: [
          { lesson: 'c6-states', note: q('Ở bài Các thể của chất, con đã thấy chất rắn giữ được hình dạng. Vì thế đồ vật thường làm từ vật liệu rắn.', 'In States of Matter you saw that solids keep their shape. That is why most objects are made of solid materials.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'c6mt-p1', type: 'mcq', kind: 'explain',
            prompt: q('Vỏ nhựa của dây quạt bị nứt, lộ lõi đồng, nhưng quạt vẫn chạy. Vì sao phải ngừng dùng ngay?', 'The plastic coat of a fan cable has split and shows copper, yet the fan still runs. Why must it be switched off at once?'),
            options: [
              { text: q('Ai chạm vào lõi đồng có thể bị điện giật', 'Anyone touching the copper could get a shock'), correct: true, feedback: q('Lớp nhựa cách điện che lõi đồng đã mất ở chỗ nứt. Con báo người lớn, không tự sờ hay tự dán.', 'The insulating plastic is gone at the crack. Tell a grown-up; do not touch or tape it yourself.') },
              { text: q('Lõi đồng gặp không khí thì hết dẫn điện', 'Copper stops conducting once air reaches it'), feedback: q('Con nhìn chiếc quạt: nó vẫn đang chạy.', 'Look at the fan: it is still running.') },
              { text: q('Dòng điện rò hết ra không khí rất tốn tiền', 'The current leaks into the air and costs money'), feedback: q('Không khí khô cách điện khá tốt. Con nghĩ đến thứ khác có thể chạm vào dây.', 'Dry air insulates quite well. Think of what else might touch the cable.') },
              { text: q('Dây hở vỏ thì nhẹ đi nên quạt quay yếu dần', 'A bare cable is lighter, so the fan slows down'), feedback: q('Vỏ nhựa không làm cho quạt quay. Con nhớ xem vỏ dây dùng để làm gì.', 'The coat does not drive the fan. What is the coat there for?') }
            ],
            explain: q('Đồ điện vẫn chạy chưa chắc đã an toàn. Lõi kim loại dẫn điện nên phải có vỏ cách điện bọc kín.', 'A device that still runs is not always safe. The metal core conducts, so it must be fully covered by an insulator.')
          },
          {
            id: 'c6mt-p2', type: 'mcq', kind: 'explain',
            prompt: q('Bốn xe chở hàng rời bến. Xe nào chỉ chở nguyên liệu lấy thẳng từ tự nhiên, chưa qua nhà máy?', 'Four trucks leave the port. Which one carries only raw materials straight from nature, not yet through a factory?'),
            options: [
              { text: q('Đá vôi, dầu mỏ, quặng nhôm', 'Limestone, crude oil, aluminium ore'), correct: true, feedback: q('Cả ba đều được khai thác lên rồi mới đem chế biến.', 'All three are dug or pumped up first and processed later.') },
              { text: q('Đá vôi, cát vàng, xi măng', 'Limestone, yellow sand, cement'), feedback: q('Hai thứ đầu đúng. Con xét lại thứ được đóng bao.', 'The first two fit. Check the one that comes in sacks.') },
              { text: q('Quặng sắt, đất sét, thép tấm', 'Iron ore, clay, sheet steel'), feedback: q('Có một thứ phải qua lò luyện mới có.', 'One of these has to come out of a furnace first.') },
              { text: q('Dầu mỏ, quặng đồng, hạt nhựa', 'Crude oil, copper ore, plastic beads'), feedback: q('Con xem trong ba thứ, thứ nào được làm từ một thứ khác.', 'Which of the three is made from another one?') }
            ],
            explain: q('Xi măng, thép và hạt nhựa đều đã qua nhà máy. Chỉ một thứ như vậy là cả xe không còn hợp nữa.', 'Cement, steel and plastic beads have all been through a factory. One such item is enough to rule the truck out.')
          },
          {
            id: 'c6mt-p3', type: 'mcq', kind: 'connect',
            figure: { svg: picTyre, alt: q('Bánh xe đang lăn tới một hòn đá trên đường.', 'A wheel rolling towards a stone on the road.') },
            prompt: q('Nam nói: “Thuỷ tinh cũng là chất rắn, cũng giữ hình dạng, nên làm lốp xe được.” Nam quên mất điều gì?', 'Nam says, “Glass is a solid and keeps its shape too, so it can make tyres.” What has Nam forgotten?'),
            options: [
              { text: q('Lốp xe phải ép xuống được rồi bật lại', 'A tyre has to squash and spring back'), correct: true, feedback: q('Cả hai cùng thể rắn, nhưng chỉ cao su mới đàn hồi như vậy.', 'Both are solids, but only rubber is elastic like that.') },
              { text: q('Lốp xe phải thật nặng để bám mặt đường', 'A tyre has to be heavy to grip the road'), feedback: q('Lốp xe đạp rất nhẹ mà vẫn bám đường tốt.', 'A bicycle tyre is very light, yet it grips well.') },
              { text: q('Thuỷ tinh để ngoài nắng thì sẽ chảy ra', 'Glass left out in the sun melts away'), feedback: q('Cửa kính phơi nắng cả ngày mà vẫn nguyên vẹn.', 'Window panes sit in the sun all day and stay whole.') },
              { text: q('Cao su là chất lỏng nên mới êm như thế', 'Rubber is a liquid, so it feels that soft'), feedback: q('Cục tẩy cao su để trên bàn có chảy lan ra không?', 'Does a rubber eraser spread out over the desk?') }
            ],
            explain: q('Biết thể rắn hay lỏng thì chưa đủ để chọn vật liệu. Con còn phải xem đồ vật ấy làm việc gì.', 'Knowing solid or liquid is not enough to choose a material. You also need to see what the object has to do.')
          },
          {
            id: 'c6mt-p4', type: 'mcq', kind: 'find-error',
            prompt: q('Hộp nhựa nhà Minh hâm được trong lò vi sóng. Minh bèn định rót nước sôi vào vỏ chai nước suối, vì cùng là nhựa. Minh nhầm ở đâu?', 'Minh’s plastic box can go in the microwave. So Minh plans to pour boiling water into a thin water bottle, as it is plastic too. What is the mistake?'),
            options: [
              { text: q('Coi mọi loại nhựa đều chịu nóng như nhau', 'Thinking all plastics stand heat equally well'), correct: true, feedback: q('Vỏ chai nước suối mềm và méo đi trong nước sôi, nước nóng có thể đổ ra tay.', 'A thin water bottle softens and bends in boiling water, which can spill on your hands.') },
              { text: q('Tưởng hộp nhựa hâm nóng được, thật ra không', 'Believing the box can be heated, which is untrue'), feedback: q('Đề đã nói chiếc hộp ấy hâm được. Con xét việc Minh làm tiếp theo.', 'We are told the box can be heated. Look at what Minh plans next.') },
              { text: q('Quên rằng nước sôi nguội rất nhanh trong chai', 'Forgetting that boiling water cools fast in a bottle'), feedback: q('Nước nguội dần, nhưng lúc mới rót thì vẫn đang rất nóng.', 'It does cool, but it is still very hot when poured.') },
              { text: q('Không đậy nắp chai ngay sau khi rót nước', 'Not closing the cap right after pouring'), feedback: q('Đậy nắp hay không thì nước sôi vẫn chạm vào thành chai.', 'Cap or no cap, the boiling water still touches the bottle.') }
            ],
            explain: q('Nhựa có nhiều loại, mỗi loại chịu nóng một khác. Chỉ hâm nóng khi trên hộp có ghi là được phép.', 'There are many plastics, and each stands heat differently. Heat only a box whose label allows it.')
          },
          {
            id: 'c6mt-p5', type: 'mcq', kind: 'what-if',
            prompt: q('Một mỏ quặng sắt sắp cạn mà nhà máy vẫn cần đủ thép. Cách nào giúp mỏ dùng được lâu hơn?', 'An iron mine is running low, but the mill still needs the same amount of steel. What makes the mine last longer?'),
            options: [
              { text: q('Nấu lại sắt thép cũ thay cho một phần quặng', 'Melt scrap steel in place of some of the ore'), correct: true, feedback: q('Thép vẫn đủ mà quặng phải đào ít đi.', 'There is still enough steel, and less ore is dug.') },
              { text: q('Đào thật nhanh rồi cất hết quặng vào trong kho', 'Dig fast and keep all of the ore in a store'), feedback: q('Quặng chỉ chuyển chỗ từ mỏ sang kho. Con xem tổng số có tăng không.', 'The ore only moves from mine to store. Is there any more of it?') },
              { text: q('Cho mỏ nghỉ vài năm để quặng đầy trở lại', 'Rest the mine a few years so that ore refills'), feedback: q('Con nhớ lại xem quặng cần bao lâu mới hình thành.', 'Think back to how long ore takes to form.') },
              { text: q('Đập quặng nhỏ ra để có nhiều quặng hơn', 'Crush the ore small so that there is more of it'), feedback: q('Bẻ đôi cái bánh thì có thêm bánh không?', 'Do you get more cake by breaking it in two?') }
            ],
            explain: q('Cần bao nhiêu thép thì vẫn làm bấy nhiêu, chỉ đổi nguồn: bớt quặng mới, thêm sắt thép cũ.', 'The amount of steel stays the same; only the source changes: less new ore, more old steel.')
          },
          {
            id: 'c6mt-p6', type: 'mcq', kind: 'predict',
            prompt: q('Đá vôi gặp acid thì sủi bọt, vài loại đá khác cũng vậy. Thầy nhỏ acid lên hai hòn đá: A sủi bọt, B thì không. Kết luận nào hợp lí?', 'Limestone fizzes with acid, and so do a few other rocks. The teacher drips acid on two stones: A fizzes, B does not. Which conclusion makes sense?'),
            options: [
              { text: q('B không phải đá vôi, còn A thì chưa rõ', 'B is not limestone; A is still unsure'), correct: true, feedback: q('Sủi bọt mới chỉ cho biết A có thể là đá vôi.', 'Fizzing only tells us that A may be limestone.') },
              { text: q('A là đá vôi, còn B thì vẫn chưa rõ', 'A is limestone; B is still unsure'), feedback: q('Con đọc lại: chỉ riêng đá vôi mới sủi bọt sao?', 'Read again: is limestone the only rock that fizzes?') },
              { text: q('A là đá vôi, B không phải đá vôi', 'A is limestone; B is not limestone'), feedback: q('Một nửa câu này ổn. Con xét lại hòn đá có sủi bọt.', 'Half of this is fine. Look again at the stone that fizzes.') },
              { text: q('Cả A lẫn B đều vẫn chưa rõ là đá gì', 'Neither A nor B tells us anything yet'), feedback: q('Có một hòn không sủi bọt. Nếu nó là đá vôi thì sao?', 'One stone did not fizz. What if it were limestone?') }
            ],
            explain: q('Đá vôi thì phải sủi bọt, nên B bị loại. Muốn biết chắc về A, phải thử thêm tính chất khác.', 'Limestone has to fizz, so B is ruled out. To be sure about A, test another property.')
          }
        ]
      },

      apply: {
        intro: q('Con dùng bài học để chọn vật liệu và xử lí đồ bỏ đi ở nhà, ở lớp.', 'Use the lesson to choose materials and deal with waste at home and in class.'),
        figure: { svg: picBottle, alt: q('Hai chai nước đã uống hết và kí hiệu số 1 PETE.', 'Two empty water bottles and the mark 1 PETE.') },
        mission: q('Cùng người lớn tìm kí hiệu dưới đáy 3 chai, hộp nhựa ở nhà. Ghi lại con số trên từng món và việc nhà mình đang dùng món đó.', 'With a grown-up, find the mark under 3 plastic bottles or boxes at home. Write down each number and what your family uses it for.'),
        questions: [
          {
            id: 'c6mt-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picBottle, alt: q('Hai chai nước đã uống hết và kí hiệu số 1 PETE.', 'Two empty water bottles and the mark 1 PETE.') },
            prompt: q('Sau buổi dã ngoại, lớp con còn 20 vỏ chai số 1 (PETE), loại làm ra để dùng một lần. Nên làm gì với chúng?', 'After a trip, your class has 20 empty number 1 (PETE) bottles, a kind made for single use. What should you do with them?'),
            options: [
              { text: q('Tráng sạch rồi gom vào thùng tái chế', 'Rinse them and put them in recycling'), correct: true, feedback: q('Vỏ chai sạch, gom riêng thì nơi tái chế dùng lại được nhựa.', 'Clean bottles kept apart can be turned into new plastic.') },
              { text: q('Phát cho cả lớp đựng nước uống cả năm', 'Hand them out as water bottles for the year'), feedback: q('Vỏ chai mỏng dễ xước, cổ nhỏ nên rất khó cọ sạch bên trong.', 'Thin bottles scratch easily, and the narrow neck is hard to clean.') },
              { text: q('Gom vào góc sân trường rồi đốt cho gọn', 'Pile them in the school yard and burn them'), feedback: q('Khói nhựa cháy rất độc. Con tìm cách không phải đốt.', 'Smoke from burning plastic is poisonous. Find a way without fire.') },
              { text: q('Bỏ vào thùng ủ phân cùng với lá cây', 'Put them in the compost with the leaves'), feedback: q('Lá cây mục đi, còn vỏ chai thì nhiều năm sau vẫn nằm đó.', 'Leaves rot, but the bottles will still be there years later.') }
            ],
            explain: q('Đồ dùng một lần thì nên gom để tái chế. Lần sau, mang bình nước riêng còn bớt được cả vỏ chai.', 'Single-use items should be collected for recycling. Next time, your own flask means no empty bottles at all.')
          },
          {
            id: 'c6mt-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Nhà con có 2 viên pin đã hết và một rổ vỏ rau. Vườn có thùng ủ phân, siêu thị gần nhà nhận pin cũ. Nên làm thế nào?', 'Your home has 2 dead batteries and a basket of vegetable peel. There is a compost bin in the garden, and the shop nearby takes old batteries. What is best?'),
            options: [
              { text: q('Ủ vỏ rau, nhờ người lớn đem pin đến siêu thị', 'Compost the peel; a grown-up takes the batteries in'), correct: true, feedback: q('Mỗi thứ đến đúng nơi xử lí được nó.', 'Each thing goes to a place that can deal with it.') },
              { text: q('Cho cả vỏ rau và pin vào thùng ủ phân ngoài vườn', 'Put both peel and batteries in the compost bin'), feedback: q('Phân ủ sẽ đem bón cây. Con nghĩ xem pin để lại gì trong đó.', 'Compost feeds plants. What would the batteries leave in it?') },
              { text: q('Ủ vỏ rau, tách vỏ pin ra để gom kim loại', 'Compost the peel; open the batteries for the metal'), feedback: q('Mở pin thì chất bên trong dính ra tay. Đừng bao giờ tháo, đốt hay chôn pin.', 'What is inside would get on your hands. Never open, burn or bury a battery.') },
              { text: q('Ủ vỏ rau, bỏ pin chung với vỏ chai và giấy cũ', 'Compost the peel; put batteries with bottles and paper'), feedback: q('Pin lẫn trong giấy có thể gây cháy. Con tìm nơi nhận riêng.', 'Batteries mixed with paper can start a fire. Look for a separate collection.') }
            ],
            explain: q('Pin cũ có thể chứa chất độc và gây cháy, nên phải gom riêng. Vỏ rau mục thành phân bón.', 'Old batteries may hold harmful substances and start fires, so they are collected apart. Peel rots into fertiliser.')
          },
          {
            id: 'c6mt-a3', type: 'open', kind: 'real-world',
            prompt: q('Con thiết kế hộp cơm mang đến trường. Thân hộp và nắp hộp làm bằng vật liệu nào? Với mỗi vật liệu, nêu một tính chất hợp việc và một điểm chưa tốt.', 'Design a lunch box to take to school. Which material for the body, and which for the lid? For each one, give one property that suits the job and one weak point.'),
            points: [
              q('Chọn vật liệu cho thân hộp và cho nắp hộp', 'Chooses a material for the body and one for the lid'),
              q('Mỗi vật liệu có một tính chất gắn với việc đựng cơm', 'Links one property of each material to carrying food'),
              q('Nêu được một điểm chưa tốt của mỗi vật liệu', 'Gives one weak point of each material')
            ],
            model: q('Thân hộp bằng thép không gỉ: cứng, rơi không vỡ, dễ rửa; nhưng dẫn nhiệt tốt nên cơm mau nguội. Nắp bằng nhựa: nhẹ, đậy kín; nhưng dễ xước và có loại không chịu nóng.',
              'The body is stainless steel: stiff, does not break when dropped, easy to wash; but it conducts heat well, so the rice cools fast. The lid is plastic: light and tight; but it scratches, and some plastics cannot stand heat.'),
            explain: q('Không có vật liệu nào tốt về mọi mặt. Chọn vật liệu là cân nhắc cái được và cái chưa được.', 'No material is best at everything. Choosing one means weighing what you gain and what you lose.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-mt-prop', front: q('Trước khi chọn vật liệu cho một đồ vật, con xem điều gì?', 'What do you look at before choosing a material for an object?'), back: q('Xem đồ vật ấy làm việc gì và cần tính chất nào nhất.', 'What the object has to do, and which property it needs most.'), figure: { svg: picSpoons, alt: q('Thìa kim loại và thìa gỗ trong nước nóng.', 'A metal and a wooden spoon in hot water.') } },
          { id: 'r-mt-diff', front: q('Quặng sắt và thép: cái nào là nguyên liệu, cái nào là vật liệu?', 'Iron ore and steel: which is the raw material, which is the material?'), back: q('Quặng sắt là nguyên liệu, thép là vật liệu làm từ quặng sắt.', 'Iron ore is the raw material; steel is the material made from it.'), figure: { svg: picOre, alt: q('Quặng sắt và thép.', 'Iron ore and steel.') } },
          { id: 'r-mt-lime', front: q('Kể hai thứ được làm từ đá vôi.', 'Name two things made from limestone.'), back: q('Vôi sống và xi măng. Đá vôi có thành phần chính là calcium carbonate.', 'Quicklime and cement. Limestone is mainly calcium carbonate.'), figure: { svg: picLime, alt: q('Đá vôi, vôi sống, xi măng.', 'Limestone, quicklime, cement.') } },
          { id: 'r-mt-3r', front: q('Lấy lọ mứt cũ làm lọ cắm bút là việc nào trong 3R?', 'An old jam jar becomes a pencil jar. Which of the three Rs is that?'), back: q('Dùng lại. Hai việc kia là giảm dùng và tái chế.', 'Reuse. The other two are reduce and recycle.'), figure: { svg: pic3R, alt: q('Ba thẻ của 3R.', 'The three 3R cards.') } },
          { id: 'r-mt-pete', front: q('Vì sao không rót nước sôi vào vỏ chai số 1 (PETE)?', 'Why should you not pour boiling water into a number 1 (PETE) bottle?'), back: q('Chai mềm và méo đi. Nóng còn làm nhựa thôi ra nước nhiều chất hơn.', 'It softens and bends. Heat also makes the plastic release more substances into the water.'), figure: { svg: picBottle, alt: q('Vỏ chai số 1 PETE.', 'Number 1 PETE bottles.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
