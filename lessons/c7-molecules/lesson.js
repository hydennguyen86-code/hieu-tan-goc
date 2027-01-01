/* [Opus-D] c7-molecules - Molecules and chemical bonds (Science 7, lessons 5-6).
 * All explanations, questions and figures are original (no textbook text or pictures).
 * Builds on c7-atom (2-8-8 shells) and c7-elements (group A number = outer electrons).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', TEAL = '#0f766e', ORANGE = '#c2410c', MUTED = '#64748b', PURPLE = '#7c3aed', BLUE = '#2563eb', RED = '#dc2626';

  /* ---------- small SVG string helpers ---------- */
  function polar(cx, cy, r, deg) { var a = deg * Math.PI / 180; return { x: cx + r * Math.cos(a), y: cy - r * Math.sin(a) }; }
  function eDot(x, y, style) {
    if (style === 0) return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4.5" fill="' + TEAL + '"/>';
    return '<path d="M' + (x - 4.5).toFixed(1) + ',' + (y - 4.5).toFixed(1) + ' L' + (x + 4.5).toFixed(1) + ',' + (y + 4.5).toFixed(1) + ' M' + (x - 4.5).toFixed(1) + ',' + (y + 4.5).toFixed(1) + ' L' + (x + 4.5).toFixed(1) + ',' + (y - 4.5).toFixed(1) + '" stroke="' + ORANGE + '" stroke-width="2.6" stroke-linecap="round"/>';
  }
  /** Dot-and-cross drawing of the OUTER shells only. atoms: {x,y,r,sym,st,lone}; bonds: {a,b,n}. */
  function mol(atoms, bonds) {
    var out = '';
    bonds.forEach(function (b) {
      var A = atoms[b.a], B = atoms[b.b], dx = B.x - A.x, dy = B.y - A.y, d = Math.sqrt(dx * dx + dy * dy);
      var t = (d * d + A.r * A.r - B.r * B.r) / (2 * d), lx = A.x + dx / d * t, ly = A.y + dy / d * t;
      b.L = { x: lx, y: ly, ux: dx / d, uy: dy / d };
      out += '<ellipse cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" rx="15" ry="' + (b.n > 2 ? 28 : 24) + '" transform="rotate(' + (Math.atan2(dy, dx) * 180 / Math.PI).toFixed(1) + ' ' + lx.toFixed(1) + ' ' + ly.toFixed(1) + ')" fill="#fef9c3" stroke="#ca8a04" stroke-width="2.5"/>';
    });
    atoms.forEach(function (a) {
      out += '<circle cx="' + a.x.toFixed(1) + '" cy="' + a.y.toFixed(1) + '" r="' + a.r + '" fill="none" stroke="#16a34a" stroke-width="3"/>' +
        '<circle cx="' + a.x.toFixed(1) + '" cy="' + a.y.toFixed(1) + '" r="15" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>' +
        '<text x="' + a.x.toFixed(1) + '" y="' + (a.y + 6).toFixed(1) + '" text-anchor="middle" font-size="18" font-weight="800" fill="#78350f">' + a.sym + '</text>';
    });
    atoms.forEach(function (a, i) {
      var dirs = [];
      bonds.forEach(function (b) { if (b.a === i || b.b === i) { var o = atoms[b.a === i ? b.b : b.a]; dirs.push(Math.atan2(-(o.y - a.y), o.x - a.x) * 180 / Math.PI); } });
      var cand = [];
      for (var ang = 0; ang < 360; ang += 3) if (dirs.every(function (d) { return Math.abs(((ang - d) % 360 + 540) % 360 - 180) > 34; })) cand.push(ang);
      for (var k = 0; k < a.lone; k++) {
        var angle = cand.length ? cand[Math.floor((k + 0.5) * cand.length / a.lone)] : k * 360 / a.lone;
        var p = polar(a.x, a.y, a.r, angle + (dirs.length ? 0 : 45));
        out += eDot(p.x, p.y, a.st);
      }
    });
    bonds.forEach(function (b) {
      var L = b.L, px = -L.uy, py = L.ux;
      for (var t = 0; t < b.n; t++) {
        var off = (t - (b.n - 1) / 2) * 15;
        out += eDot(L.x + px * off - L.ux * 5.5, L.y + py * off - L.uy * 5.5, atoms[b.a].st) + eDot(L.x + px * off + L.ux * 5.5, L.y + py * off + L.uy * 5.5, atoms[b.b].st);
      }
    });
    return out;
  }

  /* Figure 1 (why): shared pairs in water, oxygen and nitrogen */
  var h1 = polar(130, 112, 72, 217.75), h2 = polar(130, 112, 72, 322.25);
  var figPairs = '<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="720" height="300" fill="#f8fafc"/>' +
    mol([{ x: 130, y: 112, r: 54, sym: 'O', st: 0, lone: 4 }, { x: h1.x, y: h1.y, r: 34, sym: 'H', st: 1, lone: 0 }, { x: h2.x, y: h2.y, r: 34, sym: 'H', st: 1, lone: 0 }],
      [{ a: 0, b: 1, n: 1 }, { a: 0, b: 2, n: 1 }]) +
    mol([{ x: 324, y: 120, r: 54, sym: 'O', st: 0, lone: 4 }, { x: 416, y: 120, r: 54, sym: 'O', st: 1, lone: 4 }], [{ a: 0, b: 1, n: 2 }]) +
    mol([{ x: 554, y: 120, r: 54, sym: 'N', st: 0, lone: 2 }, { x: 646, y: 120, r: 54, sym: 'N', st: 1, lone: 2 }], [{ a: 0, b: 1, n: 3 }]) +
    T(130, 240, 'H₂O: mỗi O–H một cặp', 'H2O: one pair per O-H', { size: 16, weight: 800, fill: INK }) +
    T(370, 240, 'O₂: hai cặp', 'O2: two pairs', { size: 16, weight: 800, fill: INK }) +
    T(600, 240, 'N₂: ba cặp', 'N2: three pairs', { size: 16, weight: 800, fill: INK }) +
    T(360, 284, 'Với mỗi O, N: electron riêng + electron trong cặp chung = 8', 'Count for each O or N: unshared electrons + electrons in the shared pairs = 8', { size: 16, fill: MUTED, weight: 700 }) +
    '</svg>';

  /* Figure 2 (why): ionic lattice versus separate molecules */
  var lattice = '';
  for (var row = 0; row < 4; row++) for (var col = 0; col < 7; col++) {
    var x = 40 + col * 44, y = 84 + row * 44, plus = (row + col) % 2 === 0;
    lattice += plus ? '<circle cx="' + x + '" cy="' + y + '" r="11" fill="#ddd6fe" stroke="' + PURPLE + '" stroke-width="2.5"/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="16" font-weight="800" fill="' + PURPLE + '">+</text>'
      : '<circle cx="' + x + '" cy="' + y + '" r="18" fill="#bbf7d0" stroke="#15803d" stroke-width="2.5"/><text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-size="18" font-weight="800" fill="#14532d">−</text>';
  }
  function water(x, y, rot) {
    var a = polar(x, y, 24, 217.75 + rot), b = polar(x, y, 24, 322.25 + rot);
    return '<circle cx="' + a.x.toFixed(1) + '" cy="' + a.y.toFixed(1) + '" r="10" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
      '<circle cx="' + b.x.toFixed(1) + '" cy="' + b.y.toFixed(1) + '" r="10" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="18" fill="#fecaca" stroke="' + RED + '" stroke-width="2.5"/>' +
      '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="16" font-weight="800" fill="#7f1d1d">O</text>';
  }
  var figLattice = '<svg viewBox="0 0 720 320" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="720" height="320" fill="#f8fafc"/>' +
    T(172, 30, 'Muối ăn rắn là một mạng ion', 'Solid salt: one lattice of ions', { size: 17, weight: 800, fill: INK }) +
    lattice +
    T(172, 254, 'Mỗi ion bị nhiều ion trái dấu hút', 'Each ion is pulled by many opposite ions', { size: 16, fill: INK }) +
    T(172, 292, 'NaCl chỉ cho biết tỉ lệ Na⁺ : Cl⁻ = 1 : 1', 'NaCl only tells the ratio Na+ : Cl- = 1 : 1', { size: 16, fill: PURPLE, weight: 700 }) +
    '<line x1="356" y1="20" x2="356" y2="300" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="6 6"/>' +
    T(540, 30, 'Nước gồm từng phân tử riêng', 'Water: separate molecules', { size: 17, weight: 800, fill: INK }) +
    water(430, 100, 0) + water(530, 86, 40) + water(640, 112, -30) + water(470, 186, 160) + water(600, 196, 80) +
    T(540, 254, 'Trong phân tử, liên kết mạnh', 'Inside a molecule: strong bonds', { size: 16, fill: INK }) +
    T(540, 292, 'Giữa các phân tử, chỉ hút nhau yếu', 'Between molecules: only weak pulls', { size: 16, fill: RED, weight: 700 }) +
    '</svg>';

  /* ---------- Picture-first kit (SPEC §21). KL.svg.t draws the English line under the Vietnamese one: leave room. ---------- */
  var GREY = '#94a3b8', GREEN = '#15803d';
  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function arrow(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - 12 * Math.cos(a - 0.5), hy = y2 - 12 * Math.sin(a - 0.5), kx = x2 - 12 * Math.cos(a + 0.5), ky = y2 - 12 * Math.sin(a + 0.5);
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + hx.toFixed(1) + ',' + hy.toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + kx.toFixed(1) + ',' + ky.toFixed(1) +
      '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /* curved arrow (quadratic, control point qx,qy) */
  function curve(x1, y1, qx, qy, x2, y2, color) {
    var a = Math.atan2(y2 - qy, x2 - qx), hx = x2 - 12 * Math.cos(a - 0.5), hy = y2 - 12 * Math.sin(a - 0.5), kx = x2 - 12 * Math.cos(a + 0.5), ky = y2 - 12 * Math.sin(a + 0.5);
    return '<path d="M' + x1 + ',' + y1 + ' Q' + qx + ',' + qy + ' ' + x2 + ',' + y2 + ' M' + hx.toFixed(1) + ',' + hy.toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + kx.toFixed(1) + ',' + ky.toFixed(1) +
      '" fill="none" stroke="' + color + '" stroke-width="3.5" stroke-dasharray="0" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function lab(x, y, vi, en, color, size) { return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK }); }
  /* Bohr-style atom with every shell. st: 0 = green dots, 1 = orange crosses (same code as the bonding bench).
     o.alien = how many electrons of the OTHER style sit in the outer shell; o.hi = colour of the outer ring; o.ghost = an emptied shell. */
  var lastAlien = null;
  function atomB(cx, cy, shells, label, o) {
    o = o || {};
    var r0 = o.r0 || 24, gap = o.gap || 14, st = o.st || 0, s = '';
    if (o.ghost) s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r0 + shells.length * gap) + '" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="3 6"/>';
    shells.forEach(function (k, i) {
      var r = r0 + i * gap, last = i === shells.length - 1;
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + (last && o.hi ? o.hi : GREY) + '" stroke-width="' + (last && o.hi ? 3.5 : 2) + '" stroke-dasharray="5 4"/>';
      for (var j = 0; j < k; j++) {
        var a = (o.rot || -90) * Math.PI / 180 + j / k * Math.PI * 2 + i * 0.35, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
        var other = last && j >= k - (o.alien || 0);
        if (other) lastAlien = { x: x, y: y };
        s += eDot(x, y, other ? 1 - st : st);
      }
    });
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="' + (o.nr || 17) + '" fill="#fecaca" stroke="' + RED + '" stroke-width="2.5"/>' +
      T(cx, cy + 6, label, label, { size: 18, weight: 800, fill: '#7f1d1d' });
  }
  /* coloured ball for ball-and-stick pictures */
  var BALL = { H: ['#f1f5f9', '#475569'], O: ['#fecaca', RED], N: ['#bfdbfe', BLUE], C: ['#cbd5e1', INK], Cl: ['#bbf7d0', GREEN], Na: ['#ddd6fe', PURPLE] };
  function ball(x, y, r, sym, txt) {
    var c = BALL[sym];
    return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.5"/>' +
      (txt ? T(x.toFixed(1), (y + 6).toFixed(1), sym, sym, { size: 18, weight: 800, fill: c[1] }) : '');
  }
  function waterBalls(x, y, R, rH, txt) {
    var d = R + rH * 0.6, a = polar(x, y, d, 217.75), b = polar(x, y, d, 322.25);
    return ball(a.x, a.y, rH, 'H', txt) + ball(b.x, b.y, rH, 'H', txt) + ball(x, y, R, 'O', txt);
  }
  /* small shared-pair icon */
  function pairIcon(x, y) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="18" ry="13" fill="#fef9c3" stroke="#ca8a04" stroke-width="2.5"/>' + eDot(x - 6, y, 0) + eDot(x + 6, y, 1);
  }
  function thermo(x, top, level, color) {
    return '<rect x="' + (x - 9) + '" y="' + top + '" width="18" height="118" rx="9" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="' + (x - 4) + '" y="' + level + '" width="8" height="' + (top + 124 - level) + '" fill="' + color + '"/>' +
      '<circle cx="' + x + '" cy="' + (top + 128) + '" r="15" fill="' + color + '" stroke="' + INK + '" stroke-width="2.5"/>';
  }
  function miniLattice(x0, y0, cols, rows, step) {
    var s = '';
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      var x = x0 + c * step, y = y0 + r * step;
      s += (r + c) % 2 === 0 ? '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#ddd6fe" stroke="' + PURPLE + '" stroke-width="2"/>'
        : '<circle cx="' + x + '" cy="' + y + '" r="14" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2"/>';
    }
    return s;
  }
  function sugarBlob(x, y) {
    return '<path d="M' + (x - 16) + ',' + y + ' L' + (x + 16) + ',' + y + ' M' + x + ',' + (y - 16) + ' L' + x + ',' + (y + 16) + '" stroke="' + INK + '" stroke-width="6"/>' +
      ball(x - 16, y, 10, 'C') + ball(x + 16, y, 10, 'C') + ball(x, y - 16, 9, 'O') + ball(x, y + 16, 7, 'H');
  }

  /* ---- why: chain 1 (giving and taking) ---- */
  var picNoble = pic(
    atomB(70, 92, [2], 'He', { r0: 26, st: 0, hi: '#16a34a', nr: 15 }) +
    atomB(192, 92, [2, 8], 'Ne', { r0: 24, gap: 14, st: 0, hi: '#16a34a', nr: 15 }) +
    atomB(320, 92, [2, 8, 8], 'Ar', { r0: 22, gap: 14, st: 0, hi: '#16a34a', nr: 15 }) +
    lab(70, 168, '(2)', '(2)') + lab(192, 168, '(2, 8)', '(2, 8)') + lab(320, 168, '(2, 8, 8)', '(2, 8, 8)') +
    lab(200, 204, 'Lớp ngoài đã đủ: rất bền', 'Outer shell full: very stable', '#15803d'), 236);

  var picNaCl = pic(
    atomB(100, 86, [2, 8, 1], '11+', { st: 1, hi: ORANGE }) +
    atomB(300, 86, [2, 8, 7], '17+', { st: 0, hi: TEAL }) +
    lab(100, 168, 'Na (2, 8, 1)', 'Na (2, 8, 1)') + lab(300, 168, 'Cl (2, 8, 7)', 'Cl (2, 8, 7)') +
    lab(100, 198, 'dư 1 electron', '1 extra electron', ORANGE, 18) + lab(300, 198, 'thiếu 1 electron', '1 electron short', TEAL, 18), 230);

  var picGive = (function () {
    var cl = atomB(306, 104, [2, 8, 8], '17+', { st: 0, hi: TEAL, alien: 1, rot: -150 }), al = lastAlien;
    return pic(
      atomB(94, 104, [2, 8], '11+', { st: 1, hi: ORANGE, ghost: true }) + cl +
      curve(94, 50, 190, -20, al.x - 10, al.y - 12, ORANGE) + eDot(178, 20, 1) +
      lab(94, 184, 'Na⁺ (2, 8)', 'Na⁺ (2, 8)', PURPLE) + lab(306, 184, 'Cl⁻ (2, 8, 8)', 'Cl⁻ (2, 8, 8)', GREEN) +
      lab(94, 210, 'giống neon', 'like neon', INK, 18) + lab(306, 210, 'giống argon', 'like argon', INK, 18), 238);
  })();

  function chargeSide(x0, sym, p, e, fill, stroke, vi, en) {
    return '<circle cx="' + (x0 + 26) + '" cy="' + 44 + '" r="14" fill="#fecaca" stroke="' + RED + '" stroke-width="2.5"/>' + T(x0 + 26, 51, '+', '+', { size: 20, weight: 800, fill: RED }) +
      T(x0 + 50, 50, p + ' proton', p + ' protons', { size: 18, weight: 700, fill: INK, anchor: 'start' }) +
      '<circle cx="' + (x0 + 26) + '" cy="' + 100 + '" r="14" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' + T(x0 + 26, 107, '−', '−', { size: 20, weight: 800, fill: BLUE }) +
      T(x0 + 50, 106, e + ' electron', e + ' electrons', { size: 18, weight: 700, fill: INK, anchor: 'start' }) +
      '<rect x="' + (x0 + 46) + '" y="142" width="108" height="48" rx="24" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' +
      T(x0 + 100, 175, sym, sym, { size: 26, weight: 800, fill: stroke }) + lab(x0 + 100, 216, vi, en, stroke, 18);
  }
  var picCharge = pic(
    chargeSide(0, 'Na⁺', 11, 10, '#ede9fe', PURPLE, 'ion dương', 'positive ion') +
    '<line x1="200" y1="20" x2="200" y2="226" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="6 6"/>' +
    chargeSide(200, 'Cl⁻', 17, 18, '#dcfce7', GREEN, 'ion âm', 'negative ion'), 244);

  var picAttract = pic(
    '<circle cx="112" cy="96" r="28" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>' + T(112, 104, 'Na⁺', 'Na⁺', { size: 22, weight: 800, fill: PURPLE }) +
    '<circle cx="290" cy="96" r="40" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' + T(290, 104, 'Cl⁻', 'Cl⁻', { size: 24, weight: 800, fill: GREEN }) +
    arrow(148, 96, 192, 96, RED) + arrow(244, 96, 204, 96, RED) +
    lab(198, 50, 'hút nhau', 'attract', RED) +
    lab(112, 160, 'kim loại: cho e', 'metal: gives e', PURPLE, 18) + lab(290, 160, 'phi kim: nhận e', 'non-metal: takes e', GREEN, 18) +
    lab(200, 206, '= liên kết ion', '= ionic bond', INK, 20), 236);

  /* ---- why: chain 2 (sharing) ---- */
  var picClTwo = pic(
    mol([{ x: 100, y: 88, r: 54, sym: 'Cl', st: 0, lone: 7 }], []) + mol([{ x: 300, y: 88, r: 54, sym: 'Cl', st: 1, lone: 7 }], []) +
    T(200, 100, '?', '?', { size: 36, weight: 800, fill: MUTED }) +
    lab(100, 170, '7 e: thiếu 1', '7 e: 1 short') + lab(300, 170, '7 e: thiếu 1', '7 e: 1 short') +
    lab(200, 212, 'Không bên nào chịu cho', 'Neither will give one', MUTED, 18), 240);

  var picClShare = pic(
    mol([{ x: 154, y: 88, r: 54, sym: 'Cl', st: 0, lone: 6 }, { x: 246, y: 88, r: 54, sym: 'Cl', st: 1, lone: 6 }], [{ a: 0, b: 1, n: 1 }]) +
    arrow(200, 166, 200, 118, '#ca8a04') +
    lab(200, 190, '1 cặp electron dùng chung', '1 shared electron pair', '#a16207'), 222);

  var picClCount = pic(
    mol([{ x: 154, y: 84, r: 54, sym: 'Cl', st: 0, lone: 6 }, { x: 246, y: 84, r: 54, sym: 'Cl', st: 1, lone: 6 }], [{ a: 0, b: 1, n: 1 }]) +
    '<circle cx="154" cy="84" r="60" fill="none" stroke="' + TEAL + '" stroke-width="3" stroke-dasharray="8 5"/>' +
    lab(100, 172, '6 + 2 = 8', '6 + 2 = 8', TEAL, 20) + lab(300, 172, 'hoặc 7 + 1 = 8', 'or 7 + 1 = 8', ORANGE, 18) +
    lab(200, 214, 'Cặp chung tính cho cả hai', 'The pair counts for both', INK, 18), 240);

  var picPull = pic(
    lab(200, 28, 'phi kim + phi kim', 'non-metal + non-metal', MUTED, 18) +
    '<circle cx="80" cy="110" r="30" fill="#fecaca" stroke="' + RED + '" stroke-width="3"/>' + T(80, 117, '17+', '17+', { size: 18, weight: 800, fill: '#7f1d1d' }) +
    '<circle cx="320" cy="110" r="30" fill="#fecaca" stroke="' + RED + '" stroke-width="3"/>' + T(320, 117, '17+', '17+', { size: 18, weight: 800, fill: '#7f1d1d' }) +
    pairIcon(200, 110) + arrow(116, 110, 170, 110, RED) + arrow(284, 110, 230, 110, RED) +
    lab(143, 72, 'hút', 'pulls', RED, 18) + lab(257, 72, 'hút', 'pulls', RED, 18) +
    lab(80, 166, 'hạt nhân Cl', 'Cl nucleus', MUTED, 18) + lab(320, 166, 'hạt nhân Cl', 'Cl nucleus', MUTED, 18) +
    lab(200, 206, 'Liên kết cộng hoá trị', 'Covalent bond', INK, 20), 236);

  function needRow(y, sym, vi, en, n, f) {
    var s = ball(40, y, 22, sym, true) + T(72, y - 2, vi, en, { size: 18, weight: 700, fill: INK, anchor: 'start' }) + arrow(196, y, 222, y, MUTED, 3);
    for (var i = 0; i < n; i++) s += pairIcon(248 + i * 40, y);
    return s + T(370, y + 7, f, f, { size: 20, weight: 800, fill: INK });
  }
  var picHowMany = pic(
    needRow(56, 'O', '6 e: thiếu 2', '6 e: 2 short', 2, 'O₂') +
    needRow(132, 'N', '5 e: thiếu 3', '5 e: 3 short', 3, 'N₂') +
    lab(200, 200, 'Thiếu mấy, góp mấy cặp', 'Short by n: share n pairs', '#a16207'), 230);

  /* ---- why: molecules and substances ---- */
  var picMolecule = pic(
    '<path d="M44,56 L56,172 L132,172 L144,56" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
    '<path d="M50,96 L138,96 L132,172 L56,172 Z" fill="#bfdbfe" opacity="0.8"/>' +
    '<circle cx="94" cy="132" r="18" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<path d="M108,120 L232,80 M108,144 L232,140" stroke="' + GREY + '" stroke-width="2" stroke-dasharray="5 5"/>' +
    '<circle cx="296" cy="104" r="72" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
    waterBalls(296, 98, 28, 18, true) +
    lab(200, 206, '1 phân tử nước = 2 H + 1 O', '1 water molecule = 2 H + 1 O'), 236);

  function pairOf(x, y, r, sym) { return ball(x - r * 0.85, y, r, sym) + ball(x + r * 0.85, y, r, sym); }
  var picKinds = pic(
    '<rect x="10" y="10" width="184" height="244" rx="14" fill="#fff" stroke="' + TEAL + '" stroke-width="2.5"/>' +
    '<rect x="206" y="10" width="184" height="244" rx="14" fill="#fff" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    lab(102, 36, 'Đơn chất', 'Elementary substance', TEAL, 19) + lab(298, 36, 'Hợp chất', 'Compound', ORANGE, 19) +
    pairOf(58, 92, 10, 'H') + pairOf(146, 92, 13, 'O') + pairOf(58, 160, 13, 'N') + pairOf(146, 160, 14, 'Cl') +
    lab(58, 130, 'H₂', 'H₂', INK, 18) + lab(146, 130, 'O₂', 'O₂', INK, 18) + lab(58, 198, 'N₂', 'N₂', INK, 18) + lab(146, 198, 'Cl₂', 'Cl₂', INK, 18) +
    waterBalls(254, 86, 13, 9) +
    ball(320, 92, 12, 'O') + ball(364, 92, 12, 'O') + ball(342, 92, 13, 'C') +
    (function () { var p = [-30, -150, -90].map(function (d) { return polar(254, 158, 19, d); }); return p.map(function (q) { return ball(q.x, q.y, 9, 'H'); }).join('') + ball(254, 158, 14, 'N'); })() +
    ball(326, 152, 8, 'Na') + ball(352, 152, 12, 'Cl') + ball(326, 176, 12, 'Cl') + ball(352, 176, 8, 'Na') +
    lab(254, 130, 'H₂O', 'H₂O', INK, 18) + lab(342, 130, 'CO₂', 'CO₂', INK, 18) + lab(254, 206, 'NH₃', 'NH₃', INK, 18) + lab(339, 206, 'NaCl', 'NaCl', INK, 18) +
    lab(102, 230, '1 nguyên tố', '1 element', TEAL, 18) + lab(298, 230, 'từ 2 nguyên tố', '2 or more elements', ORANGE, 18), 262);

  var picAtomsOnly = (function () {
    var cu = '', he = '';
    for (var r = 0; r < 3; r++) for (var c = 0; c < 4; c++) cu += '<circle cx="' + (64 + c * 28) + '" cy="' + (62 + r * 28) + '" r="13" fill="#fdba74" stroke="#9a3412" stroke-width="2"/>';
    [[278, 56], [318, 70], [296, 96], [336, 104], [270, 112]].forEach(function (p) { he += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>'; });
    return pic(
      '<rect x="40" y="40" width="136" height="98" rx="8" fill="#fed7aa" stroke="#9a3412" stroke-width="2.5"/>' + cu +
      '<ellipse cx="302" cy="84" rx="58" ry="56" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2.5"/>' + he +
      '<path d="M302,140 L296,148 L304,150 L300,158" fill="none" stroke="' + MUTED + '" stroke-width="2"/>' +
      lab(108, 178, 'Kim loại: Cu, Fe', 'Metals: Cu, Fe', '#9a3412', 18) + lab(302, 178, 'Khí hiếm: He, Ne', 'Noble gases: He, Ne', BLUE, 18) +
      lab(200, 222, 'Mỗi hạt là một nguyên tử', 'Each particle is one atom'), 252);
  })();

  var picMass = pic(
    ball(140, 80, 30, 'O', true) + ball(260, 80, 30, 'O', true) + ball(200, 80, 27, 'C', true) +
    lab(140, 140, '16', '16', RED, 20) + lab(200, 140, '12', '12', INK, 20) + lab(260, 140, '16', '16', RED, 20) +
    lab(200, 190, 'CO₂ = 12 + 2 × 16 = 44 amu', 'CO₂ = 12 + 2 × 16 = 44 amu', TEAL, 22), 220);

  /* ---- why: the hot-pan puzzle ---- */
  var picSaltHot = pic(
    miniLattice(44, 52, 5, 3, 32) +
    thermo(270, 26, 34, RED) + T(292, 72, '≈ 800 °C', '≈ 800 °C', { size: 20, weight: 800, fill: RED, anchor: 'start' }) +
    lab(108, 160, 'phải phá cả mạng ion', 'must break the whole lattice', PURPLE, 18) +
    lab(200, 212, 'Muối ăn: rất khó nóng chảy', 'Salt: very hard to melt'), 240);

  var picSugar = pic(
    sugarBlob(70, 70) + sugarBlob(160, 70) + sugarBlob(110, 140) +
    '<path d="M94,70 L136,70 M82,92 L98,120 M150,92 L130,120" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="2 5"/>' +
    arrow(186, 70, 220, 56, ORANGE, 3) +
    thermo(270, 26, 104, ORANGE) + T(292, 120, '< 200 °C', '< 200 °C', { size: 20, weight: 800, fill: ORANGE, anchor: 'start' }) +
    lab(110, 190, 'trong: bền; giữa: hút yếu', 'inside: strong; between: weak', INK, 18) +
    lab(290, 200, 'đường đã chảy', 'sugar melts', ORANGE, 18), 230);

  var picConduct = pic(
    '<path d="M110,92 L118,196 L282,196 L290,92" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
    '<path d="M113,124 L287,124 L282,196 L118,196 Z" fill="#bfdbfe" opacity="0.8"/>' +
    '<path d="M140,52 L140,176 M260,52 L260,176" stroke="#475569" stroke-width="6"/>' +
    '<path d="M140,52 L140,34 L158,34 M210,34 L218,34 M246,34 L260,34 L260,52" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<rect x="158" y="22" width="46" height="24" rx="5" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5"/><rect x="204" y="28" width="6" height="12" fill="' + INK + '"/>' +
    '<circle cx="232" cy="34" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>' +
    '<path d="M232,15 L232,7 M246,22 L253,15 M218,22 L211,15" stroke="#ca8a04" stroke-width="3" stroke-linecap="round"/>' +
    T(190, 154, '+', '+', { size: 20, weight: 800, fill: PURPLE }) + T(212, 176, '−', '−', { size: 22, weight: 800, fill: GREEN }) +
    T(170, 178, '−', '−', { size: 22, weight: 800, fill: GREEN }) + T(236, 150, '+', '+', { size: 20, weight: 800, fill: PURPLE }) +
    lab(200, 224, 'Nước muối dẫn được điện', 'Salt water conducts electricity'), 252);

  /* ---- summary ---- */
  var picKpSubst = pic(
    pairOf(110, 66, 22, 'O') + lab(110, 136, 'đơn chất O₂', 'elementary substance O₂', TEAL) +
    waterBalls(290, 62, 26, 16, true) + lab(290, 136, 'hợp chất H₂O', 'compound H₂O', ORANGE) +
    lab(200, 200, 'H₂O = 1 + 1 + 16 = 18 amu', 'H₂O = 1 + 1 + 16 = 18 amu', INK, 20), 220);

  var picMelt = pic(
    lab(80, 30, 'Muối (ion)', 'Salt (ionic)', PURPLE) + lab(262, 30, 'Đường', 'Sugar', INK) +
    miniLattice(50, 84, 3, 3, 30) + thermo(160, 40, 48, RED) + T(160, 212, '≈ 800 °C', '≈ 800 °C', { size: 20, weight: 800, fill: RED }) +
    sugarBlob(262, 94) + sugarBlob(262, 154) + thermo(350, 40, 118, ORANGE) + T(345, 212, '< 200 °C', '< 200 °C', { size: 20, weight: 800, fill: ORANGE }), 228);

  var mapPic = (function () {
    function boxAt(x, y, inner, vi, en) {
      return '<rect x="' + x + '" y="' + y + '" width="300" height="176" rx="18" fill="#fff" stroke="#94a3b8" stroke-width="3"/>' + inner + lab(x + 150, y + 146, vi, en, INK, 19);
    }
    var s = '<svg viewBox="0 0 760 480" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="480" rx="12" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4"><path d="M240,190 L200,206 M520,190 L560,206 M240,290 L200,276 M520,290 L560,276"/></g>';
    s += boxAt(14, 14, atomB(164, 74, [2, 8], 'Ne', { r0: 26, gap: 20, st: 0, hi: '#16a34a', nr: 16 }), 'Khí hiếm: đã đủ 8', 'Noble gases: already 8');
    s += boxAt(446, 14, '<circle cx="530" cy="76" r="24" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>' + T(530, 83, 'Na⁺', 'Na⁺', { size: 18, weight: 800, fill: PURPLE }) +
      '<circle cx="662" cy="76" r="34" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' + T(662, 84, 'Cl⁻', 'Cl⁻', { size: 20, weight: 800, fill: GREEN }) +
      curve(546, 44, 596, 8, 640, 40, ORANGE) + eDot(596, 26, 1), 'Ion: cho và nhận e', 'Ionic: give and take e');
    s += boxAt(14, 290, mol([{ x: 126, y: 346, r: 46, sym: 'Cl', st: 0, lone: 6 }, { x: 202, y: 346, r: 46, sym: 'Cl', st: 1, lone: 6 }], [{ a: 0, b: 1, n: 1 }]),
      'Cộng hoá trị: dùng chung e', 'Covalent: share electrons');
    s += boxAt(446, 290, waterBalls(560, 356, 30, 18, true) + T(660, 364, '18 amu', '18 amu', { size: 22, weight: 800, fill: TEAL }), 'Phân tử: khối lượng = tổng', 'Molecule: mass = sum');
    s += '<rect x="150" y="196" width="460" height="88" rx="18" fill="#ccfbf1" stroke="' + TEAL + '" stroke-width="4"/>' +
      T(380, 236, 'LIÊN KẾT HOÁ HỌC', 'CHEMICAL BOND', { size: 24, weight: 800, fill: '#134e4a' });
    return s + '</svg>';
  })();

  /* ---------- Added 08/12/2026 (idea only from PhET Build a Molecule, CC BY-NC 4.0; words and pictures our own) ---------- */
  var DIAG = { size: 18, weight: 800, fill: MUTED, anchor: 'end' };
  function ball(x, y, r, sym, fill, ink) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2"/>' + T(x, y + 6, sym, sym, { size: 18, weight: 800, fill: ink || '#fff' });
  }
  function bond(x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>'; }
  function panel(x, stroke, h) { return '<rect x="' + x + '" y="50" width="176" height="' + (h || 176) + '" rx="14" fill="#fff" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  var O_RED = '#ef4444', C_GREY = '#475569';
  /* practice what-if: O2 (2 atoms) and O3 (3 atoms) */
  var picO2O3 = pic(panel(14, GREY) + panel(210, GREY) +
    ball(80, 112, 24, 'O', O_RED) + ball(124, 112, 24, 'O', O_RED) +
    bond(266, 130, 298, 100) + bond(298, 100, 330, 130) + ball(266, 130, 24, 'O', O_RED) + ball(330, 130, 24, 'O', O_RED) + ball(298, 98, 24, 'O', O_RED) +
    lab(102, 190, 'O₂ (2 nguyên tử)', 'O₂ (2 atoms)', INK, 18) + lab(298, 190, 'O₃ (3 nguyên tử)', 'O₃ (3 atoms)', INK, 18) +
    T(386, 24, 'Minh hoạ', 'Diagram', DIAG), 236);
  /* apply: CH4 (burns) and CO2 (puts out fire) */
  var picCH4CO2 = pic(panel(14, '#ea580c', 186) + panel(210, BLUE, 186) +
    bond(102, 110, 102, 74) + bond(102, 110, 102, 146) + bond(102, 110, 66, 110) + bond(102, 110, 138, 110) +
    ball(102, 74, 14, 'H', '#fff', INK) + ball(102, 146, 14, 'H', '#fff', INK) + ball(66, 110, 14, 'H', '#fff', INK) + ball(138, 110, 14, 'H', '#fff', INK) + ball(102, 110, 22, 'C', C_GREY) +
    bond(250, 110, 346, 110) + ball(252, 110, 22, 'O', O_RED) + ball(298, 110, 22, 'C', C_GREY) + ball(344, 110, 22, 'O', O_RED) +
    lab(102, 184, 'CH₄ · 16 amu', 'CH₄ · 16 amu', INK, 18) + lab(102, 206, 'cháy được', 'burns', '#ea580c', 18) +
    lab(298, 184, 'CO₂ · 44 amu', 'CO₂ · 44 amu', INK, 18) + lab(298, 206, 'dập lửa', 'puts out fire', BLUE, 18) +
    T(386, 24, 'Minh hoạ', 'Diagram', DIAG), 244);

  KL.registerLesson({
    id: 'c7-molecules',
    version: 6,
    minutes: 35,
    summary: { vi: 'Sodium cháy trong nước, chlorine là khí độc, vậy mà ghép lại thành muối ăn. Vì sao các nguyên tử lại liên kết với nhau?', en: 'Sodium burns in water and chlorine is a poison gas, yet together they make table salt. Why do atoms bond at all?' },

    terms: [
      { vi: 'phân tử', en: 'molecule' },
      { vi: 'đơn chất', en: 'elementary substance (made of one element)', note: { vi: 'ví dụ: O₂, N₂, Cu, He', en: 'e.g. O₂, N₂, Cu, He' } },
      { vi: 'hợp chất', en: 'compound' },
      { vi: 'khối lượng phân tử', en: 'molecular mass', note: { vi: 'đo bằng amu', en: 'measured in amu' } },
      { vi: 'liên kết hoá học', en: 'chemical bond' },
      { vi: 'lớp electron ngoài cùng', en: 'outer electron shell' },
      { vi: 'khí hiếm', en: 'noble gas' },
      { vi: 'ion dương / ion âm', en: 'positive ion / negative ion', note: { vi: 'tiếng Anh còn gọi là cation / anion', en: 'also called cation / anion' } },
      { vi: 'liên kết ion', en: 'ionic bond' },
      { vi: 'liên kết cộng hoá trị', en: 'covalent bond' },
      { vi: 'cặp electron dùng chung', en: 'shared electron pair' },
      { vi: 'quy tắc octet (quy tắc 8)', en: 'octet rule' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Liên kết ion và cộng hoá trị', en: 'Ionic and covalent bonding' },
        url: 'https://www.youtube.com/watch?v=dWNoHdwiqlU' },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-30',
        title: { vi: 'Phân tử, tinh thể và đơn chất hai nguyên tử', en: 'Molecules, crystals and diatomic elements' },
        url: 'https://www.youtube.com/watch?v=thXilnp5UNQ' },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Thí nghiệm sodium cháy trong khí chlorine (chỉ xem, không làm thử)', en: 'Sodium burning in chlorine gas (watch only, never try it)' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('natri cháy trong khí clo tạo muối ăn thí nghiệm') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Muối ăn và đường cát trông rất giống nhau. Cả hai đều là hạt nhỏ màu trắng và đều tan trong nước. Mẹ rắc một thìa đường vào chảo nóng để làm nước hàng (kho thịt). Rồi mẹ lỡ tay rắc một thìa muối vào một chảo nóng khác y hệt.', en: 'Table salt and sugar look very alike: small white grains that both dissolve in water. Mum sprinkles a spoon of sugar into a hot pan to make caramel sauce, and by mistake a spoon of salt into another, identical hot pan.' },
        prompt: { vi: 'Sau vài phút trên bếp, con đoán chuyện gì xảy ra?', en: 'After a few minutes on the stove, what do you predict happens?' },
        options: [
          { text: { vi: 'Cả hai đều chảy lỏng như nhau, vì hạt đường và hạt muối trông giống hệt nhau.', en: 'Both melt in the exact same way, since sugar and salt grains look identical.' } },
          { text: { vi: 'Đường chảy sánh rồi ngả nâu; muối vẫn là hạt rắn.', en: 'Sugar melts thick and browns; salt stays solid.' } },
          { text: { vi: 'Muối chảy trước, vì hạt muối nhỏ và mặn hơn.', en: 'Salt melts first, because its grains are smaller and saltier.' } }
        ],
        answer: 1,
        reveal: { vi: 'Đường bắt đầu chảy ở dưới 200 °C, và chảo trên bếp dễ đạt mức đó. Khi ngả nâu, đường đã biến đổi thành chất mới (caramel hoá). Đó là một biến đổi hoá học chứ không chỉ là nóng chảy. Muối ăn phải tới khoảng 800 °C mới nóng chảy, cao hơn mức của đường khoảng 600 độ, nên bếp nhà không làm nổi. Hai chất trông giống nhau nhưng các hạt bên trong được giữ với nhau theo hai kiểu hoàn toàn khác. Muối gồm các ion hút nhau rất mạnh (**liên kết ion**). Đường gồm các phân tử. Bên trong mỗi phân tử có **liên kết cộng hoá trị**, còn giữa các phân tử chỉ có lực hút yếu hơn nhiều.', en: 'Sugar starts to melt below 200 °C, which a pan on the stove easily reaches; turning brown means the sugar has changed into new substances (caramelisation), a chemical change and not just melting. Table salt only melts at about 800 °C, some 600 degrees higher, far beyond a home stove. The two look alike, but their particles are held together in two completely different ways: salt by very strong attraction between ions (**ionic bonds**); sugar is made of molecules with **covalent bonds** inside each one and only much weaker attraction between molecules.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Đây là bàn ghép liên kết. Mỗi nguyên tử hiện các lớp electron như bài Nguyên tử. Chấm **xanh** và dấu **x cam** là electron của hai nguyên tử khác nhau, để con theo dõi electron nào đi đâu. Con số cạnh mỗi nguyên tử là số electron nó đếm được ở lớp ngoài cùng.', en: 'This is the bonding bench. Each atom shows its electron shells, as in the Atom lesson. **Green dots** and **orange crosses** are electrons of two different atoms, so you can track where each one goes. The number beside each atom is how many electrons it can count in its outer shell.' },
        widget: 'c7-molecules/bond-bench',
        tasks: [
          { id: 'noble', auto: true, text: { vi: 'Chọn **Ne + Ne** và thử bắt hai nguyên tử neon cho hoặc dùng chung electron. Vì sao chúng không chịu?', en: 'Choose **Ne + Ne** and try to make the two neon atoms give or share electrons. Why do they refuse?' } },
          { id: 'ionic', auto: true, text: { vi: 'Chọn **NaCl** và làm cho cả sodium và chlorine đều bền. Nguyên tử nào cho, nguyên tử nào nhận?', en: 'Choose **NaCl**: make both sodium and chlorine stable. Which atom gives and which one takes?' } },
          { id: 'mgo', auto: true, text: { vi: 'Chọn **MgO**. Lần này cần chuyển mấy electron? Điện tích của hai ion là bao nhiêu?', en: 'Choose **MgO**: how many electrons must move this time? What are the charges of the two ions?' } },
          { id: 'covalent', auto: true, text: { vi: 'Chọn **H₂O**, thử cho electron trước rồi thử dùng chung. Cách nào làm được?', en: 'Choose **H₂O**: try giving electrons first, then try sharing. Which method works?' } },
          { id: 'multiple', auto: true, text: { vi: 'Ghép **O₂**, **N₂** hoặc **CO₂**. Một cặp dùng chung có đủ không?', en: 'Build **O₂**, **N₂** or **CO₂**. Is one shared pair enough?' } }
        ],
        phet: {
          sim: 'build-a-molecule', locale: 'vi',
          title: { vi: 'Tạo dựng phân tử', en: 'Build a Molecule' },
          task: { vi: 'Ở màn đầu tiên, kéo các nguyên tử vào nhau để ghép đủ các phân tử mà sim yêu cầu (như H₂, O₂, H₂O). Con để ý xem, một nguyên tử H chỉ nối được với đúng một nguyên tử khác. Vì sao vậy? Câu trả lời nằm ở số electron lớp ngoài cùng.', en: 'On the first screen, drag atoms together to build the molecules the sim asks for (such as H₂, O₂, H₂O). Notice: an H atom can join only one other atom. Why? The answer lies in its outer electrons.' }
        }
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Con vừa thấy neon "từ chối" mọi kiểu ghép. Ngoài đời cũng vậy: khí hiếm (helium, neon, argon) gần như không phản ứng, sống thành từng nguyên tử riêng. Hầu hết nguyên tố khác thì gắn với nguyên tử khác.', en: 'You just saw neon "refuse" every kind of joining. Real life agrees: noble gases (helium, neon, argon) hardly react and live as single atoms. Most other elements join other atoms.' } },
          { type: 'chain', title: { vi: 'Vì sao sodium và chlorine ghép với nhau?', en: 'Why do sodium and chlorine join?' }, items: [
            { svg: picNoble, alt: { vi: 'Ba nguyên tử khí hiếm: helium (2), neon (2, 8), argon (2, 8, 8). Lớp ngoài cùng của cả ba đều đã đủ.', en: 'Three noble gas atoms: helium (2), neon (2, 8), argon (2, 8, 8). The outer shell of each one is full.' },
              text: { vi: 'Lớp ngoài cùng đủ 8 electron (chỉ một lớp thì 2) rất bền. Khí hiếm có sẵn nên hầu như không phản ứng.', en: 'An outer shell of 8 electrons (2 if there is only one shell) is very stable. Noble gases already have it, so they hardly react.' } },
            { svg: picNaCl, alt: { vi: 'Nguyên tử sodium: 11 proton, các lớp 2, 8, 1. Nguyên tử chlorine: 17 proton, các lớp 2, 8, 7.', en: 'A sodium atom: 11 protons, shells 2, 8, 1. A chlorine atom: 17 protons, shells 2, 8, 7.' },
              text: { vi: 'Sodium (2, 8, 1) có 1 electron lẻ loi ở lớp thứ ba. Chlorine (2, 8, 7) chỉ thiếu 1 electron là đủ 8.', en: 'Sodium (2, 8, 1) has 1 lonely electron in its third shell. Chlorine (2, 8, 7) is just 1 electron short of 8.' } },
            { svg: picGive, alt: { vi: 'Electron lớp ngoài của sodium chuyển sang chlorine. Sodium còn hai lớp (2, 8), chlorine thành (2, 8, 8).', en: 'Sodium\'s outer electron moves over to chlorine. Sodium is left with two shells (2, 8); chlorine becomes (2, 8, 8).' },
              text: { vi: 'Sodium trao hẳn electron đó cho chlorine. Sodium còn (2, 8), giống neon; chlorine thành (2, 8, 8), giống argon.', en: 'Sodium hands that electron over to chlorine. Sodium is left with (2, 8), like neon; chlorine becomes (2, 8, 8), like argon.' } },
            { svg: picCharge, alt: { vi: 'Bên trái: 11 proton, 10 electron, thành ion dương Na⁺. Bên phải: 17 proton, 18 electron, thành ion âm Cl⁻.', en: 'Left: 11 protons and 10 electrons make the positive ion Na⁺. Right: 17 protons and 18 electrons make the negative ion Cl⁻.' },
              text: { vi: 'Số proton không đổi. Sodium: 11 proton, 10 electron, thành ion dương **Na⁺**. Chlorine: 17 proton, 18 electron, thành ion âm **Cl⁻**.', en: 'The proton numbers do not change. Sodium: 11 protons, 10 electrons, so the positive ion **Na⁺**. Chlorine: 17 protons, 18 electrons, so the negative ion **Cl⁻**.' } },
            { svg: picAttract, alt: { vi: 'Ion Na⁺ và ion Cl⁻ hút nhau. Kim loại cho electron, phi kim nhận electron: đó là liên kết ion.', en: 'The Na⁺ ion and the Cl⁻ ion attract. The metal gives electrons, the non-metal takes them: that is an ionic bond.' },
              text: { vi: 'Hai ion trái dấu hút nhau rất mạnh: đó là **liên kết ion**. Điển hình: kim loại cho electron, phi kim nhận electron.', en: 'Opposite ions attract strongly: that is the **ionic bond**. Typical case: a metal gives electrons, a non-metal takes them.' } }
          ] },
          { type: 'callout', kind: 'model', text: { vi: 'Ta hay nói nguyên tử **"muốn"** có 8 electron. Đó chỉ là cách nói: nguyên tử không có ý muốn. Cách xếp giống khí hiếm có năng lượng thấp hơn, nên nguyên tử dễ "rơi" vào đó, như bóng lăn xuống chỗ trũng.', en: 'We often say an atom "**wants**" 8 electrons. That is just a way of speaking: atoms have no wishes. The noble-gas-like arrangement has lower energy, so atoms tend to "fall" into it, like a ball rolling into a dip.' } },
          { type: 'callout', kind: 'model', text: { vi: '**Quy tắc 8** (octet) là quy tắc rút ra từ kinh nghiệm. Nó đúng tốt với các nguyên tố nhóm A ta học; lên lớp trên con sẽ gặp ngoại lệ.', en: 'The **rule of 8** (octet rule) is a rule found from experience. It works well for the group A elements we study; later you will meet exceptions.' } },
          { type: 'check', question: { id: 'c-mgo', type: 'mcq',
            prompt: { vi: 'Magnesium có cấu hình (2, 8, 2), oxygen có (2, 6). Khi tạo magnesium oxide, chuyện gì xảy ra?', en: 'Magnesium is (2, 8, 2) and oxygen is (2, 6). When magnesium oxide forms, what happens?' },
            options: [
              { text: { vi: 'Mg nhường cho O 2 electron để tạo thành ion Mg²⁺ và O²⁻', en: 'Mg transfers 2 electrons to O, forming Mg²⁺ and O²⁻' }, correct: true, feedback: { vi: 'Mg bỏ 2 electron thì còn (2, 8); O nhận 2 thì thành (2, 8). Cả hai giống neon. Mất 2 electron nên điện tích +2, nhận 2 nên −2.', en: 'Losing 2 leaves Mg with (2, 8); gaining 2 makes O (2, 8). Both are like neon. Lose 2 electrons, charge +2; gain 2, charge −2.' } },
              { text: { vi: 'Mg cho O 1 electron, rồi cả hai thành Mg⁺ và O⁻ bền vững', en: 'Mg gives O 1 electron, so both become stable Mg⁺ and O⁻' }, feedback: { vi: 'Thử đếm xem: Mg còn (2, 8, 1) và O thành (2, 7). Chưa ai đủ 8. Con đã thấy điều này trên bàn ghép, một electron là chưa đủ.', en: 'Count: Mg is left with (2, 8, 1) and O becomes (2, 7). Neither has 8. You saw this on the bench: one electron is not enough.' } },
              { text: { vi: 'O cho Mg 6 electron để Mg có đủ 8 electron ngoài cùng', en: 'O gives Mg 6 electrons so Mg gets an outer 8' }, feedback: { vi: 'Phi kim như oxygen giữ electron rất chặt, nó nhận chứ không cho. Hơn nữa nhận 6 electron là quá nhiều, trong khi Mg chỉ cần bỏ đi 2.', en: 'A non-metal like oxygen holds electrons tightly: it takes, it does not give. And taking in 6 electrons is far too many, when Mg only needs to lose 2.' } }
            ],
            explain: { vi: 'Với các kim loại và phi kim nhóm A ta học, kim loại cho đi số electron lớp ngoài cùng, còn phi kim nhận đúng số electron còn thiếu để đủ 8.', en: 'For the group-A metals and non-metals we study: a metal gives away its outer electrons; a non-metal takes exactly as many as it lacks to reach 8.' } } },
          { type: 'chain', title: { vi: 'Hai phi kim gặp nhau thì sao?', en: 'What if two non-metals meet?' }, items: [
            { svg: picClTwo, alt: { vi: 'Hai nguyên tử chlorine đứng riêng, mỗi nguyên tử có 7 electron ở lớp ngoài cùng, đều thiếu 1.', en: 'Two separate chlorine atoms, each with 7 outer electrons, each 1 short.' },
              text: { vi: 'Hai nguyên tử chlorine, mỗi nguyên tử thiếu 1 electron. Cả hai đều giữ electron rất chặt, không bên nào chịu cho.', en: 'Two chlorine atoms, each 1 electron short. Both hold their electrons tightly, so neither gives one away.' } },
            { svg: picClShare, alt: { vi: 'Phân tử Cl₂: hai lớp ngoài cùng chồng lên nhau, ở giữa là một cặp electron dùng chung, một chấm xanh và một dấu x cam.', en: 'A Cl₂ molecule: the two outer shells overlap, and in the middle sits one shared electron pair, one green dot and one orange cross.' },
              text: { vi: 'Cách giải: mỗi nguyên tử góp 1 electron thành một **cặp electron dùng chung**, nằm giữa hai hạt nhân.', en: 'The way out: each atom puts in 1 electron to make a **shared electron pair** between the two nuclei.' } },
            { svg: picClCount, alt: { vi: 'Đếm cho một nguyên tử chlorine: 6 electron riêng cộng 2 electron của cặp chung bằng 8. Cách khác: 7 electron của nó cộng 1 electron do nguyên tử kia góp bằng 8.', en: 'Counting for one chlorine atom: 6 electrons of its own plus the 2 in the shared pair make 8. Another way: its own 7 plus 1 from the other atom make 8.' },
              text: { vi: 'Cặp chung tính cho CẢ HAI nguyên tử: mỗi Cl đếm 6 electron riêng + 2 của cặp chung = 8.', en: 'The pair counts for BOTH atoms: each Cl counts its own 6 electrons + the 2 in the shared pair = 8.' } },
            { svg: picPull, alt: { vi: 'Hai hạt nhân chlorine ở hai bên cùng hút cặp electron dùng chung ở giữa: đó là liên kết cộng hoá trị giữa hai phi kim.', en: 'Two chlorine nuclei on each side both pull on the shared pair in the middle: that is a covalent bond between two non-metals.' },
              text: { vi: 'Cả hai hạt nhân cùng hút cặp electron ở giữa, nên hai nguyên tử bị giữ với nhau: **liên kết cộng hoá trị**.', en: 'Both nuclei pull on the pair between them, so the two atoms are held together: a **covalent bond**.' } },
            { svg: picHowMany, alt: { vi: 'Oxygen có 6 electron ngoài cùng, thiếu 2, nên O₂ có 2 cặp chung. Nitrogen có 5, thiếu 3, nên N₂ có 3 cặp chung.', en: 'Oxygen has 6 outer electrons and is 2 short, so O₂ has 2 shared pairs. Nitrogen has 5 and is 3 short, so N₂ has 3 shared pairs.' },
              text: { vi: 'Thiếu bao nhiêu, góp bấy nhiêu cặp: oxygen thiếu 2 nên O₂ có 2 cặp; nitrogen thiếu 3 nên N₂ có 3 cặp.', en: 'Short by how many, share that many pairs: oxygen lacks 2, so O₂ has 2 pairs; nitrogen lacks 3, so N₂ has 3 pairs.' } }
          ] },
          { type: 'figure', svg: figPairs,
            alt: { vi: 'Sơ đồ chấm và dấu x của lớp ngoài cùng: H₂O có hai cặp dùng chung (mỗi O–H một cặp), O₂ có hai cặp giữa hai O, N₂ có ba cặp giữa hai N.', en: 'Dot-and-cross diagrams of outer shells: H₂O has two shared pairs (one per O-H), O₂ has two pairs between the O atoms, N₂ has three pairs between the N atoms.' },
            caption: { vi: 'Chỉ vẽ lớp ngoài cùng. Vùng vàng là chỗ electron dùng chung.', en: 'Only the outer shells are drawn. The yellow zones hold the shared electrons.' } },
          { type: 'check', question: { id: 'c-nh3', type: 'mcq',
            prompt: { vi: 'Nitrogen (2, 5) liên kết với hydrogen tạo ammonia NH₃. Trong phân tử có tất cả bao nhiêu cặp electron dùng chung?', en: 'Nitrogen (2, 5) bonds with hydrogen to make ammonia, NH₃. How many shared electron pairs are in the molecule altogether?' },
            options: [
              { text: { vi: '3 cặp, vì mỗi liên kết N–H là một cặp', en: '3 pairs, one shared pair per N-H bond' }, correct: true, feedback: { vi: 'N có 5 electron nên thiếu 3 và cần 3 cặp. Mỗi H có 1 electron nên thiếu 1 và dùng chung đúng 1 cặp. Ba H thì có ba cặp, và N đếm 5 electron của mình + 3 electron do ba H góp = 8, còn mỗi H đếm 2.', en: 'N has 5 and lacks 3, so it needs 3 pairs; each H has 1 and lacks 1, so it shares exactly 1 pair. Three H atoms, three pairs: N counts its own 5 electrons + 3 given by the three H = 8, each H counts 2.' } },
              { text: { vi: '5 cặp, vì N có 5 electron lớp ngoài', en: '5 pairs, as N has 5 outer electrons' }, feedback: { vi: 'Nếu dùng chung 5 cặp, N sẽ đếm được 5 + 5 = 10, vượt quá 8. Số cặp bằng số electron còn **thiếu**, chứ không phải số electron đang có.', en: 'With 5 shared pairs N would count 5 + 5 = 10, more than 8. The number of pairs equals the electrons MISSING, not the electrons it has.' } },
              { text: { vi: '1 cặp, vì cả phân tử chỉ có một liên kết', en: '1 pair, because the whole molecule is one bond' }, feedback: { vi: 'Mỗi hydrogen cần một cặp của riêng nó để đủ 2. Một cặp chỉ nối được N với một H, hai H còn lại chưa bền.', en: 'Each hydrogen needs a pair of its own to reach 2. One pair joins N to only one H, leaving two H atoms unstable.' } }
            ],
            explain: { vi: 'Số cặp electron một nguyên tử dùng chung = số electron nó còn thiếu để đủ 8 (riêng H thì đủ 2). Ở bài sau, con số này có tên là hoá trị.', en: 'The number of pairs an atom shares = the electrons it lacks to reach 8 (H: 2). In the next lesson this number gets a name: valence.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Liên kết là một cái que nối hai nguyên tử."** Que trong mô hình nhựa chỉ để dễ nhìn. Liên kết thật là **lực hút điện**: hạt nhân hút cặp electron chung (cộng hoá trị), hoặc ion dương hút ion âm (ion).', en: '**"A bond is a little stick joining two atoms."** The stick in plastic models is only a drawing aid. A real bond is an **electrical pull**: nuclei pulling a shared pair (covalent), or a positive ion pulling a negative ion (ionic).' } },
          { type: 'chain', title: { vi: 'Phân tử, đơn chất, hợp chất', en: 'Molecules, elementary substances, compounds' }, items: [
            { svg: picMolecule, alt: { vi: 'Một cốc nước, phóng to thấy một phân tử nước gồm 1 nguyên tử oxygen và 2 nguyên tử hydrogen.', en: 'A glass of water, zoomed in to one water molecule: 1 oxygen atom and 2 hydrogen atoms.' },
              text: { vi: '**Phân tử** là hạt đại diện cho một chất: các nguyên tử liên kết lại, mang đủ tính chất hoá học của chất.', en: 'A **molecule** is the particle that stands for a substance: bonded atoms that carry all its chemical properties.' } },
            { svg: picKinds, alt: { vi: 'Đơn chất (một nguyên tố): H₂, O₂, N₂, Cl₂. Hợp chất (từ hai nguyên tố): H₂O, CO₂, NH₃, NaCl.', en: 'Elementary substances (one element): H₂, O₂, N₂, Cl₂. Compounds (two or more elements): H₂O, CO₂, NH₃, NaCl.' },
              text: { vi: 'Chất tạo từ **một** nguyên tố là **đơn chất**; từ **hai** nguyên tố trở lên là **hợp chất**.', en: 'A substance made of **one** element is an **elementary substance**; made of **two or more**, it is a **compound**.' } },
            { svg: picAtomsOnly, alt: { vi: 'Một khối đồng gồm các nguyên tử Cu xếp sát nhau, và một quả bóng chứa các nguyên tử helium bay riêng lẻ.', en: 'A block of copper made of Cu atoms packed together, and a balloon holding single helium atoms.' },
              text: { vi: 'Với kim loại (Cu, Fe) và khí hiếm (He, Ne), hạt đại diện là từng nguyên tử riêng.', en: 'For metals (Cu, Fe) and noble gases (He, Ne), the particle is a single atom.' } },
            { svg: picMass, alt: { vi: 'Phân tử CO₂: một C nặng 12 amu và hai O, mỗi O 16 amu. Tổng: 44 amu.', en: 'A CO₂ molecule: one C of 12 amu and two O of 16 amu each. Total: 44 amu.' },
              text: { vi: '**Khối lượng phân tử** = tổng khối lượng các nguyên tử, tính bằng amu: CO₂ = 12 + 2 × 16 = 44 amu.', en: '**Molecular mass** = the sum of the atoms\' masses, in amu: CO₂ = 12 + 2 × 16 = 44 amu.' } }
          ] },
          { type: 'callout', kind: 'model', text: { vi: 'Muối rắn **không** gồm các cặp NaCl rời mà là một **mạng tinh thể**: mỗi Na⁺ nằm giữa 6 Cl⁻, và ngược lại. NaCl chỉ cho tỉ lệ 1 : 1 (**đơn vị công thức**); theo quy ước vẫn gọi "phân tử NaCl" (58,5 amu).', en: 'Solid salt is **not** separate NaCl pairs but one **crystal lattice**: each Na⁺ has 6 Cl⁻ around it, and the other way round. NaCl only gives the 1 : 1 ratio (a **formula unit**); by convention we still say "NaCl molecule", 58.5 amu.' } },
          { type: 'figure', svg: figLattice,
            alt: { vi: 'Bên trái: muối ăn rắn là một lưới xen kẽ ion dương nhỏ và ion âm lớn, không có cặp nào tách riêng. Bên phải: nước gồm nhiều phân tử H₂O riêng rẽ nằm rải rác.', en: 'Left: solid salt is a grid of alternating small positive and large negative ions, with no separate pairs. Right: water is many separate H₂O molecules scattered around.' },
            caption: { vi: 'Hình không đúng tỉ lệ; ion Cl⁻ thật sự lớn hơn Na⁺.', en: 'Not to scale; Cl⁻ ions really are bigger than Na⁺ ions.' } },
          { type: 'chain', title: { vi: 'Giải câu đố chảo nóng', en: 'Solving the hot-pan puzzle' }, items: [
            { svg: picSaltHot, alt: { vi: 'Mạng ion của muối và nhiệt kế chỉ khoảng 800 °C: phải nóng tới mức đó muối mới chảy.', en: 'The ion lattice of salt and a thermometer at about 800 °C: salt only melts that hot.' },
              text: { vi: 'Trong muối, mỗi ion bị nhiều ion trái dấu hút chặt. Muốn muối chảy phải phá cả mạng: cần khoảng 800 °C.', en: 'In salt, every ion is gripped by many opposite ions. To melt it you must break the whole lattice: about 800 °C.' } },
            { svg: picSugar, alt: { vi: 'Các phân tử đường: liên kết bên trong mỗi phân tử bền (nét đậm), giữa các phân tử chỉ hút yếu (nét chấm). Nhiệt kế dưới 200 °C, đường đã chảy.', en: 'Sugar molecules: strong bonds inside each one (thick lines), only weak pulls between them (dotted lines). Below 200 °C, sugar already melts.' },
              text: { vi: 'Đường: liên kết cộng hoá trị trong mỗi phân tử rất bền, nhưng các phân tử hút nhau yếu, nên ít nhiệt đã chảy.', en: 'Sugar: the covalent bonds inside each molecule are strong, but molecules pull weakly on each other, so a little heat melts it.' } },
            { svg: picConduct, alt: { vi: 'Hai thanh điện cực nhúng trong nước muối, nối với pin và bóng đèn. Bóng đèn sáng.', en: 'Two rods in salt water, joined to a battery and a bulb. The bulb lights up.' },
              text: { vi: 'Chất ion thường rắn, khó nóng chảy, khó bay hơi. Tan trong nước, dung dịch của chúng dẫn được điện.', en: 'Ionic substances are usually solid, hard to melt and hard to boil. Dissolved in water, they conduct electricity.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Hợp chất cũng là hỗn hợp."** Không. Bột sắt trộn bột lưu huỳnh là hỗn hợp: nam châm vẫn hút sắt ra. Hợp chất là chất mới, nguyên tử liên kết theo tỉ lệ cố định: muối không cháy như sodium, không độc như chlorine.', en: '**"A compound is a kind of mixture."** No. Iron filings stirred with sulfur powder are a mixture: a magnet still pulls the iron out. A compound is a new substance with atoms bonded in a fixed ratio: salt does not burn like sodium and is not poisonous like chlorine.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: { vi: 'Bản đồ: ở giữa là liên kết hoá học. Bốn nhánh: khí hiếm đã đủ 8 electron (neon 2, 8); liên kết ion, sodium cho electron cho chlorine thành Na⁺ và Cl⁻; liên kết cộng hoá trị, hai chlorine dùng chung một cặp electron; phân tử nước có khối lượng bằng tổng, 18 amu.', en: 'Map: chemical bonds in the centre. Four branches: noble gases already have 8 electrons (neon 2, 8); ionic bond, sodium gives an electron to chlorine, making Na⁺ and Cl⁻; covalent bond, two chlorine atoms share one electron pair; a water molecule has mass equal to the sum, 18 amu.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picNoble, alt: { vi: 'Helium, neon, argon: lớp ngoài cùng đã đủ.', en: 'Helium, neon, argon: the outer shell is full.' },
            text: { vi: 'Lớp ngoài đủ 8 electron (hoặc 2) là bền, như ở khí hiếm.', en: 'A full outer shell of 8 (or 2) is stable, as in noble gases.' } },
          { svg: picGive, alt: { vi: 'Sodium trao 1 electron cho chlorine, thành Na⁺ và Cl⁻.', en: 'Sodium gives 1 electron to chlorine, making Na⁺ and Cl⁻.' },
            text: { vi: 'Liên kết ion: kim loại cho, phi kim nhận electron; hai ion hút nhau.', en: 'Ionic bond: a metal gives electrons, a non-metal takes them; the ions attract.' } },
          { svg: picClShare, alt: { vi: 'Hai chlorine dùng chung một cặp electron.', en: 'Two chlorine atoms share one electron pair.' },
            text: { vi: 'Cộng hoá trị: phi kim dùng chung cặp electron, thiếu mấy góp mấy cặp.', en: 'Covalent bond: non-metals share electron pairs, one pair for each missing electron.' } },
          { svg: picCharge, alt: { vi: 'Na⁺: 11 proton, 10 electron. Cl⁻: 17 proton, 18 electron.', en: 'Na⁺: 11 protons, 10 electrons. Cl⁻: 17 protons, 18 electrons.' },
            text: { vi: 'Cho hay nhận electron không đổi số proton: ion vẫn thuộc nguyên tố cũ.', en: 'Giving or taking electrons keeps the proton number: an ion is still the same element.' } },
          { svg: picKpSubst, alt: { vi: 'O₂ là đơn chất, H₂O là hợp chất. Khối lượng phân tử H₂O = 1 + 1 + 16 = 18 amu.', en: 'O₂ is an elementary substance, H₂O is a compound. Molecular mass of H₂O = 1 + 1 + 16 = 18 amu.' },
            text: { vi: 'Đơn chất: một nguyên tố. Hợp chất: từ hai nguyên tố trở lên.', en: 'Elementary substance: one element. Compound: two or more elements.' } },
          { svg: picMelt, alt: { vi: 'Muối (chất ion) chảy ở khoảng 800 °C; đường (gồm phân tử) chảy dưới 200 °C.', en: 'Salt (ionic) melts at about 800 °C; sugar (molecules) melts below 200 °C.' },
            text: { vi: 'Muối (ion) chảy ở khoảng 800 °C; đường (phân tử) chảy dưới 200 °C.', en: 'Salt (ionic) melts at about 800 °C; sugar (molecules) melts below 200 °C.' } }
        ],
        links: [
          { lesson: 'c7-elements', note: { vi: 'Số nhóm A cho biết số electron ngoài cùng, nên biết nguyên tử cho, nhận hay dùng chung mấy electron.', en: 'The group A number gives the outer electrons, so you know how many an atom gives, takes or shares.' } },
          { lesson: 'c7-valence', note: { vi: 'Số cặp dùng chung của mỗi nguyên tử là hoá trị, dùng để lập công thức hoá học.', en: 'The number of shared pairs of an atom is its valence, used to write chemical formulas.' } }
        ]
      },
      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-sort-substances', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi chất vào đúng nhóm.', en: 'Sort each substance into the right group.' },
            buckets: [ { id: 'element', label: { vi: 'Đơn chất (một nguyên tố)', en: 'Elementary substance (one element)' } }, { id: 'compound', label: { vi: 'Hợp chất (từ hai nguyên tố)', en: 'Compound (two or more elements)' } } ],
            items: [
              { text: { vi: 'Lưu huỳnh S', en: 'Sulfur S' }, bucket: 'element', feedback: { vi: 'Chất rắn màu vàng chỉ gồm một nguyên tố là lưu huỳnh (S), nên là đơn chất.', en: 'A yellow solid made of only one element, sulfur (S): an elementary substance.' } },
              { text: { vi: 'Ozone O₃', en: 'Ozone O₃' }, bucket: 'element', feedback: { vi: 'Ba nguyên tử, vẫn chỉ một nguyên tố. Ozone và oxygen là hai đơn chất khác nhau của cùng nguyên tố oxygen.', en: 'Three atoms, still only one element. Ozone and oxygen gas are two different elementary substances of the same element, oxygen.' } },
              { text: { vi: 'Dây đồng Cu', en: 'Copper wire Cu' }, bucket: 'element', feedback: { vi: 'Chỉ có nguyên tố đồng. Với kim loại, hạt đại diện là từng nguyên tử Cu.', en: 'Only the element copper. For a metal, the representative particle is a single Cu atom.' } },
              { text: { vi: 'Đá vôi CaCO₃', en: 'Limestone CaCO₃' }, bucket: 'compound', feedback: { vi: 'Có ba nguyên tố Ca, C và O liên kết với nhau, nên là hợp chất.', en: 'Three elements, Ca, C and O, bonded together: a compound.' } },
              { text: { vi: 'Khí sulfur dioxide SO₂', en: 'Sulfur dioxide gas SO₂' }, bucket: 'compound', feedback: { vi: 'Hai nguyên tố S và O liên kết với nhau, nên là hợp chất. Lưu huỳnh S đứng một mình là đơn chất, gắn thêm O thì thành chất khác.', en: 'Two elements, S and O, bonded together: a compound. Sulfur S on its own is an elementary substance; joined with O it becomes a new substance.' } },
              { text: { vi: 'Khí carbon dioxide CO₂', en: 'Carbon dioxide gas CO₂' }, bucket: 'compound', feedback: { vi: 'Hai nguyên tố C và O, nên là hợp chất.', en: 'Two elements, C and O: a compound.' } }
            ],
            explain: { vi: 'Đếm số loại **nguyên tố** trong công thức chứ không đếm số nguyên tử. Một loại là đơn chất, từ hai loại trở lên là hợp chất.', en: 'Count the kinds of ELEMENTS in the formula, not the atoms: one kind is an elementary substance, two or more is a compound.' } },

          { id: 'p-ion-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Lan nói: "Ion Na⁺ có cấu hình (2, 8) giống hệt neon, vậy sodium đã biến thành neon rồi." Lan sai ở đâu?', en: 'Lan says: "The Na⁺ ion has the arrangement (2, 8), exactly like neon, so sodium has turned into neon." Where is Lan wrong?' },
            options: [
              { text: { vi: 'Na⁺ vẫn có 11 proton, mà proton quyết định nguyên tố nên nó vẫn là sodium', en: 'Na⁺ still has 11 protons, and protons decide the element, so it is still sodium' }, correct: true, feedback: { vi: 'Neon có 10 proton. Na⁺ chỉ giống neon ở cách xếp electron, còn hạt nhân vẫn là của sodium.', en: 'Neon has 10 protons. Na⁺ only copies neon\'s electron arrangement; its nucleus is still sodium\'s.' } },
              { text: { vi: 'Lan đúng, vì Na⁺ có cùng electron với neon nên đã chuyển thành neon', en: 'Lan is right: Na⁺ has the same electrons as neon, so it has turned into neon' }, feedback: { vi: 'Ở bài Nguyên tố, con đã học rằng nguyên tố được định nghĩa bằng số **proton**. Electron có thể cho đi hay nhận thêm, còn proton trong hạt nhân thì không đổi khi liên kết.', en: 'In the Elements lesson, an element is defined by its PROTON number. Electrons can be given or taken; the protons in the nucleus do not change in bonding.' } },
              { text: { vi: 'Lan sai vì Na⁺ có 12 electron chứ không phải 10, nên nó không hề giống neon được', en: 'Lan is wrong because Na⁺ has 12 electrons, not 10, so it cannot be like neon at all' }, feedback: { vi: 'Na⁺ mang điện dương vì **mất** một electron, nên có 11 − 1 = 10 electron. Nhận thêm electron thì sẽ thành ion âm.', en: 'Na⁺ is positive because it LOST an electron: 11 − 1 = 10 electrons. Gaining electrons would make a negative ion.' } },
              { text: { vi: 'Lan sai vì Na⁺ là ion nên không còn lớp electron nào để so với neon', en: 'Lan is wrong because Na⁺ is an ion and has no electron shells left to compare' }, feedback: { vi: 'Ion vẫn có các lớp electron; chỉ là số electron khác số proton. Na⁺ còn hai lớp (2, 8).', en: 'Ions still have electron shells; only the electron count differs from the proton count. Na⁺ keeps two shells (2, 8).' } }
            ],
            explain: { vi: 'Cho hoặc nhận electron chỉ biến nguyên tử thành ion của chính nguyên tố đó. Muốn đổi nguyên tố phải đổi số proton, và điều đó không xảy ra trong phản ứng hoá học.', en: 'Giving or taking electrons only turns an atom into an ion of the same element. Changing the element would need a change in protons, which never happens in chemical reactions.' } },

          { id: 'p-na2o', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu thay chlorine bằng oxygen (2, 6) để ghép với sodium (2, 8, 1), thì cần mấy nguyên tử sodium cho mỗi nguyên tử oxygen?', en: 'If chlorine is replaced by oxygen (2, 6) and joined with sodium (2, 8, 1), how many sodium atoms are needed for each oxygen atom?' },
            options: [
              { text: { vi: '2 nguyên tử Na, vì mỗi Na chỉ nhường 1 electron mà O cần 2 electron', en: '2 Na atoms, because each Na gives 1 electron while O needs 2 electrons' }, correct: true, feedback: { vi: 'Hai Na⁺ và một O²⁻: tổng điện tích (+1) + (+1) + (−2) = 0. Công thức Na₂O.', en: 'Two Na⁺ and one O²⁻: total charge (+1) + (+1) + (−2) = 0. Formula Na₂O.' } },
              { text: { vi: '1 nguyên tử Na, vì ở muối ăn NaCl cũng cứ 1 Na đi với 1 nguyên tử khác', en: '1 Na atom, just like NaCl pairs one Na with one atom' }, feedback: { vi: 'Với một Na, oxygen chỉ nhận được 1 electron và dừng ở (2, 7), chưa bền. Chlorine thiếu 1 còn oxygen thiếu 2, nên tỉ lệ phải khác.', en: 'With one Na, oxygen gets only 1 electron and stops at (2, 7), not stable. Chlorine lacks 1 but oxygen lacks 2: the ratio must differ.' } },
              { text: { vi: '1 nguyên tử Na, vì Na có thể cho liền 2 electron để O đủ 8 ngay', en: '1 Na atom, because Na can give 2 electrons at once so O reaches 8 right away' }, feedback: { vi: 'Sodium chỉ có 1 electron lớp ngoài. Cho thêm electron thứ hai sẽ phá lớp (2, 8) đang bền của nó.', en: 'Sodium has only 1 outer electron. Giving a second one would break its stable (2, 8) shell.' } }
            ],
            explain: { vi: 'Số nguyên tử ghép với nhau phụ thuộc vào số electron mỗi bên cho hoặc cần, sao cho tổng điện tích bằng 0.', en: 'How many atoms join is set by the electrons each side gives or needs, so that the total charge is zero.' } },

          { id: 'c7-mol-whatif-o2-o3', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Phân tử khí oxygen ta hít thở gồm 2 nguyên tử oxygen (O₂). Nếu ghép 3 nguyên tử oxygen thành phân tử O₃ (ozone), O₃ và O₂ có phải cùng một chất không?', en: 'An oxygen molecule we breathe has 2 oxygen atoms (O₂). If 3 oxygen atoms join to form O₃ (ozone), are O₃ and O₂ the same substance?' },
            figure: { svg: picO2O3,
              alt: { vi: 'Hình minh hoạ so sánh phân tử O₂ gồm 2 nguyên tử oxygen đỏ và phân tử O₃ gồm 3 nguyên tử oxygen đỏ, là hai đơn chất khác nhau.', en: 'Diagram comparing an O₂ molecule (2 red oxygen atoms) and an O₃ molecule (3 red oxygen atoms) as two distinct substances.' } },
            options: [
              { text: { vi: 'Không, đều là đơn chất oxygen nhưng khác số nguyên tử', en: 'No, both are simple oxygen, but atom counts differ' }, correct: true, feedback: { vi: 'Số nguyên tử mỗi phân tử đổi (2 thành 3) làm cấu tạo và tính chất đổi hẳn: O₂ duy trì sự thở, còn O₃ nồng độ cao gây hại hô hấp.', en: 'Changing the atom count (2 to 3) creates a different molecule with different properties: we breathe O₂, while concentrated O₃ harms lungs.' } },
              { text: { vi: 'Có, vì cả hai đều chỉ chứa duy nhất nguyên tố oxygen', en: 'Yes, both contain only the element oxygen' }, feedback: { vi: 'Cùng một nguyên tố chỉ có nghĩa cả hai đều là đơn chất. Muốn là cùng một chất, phân tử phải giống nhau cả loại lẫn số lượng nguyên tử.', en: 'Sharing one element only means both are simple substances. Being the same substance requires identical atom types and counts.' } },
              { text: { vi: 'Không, vì O₃ đã biến thành hợp chất do có tới 3 nguyên tử', en: 'No, because O₃ is now a compound with three oxygen atoms' }, feedback: { vi: 'Hợp chất phải tạo từ ít nhất 2 nguyên tố khác nhau. O₃ chỉ gồm nguyên tố oxygen nên vẫn là đơn chất, nhưng là chất khác O₂.', en: 'A compound needs at least 2 different elements. O₃ contains only oxygen, so it is still a simple substance, just different from O₂.' } }
            ],
            explain: { vi: 'O₂ (32 amu) và O₃ (48 amu) đều là đơn chất tạo từ oxygen, nhưng khác số nguyên tử trong mỗi phân tử nên là hai chất khác nhau.', en: 'O₂ (32 amu) and O₃ (48 amu) are both simple substances of oxygen, yet different atom counts per molecule make them different substances.' } },

          { id: 'p-fluorine', type: 'mcq', kind: 'connect',
            prompt: { vi: 'Fluorine (F) ở nhóm VIIA, chu kì 2 của bảng tuần hoàn. Hai nguyên tử F liên kết thành F₂. Giữa chúng có mấy cặp electron dùng chung?', en: 'Fluorine (F) is in group VIIA, period 2 of the periodic table. Two F atoms bond to make F₂. How many shared electron pairs are between them?' },
            options: [
              { text: { vi: '1 cặp dùng chung vì F thiếu 1 e', en: '1 shared pair, since each F needs 1 e' }, correct: true, feedback: { vi: 'Nhóm VIIA có 7 electron lớp ngoài, thiếu 1. Mỗi F góp 1 electron thành một cặp, và mỗi bên đếm 7 + 1 = 8. Giống hệt Cl₂, vì F và Cl cùng nhóm.', en: 'Group VIIA: 7 outer electrons, 1 short. Each F puts in 1 electron to make one pair, each counting 7 + 1 = 8. Just like Cl₂, because F and Cl are in the same group.' } },
              { text: { vi: '2 cặp, vì F ở chu kì 2', en: '2 pairs, because F is in period 2' }, feedback: { vi: 'Số chu kì cho biết số **lớp** electron, không phải số electron lớp ngoài. Số cặp dùng chung phụ thuộc số electron còn thiếu, đọc từ số **nhóm**.', en: 'The period number gives the number of electron SHELLS, not the outer electrons. The pairs depend on how many electrons are missing, read from the GROUP number.' } },
              { text: { vi: '7 cặp, vì F có 7 electron lớp ngoài', en: '7 pairs, because F has 7 outer electrons' }, feedback: { vi: 'Nếu dùng chung 7 cặp, mỗi F sẽ đếm 7 + 7 = 14, quá xa con số 8. Chỉ cần bù đúng số electron còn thiếu.', en: 'If each F shared 7 pairs, it would count 7 + 7 = 14, far past 8. Only share enough to make up the missing electrons.' } }
            ],
            explain: { vi: 'Số nhóm A cho biết số electron lớp ngoài cùng. Với phi kim nhóm VA, VIA, VIIA ghép đôi với nguyên tử cùng loại, số cặp dùng chung là 8 trừ số đó (F, Cl: 8 − 7 = 1). Cùng nhóm thì liên kết giống nhau.', en: 'Group A gives the outer-electron count. For non-metals of groups VA, VIA and VIIA pairing with their own kind, 8 minus that number is the number of shared pairs (F, Cl: 8 − 7 = 1). Same group, same bonding pattern.' } },

          { id: 'p-bond-type', type: 'classify', kind: 'predict',
            prompt: { vi: 'Đoán kiểu liên kết trong mỗi chất. Gợi ý: hãy xem có kim loại không. Ở cấp này mẹo đó đúng, nhưng không đúng tuyệt đối với mọi chất.', en: 'Predict the bond type in each substance (hint: is there a metal? At this level the tip works, but it is not true for every substance).' },
            buckets: [ { id: 'ionic', label: { vi: 'Liên kết ion', en: 'Ionic' } }, { id: 'cov', label: { vi: 'Liên kết cộng hoá trị', en: 'Covalent' } } ],
            items: [
              { text: { vi: 'KCl (potassium chloride)', en: 'KCl (potassium chloride)' }, bucket: 'ionic', feedback: { vi: 'K là kim loại nhóm IA, Cl là phi kim. K cho 1 electron để tạo K⁺ và Cl⁻.', en: 'K is a group IA metal and Cl a non-metal: K gives 1 electron, making K⁺ and Cl⁻.' } },
              { text: { vi: 'CaO (calcium oxide, vôi sống)', en: 'CaO (calcium oxide, quicklime)' }, bucket: 'ionic', feedback: { vi: 'Ca là kim loại nhóm IIA, cho O 2 electron, giống MgO.', en: 'Ca is a group IIA metal that gives O 2 electrons, just like MgO.' } },
              { text: { vi: 'HCl (hydrogen chloride)', en: 'HCl (hydrogen chloride)' }, bucket: 'cov', feedback: { vi: 'H và Cl đều là phi kim nên dùng chung 1 cặp. Nhớ: hydrogen ở nhóm IA nhưng là phi kim.', en: 'H and Cl are both non-metals, so they share 1 pair. Remember: hydrogen sits in group IA but is a non-metal.' } },
              { text: { vi: 'CH₄ (methane, thành phần chính của biogas)', en: 'CH₄ (methane, the main gas in biogas)' }, bucket: 'cov', feedback: { vi: 'C và H đều là phi kim. C dùng chung 4 cặp, mỗi cặp với một H.', en: 'C and H are both non-metals: C shares 4 pairs, one with each H.' } },
              { text: { vi: 'Cl₂ (khí chlorine)', en: 'Cl₂ (chlorine gas)' }, bucket: 'cov', feedback: { vi: 'Hai nguyên tử giống hệt nhau thì không bên nào cho bên nào, nên dùng chung 1 cặp.', en: 'Two identical atoms: neither gives to the other, so they share 1 pair.' } },
              { text: { vi: 'MgCl₂ (magnesium chloride)', en: 'MgCl₂ (magnesium chloride)' }, bucket: 'ionic', feedback: { vi: 'Mg cho 2 electron, mỗi Cl nhận 1, nên có một Mg²⁺ và hai Cl⁻.', en: 'Mg gives 2 electrons, each Cl takes 1: one Mg²⁺ and two Cl⁻.' } }
            ],
            explain: { vi: 'Ở cấp này: kim loại + phi kim thường là liên kết ion; phi kim + phi kim là liên kết cộng hoá trị.', en: 'At this level: metal + non-metal is usually ionic; non-metal + non-metal is covalent.' } },

          { id: 'p-mass', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Khí ammonia NH₃ có mùi khai. Tính khối lượng phân tử của NH₃ (N = 14, H = 1).', en: 'Ammonia gas, NH₃, has a sharp smell. Work out the molecular mass of NH₃ (N = 14, H = 1).' },
            answer: 17, tolerance: 0, unit: { vi: 'amu', en: 'amu' },
            commonErrors: [
              { value: 15, feedback: { vi: 'Con mới tính một nguyên tử H (14 + 1 = 15). Chỉ số 3 nghĩa là có ba nguyên tử H.', en: '15 = 14 + 1: you counted only one H atom. The subscript 3 means three H atoms.' } },
              { value: 45, feedback: { vi: 'Con đã tính (14 + 1) × 3 = 45. Chỉ số 3 chỉ áp dụng cho H đứng ngay trước nó, không nhân cả N.', en: '45 = (14 + 1) × 3: the subscript 3 belongs only to the H right before it, not to N.' } }
            ],
            wrongFeedback: { vi: 'Đếm từng nguyên tử: một N và ba H, rồi cộng khối lượng của tất cả.', en: 'Count each atom: one N and three H, then add all their masses.' },
            explain: { vi: 'NH₃ = 14 + 3 × 1 = 17 amu. Chỉ số chỉ đi với kí hiệu đứng ngay trước nó.', en: 'NH₃ = 14 + 3 × 1 = 17 amu. A subscript belongs only to the symbol right before it.' } },

          { id: 'p-conduct', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Nước muối dẫn được điện, còn nước đường thì gần như không. Giải thích nào đúng?', en: 'Salt water conducts electricity, but sugar water hardly does. Which explanation is right?' },
            options: [
              { text: { vi: 'Muối tan ra ion Na⁺, Cl⁻ mang điện, di chuyển được; đường tan vẫn là phân tử trung hoà', en: 'Salt dissolves into charged Na⁺ and Cl⁻ ions that can move; sugar dissolves but stays neutral molecules' }, correct: true, feedback: { vi: 'Dòng điện cần hạt mang điện chuyển động. Trong nước muối có ion; trong nước đường chỉ có phân tử trung hoà.', en: 'An electric current needs moving charged particles. Salt water has ions; sugar water only has neutral molecules.' } },
              { text: { vi: 'Vì đường không tan trong nước nên chẳng có gì chạy qua, còn muối tan hết và dẫn điện', en: 'Because sugar does not dissolve in water so nothing can carry current, while salt dissolves fully and conducts' }, feedback: { vi: 'Đường tan rất tốt trong nước (con thấy đường tan trong trà), nhưng tan ra vẫn là các phân tử trung hoà, không có ion nào để dẫn điện.', en: 'Sugar dissolves very well in water (you see it in tea), but it stays as neutral molecules; there are no ions to carry current.' } },
              { text: { vi: 'Vì muối là kim loại nên dẫn điện, còn đường không phải kim loại nên không dẫn', en: 'Because salt is a metal so it conducts, while sugar is not a metal so it does not' }, feedback: { vi: 'Muối ăn không phải kim loại. Nó là hợp chất của kim loại sodium với phi kim chlorine. Kim loại dẫn điện nhờ electron tự do; nước muối dẫn điện nhờ các ion chuyển động.', en: 'Table salt is not a metal: it is a compound of the metal sodium and the non-metal chlorine. Metals conduct through free electrons; salt water conducts through moving ions.' } },
              { text: { vi: 'Vì hạt muối nặng hơn hạt đường nên chúng mang theo được nhiều điện hơn khi chuyển động', en: 'Because salt particles are heavier than sugar ones, so they carry more charge as they move' }, feedback: { vi: 'Khối lượng không quyết định việc dẫn điện. Một phân tử đường còn nặng hơn một cặp Na⁺ và Cl⁻ nhiều, vậy mà không dẫn điện.', en: 'Mass does not decide conduction. A sugar molecule is much heavier than one Na⁺ and Cl⁻ pair, yet it does not conduct.' } }
            ],
            explain: { vi: 'Chất ion tan trong nước cho các ion tự do, nên dung dịch dẫn điện. Đây là một cách phân biệt chất ion với chất cộng hoá trị như đường.', en: 'An ionic substance dissolved in water gives free ions, so the solution conducts. This is one way to tell ionic substances from covalent ones like sugar.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Kiểu liên kết quyết định chất cư xử thế nào ngoài đời, như có bay hơi không, có dẫn điện không, có phản ứng không.', en: 'The kind of bonding decides how a substance behaves in real life: whether it evaporates, conducts electricity or reacts.' },
        questions: [
          { id: 'a-salt-field', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Ở ruộng muối, diêm dân dẫn nước biển vào ô ruộng rồi phơi nắng nhiều ngày. Nước biến mất, muối ở lại. Vì sao?', en: 'In salt fields, workers let seawater into shallow pans and leave it in the sun for days. The water disappears and the salt stays. Why?' },
            options: [
              { text: { vi: 'Phân tử nước hút nhau yếu nên bay hơi dễ; các ion muối hút nhau rất mạnh nên ở lại', en: 'Water molecules attract weakly and evaporate easily; salt ions attract strongly and stay behind' }, correct: true, feedback: { vi: 'Nắng đủ để tách các phân tử nước khỏi nhau, nhưng còn xa mới phá được mạng ion của muối.', en: 'Sunshine is enough to separate water molecules, but nowhere near enough to break salt\'s ion lattice.' } },
              { text: { vi: 'Muối nặng hơn nên chìm xuống đáy ruộng, còn nước nhẹ hơn nên bay lên trước và biến mất', en: 'Salt is heavier so it sinks to the bottom of the pan, and water is lighter so it rises first and vanishes' }, feedback: { vi: 'Muối đang tan đều trong nước chứ không chìm. Điều quyết định là lực giữ các hạt lại với nhau.', en: 'The salt is dissolved evenly, not sunk. What matters is the force holding the particles together.' } },
              { text: { vi: 'Chất rắn như muối không bao giờ bay hơi, còn chất lỏng thì lúc nào cũng bay hơi', en: 'A solid like salt never evaporates, while a liquid always does' }, feedback: { vi: 'Chất rắn cũng bay hơi được. Viên băng phiến cất trong tủ áo nhỏ dần theo thời gian. Muối ở lại vì lực giữ các ion trong muối rất mạnh, nắng không phá nổi.', en: 'Solids can evaporate too: a mothball in a wardrobe shrinks over time. Salt stays because the force holding its ions together is very strong; sunshine cannot break it.' } }
            ],
            explain: { vi: 'Nước bay hơi dần, dung dịch ngày càng đậm, tới lúc không hoà tan nổi nữa thì muối kết tinh thành hạt. Chất có các phân tử hút nhau yếu thì dễ bay hơi; chất ion thì khó bay hơi. Làm muối bằng nắng dựa đúng vào điểm khác nhau này.', en: 'Water evaporates, the solution gets more and more concentrated, and once it can hold no more salt the salt crystallises into grains. Substances whose molecules pull weakly evaporate easily; ionic substances hardly do. Sun-dried salt relies on exactly this difference.' } },

          { id: 'a-wet-hands', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Vì sao không được chạm vào ổ điện, công tắc khi tay ướt mồ hôi hoặc nước?', en: 'Why must you never touch sockets or switches with hands wet from sweat or water?' },
            options: [
              { text: { vi: 'Nước trên tay hoà tan muối thành ion dẫn điện tốt, dòng điện dễ truyền qua người', en: 'Water on hands dissolves salt into ions, conducting well so current passes through the body' }, correct: true, feedback: { vi: 'Mồ hôi chứa muối ăn và các muối khác. Lớp nước có ion trên da làm dòng điện đi vào cơ thể dễ hơn nhiều.', en: 'Sweat contains table salt and other salts. A layer of ion-rich water on the skin lets current into the body much more easily.' } },
              { text: { vi: 'Nước làm tay trơn nên dễ trượt vào ổ điện, ngoài ra nước không gây hại gì thêm', en: 'Water makes hands slippery so they slip into the socket; apart from that, the water does no harm' }, feedback: { vi: 'Trơn tay là một nguy cơ, nhưng nguy hiểm chính là do nước có ion nên dẫn điện.', en: 'Slipping is one risk, but the main danger is that ion-rich water conducts.' } },
              { text: { vi: 'Không nguy hiểm, vì nước là chất cộng hoá trị mà chất cộng hoá trị thì không dẫn điện', en: 'No danger, because water is covalent and covalent substances do not conduct electricity' }, feedback: { vi: 'Nước thật tinh khiết dẫn điện rất kém, nhưng nước ngoài đời (nước máy, mồ hôi) luôn có muối hoà tan, nên dẫn điện. Đừng bao giờ thử.', en: 'Truly pure water conducts very poorly, but real water (tap water, sweat) always has dissolved salts, so it conducts. Never test this.' } }
            ],
            explain: { vi: 'Dung dịch có ion thì dẫn điện. Nước quanh ta luôn có ion, nên tay ướt và điện là một cặp nguy hiểm.', en: 'Solutions with ions conduct. Everyday water always contains ions, so wet hands and electricity are a dangerous pair.' } },

          { id: 'a-bulb', type: 'mcq', kind: 'connect',
            prompt: { vi: 'Bóng đèn sợi đốt kiểu cũ có sợi kim loại nóng sáng tới hơn 2000 °C. Bên trong bóng người ta bơm khí argon chứ không để không khí. Vì sao?', en: 'Old filament bulbs have a metal filament glowing above 2000 °C. The bulb is filled with argon gas rather than air. Why?' },
            options: [
              { text: { vi: 'Argon là khí hiếm nên không phản ứng với sợi nóng; oxygen trong không khí sẽ làm sợi cháy đứt', en: 'Argon is a noble gas and does not react with the hot filament; oxygen in air would burn it through' }, correct: true, feedback: { vi: 'Đúng như tính chất con thấy ở neon trên bàn ghép, khí hiếm không cho, không nhận, không dùng chung electron.', en: 'The same behaviour you saw with neon on the bench: noble gases neither give, take nor share electrons.' } },
              { text: { vi: 'Argon giúp bóng sáng hơn vì khí argon bị sợi nóng đốt lên rồi tự phát sáng, cộng thêm vào ánh sáng của sợi', en: 'Argon makes the bulb brighter: the argon is heated by the filament and glows, adding to the filament\'s light' }, feedback: { vi: 'Ánh sáng đến từ sợi kim loại nóng. Argon chỉ là lớp khí "trơ" bảo vệ sợi đốt.', en: 'The light comes from the hot metal filament. The argon is only an unreactive gas that protects it.' } },
              { text: { vi: 'Argon bám và liên kết với sợi kim loại thành một lớp bảo vệ, nhờ vậy sợi bền hơn nhiều', en: 'Argon bonds to the metal filament as a protective layer, which makes the filament much stronger' }, feedback: { vi: 'Argon gần như không liên kết với chất nào, chính vì lớp ngoài cùng của nó đã bền. Đó là lí do nó được chọn.', en: 'Argon hardly bonds to anything, precisely because its outer shell is already stable. That is why it was chosen.' } }
            ],
            explain: { vi: 'Khí hiếm được dùng ở nơi cần một chất khí không phản ứng: bóng đèn, hàn kim loại, bóng bay bơm helium.', en: 'Noble gases are used wherever an unreactive gas is needed: light bulbs, welding, helium balloons.' } },

          { id: 'a-gas-label', type: 'multi', kind: 'real-world',
            prompt: { vi: 'Bình gas nấu ăn chứa chủ yếu propane C₃H₈ và butane C₄H₁₀. Những nhận xét nào **đúng**?', en: 'Cooking-gas cylinders contain mainly propane, C₃H₈, and butane, C₄H₁₀. Which statements are TRUE?' },
            options: [
              { text: { vi: 'Cả hai đều là hợp chất', en: 'Both are compounds' }, correct: true, feedback: { vi: 'Mỗi chất gồm hai nguyên tố C và H.', en: 'Each is made of two elements, C and H.' } },
              { text: { vi: 'Liên kết trong chúng là liên kết cộng hoá trị', en: 'Their bonds are covalent' }, correct: true, feedback: { vi: 'C và H đều là phi kim nên dùng chung electron.', en: 'C and H are both non-metals, so they share electrons.' } },
              { text: { vi: 'Khối lượng phân tử của propane là 44 amu', en: 'The molecular mass of propane is 44 amu' }, correct: true, feedback: { vi: '3 × 12 + 8 × 1 = 36 + 8 = 44 amu.', en: '3 × 12 + 8 × 1 = 36 + 8 = 44 amu.' } },
              { text: { vi: 'Chúng là đơn chất vì chỉ chứa C và H', en: 'They are elementary substances because they contain only C and H' }, feedback: { vi: 'C và H là **hai** nguyên tố khác nhau, nên đây là hợp chất. Đơn chất chỉ có một nguyên tố.', en: 'C and H are TWO different elements, so these are compounds. An elementary substance has only one element.' } },
              { text: { vi: 'Chúng có liên kết ion nên rất khó bay hơi', en: 'They have ionic bonds, so they barely evaporate' }, feedback: { vi: 'Không có kim loại nào, nên không có ion. Gas bay hơi rất dễ, vì thế rò gas rất nguy hiểm.', en: 'There is no metal, so no ions. Cooking gas evaporates very easily, which is why gas leaks are dangerous.' } }
            ],
            explain: { vi: 'Khi đọc công thức, con hãy đếm số nguyên tố (đơn chất hay hợp chất), xem có kim loại không (ion hay cộng hoá trị), rồi cộng khối lượng nguyên tử (ra khối lượng phân tử).', en: 'Read the formula: count the elements (elementary substance or compound), check for a metal (ionic or covalent), add the atomic masses (molecular mass).' } },
          { id: 'c7-mol-apply-ch4-co2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Khí methane (CH₄, trong biogas) dễ cháy để đun nấu, còn khí carbon dioxide (CO₂) dùng để dập lửa. Cả hai đều chứa nguyên tố carbon, vì sao tính chất trái ngược hẳn?', en: 'Methane (CH₄, in biogas) burns for cooking, while carbon dioxide (CO₂) puts out fires. Both contain carbon, so why are their properties opposite?' },
            figure: { svg: picCH4CO2,
              alt: { vi: 'Hình minh hoạ so sánh phân tử methane CH₄ (1 C, 4 H, 16 amu, dễ cháy) và phân tử CO₂ (1 C, 2 O, 44 amu, dùng dập lửa).', en: 'Diagram comparing methane CH₄ (1 C, 4 H, 16 amu, flammable) with CO₂ (1 C, 2 O, 44 amu, puts out fires).' } },
            options: [
              { text: { vi: 'Carbon liên kết với nguyên tố khác (H khác O) nên khác chất', en: 'Carbon bonds with different elements (H vs O), making two substances' }, correct: true, feedback: { vi: 'Phân tử CH₄ gồm 1 C + 4 H (16 amu), còn CO₂ gồm 1 C + 2 O (44 amu). Thành phần phân tử khác hẳn nên tính chất hoá học khác hẳn.', en: 'CH₄ has 1 C + 4 H (16 amu) while CO₂ has 1 C + 2 O (44 amu). Different molecular compositions give completely different properties.' } },
              { text: { vi: 'Vì CH₄ là hợp chất còn CO₂ là đơn chất của riêng nguyên tố oxygen', en: 'Because CH₄ is a compound while CO₂ is an elementary substance of oxygen' }, feedback: { vi: 'Cả CH₄ (gồm C và H) lẫn CO₂ (gồm C và O) đều tạo từ 2 nguyên tố nên cả hai đều là hợp chất.', en: 'Both CH₄ (C and H) and CO₂ (C and O) contain 2 elements, so both are compounds.' } },
              { text: { vi: 'Vì phân tử CH₄ nhẹ hơn nên khí nhẹ hơn lúc nào cũng cháy', en: 'Because CH₄ is lighter, and any lighter gas can always burn' }, feedback: { vi: 'CH₄ (16 amu) nhẹ hơn CO₂ (44 amu), nhưng khả năng cháy phụ thuộc cấu tạo phân tử, không phải cứ nhẹ là cháy (helium rất nhẹ nhưng không cháy).', en: 'CH₄ (16 amu) is lighter than CO₂ (44 amu), yet flammability depends on molecular structure, not mass (helium is very light and never burns).' } }
            ],
            explain: { vi: 'Cùng chứa carbon nhưng CH₄ (1 C + 4 H, 16 amu) và CO₂ (1 C + 2 O, 44 amu) có thành phần phân tử khác nhau nên tính chất hoàn toàn khác.', en: 'Both contain carbon, yet CH₄ (1 C + 4 H, 16 amu) and CO₂ (1 C + 2 O, 44 amu) have different molecular makeups and completely different properties.' } }
        ],
        mission: { vi: 'Con pha một cốc nước muối đậm và một cốc nước đường đậm. Nhỏ vài giọt mỗi loại lên hai cái đĩa, để chỗ nắng hoặc qua đêm cho khô. Rồi dùng kính lúp so sánh. Muối thường để lại những hạt tinh thể nhỏ có mặt phẳng và góc vuông vức. Đường có thể để lại lớp dính hoặc hạt, tuỳ độ đậm, độ ẩm và thời gian để khô. Con thử nghĩ xem hình khối vuông của hạt muối gợi ý gì về mạng ion bên trong?', en: 'Make a cup of strong salt water and a cup of strong sugar water. Put a few drops of each on two plates and leave them in the sun or overnight to dry. Compare with a magnifying glass: salt usually leaves tiny crystals with flat faces and square corners; sugar may leave a sticky film or grains, depending on how strong the solution is, the humidity and the drying time. Think: what does the cube shape of salt grains suggest about the ion lattice inside?' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'noble', front: { vi: 'Vì sao khí hiếm như neon hầu như không liên kết với nguyên tử nào?', en: 'Why do noble gases such as neon hardly bond with anything?' },
            back: { vi: 'Lớp ngoài cùng của chúng đã đủ 8 electron (helium: 2), một cách sắp xếp rất bền. Không cần cho, nhận hay dùng chung.', en: 'Their outer shell already has 8 electrons (helium: 2), a very stable arrangement. They need to give, take or share nothing.' } },
          { id: 'ionic', front: { vi: 'Liên kết ion trong muối ăn hình thành như thế nào?', en: 'How does the ionic bond in table salt form?' },
            back: { vi: 'Na cho Cl một electron, thành Na⁺ (giống Ne) và Cl⁻ (giống Ar). Hai ion trái dấu hút nhau.', en: 'Na gives Cl one electron: Na⁺ (like Ne) and Cl⁻ (like Ar). The opposite ions attract.' } },
          { id: 'covalent', front: { vi: 'Liên kết cộng hoá trị là gì? Cho một ví dụ.', en: 'What is a covalent bond? Give an example.' },
            back: { vi: 'Hai phi kim mỗi bên góp electron thành cặp dùng chung, cặp được tính cho cả hai. Ví dụ H₂O: O dùng chung 1 cặp với mỗi H.', en: 'Two non-metals each put electrons into shared pairs that count for both. Example H₂O: O shares 1 pair with each H.' } },
          { id: 'n2-pairs', front: { vi: 'Trong N₂ có mấy cặp electron dùng chung? Vì sao?', en: 'How many shared pairs are in N₂? Why?' },
            back: { vi: 'Ba cặp. Mỗi N có 5 electron lớp ngoài nên thiếu 3. Dùng chung 3 cặp thì mỗi bên đếm 5 + 3 = 8.', en: 'Three pairs. Each N has 5 outer electrons and lacks 3; sharing 3 pairs lets each count 5 + 3 = 8.' } },
          { id: 'crystal', front: { vi: 'Câu sau đúng hay sai: "Muối ăn rắn gồm nhiều phân tử NaCl rời nhau."', en: 'True or false: "Solid salt is made of many separate NaCl molecules."' },
            back: { vi: 'Sai. Muối rắn là một mạng ion Na⁺ và Cl⁻ xen kẽ. NaCl chỉ cho biết tỉ lệ 1 : 1, còn "phân tử NaCl" là cách gọi quy ước.', en: 'False. Solid salt is one lattice of alternating Na⁺ and Cl⁻ ions. NaCl only gives the 1 : 1 ratio; "NaCl molecule" is a convention.' },
            figure: { svg: figLattice, alt: { vi: 'Mạng ion của muối ăn so với các phân tử nước riêng rẽ.', en: 'The ion lattice of salt compared with separate water molecules.' } } },
          { id: 'ion-element', front: { vi: 'Ion Na⁺ còn là nguyên tố sodium không? Vì sao?', en: 'Is the Na⁺ ion still the element sodium? Why?' },
            back: { vi: 'Còn. Nó vẫn có 11 proton và chỉ mất một electron. Số proton quyết định nguyên tố.', en: 'Yes. It still has 11 protons; it only lost an electron. The proton number decides the element.' } },
          { id: 'melting', front: { vi: 'Vì sao muối ăn khó nóng chảy hơn đường rất nhiều?', en: 'Why is salt so much harder to melt than sugar?' },
            back: { vi: 'Muốn muối chảy phải phá mạng ion hút nhau mạnh. Đường chảy chỉ cần tách các phân tử vốn hút nhau yếu. Đun tiếp cho ngả nâu là caramel hoá, tức là đường biến đổi thành chất mới.', en: 'Melting salt means breaking a lattice of strongly attracting ions. Melting sugar only separates molecules that pull weakly; heating on until it browns is caramelisation, a change into new substances.' } },
          { id: 'element-compound', front: { vi: 'O₂ và O₃ là đơn chất hay hợp chất? Còn CO₂?', en: 'Are O₂ and O₃ elementary substances or compounds? And CO₂?' },
            back: { vi: 'O₂ và O₃ là đơn chất (chỉ nguyên tố O). CO₂ là hợp chất (hai nguyên tố C và O).', en: 'O₂ and O₃ are elementary substances (only O). CO₂ is a compound (two elements, C and O).' } },
          { id: 'to-valence', front: { vi: 'Ở bài sau, số cặp electron một nguyên tử dùng chung sẽ được gọi là gì? Ví dụ trong H₂O thì thế nào?', en: 'What will "the number of pairs an atom shares" be called in the next lesson? Example in H₂O?' },
            back: { vi: 'Hoá trị. Trong H₂O, mỗi H dùng chung 1 cặp (hoá trị I), O dùng chung 2 cặp (hoá trị II).', en: 'Valence. In H₂O each H shares 1 pair (valence I) and O shares 2 pairs (valence II).' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("c7-molecules", {
 "hook": {
  "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><path d=\"M40,126 L160,126 L148,146 L52,146 Z\" fill=\"#475569\"/><ellipse cx=\"100\" cy=\"122\" rx=\"34\" ry=\"12\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><circle cx=\"100\" cy=\"64\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"100\" y=\"72\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"182\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#b45309\">Đường cát</text><text class=\"en\" x=\"100\" y=\"201\" text-anchor=\"middle\" font-size=\"14\" fill=\"#b45309\">Sugar</text></g><path d=\"M240,126 L360,126 L348,146 L252,146 Z\" fill=\"#475569\"/><ellipse cx=\"300\" cy=\"122\" rx=\"34\" ry=\"12\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><circle cx=\"300\" cy=\"64\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"300\" y=\"72\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"182\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Muối ăn</text><text class=\"en\" x=\"300\" y=\"201\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Table salt</text></g></svg>",
  "alt": {
   "vi": "Hai chảo trên bếp nóng: trái 1 thìa đường trắng, phải 1 thìa muối trắng đều gắn dấu hỏi.",
   "en": "Two heated pans: left with white sugar, right with white table salt, both marked ?."
  }
 },
 "figures": {
  "p-mass": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"76\" r=\"28\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"2.5\"/><text x=\"200\" y=\"84\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ffffff\">N</text><circle cx=\"128\" cy=\"126\" r=\"18\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"128\" y=\"133\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">H</text><circle cx=\"200\" cy=\"138\" r=\"18\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"200\" y=\"145\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">H</text><circle cx=\"272\" cy=\"126\" r=\"18\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"272\" y=\"133\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">H</text><text x=\"72\" y=\"62\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">N = 14</text><text x=\"328\" y=\"62\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">H = 1</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">KLPT NH₃ = ? amu</text><text class=\"en\" x=\"200\" y=\"203\" text-anchor=\"middle\" font-size=\"14\" fill=\"#c2410c\">Mass of NH₃ = ? amu</text></g></svg>",
   "alt": {
    "vi": "Phân tử NH3 gồm 1 cầu N (14) và 3 cầu H (1), dưới ghi KLPT = ? amu.",
    "en": "NH3 molecule of 1 blue N (14) and 3 white H (1) spheres asking molecular mass ? amu."
   }
  },
  "p-conduct": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><circle cx=\"100\" cy=\"48\" r=\"20\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2.5\"/><text x=\"100\" y=\"56\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><rect x=\"52\" y=\"96\" width=\"96\" height=\"66\" rx=\"8\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"100\" y=\"136\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Na⁺  Cl⁻</text><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Nước muối</text><text class=\"en\" x=\"100\" y=\"207\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Salt water</text></g><circle cx=\"300\" cy=\"48\" r=\"20\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2.5\"/><text x=\"300\" y=\"56\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><rect x=\"252\" y=\"96\" width=\"96\" height=\"66\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">Nước đường</text><text class=\"en\" x=\"300\" y=\"207\" text-anchor=\"middle\" font-size=\"14\" fill=\"#92400e\">Sugar water</text></g></svg>",
   "alt": {
    "vi": "Hai cốc nối mạch bóng đèn: trái nước muối có ion Na+, Cl−, phải nước đường kèm dấu hỏi.",
    "en": "Two bulb circuits: left salt water with free Na+, Cl− ions; right sugar water, both bulbs marked ?."
   }
  },
  "a-wet-hands": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"252\" y=\"54\" width=\"84\" height=\"114\" rx=\"10\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2.5\"/><rect x=\"282\" y=\"94\" width=\"24\" height=\"34\" rx=\"3\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"2\"/><ellipse cx=\"114\" cy=\"116\" rx=\"46\" ry=\"26\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"132\" cy=\"108\" r=\"4\" fill=\"#38bdf8\"/><circle cx=\"144\" cy=\"122\" r=\"4\" fill=\"#38bdf8\"/><polygon points=\"196,36 226,86 166,86\" fill=\"#fef08a\" stroke=\"#dc2626\" stroke-width=\"3\"/><text x=\"196\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">!</text><g class=\"bi-svg\"><text class=\"vi\" x=\"114\" y=\"178\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Tay ướt mồ hôi</text><text class=\"en\" x=\"114\" y=\"197\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Wet sweaty hand</text></g></svg>",
   "alt": {
    "vi": "Bàn tay ướt mồ hôi đưa gần công tắc điện có biểu tượng cảnh báo đỏ và dấu hỏi.",
    "en": "Sweaty wet hand near an electric wall switch with a red warning triangle and ?."
   }
  }
 },
 "cards": {
  "ionic": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"64\" width=\"88\" height=\"88\" rx=\"12\" fill=\"#f3e8ff\" stroke=\"#7c3aed\" stroke-width=\"2.5\"/><text x=\"64\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#5b21b6\">NaCl</text><rect x=\"128\" y=\"24\" width=\"252\" height=\"48\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"128\" y=\"86\" width=\"252\" height=\"48\" rx=\"10\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><rect x=\"128\" y=\"148\" width=\"252\" height=\"48\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"254\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Rắn ở nhiệt độ thường</text><text class=\"en\" x=\"254\" y=\"65\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Solid at room temp</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"254\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#991b1b\">Nóng chảy rất cao</text><text class=\"en\" x=\"254\" y=\"127\" text-anchor=\"middle\" font-size=\"14\" fill=\"#991b1b\">High melting point</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"254\" y=\"170\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Dung dịch dẫn điện</text><text class=\"en\" x=\"254\" y=\"189\" text-anchor=\"middle\" font-size=\"14\" fill=\"#166534\">Solution conducts</text></g></svg>",
   "alt": {
    "vi": "Tinh thể NaCl kèm 3 đặc điểm chất ion: thể rắn, nóng chảy cao, dung dịch dẫn điện.",
    "en": "NaCl crystal with three ionic traits: solid at room temp, high melting point, solution conducts."
   }
  },
  "covalent": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"64\" width=\"88\" height=\"88\" rx=\"12\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><text x=\"64\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">H₂O</text><rect x=\"128\" y=\"24\" width=\"252\" height=\"48\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"128\" y=\"86\" width=\"252\" height=\"48\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><rect x=\"128\" y=\"148\" width=\"252\" height=\"48\" rx=\"10\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"254\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Rắn, lỏng hoặc khí</text><text class=\"en\" x=\"254\" y=\"65\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Solid, liquid, or gas</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"254\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">Nóng chảy thấp hơn</text><text class=\"en\" x=\"254\" y=\"127\" text-anchor=\"middle\" font-size=\"14\" fill=\"#92400e\">Lower melting point</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"254\" y=\"170\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#334155\">Thường không dẫn điện</text><text class=\"en\" x=\"254\" y=\"189\" text-anchor=\"middle\" font-size=\"14\" fill=\"#334155\">Usually non-conductor</text></g></svg>",
   "alt": {
    "vi": "Phân tử H2O, CO2 kèm 3 đặc điểm chất cộng hoá trị: 3 thể, nóng chảy thấp, không dẫn điện.",
    "en": "H2O and CO2 with three covalent traits: solid/liquid/gas, lower melting point, usually non-conducting."
   }
  },
  "element-compound": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"24\" width=\"178\" height=\"172\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><rect x=\"208\" y=\"24\" width=\"178\" height=\"172\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"103\" y=\"56\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Đơn chất (1 NT)</text><text class=\"en\" x=\"103\" y=\"74\" text-anchor=\"middle\" font-size=\"13\" fill=\"#166534\">Simple substance<tspan x=\"103\" dy=\"16\">(1 element)</tspan></text></g><text x=\"103\" y=\"148\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#166534\">O₂, Fe</text><g class=\"bi-svg\"><text class=\"vi\" x=\"297\" y=\"56\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Hợp chất (≥2 NT)</text><text class=\"en\" x=\"297\" y=\"74\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e40af\">Compound<tspan x=\"297\" dy=\"16\">(≥ 2 elements)</tspan></text></g><text x=\"297\" y=\"148\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e40af\">H₂O, NaCl</text></svg>",
   "alt": {
    "vi": "Trái: đơn chất gồm 1 nguyên tố (O2, Fe); phải: hợp chất từ 2 nguyên tố trở lên (H2O, NaCl).",
    "en": "Left: elements of 1 kind (O2, Fe); right: compounds of 2+ elements (H2O, NaCl)."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "real-world",
  "prompt": {
   "vi": "Trên bếp, mẹ rắc đường cát vào chảo nóng thì đường chảy lỏng rất nhanh thành nước hàng, còn muối ăn rắc vào chảo nóng y hệt vẫn giữ nguyên hạt rắn. Vì sao có sự khác nhau đó?",
   "en": "On a hot pan, sugar melts quickly into caramel while table salt stays solid grains on an identical hot pan. Why do they behave so differently?"
  },
  "points": [
   {
    "vi": "Muối ăn (NaCl) là chất ion, các ion Na⁺ và Cl⁻ hút nhau rất mạnh trong mạng tinh thể.",
    "en": "Table salt (NaCl) is an ionic substance with very strong attraction between Na⁺ and Cl⁻ ions."
   },
   {
    "vi": "Đường là chất cộng hoá trị, lực hút giữa các phân tử yếu hơn nhiều liên kết ion.",
    "en": "Sugar is a covalent substance; attractions between sugar molecules are much weaker than ionic bonds."
   },
   {
    "vi": "Vì vậy muối có nhiệt độ nóng chảy rất cao (khó chảy trên bếp), còn đường dễ nóng chảy hơn.",
    "en": "Therefore salt has a very high melting point, whereas sugar melts easily on a stove."
   }
  ],
  "model": {
   "vi": "Muối ăn là chất ion nên lực hút tĩnh điện giữa các ion Na⁺ và Cl⁻ rất mạnh, làm nhiệt độ nóng chảy rất cao (hơn 800°C), lửa bếp thường không làm muối chảy lỏng được. Còn đường là chất cộng hoá trị có nhiệt độ nóng chảy thấp hơn nhiều nên nhanh chóng chảy lỏng.",
   "en": "Table salt is ionic with very strong attraction between Na⁺ and Cl⁻ ions, giving it a very high melting point (over 800°C) that a stove cannot reach. Sugar is covalent with a much lower melting point, so it melts quickly."
  },
  "explain": {
   "vi": "Chất ion thường có nhiệt độ nóng chảy cao hơn hẳn chất cộng hoá trị do lực hút giữa các ion rất mạnh.",
   "en": "Ionic substances usually have much higher melting points than covalent substances due to strong ionic attraction."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><path d=\"M36,126 L164,126 L152,146 L48,146 Z\" fill=\"#475569\"/><ellipse cx=\"100\" cy=\"122\" rx=\"46\" ry=\"12\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"182\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">Đường chảy lỏng</text><text class=\"en\" x=\"100\" y=\"201\" text-anchor=\"middle\" font-size=\"14\" fill=\"#92400e\">Melted sugar</text></g><path d=\"M236,126 L364,126 L352,146 L248,146 Z\" fill=\"#475569\"/><rect x=\"272\" y=\"106\" width=\"16\" height=\"16\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1.5\"/><rect x=\"292\" y=\"102\" width=\"16\" height=\"20\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1.5\"/><rect x=\"312\" y=\"108\" width=\"16\" height=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"182\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Muối vẫn rắn</text><text class=\"en\" x=\"300\" y=\"201\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Still solid salt</text></g></svg>",
   "alt": {
    "vi": "Trái: chảo đường chảy lỏng màu nâu vàng; phải: chảo muối vẫn là hạt trắng rắn chắc.",
    "en": "Left: pan of melted amber liquid sugar; right: pan of solid white salt crystals."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("c7-molecules", [
 {
  "q": "a-salt-field",
  "img": "vietnam-salt-field",
  "h": 225,
  "alt": {
   "vi": "Một ruộng muối ven biển đầy nắng ở Việt Nam với các ô nước biển nông hình chữ nhật phản chiếu trời xanh và những đống muối trắng nhỏ hình chóp dọc bờ.",
   "en": "A sunny coastal salt field in Vietnam with shallow rectangular seawater ponds reflecting the blue sky and small white conical mounds of sea salt along the edges."
  }
 },
 {
  "q": "a-bulb",
  "img": "incandescent-light-bulb",
  "h": 225,
  "alt": {
   "vi": "Một bóng đèn sợi đốt thuỷ tinh trong suốt đang phát sáng ấm, nhìn rõ sợi kim loại mảnh xoắn sáng bên trong, gắn trên đui sứ đặt trên bàn gỗ.",
   "en": "A clear glass incandescent light bulb glowing warmly with its bright coiled metal filament visible inside, mounted in a porcelain socket on a wooden table."
  }
 },
 {
  "q": "a-gas-label",
  "img": "cooking-gas-cylinder",
  "h": 225,
  "alt": {
   "vi": "Một bình gas nấu ăn bằng kim loại màu xanh dương nhạt đứng thẳng cạnh chiếc bếp gas inox sạch sẽ trên nền gạch trong căn bếp sáng.",
   "en": "A smooth light blue metal cooking gas cylinder standing beside a clean stainless steel gas stove on a tiled floor in a bright kitchen."
  }
 },
 {
  "at": "steps.apply.questions.a-own.figure",
  "img": "sugar-vs-salt-pans",
  "h": 225,
  "alt": {
   "vi": "Hai chiếc chảo đen nhỏ đặt cạnh nhau trên bếp: chảo bên trái có đường đã chảy lỏng màu nâu vàng, chảo bên phải vẫn là hạt muối trắng khô rắn.",
   "en": "Two small black frying pans side by side on a stove, with melted golden brown liquid sugar in the left pan and dry white solid table salt in the right pan."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
