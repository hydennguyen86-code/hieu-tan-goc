/* [Opus-D] c7-valence - Valence and chemical formulas (Science 7, lesson 7).
 * All explanations, questions and figures are original (no textbook text or pictures).
 * Builds on c7-molecules: valence = number of shared electron pairs.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#16a34a', RED = '#dc2626';
  var ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI'];

  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function polar(cx, cy, r, deg) { var a = deg * Math.PI / 180; return { x: cx + r * Math.cos(a), y: cy - r * Math.sin(a) }; }
  /** Static "hands" drawing: x atoms of A (valence vA) on top, y atoms of B (valence vB) below, hands joined in order. */
  function handsSvg(symA, vA, x, symB, vB, y, x0, w, yA, yB, groups) {
    var out = '', tA = [], tB = [], R = 24;
    function tips(cx, cy, v, down, list) {
      var fan = v === 1 ? 0 : Math.min(130, 40 * (v - 1));
      for (var k = 0; k < v; k++) {
        var ang = (down ? 270 : 90) + (v === 1 ? 0 : (-fan / 2 + fan * k / (v - 1))) * (down ? -1 : 1);
        list.push({ b: polar(cx, cy, R, ang), t: polar(cx, cy, R + 22, ang) });
      }
    }
    function atom(cx, cy, sym, v, fill, stroke, down) {
      return '<circle cx="' + cx.toFixed(1) + '" cy="' + cy + '" r="' + R + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="18" font-weight="800" fill="' + INK + '">' + sym + '</text>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (down ? cy - R - 8 : cy + R + 20) + '" text-anchor="middle" font-size="18" font-weight="800" fill="#475569">' + ROMAN[v] + '</text>';
    }
    var atoms = '';
    for (var i = 0; i < x; i++) { var ax = x0 + w * (i + 0.5) / x; tips(ax, yA, vA, true, tA); atoms += atom(ax, yA, symA, vA, '#ccfbf1', '#0f766e', true); }
    for (var j = 0; j < y; j++) { var bx = x0 + w * (j + 0.5) / y; tips(bx, yB, vB, false, tB); atoms += atom(bx, yB, symB, vB, '#fee2e2', '#b91c1c', false); }
    tA.sort(function (p, q) { return p.t.x - q.t.x; }); tB.sort(function (p, q) { return p.t.x - q.t.x; });
    tA.concat(tB).forEach(function (p) { out += '<line x1="' + p.b.x.toFixed(1) + '" y1="' + p.b.y.toFixed(1) + '" x2="' + p.t.x.toFixed(1) + '" y2="' + p.t.y.toFixed(1) + '" stroke="#334155" stroke-width="4" stroke-linecap="round"/>'; });
    for (var k = 0; k < Math.min(tA.length, tB.length); k++) {
      var col = groups ? groups[k] : GREEN;
      out += '<line x1="' + tA[k].t.x.toFixed(1) + '" y1="' + tA[k].t.y.toFixed(1) + '" x2="' + tB[k].t.x.toFixed(1) + '" y2="' + tB[k].t.y.toFixed(1) + '" stroke="' + col + '" stroke-width="3.5" stroke-linecap="round"/>';
    }
    return out + atoms;
  }

  /* Figure 1 (why): Al2O3 - 6 hands meet 6 hands */
  var figAl = '<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="720" height="300" fill="#f8fafc"/>' +
    handsSvg('Al', 3, 2, 'O', 2, 3, 40, 420, 74, 214) +
    T(590, 70, '2 Al × III (6 tay)', '2 Al × III (6 hands)', { size: 18, weight: 800, fill: '#0f766e' }) +
    T(590, 150, '=', '=', { size: 26, weight: 800, fill: INK }) +
    T(590, 210, '3 O × II (6 tay)', '3 O × II (6 hands)', { size: 18, weight: 800, fill: '#b91c1c' }) +
    T(590, 268, 'Al₂O₃: đủ tay nối', 'Al2O3: no free hand', { size: 18, weight: 800, fill: GREEN }) +
    '</svg>';

  /* Figure 2 (practice): 2 S + 6 O is just two SO3 units */
  var figTwo = '<svg viewBox="0 0 720 296" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="720" height="296" fill="#f8fafc"/>' +
    '<rect x="30" y="18" width="320" height="230" rx="16" fill="none" stroke="#7c3aed" stroke-width="2.5" stroke-dasharray="7 6"/>' +
    '<rect x="370" y="18" width="320" height="230" rx="16" fill="none" stroke="#7c3aed" stroke-width="2.5" stroke-dasharray="7 6"/>' +
    handsSvg('S', 6, 1, 'O', 2, 3, 60, 260, 78, 196) + handsSvg('S', 6, 1, 'O', 2, 3, 400, 260, 78, 196) +
    T(360, 272, 'Hai nhóm giống hệt nhau, mỗi nhóm 1 S và 3 O', 'Two identical units, each 1 S and 3 O', { size: 18, weight: 700, fill: '#5b21b6' }) +
    '</svg>';

  /* ---- Picture kit: small cards for the why chains, key points and the summary map ---- */
  var TEAL = '#0f766e', BRED = '#b91c1c', PURPLE = '#7c3aed', ORANGE = '#c2410c', BLUE = '#2563eb';
  function r1(v) { return Math.round(v * 10) / 10; }
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  /** One-line label (same in both languages: symbols, formulas, numbers) */
  function L(x, y, s, fill, size) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="middle" font-size="' + (size || 18) + '" font-weight="800" fill="' + (fill || INK) + '">' + s + '</text>'; }
  function seg(x1, y1, x2, y2, col, sw, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + col + '" stroke-width="' + (sw || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  var STY = { H: ['#e0f2fe', '#0369a1'], O: ['#fee2e2', BRED], A: ['#ccfbf1', TEAL] };
  function atomC(cx, cy, sym, r, kind, fs) {
    var c = STY[kind || (sym === 'O' ? 'O' : sym === 'H' ? 'H' : 'A')]; fs = fs || Math.max(18, Math.round(r * 0.8));
    return '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r + '" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="3"/>' + L(cx, cy + fs * 0.35, sym, INK, fs);
  }
  /** A free hand: a short arm with a round "hand" at its end, pointing at angle deg (maths convention, y up) */
  function hand(cx, cy, r, deg, col) {
    var a = polar(cx, cy, r, deg), b = polar(cx, cy, r + 20, deg);
    return seg(a.x, a.y, b.x, b.y, col, 4) + '<circle cx="' + r1(b.x) + '" cy="' + r1(b.y) + '" r="5" fill="' + col + '"/>';
  }
  /** n handshakes (parallel green lines) between atom centres p and q; drawn before the atoms */
  function bond(p, q, n, col) {
    var dx = q.x - p.x, dy = q.y - p.y, len = Math.sqrt(dx * dx + dy * dy), nx = -dy / len, ny = dx / len, s = '';
    for (var k = 0; k < (n || 1); k++) { var f = (k - ((n || 1) - 1) / 2) * 9; s += seg(p.x + nx * f, p.y + ny * f, q.x + nx * f, q.y + ny * f, col || GREEN, 4); }
    return s;
  }
  function tick(x, y, col) { return '<path d="M' + (x - 11) + ',' + y + ' l8,9 l15,-18" fill="none" stroke="' + (col || GREEN) + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, col) { return seg(x - 9, y - 9, x + 9, y + 9, col || RED, 5) + seg(x + 9, y - 9, x - 9, y + 9, col || RED, 5); }
  function arrow(x1, y1, x2, y2, col) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 11;
    return seg(x1, y1, x2, y2, col || MUTED, 4) + '<path d="M' + r1(x2) + ',' + r1(y2) + ' L' + r1(x2 - h * Math.cos(a - 0.45)) + ',' + r1(y2 - h * Math.sin(a - 0.45)) + ' L' + r1(x2 - h * Math.cos(a + 0.45)) + ',' + r1(y2 - h * Math.sin(a + 0.45)) + ' z" fill="' + (col || MUTED) + '"/>';
  }
  /** Outer shell with electron dots (filled) and dashed empty places (missing), then an arrow to the atom with its hands */
  function shellCard(sym, kind, slots, filled, needVi, needEn, hands, roman) {
    var s = '<circle cx="100" cy="100" r="46" fill="none" stroke="#94a3b8" stroke-width="2"/>' + atomC(100, 100, sym, 20, kind);
    slots.forEach(function (deg, i) {
      var p = polar(100, 100, 46, deg);
      s += i < filled ? '<circle cx="' + r1(p.x) + '" cy="' + r1(p.y) + '" r="6" fill="' + BLUE + '"/>' :
        '<circle cx="' + r1(p.x) + '" cy="' + r1(p.y) + '" r="7" fill="#fff" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="3 3"/>';
    });
    s += T(100, 180, needVi, needEn, { size: 18, weight: 800, fill: INK });
    s += arrow(165, 100, 220, 100);
    hands.forEach(function (deg) { s += hand(290, 100, 26, deg, GREEN); });
    s += atomC(290, 100, sym, 26, kind);
    s += T(295, 180, 'hoá trị ' + roman, 'valence ' + roman, { size: 20, weight: 800, fill: TEAL });
    return pic(s);
  }

  /* chain 1: where valence comes from */
  var picH = shellCard('H', 'H', [180, 0], 1, '1 electron, thiếu 1', '1 electron, needs 1', [0], 'I');
  var picO = shellCard('O', 'O', [90, 135, 180, 225, 270, 0, 45, 315], 6, '6 electron, thiếu 2', '6 electrons, needs 2', [45, -45], 'II');
  var picNC = (function () {
    var s = '', N = { x: 100, y: 100 }, C = { x: 300, y: 100 };
    [90, 210, 330].forEach(function (d) { var h = polar(N.x, N.y, 62, d); s += bond(N, h) + atomC(h.x, h.y, 'H', 17); });
    [90, 0, 180, 270].forEach(function (d) { var h = polar(C.x, C.y, 58, d); s += bond(C, h) + atomC(h.x, h.y, 'H', 17); });
    s += atomC(N.x, N.y, 'N', 24) + atomC(C.x, C.y, 'C', 24);
    s += T(100, 212, 'NH₃: N là III', 'NH₃: N is III', { size: 18, weight: 800, fill: TEAL }) + T(300, 212, 'CH₄: C là IV', 'CH₄: C is IV', { size: 18, weight: 800, fill: TEAL });
    return pic(s, 240);
  })();
  var picPairs = (function () {
    var O = { x: 200, y: 92 }, H1 = { x: 100, y: 152 }, H2 = { x: 300, y: 152 }, s = '';
    [H1, H2].forEach(function (h) {
      s += seg(O.x, O.y, h.x, h.y, '#94a3b8', 3);
      var m = { x: (O.x + h.x) / 2, y: (O.y + h.y) / 2 };
      s += '<circle cx="' + r1(m.x) + '" cy="' + r1(m.y) + '" r="15" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
        '<circle cx="' + r1(m.x - 5) + '" cy="' + r1(m.y) + '" r="4" fill="' + BLUE + '"/><circle cx="' + r1(m.x + 5) + '" cy="' + r1(m.y) + '" r="4" fill="' + BLUE + '"/>';
    });
    s += atomC(O.x, O.y, 'O', 24) + atomC(H1.x, H1.y, 'H', 20) + atomC(H2.x, H2.y, 'H', 20);
    s += T(200, 34, 'O: 2 cặp chung → II', 'O: 2 shared pairs → II', { size: 18, weight: 800, fill: TEAL });
    s += T(100, 204, 'H: 1 cặp → I', 'H: 1 pair → I', { size: 18, weight: 800, fill: TEAL });
    s += T(300, 204, '1 cặp = 1 tay', '1 pair = 1 hand', { size: 18, weight: 800, fill: GREEN });
    return pic(s, 235);
  })();
  var picRef = (function () {
    var s = T(200, 32, 'Mốc: H là I, O là II', 'Reference: H is I, O is II', { size: 18, weight: 800, fill: PURPLE });
    var O = { x: 100, y: 108 }, Ha = { x: 50, y: 148 }, Hb = { x: 150, y: 148 };
    s += bond(O, Ha) + bond(O, Hb) + atomC(O.x, O.y, 'O', 22) + atomC(Ha.x, Ha.y, 'H', 17) + atomC(Hb.x, Hb.y, 'H', 17);
    var C = { x: 300, y: 115 }, O1 = { x: 238, y: 115 }, O2 = { x: 362, y: 115 };
    s += bond(C, O1, 2) + bond(C, O2, 2) + atomC(C.x, C.y, 'C', 22) + atomC(O1.x, O1.y, 'O', 20) + atomC(O2.x, O2.y, 'O', 20);
    s += T(100, 196, 'O nối 2 H → II', 'O joins 2 H → II', { size: 18, weight: 800, fill: TEAL });
    s += T(300, 196, 'C: 2 O × 2 → IV', 'C: 2 O × 2 → IV', { size: 18, weight: 800, fill: TEAL });
    return pic(s, 230);
  })();

  /* chain 2: the valence rule */
  var picNoFree = (function () {
    var s = L(90, 42, 'HO', RED, 24) + cross(135, 34) + L(290, 42, 'H₂O', GREEN, 24) + tick(342, 34);
    var O = { x: 125, y: 112 }, H = { x: 60, y: 112 };
    s += bond(O, H) + hand(O.x, O.y, 24, -50, RED) + atomC(O.x, O.y, 'O', 24) + atomC(H.x, H.y, 'H', 18);
    var O2 = { x: 300, y: 98 }, Ha = { x: 248, y: 145 }, Hb = { x: 352, y: 145 };
    s += bond(O2, Ha) + bond(O2, Hb) + atomC(O2.x, O2.y, 'O', 24) + atomC(Ha.x, Ha.y, 'H', 18) + atomC(Hb.x, Hb.y, 'H', 18);
    s += T(95, 192, 'thừa 1 tay', '1 free hand', { size: 18, weight: 800, fill: RED }) + T(300, 192, 'vừa khít', 'fits exactly', { size: 18, weight: 800, fill: GREEN });
    return pic(s);
  })();
  var picTotals = pic(handsSvg('H', 1, 2, 'O', 2, 1, 20, 200, 60, 165) +
    L(300, 58, 'a × x', TEAL, 22) + T(300, 90, '2 × I = 2 tay', '2 × I = 2 hands', { size: 18, weight: 800, fill: INK }) +
    L(300, 160, 'b × y', BRED, 22) + T(300, 192, '1 × II = 2 tay', '1 × II = 2 hands', { size: 18, weight: 800, fill: INK }), 230);
  function balance(cx, top, half, la, lb, sc) {
    sc = sc || 1;
    var s = seg(cx - half, top, cx + half, top, INK, 5) + '<path d="M' + cx + ',' + (top + 2) + ' L' + (cx - 20 * sc) + ',' + (top + 40 * sc) + ' L' + (cx + 20 * sc) + ',' + (top + 40 * sc) + ' z" fill="' + INK + '"/>';
    [[cx - half, la, TEAL], [cx + half, lb, BRED]].forEach(function (p) {
      var x = p[0], py = top + 60 * sc, w = 48 * sc;
      s += seg(x, top, x - w, py, '#64748b', 2.5) + seg(x, top, x + w, py, '#64748b', 2.5) +
        '<path d="M' + (x - w - 6) + ',' + py + ' Q' + x + ',' + (py + 34 * sc) + ' ' + (x + w + 6) + ',' + py + ' z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5"/>' +
        L(x, py - 8 * sc, p[1], p[2], Math.max(18, Math.round(22 * sc)));
    });
    return s;
  }
  var picBalance = pic(balance(200, 62, 120, 'a × x', 'b × y') + L(200, 150, '=', INK, 40) +
    T(80, 182, 'tay của A', 'hands of A', { size: 18, weight: 800, fill: TEAL }) + T(320, 182, 'tay của B', 'hands of B', { size: 18, weight: 800, fill: BRED }));
  var picMeet6 = (function () {
    var X = function (v) { return 100 + 36 * v; }, s = '';
    function line(y, step, col, sym, rom, n) {
      var o = seg(X(0) - 6, y, X(6) + 16, y, INK, 3);
      for (var v = 0; v <= 6; v++) o += seg(X(v), y - 6, X(v), y + 6, INK, 2.5) + L(X(v), y + 24, String(v), MUTED, 18);
      for (var k = 0; k < 6; k += step) o += '<path d="M' + X(k) + ',' + (y - 4) + ' Q' + r1((X(k) + X(k + step)) / 2) + ',' + (y - 44) + ' ' + X(k + step) + ',' + (y - 4) + '" fill="none" stroke="' + col + '" stroke-width="3.5"/>';
      return o + L(48, y - 4, sym, col, 22) + L(48, y + 18, rom, col, 18) + L(364, y + 6, n, col, 20);
    }
    s += line(76, 3, TEAL, 'Al', 'III', '2 Al') + line(162, 2, BRED, 'O', 'II', '3 O');
    s += seg(X(6), 108, X(6), 156, GREEN, 3, '6 5') + '<circle cx="' + X(6) + '" cy="76" r="7" fill="' + GREEN + '"/><circle cx="' + X(6) + '" cy="162" r="7" fill="' + GREEN + '"/>';
    s += L(200, 222, '→ Al₂O₃', GREEN, 24);
    return pic(s, 240);
  })();
  function oco(cx, cy) {
    var C = { x: cx, y: cy }, O1 = { x: cx - 58, y: cy }, O2 = { x: cx + 58, y: cy };
    return bond(C, O1, 2) + bond(C, O2, 2) + atomC(C.x, C.y, 'C', 20) + atomC(O1.x, O1.y, 'O', 19) + atomC(O2.x, O2.y, 'O', 19);
  }
  var picCO2 = (function () {
    var s = '';
    [62, 128].forEach(function (y) {
      s += '<rect x="128" y="' + (y - 29) + '" width="204" height="58" rx="12" fill="none" stroke="' + PURPLE + '" stroke-width="2.5" stroke-dasharray="7 5"/>' + oco(230, y) + L(368, y + 6, 'CO₂', PURPLE, 18);
    });
    s += L(62, 102, 'C₂O₄', RED, 22) + seg(28, 95, 96, 95, RED, 3);
    s += T(200, 198, 'tối giản: CO₂', 'simplest: CO₂', { size: 20, weight: 800, fill: GREEN });
    return pic(s, 235);
  })();

  /* key points */
  var picFormula = pic(L(150, 108, 'H', INK, 64) + L(190, 124, '2', ORANGE, 38) + L(244, 108, 'O', INK, 64) +
    arrow(186, 134, 140, 158, ORANGE) + arrow(248, 124, 290, 158, MUTED) +
    T(112, 186, '2 nguyên tử H', '2 H atoms', { size: 18, weight: 800, fill: ORANGE }) +
    T(300, 186, 'chỉ số 1 không viết', 'a 1 is not written', { size: 18, weight: 800, fill: MUTED }));
  var picFe = pic(L(100, 30, 'FeO', INK, 22) + L(290, 30, 'Fe₂O₃', INK, 22) +
    handsSvg('Fe', 2, 1, 'O', 2, 1, 30, 140, 84, 200) + handsSvg('Fe', 3, 2, 'O', 2, 3, 190, 200, 84, 200) +
    seg(180, 50, 180, 240, '#cbd5e1', 2), 262);
  var picPercent = (function () {
    var x0 = 50, W = 300, wc = r1(W * 12 / 44), s = L(200, 34, 'CO₂ = 12 + 2 × 16 = 44 amu', INK, 19);
    s += atomC(150, 76, 'C', 17) + atomC(200, 76, 'O', 17) + atomC(250, 76, 'O', 17);
    s += '<rect x="' + x0 + '" y="112" width="' + wc + '" height="44" fill="#ccfbf1" stroke="' + TEAL + '" stroke-width="2.5"/>' +
      '<rect x="' + (x0 + wc) + '" y="112" width="' + r1(W - wc) + '" height="44" fill="#fee2e2" stroke="' + BRED + '" stroke-width="2.5"/>' +
      L(x0 + wc / 2, 141, 'C 12', TEAL, 18) + L(x0 + wc + (W - wc) / 2, 141, 'O 32', BRED, 18);
    s += T(x0 + wc / 2, 184, '27,3%', '27.3%', { size: 20, weight: 800, fill: TEAL }) + T(x0 + wc + (W - wc) / 2, 184, '72,7%', '72.7%', { size: 20, weight: 800, fill: BRED });
    return pic(s, 230);
  })();

  /* Summary map: valence in the middle, five branches, each a small drawing and a short label */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 760 560" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="560" fill="#f8fafc"/>';
    function cell(x, y, w, h, stroke, vi, en) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' +
        T(x + w / 2, y + h - 30, vi, en, { size: 18, weight: 800, fill: stroke });
    }
    s += '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M380,106 L380,120"/><path d="M270,200 L250,150"/><path d="M490,200 L510,150"/>' +
      '<path d="M300,320 L250,370"/><path d="M460,320 L510,370"/><path d="M380,320 L380,370"/></g>';
    /* top: from the last lesson */
    s += '<rect x="270" y="8" width="220" height="98" rx="16" fill="#fff" stroke="' + MUTED + '" stroke-width="2.5"/>' +
      T(380, 34, '1 cặp electron chung', '1 shared electron pair', { size: 18, weight: 800, fill: INK }) + T(380, 76, '= 1 cái tay', '= 1 hand', { size: 18, weight: 800, fill: GREEN });
    /* centre */
    s += '<rect x="270" y="120" width="220" height="200" rx="20" fill="#ccfbf1" stroke="#0d9488" stroke-width="4"/>' +
      T(380, 156, 'HOÁ TRỊ', 'VALENCE', { size: 26, weight: 800, fill: '#134e4a' }) + T(380, 210, '= số tay', '= number of hands', { size: 19, weight: 800, fill: INK }) +
      hand(380, 270, 22, 30, GREEN) + hand(380, 270, 22, 150, GREEN) + atomC(380, 270, 'O', 22) + L(430, 300, 'II', TEAL, 20);
    /* top left: references */
    s += cell(10, 10, 240, 200, '#0369a1', 'H là I, O là II', 'H is I, O is II') +
      hand(80, 80, 22, 0, GREEN) + atomC(80, 80, 'H', 22) + L(80, 135, 'I', TEAL, 22) +
      hand(180, 80, 22, 45, GREEN) + hand(180, 80, 22, -45, GREEN) + atomC(180, 80, 'O', 22) + L(180, 135, 'II', TEAL, 22);
    /* top right: rule */
    s += cell(510, 10, 240, 200, '#b45309', 'Không tay nào thừa', 'No free hand') +
      balance(630, 44, 70, 'a × x', 'b × y', 0.75) + L(630, 132, '=', INK, 30);
    /* bottom left: valences to formula */
    s += cell(10, 350, 240, 200, '#0f766e', 'Hoá trị → công thức', 'Valences → formula') +
      L(130, 384, 'Al(III) + O(II)', INK, 18) + L(130, 414, '2 Al(III) ↔ 3 O(II)', TEAL, 18) + L(130, 448, '→ Al₂O₃', GREEN, 24) +
      T(130, 476, 'CO₂, không C₂O₄', 'CO₂, not C₂O₄', { size: 18, weight: 800, fill: RED });
    /* bottom right: formula to valence */
    s += cell(510, 350, 240, 200, '#7c3aed', 'Công thức → hoá trị', 'Formula → valence') +
      L(630, 392, 'Fe₂O₃', INK, 24) + T(630, 428, 'O: 3 × II (6 tay)', 'O: 3 × II (6 hands)', { size: 18, weight: 800, fill: BRED }) +
      L(630, 482, 'Fe: 6 ÷ 2 = III', TEAL, 19);
    /* bottom middle: percentage by mass */
    var wc = r1(180 * 12 / 44);
    s += cell(270, 370, 220, 180, '#475569', '% theo khối lượng', '% by mass') +
      L(380, 402, 'CO₂ = 44 amu', INK, 18) +
      '<rect x="290" y="416" width="' + wc + '" height="30" fill="#ccfbf1" stroke="' + TEAL + '" stroke-width="2"/>' +
      '<rect x="' + (290 + wc) + '" y="416" width="' + r1(180 - wc) + '" height="30" fill="#fee2e2" stroke="' + BRED + '" stroke-width="2"/>' +
      L(290 + wc / 2, 437, 'C', TEAL, 18) + L(290 + wc + (180 - wc) / 2, 437, 'O', BRED, 18) +
      T(290 + wc / 2, 470, '27,3%', '27.3%', { size: 18, weight: 800, fill: TEAL }) + T(290 + wc + (180 - wc) / 2, 470, '72,7%', '72.7%', { size: 18, weight: 800, fill: BRED });
    return s + '</svg>';
  })();


  /* Added 11/12/2026 (Tự soạn: own "valence hooks" idea; words and pictures our own) */
  var figCaToNa = (function () {
    var Ca = { x: 70, y: 62 }, Cl1 = { x: 170, y: 34 }, Cl2 = { x: 170, y: 90 }, s = '';
    s += bond(Ca, Cl1) + bond(Ca, Cl2) + atomC(Ca.x, Ca.y, 'Ca', 24, 'A', 18) + atomC(Cl1.x, Cl1.y, 'Cl', 20, 'O', 18) + atomC(Cl2.x, Cl2.y, 'Cl', 20, 'O', 18);
    s += L(300, 70, 'CaCl₂', PURPLE, 26) + seg(20, 122, 380, 122, '#cbd5e1', 2, '6 5');
    s += hand(70, 170, 24, 0, TEAL) + atomC(70, 170, 'Na', 24, 'A', 18);
    s += hand(200, 170, 20, 180, BRED) + atomC(200, 170, 'Cl', 20, 'O', 18);
    s += '<rect x="262" y="140" width="76" height="60" rx="12" fill="#fff" stroke="' + PURPLE + '" stroke-width="2.5" stroke-dasharray="7 5"/>' + L(300, 182, '?', PURPLE, 34);
    return pic(s);
  })();

  KL.registerLesson({
    id: 'c7-valence',
    version: 7,
    minutes: 35,
    summary: { vi: 'Vì sao nước là H₂O mà không phải HO hay H₃O? Mỗi nguyên tử có một số "tay" nhất định, và trong hợp chất không tay nào được để thừa.', en: 'Why is water H₂O and not HO or H₃O? Each atom has a set number of "hands", and in a compound no hand is left free.' },

    terms: [
      { vi: 'công thức hoá học', en: 'chemical formula' },
      { vi: 'chỉ số', en: 'subscript', note: { vi: 'số nhỏ viết dưới, bên phải kí hiệu', en: 'small number written low, after a symbol' } },
      { vi: 'hệ số', en: 'coefficient', note: { vi: 'số viết trước cả công thức: 2H₂O', en: 'number written in front of a formula: 2H₂O' } },
      { vi: 'hoá trị', en: 'valence (valency)', note: { vi: 'viết bằng số La Mã: I, II, III, IV', en: 'written in Roman numerals: I, II, III, IV' } },
      { vi: 'quy tắc hoá trị', en: 'valence rule' },
      { vi: 'tỉ lệ tối giản', en: 'simplest ratio' },
      { vi: 'nhóm nguyên tử', en: 'group of atoms (polyatomic group)' },
      { vi: 'khối lượng phân tử', en: 'molecular mass' },
      { vi: 'phần trăm khối lượng', en: 'percentage by mass' },
      { vi: 'oxide', en: 'oxide', note: { vi: 'hợp chất của một nguyên tố với oxygen', en: 'a compound of an element with oxygen' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Hoá trị và công thức hoá học, phần 1', en: 'Valence and chemical formulas, part 1' },
        url: 'https://www.youtube.com/watch?v=pb1wA4aqkLw' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Lập công thức hoá học, phần 2', en: 'Writing chemical formulas, part 2' },
        url: 'https://www.youtube.com/watch?v=WVboK7CwyO4' },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-30',
        title: { vi: 'Hợp chất và công thức hoá học', en: 'Compounds and chemical formulas' },
        url: 'https://www.youtube.com/watch?v=36nlbUdRvUM' }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Nước là H₂O, gồm hai nguyên tử hydrogen và một nguyên tử oxygen. Carbon dioxide trong hơi thở là CO₂, còn khí methane trong biogas là CH₄. Những con số nhỏ 2, 4 ấy từ đâu ra? Có thể có một chất tên "HO" hay "H₃O" không?', en: 'Water is H₂O: two hydrogen atoms, one oxygen atom. The carbon dioxide you breathe out is CO₂, while methane in biogas is CH₄. Where do those little numbers 2 and 4 come from? Could there be a substance called "HO" or "H₃O"?' },
        prompt: { vi: 'Con nghĩ vì sao nước là H₂O?', en: 'Why do you think water is H₂O?' },
        options: [
          { text: { vi: 'Các nhà khoa học quy ước đặt tên công thức như vậy cho dễ nhớ.', en: 'Scientists simply agreed on this formula to make it easy to remember.' } },
          { text: { vi: 'O cần đúng 2 liên kết, mỗi H cần 1, nên một O nối vừa hai H.', en: 'Each O needs 2 bonds and each H needs 1, so one O fits two H.' } },
          { text: { vi: 'O nặng hơn H nhiều nên cần hai H để cân bằng khối lượng.', en: 'O is much heavier than H, so it needs two H to balance the mass.' } }
        ],
        answer: 1,
        reveal: { vi: 'Công thức không phải quy ước tuỳ ý, cũng không phải để cân khối lượng. Ở bài trước, con thấy O dùng chung đúng 2 cặp electron, còn H dùng chung đúng 1 cặp. Ta hãy coi mỗi cặp là một "cánh tay": O có 2 tay, H có 1 tay. Một O nắm vừa khít hai H nên có H₂O. Với "HO" thì O còn thừa một tay chưa nắm ai. Với "H₃O" thì có một H không còn tay nào của O để nắm. (Lên lớp trên con sẽ gặp ion H₃O⁺ mang điện, nhưng đó không phải phân tử trung hoà.)', en: 'A formula is not an arbitrary agreement, nor a way to balance masses. In the last lesson you saw that O shares exactly 2 electron pairs and H exactly 1. Think of each pair as a "hand": O has 2 hands, H has 1. One O holds exactly two H: H₂O. In "HO", O would have a hand left over; in "H₃O", one H would find no O hand to hold. (Later you will meet the charged ion H₃O⁺, but that is not a neutral molecule.)' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Mỗi nguyên tử có số **tay** bằng số La Mã ghi cạnh nó. Hàng trên là nguyên tố thứ nhất, hàng dưới là nguyên tố thứ hai. Bấm **+** và **−** để thêm, bớt nguyên tử. Tay **đỏ** là tay còn thừa. Chỉ khi không còn tay đỏ nào thì mới thành hợp chất.', en: 'Each atom has as many **hands** as the Roman numeral beside it. The top row is the first element, the bottom row the second. Press **+** and **−** to add or remove atoms. **Red** hands are free hands. Only when no red hand is left is a compound formed.' },
        widget: 'c7-valence/hands',
        tasks: [
          { id: 'water', auto: true, text: { vi: 'Chọn **H – O** và ghép thành nước: cần bao nhiêu H cho một O?', en: 'Choose **H – O** and build water: how many H for one O?' } },
          { id: 'co2', auto: true, text: { vi: 'Chọn **C – O** (carbon có 4 tay). Ghép sao cho không còn tay thừa.', en: 'Choose **C – O** (carbon has 4 hands). Join them so no hand is free.' } },
          { id: 'reduce', auto: true, text: { vi: 'Ở một cặp bất kì, tìm một cách ghép **khác** cũng không thừa tay nhưng dùng nhiều nguyên tử hơn. Công thức hiện ra có đổi không?', en: 'For any pair, find ANOTHER way with no free hands that uses more atoms. Does the formula shown change?' } },
          { id: 'al2o3', auto: true, text: { vi: 'Chọn **Al – O** (III và II). Cần mấy Al và mấy O? Vì sao không thể là 1 và 1?', en: 'Choose **Al – O** (III and II). How many Al and how many O? Why can it not be 1 and 1?' } },
          { id: 'iron', auto: true, text: { vi: 'Chọn **Fe – O**, ghép oxide của sắt khi sắt có hoá trị III, rồi khi sắt có hoá trị II.', en: 'Choose **Fe – O** and build the iron oxide with iron as valence III, then with iron as valence II.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Nhắc lại bài trước: trong H₂O, oxygen dùng chung 2 cặp electron, mỗi hydrogen dùng chung 1 cặp. Số cặp một nguyên tử dùng chung cho biết nó nối được với mấy H. Con số ấy gọi là **hoá trị**.', en: 'Recall the last lesson: in H₂O, oxygen shares 2 electron pairs and each hydrogen shares 1. The number of pairs an atom shares tells how many H atoms it can join. That number is called **valence**.' } },
          { type: 'chain', title: { vi: 'Hoá trị từ đâu mà ra?', en: 'Where does valence come from?' }, items: [
            { svg: picH, alt: { vi: 'Lớp electron của H có 1 electron và 1 chỗ trống. Mũi tên chỉ sang nguyên tử H có 1 tay: hoá trị I.', en: 'The H shell has 1 electron and 1 empty place. An arrow points to an H atom with 1 hand: valence I.' },
              text: { vi: 'H có 1 electron, thiếu 1 để đủ 2 nên dùng chung 1 cặp. Hoá trị của H là **I**.', en: 'H has 1 electron and lacks 1 to reach 2: it shares 1 pair. The valence of H is **I**.' } },
            { svg: picO, alt: { vi: 'Lớp ngoài của O có 6 electron và 2 chỗ trống. Mũi tên chỉ sang nguyên tử O có 2 tay: hoá trị II.', en: 'The outer shell of O has 6 electrons and 2 empty places. An arrow points to an O atom with 2 hands: valence II.' },
              text: { vi: 'O có 6 electron lớp ngoài, thiếu 2 nên dùng chung 2 cặp. Hoá trị của O là **II**.', en: 'O has 6 outer electrons and lacks 2: it shares 2 pairs. The valence of O is **II**.' } },
            { svg: picNC, alt: { vi: 'Phân tử NH₃: N nối 3 H. Phân tử CH₄: C nối 4 H.', en: 'NH₃: N joins 3 H. CH₄: C joins 4 H.' },
              text: { vi: 'N thiếu 3 nên trong NH₃ có hoá trị **III**; C thiếu 4 nên trong CH₄ và CO₂ có hoá trị **IV**.', en: 'N lacks 3, so in NH₃ its valence is **III**; C lacks 4, so in CH₄ and CO₂ its valence is **IV**.' } },
            { svg: picPairs, alt: { vi: 'Phân tử H₂O: giữa O và mỗi H có một cặp 2 electron dùng chung. O có 2 cặp nên hoá trị II, mỗi H có 1 cặp nên hoá trị I.', en: 'H₂O: between O and each H is one shared pair of 2 electrons. O has 2 pairs, so valence II; each H has 1 pair, so valence I.' },
              text: { vi: 'Vậy: trong chất cộng hoá trị, **hoá trị = số cặp electron dùng chung**, viết bằng số La Mã.', en: 'So, in a covalent substance, **valence = the number of shared electron pairs**, written in Roman numerals.' } },
            { svg: picRef, alt: { vi: 'Mốc H là I, O là II. Bên trái: O nối 2 H nên O hoá trị II. Bên phải: C nối 2 O, mỗi O tính 2, nên C hoá trị IV.', en: 'Reference: H is I, O is II. Left: O joins 2 H, so O is II. Right: C joins 2 O, each O counts as 2, so C is IV.' },
              text: { vi: 'Mốc: H là I, O là II. Nguyên tử nối được mấy H thì hoá trị bấy nhiêu; mỗi O tính là 2.', en: 'Reference: H is I, O is II. However many H an atom joins, that is its valence; each O counts as 2.' } }
          ] },
          { type: 'check', question: { id: 'c-ph3', type: 'mcq',
            prompt: { vi: 'Phosphine có công thức PH₃: một nguyên tử P liên kết với ba nguyên tử H. Hoá trị của P trong chất này là bao nhiêu?', en: 'Phosphine has the formula PH₃: one P atom bonded to three H atoms. What is the valence of P in it?' },
            options: [
              { text: { vi: 'III', en: 'III' }, correct: true, feedback: { vi: 'Mỗi H có 1 tay. Ba H nắm ba tay của P và không thừa tay nào, nên P có 3 tay, hoá trị III.', en: 'Each H has 1 hand. Three H atoms hold three hands of P, none left free: P has 3 hands, valence III.' } },
              { text: { vi: 'I, vì chỉ có một nguyên tử P', en: 'I, because there is only one P atom' }, feedback: { vi: 'Số nguyên tử P không phải hoá trị. Hãy đếm xem một nguyên tử P phải nắm bao nhiêu tay của H.', en: 'The number of P atoms is not the valence. Count how many H hands one P atom must hold.' } },
              { text: { vi: 'V, vì P có 5 electron lớp ngoài', en: 'V, because P has 5 outer electrons' }, feedback: { vi: 'Hoá trị đếm số cặp **dùng chung**, không phải số electron lớp ngoài. Ở đây P dùng chung 3 cặp, mỗi cặp với một H.', en: 'Valence counts SHARED pairs, not outer electrons. Here P shares 3 pairs, one with each H.' } }
            ],
            explain: { vi: 'Trong hợp chất với hydrogen, hoá trị của nguyên tố bằng số nguyên tử H mà một nguyên tử của nó giữ.', en: 'In a compound with hydrogen, an element\'s valence equals the number of H atoms one of its atoms holds.' } } },
          { type: 'callout', kind: 'model', text: { vi: 'Mỗi cái nắm tay là một cặp electron dùng chung. Hợp chất ion như Al₂O₃ không có cặp chung: "tay" chỉ là **cách đếm quy ước** (Al cho 3 electron, O nhận 2). Ngay phân tử CO cũng phức tạp hơn mô hình này.', en: 'Each handshake is one shared electron pair. Ionic compounds such as Al₂O₃ have no shared pairs: there a "hand" is only a **counting convention** (Al gives 3 electrons, O takes 2). Even the CO molecule is more complex than this model.' } },
          { type: 'chain', title: { vi: 'Quy tắc hoá trị: chỉ là đếm tay', en: 'The valence rule: just counting hands' }, items: [
            { svg: picNoFree, alt: { vi: 'HO bị gạch: O còn thừa 1 tay đỏ. H₂O đúng: hai tay của O nắm hai H, vừa khít.', en: 'HO is crossed out: O has 1 red free hand. H₂O is right: the two hands of O hold two H, a perfect fit.' },
              text: { vi: 'Trong hợp chất hai nguyên tố A và B, không tay nào để trống: mỗi tay của A nắm một tay của B.', en: 'In a compound of two elements A and B, no hand is left empty: every hand of A holds a hand of B.' } },
            { svg: picTotals, alt: { vi: 'Hai H, mỗi H 1 tay: a × x = 2 × I = 2 tay. Một O có 2 tay: b × y = 1 × II = 2 tay.', en: 'Two H with 1 hand each: a × x = 2 × I = 2 hands. One O with 2 hands: b × y = 1 × II = 2 hands.' },
              text: { vi: 'AₓBᵧ có x nguyên tử A, mỗi cái a tay: tổng **a × x** tay. Bên B có **b × y** tay.', en: 'AxBy has x atoms of A with a hands each: **a × x** hands in all. Side B has **b × y** hands.' } },
            { svg: picBalance, alt: { vi: 'Một cái cân thăng bằng: đĩa trái a × x (tay của A), đĩa phải b × y (tay của B).', en: 'A balanced scale: left pan a × x (hands of A), right pan b × y (hands of B).' },
              text: { vi: 'Không tay nào thừa thì hai tổng bằng nhau: **a × x = b × y**. Đó là **quy tắc hoá trị**.', en: 'No free hand means the two totals are equal: **a × x = b × y**. That is the **valence rule**.' } },
            { svg: picMeet6, alt: { vi: 'Hai trục số. Al nhảy bước 3: 3, 6. O nhảy bước 2: 2, 4, 6. Gặp nhau ở 6 sau 2 bước Al và 3 bước O: Al₂O₃.', en: 'Two number lines. Al jumps by 3: 3, 6. O jumps by 2: 2, 4, 6. They meet at 6 after 2 Al jumps and 3 O jumps: Al₂O₃.' },
              text: { vi: 'Al(III) với O(II): số tay chung nhỏ nhất là 6, vì 3 × 2 và 2 × 3 đều bằng 6. Vậy **Al₂O₃**.', en: 'Al(III) with O(II): the smallest common number of hands is 6, because 3 × 2 and 2 × 3 both give 6. So **Al₂O₃**.' } },
            { svg: picCO2, alt: { vi: 'C₂O₄ bị gạch. 2 C và 4 O tách thành hai nhóm O=C=O giống hệt nhau, mỗi nhóm là CO₂.', en: 'C₂O₄ is crossed out. 2 C and 4 O split into two identical O=C=O units, each one CO₂.' },
              text: { vi: 'Luôn lấy tỉ lệ tối giản: C(IV) với O(II) viết **CO₂**. Ghép 2 C với 4 O chỉ là hai nhóm CO₂.', en: 'Always use the simplest ratio: C(IV) with O(II) is written **CO₂**. Joining 2 C with 4 O just makes two CO₂ units.' } }
          ] },
          { type: 'figure', svg: figAl,
            alt: { vi: 'Hai nguyên tử Al, mỗi nguyên tử 3 tay, nối với ba nguyên tử O, mỗi nguyên tử 2 tay. Sáu tay nối sáu tay, không tay nào thừa: Al₂O₃.', en: 'Two Al atoms with 3 hands each joined to three O atoms with 2 hands each. Six hands meet six hands, none free: Al₂O₃.' },
            caption: { vi: 'Mô hình đếm tay, không phải hình dạng thật của chất.', en: 'A hand-counting model, not the real shape of the substance.' } },
          { type: 'check', question: { id: 'c-cacl', type: 'mcq',
            prompt: { vi: 'Calcium có hoá trị II, chlorine có hoá trị I. Công thức hợp chất của chúng là gì?', en: 'Calcium has valence II and chlorine valence I. What is the formula of their compound?' },
            options: [
              { text: { vi: 'CaCl₂', en: 'CaCl₂' }, correct: true, feedback: { vi: 'Một Ca có 2 tay, cần hai Cl, mỗi Cl một tay. Kiểm tra: II × 1 = I × 2 = 2.', en: 'II × 1 = I × 2 = 2. One Ca has 2 hands, so it needs two Cl with one hand each.' } },
              { text: { vi: 'CaCl', en: 'CaCl' }, feedback: { vi: 'Đếm tay: Ca có 2, Cl có 1. Ghép 1 với 1 thì Ca còn thừa một tay.', en: 'Count the hands: Ca has 2, Cl has 1. Joining one with one leaves Ca with a free hand.' } },
              { text: { vi: 'Ca₂Cl', en: 'Ca₂Cl' }, feedback: { vi: 'Hai Ca có 4 tay mà một Cl chỉ có 1: nên còn thừa 3 tay. Con đã đặt chỉ số nhầm phía.', en: 'Two Ca have 4 hands but one Cl has only 1: three hands free. The subscript went on the wrong side.' } }
            ],
            explain: { vi: 'Muốn lập công thức, hãy viết hai hoá trị, tìm số tay chung nhỏ nhất rồi chia ra số nguyên tử mỗi bên.', en: 'To write a formula: note both valences, find the smallest common number of hands, then divide to get the atoms on each side.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Cứ bắt chéo hoá trị là xong."** Bắt chéo cho Al₂O₃ đúng, nhưng C(IV) với O(II) ra C₂O₄. Phải rút gọn: CO₂. Chỉ số cũng không phải hoá trị của chính nó: trong H₂O, số 2 thuộc H, mà H hoá trị I.', en: '**"Just cross the valences over."** Crossing over gives Al₂O₃ correctly, but C(IV) with O(II) gives C₂O₄. You must reduce: CO₂. A subscript is not the element\'s own valence either: in H₂O the 2 belongs to H, and H is I.' } },
          { type: 'text', text: { vi: 'Biết công thức, tìm được hoá trị. Fe₂O₃: 6 tay của ba O chia cho 2 Fe, nên Fe là **III**. FeO: Fe là **II**. Cu (I, II), C (II, IV), S (II, IV, VI) cũng có nhiều hoá trị.', en: 'From a formula you can find a valence. Fe₂O₃: the 6 hands of three O are shared by 2 Fe, so Fe is **III**. FeO: Fe is **II**. Cu (I, II), C (II, IV) and S (II, IV, VI) also have several valences.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Hoá trị chính là điện tích."** Không. Điện tích có dấu + hoặc − (Na⁺, O²⁻). Hoá trị là số đếm, không dấu, viết số La Mã. Phân tử H₂O không có ion nào, vậy mà H vẫn hoá trị I, O hoá trị II.', en: '**"Valence is the same as charge."** No. Charge has a + or − sign (Na⁺, O²⁻). Valence is a counting number with no sign, in Roman numerals. The H₂O molecule has no ions, yet H is still I and O is II.' } },
          { type: 'callout', kind: 'warning', text: { vi: '**Chỉ số khác hệ số.** H₂O₂ (có trong oxy già) là MỘT phân tử, khác hẳn nước. 2H₂O là HAI phân tử nước. Đổi chỉ số là đổi chất, đổi hệ số thì không. (H₂O₂ có liên kết O–O, không theo quy tắc trên.)', en: '**Subscripts are not coefficients.** H₂O₂ (found in a mild disinfectant) is ONE molecule, quite different from water. 2H₂O is TWO water molecules. Change a subscript and you change the substance; a coefficient does not. (H₂O₂ has an O-O bond, so it does not follow the rule above.)' } },
          { type: 'text', text: { vi: 'CO₂: 12 + 2 × 16 = 44 amu. C chiếm 12/44 ≈ **27,3%**, O chiếm 32/44 ≈ **72,7%**. Tổng quát: **% khối lượng** = (khối lượng nguyên tử × số nguyên tử) ÷ khối lượng phân tử × 100%.', en: 'CO₂: 12 + 2 × 16 = 44 amu. C is 12/44 ≈ **27.3%** of the mass, O is 32/44 ≈ **72.7%**. In general: **% by mass** = (atomic mass × number of atoms) ÷ molecular mass × 100%.' } },
          { type: 'check', question: { id: 'c-water-percent', type: 'mcq',
            prompt: { vi: 'Trong nước H₂O (H = 1, O = 16), oxygen chiếm khoảng bao nhiêu phần trăm khối lượng?', en: 'In water, H₂O (H = 1, O = 16), about what percentage of the mass is oxygen?' },
            options: [
              { text: { vi: 'Khoảng 88,9%', en: 'About 88.9%' }, correct: true, feedback: { vi: 'Khối lượng phân tử là 18 amu và oxygen góp 16, nên 16 ÷ 18 × 100% ≈ 88,9%. Nước nặng gần như toàn oxygen!', en: 'Molecular mass 18 amu, oxygen gives 16: 16 ÷ 18 × 100% ≈ 88.9%. Water is almost all oxygen by mass!' } },
              { text: { vi: 'Khoảng 33,3%, vì O là 1 trong 3 nguyên tử', en: 'About 33.3%, because O is 1 of the 3 atoms' }, feedback: { vi: 'Đó là phần trăm theo **số nguyên tử**. Nhưng một nguyên tử O nặng gấp 16 lần một nguyên tử H, nên phần khối lượng của nó lớn hơn nhiều.', en: 'That is the percentage by NUMBER OF ATOMS. But one O atom is 16 times heavier than one H atom, so its share of the mass is much bigger.' } },
              { text: { vi: 'Khoảng 11,1%', en: 'About 11.1%' }, feedback: { vi: '11,1% là phần của hydrogen: 2 ÷ 18. Oxygen là phần còn lại.', en: '11.1% is hydrogen\'s share: 2 ÷ 18. Oxygen is the rest.' } }
            ],
            explain: { vi: 'Phần trăm khối lượng tính theo **khối lượng** chứ không theo số nguyên tử, nên nguyên tử nặng chiếm phần lớn dù có ít.', en: 'Percentage by mass is about MASS, not the number of atoms: heavy atoms take a big share even when few.' } } },
          { type: 'callout', kind: 'tip', text: { vi: 'Đôi khi cả một **nhóm nguyên tử** đi cùng nhau như một "nguyên tử lớn" và có hoá trị riêng: OH (I), NO₃ (I), SO₄ (II), CO₃ (II). Quy tắc đếm tay vẫn dùng được. Con sẽ gặp chúng nhiều ở các lớp trên.', en: 'Sometimes a whole **group of atoms** travels together like one "big atom" with its own valence: OH (I), NO₃ (I), SO₄ (II), CO₃ (II). The hand-counting rule still works. You will meet them often in later years.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: trên cùng, 1 cặp electron chung là 1 cái tay. Giữa: hoá trị là số tay. Năm nhánh: H là I, O là II; quy tắc a × x = b × y, không tay nào thừa; biết hoá trị thì lập công thức (Al(III) + O(II) → Al₂O₃; CO₂ chứ không C₂O₄); biết công thức thì tìm hoá trị (Fe₂O₃: ba O có 6 tay, Fe là III); phần trăm khối lượng của CO₂: C 27,3%, O 72,7%.', en: 'Map: at the top, 1 shared electron pair is 1 hand. In the middle: valence is the number of hands. Five branches: H is I, O is II; the rule a × x = b × y, no free hand; from valences write a formula (Al(III) + O(II) → Al₂O₃; CO₂, not C₂O₄); from a formula find a valence (Fe₂O₃: three O have 6 hands, Fe is III); percentage by mass in CO₂: C 27.3%, O 72.7%.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picFormula, alt: { vi: 'H₂O: chỉ số 2 cho biết có 2 nguyên tử H; O có chỉ số 1 nên không viết.', en: 'H₂O: the subscript 2 means 2 H atoms; O has a subscript of 1, so none is written.' },
            text: { vi: 'Chỉ số cho biết số nguyên tử mỗi loại; chỉ số 1 không viết.', en: 'Subscripts show how many atoms of each kind; a 1 is not written.' } },
          { svg: picPairs, alt: { vi: 'H₂O: O có 2 cặp electron chung nên hoá trị II, mỗi H có 1 cặp nên hoá trị I.', en: 'H₂O: O has 2 shared pairs, so valence II; each H has 1 pair, so valence I.' },
            text: { vi: 'Hoá trị = số cặp electron chung. Mốc: H là I, O là II.', en: 'Valence = the number of shared electron pairs. Reference: H is I, O is II.' } },
          { svg: picBalance, alt: { vi: 'Cân thăng bằng: a × x bên trái bằng b × y bên phải.', en: 'A balanced scale: a × x on the left equals b × y on the right.' },
            text: { vi: 'Quy tắc hoá trị cho AₓBᵧ: a × x = b × y.', en: 'The valence rule for AxBy: a × x = b × y.' } },
          { svg: picCO2, alt: { vi: 'C₂O₄ bị gạch; đó chỉ là hai nhóm CO₂.', en: 'C₂O₄ is crossed out; it is only two CO₂ units.' },
            text: { vi: 'Công thức luôn lấy tỉ lệ tối giản: CO₂, không phải C₂O₄.', en: 'A formula always uses the simplest ratio: CO₂, not C₂O₄.' } },
          { svg: picFe, alt: { vi: 'FeO: một Fe 2 tay nắm một O, Fe hoá trị II. Fe₂O₃: hai Fe 3 tay nắm ba O, Fe hoá trị III.', en: 'FeO: one Fe with 2 hands holds one O, Fe is II. Fe₂O₃: two Fe with 3 hands hold three O, Fe is III.' },
            text: { vi: 'Một nguyên tố có thể có nhiều hoá trị: FeO (II), Fe₂O₃ (III).', en: 'One element can have several valences: FeO (II), Fe₂O₃ (III).' } },
          { svg: picPercent, alt: { vi: 'CO₂ có 1 nguyên tử C và 2 nguyên tử O, nhưng theo khối lượng 44 amu: C 12 là 27,3%, O 32 là 72,7%.', en: 'CO₂ has 1 C atom and 2 O atoms, but by mass, 44 amu: C 12 is 27.3%, O 32 is 72.7%.' },
            text: { vi: 'Phần trăm khối lượng tính theo khối lượng, không theo số nguyên tử.', en: 'Percentage by mass is about mass, not the number of atoms.' } }
        ],
        links: [
          { lesson: 'c7-molecules', note: { vi: 'Hoá trị chính là số cặp electron dùng chung con đã đếm ở bài trước: H₂O, NH₃, CO₂.', en: 'Valence is the number of shared electron pairs you counted in the last lesson: H₂O, NH₃, CO₂.' } },
          { lesson: 'c7-elements', note: { vi: 'Số nhóm A cho số electron lớp ngoài, từ đó đoán hoá trị với H: VIIA là I, VIA là II, VA là III, IVA là IV.', en: 'The group A number gives the outer electrons, which predicts valence with H: VIIA is I, VIA II, VA III, IVA IV.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-cross-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Minh lập công thức hợp chất của lưu huỳnh (VI) với oxygen (II) bằng cách bắt chéo và viết ra S₂O₆. Bạn ấy sai ở đâu?', en: 'Minh writes the formula of sulfur (VI) with oxygen (II) by crossing the valences over: S₂O₆. What did he get wrong?' },
            figure: { svg: figTwo, alt: { vi: 'Hai S và sáu O ghép tay không thừa tay nào, nhưng tách được thành hai nhóm giống hệt nhau, mỗi nhóm một S và ba O.', en: 'Two S and six O joined with no free hands, but they split into two identical units, each one S and three O.' } },
            options: [
              { text: { vi: 'Chưa rút gọn, tỉ lệ 2 : 6 phải viết tối giản là 1 : 3, tức SO₃', en: 'Did not reduce: ratio 2 : 6 must be simplified to 1 : 3, so SO₃' }, correct: true, feedback: { vi: 'Hình cho thấy 2 S và 6 O chỉ là hai nhóm SO₃ đặt cạnh nhau. Công thức ghi tỉ lệ tối giản.', en: 'The picture shows 2 S and 6 O are just two SO₃ units side by side. A formula records the simplest ratio.' } },
              { text: { vi: 'Phải viết S₆O₂, vì S có hoá trị VI và O có hoá trị II', en: 'It should be S₆O₂, because S has valence VI and O valence II' }, feedback: { vi: 'Đây là nhầm "chỉ số là hoá trị của chính nó". Thử đếm xem: 6 S có 36 tay, 2 O chỉ có 4 tay, nên thừa 32 tay.', en: 'This is the "a subscript is its own valence" mix-up. Count: 6 S have 36 hands, 2 O only 4, so 32 hands are free.' } },
              { text: { vi: 'Minh đúng, S₂O₆ và SO₃ chỉ là hai cách viết của cùng một công thức', en: 'Minh is right; S₂O₆ and SO₃ are just two ways to write the same formula' }, feedback: { vi: 'Theo quy ước, công thức ghi tỉ lệ tối giản, nên chất này viết là SO₃. Viết S₂O₆ là nói một hạt có 2 S và 6 O, không đúng với chất này.', en: 'By convention a formula records the simplest ratio, so this compound is written SO₃. Writing S₂O₆ claims one particle has 2 S and 6 O, which is not true for it.' } },
              { text: { vi: 'Sai vì lưu huỳnh chỉ có một hoá trị là IV, nên phải là SO₂', en: 'Wrong because sulfur only ever has valence IV, so it must be SO₂' }, feedback: { vi: 'Lưu huỳnh có nhiều hoá trị: II, IV và VI. Đề bài nói rõ lưu huỳnh (VI), nên phải dùng VI.', en: 'Sulfur has several valences: II, IV and VI. The question says sulfur (VI), so use VI.' } }
            ],
            explain: { vi: 'Bắt chéo chỉ là mẹo nhanh. Bước cuối luôn là rút gọn về tỉ lệ số nguyên tử đơn giản nhất rồi kiểm lại bằng a × x = b × y.', en: 'Crossing over is only a shortcut; the last step is always to reduce to the simplest whole-number ratio and check with a × x = b × y.' } },

          { id: 'p-copper', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Đồng tạo hai oxide: Cu₂O màu đỏ và CuO màu đen. Hoá trị của đồng trong hai chất lần lượt là gì?', en: 'Copper forms two oxides: red Cu₂O and black CuO. What is copper\'s valence in each, in that order?' },
            options: [
              { text: { vi: 'I và II', en: 'I and II' }, correct: true, feedback: { vi: 'Trong Cu₂O, một O có 2 tay chia cho 2 Cu nên mỗi Cu có 1 tay (I). Trong CuO, một O có 2 tay và một Cu nắm cả hai (II).', en: 'Cu₂O: one O has 2 hands shared by 2 Cu: one hand each (I). CuO: one O has 2 hands, one Cu holds both (II).' } },
              { text: { vi: 'II và I', en: 'II and I' }, feedback: { vi: 'Con đang lấy chỉ số 2 của Cu₂O làm hoá trị của Cu. Thử đếm tay xem: tổng tay của O là 2, chia cho 2 nguyên tử Cu.', en: 'You read the subscript 2 in Cu₂O as copper\'s valence. Count hands: O has 2 in total, shared between 2 Cu atoms.' } },
              { text: { vi: 'Đều là II, vì mỗi nguyên tố chỉ có một hoá trị', en: 'Both II, because each element has only one valence' }, feedback: { vi: 'Nếu Cu chỉ có hoá trị II thì không thể có Cu₂O, vậy mà chất này có thật (màu đỏ). Một nguyên tố có thể có nhiều hoá trị.', en: 'If Cu could only be II, Cu₂O could not exist; yet it is real (and red). One element can have several valences.' } }
            ],
            explain: { vi: 'Muốn tìm hoá trị từ công thức, lấy tổng tay của nguyên tố đã biết chia cho số nguyên tử của nguyên tố cần tìm.', en: 'To find a valence from a formula: total hands of the known element, divided by the number of atoms of the unknown one.' } },

          { id: 'p-iron-ii', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Sắt có hoá trị II, lưu huỳnh có hoá trị II. Công thức sắt(II) sulfide, viết ở dạng tối giản, là gì?', en: 'Iron has valence II and sulfur has valence II. What is the formula of iron(II) sulfide, written in its simplest form?' },
            options: [
              { text: { vi: 'FeS (một Fe, một S)', en: 'FeS (one Fe, one S)' }, correct: true, feedback: { vi: 'Kiểm tra: II × 1 = II × 1. Một Fe có hai tay nắm vừa một S có hai tay.', en: 'II × 1 = II × 1: one Fe with two hands fits one S with two hands.' } },
              { text: { vi: 'Fe₂S₃ (như công thức sắt(III))', en: 'Fe₂S₃ (as for iron(III))' }, feedback: { vi: 'Fe₂S₃ ứng với Fe hoá trị III. Đổi hoá trị thì số tay đổi, nên tỉ lệ nguyên tử cũng đổi.', en: 'Fe₂S₃ goes with Fe as III. Change the valence and the hands change, so the atom ratio changes too.' } },
              { text: { vi: 'Fe₂S (hai Fe, một S)', en: 'Fe₂S (two Fe, one S)' }, feedback: { vi: 'Hai Fe có 4 tay, một S chỉ có 2 tay, nên còn thừa 2 tay của Fe.', en: 'Two Fe have 4 hands, one S has only 2: two Fe hands are left free.' } },
              { text: { vi: 'Fe₂S₂ (giữ nguyên tỉ lệ 2 : 2)', en: 'Fe₂S₂ (keeping ratio 2 : 2)' }, feedback: { vi: 'Hai chỉ số 2 và 2 có ước chung nào không? Con chia cả hai cho ước chung đó thử xem.', en: 'What common factor do the two subscripts 2 and 2 share? Try dividing both by it.' } }
            ],
            explain: { vi: 'Cùng hai nguyên tố nhưng khác hoá trị sẽ cho hai hợp chất khác nhau với công thức khác nhau.', en: 'The same two elements with different valences give two different compounds with different formulas.' } },

          { id: 'c7-val-whatif-ca-to-na', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Trong CaCl₂, 1 Ca (2 tay) nối 2 Cl (1 tay). Nếu thay Ca bằng Na (1 tay), giữ Cl, công thức là gì?', en: 'In CaCl₂, 1 Ca (2 hands) joins 2 Cl (1 hand). If Na (1 hand) replaces Ca while keeping Cl, what is the formula?' },
            figure: { svg: figCaToNa,
              alt: { vi: 'Hàng trên là hình nắm tay CaCl₂ gồm một Ca hai tay nối hai Cl một tay; hàng dưới là thẻ Na một tay đối diện Cl một tay và dấu hỏi.', en: 'Top row shows CaCl₂ with one 2-hand Ca joining two 1-hand Cl; bottom row shows 1-hand Na facing 1-hand Cl with a question mark.' } },
            options: [
              { text: { vi: 'NaCl', en: 'NaCl' }, correct: true, feedback: { vi: 'Đúng. Na(I) có 1 tay và Cl(I) có 1 tay; chỉ cần 1 Na nối với 1 Cl là vừa khít (1 × 1 = 1 × 1), viết NaCl.', en: 'Right. Na(I) has 1 hand and Cl(I) has 1 hand; 1 Na matches 1 Cl evenly (1 × 1 = 1 × 1), giving NaCl.' } },
              { text: { vi: 'NaCl₂', en: 'NaCl₂' }, feedback: { vi: 'Con giữ nguyên chỉ số 2 của Cl từ CaCl₂ nên bị lệch tay. Bên Na có 1 × 1 = 1, còn bên Cl có 2 × 1 = 2.', en: 'Keeping Cl\'s subscript 2 from CaCl₂ leaves hands unmatched: Na gives 1 × 1 = 1 while Cl gives 2 × 1 = 2.' } },
              { text: { vi: 'Na₂Cl', en: 'Na₂Cl' }, feedback: { vi: 'Na₂Cl cho bên Na 2 × 1 = 2 tay, còn bên Cl chỉ có 1 × 1 = 1 tay nên dư 1 tay nối.', en: 'Na₂Cl gives 2 × 1 = 2 hands on Na against 1 × 1 = 1 hand on Cl, leaving 1 hand unmatched.' } }
            ],
            explain: { vi: 'Thay Ca (2 tay) bằng Na (1 tay) khi ghép với Cl (1 tay) thì chỉ cần 1 Na cho mỗi 1 Cl, nên công thức là NaCl.', en: 'Replacing Ca (2 hands) with Na (1 hand) when pairing with Cl (1 hand) needs just 1 Na per Cl, giving NaCl.' } },

          { id: 'p-silane', type: 'mcq', kind: 'connect',
            prompt: { vi: 'Silicon (Si) ở nhóm IVA, chu kì 3, có 4 electron lớp ngoài cùng. Nó liên kết với hydrogen để tạo silane SiH₄. Si dùng chung mấy cặp electron, và hoá trị của nó là bao nhiêu?', en: 'Silicon (Si) is in group IVA, period 3, with 4 outer electrons. It bonds with hydrogen to make silane, SiH₄. How many electron pairs does Si share, and what is its valence?' },
            options: [
              { text: { vi: '4 cặp dùng chung, hoá trị IV của Si', en: '4 shared pairs, giving valence IV' }, correct: true, feedback: { vi: 'Si thiếu 4 để đủ 8, nên dùng chung 4 cặp, mỗi cặp với một H. Số cặp dùng chung chính là hoá trị, tức là IV, giống carbon cùng nhóm.', en: 'Si lacks 4 to reach 8, so it shares 4 pairs, one with each H. The number of shared pairs is the valence: IV, like carbon in the same group.' } },
              { text: { vi: '1 cặp, hoá trị I (vì mỗi liên kết là 1)', en: '1 pair, valence I (one per Si-H bond)' }, feedback: { vi: 'Mỗi liên kết đúng là một cặp, nhưng Si có **bốn** liên kết như thế. Hoá trị đếm tổng số cặp của nguyên tử, không phải của một liên kết.', en: 'Each bond is indeed one pair, but Si has FOUR such bonds. Valence counts all the atom\'s pairs, not one bond\'s.' } },
              { text: { vi: '3 cặp, hoá trị III (do ở chu kì 3)', en: '3 pairs, valence III (in period 3)' }, feedback: { vi: 'Chu kì cho biết số **lớp** electron. Số electron lớp ngoài (và từ đó số cặp cần dùng chung) đọc từ số **nhóm**.', en: 'The period gives the number of electron SHELLS. Outer electrons (and so the pairs to share) come from the GROUP number.' } }
            ],
            explain: { vi: 'Với phi kim liên kết với H, hoá trị = số cặp dùng chung = 8 trừ số electron lớp ngoài (đọc từ nhóm A).', en: 'For a non-metal bonded to H: valence = shared pairs = 8 minus the outer electrons (read from group A).' } },

          { id: 'p-coef', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Kí hiệu 3H₂O có tổng cộng bao nhiêu nguyên tử hydrogen?', en: 'How many hydrogen atoms are there in total in 3H₂O?' },
            answer: 6, tolerance: 0, unit: { vi: 'nguyên tử', en: 'atoms' },
            commonErrors: [
              { value: 2, feedback: { vi: '2 là số H trong **một** phân tử nước. Hệ số 3 cho biết có ba phân tử như thế.', en: '2 is the number of H in ONE water molecule. The coefficient 3 says there are three of them.' } },
              { value: 5, feedback: { vi: 'Con không cộng hệ số với chỉ số. Ba phân tử, mỗi phân tử có 2 H, nên phải nhân lại.', en: 'Do not add the coefficient to the subscript. Three molecules with 2 H each: multiply.' } }
            ],
            wrongFeedback: { vi: 'Hệ số đứng trước cho biết số phân tử; chỉ số cho biết số nguyên tử trong mỗi phân tử.', en: 'The coefficient in front gives the number of molecules; the subscript gives the atoms in each molecule.' },
            explain: { vi: '3 phân tử × 2 nguyên tử H = 6 nguyên tử H (và 3 nguyên tử O).', en: '3 molecules × 2 H atoms = 6 H atoms (and 3 O atoms).' } },

          { id: 'p-percent', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Ammonia NH₃ dùng để sản xuất phân đạm. Nitrogen chiếm bao nhiêu phần trăm khối lượng của NH₃? (N = 14, H = 1; làm tròn một chữ số thập phân)', en: 'Ammonia, NH₃, is used to make nitrogen fertiliser. What percentage of the mass of NH₃ is nitrogen? (N = 14, H = 1; round to one decimal place)' },
            answer: 82.4, tolerance: 0.05, unit: { vi: '%', en: '%' },
            hint: { vi: 'Bước 1 là tính khối lượng phân tử. Bước 2 là lấy khối lượng của N chia cho khối lượng phân tử.', en: 'Step 1: the molecular mass. Step 2: nitrogen\'s part divided by the molecular mass.' },
            commonErrors: [
              { value: 25, feedback: { vi: '25% là tỉ lệ theo **số nguyên tử** (1 trong 4). Phải tính theo khối lượng, mà N nặng 14 còn cả phân tử nặng 17.', en: '25% is the ratio by NUMBER OF ATOMS (1 of 4). Work with mass: N weighs 14, the whole molecule 17.' } },
              { value: 82.3, feedback: { vi: 'Con đã cắt bớt chữ số thay vì làm tròn: 14 ÷ 17 × 100 = 82,35…, làm tròn một chữ số thập phân là 82,4.', en: 'You cut the digits off instead of rounding: 14 ÷ 17 × 100 = 82.35…, which rounds to 82.4 to one decimal place.' } },
              { value: 17.6, feedback: { vi: '17,6% là phần của hydrogen (3 ÷ 17). Nitrogen là phần còn lại.', en: '17.6% is hydrogen\'s share (3 ÷ 17). Nitrogen is the rest.' } },
              { value: 93.3, feedback: { vi: 'Có vẻ con tính khối lượng phân tử là 15 (chỉ một H). NH₃ có ba H: 14 + 3 = 17.', en: 'It looks like you used a molecular mass of 15 (only one H). NH₃ has three H: 14 + 3 = 17.' } }
            ],
            wrongFeedback: { vi: 'Tính khối lượng phân tử NH₃ trước, rồi lấy 14 chia cho số đó và nhân 100%.', en: 'Work out the molecular mass of NH₃ first, then divide 14 by it and multiply by 100%.' },
            explain: { vi: 'M = 14 + 3 × 1 = 17 amu; %N = 14 ÷ 17 × 100% ≈ 82,4%.', en: 'M = 14 + 3 × 1 = 17 amu; %N = 14 ÷ 17 × 100% ≈ 82.4%.' } },

          { id: 'p-sort-valence', type: 'classify', kind: 'explain',
            prompt: { vi: 'Biết O có hoá trị II. Xếp mỗi oxide theo hoá trị của nguyên tố còn lại.', en: 'O has valence II. Sort each oxide by the valence of the other element.' },
            buckets: [ { id: 'v1', label: { vi: 'Hoá trị I', en: 'Valence I' } }, { id: 'v2', label: { vi: 'Hoá trị II', en: 'Valence II' } }, { id: 'v3', label: { vi: 'Hoá trị III', en: 'Valence III' } }, { id: 'v4', label: { vi: 'Hoá trị IV', en: 'Valence IV' } } ],
            items: [
              { text: { vi: 'Na₂O', en: 'Na₂O' }, bucket: 'v1', feedback: { vi: 'Một O có 2 tay, chia cho 2 Na nên mỗi Na có 1 tay.', en: 'One O has 2 hands shared by 2 Na: 1 hand each.' } },
              { text: { vi: 'Cu₂O', en: 'Cu₂O' }, bucket: 'v1', feedback: { vi: 'Giống Na₂O. Hai Cu chia nhau 2 tay của một O nên mỗi Cu có 1 tay.', en: 'Like Na₂O: two Cu share one O\'s 2 hands, 1 hand each.' } },
              { text: { vi: 'MgO', en: 'MgO' }, bucket: 'v2', feedback: { vi: 'Một Mg nắm cả 2 tay của một O.', en: 'One Mg holds both hands of one O.' } },
              { text: { vi: 'FeO', en: 'FeO' }, bucket: 'v2', feedback: { vi: 'Tỉ lệ 1 : 1 với O nên Fe ở đây là II.', en: 'A 1 : 1 ratio with O, so Fe is II here.' } },
              { text: { vi: 'Al₂O₃', en: 'Al₂O₃' }, bucket: 'v3', feedback: { vi: 'Ba O có 6 tay, chia cho 2 Al nên mỗi Al có 3 tay.', en: 'Three O have 6 hands, shared by 2 Al: 3 hands each.' } },
              { text: { vi: 'Fe₂O₃', en: 'Fe₂O₃' }, bucket: 'v3', feedback: { vi: 'Giống Al₂O₃, Fe ở đây là III. Cùng là sắt nhưng khác với trong FeO.', en: 'Like Al₂O₃: Fe is III here. Same iron, different from FeO.' } },
              { text: { vi: 'CO₂', en: 'CO₂' }, bucket: 'v4', feedback: { vi: 'Hai O có 4 tay và một C nắm hết, nên C là IV.', en: 'Two O have 4 hands, one C holds all of them: IV.' } },
              { text: { vi: 'SiO₂', en: 'SiO₂' }, bucket: 'v4', feedback: { vi: 'Giống CO₂, Si có hoá trị IV. SiO₂ là thành phần chính của cát.', en: 'Like CO₂: Si has valence IV (the main part of sand).' } }
            ],
            explain: { vi: 'Hoá trị = (II × số nguyên tử O) ÷ số nguyên tử của nguyên tố kia. Sắt hay đồng có thể nằm ở hai nhóm khác nhau, tuỳ vào chất.', en: 'Valence = (II × number of O atoms) ÷ number of atoms of the other element. Iron or copper can land in two different groups.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Công thức hoá học có mặt trên bao phân bón, chai thuốc, sách hướng dẫn an toàn. Đọc được chúng là một kĩ năng sống.', en: 'Chemical formulas appear on fertiliser bags, medicine bottles and safety guides. Reading them is a life skill.' },
        questions: [
          { id: 'a-urea', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Phân urê có công thức CO(NH₂)₂, khối lượng phân tử 60 amu, trong đó có 2 nguyên tử N (2 × 14 = 28 amu). Một bao urê 50 kg (coi như urê tinh khiết) chứa khoảng bao nhiêu kg nitrogen?', en: 'Urea fertiliser has the formula CO(NH₂)₂, molecular mass 60 amu, with 2 N atoms (2 × 14 = 28 amu). About how many kg of nitrogen are in a 50 kg bag (treat it as pure urea)?' },
            options: [
              { text: { vi: 'Khoảng 23 kg (chiếm gần 46,7% khối lượng)', en: 'About 23 kg (nearly 46.7% of the mass)' }, correct: true, feedback: { vi: '%N = 28 ÷ 60 × 100% ≈ 46,7%. 46,7% của 50 kg ≈ 23 kg. Đó là lí do bao urê thường ghi "N 46%".', en: '%N = 28 ÷ 60 × 100% ≈ 46.7%. 46.7% of 50 kg ≈ 23 kg. That is why urea bags usually say "N 46%".' } },
              { text: { vi: 'Khoảng 12,5 kg, vì N là 2 trong 8 nguyên tử', en: 'About 12.5 kg, because N is 2 of the 8 atoms' }, feedback: { vi: 'Đó là tính theo số nguyên tử (2 ÷ 8 = 25%). Nguyên tử N nặng hơn H nhiều, nên phần khối lượng của N lớn hơn 25%.', en: 'That counts atoms (2 ÷ 8 = 25%). N atoms are much heavier than H atoms, so nitrogen\'s mass share is bigger than 25%.' } },
              { text: { vi: 'Khoảng 28 kg, vì hai nguyên tử N nặng 28', en: 'About 28 kg, because 2 × 14 equals 28' }, feedback: { vi: '28 là khối lượng của N trong MỘT phân tử, tính bằng amu, không phải kg trong bao. Phải chia cho 60 để ra tỉ lệ.', en: '28 is the mass of N in ONE molecule, in amu, not kg in the bag. Divide by 60 to get the share.' } },
              { text: { vi: 'Cả 50 kg, vì cả bao đều là phân đạm urê', en: 'All 50 kg, because it is nitrogen fertiliser' }, feedback: { vi: 'Phân đạm vẫn chứa C, O, H nữa. Chỉ một phần khối lượng là nitrogen.', en: 'Nitrogen fertiliser still contains C, O and H. Only part of the mass is nitrogen.' } }
            ],
            explain: { vi: 'Con số "N 46%" trên bao phân chính là phần trăm khối lượng tính từ công thức. Nhà nông dựa vào nó để biết bón bao nhiêu.', en: 'The "N 46%" on a fertiliser bag is exactly the percentage by mass from the formula. Farmers use it to decide how much to spread.' } },

          { id: 'a-hematite', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Quặng hematite dùng để luyện gang, chứa Fe₂O₃ (Fe = 56, O = 16). Nếu có 1 tấn Fe₂O₃ tinh khiết thì lấy ra được tối đa bao nhiêu sắt?', en: 'Hematite ore, used to make iron, contains Fe₂O₃ (Fe = 56, O = 16). From 1 tonne of pure Fe₂O₃, what is the most iron you can get?' },
            options: [
              { text: { vi: '700 kg', en: '700 kg' }, correct: true, feedback: { vi: 'M = 2 × 56 + 3 × 16 = 160. %Fe = 112 ÷ 160 = 70%. 70% của 1000 kg là 700 kg.', en: 'M = 2 × 56 + 3 × 16 = 160. %Fe = 112 ÷ 160 = 70%. 70% of 1000 kg is 700 kg.' } },
              { text: { vi: '400 kg, vì Fe là 2 trong 5 nguyên tử', en: '400 kg, because Fe is 2 of the 5 atoms' }, feedback: { vi: 'Lại là tính theo số nguyên tử. Nguyên tử sắt nặng 56, gấp 3,5 lần oxygen, nên sắt chiếm phần khối lượng lớn hơn nhiều.', en: 'That counts atoms again. An iron atom weighs 56, 3.5 times an oxygen atom, so iron has a much larger mass share.' } },
              { text: { vi: '350 kg', en: '350 kg' }, feedback: { vi: '350 kg ứng với 56 ÷ 160, tức con mới tính một nguyên tử Fe. Fe₂O₃ có hai nguyên tử Fe.', en: '350 kg matches 56 ÷ 160: you counted only one Fe atom. Fe₂O₃ has two.' } }
            ],
            explain: { vi: 'M(Fe₂O₃) = 2 × 56 + 3 × 16 = 160, phần sắt là 112 ÷ 160 = 70% nên 1000 kg Fe₂O₃ tinh khiết cho tối đa 700 kg sắt. Quặng thật còn lẫn đất đá và khi luyện có hao hụt, nên thực tế thu được ít hơn.', en: 'M(Fe₂O₃) = 2 × 56 + 3 × 16 = 160; iron is 112 ÷ 160 = 70%, so 1000 kg of pure Fe₂O₃ gives at most 700 kg of iron. Real ore also contains rock and smelting loses some, so the actual yield is lower.' } },

          { id: 'a-co', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Đốt than trong phòng kín sẽ sinh ra khí carbon monoxide CO, một khí rất độc, không màu, không mùi. Còn hơi thở của con thì có CO₂. Hoá trị của carbon trong CO là bao nhiêu?', en: 'Burning charcoal in a closed room makes carbon monoxide, CO: very poisonous, colourless and odourless. Your breath contains CO₂. What is carbon\'s valence in CO?' },
            options: [
              { text: { vi: 'Hoá trị II, vì một O có 2 tay nối với C', en: 'Valence II, since one O has 2 hands' }, correct: true, feedback: { vi: 'Một O có 2 tay và một C nắm cả hai, nên C hoá trị II. Trong CO₂ carbon là IV. Cùng hai nguyên tố nhưng chỉ số khác thì chất khác hẳn: một chất cực độc, một chất ta thở ra hằng ngày.', en: 'One O has 2 hands and one C holds both: II. In CO₂ carbon is IV. Same two elements, different subscript, completely different substance: one deadly, one we breathe out every day.' } },
              { text: { vi: 'Hoá trị IV, vì carbon luôn có hoá trị IV', en: 'Valence IV, as carbon is always IV' }, feedback: { vi: 'Nếu C là IV với một O thì còn thừa 2 tay. Carbon có hai hoá trị thường gặp: II và IV.', en: 'If C were IV with one O, two hands would be free. Carbon has two common valences: II and IV.' } },
              { text: { vi: 'Hoá trị I, vì chỉ có một nguyên tử O', en: 'Valence I, for one single O atom' }, feedback: { vi: 'Phải đếm số **tay** của O chứ không phải số nguyên tử O. Một O có 2 tay.', en: 'Count O\'s HANDS, not its atoms. One O has 2 hands.' } }
            ],
            explain: { vi: 'Không bao giờ được đốt than, bếp lò hay chạy máy phát điện trong phòng kín, vì khí CO không màu, không mùi nên không ai nhận ra.', en: 'Never burn charcoal, run a stove or a generator in a closed room: CO has no colour or smell, so nobody notices it.' } },

          { id: 'a-peroxide', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Trong tủ thuốc có chai "oxy già" ghi H₂O₂ để sát trùng vết thương. Bạn Nam nói: "H₂O₂ chỉ là hai phân tử nước, uống được." Điều gì sai?', en: 'The medicine cabinet has a bottle of hydrogen peroxide, H₂O₂, for cleaning wounds. Nam says: "H₂O₂ is just two water molecules, so it is safe to drink." What is wrong?' },
            options: [
              { text: { vi: 'H₂O₂ là chất khác nước; hai phân tử nước viết là 2H₂O', en: 'H₂O₂ is another substance; two water molecules are 2H₂O' }, correct: true, feedback: { vi: 'Chỉ số 2 ở O nằm trong công thức, nên đây là chất mới. Oxy già dùng ngoài da, không được uống.', en: 'The 2 on the O is a subscript inside the formula, so this is a new substance. Hydrogen peroxide is for the skin only, never to drink.' } },
              { text: { vi: 'Không sai, H₂O₂ và 2H₂O đều chỉ hai phân tử nước', en: 'Nothing is wrong: H₂O₂ and 2H₂O both mean two waters' }, feedback: { vi: 'Đếm thử xem: 2H₂O có 4 H và 2 O, còn H₂O₂ có 2 H và 2 O. Số nguyên tử khác nhau nên là chất khác.', en: 'Count: 2H₂O has 4 H and 2 O; H₂O₂ has 2 H and 2 O. Different atoms, different substance.' } },
              { text: { vi: 'Sai vì H₂O₂ phải rút gọn thành HO theo tỉ lệ tối giản', en: 'Wrong because H₂O₂ must be reduced to HO in simplest ratio' }, feedback: { vi: 'Mỗi phân tử oxy già thật sự có 2 H và 2 O, nên giữ nguyên H₂O₂. Quy tắc rút gọn dùng cho những chất như CO₂ ở bài này, còn H₂O₂ có thêm liên kết O–O.', en: 'Each hydrogen peroxide molecule really has 2 H and 2 O, so it stays H₂O₂. The reducing rule is for substances like CO₂ in this lesson; H₂O₂ also has an O-O bond.' } }
            ],
            explain: { vi: 'Chỉ số thuộc về chất, còn hệ số chỉ số lượng. Đọc sai một con số nhỏ cũng có thể nguy hiểm.', en: 'Subscripts belong to the substance; coefficients only count. Misreading one small number can be dangerous.' } }
        ],
        mission: { vi: 'Con đi một vòng quanh nhà, tìm 3 công thức hoá học in trên bao bì. Có thể tìm ở bao phân bón, hộp bột nở NaHCO₃, kem đánh răng có NaF, muối i-ốt. Con chỉ đọc nhãn, không nếm, không trộn. Hãy ghi lại chất đó có những nguyên tố nào, mỗi nguyên tố có mấy nguyên tử, và nếu là hợp chất hai nguyên tố thì tìm hoá trị.', en: 'Walk around your home and find 3 chemical formulas printed on packaging (ideas: a fertiliser bag, baking soda NaHCO₃, toothpaste with NaF, iodised salt). Only read the labels: no tasting, no mixing. Write down which elements each contains, how many atoms of each, and if it has just two elements, find the valences.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'what', front: { vi: 'Hoá trị là gì? Lấy ví dụ trong nước H₂O.', en: 'What is valence? Give the example of water, H₂O.' },
            back: { vi: 'Là số "tay" liên kết của nguyên tử. Với chất cộng hoá trị, đó là số cặp electron nó dùng chung. Trong H₂O, H là I và O là II.', en: 'An atom\'s number of bonding "hands"; in covalent substances, the number of electron pairs it shares. In H₂O: H is I, O is II.' } },
          { id: 'rule', front: { vi: 'Phát biểu quy tắc hoá trị cho hợp chất AₓBᵧ. Vì sao nó đúng?', en: 'State the valence rule for a compound AxBy. Why is it true?' },
            back: { vi: 'a × x = b × y, với hợp chất gồm hai nguyên tố A và B. Quy tắc này đúng vì mỗi tay của A phải nắm một tay của B, không tay nào được thừa.', en: 'a × x = b × y, for a compound of two elements A and B. Because every hand of A must hold a hand of B, with none left over.' },
            figure: { svg: figAl, alt: { vi: 'Hai Al ba tay nối với ba O hai tay vừa khít.', en: 'Two Al with three hands joined evenly to three O with two hands.' } } },
          { id: 'build', front: { vi: 'Lập công thức của Al (III) với O (II). Nói từng bước.', en: 'Write the formula for Al (III) with O (II). Say each step.' },
            back: { vi: 'Số tay chung nhỏ nhất là 6. Al cần 6 ÷ 3 = 2 nguyên tử, O cần 6 ÷ 2 = 3 nguyên tử, nên công thức là Al₂O₃.', en: 'The smallest common number of hands is 6; Al needs 6 ÷ 3 = 2, O needs 6 ÷ 2 = 3: Al₂O₃.' } },
          { id: 'reduce', front: { vi: 'Vì sao công thức của carbon dioxide là CO₂ chứ không phải C₂O₄?', en: 'Why is carbon dioxide CO₂ and not C₂O₄?' },
            back: { vi: 'Công thức ghi tỉ lệ tối giản. 2 C với 4 O chỉ là hai nhóm CO₂.', en: 'A formula records the simplest ratio. 2 C with 4 O is just two CO₂ units.' } },
          { id: 'find', front: { vi: 'Tìm hoá trị của Fe trong Fe₂O₃ như thế nào?', en: 'How do you find the valence of Fe in Fe₂O₃?' },
            back: { vi: 'Ba O có 3 × II là 6 tay. Chia cho 2 Fe thì mỗi Fe có 3 tay, hoá trị III.', en: 'Three O have 3 × II, or 6 hands; shared by 2 Fe: 3 hands each, valence III.' } },
          { id: 'many', front: { vi: 'Câu sau đúng hay sai: "Mỗi nguyên tố chỉ có một hoá trị." Hãy cho ví dụ.', en: 'True or false: "Each element has only one valence." Give an example.' },
            back: { vi: 'Sai. Fe là II trong FeO và III trong Fe₂O₃; C là II trong CO và IV trong CO₂.', en: 'False. Fe is II in FeO and III in Fe₂O₃; C is II in CO and IV in CO₂.' } },
          { id: 'coef', front: { vi: 'Phân biệt 2H₂O và H₂O₂.', en: 'Tell 2H₂O and H₂O₂ apart.' },
            back: { vi: '2H₂O là hai phân tử nước (hệ số 2). H₂O₂ là một phân tử hydrogen peroxide (dung dịch quen gọi là oxy già), một chất khác hẳn nước (chỉ số 2 ở O).', en: '2H₂O is two water molecules (coefficient 2). H₂O₂ is one molecule of hydrogen peroxide, a different substance (subscript 2 on O).' } },
          { id: 'percent', front: { vi: 'Tính phần trăm khối lượng một nguyên tố trong hợp chất như thế nào? Vì sao không đếm số nguyên tử?', en: 'How do you find the percentage by mass of an element in a compound? Why not just count atoms?' },
            back: { vi: '(Khối lượng nguyên tử × số nguyên tử) ÷ khối lượng phân tử × 100%. Vì các nguyên tử nặng nhẹ khác nhau.', en: '(Atomic mass × number of atoms) ÷ molecular mass × 100%. Because atoms have different masses.' } },
          { id: 'link-pairs', front: { vi: 'Hoá trị của N trong NH₃ liên quan gì đến electron?', en: 'How is the valence of N in NH₃ linked to electrons?' },
            back: { vi: 'N có 5 electron lớp ngoài, thiếu 3, nên dùng chung 3 cặp với 3 H, vì vậy hoá trị là III.', en: 'N has 5 outer electrons and lacks 3, so it shares 3 pairs with 3 H atoms: valence III.' } },
          { id: 'charge', front: { vi: 'Câu sau đúng hay sai: "Hoá trị chính là điện tích của nguyên tử."', en: 'True or false: "Valence is the electric charge of an atom."' },
            back: { vi: 'Sai. Hoá trị là số đếm không dấu (số La Mã). Trong H₂O chẳng có ion nào mà H vẫn là I, O vẫn là II.', en: 'False. Valence is an unsigned counting number (Roman numeral). H₂O has no ions, yet H is I and O is II.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("c7-valence", {
 "hook": {
  "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"28\" width=\"114\" height=\"106\" rx=\"12\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"73\" y=\"90\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#0369a1\">H₂O</text><rect x=\"143\" y=\"28\" width=\"114\" height=\"106\" rx=\"12\" fill=\"#f1f5f9\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"200\" y=\"90\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#334155\">CO₂</text><rect x=\"270\" y=\"28\" width=\"114\" height=\"106\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"327\" y=\"90\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#166534\">CH₄</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Các số nhỏ từ đâu ra?</text><text class=\"en\" x=\"200\" y=\"193\" text-anchor=\"middle\" font-size=\"14\" fill=\"#c2410c\">Where do subscripts come from?</text></g></svg>",
  "alt": {
   "vi": "Ba mô hình phân tử H2O, CO2 và CH4 cạnh nhau kèm câu hỏi nguồn gốc các chỉ số nhỏ.",
   "en": "Three molecule models H2O, CO2, and CH4 asking where the small subscripts come from."
  }
 },
 "figures": {
  "p-iron-ii": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"10\" y=\"64\" width=\"160\" height=\"88\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"90\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Fe(II) + S(II)</text><text x=\"90\" y=\"134\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">→ FeₓSᵧ</text><line x1=\"176\" y1=\"108\" x2=\"242\" y2=\"108\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"250,108 242,111.6 242,104.4\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"210\" y=\"74\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Tối giản</text><text class=\"en\" x=\"210\" y=\"93\" text-anchor=\"middle\" font-size=\"14\" fill=\"#c2410c\">Simplify</text></g><rect x=\"256\" y=\"64\" width=\"126\" height=\"88\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"319\" y=\"118\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#c2410c\">?</text></svg>",
   "alt": {
    "vi": "Khung ghép Fe(II) + S(II) thành FexSy sang dấu hỏi có nhắc tối giản chỉ số.",
    "en": "Formula frame Fe(II) + S(II) → FexSy → ? prompting simplification."
   }
  },
  "p-coef": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"80\" cy=\"84\" r=\"18\" fill=\"#ef4444\"/><circle cx=\"62\" cy=\"108\" r=\"10\" fill=\"#bae6fd\"/><circle cx=\"98\" cy=\"108\" r=\"10\" fill=\"#bae6fd\"/><circle cx=\"200\" cy=\"84\" r=\"18\" fill=\"#ef4444\"/><circle cx=\"182\" cy=\"108\" r=\"10\" fill=\"#bae6fd\"/><circle cx=\"218\" cy=\"108\" r=\"10\" fill=\"#bae6fd\"/><circle cx=\"320\" cy=\"84\" r=\"18\" fill=\"#ef4444\"/><circle cx=\"302\" cy=\"108\" r=\"10\" fill=\"#bae6fd\"/><circle cx=\"338\" cy=\"108\" r=\"10\" fill=\"#bae6fd\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">3H₂O → ? nguyên tử H</text><text class=\"en\" x=\"200\" y=\"187\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">3H₂O → ? H atoms</text></g></svg>",
   "alt": {
    "vi": "Ba phân tử H2O rời nhau kèm nhãn 3H2O có bao nhiêu nguyên tử H.",
    "en": "Three separate H2O molecules labelled 3H2O asking how many H atoms total."
   }
  },
  "p-percent": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"64\" width=\"244\" height=\"58\" rx=\"8\" fill=\"#3b82f6\"/><rect x=\"268\" y=\"64\" width=\"112\" height=\"58\" rx=\"8\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"142\" y=\"100\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ffffff\">N: 14 amu (? %)</text><text x=\"324\" y=\"99\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">3H: 3 amu</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tổng KLPT = 17 amu</text><text class=\"en\" x=\"200\" y=\"187\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Total mass = 17 amu</text></g></svg>",
   "alt": {
    "vi": "Thanh khối lượng NH3 gồm N (14 amu) và 3H (3 amu), tổng 17 amu, hỏi % N.",
    "en": "Mass bar of NH3 with N (14 amu) and 3H (3 amu), total 17 amu, asking % N."
   }
  },
  "a-urea": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"24\" width=\"312\" height=\"172\" rx=\"18\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"3\"/><text x=\"200\" y=\"68\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#166534\">CO(NH₂)₂</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">KLPT = 60 · 2N = 28</text><text class=\"en\" x=\"200\" y=\"127\" text-anchor=\"middle\" font-size=\"14\" fill=\"#15803d\">Molecular mass = 60 · 2N = 28</text></g><text x=\"200\" y=\"162\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">% N = ?</text></svg>",
   "alt": {
    "vi": "Bao phân đạm urê ghi CO(NH2)2, KLPT 60 amu, 2 nguyên tử N (28 amu), hỏi % N.",
    "en": "Urea fertilizer sack CO(NH2)2, mass 60 amu, 2 N atoms (28 amu), asking % N."
   }
  }
 },
 "cards": {
  "what": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"36\" x2=\"200\" y2=\"144\" stroke=\"#475569\" stroke-width=\"4\"/><line x1=\"132\" y1=\"90\" x2=\"268\" y2=\"90\" stroke=\"#475569\" stroke-width=\"4\"/><circle cx=\"200\" cy=\"90\" r=\"24\" fill=\"#334155\"/><text x=\"200\" y=\"98\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ffffff\">C</text><circle cx=\"200\" cy=\"36\" r=\"15\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"200\" y=\"42\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">H</text><circle cx=\"200\" cy=\"144\" r=\"15\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"200\" y=\"150\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">H</text><circle cx=\"132\" cy=\"90\" r=\"15\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"132\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">H</text><circle cx=\"268\" cy=\"90\" r=\"15\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"268\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">H</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Hoá trị: khả năng liên kết</text><text class=\"en\" x=\"200\" y=\"203\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Valence: bonding capacity</text></g></svg>",
   "alt": {
    "vi": "Nguyên tử C(IV) có 4 tay nối 4 nguyên tử H(I) tạo CH4 minh hoạ khái niệm hoá trị.",
    "en": "Carbon(IV) bonding with four H(I) atoms in CH4 illustrating valence."
   }
  },
  "build": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"34\" y=\"28\" width=\"332\" height=\"68\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"200\" y=\"70\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">AₓBᵧ  :  a × x = b × y</text><rect x=\"34\" y=\"116\" width=\"332\" height=\"72\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"200\" y=\"160\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#166534\">Al(III) + O(II)  →  Al₂O₃</text></svg>",
   "alt": {
    "vi": "Quy tắc hoá trị a × x = b × y và ví dụ nhanh Al(III) + O(II) tạo Al2O3.",
    "en": "Valence rule a × x = b × y with quick example Al(III) + O(II) → Al2O3."
   }
  },
  "percent": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"42\" width=\"360\" height=\"136\" rx=\"14\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"90\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#92400e\">%A = (mA : KLPT) × 100%</text><text class=\"en\" x=\"200\" y=\"111\" text-anchor=\"middle\" font-size=\"16\" fill=\"#92400e\">%A = (mA ÷ molecular mass) × 100%</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"140\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#78350f\">Phần trăm khối lượng nguyên tố</text><text class=\"en\" x=\"200\" y=\"159\" text-anchor=\"middle\" font-size=\"14\" fill=\"#78350f\">Element mass percentage</text></g></svg>",
   "alt": {
    "vi": "Công thức phần trăm khối lượng %A bằng khối lượng A chia KLPT nhân 100%.",
    "en": "Mass percentage formula %A = (mass of A in molecule : molecular mass) × 100%."
   }
  }
 },
 "games": [
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-percent-steps-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Sắp các bước tính phần trăm khối lượng của magnesium trong magnesium oxide MgO (biết Mg = 24, O = 16).",
     "en": "Order the steps to calculate the mass percentage of magnesium in magnesium oxide MgO (given Mg = 24, O = 16)."
    },
    "explain": {
     "vi": "Muốn tính % khối lượng một nguyên tố, ta đếm số nguyên tử, tính khối lượng phân tử, rồi lấy khối lượng nguyên tố đó chia cho khối lượng phân tử nhân 100%.",
     "en": "To find mass percentage, count atoms, find molecular mass, and divide the element's total mass by molecular mass times 100%."
    },
    "items": [
     {
      "text": {
       "vi": "Đếm 1 Mg và 1 O",
       "en": "Count 1 Mg and 1 O"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">MgO</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">1 × Mg, 1 × O</text></svg>",
      "alt": {
       "vi": "Công thức MgO tách thành 1 × Mg và 1 × O.",
       "en": "MgO split into 1 × Mg and 1 × O."
      }
     },
     {
      "text": {
       "vi": "Tính KLPT MgO bằng 40",
       "en": "Find molecular mass of 40"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">MgO</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">40 amu</text></svg>",
      "alt": {
       "vi": "Khối lượng phân tử MgO bằng 40 amu.",
       "en": "Molecular mass of MgO equals 40 amu."
      }
     },
     {
      "text": {
       "vi": "Chia khối lượng Mg cho 40",
       "en": "Divide Mg mass by 40"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">(24 : 40)</text><text x=\"100\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">× 100%</text></svg>",
      "alt": {
       "vi": "Phân số phần trăm (24 : 40) × 100%.",
       "en": "Percentage ratio (24 : 40) × 100%."
      }
     },
     {
      "text": {
       "vi": "Kết luận Mg chiếm 60%",
       "en": "Conclude Mg makes up 60%"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"20\" width=\"164\" height=\"100\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><path d=\"M100,58 L100,28 A30,30 0 1 1 82.4,82.3 Z\" fill=\"#14b8a6\" stroke=\"#ffffff\" stroke-width=\"2\"/><path d=\"M100,58 L82.4,82.3 A30,30 0 0 1 100,28 Z\" fill=\"#ef4444\" stroke=\"#ffffff\" stroke-width=\"2\"/><text x=\"100\" y=\"110\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Mg: 60%</text></svg>",
      "alt": {
       "vi": "Biểu đồ tròn, phần Mg chiếm hơn nửa, ghi 60%.",
       "en": "Pie chart with the Mg slice over half, marked 60%."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Bước đầu là đọc công thức MgO để biết có 1 nguyên tử Mg và 1 nguyên tử O.",
     "en": "First read MgO to see there is 1 Mg atom and 1 O atom."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "explain",
  "prompt": {
   "vi": "Trong phân tử methane (CH₄), số nguyên tử H nhiều gấp 4 lần số nguyên tử C, nhưng carbon lại chiếm tới 75% khối lượng. Vì sao lại như vậy? (C = 12, H = 1)",
   "en": "In methane (CH₄), there are 4 times as many H atoms as C atoms, yet carbon makes up 75% of the mass. Why is that? (C = 12, H = 1)"
  },
  "points": [
   {
    "vi": "Phần trăm khối lượng phụ thuộc vào tổng khối lượng từng nguyên tố, không chỉ số nguyên tử.",
    "en": "Mass percentage depends on total mass of each element, not just atom count."
   },
   {
    "vi": "Một nguyên tử C nặng 12 amu, nặng gấp 12 lần một nguyên tử H (chỉ nặng 1 amu).",
    "en": "One C atom weighs 12 amu, 12 times as much as one H atom (1 amu)."
   },
   {
    "vi": "Dù có 4 nguyên tử H, tổng chỉ 4 amu, vẫn nhẹ hơn nhiều 1 nguyên tử C (12 amu).",
    "en": "So even 4 H atoms, only 4 amu in total, weigh far less than 1 C atom (12 amu)."
   }
  ],
  "model": {
   "vi": "Phần trăm khối lượng tính theo khối lượng, không chỉ theo số nguyên tử. Một nguyên tử C nặng 12 amu, gấp 12 lần một nguyên tử H (1 amu). 4 nguyên tử H chỉ nặng 4 amu, nhỏ hơn nhiều so với 12 amu của C. Phân tử nặng 16 amu nên C chiếm 12 : 16 = 75%.",
   "en": "Mass percentage depends on mass, not atom count alone. One C atom weighs 12 amu, 12 times as much as one H atom (1 amu). 4 H atoms weigh only 4 amu, far less than the 12 amu of C. The molecule weighs 16 amu, so C makes up 12 : 16 = 75%."
  },
  "explain": {
   "vi": "Phần trăm khối lượng phụ thuộc vào cả số nguyên tử lẫn khối lượng nguyên tử của từng nguyên tố.",
   "en": "Mass percentage depends on both the number of atoms and the atomic mass of each element."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"64\" y1=\"142\" x2=\"336\" y2=\"104\" stroke=\"#334155\" stroke-width=\"5\"/><polygon points=\"200,123 178,166 222,166\" fill=\"#64748b\"/><circle cx=\"100\" cy=\"100\" r=\"34\" fill=\"#475569\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"100\" y=\"107\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">C: 12</text><circle cx=\"258\" cy=\"94\" r=\"13\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><circle cx=\"286\" cy=\"92\" r=\"13\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><circle cx=\"314\" cy=\"90\" r=\"13\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><circle cx=\"342\" cy=\"86\" r=\"13\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"300\" y=\"62\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">4 × H (1)</text><text x=\"200\" y=\"198\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Cân so sánh đĩa trái 1 quả cầu C (12 amu) và đĩa phải 4 quả cầu H (1 amu).",
    "en": "Scale comparing 1 heavy C sphere (12 amu) against 4 tiny H spheres (1 amu each) with ?."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("c7-valence", [
 {
  "q": "c-water-percent",
  "img": "glass-of-water",
  "h": 400,
  "alt": {
   "vi": "Một cốc thuỷ tinh trong suốt đựng đầy nước sạch đặt trên mặt bàn gỗ dưới ánh sáng tự nhiên dịu nhẹ.",
   "en": "A single clear glass filled with clean still water on a bright wooden table in soft daylight."
  }
 },
 {
  "q": "p-copper",
  "img": "copper-oxides-dishes",
  "h": 225,
  "alt": {
   "vi": "Hai đĩa thuỷ tinh nhỏ đặt cạnh nhau trên bàn thí nghiệm: đĩa trái đựng bột màu đỏ gạch, đĩa phải đựng bột màu đen mịn, cạnh một cuộn dây đồng nhỏ bóng sáng.",
   "en": "Two small clear glass lab dishes side by side on a lab bench holding brick-red powder on the left and black powder on the right, next to a small coil of shiny copper wire."
  }
 },
 {
  "q": "a-hematite",
  "img": "hematite-iron-ore",
  "h": 225,
  "alt": {
   "vi": "Hai cục đá quặng sắt hematite sần sùi màu nâu đỏ sẫm ánh xám kim loại đặt trên khay gỗ sạch dưới ánh sáng tự nhiên.",
   "en": "Two rough chunks of dark reddish-brown metallic gray hematite iron ore rock resting on a clean wooden tray in natural light."
  }
 },
 {
  "q": "a-co",
  "img": "charcoal-stove",
  "h": 225,
  "alt": {
   "vi": "Vài cục than đen sần sùi đặt bên trong một chiếc bếp đất nhỏ màu xám trên nền gạch, ngay cạnh một ô cửa sổ gỗ đang đóng kín.",
   "en": "Several rough black lumps of charcoal inside a small round gray clay stove on a tiled floor beside a closed wooden window."
  }
 },
 {
  "q": "a-peroxide",
  "img": "medicine-bottle-and-water",
  "h": 225,
  "alt": {
   "vi": "Một chai thuốc bằng thuỷ tinh màu nâu sẫm trơn có nắp trắng đặt cạnh một cốc nước uống trong suốt trên bàn gỗ sáng.",
   "en": "A small plain dark brown glass medicine bottle with a white cap standing beside a clear glass of drinking water on a wooden table."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
