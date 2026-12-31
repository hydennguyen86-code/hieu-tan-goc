/* [Opus-C] c7-elements - "Nguyên tố hoá học và bảng tuần hoàn / Elements and the periodic table" (KHTN 7, Bài 3-4).
 * All explanations, questions and figures are original. Graph data lives in lessons/manifest.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  /* Two-language label for this lesson. Same markup as KL.svg.t, but the English line is never smaller than 18 (read on a phone)
   * and starts at least 1.1 x the font size under the last Vietnamese line. vi / en may be arrays of lines. */
  function T(x, y, vi, en, o) {
    o = o || {};
    var size = o.size || 18, enSize = Math.max(18, Math.round(size * 0.8)), step = Math.ceil(size * 1.1), enStep = Math.ceil(enSize * 1.1);
    var two = !!en && String(en) !== String(vi);
    var a = ' x="' + x + '" text-anchor="' + (o.anchor || 'middle') + '"' + (o.fill ? ' fill="' + o.fill + '"' : '');
    var w = o.weight ? ' font-weight="' + o.weight + '"' : '';
    function lines(t, dy) {
      return Array.isArray(t) ? t.map(function (l, i) { return '<tspan x="' + x + '"' + (i ? ' dy="' + dy + '"' : '') + '>' + l + '</tspan>'; }).join('') : t;
    }
    var below = Array.isArray(vi) ? (vi.length - 1) * step : 0;
    return '<g class="bi-svg"><text' + (two ? ' class="vi"' : '') + a + w + ' y="' + y + '" font-size="' + size + '">' + lines(vi, step) + '</text>' +
      (two ? '<text class="en"' + a + ' y="' + (y + below + step) + '" font-size="' + enSize + '">' + lines(en, enStep) + '</text>' : '') + '</g>';
  }
  var INK = '#1e293b', TEAL = '#0f766e', RED = '#dc2626', BLUE = '#2563eb', MUTED = '#64748b', AMBER = '#b45309', PURPLE = '#7c3aed', GREY = '#94a3b8';
  var KIND_FILL = { metal: '#fed7aa', nonmetal: '#bbf7d0', noble: '#e9d5ff' };
  // first 20: symbol + kind (same data as the widget; checked by tests/c7-elements.test.js)
  var FIRST = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'];
  var KIND = ['nonmetal', 'noble', 'metal', 'metal', 'nonmetal', 'nonmetal', 'nonmetal', 'nonmetal', 'nonmetal', 'noble',
    'metal', 'metal', 'metal', 'nonmetal', 'nonmetal', 'nonmetal', 'nonmetal', 'noble', 'metal', 'metal'];

  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function shellsOf(z) { var out = [], cap = [2, 8, 8, 2], left = z; for (var i = 0; left > 0; i++) { var k = Math.min(left, cap[i]); out.push(k); left -= k; } return out; }

  /* Hook: sodium, potassium, magnesium dropped in water (as seen in a teacher's demo) */
  function beaker(x, name, vi, en, bubbles, flame) {
    var out = '<rect x="' + (x + 3) + '" y="84" width="104" height="93" fill="#dbeafe"/>' +
      '<path d="M' + x + ',44 L' + x + ',166 Q' + x + ',180 ' + (x + 14) + ',180 L' + (x + 96) + ',180 Q' + (x + 110) + ',180 ' + (x + 110) + ',166 L' + (x + 110) + ',44" fill="none" stroke="' + MUTED + '" stroke-width="3"/>' +
      '<rect x="' + (x + 45) + '" y="' + (bubbles > 3 ? 76 : 164) + '" width="20" height="12" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>';
    for (var i = 0; i < bubbles; i++) {
      var bx = x + 16 + (i * 37) % 80, by = 98 + (i * 23) % 60;
      out += '<circle cx="' + bx + '" cy="' + by + '" r="' + (3 + i % 3) + '" fill="#ffffff" stroke="' + BLUE + '" stroke-width="1.5"/>';
    }
    if (flame) out += '<path d="M' + (x + 55) + ',74 Q' + (x + 40) + ',54 ' + (x + 55) + ',28 Q' + (x + 70) + ',54 ' + (x + 55) + ',74 Z" fill="#c4b5fd" stroke="' + PURPLE + '" stroke-width="2"/>';
    return out + T(x + 55, 208, name, name, { size: 18, weight: 800, fill: INK }) + T(x + 55, 236, vi, en, { size: 18, weight: 700, fill: TEAL });
  }
  var figHook = '<svg viewBox="0 0 400 272" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="400" height="272" rx="16" fill="#f8fafc"/>' +
    beaker(12, 'Sodium', 'sủi mạnh', 'fizzes hard', 9, false) +
    beaker(145, 'Potassium', 'còn mạnh hơn', 'even harder', 12, true) +
    beaker(278, 'Magnesium', 'gần như yên', 'almost calm', 2, false) +
    '</svg>';

  /* Outer electrons against proton number: the repeating pattern */
  var figPattern = (function () {
    var X0 = 16, BW = 37, U = 13, BASE = [224, 392];   // two rows of ten columns, read like two lines of text
    var s = '<svg viewBox="0 0 400 520" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="520" rx="16" fill="#f8fafc"/>' +
      T(200, 26, ['Số electron lớp ngoài cùng', 'khi số proton tăng dần →'], ['Outer electrons', 'as the proton number goes up →'], { size: 18, weight: 800, fill: INK });
    BASE.forEach(function (y) { s += '<line x1="' + (X0 - 4) + '" y1="' + y + '" x2="' + (X0 + 10 * BW) + '" y2="' + y + '" stroke="' + GREY + '" stroke-width="2"/>'; });
    for (var z = 1; z <= 20; z++) {
      var sh = shellsOf(z), out = sh[sh.length - 1], noble = z === 2 || z === 10 || z === 18;
      var y0 = BASE[z > 10 ? 1 : 0], x = X0 + ((z - 1) % 10) * BW, mid = x + 15, col = noble ? PURPLE : TEAL;
      s += '<rect x="' + (x + 4) + '" y="' + (y0 - out * U) + '" width="22" height="' + (out * U) + '" fill="' + col + '"/>' +
        T(mid, y0 - out * U - 6, String(out), String(out), { size: 18, weight: 700, fill: col }) +
        T(mid, y0 + 22, FIRST[z - 1], FIRST[z - 1], { size: 18, weight: 800, fill: INK });
      if (noble) s += '<line x1="' + (x + BW - 3.5) + '" y1="' + (y0 - 118) + '" x2="' + (x + BW - 3.5) + '" y2="' + (y0 + 26) + '" stroke="' + AMBER + '" stroke-width="2.5" stroke-dasharray="6 5"/>';
    }
    s += '<rect x="20" y="436" width="18" height="18" rx="3" fill="' + PURPLE + '"/>' + T(52, 451, 'khí hiếm', 'noble gas', { size: 18, weight: 700, fill: PURPLE, anchor: 'start' }) +
      '<line x1="29" y1="480" x2="29" y2="512" stroke="' + AMBER + '" stroke-width="2.5" stroke-dasharray="6 5"/>' +
      T(52, 491, 'mở lớp mới, sang hàng mới', 'a new shell, a new row', { size: 18, weight: 700, fill: AMBER, anchor: 'start' });
    return s + '</svg>';
  })();

  /* One cell of the table, labelled */
  var figCell = (function () {
    function to(d) { return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'; }
    return '<svg viewBox="0 0 400 362" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="362" rx="16" fill="#f8fafc"/>' +
      '<rect x="24" y="88" width="180" height="200" rx="14" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>' +
      '<text x="40" y="122" font-size="24" font-weight="800" fill="' + INK + '">12</text>' +
      '<text x="114" y="194" text-anchor="middle" font-size="62" font-weight="900" fill="' + INK + '">Mg</text>' +
      '<text x="114" y="234" text-anchor="middle" font-size="18" font-weight="700" fill="' + INK + '">magnesium</text>' +
      '<text x="114" y="272" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">24</text>' +
      T(24, 30, 'Số hiệu nguyên tử', 'Atomic number', { size: 18, weight: 800, fill: TEAL, anchor: 'start' }) + to('M54,60 V96 M48,89 L54,96 L60,89') +
      T(240, 168, 'Kí hiệu hoá học', 'Chemical symbol', { size: 18, weight: 800, fill: TEAL, anchor: 'start' }) + to('M232,172 H172 M179,166 L172,172 L179,178') +
      T(240, 226, 'Tên nguyên tố', 'Element name', { size: 18, weight: 800, fill: TEAL, anchor: 'start' }) + to('M232,228 H172 M179,222 L172,228 L179,234') +
      T(200, 324, 'Khối lượng nguyên tử (amu, làm tròn)', 'Atomic mass (amu, rounded)', { size: 18, weight: 800, fill: TEAL }) + to('M114,306 V280 M108,287 L114,280 L120,287') +
      '</svg>';
  })();

  /* ---------- Picture-first kit (SPEC §21). KL.svg.t draws the English line under the Vietnamese one: leave room. ---------- */
  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function arrow(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - 12 * Math.cos(a - 0.5), hy = y2 - 12 * Math.sin(a - 0.5), kx = x2 - 12 * Math.cos(a + 0.5), ky = y2 - 12 * Math.sin(a + 0.5);
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + hx.toFixed(1) + ',' + hy.toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + kx.toFixed(1) + ',' + ky.toFixed(1) +
      '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function lab(x, y, vi, en, color, size) { return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK }); }
  /* Bohr-style atom for proton number z (2, 8, 8, 2 filling); hi = colour of the outer shell, or null */
  function atom(cx, cy, z, r0, gap, hi, label) {
    var sh = shellsOf(z), nr = Math.min(17, r0 - 5), s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + nr + '" fill="#fecaca" stroke="' + RED + '" stroke-width="2"/>' +
      (label === '' ? '' : T(cx, cy + 6, label || (z + '+'), label || (z + '+'), { size: 18, weight: 800, fill: '#7f1d1d' }));
    sh.forEach(function (k, i) {
      var r = r0 + i * gap, last = hi && i === sh.length - 1;
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + (last ? hi : GREY) + '" stroke-width="' + (last ? 3.5 : 2) + '" stroke-dasharray="5 4"/>';
      for (var j = 0; j < k; j++) {
        var a = -Math.PI / 2 + j / k * Math.PI * 2 + i * 0.35;
        s += '<circle cx="' + (cx + r * Math.cos(a)).toFixed(1) + '" cy="' + (cy + r * Math.sin(a)).toFixed(1) + '" r="5" fill="' + (last ? hi : BLUE) + '"/>';
      }
    });
    return s;
  }
  /* a symbol tile; z and mass optional */
  function tile(x, y, w, h, sym, fill, z, size) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + (fill || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      (z ? T(x + 8, y + 21, String(z), String(z), { size: 18, weight: 800, fill: TEAL, anchor: 'start' }) : '') +
      T(x + w / 2, y + h / 2 + (size || 32) * 0.36 + (z ? 6 : 0), sym, sym, { size: size || 32, weight: 900, fill: INK });
  }
  /* the first 20 elements in the short (8-column) layout */
  function posOf(z) {
    if (z === 1) return [0, 0]; if (z === 2) return [7, 0];
    if (z <= 10) return [z - 3, 1]; if (z <= 18) return [z - 11, 2]; return [z - 19, 3];
  }
  function grid20(x0, y0, c, fillOf, strokeOf) {
    var s = '';
    for (var z = 1; z <= 20; z++) {
      var p = posOf(z), x = x0 + p[0] * c, y = y0 + p[1] * c;
      s += '<rect x="' + x + '" y="' + y + '" width="' + (c - 3) + '" height="' + (c - 3) + '" rx="5" fill="' + fillOf(z) + '" stroke="' + (strokeOf ? strokeOf(z) : INK) + '" stroke-width="2"/>' +
        T(x + (c - 3) / 2, y + (c - 3) / 2 + 6, FIRST[z - 1], FIRST[z - 1], { size: 18, weight: 800, fill: INK });
    }
    return s;
  }

  /* The first 20 elements by kind, with group and period numbers */
  var figFirst20 = (function () {
    var C = 43, X0 = 42, Y0 = 46, s = '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" rx="16" fill="#f8fafc"/>';
    ['IA', 'IIA', 'IIIA', 'IVA', 'VA', 'VIA', 'VIIA', 'VIIIA'].forEach(function (g, i) { s += T(X0 + i * C + 20, 34, g, g, { size: 18, weight: 700, fill: MUTED }); });
    [1, 2, 3, 4].forEach(function (p, i) { s += T(24, Y0 + i * C + 26, String(p), String(p), { size: 18, weight: 700, fill: MUTED }); });
    s += grid20(X0, Y0, C, function (z) { return KIND_FILL[KIND[z - 1]]; });
    [['metal', 'kim loại', 'metal', 24], ['nonmetal', 'phi kim', 'non-metal', 144], ['noble', 'khí hiếm', 'noble gas', 268]].forEach(function (k) {
      s += '<rect x="' + k[3] + '" y="248" width="20" height="20" rx="3" fill="' + KIND_FILL[k[0]] + '" stroke="' + INK + '" stroke-width="2"/>' + T(k[3] + 28, 264, k[1], k[2], { size: 18, weight: 700, fill: INK, anchor: 'start' });
    });
    return s + '</svg>';
  })();

  /* element chain */
  var picOxy = pic(lab(200, 28, 'đều là oxygen', 'all of them are oxygen', TEAL, 20) +
    [[80, '8 n'], [200, '9 n'], [320, '10 n']].map(function (a) {
      return '<circle cx="' + a[0] + '" cy="104" r="44" fill="#fee2e2" stroke="' + RED + '" stroke-width="3"/>' +
        T(a[0], 100, '8 p', '8 p', { size: 24, weight: 800, fill: RED }) + T(a[0], 128, a[1], a[1], { size: 19, weight: 700, fill: MUTED });
    }).join('') +
    lab(86, 184, 'trong không khí', 'in air', INK, 18) + lab(316, 184, 'trong nước', 'in water', INK, 18), 220);
  var picSet = pic('<ellipse cx="118" cy="112" rx="98" ry="84" fill="#ccfbf1" stroke="' + TEAL + '" stroke-width="3" stroke-dasharray="8 6"/>' +
    [[80, 70], [150, 66], [60, 130], [126, 120], [170, 160], [100, 172]].map(function (a) {
      return '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="19" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>' + T(a[0], a[1] + 6, '8', '8', { size: 18, weight: 800, fill: RED });
    }).join('') +
    lab(306, 82, 'nguyên tố oxygen', 'element: oxygen', TEAL, 18) + T(310, 160, 'Z = 8', 'Z = 8', { size: 34, weight: 800, fill: INK }), 220);
  var picTable118 = (function () {
    var C = 19, X0 = 29, Y0 = 34, s = '';
    function c(col, row, fill) { s += '<rect x="' + (X0 + (col - 1) * C) + '" y="' + (Y0 + (row - 1) * C) + '" width="' + (C - 3) + '" height="' + (C - 3) + '" rx="3" fill="' + (fill || '#e2e8f0') + '" stroke="#94a3b8" stroke-width="1"/>'; }
    var i, r;
    c(1, 1, '#99f6e4'); c(18, 1);
    for (r = 2; r <= 3; r++) { c(1, r); c(2, r); for (i = 13; i <= 18; i++) c(i, r); }
    for (r = 4; r <= 7; r++) for (i = 1; i <= 18; i++) if (!(r >= 6 && i === 3)) c(i, r, r === 7 && i === 18 ? '#99f6e4' : null);
    for (r = 0; r < 2; r++) for (i = 0; i < 15; i++) s += '<rect x="' + (X0 + (2 + i) * C) + '" y="' + (Y0 + (7.5 + r) * C) + '" width="' + (C - 3) + '" height="' + (C - 3) + '" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>';
    return pic(s + T(152, 62, '118 nguyên tố', '118 elements', { size: 20, weight: 800, fill: TEAL }), 220);
  })();

  /* symbols chain */
  function two(x, y, a, b, size) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + size + '" font-weight="900" fill="' + INK + '">' + a + (b ? '<tspan fill="' + TEAL + '" font-weight="700">' + b + '</tspan>' : '') + '</text>';
  }
  var picCaps = pic([[24, 'H', ''], [116, 'O', ''], [208, 'C', 'a'], [300, 'C', 'l']].map(function (t) {
      return '<rect x="' + t[0] + '" y="34" width="76" height="76" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + two(t[0] + 38, 88, t[1], t[2], 42);
    }).join('') +
    lab(108, 146, '1 chữ', '1 letter', INK, 18) + lab(292, 146, '2 chữ', '2 letters', INK, 18) +
    lab(200, 200, 'chữ đầu luôn viết hoa', 'the first letter is always a capital', TEAL, 18), 230);
  var picCo = pic(lab(78, 30, '1 nguyên tố', '1 element', INK, 18) + lab(284, 30, '2 nguyên tố', '2 elements', INK, 18) +
    '<rect x="30" y="64" width="96" height="76" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + two(78, 118, 'C', 'o', 42) +
    T(166, 118, '≠', '≠', { size: 40, weight: 800, fill: RED }) +
    tile(204, 64, 70, 76, 'C', '#fff', 0, 42) + tile(294, 64, 70, 76, 'O', '#fff', 0, 42) +
    T(78, 178, 'cobalt', 'cobalt', { size: 19, weight: 700, fill: INK }) + T(284, 178, 'carbon + oxygen', 'carbon + oxygen', { size: 19, weight: 700, fill: INK }), 210);
  var picLatin = pic([[20, 'sodium', 'Na', 'natrium', 'sodium'], [145, 'potassium', 'K', 'kalium', 'potassium'], [270, 'bạc', 'Ag', 'argentum', 'silver']].map(function (t) {
      return '<rect x="' + t[0] + '" y="20" width="110" height="140" rx="12" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
        T(t[0] + 55, 40, t[1], t[4], { size: 18, weight: 700, fill: MUTED }) + T(t[0] + 55, 107, t[2], t[2], { size: 44, weight: 900, fill: INK }) +
        '<text x="' + (t[0] + 55) + '" y="142" text-anchor="middle" font-size="18" font-style="italic" font-weight="700" fill="' + TEAL + '">' + t[3] + '</text>';
    }).join('') + lab(200, 196, 'kí hiệu lấy từ tên Latin', 'the symbol comes from the Latin name', TEAL, 18), 226);
  var picOldName = pic(lab(70, 30, 'tên Latin', 'Latin name', TEAL, 18) + lab(200, 30, 'kí hiệu', 'symbol', INK, 18) + lab(326, 30, 'tên cũ', 'old name', MUTED, 18) +
    [[96, 'natrium', 'Na', 'natri'], [166, 'kalium', 'K', 'kali']].map(function (t) {
      return '<text x="70" y="' + (t[0] + 7) + '" text-anchor="middle" font-size="20" font-style="italic" font-weight="700" fill="' + TEAL + '">' + t[1] + '</text>' +
        arrow(118, t[0], 164, t[0], MUTED, 3) + tile(172, t[0] - 26, 56, 52, t[2], '#fff', 0, 28) + arrow(236, t[0], 280, t[0], MUTED, 3) +
        T(326, t[0] + 7, t[3], t[3], { size: 20, weight: 700, fill: MUTED });
    }).join(''), 206);

  /* table chain */
  var picRowZ = pic(lab(200, 28, 'số proton tăng dần →', 'proton number goes up →', TEAL, 18) +
    ['H', 'He', 'Li', 'Be', 'B'].map(function (sym, i) { return tile(24 + i * 74, 60, 56, 66, sym, '#fff', i + 1, 26) + (i < 4 ? arrow(82 + i * 74, 93, 96 + i * 74, 93, MUTED, 3) : ''); }).join('') +
    lab(200, 168, 'mỗi ô sau: +1 proton, +1 electron', 'each next cell: +1 proton, +1 electron', INK, 18), 206);
  var picNewShell = pic(atom(100, 104, 10, 26, 22) + arrow(170, 104, 196, 104, MUTED, 4) + lab(183, 86, '+1', '+1', MUTED, 18) + atom(286, 104, 11, 26, 22, AMBER) +
    T(100, 204, 'neon: 2, 8', 'neon: 2, 8', { size: 18, weight: 700, fill: INK }) + T(286, 204, 'sodium: 2, 8, 1', 'sodium: 2, 8, 1', { size: 18, weight: 700, fill: INK }) +
    lab(200, 234, 'lớp mới → hàng mới', 'new shell → new row', AMBER, 19), 262);
  var picPeriod3 = pic([11, 12, 13].map(function (z, i) { return atom(75 + i * 125, 96, z, 22, 15) + T(75 + i * 125, 176, FIRST[z - 1], FIRST[z - 1], { size: 22, weight: 800, fill: INK }); }).join('') +
    lab(200, 212, 'chu kì 3 = 3 lớp electron', 'period 3 = 3 shells', AMBER, 19), 244);
  var picGroup1 = pic([[3, 58], [11, 168], [19, 310]].map(function (a) { return atom(a[1], 96, a[0], 18, 14, AMBER, '') + T(a[1], 184, FIRST[a[0] - 1], FIRST[a[0] - 1], { size: 22, weight: 800, fill: INK }); }).join('') +
    lab(200, 218, 'nhóm IA: 1 electron ngoài cùng', 'group IA: 1 outer electron', PURPLE, 18), 246);

  /* behaviour chain */
  var picTouch = pic(lab(200, 30, 'lớp ngoài cùng chạm nhau', 'the outer shells meet', AMBER, 18) +
    atom(144, 122, 11, 22, 18, AMBER, '+') + atom(254, 122, 17, 22, 18, AMBER, '+') +
    lab(200, 222, 'lớp trong, hạt nhân: nằm sâu', 'inner shells, nucleus: tucked away', MUTED, 18), 250);
  function fizz(cx, y, n) { var s = ''; for (var i = 0; i < n; i++) s += '<circle cx="' + (cx - 30 + (i * 17) % 60) + '" cy="' + (y - (i * 11) % 26) + '" r="' + (3 + i % 3) + '" fill="#fff" stroke="' + BLUE + '" stroke-width="1.5"/>'; return s; }
  var picNaK = pic(atom(100, 92, 11, 22, 17, AMBER) + atom(290, 92, 19, 20, 16, AMBER) +
    lab(100, 186, 'sodium: 1', 'sodium: 1', INK, 18) + lab(290, 186, 'potassium: 1', 'potassium: 1', INK, 18) +
    lab(200, 222, 'cả hai phản ứng mạnh với nước', 'both react strongly with water', TEAL, 18), 252);
  var picNaMg = pic(lab(200, 24, 'với nước lạnh', 'in cold water', TEAL, 18) + atom(100, 118, 11, 22, 18, AMBER) + atom(300, 118, 12, 22, 18, AMBER) +
    lab(100, 202, 'sodium', 'sodium', INK, 18) + lab(300, 202, 'magnesium', 'magnesium', INK, 18) +
    lab(100, 226, '1 → mạnh', '1 → strong', AMBER, 18) + lab(300, 226, '2 → rất chậm', '2 → very slow', AMBER, 18), 256);
  var picNoble = pic(atom(100, 100, 10, 26, 22, PURPLE) + atom(290, 100, 18, 22, 18, PURPLE) +
    T(100, 192, 'neon: 2, 8', 'neon: 2, 8', { size: 18, weight: 700, fill: INK }) + T(290, 192, 'argon: 2, 8, 8', 'argon: 2, 8, 8', { size: 18, weight: 700, fill: INK }) +
    lab(200, 226, 'đầy 8: rất bền, gần như không phản ứng', 'full 8: very stable, hardly reacts', PURPLE, 18), 256);

  /* key-point pictures */
  var picArK = pic(tile(60, 40, 100, 100, 'Ar', KIND_FILL.noble, 18, 36) + T(110, 128, '40', '40', { size: 18, weight: 700, fill: INK }) +
    tile(240, 40, 100, 100, 'K', KIND_FILL.metal, 19, 36) + T(290, 128, '39', '39', { size: 18, weight: 700, fill: INK }) +
    arrow(170, 90, 230, 90, MUTED, 4) +
    lab(200, 178, 'Z: 18 → 19 ✓ (thứ tự đúng)', 'Z: 18 → 19 ✓ (the real order)', '#15803d', 18) + lab(200, 224, 'khối lượng: 40 > 39', 'mass: 40 > 39', RED, 18), 250);
  var picRowCol = pic(grid20(24, 20, 38, function (z) { var p = posOf(z); return p[1] === 2 ? '#fde68a' : p[0] === 0 ? '#e9d5ff' : '#fff'; }) +
    '<rect x="20" y="92" width="306" height="40" rx="8" fill="none" stroke="' + AMBER + '" stroke-width="3.5"/>' +
    '<rect x="20" y="16" width="42" height="154" rx="8" fill="none" stroke="' + PURPLE + '" stroke-width="3.5"/>' +
    lab(364, 110, 'chu kì', 'period', AMBER, 18) + lab(356, 156, '= số lớp', '= shells', AMBER, 18) +
    lab(42, 196, 'nhóm', 'group', PURPLE, 18) + lab(200, 196, '= số electron ngoài cùng', '= outer electrons', PURPLE, 18), 230);
  var picKinds = pic(grid20(14, 24, 32, function (z) { return KIND_FILL[KIND[z - 1]]; }) +
    [['metal', 'kim loại', 'metal', 46], ['nonmetal', 'phi kim', 'non-metal', 104], ['noble', 'khí hiếm', 'noble gas', 162]].map(function (k) {
      return '<rect x="274" y="' + (k[3] - 15) + '" width="20" height="20" rx="3" fill="' + KIND_FILL[k[0]] + '" stroke="' + INK + '" stroke-width="2"/>' + T(301, k[3], k[1], k[2], { size: 18, weight: 700, fill: INK, anchor: 'start' });
    }).join(''), 200);

  /* summary map */
  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 632" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="632" rx="16" fill="#f8fafc"/>' +
      '<path d="M16,44 V562 M16,160 H28 M16,294 H28 M16,428 H28 M16,562 H28" fill="none" stroke="' + GREY + '" stroke-width="4"/>' +
      '<rect x="12" y="12" width="376" height="68" rx="16" fill="#ccfbf1" stroke="' + TEAL + '" stroke-width="4"/>' +
      T(200, 40, 'BẢNG TUẦN HOÀN: Z tăng dần', 'PERIODIC TABLE: Z goes up', { size: 20, weight: 800, fill: '#134e4a' });
    function frame(i, inner, vi, en) {
      var y = 98 + i * 134;
      s += '<rect x="28" y="' + y + '" width="360" height="124" rx="16" fill="#fff" stroke="' + GREY + '" stroke-width="3"/>' + inner(y + 62) + T(298, y + 36, vi, en, { size: 18, weight: 700, fill: INK });
    }
    frame(0, function (c) {
      return '<ellipse cx="90" cy="' + c + '" rx="54" ry="48" fill="#ccfbf1" stroke="' + TEAL + '" stroke-width="2.5" stroke-dasharray="6 5"/>' +
        [[72, -18], [108, -18], [72, 18], [108, 18]].map(function (a) { return '<circle cx="' + a[0] + '" cy="' + (c + a[1]) + '" r="15" fill="#fee2e2" stroke="' + RED + '" stroke-width="2"/>' + T(a[0], c + a[1] + 6, '8', '8', { size: 18, weight: 800, fill: RED }); }).join('') +
        tile(154, c - 26, 52, 52, 'O', '#fff', 0, 32);
    }, ['Nguyên tố:', 'cùng số proton'], ['Element: same', 'proton number']);
    frame(1, function (c) {
      return tile(76, c - 52, 88, 104, 'Mg', KIND_FILL.metal, 12, 32) + T(120, c + 42, '24', '24', { size: 18, weight: 700, fill: INK });
    }, ['Ô: Z, kí hiệu,', 'khối lượng'], ['Cell: Z, symbol,', 'mass']);
    frame(2, function (c) {
      return [11, 12, 13].map(function (z, i) { return atom(66 + i * 60, c - 10, z, 11, 7.5, null, '').replace(/r="5"/g, 'r="3.5"') + T(66 + i * 60, c + 44, FIRST[z - 1], FIRST[z - 1], { size: 18, weight: 800, fill: INK }); }).join('');
    }, ['Chu kì =', 'số lớp electron'], ['Period =', 'number of shells']);
    frame(3, function (c) {
      return [[11, 76], [19, 160]].map(function (a) { return atom(a[1], c - 12, a[0], 13, a[0] === 11 ? 9 : 8, AMBER, '').replace(/r="5"/g, 'r="4"') + T(a[1], c + 48, FIRST[a[0] - 1], FIRST[a[0] - 1], { size: 18, weight: 800, fill: INK }); }).join('');
    }, ['Nhóm A =', 'số e ngoài cùng'], ['A-group =', 'outer electrons']);
    return s + '</svg>';
  })();

  /* Added 11/12/2026 (idea only from PhET Interactive Simulations, University of Colorado Boulder, "Build an Atom", HTML latest released from 29/03/2026, CC BY-NC 4.0, https://phet.colorado.edu/en/simulations/build-an-atom; words and pictures our own) */
  var figAddProtonMg = pic(box(32, 48, 114, 120, '#eff6ff', '#1d4ed8') +
    T(89, 80, '12', '12', { size: 22, weight: 800, fill: '#1d4ed8' }) + T(89, 124, 'Mg', 'Mg', { size: 34, weight: 900, fill: INK }) +
    T(89, 156, '12 p', '12 p', { size: 20, weight: 700, fill: RED }) +
    arrow(154, 108, 246, 108, TEAL, 4) +
    T(200, 90, '+ 1 p', '+ 1 p', { size: 20, weight: 800, fill: TEAL }) + T(200, 140, '+ 1 e', '+ 1 e', { size: 20, weight: 800, fill: TEAL }) +
    box(254, 48, 114, 120, '#fef3c7', AMBER) +
    T(311, 80, '13', '13', { size: 22, weight: 800, fill: AMBER }) + T(311, 124, '?', '?', { size: 34, weight: 900, fill: INK }) +
    T(311, 156, '13 p', '13 p', { size: 20, weight: 700, fill: RED }), 220);
  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.1 "Chemical Reactions & Matter", CC BY-NC 4.0; words and pictures our own) */
  var figNvsO = pic(box(24, 34, 152, 152, '#ecfeff', TEAL) +
    T(100, 90, 'N', 'N', { size: 44, weight: 900, fill: INK }) + T(100, 132, '7 p', '7 p', { size: 24, weight: 800, fill: RED }) +
    T(100, 166, '14 amu', '14 amu', { size: 22, weight: 700, fill: MUTED }) +
    T(200, 122, '≠', '≠', { size: 34, weight: 800, fill: MUTED }) +
    box(224, 34, 152, 152, '#eff6ff', '#1d4ed8') +
    T(300, 90, 'O', 'O', { size: 44, weight: 900, fill: INK }) + T(300, 132, '8 p', '8 p', { size: 24, weight: 800, fill: RED }) +
    T(300, 166, '16 amu', '16 amu', { size: 22, weight: 700, fill: MUTED }), 220);

  KL.registerLesson({
    id: 'c7-elements',
    version: 7,
    minutes: 40,
    summary: { vi: 'Vì sao sodium và potassium "tính nết" giống nhau, còn sodium với magnesium đứng sát nhau lại khác hẳn? Bí mật nằm ở lớp electron ngoài cùng.', en: 'Why do sodium and potassium behave alike, while neighbours sodium and magnesium do not? The secret is the outer electron shell.' },

    terms: [
      { vi: 'nguyên tố hoá học', en: 'chemical element' },
      { vi: 'kí hiệu hoá học', en: 'chemical symbol' },
      { vi: 'số hiệu nguyên tử', en: 'atomic number', note: { vi: 'bằng số proton, kí hiệu Z', en: 'equals the number of protons, written Z' } },
      { vi: 'khối lượng nguyên tử', en: 'atomic mass' },
      { vi: 'bảng tuần hoàn', en: 'periodic table' },
      { vi: 'chu kì', en: 'period', note: { vi: 'một hàng ngang của bảng', en: 'a row of the table' } },
      { vi: 'nhóm', en: 'group', note: { vi: 'một cột của bảng', en: 'a column of the table' } },
      { vi: 'electron lớp ngoài cùng', en: 'outer electrons', note: { vi: 'tiếng Anh còn gọi là valence electrons', en: 'also called valence electrons' } },
      { vi: 'kim loại', en: 'metal' },
      { vi: 'phi kim', en: 'non-metal' },
      { vi: 'khí hiếm', en: 'noble gas' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Nguyên tố và kí hiệu hoá học', en: 'Elements and chemical symbols' },
        url: 'https://www.youtube.com/watch?v=LI-vRqgYPQo' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Ô nguyên tố, nhóm và chu kì', en: 'Elements, groups and periods' },
        url: 'https://www.youtube.com/watch?v=9r_mZIms_KA' },
      { kind: 'video', lang: 'en', source: 'FuseSchool - Global Education', verified: '2026-11-30',
        title: { vi: 'Chu kì và nhóm trong bảng tuần hoàn', en: 'Periods and groups in the periodic table' },
        url: 'https://www.youtube.com/watch?v=7mLPC74GHMo' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Thí nghiệm sodium, potassium với nước (chỉ xem, không tự làm)', en: 'Sodium and potassium in water demonstrations (watch only, never try)' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('alkali metals in water demonstration lithium sodium potassium') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Trong một thí nghiệm do thầy cô làm (tuyệt đối không tự làm ở nhà), người ta thả một mẩu sodium nhỏ vào nước lạnh. Mẩu sodium chạy vòng vòng và sủi bọt mạnh. Mẩu potassium còn dữ dội hơn, có khi bốc cháy. Còn magnesium, đứng ngay cạnh sodium trong bảng tuần hoàn và nặng gần bằng sodium, thì gần như nằm yên.', en: 'In a demonstration done by a teacher (never try it at home), a small piece of sodium dropped into cold water races around, fizzing hard. Potassium is even more violent and can catch fire. But magnesium, right next to sodium in the periodic table and almost as heavy, just about sits still.' },
        figure: { svg: figHook,
          alt: { vi: 'Ba cốc nước: sodium sủi bọt mạnh, potassium sủi mạnh hơn và có ngọn lửa, magnesium gần như yên.', en: 'Three beakers of water: sodium fizzes hard, potassium fizzes harder with a flame, magnesium is almost calm.' } },
        prompt: { vi: 'Theo con, hai nguyên tố có "tính nết" giống nhau thường có điểm chung gì?', en: 'What do you think two elements that behave alike usually have in common?' },
        options: [
          { text: { vi: 'Đứng sát nhau trong bảng (số proton liền nhau).', en: 'They stand next to each other in the table (neighbouring proton numbers).' } },
          { text: { vi: 'Có khối lượng nguyên tử gần bằng nhau.', en: 'Their atomic masses are about the same.' } },
          { text: { vi: 'Có cùng số electron ở lớp ngoài cùng.', en: 'They have the same number of electrons in the outer shell.' } }
        ],
        answer: 2,
        reveal: { vi: 'Sodium (2, 8, **1**) và potassium (2, 8, 8, **1**) đều có **1 electron lớp ngoài cùng**, nên chúng nằm cùng một cột và phản ứng giống nhau. Magnesium (2, 8, **2**) đứng sát sodium, nặng gần bằng sodium (24 so với 23 amu), nhưng có 2 electron ngoài cùng nên "tính nết" khác hẳn. Đứng gần hay nặng gần bằng không quan trọng bằng lớp ngoài cùng.', en: 'Sodium (2, 8, **1**) and potassium (2, 8, 8, **1**) both have **1 outer electron**, so they sit in the same column and react alike. Magnesium (2, 8, **2**) stands right next to sodium and weighs almost the same (24 vs 23 amu), but with 2 outer electrons it behaves quite differently. Being close or equally heavy matters less than the outer shell.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Đây là 20 nguyên tố đầu tiên, xếp theo đúng kiểu của bảng tuần hoàn. Bấm vào một ô để thấy nguyên tử của nó xếp electron thế nào. Con dùng nút **Tô màu theo** để tìm quy luật, xem vì sao mỗi nguyên tố nằm ở hàng này, cột kia.', en: 'Here are the first 20 elements, laid out just like the periodic table. Tap a cell to see how its atom arranges its electrons. Use **Colour by** to hunt for the pattern: why does each element sit in this row and that column?' },
        widget: 'c7-elements/table',
        tasks: [
          { id: 'open', auto: true, text: { vi: 'Mở ít nhất 3 ô bất kì và xem sơ đồ lớp electron của chúng.', en: 'Open at least 3 cells and look at their electron shell diagrams.' } },
          { id: 'shells', auto: true, text: { vi: 'Tô màu theo **số lớp electron**. Các ô cùng màu nằm theo hàng hay theo cột?', en: 'Colour by **number of shells**. Do same-colour cells run along rows or down columns?' } },
          { id: 'outer', auto: true, text: { vi: 'Tô màu theo **electron lớp ngoài cùng**. Lần này các ô cùng màu nằm theo hàng hay theo cột?', en: 'Colour by **outer electrons**. This time, do same-colour cells run along rows or down columns?' } },
          { id: 'family', auto: true, text: { vi: 'Mở sodium (Na) và potassium (K). Chúng giống nhau ở điểm nào? Mở cả magnesium (Mg) để so sánh.', en: 'Open sodium (Na) and potassium (K). What do they share? Open magnesium (Mg) too, to compare.' } },
          { id: 'mystery', auto: true, text: { vi: 'Chơi **Nguyên tố bí ẩn**. Chỉ nhìn sơ đồ electron, con hãy đặt đúng 3 nguyên tố vào ô của chúng.', en: 'Play **Mystery element**: from the electron diagram alone, place 3 elements in their cells.' } }
        ],
        phet: {
          sim: 'build-an-atom', locale: 'vi',
          title: { vi: 'Tạo dựng nguyên tử', en: 'Build an Atom' },
          task: { vi: 'Chọn màn thứ hai, **Kí hiệu** (Symbol). Lắp nguyên tử và nhìn ô kí hiệu cùng bảng tuần hoàn nhỏ ở góc. Thêm loại hạt nào thì ô sáng lên nhảy sang nguyên tố khác?', en: 'Open the second screen, **Symbol**. Build atoms and watch the symbol box and the small periodic table in the corner: adding which particle makes the highlight jump to another element?' }
        }
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Ở bài Nguyên tử, con đã thấy: chỉ khi đổi **số proton** thì tên nguyên tố mới đổi. Thêm neutron hay thêm bớt electron, tên vẫn giữ nguyên. Từ đó ta định nghĩa được nguyên tố.', en: 'In The atom you saw that only changing the **number of protons** changes the element\'s name. Adding neutrons or adding and removing electrons keeps the name. That lets us define an element.' } },
          { type: 'chain', title: { vi: 'Nguyên tố hoá học là gì?', en: 'What is a chemical element?' }, items: [
            { svg: picOxy, alt: { vi: 'Ba hạt nhân đều có 8 proton, với 8, 9 và 10 neutron. Cả ba đều là oxygen, dù ở trong không khí hay trong nước.', en: 'Three nuclei, each with 8 protons and 8, 9 or 10 neutrons. All three are oxygen, in air or in water.' },
              text: { vi: 'Mọi nguyên tử có 8 proton đều là oxygen, dù có 8, 9 hay 10 neutron, dù ở trong không khí hay trong nước.', en: 'Every atom with 8 protons is oxygen, whether it has 8, 9 or 10 neutrons, whether it is in the air or in water.' } },
            { svg: picSet, alt: { vi: 'Một vòng chứa nhiều nguyên tử, nguyên tử nào cũng có 8 proton: đó là nguyên tố oxygen, Z = 8.', en: 'A ring holding many atoms, each with 8 protons: that is the element oxygen, Z = 8.' },
              text: { vi: 'Vậy **nguyên tố hoá học** là tập hợp những nguyên tử có cùng số proton. Số proton gọi là **số hiệu nguyên tử** (Z).', en: 'So a **chemical element** is the set of all atoms with the same number of protons. That number is the **atomic number** (Z).' } },
            { svg: picTable118, alt: { vi: 'Hình dạng bảng tuần hoàn đầy đủ: 118 ô, từ Z = 1 ở góc trên bên trái đến Z = 118 ở cuối hàng thứ bảy.', en: 'The shape of the full periodic table: 118 cells, from Z = 1 at the top left to Z = 118 at the end of the seventh row.' },
              text: { vi: 'Người ta biết 118 nguyên tố: 118 "loại" nguyên tử, từ Z = 1 đến Z = 118. Mọi chất đều tạo từ chúng.', en: '118 elements are known, meaning 118 "kinds" of atom, from Z = 1 to Z = 118. Every substance is made from them.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Nguyên tố với nguyên tử là một; nguyên tố cũng là chất."** Không. Nguyên tử là **một hạt**; nguyên tố là **một loại** hạt (như "loài mèo" và "một con mèo"). Nguyên tố oxygen có trong khí oxygen, nước và cát: ba chất khác hẳn.', en: '**"Element and atom are the same; an element is a substance."** No. An atom is **one particle**; an element is **one kind** of particle (like "the cat species" and "one cat"). The element oxygen is in oxygen gas, in water and in sand: three very different substances.' } },
          { type: 'chain', title: { vi: 'Kí hiệu hoá học', en: 'Chemical symbols' }, items: [
            { svg: picCaps, alt: { vi: 'Bốn ô kí hiệu: H, O có 1 chữ; Ca, Cl có 2 chữ. Chữ đầu luôn viết hoa, chữ sau viết thường.', en: 'Four symbol tiles: H and O have 1 letter; Ca and Cl have 2. The first letter is always a capital, the second lower case.' },
              text: { vi: 'Mỗi nguyên tố có một **kí hiệu**: 1 hoặc 2 chữ cái, chữ đầu **viết hoa**, chữ sau viết thường. H, O, Ca, Cl.', en: 'Each element has a **symbol**: 1 or 2 letters, the first a **capital**, the second lower case. H, O, Ca, Cl.' } },
            { svg: picCo, alt: { vi: 'Co (một ô) là cobalt. CO (hai ô C và O) là carbon và oxygen đi cùng nhau.', en: 'Co (one tile) is cobalt. CO (two tiles, C and O) is carbon and oxygen together.' },
              text: { vi: 'Viết đúng hoa thường rất quan trọng: Co là nguyên tố cobalt, còn CO là hai nguyên tố carbon và oxygen đi cùng nhau.', en: 'Capitals matter: Co is the element cobalt, but CO is two elements, carbon and oxygen, together.' } },
            { svg: picLatin, alt: { vi: 'Ba ô: sodium là Na (natrium), potassium là K (kalium), bạc là Ag (argentum).', en: 'Three tiles: sodium is Na (natrium), potassium is K (kalium), silver is Ag (argentum).' },
              text: { vi: 'Nhiều kí hiệu lấy từ **tên Latin** cổ: Na (natrium), K (kalium), Cu (cuprum), Ag (argentum).', en: 'Many symbols come from old **Latin names**: Na (natrium), K (kalium), Cu (cuprum), Ag (argentum).' } },
            { svg: picOldName, alt: { vi: 'Tên Latin natrium cho kí hiệu Na và tên cũ natri; kalium cho kí hiệu K và tên cũ kali.', en: 'The Latin name natrium gives the symbol Na and the old Vietnamese name natri; kalium gives K and kali.' },
              text: { vi: 'Kí hiệu không phải viết tắt tên Việt hay Anh. Tên cũ "natri", "kali" trong sách cũ cũng từ tên Latin ấy.', en: 'A symbol is not short for the Vietnamese or English name. The old names "natri" and "kali" in older books come from those Latin names too.' } }
          ] },
          { type: 'check', question: { id: 'c-symbol', type: 'mcq',
            prompt: { vi: 'Kí hiệu hoá học của potassium là gì?', en: 'What is the chemical symbol of potassium?' },
            options: [
              { text: { vi: 'K', en: 'K' }, correct: true, feedback: { vi: 'K đến từ tên Latin kalium. Không phải mọi kí hiệu đều giống tên tiếng Anh.', en: 'K comes from the Latin name kalium. Not every symbol matches the English name.' } },
              { text: { vi: 'P', en: 'P' }, feedback: { vi: 'P là phosphorus. Nếu lấy chữ đầu tên tiếng Anh thì potassium và phosphorus trùng nhau, nên kí hiệu không thể chỉ là chữ đầu.', en: 'P is phosphorus. Taking the first English letter would make potassium and phosphorus clash, so symbols cannot just be first letters.' } },
              { text: { vi: 'Po', en: 'Po' }, feedback: { vi: 'Po là kí hiệu của một nguyên tố khác (polonium). Kí hiệu potassium lấy từ tên Latin kalium.', en: 'Po belongs to another element (polonium). Potassium\'s symbol comes from the Latin name kalium.' } }
            ],
            explain: { vi: 'Nhiều kí hiệu lấy từ tên Latin: Na (natrium), K (kalium), Cu (cuprum).', en: 'Many symbols come from Latin names: Na (natrium), K (kalium), Cu (cuprum).' } } },
          { type: 'chain', title: { vi: 'Bảng tuần hoàn xếp theo quy luật nào?', en: 'What rule lays out the periodic table?' }, items: [
            { svg: picRowZ, alt: { vi: 'Các ô H 1, He 2, Li 3, Be 4, B 5 nối nhau bằng mũi tên: mỗi ô sau thêm 1 proton và 1 electron.', en: 'Cells H 1, He 2, Li 3, Be 4, B 5 joined by arrows: each next cell has one more proton and one more electron.' },
              text: { vi: 'Xếp theo **số proton tăng dần**: H (1), He (2)... Mỗi nguyên tố sau thêm 1 proton và 1 electron (nguyên tử trung hoà).', en: 'Line the elements up by **increasing proton number**: H (1), He (2)... Each next one has one more proton and one more electron (neutral atom).' } },
            { svg: picNewShell, alt: { vi: 'Neon có các lớp 2, 8. Thêm 1 electron thành sodium 2, 8, 1: electron mới mở lớp thứ ba, bắt đầu hàng mới.', en: 'Neon has shells 2, 8. One more electron gives sodium, 2, 8, 1: the new electron opens a third shell and a new row.' },
              text: { vi: 'Lớp 1 nhận 2, lớp 2 nhận 8, lớp 3 nhận 8. Electron tiếp theo mở **lớp mới**: ta bắt đầu **hàng mới**.', en: 'Shell 1 takes 2, shell 2 takes 8, shell 3 takes 8. The next electron opens **a new shell**: we start **a new row**.' } },
            { svg: picPeriod3, alt: { vi: 'Na, Mg, Al cùng hàng, nguyên tử nào cũng có 3 lớp electron: chu kì 3.', en: 'Na, Mg and Al in one row; each atom has 3 shells: period 3.' },
              text: { vi: 'Vậy mỗi hàng là các nguyên tố **cùng số lớp electron**. Hàng là **chu kì**: số thứ tự chu kì = số lớp electron.', en: 'So each row holds elements with **the same number of shells**. A row is a **period**: period number = number of shells.' } },
            { svg: picGroup1, alt: { vi: 'Li, Na, K cùng cột, nguyên tử nào cũng có 1 electron ở lớp ngoài cùng (tô cam): nhóm IA.', en: 'Li, Na and K in one column; each atom has 1 electron in its outer shell (orange): group IA.' },
              text: { vi: 'Mỗi cột là các nguyên tố **cùng số electron lớp ngoài cùng**. Cột là **nhóm**: số nhóm A = số electron ngoài cùng.', en: 'Each column holds elements with **the same number of outer electrons**. A column is a **group**: A-group number = outer electrons.' } }
          ] },
          { type: 'figure', svg: figPattern,
            alt: { vi: 'Biểu đồ cột hai hàng: số electron lớp ngoài cùng của 20 nguyên tố đầu. Tăng từ 1 đến 2 (H, He), rồi từ 1 đến 8 (Li đến Ne), rồi 1 đến 8 (Na đến Ar), rồi 1, 2 (K, Ca). Khí hiếm tô tím.', en: 'Bar chart in two rows: outer electrons of the first 20 elements. They rise 1 to 2 (H, He), then 1 to 8 (Li to Ne), then 1 to 8 (Na to Ar), then 1, 2 (K, Ca). Noble gases in purple.' },
            caption: { vi: 'Quy luật lặp lại theo chu kì, nên mới có tên "bảng tuần hoàn".', en: 'The pattern repeats period after period: that is where the name "periodic table" comes from.' } },
          { type: 'chain', title: { vi: 'Vì sao cùng nhóm thì "tính nết" giống nhau?', en: 'Why do elements in one group behave alike?' }, items: [
            { svg: picTouch, alt: { vi: 'Hai nguyên tử đứng sát nhau: chỉ hai lớp ngoài cùng (tô cam) chạm vào nhau; lớp trong và hạt nhân nằm sâu bên trong.', en: 'Two atoms side by side: only their outer shells (orange) meet; the inner shells and nuclei stay deep inside.' },
              text: { vi: 'Hai nguyên tử gặp nhau thì **lớp electron ngoài cùng** chạm nhau trước. Lớp trong và hạt nhân nằm sâu, ít tham gia.', en: 'When two atoms meet, their **outer shells** touch first. The inner shells and the nucleus are tucked away and take little part.' } },
            { svg: picNaK, alt: { vi: 'Sodium và potassium đều có 1 electron lớp ngoài cùng; cả hai phản ứng mạnh với nước.', en: 'Sodium and potassium both have 1 outer electron; both react strongly with water.' },
              text: { vi: 'Số electron ngoài cùng quyết định phần lớn cách phản ứng. Sodium và potassium cùng có 1: đều phản ứng mạnh với nước.', en: 'The outer electrons largely decide how an element reacts. Sodium and potassium both have 1: both react strongly with water.' } },
            { svg: picNaMg, alt: { vi: 'Sodium có 1 electron ngoài cùng, phản ứng mạnh với nước lạnh; magnesium có 2, phản ứng rất chậm.', en: 'Sodium has 1 outer electron and reacts strongly with cold water; magnesium has 2 and reacts very slowly.' },
              text: { vi: 'Magnesium có 2 electron ngoài cùng. Dù đứng sát sodium, nó phản ứng với nước lạnh rất chậm.', en: 'Magnesium has 2 outer electrons: though it is right next to sodium, it reacts with cold water very slowly.' } },
            { svg: picNoble, alt: { vi: 'Neon 2, 8 và argon 2, 8, 8: lớp ngoài cùng đầy 8 electron (tô tím), rất bền.', en: 'Neon 2, 8 and argon 2, 8, 8: the outer shell is full with 8 electrons (purple), very stable.' },
              text: { vi: 'Neon và argon có lớp ngoài cùng **đầy 8 electron**, rất bền, nên hầu như không phản ứng: đó là **khí hiếm**.', en: 'Neon and argon have a **full outer shell of 8**, very stable, so they hardly react: they are the **noble gases**.' } }
          ] },
          { type: 'callout', kind: 'model', text: { vi: '"Cùng số electron ngoài cùng thì giống nhau" chỉ gần đúng. Potassium phản ứng mạnh hơn sodium vì electron ngoài cùng ở xa hạt nhân hơn. Quy tắc 2, 8, 8 chỉ dùng cho 20 nguyên tố đầu (lớp 3 chứa được hơn 8).', en: '"Same outer electrons, same behaviour" is an approximate rule. Potassium reacts even more strongly than sodium because its outer electron is further from the nucleus. The 2, 8, 8 rule only covers the first 20 elements (shell 3 can really hold more than 8).' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Bảng tuần hoàn xếp theo khối lượng."** Không. Argon (Z = 18, khoảng 40 amu) nặng hơn potassium (Z = 19, khoảng 39 amu) mà vẫn đứng trước. Xếp theo khối lượng thì argon rơi vào cột kim loại, potassium vào cột khí hiếm.', en: '**"The table is ordered by mass."** No. Argon (Z = 18, about 40 amu) is heavier than potassium (Z = 19, about 39 amu) yet comes first. Ordered by mass, argon would land in a metal column and potassium among the noble gases.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Cùng chu kì (cùng hàng) thì tính chất giống nhau."** Ngược lại: dọc một hàng, tính chất đổi nhiều nhất. Chu kì 3: sodium là kim loại mềm phản ứng mạnh với nước, chlorine là khí độc vàng lục, argon gần như không phản ứng.', en: '**"Elements in the same period (row) behave alike."** The opposite: along a row the properties change the most. Period 3: sodium is a soft metal that reacts with water, chlorine is a poisonous yellow-green gas, argon hardly reacts.' } },
          { type: 'callout', kind: 'tip', text: { vi: 'Hai trường hợp đặc biệt. **Helium** có 2 electron nhưng lớp duy nhất đã đầy, rất bền như khí hiếm, nên ở nhóm **VIIIA**, không phải IIA. **Hydrogen** (1 electron) ở nhóm IA nhưng là chất khí, **phi kim**, không phải kim loại.', en: 'Two special cases. **Helium** has 2 electrons, but its only shell is full and very stable like the noble gases, so it is in group **VIIIA**, not IIA. **Hydrogen** (1 electron) is in group IA but it is a gas, a **non-metal**, not a metal.' } },
          { type: 'figure', svg: figFirst20,
            alt: { vi: 'Bảng 20 nguyên tố đầu, có số nhóm và số chu kì, tô theo loại: kim loại ở bên trái, phi kim ở phía trên bên phải và ô hydrogen, khí hiếm ở cột cuối cùng.', en: 'The first 20 elements with group and period numbers, coloured by kind: metals on the left, non-metals at the upper right plus hydrogen, noble gases in the last column.' },
            caption: { vi: '20 nguyên tố đầu: hàng trên ghi nhóm, bên trái ghi chu kì. Trong bảng đầy đủ 118 nguyên tố, kim loại chiếm phần lớn, ở bên trái và giữa. Phi kim ở góc trên bên phải, còn khí hiếm ở cột cuối. Boron và silicon có vài tính chất nửa kim loại nửa phi kim, nhưng ở bảng rút gọn này, chúng được tô màu như phi kim.', en: 'The first 20 elements: groups along the top, periods down the left. In the full table of 118, metals fill most of the space, on the left and in the middle; non-metals sit at the upper right; noble gases in the last column. Boron and silicon have some properties between metals and non-metals; in this simplified table they are coloured as non-metals.' } },
          { type: 'check', question: { id: 'c-place', type: 'mcq',
            prompt: { vi: 'Nguyên tử của một nguyên tố có các lớp electron 2, 8, 6. Nó nằm ở đâu trong bảng tuần hoàn?', en: 'An element\'s atom has shells 2, 8, 6. Where is it in the periodic table?' },
            options: [
              { text: { vi: 'Chu kì 3, nhóm VIA, vì có 3 lớp và 6 electron ở lớp ngoài cùng', en: 'Period 3, group VIA, because there are 3 shells and 6 electrons in the outer one' }, correct: true, feedback: { vi: '3 lớp electron → chu kì 3; 6 electron lớp ngoài cùng → nhóm VIA. Đó là sulfur (16 electron).', en: '3 shells → period 3; 6 outer electrons → group VIA. That is sulfur (16 electrons).' } },
              { text: { vi: 'Chu kì 6, nhóm IIIA, vì con số 6 cho biết số lớp electron', en: 'Period 6, group IIIA, because the number 6 tells the number of shells' }, feedback: { vi: 'Con đã đảo hai con số. Đếm lại nhé: chu kì là số **lớp electron**, nhóm A là số electron **lớp ngoài cùng**. Tự đếm hai số đó rồi chọn lại.', en: 'You swapped the two numbers. Count again: the period is the number of **shells**, the A-group is the number of **outer** electrons. Count both yourself, then choose again.' } },
              { text: { vi: 'Chu kì 3, nhóm VIIIA, vì lớp thứ hai bên trong đã đầy 8 electron', en: 'Period 3, group VIIIA, because the inner second shell is full with 8 electrons' }, feedback: { vi: 'Nhóm A theo số electron ở lớp **ngoài cùng** (ở đây là 6), không phải lớp bên trong. Các khí hiếm mới có lớp ngoài cùng đầy 8.', en: 'The A-group follows the electrons in the **outermost** shell (here 6), not an inner shell. Only the noble gases have an outer shell full with 8.' } }
            ],
            explain: { vi: 'Số lớp electron → chu kì. Số electron lớp ngoài cùng → nhóm A (trừ helium).', en: 'Number of shells → period. Number of outer electrons → A-group (except helium).' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: { vi: 'Sơ đồ: bảng tuần hoàn ở trên cùng, xếp theo Z (số proton) tăng dần. Bốn nhánh: nguyên tố là các nguyên tử cùng số proton (ví dụ oxygen, kí hiệu O); ô nguyên tố ghi số hiệu, kí hiệu, khối lượng (ví dụ Mg: 12, 24); chu kì bằng số lớp electron (Na, Mg, Al có 3 lớp); nhóm bằng số electron lớp ngoài cùng (Na và K có 1).', en: 'Map: the periodic table at the top, ordered by increasing Z (proton number). Four branches: an element is all atoms with the same proton number (for example oxygen, symbol O); a cell gives atomic number, symbol and mass (for example Mg: 12, 24); the period equals the number of shells (Na, Mg, Al have 3); the group equals the outer electrons (Na and K have 1).' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picSet, alt: { vi: 'Các nguyên tử cùng 8 proton: nguyên tố oxygen, Z = 8.', en: 'Atoms that all have 8 protons: the element oxygen, Z = 8.' },
            text: { vi: 'Nguyên tố: các nguyên tử cùng số proton (số hiệu Z).', en: 'An element: all atoms with the same proton number (atomic number Z).' } },
          { svg: picLatin, alt: { vi: 'Na từ natrium, K từ kalium, Ag từ argentum.', en: 'Na from natrium, K from kalium, Ag from argentum.' },
            text: { vi: 'Kí hiệu 1–2 chữ, chữ đầu viết hoa; nhiều kí hiệu từ tên Latin.', en: 'A symbol has 1-2 letters, the first a capital; many come from Latin names.' } },
          { svg: picArK, alt: { vi: 'Argon (Z = 18, 40 amu) đứng trước potassium (Z = 19, 39 amu): xếp theo Z, không theo khối lượng.', en: 'Argon (Z = 18, 40 amu) comes before potassium (Z = 19, 39 amu): ordered by Z, not by mass.' },
            text: { vi: 'Bảng xếp theo số proton tăng dần, không theo khối lượng.', en: 'The table is ordered by increasing proton number, not by mass.' } },
          { svg: picRowCol, alt: { vi: '20 nguyên tố đầu: một hàng (chu kì) tô vàng, một cột (nhóm) tô tím.', en: 'The first 20 elements: one row (period) in yellow, one column (group) in purple.' },
            text: { vi: 'Chu kì = số lớp; nhóm A = số electron ngoài cùng (trừ helium).', en: 'Period = number of shells; A-group = outer electrons (except helium).' } },
          { svg: picNaK, alt: { vi: 'Sodium và potassium cùng 1 electron ngoài cùng, cùng phản ứng mạnh với nước.', en: 'Sodium and potassium share 1 outer electron and both react strongly with water.' },
            text: { vi: 'Cùng nhóm, cùng số electron ngoài cùng: tính chất giống nhau.', en: 'Same group, same outer electrons: similar behaviour.' } },
          { svg: picKinds, alt: { vi: '20 nguyên tố đầu tô theo loại: kim loại bên trái, phi kim phía trên bên phải, khí hiếm cột cuối.', en: 'The first 20 elements coloured by kind: metals on the left, non-metals upper right, noble gases in the last column.' },
            text: { vi: 'Kim loại bên trái, phi kim trên bên phải, khí hiếm cột cuối.', en: 'Metals on the left, non-metals upper right, noble gases in the last column.' } }
        ],
        links: [
          { lesson: 'c7-atom', note: { vi: 'Số proton (bài Nguyên tử) quyết định ô; cách xếp lớp 2, 8, 8 quyết định hàng và cột.', en: 'The proton number (The atom) decides the cell; the 2, 8, 8 shell filling decides the row and column.' } },
          { lesson: 'c7-molecules', note: { vi: 'Lớp ngoài cùng đầy của khí hiếm giải thích vì sao nguyên tử khác liên kết với nhau.', en: 'The full outer shell of the noble gases explains why other atoms bond.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-mass-order', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bình nói: "Bảng tuần hoàn xếp nguyên tố theo khối lượng, nên nguyên tố sau bao giờ cũng nặng hơn nguyên tố trước." Bằng chứng nào cho thấy Bình sai? (Khối lượng đã cho sẵn, con không cần nhớ.)', en: 'Binh says: "The periodic table orders elements by mass: each element is always heavier than the one before." What evidence shows Binh is wrong? (The masses are given; you do not need to memorise them.)' },
            options: [
              { text: { vi: 'Tellurium (128 amu) đứng trước iodine (127 amu)', en: 'Tellurium (128 amu) sits before iodine (127 amu)' }, correct: true, feedback: { vi: 'Đúng. Tellurium nặng hơn mà vẫn đứng trước, vì có 52 proton còn iodine có 53.', en: 'Right. Tellurium is heavier yet comes first, because it has 52 protons and iodine 53.' } },
              { text: { vi: 'Hydrogen là nguyên tố nhẹ nhất, đứng đầu bảng', en: 'Hydrogen is the lightest element and sits first' }, feedback: { vi: 'Điều này đúng nhưng lại hợp với ý của Bình, nên không chứng minh Bình sai. Cần một cặp mà nặng hơn vẫn đứng trước.', en: 'True, but it fits Binh\'s idea, so it does not prove him wrong. You need a pair where the heavier one comes first.' } },
              { text: { vi: 'Magnesium (24 amu) đứng sau sodium (23 amu)', en: 'Magnesium (24 amu) comes after sodium (23 amu)' }, feedback: { vi: 'Ở cặp này khối lượng tăng theo đúng thứ tự, nên nó không bác bỏ được Bình. Một ví dụ chứng minh Bình sai thì phải đi ngược với ý của Bình.', en: 'Here the mass does go up in order, so it cannot disprove Binh. A counter-example must go against his claim.' } }
            ],
            explain: { vi: 'Thường thì số proton tăng thì khối lượng cũng tăng, nhưng không phải lúc nào cũng vậy. Quy tắc thật là xếp theo số proton.', en: 'Usually more protons also means more mass, but not always. The real rule is ordering by proton number.' } },

          { id: 'p-family', type: 'mcq', kind: 'connect',
            prompt: { vi: 'Nguyên tử chlorine có các lớp electron 2, 8, 7. Nguyên tố nào dưới đây có tính chất hoá học giống chlorine nhất?', en: 'A chlorine atom has shells 2, 8, 7. Which element below behaves most like chlorine chemically?' },
            options: [
              { text: { vi: 'Fluorine (2, 7)', en: 'Fluorine (2, 7)' }, correct: true, feedback: { vi: 'Cùng 7 electron lớp ngoài cùng nên cùng nhóm VIIA. Thật vậy, fluorine và chlorine đều là phi kim phản ứng rất mạnh.', en: 'Same 7 outer electrons, so the same group VIIA. Indeed fluorine and chlorine are both very reactive non-metals.' } },
              { text: { vi: 'Sulfur (2, 8, 6)', en: 'Sulfur (2, 8, 6)' }, feedback: { vi: 'Sulfur đứng ngay cạnh chlorine, cùng 3 lớp. Nhưng cùng hàng không có nghĩa là giống tính, vì số electron ngoài cùng khác nhau (6 và 7).', en: 'Sulfur is right next to chlorine, with the same 3 shells. But the same row does not mean alike; the outer electrons differ (6 vs 7).' } },
              { text: { vi: 'Argon (2, 8, 8)', en: 'Argon (2, 8, 8)' }, feedback: { vi: 'Argon chỉ hơn chlorine 1 proton, nhưng lớp ngoài cùng đã đầy 8 nên nó là khí hiếm, gần như không phản ứng. Chlorine thì phản ứng rất mạnh.', en: 'Argon has just one more proton, but its outer shell is full with 8, so it is a noble gas that hardly reacts. Chlorine reacts very strongly.' } }
            ],
            explain: { vi: 'Muốn đoán hai nguyên tố có giống tính không, hãy so số electron lớp ngoài cùng, không so vị trí sát nhau hay khối lượng.', en: 'To guess whether two elements behave alike, compare their outer electrons, not how close they sit or how heavy they are.' } },

          { id: 'p-plus-one', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu thêm 1 proton (và 1 electron) vào nguyên tử argon (2, 8, 8), ta được nguyên tố nào, đứng ở đâu?', en: 'If you add 1 proton (and 1 electron) to an argon atom (2, 8, 8), which element do you get, and where does it sit?' },
            options: [
              { text: { vi: 'Potassium, đầu chu kì 4, nhóm IA', en: 'Potassium, start of period 4, group IA' }, correct: true, feedback: { vi: '19 proton là potassium. Lớp 3 đã có 8 electron, mức tối đa trong mô hình 20 nguyên tố đầu, nên electron thứ 19 mở lớp thứ 4, tức là sang hàng mới. Nó có 1 electron ngoài cùng nên vào nhóm IA.', en: '19 protons is potassium. Shell 3 already has 8 electrons, the maximum in this model of the first 20 elements, so electron 19 opens shell 4: a new row, and with 1 outer electron it goes to group IA.' } },
              { text: { vi: 'Vẫn là argon, chỉ nặng hơn', en: 'Still argon, just heavier' }, feedback: { vi: 'Thêm neutron mới chỉ làm nặng hơn. Thêm proton là đổi nguyên tố, như con thấy ở bài Nguyên tử.', en: 'Adding a neutron only makes it heavier. Adding a proton changes the element, as you saw in The atom.' } },
              { text: { vi: 'Một nguyên tố ở chu kì 3, nhóm IXA (cột thứ 9)', en: 'An element in period 3, group IXA (a 9th column)' }, feedback: { vi: 'Lớp thứ 3 (với 20 nguyên tố đầu) chỉ nhận 8 electron. Electron mới phải sang lớp mới, nên không có cột thứ 9 ở chu kì 3.', en: 'For the first 20 elements shell 3 takes only 8 electrons. The new electron must start a new shell, so there is no 9th column in period 3.' } }
            ],
            explain: { vi: 'Sau mỗi khí hiếm, lớp ngoài cùng đã có cách xếp rất bền (8 electron, riêng helium là 2), nên nguyên tố tiếp theo mở lớp mới và bắt đầu chu kì mới ở nhóm IA.', en: 'After every noble gas the outer shell has a very stable arrangement (8 electrons, or 2 for helium), so the next element opens a new shell and starts a new period in group IA.' } },

          { id: 'p-symbol', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Vì sao kí hiệu của iron (sắt) là Fe chứ không phải I?', en: 'Why is the symbol of iron Fe and not I?' },
            options: [
              { text: { vi: 'Vì kí hiệu lấy từ tên Latin của sắt là ferrum', en: 'Because the symbol comes from iron\'s Latin name, ferrum' }, correct: true, feedback: { vi: 'Đúng, Fe lấy từ ferrum. Hơn nữa, I đã là kí hiệu của iodine.', en: 'Right: Fe is from ferrum. Besides, I is already the symbol for iodine.' } },
              { text: { vi: 'Vì Fe là hai chữ cái đầu của tên tiếng Anh', en: 'Because Fe is the first two letters of its English name' }, feedback: { vi: 'Tên tiếng Anh của sắt là "iron", bắt đầu bằng I và R chứ không phải F và E. Kí hiệu hoá học dùng chung cho cả thế giới, và nhiều kí hiệu lấy từ tên Latin.', en: 'The English name is "iron", which starts with I and R, not F and E. Chemical symbols are shared by the whole world and many come from Latin names.' } },
              { text: { vi: 'Vì kí hiệu được chọn ngẫu nhiên, chỉ cần không trùng nhau', en: 'Because symbols are picked at random, as long as they do not clash' }, feedback: { vi: 'Không phải ngẫu nhiên. Phần lớn kí hiệu đến từ tên Latin hoặc tên quốc tế của nguyên tố, như Na (natrium), Cu (cuprum).', en: 'Not random: most symbols come from the Latin or international name, like Na (natrium), Cu (cuprum).' } }
            ],
            explain: { vi: 'Kí hiệu hoá học là ngôn ngữ chung của thế giới, và nhiều kí hiệu lấy từ tên Latin.', en: 'Chemical symbols are a worldwide language; many come from Latin names.' } },

          { id: 'p-count', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một nguyên tố nằm ở chu kì 4, nhóm IIA. Hỏi vỏ nguyên tử trung hoà của nó có tổng cộng mấy electron?', en: 'An element sits in period 4, group IIA. How many electrons in total are in its neutral atom?' },
            answer: 20, tolerance: 0,
            commonErrors: [
              { value: 6, feedback: { vi: 'Con đã cộng số chu kì với số nhóm (4 + 2). Hãy xếp các lớp ra: có 4 lớp, lớp ngoài cùng có 2, ba lớp trong lần lượt là 2, 8, 8.', en: 'You added the period and group numbers (4 + 2). List the shells instead: 4 shells, 2 in the outer one, and 2, 8, 8 inside.' } },
              { value: 2, feedback: { vi: '2 chỉ là số electron lớp ngoài cùng. Ba lớp bên trong còn chứa 2, 8 và 8 electron nữa.', en: '2 is only the outer shell. The three inner shells hold 2, 8 and 8 more electrons.' } },
              { value: 12, feedback: { vi: 'Con mới tính 3 lớp (2 + 8 + 2 = 12). Chu kì 4 có tới 4 lớp electron: 2, 8, 8, 2.', en: 'That only counts 3 shells (2 + 8 + 2 = 12). Period 4 has 4 shells: 2, 8, 8, 2.' } }
            ],
            wrongFeedback: { vi: 'Chu kì 4: có 4 lớp (2, 8, 8 và lớp ngoài cùng). Nhóm IIA: lớp ngoài cùng có 2 electron. Cộng cả 4 lớp lại nhé.', en: 'Period 4: four shells (2, 8, 8 and the outer shell). Group IIA: 2 outer electrons. Add all four shells.' },
            explain: { vi: '2 + 8 + 8 + 2 = 20 electron, tức 20 proton: đó là calcium (Ca).', en: '2 + 8 + 8 + 2 = 20 electrons, so 20 protons: it is calcium (Ca).' } },

          { id: 'p-same-element', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Nguyên tử A có 17 proton, 18 neutron. Nguyên tử B có 17 proton, 20 neutron. A và B có thuộc cùng một nguyên tố không?', en: 'Atom A has 17 protons and 18 neutrons. Atom B has 17 protons and 20 neutrons. Do A and B belong to the same element?' },
            options: [
              { text: { vi: 'Có, cả hai đều là chlorine vì cùng 17 proton', en: 'Yes, both are chlorine, because both have 17 protons' }, correct: true, feedback: { vi: 'Nguyên tố được định nghĩa bằng số proton. B chỉ nặng hơn A khoảng 2 amu.', en: 'An element is defined by its proton number. B is just about 2 amu heavier than A.' } },
              { text: { vi: 'Không, vì khối lượng khác nhau', en: 'No, because their masses differ' }, feedback: { vi: 'Khối lượng khác vì số neutron khác, nhưng neutron không quyết định nguyên tố. Đó cũng là lí do khối lượng chlorine trong bảng là 35,5, một con số trung bình.', en: 'The masses differ because the neutrons differ, but neutrons do not decide the element. That is also why chlorine\'s mass in the table is 35.5: an average.' } },
              { text: { vi: 'Không, vì một nguyên tố chỉ có một loại nguyên tử giống hệt nhau', en: 'No, because an element has only one kind of identical atom' }, feedback: { vi: 'Một nguyên tố có thể gồm các nguyên tử khác nhau về số neutron, miễn là cùng số proton.', en: 'An element can include atoms with different numbers of neutrons, as long as the proton number is the same.' } }
            ],
            explain: { vi: 'Cùng số proton = cùng nguyên tố, dù số neutron khác nhau.', en: 'Same proton number = same element, even with different neutron numbers.' } },

          { id: 'c7-el-whatif-add-proton-mg', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nguyên tử magnesium (Mg) có 12 proton. Nếu mô phỏng thêm 1 proton (và 1 electron) vào nguyên tử này, đó là nguyên tử của nguyên tố nào?', en: 'A magnesium (Mg) atom has 12 protons. If a simulation adds 1 proton (and 1 electron) to this atom, which element does it become?' },
            figure: { svg: figAddProtonMg,
              alt: { vi: 'Sơ đồ ô Mg có 12 proton, mũi tên cộng thêm 1 proton và 1 electron dẫn sang ô mới có 13 proton và dấu hỏi.', en: 'Diagram showing an Mg cell with 12 protons, an arrow labelled +1 p, +1 e pointing to a new cell with 13 protons and a question mark.' } },
            options: [
              { text: { vi: 'Aluminium (Al), có 13 proton', en: 'Aluminium (Al), with 13 protons' }, correct: true, feedback: { vi: 'Đúng. Số proton quyết định nguyên tố, nên 12 + 1 = 13 proton chính là aluminium (Al).', en: 'Right. The proton count defines the element: 12 + 1 = 13 protons is aluminium (Al).' } },
              { text: { vi: 'Vẫn là magnesium (Mg), chỉ nặng thêm', en: 'Still magnesium (Mg), just heavier' }, feedback: { vi: 'Thêm neutron mới giữ nguyên nguyên tố. Thêm proton thì số hiệu tăng 1, đổi nguyên tố.', en: 'Only adding a neutron keeps the same element. Adding a proton raises the atomic number by 1, changing the element.' } },
              { text: { vi: 'Sodium (Na), có 11 proton', en: 'Sodium (Na), with 11 protons' }, feedback: { vi: '11 proton là khi con bớt 1 proton (12 − 1 = 11). Đề hỏi thêm 1 proton vào Mg (12), con cộng lại nhé.', en: '11 protons is what you get by removing 1 proton (12 − 1 = 11). The question adds 1 proton to Mg (12), so add instead.' } }
            ],
            explain: { vi: 'Số proton đặc trưng cho nguyên tố hoá học. Thêm 1 proton (và 1 electron) vào Mg (12 proton) cho nguyên tử trung hoà 13 proton, tức aluminium (Al).', en: 'Proton count identifies a chemical element. Adding 1 proton (and 1 electron) to Mg (12 protons) produces a neutral atom with 13 protons, aluminium (Al).' } },

          { id: 'p-kinds', type: 'classify', kind: 'connect',
            prompt: { vi: 'Chỉ biết vị trí trong bảng, con xếp mỗi nguyên tố vào đúng loại.', en: 'Knowing only its position in the table, sort each element into the right kind.' },
            buckets: [ { id: 'metal', label: { vi: 'Kim loại', en: 'Metal' } }, { id: 'nonmetal', label: { vi: 'Phi kim', en: 'Non-metal' } }, { id: 'noble', label: { vi: 'Khí hiếm', en: 'Noble gas' } } ],
            items: [
              { text: { vi: 'Chu kì 2, nhóm IA', en: 'Period 2, group IA' }, bucket: 'metal', feedback: { vi: 'Cột đầu bên trái, trừ hydrogen, là kim loại.', en: 'The far-left column, except hydrogen, is metal.' } },
              { text: { vi: 'Chu kì 3, nhóm IA', en: 'Period 3, group IA' }, bucket: 'metal', feedback: { vi: 'Bên trái bảng, dưới hydrogen: kim loại.', en: 'On the left, below hydrogen: a metal.' } },
              { text: { vi: 'Chu kì 2, nhóm IIA', en: 'Period 2, group IIA' }, bucket: 'metal', feedback: { vi: 'Cột thứ hai từ trái là kim loại.', en: 'The second column from the left is metal.' } },
              { text: { vi: 'Chu kì 1, nhóm IA', en: 'Period 1, group IA' }, bucket: 'nonmetal', feedback: { vi: 'Đây là hydrogen: ở nhóm IA nhưng là phi kim.', en: 'This is hydrogen: in group IA but a non-metal.' } },
              { text: { vi: 'Chu kì 2, nhóm VA', en: 'Period 2, group VA' }, bucket: 'nonmetal', feedback: { vi: 'Góc trên bên phải là phi kim.', en: 'The upper right is non-metals.' } },
              { text: { vi: 'Chu kì 2, nhóm VIA', en: 'Period 2, group VIA' }, bucket: 'nonmetal', feedback: { vi: 'Góc trên bên phải, trước cột khí hiếm: phi kim.', en: 'Upper right, before the noble-gas column: a non-metal.' } },
              { text: { vi: 'Chu kì 1, nhóm VIIIA', en: 'Period 1, group VIIIA' }, bucket: 'noble', feedback: { vi: 'Cột cuối cùng là khí hiếm.', en: 'The last column is the noble gases.' } },
              { text: { vi: 'Chu kì 3, nhóm VIIIA', en: 'Period 3, group VIIIA' }, bucket: 'noble', feedback: { vi: 'Vẫn là cột cuối cùng: khí hiếm.', en: 'Still the last column: a noble gas.' } }
            ],
            explain: { vi: 'Bên trái là kim loại, góc trên bên phải là phi kim, cột cuối là khí hiếm. Hydrogen là ngoại lệ.', en: 'Left: metals. Upper right: non-metals. Last column: noble gases. Hydrogen is the exception.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Tên nguyên tố xuất hiện quanh con nhiều hơn con nghĩ: trên vỏ hộp sữa, gói muối, bóng đèn, bóng bay. Hiểu bảng tuần hoàn giúp con đọc đúng những thông tin đó.', en: 'Element names appear around you more than you think: on milk cartons, salt packs, light bulbs, balloons. Understanding the periodic table helps you read them correctly.' },
        figure: { svg: figCell,
          alt: { vi: 'Ô nguyên tố magnesium có chú thích: số hiệu nguyên tử 12, kí hiệu Mg, tên magnesium, khối lượng nguyên tử 24 amu.', en: 'The magnesium cell, labelled: atomic number 12, symbol Mg, name magnesium, atomic mass 24 amu.' },
          caption: { vi: 'Đọc một ô nguyên tố.', en: 'Reading one element cell.' } },
        questions: [
          { id: 'a-cell', type: 'multi', kind: 'connect',
            prompt: { vi: 'Nhìn ô magnesium ở trên (Z = 12, khối lượng 24). Những điều nào con suy ra được?', en: 'Look at the magnesium cell above (Z = 12, mass 24). Which of these can you work out?' },
            options: [
              { text: { vi: 'Mỗi nguyên tử magnesium có 12 proton', en: 'Every magnesium atom has 12 protons' }, correct: true, feedback: { vi: 'Số hiệu nguyên tử chính là số proton.', en: 'The atomic number is the number of protons.' } },
              { text: { vi: 'Nguyên tử magnesium trung hoà có các lớp 2, 8, 2, nên ở chu kì 3, nhóm IIA', en: 'A neutral magnesium atom has shells 2, 8, 2, so it is in period 3, group IIA' }, correct: true, feedback: { vi: '12 electron xếp thành 2, 8, 2, tức là 3 lớp và 2 electron ngoài cùng.', en: '12 electrons fill 2, 8, 2: 3 shells and 2 outer electrons.' } },
              { text: { vi: 'Magnesium có 24 proton vì khối lượng là 24', en: 'Magnesium has 24 protons because its mass is 24' }, feedback: { vi: 'Khối lượng gồm cả proton và neutron (khoảng 12 + 12). Số proton là số hiệu nguyên tử, 12.', en: 'The mass counts protons and neutrons (about 12 + 12). The proton number is the atomic number, 12.' } },
              { text: { vi: 'Magnesium có tính chất giống sodium vì đứng ngay cạnh sodium', en: 'Magnesium behaves like sodium because it stands right next to it' }, feedback: { vi: 'Đứng cạnh nhau là cùng chu kì chứ không phải cùng nhóm. Con nhớ thí nghiệm mở bài chứ? Magnesium gần như nằm yên trong nước lạnh.', en: 'Neighbours share a period, not a group. Remember the opening demo: magnesium stayed almost calm in cold water.' } }
            ],
            explain: { vi: 'Từ số hiệu nguyên tử con suy ra số proton, số electron, cách xếp lớp và vị trí trong bảng.', en: 'From the atomic number you get the protons, the electrons, the shells and the position in the table.' } },

          { id: 'a-balloon', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Hydrogen và helium đều nhẹ hơn không khí. Vì sao bóng bay ở hội chợ nên bơm helium chứ không bơm hydrogen?', en: 'Hydrogen and helium are both lighter than air. Why should fairground balloons be filled with helium, not hydrogen?' },
            options: [
              { text: { vi: 'Helium là khí hiếm nên hầu như không phản ứng, còn hydrogen thì dễ cháy và có thể gây nổ', en: 'Helium is a noble gas and hardly reacts; hydrogen burns easily and can explode' }, correct: true, feedback: { vi: 'Đây là điểm khác nhau giữa nhóm VIIIA và nhóm IA. Hai khí cùng nhẹ, nhưng "tính nết" hoá học trái ngược vì lớp ngoài cùng của helium đã đầy.', en: 'This is the difference between group VIIIA and group IA: both light, but opposite chemical behaviour. Helium\'s outer shell is full.' } },
              { text: { vi: 'Helium nhẹ hơn hydrogen nên bóng bay lên cao hơn và bay được lâu hơn', en: 'Helium is lighter than hydrogen, so balloons rise higher and last longer' }, feedback: { vi: 'Ngược lại, hydrogen mới là khí nhẹ nhất. Nếu chỉ cần nhẹ thì hydrogen còn tốt hơn, nhưng vấn đề là hydrogen dễ cháy.', en: 'The other way round: hydrogen is the lightest gas. If lightness were all that mattered, hydrogen would win; the problem is that hydrogen burns.' } },
              { text: { vi: 'Vì hydrogen và helium cùng nằm ở chu kì 1 nên tính chất giống nhau, bơm khí nào cũng được', en: 'Because hydrogen and helium are both in period 1, they behave alike and either gas will do' }, feedback: { vi: 'Cùng chu kì không có nghĩa là giống tính. Hydrogen có 1 electron ngoài cùng, còn helium có lớp duy nhất đã đầy, nên rất khác nhau.', en: 'The same period does not mean alike. Hydrogen has 1 outer electron, helium a full single shell: very different.' } }
            ],
            explain: { vi: 'Lớp ngoài cùng đầy làm khí hiếm rất bền, nên người ta dùng chúng ở nơi cần an toàn, ít phản ứng.', en: 'A full outer shell makes noble gases very stable, so they are used where safety and few reactions matter.' } },

          { id: 'a-salt', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Gói muối ăn ghi "chứa sodium (natri)". Bài này nói sodium là kim loại phản ứng mạnh với nước. Vậy sao ta hoà muối vào nước canh mà không có gì xảy ra?', en: 'A salt pack says "contains sodium". This lesson says sodium is a metal that reacts strongly with water. So why does nothing happen when we stir salt into soup?' },
            options: [
              { text: { vi: 'Trong muối, sodium đã liên kết với chlorine thành chất khác, không còn là kim loại', en: 'In salt, sodium is bonded to chlorine as a different substance and is no longer a metal' }, correct: true, feedback: { vi: 'Nguyên tố khác với chất. Muối ăn và kim loại sodium đều có nguyên tố sodium, nhưng tính chất hoàn toàn khác nhau. Bài Phân tử sẽ giải thích vì sao.', en: 'Element is not substance: the same element sodium, but table salt behaves completely differently from sodium metal. The Molecules lesson explains why.' } },
              { text: { vi: 'Vì lượng sodium trong muối quá ít nên phản ứng nhỏ tới mức mắt không thấy được', en: 'Because there is so little sodium in salt that the reaction is too small to see' }, feedback: { vi: 'Muối ăn chứa rất nhiều sodium (gần 40% khối lượng). Muối không phản ứng vì sodium ở đây không còn là kim loại.', en: 'Table salt contains lots of sodium (nearly 40% of its mass). It does not react because the sodium is no longer a metal there.' } },
              { text: { vi: 'Vì nước canh đã nguội, mà sodium chỉ phản ứng với nước đang sôi', en: 'Because the soup is not boiling, and sodium only reacts with boiling water' }, feedback: { vi: 'Ở thí nghiệm mở bài, sodium phản ứng dữ dội ngay cả với nước lạnh. Muối không phản ứng vì sodium trong muối đã nằm trong một chất khác.', en: 'In the opening experiment sodium reacted fiercely even with cold water. Salt does not react because its sodium is inside a different substance.' } }
            ],
            explain: { vi: 'Một nguyên tố có thể có mặt trong nhiều chất khác nhau, và mỗi chất có tính chất riêng.', en: 'One element can be present in many different substances, and each substance has its own properties.' } },

          { id: 'c7-el-apply-n-vs-o', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Không khí chủ yếu gồm nitrogen và oxygen. Nguyên tử N có 7 proton (14 amu), nguyên tử O có 8 proton (16 amu). Điều gì quyết định chúng là hai nguyên tố khác nhau?', en: 'Air consists mainly of nitrogen and oxygen. An N atom has 7 protons (14 amu) and an O atom has 8 protons (16 amu). What makes them two different elements?' },
            figure: { svg: figNvsO,
              alt: { vi: 'Hai thẻ nguyên tử N ghi 7 proton, 14 amu và O ghi 8 proton, 16 amu đặt cạnh nhau với dấu khác ở giữa.', en: 'Two element cards, N with 7 protons, 14 amu and O with 8 protons, 16 amu, placed side by side with a not-equal sign.' } },
            options: [
              { text: { vi: 'Hai nguyên tử có số proton trong hạt nhân khác nhau', en: 'Their atoms have different numbers of protons in the nucleus' }, correct: true, feedback: { vi: 'Đúng. Nguyên tử N có 7 proton còn nguyên tử O có 8 proton; số proton khác nhau nên chúng là hai nguyên tố khác nhau.', en: 'Right. An N atom has 7 protons while an O atom has 8; different proton counts mean different elements.' } },
              { text: { vi: 'Khối lượng nguyên tử của oxygen lớn hơn nitrogen 2 amu', en: 'Oxygen has an atomic mass 2 amu greater than nitrogen' }, feedback: { vi: 'Hai nguyên tử cùng một nguyên tố vẫn có thể khác khối lượng (khác số neutron). Yếu tố quyết định nguyên tố là số proton.', en: 'Atoms of the same element can still differ in mass (different neutrons). Proton count is what defines an element.' } },
              { text: { vi: 'Kí hiệu hoá học O và N viết bằng hai chữ cái khác nhau', en: 'Their symbols O and N use two different letters' }, feedback: { vi: 'Kí hiệu chỉ là tên viết tắt quy ước sau khi đã phân biệt nguyên tố theo số proton trong hạt nhân.', en: 'Symbols are naming conventions assigned after elements are distinguished by their proton count.' } }
            ],
            explain: { vi: 'Nguyên tố hoá học là tập hợp các nguyên tử có cùng số proton. Nguyên tử N (7 proton) và O (8 proton) khác số proton nên là hai nguyên tố khác nhau.', en: 'A chemical element is a set of atoms with the same proton count. N atoms (7 protons) and O atoms (8 protons) differ in protons, so they are different elements.' } }
        ],
        mission: { vi: 'Con đi một vòng trong nhà và đọc nhãn trên gói muối, hộp sữa, kem đánh răng, vỉ thuốc bổ, giấy nhôm. Hãy ghi lại tên các nguyên tố con tìm thấy (ví dụ sodium, calcium, fluorine, iron, aluminium), rồi tìm kí hiệu và vị trí (chu kì, nhóm) của chúng. Trong đó nguyên tố nào nằm ngoài 20 nguyên tố đầu?', en: 'Walk around the house reading labels: salt, milk, toothpaste, vitamins, foil. Write down the element names you find (e.g. sodium, calcium, fluorine, iron, aluminium), then find their symbols and positions (period, group). Which ones are beyond the first 20?' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'element', front: { vi: 'Nguyên tố hoá học là gì? Khác nguyên tử ở chỗ nào?', en: 'What is a chemical element? How is it different from an atom?' },
            back: { vi: 'Là tập hợp các nguyên tử có cùng số proton. Nguyên tử là một hạt, nguyên tố là một loại hạt.', en: 'The set of atoms with the same number of protons. An atom is one particle; an element is one kind of particle.' } },
          { id: 'symbol', front: { vi: 'Kí hiệu hoá học viết thế nào? Vì sao sodium là Na?', en: 'How is a chemical symbol written? Why is sodium Na?' },
            back: { vi: '1 hoặc 2 chữ cái, chữ đầu viết hoa. Na lấy từ tên Latin natrium.', en: '1-2 letters, the first a capital. Na comes from the Latin name natrium.' } },
          { id: 'order', front: { vi: 'Bảng tuần hoàn xếp theo gì? Hãy nêu một bằng chứng cho thấy không phải xếp theo khối lượng.', en: 'What orders the periodic table? Give evidence it is not mass.' },
            back: { vi: 'Theo số proton tăng dần, nên có cặp nguyên tử khối lượng lớn hơn vẫn đứng trước (như Z = 18 đứng trước Z = 19).', en: 'Increasing proton number, so a heavier atom can still precede a lighter one (such as Z = 18 before Z = 19).' } },
          { id: 'period', front: { vi: 'Vì sao nguyên tố bắt đầu một hàng mới sau mỗi khí hiếm?', en: 'Why does a new row start after every noble gas?' },
            back: { vi: 'Khí hiếm có lớp ngoài cùng xếp rất bền (8 electron, helium là 2), nên electron của nguyên tố tiếp theo phải mở lớp mới. Chu kì = số lớp electron.', en: 'A noble gas has a very stable outer arrangement (8 electrons, 2 for helium), so the next element\'s extra electron opens a new shell. Period = number of shells.' } },
          { id: 'group', front: { vi: 'Vì sao các nguyên tố cùng nhóm có tính chất giống nhau?', en: 'Why do elements in the same group behave alike?' },
            back: { vi: 'Vì chúng có cùng số electron lớp ngoài cùng, phần tham gia phản ứng hoá học.', en: 'They have the same number of outer electrons, the part that takes part in reactions.' } },
          { id: 'myth-row', front: { vi: 'Câu sau đúng hay sai: "Cùng chu kì thì giống tính." Hãy cho ví dụ.', en: 'True or false: "Same period, same behaviour." Give an example.' },
            back: { vi: 'Sai. Chu kì 3 có sodium (kim loại phản ứng mạnh) và argon (khí hiếm gần như không phản ứng). Giống tính là cùng nhóm.', en: 'False. Period 3 has sodium (a reactive metal) and argon (a noble gas that hardly reacts). Alike means same group.' } },
          { id: 'helium', front: { vi: 'Helium có 2 electron ngoài cùng. Vì sao nó ở nhóm VIIIA chứ không ở IIA?', en: 'Helium has 2 outer electrons. Why is it in group VIIIA, not IIA?' },
            back: { vi: 'Lớp duy nhất của helium chứa tối đa 2 nên đã đầy, giống lớp ngoài cùng đầy của các khí hiếm khác.', en: 'Helium\'s only shell holds at most 2, so it is full, like the full outer shell of the other noble gases.' } },
          { id: 'from-atom', front: { vi: 'Dựa vào cách electron xếp lớp (bài Nguyên tử), con tìm vị trí của chlorine (17 electron) thế nào?', en: 'Using shell filling (from The atom), how do you place chlorine (17 electrons)?' },
            back: { vi: 'Xếp 2, 8, 7. Có 3 lớp nên ở chu kì 3, có 7 electron ngoài cùng nên ở nhóm VIIA.', en: 'Fill 2, 8, 7: 3 shells → period 3; 7 outer electrons → group VIIA.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("c7-elements", {
 "figures": {
  "p-mass-order": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"28\" y=\"36\" width=\"92\" height=\"92\" rx=\"10\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"74\" y=\"92\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text><rect x=\"154\" y=\"36\" width=\"92\" height=\"92\" rx=\"10\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"200\" y=\"92\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text><rect x=\"280\" y=\"36\" width=\"92\" height=\"92\" rx=\"10\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"326\" y=\"92\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text><line x1=\"124\" y1=\"82\" x2=\"143\" y2=\"82\" stroke=\"#64748b\" stroke-width=\"3.5\"/><polygon points=\"150,82 141,76 141,88\" fill=\"#64748b\"/><line x1=\"250\" y1=\"82\" x2=\"269\" y2=\"82\" stroke=\"#64748b\" stroke-width=\"3.5\"/><polygon points=\"276,82 267,76 267,88\" fill=\"#64748b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"172\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Xếp theo khối lượng?</text><text class=\"en\" x=\"200\" y=\"192\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">Ordered by mass?</text></g></svg>",
   "alt": {
    "vi": "Ba ô nguyên tố liền nhau, kèm câu hỏi của Bình về khối lượng.",
    "en": "Three neighbouring element cells with Binh's question about mass."
   }
  },
  "p-family": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"124\" cy=\"110\" r=\"40\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.5\"/><circle cx=\"124\" cy=\"70\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"124\" cy=\"150\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"124\" cy=\"110\" r=\"62\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.5\"/><circle cx=\"124\" cy=\"48\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"80.2\" cy=\"66.2\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"62\" cy=\"110\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"80.2\" cy=\"153.8\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"124\" cy=\"172\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"167.8\" cy=\"153.8\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"186\" cy=\"110\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"167.8\" cy=\"66.2\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"124\" cy=\"110\" r=\"84\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.5\"/><circle cx=\"124\" cy=\"26\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"58.3\" cy=\"57.6\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"42.1\" cy=\"128.7\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"87.6\" cy=\"185.7\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"160.4\" cy=\"185.7\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"205.9\" cy=\"128.7\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"189.7\" cy=\"57.6\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"124\" cy=\"110\" r=\"18\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"124\" y=\"116\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#991b1b\">+17</text><rect x=\"234\" y=\"48\" width=\"146\" height=\"58\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"307\" y=\"73\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">7 e ngoài</text><text class=\"en\" x=\"307\" y=\"93\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">7 outer e</text></g><rect x=\"234\" y=\"124\" width=\"146\" height=\"58\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"307\" y=\"149\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Cùng nhóm: ?</text><text class=\"en\" x=\"307\" y=\"169\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">Same group: ?</text></g></svg>",
   "alt": {
    "vi": "Vỏ electron của Chlorine (2, 8, 7) nổi bật 7 e ngoài kèm dấu hỏi cùng nhóm.",
    "en": "Chlorine electron shells (2, 8, 7) highlighting 7 outer electrons with ? for same-group element."
   }
  },
  "p-plus-one": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"48\" width=\"128\" height=\"114\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"82\" y=\"84\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Ar (18 p)</text><text x=\"82\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">(2, 8, 8)</text><line x1=\"152\" y1=\"105\" x2=\"234\" y2=\"105\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"242,105 234,108.6 234,101.4\" fill=\"#ea580c\"/><text x=\"197\" y=\"90\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">+1 p</text><text x=\"197\" y=\"134\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">+1 e</text><rect x=\"248\" y=\"48\" width=\"134\" height=\"114\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"315\" y=\"116\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#c2410c\">?</text></svg>",
   "alt": {
    "vi": "Nguyên tử Argon (18 p) thêm 1 p và 1 e thành ô nguyên tố mới gắn dấu hỏi.",
    "en": "Argon atom (18 p) adding +1 p and +1 e pointing to a new element tile with ?."
   }
  },
  "p-count": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"22\" y=\"34\" width=\"168\" height=\"72\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"210\" y=\"34\" width=\"168\" height=\"72\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"106\" y=\"64\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Chu kì 4</text><text class=\"en\" x=\"106\" y=\"84\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Period 4</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"294\" y=\"64\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Nhóm IIA</text><text class=\"en\" x=\"294\" y=\"84\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Group IIA</text></g><rect x=\"90\" y=\"132\" width=\"220\" height=\"62\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"158\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Tổng = ? electron</text><text class=\"en\" x=\"200\" y=\"178\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">Total = ? electrons</text></g></svg>",
   "alt": {
    "vi": "Hai thẻ ghi chu kì 4 và nhóm IIA, bên dưới là dấu hỏi tổng số electron.",
    "en": "Two cards, period 4 and group IIA, with a question mark for the total electrons."
   }
  },
  "a-balloon": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"100\" cy=\"94\" rx=\"44\" ry=\"54\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"100\" y=\"102\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#991b1b\">H₂</text><line x1=\"100\" y1=\"148\" x2=\"100\" y2=\"196\" stroke=\"#64748b\" stroke-width=\"2\"/><ellipse cx=\"290\" cy=\"94\" rx=\"44\" ry=\"54\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><text x=\"290\" y=\"102\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#0369a1\">He</text><line x1=\"290\" y1=\"148\" x2=\"290\" y2=\"196\" stroke=\"#64748b\" stroke-width=\"2\"/><circle cx=\"195\" cy=\"94\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"195\" y=\"102\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Hai quả bóng bay ghi H₂ và He, ở giữa có dấu hỏi.",
    "en": "Two balloons labelled H₂ and He with a question mark between them."
   }
  },
  "a-salt": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><rect x=\"52\" y=\"72\" width=\"96\" height=\"82\" rx=\"8\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><circle cx=\"100\" cy=\"92\" r=\"14\" fill=\"#f97316\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"182\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Kim loại Na</text><text class=\"en\" x=\"100\" y=\"202\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Na metal</text></g><rect x=\"252\" y=\"64\" width=\"96\" height=\"90\" rx=\"10\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"300\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">NaCl</text><text x=\"364\" y=\"54\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"182\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Muối ăn</text><text class=\"en\" x=\"300\" y=\"202\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Table salt</text></g></svg>",
   "alt": {
    "vi": "Trái: kim loại Na phản ứng mạnh với nước; phải: gói muối ăn NaCl dùng hằng ngày kèm dấu hỏi.",
    "en": "Left: Na metal reacting strongly in water; right: everyday NaCl salt packet with ?."
   }
  }
 },
 "cards": {
  "element": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"24\" width=\"352\" height=\"172\" rx=\"16\" fill=\"#ecfdf5\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><circle cx=\"116\" cy=\"86\" r=\"40\" fill=\"#ffffff\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"116\" y=\"92\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">6 p, 6 n</text><circle cx=\"284\" cy=\"86\" r=\"40\" fill=\"#ffffff\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"284\" y=\"92\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">6 p, 8 n</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"155\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Cùng 6 p → Carbon</text><text class=\"en\" x=\"200\" y=\"175\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Same 6 p → Carbon</text></g></svg>",
   "alt": {
    "vi": "Hai nguyên tử khác số neutron nhưng cùng 6 proton đều thuộc cùng nguyên tố Carbon.",
    "en": "Two atoms with different neutrons but both 6 protons belong to the same element Carbon."
   }
  },
  "symbol": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"10\" y=\"28\" width=\"118\" height=\"164\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"69\" y=\"84\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#166534\">H</text><g class=\"bi-svg\"><text class=\"vi\" x=\"69\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">1 chữ hoa</text><text class=\"en\" x=\"69\" y=\"144\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">1 capital</text></g><rect x=\"141\" y=\"28\" width=\"118\" height=\"164\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"200\" y=\"84\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#1e40af\">Na</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"118\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\"><tspan x=\"200\">Chữ hoa</tspan><tspan x=\"200\" dy=\"20\">+ thường</tspan></text><text class=\"en\" x=\"200\" y=\"158\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\"><tspan x=\"200\">Capital</tspan><tspan x=\"200\" dy=\"20\">+ lower</tspan></text></g><rect x=\"272\" y=\"28\" width=\"118\" height=\"164\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"331\" y=\"84\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#9a3412\">Fe</text><g class=\"bi-svg\"><text class=\"vi\" x=\"331\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">Từ Latin</text><text class=\"en\" x=\"331\" y=\"144\" text-anchor=\"middle\" font-size=\"18\" fill=\"#9a3412\">From Latin</text></g></svg>",
   "alt": {
    "vi": "Ba thẻ kí hiệu hoá học: H một chữ hoa, Na hoa và thường, Fe từ tên Latin.",
    "en": "Three chemical symbol cards: H (one capital), Na (capital + lowercase), Fe (from its Latin name)."
   }
  },
  "period": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"32\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Chu kì 2: 8 nguyên tố, đều 2 lớp e</text><text class=\"en\" x=\"200\" y=\"52\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Period 2: 8 elements, all 2 shells</text></g><rect x=\"16\" y=\"74\" width=\"42\" height=\"66\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"37\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">3</text><text x=\"37\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Li</text><rect x=\"62\" y=\"74\" width=\"42\" height=\"66\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"83\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">4</text><text x=\"83\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Be</text><rect x=\"108\" y=\"74\" width=\"42\" height=\"66\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"129\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">5</text><text x=\"129\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">B</text><rect x=\"154\" y=\"74\" width=\"42\" height=\"66\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"175\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">6</text><text x=\"175\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">C</text><rect x=\"200\" y=\"74\" width=\"42\" height=\"66\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"221\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">7</text><text x=\"221\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">N</text><rect x=\"246\" y=\"74\" width=\"42\" height=\"66\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"267\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">8</text><text x=\"267\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">O</text><rect x=\"292\" y=\"74\" width=\"42\" height=\"66\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"313\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">9</text><text x=\"313\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">F</text><rect x=\"338\" y=\"74\" width=\"42\" height=\"66\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"359\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">10</text><text x=\"359\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Ne</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#475569\">Cùng hàng ngang = cùng số lớp electron</text><text class=\"en\" x=\"200\" y=\"196\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">Same row = same number of shells</text></g></svg>",
   "alt": {
    "vi": "Hàng ngang chu kì 2 của bảng tuần hoàn gồm các nguyên tố có cùng 2 lớp electron.",
    "en": "Horizontal row of Period 2 showing elements sharing 2 electron shells."
   }
  },
  "group": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"34\" y=\"24\" width=\"104\" height=\"52\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"86\" y=\"57\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Li (1 e)</text><rect x=\"34\" y=\"84\" width=\"104\" height=\"52\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"86\" y=\"117\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Na (1 e)</text><rect x=\"34\" y=\"144\" width=\"104\" height=\"52\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"86\" y=\"177\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">K (1 e)</text><g class=\"bi-svg\"><text class=\"vi\" x=\"268\" y=\"86\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\"><tspan x=\"268\">Cùng nhóm A:</tspan><tspan x=\"268\" dy=\"20\">cùng số e ngoài</tspan></text><text class=\"en\" x=\"268\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\"><tspan x=\"268\">Same A-group:</tspan><tspan x=\"268\" dy=\"20\">same outer e</tspan></text></g></svg>",
   "alt": {
    "vi": "Cột dọc nhóm IA gồm Li, Na, K có cùng 1 electron ở lớp ngoài cùng.",
    "en": "Vertical Group IA column of Li, Na, K all having 1 outer electron."
   }
  }
 },
 "games": [
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-symbol-name-sort",
    "type": "classify",
    "kind": "real-world",
    "prompt": {
     "vi": "Xếp mỗi nguyên tố quen thuộc vào nhóm \"Kí hiệu theo tên tiếng Anh\" hoặc \"Kí hiệu theo tên Latin\".",
     "en": "Sort each familiar element into \"From English name\" or \"From Latin name\"."
    },
    "explain": {
     "vi": "Kí hiệu hoá học dùng 1 hoặc 2 chữ cái, chữ đầu in hoa, chữ sau in thường. Nhiều kí hiệu lấy từ tên Latin nên không giống tên tiếng Anh.",
     "en": "A chemical symbol uses 1 or 2 letters, the first a capital, the second lower case. Many symbols come from Latin names, so they do not match the English name."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Kí hiệu theo tên tiếng Anh",
       "en": "From English name"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Kí hiệu theo tên Latin",
       "en": "From Latin name"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Carbon (C)",
       "en": "Carbon (C)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"20\" width=\"152\" height=\"100\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">C</text><text x=\"100\" y=\"106\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">Carbon</text></svg>",
      "alt": {
       "vi": "Ô nguyên tố ghi lớn C — Carbon.",
       "en": "Element tile showing C — Carbon."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "C là chữ cái đầu của tên tiếng Anh Carbon.",
       "en": "C comes directly from the English name Carbon."
      }
     },
     {
      "text": {
       "vi": "Lead — Chì (Pb)",
       "en": "Lead (Pb)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"20\" width=\"152\" height=\"100\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">Pb</text><text x=\"100\" y=\"106\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">Lead</text></svg>",
      "alt": {
       "vi": "Ô nguyên tố ghi lớn Pb — Lead.",
       "en": "Element tile showing Pb — Lead."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Pb lấy từ tên Latin plumbum.",
       "en": "Pb comes from the Latin name plumbum."
      }
     },
     {
      "text": {
       "vi": "Tin — Thiếc (Sn)",
       "en": "Tin (Sn)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"20\" width=\"152\" height=\"100\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">Sn</text><text x=\"100\" y=\"106\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">Tin</text></svg>",
      "alt": {
       "vi": "Ô nguyên tố ghi lớn Sn — Tin.",
       "en": "Element tile showing Sn — Tin."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Sn lấy từ tên Latin stannum.",
       "en": "Sn comes from the Latin name stannum."
      }
     },
     {
      "text": {
       "vi": "Oxygen (O)",
       "en": "Oxygen (O)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"20\" width=\"152\" height=\"100\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">O</text><text x=\"100\" y=\"106\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">Oxygen</text></svg>",
      "alt": {
       "vi": "Ô nguyên tố ghi lớn O — Oxygen.",
       "en": "Element tile showing O — Oxygen."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "O là chữ cái đầu của tên tiếng Anh Oxygen.",
       "en": "O comes directly from the English name Oxygen."
      }
     },
     {
      "text": {
       "vi": "Copper — Đồng (Cu)",
       "en": "Copper (Cu)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"20\" width=\"152\" height=\"100\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">Cu</text><text x=\"100\" y=\"106\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">Copper</text></svg>",
      "alt": {
       "vi": "Ô nguyên tố ghi lớn Cu — Copper.",
       "en": "Element tile showing Cu — Copper."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Kí hiệu Cu lấy từ tên Latin cuprum.",
       "en": "Cu comes from the Latin name cuprum."
      }
     },
     {
      "text": {
       "vi": "Calcium (Ca)",
       "en": "Calcium (Ca)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"20\" width=\"152\" height=\"100\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"64\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">Ca</text><text x=\"100\" y=\"106\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">Calcium</text></svg>",
      "alt": {
       "vi": "Ô nguyên tố ghi lớn Ca — Calcium.",
       "en": "Element tile showing Ca — Calcium."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Ca là hai chữ cái đầu của tên tiếng Anh Calcium.",
       "en": "Ca comes from the first two letters of English Calcium."
      }
     }
    ]
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "Bình nói: “Nước (H₂O) là một nguyên tố hoá học vì nó chỉ là một chất tinh khiết.” Bình nói đúng hay sai? Giải thích.",
   "en": "Binh says: \"Water (H₂O) is a chemical element because it is a single pure substance.\" Is Binh right or wrong? Explain."
  },
  "points": [
   {
    "vi": "Bình nói sai: nước là một hợp chất, không phải nguyên tố hoá học.",
    "en": "Binh is wrong: water is a compound, not a chemical element."
   },
   {
    "vi": "Nguyên tố hoá học chỉ gồm các nguyên tử có cùng số proton trong hạt nhân.",
    "en": "A chemical element consists of atoms with the same number of protons."
   },
   {
    "vi": "Phân tử nước (H₂O) tạo từ hai nguyên tố khác nhau là hydrogen (H) và oxygen (O).",
    "en": "Water (H₂O) is made of two different elements: hydrogen (H) and oxygen (O)."
   }
  ],
  "model": {
   "vi": "Bình nói sai. Nguyên tố hoá học là tập hợp những nguyên tử có cùng số proton. Nước tuy là một chất tinh khiết nhưng mỗi phân tử H₂O được tạo từ hai nguyên tố hoá học khác nhau là hydrogen (H) và oxygen (O), nên nước là hợp chất.",
   "en": "Binh is wrong. A chemical element consists of atoms with the same proton number. Although water is a pure substance, each H₂O molecule contains two different elements—hydrogen (H) and oxygen (O)—so water is a compound."
  },
  "explain": {
   "vi": "Hợp chất có thể là chất tinh khiết, nhưng được tạo nên từ hai nguyên tố hoá học trở lên.",
   "en": "A compound can be a pure substance, yet it is made from two or more chemical elements."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"34\" y=\"64\" width=\"84\" height=\"106\" rx=\"8\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><line x1=\"126\" y1=\"114\" x2=\"167\" y2=\"114\" stroke=\"#0284c7\" stroke-width=\"3\"/><polygon points=\"174,114 167,117.2 167,110.9\" fill=\"#0284c7\"/><circle cx=\"248\" cy=\"110\" r=\"64\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><circle cx=\"248\" cy=\"100\" r=\"22\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"2\"/><text x=\"248\" y=\"107\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">O</text><circle cx=\"218\" cy=\"130\" r=\"14\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"218\" y=\"136\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">H</text><circle cx=\"278\" cy=\"130\" r=\"14\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"278\" y=\"136\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">H</text><circle cx=\"352\" cy=\"110\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"352\" y=\"118\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Cốc nước tinh khiết phóng to thành phân tử H2O gồm 1 O đỏ, 2 H trắng.",
    "en": "Pure water glass magnified into H2O molecules of 1 red O and 2 white H spheres with ?."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("c7-elements", [
 {
  "q": "p-symbol",
  "img": "iron-nails-bar",
  "h": 225,
  "alt": {
   "vi": "Một nhúm đinh sắt màu xám bóng đặt cạnh một thanh sắt đặc màu xám đậm trên mặt bàn gỗ sạch.",
   "en": "A small pile of shiny grey iron nails next to a solid dark grey iron bar on a clean wooden workbench."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
