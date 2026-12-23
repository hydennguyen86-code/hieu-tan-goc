/* [dot9] b7-water-nutrients · Vai trò của nước và chất dinh dưỡng đối với sinh vật
 * Nguồn: KHTN 7 Bài 29 (k7 123-127, sách in tr.122-126). Không có tiền đề trong manifest. Liên hệ: b7-photosynthesis, b7-plant-transport.
 * Ngoài SGK (ghi rõ trong bài là mở rộng): góc liên kết 104,5°; mililít trong widget là số minh hoạ.
 * Hình vẽ tính toạ độ thật, nhãn Việt cỡ 22 trở lên trong khung 400 (SPEC §21 + quy định cỡ chữ đợt 9).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function pic(inner, h) { return S.card(inner, h); }

  var INK = '#1e293b', MUTED = '#64748b', LINE = '#cbd5e1';
  var BLUE = '#2563eb', AQUA = '#93c5fd', LEAF = '#22c55e', LEAF_D = '#15803d', RED = '#dc2626';
  var ORANGE = '#ea580c', PURPLE = '#7c3aed', TEAL = '#0d9488', AMBER = '#f59e0b', YELLOW = '#eab308';
  var SOIL = '#d6a76c', SOIL_D = '#92400e', GLASS = '#0284c7';

  function T(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 22, anchor = o.anchor || 'middle', fill = o.fill || INK, w = o.weight || 700;
    var enSz = Math.min(18, sz - 2), gap = Math.max(25, Math.round(sz * 1.15));
    var viEl = '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + vi + '</text>';
    /* same words in both languages: no class, or English mode would hide the label */
    if (!en || en === vi) return '<g class="bi-svg">' + viEl.replace(' class="vi"', '') + '</g>';
    return '<g class="bi-svg">' + viEl + '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor + '" font-size="' + enSz + '" font-weight="600" fill="' + fill + '">' + en + '</text></g>';
  }
  function rect(x, y, w, h, fill, stroke, rx, sw) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + (rx ? ' rx="' + rx + '"' : '') +
      ' fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2.5) + '"' : '') + '/>';
  }
  function circ(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2.5) + '"' : '') + '/>';
  }
  function ell(cx, cy, rx, ry, fill, stroke, rot, sw) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (rot ? ' transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"' : '') + '/>';
  }
  function line(x1, y1, x2, y2, stroke, sw, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function path(d, fill, stroke, sw) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + '/>';
  }
  function arr(x1, y1, x2, y2, color, w) { return S.arrow(x1, y1, x2, y2, color || MUTED, w || 4); }
  function chev(x, y, dir, color) { return path('M' + (x - 7 * dir) + ',' + (y - 8) + ' L' + (x + 7 * dir) + ',' + y + ' L' + (x - 7 * dir) + ',' + (y + 8), null, color, 3.5); }
  /** A water molecule: O at (ox,oy), the two bonds 104,5 apart (52,25 each side of straight down), rotated by phi degrees. */
  function mol(ox, oy, k, phi, charges) {
    var base = 52.25 * Math.PI / 180, rot = (phi || 0) * Math.PI / 180, L = 66 * k, s = '';
    var ux = [Math.sin(base + rot), Math.cos(base + rot)], vx = [Math.sin(-base + rot), Math.cos(-base + rot)];
    var h1 = [+(ox + L * ux[0]).toFixed(1), +(oy + L * ux[1]).toFixed(1)], h2 = [+(ox + L * vx[0]).toFixed(1), +(oy + L * vx[1]).toFixed(1)];
    s += line(ox, oy, h1[0], h1[1], '#94a3b8', 9 * k) + line(ox, oy, h2[0], h2[1], '#94a3b8', 9 * k);
    s += circ(h1[0], h1[1], 12 * k, '#ffffff', '#475569', 2) + circ(h2[0], h2[1], 12 * k, '#ffffff', '#475569', 2);
    s += circ(ox, oy, 22 * k, RED, '#7f1d1d', 2.5);
    if (k > 0.8) s += T(ox, oy + 9 * k, 'O', 'O', { size: Math.round(30 * k), weight: 800, fill: '#fff' });
    if (charges) {
      s += T(ox, oy - 30 * k, '\u2212', '\u2212', { size: Math.round(30 * k), weight: 800, fill: BLUE });
      s += T(h1[0] + 22 * k, h1[1] - 8, '+', '+', { size: Math.round(30 * k), weight: 800, fill: ORANGE, anchor: 'start' });
      s += T(h2[0] - 22 * k, h2[1] - 8, '+', '+', { size: Math.round(30 * k), weight: 800, fill: ORANGE, anchor: 'end' });
    }
    return s;
  }

  /* ---- small food drawings, each about 44 px wide around (0,0); at(x, y, k, drawing) puts one on the picture ---- */
  function at(x, y, k, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + s + '</g>'; }
  function dish(x, y, r) { return circ(x, y, r, '#ffffff', '#94a3b8', 2.5) + circ(x, y, r - 7, null, '#e2e8f0', 2); }
  function dots(list, r, fill) { return list.map(function (p) { return circ(p[0], p[1], r, fill, null, 0); }).join(''); }
  var BOWL = path('M-22,-1 Q-19,20 -8,20 L8,20 Q19,20 22,-1 Z', '#bfdbfe', '#1e40af', 2);
  var FOOD = {
    rice: path('M-20,-1 Q-14,-20 0,-20 Q14,-20 20,-1 Z', '#ffffff', '#94a3b8', 2) + dots([[-8, -8], [0, -13], [8, -8], [1, -5]], 1.6, '#cbd5e1') + BOWL,
    sticky: path('M-22,14 Q-20,-16 0,-16 Q20,-16 22,14 Z', '#f8fafc', '#94a3b8', 2) + dots([[-12, 4], [-5, -6], [5, -8], [12, 3], [0, 4], [-6, 9], [8, 9]], 2.2, '#cbd5e1'),
    friedRice: path('M-22,14 Q-20,-16 0,-16 Q20,-16 22,14 Z', '#fcd34d', '#b45309', 2) + dots([[-12, 4], [-5, -6], [5, -8], [12, 3], [0, 4], [-6, 9], [8, 9]], 2.2, '#b45309'),
    potato: path('M-21,3 C-23,-12 -7,-17 5,-13 C19,-13 25,1 19,10 C9,19 -17,17 -21,3 Z', '#d6a76c', '#92400e', 2) + dots([[-9, -2], [3, 6], [9, -4]], 1.8, '#92400e'),
    fries: [[-14, -10], [-5, -13], [4, -9], [12, -12]].map(function (p, i) { return '<g transform="rotate(' + (i * 12 - 18) + ' ' + p[0] + ' 0)">' + rect(p[0] - 4, p[1], 8, 27, '#fde047', '#a16207', 1.5, 1.8) + '</g>'; }).join(''),
    bread: path('M-23,6 C-23,-12 23,-12 23,6 C23,14 -23,14 -23,6 Z', '#f59e0b', '#92400e', 2) + path('M-13,-5 L-8,3 M-2,-6 L3,2 M9,-5 L14,3', null, '#fef3c7', 2.5),
    fish: path('M-22,0 Q-4,-17 12,0 Q-4,17 -22,0 Z', '#93c5fd', '#1e40af', 2) + path('M11,0 L23,-10 L23,10 Z', '#60a5fa', '#1e40af', 2) + circ(-13, -3, 2.2, INK, null, 0) + path('M-6,-6 Q-3,0 -6,6', null, '#1e40af', 1.6),
    egg: path('M-21,2 C-22,-11 -8,-9 -2,-15 C10,-18 14,-7 20,-3 C25,9 10,10 4,15 C-8,18 -20,13 -21,2 Z', '#ffffff', '#94a3b8', 2) + circ(0, 0, 7.5, '#facc15', '#ca8a04', 1.8),
    meat: path('M-22,2 C-22,-15 4,-19 16,-9 C26,0 19,15 1,16 C-13,17 -22,13 -22,2 Z', '#ef4444', '#991b1b', 2) + circ(-6, 1, 5.5, '#ffffff', '#991b1b', 1.6) + path('M5,-9 Q12,-4 11,4', null, '#fecaca', 3),
    pork: [-12, 1, 14].map(function (x) { return path('M' + (x - 8) + ',14 L' + (x - 5) + ',-14 L' + (x + 6) + ',-14 L' + (x + 3) + ',14 Z', '#e58a6b', '#7c2d12', 2) + path('M' + (x - 5.5) + ',-7 L' + (x + 4.5) + ',-7 M' + (x - 6.5) + ',2 L' + (x + 3.5) + ',2', null, '#fff1e6', 4) + path('M' + (x - 5) + ',-14 L' + (x + 6) + ',-14', null, '#9a3412', 4); }).join(''),
    chicken: path('M-20,-4 C-20,-18 0,-19 8,-7 C12,-1 11,4 7,7 C-5,13 -20,10 -20,-4 Z', '#d97706', '#7c2d12', 2) + path('M9,5 L18,12', null, '#e7e5e4', 6) + dots([[19, 10], [17, 15]], 3.6, '#e7e5e4') + dots([[-11, -5], [-2, -8], [-3, 2]], 1.7, '#7c2d12'),
    squid: [[-13, -4], [3, -8], [14, 5], [-3, 8]].map(function (p) { return circ(p[0], p[1], 7, null, '#f0abfc', 5) + circ(p[0], p[1], 9.6, null, '#a21caf', 1) + circ(p[0], p[1], 4.4, null, '#a21caf', 1); }).join(''),
    cucumber: [[-12, -6], [7, -8], [-3, 8], [14, 7]].map(function (p) { return circ(p[0], p[1], 9, '#dcfce7', '#15803d', 2.6) + dots([[p[0] - 3, p[1]], [p[0] + 3, p[1]], [p[0], p[1] - 3.4], [p[0], p[1] + 3.4]], 1.2, '#4ade80'); }).join(''),
    squash: [[-19, -10], [-5, -15], [8, -8], [-13, 3], [2, 4]].map(function (p) { return rect(p[0], p[1], 13, 11, '#dcfce7', '#65a30d', 2, 1.6) + path('M' + p[0] + ',' + p[1] + ' L' + (p[0] + 13) + ',' + p[1], null, '#166534', 3.4); }).join(''),
    greens: [[-28, -1], [28, 1], [0, 0]].map(function (a) { return '<g transform="rotate(' + a[0] + ' 0 18)">' + path('M0,18 L0,-4', null, '#bbf7d0', 4) + path('M0,3 C-13,-1 -10,-19 0,-20 C10,-19 13,-1 0,3 Z', LEAF, LEAF_D, 2) + path('M0,2 L0,-13', null, '#dcfce7', 1.6) + '</g>'; }).join(''),
    lettuce: path('M-21,6 Q-26,-3 -18,-7 Q-18,-17 -8,-15 Q0,-22 8,-15 Q18,-17 18,-7 Q26,-3 21,6 Q15,17 0,16 Q-15,17 -21,6 Z', '#86efac', LEAF_D, 2) + path('M0,14 L0,-9 M0,5 L-11,-4 M0,5 L11,-4', null, '#15803d', 1.8),
    soup: ell(0, -2, 22, 7, '#bbf7d0', '#1e40af', 0, 2) + ell(-8, -3, 7, 3, LEAF, LEAF_D, -12, 1.4) + ell(6, -2, 7, 3, LEAF, LEAF_D, 14, 1.4) + path('M-22,-1 Q-19,20 -8,20 L8,20 Q19,20 22,-1 Q0,11 -22,-1 Z', '#bfdbfe', '#1e40af', 2),
    apple: path('M0,-9 C-9,-16 -20,-9 -18,4 C-16,17 -6,19 0,15 C6,19 16,17 18,4 C20,-9 9,-16 0,-9 Z', '#ef4444', '#991b1b', 2) + path('M0,-9 Q1,-16 5,-19', null, SOIL_D, 2.4),
    oil: rect(-5, -23, 10, 9, '#ea580c', '#9a3412', 2, 1.6) + path('M-5,-14 L-5,-10 Q-13,-7 -13,0 L-13,18 Q-13,21 -10,21 L10,21 Q13,21 13,18 L13,0 Q13,-7 5,-10 L5,-14 Z', '#fef9c3', '#a16207', 2) + path('M-11,1 L11,1 L11,18 L-11,18 Z', '#facc15', null, 0),
    lard: path('M-20,-4 L-10,-13 L20,-13 L12,-4 Z', '#fffbeb', '#a8a29e', 2) + rect(-20, -4, 32, 17, '#fef3c7', '#a8a29e', 1, 2) + path('M12,-4 L20,-13 L20,4 L12,13 Z', '#e7e5e4', '#a8a29e', 2),
    butter: path('M-20,-4 L-10,-13 L20,-13 L12,-4 Z', '#fef08a', '#a16207', 2) + rect(-20, -4, 32, 17, '#fde047', '#a16207', 1, 2) + path('M12,-4 L20,-13 L20,4 L12,13 Z', '#facc15', '#a16207', 2),
    cheese: path('M-21,4 L16,-15 L21,4 Z', '#fcd34d', '#b45309', 2) + rect(-21, 4, 42, 12, '#fbbf24', '#b45309', 1, 2) + dots([[-8, 10], [6, 11], [9, -4]], 3, '#b45309'),
    milk: path('M-12,-19 L12,-19 L9,19 L-9,19 Z', '#f1f5f9', '#475569', 2) + path('M-11,-9 L11,-9 L9,18 L-9,18 Z', '#ffffff', '#cbd5e1', 1.5)
  };

  /* ---------------------------------------------------------------- 1. hook: two glasses of water */
  function glass(x, ok) {
    var s = rect(x, 150, 100, 120, '#e0f2fe', GLASS, 8, 3);
    s += line(x, 176, x + 100, 176, GLASS, 2.5);
    if (ok) [0, 1, 2, 3, 4].forEach(function (i) { s += circ(x + 18 + i * 17, 200 + (i % 3) * 18, 4, LEAF, null, 0); });
    return s;
  }
  function sprig(cx, top, ok) {
    var s = line(cx, 176, cx, top, ok ? LEAF_D : '#a3a34a', ok ? 5 : 4);
    if (ok) {
      s += ell(cx - 20, top + 26, 19, 9, LEAF, LEAF_D, -22) + ell(cx + 20, top + 16, 19, 9, LEAF, LEAF_D, 22) + ell(cx, top + 2, 13, 8, LEAF, LEAF_D, 0);
    } else {
      s += ell(cx - 15, top + 18, 13, 6, YELLOW, '#a16207', -24) + ell(cx + 15, top + 26, 13, 6, '#fde68a', '#a16207', 24);
    }
    return s;
  }
  var figHook = pic(
    T(200, 34, 'Sau một tuần', 'After one week', { weight: 800 }) +
    glass(46, false) + sprig(96, 104, false) +
    glass(254, true) + sprig(304, 84, true) +
    T(102, 298, 'Cốc A: nước', 'Glass A: water', { weight: 800 }) +
    T(298, 298, 'Cốc B: khoáng', 'B: minerals', { weight: 800 }), 342);

  /* ---------------------------------------------------------------- 2. the water molecule */
  var figMolecule = (function () {
    var ox = 200, oy = 112, k = 1, phi = 0;
    var a = 52.25 * Math.PI / 180, L = 66, R = 58;
    var s = mol(ox, oy, k, phi, true);
    s += path('M' + +(ox + R * Math.sin(a)).toFixed(1) + ',' + +(oy + R * Math.cos(a)).toFixed(1) + ' A' + R + ',' + R + ' 0 0 1 ' + +(ox - R * Math.sin(a)).toFixed(1) + ',' + +(oy + R * Math.cos(a)).toFixed(1), null, TEAL, 3);
    s += T(ox, 210, '104,5° (mở rộng)', '104.5° (extra)', { weight: 800, fill: TEAL });
    s += T(ox, 268, 'Hai đầu nhiễm điện trái dấu', 'Two ends, opposite charges', { weight: 800 });
    return pic(s + '', 310);
  })();

  /* ---------------------------------------------------------------- 3. chain: why water dissolves things */
  /* rot 90: both H atoms sit to the right of O. Molecule 1's H (+) ends face molecule 2's O (−) end. */
  var DIP = (function () {
    var k = 0.85, L = 66 * k, a = 52.25 * Math.PI / 180, dx = +(L * Math.cos(a)).toFixed(1), dy = +(L * Math.sin(a)).toFixed(1);
    return { k: k, dx: dx, dy: dy, o1: [84, 104], o2: [250, 104] };
  })();
  var figDipole = pic((function () {
    var s = mol(DIP.o1[0], DIP.o1[1], DIP.k, 90, false) + mol(DIP.o2[0], DIP.o2[1], DIP.k, 90, false);
    var hx = DIP.o1[0] + DIP.dx, oR = 22 * DIP.k;
    s += line(hx + 10, DIP.o1[1] - DIP.dy + 4, DIP.o2[0] - oR - 2, DIP.o2[1] - 6, BLUE, 3, '7 6') +
      line(hx + 10, DIP.o1[1] + DIP.dy - 4, DIP.o2[0] - oR - 2, DIP.o2[1] + 6, BLUE, 3, '7 6');
    [DIP.o1, DIP.o2].forEach(function (o) {
      s += T(o[0], o[1] - oR - 8, '\u2212', '\u2212', { size: 30, weight: 800, fill: BLUE });
      s += T(o[0] + DIP.dx, o[1] - DIP.dy - 16, '+', '+', { size: 30, weight: 800, fill: ORANGE });
      s += T(o[0] + DIP.dx, o[1] + DIP.dy + 38, '+', '+', { size: 30, weight: 800, fill: ORANGE });
    });
    return s + T(200, 218, 'Đầu dương hút đầu âm', 'Opposite ends pull together', { weight: 800 });
  })(), 262);

  var figSalt = pic(
    rect(28, 46, 150, 120, '#e0f2fe', GLASS, 6, 3) + line(28, 66, 178, 66, GLASS, 2.5) +
    rect(48, 128, 40, 30, '#e2e8f0', '#64748b', 4, 2) +
    [0, 1, 2, 3, 4, 5].map(function (i) { return circ(96 + i * 15, 120 - i * 12, 6, i % 2 ? RED : BLUE, null, 0); }).join('') +
    arr(186, 106, 226, 106, MUTED, 4) +
    circ(286, 74, 26, '#fecaca', RED, 2.5) + circ(352, 128, 26, '#bfdbfe', BLUE, 2.5) +
    T(286, 82, 'Na', 'Na', { size: 24, weight: 800, fill: '#7f1d1d' }) + T(352, 136, 'Cl', 'Cl', { size: 24, weight: 800, fill: '#1e3a8a' }) +
    circ(252, 62, 9, AQUA, BLUE, 1.5) + circ(262, 108, 9, AQUA, BLUE, 1.5) + circ(322, 116, 9, AQUA, BLUE, 1.5) + circ(382, 148, 9, AQUA, BLUE, 1.5) +
    T(200, 196, 'Muối tách ra, tan đều', 'Salt spreads in water', { weight: 800 }), 238);

  var figSpread = pic(
    T(200, 40, 'Ống dẫn trong cơ thể', 'A vessel inside the body', { weight: 800 }) +
    rect(24, 78, 352, 56, '#dbeafe', BLUE, 28, 3) +
    [0, 1, 2, 3, 4, 5, 6].map(function (i) { return circ(52 + i * 48, 100 + (i % 3) * 9 - 9, 8, [RED, AMBER, PURPLE][i % 3], '#fff', 1.5); }).join('') +
    chev(124, 106, 1, BLUE) + chev(220, 106, 1, BLUE) + chev(316, 106, 1, BLUE) +
    T(200, 170, 'Chất tan đi theo dòng nước', 'Dissolved stuff rides water', { weight: 800 }), 214);

  /* ---------------------------------------------------------------- 4. four roles of water */
  function roleIcon(kind, x, y) {
    if (kind === 'cell') return circ(x, y, 19, '#dcfce7', LEAF_D, 2.5) + circ(x, y, 7, LEAF_D, null, 0);
    if (kind === 'dissolve') return rect(x - 16, y - 18, 32, 36, '#e0f2fe', GLASS, 4, 2.5) + circ(x - 6, y + 6, 4, BLUE, null, 0) + circ(x + 6, y - 4, 4, BLUE, null, 0) + circ(x + 2, y + 12, 3, BLUE, null, 0);
    if (kind === 'carry') return rect(x - 20, y - 10, 40, 20, '#dbeafe', BLUE, 10, 2.5) + circ(x - 8, y, 4, PURPLE, null, 0) + circ(x + 4, y, 4, RED, null, 0) + chev(x + 16, y, 1, BLUE);
    if (kind === 'leaf') return ell(x, y, 20, 11, LEAF, LEAF_D, -30) + line(x - 14, y + 8, x + 14, y - 8, LEAF_D, 2);
    return rect(x - 5, y - 20, 10, 30, '#f8fafc', RED, 5, 2.5) + circ(x, y + 15, 10, RED, null, 0) + line(x - 10, y - 12, x - 6, y - 12, RED, 2) + line(x - 10, y - 4, x - 6, y - 4, RED, 2);
  }
  var ROLE_ROWS = [
    { k: 'cell', vi: 'Tạo nên tế bào', en: 'Builds up cells' },
    { k: 'dissolve', vi: 'Hoà tan chất', en: 'Dissolves substances' },
    { k: 'carry', vi: 'Chở chất đi khắp', en: 'Carries them around' },
    { k: 'leaf', vi: 'Nguyên liệu quang hợp', en: 'Raw material of photosynthesis' },
    { k: 'heat', vi: 'Điều hoà nhiệt độ', en: 'Keeps temperature steady' }
  ];
  var figRoles = pic(ROLE_ROWS.map(function (r, i) {
    var y = 64 + i * 76;
    return roleIcon(r.k, 52, y) + T(92, y, r.vi, r.en, { anchor: 'start', weight: 800 }) + line(28, y + 36, 372, y + 36, '#e2e8f0', 2);
  }).join(''), 418);

  /* ---------------------------------------------------------------- 5. how much water: bars drawn to scale */
  var PCT = [
    { vi: 'Sứa biển', en: 'Jellyfish', p: 95, label: '≈ 95%', color: '#60a5fa' },
    { vi: 'Vài loài sống dưới nước', en: 'Some water species', p: 90, label: '> 90%', color: BLUE },
    { vi: 'Người', en: 'Humans', p: 70, label: '≈ 70%', color: TEAL }
  ];
  var figPercent = (function () {
    var s = T(200, 34, 'Phần nước trong cơ thể', 'Share of water in the body', { weight: 800 });
    PCT.forEach(function (r, i) {
      var y = 94 + i * 112, w = Math.round(360 * r.p / 100);
      s += T(20, y, r.vi, r.en, { anchor: 'start', weight: 800 });
      s += rect(20, y + 34, 360, 36, '#e2e8f0', null, 12, 0) + rect(20, y + 34, w, 36, r.color, null, 12, 0);
      s += T(20 + w - 10, y + 60, r.label, r.label, { anchor: 'end', size: 24, weight: 800, fill: '#fff' });
    });
    return pic(s, 412);
  })();

  /* ---------------------------------------------------------------- 6. the five food groups */
  var FOOD_ROWS = [
    { vi: 'Chất đạm', en: 'Protein', pics: ['meat', 'fish', 'egg'], color: RED },
    { vi: 'Chất bột đường', en: 'Carbohydrates', pics: ['rice', 'potato'], color: AMBER },
    { vi: 'Chất béo', en: 'Fats', pics: ['oil', 'lard'], color: PURPLE },
    { vi: 'Vitamin', en: 'Vitamins', pics: ['greens', 'apple'], color: TEAL },
    { vi: 'Chất khoáng', en: 'Minerals', pics: ['milk', 'greens'], color: BLUE }
  ];
  var figFoods = pic(
    T(200, 36, 'Năm nhóm chất dinh dưỡng', 'The five nutrient groups', { weight: 800 }) +
    FOOD_ROWS.map(function (r, i) {
      var y = 108 + i * 72;
      return rect(12, y - 20, 6, 48, r.color, null, 3, 0) + T(28, y, r.vi, r.en, { anchor: 'start', weight: 800 }) +
        r.pics.map(function (p, k) { return at(248 + k * 58, y + 4, 1.12, FOOD[p]); }).join('') +
        (i < 4 ? line(28, y + 38, 388, y + 38, '#e2e8f0', 2) : '');
    }).join(''), 440);

  /* ---------------------------------------------------------------- 7. minerals for a plant */
  var figMinerals = pic(
    line(100, 150, 100, 60, LEAF_D, 5) + ell(78, 78, 22, 10, LEAF, LEAF_D, -25) + ell(122, 66, 22, 10, LEAF, LEAF_D, 25) +
    path('M100,150 L74,186 M100,150 L100,190 M100,150 L126,186', null, SOIL_D, 4) +
    rect(30, 150, 140, 46, SOIL, SOIL_D, 6, 2) +
    circ(56, 172, 15, RED, null, 0) + circ(100, 178, 15, AMBER, null, 0) + circ(144, 172, 15, BLUE, null, 0) +
    T(56, 179, 'N', 'N', { size: 22, weight: 800, fill: '#fff' }) + T(100, 185, 'P', 'P', { size: 22, weight: 800, fill: '#fff' }) + T(144, 179, 'K', 'K', { size: 22, weight: 800, fill: '#fff' }) +
    arr(60, 156, 88, 128, BLUE, 3.5) + arr(104, 162, 102, 138, BLUE, 3.5) + arr(142, 156, 116, 130, BLUE, 3.5) +
    T(292, 52, 'Rễ hút khoáng', 'Roots take minerals', { weight: 800 }) +
    line(188, 40, 188, 300, LINE, 2) +
    ell(100, 232, 58, 26, LEAF, LEAF_D, -8) + path('M48,244 L152,222', null, LEAF_D, 2) + ell(128, 228, 26, 15, '#fde047', '#a16207', -8) +
    T(296, 212, 'Thiếu khoáng', 'Few minerals', { weight: 800 }) +
    T(296, 272, 'Chậm lớn', 'Stunted', { weight: 800 }) +
    line(188, 300, 188, 424, LINE, 2) +
    path('M40,358 L150,358', null, SOIL_D, 6) + circ(62, 344, 11, '#a3e635', SOIL_D, 2) + circ(92, 374, 11, '#a3e635', SOIL_D, 2) + circ(126, 348, 11, '#a3e635', SOIL_D, 2) +
    T(292, 338, 'Nốt sần rễ đậu', 'Bean root nodules', { weight: 800 }) +
    T(294, 398, 'Thêm đạm cho đất', 'Add soil nitrogen', { weight: 800 }), 444);

  /* ---------------------------------------------------------------- 8. summary map (block diagram, computed) */
  function drop(x, y, k) { return at(x, y, k, path('M0,-13 C3,-7 9,-1 9,4 C9,9 5,12 0,12 C-5,12 -9,9 -9,4 C-9,-1 -3,-7 0,-13 Z', AQUA, BLUE, 1.8)); }
  var SUM_ROWS = [
    { vi: 'Nước, thức ăn ngoài', en: 'Water, food outside', color: MUTED, pic: function (y) { return drop(34, y, 1) + at(60, y, 0.72, FOOD.rice); } },
    { vi: 'Sinh vật lấy chất vào', en: 'Organisms take them in', color: TEAL, pic: function (y) {
      return line(50, y + 6, 50, y - 14, LEAF_D, 3.5) + ell(40, y - 14, 10, 5, LEAF, LEAF_D, -24) + ell(60, y - 14, 10, 5, LEAF, LEAF_D, 24) +
        path('M50,' + (y + 6) + ' L38,' + (y + 22) + ' M50,' + (y + 6) + ' L50,' + (y + 24) + ' M50,' + (y + 6) + ' L62,' + (y + 22), null, SOIL_D, 2.5) + dots([[30, y + 14], [70, y + 14]], 3.5, BLUE); } },
    { vi: 'Nước chở tới tế bào', en: 'Water carries to cells', color: BLUE, pic: function (y) { return rect(26, y - 12, 48, 24, '#dbeafe', BLUE, 12, 2.5) + dots([[37, y - 2], [48, y + 4]], 3.6, RED) + chev(61, y, 1, BLUE); } },
    { vi: 'Tế bào lớn, hoạt động', en: 'Cells work and grow', color: LEAF_D, pic: function (y) { return circ(35, y + 5, 10, '#dcfce7', LEAF_D, 2.5) + circ(35, y + 5, 3.5, LEAF_D, null, 0) + circ(62, y, 16, '#dcfce7', LEAF_D, 2.5) + circ(62, y, 5.5, LEAF_D, null, 0); } },
    { vi: 'Trả chất thải ra ngoài', en: 'Waste goes back out', color: ORANGE, pic: function (y) { return circ(37, y, 13, '#ffedd5', ORANGE, 2.5) + dots([[33, y - 3], [39, y + 4]], 2.8, SOIL_D) + arr(46, y, 72, y, ORANGE, 3); } }
  ];
  var figSummary = (function () {
    var s = '<svg viewBox="0 0 400 504" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="504" rx="16" fill="#f8fafc"/>';
    SUM_ROWS.forEach(function (r, i) {
      var y = 32 + i * 96;
      s += rect(16, y, 344, 64, '#ffffff', r.color, 16, 3) + r.pic(y + 32) + T(84, y + 28, r.vi, r.en, { anchor: 'start', weight: 800 });
      if (i < SUM_ROWS.length - 1) s += arr(200, y + 68, 200, y + 92, r.color, 4);
    });
    /* the return path: waste goes back to the environment, drawn outside the boxes */
    s += line(364, 448, 388, 448, MUTED, 3, '8 6') + line(388, 448, 388, 64, MUTED, 3, '8 6') + arr(388, 64, 366, 64, MUTED, 4);
    return s + '</svg>';
  })();

  /* ---------------------------------------------------------------- practice figures */
  /* only the foods are drawn: naming the groups here would answer the question */
  var PLATES = [
    { id: 'A', foods: ['rice', 'potato', 'bread'] },
    { id: 'B', foods: ['rice', 'fish', 'greens', 'oil'] },
    { id: 'C', foods: ['meat', 'butter', 'cheese'] }
  ];
  var figPlates = pic(PLATES.map(function (p, i) {
    var cx = 70 + i * 130, cy = 106, spots = p.foods.length === 4 ? [[-24, -24], [24, -24], [-24, 25], [25, 24]] : [[-24, -21], [25, -21], [0, 26]];
    return T(cx, 32, p.id, p.id, { size: 26, weight: 800 }) + dish(cx, cy, 62) +
      p.foods.map(function (f, k) { return '<g data-food="' + p.id + '-' + f + '">' + at(cx + spots[k][0], cy + spots[k][1], 0.95, FOOD[f]) + '</g>'; }).join('');
  }).join(''), 180);

  /* the start of the experiment: two equal seedlings; the later difference is the question */
  function tank(x) {
    var c = x + 80;
    return rect(x, 86, 160, 104, '#e0f2fe', GLASS, 10, 3) + rect(x + 16, 80, 128, 14, '#fef3c7', '#a16207', 5, 2) +
      '<g data-seedling="' + x + '">' + path('M' + c + ',94 L' + (c - 18) + ',134 M' + c + ',94 L' + c + ',144 M' + c + ',94 L' + (c + 18) + ',134', null, SOIL_D, 2.5) +
      line(c, 94, c, 44, LEAF_D, 5) + ell(c - 20, 60, 20, 9, LEAF, LEAF_D, -22) + ell(c + 20, 52, 20, 9, LEAF, LEAF_D, 22) + '</g>';
  }
  var figPots = pic(tank(18) + tank(222) + T(364, 52, '?', '?', { size: 30, weight: 800, fill: RED }) +
    T(98, 224, 'A: đủ khoáng', 'A: all minerals', { weight: 800 }) + T(302, 224, 'B: thiếu kali', 'B: lacks potassium', { weight: 800 }), 266);

  var figApply = (function () {
    var s = T(200, 34, 'Một ngày uống nước', 'A day of drinking water', { weight: 800 }) + line(28, 200, 372, 200, MUTED, 2.5);
    [[70, 'Sáng', 'Morning', 2], [200, 'Trưa', 'Noon', 2], [330, 'Chiều', 'Afternoon', 2]].forEach(function (c) {
      for (var i = 0; i < c[3]; i++) {
        var x = c[0] - 18 + i * 34;
        s += path('M' + (x - 13) + ',' + (142 - i * 4) + ' L' + (x + 13) + ',' + (142 - i * 4) + ' L' + (x + 10) + ',' + 198 + ' L' + (x - 10) + ',' + 198 + ' Z', '#dbeafe', GLASS, 2.5);
        s += rect(x - 10, 168 - i * 4, 20, 30 + i * 4, AQUA, null, 3, 0);
      }
      s += T(c[0], 232, c[1], c[2], { weight: 800 });
    });
    return pic(s, 276);
  })();

  /* Added 11/12/2026 (Tự soạn theo nội dung bài; words and pictures our own) */
  /* practice: same 40 kg, a person and a jellyfish. Each gauge is 100 px tall and filled to its water share (70 px, 95 px). No kg of water shown. */
  function waterGauge(x, p) {
    return rect(x, 40, 26, 100, '#e2e8f0', MUTED, 6, 2) +
      '<rect class="water-gauge" data-p="' + p + '" x="' + x + '" y="' + (140 - p) + '" width="26" height="' + p + '" rx="6" fill="' + AQUA + '"/>';
  }
  var figJellyfish = pic(
    line(200, 24, 200, 330, LINE, 2, '6 6') +
    waterGauge(26, 70) + circ(118, 56, 16, '#fde68a', '#b45309', 2.5) +
    path('M118,74 L118,118 M118,84 L96,104 M118,84 L140,104 M118,118 L104,148 M118,118 L132,148', null, TEAL, 7) +
    waterGauge(214, 95) + path('M262,100 Q300,26 338,100 Q300,92 262,100 Z', '#bfdbfe', BLUE, 2.5) +
    [272, 288, 304, 320, 334].map(function (x) { return path('M' + x + ',100 q-6,12 0,24 q6,12 0,24', null, '#60a5fa', 3); }).join('') +
    T(100, 186, 'Người: 40 kg', 'Human: 40 kg', { weight: 800 }) + T(100, 244, '70 % nước', '70 % water', { weight: 800, fill: TEAL }) +
    T(300, 186, 'Sứa: 40 kg', 'Jellyfish: 40 kg', { weight: 800 }) + T(300, 244, 'Khô: còn 5 %', 'Dry: 5 % left', { weight: 800, fill: BLUE }) +
    T(300, 302, '? kg nước', '? kg of water', { weight: 800, fill: RED }), 346);

  /* Added 11/12/2026 (Tự soạn theo nội dung bài; words and pictures our own) */
  /* apply: season 1 soybeans (plain roots, no nodules drawn: that is the answer), arrow, season 2 rice with "?" */
  function soyPlant(x) {
    return line(x, 140, x, 84, LEAF_D, 4) + ell(x - 13, 84, 12, 7, LEAF, LEAF_D, -30) + ell(x + 13, 84, 12, 7, LEAF, LEAF_D, 30) + ell(x, 72, 8, 12, LEAF, LEAF_D, 0) +
      ell(x - 11, 110, 10, 6, LEAF, LEAF_D, -30) + ell(x + 11, 106, 10, 6, LEAF, LEAF_D, 30) +
      line(x, 140, x, 164, SOIL_D, 2.5) + line(x, 148, x - 12, 162, SOIL_D, 2) + line(x, 150, x + 12, 164, SOIL_D, 2);
  }
  function riceTuft(x) {
    return [-12, -6, 0, 6, 12].map(function (d) { return path('M' + x + ',132 Q' + (x + d * 0.5) + ',100 ' + (x + d * 1.6) + ',' + (68 + Math.abs(d)), null, LEAF_D, 3); }).join('');
  }
  var figNodules = pic(
    rect(14, 140, 172, 34, SOIL, null, 6) + soyPlant(52) + soyPlant(100) + soyPlant(148) +
    arr(190, 110, 212, 110, MUTED, 4) +
    rect(216, 128, 170, 46, SOIL, null, 6) + rect(216, 126, 170, 10, AQUA, null, 4) + [240, 274, 308, 342].map(riceTuft).join('') +
    T(374, 56, '?', '?', { size: 30, weight: 800, fill: RED }) +
    T(100, 214, 'Vụ 1: đậu tương', 'Season 1: soy', { weight: 800, fill: LEAF_D }) +
    T(300, 214, 'Vụ 2: trồng lúa', 'Season 2: rice', { weight: 800, fill: LEAF_D }), 258);

  /* connect: light and carbon dioxide reach the leaf, the soil is dry; how much the leaf makes is the question */
  var figConnect = pic(
    circ(60, 56, 22, '#fde047', '#ca8a04', 2.5) + [0, 45, 90, 135, 180, 225, 270, 315].map(function (d) {
      var a = d * Math.PI / 180; return line(+(60 + 28 * Math.cos(a)).toFixed(1), +(56 + 28 * Math.sin(a)).toFixed(1), +(60 + 36 * Math.cos(a)).toFixed(1), +(56 + 36 * Math.sin(a)).toFixed(1), '#ca8a04', 3);
    }).join('') + arr(96, 66, 146, 86, '#ca8a04', 4) + T(76, 124, 'Nắng: đủ', 'Light: enough', { weight: 800, fill: '#854d0e' }) +
    T(76, 200, 'CO₂: đủ', 'CO₂: enough', { weight: 800, fill: '#334155' }) + arr(124, 180, 158, 134, MUTED, 4) +
    line(200, 214, 200, 84, LEAF_D, 5) + ell(172, 112, 28, 12, LEAF, LEAF_D, -20) + ell(228, 100, 28, 12, LEAF, LEAF_D, 20) + ell(200, 80, 9, 16, LEAF, LEAF_D, 0) +
    path('M152,214 L248,214 L238,266 L162,266 Z', '#e7c9a0', SOIL_D, 2.5) + path('M170,214 L178,228 L172,240 M204,214 L198,230 L208,244 M232,214 L226,226', null, SOIL_D, 2) +
    arr(264, 98, 304, 98, LEAF_D, 4) + T(302, 46, 'Chất hữu cơ: ?', 'Organic matter: ?', { weight: 800, fill: LEAF_D }) +
    drop(276, 226, 1.3) + line(262, 242, 292, 210, RED, 3.5) + T(306, 176, 'Nước: thiếu', 'Water: too little', { weight: 800, fill: '#b91c1c' }), 284);

  KL.registerLesson({
    id: 'b7-water-nutrients',
    version: 7,
    owner: 'Qoder-dot9',
    minutes: 40,
    summary: q('Cành rau trong cốc nước sạch vẫn vàng dù đủ nắng. Nước làm được gì cho cơ thể, và chất dinh dưỡng góp phần nào?',
      'The water-spinach stick in plain water still turned yellow, with plenty of light. What does water do for a living body, and what do nutrients add?'),

    terms: [
      { vi: 'nước', en: 'water', note: q('thành phần chủ yếu của tế bào và cơ thể', 'the main part of cells and of the body') },
      { vi: 'phân cực', en: 'polar', note: q('một đầu nhiễm điện âm, một đầu nhiễm điện dương', 'one end charged negative, the other positive') },
      { vi: 'liên kết cộng hoá trị', en: 'covalent bond', note: q('hai nguyên tử góp chung cặp electron để gắn nhau', 'two atoms share a pair of electrons to stay joined') },
      { vi: 'dung môi', en: 'solvent', note: q('chất hoà tan chất khác, ở đây là nước', 'the substance that dissolves another one; here, water') },
      { vi: 'chất dinh dưỡng', en: 'nutrient', note: q('chất trong thức ăn cung cấp nguyên liệu và năng lượng', 'what food supplies as material and energy') },
      { vi: 'chất đạm', en: 'protein', note: q('nguyên liệu cấu tạo tế bào, giúp trao đổi chất thuận lợi', 'builds cells and helps the chemistry of life run') },
      { vi: 'chất bột đường', en: 'carbohydrate', note: q('nguồn cung cấp năng lượng chủ yếu', 'the main energy supply') },
      { vi: 'chất béo', en: 'lipid', note: q('dự trữ năng lượng, chống mất nhiệt, hoà tan một số vitamin', 'stores energy, resists heat loss, dissolves some vitamins') },
      { vi: 'chất khoáng', en: 'mineral', note: q('như N, P, K; cây hút từ đất khi tan trong nước', 'such as N, P, K; a plant takes them from soil dissolved in water') },
      { vi: 'nốt sần', en: 'root nodule', note: q('u trên rễ cây họ Đậu, có vi khuẩn biến khí nitrogen thành dạng cây hấp thụ được', 'a lump on bean roots whose bacteria turn nitrogen gas into a form the plant can absorb') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn ', verified: '2026-12-16',
        title: { vi: 'Vì sao cây và người cần nước, chất dinh dưỡng', en: 'Why plants and people need water and nutrients' },
        url: 'https://www.youtube.com/watch?v=ld3xbONr2t4' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Rễ hút nước và chất khoáng đưa lên lá', en: 'Roots take up water and minerals to the leaves' },
        url: 'https://www.youtube.com/watch?v=Tbqrfg4ujX0' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Động vật thu nhận, tiêu hoá và vận chuyển chất', en: 'How animals take in, digest and move nutrients' },
        url: 'https://www.youtube.com/watch?v=gpOEGVWKAj8' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Phân tử nước và tính phân cực', 'The water molecule and polarity (English)'),
        url: search('water molecule polarity explained for students') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Các nhóm chất dinh dưỡng trong bữa ăn', 'The nutrient groups in a meal (English)'),
        url: search('nutrients in food protein carbohydrate fat vitamins minerals') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Con cắm hai cành rau muống giống nhau vào hai cốc. Cốc A chỉ có nước sạch, cốc B có nước pha thêm chất khoáng. Hai cốc để cạnh nhau, cùng chỗ có nắng.',
          'You put two identical water-spinach sticks into two glasses. Glass A holds plain water, glass B water with added minerals. Both stand in the same light.'),
        figure: { svg: figHook,
          alt: q('Hai cốc nước có cành rau muống cắm trong đó. Cốc A bên trái lá vàng, nhỏ. Cốc B bên phải lá xanh, cao hơn, trong nước có chấm xanh của khoáng.',
            'Two glasses with a spinach stick each. The left glass A has a small yellowing stick. The right glass B has a taller green stick, with green dots of minerals in the water.') },
        prompt: q('Sau một tuần, cành nào lớn tốt hơn?', 'After one week, which stick grows better?'),
        options: [
          { text: q('Cành ở cốc A, vì nước sạch tinh khiết tốt hơn', 'The one in glass A, pure water is better') },
          { text: q('Cành ở cốc B vì có thêm chất khoáng', 'The one in glass B, it gets minerals too') },
          { text: q('Hai cành lớn như nhau vì cùng có nước', 'Both the same, since both have water') }
        ],
        answer: 1,
        reveal: q('Cành B xanh và nhú lá non, cành A vàng đi. Nước vẫn cần cho cả hai cốc, nhưng chỉ nước thì chưa đủ: cây cần chất khoáng hoà tan trong nước. Vì thế người ta trồng được rau trong cốc nước, miễn là nước pha đủ khoáng.',
          'Stick B stays green and starts a new leaf, while stick A yellows. Both glasses needed water, but water alone is not enough: a plant needs minerals dissolved in it. That is why vegetables can grow in water, as long as the water holds the right minerals.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Widget có hai chế độ. Chế độ Đĩa ăn xếp món con chọn vào khay và đếm điểm của năm nhóm chất. Chế độ Nước trong ngày cho con thêm bớt lượng nước vào và ra.',
          'The widget has two modes. "My plate" puts the foods you choose on a tray and counts the five nutrient groups. "Water in a day" lets you add and remove water in and out.'),
        widget: 'b7-water-nutrients/nutrient-lab',
        tasks: [
          { id: 'plate-full', auto: true, text: q('Xếp món vào khay cho đủ cả năm nhóm chất.', 'Fill the tray so all five nutrient groups have points.') },
          { id: 'fat-role', auto: true, text: q('Chọn một món giàu chất béo và đọc vai trò của chất béo.', 'Choose a fatty food and read what fat is for.') },
          { id: 'water-even', auto: true, text: q('Chỉnh để lượng nước vào đúng bằng lượng nước ra.', 'Set the water so that intake equals loss.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Nước là thành phần chủ yếu của tế bào và cơ thể. Thiếu nước, các quá trình sống bị rối loạn, dù con có ăn đủ.',
            'Water is the main part of every cell and body. Short of water, life processes go wrong, even if you eat well.') },
          { type: 'figure', svg: figMolecule,
            alt: q('Mô hình phân tử nước: quả cầu oxygen đỏ ở giữa, hai quả cầu hydrogen trắng nối xuống dưới tạo góc 104,5 độ (số mở rộng, SGK không nêu). Đầu oxygen ghi dấu âm, hai đầu hydrogen ghi dấu dương.',
              'A water molecule: the red oxygen ball in the middle, two white hydrogen balls joined below it at an angle of 104.5 degrees (an extra fact, not in the book). The oxygen end is marked negative, the hydrogen ends positive.'),
            caption: q('1 oxygen, 2 hydrogen, nối bằng liên kết cộng hoá trị. Đầu oxygen âm, đầu hydrogen dương. Góc 104,5° là kiến thức mở rộng.', '1 oxygen, 2 hydrogen, joined by covalent bonds. Oxygen end negative, hydrogen ends positive. The 104.5° angle is extra, beyond the book.') },
          { type: 'chain', title: q('Vì sao nước hoà tan được nhiều chất', 'Why water dissolves so many things'), items: [
            { svg: figDipole,
              alt: q('Hai phân tử nước cạnh nhau. Các mũi tên nét đứt xanh nối đầu dương của phân tử này với đầu âm của phân tử kia.',
                'Two water molecules side by side. Blue dashed lines join the positive end of one to the negative end of the other.'),
              text: q('Hai đầu phân tử nước nhiễm điện trái dấu, nên phân tử này hút phân tử kia.',
                'A water molecule is charged at opposite ends, so one molecule pulls on the next.') },
            { svg: figSalt,
              alt: q('Cốc nước có khối muối dưới đáy, các chấm đỏ và xanh tách ra đi lên. Vòng bên phải phóng to hai hạt muối đã tách rời.',
                'A glass with a salt block at the bottom; red and blue dots drift upward away from it. The right panel zooms in on two salt particles that have split apart.'),
              text: q('Nước vây quanh các hạt muối và kéo chúng tách ra, tan đều trong cốc.',
                'Water crowds around the salt particles and pulls them apart until they spread through the glass.') },
            { svg: figSpread,
              alt: q('Ống nằm ngang màu xanh, bên trong các chấm màu đỏ, cam, tím nằm rải rác, ba mũi tên chỉ sang phải.',
                'A horizontal blue tube. Inside, red, orange and purple dots sit scattered, with three arrows pointing right.'),
              text: q('Chất đã tan nằm đều trong nước và được dòng nước chở đi khắp cơ thể.',
                'The dissolved stuff is spread evenly in the water and carried around the body by the stream.') }
          ] },
          { type: 'check', question: { id: 'c-solvent', type: 'mcq',
            prompt: q('Nước kéo được các hạt muối rời nhau ra. Đặc điểm nào của phân tử nước giúp làm việc đó?', 'Water can pull salt particles apart. Which feature of a water molecule lets it do so?'),
            options: [
              { text: q('Phân tử nước nặng hơn hạt muối', 'It is heavier than salt particles'),
                feedback: q('Nặng hay nhẹ không quyết định. Đường vẫn tan dù nhẹ hay nặng.', 'Weight decides nothing here. Sugar dissolves whatever it weighs.') },
              { text: q('Phân tử nước có hai đầu trái dấu', 'It has two oppositely charged ends'), correct: true,
                feedback: q('Đúng. Hai đầu trái dấu của nước hút các phân tử chất tan và kéo chúng tách ra.', 'Right. The two opposite ends of water pull at the solute particles and separate them.') },
              { text: q('Phân tử nước luôn ấm hơn muối', 'It is always warmer than the salt'),
                feedback: q('Nước lạnh vẫn pha được đường. Nhiệt độ chỉ làm tan nhanh hơn thôi.', 'Cold water still dissolves sugar. Warmth only makes it faster.') }
            ],
            explain: q('Nhờ tính phân cực, nước hút và tách nhiều chất ra khỏi nhau, nên được gọi là dung môi.', 'Because it is polar, water pulls many substances apart, so we call it a solvent.') } },
          { type: 'figure', svg: figRoles,
            alt: q('Năm hàng, mỗi hàng một biểu tượng và một dòng chữ: tạo nên tế bào, hoà tan chất, chở chất đi khắp, nguyên liệu quang hợp, điều hoà nhiệt độ.',
              'Five rows, each with an icon and a line of text: builds cells, dissolves substances, carries them around, raw material of photosynthesis, keeps the temperature steady.'),
            caption: q('Năm việc chính của nước (SGK tr.123).', 'The five main jobs of water.') },
          { type: 'callout', kind: 'myth', text: q('**“Chỉ khát mới cần uống nước.”** Sai. Cơ thể mất nước liên tục qua hơi thở, mồ hôi và nước tiểu. Cảm giác khát đến muộn, lúc ấy cơ thể đã thiếu nước rồi.',
            '"You only need to drink when you are thirsty." Wrong. The body loses water all the time through breathing, sweat and urine. Thirst arrives late, when water is already short.') },
          { type: 'figure', svg: figPercent,
            alt: q('Ba thanh nằm ngang cùng thang: sứa biển khoảng 95 phần trăm, vài loài sống dưới nước hơn 90 phần trăm, người khoảng 70 phần trăm. Thanh dài nhất là sứa biển.',
              'Three horizontal bars on one scale: jellyfish about 95 per cent, some water species over 90 per cent, humans about 70 per cent. The longest bar is the jellyfish.'),
            caption: q('Số theo SGK tr.123. Thanh giữa vẽ ở mốc 90 %, thật ra là hơn 90 %.', 'Numbers from the book. The middle bar is drawn at 90 per cent; the book says over 90.') },
          { type: 'text', text: q('Ngoài nước, cơ thể còn cần chất dinh dưỡng. Có năm nhóm lớn: chất đạm, chất bột đường, chất béo, vitamin và chất khoáng.',
            'Besides water, a body needs nutrients. There are five large groups: protein, carbohydrate, lipid, vitamins and minerals.') },
          { type: 'figure', svg: figFoods,
            alt: q('Năm hàng, mỗi hàng một nhóm chất và hình món ăn: chất đạm có thịt, cá, trứng; chất bột đường có cơm, khoai; chất béo có dầu, mỡ; vitamin có rau, quả chín; chất khoáng có sữa, rau.',
              'Five rows, each with a nutrient group and pictures of foods: protein with meat, fish, egg; carbohydrates with rice, potato; fats with oil, lard; vitamins with greens, ripe fruit; minerals with milk, greens.'),
            caption: q('Mỗi nhóm có việc riêng. Ví dụ: thịt, cá, trứng; cơm, khoai; dầu, mỡ; rau, quả chín; sữa, rau.', 'Each group has its own job. Examples: meat, fish, egg; rice, potato; oil, lard; greens, ripe fruit; milk, greens.') },
          { type: 'callout', kind: 'myth', text: q('**“Chất béo chỉ có hại.”** Sai. Chất béo dự trữ năng lượng, chống mất nhiệt và hoà tan một số vitamin. Chỉ khi ăn thừa quá mức mới dễ tích mỡ, không tốt cho sức khoẻ.',
            '"Fat is only harmful." Wrong. Fat stores energy, slows heat loss and dissolves some vitamins. Trouble starts only when there is far too much of it.') },
          { type: 'callout', kind: 'myth', text: q('**“Uống nhiều vitamin là có năng lượng.”** Sai. Vitamin không cung cấp năng lượng; nó tham gia các hoạt động trao đổi chất. Thiếu hay thừa đều làm cơ thể bất thường.',
            '"Lots of vitamins give you energy." Wrong. Vitamins supply no energy; they take part in the chemistry of the body. Too little or too much both disturb growth.') },
          { type: 'figure', svg: figMinerals,
            alt: q('Bảng ba ô. Trên: cây non trong đất, ba viên N, P, K cạnh rễ với mũi tên chỉ lên rễ. Giữa: chiếc lá vàng một nửa kèm chữ thiếu khoáng lá vàng. Dưới: đoạn rễ có các u nhỏ, ghi nốt sần rễ đậu.',
              'A three-panel board. Top: a young plant in soil with three pellets N, P, K beside its roots and arrows pointing into them. Middle: a half-yellow leaf, "few minerals: yellow leaf". Bottom: a root with small lumps, labelled bean root nodules.'),
            caption: q('Cây cần khoáng, kể cả loại chỉ cần rất ít.', 'Plants need minerals, even the ones needed only in tiny amounts.') },
          { type: 'callout', kind: 'model', text: q('Hình và điểm nhóm chất trong bài là mô hình đơn giản. SGK ghi tỉ lệ nước “khoảng” 70 %, còn mililít trong widget là số minh hoạ.',
            'The pictures and the group points are simplified models. The book says water is "about" 70 per cent, and the millilitres in the widget are sample numbers.') },
          { type: 'callout', kind: 'warning', text: q('Thử trồng rau trong nước có khoáng thì làm cùng bố mẹ hoặc thầy cô: phân bón do người lớn pha, con không nếm, không uống nước đó. Rửa tay sau khi làm.',
            'Growing a plant in mineral water is done with a parent or teacher: an adult mixes the fertiliser, you never taste or drink that water. Wash your hands afterwards.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ năm ô có hình nhỏ, nối nhau bằng mũi tên xuống: giọt nước và bát cơm ở môi trường; cây hút chất vào; nước chở chất tới tế bào; tế bào hoạt động và lớn lên; chất thải trả ra ngoài. Một mũi tên nét đứt vòng bên phải từ ô cuối về ô đầu.',
            'Five boxes with small pictures, joined by downward arrows: a water drop and a bowl of rice in the environment; a plant takes substances in; water carries them to the cells; the cells work and grow; waste goes back out. A dashed arrow on the right returns from the last box to the first.') },
        keyPoints: [
          { svg: figMolecule, alt: q('Phân tử nước với hai đầu trái dấu.', 'A water molecule with two opposite ends.'),
            text: q('Phân tử nước phân cực nên hoà tan được nhiều chất.', 'A polar water molecule dissolves many substances.') },
          { svg: figRoles, alt: q('Năm việc của nước.', 'The five jobs of water.'),
            text: q('Nước tạo tế bào, hoà tan, chở chất, điều hoà nhiệt.', 'Water builds cells, dissolves, carries, steadies heat.') },
          { svg: figPercent, alt: q('Thanh nước ở sứa biển dài hơn ở người.', 'The jellyfish water bar is longer than the human one.'),
            text: q('Nước chiếm khoảng 70 % khối lượng cơ thể người.', 'Water is about 70 per cent of human body mass.') },
          { svg: figFoods, alt: q('Năm nhóm chất dinh dưỡng.', 'The five nutrient groups.'),
            text: q('Năm nhóm: đạm, chất bột đường, béo, vitamin, khoáng.', 'Five groups: protein, starch, fat, vitamins, minerals.') },
          { svg: figMinerals, alt: q('Cây thiếu khoáng vàng lá, nốt sần thêm đạm cho đất.', 'A mineral-short plant yellows; nodules add nitrogen to the soil.'),
            text: q('Thiếu hay thừa chất, cây và con đều lớn lệch.', 'Too little or too much, growth goes crooked.') }
        ],
        links: [
          { lesson: 'b7-photosynthesis', note: q('Bài Quang hợp cho thấy nước và carbon dioxide là nguyên liệu để lá tạo chất hữu cơ. Đó chính là vai trò "nguyên liệu" của nước trong bài này.',
            'The photosynthesis lesson shows water and carbon dioxide as the raw materials a leaf turns into organic matter. That is the "raw material" job of water in this lesson.') },
          { lesson: 'b7-plant-transport', note: q('Bài Vận chuyển ở cây cho biết nước và chất khoáng theo mạch gỗ từ rễ lên lá, còn hơi nước thoát ra qua khí khổng.',
            'The plant transport lesson shows water and minerals climbing from root to leaf in the xylem, and vapour leaving through the stomata.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-sweat', type: 'mcq', kind: 'explain',
            prompt: q('Giờ thể dục xong, áo con ướt đẫm mồ hôi. Nước trong mồ hôi bay hơi mang theo thứ gì?',
              'After PE your shirt is soaked with sweat. When that water evaporates, what does it take with it?'),
            options: [
              { text: q('Nhiệt thừa của cơ thể', 'Extra heat from the body'), correct: true,
                feedback: q('Đúng. Nước bay hơi mang nhiệt đi nên da mát dần.', 'Right. Evaporating water carries heat off the skin.') },
              { text: q('Chất béo ở dưới da', 'Fat from under the skin'),
                feedback: q('Mồ hôi là nước và một ít muối, không mang chất béo đi.', 'Sweat is water with a little salt; it does not remove fat.') },
              { text: q('Khí oxygen mới hít', 'Oxygen just breathed in'),
                feedback: q('Oxygen vào phổi, còn mồ hôi ra qua tuyến mồ hôi trên da.', 'Oxygen goes into the lungs; sweat leaves through glands in the skin.') },
              { text: q('Chất đạm trong cơ', 'Protein from the muscles'),
                feedback: q('Chất đạm trong cơ không theo mồ hôi ra ngoài.', 'Muscle protein is not lost in sweat.') }
            ],
            explain: q('Bay hơi nước là cách cơ thể thải nhiệt, nên ngày nắng con cần uống bù nhiều hơn.', 'Evaporating water is how the body dumps heat, so on hot days you must drink more.') },

          { id: 'p-plate', type: 'mcq', kind: 'real-world',
            figure: { svg: figPlates,
              alt: q('Ba đĩa A, B, C. Đĩa A có cơm, khoai, bánh mì. Đĩa B có cơm, cá, rau và dầu. Đĩa C có thịt, bơ, phô mai.',
                'Three plates A, B and C. Plate A has rice, potato and bread. Plate B has rice, fish, greens and oil. Plate C has meat, butter and cheese.') },
            prompt: q('Bữa nào trong ba bữa dưới đây đủ cả năm nhóm chất nhất?', 'Which of the three meals covers all five nutrient groups best?'),
            options: [
              { text: q('Bữa A: cơm, khoai, bánh mì', 'Meal A: rice, potato, bread'),
                feedback: q('Cả ba món đều thuộc nhóm chất bột đường, bữa A thiếu đạm, béo, vitamin, khoáng.', 'All three are starches: meal A lacks protein, fat, vitamins and minerals.') },
              { text: q('Bữa B: cơm, cá, rau, dầu', 'Meal B: rice, fish, greens, oil'), correct: true,
                feedback: q('Đúng. Cơm cho chất bột đường, cá cho đạm, rau cho vitamin và khoáng, dầu cho chất béo.', 'Right. Rice gives starch, fish protein, greens vitamins and minerals, oil the fat.') },
              { text: q('Bữa C: thịt, bơ, phô mai', 'Meal C: meat, butter, cheese'),
                feedback: q('Bữa C giàu đạm và béo nhưng không có cơm, rau: thiếu chất bột đường và vitamin. Thiếu nhóm thì chưa cân đối.', 'Meal C is rich in protein and fat but has no rice or greens: it lacks carbohydrate and vitamins.') }
            ],
            explain: q('Bữa ăn cân đối là bữa có mặt cả năm nhóm chất, không nhất thiết nhóm nào cũng nhiều.', 'A balanced meal contains all five groups; no group has to dominate.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Ngân ngồi học cả buổi trong phòng mát, không khát, không thấy mồ hôi. Bạn ghi: “Nước ra khỏi cơ thể: 0 ml.” Ngân bỏ sót điều gì?', 'Ngan studies all morning in a cool room, feels no thirst and sees no sweat. Ngan writes: “Water leaving my body: 0 mL.” What did Ngan miss?'),
            options: [
              { text: q('Mỗi lần thở ra đều có hơi nước đi theo', 'Every breath out carries some water vapour'), correct: true,
                feedback: q('Đúng! Hà hơi vào gương sẽ thấy mờ: đó là hơi nước từ hơi thở.', 'Right! Breathe on a mirror and it fogs: that is water from your breath.') },
              { text: q('Nước chỉ ra khi đã thấy khát thật sự', 'Water only leaves once you feel real thirst'),
                feedback: q('Khát là tín hiệu báo thiếu nước, không phải lúc nước bắt đầu ra.', 'Thirst signals a shortage; it is not when water starts leaving.') },
              { text: q('Nước chỉ ra khi chạy nhảy ngoài nắng', 'Water only leaves when you run in the sun'),
                feedback: q('Chạy nhảy làm nước ra nhiều hơn. Lúc ngồi yên thì sao?', 'Running makes more water leave. What about when you sit still?') }
            ],
            explain: q('Ngồi yên vẫn thở, nên nước vẫn rời cơ thể dù không khát và không thấy mồ hôi.', 'You still breathe while sitting, so water still leaves even with no thirst and no visible sweat.') },

          { id: 'p-lowfat', type: 'mcq', kind: 'what-if',
            prompt: q('Bữa cơm chỉ có cơm và rau luộc như trong ảnh. Nhà An không muốn xào rán. Thêm món nào thì bữa ăn có thêm nhóm chất béo?', 'The meal is only rice and boiled greens, as in the photo. An’s family does not want fried food. Which addition brings in the fat group?'),
            options: [
              { text: q('Một đĩa lạc rang hoặc muối vừng', 'A dish of roasted peanuts or sesame'), correct: true,
                feedback: q('Đúng! Lạc và vừng là hạt chứa nhiều dầu, không cần xào rán.', 'Right! Peanuts and sesame are oily seeds, so no frying is needed.') },
              { text: q('Một bát cơm trắng đầy hơn trước', 'A fuller bowl of plain white rice'),
                feedback: q('Cơm đã có sẵn trong bữa. Nó thuộc nhóm nào?', 'Rice is already in the meal. Which group is it in?') },
              { text: q('Một đĩa dưa chuột thái lát mỏng', 'A plate of thinly sliced cucumber'),
                feedback: q('Dưa chuột cùng nhóm với món rau đã có.', 'Cucumber is in the same group as the greens already there.') }
            ],
            explain: q('Hạt có dầu như lạc, vừng cho chất béo và cả một phần chất đạm. Chất béo không chỉ có trong món xào rán. Ai dị ứng lạc hoặc vừng thì chọn món khác.', 'Oily seeds such as peanuts and sesame give fat and some protein too. Fat is not found only in fried food. Anyone allergic to peanuts or sesame picks another food.') },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            figure: {
              svg: figConnect,
              alt: q('Một cây trong chậu đất khô nứt. Mặt Trời ghi "đủ", khí CO₂ ghi "đủ", giọt nước bị gạch ghi "thiếu". Mũi tên từ lá chỉ tới "Chất hữu cơ" kèm dấu hỏi.', 'A plant in a pot of dry cracked soil. The Sun is marked "enough", CO₂ "enough", a crossed-out water drop "too little". An arrow from the leaves points to "Organic matter" with a question mark.')
            },
            prompt: q('Bài Quang hợp: một cây đủ nắng, đủ khí carbon dioxide nhưng thiếu nước nhiều ngày. Lượng chất hữu cơ lá làm ra thay đổi thế nào?', 'Photosynthesis lesson: a plant has enough light and carbon dioxide but too little water for days. How does the organic matter its leaves make change?'),
            options: [
              { text: q('Giảm, vì thiếu một thứ để làm ra nó', 'It falls, as one input is missing'), correct: true,
                feedback: q('Đúng! Nắng và khí có đủ mà thiếu nước thì lá vẫn không làm được nhiều.', 'Right! Even with light and gas, leaves cannot make much without water.') },
              { text: q('Tăng, vì nắng nhiều hơn mọi ngày', 'It rises, as there is so much sun'),
                feedback: q('Nắng chỉ là một điều kiện. Kiểm tra xem các thứ khác đã đủ chưa.', 'Light is only one condition. Check whether the others are met.') },
              { text: q('Không đổi, vì nước chỉ làm mát lá', 'No change, as water only cools leaves'),
                feedback: q('Làm mát chỉ là một việc của nước. Trong quang hợp nước còn dùng để làm gì?', 'Cooling is only one job of water. What else is it used for in photosynthesis?') }
            ],
            explain: q('Quang hợp cần nước, carbon dioxide và ánh sáng. Thiếu nước, lá còn khép khí khổng nên càng làm được ít.', 'Photosynthesis needs water, carbon dioxide and light. Short of water, leaves also close their pores and make even less.') },

          { id: 'p-bodywater', type: 'numeric', kind: 'compute',
            prompt: q('Một bạn nặng 40 kg, nước chiếm khoảng 70 % khối lượng cơ thể. Bạn đó có bao nhiêu ki-lô-gam nước?',
              'A student weighs 40 kg and water is about 70 per cent of body mass. How many kilograms of water is that?'),
            answer: 28, tolerance: 1, unit: q('kg', 'kg'),
            wrongFeedback: q('70 % nghĩa là bao nhiêu phần trong 100 phần? Tìm chừng ấy phần của 40 kg.', '70 per cent means how many parts out of 100? Find that share of 40 kg.'),
            commonErrors: [
              { value: 40, feedback: q('40 kg là cả cơ thể, còn nước chỉ chiếm khoảng 70 % thôi.', '40 kg is the whole body; water is only about 70 per cent of it.') },
              { value: 2800, feedback: q('Kết quả này nặng hơn cả bạn ấy. 70 % là 70 phần trong bao nhiêu phần?', 'This is heavier than the whole student. 70 per cent is 70 parts out of how many?') },
              { value: 12, feedback: q('Đó là phần không phải nước. Đề hỏi phần nước.', 'That is the part that is not water. The question asks for the water.') }
            ],
            explain: q('40 × 0,7 = 28 kg nước. Vì vậy cơ thể mất vài lít nước là đã ảnh hưởng rõ rệt.', '40 × 0.7 = 28 kg of water, so losing a few litres is already serious.') },

          /* Added 11/12/2026 (Tự soạn theo nội dung bài; words and pictures our own) */
          { id: 'b7-wn-whatif-jellyfish', type: 'mcq', kind: 'what-if',
            figure: { svg: figJellyfish, alt: q('Hai cột đo cạnh nhau: người 40 kg có 70 phần trăm nước; sứa biển 40 kg, khi khô chỉ còn 5 phần trăm, kèm dấu hỏi số ki-lô-gam nước.', 'Two gauges side by side: a 40 kg human with 70% water; a 40 kg jellyfish, only 5% left when dry, with a question mark for the kilograms of water.') },
            prompt: q('Một con sứa biển 40 kg bị phơi khô, chỉ còn khoảng 5 % khối lượng (giả sử). Nước đã mất khoảng bao nhiêu ki-lô-gam?', 'A 40 kg jellyfish dries out until only about 5% of its mass is left (sample). About how many kilograms of water did it lose?'),
            options: [
              { text: q('38 kg', '38 kg'), correct: true,
                feedback: q('Đúng! Sứa biển gần như toàn nước, nên khô đi thì còn rất ít.', 'Right! A jellyfish is almost all water, so little is left once it dries.') },
              { text: q('28 kg', '28 kg'),
                feedback: q('Con đang dùng tỉ lệ nước của người. Đọc lại tỉ lệ của sứa.', 'That uses the human share of water. Reread the jellyfish share.') },
              { text: q('2 kg', '2 kg'),
                feedback: q('Đó là phần còn lại sau khi khô. Đề hỏi phần đã mất.', 'That is what remains after drying. The question asks what was lost.') }
            ],
            explain: q('Còn lại 5 % của 40 kg là 2 kg, nên nước mất khoảng 40 − 2 = 38 kg.', 'What remains is 5% of 40 kg, or 2 kg, so about 40 − 2 = 38 kg of water was lost.') },

          { id: 'p-hydro', type: 'mcq', kind: 'predict',
            figure: { svg: figPots,
              alt: q('Hai hộp nước giống nhau, mỗi hộp có một cây con cao bằng nhau. Hộp A đủ khoáng, hộp B thiếu kali và có dấu hỏi.', 'Two identical water tanks, each with a seedling of the same height. Tank A has all minerals; tank B lacks potassium and has a question mark.') },
            prompt: q('Hai chậu thuỷ canh có cây con giống nhau, riêng chậu B thiếu kali. Ngày nào Hà cũng thay nước sạch cho chậu B. Vài tuần sau, chậu B thế nào?', 'Two hydroponic tanks hold identical seedlings, but tank B lacks potassium. Ha gives tank B fresh clean water every day. A few weeks later, how is tank B?'),
            options: [
              { text: q('Kém chậu A, vì vẫn không có thêm kali', 'Behind tank A, as it still gets no potassium'), correct: true,
                feedback: q('Đúng! Nước sạch không mang theo chất khoáng đang thiếu.', 'Right! Clean water does not bring the missing mineral.') },
              { text: q('Bằng chậu A, vì nước luôn được thay mới', 'Level with tank A, as its water stays fresh'),
                feedback: q('Nước mới có thêm được chất khoáng đang thiếu không?', 'Does fresh water add the mineral that is missing?') },
              { text: q('Hơn chậu A, vì được chăm mỗi ngày kĩ hơn', 'Ahead of tank A, as it gets more daily care'),
                feedback: q('Chăm mỗi ngày nhưng thứ cây thiếu đã được bù chưa?', 'It gets daily care, but has the missing thing been supplied?') }
            ],
            explain: q('Cây cần cả nước lẫn chất khoáng hoà tan. Thiếu một chất khoáng thì thêm nước không bù được.', 'A plant needs both water and dissolved minerals. Extra water cannot replace a missing mineral.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Hôm nay con để ý bữa ăn và cốc nước của cả nhà. Mỗi lần thấy một nhóm chất, hoặc một chỗ cơ thể đang mất nước, con ghi lại.',
          'Today watch the family meals and the water glasses. Each time you spot a nutrient group, or a place where the body is losing water, write it down.'),
        figure: { svg: figApply,
          alt: q('Trục thời gian với ba nhóm cốc: sáng hai cốc, trưa hai cốc, chiều hai cốc. Mỗi cốc có mực nước xanh.',
            'A timeline with three groups of glasses: two in the morning, two at noon, two in the afternoon. Each glass holds a blue water level.') },
        questions: [
          { id: 'a-thirst', type: 'mcq', kind: 'real-world',
            prompt: q('Em con đá cầu ngoài sân nắng suốt buổi chiều, mồ hôi ra nhiều. Cách bù nước nào phù hợp nhất?',
              'A younger child in your family plays shuttlecock in the sunny yard all afternoon and sweats a lot. What is the best way to replace water?'),
            options: [
              { text: q('Cho em uống từng ngụm nước lọc lúc nghỉ giữa hiệp', 'Give plain water sips during short play breaks'), correct: true,
                feedback: q('Đúng. Vận động ngoài nắng làm mồ hôi thoát nhiều; uống nước lọc từng ngụm lúc nghỉ giúp bù kịp và dịu bụng.', 'Right. Active play in the sun loses sweat fast; sipping plain water on breaks replaces it steadily and comfortably.') },
              { text: q('Chờ chơi xong hẳn rồi uống liền một chai thật đầy', 'Wait until play ends, then gulp a whole bottle at once'),
                feedback: q('Đợi xong buổi mới uống khiến cơ thể thiếu nước suốt lúc chơi, còn uống dồn quá nhiều dễ tức bụng.', 'Waiting leaves the body short of water during play, and gulping too much at once can upset the stomach.') },
              { text: q('Đưa em chai nước ngọt có ga để uống cho mát nhanh', 'Hand them a bottle of fizzy soda to cool down fast'),
                feedback: q('Nước ngọt chứa nhiều đường, không thay nước lọc để bù mồ hôi và dễ làm sâu răng.', 'Soda carries lots of sugar, does not replace plain water well for sweat loss, and harms teeth.') }
            ],
            explain: q('Vận động ngoài trời làm mất nước nhanh qua mồ hôi và hơi thở, nên cần bù bằng nước lọc chia thành nhiều ngụm nhỏ.', 'Outdoor play loses water fast through sweat and breath, so replace it with small sips of plain water.') },

          { id: 'a-group', type: 'classify', kind: 'explain',
            prompt: q('Mỗi món ăn mới dưới đây giàu nhóm chất dinh dưỡng nào nhất?', 'Which nutrient group is strongest in each new food below?'),
            buckets: [
              { id: 'dam', label: q('Chất đạm', 'Protein') },
              { id: 'duong', label: q('Chất bột đường', 'Carbohydrates') },
              { id: 'beo', label: q('Chất béo', 'Fats') },
              { id: 'vitamin', label: q('Vitamin, khoáng', 'Vitamins, minerals') }
            ],
            items: [
              { text: q('Tôm hấp', 'Steamed shrimp'), bucket: 'dam', feedback: q('Tôm giàu chất đạm, cung cấp nguyên liệu xây dựng tế bào và cơ.', 'Shrimp is rich in protein, supplying material to build cells and muscle.') },
              { text: q('Bún gạo', 'Rice noodles'), bucket: 'duong', feedback: q('Bún làm từ gạo chứa nhiều tinh bột, thuộc nhóm chất bột đường.', 'Rice noodles are rich in starch, belonging to carbohydrates.') },
              { text: q('Dầu mè', 'Sesame oil'), bucket: 'beo', feedback: q('Dầu mè thuộc nhóm chất béo, dự trữ năng lượng và hoà tan một số vitamin.', 'Sesame oil is a fat that stores energy and dissolves certain vitamins.') },
              { text: q('Rau muống', 'Water spinach'), bucket: 'vitamin', feedback: q('Rau muống cung cấp nhiều vitamin và chất khoáng cho cơ thể.', 'Water spinach supplies abundant vitamins and minerals.') },
              { text: q('Quả ổi chín', 'Ripe guava'), bucket: 'vitamin', feedback: q('Ổi chín giàu vitamin và khoáng, ít đạm và chất béo.', 'Ripe guava is rich in vitamins and minerals, low in protein and fat.') },
              { text: q('Thịt gà luộc', 'Boiled chicken'), bucket: 'dam', feedback: q('Thịt gà luộc giàu chất đạm (protein), giúp cơ thể lớn lên.', 'Boiled chicken is high in protein, supporting body growth.') }
            ],
            explain: q('Mỗi thực phẩm thường có vài nhóm chất, nhưng ta xếp theo nhóm chiếm tỉ lệ nổi bật nhất.', 'Most foods hold several groups, and we sort them by the dominant one.') },

          { id: 'a-breakfast', type: 'mcq', kind: 'what-if',
            prompt: q('Ổ bánh mì trắng trên đĩa đã cho chất bột đường. Nếu chỉ ăn mỗi ổ đó, bữa sáng đang thiếu vai trò nào cần bổ sung trước?',
              'The plain baguette on the plate already gives carbohydrates. Eating only that loaf, which missing roles should you add first?'),
            options: [
              { text: q('Thêm nguồn tinh bột khác để no lâu hơn suốt buổi sáng', 'More starch sources so breakfast keeps you full longer'),
                feedback: q('Bánh mì đã thuộc nhóm chất bột đường; ăn thêm tinh bột vẫn bỏ trống nhóm đạm, béo và vitamin.', 'Bread is already carbohydrate; adding more starch still leaves protein, fat and vitamins missing.') },
              { text: q('Thêm đạm xây tế bào cùng vitamin, khoáng từ rau quả', 'Protein to build cells plus vitamins and minerals from fruit'), correct: true,
                feedback: q('Đúng. Bánh mì mới cho năng lượng từ tinh bột; thêm trứng hoặc thịt và rau quả sẽ bổ sung đạm, chút béo cùng vitamin, khoáng.', 'Right. Bread gives starch energy; adding egg or lean meat plus greens or fruit brings protein, a little fat, vitamins and minerals.') },
              { text: q('Thêm kẹo ngọt hoặc nước có ga để tăng vị ngon cho bữa', 'Sweets or fizzy soda to make the plain meal taste sweeter'),
                feedback: q('Kẹo và nước ngọt chỉ thêm đường đơn, không bù được đạm, chất béo hay vitamin và khoáng.', 'Sweets and soda add only simple sugar, without supplying protein, fat, vitamins or minerals.') }
            ],
            explain: q('Bổ sung bữa ăn cân đối là chọn món mang vai trò còn thiếu (xây tế bào, hỗ trợ trao đổi chất), không phải lặp lại nhóm đã có.', 'Balancing a meal means adding the missing roles (cell building, metabolism support), not repeating the same group.') },

          /* Added 11/12/2026 (Tự soạn theo nội dung bài; words and pictures our own) */
          { id: 'b7-wn-apply-nodules', type: 'mcq', kind: 'real-world',
            figure: { svg: figNodules, alt: q('Vụ 1 là ruộng đậu tương bên trái, mũi tên nối sang vụ 2 là ruộng lúa bên phải kèm dấu hỏi.', 'Season 1 is a soybean field on the left; an arrow leads to season 2, a rice field on the right with a question mark.') },
            prompt: q('Bác nông dân vừa thu hoạch đậu tương và muốn vụ lúa sau bón ít phân đạm hơn. Bác nên làm gì với phần cây còn lại?', 'A farmer has just harvested soybeans and wants to use less nitrogen fertiliser on the next rice crop. What should be done with the remaining plants?'),
            options: [
              { text: q('Cắt thân, để lại rễ có nốt sần trong đất', 'Cut the stems, leave roots and nodules in the soil'), correct: true,
                feedback: q('Đúng! Rễ và nốt sần mục ra sẽ để lại đạm cho vụ sau.', 'Right! As roots and nodules rot, they leave nitrogen for the next crop.') },
              { text: q('Nhổ sạch cả rễ rồi chở hết ra khỏi ruộng', 'Pull up every root and cart it all off the field'),
                feedback: q('Làm vậy là mang đi luôn phần có ích cho đất. Phần đó nằm ở đâu trên cây đậu?', 'That takes away the useful part. Where on the plant is it?') },
              { text: q('Phơi khô cả cây rồi đốt hết ngay tại ruộng', 'Dry the whole plants and burn them on the field'),
                feedback: q('Đốt làm phần lớn đạm bay đi và gây khói bụi.', 'Burning drives off most of the nitrogen and makes smoke.') }
            ],
            explain: q('Vi khuẩn trong nốt sần giúp cây đậu có đạm. Để rễ lại, đạm ấy trở về đất cho cây lúa.', 'Bacteria in the nodules supply the bean plant with nitrogen. Leaving the roots returns it to the soil for rice.') }
        ],
        mission: q('Trong ba ngày, con đếm số cốc nước mình uống và ghi theo buổi: sáng, trưa, chiều, tối. Ngày nào buổi nào cũng có uống thì đánh dấu một sao. Cùng bố mẹ xem lại bữa ăn xem hôm nào thiếu nhóm chất nào. Chỉ uống nước đun sôi để nguội, không uống nước ở bình lạ hoặc ngoài ao hồ.',
          'For three days count the glasses of water you drink, by morning, noon, afternoon and night, and mark a star on every day with water at every part of the day. With a parent, check which nutrient group was missing from each meal. Drink only boiled, cooled water, never water from an unknown container or from a pond.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'molecule', front: q('Một phân tử nước gồm những gì?', 'What is one water molecule made of?'),
            back: q('Một nguyên tử oxygen và hai nguyên tử hydrogen nối nhau bằng liên kết cộng hoá trị. (Mở rộng, SGK không nêu: góc giữa hai liên kết khoảng 104,5°.)',
              'One oxygen atom and two hydrogen atoms joined by covalent bonds, (Extra, not in the book: about 104.5 degrees between the bonds.)') },
          { id: 'polar', front: q('Vì sao nói nước có tính phân cực?', 'Why do we say water is polar?'),
            back: q('Vì cặp electron chung lệch về phía oxygen: đầu oxygen nhiễm điện âm, hai đầu hydrogen nhiễm điện dương.',
              'The shared electrons sit nearer the oxygen, so the oxygen end is negative and the hydrogen ends positive.') },
          { id: 'solvent', front: q('Tính phân cực đem lại ích lợi gì cho cơ thể?', 'What does polarity do for a living body?'),
            back: q('Các phân tử nước hút nhau và hút nhiều chất khác, nên nước hoà tan và vận chuyển được chất dinh dưỡng, chất thải.',
              'Water molecules attract each other and many other substances, so water dissolves and moves nutrients and waste.') },
          { id: 'roles', front: q('Bốn vai trò chính của nước?', 'The four main jobs of water?'),
            back: q('Là thành phần chủ yếu của tế bào và cơ thể; là dung môi; là môi trường và nguyên liệu cho các quá trình sống; giúp điều hoà nhiệt độ.',
              'Main part of cells and body; a solvent; medium and raw material of life processes; it helps control temperature.') },
          { id: 'percent', front: q('Nước chiếm bao nhiêu phần trăm khối lượng cơ thể người?', 'What share of human body mass is water?'),
            back: q('Khoảng 70 %. Nhiều sinh vật dưới nước còn cao hơn: sứa biển khoảng 95 %.',
              'About 70 per cent. Many water creatures are higher: jellyfish about 95 per cent.') },
          { id: 'groups', front: q('Năm nhóm chất dinh dưỡng chính?', 'The five nutrient groups?'),
            back: q('Chất đạm, chất bột đường, chất béo, vitamin và chất khoáng. Thiếu hoặc thừa đều làm cơ thể sinh trưởng bất thường.',
              'Protein, carbohydrate, lipid, vitamins and minerals. Too little or too much both disturb growth.') },
          { id: 'energy', front: q('Nhóm nào cung cấp năng lượng chủ yếu?', 'Which group is the main energy supply?'),
            back: q('Chất bột đường. Chất béo dự trữ năng lượng, còn vitamin và chất khoáng tham gia cấu tạo enzyme, xương, răng và các hoạt động trao đổi chất.',
              'Carbohydrate. Fat stores energy, while vitamins and minerals help build enzymes, bones and teeth and take part in the chemistry of the body.') },
          { id: 'fat', front: q('Vì sao không nên cắt hết chất béo?', 'Why not cut out all fat?'),
            back: q('Vì chất béo dự trữ năng lượng, chống mất nhiệt và hoà tan một số vitamin. Chỉ khi ăn thừa quá mức mới không tốt cho sức khoẻ.',
              'Fat stores energy, slows heat loss and dissolves some vitamins. Only eating far too much causes health trouble.') },
          { id: 'minerals', front: q('Cây lấy chất dinh dưỡng từ đâu?', 'Where does a plant get its nutrients?'),
            back: q('Từ đất: các chất khoáng như N, P, K, S, B, Mo tan trong nước và vào rễ. Thiếu khoáng, cây chậm lớn và lá vàng.',
              'From the soil: minerals such as N, P, K, S, B and Mo dissolve in water and enter the roots. Short of them a plant grows slowly and yellows.') },
          { id: 'nodules', front: q('Nốt sần ở rễ cây họ Đậu có gì hay?', 'What is special about bean root nodules?'),
            back: q('Trong nốt sần có vi khuẩn biến đổi đạm trong không khí thành chất cây hút được, nên đất giàu đạm hơn.',
              'Their bacteria turn airborne nitrogen into a form roots can absorb, so the soil gains nitrogen.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("b7-water-nutrients", {
 "figures": {
  "p-sweat": {
   "svg": "<svg viewBox=\"0 0 400 236\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"236\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"110\" y1=\"150\" x2=\"96\" y2=\"206\" stroke=\"#1d4ed8\" stroke-width=\"14\" stroke-linecap=\"round\"/><line x1=\"130\" y1=\"150\" x2=\"150\" y2=\"200\" stroke=\"#1d4ed8\" stroke-width=\"14\" stroke-linecap=\"round\"/><rect x=\"96\" y=\"96\" width=\"48\" height=\"62\" rx=\"14\" fill=\"#3b82f6\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><line x1=\"100\" y1=\"106\" x2=\"72\" y2=\"138\" stroke=\"#f2c08d\" stroke-width=\"11\" stroke-linecap=\"round\"/><line x1=\"140\" y1=\"106\" x2=\"168\" y2=\"132\" stroke=\"#f2c08d\" stroke-width=\"11\" stroke-linecap=\"round\"/><circle cx=\"120\" cy=\"62\" r=\"30\" fill=\"#fde2bf\" stroke=\"#92400e\" stroke-width=\"2.5\"/><path d=\"M91,56 Q94,28 120,30 Q148,28 149,56 Q136,44 120,46 Q104,44 91,56 Z\" fill=\"#334155\"/><circle cx=\"110\" cy=\"64\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"130\" cy=\"64\" r=\"3\" fill=\"#1e293b\"/><path d=\"M111,76 Q120,83 129,76\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g transform=\"translate(84 84) scale(0.55)\"><path d=\"M0,-13 C3,-7 9,-1 9,4 C9,9 5,12 0,12 C-5,12 -9,9 -9,4 C-9,-1 -3,-7 0,-13 Z\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(158 82) scale(0.55)\"><path d=\"M0,-13 C3,-7 9,-1 9,4 C9,9 5,12 0,12 C-5,12 -9,9 -9,4 C-9,-1 -3,-7 0,-13 Z\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(74 122) scale(0.55)\"><path d=\"M0,-13 C3,-7 9,-1 9,4 C9,9 5,12 0,12 C-5,12 -9,9 -9,4 C-9,-1 -3,-7 0,-13 Z\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><path d=\"M166,66 L204,50 M195.3,61.0 L204,50 L190.1,48.6\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M172,92 L214,92 M201.7,98.7 L214,92 L201.7,85.3\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"72\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">Mồ hôi bay hơi</text><text class=\"en\" x=\"300\" y=\"97\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"600\" fill=\"#0369a1\">Sweat evaporates</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"150\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#c2410c\">Mang theo gì?</text><text class=\"en\" x=\"300\" y=\"175\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"600\" fill=\"#c2410c\">What goes with it?</text></g><g class=\"bi-svg\"><text x=\"300\" y=\"214\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"800\" fill=\"#dc2626\">?</text></g></svg>",
   "alt": {
    "vi": "Bạn học sinh sau giờ thể dục, mồ hôi trên da bay hơi ra ngoài, kèm câu hỏi mồ hôi mang theo gì.",
    "en": "A student after PE; sweat on the skin evaporates outward, with the question of what goes with it."
   }
  },
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 240\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"240\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"166\" width=\"190\" height=\"12\" rx=\"4\" fill=\"#d6a76c\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"36\" y1=\"178\" x2=\"36\" y2=\"222\" stroke=\"#92400e\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"190\" y1=\"178\" x2=\"190\" y2=\"222\" stroke=\"#92400e\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"78\" y=\"102\" width=\"56\" height=\"64\" rx=\"14\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2.5\"/><line x1=\"84\" y1=\"120\" x2=\"68\" y2=\"152\" stroke=\"#fde2bf\" stroke-width=\"11\" stroke-linecap=\"round\"/><line x1=\"68\" y1=\"152\" x2=\"96\" y2=\"160\" stroke=\"#fde2bf\" stroke-width=\"11\" stroke-linecap=\"round\"/><line x1=\"128\" y1=\"120\" x2=\"142\" y2=\"152\" stroke=\"#fde2bf\" stroke-width=\"11\" stroke-linecap=\"round\"/><line x1=\"142\" y1=\"152\" x2=\"118\" y2=\"160\" stroke=\"#fde2bf\" stroke-width=\"11\" stroke-linecap=\"round\"/><path d=\"M74,100 Q68,34 106,34 Q144,34 138,100 Z\" fill=\"#334155\"/><circle cx=\"106\" cy=\"70\" r=\"26\" fill=\"#fde2bf\" stroke=\"#92400e\" stroke-width=\"2\"/><path d=\"M80,62 Q90,42 106,46 Q124,42 132,62 Q118,54 106,55 Q92,54 80,62 Z\" fill=\"#334155\"/><circle cx=\"97\" cy=\"72\" r=\"2.8\" fill=\"#1e293b\"/><circle cx=\"115\" cy=\"72\" r=\"2.8\" fill=\"#1e293b\"/><path d=\"M99,84 Q106,88 113,84\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"84\" y=\"158\" width=\"46\" height=\"8\" rx=\"2\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"224\" y=\"44\" width=\"160\" height=\"140\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><line x1=\"238\" y1=\"150\" x2=\"370\" y2=\"150\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"304\" y=\"82\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nước ra:</text><text class=\"en\" x=\"304\" y=\"107\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"600\" fill=\"#1e293b\">Water out:</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"304\" y=\"140\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">0 ml</text><text class=\"en\" x=\"304\" y=\"172\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"600\" fill=\"#2563eb\">0 mL</text></g><g class=\"bi-svg\"><text x=\"364\" y=\"30\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#dc2626\">?</text></g></svg>",
   "alt": {
    "vi": "Ngân ngồi học bên bàn trong phòng mát. Trang vở ghi nước ra: 0 ml, kèm dấu hỏi.",
    "en": "Ngan studies at a desk in a cool room. The notebook says water out: 0 mL, with a question mark."
   }
  },
  "a-thirst": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M31,86 L65,86 L60,136 L36,136 Z\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M33,104 L63,104 L60,135 L36,135 Z\" fill=\"#93c5fd\"/><line x1=\"24\" y1=\"80\" x2=\"72\" y2=\"142\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M91,86 L125,86 L120,136 L96,136 Z\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M93,104 L123,104 L120,135 L96,135 Z\" fill=\"#93c5fd\"/><line x1=\"84\" y1=\"80\" x2=\"132\" y2=\"142\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M151,86 L185,86 L180,136 L156,136 Z\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M153,104 L183,104 L180,135 L156,135 Z\" fill=\"#93c5fd\"/><line x1=\"144\" y1=\"80\" x2=\"192\" y2=\"142\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"108\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Bỏ qua cả buổi</text><text class=\"en\" x=\"108\" y=\"207\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"600\" fill=\"#1e293b\">Skipped all afternoon</text></g><path d=\"M212,110 L254,110 M241.7,116.7 L254,110 L241.7,103.3\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"300\" y=\"28\" width=\"28\" height=\"18\" rx=\"4\" fill=\"#1d4ed8\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><path d=\"M302,46 L302,58 Q280,64 280,80 L280,140 Q280,148 288,148 L340,148 Q348,148 348,140 L348,80 Q348,64 326,58 L326,46 Z\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M282,84 L346,84 L346,140 Q346,146 340,146 L288,146 Q282,146 282,140 Z\" fill=\"#93c5fd\"/><g class=\"bi-svg\"><text x=\"374\" y=\"66\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#dc2626\">?</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"308\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Uống dồn</text><text class=\"en\" x=\"308\" y=\"207\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"600\" fill=\"#1e293b\">All at once</text></g></svg>",
   "alt": {
    "vi": "Ba cốc nước buổi chiều bị gạch chéo, bên phải là bình lớn uống dồn một lúc kèm dấu hỏi.",
    "en": "Three afternoon cups crossed out; on the right a large bottle drunk all at once, with a question mark."
   }
  },
  "a-breakfast": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"18\" width=\"364\" height=\"184\" rx=\"18\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"2.5\"/><circle cx=\"116\" cy=\"110\" r=\"72\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"116\" cy=\"110\" r=\"65\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><g transform=\"translate(116 112) scale(2.4)\"><path d=\"M-23,6 C-23,-12 23,-12 23,6 C23,14 -23,14 -23,6 Z\" fill=\"#f59e0b\" stroke=\"#92400e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-13,-5 L-8,3 M-2,-6 L3,2 M9,-5 L14,3\" fill=\"none\" stroke=\"#fef3c7\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><circle cx=\"260\" cy=\"66\" r=\"33\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text x=\"260\" y=\"76\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#dc2626\">?</text></g><circle cx=\"336\" cy=\"66\" r=\"33\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text x=\"336\" y=\"76\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#dc2626\">?</text></g><circle cx=\"298\" cy=\"146\" r=\"33\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text x=\"298\" y=\"156\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#dc2626\">?</text></g></svg>",
   "alt": {
    "vi": "Khay ăn sáng chỉ có một ổ bánh mì và ba đĩa trống có dấu hỏi.",
    "en": "A breakfast tray with only a bread loaf and three empty plates with question marks."
   }
  }
 },
 "cards": {
  "roles": {
   "svg": "<svg viewBox=\"0 0 400 264\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"264\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(200 112) scale(3.6)\"><path d=\"M0,-13 C3,-7 9,-1 9,4 C9,9 5,12 0,12 C-5,12 -9,9 -9,4 C-9,-1 -3,-7 0,-13 Z\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><path d=\"M36,32 L39,76 L73,76 L76,32\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M37,46 L75,46 L73,75 L39,75 Z\" fill=\"#dbeafe\"/><circle cx=\"47\" cy=\"54\" r=\"3.2\" fill=\"#ea580c\"/><circle cx=\"63\" cy=\"57\" r=\"3.2\" fill=\"#ea580c\"/><circle cx=\"52\" cy=\"66\" r=\"3.2\" fill=\"#ea580c\"/><circle cx=\"67\" cy=\"68\" r=\"3.2\" fill=\"#ea580c\"/><rect x=\"314\" y=\"40\" width=\"60\" height=\"28\" rx=\"14\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><circle cx=\"326\" cy=\"51\" r=\"4\" fill=\"#dc2626\"/><circle cx=\"338\" cy=\"59\" r=\"4\" fill=\"#dc2626\"/><path d=\"M350,47 L359,54 L350,61\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"50\" y=\"150\" width=\"12\" height=\"36\" rx=\"6\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><circle cx=\"56\" cy=\"192\" r=\"11\" fill=\"#dc2626\" stroke=\"#991b1b\" stroke-width=\"2\"/><line x1=\"56\" y1=\"186\" x2=\"56\" y2=\"166\" stroke=\"#dc2626\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"344\" cy=\"176\" r=\"23\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2.5\"/><circle cx=\"342\" cy=\"176\" r=\"7\" fill=\"#15803d\"/><circle cx=\"354\" cy=\"167\" r=\"2.6\" fill=\"#ea580c\"/><circle cx=\"356\" cy=\"182\" r=\"2.6\" fill=\"#ea580c\"/><path d=\"M348,190 L334,189\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"168\" y1=\"92\" x2=\"92\" y2=\"64\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-dasharray=\"5 5\" stroke-linecap=\"round\"/><line x1=\"232\" y1=\"92\" x2=\"306\" y2=\"64\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-dasharray=\"5 5\" stroke-linecap=\"round\"/><line x1=\"166\" y1=\"134\" x2=\"86\" y2=\"168\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-dasharray=\"5 5\" stroke-linecap=\"round\"/><line x1=\"234\" y1=\"134\" x2=\"312\" y2=\"166\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-dasharray=\"5 5\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"12\" y=\"104\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Hoà tan</text><text class=\"en\" x=\"12\" y=\"129\" text-anchor=\"start\" font-size=\"18\" font-weight=\"600\" fill=\"#1e293b\">Dissolves</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"388\" y=\"104\" text-anchor=\"end\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Vận chuyển</text><text class=\"en\" x=\"388\" y=\"129\" text-anchor=\"end\" font-size=\"18\" font-weight=\"600\" fill=\"#1e293b\">Carries</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"12\" y=\"226\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Giữ thân nhiệt</text><text class=\"en\" x=\"12\" y=\"251\" text-anchor=\"start\" font-size=\"18\" font-weight=\"600\" fill=\"#1e293b\">Body temperature</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"388\" y=\"226\" text-anchor=\"end\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nơi phản ứng</text><text class=\"en\" x=\"388\" y=\"251\" text-anchor=\"end\" font-size=\"18\" font-weight=\"600\" fill=\"#1e293b\">Reaction site</text></g></svg>",
   "alt": {
    "vi": "Giọt nước lớn ở giữa nối bốn hình: cốc có hạt tan, mạch chở chất, nhiệt kế và tế bào.",
    "en": "A large water drop linked to four pictures: a cup with dissolved grains, a vessel carrying substances, a thermometer and a cell."
   }
  },
  "percent": {
   "svg": "<svg viewBox=\"0 0 400 228\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"228\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"110\" cy=\"45\" r=\"21\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2.5\"/><path d=\"M110,68 C132,68 146,74 148,90 L148,134 Q148,141 141,141 Q134,141 134,134 L134,102 L134,204 L114,204 L114,146 L106,146 L106,204 L86,204 L86,102 L86,134 Q86,141 79,141 Q72,141 72,134 L72,90 C74,74 88,68 110,68 Z\" fill=\"#cbd5e1\"/><path d=\"M76.4,78 L143.6,78 Q147.5,83 148,90 L148,134 Q148,141 141,141 Q134,141 134,134 L134,102 L134,204 L114,204 L114,146 L106,146 L106,204 L86,204 L86,102 L86,134 Q86,141 79,141 Q72,141 72,134 L72,90 Q72.5,83 76.4,78 Z\" fill=\"#60a5fa\"/><path d=\"M110,68 C132,68 146,74 148,90 L148,134 Q148,141 141,141 Q134,141 134,134 L134,102 L134,204 L114,204 L114,146 L106,146 L106,204 L86,204 L86,102 L86,134 Q86,141 79,141 Q72,141 72,134 L72,90 C74,74 88,68 110,68 Z\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"160\" y1=\"78\" x2=\"186\" y2=\"78\" stroke=\"#1e293b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"24\" x2=\"186\" y2=\"24\" stroke=\"#1e293b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"204\" x2=\"186\" y2=\"204\" stroke=\"#1e293b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"180\" y1=\"24\" x2=\"180\" y2=\"204\" stroke=\"#1e293b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"198\" y=\"50\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#334155\">30 % chất khác</text><text class=\"en\" x=\"198\" y=\"75\" text-anchor=\"start\" font-size=\"18\" font-weight=\"600\" fill=\"#334155\">30% other matter</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"198\" y=\"140\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#1d4ed8\">70 % là nước</text><text class=\"en\" x=\"198\" y=\"165\" text-anchor=\"start\" font-size=\"18\" font-weight=\"600\" fill=\"#1d4ed8\">70% is water</text></g></svg>",
   "alt": {
    "vi": "Hình bóng người tô xanh 70 phần trăm từ chân lên là nước; 30 phần trăm còn lại màu xám là chất khác.",
    "en": "A body silhouette: 70 per cent from the feet up is blue for water; the remaining 30 per cent is grey for other matter."
   }
  },
  "groups": {
   "svg": "<svg viewBox=\"0 0 400 322\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"322\" rx=\"16\" fill=\"#f8fafc\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"32\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chất bột đường</text><text class=\"en\" x=\"100\" y=\"57\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"600\" fill=\"#1e293b\">Carbohydrates</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"32\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chất đạm</text><text class=\"en\" x=\"300\" y=\"57\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"600\" fill=\"#1e293b\">Protein</text></g><circle cx=\"200\" cy=\"162\" r=\"92\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"200\" y1=\"72\" x2=\"200\" y2=\"252\" stroke=\"#e2e8f0\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"110\" y1=\"162\" x2=\"290\" y2=\"162\" stroke=\"#e2e8f0\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><g transform=\"translate(172 112) scale(1)\"><path d=\"M-20,-1 Q-14,-20 0,-20 Q14,-20 20,-1 Z\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"-8\" cy=\"-8\" r=\"1.6\" fill=\"#cbd5e1\"/><circle cx=\"0\" cy=\"-13\" r=\"1.6\" fill=\"#cbd5e1\"/><circle cx=\"8\" cy=\"-8\" r=\"1.6\" fill=\"#cbd5e1\"/><circle cx=\"1\" cy=\"-5\" r=\"1.6\" fill=\"#cbd5e1\"/><path d=\"M-22,-1 Q-19,20 -8,20 L8,20 Q19,20 22,-1 Z\" fill=\"#bfdbfe\" stroke=\"#1e40af\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(144 142) scale(0.85)\"><path d=\"M-21,3 C-23,-12 -7,-17 5,-13 C19,-13 25,1 19,10 C9,19 -17,17 -21,3 Z\" fill=\"#d6a76c\" stroke=\"#92400e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"-9\" cy=\"-2\" r=\"1.8\" fill=\"#92400e\"/><circle cx=\"3\" cy=\"6\" r=\"1.8\" fill=\"#92400e\"/><circle cx=\"9\" cy=\"-4\" r=\"1.8\" fill=\"#92400e\"/></g><g transform=\"translate(228 112) scale(1)\"><path d=\"M-22,0 Q-4,-17 12,0 Q-4,17 -22,0 Z\" fill=\"#93c5fd\" stroke=\"#1e40af\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M11,0 L23,-10 L23,10 Z\" fill=\"#60a5fa\" stroke=\"#1e40af\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"-13\" cy=\"-3\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M-6,-6 Q-3,0 -6,6\" fill=\"none\" stroke=\"#1e40af\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(256 140) scale(0.9)\"><path d=\"M-21,2 C-22,-11 -8,-9 -2,-15 C10,-18 14,-7 20,-3 C25,9 10,10 4,15 C-8,18 -20,13 -21,2 Z\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"0\" cy=\"0\" r=\"7.5\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"1.8\"/></g><g transform=\"translate(150 196) scale(1.05)\"><rect x=\"-5\" y=\"-23\" width=\"10\" height=\"9\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1.6\"/><path d=\"M-5,-14 L-5,-10 Q-13,-7 -13,0 L-13,18 Q-13,21 -10,21 L10,21 Q13,21 13,18 L13,0 Q13,-7 5,-10 L5,-14 Z\" fill=\"#fef9c3\" stroke=\"#a16207\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-11,1 L11,1 L11,18 L-11,18 Z\" fill=\"#facc15\"/></g><g transform=\"translate(182 212) scale(0.8)\"><path d=\"M-20,-4 L-10,-13 L20,-13 L12,-4 Z\" fill=\"#fffbeb\" stroke=\"#a8a29e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"-20\" y=\"-4\" width=\"32\" height=\"17\" rx=\"1\" fill=\"#fef3c7\" stroke=\"#a8a29e\" stroke-width=\"2\"/><path d=\"M12,-4 L20,-13 L20,4 L12,13 Z\" fill=\"#e7e5e4\" stroke=\"#a8a29e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(228 212) scale(1)\"><g transform=\"rotate(-28 0 18)\"><path d=\"M0,18 L0,-4\" fill=\"none\" stroke=\"#bbf7d0\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M0,3 C-13,-1 -10,-19 0,-20 C10,-19 13,-1 0,3 Z\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M0,2 L0,-13\" fill=\"none\" stroke=\"#dcfce7\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"rotate(28 0 18)\"><path d=\"M0,18 L0,-4\" fill=\"none\" stroke=\"#bbf7d0\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M0,3 C-13,-1 -10,-19 0,-20 C10,-19 13,-1 0,3 Z\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M0,2 L0,-13\" fill=\"none\" stroke=\"#dcfce7\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"rotate(0 0 18)\"><path d=\"M0,18 L0,-4\" fill=\"none\" stroke=\"#bbf7d0\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M0,3 C-13,-1 -10,-19 0,-20 C10,-19 13,-1 0,3 Z\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M0,2 L0,-13\" fill=\"none\" stroke=\"#dcfce7\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></g><g transform=\"translate(256 186) scale(0.9)\"><path d=\"M0,-9 C-9,-16 -20,-9 -18,4 C-16,17 -6,19 0,15 C6,19 16,17 18,4 C20,-9 9,-16 0,-9 Z\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M0,-9 Q1,-16 5,-19\" fill=\"none\" stroke=\"#92400e\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"282\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chất béo</text><text class=\"en\" x=\"100\" y=\"307\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"600\" fill=\"#1e293b\">Fats</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"299\" y=\"282\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Vitamin, khoáng</text><text class=\"en\" x=\"299\" y=\"307\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"600\" fill=\"#1e293b\">Vitamins, minerals</text></g></svg>",
   "alt": {
    "vi": "Đĩa ăn chia bốn phần: cơm, khoai; cá, trứng; dầu, mỡ; rau, quả.",
    "en": "A plate in four parts: rice, potato; fish, egg; oil, lard; greens, fruit."
   }
  },
  "fat": {
   "svg": "<svg viewBox=\"0 0 400 252\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"252\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(62 82) scale(2.4)\"><rect x=\"-5\" y=\"-23\" width=\"10\" height=\"9\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1.6\"/><path d=\"M-5,-14 L-5,-10 Q-13,-7 -13,0 L-13,18 Q-13,21 -10,21 L10,21 Q13,21 13,18 L13,0 Q13,-7 5,-10 L5,-14 Z\" fill=\"#fef9c3\" stroke=\"#a16207\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-11,1 L11,1 L11,18 L-11,18 Z\" fill=\"#facc15\"/></g><g transform=\"translate(62 190) scale(1.9)\"><path d=\"M0,-22 C-9,-22 -10,-8 -15,0 C-20,12 -12,22 0,22 C12,22 20,12 15,0 C10,-8 9,-22 0,-22 Z\" fill=\"#bef264\" stroke=\"#3f6212\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"0\" cy=\"8\" r=\"8\" fill=\"#92400e\" stroke=\"#78350f\" stroke-width=\"1.8\"/></g><rect x=\"134\" y=\"34\" width=\"30\" height=\"42\" rx=\"6\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"2.5\"/><rect x=\"142\" y=\"28\" width=\"14\" height=\"7\" fill=\"#7c3aed\"/><rect x=\"139\" y=\"54\" width=\"20\" height=\"17\" rx=\"2\" fill=\"#7c3aed\"/><circle cx=\"149\" cy=\"128\" r=\"22\" fill=\"#fde68a\" stroke=\"#7c3aed\" stroke-width=\"6\"/><circle cx=\"149\" cy=\"128\" r=\"8\" fill=\"#dc2626\"/><g transform=\"translate(149 204) scale(1.7)\"><path d=\"M0,-13 C3,-7 9,-1 9,4 C9,9 5,12 0,12 C-5,12 -9,9 -9,4 C-9,-1 -3,-7 0,-13 Z\" fill=\"#fde047\" stroke=\"#ca8a04\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"-3\" cy=\"3\" r=\"1.8\" fill=\"#0d9488\"/><circle cx=\"3\" cy=\"1\" r=\"1.8\" fill=\"#0d9488\"/><circle cx=\"0\" cy=\"7\" r=\"1.8\" fill=\"#0d9488\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"184\" y=\"52\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Dự trữ năng lượng</text><text class=\"en\" x=\"184\" y=\"77\" text-anchor=\"start\" font-size=\"18\" font-weight=\"600\" fill=\"#1e293b\">Stores energy</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"184\" y=\"126\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chống mất nhiệt</text><text class=\"en\" x=\"184\" y=\"151\" text-anchor=\"start\" font-size=\"18\" font-weight=\"600\" fill=\"#1e293b\">Keeps heat in</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"184\" y=\"200\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Hoà tan vitamin</text><text class=\"en\" x=\"184\" y=\"225\" text-anchor=\"start\" font-size=\"18\" font-weight=\"600\" fill=\"#1e293b\">Dissolves vitamins</text></g></svg>",
   "alt": {
    "vi": "Chai dầu và quả bơ bên trái; bên phải là ba việc: dự trữ năng lượng, chống mất nhiệt, hoà tan một số vitamin.",
    "en": "An oil bottle and an avocado on the left; on the right three jobs: storing energy, keeping heat in, dissolving some vitamins."
   }
  }
 },
 "games": [
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-meal-balance-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Mỗi bữa dưới đây thiếu rõ một nhóm chất. Xếp từng bữa vào nhóm đang thiếu.",
     "en": "Each meal below clearly lacks one nutrient group. Sort each meal by the group it is missing."
    },
    "explain": {
     "vi": "Nhìn từng món xem thuộc nhóm nào, rồi tìm nhóm chưa có món nào. Thêm đúng nhóm ấy là bữa ăn cân đối hơn.",
     "en": "Name the group of each dish, then find the group with no dish. Adding that group balances the meal."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Thiếu chất bột đường",
       "en": "Lacks carbohydrate"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Thiếu chất đạm",
       "en": "Lacks protein"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Thiếu rau quả",
       "en": "Lacks vegetables or fruit"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Mực xào dầu, dưa chuột",
       "en": "Stir-fried squid, cucumber"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\"/><circle cx=\"54\" cy=\"72\" r=\"44\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"54\" cy=\"72\" r=\"37\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><circle cx=\"146\" cy=\"72\" r=\"44\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"146\" cy=\"72\" r=\"37\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><g transform=\"translate(54 72) scale(1.35)\"><circle cx=\"-13\" cy=\"-4\" r=\"7\" fill=\"none\" stroke=\"#f0abfc\" stroke-width=\"5\"/><circle cx=\"-13\" cy=\"-4\" r=\"9.6\" fill=\"none\" stroke=\"#a21caf\" stroke-width=\"1\"/><circle cx=\"-13\" cy=\"-4\" r=\"4.4\" fill=\"none\" stroke=\"#a21caf\" stroke-width=\"1\"/><circle cx=\"3\" cy=\"-8\" r=\"7\" fill=\"none\" stroke=\"#f0abfc\" stroke-width=\"5\"/><circle cx=\"3\" cy=\"-8\" r=\"9.6\" fill=\"none\" stroke=\"#a21caf\" stroke-width=\"1\"/><circle cx=\"3\" cy=\"-8\" r=\"4.4\" fill=\"none\" stroke=\"#a21caf\" stroke-width=\"1\"/><circle cx=\"14\" cy=\"5\" r=\"7\" fill=\"none\" stroke=\"#f0abfc\" stroke-width=\"5\"/><circle cx=\"14\" cy=\"5\" r=\"9.6\" fill=\"none\" stroke=\"#a21caf\" stroke-width=\"1\"/><circle cx=\"14\" cy=\"5\" r=\"4.4\" fill=\"none\" stroke=\"#a21caf\" stroke-width=\"1\"/><circle cx=\"-3\" cy=\"8\" r=\"7\" fill=\"none\" stroke=\"#f0abfc\" stroke-width=\"5\"/><circle cx=\"-3\" cy=\"8\" r=\"9.6\" fill=\"none\" stroke=\"#a21caf\" stroke-width=\"1\"/><circle cx=\"-3\" cy=\"8\" r=\"4.4\" fill=\"none\" stroke=\"#a21caf\" stroke-width=\"1\"/></g><g transform=\"translate(146 72) scale(1.35)\"><circle cx=\"-12\" cy=\"-6\" r=\"9\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2.6\"/><circle cx=\"-15\" cy=\"-6\" r=\"1.2\" fill=\"#4ade80\"/><circle cx=\"-9\" cy=\"-6\" r=\"1.2\" fill=\"#4ade80\"/><circle cx=\"-12\" cy=\"-9.4\" r=\"1.2\" fill=\"#4ade80\"/><circle cx=\"-12\" cy=\"-2.6\" r=\"1.2\" fill=\"#4ade80\"/><circle cx=\"7\" cy=\"-8\" r=\"9\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2.6\"/><circle cx=\"4\" cy=\"-8\" r=\"1.2\" fill=\"#4ade80\"/><circle cx=\"10\" cy=\"-8\" r=\"1.2\" fill=\"#4ade80\"/><circle cx=\"7\" cy=\"-11.4\" r=\"1.2\" fill=\"#4ade80\"/><circle cx=\"7\" cy=\"-4.6\" r=\"1.2\" fill=\"#4ade80\"/><circle cx=\"-3\" cy=\"8\" r=\"9\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2.6\"/><circle cx=\"-6\" cy=\"8\" r=\"1.2\" fill=\"#4ade80\"/><circle cx=\"0\" cy=\"8\" r=\"1.2\" fill=\"#4ade80\"/><circle cx=\"-3\" cy=\"4.6\" r=\"1.2\" fill=\"#4ade80\"/><circle cx=\"-3\" cy=\"11.4\" r=\"1.2\" fill=\"#4ade80\"/><circle cx=\"14\" cy=\"7\" r=\"9\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2.6\"/><circle cx=\"11\" cy=\"7\" r=\"1.2\" fill=\"#4ade80\"/><circle cx=\"17\" cy=\"7\" r=\"1.2\" fill=\"#4ade80\"/><circle cx=\"14\" cy=\"3.6\" r=\"1.2\" fill=\"#4ade80\"/><circle cx=\"14\" cy=\"10.4\" r=\"1.2\" fill=\"#4ade80\"/></g></svg>",
      "alt": {
       "vi": "Một đĩa mực xào và một đĩa dưa chuột.",
       "en": "A plate of stir-fried squid and a plate of cucumber."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Bữa này có món nào giống cơm, bún, khoai không?",
       "en": "Is there anything here like rice, noodles or potato?"
      }
     },
     {
      "text": {
       "vi": "Cơm trắng, bí xanh xào dầu",
       "en": "White rice, stir-fried squash"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\"/><circle cx=\"54\" cy=\"72\" r=\"44\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"54\" cy=\"72\" r=\"37\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><circle cx=\"146\" cy=\"72\" r=\"44\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"146\" cy=\"72\" r=\"37\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><g transform=\"translate(54 72) scale(1.35)\"><path d=\"M-20,-1 Q-14,-20 0,-20 Q14,-20 20,-1 Z\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"-8\" cy=\"-8\" r=\"1.6\" fill=\"#cbd5e1\"/><circle cx=\"0\" cy=\"-13\" r=\"1.6\" fill=\"#cbd5e1\"/><circle cx=\"8\" cy=\"-8\" r=\"1.6\" fill=\"#cbd5e1\"/><circle cx=\"1\" cy=\"-5\" r=\"1.6\" fill=\"#cbd5e1\"/><path d=\"M-22,-1 Q-19,20 -8,20 L8,20 Q19,20 22,-1 Z\" fill=\"#bfdbfe\" stroke=\"#1e40af\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(146 72) scale(1.35)\"><rect x=\"-19\" y=\"-10\" width=\"13\" height=\"11\" rx=\"2\" fill=\"#dcfce7\" stroke=\"#65a30d\" stroke-width=\"1.6\"/><path d=\"M-19,-10 L-6,-10\" fill=\"none\" stroke=\"#166534\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"-5\" y=\"-15\" width=\"13\" height=\"11\" rx=\"2\" fill=\"#dcfce7\" stroke=\"#65a30d\" stroke-width=\"1.6\"/><path d=\"M-5,-15 L8,-15\" fill=\"none\" stroke=\"#166534\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"8\" y=\"-8\" width=\"13\" height=\"11\" rx=\"2\" fill=\"#dcfce7\" stroke=\"#65a30d\" stroke-width=\"1.6\"/><path d=\"M8,-8 L21,-8\" fill=\"none\" stroke=\"#166534\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"-13\" y=\"3\" width=\"13\" height=\"11\" rx=\"2\" fill=\"#dcfce7\" stroke=\"#65a30d\" stroke-width=\"1.6\"/><path d=\"M-13,3 L0,3\" fill=\"none\" stroke=\"#166534\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"2\" y=\"4\" width=\"13\" height=\"11\" rx=\"2\" fill=\"#dcfce7\" stroke=\"#65a30d\" stroke-width=\"1.6\"/><path d=\"M2,4 L15,4\" fill=\"none\" stroke=\"#166534\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>",
      "alt": {
       "vi": "Một bát cơm trắng và một đĩa bí xanh xào.",
       "en": "A bowl of white rice and a plate of stir-fried squash."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Tìm món thịt, cá, trứng hoặc đậu trong bữa này.",
       "en": "Look for meat, fish, egg or beans in this meal."
      }
     },
     {
      "text": {
       "vi": "Xôi trắng, trứng rán",
       "en": "Plain sticky rice, fried egg"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\"/><circle cx=\"54\" cy=\"72\" r=\"44\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"54\" cy=\"72\" r=\"37\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><circle cx=\"146\" cy=\"72\" r=\"44\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"146\" cy=\"72\" r=\"37\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><g transform=\"translate(54 72) scale(1.35)\"><path d=\"M-22,14 Q-20,-16 0,-16 Q20,-16 22,14 Z\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"-12\" cy=\"4\" r=\"2.2\" fill=\"#cbd5e1\"/><circle cx=\"-5\" cy=\"-6\" r=\"2.2\" fill=\"#cbd5e1\"/><circle cx=\"5\" cy=\"-8\" r=\"2.2\" fill=\"#cbd5e1\"/><circle cx=\"12\" cy=\"3\" r=\"2.2\" fill=\"#cbd5e1\"/><circle cx=\"0\" cy=\"4\" r=\"2.2\" fill=\"#cbd5e1\"/><circle cx=\"-6\" cy=\"9\" r=\"2.2\" fill=\"#cbd5e1\"/><circle cx=\"8\" cy=\"9\" r=\"2.2\" fill=\"#cbd5e1\"/></g><g transform=\"translate(146 72) scale(1.35)\"><path d=\"M-21,2 C-22,-11 -8,-9 -2,-15 C10,-18 14,-7 20,-3 C25,9 10,10 4,15 C-8,18 -20,13 -21,2 Z\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"0\" cy=\"0\" r=\"7.5\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"1.8\"/></g></svg>",
      "alt": {
       "vi": "Một đĩa xôi trắng và một đĩa trứng rán.",
       "en": "A plate of plain sticky rice and a plate of fried egg."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Bữa này có gì từ vườn rau hay cây ăn quả không?",
       "en": "Is there anything here from a vegetable garden or fruit tree?"
      }
     },
     {
      "text": {
       "vi": "Thịt lợn rán, canh mồng tơi",
       "en": "Fried pork, spinach soup"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\"/><circle cx=\"54\" cy=\"72\" r=\"44\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"54\" cy=\"72\" r=\"37\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><circle cx=\"146\" cy=\"72\" r=\"44\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"146\" cy=\"72\" r=\"37\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><g transform=\"translate(54 72) scale(1.35)\"><path d=\"M-20,14 L-17,-14 L-6,-14 L-9,14 Z\" fill=\"#e58a6b\" stroke=\"#7c2d12\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-17.5,-7 L-7.5,-7 M-18.5,2 L-8.5,2\" fill=\"none\" stroke=\"#fff1e6\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-17,-14 L-6,-14\" fill=\"none\" stroke=\"#9a3412\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-7,14 L-4,-14 L7,-14 L4,14 Z\" fill=\"#e58a6b\" stroke=\"#7c2d12\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-4.5,-7 L5.5,-7 M-5.5,2 L4.5,2\" fill=\"none\" stroke=\"#fff1e6\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-4,-14 L7,-14\" fill=\"none\" stroke=\"#9a3412\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M6,14 L9,-14 L20,-14 L17,14 Z\" fill=\"#e58a6b\" stroke=\"#7c2d12\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8.5,-7 L18.5,-7 M7.5,2 L17.5,2\" fill=\"none\" stroke=\"#fff1e6\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M9,-14 L20,-14\" fill=\"none\" stroke=\"#9a3412\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(146 72) scale(1.35)\"><ellipse cx=\"0\" cy=\"-2\" rx=\"22\" ry=\"7\" fill=\"#bbf7d0\" stroke=\"#1e40af\" stroke-width=\"2\"/><ellipse cx=\"-8\" cy=\"-3\" rx=\"7\" ry=\"3\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.4\" transform=\"rotate(-12 -8 -3)\"/><ellipse cx=\"6\" cy=\"-2\" rx=\"7\" ry=\"3\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.4\" transform=\"rotate(14 6 -2)\"/><path d=\"M-22,-1 Q-19,20 -8,20 L8,20 Q19,20 22,-1 Q0,11 -22,-1 Z\" fill=\"#bfdbfe\" stroke=\"#1e40af\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>",
      "alt": {
       "vi": "Một đĩa thịt lợn rán và một bát canh mồng tơi.",
       "en": "A plate of fried pork and a bowl of spinach soup."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Thịt và rau đã có. Món nào cho nhiều tinh bột?",
       "en": "Meat and greens are here. Which dish gives plenty of starch?"
      }
     },
     {
      "text": {
       "vi": "Khoai tây rán, xà lách trộn dầu",
       "en": "Fried potato, lettuce with oil"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\"/><circle cx=\"54\" cy=\"72\" r=\"44\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"54\" cy=\"72\" r=\"37\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><circle cx=\"146\" cy=\"72\" r=\"44\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"146\" cy=\"72\" r=\"37\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><g transform=\"translate(54 72) scale(1.35)\"><g transform=\"rotate(-18 -14 0)\"><rect x=\"-18\" y=\"-10\" width=\"8\" height=\"27\" rx=\"1.5\" fill=\"#fde047\" stroke=\"#a16207\" stroke-width=\"1.8\"/></g><g transform=\"rotate(-6 -5 0)\"><rect x=\"-9\" y=\"-13\" width=\"8\" height=\"27\" rx=\"1.5\" fill=\"#fde047\" stroke=\"#a16207\" stroke-width=\"1.8\"/></g><g transform=\"rotate(6 4 0)\"><rect x=\"0\" y=\"-9\" width=\"8\" height=\"27\" rx=\"1.5\" fill=\"#fde047\" stroke=\"#a16207\" stroke-width=\"1.8\"/></g><g transform=\"rotate(18 12 0)\"><rect x=\"8\" y=\"-12\" width=\"8\" height=\"27\" rx=\"1.5\" fill=\"#fde047\" stroke=\"#a16207\" stroke-width=\"1.8\"/></g></g><g transform=\"translate(146 72) scale(1.35)\"><path d=\"M-21,6 Q-26,-3 -18,-7 Q-18,-17 -8,-15 Q0,-22 8,-15 Q18,-17 18,-7 Q26,-3 21,6 Q15,17 0,16 Q-15,17 -21,6 Z\" fill=\"#86efac\" stroke=\"#15803d\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M0,14 L0,-9 M0,5 L-11,-4 M0,5 L11,-4\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>",
      "alt": {
       "vi": "Một đĩa khoai tây rán và một đĩa xà lách.",
       "en": "A plate of fried potato and a plate of lettuce."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Khoai và rau đã có. Món nào giúp xây cơ bắp?",
       "en": "Potato and greens are here. Which dish helps build muscle?"
      }
     },
     {
      "text": {
       "vi": "Cơm rang, thịt gà rán",
       "en": "Fried rice, fried chicken"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"12\" fill=\"#f8fafc\"/><circle cx=\"54\" cy=\"72\" r=\"44\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"54\" cy=\"72\" r=\"37\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><circle cx=\"146\" cy=\"72\" r=\"44\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><circle cx=\"146\" cy=\"72\" r=\"37\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><g transform=\"translate(54 72) scale(1.35)\"><path d=\"M-22,14 Q-20,-16 0,-16 Q20,-16 22,14 Z\" fill=\"#fcd34d\" stroke=\"#b45309\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"-12\" cy=\"4\" r=\"2.2\" fill=\"#b45309\"/><circle cx=\"-5\" cy=\"-6\" r=\"2.2\" fill=\"#b45309\"/><circle cx=\"5\" cy=\"-8\" r=\"2.2\" fill=\"#b45309\"/><circle cx=\"12\" cy=\"3\" r=\"2.2\" fill=\"#b45309\"/><circle cx=\"0\" cy=\"4\" r=\"2.2\" fill=\"#b45309\"/><circle cx=\"-6\" cy=\"9\" r=\"2.2\" fill=\"#b45309\"/><circle cx=\"8\" cy=\"9\" r=\"2.2\" fill=\"#b45309\"/></g><g transform=\"translate(146 72) scale(1.35)\"><path d=\"M-20,-4 C-20,-18 0,-19 8,-7 C12,-1 11,4 7,7 C-5,13 -20,10 -20,-4 Z\" fill=\"#d97706\" stroke=\"#7c2d12\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M9,5 L18,12\" fill=\"none\" stroke=\"#e7e5e4\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"19\" cy=\"10\" r=\"3.6\" fill=\"#e7e5e4\"/><circle cx=\"17\" cy=\"15\" r=\"3.6\" fill=\"#e7e5e4\"/><circle cx=\"-11\" cy=\"-5\" r=\"1.7\" fill=\"#7c2d12\"/><circle cx=\"-2\" cy=\"-8\" r=\"1.7\" fill=\"#7c2d12\"/><circle cx=\"-3\" cy=\"2\" r=\"1.7\" fill=\"#7c2d12\"/></g></svg>",
      "alt": {
       "vi": "Một đĩa cơm rang và một đùi gà rán.",
       "en": "A plate of fried rice and a fried chicken leg."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Cơm và thịt đã có. Còn món nào nhiều vitamin không?",
       "en": "Rice and meat are here. Is anything rich in vitamins?"
      }
     }
    ]
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "what-if",
  "prompt": {
   "vi": "Một bạn rắc hạt phân khoáng lên chậu đất khô nứt nhưng quên tưới nước suốt nhiều ngày. Vì sao cây vẫn có dấu hiệu thiếu khoáng dù phân nằm ngay trên mặt đất?",
   "en": "A student sprinkles granular mineral fertiliser onto dry cracked soil but forgets to water for days. Why does the plant still show mineral deficiency even with fertiliser right on the soil?"
  },
  "points": [
   {
    "vi": "Rễ cây chỉ hấp thụ được chất khoáng khi chúng đã hoà tan trong nước thành dung dịch.",
    "en": "Plant roots can only absorb mineral salts once they dissolve in water."
   },
   {
    "vi": "Đất khô thiếu nước làm dung môi nên hạt phân không tan để thấm vào rễ và lên lá.",
    "en": "Dry soil lacks water as a solvent, so granules cannot dissolve to enter roots and leaves."
   }
  ],
  "model": {
   "vi": "Cây không hút trực tiếp hạt phân khô được vì nước đóng vai trò dung môi và phương tiện vận chuyển. Không tưới nước, chất khoáng không hoà tan để thấm vào rễ và đi theo dòng nước lên lá, nên cây vẫn thiếu khoáng.",
   "en": "Plants cannot absorb dry fertiliser grains directly because water acts as both solvent and transport stream. Without watering, minerals do not dissolve to enter the roots and travel to the leaves, so the plant stays mineral-short."
  },
  "explain": {
   "vi": "Tính phân cực giúp nước hoà tan nhiều muối khoáng; vì vậy bón phân cho cây luôn cần đi kèm đủ ẩm.",
   "en": "Polarity lets water dissolve mineral salts, which is why fertilising plants always requires enough soil moisture."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 236\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"236\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"140\" x2=\"200\" y2=\"64\" stroke=\"#a3a35b\" stroke-width=\"6\" stroke-linecap=\"round\"/><ellipse cx=\"174\" cy=\"86\" rx=\"28\" ry=\"12\" fill=\"#fde047\" stroke=\"#a16207\" stroke-width=\"2\" transform=\"rotate(28 174 86)\"/><ellipse cx=\"228\" cy=\"74\" rx=\"28\" ry=\"12\" fill=\"#d9f99d\" stroke=\"#65a30d\" stroke-width=\"2\" transform=\"rotate(18 228 74)\"/><ellipse cx=\"200\" cy=\"52\" rx=\"10\" ry=\"16\" fill=\"#fde047\" stroke=\"#a16207\" stroke-width=\"2\"/><path d=\"M112,140 L288,140 L266,222 L134,222 Z\" fill=\"#c2703d\" stroke=\"#7c2d12\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M118,140 L282,140 L278,158 L122,158 Z\" fill=\"#e7c9a0\" stroke=\"#92400e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M140,142 L148,150 L144,157 M176,142 L170,149 L178,157 M222,142 L228,150 L222,157 M256,142 L250,150 L256,157\" fill=\"none\" stroke=\"#92400e\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"132\" cy=\"135\" r=\"4.5\" fill=\"#64748b\"/><circle cx=\"150\" cy=\"135\" r=\"4.5\" fill=\"#64748b\"/><circle cx=\"164\" cy=\"136\" r=\"4.5\" fill=\"#64748b\"/><circle cx=\"184\" cy=\"135\" r=\"4.5\" fill=\"#64748b\"/><circle cx=\"218\" cy=\"135\" r=\"4.5\" fill=\"#64748b\"/><circle cx=\"236\" cy=\"136\" r=\"4.5\" fill=\"#64748b\"/><circle cx=\"252\" cy=\"135\" r=\"4.5\" fill=\"#64748b\"/><circle cx=\"268\" cy=\"135\" r=\"4.5\" fill=\"#64748b\"/><g class=\"bi-svg\"><text x=\"318\" y=\"84\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"800\" fill=\"#dc2626\">?</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"56\" y=\"110\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Hạt phân</text><text class=\"en\" x=\"56\" y=\"135\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"600\" fill=\"#1e293b\">Fertiliser</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"342\" y=\"172\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đất khô</text><text class=\"en\" x=\"342\" y=\"197\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"600\" fill=\"#1e293b\">Dry soil</text></g></svg>",
   "alt": {
    "vi": "Chậu đất khô nứt, hạt phân nằm trên mặt đất, cây có lá vàng và một dấu hỏi.",
    "en": "A pot of dry cracked soil with fertiliser grains on top, a plant with a yellow leaf and a question mark."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b7-water-nutrients", [
 {
  "q": "p-sweat",
  "img": "sweaty-student-after-pe",
  "h": 225,
  "alt": {
   "vi": "Một bạn học sinh mặc áo thể dục hơi ướt mồ hôi đứng nghỉ bên đường chạy sân trường sau giờ thể dục.",
   "en": "A Vietnamese middle school student in a damp white gym shirt resting beside a sunny schoolyard track with sweat on the face."
  }
 },
 {
  "q": "p-error",
  "img": "student-studying-water-bottle",
  "h": 225,
  "alt": {
   "vi": "Một bạn nữ ngồi học bài yên tĩnh bên bàn gỗ, cạnh cuốn vở mở là một bình nước cá nhân màu xanh.",
   "en": "A Vietnamese middle school girl sitting calmly at a wooden study desk with an open notebook and a blue water bottle nearby."
  }
 },
 {
  "q": "p-lowfat",
  "img": "rice-and-boiled-greens",
  "h": 225,
  "alt": {
   "vi": "Một bữa ăn đơn giản trên bàn gỗ gồm một bát cơm trắng và một đĩa rau xanh luộc.",
   "en": "A simple meal on a wooden table with one white bowl of steamed rice and one plate of plain boiled green vegetables."
  }
 },
 {
  "q": "p-bodywater",
  "img": "smiling-teen-glass-water",
  "h": 225,
  "alt": {
   "vi": "Một bạn học sinh Việt Nam khoẻ mạnh mỉm cười cầm cốc nước lọc trong suốt giữa sân trường nắng sáng.",
   "en": "A healthy smiling Vietnamese teenager holding a clear glass of drinking water in a sunlit school courtyard."
  }
 },
 {
  "q": "a-thirst",
  "img": "child-playing-shuttlecock-afternoon",
  "h": 225,
  "alt": {
   "vi": "Một em nhỏ Việt Nam vui vẻ mải mê chơi đá cầu ngoài sân xóm trong buổi chiều nắng ấm.",
   "en": "A cheerful young Vietnamese child absorbed in playing shuttlecock kicking on a sunny courtyard in late afternoon."
  }
 },
 {
  "q": "a-breakfast",
  "img": "plain-baguette-breakfast",
  "h": 225,
  "alt": {
   "vi": "Một ổ bánh mì vàng giòn đặt riêng lẻ trên chiếc đĩa sứ trắng trên bàn ăn sáng đầy nắng.",
   "en": "One single crispy golden Vietnamese baguette resting alone on a white ceramic plate on a wooden breakfast table."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
