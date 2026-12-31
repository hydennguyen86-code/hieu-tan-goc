/* [new-n3] m3-measure - Đo lường: mm, g, ml, °C (lớp 3). Original text and figures. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', MUTED = '#64748b', PURPLE = '#7c3aed', DPURPLE = '#6d28d9', BLUE = '#0369a1', RED = '#dc2626', BROWN = '#78350f', GREEN = '#15803d';

  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }
  /* ruler strip: marks from fromMm to toMm at px per mm; withMm=false draws only the cm marks */
  function ruler(x0, y, px, fromMm, toMm, withMm, size) {
    var s = '<rect x="' + (x0 - 6) + '" y="' + y + '" width="' + ((toMm - fromMm) * px + 12) + '" height="' + (size + 40) + '" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="3"/>', mm, x, cm, half, len;
    for (mm = fromMm; mm <= toMm; mm++) {
      cm = mm % 10 === 0; half = mm % 10 === 5;
      if (!withMm && !cm) continue;
      x = x0 + (mm - fromMm) * px; len = cm ? size : half ? size * 0.7 : size * 0.45;
      s += '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + len) + '" stroke="' + BROWN + '" stroke-width="' + (cm ? 3 : 1.8) + '"/>';
      if (cm) s += '<text x="' + x + '" y="' + (y + size + 26) + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + BROWN + '">' + (mm / 10) + '</text>';
    }
    return s;
  }

  /* Figure 1 (hook): two erasers on a ruler with only cm marks */
  var figHook = '<svg viewBox="0 0 400 296" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="296" fill="#f8fafc"/>' +
    '<rect x="24" y="20" width="226" height="36" rx="6" fill="#fb7185" stroke="#7f1d1d" stroke-width="3"/>' +
    '<rect x="24" y="70" width="264" height="36" rx="6" fill="#f9a8d4" stroke="#7f1d1d" stroke-width="3"/>' +
    '<line x1="250" y1="20" x2="250" y2="132" stroke="' + RED + '" stroke-width="2" stroke-dasharray="5 4"/><line x1="288" y1="70" x2="288" y2="132" stroke="' + RED + '" stroke-width="2" stroke-dasharray="5 4"/>' +
    ruler(24, 132, 5.5, 0, 60, false, 34) +
    T(324, 44, 'Tẩy Bi', 'Bi', { size: 22, weight: 800, fill: INK }) + T(342, 94, 'Tẩy Na', 'Na', { size: 22, weight: 800, fill: INK }) +
    T(200, 244, 'Đều giữa vạch 4 và 5', 'Both between 4 and 5', { size: 22, weight: 800, fill: DPURPLE }) +
    '</svg>';

  /* Figure 2: zoomed ruler with mm marks, eraser 42 mm */
  var figRuler = '<svg viewBox="0 0 400 290" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="290" fill="#f8fafc"/>' +
    '<rect x="24" y="54" width="210" height="38" rx="6" fill="#fb7185" stroke="#7f1d1d" stroke-width="3"/>' +
    '<line x1="234" y1="54" x2="234" y2="136" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="5 4"/>' +
    ruler(30, 108, 17, 30, 50, true, 40) +
    '<path d="M200,46 L200,38 L234,38 L234,46" fill="none" stroke="' + BLUE + '" stroke-width="3"/>' +
    T(217, 28, '2 mm', '2 mm', { size: 22, weight: 800, fill: BLUE }) +
    T(200, 224, '4 cm + 2 mm = 42 mm', '4 cm + 2 mm = 42 mm', { size: 24, weight: 800, fill: DPURPLE }) +
    T(200, 266, '1 cm = 10 mm', '1 cm = 10 mm', { size: 22, weight: 800, fill: BROWN }) +
    '</svg>';

  /* Figure 3: pillow (big, light) vs iron block (small, heavy) on a balance - illustrative numbers */
  var figPillow = '<svg viewBox="0 0 400 330" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="330" fill="#f8fafc"/>' +
    T(200, 26, 'Số liệu minh hoạ', 'Illustrative numbers', { size: 22, weight: 700, fill: MUTED }) +
    '<path d="M200,90 L166,220 L234,220 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="3"/>' +
    '<line x1="80" y1="72" x2="320" y2="108" stroke="#334155" stroke-width="8" stroke-linecap="round"/><circle cx="200" cy="90" r="8" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>' +
    '<g stroke="#64748b" stroke-width="2"><line x1="80" y1="72" x2="30" y2="140"/><line x1="80" y1="72" x2="130" y2="140"/><line x1="320" y1="108" x2="270" y2="176"/><line x1="320" y1="108" x2="370" y2="176"/></g>' +
    '<g stroke="#334155" stroke-width="7" stroke-linecap="round"><line x1="24" y1="140" x2="136" y2="140"/><line x1="264" y1="176" x2="376" y2="176"/></g>' +
    '<rect x="30" y="92" width="100" height="46" rx="22" fill="#fce7f3" stroke="#be185d" stroke-width="3"/>' +
    '<rect x="300" y="132" width="40" height="40" rx="3" fill="#475569" stroke="#1e293b" stroke-width="3"/>' +
    T(88, 224, 'Gối bông', 'Pillow', { size: 22, weight: 800, fill: INK }) + T(88, 286, '300 g', '300 g', { size: 24, weight: 800, fill: '#be185d' }) +
    T(312, 224, 'Cục sắt', 'Iron block', { size: 22, weight: 800, fill: INK }) + T(312, 286, '900 g', '900 g', { size: 24, weight: 800, fill: '#334155' }) +
    '</svg>';

  /* Figure 4: thermometer with three landmarks */
  var th = '';
  (function () {
    var v, y, big;
    for (v = 0; v <= 100; v += 5) {
      y = 324 - v * 2.8; big = v % 10 === 0;
      th += '<line x1="278" y1="' + y + '" x2="' + (278 + (big ? 22 : 12)) + '" y2="' + y + '" stroke="#334155" stroke-width="' + (big ? 2.5 : 1.5) + '"/>';
      if (v % 20 === 0) th += '<text x="306" y="' + (y + 7) + '" font-size="22" font-weight="800" fill="#334155">' + v + '</text>';
    }
  })();
  var figThermo = '<svg viewBox="0 0 400 384" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="384" fill="#f8fafc"/>' +
    '<rect x="250" y="26" width="28" height="320" rx="14" fill="#fff" stroke="#475569" stroke-width="4"/><circle cx="264" cy="350" r="20" fill="#ef4444" stroke="#475569" stroke-width="4"/>' +
    '<rect x="257" y="220" width="14" height="136" fill="#ef4444"/>' + th +
    '<text x="362" y="51" font-size="22" font-weight="800" fill="#334155">°C</text>' +
    '<line x1="244" y1="324" x2="196" y2="324" stroke="' + BLUE + '" stroke-width="3"/>' + T(100, 304, '0 °C', '0 °C', { size: 24, weight: 800, fill: BLUE }) + T(100, 344, 'Đá tan', 'Ice melts', { size: 22, weight: 700, fill: INK }) +
    '<line x1="244" y1="220" x2="196" y2="220" stroke="' + GREEN + '" stroke-width="3"/>' + T(100, 200, '37 °C', '37 °C', { size: 24, weight: 800, fill: GREEN }) + T(100, 240, 'Cơ thể', 'Body', { size: 22, weight: 700, fill: INK }) +
    '<line x1="244" y1="44" x2="196" y2="44" stroke="' + RED + '" stroke-width="3"/>' + T(100, 34, '100 °C', '100 °C', { size: 24, weight: 800, fill: RED }) + T(100, 74, 'Nước sôi', 'Boils', { size: 22, weight: 700, fill: INK }) +
    '</svg>';

  /* ---------- Picture-first kit (SPEC §21): 400×220 cards, big shapes and numbers, few words ---------- */
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function arrow(x1, y1, x2, y2, color) {
    var a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - 14 * Math.cos(a - 0.5), hy = y2 - 14 * Math.sin(a - 0.5), kx = x2 - 14 * Math.cos(a + 0.5), ky = y2 - 14 * Math.sin(a + 0.5);
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + hx.toFixed(1) + ',' + hy.toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + kx.toFixed(1) + ',' + ky.toFixed(1) + '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function eraser(x1, x2, y, h, fill) { return '<rect x="' + x1 + '" y="' + y + '" width="' + (x2 - x1).toFixed(1) + '" height="' + h + '" rx="6" fill="' + (fill || '#fb7185') + '" stroke="#7f1d1d" stroke-width="3"/>'; }
  function dashV(x, y1, y2, color) { return '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + y2 + '" stroke="' + (color || RED) + '" stroke-width="2.5" stroke-dasharray="5 4"/>'; }
  function bracket(x1, x2, y) { return '<path d="M' + x1 + ',' + (y + 7) + ' L' + x1 + ',' + y + ' L' + x2 + ',' + y + ' L' + x2 + ',' + (y + 7) + '" fill="none" stroke="' + BLUE + '" stroke-width="3"/>'; }
  function pencil(x1, x2, y, h) {
    return '<rect x="' + x1 + '" y="' + y + '" width="' + (x2 - x1 - 24) + '" height="' + h + '" fill="#facc15" stroke="#a16207" stroke-width="3"/>' +
      '<path d="M' + (x2 - 24) + ',' + y + ' L' + x2 + ',' + (y + h / 2) + ' L' + (x2 - 24) + ',' + (y + h) + ' Z" fill="#fde68a" stroke="#a16207" stroke-width="3" stroke-linejoin="round"/>';
  }
  /* pan balance; dy > 0 lowers the LEFT pan (heavier side sinks). Beam pivot at (cx, y), stand 130 tall. */
  function balance(cx, y, half, dy) {
    var lx = cx - half, rx = cx + half, ly = y + dy, ry = y - dy;
    function pan(x, by) {
      var py = by + 68;
      return '<path d="M' + (x - 50) + ',' + py + ' L' + x + ',' + by + ' L' + (x + 50) + ',' + py + '" fill="none" stroke="#64748b" stroke-width="2"/>' +
        '<line x1="' + (x - 56) + '" y1="' + py + '" x2="' + (x + 56) + '" y2="' + py + '" stroke="#334155" stroke-width="7" stroke-linecap="round"/>';
    }
    return '<path d="M' + cx + ',' + y + ' L' + (cx - 34) + ',' + (y + 130) + ' L' + (cx + 34) + ',' + (y + 130) + ' Z" fill="#cbd5e1" stroke="#64748b" stroke-width="3"/>' +
      pan(lx, ly) + pan(rx, ry) +
      '<line x1="' + lx + '" y1="' + ly + '" x2="' + rx + '" y2="' + ry + '" stroke="#334155" stroke-width="8" stroke-linecap="round"/>' +
      '<circle cx="' + cx + '" cy="' + y + '" r="8" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>';
  }
  /* 1 kg weight on the left pan, ten 100 g blocks on the right pan: level (balance at cx 200, y 50, half 120) */
  function kgBalance(label) {
    var s = balance(200, 50, 120, 0) +
      '<path d="M58,116 L64,74 L96,74 L102,116 Z" fill="#475569" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="72" y="64" width="16" height="12" rx="3" fill="#475569" stroke="#1e293b" stroke-width="3"/>';
    if (label) s += T(80, 106, '1 kg', '1 kg', { size: 22, weight: 800, fill: '#fff' });
    for (var i = 0; i < 10; i++) s += '<rect x="' + (271 + (i % 5) * 20) + '" y="' + (i < 5 ? 99 : 82) + '" width="18" height="16" rx="2" fill="#94a3b8" stroke="#334155" stroke-width="2"/>';
    return s;
  }
  function candyBag(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<path d="M-50,-28 L-74,-44 L-74,44 L-50,28 Z M50,-28 L74,-44 L74,44 L50,28 Z" fill="#f9a8d4" stroke="#9d174d" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="-50" y="-34" width="100" height="68" rx="16" fill="#fbcfe8" stroke="#9d174d" stroke-width="3"/>' +
      '<circle cx="-22" cy="-8" r="10" fill="#f472b6" stroke="#9d174d" stroke-width="2.5"/><circle cx="4" cy="10" r="10" fill="#a78bfa" stroke="#5b21b6" stroke-width="2.5"/><circle cx="26" cy="-10" r="10" fill="#fbbf24" stroke="#92400e" stroke-width="2.5"/></g>';
  }
  function sack(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<path d="M-30,-62 C-60,-30 -70,30 -62,70 L62,70 C70,30 60,-30 30,-62 Z" fill="#f5e6c8" stroke="#92400e" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M-34,-62 L34,-62 L24,-80 L-24,-80 Z" fill="#f5e6c8" stroke="#92400e" stroke-width="4" stroke-linejoin="round"/>' +
      '<line x1="-36" y1="-62" x2="36" y2="-62" stroke="#b45309" stroke-width="6" stroke-linecap="round"/></g>';
  }
  function spoon(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<rect x="36" y="-7" width="110" height="14" rx="7" fill="#e2e8f0" stroke="#64748b" stroke-width="3"/>' +
      '<ellipse cx="0" cy="0" rx="44" ry="26" fill="#e2e8f0" stroke="#64748b" stroke-width="3"/>' +
      '<ellipse cx="0" cy="3" rx="32" ry="15" fill="#f97316" stroke="#c2410c" stroke-width="2"/></g>';
  }
  /* bottle with its top-left corner of the body at (x, y), full of water */
  function bottle(x, y, w, h) {
    var n = w * 0.36;
    return '<rect x="' + (x + (w - n) / 2) + '" y="' + (y - 26) + '" width="' + n + '" height="14" rx="3" fill="#1d4ed8"/>' +
      '<path d="M' + (x + (w - n) / 2) + ',' + (y - 12) + ' L' + (x + (w + n) / 2) + ',' + (y - 12) + ' L' + (x + w) + ',' + (y + 14) + ' L' + (x + w) + ',' + (y + h) + ' L' + x + ',' + (y + h) + ' L' + x + ',' + (y + 14) + ' Z" fill="#bae6fd" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="' + (x + 6) + '" y="' + (y + 20) + '" width="' + (w - 12) + '" height="' + (h - 26) + '" rx="4" fill="#38bdf8" opacity="0.55"/>';
  }
  /* horizontal thermometer: 0 °C at x0, 100 °C at x0 + 270, red liquid up to 37 °C */
  function thermoH(x0, y) {
    var s = '<rect x="' + (x0 - 18) + '" y="' + (y - 11) + '" width="' + 310 + '" height="22" rx="11" fill="#fff" stroke="#475569" stroke-width="3"/>' +
      '<circle cx="' + (x0 - 26) + '" cy="' + y + '" r="18" fill="#ef4444" stroke="#475569" stroke-width="3"/>' +
      '<rect x="' + (x0 - 20) + '" y="' + (y - 5) + '" width="' + (20 + 37 * 2.7) + '" height="10" fill="#ef4444"/>';
    for (var v = 0; v <= 100; v += 10) s += '<line x1="' + (x0 + v * 2.7) + '" y1="' + (y + 11) + '" x2="' + (x0 + v * 2.7) + '" y2="' + (y + (v % 50 ? 18 : 24)) + '" stroke="#334155" stroke-width="2"/>';
    return s;
  }
  var BIG = { size: 30, weight: 800, fill: DPURPLE };

  /* why · chain 1: millimetres */
  var picCmOnly = pic(T(200, 36, 'hơn 4 cm một chút', 'a bit more than 4 cm', { size: 22, weight: 800, fill: DPURPLE }) +
    eraser(30, 324, 72, 38) + dashV(324, 72, 124) + ruler(30, 124, 7, 0, 50, false, 34));
  var picTwo = pic(eraser(30, 30 + 41 * 6.4, 22, 36) + T(120, 48, '≈ 4 cm', '≈ 4 cm', { size: 22, weight: 800, fill: INK }) +
    eraser(30, 30 + 48 * 6.4, 70, 36, '#f9a8d4') + T(120, 96, '≈ 4 cm', '≈ 4 cm', { size: 22, weight: 800, fill: INK }) +
    dashV((30 + 41 * 6.4).toFixed(1), 22, 118) + dashV((30 + 48 * 6.4).toFixed(1), 70, 118) + ruler(30, 118, 6.4, 0, 50, false, 34) +
    T(376, 82, '?', '?', { size: 38, weight: 800, fill: RED }));
  var picSplit = pic(bracket(50, 80, 40) + T(65, 28, '1 mm', '1 mm', { size: 22, weight: 800, fill: BLUE }) + ruler(50, 52, 30, 0, 10, true, 50) +
    '<rect x="51" y="53" width="28" height="22" fill="#7dd3fc" opacity="0.6"/>' + T(200, 198, '1 cm = 10 mm', '1 cm = 10 mm', BIG));
  var picRead42 = pic('<path d="M40 46H226Q232 46 232 52V76Q232 82 226 82H40L46 73L40 64L46 55Z" fill="#fb7185" stroke="#7f1d1d" stroke-width="3"/>' + dashV(232, 46, 98) + dashV(200, 36, 98, BLUE) + bracket(200, 232, 32) +
    T(216, 24, '2 mm', '2 mm', { size: 22, weight: 800, fill: BLUE }) + ruler(40, 98, 16, 30, 50, true, 40) +
    T(200, 208, '4 cm + 2 mm = 42 mm', '4 cm + 2 mm = 42 mm', { size: 24, weight: 800, fill: DPURPLE }));
  var picZero = pic(T(200, 32, 'bắt đầu ở vạch 1', 'starts at the 1 mark', { size: 22, weight: 800, fill: RED }) +
    pencil(90, 365, 62, 30) + dashV(90, 62, 104) + dashV(365, 62, 104) + ruler(35, 104, 5.5, 0, 60, false, 34) +
    '<circle cx="90" cy="155" r="15" fill="none" stroke="' + RED + '" stroke-width="3"/><circle cx="365" cy="155" r="15" fill="none" stroke="' + RED + '" stroke-width="3"/>' +
    T(200, 210, '6 − 1 = 5 cm', '6 − 1 = 5 cm', { size: 26, weight: 800, fill: GREEN }));

  /* why · chain 2: grams and kilograms */
  var picSweets = pic(candyBag(120, 104, 1.2) + T(300, 100, '≈ 100 g', '≈ 100 g', { size: 34, weight: 800, fill: '#9d174d' }) +
    T(300, 152, 'nhẹ', 'light', { size: 24, weight: 800, fill: INK }));
  var picRice = pic(sack(110, 120, 1.05) + T(110, 150, '3 kg', '3 kg', { size: 30, weight: 800, fill: '#92400e' }) +
    T(290, 96, '= 3 000 g', '= 3,000 g', { size: 34, weight: 800, fill: RED }) + T(290, 148, 'số dài quá!', 'too long!', { size: 22, weight: 800, fill: INK }));
  var picKg = pic(kgBalance(true) + T(320, 150, '10 × 100 g', '10 × 100 g', { size: 22, weight: 800, fill: INK }) +
    T(200, 208, '1 kg = 1 000 g', '1 kg = 1,000 g', { size: 26, weight: 800, fill: GREEN }));
  var picPick = pic('<line x1="200" y1="24" x2="200" y2="196" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="6 6"/>' +
    candyBag(100, 80, 0.95) + T(100, 190, 'g', 'g', { size: 48, weight: 800, fill: '#9d174d' }) +
    sack(300, 84, 0.72) + T(300, 190, 'kg', 'kg', { size: 48, weight: 800, fill: '#92400e' }));

  /* why · chain 3: millilitres and litres */
  var picSpoon = pic(spoon(80, 96, 1) + T(300, 100, 'vài ml', 'a few ml', { size: 32, weight: 800, fill: '#c2410c' }));
  var picLitre = pic(bottle(60, 46, 100, 150) + T(280, 86, '1 000 ml', '1,000 ml', { size: 32, weight: 800, fill: BLUE }) +
    T(280, 146, '= 1 lít', '= 1 litre', { size: 32, weight: 800, fill: DPURPLE }));
  var picHalf = pic(bottle(22, 66, 56, 84) + T(105, 120, '+', '+', { size: 36, weight: 800, fill: INK }) + bottle(132, 66, 56, 84) +
    T(220, 120, '=', '=', { size: 36, weight: 800, fill: INK }) + bottle(254, 36, 92, 114) +
    T(50, 180, '500 ml', '500 ml', { size: 22, weight: 800, fill: BLUE }) + T(160, 180, '500 ml', '500 ml', { size: 22, weight: 800, fill: BLUE }) +
    T(300, 180, '1 lít', '1 litre', { size: 22, weight: 800, fill: DPURPLE }));
  var picUnits = pic(T(110, 36, 'gọn', 'short', { size: 22, weight: 800, fill: GREEN }) + T(290, 36, 'chính xác', 'exact', { size: 22, weight: 800, fill: BLUE }) +
    [['cm', 'cm', 'mm', 'mm', 96], ['kg', 'kg', 'g', 'g', 140], ['lít', 'litre', 'ml', 'ml', 184]].map(function (r) {
      return T(110, r[4], r[0], r[1], { size: 28, weight: 800, fill: INK }) + arrow(160, r[4] - 10, 240, r[4] - 10) + T(290, r[4], r[2], r[3], { size: 28, weight: 800, fill: INK });
    }).join(''));

  /* summary key points (extra cards) */
  var picPillowS = pic(balance(200, 50, 120, -18) +
    '<rect x="32" y="50" width="96" height="48" rx="22" fill="#fce7f3" stroke="#be185d" stroke-width="3"/>' +
    '<rect x="300" y="96" width="40" height="40" rx="3" fill="#475569" stroke="#1e293b" stroke-width="3"/>' +
    T(80, 144, 'to, nhẹ', 'big, light', { size: 22, weight: 800, fill: '#be185d' }) + T(320, 178, 'nhỏ, nặng', 'small, heavy', { size: 22, weight: 800, fill: '#334155' }));
  var picConvert = pic(T(200, 62, '1 cm = 10 mm', '1 cm = 10 mm', { size: 28, weight: 800, fill: '#c2410c' }) +
    T(200, 116, '1 kg = 1 000 g', '1 kg = 1,000 g', { size: 28, weight: 800, fill: GREEN }) +
    T(200, 170, '1 lít = 1 000 ml', '1 litre = 1,000 ml', { size: 28, weight: 800, fill: BLUE }));
  var picThermo = pic('<rect x="62" y="34" width="36" height="36" rx="6" fill="#bae6fd" stroke="#0369a1" stroke-width="3"/>' +
    '<circle cx="180" cy="52" r="20" fill="#fde68a" stroke="#92400e" stroke-width="3"/><circle cx="173" cy="47" r="2.5" fill="#92400e"/><circle cx="187" cy="47" r="2.5" fill="#92400e"/><path d="M171,58 Q180,65 189,58" fill="none" stroke="#92400e" stroke-width="2.5" stroke-linecap="round"/>' +
    '<path d="M330,70 L370,70 L366,48 L334,48 Z" fill="#94a3b8" stroke="#334155" stroke-width="3"/><path d="M340,42 q-6,-8 0,-16 M352,42 q-6,-8 0,-16 M364,42 q-6,-8 0,-16" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>' +
    thermoH(80, 100) +
    T(72, 150, '0 °C', '0 °C', { size: 22, weight: 800, fill: BLUE }) + T(192, 150, '37 °C', '37 °C', { size: 22, weight: 800, fill: GREEN }) + T(334, 150, '100 °C', '100 °C', { size: 22, weight: 800, fill: RED }) +
    T(72, 186, 'đá tan', 'ice melts', { size: 22, weight: 700, fill: INK }) + T(192, 186, 'cơ thể', 'body', { size: 22, weight: 700, fill: INK }) + T(334, 186, 'nước sôi', 'boils', { size: 22, weight: 700, fill: INK }), 236);

  /* Summary map: one idea at top, four picture cells stacked */
  var figMap = (function () {
    function cell(x, y, inner, title, eq, fill, stroke) {
      return '<rect x="' + x + '" y="' + y + '" width="360" height="236" rx="20" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + 180, y + 32, title[0], title[1], { size: 22, weight: 800, fill: stroke }) + T(x + 180, y + 206, eq[0], eq[1], { size: 24, weight: 800, fill: INK });
    }
    var s = '<svg viewBox="0 0 400 1108" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="1108" fill="#f8fafc"/>';
    s += '<rect x="20" y="16" width="360" height="64" rx="32" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>' +
      T(200, 42, 'ĐƠN VỊ VỪA VỚI VẬT', 'THE UNIT THAT FITS', { size: 22, weight: 800, fill: '#4c1d95' });
    s += cell(20, 96, ruler(75, 168, 25, 0, 10, true, 30), ['ĐỘ DÀI', 'LENGTH'], ['1 cm = 10 mm', '1 cm = 10 mm'], '#fff7ed', '#c2410c');
    s += cell(20, 348, '<g transform="translate(60 390) scale(0.7)">' + kgBalance(false) + '</g>', ['KHỐI LƯỢNG', 'MASS'], ['1 kg = 1 000 g', '1 kg = 1,000 g'], '#f0fdf4', GREEN);
    s += cell(20, 600, spoon(96, 718, 0.7) + bottle(232, 684, 70, 88), ['THỂ TÍCH', 'VOLUME'], ['1 lít = 1 000 ml', '1 litre = 1,000 ml'], '#f0f9ff', BLUE);
    s += cell(20, 852, '<g transform="translate(18 874) scale(0.88)">' + thermoH(80, 100) + '</g>' +
      T(88, 1004, '0', '0', { size: 22, weight: 800, fill: BLUE }) + T(178, 1004, '37', '37', { size: 22, weight: 800, fill: GREEN }) + T(326, 1004, '100', '100', { size: 22, weight: 800, fill: RED }),
      ['NHIỆT ĐỘ', 'TEMPERATURE'], ['°C', '°C'], '#fef2f2', RED);
    return s + '</svg>';
  })();

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics K–5, Grade 3 Unit 6, CC BY 4.0; words and pictures our own) ---------- */
  var L22 = { size: 22, weight: 800, fill: INK };
  function thermoSmall(x, y) {   // upright thermometer, bulb at (x, y + 40)
    return '<rect x="' + (x - 6) + '" y="' + (y - 34) + '" width="12" height="70" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="' + (x - 3) + '" y="' + (y - 4) + '" width="6" height="40" fill="' + RED + '"/><circle cx="' + x + '" cy="' + (y + 40) + '" r="10" fill="' + RED + '" stroke="' + INK + '" stroke-width="2.5"/>';
  }
  function tile(x, y, icon, nameVi, nameEn, value, color) {
    return '<rect class="bench" x="' + x + '" y="' + y + '" width="188" height="110" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2.5"/>' + icon +
      T(x + 124, y + 28, nameVi, nameEn, { size: 22, weight: 800, fill: INK }) + T(x + 124, y + 80, value[0], value[1], { size: 22, weight: 800, fill: color });
  }
  /* why, last block: four benchmarks to estimate with (the same values the lesson already uses) */
  var picBench = pic(
    tile(8, 8, '<ellipse cx="40" cy="70" rx="24" ry="7" fill="#fcd34d" stroke="#92400e" stroke-width="2.5"/><ellipse cx="40" cy="66" rx="24" ry="7" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>', 'Đồng xu', 'Coin', ['vài mm', 'a few mm'], RED) +
    tile(204, 8, candyBag(236, 63, 0.32), 'Gói kẹo', 'Sweets', ['≈ 100 g', '≈ 100 g'], '#9d174d') +
    tile(8, 126, spoon(20, 181, 0.25), 'Thìa thuốc', 'Spoon', ['vài ml', 'a few ml'], '#c2410c') +
    tile(204, 126, thermoSmall(236, 170), 'Cơ thể', 'Body', ['37 °C', '37 °C'], BLUE), 244);
  function oilCan(x, y) {   // big can, 92 × 110, top-left (x, y)
    return '<path d="M' + (x + 62) + ',' + (y + 4) + ' q24,0 24,24" fill="none" stroke="#a16207" stroke-width="6"/>' +
      '<rect x="' + x + '" y="' + (y + 10) + '" width="80" height="100" rx="10" fill="#fef08a" stroke="#a16207" stroke-width="3"/>' +
      '<rect x="' + (x + 12) + '" y="' + y + '" width="22" height="14" rx="3" fill="#a16207"/><rect x="' + (x + 10) + '" y="' + (y + 46) + '" width="60" height="34" rx="6" fill="#fde047" stroke="#a16207" stroke-width="2"/>';
  }
  /* practice what-if after p-whatif: a spoon (ml) → a big oil can (?) */
  var picUnitSwap = pic(spoon(48, 74, 0.6) + T(92, 130, 'Thìa thuốc', 'Spoon', L22) + T(92, 190, 'ml', 'ml', { size: 26, weight: 800, fill: '#c2410c' }) +
    arrow(176, 90, 226, 90, MUTED) + oilCan(262, 28) + T(304, 166, 'Can dầu', 'Oil can', L22) + T(378, 124, '?', '?', { size: 30, weight: 900, fill: '#ea580c' }), 212);
  function milkBox(x, y) {   // small carton 58 × 66 with a straw, top-left (x, y)
    return '<line x1="' + (x + 40) + '" y1="' + y + '" x2="' + (x + 52) + '" y2="' + (y - 26) + '" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="' + x + '" y="' + y + '" width="58" height="66" rx="5" fill="#fff" stroke="' + BLUE + '" stroke-width="3"/><rect x="' + x + '" y="' + (y + 22) + '" width="58" height="22" fill="#bae6fd"/>';
  }
  /* apply after a-sort: 1 litre bottle beside a small milk carton */
  var picMilk = pic(bottle(70, 64, 70, 98) + T(105, 192, '1 lít = 1 000 ml', '1 litre = 1 000 ml', L22) +
    milkBox(250, 96) + T(279, 192, 'Hộp sữa', 'Milk', L22) + T(346, 140, '? ml', '? ml', { size: 28, weight: 900, fill: '#ea580c' }), 226);

  KL.registerLesson({
    id: 'm3-measure',
    version: 9,
    minutes: 25,
    summary: q('Hai cục tẩy đều “khoảng 4 cm” mà vẫn khác nhau. Con sẽ chọn đúng đơn vị: mm, cm, g, kg, ml, lít, °C.', 'Two erasers are both “about 4 cm” yet different. Pick the right unit: mm, cm, g, kg, ml, litre, °C.'),

    terms: [
      { vi: 'mi-li-mét (mm)', en: 'millimetre (mm)', note: q('đơn vị đo độ dài rất nhỏ, 1 cm = 10 mm', 'a tiny unit of length: 1 cm = 10 mm') },
      { vi: 'xăng-ti-mét (cm)', en: 'centimetre (cm)', note: q('đo độ dài vật nhỏ, như cây bút', 'measures small things, like a pen') },
      { vi: 'gam (g)', en: 'gram (g)', note: q('đo khối lượng vật nhẹ, như gói kẹo', 'measures light things, like a bag of sweets') },
      { vi: 'ki-lô-gam (kg)', en: 'kilogram (kg)', note: q('1 kg = 1 000 g', '1 kg = 1,000 g') },
      { vi: 'mi-li-lít (ml)', en: 'millilitre (ml)', note: q('đo lượng nước ít, như một thìa thuốc', 'measures a little water, like a spoon of medicine') },
      { vi: 'lít (l)', en: 'litre (l)', note: q('1 lít = 1 000 ml', '1 litre = 1,000 ml') },
      { vi: 'độ C (°C)', en: 'degree Celsius (°C)', note: q('đơn vị đo nhiệt độ', 'the unit of temperature') },
      { vi: 'cân đĩa, ca đong, nhiệt kế', en: 'pan balance, measuring jug, thermometer', note: q('dụng cụ đo khối lượng, nước và nhiệt độ', 'tools for mass, water and temperature') },
      { vi: 'vạch chia', en: 'scale mark', note: q('những vạch nhỏ trên thước, ca đong, nhiệt kế', 'the small lines on a ruler, jug or thermometer') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Lớp Cô Giang', verified: '2026-11-30',
        title: { vi: 'Thực hành các đơn vị đo', en: 'Practising units of measurement' },
        url: 'https://www.youtube.com/watch?v=Bg6RgHGA5lw' },
      { kind: 'video', lang: 'en', source: 'Math with Mr. J', verified: '2026-11-30',
        title: { vi: 'Đổi giữa mi-li-lít và lít', en: 'Converting millilitres and litres' },
        url: 'https://www.youtube.com/watch?v=ToGNq7Tf3GY' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Đo bằng mm và cm cho trẻ em (tiếng Anh, có hình)', 'Measuring in mm and cm for kids (English, with pictures)'),
        url: search('measuring in millimetres and centimetres for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Gam và ki-lô-gam, đọc cân đĩa (tiếng Anh)', 'Grams and kilograms, reading a balance (English)'),
        url: search('grams and kilograms for kids measuring mass') }
    ],

    steps: {
      hook: {
        scenario: q('Bi và Na đo cục tẩy bằng thước chỉ có vạch cm. Cả hai nói: “Cục tẩy của mình dài khoảng 4 cm.” Đầu cục tẩy của mỗi bạn đều nằm giữa vạch 4 và vạch 5.', 'Bi and Na measure their erasers with a ruler that has cm marks only. Both say: “My eraser is about 4 cm long.” Each eraser ends between the 4 and the 5.'),
        figure: { svg: figHook,
          alt: q('Thước chỉ có vạch cm. Hai cục tẩy khác nhau, đầu nào cũng dừng giữa vạch 4 và vạch 5.', 'A ruler with cm marks only. Two different erasers; each one ends between the 4 and the 5.'),
          caption: q('Cùng “khoảng 4 cm”.', 'Both “about 4 cm”.') },
        prompt: q('Hai cục tẩy có dài bằng nhau không?', 'Are the two erasers the same length?'),
        options: [
          { text: q('Bằng nhau, vì cùng khoảng 4 cm', 'Same, because both are about 4 cm') },
          { text: q('Có thể khác nhau một chút', 'They may differ a little') },
          { text: q('Cục của Bi dài hơn, vì Bi nói trước', 'Bi’s is longer, because Bi spoke first') }
        ],
        answer: 1,
        reveal: q('Có thể khác nhau! Một cục dài 41 mm, cục kia 48 mm. Thước chỉ có cm không thấy chỗ khác nhỏ này. Con cần đơn vị nhỏ hơn: mi-li-mét.', 'They can differ! One is 41 mm long, the other 48 mm. A cm-only ruler cannot show this small difference. You need a smaller unit: the millimetre.')
      },

      explore: {
        intro: q('Đây là **phòng thí nghiệm bếp**! Có 4 bàn: thước, cân đĩa, ca đong, nhiệt kế. Bấm nút ở trên để đổi bàn. Số liệu chỉ là minh hoạ.', 'This is the **kitchen lab**! There are 4 benches: ruler, balance, jug, thermometer. Press the buttons above to switch. The numbers are made up.'),
        widget: 'm3-measure/kitchen-lab',
        tasks: [
          { id: 'eraser', auto: true, text: q('Ở bàn thước, đo cục tẩy bằng mm. Nhìn kính lúp, rồi bấm “Kiểm tra”. Con thử cả thước chỉ có cm nữa.', 'Ruler bench: measure the eraser in mm. Look in the magnifier, then press “Check”. Also try the cm-only ruler.') },
          { id: 'balance', auto: true, text: q('Ở bàn cân đĩa, chọn “Gói đường”. Dùng các quả cân 100 g, 200 g, 500 g cho đến khi cân thăng bằng.', 'Balance bench: choose “Bag of sugar”. Use the 100 g, 200 g and 500 g weights until it balances.') },
          { id: 'jug', auto: true, text: q('Ở bàn ca đong, rót nước cho đủ 250 ml. Đọc kỹ vạch chia.', 'Jug bench: pour exactly 250 ml of water. Read the marks with care.') },
          { id: 'thermo', auto: true, text: q('Ở bàn nhiệt kế, đọc đúng nhiệt độ của hai tình huống khác nhau.', 'Thermometer bench: read the temperature correctly in two different situations.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Mỗi đơn vị là một “bước đo”. Ta chọn bước **vừa với vật**.', 'Each unit is a measuring “step”. We pick the step that **fits the thing**.') },
          { type: 'chain', title: q('Vì sao cần mi-li-mét?', 'Why do we need millimetres?'), items: [
            { svg: picCmOnly, alt: q('Thước chỉ có vạch cm. Cục tẩy dừng sau vạch 4 một chút.', 'A ruler with cm marks only. The eraser ends a little after the 4.'),
              text: q('Thước chỉ có vạch cm. Tẩy dài hơn 4 cm một chút.', 'The ruler has cm marks only. The eraser is a bit over 4 cm.') },
            { svg: picTwo, alt: q('Hai cục tẩy dài khác nhau. Cả hai đều dừng giữa vạch 4 và vạch 5, nên đều là khoảng 4 cm.', 'Two erasers of different lengths. Both end between the 4 and the 5, so both are about 4 cm.'),
              text: q('Hai cục tẩy khác nhau, mà đều là “khoảng 4 cm”.', 'Two different erasers, and both are “about 4 cm”.') },
            { svg: picSplit, alt: q('Một xăng-ti-mét phóng to, chia thành 10 vạch nhỏ. Mỗi phần là 1 mm. 1 cm = 10 mm.', 'One centimetre made big and split by small marks into 10 parts. Each part is 1 mm. 1 cm = 10 mm.'),
              text: q('Chia 1 cm thành 10 phần bằng nhau. Mỗi phần là 1 mm.', 'Split 1 cm into 10 equal parts. Each part is 1 mm.') },
            { svg: picRead42, alt: q('Thước có vạch mm từ 3 cm đến 5 cm. Cục tẩy dài đến vạch 4 cm rồi thêm 2 mm: 42 mm.', 'A ruler with mm marks from 3 cm to 5 cm. The eraser reaches 4 cm plus 2 mm: 42 mm.'),
              text: q('Đếm thêm vạch mm: tẩy dài đúng 42 mm.', 'Count the extra mm marks: the eraser is exactly 42 mm.') }
          ] },
          { type: 'check', question: { id: 'c-mm', type: 'mcq',
            prompt: q('Một cái ghim dài 4 cm 5 mm. Đó là bao nhiêu mm?', 'A pin is 4 cm 5 mm long. How many mm is that?'),
            options: [
              { text: q('45 mm', '45 mm'), correct: true, feedback: q('Đúng! 4 cm = 40 mm, thêm 5 mm là 45 mm.', 'Yes! 4 cm = 40 mm, plus 5 mm makes 45 mm.') },
              { text: q('9 mm', '9 mm'), feedback: q('9 là 4 + 5. Nhưng 4 cm không phải 4 mm. 1 cm là 10 mm.', '9 is 4 + 5. But 4 cm is not 4 mm. 1 cm is 10 mm.') },
              { text: q('405 mm', '405 mm'), feedback: q('Con ghép số 4 và 5 thành 405. 4 cm chỉ là 40 mm, rồi cộng 5 mm.', 'You glued 4 and 5 into 405. 4 cm is just 40 mm, then add 5 mm.') }
            ],
            explain: q('Muốn đổi cm sang mm, con nhân với 10 rồi cộng thêm phần mm lẻ.', 'cm to mm: multiply by 10, then add the extra mm.') } },
          { type: 'figure', svg: picZero,
            alt: q('Cây bút chì đặt từ vạch 1 đến vạch 6. Bút dài 6 − 1 = 5 cm.', 'A pencil lies from the 1 mark to the 6 mark. It is 6 − 1 = 5 cm long.') },
          { type: 'callout', kind: 'myth', text: q('**“Luôn đọc số ở đầu kia của vật.”** Không đúng! Vật bắt đầu ở vạch 1 cm thì số đó thừa 10 mm. Đặt vật đúng vạch 0 nhé.', '**“Always read the number at the far end.”** Not true! If the object starts at 1 cm, that number is 10 mm too big. Start the object at 0.') },
          { type: 'chain', title: q('Vì sao có cả gam và ki-lô-gam?', 'Why do we have both grams and kilograms?'), items: [
            { svg: picSweets, alt: q('Một gói kẹo nhẹ, khoảng 100 g.', 'A light bag of sweets, about 100 g.'),
              text: q('Gói kẹo nhẹ, khoảng 100 g. Đo bằng gam là vừa.', 'A bag of sweets is light, about 100 g. Grams fit well.') },
            { svg: picRice, alt: q('Bao gạo 3 kg. Viết ra gam là 3 000 g, số dài quá.', 'A 3 kg bag of rice. In grams it is 3,000 g, a long number.'),
              text: q('Bao gạo 3 kg. Viết ra gam là 3 000 g: số dài quá!', 'A bag of rice is 3 kg. In grams that is 3,000 g: too long!') },
            { svg: picKg, alt: q('Cân đĩa thăng bằng: quả cân 1 kg ở một bên, 10 quả cân 100 g ở bên kia. 1 kg = 1 000 g.', 'A level pan balance: a 1 kg weight on one side, ten 100 g weights on the other. 1 kg = 1,000 g.'),
              text: q('Vật nặng dùng đơn vị lớn hơn: 1 kg = 1 000 g.', 'Heavy things use a bigger unit: 1 kg = 1,000 g.') },
            { svg: picPick, alt: q('Gói kẹo đi với gam. Bao gạo đi với ki-lô-gam.', 'Sweets go with grams. Rice goes with kilograms.'),
              text: q('Kẹo cân bằng g, gạo cân bằng kg. Cái nào vừa thì dùng.', 'Sweets in g, rice in kg. Use whichever fits.') }
          ] },
          { type: 'check', question: { id: 'c-kg', type: 'mcq',
            prompt: q('Bao gạo nặng 5 kg. Bao gạo nặng bao nhiêu gam?', 'A bag of rice weighs 5 kg. How many grams is that?'),
            options: [
              { text: q('5 000 g', '5,000 g'), correct: true, feedback: q('Đúng! 1 kg = 1 000 g, nên 5 kg = 5 × 1 000 = 5 000 g.', 'Yes! 1 kg = 1,000 g, so 5 kg = 5 × 1,000 = 5,000 g.') },
              { text: q('500 g', '500 g'), feedback: q('500 g mới là nửa ki-lô-gam. 1 kg có tới 1 000 g, không phải 100 g.', '500 g is only half a kilogram. 1 kg is 1,000 g, not 100 g.') },
              { text: q('1 005 g', '1,005 g'), feedback: q('Con cộng 1 000 với 5. Nhưng 5 kg là 5 lần 1 000 g, nên phải nhân.', 'You added 1,000 and 5. But 5 kg is 5 times 1,000 g, so we multiply.') }
            ],
            explain: q('Muốn đổi kg sang g, con nhân với 1 000.', 'kg to g: multiply by 1,000.') } },
          { type: 'figure', svg: figPillow,
            alt: q('Cân đĩa nghiêng. Cục sắt nhỏ nặng 900 g ở đĩa phải chúi xuống, gối bông to nặng 300 g ở đĩa trái bay lên. Đây là số minh hoạ.', 'A tilted balance: the small iron block of 900 g on the right sinks, the big pillow of 300 g on the left rises. Illustrative numbers.'),
            caption: q('To không có nghĩa là nặng.', 'Big does not mean heavy.') },
          { type: 'callout', kind: 'myth', text: q('**“Vật to hơn thì nặng hơn.”** Không đúng! Gối bông to mà nhẹ. Cục sắt nhỏ mà nặng. Muốn biết phải cân.', '**“A bigger thing is heavier.”** Not true! A big pillow can be light. A small iron block can be heavy. To find out, weigh it.') },
          { type: 'chain', title: q('Vì sao có mi-li-lít và lít?', 'Why do we have millilitres and litres?'), items: [
            { svg: picSpoon, alt: q('Một thìa thuốc ho, chỉ vài ml.', 'A spoon of cough medicine, only a few ml.'),
              text: q('Thìa thuốc ho chỉ vài ml. Lít thì to quá, ml là vừa.', 'A spoon of cough medicine is a few ml. A litre is too big; ml fits.') },
            { svg: picLitre, alt: q('Chai nước to chứa 1 000 ml, tức là 1 lít.', 'A big bottle holds 1,000 ml, which is 1 litre.'),
              text: q('Chai to chứa 1 000 ml. Nói gọn hơn: 1 lít.', 'A big bottle holds 1,000 ml. Say it shorter: 1 litre.') },
            { svg: picHalf, alt: q('Hai chai 500 ml đổ vào được đầy một chai 1 lít.', 'Two 500 ml bottles fill one 1 litre bottle.'),
              text: q('1 lít = 1 000 ml. Chai 500 ml là nửa lít.', '1 litre = 1,000 ml. A 500 ml bottle is half a litre.') },
            { svg: picUnits, alt: q('Đơn vị lớn cho số gọn: cm, kg, lít. Đơn vị nhỏ cho số chính xác: mm, g, ml.', 'Big units keep numbers short: cm, kg, litre. Small units are exact: mm, g, ml.'),
              text: q('Đơn vị lớn thì gọn. Đơn vị nhỏ thì chính xác.', 'A big unit is short. A small unit is exact.') }
          ] },
          { type: 'check', question: { id: 'c-ml', type: 'mcq',
            prompt: q('Một chai nước 1 lít rót đầy các ly, mỗi ly 250 ml. Rót được mấy ly?', 'A 1 litre bottle fills cups of 250 ml. How many cups?'),
            options: [
              { text: q('4 ly', '4 cups'), correct: true, feedback: q('Đúng! 1 lít = 1 000 ml. 250 ml được lấy 4 lần là 1 000 ml.', 'Yes! 1 litre = 1,000 ml. 250 ml taken 4 times makes 1,000 ml.') },
              { text: q('2 ly', '2 cups'), feedback: q('2 ly mới được 500 ml, là nửa chai. Còn 500 ml nữa.', '2 cups is only 500 ml, half the bottle. 500 ml is left.') },
              { text: q('250 ly', '250 cups'), feedback: q('Con lấy số 250 làm số ly. Hãy xem 250 ml nhân mấy thì được 1 000 ml.', 'You used 250 as the number of cups. Ask: 250 ml times what makes 1,000 ml?') }
            ],
            explain: q('1 000 ml chia cho 250 ml là 4 ly.', '1,000 ml shared into 250 ml cups is 4 cups.') } },
          { type: 'figure', svg: picThermo,
            alt: q('Nhiệt kế từ 0 đến 100 °C. Nước đá tan là 0 °C. Người khoẻ khoảng 37 °C. Nước sôi là 100 °C.', 'A thermometer from 0 to 100 °C. Melting ice is 0 °C. A healthy body is about 37 °C. Boiling water is 100 °C.'),
            caption: q('Ba mốc nên nhớ.', 'Three landmarks to remember.') },
          { type: 'callout', kind: 'warning', text: q('Nhiệt kế đo độ **nóng, lạnh** bằng °C. Con chỉ **đọc** nhiệt kế. Không tự đo nước sôi, nước nóng: dễ bỏng. Nhờ người lớn.', 'A thermometer measures **how hot or cold**, in °C. You only **read** it. Never measure boiling or hot water yourself: it can burn. Ask an adult.') },
          { type: 'figure', svg: picBench,
            alt: q('Bốn ô vật mốc ước lượng: đồng xu vài mm, gói kẹo khoảng 100 g, thìa thuốc vài ml, cơ thể 37 °C.', 'Four benchmark tiles: coin a few mm, bag of sweets about 100 g, spoon of medicine a few ml, body 37 °C.'),
            caption: q('Nhớ bốn vật mốc quen giúp con ước lượng nhanh trước khi đo.', 'Remembering four familiar benchmarks helps you estimate quickly before measuring.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: chọn đơn vị vừa với vật. Độ dài: thước có vạch mm, 1 cm = 10 mm. Khối lượng: cân đĩa, 1 kg = 1 000 g. Thể tích: thìa và chai, 1 lít = 1 000 ml. Nhiệt độ: nhiệt kế, 0, 37, 100 °C.', 'Diagram: pick the unit that fits. Length: a ruler with mm marks, 1 cm = 10 mm. Mass: a pan balance, 1 kg = 1,000 g. Volume: a spoon and a bottle, 1 litre = 1,000 ml. Temperature: a thermometer, 0, 37, 100 °C.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picRead42, alt: q('Thước có vạch mm, cục tẩy dài 42 mm.', 'A ruler with mm marks; the eraser is 42 mm.'),
            text: q('Đồ nhỏ thì dùng đơn vị nhỏ.', 'Small things need a small unit.') },
          { svg: picConvert, alt: q('1 cm = 10 mm. 1 kg = 1 000 g. 1 lít = 1 000 ml.', '1 cm = 10 mm. 1 kg = 1,000 g. 1 litre = 1,000 ml.'),
            text: q('Nhớ ba phép đổi này.', 'Remember these three.') },
          { svg: picZero, alt: q('Bút đặt từ vạch 1 đến vạch 6: dài 5 cm.', 'A pencil from the 1 mark to the 6 mark: 5 cm long.'),
            text: q('Đo từ vạch 0, hoặc trừ vạch đầu.', 'Start at 0, or take away the start mark.') },
          { svg: picPillowS, alt: q('Cân đĩa: gối to nhẹ bay lên, cục sắt nhỏ nặng chúi xuống.', 'A balance: the big light pillow goes up, the small heavy iron goes down.'),
            text: q('To chưa chắc nặng. Muốn biết, phải cân.', 'Big is not always heavy. Weigh it.') },
          { svg: picThermo, alt: q('Nhiệt kế: nước đá tan 0 °C, cơ thể khoảng 37 °C, nước sôi 100 °C.', 'A thermometer: ice melts at 0 °C, the body is about 37 °C, water boils at 100 °C.'),
            text: q('Nóng, lạnh đo bằng °C.', 'Hot and cold are measured in °C.') }
        ],
        links: [
          { lesson: 'm3-mul-div', note: q('Đổi sang đơn vị nhỏ là phép nhân: 4 cm = 4 × 10 mm.', 'Changing to a smaller unit is multiplying: 4 cm = 4 × 10 mm.') },
          { lesson: 'm3-perimeter-area', note: q('Chu vi cũng đo bằng cm, mm. Hai bài cùng dùng thước.', 'Perimeter is also in cm and mm. Both lessons use a ruler.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-sort', type: 'classify', kind: 'real-world',
            prompt: q('Chọn đơn vị vừa nhất cho mỗi việc.', 'Pick the best-fitting unit for each job.'),
            buckets: [ { id: 'mm', label: q('mm', 'mm') }, { id: 'cm', label: q('cm', 'cm') }, { id: 'g', label: q('g', 'g') }, { id: 'kg', label: q('kg', 'kg') } ],
            items: [
              { text: q('Bề dày một đồng xu', 'Thickness of a coin'), bucket: 'mm', feedback: q('Đồng xu rất mỏng, chỉ vài mi-li-mét.', 'A coin is very thin, only a few millimetres.') },
              { text: q('Chiều dài cây bút chì', 'Length of a pencil'), bucket: 'cm', feedback: q('Bút chì dài hơn chục xăng-ti-mét, dùng cm là vừa.', 'A pencil is over ten centimetres long, so cm fits.') },
              { text: q('Khối lượng gói kẹo nhỏ', 'Mass of a small bag of sweets'), bucket: 'g', feedback: q('Gói kẹo nhẹ, dùng gam.', 'Sweets are light, so we use grams.') },
              { text: q('Khối lượng bao gạo', 'Mass of a bag of rice'), bucket: 'kg', feedback: q('Bao gạo nặng, dùng ki-lô-gam cho gọn.', 'Rice is heavy, so kilograms keep it short.') },
              { text: q('Bề rộng quyển vở', 'Width of an exercise book'), bucket: 'cm', feedback: q('Quyển vở rộng hơn chục xăng-ti-mét.', 'A book is more than ten centimetres wide.') },
              { text: q('Độ dày một tờ giấy', 'Thickness of a sheet of paper'), bucket: 'mm', feedback: q('Tờ giấy rất mỏng, nhỏ hơn cả 1 mm. Cm quá to cho nó.', 'A sheet of paper is thinner than 1 mm. A cm is far too big.') },
              { text: q('Khối lượng của bé', 'Mass of a child'), bucket: 'kg', feedback: q('Cơ thể bé nặng hàng chục ki-lô-gam.', 'A child weighs tens of kilograms.') },
              { text: q('Khối lượng một chiếc kẹo', 'Mass of one sweet'), bucket: 'g', feedback: q('Một chiếc kẹo chỉ nặng vài gam.', 'One sweet weighs just a few grams.') }
            ],
            explain: q('Vật nhỏ, nhẹ dùng đơn vị nhỏ. Vật lớn, nặng dùng đơn vị lớn.', 'Small, light things use a small unit. Big, heavy things use a big unit.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bi đặt đầu bút ở vạch 1 cm. Đầu kia ở vạch 13 cm. Bi nói: “Bút dài 13 cm.” Bi sai ở đâu?', 'Bi puts one end of a pen at 1 cm. The other end is at 13 cm. Bi says: “The pen is 13 cm.” What is wrong?'),
            options: [
              { text: q('Bi quên trừ vạch đầu, bút dài 13 − 1 = 12 cm', 'Bi forgot the start mark: it is 13 − 1 = 12 cm'), correct: true, feedback: q('Đúng! Bút bắt đầu ở vạch 1 nên phải lấy 13 trừ 1.', 'Yes! The pen starts at 1, so take 13 minus 1.') },
              { text: q('Bi phải đổi sang mm nên đáp án là 13 mm', 'Bi must switch to mm, so the answer is 13 mm'), feedback: q('Đổi đơn vị không làm số đo thành 13 mm. 13 cm vẫn là 130 mm.', 'Changing unit does not turn it into 13 mm. 13 cm is still 130 mm.') },
              { text: q('Bi không sai, vì số đầu kia luôn là chiều dài', 'Bi is right, the far-end number is always the length'), feedback: q('Chỉ đúng khi đầu bút ở vạch 0. Ở đây đầu bút ở vạch 1.', 'That works only if the pen starts at 0. Here it starts at 1.') }
            ],
            explain: q('Chiều dài bằng số ở đầu phải trừ số ở đầu trái.', 'Length = right-end number minus left-end number.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu con đo hạt gạo dài 7 mm bằng thước chỉ có vạch cm thì sao?', 'What if you measure a 7 mm rice grain with a ruler that has cm marks only?'),
            options: [
              { text: q('Chỉ biết chưa tới 1 cm', 'You only know: it is under 1 cm'), correct: true, feedback: q('Đúng! Thước cm không có vạch nhỏ để đọc 7 mm.', 'Yes! A cm ruler has no small marks to read 7 mm.') },
              { text: q('Đo ra đúng 7 cm luôn', 'Measure it as exactly 7 cm'), feedback: q('7 cm là 70 mm, dài hơn hạt gạo rất nhiều.', '7 cm is 70 mm, far longer than a rice grain.') },
              { text: q('Đo ra đúng 1 cm luôn', 'Measure it as exactly 1 cm'), feedback: q('Hạt gạo ngắn hơn 10 mm nên chưa tới 1 cm.', 'The grain is under 10 mm, so it is less than 1 cm.') }
            ],
            explain: q('Vật nhỏ cần thước có vạch mm.', 'A small thing needs a ruler with mm marks.') },

          { id: 'm3-meas-whatif-unit', type: 'mcq', kind: 'what-if',
            prompt: q('Đo một thìa thuốc ho dùng ml. Nếu đổi sang đo can dầu ăn lớn, con dùng đơn vị nào?', 'A spoon of cough medicine uses ml. If you switch to a big can of cooking oil, which unit do you use?'),
            figure: { svg: picUnitSwap, alt: q('Thìa thuốc ho ghi đơn vị ml có mũi tên đổi sang can dầu ăn lớn ghi dấu hỏi đơn vị.', 'A spoon of medicine marked ml with an arrow switching to a big oil can marked with a question mark.') },
            options: [
              { text: q('lít', 'litre'), correct: true, feedback: q('Đúng rồi. Can dầu ăn chứa nhiều chất lỏng nên dùng lít cho gọn, vì 1 lít = 1 000 ml.', 'Right. A big oil can holds a lot of liquid, so litres keep the number short since 1 litre = 1 000 ml.') },
              { text: q('kg', 'kilogram'), feedback: q('Chưa đúng. Ki-lô-gam dùng để đo khối lượng nặng nhẹ, còn lượng chất lỏng trong can đo bằng lít.', 'Not yet. Kilograms measure mass, while the amount of liquid in a can is measured in litres.') },
              { text: q('mm', 'millimetre'), feedback: q('Chưa đúng. Mi-li-mét dùng để đo độ dài rất nhỏ, không dùng để đo lượng chất lỏng trong can.', 'Not yet. Millimetres measure tiny lengths, not the amount of liquid inside a can.') }
            ],
            explain: q('Đổi từ vật chứa rất ít sang vật chứa rất nhiều nước hay dầu, con đổi từ ml sang lít cho gọn.', 'Switching from a tiny amount of liquid to a large can means switching from ml to litres.') },

          { id: 'p-heavy', type: 'mcq', kind: 'explain',
            prompt: q('Có một quả bóng bay rất to và một cục sắt rất nhỏ. Cái nào nặng hơn?', 'A huge balloon. A tiny iron block. Which is heavier?'),
            options: [
              { text: q('Phải cân mới biết', 'You must weigh them to know'), correct: true, feedback: q('Đúng! Kích thước không cho biết khối lượng.', 'Yes! Size does not tell the mass.') },
              { text: q('Quả bóng, vì nó to hơn', 'The balloon, because it is bigger'), feedback: q('Bóng to nhưng bên trong là không khí rất nhẹ. Gối bông cũng vậy.', 'The balloon is big but full of very light air. The pillow was the same.') },
              { text: q('Cục sắt, vì sắt luôn nặng hơn', 'The iron, because iron is always heavier'), feedback: q('Cục sắt rất nhỏ có thể còn nhẹ hơn một vật khác to. Phải cân mới chắc.', 'A tiny iron block can be lighter than a bigger thing. Only weighing makes sure.') }
            ],
            explain: q('Vật to hay nhỏ chưa cho biết vật nặng hay nhẹ. Con hãy dùng cân.', 'Big or small does not say heavy or light. Use a balance.') },

          { id: 'p-cm-mm', type: 'numeric', kind: 'compute',
            prompt: q('Cái bút dài 3 cm. Đó là bao nhiêu mi-li-mét?', 'A pen is 3 cm long. How many millimetres is that?'),
            answer: 30, tolerance: 0, unit: q('mm', 'mm'),
            commonErrors: [
              { value: 3, feedback: q('3 là số cm. Đổi sang mm thì số phải lớn hơn: mỗi cm có 10 mm.', '3 is the number of cm. In mm the number must be bigger: each cm has 10 mm.') },
              { value: 300, feedback: q('300 là 3 × 100. Nhưng 1 cm chỉ có 10 mm, không phải 100 mm.', '300 is 3 × 100. But 1 cm is only 10 mm, not 100 mm.') }
            ],
            wrongFeedback: q('Mỗi cm có 10 mm. 3 cm là 3 lần 10 mm.', 'Each cm has 10 mm. 3 cm is 3 times 10 mm.'),
            explain: q('3 × 10 = 30 mm.', '3 × 10 = 30 mm.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp từ nhẹ nhất đến nặng nhất.', 'Put in order, LIGHTEST first:'),
            items: [
              { text: q('800 g', '800 g') },
              { text: q('1 kg', '1 kg') },
              { text: q('1 100 g', '1,100 g') },
              { text: q('2 kg', '2 kg') }
            ],
            wrongFeedback: q('Con hãy đổi hết về gam: 1 kg = 1 000 g, 2 kg = 2 000 g. Rồi so sánh.', 'Put them all in grams: 1 kg = 1,000 g, 2 kg = 2,000 g. Then compare.'),
            explain: q('800 g, 1 000 g, 1 100 g, 2 000 g. Đổi về cùng đơn vị rồi so sánh.', '800 g, 1,000 g, 1,100 g, 2,000 g. Change to the same unit, then compare.') },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 398\" role=\"img\" aria-label=\"Sơ đồ nối phép nhân với đổi đơn vị cm sang mm\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"166\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><text x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">1 cm = 10 mm</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"82\" font-size=\"24\">Mỗi cm gồm 10 vạch mm</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"107\" font-size=\"19\">Each cm has 10 mm marks</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"139\" font-size=\"22\">Đổi đơn vị lớn sang bé</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"18\">Larger unit to smaller unit</text></g><path d=\"M200,186 L200,214 M193,205 L200,214 L207,205\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"220\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"254\" font-size=\"22\">Bài trước: Phép nhân</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"18\">Earlier: Multiplication</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"311\" font-size=\"24\">5 cm = ? mm</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"343\" font-size=\"22\">Chọn phép tính phù hợp</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"366\" font-size=\"18\">Pick the right operation</text></g></svg>", alt: {"vi":"Vì 1 cm bằng 10 mm, sơ đồ hỏi phép tính đổi 5 cm sang mm.","en":"Since 1 cm equals 10 mm, the diagram asks how to convert 5 cm to mm."} },
            prompt: q('Đổi 5 cm sang mm. Phép tính nào đúng?', 'Change 5 cm to mm. Which sum is right?'),
            options: [
              { text: q('5 × 10', '5 × 10'), correct: true, feedback: q('Đúng! Giống bài phép nhân, 5 nhóm, mỗi nhóm 10 mm, được 50 mm.', 'Yes! Like the multiplication lesson: 5 groups of 10 mm make 50 mm.') },
              { text: q('5 + 10', '5 + 10'), feedback: q('5 + 10 = 15 là cộng hai đơn vị khác nhau. Mỗi cm là một nhóm 10 mm nên phải nhân.', '5 + 10 = 15 mixes the units. Each cm is a group of 10 mm, so we multiply.') },
              { text: q('5 : 10', '5 ÷ 10'), feedback: q('Chia cho ra số nhỏ hơn 1. Đổi sang đơn vị nhỏ thì số phải lớn hơn.', 'Dividing gives less than 1. In a smaller unit the number gets bigger.') }
            ],
            explain: q('Đổi sang đơn vị nhỏ hơn thì nhân.', 'To a smaller unit: multiply.') }
        ]
      },

      apply: {
        intro: q('Số đo có ở khắp nơi, như trong bếp, ngoài chợ và ở nhà thuốc. Mỗi lần, con hãy tự hỏi **đơn vị nào vừa với vật này?**', 'In the kitchen, at the market and at the pharmacy there are numbers. Each time ask: **which unit fits this thing?**'),
        questions: [
          { id: 'a-balance', type: 'mcq', kind: 'real-world',
            prompt: q('Đĩa trái có túi bột. Đĩa phải có quả cân 500 g, 200 g và 100 g. Cân thăng bằng. Túi bột nặng bao nhiêu?', 'The left pan has a bag of flour. The right pan has 500 g, 200 g and 100 g weights. The balance is level. How heavy is the flour?'),
            options: [
              { text: q('800 g', '800 g'), correct: true, feedback: q('Đúng! Cân thăng bằng nên hai bên nặng bằng nhau: 500 + 200 + 100 = 800 g.', 'Yes! Level means both sides weigh the same: 500 + 200 + 100 = 800 g.') },
              { text: q('500 g', '500 g'), feedback: q('Con chỉ nhìn quả cân to nhất. Cả ba quả cân đều có trên đĩa.', 'You looked only at the biggest weight. All three weights are on the pan.') },
              { text: q('700 g', '700 g'), feedback: q('700 g là 500 + 200: con bỏ sót quả cân 100 g. Phải cộng đủ cả ba quả.', '700 g is 500 + 200: you left out the 100 g weight. Add all three.') }
            ],
            explain: q('Cân thăng bằng thì hai bên nặng bằng nhau.', 'A level balance: both sides weigh the same.') },

          { id: 'a-fever', type: 'mcq', kind: 'real-world',
            prompt: q('Nhiệt kế đặt dưới nách bé chỉ 39 °C. Điều này cho biết gì?', 'A thermometer under a child’s arm reads 39 °C. What does it tell us?'),
            options: [
              { text: q('Bé đang sốt, cần báo bố mẹ', 'The child has a fever; tell a parent'), correct: true, feedback: q('Đúng! Người khoẻ khoảng 37 °C. 39 °C cao hơn, nên báo người lớn.', 'Yes! A healthy body is about 37 °C. 39 °C is higher, so tell an adult.') },
              { text: q('Bé khoẻ bình thường, không sao', 'The child is fine and normal'), feedback: q('Bình thường là khoảng 37 °C. 39 °C đã cao hơn rõ.', 'Normal is about 37 °C. 39 °C is clearly higher.') },
              { text: q('Bé bị lạnh vì trời rét', 'The child is cold from the weather'), feedback: q('Số càng lớn thì càng nóng, không phải lạnh. Nước đá tan chỉ 0 °C.', 'A bigger number means hotter, not colder. Melting ice is only 0 °C.') }
            ],
            explain: q('Khoảng 37 °C là bình thường. Cao hơn nhiều thì có thể là sốt.', 'About 37 °C is normal. Much higher may be a fever.') },

          { id: 'a-sort', type: 'classify', kind: 'real-world',
            prompt: q('Đơn vị nào hợp với mỗi việc?', 'Which unit suits each job?'),
            buckets: [ { id: 'ml', label: q('ml', 'ml') }, { id: 'l', label: q('lít', 'litre') }, { id: 'c', label: q('°C', '°C') } ],
            items: [
              { text: q('Một thìa thuốc ho', 'A spoon of cough medicine'), bucket: 'ml', feedback: q('Thuốc ít, vài ml là vừa.', 'A small amount, a few ml fits.') },
              { text: q('Can dầu ăn lớn', 'A big can of cooking oil'), bucket: 'l', feedback: q('Can lớn chứa nhiều, dùng lít cho gọn.', 'A big can holds a lot, so litres keep it short.') },
              { text: q('Độ nóng của nước tắm', 'How warm the bath water is'), bucket: 'c', feedback: q('Độ nóng, lạnh đo bằng °C.', 'Hot and cold are measured in °C.') },
              { text: q('Hộp sữa nhỏ của bé', 'A small carton of milk'), bucket: 'ml', feedback: q('Hộp sữa nhỏ khoảng vài trăm ml.', 'A small carton is a few hundred ml.') },
              { text: q('Bình nước uống ở nhà', 'The drinking-water tank at home'), bucket: 'l', feedback: q('Bình nước chứa hàng chục lít.', 'A water tank holds tens of litres.') },
              { text: q('Sốt hay không sốt', 'A fever or no fever'), bucket: 'c', feedback: q('Nhiệt kế cho số °C.', 'A thermometer gives a number in °C.') }
            ],
            explain: q('Nước ít thì dùng ml, nước nhiều thì dùng lít, nóng hay lạnh thì dùng °C.', 'A little water: ml. A lot: litre. Hot or cold: °C.') },

          { id: 'm3-meas-apply-estimate-milk', type: 'mcq', kind: 'real-world',
            prompt: q('Chai nước đầy là 1 lít. Hộp sữa nhỏ của bé ít hơn nhiều, số đo nào hợp lý nhất?', 'A full water bottle is 1 litre. A small milk carton holds much less. Which measure fits best?'),
            figure: { svg: picMilk, alt: q('Chai nước lớn ghi 1 lít đặt cạnh hộp sữa nhỏ có ống hút ghi dấu hỏi lượng sữa.', 'A large 1 litre water bottle beside a small milk carton with a straw marked with a question mark.') },
            options: [
              { text: q('200 ml', '200 ml'), correct: true, feedback: q('Đúng rồi. Hộp sữa nhỏ ít hơn nửa chai 500 ml, nên khoảng 200 ml là rất vừa.', 'Right. A small milk carton is less than a 500 ml half-bottle, so about 200 ml fits well.') },
              { text: q('20 lít', '20 litres'), feedback: q('Chưa đúng. 20 lít bằng cả bình nước uống lớn ở nhà, quá nhiều so với hộp sữa nhỏ.', 'Not yet. 20 litres is like a big home water tank, far too much for a small carton.') },
              { text: q('2 ml', '2 ml'), feedback: q('Chưa đúng. 2 ml còn ít hơn một thìa thuốc ho, quá ít cho một hộp sữa của bé.', 'Not yet. 2 ml is even less than a spoon of medicine, far too little for a milk carton.') }
            ],
            explain: q('So với vật mốc chai 1 lít (1 000 ml) và thìa vài ml, hộp sữa nhỏ khoảng 200 ml (minh hoạ).', 'Compared with a 1 litre (1 000 ml) bottle and a few-ml spoon, a small milk carton is about 200 ml (illustrative).') },

          { id: 'a-bag', type: 'numeric', kind: 'compute',
            prompt: q('Mẹ mua 2 kg gạo. Mẹ nấu cơm hết 500 g. Còn lại bao nhiêu gam?', 'Mum buys 2 kg of rice. Cooking uses 500 g. How many grams are left?'),
            answer: 1500, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 1000, feedback: q('Con đã đổi 2 kg ra 2 000 g, nhưng lại trừ nhầm 1 000. Mẹ chỉ nấu hết 500 g.', 'You changed 2 kg to 2,000 g but took away 1,000. Cooking used only 500 g.') },
              { value: 2500, feedback: q('2 500 là 2 000 + 500, con đã cộng. Mẹ nấu hết 500 g thì con phải trừ đi.', '2,500 is 2,000 + 500: you added. Cooking used up 500 g, so subtract.') }
            ],
            wrongFeedback: q('Con hãy đổi 2 kg ra gam, được 2 000 g. Rồi trừ đi 500 g.', 'Change 2 kg to grams: 2,000 g. Then take away 500 g.'),
            explain: q('2 000 g − 500 g = 1 500 g.', '2,000 g − 500 g = 1,500 g.') }
        ],
        mission: q('Cùng bố mẹ đọc số cân in trên bao gạo, gói mì. Rồi đo 3 món trong cặp, ghi bằng mm. Đặt đầu vật ở vạch 0. Không đụng vào nước nóng.', 'With a parent, read the mass printed on a rice bag and a noodle packet. Then measure 3 things in your school bag, in mm. Start each thing at 0. Do not touch hot water.')
      },

      review: {
        cards: [
          { id: 'cm-mm', front: q('1 cm bằng mấy mm? Vì sao cần mm?', '1 cm equals how many mm? Why do we need mm?'),
            back: q('1 cm = 10 mm. Đồ nhỏ cần đơn vị nhỏ để đo chính xác.', '1 cm = 10 mm. Small things need a small unit to be exact.'),
            figure: { svg: figRuler, alt: q('Thước có vạch mm, cục tẩy dài 42 mm.', 'A ruler with mm marks; the eraser is 42 mm.') } },
          { id: 'kg-g', front: q('1 kg bằng mấy g? Khi nào dùng kg?', '1 kg equals how many g? When do we use kg?'),
            back: q('1 kg = 1 000 g. Vật nặng như bao gạo dùng kg cho gọn.', '1 kg = 1,000 g. Heavy things like rice use kg to stay short.') },
          { id: 'l-ml', front: q('1 lít bằng mấy ml? Cho ví dụ dùng ml.', '1 litre equals how many ml? Give an example for ml.'),
            back: q('1 lít = 1 000 ml. Một thìa thuốc ho chỉ vài ml.', '1 litre = 1,000 ml. A spoon of cough medicine is a few ml.') },
          { id: 'ruler-zero', front: q('Vật đặt ở vạch 1 cm, đầu kia ở 9 cm. Dài bao nhiêu?', 'An object starts at 1 cm and ends at 9 cm. How long?'),
            back: q('9 − 1 = 8 cm. Lấy số đầu phải trừ số đầu trái, hoặc đặt vật ở vạch 0.', '9 − 1 = 8 cm. Right number minus left number, or start at 0.') },
          { id: 'big-heavy', front: q('Vật to có luôn nặng hơn không? Cho ví dụ.', 'Is a bigger thing always heavier? Give an example.'),
            back: q('Không. Gối bông to mà nhẹ, cục sắt nhỏ mà nặng. Phải cân mới biết.', 'No. A big pillow is light, a small iron block is heavy. Weigh to know.'),
            figure: { svg: figPillow, alt: q('Cục sắt nhỏ nặng hơn gối bông to trên cân đĩa.', 'The small iron block outweighs the big pillow on a balance.') } },
          { id: 'balance', front: q('Cân đĩa thăng bằng nghĩa là gì?', 'What does a level pan balance mean?'),
            back: q('Hai đĩa nặng bằng nhau. Cộng các quả cân là biết khối lượng vật.', 'Both pans weigh the same. Add the weights to know the mass.') },
          { id: 'celsius', front: q('Kể ba mốc nhiệt độ °C nên nhớ.', 'Name three temperatures in °C worth remembering.'),
            back: q('Nước đá tan 0 °C. Người khoẻ khoảng 37 °C. Nước sôi 100 °C.', 'Melting ice 0 °C. A healthy body about 37 °C. Boiling water 100 °C.'),
            figure: { svg: figThermo, alt: q('Nhiệt kế với ba mốc 0, 37 và 100 °C.', 'A thermometer with 0, 37 and 100 °C.') } },
          { id: 'pick-unit', front: q('Cân gói kẹo dùng đơn vị nào? Cân bao gạo thì sao?', 'Which unit weighs sweets? And a bag of rice?'),
            back: q('Gói kẹo: gam. Bao gạo: ki-lô-gam. Chọn đơn vị vừa với vật.', 'Sweets: grams. Rice: kilograms. Pick the unit that fits.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m3-measure", {
 "figures": {
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><rect x=\"24\" y=\"120\" width=\"352\" height=\"46\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"38\" y1=\"120\" x2=\"38\" y2=\"140\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"59\" y1=\"120\" x2=\"59\" y2=\"132\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"80\" y1=\"120\" x2=\"80\" y2=\"132\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"101\" y1=\"120\" x2=\"101\" y2=\"132\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"122\" y1=\"120\" x2=\"122\" y2=\"132\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"143\" y1=\"120\" x2=\"143\" y2=\"140\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"164\" y1=\"120\" x2=\"164\" y2=\"132\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"185\" y1=\"120\" x2=\"185\" y2=\"132\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"206\" y1=\"120\" x2=\"206\" y2=\"132\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"227\" y1=\"120\" x2=\"227\" y2=\"132\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"248\" y1=\"120\" x2=\"248\" y2=\"140\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"269\" y1=\"120\" x2=\"269\" y2=\"132\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"290\" y1=\"120\" x2=\"290\" y2=\"132\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"311\" y1=\"120\" x2=\"311\" y2=\"132\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"332\" y1=\"120\" x2=\"332\" y2=\"132\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"353\" y1=\"120\" x2=\"353\" y2=\"140\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"38\" y=\"160\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">0</text><text x=\"59\" y=\"160\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">1</text><text x=\"311\" y=\"160\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">13</text><rect x=\"59\" y=\"88\" width=\"236\" height=\"20\" rx=\"4\" fill=\"#2563eb\"/><polygon points=\"295,88 311,98 295,108\" fill=\"#ea580c\"/><text x=\"196\" y=\"58\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">Bi: 13 cm ?</text><circle cx=\"354\" cy=\"52\" r=\"18\" fill=\"#ea580c\"/><text x=\"354\" y=\"59\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Bút chì đặt từ vạch 1 đến 13 trên thước kèm lời Bi 13 cm?",
    "en": "Pencil from 1 to 13 on ruler with Bi asking 13 cm?"
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"40\" y=\"116\" width=\"320\" height=\"48\" rx=\"6\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"116\" x2=\"70\" y2=\"144\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"170\" y1=\"116\" x2=\"170\" y2=\"144\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"270\" y1=\"116\" x2=\"270\" y2=\"144\" stroke=\"#1e293b\" stroke-width=\"3\"/><text x=\"70\" y=\"188\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">0 cm</text><text x=\"170\" y=\"188\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">1 cm</text><text x=\"270\" y=\"188\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">2 cm</text><ellipse cx=\"102\" cy=\"96\" rx=\"26\" ry=\"11\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2.5\"/><circle cx=\"256\" cy=\"68\" r=\"24\" fill=\"#ea580c\"/><text x=\"256\" y=\"77\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Hạt gạo nhỏ giữa vạch 0 và 1 cm của thước không có mm",
    "en": "Tiny rice grain between 0 and 1 cm on ruler without mm"
   }
  },
  "p-heavy": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><ellipse cx=\"86\" cy=\"86\" rx=\"46\" ry=\"54\" fill=\"#fce7f3\" stroke=\"#db2777\" stroke-width=\"2.5\"/><rect x=\"292\" y=\"108\" width=\"36\" height=\"30\" rx=\"4\" fill=\"#475569\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"150\" y1=\"164\" x2=\"250\" y2=\"164\" stroke=\"#1e293b\" stroke-width=\"4\"/><polygon points=\"200,164 186,196 214,196\" fill=\"#2563eb\"/><circle cx=\"200\" cy=\"96\" r=\"24\" fill=\"#ea580c\"/><text x=\"200\" y=\"105\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Bóng bay to bên trái và cục sắt nhỏ bên phải trên cân trống",
    "en": "Large balloon left and small iron block right beside balance"
   }
  },
  "p-cm-mm": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"200\" y=\"44\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">3 cm = ? mm</text><rect x=\"40\" y=\"72\" width=\"184\" height=\"22\" rx=\"3\" fill=\"#facc15\" stroke=\"#a16207\" stroke-width=\"2\"/><rect x=\"40\" y=\"72\" width=\"18\" height=\"22\" rx=\"3\" fill=\"#f472b6\" stroke=\"#a16207\" stroke-width=\"2\"/><polygon points=\"224,72 250,83 224,94\" fill=\"#fde68a\" stroke=\"#a16207\" stroke-width=\"2\"/><polygon points=\"241,79 250,83 241,87\" fill=\"#1e293b\"/><rect x=\"24\" y=\"112\" width=\"320\" height=\"58\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><line x1=\"40\" y1=\"112\" x2=\"40\" y2=\"136\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><text x=\"40\" y=\"158\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">0</text><line x1=\"47\" y1=\"112\" x2=\"47\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"54\" y1=\"112\" x2=\"54\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"61\" y1=\"112\" x2=\"61\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"68\" y1=\"112\" x2=\"68\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"75\" y1=\"112\" x2=\"75\" y2=\"128\" stroke=\"#1e293b\" stroke-width=\"1.4\"/><line x1=\"82\" y1=\"112\" x2=\"82\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"89\" y1=\"112\" x2=\"89\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"112\" x2=\"96\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"103\" y1=\"112\" x2=\"103\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"110\" y1=\"112\" x2=\"110\" y2=\"136\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><text x=\"110\" y=\"158\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">1</text><line x1=\"117\" y1=\"112\" x2=\"117\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"124\" y1=\"112\" x2=\"124\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"131\" y1=\"112\" x2=\"131\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"138\" y1=\"112\" x2=\"138\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"145\" y1=\"112\" x2=\"145\" y2=\"128\" stroke=\"#1e293b\" stroke-width=\"1.4\"/><line x1=\"152\" y1=\"112\" x2=\"152\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"159\" y1=\"112\" x2=\"159\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"166\" y1=\"112\" x2=\"166\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"173\" y1=\"112\" x2=\"173\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"180\" y1=\"112\" x2=\"180\" y2=\"136\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><text x=\"180\" y=\"158\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">2</text><line x1=\"187\" y1=\"112\" x2=\"187\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"194\" y1=\"112\" x2=\"194\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"201\" y1=\"112\" x2=\"201\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"208\" y1=\"112\" x2=\"208\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"215\" y1=\"112\" x2=\"215\" y2=\"128\" stroke=\"#1e293b\" stroke-width=\"1.4\"/><line x1=\"222\" y1=\"112\" x2=\"222\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"229\" y1=\"112\" x2=\"229\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"236\" y1=\"112\" x2=\"236\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"243\" y1=\"112\" x2=\"243\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"250\" y1=\"112\" x2=\"250\" y2=\"136\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><text x=\"250\" y=\"158\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">3</text><line x1=\"257\" y1=\"112\" x2=\"257\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"264\" y1=\"112\" x2=\"264\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"271\" y1=\"112\" x2=\"271\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"278\" y1=\"112\" x2=\"278\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"285\" y1=\"112\" x2=\"285\" y2=\"128\" stroke=\"#1e293b\" stroke-width=\"1.4\"/><line x1=\"292\" y1=\"112\" x2=\"292\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"299\" y1=\"112\" x2=\"299\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"306\" y1=\"112\" x2=\"306\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"313\" y1=\"112\" x2=\"313\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><line x1=\"320\" y1=\"112\" x2=\"320\" y2=\"136\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><text x=\"320\" y=\"158\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">4</text><text x=\"372\" y=\"148\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#92400e\">cm</text></svg>",
   "alt": {
    "vi": "Đoạn bút dài 3 cm trên thước hỏi bằng bao nhiêu mm",
    "en": "3 cm pencil on ruler asking how many mm"
   }
  },
  "a-balance": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><line x1=\"28\" y1=\"138\" x2=\"372\" y2=\"138\" stroke=\"#1e293b\" stroke-width=\"4\"/><polygon points=\"200,138 182,188 218,188\" fill=\"#d97706\"/><rect x=\"64\" y=\"72\" width=\"82\" height=\"62\" rx=\"14\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"105\" y=\"112\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">? g</text><rect x=\"204\" y=\"82\" width=\"56\" height=\"52\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"232\" y=\"115\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">500</text><rect x=\"264\" y=\"92\" width=\"52\" height=\"42\" rx=\"8\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"290\" y=\"120\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">200</text><rect x=\"320\" y=\"98\" width=\"50\" height=\"36\" rx=\"8\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"345\" y=\"122\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">100</text></svg>",
   "alt": {
    "vi": "Cân thăng bằng: trái túi ? g, phải 500 g, 200 g, 100 g",
    "en": "Balanced scale: left bag ? g, right 500 g, 200 g, 100 g"
   }
  },
  "a-fever": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><rect x=\"46\" y=\"72\" width=\"246\" height=\"76\" rx=\"38\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"3\"/><rect x=\"96\" y=\"86\" width=\"146\" height=\"48\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"169\" y=\"120\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#dc2626\">39 °C</text><circle cx=\"340\" cy=\"110\" r=\"26\" fill=\"#ea580c\"/><text x=\"340\" y=\"120\" text-anchor=\"middle\" font-size=\"33\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Nhiệt kế điện tử hiện 39 độ C và dấu hỏi",
    "en": "Digital thermometer reading 39 C with question mark"
   }
  }
 },
 "prompts": {
  "p-error": "Nhìn chiếc bút trên thước. Bi nói bút dài 13 cm. Bi sai ở đâu?"
 },
 "optionPics": {
  "a-balance": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"28\" width=\"112\" height=\"84\" rx=\"16\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"3\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">800 g</text></svg>",
    "alt": {
     "vi": "Túi bột nhãn 800 g",
     "en": "Flour bag labelled 800 g"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"28\" width=\"112\" height=\"84\" rx=\"16\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"3\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">500 g</text></svg>",
    "alt": {
     "vi": "Túi bột nhãn 500 g",
     "en": "Flour bag labelled 500 g"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"28\" width=\"112\" height=\"84\" rx=\"16\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"3\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">700 g</text></svg>",
    "alt": {
     "vi": "Túi bột nhãn 700 g",
     "en": "Flour bag labelled 700 g"
    }
   }
  ]
 },
 "cards": {
  "kg-g": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><line x1=\"60\" y1=\"126\" x2=\"340\" y2=\"126\" stroke=\"#1e293b\" stroke-width=\"4\"/><polygon points=\"200,126 184,162 216,162\" fill=\"#16a34a\"/><rect x=\"70\" y=\"62\" width=\"84\" height=\"60\" rx=\"10\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"112\" y=\"100\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">1 kg</text><rect x=\"232\" y=\"62\" width=\"110\" height=\"60\" rx=\"10\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"287\" y=\"100\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">1 000 g</text><text x=\"200\" y=\"198\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">1 kg = 1 000 g</text></svg>",
   "alt": {
    "vi": "Cân thăng bằng 1 kg = 1 000 g",
    "en": "Balanced scale 1 kg = 1 000 g"
   }
  },
  "l-ml": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"52\" y=\"42\" width=\"106\" height=\"124\" rx=\"12\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"105\" y=\"104\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">1 lít</text><text class=\"en\" x=\"105\" y=\"133\" text-anchor=\"middle\" font-size=\"22\" fill=\"#1e293b\">1 litre</text></g><text x=\"200\" y=\"114\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#1e293b\">=</text><rect x=\"238\" y=\"68\" width=\"128\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"302\" y=\"112\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">1 000 ml</text></svg>",
   "alt": {
    "vi": "Bình 1 lít bằng 1 000 ml",
    "en": "1 litre jug equals 1 000 ml"
   }
  },
  "ruler-zero": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"72\" y=\"54\" width=\"256\" height=\"32\" rx=\"5\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><text x=\"200\" y=\"77\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ffffff\">9 − 1 = 8 cm</text><rect x=\"26\" y=\"94\" width=\"348\" height=\"54\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><line x1=\"40\" y1=\"94\" x2=\"40\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"40\" y=\"138\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">0</text><line x1=\"72\" y1=\"94\" x2=\"72\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"72\" y=\"138\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">1</text><line x1=\"104\" y1=\"94\" x2=\"104\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"104\" y=\"138\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">2</text><line x1=\"136\" y1=\"94\" x2=\"136\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"136\" y=\"138\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">3</text><line x1=\"168\" y1=\"94\" x2=\"168\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"168\" y=\"138\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">4</text><line x1=\"200\" y1=\"94\" x2=\"200\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"200\" y=\"138\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">5</text><line x1=\"232\" y1=\"94\" x2=\"232\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"232\" y=\"138\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">6</text><line x1=\"264\" y1=\"94\" x2=\"264\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"264\" y=\"138\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">7</text><line x1=\"296\" y1=\"94\" x2=\"296\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"296\" y=\"138\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">8</text><line x1=\"328\" y1=\"94\" x2=\"328\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"328\" y=\"138\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">9</text><line x1=\"360\" y1=\"94\" x2=\"360\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"360\" y=\"138\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">10</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đặt từ vạch 1 đến 9 → dài 8 cm</text><text class=\"en\" x=\"200\" y=\"202\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">From 1 to 9 → 8 cm long</text></g></svg>",
   "alt": {
    "vi": "Thanh gỗ đặt từ 1 cm đến 9 cm: 9 − 1 = 8 cm",
    "en": "Wood block from 1 cm to 9 cm: 9 − 1 = 8 cm"
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Mẹ mua 1 kg đường. Mẹ dùng 300 g làm bánh. Còn lại bao nhiêu gam đường? Vì sao con không lấy 1 trừ 300?",
   "en": "Mum buys 1 kg of sugar and uses 300 g to bake. How many grams are left? Why can you not subtract 300 from 1?"
  },
  "points": [
   {
    "vi": "Đổi 1 kg = 1 000 g trước khi trừ.",
    "en": "Convert 1 kg = 1 000 g before subtracting."
   },
   {
    "vi": "Còn lại 1 000 − 300 = 700 g đường.",
    "en": "Remaining sugar is 1 000 − 300 = 700 g."
   },
   {
    "vi": "Không trừ 1 cho 300 vì hai số khác đơn vị đo.",
    "en": "You cannot do 1 − 300 because the units are different."
   }
  ],
  "model": {
   "vi": "Con đổi 1 kg = 1 000 g. Sau đó tính 1 000 − 300 = 700 g. Không trừ 1 cho 300 vì khác đơn vị.",
   "en": "First change 1 kg to 1 000 g, then do 1 000 − 300 = 700 g. We cannot subtract 300 from 1 because kg and g are different units."
  },
  "explain": {
   "vi": "Chỉ cộng hoặc trừ các số đo khi chúng đã được đổi về cùng một đơn vị đo.",
   "en": "Only add or subtract measurements after converting them to the same unit."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"30\" y=\"56\" width=\"102\" height=\"106\" rx=\"14\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"81\" y=\"116\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">1 kg</text><line x1=\"140\" y1=\"108\" x2=\"178\" y2=\"108\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"186,108 178,111.6 178,104.4\" fill=\"#ea580c\"/><rect x=\"194\" y=\"72\" width=\"92\" height=\"74\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"240\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">−300 g</text><circle cx=\"344\" cy=\"108\" r=\"26\" fill=\"#ea580c\"/><text x=\"344\" y=\"118\" text-anchor=\"middle\" font-size=\"33\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Túi đường 1 kg lấy ra 300 g hỏi còn mấy gam",
    "en": "1 kg sugar bag minus 300 g asking grams left"
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
