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
      if (cm) s += '<text x="' + x + '" y="' + (y + size + 24) + '" text-anchor="middle" font-size="20" font-weight="800" fill="' + BROWN + '">' + (mm / 10) + '</text>';
    }
    return s;
  }

  /* Figure 1 (hook): two erasers on a ruler with only cm marks */
  var figHook = '<svg viewBox="0 0 640 276" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="276" fill="#f8fafc"/>' +
    '<rect x="40" y="24" width="328" height="38" rx="6" fill="#fb7185" stroke="#7f1d1d" stroke-width="3"/>' +
    '<rect x="40" y="74" width="384" height="38" rx="6" fill="#f9a8d4" stroke="#7f1d1d" stroke-width="3"/>' +
    '<line x1="368" y1="24" x2="368" y2="150" stroke="' + RED + '" stroke-width="2" stroke-dasharray="5 4"/><line x1="424" y1="74" x2="424" y2="150" stroke="' + RED + '" stroke-width="2" stroke-dasharray="5 4"/>' +
    ruler(40, 150, 8, 0, 70, false, 34) +
    T(520, 50, 'Tẩy của Bi', 'Bi’s eraser', { size: 17, weight: 800, fill: INK }) + T(520, 100, 'Tẩy của Na', 'Na’s eraser', { size: 17, weight: 800, fill: INK }) +
    T(320, 248, 'Cả hai đều dừng giữa vạch 4 và vạch 5', 'Both stop between the 4 and the 5', { size: 17, weight: 800, fill: DPURPLE }) +
    '</svg>';

  /* Figure 2: zoomed ruler with mm marks, eraser 42 mm (x of mark m = 50 + (m - 30) * 28) */
  var figRuler = '<svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="270" fill="#f8fafc"/>' +
    '<rect x="44" y="52" width="342" height="40" rx="6" fill="#fb7185" stroke="#7f1d1d" stroke-width="3"/>' +
    '<line x1="386" y1="52" x2="386" y2="150" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="5 4"/>' +
    ruler(50, 112, 28, 30, 50, true, 44) +
    '<path d="M330,44 L330,36 L386,36 L386,44" fill="none" stroke="' + BLUE + '" stroke-width="3"/>' +
    T(358, 26, '2 mm', '2 mm', { size: 17, weight: 800, fill: BLUE }) +
    T(200, 238, '4 cm + 2 mm = 42 mm', '4 cm + 2 mm = 42 mm', { size: 24, weight: 800, fill: DPURPLE }) +
    T(500, 244, '1 cm = 10 mm', '1 cm = 10 mm', { size: 18, weight: 800, fill: BROWN }) +
    '</svg>';

  /* Figure 3: pillow (big, light) vs iron block (small, heavy) on a balance - illustrative numbers */
  var figPillow = '<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="320" fill="#f8fafc"/>' +
    '<path d="M320,70 L286,300 L354,300 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="3"/>' +
    '<line x1="93" y1="30" x2="547" y2="110" stroke="#334155" stroke-width="9" stroke-linecap="round"/><circle cx="320" cy="70" r="9" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>' +
    '<g stroke="#64748b" stroke-width="2"><line x1="93" y1="30" x2="41" y2="120"/><line x1="93" y1="30" x2="145" y2="120"/><line x1="547" y1="110" x2="495" y2="200"/><line x1="547" y1="110" x2="599" y2="200"/></g>' +
    '<g stroke="#334155" stroke-width="7" stroke-linecap="round"><line x1="35" y1="120" x2="151" y2="120"/><line x1="489" y1="200" x2="605" y2="200"/></g>' +
    '<rect x="33" y="64" width="120" height="54" rx="26" fill="#fce7f3" stroke="#be185d" stroke-width="3"/>' +
    '<rect x="525" y="154" width="44" height="44" rx="3" fill="#475569" stroke="#1e293b" stroke-width="3"/>' +
    T(93, 190, 'Gối bông to', 'Big pillow', { size: 18, weight: 800, fill: INK }) + T(93, 232, '300 g', '300 g', { size: 22, weight: 800, fill: '#be185d' }) +
    T(547, 250, 'Cục sắt nhỏ', 'Small iron block', { size: 18, weight: 800, fill: INK }) + T(547, 292, '800 g', '800 g', { size: 22, weight: 800, fill: '#334155' }) +
    T(320, 24, 'Số liệu minh hoạ', 'Illustrative numbers', { size: 14, weight: 700, fill: MUTED }) +
    '</svg>';

  /* Figure 4: thermometer with three landmarks */
  var th = '';
  (function () {
    var v, y, big;
    for (v = 0; v <= 100; v += 5) {
      y = 310 - v * 2.8; big = v % 10 === 0;
      th += '<line x1="334" y1="' + y + '" x2="' + (334 + (big ? 22 : 13)) + '" y2="' + y + '" stroke="#334155" stroke-width="' + (big ? 2.5 : 1.5) + '"/>';
      if (v % 20 === 0) th += '<text x="364" y="' + (y + 5) + '" font-size="15" font-weight="800" fill="#334155">' + v + '</text>';
    }
  })();
  var figThermo = '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="360" fill="#f8fafc"/>' +
    '<rect x="306" y="16" width="28" height="318" rx="14" fill="#fff" stroke="#475569" stroke-width="4"/><circle cx="320" cy="336" r="20" fill="#ef4444" stroke="#475569" stroke-width="4"/>' +
    '<rect x="313" y="208" width="14" height="136" fill="#ef4444"/>' + th +
    '<text x="396" y="26" font-size="16" font-weight="800" fill="#334155">°C</text>' +
    '<line x1="300" y1="310" x2="200" y2="310" stroke="' + BLUE + '" stroke-width="3"/>' + T(100, 286, '0 °C', '0 °C', { size: 22, weight: 800, fill: BLUE }) + T(100, 330, 'Nước đá tan', 'Melting ice', { size: 15, weight: 700, fill: INK }) +
    '<line x1="300" y1="206" x2="200" y2="206" stroke="' + GREEN + '" stroke-width="3"/>' + T(100, 184, 'khoảng 37 °C', 'about 37 °C', { size: 22, weight: 800, fill: GREEN }) + T(100, 240, 'Người khoẻ', 'A healthy body', { size: 15, weight: 700, fill: INK }) +
    '<line x1="300" y1="30" x2="200" y2="30" stroke="' + RED + '" stroke-width="3"/>' + T(100, 24, '100 °C', '100 °C', { size: 22, weight: 800, fill: RED }) + T(100, 52, 'Nước sôi, chỉ nhìn', 'Boiling water: look only', { size: 15, weight: 700, fill: INK }) +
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
    if (label) s += T(80, 104, '1 kg', '1 kg', { size: 18, weight: 800, fill: '#fff' });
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
  var picCmOnly = pic(T(200, 36, 'hơn 4 cm một chút', 'a bit more than 4 cm', { size: 20, weight: 800, fill: DPURPLE }) +
    eraser(30, 324, 72, 38) + dashV(324, 72, 124) + ruler(30, 124, 7, 0, 50, false, 34));
  var picTwo = pic(eraser(30, 30 + 41 * 6.4, 22, 36) + T(120, 48, '≈ 4 cm', '≈ 4 cm', { size: 20, weight: 800, fill: INK }) +
    eraser(30, 30 + 48 * 6.4, 70, 36, '#f9a8d4') + T(120, 96, '≈ 4 cm', '≈ 4 cm', { size: 20, weight: 800, fill: INK }) +
    dashV((30 + 41 * 6.4).toFixed(1), 22, 118) + dashV((30 + 48 * 6.4).toFixed(1), 70, 118) + ruler(30, 118, 6.4, 0, 50, false, 34) +
    T(382, 82, '≠', '≠', { size: 44, weight: 800, fill: RED }));
  var picSplit = pic(bracket(50, 80, 38) + T(65, 28, '1 mm', '1 mm', { size: 18, weight: 800, fill: BLUE }) + ruler(50, 50, 30, 0, 10, true, 50) +
    '<rect x="51" y="51" width="28" height="22" fill="#7dd3fc" opacity="0.6"/>' + T(200, 196, '1 cm = 10 mm', '1 cm = 10 mm', BIG));
  var picRead42 = pic('<path d="M40 44H226Q232 44 232 50V74Q232 80 226 80H40L46 71L40 62L46 53Z" fill="#fb7185" stroke="#7f1d1d" stroke-width="3"/>' + dashV(232, 44, 96) + dashV(200, 34, 96, BLUE) + bracket(200, 232, 30) +
    T(216, 22, '2 mm', '2 mm', { size: 18, weight: 800, fill: BLUE }) + ruler(40, 96, 16, 30, 50, true, 40) +
    T(200, 206, '4 cm + 2 mm = 42 mm', '4 cm + 2 mm = 42 mm', { size: 24, weight: 800, fill: DPURPLE }));
  var picZero = pic(T(200, 32, 'bắt đầu ở vạch 1', 'starts at the 1 mark', { size: 20, weight: 800, fill: RED }) +
    pencil(100, 340, 62, 30) + dashV(100, 62, 104) + dashV(340, 62, 104) + ruler(40, 104, 6, 0, 50, false, 34) +
    '<circle cx="100" cy="155" r="15" fill="none" stroke="' + RED + '" stroke-width="3"/><circle cx="340" cy="155" r="15" fill="none" stroke="' + RED + '" stroke-width="3"/>' +
    T(200, 210, '5 − 1 = 4 cm', '5 − 1 = 4 cm', { size: 26, weight: 800, fill: GREEN }));

  /* why · chain 2: grams and kilograms */
  var picSweets = pic(candyBag(120, 104, 1.2) + T(300, 100, '≈ 100 g', '≈ 100 g', { size: 34, weight: 800, fill: '#9d174d' }) +
    T(300, 152, 'nhẹ', 'light', { size: 24, weight: 800, fill: INK }));
  var picRice = pic(sack(110, 120, 1.05) + T(110, 150, '5 kg', '5 kg', { size: 30, weight: 800, fill: '#92400e' }) +
    T(290, 96, '= 5 000 g', '= 5,000 g', { size: 34, weight: 800, fill: RED }) + T(290, 148, 'số dài quá!', 'too long!', { size: 22, weight: 800, fill: INK }));
  var picKg = pic(kgBalance(true) + T(320, 150, '10 × 100 g', '10 × 100 g', { size: 20, weight: 800, fill: INK }) +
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
    T(50, 180, '500 ml', '500 ml', { size: 18, weight: 800, fill: BLUE }) + T(160, 180, '500 ml', '500 ml', { size: 18, weight: 800, fill: BLUE }) +
    T(300, 180, '1 lít', '1 litre', { size: 22, weight: 800, fill: DPURPLE }));
  var picUnits = pic(T(110, 36, 'gọn', 'short', { size: 22, weight: 800, fill: GREEN }) + T(290, 36, 'chính xác', 'exact', { size: 22, weight: 800, fill: BLUE }) +
    [['cm', 'cm', 'mm', 'mm', 96], ['kg', 'kg', 'g', 'g', 140], ['lít', 'litre', 'ml', 'ml', 184]].map(function (r) {
      return T(110, r[4], r[0], r[1], { size: 28, weight: 800, fill: INK }) + arrow(160, r[4] - 10, 240, r[4] - 10) + T(290, r[4], r[2], r[3], { size: 28, weight: 800, fill: INK });
    }).join(''));

  /* summary key points (extra cards) */
  var picPillowS = pic(balance(200, 50, 120, -18) +
    '<rect x="32" y="50" width="96" height="48" rx="22" fill="#fce7f3" stroke="#be185d" stroke-width="3"/>' +
    '<rect x="300" y="96" width="40" height="40" rx="3" fill="#475569" stroke="#1e293b" stroke-width="3"/>' +
    T(80, 140, 'to, nhẹ', 'big, light', { size: 20, weight: 800, fill: '#be185d' }) + T(320, 176, 'nhỏ, nặng', 'small, heavy', { size: 20, weight: 800, fill: '#334155' }));
  var picConvert = pic(T(200, 62, '1 cm = 10 mm', '1 cm = 10 mm', { size: 28, weight: 800, fill: '#c2410c' }) +
    T(200, 116, '1 kg = 1 000 g', '1 kg = 1,000 g', { size: 28, weight: 800, fill: GREEN }) +
    T(200, 170, '1 lít = 1 000 ml', '1 litre = 1,000 ml', { size: 28, weight: 800, fill: BLUE }));
  var picThermo = pic('<rect x="62" y="34" width="36" height="36" rx="6" fill="#bae6fd" stroke="#0369a1" stroke-width="3"/>' +
    '<circle cx="180" cy="52" r="20" fill="#fde68a" stroke="#92400e" stroke-width="3"/><circle cx="173" cy="47" r="2.5" fill="#92400e"/><circle cx="187" cy="47" r="2.5" fill="#92400e"/><path d="M171,58 Q180,65 189,58" fill="none" stroke="#92400e" stroke-width="2.5" stroke-linecap="round"/>' +
    '<path d="M330,70 L370,70 L366,48 L334,48 Z" fill="#94a3b8" stroke="#334155" stroke-width="3"/><path d="M340,42 q-6,-8 0,-16 M352,42 q-6,-8 0,-16 M364,42 q-6,-8 0,-16" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>' +
    thermoH(80, 100) +
    T(80, 150, '0 °C', '0 °C', { size: 20, weight: 800, fill: BLUE }) + T(180, 150, '37 °C', '37 °C', { size: 20, weight: 800, fill: GREEN }) + T(350, 150, '100 °C', '100 °C', { size: 20, weight: 800, fill: RED }) +
    T(80, 184, 'đá tan', 'ice melts', { size: 18, weight: 700, fill: INK }) + T(180, 184, 'cơ thể', 'body', { size: 18, weight: 700, fill: INK }) + T(350, 184, 'nước sôi', 'boils', { size: 18, weight: 700, fill: INK }));

  /* Summary map: one idea in the middle, four picture cells */
  var figMap = (function () {
    function cell(x, y, inner, title, eq, fill, stroke) {
      return '<rect x="' + x + '" y="' + y + '" width="330" height="250" rx="20" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + 165, y + 34, title[0], title[1], { size: 20, weight: 800, fill: stroke }) + T(x + 165, y + 212, eq[0], eq[1], { size: 24, weight: 800, fill: INK });
    }
    var s = '<svg viewBox="0 0 760 600" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="600" fill="#f8fafc"/>';
    s += cell(20, 20, ruler(60, 92, 25, 0, 10, true, 30), ['ĐỘ DÀI', 'LENGTH'], ['1 cm = 10 mm', '1 cm = 10 mm'], '#fff7ed', '#c2410c');
    s += cell(410, 20, '<g transform="translate(435 66) scale(0.7)">' + kgBalance(false) + '</g>', ['KHỐI LƯỢNG', 'MASS'], ['1 kg = 1 000 g', '1 kg = 1,000 g'], '#f0fdf4', GREEN);
    s += cell(20, 330, spoon(90, 450, 0.7) + bottle(220, 420, 70, 90), ['THỂ TÍCH', 'VOLUME'], ['1 lít = 1 000 ml', '1 litre = 1,000 ml'], '#f0f9ff', BLUE);
    s += cell(410, 330, '<g transform="translate(391 350) scale(0.9)">' + thermoH(80, 100) + '</g>' +
      T(463, 484, '0', '0', { size: 22, weight: 800, fill: BLUE }) + T(553, 484, '37', '37', { size: 22, weight: 800, fill: GREEN }) + T(706, 484, '100', '100', { size: 22, weight: 800, fill: RED }),
      ['NHIỆT ĐỘ', 'TEMPERATURE'], ['°C', '°C'], '#fef2f2', RED);
    s += '<rect x="190" y="276" width="380" height="50" rx="25" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>' +
      T(380, 298, 'ĐƠN VỊ VỪA VỚI VẬT', 'THE UNIT THAT FITS', { size: 20, weight: 800, fill: '#4c1d95' });
    return s + '</svg>';
  })();

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm3-measure',
    version: 4,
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
            alt: q('Cây bút chì đặt từ vạch 1 đến vạch 5. Bút dài 5 − 1 = 4 cm.', 'A pencil lies from the 1 mark to the 5 mark. It is 5 − 1 = 4 cm long.') },
          { type: 'callout', kind: 'myth', text: q('**“Luôn đọc số ở đầu kia của vật.”** Không đúng! Vật bắt đầu ở vạch 1 cm thì số đó thừa 10 mm. Đặt vật đúng vạch 0 nhé.', '**“Always read the number at the far end.”** Not true! If the object starts at 1 cm, that number is 10 mm too big. Start the object at 0.') },
          { type: 'chain', title: q('Vì sao có cả gam và ki-lô-gam?', 'Why do we have both grams and kilograms?'), items: [
            { svg: picSweets, alt: q('Một gói kẹo nhẹ, khoảng 100 g.', 'A light bag of sweets, about 100 g.'),
              text: q('Gói kẹo nhẹ, khoảng 100 g. Đo bằng gam là vừa.', 'A bag of sweets is light, about 100 g. Grams fit well.') },
            { svg: picRice, alt: q('Bao gạo 5 kg. Viết ra gam là 5 000 g, số dài quá.', 'A 5 kg bag of rice. In grams it is 5,000 g, a long number.'),
              text: q('Bao gạo 5 kg. Viết ra gam là 5 000 g: số dài quá!', 'A bag of rice is 5 kg. In grams that is 5,000 g: too long!') },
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
            alt: q('Cân đĩa nghiêng. Cục sắt nhỏ nặng 800 g ở đĩa phải chúi xuống, gối bông to nặng 300 g ở đĩa trái bay lên. Đây là số minh hoạ.', 'A tilted balance: the small iron block of 800 g on the right sinks, the big pillow of 300 g on the left rises. Illustrative numbers.'),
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
          { type: 'callout', kind: 'warning', text: q('Nhiệt kế đo độ **nóng, lạnh** bằng °C. Con chỉ **đọc** nhiệt kế. Không tự đo nước sôi, nước nóng: dễ bỏng. Nhờ người lớn.', 'A thermometer measures **how hot or cold**, in °C. You only **read** it. Never measure boiling or hot water yourself: it can burn. Ask an adult.') }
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
          { svg: picZero, alt: q('Bút đặt từ vạch 1 đến vạch 5: dài 4 cm.', 'A pencil from the 1 mark to the 5 mark: 4 cm long.'),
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
              { text: q('Chỉ nói được “chưa tới 1 cm”', 'You can only say “less than 1 cm”'), correct: true, feedback: q('Đúng! Thước cm không có vạch nhỏ để đọc 7 mm.', 'Yes! A cm ruler has no small marks to read 7 mm.') },
              { text: q('Đo được đúng 7 cm', 'You measure exactly 7 cm'), feedback: q('7 cm là 70 mm, dài hơn hạt gạo rất nhiều.', '7 cm is 70 mm, far longer than a rice grain.') },
              { text: q('Đo được đúng 1 cm', 'You measure exactly 1 cm'), feedback: q('Hạt gạo ngắn hơn 10 mm nên chưa tới 1 cm.', 'The grain is under 10 mm, so it is less than 1 cm.') }
            ],
            explain: q('Vật nhỏ cần thước có vạch mm.', 'A small thing needs a ruler with mm marks.') },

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
            figure: { svg: "<svg viewBox=\"0 0 400 398\" role=\"img\" aria-label=\"Sơ đồ nối phép nhân với đổi đơn vị cm sang mm\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"166\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><text x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">1 cm = 10 mm</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"82\" font-size=\"24\">Mỗi cm gồm 10 vạch mm</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"107\" font-size=\"19\">Each cm has 10 mm marks</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"139\" font-size=\"22\">Đổi đơn vị lớn sang bé</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"18\">Larger unit to smaller unit</text></g><path d=\"M200,186 L200,214 M193,205 L200,214 L207,205\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"220\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"254\" font-size=\"22\">Bài trước: Phép nhân</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"18\">Earlier: Multiplication</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"311\" font-size=\"24\">5 × 10 = 50 mm</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"343\" font-size=\"22\">Nhân số cm với 10</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"366\" font-size=\"18\">Multiply cm by 10</text></g></svg>", alt: {"vi":"Vì 1 cm bằng 10 mm nên đổi 5 cm sang mm bằng phép nhân 5 × 10.","en":"Since 1 cm equals 10 mm, convert 5 cm to mm by multiplying 5 × 10."} },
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
