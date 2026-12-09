/* [Opus-A] p7-speed - Tốc độ chuyển động / Speed (KHTN 7, Bài 8-10).
 * Content only; graph data lives in lessons/manifest.js. All text and figures are original.
 * Level: "tốc độ" (speed) only - no velocity, no direction. One-way motion; the graph shows distance travelled, which cannot go down.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', BLUE = '#2563eb', ORANGE = '#ea580c', GREEN = '#15803d', MUTED = '#64748b', PURPLE = '#7c3aed', RED = '#dc2626';

  function line(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function stopwatch(cx, cy, label) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="22" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
      '<rect x="' + (cx - 5) + '" y="' + (cy - 31) + '" width="10" height="7" fill="' + INK + '"/>' +
      line(cx, cy, cx, cy - 13, INK, 3) + line(cx, cy, cx + 9, cy + 5, INK, 3) +
      '<text x="' + (cx + 32) + '" y="' + (cy + 7) + '" font-size="20" font-weight="800" fill="' + INK + '">' + label + '</text>';
  }

  /* A distance-time graph as an SVG string. o = { w, h, tMax, sMax, tStep, sStep, lines: [{pts:[[t,s]], color, dash, label:{vi,en,t,s}}], notes: [] } */
  function graph(o) {
    var X0 = 76, X1 = o.w - 24, Y0 = o.h - 56, Y1 = 30, out = '';
    function gx(t) { return (X0 + (X1 - X0) * t / o.tMax).toFixed(1); }
    function gy(s) { return (Y0 - (Y0 - Y1) * s / o.sMax).toFixed(1); }
    out += '<rect x="' + X0 + '" y="' + Y1 + '" width="' + (X1 - X0) + '" height="' + (Y0 - Y1) + '" fill="#fff" stroke="#94a3b8" stroke-width="2"/>';
    for (var s = 0; s <= o.sMax; s += o.sStep) out += line(X0, gy(s), X1, gy(s), '#e2e8f0', 1.5) + '<text x="' + (X0 - 8) + '" y="' + (+gy(s) + 5) + '" text-anchor="end" font-size="13" fill="' + MUTED + '">' + s + '</text>';
    for (var t = 0; t <= o.tMax; t += o.tStep) out += line(gx(t), Y0, gx(t), Y1, '#e2e8f0', 1.5) + '<text x="' + gx(t) + '" y="' + (Y0 + 18) + '" text-anchor="middle" font-size="13" fill="' + MUTED + '">' + t + '</text>';
    out += T(X1, Y0 + 40, 'Thời gian (s)', 'Time (s)', { size: 14, weight: 700, fill: INK, anchor: 'end' });
    out += T(X0 + 6, Y1 - 12, 'Quãng đường (m)', 'Distance (m)', { size: 14, weight: 700, fill: INK, anchor: 'start' });
    (o.lines || []).forEach(function (l) {
      out += '<polyline fill="none" stroke="' + l.color + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"' + (l.dash ? ' stroke-dasharray="' + l.dash + '"' : '') +
        ' points="' + l.pts.map(function (p) { return gx(p[0]) + ',' + gy(p[1]); }).join(' ') + '"/>';
      if (l.label) out += T(+gx(l.label.t), +gy(l.label.s), l.label.vi, l.label.en, { size: 15, weight: 800, fill: l.color, anchor: l.label.anchor || 'middle' });
    });
    (o.marks || []).forEach(function (m) { out += line(gx(m.t), Y0, gx(m.t), Y1, m.color || MUTED, 2.5, '6 5'); });
    return '<svg viewBox="0 0 ' + o.w + ' ' + o.h + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + o.w + '" height="' + o.h + '" fill="#f8fafc"/>' + out + '</svg>';
  }

  /* Figure 1 (hook): two runners, different distances AND different times */
  var figHook = '<svg viewBox="0 0 640 290" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="290" fill="#f8fafc"/>' +
    '<rect x="30" y="50" width="580" height="60" rx="10" fill="#fde4cf"/><rect x="30" y="180" width="580" height="60" rx="10" fill="#fde4cf"/>' +
    line(40, 50, 40, 110, INK, 3) + line(40, 180, 40, 240, INK, 3) +
    '<circle cx="40" cy="80" r="14" fill="' + BLUE + '"/><rect x="26" y="196" width="28" height="28" rx="5" fill="' + ORANGE + '"/>' +
    '<defs><marker id="sph-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="' + BLUE + '"/></marker>' +
    '<marker id="sph-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="' + ORANGE + '"/></marker></defs>' +
    '<line x1="62" y1="80" x2="420" y2="80" stroke="' + BLUE + '" stroke-width="5" marker-end="url(#sph-a)"/>' +
    '<line x1="62" y1="210" x2="300" y2="210" stroke="' + ORANGE + '" stroke-width="5" marker-end="url(#sph-b)"/>' +
    T(240, 30, 'An: 60 m', 'An: 60 m', { size: 17, weight: 800, fill: BLUE }) +
    T(180, 146, 'Bình: 40 m', 'Binh: 40 m', { size: 17, weight: 800, fill: ORANGE }) +
    stopwatch(480, 80, '15 s') + stopwatch(480, 210, '8 s') +
    T(320, 268, 'Hình minh hoạ, không theo tỉ lệ', 'Illustration, not to scale', { size: 13, fill: MUTED }) +
    '</svg>';

  /* Figure 3 (check): higher is not the same as faster */
  var figHigher = graph({ w: 640, h: 330, tMax: 40, sMax: 120, tStep: 5, sStep: 20, marks: [{ t: 25 }], lines: [
    { pts: [[0, 0], [40, 80]], color: BLUE, label: { vi: 'A', en: 'A', t: 37, s: 62 } },
    { pts: [[0, 0], [20, 0], [40, 100]], color: ORANGE, dash: '12 7', label: { vi: 'B', en: 'B', t: 38, s: 104, anchor: 'end' } }
  ] }).replace('</svg>', T(422, 60, 'giây thứ 25', 'second 25', { size: 14, weight: 700, fill: MUTED, anchor: 'start' }) + '</svg>');

  /* Figure 5 (apply): a walk to school */
  var figTrip = graph({ w: 640, h: 330, tMax: 16, sMax: 1200, tStep: 2, sStep: 200, lines: [
    { pts: [[0, 0], [6, 480], [9, 480], [13, 1200]], color: BLUE }
  ] }).replace('Thời gian (s)', 'Thời gian (phút)').replace('Time (s)', 'Time (min)')
    .replace('</svg>', T(178, 175, 'P', 'P', { size: 18, weight: 800, fill: INK }) + T(329, 160, 'Q', 'Q', { size: 18, weight: 800, fill: INK }) + T(500, 110, 'R', 'R', { size: 18, weight: 800, fill: INK }) + '</svg>');

  /* ---------- Picture-first kit (SPEC §21): one idea per picture, short labels ---------- */
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function arr(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 14, hw = 8, bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a), px = -Math.sin(a) * hw, py = Math.cos(a) * hw;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="' + color + '" stroke-width="' + (w || 5) + '" stroke-linecap="round"/>' +
      '<path d="M' + x2 + ',' + y2 + ' L' + (bx + px).toFixed(1) + ',' + (by + py).toFixed(1) + ' L' + (bx - px).toFixed(1) + ',' + (by - py).toFixed(1) + ' Z" fill="' + color + '"/>';
  }
  /* stopwatch; `part` (0..1) of the dial is shaded = time used */
  function watch(cx, cy, r, part, color) {
    var s = '<rect x="' + (cx - 5) + '" y="' + (cy - r - 9) + '" width="10" height="8" fill="' + INK + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="3"/>';
    if (part) {
      var a = part * 2 * Math.PI - Math.PI / 2, ex = cx + (r - 3) * Math.cos(a), ey = cy + (r - 3) * Math.sin(a);
      s += '<path d="M' + cx + ',' + cy + ' L' + cx + ',' + (cy - r + 3) + ' A' + (r - 3) + ',' + (r - 3) + ' 0 ' + (part > 0.5 ? 1 : 0) + ' 1 ' + ex.toFixed(1) + ',' + ey.toFixed(1) + ' Z" fill="' + (color || '#cbd5e1') + '" opacity="0.6"/>' +
        line(cx, cy, ex.toFixed(1), ey.toFixed(1), INK, 3);
    }
    return s;
  }
  function lane(x, y, w) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="40" rx="8" fill="#fde4cf"/>'; }
  function blueDot(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="13" fill="' + BLUE + '"/>'; }
  function orangeSq(x, y) { return '<rect x="' + (x - 12) + '" y="' + (y - 12) + '" width="24" height="24" rx="5" fill="' + ORANGE + '"/>'; }
  function flag(x, y1, y2) {
    var s = line(x, y1, x, y2, INK, 3);
    for (var y = y1, i = 0; y < y2; y += 10, i++) s += '<rect x="' + (x + 2) + '" y="' + y + '" width="8" height="10" fill="' + (i % 2 ? '#fff' : INK) + '"/>';
    return s;
  }
  /* small distance-time axes: origin (ox, oy), width w, height h */
  function axes(ox, oy, w, h, labels) {
    return arr(ox, oy, ox + w, oy, INK, 3) + arr(ox, oy, ox, oy - h, INK, 3) +
      (labels === false ? '' : T(ox + w + 6, oy + 26, 'thời gian', 'time', { size: 16, weight: 700, fill: INK, anchor: 'end' }) +
        T(ox + 10, oy - h + 4, 'quãng đường đã đi', 'distance travelled', { size: 16, weight: 700, fill: INK, anchor: 'start' }));
  }
  function poly(pts, color, w, dash) { return '<polyline fill="none" stroke="' + color + '" stroke-width="' + (w || 6) + '" stroke-linejoin="round" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '"/>'; }
  var LBL = { size: 18, weight: 700, fill: INK };

  /* Way 1: same distance, less time wins */
  var picSameDist = pic(T(200, 30, 'Cùng quãng đường', 'Same distance', { size: 19, weight: 800, fill: INK }) +
    lane(20, 64, 290) + lane(20, 120, 290) + flag(300, 58, 166) + blueDot(286, 84) + orangeSq(286, 140) +
    watch(350, 84, 20, 0.3, BLUE) + watch(350, 140, 20, 0.7, ORANGE) +
    T(200, 200, 'Ít thời gian hơn: nhanh hơn', 'Less time: faster', { size: 18, weight: 800, fill: BLUE }), 236);
  /* Way 2: same time, further wins */
  var picSameTime = pic(T(200, 30, 'Cùng thời gian', 'Same time', { size: 19, weight: 800, fill: INK }) +
    lane(20, 64, 300) + lane(20, 120, 300) + line(30, 84, 262, 84, BLUE, 4, '8 6') + blueDot(276, 84) + line(30, 140, 162, 140, ORANGE, 4, '8 6') + orangeSq(176, 140) +
    watch(360, 84, 20, 0.5, '#94a3b8') + watch(360, 140, 20, 0.5, '#94a3b8') +
    T(200, 200, 'Đi xa hơn: nhanh hơn', 'Further: faster', { size: 18, weight: 800, fill: BLUE }), 236);
  /* Bring both to 1 second: 60 m in 15 s and 40 m in 8 s, drawn to the same scale (5 px per metre) */
  function perSec(y, n, segM, color) {
    var s = '';
    for (var i = 0; i < n; i++) s += '<rect x="' + (40 + i * segM * 5) + '" y="' + y + '" width="' + (segM * 5) + '" height="22" fill="' + color + '" opacity="' + (i % 2 ? 0.45 : 0.9) + '" stroke="#fff" stroke-width="1.5"/>';
    return s;
  }
  var picPerSec = pic(
    T(40, 34, 'An: 60 m trong 15 s', 'An: 60 m in 15 s', { size: 18, weight: 800, fill: BLUE, anchor: 'start' }) + perSec(60, 15, 4, BLUE) +
    T(40, 106, 'mỗi giây 4 m', '4 m each second', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    T(40, 152, 'Bình: 40 m trong 8 s', 'Binh: 40 m in 8 s', { size: 18, weight: 800, fill: ORANGE, anchor: 'start' }) + perSec(178, 8, 5, ORANGE) +
    T(40, 224, 'mỗi giây 5 m: nhanh hơn', '5 m each second: faster', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    T(384, 34, '1 ô = 1 s', '1 box = 1 s', { size: 16, weight: 700, fill: MUTED, anchor: 'end' }), 250);
  /* the formula */
  var picFormula = pic(
    '<rect x="80" y="16" width="240" height="108" rx="16" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    T(200, 70, 'v = s : t', 'v = s / t', { size: 42, weight: 800, fill: '#1e3a8a' }) +
    T(70, 168, 'v: tốc độ', 'v: speed', { size: 18, weight: 800, fill: INK }) +
    T(200, 168, 's: quãng đường', 's: distance', { size: 18, weight: 800, fill: INK }) +
    T(330, 168, 't: thời gian', 't: time', { size: 18, weight: 800, fill: INK }), 200);
  /* units */
  var picUnits = pic(
    '<rect x="12" y="12" width="182" height="190" rx="16" fill="#fff" stroke="' + BLUE + '" stroke-width="3"/>' +
    '<rect x="206" y="12" width="182" height="190" rx="16" fill="#fff" stroke="' + GREEN + '" stroke-width="3"/>' +
    watch(103, 52, 20, 0.25, BLUE) + T(103, 124, 'm/s', 'm/s', { size: 40, weight: 800, fill: BLUE }) +
    T(103, 166, 'mét mỗi giây', 'metres each second', { size: 17, weight: 700, fill: INK }) +
    '<circle cx="297" cy="52" r="22" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + line(297, 52, 297, 36, INK, 3) + line(297, 52, 309, 52, INK, 3) +
    T(297, 124, 'km/h', 'km/h', { size: 40, weight: 800, fill: GREEN }) +
    T(297, 166, 'ki-lô-mét mỗi giờ', 'kilometres each hour', { size: 17, weight: 700, fill: INK }), 214);
  /* 1 m each second, for one hour */
  var picHour = pic(
    T(200, 44, '1 s  →  1 m', '1 s  →  1 m', { size: 30, weight: 800, fill: BLUE }) +
    arr(200, 58, 200, 84, MUTED, 4) +
    T(200, 114, '1 giờ = 60 × 60 = 3600 s', '1 hour = 60 × 60 = 3600 s', { size: 22, weight: 800, fill: INK }) +
    arr(200, 148, 200, 172, MUTED, 4) +
    T(200, 204, '1 giờ  →  3600 m', '1 hour  →  3600 m', { size: 30, weight: 800, fill: GREEN }), 248);
  /* convert */
  var picConvert = pic(
    '<rect x="16" y="60" width="116" height="64" rx="14" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' + T(74, 102, 'm/s', 'm/s', { size: 28, weight: 800, fill: BLUE }) +
    '<rect x="268" y="60" width="116" height="64" rx="14" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' + T(326, 102, 'km/h', 'km/h', { size: 28, weight: 800, fill: GREEN }) +
    arr(142, 74, 258, 74, INK, 5) + T(200, 40, '× 3,6', '× 3.6', { size: 22, weight: 800, fill: INK }) +
    arr(258, 112, 142, 112, INK, 5) + T(200, 146, ': 3,6', '÷ 3.6', { size: 22, weight: 800, fill: INK }) +
    T(200, 206, '10 m/s = 36 km/h', '10 m/s = 36 km/h', { size: 24, weight: 800, fill: PURPLE }), 226);
  /* average speed: the slow part lasts longer (time bar, 8 px per second) */
  var picAvg = pic(
    T(80, 44, '6 m/s', '6 m/s', { size: 20, weight: 800, fill: BLUE }) + T(240, 44, '2 m/s', '2 m/s', { size: 20, weight: 800, fill: GREEN }) +
    '<rect x="40" y="58" width="80" height="40" fill="' + BLUE + '"/><rect x="120" y="58" width="240" height="40" fill="' + GREEN + '"/>' +
    T(80, 84, '60 m', '60 m', { size: 17, weight: 800, fill: '#fff' }) + T(240, 84, '60 m', '60 m', { size: 17, weight: 800, fill: '#fff' }) +
    T(80, 124, '10 s', '10 s', { size: 20, weight: 800, fill: BLUE }) + T(240, 124, '30 s', '30 s', { size: 20, weight: 800, fill: GREEN }) +
    T(200, 172, '120 m : 40 s = 3 m/s', '120 m / 40 s = 3 m/s', { size: 24, weight: 800, fill: INK }) +
    T(200, 228, 'không phải (6 + 2) : 2 = 4', 'not (6 + 2) / 2 = 4', { size: 18, weight: 700, fill: RED }), 256);
  /* graph reading */
  var picAxes = pic(axes(70, 196, 300, 170) + line(70, 124, 250, 124, MUTED, 2.5, '6 5') + line(250, 196, 250, 124, MUTED, 2.5, '6 5') +
    '<circle cx="250" cy="124" r="9" fill="' + BLUE + '"/>' +
    T(250, 218, 't', 't', { size: 20, weight: 800, fill: BLUE }) + T(56, 130, 's', 's', { size: 20, weight: 800, fill: BLUE, anchor: 'end' }) +
    T(250, 88, 'đến lúc t: đã đi s mét', 'by time t: s metres', { size: 16, weight: 800, fill: BLUE }), 240);
  var picSteady = pic(axes(70, 196, 300, 170) +
    [0, 1, 2, 3].map(function (i) { var x = 70 + i * 66, y = 196 - i * 40; return line(x, y, x + 66, y, MUTED, 2.5, '5 4') + line(x + 66, y, x + 66, y - 40, ORANGE, 4); }).join('') +
    poly([[70, 196], [334, 36]], BLUE) +
    T(300, 150, 'mỗi giây thêm đều', 'same gain each second', { size: 16, weight: 800, fill: ORANGE }), 240);
  var picSteeper = pic(axes(70, 196, 300, 170) + poly([[70, 196], [190, 62]], BLUE) + poly([[70, 196], [350, 116]], GREEN) +
    T(204, 74, 'dốc: nhanh', 'steep: fast', { size: 18, weight: 800, fill: BLUE, anchor: 'start' }) +
    T(346, 170, 'thoải: chậm', 'gentle: slow', { size: 18, weight: 800, fill: GREEN, anchor: 'end' }), 240);
  var picFlat = pic(axes(70, 196, 300, 170) + poly([[70, 196], [150, 120]], BLUE) + poly([[150, 120], [230, 120]], PURPLE) + poly([[230, 120], [330, 70]], GREEN) +
    T(190, 86, 'ngang: đứng yên', 'flat: not moving', { size: 18, weight: 800, fill: PURPLE }) +
    line(330, 70, 370, 130, RED, 3, '6 5') + '<path d="M338,88 l24,24 M362,88 l-24,24" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>' +
    T(300, 160, 'không đi xuống', 'never goes down', { size: 16, weight: 800, fill: RED }), 240);
  /* measuring: three tools */
  function measRow(y, icon, name, desc) {
    return '<rect x="10" y="' + y + '" width="380" height="94" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' + icon +
      T(150, y + 28, name[0], name[1], { size: 18, weight: 800, fill: INK, anchor: 'start' }) + T(150, y + 70, desc[0], desc[1], { size: 16, weight: 700, fill: '#475569', anchor: 'start' });
  }
  var picMeasure = pic(
    measRow(10, '<rect x="24" y="70" width="70" height="12" fill="#facc15" stroke="#a16207" stroke-width="2"/>' + watch(110, 56, 20, 0.4, BLUE),
      ['Đồng hồ bấm giây', 'Stopwatch'], ['tay người bấm hơi trễ', 'fingers press a bit late']) +
    measRow(110, line(36, 132, 36, 186, INK, 5) + line(116, 132, 116, 186, INK, 5) + line(36, 144, 116, 144, RED, 3, '6 4') +
      '<rect x="60" y="150" width="26" height="22" rx="4" fill="' + ORANGE + '"/>' + T(24, 132, '1', '1', { size: 16, weight: 800, fill: INK }) + T(128, 132, '2', '2', { size: 16, weight: 800, fill: INK }),
      ['Cổng quang điện', 'Light gates'], ['tự bấm giờ: chính xác hơn', 'automatic: more accurate']) +
    measRow(210, '<path d="M24,240 L76,240 L76,256 L50,256 L46,278 L32,278 L36,256 L24,256 Z" fill="#334155"/>' +
      '<path d="M86,236 q8,12 0,24 M98,230 q12,18 0,36" fill="none" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<rect x="112" y="240" width="26" height="18" rx="4" fill="' + RED + '"/>',
      ['Thiết bị bắn tốc độ', 'Speed gun'], ['sóng dội lại từ xe', 'waves echo off the car']), 314);

  /* Summary map: speed in the middle, five picture branches */
  var figMap2 = (function () {
    function cell(x, y, inner, vi, en, stroke, w) {
      w = w || 240;
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="190" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + w / 2, y + 152, vi, en, { size: 19, weight: 800, fill: INK });
    }
    var s = '<svg viewBox="0 0 760 580" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="580" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4" fill="none"><path d="M380,290 L130,200"/><path d="M380,290 L380,200"/><path d="M380,290 L630,200"/><path d="M380,290 L230,380"/><path d="M380,290 L530,380"/></g>';
    s += cell(10, 20, lane(30, 44, 170) + lane(30, 92, 170) + flag(196, 38, 140) + blueDot(186, 64) + orangeSq(186, 112),
      'So: cùng s hoặc cùng t', 'Compare: same s or same t', BLUE);
    s += cell(260, 20, T(380, 80, 'v = s : t', 'v = s / t', { size: 36, weight: 800, fill: '#1e3a8a' }), 'quãng đường : thời gian', 'distance / time', BLUE);
    s += cell(510, 20, '<rect x="525" y="50" width="76" height="46" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' + T(563, 81, 'm/s', 'm/s', { size: 22, weight: 800, fill: BLUE }) +
      '<rect x="659" y="50" width="76" height="46" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' + T(697, 81, 'km/h', 'km/h', { size: 22, weight: 800, fill: GREEN }) +
      arr(605, 73, 655, 73, INK, 4) + T(630, 122, '× 3,6', '× 3.6', { size: 18, weight: 800, fill: INK }),
      '1 m/s = 3,6 km/h', '1 m/s = 3.6 km/h', GREEN);
    s += cell(85, 380, T(150, 420, '6 m/s', '6 m/s', { size: 18, weight: 800, fill: BLUE }) + T(270, 420, '2 m/s', '2 m/s', { size: 18, weight: 800, fill: GREEN }) +
      '<rect x="120" y="440" width="60" height="40" fill="' + BLUE + '"/><rect x="180" y="440" width="180" height="40" fill="' + GREEN + '"/>',
      'TB = tổng s : tổng t', 'Average = total s / total t', GREEN, 290);
    s += cell(385, 380, axes(430, 495, 200, 90, false) + poly([[430, 495], [490, 425]], BLUE, 5) + poly([[490, 425], [540, 425]], PURPLE, 5) + poly([[540, 425], [620, 405]], GREEN, 5),
      'Dốc hơn: nhanh hơn', 'Steeper: faster', PURPLE, 290);
    s += '<rect x="250" y="245" width="260" height="90" rx="18" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(380, 288, 'TỐC ĐỘ', 'SPEED', { size: 28, weight: 800, fill: '#1e3a8a' });
    return s + '</svg>';
  })();

  // The same 12 m/s example reappears before the braking phase of the next lesson.
  var bridgeGraph = KL.svg.card(
    '<path d="M56 200H348 M56 200V49" fill="none" stroke="#152e48" stroke-width="3"/>' +
    '<path d="M56 200L306 64" stroke="#0369a1" stroke-width="5"/>' +
    '<path d="M56 64H306V200" fill="none" stroke="#48617c" stroke-width="2" stroke-dasharray="5 5"/>' +
    KL.svg.t(31, 70, '24', '24', { size: 23, fill: '#152e48' }) +
    KL.svg.t(310, 228, '2 s', '2 s', { size: 23, fill: '#152e48' }) +
    KL.svg.t(104, 36, 's (m)', 's (m)', { size: 23, fill: '#152e48' }) +
    KL.svg.t(348, 187, 't', 't', { size: 23, fill: '#152e48' }), 249);
  var speedBridge = KL.svg.card(
    KL.svg.t(200, 43, 'Một phép tính, hai cách dùng', 'One rule, two uses', { size: 20, fill: '#152e48' }) +
    '<rect x="33" y="81" width="334" height="63" rx="12" fill="#dbeafe"/>' +
    KL.svg.t(200, 120, '24 m : 2 s = 12 m/s', '24 m / 2 s = 12 m/s', { size: 23, fill: '#152e48' }) +
    KL.svg.arrow(200, 147, 200, 174, '#31557a', 2) +
    '<rect x="33" y="178" width="334" height="57" rx="12" fill="#ede9fe"/>' +
    KL.svg.t(200, 214, '12 m/s × 1 s = 12 m', '12 m/s × 1 s = 12 m', { size: 23, fill: '#152e48' }), 252);

  KL.registerLesson({
    id: 'p7-speed',
    version: 5,
    minutes: 35,
    summary: { vi: 'Bạn chạy xa hơn có chắc là nhanh hơn không? Cách so nhanh chậm cho công bằng, và cách đọc cả một chuyến đi từ một đồ thị.', en: 'Is the runner who goes further really faster? How to compare fairly, and how to read a whole trip from one graph.' },

    terms: [
      { vi: 'tốc độ', en: 'speed' },
      { vi: 'quãng đường', en: 'distance' },
      { vi: 'thời gian', en: 'time' },
      { vi: 'tốc độ trung bình', en: 'average speed' },
      { vi: 'mét trên giây (m/s)', en: 'metres per second (m/s)' },
      { vi: 'ki-lô-mét trên giờ (km/h)', en: 'kilometres per hour (km/h)' },
      { vi: 'đồ thị quãng đường – thời gian', en: 'distance-time graph' },
      { vi: 'độ dốc', en: 'steepness (slope)' },
      { vi: 'đồng hồ bấm giây', en: 'stopwatch' },
      { vi: 'cổng quang điện', en: 'light gate', note: { vi: 'còn gọi là cảm biến quang điện', en: 'also called a photogate' } },
      { vi: 'thiết bị bắn tốc độ', en: 'speed gun' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Đồ thị quãng đường – thời gian', en: 'Distance–time graphs' },
        url: 'https://www.youtube.com/watch?v=eHOB5Vc_MVk' },
      { kind: 'video', lang: 'vi', source: 'BÀI GIẢNG KHOA HỌC TỰ NHIÊN', verified: '2026-11-30',
        title: { vi: 'Đo tốc độ bằng cổng quang điện', en: 'Measuring speed with light gates' },
        url: 'https://www.youtube.com/watch?v=lmwtNbx6R50' },
      { kind: 'video', lang: 'en', source: 'Cognito', verified: '2026-11-30',
        title: { vi: 'Đồ thị quãng đường – thời gian và tốc độ', en: 'Distance–time graphs and speed' },
        url: 'https://www.youtube.com/watch?v=RM02SnuJ0MY' }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Giờ thể dục, cô cho mỗi bạn chạy một đoạn tuỳ thích rồi bấm giờ. An chạy được 60 m hết 15 giây. Bình chạy được 40 m hết 8 giây. Cả lớp tranh cãi xem ai chạy nhanh hơn.', en: 'In PE the teacher lets each pupil run as far as they like and times them. An runs 60 m in 15 seconds. Binh runs 40 m in 8 seconds. The class argues: who ran faster?' },
        figure: { svg: figHook,
          alt: { vi: 'Hai đường chạy: An chạy 60 m hết 15 giây, Bình chạy 40 m hết 8 giây.', en: 'Two lanes: An runs 60 m in 15 seconds, Binh runs 40 m in 8 seconds.' } },
        prompt: { vi: 'Con đoán ai chạy nhanh hơn?', en: 'Who do you think ran faster?' },
        options: [
          { text: { vi: 'An, vì An chạy được quãng đường dài hơn.', en: 'An, because An covered a longer distance.' } },
          { text: { vi: 'Bình.', en: 'Binh.' } },
          { text: { vi: 'Không so được, vì cả quãng đường lẫn thời gian đều khác nhau.', en: 'You cannot tell, because both the distance and the time are different.' } }
        ],
        answer: 1,
        reveal: { vi: 'Bình chạy nhanh hơn, vì tốc độ trung bình của Bình lớn hơn. Ta xem mỗi bạn đi được bao nhiêu mét trong **một giây**. An chạy 60 m : 15 s = 4 m mỗi giây, còn Bình chạy 40 m : 8 s = 5 m mỗi giây. Chạy xa hơn chưa chắc là nhanh hơn, vì An cũng chạy lâu hơn. Hai bạn vẫn so được, chỉ cần đưa về cùng một khoảng thời gian.', en: 'Binh had the higher average speed. Look at how many metres each covers in **one second**: An 60 m / 15 s = 4 m each second; Binh 40 m / 8 s = 5 m each second. Going further does not mean going faster, because An also ran for longer. And you can compare them: just bring both to the same amount of time.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Hai bạn A và B chạy trên đường đua dài 120 m. Con chọn tốc độ, lúc xuất phát, và chọn xem bạn ấy có nghỉ giữa đường hay không. Bấm **Chạy!** rồi nhìn **đồ thị quãng đường – thời gian** bên dưới được vẽ dần. Mỗi điểm cho biết đến giây đó, bạn ấy đã đi được bao nhiêu mét.', en: 'Runners A and B race along a 120 m track. You choose each one\'s speed, start time and whether they rest on the way. Press **Run!** and watch the **distance-time graph** below being drawn: each point tells how many metres that runner has covered by that second.' },
        widget: 'p7-speed/race',
        tasks: [
          { id: 'run', auto: true, text: { vi: 'Cho hai bạn chạy với tốc độ khác nhau. Trên đồ thị, đường của bạn nhanh hơn trông khác thế nào?', en: 'Make the two run at different speeds. On the graph, how does the faster runner\'s line look different?' } },
          { id: 'tie', auto: true, text: { vi: 'Cho một bạn xuất phát muộn hơn bạn kia, nhưng hai bạn vẫn về đích **cùng lúc**. (Gợi ý: thử A chạy 10 m/s, xuất phát lúc 0 s.)', en: 'Make one runner start later than the other, yet both finish AT THE SAME TIME. (Hint: try A at 10 m/s starting at 0 s.)' } },
          { id: 'flat', auto: true, text: { vi: 'Bật "Nghỉ 3 s ở mốc 60 m" cho một bạn rồi chạy. Lúc bạn ấy nghỉ, đồ thị trông thế nào?', en: 'Turn on "Rest 3 s at 60 m" for one runner and run. While resting, what does the graph look like?' } },
          { id: 'read', auto: true, text: { vi: 'Bấm "Đố vui", lúc này tốc độ bị giấu đi. Con chỉ nhìn đồ thị và đoán xem ai nhanh hơn.', en: 'Press "Puzzle": the speeds are hidden. Using only the graph, guess who is faster.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Trong cuộc đua, mọi người chạy **cùng quãng đường**, xuất phát cùng lúc: ai về đích trước là nhanh hơn. Nhưng An và Bình chạy quãng đường khác nhau, thời gian khác nhau. So thế nào cho công bằng?', en: 'In a race everyone runs **the same distance** and starts together: whoever finishes first is faster. But An and Binh ran different distances in different times. How can we compare them fairly?' } },
          { type: 'chain', title: { vi: 'Từ "ai nhanh hơn?" đến tốc độ', en: 'From "who is faster?" to speed' }, items: [
            { svg: picSameDist,
              alt: { vi: 'Hai đường chạy dài bằng nhau, cùng một vạch đích. Đồng hồ của bạn xanh mới chạy một ít, của bạn cam chạy nhiều hơn: bạn xanh nhanh hơn.', en: 'Two lanes of the same length with one finish line. The blue runner\'s stopwatch shows little time, the orange runner\'s shows more: blue is faster.' },
              text: { vi: 'Cách 1: mọi người đi **cùng một quãng đường**. Ai mất ít thời gian hơn thì nhanh hơn, như một cuộc đua.', en: 'Way 1: everyone covers **the same distance**. Whoever takes less time is faster, just like a race.' } },
            { svg: picSameTime,
              alt: { vi: 'Hai đồng hồ chỉ cùng một khoảng thời gian. Bạn xanh đi xa hơn bạn cam nên nhanh hơn.', en: 'Two stopwatches show the same time. The blue runner got further than the orange one, so blue is faster.' },
              text: { vi: 'Cách 2: mọi người đi trong **cùng một khoảng thời gian**. Ai đi được xa hơn thì nhanh hơn.', en: 'Way 2: everyone moves for **the same amount of time**. Whoever gets further is faster.' } },
            { svg: picPerSec,
              alt: { vi: 'An: 60 m chia thành 15 ô, mỗi ô là 1 giây và dài 4 m. Bình: 40 m chia thành 8 ô, mỗi ô dài 5 m. Ô của Bình dài hơn: Bình nhanh hơn.', en: 'An: 60 m split into 15 boxes, each box is 1 second and 4 m long. Binh: 40 m split into 8 boxes, each 5 m long. Binh\'s boxes are longer: Binh is faster.' },
              text: { vi: 'Cả hai đều khác thì đưa về **1 giây**: An đi 4 m mỗi giây, Bình đi 5 m mỗi giây.', en: 'If both differ, bring them to **1 second**: An covers 4 m each second, Binh 5 m each second.' } },
            { svg: picFormula,
              alt: { vi: 'Công thức v = s : t. v là tốc độ, s là quãng đường, t là thời gian.', en: 'The formula v = s / t. v is speed, s is distance, t is time.' },
              text: { vi: 'Quãng đường đi trong một đơn vị thời gian gọi là **tốc độ trung bình**: **v = s : t**.', en: 'The distance covered in one unit of time is called **average speed**: **v = s / t**.' } }
          ] },
          { type: 'check', question: { id: 'c-who', type: 'mcq',
            prompt: { vi: 'Xe A đi 100 m trong 5 s. Xe B đi 150 m trong 10 s. Xe nào nhanh hơn?', en: 'Car A covers 100 m in 5 s. Car B covers 150 m in 10 s. Which car is faster?' },
            options: [
              { text: { vi: 'Xe A', en: 'Car A' }, correct: true, feedback: { vi: 'Mỗi giây, xe A đi 100 : 5 = 20 m, xe B chỉ đi 150 : 10 = 15 m. Xe A nhanh hơn dù đi ít mét hơn.', en: 'Each second car A covers 100 / 5 = 20 m and car B only 150 / 10 = 15 m. Car A is faster even though it covers fewer metres.' } },
              { text: { vi: 'Xe B, vì đi được 150 m, xa hơn', en: 'Car B, because it covers 150 m, further' }, feedback: { vi: 'Xe B đi xa hơn nhưng cũng đi lâu gấp đôi. Phải đưa về cùng 1 giây mới so được, và B chỉ đi 15 m mỗi giây.', en: 'Car B goes further but also takes twice as long. Bring both to 1 second before comparing: B manages only 15 m each second.' } },
              { text: { vi: 'Bằng nhau', en: 'Equally fast' }, feedback: { vi: 'Thử chia: 100 : 5 = 20, còn 150 : 10 = 15. Hai số khác nhau nên hai xe không nhanh như nhau.', en: 'Try dividing: 100 / 5 = 20 and 150 / 10 = 15. The numbers differ, so the cars are not equally fast.' } }
            ],
            explain: { vi: 'So nhanh chậm bằng tốc độ, tức là quãng đường trong 1 giây, chứ không bằng riêng quãng đường hay riêng thời gian.', en: 'Compare speeds, the distance in 1 second, not the distance alone or the time alone.' } } },
          { type: 'chain', title: { vi: 'Vì sao 1 m/s = 3,6 km/h?', en: 'Why is 1 m/s = 3.6 km/h?' }, items: [
            { svg: picUnits,
              alt: { vi: 'Hai ô: m/s là số mét mỗi giây, có hình đồng hồ bấm giây; km/h là số ki-lô-mét mỗi giờ, có hình đồng hồ treo tường.', en: 'Two boxes: m/s is metres each second, with a stopwatch; km/h is kilometres each hour, with a clock.' },
              text: { vi: '**m/s** (mét trên giây): số mét đi được mỗi giây. **km/h**: số ki-lô-mét đi được mỗi giờ.', en: '**m/s** (metres per second): metres covered each second. **km/h**: kilometres covered each hour.' } },
            { svg: picHour,
              alt: { vi: '1 giây đi 1 m. 1 giờ = 60 × 60 = 3600 giây. Vậy 1 giờ đi 3600 m.', en: '1 second: 1 m. 1 hour = 60 × 60 = 3600 seconds. So in 1 hour: 3600 m.' },
              text: { vi: 'Đi 1 m/s: mỗi giây 1 m. Một giờ có 60 × 60 = 3600 giây, nên đi 3600 m.', en: 'At 1 m/s you cover 1 m every second. An hour has 60 × 60 = 3600 seconds, so you cover 3600 m.' } },
            { svg: picConvert,
              alt: { vi: 'Từ m/s sang km/h: nhân 3,6. Từ km/h sang m/s: chia 3,6. Ví dụ 10 m/s = 36 km/h.', en: 'From m/s to km/h: multiply by 3.6. From km/h to m/s: divide by 3.6. Example: 10 m/s = 36 km/h.' },
              text: { vi: '3600 m = 3,6 km, vậy 1 m/s = 3,6 km/h. Sang km/h: **nhân 3,6**. Sang m/s: **chia 3,6**.', en: '3600 m = 3.6 km, so 1 m/s = 3.6 km/h. To km/h: **multiply by 3.6**. To m/s: **divide by 3.6**.' } }
          ] },
          { type: 'callout', kind: 'tip', text: { vi: 'Tự kiểm tra: cùng một tốc độ, số km/h luôn **lớn hơn** số m/s (khoảng 3,6 lần). Đổi xong mà số km/h nhỏ hơn là con đã chia nhầm.', en: 'Check yourself: for the same speed, the km/h number is always **bigger** than the m/s number (about 3.6 times). If yours came out smaller, you divided by mistake.' } },
          { type: 'text', text: { vi: 'Bạn nghỉ 3 s thì tốc độ bằng 0, nên **tốc độ trung bình** nhỏ đi. Nó bằng tổng quãng đường : tổng thời gian, tính cả lúc nghỉ. Đồng hồ tốc độ xe máy chỉ tốc độ **từng lúc**.', en: 'When a runner rests for 3 s, their speed is 0, so the **average speed** for the whole run drops. It equals total distance / total time, rests included. A motorbike speedometer shows the speed **at each moment**.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Tốc độ trung bình là trung bình cộng các tốc độ."** Sai. 60 m với 6 m/s, rồi 60 m với 2 m/s: 120 m : 40 s = 3 m/s, không phải 4. Đoạn chậm **lâu hơn** nên "nặng ký" hơn.', en: '**"Average speed is the mean of the speeds."** Wrong. 60 m at 6 m/s, then 60 m at 2 m/s: 120 m / 40 s = 3 m/s, not 4. The slow part lasts **longer**, so it counts for more.' } },
          { type: 'figure', svg: picAvg,
            alt: { vi: 'Thanh thời gian: đoạn nhanh 6 m/s đi 60 m hết 10 s, đoạn chậm 2 m/s đi 60 m hết 30 s. 120 m : 40 s = 3 m/s, không phải (6 + 2) : 2 = 4.', en: 'A time bar: the fast part, 60 m at 6 m/s, takes 10 s; the slow part, 60 m at 2 m/s, takes 30 s. 120 m / 40 s = 3 m/s, not (6 + 2) / 2 = 4.' } },
          { type: 'chain', title: { vi: 'Đọc đồ thị quãng đường – thời gian', en: 'Reading a distance-time graph' }, items: [
            { svg: picAxes,
              alt: { vi: 'Trục ngang là thời gian, trục đứng là quãng đường đã đi. Một điểm trên đồ thị: đến lúc t đã đi s mét.', en: 'The horizontal axis is time, the vertical axis is distance travelled. One point on the graph: by time t, s metres covered.' },
              text: { vi: 'Trục ngang: thời gian. Trục đứng: **quãng đường đã đi**. Mỗi điểm cho biết: đến lúc ấy, đã đi bao nhiêu mét.', en: 'Across: time. Up: **distance travelled so far**. Each point tells how many metres have been covered by that moment.' } },
            { svg: picSteady,
              alt: { vi: 'Một đường thẳng xiên. Các bậc thang dưới đường cho thấy mỗi giây quãng đường tăng thêm như nhau.', en: 'A straight sloping line. Steps under the line show the distance grows by the same amount each second.' },
              text: { vi: 'Tốc độ không đổi: mỗi giây quãng đường tăng đều, nên đồ thị là **đường thẳng xiên**.', en: 'Steady speed: the distance grows by the same amount each second, so the graph is a **straight sloping line**.' } },
            { svg: picSteeper,
              alt: { vi: 'Hai đường từ gốc: đường dốc là đi nhanh, đường thoải là đi chậm.', en: 'Two lines from the origin: the steep one is fast, the gentle one is slow.' },
              text: { vi: 'Nhanh hơn thì mỗi giây đi nhiều mét hơn: đường **dốc hơn**. Độ dốc cho biết tốc độ.', en: 'Faster means more metres each second: a **steeper** line. The steepness shows the speed.' } },
            { svg: picFlat,
              alt: { vi: 'Đồ thị đi lên, rồi nằm ngang (đứng yên), rồi đi lên tiếp. Một nét đi xuống bị gạch chéo: đồ thị quãng đường đã đi không đi xuống. (Đồ thị "khoảng cách tới nhà" là đồ thị khác: đoạn đi về làm nó đi xuống. Luôn đọc tên trục.)', en: 'The graph rises, then is flat (standing still), then rises again. A line going down is crossed out: a graph of distance travelled never goes down. (A graph of "distance from home" is a different graph: the trip back makes it go down. Always read the axis labels.)' },
              text: { vi: 'Đứng yên: quãng đường không tăng, đồ thị **nằm ngang**. Mét đã đi không mất đi, nên đồ thị **không đi xuống**.', en: 'Standing still: the distance does not grow, so the graph is **flat**. Metres already covered are not lost, so it **never goes down**.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Đồ thị đi lên là xe đang lên dốc."** Sai. Đồ thị không phải bức vẽ con đường. Xe chạy trên đường bằng vẫn có đồ thị đi lên, vì quãng đường đã đi cứ tăng. Luôn đọc tên trục!', en: '**"A rising graph means the car is going uphill."** Wrong. The graph is not a drawing of the road. A car on flat ground still has a rising graph, because its distance keeps growing. Always read the axis labels!' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Đường nằm cao hơn là nhanh hơn."** Sai. Cao hơn chỉ là đã đi được nhiều hơn (có thể vì xuất phát sớm). Nhanh hơn là **dốc hơn**.', en: '**"The higher line is faster."** Wrong. Higher only means more distance so far (perhaps from an earlier start). Faster means **steeper**.' } },
          { type: 'check', question: { id: 'c-higher', type: 'mcq', figure: { svg: figHigher,
              alt: { vi: 'Đồ thị của hai bạn. A xuất phát lúc 0 s, đường thoải. B xuất phát lúc 20 s, đường dốc hơn. Ở giây 25, đường A nằm cao hơn đường B.', en: 'Graph of two runners: A starts at 0 s with a gentle line. B starts at 20 s with a steeper line. At second 25, line A is higher than line B.' } },
            prompt: { vi: 'Nhìn đồ thị, ở giây thứ 25 ai đang chạy nhanh hơn?', en: 'Look at the graph. At second 25, who is running faster?' },
            options: [
              { text: { vi: 'A, vì đường của A đang nằm cao hơn', en: 'A, because A\'s line is higher' }, feedback: { vi: 'A nằm cao hơn vì A đã chạy từ giây 0 nên đi được nhiều mét hơn. Nhưng mỗi giây A chỉ thêm một chút, vì đường của A thoải hơn.', en: 'A is higher because A has been running since second 0 and has covered more metres. But A climbs only a little each second: A\'s line is gentler.' } },
              { text: { vi: 'B, vì đường của B dốc hơn', en: 'B, because B\'s line is steeper' }, correct: true, feedback: { vi: 'Mỗi giây B đi thêm 5 m, còn A chỉ thêm 2 m. Đường dốc hơn là nhanh hơn, dù lúc này B còn ở phía sau.', en: 'Each second B adds 5 m and A only 2 m. The steeper line is faster, even though B is still behind right now.' } },
              { text: { vi: 'Bằng nhau, vì hai đường sau này cắt nhau', en: 'Equal, because the lines cross later' }, feedback: { vi: 'Chỗ hai đường cắt nhau là lúc hai bạn ở cùng một chỗ, không phải lúc hai bạn cùng tốc độ. Tốc độ thì nhìn ở độ dốc.', en: 'Where the lines cross the runners are at the same place, not going at the same speed. Speed is read from the steepness.' } }
            ],
            explain: { vi: 'Trên đồ thị quãng đường – thời gian, độ cao cho biết đã đi bao xa, còn độ dốc cho biết đang đi nhanh hay chậm.', en: 'On a distance-time graph, height tells how far you have gone; steepness tells how fast you are going.' } } },
          { type: 'figure', svg: picMeasure,
            alt: { vi: 'Ba cách đo. Đồng hồ bấm giây và thước dây: dễ dùng nhưng tay người bấm hơi trễ. Cổng quang điện 1 và 2 nối với đồng hồ hiện số: tự bắt đầu và dừng đếm, chính xác hơn. Thiết bị bắn tốc độ: phát sóng tới xe, nhận sóng dội lại và tính ra tốc độ ngay lúc đó.', en: 'Three ways to measure. Stopwatch and tape: easy, but fingers press a bit late. Light gates 1 and 2 linked to a digital timer: start and stop the count by themselves, more accurate. Speed gun: sends waves to the vehicle, picks up the echo and works out the speed at that moment.' },
            caption: { vi: 'Đo tốc độ là đo quãng đường và thời gian. **Cổng quang điện** tự đếm giờ khi vật chắn tia sáng ở cổng 1 rồi cổng 2. Cảnh sát dùng **thiết bị bắn tốc độ**.', en: 'Measuring speed means measuring distance and time. **Light gates** count by themselves as the object blocks the beam at gate 1, then gate 2. Police use a **speed gun**.' } },
          { type: 'callout', kind: 'model', text: { vi: 'Trong thí nghiệm, hai bạn chạy đều và dừng **ngay tức khắc**. Đó là mô hình đơn giản hoá: người thật cần vài giây để tăng tốc, giảm tốc, nên đồ thị thật cong ở đó. Số liệu tốc độ chỉ là minh hoạ.', en: 'In the lab, the runners move steadily and stop **instantly**. That is a simplified model: real people need a few seconds to speed up and slow down, so a real graph curves there. The speeds are illustrative numbers.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap2,
          alt: { vi: 'Sơ đồ: TỐC ĐỘ ở giữa. Năm nhánh: so trong cùng quãng đường hoặc cùng thời gian; v = s : t; 1 m/s = 3,6 km/h; tốc độ trung bình bằng tổng quãng đường chia tổng thời gian (đoạn 2 m/s kéo dài hơn đoạn 6 m/s); đồ thị quãng đường – thời gian: dốc hơn là nhanh hơn, nằm ngang là đứng yên.', en: 'Diagram: SPEED in the middle. Five branches: compare over the same distance or the same time; v = s / t; 1 m/s = 3.6 km/h; average speed is total distance over total time (the 2 m/s part lasts longer than the 6 m/s part); distance-time graph: steeper is faster, flat is standing still.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: speedBridge, alt: {"vi": "Đọc 24 m trong 2 s được 12 m/s. Tốc độ này nhân 1 s cho 12 m trước khi phanh.", "en": "24 m in 2 s gives 12 m/s. Multiply by 1 s to get the 12 m travelled before braking."}, text: {"vi": "Đọc đồ thị rồi tính đoạn xe đi trước khi phanh.", "en": "Read the graph, then find how far the vehicle goes before braking."} },
          { svg: picSameTime, alt: { vi: 'Cùng thời gian, ai đi xa hơn thì nhanh hơn.', en: 'Same time: whoever goes further is faster.' },
            text: { vi: 'So nhanh chậm: cùng thời gian, hoặc cùng quãng đường.', en: 'To compare, use the same time or the same distance.' } },
          { svg: picFormula, alt: { vi: 'v = s : t.', en: 'v = s / t.' },
            text: { vi: 'Tốc độ: quãng đường mỗi đơn vị thời gian. v = s : t', en: 'Speed: distance per unit of time. v = s / t' } },
          { svg: picConvert, alt: { vi: 'm/s nhân 3,6 ra km/h; km/h chia 3,6 ra m/s.', en: 'm/s times 3.6 gives km/h; km/h divided by 3.6 gives m/s.' },
            text: { vi: '1 m/s = 3,6 km/h, vì 1 giờ = 3600 s.', en: '1 m/s = 3.6 km/h, because 1 hour = 3600 s.' } },
          { svg: picAvg, alt: { vi: '120 m trong 40 s là 3 m/s.', en: '120 m in 40 s is 3 m/s.' },
            text: { vi: 'Tốc độ trung bình = tổng quãng đường : tổng thời gian.', en: 'Average speed = total distance / total time.' } },
          { svg: picFlat, alt: { vi: 'Đồ thị dốc, rồi nằm ngang, rồi thoải; không bao giờ đi xuống.', en: 'A graph that is steep, then flat, then gentle; it never goes down.' },
            text: { vi: 'Đồ thị: dốc hơn là nhanh hơn, nằm ngang là đứng yên.', en: 'Graph: steeper is faster, flat is standing still.' } }
        ],
        links: [
          { lesson: 'p7-braking', note: { vi: 'Bài sau dùng v = s : t theo chiều ngược lại: trong 1 giây chưa kịp phanh, xe vẫn đi được s = v × t.', en: 'The next lesson uses v = s / t the other way round: in the 1 second before braking, the car still covers s = v × t.' } }
        ]
      },
      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-fair', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Muốn biết bạn Hoa đạp xe nhanh hơn hay bạn Lan đạp xe nhanh hơn, con cần biết tối thiểu những gì?', en: 'To find out whether Hoa or Lan cycles faster, what do you need to know at the very least?' },
            options: [
              { text: { vi: 'Quãng đường và thời gian của mỗi bạn', en: 'Each girl\'s distance and time' }, correct: true, feedback: { vi: 'Có cả hai thì tính được mỗi bạn đi bao nhiêu mét trong một giây, rồi so.', en: 'With both, you can work out how many metres each covers in one second, then compare.' } },
              { text: { vi: 'Chỉ cần biết bạn nào đã đạp được quãng đường xa hơn', en: 'Only which of them cycled the longer distance' }, feedback: { vi: 'Bạn đi xa hơn có thể chỉ vì đạp lâu hơn. Con nhớ An trong bài mở đầu chạy xa hơn mà vẫn chậm hơn Bình.', en: 'The one who went further may simply have cycled for longer. In the opening story An ran further yet was slower than Binh.' } },
              { text: { vi: 'Chỉ cần biết bạn nào đạp trong thời gian ngắn hơn', en: 'Only which of them cycled for the shorter time' }, feedback: { vi: 'Đạp ít thời gian hơn không có nghĩa là nhanh hơn, nếu bạn đó cũng đi được ít đường hơn.', en: 'Cycling for less time does not mean faster if she also covered less ground.' } },
              { text: { vi: 'Chỉ cần biết xe đạp của bạn nào to hơn và nặng hơn', en: 'Only whose bike is bigger and heavier' }, feedback: { vi: 'Kích thước xe không cho biết xe đi nhanh hay chậm. Tốc độ chỉ tính từ quãng đường và thời gian.', en: 'The size of a bike says nothing about how fast it went. Speed comes only from distance and time.' } }
            ],
            explain: { vi: 'Tốc độ cần đủ hai thông tin: quãng đường và thời gian. Thiếu một trong hai thì chưa so được.', en: 'Speed needs two pieces of information: distance and time. Missing either one, you cannot compare.' } },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Minh nói: "Hôm qua xe máy của chú tớ đi 90 km, còn tớ đạp xe đi 15 km. Vậy xe máy nhanh gấp 6 lần xe đạp." Lập luận này sai ở đâu?', en: 'Minh says: "Yesterday my uncle\'s motorbike went 90 km and I cycled 15 km. So the motorbike is 6 times faster than the bike." What is wrong with this reasoning?' },
            options: [
              { text: { vi: 'Minh chưa biết hai xe đi trong bao lâu nên chưa so được', en: 'Minh does not know how long each one travelled, so he cannot compare yet' }, correct: true, feedback: { vi: 'Nếu chú đi 90 km trong 3 giờ (30 km/h) còn Minh đi 15 km trong 1 giờ (15 km/h) thì xe máy chỉ nhanh gấp đôi. Thiếu thời gian là thiếu một nửa thông tin.', en: 'If the uncle rode 90 km in 3 hours (30 km/h) and Minh rode 15 km in 1 hour (15 km/h), the motorbike is only twice as fast. Without the times, half the information is missing.' } },
              { text: { vi: 'Không sai: 90 : 15 = 6 nên xe máy nhanh gấp 6 lần xe đạp', en: 'Nothing wrong: 90 / 15 = 6, so the motorbike is 6 times faster than the bike' }, feedback: { vi: 'Phép chia đúng, nhưng nó so quãng đường chứ không so tốc độ. Chỉ khi hai xe đi trong cùng thời gian thì tỉ số quãng đường mới bằng tỉ số tốc độ.', en: 'The division is right, but it compares distances, not speeds. Only if both travelled for the same time would the distance ratio equal the speed ratio.' } },
              { text: { vi: 'Sai vì xe máy chỉ nhanh hơn xe đạp 3 lần, không phải 6 lần', en: 'Wrong because a motorbike is only 3 times faster than a bike, not 6 times' }, feedback: { vi: 'Con số 3 lần cũng là đoán: tốc độ tuỳ từng lúc, từng con đường, và xe máy kẹt xe còn có thể chậm hơn xe đạp.', en: 'The 3 times figure is a guess too: speed depends on the moment and the road, and a motorbike stuck in traffic can even be slower than a bike.' } }
            ],
            explain: { vi: 'Quãng đường lớn hơn chưa chắc là tốc độ lớn hơn. Con luôn nhớ hỏi "trong bao lâu?".', en: 'A bigger distance does not guarantee a bigger speed. Always ask: in how long?' } },

          { id: 'p-convert', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một con báo chạy với tốc độ 15 m/s. Tốc độ này bằng bao nhiêu km/h?', en: 'A leopard runs at 15 m/s. What is this speed in km/h?' },
            answer: 54, tolerance: 0.01, unit: { vi: 'km/h', en: 'km/h' },
            commonErrors: [
              { value: 4.1667, feedback: { vi: 'Con đã chia cho 3,6. Con nhớ là một giờ dài hơn một giây rất nhiều, nên số km/h phải lớn hơn số m/s. Vì vậy phải nhân với 3,6.', en: 'You divided by 3.6. Remember: an hour is much longer than a second, so the km/h number must be bigger. Multiply by 3.6.' } },
              { value: 15, feedback: { vi: 'Đổi đơn vị thì con số phải thay đổi. 15 m/s nghĩa là mỗi giây đi 15 m, còn mỗi giờ thì đi xa hơn nhiều.', en: 'Changing the unit changes the number: 15 m/s is 15 m each second, and much further each hour.' } },
              { value: 54000, feedback: { vi: 'Đó là số mét đi được trong một giờ. Con đổi ra ki-lô-mét thì 54 000 m = 54 km.', en: 'That is the number of metres in one hour. In kilometres: 54 000 m = 54 km.' } }
            ],
            wrongFeedback: { vi: 'Mỗi giây đi 15 m, và một giờ có 3600 giây. Vậy một giờ đi được bao nhiêu mét, tức là bao nhiêu ki-lô-mét?', en: 'Each second 15 m. An hour has 3600 seconds. So how many metres in an hour, and how many kilometres is that?' },
            explain: { vi: '15 m/s × 3,6 = 54 km/h (vì 15 × 3600 = 54 000 m = 54 km mỗi giờ).', en: '15 m/s × 3.6 = 54 km/h (because 15 × 3600 = 54 000 m = 54 km each hour).' } },

          { id: 'p-average', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Bạn Tú đi bộ 600 m đầu hết 5 phút, rồi chạy 600 m tiếp theo hết 3 phút. Tốc độ trung bình trên cả 1200 m là bao nhiêu mét mỗi phút?', en: 'Tu walks the first 600 m in 5 minutes, then runs the next 600 m in 3 minutes. What is the average speed over the whole 1200 m, in metres per minute?' },
            answer: 150, tolerance: 0.01, unit: { vi: 'm/phút', en: 'm/min' },
            commonErrors: [
              { value: 160, feedback: { vi: 'Con đã lấy trung bình cộng (120 + 200) : 2 = 160. Nhưng Tú đi chậm trong 5 phút, lâu hơn đoạn nhanh 3 phút, nên phải lấy tổng quãng đường chia cho tổng thời gian.', en: 'You took the mean (120 + 200) / 2 = 160. But Tu was slow for 5 minutes, longer than the 3 fast minutes, so divide total distance by total time.' } },
              { value: 240, feedback: { vi: 'Phép chia 1200 : 5 = 240 mới dùng thời gian của đoạn đầu. Tổng thời gian là 5 + 3 = 8 phút.', en: '1200 / 5 = 240: you divided by the first part\'s time only. The total time is 5 + 3 = 8 minutes.' } }
            ],
            wrongFeedback: { vi: 'Tổng quãng đường là bao nhiêu, tổng thời gian là bao nhiêu? Tốc độ trung bình là thương của hai số đó.', en: 'What is the total distance? What is the total time? The average speed is one divided by the other.' },
            explain: { vi: '1200 m : 8 phút = 150 m/phút. Thấp hơn 160 vì Tú dành nhiều thời gian hơn cho đoạn đi chậm.', en: '1200 m / 8 min = 150 m/min. Below 160 because Tu spent more time on the slow part.' } },

          { id: 'p-late', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Trên đồ thị quãng đường – thời gian, A chạy đều từ giây 0. Nếu B chạy **cùng tốc độ** với A nhưng xuất phát muộn 3 s, đường của B sẽ thế nào so với đường của A?', en: 'On a distance-time graph, A runs steadily from second 0. If B runs at **the same speed** as A but starts 3 s later, how does B\'s line compare with A\'s?' },
            options: [
              { text: { vi: 'Song song với đường A, dịch phải 3 s', en: 'Parallel to A\'s line, shifted 3 s right' }, correct: true, feedback: { vi: 'Cùng tốc độ thì cùng độ dốc. Xuất phát muộn thì đường nằm ngang ở 0 thêm 3 s rồi mới đi lên.', en: 'Same speed means same steepness; a late start means it stays flat at 0 for 3 more seconds before rising.' } },
              { text: { vi: 'Dốc hơn đường của A, vì B phải chạy nhanh lên để đuổi theo', en: 'Steeper than A\'s, because B has to speed up to catch up' }, feedback: { vi: 'Muốn đuổi kịp thì B phải chạy nhanh hơn. Nhưng đề bài nói B chạy cùng tốc độ, nên độ dốc như nhau và B không bao giờ đuổi kịp A.', en: 'To catch up B would need to run faster. But B runs at the same speed, so the steepness is the same and B never catches up.' } },
              { text: { vi: 'Thoải hơn đường của A, vì B xuất phát muộn nên đi chậm hơn', en: 'Gentler than A\'s, because B started late and so moves slower' }, feedback: { vi: 'Xuất phát muộn không làm chậm đi. Khi đã chạy, B đi bao nhiêu mét mỗi giây thì độ dốc như vậy, giống hệt A.', en: 'Starting late does not make you slower. Once running, B covers the same metres each second as A, so the steepness is the same.' } }
            ],
            explain: { vi: 'Độ dốc chỉ phụ thuộc tốc độ. Lúc xuất phát chỉ làm đường dịch sang trái hay sang phải.', en: 'Steepness depends only on speed. The start time only shifts the line left or right.' } },

          { id: 'p-shape', type: 'classify', kind: 'explain',
            prompt: { vi: 'Mỗi đoạn đồ thị quãng đường – thời gian (hoặc tình huống) dưới đây cho biết vật đang làm gì? Con coi các đoạn đồ thị đều vẽ trên cùng một hệ trục, cùng thang đo.', en: 'What does each piece of distance-time graph (or situation) tell you about the motion? The graph pieces are drawn on the same axes with the same scale.' },
            buckets: [
              { id: 'fast', label: { vi: 'Đang đi nhanh', en: 'Moving fast' } },
              { id: 'slow', label: { vi: 'Đang đi chậm', en: 'Moving slowly' } },
              { id: 'still', label: { vi: 'Đứng yên', en: 'Standing still' } },
              { id: 'never', label: { vi: 'Không thể có (với quãng đường đã đi)', en: 'Impossible (for distance travelled)' } }
            ],
            items: [
              { text: { vi: 'Đoạn thẳng rất dốc', en: 'A very steep straight piece' }, bucket: 'fast', feedback: { vi: 'Đoạn rất dốc thì mỗi giây quãng đường tăng nhiều.', en: 'Very steep: the distance grows a lot each second.' } },
              { text: { vi: 'Đoạn thẳng thoai thoải', en: 'A gently sloping straight piece' }, bucket: 'slow', feedback: { vi: 'Đoạn thoải thì mỗi giây quãng đường chỉ tăng một chút.', en: 'Gentle: the distance grows only a little each second.' } },
              { text: { vi: 'Đoạn nằm ngang', en: 'A flat piece' }, bucket: 'still', feedback: { vi: 'Đoạn nằm ngang là lúc thời gian trôi mà quãng đường không tăng.', en: 'Flat: time passes but the distance does not grow.' } },
              { text: { vi: 'Đoạn đi xuống', en: 'A piece going down' }, bucket: 'never', feedback: { vi: 'Đi xuống nghĩa là quãng đường đã đi bị giảm, mà mét đã đi rồi thì không mất đi. (Đồ thị "khoảng cách tới nhà" thì khác, vì đi về làm nó đi xuống.)', en: 'Going down would mean the distance travelled shrinks, but metres already covered are not lost. (A graph of "distance from home" is different: walking back makes it go down.)' } },
              { text: { vi: 'Xe dừng chờ đèn đỏ', en: 'A car waiting at a red light' }, bucket: 'still', feedback: { vi: 'Lúc chờ đèn, xe không đi thêm mét nào, nên đồ thị nằm ngang.', en: 'While waiting, the car covers no extra metres: the graph is flat.' } },
              { text: { vi: 'Đoạn thẳng đứng (thời gian không đổi mà quãng đường tăng)', en: 'A vertical piece (distance grows with no time passing)' }, bucket: 'never', feedback: { vi: 'Đi được một quãng mà không mất chút thời gian nào thì tốc độ lớn vô hạn. Không vật nào làm được.', en: 'Covering distance in no time at all would need infinite speed. Nothing can do that.' } }
            ],
            explain: { vi: 'Dốc nhiều là nhanh, dốc ít là chậm, nằm ngang là đứng yên. Với quãng đường đã đi, đi xuống hay thẳng đứng đều không thể có.', en: 'Steep: fast. Gentle: slow. Flat: still. For distance travelled, going down or vertical is impossible.' } },

          { id: 'p-gate', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Khi đo thời gian một viên bi lăn qua đoạn 50 cm, vì sao dùng cổng quang điện thường chính xác hơn bấm đồng hồ bằng tay?', en: 'When timing a marble rolling across 50 cm, why are light gates usually more accurate than a hand stopwatch?' },
            options: [
              { text: { vi: 'Cổng tự đếm đúng lúc bi chắn tia sáng, không chờ tay người bấm', en: 'The gate counts exactly when the marble blocks the beam, with no wait for a finger' }, correct: true, feedback: { vi: 'Tay người bấm trễ khoảng một phần mười giây hoặc hơn, và mỗi lần trễ một khác. Với thời gian ngắn, sai lệch đó rất đáng kể.', en: 'Human fingers press a tenth of a second late or more, differently each time. For short times that error matters a lot.' } },
              { text: { vi: 'Cổng quang điện làm viên bi lăn đều hơn nên số đo ổn định hơn', en: 'Light gates make the marble roll more steadily, so the reading is steadier' }, feedback: { vi: 'Cổng chỉ "nhìn" viên bi đi qua, không đẩy hay giữ nó. Chuyển động của viên bi không đổi.', en: 'The gates only "see" the marble pass; they do not push or hold it. The motion is unchanged.' } },
              { text: { vi: 'Cổng quang điện đo quãng đường bằng tia sáng, còn đồng hồ tay mới đo thời gian', en: 'Light gates measure the distance with a light beam, while only the hand stopwatch measures time' }, feedback: { vi: 'Ngược lại, quãng đường là khoảng cách giữa hai cổng, do con đặt và đo bằng thước. Còn cổng cùng đồng hồ hiện số mới đo thời gian.', en: 'The other way round: the distance is the gap between the gates, set and measured with a ruler; the gates and digital timer measure the time.' } }
            ],
            explain: { vi: 'Đo tốc độ luôn cần quãng đường và thời gian. Dụng cụ càng ít phụ thuộc phản xạ của người thì kết quả càng tin cậy.', en: 'Measuring speed always needs distance and time. The less a tool relies on human reflexes, the more reliable the result.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Tốc độ có mặt khắp nơi ngoài đường, như biển báo, đồng hồ trên xe, hay ứng dụng bản đồ báo "còn 12 phút". Con hãy dùng những gì vừa hiểu để trả lời các câu sau.', en: 'Speed is everywhere on the road: signs, the dial on a vehicle, a map app saying "12 minutes left". Use what you have just understood.' },
        figure: { svg: figTrip,
          alt: { vi: 'Đồ thị quãng đường – thời gian của một bạn đi học: đoạn P đi lên trong 6 phút đầu, đoạn Q nằm ngang từ phút 6 đến phút 9, đoạn R đi lên dốc hơn từ phút 9 đến phút 13.', en: 'Distance-time graph of a trip to school: part P rises during the first 6 minutes, part Q is flat from minute 6 to 9, part R rises more steeply from minute 9 to 13.' },
          caption: { vi: 'Đồ thị chuyến đi học của bạn Vy (số minh hoạ).', en: 'Graph of Vy\'s trip to school (illustrative numbers).' } },
        questions: [
          {
            "id": "a-graph-reaction",
            "type": "mcq",
            "kind": "connect",
            "prompt": {
              "vi": "Xe đi đều như trên đồ thị. Sau 1 giây mà người lái chưa đạp phanh, xe đã đi được bao xa?",
              "en": "The vehicle moves steadily as shown. How far does it travel in 1 second before the driver brakes?"
            },
            "options": [
              {
                "text": {
                  "vi": "12 m",
                  "en": "12 m"
                },
                "feedback": {
                  "vi": "Đồ thị cho 24 m trong 2 s. Mỗi giây xe đi 12 m.",
                  "en": "The graph shows 24 m in 2 s. The vehicle travels 12 m each second."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "24 m",
                  "en": "24 m"
                },
                "feedback": {
                  "vi": "24 m là quãng đường của cả 2 giây trên đồ thị.",
                  "en": "24 m is the distance over both seconds shown."
                }
              },
              {
                "text": {
                  "vi": "48 m",
                  "en": "48 m"
                },
                "feedback": {
                  "vi": "Muốn tìm quãng đường trong một giây, chia 24 m cho 2 thay vì nhân.",
                  "en": "For the distance in one second, divide 24 m by 2 instead of multiplying."
                }
              }
            ],
            "explain": {
              "vi": "Đọc 24 m trong 2 s để tìm 12 m/s. Trong giây phản ứng, xe đi 12 m.",
              "en": "Read 24 m in 2 s to find 12 m/s. In one second of reaction time the vehicle travels 12 m."
            },
            "figure": { svg: bridgeGraph, alt: {"vi": "Đồ thị đi thẳng từ 0 m lúc 0 s đến 24 m lúc 2 s.", "en": "A straight line from 0 m at 0 s to 24 m at 2 s."} }
          },
          { id: 'a-trip', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Nhìn đồ thị chuyến đi học của Vy, câu chuyện nào đúng với chuyến đi?', en: 'Look at the graph of Vy\'s trip. Which story fits it?' },
            options: [
              { text: { vi: 'Vy đi bộ, dừng 3 phút, rồi đi nhanh hơn', en: 'Vy walks, stops for 3 minutes, then moves faster' }, correct: true, feedback: { vi: 'Đoạn P đi lên, tức là Vy đang đi. Đoạn Q nằm ngang 3 phút, tức là Vy đứng yên. Đoạn R dốc hơn P, tức là Vy đi nhanh hơn (720 m trong 4 phút, còn P là 480 m trong 6 phút).', en: 'P rises: moving. Q is flat for 3 minutes: standing still. R is steeper than P: faster (720 m in 4 minutes against 480 m in 6 minutes).' } },
              { text: { vi: 'Vy đi lên dốc, đi trên đoạn bằng phẳng, rồi leo một con dốc cao hơn', en: 'Vy walks uphill, then along a flat stretch, then up a steeper hill' }, feedback: { vi: 'Đây là đọc đồ thị như bức vẽ con đường. Đoạn nằm ngang không phải đường bằng, mà là lúc quãng đường không tăng, tức là Vy đứng yên.', en: 'This reads the graph as a picture of the road. The flat part is not flat ground; it is when the distance stops growing: Vy is standing still.' } },
              { text: { vi: 'Vy đi nhanh lúc đầu, rồi đi chậm dần đến trường', en: 'Vy goes fast at first and gradually slows down on the way' }, feedback: { vi: 'Đoạn cuối R còn dốc hơn đoạn đầu P, nên lúc cuối Vy đi nhanh hơn chứ không chậm hơn.', en: 'The last part R is steeper than the first part P, so Vy was faster at the end, not slower.' } }
            ],
            explain: { vi: 'Con đọc đồ thị theo từng đoạn. Đi lên là đang đi, dốc hơn là nhanh hơn, nằm ngang là đứng yên.', en: 'Read the graph piece by piece: rising is moving, steeper is faster, flat is standing still.' } },

          { id: 'a-read-speed', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Con nhìn lại đồ thị chuyến đi học của Vy. Ở đoạn R (từ phút 9 đến phút 13, quãng đường từ 480 m lên 1200 m), Vy đi với tốc độ bao nhiêu mét mỗi phút?', en: 'Look at Vy\'s graph again. On part R (minute 9 to minute 13, distance from 480 m up to 1200 m), how many metres per minute does Vy go?' },
            answer: 180, tolerance: 0, unit: { vi: 'm/phút', en: 'm/min' },
            commonErrors: [
              { value: 80, feedback: { vi: '80 m/phút là tốc độ ở đoạn P (480 m trong 6 phút). Câu hỏi hỏi về đoạn R.', en: '80 m/min is the speed on part P (480 m in 6 minutes). The question is about part R.' } },
              { value: 720, feedback: { vi: '720 m là quãng đường đi được ở đoạn R. Muốn có tốc độ, con phải chia cho thời gian đi đoạn đó.', en: '720 m is the distance covered on part R. Speed means dividing by the time that part took.' } },
              { value: 300, feedback: { vi: 'Phép chia 1200 : 4 lấy cả quãng đường từ nhà. Con chỉ nên lấy phần tăng thêm trên đoạn R, tức là 1200 trừ 480.', en: '1200 / 4 uses the whole distance from home. Use only the increase over part R: 1200 minus 480.' } }
            ],
            wrongFeedback: { vi: 'Lấy phần quãng đường tăng thêm ở đoạn R, chia cho thời gian của đoạn R.', en: 'Take the extra distance gained on part R and divide by the time of part R.' },
            explain: { vi: 'Ở đoạn R, quãng đường tăng 1200 − 480 = 720 m trong 13 − 9 = 4 phút, nên tốc độ là 720 : 4 = 180 m/phút (= 10,8 km/h). Đọc độ dốc chính là lấy phần quãng đường tăng thêm chia cho phần thời gian đã trôi (Δs : Δt).', en: 'On part R the distance grows 1200 − 480 = 720 m in 13 − 9 = 4 minutes, so the speed is 720 / 4 = 180 m/min (= 10.8 km/h). Reading the slope means computing change in distance over change in time.' } },

          { id: 'a-sign', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Một đoạn đường có biển giới hạn tốc độ 50 km/h. Thiết bị bắn tốc độ đo được một xe máy đang đi 15 m/s. Xe máy có vượt quá tốc độ cho phép không?', en: 'A road has a 50 km/h speed limit sign. A speed gun measures a motorbike at 15 m/s. Is the motorbike over the limit?' },
            options: [
              { text: { vi: 'Có, vì 15 m/s = 54 km/h, hơn 50', en: 'Yes, because 15 m/s = 54 km/h, over 50' }, correct: true, feedback: { vi: 'Phải đổi về cùng một đơn vị rồi mới so được. 15 × 3,6 = 54 km/h.', en: 'Convert to the same unit before comparing: 15 × 3.6 = 54 km/h.' } },
              { text: { vi: 'Không, vì 15 nhỏ hơn 50 rất nhiều nên xe còn chạy chậm', en: 'No, because 15 is much smaller than 50, so the bike is going slowly' }, feedback: { vi: 'So 15 với 50 là so hai số khác đơn vị, giống như so 15 mét với 50 xăng-ti-mét. Con đổi 15 m/s ra km/h trước đã.', en: 'Comparing 15 with 50 mixes units, like comparing 15 metres with 50 centimetres. Convert 15 m/s to km/h first.' } },
              { text: { vi: 'Không, vì 15 m/s đổi ra chỉ khoảng 4 km/h, rất chậm', en: 'No, because 15 m/s converts to only about 4 km/h, very slow' }, feedback: { vi: 'Đó là chia cho 3,6 thay vì nhân. 15 m/s nghĩa là mỗi giây đi 15 m, nhanh hơn người đi bộ (khoảng 1 – 2 m/s) rất nhiều, nên không thể chỉ 4 km/h.', en: 'That divides by 3.6 instead of multiplying. 15 m/s is 15 m each second, far faster than walking (about 1-2 m/s), so it cannot be just 4 km/h.' } }
            ],
            explain: { vi: 'Hai tốc độ chỉ so được khi cùng đơn vị. Muốn đổi m/s sang km/h thì nhân với 3,6.', en: 'Two speeds can only be compared in the same unit. From m/s to km/h: multiply by 3.6.' } },

          { id: 'a-speedo', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Bố chở con đi 6 km hết 15 phút. Trên đường, có lúc đồng hồ tốc độ chỉ 40 km/h. Vì sao tốc độ trung bình của cả chuyến chỉ khoảng 24 km/h?', en: 'Dad drives you 6 km in 15 minutes. At times the speedometer shows 40 km/h. Why is the average speed of the trip only about 24 km/h?' },
            options: [
              { text: { vi: 'Vì có lúc xe chậm hoặc dừng (đèn đỏ, đông xe), mà lúc đó vẫn tính thời gian', en: 'Because at times the car went slowly or stopped (red lights, traffic), and that time still counts' }, correct: true, feedback: { vi: '6 km trong 15 phút (một phần tư giờ) là 24 km/h. Những lúc dừng vẫn tính vào thời gian, nên kéo trung bình xuống.', en: '6 km in 15 minutes (a quarter of an hour) is 24 km/h. The stops still count as time, so they pull the average down.' } },
              { text: { vi: 'Vì đồng hồ tốc độ chỉ đúng khi xe chạy nhanh, còn lúc xe chạy chậm thì nó đo sai', en: 'Because the speedometer is right only when the car goes fast and reads wrong when it goes slowly' }, feedback: { vi: 'Đồng hồ không đo sai lúc chậm. Nó chỉ tốc độ ở từng lúc, còn tốc độ trung bình thì gộp cả lúc nhanh, lúc chậm, lúc dừng.', en: 'The dial is not wrong at low speed. The speedometer shows the speed at each moment; the average mixes the fast, slow and stopped moments.' } },
              { text: { vi: 'Vì tốc độ trung bình luôn bằng đúng một nửa tốc độ lớn nhất trong chuyến đi', en: 'Because the average speed is always exactly half of the top speed of the trip' }, feedback: { vi: 'Không có quy tắc đó. Nếu xe chạy đều 40 km/h suốt đường thì trung bình cũng là 40 km/h.', en: 'There is no such rule. If the car went at a steady 40 km/h the whole way, the average would be 40 km/h too.' } }
            ],
            explain: { vi: 'Đồng hồ tốc độ cho biết tốc độ ở từng thời điểm. Còn tốc độ trung bình bằng tổng quãng đường chia cho tổng thời gian.', en: 'A speedometer gives the speed at each moment. Average speed = total distance / total time.' } }
        ],
        mission: { vi: 'Con hãy đo tốc độ đi bộ của mình. Ở sân nhà hoặc sân trường, nhờ người lớn đo một đoạn thẳng 20 m bằng thước dây. Con đi bình thường qua đoạn đó và nhờ người khác bấm giờ. Tính ra m/s rồi đổi sang km/h. Sau đó thử lại khi đi thật nhanh (đừng chạy trên nền trơn). Tốc độ thay đổi bao nhiêu?', en: 'Measure your walking speed. In a yard or schoolyard, ask an adult to mark a straight 20 m with a tape measure. Walk normally along it while someone times you. Work out m/s, then km/h. Try again walking as fast as you can (do not run on slippery ground). How much does your speed change?' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'what', front: { vi: 'Tốc độ là gì? Tính bằng cách nào?', en: 'What is speed? How do you work it out?' },
            back: { vi: 'Là quãng đường đi được trong một đơn vị thời gian. Ta lấy quãng đường chia cho thời gian, viết là v = s : t.', en: 'The distance covered in one unit of time. Divide distance by time: v = s / t.' } },
          { id: 'fair', front: { vi: 'An chạy xa hơn Bình. Đã đủ để nói An nhanh hơn chưa? Vì sao?', en: 'An ran further than Binh. Is that enough to say An is faster? Why?' },
            back: { vi: 'Chưa. Phải biết cả thời gian, vì An có thể chạy lâu hơn. So trong cùng thời gian (hoặc cùng quãng đường) mới công bằng.', en: 'No. You also need the times: An may have run for longer. Compare over the same time (or the same distance) to be fair.' } },
          { id: 'units', front: { vi: 'Vì sao 1 m/s = 3,6 km/h?', en: 'Why is 1 m/s = 3.6 km/h?' },
            back: { vi: 'Một giờ có 3600 giây. Mỗi giây đi 1 m thì một giờ đi 3600 m, tức là 3,6 km.', en: 'An hour has 3600 seconds. 1 m each second means 3600 m in an hour, which is 3.6 km.' } },
          { id: 'average', front: { vi: 'Câu "Đi nửa đường với 6 m/s, nửa còn lại với 2 m/s thì tốc độ trung bình là 4 m/s" đúng hay sai?', en: 'True or false: "Half the way at 6 m/s and the other half at 2 m/s gives an average of 4 m/s."' },
            back: { vi: 'Sai. Đoạn chậm tốn nhiều thời gian hơn. Tốc độ trung bình bằng tổng quãng đường chia cho tổng thời gian (ở đây là 3 m/s).', en: 'False. The slow half takes more time. Average speed = total distance / total time (here 3 m/s).' } },
          { id: 'steep', front: { vi: 'Trên đồ thị quãng đường – thời gian, làm sao biết ai nhanh hơn?', en: 'On a distance-time graph, how do you tell who is faster?' },
            back: { vi: 'Xem đường nào dốc hơn, chứ không phải đường nào nằm cao hơn. Dốc hơn nghĩa là mỗi giây đi được nhiều mét hơn.', en: 'Look for the steeper line, not the higher one. Steeper means more metres each second.' },
            figure: { svg: figHigher, alt: { vi: 'Hai đường: A thoải nhưng nằm cao hơn lúc đầu, B dốc hơn.', en: 'Two lines: A is gentle but higher at first, B is steeper.' } } },
          { id: 'flat', front: { vi: 'Một đoạn đồ thị quãng đường – thời gian nằm ngang nghĩa là gì? Có đoạn nào đi xuống được không?', en: 'What does a flat piece of a distance-time graph mean? Can a piece go down?' },
            back: { vi: 'Nằm ngang nghĩa là đứng yên, quãng đường không tăng. Với đồ thị quãng đường đã đi thì không đi xuống được, vì mét đã đi không mất đi. (Đồ thị "khoảng cách tới nhà" thì có thể đi xuống.)', en: 'Flat: standing still, the distance is not growing. A graph of distance travelled cannot go down, because metres covered are not lost. (A "distance from home" graph can go down.)' } },
          { id: 'not-road', front: { vi: 'Câu "Đồ thị quãng đường – thời gian đi lên nghĩa là xe đang leo dốc" đúng hay sai?', en: 'True or false: "A rising distance-time graph means the car is climbing a hill."' },
            back: { vi: 'Sai. Đồ thị không phải hình con đường. Đi lên chỉ có nghĩa là quãng đường đã đi đang tăng, dù đường bằng phẳng.', en: 'False. The graph is not a picture of the road. Rising just means the distance travelled is growing, even on flat ground.' } },
          { id: 'measure', front: { vi: 'Kể hai cách đo tốc độ. Cách nào chính xác hơn với thời gian ngắn?', en: 'Name two ways to measure speed. Which is more accurate for short times?' },
            back: { vi: 'Một cách là thước + đồng hồ bấm giây, cách kia là cổng quang điện + đồng hồ hiện số. Cổng quang điện chính xác hơn vì không phụ thuộc tay người bấm.', en: 'Tape measure + stopwatch; light gates + digital timer. Light gates are more accurate because they do not rely on a human finger.' } },
          { id: 'to-braking', front: { vi: 'Xe đi 20 m/s. Người lái mất 1 s mới đạp phanh. Trong 1 s đó xe đi được bao xa?', en: 'A car goes at 20 m/s. The driver takes 1 s to press the brake. How far does the car go in that 1 s?' },
            back: { vi: '20 m (s = v × t), lúc xe còn chưa hề phanh. Đây chính là "quãng đường phản ứng" của bài Tốc độ và an toàn giao thông.', en: '20 m (s = v × t), before braking even starts. This is the "thinking distance" of the Speed and road safety lesson.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("p7-speed", {
 "figures": {
  "p-fair": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"20\" width=\"168\" height=\"124\" rx=\"12\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"212\" y=\"20\" width=\"168\" height=\"124\" rx=\"12\" fill=\"#ffffff\" stroke=\"#16a34a\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"104\" y=\"52\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Hoa</text><text class=\"en\" x=\"104\" y=\"68\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Hoa</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"104\" y=\"100\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#334155\">s = ?  |  t = ?</text><text class=\"en\" x=\"104\" y=\"116\" text-anchor=\"middle\" font-size=\"13\" fill=\"#334155\">s = ?  |  t = ?</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"296\" y=\"52\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Lan</text><text class=\"en\" x=\"296\" y=\"68\" text-anchor=\"middle\" font-size=\"14\" fill=\"#166534\">Lan</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"296\" y=\"100\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#334155\">s = ?  |  t = ?</text><text class=\"en\" x=\"296\" y=\"116\" text-anchor=\"middle\" font-size=\"13\" fill=\"#334155\">s = ?  |  t = ?</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"178\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">Ai nhanh hơn?</text><text class=\"en\" x=\"200\" y=\"195\" text-anchor=\"middle\" font-size=\"14\" fill=\"#ea580c\">Who is faster?</text></g></svg>",
   "alt": {
    "vi": "Hai bạn Hoa và Lan đạp xe kèm hai ô trống quãng đường và thời gian dấu hỏi.",
    "en": "Hoa and Lan cycling with empty distance and time question-mark slots."
   }
  },
  "p-convert": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"64\" width=\"136\" height=\"84\" rx=\"14\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2.5\"/><text x=\"92\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#92400e\">15 m/s</text><line x1=\"168\" y1=\"106\" x2=\"219\" y2=\"106\" stroke=\"#2563eb\" stroke-width=\"4\"/><polygon points=\"228,106 219,110.1 219,102\" fill=\"#2563eb\"/><rect x=\"236\" y=\"64\" width=\"140\" height=\"84\" rx=\"14\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"306\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">? km/h</text></svg>",
   "alt": {
    "vi": "Báo chạy với tốc độ 15 m/s nối mũi tên đổi đơn vị sang ? km/h.",
    "en": "Running cheetah labelled 15 m/s with conversion arrow to ? km/h."
   }
  },
  "p-average": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"34\" width=\"174\" height=\"92\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"208\" y=\"34\" width=\"174\" height=\"92\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"105\" y=\"68\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e40af\">600 m</text><g class=\"bi-svg\"><text class=\"vi\" x=\"105\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">5 phút</text><text class=\"en\" x=\"105\" y=\"115\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">5 min</text></g><text x=\"295\" y=\"68\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#166534\">600 m</text><g class=\"bi-svg\"><text class=\"vi\" x=\"295\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">3 phút</text><text class=\"en\" x=\"295\" y=\"115\" text-anchor=\"middle\" font-size=\"14\" fill=\"#166534\">3 min</text></g><rect x=\"82\" y=\"148\" width=\"236\" height=\"52\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">v = ? m/phút</text><text class=\"en\" x=\"200\" y=\"193\" text-anchor=\"middle\" font-size=\"14\" fill=\"#c2410c\">v = ? m/min</text></g></svg>",
   "alt": {
    "vi": "Hai chặng 600 m trong 5 phút và 600 m trong 3 phút, hỏi tốc độ trung bình.",
    "en": "Two-leg journey: 600 m in 5 min and 600 m in 3 min, asking average speed."
   }
  }
 },
 "cards": {
  "units": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"22\" y=\"66\" width=\"96\" height=\"84\" rx=\"14\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><rect x=\"282\" y=\"66\" width=\"96\" height=\"84\" rx=\"14\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"70\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">m/s</text><text x=\"330\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">km/h</text><line x1=\"126\" y1=\"86\" x2=\"266\" y2=\"86\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><polygon points=\"274,86 266,89.6 266,82.4\" fill=\"#2563eb\"/><line x1=\"274\" y1=\"130\" x2=\"134\" y2=\"130\" stroke=\"#16a34a\" stroke-width=\"3.5\"/><polygon points=\"126,130 134,126.4 134,133.6\" fill=\"#16a34a\"/><text x=\"200\" y=\"74\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e40af\">× 3,6</text><text x=\"200\" y=\"158\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#166534\">: 3,6</text></svg>",
   "alt": {
    "vi": "Hai mũi tên đổi đơn vị: m/s nhân 3,6 ra km/h và km/h chia 3,6 ra m/s.",
    "en": "Two unit conversion arrows: m/s times 3.6 gives km/h; km/h divided by 3.6 gives m/s."
   }
  },
  "flat": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"56\" y1=\"184\" x2=\"366\" y2=\"184\" stroke=\"#334155\" stroke-width=\"2.5\"/><line x1=\"56\" y1=\"184\" x2=\"56\" y2=\"24\" stroke=\"#334155\" stroke-width=\"2.5\"/><text x=\"64\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">s</text><text x=\"366\" y=\"202\" text-anchor=\"end\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">t</text><polyline points=\"56,184 126,64 236,64 346,30\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"122\" y=\"134\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1e40af\">Nhanh</text><text class=\"en\" x=\"122\" y=\"150\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e40af\">Fast</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"182\" y=\"92\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#dc2626\">Đứng yên</text><text class=\"en\" x=\"182\" y=\"108\" text-anchor=\"middle\" font-size=\"13\" fill=\"#dc2626\">Stopped</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"316\" y=\"78\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#16a34a\">Chậm</text><text class=\"en\" x=\"316\" y=\"94\" text-anchor=\"middle\" font-size=\"13\" fill=\"#16a34a\">Slow</text></g></svg>",
   "alt": {
    "vi": "Đồ thị s–t có 3 đoạn: dốc mạnh đi nhanh, nằm ngang đứng yên và dốc thoải đi chậm.",
    "en": "Distance-time graph with steep fast segment, flat stationary segment, and gentle slow segment."
   }
  },
  "to-braking": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"42\" width=\"136\" height=\"72\" rx=\"12\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"88\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#991b1b\">Tốc độ lớn</text><text class=\"en\" x=\"88\" y=\"91\" text-anchor=\"middle\" font-size=\"14\" fill=\"#991b1b\">High speed</text></g><line x1=\"164\" y1=\"78\" x2=\"217\" y2=\"78\" stroke=\"#dc2626\" stroke-width=\"4\"/><polygon points=\"226,78 217,82.1 217,74\" fill=\"#dc2626\"/><rect x=\"234\" y=\"42\" width=\"146\" height=\"72\" rx=\"12\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"307\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">Giữ xa hơn</text><text class=\"en\" x=\"307\" y=\"91\" text-anchor=\"middle\" font-size=\"14\" fill=\"#92400e\">Keep wider</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Khoảng cách an toàn</text><text class=\"en\" x=\"200\" y=\"187\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Safe distance</text></g></svg>",
   "alt": {
    "vi": "Xe tốc độ lớn hơn cần khoảng cách an toàn xa hơn.",
    "en": "Higher vehicle speed requires a greater safe following distance."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-speed-measure-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Sắp các bước đo tốc độ chạy của một chiếc xe đồ chơi trên bàn bằng thước mét và đồng hồ bấm giây.",
     "en": "Order the steps to measure a toy car's speed on a table using a metre rule and a stopwatch."
    },
    "explain": {
     "vi": "Để đo tốc độ chính xác, con đo quãng đường s, đo thời gian t nhiều lần lấy trung bình rồi tính v = s : t.",
     "en": "For accurate speed measurement, measure distance s, time several runs for an average t, then compute v = s : t."
    },
    "items": [
     {
      "text": {
       "vi": "Đo quãng đường s bằng thước",
       "en": "Measure distance s with ruler"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"48\" width=\"152\" height=\"34\" rx=\"6\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><line x1=\"48\" y1=\"48\" x2=\"48\" y2=\"64\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"82\" y1=\"48\" x2=\"82\" y2=\"68\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"116\" y1=\"48\" x2=\"116\" y2=\"64\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"150\" y1=\"48\" x2=\"150\" y2=\"68\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"100\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">s (m)</text></svg>",
      "alt": {
       "vi": "Thước kẻ đo độ dài đoạn đường từ vạch xuất phát đến đích.",
       "en": "Ruler measuring track distance from start line to finish line."
      }
     },
     {
      "text": {
       "vi": "Thả xe, bấm đo thời gian",
       "en": "Release car and time run"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"28\" y=\"64\" width=\"56\" height=\"24\" rx=\"6\" fill=\"#64748b\"/><circle cx=\"42\" cy=\"90\" r=\"7\" fill=\"#1e293b\"/><circle cx=\"70\" cy=\"90\" r=\"7\" fill=\"#1e293b\"/><circle cx=\"144\" cy=\"74\" r=\"28\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><line x1=\"144\" y1=\"74\" x2=\"158\" y2=\"58\" stroke=\"#1e293b\" stroke-width=\"3\"/></svg>",
      "alt": {
       "vi": "Xe đồ chơi chạy qua vạch đích cùng đồng hồ bấm giây.",
       "en": "Toy car crossing the finish line beside a stopwatch."
      }
     },
     {
      "text": {
       "vi": "Lặp 3 lần lấy trung bình",
       "en": "Repeat 3 times for average"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"30\" y=\"20\" width=\"140\" height=\"100\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"52\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">t₁, t₂, t₃</text><line x1=\"50\" y1=\"72\" x2=\"150\" y2=\"72\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><text x=\"100\" y=\"102\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">(t₁ + t₂ + t₃) : 3</text></svg>",
      "alt": {
       "vi": "Sổ tay ghi 3 lần đo thời gian t1, t2, t3 và giá trị trung bình.",
       "en": "Notebook recording three time trials t1, t2, t3 and their average."
      }
     },
     {
      "text": {
       "vi": "Tính tốc độ v = s:t",
       "en": "Compute speed using v = s : t"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"28\" width=\"152\" height=\"84\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"68\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">v = s : t</text><text x=\"100\" y=\"98\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">(m/s)</text></svg>",
      "alt": {
       "vi": "Bảng công thức tính tốc độ v = s : t với đơn vị m/s.",
       "en": "Formula card showing speed v = s : t in m/s."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Bước đầu là vạch hai mốc xuất phát – đích và dùng thước đo chính xác quãng đường s.",
     "en": "First mark start and finish lines and measure distance s with a ruler."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "Nhìn đồ thị quãng đường – thời gian có một đoạn nằm ngang song song trục thời gian, Nam bảo: “Đoạn này xe đang chạy đều trên đường bằng phẳng.” Nam hiểu sai ở đâu?",
   "en": "Looking at a horizontal flat segment on a distance–time graph, Nam says: \"Here the bike is riding steadily on a flat road.\" Where is Nam wrong?"
  },
  "points": [
   {
    "vi": "Đồ thị s–t không vẽ con đường mà cho biết quãng đường thay đổi theo thời gian.",
    "en": "A distance–time graph is not a map of the road; it shows distance changing over time."
   },
   {
    "vi": "Ở đoạn nằm ngang, thời gian vẫn tăng nhưng quãng đường s không đổi.",
    "en": "Along a horizontal segment, time increases while distance s stays constant."
   },
   {
    "vi": "Quãng đường không đổi nghĩa là xe đang đứng yên (tốc độ bằng 0), không phải chạy đều.",
    "en": "Constant distance means the bike is stopped (zero speed), not moving steadily."
   }
  ],
  "model": {
   "vi": "Nam nhầm đồ thị quãng đường – thời gian với hình dạng con đường. Trên đồ thị s–t, đoạn nằm ngang cho thấy thời gian vẫn trôi nhưng quãng đường s không hề tăng thêm, nghĩa là xe đang đứng yên (tốc độ bằng 0) chứ không phải đang chạy đều.",
   "en": "Nam mistook the distance–time graph for the shape of the road. On an s–t graph, a horizontal line shows time passing with zero change in distance, meaning the bike is stopped (speed 0), not moving steadily."
  },
  "explain": {
   "vi": "Trên đồ thị quãng đường – thời gian, đoạn nằm ngang luôn biểu diễn trạng thái đứng yên.",
   "en": "On a distance–time graph, a horizontal line always represents an object at rest."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"52\" y1=\"184\" x2=\"361\" y2=\"184\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polygon points=\"368,184 361,187.2 361,180.9\" fill=\"#1e293b\"/><line x1=\"52\" y1=\"184\" x2=\"52\" y2=\"29\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polygon points=\"52,22 55.2,29 48.9,29\" fill=\"#1e293b\"/><rect x=\"132\" y=\"82\" width=\"112\" height=\"36\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><polyline points=\"52,184 140,100 236,100 344,36\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"4\"/><text x=\"188\" y=\"72\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><text x=\"362\" y=\"206\" text-anchor=\"end\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">t</text><text x=\"36\" y=\"36\" text-anchor=\"end\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">s</text></svg>",
   "alt": {
    "vi": "Đồ thị s–t có đoạn đầu đi lên, đoạn giữa nằm ngang được khoanh nhẹ, đoạn cuối đi lên.",
    "en": "Distance-time graph rising, flattening in a highlighted middle section, then rising again."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p7-speed", [
 {
  "q": "c-who",
  "img": "two-cars-parallel-road",
  "h": 225,
  "alt": {
   "vi": "Một chiếc ô tô đỏ và một chiếc ô tô xanh dương chạy song song trên hai làn đường nhựa thẳng dưới trời trong xanh.",
   "en": "One red car and one blue car driving forward in adjacent lanes along a straight dry asphalt highway under a blue sky."
  }
 },
 {
  "q": "p-fair",
  "img": "two-girls-cycling-lane",
  "h": 225,
  "alt": {
   "vi": "Hai bạn nữ học sinh đội mũ bảo hiểm đang đạp xe song song trên con đường làng phẳng rợp bóng cây buổi sáng.",
   "en": "Two Vietnamese middle school girls wearing helmets riding bicycles side by side along a flat tree-lined village road in morning sunlight."
  }
 },
 {
  "q": "p-error",
  "img": "motorbike-and-bicycle-road",
  "h": 225,
  "alt": {
   "vi": "Một người lớn đội mũ bảo hiểm đi xe máy bạc và một bạn học sinh đi xe đạp trên con đường rộng đầy nắng.",
   "en": "A Vietnamese adult wearing a helmet riding a silver motorbike and a student riding a bicycle along a wide sunlit street."
  }
 },
 {
  "q": "p-convert",
  "img": "running-cheetah-savanna",
  "h": 225,
  "alt": {
   "vi": "Một con báo săn đốm đang chạy nước đại nhanh nhẹn trên đồng cỏ vàng nâu dưới ánh nắng ban ngày.",
   "en": "A single spotted cheetah sprinting swiftly across a flat golden-brown grassy savanna in daylight, the only animal in the picture."
  }
 },
 {
  "q": "p-average",
  "img": "student-walking-park-path",
  "h": 225,
  "alt": {
   "vi": "Một bạn nam đeo ba lô xanh đậm đang đi bộ đều trên lối đi lát gạch trong công viên rợp cây xanh buổi sáng.",
   "en": "A Vietnamese middle school boy with a dark blue backpack walking steadily along a paved green park path in morning light."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
