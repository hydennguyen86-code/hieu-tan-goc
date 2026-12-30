/* [Opus-B] p7-sound - Sóng âm, độ to và độ cao / Sound waves, loudness and pitch (KHTN 7 Bài 12-13).
 * Content only (graph data lives in lessons/manifest.js). All words and figures are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  function T(x, y, vi, en, o) {
    o = o || {};
    var sz = Math.max(18, o.size || 18);
    return KL.svg.t(x, y, vi, en, Object.assign({}, o, { size: sz }))
      .replace(/font-size="(\d+(?:\.\d+)?)"/g, function (m, n) { return Number(n) < 18 ? 'font-size="18"' : m; });
  }
  var INK = '#1e293b', BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', MUTED = '#64748b', ORANGE = '#ea580c';

  function marker(id, color) {
    return '<marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker>';
  }
  function arrow(x1, y1, x2, y2, color, id, w) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 5) + '" stroke-linecap="round" marker-end="url(#' + id + ')"/>';
  }
  /** Sine path from x0 to x1 around y: `cycles` full waves of amplitude a. */
  function sine(x0, x1, y, a, cycles) {
    var d = '', n = 160;
    for (var i = 0; i <= n; i++) {
      var x = x0 + (x1 - x0) * i / n;
      d += (i ? ' L' : 'M') + x.toFixed(1) + ',' + (y - a * Math.sin(2 * Math.PI * cycles * i / n)).toFixed(1);
    }
    return '<path d="' + d + '" fill="none" stroke="' + RED + '" stroke-width="3.5" stroke-linejoin="round"/>';
  }
  /** One row of air particles with compressions: dots crowd where the density is high. */
  function crowdRow(x0, x1, y, cycles, strength) {
    var out = '', n = 46;
    for (var i = 0; i < n; i++) {
      var u = i / (n - 1), x = x0 + (x1 - x0) * u;
      x += strength * Math.sin(2 * Math.PI * cycles * u) * (x1 - x0) / n * -1;
      out += '<circle cx="' + x.toFixed(1) + '" cy="' + y + '" r="4.5" fill="#3b82f6"/>';
    }
    return out;
  }

  /* Hook: two spaceships and an explosion in space (400 x 230) */
  var figSpace = '<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="400" height="230" rx="16" fill="#0f172a"/>' +
    [[24, 24], [76, 174], [134, 46], [194, 186], [244, 22], [300, 152], [356, 34], [380, 198], [58, 108], [332, 92]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2" fill="#e2e8f0"/>'; }).join('') +
    '<path d="M74,104 L88,74 L95,98 L118,82 L106,108 L130,118 L102,124 L110,148 L88,132 L74,154 L70,128 L46,136 L60,116 L38,104 L64,102 Z" fill="#f59e0b" stroke="#fde68a" stroke-width="2.5"/>' +
    T(84, 186, 'Vụ nổ', 'Explosion', { size: 18, weight: 700, fill: '#fde68a' }) +
    '<path d="M276,98 L336,98 L356,112 L336,126 L276,126 L286,112 Z" fill="#cbd5e1" stroke="#f8fafc" stroke-width="2.5"/>' +
    '<circle cx="332" cy="112" r="7" fill="#38bdf8"/>' +
    T(316, 166, 'Tàu ở xa', 'Ship far away', { size: 18, weight: 700, fill: '#e2e8f0' }) +
    '<line x1="138" y1="112" x2="266" y2="112" stroke="#94a3b8" stroke-width="3" stroke-dasharray="7 7"/>' +
    T(202, 74, 'chân không', 'vacuum', { size: 18, weight: 700, fill: '#94a3b8' }) +
    '</svg>';

  /* Why 1: what a sound wave in air really is, and what the graph is (400 x 430) */
  var figWave = '<svg viewBox="0 0 400 430" xmlns="http://www.w3.org/2000/svg"><defs>' + marker('sw-go', GREEN) + marker('sw-sh', RED) + '</defs>' +
    '<rect width="400" height="430" rx="16" fill="#f8fafc"/>' +
    T(200, 28, 'Sóng âm: lớp khí nén, dãn nối tiếp', 'Sound wave: squeezed, stretched air', { size: 18, weight: 800, fill: INK }) +
    '<rect x="12" y="76" width="22" height="78" rx="4" fill="#334155"/>' +
    [90, 114, 138].map(function (y) { return crowdRow(48, 384, y, 2.5, 1.4); }).join('') +
    T(124, 178, 'vùng nén', 'compression', { size: 18, weight: 700, fill: BLUE }) +
    T(286, 178, 'vùng dãn', 'rarefaction', { size: 18, weight: 700, fill: MUTED }) +
    arrow(212, 224, 372, 224, GREEN, 'sw-go') + T(292, 252, 'sóng truyền đi', 'wave travels', { size: 18, weight: 700, fill: GREEN }) +
    '<line x1="88" y1="224" x2="58" y2="224" stroke="' + RED + '" stroke-width="4" marker-end="url(#sw-sh)"/><line x1="98" y1="224" x2="128" y2="224" stroke="' + RED + '" stroke-width="4" marker-end="url(#sw-sh)"/>' +
    T(94, 252, 'lắc tại chỗ', 'shakes in place', { size: 18, weight: 700, fill: RED }) +
    '<line x1="16" y1="292" x2="384" y2="292" stroke="#cbd5e1" stroke-width="2"/>' +
    T(200, 318, 'Đồ thị dao động (chỉ là cách vẽ)', 'Vibration graph (just a drawing)', { size: 18, weight: 800, fill: INK }) +
    '<line x1="32" y1="378" x2="376" y2="378" stroke="#94a3b8" stroke-width="2"/><line x1="32" y1="348" x2="32" y2="410" stroke="#94a3b8" stroke-width="2"/>' +
    sine(32, 376, 378, 22, 3) +
    T(376, 404, 'thời gian', 'time', { size: 18, fill: MUTED, anchor: 'end' }) +
    '</svg>';

  /* Why 3: speed of sound in different media (400 x 300) */
  function bar(y, w, label, en, val, valEn, fill, inside) {
    return T(16, y + 18, label, en, { size: 18, weight: 700, fill: INK, anchor: 'start' }) +
      (w ? '<rect x="142" y="' + y + '" width="' + w + '" height="34" rx="8" fill="' + fill + '"/>' : '') +
      T(inside ? 142 + w - 8 : 150 + w, y + 22, val, valEn, { size: 18, weight: 800, fill: inside ? '#fff' : INK, anchor: inside ? 'end' : 'start' });
  }
  var figMedia = '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="400" height="300" rx="16" fill="#f8fafc"/>' +
    T(200, 26, 'Tốc độ âm (số tròn, đúng tỉ lệ)', 'Speed of sound (rounded, to scale)', { size: 18, weight: 800, fill: INK }) +
    bar(68, 0, 'Chân không', 'Vacuum', 'không truyền', 'no sound', '#cbd5e1', false) +
    bar(124, 16, 'Không khí', 'Air', '≈ 340 m/s', '≈ 340 m/s', '#93c5fd', false) +
    bar(180, 72, 'Nước', 'Water', '≈ 1 500 m/s', '≈ 1,500 m/s', '#38bdf8', false) +
    bar(236, 240, 'Thép', 'Steel', '> 5 000 m/s', '> 5,000 m/s', '#475569', true) +
    '</svg>';

  /* Practice figure: two vibration graphs drawn on the same scale (400 x 260) */
  var figTwo = '<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="400" height="260" rx="16" fill="#f8fafc"/>' +
    T(24, 62, 'A', 'A', { size: 20, weight: 800, fill: INK }) + '<line x1="48" y1="58" x2="384" y2="58" stroke="#cbd5e1" stroke-width="2"/>' + sine(48, 384, 58, 14, 8) +
    T(24, 156, 'B', 'B', { size: 20, weight: 800, fill: INK }) + '<line x1="48" y1="152" x2="384" y2="152" stroke="#cbd5e1" stroke-width="2"/>' + sine(48, 384, 152, 42, 2) +
    T(200, 224, 'cùng thời gian, cùng thang đo', 'same time span, same scale', { size: 18, fill: MUTED }) +
    '</svg>';

  /* ---------- Picture-first kit (SPEC §21): one idea per picture, short labels ---------- */
  var PURPLE = '#7c3aed';
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function ln(x1, y1, x2, y2, color, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>'; }
  function head(x2, y2, a, color, L, hw) {
    var bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a), px = -Math.sin(a) * hw, py = Math.cos(a) * hw;
    return '<path d="M' + x2 + ',' + y2 + ' L' + (bx + px).toFixed(1) + ',' + (by + py).toFixed(1) + ' L' + (bx - px).toFixed(1) + ',' + (by - py).toFixed(1) + ' Z" fill="' + color + '"/>';
  }
  function arr(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1);
    return ln(x1, y1, (x2 - 12 * Math.cos(a)).toFixed(1), (y2 - 12 * Math.sin(a)).toFixed(1), color, w || 5) + head(x2, y2, a, color, 13, 8);
  }
  /* small two-way arrow: "shakes back and forth" */
  function dbl(cx, cy, half, color) { return ln(cx - half + 6, cy, cx + half - 6, cy, color, 3) + head(cx + half, cy, 0, color, 9, 6) + head(cx - half, cy, Math.PI, color, 9, 6); }
  function wave(x0, x1, y, a, cycles, color, w) {
    var d = '', n = 200;
    for (var i = 0; i <= n; i++) d += (i ? ' L' : 'M') + (x0 + (x1 - x0) * i / n).toFixed(1) + ',' + (y - a * Math.sin(2 * Math.PI * cycles * i / n)).toFixed(1);
    return ln(x0, y, x1, y, '#cbd5e1', 2) + '<path d="' + d + '" fill="none" stroke="' + (color || RED) + '" stroke-width="' + (w || 4) + '" stroke-linejoin="round"/>';
  }
  function speaker(x, cy, out) {   // box at x..x+30, membrane bulging out (out > 0) or pulled back (out < 0)
    return '<rect x="' + x + '" y="' + (cy - 26) + '" width="30" height="52" rx="5" fill="#334155"/>' +
      '<path d="M' + (x + 30) + ',' + (cy - 16) + ' L' + (x + 46) + ',' + (cy - 34) + ' L' + (x + 46) + ',' + (cy + 34) + ' L' + (x + 30) + ',' + (cy + 16) + ' Z" fill="#64748b"/>' +
      '<path d="M' + (x + 46) + ',' + (cy - 34) + ' Q' + (x + 46 + 2 * (out || 0)) + ',' + cy + ' ' + (x + 46) + ',' + (cy + 34) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>';
  }
  function airCols(xs, cy, color) { return xs.map(function (x) { return [-18, 0, 18].map(function (d) { return '<circle cx="' + x + '" cy="' + (cy + d) + '" r="5" fill="' + (color || '#3b82f6') + '"/>'; }).join(''); }).join(''); }
  function range(a, b, step) { var r = []; for (var x = a; x <= b + 0.01; x += step) r.push(+x.toFixed(1)); return r; }
  function ear(x, y) {
    return '<path d="M' + x + ',' + y + ' C' + (x + 40) + ',' + (y - 6) + ' ' + (x + 48) + ',' + (y + 58) + ' ' + (x + 16) + ',' + (y + 78) + ' C' + (x + 6) + ',' + (y + 86) + ' ' + (x + 10) + ',' + (y + 100) + ' ' + (x - 4) + ',' + (y + 100) +
      '" fill="#fde2c8" stroke="#9a3412" stroke-width="4" stroke-linecap="round"/><path d="M' + (x + 8) + ',' + (y + 22) + ' C' + (x + 24) + ',' + (y + 22) + ' ' + (x + 26) + ',' + (y + 46) + ' ' + (x + 12) + ',' + (y + 54) + '" fill="none" stroke="#9a3412" stroke-width="3"/>';
  }
  var LI = { size: 18, weight: 700, fill: INK }, LB = { size: 18, weight: 800, fill: INK };

  /* every source vibrates: throat, drum, string */
  var picSources = pic(
    '<circle cx="66" cy="62" r="28" fill="#fde2c8" stroke="#9a3412" stroke-width="3"/><rect x="54" y="88" width="24" height="44" rx="6" fill="#fde2c8" stroke="#9a3412" stroke-width="3"/>' +
    '<path d="M88,100 q8,10 0,20 M98,94 q12,16 0,32" fill="none" stroke="' + RED + '" stroke-width="3"/>' +
    '<ellipse cx="200" cy="84" rx="46" ry="12" fill="#fde68a" stroke="#92400e" stroke-width="3"/><path d="M154,84 L154,128 Q200,146 246,128 L246,84" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>' +
    '<path d="M176,64 q8,-8 16,0 M204,58 q10,-10 20,0" fill="none" stroke="' + RED + '" stroke-width="3"/>' +
    '<rect x="286" y="70" width="8" height="54" fill="#92400e"/><rect x="372" y="70" width="8" height="54" fill="#92400e"/>' +
    '<path d="M294,97 Q333,77 372,97 Q333,117 294,97 Z" fill="#fecaca" stroke="' + RED + '" stroke-width="2"/>' + ln(294, 97, 372, 97, INK, 2) +
    T(70, 170, 'cổ họng', 'throat', LI) + T(200, 170, 'mặt trống', 'drumhead', LI) + T(333, 170, 'dây đàn', 'string', LI) +
    T(200, 216, 'đều đang dao động', 'all vibrating', { size: 18, weight: 800, fill: RED }), 244);

  /* membrane out: compression; membrane back: rarefaction */
  var picPush = pic(
    T(230, 24, 'Màng đẩy ra: vùng nén', 'Membrane pushes out: compression', { size: 17, weight: 800, fill: BLUE }) +
    '<rect x="72" y="52" width="58" height="48" rx="10" fill="#dbeafe"/>' + speaker(14, 76, 10) + airCols(range(78, 124, 9.2), 76, BLUE) + airCols(range(146, 380, 18.0), 76) +
    T(230, 136, 'Màng lùi vào: vùng dãn', 'Membrane moves back: rarefaction', { size: 17, weight: 800, fill: MUTED }) +
    '<rect x="62" y="166" width="72" height="48" rx="10" fill="#e2e8f0"/>' + speaker(14, 190, -8) + airCols([78, 116], 190) + airCols(range(146, 380, 18.0), 190), 226);

  /* each layer pushes the next and goes back: the vibration is handed on */
  var picPass = pic([0, 1, 2, 3, 4, 5].map(function (i) {
      var x = 50 + i * 60;
      return '<circle cx="' + x + '" cy="100" r="18" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="3"/>' + dbl(x, 138, 16, RED) +
        (i < 5 ? '<path d="M' + (x + 10) + ',80 Q' + (x + 30) + ',50 ' + (x + 48) + ',78" fill="none" stroke="' + GREEN + '" stroke-width="3"/>' + head(x + 50, 82, 1.1, GREEN, 10, 6) : '');
    }).join('') +
    T(200, 34, 'đẩy lớp kế bên, rồi về chỗ cũ', 'push the next layer, then go back', { size: 17, weight: 800, fill: GREEN }) +
    arr(40, 172, 360, 172, GREEN, 5) + T(200, 204, 'dao động được chuyền đi xa', 'the vibration is handed on', LB), 232);

  /* passing layer by layer takes time */
  function arc(cx, cy, r, deg) { var a = deg * Math.PI / 180; return '<path d="M' + (cx + r * Math.cos(a)).toFixed(1) + ',' + (cy - r * Math.sin(a)).toFixed(1) + ' A' + r + ',' + r + ' 0 0 1 ' + (cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1) + '" fill="none" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="7 6"/>'; }
  var picTime = pic(speaker(14, 96, 6) + [40, 80, 120, 160, 200].map(function (r) { return arc(62, 96, r, 20); }).join('') + ear(340, 50) +
    '<circle cx="150" cy="190" r="16" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + ln(150, 190, 150, 180, INK, 3) + ln(150, 190, 158, 194, INK, 3) +
    T(176, 196, 'cần thời gian', 'it takes time', { size: 18, weight: 800, fill: INK, anchor: 'start' }), 230);

  /* the red particle stays; the vibration travels */
  var picStay = pic(T(200, 30, 'dao động đi tới tai', 'the vibration travels to the ear', { size: 17, weight: 800, fill: GREEN }) + arr(40, 64, 360, 64, GREEN, 5) +
    [100, 118, 136].map(function (y) { return range(30, 370, 20).map(function (x) { return '<circle cx="' + x + '" cy="' + y + '" r="5" fill="' + (x === 190 && y === 118 ? RED : '#93c5fd') + '"' + (x === 190 && y === 118 ? ' stroke="#7f1d1d" stroke-width="2"' : '') + '/>'; }).join(''); }).join('') +
    ln(190, 88, 190, 148, RED, 2, '4 4') + dbl(190, 162, 22, RED) +
    T(200, 194, 'hạt chỉ lắc tại chỗ', 'each particle only shakes in place', { size: 17, weight: 800, fill: RED }), 222);

  /* at the ear: the eardrum vibrates */
  var picEar = pic([0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<rect x="' + (20 + i * 26) + '" y="60" width="14" height="100" fill="' + BLUE + '" opacity="' + (i % 2 ? 0.25 : 0.7) + '"/>'; }).join('') +
    ln(226, 80, 300, 80, '#9a3412', 4) + ln(226, 140, 300, 140, '#9a3412', 4) +
    '<ellipse cx="304" cy="110" rx="7" ry="34" fill="#fbcfe8" stroke="#9d174d" stroke-width="3"/>' + dbl(304, 164, 18, RED) +
    T(116, 196, 'sóng âm', 'sound wave', { size: 17, weight: 800, fill: BLUE }) + T(304, 200, 'màng nhĩ', 'eardrum', { size: 17, weight: 800, fill: '#9d174d' }) +
    ln(314, 100, 338, 84, '#9d174d', 2.5, '5 4') + brainIcon(364, 70) + T(364, 124, 'não', 'brain', { size: 18, weight: 800, fill: '#9d174d' }), 230);
  function brainIcon(cx, cy) {
    return '<path d="M' + (cx - 22) + ',' + (cy + 4) + ' Q' + (cx - 26) + ',' + (cy - 16) + ' ' + (cx - 8) + ',' + (cy - 18) + ' Q' + cx + ',' + (cy - 28) + ' ' + (cx + 12) + ',' + (cy - 18) + ' Q' + (cx + 28) + ',' + (cy - 14) + ' ' + (cx + 22) + ',' + (cy + 4) +
      ' Q' + (cx + 16) + ',' + (cy + 18) + ' ' + cx + ',' + (cy + 12) + ' Q' + (cx - 18) + ',' + (cy + 20) + ' ' + (cx - 22) + ',' + (cy + 4) + ' Z" fill="#fbcfe8" stroke="#9d174d" stroke-width="2.5"/>';
  }

  /* amplitude: same frequency, bigger swing = louder */
  var picAmp = pic(T(20, 66, 'nhỏ', 'quiet', { size: 18, weight: 800, fill: INK, anchor: 'start' }) + wave(100, 380, 60, 12, 3) +
    T(20, 176, 'to', 'loud', { size: 18, weight: 800, fill: INK, anchor: 'start' }) + wave(100, 380, 170, 42, 3) +
    ln(123, 170, 123, 136, BLUE, 3) + head(123, 128, -Math.PI / 2, BLUE, 9, 6) + T(150, 240, 'biên độ', 'amplitude', { size: 17, weight: 800, fill: BLUE }), 272);
  /* frequency: vibrations in 1 second */
  var picFreq = pic(ln(100, 54, 380, 54, INK, 3) + ln(100, 46, 100, 62, INK, 3) + ln(380, 46, 380, 62, INK, 3) + T(240, 22, '1 giây', '1 second', { size: 18, weight: 800, fill: INK }) +
    T(20, 112, 'ít', 'few', { size: 18, weight: 800, fill: INK, anchor: 'start' }) + wave(100, 380, 106, 26, 2, GREEN) +
    T(20, 196, 'nhiều', 'many', { size: 18, weight: 800, fill: INK, anchor: 'start' }) + wave(100, 380, 190, 26, 6, RED) +
    T(200, 242, '500 Hz = 500 dao động/giây', '500 Hz = 500 cycles/sec', { size: 18, weight: 800, fill: PURPLE }), 272);
  /* pitch: big drum low, flute high */
  var picPitch = pic('<ellipse cx="100" cy="46" rx="44" ry="11" fill="#fde68a" stroke="#92400e" stroke-width="3"/><path d="M56,46 L56,84 Q100,100 144,84 L144,46" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>' +
    '<rect x="230" y="56" width="140" height="16" rx="8" fill="#a16207"/>' + [262, 288, 314, 340].map(function (x) { return '<circle cx="' + x + '" cy="64" r="4" fill="#422006"/>'; }).join('') +
    wave(20, 180, 140, 22, 1.5, GREEN) + wave(220, 380, 140, 22, 5, RED) +
    T(100, 194, 'trống cái: trầm', 'big drum: low', { size: 17, weight: 800, fill: GREEN }) + T(300, 194, 'sáo: bổng', 'flute: high', { size: 17, weight: 800, fill: RED }), 222);
  /* loud or quiet, high or low: they reach the ear together */
  var picTogether = pic(speaker(10, 58, 4) + wave(64, 310, 58, 26, 4, RED) + speaker(10, 160, 4) + wave(64, 310, 160, 12, 8, RED, 3) +
    ln(322, 14, 322, 206, GREEN, 3, '7 6') + ear(344, 8) + ear(344, 112) +
    T(200, 234, 'tới tai cùng lúc', 'reach the ear together', { size: 18, weight: 800, fill: GREEN }), 262);
  /* myth figure: high but quiet, low but loud */
  var picMyth = pic(T(100, 30, 'Tiếng muỗi', 'Mosquito', LB) + wave(20, 180, 100, 10, 7, RED) + T(100, 160, 'cao mà nhỏ', 'high but quiet', { size: 18, weight: 800, fill: RED }) +
    T(300, 30, 'Tiếng sấm', 'Thunder', LB) + wave(220, 380, 100, 40, 1.5, BLUE) + T(300, 160, 'trầm mà to', 'low but loud', { size: 18, weight: 800, fill: BLUE }), 190);
  /* decibels (rounded numbers) */
  function dbBar(y, label, db) {
    return T(130, y + 4, label[0], label[1], { size: 18, weight: 800, fill: INK, anchor: 'end' }) +
      '<rect x="140" y="' + (y - 14) + '" width="' + (db * 3) + '" height="26" rx="5" fill="' + (db > 70 ? RED : BLUE) + '"/>' +
      T(132 + db * 3, y + 6, db + ' dB', db + ' dB', { size: 18, weight: 800, fill: '#fff', anchor: 'end' });
  }
  var picDb = pic(dbBar(40, ['thì thầm', 'whisper'], 30) + dbBar(100, ['nói chuyện', 'talking'], 60) + dbBar(160, ['phố đông xe', 'busy street'], 80) +
    T(386, 22, 'số làm tròn', 'rounded', { size: 18, weight: 700, fill: MUTED, anchor: 'end' }) +
    T(200, 222, 'rất to, kéo dài: hại tai', 'very loud for long: harms hearing', { size: 18, weight: 800, fill: RED }), 250);
  /* what people hear */
  var picHearing = pic('<rect x="20" y="80" width="80" height="40" rx="6" fill="#cbd5e1"/><rect x="100" y="80" width="200" height="40" fill="#86efac"/><rect x="300" y="80" width="80" height="40" rx="6" fill="#cbd5e1"/>' +
    T(60, 50, 'hạ âm', 'infrasound', LI) + T(200, 50, 'tai người', 'human ear', { size: 18, weight: 800, fill: GREEN }) + T(340, 50, 'siêu âm', 'ultrasound', LI) +
    ln(100, 72, 100, 128, INK, 3) + ln(300, 72, 300, 128, INK, 3) +
    T(100, 150, '20 Hz', '20 Hz', { size: 18, weight: 800, fill: INK }) + T(300, 150, '20 000 Hz', '20,000 Hz', { size: 18, weight: 800, fill: INK }) +
    T(56, 200, 'voi', 'elephants', LI) + T(350, 200, 'dơi', 'bats', LI) + T(200, 200, 'không vẽ theo tỉ lệ', 'not to scale', { size: 18, weight: 700, fill: MUTED }), 226);
  /* media: bars to scale (5000 m/s = 240 px) */
  function mBar(y, label, w, val, fill, inside) {
    return T(20, y + 4, label[0], label[1], { size: 17, weight: 800, fill: INK, anchor: 'start' }) +
      (w ? '<rect x="130" y="' + (y - 13) + '" width="' + w + '" height="24" rx="5" fill="' + fill + '"/>' : '') +
      T(inside ? 130 + w - 8 : 138 + w, y + 6, val[0], val[1], { size: 18, weight: 800, fill: inside ? '#fff' : INK, anchor: inside ? 'end' : 'start' });
  }
  var picMedium = pic(mBar(36, ['thép', 'steel'], 240, ['hơn 5 000 m/s', 'over 5,000 m/s'], '#475569', true) + mBar(90, ['nước', 'water'], 72, ['≈ 1 500 m/s', '≈ 1,500 m/s'], '#0ea5e9') +
    mBar(144, ['không khí', 'air'], 16, ['≈ 340 m/s', '≈ 340 m/s'], '#93c5fd') +
    mBar(198, ['chân không', 'vacuum'], 0, ['✗ không truyền', '✗ does not carry it'], '', false), 230);

  /* ---------- Added 07/12/2026 (idea only from OpenSciEd 8.2 Sound Waves, CC BY-NC 4.0; words and pictures our own) ---------- */
  var DIAG = { size: 18, weight: 800, fill: MUTED, anchor: 'end' };
  function earAt(x, y, k) { return '<g transform="translate(' + x + ',' + y + ') scale(' + k + ')">' + ear(0, 0) + '</g>'; }
  /** Arc of a wave front centred (cx, cy), radius r, facing right, half-angle `deg` (degrees). */
  function front(cx, cy, r, deg, color, w, dash, op) {
    var a = deg * Math.PI / 180, x = (cx + r * Math.cos(a)).toFixed(1), dy = r * Math.sin(a);
    return '<path d="M' + x + ',' + (cy - dy).toFixed(1) + ' A' + r + ',' + r + ' 0 0 1 ' + x + ',' + (cy + dy).toFixed(1) + '" fill="none" stroke="' + color + '" stroke-width="' + w + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + (op ? ' opacity="' + op + '"' : '') + ' stroke-linecap="round"/>';
  }
  /** Half-angle that keeps a front of radius r inside a band of half-height h (max `cap` degrees). */
  function fitDeg(r, h, cap) { return Math.min(cap, Math.asin(Math.min(1, h / r)) * 180 / Math.PI); }
  function candle(x, base, flame) {   // body x-8..x+8 from `base` down 28 px; `flame` = path of the flame
    return '<rect x="' + (x - 8) + '" y="' + base + '" width="16" height="28" rx="3" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>' + ln(x, base, x, base - 4, INK, 2) + flame;
  }
  function flameAt(x, y, lean, style) {   // flame from wick top (x, y); lean > 0 bends to the right
    return '<path d="M' + (x - 6) + ',' + y + ' Q' + (x - 6 + lean * 0.4) + ',' + (y - 14) + ' ' + (x + lean) + ',' + (y - 24) + ' Q' + (x + 6 + lean * 0.4) + ',' + (y - 10) + ' ' + (x + 6) + ',' + y + ' Z" ' + style + '/>';
  }
  /** Dots of air with compressions and rarefactions along x0..x1 (columns of 3, like picPush). */
  function bands(x0, x1, cy, cycles, strength) {
    var xs = [], n = Math.round((x1 - x0) / 11);
    for (var i = 0; i <= n; i++) { var u = i / n; xs.push(+(x0 + (x1 - x0) * u - strength * Math.sin(2 * Math.PI * cycles * u)).toFixed(1)); }
    return airCols(xs, cy);
  }
  /* why: two models of how sound travels, tested by a candle in front of a speaker playing a loud low note */
  var picModels = pic(
    '<rect x="6" y="8" width="388" height="134" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>' +
    T(18, 34, 'Mô hình A: gió thổi đi', 'Model A: air blows across', { size: 18, weight: 800, fill: RED, anchor: 'start' }) + T(386, 34, 'Minh hoạ', 'Diagram', DIAG) +
    speaker(14, 104, 0) + arr(74, 78, 318, 78, RED, 4) + arr(74, 96, 318, 96, RED, 4) +
    candle(200, 112, flameAt(200, 112, 30, 'fill="#f97316" stroke="#c2410c" stroke-width="1.5"')) + earAt(330, 66, 0.62) +
    '<rect x="6" y="152" width="388" height="138" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>' +
    T(18, 178, 'Mô hình B: rung tại chỗ', 'Model B: vibrates in place', { size: 18, weight: 800, fill: GREEN, anchor: 'start' }) +
    speaker(14, 252, 6) + bands(72, 168, 252, 2, 9) + bands(238, 316, 252, 1.6, 8) + dbl(116, 282, 18, ORANGE) +
    candle(200, 258, flameAt(200, 258, -14, 'fill="none" stroke="#f97316" stroke-width="2" stroke-dasharray="4 3" opacity="0.7"') +
      flameAt(200, 258, 14, 'fill="none" stroke="#f97316" stroke-width="2" stroke-dasharray="4 3" opacity="0.7"') + flameAt(200, 258, 0, 'fill="#f97316" stroke="#c2410c" stroke-width="1.5"')) +
    dbl(200, 222, 22, ORANGE) + earAt(334, 220, 0.62), 298);

  /* apply: a foot stamps on the bank, the vibration goes through the soil, then the pond water, to the fish */
  function fish(x, y, dir, tilt) {   // dir 1 = facing right
    return '<g transform="translate(' + x + ',' + y + ') rotate(' + tilt + ') scale(' + dir + ',1)"><path d="M-16,0 L-28,-9 L-28,9 Z" fill="#f59e0b"/><ellipse cx="0" cy="0" rx="17" ry="9" fill="#fbbf24" stroke="#b45309" stroke-width="2"/><circle cx="9" cy="-2" r="2.2" fill="' + INK + '"/></g>';
  }
  var picFish = pic(
    '<polygon points="164,112 392,112 392,206 228,206" fill="#bae6fd"/>' + ln(164, 112, 392, 112, '#0284c7', 3) +
    '<polygon points="8,92 150,92 228,206 392,206 392,232 8,232" fill="#a16207"/>' +
    '<rect x="64" y="34" width="22" height="42" rx="6" fill="#475569"/><ellipse cx="84" cy="83" rx="24" ry="9" fill="#334155"/>' +
    '<path d="M44,88 q-8,-8 -4,-18 M112,88 q8,-8 4,-18" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-linecap="round"/>' +
    [32, 56, 80].map(function (r) { return '<path d="M' + (76 + r * Math.cos(25 * Math.PI / 180)).toFixed(1) + ',' + (92 + r * Math.sin(25 * Math.PI / 180)).toFixed(1) +
      ' A' + r + ',' + r + ' 0 0 1 ' + (76 + r * Math.cos(145 * Math.PI / 180)).toFixed(1) + ',' + (92 + r * Math.sin(145 * Math.PI / 180)).toFixed(1) + '" fill="none" stroke="' + RED + '" stroke-width="3" stroke-dasharray="6 5"/>'; }).join('') +
    [30, 60, 90, 120].map(function (r) { return front(178, 160, r, fitDeg(r, 40, 60), BLUE, 3); }).join('') +
    fish(300, 136, 1, -18) + fish(318, 184, 1, 16) +
    '<rect x="14" y="170" width="150" height="56" rx="10" fill="#fef3c7" stroke="#78350f" stroke-width="2"/>' +
    T(89, 192, 'Đất (rắn)', 'Soil (solid)', { size: 18, weight: 800, fill: '#78350f' }) +
    T(286, 68, 'Nước ao (lỏng)', 'Pond water (liquid)', { size: 18, weight: 800, fill: '#0369a1' }) + T(386, 26, 'Minh hoạ', 'Diagram', DIAG), 240);

  /* practice: two pebbles tapped together, heard through air and then underwater (same distance) */
  function pebbles(x, cy) {
    return '<ellipse cx="' + (x - 12) + '" cy="' + cy + '" rx="14" ry="10" fill="#94a3b8" stroke="#475569" stroke-width="2"/><ellipse cx="' + (x + 13) + '" cy="' + cy + '" rx="12" ry="9" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>' +
      ln(x, cy - 14, x, cy - 22, ORANGE, 2.5) + ln(x - 8, cy - 13, x - 13, cy - 20, ORANGE, 2.5) + ln(x + 8, cy - 13, x + 13, cy - 20, ORANGE, 2.5);
  }
  var picPool = pic(
    '<rect x="6" y="8" width="388" height="134" rx="12" fill="#f0f9ff" stroke="#94a3b8" stroke-width="2"/>' +
    T(18, 34, 'Trong không khí: nhỏ hơn', 'In air: quieter', { size: 18, weight: 800, fill: INK, anchor: 'start' }) + T(386, 34, 'Minh hoạ', 'Diagram', DIAG) +
    pebbles(56, 104) + [44, 88, 132, 176, 220].map(function (r, i) { return front(80, 104, r, fitDeg(r, 30, 40), '#7dd3fc', 2.5, '6 6', (1 - i * 0.16).toFixed(2)); }).join('') + earAt(334, 70, 0.62) +
    '<rect x="6" y="152" width="388" height="138" rx="12" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>' +
    T(18, 178, 'Dưới nước: to, rõ hơn', 'Underwater: louder, clearer', { size: 18, weight: 800, fill: '#0c4a6e', anchor: 'start' }) +
    [[300, 170], [316, 186], [290, 194]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="none" stroke="#fff" stroke-width="2"/>'; }).join('') +
    pebbles(56, 250) + [44, 88, 132, 176, 220].map(function (r) { return front(80, 250, r, fitDeg(r, 30, 40), ORANGE, 4.5); }).join('') + earAt(334, 216, 0.62), 298);

  /* Summary map: sound wave and five key branches (400 x 690) */
  var figMap2 = (function () {
    function row(y, icon, vi, en, stroke, cx) {
      return '<rect x="12" y="' + y + '" width="376" height="96" rx="14" fill="#fff" stroke="' + stroke + '" stroke-width="2.5"/>' +
        icon + T(cx || 252, y + 40, vi, en, { size: 18, weight: 800, fill: INK });
    }
    var s = '<svg viewBox="0 0 400 690" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="690" rx="16" fill="#f8fafc"/>';
    s += '<rect x="12" y="10" width="376" height="68" rx="14" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
      T(200, 38, 'SÓNG ÂM', 'SOUND WAVE', { size: 22, weight: 800, fill: '#1e3a8a' });
    s += row(88, '<rect x="24" y="114" width="6" height="44" fill="#92400e"/><rect x="108" y="114" width="6" height="44" fill="#92400e"/><path d="M30,136 Q69,112 108,136 Q69,160 30,136 Z" fill="#fecaca" stroke="' + RED + '" stroke-width="2"/>' + ln(30, 136, 108, 136, INK, 2),
      'Nguồn âm dao động', 'Sources vibrate', '#b45309');
    s += row(194, arr(26, 224, 114, 224, GREEN, 4) + range(30, 110, 16).map(function (x) { return '<circle cx="' + x + '" cy="252" r="5" fill="' + (x === 62 ? RED : '#93c5fd') + '"/>'; }).join('') + dbl(62, 272, 16, RED),
      'Hạt chỉ lắc tại chỗ', 'Particles shake', BLUE);
    s += row(300, '<rect x="26" y="318" width="88" height="12" rx="3" fill="#475569"/><rect x="26" y="338" width="36" height="12" rx="3" fill="#0ea5e9"/><rect x="26" y="358" width="12" height="12" rx="3" fill="#93c5fd"/>',
      'Rắn > lỏng > khí', 'Solid > liquid > gas', MUTED, 250);
    s += row(406, wave(24, 114, 454, 7, 2) + wave(24, 114, 454, 24, 2, BLUE),
      'Biên độ lớn: to (dB)', 'Bigger swing: louder (dB)', BLUE);
    s += row(512, wave(24, 84, 560, 18, 1.5, GREEN) + wave(24, 84, 560, 18, 4, RED, 3),
      'Tần số lớn: cao (Hz)', 'Faster vibration: higher (Hz)', RED, 234);
    s += '<rect x="12" y="618" width="376" height="62" rx="14" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>' +
      T(200, 644, 'Âm to KHÔNG đi nhanh hơn', 'Loud is NOT faster', { size: 18, weight: 800, fill: '#991b1b' });
    return s + '</svg>';
  })();

  function q(vi, en) { return { vi: vi, en: en }; }

  // Each trace spans 10 ms.
  function drawTrial(mode) {
    var cycles = mode === 1 ? 4 : 2;
    var amplitude = mode === 2 ? 36 : 18;
    var points = [];
    for (var x = 0; x <= 240; x++) {
      points.push(x + ',' + (42 - amplitude * Math.sin(2 * Math.PI * cycles * x / 240)).toFixed(2));
    }
    return KL.explorations.picture(240, 84, q(cycles + ' dao động trong 10 ms.', cycles + ' cycles in 10 ms.'), [
      KL.svg.el('path', { d: 'M0 42H240M0 24H240M0 60H240', stroke: '#94b0ae', 'stroke-dasharray': '4 4' }),
      KL.svg.el('polyline', { points: points.join(' '), stroke: mode ? '#995509' : '#087660', 'stroke-width': 3, fill: 'none' })
    ]);
  }

  KL.registerLesson({
    id: 'p7-sound',
    exploration: {
      base: q('Âm ban đầu có tần số 200 Hz. Mỗi hình biểu diễn 10 ms, cùng thang đo biên độ.',
        'The starting tone is 200 Hz. Each graph shows 10 ms on the same amplitude scale.'),
      draw: drawTrial, start: 0, first: 1,
      predict: q('Tăng tần số lên 400 Hz, giữ biên độ. Độ cao thay đổi thế nào?',
        'Raise the frequency to 400 Hz at the same amplitude. What happens to pitch?'),
      guesses: [q('Cao hơn', 'Higher'), q('Thấp hơn', 'Lower')], correct: 0,
      control: q('So với âm ban đầu, chỉ đổi một yếu tố.', 'Change just one property of the starting tone.'),
      choices: [q('Gấp đôi tần số', 'Double frequency'), q('Gấp đôi biên độ', 'Double amplitude')], values: [1, 2],
      explain: function (mode) {
        return mode === 1 ? [
          q('400 Hz · 4 dao động trong 10 ms.', '400 Hz · 4 cycles in 10 ms.'),
          q('Cùng biên độ, tần số lớn hơn nên âm cao hơn.', 'The amplitude is unchanged. Higher frequency means higher pitch.')
        ] : [
          q('200 Hz · Vẫn có 2 dao động trong 10 ms.', '200 Hz · Still 2 cycles in 10 ms.'),
          q('Cùng tần số, biên độ sóng âm tại tai lớn hơn nên âm to hơn.', 'At the same frequency, a larger sound wave amplitude at the ear means a louder sound.')
        ];
      },
      transfer: q('Hai âm có cùng biên độ. Âm nào cao hơn?', 'Two tones have equal amplitude. Which has the higher pitch?'),
      answers: ['300 Hz', '600 Hz'], solution: 1,
      hint: q('So sánh số dao động mỗi giây.', 'Compare the cycles per second.'),
      proof: q('600 Hz có nhiều dao động mỗi giây hơn.', '600 Hz has more cycles per second.')
    },
    version: 6,
    minutes: 35,
    summary: { vi: 'Âm thanh không phải không khí bay từ loa tới tai. Vậy thứ gì đang bay? Và vì sao ngoài vũ trụ lại im phăng phắc?', en: 'Sound is not air flying from the speaker to your ear. So what does travel? And why is outer space completely silent?' },

    terms: [
      { vi: 'nguồn âm', en: 'sound source' },
      { vi: 'dao động', en: 'vibration', note: { vi: 'chuyển động qua lại quanh một vị trí', en: 'moving back and forth about one position' } },
      { vi: 'sóng âm', en: 'sound wave' },
      { vi: 'môi trường truyền âm', en: 'medium (that carries sound)' },
      { vi: 'chân không', en: 'vacuum' },
      { vi: 'biên độ dao động', en: 'amplitude' },
      { vi: 'tần số', en: 'frequency', note: { vi: 'số dao động trong 1 giây, đơn vị hertz (Hz)', en: 'vibrations per second, unit hertz (Hz)' } },
      { vi: 'độ to của âm', en: 'loudness', note: { vi: 'thường đo bằng đêxiben (dB)', en: 'often measured in decibels (dB)' } },
      { vi: 'độ cao của âm (trầm, bổng)', en: 'pitch (low, high)' },
      { vi: 'hạ âm, siêu âm', en: 'infrasound, ultrasound' },
      { vi: 'dao động kí', en: 'oscilloscope' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-11-30',
        title: { vi: 'Nguồn âm và sự truyền âm', en: 'Sound sources and sound propagation' },
        url: 'https://www.youtube.com/watch?v=M_7DNs88shE' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Độ to và độ cao của âm', en: 'Loudness and pitch' },
        url: 'https://www.youtube.com/watch?v=aC51_o1_eio' },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-30',
        title: { vi: 'Sóng âm', en: 'Sound waves' },
        url: 'https://www.youtube.com/watch?v=9u1PjsBfrmg' },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Thí nghiệm chuông điện trong bình hút chân không', en: 'Experiment: an electric bell in a jar as the air is pumped out' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('thí nghiệm chuông trong bình chân không âm không truyền') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Trong phim, một con tàu vũ trụ nổ tung với một tiếng "ẦM" rung cả rạp. Ngoài đời, giả sử có một vụ nổ thật trong không gian, cách tàu của con vài kilômét. Giữa hai nơi chỉ có chân không, tức là không có không khí, không có gì cả.', en: 'In films, a spaceship explodes with a "BOOM" that shakes the cinema. In real life, imagine a real explosion in space a few kilometres from your ship. Between the two there is only vacuum: no air, nothing at all.' },
        figure: { svg: figSpace,
          alt: { vi: 'Một vụ nổ trong vũ trụ và một con tàu cách xa, ở giữa là chân không.', en: 'An explosion in space and a ship far away, with vacuum in between.' } },
        prompt: { vi: 'Con ngồi trong tàu. Con có nghe thấy tiếng nổ không?', en: 'You sit inside the ship. Do you hear the explosion?' },
        options: [
          { text: { vi: 'Có, nghe rất to, vì vụ nổ rất mạnh.', en: 'Yes, very loud, because the explosion is so powerful.' } },
          { text: { vi: 'Có, nhưng nghe muộn hơn một chút vì ở xa.', en: 'Yes, but a little later because it is far away.' } },
          { text: { vi: 'Không. Con chỉ thấy chớp sáng mà không nghe gì.', en: 'No. You only see a flash and hear nothing.' } }
        ],
        answer: 2,
        reveal: { vi: 'Con không nghe gì cả. Âm thanh là dao động mà các hạt của môi trường chuyền cho nhau, còn chân không thì không có hạt nào để chuyền. Ánh sáng thì đi được qua chân không, nên con vẫn thấy chớp sáng. (Chỉ khi mảnh vỡ bay tới đập vào vỏ tàu thì dao động mới truyền qua vỏ tàu tới tai con.)', en: 'You hear nothing at all. Sound is a vibration passed from particle to particle of a medium; a vacuum has no particles to pass it on. Light does cross a vacuum, so you still see the flash. (Only if debris flies over and hits the hull does a vibration travel through the hull to your ear.)' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Đây là một cái loa và các hàng **hạt không khí** ở trước loa. Hình này đã làm chậm hàng trăm lần và phóng to dao động lên để con nhìn thấy. Con hãy theo dõi **hạt đỏ** và vạch đứt đánh dấu chỗ cũ của nó.', en: 'Here is a loudspeaker and rows of **air particles** in front of it. The picture is slowed down hundreds of times and the swings are enlarged so you can see them. Keep an eye on the **red particle** and the dashed mark at its home.' },
        widget: 'p7-sound/air-row',
        tasks: [
          { id: 'reach', auto: true, text: { vi: 'Bấm "Cho loa rung" rồi chờ tới khi tai nghe thấy. Âm có tới tai ngay lập tức không?', en: 'Press "Start the speaker". Wait until the ear hears it. Does the sound arrive instantly?' } },
          { id: 'stay', auto: true, text: { vi: 'Nhìn hạt đỏ dao động vài lần. Nó có bay tới tai không, hay chỉ lắc quanh vạch đứt?', en: 'Watch the red particle vibrate a few times. Does it fly to the ear, or only shake around its dashed mark?' } },
          { id: 'loud', auto: true, text: { vi: 'Đổi **biên độ** (nhỏ, vừa, lớn) rồi chờ cho thay đổi đó tới tai. Đồ thị của hạt đỏ thay đổi thế nào? Âm có tới tai nhanh hơn không?', en: 'Change the **amplitude** (small, medium, large) and wait for the change to reach the ear. What changes on the red particle\'s graph? Does the sound arrive sooner?' } },
          { id: 'pitch', auto: true, text: { vi: 'Đổi **tần số** rồi chờ cho thay đổi đó tới tai. Đồ thị dày lên hay thưa ra? Âm trầm đi hay bổng lên?', en: 'Change the **frequency** and wait for the change to reach the ear. Does the graph get more crowded or more spread out? Is the sound lower or higher?' } },
          { id: 'vacuum', auto: true, text: { vi: 'Khi loa đang rung, con bấm "Hút hết không khí". Màng loa còn rung không, và tai còn nghe không?', en: 'While the speaker is vibrating, press "Pump out all the air". Is the membrane still vibrating? Can the ear still hear?' } }
        ],
        phet: {
          sim: 'sound-waves', locale: 'vi',
          title: { vi: 'Sóng âm', en: 'Sound Waves' },
          task: { vi: 'Đầu tiên con chọn màn có một loa, rồi đổi tần số và biên độ để xem sóng thay đổi. Sau đó tìm màn có chiếc hộp mà con rút được không khí ra. Cho loa phát rồi rút dần không khí. Sóng và độ to thay đổi thế nào?', en: 'First pick the screen with one speaker: change the frequency and amplitude and watch the waves. Then find the screen with a box you can remove air from: let the speaker play and slowly take the air out. How do the waves and the loudness change?' }
        }
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'chain', title: { vi: 'Âm từ đâu ra, và đi tới tai bằng cách nào?', en: 'Where does sound come from, and how does it reach the ear?' }, items: [
            { svg: picSources,
              alt: { vi: 'Đặt nhẹ ngón tay lên cổ họng rồi nói "aaa": cổ họng rung. Ba nguồn âm: cổ họng khi nói, mặt trống vừa gõ, dây đàn vừa gảy. Cả ba đều đang rung.', en: 'Rest your fingers on your throat and say "aaa": it buzzes. Three sound sources: a throat while talking, a drum just hit, a string just plucked. All three are vibrating.' },
              text: { vi: 'Vật phát ra âm gọi là **nguồn âm**. Mọi nguồn âm đều đang **dao động** (chuyển động qua lại quanh một vị trí).', en: 'An object that makes sound is a **sound source**. Every sound source is **vibrating** (moving back and forth about one position).' } },
            { svg: picPush,
              alt: { vi: 'Trên: màng loa phồng ra, các hạt không khí sát màng dồn sát nhau (vùng nén). Dưới: màng loa lùi vào, các hạt sát màng thưa ra (vùng dãn).', en: 'Top: the membrane bulges out and the air particles next to it crowd together (compression). Bottom: the membrane moves back and those particles spread out (rarefaction).' },
              text: { vi: 'Màng loa đẩy ra: lớp không khí sát nó bị ép dồn lại (**vùng nén**). Màng lùi vào: lớp đó giãn ra (**vùng dãn**).', en: 'The membrane pushes out: the air layer next to it is squeezed together (a **compression**). It moves back: that layer spreads out (a **rarefaction**).' } },
            { svg: picPass,
              alt: { vi: 'Một hàng lớp không khí: mỗi lớp đẩy lớp kế bên rồi lắc về chỗ cũ. Mũi tên xanh lá: dao động được chuyền dần đi xa, như cái huých truyền dọc hàng người xếp hàng.', en: 'A row of air layers: each one pushes the next and swings back to its place. Green arrow: the vibration is handed on further and further, like a nudge passing down a queue.' },
              text: { vi: 'Lớp bị ép đẩy lớp kế bên rồi về chỗ cũ. Dao động cứ thế được chuyền đi, như cái huých dọc hàng người.', en: 'The squeezed layer pushes the next one, then goes back. So the vibration is handed on, like a nudge down a queue.' } },
            { svg: picTime,
              alt: { vi: 'Các vòng sóng lan từ loa tới tai, kèm một đồng hồ: âm cần thời gian mới tới tai.', en: 'Wave rings spread from the speaker to the ear, with a clock: the sound needs time to get there.' },
              text: { vi: 'Chuyền qua từng lớp nên âm cần **thời gian** để tới tai. Trong thí nghiệm, tai chỉ nghe thấy sau một lúc.', en: 'Passed layer by layer, sound needs **time** to reach the ear. In the lab, the ear heard it only after a while.' } },
            { svg: picStay,
              alt: { vi: 'Ba hàng hạt không khí. Mũi tên xanh lá: dao động (mang theo năng lượng) đi tới tai. Hạt đỏ chỉ lắc qua lại quanh vạch đứt của nó, không rời đi.', en: 'Three rows of air particles. Green arrow: the vibration (carrying energy) travels to the ear. The red particle only shakes back and forth about its dashed mark and never leaves.' },
              text: { vi: 'Dao động lan qua môi trường gọi là **sóng âm**. Thứ tới tai là dao động; hạt chỉ lắc tại chỗ, như hạt đỏ.', en: 'A vibration spreading through a medium is a **sound wave**. What reaches the ear is the vibration; each particle only shakes in place, like the red one.' } },
            { svg: picEar,
              alt: { vi: 'Sóng âm đi vào ống tai, làm màng nhĩ rung qua lại theo đúng nhịp của nguồn âm; tín hiệu đi tới não.', en: 'The sound wave goes into the ear canal and makes the eardrum shake back and forth to the same rhythm as the source; the signal goes to the brain.' },
              text: { vi: 'Tới tai, không khí làm **màng nhĩ** dao động theo nhịp nguồn âm. Tai và não biến dao động thành cảm giác nghe.', en: 'At the ear, the air makes the **eardrum** vibrate to the same rhythm as the source. The ear and brain turn that into hearing.' } }
          ] },
          { type: 'figure', svg: figWave,
            alt: { vi: 'Trên: các hàng hạt không khí trước loa có chỗ dồn sát (vùng nén) và chỗ thưa (vùng dãn); mũi tên xanh lá cho thấy dao động truyền đi, mũi tên đỏ hai chiều cho thấy mỗi lớp chỉ lắc tại chỗ. Dưới: đồ thị dao động hình sin, ghi chú đây chỉ là cách biểu diễn.', en: 'Top: rows of air particles in front of a speaker with crowded spots (compressions) and sparse spots (rarefactions); a green arrow shows the vibration travelling, a two-way red arrow shows each layer only shaking in place. Bottom: a wavy vibration graph, labelled as only a way of showing it.' },
            caption: { vi: 'Trong không khí, các hạt dao động dọc theo đúng hướng sóng truyền (sóng dọc). Đường lượn sóng chỉ là đồ thị. Hình "hàng hạt" là **mô hình** đơn giản. Phân tử thật nhỏ hơn nhiều và luôn chạy lung tung. Hình chỉ vẽ phần **lắc thêm** do âm, phóng to lên. Khi nói chuyện, phần lắc này nhỏ hơn bề dày sợi tóc rất nhiều.', en: 'In air the particles vibrate along the same direction the wave travels (a longitudinal wave). The wavy line is only a graph. The "rows of particles" picture is a simple **model**. Real molecules are far smaller and always darting around. It only draws the **extra shaking** caused by sound, enlarged. For normal talking, this shaking is far smaller than the width of a hair.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Loa thổi không khí bay tới tai."** Không đúng. Nếu vậy, nghe nhạc cả buổi thì phải có gió thổi mãi từ loa ra. Hạt đỏ chỉ lắc quanh vạch đứt, không rời đi.', en: '**"The speaker blows air over to your ear."** Not true. If it did, an evening of music would mean a steady wind from the speaker. The red particle only shakes about its dashed mark and never leaves.' } },
          { type: 'check', question: { id: 'p7-snd-c-revise-model', type: 'mcq',
            prompt: { vi: 'Đặt ngọn nến trước loa đang phát âm trầm rất to: ngọn lửa chỉ lay qua lại tại chỗ, không bị thổi nghiêng hẳn sang một bên. Bằng chứng này loại mô hình nào?', en: 'Place a candle before a speaker playing a loud, low sound: the flame only wobbles back and forth and is not blown steadily aside. Which model does this rule out?' },
            figure: { svg: picModels,
              alt: { vi: 'Hình minh hoạ hai mô hình: mô hình A vẽ luồng gió thổi nghiêng ngọn nến; mô hình B vẽ vùng nén dãn, các lớp khí dao động tại chỗ làm ngọn nến lay qua lại.', en: 'Diagram comparing two models: Model A shows wind blowing a candle flame aside; Model B shows compressions and rarefactions making the flame wobble in place.' } },
            options: [
              { text: { vi: 'Loại mô hình A: không khí không bay thành luồng gió từ loa tới tai', en: 'Rules out Model A: air does not blow as a wind from speaker to ear' }, correct: true, feedback: { vi: 'Nếu không khí bay thành luồng gió thì ngọn nến phải nghiêng hẳn sang phải. Lửa lay qua lại khớp mô hình B: các lớp khí dao động tại chỗ.', en: 'A steady wind would tilt the flame one way. Wobbling back and forth matches Model B: air layers vibrate in place.' } },
              { text: { vi: 'Loại mô hình B: các lớp không khí không hề dao động khi loa phát', en: 'Rules out Model B: air layers do not vibrate when the speaker plays' }, feedback: { vi: 'Ngọn lửa lay qua lại chính là bằng chứng lớp không khí trước loa đang dao động qua lại tại chỗ, ủng hộ mô hình B.', en: 'The flame wobbling back and forth is direct evidence that air layers vibrate in place, supporting Model B.' } },
              { text: { vi: 'Loại cả hai mô hình: âm thanh truyền đi không cần không khí', en: 'Rules out both models: sound travels without needing any air' }, feedback: { vi: 'Nếu không cần không khí thì ngọn nến trước loa sẽ đứng im hoàn toàn. Hơn nữa thí nghiệm hút chân không đã cho thấy âm cần môi trường.', en: 'Without air moving, the flame would not wobble. Also, the vacuum experiment proved sound needs a medium.' } }
            ],
            explain: { vi: 'Ngọn nến chỉ lay qua lại chứng tỏ không khí dao động tại chỗ và chuyền dao động (mô hình B), chứ không thổi thành gió đi xa (mô hình A).', en: 'The wobbling flame shows air vibrates in place and passes the vibration on (Model B), rather than blowing as a wind (Model A).' } } },
          { type: 'check', question: { id: 'c-travel', type: 'mcq',
            prompt: { vi: 'Khi con nghe tiếng cô giáo giảng bài, thứ gì đã đi từ miệng cô tới tai con?', en: 'When you hear your teacher speaking, what has travelled from her mouth to your ear?' },
            options: [
              { text: { vi: 'Dao động truyền qua từng lớp không khí tới tai', en: 'A vibration passed layer by layer through the air' }, correct: true, feedback: { vi: 'Mỗi lớp không khí chỉ lắc tại chỗ và chuyền dao động cho lớp bên cạnh, cho tới màng nhĩ của con.', en: 'Each layer of air only shakes in place and passes the vibration to the next one, all the way to your eardrum.' } },
              { text: { vi: 'Luồng không khí từ miệng cô thổi thẳng tới tai', en: 'The air from her mouth blown straight to your ear' }, feedback: { vi: 'Hơi thở của cô chỉ đi được vài chục xăngtimét rồi tan ra, vậy mà con ngồi cuối lớp vẫn nghe rõ. Giống hạt đỏ, không khí không bay đi mà chỉ dao động.', en: 'Her breath only goes a few tens of centimetres before it spreads out, yet you hear her clearly from the back of the room. Like the red particle: the air does not fly over, it only vibrates.' } },
              { text: { vi: 'Không có gì đi qua vì tai tự nghe được âm thanh', en: 'Nothing travels because the ear hears on its own' }, feedback: { vi: 'Nếu không có gì truyền tới thì trong chân không ta cũng nghe được. Nhưng thí nghiệm hút không khí cho thấy không có môi trường thì tai im lặng.', en: 'If nothing had to travel, we could hear in a vacuum too. The pump-out experiment showed: with no medium, the ear is silent.' } }
            ],
            explain: { vi: 'Sóng âm truyền dao động và năng lượng, không chở vật chất đi theo.', en: 'A sound wave carries vibration and energy, not the material itself.' } } },
          { type: 'chain', title: { vi: 'To hay nhỏ, trầm hay bổng do đâu?', en: 'What makes a sound loud or quiet, low or high?' }, items: [
            { svg: picAmp,
              alt: { vi: 'Hai đồ thị cùng số dao động. Trên: biên độ nhỏ, âm nhỏ. Dưới: biên độ lớn (độ lệch lớn nhất khỏi đường giữa), âm to. Trong thí nghiệm, tăng biên độ thì hạt đỏ lắc rộng hơn.', en: 'Two graphs with the same number of vibrations. Top: small amplitude, quiet sound. Bottom: large amplitude (the biggest shift from the middle line), loud sound. In the lab, a bigger amplitude made the red particle swing wider.' },
              text: { vi: '**Biên độ** là độ lệch lớn nhất khỏi vị trí cân bằng. Màng loa lắc càng xa, biên độ càng lớn, âm càng **to**.', en: '**Amplitude** is the biggest shift away from the rest position. The further the membrane swings, the bigger the amplitude and the **louder** the sound.' } },
            { svg: picFreq,
              alt: { vi: 'Hai đồ thị trong cùng 1 giây: trên ít dao động, dưới nhiều dao động. Trong thí nghiệm, tăng tần số thì hạt đỏ lắc nhanh hơn, đồ thị dày hơn. 500 Hz là 500 dao động mỗi giây.', en: 'Two graphs over the same 1 second: few vibrations on top, many below. In the lab, a higher frequency made the red particle shake faster and the graph more crowded. 500 Hz means 500 vibrations per second.' },
              text: { vi: '**Tần số** là số dao động trong 1 giây, đơn vị **hertz (Hz)**. 500 Hz là 500 dao động mỗi giây.', en: '**Frequency** is the number of vibrations in 1 second, in **hertz (Hz)**. 500 Hz means 500 vibrations every second.' } },
            { svg: picPitch,
              alt: { vi: 'Trống cái: ít dao động mỗi giây, âm trầm. Ống sáo: nhiều dao động mỗi giây, âm bổng.', en: 'Big drum: few vibrations per second, a low sound. Flute: many vibrations per second, a high sound.' },
              text: { vi: 'Tần số càng lớn, âm càng **cao (bổng)**: tiếng sáo, tiếng chim. Tần số càng nhỏ, âm càng **thấp (trầm)**: tiếng trống cái.', en: 'The higher the frequency, the **higher** the pitch: a flute, a bird. The lower the frequency, the **lower** the pitch: a big drum.' } },
            { svg: picTogether,
              alt: { vi: 'Hai loa: một phát âm to, một phát âm nhỏ và bổng hơn. Hai sóng đi được cùng một quãng và tới tai cùng lúc.', en: 'Two speakers: one makes a loud sound, the other a quieter, higher one. Both waves cover the same distance and reach the ear together.' },
              text: { vi: 'Đổi biên độ hay tần số, âm vẫn tới tai sau cùng một thời gian. Tốc độ của âm do **môi trường** quyết định.', en: 'Change the amplitude or the frequency: the sound still takes the same time to arrive. The speed of sound is set by the **medium**.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Âm cao là âm to."** Không phải. Đời thường hay nói "vặn nhạc cao lên" khi muốn to hơn, nhưng trong khoa học, *cao* là tần số, còn *to* là biên độ.', en: '**"A high sound is a loud sound."** No. People say "turn it up" for louder, but in science *high* is about frequency and *loud* is about amplitude.' } },
          { type: 'figure', svg: picMyth,
            alt: { vi: 'Tiếng muỗi vo ve: nhiều dao động, biên độ nhỏ, nên cao mà nhỏ. Tiếng sấm rền: ít dao động, biên độ lớn, nên trầm mà to.', en: 'A mosquito\'s whine: many vibrations, small amplitude, so high but quiet. A rumble of thunder: few vibrations, large amplitude, so low but loud.' } },
          { type: 'figure', svg: picDb,
            alt: { vi: 'Ba thanh, số làm tròn: thì thầm khoảng 30 dB, nói chuyện khoảng 60 dB, đường phố đông xe khoảng 80 dB. Cùng tần số, cùng điều kiện nghe, dB lớn hơn thì âm to hơn. Âm rất to, kéo dài có thể làm hỏng tai vĩnh viễn.', en: 'Three bars, rounded numbers: a whisper about 30 dB, conversation about 60 dB, a busy street about 80 dB. At the same frequency and listening conditions, more dB means louder. Very loud sound for a long time can damage hearing for good.' },
            caption: { vi: 'Mức cường độ âm đo bằng **đêxiben (dB)**: dB lớn hơn thì âm to hơn. Đứng càng xa nguồn âm, nghe càng nhỏ, vì dao động bị dàn ra.', en: 'Sound intensity level is measured in **decibels (dB)**: more dB means louder. The further you are from the source, the quieter it sounds, because the vibration spreads out.' } },
          { type: 'figure', svg: figMedia,
            alt: { vi: 'Biểu đồ thanh: chân không không truyền âm; không khí khoảng 340 m/s; nước khoảng 1 500 m/s; thép hơn 5 000 m/s.', en: 'Bar chart: a vacuum does not carry sound; air about 340 m/s; water about 1,500 m/s; steel over 5,000 m/s.' },
            caption: { vi: 'Âm truyền được trong chất rắn, lỏng, khí, và nói chung nhanh nhất trong chất rắn.', en: 'Sound travels through solids, liquids and gases; in general fastest in solids.' } },
          { type: 'callout', kind: 'model', text: { vi: '"Rắn nhanh hơn lỏng, lỏng nhanh hơn khí" thường đúng, nhưng không tuyệt đối: cao su mềm, nút bần truyền âm chậm hơn nước. Tốc độ tuỳ chất cứng và nặng tới đâu. Trời nóng, âm trong không khí nhanh hơn chút.', en: '"Solids faster than liquids, liquids faster than gases" usually holds, but not always: soft rubber and cork carry sound more slowly than water. Speed depends on how stiff and how heavy the material is. In hot weather, sound in air is a little faster.' } },
          { type: 'check', question: { id: 'c-loud-speed', type: 'mcq',
            prompt: { vi: 'Bạn Minh hét to còn bạn Lan nói nhỏ, cùng một lúc, và cả hai đứng cách con 34 m. Âm của ai tới tai con trước?', en: 'Minh shouts while Lan speaks softly, at the same moment, both 34 m from you. Whose sound reaches you first?' },
            options: [
              { text: { vi: 'Âm của cả hai bạn tới tai con cùng lúc', en: 'Both sounds reach your ear at the same time' }, correct: true, feedback: { vi: 'Cả hai cùng đi trong không khí nên cùng tốc độ, khoảng 340 m/s, và đều tới sau khoảng 0,1 giây. Tiếng hét chỉ có biên độ lớn hơn.', en: 'Both travel through air, so at the same speed, about 340 m/s: both arrive after about 0.1 s. The shout just has a bigger amplitude.' } },
              { text: { vi: 'Tiếng hét của Minh tới trước vì mạnh hơn', en: 'Minh\'s shout arrives first since it is louder' }, feedback: { vi: 'Trong thí nghiệm, đổi biên độ không làm âm tới tai sớm hơn. "Mạnh" làm âm to hơn, không làm nó nhanh hơn.', en: 'In the lab, changing the amplitude did not make the sound arrive sooner. "Stronger" makes it louder, not faster.' } },
              { text: { vi: 'Tiếng của Lan tới trước vì nhỏ và nhẹ hơn', en: 'Lan\'s voice arrives first since it is lighter' }, feedback: { vi: 'Âm không phải vật bay đi nên không có chuyện "nhẹ hơn". Tốc độ của âm do môi trường quyết định, và ở đây cả hai cùng là không khí.', en: 'Sound is not an object that flies, so "lighter" does not apply. Its speed is set by the medium, and here both are in air.' } }
            ],
            explain: { vi: 'Cùng một môi trường thì âm to hay nhỏ, trầm hay bổng đều đi với cùng tốc độ.', en: 'In the same medium, loud or quiet, low or high, sounds all travel at the same speed.' } } },
          { type: 'figure', svg: picHearing,
            alt: { vi: 'Thang tần số (không theo tỉ lệ): dưới 20 Hz là hạ âm, voi dùng được; từ 20 Hz đến 20 000 Hz tai người nghe được; trên 20 000 Hz là siêu âm, dơi dùng được.', en: 'A frequency scale (not to scale): below 20 Hz is infrasound, which elephants use; 20 Hz to 20,000 Hz is what people hear; above 20,000 Hz is ultrasound, which bats use.' },
            caption: { vi: 'Dưới 20 Hz là **hạ âm** (voi "nói chuyện" từ xa). Trên 20 000 Hz là **siêu âm** (dơi định hướng, bác sĩ dùng khám bệnh).', en: 'Below 20 Hz is **infrasound** (elephants use it to "talk" far away). Above 20,000 Hz is **ultrasound** (bats use it to find their way, doctors use it for scans).' } },
          { type: 'callout', kind: 'real', text: { vi: 'Tai người nghe khoảng **20 Hz đến 20 000 Hz**; lớn tuổi nghe âm rất cao kém đi. Gặp vật cản, âm có thể bị hắt lại thành **tiếng vang**: con sẽ học ở bài phản xạ âm.', en: 'People hear about **20 Hz to 20,000 Hz**; with age, very high sounds get harder to hear. When sound meets an obstacle, it can bounce back as an **echo**: you will meet this in the lesson on reflection of sound.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        conceptMap: {
          type: 'compare',
          title: { vi: 'Âm cao hơn có nhất thiết to hơn?', en: 'Is a higher sound always louder?' },
          nodes: [
            { via: { vi: 'Giữ nguyên biên độ', en: 'Keep amplitude constant' },
              title: { vi: 'Tần số tăng → âm cao hơn', en: 'Higher frequency → higher pitch' },
              svg: '<svg viewBox="0 0 220 112">' + wave(6, 214, 27, 18, 2, '#536578') + wave(6, 214, 85, 18, 4, '#047857') + '</svg>',
              body: { vi: 'Trong cùng thời gian, đường dưới có 4 dao động thay vì 2. Độ lệch lớn nhất vẫn như cũ.',
                en: 'In the same time the lower trace shows 4 cycles instead of 2. The maximum displacement stays the same.' },
              skill: 'p7-sound-pitch' },
            { via: { vi: 'Giữ nguyên tần số', en: 'Keep frequency constant' },
              title: { vi: 'Biên độ tăng → âm to hơn', en: 'Greater amplitude → louder sound' },
              svg: '<svg viewBox="0 0 220 112">' + wave(6, 214, 27, 10, 2, '#536578') + wave(6, 214, 85, 22, 2, '#b45309') + '</svg>',
              body: { vi: 'Cả hai đều có 2 dao động trong cùng thời gian. Đường dưới vươn xa trục giữa hơn.',
                en: 'Both show 2 cycles in the same time. The lower trace extends farther from the centre line.' },
              skill: 'p7-sound-pitch' }
          ]
        },
        figure: { svg: figMap2,
          alt: { vi: 'Bản đồ hình: ở giữa là sóng âm. Năm nhánh: nguồn âm dao động; hạt chỉ lắc tại chỗ, dao động mới đi tới tai; rắn nhanh hơn lỏng, lỏng nhanh hơn khí, chân không không truyền âm; biên độ lớn thì âm to (đo bằng dB); tần số lớn thì âm cao (đo bằng Hz).', en: 'Picture map: a sound wave in the middle. Five branches: sources vibrate; particles only shake in place, the vibration is what travels; solids faster than liquids, liquids faster than gases, no sound in a vacuum; bigger amplitude means louder (measured in dB); higher frequency means higher pitch (measured in Hz).' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picSources,
            alt: { vi: 'Cổ họng, mặt trống, dây đàn đều đang dao động khi phát ra âm.', en: 'A throat, a drumhead and a string are all vibrating while they make sound.' },
            text: { vi: 'Mọi nguồn âm đều đang dao động.', en: 'Every sound source is vibrating.' } },
          { svg: picStay,
            alt: { vi: 'Dao động đi tới tai; hạt đỏ chỉ lắc tại chỗ, không bay tới tai.', en: 'The vibration travels to the ear; the red particle only shakes in place and does not fly to the ear.' },
            text: { vi: 'Sóng âm: dao động lan qua môi trường; hạt chỉ lắc tại chỗ.', en: 'A sound wave is a vibration spreading through a medium; particles only shake in place.' } },
          { svg: picMedium,
            alt: { vi: 'Thanh tốc độ âm theo tỉ lệ: thép hơn 5 000 m/s, nước khoảng 1 500 m/s, không khí khoảng 340 m/s; chân không không truyền âm. Nói chung rắn nhanh nhất.', en: 'Speed-of-sound bars to scale: steel over 5,000 m/s, water about 1,500 m/s, air about 340 m/s; a vacuum carries no sound. Usually fastest in solids.' },
            text: { vi: 'Rắn, lỏng, khí truyền âm; chân không thì không. Không khí ≈ 340 m/s.', en: 'Solids, liquids and gases carry sound; a vacuum does not. Air: about 340 m/s.' } },
          { svg: picAmp,
            alt: { vi: 'Cùng số dao động: biên độ nhỏ thì âm nhỏ, biên độ lớn thì âm to.', en: 'Same number of vibrations: small amplitude is quiet, large amplitude is loud.' },
            text: { vi: 'Biên độ càng lớn, âm càng to. Mức cường độ âm đo bằng dB.', en: 'The bigger the amplitude, the louder the sound. Sound level is measured in dB.' } },
          { svg: picHearing,
            alt: { vi: 'Tần số (số dao động mỗi giây, Hz) càng lớn thì âm càng cao. Tai người nghe khoảng 20 Hz đến 20 000 Hz; dưới là hạ âm, trên là siêu âm.', en: 'The higher the frequency (vibrations per second, Hz), the higher the pitch. People hear about 20 Hz to 20,000 Hz; below is infrasound, above is ultrasound.' },
            text: { vi: 'Tần số càng lớn, âm càng cao. Người nghe khoảng 20–20 000 Hz.', en: 'The higher the frequency, the higher the pitch. People hear about 20 to 20,000 Hz.' } }
        ],
        links: [
          { lesson: 'p7-speed', note: { vi: 'Biết tốc độ của âm và quãng đường, con tính được thời gian âm đi: tốc độ = quãng đường : thời gian.', en: 'Knowing the speed of sound and the distance, you can work out the travel time: speed = distance / time.' } },
          { lesson: 'p7-reflection', note: { vi: 'Âm và ánh sáng đều có thể dội lại khi gặp vật cản. Nhưng ánh sáng đi được qua chân không, còn âm thì không.', en: 'Sound and light can both bounce off obstacles; but light crosses a vacuum and sound does not.' } }
        ]
      },
      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-wind', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Hoa giải thích: "Loa phát nhạc là vì nó đẩy không khí bay thẳng tới tai mình." Cách giải thích này sai ở đâu?', en: 'Hoa explains: "A speaker plays music by pushing air straight over to my ear." What is wrong with this?' },
            options: [
              { text: { vi: 'Không khí không bay tới tai, mỗi lớp chỉ lắc tại chỗ rồi chuyền dao động đi', en: 'The air does not fly to the ear; each layer just shakes in place and passes it on' }, correct: true, feedback: { vi: 'Giống hạt đỏ, không khí lắc quanh vạch đứt mãi mà không rời đi, trong khi tai vẫn nghe thấy.', en: 'Just like the red particle: it kept shaking around its dashed mark without leaving, while the ear still heard the sound.' } },
              { text: { vi: 'Không sai: âm thanh thực chất là một luồng gió nhỏ từ loa thổi tới tai mình', en: 'Nothing is wrong: sound is really a small stream of wind from the speaker to your ear' }, feedback: { vi: 'Gió là không khí chảy theo một hướng. Nếu âm là gió thì mở nhạc lâu sẽ có gió thổi đều từ loa ra, và gió ngược chiều sẽ làm ta không nghe được gì. Thực tế không như vậy.', en: 'Wind is air flowing one way. If sound were wind, long music would mean a steady breeze from the speaker, and a headwind would stop you hearing anything. That is not what happens.' } },
              { text: { vi: 'Sai vì loa không hề tác động gì lên không khí, mà chỉ phát ra tiếng riêng của nó', en: 'Wrong because the speaker does nothing to the air, it just makes a sound of its own' }, feedback: { vi: 'Loa có tác động lên không khí, vì màng loa dao động, ép và giãn lớp không khí sát nó. Chỉ là không khí không bị đẩy bay đi.', en: 'The speaker does act on the air: its membrane vibrates, squeezing and stretching the layer next to it. It just does not blow that air away.' } }
            ],
            explain: { vi: 'Sóng âm là dao động được chuyền qua môi trường. Vật chất của môi trường ở lại, còn dao động và năng lượng đi tiếp.', en: 'A sound wave is a vibration handed through a medium. The material stays; the vibration and energy move on.' } },

          { id: 'p-louder-faster', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Ở sân trường, con đứng cách loa phát thanh 170 m. Coi tốc độ âm trong không khí khoảng 340 m/s. Nếu thầy vặn loa to gấp đôi thì âm tới tai con sớm hơn hay muộn hơn so với lúc trước?', en: 'In the schoolyard you stand 170 m from the loudspeaker. Take the speed of sound in air as about 340 m/s. If the teacher turns it up to twice as loud, does the sound reach you sooner or later than before?' },
            options: [
              { text: { vi: 'Vẫn mất khoảng nửa giây như cũ, chỉ to hơn thôi', en: 'Still about half a second, as before; it is only louder' }, correct: true, feedback: { vi: '170 m chia cho khoảng 340 m/s là khoảng 0,5 giây, dù to hay nhỏ. Tăng âm lượng chỉ làm biên độ lớn hơn.', en: '170 m divided by about 340 m/s is about 0.5 s, loud or quiet. Turning it up only makes the amplitude bigger.' } },
              { text: { vi: 'Sớm hơn, vì âm to có nhiều năng lượng nên đi nhanh hơn', en: 'Sooner, because a loud sound has more energy so it goes faster' }, feedback: { vi: 'Âm to mang nhiều năng lượng hơn thật, nhưng năng lượng đó làm các lớp không khí lắc mạnh hơn chứ không chuyền nhau nhanh hơn. Trong thí nghiệm, đổi biên độ không làm âm tới tai sớm hơn.', en: 'A loud sound does carry more energy, but it makes the air layers swing harder, not pass the vibration on faster. In the lab, changing the amplitude did not make the sound arrive sooner.' } },
              { text: { vi: 'Muộn hơn, vì âm to nặng hơn', en: 'Later, because a loud sound is heavier' }, feedback: { vi: 'Âm không phải vật có cân nặng. Thứ truyền đi là dao động, và tốc độ của nó do không khí quyết định.', en: 'Sound is not an object with weight. What travels is a vibration, and the air sets its speed.' } }
            ],
            explain: { vi: 'Tốc độ âm phụ thuộc vào môi trường, không phụ thuộc vào âm to hay nhỏ, trầm hay bổng.', en: 'The speed of sound depends on the medium, not on whether the sound is loud or quiet, low or high.' } },

          { id: 'p-graphs', type: 'mcq', kind: 'explain',
            figure: { svg: figTwo, alt: { vi: 'Hai đồ thị dao động cùng thang đo: A biên độ nhỏ, rất nhiều dao động; B biên độ lớn, ít dao động.', en: 'Two vibration graphs on the same scale: A has a small amplitude and many vibrations; B has a large amplitude and few vibrations.' } },
            prompt: { vi: 'Hai đồ thị dao động của hai âm, vẽ cùng thang đo và cùng khoảng thời gian. Nhận xét nào đúng?', en: 'Vibration graphs of two sounds, same scale and same stretch of time. Which statement is right?' },
            options: [
              { text: { vi: 'A bổng hơn nhưng nhỏ hơn, còn B trầm hơn nhưng to hơn', en: 'A is higher-pitched but quieter; B is lower-pitched but louder' }, correct: true, feedback: { vi: 'A có nhiều dao động hơn trong cùng thời gian, nên tần số lớn, âm bổng. B lệch xa hơn, nên biên độ lớn, âm to.', en: 'A has more vibrations in the same time: higher frequency, higher pitch. B swings further: bigger amplitude, louder.' } },
              { text: { vi: 'B bổng hơn, vì đồ thị B vẽ lệch cao hơn đồ thị A trên hình', en: 'B is higher-pitched, because graph B swings higher than graph A' }, feedback: { vi: 'Con đang nhầm "cao" của hình vẽ với "cao" của âm. Đồ thị lệch xa hơn nghĩa là biên độ lớn, tức âm to hơn, không phải bổng hơn.', en: 'This mixes up "high" on the drawing with high pitch. A graph that swings further means a bigger amplitude, so a louder sound, not a higher one.' } },
              { text: { vi: 'A to hơn, vì A có nhiều đỉnh hơn trong cùng khoảng thời gian', en: 'A is louder, because it has more peaks in the same time span' }, feedback: { vi: 'Số đỉnh trong cùng thời gian cho biết tần số (độ cao), không cho biết độ to. Độ to xem ở chỗ đồ thị lệch xa tới đâu.', en: 'The number of peaks in the same time gives the frequency (pitch), not the loudness. For loudness, look at how far the graph swings.' } }
            ],
            explain: { vi: 'Khi đọc đồ thị dao động, lệch xa hay gần cho biết to hay nhỏ, còn dày hay thưa cho biết bổng hay trầm. (Ở đây ta chỉ xét độ to theo biên độ.)', en: 'Reading a vibration graph: how far it swings tells loud or quiet; how crowded it is tells high or low. (Here we judge loudness by amplitude only.)' } },

          { id: 'p-sort', type: 'classify', kind: 'real-world',
            prompt: { vi: 'Mỗi việc sau chủ yếu làm thay đổi độ to hay độ cao của âm?', en: 'Does each action mainly change the loudness or the pitch of the sound?' },
            buckets: [ { id: 'loud', label: { vi: 'Đổi độ to (biên độ)', en: 'Changes loudness (amplitude)' } }, { id: 'pitch', label: { vi: 'Đổi độ cao (tần số)', en: 'Changes pitch (frequency)' } } ],
            items: [
              { text: { vi: 'Gảy cùng một dây đàn mạnh tay hơn', en: 'Plucking the same string harder' }, bucket: 'loud', feedback: { vi: 'Gảy mạnh làm dây lệch xa hơn, nên biên độ lớn và âm to hơn. Nốt nhạc vẫn thế.', en: 'Plucking harder makes the string swing further: bigger amplitude, louder. The note stays the same.' } },
              { text: { vi: 'Lên dây đàn căng hơn', en: 'Tightening a guitar string' }, bucket: 'pitch', feedback: { vi: 'Dây căng hơn dao động nhanh hơn, nên tần số lớn hơn, âm bổng hơn.', en: 'A tighter string vibrates faster: higher frequency, higher pitch.' } },
              { text: { vi: 'Vặn núm âm lượng của tivi', en: 'Turning the TV volume knob' }, bucket: 'loud', feedback: { vi: 'Núm âm lượng làm màng loa lắc rộng hay hẹp, tức là đổi biên độ, còn giọng người trên tivi không trầm đi hay bổng lên.', en: 'The volume knob makes the speaker swing wider or narrower: amplitude changes, voices do not get lower or higher.' } },
              { text: { vi: 'Bấm phím đàn piano xa hơn về bên phải', en: 'Pressing a piano key further to the right' }, bucket: 'pitch', feedback: { vi: 'Phím bên phải ứng với dây ngắn, mảnh hơn, dao động nhanh hơn, nên tần số lớn, âm bổng.', en: 'Keys to the right use shorter, thinner strings that vibrate faster: higher frequency, higher pitch.' } },
              { text: { vi: 'Đổ thêm nước vào chai thuỷ tinh rồi gõ vào thân chai', en: 'Adding water to a glass bottle and tapping its side' }, bucket: 'pitch', feedback: { vi: 'Nhiều nước hơn thì chai (cùng nước) dao động chậm hơn, nên tiếng gõ trầm hơn. (Thổi ngang miệng chai thì ngược lại, vì nước nhiều thì cột khí ngắn và âm bổng hơn.)', en: 'More water makes the bottle (with its water) vibrate more slowly, so the tap sounds lower. (Blowing across the mouth is the opposite: more water, shorter air column, higher note.)' } },
              { text: { vi: 'Đứng xa loa hơn', en: 'Standing further from the speaker' }, bucket: 'loud', feedback: { vi: 'Đứng xa thì dao động bị dàn ra và yếu dần, nên con nghe nhỏ hơn. Bài hát không bị trầm đi.', en: 'Further away, the vibration spreads out and weakens, so it sounds quieter. The song does not get lower.' } }
            ],
            explain: { vi: 'Mạnh hay nhẹ (biên độ) quyết định độ to; nhanh hay chậm (tần số) quyết định độ cao.', en: 'How big the vibration is (amplitude) sets the loudness; how fast it is (frequency) sets the pitch.' } },

          { id: 'p-bell', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Một chuông điện đang reo trong bình thuỷ tinh kín. Người ta dùng bơm hút dần không khí ra. Con sẽ nghe và thấy gì?', en: 'An electric bell rings inside a sealed glass jar. The air is slowly pumped out. What will you hear and see?' },
            options: [
              { text: { vi: 'Tiếng chuông nhỏ dần gần như mất, dù búa vẫn gõ liên tục', en: 'The ringing fades almost to silence, though the hammer still strikes' }, correct: true, feedback: { vi: 'Chuông vẫn dao động, nhưng không khí loãng dần nên dao động truyền ra yếu dần. Chút âm còn lại có thể theo dây treo và đế chuông truyền ra. Ánh sáng vẫn đi qua được nên con vẫn thấy búa gõ.', en: 'The bell still vibrates, but the thinning air passes on less and less of it; the little sound left can travel out through the suspension thread and the bell\'s base. Light still gets through, so you still see the hammer.' } },
              { text: { vi: 'Tiếng chuông to như cũ, vì thuỷ tinh truyền âm tốt', en: 'The ringing stays just as loud, because glass carries sound well' }, feedback: { vi: 'Thuỷ tinh truyền âm thật, nhưng dao động phải đi từ chuông qua không khí trong bình rồi mới tới thuỷ tinh. Hút không khí là cắt mất đoạn đường đó.', en: 'Glass does carry sound, but the vibration must first go from the bell through the air in the jar to reach the glass. Pumping out the air cuts that link.' } },
              { text: { vi: 'Chuông ngừng gõ hẳn, vì không có không khí nên không chạy', en: 'The bell stops striking altogether, because it cannot work without air' }, feedback: { vi: 'Chuông điện chạy bằng điện, không cần không khí. Trong thí nghiệm, màng loa vẫn rung khi đã hút hết không khí, còn tai thì không nghe được.', en: 'An electric bell runs on electricity, not air. In the lab the membrane kept vibrating after the air was gone; only the ear heard nothing.' } }
            ],
            explain: { vi: 'Âm cần môi trường (rắn, lỏng hoặc khí) để truyền. Âm không truyền được qua chân không.', en: 'Sound needs a medium (solid, liquid or gas) to travel. A vacuum cannot carry sound.' } },

          { id: 'p-freq', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một dây đàn thực hiện 1 980 dao động trong 3 giây. Tần số của nó là bao nhiêu hertz?', en: 'A guitar string makes 1,980 vibrations in 3 seconds. What is its frequency in hertz?' },
            answer: 660, tolerance: 0, unit: { vi: 'Hz', en: 'Hz' },
            commonErrors: [
              { value: 1980, feedback: { vi: '1 980 là số dao động trong 3 giây. Tần số là số dao động trong **một** giây.', en: '1,980 is the count over 3 seconds. Frequency asks for the count in ONE second.' } },
              { value: 5940, feedback: { vi: 'Con đã nhân với 3. Trong 1 giây, dây chỉ thực hiện một phần ba số dao động đó.', en: 'You multiplied by 3. In 1 second the string makes only a third of those vibrations.' } }
            ],
            wrongFeedback: { vi: 'Tần số là số dao động trong 1 giây. Trong 3 giây có 1 980 dao động, vậy 1 giây có bao nhiêu?', en: 'Frequency is vibrations per second. 1,980 vibrations in 3 seconds: how many in 1 second?' },
            explain: { vi: '1 980 : 3 = 660 dao động mỗi giây, tức là 660 Hz.', en: '1,980 / 3 = 660 vibrations per second, that is 660 Hz.' } },

          { id: 'p-media', type: 'order', kind: 'explain',
            prompt: { vi: 'Con hãy sắp xếp theo tốc độ truyền âm, từ **chậm nhất** đến **nhanh nhất**.', en: 'Put these in order of the speed of sound, from SLOWEST to FASTEST:' },
            items: [
              { text: { vi: 'Không khí', en: 'Air' } },
              { text: { vi: 'Nước', en: 'Water' } },
              { text: { vi: 'Thép', en: 'Steel' } }
            ],
            wrongFeedback: { vi: 'Con nhớ lại biểu đồ thanh: chất khí chậm nhất, chất lỏng nhanh hơn, chất rắn cứng như thép nhanh nhất.', en: 'Remember the bar chart: gas is slowest, liquid faster, a stiff solid like steel fastest.' },
            explain: { vi: 'Không khí khoảng 340 m/s, nước khoảng 1 500 m/s, thép hơn 5 000 m/s.', en: 'Air about 340 m/s, water about 1,500 m/s, steel over 5,000 m/s.' } },
          { id: 'p7-snd-whatif-water', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Ở bể bơi, bạn gõ hai viên sỏi vào nhau khi con ở trên mặt nước, rồi gõ lại khi cả hai cùng lặn dưới nước. Con nghe thấy khác gì?', en: 'At a pool, a friend taps two pebbles together while you are above water, then again while you both dive underwater. How does the sound differ?' },
            figure: { svg: picPool,
              alt: { vi: 'Hình minh hoạ gõ hai viên sỏi: khung trên trong không khí sóng mờ tới tai; khung dưới trong nước bể bơi sóng đậm, tiếng nghe to và rõ hơn.', en: 'Diagram of tapping two pebbles: top panel in air shows faint waves to the ear; bottom panel underwater shows strong waves, sounding louder and clearer.' } },
            options: [
              { text: { vi: 'Dưới nước nghe tiếng gõ rõ và to hơn hẳn so với trên mặt nước', en: 'Underwater the tapping sounds clearly louder and sharper than above water' }, correct: true, feedback: { vi: 'Nước truyền dao động âm tốt hơn không khí nên khi lặn dưới nước, tai nhận được tiếng gõ sỏi rõ và to hơn.', en: 'Water carries sound vibrations better than air, so underwater your ears hear the pebble tap much louder and clearer.' } },
              { text: { vi: 'Dưới nước hoàn toàn không nghe thấy gì vì nước chặn hết sóng âm', en: 'Underwater you hear nothing at all because water blocks all sound waves' }, feedback: { vi: 'Nước không chặn sóng âm; chất lỏng cũng là môi trường truyền âm rất tốt. Con nghĩ lại xem tiếng gõ ra sao.', en: 'Water does not block sound waves; liquids transmit sound very well. Think again about how the knocking sounds.' } },
              { text: { vi: 'Nghe nhỏ hơn hẳn vì nước đặc làm tiếng gõ bị cản yếu đi', en: 'It sounds much quieter because dense water dampens and weakens the tap' }, feedback: { vi: 'Các hạt nước ở gần nhau hơn hạt không khí nên truyền dao động hiệu quả hơn; con so sánh lại độ rõ hai trường hợp.', en: 'Water particles are closer together than air particles, so they pass vibrations on more effectively; compare both cases again.' } }
            ],
            explain: { vi: 'Đổi môi trường từ không khí sang nước (chất lỏng) giúp dao động âm truyền tới tai tốt hơn, nên tiếng gõ sỏi nghe to và rõ hơn hẳn.', en: 'Switching the medium from air to liquid water carries sound vibrations to your ears better, making the pebble tap much louder and clearer.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Âm thanh có mặt ở khắp nơi quanh con, từ tiếng sấm, tai nghe cho tới cái bàn học. Con hãy dùng những gì vừa hiểu để giải thích chúng.', en: 'Sound is all around you: thunder, earphones, your desk. Use what you just understood to explain them.' },
        questions: [
          { id: 'a-thunder', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Con thấy tia chớp, đếm được 3 giây thì nghe tiếng sấm. Ánh sáng tới gần như ngay lập tức. Chỗ tia chớp cách con khoảng bao nhiêu mét? (Âm trong không khí đi khoảng 340 m/s.)', en: 'You see lightning and count 3 seconds before you hear the thunder. The light arrives almost instantly. About how many metres away is the lightning? (Sound travels about 340 m/s in air.)' },
            answer: 1020, tolerance: 30, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 340, feedback: { vi: '340 m là quãng đường âm đi trong 1 giây. Tiếng sấm đã đi 3 giây.', en: '340 m is how far sound goes in 1 second. The thunder travelled for 3 seconds.' } },
              { value: 113, feedback: { vi: 'Con đã chia. Âm đi càng lâu thì càng xa, nên phải nhân. Mỗi giây âm đi 340 m, và con nhân với 3 giây.', en: 'You divided. The longer sound travels, the further it goes, so multiply: 340 m each second, for 3 seconds.' } }
            ],
            wrongFeedback: { vi: 'Mỗi giây âm đi khoảng 340 m. Sau 3 giây nó đi được bao xa?', en: 'Each second sound covers about 340 m. How far after 3 seconds?' },
            explain: { vi: '340 m/s × 3 s ≈ 1 020 m, khoảng 1 km. Mẹo nhanh là cứ 3 giây thì tương ứng khoảng 1 km.', en: '340 m/s × 3 s ≈ 1,020 m, about 1 km. Quick rule: every 3 seconds is roughly 1 km.' } },

          { id: 'a-desk', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Con áp tai xuống một đầu bàn học, bạn gõ thật nhẹ bằng đầu bút vào đầu bàn bên kia. Con nghe tiếng gõ rõ hơn hẳn so với khi ngẩng đầu lên. Vì sao?', en: 'You press your ear to one end of your desk while a friend taps very gently with a pen at the other end. You hear it far more clearly than with your head raised. Why?' },
            options: [
              { text: { vi: 'Dao động truyền qua gỗ tốt hơn và ít toả ra hơn qua không khí', en: 'Vibrations travel through wood better and spread out less than in air' }, correct: true, feedback: { vi: 'Gỗ là môi trường truyền âm tốt. Dao động đi dọc theo mặt bàn tới thẳng tai con thay vì toả ra khắp phòng.', en: 'Wood carries sound well. The vibration runs along the desk straight to your ear instead of spreading round the room.' } },
              { text: { vi: 'Gỗ tự khuếch đại âm to lên, dù âm vẫn đi qua không khí tới tai', en: 'Wood amplifies the sound louder, though it still reaches you by air' }, feedback: { vi: 'Gỗ không tự làm âm to lên. Thứ thay đổi là đường đi của dao động: qua gỗ thay vì qua không khí.', en: 'Wood does not make the sound louder by itself. What changes is the path of the vibration: through wood instead of through air.' } },
              { text: { vi: 'Chất rắn không truyền âm nên bàn gỗ chặn bớt tiếng ồn xung quanh', en: 'Solids do not carry sound, so the wooden desk blocks room noise out' }, feedback: { vi: 'Ngược lại, chất rắn truyền âm, thường còn nhanh hơn không khí. Chính vì gỗ truyền âm nên con mới nghe rõ tiếng gõ.', en: 'The opposite: solids do carry sound, usually faster than air. It is because wood carries sound that you hear the tap so clearly.' } }
            ],
            explain: { vi: 'Âm truyền được qua chất rắn, lỏng, khí. Ở chất rắn như gỗ, kim loại, âm thường đi nhanh hơn và ít yếu đi hơn.', en: 'Sound travels through solids, liquids and gases. In solids such as wood and metal it is usually faster and weakens less.' } },

          { id: 'p7-snd-a-fish', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Khi có người bước mạnh hoặc dậm chân trên bờ đất, đàn cá đang bơi dưới ao giật mình chạy tản ra. Dao động âm đã truyền qua những môi trường nào tới cá?', en: 'When someone stamps hard on the earthen bank, fish in the pond dart away. Which media did the sound vibration travel through to reach the fish?' },
            figure: { svg: picFish,
              alt: { vi: 'Hình minh hoạ bàn chân dậm trên bờ đất, sóng âm lan qua đất (rắn) rồi sang nước ao (lỏng) tới đàn cá dưới nước.', en: 'Diagram showing a foot stamping on a soil bank, with sound waves travelling through soil (solid) into pond water (liquid) to the fish.' } },
            options: [
              { text: { vi: 'Qua đất (chất rắn) rồi truyền tiếp sang nước ao (chất lỏng)', en: 'Through the soil (solid) and then into the pond water (liquid)' }, correct: true, feedback: { vi: 'Tiếng dậm chân làm bờ đất dao động, dao động truyền từ đất sang nước ao rồi tới cơ quan cảm nhận của cá.', en: 'The stamp vibrates the soil, and that vibration passes into the pond water and reaches the fish.' } },
              { text: { vi: 'Chỉ truyền qua không khí, vì âm thanh không đi được trong nước', en: 'Only through air, because sound cannot travel in water' }, feedback: { vi: 'Nước là chất lỏng truyền âm rất tốt, nhanh khoảng 1 500 m/s, nhanh gấp hơn 4 lần trong không khí.', en: 'Water carries sound very well, at about 1,500 m/s, over four times faster than in air.' } },
              { text: { vi: 'Truyền thẳng qua chân không nằm giữa bờ đất và đáy ao', en: 'Straight through a vacuum between the bank and the pond bottom' }, feedback: { vi: 'Giữa bờ đất và nước ao không có chân không, và chân không cũng không hề truyền được sóng âm.', en: 'There is no vacuum between bank and water, and a vacuum cannot carry sound waves anyway.' } }
            ],
            explain: { vi: 'Sóng âm truyền qua chất rắn (bờ đất) rồi chuyền tiếp sang chất lỏng (nước ao) nên cá dưới nước vẫn cảm nhận được tiếng bước chân.', en: 'Sound travels through the solid bank and passes into the liquid water, so fish underwater detect the footsteps.' } },
          { id: 'a-ears', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Bạn của con thích đeo tai nghe vặn thật to suốt nhiều giờ. Lời khuyên nào đúng nhất về mặt khoa học?', en: 'Your friend likes wearing earphones turned up very loud for hours. Which advice is most scientifically right?' },
            options: [
              { text: { vi: 'Nên vặn nhỏ lại và nghỉ giữa chừng vì âm quá to lâu ngày hại tai', en: 'Turn it down and take breaks since loud sound over time harms ears' }, correct: true, feedback: { vi: 'Biên độ lớn đẩy màng nhĩ và các tế bào cảm nhận âm trong tai rất mạnh. Các tế bào này hỏng thì không mọc lại.', en: 'A big amplitude pushes the eardrum and the sound-sensing cells inside the ear very hard. Once those cells are damaged they do not grow back.' } },
              { text: { vi: 'Không sao vì ngủ một đêm là tai tự hồi phục hoàn toàn', en: 'It is fine since the ear fully recovers after every night of sleep' }, feedback: { vi: 'Tai mệt thì có thể phục hồi, nhưng các tế bào cảm nhận âm trong tai khi đã hỏng thì không mọc lại, và nghe quá to nhiều lần sẽ cộng dồn. Âm là dao động mang năng lượng, đủ lớn thì làm vỡ cả kính.', en: 'A tired ear can recover, but sound-sensing cells that are damaged do not grow back, and many loud sessions add up. Sound is a vibration carrying energy; enough of it can even break glass.' } },
              { text: { vi: 'Chỉ cần nghe nhạc trầm thì an toàn vì âm trầm không làm hại tai', en: 'Just pick lower-pitched songs since low sounds never harm hearing' }, feedback: { vi: 'Đây là nhầm độ cao với độ to. Thứ làm hại tai là âm quá to (biên độ lớn) kéo dài, dù trầm hay bổng.', en: 'This confuses pitch with loudness. What harms hearing is sound that is too loud (big amplitude) for too long, low or high.' } }
            ],
            explain: { vi: 'Độ to (biên độ) và thời gian nghe quyết định nguy cơ hại tai. Vì vậy con hãy vặn nhỏ và cho tai nghỉ.', en: 'Loudness (amplitude) and listening time decide the risk to hearing. Turn it down and let your ears rest.' } },

          { id: 'a-whistle', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Có loại còi huấn luyện chó phát âm khoảng 25 000 Hz. Thổi còi thì chó vểnh tai chạy tới, còn người đứng cạnh không nghe thấy gì. Giải thích nào đúng?', en: 'Some dog-training whistles make a sound of about 25,000 Hz: blow one and the dog pricks up its ears and runs over, while the person next to it hears nothing. Which explanation is right?' },
            options: [
              { text: { vi: 'Còi phát siêu âm, trên 20 000 Hz, nên tai người không nghe được còn tai chó thì nghe được', en: 'The whistle makes ultrasound, above 20,000 Hz: human ears cannot hear it but dog ears can' }, correct: true, feedback: { vi: 'Mỗi loài nghe được một khoảng tần số riêng. Chó nghe được những âm bổng hơn mức cao nhất mà người nghe được.', en: 'Each animal hears its own range of frequencies. Dogs hear sounds higher than the highest a person can.' } },
              { text: { vi: 'Còi phát âm rất nhỏ nên người không nghe thấy, chỉ tai thính như tai chó mới nghe được', en: 'The whistle is very quiet so people cannot hear it; only sharp ears like a dog\'s can' }, feedback: { vi: 'Nếu chỉ là âm nhỏ thì người ghé sát tai vào còi sẽ nghe thấy. Người không nghe được vì tần số nằm ngoài khoảng tai người cảm nhận, không phải vì nhỏ.', en: 'If it were only quiet, a person putting an ear close would hear it. People miss it because the frequency is outside the human range, not because it is quiet.' } },
              { text: { vi: 'Âm của còi đi nhanh hơn âm thường nên tới tai chó trước khi người kịp nghe thấy', en: 'The whistle\'s sound goes faster than normal sound, so it reaches the dog before a person can hear it' }, feedback: { vi: 'Mọi âm trong không khí đều đi với cùng tốc độ. Hơn nữa, tới trước hay sau thì người vẫn phải nghe được nếu tai người cảm nhận được tần số đó.', en: 'All sounds in air go at the same speed. And early or late, a person would still hear it if human ears could sense that frequency.' } }
            ],
            explain: { vi: 'Người nghe được khoảng 20 Hz đến 20 000 Hz. Âm trên 20 000 Hz là siêu âm, dưới 20 Hz là hạ âm.', en: 'People hear about 20 Hz to 20,000 Hz. Above 20,000 Hz is ultrasound; below 20 Hz is infrasound.' } }
        ],
        mission: { vi: 'Căng vài sợi dây thun quanh một hộp nhựa hoặc hộp giấy rỗng (không nắp) để làm "đàn". (1) Con gảy nhẹ rồi gảy mạnh một sợi, xem cái gì thay đổi. (2) Con kéo căng thêm sợi đó rồi gảy, xem cái gì thay đổi. (3) Đặt vài hạt gạo lên mặt đáy kín của hộp (không phải miệng hộp hở) rồi gảy. Con thấy gì chứng tỏ hộp đang dao động?', en: 'Stretch a few rubber bands around an empty plastic or cardboard box (no lid) to make a "guitar". (1) Pluck one band gently, then hard: what changes? (2) Stretch that band tighter and pluck again: what changes? (3) Put a few grains of rice on the closed bottom of the box (not the open mouth) and pluck: what shows you the box is vibrating?' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'source', front: { vi: 'Mọi nguồn âm có điểm gì chung? Cho một cách tự kiểm chứng.', en: 'What do all sound sources have in common? Give a way to check it yourself.' },
            back: { vi: 'Chúng đều đang dao động. Con đặt tay lên cổ khi nói, hoặc rắc vài hạt gạo lên mặt trống rồi gõ.', en: 'They are all vibrating. Touch your throat while talking, or put rice grains on a drum and hit it.' } },
          { id: 'what-travels', front: { vi: 'Khi âm truyền từ loa tới tai, không khí có bay tới tai không? Vậy cái gì đi tới?', en: 'When sound goes from a speaker to your ear, does the air fly to your ear? So what travels?' },
            back: { vi: 'Không. Mỗi lớp không khí chỉ dao động tại chỗ, còn thứ đi tới tai là dao động (và năng lượng) được chuyền qua các lớp.', en: 'No. Each layer of air only vibrates in place; what reaches the ear is the vibration (and energy) handed from layer to layer.' },
            figure: { svg: figWave, alt: { vi: 'Sóng âm: vùng nén, vùng dãn lan đi, mỗi lớp chỉ lắc tại chỗ.', en: 'Sound wave: compressions and rarefactions travel; each layer only shakes in place.' } } },
          { id: 'vacuum', front: { vi: 'Vì sao trong chân không không nghe được âm, nhưng vẫn nhìn thấy ánh sáng?', en: 'Why can sound not be heard in a vacuum, though light can still be seen?' },
            back: { vi: 'Âm cần các hạt của môi trường để chuyền dao động; chân không thì không có hạt nào. Ánh sáng thì truyền được qua chân không.', en: 'Sound needs the particles of a medium to pass the vibration on; a vacuum has none. Light can cross a vacuum.' } },
          { id: 'media', front: { vi: 'Âm đi nhanh nhất trong chất rắn, lỏng hay khí? Trong không khí khoảng bao nhiêu?', en: 'Is sound usually fastest in solids, liquids or gases? About how fast in air?' },
            back: { vi: 'Nói chung nhanh nhất trong chất rắn, rồi lỏng, chậm nhất là khí. Trong không khí khoảng 340 m/s.', en: 'Usually fastest in solids, then liquids, slowest in gases. In air about 340 m/s.' } },
          { id: 'loudness', front: { vi: 'Âm to hay nhỏ do đâu? Đơn vị đo độ to là gì?', en: 'What makes a sound loud or quiet? What unit measures loudness?' },
            back: { vi: 'Do biên độ dao động. Biên độ càng lớn, âm càng to. Mức cường độ âm đo bằng đêxiben (dB).', en: 'The amplitude: the bigger it is, the louder the sound. Sound intensity level is measured in decibels (dB).' } },
          { id: 'pitch', front: { vi: 'Tần số là gì? Tần số lớn thì âm thế nào?', en: 'What is frequency? What does a higher frequency sound like?' },
            back: { vi: 'Số dao động trong 1 giây, đo bằng hertz (Hz). Tần số càng lớn thì âm càng cao (bổng).', en: 'The number of vibrations per second, in hertz (Hz). The higher the frequency, the higher the pitch.' } },
          { id: 'high-not-loud', front: { vi: 'Câu "Âm to hơn thì cũng cao hơn và đi nhanh hơn" đúng hay sai? Giải thích.', en: 'True or false: "A louder sound is also higher and faster." Explain.' },
            back: { vi: 'Sai. To là do biên độ, cao là do tần số, hai thứ này khác nhau. Và trong cùng môi trường, mọi âm đi cùng tốc độ.', en: 'False. Loud is amplitude, high is frequency: two different things. And in the same medium, all sounds travel at the same speed.' } },
          { id: 'hearing', front: { vi: 'Tai người nghe được khoảng tần số nào? Hạ âm và siêu âm là gì? Cho một ví dụ.', en: 'What range of frequencies do people hear? What are infrasound and ultrasound? Give an example.' },
            back: { vi: 'Khoảng 20 Hz đến 20 000 Hz. Dưới 20 Hz là hạ âm (voi), trên 20 000 Hz là siêu âm (dơi, máy siêu âm).', en: 'About 20 Hz to 20,000 Hz. Below 20 Hz is infrasound (elephants); above 20,000 Hz is ultrasound (bats, medical scans).' } },
          { id: 'thunder', front: { vi: 'Thấy chớp, 6 giây sau mới nghe sấm. Cơn dông cách khoảng bao xa? Vì sao lại có khoảng trễ?', en: 'You see lightning and hear thunder 6 seconds later. About how far is the storm? Why the delay?' },
            back: { vi: 'Khoảng 340 × 6 ≈ 2 000 m, tức 2 km. Ánh sáng tới gần như tức thì, còn âm chỉ đi khoảng 340 m mỗi giây.', en: 'About 340 × 6 ≈ 2,000 m, so 2 km. Light arrives almost instantly; sound only covers about 340 m per second.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("p7-sound", {
 "figures": {
  "p-bell": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M96,170 L96,76 A64,52 0 0,1 224,76 L224,170 Z\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"3\"/><rect x=\"78\" y=\"170\" width=\"164\" height=\"14\" rx=\"4\" fill=\"#475569\"/><circle cx=\"160\" cy=\"116\" r=\"24\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><line x1=\"224\" y1=\"152\" x2=\"286\" y2=\"152\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><polygon points=\"294,152 286,155.6 286,148.4\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"326\" y=\"138\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Hút khí</text><text class=\"en\" x=\"326\" y=\"171\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Pump out</text></g><circle cx=\"326\" cy=\"68\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"326\" y=\"76\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Chuông điện rung trong chuông thuỷ tinh kín nối máy bơm hút không khí kèm dấu hỏi.",
    "en": "Ringing electric bell inside a sealed glass bell jar connected to a vacuum pump with ?."
   }
  },
  "p-freq": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M40,66 Q120,38 200,66 T360,66\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><path d=\"M40,66 Q120,94 200,66 T360,66\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2.5\" stroke-dasharray=\"4 3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"122\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">1 980 dao động</text><text class=\"en\" x=\"122\" y=\"148\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">1,980 vibrations</text></g><text x=\"286\" y=\"134\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#166534\">t = 3 s</text><rect x=\"116\" y=\"164\" width=\"168\" height=\"40\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"200\" y=\"191\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#c2410c\">f = ? Hz</text></svg>",
   "alt": {
    "vi": "Dây đàn rung ghi 1 980 dao động trong 3 s, dưới cùng ghi f = ? Hz.",
    "en": "Vibrating guitar string labelled 1,980 vibrations in 3 s, asking f = ? Hz."
   }
  },
  "a-thunder": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"86\" cy=\"54\" rx=\"52\" ry=\"24\" fill=\"#64748b\"/><polyline points=\"84,78 70,114 90,114 74,154\" fill=\"none\" stroke=\"#facc15\" stroke-width=\"5\"/><line x1=\"123\" y1=\"152\" x2=\"287\" y2=\"152\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"116,152 123,155.2 123,148.9\" fill=\"#2563eb\"/><polygon points=\"294,152 287,155.2 287,148.9\" fill=\"#2563eb\"/><text x=\"205\" y=\"138\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">? m</text><text x=\"205\" y=\"184\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e40af\">t = 3 s</text><circle cx=\"332\" cy=\"116\" r=\"16\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"318\" y=\"134\" width=\"28\" height=\"44\" rx=\"8\" fill=\"#2563eb\"/></svg>",
   "alt": {
    "vi": "Mây có chớp bên trái, học sinh đếm 3 s nghe sấm, khoảng cách ? m.",
    "en": "Storm cloud with lightning on the left, student on the right counting 3 s before thunder, distance ? m."
   }
  }
 },
 "cards": {
  "source": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M28,96 Q68,66 108,96\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><ellipse cx=\"200\" cy=\"96\" rx=\"44\" ry=\"24\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"3\"/><path d=\"M312,56 L312,96 A16,16 0 0,0 344,96 L344,56 M328,112 L328,142\" fill=\"none\" stroke=\"#475569\" stroke-width=\"4\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Mọi nguồn âm đều dao động</text><text class=\"en\" x=\"200\" y=\"196\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">All sound sources vibrate</text></g></svg>",
   "alt": {
    "vi": "Ba vật dao động phát âm: dây đàn, mặt trống và âm thoa.",
    "en": "Three vibrating sound sources: guitar string, drumhead, and tuning fork."
   }
  },
  "loudness": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M24,62 Q54,48 84,62 T144,62 T204,62 T264,62\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"332\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Âm nhỏ</text><text class=\"en\" x=\"332\" y=\"80\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Soft</text></g><path d=\"M24,154 Q54,112 84,154 T144,154 T204,154 T264,154\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"332\" y=\"150\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Âm to</text><text class=\"en\" x=\"332\" y=\"172\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Loud</text></g></svg>",
   "alt": {
    "vi": "Hai sóng âm cùng nhịp: trên biên độ thấp là âm nhỏ, dưới biên độ cao là âm to.",
    "en": "Two waves of equal frequency: small amplitude for soft sound, large amplitude for loud sound."
   }
  },
  "pitch": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M24,62 Q84,30 144,62 T264,62\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"3.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"332\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Âm trầm</text><text class=\"en\" x=\"332\" y=\"80\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Low pitch</text></g><path d=\"M24,154 Q44,122 64,154 T104,154 T144,154 T184,154 T224,154 T264,154\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"332\" y=\"150\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#6d28d9\">Âm bổng</text><text class=\"en\" x=\"332\" y=\"172\" text-anchor=\"middle\" font-size=\"18\" fill=\"#6d28d9\">High pitch</text></g></svg>",
   "alt": {
    "vi": "Hai sóng âm cùng biên độ: trên sóng thưa âm trầm, dưới sóng dày âm bổng.",
    "en": "Two waves of equal amplitude: sparse low-frequency wave for low pitch, dense wave for high pitch."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Trên Mặt Trăng, hai nhà du hành đứng cách nhau 2 m nói chuyện mà không nghe thấy nhau. Khi chạm hai mũ vào nhau thì nghe được tiếng nhỏ. Vì sao?",
   "en": "On the Moon, two astronauts standing 2 m apart talk but cannot hear each other. When they touch their helmets together, they hear a faint sound. Why?"
  },
  "points": [
   {
    "vi": "Mặt Trăng gần như chân không nên âm không truyền qua khoảng trống 2 m giữa hai người.",
    "en": "The Moon is nearly a vacuum, so sound cannot cross the 2 m gap between them."
   },
   {
    "vi": "Chạm mũ thì dao động truyền qua vỏ mũ rắn và không khí trong mũ tới tai, nên nghe được.",
    "en": "With helmets touching, the vibration passes through the solid shells and the air inside to the ear, so it is heard."
   },
   {
    "vi": "Bình thường các nhà du hành liên lạc bằng sóng vô tuyến (bộ đàm trong mũ).",
    "en": "Normally astronauts talk by radio waves (radios in their helmets)."
   }
  ],
  "model": {
   "vi": "Mặt Trăng gần như chân không, không có không khí để chuyền dao động, nên đứng cách 2 m thì không nghe thấy nhau. Chạm hai mũ vào nhau thì dao động truyền qua không khí trong mũ và vỏ mũ rắn tới tai, nên nghe được tiếng nhỏ. Vì vậy bình thường họ liên lạc bằng sóng vô tuyến.",
   "en": "The Moon is nearly a vacuum, with no air to pass the vibration on, so standing 2 m apart they cannot hear each other. When they touch helmets, the vibration passes through the air inside the helmets and the solid helmet shells to the ear, so a faint sound is heard. That is why they normally talk by radio waves."
  },
  "explain": {
   "vi": "Âm cần môi trường rắn, lỏng hoặc khí để truyền. Chân không không truyền được âm, còn vỏ mũ rắn thì truyền được.",
   "en": "Sound needs a solid, liquid or gas to travel. A vacuum cannot carry sound, but the solid helmet shells can."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 240\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"240\" rx=\"16\" fill=\"#0f172a\"/><circle cx=\"48\" cy=\"40\" r=\"2\" fill=\"#e2e8f0\"/><circle cx=\"96\" cy=\"74\" r=\"1.6\" fill=\"#e2e8f0\"/><circle cx=\"330\" cy=\"30\" r=\"2\" fill=\"#e2e8f0\"/><circle cx=\"364\" cy=\"88\" r=\"1.6\" fill=\"#e2e8f0\"/><circle cx=\"276\" cy=\"62\" r=\"1.4\" fill=\"#e2e8f0\"/><circle cx=\"60\" cy=\"120\" r=\"18\" fill=\"#3b82f6\" stroke=\"#93c5fd\" stroke-width=\"2\"/><path d=\"M0,176 H400 V224 Q400,240 384,240 H16 Q0,240 0,224 Z\" fill=\"#94a3b8\"/><ellipse cx=\"70\" cy=\"200\" rx=\"22\" ry=\"6\" fill=\"#64748b\"/><ellipse cx=\"340\" cy=\"214\" rx=\"28\" ry=\"7\" fill=\"#64748b\"/><rect x=\"134\" y=\"104\" width=\"50\" height=\"58\" rx=\"12\" fill=\"#f1f5f9\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"140\" y=\"160\" width=\"14\" height=\"22\" rx=\"4\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"164\" y=\"160\" width=\"14\" height=\"22\" rx=\"4\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"170\" cy=\"82\" r=\"26\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2.5\"/><ellipse cx=\"178\" cy=\"84\" rx=\"13\" ry=\"11\" fill=\"#38bdf8\"/><rect x=\"216\" y=\"104\" width=\"50\" height=\"58\" rx=\"12\" fill=\"#f1f5f9\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"222\" y=\"160\" width=\"14\" height=\"22\" rx=\"4\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"246\" y=\"160\" width=\"14\" height=\"22\" rx=\"4\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"222\" cy=\"82\" r=\"26\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2.5\"/><ellipse cx=\"214\" cy=\"84\" rx=\"13\" ry=\"11\" fill=\"#38bdf8\"/><circle cx=\"196\" cy=\"30\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"196\" y=\"39\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text><rect x=\"96\" y=\"188\" width=\"208\" height=\"46\" rx=\"10\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Chạm mũ vào nhau</text><text class=\"en\" x=\"200\" y=\"227\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Helmets touching</text></g></svg>",
   "alt": {
    "vi": "Hai nhà du hành đứng trên mặt đất Mặt Trăng, chạm hai mũ vào nhau, phía trên có dấu hỏi.",
    "en": "Two astronauts standing on the Moon's surface with their helmets touching and a question mark above."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p7-sound", [
 {
  "q": "c-travel",
  "img": "teacher-speaking-in-classroom",
  "h": 225,
  "alt": {
   "vi": "Cô giáo Việt Nam đứng trước bảng xanh trơn trong lớp học sáng sủa đang giảng bài cho các bạn học sinh lắng nghe.",
   "en": "A Vietnamese female teacher standing in front of a blank green chalkboard speaking warmly while students listen at wooden desks."
  }
 },
 {
  "q": "c-loud-speed",
  "img": "two-students-calling-yard",
  "h": 225,
  "alt": {
   "vi": "Hai bạn học sinh đứng cạnh nhau trên sân trường nắng rộng, một bạn khum tay gọi to và bạn kia nói nhỏ nhẹ.",
   "en": "Two Vietnamese middle school students standing side by side in a wide sunny schoolyard, one shouting loudly while the other speaks softly."
  }
 },
 {
  "q": "p-wind",
  "img": "black-speaker-wooden-table",
  "h": 225,
  "alt": {
   "vi": "Một chiếc loa thùng màu đen đặt trên bàn gỗ trong lớp học yên tĩnh trước bức tường màu kem trơn.",
   "en": "A medium-sized black rectangular loudspeaker resting on a wooden classroom table in soft daylight before a plain wall."
  }
 },
 {
  "q": "p-louder-faster",
  "img": "schoolyard-horn-loudspeaker",
  "h": 225,
  "alt": {
   "vi": "Một chiếc loa phát thanh màu trắng gắn trên cột cao bên sân trường học Việt Nam đầy nắng và cây xanh.",
   "en": "A white horn loudspeaker mounted on a high pole beside a sunny Vietnamese school courtyard with green trees."
  }
 },
 {
  "q": "p-bell",
  "img": "bell-inside-glass-jar",
  "h": 225,
  "alt": {
   "vi": "Một chiếc chuông điện nhỏ treo trong bình chuông thuỷ tinh kín đặt trên đế kim loại có ống dẫn khí trên bàn thí nghiệm.",
   "en": "A small silver electric bell suspended inside a clear glass bell jar on a metal base connected to a rubber air hose."
  }
 },
 {
  "q": "p-freq",
  "img": "hand-plucking-guitar-string",
  "h": 225,
  "alt": {
   "vi": "Cận cảnh bàn tay học sinh đang gảy nhẹ một dây kim loại trên thùng đàn ghi-ta gỗ màu nâu ấm.",
   "en": "A close view of a student hand plucking a metal string over the sound hole of a brown wooden acoustic guitar."
  }
 },
 {
  "q": "a-thunder",
  "img": "lightning-bolt-over-field",
  "h": 225,
  "alt": {
   "vi": "Một tia chớp sáng rạch ngang đám mây giông xám sẫm phía trên cánh đồng lúa xanh ở xa.",
   "en": "A bright jagged lightning bolt flashing across dark grey storm clouds above a distant green rice field."
  }
 },
 {
  "q": "a-desk",
  "img": "ear-pressed-wooden-desk",
  "h": 225,
  "alt": {
   "vi": "Một bạn nam áp một bên tai xuống mặt bàn học gỗ dài trong khi bạn cùng bàn gõ nhẹ đầu bút chì ở đầu bàn bên kia.",
   "en": "A Vietnamese middle school boy pressing one ear against a wooden desk while a classmate taps the far end with a pencil."
  }
 },
 {
  "q": "a-ears",
  "img": "student-wearing-headphones",
  "h": 225,
  "alt": {
   "vi": "Một bạn học sinh đeo chiếc tai nghe chụp tai lớn màu đen ngồi bên bàn học gỗ trong phòng ngủ dịu sáng.",
   "en": "A Vietnamese teenage student wearing large black over-ear headphones sitting at a wooden study desk in a softly lit room."
  }
 },
 {
  "q": "a-whistle",
  "img": "trainer-blowing-dog-whistle",
  "h": 225,
  "alt": {
   "vi": "Một người đứng trên bãi cỏ nắng thổi chiếc còi kim loại nhỏ, chú chó lông nâu vểnh tai chạy lại gần.",
   "en": "A trainer standing on a sunny lawn blowing a small silver metal whistle while a brown dog perks its ears and runs closer."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
