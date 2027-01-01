/* [Opus-C] c7-atom - "Nguyên tử / The atom" (KHTN 7, Bài 2).
 * All explanations, questions and figures are original. Graph data lives in lessons/manifest.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', TEAL = '#0f766e', RED = '#dc2626', BLUE = '#2563eb', GREY = '#94a3b8', MUTED = '#64748b', AMBER = '#b45309';

  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function marker(id, color) {
    return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker></defs>';
  }
  function particle(x, y, kind, r) {
    r = r || 10;
    var col = kind === 'p' ? RED : kind === 'n' ? GREY : BLUE;
    var sign = kind === 'p' ? '+' : kind === 'e' ? '−' : '';
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + col + '" stroke="#fff" stroke-width="1.5"/>' +
      (sign ? '<text x="' + x + '" y="' + (y + r * 0.48) + '" text-anchor="middle" font-size="' + Math.max(18, Math.round(r * 1.4)) + '" font-weight="900" fill="#fff">' + sign + '</text>' : '');
  }
  /** Bohr-style shell diagram as an SVG string fragment. */
  function shellDiagram(cx, cy, shells, label, scale) {
    scale = scale || 1;
    var out = '<circle cx="' + cx + '" cy="' + cy + '" r="' + (16 * scale) + '" fill="#fecaca" stroke="' + RED + '" stroke-width="2.5"/>' +
      '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="18" font-weight="800" fill="#7f1d1d">' + label + '</text>';
    shells.forEach(function (k, i) {
      var r = (32 + i * 20) * scale;
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + GREY + '" stroke-width="2.5" stroke-dasharray="5 5"/>';
      for (var j = 0; j < k; j++) {
        var a = -Math.PI / 2 + j / k * Math.PI * 2 + i * 0.35;
        out += '<circle cx="' + (cx + r * Math.cos(a)).toFixed(1) + '" cy="' + (cy + r * Math.sin(a)).toFixed(1) + '" r="5.5" fill="' + BLUE + '"/>';
      }
    });
    return out;
  }

  function bi(x, y, vi, en, opt) {
    opt = opt || {};
    var fs = Math.max(18, opt.size || 18);
    var enFs = Math.max(18, Math.round(fs * 0.88));
    var gap = Math.max(fs + 2, Math.round(fs * 1.15));
    var anchor = opt.anchor || 'middle';
    var weight = opt.weight || 700;
    var fill = opt.fill || INK;
    if (vi === en) {
      return '<text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + vi + '</text>';
    }
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" fill="' + fill + '">' + en + '</text></g>';
  }

  /* Hook: cutting a piece of aluminium foil in half again and again (400-wide) */
  var figCut = '<svg viewBox="0 0 400 206" xmlns="http://www.w3.org/2000/svg">' + marker('ac-cut', MUTED) +
    '<rect width="400" height="206" rx="16" fill="#f8fafc"/>' +
    [[18, 86], [118, 62], [194, 44], [250, 28]].map(function (s, i) {
      var y = 84 - s[1] / 2;
      return '<rect x="' + s[0] + '" y="' + y + '" width="' + s[1] + '" height="' + s[1] + '" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>' +
        (i < 3 ? '<line x1="' + (s[0] + s[1] / 2) + '" y1="' + (y - 6) + '" x2="' + (s[0] + s[1] / 2) + '" y2="' + (y + s[1] + 6) + '" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="5 4"/>' : '');
    }).join('') +
    '<line x1="288" y1="84" x2="334" y2="84" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="4 5" marker-end="url(#ac-cut)"/>' +
    '<text x="366" y="98" text-anchor="middle" font-size="40" font-weight="900" fill="' + INK + '">?</text>' +
    bi(200, 162, 'Cắt đôi, cắt đôi nữa, cắt mãi...', 'Cut in half, again and again...', { size: 19, weight: 700, fill: INK }) +
    '</svg>';

  /* Scale: if the atom were a stadium (400-wide) */
  var figScale = '<svg viewBox="0 0 400 302" xmlns="http://www.w3.org/2000/svg">' + marker('as-z', INK) +
    '<rect width="400" height="302" rx="16" fill="#f8fafc"/>' +
    bi(200, 26, 'Nguyên tử cỡ sân vận động', 'Atom the size of a stadium', { size: 19, fill: INK, weight: 800 }) +
    '<ellipse cx="138" cy="154" rx="118" ry="70" fill="#bbf7d0" stroke="#15803d" stroke-width="3.5"/>' +
    '<ellipse cx="138" cy="154" rx="84" ry="44" fill="none" stroke="#ffffff" stroke-width="2.5"/>' +
    '<ellipse cx="138" cy="154" rx="118" ry="70" fill="none" stroke="' + BLUE + '" stroke-width="2.5" stroke-dasharray="7 7"/>' +
    '<circle cx="138" cy="154" r="2.5" fill="' + RED + '"/>' +
    '<circle cx="138" cy="154" r="11" fill="none" stroke="' + INK + '" stroke-width="2"/>' +
    '<line x1="149" y1="150" x2="282" y2="126" stroke="' + INK + '" stroke-width="2.5" stroke-dasharray="6 5" marker-end="url(#as-z)"/>' +
    '<circle cx="332" cy="126" r="44" fill="#ffffff" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<circle cx="332" cy="126" r="7" fill="' + RED + '"/>' +
    bi(328, 194, 'Cỡ hạt cát', 'Sand grain', { size: 18, fill: RED, weight: 800 }) +
    bi(200, 262, 'Vỏ electron ở khán đài ngoài', 'Electron shells at far stands', { size: 18, fill: BLUE, weight: 700 }) +
    '</svg>';

  /* Sodium shells: used in why-step and in a card (400-wide) */
  var figSodium = '<svg viewBox="0 0 400 236" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="400" height="236" rx="16" fill="#f8fafc"/>' +
    shellDiagram(108, 120, [2, 8, 1], '+11', 1) +
    bi(294, 42, 'Sodium: 11 e⁻', 'Sodium: 11 e⁻', { size: 20, weight: 800, fill: INK }) +
    bi(294, 88, 'Lớp 1: 2 (đầy)', 'Shell 1: 2 (full)', { size: 18, fill: INK }) +
    bi(294, 140, 'Lớp 2: 8 (đầy)', 'Shell 2: 8 (full)', { size: 18, fill: INK }) +
    bi(294, 192, 'Lớp 3: 1 (ngoài)', 'Shell 3: 1 (outer)', { size: 18, fill: BLUE, weight: 700 }) +
    '</svg>';

  /* ---------- Picture-first kit (SPEC §21). bi() keeps EN >= 18px and clear VI/EN gap. ---------- */
  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function arrow(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - 12 * Math.cos(a - 0.5), hy = y2 - 12 * Math.sin(a - 0.5), kx = x2 - 12 * Math.cos(a + 0.5), ky = y2 - 12 * Math.sin(a + 0.5);
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + hx.toFixed(1) + ',' + hy.toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + kx.toFixed(1) + ',' + ky.toFixed(1) +
      '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function lab(x, y, vi, en, color, size) { return bi(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK }); }
  /* Bohr-style atom: nucleus with a label, shells r0, r0+gap, ...; outer: colour the outer shell amber */
  function atom(cx, cy, shells, label, r0, gap, outer) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="18" fill="#fecaca" stroke="' + RED + '" stroke-width="2.5"/>' + T(cx, cy + 6, label, label, { size: 18, weight: 800, fill: '#7f1d1d' });
    shells.forEach(function (k, i) {
      var r = r0 + i * gap, last = outer && i === shells.length - 1, col = last ? AMBER : BLUE;
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + (last ? AMBER : GREY) + '" stroke-width="' + (last ? 3.5 : 2.5) + '" stroke-dasharray="5 5"/>';
      for (var j = 0; j < k; j++) {
        var a = -Math.PI / 2 + j / k * Math.PI * 2 + i * 0.35;
        s += '<circle cx="' + (cx + r * Math.cos(a)).toFixed(1) + '" cy="' + (cy + r * Math.sin(a)).toFixed(1) + '" r="6" fill="' + col + '"/>';
      }
    });
    return s;
  }
  /* a nucleus as a cluster of p protons and n neutrons (at most 12 in all) */
  function cluster(cx, cy, p, n, r) {
    r = r || 11;
    var spots = [], s = '', k, kinds = [];
    for (k = 0; k < 4; k++) spots.push([cx + r * 0.95 * Math.cos(Math.PI / 4 + k * Math.PI / 2), cy + r * 0.95 * Math.sin(Math.PI / 4 + k * Math.PI / 2)]);
    for (k = 0; k < 8; k++) spots.push([cx + r * 2.5 * Math.cos(Math.PI / 8 + k * Math.PI / 4), cy + r * 2.5 * Math.sin(Math.PI / 8 + k * Math.PI / 4)]);
    var pp = p, nn = n;
    for (k = 0; k < p + n; k++) { if ((k % 2 === 0 && pp > 0) || nn === 0) { kinds.push('p'); pp--; } else { kinds.push('n'); nn--; } }
    for (k = p + n - 1; k >= 0; k--) s += particle(+spots[k][0].toFixed(1), +spots[k][1].toFixed(1), kinds[k], r);
    return s;
  }
  function track(d, color) { return '<path d="' + d + '" fill="none" stroke="' + (color || TEAL) + '" stroke-width="3" stroke-linecap="round"/>'; }

  /* gold foil, 1: the set-up */
  var picSetup = pic('<rect x="14" y="84" width="60" height="52" rx="8" fill="#e2e8f0" stroke="' + MUTED + '" stroke-width="2.5"/>' +
    '<line x1="76" y1="110" x2="214" y2="110" stroke="' + TEAL + '" stroke-width="3" stroke-dasharray="6 6"/>' + arrow(200, 110, 222, 110, TEAL, 3) +
    particle(104, 110, 'p', 10) + particle(142, 110, 'p', 10) + particle(180, 110, 'p', 10) +
    '<rect x="232" y="24" width="12" height="172" fill="#facc15" stroke="#a16207" stroke-width="2"/>' +
    lab(44, 170, 'nguồn', 'source', INK, 18) + lab(150, 160, 'hạt (+)', '(+) particles', RED, 18) +
    lab(320, 96, 'lá vàng', 'gold foil', '#854d0e', 21) + lab(320, 146, 'rất mỏng', 'very thin', '#854d0e', 18), 220);

  /* gold foil, 2: what the old "filled ball" picture predicted */
  var ATOM_Y = [86, 142, 198], TRACK_Y = [72, 100, 128, 156, 184, 212];
  var picGuess = pic(ATOM_Y.map(function (y) {
      return '<circle cx="200" cy="' + y + '" r="28" fill="#fee2e2" stroke="' + RED + '" stroke-width="2"/>' +
        T(188, y - 6, '+', '+', { size: 18, weight: 800, fill: RED }) + T(212, y + 4, '+', '+', { size: 18, weight: 800, fill: RED }) + T(194, y + 18, '+', '+', { size: 18, weight: 800, fill: RED }) +
        '<circle cx="210" cy="' + (y - 12) + '" r="4" fill="' + BLUE + '"/><circle cx="186" cy="' + (y + 8) + '" r="4" fill="' + BLUE + '"/>';
    }).join('') +
    TRACK_Y.map(function (y, i) { var e = y + (i % 2 ? 4 : -4); return track('M20,' + y + ' L200,' + y + ' L372,' + e) + arrow(352, e - (i % 2 ? 0.5 : -0.5), 374, e, TEAL, 3); }).join('') +
    lab(96, 28, 'Dự đoán', 'Prediction', INK, 18) + lab(300, 28, 'chỉ lệch rất ít', 'only tiny turns', TEAL, 18), 236);

  /* gold foil, 3: almost all go straight */
  var picEmpty = pic(ATOM_Y.map(function (y) {
      return '<circle cx="200" cy="' + y + '" r="28" fill="none" stroke="' + GREY + '" stroke-width="2" stroke-dasharray="4 4"/><circle cx="200" cy="' + y + '" r="3" fill="' + RED + '"/>';
    }).join('') +
    TRACK_Y.map(function (y) { return track('M20,' + y + ' L366,' + y) + arrow(352, y, 374, y, TEAL, 3); }).join('') +
    lab(82, 28, 'Thực tế', 'Result', INK, 18) + lab(276, 28, 'hầu hết đi thẳng', 'almost all go straight', TEAL, 18), 236);

  /* gold foil, 4: a few swerve, very rarely one bounces back: a tiny, heavy, positive nucleus */
  var picHit = pic('<circle cx="220" cy="130" r="80" fill="none" stroke="' + GREY + '" stroke-width="2" stroke-dasharray="5 5"/>' +
    track('M20,40 L370,40') + arrow(356, 40, 378, 40, TEAL, 3) + track('M20,64 L370,64') + arrow(356, 64, 378, 64, TEAL, 3) +
    track('M20,226 L370,226') + arrow(356, 226, 378, 226, TEAL, 3) +
    track('M20,116 L196,116 Q214,114 232,94 L292,30', AMBER) + arrow(282, 41, 292, 30, AMBER, 3) +
    track('M20,132 L204,132 L44,166', RED) + arrow(64, 162, 44, 166, RED, 3) +
    particle(220, 130, 'p', 10) +
    lab(345, 128, 'lệch mạnh', 'sharp turn', AMBER, 18) + lab(92, 196, 'bật ngược', 'bounces back', RED, 18) + lab(220, 170, 'hạt nhân (+)', 'nucleus (+)', '#7f1d1d', 18), 250);

  /* gold foil, 5: electrons outside, around the nucleus */
  var picShellRegion = pic(atom(130, 110, [2, 4], '+', 40, 28) +
    '<path d="M150,104 L246,72 M200,136 L234,144" stroke="' + MUTED + '" stroke-width="2"/>' +
    lab(310, 70, 'hạt nhân (+)', 'nucleus (+)', '#7f1d1d', 18) + lab(308, 146, 'vỏ: electron (−)', 'shells: e⁻ (−)', BLUE, 18), 220);

  /* the three particles */
  function partPic(kind, vi1, en1, name) {
    var col = kind === 'p' ? RED : kind === 'n' ? MUTED : BLUE;
    return pic(particle(110, 96, kind, 46) + lab(110, 186, name, name, INK, 22) +
      lab(286, 76, vi1, en1, col, 19) + lab(286, 150, '≈ 1 amu', '≈ 1 amu', INK, 26), 220);
  }
  var picProton = partPic('p', 'điện tích +1', 'charge +1', 'proton');
  var picNeutron = partPic('n', 'không mang điện', 'no charge', 'neutron');
  var picElectron = (function () {
    var s = '<path d="M200,152 L182,190 L218,190 Z" fill="#cbd5e1" stroke="' + MUTED + '" stroke-width="2.5"/><line x1="60" y1="152" x2="340" y2="152" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
      particle(100, 126, 'p', 24);
    var rows = [8, 7, 6, 5, 4], k = 0;
    rows.forEach(function (n, r) { for (var i = 0; i < n; i++) { s += '<circle cx="' + (300 - (n - 1) * 5.5 + i * 11) + '" cy="' + (143 - r * 10) + '" r="5" fill="' + BLUE + '"/>'; k++; } });
    return pic(s + lab(200, 32, 'electron: điện tích −1', 'electron: charge −1', BLUE, 18) +
      lab(100, 216, '1 proton', '1 proton', RED, 18) + lab(300, 216, '≈ 1840 electron', '≈ 1840 electrons', BLUE, 18), 244);
  })();
  var picNeutral = pic(atom(116, 110, [2, 4], '+6', 36, 26) +
    lab(296, 56, '6 proton (+)', '6 protons (+)', RED, 19) + lab(296, 116, '6 electron (−)', '6 electrons (−)', BLUE, 19) +
    lab(296, 182, 'tổng điện tích: 0', 'total charge: 0', INK, 20), 220);
  var picMass = pic([[50, 2], [80, 4]].map(function (ring) {   // carbon: 2 electrons in shell 1, 4 in shell 2
      var r = ring[0], s = '<circle cx="110" cy="110" r="' + r + '" fill="none" stroke="' + GREY + '" stroke-width="2" stroke-dasharray="5 5"/>';
      for (var j = 0; j < ring[1]; j++) { var a = -Math.PI / 2 + j / ring[1] * Math.PI * 2 + (ring[1] === 4 ? 0.35 : 0); s += '<circle cx="' + (110 + r * Math.cos(a)).toFixed(1) + '" cy="' + (110 + r * Math.sin(a)).toFixed(1) + '" r="5" fill="' + BLUE + '"/>'; }
      return s;
    }).join('') +
    cluster(110, 110, 6, 6, 11) +
    T(292, 72, '6 + 6', '6 + 6', { size: 30, weight: 800, fill: INK }) + T(292, 120, '= 12 amu', '= 12 amu', { size: 30, weight: 800, fill: TEAL }) +
    lab(292, 178, 'electron ≈ 0', 'electrons ≈ 0', BLUE, 18), 220);

  /* shells */
  var picRings = pic(atom(124, 110, [0, 0, 0], '+', 34, 26) +
    [34, 60, 86].map(function (r, i) { var x = 124 + r * Math.cos(-0.7), y = 110 + r * Math.sin(-0.7); return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="11" fill="#fff" stroke="' + GREY + '" stroke-width="2"/>' + T(x.toFixed(1), (y + 6).toFixed(1), String(i + 1), String(i + 1), { size: 18, weight: 800, fill: INK }); }).join('') +
    lab(304, 80, 'lớp electron', 'electron shells', BLUE, 19) + lab(304, 150, 'lớp 1 gần nhất', 'shell 1 closest', INK, 18), 220);
  var picNeon = pic(atom(120, 110, [2, 8], '+10', 38, 34) + lab(120, 206, 'neon: 2, 8', 'neon: 2, 8', INK, 18) +
    lab(300, 76, 'lớp 1: tối đa 2', 'shell 1: up to 2', INK, 19) + lab(300, 146, 'lớp 2: tối đa 8', 'shell 2: up to 8', INK, 19), 222);
  var picNaK = pic(atom(100, 112, [2, 8, 1], '+11', 28, 20) + atom(290, 112, [2, 8, 8, 1], '+19', 28, 20) +
    lab(100, 236, 'sodium: 2, 8, 1', 'sodium: 2, 8, 1', INK, 18) + lab(290, 236, 'potassium: 2, 8, 8, 1', 'potassium: 2, 8, 8, 1', INK, 18), 256);
  var picOuter = pic(atom(120, 112, [2, 8, 1], '+11', 32, 26, true) +
    '<path d="M199,104 L246,86" stroke="' + AMBER + '" stroke-width="2.5"/>' +
    lab(316, 80, 'lớp ngoài cùng', 'outer shell', AMBER, 19) + lab(316, 150, '1 electron', '1 electron', AMBER, 19), 224);

  /* key-point pictures */
  var picMatter = (function () {
    var s = '<rect x="36" y="70" width="84" height="84" rx="4" fill="#cbd5e1" stroke="' + MUTED + '" stroke-width="2.5"/><rect x="100" y="76" width="14" height="14" fill="none" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M114,76 L222,40 M114,90 L222,176" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="4 4"/>' +
      '<circle cx="282" cy="108" r="80" fill="#fff" stroke="' + INK + '" stroke-width="3"/>';
    for (var i = -2; i <= 2; i++) for (var j = -2; j <= 2; j++) if (i * i + j * j <= 5) s += '<circle cx="' + (282 + i * 28) + '" cy="' + (108 + j * 28) + '" r="12" fill="#e2e8f0" stroke="' + MUTED + '" stroke-width="2"/><circle cx="' + (282 + i * 28) + '" cy="' + (108 + j * 28) + '" r="2.5" fill="' + RED + '"/>';
    return pic(s + lab(78, 186, 'nhôm', 'aluminium', INK, 18) + lab(282, 216, 'các nguyên tử', 'atoms', INK, 18), 244);
  })();
  var picParts = pic('<circle cx="86" cy="110" r="64" fill="none" stroke="' + GREY + '" stroke-width="2.5" stroke-dasharray="5 5"/>' + cluster(86, 110, 2, 2, 11) +
    particle(86, 46, 'e', 8) + particle(86, 174, 'e', 8) +
    particle(188, 62, 'p', 11) + lab(238, 68, 'proton', 'proton', RED, 18) + particle(188, 110, 'n', 11) + lab(238, 116, 'neutron', 'neutron', MUTED, 18) +
    particle(188, 158, 'e', 11) + lab(238, 164, 'electron', 'electron', BLUE, 18) +
    '<circle cx="342" cy="96" r="38" fill="none" stroke="' + GREY + '" stroke-width="2.5" stroke-dasharray="5 5"/>' + particle(342, 96, 'p', 11) + particle(342, 58, 'e', 8) +
    lab(342, 170, 'hydrogen:', 'hydrogen:', INK, 18) + lab(342, 194, '0 neutron', '0 neutrons', INK, 18), 230);
  var picIdentity = pic('<circle cx="96" cy="96" r="54" fill="#fecaca" stroke="' + RED + '" stroke-width="3"/>' + T(96, 112, '6', '6', { size: 44, weight: 800, fill: '#7f1d1d' }) +
    '<circle cx="304" cy="96" r="54" fill="#fecaca" stroke="' + RED + '" stroke-width="3"/>' + T(304, 112, '7', '7', { size: 44, weight: 800, fill: '#7f1d1d' }) +
    arrow(162, 96, 238, 96, MUTED, 4) + lab(200, 70, '+1 proton', '+1 proton', RED, 18) +
    lab(96, 184, 'carbon', 'carbon', INK, 20) + lab(304, 184, 'nitrogen', 'nitrogen', INK, 20), 210);

  /* ---------- Added 08/12/2026 (idea only from PhET Build an Atom and OpenSciEd 7.1, CC BY-NC 4.0; words and pictures our own) ---------- */
  var ORANGE = '#ea580c', GREEN = '#15803d';
  var DIAG = { size: 18, weight: 800, fill: MUTED, anchor: 'end' };
  /* a nucleus drawn as rows of at most 5 particles, protons and neutrons alternating */
  function nucleus(cx, cy, p, n, r) {
    var total = p + n, rows = [], k, s = '', kinds = [], pp = p, nn = n;
    for (k = 0; k < total; k++) { if ((k % 2 === 0 && pp > 0) || nn === 0) { kinds.push('p'); pp--; } else { kinds.push('n'); nn--; } }
    var nRows = Math.ceil(total / 5), left = total;
    for (k = 0; k < nRows; k++) { var c = Math.ceil(left / (nRows - k)); rows.push(c); left -= c; }
    var idx = 0;
    rows.forEach(function (c, i) {
      var y = cy + (i - (nRows - 1) / 2) * r * 1.8;
      for (var j = 0; j < c; j++) { s += particle(+(cx + (j - (c - 1) / 2) * r * 2).toFixed(1), +y.toFixed(1), kinds[idx++], r); }
    });
    return s;
  }
  /* why: what changes when you change one kind of particle */
  var picThree = (function () {
    var cols = [
      { x: 4, w: 144, kind: 'p', stroke: RED, fill: '#fef2f2', a: ['Thêm 1 p⁺', 'Add 1 p⁺'], b: ['Đổi nguyên tố', 'New element'] },
      { x: 154, w: 118, kind: 'n', stroke: MUTED, fill: '#f1f5f9', a: ['Thêm 1 n⁰', 'Add 1 n⁰'], b: ['Nặng thêm', 'Heavier'] },
      { x: 278, w: 118, kind: 'e', stroke: BLUE, fill: '#eff6ff', a: ['Đổi e⁻', 'Change e⁻'], b: ['Mang điện', 'Charged'] }
    ];
    return pic(cols.map(function (c) {
      var cx = c.x + c.w / 2;
      return '<rect x="' + c.x + '" y="12" width="' + c.w + '" height="196" rx="14" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="2.5"/>' +
        particle(cx, 48, c.kind, c.kind === 'e' ? 14 : 18) + lab(cx, 98, c.a[0], c.a[1], INK, 18) + arrow(cx, 126, cx, 148, c.stroke, 3.5) +
        lab(cx, 176, c.b[0], c.b[1], c.stroke === MUTED ? INK : c.stroke, 18);
    }).join(''), 220);
  })();
  /* practice what-if: oxygen loses one proton */
  var picAddProton = pic(atom(98, 112, [2, 6], '+8', 34, 22) + arrow(166, 112, 236, 112, ORANGE, 4) +
    T(201, 96, '−1 p⁺', '−1 p⁺', { size: 18, weight: 800, fill: ORANGE }) +
    atom(302, 112, [2, 6], '+7', 34, 22) + T(380, 122, '?', '?', { size: 30, weight: 900, fill: ORANGE }) +
    lab(100, 200, 'Oxygen: 8p, 8n, 8e', 'Oxygen: 8p, 8n, 8e', INK, 18) + lab(302, 200, 'Sau: 7p, 8n, 8e', 'After: 7p, 8n, 8e', INK, 18) +
    bi(386, 24, 'Minh hoạ', 'Diagram', DIAG), 238);
  /* practice find-error: same 6 protons, 6 or 7 neutrons */
  var picSameElement = pic(
    '<rect x="18" y="52" width="170" height="144" rx="14" fill="#fff" stroke="' + GREY + '" stroke-width="2.5"/>' +
    '<rect x="212" y="52" width="170" height="144" rx="14" fill="#fff" stroke="' + GREY + '" stroke-width="2.5"/>' +
    nucleus(103, 98, 6, 6, 13) + nucleus(297, 98, 6, 7, 13) +
    lab(103, 160, 'A: 6p, 6n', 'A: 6p, 6n', INK, 18) + lab(103, 184, '12 amu', '12 amu', INK, 18) +
    lab(297, 160, 'B: 6p, 7n', 'B: 6p, 7n', INK, 18) + lab(297, 184, '13 amu', '13 amu', INK, 18) +
    '<path d="M103,204 L103,214 L297,214 L297,204" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-linejoin="round"/>' +
    lab(200, 240, 'Cùng nguyên tố không?', 'Same element?', ORANGE, 18) +
    bi(386, 24, 'Minh hoạ', 'Diagram', DIAG), 272);

  /* summary map: the atom in the middle, four branches (400-wide) */
  var mapPic = (function () {
    function boxAt(x, y, inner, vi, en) {
      return '<rect x="' + x + '" y="' + y + '" width="184" height="172" rx="16" fill="#fff" stroke="#94a3b8" stroke-width="2.5"/>' + inner + lab(x + 92, y + 132, vi, en, INK, 18);
    }
    function shells288(cx, cy) {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="#fecaca" stroke="' + RED + '" stroke-width="2.5"/>' + [2, 8, 8].map(function (k, i) {
        var r = 22 + i * 14, g = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + GREY + '" stroke-width="2" stroke-dasharray="4 4"/>';
        for (var j = 0; j < k; j++) { var a = -Math.PI / 2 + j / k * Math.PI * 2 + i * 0.35; g += '<circle cx="' + (cx + r * Math.cos(a)).toFixed(1) + '" cy="' + (cy + r * Math.sin(a)).toFixed(1) + '" r="4" fill="' + BLUE + '"/>'; }
        return g;
      }).join('');
    }
    var s = '<svg viewBox="0 0 400 444" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="444" rx="16" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="3"><path d="M200,222 L102,184 M200,222 L298,184 M200,222 L102,260 M200,222 L298,260"/></g>';
    s += boxAt(10, 12, cluster(102, 68, 3, 4, 11), 'Hạt nhân: p, n', 'Nucleus: p, n');
    s += boxAt(206, 12, shells288(298, 72), 'Vỏ: lớp 2, 8, 8', 'Shells: 2, 8, 8');
    var row = '';
    for (var i = 0; i < 4; i++) row += particle(48 + i * 36, 294, 'p', 10) + particle(48 + i * 36, 344, 'e', 10);
    s += boxAt(10, 260, row + T(102, 326, '=', '=', { size: 22, weight: 800, fill: INK }), 'Số p = số e', 'Protons = e⁻');
    s += boxAt(206, 260, '<circle cx="298" cy="316" r="42" fill="#dcfce7" stroke="#15803d" stroke-width="2.5" stroke-dasharray="5 5"/><circle cx="298" cy="316" r="3.5" fill="' + RED + '"/>',
      'Gần như rỗng', 'Mostly empty');
    s += '<rect x="122" y="192" width="156" height="60" rx="28" fill="#ccfbf1" stroke="' + TEAL + '" stroke-width="3"/>' +
      bi(200, 217, 'Nguyên tử', 'The atom', { size: 20, weight: 800, fill: '#134e4a' });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'c7-atom',
    version: 6,
    minutes: 35,
    summary: { vi: 'Cắt mãi một mẩu nhôm thì tới đâu là hết? Bên trong hạt nhỏ nhất ấy có gì, và vì sao nó gần như rỗng?', en: 'Keep cutting a piece of aluminium: where does it end? What is inside that smallest bit, and why is it almost empty?' },

    terms: [
      { vi: 'nguyên tử', en: 'atom' },
      { vi: 'hạt nhân', en: 'nucleus', note: { vi: 'số nhiều tiếng Anh: nuclei', en: 'plural: nuclei' } },
      { vi: 'proton', en: 'proton' },
      { vi: 'neutron', en: 'neutron' },
      { vi: 'electron', en: 'electron' },
      { vi: 'lớp electron', en: 'electron shell' },
      { vi: 'lớp ngoài cùng', en: 'outer shell', note: { vi: 'lớp electron xa hạt nhân nhất', en: 'the electron shell farthest from the nucleus' } },
      { vi: 'trung hoà về điện', en: 'electrically neutral' },
      { vi: 'điện tích', en: 'electric charge' },
      { vi: 'đơn vị khối lượng nguyên tử (amu)', en: 'atomic mass unit (amu)' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-11-30',
        title: { vi: 'Cấu tạo nguyên tử', en: 'Atomic structure' },
        url: 'https://www.youtube.com/watch?v=ZBWeQBmX5jA' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Mô hình nguyên tử Rutherford–Bohr', en: 'The Rutherford–Bohr atomic model' },
        url: 'https://www.youtube.com/watch?v=-GJTpY_MkVo' },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-30',
        title: { vi: 'Cấu tạo nguyên tử', en: 'Atomic structure' },
        url: 'https://www.youtube.com/watch?v=lz_gMkQr7YE' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Video tiếng Anh: thí nghiệm lá vàng của Rutherford', en: 'English videos: Rutherford\'s gold foil experiment' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('Rutherford gold foil experiment explained simply') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Con lấy một mẩu giấy nhôm bọc thức ăn và cắt đôi. Rồi cắt đôi một nửa. Rồi lại cắt đôi nữa. Giả sử con có một con dao nhỏ vô cùng, sắc vô cùng, và cứ cắt mãi như thế.', en: 'You take a piece of kitchen aluminium foil and cut it in half. Then cut one half in half. Then again. Imagine you had an endlessly tiny, endlessly sharp knife and just kept going.' },
        figure: { svg: figCut,
          alt: { vi: 'Một mẩu nhôm vuông bị cắt đôi nhiều lần, mỗi lần nhỏ hơn, cuối cùng là một dấu hỏi.', en: 'A square of aluminium cut in half again and again, getting smaller each time, ending with a question mark.' } },
        prompt: { vi: 'Cuối cùng chuyện gì xảy ra?', en: 'What happens in the end?' },
        options: [
          { text: { vi: 'Cắt mãi vẫn là nhôm, vì nhỏ đến đâu cũng chia đôi được tiếp và không bao giờ có hạt nhỏ nhất.', en: 'It stays aluminium forever: however small, you can always halve it again, so there is no smallest bit.' } },
          { text: { vi: 'Có một hạt nhỏ nhất vẫn là nhôm. Tách nó nữa thì ra những hạt không còn là nhôm.', en: 'There is a smallest bit that is still aluminium. Split it and the pieces are no longer aluminium.' } },
          { text: { vi: 'Cuối cùng còn một viên bi nhôm đặc ruột, nhỏ và cứng tới mức không gì tách ra được nữa.', en: 'You end up with a tiny solid ball of aluminium, so hard that nothing can split it any further.' } }
        ],
        answer: 1,
        reveal: { vi: 'Hạt nhỏ nhất còn là nhôm chính là **nguyên tử nhôm**. Nó không phải viên bi đặc, vì bên trong có hạt nhân (proton, neutron) và các electron. Tách nguyên tử ra thì được những hạt này, và chúng không còn là nhôm nữa. Proton, neutron, electron của nhôm giống hệt của sắt hay của carbon; chỉ có **số lượng** là khác.', en: 'The smallest bit that is still aluminium is an **aluminium atom**. It is not a solid ball: inside are a nucleus (protons, neutrons) and electrons. Split the atom and you get those particles, which are no longer aluminium. The protons, neutrons and electrons of aluminium are exactly like those of iron or carbon; only the **numbers** differ.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Đây là **xưởng lắp nguyên tử** của con. Hạt **đỏ** là proton, hạt **xám** là neutron, hạt **xanh** là electron. Bấm + và − để thêm, bớt từng hạt, rồi để ý xem tên nguyên tố, điện tích và khối lượng đổi theo hạt nào.', en: 'This is your **atom workshop**. **Red** particles are protons, **grey** ones are neutrons, **blue** ones are electrons. Press + and − to add or remove particles, and watch which particle changes the element name, the charge and the mass.' },
        widget: 'c7-atom/builder',
        tasks: [
          { id: 'carbon', auto: true, text: { vi: 'Lắp một nguyên tử carbon trung hoà, gồm 6 proton, 6 neutron và 6 electron.', en: 'Build a neutral carbon atom: 6 protons, 6 neutrons, 6 electrons.' } },
          { id: 'neutron', auto: true, text: { vi: 'Thêm một neutron. Cái gì thay đổi (tên, điện tích, khối lượng)? Cái gì giữ nguyên?', en: 'Add one neutron. What changes (name, charge, mass)? What stays the same?' } },
          { id: 'ion', auto: true, text: { vi: 'Từ một nguyên tử trung hoà, thêm hoặc bớt một electron. Nguyên tố có đổi tên không?', en: 'Starting from a neutral atom, add or remove one electron. Does the element change its name?' } },
          { id: 'proton', auto: true, text: { vi: 'Bây giờ thêm hoặc bớt một proton. Lần này chuyện gì xảy ra với tên nguyên tố?', en: 'Now add or remove one proton. What happens to the element name this time?' } },
          { id: 'shell2', auto: true, text: { vi: 'Thêm electron cho tới khi lớp thứ hai đầy. Lớp này chứa tối đa bao nhiêu electron?', en: 'Add electrons until the second shell is full. How many electrons does it hold at most?' } }
        ],
        phet: {
          sim: 'build-an-atom', locale: 'vi',
          title: { vi: 'Tạo dựng nguyên tử', en: 'Build an Atom' },
          task: { vi: 'Chọn màn **Nguyên tử** (Atom). Kéo proton, neutron, electron từ các khay vào nguyên tử và mở các ô hiển thị nguyên tố, điện tích, khối lượng. Con hãy tìm xem thêm loại hạt nào thì tên nguyên tố đổi.', en: 'Open the **Atom** screen. Drag protons, neutrons and electrons from the bins into the atom and open the boxes that show the element, charge and mass. Find out: adding which particle changes the element name?' }
        }
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Ở xưởng, con thấy: chỉ **số proton** làm đổi tên nguyên tố; thêm neutron chỉ làm nặng hơn; thêm bớt electron làm nguyên tử mang điện. Nhưng nguyên tử quá nhỏ để nhìn. Làm sao biết bên trong có gì?', en: 'In the workshop you saw: only the **number of protons** changes the element; neutrons only add mass; adding or removing electrons gives a charge. But atoms are far too small to see. So how do we know what is inside?' } },
          { type: 'chain', title: { vi: 'Thí nghiệm "bắn" vào lá vàng', en: 'The experiment of "shooting" at gold foil' }, items: [
            { svg: picSetup, alt: { vi: 'Một nguồn bắn các hạt nhỏ mang điện dương thành chùm vào một lá vàng rất mỏng.', en: 'A source fires a beam of tiny positive particles at a very thin gold foil.' },
              text: { vi: 'Khoảng năm 1909–1911, nhóm Rutherford bắn những hạt cực nhỏ mang điện dương vào lá vàng mỏng hơn sợi tóc hàng trăm lần.', en: 'Around 1909-1911, Rutherford\'s team fired tiny positive particles at a gold foil hundreds of times thinner than a hair.' } },
            { svg: picGuess, alt: { vi: 'Dự đoán thời đó: nguyên tử là quả cầu đặc, điện dương dàn đều. Các hạt bay qua và chỉ lệch rất ít.', en: 'The old prediction: atoms are filled balls with the positive charge spread out. The particles fly through with only tiny turns.' },
              text: { vi: 'Thời đó, người ta nghĩ nguyên tử là khối đặc, điện dương dàn đều: hạt chỉ lệch rất ít, không hạt nào bật lại.', en: 'People then pictured an atom as a filled ball with the positive charge spread out: particles should turn only a little, and none bounce back.' } },
            { svg: picEmpty, alt: { vi: 'Kết quả: nguyên tử vẽ bằng nét đứt, ở giữa có một chấm rất nhỏ. Hầu hết các hạt đi thẳng qua.', en: 'Result: atoms drawn as dashed circles with a tiny dot in the middle. Almost all particles go straight through.' } ,
              text: { vi: 'Thực tế thì **hầu hết** hạt đi thẳng qua như không có gì. Vậy nguyên tử phần lớn là **khoảng trống**.', en: 'In fact **almost all** went straight through as if nothing was there. So an atom is mostly **empty space**.' } },
            { svg: picHit, alt: { vi: 'Một nguyên tử phóng to (không theo tỉ lệ): hạt nhân dương ở giữa. Một hạt bay gần thì lệch mạnh, một hạt bay thẳng vào thì bật ngược lại. Bật ngược hiếm đến mức phải bắn rất nhiều hạt mới thấy một lần.', en: 'One atom, enlarged and not to scale: a positive nucleus in the middle. A particle passing close swerves sharply; one heading straight at it bounces back. Bounce-backs were so rare that a huge number of particles had to be fired to see one.' },
              text: { vi: 'Vài hạt lệch mạnh, rất hiếm hạt bật ngược. Vậy giữa nguyên tử có **hạt nhân** rất nhỏ, rất nặng, mang điện dương.', en: 'A few swerved sharply, and very rarely one bounced back. So the atom has a **nucleus**: tiny, heavy and positive.' } },
            { svg: picShellRegion, alt: { vi: 'Hạt nhân dương ở giữa, các electron mang điện âm ở các vòng phía ngoài.', en: 'A positive nucleus in the middle, negative electrons on the rings further out.' },
              text: { vi: 'Các electron mang điện âm ở phía ngoài, quanh hạt nhân, tạo thành **vỏ nguyên tử**.', en: 'The negative electrons are further out, around the nucleus, forming the **shell region** of the atom.' } }
          ] },
          { type: 'chain', title: { vi: 'Ba loại hạt và hai con số quan trọng', en: 'Three particles and two key numbers' }, items: [
            { svg: picProton, alt: { vi: 'Hạt proton màu đỏ: điện tích +1, khối lượng khoảng 1 amu.', en: 'A red proton: charge +1, mass about 1 amu.' },
              text: { vi: '**Proton** ở hạt nhân, điện tích +1, nặng khoảng **1 amu** (đơn vị khối lượng cho nguyên tử, vì gam quá lớn).', en: 'The **proton** is in the nucleus, has charge +1 and a mass of about **1 amu** (a mass unit for atoms, as grams are far too big).' } },
            { svg: picNeutron, alt: { vi: 'Hạt neutron màu xám: không mang điện, khối lượng khoảng 1 amu.', en: 'A grey neutron: no charge, mass about 1 amu.' },
              text: { vi: '**Neutron** cũng ở hạt nhân, không mang điện, cũng nặng khoảng 1 amu.', en: 'The **neutron** is also in the nucleus, has no charge, and also weighs about 1 amu.' } },
            { svg: picElectron, alt: { vi: 'Cái cân: một proton nặng bằng khoảng 1840 electron.', en: 'A balance: one proton weighs about as much as 1840 electrons.' },
              text: { vi: '**Electron** ở vỏ, điện tích −1, độ lớn bằng điện tích proton, nhưng nhẹ hơn proton khoảng 1840 lần.', en: 'The **electron** is in the shells. Its charge is −1, as big as a proton\'s, but it is about 1840 times lighter than a proton.' } },
            { svg: picNeutral, alt: { vi: 'Nguyên tử có hạt nhân +6 và 6 electron: 6 điện dương, 6 điện âm, tổng điện tích bằng 0.', en: 'An atom with a +6 nucleus and 6 electrons: 6 positive, 6 negative, total charge 0.' },
              text: { vi: 'Số proton = số electron: điện dương và âm triệt tiêu, nguyên tử **trung hoà về điện**.', en: '**As many electrons as protons**: the charges cancel, so the atom is **electrically neutral**.' } },
            { svg: picMass, alt: { vi: 'Hạt nhân carbon có 6 proton và 6 neutron: 6 + 6 = 12 amu. Electron ở ngoài gần như không có khối lượng.', en: 'A carbon nucleus with 6 protons and 6 neutrons: 6 + 6 = 12 amu. The electrons outside add almost no mass.' },
              text: { vi: 'Electron rất nhẹ, nên khối lượng (amu) ≈ số proton + số neutron. Carbon thường gặp: 6 + 6 = 12 amu.', en: 'Electrons are so light that the mass (amu) ≈ protons + neutrons. Common carbon: 6 + 6 = 12 amu.' } }
          ] },
          { type: 'figure', svg: picThree,
            alt: { vi: 'Ba cột so sánh tác động khi đổi từng hạt: thêm proton đổi nguyên tố, thêm neutron làm nặng hơn, đổi electron làm nguyên tử mang điện.', en: 'Three columns comparing particle changes: adding a proton changes the element, adding a neutron adds mass, changing electrons gives charge.' },
            caption: { vi: 'Đổi proton làm đổi tên nguyên tố; đổi neutron chỉ đổi khối lượng; đổi electron làm nguyên tử mang điện.', en: 'Changing protons changes the element; changing neutrons changes mass; changing electrons changes electric charge.' } },
          { type: 'check', question: { id: 'c-count', type: 'mcq',
            prompt: { vi: 'Hạt nhân của một nguyên tử trung hoà chứa 11 proton và 12 neutron. Vỏ nguyên tử đó có mấy electron?', en: 'The nucleus of a neutral atom holds 11 protons and 12 neutrons. How many electrons are in its shells?' },
            options: [
              { text: { vi: '11', en: '11' }, correct: true, feedback: { vi: 'Trung hoà nghĩa là điện dương và điện âm cân bằng, nên 11 proton cần đúng 11 electron. Đây là nguyên tử sodium.', en: 'Neutral means the positive and negative charges balance: 11 protons need exactly 11 electrons. This is a sodium atom.' } },
              { text: { vi: '12', en: '12' }, feedback: { vi: 'Neutron không mang điện nên không cần electron nào để cân bằng. Chỉ proton mới cần electron "đối trọng".', en: 'Neutrons carry no charge, so no electrons are needed to balance them. Only protons need electrons to cancel them out.' } },
              { text: { vi: '23', en: '23' }, feedback: { vi: '23 là tổng proton và neutron, dùng để ước khối lượng (khoảng 23 amu), không phải số electron.', en: '23 is protons plus neutrons, which estimates the mass (about 23 amu), not the number of electrons.' } }
            ],
            explain: { vi: 'Nguyên tử trung hoà có số electron = số proton. Neutron không ảnh hưởng tới điện tích.', en: 'Neutral atom: electrons = protons. Neutrons do not affect the charge.' } } },
          { type: 'chain', title: { vi: 'Electron xếp thành từng lớp', en: 'Electrons are arranged in shells' }, items: [
            { svg: picRings, alt: { vi: 'Hạt nhân ở giữa và ba vòng đánh số 1, 2, 3 từ trong ra ngoài.', en: 'A nucleus in the middle and three rings numbered 1, 2, 3 from the inside out.' },
              text: { vi: 'Electron không lộn xộn mà xếp thành **từng lớp** quanh hạt nhân; lớp trong gần hạt nhân nhất.', en: 'Electrons do not crowd randomly; they sit in **shells** around the nucleus, the inner shell closest to it.' } },
            { svg: picNeon, alt: { vi: 'Nguyên tử neon: lớp 1 có 2 electron (đầy), lớp 2 có 8 electron (đầy).', en: 'A neon atom: shell 1 has 2 electrons (full), shell 2 has 8 (full).' },
              text: { vi: 'Electron vào lớp trong trước. Lớp 1 chứa **tối đa 2**, lớp 2 **tối đa 8**.', en: 'Electrons fill the inner shell first. Shell 1 holds **at most 2**, shell 2 **at most 8**.' } },
            { svg: picNaK, alt: { vi: 'Sodium có các lớp 2, 8, 1. Potassium có các lớp 2, 8, 8, 1.', en: 'Sodium has shells 2, 8, 1. Potassium has shells 2, 8, 8, 1.' },
              text: { vi: 'Với 20 nguyên tố đầu, lớp 3 nhận tới 8 rồi sang lớp 4. Ví dụ sodium có 11 electron: 2, 8, 1.', en: 'For the first 20 elements, shell 3 takes up to 8, then shell 4 starts. Example: sodium has 11 electrons: 2, 8, 1.' } },
            { svg: picOuter, alt: { vi: 'Nguyên tử sodium, lớp ngoài cùng tô màu cam, có 1 electron.', en: 'A sodium atom with its outer shell coloured orange; it holds 1 electron.' },
              text: { vi: 'Lớp xa hạt nhân nhất có electron là **lớp ngoài cùng**. Số electron lớp này giải thích nhiều điều ở bài sau.', en: 'The farthest shell with electrons is the **outer shell**. Its electron count will explain a lot in the next lesson.' } }
          ] },
          { type: 'callout', kind: 'model', text: { vi: 'Hình vòng tròn là **mô hình Rutherford – Bohr**, một mô hình đơn giản hoá. Electron thật không chạy theo quỹ đạo tròn như hành tinh quanh Mặt Trời; ta không biết được đường đi chính xác của nó.', en: 'The ring picture is the **Rutherford-Bohr model**, a simplified model. Real electrons do not orbit in circles like planets round the Sun; we cannot know an exact path for them.' } },
          { type: 'callout', kind: 'model', text: { vi: 'Quy tắc 2, 8, 8, 2 chỉ dùng cho nguyên tử trung hoà ở trạng thái cơ bản của 20 nguyên tố đầu. Ở nguyên tố nặng hơn, lớp thứ ba chứa được hơn 8.', en: 'The 2, 8, 8, 2 filling is for neutral atoms in their ground state among the first 20 elements. In heavier elements the third shell can hold more than 8.' } },
          { type: 'figure', svg: figScale,
            alt: { vi: 'Một sân vận động nhìn từ trên xuống tượng trưng cho nguyên tử. Hạt nhân ở chính giữa chỉ nhỏ bằng hạt cát; vỏ electron ở tận khán đài ngoài cùng.', en: 'A stadium seen from above stands for an atom. The nucleus at the very centre is only the size of a grain of sand; the electron shells are out at the far stands.' },
            caption: { vi: 'Hạt nhân nhỏ hơn cả nguyên tử khoảng 100 000 lần (tính theo đường kính).', en: 'The nucleus is roughly 100,000 times smaller than the whole atom (across).' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Nguyên tử nhôm cũng màu bạc và bóng như mẩu nhôm."** Sai. Màu và độ bóng là tính chất của rất nhiều nguyên tử ở cạnh nhau. Một nguyên tử riêng lẻ không có màu hay độ bóng như thế.', en: '**"An aluminium atom is silvery and shiny too, like a piece of aluminium."** Wrong. Colour and shine belong to huge numbers of atoms side by side. A single atom has no such colour or shine.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Số neutron luôn bằng số proton."** Không. Hydrogen thường gặp có 1 proton, **0 neutron**. Sodium: 11 proton, 12 neutron; chlorine thường gặp: 17 proton, 18 neutron. Neutron không quyết định tên nguyên tố, nên số của nó có thể khác số proton.', en: '**"There are always as many neutrons as protons."** No. Ordinary hydrogen has 1 proton and **0 neutrons**. Sodium: 11 protons, 12 neutrons; common chlorine: 17 protons, 18 neutrons. Neutrons do not decide the element, so their number can differ.' } },
          { type: 'check', question: { id: 'c-oxygen', type: 'mcq',
            prompt: { vi: 'Nguyên tử oxygen có 8 proton và 8 electron. Nếu nó nhận thêm 1 electron thì nó trở thành gì?', en: 'An oxygen atom has 8 protons and 8 electrons. If it gains 1 more electron, what does it become?' },
            options: [
              { text: { vi: 'Vẫn là oxygen, nhưng mang điện âm (−1)', en: 'Still oxygen, now carrying a negative charge (−1)' }, correct: true, feedback: { vi: 'Số proton vẫn là 8 nên vẫn là oxygen. Có 8 điện dương và 9 điện âm, nên dư một điện âm.', en: 'It still has 8 protons, so it is still oxygen. 8 positive, 9 negative: one extra negative charge.' } },
              { text: { vi: 'Nguyên tố fluorine, vì fluorine có 9 electron', en: 'The element fluorine, since it has 9 electrons' }, feedback: { vi: 'Tên nguyên tố do số proton quyết định, không phải số electron. Trong xưởng, thêm electron chỉ làm đổi điện tích, tên vẫn giữ nguyên.', en: 'The element is decided by protons, not electrons. In the workshop, adding an electron only changed the charge; the name stayed.' } },
              { text: { vi: 'Vẫn là oxygen trung hoà, electron nhẹ quá nên không tính', en: 'Still neutral oxygen, as electrons are too light to count' }, feedback: { vi: 'Electron rất nhẹ nên gần như không đổi khối lượng, nhưng điện tích của nó lớn bằng điện tích proton. Thêm một electron là mất cân bằng điện.', en: 'Electrons are so light they barely change the mass, but their charge is as big as a proton\'s. One extra electron upsets the balance.' } }
            ],
            explain: { vi: 'Proton quyết định nguyên tố. Electron quyết định nguyên tử trung hoà hay mang điện. Neutron chỉ làm thay đổi khối lượng.', en: 'Protons decide the element. Electrons decide whether the atom is neutral or charged. Neutrons only change the mass.' } } },
          { type: 'callout', kind: 'real', text: { vi: 'Nguyên tử gần như rỗng, sao tay con không xuyên qua bàn? Vì mặt ngoài nguyên tử là electron mang điện âm. Electron của tay và của bàn đẩy nhau rất mạnh, không tuỳ ý chồng lên nhau được. (Giải thích đơn giản hoá.)', en: 'If atoms are mostly empty, why does your hand not pass through the table? The outside of every atom is negative electrons. The electrons of your hand and of the table push each other away very strongly and cannot simply overlap. (A simplified explanation.)' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: { vi: 'Sơ đồ: nguyên tử ở giữa, bốn nhánh. Hạt nhân gồm proton và neutron. Vỏ gồm các lớp electron 2, 8, 8. Số proton bằng số electron. Nguyên tử gần như rỗng, khối lượng dồn ở hạt nhân.', en: 'Map: the atom in the middle, four branches. The nucleus holds protons and neutrons. The shells hold electrons 2, 8, 8. Protons equal electrons. The atom is mostly empty, with its mass in the nucleus.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picMatter, alt: { vi: 'Mẩu nhôm phóng to: bên trong là các nguyên tử xếp sát nhau.', en: 'A piece of aluminium magnified: inside are atoms packed together.' },
            text: { vi: 'Mọi chất được tạo từ những hạt cực nhỏ: nguyên tử.', en: 'All matter is made of extremely tiny particles: atoms.' } },
          { svg: picParts, alt: { vi: 'Một nguyên tử có proton, neutron ở hạt nhân và electron ở vỏ. Nguyên tử hydrogen thường gặp chỉ có 1 proton và 1 electron, không có neutron.', en: 'An atom with protons and neutrons in the nucleus and electrons in the shells. An ordinary hydrogen atom has just 1 proton and 1 electron, no neutron.' },
            text: { vi: 'Hạt nhân: proton, neutron; vỏ: electron. Hydrogen thường gặp không có neutron.', en: 'Nucleus: protons, neutrons; shells: electrons. Ordinary hydrogen has no neutron.' } },
          { svg: picNeutral, alt: { vi: '6 proton và 6 electron: tổng điện tích bằng 0.', en: '6 protons and 6 electrons: total charge 0.' },
            text: { vi: 'Số proton = số electron: nguyên tử trung hoà về điện.', en: 'Protons = electrons: the atom is electrically neutral.' } },
          { svg: picNaK, alt: { vi: 'Sodium 2, 8, 1 và potassium 2, 8, 8, 1.', en: 'Sodium 2, 8, 1 and potassium 2, 8, 8, 1.' },
            text: { vi: 'Electron xếp lớp: tối đa 2, rồi 8, rồi 8, rồi sang lớp 4.', en: 'Electrons fill shells: up to 2, then 8, then 8, then shell 4.' } },
          { svg: picMass, alt: { vi: 'Hạt nhân carbon 6 + 6 = 12 amu, electron gần như không có khối lượng.', en: 'Carbon nucleus 6 + 6 = 12 amu; electrons add almost no mass.' },
            text: { vi: 'Khối lượng ≈ proton + neutron; nguyên tử gần như rỗng.', en: 'Mass ≈ protons + neutrons; the atom is mostly empty.' } },
          { svg: picIdentity, alt: { vi: 'Hạt nhân có 6 proton là carbon; thêm 1 proton thành 7 proton là nitrogen.', en: 'A nucleus with 6 protons is carbon; add 1 proton to get 7: nitrogen.' },
            text: { vi: 'Số proton quyết định tên nguyên tố.', en: 'The proton number decides the element.' } }
        ],
        links: [
          { lesson: 'c7-elements', note: { vi: 'Số proton quyết định nguyên tố; số lớp và số electron lớp ngoài cùng giải thích bảng tuần hoàn.', en: 'The proton number decides the element; the shells and outer electrons explain the periodic table.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-neutral', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Hạt nhân nguyên tử chlorine có 17 proton mang điện dương và 18 neutron. Vì sao cả nguyên tử vẫn không mang điện?', en: 'A chlorine nucleus has 17 positive protons and 18 neutrons. Why does the whole atom still have no charge?' },
            options: [
              { text: { vi: 'Vì vỏ có 17 electron, điện âm của chúng bù vừa đủ điện dương của 17 proton', en: 'Because 17 electrons in the shells carry just enough negative charge to cancel it' }, correct: true, feedback: { vi: '17 điện dương và 17 điện âm có tổng bằng 0. Neutron không góp điện tích nào.', en: '17 positive and 17 negative charges add up to 0. The neutrons add no charge at all.' } },
              { text: { vi: 'Vì 18 neutron trong hạt nhân hút hết điện dương của 17 proton nên không còn điện', en: 'Because the 18 neutrons in the nucleus soak up all the charge of the 17 protons' }, feedback: { vi: 'Neutron không mang điện và không "hút" điện tích của hạt khác. Hydrogen thường gặp không có neutron nào mà vẫn trung hoà.', en: 'Neutrons have no charge and do not "soak up" other charges. Ordinary hydrogen has no neutron at all and is still neutral.' } },
              { text: { vi: 'Vì neutron nhiều hơn proton nên hạt nhân không còn mang điện dương nữa', en: 'Because neutrons outnumber protons, so the nucleus is no longer positive' }, feedback: { vi: 'Dù có bao nhiêu neutron, hạt nhân có 17 proton vẫn mang 17 điện dương. Phần bù lại nằm ở vỏ nguyên tử.', en: 'However many neutrons there are, a nucleus with 17 protons still has 17 positive charges. What balances them is in the shells.' } },
              { text: { vi: 'Vì vỏ có 18 electron, cứ mỗi neutron lại cần một electron để cân bằng', en: 'Because the shells hold 18 electrons, one to balance each of the neutrons' }, feedback: { vi: 'Neutron không mang điện nên không cần electron cân bằng. 18 electron với 17 proton thì dư một điện âm.', en: 'Neutrons have no charge, so they need no electrons to balance them. 18 electrons with 17 protons would leave one extra negative charge.' } }
            ],
            explain: { vi: 'Nguyên tử trung hoà khi số electron ở vỏ bằng số proton ở hạt nhân. Neutron không ảnh hưởng tới điện tích.', en: 'An atom is neutral when the electrons in its shells match the protons in its nucleus. Neutrons do not affect the charge.' } },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Lan nói: "Nguyên tử giống quả bi ve thu nhỏ: đặc ruột, các electron chạy vòng tròn quanh nó như Trái Đất quanh Mặt Trời." Lan sai ở đâu?', en: 'Lan says: "An atom is like a tiny marble: solid inside, with electrons running in circles round it like Earth round the Sun." Where is Lan wrong?' },
            options: [
              { text: { vi: 'Nguyên tử gần như rỗng, còn các vòng tròn chỉ là mô hình chứ không phải đường đi thật', en: 'An atom is almost empty, and the circles are only a model, not the real paths' }, correct: true, feedback: { vi: 'Trong thí nghiệm lá vàng, hầu hết hạt đi thẳng qua, nên nguyên tử không đặc. Còn vòng tròn chỉ cho biết electron thuộc lớp nào.', en: 'The gold foil experiment: almost all particles passed straight through, so atoms are not solid. The circles only tell which shell an electron belongs to.' } },
              { text: { vi: 'Không sai gì, nguyên tử đặc ruột và electron chạy đúng như hành tinh quanh Mặt Trời', en: 'Nothing: an atom is solid and its electrons orbit just like planets do' }, feedback: { vi: 'Nếu nguyên tử đặc như bi ve, các hạt bắn vào lá vàng đã bị chặn gần hết. Thực tế hầu hết đi thẳng qua.', en: 'If atoms were solid like marbles, the particles fired at the gold foil would almost all be blocked. In fact almost all went straight through.' } },
              { text: { vi: 'Chỉ sai chỗ electron, vì chúng nằm trong hạt nhân cùng proton chứ không ở vỏ ngoài', en: 'Only the electrons: they sit inside the nucleus with the protons, not outside' }, feedback: { vi: 'Hạt nhân chỉ gồm proton và neutron. Electron ở vỏ, bên ngoài hạt nhân.', en: 'The nucleus holds only protons and neutrons. Electrons are in the shells, outside the nucleus.' } }
            ],
            explain: { vi: 'Nguyên tử = hạt nhân rất nhỏ ở giữa + vỏ electron, phần lớn là khoảng trống. Vòng tròn electron là mô hình đơn giản hoá.', en: 'Atom = a tiny nucleus in the middle + electron shells, mostly empty space. Electron rings are a simplified model.' } },

          { id: 'c7-at-err-neutron-element', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Thấy nguyên tử A có 6 proton, 6 neutron và nguyên tử B có 6 proton, 7 neutron, Bình kết luận A và B thuộc hai nguyên tố khác nhau. Bình sai ở đâu?', en: 'Seeing atom A (6 protons, 6 neutrons) and atom B (6 protons, 7 neutrons), Binh concludes they are different elements. Where is Binh wrong?' },
            figure: { svg: picSameElement,
              alt: { vi: 'Hai hạt nhân: A có 6 proton, 6 neutron (12 amu); B có 6 proton, 7 neutron (13 amu).', en: 'Two nuclei: A has 6 protons and 6 neutrons (12 amu); B has 6 protons and 7 neutrons (13 amu).' } },
            options: [
              { text: { vi: 'Cùng nguyên tố carbon vì đều có 6 proton, chỉ khác khối lượng', en: 'Both are carbon because both have 6 protons; only mass differs' }, correct: true, feedback: { vi: 'Các nguyên tử cùng số proton đều thuộc cùng một nguyên tố. A (12 amu) và B (13 amu) đều là carbon, B chỉ nặng hơn 1 amu.', en: 'Atoms with the same proton count belong to the same element. Both A (12 amu) and B (13 amu) are carbon; B is just 1 amu heavier.' } },
              { text: { vi: 'Khác nhau vì nguyên tử B mang điện dương lớn hơn nguyên tử A', en: 'They differ because atom B has a stronger positive charge than A' }, feedback: { vi: 'Neutron không mang điện nên thêm 1 neutron không đổi điện tích, và cũng không làm đổi tên nguyên tố.', en: 'Neutrons carry zero charge, so adding a neutron changes neither electric charge nor the element\'s identity.' } },
              { text: { vi: 'A và B chỉ cùng nguyên tố khi số neutron luôn bằng đúng số proton', en: 'They match only when neutron count equals proton count' }, feedback: { vi: 'Số neutron không cần bằng số proton (ví dụ sodium có 11 proton, 12 neutron). Chỉ cần cùng số proton là cùng nguyên tố.', en: 'Neutrons do not need to equal protons (sodium has 11p, 12n). Matching proton count alone defines the same element.' } }
            ],
            explain: { vi: 'Hai nguyên tử có cùng số proton (6p) luôn thuộc cùng nguyên tố carbon; khác số neutron chỉ làm khối lượng nguyên tử khác nhau (12 amu và 13 amu).', en: 'Atoms sharing 6 protons are always carbon; differing neutron counts only change atomic mass (12 amu vs 13 amu).' } },

          { id: 'p-neutron', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Một nguyên tử lithium trung hoà (3 proton, 3 neutron, 3 electron) nhận thêm 1 neutron và mất 1 electron. Điều gì xảy ra?', en: 'A neutral lithium atom (3 protons, 3 neutrons, 3 electrons) gains 1 neutron and loses 1 electron. What happens?' },
            options: [
              { text: { vi: 'Vẫn là lithium, nặng thêm khoảng 1 amu và mang điện dương', en: 'Still lithium, about 1 amu heavier and positively charged' }, correct: true, feedback: { vi: 'Vẫn 3 proton nên vẫn là lithium. Neutron thêm khoảng 1 amu. Còn 2 electron nên dư một điện dương.', en: 'It still has 3 protons, so it is lithium. The neutron adds about 1 amu. With 2 electrons left, there is one extra positive charge.' } },
              { text: { vi: 'Vẫn là lithium như cũ, vì một hạt thêm bù cho một hạt bớt', en: 'Still the same lithium, as one gain makes up for one loss' }, feedback: { vi: 'Neutron và electron khác nhau cả về khối lượng lẫn điện tích nên không bù cho nhau.', en: 'A neutron and an electron differ in both mass and charge, so they cannot make up for each other.' } },
              { text: { vi: 'Thành helium, vì chỉ còn 2 electron giống nguyên tử helium', en: 'It becomes helium, because it now has 2 electrons like helium' }, feedback: { vi: 'Tên nguyên tố do số proton quyết định. Helium có 2 proton, còn hạt này có 3.', en: 'The proton number decides the element. Helium has 2 protons; this particle has 3.' } }
            ],
            explain: { vi: 'Xét riêng từng hạt: neutron đổi khối lượng, electron đổi điện tích, chỉ proton đổi nguyên tố.', en: 'Take each particle in turn: neutrons change the mass, electrons change the charge, and only protons change the element.' } },

          { id: 'c7-at-whatif-add-proton', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Lần này ta đổi hạt nhân: lấy bớt 1 proton của nguyên tử oxygen (8 proton, 8 neutron, 8 electron). Con đoán điều gì xảy ra?', en: 'This time change the nucleus: take 1 proton away from an oxygen atom (8 protons, 8 neutrons, 8 electrons). What do you think happens?' },
            figure: { svg: picAddProton,
              alt: { vi: 'Nguyên tử oxygen 8p, 8n, 8e bớt 1 proton còn 7p, 8n, 8e, kèm dấu hỏi.', en: 'An oxygen atom (8p, 8n, 8e) loses 1 proton to leave 7p, 8n, 8e, with a question mark.' } },
            options: [
              { text: { vi: 'Thành nguyên tố khác (nitrogen) và mang điện âm', en: 'It becomes another element (nitrogen), negatively charged' }, correct: true, feedback: { vi: 'Còn 7 proton nên là nitrogen. Có 8 electron mà chỉ 7 proton nên dư một điện âm.', en: 'With 7 protons it is nitrogen. There are 8 electrons but only 7 protons, so one negative charge is left over.' } },
              { text: { vi: 'Vẫn là oxygen trung hoà, chỉ nhẹ đi khoảng 1 amu', en: 'It stays neutral oxygen, just about 1 amu lighter than before' }, feedback: { vi: 'Đúng là nhẹ đi khoảng 1 amu, nhưng nếu chỉ có thế thì hạt bị bớt là neutron. Bớt proton còn làm đổi nguyên tố và điện tích.', en: 'It does get about 1 amu lighter, but that alone fits losing a neutron. Losing a proton also changes the element and the charge.' } },
              { text: { vi: 'Vẫn là oxygen nhưng mang điện dương vì mất một hạt', en: 'It stays oxygen but turns positive after losing a particle' }, feedback: { vi: 'Hạt mất đi là proton mang điện dương, nên phần còn lại dư điện âm. Oxygen phải có 8 proton.', en: 'The lost particle is a positive proton, so what is left has extra negative charge. Oxygen must have 8 protons.' } }
            ],
            explain: { vi: 'Bớt 1 proton: 8 → 7 nên oxygen thành nitrogen. Số electron vẫn là 8 nên điện tích là 7 − 8 = −1.', en: 'Removing 1 proton takes 8 to 7, so oxygen becomes nitrogen. There are still 8 electrons, so the charge is 7 − 8 = −1.' } },

          { id: 'p-aluminium', type: 'mcq', kind: 'predict',
            prompt: { vi: 'Nguyên tử aluminium (nhôm) có 13 electron. Chúng xếp vào các lớp thế nào?', en: 'An aluminium atom has 13 electrons. How are they arranged in shells?' },
            options: [
              { text: { vi: '2, 8, 3', en: '2, 8, 3' }, correct: true, feedback: { vi: 'Lớp 1 đầy với 2, lớp 2 đầy với 8, còn 13 − 10 = 3 electron ở lớp 3 (lớp ngoài cùng).', en: 'Shell 1 is full with 2, shell 2 is full with 8, leaving 13 − 10 = 3 electrons in shell 3 (the outer shell).' } },
              { text: { vi: '2, 10, 1', en: '2, 10, 1' }, feedback: { vi: 'Lớp thứ hai chỉ chứa tối đa 8 electron, không phải 10. Khi đủ 8, electron mới sang lớp tiếp theo.', en: 'The second shell holds at most 8, not 10. Only after 8 do electrons go to the next shell.' } },
              { text: { vi: '8, 3, 2', en: '8, 3, 2' }, feedback: { vi: 'Lớp thứ nhất, gần hạt nhân nhất, chỉ chứa tối đa 2 electron chứ không phải 8.', en: 'The first shell, closest to the nucleus, holds at most 2 electrons, not 8.' } },
              { text: { vi: '2, 3, 8', en: '2, 3, 8' }, feedback: { vi: 'Electron lấp đầy lớp trong trước. Lớp 2 phải đủ 8 rồi mới có electron ở lớp 3, nên lớp 2 không thể chỉ có 3.', en: 'Electrons fill the inner shell first: shell 2 must have all 8 before shell 3 gets any, so shell 2 cannot hold just 3.' } }
            ],
            explain: { vi: 'Electron xếp theo quy tắc 2, 8, 8, 2 của mô hình. Lớp trong đầy trước (2), rồi tới lớp hai (8), phần còn lại sang lớp tiếp theo. Quy tắc này chỉ dùng cho nguyên tử trung hoà ở trạng thái cơ bản của 20 nguyên tố đầu.', en: 'Arrange electrons with the model\'s 2, 8, 8, 2 rule: fill the inner shell first (2), then the second (8), and the rest go to the next shell. The rule is only for neutral, ground-state atoms of the first 20 elements.' } },

          { id: 'p-mass', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một nguyên tử có 8 proton, 8 neutron và 8 electron. Khối lượng của nó khoảng bao nhiêu amu?', en: 'An atom has 8 protons, 8 neutrons and 8 electrons. About how many amu is its mass?' },
            answer: 16, tolerance: 0, unit: { vi: 'amu', en: 'amu' },
            commonErrors: [
              { value: 24, feedback: { vi: 'Con đã cộng cả 8 electron. Electron nhẹ hơn proton khoảng 1840 lần nên 8 electron cộng lại vẫn chưa tới 0,01 amu.', en: 'You counted the 8 electrons too. An electron is about 1840 times lighter than a proton; 8 of them add less than 0.01 amu.' } },
              { value: 8, feedback: { vi: 'Neutron cũng nặng khoảng 1 amu như proton. Hãy cộng cả hai loại hạt trong hạt nhân.', en: 'Neutrons weigh about 1 amu each, just like protons. Add both kinds of particle in the nucleus.' } }
            ],
            wrongFeedback: { vi: 'Hạt nào nặng khoảng 1 amu, hạt nào nhẹ gần như không đáng kể?', en: 'Which particles weigh about 1 amu, and which are almost weightless?' },
            explain: { vi: '8 proton + 8 neutron ≈ 16 amu, còn electron gần như không đáng kể. Đây là nguyên tử oxygen.', en: '8 protons + 8 neutrons ≈ 16 amu; electrons barely count. This is an oxygen atom.' } },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: { vi: 'Mỗi đặc điểm sau là của hạt nào?', en: 'Which particle does each description belong to?' },
            buckets: [ { id: 'p', label: { vi: 'Proton', en: 'Proton' } }, { id: 'n', label: { vi: 'Neutron', en: 'Neutron' } }, { id: 'e', label: { vi: 'Electron', en: 'Electron' } } ],
            items: [
              { text: { vi: 'Mang điện dương', en: 'Positively charged' }, bucket: 'p', feedback: { vi: 'Proton mang điện +1.', en: 'A proton carries a +1 charge.' } },
              { text: { vi: 'Không mang điện', en: 'No charge' }, bucket: 'n', feedback: { vi: 'Neutron trung hoà, đúng như tên gọi "neutral".', en: 'The neutron is neutral, just as its name suggests.' } },
              { text: { vi: 'Mang điện âm', en: 'Negatively charged' }, bucket: 'e', feedback: { vi: 'Electron mang điện −1.', en: 'An electron carries a −1 charge.' } },
              { text: { vi: 'Số lượng của nó quyết định đây là nguyên tố nào', en: 'Its number decides which element this is' }, bucket: 'p', feedback: { vi: 'Đổi số proton là đổi nguyên tố, như con thấy trong xưởng.', en: 'Change the proton number and you change the element, as you saw in the workshop.' } },
              { text: { vi: 'Xếp thành từng lớp ở vỏ nguyên tử', en: 'Arranged in shells around the nucleus' }, bucket: 'e', feedback: { vi: 'Proton và neutron ở trong hạt nhân; chỉ electron ở các lớp vỏ.', en: 'Protons and neutrons are in the nucleus; only electrons are in the shells.' } },
              { text: { vi: 'Thêm vào chỉ làm nguyên tử nặng hơn, không đổi điện tích hay tên', en: 'Adding one only makes the atom heavier; charge and name stay' }, bucket: 'n', feedback: { vi: 'Neutron nặng khoảng 1 amu nhưng không mang điện và không đổi số proton.', en: 'A neutron weighs about 1 amu but has no charge and does not change the proton number.' } },
              { text: { vi: 'Nhẹ đến mức thường bỏ qua khi tính khối lượng nguyên tử', en: 'So light it is usually ignored when working out an atom\'s mass' }, bucket: 'e', feedback: { vi: 'Electron nhẹ hơn proton khoảng 1840 lần.', en: 'An electron is about 1840 times lighter than a proton.' } }
            ],
            explain: { vi: 'Proton: điện +, quyết định nguyên tố. Neutron: không điện, thêm khối lượng. Electron: điện −, rất nhẹ, xếp lớp ở vỏ.', en: 'Proton: + charge, decides the element. Neutron: no charge, adds mass. Electron: − charge, very light, arranged in shells.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Nguyên tử ở quanh con mọi lúc: trong mặt bàn, trong lõi bút chì, trong quả bóng bay. Hãy dùng những gì vừa học để giải thích vài chuyện rất đời thường.', en: 'Atoms are all around you all the time: in the table, in pencil lead, in a balloon. Use what you just learned to explain a few everyday things.' },
        questions: [
          { id: 'a-balloon', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Con cọ quả bóng bay vào tóc khô rồi đưa bóng lại gần, thì tóc dựng lên bám theo bóng. Khi cọ, loại hạt nào đã chuyển từ tóc sang bóng?', en: 'You rub a balloon on dry hair, then hold it nearby: the hair stands up and follows the balloon. While rubbing, which particles moved from the hair to the balloon?' },
            options: [
              { text: { vi: 'Electron, vì chúng ở vỏ ngoài nguyên tử nên dễ bị cọ chuyển đi', en: 'Electrons, because they sit in the outer shells and rub off easily' }, correct: true, feedback: { vi: 'Electron ở vỏ nên dễ bị cọ đi. Bóng nhận thêm electron nên mang điện âm, tóc mất electron nên mang điện dương, và hai bên hút nhau.', en: 'Electrons are on the outside, so they rub off easily. The balloon gains electrons and turns negative, the hair loses some and turns positive, and they attract.' } },
              { text: { vi: 'Proton, vì proton là hạt mang điện nên bị cọ kéo từ tóc sang bóng', en: 'Protons, because they carry charge and get pulled from hair to balloon' }, feedback: { vi: 'Proton nằm sâu trong hạt nhân, bị giữ rất chặt. Cọ xát không lấy được proton; nếu lấy được thì nguyên tử đã đổi thành nguyên tố khác.', en: 'Protons sit deep in the nucleus, held very tightly. Rubbing cannot remove them; if it could, the atoms would turn into other elements.' } },
              { text: { vi: 'Không hạt nào chuyển cả; cọ xát tự tạo ra điện tích mới ở quả bóng', en: 'No particle moves; rubbing creates brand-new charge right on the balloon' }, feedback: { vi: 'Điện tích không tự sinh ra. Cọ xát chỉ chuyển electron sẵn có từ vật này sang vật kia.', en: 'Charge does not appear from nothing. Rubbing only moves existing electrons from one object to the other.' } }
            ],
            explain: { vi: 'Vật nhiễm điện khi nhận thêm hoặc mất bớt electron. Hạt nhân không thay đổi.', en: 'An object becomes charged when it gains or loses electrons. The nuclei do not change.' } },

          { id: 'a-microscope', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Bạn của con nói: "Mượn kính hiển vi của phòng thí nghiệm trường, soi giấy nhôm thật kĩ là sẽ thấy từng nguyên tử nhôm." Con nghĩ sao?', en: 'Your friend says: "Borrow the school lab microscope, look at foil closely enough and you will see each aluminium atom." What do you think?' },
            options: [
              { text: { vi: 'Không thấy được vì nguyên tử nhỏ hơn mức nhỏ nhất kính hiển vi ánh sáng nhìn được', en: 'No: atoms are far smaller than the smallest detail a light microscope can resolve' }, correct: true, feedback: { vi: 'Kính hiển vi trường học thấy được tế bào, cỡ phần trăm milimét. Nguyên tử nhỏ hơn tế bào khoảng 100 000 lần.', en: 'A school microscope can show cells, about a hundredth of a millimetre. Atoms are roughly 100,000 times smaller than a cell.' } },
              { text: { vi: 'Thấy được, nếu chỉnh độ phóng đại lên lớn nhất và soi thật kĩ mép giấy nhôm', en: 'Yes, if you set maximum magnification and study the foil edge very closely' }, feedback: { vi: 'Kính hiển vi ánh sáng có giới hạn. Vật nhỏ hơn mức đó thì phóng to thêm cũng chỉ thấy nhoè. Nguyên tử nhỏ hơn giới hạn đó rất nhiều.', en: 'Light microscopes have a limit: below it, more magnification only gives a blur. Atoms are far below that limit.' } },
              { text: { vi: 'Thấy hạt nhân nhưng không thấy electron, vì hạt nhân nặng hơn nên dễ nhìn hơn', en: 'You see only the nuclei, because heavier nuclei are much easier to spot' }, feedback: { vi: 'Hạt nhân còn nhỏ hơn cả nguyên tử khoảng 100 000 lần, nên càng không thể thấy bằng kính hiển vi thường. Nặng hay nhẹ không giúp nhìn thấy.', en: 'A nucleus is about 100,000 times smaller than the atom, so it is even less visible in an ordinary microscope. Being heavier does not make it visible.' } }
            ],
            explain: { vi: 'Biết về nguyên tử không phải nhờ nhìn trực tiếp mà nhờ thí nghiệm khéo léo (như lá vàng) và các kính hiển vi đặc biệt.', en: 'We know about atoms not by looking directly but through clever experiments (like the gold foil) and special microscopes.' } },

          { id: 'a-carbon', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Một mẩu than chì cực nhỏ rơi ra từ ruột bút chì gồm 1 000 nguyên tử carbon trung hoà. Giả sử nó bị cọ mất 5 electron. Lúc này mẩu than chì có bao nhiêu proton và electron?', en: 'A tiny speck of graphite from a pencil holds 1,000 neutral carbon atoms. Suppose rubbing removes 5 electrons from it. How many protons and electrons does the speck have now?' },
            options: [
              { text: { vi: '6 000 proton và 5 995 electron', en: '6,000 protons and 5,995 electrons' }, correct: true, feedback: { vi: 'Mỗi nguyên tử carbon có 6 proton và 6 electron, nên 1 000 nguyên tử có 6 000 hạt mỗi loại. Chỉ electron bị cọ mất: 6 000 − 5 = 5 995.', en: 'Each carbon atom has 6 protons and 6 electrons, so 1,000 atoms have 6,000 of each. Only electrons are rubbed off: 6,000 − 5 = 5,995.' } },
              { text: { vi: '5 995 proton và 5 995 electron', en: '5,995 protons and 5,995 electrons' }, feedback: { vi: 'Proton nằm trong hạt nhân nên không bị cọ mất theo electron. Mẩu than chì không còn trung hoà nữa.', en: 'Protons are inside the nuclei, so they do not rub off along with the electrons. The speck is no longer neutral.' } },
              { text: { vi: '6 000 proton và 6 005 electron', en: '6,000 protons and 6,005 electrons' }, feedback: { vi: 'Đó là khi nhận thêm 5 electron. Ở đây mẩu than chì mất electron nên số electron phải giảm.', en: 'That would be after gaining 5 electrons. Here the speck loses electrons, so their number must go down.' } }
            ],
            explain: { vi: 'Lúc trung hoà, số proton = số electron = 6 × 1 000 = 6 000. Mất 5 electron thì mẩu than chì dư 5 điện dương.', en: 'While neutral, protons = electrons = 6 × 1,000 = 6,000. After losing 5 electrons, the speck has 5 extra positive charges.' } }
        ],
        mission: { vi: 'Con lấy hạt đậu (hoặc nút áo) ba màu để làm proton, neutron, electron, rồi vẽ các vòng tròn trên giấy. Hãy lắp mô hình nguyên tử oxygen (8 proton, 8 neutron, 8 electron) và xếp electron thành 2, 6. Sau đó giải thích cho bố mẹ vì sao nguyên tử này trung hoà và vì sao hình không đúng tỉ lệ.', en: 'Use beans (or buttons) of three colours as protons, neutrons and electrons and draw rings on paper. Build an oxygen atom (8 protons, 8 neutrons, 8 electrons) with electrons placed 2, 6. Explain to your parents why it is neutral and why the picture is not to scale.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'parts', front: { vi: 'Nguyên tử gồm những phần nào? Mỗi phần chứa hạt gì?', en: 'What are the parts of an atom? Which particles does each part hold?' },
            back: { vi: 'Hạt nhân ở giữa gồm proton (+) và neutron (không điện); hydrogen thường gặp chỉ có 1 proton, không có neutron. Vỏ gồm các electron (−) xếp thành lớp.', en: 'A central nucleus of protons (+) and neutrons (no charge); ordinary hydrogen has just 1 proton and no neutron. Shells of electrons (−) around it.' } },
          { id: 'neutral', front: { vi: 'Vì sao nguyên tử trung hoà về điện?', en: 'Why is an atom electrically neutral?' },
            back: { vi: 'Vì số proton bằng số electron, và điện tích mỗi hạt lớn bằng nhau nhưng trái dấu.', en: 'Because it has as many electrons as protons, and their charges are equal in size but opposite.' } },
          { id: 'identity', front: { vi: 'Thêm 1 electron, 1 neutron hay 1 proton thì nguyên tố mới đổi tên? Vì sao?', en: 'Adding 1 electron, 1 neutron or 1 proton: which one changes the element? Why?' },
            back: { vi: 'Chỉ thêm proton. Số proton quyết định nguyên tố; electron đổi điện tích, neutron đổi khối lượng.', en: 'Only a proton. The proton number decides the element; electrons change the charge, neutrons change the mass.' } },
          { id: 'shells', front: { vi: 'Hãy xếp 11 electron của sodium vào các lớp. Mỗi lớp chứa tối đa bao nhiêu?', en: 'Arrange sodium\'s 11 electrons in shells. What is the limit of each shell?' },
            back: { vi: '2, 8, 1. Lớp 1 tối đa 2, lớp 2 tối đa 8 (với 20 nguyên tố đầu, lớp 3 cũng tối đa 8).', en: '2, 8, 1. Shell 1 holds up to 2, shell 2 up to 8 (for the first 20 elements, shell 3 up to 8).' },
            figure: { svg: figSodium, alt: { vi: 'Sơ đồ nguyên tử sodium với các lớp 2, 8, 1.', en: 'Sodium atom with shells 2, 8, 1.' } } },
          { id: 'empty', front: { vi: 'Thí nghiệm lá vàng cho biết hai điều gì về nguyên tử?', en: 'What two things did the gold foil experiment reveal about atoms?' },
            back: { vi: 'Hầu hết hạt đi thẳng, nên nguyên tử phần lớn là khoảng trống. Rất hiếm hạt bật lại, nên ở giữa có hạt nhân rất nhỏ, nặng, mang điện dương.', en: 'Most particles went straight through: atoms are mostly empty. Very rarely one bounced back: there is a tiny, heavy, positive nucleus.' } },
          { id: 'mass', front: { vi: 'Làm sao ước khối lượng một nguyên tử theo amu? Vì sao bỏ qua electron?', en: 'How do you estimate an atom\'s mass in amu? Why ignore the electrons?' },
            back: { vi: 'Cộng số proton và số neutron (mỗi hạt khoảng 1 amu). Electron nhẹ hơn proton khoảng 1840 lần.', en: 'Add the protons and the neutrons (about 1 amu each). An electron is about 1840 times lighter than a proton.' } },
          { id: 'myth-neutrons', front: { vi: 'Câu sau đúng hay sai: "Nguyên tử nào cũng có số neutron bằng số proton." Hãy cho ví dụ.', en: 'True or false: "Every atom has as many neutrons as protons." Give an example.' },
            back: { vi: 'Sai. Hydrogen thường gặp có 1 proton, 0 neutron; sodium có 11 proton, 12 neutron.', en: 'False. Ordinary hydrogen has 1 proton and 0 neutrons; sodium has 11 protons and 12 neutrons.' } },
          { id: 'model', front: { vi: 'Electron có thật sự chạy theo vòng tròn quanh hạt nhân như hành tinh không?', en: 'Do electrons really travel in circles round the nucleus like planets?' },
            back: { vi: 'Không. Vòng tròn là mô hình đơn giản hoá cho biết electron thuộc lớp nào; electron thật không có đường đi xác định.', en: 'No. The circles are a simplified model showing which shell an electron is in; real electrons have no fixed path.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js; đã nâng cỡ chữ theo luật 91 (NC-NEON-24). */
(function (root) { root.KL.extendLesson("c7-atom", {
 "figures": {
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"92\" cy=\"116\" r=\"54\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><circle cx=\"92\" cy=\"116\" r=\"34\" fill=\"#60a5fa\" stroke=\"#1e40af\" stroke-width=\"2.5\"/><circle cx=\"80\" cy=\"102\" r=\"9\" fill=\"#bfdbfe\"/><rect x=\"168\" y=\"30\" width=\"218\" height=\"72\" rx=\"12\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"277\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Đặc ruột như bi ve?</text><text class=\"en\" x=\"277\" y=\"82\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">Solid like a marble?</text></g><circle cx=\"277\" cy=\"154\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"277\" y=\"162\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Quả bi ve đặc ruột có vòng tròn quanh kèm câu hỏi của Lan nguyên tử có đặc ruột không.",
    "en": "Solid glass marble with rings around it and Lan asking if atoms are solid like marbles."
   }
  },
  "a-balloon": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"106\" cy=\"134\" r=\"34\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><path d=\"M126,104 Q158,86 196,94 M134,116 Q168,108 198,110 M136,130 Q168,128 198,126\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><ellipse cx=\"246\" cy=\"108\" rx=\"44\" ry=\"52\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"2.5\"/><circle cx=\"342\" cy=\"108\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"342\" y=\"116\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Quả bóng bay sau khi cọ xát hút các sợi tóc dựng lên kèm dấu hỏi hạt chuyển dịch.",
    "en": "Rubbed balloon attracting standing hair strands with a question mark for moving particles."
   }
  },
  "a-carbon": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"rotate(28 62 96)\"><rect x=\"50\" y=\"26\" width=\"24\" height=\"84\" rx=\"3\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"2\"/><polygon points=\"50,110 74,110 62,138\" fill=\"#fde8c8\" stroke=\"#ca8a04\" stroke-width=\"2\"/><polygon points=\"57,126 67,126 62,138\" fill=\"#334155\"/></g><path d=\"M42,134 Q62,146 80,136 T116,138\" fill=\"none\" stroke=\"#475569\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"116\" cy=\"138\" r=\"7\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2\"/><path d=\"M118,131 L156,58 M123,140 L176,130\" stroke=\"#0f766e\" stroke-width=\"2\" stroke-dasharray=\"4 4\"/><circle cx=\"200\" cy=\"87\" r=\"50\" fill=\"#ffffff\" stroke=\"#0f766e\" stroke-width=\"2.5\"/><circle cx=\"186\" cy=\"62\" r=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"186\" y=\"68\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">C</text><circle cx=\"214\" cy=\"62\" r=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"214\" y=\"68\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">C</text><circle cx=\"172\" cy=\"87\" r=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"172\" y=\"93\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">C</text><circle cx=\"200\" cy=\"87\" r=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"200\" y=\"93\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">C</text><circle cx=\"228\" cy=\"87\" r=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"228\" y=\"93\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">C</text><circle cx=\"186\" cy=\"112\" r=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"186\" y=\"118\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">C</text><circle cx=\"214\" cy=\"112\" r=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"214\" y=\"118\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">C</text><path d=\"M258,87 L294,87 M286,80 L294,87 L286,94\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"277\" y=\"64\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">−5 e⁻</text><rect x=\"304\" y=\"42\" width=\"82\" height=\"90\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"345\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#b91c1c\">? p⁺</text><text x=\"345\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d4ed8\">? e⁻</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#334155\">1 000 nguyên tử carbon</text><text class=\"en\" x=\"200\" y=\"198\" text-anchor=\"middle\" font-size=\"18\" fill=\"#334155\">1,000 carbon atoms</text></g></svg>",
   "alt": {
    "vi": "Nét bút chì, một mẩu than chì được phóng to gồm nhiều nguyên tử C, mất 5 electron, còn bao nhiêu proton và electron?",
    "en": "A pencil line with one speck magnified to show many C atoms; it loses 5 electrons. How many protons and electrons are left?"
   }
  }
 },
 "cards": {
  "parts": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"122\" cy=\"110\" r=\"50\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.5\"/><circle cx=\"122\" cy=\"60\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"122\" cy=\"160\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"122\" cy=\"110\" r=\"76\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.5\"/><circle cx=\"122\" cy=\"34\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"46\" cy=\"110\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"122\" cy=\"186\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"198\" cy=\"110\" r=\"4\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"122\" cy=\"110\" r=\"24\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"122\" y=\"116\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#991b1b\">p, n</text><rect x=\"226\" y=\"24\" width=\"156\" height=\"50\" rx=\"10\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><rect x=\"226\" y=\"86\" width=\"156\" height=\"50\" rx=\"10\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"226\" y=\"148\" width=\"156\" height=\"50\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"304\" y=\"56\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#991b1b\">Proton (+)</text><text x=\"304\" y=\"118\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#334155\">Neutron (0)</text><text x=\"304\" y=\"180\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Electron (−)</text></svg>",
   "alt": {
    "vi": "Mô hình nguyên tử chỉ rõ proton dương, neutron không mang điện ở hạt nhân và electron âm.",
    "en": "Atom diagram labelling positive proton, neutral neutron in nucleus, and negative electron."
   }
  },
  "neutral": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"74\" y1=\"112\" x2=\"326\" y2=\"112\" stroke=\"#334155\" stroke-width=\"5\"/><polygon points=\"200,112 178,152 222,152\" fill=\"#64748b\"/><rect x=\"32\" y=\"60\" width=\"136\" height=\"46\" rx=\"10\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><rect x=\"232\" y=\"60\" width=\"136\" height=\"46\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"100\" y=\"90\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#991b1b\">Proton (+)</text><text x=\"300\" y=\"90\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Electron (−)</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Trung hoà về điện</text><text class=\"en\" x=\"200\" y=\"207\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Electrically neutral</text></g></svg>",
   "alt": {
    "vi": "Cân thăng bằng giữa số proton dương và số electron âm chứng tỏ nguyên tử trung hoà điện.",
    "en": "Balanced scale between protons (+) and electrons (−) showing electrically neutral atoms."
   }
  },
  "mass": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"20\" width=\"174\" height=\"56\" rx=\"10\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><rect x=\"206\" y=\"20\" width=\"174\" height=\"56\" rx=\"10\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"20\" y=\"90\" width=\"360\" height=\"52\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"107\" y=\"55\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#991b1b\">1 p ≈ 1 amu</text><text x=\"293\" y=\"55\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#334155\">1 n ≈ 1 amu</text><text x=\"200\" y=\"123\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">1 e ≈ 0,00055 amu</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"178\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Tập trung ở hạt nhân</text><text class=\"en\" x=\"200\" y=\"202\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Mass in nucleus</text></g></svg>",
   "alt": {
    "vi": "So sánh khối lượng: 1 p ≈ 1 amu, 1 n ≈ 1 amu, 1 e rất nhẹ.",
    "en": "Mass comparison: 1 p ≈ 1 amu, 1 n ≈ 1 amu, and 1 e ≈ 0.00055 amu."
   }
  }
 },
 "games": [
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-atom-shell-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Tự xếp electron vào các lớp rồi đưa mỗi nguyên tử về đúng số lớp.",
     "en": "Place the electrons in shells yourself, then sort each atom by its number of shells."
    },
    "explain": {
     "vi": "Các electron xếp từ trong ra ngoài: lớp 1 tối đa 2 e, lớp 2 tối đa 8 e, phần dư sang lớp 3 (đây cũng chính là số thứ tự chu kì trong bảng tuần hoàn).",
     "en": "Electrons fill from the inside out: up to 2 in shell 1, 8 in shell 2, and the rest in shell 3 (matching the period number)."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "1 lớp electron",
       "en": "1 shell"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "2 lớp electron",
       "en": "2 shells"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "3 lớp electron",
       "en": "3 shells"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Hydrogen (H, 1 electron)",
       "en": "Hydrogen (H, 1 electron)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"54\" cy=\"70\" r=\"36\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"54\" y=\"80\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#7f1d1d\">+1</text><circle cx=\"124\" cy=\"34\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/></svg>",
      "alt": {
       "vi": "Hạt nhân +1 và 1 electron chưa xếp lớp.",
       "en": "Nucleus +1 with 1 electron not yet placed in shells."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Lớp thứ nhất chứa tối đa 2 electron nên 1 electron của H nằm trọn ở lớp 1.",
       "en": "The first shell holds up to 2 electrons, so H's 1 electron sits in shell 1."
      }
     },
     {
      "text": {
       "vi": "Helium (He, 2 electron)",
       "en": "Helium (He, 2 electrons)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"54\" cy=\"70\" r=\"36\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"54\" y=\"80\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#7f1d1d\">+2</text><circle cx=\"124\" cy=\"34\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"168\" cy=\"58\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/></svg>",
      "alt": {
       "vi": "Hạt nhân +2 và 2 electron chưa xếp lớp.",
       "en": "Nucleus +2 with 2 electrons not yet placed in shells."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "He có 2 electron, vừa lấp đầy lớp thứ nhất nên chỉ có 1 lớp electron.",
       "en": "He has 2 electrons, filling the first shell completely with 1 shell."
      }
     },
     {
      "text": {
       "vi": "Carbon (C, 6 electron)",
       "en": "Carbon (C, 6 electrons)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"54\" cy=\"70\" r=\"36\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"54\" y=\"80\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#7f1d1d\">+6</text><circle cx=\"124\" cy=\"34\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"168\" cy=\"58\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"136\" cy=\"98\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"180\" cy=\"104\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"146\" cy=\"68\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"114\" cy=\"64\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/></svg>",
      "alt": {
       "vi": "Hạt nhân +6 và 6 electron chưa xếp lớp.",
       "en": "Nucleus +6 with 6 electrons not yet placed in shells."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "6 electron của C xếp 2 ở lớp 1 và 4 ở lớp 2, nên có 2 lớp electron.",
       "en": "Carbon's 6 electrons arrange as 2 and 4, giving 2 electron shells."
      }
     },
     {
      "text": {
       "vi": "Oxygen (O, 8 electron)",
       "en": "Oxygen (O, 8 electrons)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"54\" cy=\"70\" r=\"36\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"54\" y=\"80\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#7f1d1d\">+8</text><circle cx=\"124\" cy=\"34\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"168\" cy=\"58\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"136\" cy=\"98\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"180\" cy=\"104\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"146\" cy=\"68\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"114\" cy=\"64\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"160\" cy=\"24\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"112\" cy=\"116\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/></svg>",
      "alt": {
       "vi": "Hạt nhân +8 và 8 electron chưa xếp lớp.",
       "en": "Nucleus +8 with 8 electrons not yet placed in shells."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "8 electron của O xếp 2 ở lớp 1 và 6 ở lớp 2, tổng cộng 2 lớp electron.",
       "en": "Oxygen's 8 electrons arrange as 2 and 6, giving 2 electron shells."
      }
     },
     {
      "text": {
       "vi": "Sodium (Na, 11 electron)",
       "en": "Sodium (Na, 11 electrons)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"54\" cy=\"70\" r=\"36\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"54\" y=\"80\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#7f1d1d\">+11</text><circle cx=\"124\" cy=\"34\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"168\" cy=\"58\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"136\" cy=\"98\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"180\" cy=\"104\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"146\" cy=\"68\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"114\" cy=\"64\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"160\" cy=\"24\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"112\" cy=\"116\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"158\" cy=\"124\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"184\" cy=\"30\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"184\" cy=\"80\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/></svg>",
      "alt": {
       "vi": "Hạt nhân +11 và 11 electron chưa xếp lớp.",
       "en": "Nucleus +11 with 11 electrons not yet placed in shells."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "11 electron của Na xếp 2, 8, 1 nên cần đến 3 lớp electron.",
       "en": "Sodium's 11 electrons arrange as 2, 8, 1, requiring 3 electron shells."
      }
     },
     {
      "text": {
       "vi": "Magnesium (Mg, 12 electron)",
       "en": "Magnesium (Mg, 12 electrons)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"54\" cy=\"70\" r=\"36\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"54\" y=\"80\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#7f1d1d\">+12</text><circle cx=\"124\" cy=\"34\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"168\" cy=\"58\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"136\" cy=\"98\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"180\" cy=\"104\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"146\" cy=\"68\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"114\" cy=\"64\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"160\" cy=\"24\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"112\" cy=\"116\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"158\" cy=\"124\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"184\" cy=\"30\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"184\" cy=\"80\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/><circle cx=\"114\" cy=\"90\" r=\"8\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1\"/></svg>",
      "alt": {
       "vi": "Hạt nhân +12 và 12 electron chưa xếp lớp.",
       "en": "Nucleus +12 with 12 electrons not yet placed in shells."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "12 electron của Mg xếp 2, 8, 2 nên có 3 lớp electron.",
       "en": "Magnesium's 12 electrons arrange as 2, 8, 2, giving 3 electron shells."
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
   "vi": "Nam nói: \"Nguyên tử gần như rỗng, vậy chiếc nhẫn vàng phải nhẹ như miếng xốp cùng cỡ.\" Nam đúng ở đâu và sai ở đâu?",
   "en": "Nam says: \"Atoms are almost empty, so a gold ring should be as light as a piece of foam of the same size.\" What is right and what is wrong in this idea?"
  },
  "points": [
   {
    "vi": "Đúng: phần lớn thể tích nguyên tử là khoảng trống.",
    "en": "Right: most of an atom's volume is empty space."
   },
   {
    "vi": "Sai: khối lượng dồn gần hết vào hạt nhân nhỏ xíu (vàng: 79 p + 118 n ≈ 197 amu).",
    "en": "Wrong: nearly all the mass is in the tiny nucleus (gold: 79 p + 118 n ≈ 197 amu)."
   },
   {
    "vi": "Chiếc nhẫn chứa vô số nguyên tử vàng nằm sát nhau nên vẫn nặng.",
    "en": "A ring holds a huge number of gold atoms close together, so it is still heavy."
   }
  ],
  "model": {
   "vi": "Nam đúng khi nói nguyên tử gần như rỗng. Nhưng rỗng không có nghĩa là nhẹ. Nguyên tử vàng có 79 proton và 118 neutron; khối lượng của nó, khoảng 197 amu, dồn gần hết vào hạt nhân. Chiếc nhẫn có vô số nguyên tử như vậy nằm sát nhau nên nặng hơn miếng xốp cùng cỡ rất nhiều.",
   "en": "Nam is right that atoms are almost empty. But empty does not mean light. A gold atom has 79 protons and 118 neutrons; its mass, about 197 amu, sits almost entirely in the nucleus. A ring holds a huge number of these atoms close together, so it is much heavier than a piece of foam of the same size."
  },
  "explain": {
   "vi": "Thể tích do vỏ electron quyết định, còn khối lượng gần như nằm hết ở hạt nhân.",
   "en": "The electron shells set the volume, while nearly all the mass is in the nucleus."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M200,54 L200,156 M172,158 L228,158\" stroke=\"#334155\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M96,62 L304,62\" stroke=\"#334155\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M96,62 L44,138 M96,62 L148,138\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M36,138 L156,138 Q96,164 36,138 Z\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M304,62 L252,138 M304,62 L356,138\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M244,138 L364,138 Q304,164 244,138 Z\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"2\"/><circle cx=\"96\" cy=\"110\" r=\"21\" fill=\"none\" stroke=\"#a16207\" stroke-width=\"13\"/><circle cx=\"96\" cy=\"110\" r=\"21\" fill=\"none\" stroke=\"#facc15\" stroke-width=\"9\"/><circle cx=\"304\" cy=\"110\" r=\"21\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"13\"/><circle cx=\"304\" cy=\"110\" r=\"21\" fill=\"none\" stroke=\"#fef9c3\" stroke-width=\"9\"/><circle cx=\"304\" cy=\"89\" r=\"1.8\" fill=\"#94a3b8\"/><circle cx=\"319\" cy=\"95\" r=\"1.8\" fill=\"#94a3b8\"/><circle cx=\"325\" cy=\"110\" r=\"1.8\" fill=\"#94a3b8\"/><circle cx=\"319\" cy=\"125\" r=\"1.8\" fill=\"#94a3b8\"/><circle cx=\"304\" cy=\"131\" r=\"1.8\" fill=\"#94a3b8\"/><circle cx=\"289\" cy=\"125\" r=\"1.8\" fill=\"#94a3b8\"/><circle cx=\"283\" cy=\"110\" r=\"1.8\" fill=\"#94a3b8\"/><circle cx=\"289\" cy=\"95\" r=\"1.8\" fill=\"#94a3b8\"/><circle cx=\"200\" cy=\"34\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"200\" y=\"43\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"96\" y=\"182\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#854d0e\">Nhẫn vàng</text><text class=\"en\" x=\"96\" y=\"204\" text-anchor=\"middle\" font-size=\"18\" fill=\"#854d0e\">Gold ring</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"304\" y=\"182\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#334155\">Xốp cùng cỡ</text><text class=\"en\" x=\"304\" y=\"204\" text-anchor=\"middle\" font-size=\"18\" fill=\"#334155\">Same-sized foam</text></g></svg>",
   "alt": {
    "vi": "Nhẫn vàng và miếng xốp cùng cỡ trên hai đĩa cân, kèm dấu hỏi.",
    "en": "A gold ring and a same-sized piece of foam on a balance, with a question mark."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("c7-atom", [
 {
  "q": "a-microscope",
  "img": "school-microscope-foil",
  "h": 225,
  "alt": {
   "vi": "Một học sinh THCS Việt Nam đang cúi nhìn vào kính hiển vi quang học trên bàn thí nghiệm gỗ, có đặt một miếng giấy nhôm bạc nhỏ trên mâm kính.",
   "en": "A Vietnamese middle school student looking into a light microscope on a wooden lab desk with a small piece of silver aluminium foil on the stage."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
